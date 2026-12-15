// Clase 3: Calidad en la gestión: estadísticas e indicadores (32 diapositivas)
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { platform, barChart, node } from '../engine/kits.js';
const { COLORS } = M;

// Datos de ejemplo: cajas de amoxicilina consumidas por día durante 30 días
const DATA = [5, 6, 4, 7, 5, 6, 6, 8, 5, 4, 6, 7, 6, 5, 9, 6, 5, 7, 6, 4, 6, 5, 7, 6, 3, 6, 8, 5, 6, 7];
const mean = DATA.reduce((a, b) => a + b, 0) / DATA.length;
const sorted = [...DATA].sort((a, b) => a - b);
const median = (sorted[14] + sorted[15]) / 2;
const sd = Math.sqrt(DATA.reduce((a, b) => a + (b - mean) ** 2, 0) / (DATA.length - 1));
const fmt = v => v.toFixed(2).replace('.', ',');

function dotPlot(c, data, o = {}) {
  const x0 = o.x ?? -4.5, z = o.z ?? 0, step = 1.0, r = 0.22; const balls = []; const count = {};
  data.forEach(v => { count[v] = (count[v] || 0) + 1; const b = M.mesh(M.G.sph(r, 16), M.mat(o.color || COLORS.cold, { roughness: 0.4 })); b.userData.target = new THREE.Vector3(x0 + (v - 3) * step, r + (count[v] - 1) * r * 2.05, z); b.position.set(b.userData.target.x, 9 + Math.random() * 2, z); c.world.add(b); c.hide(b); balls.push(b); });
  for (let v = 3; v <= 9; v++) c.tag([x0 + (v - 3) * step, 0, z + 0.7], String(v), 'axis', { y: 0 });
  c.world.add(M.mesh(M.G.box(7.2, 0.04, 0.6), M.mat(COLORS.ink), x0 + 3, 0.01, z));
  return { balls, X: v => x0 + (v - 3) * step };
}

// ---------------------------------------------------------------- 1. Estadística descriptiva
const ch1 = {
  title: 'Estadística descriptiva', slides: '2 a 5',
  summary: 'Medidas de tendencia central y de dispersión, con el consumo diario de un antibiótico durante 30 días.',
  view: [[0, 7, 14], [0, 1.8, 0]],
  setup(c) { platform(c, 8); c.o.dp = dotPlot(c, DATA); c.tag([0, 0, 1.6], 'Cajas consumidas por día (30 días)', 'axis', { y: 0 }); },
  steps: [
    { title: 'Estadística', text: 'Ciencia y rama de la matemática que recolecta, analiza, describe y estudia datos para establecer comparaciones o variabilidades que permitan comprender un fenómeno.',
      run: async c => { for (const b of c.o.dp.balls) { b.visible = true; b.scale.setScalar(1); c.to(b, { y: b.userData.target.y }, 0.6, 'out'); await c.wait(0.05); } await c.wait(0.6); } },
    { title: 'Estadística descriptiva', text: 'Presenta los datos de forma resumida y organizada. Su objetivo es describir sus características principales y evitar generalizaciones.', run: async c => { c.metric('n', 'Datos', '30 días'); await c.wait(0.3); } },
    { title: 'Media', text: 'El promedio de todos los datos de la muestra: la suma dividida la cantidad de datos.',
      run: async c => { const x = c.o.dp.X(mean); const p = c.add(M.mesh(M.G.box(0.06, 3.5, 0.06), M.mat(COLORS.red)), x, 1.75, 0); c.pop(p, 0.4); c.tag([x, 3.7, 0], `Media = ${fmt(mean)}`, 'bad', { y: 0 }); c.metric('me', 'Media', fmt(mean), 'bad'); await c.wait(0.5); } },
    { title: 'Mediana', text: 'El valor del medio cuando los datos se ordenan de menor a mayor.',
      run: async c => { const x = c.o.dp.X(median); const p = c.add(M.mesh(M.G.box(0.06, 3.0, 0.06), M.mat(COLORS.green)), x + 0.08, 1.5, 0.15); c.pop(p, 0.4); c.tag([x + 0.6, 3.1, 0], `Mediana = ${fmt(median)}`, 'ok', { y: 0 }); c.metric('md', 'Mediana', fmt(median), 'ok'); await c.wait(0.5); } },
    { title: 'Moda', text: 'El valor que más se repite. Acá, 6 cajas por día. Las medidas de tendencia central sirven para comparar, pero solas no dicen cómo se distribuyen los datos: se combinan con las de dispersión.',
      run: async c => { const six = c.o.dp.balls.filter(b => Math.abs(b.userData.target.x - c.o.dp.X(6)) < 0.01); await c.par(six.map(b => c.pulse(b, COLORS.yellow, 2))); c.metric('mo', 'Moda', '6', 'in'); } },
    { title: 'Dispersión', text: 'Mide cuán dispersos o juntos están los datos. Medidas: desviación estándar, varianza, coeficiente de variación, rango, rango intercuartil y desviación media. Acá el rango va de 3 a 9 y la desviación estándar es de casi 1,3 cajas.',
      cam: [[0, 6, 13], [0, 1.6, 0]],
      run: async c => {
        const band = c.add(M.mesh(M.G.box(1, 0.04, 1.2), M.mat(COLORS.cold, { transparent: true, opacity: 0.35 })), c.o.dp.X(mean), 0.05, 0); band.scale.x = sd * 2;
        c.tag([c.o.dp.X(mean), 0.2, -0.9], `Media ± 1 desvío (${fmt(sd)})`, 'cold', { y: 0 });
        c.link([c.o.dp.X(3), 2.6, -0.8], [c.o.dp.X(9), 2.6, -0.8], { r: 0.03 }); c.tag([c.o.dp.X(6), 2.6, -0.8], 'Rango = 9 − 3 = 6', 'info', { y: 0.35 });
        c.metric('sd', 'Desvío estándar', fmt(sd), 'cold'); c.metric('cv', 'Coef. de variación', `${Math.round((sd / mean) * 100)} %`, 'cold'); await c.wait(0.4);
      } },
  ],
};

