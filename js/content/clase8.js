// Clase 8: Errores de medicación y rol del técnico (39 diapositivas)
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { boardChapter, platform, node, fillRack } from '../engine/kits.js';
import { smallBox, swissCheese } from './shared.js';
const { COLORS } = M;
const clearTags = c => c.clearTags();

function fence(c, z, color) {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) g.add(M.mesh(M.G.box(0.12, 1.6, 0.12), M.mat('#6b5a45'), -7.5 + i * 3, 0.8, 0));
  for (const y of [0.5, 1.0, 1.45]) { const w = M.mesh(M.G.cyl(0.02, 0.02, 15, 6), M.mat('#55606a', { metalness: 0.6 }), 0, y, 0); w.rotation.z = Math.PI / 2; g.add(w); for (let k = 0; k < 14; k++) g.add(M.mesh(M.G.sph(0.05, 6), M.mat('#55606a', { metalness: 0.6 }), -7 + k * 1.05, y, 0)); }
  g.add(M.mesh(M.G.box(15, 0.04, 0.3), M.mat(color), 0, 0.02, 0.4));
  c.add(g, 0, 0, z); return g;
}

// ---------------------------------------------------------------- 1. Qué es
const FAILS = ['Prescripción', 'Comunicación', 'Etiquetado', 'Envasado', 'Denominación', 'Preparación', 'Dispensación', 'Distribución', 'Administración', 'Educación', 'Seguimiento', 'Utilización'];
const ch1 = {
  title: '¿Qué es un error de medicación?', slides: '2 a 5',
  summary: 'Una definición amplia: puede fallar cualquier eslabón, desde la prescripción hasta el seguimiento. La clave está en los procesos.',
  view: [[0, 11, 15], [0, 0.6, 0]],
  setup(c) {
    platform(c, 9);
    c.o.pat = c.add(M.bed(), 0, 0, 0, Math.PI / 2);
    c.o.ring = FAILS.map((t, i) => { const a = (i / FAILS.length) * Math.PI * 2; const x = Math.cos(a) * 6, z = Math.sin(a) * 6; const p = c.add(M.pedestal(), x, 0, z); p.scale.setScalar(0.55); return { p, x, z, t }; });
  },
  steps: [
    { title: 'Definición', text: 'Son incidentes relacionados con las prácticas profesionales, los productos, los procedimientos o los sistemas. Incluyen fallos en la prescripción, comunicación, etiquetado, envasado, denominación, preparación, dispensación, distribución, administración, educación, seguimiento y utilización de los medicamentos.',
      run: async c => { for (const r of c.o.ring) { c.tag(r.p, r.t, 'warn', { y: 0.7 }); await c.wait(0.12); } } },
    { title: 'Cualquier eslabón puede fallar', text: 'Cada punto del recorrido del medicamento hasta el paciente es una oportunidad de error.', run: async c => { const r = c.o.ring[6]; const l = c.link([r.x * 0.9, 1, r.z * 0.9], [0.6, 1, 0], { color: COLORS.red, r: 0.05 }); await c.packet(l.curve, { color: COLORS.red, dur: 1.4 }); await c.pulse(c.o.pat, COLORS.red, 2); } },
    { title: 'Procesos, no personas', text: 'La diapositiva 4 lo resume con Leape (1998): la clave para reducir los errores está en los procesos, no en las personas. Por eso se trabaja con barreras en el sistema.', run: async c => { const s = c.add(M.shield(), 0, 2.6, 0); await c.pop(s, 0.5); c.tag(s, 'Barreras en el sistema', 'ok', { y: 1 }); } },
  ],
};

