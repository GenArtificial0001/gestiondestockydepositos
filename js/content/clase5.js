// Clase 5: Sistemas de información en la gestión de la farmacia hospitalaria (30 diapositivas)
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { platform, node, barChart, boardChapter } from '../engine/kits.js';
const { COLORS } = M;

function oldComputer() { const g = new THREE.Group(); g.add(M.mesh(M.G.box(1.2, 1.0, 1.0), M.mat('#d8d2c2'), 0, 1.25, 0)); g.add(M.mesh(M.G.box(0.9, 0.7, 0.05), M.mat('#2c3a2c'), 0, 1.3, 0.51)); g.add(M.mesh(M.G.box(1.4, 0.75, 0.9), M.mat('#bdb6a6'), 0, 0.375, 0)); return g; }

// ---------------------------------------------------------------- 1. Historia
const ERAS = [
  ['Siempre hubo sistemas', 'Sociales, naturales, culturales, económicos. No estaban automatizados ni sistematizados.'],
  ['1960', 'Los únicos sistemas que funcionaban en hospitales eran de facturación, adaptados de programas industriales.'],
  ['1970 a 1980', 'Sistemas para departamentos individuales (laboratorio, farmacia, terapia intensiva), centrados en lo administrativo. A veces los desarrollaba el propio hospital.'],
  ['1990 a 2000', 'Interfases que intercambian información entre sistemas: nace el Sistema de Información Hospitalaria. Aparece el software de gestión clínica.'],
  ['Internet', 'Telemedicina, teleconsulta y resultados a distancia. La farmacia se integra con los sistemas de stock y trazabilidad.'],
];
const ch1 = {
  title: 'Un poco de historia', slides: '3 a 6',
  summary: 'De los sistemas de facturación de los sesenta al sistema de información hospitalaria integrado.',
  view: [[0, 9, 17], [0, 0.8, 0]],
  setup(c) {
    platform(c, 12);
    c.add(M.mesh(M.G.box(22, 0.1, 0.4), M.mat(COLORS.ink)), 0, 0.05, 2.6);
    c.o.eras = ERAS.map(([t], i) => { const x = -9 + i * 4.5; c.add(M.mesh(M.G.cyl(0.25, 0.25, 0.2, 16), M.mat(COLORS.yellow)), x, 0.1, 2.6); const tg = c.tag([x, 0.3, 3.4], t, 'node', { y: 0 }); tg.element.style.opacity = 0.35; return { x, tg }; });
  },
  steps: ERAS.map(([t, text], i) => ({
    title: t, text,
    cam: [[-9 + i * 4.5, 5, 9], [-9 + i * 4.5, 1, 0]],
    run: async c => {
      const { x, tg } = c.o.eras[i]; tg.element.style.opacity = 1;
      let obj;
      if (i === 0) { obj = new THREE.Group(); [COLORS.green, COLORS.cold, COLORS.orange].forEach((col, k) => obj.add(M.mesh(M.G.sph(0.35), M.mat(col), -0.8 + k * 0.8, 0.6, 0))); }
      if (i === 1) { obj = oldComputer(); c.tag([x, 2.4, 0], 'Facturación', 'money', { y: 0 }); }
      if (i === 2) { obj = new THREE.Group(); ['Lab.', 'Farmacia', 'UTI'].forEach((n, k) => { const d = M.desk(n); d.position.x = -1.4 + k * 1.4; d.scale.setScalar(0.8); obj.add(d); }); }
      if (i === 3) { obj = new THREE.Group(); const s = M.server(); obj.add(s); }
      if (i === 4) { obj = new THREE.Group(); const p = M.phone(); p.position.set(-0.6, 0.6, 0); const d = M.desk('Telemedicina'); d.position.x = 0.6; d.scale.setScalar(0.8); obj.add(p, d); }
      c.add(obj, x, 0, 0); await c.pop(obj, 0.5);
      if (i === 2) for (let k = -1; k <= 1; k++) c.tag([x + k * 1.4, 1.9, 0], 'Aislado', 'warn', { y: 0 });
      if (i === 3) { for (const dx of [-1.6, 1.6]) c.link([x + dx, 1.3, 0.5], [x, 1.3, 0.5], { dashed: true, color: COLORS.teal, r: 0.03 }); c.tag([x, 2.4, 0], 'SIH', 'data', { y: 0 }); }
    },
  })),
};

