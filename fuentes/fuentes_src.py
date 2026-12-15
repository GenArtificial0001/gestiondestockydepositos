# Fuentes de cada paso: cita textual del PDF (se ubica la diapositiva automáticamente).
# Q(texto, c=clase) cita literal; I(p, texto) texto leído de una imagen de la diapositiva p;
# P(p, texto) cita en una diapositiva con columnas mezcladas; O(nota) explicación o ejemplo propio.
def Q(q, c=None): return {'k': 'q', 'q': q, 'c': c}
def I(p, q, c=None): return {'k': 'img', 'p': p, 'q': q, 'c': c}
def P(p, q, c=None): return {'k': 'p', 'p': p, 'q': q, 'c': c}
def O(n): return {'k': 'own', 'q': n}
EJ = O('Los números de la escena son un ejemplo nuestro, no están en el PDF.')

FU = {}
# ============================================================ CLASE 1
FU[1] = [
 [ # 1 Qué es la gestión de stock
  [Q('Gestionar Ocuparse de la administración, organización y funcionamiento de una empresa, actividad económica u organismo. (definición RAE 2024)')],
  [Q('El organizar, planificar y controlar el conjunto de stocks pertenecientes a una Organización.')],
  [I(6, 'Diagrama "Gestión de stock": Proveedores, Compras, Farmacia, Almacenes, Unidades/Servicios. Flecha continua: flujo de materiales.')],
  [I(6, 'Flecha punteada: flujo de información. "Pedidos de reposición" de Unidades/Servicios hacia Compras.')],
  [I(6, 'Actividades de compra y pedidos a proveedores. Actividades de recepción, almacenamiento y gestión de existencias. Actividades de transporte y distribución. Almacenamiento y actividades del usuario final.')],
  [Q('La gestión de existencias, gestión de inventarios o gestión de stocks regula el flujo entre las entradas de existencias y las salidas.'),
   Q('La forma de regular el flujo de entrada es variando la frecuencia y el tamaño de los pedidos que se realicen a los proveedores.'),
   Q('El control sobre el flujo de salida es mucho menor pues las condiciones son impuestas por los consumidores.')],
 ],
 [ # 2 Barco
  [I(8, 'Imagen: un barco sobre el agua con el rótulo INVENTARIO.'), O('La diapositiva es sólo una imagen; la lectura "mucho stock tapa los problemas" es nuestra.')],
  [I(8, 'Imagen: debajo del agua aparecen las rocas.'), O('Interpretación nuestra de la imagen.')],
  [I(8, 'FALLAS EN PLANEACIÓN. ERRORES EN DETERMINACIÓN DE LA DEMANDA. PROVEEDORES NO CONFIABLES EN LEAD TIMES Y CALIDAD. FALLAS EN COMUNICACIÓN.')],
  [O('Conclusión nuestra a partir de la imagen de la diapositiva 8.')],
 ],
 [ # 3 Objetivos (tablero)
  [Q('Gestión de Stocks - Objetivos. - Factores. - Costos. - Técnicas. Stocks - Definición. - Tipos. Gestión de Stocks - Aprovisionamiento. - Calidad.')],
  [Q('Mantener el volumen del stock al más bajo nivel compatible con el suministro regular de las necesidades del hospital.')],
  [Q('Minimizar el importe total del inventario.')],
  [Q('Minimizar las roturas de stocks.')],
  [Q('Procurar una eficiente utilización de los recursos.')],
  [Q('Realizar una proyección de la evolución del consumo que permita establecer un programa de compras.')],
  [Q('Estableciendo una previsión de consumo.'), Q('Estudiando los plazos de entrega del proveedor.'), Q('Realización de inventarios periódicos'), Q('Utilizando una aplicación informática de gestión que realice análisis de consumos por grupo terapéutico, principio activo (p.a.), especialidad medicinal, servicio, paciente')],
  [Q('El objetivo básico es mantener un nivel de stock óptimo.'), Q('pero siempre de forma que su almacenamiento resulte rentable, evitando que haya un exceso inútil del mismo.')],
  None,
 ],
 [ # 4 Factores
  [Q('Factores Controlables Aquellos que dependen directamente de la gestión interna del servicio de farmacia o depósito.'), Q('Cantidad a pedir Fecha de pedido Costo del pedido')],
  [Q('Stock de seguridad Sistema de rotación Comunicación eficaz entre áreas (Farmacia, Depósito, Servicios) Frecuencia de inventarios')],
  [Q('Aquellos que no pueden ser controlados directamente por el equipo logístico o de farmacia, pero que sí deben ser considerados al planificar.'), Q('Demanda Plazo de entrega del proveedor Eventos externos Caducidad de los medicamentos. Espacio en el almacén Variabilidad de precios')],
  [Q('La farmacia hospitalaria del Hospital Belgrano recibe tarde los pedidos de antibióticos por parte del proveedor, debido a una huelga externa.'), O('La diapositiva plantea la actividad sin resolverla: la clasificación es una propuesta nuestra.')],
  [Q('en el depósito, los medicamentos refrigerados presentan temperaturas inadecuadas por fallas en los sensores de frío.'), O('Propuesta nuestra: el mantenimiento de los equipos depende de la gestión interna.')],
  [Q('el personal de enfermería no comunica los nuevos requerimientos surgidos por un brote infeccioso.'), O('Propuesta nuestra de clasificación.')],
  [Q('los responsables de inventario no han realizado el conteo mensual y que no se capacitó al personal nuevo en la gestión digital del stock.'), O('Propuesta nuestra de clasificación.')],
 ],
 [ # 5 Costos (tablero)
  [Q('1. Costo de adquisición • Precio directo de compra de medicamentos o insumos. • Incluye impuestos, fletes y embalaje (si aplica). Ejemplo: compra de sueros y antibióticos para unidades críticas.')],
  [Q('2. Costo de almacenamiento • Espacio físico: alquiler o mantenimiento de depósitos. • Equipos de conservación: refrigeradores, estanterías especiales.')],
  [Q('3. Costo de mantenimiento de stock • Personal asignado (farmacéuticos, auxiliares, logísticos). • Sistemas informáticos y software de gestión.')],
  [Q('4. Costo por rotura o deterioro • Pérdida de insumos por mal almacenamiento, accidentes o vencimiento.')],
  [Q('5. Costo de quiebre de stock • Impacto por falta de insumo en momento crítico.'), Q('Ejemplo: suspensión de cirugía por falta de anestésico específico.')],
  [Q('6. Costo financiero (capital inmovilizado) • Dinero invertido en productos no utilizados.')],
  [Q('7. Costos administrativos • Tiempo invertido en control de inventario, documentación, pedidos.')],
  None,
 ],
 [ # 6 Técnicas (tablero)
  [Q('Para una buena gestión logística de stocks hay que controlar: Flujo de Entrada y Salida.'), Q('Elaborar correctas propuestas de pedido. Analizar la utilización de medicamentos. Asignar costos a cada Área, Servicio ó Unidad. Elaborar informes rigurosos.')],
  [Q('1 - Automatización de los pedidos mediante la solicitud del pedido a través del Sistema Informático.'), Q('No se produce desplazamiento de personal. Disminuyen los errores de transcripción.')],
  [Q('2 - Controles periódicos de inventario.')],
  [Q('3 - Utilizar sistemas automatizados de clasificación, almacenaje y dispensación (tipo Kardex®)')],
  [Q('4 - Realizar Clasificación ABC de los insumos')],
  None,
 ],
 [ # 7 ABC
  [I(23, 'Técnica ABC: Es un sistema de clasificación de los artículos con objeto de realizar un seguimiento más estrecho de las existencias.')],
  [I(23, 'GRUPO A: medicamentos muy importantes desde el punto de vista económico. GRUPO B: moderadamente importantes. GRUPO C: poco importantes.')],
  [Q('GRUPO A: Sus existencias representan un % Pequeño respecto al total de medicamentos pero suponen la mayor parte del gasto (70%‐80%).'), Q('GRUPO BC: Representan un % alto en unidades físicas respecto al total (70%‐80%) pero suponen muy poco gasto (10%-15%).')],
  [I(24, 'Clasificación ABC (Diagrama de Paretto): eje % gasto (70, 85, 100) y eje % artículos (15, 30, 100).')],
  [Q('El grupo A requiere una especial vigilancia, seguimiento y control, porque el costo de almacenaje es muy alto. Su inventario deberá realizarse con más frecuencia que en el resto de los grupos.'), Q('El grupo C es lo contrario, porque el % no tiene una incidencia importante sobre el valor total del stock.')],
 ],
 [ # 8 Stock y nivel de stock
  [Q('Conjunto de artículos acumulados en espera de su utilización más o menos próxima.')],
  [Q('Cantidad de existencias de un medicamento almacenado en un momento dado.'), EJ],
  [I(28, 'Nivel de stock: "Movimiento del stock de un hipotético medicamento", de A a B en el tiempo.')],
  [I(29, 'Nivel de stock: unidades de medicamento en el tiempo; la flecha "Aprovisionamiento" marca la reposición.')],
 ],
 [ # 9 Criterio funcional
  [Q('Tipos de Stock Criterio funcional Stock Activo. Stock Máximo y Mínimo. Stock de Seguridad. Stock de Alerta. Stock Estacional. Stock Sobrante.'), O('El consumo de 1 caja por día y el plazo de 5 días son un ejemplo nuestro.')],
  [Q('STOCK ACTIVO: Cantidad de existencias que debe tener una farmacia en su depósito para satisfacer la demanda en un periodo determinado de tiempo.')],
  [Q('Límite superior de las existencias que un depósito puede almacenar con el fin de satisfacer la demanda al menor costo posible.'), Q('Límite inferior de las existencias que un depósito puede almacenar con el fin de continuar satisfaciendo la demanda en un momento determinado.'), Q('Existen aplicaciones informáticas que establecen para cada articulo su stock máximo y mínimo, basándose en su consumo.'), O('Que el mínimo sea igual al stock de seguridad es una elección de nuestro ejemplo.')],
  [Q('Cantidad de existencias adicionales que un depósito puede almacenar con el fin de hacer frente a imprevistos relacionados con cambios en la demanda o retrasos de los proveedores.'), I(35, 'Stock de seguridad. ¿Cómo se calcula? Varias formas: a) Consumo máximo mensual × nº de días plazo de seguridad / 30 días. b) Stock de seguridad = (Pme − Pe) × Dm. Pme = Plazo máximo de entrega en días. Pe = Plazo de entrega. Dm = Demanda media anual de artículo.')],
  [Q('Cantidad de existencias situada entre el stock máximo y el mínimo, necesarias para hacer frente a la demanda durante el período de reposición.'), Q('Cuando las existencias alcanzan este volumen de stock, se ha de realizar un nuevo pedido. Por tanto, el stock de alerta nos indica el punto de pedido.'), I(37, 'P.p. = Stock de seguridad + Consumo previsto durante la entrega (Consumo medio diario × Días obtención pedido).')],
  [I(38, 'Gráfico: Existencias entre stock máximo y stock mínimo; al tocar el stock de alerta, "pedido"; luego "recepción".'), EJ],
  [I(35, 'Gráficos de la diapositiva: "Sobrestocaje" y "Ruptura de stock".'), O('El atraso de 3 días es un ejemplo nuestro.')],
  [Q('Cantidad de existencias adicional para hacer frente a un aumento esperado del consumo por cambio de estación o temporada.'), Q('Broncodilatadores en primavera. - Antivirales en período gripal.')],
  [Q('STOCK SOBRANTE: Cantidad de existencias con las que no se contaba al inicio de la gestión'), Q('Errores en la emisión del pedido o en su transporte. - Devoluciones a proveedor no admitidas. - Devoluciones de planta porque no se utiliza (por cambio de tratamiento, por alta, etc.). - Devoluciones de pacientes externos.')],
 ],
 [ # 10 Criterio operativo
  [Q('STOCK ÓPTIMO: Cantidad de existencias en el depósito que compatibiliza con la demanda habitual y una rentabilidad maximizada teniendo en cuenta los costos de almacenaje.')],
  [Q('STOCK CERO: Es una estrategia logística y de producción que busca disminuir al mínimo el número de existencias en el depósito con el fin de rebajar costes operativos.'), Q('Consiste en trabajar bajo demanda, es decir, sólo se compra el medicamento cuando se necesita para atender a un paciente concreto.')],
  [Q('Aplicar stock cero puede ser una estrategia justificada en farmacia hospitalaria, siempre que se haga de forma controlada y planificada.'), Q('Baja rotación Suturas quirúrgicas especializadas Evita vencimientos y uso de espacio innecesario')],
  [Q('Medicamentos críticos (Ej.: adrenalina, atropina) → Riesgo de vida si hay demora.'), Q('Insumos con entrega impredecible → Faltantes si el proveedor falla.'), Q('Productos con demanda altamente variable → Dificultad para predecir uso exacto.')],
  [Q('STOCK FÍSICO: Cantidad de existencias disponibles el depósito y que marca realmente el inventario en un momento determinado. Nunca puede ser negativo.'), EJ],
  [Q('STOCK NETO: Es el stock físico menos la demanda no satisfecha. Esta cantidad sí puede ser negativa.'), EJ],
  [Q('STOCK DISPONIBLE: Es el stock físico, más los pedidos en curso del insumo a los proveedores, menos la demanda insatisfecha.'), EJ],
 ],
]

