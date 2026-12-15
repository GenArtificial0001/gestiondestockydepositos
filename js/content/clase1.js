// Clase 1: Introducción a la gestión de stock (46 diapositivas)
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { boardChapter, depotBase, fillRack, StockPanel, simulateReorder, platform, barChart } from '../engine/kits.js';
import { diagramH, legendH, smallBox, dataDoc } from './shared.js';
const { COLORS } = M;

// ---------------------------------------------------------------- 1. Qué es gestionar el stock
const ch1 = {
  title: '¿Qué es la gestión de stock?', slides: '5 a 7',
  summary: 'Gestionar, gestión de stock y el circuito del hospital: quién mueve materiales y quién mueve información.',
  view: [[1, 24, 27], [1, 0, 1]],
  setup(c) { diagramH(c); legendH(c); Object.values(c.o.n).forEach(n => { n.obj.visible = false; n.tag.element.style.opacity = 0; }); },
  steps: [
    { title: 'Gestionar', text: 'Según la RAE, gestionar es ocuparse de la administración, organización y funcionamiento de una empresa, actividad económica u organismo.',
      run: async c => { for (const k of ['prov', 'compras', 'farm', 'alm', 'uni']) { const n = c.o.n[k]; n.tag.element.style.opacity = 1; await c.pop(n.obj, 0.35); } } },
    { title: 'Gestión de stock', text: 'Es organizar, planificar y controlar todos los stocks de la organización. Ojo: la diapositiva 7 da una segunda definición (regular el flujo entre entradas y salidas), que se ve en el paso 6.',
      cam: [[2, 21, 24], [1.5, 0, 1]], run: async c => { await c.pulse(c.o.hosp, COLORS.yellow, 1); c.tag(c.o.H, 'H = hospital', 'info', { y: 3.6 }); } },
    { title: 'Flujo de materiales', text: 'Línea sólida: los medicamentos van del proveedor a la farmacia y a los almacenes, y de ahí a las unidades y servicios donde se usan.',
      run: async c => {
        const ks = ['provFarm', 'provAlm', 'farmUni', 'almUni']; ks.forEach(k => { c.o.e[k].group.visible = true; });
        await c.par(c.packet(c.o.e.provFarm.curve, { obj: smallBox(), dur: 2 }), c.packet(c.o.e.provAlm.curve, { obj: smallBox(), dur: 2 }));
        await c.par(c.packet(c.o.e.farmUni.curve, { obj: smallBox(), dur: 2 }), c.packet(c.o.e.almUni.curve, { obj: smallBox(), dur: 2 }));
      } },
    { title: 'Flujo de información', text: 'Línea punteada: los servicios piden reposición, farmacia y almacenes informan a compras, y compras hace los pedidos a proveedores.',
      run: async c => {
        Object.values(c.o.e).forEach(e => { e.group.visible = true; });
        const t = c.tag([-2, 2.6, 2.2], 'Pedidos de reposición', 'cold', { y: 0 });
        await c.packet(c.o.e.uniCompras.curve, { obj: dataDoc(), dur: 2.4 });
        await c.par(c.packet(c.o.e.farmCompras.curve, { color: COLORS.cold, dur: 1.4 }), c.packet(c.o.e.almCompras.curve, { color: COLORS.cold, dur: 1.4 }));
        await c.packet(c.o.e.comprasProv.curve, { obj: dataDoc(), dur: 2 });
        c.untag(t);
      } },
    { title: 'Cuatro niveles de actividad', text: 'El diagrama ordena las tareas en cuatro niveles: compra y pedidos a proveedores; recepción, almacenamiento y gestión de existencias; transporte y distribución; almacenamiento y actividades del usuario final.',
      cam: [[-5, 21, 25], [-2.5, 0, 0.5]],
      run: async c => {
        const rows = [[-7.6, 'Compra y pedidos a proveedores'], [-0.8, 'Recepción, almacenamiento y gestión de existencias'], [3.3, 'Transporte y distribución'], [6.6, 'Almacenamiento y actividades del usuario final']];
        for (const [z, t] of rows) { const tg = c.tag([-9.6, 0.4, z], t, 'data', { y: 0 }); tg.element.classList.add('tag--left'); await c.wait(0.45); }
      } },
    { title: 'Entradas y salidas', text: 'La gestión de stock regula el flujo entre entradas y salidas. La entrada se regula cambiando la frecuencia y el tamaño de los pedidos. Sobre la salida hay mucho menos control: la imponen los consumidores.',
      cam: [[5, 19, 22], [3, 0, 0]],
      run: async c => {
        c.tag([3.3, 1.2, -4.6], 'Entrada: frecuencia y tamaño del pedido', 'in', { y: 0 });
        await c.packet(c.o.e.provAlm.curve, { obj: smallBox(), dur: 1.6 });
        c.tag([3.3, 1.2, 3.6], 'Salida: la imponen los consumidores', 'out', { y: 0 });
        await c.par(c.packet(c.o.e.farmUni.curve, { obj: smallBox(), dur: 1.3 }), c.packet(c.o.e.almUni.curve, { obj: smallBox(), dur: 1.3 }));
      } },
  ],
};

