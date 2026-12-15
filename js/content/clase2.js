// Clase 2: Compras y aprovisionamiento (45 diapositivas)
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { boardChapter, platform, node, StockPanel, simulateReorder, simulatePeriodic } from '../engine/kits.js';
import { smallBox, dataDoc } from './shared.js';
const { COLORS } = M;

function station(c, obj, x, z, label, o = {}) { return node(c, obj, x, z, label, { r: 1.4, labelY: o.labelY || 2.6, ...o }); }
function withPerson(obj, role, dx = 0.9, ry = 0) { const g = new THREE.Group(); g.add(obj); const p = M.person(role); p.position.set(dx, 0, 0.3); p.rotation.y = ry; g.add(p); return g; }

// ---------------------------------------------------------------- 1. Cadena logística
const ch1 = {
  title: 'La cadena logística del hospital', slides: '2 y 3',
  summary: 'El circuito de la clase 1 visto como cadena: del proveedor al punto de consumo, con logística inversa y control presupuestario.',
  view: [[0, 14, 19], [0, 0, 0]],
  setup(c) {
    platform(c, 15);
    const xs = [-11, -6.6, -2.2, 2.2, 6.6, 11];
    c.o.st = [
      station(c, M.building({ w: 2.6, d: 1.8, h: 1.8, roof: COLORS.purple }), xs[0], 0, 'Proveedor'),
      station(c, withPerson(M.desk('Proveedores'), 'admin', 0, Math.PI), xs[1], 0, 'Gestión de proveedores'),
      station(c, withPerson(M.desk('Compras'), 'admin', 0, Math.PI), xs[2], 0, 'Compras y aprovisionamiento'),
      station(c, M.rack({ bays: 1, levels: 3, bw: 1.8 }), xs[3], 0, 'Almacenaje'),
      station(c, withPerson(M.cart(), 'tecnico', -0.9, Math.PI / 2), xs[4], 0, 'Distribución'),
      station(c, withPerson(M.bed(), 'enfermera', 1.0, -Math.PI / 2), xs[5], 0, 'Punto de consumo'),
    ];
    c.o.links = [];
    for (let i = 0; i < 5; i++) c.o.links.push(c.link([xs[i] + 1.5, 0.5, 0], [xs[i + 1] - 1.5, 0.5, 0], { color: COLORS.rack, r: 0.09 }));
    c.o.reverse = c.link([xs[5], 0.5, 2.4], [xs[0], 0.5, 2.4], { dashed: true, color: COLORS.green, r: 0.06, arc: 0 });
    c.o.reverse.group.visible = false;
    c.o.budget = c.add(M.floorZone(27, 7.5, COLORS.red, 'Planificación y control presupuestario', { dashed: true, fill: 0.03 }), 0, 0, 0.4); c.o.budget.visible = false;
  },
  steps: [
    { title: 'Del proveedor al punto de consumo', text: 'La cadena une seis eslabones: proveedor, gestión de proveedores, compras y aprovisionamiento, almacenaje, distribución y punto de consumo.',
      run: async c => { for (const l of c.o.links) await c.packet(l.curve, { obj: smallBox(), dur: 0.9 }); } },
    { title: 'Logística inversa', text: 'También hay un camino de vuelta: devoluciones de los servicios, productos vencidos o con fallas que regresan hacia el depósito y el proveedor.',
      run: async c => { c.o.reverse.group.visible = true; c.tag([0, 1.2, 2.4], 'Logística inversa', 'ok', { y: 0 }); await c.packet(c.o.reverse.curve, { obj: smallBox('#b8a07a'), dur: 3 }); } },
    { title: 'Planificación y control presupuestario', text: 'Toda la cadena trabaja dentro de un marco de planificación y control del presupuesto.',
      cam: [[0, 18, 22], [0, 0, 0]], run: async c => { c.o.budget.visible = true; await c.pulse(c.o.budget, COLORS.red, 1); } },
  ],
};

