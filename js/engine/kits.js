// Kits reutilizables para armar capítulos rápido.
import * as THREE from 'three';
import * as M from './models.js';
const { COLORS } = M;

// ---------------------------------------------------------------------------
// Plataforma neutra para escenas conceptuales
export function platform(c, r = 12, color = '#e9ece6') {
  const disk = M.mesh(new THREE.CylinderGeometry(r, r + 0.3, 0.25, 64), M.mat(color, { roughness: 0.95 }), 0, -0.12, 0);
  disk.castShadow = false; c.add(disk);
  const ring = M.mesh(new THREE.TorusGeometry(r + 0.15, 0.04, 6, 96), M.mat(COLORS.ink), 0, 0.01, 0); ring.rotation.x = Math.PI / 2; c.add(ring);
  return disk;
}

// ---------------------------------------------------------------------------
// Capítulo de "tablero": cada ítem es un objeto 3D sobre un pedestal.
// items: [{ icon: () => Object3D, title, text, kind, scale }]
export function boardChapter(def) {
  const items = def.items; const n = items.length;
  const cols = def.cols || (n <= 4 ? n : Math.ceil(n / 2)); const rows = Math.ceil(n / cols);
  const sx = 3.8, sz = 4.4; const pos = [];
  for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), cI = i % cols; const inRow = Math.min(cols, n - r * cols); pos.push([(cI - (inRow - 1) / 2) * sx, (r - (rows - 1) / 2) * sz]); }
  const extent = Math.max(...pos.map(p => Math.hypot(p[0], p[1]))) + 3;
  const dist = Math.max(cols * sx * 0.95, rows * sz * 1.5) + 6;
  const overview = def.view || [[0, dist * 0.62, dist * 0.95], [0, 0.8, 0.4]];
  const steps = [];
  if (def.intro) steps.push({ title: def.intro.title, text: def.intro.text, cam: overview, run: def.intro.run });
  items.forEach((it, i) => {
    const [x, z] = pos[i];
    steps.push({
      title: it.title, text: it.text,
      cam: [[x * 0.6, 4.8, z + 7.2], [x, 1.4, z]],
      run: async c => {
        const ob = c.o.items[i];
        await c.pop(ob, 0.55, it.scale || 1);
        c.o.tags[i] = c.tag(c.o.peds[i], it.title, it.kind || 'info', { y: 3.0 + (i % 2) * 0.75, sub: it.sub });
        if (it.run) await it.run(c, ob);
        else await c.pulse(ob, it.color || '#f2c230', 1, 0.4);
      },
    });
  });
  if (def.outro !== false) steps.push({ title: def.outro?.title || 'Todo junto', text: def.outro?.text || 'Repasá el conjunto: girá la escena con el mouse o el dedo para verlo desde otro ángulo.', cam: overview, run: def.outro?.run });
  return {
    ...def, view: overview, steps,
    setup(c) {
      platform(c, extent);
      c.o.items = []; c.o.peds = []; c.o.tags = [];
      items.forEach((it, i) => {
        const [x, z] = pos[i];
        const ped = c.add(M.pedestal(it.ped || COLORS.paper), x, 0, z); c.o.peds.push(ped);
        const num = M.textPlane(String(i + 1), 0.6, 0.6, { size: 150, px: 128, bg: COLORS.ink, fg: '#ffffff' });
        num.rotation.x = -Math.PI / 2; num.position.set(x, 0.31, z + 0.6); c.world.add(num);
        const ob = it.icon(); ob.position.set(x, it.y ?? 0.3, z);
        c.world.add(ob); c.hide(ob); c.o.items.push(ob);
        if (it.spin !== false) c.loop((dt) => { if (ob.visible) ob.rotation.y += dt * 0.35; });
      });
      if (def.extra) def.extra(c);
    },
  };
}