# ============================================================ CLASE 2
SOLPED = 'Ciclo de compra y pago (gráfico): Necesidad de Compra; Generación y Aprobación de la solicitud de Pedido (SOLPED); Proceso de Cotización; Generación de Orden de Compra; Envío de Orden de Compra; Recepción de Productos o Servicios; Pago.'
FU[2] = [
 [
  [I(3, 'PROVEEDOR → GESTIÓN DE PROVEEDORES → COMPRAS Y APROV. → ALMACENAJE → DISTRIBUCIÓN → PUNTO DE CONSUMO')],
  [I(3, 'LOGÍSTICA INVERSA (flecha de vuelta, del punto de consumo al proveedor).'), O('La diapositiva sólo la nombra; la explicación de las devoluciones es nuestra.')],
  [I(3, 'PLANIFICACIÓN Y CONTROL PRESUPUESTARIO (recuadro que encierra toda la cadena).')],
 ],
 [[I(5, SOLPED)] + ([O('El gráfico sólo nombra las etapas; la explicación de cada una es nuestra.')] if i else []) for i in range(7)],
 [
  [Q('Aprovisionamiento Consiste en adquirir y poner a disposición del hospital los medicamentos necesarios para la actividad diaria, garantizando el abastecimiento de las cantidades requeridas en término de tiempo, calidad y precio.')],
  [Q('Compras Proceso de adquisición de medicamentos, productos médicos, etc. en la cantidad necesaria, a la calidad adecuada y al precio conveniente, puestos a disposición de operaciones en el lugar y momento requerido.')],
  [Q('La logística del aprovisionamiento se ocupa del proceso de adquisición y almacenamiento de medicamentos y productos médicos desde los proveedores hasta el hospital.'), Q('Integración del aprovisionamiento a la estrategia global del hospital.')],
  [Q('Dada su importancia existe la necesidad de su diseño sea : - Flexible. Dinámica. - Sincronizada con los sistemas de producción, control y reducción de costos. - Desarrollo de herramientas analíticas y de control para el logro de objetivos.')],
  [Q('Factores ¿Cuándo? ¿Cuánto? - La importancia terapéutica del medicamento. - La frecuencia de utilización. - El volumen físico que ocupa en el almacén. - El precio unitario del medicamento. - La estimación del consumo. - Los costos de la gestión del pedido.')],
  None,
 ],
 [
  [Q('Modelos que determinan la Gestión: - Por Períodos Fijos. - Por Punto de Pedidos.')],
  [Q('Se realiza mediante un calendario fijo (por ejemplo, todos los primeros de mes).'), Q('a) Pedido de cantidades iguales en fechas fijas.'), I(13, 'El periodo de reaprovisionamiento es fijo. La cantidad que llega al almacén siempre es la misma. El stock medio es el resultado de dividir la cantidad de pedido entre 2 (SM = Q/2).')],
  [Q('b) Pedido de cantidades variables en fechas fijas.'), I(14, 'SM = Σ(a + b) / 2n')],
  [O('El pico de demanda es un ejemplo nuestro: la diapositiva no lo plantea, pero el primer examen pregunta si en períodos fijos el riesgo de quiebre es mayor ante picos de demanda.')],
  [Q('Consiste en pedir cuando se alcanza el stock de alerta (el punto de pedido).'), Q('El punto de pedido es el nivel de existencias que exige la realización de un nuevo pedido a fin de satisfacer las necesidades de consumo.'), I(16, 'P.p. = Stock de seguridad + Consumo previsto durante la entrega')],
  [Q('El cálculo exacto de la cantidad óptima de pedido requiere conocer: • Los consumos o la estimación de las necesidades anuales. • El precio unitario de adquisición. • Los costos de financiación del inventario inmovilizado. • Los costos de gestión del pedido.')],
 ],
 [
  [I(18, 'COMPRA: actividades para adquirir / contratar los bienes y servicios necesarios para prestar la asistencia sanitaria. + LOGÍSTICA DEL APROVISIONAMIENTO: actividades para mantener un flujo eficiente de productos, desde el origen hasta el punto de consumo, con el objeto de satisfacer las necesidades de los pacientes.')],
  [I(19, 'Proceso de compras. Necesidades → Catálogo de artículos → Definir especificaciones técnicas y de calidad → Búsqueda de productos-mercado. Solicitud de documentación técnica y muestras → Verificación/pruebas de productos-mercados → Catálogo de productos homologados y no homologados → Negociación/Contratación.')],
  [I(20, 'PROCESO DE COMPRAS: Requisición de Compra; Análisis de Mercado; Identificación de Proveedores; Cotizaciones o Licitaciones (RFx); Negociación con Proveedores; Orden de Compra y/o Contrato; Entrega del bien o servicio; Pago al proveedor; Administración de Relación con Proveedor.')],
 ],
 [
  [Q('Compras Centralizadas - Consisten en una oficina donde se concentran todas las adquisiciones que necesita el Ministerio y/o Hospitales.')],
  [Q('Uniformar los criterios en cuanto al abastecimiento de medicamentos facilitando el control de los stock.'), Q('Compras de pedidos con un volumen mayor. • Estandarización de calidades de medicamentos.'), Q('Disminución de costos fijos, internos, de la operación (Hay menos personal asignado, se evita duplicidad de funciones).')],
  [Q('En situaciones de Urgencia/Emergencia encontraran obstáculos para un pronto suministro.'), Q('El Personal de este departamento esta lejos desde donde se utilizan los productos, ajeno a los problemas puntuales que se tienen.')],
  [Q('Consisten en que hay una oficina en cada Hospital donde se adquieren las necesidades para abastecer las demandas de los servicios.')],
  [Q('Existe una relación directa con los Servicios del Hospital o con las Áreas Productivas.'), Q('Reacción en Urgencias es mas rápida.'), Q('No se logra buen descuento por el volumen de las cantidades requeridas.'), Q('Aumento de los costos fijos, mayor cantidad de personal.')],
  [Q('Existe un Departamento Central de Compras donde se compran los insumos que son comunes a todos los Hospitales, y dejan en libertad a cada oficina en particular para que traten directamente con proveedores, para obtener los materiales o productos complementarios.')],
  [I(30, 'Tres redes dibujadas: Centralizada, Descentralizada, Distribuida.')],
 ],
 [
  [Q('La metodología de compras depende la legislación de cada país, provincia o ciudad y a su vez la cada institución.')],
  [Q('Compra directa: Se realizan directamente desde la institución a un proveedor particular. Monto fijo.'), Q('Licitación Privada: Se realizan desde la institución, con aprobación de la autoridad sanitaria (Ministerio de Salud). Se publica en portales y se presentan diversos proveedores.'), Q('Licitación Pública: Se realizan desde el Ministerio de Salud o su equivalente. Compras centralizadas.')],
  [Q('Documento emitido por el Hospital o Ministerio de Salud donde se detallan los medicamentos o PM solicitados al proveedor. Donde se identifica al proveedor, Nombre del Medicamento, Presentación y condiciones de entrega. Inmediata o según necesidad.')],
  [Q('Remito. Documento elaborado por el proveedor donde detalla lo productos entregados.')],
  [Q('Deben coincidir uno con otro. Cualquier cambio debe ser fundamentado y justificado.')],
 ],
 [
  [Q('Es un proceso de negocio que permite a una organización seleccionar adecuadamente a sus proveedores y negociar los mejores precios de bienes y servicios que compra.')],
  [Q('La gestión de proveedores es clave en los procesos de toma de decisiones de una organización porque los proveedores controlan cuánto se paga por bienes y servicios.'), Q('En algunas ocasiones los proveedores pueden estar en una situación de poder.')],
  [Q('Los Hospitales deben disponer de un listado de proveedores seleccionados que puedan satisfacer las necesidades de compra de la organización.'), Q('Todas las compras realizadas por el Hospital deben realizarse a proveedores incluidos en este listado.'), Q('Disponer de habilitación del organismo y/o acreditaciones')],
  [Q('El servicio de Farmacia debe evaluar periódicamente (al menos una vez al año) el comportamiento de sus proveedores.'), Q('dividir el número de incidencias o no conformidades de cada uno de los proveedores entre el número de pedidos servidos.'), EJ],
  [I(43, 'Gráfico: MERCADO DE PROVEEDORES → EVALUACIÓN Y SELECCIÓN INICIAL → SEGUIMIENTO → ¿conforme? → EVALUACIÓN CONTINUA / SOLICITUD DE MEJORAS / DESCARTADO → PANEL DE PROVEEDORES.')],
 ],
]

