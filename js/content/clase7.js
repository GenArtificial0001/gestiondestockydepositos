// Clase 7: Provisión pública de medicamentos (15 diapositivas) + lectura de Tobar (2007)
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { boardChapter, platform, node, barChart } from '../engine/kits.js';
import { smallBox } from './shared.js';
const { COLORS } = M;
const clearTags = c => c.clearTags();

function caps() { return M.building({ w: 2.2, d: 1.6, h: 1.5, cross: true, roof: COLORS.teal }); }
function hospital() { return M.building({ w: 3.6, d: 2.4, h: 2.4, cross: true, roof: COLORS.green }); }
function altaComplejidad() { const g = new THREE.Group(); g.add(M.building({ w: 3.6, d: 2.6, h: 3.6, cross: true, roof: COLORS.cold })); g.add(M.mesh(M.G.cyl(0.5, 0.5, 0.06, 20), M.mat(COLORS.red), 0, 3.72, 0)); return g; }
function ministry() { return M.building({ w: 4.4, d: 2.8, h: 2.6, columns: true, roof: COLORS.ink, label: 'Ministerio de Salud', sign: COLORS.ink }); }

// ---------------------------------------------------------------- 1. Qué es
const ch1 = boardChapter({
  title: '¿Qué es la provisión de medicamentos?', slides: '2 a 4',
  summary: 'La provisión pública significa más acceso a la salud. Definición y sus cinco componentes clave.',
  intro: { title: 'Definición', text: 'Proceso por el cual las instituciones del sistema público de salud aseguran la disponibilidad, distribución y dispensación de los medicamentos necesarios, según criterios epidemiológicos, terapéuticos y sociales, para garantizar el derecho a la salud. La provisión pública es el abastecimiento por parte del Estado, e implica planificar los recursos, hacer funcionar el sistema de suministro y evaluarlo.' },
  items: [
    { title: 'Selección de medicamentos', text: 'Basada en guías clínicas, protocolos y listados oficiales como el Formulario Terapéutico Nacional.', icon: () => M.bookIcon(COLORS.green, 'Formulario Terapéutico') },
    { title: 'Adquisición centralizada', text: 'Compras hechas por organismos públicos, como el Ministerio de Salud, para obtener mejores precios y asegurar cobertura.', icon: () => { const b = ministry(); b.scale.setScalar(0.45); return b; } },
    { title: 'Distribución logística', text: 'Transporte y entrega a hospitales, centros de atención primaria y farmacias comunitarias.', icon: () => { const t = M.truck({ label: '' }); t.scale.setScalar(0.38); return t; } },
    { title: 'Dispensación gratuita o con cobertura', text: 'A través de programas como Remediar, obras sociales o seguros públicos.', icon: () => { const g = new THREE.Group(); g.add(M.person('paciente')); const b = M.box({ w: 0.5, h: 0.32, d: 0.4, color: '#f3f6f8', band: COLORS.cold }); b.position.set(0, 0.95, 0.42); g.add(b); return g; } },
    { title: 'Monitoreo y trazabilidad', text: 'Control del uso, el consumo, los vencimientos y las devoluciones, para garantizar eficiencia y seguridad.', icon: () => M.server() },
  ],
});