// ---------------------------------------------------------------- 2. El inventario esconde problemas
const ch2 = {
  title: 'El inventario esconde los problemas', slides: '8',
  summary: 'La imagen del barco: el nivel de stock es el agua y los problemas de gestión son las rocas del fondo.',
  view: [[0, 9, 18], [0, 1, 0]],
  setup(c) {
    platform(c, 10, '#d8d0b8');
    const rocks = [[-4, 1.3, 'Fallas en la planeación', '#7a6a4f'], [-1.2, 1.8, 'Errores al determinar la demanda', '#8a7a5a'], [1.8, 1.5, 'Proveedores no confiables en plazos y calidad', '#7a6a4f'], [4.6, 1.2, 'Fallas en la comunicación', '#8a7a5a']];
    c.o.rocks = rocks.map(([x, s, t, col]) => { const r = c.add(M.rock(s * 0.8, col), x, s * 0.55, 0); r.userData.title = t; return r; });
    const water = new THREE.Mesh(new THREE.BoxGeometry(14, 1, 5), new THREE.MeshStandardMaterial({ color: '#3f8fc9', transparent: true, opacity: 0.55, roughness: 0.1 }));
    water.geometry.translate(0, 0.5, 0); water.scale.y = 3.4; c.add(water, 0, 0, 0); c.o.water = water;
    c.o.ship = c.add(M.ship(), -3, 3.4, 0, 0); c.o.ship.scale.setScalar(0.8);
    c.loop((dt, s) => { s.t = (s.t || 0) + dt; c.o.ship.position.y = c.o.water.scale.y + Math.sin(s.t * 1.6) * 0.06; c.o.ship.rotation.z = Math.sin(s.t * 1.2) * 0.03; });
    c.o.lvl = c.tag([7.4, 3.4, 0], 'Nivel de inventario', 'cold', { y: 0 });
  },
  steps: [
    { title: 'Mucho stock, todo parece funcionar', text: 'Con el depósito lleno, el barco navega sin tocar fondo: los faltantes no aparecen aunque haya problemas de gestión.',
      run: async c => { await c.to(c.o.ship, { x: 3 }, 3); } },
    { title: 'Bajamos el nivel de stock', text: 'Cuando el inventario baja, el agua deja ver las rocas: aparecen los problemas que el exceso de stock tapaba.',
      run: async c => { await c.par(c.to(c.o.water, { sy: 1.45 }, 2.2), c.tween(2.2, e => { c.o.lvl.parent.position.y = 3.4 - 1.95 * e; })); } },
    { title: 'Las cuatro rocas', text: 'La diapositiva nombra cuatro: fallas en la planeación, errores en la determinación de la demanda, proveedores no confiables en tiempos de entrega y calidad, y fallas en la comunicación.',
      cam: [[0, 6, 13], [0, 1.2, 0]],
      run: async c => { for (const [i, r] of c.o.rocks.entries()) { c.tag(r, r.userData.title, 'bad', { y: 1.5 + (i % 2) * 0.8 }); await c.pulse(r, COLORS.red, 1, 0.3); } } },
    { title: 'La lección', text: 'Tener más stock no resuelve estos problemas, los esconde y cuesta dinero. Gestionar bien es reducir el stock sin chocar: resolviendo las rocas.',
      cam: [[0, 8, 16], [0, 1, 0]], run: async c => { await c.to(c.o.ship, { x: -3 }, 2.5); } },
  ],
};

// ---------------------------------------------------------------- 3. Objetivos
const ch3 = boardChapter({
  title: 'Objetivos de la gestión de stock', slides: '9 a 12',
  summary: 'Qué busca la gestión de stocks, cómo se logra y cuál es el nivel óptimo.',
  intro: { title: 'Un mapa de la materia', text: 'La gestión de stocks abarca objetivos, factores, costos, técnicas, aprovisionamiento y calidad. Sobre el stock se ven su definición y sus tipos. Este capítulo arranca por los objetivos.' },
  items: [
    { title: 'Stock bajo, sin cortar el suministro', text: 'Mantener el volumen del stock al nivel más bajo compatible con el suministro regular de las necesidades del hospital.', icon: () => { const r = M.rack({ bays: 1, levels: 2, bw: 1.4, lh: 0.6 }); fillRack({ world: r }, r, 2, { per: 2 }); r.scale.setScalar(0.8); return r; } },
    { title: 'Minimizar el importe del inventario', text: 'Minimizar el importe total del inventario: el dinero quieto en el depósito no atiende pacientes.', icon: () => M.coins(8) },
    { title: 'Minimizar las roturas de stock', text: 'Evitar quedarse sin un medicamento cuando se lo necesita.', icon: () => { const g = M.bin({ label: 'Vacío' }); const w = M.warnIcon(); w.position.set(0, 0.9, 0); w.scale.setScalar(0.6); g.add(w); return g; } },
    { title: 'Usar bien los recursos', text: 'Procurar una utilización eficiente de los recursos: personal, espacio, equipos y dinero.', icon: () => M.person('tecnico') },
    { title: 'Proyectar el consumo', text: 'Proyectar cómo evoluciona el consumo para establecer un programa de compras.', icon: () => { const g = M.calendarIcon('30'); g.position.y = 0.6; const w = new THREE.Group(); w.add(g); return w; } },
    { title: '¿Cómo se logra?', text: 'Con una previsión de consumo, estudiando los plazos de entrega del proveedor, haciendo inventarios periódicos y usando un sistema informático que analice el consumo por grupo terapéutico, principio activo, especialidad medicinal, servicio y paciente.', icon: () => M.desk('Consumo por servicio') },
    { title: 'El nivel óptimo', text: 'El objetivo básico es mantener un nivel de stock óptimo: suficiente para la demanda y sin roturas, pero que siga siendo rentable almacenarlo, sin exceso inútil.', icon: () => { const g = new THREE.Group(); const b = M.mesh(M.G.box(2.2, 0.08, 0.3), M.mat(COLORS.ink), 0, 1.1, 0); g.add(b); g.add(M.mesh(M.G.cyl(0.06, 0.1, 1.1), M.mat(COLORS.grey), 0, 0.55, 0)); const l = smallBox(); l.position.set(-0.8, 1.14, 0); const r = smallBox(); r.position.set(0.8, 1.14, 0); g.add(l, r); return g; } },
  ],
});