// ---------------------------------------------------------------- 2. Ciclo de compra y pago
const ch2 = {
  title: 'Ciclo de compra y pago', slides: '5',
  summary: 'Las siete etapas que recorre una compra: desde que aparece la necesidad hasta que se le paga al proveedor.',
  view: [[0, 17, 17], [0, 0, 0]],
  setup(c) {
    platform(c, 11);
    const ring = c.add(M.mesh(new THREE.TorusGeometry(6.2, 0.18, 10, 90), M.mat(COLORS.orange)), 0, 0.1, 0); ring.rotation.x = Math.PI / 2;
    c.add(M.textPlane(['Ciclo de compra', 'y pago'], 4, 1.6, { bg: null, size: 110, sub: 90 }), 0, 0.05, 0).rotation.x = -Math.PI / 2;
    const defs = [
      ['Necesidad de compra', () => withPerson(M.bin({ label: 'Vacío' }), 'enfermera', 0.8)],
      ['Solicitud de pedido (SOLPED)', () => withPerson(M.desk('SOLPED'), 'farmaceutico', 0, Math.PI)],
      ['Proceso de cotización', () => { const g = new THREE.Group(); [-0.8, 0, 0.8].forEach(x => { const p = M.person('proveedor'); p.position.x = x; g.add(p); }); return g; }],
      ['Generación de la orden de compra', () => withPerson(M.desk('OC'), 'admin', 0, Math.PI)],
      ['Envío de la orden de compra', () => { const d = M.doc('Orden de compra'); d.rotation.x = -0.3; d.position.y = 0.9; d.scale.setScalar(1.6); const g = new THREE.Group(); g.add(d); return g; }],
      ['Recepción de productos', () => { const t = M.palletLoad(6); return t; }],
      ['Pago', () => withPerson(M.coins(8), 'proveedor', 0.7)],
    ];
    c.o.st = defs.map(([t, f], i) => { const a = -Math.PI / 2 + (i / defs.length) * Math.PI * 2; const x = Math.cos(a) * 6.2, z = Math.sin(a) * 6.2; const s = station(c, f(), x, z, `${i + 1}. ${t}`, { r: 1.2 }); s.obj.visible = false; s.tag.element.style.opacity = 0; s.a = a; return s; });
    c.o.token = c.add(dataDoc(COLORS.orange), 0, 0.6, -6.2); c.hide(c.o.token);
  },
  steps: [
    'La necesidad aparece en un servicio o en el depósito: falta un insumo o se va a necesitar.',
    'Farmacia genera la solicitud de pedido y se aprueba.',
    'Se pide cotización a distintos proveedores para comparar precio, calidad y plazos.',
    'Con la cotización elegida se genera la orden de compra.',
    'La orden de compra se envía al proveedor adjudicado.',
    'El proveedor entrega: se reciben los productos y se controlan contra la orden de compra.',
    'Cumplida la entrega, se paga al proveedor. El ciclo vuelve a empezar con la próxima necesidad.',
  ].map((text, i) => ({
    title: ['Necesidad de compra', 'Solicitud de pedido (SOLPED)', 'Proceso de cotización', 'Orden de compra', 'Envío de la orden de compra', 'Recepción de productos', 'Pago'][i], text,
    run: async c => {
      const s = c.o.st[i]; s.tag.element.style.opacity = 1; await c.pop(s.obj, 0.45);
      const t = c.o.token; if (!t.visible) { await c.pop(t, 0.3, 0.9); }
      const a0 = i === 0 ? s.a : c.o.st[i - 1].a; const a1 = s.a;
      await c.tween(1.0, e => { const a = a0 + (a1 - a0) * e; t.position.set(Math.cos(a) * 6.2, 0.9 + Math.sin(e * Math.PI) * 0.8, Math.sin(a) * 6.2); t.rotation.y += 0.05; });
    },
  })),
};
ch2.steps[2].run = (orig => async c => { await orig(c); const g = c.o.st[2].obj; for (const p of g.children) c.tag(p, '$', 'money', { y: 2.1 }); })(ch2.steps[2].run);

// ---------------------------------------------------------------- 3. Aprovisionamiento y compras
const ch3 = boardChapter({
  title: 'Aprovisionamiento, compras y logística', slides: '6 a 10',
  summary: 'Las definiciones de la clase y los factores que deciden cuándo y cuánto pedir.',
  items: [
    { title: 'Aprovisionamiento', text: 'Adquirir y poner a disposición del hospital los medicamentos necesarios para la actividad diaria, garantizando las cantidades requeridas en tiempo, calidad y precio.', icon: () => M.palletLoad(6) },
    { title: 'Compras', text: 'Proceso de adquisición de medicamentos y productos médicos en la cantidad necesaria, con la calidad adecuada y al precio conveniente, puestos a disposición en el lugar y momento requeridos.', icon: () => M.coins(8), kind: 'money' },
    { title: 'Logística de aprovisionamiento', text: 'Se ocupa de la adquisición y el almacenamiento desde los proveedores hasta el hospital, integrada a la estrategia global del hospital.', icon: () => { const t = M.truck({ label: '' }); t.scale.setScalar(0.38); return t; } },
    { title: 'Cómo debe diseñarse', text: 'Flexible y dinámica, sincronizada con los sistemas de producción, control y reducción de costos, y con herramientas analíticas y de control para lograr los objetivos.', icon: () => M.desk('Análisis') },
    { title: '¿Cuándo? ¿Cuánto?', text: 'Lo deciden seis factores: la importancia terapéutica del medicamento, la frecuencia de uso, el volumen físico que ocupa, el precio unitario, la estimación del consumo y el costo de gestionar el pedido.', icon: () => { const g = new THREE.Group(); const cl = M.clockIcon(); cl.position.set(-0.5, 1.1, 0); const cal = M.calendarIcon('?'); cal.position.set(0.5, 1.1, 0); g.add(cl, cal); return g; } },
  ],
});