// ---------------------------------------------------------------- 2. Barreras por actor
const ACTORS = [
  ['Autoridades sanitarias', COLORS.purple, 'No comercializar medicamentos no seguros, guías de diseño y etiquetado seguro, estudios nacionales, un comité nacional de errores de medicación, prospectos de fácil comprensión y difusión de información.', 'jefe'],
  ['Gestores de salud y hospitales', COLORS.grey, 'Prescripción electrónica asistida, programas docentes y de formación, adecuar las áreas de trabajo, estrategias de mejora, divulgación y transparencia, protocolos asistenciales y realización de estudios.', 'admin'],
  ['Industria farmacéutica', COLORS.red, 'Envasado seguro y etiquetado adecuado, y guías de diseño seguro de medicamentos, frente a la isoapariencia, los medicamentos pediátricos inadecuados, la expresión confusa de concentración y volumen, el lenguaje complejo y los multidosis.', 'proveedor'],
  ['Profesionales sanitarios', COLORS.cold, 'Médicos: asegurar la prescripción correcta (dosis, horario, medicamento adecuado), evitando prescripciones manuales, órdenes verbales y abreviaturas. Farmacéuticos: validación, dispensación correcta, etiquetado adecuado, conservación óptima, unidosis e información. Enfermería: doble chequeo y comprobar la orden y los cálculos.', 'enfermera'],
];
const ch2 = {
  title: 'Barreras: quién hace qué', slides: '6 a 9',
  summary: 'Cuatro alambrados, uno por actor: autoridades, gestores, industria y profesionales. Cada uno pone su barrera.',
  view: [[0, 9, 16], [0, 0.8, -2]],
  setup(c) { platform(c, 10); c.o.f = ACTORS.map(([t, col], i) => { const f = fence(c, -7 + i * 3.6, col); f.visible = false; return f; }); },
  steps: ACTORS.map(([t, col, text, role], i) => ({
    title: t, text,
    cam: [[4, 5, -7 + i * 3.6 + 7], [0, 1, -7 + i * 3.6]],
    run: async c => { const f = c.o.f[i]; f.visible = true; f.scale.y = 0.001; await c.to(f, { sy: 1 }, 0.6, 'back'); const p = c.add(M.person(role), -5.5, 0, -7 + i * 3.6 + 1.2, 0); c.tag(p, t, 'node', { y: 2.3 }); await c.pop(p, 0.3); },
  })),
};

// ---------------------------------------------------------------- 3. Por qué llegan al paciente
const ch3 = {
  title: '¿Por qué llegan al paciente los errores?', slides: '10 y 11',
  summary: 'Abreviaturas que confunden y la cadena de Reason: fallos latentes, condiciones de trabajo, fallos activos y barreras.',
  view: [[0, 7, 15], [0, 1.4, 0]],
  setup(c) {
    platform(c, 11);
    c.o.cols = [['Fallos latentes', 'Organización y gestión', COLORS.grey], ['Condiciones de trabajo', 'Sobrecarga, tareas indefinidas, formación y supervisión insuficientes, fallos de comunicación, recursos obsoletos, poca automatización, mal mantenimiento, poca estandarización', COLORS.orange], ['Fallos activos', 'Omisión, distracciones, errores, fallos de atención', COLORS.red]].map(([t, s, col], i) => { const b = c.add(M.mesh(M.G.box(2.6, 2.2, 1.4), M.mat(col, { roughness: 0.6 })), -6 + i * 4.2, 1.1, 0); c.hide(b); b.userData = { t, s }; return b; });
    c.o.wall = c.add(M.mesh(M.G.box(0.4, 2.8, 2.4), M.mat(COLORS.ink)), 6.4, 1.4, 0); c.hide(c.o.wall);
    c.o.pat = c.add(M.bed(), 9.5, 0, 0, Math.PI / 2);
  },
  steps: [
    { title: 'Abreviaturas que confunden', text: 'La diapositiva 10 muestra abreviaturas como "TMS" para trimetoprima-sulfametoxazol (Bactrim), "AZT" o "ceft/avi": pueden leerse mal y generar un error.', run: async c => { ['TMS', 'AZT', 'ceft/avi'].forEach((t, i) => c.tag([-4 + i * 4, 3.6, 2], t, 'warn', { y: 0, big: true })); await c.wait(0.4); } },
    ...[0, 1, 2].map(i => ({
      title: ['Fallos latentes', 'Condiciones de trabajo', 'Fallos activos'][i],
      text: ['Nacen en la organización y la gestión: decisiones que crean el terreno para el error.', 'Sobrecarga de trabajo, tareas indefinidas, formación o supervisión insuficientes, fallos de comunicación, recursos obsoletos, escasa automatización, mal mantenimiento de instalaciones y poca estandarización de procesos.', 'Los actos inseguros: omisiones, distracciones, errores y fallos de atención.'][i],
      run: async c => { if (i === 0) clearTags(c); const b = c.o.cols[i]; await c.pop(b, 0.5); c.tag(b, b.userData.t, 'node', { y: 1.6, sub: i === 1 ? undefined : b.userData.s }); if (i > 0) c.link([-6 + (i - 1) * 4.2 + 1.4, 1.1, 0], [-6 + i * 4.2 - 1.4, 1.1, 0], { r: 0.06 }); },
    })),
    { title: 'Barreras y defensas', text: 'Si las barreras fallan, el error llega al paciente como efecto adverso. Si funcionan, lo detienen.',
      run: async c => { await c.pop(c.o.wall, 0.5); c.tag(c.o.wall, 'Barreras', 'ok', { y: 1.8 }); const b1 = c.add(M.mesh(M.G.sph(0.18), M.mat(COLORS.red, { emissive: COLORS.red, emissiveIntensity: 0.5 })), 2, 1.6, 0.6); await c.to(b1, { x: 6.0 }, 1); c.tag(b1, 'Detenido', 'ok', { y: 0.5 }); const b2 = c.add(M.mesh(M.G.sph(0.18), M.mat(COLORS.red, { emissive: COLORS.red, emissiveIntensity: 0.5 })), 2, 0.4, -0.9); await c.path(b2, [[6.4, -1.4], [9, -0.4]], 4, { face: false }); c.tag(c.o.pat, 'Efecto adverso', 'bad', { y: 1.6 }); } },
  ],
};