// ---------------------------------------------------------------- 4. Factores controlables y no controlables
const ch4 = {
  title: 'Factores controlables y no controlables', slides: '13 a 15',
  summary: 'Qué depende de la gestión interna de la farmacia o el depósito y qué hay que prever aunque no se pueda controlar. Cierra con la actividad del Hospital Belgrano.',
  view: [[4, 17, 21], [-1, 0, 0]],
  setup(c) {
    depotBase(c);
    fillRack(c, c.o.racks[0], 14); fillRack(c, c.o.racks[1], 10);
    c.o.truck = c.add(M.truck(), -26, 0, 0, Math.PI / 2);
    c.o.tec = c.add(M.person('tecnico'), -4.6, 0, 4.4, Math.PI);
    c.o.nurses = [0, 1, 2].map(i => c.add(M.person('enfermera'), 12.8, 0, -2.4 + i * 1.2, -Math.PI / 2));
  },
  steps: [
    { title: 'Controlables: decisiones del pedido', text: 'Dependen directamente de la gestión interna: cuánto pedir, cuándo pedir y el costo del pedido.',
      cam: [[-4, 7, 12], [-5.6, 1, 4.5]], run: async c => { c.tag(c.o.desk, 'Cantidad a pedir', 'ok', { y: 2.6 }); await c.wait(0.3); c.tag(c.o.desk, 'Fecha de pedido', 'ok', { y: 2.15 }); await c.wait(0.3); c.tag(c.o.desk, 'Costo del pedido', 'ok', { y: 1.7 }); } },
    { title: 'Controlables: cómo se maneja el depósito', text: 'También son controlables el stock de seguridad, el sistema de rotación, la comunicación eficaz entre farmacia, depósito y servicios, y la frecuencia de los inventarios.',
      cam: [[6, 9, 12], [2, 1, -2]], run: async c => {
        c.tag(c.o.racks[1], 'Stock de seguridad', 'ok', { y: 3.6, x: -1.5 }); c.tag(c.o.racks[1], 'Sistema de rotación', 'ok', { y: 3.6, x: 1.6 });
        c.tag(c.o.nurses[1], 'Comunicación entre áreas', 'ok', { y: 2.4 }); await c.path(c.o.tec, [[-2, 1.2], [0, 1.2]], 2.2); c.tag(c.o.tec, 'Frecuencia de inventarios', 'ok', { y: 2.3 });
      } },
    { title: 'No controlables', text: 'No los controla el equipo de farmacia, pero hay que considerarlos al planificar: la demanda, el plazo de entrega del proveedor, los eventos externos, la caducidad, el espacio del almacén y la variabilidad de precios.',
      cam: [[0, 16, 22], [-4, 0, 0]], run: async c => {
        await c.to(c.o.truck, { x: -15.5 }, 2.2); c.tag(c.o.truck, 'Plazo de entrega del proveedor', 'warn', { y: 4.0 });
        c.tag(c.o.nurses[0], 'Demanda', 'warn', { y: 2.3 }); c.tag(c.o.fridges[1], 'Caducidad', 'warn', { y: 2.6 });
        c.tag([0, 3.4, -7], 'Espacio en el almacén', 'warn', { y: 0 }); c.tag([-15.5, 0.5, 6], 'Eventos externos', 'warn', { y: 0 }); c.tag(c.o.desk, 'Variabilidad de precios', 'warn', { y: 3.1 });
      } },
    { title: 'Actividad: Hospital Belgrano', text: 'El proveedor entrega tarde los antibióticos por una huelga externa. Es un evento externo que afecta el plazo de entrega: no controlable.',
      cam: [[-14, 9, 14], [-15, 1, 0]], run: async c => {
        c.clearTags();
        c.add(M.sign('Huelga', { w: 1.6, h: 0.5, bg: COLORS.orange }), -19, 0, 3.2);
        await c.to(c.o.truck, { x: -22 }, 1.4); c.tag(c.o.truck, 'No controlable', 'warn', { y: 4.0, sub: 'evento externo' });
      } },
    { title: 'Heladera fuera de rango', text: 'Los refrigerados están a temperatura inadecuada porque fallan los sensores. El mantenimiento de los equipos depende de la gestión interna: es controlable.',
      cam: [[-5, 5, 2], [-6.4, 1.3, -6]], run: async c => { c.o.fridges[0].userData.setTemp(11.6); await c.pulse(c.o.fridges[0], COLORS.red, 2); c.tag(c.o.fridges[0], 'Controlable', 'ok', { y: 2.5, sub: 'mantenimiento de equipos' }); } },
    { title: 'Brote infeccioso sin aviso', text: 'Enfermería no comunica los nuevos requerimientos por un brote. El brote (la demanda) no se controla; la comunicación entre áreas sí.',
      cam: [[10, 7, 8], [11, 1, -1]], run: async c => { await c.par(c.o.nurses.map((n, i) => c.path(n, [[9.5 - i * 0.6, -1.2 + i * 0.8]], 2))); c.tag(c.o.nurses[0], 'Demanda: no controlable', 'warn', { y: 2.4 }); c.tag(c.o.nurses[2], 'Comunicación: controlable', 'ok', { y: 2.4 }); } },
    { title: 'Sin conteo y sin capacitación', text: 'No se hizo el conteo mensual y no se capacitó al personal nuevo en la gestión digital del stock. Las dos cosas dependen de la gestión interna: son controlables.',
      cam: [[-2, 8, 12], [-2, 1, 2]], run: async c => { c.tag(c.o.tec, 'Inventario mensual: controlable', 'ok', { y: 2.6 }); c.tag(c.o.desk, 'Capacitación: controlable', 'ok', { y: 2.4 }); await c.pulse(c.o.desk, COLORS.green, 1); } },
  ],
};

