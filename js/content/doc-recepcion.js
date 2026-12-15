// Documento: Instructivo para la obtención del indicador de eficiencia en la recepción (SFAR_PA_001_IN_02)
// + casos de recepción de los exámenes.
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { depotBase, fillRack } from '../engine/kits.js';
import { smallBox } from './shared.js';
const { COLORS } = M;
const clearTags = c => c.clearTags();

const VARS = [
  ['Artículo vs OC', 4, 'El artículo recibido coincide con la orden de compra, o el remito justifica aceptarlo aunque no coincida.'],
  ['Marca vs OC', 1, 'La marca coincide con la OC, o el remito justifica aceptar otra marca.'],
  ['Cantidad vs OC', 1, 'Lo recibido es igual o menor a lo de la OC (o a la entrega parcial). Nunca puede superar el total de la OC; una cantidad mayor sólo si está justificada en el remito.'],
  ['Vencimiento de 18 meses o más', 2, 'Vence a 18 meses o más desde la recepción, o el remito justifica recibirlo igual.'],
  ['Técnico y fecha', 1, 'Está identificado quién recibió (técnico o administrativo) y la fecha.'],
  ['Marca, lote y vencimiento', 1, 'El remito tiene marca comercial, número de lote y fecha de vencimiento (los haya puesto el proveedor o quien recibió).'],
];

function sampleSize(N, z = 1.645, e = 0.1, p = 0.5) { const n0 = (z * z * p * (1 - p)) / (e * e); return Math.ceil((N * n0) / (N - 1 + n0)); }

function controlTable(c) {
  const g = new THREE.Group();
  g.add(M.mesh(M.G.box(4.4, 0.08, 1.6), M.mat('#d9cdb8'), 0, 0.9, 0));
  g.add(M.mesh(M.G.box(4.2, 0.88, 1.4), M.mat('#9aa3a5'), 0, 0.44, 0));
  const lights = VARS.map((v, i) => { const m = M.mesh(M.G.box(0.5, 0.12, 0.5), new THREE.MeshStandardMaterial({ color: '#cfd6d8' }), -1.8 + i * 0.72, 1.0, 0.45); g.add(m); return m; });
  const oc = M.doc('Orden de compra'); oc.rotation.x = -Math.PI / 2; oc.position.set(-0.9, 0.95, -0.25); oc.scale.setScalar(1.3); g.add(oc);
  const rem = M.doc('Remito', { color: COLORS.purple }); rem.rotation.x = -Math.PI / 2; rem.position.set(0.9, 0.95, -0.25); rem.scale.setScalar(1.3); g.add(rem);
  g.userData.lights = lights; return g;
}
function setLight(m, ok) { m.material.color.set(ok ? COLORS.green : COLORS.red); m.material.emissive = new THREE.Color(ok ? COLORS.green : COLORS.red); m.material.emissiveIntensity = 0.5; }