// ---------------------------------------------------------------- 4. Situaciones de riesgo
const ch4 = {
  title: 'Situaciones de riesgo', slides: '12 a 18',
  summary: 'Medicamentos de alto riesgo, isoapariencia, dosis pediátricas, ampollas y blísteres parecidos, conservación y etiquetado.',
  view: [[0, 6, 11], [0, 1, 0]],
  setup(c) { platform(c, 9); },
  steps: [
    { title: 'Alto riesgo: potasio IV', text: 'Errores: soluciones concentradas almacenadas en las unidades, confusión de viales de cloruro de potasio con otras soluciones parecidas, administración a más de 10 mEq por hora, prescripción en ampollas en lugar de mEq. Prevención: retirar el potasio concentrado de las unidades, estandarizar la prescripción, usar protocolos y alertas informáticas.',
      run: async c => { const k = c.add(M.ampoule('#efe7c8', COLORS.red), -2, 0, 0); k.scale.setScalar(4); await c.pop(k, 0.4, 4); c.tag(k, 'Cloruro de potasio concentrado', 'bad', { y: 1.8 }); const n = c.add(M.noSign(), -2, 1.2, 0.6); n.scale.setScalar(0.9); await c.pop(n, 0.4, 0.9); c.tag(n, 'Fuera de las unidades', 'ok', { y: -1.2 }); } },
    { title: 'Alto riesgo: opiáceos', text: 'Errores: confundir presentaciones de morfina IV, o de liberación rápida y retardada, y las vías IV y epidural. Prevención: limitar las existencias en las unidades, almacenar separadas las presentaciones parecidas y estandarizar las concentraciones de las mezclas IV.',
      run: async c => { clearTags(c); const a = c.add(M.vial('#ffffff', COLORS.purple), 2, 0, -0.4); a.scale.setScalar(3); const b = c.add(M.vial('#ffffff', COLORS.purple), 3.2, 0, -0.4); b.scale.setScalar(3); await c.par(c.pop(a, 0.4, 3), c.pop(b, 0.4, 3)); c.tag(a, 'Morfina rápida', 'warn', { y: 1.2 }); c.tag(b, 'Morfina retardada', 'warn', { y: 1.2 }); await c.to(b, { x: 5.5 }, 0.8); c.tag(b, 'Separadas', 'ok', { y: 0.4 }); } },
    { title: 'Isoapariencia', text: 'Envases que se parecen mucho (la diapositiva 13 pide encontrar las 7 diferencias). Se confunden al tomarlos rápido.',
      cam: [[0, 4, 7], [0, 1, 2]], run: async c => { clearTags(c); const a = c.add(M.box({ w: 0.9, h: 0.5, d: 0.6, color: '#e8eef2', band: COLORS.cold, label: ['Tioguanina', '40 mg'] }), -0.6, 0, 2); const b = c.add(M.box({ w: 0.9, h: 0.5, d: 0.6, color: '#e8eef2', band: COLORS.cold, label: ['Trandate', '100 mg'] }), 0.6, 0, 2); await c.par(c.pop(a, 0.4), c.pop(b, 0.4)); c.tag([0, 1.2, 2], '¿Cuál es cuál?', 'warn', { y: 0 }); } },
    { title: 'Dosis pediátricas', text: 'Dosis siempre en mililitros, nunca en cucharadas. Evitar ceros a la derecha (0,50 mL). Usar jeringas orales o vasitos dosificadores, no cucharas. Usar el peso actual del niño.',
      cam: [[3, 4, 6], [3, 1, 1]], run: async c => { clearTags(c); const s = c.add(M.syringe(), 3, 1.2, 1.2); await c.pop(s, 0.4); c.tag(s, 'Jeringa oral en mL', 'ok', { y: 0.5 }); } },
    { title: 'Ampollas y blísteres parecidos', text: 'Ampollas casi iguales de distinto contenido, y blísteres que al cortarse pierden el nombre y la dosis impresos.',
      cam: [[0, 4, 7], [0, 1, 0]], run: async c => { clearTags(c); [0, 1, 2].forEach(i => { const a = c.add(M.ampoule('#c58a3a', COLORS.yellow), -1 + i * 0.6, 0, 0); a.scale.setScalar(3); }); const bl = c.add(M.blister(COLORS.red), 2.4, 0.5, 0.5); bl.rotation.x = -0.6; c.tag(bl, 'Sin nombre al cortar', 'warn', { y: 0.5 }); await c.wait(0.4); } },
    { title: 'Conservación y etiquetado', text: 'Medicamentos en lugares equivocados de la heladera o del congelador, y etiquetas tachadas o confusas en el reenvasado: también son fuentes de error.', cam: [[-6, 4, 6], [-6, 1, 0]], run: async c => { clearTags(c); const f = c.add(M.fridge(), -6, 0, -0.5); await c.pop(f, 0.4); f.userData.setTemp(-1.5); c.tag(f, 'Temperatura fuera de rango', 'bad', { y: 2.4 }); } },
  ],
};