// ---------------------------------------------------------------- 5. Costos
const ch5 = boardChapter({
  title: 'Costos de la gestión de stock', slides: '16 a 18',
  summary: 'Los siete grupos de costos asociados a un sistema de gestión de stock, con los ejemplos de la clase.',
  items: [
    { title: '1. Adquisición', text: 'Precio directo de compra de medicamentos o insumos, con impuestos, fletes y embalaje si aplica. Ejemplo: compra de sueros y antibióticos para unidades críticas.', icon: () => { const t = M.truck({ label: '' }); t.scale.setScalar(0.38); return t; }, kind: 'money' },
    { title: '2. Almacenamiento', text: 'Espacio físico (alquiler o mantenimiento del depósito), equipos de conservación como heladeras y estanterías especiales, consumo eléctrico, climatización y control de humedad. Ejemplo: vacunas en cadena de frío.', icon: () => { const f = M.fridge(); f.scale.setScalar(0.8); return f; }, kind: 'money' },
    { title: '3. Mantenimiento del stock', text: 'Personal asignado, sistemas y software de gestión, material de oficina, señalética, reposición de embalaje, auditorías y controles de vencimientos.', icon: () => M.person('tecnico'), kind: 'money' },
    { title: '4. Rotura o deterioro', text: 'Pérdida de insumos por mal almacenamiento, accidentes o vencimiento, o por exposición a temperaturas fuera de rango. Ejemplo: descartes por vencimiento de lotes mal rotados.', icon: () => M.brokenBox(), kind: 'bad', scale: 1.3 },
    { title: '5. Quiebre de stock', text: 'El impacto de que falte un insumo en el momento crítico: prácticas canceladas y pérdida de eficiencia. Ejemplo: se suspende una cirugía por falta de un anestésico.', icon: () => { const g = M.bin({ label: 'Sin stock' }); const x = M.crossIcon(); x.position.y = 0.9; x.scale.setScalar(0.6); g.add(x); return g; }, kind: 'bad' },
    { title: '6. Financiero', text: 'Capital inmovilizado: dinero invertido en productos que no se usan. Afecta la liquidez si hay sobrestock o mala rotación. Ejemplo: productos de alto costo sin salida.', icon: () => M.coins(10), kind: 'money' },
    { title: '7. Administrativos', text: 'Tiempo invertido en control de inventario, documentación y pedidos, coordinación entre áreas y seguimiento de la trazabilidad.', icon: () => M.desk('Pedidos'), kind: 'money' },
  ],
});

// ---------------------------------------------------------------- 6. Técnicas
const ch6 = boardChapter({
  title: 'Técnicas de gestión', slides: '19 a 22',
  summary: 'Para gestionar bien hay que controlar el flujo de entrada y salida. Las cuatro técnicas de la clase.',
  intro: { title: 'Controlar entradas y salidas', text: 'Controlar el flujo de entrada y salida, y la información que genera, permite elaborar propuestas de pedido correctas, analizar el uso de medicamentos, asignar costos a cada área o servicio y hacer informes rigurosos.' },
  items: [
    { title: 'Pedidos automatizados', text: 'Los servicios piden por el sistema informático. La farmacia no depende del pedido en papel, nadie se tiene que trasladar y bajan los errores de transcripción.', icon: () => M.desk('Pedido enviado') },
    { title: 'Controles periódicos de inventario', text: 'Contar regularmente lo que hay y compararlo con lo que dice el sistema.', icon: () => { const g = new THREE.Group(); const p = M.person('tecnico'); g.add(p); const s = M.scanner(); s.position.set(0.2, 1.0, 0.4); g.add(s); return g; } },
    { title: 'Sistemas automatizados tipo Kardex', text: 'Sistemas automatizados de clasificación, almacenaje y dispensación que acercan el producto al operador.', icon: () => { const k = M.carousel({ trays: 8, h: 2.4, w: 1.2 }); k.scale.setScalar(0.9); return k; }, spin: false, run: async (c, ob) => { await c.tween(2.5, e => ob.userData.place(e * 0.5)); } },
    { title: 'Clasificación ABC', text: 'Clasificar los insumos según cuánto pesan en el gasto para controlar más de cerca a los más importantes. Se ve en el capítulo siguiente.', icon: () => { const g = new THREE.Group(); ['A', 'B', 'C'].forEach((t, i) => { const b = M.mesh(M.G.box(0.55, 0.55, 0.55), M.mat([COLORS.red, COLORS.green, COLORS.yellow][i])); b.position.set(-0.6 + i * 0.6, 0.28 + (i === 1 ? 0.55 : 0), i === 1 ? -0.0 : 0); if (i === 1) b.position.x = 0; const p = M.textPlane(t, 0.45, 0.45, { size: 160, px: 128, bg: null, fg: '#ffffff' }); p.material.transparent = true; p.position.z = 0.28; b.add(p); g.add(b); }); g.children[1].position.set(-0.3, 0.83, 0); g.children[2].position.set(0.3, 0.28, 0); g.children[0].position.set(-0.32, 0.28, 0); return g; } },
  ],
});

