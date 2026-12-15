import json, re, sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fuentes_src import FU
import os
HERE = os.path.dirname(os.path.abspath(__file__))
pages = json.load(open(os.environ.get('PAGES_JSON', os.path.join(HERE, 'pages.json'))))
def norm(s): return re.sub(r'[^0-9a-záéíóúüñ]', '', s.lower())
NP = {k: {p: norm(t) for p, t in v.items()} for k, v in pages.items()}
problems = []; out = {}
def resolve(e, cls, where):
    if e['k'] == 'own': return {'own': e['q']}
    c = str(e['c']) if e.get('c') else str(cls)
    if e['k'] == 'img': return {'c': c, 'p': e['p'], 'q': e['q'], 'img': 1}
    nq = norm(e['q'])
    if e['k'] == 'p':
        return {'c': c, 'p': e['p'], 'q': e['q'], 'lay': 1}
    hits = [int(p) for p, t in NP[c].items() if nq in t]
    if not hits: problems.append(f'{where}: NO ENCONTRADA en clase {c}: {e["q"][:80]}'); return {'c': c, 'p': 0, 'q': e['q'], 'bad': 1}
    return {'c': c, 'p': min(hits), 'q': e['q']}
total = 0
for cls, chapters in FU.items():
    out[str(cls)] = []
    for ci, steps in enumerate(chapters):
        arr = []
        for si, st in enumerate(steps):
            if st is None: arr.append(None); continue
            arr.append([resolve(e, cls, f'C{cls} cap{ci+1} paso{si+1}') for e in st]); total += 1
        out[str(cls)].append(arr)
js = '// Generado por build/build_fuentes.py: cita del PDF por paso. c = clase (R instructivo, T Tobar), p = diapositiva o página.\n// img: texto leído de una imagen de la diapositiva; lay: diapositiva con columnas mezcladas; own: explicación o ejemplo propio.\nexport const FUENTES = ' + json.dumps(out, ensure_ascii=False) + ';\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'content', 'fuentes.js'), 'w').write(js)
print('pasos con fuente:', total); print('\n'.join(problems) or 'todas las citas encontradas')
print('capitulos por clase:', {k: [len(x) for x in v] for k, v in out.items()})