// ---------------------------------------------------------------- 5. Recomendaciones, iceberg y 9 errores
const NINE = [['Prescripción', 'dosis o vía incorrecta, cálculo, receta incompleta, ilegible, abreviaturas', COLORS.red], ['Dispensación', 'omisión, dosis o forma incorrecta, medicamento deteriorado o diferente', COLORS.teal], ['Almacenamiento', 'lugar equivocado, exceso de variedad, falta de etiquetado, áreas mal diseñadas', COLORS.yellow], ['Envasado y etiquetado', 'envase, nombre o presentación parecidos, alvéolos vacíos', COLORS.orange], ['Preparación', 'dilución o diluyente incorrecto, fraccionamiento, contaminación', '#e57373'], ['Transcripción', 'transcripción diferente a la prescripción', COLORS.red], ['Seguimiento', 'mal seguimiento de la respuesta, eventos adversos sin reportar', COLORS.green], ['Educación', 'mala información al paciente, no usar los cinco correctos', COLORS.teal], ['Administración', 'no usar los cinco correctos, interrupciones, áreas inadecuadas', COLORS.orange]];
const ch5 = {
  title: 'Recomendaciones, el iceberg y los 9 errores prevenibles', slides: '19 a 22 y 25',
  summary: 'Recomendaciones por proceso, por qué los errores reportados son la punta del iceberg y los nueve grupos de errores prevenibles.',
  view: [[0, 8, 15], [0, 1.5, 0]],
  setup(c) { platform(c, 11); },
  steps: [
    { title: 'Recomendaciones por proceso', text: 'La SEFH da recomendaciones para cada proceso. Prescripción: identificar bien al paciente y las alergias, escribir claro, sin abreviaturas ni decimales innecesarios. Validación y preparación: doble control del cálculo, protocolos, no mezclar tareas. Administración: revisar la prescripción, preparar de a un paciente, registrar al terminar y no administrar lo que no se preparó.',
      run: async c => { ['Prescripción', 'Validación y preparación', 'Administración'].forEach((t, i) => { const d = M.doc(t, { color: COLORS.cold }); d.scale.setScalar(2.2); c.add(d, -4 + i * 4, 0.3, -2); c.tag(d, t, 'node', { y: 1.8 }); }); await c.wait(0.4); } },
    { title: 'El iceberg', text: 'Los errores reportados y los que causan daño son sólo la punta. Debajo del agua quedan los no reportados: errores con daño potencial, errores considerados insignificantes, errores potenciales y errores reales que nadie identificó.',
      cam: [[0, 4, 14], [0, 1.5, 0]],
      run: async c => { clearTags(c); c.o.ice = c.add(M.mesh(new THREE.ConeGeometry(3.2, 6, 7), M.mat('#e8f4fb', { roughness: 0.3, flatShading: true })), 0, 0.2, 2); c.o.water = c.add(M.mesh(M.G.box(14, 0.05, 8), new THREE.MeshStandardMaterial({ color: '#3f8fc9', transparent: true, opacity: 0.55 })), 0, 2.4, 2); c.tag([0, 4.2, 2], 'Reportados y con daño', 'bad', { y: 0 }); ['Con daño potencial', 'Insignificantes', 'Potenciales', 'Reales no identificados'].forEach((t, i) => c.tag([-2.6 + (i % 2) * 5.2, 1.6 - Math.floor(i / 2) * 0.9, 3.5], t, 'cold', { y: 0 })); await c.wait(0.4); } },
    { title: 'Los 9 errores prevenibles', text: 'Prescripción: dosis, vía o frecuencia incorrecta, error de cálculo, receta incompleta o ilegible, abreviaturas. Dispensación: omisión, dosis o forma incorrecta, medicamento deteriorado o distinto. Almacenamiento: lugar equivocado, exceso de variedad, falta de etiquetado, áreas mal diseñadas. Envasado y etiquetado: envases, nombres o presentaciones parecidos. Preparación: dilución o diluyente incorrecto, fraccionamiento, contaminación. Transcripción distinta de la prescripción. Seguimiento y educación: mala observación de la respuesta y mala información al paciente. Administración: no usar los cinco correctos, interrupciones.',
      cam: [[0, 13, 4], [0, 0, -6.6]],
      run: async c => { clearTags(c); if (c.o.ice) { c.o.ice.visible = false; c.o.water.visible = false; } for (let i = 0; i < NINE.length; i++) { const [t, s, col] = NINE[i]; const b = c.add(M.mesh(M.G.box(3.2, 0.4, 1.6), M.mat(col)), -4 + (i % 3) * 4, 0.2, -9 + Math.floor(i / 3) * 2.4); c.tag(b, t, 'node', { y: 0.6 }); await c.wait(0.1); } } },
  ],
};

