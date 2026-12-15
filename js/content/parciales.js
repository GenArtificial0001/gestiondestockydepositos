// Generado por build/build_parciales.py a partir de las fotos de los exámenes. src: cita del PDF que respalda la respuesta.
export const TIPOS = {"mc": "Multiple choice: marcar con una cruz la respuesta correcta", "multi": "Selección múltiple: marcar todas las correctas", "vf": "Verdadero o falso", "completar": "Completar el párrafo con las palabras dadas (hay distractores)", "libre": "Completar con una palabra", "asociar": "Elegir del listado la respuesta más adecuada", "situacion": "Situación planteada: responder las consignas", "breve": "Responder brevemente (definir, explicar, describir)"};
export const EXAMENES = [
{
"id": "primer-examen",
"title": "Primer examen (tema 1)",
"fuente": "Fotos del examen, 2 páginas completas.",
"preguntas": [
{
"n": "1",
"tipo": "mc",
"puntaje": "4 p c/u; 20 p",
"consigna": "Indique con una cruz en el espacio que se brinda, la respuesta correcta.",
"items": [
{
"e": "I) Señale de las siguientes afirmaciones cuál describe mejor qué es un cuadro de mando en el contexto de la farmacia hospitalaria.",
"o": [
"Es una herramienta utilizada para administrar el almacenamiento en la farmacia.",
"Es un sistema de gestión de inventario para medicamentos.",
"Es una herramienta visual que muestra métricas clave y datos operativos relevantes para la gestión de la farmacia."
],
"ok": 2,
"exp": "El cuadro de mandos recoge, organiza y presenta de forma sinóptica los indicadores. No administra el almacenamiento ni el inventario.",
"src": [
{
"c": "3",
"p": 9,
"q": "Consiste en una herramienta de gestión que recoge, organiza y presenta, de forma sinóptica (es decir, de forma clara, rápida y resumida) los indicadores de una organización"
}
],
"link": "#/clase/3/3/2",
"dudosa": null
},
{
"e": "II) El stock de seguridad debe definirse principalmente en función de:",
"o": [
"Las preferencias del proveedor.",
"La criticidad del medicamento y la incertidumbre del sistema.",
"El espacio físico disponible exclusivamente."
],
"ok": 1,
"exp": "El stock de seguridad existe para los imprevistos: cambios en la demanda o retrasos de los proveedores. Eso es la incertidumbre del sistema.",
"src": [
{
"c": "1",
"p": 34,
"q": "con el fin de hacer frente a imprevistos relacionados con cambios en la demanda o retrasos de los proveedores."
}
],
"link": "#/clase/1/9/4",
"dudosa": null
},
{
"e": "III) El modelo de aprovisionamiento por punto de pedido se caracteriza por:",
"o": [
"Revisiones de stock en fechas fijas.",
"Control continuo y compra al alcanzar un nivel mínimo.",
"Cantidades variables compradas mensualmente."
],
"ok": 1,
"exp": "Se pide cuando el stock llega al punto de pedido (stock de alerta). Las opciones A y C describen el modelo por períodos fijos. Ojo: la opción dice \"nivel mínimo\"; el PDF dice \"stock de alerta\".",
"src": [
{
"c": "2",
"p": 15,
"q": "Consiste en pedir cuando se alcanza el stock de alerta (el punto de pedido)."
},
{
"c": "2",
"p": 12,
"q": "Se realiza mediante un calendario fijo"
}
],
"link": "#/clase/2/4/5",
"dudosa": null
},
{
"e": "IV) ¿Cuál es una ventaja principal de la compra centralizada de medicamentos en un hospital?",
"o": [
"Mayor flexibilidad para adaptarse a las necesidades específicas de cada departamento.",
"Reducción de costos debido a la compra a gran escala.",
"Mayor autonomía para cada departamento en la selección de proveedores."
],
"ok": 1,
"exp": "Centralizar permite comprar mayor volumen y bajar costos fijos. A y C son características de la compra descentralizada.",
"src": [
{
"c": "2",
"p": 24,
"q": "Compras de pedidos con un volumen mayor."
},
{
"c": "2",
"p": 24,
"q": "Disminución de costos fijos, internos, de la operación"
}
],
"link": "#/clase/2/6/2",
"dudosa": null
},
{
"e": "V) ¿Cuál de los siguientes es un factor controlable en la gestión de stock en una farmacia hospitalaria?",
"o": [
"Plazo de entrega.",
"Cantidad a pedir.",
"Caducidad de los medicamentos."
],
"ok": 1,
"exp": "La cantidad a pedir depende de la gestión interna. El plazo de entrega y la caducidad están en la lista de factores no controlables.",
"src": [
{
"c": "1",
"p": 13,
"q": "Cantidad a pedir Fecha de pedido Costo del pedido"
},
{
"c": "1",
"p": 14,
"q": "Plazo de entrega del proveedor Eventos externos Caducidad de los medicamentos."
}
],
"link": "#/clase/1/4/1",
"dudosa": null
}
]
},
{
"n": "2",
"tipo": "situacion",
"puntaje": "9 p c/u; 27 p",
"consigna": "Frente a la siguiente situación, responda brevemente las consignas.",
"situacion": "El Servicio de Obstetricia del Sanatorio donde se desempeña como TFH ha solicitado formalmente al Servicio de Farmacia la incorporación de un nuevo insumo médico a su stock habitual. Como técnico responsable […], a cargo de un farmacéutico, debe gestionar esta solicitud garantizando la eficiencia administrativa […] abastecimiento oportuno.",
"items": [
{
"e": "A) Indique cuál es el procedimiento que debe seguirse para formalizar la inclusión de este nuevo […] en el catálogo de compras de la institución.",
"puntos": [
"Partir de la necesidad planteada por el servicio y revisar el catálogo de artículos.",
"Definir las especificaciones técnicas y de calidad del insumo.",
"Buscar en el mercado, pidiendo documentación técnica y muestras.",
"Verificar o probar los productos.",
"Incorporarlo al catálogo de productos homologados (o dejarlo como no homologado).",
"Recién entonces pasar a la negociación y contratación."
],
"src": [
{
"c": "2",
"p": 19,
"q": "Necesidades → Catálogo de artículos → Definir especificaciones técnicas y de calidad → Búsqueda de productos-mercado. Solicitud de documentación técnica y muestras → Verificación/pruebas → Catálogo de productos homologados y no homologados → Negociación/Contratación.",
"img": 1
}
],
"links": [
"#/clase/2/5/2"
],
"nota": null
},
{
"e": "B) ¿Qué criterios y variables se deben considerar para realizar una proyección de compra precisa […] de stock o sobrestock?",
"puntos": [
"Factores de cuándo y cuánto pedir: importancia terapéutica, frecuencia de uso, volumen físico, precio unitario, estimación del consumo y costo de gestionar el pedido.",
"Para la cantidad: consumos o necesidades anuales, precio unitario, costo de financiar el inventario inmovilizado y costo de gestión del pedido.",
"Para estimar la demanda: consumo histórico, perfil epidemiológico, actividad asistencial (camas, cirugías) y protocolos de consumo.",
"Stock de seguridad y punto de pedido, para no quebrar mientras llega la compra."
],
"src": [
{
"c": "2",
"p": 10,
"q": "Factores ¿Cuándo? ¿Cuánto? - La importancia terapéutica del medicamento."
},
{
"c": "2",
"p": 17,
"q": "El cálculo exacto de la cantidad óptima de pedido requiere conocer"
},
{
"c": "5",
"p": 27,
"q": "1. Análisis de consumo histórico"
}
],
"links": [
"#/clase/2/3/5",
"#/clase/2/4/6",
"#/clase/5/6/5"
],
"nota": null
},
{
"e": "C) Describa sucintamente las etapas que componen el proceso de adquisición, desde la detec[ción de la necesidad] hasta la recepción del insumo en el depósito.",
"puntos": [
"Necesidad de compra.",
"Generación y aprobación de la solicitud de pedido (SOLPED).",
"Proceso de cotización.",
"Generación de la orden de compra.",
"Envío de la orden de compra al proveedor.",
"Recepción de los productos, controlando que el remito coincida con la orden de compra."
],
"src": [
{
"c": "2",
"p": 5,
"q": "Necesidad de Compra; Generación y Aprobación de la solicitud de Pedido (SOLPED); Proceso de Cotización; Generación de Orden de Compra; Envío de Orden de Compra; Recepción de Productos o Servicios; Pago.",
"img": 1
},
{
"c": "2",
"p": 35,
"q": "Deben coincidir uno con otro."
}
],
"links": [
"#/clase/2/2/1"
],
"nota": null
}
]
},
{
"n": "3",
"tipo": "vf",
"puntaje": "2 p c/u; 16 p",
"consigna": "Indique en el espacio brindado si la afirmación es verdadera (V) o falsa (F).",
"items": [
{
"e": "A) La logística de aprovisionamiento es una función estratégica orientada al paciente.",
"ok": true,
"exp": "El PDF integra el aprovisionamiento a la estrategia global del hospital y lo orienta a satisfacer las necesidades de los pacientes.",
"src": [
{
"c": "2",
"p": 8,
"q": "Integración del aprovisionamiento a la estrategia global del hospital."
},
{
"c": "2",
"p": 18,
"q": "Logística del aprovisionamiento: … con el objeto de satisfacer las necesidades de los pacientes.",
"img": 1
}
],
"link": "#/clase/2/3/3",
"dudosa": null
},
{
"e": "B) El almacenamiento se utiliza para la guarda de insumos que están en tránsito o que necesitan ser conservados por un lapso de tiempo.",
"ok": false,
"exp": "Esa es la definición de depósito (diapositiva 6), no de almacenamiento.",
"src": [
{
"c": "4",
"p": 6,
"q": "Se utiliza para guardar artículos que están en tránsito o que necesitan ser almacenados por un período corto de tiempo."
}
],
"link": "#/clase/4/1/3",
"dudosa": null
},
{
"e": "C) En el modelo a períodos fijos, el riesgo de quiebre de stock es mayor ante picos de demanda.",
"ok": true,
"exp": "En períodos fijos se pide sólo en fechas del calendario, aunque el consumo se dispare entre una fecha y otra.",
"src": [
{
"c": "2",
"p": 12,
"q": "Se realiza mediante un calendario fijo (por ejemplo, todos los primeros de mes)."
}
],
"link": "#/clase/2/4/4",
"dudosa": "Es una deducción: el PDF no lo dice con estas palabras."
},
{
"e": "D) Los indicadores operativos se aplican solo a la gestión económica del hospital.",
"ok": false,
"exp": "Los indicadores operativos son los de cada proceso del servicio (recepción, almacenamiento, validación, dispensación, reenvasado).",
"src": [
{
"c": "3",
"p": 15,
"q": "Indicadores operativos. Son los indicadores “per se”."
},
{
"c": "3",
"p": 26,
"q": "¿Que medimos en la Farmacia Hospitalaria? • Indicadores de Recepción"
}
],
"link": "#/clase/3/4/2",
"dudosa": null
},
{
"e": "E) La cantidad a pedir es independiente del plazo de entrega del proveedor.",
"ok": true,
"exp": "Según la diapositiva 17, la cantidad óptima depende de los consumos, el precio, el costo de financiación y el costo de gestión del pedido. El plazo de entrega define cuándo pedir (punto de pedido), no cuánto.",
"src": [
{
"c": "2",
"p": 17,
"q": "El cálculo exacto de la cantidad óptima de pedido requiere conocer: • Los consumos o la estimación de las necesidades anuales."
}
],
"link": "#/clase/2/4/6",
"dudosa": "Dudosa: en la práctica el plazo también influye en la cantidad. Conviene consultarlo con el docente."
},
{
"e": "F) Una rotura de stock siempre se resuelve únicamente con compras urgentes.",
"ok": false,
"exp": "El PDF da tres vías: pedido fuera de término al proveedor habitual, préstamo de otro hospital o proveedor alternativo.",
"src": [
{
"c": "4",
"p": 35,
"q": "Solicitud al proveedor habitual fuera del periodo establecido. - Préstamo de otro hospital. - Pedido a un proveedor alternativo."
}
],
"link": "#/clase/4/7/3",
"dudosa": null
},
{
"e": "G) En un sistema de compras centralizadas, todos los departamentos del hospital tienen la misma capacidad de decisión sobre qué productos comprar.",
"ok": false,
"exp": "En la compra centralizada una oficina concentra todas las adquisiciones; el personal de compras está lejos de donde se usan los productos.",
"src": [
{
"c": "2",
"p": 23,
"q": "Consisten en una oficina donde se concentran todas las adquisiciones"
}
],
"link": "#/clase/2/6/1",
"dudosa": null
},
{
"e": "H) Una ventaja de las compras descentralizadas es que permiten una mayor adaptación a las necesidades específicas de cada departamento del hospital.",
"ok": true,
"exp": "Hay relación directa con los servicios del hospital.",
"src": [
{
"c": "2",
"p": 27,
"q": "Existe una relación directa con los Servicios del Hospital o con las Áreas Productivas."
}
],
"link": "#/clase/2/6/5",
"dudosa": null
}
]
},
{
"n": "4",
"tipo": "completar",
"puntaje": "1 p c/u; 10 p",
"consigna": "Complete cada párrafo con la información brindada. Tenga en cuenta que hay algunos distractores.",
"items": [
{
"banco": [
"stock óptimo",
"stock disponible",
"criterio funcional",
"stock físico",
"stock sobrante",
"criterio operativo",
"stock neto",
"stock activo"
],
"texto": "I) Según {0} el {1} representa la cantidad de mercancía real del depósito menos el requerimiento insatisfecho y el {2} es la cantidad de mercancía utilizable en el depósito más la demanda en curso del insumo a proveedores, menos el requerimiento insatisfecho. Finalmente, cuando se habla de {3} se refiere a la cantidad de mercancía disponible en el depósito, lo cual nos marca el inventario efectivo en un cierto momento. Cuando esta cantidad de mercancía compatibiliza con las solicitudes habituales y maximizando rentabilidad hablamos de {4}.",
"ok": [
"criterio operativo",
"stock neto",
"stock disponible",
"stock físico",
"stock óptimo"
],
"exp": "Los cinco son del criterio operativo: neto = físico − demanda no satisfecha; disponible = físico + pedidos en curso − demanda insatisfecha; físico = lo que marca el inventario; óptimo = compatible con la demanda habitual y con rentabilidad máxima.",
"src": [
{
"c": "1",
"p": 31,
"q": "Tipos de Stock Criterio operativo Stock Óptimo. Stock Cero. Stock Físico. Stock Neto. Stock Disponible."
},
{
"c": "1",
"p": 44,
"q": "STOCK NETO: Es el stock físico menos la demanda no satisfecha."
},
{
"c": "1",
"p": 44,
"q": "STOCK DISPONIBLE: Es el stock físico, más los pedidos en curso del insumo a los proveedores, menos la demanda insatisfecha."
}
],
"link": "#/clase/1/10/5"
},
{
"banco": [
"logística de aprovisionamiento",
"orden de compra",
"farmacia hospitalaria",
"medicamentos",
"proveedores",
"dispensación",
"necesidad",
"remito"
],
"texto": "II) En el ámbito de la {0}, la atención al paciente depende de procesos planificados como la {1}, las compras, la gestión de stock y la recepción. Estos procesos se formalizan mediante {2}, control de {3}, uso de {4} y permanente […] evaluación continua.",
"ok": [
"farmacia hospitalaria",
"logística de aprovisionamiento",
"orden de compra",
"remito",
"proveedores"
],
"exp": "La orden de compra la emite el hospital; el remito lo trae el proveedor y se controla contra la orden; las compras se hacen a proveedores del listado, que se evalúan periódicamente.",
"src": [
{
"c": "2",
"p": 33,
"q": "Documento emitido por el Hospital o Ministerio de Salud"
},
{
"c": "2",
"p": 35,
"q": "Documento elaborado por el proveedor donde detalla lo productos entregados."
},
{
"c": "2",
"p": 44,
"q": "El servicio de Farmacia debe evaluar periódicamente (al menos una vez al año) el comportamiento de sus proveedores."
}
],
"link": "#/clase/2/7/3",
"nota": "El final del párrafo está tapado en la foto; está reconstruido."
}
]
},
{
"n": "5",
"tipo": "situacion",
"puntaje": "9 p c/u; 27 p",
"consigna": "Frente a la siguiente situación, responda brevemente las consignas.",
"situacion": "El Servicio de Farmacia del Sanatorio donde usted se desempeña como Técnico ha iniciado un proyecto de mejora mediante la implementación de un Cuadro de Mando Integral. Ante este desafío, la Jefatura del Servicio […] su colaboración técnica para definir y normalizar indicadores que permitan monitorear la eficiencia operativa […] en la que trabaja.",
"items": [
{
"e": "A. Explique (o defina) qué son los indicadores.",
"puntos": [
"Un indicador es una variable que refleja una situación y mide el grado o nivel con que se manifiesta.",
"Sirve para evaluar cambios en el tiempo y hacer comparaciones en el espacio.",
"Es una medida cuantitativa que, tomada de forma sistemática, muestra el nivel de calidad de lo que medimos."
],
"src": [
{
"c": "3",
"p": 6,
"q": "Es una variable que pretende reflejar cierta situación y medir el grado o nivel con que ésta se manifiesta"
},
{
"c": "3",
"p": 14,
"q": "Es una medida cuantitativa que tomada de manera sistemática nos permite conocer como es el nivel de calidad de lo que estamos midiendo."
}
],
"links": [
"#/clase/3/2/1"
],
"nota": null
},
{
"e": "B) Mencione 2 objetivos del uso de indicadores y describa 2 características que deben reunir para ser útiles en […] la farmacia hospitalaria.",
"puntos": [
"Objetivos (elegí 2): investigar las causas de la variabilidad en la práctica clínica; comparar profesionales y ámbitos para asegurar equidad; dar información para decidir y proponer mejoras; consensuar objetivos comunes; incentivar a los profesionales por la mejora de la calidad.",
"Características (elegí 2): validez (mide lo que dice medir), confiabilidad (mismo resultado en iguales circunstancias), comprensibilidad, sencillez."
],
"src": [
{
"c": "3",
"p": 20,
"q": "Investigar las posibles causas de la variabilidad en la práctica clínica"
},
{
"c": "3",
"p": 17,
"q": "Validez: debe reflejar el aspecto de la calidad para el que se creó"
}
],
"links": [
"#/clase/3/5/1",
"#/clase/3/4/5"
],
"nota": null
},
{
"e": "C) Proponga y describa al menos dos indicadores aplicables al área de almacenamiento.",
"puntos": [
"Índice de rotación = consumo ($) / stock ($): cuánto se renueva el stock en el período.",
"Índice de cobertura = stock ($) × 30 días / consumo ($): cuántos días cubre el stock.",
"Número de roturas de stock: cuántas veces faltó un medicamento; lo ideal es llevarlo al mínimo."
],
"src": [
{
"c": "4",
"p": 27,
"q": "Control de Calidad de la Gestión de Stocks Índice de rotación del stock. Índice de cobertura. Número de roturas de stock."
}
],
"links": [
"#/clase/4/5/3",
"#/clase/4/7/1"
],
"nota": null
}
]
}
]
},
{
"id": "primer-recuperatorio",
"title": "Primer recuperatorio",
"fuente": "Sólo la página 2 (preguntas 3 a 5). La foto está repetida.",
"preguntas": [
{
"n": "3",
"tipo": "vf",
"puntaje": "2,5 p c/u; 15 p",
"consigna": "Indique en el espacio brindado si la afirmación es verdadera (V) o falsa (F).",
"items": [
{
"e": "A) La demanda de medicamentos es un factor controlable en la gestión de stock.",
"ok": false,
"exp": "La demanda está en la lista de factores no controlables.",
"src": [
{
"c": "1",
"p": 14,
"q": "Factores No Controlables"
},
{
"c": "1",
"p": 14,
"q": "Demanda Plazo de entrega del proveedor"
}
],
"link": "#/clase/1/4/3",
"dudosa": null
},
{
"e": "B) El cuadro de mandos permite visualizar en tiempo real los indicadores clave de gestión de stock.",
"ok": true,
"exp": "El cuadro de mandos presenta los indicadores de forma sinóptica e informa su evolución, y permite conocer en cualquier momento el estado del servicio.",
"src": [
{
"c": "3",
"p": 8,
"q": "así como conocer en cualquier momento el estado actual del Servicio de Farmacia"
}
],
"link": "#/clase/3/3/2",
"dudosa": "\"En tiempo real\" no está textual en el PDF."
},
{
"e": "C) Hablamos de stock activo al número de mercancía que existe en el almacén que compatibiliza con los pedidos diarios y un rendimiento máximo, teniendo en cuenta los costes de almacenamiento.",
"ok": false,
"exp": "Esa es la definición de stock óptimo. Stock activo es lo que se necesita para cubrir la demanda de un período.",
"src": [
{
"c": "1",
"p": 41,
"q": "STOCK ÓPTIMO: Cantidad de existencias en el depósito que compatibiliza con la demanda habitual y una rentabilidad maximizada"
}
],
"link": "#/clase/1/10/1",
"dudosa": null
},
{
"e": "D) El nivel de servicio mide la capacidad de la farmacia para satisfacer la demanda sin quiebres de stock.",
"ok": true,
"exp": "La tabla de indicadores de la clase 3 relaciona la calidad de servicio con las rupturas de stock.",
"src": [
{
"c": "3",
"p": 31,
"q": "Calidad servicio: % s/pedidos; ruptura de stock.",
"img": 1
}
],
"link": "#/clase/3/6/4",
"dudosa": "\"Nivel de servicio\" no está definido en el PDF."
},
{
"e": "E) En un sistema de compras descentralizadas, es más fácil implementar un control de calidad uniforme en todos los productos adquiridos.",
"ok": false,
"exp": "La estandarización de calidades es una ventaja de la compra centralizada.",
"src": [
{
"c": "2",
"p": 24,
"q": "Estandarización de calidades de medicamentos."
}
],
"link": "#/clase/2/6/2",
"dudosa": null
},
{
"e": "F) La caducidad de los medicamentos depende exclusivamente del sistema de rotación aplicado.",
"ok": false,
"exp": "La caducidad es un factor no controlable; la rotación sólo ayuda a minimizar el desperdicio por caducidad.",
"src": [
{
"c": "1",
"p": 14,
"q": "Caducidad de los medicamentos."
},
{
"c": "4",
"p": 30,
"q": "Minimizar el desperdicio por caducidad y/o deterioro."
}
],
"link": "#/clase/4/6/1",
"dudosa": null
}
]
},
{
"n": "4",
"tipo": "completar",
"puntaje": "1,4 p c/u; 11 p",
"consigna": "Complete cada párrafo con la información brindada. Tenga en cuenta que hay algunos distractores.",
"items": [
{
"banco": [
"consumo previsto",
"stock de alerta",
"stock de seguridad",
"stock mínimo",
"consumo máximo",
"punto de pedido",
"nuevo pedido"
],
"texto": "I) El {0} se determina al agregar el {1} al {2}; este valor nos indica el momento adecuado para realizar un {3}.",
"ok": [
"punto de pedido",
"consumo previsto",
"stock de seguridad",
"nuevo pedido"
],
"alt": {
"0": [
"stock de alerta"
]
},
"exp": "P.p. = stock de seguridad + consumo previsto durante la entrega. El stock de alerta indica el punto de pedido: al alcanzarlo se hace un nuevo pedido.",
"src": [
{
"c": "1",
"p": 37,
"q": "P.p. = Stock de seguridad + Consumo previsto durante la entrega",
"img": 1
},
{
"c": "1",
"p": 36,
"q": "Cuando las existencias alcanzan este volumen de stock, se ha de realizar un nuevo pedido."
}
],
"link": "#/clase/1/9/5",
"nota": "\"nuevo pedido\" no está en la lista del examen: el último espacio parece completarse con la frase de la diapositiva 36. El primer espacio acepta \"punto de pedido\" o \"stock de alerta\"."
},
{
"banco": [
"termolábil",
"depósito",
"+15 a +30",
"termoestable",
"-20",
"temperatura fría",
"heladera",
"temperatura ambiente",
"+2 a +8"
],
"texto": "II) Dado que la Insulina Glargina 100 UI/ml no es {0}, debe almacenarse en {1}, dentro del rango de {2} comprendido entre {3}.",
"ok": [
"termoestable",
"heladera",
"temperatura fría",
"+2 a +8"
],
"exp": "La insulina es termolábil (no termoestable): va en heladera, entre 2 y 8 °C.",
"src": [
{
"c": "4",
"p": 22,
"q": "Guardar en refrigerador: 2° a 8° C.",
"img": 1
},
{
"c": "8",
"p": 24,
"q": "rotura de cadena del frío con los medicamentos termolábiles"
}
],
"link": "#/clase/4/4/3"
}
]
},
{
"n": "5",
"tipo": "situacion",
"puntaje": "9 p c/u; 27 p",
"consigna": "Frente a la siguiente situación, responda brevemente las consignas.",
"situacion": "El Jefe del Servicio de Farmacia de la Clínica donde usted se desempeña como Técnico en Farmacia en el área de dispensa debe aplicar cuadro de mandos, para lo cual pide su colaboración en la confección de ciertos indicadores.",
"items": [
{
"e": "A. Explique (o defina) qué son los indicadores.",
"puntos": [
"Un indicador es una variable que refleja una situación y mide el grado o nivel con que se manifiesta.",
"Sirve para evaluar cambios en el tiempo y hacer comparaciones en el espacio.",
"Es una medida cuantitativa que, tomada de forma sistemática, muestra el nivel de calidad de lo que medimos."
],
"src": [
{
"c": "3",
"p": 6,
"q": "Es una variable que pretende reflejar cierta situación y medir el grado o nivel con que ésta se manifiesta"
},
{
"c": "3",
"p": 14,
"q": "Es una medida cuantitativa que tomada de manera sistemática nos permite conocer como es el nivel de calidad de lo que estamos midiendo."
}
],
"links": [
"#/clase/3/2/1"
],
"nota": null
},
{
"e": "B) Describa al menos 2 objetivos de la utilidad en el empleo de indicadores dentro del servicio.",
"puntos": [
"Controlar y decidir con datos: lo que no se mide no se puede controlar, y lo que no se controla no se puede gestionar.",
"Detectar los puntos problemáticos de un proceso y seguir su evolución.",
"Objetivos de la diapositiva 20: investigar causas de variabilidad, comparar profesionales y ámbitos, informar decisiones, consensuar objetivos, incentivar la mejora."
],
"src": [
{
"c": "3",
"p": 7,
"q": "lo que no se mide no se puede controlar, y lo que no se controla no se puede gestionar."
},
{
"c": "3",
"p": 20,
"q": "Proporcionar información para la toma de decisiones"
}
],
"links": [
"#/clase/3/2/4",
"#/clase/3/5/1"
],
"nota": null
},
{
"e": "C) Proponga y describa al menos dos indicadores aplicables al área donde usted se desempeña (dispensa) para colaborar con su Jefe.",
"puntos": [
"El PDF nombra los \"indicadores de dispensación\" pero no da ejemplos. Propuestas nuestras:",
"Porcentaje de errores de dispensación = dispensaciones con error / total de dispensaciones × 100.",
"Porcentaje de prescripciones validadas antes de dispensar = validadas / total × 100.",
"Roturas de stock en el área de dispensa: veces que no se pudo dispensar por falta de existencias."
],
"src": [
{
"c": "3",
"p": 26,
"q": "Indicadores de Dispensación"
},
{
"c": "4",
"p": 34,
"q": "Se produce cuando no se puede hacer frente a la demanda de un medicamento por falta de existencias en el almacén."
}
],
"links": [
"#/clase/3/5/6"
],
"nota": "Los indicadores propuestos son nuestros; revisalos con lo que haya dado el docente."
}
]
}
]
},
{
"id": "segundo-examen-t1",
"title": "Segundo examen (tema 1)",
"fuente": "Sólo la página 2 (preguntas 4 y 5). La última pregunta está cortada en la foto.",
"preguntas": [
{
"n": "4",
"tipo": "breve",
"puntaje": "9 p c/u; 27 p",
"consigna": "Responda brevemente las consignas.",
"items": [
{
"e": "A. Defina con sus palabras qué entiende por un Sistema de Información Hospitalario.",
"puntos": [
"Es un conjunto integrado de componentes tecnológicos, humanos y organizativos.",
"Permite recoger, procesar, almacenar y distribuir información para la gestión clínica, administrativa y logística del hospital.",
"Facilita decisiones, mejora la eficiencia y garantiza la trazabilidad (atención médica, medicamentos y stock, facturación, historia clínica electrónica, seguridad del paciente)."
],
"src": [
{
"c": "5",
"p": 7,
"q": "Es un conjunto integrado de componentes tecnológicos, humanos y organizativos que permite recoger, procesar, almacenar y distribuir información relevante para la gestión clínica, administrativa y logística de un Hospital."
}
],
"links": [
"#/clase/5/2/1"
],
"nota": null
},
{
"e": "B. Qué tipo de información se maneja a nivel hospitalario. Describa brevemente cada uno.",
"puntos": [
"Administrativa: gestión de recursos del hospital (humanos, materiales, monetarios).",
"Clínica: estado de salud del paciente (historial clínico, antecedentes, diagnósticos, tratamientos).",
"Médico-administrativa: gestión de pacientes (los datos que genera el paciente como usuario del hospital)."
],
"src": [
{
"c": "5",
"p": 12,
"q": "Administrativa / Clínica / Médico-Administrativa: hace referencia a todo aquello relacionado con…",
"lay": 1
}
],
"links": [
"#/clase/5/3/1"
],
"nota": null
},
{
"e": "C. Cuáles serían las ventajas que presentaría el Servicio de Farmacia en el que usted está trabajando al implementar el SIH. Describa al menos 3 diferentes.",
"puntos": [
"Elegí 3 de la lista de la diapositiva 13 y explicá cada una. Por ejemplo: reducción de errores; mejora en el control de inventario; seguimiento de medicamentos; aumento en la precisión de la facturación; promoción de la farmacovigilancia; reducción de costos operativos; acceso remoto y telefarmacia."
],
"src": [
{
"c": "5",
"p": 13,
"q": "Ventajas de HIS"
},
{
"c": "5",
"p": 13,
"q": "Mejora en el control de inventario"
},
{
"c": "5",
"p": 13,
"q": "Seguimiento de medicamentos"
}
],
"links": [
"#/clase/5/3/4"
],
"nota": null
}
]
},
{
"n": "5",
"tipo": "mc",
"puntaje": "5 p c/u; 25 p",
"consigna": "Indique con una cruz en el espacio que se brinda, la respuesta correcta.",
"items": [
{
"e": "I) ¿Qué subproceso dentro de la cadena logística intrahospitalaria es responsable de garantizar el suministro de materiales esenciales para el funcionamiento del sistema productivo?",
"o": [
"Aprovisionamiento.",
"Distribución.",
"Producción.",
"Almacenamiento."
],
"ok": 0,
"exp": "Es la definición textual del subsistema de aprovisionamiento.",
"src": [
{
"c": "6",
"p": 6,
"q": "Aprovisionamiento Proporcionar al sistema productivo los materiales necesarios para su función"
}
],
"link": "#/clase/6/2/1",
"dudosa": null
},
{
"e": "II) ¿Cuál es el principal objetivo de la logística hospitalaria?",
"o": [
"Reducir los costos operativos del hospital.",
"Optimizar la disponibilidad y uso de recursos.",
"Aumentar la cantidad de pacientes atendidos.",
"Mejorar la calidad de los servicios médicos."
],
"ok": 1,
"exp": "Ninguna opción es textual. El PDF dice que la logística está dirigida a distribuir medicamentos y productos sanitarios para una atención segura y continua, y que el hospital es eficaz cuando trata al enfermo y eficiente cuando lo hace al menor costo. La opción que junta disponibilidad (eficacia) y uso de recursos (eficiencia) es B.",
"src": [
{
"c": "6",
"p": 3,
"q": "Dirigida a distribuir los medicamentos y los productos sanitarios necesarios para brindar una atención segura y continua al paciente."
},
{
"c": "6",
"p": 4,
"q": "eficaz cuando consigue su objetivo primordial de tratar al enfermo y eficiente cuando logra hacerlo al menor coste posible."
}
],
"link": "#/clase/6/1/1",
"dudosa": "Respuesta por interpretación: el PDF no la formula con estas palabras."
},
{
"e": "III) Señale cuál de los siguientes no es una contribución esencial de los técnicos de farmacia hospitalaria a la atención médica en general.",
"o": [
"Mejorar la comunicación y la colaboración entre los proveedores de atención médica.",
"Promover la seguridad del paciente mediante la gestión de medicamentos.",
"Asegurar la dispensación eficiente y precisa de medicamentos.",
"Realizar diagnósticos de afecciones médicas."
],
"ok": 3,
"exp": "El técnico trabaja bajo supervisión del farmacéutico en tareas de medicamentos; diagnosticar no es una de sus funciones.",
"src": [
{
"c": "8",
"p": 29,
"q": "Profesional de las Ciencias de la Salud que ejecuta, por indicación y bajo supervisión de Profesionales Farmacéuticos"
}
],
"link": "#/clase/8/7/1",
"dudosa": null
},
{
"e": "IV) Seleccione para qué sería esencial un sistema de gestión computarizado para los gastos de medicamentos.",
"o": [
"Asegurar la adherencia del paciente a los regímenes de medicación.",
"Optimizar los procesos logísticos.",
"Identificar oportunidades para reducir costos.",
"Mejorar la seguridad del paciente."
],
"ok": 2,
"exp": "Para los gastos, el dato clave es la gestión económica: cuantificar las condiciones de compra permite calcular el ahorro real; el control de existencias permite optimizar compras y reducir pérdidas.",
"src": [
{
"c": "5",
"p": 19,
"q": "Este dato permite calcular el ahorro real y evaluar la eficiencia de las estrategias de adquisición."
},
{
"c": "5",
"p": 17,
"q": "Permite evitar faltantes o excesos, optimizar compras y reducir pérdidas por caducidad."
}
],
"link": "#/clase/5/4/6",
"dudosa": "Respuesta por interpretación: B también podría defenderse."
}
]
}
]
},
{
"id": "segundo-examen-t2",
"title": "Segundo examen (tema 2)",
"fuente": "Fotos de las 2 páginas. El borde izquierdo de la primera página está cortado.",
"preguntas": [
{
"n": "1",
"tipo": "completar",
"puntaje": "10 p",
"consigna": "Complete el párrafo con la información brindada. Tenga en cuenta que hay algunos distractores.",
"items": [
{
"banco": [
"administración",
"trazabilidad",
"duplicidades",
"compra de insumos",
"demanda",
"precios",
"gasto",
"estandarización",
"atención",
"compra descentralizada",
"logística",
"consumo",
"compra centralizada",
"gestión sanitaria"
],
"texto": "En la {0}, existe un debate centenario sobre la centralización o la descentralización de los procesos. En particular, los mecanismos de {1} sanitarios han sido ampliamente analizados por su impacto potencial en la eficiencia, la transparencia y la calidad del sistema. Desde esta perspectiva, la {2} se concibe como una estrategia capaz de generar economías de escala, dado que al concentrar grandes volúmenes de {3} es posible negociar mejores {4} y condiciones contractuales, favorecer la {5} de productos y fortalecer los mecanismos de control y {6}. Esto permite un seguimiento más riguroso del {7}, mejorar la transparencia y optimizar la {8} para evitar {9} o faltantes críticos.",
"ok": [
"gestión sanitaria",
"compra de insumos",
"compra centralizada",
"demanda",
"precios",
"estandarización",
"trazabilidad",
"gasto",
"logística",
"duplicidades"
],
"exp": "El párrafo describe las ventajas de la compra centralizada: volumen, mejores precios, estandarización de calidades, control y menos duplicidades.",
"src": [
{
"c": "2",
"p": 24,
"q": "Compras de pedidos con un volumen mayor. • Estandarización de calidades de medicamentos."
},
{
"c": "2",
"p": 24,
"q": "se evita duplicidad de funciones"
},
{
"c": "7",
"p": 10,
"q": "Compras centralizadas: El Estado realiza compras a gran escala para obtener mejores precios y garantizar el abastecimiento."
}
],
"link": "#/clase/2/6/2",
"nota": "El borde izquierdo de la foto está cortado: el texto está reconstruido y las respuestas son una propuesta."
}
]
},
{
"n": "2",
"tipo": "breve",
"puntaje": "9 p c/u; 27 p",
"consigna": "Responda brevemente las consignas.",
"items": [
{
"e": "A. Defina con sus palabras qué entiende por un Sistema de Información Hospitalario.",
"puntos": [
"Es un conjunto integrado de componentes tecnológicos, humanos y organizativos.",
"Permite recoger, procesar, almacenar y distribuir información para la gestión clínica, administrativa y logística del hospital.",
"Facilita decisiones, mejora la eficiencia y garantiza la trazabilidad (atención médica, medicamentos y stock, facturación, historia clínica electrónica, seguridad del paciente)."
],
"src": [
{
"c": "5",
"p": 7,
"q": "Es un conjunto integrado de componentes tecnológicos, humanos y organizativos que permite recoger, procesar, almacenar y distribuir información relevante para la gestión clínica, administrativa y logística de un Hospital."
}
],
"links": [
"#/clase/5/2/1"
],
"nota": null
},
{
"e": "B. Qué tipo de información se maneja a nivel hospitalario. Describa brevemente cada uno.",
"puntos": [
"Administrativa: gestión de recursos del hospital (humanos, materiales, monetarios).",
"Clínica: estado de salud del paciente (historial clínico, antecedentes, diagnósticos, tratamientos).",
"Médico-administrativa: gestión de pacientes (los datos que genera el paciente como usuario del hospital)."
],
"src": [
{
"c": "5",
"p": 12,
"q": "Administrativa / Clínica / Médico-Administrativa: hace referencia a todo aquello relacionado con…",
"lay": 1
}
],
"links": [
"#/clase/5/3/1"
],
"nota": null
},
{
"e": "C. Cuáles serían las ventajas que presentaría el Servicio de Farmacia en el que usted está trabajando al implementar el SIH. Describa al menos 3 diferentes.",
"puntos": [
"Elegí 3 de la lista de la diapositiva 13 y explicá cada una. Por ejemplo: reducción de errores; mejora en el control de inventario; seguimiento de medicamentos; aumento en la precisión de la facturación; promoción de la farmacovigilancia; reducción de costos operativos; acceso remoto y telefarmacia."
],
"src": [
{
"c": "5",
"p": 13,
"q": "Ventajas de HIS"
},
{
"c": "5",
"p": 13,
"q": "Mejora en el control de inventario"
},
{
"c": "5",
"p": 13,
"q": "Seguimiento de medicamentos"
}
],
"links": [
"#/clase/5/3/4"
],
"nota": null
}
]
},
{
"n": "3",
"tipo": "vf",
"puntaje": "2 p c/u; 16 p",
"consigna": "Indique en el lugar brindado si la sentencia es verdadera o falsa.",
"items": [
{
"e": "A) Un error potencial hace referencia a un defecto estructural o de diseño en el circuito de trabajo que predispone al error, aunque este aún no haya sucedido.",
"ok": true,
"exp": "En el iceberg de la clase 8, los errores potenciales están bajo el agua: son situaciones capaces de causar un error que todavía no ocurrió.",
"src": [
{
"c": "8",
"p": 22,
"q": "Iceberg: … errores potenciales (potential errors) …",
"img": 1
}
],
"link": "#/clase/8/5/2",
"dudosa": "El PDF sólo nombra los errores potenciales; no los define."
},
{
"e": "B) En el ámbito de la farmacia comunitaria, el Estado no se limita a ejercer funciones de regulación y control, sino que también interviene de manera activa como agente proveedor.",
"ok": true,
"exp": "Tobar distingue tres funciones del Estado: regular, informar y proveer. Las farmacias oficiales son un modelo de provisión pública.",
"src": [
{
"c": "T",
"p": 2,
"q": "1) Regular, 2) Informar y 3) Proveer."
},
{
"c": "T",
"p": 6,
"q": "1) compras públicas, 2) farmacias oficiales, 3) producción pública."
}
],
"link": "#/clase/7/7/1",
"dudosa": null
},
{
"e": "C) La adecuación física de las áreas de trabajo en la farmacia no influye en las tasas de error […].",
"ok": false,
"exp": "\"Adecuar áreas de trabajo\" es una barrera contra errores, y las áreas mal diseñadas o inadecuadas están entre los errores prevenibles.",
"src": [
{
"c": "8",
"p": 7,
"q": "Gestores de Salud y Hospitales: … Adecuar áreas de trabajo …",
"img": 1
},
{
"c": "8",
"p": 25,
"q": "Almacenamiento: … Áreas de trabajo mal diseñadas o inadecuadas …",
"img": 1
}
],
"link": "#/clase/8/2/2",
"dudosa": null
},
{
"e": "D) La asequibilidad a un medicamento se refiere a la facilidad con la que el paciente lleg[a al lugar de] dispensación.",
"ok": false,
"exp": "Asequible es que se puede pagar (precio). La facilidad para llegar es accesibilidad geográfica. La Política Nacional de Medicamentos habla de \"disponibilidad y asequibilidad\".",
"src": [
{
"c": "7",
"p": 13,
"q": "Acceso: disponibilidad y asequibilidad de los medicamentos esenciales.",
"img": 1
}
],
"link": "#/clase/7/6/1",
"dudosa": "El PDF no define \"asequibilidad\"."
},
{
"e": "E) Un SAD sin control de farmacia permite acceso directo del personal de enfermería.",
"ok": true,
"exp": "En la opción 1 la enfermera retira la medicación del armario sin validación previa de farmacia.",
"src": [
{
"c": "6",
"p": 42,
"q": "1ª - Sin control de prescripción en Farmacia"
},
{
"c": "6",
"p": 42,
"q": "La enfermera retira la medicación del armario automatizado y administra."
}
],
"link": "#/clase/6/7/5",
"dudosa": null
},
{
"e": "F) La implementación de un sistema informático elimina la necesidad de capacitación del […].",
"ok": false,
"exp": "La formación sigue siendo necesaria: en el caso del Hospital Belgrano el problema era no haber capacitado al personal en la gestión digital, y \"Educación y capacitación\" es una de las ventajas del SIH.",
"src": [
{
"c": "1",
"p": 15,
"q": "no se capacitó al personal nuevo en la gestión digital del stock."
},
{
"c": "5",
"p": 13,
"q": "Educación y capacitación"
}
],
"link": "#/clase/1/4/7",
"dudosa": null
},
{
"e": "G) La trazabilidad de los medicamentos es una de las funciones clave de un sistema […] farmacia hospitalaria.",
"ok": true,
"exp": "El SIH garantiza la trazabilidad, entre otros, de la gestión de medicamentos y stock.",
"src": [
{
"c": "5",
"p": 7,
"q": "garantiza la trazabilidad de procesos como"
}
],
"link": "#/clase/5/2/2",
"dudosa": null
},
{
"e": "H) El diagrama del queso suizo muestra que los errores ocurren por una sola falla aislada.",
"ok": false,
"exp": "El error llega al paciente cuando se alinean los agujeros de varias barreras.",
"src": [
{
"c": "6",
"p": 11,
"q": "El objetivo es fortalecerlas para que los agujeros no se alineen."
}
],
"link": "#/clase/6/3/4",
"dudosa": null
}
]
},
{
"n": "4",
"tipo": "mc",
"puntaje": "4 p c/u; 20 p",
"consigna": "Indique con una cruz en el espacio que se brinda, la respuesta correcta.",
"items": [
{
"e": "I) Un SAD con control de farmacia garantiza:",
"o": [
"Mayor rapidez, pero menor seguridad.",
"Registro completo y validación farmacéutica.",
"Ausencia de trazabilidad."
],
"ok": 1,
"exp": "En la opción 2 las prescripciones llegan electrónicamente a farmacia, que las valida: dos procesos controlados, mayor seguridad.",
"src": [
{
"c": "6",
"p": 43,
"q": "Dos procesos controlados electrónicamente. Mayor seguridad"
},
{
"c": "6",
"p": 43,
"q": "Farmacia valida la prescripción"
}
],
"link": "#/clase/6/7/6",
"dudosa": null
},
{
"e": "II) ¿Por qué los \"Errores reales no identificados\" se ubican en la base más profunda del agua dentro del iceberg de la seguridad?",
"o": [
"Porque son fallas operativas menores que la farmacia decide descartar de sus registros anuales.",
"Porque ocurrieron, se administraron al paciente, pero pasaron totalmente inadvertidos para todo el equipo de salud.",
"Porque representan situaciones de desastre mayor que el hospital prefiere mantener bajo secreto estadístico."
],
"ok": 1,
"exp": "Son errores reales (ocurrieron) que nadie detectó: por eso quedan en lo más profundo, lejos de lo que se reporta.",
"src": [
{
"c": "8",
"p": 22,
"q": "Errores reales no identificados (unnoticed actual errors).",
"img": 1
}
],
"link": "#/clase/8/5/2",
"dudosa": null
},
{
"e": "III) ¿Cuál es el principal objetivo de la logística hospitalaria?",
"o": [
"Reducir los costos operativos del hospital.",
"Optimizar la disponibilidad y uso de recursos.",
"Mejorar la calidad de los servicios médicos."
],
"ok": 1,
"exp": "Ninguna opción es textual. El PDF dice que la logística está dirigida a distribuir medicamentos y productos sanitarios para una atención segura y continua, y que el hospital es eficaz cuando trata al enfermo y eficiente cuando lo hace al menor costo. La opción que junta disponibilidad (eficacia) y uso de recursos (eficiencia) es B.",
"src": [
{
"c": "6",
"p": 3,
"q": "Dirigida a distribuir los medicamentos y los productos sanitarios necesarios para brindar una atención segura y continua al paciente."
},
{
"c": "6",
"p": 4,
"q": "eficaz cuando consigue su objetivo primordial de tratar al enfermo y eficiente cuando logra hacerlo al menor coste posible."
}
],
"link": "#/clase/6/1/1",
"dudosa": "Respuesta por interpretación: el PDF no la formula con estas palabras."
},
{
"e": "IV) Según el texto de F. Tobar sobre provisión pública de medicamentos, ¿qué rol debe asumir el Estado para conseguir la mejor relación de costo-efectividad en sus acciones?",
"o": [
"El Estado debe imponer leyes estrictas.",
"El Estado debe actuar como consejero, incentivando prácticas preventivas y estilos de vida saludables.",
"El Estado debe reducir el presupuesto en salud."
],
"ok": 1,
"exp": "Es casi textual del artículo (función de informar).",
"src": [
{
"c": "T",
"p": 2,
"q": "el Estado como consejero, incentivando prácticas preventivas, uso racional de las tecnologías médicas y estilos de vida saludables consigue la mejor relación de costo efectividad en sus acciones"
}
],
"link": "#/clase/7/7/1",
"dudosa": null
},
{
"e": "V) ¿Qué subproceso dentro de la cadena logística intrahospitalaria es responsable de garantizar el suministro de materiales esenciales para el funcionamiento del sistema productivo?",
"o": [
"Distribución.",
"Producción.",
"Aprovisionamiento."
],
"ok": 2,
"exp": "Es la definición textual del subsistema de aprovisionamiento.",
"src": [
{
"c": "6",
"p": 6,
"q": "Aprovisionamiento Proporcionar al sistema productivo los materiales necesarios para su función"
}
],
"link": "#/clase/6/2/1",
"dudosa": null
}
]
},
{
"n": "5",
"tipo": "breve",
"puntaje": "27 p",
"consigna": "Responda brevemente las consignas.",
"items": [
{
"e": "Identifique y explique de manera detallada las funciones fundamentales del Estado en el ámbito de los medicamentos mencionadas en el texto \"Provisión Pública de Medicamentos para APS en América Latina y el Caribe\" (5 p c/u). ¿Qué desafíos enfrenta cada una de estas funciones en el contexto actual?",
"puntos": [
"Regular: corregir las fallas del mercado con normas, controles y sanciones. Desafío: promover un acceso equitativo, porque hay más población con acceso a médicos que a medicamentos.",
"Informar: reducir las asimetrías de información; el Estado como consejero (información para prescriptores alternativa a la de la industria, efectos de los tratamientos, prácticas preventivas). Desafío: competir con la información de la industria y llegar a la población.",
"Proveer: que toda la población, sobre todo la más vulnerable, disponga de medicamentos esenciales. Desafíos: financiamiento (gasto de bolsillo regresivo, compras que privilegian enfermedades costosas) y las pérdidas en la gestión de suministros (hasta el 70 % de la inversión)."
],
"src": [
{
"c": "T",
"p": 2,
"q": "El mayor desafío actual de la regulación es promover un acceso equitativo a los medicamentos."
},
{
"c": "T",
"p": 2,
"q": "informar es reducir asimetrías de información"
},
{
"c": "T",
"p": 2,
"q": "Entonces el Estado se tiene que preocupar también de proveer, por lo menos algunos medicamentos."
}
],
"links": [
"#/clase/7/7/1",
"#/clase/7/7/3"
],
"nota": null
}
]
}
]
},
{
"id": "recuperatorio-2025",
"title": "Recuperatorio 1er parcial 2025 (13/5/25)",
"fuente": "Fotos de las 2 páginas (preguntas 1 a 6).",
"preguntas": [
{
"n": "1a",
"tipo": "libre",
"puntaje": "",
"consigna": "Completar.",
"items": [
{
"e": "Los siguientes ítems nos permiten realizar una correcta gestión de ______: los consumos o la estimación de las necesidades anuales; el precio unitario de adquisición; los costos de financiación del inventario inmovilizado; los costos de gestión del pedido.",
"ok": [
"aprovisionamiento"
],
"acepta": [
"aprovisionamiento",
"compra",
"compras",
"pedido",
"pedidos"
],
"exp": "Es la lista de \"¿Cuánto pedir?\" del aprovisionamiento: la cantidad óptima de pedido.",
"src": [
{
"c": "2",
"p": 17,
"q": "Aprovisionamiento ¿Cuánto pedir? El cálculo exacto de la cantidad óptima de pedido requiere conocer"
}
],
"link": "#/clase/2/4/6"
}
]
},
{
"n": "1b",
"tipo": "asociar",
"puntaje": "",
"consigna": "Del siguiente listado indique la respuesta más adecuada: Stock crítico, Almacenamiento, Control de depósito, Ruptura de stock, Índice de rotación de stock.",
"items": [
{
"banco": [
"Stock crítico",
"Almacenamiento",
"Control de depósito",
"Ruptura de stock",
"Índice de rotación de stock"
],
"e": "Cuando no se puede hacer frente a la demanda de un insumo por falta de existencias en nuestro depósito, estamos ante…",
"ok": "Ruptura de stock",
"exp": "Es la definición de rotura (ruptura) de stock.",
"src": [
{
"c": "4",
"p": 34,
"q": "Se produce cuando no se puede hacer frente a la demanda de un medicamento por falta de existencias en el almacén."
}
],
"link": "#/clase/4/7/2"
},
{
"banco": [
"Stock crítico",
"Almacenamiento",
"Control de depósito",
"Ruptura de stock",
"Índice de rotación de stock"
],
"e": "Recepción cualitativa y cuantitativa de insumos impacta fuertemente en los resultados de la gestión, siendo uno de los aspectos más importantes del…",
"ok": "Almacenamiento",
"exp": "Está en la lista de los principales aspectos del almacenamiento.",
"src": [
{
"c": "4",
"p": 7,
"q": "Recepción cualitativa y cuantitativa de medicamentos, productos médicos y accesorios adquiridos."
}
],
"link": "#/clase/4/1/4"
},
{
"banco": [
"Stock crítico",
"Almacenamiento",
"Control de depósito",
"Ruptura de stock",
"Índice de rotación de stock"
],
"e": "El grado de reposición de los insumos almacenados durante un cierto período de tiempo se mide mediante el…",
"ok": "Índice de rotación de stock",
"exp": "El índice de rotación expresa el grado de renovación de lo almacenado en un período.",
"src": [
{
"c": "4",
"p": 28,
"q": "Expresa el grado de renovación de los medicamentos almacenados durante un determinado período de tiempo."
}
],
"link": "#/clase/4/5/3"
}
]
},
{
"n": "2",
"tipo": "mc",
"puntaje": "",
"consigna": "Indique la respuesta correcta.",
"items": [
{
"e": "Son objetivos de una buena gestión de stock:",
"o": [
"Proporcionar una deficiente utilización de los insumos.",
"Mantener el volumen del stock al nivel más alto compatible con el suministro del hospital.",
"Proyectar la evolución de las compras que permita establecer un programa de consumo.",
"Disminuir el coste total del inventario."
],
"ok": 3,
"exp": "D equivale a \"minimizar el importe total del inventario\". Trampas: B dice \"más alto\" (el PDF dice más bajo) y C invierte consumo y compras (el PDF dice proyectar el consumo para armar el programa de compras).",
"src": [
{
"c": "1",
"p": 10,
"q": "Minimizar el importe total del inventario."
},
{
"c": "1",
"p": 10,
"q": "Mantener el volumen del stock al más bajo nivel"
},
{
"c": "1",
"p": 10,
"q": "Realizar una proyección de la evolución del consumo que permita establecer un programa de compras."
}
],
"link": "#/clase/1/3/3",
"dudosa": null
}
]
},
{
"n": "3",
"tipo": "situacion",
"puntaje": "",
"consigna": "Responda las consignas.",
"situacion": "El proveedor Norgreen SA está presente en su Servicio de Farmacia con un remito para entregar 45.000 ampollas de Ampicilina caja x 100 frasco-ampolla 500 mg/ml. Sin embargo, en el depósito de ampollas, no se cuenta con espacio suficiente para su almacenamiento.",
"items": [
{
"e": "a) ¿Qué decisión tomaría usted antes de firmar el remito? b) ¿Qué conducta tomaría con el proveedor? c) ¿Qué debe evaluar en la OC? d) Fundamente su respuesta.",
"puntos": [
"a) No firmar hasta comparar el remito con la orden de compra: remito y OC deben coincidir.",
"b) Si lo que trae supera lo que pide la OC para esa entrega, aceptar sólo lo que corresponde y dejar constancia; si la OC prevé entregas según necesidad, acordar una entrega parcial.",
"c) En la OC: proveedor, medicamento, presentación, cantidad y condiciones de entrega (inmediata o según necesidad).",
"d) Fundamento: la cantidad recibida nunca puede superar lo de la OC, y los medicamentos no pueden quedar en el piso por falta de lugar."
],
"src": [
{
"c": "2",
"p": 35,
"q": "Deben coincidir uno con otro. Cualquier cambio debe ser fundamentado y justificado."
},
{
"c": "2",
"p": 33,
"q": "Presentación y condiciones de entrega. Inmediata o según necesidad."
},
{
"c": "R",
"p": 2,
"q": "Esta cantidad nunca deberá superar al total de la OC para dicho artículo."
},
{
"c": "4",
"p": 16,
"q": "Los medicamentos deben estar ordenados en estantes o pallets y nunca en forma directa sobre el piso."
}
],
"links": [
"#/doc/recepcion/2/1",
"#/clase/2/7/5"
],
"nota": "Respuesta propuesta a partir del material."
}
]
},
{
"n": "4",
"tipo": "situacion",
"puntaje": "",
"consigna": "Estamos en un fin de semana, y una urgencia nos condiciona a la toma de decisiones.",
"situacion": "Tengo que entregar a un paciente internado en unidad coronaria […] Dopamina 200 mg/5 ml. No se cuenta con stock. Sólo existen 5 cajas de 100 ampollas […], separadas en el depósito para ser devueltas al proveedor ya que no correspondían con la marca que había solicitado en la Orden de Compra.",
"items": [
{
"e": "a) ¿Cómo procedería? b) ¿Las entrega de todas maneras? c) Justifique su respuesta.",
"puntos": [
"Primero el paciente: es una urgencia en unidad coronaria.",
"Consultar al farmacéutico responsable, que es quien decide.",
"Verificar que sea el mismo medicamento, concentración y presentación, y que esté apto: estado del envase, lote y vencimiento.",
"El instructivo de recepción admite aceptar otra marca si se justifica en el remito: dejarlo documentado.",
"Avisar al proveedor y regularizar después la diferencia con la orden de compra."
],
"src": [
{
"c": "R",
"p": 2,
"q": "o bien si en el remito está justificada la decisión de aceptar otra marca pese a que no coincida con la OC."
},
{
"c": "4",
"p": 19,
"q": "insumos que haga dudar al responsable de la entrega de medicamentos, acerca de las buenas condiciones de los mismos."
}
],
"links": [
"#/doc/recepcion/2/2"
],
"nota": "Respuesta propuesta: la decisión final la toma o la avala el farmacéutico."
}
]
},
{
"n": "5",
"tipo": "mc",
"puntaje": "",
"consigna": "Los principales aspectos del Almacenamiento son:",
"items": [
{
"e": "Elegí la opción correcta (la opción c está tapada por una lapicera en la foto).",
"o": [
"a) Control de la exactitud de sus existencias.",
"b) Recepción cualitativa y cuantitativa de medicamentos, productos médicos y accesorios adquiridos.",
"d) Reclamos y devoluciones.",
"e) Seguridad contra imprevistos y robos.",
"f) Todas correctas.",
"g) Ninguna correcta."
],
"ok": 4,
"exp": "Todas están en la lista de la diapositiva 7 (que además suma conservación y reposición oportuna).",
"src": [
{
"c": "4",
"p": 7,
"q": "Control de la exactitud de sus existencias. - Recepción cualitativa y cuantitativa de medicamentos, productos médicos y accesorios adquiridos. - Reclamos y devoluciones. - Seguridad contra imprevistos y robos."
}
],
"link": "#/clase/4/1/4",
"dudosa": null
}
]
},
{
"n": "6",
"tipo": "situacion",
"puntaje": "",
"consigna": "Responda las consignas.",
"situacion": "Usted se encuentra en el Servicio de Farmacia y recibe al proveedor, quien le entrega 1 caja por 20 ampollas de Figastrín, medicamento utilizado para tratar la neutropenia, cuyo envase secundario recomienda almacenar entre 2-8 °C, junto con su remito correspondiente. Las mismas vienen embaladas dentro de una heladera de Telgopor sin refrigerante.",
"items": [
{
"e": "¿Qué procedimiento seguiría? ¿Firmaría el remito teniendo en cuenta su procedimiento seguido? En caso de recibir, ¿dónde y cómo almacena las ampollas recibidas? Indique las características físicas de un depósito de almacenamiento.",
"puntos": [
"Controlar el remito contra la OC y revisar el estado: sin refrigerante, la cadena de frío está en duda.",
"No firmar conforme: dejar constancia de la condición en que llegó y hacer el reclamo al proveedor (reclamos y devoluciones).",
"Si se recibe: guardarlo en heladera entre 2 y 8 °C, separado e identificado como no apto hasta que se evalúe (lo que genera dudas va a la zona de no aptos).",
"Características físicas: sin sol directo, menos de 30 °C, sin humedad ni filtraciones, limpieza húmeda sin aerosoles, control de plagas, sin animales, sobre estantes o pallets, espacio contra la pared, sin comida."
],
"src": [
{
"c": "4",
"p": 7,
"q": "Reclamos y devoluciones."
},
{
"c": "4",
"p": 19,
"q": "insumos que haga dudar al responsable de la entrega de medicamentos, acerca de las buenas condiciones de los mismos."
},
{
"c": "4",
"p": 22,
"q": "Guardar en refrigerador: 2° a 8° C.",
"img": 1
},
{
"c": "4",
"p": 10,
"q": "Proteger a los medicamentos de la exposición directa del sol."
}
],
"links": [
"#/doc/recepcion/2/3",
"#/clase/4/2/1"
],
"nota": "Respuesta propuesta a partir del material."
}
]
}
]
},
{
"id": "cuestionario-clase-2",
"title": "Cuestionario de la clase 2 (campus)",
"fuente": "PDF de la revisión del intento.",
"preguntas": [
{
"n": "1",
"tipo": "multi",
"puntaje": "1 p",
"consigna": "Indique aquellos factores que considere relacionados con el aprovisionamiento.",
"items": [
{
"e": "Marcá todas las que correspondan.",
"o": [
"Espacio físico ocupado en el depósito.",
"El control de existencias.",
"La significación terapéutica del insumo.",
"Costos relacionados con la gestión del pedido.",
"La asiduidad con la cual un insumo es utilizado.",
"La estimación del dispendio.",
"El flujo de entrada y salida de insumos."
],
"ok": [
0,
2,
3,
4,
5
],
"exp": "Son los factores de la diapositiva 10 con otras palabras: volumen físico (espacio), importancia terapéutica (significación), costos de gestión del pedido, frecuencia de utilización (asiduidad) y estimación del consumo (dispendio). El control de existencias y el flujo de entrada y salida no están en esa lista. En el campus esta pregunta figura como \"parcialmente correcta\".",
"src": [
{
"c": "2",
"p": 10,
"q": "Factores ¿Cuándo? ¿Cuánto? - La importancia terapéutica del medicamento. - La frecuencia de utilización. - El volumen físico que ocupa en el almacén. - El precio unitario del medicamento. - La estimación del consumo. - Los costos de la gestión del pedido."
}
],
"link": "#/clase/2/3/5"
}
]
},
{
"n": "2",
"tipo": "breve",
"puntaje": "1 p",
"consigna": "Defina con sus palabras qué entiende por una Gestión de Stocks en el contexto de la farmacia hospitalaria.",
"items": [
{
"e": "Definición.",
"puntos": [
"Organizar, planificar y controlar el conjunto de stocks de la organización.",
"Regula el flujo entre entradas y salidas: la entrada se maneja con la frecuencia y el tamaño de los pedidos; la salida la imponen los consumidores.",
"Busca un nivel de stock óptimo: cubrir la demanda sin roturas y sin exceso inútil."
],
"src": [
{
"c": "1",
"p": 5,
"q": "El organizar, planificar y controlar el conjunto de stocks pertenecientes a una Organización."
},
{
"c": "1",
"p": 7,
"q": "regula el flujo entre las entradas de existencias y las salidas."
},
{
"c": "1",
"p": 12,
"q": "El objetivo básico es mantener un nivel de stock óptimo."
}
],
"links": [
"#/clase/1/1/2",
"#/clase/1/1/6"
],
"nota": null
}
]
},
{
"n": "3",
"tipo": "breve",
"puntaje": "1 p",
"consigna": "Mencione cuáles son los documentos que están involucrados en una correcta Gestión de Compras. Indique quién emite cada uno de esos documentos y cuál es la información que debe estar incluida en él.",
"items": [
{
"e": "Documentos.",
"puntos": [
"Orden de compra: la emite el hospital o el Ministerio de Salud; detalla los medicamentos o productos médicos pedidos, identifica al proveedor, el nombre del medicamento, la presentación y las condiciones de entrega (inmediata o según necesidad).",
"Remito: lo elabora el proveedor; detalla los productos entregados.",
"Tienen que coincidir; cualquier cambio se fundamenta y justifica."
],
"src": [
{
"c": "2",
"p": 33,
"q": "Documento emitido por el Hospital o Ministerio de Salud donde se detallan los medicamentos o PM solicitados al proveedor."
},
{
"c": "2",
"p": 35,
"q": "Documento elaborado por el proveedor donde detalla lo productos entregados."
}
],
"links": [
"#/clase/2/7/3",
"#/clase/2/7/4"
],
"nota": null
}
]
},
{
"n": "4",
"tipo": "breve",
"puntaje": "1 p",
"consigna": "Explique con un ejemplo en el contexto de la Farmacia Hospitalaria por qué \"el control que tenemos sobre el flujo de salida de insumos en una Organización es mucho menor que el de ingresos, pues las condiciones son impuestas por los consumidores\".",
"items": [
{
"e": "Ejemplo.",
"puntos": [
"La entrada se planifica: la farmacia decide cuándo y cuánto pedir.",
"La salida depende de lo que consumen los servicios: si hay un brote infeccioso, el consumo de antibióticos sube aunque la farmacia no lo haya planificado (es el caso del Hospital Belgrano)."
],
"src": [
{
"c": "1",
"p": 7,
"q": "El control sobre el flujo de salida es mucho menor pues las condiciones son impuestas por los consumidores."
},
{
"c": "1",
"p": 15,
"q": "el personal de enfermería no comunica los nuevos requerimientos surgidos por un brote infeccioso."
}
],
"links": [
"#/clase/1/1/6"
],
"nota": null
}
]
}
]
}
];
