# STATUS: estado del proyecto para continuar

Documento de traspaso para otra persona o IA. Última actualización: 2026-12-15, versión 0.1.0.

## 1. Qué es y qué pidió el dueño

Web de estudio "Entendiendo la Gestión de Stock y Depósitos" para la materia de Farmacia Hospitalaria (UNAJ). Pedidos explícitos del dueño del repo:

1. Flujos de procesos interactivos con animaciones 3D (three.js) y elementos de depósito: trabajadores, camiones, pallets, medicamentos, cajas, estanterías, depósitos, stage de entrada y salida, zonas.
2. **3D en las 8 clases**, aunque algunas sean conceptuales (decisión del dueño; se le advirtió que en las clases 3, 5 y 7 el 3D es más ilustrativo que de proceso).
3. **Respetar la estructura de los PDF**: mismo orden, sin saltear conceptos. Cada capítulo declara qué diapositivas cubre.
4. Dejar `CHANGELOG.md` y este `STATUS.md`.
5. Si la versión no le gusta, se hace una nueva: priorizar iteración rápida.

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

## 3. Arquitectura

Sin build. `index.html` carga `js/main.js` como módulo, con import map: `three` → `vendor/three.module.min.js`, `three/addons/` → `vendor/addons/`.

| Archivo | Responsabilidad |
|---|---|
| `js/main.js` | Rutas por hash (`#/`, `#/clase/N/C`, `#/doc/ID/C`), arma portada y reproductor, conecta botones y teclado. Un solo `Stage` y un solo `Runner` para toda la app. |
| `js/engine/stage.js` | Renderer WebGL, cámara, OrbitControls, luces con sombras, `CSS2DRenderer` para etiquetas, `hud` (indicadores) y `caption` (texto del paso). `setShift(frac)` corre el encuadre (usado en la portada). |
| `js/engine/runner.js` | `Runner` (carga capítulos, reproduce pasos, salta a un paso reconstruyendo la escena y reproduciendo los anteriores en modo instantáneo) y `Ctx` (ayudantes que usan los capítulos). |
| `js/engine/models.js` | Modelos procedurales y cachés de materiales, geometrías y texturas de texto. Convención: 1 unidad = 1 m, el frente de cada modelo mira a +Z, origen en el piso. |
| `js/engine/kits.js` | `boardChapter` (tablero de conceptos que genera pasos solo), `depotBase` (depósito con zonas), `fillRack`, `StockPanel` (gráfico de stock 3D con columna de cajas), `simulateReorder`, `simulatePeriodic`, `barChart`, `node`, `platform`. |
| `js/content/*.js` | Contenido. Cada clase exporta `{ n, color, slides, title, source, summary, chapters, temario }`. |
| `js/content/shared.js` | Escenas compartidas: diagrama H, leyenda de flujos, queso suizo, caja chica, documento de pedido. |
| `js/content/index.js` | Registro `CLASES`, `DOCS`, `EXAMEN` (temas de examen con enlace al capítulo) y `ambient` (escena de portada). |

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

## 5. Qué falta o se puede mejorar (priorizado)

1. **Revisión del dueño.** Es la versión 0.1.0 para mirar. Esperar su devolución antes de grandes cambios.
2. **Modo práctica o decisión.** Se le propuso al dueño y quedó pendiente: casos de examen donde el estudiante elige (aceptar o rechazar un remito, a qué zona va una caja, qué tipo de stock es) y la escena reacciona. Encaja como un `widget` o como pasos con botones.
3. **Etiquetas que se pisan.** En escenas con muchos rótulos (pirámide de indicadores en clase 3, legislación en clase 7, barras de Remediar) algunos se superponen según el ángulo. Opciones: escalonar alturas, ocultar etiquetas de pasos anteriores o detectar colisiones en pantalla.
4. **Rendimiento en celulares de gama baja.** No se probó en dispositivos reales. Ideas: desactivar sombras o bajar `pixelRatio` si el FPS cae; un botón de "calidad baja".
5. **Verificar la Ley 26.912** con el docente o una fuente oficial y ajustar la nota.
6. **Accesibilidad.** Cada paso tiene texto, pero la escena 3D no tiene descripción alternativa propia. Falta probar con lector de pantalla.
7. **Imágenes propias.** Si el dueño consigue permiso o imágenes libres, se podría mostrar la diapositiva original junto al capítulo (hoy sólo se cita el número).
8. **Cuestionarios.** No hay preguntas de repaso por clase. Los exámenes subidos dan buen material (ver `EXAMEN` en `js/content/index.js`).

## 6. Problemas conocidos

- Las etiquetas HTML siempre se dibujan encima de los objetos (no se ocultan detrás de paredes).
- Al saltar a un paso, la escena se reconstruye: si un paso deja animaciones continuas (`loop`), arrancan de nuevo.
- La portada usa animación continua; con `prefers-reduced-motion` queda quieta.
- La navegación superior en celulares muy angostos se desplaza en horizontal y el botón "Recepción" queda parcialmente oculto hasta desplazar.

## 7. Convenciones

- Español rioplatense, oraciones en minúscula inicial salvo nombres propios, sin mayúsculas sostenidas en la interfaz (salvo el cartel "NO TOCAR INSUMOS NO APTOS", que reproduce el cartel real).
- Colores con significado: amarillo `#f2c230` entrada y atención, verde `#1f8a70` salida y correcto, azul `#2e86c1` frío, rojo `#c8423b` no apto o error, tinta `#12343b`.
- Tipografías: Barlow Condensed (títulos y señalética) y Atkinson Hyperlegible (texto).
- Al agregar un capítulo: declarar `slides`, mantener el orden del PDF, correr `tools/probar_capitulos.py` y mirar la captura del último paso.
