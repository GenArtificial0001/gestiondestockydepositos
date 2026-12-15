import json, re, sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import copy
from parciales_src import EXAMENES as _E, TIPOS
EXAMENES = copy.deepcopy(_E)
from build_fuentes import resolve, problems  # reuses validator (also regenerates fuentes.js)
def fix(src, where): return [e if 'k' not in e else resolve(e, 1, where) for e in src]
for ex in EXAMENES:
    for q in ex['preguntas']:
        for i, it in enumerate(q['items']):
            it['src'] = fix(it['src'], f"{ex['id']} P{q['n']} item{i+1}")
            for k in ('link', 'links'):
                pass
js = '// Generado por build/build_parciales.py a partir de las fotos de los exámenes. src: cita del PDF que respalda la respuesta.\nexport const TIPOS = ' + json.dumps(TIPOS, ensure_ascii=False) + ';\nexport const EXAMENES = ' + json.dumps(EXAMENES, ensure_ascii=False, indent=0) + ';\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'content', 'parciales.js'), 'w').write(js)
n = sum(len(q['items']) for ex in EXAMENES for q in ex['preguntas'])
print('examenes', len(EXAMENES), 'items', n)
print('\n'.join(problems) or 'citas OK')