// ---------------------------------------------------------------- 2. Qué es un SIH
const AREAS = [['Atención médica', 'medico'], ['Medicamentos y stock', 'tecnico'], ['Facturación y administración', 'admin'], ['Historia clínica electrónica', 'medico'], ['Seguridad del paciente', 'enfermera']];
const ch2 = {
  title: 'Qué es un Sistema de Información Hospitalaria', slides: '7 a 11',
  summary: 'Componentes tecnológicos, humanos y organizativos integrados para recoger, procesar, almacenar y distribuir información.',
  view: [[0, 12, 16], [0, 0.8, 0]],
  setup(c) {
    platform(c, 11);
    c.o.srv = node(c, M.server(), 0, 0, 'SIH', { r: 1.5 });
    c.o.nodes = AREAS.map(([t, role], i) => { const a = -Math.PI / 2 + (i / AREAS.length) * Math.PI * 2; const x = Math.cos(a) * 6.5, z = Math.sin(a) * 6.5 + 0.6; const g = new THREE.Group(); const d = M.desk(t.split(' ')[0]); d.scale.setScalar(0.8); g.add(d); const p = M.person(role); p.position.set(0, 0, -0.7); g.add(p); const nd = node(c, g, x, z, t, { r: 1.3, ry: Math.atan2(-x, -z) }); nd.obj.visible = false; nd.tag.element.style.opacity = 0; return nd; });
    c.o.links = c.o.nodes.map(n => { const l = c.link([n.x * 0.78, 1.0, n.z * 0.78], [n.x * 0.22, 1.0, n.z * 0.22], { dashed: true, color: COLORS.teal, r: 0.04, arrow: false }); l.group.visible = false; return l; });
  },
  steps: [
    { title: 'Definición', text: 'Conjunto integrado de componentes tecnológicos, humanos y organizativos que permite recoger, procesar, almacenar y distribuir información relevante para la gestión clínica, administrativa y logística del hospital.', run: async c => { await c.pulse(c.o.srv.obj, COLORS.teal, 2); } },
    { title: 'Qué procesos sostiene', text: 'Facilita decisiones, mejora la eficiencia y garantiza la trazabilidad de la atención médica, la gestión de medicamentos y stock, la facturación y administración, la historia clínica electrónica y la seguridad del paciente.',
      run: async c => { for (let i = 0; i < c.o.nodes.length; i++) { const n = c.o.nodes[i]; n.tag.element.style.opacity = 1; await c.pop(n.obj, 0.35); c.o.links[i].group.visible = true; } await c.par(c.o.links.map(l => c.packet(l.curve, { color: COLORS.teal, dur: 1, size: 0.12 }))); } },
    { title: 'Impacto y objetivo', text: 'Busca elevar la calidad de la atención y de los servicios, aplicar la información a la investigación, la clínica, la docencia y la administración, bajar costos y subir la productividad. El objetivo es un sistema estandarizado donde el paciente sea el más beneficiado y los profesionales encuentren un recurso amigable y flexible.', run: async c => { c.metric('o', 'Objetivo', 'El paciente, el más beneficiado', 'ok'); await c.wait(0.3); } },
    { title: 'El desafío', text: 'La industria sanitaria está muy atrasada frente a otras en la incorporación de tecnología de la información. El reto es desarrollar software con enorme capacidad que responda más rápido que los tradicionales sistemas en papel.', run: async c => { const d = M.doc('Papel'); d.scale.setScalar(1.6); c.add(d, -2.5, 0.2, 2.6); await c.pop(d, 0.4, 1.6); c.tag(d, 'Más lento', 'warn', { y: 1.2 }); } },
    { title: 'Cómo se organiza (diapositiva 11)', text: 'Los pacientes entran por admisión; el sistema se sincroniza con protocolos, medicamentos, pacientes y estructura del hospital; el sistema de gestión de farmacia procesa la prescripción y entrega informes de tratamiento, listas de preparación, información por paciente, estadísticas y cuadros de administración, que llegan a administración, distribución (unidosis y armarios automatizados), historial farmacológico e indicadores.',
      cam: [[0, 16, 18], [0, 0.6, 0]],
      run: async c => { const adm = c.add(M.person('paciente'), -10, 0, 6, Math.PI / 2); c.tag(adm, 'Admisión', 'in', { y: 2.2 }); const l = c.link([-9.4, 1, 6], [-0.8, 1.2, 0.6], { color: COLORS.yellow, r: 0.05, arc: 1 }); await c.packet(l.curve, { color: COLORS.yellow, dur: 1.4 }); const outs = ['Administración', 'Distribución', 'Historial farmacológico', 'Indicadores']; await c.par(outs.map((t, i) => { const x = 10, z = -4.5 + i * 3; c.tag([x, 1, z], t, 'data', { y: 0 }); const ll = c.link([0.8, 1.2, 0], [x - 0.8, 1, z], { color: COLORS.teal, r: 0.04, arc: 0.6 }); return c.packet(ll.curve, { color: COLORS.teal, dur: 1.3 }); })); } },
  ],
};

