// Clase 6: Logística hospitalaria y automatización (51 diapositivas)
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { platform, node, barChart, boardChapter, fillRack } from '../engine/kits.js';
import { smallBox, swissCheese } from './shared.js';
const { COLORS } = M;
const clearTags = c => c.clearTags();
function withPerson(obj, role, dx = 0.9, ry = 0) { const g = new THREE.Group(); g.add(obj); const p = M.person(role); p.position.set(dx, 0, 0.3); p.rotation.y = ry; g.add(p); return g; }

// ---------------------------------------------------------------- 1. Qué es
const ch1 = {
  title: '¿Qué es la logística hospitalaria?', slides: '2 a 5',
  summary: 'Las tareas de logística interna que sostienen la atención del paciente, y cuánto pesan en el presupuesto.',
  view: [[0, 10, 16], [0, 1, 0]],
  setup(c) {
    platform(c, 11);
    c.o.hosp = c.add(M.building({ w: 6, d: 4, h: 3, cross: true, roof: COLORS.green }), 0, 0, -2);
    c.o.truck = c.add(M.truck({ label: 'Insumos' }), -14, 0, 3, Math.PI / 2); c.o.truck.scale.setScalar(0.7);
  },
  steps: [
    { title: 'Logística interna al servicio del paciente', text: 'Son las tareas de adquisición, recepción y distribución de los insumos que mantienen los servicios del hospital, dirigidas a que lleguen los medicamentos y productos sanitarios para una atención segura y continua.',
      run: async c => { await c.to(c.o.truck, { x: -4.5 }, 2.2, 'out'); const b = smallBox(); c.add(b, -3, 0, 3); await c.path(b, [[0, 0.4]], 3, { face: false }); } },
    { title: 'Eficaz y eficiente', text: 'El hospital es un centro de producción de servicios dirigido al paciente: es eficaz cuando consigue tratar al enfermo y eficiente cuando lo hace al menor costo posible.', run: async c => { c.metric('e1', 'Eficaz', 'trata al enfermo', 'ok'); c.metric('e2', 'Eficiente', 'al menor costo', 'money'); await c.wait(0.3); } },
    { title: 'Cuánto pesa la logística', text: 'La mayoría de las actividades las hace personal clínico muy especializado. Entre el 30 y el 45 % del presupuesto de un hospital se va en logística, y más de la mitad de ese gasto podría eliminarse mejorando los subprocesos.',
      cam: [[6, 7, 12], [5, 1.5, 2]],
      run: async c => { const b = barChart(c, [{ v: 100, label: 'Presupuesto', color: '#b9c2c0' }, { v: 40, label: 'Logística (30 a 45 %)', color: COLORS.orange }, { v: 20, label: 'Eliminable (más de la mitad)', color: COLORS.red }], { x: 5.5, z: 3, spacing: 1.8, maxH: 4, maxV: 100, w: 1, d: 1 }); await b.grow(1.2); } },
  ],
};