// ---------------------------------------------------------------- 6. Prevención en almacenamiento y conservación
const ch6 = {
  title: 'Prevenir errores en almacenamiento y conservación', slides: '23 y 24',
  summary: 'Reposición por stock fijo, doble cajón y dispensador FIFO de viales; monitoreo automático de temperatura con alertas.',
  view: [[0, 6, 10], [0, 1.2, 0]],
  setup(c) {
    platform(c, 9);
    c.o.front = c.add(M.bin({ color: COLORS.cold, label: 'Cajón 1' }), -2.5, 0.8, 0.4); c.o.back = c.add(M.bin({ color: COLORS.cold, label: 'Cajón 2' }), -2.5, 0.8, -0.3);
    c.add(M.mesh(M.G.box(1.2, 0.8, 1.6), M.mat('#c9d1d4')), -2.5, 0.4, 0);
    c.o.vials1 = [0, 1, 2].map(i => { const v = c.add(M.vial(), -2.6 + i * 0.12, 0.82, 0.4); return v; });
    c.o.vials2 = [0, 1, 2, 3].map(i => c.add(M.vial(), -2.7 + i * 0.12, 0.82, -0.3));
  },
  steps: [
    { title: 'Reposición por stock fijo', text: 'Que la revisión, reposición, colocación y mantenimiento del stock en los botiquines de planta la haga personal de farmacia entrenado, con un sistema de reposición por stock fijo.', run: async c => { const t = c.add(M.person('tecnico'), -5, 0, 2, Math.PI / 2); c.tag(t, 'Personal de farmacia', 'ok', { y: 2.2 }); await c.path(t, [[-3.4, 1.6]], 2); } },
    { title: 'Doble cajón', text: 'Cada medicamento tiene dos cajones. Cuando se vacía el de adelante, se pasa el de atrás y el vacío indica que hay que reponer. Favorece la rotación, evita vencidos, devoluciones y acumulación en lugares peor controlados que la farmacia.',
      cam: [[-1, 3, 3.5], [-2.5, 0.9, 0]],
      run: async c => { for (const v of c.o.vials1) await c.vanish(v, 0.25); c.tag(c.o.front, 'Vacío: reponer', 'warn', { y: 0.6 }); await c.to(c.o.front, { y: 1.5 }, 0.5); await c.par(c.to(c.o.back, { z: 0.4 }, 0.6), ...c.o.vials2.map(v => c.to(v, { z: 0.4 }, 0.6))); await c.to(c.o.front, { z: -0.3, y: 0.8 }, 0.6); } },
    { title: 'Dispensador FIFO de viales', text: 'Los viales y ampollas se cargan por arriba y se sacan por abajo: el primero que entra es el primero que sale. Así rotan las existencias y no quedan caducados.',
      cam: [[3, 2.5, 4], [2.5, 1.2, 0]],
      run: async c => { const tube = c.add(M.mesh(M.G.cyl(0.14, 0.14, 2, 16), new THREE.MeshStandardMaterial({ color: '#bfe3f0', transparent: true, opacity: 0.35 })), 2.5, 1.2, 0); const vs = [0, 1, 2, 3, 4].map(i => { const v = c.add(M.vial('#ffffff', [COLORS.red, COLORS.cold, COLORS.green, COLORS.orange, COLORS.purple][i]), 2.5, 0.25 + i * 0.32, 0); return v; }); await c.to(vs[0], { y: -0.1, z: 0.6 }, 0.6); for (let i = 1; i < 5; i++) c.to(vs[i], { y: 0.25 + (i - 1) * 0.32 }, 0.4); const n = c.add(M.vial('#ffffff', COLORS.yellow), 2.5, 2.6, 0); await c.to(n, { y: 0.25 + 4 * 0.32 }, 0.6); c.tag([2.5, 2.4, 0], 'Entra por arriba', 'in', { y: 0 }); c.tag([2.5, 0, 0.6], 'Sale por abajo', 'out', { y: 0.3 }); } },
    { title: 'Monitoreo automático de temperatura', text: 'Dispositivos en vehículos, heladeras y depósitos miden y graban temperatura y tiempo, y avisan por SMS o correo para resolver al instante. La lectura llega a farmacia con datos objetivos para decidir ante una rotura de cadena de frío (termolábiles) o temperaturas extremas (el resto).',
      cam: [[0, 5, 9], [0, 1.2, -1]],
      run: async c => { clearTags(c); const f = c.add(M.fridge(), 0.5, 0, -2); await c.pop(f, 0.4); await c.tween(1.6, e => f.userData.setTemp(5 + e * 4.4)); const ph = c.add(M.phone(), 2.4, 1.2, -1); ph.rotation.y = -0.4; await c.pop(ph, 0.4); c.tag(ph, 'Alerta inmediata', 'bad', { y: 1 }); } },
  ],
};

