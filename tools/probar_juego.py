"""Recorre las 29 situaciones, persistencia y regreso a clases en desktop y móvil.

Uso: CHROME_BIN=/ruta/chrome python3 tools/probar_juego.py
Requiere pip install playwright. Las capturas quedan en capturas/juego/.
"""
import asyncio
import functools
import http.server
import json
import os
from pathlib import Path
import shutil
import threading

from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeoutError

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'capturas' / 'juego'


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


async def reach_challenge(page):
    """Una estación cercana puede abrirse sola antes de pulsar Ir al objetivo."""
    body = page.locator('.g-dialog .g-body')
    if not await body.is_visible():
        try:
            await page.locator('.g-go').click(timeout=1500)
        except PlaywrightTimeoutError:
            # Sólo es válido perder el botón si Luz ya llegó y abrió el diálogo.
            await body.wait_for(timeout=1000)
    await body.wait_for(timeout=30000)


async def check_game(browser, base, mobile):
    label = 'celular' if mobile else 'escritorio'
    context = await browser.new_context(
        viewport={'width': 390 if mobile else 1440, 'height': 844 if mobile else 900},
        is_mobile=mobile, has_touch=mobile, device_scale_factor=1,
    )
    page = await context.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    try:
        await page.goto(base + '/#/juego')
        await page.wait_for_function('window.__app && window.__app.runner')
        missions = await page.evaluate("async () => (await import('./js/content/juego.js')).MISIONES")
        await page.locator('.g-dialog').get_by_role('button', name='Empezar', exact=True).wait_for()
        await page.screenshot(path=str(OUT / f'{label}-inicio.png'))
        answered = 0
        for mi, mission in enumerate(missions):
            await page.locator('.g-dialog').get_by_role('button', name='Empezar', exact=True).click()
            if mi == 0:
                start_x = await page.evaluate('__app.stage.world.getObjectByName("luz").position.x')
                if mobile:
                    assert await page.locator('.g-joy').is_visible()
                    box = await page.locator('.g-joy').bounding_box()
                    await page.mouse.move(box['x'] + box['width']/2, box['y'] + box['height']/2)
                    await page.mouse.down()
                    await page.mouse.move(box['x'] + box['width']/2 + 36, box['y'] + box['height']/2)
                    await page.wait_for_timeout(500)
                    await page.mouse.up()
                else:
                    await page.keyboard.down('ArrowRight')
                    await page.wait_for_timeout(500)
                    await page.keyboard.up('ArrowRight')
                assert await page.evaluate('__app.stage.world.getObjectByName("luz").position.x') > start_x
            for ri, challenge in enumerate(mission['retos']):
                # Si la estación cambia, Luz tiene que llegar caminando por el A*.
                await reach_challenge(page)
                dialog = page.locator('.g-dialog')
                await dialog.locator('.g-body').wait_for(timeout=30000)
                await page.wait_for_function(
                    '(text) => document.querySelector(".g-dialog .g-txt")?.textContent === text',
                    arg=challenge['texto'], timeout=30000,
                )
                if challenge['tipo'] == 'choice':
                    await dialog.locator('.g-opt').nth(challenge['ok']).click()
                elif challenge['tipo'] == 'multi':
                    for index in challenge['ok']:
                        await dialog.locator('.g-opt').nth(index).click()
                    await dialog.get_by_role('button', name='Corregir', exact=True).click()
                elif challenge['tipo'] == 'order':
                    for text in challenge['o']:
                        await dialog.locator('.g-pool').get_by_role('button', name=text, exact=True).click()
                    await dialog.get_by_role('button', name='Corregir', exact=True).click()
                elif challenge['tipo'] == 'remito':
                    for row in challenge['o']:
                        await dialog.get_by_role('button', name=f"{row['k']}: {row['ok']}", exact=True).click()
                    await dialog.get_by_role('button', name='Corregir', exact=True).click()
                else:
                    raise AssertionError(f"Tipo desconocido: {challenge['tipo']}")
                assert await dialog.locator('.g-res.is-ok').count() == 1, challenge['id']
                assert await dialog.locator('.src-block').count() > 0, challenge['id']
                assert not await dialog.evaluate('''element => {
                    const nodes = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
                    while (nodes.nextNode()) if (/^\\s*(null|undefined)\\s*$/.test(nodes.currentNode.textContent)) return true;
                    return false;
                }'''), 'Texto vacío convertido a null'
                answered += 1
                print(f'{label}: {answered}/29 {challenge["id"]}', flush=True)
                if ri == 0:
                    await page.screenshot(path=str(OUT / f'{label}-mision-{mi+1}.png'))
                await dialog.get_by_role('button', name='Seguir', exact=True).click()
            if mi < len(missions) - 1:
                await page.get_by_role('button', name='Siguiente misión', exact=True).click()
        await page.get_by_role('button', name='Ver el resultado', exact=True).click()
        assert '290 de 290' in await page.locator('.g-dialog h2').inner_text()
        await page.screenshot(path=str(OUT / f'{label}-final.png'))
        await page.reload()
        await page.get_by_role('button', name='Jugar de nuevo', exact=True).wait_for()
        assert '290 de 290' in await page.locator('.g-dialog h2').inner_text()
        assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Desborde horizontal'
        # El Runner y OrbitControls vuelven a funcionar después de abandonar el juego.
        await page.locator('.classnav a[data-n="1"]').click()
        await page.wait_for_function('__app.runner.steps.length > 0')
        assert await page.evaluate('__app.stage.controls.enabled')
        await page.evaluate('() => { __app.runner.speed = 100; __app.runner.next(); }')
        await page.wait_for_function('__app.runner.doneIndex === 0', timeout=15000)
        await page.locator('.pagenav a[data-page="juego"]').click()
        await page.get_by_role('button', name='Jugar de nuevo', exact=True).wait_for()
        # Una recarga justo entre misiones debe restaurar el cierre, sin índice inválido.
        await page.evaluate("() => localStorage.setItem('gsd-juego', JSON.stringify({m:0,r:2,res:{norgreen:{ok:true},figastrin:{ok:true}},fin:false}))")
        await page.reload()
        await page.get_by_role('button', name='Siguiente misión', exact=True).wait_for()
        assert '2 de 2 bien' in await page.locator('.g-score').inner_text()
        # Retomar una misión a medio camino y salir a una animación.
        await page.evaluate("() => localStorage.setItem('gsd-juego', JSON.stringify({m:0,r:1,res:{norgreen:{ok:true}},fin:false}))")
        await page.reload()
        await reach_challenge(page)
        await page.locator('.g-dialog .g-body').wait_for(timeout=30000)
        await page.locator('.g-dialog .g-opt').nth(1).click()
        await page.get_by_role('link', name='Ver la animación', exact=True).click()
        await page.wait_for_function('__app.runner.steps.length > 0')
        assert await page.evaluate('__app.stage.controls.enabled')
        await page.locator('.pagenav a[data-page="juego"]').click()
        await page.get_by_role('button', name='Empezar', exact=True).wait_for()
        assert 'Zonas de almacenamiento' in await page.locator('.g-dialog h2').inner_text()
        # Los errores también deben mostrar explicación y permitir seguir.
        for mi, ri in [(0, 0), (0, 1), (1, 0), (1, 3), (5, 3), (7, 0)]:
            challenge = missions[mi]['retos'][ri]
            await page.evaluate('(state) => localStorage.setItem("gsd-juego", JSON.stringify(state))',
                                {'m': mi, 'r': ri, 'res': {}, 'fin': False})
            await page.reload()
            if ri == 0:
                await page.get_by_role('button', name='Empezar', exact=True).click()
            await reach_challenge(page)
            dialog = page.locator('.g-dialog')
            await dialog.locator('.g-body').wait_for(timeout=30000)
            if challenge['tipo'] == 'choice':
                await dialog.locator('.g-opt').nth(0).click()
            elif challenge['tipo'] == 'multi':
                await dialog.get_by_role('button', name='Corregir', exact=True).click()
            elif challenge['tipo'] == 'order':
                for text in reversed(challenge['o']):
                    await dialog.locator('.g-pool').get_by_role('button', name=text, exact=True).click()
                await dialog.get_by_role('button', name='Corregir', exact=True).click()
            else:
                for row in challenge['o']:
                    await dialog.get_by_role('button', name=f"{row['k']}: {1-row['ok']}", exact=True).click()
                await dialog.get_by_role('button', name='Corregir', exact=True).click()
            assert await dialog.locator('.g-res.is-bad').count() == 1, challenge['id']
            await page.wait_for_timeout(2000)  # efectos correctivos, incluso después de un error
            await dialog.get_by_role('button', name='Seguir', exact=True).click()
        # Saltar misiones no debe presentarse como haber resuelto todo correctamente.
        await page.evaluate("() => localStorage.setItem('gsd-juego', JSON.stringify({m:7,r:3,res:{},fin:true}))")
        await page.reload()
        await page.get_by_text('Te quedan 29 situaciones sin responder. Abrí Misiones para continuar.').wait_for()
        # Datos de almacenamiento dañados no deben impedir abrir el juego.
        await page.evaluate("() => localStorage.setItem('gsd-juego', JSON.stringify({m:999,r:-5,res:null}))")
        await page.reload()
        await page.get_by_role('button', name='Empezar', exact=True).wait_for()
        assert await page.locator('.g-dialog h2').inner_text() == 'Entrada'
        assert not errors, errors
        print(json.dumps({'viewport': label, 'situaciones': answered, 'errores': errors}, ensure_ascii=False), flush=True)
    except BaseException:
        await page.screenshot(path=str(OUT / f'{label}-error.png'))
        print('ERRORS', json.dumps(errors), flush=True)
        print((await page.locator('body').inner_text())[-4000:], flush=True)
        raise
    finally:
        await context.close()


async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}'
    try:
        async with async_playwright() as playwright:
            executable = os.environ.get('CHROME_BIN') or shutil.which('google-chrome') or shutil.which('chromium')
            browser = await playwright.chromium.launch(executable_path=executable, args=[
                '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
            ])
            try:
                await check_game(browser, base, False)
                await check_game(browser, base, True)
                # Un equipo sin WebGL recibe un aviso y enlaces para seguir estudiando.
                fallback = await browser.new_page()
                await fallback.add_init_script('''(() => {
                    const original = HTMLCanvasElement.prototype.getContext;
                    HTMLCanvasElement.prototype.getContext = function(kind, ...args) {
                        if (kind.startsWith('webgl')) return null;
                        return original.call(this, kind, ...args);
                    };
                })()''')
                await fallback.goto(base + '/#/juego')
                await fallback.get_by_role('heading', name='El juego necesita gráficos 3D').wait_for()
                await fallback.close()
            finally:
                await browser.close()
    finally:
        server.shutdown()


if __name__ == '__main__':
    asyncio.run(main())