// ---------------------------------------------------------------- 3. Información y ventajas
const ch3 = {
  title: 'Qué información maneja y qué ventajas da', slides: '12 y 13',
  summary: 'La información administrativa, clínica y médico-administrativa, y las ventajas de un sistema de información hospitalario.',
  view: [[0, 10, 16], [0, 1, 0]],
  setup(c) {
    platform(c, 11);
    c.o.groups = [['Administrativa', 'Gestión de recursos: humanos, materiales, monetarios', -6, COLORS.orange], ['Clínica', 'Estado de salud: historia clínica, antecedentes, diagnósticos, tratamientos', 0, COLORS.cold], ['Médico-administrativa', 'Gestión de pacientes: los datos que genera el paciente como usuario', 6, COLORS.purple]].map(([t, s, x, col]) => { const tower = c.add(M.mesh(M.G.box(2.4, 2.2, 2.4), M.mat(col, { roughness: 0.6 })), x, 1.1, -1); c.hide(tower); tower.userData = { t, s }; return tower; });
  },
  steps: [
    { title: 'Información administrativa', text: 'Todo lo relacionado con la gestión de recursos del hospital: recursos humanos, materiales y monetarios.', run: async c => { const t = c.o.groups[0]; await c.pop(t, 0.5); c.tag(t, t.userData.t, 'node', { y: 1.8, sub: t.userData.s }); } },
    { title: 'Información clínica', text: 'Todo lo relacionado con el estado de salud del paciente: historial clínico, antecedentes, diagnósticos y tratamientos.', run: async c => { const t = c.o.groups[1]; await c.pop(t, 0.5); c.tag(t, t.userData.t, 'node', { y: 1.8, sub: t.userData.s }); } },
    { title: 'Información médico-administrativa', text: 'Todo lo relacionado con la gestión de pacientes: los datos que genera el paciente como usuario del hospital.', run: async c => { const t = c.o.groups[2]; await c.pop(t, 0.5); c.tag(t, t.userData.t, 'node', { y: 1.8, sub: t.userData.s }); } },
    { title: 'Las ventajas', text: 'Entre otras: respaldo en decisiones clínicas, cumplimiento de estándares de calidad y acreditación, más satisfacción del paciente, mejor comunicación entre disciplinas, seguimiento de medicamentos, reducción de errores, optimización de procesos, farmacovigilancia, mejor control de inventario, facturación más precisa, menos costos, interoperabilidad, acceso remoto y telefarmacia.',
      cam: [[0, 9, 14], [0, 2.5, 2]],
      run: async c => { c.clearTags(); const v = ['Decisiones clínicas', 'Estándares de calidad', 'Satisfacción del paciente', 'Comunicación', 'Seguimiento de medicamentos', 'Menos errores', 'Procesos optimizados', 'Farmacovigilancia', 'Control de inventario', 'Facturación precisa', 'Menos costos', 'Interoperabilidad', 'Telefarmacia', 'Cadena de suministro', 'Transparencia']; for (let i = 0; i < v.length; i++) { c.tag([-6.4 + (i % 5) * 3.2, 3.4 + Math.floor(i / 5) * 0.75, -1], v[i], 'ok', { y: 0 }); await c.wait(0.1); } } },
  ],
};

