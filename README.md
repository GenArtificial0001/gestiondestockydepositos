# Entendiendo la Gestión de Stock y Depósitos

Web de estudio para la materia **Gestión de Stocks y Depósitos** (Tecnicatura Universitaria en Farmacia Hospitalaria, Universidad Nacional Arturo Jauretche). Cada clase del PDF se convierte en un recorrido de capítulos 3D, en el mismo orden de las diapositivas, que avanzan paso a paso con personas, camiones, pallets, cajas, estanterías, heladeras y zonas del depósito.

- 8 clases, 59 capítulos, más el instructivo del indicador de recepción con calculadora y los casos de recepción de los exámenes.
- Cada capítulo indica qué diapositivas cubre (ver `docs/mapa-diapositivas.md`).
- **Cada paso muestra la diapositiva y la frase textual del PDF** de donde sale, separada de la explicación propia.
- **Practicar los parciales**: 70 consignas reales (multiple choice, V/F, completar párrafos, situaciones, definiciones) con corrección, cita del PDF y enlace a la animación.
- **Glosario** de 107 conceptos con fórmulas y **buscador** que lleva al paso animado.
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
- En el celular, los controles están en el botón flotante de abajo a la derecha (muestra el número de paso): tocalo para abrir o cerrar la barra.
- Al pie de cada clase está el temario completo.
- En el texto de cada paso, "Dice el PDF" es la cita textual (clase y diapositiva) y "En palabras simples" es nuestra explicación. Lo que no está en el PDF se marca así.
- Arriba: **Buscar un concepto**, **Parciales** y **Glosario**. Cada paso tiene su enlace (`#/clase/N/C/S`) para compartirlo.

## Estructura

```
index.html              página única, rutas con #/clase/N/C/S, #/doc/ID/C/S, #/parciales, #/glosario, #/buscar/texto
css/styles.css          estilos (identidad: señalética de depósito)
js/main.js              interfaz, rutas, panel y controles
js/engine/stage.js      renderer, cámara, luces, etiquetas HTML sobre 3D
js/engine/runner.js     motor de capítulos y pasos (animaciones, cámara, etiquetas)
js/engine/models.js     modelos 3D procedurales (personas, camión, pallet, caja, estantería...)
js/engine/kits.js       kits de escena (tablero, depósito, gráfico de stock, barras, nodos)
js/content/claseN.js    contenido de cada clase
js/content/doc-recepcion.js  instructivo del indicador de recepción + casos de examen
js/content/index.js     registro de clases, portada y temas de examen
js/content/fuentes.js, parciales.js, glosario.js   generados desde fuentes/ (no editar a mano)
js/ui/                  buscador, modo práctica de parciales, glosario, citas del PDF
fuentes/                citas, preguntas y glosario en Python + validador contra el texto de los PDF
tools/                  scripts de prueba con Playwright
docs/                   mapa de diapositivas
```

Para continuar el desarrollo, leer `STATUS.md`. Historial de cambios en `CHANGELOG.md`.

## Créditos y licencias

- Contenido basado en el material de cátedra del Dr. Cristian Damián Nápoli (UNAJ, 2025) y en Tobar, F. (2007), *Provisión pública de medicamentos para APS en América Latina*. Las escenas son reconstrucciones propias de los conceptos; no se incluyen imágenes de las diapositivas.
- [three.js](https://threejs.org) (MIT), en `vendor/`.
- Fuentes Barlow Condensed y Atkinson Hyperlegible (SIL Open Font License 1.1), en `fonts/`.