// ---------------------------------------------------------------- 4. Modelos de aprovisionamiento
const ch4 = {
  title: 'Períodos fijos o punto de pedido', slides: '11 a 17',
  summary: 'Los dos modelos que determinan la gestión del aprovisionamiento y los datos necesarios para calcular cuánto pedir.',
  view: [[2, 6, 15.5], [1.5, 3, 0]],
  setup(c) { c.o.p = new StockPanel(c, { max: 20, days: 60, x: -8, w: 13, z: -1 }); c.o.p.setBoxes(20); },
  steps: [
    { title: 'Dos modelos', text: 'La gestión del aprovisionamiento se organiza por períodos fijos (se pide según un calendario) o por punto de pedido (se pide cuando el stock baja hasta cierto nivel).', run: async c => { c.metric('m', 'Modelo', 'Períodos fijos'); await c.wait(0.3); } },
    { title: 'Períodos fijos, cantidades iguales', text: 'Se pide con un calendario fijo, por ejemplo cada 15 días, siempre la misma cantidad Q. El stock medio es Q dividido 2.',
      run: async c => {
        const sim = simulatePeriodic({ start: 15, days: 60, period: 15, demand: () => 1, qty: 15 });
        [15, 30, 45].forEach(d => c.o.p.flag(d, 16, 'Pedido fijo', 'in'));
        await c.o.p.draw(sim.series, { dur: 5, color: COLORS.green }); c.metric('sm', 'Stock medio', 'Q / 2 = 7,5 cajas');
      } },
    { title: 'Períodos fijos, cantidades variables', text: 'Mismo calendario, pero en cada fecha se pide lo que falta para llegar a un objetivo. El stock medio se calcula como la suma de (a + b) dividido 2n.',
      run: async c => {
        c.o.p.clearPlot(); c.clearTags('.tag--in');
        const dem = d => (d % 7 === 0 ? 2 : 1);
        const sim = simulatePeriodic({ start: 18, days: 60, period: 15, demand: dem, target: 19 });
        sim.orders.forEach(o => c.o.p.flag(o.day, 19, `Pide ${o.qty}`, 'in'));
        await c.o.p.draw(sim.series, { dur: 5, color: COLORS.green }); c.metric('sm', 'Stock medio', 'Σ(a + b) / 2n');
      } },
    { title: 'Pico de demanda con períodos fijos', text: 'Si llega un pico entre dos fechas de pedido, el stock se agota antes de la próxima fecha: el riesgo de quiebre es mayor en este modelo.',
      run: async c => {
        c.o.p.clearPlot(); c.clearTags('.tag--in');
        const dem = d => (d > 18 && d < 28 ? 2.5 : 1);
        const sim = simulatePeriodic({ start: 18, days: 45, period: 15, demand: dem, target: 19 });
        await c.o.p.draw(sim.series, { dur: 4.5, color: COLORS.red });
        if (sim.stockout) c.o.p.flag(sim.stockout, 0, 'Quiebre de stock', 'bad');
      } },
    { title: 'Punto de pedido', text: 'Se pide cuando las existencias llegan al stock de alerta. P.p. = stock de seguridad + consumo previsto durante la entrega. Con el mismo pico, el pedido sale antes y no hay quiebre.',
      run: async c => {
        c.o.p.clearPlot(); c.clearTags('.tag--bad');
        c.metric('m', 'Modelo', 'Punto de pedido');
        c.o.p.level('pp', 9, 'Punto de pedido', COLORS.orange); c.o.p.level('ss', 4, 'Stock de seguridad', COLORS.red);
        const dem = d => (d > 18 && d < 28 ? 2 : 1);
        const sim = simulateReorder({ start: 18, days: 45, demand: dem, pp: 9, lead: 3, q: 14 });
        sim.orders.forEach(o => c.o.p.flag(o.day, o.at, 'Pedido', 'warn'));
        await c.o.p.draw(sim.series, { dur: 4.5, color: COLORS.ink });
      } },
    { title: '¿Cuánto pedir?', text: 'Para calcular la cantidad óptima de pedido hay que conocer: el consumo o la estimación de las necesidades anuales, el precio unitario, el costo de financiar el inventario inmovilizado y el costo de gestionar el pedido.',
      cam: [[9, 5, 8], [7, 1.6, -0.6]],
      run: async c => { ['Consumo anual estimado', 'Precio unitario', 'Costo de financiar el inventario', 'Costo de gestión del pedido'].forEach((t, i) => c.tag(c.o.p.rack, t, 'money', { y: 3.3 - i * 0.42, x: -2.4 })); await c.wait(0.5); } },
  ],
};

