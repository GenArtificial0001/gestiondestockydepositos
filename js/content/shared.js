// Escenas compartidas entre clases.
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { node, platform } from '../engine/kits.js';
const { COLORS } = M;

/** Letra H en 3D */
export function letterH(color = COLORS.ink) {
  const g = new THREE.Group();
  g.add(M.mesh(M.G.box(0.5, 3, 0.5), M.mat(color), -0.8, 1.5, 0));
  g.add(M.mesh(M.G.box(0.5, 3, 0.5), M.mat(color), 0.8, 1.5, 0));
  g.add(M.mesh(M.G.box(1.2, 0.45, 0.5), M.mat(color), 0, 1.5, 0));
  return g;
}

/** Diagrama H (Temes Montes, reconstruido): actores del circuito y flujos. */
export function diagramH(c, o = {}) {
  platform(c, 14);
  c.o.hosp = c.add(M.floorZone(19, 13.5, COLORS.ink, 'Hospital', { fill: 0.04, dashed: false }), 0.5, 0, 1.6);
  const ring = c.add(M.mesh(new THREE.TorusGeometry(8.3, 0.05, 6, 120), M.mat('#6b7f80')), 3.3, 0.03, -0.4); ring.rotation.x = Math.PI / 2; ring.castShadow = false;
  c.o.H = c.add(letterH(), 11.3, 0, 3);
  const n = {};
  n.prov = node(c, M.building({ w: 3.6, d: 2.2, h: 2.0, roof: COLORS.purple }), 3.3, -7.6, 'Proveedores', { r: 2.3 });
  const compras = new THREE.Group(); compras.add(M.desk('Compras')); const adm = M.person('admin'); adm.position.set(0, 0, -0.75); compras.add(adm);
  n.compras = node(c, compras, -6, -3.6, 'Compras', { ry: 0 });
  n.farm = node(c, M.building({ w: 2.8, d: 2.0, h: 2.0, cross: true, roof: COLORS.green }), 0, 0.4, 'Farmacia', { r: 1.9 });
  const alm = M.rack({ bays: 1, levels: 3, bw: 2.0 });
  n.alm = node(c, alm, 6.6, 0.4, 'Almacenes', { r: 1.9 });
  const uni = new THREE.Group(); uni.add(M.bed()); const nurse = M.person('enfermera'); nurse.position.set(1.2, 0, 0.2); nurse.rotation.y = -Math.PI / 2; uni.add(nurse);
  n.uni = node(c, uni, 3.3, 6.4, 'Unidades / Servicios', { ry: Math.PI / 2, r: 2.0 });
  c.o.n = n;
  const Y = 0.55, YI = 1.3;
  const e = {};
  e.provFarm = c.link([2.4, Y, -6.2], [0.6, Y, -1.0], { color: COLORS.ink, r: 0.07 });
  e.provAlm = c.link([4.3, Y, -6.2], [6.2, Y, -1.0], { color: COLORS.ink, r: 0.07 });
  e.farmUni = c.link([0.6, Y, 1.8], [2.4, Y, 5.0], { color: COLORS.ink, r: 0.07 });
  e.almUni = c.link([6.2, Y, 1.8], [4.3, Y, 5.0], { color: COLORS.ink, r: 0.07 });
  e.uniCompras = c.link([1.6, YI, 6.4], [-5.6, YI, -2.2], { dashed: true, color: COLORS.cold, r: 0.045, arc: 1.2 });
  e.farmCompras = c.link([-1.2, YI, -0.2], [-4.8, YI, -3.0], { dashed: true, color: COLORS.cold, r: 0.045, arc: 0.6 });
  e.almCompras = c.link([5.4, YI, -0.6], [-4.6, YI, -3.6], { dashed: true, color: COLORS.cold, r: 0.045, arc: 1.6 });
  e.comprasProv = c.link([-5.4, YI, -4.6], [1.4, YI, -7.8], { dashed: true, color: COLORS.cold, r: 0.045, arc: 1.0 });
  e.uniFarm = c.link([2.0, YI, 5.0], [0.4, YI, 1.8], { dashed: true, color: COLORS.cold, r: 0.045, arc: 0.5 });
  e.uniAlm = c.link([4.6, YI, 5.0], [6.4, YI, 1.8], { dashed: true, color: COLORS.cold, r: 0.045, arc: 0.5 });
  e.farmProv = c.link([0.2, YI, -1.0], [2.2, YI, -6.0], { dashed: true, color: COLORS.cold, r: 0.045, arc: 0.6 });
  e.almProv = c.link([6.8, YI, -1.0], [4.6, YI, -6.0], { dashed: true, color: COLORS.cold, r: 0.045, arc: 0.6 });
  c.o.e = e;
  const solid = ['provFarm', 'provAlm', 'farmUni', 'almUni'];
  Object.entries(e).forEach(([k, v]) => { v.group.visible = !!o.showAll || (o.showSolid && solid.includes(k)); });
  c.o.bands = [];
  return { n, e };
}
export function smallBox(color = COLORS.cardboard) { return M.box({ w: 0.42, h: 0.3, d: 0.36, color }); }
export function dataDoc(color = COLORS.cold) { const d = M.doc('Pedido', { color }); d.scale.setScalar(0.9); return d; }

/** Leyenda de flujos del diagrama H */
export function legendH(c, x = -10.5, z = 9) {
  c.link([x, 0.3, z], [x + 2, 0.3, z], { color: COLORS.ink, r: 0.06 });
  c.tag([x + 2.3, 0.3, z], 'Flujo de materiales', 'axis', { y: 0 }).element.classList.add('tag--right');
  c.link([x + 6, 0.3, z], [x + 8, 0.3, z], { color: COLORS.cold, r: 0.045, dashed: true });
  c.tag([x + 8.3, 0.3, z], 'Flujo de información', 'axis', { y: 0 }).element.classList.add('tag--right');
}

/** Depósito con escena de actividad continua (para la portada). */
export function stockLabel(name, lote, vto) { return [name, `Lote ${lote}  Vto ${vto}`]; }

/** Modelo del queso suizo: rebanadas en fila sobre el eje x. aligned=true alinea los agujeros. */
export function swissCheese(c, names, o = {}) {
  const slices = names.map((n, i) => {
    const holes = [{ x: 0.3, y: 1.2, r: 0.32 }, { x: -0.6, y: 0.6 + (i % 2) * 0.9, r: 0.22 }, { x: 0.7, y: 2.0 - (i % 3) * 0.3, r: 0.18 }];
    if (!o.aligned) holes[0] = { x: [0.3, -0.5, 0.6, -0.2][i % 4], y: [1.2, 1.7, 0.8, 1.5][i % 4], r: 0.32 };
    const s = M.cheeseSlice(holes, { color: o.color || COLORS.yellow });
    s.rotation.y = Math.PI / 2; const x = (o.x0 ?? -4.5) + i * (o.gap ?? 3); const z = o.z || 0;
    c.add(s, x, 0.3, z, Math.PI / 2);
    c.tag([x, 2.9, z], n, 'node', { y: 0 });
    return s;
  });
  return slices;
}