# ============================================================ CLASE 3
FU[3] = [
 [
  [Q('Es una ciencia y una rama de las matemáticas con la cuál se recolecta, analiza, describe y estudia una serie de datos a fin de establecer comparaciones o variabilidades que permitan comprender un fenómeno en particular.'), O('Los 30 datos de consumo son inventados para el ejemplo.')],
  [Q('Nos permite presentar de manera resumida y organizada los datos numéricos obtenidos tras un estudio o análisis en particular.'), Q('Su objetivo, por lo tanto, es describir las características principales de los datos reunidos y evitar generalizaciones.')],
  [Q('Media: es el promedio de todos los datos de la muestra.')],
  [Q('Mediana: es el valor del medio de todos los datos ordenados de menor a mayor.')],
  [Q('Moda: es el valor que más se repite del conjunto de datos.'), Q('Por eso se recomienda combinar las medidas de tendencia central con las medidas de dispersión.')],
  [Q('Son datos estadísticos que sirven para evaluar cuán dispersos o juntos están los datos en un conjunto.'), Q('Desviación estándar (o desviación típica) Varianza Coeficiente de variación Rango Rango intercuartil Desviación media')],
 ],
 [
  [Q('Indicador Es una variable que pretende reflejar cierta situación y medir el grado o nivel con que ésta se manifiesta, de manera que resulte útil para evaluar cambios en el tiempo y hacer comparaciones en el espacio.')],
  [Q('útil para evaluar cambios en el tiempo'), EJ],
  [Q('hacer comparaciones en el espacio'), EJ],
  [Q('Toda organización necesita un sistema de indicadores para su control y para la toma de decisiones'), Q('lo que no se mide no se puede controlar, y lo que no se controla no se puede gestionar.'), Q('No se pueden tomar decisiones por simple intuición, y los indicadores muestran los puntos problemáticos de un proceso y su evolución')],
 ],
 [
  [Q('con el fin de poder pilotar y realizar el seguimiento del funcionamiento del Servicio de Farmacia, en base a la estrategia adoptada por el mismo')],
  [Q('Cuadro de mandos Consiste en una herramienta de gestión que recoge, organiza y presenta, de forma sinóptica (es decir, de forma clara, rápida y resumida) los indicadores de una organización, e informa de la evolución de los mismos.'), Q('Esta estructura definida se vehiculiza mediante una aplicación informática desarrollada a tal efecto')],
  [Q('Desarrollar una herramienta que permita el pilotaje y/o seguimiento del funcionamiento del Servicio de Farmacia, en base a la estrategia adoptada.'), Q('Conocer el estado actual del Servicio de Farmacia sobre una escala de valoración del mismo, y de sus niveles estratégicos y operativos.')],
  [Q('Misión: hace una referencia al motivo o la razón de la existencia del servicio, se relaciona con el momento presente en el que se desempeña la organización.'), Q('Visión: determina el lugar a dónde el servicio debe llegar, por eso su propósito tiene que ser ambicioso, pero sin olvidarse de ser realista.'), Q('Factores Críticos de Éxito')],
  [Q('b) Sistemade indicadores. Permite medir la implantación, desarrollo o seguimiento de la estrategia adoptada'), Q('c) Herramienta informática Para control y seguimiento del sistema de indicadores.')],
 ],
 [
  [Q('Si hemos utilizado los recursos previstos (estructura) • Si hacemos las actividades previstas (proceso) • Si estamosconsiguiendo lo que queríamos (resultados)'), Q('Es una medida cuantitativa que tomada de manera sistemática nos permite conocer como es el nivel de calidad de lo que estamos midiendo.')],
  [Q('Indicadores operativos. Son los indicadores “per se”. Definidos con sus características completas.'), Q('c)Indicadores Operativos. Se corresponden con el personal que realiza las actividades de los diferentes procesos, y que son los encargados de introducir los valores de los mismos.')],
  [Q('Indicadores ó niveles estratégicos. En nuestro modelo se equiparan con los procesos del Servicio de Farmacia, por lo que cada Proceso se convierte en un Indicador Estratégico.')],
  [Q('Indicador global del Servicio de Farmacia. Proviene de la ponderación conjunta de los indicadores estratégicos'), Q('Esta ponderación se realiza a dos niveles: Operativos – Proceso, y Procesos – Global Servicio de Farmacia.')],
  [Q('El desarrollo de buenos indicadores no es una tarea fácil ni puede abordarse sin un conocimiento profundo de Medicina, unido al de otras disciplinas como la Administración de Salud, la Estadística y la Epidemiología.'), Q('Validez: debe reflejar el aspecto de la calidad para el que se creó o establecióy no otro. • Confiabilidad: debe brindar el mismo resultadoen iguales circunstancias. • Comprensibilidad: debe comprenderse fácilmente qué aspecto de la calidad pretendereflejar. • Sencillez: debe ser sencillo de administrar, de aplicar y de explicar.')],
  [Q('Pueden ser de diversos tipos como calidad, eficiencia, eficacia, económicos, actividad. Interesa que haya pocos pero buenos')],
 ],
 [
  [Q('Investigar las posibles causas de la variabilidad en la práctica clínica e implantarmedidas para disminuirla en lo posible.'), Q('Proporcionar información para la toma de decisiones y proponer estrategiasde mejora en la asistenciasanitaria.')],
  [Q('c)Indicadores Operativos. Se corresponden con el personal que realiza las actividades de los diferentes procesos, y que son los encargados de introducir los valores de los mismos.')],
  [Q('b)Indicadoresde Proceso (Nivel Estratégico). Se corresponden con el nivel de los Gestores de Proceso')],
  [Q('a)Indicador Global del Servicio de Farmacia. Se corresponde con el nivel de Jefe de Servicio')],
  [Q('Para la obtención de indicadores oportunos es imprescindible desarrollar los Sistemas de Información que permitan recoger los datos necesarios para su elaboración.'), Q('Es necesario además el monitoreo de la calidad de las fuentes básicas de la información (historia clínica, sistemas de gestión de farmacia hospitalaria)')],
  [Q('¿Que medimos en la Farmacia Hospitalaria? • Indicadores de Recepción • Indicadores de Almacenamiento • Indicadores de Validación • Indicadores de Dispensación • Indicadores de Reenvasado'), O('Los valores de los indicadores de la escena son inventados.')],
 ],
 [
  [I(27, 'Mejora continua de la prescripción: Plan, Do, Check, Act (Planificar, Hacer, Verificar, Actuar), con indicadores para detectar áreas de mejora y comprobar el efecto de la intervención.')],
  [O('La cuña que impide retroceder es una imagen habitual del ciclo; no está en la diapositiva.')],
  [I(29, 'Encuesta de satisfacción a pacientes del servicio de farmacia.'), I(30, 'Tabla 3. Clasificación de las acciones de mejora implantadas en el Área de Atención Farmacéutica a Pacientes Externos.')],
  [I(31, 'Tabla de indicadores: Inversión (valor absoluto y relativo); Costo financiero y almacenaje por grupos A, B, C; Rotación; Flujos de entradas; Calidad de servicio (rupturas de stock); Gestión de obsoletos.')],
 ],
]