// ---------------------------------------------------------------- 7. Clasificación ABC
const ch7 = {
  title: 'Clasificación ABC', slides: '23 a 26',
  summary: 'Pocos artículos concentran la mayor parte del gasto. La técnica ABC (diagrama de Pareto) los separa para vigilarlos más.',
  view: [[0, 13, 17], [0, 0.8, 0]],
  setup(c) {
    platform(c, 11);
    c.o.zones = [['A', -5, COLORS.red], ['B', 0, COLORS.green], ['C', 5, COLORS.yellow]].map(([t, x, col]) => c.add(M.floorZone(4.2, 4.2, col, `Grupo ${t}`), x, 0, 2.2));
    c.o.boxes = [];
    const groups = [...Array(3).fill('A'), ...Array(3).fill('B'), ...Array(14).fill('C')];
    groups.forEach((g, i) => { const b = smallBox(g === 'A' ? '#d99a8f' : g === 'B' ? '#a8c9b6' : COLORS.cardboard); b.userData.g = g; const a = (i / groups.length) * Math.PI * 2; c.add(b, Math.cos(a) * 2.2, 0, -3.5 + Math.sin(a) * 1.4); c.o.boxes.push(b); });
  },
  steps: [
    { title: 'Muchos artículos distintos', text: 'Es un sistema de clasificación de los artículos para hacer un seguimiento más estrecho de las existencias. No todos tienen el mismo peso en el gasto.', run: async c => { await c.par(c.o.boxes.map((b, i) => c.to(b, { ry: i * 0.6 }, 1))); } },
    { title: 'Ordenar en grupos', text: 'Grupo A: medicamentos muy importantes desde el punto de vista económico. Grupo B: moderadamente importantes. Grupo C: poco importantes.',
      run: async c => {
        const slot = { A: 0, B: 0, C: 0 }; const cx = { A: -5, B: 0, C: 5 };
        await c.par(c.o.boxes.map(b => { const k = slot[b.userData.g]++; return c.path(b, [[cx[b.userData.g] - 1.2 + (k % 4) * 0.8, 1.2 + Math.floor(k / 4) * 0.7]], 4, { face: false }); }));
      } },
    { title: 'Unidades contra gasto', text: 'El grupo A es un porcentaje pequeño de los artículos pero se lleva entre el 70 y el 80 % del gasto. B y C son la mayoría de las unidades físicas y suman muy poco gasto.',
      cam: [[0, 10, 20], [0, 2, -2]],
      run: async c => {
        c.o.bars = barChart(c, [{ v: 15, color: COLORS.red, label: '% artículos A' }, { v: 70, color: COLORS.red, label: '% gasto A' }, { v: 15, color: COLORS.green, label: '% art. B' }, { v: 15, color: COLORS.green, label: '% gasto B' }, { v: 70, color: COLORS.yellow, label: '% art. C' }, { v: 15, color: COLORS.yellow, label: '% gasto C' }], { z: -3.5, spacing: 1.7, maxH: 4.5, maxV: 70 });
        await c.o.bars.grow(1.4); c.o.bars.valueTags(d => `${d.v} %`);
      } },
    { title: 'La curva de Pareto', text: 'En la curva, el gasto acumulado sube rápido con los primeros artículos (A, hasta el 70 %), luego más lento (B, hasta el 85 %) y casi plano con el resto (C).',
      cam: [[0, 8, 16], [0, 2.4, -3]],
      run: async c => {
        const pts = [[0, 0], [15, 70], [30, 85], [100, 100]].map(([x, y]) => [-6 + x * 0.12, 0.3 + y * 0.045, -5.6]);
        const l = c.link(pts[0], pts[3], { points: pts, color: COLORS.ink, r: 0.07, arrow: false });
        l.group.scale.setScalar(1); c.tag(pts[1], 'A: 15 % de artículos, 70 % del gasto', 'bad', { y: 0.5 }); c.tag(pts[2], 'B: hasta el 85 %', 'ok', { y: 0.5 }); await c.wait(0.4);
      } },
    { title: 'Qué se hace con cada grupo', text: 'El grupo A requiere vigilancia, seguimiento y control especial porque su costo de almacenaje es muy alto: se inventaría con más frecuencia. El grupo C es lo contrario: su porcentaje casi no incide en el valor total del stock.',
      cam: [[0, 13, 20], [0, 1.2, -0.5]],
      run: async c => { c.tag(c.o.zones[0], 'Inventario más frecuente', 'bad', { y: 1.2 }); await c.pulse(c.o.zones[0], COLORS.red, 2); c.tag(c.o.zones[2], 'Poca incidencia en el valor', 'in', { y: 1.2 }); } },
  ],
};