// ---------------------------------------------------------------- 5. Objetivos y proceso de compras
const ch5 = {
  title: 'Objetivos y proceso de compras', slides: '18 a 20',
  summary: 'Qué persiguen la compra y la logística del aprovisionamiento, cómo entra un producto nuevo al catálogo y las actividades del proceso de compras.',
  view: [[0, 13, 18], [0, 0, 0]],
  setup(c) {
    platform(c, 14);
    const steps = ['Necesidades', 'Catálogo de artículos', 'Especificaciones técnicas y de calidad', 'Búsqueda en el mercado: documentación y muestras', 'Verificación y pruebas', 'Catálogo de homologados y no homologados', 'Negociación y contratación'];
    const objs = [() => M.bin({ label: '?' }), () => M.bookIcon(COLORS.rack, 'Catálogo'), () => M.doc('Especificaciones'), () => { const g = new THREE.Group(); const p = M.person('proveedor'); g.add(p); const b = smallBox(); b.position.set(0.7, 0, 0.3); g.add(b); return g; }, () => { const g = new THREE.Group(); g.add(M.person('farmaceutico')); const m = M.magnifier(); m.position.set(0.5, 1.3, 0.4); g.add(m); return g; }, () => M.bookIcon(COLORS.green, 'Homologados'), () => { const g = new THREE.Group(); const a = M.person('admin'); a.position.x = -0.45; a.rotation.y = Math.PI / 2; const b = M.person('proveedor'); b.position.x = 0.45; b.rotation.y = -Math.PI / 2; g.add(a, b); return g; }];
    c.o.st = steps.map((t, i) => { const x = -10.5 + i * 3.5; const o = objs[i](); if (o.name === 'documento') { o.scale.setScalar(2); o.position.y = 0.3; } const s = station(c, o, x, 2, `${i + 1}. ${t}`, { r: 1.2, labelY: 2.6 }); s.obj.visible = false; s.tag.element.style.opacity = 0; return s; });
    c.o.links = [];
    for (let i = 0; i < 6; i++) { const l = c.link([-10.5 + i * 3.5 + 1.2, 0.4, 2], [-10.5 + (i + 1) * 3.5 - 1.2, 0.4, 2], { color: COLORS.ink, r: 0.06 }); l.group.visible = false; c.o.links.push(l); }
  },
  steps: [
    { title: 'Dos objetivos que se suman', text: 'Compra: las actividades para adquirir o contratar los bienes y servicios necesarios para prestar asistencia. Logística del aprovisionamiento: mantener un flujo eficiente de productos desde el origen hasta el punto de consumo, para satisfacer las necesidades de los pacientes.',
      run: async c => { c.tag([-4, 1.5, -5], 'Compra', 'money', { y: 0, big: true }); c.tag([0, 1.5, -5], '+', 'info', { y: 0, big: true }); c.tag([4.5, 1.5, -5], 'Logística del aprovisionamiento', 'in', { y: 0, big: true }); await c.wait(0.5); } },
    { title: 'Un producto nuevo entra al catálogo', text: 'Se parte de las necesidades y del catálogo de artículos, se definen especificaciones técnicas y de calidad, se busca en el mercado pidiendo documentación técnica y muestras, se verifica, y el producto queda homologado o no antes de negociar y contratar.',
      cam: [[0, 9, 16], [0, 0, 2]],
      run: async c => {
        const box = c.add(smallBox('#9fc9b5'), -10.5, 0.4, 3.4); c.pop(box, 0.3);
        for (let i = 0; i < c.o.st.length; i++) {
          const s = c.o.st[i]; s.tag.element.style.opacity = 1; await c.pop(s.obj, 0.3, s.obj.name === 'documento' ? 2 : 1);
          if (i > 0) c.o.links[i - 1].group.visible = true;
          await c.to(box, { x: s.x }, 0.5);
          if (i === 5) c.tag(box, 'Homologado', 'ok', { y: 0.8 });
        }
      } },
    { title: 'Las actividades del proceso de compras', text: 'Requisición de compra, análisis de mercado, identificación de proveedores, cotizaciones o licitaciones, negociación con proveedores, orden de compra o contrato, entrega del bien, pago al proveedor y administración de la relación con el proveedor.',
      cam: [[0, 15, 9], [0, 0, -5]],
      run: async c => {
        c.clearTags();
        const acts = ['Requisición', 'Análisis de mercado', 'Identificación de proveedores', 'Cotizaciones o licitaciones', 'Negociación', 'Orden de compra o contrato', 'Entrega', 'Pago', 'Relación con el proveedor'];
        for (let i = 0; i < acts.length; i++) { const x = -9 + (i % 5) * 4.4, z = i < 5 ? -8.5 : -5.5; const ch = c.add(M.arrowMark(3.4, i < 5 ? COLORS.rack : '#3f6f9f'), x - 1.7, 0, z); c.tag([x, 0.3, z], acts[i], 'node', { y: 0 }); await c.wait(0.15); }
      } },
  ],
};