// ---------------------------------------------------------------- 2. Niveles de atención
const ch2 = {
  title: 'Niveles de atención', slides: '5 y 6',
  summary: 'Primer, segundo y tercer nivel: qué hace cada uno y dónde están los medicamentos esenciales.',
  view: [[0, 10, 17], [0, 1.2, 0]],
  setup(c) {
    platform(c, 12);
    c.o.n = [node(c, caps(), -7, 0, 'Primer nivel', { r: 1.8 }), node(c, hospital(), 0, -1, 'Segundo nivel', { r: 2.4 }), node(c, altaComplejidad(), 7, -2, 'Tercer nivel', { r: 2.4, labelY: 4.6 })];
    c.o.n.forEach(n => { n.obj.visible = false; n.tag.element.style.opacity = 0; });
    c.o.pat = c.add(M.person('paciente'), -7, 0, 4, Math.PI);
  },
  steps: [
    { title: 'Primer nivel', text: 'Atención ambulatoria: atención, prevención y promoción de la salud; referente local de su comunidad. Incluye educación sanitaria, alimentación, agua potable y saneamiento, salud materno-infantil y planificación familiar, inmunizaciones, control de endemias, tratamiento de enfermedades y traumatismos comunes y disponibilidad de medicamentos esenciales.',
      run: async c => { const n = c.o.n[0]; n.tag.element.style.opacity = 1; await c.pop(n.obj, 0.5); const b = c.add(M.box({ w: 0.6, h: 0.4, d: 0.5, color: '#f3f6f8', band: COLORS.cold, label: 'Botiquín' }), -5.6, 0, 1.4); await c.pop(b, 0.4); c.tag(b, 'Medicamentos esenciales', 'cold', { y: 0.9 }); } },
    { title: 'Segundo nivel', text: 'Atención ambulatoria especializada (neurología, traumatología, cardiología) e internación en clínica médica, pediatría, cirugía general, guardia y maternidad. Hospitales generales, regionales y maternidades.', run: async c => { const n = c.o.n[1]; n.tag.element.style.opacity = 1; await c.pop(n.obj, 0.5); } },
    { title: 'Tercer nivel', text: 'Último nivel de referencia por su alta complejidad médica y tecnológica: internación y especialidades específicas, estudios complejos, terapia intensiva y unidades coronarias.', run: async c => { const n = c.o.n[2]; n.tag.element.style.opacity = 1; await c.pop(n.obj, 0.5); } },
    { title: 'La derivación', text: 'El paciente entra por el primer nivel y, si hace falta, se lo deriva a mayor complejidad.', run: async c => { await c.path(c.o.pat, [[-3, 3], [0, 1.8]], 3); await c.path(c.o.pat, [[4, 1.5], [6.5, 0.8]], 3); } },
  ],
};

// ---------------------------------------------------------------- 3. Legislación
const LAWS = [
  ['Producción y provisión pública', COLORS.green, [['Ley 23.660 (1989)', 'Obras sociales: provisión de medicamentos a afiliados'], ['Decreto 1172/2003', 'Crea el Programa Remediar'], ['Ley 26.567 (2009)', 'La diapositiva dice que crea el PMO (ver nota)'], ['Ley 26.688 (2011)', 'Producción pública de interés nacional; red de laboratorios públicos'], ['Ley 27.113', 'Fortalece los laboratorios públicos (ANLAP)'], ['Decreto 795/2015', 'Reglamenta el funcionamiento de la ANLAP']]],
  ['Control sanitario', COLORS.rack, [['Ley 16.463 (1964)', 'Base del control estatal de medicamentos'], ['Decretos 9763/1964 y 150/1992', 'Reglamentan la 16.463; condiciones de venta']]],
  ['Acceso y uso racional', COLORS.orange, [['Ley 25.649 (2002)', 'Prescripción por nombre genérico (DCI)'], ['Ley 26.912', 'La diapositiva la asocia a reacciones adversas (ver nota)']]],
  ['Expendio, distribución y trazabilidad', COLORS.purple, [['Ley 17.565', 'Ley de farmacias: sólo un farmacéutico al frente de la dispensación'], ['Disposición ANMAT 3683/2011', 'Sistema Nacional de Trazabilidad de Medicamentos']]],
  ['Prescripción y dispensación digital', COLORS.teal, [['Ley 27.553', 'Recetas electrónicas o digitales y teleasistencia (ver nota sobre el año)']]],
];
const ch3 = {
  title: 'Legislación', slides: '7 a 9',
  summary: 'El entramado de leyes que regula la producción, el control, el uso racional, el expendio y la prescripción digital de medicamentos.',
  notes: '<p><strong>Ojo con tres datos de la diapositiva.</strong></p><p>La Ley 26.567 (2009) no crea el PMO: modificó la Ley de Farmacias 17.565 para que la venta de medicamentos, incluso los de venta libre, se haga sólo en farmacias habilitadas.</p><p>La Ley 27.553 se sancionó en julio de 2020, no en 2022.</p><p>La Ley 26.912 corresponde, hasta donde pudimos ver, al régimen de prevención del dopaje en el deporte; no está confirmado. Conviene consultarlo con el docente antes del examen.</p>',
  view: [[0, 8, 15], [0, 1.2, 0]],
  setup(c) { platform(c, 11); c.o.shelf = c.add(M.rack({ bays: 5, levels: 1, bw: 2.6, d: 0.9, lh: 0.6, base: 0.5 }), 0, 0, -1); },
  steps: LAWS.map(([group, col, laws], gi) => ({
    title: group, text: laws.map(([l, d]) => `${l}: ${d}.`).join(' '),
    cam: [[-5.2 + gi * 2.6, 3.4, 5], [-5.2 + gi * 2.6, 1.1, -1]],
    run: async c => {
      const x0 = -5.2 + gi * 2.6;
      c.tag([x0, 2.4, -1], group, 'node', { y: 0 });
      for (let k = 0; k < laws.length; k++) { const b = M.bookIcon(col, laws[k][0]); b.position.set(x0 - 0.9 + k * 0.3, 0.6, -1); b.scale.setScalar(0.95); c.world.add(b); await c.pop(b, 0.25, 0.95); c.tag(b, laws[k][0], /nota/.test(laws[k][1]) ? 'warn' : 'info', { y: 1.4 + k * 0.38, x: 0.4 }); }
    },
  })),
};