// ---------------------------------------------------------------- 8. Stock y nivel de stock
const ch8 = {
  title: 'Stock y nivel de stock', slides: '27 a 29',
  summary: 'Stock es el conjunto de artículos que esperan ser usados. Nivel de stock es cuánto hay de un medicamento en un momento dado.',
  view: [[2, 6, 15], [1.5, 3, 0]],
  setup(c) { c.o.p = new StockPanel(c, { max: 20, days: 40, x: -8, w: 13, z: -1 }); c.o.p.setBoxes(20); },
  steps: [
    { title: 'Stock', text: 'Conjunto de artículos acumulados en espera de su utilización, más o menos próxima.', cam: [[9, 4, 6], [7.4, 1.4, -0.6]], run: async c => { await c.pulse(c.o.p.rack, COLORS.yellow, 1); } },
    { title: 'Nivel de stock', text: 'Cantidad de existencias de un medicamento almacenado en un momento dado. Acá: 20 cajas.', cam: [[2, 6.5, 17], [1.5, 3, 0]], run: async c => { c.metric('n', 'Nivel de stock', '20 cajas', 'info'); await c.wait(0.4); } },
    { title: 'Movimiento de un medicamento', text: 'Día a día el servicio consume y el nivel baja de A hacia B, en escalones.',
      run: async c => {
        const s = [[0, 20]]; let v = 20; for (let d = 1; d <= 36; d++) { if (d % 4 === 0) v -= 2; s.push([d, v]); }
        c.o.p.flag(0, 20, 'A', 'info'); await c.o.p.draw(s, { dur: 4, onProgress: ([, val]) => c.metric('n', 'Nivel de stock', `${val} cajas`) }); c.o.p.flag(36, v, 'B', 'info');
      } },
    { title: 'Con aprovisionamiento: diente de sierra', text: 'Cuando llega la reposición, el nivel sube de golpe y vuelve a bajar con el consumo. Así se forma el gráfico en diente de sierra.',
      run: async c => {
        c.o.p.clearPlot(); c.clearTags(el => el.textContent === 'A' || el.textContent === 'B');
        const s = []; let v = 18; for (let d = 0; d <= 40; d++) { if (d && d % 13 === 0) { s.push([d, v]); v = 18; c.o.p.flag(d, 18, 'Aprovisionamiento', 'in'); } s.push([d, v]); v -= 1; }
        await c.o.p.draw(s, { dur: 5, color: COLORS.green, onProgress: ([, val]) => c.metric('n', 'Nivel de stock', `${val} cajas`) });
      } },
  ],
};

