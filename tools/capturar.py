# Uso: python3 shoot.py "<ruta hash>" <salida_prefix> [pasos: all|last|i,j] [ancho alto]
import sys, asyncio, json
from playwright.async_api import async_playwright
route, prefix = sys.argv[1], sys.argv[2]
which = sys.argv[3] if len(sys.argv) > 3 else 'last'
W = int(sys.argv[4]) if len(sys.argv) > 4 else 1440
H = int(sys.argv[5]) if len(sys.argv) > 5 else 860
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': W, 'height': H})
        errs = []
        pg.on('console', lambda m: errs.append(f'{m.type}: {m.text}') if m.type in ('error','warning') else None)
        pg.on('pageerror', lambda e: errs.append(f'pageerror: {e}'))
        await pg.goto('http://localhost:8765/' + route, wait_until='load')
        await pg.wait_for_timeout(2500)
        n = await pg.evaluate('window.__app && window.__app.runner && window.__app.runner.steps ? window.__app.runner.steps.length : 0')
        if which == 'none' or n == 0:
            await pg.screenshot(path=f'{prefix}.png')
        else:
            idx = list(range(n)) if which == 'all' else [n-1] if which == 'last' else [int(x) for x in which.split(',')]
            for i in idx:
                if i >= n: continue
                await pg.evaluate(f'window.__app.runner.speed = 6; window.__app.runner.goTo({i})')
                for _ in range(120):
                    await pg.wait_for_timeout(250)
                    done = await pg.evaluate(f'!window.__app.runner.running && window.__app.runner.doneIndex === {i}')
                    if done: break
                await pg.evaluate('window.__app.runner.speed = 1')
                await pg.wait_for_timeout(500)
                await pg.screenshot(path=f'{prefix}_s{i+1:02d}.png')
        print(json.dumps({'steps': n, 'errors': errs[:15]}))
        await b.close()
asyncio.run(main())