// ---------------------------------------------------------------- 2. Subsistemas
const ch2 = {
  title: 'Subsistemas logísticos y utilización del medicamento', slides: '6 y 7',
  summary: 'Aprovisionamiento, almacenamiento, distribución y utilización; y el medicamento visto desde la eficacia, el costo y la seguridad.',
  view: [[0, 11, 16], [0, 0.8, 0]],
  setup(c) {
    platform(c, 12);
    const defs = [['Aprovisionamiento', 'proporciona los materiales necesarios', () => M.truck({ label: '' })], ['Almacenamiento', 'almacén intermedio y movimiento físico', () => M.rack({ bays: 1, levels: 3, bw: 1.8 })], ['Distribución', 'transporte interno, frecuencia y sistema', () => withPerson(M.cart(), 'tecnico', -0.9, Math.PI / 2)], ['Utilización del medicamento', 'eficacia, costo y seguridad', () => withPerson(M.bed(), 'enfermera', 1, -Math.PI / 2)]];
    c.o.st = defs.map(([t, s, f], i) => { const o = f(); if (o.name === 'camion') o.scale.setScalar(0.45); const n = node(c, o, -9 + i * 6, 0, t, { r: 1.7, sub: s }); n.obj.visible = false; n.tag.element.style.opacity = 0; return n; });
  },
  steps: [
    ...['Proporciona al sistema productivo los materiales que necesita.', 'Almacenamiento intermedio y movimiento físico de los materiales.', 'Abastece la demanda de los servicios: transporte interno, frecuencia de entrega y sistema de distribución.', 'El medicamento llega al paciente: ahí se juega su eficacia, su costo y su seguridad.'].map((text, i) => ({
      title: ['Aprovisionamiento', 'Almacenamiento', 'Distribución', 'Utilización'][i], text,
      run: async c => { const n = c.o.st[i]; n.tag.element.style.opacity = 1; await c.pop(n.obj, 0.4, n.obj.name === 'camion' ? 0.45 : 1); if (i > 0) { const l = c.link([-9 + (i - 1) * 6 + 1.8, 0.5, 0], [-9 + i * 6 - 1.8, 0.5, 0], { r: 0.07 }); await c.packet(l.curve, { obj: smallBox(), dur: 1 }); } },
    })),
    { title: 'Tres miradas sobre el medicamento', text: 'Las actividades clínicas, de gestión y logísticas sostienen tres resultados del medicamento: eficacia, costo y seguridad.',
      cam: [[2, 9, 18], [2, 1.6, 3]],
      run: async c => { ['Eficacia', 'Costo', 'Seguridad'].forEach((t, i) => { const b = c.add(M.mesh(M.G.box(1.3, 0.7, 0.7), M.mat(COLORS.cold)), 0 + i * 2, 3.2, 5); c.tag(b, t, 'node', { y: 0.8 }); }); ['Clínicas', 'Gestión', 'Logísticas'].forEach((t, i) => { const b = c.add(M.mesh(M.G.box(1.3, 0.7, 0.7), M.mat(COLORS.green)), 0 + i * 2, 0.35, 5); c.tag(b, t, 'ok', { y: 0.8 }); c.link([i * 2, 1.0, 5], [i * 2, 2.6, 5], { r: 0.06, color: COLORS.green }); }); await c.wait(0.5); } },
  ],
};

