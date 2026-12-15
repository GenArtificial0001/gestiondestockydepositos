// Clase 4: Almacenaje (36 diapositivas)
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { depotBase, fillRack, platform, barChart } from '../engine/kits.js';
import { smallBox } from './shared.js';
const { COLORS } = M;
const clearTags = c => c.clearTags();

// ---------------------------------------------------------------- 1. Almacenamiento y depósito
const ch1 = {
  title: 'Almacenamiento y depósito', slides: '2 a 9',
  summary: 'Qué es almacenar, qué es un depósito, los principales aspectos de la actividad y para qué sirve almacenar bien.',
  view: [[8, 17, 22], [-2, 0, 0]],
  setup(c) {
    depotBase(c); fillRack(c, c.o.racks[0], 15); fillRack(c, c.o.racks[1], 9);
    c.o.truck = c.add(M.truck({ label: 'Droguería' }), -13.2, 0, 0, -Math.PI / 2);
    c.o.resp = c.add(M.person('farmaceutico'), -3.4, 0, 2.6, -Math.PI / 2);
    c.o.op = c.add(M.person('operario'), -8.5, 0, 1.2, Math.PI / 2);
    c.o.pal = c.add(M.palletLoad(8), -8.6, 0, -0.6);
  },
  steps: [
    { title: 'Dónde está el almacenaje', text: 'En la cadena logística, el almacenaje está entre las compras y la distribución: es la primera operación después de la compra.', run: async c => { c.tag(c.o.truck, 'Compras y aprovisionamiento', 'in', { y: 4 }); c.tag(c.o.racks[0], 'Almacenaje', 'node', { y: 3.6 }); c.tag(c.o.zOut, 'Distribución', 'out', { y: 0.6 }); await c.wait(0.4); } },
    { title: 'Almacenamiento', text: 'Es guardar artículos en un lugar seguro desde que se reciben hasta que se necesitan o entregan. Implica ubicarlos y custodiarlos. Conviene que haya un responsable de depósito y entrega.',
      cam: [[2, 9, 12], [-1, 1, 0]],
      run: async c => { clearTags(c); c.tag(c.o.resp, 'Responsable de depósito y entrega', 'node', { y: 2.3 }); const b = c.o.pal.userData.boxes[7]; c.carry(c.o.op, b, [0, 0.95, 0.42]); await c.path(c.o.op, [[-3, -0.8], [1.6, -1.6]], 2.4); const s = c.o.racks[1].userData.slot(1, 2, 1, 3); await c.drop(b, s.x, s.y, s.z, 0.5, c.o.racks[1]); c.tag(b, 'Ubicado y custodiado', 'ok', { y: 0.8 }); } },
    { title: 'Depósito', text: 'Lugar específico para el almacenamiento temporal de artículos en tránsito o que deben guardarse por un período corto. Puede pertenecer a una empresa de transporte, de logística o dedicada sólo al almacenamiento.', cam: [[8, 17, 22], [-2, 0, 0]], run: async c => { await c.pulse(c.o.zRack, COLORS.rack, 1); } },
    { title: 'Los aspectos principales', text: 'Control de la exactitud de las existencias, recepción cualitativa y cuantitativa, reclamos y devoluciones, seguridad contra imprevistos y robos, conservación de los materiales y reposición oportuna.',
      run: async c => { clearTags(c);
        c.tag(c.o.desk, 'Exactitud de existencias', 'data', { y: 2.4 }); c.tag(c.o.zCheck, 'Recepción cualitativa y cuantitativa', 'in', { y: 0.6 }); c.tag(c.o.cage, 'Reclamos y devoluciones', 'bad', { y: 2.4 });
        c.tag([-11, 3.4, 0], 'Seguridad contra imprevistos y robos', 'warn', { y: 0 }); c.tag(c.o.fridges[1], 'Conservación', 'cold', { y: 2.5 }); c.tag(c.o.racks[1], 'Reposición oportuna', 'ok', { y: 3.5 }); await c.wait(0.5); } },
    { title: 'Para qué sirve almacenar bien', text: 'Para encontrar y entregar los medicamentos con más rapidez, conservarlos en buen estado, facilitar el trabajo del centro de salud y evitar que se entreguen medicamentos en mal estado. Por eso todo hospital necesita un lugar destinado al almacenamiento.',
      run: async c => { const n = c.add(M.person('enfermera'), 10.5, 0, -1.2, -Math.PI / 2); await c.path(n, [[6, -1.6]], 2.5); const b = smallBox(); c.carry(n, b); await c.path(n, [[10.5, -1.2]], 2.5); } },
  ],
};