// ---------------------------------------------------------------- 6. Sistemas de compras
const HOSP = [[-6, 4], [-2, 6.5], [2, 6.5], [6, 4]];
const ch6 = {
  title: 'Compras centralizadas, descentralizadas o mixtas', slides: '21 a 30',
  summary: 'Quién compra: una oficina central para todos, cada hospital por su cuenta, o una combinación. Ventajas y desventajas de cada sistema.',
  view: [[0, 17, 19], [0, 0, 1]],
  setup(c) {
    platform(c, 13);
    c.o.central = node(c, M.building({ w: 4, d: 2.6, h: 2.4, columns: true, roof: COLORS.ink }), 0, -5, 'Departamento central de compras', { r: 2.6 });
    c.o.hosp = HOSP.map(([x, z], i) => node(c, M.building({ w: 2.4, d: 1.8, h: 1.8, cross: true, roof: COLORS.green }), x, z, `Hospital ${i + 1}`, { r: 1.5, labelY: 2.6 }));
    c.o.provs = [[-10, -3], [10, -3], [-10, 2], [10, 2]].map(([x, z]) => { const p = c.add(M.person('proveedor'), x, 0, z); c.tag(p, 'Proveedor', 'info', { y: 2.1 }); return p; });
    c.o.lines = [];
  },
  steps: [
    { title: 'Compras centralizadas', text: 'Una oficina concentra todas las adquisiciones que necesitan el Ministerio u hospitales: un departamento central de compras.',
      run: async c => {
        c.o.cl = HOSP.map(([x, z]) => c.link([0, 0.5, -3.6], [x, 0.5, z - 1.2], { color: COLORS.ink, r: 0.06 }));
        await c.par(c.o.cl.map(l => c.packet(l.curve, { obj: smallBox(), dur: 1.8 })));
      } },
    { title: 'Ventajas de centralizar', text: 'Unifica los criterios de abastecimiento y facilita el control del stock, compra mayor volumen, estandariza calidades, baja costos fijos (menos personal, sin duplicar funciones), simplifica el trato con proveedores y uniforma los procedimientos.',
      run: async c => { c.tag(c.o.central.obj, 'Volumen y estandarización', 'ok', { y: 3.6 }); c.metric('v', 'Descuento por volumen', 'Alto', 'ok'); await c.pulse(c.o.central.obj, COLORS.green, 1); } },
    { title: 'Desventajas de centralizar', text: 'En urgencias o emergencias cuesta conseguir un suministro rápido, y el personal de compras está lejos de donde se usan los productos y de sus problemas puntuales.',
      run: async c => { const h = c.o.hosp[3]; c.tag(h.obj, 'Urgencia: espera', 'bad', { y: 3.2 }); await c.pulse(h.obj, COLORS.red, 2); c.metric('u', 'Respuesta en urgencias', 'Lenta', 'bad'); } },
    { title: 'Compras descentralizadas', text: 'Hay una oficina en cada hospital que compra para abastecer a sus servicios, tratando directo con los proveedores.',
      run: async c => {
        c.o.cl.forEach(l => (l.group.visible = false)); c.clearTags('.tag--ok, .tag--bad'); c.clearMetrics();
        const ls = HOSP.map(([x, z], i) => { const p = c.o.provs[[2, 0, 1, 3][i]]; return c.link([p.position.x, 0.5, p.position.z], [x, 0.5, z], { color: COLORS.purple, r: 0.05 }); });
        c.o.dl = ls; await c.par(ls.map(l => c.packet(l.curve, { obj: smallBox(), dur: 1.4 })));
      } },
    { title: 'Ventajas y desventajas de descentralizar', text: 'A favor: relación directa con los servicios y con los proveedores, más control sobre problemas administrativos y técnicos, mejores oportunidades, reacción más rápida en urgencias y personal más especializado. En contra: no se logran buenos descuentos por volumen y suben los costos fijos y el personal.',
      run: async c => { c.metric('u', 'Respuesta en urgencias', 'Rápida', 'ok'); c.metric('v', 'Descuento por volumen', 'Bajo', 'bad'); c.metric('p', 'Personal y costos fijos', 'Más', 'bad'); await c.wait(0.6); } },
    { title: 'Combinación de ambas', text: 'Un departamento central compra los insumos comunes a todos los hospitales, y cada oficina trata directo con proveedores para los productos complementarios.',
      run: async c => { c.o.cl.forEach(l => (l.group.visible = true)); c.clearMetrics(); c.tag(c.o.central.obj, 'Insumos comunes', 'ok', { y: 3.6 }); c.tag(c.o.hosp[1].obj, 'Complementarios', 'info', { y: 3.2 }); await c.par(c.o.cl.map(l => c.packet(l.curve, { obj: smallBox(), dur: 1.4 }))); } },
    { title: 'Tres formas de red', text: 'La diapositiva 30 compara una red centralizada (todo pasa por un centro), descentralizada (varios centros) y distribuida (muchos nodos conectados entre sí).',
      cam: [[0, 12, 22], [0, 2, -2]],
      run: async c => {
        const mk = (x, kind) => { const pts = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; pts.push([x + Math.cos(a) * 1.5, 4 + Math.sin(a) * 1.5, -8]); } pts.forEach(p => c.add(M.mesh(M.G.sph(0.12), M.mat(COLORS.ink)), ...p));
          if (kind === 0) pts.forEach(p => c.link([x, 4, -8], p, { arrow: false, r: 0.02 }));
          if (kind === 1) { const hubs = [[x - 0.6, 4.3, -8], [x + 0.6, 3.7, -8]]; hubs.forEach(hb => c.add(M.mesh(M.G.sph(0.16), M.mat(COLORS.orange)), ...hb)); pts.forEach((p, i) => c.link(hubs[i % 2], p, { arrow: false, r: 0.02 })); c.link(hubs[0], hubs[1], { arrow: false, r: 0.02 }); }
          if (kind === 2) pts.forEach((p, i) => { c.link(p, pts[(i + 1) % 10], { arrow: false, r: 0.02 }); c.link(p, pts[(i + 3) % 10], { arrow: false, r: 0.02 }); });
          c.tag([x, 1.9, -8], ['Centralizada', 'Descentralizada', 'Distribuida'][kind], 'axis', { y: 0 }); };
        mk(-5, 0); mk(0, 1); mk(5, 2); await c.wait(0.5);
      } },
  ],
};