// ---------------------------------------------------------------- 2. Indicador
const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
const ch2 = {
  title: 'Qué es un indicador', slides: '6 y 7',
  summary: 'Una variable que refleja una situación y mide su nivel, útil para comparar en el tiempo y en el espacio. Lo que no se mide no se controla.',
  view: [[0, 7, 14], [0, 2, 0]],
  setup(c) { platform(c, 9); c.o.g = c.add(M.gauge({ value: 0.2 }), -6, 0, 0); c.hide(c.o.g); },
  steps: [
    { title: 'Definición', text: 'Variable que pretende reflejar cierta situación y medir el grado o nivel con que se manifiesta, de manera que sirva para evaluar cambios en el tiempo y hacer comparaciones en el espacio.',
      run: async c => { await c.pop(c.o.g, 0.5); await c.tween(1.6, e => c.o.g.userData.set(0.2 + e * 0.68)); c.tag(c.o.g, 'Eficiencia de la recepción', 'data', { y: 3 }); } },
    { title: 'Cambios en el tiempo', text: 'El mismo indicador medido mes a mes muestra cómo evoluciona.',
      run: async c => { c.o.b = barChart(c, [82, 85, 79, 88, 91, 93].map((v, i) => ({ v, label: MONTHS[i], color: v < 85 ? COLORS.red : COLORS.green })), { x: 1.5, spacing: 1.1, maxH: 4, maxV: 100 }); await c.o.b.grow(); c.o.b.valueTags(d => `${d.v} %`); } },
    { title: 'Comparaciones en el espacio', text: 'Y permite comparar servicios u hospitales entre sí con la misma medida.',
      cam: [[2, 8, 15], [1, 2, 0]],
      run: async c => { const b2 = barChart(c, [{ v: 93, label: 'Hospital A', color: COLORS.green }, { v: 84, label: 'Hospital B', color: COLORS.orange }], { x: 1.5, z: -3.5, spacing: 2.2, maxH: 4, maxV: 100, w: 1.2, d: 1.2 }); await b2.grow(); b2.valueTags(d => `${d.v} %`); } },
    { title: 'Lo que no se mide no se controla', text: 'Toda organización necesita un sistema de indicadores para controlarse y decidir. Lo que no se mide no se puede controlar, y lo que no se controla no se puede gestionar. No se decide por intuición: los indicadores muestran los puntos problemáticos de un proceso y su evolución.',
      run: async c => { const low = c.o.b.bars[2]; c.tag(low, 'Punto problemático', 'bad', { y: low.userData.target + 0.9 }); await c.pulse(low, COLORS.red, 2); } },
  ],
};