// ---------------------------------------------------------------- 2. Características físicas
const ch2 = {
  title: 'Características físicas del depósito', slides: '10 a 17',
  summary: 'Las condiciones que tiene que cumplir el lugar: sin sol directo, menos de 30 °C, seco, sin filtraciones, limpio, sin plagas ni animales, todo sobre estantes o pallets y sin comida.',
  view: [[3, 9, 14], [0, 1.5, -2]],
  setup(c) {
    platform(c, 10, '#d5dad2');
    c.add(M.wall(14, 3.2, 0.25, '#e8ebe6'), 0, 0, -4);
    c.o.win = c.add(M.window3d(2.4, 1.3), -4, 2.0, -3.85);
    c.o.rack = c.add(M.rack({ bays: 2, levels: 4, bw: 1.6, d: 0.8 }), 1.5, 0, -2.6);
    fillRack(c, c.o.rack, 14);
    c.o.floorBox = c.add(smallBox(), 4.5, 0, 1.5);
    c.o.op = c.add(M.person('operario'), -2, 0, 2, Math.PI);
  },
  steps: [
    { title: 'Sin sol directo', text: 'Proteger los medicamentos de la exposición directa al sol. Si hay ventanas, usar cortinas, vidrios pintados o forrados con papel para que el calor no les llegue.',
      cam: [[-3, 3, 4], [-4, 2, -3.8]],
      run: async c => { const s = c.add(M.sunIcon(), -6, 4.6, -6); await c.pop(s, 0.4); const cu = c.add(M.curtain(2.4, 1.3), -4, 2.0, -3.75); c.hide(cu); await c.pop(cu, 0.5); c.tag(cu, 'Cortina', 'ok', { y: 0.9 }); } },
    { title: 'Menos de 30 °C', text: 'El lugar debe tener una temperatura homogénea menor a 30 °C. Por encima, a muchos medicamentos se les puede modificar el efecto esperado.',
      cam: [[3, 9, 14], [0, 1.5, -2]], run: async c => { const t = c.add(M.thermometer(), -1.6, 0, -3.4); await c.pop(t, 0.4); await c.to(t.userData.column, { sy: 0.62 }, 1); c.tag(t, 'Menos de 30 °C', 'cold', { y: 1.5 }); } },
    { title: 'Sin humedad', text: 'El lugar no debe ser húmedo: la humedad puede alterar las características y el efecto de los medicamentos.', run: async c => { const d = c.add(M.dropIcon(), -6, 0.2, 0); await c.pop(d, 0.4); const n = c.add(M.noSign(), -6, 0.9, 0.2); await c.pop(n, 0.4); } },
    { title: 'Sin filtraciones', text: 'Que no haya filtraciones ni goteras, que las rejillas del piso estén tapadas y que las ventanas estén bien selladas.', run: async c => { const d = c.add(M.mesh(M.G.sph(0.08), M.mat(COLORS.cold)), 3.5, 3.2, -3.4); await c.to(d, { y: 0.1 }, 0.9, 'in'); c.tag(d, 'Gotera: reparar', 'bad', { y: 0.6 }); } },
    { title: 'Limpieza sin levantar polvo', text: 'Pisos y estantes se limpian con trapos húmedos, para no levantar polvo. No se usan aerosoles ni sprays para desinfectar o aromatizar.', run: async c => { await c.path(c.o.op, [[-0.5, -1.2], [3.5, -1.2]], 1.5); c.tag(c.o.op, 'Trapo húmedo, sin aerosoles', 'ok', { y: 2.2 }); } },
    { title: 'Control de plagas', text: 'Hay que combatir insectos y roedores. Nunca con aerosoles: con productos en gel y cebos bien identificados.', run: async c => { const b = c.add(M.bugIcon(), -3, 0, 1.5); await c.pop(b, 0.4); await c.path(b, [[-4.5, 0.5]], 1); c.tag(b, 'Gel y cebos identificados', 'warn', { y: 0.8 }); } },
    { title: 'Sin animales domésticos', text: 'Perros, gatos o aves son una fuente potencial de pulgas, garrapatas o piojos. No pueden estar en el depósito.', run: async c => { const n = c.add(M.noSign(), -6.5, 1.2, 2.5); await c.pop(n, 0.4); c.tag(n, 'Sin mascotas', 'bad', { y: 0.8 }); } },
    { title: 'Nunca en el piso', text: 'Los medicamentos van ordenados en estantes o pallets, nunca directamente sobre el piso.',
      cam: [[6, 4, 6], [4, 0.5, 1]], run: async c => { c.tag(c.o.floorBox, 'En el piso: no', 'bad', { y: 0.8 }); await c.pulse(c.o.floorBox, COLORS.red, 2); clearTags(c); const p = c.add(M.pallet(), 4.5, 0, 3); await c.pop(p, 0.4); await c.to(c.o.floorBox, { y: 0.15, z: 3 }, 0.8); c.tag(c.o.floorBox, 'Sobre pallet', 'ok', { y: 0.8 }); } },
    { title: 'Espacio contra la pared', text: 'Hay que dejar un espacio entre la última caja y la pared posterior del estante para asegurar la ventilación.',
      cam: [[4, 4, 0], [1.5, 1.2, -3.4]], run: async c => { const l = c.link([1.5, 1.4, -3.85], [1.5, 1.4, -3.05], { r: 0.03, color: COLORS.green }); c.tag([1.5, 1.4, -3.4], 'Ventilación', 'ok', { y: 0.5 }); await c.wait(0.5); } },
    { title: 'Prohibido comer', text: 'No se puede comer dentro del depósito: los restos atraen cucarachas, hormigas y roedores.', cam: [[3, 9, 14], [0, 1.5, -2]], run: async c => { const s = c.add(M.sign('Prohibido comer', { w: 2.2, h: 0.5, post: 1.6 }), -4.2, 0, 3.4); await c.pop(s, 0.4); } },
  ],
};