// ---------------------------------------------------------------- 3. Errores y seguridad
const STAGES = [['Prescripción', 39, 'medico'], ['Transcripción', 12, 'admin'], ['Preparación y dispensación', 11, 'farmaceutico'], ['Administración', 38, 'enfermera']];
const ch3 = {
  title: 'Errores de medicación y seguridad', slides: '8 a 14',
  summary: 'Dónde se producen los errores en el circuito de utilización y qué barrera tecnológica corresponde a cada etapa.',
  view: [[0, 11, 16], [0, 1, 0]],
  setup(c) {
    platform(c, 12);
    c.o.st = STAGES.map(([t, , role], i) => { const a = -Math.PI * 0.75 + i * (Math.PI / 2); const x = Math.cos(a) * 5.5, z = Math.sin(a) * 4 + 0.5; return node(c, M.person(role), x, z, t, { r: 1.2, ry: Math.atan2(-x, -z) }); });
  },
  steps: [
    { title: 'Un problema de gran magnitud', text: 'Los errores de medicación tienen repercusiones asistenciales y económicas. El gasto farmacéutico crece, y los servicios de farmacia dedican la mayor parte de su personal a tareas logísticas, en detrimento de las clínicas.', run: async c => { await c.wait(0.4); } },
    { title: 'El circuito de utilización', text: 'Prescripción, transcripción, preparación y dispensación, y administración al paciente.', run: async c => { for (let i = 0; i < 4; i++) { const a = c.o.st[i], b = c.o.st[(i + 1) % 4]; const l = c.link([a.x, 0.6, a.z], [b.x, 0.6, b.z], { r: 0.06, arc: 0.6 }); await c.packet(l.curve, { color: COLORS.yellow, dur: 0.8 }); } } },
    { title: 'Dónde ocurren los errores', text: 'Según la diapositiva 10: 39 % en la prescripción, 12 % en la transcripción, 11 % en la preparación y dispensación y 38 % en la administración.',
      run: async c => { for (let i = 0; i < 4; i++) { const n = c.o.st[i]; const b = M.bar({ w: 0.8, d: 0.8, color: COLORS.red }); b.position.set(n.x + 1.4, 0, n.z); b.scale.y = 0.001; c.world.add(b); await c.to(b, { sy: STAGES[i][1] / 10 }, 0.6, 'out'); c.tag(b, `${STAGES[i][1]} %`, 'bad', { y: STAGES[i][1] / 10 + 0.4 }); } } },
    { title: 'El modelo del queso suizo', text: 'Cada etapa es una barrera con agujeros. El error llega al paciente sólo cuando los agujeros se alinean. El objetivo es fortalecer las barreras para que no se alineen.',
      cam: [[0, 4, -4], [0, 1.5, -18]],
      run: async c => { const Z = -18; c.add(M.slab(16, 7, '#e9ece6'), 0, 0, Z); swissCheese(c, ['Prescripción', 'Dispensación', 'Administración'], { aligned: true, x0: -3, gap: 3, z: Z }); const p = c.add(M.bed(), 6.5, 0, Z - 0.3, Math.PI / 2); const ball = c.add(M.mesh(M.G.sph(0.18), M.mat(COLORS.red, { emissive: COLORS.red, emissiveIntensity: 0.5 })), -7, 1.5, Z - 0.3); await c.to(ball, { x: 5.8 }, 2.4, 'linear'); c.tag(p, 'Llega al paciente', 'bad', { y: 1.6 }); } },
    { title: 'Barrera en la prescripción', text: 'Prescripción electrónica integrada en la historia clínica, con una base de datos de medicamentos para apoyar las decisiones clínicas.', run: async c => { const d = c.add(M.desk('Prescripción electrónica'), -3, 0, -15.8); await c.pop(d, 0.4); } },
    { title: 'Barrera en la dispensación', text: 'Sistemas automatizados de almacenamiento y dispensación de medicamentos.', run: async c => { const s = c.add(M.sadCabinet(), 0, 0, -15.6); await c.pop(s, 0.4, 0.8); } },
    { title: 'Barrera en la administración', text: 'Registro de administración integrado en la historia clínica, con verificación por código de barras, radiofrecuencia o similar, para garantizar la administración correcta.', run: async c => { const g = new THREE.Group(); g.add(M.person('enfermera')); const sc = M.scanner(); sc.position.set(0.25, 1.0, 0.4); g.add(sc); c.add(g, 3, 0, -15.8); await c.pop(g, 0.4); } },
  ],
};

// ---------------------------------------------------------------- 4. Sistema ideal
const ch4 = boardChapter({
  title: 'El sistema ideal y el cambio de paradigma', slides: '15 a 18',
  summary: 'Las piezas del sistema ideal de utilización de medicamentos y por qué la automatización libera tiempo para la atención farmacéutica.',
  items: [
    { title: 'Prescripción electrónica asistida', text: 'PEA: el médico prescribe en el sistema, con ayuda para decidir. Es la gestión clínica.', icon: () => M.desk('PEA') },
    { title: 'Administración electrónica', text: 'AE: la enfermera registra lo que administra, verificado por el sistema.', icon: () => { const g = new THREE.Group(); g.add(M.person('enfermera')); const s = M.scanner(); s.position.set(0.25, 1.0, 0.4); g.add(s); return g; } },
    { title: 'Sistema automatizado de dispensación', text: 'SAD: armarios en las unidades que dispensan la medicación. Es la gestión logística.', icon: () => { const s = M.sadCabinet(); s.scale.setScalar(0.85); return s; } },
    { title: 'Carruseles verticales y horizontales', text: 'Almacenamiento automatizado en el servicio de farmacia.', icon: () => { const k = M.carousel({ trays: 8, h: 2.4, w: 1.2 }); k.scale.setScalar(0.9); return k; }, spin: false, run: async (c, ob) => { await c.tween(2, e => ob.userData.place(e * 0.5)); } },
    { title: 'Sistema informático de gestión', text: 'Une todo y alimenta la gestión económica.', icon: () => M.server() },
    { title: 'Lo inmediato no deja atender lo importante', text: 'Hay que minimizar las tareas rutinarias y liberar tiempo para lo de más valor: gestionar la prescripción y optimizar la farmacoterapia. La logística es el medio para un uso eficiente y seguro de los medicamentos.', icon: () => M.clockIcon(), y: 1.2 },
    { title: 'Cambio de paradigma', text: 'Pasar de servicios de farmacia basados en la distribución a servicios basados en la atención farmacéutica. La automatización del almacenaje y la distribución, en el servicio y en las unidades de hospitalización, es la herramienta que facilita el cambio.', icon: () => M.person('farmaceutico') },
  ],
});

