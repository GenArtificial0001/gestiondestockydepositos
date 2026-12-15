// Registro de contenido: clases, documentos, escena de portada y temas de examen.
import * as M from '../engine/models.js';
import { depotBase, fillRack } from '../engine/kits.js';
import { smallBox } from './shared.js';
import clase1 from './clase1.js';
import clase2 from './clase2.js';
import clase3 from './clase3.js';
import clase4 from './clase4.js';
import clase5 from './clase5.js';
import clase6 from './clase6.js';
import clase7 from './clase7.js';
import clase8 from './clase8.js';
import recepcion from './doc-recepcion.js';
import { FUENTES } from './fuentes.js';
import { GLOSARIO } from './glosario.js';
import { EXAMENES, TIPOS } from './parciales.js';

export const CLASES = [clase1, clase2, clase3, clase4, clase5, clase6, clase7, clase8];
export const DOCS = [recepcion];
export { GLOSARIO, EXAMENES, TIPOS };

// Cita del PDF de cada paso (ver build/fuentes_src.py): step.src = [{c, p, q, img?}, {own}]
CLASES.forEach(cl => cl.chapters.forEach((ch, ci) => ch.steps.forEach((st, si) => { st.src = FUENTES[cl.n]?.[ci]?.[si] || null; })));
DOCS.forEach(d => d.chapters.forEach((ch, ci) => ch.steps.forEach((st, si) => { st.src = FUENTES.R?.[ci]?.[si] || null; })));

export const EXAMEN = [
  { text: 'Tipos de stock: físico, neto, disponible y óptimo (completar con distractores)', href: '#/clase/1/10' },
  { text: 'Stock de seguridad y punto de pedido: definición y fórmula', href: '#/clase/1/9' },
  { text: 'Factores controlables y no controlables', href: '#/clase/1/4' },
  { text: 'Aprovisionamiento por períodos fijos y por punto de pedido (riesgo de quiebre ante picos)', href: '#/clase/2/4' },
  { text: 'Compras centralizadas y descentralizadas: ventajas y desventajas', href: '#/clase/2/6' },
  { text: 'Incorporar un insumo nuevo al catálogo y etapas de la adquisición', href: '#/clase/2/5' },
  { text: 'Orden de compra y remito: quién emite cada uno y qué contienen', href: '#/clase/2/7' },
  { text: 'Cuadro de mando: qué es, objetivos de los indicadores, características y ejemplos para almacenamiento', href: '#/clase/3/5' },
  { text: 'Recepción con problemas: remito que no coincide, falta de espacio, cadena de frío rota', href: '#/doc/recepcion/1' },
  { text: 'Aspectos y características físicas del almacenamiento', href: '#/clase/4/2' },
  { text: 'Rangos de temperatura (insulina en heladera de 2 a 8 °C)', href: '#/clase/4/4' },
  { text: 'Índice de rotación y rotura de stock', href: '#/clase/4/5' },
  { text: 'Sistema de información hospitalaria: definición, tipos de información y ventajas', href: '#/clase/5/2' },
  { text: 'Subprocesos de la logística intrahospitalaria y su objetivo', href: '#/clase/6/2' },
  { text: 'Rol y funciones del técnico en farmacia hospitalaria', href: '#/clase/8/7' },
];

// Portada: depósito con actividad continua
export const ambient = {
  title: 'Depósito',
  view: [[10, 15, 21], [-3, 0, 0]],
  steps: [],
  setup(c) {
    depotBase(c);
    fillRack(c, c.o.racks[0], 16); fillRack(c, c.o.racks[1], 11, { box: k => (k % 4 === 0 ? { band: M.COLORS.cold } : {}) });
    c.o.truck = c.add(M.truck({ label: 'Droguería' }), -34, 0, 0, -Math.PI / 2);
    c.o.worker = c.add(M.person('operario'), -7, 0, 1.5, Math.PI / 2);
    c.o.nurse = c.add(M.person('enfermera'), 12, 0, -1.2, -Math.PI / 2);
    c.o.tec = c.add(M.person('tecnico'), -5.6, 0, 4.6, 0);
    c.o.pal = c.add(M.palletLoad(8), -8.8, 0, -1.4);
  },
  autostart(c) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { c.o.truck.position.x = -13.2; return; }
    const t = c.o.truck;
    (async () => {
      while (c.alive) {
        t.position.x = -34; t.userData.door.rotation.y = 0;
        await c.to(t, { x: -13.2 }, 5, 'out'); await c.to(t.userData.door, { ry: -1.9 }, 0.9);
        await c.wait(9); await c.to(t.userData.door, { ry: 0 }, 0.9); await c.to(t, { x: -36 }, 5, 'in'); await c.wait(3);
      }
    })();
    const w = c.o.worker;
    (async () => {
      let k = 0;
      while (c.alive) {
        await c.path(w, [[-7.6, -0.6]], 1.6);
        const b = smallBox(k % 3 === 0 ? '#d3b07c' : M.COLORS.cardboard); c.carry(w, b);
        await c.path(w, [[-3, -0.4], [0.2, -1.6], [1.5 + (k % 3) * 1.4, -1.6]], 1.5);
        const rack = c.o.racks[1]; const slot = rack.userData.slot(k % 3, 3, 1, 3);
        await c.drop(b, slot.x, slot.y, slot.z, 0.5, rack);
        await c.wait(1.2); await c.vanish(b, 0.3);
        await c.path(w, [[-2, 1.6], [-7, 1.5]], 1.6); k++;
      }
    })();
    const n = c.o.nurse;
    (async () => {
      while (c.alive) {
        await c.path(n, [[4.9, -1.6]], 1.4); await c.wait(0.8);
        const b = smallBox(); c.carry(n, b);
        await c.path(n, [[9.5, -1.2], [12.5, -1.2]], 1.4); await c.vanish(b, 0.3); await c.wait(1.5);
      }
    })();
    const tec = c.o.tec;
    (async () => { while (c.alive) { await c.path(tec, [[-3.6, 4.6], [-3.6, 2.4], [-1, 2.4]], 1.2); await c.wait(1.5); await c.path(tec, [[-3.6, 2.4], [-3.6, 4.6], [-5.6, 4.6]], 1.2); await c.face(tec, -5.6, 3); await c.wait(3); } })();
  },
};