// ---------------------------------------------------------------- 3. No aptos
const ch3 = {
  title: 'Zona de no aptos', slides: '18 a 20',
  summary: 'Un espacio absolutamente separado e identificado para que lo que no está en condiciones nunca se entregue por error.',
  view: [[2, 8, 13], [3, 0.8, 0]],
  setup(c) {
    platform(c, 9);
    c.o.cage = c.add(M.cage(3, 2.4, 1.9), 5.5, 0, 0); c.o.zone = c.add(M.floorZone(3.4, 2.8, COLORS.red, 'No aptos'), 5.5, 0, 0);
    c.o.sign = c.add(M.sign('NO TOCAR INSUMOS NO APTOS', { w: 3, h: 0.55, post: 1.95 }), 5.5, 0, 1.25);
    c.o.tec = c.add(M.person('tecnico'), -2.5, 0, 0.8, Math.PI / 2);
    c.o.table = c.add(M.mesh(M.G.box(3, 0.08, 1.1), M.mat('#d9cdb8')), -1, 0.85, 0); c.add(M.mesh(M.G.box(2.8, 0.85, 1.0), M.mat('#9aa3a5')), -1, 0.42, 0);
    const kinds = [['Vencido', '#c9a46b'], ['Cambió color u olor', '#b48a5a'], ['Envase dañado', '#a07a4a'], ['En duda', '#c9a46b'], ['Apto', '#c9a46b']];
    c.o.items = kinds.map(([t, col], i) => { const b = smallBox(col); c.add(b, -2.2 + i * 0.6, 0.89, 0); b.userData.t = t; return b; });
  },
  steps: [
    { title: 'Un espacio absolutamente separado', text: 'El depósito debe tener un lugar separado (puede ser una caja bien identificada) para lo que no está apto para el uso, con carteles que digan NO TOCAR INSUMOS NO APTOS. Así se evita entregarlos por error a los pacientes.', run: async c => { await c.pulse(c.o.sign, COLORS.red, 2); } },
    { title: '¿Qué se guarda ahí?', text: 'Insumos vencidos, que cambiaron de color u olor o cualquier característica habitual, cuyo envase llegó en malas condiciones, o que hacen dudar al responsable sobre su estado.',
      run: async c => { for (const b of c.o.items.slice(0, 4)) { c.tag(b, b.userData.t, 'bad', { y: 0.75 }); await c.wait(0.25); } c.tag(c.o.items[4], 'Apto', 'ok', { y: 0.75 }); } },
    { title: 'Separar', text: 'El técnico los retira y los lleva a la zona de no aptos, fuera del circuito de entrega.',
      cam: [[3, 6, 9], [3, 0.8, 0]],
      run: async c => { clearTags(c); for (let i = 0; i < 4; i++) { const b = c.o.items[i]; await c.to(b, { x: 4.6 + (i % 2) * 0.8, y: 0.05, z: -0.4 + Math.floor(i / 2) * 0.7 }, 0.6); } c.tag(c.o.cage, 'Fuera del circuito de entrega', 'bad', { y: 2.4 }); } },
  ],
};