// ---------------------------------------------------------------------------
// Depósito base (planta 22 x 14). Entrada por la izquierda (x=-11), salida por la derecha.
export function depotBase(c, o = {}) {
  const W = o.w || 22, D = o.d || 14;
  c.add(M.slab(W, D, COLORS.concrete));
  const yard = c.add(M.slab(16, D + 6, COLORS.yard), -W / 2 - 8, -0.005, 0);
  for (let i = 0; i < 4; i++) { const l = M.mesh(M.G.box(5, 0.01, 0.12), M.mat('#f4f4f0'), -W / 2 - 8, 0.03, -4.5 + i * 3); c.world.add(l); }
  const back = c.add(M.wall(W, 3.2, 0.25, '#e8ebe6'), 0, 0, -D / 2);
  const left1 = c.add(M.wall(D / 2 - 2.6, 3.2, 0.25, '#e8ebe6'), -W / 2, 0, -D / 2 + (D / 2 - 2.6) / 2); left1.rotation.y = Math.PI / 2;
  const left2 = c.add(M.wall(D / 2 - 2.6, 3.2, 0.25, '#e8ebe6'), -W / 2, 0, D / 2 - (D / 2 - 2.6) / 2); left2.rotation.y = Math.PI / 2;
  const lintel = c.add(M.mesh(M.G.box(0.25, 0.6, 5.2), M.mat('#e8ebe6'), -W / 2, 2.9, 0));
  const edge = c.add(M.hazardEdge(5.2, 0.1, 0.3), -W / 2 + 0.15, 0, 0); edge.rotation.y = Math.PI / 2;
  c.o.zIn = c.add(M.floorZone(4, 5, COLORS.yellow, 'Stage de entrada'), -W / 2 + 2.3, 0, 0);
  c.o.zCheck = c.add(M.floorZone(3.2, 5, COLORS.ink, 'Control de recepción', { dashed: true }), -W / 2 + 6, 0, 0);
  if (o.racks !== false) {
    c.o.racks = [];
    for (let i = 0; i < 2; i++) { const r = c.add(M.rack({ bays: 3, levels: 4 }), 1.5, 0, -4.9 + i * 3.4); c.o.racks.push(r); }
    c.o.zRack = c.add(M.floorZone(7, 7.6, COLORS.rack, 'Almacenamiento a temperatura ambiente', { fill: 0.06 }), 1.5, 0, -3.3);
  }
  if (o.cold !== false) {
    c.o.zCold = c.add(M.floorZone(4.2, 2.6, COLORS.cold, 'Cadena de frío'), -6.3, 0, -5.4);
    c.o.fridges = [0, 1, 2].map(i => c.add(M.fridge(), -7.6 + i * 1.15, 0, -6.35));
  }
  if (o.quarantine !== false) {
    c.o.zBad = c.add(M.floorZone(3.6, 3, COLORS.red, 'No aptos'), 8.2, 0, 4.7);
    c.o.cage = c.add(M.cage(3.2, 2.6, 1.9), 8.2, 0, 4.7);
    c.o.badSign = c.add(M.sign('NO TOCAR INSUMOS NO APTOS', { w: 3.2, h: 0.55, post: 1.95 }), 8.2, 0, 6.05);
  }
  if (o.out !== false) c.o.zOut = c.add(M.floorZone(3.4, 5, COLORS.green, 'Stage de salida'), W / 2 - 2, 0, -1.2);
  if (o.office !== false) { c.o.desk = c.add(M.desk('Stock'), -5.6, 0, 5.4, Math.PI); c.o.zOffice = c.add(M.floorZone(3, 2.2, COLORS.grey, 'Registro', { fill: 0.06 }), -5.6, 0, 5.4); }
  return { W, D };
}
/** Coloca cajas en una estantería; devuelve la lista */
export function fillRack(c, rack, count, o = {}) {
  const out = []; const per = o.per || 3;
  for (let k = 0; k < count; k++) {
    const level = Math.floor(k / (rack.userData.bays * per)) % rack.userData.levels;
    const rest = k % (rack.userData.bays * per); const bay = Math.floor(rest / per), i = rest % per;
    const p = rack.userData.slot(bay, level, i, per);
    const b = M.box({ w: 0.5, h: 0.36, d: 0.5, ...(typeof o.box === 'function' ? o.box(k) : o.box || {}) });
    b.position.copy(p); rack.add(b); out.push(b);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Panel de gráfico 3D (eje tiempo x, eje stock y) + columna de cajas sincronizada.
export class StockPanel {
  constructor(c, o = {}) {
    this.c = c; this.max = o.max || 20; this.days = o.days || 60;
    this.w = o.w || 14; this.h = o.h || 5; this.x0 = o.x || -7; this.z = o.z ?? -1; this.y0 = 0.6;
    const back = M.mesh(M.G.box(this.w + 1.2, this.h + 1.4, 0.12), M.mat('#ffffff', { roughness: 0.9 }), this.x0 + this.w / 2, this.y0 + this.h / 2, this.z - 0.08);
    c.world.add(back);
    c.world.add(M.mesh(M.G.box(this.w + 0.3, 0.05, 0.05), M.mat(COLORS.ink), this.x0 + this.w / 2, this.y0, this.z));
    c.world.add(M.mesh(M.G.box(0.05, this.h + 0.3, 0.05), M.mat(COLORS.ink), this.x0, this.y0 + this.h / 2, this.z));
    c.tag([this.x0 + this.w + 0.4, this.y0, this.z], o.xLabel || 'Tiempo', 'axis', { y: 0 });
    c.tag([this.x0, this.y0 + this.h + 0.45, this.z], o.yLabel || 'Unidades en stock', 'axis', { y: 0 });
    this.segs = new THREE.Group(); c.world.add(this.segs);
    this.lines = {};
    // columna física de cajas
    if (o.column !== false) {
      this.rack = M.rack({ bays: 1, levels: 4, bw: 2.7, d: 0.8, lh: 0.62 });
      c.add(this.rack, o.colX ?? this.x0 + this.w + 3.2, 0, this.z + 0.4);
      this.boxes = fillRack(c, this.rack, this.max, { per: 5, box: { w: 0.44, h: 0.3, d: 0.4 } });
    }
  }
  X(day) { return this.x0 + (day / this.days) * this.w; }
  Y(v) { return this.y0 + (v / this.max) * this.h; }
  level(key, value, label, color, o = {}) {
    const g = new THREE.Group();
    const n = Math.floor(this.w / 0.4);
    for (let i = 0; i < n; i++) { const s = M.mesh(M.G.box(0.22, 0.04, 0.04), M.mat(color), this.x0 + 0.2 + i * 0.4, this.Y(value), this.z + 0.02); s.castShadow = false; g.add(s); }
    this.c.world.add(g);
    const t = this.c.tag([this.x0 - 0.2, this.Y(value), this.z], label, o.kind || 'level', { y: 0, sub: o.sub });
    t.element.style.setProperty('--lc', color);
    t.element.classList.add('tag--left');
    this.lines[key] = { g, t };
    return g;
  }
  setBoxes(v) { if (!this.boxes) return; const k = Math.round(Math.max(0, Math.min(this.max, v))); this.boxes.forEach((b, i) => { b.visible = i < k; }); }
  /** Dibuja la serie [ [day, value], ... ] progresivamente */
  async draw(series, o = {}) {
    const color = o.color || COLORS.ink; const dur = o.dur ?? series.length * 0.09;
    const segs = [];
    for (let i = 1; i < series.length; i++) {
      const [d0, v0] = series[i - 1], [d1, v1] = series[i];
      const a = new THREE.Vector3(this.X(d0), this.Y(v0), this.z + 0.05), b = new THREE.Vector3(this.X(d1), this.Y(v1), this.z + 0.05);
      const len = a.distanceTo(b);
      const m = M.mesh(M.G.box(1, 0.07, 0.07), M.mat(color, { emissive: color, emissiveIntensity: 0.15 }));
      m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.x = Math.max(0.001, len);
      m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); m.visible = false; m.castShadow = false;
      this.segs.add(m); segs.push(m);
    }
    const n = segs.length;
    await this.c.tween(dur, e => {
      const k = Math.floor(e * n);
      segs.forEach((s, i) => (s.visible = i < k || e >= 1));
      const idx = Math.min(series.length - 1, Math.round(e * (series.length - 1)));
      this.setBoxes(series[idx][1]);
      if (o.onProgress) o.onProgress(series[idx], e);
    }, 'linear');
    return segs;
  }
  flag(day, value, text, kind = 'info') { return this.c.tag([this.X(day), this.Y(value), this.z + 0.1], text, kind, { y: 0.45 }); }
  clearPlot() { while (this.segs.children.length) this.segs.remove(this.segs.children[0]); }
}

/** Simula stock con punto de pedido. Devuelve {series, orders:[{day,qty}], arrivals:[{day,qty}]} */
export function simulateReorder({ start = 20, days = 60, daily = 1, pp = 10, lead = 5, q = 14, demand = null }) {
  let s = start; const series = [[0, s]]; const orders = []; const arrivals = []; let pending = null;
  for (let d = 1; d <= days; d++) {
    const use = demand ? demand(d) : daily; s = Math.max(0, s - use);
    if (pending && pending.day === d) { s += pending.qty; arrivals.push({ ...pending }); pending = null; }
    series.push([d, s]);
    if (!pending && s <= pp) { pending = { day: d + lead, qty: q }; orders.push({ day: d, qty: q, at: s }); }
  }
  return { series, orders, arrivals };
}
export function simulatePeriodic({ start = 20, days = 60, period = 15, demand = () => 1, qty = null, target = 20 }) {
  let s = start; const series = [[0, s]]; const orders = []; let stockout = null;
  for (let d = 1; d <= days; d++) {
    s = s - demand(d); if (s <= 0) { s = 0; if (stockout === null) stockout = d; }
    if (d % period === 0) { const q = qty ?? Math.max(0, target - s); s += q; orders.push({ day: d, qty: q }); }
    series.push([d, s]);
  }
  return { series, orders, stockout };
}

// ---------------------------------------------------------------------------
// Gráfico de barras 3D
export function barChart(c, data, o = {}) {
  const sp = o.spacing || 1.1; const maxH = o.maxH || 4; const maxV = o.maxV || Math.max(...data.map(d => d.v));
  const x0 = (o.x || 0) - ((data.length - 1) * sp) / 2; const bars = [];
  data.forEach((d, i) => {
    const b = M.bar({ w: o.w || 0.7, d: o.d || 0.7, color: d.color || o.color || COLORS.cold, h: 0.001 });
    b.position.set(x0 + i * sp, o.y || 0, o.z || 0); c.world.add(b);
    b.userData.target = (d.v / maxV) * maxH; b.userData.d = d; bars.push(b);
    if (d.label) c.tag(b, d.label, 'axis', { y: -0.0001, z: (o.d || 0.7) / 2 + 0.35 });
  });
  return {
    bars,
    async grow(dur = 1.2, idx = null) { await c.par(bars.map((b, i) => (idx === null || idx.includes(i) ? c.to(b, { sy: Math.max(0.001, b.userData.target) }, dur, 'out') : null))); },
    valueTags(fmt = d => d.v) { return bars.map(b => c.tag(b, fmt(b.userData.d), 'value', { y: b.userData.target + 0.35 })); },
  };
}

// ---------------------------------------------------------------------------
// Nodos y enlaces (diagramas de flujo en 3D)
export function node(c, obj, x, z, label, o = {}) {
  c.add(obj, x, o.y || 0, z, o.ry || 0);
  const base = c.add(M.mesh(new THREE.CylinderGeometry(o.r || 1.6, o.r || 1.6, 0.08, 40), M.mat(o.base || '#ffffff', { roughness: 0.9 })), x, 0.04, z);
  base.castShadow = false;
  const t = label ? c.tag(obj, label, o.kind || 'node', { y: o.labelY || 2.8, sub: o.sub }) : null;
  return { obj, x, z, base, tag: t, p: (y = 0.6) => [x, y, z] };
}
