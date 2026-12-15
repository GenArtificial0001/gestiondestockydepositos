# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado semántico.

## [0.1.0] - 2026-12-15

Primera versión para revisar.

### Agregado
- Página única con portada (depósito 3D animado), listado de clases, documentos de cátedra y temas que más aparecen en los exámenes.
- Reproductor de capítulos: escena 3D a la izquierda, panel con capítulos, pasos, controles (reproducir, anterior, siguiente, reiniciar, velocidad) y temario de la clase. Atajos de teclado.
- Motor 3D propio sobre three.js r170: modelos procedurales (personas por rol, camión, pallet, cajas con etiqueta, estanterías, heladera con display de temperatura, armario automatizado, carrusel, reenvasadora, documentos, edificios, íconos), etiquetas HTML sobre la escena, indicadores en pantalla y animaciones por pasos que se pueden saltar.
- Kits de escena: tablero de conceptos, depósito base con zonas (stage de entrada, control de recepción, almacenamiento, cadena de frío, no aptos, stage de salida, registro), gráfico de stock con columna de cajas sincronizada, simuladores de punto de pedido y de períodos fijos, gráficos de barras, nodos y flujos.
- Contenido de las 8 clases en el orden de los PDF: 59 capítulos.
  - Clase 1 (10 capítulos): diagrama H del circuito hospitalario, objetivos, factores, costos, técnicas, ABC, nivel de stock, tipos de stock con fórmulas.
  - Clase 2 (8): cadena logística, ciclo de compra y pago, modelos de aprovisionamiento, proceso de compras, sistemas de compra, OC y remito, proveedores.
  - Clase 3 (6): estadística descriptiva, indicadores, cuadro de mandos, estructura de indicadores, niveles de uso, mejora continua.
  - Clase 4 (7): almacenamiento, condiciones físicas, no aptos, temperaturas y cadena de frío, vencimientos, FIFO/FEFO/LIFO, cobertura y roturas.
  - Clase 5 (6): historia, SIH, información y ventajas, datos mínimos económicos y farmacoterapéuticos, demanda.
  - Clase 6 (8): logística hospitalaria, subsistemas, errores y queso suizo, sistema ideal, unidosis, carruseles, SAD, Point of Care.
  - Clase 7 (7): provisión pública, niveles de atención, legislación (con nota de correcciones), proceso, desafíos, Remediar, lectura de Tobar.
  - Clase 8 (7): error de medicación, barreras por actor, cadena de Reason, situaciones de riesgo, recomendaciones e iceberg, prevención en el depósito, rol del técnico.
- Documento "Indicador de eficiencia en la recepción": los seis controles, muestra, fórmula ponderada, meta y archivo, con calculadora; y tres casos de recepción de los exámenes.
- Fuentes autoalojadas, favicon, diseño responsive (escena fija arriba en celular).
- `README.md`, `STATUS.md`, `docs/mapa-diapositivas.md` y scripts de prueba en `tools/`.

### Verificado
- Los 61 capítulos (59 de clases y 2 del documento) se recorren hasta el último paso sin errores de consola en Chrome sin cabeza (WebGL por software). Capturas revisadas a mano.