// ---------------------------------------------------------------- 7. Metodología y documentos
const ch7 = {
  title: 'Metodología de compras y documentos', slides: '31 a 36',
  summary: 'Las formas de adquirir (compra directa, urgente, licitación privada y pública) y los dos documentos que tienen que coincidir: orden de compra y remito.',
  view: [[0, 12, 17], [0, 0, 0]],
  setup(c) {
    platform(c, 12);
    c.o.hosp = node(c, withPerson(M.desk('Orden de compra'), 'admin', 0, Math.PI), -6, 0, 'Hospital o Ministerio', { r: 1.6 });
    c.o.prov = node(c, M.building({ w: 2.6, d: 1.8, h: 1.8, roof: COLORS.purple }), 6, -1, 'Proveedor', { r: 1.8 });
    c.o.check = node(c, withPerson(M.pallet(), 'tecnico', 1.0, -Math.PI / 2), 0, 5, 'Recepción en el depósito', { r: 1.7 });
  },
  steps: [
    { title: 'Depende de la legislación', text: 'La metodología de compras depende de la legislación de cada país, provincia o ciudad y de cada institución. En general hay cuatro posibilidades.', run: async c => { await c.wait(0.3); } },
    { title: 'Las cuatro formas', text: 'Compra directa: la institución compra a un proveedor particular, con un monto fijo. Compra urgente. Licitación privada: la hace la institución con aprobación de la autoridad sanitaria, se publica en portales y se presentan varios proveedores. Licitación pública: la hace el Ministerio de Salud o su equivalente; son compras centralizadas.',
      cam: [[0, 10, 12], [0, 1, -3]],
      run: async c => { [['Compra directa', 'monto fijo'], ['Compra urgente', ''], ['Licitación privada', 'institución + aprobación del Ministerio'], ['Licitación pública', 'Ministerio: compra centralizada']].forEach(([t, s], i) => c.tag([-6 + i * 4, 1.4, -6], t, 'node', { y: 0, sub: s || undefined })); await c.wait(0.5); } },
    { title: 'La orden de compra', text: 'La emite el hospital o el Ministerio de Salud. Detalla los medicamentos o productos médicos pedidos, identifica al proveedor, el nombre del medicamento, la presentación y las condiciones de entrega: inmediata o según necesidad.',
      cam: [[0, 9, 13], [0, 1, 0]],
      run: async c => { const oc = M.doc('Orden de compra'); oc.scale.setScalar(1.8); c.o.oc = oc; const l = c.link([-5.4, 1.5, 0], [5, 1.5, -1], { arc: 1.5, dashed: true, color: COLORS.cold, r: 0.04 }); await c.packet(l.curve, { obj: oc, dur: 2.2, keep: true }); c.tag(oc, 'Emite: hospital o Ministerio', 'cold', { y: 1.4 }); } },
    { title: 'El remito', text: 'Lo elabora el proveedor y detalla los productos entregados. Viaja con la mercadería.',
      run: async c => { const r = M.doc('Remito', { color: COLORS.purple }); r.scale.setScalar(1.8); c.o.rem = r; const l = c.link([6, 1.5, 0], [1.2, 1.5, 5], { arc: 1.2, color: COLORS.purple, r: 0.04 }); const pal = M.palletLoad(6); await c.par(c.packet(l.curve, { obj: r, dur: 2, keep: true }), c.packet(l.curve, { obj: pal, dur: 2.2, keep: true, lift: -1.5 })); c.tag(r, 'Emite: proveedor', 'info', { y: 1.4 }); } },
    { title: 'Tienen que coincidir', text: 'En la recepción se compara el remito con la orden de compra. Cualquier diferencia tiene que estar fundamentada y justificada.',
      cam: [[0, 6, 11], [0, 1.4, 3]],
      run: async c => { const oc = c.o.oc; await c.par(c.to(oc, { x: -1.0, y: 1.4, z: 4, rx: 0, ry: 0 }, 1), c.to(c.o.rem, { x: 1.2, y: 1.4, z: 5 }, 1)); const ok = M.checkIcon(); c.add(ok, 0, 2.8, 4.5); await c.pop(ok, 0.4); } },
  ],
};