# ============================================================ CLASE 4
FU[4] = [
 [
  [I(3, 'PROVEEDOR → GESTIÓN DE PROVEEDORES → COMPRAS Y APROV. → ALMACENAJE → DISTRIBUCIÓN → PUNTO DE CONSUMO'), Q('Es la primer operación posteriores a la compra.')],
  [Q('Es la acción de guardar artículos o materiales en un lugar seguro, desde que se producen o reciben hasta que se necesitan o entregan.'), Q('Implica la ubicación o disposición, así como la custodia de todos los artículos del depósito. Es conveniente que haya un responsable de Depósito y Entrega.')],
  [Q('Depósito: Se refiere a un lugar específico designado para el almacenamiento temporal de artículos.'), Q('Se utiliza para guardar artículos que están en tránsito o que necesitan ser almacenados por un período corto de tiempo.')],
  [Q('Control de la exactitud de sus existencias. - Recepción cualitativa y cuantitativa de medicamentos, productos médicos y accesorios adquiridos. - Reclamos y devoluciones. - Seguridad contra imprevistos y robos. - Conservación de los materiales. - Reposición oportuna.')],
  [Q('Encontrar y entregar los medicamentos con mayor rapidez. - Conservarlos en buen estado. - Facilitar el trabajo en el centro de salud y hospital. - Evitar que se entreguen medicamentos en mal estado.'), Q('Por ello es muy importante que todos los hospitales y centros de dispensa cuenten con un lugar destinado al almacenamiento de los medicamentos.')],
 ],
 [
  [Q('Proteger a los medicamentos de la exposición directa del sol. Si el depósito cuenta con ventanas, éstas deben tener algún sistema de protección (cortinas, vidrios pintados o forrados con papel)')],
  [Q('El lugar debe tener una temperatura homogénea menor a 30 ºC. Por encima de estas temperaturas, a muchos medicamentos se les puede modificar el efecto esperado.')],
  [Q('Es importante observar que el lugar destinado al almacenamiento no sea húmedo.')],
  [Q('Que el lugar no tenga filtraciones o goteras, que las rejillas que se encuentren en el piso estén tapadas, que las ventanas se encuentren bien selladas.')],
  [Q('Los pisos y estantes deben ser limpiados con trapos húmedos Evitar levantar polvo.'), Q('No se debe usar ni aerosoles ni spray para desinfectar o aromatizar.')],
  [Q('Se debe combatir la presencia de plagas, como insectos o roedores. Nunca se deben usar aerosoles, se deben usar productos en gel y cebos debidamente identificados.')],
  [Q('Se debe evitar la presencia de animales domésticos (perros , gatos, aves), ya que los mismos son una fuente potencial de transmisión de plagas (pulgas, garrapatas, piojos).')],
  [Q('Los medicamentos deben estar ordenados en estantes o pallets y nunca en forma directa sobre el piso.')],
  [Q('Debe dejarse un espacio entre la última caja y la pared posterior del estante. Para asegurar la correcta ventilación')],
  [Q('No se puede comer dentro del depósito.. Los restos de comida pueden atraer a insectos (cucarachas y hormigas) y roedores.')],
 ],
 [
  [Q('El depósito debe contar con un espacio absolutamente separado (puede ser una caja claramente identificada) donde se guardaran los medicamentos que NO se encuentren aptos para su uso. Debe estar claramente identificado con carteles que digan: NO TOCAR INSUMOS NO APTOS.')],
  [Q('insumos que se encuentren vencidos, • insumos que hayan cambiado de color u olor, • insumos que hayan modificado cualquiera de las características habituales, • insumos cuyo envase haya llegado en malas condiciones, • insumos que haga dudar al responsable de la entrega de medicamentos, acerca de las buenas condiciones de los mismos.')],
  [Q('separando los medicamentos que se encuentren en malas condiciones, se evitará entregarlos por error a los pacientes.')],
 ],
 [
  [Q('La temperatura y la humedad de almacenamiento son dos condiciones ambientales que se deben controlar de manera permanente en las farmacias.'), Q('Permite garantizar que los medicamentos se conserven en las condiciones sugeridas por el fabricante')],
  [I(22, 'Tabla 1. Rangos de temperatura: temperatura ambiente controlada 15° a 30° C; guardar en refrigerador 2° a 8° C; guardar en congelador −20° a 0° C; consérvese en lugar fresco 8° a 15° C; sin indicación: hasta un máximo de 30° C.')],
  [I(22, 'Guardar en refrigerador: 2° a 8° C.'), O('El caso de la insulina glargina sale del primer recuperatorio (pregunta 4, párrafo II).')],
  [I(23, 'Planilla "Registro control de red de frío, temperatura y humedad ambiental".')],
  [I(24, 'Rótulo fotografiado: "CADENA DE FRÍO de 2°C a 8°C. Conservadora chica. Acondicionamiento… Se conserva 24 hrs a partir del horario de cierre. MUY FRÁGIL".'), O('Lo del envío sin refrigerante viene del recuperatorio 2025 (pregunta 6).')],
 ],
 [
  [Q('Cada Hospital debe disponer de una organización para detectar los medicamento y dispositivos médicos próximo a vencerse.'), O('Las fechas de las cajas son inventadas.')],
  [Q('Control de Calidad de la Gestión de Stocks Índice de rotación del stock. Índice de cobertura. Número de roturas de stock.')],
  [Q('Expresa el grado de renovación de los medicamentos almacenados durante un determinado período de tiempo. Se calcula dividiendo el importe del consumo entre el importe del inventario')],
  [Q('ÍNDICE DE ROTACIÓN = Consumo ($) Stock ($) Consumo: $ 4.200.000 Stock: $ 4.000.000 Índice de rotación = 1,05 (105%)')],
 ],
 [
  [Q('Es el movimiento ordenado de los productos almacenados, asegurando que se usen primero los que deben salir antes, ya sea por fecha de ingreso o vencimiento.'), Q('Minimizar el desperdicio por caducidad y/o deterioro. Optimizar el uso de recursos. Garantizar la seguridad del paciente. Mantener la trazabilidad y el control.')],
  [Q('FIFO (First In, First Out): Lo primero que entra al depósito es lo primero que se utiliza.'), Q('Se recibe una caja de insulina hoy y otra mañana, usás primero la de hoy.')],
  [Q('FEFO (First Expired, First Out): Se prioriza el uso del producto con la fecha de vencimiento más próxima.'), Q('Se tiene dos lotes de insulina: uno vence en octubre y otro en diciembre. Se usa primero el de octubre, aunque haya llegado después.')],
  [Q('LIFO (Last In, First Out): Lo último que entra es lo primero que se utiliza. Poco usado en farmacia hospitalaria, pero puede aplicarse en situaciones específicas de almacenamiento.'), Q('Se usa el lote más reciente de guantes descartables antes que los anteriores.')],
 ],
 [
  [Q('Calcula el tiempo (en días) que el stock disponible es capaz de cubrir la demanda.'), Q('ÍNDICE DE COBERTURA= Stock ($) x 30 días Consumo ($)'), O('El cálculo con los valores de la diapositiva 29 (28,6 días) es nuestro.')],
  [Q('Se produce cuando no se puede hacer frente a la demanda de un medicamento por falta de existencias en el almacén.'), Q('Lo ideal es reducir este número al mínimo.')],
  [Q('Solicitud al proveedor habitual fuera del periodo establecido. - Préstamo de otro hospital. - Pedido a un proveedor alternativo.')],
 ],
]