// ---------------------------------------------------------------- 4. Cómo se realiza
const PROC = ['Planificación', 'Presupuesto', 'Adquisición', 'Almacenamiento', 'Distribución', 'Dispensación', 'Monitoreo y evaluación'];
const ch4 = {
  title: 'Metodologías y cómo se realiza la provisión', slides: '10 y 11',
  summary: 'Compras centralizadas, licitaciones públicas, distribución por niveles y programas específicos; y las siete etapas del proceso.',
  view: [[0, 15, 19], [0, 0.5, 0]],
  setup(c) {
    platform(c, 14);
    c.o.min = node(c, ministry(), 0, -8, 'Nación', { r: 2.8, labelY: 3.8 });
    c.o.dep = node(c, M.rack({ bays: 2, levels: 3, bw: 1.6 }), 0, -3, 'Depósito central', { r: 2 });
    c.o.prov = [-7, 0, 7].map((x, i) => node(c, M.building({ w: 2.6, d: 1.8, h: 1.8, roof: COLORS.orange }), x, 2, `Provincia ${i + 1}`, { r: 1.6 }));
    c.o.efect = [[-9, 7.5, 'h'], [-5, 7.5, 'c'], [-1.5, 7.5, 'c'], [1.5, 7.5, 'h'], [5, 7.5, 'c'], [9, 7.5, 'c']].map(([x, z, k]) => { const o = k === 'h' ? hospital() : caps(); o.scale.setScalar(0.7); return c.add(o, x, 0, z); });
  },
  steps: [
    { title: 'Metodologías', text: 'Compras centralizadas: el Estado compra a gran escala para mejores precios y abastecimiento. Licitaciones públicas: convocatorias transparentes para elegir proveedores. Distribución por niveles: nacional, provincial y municipal. Programas específicos: Remediar, Plan Materno Infantil, Programa Nacional de VIH/SIDA, cada uno con sus características.', run: async c => { c.tag(c.o.min.obj, 'Licitación pública', 'money', { y: 4.4 }); const ps = [-4, 0, 4].map(x => c.add(M.person('proveedor'), x, 0, -11.5)); await c.par(ps.map(p => c.path(p, [[p.position.x * 0.3, -10]], 2))); } },
    ...PROC.map((t, i) => ({
      title: t,
      text: ['Se definen las necesidades según estudios epidemiológicos y el perfil de la población.', 'Se asignan los recursos financieros para comprar.', 'Se compra por licitación pública o compra directa.', 'Los medicamentos se guardan en depósitos que cumplen las condiciones de conservación.', 'Se distribuyen a los distintos niveles del sistema de salud.', 'Se entregan a los pacientes en hospitales, centros de salud o farmacias.', 'Se sigue la provisión para identificar y corregir problemas.'][i],
      run: async c => {
        c.metric('e', 'Etapa', `${i + 1}. ${t}`, 'info');
        if (i === 0) { const d = c.add(M.desk('Epidemiología'), 3.2, 0, -8, 0); await c.pop(d, 0.4); }
        if (i === 1) { const co = c.add(M.coins(9), -3, 0, -7); await c.pop(co, 0.4); }
        if (i === 2) { const l = c.link([0, 1, -6.8], [0, 1, -4.2], { r: 0.07 }); await c.packet(l.curve, { obj: smallBox(), dur: 1 }); }
        if (i === 3) { await c.pulse(c.o.dep.obj, COLORS.yellow, 2); }
        if (i === 4) { await c.par(c.o.prov.map(p => { const l = c.link([0, 0.6, -2], [p.x, 0.6, p.z - 1], { r: 0.07, color: COLORS.orange }); return c.packet(l.curve, { obj: smallBox(), dur: 1.4 }); })); await c.par(c.o.efect.map((e, k) => { const p = c.o.prov[Math.floor(k / 2)]; const l = c.link([p.x, 0.5, p.z + 1], [e.position.x, 0.5, e.position.z - 1], { r: 0.05, color: COLORS.green }); return c.packet(l.curve, { obj: smallBox(), dur: 1.2 }); })); }
        if (i === 5) { const pat = c.add(M.person('paciente'), -5, 0, 10, Math.PI); await c.path(pat, [[-5, 8.6]], 1.5); c.tag(pat, 'Recibe gratis', 'ok', { y: 2.2 }); }
        if (i === 6) { const l = c.link([5, 2, 7], [1.6, 2.4, -8], { dashed: true, color: COLORS.teal, r: 0.04, arc: 3 }); await c.packet(l.curve, { color: COLORS.teal, dur: 2 }); }
      },
    })),
  ],
};