// ---------------------------------------------------------------- 3. Cuadro de mandos
function screenWall(c, x, z) {
  const g = new THREE.Group(); g.add(M.mesh(M.G.box(6.4, 3.6, 0.2), M.mat('#1b2a30', { roughness: 0.3 }), 0, 2.6, 0));
  const vals = [0.92, 0.7, 0.86, 0.95, 0.6, 0.88];
  vals.forEach((v, i) => { const ga = M.gauge({ r: 0.55, value: v }); ga.position.set(-2.2 + (i % 3) * 2.2, i < 3 ? 1.95 : 0.2, 0.16); ga.scale.setScalar(0.9); ga.children[0].visible = false; ga.children[1].visible = false; g.add(ga); });
  c.add(g, x, 0, z); return g;
}
const ch3 = {
  title: 'El cuadro de mandos', slides: '8 a 13',
  summary: 'Qué es, para qué sirve y qué hace falta para armarlo: estrategia, sistema de indicadores y herramienta informática.',
  view: [[0, 7, 15], [0, 2.4, 0]],
  setup(c) {
    platform(c, 10);
    c.o.wall = screenWall(c, 0, -3); c.hide(c.o.wall);
    c.o.pillars = ['Estrategia', 'Sistema de indicadores', 'Herramienta informática'].map((t, i) => { const p = c.add(M.mesh(M.G.box(1.2, 3, 1.2), M.mat(['#d8dde0', '#c7d6d1', '#cfd7e6'][i])), -4.5 + i * 4.5, 1.5, 4.5); c.hide(p); p.userData.title = t; return p; });
  },
  steps: [
    { title: 'Una estructura para pilotear el servicio', text: 'El Servicio de Farmacia necesita un cuadro de mandos con indicadores estratégicos y operativos, para seguir su funcionamiento según la estrategia adoptada y conocer en cualquier momento su estado con una valoración global.', run: async c => { await c.pop(c.o.wall, 0.6); } },
    { title: 'Definición', text: 'Herramienta de gestión que recoge, organiza y presenta de forma sinóptica (clara, rápida y resumida) los indicadores de una organización, e informa su evolución. Se implementa con una aplicación informática.',
      cam: [[0, 3.5, 8], [0, 2.4, -3]], run: async c => { const gs = c.o.wall.children.slice(1); const vs = gs.map(g => g.userData.target ?? (g.userData.target = g.userData.value)); await c.par(gs.map((g, i) => c.tween(1.4, e => g.userData.set(vs[i] * e)))); } },
    { title: 'Objetivos', text: 'Desarrollar una herramienta para pilotear y seguir el funcionamiento del Servicio de Farmacia según su estrategia, y conocer su estado actual en una escala de valoración, junto con la de sus niveles estratégicos y operativos.', run: async c => { c.tag(c.o.wall, 'Pilotaje y seguimiento', 'data', { y: 4.8 }); await c.wait(0.3); } },
    { title: 'Necesidad a: estrategia', text: 'Misión: la razón de ser del servicio hoy. Visión: adónde debe llegar, ambiciosa pero realista. Valores: creencias y principios éticos que orientan la conducta. Y los factores críticos de éxito: qué se necesita para tener éxito, las áreas donde enfocarse.',
      cam: [[-4, 5, 12.5], [-3, 1.6, 4.5]],
      run: async c => { const p = c.o.pillars[0]; await c.pop(p, 0.5); c.tag(p, 'a) Estrategia', 'node', { y: 2 }); ['Misión', 'Visión', 'Valores', 'Factores críticos de éxito'].forEach((t, i) => c.tag(p, t, 'info', { y: 0.9 - i * 0.42, x: -1.3 })); await c.wait(0.3); } },
    { title: 'Necesidades b y c', text: 'b) Un sistema de indicadores que mida la implantación, el desarrollo y el seguimiento de la estrategia. c) Una herramienta informática que permita construir esa estructura completa y seguirla en el tiempo.',
      cam: [[0, 7, 19], [0, 2.2, 0.5]],
      run: async c => { for (const i of [1, 2]) { const p = c.o.pillars[i]; await c.pop(p, 0.5); c.tag(p, `${i === 1 ? 'b' : 'c'}) ${p.userData.title}`, 'node', { y: 2 }); } const roof = c.add(M.mesh(M.G.box(11, 0.3, 1.6), M.mat(COLORS.ink)), 0, 3.15, 4.5); await c.pop(roof, 0.5); c.tag(roof, 'Cuadro de mandos', 'in', { y: 0.6 }); } },
  ],
};