// ---------------------------------------------------------------- 4. Temperatura, humedad, cadena de frío
const RANGES = [['Congelador', '−20 a 0 °C', '#2e86c1'], ['Heladera', '2 a 8 °C', '#5fa8d9'], ['Lugar fresco', '8 a 15 °C', '#8cc0de'], ['Ambiente controlado', '15 a 30 °C', '#e0b84a'], ['Sin indicación', 'máximo 30 °C', '#d99a5a']];
const ch4 = {
  title: 'Temperatura, humedad y cadena de frío', slides: '21 a 25',
  summary: 'Los rangos de temperatura que indica el fabricante, el registro diario y la cadena de frío.',
  view: [[0, 10, 15], [0, 1, 0]],
  setup(c) {
    platform(c, 10);
    c.o.zones = RANGES.map(([t, r, col], i) => { const z = c.add(M.floorZone(2.6, 4, col, t, { fill: 0.3 }), -6 + i * 3, 0, 0); z.visible = false; return z; });
    c.o.fridge = c.add(M.fridge(), -3, 0, -3.6); c.hide(c.o.fridge);
  },
  steps: [
    { title: 'Controlar siempre', text: 'Temperatura y humedad se controlan de forma permanente, para que los medicamentos se conserven en las condiciones que indica el fabricante y mantengan su estabilidad y calidad.', run: async c => { await c.wait(0.4); } },
    { title: 'Los rangos', text: 'Temperatura ambiente controlada: 15 a 30 °C. Refrigerador: 2 a 8 °C. Congelador: −20 a 0 °C. Lugar fresco: 8 a 15 °C (si hace mucho calor, puede ir a la heladera ajustando el termostato). Sin indicación: hasta un máximo de 30 °C.',
      run: async c => { for (let i = 0; i < c.o.zones.length; i++) { const z = c.o.zones[i]; z.visible = true; c.tag([-6 + i * 3, 0.2, 2.6], RANGES[i][1], 'cold', { y: 0 }); await c.wait(0.25); } } },
    { title: 'Ejemplo de examen: insulina', text: 'La insulina glargina 100 UI/ml es termolábil: no se guarda a temperatura ambiente sino en heladera, dentro del rango de 2 a 8 °C.',
      cam: [[-2, 5, 6], [-3, 1.2, -3]],
      run: async c => { await c.pop(c.o.fridge, 0.5); const v = M.vial('#ffffff', COLORS.purple); v.scale.setScalar(1.3); const p = c.o.fridge.userData.inside(2, 1); c.o.fridge.add(v); v.position.copy(p); c.tag(v, 'Insulina: 2 a 8 °C', 'cold', { y: 0.7 }); c.o.fridge.userData.setTemp(5.0); await c.pulse(c.o.zones[1], COLORS.cold, 2); } },
    { title: 'Registro de temperatura', text: 'Se registra la temperatura en una planilla de control (por ejemplo, de la red de frío, con la temperatura y la humedad ambiente), con fecha, hora y responsable.',
      cam: [[2, 5, 7], [1, 1.2, -3]],
      run: async c => { const d = M.doc('Registro de temperatura', { color: COLORS.cold }); d.scale.setScalar(2.4); c.add(d, 1, 0.3, -3.2); await c.pop(d, 0.5, 2.4); const t = c.add(M.person('tecnico'), 2.4, 0, -2, -Math.PI / 2); c.tag(t, 'Anota día, hora y valor', 'data', { y: 2.2 }); } },
    { title: 'Cadena de frío', text: 'El rótulo de cadena de frío indica el rango (2 a 8 °C), la fecha y hora de acondicionamiento y cuánto tiempo se conserva. Un envío sin refrigerante rompe la cadena: hay que controlarlo antes de firmar el remito.',
      cam: [[6, 5, 7], [5, 0.8, -2]],
      run: async c => { const box = M.box({ w: 0.9, h: 0.6, d: 0.7, color: '#f1f3f4', label: ['Cadena de frío', '2 a 8 °C'] }); c.add(box, 5, 0, -2); await c.pop(box, 0.4); c.add(M.snowflake(), 5, 1.4, -2).scale.setScalar(0.6); c.tag(box, 'Conservadora con refrigerante', 'cold', { y: 1.1 }); } },
  ],
};