// ---------------------------------------------------------------- 5. Logística intrahospitalaria y unidosis
const CHAIN = ['Proveedor', 'Almacenamiento', 'Preparación', 'Distribución', 'Almacenamiento en punto de uso', 'Utilización', 'Cargo a paciente'];
const ch5 = {
  title: 'Logística intrahospitalaria y unidosis', slides: '19 a 23',
  summary: 'Del punto de recepción al punto de uso, con trazabilidad e inventario en tiempo real, y cómo se acondiciona e identifica la dosis unitaria.',
  view: [[0, 12, 17], [0, 0.5, 0]],
  setup(c) {
    platform(c, 14);
    const objs = [() => M.building({ w: 2.2, d: 1.6, h: 1.6, roof: COLORS.purple }), () => M.rack({ bays: 1, levels: 3, bw: 1.6 }), () => M.unidoseMachine(), () => withPerson(M.cart(), 'tecnico', -0.9, Math.PI / 2), () => M.sadCabinet(), () => withPerson(M.bed(), 'enfermera', 1, -Math.PI / 2), () => M.desk('Cargo')];
    c.o.st = CHAIN.map((t, i) => { const x = -10.8 + i * 3.6; const o = objs[i](); o.scale.setScalar(0.8); const n = node(c, o, x, 0, t, { r: 1.4, labelY: 2.6 }); return n; });
    c.o.links = []; for (let i = 0; i < 6; i++) c.o.links.push(c.link([-10.8 + i * 3.6 + 1.1, 0.4, 0], [-10.8 + (i + 1) * 3.6 - 1.1, 0.4, 0], { r: 0.06 }));
  },
  steps: [
    { title: 'Punto de recepción → punto de uso', text: 'La logística intrahospitalaria es un reto específico de gestión: el medicamento recorre proveedor, almacenamiento, preparación, distribución, almacenamiento en el punto de uso, utilización y cargo al paciente.', run: async c => { for (const l of c.o.links) await c.packet(l.curve, { obj: smallBox(), dur: 0.7 }); } },
    { title: 'Soluciones integradas', text: 'A lo largo de la cadena se busca trazabilidad, control de inventarios en tiempo real y análisis del hospital y multicentro.', run: async c => { const l = c.link([-10.8, 2.0, -1.6], [10.8, 2.0, -1.6], { dashed: true, color: COLORS.teal, r: 0.04 }); c.tag([0, 2.4, -1.6], 'Trazabilidad e inventario en tiempo real', 'data', { y: 0 }); await c.packet(l.curve, { color: COLORS.teal, dur: 2 }); } },
    { title: 'Acondicionar la dosis unitaria', text: 'En preparación, las reenvasadoras separan y acondicionan cada dosis para un paciente.', cam: [[-3.6, 4, 5], [-3.6, 1, 0]], run: async c => { const bl = c.add(M.blister(COLORS.red), -3.2, 1.25, 0.6); await c.pop(bl, 0.4); await c.to(bl, { x: -2.6, z: 1.2 }, 0.8); } },
    { title: 'Identificar cada dosis', text: 'Cada unidosis lleva su identificación con código de barras o código QR, para que se pueda leer en cada paso hasta la cama del paciente.', cam: [[-3.6, 3, 4], [-3, 1, 0.8]], run: async c => { const lab = M.textPlane(['|| ||| | |||| ||', 'Amoxicilina 500 mg'], 0.6, 0.3, { size: 60, sub: 30, px: 256 }); lab.position.set(-2.6, 1.32, 1.2); lab.rotation.x = -Math.PI / 2; c.world.add(lab); c.tag([-2.6, 1.4, 1.2], 'Código de barras o QR', 'data', { y: 0.4 }); await c.wait(0.4); } },
  ],
};

