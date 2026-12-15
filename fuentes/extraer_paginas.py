# Arma pages.json (texto por diapositiva o página) a partir de los PDF de la cátedra.
# Uso: python3 extraer_paginas.py "<carpeta con los PDF>" pages.json
# pages.json NO se sube al repositorio: es el texto completo del material de la cátedra.
import json, re, subprocess, sys, pathlib
src = pathlib.Path(sys.argv[1]); out = sys.argv[2] if len(sys.argv) > 2 else 'pages.json'
MAP = {'1': 'Clase 1', '2': 'Clase 2', '3': 'Clase 3', '4': 'Clase 4', '5': 'Clase 5', '6': 'Clase 6', '7': 'Clase 7', '8': 'Clase 8',
       'R': 'Instructivo', 'T': 'Provision_Publica'}
def pages(pdf):
    n = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', str(pdf)], capture_output=True, text=True).stdout).group(1))
    res = {}
    for p in range(1, n + 1):
        t = subprocess.run(['pdftotext', '-f', str(p), '-l', str(p), '-enc', 'UTF-8', str(pdf), '-'], capture_output=True, text=True).stdout
        res[str(p)] = re.sub(r'\s+', ' ', t).strip()
    return res
data = {}
for k, prefix in MAP.items():
    pdf = next((f for f in src.iterdir() if (f.name.startswith(prefix) or prefix in f.name) and f.suffix.lower() == '.pdf'), None)
    if pdf: data[k] = pages(pdf); print(k, pdf.name, len(data[k]), 'páginas')
    else: print('falta', prefix)
json.dump(data, open(out, 'w'), ensure_ascii=False)