// ---------------------------------------------------------------- capítulo 1: el indicador
const ch1 = {
  title: 'Cómo se obtiene el indicador de recepción', slides: 'instructivo completo (3 páginas)',
  summary: 'Muestra mensual de remitos, seis controles con distinto peso, una fórmula ponderada y una meta de más del 90 %.',
  view: [[2, 9, 12], [-4, 0.8, 0]],
  setup(c) {
    depotBase(c, { racks: true }); fillRack(c, c.o.racks[0], 12); fillRack(c, c.o.racks[1], 8);
    c.o.truck = c.add(M.truck({ label: 'Proveedor' }), -13.2, 0, 0, -Math.PI / 2);
    c.o.table = c.add(controlTable(c), -5.5, 0, 0, Math.PI / 2);
    c.o.tec = c.add(M.person('tecnico'), -4.3, 0, 0, -Math.PI / 2);
    c.o.pal = c.add(M.palletLoad(8), -8.8, 0, 0);
  },
  steps: [
    { title: 'Propósito y alcance', text: 'Medir la eficiencia con la que se reciben las mercaderías y se registran los datos más relevantes, según el procedimiento de recepción (SFAR_PA_001). Alcanza a todos los movimientos de recepción del Servicio de Farmacia. Si una variable no corresponde controlarla, se la cuenta como positiva.', run: async c => { await c.pulse(c.o.zCheck, COLORS.ink, 1); } },
    ...VARS.map(([t, w, d], i) => ({
      title: `Control ${i + 1}: ${t}`, text: `${d} Se anota 1 si cumple y 0 si no. Peso en la fórmula: ${w}.`,
      cam: [[-3, 3.2, 3], [-5.5, 1, 0]],
      run: async c => { const l = c.o.table.userData.lights[i]; setLight(l, i !== 3); c.tag(l, `${t} (×${w})`, i !== 3 ? 'ok' : 'bad', { y: 0.35 + (i % 2) * 0.45 }); await c.pulse(l, i !== 3 ? COLORS.green : COLORS.red, 1, 0.3); },
    })),
    { title: 'La muestra del mes', text: 'A fin de mes se eligen al azar remitos hasta completar la muestra. Su tamaño depende de los ítems recibidos en el mes (con un tope de 5000), un nivel de confianza del 90 % y un margen de error de ±10 %. Con esos valores, la fórmula estadística habitual da unos 67 ítems; la planilla lo calcula sola.',
      cam: [[2, 9, 12], [-4, 0.8, 0]], run: async c => { clearTags(c); c.metric('n', 'Ítems a controlar (N = 5000)', String(sampleSize(5000)), 'info'); await c.wait(0.3); } },
    { title: 'La fórmula', text: 'Indicador = ((Artículo × 4) + (Vencimiento × 2) + Marca + Cantidad + Técnico y fecha + Marca, lote y vencimiento) ÷ (ítems controlados × 10). Los pesos distintos reflejan que no todos los controles importan lo mismo.', run: async c => { c.metric('f', 'Máximo por ítem', '4 + 2 + 1 + 1 + 1 + 1 = 10', 'info'); await c.wait(0.3); } },
    { title: 'Meta y archivo', text: 'El valor esperado es superior al 90 %. La planilla se exporta a PDF y se guarda en el servidor del hospital: Funcionamiento servicio Farmacia, Indicadores SGC, Recepción, con el nombre REC_AAMM (año y mes).', run: async c => { c.metric('m', 'Meta', 'más del 90 %', 'ok'); c.metric('a', 'Archivo', 'REC_AAMM.pdf', 'info'); await c.wait(0.3); } },
  ],
  widget(slot) {
    const n0 = sampleSize(5000);
    slot.innerHTML = `<div class="widget"><h3>Calculadora del indicador</h3>
      <label>Ítems controlados<input type="number" min="1" value="${n0}" data-k="n"></label>
      ${VARS.map(([t], i) => `<label>Total "${t}"<input type="number" min="0" value="${n0 - [1, 2, 1, 4, 0, 3][i]}" data-k="v${i}"></label>`).join('')}
      <div class="out" aria-live="polite"></div></div>`;
    const out = slot.querySelector('.out');
    const calc = () => {
      const g = k => Math.max(0, Number(slot.querySelector(`[data-k="${k}"]`).value) || 0);
      const n = Math.max(1, g('n'));
      const v = [0, 1, 2, 3, 4, 5].map(i => Math.min(n, g('v' + i)));
      const val = (v[0] * 4 + v[3] * 2 + v[1] + v[2] + v[4] + v[5]) / (n * 10);
      const pct = (val * 100).toFixed(1).replace('.', ',');
      out.className = 'out ' + (val > 0.9 ? 'ok' : 'bad');
      out.innerHTML = `<strong>${pct} %</strong>${val > 0.9 ? 'Cumple la meta (más del 90 %).' : 'No llega a la meta del 90 %: revisar qué control falla más.'}`;
    };
    slot.querySelectorAll('input').forEach(i => i.addEventListener('input', calc)); calc();
  },
};