// ---------------------------------------------------------------- 7. Rol del técnico
const ch7 = boardChapter({
  title: 'Rol del técnico en farmacia hospitalaria', slides: '26 a 38',
  summary: 'Quién es el TFH, dónde trabaja y cuáles son sus funciones, siempre bajo supervisión del farmacéutico.',
  intro: { title: 'Definición', text: 'Profesional de las Ciencias de la Salud que, por indicación y bajo supervisión de farmacéuticos y dentro de la legislación vigente, hace tareas de elaboración y preparación, registros, reposición, control de inventarios, registros informáticos, gestión de abastecimiento, reenvasado, fraccionamiento, control de calidad, envíos y control de entregas, y cuida la conservación y el almacenamiento, aplicando las normativas de calidad del servicio.' },
  items: [
    { title: 'Almacenes y depósitos', text: 'Recepción, almacenamiento y reposición de medicamentos, productos médicos y materiales, verificando stocks y su correcta conservación; control de inventarios.', icon: () => { const r = M.rack({ bays: 1, levels: 3, bw: 1.5 }); fillRack(null, r, 6, { per: 2 }); return r; } },
    { title: 'Farmacotecnia', text: 'Colaborar en la elaboración y preparación de medicamentos, según indicaciones del farmacéutico y protocolos.', icon: () => M.unidoseMachine() },
    { title: 'Dispensación', text: 'Fraccionamiento y reenvasado según los procedimientos, bajo supervisión; registros informáticos de recepción y dispensación.', icon: () => M.sadCabinet() },
    { title: 'Unidad de mezclas intravenosas', text: 'Apoyo en la preparación de mezclas IV, siguiendo protocolos.', icon: () => { const g = new THREE.Group(); const v = M.vial('#ffffff', COLORS.cold); v.scale.setScalar(3); g.add(v); return g; } },
    { title: 'Farmacocinética y toxicología', text: 'Tareas de apoyo en el laboratorio. Los ámbitos varían según el hospital, su dependencia y su tamaño.', icon: () => { const g = new THREE.Group(); g.add(M.desk('Laboratorio')); return g; } },
    { title: 'Calidad, inventarios y economía', text: 'Hacer análisis, controles e indicadores de calidad; colaborar con la gestión económica de los insumos y con la programación de necesidades.', icon: () => M.gauge({ value: 0.9 }) },
    { title: 'Equipo y farmacovigilancia', text: 'Colaborar con el farmacéutico y el equipo de salud, en el uso seguro de medicamentos, en la notificación de reacciones adversas a farmacovigilancia, en el cuidado de los equipos y en estudios de seguimiento e investigación.', icon: () => M.people(['tecnico', 'farmaceutico']) },
  ],
  outro: { title: 'Hacia dónde apuntan sus tareas', text: 'A un uso apropiado, seguro y costo-efectivo de medicamentos y productos médicos, en beneficio de la salud y el bienestar de los pacientes internados.' },
});

