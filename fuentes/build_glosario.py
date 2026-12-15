import json, re, sys, copy
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glosario_src import G
from build_fuentes import resolve, problems
from parciales_src import EXAMENES
G = copy.deepcopy(G)
for g in G: g['src'] = [resolve(e, 1, 'glosario ' + g['id']) for e in g['src']]
ids = [g['id'] for g in G]; assert len(ids) == len(set(ids)), 'ids repetidos'
js = '// Generado por build/build_glosario.py. src: cita del PDF; link: paso animado donde se ve.\nexport const GLOSARIO = ' + json.dumps(G, ensure_ascii=False) + ';\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'content', 'glosario.js'), 'w').write(js)
print('terminos', len(G)); print('\n'.join(problems) or 'citas OK')
# validar todos los links (glosario + parciales) contra cantidad de pasos
counts = {'1': [6,4,9,7,8,6,5,4,9,7], '2': [3,7,6,6,3,7,5,5], '3': [6,4,5,6,6,4], '4': [5,10,3,5,4,4,3], '5': [5,5,4,6,4,5], '6': [3,5,7,8,4,5,8,4], '7': [7,4,5,8,6,4,5], '8': [3,4,5,6,3,4,9], 'recepcion': [10,4]}
links = [(g['id'], g['link']) for g in G]
for ex in EXAMENES:
    for q in ex['preguntas']:
        for it in q['items']:
            for l in ([it['link']] if it.get('link') else []) + it.get('links', []): links.append((ex['id'] + ' P' + q['n'], l))
bad = []
for who, l in links:
    m = re.match(r'#/(clase|doc)/(\w+)/(\d+)/(\d+)$', l)
    if not m: bad.append((who, l, 'formato')); continue
    cs = counts.get(m.group(2)); c, s = int(m.group(3)), int(m.group(4))
    if not cs or c > len(cs) or s > cs[c-1]: bad.append((who, l, 'fuera de rango'))
print('links', len(links), 'malos', bad)
