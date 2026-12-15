# Entendiendo la Gestión de Stock y Depósitos

Web de estudio para la materia **Gestión de Stocks y Depósitos** (Tecnicatura Universitaria en Farmacia Hospitalaria, Universidad Nacional Arturo Jauretche). Cada clase del PDF se convierte en un recorrido de capítulos 3D, en el mismo orden de las diapositivas, que avanzan paso a paso con personas, camiones, pallets, cajas, estanterías, heladeras y zonas del depósito.

- 8 clases, 59 capítulos, más el instructivo del indicador de recepción con calculadora y los casos de recepción de los exámenes.
- Cada capítulo indica qué diapositivas cubre (ver `docs/mapa-diapositivas.md`).
- Sin paso de compilación: HTML, CSS y módulos de JavaScript. Three.js r170 y las fuentes están incluidos en el repositorio.

## Verla

Publicada con GitHub Pages: https://genartificial0001.github.io/gestiondestockydepositos/

En local (hace falta un servidor porque usa módulos ES):

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Cómo se usa

- Elegí una clase (casilleros 1 a 8 arriba) y un capítulo.
- **Reproducir** recorre todos los pasos; **Siguiente** y **Anterior** avanzan de a uno. Teclado: flechas y barra espaciadora.
- Arrastrá la escena para girarla; rueda o pellizco para acercar.
- Al pie de cada clase está el temario completo.

## Estructura

```
index.html              página única, rutas con #/clase/N/C y #/doc/ID/C
css/styles.css          estilos (identidad: señalética de depósito)
js/main.js              interfaz, rutas, panel y controles
js/engine/stage.js      renderer, cámara, luces, etiquetas HTML sobre 3D
js/engine/runner.js     motor de capítulos y pasos (animaciones, cámara, etiquetas)
js/engine/models.js     modelos 3D procedurales (personas, camión, pallet, caja, estantería...)
js/engine/kits.js       kits de escena (tablero, depósito, gráfico de stock, barras, nodos)
js/content/claseN.js    contenido de cada clase
js/content/doc-recepcion.js  instructivo del indicador de recepción + casos de examen
js/content/index.js     registro de clases, portada y temas de examen
tools/                  scripts de prueba con Playwright
docs/                   mapa de diapositivas
```

Para continuar el desarrollo, leer `STATUS.md`. Historial de cambios en `CHANGELOG.md`.

## Créditos y licencias

- Contenido basado en el material de cátedra del Dr. Cristian Damián Nápoli (UNAJ, 2025) y en Tobar, F. (2007), *Provisión pública de medicamentos para APS en América Latina*. Las escenas son reconstrucciones propias de los conceptos; no se incluyen imágenes de las diapositivas.
- [three.js](https://threejs.org) (MIT), en `vendor/`.
- Fuentes Barlow Condensed y Atkinson Hyperlegible (SIL Open Font License 1.1), en `fonts/`.