# ============================================================ CLASE 5
FU[5] = [
 [
  [Q('Los sistemas han existido desde hace mucho tiempo'), Q('Aunque no eran automatizados ni mucho menos sistematizados.')],
  [Q('En los sesenta, los únicos sistemas incorporados satisfactoriamente en los hospitales eran sistemas de facturación, adaptaciones de programas industriales que operaban en otros mercados.')],
  [Q('Entre los años 1970 y 1980, los sistemas de información se desarrollaron bajo la idea de atender las necesidades de departamentos individualizados'), Q('Primeros sistemas departamentales: laboratorio, farmacia, cuidados intensivos.')],
  [Q('Entre los años 1990 y 2000 se fue incorporando la implementación de interfases que permitió el intercambio de información entre varios sistemas, generando los que conocemos actualmente como Sistemas de Información Hospitalaria.'), Q('Se crean softwares para gestión clínica.')],
  [Q('La aparición de Internet permite telemedicina, teleconsulta y envío de resultados a distancia.'), Q('La farmacia hospitalaria comienza a integrarse con sistemas de stock y trazabilidad.')],
 ],
 [
  [Q('Es un conjunto integrado de componentes tecnológicos, humanos y organizativos que permite recoger, procesar, almacenar y distribuir información relevante para la gestión clínica, administrativa y logística de un Hospital.')],
  [Q('Es una herramienta digital que facilita la toma de decisiones, mejora la eficiencia operativa y garantiza la trazabilidad de procesos como: Atención médica Gestión de medicamentos y stock Facturación y administración Historia clínica electrónica Seguridad del paciente')],
  [Q('busca elevar la calidad de a atención del paciente'), Q('Construir un Sistema de Información Hospitalaria estandarizado donde el paciente sea el más beneficiado')],
  [Q('La industria sanitaria se encuentra significantemente retrasada si la comparamos a otras industrias en el aspecto de una incorporación total de la Tecnología de la Información.'), Q('El reto lo constituye el desarrollo de sistemas de trabajo (software) que tengan una enorme capacidad y den respuesta en un menor tiempo que los tradicionales sistemas de papel.')],
  [I(11, 'Esquema "Sistema de Información Hospitalaria (H.I.S.)": Pacientes → Admisión → Sincronización → Protocolos, Medicamentos, Pacientes, Estructura hospitalaria → Sistema de Gestión de Farmacia Hospitalaria → Administración, Distribución (Unidosis y Pyxis), Historial farmacológico, Indicadores.')],
 ],
 [
  [P(12, 'Administrativa: hace referencia a todo aquello relacionado con la gestión de recursos del hospital: recurso humano, material, monetario.')],
  [P(12, 'Clínica: hace referencia a todo aquello relacionado con el estado de salud del paciente: historial clínico, antecedentes, diagnósticos, tratamientos.')],
  [Q('Médico-Administrativa: hace referencia a todo aquello relacionado con la gestión de pacientes del hospital (datos que genera el paciente como usuario dentro del hospital)')],
  [Q('Ventajas de HIS'), P(13, 'Cumplimiento de estándares de calidad y acreditación; Respaldo en la toma de decisiones clínicas; Reducción de errores; Mejora en el control de inventario; Acceso remoto y telefarmacia (entre otras).')],
 ],
 [
  [Q('Estos sistemas de información en el campo del medicamento deben incluir las dos áreas de la gestión Económica Farmacoterapéutica Ambas deben estar integradas en un sistema que contemple todas las actividades del Servicio de Farmacia')],
  [Q('El Servicio de Farmacia establecerá en sus Normas y Procedimientos las características de la información: o Periodicidad o Tipo de información o Circuito dentro de la estructura del Centro.')],
  [Q('stock: volumen y valoración (Precio de Venta de Laboratorio, precio medio ponderado y/o valor contable u otros)'), Q('Implica el seguimiento del stock de medicamentos: entradas, salidas, vencimientos, rotación.')],
  [Q('Registro y evaluación de los proveedores: precios, tiempos de entrega, calidad del producto.')],
  [Q('Datos relativos a medicamentos devueltos y situación de los abonos.')],
  [Q('Algunas compras se hacen bajo condiciones especiales: descuentos, compras centralizadas, convenios. Este dato permite calcular el ahorro real y evaluar la eficiencia de las estrategias de adquisición.')],
 ],
 [
  [Q('Base de datos completa de todos los medicamentos disponibles en el sistema. Incluye nombre, principio activo, indicaciones, dosis, restricciones, y protocolos de uso.')],
  [Q('Cada área del hospital (ej. UTI, pediatría, oncología) se asocia a un centro de costos. Permite vincular el uso de medicamentos con el gasto por servicio')],
  [Q('Datos clínicos y demográficos del paciente: edad, diagnóstico, antecedentes, tratamientos activos.')],
  [Q('Control de existencias Se ajusta según el consumo por paciente y centro de costos'), Q('Global de medicamentos Determina qué se compra y cómo se gestiona el stock')],
 ],
 [
  [Q('Demanda Cantidad de insumos o medicamentos que se necesitan para atender adecuadamente a los pacientes durante un período determinado.'), O('Los consumos mensuales del gráfico son inventados.')],
  [Q('Volumen de atención: número de pacientes, consultas, internaciones, cirugías.'), Q('Cambios estacionales o emergencias: como brotes, campañas de vacunación, etc.')],
  [Q('Real Lo que efectivamente se ha consumido en un periodo anterior. Proyectada o estimada Lo que se espera consumir en el futuro, basado en datos y proyecciones. Potencial Lo que se podría consumir si se ampliaran servicios o cobertura.'), O('El +10 % de la proyección es un ejemplo nuestro.')],
  [Q('Las compras vendrán determinadas por los consumos'), Q('Se dispondrá de una aplicación informática que proporcione la información')],
  [Q('1. Análisis de consumo histórico'), Q('2. Prescripción médica y perfil epidemiológico'), Q('3. Indicadores de actividad asistencial'), Q('4. Protocolos y estándares de consumo'), Q('5. Sistema de gestión de inventario'), Q('6. Interacción con servicios clínicos')],
 ],
]