// ---------------------------------------------------------------- 6. Carruseles
const ch6 = {
  title: 'Carruseles verticales y horizontales', slides: '24 a 31',
  summary: 'Sistemas semiautomatizados que acercan el producto al operador: cómo funcionan, beneficios y aplicaciones.',
  view: [[4, 5, 9], [0, 1.8, 0]],
  setup(c) {
    platform(c, 8);
    c.o.car = c.add(M.carousel({ trays: 10 }), 0, 0, 0);
    c.o.op = c.add(M.person('tecnico'), 0.4, 0, 2.2, Math.PI);
    c.o.term = c.add(M.desk('Pedido 112'), 2.6, 0, 1.6, -Math.PI / 2);
  },
  steps: [
    { title: 'Qué son', text: 'Sistemas de almacenamiento y dispensación semiautomatizados, de configuración flexible. Tienen un sistema rotatorio y un software propio, se controlan electrónicamente y están integrados en la red del hospital.', run: async c => { await c.tween(3, e => c.o.car.userData.place(e)); } },
    { title: 'El producto viene al operador', text: 'El operador pide un artículo en el terminal y la bandeja correspondiente gira hasta la ventana de trabajo. No hay que buscar ni caminar.',
      run: async c => { c.tag(c.o.term, 'Pide el artículo', 'data', { y: 1.9 }); await c.tween(2.2, e => c.o.car.userData.place(1 + e * 0.37)); const tray = c.o.car.userData.items[3]; c.tag(c.o.car, 'Ventana de trabajo', 'in', { y: 1.5, z: 0.8 }); await c.pulse(tray, COLORS.yellow, 2); } },
    { title: 'Verticales y horizontales', text: 'Los verticales aprovechan la altura; los horizontales giran como una calesita a lo largo del piso. Ambos se configuran según el espacio y el tipo de producto.', run: async c => { const h = new THREE.Group(); for (let i = 0; i < 6; i++) { const b = M.bin({ color: [COLORS.cold, COLORS.green, COLORS.orange][i % 3] }); b.position.set(-1.5 + (i % 3) * 1.5, 0.2 + Math.floor(i / 3) * 0.4, 0); h.add(b); } c.add(h, -5, 0, 1); await c.pop(h, 0.5); c.tag(h, 'Horizontal', 'info', { y: 1.4 }); c.tag(c.o.car, 'Vertical', 'info', { y: 4 }); } },
    { title: 'Beneficios', text: 'Alta productividad, menos errores de preparación (sobre todo en dosis unitarias), mejor uso del espacio, inventario en tiempo real, menos inventario, reposición automatizada desde los almacenes centrales y circuitos sin papeles.', run: async c => { c.metric('b1', 'Productividad', 'Alta', 'ok'); c.metric('b2', 'Errores de preparación', 'Menos', 'ok'); c.metric('b3', 'Inventario', 'En tiempo real', 'ok'); await c.wait(0.3); } },
    { title: 'Aplicaciones', text: 'Preparar pedidos de dosis unitaria, pedidos de medicamentos y material sanitario para las unidades clínicas, pedidos para reponer los armarios automatizados, y almacenes pulmón en edificios satélite y centros dependientes.', run: async c => { await c.tween(2, e => c.o.car.userData.place(1.37 + e * 0.5)); } },
  ],
};