// ---------------------------------------------------------------- 9. Tipos de stock: criterio funcional
const PP = 9, SS = 4, MAX = 20;
const ch9 = {
  title: 'Tipos de stock: criterio funcional', slides: '30 a 40',
  summary: 'Activo, máximo y mínimo, de seguridad, de alerta (punto de pedido), estacional y sobrante. Con las fórmulas de la clase.',
  view: [[2, 6, 15.5], [1.5, 3, 0]],
  setup(c) {
    c.o.p = new StockPanel(c, { max: MAX, days: 60, x: -8, w: 13, z: -1 }); c.o.p.setBoxes(MAX);
    c.o.truck = c.add(M.truck({ label: 'Proveedor' }), 16, 0, 7, -Math.PI / 2); c.o.truck.scale.setScalar(0.6);
  },
  steps: [
    { title: 'Criterio funcional', text: 'Según para qué sirve cada parte del stock: activo, máximo y mínimo, de seguridad, de alerta, estacional y sobrante. Lo vemos con un medicamento que se consume a razón de 1 caja por día.', run: async c => { c.metric('reg', 'Consumo', '1 caja por día'); c.metric('lead', 'Plazo de entrega', '5 días'); await c.wait(0.3); } },
    { title: 'Stock activo', text: 'Cantidad de existencias que debe tener la farmacia en el depósito para satisfacer la demanda durante un período determinado.',
      run: async c => { await c.o.p.draw([[0, 20], [11, 9]], { dur: 2.2, color: COLORS.green }); c.o.p.flag(5, 14, 'Stock activo: lo que se consume en el período', 'out'); } },
    { title: 'Stock máximo y mínimo', text: 'Máximo: límite superior que conviene almacenar para cubrir la demanda al menor costo. Mínimo: límite inferior para seguir cubriendo la demanda. Hay programas que los calculan para cada artículo según su consumo y los actualizan periódicamente.',
      run: async c => { c.o.p.level('max', MAX, 'Stock máximo', COLORS.ink); c.o.p.level('min', SS, 'Stock mínimo', COLORS.red, { sub: 'en este ejemplo = seguridad' }); await c.wait(0.6); } },
    { title: 'Stock de seguridad', text: 'Existencias adicionales para enfrentar imprevistos: cambios en la demanda o retrasos del proveedor. Se puede calcular como (consumo máximo mensual × días de seguridad) / 30, o como (plazo máximo de entrega − plazo de entrega) × demanda media.',
      run: async c => { c.metric('ss', 'Stock de seguridad', `(9 − 5) días × 1 = ${SS} cajas`, 'bad'); await c.pulse(c.o.p.lines.min.g, COLORS.red, 2); } },
    { title: 'Stock de alerta = punto de pedido', text: 'Está entre el máximo y el mínimo. Cuando las existencias llegan a ese nivel hay que hacer el pedido. P.p. = stock de seguridad + consumo medio diario × días de obtención del pedido.',
      run: async c => { c.o.p.level('pp', PP, 'Stock de alerta (punto de pedido)', COLORS.orange); c.metric('pp', 'Punto de pedido', `4 + 1 × 5 = ${PP} cajas`, 'warn'); await c.pulse(c.o.p.lines.pp.g, COLORS.orange, 2); } },
    { title: 'Ciclo de reposición', text: 'Al tocar el punto de pedido se emite el pedido. Durante los 5 días de entrega el consumo sigue; el camión llega cuando el stock está cerca del mínimo y se repone hasta el máximo.',
      run: async c => {
        c.o.p.clearPlot();
        const sim = simulateReorder({ start: 20, days: 58, daily: 1, pp: PP, lead: 5, q: 16 });
        sim.orders.forEach(o => c.o.p.flag(o.day, o.at, 'Pedido', 'warn'));
        sim.arrivals.forEach(a => c.o.p.flag(a.day, 4, 'Recepción', 'in'));
        const t = c.o.truck;
        await c.o.p.draw(sim.series, { dur: 8, color: COLORS.ink, onProgress: ([d, v]) => { c.metric('stock', 'Stock', `${v} cajas`, v <= SS ? 'bad' : v <= PP ? 'warn' : 'ok'); } });
        if (!c.instant) { await c.to(t, { x: 10 }, 1.2); await c.to(t, { x: 16 }, 0.8); }
      } },
    { title: 'Si el proveedor se atrasa', text: 'Si la entrega tarda 8 días en lugar de 5, el consumo se come casi todo el stock de seguridad, pero el medicamento no llega a faltar. Sin ese colchón habría rotura de stock.',
      run: async c => {
        c.o.p.clearPlot(); c.clearTags('.tag--warn, .tag--in');
        const s = []; let v = 20; for (let d = 0; d <= 22; d++) { s.push([d, v]); if (d === 19) v += 16; else v -= 1; }
        c.o.p.flag(11, 9, 'Pedido', 'warn'); c.o.p.flag(19, 1, 'Llega con 3 días de atraso', 'bad');
        await c.o.p.draw(s, { dur: 4, color: COLORS.red });
      } },
    { title: 'Stock estacional', text: 'Existencias adicionales para un aumento esperado del consumo por cambio de estación. Ejemplos: broncodilatadores en primavera y antivirales en el período gripal.',
      run: async c => { c.o.season = c.tag(c.o.p.rack, 'Extra para la temporada gripal', 'cold', { y: 3.4 }); await c.pulse(c.o.p.rack, COLORS.cold, 2); } },
    { title: 'Stock sobrante', text: 'Existencias con las que no se contaba al inicio. Aparecen por errores en el pedido o el transporte, devoluciones al proveedor no admitidas, devoluciones de planta (cambio de tratamiento, alta) y devoluciones de pacientes externos.',
      cam: [[8, 6, 14], [5, 1.8, 1]],
      run: async c => { const extra = [0, 1, 2].map(i => c.add(smallBox('#b8a07a'), 9.4 + i * 0.5, 0, 2.6)); for (const b of extra) await c.pop(b, 0.3); c.tag(extra[1], 'Sobrante: devoluciones y errores', 'warn', { y: 1 }); } },
  ],
};

