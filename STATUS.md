# STATUS: estado del proyecto para continuar

Documento de traspaso para otra persona o IA. Última actualización: 2026-12-15 13:00 (Argentina). Versión publicada en `main`: 0.2.1. **Trabajo en curso: juego de Luz, en la rama `juego-luz` (ver sección 0).**

## 0. TRABAJO EN CURSO: juego "El primer mes de Luz" (rama `juego-luz`, sin terminar)

**Pedido del dueño (textual):** "podes hacerme una seccion de video juego donde una persona que se llame Luz pase por todos los procesos de gestion de stock y zonas del deposito aprendiendo como si fuera un ambiente inmersivo. por ejemplo con situaciones que se presentan en los parciales pero ordenador por entrada, zonas de almacenamiento control cobertura tipos de stock, pedido, visualizacion de dashboard, control de remito por ejemplo las situaciones planteadas en los parciales".

**Diseño elegido:** depósito 3D (el de `depotBase`) en vista de tercera persona. Luz se mueve con flechas/WASD, con un joystick táctil o tocando el piso (camino con A* sobre una grilla de 0,25 m). Una baliza amarilla marca la estación del objetivo; al llegar se abre un diálogo con la situación. Cada respuesta muestra correcto o incorrecto, la explicación, la cita del PDF (`sourceBlock`), el enlace a la animación y la pregunta de parcial de donde sale, y la escena reacciona (cajas que vuelan a su zona, etiquetas, métricas). 8 misiones en el orden pedido: entrada, zonas, control, cobertura, tipos de stock, pedido, cuadro de mandos, control de remitos. 29 situaciones. 10 puntos por acierto y estrellas por misión. Progreso en `localStorage` (`gsd-juego`).

**Hecho (en la rama `juego-luz`):**
- `fuentes/juego_src.py`: misiones, personajes (Inés farmacéutica, Rubén chofer, Tomás técnico, Sofía enfermera, Luz), estaciones con coordenadas y 29 situaciones con citas. `fuentes/build_juego.py` valida citas, enlaces a pasos y enlaces a preguntas de parcial y genera `js/content/juego.js`. **Validado: 0 errores.** Tipos de situación: `choice`, `multi`, `order` (ordenar pasos), `remito` (marcar 1 o 0 en los seis controles del instructivo).
- `js/game/juego.js` (`renderJuego(app, {stage, runner, onLeave})`): mundo, grilla y A*, movimiento, cámara que sigue a Luz, joystick, toque en el piso, diálogos de los cuatro tipos, efectos por situación (`spawnAt`, `react`), menú de misiones, pantalla final. Pasa el chequeo de sintaxis (`node --input-type=module --check`). **Nunca se ejecutó en el navegador.**
- `js/main.js`: ruta `#/juego`, enlace "Juego" en la barra, tarjeta en la portada (`.prep-card--j`) y `onLeave()` para limpiar listeners al salir (vuelve a activar `stage.controls`).
- `js/engine/models.js`: rol `luz` (remera verde, colita).