# ============================================================ CLASE 6
FU[6] = [
 [
  [Q('Adquisición, recepción y distribución de los diferentes insumos utilizados para mantener los servicios prestados por un centro hospitalario.'), Q('Dirigida a distribuir los medicamentos y los productos sanitarios necesarios para brindar una atención segura y continua al paciente.')],
  [Q('eficaz cuando consigue su objetivo primordial de tratar al enfermo y eficiente cuando logra hacerlo al menor coste posible.')],
  [Q('Entre 30-45% de los gastos presupuestarios de un hospital son relacionados con la logística y más del 50% pueden ser eliminados adoptando mejoras prácticas en los subprocesos.')],
 ],
 [
  [Q('Aprovisionamiento Proporcionar al sistema productivo los materiales necesarios para su función')],
  [Q('Almacenamiento Intermedio. Movimiento físico de materiales.')],
  [Q('Abastecer la demanda de los servicios. Transporte interno, frecuencia de entrega y sistema de distribución.')],
  [Q('Utilización del Medicamentos Medicamento'), Q('Eficacia Costo Seguridad')],
  [Q('Actividades Eficacia Costo Seguridad Clínicas Gestión Logísticas')],
 ],
 [
  [Q('Los errores de medicación suponen un problema sanitario de gran magnitud, con importantes repercusiones asistenciales y económicas.'), Q('Los Servicios de Farmacia Hospitalaria utilizan la mayoría de sus RRHH en el desempeño de actividades logísticas')],
  [I(9, 'Distribución de medicamentos: Prescripción → Transcripción → Preparación → Administración.')],
  [I(10, 'Distribución de errores de medicación: Prescripción 39 %, Transcripción 12 %, Preparación 11 %, Administración 38 %.')],
  [Q('El diagrama del queso suizo (también conocido como modelo del queso suizo de Reason) es una herramienta utilizada en gestión de riesgos'), Q('El objetivo es fortalecerlas para que los agujeros no se alineen.')],
  [Q('Sistema de prescripción electrónica, integrado en historia clínica, que incluya base de datos de información de medicamentos para la toma de decisiones clínicas')],
  [Q('Sistema automatizados de almacenamiento y dispensación de medicamentos')],
  [Q('Sistema integrado en la HC, para el registro de administración de medicamentos y verificación por código de barras, radiofrecuencia o similar, garantizando la correcta administración.')],
 ],
 [
  [Q('PEA: Prescripción Electrónica Asistida.')],
  [Q('AE: Administración Electrónica')],
  [Q('SAD: Sistema automatizado de dispensación.')],
  [Q('Carrusel VerticalHorizontal')],
  [Q('Sistema Informático de Gestión')],
  [Q('Lo inmediato no nos deja atender lo importante'), Q('Minimizar tareas rutinarias y liberar tiempo para dedicarlo a actividades de mayor valor añadido (gestión de la prescripción-optimización de la farmacoterapia)')],
  [Q('Transformación de los SF basados en la distribución, a los SF basados en la atención farmacéutica'), Q('Herramienta de Gestión facilitadora del cambio.')],
  None,
 ],
 [
  [Q('LOGÍSTICA INTRAHOSPITALARIA: Un reto específico de gestión Punto de Recepción Punto de Uso')],
  [Q('TRAZABILIDAD CONTROL DE INVENTARIOS EN TIEMPO REAL ANÁLISIS HOSPITAL ANÁLISIS MULTI-CENTRO')],
  [Q('Acondicionamiento de medicamentos: identificación unidosis'), I(22, 'Fotos de máquinas reenvasadoras de dosis unitarias.')],
  [I(23, 'Ejemplos de códigos de barras y código QR para identificar dosis.')],
 ],
 [
  [Q('Los carruseles son sistemas de almacenamiento y dispensación semiautomatizados, de configuración flexible, que almacenan y dispensan productos. Consta de un sistema rotatorio y un software de gestión específico.')],
  [O('La diapositiva muestra fotos; la escena del pedido en el terminal ilustra cómo funciona.')],
  [Q('Carruseles Horizontales: Soluciones para Farmacia Versatilidad en el diseño y configuración de los carruseles'), I(29, 'Carruseles Verticales: Soluciones para Farmacia (fotos).')],
  [Q('Alta productividad - Reducción de errores de preparación, especialmente para dosis unitarias. - Optimización del espacio - Inventario en tiempo real - Reducción de inventarios')],
  [Q('Preparación de pedidos de dosis unitaria. Mayor productividad y seguridad.'), Q('Almacenes pulmón en edificios satélites y centros dependientes.')],
 ],
 [
  [Q('Los sistemas automáticos de dispensación (SAD) son armarios automatizados, de configuración flexible, que almacenan y dispensan medicación.'), Q('Pyxis® Autodrugs® Omnicell®')],
  [Q('Aumentar la eficiencia del sistema de gestión logística de medicamentos (adquisición, recepción, almacenamiento y distribución) y disminuir los errores de medicación.')],
  [Q('Alta utilización de recursos humanos. - Disminución de los tiempos dedicados al cuidado del paciente.'), O('Los minutos del gráfico de la escena son ilustrativos.')],
  [Q('80s: primeras unidades en USA'), Q('1999: 1º Europa (Vall d’Hebron)'), Q('Lector de Códigos de Barras Configuración de Cajones Identificación por Huella Digital')],
  [Q('1ª - Sin control de prescripción en Farmacia'), Q('La enfermera retira la medicación del armario automatizado y administra.')],
  [Q('2ª - Con control de prescripción en Farmacia (Profile o Rx)'), Q('Las prescripciones se envían electrónicamente a Farmacia. Farmacia valida la prescripción')],
  [Q('Farmacia prepara la reposición de los armarios automatizados Traslado y reposición de los armarios automatizados Facturación al paciente. Monitorización y control.')],
  [Q('Seguridad al paciente, reducción de errores.'), Q('Reducción del espacio dedicado a almacenamiento de medicamentos y material sanitario.'), Q('Más dedicación a tareas clínicas.')],
 ],
 [
  [Q('es una aplicación clínica que utiliza la tecnología de código de barras en el usuario, el paciente y la medicación.'), Q('La información se transmite en tiempo real.')],
  [Q('con el fin de garantizar el paciente, el medicamento, la dosis, el momento y la vía apropiadas.')],
  [Q('Acceso a pie de cama de la información detallada del paciente, medicamentos y prescripción.'), Q('Verificación de las 5 R'), Q('Avisos por alergias')],
  [Q('Automatización: Soluciones Integradas Servicio de farmacia Almacén general Servidor Mercurio Zona Dosis unitaria Unidades de enfermería')],
 ],
]