// ---------------------------------------------------------------- capítulo 2: casos de examen
const ch2 = {
  title: 'Casos de recepción de los exámenes', slides: 'recuperatorio 2025, preguntas 3, 4 y 6',
  summary: 'Tres situaciones que aparecen en los exámenes, razonadas con los criterios de la cátedra. La decisión final siempre la toma o la avala el farmacéutico responsable.',
  view: [[2, 10, 14], [-5, 0.5, 0]],
  setup(c) {
    depotBase(c); fillRack(c, c.o.racks[0], 18); fillRack(c, c.o.racks[1], 18);
    c.o.truck = c.add(M.truck({ label: 'Norgreen SA' }), -13.2, 0, 0, -Math.PI / 2);
    c.o.tec = c.add(M.person('tecnico'), -7.5, 0, 1.5, -Math.PI / 2);
  },
  steps: [
    { title: 'Caso 1: no hay lugar', text: 'El proveedor trae un remito por 45.000 ampollas de ampicilina, pero no hay espacio en el depósito. Antes de firmar, compará el remito con la OC: cantidades y condiciones de entrega (inmediata o según necesidad). Lo recibido nunca puede superar lo que pide la OC para esa entrega. Si la OC prevé entregas según necesidad, se puede coordinar con el proveedor una entrega parcial y dejar constancia en el remito.',
      run: async c => { const p = c.add(M.palletLoad(8), -10.5, 0, -1.4); const p2 = c.add(M.palletLoad(8), -10.5, 0, 1.4); await c.par(c.pop(p, 0.4), c.pop(p2, 0.4)); c.tag(c.o.racks[1], 'Depósito lleno', 'bad', { y: 3.6 }); const oc = M.doc('Orden de compra'); oc.scale.setScalar(1.6); c.add(oc, -7.5, 1.6, 0.6); c.tag(oc, '¿Qué dice la OC?', 'warn', { y: 1.3 }); await c.pop(oc, 0.4, 1.6); } },
    { title: 'Caso 2: urgencia de fin de semana', text: 'Hay que entregar dopamina a un paciente de unidad coronaria y no hay stock, salvo 5 cajas separadas para devolver porque la marca no era la de la OC. El instructivo admite aceptar otra marca si el remito lo justifica. Para fundamentar la entrega: confirmar con el farmacéutico responsable que es el mismo medicamento y concentración, que está apto (estado, lote, vencimiento), y dejar todo documentado e informado al proveedor.',
      cam: [[8, 6, 10], [6, 1, 2]], run: async c => { clearTags(c); const cg = c.o.cage; const boxes = [0, 1, 2, 3, 4].map(i => c.add(smallBox('#d3b07c'), 7.4 + (i % 3) * 0.55, 0, 4.2 + Math.floor(i / 3) * 0.5)); c.tag(boxes[1], 'Separadas para devolver', 'warn', { y: 1 }); const f = c.add(M.person('farmaceutico'), 5.5, 0, 2, Math.PI / 2); c.tag(f, 'Decide y avala', 'node', { y: 2.3 }); await c.pulse(boxes[1], COLORS.yellow, 2); } },
    { title: 'Caso 3: cadena de frío rota', text: 'Llega una caja de ampollas de Figastrín (neutropenia), que el fabricante indica conservar entre 2 y 8 °C, embalada en telgopor sin refrigerante. No firmes el remito sin dejar constancia: la cadena de frío está en duda, y lo que genera dudas va a la zona de no aptos hasta que se evalúe y se haga el reclamo. Si se recibe, se guarda en heladera de 2 a 8 °C, identificada y separada.',
      cam: [[-4, 5, 2], [-6.5, 1, -4.5]], run: async c => { clearTags(c); const bx = c.add(M.box({ w: 0.8, h: 0.5, d: 0.6, color: '#f4f6f6', label: ['Figastrín', '2 a 8 °C'] }), -6.5, 0, -3.4); await c.pop(bx, 0.4); c.tag(bx, 'Sin refrigerante', 'bad', { y: 1 }); const th = c.add(M.thermometer(), -5.6, 0, -3.4); await c.to(th.userData.column, { sy: 0.75 }, 0.8); c.tag(th, '14 °C', 'bad', { y: 1.5 }); c.o.fridges[0].userData.setTemp(5); } },
    { title: 'Y las características del depósito', text: 'El mismo examen pide las características físicas de un depósito. Están en la clase 4, capítulo 2: sin sol directo, menos de 30 °C, sin humedad ni filtraciones, limpieza húmeda, control de plagas, sin animales, todo sobre estantes o pallets, espacio contra la pared y sin comida.', cam: [[2, 10, 14], [-3, 0.5, 0]], run: async c => { await c.wait(0.3); } },
  ],
};

export default {
  id: 'recepcion', short: 'Recepción', color: COLORS.yellow,
  title: 'Indicador de eficiencia en la recepción',
  source: 'Gestion de Stock y Depositos - Instructivo de Obtencion del indicador de Recepcion.pdf (SFAR_PA_001_IN_02, versión 02)',
  summary: 'El instructivo de la cátedra para medir la recepción de mercaderías, con calculadora, y los casos de recepción que aparecen en los exámenes.',
  chapters: [ch1, ch2],
};