// ---------------------------------------------------------------- pirámide de indicadores (capítulos 4 y 5)
const PROCS = ['Recepción', 'Almacenamiento', 'Validación', 'Dispensación', 'Reenvasado'];
function pyramid(c, withPeople = false) {
  platform(c, 12);
  c.o.global = c.add(M.gauge({ r: 1.1, value: 0.88 }), 0, 3.2, -5); c.add(M.mesh(M.G.box(3, 3.2, 2), M.mat('#dfe4e1')), 0, 1.6, -5);
  c.o.proc = PROCS.map((t, i) => { const x = -8 + i * 4; const g = c.add(M.gauge({ r: 0.75, value: [0.93, 0.8, 0.9, 0.86, 0.7][i] }), x, 1.2, -0.5); c.add(M.mesh(M.G.box(2, 1.2, 1.4), M.mat('#e6eae7')), x, 0.6, -0.5); g.userData.title = t; return g; });
  c.o.ops = [];
  PROCS.forEach((t, i) => { for (let k = 0; k < 2; k++) { const x = -8.8 + i * 4 + k * 1.6; const g = c.add(M.gauge({ r: 0.45, value: 0.6 + ((i + k) % 4) * 0.1 }), x, 0, 4.2); g.scale.setScalar(0.85); c.o.ops.push({ g, i, x }); } });
  c.o.flows = [];
  c.o.ops.forEach(({ i, x }) => c.o.flows.push(c.link([x, 1.6, 3.9], [-8 + i * 4, 2.2, 0], { dashed: true, color: COLORS.teal, r: 0.03, arc: 0.6 })));
  c.o.up = PROCS.map((_, i) => c.link([-8 + i * 4, 3.4, -0.8], [0, 4.4, -4.4], { dashed: true, color: COLORS.teal, r: 0.035, arc: 1.2 }));
  [...c.o.flows, ...c.o.up].forEach(l => (l.group.visible = false));
  if (withPeople) {
    c.o.jefe = c.add(M.person('jefe'), 2.4, 0, -3.4, -0.4);
    c.o.gest = [c.add(M.person('farmaceutico'), -6.6, 0, 1.4, 0), c.add(M.person('farmaceutico'), 1.4, 0, 1.4, 0)];
    c.o.opsP = [c.add(M.person('tecnico'), -7.2, 0, 6.2, Math.PI), c.add(M.person('tecnico'), 0.8, 0, 6.2, Math.PI), c.add(M.person('tecnico'), 4.8, 0, 6.2, Math.PI)];
  }
}
const ch4 = {
  title: 'Cómo se arma el sistema de indicadores', slides: '14 a 19',
  summary: 'Indicadores de estructura, proceso y resultado; niveles operativo, de proceso y global; las cuatro características de un buen indicador y la ponderación.',
  view: [[0, 11, 17], [0, 1.5, 0]],
  setup(c) { pyramid(c); },
  steps: [
    { title: 'Qué miden', text: 'Si usamos los recursos previstos (estructura), si hacemos las actividades previstas (proceso) y si conseguimos lo que queríamos (resultados). Un indicador es una medida cuantitativa que, tomada de forma sistemática, muestra el nivel de calidad de lo que medimos.', run: async c => { ['Estructura', 'Proceso', 'Resultados'].forEach((t, i) => c.tag([-6 + i * 6, 0.3, 7.5], t, 'data', { y: 0, big: true })); await c.wait(0.4); } },
    { title: 'Indicadores operativos', text: 'Son los indicadores propiamente dichos, definidos con todas sus características. Los carga el personal que hace las actividades.', cam: [[0, 6, 12], [0, 1, 3.5]], run: async c => { for (const o of c.o.ops) { await c.pulse(o.g, COLORS.teal, 1, 0.15); } c.tag([0, 2.4, 4.2], 'Nivel operativo', 'node', { y: 0 }); } },
    { title: 'Niveles estratégicos = procesos', text: 'En este modelo cada proceso del Servicio de Farmacia es un indicador estratégico, que resume a sus indicadores operativos.',
      cam: [[0, 9, 14], [0, 1.5, 1]], run: async c => { c.o.flows.forEach(l => (l.group.visible = true)); await c.par(c.o.flows.map(l => c.packet(l.curve, { color: COLORS.teal, dur: 1.2, size: 0.1 }))); c.o.proc.forEach(g => c.tag(g, g.userData.title, 'node', { y: 2.7 })); } },
    { title: 'Indicador global', text: 'Surge de ponderar en conjunto los indicadores de proceso. La ponderación se hace en dos niveles: operativos hacia proceso, y procesos hacia el global del Servicio de Farmacia.',
      cam: [[0, 10, 15], [0, 2.5, -2]], run: async c => { c.o.up.forEach(l => (l.group.visible = true)); await c.par(c.o.up.map(l => c.packet(l.curve, { color: COLORS.yellow, dur: 1.3, size: 0.13 }))); c.tag(c.o.global, 'Indicador global', 'node', { y: 3.2 }); await c.tween(1.2, e => c.o.global.userData.set(0.4 + 0.48 * e)); } },
    { title: 'Un buen indicador', text: 'No es fácil: requiere conocer medicina, administración de salud, estadística y epidemiología. Debe cumplir al menos cuatro características: validez (mide lo que dice medir), confiabilidad (mismo resultado en iguales circunstancias), comprensibilidad y sencillez.',
      cam: [[0, 6, 12], [0, 2, 0]], run: async c => { ['Validez', 'Confiabilidad', 'Comprensibilidad', 'Sencillez'].forEach((t, i) => c.tag([-6 + i * 4, 4.2, 2.2], t, 'ok', { y: 0 })); await c.wait(0.4); } },
    { title: 'Tipos y cantidad', text: 'Pueden ser de calidad, eficiencia, eficacia, económicos o de actividad. Conviene que sean pocos pero buenos: fáciles de medir, representativos y que midan los factores críticos de éxito.', cam: [[0, 11, 17], [0, 1.5, 0]], run: async c => { c.metric('t', 'Tipos', 'Calidad, eficiencia, eficacia, económicos, actividad', 'info'); c.metric('r', 'Regla', 'Pocos pero buenos', 'ok'); await c.wait(0.3); } },
  ],
};

