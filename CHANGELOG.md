# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versionado semántico.

## [0.3.0] - 2026-12-15

Juego «El primer mes de Luz».

### Agregado
- Depósito 3D en tercera persona con 8 misiones y 29 situaciones: entrada, zonas, control, cobertura, tipos de stock, pedido, cuadro de mandos y remitos.
- Movimiento con teclado, joystick táctil, clic en el piso y recorrido automático al objetivo mediante A*.
- Interfaz responsive, diálogos con explicación y fuentes, cuatro tipos de interacción, puntaje, estrellas, menú de misiones y repaso de errores.
- Partida guardada por navegador y reanudación desde un cierre de misión o después de consultar una animación.
- Aviso y accesos al estudio si WebGL no está disponible.
- Pruebas de navegador en GitHub Actions, recorrido del juego en escritorio y celular emulado y regresión de los 61 capítulos. Capturas disponibles como artefactos de cada ejecución.

### Corregido
- Reanudar una partida justo después de completar una misión ya no busca una situación inexistente.
- Se invalidan efectos y listeners al salir del juego o cambiar de misión; los objetos móviles permanecen en el grupo que se limpia.
- El recorrido automático no sobrepasa sus puntos cuando baja la tasa de cuadros.
- El camión termina de llegar antes de abrir la primera situación.
- Los diálogos no imprimen valores `null`; el encuadre deja a Luz visible junto a la interfaz.
- El resultado diferencia preguntas pendientes de respuestas correctas. Los casos propuestos se identifican antes de responder.
- El comprobador de capítulos termina con error si detecta fallas.

### Verificado
- Pruebas ampliadas del juego a 1440 × 900 y 390 × 844 y los 61 capítulos aprobados: https://github.com/GenArtificial0001/gestiondestockydepositos/actions/runs/49586113951.

### Contenido
- Se conservaron sin modificaciones `fuentes/juego_src.py` y `js/content/juego.js`, incluidas sus citas previamente generadas. No se agregaron citas nuevas. Una regeneración exige el `pages.json` original, no versionado.

## [0.2.2] - 2026-12-15

### Cambiado
- El recuadro con las citas del paso, en el panel, lleva como título el número y el nombre del paso (igual que en la lista) en lugar de "Fuente del paso N".

## [0.2.1] - 2026-12-15

### Agregado
- **Controles flotantes en el celular** (pantallas de hasta 900 px): un botón fijo abajo a la derecha, con el número de paso, abre y cierra la barra con Anterior, Reproducir o Pausa, Siguiente, Reiniciar y Velocidad. Queda abierta mientras se usa y recuerda si estaba abierta. En pantallas de menos de 380 px los botones van sin texto. En escritorio siguen los controles del panel.
- Glosario: "El barco del inventario" y sus cuatro rocas (fallas en planeación, errores en la determinación de la demanda, proveedores no confiables en lead times y calidad, fallas en comunicación), con palabras simples, un ejemplo en la farmacia y un ejemplo de la vida cotidiana. La diapositiva 8 sólo nombra las rocas: la explicación está marcada como propia. 107 términos en total.

### Cambiado
- Glosario: la barra de filtro es más compacta (las categorías pasan a una lista desplegable y el índice alfabético a una sola fila) y, al escribir, la página baja hasta el primer resultado, con su cita del PDF a la vista. Antes, con la barra fija de tres filas, el resultado quedaba debajo del borde de la pantalla.
- En pantallas verticales la cámara abre el campo de visión para mostrar el mismo ancho que en escritorio, y la escena se dibuja más arriba para que el texto del paso no la tape.

## [0.2.0] - 2026-12-15

Versión orientada a los parciales y a poder comprobar cada dato contra el PDF.

### Agregado
- **Cita del PDF en cada paso.** El texto de la escena muestra "Dice el PDF", la clase y la diapositiva (o la página del instructivo y de Tobar) y la frase textual; debajo, "En palabras simples" con nuestra explicación. Lo que no está en el PDF se marca "No está en el PDF". El panel suma "Fuente del paso" con todas las citas completas. 325 pasos con fuente.
- Validador de citas (`fuentes/`): cada frase se busca en el texto extraído de los PDF y se ubica la diapositiva automáticamente. Las frases que salen de imágenes se marcan como "texto de la imagen".
- **Practicar los parciales** (`#/parciales`): 70 consignas de 6 exámenes y cuestionarios transcriptas de las fotos, con su tipo de consigna y puntaje: multiple choice con cruz, selección múltiple, verdadero o falso, completar párrafo con palabras dadas y distractores, completar con una palabra, elegir del listado, situación planteada y definir o explicar. Corrección automática donde se puede y respuesta modelo en las abiertas, siempre con la cita que respalda la respuesta y un botón a la animación. Filtro por tipo de consigna y puntaje de la sesión.
- **Glosario** (`#/glosario`): 102 términos con explicación simple, fórmula, ejemplo, cita del PDF, enlace a la animación y lista de preguntas de parcial donde aparecen. Filtro, categorías e índice alfabético.
- **Buscador** en la barra superior: busca sin importar tildes en el glosario, los capítulos, cada paso animado (título, explicación y cita) y las preguntas. Lleva directo al paso de la animación.
- Enlace propio para cada paso (`#/clase/N/C/S`); la URL se actualiza al avanzar.
- En el reproductor, "Se pregunta en los parciales" lista las preguntas que se responden con el capítulo y resalta las del paso actual.
- Portada: sección "Preparar los parciales".

### Cambiado
- Clase 1, capítulo 1, paso 2: se quitó una oración propia que parecía del PDF ("En el hospital, el stock circula…") y se avisa que la diapositiva 7 da una segunda definición de gestión de stock.
- Barra superior en dos filas por debajo de 1240 px de ancho.

### Verificado
- Todas las citas (pasos, parciales y glosario) se encuentran en el texto de los PDF; 182 enlaces a pasos apuntan a pasos que existen y se revisó a mano que cada uno muestre el tema.
- Los 61 capítulos siguen recorriéndose hasta el último paso sin errores de consola. Parciales, glosario y buscador probados en escritorio y en celular (390 px).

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