// ---------------------------------------------------------------- 4 y 5. Gestión económica y farmacoterapéutica
function twoTowers(c) {
  platform(c, 11);
  c.o.eco = c.add(M.mesh(M.G.box(3, 0.3, 3), M.mat(COLORS.orange)), -3.6, 0.15, 0); c.o.far = c.add(M.mesh(M.G.box(3, 0.3, 3), M.mat(COLORS.cold)), 3.6, 0.15, 0);
  c.tag(c.o.eco, 'Gestión económica', 'node', { y: 0.6 }); c.tag(c.o.far, 'Gestión farmacoterapéutica', 'node', { y: 0.6 });
  c.o.ecoF = []; c.o.farF = [];
}
function floor(c, x, i, color, label, sub) { const b = M.mesh(M.G.box(2.8, 0.8, 2.8), M.mat(color, { roughness: 0.6 })); b.position.set(x, 0.7 + i * 0.85, 0); c.world.add(b); c.hide(b); const t = c.tag(b, label, 'info', { y: 0.05, z: 1.45, sub }); t.element.style.opacity = 0; b.userData.tag = t; return b; }
async function raise(c, f, s = 1) { await c.pop(f, 0.4, s); f.userData.tag.element.style.opacity = 1; }
const ECO = [['Control de existencias', 'volumen y valoración; entradas, salidas, vencimientos, rotación'], ['Gestión de proveedores', 'precios, tiempos de entrega, calidad'], ['Devolución de medicamentos', 'devueltos y situación de los abonos'], ['Condiciones especiales de compra', 'descuentos, compras centralizadas, convenios']];
const FAR = [['Global de medicamentos', 'base completa; consumo por principio activo, grupo, ABC'], ['Centro de costos', 'cada área (UTI, pediatría, oncología) con su gasto'], ['Paciente', 'edad, diagnóstico, antecedentes, tratamientos activos']];
const ch4 = {
  title: 'Gestión económica: datos mínimos', slides: '14 a 19',
  summary: 'Las dos áreas que debe cubrir el sistema y los cuatro datos mínimos de la gestión económica.',
  view: [[0, 8, 16], [0, 2, 0]],
  setup(c) { twoTowers(c); ECO.forEach(([t, s], i) => c.o.ecoF.push(floor(c, -3.6, i, ['#f0b27a', '#e9a064', '#e18f50', '#d97f3c'][i], t, s))); },
  steps: [
    { title: 'Dos áreas integradas', text: 'Los sistemas de información sobre medicamentos deben incluir la gestión económica y la farmacoterapéutica, integradas en un sistema que contemple todas las actividades del Servicio de Farmacia.', run: async c => { const b = c.link([-2.1, 0.4, 0], [2.1, 0.4, 0], { r: 0.08, color: COLORS.ink, arrow: false }); await c.wait(0.4); } },
    { title: 'Normas y procedimientos', text: 'El Servicio de Farmacia fija en sus normas la periodicidad de la información, el tipo de información y el circuito que recorre dentro del centro.', run: async c => { c.metric('p', 'Periodicidad', 'definida'); c.metric('t', 'Tipo de información', 'definido'); c.metric('ci', 'Circuito', 'definido'); await c.wait(0.3); } },
    { title: 'Control de existencias', text: 'Las normas internas fijan el volumen y la valoración del stock (precio de venta de laboratorio, precio medio ponderado o valor contable). Implica seguir entradas, salidas, vencimientos y rotación, para evitar faltantes o excesos, optimizar compras y reducir pérdidas por caducidad.', run: async c => raise(c, c.o.ecoF[0]) },
    { title: 'Gestión de proveedores', text: 'Registrar y evaluar a los proveedores: precios, tiempos de entrega y calidad del producto. Facilita negociar, garantiza el abastecimiento y permite la trazabilidad si hay problemas.', run: async c => raise(c, c.o.ecoF[1]) },
    { title: 'Devoluciones', text: 'Datos de los medicamentos devueltos y de la situación de los abonos.', run: async c => raise(c, c.o.ecoF[2]) },
    { title: 'Condiciones especiales de adquisición', text: 'Algunas compras se hacen con descuentos, compras centralizadas o convenios. Cuantificarlas permite calcular el ahorro real y evaluar las estrategias de compra.', run: async c => raise(c, c.o.ecoF[3]) },
  ],
};
const ch5 = {
  title: 'Gestión farmacoterapéutica y cómo se cruzan', slides: '20 a 23',
  summary: 'Los tres datos mínimos de la gestión farmacoterapéutica y la relación entre lo económico y lo terapéutico.',
  view: [[0, 8, 16], [0, 2, 0]],
  setup(c) { twoTowers(c); ECO.forEach(([t, s], i) => { const f = floor(c, -3.6, i, ['#f0b27a', '#e9a064', '#e18f50', '#d97f3c'][i], t, s); f.visible = true; f.scale.setScalar(1); f.userData.tag.element.style.opacity = 1; c.o.ecoF.push(f); }); FAR.forEach(([t, s], i) => c.o.farF.push(floor(c, 3.6, i, ['#8cc0de', '#5fa8d9', '#2e86c1'][i], t, s))); },
  steps: [
    { title: 'Global de medicamentos', text: 'Base de datos completa de los medicamentos del sistema: nombre, principio activo, indicaciones, dosis, restricciones y protocolos. Permite analizar el consumo por principio activo, grupo terapéutico, especialidad y ABC.', run: async c => raise(c, c.o.farF[0]) },
    { title: 'Centro de costos', text: 'Cada área del hospital (por ejemplo UTI, pediatría, oncología) es un centro de costos. Vincula el uso de medicamentos con el gasto de cada servicio.', run: async c => raise(c, c.o.farF[1]) },
    { title: 'Paciente', text: 'Datos clínicos y demográficos: edad, diagnóstico, antecedentes y tratamientos activos. Es el eje de la prescripción racional, el seguimiento terapéutico y la evaluación de resultados.', run: async c => raise(c, c.o.farF[2]) },
    { title: 'Cómo se cruzan', text: 'Las existencias se ajustan según el consumo por paciente y por centro de costos; los proveedores afectan la disponibilidad del global; las devoluciones se analizan por causas clínicas. A la inversa, el global define qué se compra, el centro de costos reparte el gasto por área y el paciente justifica el uso de recursos y el costo-beneficio.',
      cam: [[0, 7, 13], [0, 2, 0]],
      run: async c => { const pairs = [[0, 2], [1, 0], [2, 2], [3, 2]]; await c.par(pairs.map(([e, f]) => { const l = c.link([-2.2, 0.7 + e * 0.85, 0.6], [2.2, 0.7 + f * 0.85, 0.6], { dashed: true, color: COLORS.teal, r: 0.03, arc: 0.4, arrow: false }); return c.packet(l.curve, { color: COLORS.yellow, dur: 1.3, size: 0.1 }); })); } },
  ],
};