**Falta, en este orden:**
1. **CSS del juego** (no existe todavía; sin él la interfaz sale sin estilo). Clases usadas: `.view-game`, `.game` (alto `calc(100dvh - var(--topbar))`), `.game-stage` (absoluto, ocupa todo), `.g-top`, `.g-top-t`, `.g-mis`, `.g-obj`, `.g-pts`, `.g-hint` y `.is-gone`, `.g-dialog` (hoja inferior; en celular ancho completo y alto máximo 66 %), `.g-chip`, `.g-who`, `.g-ava`, `.g-txt`, `.g-small`, `.g-exam`, `.g-body`, `.g-opt` (+ `.g-l`, `.is-right`, `.is-wrong`, `.g-opt--multi[aria-pressed=true]`, `.g-box`), `.g-fb`, `.g-res.is-ok/.is-bad`, `.g-actions`, `.g-seq` (+ `--ok`, `li.is-right/.is-wrong`), `.g-pool`, `.g-row` (+ `.g-row-t`, `.g-bits`, `.g-bit.is-on`, `.g-por`), `.g-score`, `.g-stars`, `.g-summary`, `.g-review`, `.g-joy` y `.g-knob` (visibles sólo con `pointer: coarse`, `touch-action: none`), `.g-go`, `.g-drawer`, `.g-mlist li.is-cur`, `.g-confirm`, y `.is-talking` en `#app` (ocultar joystick, botón "Ir" y la ayuda mientras hay diálogo). Además `.view-game .stage-caption { display: none }` y `.view-game .stage-hud { top: ~84px }` para que las métricas no queden debajo de `.g-top`. En la portada, `.prep` pasa a 3 columnas y `.prep-card--j` necesita su color de borde (amarillo).
2. **Probar en el navegador** con Playwright (como `tools/probar_capitulos.py`): cargar `#/juego`, tocar "Empezar", "Ir al objetivo", esperar el diálogo, responder y "Seguir" hasta el final; repetir a 390 × 844. Revisar: que no haya errores de consola, que el A* llegue a cada estación (coordenadas en `ESTACIONES` de `juego_src.py`), que la cámara encuadre bien en vertical, que la llegada del camión (2,3 s) no choque con la primera situación (hay guardas `if (W.carga)`), y que `fly`, `npcTo` y `react` dejen la escena en un estado razonable.
3. Correr de nuevo los 61 capítulos (`tools/probar_capitulos.py`) para confirmar que el juego no rompió el reproductor (comparten `Stage` y `Runner`; el juego pone `runner.ui = {}` y `stage.controls.enabled = false`).
4. CHANGELOG 0.3.0, README (sección del juego) y esta sección 0 pasada al resto del documento.
5. Unir `juego-luz` con `main` y volver a publicar la vista previa (artifact `31eb2520-434b-4dcf-8a6c-c23a29876fc2`, última versión `1797349002-b460`; la copia con CDN se arma como dice "Publicación").

**Decisiones a respetar:** todas las respuestas tienen cita validada; lo que es propuesta propia va con `O(...)` ("No está en el PDF"). Los casos dudosos de los parciales (dopamina, Figastrín, heladera fuera de rango) se presentan como "respuesta propuesta". No inventar nuevas citas sin pasar por `build_juego.py`.

## 1. Qué es y qué pidió el dueño

Web de estudio "Entendiendo la Gestión de Stock y Depósitos" para la materia de Farmacia Hospitalaria (UNAJ). Pedidos explícitos del dueño del repo:

1. Flujos de procesos interactivos con animaciones 3D (three.js) y elementos de depósito: trabajadores, camiones, pallets, medicamentos, cajas, estanterías, depósitos, stage de entrada y salida, zonas.
2. **3D en las 8 clases**, aunque algunas sean conceptuales (decisión del dueño; se le advirtió que en las clases 3, 5 y 7 el 3D es más ilustrativo que de proceso).
3. **Respetar la estructura de los PDF**: mismo orden, sin saltear conceptos. Cada capítulo declara qué diapositivas cubre.
4. Dejar `CHANGELOG.md` y este `STATUS.md`.
5. Si la versión no le gusta, se hace una nueva: priorizar iteración rápida.
6. **(v0.2) Trazabilidad al PDF.** Cada paso tiene que mostrar la diapositiva y la frase textual del PDF de donde sale, separada de la explicación propia. Motivo: el dueño leyó un texto en la web que no coincidía con la diapositiva que estaba mirando.
7. **(v0.2) Apuntar a los parciales**: listar todas las preguntas de los exámenes con su modo de respuesta (multiple choice con cruz, V/F, completar párrafo con distractores, situación planteada, definir, ventajas, tipos de información) y practicarlas en la web.
8. **(v0.2) Glosario** con fórmula y explicación (demanda, insumo, proveedor, remito, recepción, entrada y salida, zona de cuarentena, stock disponible, stock físico, etc.) y **buscador** que lleve a la explicación animada.

Material fuente (no está en el repo; lo tiene el dueño): 8 PDF de clases, el instructivo del indicador de recepción, el artículo de Tobar (2007), un cuestionario de la clase 2 y fotos de exámenes.

## 2. Cómo correrlo y probarlo