// ---------------------------------------------------------------- 8. Gestión de proveedores
const ch8 = {
  title: 'Gestión de proveedores', slides: '37 a 44',
  summary: 'Elegir proveedores, negociar, armar un listado de seleccionados y evaluarlos al menos una vez al año con un índice de calidad.',
  view: [[0, 13, 18], [0, 0, 0]],
  setup(c) {
    platform(c, 13);
    c.o.mkt = c.add(M.floorZone(5, 5, COLORS.purple, 'Mercado de proveedores'), -8, 0, 0);
    c.o.pool = Array.from({ length: 7 }, (_, i) => c.add(M.person('proveedor'), -9.6 + (i % 4) * 1.0, 0, -1.4 + Math.floor(i / 4) * 1.6, Math.PI / 2));
    c.o.gate = node(c, withPerson(M.desk('Evaluación'), 'farmaceutico', 0, Math.PI), -1.5, 0, 'Evaluación y selección', { r: 1.6, ry: -Math.PI / 2 });
    c.o.panel = c.add(M.floorZone(5, 5, COLORS.green, 'Panel de proveedores'), 7, 0, -1.5);
    c.o.out = c.add(M.floorZone(3, 2.4, COLORS.red, 'Descartado'), 2.5, 0, 5.2);
  },
  steps: [
    { title: 'Qué es', text: 'Un proceso que permite seleccionar adecuadamente a los proveedores y negociar los mejores precios de los bienes y servicios que se compran.', run: async c => { await c.par(c.o.pool.map(p => c.pulse(p, COLORS.purple, 1))); } },
    { title: 'Por qué es clave', text: 'Los proveedores controlan cuánto se paga por bienes y servicios, y a veces están en una situación de poder frente al hospital.', run: async c => { c.tag(c.o.pool[0], 'Fijan el precio', 'money', { y: 2.2 }); await c.wait(0.4); } },
    { title: 'Listado de seleccionados', text: 'El hospital público tiene que tener un listado de proveedores seleccionados que puedan satisfacer sus compras, y todas las compras se hacen a proveedores de ese listado. La organización fija los criterios para entrar, por ejemplo tener habilitación del organismo o acreditaciones.',
      run: async c => {
        const ok = [0, 2, 3, 5], bad = [1, 6];
        for (const i of [...ok, ...bad]) { const p = c.o.pool[i]; await c.path(p, [[-3, 0]], 4); }
        await c.par(ok.map((i, k) => c.path(c.o.pool[i], [[0, 0], [5.6 + (k % 2) * 1.4, -2.6 + Math.floor(k / 2) * 1.6]], 4)), bad.map((i, k) => c.path(c.o.pool[i], [[0, 2], [2 + k * 1, 5.2]], 4)));
        c.tag(c.o.panel, 'Habilitación y acreditaciones', 'ok', { y: 2.6 });
      } },
    { title: 'Evaluación periódica', text: 'Farmacia evalúa a sus proveedores al menos una vez al año. Una forma sencilla es un índice de calidad: número de incidencias o no conformidades dividido el número de pedidos servidos.',
      cam: [[6, 7, 9], [6.5, 1.5, -1.5]],
      run: async c => { const g = c.add(M.gauge({ value: 0.92 }), 7, 0, -4.2); await c.pop(g, 0.5); c.metric('iq', 'Índice de calidad', '3 incidencias / 120 pedidos = 0,025', 'ok'); } },
    { title: 'El circuito completo', text: 'Mercado de proveedores, evaluación y selección inicial, seguimiento, y según el resultado, evaluación continua dentro del panel, pedido de mejoras o descarte.',
      cam: [[0, 15, 18], [0, 0, 0]], run: async c => { c.link([-5.2, 0.4, 0], [-3, 0.4, 0], { r: 0.06 }); c.link([0, 0.4, 0], [4.2, 0.4, -1.5], { r: 0.06, color: COLORS.green }); c.link([0, 0.4, 1], [2.2, 0.4, 4], { r: 0.06, color: COLORS.red }); c.link([9, 0.4, 1.2], [2.4, 0.4, 1.6], { r: 0.05, color: COLORS.cold, dashed: true, arc: 1 }); c.tag([6, 1.2, 1.8], 'Seguimiento y evaluación continua', 'cold', { y: 0 }); await c.wait(0.5); } },
  ],
};