// ---------------------------------------------------------------- 6. La demanda
const ch6 = {
  title: 'La demanda y cómo estimarla', slides: '24 a 29',
  summary: 'Qué es la demanda, qué la determina, sus tipos y los seis métodos para estimar la de insumos.',
  view: [[0, 8, 16], [0, 2, 0]],
  setup(c) { platform(c, 11); },
  steps: [
    { title: 'Demanda', text: 'Cantidad de insumos o medicamentos que se necesitan para atender adecuadamente a los pacientes durante un período determinado.',
      run: async c => { const months = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']; const vals = [40, 38, 42, 55, 70, 85, 90, 80, 60, 48, 42, 40]; c.o.b = barChart(c, vals.map((v, i) => ({ v, label: months[i], color: COLORS.cold })), { x: 0, z: -1, spacing: 0.9, maxH: 4, maxV: 90, w: 0.6, d: 0.6 }); await c.o.b.grow(1.4); c.tag([0, 4.8, -1], 'Consumo de antivirales por mes', 'axis', { y: 0 }); } },
    { title: 'Qué la determina', text: 'Volumen de atención (pacientes, consultas, internaciones, cirugías), perfil epidemiológico, protocolos terapéuticos, historial de consumo y cambios estacionales o emergencias, como brotes o campañas de vacunación.', run: async c => { const peak = c.o.b.bars[6]; c.tag(peak, 'Invierno: pico estacional', 'cold', { y: peak.userData.target + 0.6 }); await c.pulse(peak, COLORS.cold, 2); } },
    { title: 'Tres tipos', text: 'Real: lo que efectivamente se consumió en un período anterior. Proyectada o estimada: lo que se espera consumir, basado en datos. Potencial: lo que se podría consumir si se ampliaran servicios o cobertura.',
      run: async c => { const proj = c.o.b.bars.map(b => { const p = M.bar({ w: 0.6, d: 0.6, color: COLORS.cold }); p.material = new THREE.MeshStandardMaterial({ color: COLORS.cold, transparent: true, opacity: 0.35 }); p.position.copy(b.position); p.position.z += 1.2; p.scale.y = b.userData.target * 1.1; c.world.add(p); return p; }); c.tag([0, 0.4, 0.8], 'Proyectada (+10 %)', 'cold', { y: 0 }); c.tag([0, 0.4, -1.8], 'Real', 'info', { y: 0 }); await c.wait(0.4); } },
    { title: 'Las compras siguen al consumo', text: 'Las compras quedan determinadas por los consumos. Para estimarlas hace falta un sistema informático que dé esa información.', run: async c => { const s = c.add(M.server(), 8, 0, 2); await c.pop(s, 0.4); c.tag(s, 'Sistema de gestión', 'data', { y: 2.4 }); } },
    { title: 'Seis métodos', text: '1) Análisis del consumo histórico, con patrones estacionales y picos. 2) Prescripción médica y perfil epidemiológico. 3) Indicadores de actividad asistencial: camas ocupadas, egresos, consultas, cirugías programadas. 4) Protocolos y estándares de consumo, por ejemplo jeringas por cirugía. 5) El sistema de gestión de inventario con alertas de reposición. 6) Reuniones con los servicios clínicos para anticipar cambios.',
      cam: [[0, 9, 18], [0, 3, 0]],
      run: async c => { ['Consumo histórico', 'Prescripción y epidemiología', 'Actividad asistencial', 'Protocolos y estándares', 'Sistema de inventario', 'Reuniones con servicios'].forEach((t, i) => c.tag([-6 + (i % 3) * 6, 7.0 - Math.floor(i / 3) * 0.8, -1], `${i + 1}. ${t}`, 'node', { y: 0 })); await c.wait(0.5); } },
  ],
};

export default {
  n: 5, color: COLORS.purple, slides: 30,
  title: 'Sistemas de información',
  source: 'Clase 5 - Sistemas de Informacion GSYD.pdf',
  summary: 'Historia de los sistemas hospitalarios, qué es un SIH, la información que maneja, los datos mínimos económicos y farmacoterapéuticos, y la estimación de la demanda.',
  chapters: [ch1, ch2, ch3, ch4, ch5, ch6],
  temario: [
    { t: 'Historia', s: ['De la facturación a los sistemas departamentales', 'Interfases y SIH', 'Internet, telemedicina, integración con stock y trazabilidad'] },
    { t: 'Sistema de información hospitalaria', s: ['Definición, procesos, impacto y objetivo', 'Retraso de la industria sanitaria', 'Arquitectura del sistema de gestión de farmacia'] },
    { t: 'Información y ventajas', s: ['Administrativa, clínica y médico-administrativa', 'Ventajas del SIH'] },
    { t: 'Gestión económica', s: ['Normas: periodicidad, tipo de información, circuito', 'Existencias, proveedores, devoluciones, condiciones especiales'] },
    { t: 'Gestión farmacoterapéutica', s: ['Global de medicamentos, centro de costos, paciente', 'Relación con la gestión económica'] },
    { t: 'Demanda', s: ['Definición y factores', 'Real, proyectada, potencial', 'Seis métodos de estimación'] },
  ],
};