// ---------------------------------------------------------------- 5. Desafíos
const ch5 = boardChapter({
  title: 'Desafíos', slides: '12',
  summary: 'Lo que hace difícil la provisión pública.',
  items: [
    { title: 'Financiamiento', text: 'Garantizar recursos suficientes para comprar y distribuir medicamentos.', icon: () => M.coins(10), kind: 'money' },
    { title: 'Logística', text: 'Asegurar la cadena de frío y que los medicamentos lleguen a zonas alejadas.', icon: () => { const g = new THREE.Group(); const s = M.snowflake(); s.position.y = 1.2; g.add(s); return g; }, kind: 'cold' },
    { title: 'Disponibilidad', text: 'Prevenir la falta de stock de medicamentos esenciales.', icon: () => M.bin({ label: 'Esenciales' }) },
    { title: 'Control de precios', text: 'Regular el mercado farmacéutico para evitar precios abusivos.', icon: () => { const g = new THREE.Group(); const s = M.shield(); s.position.y = 1.0; g.add(s); return g; } },
    { title: 'Equidad', text: 'Acceso igualitario a medicamentos de calidad para toda la población.', icon: () => M.people(['paciente', 'enfermera', 'paciente']) },
  ],
});

// ---------------------------------------------------------------- 6. Política nacional y Remediar
const REM = [['Músculo-esquelético', 24.4], ['Cardiovascular', 15.9], ['Respiratorio', 10.7], ['Antiinfecciosos', 10.5], ['Sistema nervioso', 10.1], ['Digestivo y metabolismo', 9.8], ['Sangre', 6.1], ['Dermatológicos', 5.2], ['Antiparasitarios', 3.9]];
const ch6 = {
  title: 'Política Nacional de Medicamentos y Remediar', slides: '13 a 15',
  summary: 'Los objetivos de la política nacional y cómo funciona Remediar: qué traen los botiquines y su rol como operador logístico.',
  view: [[0, 9, 16], [0, 1.5, 0]],
  setup(c) { platform(c, 12); },
  steps: [
    { title: 'Objetivos de la política', text: 'Acceso: disponibilidad y asequibilidad de los medicamentos esenciales. Calidad: seguridad y eficacia de los fármacos. Uso racional: promover un uso terapéuticamente racional y económicamente eficiente.', run: async c => { ['Acceso', 'Calidad', 'Uso racional'].forEach((t, i) => { const p = c.add(M.pedestal(), -5 + i * 5, 0, -2); c.tag(p, t, 'node', { y: 1, big: true }); }); await c.wait(0.4); } },
    { title: 'Actuación en dos frentes', text: 'Los componentes de la política de medicamentos (diseño, implementación y evaluación de estrategias) y las sinergias entre la industria, el sistema científico-tecnológico y salud (investigación, desarrollo y producción de tecnologías sanitarias).', run: async c => { c.link([-4, 1, 2], [4, 1, 2], { r: 0.07, color: COLORS.purple, arrow: false }); c.tag([-4, 1.4, 2], 'Componentes de la política', 'info', { y: 0 }); c.tag([4, 1.4, 2], 'Sinergias industria, ciencia y salud', 'info', { y: 0 }); await c.wait(0.4); } },
    { title: 'Qué traen los botiquines de Remediar', text: 'Más de la mitad de los botiquines son medicamentos para el sistema músculo-esquelético (ibuprofeno pediátrico y de adultos), cardiovascular y respiratorio. Los antiinfecciosos y los del sistema nervioso central suman otro 20 %.',
      cam: [[0, 8, 14], [0, 2, 3]],
      run: async c => { clearTags(c); const b = barChart(c, REM.map(([t, v], i) => ({ v, label: t, color: i < 3 ? COLORS.cold : i < 5 ? COLORS.purple : '#9fb3bd' })), { z: 3, spacing: 1.45, maxH: 4.4, maxV: 25, w: 0.9, d: 0.9 }); await b.grow(1.4); b.valueTags(d => `${d.v} %`); } },
    { title: 'Remediar como operador logístico', text: 'Remediar se consolida como operador logístico del Ministerio: también envía insumos de otras direcciones (salud sexual y reproductiva, VIH, ITS, hepatitis y TBC; en 2021 se sumaron cannabis medicinal y terapia intensiva). En la pandemia 2020 a 2021 su capacidad logística sirvió para enviar jeringas para las vacunas COVID y elementos de protección a todo el país.',
      cam: [[0, 12, 18], [0, 1, 0]],
      run: async c => { const t = c.add(M.truck({ label: 'Remediar', stripe: COLORS.cold }), -14, 0, -6, Math.PI / 2); t.scale.setScalar(0.7); await c.to(t, { x: 14 }, 4, 'inOut'); } },
  ],
};