# ============================================================ CLASE 7
FU[7] = [
 [
  [Q('Es el proceso mediante el cual las instituciones del sistema de salud público aseguran la disponibilidad, distribución y dispensación de medicamentos necesarios para la atención sanitaria, en función de criterios epidemiológicos, terapéuticos y sociales, con el objetivo de garantizar el derecho a la salud.'), Q('Provisión pública: Se refiere al abastecimiento de medicamentos por parte del Estado a través de diferentes organismos e instituciones.')],
  [Q('Selección de medicamentos: Basada en guías clínicas, protocolos y listados oficiales como el Formulario Terapéutico Nacional.')],
  [Q('Adquisición centralizada: Compras realizadas por organismos públicos (ej. Ministerio de Salud) para obtener mejores precios y asegurar cobertura.')],
  [Q('Distribución logística: Transporte y entrega a hospitales, centros de atención primaria y farmacias comunitarias.')],
  [Q('Dispensación gratuita o con cobertura: A través de programas como REMEDIAR, cobertura por obras sociales o seguros públicos.')],
  [Q('Monitoreo y trazabilidad: Control del uso, consumo, vencimientos y devoluciones para garantizar eficiencia y seguridad.')],
  None,
 ],
 [
  [Q('Primer Nivel de Atención: comprende efectores que brindan atención ambulatoria. Las principales acciones son: atención, prevención de enfermedades y promoción de la salud.'), Q('disponibilidad de medicamentos esenciales')],
  [Q('Comprende efectores donde se llevan a cabo acciones y servicios de atención ambulatoria especializada tales como neurología, traumatología, cardiología')],
  [Q('Comprende efectores donde se llevan a cabo acciones que por su alta complejidad médica y tecnológica resulta ser el último nivel de referencia.')],
  [O('La derivación del paciente entre niveles es una ilustración nuestra.')],
 ],
 [
  [Q('LN 23.660/1989: Regula las obras sociales, incluyendo la provisión de medicamentos a sus afiliados.'), Q('Decreto 1172/2003: Crea el Programa Remediar'), Q('LN 26.567/2009: Crea el Programa Médico Obligatorio (PMO)'), O('Ojo: la Ley 26.567 en realidad modificó la Ley de Farmacias; ver la nota del capítulo.')],
  [Q('LN 16.463/1964: Base legal del control estatal sobre medicamentos y productos médicos.'), Q('Decreto 9763/1964 y Decreto 150/1992: Reglamentan la Ley 16.463')],
  [Q('LN 25.649/2002: Obliga a prescribir por nombre genérico (Denominación Común Internacional – DCI).'), O('La diapositiva asocia la Ley 26.912 a reacciones adversas; ver la nota del capítulo.')],
  [Q('Ley 17.565/1968: Ley de Farmacias.'), Q('Establece que solo un farmacéutico puede estar al frente de la dispensación.'), Q('Disposición ANMAT 3683/2011: Implementa el Sistema Nacional de Trazabilidad de Medicamentos.')],
  [Q('Ley 27.553/2022: Autoriza el uso de recetas electrónicas o digitales y teleasistencia médica.'), O('La ley es de 2020, no de 2022; ver la nota del capítulo.')],
 ],
 [
  [Q('Compras centralizadas: El Estado realiza compras a gran escala para obtener mejores precios y garantizar el abastecimiento.'), Q('Licitaciones públicas: Se realizan convocatorias transparentes para seleccionar proveedores de medicamentos.'), Q('Programas específicos: Remediar, Plan Materno Infantil, Programa Nacional de VIH/SIDA')],
  [Q('Planificación: Se definen las necesidades de medicamentos en base a estudios epidemiológicos y al perfil de la población.')],
  [Q('Presupuesto: Se asignan los recursos financieros para la compra de medicamentos.')],
  [Q('Adquisición: Se realiza la compra de medicamentos a través de licitaciones públicas o compras directas.')],
  [Q('Almacenamiento: Se almacenan los medicamentos en depósitos que cumplen con las condiciones de conservación requeridas.')],
  [Q('Distribución: Se distribuyen los medicamentos a los diferentes niveles del sistema de salud.')],
  [Q('Dispensación: Se entregan los medicamentos a los pacientes en hospitales, centros de salud o farmacias.')],
  [Q('Monitoreo y evaluación:')],
 ],
 [
  [Q('Financiamiento Garantizar recursos suficientes para la compra y distribución de medicamentos.')],
  [Q('Asegurar la cadena de frío y la llegada de los medicamentos a zonas alejadas.')],
  [Q('Prevenir la falta de stock de medicamentos esenciales.')],
  [Q('Regular el mercado farmacéutico para evitar precios abusivos.')],
  [Q('Garantizar el acceso igualitario a medicamentos de calidad para toda la población.')],
  None,
 ],
 [
  [I(13, 'Objetivos de la Política Nacional de Medicamentos. Acceso: disponibilidad y asequibilidad de los medicamentos esenciales. Calidad: seguridad y eficacia de los fármacos. Uso racional: promoción del uso terapéuticamente racional y económicamente eficiente de los medicamentos.')],
  [I(13, 'Actuación en ambos frentes: componentes de la política de medicamentos (diseño, implementación y evaluación de estrategia y acciones) y sinergias entre la industria, el sistema científico tecnológico y salud.')],
  [I(14, 'Más de la mitad de los botiquines están conformados por medicamentos destinados al sistema músculo esquelético (ibuprofeno en presentación pediátrica y de adultos), al sistema cardiovascular, y al sistema respiratorio. Los antiinfecciosos y los medicamentos para el sistema nervioso central adicionan el 20% del contenido.')],
  [I(15, 'El rol de Remediar como operador logístico del Ministerio de Salud de la Nación se consolida año a año con el envío de medicamentos e insumos de otras Direcciones y Programas del Ministerio.')],
 ],
 [
  [Q('Se pueden distinguir tres funciones esenciales del Estado en el área de medicamentos', c='T'), Q('1) Regular, 2) Informar y 3) Proveer.', c='T')],
  [Q('1) compras públicas, 2) farmacias oficiales, 3) producción pública.', c='T')],
  [Q('un programa de suministros típico con un gasto anual del orden de un millón de dólares en medicamentos permite obtener, en media, un beneficio terapéutico para los pacientes equivalente a solo U$s 300 mil.', c='T'), Q('ocasionan pérdidas equivalentes al 70% de la inversión inicial', c='T')],
  [Q('cuatro grandes momentos que integran el “ciclo de gestión de medicamentos”: selección, adquisición, distribución y uso.', c='T'), Q('Se pueden identificar tres modelos alternativos', c='T')],
  [Q('La utilización Involucra tres instancias: a) prescripción, b) dispensación y c) consumo.', c='T'), Q('el Programa Remediar consiguió incrementar, solo en su primer año (2003) en 50% del volumen de consultas de estos centros.', c='T')],
 ],
]