// ---------------------------------------------------------------- 7. SAD
const ch7 = {
  title: 'Sistemas automatizados de dispensación (SAD)', slides: '32 a 46',
  summary: 'Armarios automatizados en las unidades de hospitalización: objetivo, componentes, las dos formas de trabajar y sus beneficios.',
  view: [[0, 9, 15], [0, 1.2, 0]],
  setup(c) {
    platform(c, 11);
    c.o.sad = node(c, M.sadCabinet(), 0, -1, 'Armario automatizado (SAD)', { r: 1.5, labelY: 2.9 });
    c.o.med = c.add(M.person('medico'), -7, 0, 2, Math.PI / 2);
    c.o.farm = c.add(M.person('farmaceutico'), 7, 0, -3, -Math.PI / 2); c.o.farmDesk = c.add(M.desk('Validación'), 7.9, 0, -3, -Math.PI / 2);
    c.o.nurse = c.add(M.person('enfermera'), -3, 0, 3.2, 0);
    c.o.bed = c.add(M.bed(), -6, 0, 6, Math.PI / 2);
  },
  steps: [
    { title: 'Qué es', text: 'Armarios automatizados, de configuración flexible, que almacenan y dispensan medicación. Se controlan electrónicamente y están integrados en la red del hospital. Ejemplos: Pyxis, Omnicell, Autodrugs.', run: async c => { await c.par(c.o.sad.obj.userData.drawers.map((d, i) => c.pulse(d, COLORS.cold, 1, 0.2 + i * 0.01))); } },
    { title: 'Objetivo', text: 'Aumentar la eficiencia de la gestión logística (adquisición, recepción, almacenamiento y distribución) y disminuir los errores de medicación. Permite distribuir mejor al personal y mejorar la calidad del trabajo.', run: async c => { await c.wait(0.3); } },
    { title: 'Por qué hacer algo', text: 'Los procesos usan muchos recursos humanos y quitan tiempo al cuidado del paciente. Un estudio citado en la clase mide los minutos por turno que enfermería pierde en pedidos, documentación, desembalaje, devoluciones, faltantes, búsqueda de medicamentos fuera de horario y control de estupefacientes.',
      cam: [[-2, 6, 10], [-3, 1.5, 3]], run: async c => { c.tag(c.o.nurse, 'Minutos por turno en logística', 'warn', { y: 2.3 }); const b = barChart(c, [{ v: 20, label: 'Pedidos', color: COLORS.orange }, { v: 15, label: 'Faltantes', color: COLORS.orange }, { v: 12, label: 'Estupefacientes', color: COLORS.orange }], { x: -3, z: 6.5, spacing: 1.3, maxH: 2.5, maxV: 25, w: 0.7, d: 0.7 }); await b.grow(1); } },
    { title: 'Evolución y componentes', text: 'Las primeras unidades aparecieron en Estados Unidos en los 80; en 1999 llegaron a Europa (Vall d’Hebron). Es un sistema modular: lector de código de barras, identificación por huella digital, configuración de cajones, unidad principal o auxiliar, módulos para refrigerados, material descartable e inventario abierto.',
      cam: [[2, 3.5, 4.5], [0, 1.4, -1]], run: async c => { c.tag(c.o.sad.obj, 'Lector de código de barras', 'data', { y: 1.4, x: 0.9 }); c.tag(c.o.sad.obj, 'Huella digital', 'data', { y: 1.0, x: 0.9 }); c.tag(c.o.sad.obj, 'Cajones configurables', 'data', { y: 0.5, x: -0.9 }); await c.wait(0.4); } },
    { title: 'Opción 1: sin validación de farmacia', text: 'Dos procesos paralelos e independientes. El médico evalúa y prescribe; la enfermera retira la medicación del armario y la administra. Por su lado, farmacia supervisa las necesidades de los armarios y prepara su reposición.',
      cam: [[0, 9, 15], [0, 1.2, 0]],
      run: async c => { c.tag(c.o.med, 'Prescribe', 'info', { y: 2.2 }); await c.path(c.o.nurse, [[-0.6, 0.6]], 2); const d = c.o.sad.obj.userData.drawers[4]; await c.pulse(d, COLORS.green, 2); const a = c.add(M.ampoule(), -0.6, 0, 0.6); c.carry(c.o.nurse, a, [0.2, 1.0, 0.4]); await c.path(c.o.nurse, [[-4.6, 5.6]], 2); c.tag(c.o.nurse, 'Administra', 'ok', { y: 2.2 }); } },
    { title: 'Opción 2: con validación de farmacia', text: 'Dos procesos controlados electrónicamente, con más seguridad. El médico prescribe; la prescripción viaja electrónicamente a farmacia; farmacia la valida; recién entonces la enfermera puede retirar del armario lo validado y administrarlo.',
      run: async c => { clearTags(c); const l1 = c.link([-6.4, 1.8, 2], [6.4, 1.8, -2.8], { dashed: true, color: COLORS.cold, r: 0.04, arc: 2 }); await c.packet(l1.curve, { obj: M.doc('Prescripción', { color: COLORS.cold }), dur: 2 }); c.tag(c.o.farm, 'Valida', 'ok', { y: 2.2 }); const l2 = c.link([6.4, 1.8, -2.6], [0.6, 1.8, -1], { dashed: true, color: COLORS.green, r: 0.04, arc: 1 }); await c.packet(l2.curve, { color: COLORS.green, dur: 1.4 }); await c.pulse(c.o.sad.obj.userData.drawers[7], COLORS.green, 2); c.tag(c.o.sad.obj, 'Habilita sólo lo validado', 'ok', { y: 2.4 }); } },
    { title: 'Reposición y facturación', text: 'En ambas opciones farmacia repone los armarios, y el sistema permite el cargo al paciente, la monitorización y el control.', run: async c => { const cart = c.add(M.cart(), 9, 0, 2); await c.path(cart, [[1.8, 0.2]], 3, { face: false }); c.tag(cart, 'Reposición', 'in', { y: 1.6 }); } },
    { title: 'Beneficios', text: 'Seguridad del paciente y menos errores; mejores circuitos de acceso a medicamentos y material; menos costos, inventarios optimizados en enfermería y quirófanos, menos consumo y menos espacio; integración con los sistemas del hospital (se carga la información una sola vez) y registros que ayudan a decidir. Cada área gana algo: materiales, enfermería, áreas quirúrgicas y dirección.', run: async c => { c.metric('s', 'Seguridad', 'Menos errores', 'ok'); c.metric('c', 'Costos e inventario', 'Menos', 'ok'); c.metric('i', 'Información', 'Una sola carga', 'ok'); await c.wait(0.3); } },
  ],
};

