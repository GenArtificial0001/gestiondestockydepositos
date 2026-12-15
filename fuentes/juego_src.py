# Juego "El primer mes de Luz": misiones en el depósito con situaciones de los parciales.
# Cada desafío lleva la cita del PDF que respalda la respuesta (se valida igual que el resto).
from fuentes_src import Q, I, P, O

QUIEN = {
    'ines': {'n': 'Inés', 'r': 'farmacéutica, jefa del servicio', 'c': '#12343b'},
    'ruben': {'n': 'Rubén', 'r': 'chofer de Norgreen SA', 'c': '#7a7f87'},
    'tomas': {'n': 'Tomás', 'r': 'técnico del depósito', 'c': '#3d5a80'},
    'sofia': {'n': 'Sofía', 'r': 'enfermera de la unidad coronaria', 'c': '#5a8fb0'},
    'luz': {'n': 'Luz', 'r': 'técnica en farmacia hospitalaria', 'c': '#1f8a70'},
}
ESTACIONES = {
    'entrada': {'n': 'Stage de entrada', 'p': [-8.6, 1.9]},
    'recepcion': {'n': 'Control de recepción', 'p': [-5.0, 2.9]},
    'almacen': {'n': 'Estanterías', 'p': [-0.9, -3.2]},
    'frio': {'n': 'Cadena de frío', 'p': [-6.4, -3.6]},
    'noaptos': {'n': 'No aptos', 'p': [6.0, 4.3]},
    'registro': {'n': 'Registro', 'p': [-5.6, 3.9]},
    'compras': {'n': 'Compras', 'p': [2.6, 4.3]},
    'tablero': {'n': 'Cuadro de mandos', 'p': [-1.4, 4.4]},
}

def EX(label, href): return {'l': label, 'h': href}
def C(id, at, quien, texto, tipo, opciones, ok, exp, src, link, examen=None, **kw):
    d = {'id': id, 'at': at, 'quien': quien, 'texto': texto, 'tipo': tipo, 'o': opciones, 'ok': ok, 'exp': exp, 'src': src, 'link': link, 'examen': examen}
    d.update(kw); return d
def M(id, titulo, quien, intro, objetivo, retos, cierre):
    return {'id': id, 'titulo': titulo, 'quien': quien, 'intro': intro, 'objetivo': objetivo, 'retos': retos, 'cierre': cierre}

