# Genera js/content/juego.js: valida citas, enlaces a pasos animados y enlaces a preguntas de parcial.
import json, re, sys, copy, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from juego_src import MISIONES, QUIEN, ESTACIONES
from build_fuentes import resolve, problems
from parciales_src import EXAMENES
MIS = copy.deepcopy(MISIONES)
counts = {'1': [6,4,9,7,8,6,5,4,9,7], '2': [3,7,6,6,3,7,5,5], '3': [6,4,5,6,6,4], '4': [5,10,3,5,4,4,3], '5': [5,5,4,6,4,5], '6': [3,5,7,8,4,5,8,4], '7': [7,4,5,8,6,4,5], '8': [3,4,5,6,3,4,9], 'recepcion': [10,4]}
qs = {(ex['id'], q['n']) for ex in EXAMENES for q in ex['preguntas']}
bad = []; n = 0
for m in MIS:
    for r in m['retos']:
        n += 1
        r['src'] = [resolve(e, 1, f"juego {r['id']}") for e in r['src']]
        mm = re.match(r'#/(clase|doc)/(\w+)/(\d+)/(\d+)$', r['link'])
        cs = counts.get(mm.group(2)) if mm else None
        if not mm or not cs or int(mm.group(3)) > len(cs) or int(mm.group(4)) > cs[int(mm.group(3)) - 1]: bad.append((r['id'], r['link']))
        if r['examen']:
            e = re.match(r'#/parciales/([\w-]+)/(\w+)$', r['examen']['h'])
            if not e or (e.group(1), e.group(2)) not in qs: bad.append((r['id'], r['examen']['h']))
        if r['at'] not in ESTACIONES: bad.append((r['id'], 'estación ' + r['at']))
        if r['tipo'] == 'choice' and not (0 <= r['ok'] < len(r['o'])): bad.append((r['id'], 'ok'))
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'js', 'content', 'juego.js')
open(out, 'w').write('// Generado por fuentes/build_juego.py. No editar a mano.\nexport const QUIEN = ' + json.dumps(QUIEN, ensure_ascii=False) + ';\nexport const ESTACIONES = ' + json.dumps(ESTACIONES, ensure_ascii=False) + ';\nexport const MISIONES = ' + json.dumps(MIS, ensure_ascii=False) + ';\n')
print('misiones', len(MIS), 'desafíos', n); print('\n'.join(problems) or 'citas OK'); print('enlaces malos', bad)