// ---------------------------------------------------------------- 5. Vencimientos e índice de rotación
const ch5 = {
  title: 'Vencimientos e índice de rotación', slides: '26 a 29',
  summary: 'Detectar lo próximo a vencer y medir con el índice de rotación cuánto se renueva el stock.',
  view: [[2, 7, 13], [1, 1.5, 0]],
  setup(c) {
    platform(c, 9);
    c.o.rack = c.add(M.rack({ bays: 2, levels: 3, bw: 1.8 }), -3.5, 0, -1);
    const vtos = ['03/26', '11/27', '01/26', '08/27', '12/26', '02/26', '06/27', '09/26', '05/27'];
    c.o.boxes = fillRack(c, c.o.rack, 9, { box: k => ({ label: ['Vto', vtos[k]] }) }); c.o.boxes.forEach((b, k) => (b.userData.vto = vtos[k]));
  },
  steps: [
    { title: 'Control de fechas de vencimiento', text: 'Cada hospital debe tener una organización para detectar los medicamentos y dispositivos médicos próximos a vencer.',
      cam: [[-2, 3, 5], [-3.5, 1, -1]], run: async c => { for (const b of c.o.boxes) if (/26$/.test(b.userData.vto)) { c.tag(b, `Vence ${b.userData.vto}`, 'warn', { y: 0.65 }); await c.pulse(b, COLORS.orange, 1, 0.2); } } },
    { title: 'Tres indicadores de calidad', text: 'La calidad de la gestión de stocks se controla con el índice de rotación, el índice de cobertura y el número de roturas de stock.', cam: [[2, 7, 13], [1, 1.5, 0]], run: async c => { clearTags(c); c.metric('a', '1', 'Índice de rotación'); c.metric('b', '2', 'Índice de cobertura'); c.metric('c', '3', 'Roturas de stock'); await c.wait(0.3); } },
    { title: 'Índice de rotación', text: 'Expresa cuánto se renuevan los medicamentos almacenados en un período. Se calcula dividiendo el importe del consumo por el importe del stock.',
      run: async c => { c.clearMetrics(); c.o.bars = barChart(c, [{ v: 4.2, label: 'Consumo $4.200.000', color: COLORS.green }, { v: 4.0, label: 'Stock $4.000.000', color: COLORS.rack }], { x: 3.5, spacing: 2.4, maxH: 4, maxV: 4.2, w: 1.4, d: 1.4 }); await c.o.bars.grow(1.3); } },
    { title: 'El ejemplo de la clase', text: 'Consumo de $4.200.000 sobre un stock de $4.000.000: índice de rotación 1,05, es decir 105 %. El stock se renovó un poco más de una vez en el período.',
      run: async c => { c.metric('ir', 'Índice de rotación', '4.200.000 / 4.000.000 = 1,05', 'ok'); const co = c.add(M.coins(10), 3.5, 0, 2); await c.pop(co, 0.4); } },
  ],
};