MISIONES = [
 M('entrada', 'Entrada', 'ines', 'Bienvenida, Luz. Llegó un camión de Norgreen al stage de entrada. Antes de firmar nada, revisá lo que trae.', 'Andá al stage de entrada y hablá con el chofer.', [
   C('norgreen', 'entrada', 'ruben', 'Traigo 45.000 ampollas de ampicilina 500 mg y el remito para que me lo firmes. Ojo, que en tu depósito no entra todo.', 'choice', [
       'Firmo y dejo las cajas en el piso hasta hacer lugar.',
       'No firmo todavía: comparo el remito con la orden de compra. Recibo sólo lo que la orden pide para esta entrega, dejo constancia de la diferencia y acuerdo con el proveedor cuándo trae el resto.',
       'Rechazo todo el envío sin mirar la orden de compra.'], 1,
     'El remito tiene que coincidir con la orden de compra y la cantidad recibida nunca puede superar la de la orden. Si la orden prevé entregas según necesidad, se acuerda una entrega parcial. Y los medicamentos nunca van al piso.',
     [Q('Deben coincidir uno con otro. Cualquier cambio debe ser fundamentado y justificado.', c=2), Q('Esta cantidad nunca deberá superar al total de la OC para dicho artículo.', c='R'), Q('Presentación y condiciones de entrega. Inmediata o según necesidad.', c=2), Q('Los medicamentos deben estar ordenados en estantes o pallets y nunca en forma directa sobre el piso.', c=4)],
     '#/doc/recepcion/2/1', EX('Recuperatorio 2025, pregunta 3', '#/parciales/recuperatorio-2025/3')),
   C('figastrin', 'entrada', 'ruben', 'También va esta caja de 20 ampollas de Figastrín. Dice "conservar entre 2 y 8 °C". Viene en la heladerita de telgopor, sin refrigerante.', 'choice', [
       'La guardo en la estantería con el resto: total, es una sola caja.',
       'No firmo conforme: dejo constancia de cómo llegó, aviso a la farmacéutica y hago el reclamo. Si se recibe, va a la heladera, separada e identificada, hasta que se evalúe.',
       'La pongo en la heladera y firmo el remito sin anotar nada.'], 1,
     'Sin refrigerante no se puede asegurar que la cadena de frío se mantuvo: el producto queda en duda. Lo que genera dudas se separa y se reclama; si se recibe, va entre 2 y 8 °C.',
     [I(22, 'Guardar en refrigerador: 2° a 8° C.', c=4), Q('Reclamos y devoluciones.', c=4), Q('insumos que haga dudar al responsable de la entrega de medicamentos, acerca de las buenas condiciones de los mismos.', c=4), O('El procedimiento completo es una propuesta a partir del material: el PDF no trae este caso resuelto.')],
     '#/doc/recepcion/2/3', EX('Recuperatorio 2025, pregunta 6', '#/parciales/recuperatorio-2025/6')),
 ], 'Bien. El remito no se firma hasta compararlo con la orden de compra, y lo que llega en duda se separa.'),

 M('zonas', 'Zonas de almacenamiento', 'ines', 'Lo que recibimos está en el control de recepción. Cada cosa tiene que ir a su zona.', 'Andá al control de recepción.', [
   C('insulina', 'recepcion', 'tomas', 'Esta es insulina glargina 100 UI/ml. ¿Adónde va?', 'choice', ['Estanterías a temperatura ambiente', 'Cadena de frío (heladera, 2 a 8 °C)', 'No aptos', 'Stage de salida'], 1,
     'La insulina no es termoestable: va a la heladera, en el rango de temperatura fría de 2 a 8 °C.',
     [I(22, 'Guardar en refrigerador: 2° a 8° C.', c=4), Q('rotura de cadena del frío con los medicamentos termolábiles', c=8)],
     '#/clase/4/4/3', EX('Primer recuperatorio, pregunta 4', '#/parciales/primer-recuperatorio/4'), fx='zona', item='Insulina glargina', zonas=['almacen', 'frio', 'noaptos', 'salida']),
   C('aplastada', 'recepcion', 'tomas', 'Esta caja de ibuprofeno llegó aplastada y mojada. ¿Adónde va?', 'choice', ['Estanterías a temperatura ambiente', 'Cadena de frío (heladera, 2 a 8 °C)', 'No aptos', 'Stage de salida'], 2,
     'Un envase que llegó en malas condiciones va a la zona de no aptos, separada y señalizada, para que nadie lo entregue por error.',
     [Q('insumos cuyo envase haya llegado en malas condiciones', c=4), Q('separando los medicamentos que se encuentren en malas condiciones, se evitará entregarlos por error a los pacientes.', c=4)],
     '#/clase/4/3/2', None, fx='zona', item='Ibuprofeno (caja dañada)', zonas=['almacen', 'frio', 'noaptos', 'salida']),
   C('sueros', 'recepcion', 'tomas', 'Y estos sueros fisiológicos, que se guardan a temperatura ambiente. ¿Adónde van?', 'choice', ['Estanterías a temperatura ambiente', 'Cadena de frío (heladera, 2 a 8 °C)', 'No aptos', 'Stage de salida'], 0,
     'Van a las estanterías: ordenados en estantes o pallets, nunca en el piso, y con espacio contra la pared para que ventile.',
     [Q('Los medicamentos deben estar ordenados en estantes o pallets y nunca en forma directa sobre el piso.', c=4), Q('Debe dejarse un espacio entre la última caja y la pared posterior del estante. Para asegurar la correcta ventilación', c=4)],
     '#/clase/4/2/8', None, fx='zona', item='Sueros fisiológicos', zonas=['almacen', 'frio', 'noaptos', 'salida']),
   C('inspeccion', 'almacen', 'ines', 'Recorré las estanterías. Hay tres cosas que están mal. ¿Cuáles son?', 'multi', [
       'Una ventana sin cortina deja entrar el sol sobre las cajas.',
       'Las cajas están en estantes, no en el piso.',
       'Hay un sándwich apoyado en un estante.',
       'El termómetro marca 24 °C.',
       'Una caja está pegada contra la pared del fondo, sin espacio.',
       'Hay cebos en gel identificados para las plagas.'], [0, 2, 4],
     'Los medicamentos no pueden recibir sol directo, no se come en el depósito (atrae insectos y roedores) y hay que dejar espacio contra la pared para ventilar. Lo demás está bien: estantes, menos de 30 °C y cebos en gel.',
     [Q('Proteger a los medicamentos de la exposición directa del sol.', c=4), Q('No se puede comer dentro del depósito..', c=4), Q('Debe dejarse un espacio entre la última caja y la pared posterior del estante.', c=4), Q('El lugar debe tener una temperatura homogénea menor a 30 ºC.', c=4)],
     '#/clase/4/2/1', EX('Recuperatorio 2025, pregunta 6 (características del depósito)', '#/parciales/recuperatorio-2025/6'), fx='inspeccion'),
   C('deposito', 'almacen', 'tomas', 'Una pregunta de parcial que siempre confunde: "se utiliza para guardar insumos que están en tránsito o por un período corto". ¿Qué se define así?', 'choice', ['El almacenamiento', 'El depósito', 'La cadena de frío'], 1,
     'Es la definición de depósito. El almacenamiento es la acción de guardar en un lugar seguro desde que se recibe hasta que se entrega.',
     [Q('Se utiliza para guardar artículos que están en tránsito o que necesitan ser almacenados por un período corto de tiempo.', c=4), Q('Es la acción de guardar artículos o materiales en un lugar seguro, desde que se producen o reciben hasta que se necesitan o entregan.', c=4)],
     '#/clase/4/1/3', EX('Primer examen, pregunta 3 B', '#/parciales/primer-examen/3')),
 ], 'Cada cosa en su zona: ambiente en estantes, frío en heladera y lo dañado separado en no aptos.'),

 M('control', 'Control', 'ines', 'Hoy toca control de existencias: qué lote sale primero y cómo están las temperaturas.', 'Andá a la cadena de frío.', [
   C('fefo', 'frio', 'tomas', 'Hay que mandar insulina a la guardia. El lote A llegó primero y vence en diciembre. El lote B llegó después y vence en octubre. ¿Cuál sale?', 'choice', ['El lote A, porque llegó primero (FIFO).', 'El lote B, porque vence antes (FEFO).', 'Cualquiera, da lo mismo.'], 1,
     'Con FEFO sale primero el que vence antes, aunque haya llegado después. Es el mismo ejemplo de la clase.',
     [Q('FEFO (First Expired, First Out): Se prioriza el uso del producto con la fecha de vencimiento más próxima.', c=4), Q('Se tiene dos lotes de insulina: uno vence en octubre y otro en diciembre. Se usa primero el de octubre, aunque haya llegado después.', c=4)],
     '#/clase/4/6/3', None, fx='fefo'),
   C('temperatura', 'frio', 'tomas', 'La heladera 2 marca 11 °C en el registro de la mañana. ¿Qué hacés?', 'choice', [
       'Nada: seguro fue un rato con la puerta abierta.',
       'Anoto la lectura en la planilla, aviso a la farmacéutica, separo lo que hay adentro hasta que se evalúe y pido revisar el equipo.',
       'Bajo el termostato al mínimo y no anoto nada para no hacer lío.'], 1,
     'La temperatura se controla y se registra siempre. Una heladera fuera de rango pone en duda lo que hay adentro: se avisa y se separa hasta evaluarlo.',
     [Q('La temperatura y la humedad de almacenamiento son dos condiciones ambientales que se deben controlar de manera permanente en las farmacias.', c=4), I(23, 'Planilla "Registro control de red de frío, temperatura y humedad ambiental".', c=4), Q('en el depósito, los medicamentos refrigerados presentan temperaturas inadecuadas por fallas en los sensores de frío.', c=1), O('Separar el contenido hasta evaluarlo es una propuesta nuestra a partir del material.')],
     '#/clase/4/4/4', None, fx='heladera'),
   C('caducidad', 'almacen', 'tomas', 'Si usamos FEFO, ya no se nos vence nada, ¿no?', 'choice', ['Sí: la caducidad depende sólo del sistema de rotación.', 'No: la caducidad es un factor no controlable. Rotar bien ayuda a desperdiciar menos, pero no la elimina.'], 1,
     'La caducidad está entre los factores no controlables. El sistema de rotación busca minimizar el desperdicio por caducidad, no hacerlo desaparecer.',
     [Q('Plazo de entrega del proveedor Eventos externos Caducidad de los medicamentos.', c=1), Q('Minimizar el desperdicio por caducidad y/o deterioro.', c=4)],
     '#/clase/4/6/1', EX('Primer recuperatorio, pregunta 3 F', '#/parciales/primer-recuperatorio/3')),
 ], 'Sale primero lo que vence antes, la temperatura se registra siempre y la caducidad no se controla: se administra.'),

 M('cobertura', 'Cobertura', 'ines', 'Cerró el mes. Quiero saber cuánto rotó el stock y para cuántos días nos alcanza.', 'Andá al escritorio de registro.', [
   C('rotacion', 'registro', 'ines', 'El consumo del mes fue de $ 4.200.000 y el stock vale $ 4.000.000. ¿Cuál es el índice de rotación?', 'choice', ['0,95', '1,05', '28,6'], 1,
     'Índice de rotación = consumo ($) / stock ($) = 4.200.000 / 4.000.000 = 1,05. Es el ejemplo de la clase.',
     [Q('ÍNDICE DE ROTACIÓN = Consumo ($) Stock ($) Consumo: $ 4.200.000 Stock: $ 4.000.000 Índice de rotación = 1,05 (105%)', c=4)],
     '#/clase/4/5/4', EX('Recuperatorio 2025, pregunta 1 b', '#/parciales/recuperatorio-2025/1b'), fx='metrica', metrica=['rot', 'Índice de rotación', '1,05']),
   C('cobertura', 'registro', 'ines', 'Con los mismos números, ¿para cuántos días alcanza el stock?', 'choice', ['1,05 días', '28,6 días', '31,5 días'], 1,
     'Índice de cobertura = stock ($) × 30 días / consumo ($) = 4.000.000 × 30 / 4.200.000 ≈ 28,6 días.',
     [Q('ÍNDICE DE COBERTURA= Stock ($) x 30 días Consumo ($)', c=4), O('El cálculo con estos números es nuestro: la diapositiva da la fórmula.')],
     '#/clase/4/7/1', EX('Primer examen, pregunta 5 C', '#/parciales/primer-examen/5'), fx='metrica', metrica=['cob', 'Cobertura', '28,6 días']),
   C('rotura', 'registro', 'tomas', 'Se terminaron los guantes descartables y el proveedor recién entrega en 10 días. ¿Qué puede hacer la farmacia? Marcá todas las que correspondan.', 'multi', [
       'Pedirle al proveedor habitual una entrega fuera de término.', 'Pedir un préstamo a otro hospital.', 'Hacer el pedido a un proveedor alternativo.', 'Esperar los 10 días sin hacer nada.', 'Sacar guantes de la zona de no aptos.'], [0, 1, 2],
     'Son las tres vías del PDF para resolver una rotura de stock. Lo de no aptos nunca se usa.',
     [Q('Solicitud al proveedor habitual fuera del periodo establecido. - Préstamo de otro hospital. - Pedido a un proveedor alternativo.', c=4)],
     '#/clase/4/7/3', EX('Primer examen, pregunta 3 F', '#/parciales/primer-examen/3')),
 ], 'Rotación 1,05 y cobertura de casi un mes. Y si algo falta, hay tres caminos antes que esperar.'),

 M('tipos', 'Tipos de stock', 'ines', 'Vamos a leer el stock de amoxicilina en las estanterías.', 'Andá a las estanterías.', [
   C('neto', 'almacen', 'tomas', 'Hay 40 cajas de amoxicilina en el estante. Tenemos 100 pedidas al proveedor y quedaron 50 que los servicios pidieron y no pudimos entregar. ¿Cuánto es el stock físico, el neto y el disponible?', 'choice', ['Físico 40, neto −10, disponible 90', 'Físico 40, neto 90, disponible −10', 'Físico 190, neto 140, disponible 90'], 0,
     'Físico: lo que hay (40). Neto: físico menos la demanda no satisfecha (40 − 50 = −10; puede ser negativo). Disponible: físico más pedidos en curso menos demanda insatisfecha (40 + 100 − 50 = 90).',
     [Q('STOCK FÍSICO: Cantidad de existencias disponibles el depósito y que marca realmente el inventario en un momento determinado. Nunca puede ser negativo.', c=1), Q('STOCK NETO: Es el stock físico menos la demanda no satisfecha. Esta cantidad sí puede ser negativa.', c=1), Q('STOCK DISPONIBLE: Es el stock físico, más los pedidos en curso del insumo a los proveedores, menos la demanda insatisfecha.', c=1), O('Los números son un ejemplo nuestro.')],
     '#/clase/1/10/7', EX('Primer examen, pregunta 4 I', '#/parciales/primer-examen/4'), fx='stock'),
   C('optimo', 'almacen', 'ines', '¿Cómo se llama el stock que alcanza para la demanda habitual con la mayor rentabilidad, contando lo que cuesta almacenar?', 'choice', ['Stock activo', 'Stock óptimo', 'Stock máximo'], 1,
     'Es el stock óptimo. El stock activo es lo que hace falta para cubrir la demanda de un período: el V/F del primer recuperatorio usa justo esa trampa.',
     [Q('STOCK ÓPTIMO: Cantidad de existencias en el depósito que compatibiliza con la demanda habitual y una rentabilidad maximizada teniendo en cuenta los costos de almacenaje.', c=1)],
     '#/clase/1/10/1', EX('Primer recuperatorio, pregunta 3 C', '#/parciales/primer-recuperatorio/3')),
   C('sobrante', 'almacen', 'tomas', 'Vuelven de la planta 6 cajas de un antibiótico porque le cambiaron el tratamiento al paciente. ¿Qué tipo de stock son?', 'choice', ['Stock estacional', 'Stock sobrante', 'Stock de seguridad', 'Stock activo'], 1,
     'Son stock sobrante: existencias con las que no se contaba, por ejemplo devoluciones de planta.',
     [Q('STOCK SOBRANTE: Cantidad de existencias con las que no se contaba al inicio de la gestión', c=1), Q('Devoluciones de planta porque no se utiliza (por cambio de tratamiento, por alta, etc.).', c=1)],
     '#/clase/1/9/9', None, fx='devolucion'),
   C('estacional', 'almacen', 'ines', 'Se viene la primavera y quiero sumar broncodilatadores. ¿Qué stock estoy armando?', 'choice', ['Stock estacional', 'Stock sobrante', 'Stock cero'], 0,
     'Es stock estacional: el PDF da justo ese ejemplo.',
     [Q('Cantidad de existencias adicional para hacer frente a un aumento esperado del consumo por cambio de estación o temporada.', c=1), Q('Broncodilatadores en primavera. - Antivirales en período gripal.', c=1)],
     '#/clase/1/9/8', None),
 ], 'Físico, neto y disponible no son lo mismo, y cada stock tiene su motivo.'),

 M('pedido', 'Pedido', 'ines', 'Ahora pasamos a compras: cuándo pedir, cuánto pedir y qué hacer con un pedido raro.', 'Andá al escritorio de compras.', [
   C('pp', 'compras', 'ines', 'El stock de seguridad es de 60 cajas, se consumen 10 por día y el proveedor tarda 5 días. ¿En qué nivel tenés que hacer el pedido?', 'choice', ['50 cajas', '110 cajas', '160 cajas'], 1,
     'Punto de pedido = stock de seguridad + consumo previsto durante la entrega = 60 + 10 × 5 = 110 cajas.',
     [I(37, 'P.p. = Stock de seguridad + Consumo previsto durante la entrega (Consumo medio diario × Días obtención pedido).', c=1), Q('Cuando las existencias alcanzan este volumen de stock, se ha de realizar un nuevo pedido.', c=1), O('Los números son un ejemplo nuestro.')],
     '#/clase/1/9/5', EX('Primer recuperatorio, pregunta 4 I', '#/parciales/primer-recuperatorio/4'), fx='metrica', metrica=['pp', 'Punto de pedido', '110 cajas']),
   C('modelo', 'compras', 'tomas', '¿Qué caracteriza al aprovisionamiento por punto de pedido?', 'choice', ['Revisiones de stock en fechas fijas.', 'Control continuo y compra al alcanzar el nivel de alerta.', 'Cantidades variables compradas cada mes.'], 1,
     'Se pide cuando el stock llega al stock de alerta, sin esperar una fecha. Las otras dos opciones son del modelo por períodos fijos.',
     [Q('Consiste en pedir cuando se alcanza el stock de alerta (el punto de pedido).', c=2), Q('Se realiza mediante un calendario fijo (por ejemplo, todos los primeros de mes).', c=2)],
     '#/clase/2/4/5', EX('Primer examen, pregunta 1 III', '#/parciales/primer-examen/1')),
   C('controlable', 'compras', 'ines', '¿Cuál de estos factores sí depende de nosotros?', 'choice', ['El plazo de entrega del proveedor.', 'La cantidad a pedir.', 'La caducidad de los medicamentos.'], 1,
     'La cantidad a pedir es un factor controlable. El plazo de entrega y la caducidad no dependen de la farmacia.',
     [Q('Cantidad a pedir Fecha de pedido Costo del pedido', c=1), Q('Plazo de entrega del proveedor Eventos externos Caducidad de los medicamentos.', c=1)],
     '#/clase/1/4/1', EX('Primer examen, pregunta 1 V', '#/parciales/primer-examen/1')),
   C('obstetricia', 'compras', 'ines', 'Obstetricia pidió un insumo que nunca compramos. Ordená los pasos para incorporarlo al catálogo: tocalos en orden.', 'order', [
       'Necesidad del servicio', 'Definir especificaciones técnicas y de calidad', 'Buscar en el mercado y pedir documentación técnica y muestras', 'Verificar y probar los productos', 'Incorporarlo al catálogo de productos homologados', 'Negociación y contratación'], None,
     'Es el circuito de la diapositiva 19 de la clase 2: de la necesidad al catálogo de homologados, y recién ahí la negociación.',
     [I(19, 'Necesidades → Catálogo de artículos → Definir especificaciones técnicas y de calidad → Búsqueda de productos-mercado. Solicitud de documentación técnica y muestras → Verificación/pruebas → Catálogo de productos homologados y no homologados → Negociación/Contratación.', c=2)],
     '#/clase/2/5/2', EX('Primer examen, pregunta 2 A', '#/parciales/primer-examen/2')),
   C('dopamina', 'compras', 'sofia', 'Es sábado a la noche. En la unidad coronaria necesitamos dopamina 200 mg/5 ml ya. Me dijeron que no hay, salvo 5 cajas que están separadas para devolver porque son de otra marca que la de la orden de compra.', 'choice', [
       'Le digo que espere al lunes: esas cajas están para devolver.',
       'Aviso a la farmacéutica de guardia. Si lo aprueba, verifico que sea la misma droga, concentración y presentación, en buen estado y en fecha, la entrego y dejo la justificación por escrito para regularizar con el proveedor.',
       'Las entrego sin avisar a nadie, porque es una urgencia.'], 1,
     'El paciente es primero, pero la técnica trabaja bajo supervisión del farmacéutico. El instructivo admite aceptar otra marca si queda justificado en el remito.',
     [Q('o bien si en el remito está justificada la decisión de aceptar otra marca pese a que no coincida con la OC.', c='R'), Q('Profesional de las Ciencias de la Salud que ejecuta, por indicación y bajo supervisión de Profesionales Farmacéuticos', c=8), O('Respuesta propuesta: la decisión final la toma o la avala el farmacéutico.')],
     '#/doc/recepcion/2/2', EX('Recuperatorio 2025, pregunta 4', '#/parciales/recuperatorio-2025/4')),
 ], 'Punto de pedido, factores, catálogo y urgencias: así se compra sin quedarse sin stock y sin llenarse de más.'),

 M('tablero', 'Cuadro de mandos', 'ines', 'Armé un tablero con los indicadores del depósito. Vení a verlo.', 'Andá al cuadro de mandos.', [
   C('que-es', 'tablero', 'ines', '¿Qué es este tablero?', 'choice', ['Una herramienta para administrar el almacenamiento.', 'Un sistema de gestión de inventario.', 'Una herramienta visual que muestra los indicadores clave y su evolución.'], 2,
     'El cuadro de mandos recoge, organiza y presenta de forma clara, rápida y resumida los indicadores, e informa cómo evolucionan.',
     [Q('Cuadro de mandos Consiste en una herramienta de gestión que recoge, organiza y presenta, de forma sinóptica (es decir, de forma clara, rápida y resumida) los indicadores de una organización, e informa de la evolución de los mismos.', c=3)],
     '#/clase/3/3/2', EX('Primer examen, pregunta 1 I', '#/parciales/primer-examen/1')),
   C('ind-almacen', 'tablero', 'ines', 'Quiero sumar indicadores del área de almacenamiento. ¿Cuáles sirven? Marcá todos.', 'multi', ['Índice de rotación', 'Índice de cobertura', 'Número de roturas de stock', 'Tiempo de espera en consultorios externos', 'Cantidad de recetas escritas a mano'], [0, 1, 2],
     'Son los tres indicadores de calidad de la gestión de stocks del PDF.',
     [Q('Control de Calidad de la Gestión de Stocks Índice de rotación del stock. Índice de cobertura. Número de roturas de stock.', c=4)],
     '#/clase/4/5/2', EX('Primer examen, pregunta 5 C', '#/parciales/primer-examen/5')),
   C('buen-indicador', 'tablero', 'tomas', '¿Qué tiene que tener un buen indicador? Marcá todas.', 'multi', ['Validez: mide lo que dice medir.', 'Confiabilidad: da lo mismo en iguales condiciones.', 'Comprensibilidad: se entiende qué mide.', 'Sencillez: es fácil de aplicar y explicar.', 'Que sólo lo entienda el jefe.', 'Que cambie de resultado cada vez que se mide igual.'], [0, 1, 2, 3],
     'Validez, confiabilidad, comprensibilidad y sencillez.',
     [Q('Validez: debe reflejar el aspecto de la calidad para el que se creó o establecióy no otro. • Confiabilidad: debe brindar el mismo resultadoen iguales circunstancias.', c=3), Q('Comprensibilidad: debe comprenderse fácilmente qué aspecto de la calidad pretendereflejar. • Sencillez: debe ser sencillo de administrar, de aplicar y de explicar.', c=3)],
     '#/clase/3/4/5', EX('Primer examen, pregunta 5 B', '#/parciales/primer-examen/5')),
   C('meta', 'tablero', 'ines', 'La eficiencia en la recepción del mes dio 86,7 %. ¿Qué te dice?', 'choice', ['Que está todo bien.', 'Que está por debajo de la meta (más de 90 %): hay que ver qué controles de recepción fallan.', 'Que hay que cambiar de proveedor ya.'], 1,
     'La meta del indicador es superar el 90 %. Con 86,7 % hay que revisar los remitos para ver qué control baja el puntaje. En la próxima misión lo calculás vos.',
     [Q('El valor esperado del Indicador es por encima del 90%.', c='R')],
     '#/doc/recepcion/1/10', None),
 ], 'El tablero muestra; la decisión es nuestra. Ahora vamos a ver de dónde sale ese 86,7 %.'),

 M('remitos', 'Control de remitos', 'ines', 'Fin de mes: toca la auditoría de remitos para el indicador de eficiencia en la recepción.', 'Andá al escritorio de registro.', [
   C('remito', 'registro', 'ines', 'Revisá este remito contra la orden de compra. Marcá 1 si el control está bien y 0 si no.', 'remito', [
       {'k': 'Artículo vs OC', 'oc': 'Ampicilina 500 mg, frasco-ampolla', 're': 'Ampicilina 500 mg, frasco-ampolla', 'ok': 1, 'por': 'El artículo coincide.'},
       {'k': 'Marca vs OC', 'oc': 'Norgreen', 're': 'Fargen (sin justificación en el remito)', 'ok': 0, 'por': 'Otra marca sin justificar en el remito.'},
       {'k': 'Cantidad recibida vs OC', 'oc': '1.000 unidades', 're': '1.200 unidades', 'ok': 0, 'por': 'La cantidad supera la de la orden de compra.'},
       {'k': 'Vencimiento de 18 meses o más', 'oc': 'Recepción: 15/12/2026', 're': 'Vence: 03/2028', 'ok': 0, 'por': 'De diciembre de 2026 a marzo de 2028 son 15 meses: menos de 18.'},
       {'k': 'Técnico o administrativo y fecha', 'oc': '', 're': 'Recibió: L. Pérez, 15/12/2026', 'ok': 1, 'por': 'Está quién recibió y la fecha.'},
       {'k': 'Marca, lote y vencimiento en el remito', 'oc': '', 're': 'Fargen · lote A2231 · vto. 03/2028', 'ok': 1, 'por': 'El remito trae marca, lote y vencimiento.'}], None,
     'Puntaje de este ítem: artículo 1 × 4 + vencimiento 0 × 2 + marca 0 + cantidad 0 + técnico y fecha 1 + marca, lote y vencimiento 1 = 6 de 10.',
     [Q('Marca vs OC: Colocar un “1” si la marca recibida coincide con las especificaciones de la OC, o bien si en el remito está justificada la decisión de aceptar otra marca pese a que no coincida con la OC.', c='R'), Q('Esta cantidad nunca deberá superar al total de la OC para dicho artículo.', c='R'), Q('Fecha de vencimiento mayor a 18 meses: Colocar un “1” si la fecha de vencimiento del producto recibido es igual o mayor a 18 meses de la fecha de recepción', c='R')],
     '#/doc/recepcion/1/2', None, fx='remito'),
   C('indicador', 'registro', 'ines', 'En la muestra del mes se controlaron 3 ítems. Totales: artículo 3, marca 2, cantidad 3, vencimiento 2, técnico y fecha 3, marca, lote y vencimiento 2. ¿Cuánto da el indicador?', 'choice', ['76,7 %', '86,7 %', '93,3 %'], 1,
     '(3 × 4 + 2 × 2 + 2 + 3 + 3 + 2) / (3 × 10) = 26 / 30 = 86,7 %. Es el número del tablero: no llega a la meta del 90 %.',
     [Q('((Total “Artículo vs OC” x 4) + (Total “Fecha vto > 18 meses” x 2) + Total “Marca vs OC” + Total “Cantidad recibida vs OC” + Total “Técnico/admin y fecha” + Total “Marca, lote y vencimiento”) / (Cantidad total de ítems controlados x 10)', c='R'), O('Los totales son un ejemplo nuestro.')],
     '#/doc/recepcion/1/9', None, fx='metrica', metrica=['rec', 'Eficiencia en la recepción', '86,7 %']),
   C('peso', 'registro', 'tomas', '¿Por qué "Artículo vs OC" vale 4 y los demás controles casi todos 1?', 'choice', ['Porque no todos los controles tienen el mismo peso: recibir un artículo equivocado es lo más grave.', 'Porque es el primero de la lista.', 'Porque lo decide cada técnico.'], 0,
     'El instructivo aclara que no todos los puntos pesan lo mismo. Que el artículo equivocado sea lo más grave es nuestra lectura de esos pesos.',
     [Q('no todos los puntos a controlar tienen el mismo peso relativo', c='R'), O('La razón ("lo más grave") es una interpretación nuestra.')],
     '#/doc/recepcion/1/9', None),
 ], 'Listo, Luz: terminaste tu primer mes. Recibiste, guardaste, controlaste, calculaste, pediste y auditaste.'),
]