// ---------------------------------------------------------------- 8. Point of care
const ch8 = {
  title: 'Point of Care y soluciones integradas', slides: '47 a 50',
  summary: 'Verificación de la administración en la cama del paciente con código de barras, y la cadena automatizada completa.',
  view: [[2, 4, 6], [0, 1, 0]],
  setup(c) {
    platform(c, 8);
    c.o.bed = c.add(M.bed(), 0, 0, 0, Math.PI / 2);
    c.o.nurse = c.add(M.person('enfermera'), 0.2, 0, 1.4, Math.PI);
    c.o.sc = M.scanner(); c.o.nurse.add(c.o.sc); c.o.sc.position.set(0.25, 1.0, 0.42);
  },
  steps: [
    { title: 'Qué es', text: 'Una aplicación clínica que usa código de barras en el usuario, el paciente y la medicación. Con un dispositivo de mano inalámbrico, la enfermera administra y registra al mismo tiempo, y la información viaja en tiempo real.', run: async c => { await c.pulse(c.o.sc, COLORS.cold, 2); } },
    { title: 'Tres lecturas', text: 'Recomienda u obliga a leer el código del paciente, del usuario y del medicamento, para garantizar paciente, medicamento, dosis, momento y vía correctos.',
      run: async c => { for (const [t, x] of [['Paciente', -0.6], ['Usuario', 0.2], ['Medicamento', 0.9]]) { c.tag([x, 1.5, 0.6], t, 'data', { y: 0 }); await c.wait(0.3); } c.metric('r', 'Las 5 R', 'paciente, medicamento, dosis, momento, vía', 'ok'); } },
    { title: 'Qué ofrece', text: 'Acceso a pie de cama a la información del paciente, medicamentos y prescripción; alertas de seguridad (dosis baja, constantes, efectividad de los PRN, administración con testigos), verificación de las 5 R, recordatorios, avisos por alergias, verificación de prescripciones, gestión de mezclas y documentación de enfermería.', run: async c => { const w = c.add(M.warnIcon(), 1.2, 1.8, 0.4); w.scale.setScalar(0.5); await c.pop(w, 0.4, 0.5); c.tag(w, 'Aviso por alergia', 'warn', { y: 0.6 }); } },
    { title: 'Soluciones integradas', text: 'La cadena completa automatizada: almacén general, servicio de farmacia con su servidor y zona de dosis unitaria, y unidades de enfermería con sus armarios.',
      cam: [[0, 10, 14], [0, 0.5, -3]],
      run: async c => { clearTags(c); const g = c.add(M.rack({ bays: 2, levels: 3, bw: 1.6 }), -7, 0, -4); c.tag(g, 'Almacén general', 'node', { y: 3 }); const s = c.add(M.server(), -1.5, 0, -4.5); c.tag(s, 'Servicio de farmacia', 'node', { y: 2.6 }); const u = c.add(M.unidoseMachine(), 0.5, 0, -4); u.scale.setScalar(0.7); const sad = c.add(M.sadCabinet(), 5.5, 0, -4); c.tag(sad, 'Unidades de enfermería', 'node', { y: 2.6 }); const l1 = c.link([-5, 0.5, -4], [-2.4, 0.5, -4], { r: 0.06 }); const l2 = c.link([1.6, 0.5, -4], [4.6, 0.5, -4], { r: 0.06 }); await c.packet(l1.curve, { obj: smallBox(), dur: 1 }); await c.packet(l2.curve, { obj: smallBox(), dur: 1 }); } },
  ],
};