# ============================================================ CLASE 8
FU[8] = [
 [
  [Q('Estos incidentes pueden estar relacionados con las prácticas profesionales, con los productos, con los procedimientos o con los sistemas, e incluyen los fallos en la prescripción, comunicación, etiquetado, envasado, denominación, preparación, dispensación, distribución, administración, educación, seguimiento y utilización de los medicamentos.')],
  [O('Ilustración nuestra del recorrido del error.')],
  [I(4, 'La clave para reducir ERRORES consiste en los PROCESOS, NO en las PERSONAS (Lucian L. Leape, 1998).')],
 ],
 [
  [I(6, 'Autoridades sanitarias: No comercializar medicamentos NO seguros; Guías de diseño y etiquetado seguro; Estudios nacionales; Comité Nacional de Errores de Medicación; Prospectos de fácil compresión; Difusión información.')],
  [I(7, 'Gestores de Salud y Hospitales: Prescripción electrónica asistida; Programas docentes y de formación; Adecuar áreas de trabajo; Estrategias de mejora; Divulgación y Transparencia; Protocolos asistenciales; Realización de estudios.')],
  [I(8, 'Industria farmacéutica: Envasado seguro; Etiquetado adecuado; Guías de diseño seguro de medicamentos; Isoapariencia; Medicamentos pediátricos inadecuados; Expresión de concentración y volumen; Lenguaje complejo; Multidosis.')],
  [I(9, 'Profesionales sanitarios. Médicos: asegurar prescripción correcta (dosis, timing, adecuación del medicamento); prescripciones manuales, órdenes verbales, abreviaturas y símbolos. Farmacéuticos: dispensación correcta, etiquetado adecuado, conservación óptima, formación, validación, unidosis. Enfermería: doble chequeo, comprobar orden y cálculos.')],
 ],
 [
  [Q('Tms bactrim: trime/sulfa azt ceft/avi')],
  [I(11, '¿Por qué llegan al paciente los errores? Fallos latentes: Organización, Gestión.')],
  [I(11, 'Condiciones de trabajo: sobrecarga de trabajo, indefinición de tareas, formación insuficiente, supervisión insuficiente, fallos de comunicación, recursos obsoletos, escaso nivel de automatización, incorrecto mantenimiento de instalaciones, insuficiente estandarización de procesos.')],
  [I(11, 'Fallos de actividad (actos inseguros): omisión, distracciones, errores, fallos de atención.')],
  [I(11, 'Barreras/defensas. ¡Efecto adverso!')],
 ],
 [
  [I(12, 'POTASIO IV. Errores: almacenamiento de soluciones concentradas; confusión de los viales de KCl con otras soluciones IV de aspecto similar; administración a una velocidad superior a 10 mEq/hora; prescripción por ampollas o viales en lugar de mEq. Prevención: retirar el potasio concentrado de las Unidades; estandarizar la prescripción; protocolos; alertas informáticas.')],
  [I(12, 'OPIÁCEOS. Errores: confusión entre presentaciones de morfina IV y de liberación rápida y retardada; confusión entre líneas IV y epidural. Prevención: limitar las existencias en las Unidades; almacenar separadas las presentaciones similares; estandarizar las concentraciones de las mezclas IV.')],
  [I(13, 'CUENTA LAS 7 DIFERENCIAS (envases de Tioguanina, Trandate, Coronur, Lincil). Un diseño más claro en el etiquetado de medicamentos.')],
  [I(14, 'Dosis SIEMPRE en mL (NO cucharadas). Evita CEROS a la derecha (0,50 mL). Usa jeringas orales (no cucharas)… o vasitos de dosificación. Usar el peso actual.')],
  [I(15, 'Fotos de ampollas de distinto contenido con aspecto casi igual.'), I(16, 'Fotos de blísteres que al cortarse pierden el nombre.')],
  [I(17, 'Fotos de heladera y congelador.'), I(18, 'Fotos de etiquetas tachadas en dosis reenvasadas.')],
 ],
 [
  [I(19, 'Algunas recomendaciones específicas de prevención de errores de medicación en los procesos del sistema de utilización de medicamentos (SEFH): 1. Prescripción. 2. Transcripción y validación. 3. Preparación. 4. Administración.')],
  [I(22, 'Iceberg: errores reportados; errores con daño; errores no reportados; errores identificados con daño potencial; errores identificados considerados insignificantes; errores potenciales; errores reales no identificados.')],
  [I(25, '9 errores prevenibles más frecuentes en la medicación por parte de los pacientes o de los profesionales sanitarios: prescripción, dispensación, almacenamiento, envasado/etiquetado, preparación, transcripción, seguimiento, educación, administración.')],
 ],
 [
  [Q('Implantación de sistemas de distribución donde la revisión, reposición, colocación y mantenimiento del stock de medicamentos y PM la realice personal del Servicio de Farmacia, específicamente entrenado: con un sistema de reposición por stock fijo.')],
  [Q('Otra actuación es dotar a los botiquines fijos de sistemas de almacenamiento de doble cajon.'), Q('favorecer la rotación de existencias, evitar la presencia de medicamentos caducados')],
  [Q('Dispensador de viales y ampollas que permite establecer una regla de almacenaje FIFO (first in-first out), al introducir los medicamentos por la parte superior y extraerlos por la inferior.')],
  [Q('Dispositivos automáticos para monitorización de temperaturas en los vehículos (heladeras y depósitos). Miden y graban automática y periódicamente datos (temperatura y tiempo) y alertan mediante SMS o e-mail para solucionar la incidencia inmediatamente.')],
 ],
 [
  [Q('Profesional de las Ciencias de la Salud que ejecuta, por indicación y bajo supervisión de Profesionales Farmacéuticos, y en el marco de la Legislación Farmacéutica Vigente')],
  [Q('Almacenes y Depósitos.'), Q('Participar activamente en la recepción, almacenamiento y reposición de los medicamentos, productos médicos y materiales utilizados en la Farmacia Hospitalaria, verificando stocks y garantizando la correcta conservación de los mismos.')],
  [Q('Área de Farmacotécnia.'), Q('Colaborar en la elaboración y preparación de los medicamentos, siguiendo indicaciones del farmacéutico y protocolos establecidos.')],
  [Q('Área de Dispensación.'), Q('Intervenir en el fraccionamiento y reenvasado de los medicamentos observando los procedimientos establecidos, bajo supervisión del farmacéutico responsable.')],
  [Q('Unidad de mezclas intravenosas (UMI).')],
  [Q('Laboratorio de farmacocinética y toxicología.'), Q('Estas pueden variar de un hospital a otro, teniendo en cuenta sus características, dependencia, tamaño')],
  [Q('Realizar los análisis, controles e indicadores que aseguren la calidad de la atención del Servicio.'), Q('Colaborar con la gestión económica de los insumos farmacéuticos.')],
  [Q('Colaborar en el control y uso seguro de los medicamentos, y en la cadena de información y notificación de las reacciones adversas o falta de actividad terapéutica, a los organismos responsables de la Farmacovigilancia.')],
  [Q('Conseguir una utilización apropiada, segura y costoefectiva de los medicamentos y productos médicos, en beneficio de la Salud y Bienestar de los pacientes hospitalizados')],
 ],
]

# ============================================================ DOCUMENTO DE RECEPCIÓN
FU['R'] = [
 [
  [Q('Proveer instrucciones para capturar los datos y construir el indicador de eficiencia en la recepción de mercaderías.'), Q('En aquellos casos en los que no corresponda controlar una o más variables, se considerará que el valor de dichas variables arroja resultados positivos.')],
  [Q('Artículo vs OC: Colocar un “1” si el artículo recibido coincide con las especificaciones de la OC, o bien si en el remito está justificada la decisión de aceptar el producto pese a que no coincida con la OC.')],
  [Q('Marca vs OC: Colocar un “1” si la marca recibida coincide con las especificaciones de la OC, o bien si en el remito está justificada la decisión de aceptar otra marca pese a que no coincida con la OC.')],
  [Q('Cantidad recibida vs OC: Colocar un “1” si la cantidad recibida es igual o menor a la establecida en la OC.'), Q('Esta cantidad nunca deberá superar al total de la OC para dicho artículo.')],
  [Q('Fecha de vencimiento mayor a 18 meses: Colocar un “1” si la fecha de vencimiento del producto recibido es igual o mayor a 18 meses de la fecha de recepción')],
  [Q('Técnico o administrativo y fecha de recepción: Colocar un “1” si está claramente identificado el técnico o administrativo que realizó la recepción, y si consta la fecha de la misma.')],
  [Q('Marca, lote y fecha de vencimiento: Colocar un “1” si en el remito figura la marca comercial del producto, como así también el número de lote y la fecha de vencimiento.')],
  [Q('A fin del mes se selecciona en forma aleatoria un conjunto de remitos'), Q('se estima que no excede de 5000, por lo que se toma este número como tope máximo'), Q('del nivel de confianza deseado (90%) y del margen de error considerado aceptable (+ - 10%)'), O('El tamaño de muestra de 67 ítems es un cálculo nuestro con la fórmula estadística habitual; el instructivo dice que lo calcula la planilla.')],
  [Q('((Total “Artículo vs OC” x 4) + (Total “Fecha vto > 18 meses” x 2) + Total “Marca vs OC” + Total “Cantidad recibida vs OC” + Total “Técnico/admin y fecha” + Total “Marca, lote y vencimiento”) / (Cantidad total de ítems controlados x 10)'), Q('no todos los puntos a controlar tienen el mismo peso relativo')],
  [Q('El valor esperado del Indicador es por encima del 90%.'), Q('El nombre del archivo será REC_AAMM')],
 ],
 [
  [O('Consigna del recuperatorio 2025, pregunta 3. La respuesta es un razonamiento nuestro con estas fuentes:'), Q('Cantidad recibida vs OC: Colocar un “1” si la cantidad recibida es igual o menor a la establecida en la OC.'), Q('condiciones de entrega. Inmediata o según necesidad.', c=2)],
  [O('Consigna del recuperatorio 2025, pregunta 4. Razonamiento nuestro con esta fuente:'), Q('o bien si en el remito está justificada la decisión de aceptar otra marca pese a que no coincida con la OC.')],
  [O('Consigna del recuperatorio 2025, pregunta 6. Razonamiento nuestro con estas fuentes:'), Q('insumos que haga dudar al responsable de la entrega de medicamentos, acerca de las buenas condiciones de los mismos.', c=4), Q('Reclamos y devoluciones.', c=4), I(22, 'Guardar en refrigerador: 2° a 8° C.', c=4)],
  [Q('Proteger a los medicamentos de la exposición directa del sol.', c=4), Q('El lugar debe tener una temperatura homogénea menor a 30 ºC.', c=4)],
 ],
]
