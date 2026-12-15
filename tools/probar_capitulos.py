# Recorre capítulos, salta al último paso (o a todos), junta errores y capturas.
import sys, asyncio, json, os, shutil
from playwright.async_api import async_playwright
routes = sys.argv[1].split(',')
outdir = sys.argv[2]
mode = sys.argv[3] if len(sys.argv) > 3 else 'last'
async def main():
    async with async_playwright() as p:
        exe = os.environ.get('CHROME_BIN') or shutil.which('google-chrome') or shutil.which('chromium')
        b = await p.chromium.launch(executable_path=exe, args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 1440, 'height': 860})
        errs = []
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errs.append(f'pageerror: {e}'))
        await pg.goto('http://localhost:8765/#/', wait_until='load'); await pg.wait_for_timeout(1500)
        report = {}
        for r in routes:
            errs.clear()
            await pg.evaluate(f"location.hash = '{r}'"); await pg.wait_for_timeout(700)
            n = await pg.evaluate('window.__app.runner.steps.length')
            idxs = list(range(n)) if mode == 'all' else [n-1]
            for i in idxs:
                await pg.evaluate(f'window.__app.runner.speed = 8; window.__app.runner.goTo({i})')
                ok = False
                for _ in range(160):
                    await pg.wait_for_timeout(150)
                    if await pg.evaluate(f'!window.__app.runner.running && window.__app.runner.doneIndex === {i}'): ok = True; break
                await pg.evaluate('window.__app.runner.speed = 1'); await pg.wait_for_timeout(350)
                name = r.replace('#/','').replace('/','_')
                if mode == 'all' or i == n-1:
                    await pg.screenshot(path=f'{outdir}/{name}_s{i+1:02d}.png')
                if not ok: errs.append(f'step {i+1} did not finish')
            report[r] = {'steps': n, 'errors': [e for e in errs if 'favicon' not in e][:6]}
        print(json.dumps(report, ensure_ascii=False, indent=0))
        await b.close()
        if any(r['errors'] for r in report.values()):
            raise SystemExit(1)
asyncio.run(main())