// ---------------------------------------------------------------- 5. Para qué sirven y quién los usa
const ch5 = {
  title: 'Para qué sirven y quién los usa', slides: '20 a 26',
  summary: 'Los objetivos de los indicadores, los tres niveles de personas que interactúan con el cuadro de mandos y qué se mide en farmacia hospitalaria.',
  view: [[0, 11, 18], [0, 1.5, 0]],
  setup(c) { pyramid(c, true); [...c.o.flows, ...c.o.up].forEach(l => (l.group.visible = true)); },
  steps: [
    { title: 'Objetivos de los indicadores', text: 'Investigar las causas de la variabilidad en la práctica clínica y reducirla, comparar profesionales y ámbitos para asegurar equidad, informar decisiones y proponer mejoras, consensuar objetivos comunes e implantar incentivos basados en la mejora de la calidad.', run: async c => { await c.wait(0.4); } },
    { title: 'Personal operativo', text: 'Las personas que hacen las actividades de cada proceso son las encargadas de introducir los valores de los indicadores operativos.',
      cam: [[0, 5, 14], [0, 1, 4.5]], run: async c => { c.o.opsP.forEach(p => c.tag(p, 'Carga los datos', 'data', { y: 2.2 })); await c.par(c.o.flows.slice(0, 6).map(l => c.packet(l.curve, { color: COLORS.teal, dur: 1.2, size: 0.1 }))); } },
    { title: 'Gestores de proceso', text: 'Cada gestor ve su indicador de proceso y los operativos que lo componen: percibe rápido la situación y la sigue.',
      cam: [[0, 7, 11], [-2, 1.5, 0]], run: async c => { c.o.gest.forEach(p => c.tag(p, 'Gestor de proceso', 'node', { y: 2.2 })); await c.pulse(c.o.proc[0], COLORS.yellow, 1); } },
    { title: 'Jefe de servicio', text: 'Con el indicador global y los de cada proceso percibe enseguida la situación del Servicio y la sigue en el tiempo.',
      cam: [[3, 7, 6], [0.5, 3, -5]], run: async c => { c.tag(c.o.jefe, 'Jefe de servicio', 'node', { y: 2.2 }); await c.par(c.o.up.map(l => c.packet(l.curve, { color: COLORS.yellow, dur: 1.2, size: 0.12 }))); } },
    { title: 'Detrás hace falta información', text: 'Para tener indicadores a tiempo hay que desarrollar sistemas de información que recojan los datos, y vigilar la calidad de las fuentes: la historia clínica y los sistemas de gestión de farmacia. Los indicadores dan información cuantitativa que detecta dónde puede haber problemas; las causas se investigan con un enfoque más cualitativo.',
      cam: [[0, 11, 18], [0, 1.5, 0]], run: async c => { const s = c.add(M.server(), 10, 0, 4); await c.pop(s, 0.5); c.tag(s, 'Sistemas de información', 'data', { y: 2.4 }); } },
    { title: '¿Qué medimos en farmacia?', text: 'Indicadores de recepción, almacenamiento, validación, dispensación, reenvasado y muchos más. El de recepción tiene su propio instructivo en la sección Documentos.', run: async c => { await c.par(c.o.proc.map(g => c.pulse(g, COLORS.yellow, 1))); } },
  ],
};