// ---------------------------------------------------------------- 6. FIFO, FEFO, LIFO
function flowRack(c, x) {
  const g = new THREE.Group();
  const bed = M.mesh(M.G.box(1.0, 0.08, 4.4), M.mat('#c3cacb', { metalness: 0.3 })); bed.rotation.x = 0.12; bed.position.y = 1.0; g.add(bed);
  for (const s of [-0.52, 0.52]) { const r = M.mesh(M.G.box(0.06, 0.14, 4.4), M.mat(COLORS.orange)); r.rotation.x = 0.12; r.position.set(s, 1.06, 0); g.add(r); }
  for (const z of [-2.1, 2.1]) for (const s of [-0.5, 0.5]) g.add(M.mesh(M.G.box(0.08, z < 0 ? 1.5 : 0.9, 0.08), M.mat(COLORS.rack), s, z < 0 ? 0.75 : 0.45, z));
  c.add(g, x, 0, 0); return g;
}
const slotY = z => 1.04 - Math.tan(0.12) * z;
const ch6 = {
  title: 'Rotación de inventario: FIFO, FEFO y LIFO', slides: '30 a 32',
  summary: 'Mover lo almacenado en orden, para que salga primero lo que tiene que salir antes: por fecha de ingreso o por vencimiento.',
  view: [[0, 6, 11], [0, 1, 0]],
  setup(c) {
    platform(c, 8);
    c.o.racks = [-4, 0, 4].map(x => flowRack(c, x));
    ['FIFO', 'FEFO', 'LIFO'].forEach((t, i) => c.tag([-4 + i * 4, 2.4, -2.2], t, 'node', { y: 0, big: true }));
    c.o.fifo = [['Ingresó lunes', '#d3b07c'], ['Ingresó martes', COLORS.cardboard]].map(([t, col], k) => { const b = M.box({ w: 0.7, h: 0.4, d: 0.6, color: col, label: t.split(' ') }); b.position.set(-4, slotY(1.6 - k * 0.8), 1.6 - k * 0.8); b.rotation.x = 0.12; c.world.add(b); return b; });
    c.o.fefo = [['Vence diciembre', COLORS.cardboard], ['Vence octubre', '#d3b07c']].map(([t, col], k) => { const b = M.box({ w: 0.7, h: 0.4, d: 0.6, color: col, label: t.split(' ') }); b.position.set(0, slotY(1.6 - k * 0.8), 1.6 - k * 0.8); b.rotation.x = 0.12; c.world.add(b); return b; });
    c.o.lifo = [['Lote viejo'], ['Lote nuevo']].map(([t], k) => { const b = M.box({ w: 0.7, h: 0.4, d: 0.6, color: k ? COLORS.cardboard : '#b89a6a', label: t.split(' ') }); b.position.set(4, slotY(1.6 - k * 0.8), 1.6 - k * 0.8); b.rotation.x = 0.12; c.world.add(b); return b; });
  },
  steps: [
    { title: 'Qué es rotar', text: 'Es el movimiento ordenado de los productos almacenados, asegurando que se usen primero los que deben salir antes. Busca minimizar el desperdicio por caducidad o deterioro, optimizar recursos, garantizar la seguridad del paciente y mantener la trazabilidad.', run: async c => { await c.wait(0.4); } },
    { title: 'FIFO: primero que entra, primero que sale', text: 'Se usa en el orden de ingreso. Ejemplo: llega una caja de insulina hoy y otra mañana; se usa primero la de hoy.',
      cam: [[-3, 4.5, 7.5], [-4, 1, 0.5]], run: async c => { const b = c.o.fifo[0]; c.tag(b, 'Sale primero', 'ok', { y: 0.8 }); await c.to(b, { z: 3, y: 0.7 }, 1); } },
    { title: 'FEFO: primero que vence, primero que sale', text: 'Se prioriza el lote con vencimiento más próximo, aunque haya llegado después. Ejemplo: un lote de insulina vence en octubre y otro en diciembre; se usa primero el de octubre. Es el ideal para medicamentos perecederos.',
      cam: [[1, 4.5, 7.5], [0, 1, 0.5]], run: async c => { const [dic, oct] = c.o.fefo; c.tag(oct, 'Vence antes: sale primero', 'ok', { y: 0.8 }); await c.to(dic, { x: 0.9, y: 1.1 }, 0.6); await c.to(oct, { z: 3, y: 0.7 }, 1); await c.to(dic, { x: 0, z: 1.6, y: slotY(1.6) }, 0.6); } },
    { title: 'LIFO: último que entra, primero que sale', text: 'Se usa primero lo último que entró. Poco usado en farmacia hospitalaria; puede aplicarse en casos puntuales, como usar el lote más reciente de guantes descartables.',
      cam: [[5, 4.5, 7.5], [4, 1, 0.5]], run: async c => { const n = c.o.lifo[1]; c.tag(n, 'Sale el último en entrar', 'warn', { y: 0.8 }); await c.to(n, { y: 1.8, z: -1.6 }, 0.6); await c.to(n, { z: -2.8, y: 1.4 }, 0.6); } },
  ],
};