// ---------------------------------------------------------------- 7. Lectura: Tobar
const ch7 = {
  title: 'Lectura: provisión pública en América Latina (Tobar, 2007)', slides: 'documento complementario',
  summary: 'Las funciones del Estado, los tres modelos de provisión pública, el ciclo de gestión del suministro y por qué se pierde tanto.',
  view: [[0, 12, 18], [0, 1, 0]],
  setup(c) { platform(c, 13); },
  steps: [
    { title: 'Tres funciones del Estado', text: 'Regular (corregir las fallas del mercado con normas, controles y sanciones, priorizando el acceso equitativo), informar (reducir asimetrías de información, por ejemplo con información independiente para prescriptores) y proveer (porque aún con un mercado perfecto habría quien no puede comprar).', run: async c => { ['Regular', 'Informar', 'Proveer'].forEach((t, i) => { const p = c.add(M.pedestal(), -5 + i * 5, 0, -4); c.tag(p, t, 'node', { y: 1, big: true }); }); await c.wait(0.4); } },
    { title: 'Tres modelos de provisión pública', text: 'Según quién produce y quién usa: compras públicas (produce el mercado, usa el Estado), farmacias oficiales (vende el Estado a la población) y producción pública (produce el Estado). La farmacia comercial, donde produce y compra el mercado, no es provisión pública.',
      run: async c => { const m = [['Compras públicas', () => M.coins(8)], ['Farmacias oficiales', () => M.building({ w: 2.4, d: 1.6, h: 1.6, cross: true, roof: COLORS.cold })], ['Producción pública', () => M.unidoseMachine()]]; m.forEach(([t, f], i) => { const o = f(); c.add(o, -6 + i * 6, 0, 1); c.tag(o, t, 'info', { y: 2.4 }); }); await c.wait(0.4); } },
    { title: 'Cuánto se pierde', text: 'Según Management Sciences for Health, de un millón de dólares en medicamentos sólo unos 300 mil se traducen en beneficio terapéutico. Mala selección, mala cuantificación, precios altos, mala calidad, robos, mal almacenamiento, vencimientos y mal uso se llevan el 70 %; con un gran esfuerzo de gestión se puede bajar al 40 %.',
      cam: [[0, 8, 14], [0, 2, 4]], run: async c => { const b = barChart(c, [{ v: 100, label: 'Inversión', color: '#b9c2c0' }, { v: 70, label: 'Pérdidas sin gestión', color: COLORS.red }, { v: 40, label: 'Pérdidas con gestión', color: COLORS.orange }, { v: 30, label: 'Beneficio real', color: COLORS.green }], { z: 5, spacing: 2, maxH: 4, maxV: 100, w: 1.2, d: 1.2 }); await b.grow(1.2); b.valueTags(d => `${d.v} %`); } },
    { title: 'El ciclo de gestión del suministro', text: 'Selección, adquisición, distribución y uso. En la distribución hay tres modelos: integrar compra y entrega (el proveedor entrega en cada servicio), distribución directa del financiador (lo más común y lo que más pierde por vencimientos, robos y roturas) o tercerizar en un operador logístico, que repone por insumo o por kits.',
      cam: [[0, 12, 18], [0, 1, 0]],
      run: async c => { clearTags(c); const ring = c.add(M.mesh(new THREE.TorusGeometry(4, 0.12, 8, 80), M.mat(COLORS.green)), 0, 0.1, -9); ring.rotation.x = Math.PI / 2; ['Selección', 'Adquisición', 'Distribución', 'Uso'].forEach((t, i) => { const a = -Math.PI / 2 + i * (Math.PI / 2); c.tag([Math.cos(a) * 4, 0.6, -9 + Math.sin(a) * 4], t, 'node', { y: 0 }); }); const tok = c.add(smallBox(), 0, 0.3, -13); await c.tween(3, e => { const a = -Math.PI / 2 + e * Math.PI * 2; tok.position.set(Math.cos(a) * 4, 0.3, -9 + Math.sin(a) * 4); }); } },
    { title: 'Utilización y conclusiones', text: 'La utilización tiene tres instancias: prescripción (la receta permite verificar protocolos y el uso de la DCI), dispensación (parte de la atención farmacéutica) y consumo (lo clave es la adherencia). El autor concluye que reformar la asistencia médica sin desarrollar la asistencia farmacéutica fue un error, y que la provisión para atención primaria puede reformar el modelo de atención. Ejemplo: con los botiquines de Remediar las consultas en los centros de atención primaria subieron un 50 % en su primer año (2003).', run: async c => { const k = c.add(caps(), 9, 0, -9); c.tag(k, '+50 % de consultas', 'ok', { y: 2.4 }); await c.pop(k, 0.4); } },
  ],
};