// ---------------------------------------------------------------- 6. Mejora continua
const ch6 = {
  title: 'Mejora continua', slides: '27 a 31',
  summary: 'El ciclo Planificar, Hacer, Verificar y Actuar aplicado a la prescripción, la encuesta de satisfacción, las acciones de mejora y la tabla de indicadores de gestión de stocks.',
  view: [[0, 8, 15], [0, 2, 0]],
  setup(c) {
    platform(c, 10);
    const ramp = c.add(M.mesh(M.G.box(14, 0.3, 4), M.mat('#d3d9d5')), 0, 1.2, -1); ramp.rotation.z = 0.17;
    const wheel = new THREE.Group(); const cols = [COLORS.cold, COLORS.green, COLORS.yellow, COLORS.red]; const names = ['Planificar', 'Hacer', 'Verificar', 'Actuar'];
    cols.forEach((col, i) => { const m = M.mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.5, 24, 1, false, (i * Math.PI) / 2, Math.PI / 2), M.mat(col)); m.rotation.x = Math.PI / 2; wheel.add(m); const lb = M.textPlane(names[i], 1.1, 0.35, { bg: null, size: 90, px: 256, fg: '#ffffff' }); lb.material.transparent = true; const a = (i * Math.PI) / 2 + Math.PI / 4; lb.position.set(Math.sin(a) * 0.85, Math.cos(a) * 0.85, 0.27); wheel.add(lb); });
    c.o.wheel = c.add(wheel, -5, 2.7, -1);
    c.o.wedge = c.add(M.mesh(M.G.box(0.6, 0.6, 1.2), M.mat(COLORS.ink)), -6.9, 1.2, -1);
  },
  steps: [
    { title: 'Planificar, Hacer, Verificar, Actuar', text: 'Planificar: detectar áreas de mejora y planificar acciones. Hacer: poner en marcha la intervención. Verificar: comprobar el efecto con indicadores. Actuar: decidir si se mantienen los resultados o se modifica la intervención.',
      run: async c => { await c.par(c.to(c.o.wheel, { x: -1, y: 3.4, rz: -Math.PI * 1.2 }, 2.6), c.to(c.o.wedge, { x: -2.9, y: 1.9 }, 2.6)); c.tag(c.o.wedge, 'Estandarización: no se vuelve atrás', 'info', { y: 1 }); } },
    { title: 'Otra vuelta, más arriba', text: 'Cada vuelta del ciclo sube un escalón de calidad: los indicadores muestran si la mejora se sostiene.',
      run: async c => { await c.par(c.to(c.o.wheel, { x: 3, y: 4.1, rz: -Math.PI * 2.4 }, 2.6), c.to(c.o.wedge, { x: 1.1, y: 2.6 }, 2.6)); } },
    { title: 'Escuchar al paciente', text: 'La clase muestra una encuesta de satisfacción a pacientes de farmacia y una tabla de acciones de mejora: técnicas e informáticas, de estandarización de criterios, relativas al personal, de análisis y monitorización, de logística y almacén, y de información y comunicación.',
      cam: [[6, 5, 9], [6, 1.5, 2]], run: async c => { const d = M.doc('Encuesta'); d.scale.setScalar(2.2); c.add(d, 6, 0.2, 2.5); await c.pop(d, 0.4, 2.2); c.tag(d, 'Encuesta de satisfacción', 'data', { y: 1.6 }); } },
    { title: 'Indicadores para el stock', text: 'Tabla de la clase: inversión (valor absoluto y relativo), costo financiero y de almacenaje por grupos A, B y C, rotación, flujos de entrada (frecuencia, volumen), calidad de servicio (rupturas de stock, pedidos cubiertos) y gestión de obsoletos (caducidad, valor y volumen).',
      cam: [[0, 9, 15], [0, 2, 0]], run: async c => { ['Inversión', 'Costos', 'Rotación', 'Flujos', 'Calidad de servicio', 'Obsoletos'].forEach((t, i) => c.tag([-7.5 + i * 3, 5.2, -3], t, 'money', { y: 0 })); await c.wait(0.5); } },
  ],
};