// ---------------------------------------------------------------- 7. Cobertura y roturas
const ch7 = {
  title: 'Índice de cobertura y roturas de stock', slides: '33 a 35',
  summary: 'Cuántos días cubre el stock disponible y qué hacer cuando falta un medicamento.',
  view: [[0, 9, 15], [0, 1.2, 0]],
  setup(c) {
    platform(c, 11);
    c.o.hosp = c.add(M.building({ w: 3.2, d: 2.4, h: 2.2, cross: true, roof: COLORS.green }), 0, 0, -1);
    c.o.cal = c.add(M.calendarIcon('30'), -5, 1.4, -1); c.hide(c.o.cal);
  },
  steps: [
    { title: 'Índice de cobertura', text: 'Calcula cuántos días el stock disponible puede cubrir la demanda: el tiempo promedio que tardan las existencias en agotarse. Cobertura = stock ($) × 30 días / consumo ($).',
      run: async c => { await c.pop(c.o.cal, 0.5); c.metric('cob', 'Cobertura', '4.000.000 × 30 / 4.200.000 ≈ 28,6 días', 'ok'); } },
    { title: 'Rotura de stock', text: 'Ocurre cuando no se puede atender la demanda de un medicamento porque no hay existencias. Lo ideal es reducir este número al mínimo, porque supone costos adicionales.',
      run: async c => { const n = c.add(M.person('enfermera'), 3, 0, 2, -Math.PI / 2); const b = c.add(M.bin({ label: 'Sin stock' }), 1.6, 0, 2); c.tag(n, 'No hay', 'bad', { y: 2.2 }); await c.pulse(b, COLORS.red, 2); c.metric('r', 'Roturas de stock', '1', 'bad'); } },
    { title: 'Tres vías para resolverla', text: 'Pedir al proveedor habitual fuera del período establecido, pedir un préstamo a otro hospital, o pedir a un proveedor alternativo.',
      cam: [[0, 13, 17], [0, 0.5, 0]],
      run: async c => {
        const src = [[-9, -5, 'Proveedor habitual (fuera de término)', COLORS.green], [9, -5, 'Préstamo de otro hospital', COLORS.cold], [0, 8, 'Proveedor alternativo', COLORS.purple]];
        await c.par(src.map(([x, z, t, col]) => { const l = c.link([x, 0.5, z], [0, 0.5, -1], { color: col, r: 0.06, arc: 1.5 }); c.tag([x, 1, z], t, 'node', { y: 0 }); return c.packet(l.curve, { obj: smallBox(), dur: 2 }); }));
      } },
  ],
};

export default {
  n: 4, color: COLORS.rack, slides: 36,
  title: 'Almacenaje',
  source: 'Clase 4 - Gestion de Stock.pdf',
  summary: 'Almacenamiento y depósito, condiciones físicas, zona de no aptos, temperaturas y cadena de frío, vencimientos, rotación FIFO y FEFO, cobertura y roturas.',
  chapters: [ch1, ch2, ch3, ch4, ch5, ch6, ch7],
  temario: [
    { t: 'Almacenamiento y depósito', s: ['Definiciones', 'Aspectos principales de la actividad', 'Para qué sirve almacenar bien'] },
    { t: 'Características físicas', s: ['Sin sol directo, menos de 30 °C, sin humedad ni filtraciones', 'Limpieza húmeda, sin aerosoles, control de plagas, sin animales', 'Estantes o pallets, espacio contra la pared, no comer'] },
    { t: 'Zona de no aptos', s: ['Qué se guarda y por qué'] },
    { t: 'Temperatura y humedad', s: ['Rangos según el fabricante', 'Registro de temperatura', 'Cadena de frío'] },
    { t: 'Control de calidad de la gestión', s: ['Vencimientos', 'Índice de rotación', 'Rotación FIFO, FEFO, LIFO', 'Índice de cobertura', 'Roturas de stock y cómo resolverlas'] },
  ],
};