export default {
  n: 2, color: COLORS.orange, slides: 45,
  title: 'Compras y aprovisionamiento',
  source: 'Clase 2 - Gestión de Stock.pdf',
  summary: 'La cadena logística, el ciclo de compra y pago, los modelos de aprovisionamiento, los sistemas de compra, la orden de compra y el remito, y la gestión de proveedores.',
  chapters: [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8],
  temario: [
    { t: 'Cadena logística', s: ['Proveedor, gestión de proveedores, compras, almacenaje, distribución, punto de consumo', 'Logística inversa y control presupuestario', 'Ciclo de compra y pago'] },
    { t: 'Definiciones', s: ['Aprovisionamiento, compras, logística de aprovisionamiento', 'Factores de cuándo y cuánto pedir'] },
    { t: 'Modelos', s: ['Períodos fijos (cantidades iguales o variables)', 'Punto de pedido', 'Datos para calcular cuánto pedir'] },
    { t: 'Proceso de compras', s: ['Objetivos de compra y logística', 'Incorporación al catálogo', 'Actividades del proceso de compras'] },
    { t: 'Sistemas de compras', s: ['Centralizadas, descentralizadas y mixtas', 'Ventajas y desventajas'] },
    { t: 'Metodología y documentos', s: ['Compra directa, urgente, licitación privada, licitación pública', 'Orden de compra y remito'] },
    { t: 'Gestión de proveedores', s: ['Selección y listado en el hospital público', 'Evaluación anual e índice de calidad'] },
  ],
};