export default {
  n: 3, color: COLORS.teal, slides: 32,
  title: 'Calidad: estadísticas e indicadores',
  source: 'Clase 3 - Gestion de stock.pdf',
  summary: 'Estadística descriptiva, qué es un indicador, el cuadro de mandos y su estructura de indicadores, quién los usa y la mejora continua.',
  chapters: [ch1, ch2, ch3, ch4, ch5, ch6],
  temario: [
    { t: 'Estadística descriptiva', s: ['Tendencia central: media, mediana, moda', 'Dispersión: desvío estándar, varianza, coeficiente de variación, rango, rango intercuartil, desviación media'] },
    { t: 'Indicador', s: ['Definición', 'Lo que no se mide no se controla'] },
    { t: 'Cuadro de mandos', s: ['Definición y objetivos', 'Necesidades: estrategia (misión, visión, valores, factores críticos), sistema de indicadores, herramienta informática'] },
    { t: 'Sistema de indicadores', s: ['Estructura, proceso, resultados', 'Operativos, de proceso (estratégicos) y global; ponderación', 'Validez, confiabilidad, comprensibilidad, sencillez', 'Tipos: calidad, eficiencia, eficacia, económicos, actividad'] },
    { t: 'Uso', s: ['Objetivos de los indicadores', 'Jefe de servicio, gestores de proceso, personal operativo', 'Sistemas de información y calidad de las fuentes', 'Qué se mide en farmacia'] },
    { t: 'Mejora continua', s: ['Ciclo PDCA', 'Encuesta de satisfacción y acciones de mejora', 'Indicadores de gestión de stocks'] },
  ],
};