export default {
  n: 7, color: COLORS.cold, slides: 15,
  title: 'Provisión pública de medicamentos',
  source: 'Clase 7 - Provision de medicamentos.pdf y Provision_Publica_de_Medicamentos_para_A.pdf',
  summary: 'Qué es la provisión pública, los niveles de atención, la legislación, cómo se realiza, sus desafíos, la Política Nacional de Medicamentos con Remediar, y la lectura de Tobar.',
  chapters: [ch1, ch2, ch3, ch4, ch5, ch6, ch7],
  temario: [
    { t: 'Provisión de medicamentos', s: ['Definición y provisión pública', 'Componentes: selección, adquisición centralizada, distribución, dispensación, monitoreo'] },
    { t: 'Niveles de atención', s: ['Primer, segundo y tercer nivel'] },
    { t: 'Legislación', s: ['Producción y provisión pública', 'Control sanitario', 'Acceso y uso racional', 'Expendio, distribución y trazabilidad', 'Prescripción digital'] },
    { t: 'Metodologías y proceso', s: ['Compras centralizadas, licitaciones, distribución por niveles, programas', 'Planificación, presupuesto, adquisición, almacenamiento, distribución, dispensación, monitoreo'] },
    { t: 'Desafíos', s: ['Financiamiento, logística, disponibilidad, precios, equidad'] },
    { t: 'Política Nacional de Medicamentos', s: ['Acceso, calidad, uso racional', 'Remediar: botiquines y operador logístico'] },
    { t: 'Lectura: Tobar (2007)', s: ['Regular, informar, proveer', 'Compras públicas, farmacias oficiales, producción pública', 'Ciclo selección, adquisición, distribución, uso'] },
  ],
};