export default {
  n: 8, color: COLORS.red, slides: 39,
  title: 'Errores de medicación y rol del técnico',
  source: 'Clase 8 - Error de Medicamentos.pdf',
  summary: 'Qué es un error de medicación, barreras por actor, por qué llegan al paciente, situaciones de riesgo, prevención en el depósito y el rol del técnico.',
  chapters: [ch1, ch2, ch3, ch4, ch5, ch6, ch7],
  temario: [
    { t: 'Error de medicación', s: ['Definición amplia', 'Procesos, no personas'] },
    { t: 'Barreras', s: ['Autoridades sanitarias', 'Gestores y hospitales', 'Industria farmacéutica', 'Profesionales: médicos, farmacéuticos, enfermería'] },
    { t: 'Por qué llegan al paciente', s: ['Abreviaturas', 'Fallos latentes, condiciones de trabajo, fallos activos, barreras'] },
    { t: 'Situaciones de riesgo', s: ['Potasio IV y opiáceos', 'Isoapariencia', 'Dosis pediátricas', 'Ampollas, blísteres, conservación, etiquetado'] },
    { t: 'Recomendaciones', s: ['Por proceso (SEFH)', 'Iceberg de errores', '9 errores prevenibles'] },
    { t: 'Prevención en el depósito', s: ['Stock fijo, doble cajón, dispensador FIFO', 'Monitoreo automático de temperatura'] },
    { t: 'Técnico en farmacia hospitalaria', s: ['Definición', 'Ámbitos', 'Funciones'] },
  ],
};