export default {
  n: 6, color: COLORS.green, slides: 51,
  title: 'Logística hospitalaria y automatización',
  source: 'Clase 6 - Gestion de stock.pdf',
  summary: 'Qué es la logística hospitalaria, sus subsistemas, errores y barreras de seguridad, el sistema ideal, unidosis, carruseles, armarios automatizados y Point of Care.',
  chapters: [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8],
  temario: [
    { t: 'Logística hospitalaria', s: ['Definición, eficacia y eficiencia', '30 a 45 % del presupuesto en logística'] },
    { t: 'Subsistemas', s: ['Aprovisionamiento, almacenamiento, distribución, utilización', 'Eficacia, costo y seguridad del medicamento'] },
    { t: 'Errores y seguridad', s: ['Circuito prescripción, transcripción, preparación, administración', 'Distribución de errores', 'Queso suizo y barreras tecnológicas'] },
    { t: 'Sistema ideal', s: ['PEA, AE, SAD, carruseles, sistema de gestión', 'Cambio de paradigma hacia la atención farmacéutica'] },
    { t: 'Logística intrahospitalaria', s: ['Del punto de recepción al punto de uso', 'Unidosis e identificación'] },
    { t: 'Automatización', s: ['Carruseles verticales y horizontales', 'SAD: definición, objetivo, componentes, dos opciones, beneficios', 'Point of Care y las 5 R', 'Soluciones integradas'] },
  ],
};