// ---------------------------------------------------------------- 10. Criterio operativo
const ch10 = {
  title: 'Tipos de stock: criterio operativo', slides: '41 a 45',
  summary: 'Stock óptimo, stock cero (cuándo sí y cuándo no) y la diferencia entre stock físico, neto y disponible.',
  view: [[0, 10, 16], [0, 1, 0]],
  setup(c) {
    platform(c, 12);
    c.o.rack = c.add(M.rack({ bays: 2, levels: 3, bw: 1.8 }), 0, 0, -2);
    c.o.boxes = fillRack(c, c.o.rack, 2);
    c.o.queue = [0, 1, 2, 3, 4].map(i => c.add(M.person(i % 2 ? 'enfermera' : 'tecnico'), -5 + i * 0.9, 0, 3.6, Math.PI));
    c.o.queue.forEach(p => c.hide(p));
    c.o.truck = c.add(M.truck({ label: 'En camino' }), 14, 0, 6, -Math.PI / 2); c.o.truck.scale.setScalar(0.7); c.hide(c.o.truck);
  },
  steps: [
    { title: 'Stock óptimo', text: 'Cantidad de existencias compatible con la demanda habitual y con la mayor rentabilidad posible, teniendo en cuenta los costos de almacenaje.', run: async c => { await c.pulse(c.o.rack, COLORS.green, 1); } },
    { title: 'Stock cero', text: 'Estrategia para bajar al mínimo las existencias y los costos operativos: trabajar bajo demanda, comprando el medicamento sólo cuando lo necesita un paciente concreto.',
      run: async c => { const b = c.add(smallBox(), 14, 0, 2); c.pop(b, 0.3); await c.path(b, [[1, 1.2]], 6, { face: false }); c.tag(b, 'Llega justo para un paciente', 'info', { y: 1 }); } },
    { title: 'Stock cero justificado', text: 'Con control y planificación, se justifica en: baja rotación (suturas quirúrgicas especializadas), proveedor cercano y confiable con entrega diaria (guantes), insumos costosos y no urgentes (antivirales para hepatitis C) y logística interna eficiente desde un depósito central.',
      run: async c => { c.tag([-6, 2.2, -3], 'Baja rotación', 'ok', { y: 0 }); c.tag([-6, 1.6, -3], 'Proveedor con entrega diaria', 'ok', { y: 0 }); c.tag([6, 2.2, -3], 'Costoso y no urgente', 'ok', { y: 0 }); c.tag([6, 1.6, -3], 'Depósito central eficiente', 'ok', { y: 0 }); await c.wait(0.5); } },
    { title: 'Stock cero NO justificado', text: 'No corresponde con medicamentos críticos como adrenalina o atropina (riesgo de vida si hay demora), con insumos de entrega impredecible ni con productos de demanda muy variable.',
      run: async c => { const a = c.add(M.ampoule('#f6e7b0', COLORS.red), -1, 0, 4); a.scale.setScalar(4); c.pop(a, 0.4, 4); c.tag(a, 'Adrenalina: nunca en stock cero', 'bad', { y: 0.5 }); await c.wait(0.5); } },
    { title: 'Stock físico', text: 'Lo que hay realmente en el depósito y marca el inventario en un momento dado. Nunca puede ser negativo. Acá hay 2 cajas.',
      cam: [[0, 7, 10], [0, 1, -1]], run: async c => { c.clearTags(); c.metric('f', 'Stock físico', '2', 'info'); await c.par(c.o.boxes.map(b => c.pulse(b, COLORS.yellow, 1))); } },
    { title: 'Stock neto', text: 'Es el stock físico menos la demanda no satisfecha, y sí puede ser negativo. Hay 5 pedidos de servicios sin atender: neto = 2 − 5 = −3.',
      cam: [[0, 8, 13], [-1, 1, 1]], run: async c => { for (const p of c.o.queue) await c.pop(p, 0.25); c.tag(c.o.queue[2], 'Demanda no satisfecha: 5', 'bad', { y: 2.4 }); c.metric('n', 'Stock neto', '2 − 5 = −3', 'bad'); } },
    { title: 'Stock disponible', text: 'Es el stock físico más los pedidos en curso a proveedores, menos la demanda insatisfecha. Viene un camión con 10 cajas: disponible = 2 + 10 − 5 = 7.',
      cam: [[4, 9, 15], [3, 1, 1]], run: async c => { await c.pop(c.o.truck, 0.5, 0.7); await c.to(c.o.truck, { x: 9 }, 1.5); c.tag(c.o.truck, 'Pedido en curso: 10', 'in', { y: 3.4 }); c.metric('d', 'Stock disponible', '2 + 10 − 5 = 7', 'ok'); } },
  ],
};

export default {
  n: 1, color: COLORS.yellow, slides: 46,
  title: 'Introducción a la gestión de stock',
  source: 'Clase 1 - Gestión de Stock.pdf',
  summary: 'Qué es gestionar el stock, objetivos, factores, costos, técnicas, clasificación ABC y los tipos de stock con sus fórmulas.',
  chapters: [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8, ch9, ch10],
  temario: [
    { t: 'Conceptos base', s: ['Gestionar (RAE) y gestión de stock', 'Flujo de entrada (frecuencia y tamaño del pedido) y de salida (impuesto por los consumidores)', 'Diagrama del circuito hospitalario: flujo de materiales y de información'] },
    { t: 'Objetivos', s: ['Stock bajo compatible con el suministro', 'Minimizar importe y roturas', 'Uso eficiente de recursos', 'Proyección del consumo para el programa de compras', 'Nivel de stock óptimo'] },
    { t: 'Factores controlables y no controlables', s: ['Cantidad y fecha de pedido, costo del pedido, stock de seguridad, rotación, comunicación, frecuencia de inventarios', 'Demanda, plazo del proveedor, eventos externos, caducidad, espacio, precios', 'Actividad del Hospital Belgrano'] },
    { t: 'Costos', s: ['Adquisición, almacenamiento, mantenimiento, rotura o deterioro, quiebre, financiero, administrativos'] },
    { t: 'Técnicas', s: ['Control del flujo de entrada y salida', 'Pedidos automatizados', 'Inventarios periódicos', 'Sistemas tipo Kardex', 'Clasificación ABC (Pareto)'] },
    { t: 'Stock y nivel de stock', s: ['Movimiento del stock y diente de sierra'] },
    { t: 'Tipos de stock', s: ['Funcional: activo, máximo y mínimo, seguridad, alerta (punto de pedido), estacional, sobrante', 'Operativo: óptimo, cero, físico, neto, disponible', 'Fórmulas de stock de seguridad y punto de pedido'] },
  ],
};