```bash
python3 -m http.server 8765        # desde la raíz del repo
# abrir http://localhost:8765/#/clase/1/1
```

Pruebas automáticas (requieren `pip install playwright` y Chrome):

```bash
python3 tools/probar_capitulos.py "#/clase/1/1,#/clase/1/2" ./capturas last   # último paso de cada capítulo
python3 tools/probar_capitulos.py "#/clase/4/6" ./capturas all                 # todos los pasos
python3 tools/capturar.py "#/" ./capturas/portada none 390 844                  # una captura (celular)
```

Los scripts usan `executable_path='/usr/bin/google-chrome'` y WebGL por software (`--use-angle=swiftshader`); ajustar la ruta si hace falta. `window.__app.runner` expone el motor (`goTo(i)`, `speed`, `steps`).

### Publicación

- GitHub Pages se activa a mano en el repo: Settings → Pages → Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`. No requiere build (hay `.nojekyll`).
- Además hay una vista previa privada publicada como artifact de Claude. Esa copia carga three.js desde jsDelivr y las fuentes desde Google Fonts, porque ahí no se suben `vendor/` ni `fonts/`; el resto de los archivos es idéntico. Si se cambia el código, hay que volver a publicar las dos.

### Regenerar citas, parciales y glosario

El contenido de estudio se escribe en Python y se valida contra el texto real de los PDF:

```bash
python3 fuentes/extraer_paginas.py "<carpeta con los PDF de la cátedra>" fuentes/pages.json   # no se sube: es el material completo
python3 fuentes/build_fuentes.py     # escribe js/content/fuentes.js
python3 fuentes/build_parciales.py   # escribe js/content/parciales.js
python3 fuentes/build_glosario.py    # escribe js/content/glosario.js y valida todos los enlaces a pasos
```

Cada script falla en voz alta: imprime las citas que no aparecen en el PDF y los enlaces a pasos que no existen. **No editar a mano los `.js` generados**; editar `fuentes/*_src.py`.

## 3. Arquitectura

Sin build. `index.html` carga `js/main.js` como módulo, con import map: `three` → `vendor/three.module.min.js`, `three/addons/` → `vendor/addons/`.

| Archivo | Responsabilidad |
|---|---|
| `js/main.js` | Rutas por hash (`#/`, `#/clase/N/C/S`, `#/doc/ID/C/S`, `#/parciales[/examen[/pregunta]]`, `#/parciales/tipo/T`, `#/glosario[/id]`, `#/buscar/texto`), arma portada y reproductor, conecta botones y teclado. Un solo `Stage` y un solo `Runner` para toda la app. El reproductor actualiza la URL con el paso actual (`history.replaceState`), así cada paso tiene enlace propio. |
| `js/ui/dom.js` | `h()` (crear nodos), `norm()` (minúsculas sin tildes) y `sourceBlock()` (bloque "Dice el PDF" con referencia y cita textual; las notas propias salen como "No está en el PDF"). |
| `js/ui/parciales.js` | Modo práctica: corrige solo multiple choice, selección múltiple, V/F, completar con desplegables, palabra libre y elegir del listado; las situaciones y definiciones muestran una respuesta modelo. `examItems()` aplana los ítems para el buscador y el reproductor. |
| `js/ui/glosario.js` | Glosario ordenado, filtro, categorías, índice alfabético y "aparece en N preguntas de parcial". |
| `js/ui/buscar.js` | Índice en memoria (glosario, capítulos, pasos con sus citas, preguntas) y buscador con lista desplegable y página de resultados. |
| `js/engine/stage.js` | Renderer WebGL, cámara, OrbitControls, luces con sombras, `CSS2DRenderer` para etiquetas, `hud` (indicadores) y `caption` (texto del paso). `setShift(frac)` corre el encuadre (usado en la portada). |
| `js/engine/runner.js` | `Runner` (carga capítulos, reproduce pasos, salta a un paso reconstruyendo la escena y reproduciendo los anteriores en modo instantáneo) y `Ctx` (ayudantes que usan los capítulos). |
| `js/engine/models.js` | Modelos procedurales y cachés de materiales, geometrías y texturas de texto. Convención: 1 unidad = 1 m, el frente de cada modelo mira a +Z, origen en el piso. |
| `js/engine/kits.js` | `boardChapter` (tablero de conceptos que genera pasos solo), `depotBase` (depósito con zonas), `fillRack`, `StockPanel` (gráfico de stock 3D con columna de cajas), `simulateReorder`, `simulatePeriodic`, `barChart`, `node`, `platform`. |
| `js/content/*.js` | Contenido. Cada clase exporta `{ n, color, slides, title, source, summary, chapters, temario }`. |
| `js/content/shared.js` | Escenas compartidas: diagrama H, leyenda de flujos, queso suizo, caja chica, documento de pedido. |
| `js/content/index.js` | Registro `CLASES`, `DOCS`, `EXAMEN` (temas de examen con enlace al capítulo) y `ambient` (escena de portada). Pega a cada paso su cita (`step.src`) desde `fuentes.js`, y reexporta `GLOSARIO`, `EXAMENES` y `TIPOS`. |
| `js/content/fuentes.js`, `parciales.js`, `glosario.js` | **Generados** por `fuentes/build_*.py`. No editar a mano. |

### Contrato de un capítulo

```js
{
  title: 'Título', slides: '13 a 15', summary: 'Una o dos oraciones.',
  view: [[camX, camY, camZ], [targetX, targetY, targetZ]],   // cámara inicial
  setup(c) { /* arma la escena; corre en modo instantáneo */ },
  steps: [ { title, text, cam: [[pos], [target]], run: async c => { ... } } ],
  notes: '<p>HTML opcional (avisos, correcciones)</p>',
  widget(slotEl, runner) { /* opcional: calculadora en el panel */ },
  autostart(c) { /* opcional: animación continua (portada) */ },
}
```

Reglas importantes de los pasos:
- Todo lo que anima debe pasar por los ayudantes de `Ctx` (`to`, `path`, `tween`, `wait`, `cam`, `pop`, `packet`, `count`...). Así funciona el modo instantáneo al saltar de paso. No usar `setTimeout` ni `requestAnimationFrame` propios.
- Un paso tiene que dejar la escena en el mismo estado si se reproduce animado o instantáneo.
- Para quitar etiquetas usar `c.clearTags(filtro)`. No borrar los elementos del DOM a mano: el `CSS2DRenderer` los vuelve a insertar.
- `c.o` es el lugar para guardar referencias entre `setup` y los pasos.

### Ayudantes de `Ctx` (runner.js)

`add(obj,x,y,z,ry)`, `to(obj,{x,y,z,rx,ry,rz,s,sx,sy,sz},dur,ease)`, `path(obj,[[x,z],...],velocidad,{face,reverse})`, `face`, `wait(s)`, `par(...promesas)`, `cam(pos,target,dur)`, `pop`, `vanish`, `hide`, `tag(objOPos,texto,tipo,{x,y,z,sub,big})`, `untag`, `clearTags`, `metric(clave,etiqueta,valor,tipo)`, `count`, `dropMetric`, `clearMetrics`, `pulse(obj,color,veces)`, `tint`, `loop(fn)`, `carry(persona,objeto)`, `drop(objeto,x,y,z,dur,padre)`, `link(a,b,{dashed,color,r,arc,points,arrow})` (devuelve `{group, curve}`), `packet(curve,{obj,color,dur})`, `stream(curve)`.

Tipos de etiqueta (colores con significado): `info`, `in` (amarillo, entrada), `out` y `ok` (verde), `cold` (azul, frío), `bad` (rojo, no apto o error), `warn` (naranja), `money`, `data`, `node` (rótulo oscuro), `axis`, `level`, `value`.

## 4. Cobertura del contenido

Ver `docs/mapa-diapositivas.md` para la tabla completa capítulo por capítulo. Resumen:

| Clase | Diapositivas | Capítulos | Notas |
|---|---|---|---|
| 1 Introducción | 46 | 10 | Diapositivas 1 a 4 (régimen, correlativas) no se representan: son administrativas. |
| 2 Compras | 45 | 8 | La diapositiva 4 es una portada. |
| 3 Calidad e indicadores | 32 | 6 | La encuesta y las tablas de las diapositivas 28 a 31 se resumen en un paso cada una. |
| 4 Almacenaje | 36 | 7 | Completa. |
| 5 Sistemas de información | 30 | 6 | Completa. |
| 6 Logística hospitalaria | 51 | 8 | Fotos de equipos (Pyxis, Omnicell, quirófano en Chile) se reemplazan por modelos genéricos. |
| 7 Provisión pública | 15 | 7 | Incluye la lectura de Tobar como capítulo 7. |
| 8 Errores de medicación | 39 | 7 | La infografía con cifras de la diapositiva 5 no se reproduce (cifras ilegibles en la fuente). |
| Documento recepción | 3 páginas | 2 | Incluye calculadora y tres casos de examen. |

Decisiones de contenido que hay que respetar:
- **No se incluyen imágenes de las diapositivas** (varias son de McGraw-Hill con derechos reservados y GitHub Pages es público). Los diagramas se reconstruyen en 3D.
- **Correcciones a la diapositiva de legislación (clase 7)**: la Ley 26.567 (2009) modificó la Ley de Farmacias 17.565 para restringir la venta a farmacias; no crea el PMO. La Ley 27.553 es de 2020, no de 2022. La Ley 26.912 figura como reacciones adversas pero parecería ser la ley antidopaje en el deporte: **no está verificado**. Están marcadas en una nota dentro del capítulo.
- Los casos de examen del documento de recepción dan **criterios** tomados del material, no respuestas cerradas; la decisión siempre la avala el farmacéutico.
- En clase 1, el ejemplo usa stock mínimo = stock de seguridad (4 cajas); se aclara en pantalla que es una elección del ejemplo.
- Tamaño de muestra del indicador de recepción: 67 ítems para N = 5000, 90 % de confianza, ±10 % (fórmula estándar con p = 0,5). El instructivo dice que lo calcula la planilla; la cifra es nuestra.

### Citas, parciales y glosario (v0.2)

- **Formato de una cita** (`step.src`, `item.src`, `term.src`): `{c, p, q}` es cita textual (c = clase `1`..`8`, `R` instructivo, `T` Tobar; p = diapositiva o página). `img: 1` = texto leído de una imagen de la diapositiva (no está como texto en el PDF, no se valida). `lay: 1` = diapositiva a dos columnas cuyo texto sale mezclado (clase 5 diapositivas 12 y 13). `{own}` = explicación o ejemplo propio, se muestra como "No está en el PDF".
- El texto `text` de cada paso es **nuestra** explicación y se muestra con el rótulo "En palabras simples". La cita va arriba, separada. 325 pasos con cita o nota; los pasos de repaso ("Todo junto") no llevan.
- **Parciales**: 6 exámenes y cuestionarios, 70 ítems. Transcriptos de fotos: el segundo examen tema 2 tiene el borde izquierdo cortado (texto reconstruido), el primer recuperatorio y el segundo examen tema 1 sólo tienen la página 2, y en el recuperatorio 2025 la opción c de la pregunta 5 está tapada. Las respuestas que no están textuales en el PDF llevan `dudosa` o `nota` y se muestran con "Ojo" o "Nota". Respuestas discutibles que conviene confirmar con el docente: primer examen 3E (cantidad a pedir y plazo de entrega), segundo examen 5-IV (sistema computarizado y gastos), "objetivo principal de la logística hospitalaria", 3-D del primer recuperatorio ("nivel de servicio" no está definido en el PDF) y los indicadores de dispensa (el PDF sólo los nombra).
- **Glosario**: 107 términos. Campo opcional `vida` (ejemplo de la vida cotidiana); cuando está, `ej` se muestra como "En la farmacia". "Demanda" no tiene fórmula propia en el PDF: se aclara y se muestra dónde aparece como dato (Dm en el stock de seguridad, demanda no satisfecha en el stock neto). "Insumo" y "proveedor" no están definidos en el PDF; "cuarentena" no aparece como palabra (el PDF dice zona de no aptos).

## 5. Qué falta o se puede mejorar (priorizado)

1. **Revisión del dueño de la v0.2**, en especial las respuestas marcadas "Ojo" o "Nota" en los parciales.
2. **Modo decisión en la escena 3D.** El modo práctica actual es de formulario. Falta que el estudiante decida dentro de la escena (aceptar o rechazar un remito, a qué zona va una caja) y que la escena reaccione. Encaja como `widget` o como pasos con botones.
3. **Etiquetas que se pisan.** En escenas con muchos rótulos (pirámide de indicadores en clase 3, legislación en clase 7, barras de Remediar) algunos se superponen según el ángulo. Opciones: escalonar alturas, ocultar etiquetas de pasos anteriores o detectar colisiones en pantalla.
4. **Rendimiento en celulares de gama baja.** No se probó en dispositivos reales. Ideas: desactivar sombras o bajar `pixelRatio` si el FPS cae; un botón de "calidad baja".
5. **Verificar la Ley 26.912** con el docente o una fuente oficial y ajustar la nota.
6. **Accesibilidad.** Cada paso tiene texto, pero la escena 3D no tiene descripción alternativa propia. Falta probar con lector de pantalla.
7. **Imágenes propias.** Si el dueño consigue permiso o imágenes libres, se podría mostrar la diapositiva original junto al capítulo (hoy sólo se cita el número).
8. **Más preguntas.** El banco tiene sólo lo que estaba en las fotos. Si el dueño sube más exámenes, agregarlos en `fuentes/parciales_src.py` (cada ítem con `src` y `link`) y regenerar.
9. **Explicaciones de los pasos.** Ahora están separadas de la cita, pero los textos `text` de la v0.1 no se reescribieron uno por uno: algunas incluyen agregados propios menores (ejemplos, aclaraciones) sin marcar. El rótulo "En palabras simples" ya los presenta como explicación nuestra.

## 6. Problemas conocidos

- Las etiquetas HTML siempre se dibujan encima de los objetos (no se ocultan detrás de paredes).
- Al saltar a un paso, la escena se reconstruye: si un paso deja animaciones continuas (`loop`), arrancan de nuevo.
- La portada usa animación continua; con `prefers-reduced-motion` queda quieta.
- La navegación superior en celulares muy angostos se desplaza en horizontal y el botón "Recepción" queda parcialmente oculto hasta desplazar.
- En celular, el texto del paso (con la cita) ocupa hasta el 42 % de la escena; se puede desplazar dentro. Las citas completas están en el panel, en "Fuente del paso". `Stage.resize` abre el campo de visión en pantallas verticales (proporción de referencia 1,18, tope 66°) y `setLift(0.16)` sube el encuadre en el reproductor; aun así, en algunas escenas anchas (gráfico de stock de la clase 1, capítulo 9) los rótulos de los bordes se cortan en el celular.
- Controles en celular: barra flotante (`.dock`) en `main.js`; los controles del panel se ocultan por debajo de 900 px. El estado abierto o cerrado se guarda en `localStorage` (`gsd-dock`).
- El puntaje del modo práctica dura lo que la pestaña abierta; no se guarda.
- En la vista previa de Claude (artifact), la URL de la barra no refleja la ruta interna; los enlaces internos funcionan igual.

## 7. Convenciones

- Español rioplatense, oraciones en minúscula inicial salvo nombres propios, sin mayúsculas sostenidas en la interfaz (salvo el cartel "NO TOCAR INSUMOS NO APTOS", que reproduce el cartel real).
- Colores con significado: amarillo `#f2c230` entrada y atención, verde `#1f8a70` salida y correcto, azul `#2e86c1` frío, rojo `#c8423b` no apto o error, tinta `#12343b`.
- Tipografías: Barlow Condensed (títulos y señalética) y Atkinson Hyperlegible (texto).
- Al agregar un capítulo: declarar `slides`, mantener el orden del PDF, agregar sus citas en `fuentes/fuentes_src.py` (una lista por paso, en el mismo orden), regenerar, correr `tools/probar_capitulos.py` y mirar la captura del último paso.
- Nunca poner en la web una frase como si fuera del PDF sin que el validador la encuentre en `pages.json`.
