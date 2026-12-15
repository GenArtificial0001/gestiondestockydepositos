// Modelos 3D procedurales (sin archivos externos). Unidad: 1 = 1 metro.
// Convención: cada modelo "mira" hacia +Z (su frente). Origen en el piso.
import * as THREE from 'three';

export const COLORS = {
  ink: '#12343b', paper: '#fafbf8', concrete: '#d5dad2', yard: '#a7aea5', line: '#9aa49b',
  yellow: '#f2c230', green: '#1f8a70', cold: '#2e86c1', red: '#c8423b', orange: '#e07b24',
  purple: '#6a4c93', teal: '#3a9e9a', grey: '#7d878a',
  cardboard: '#c9a46b', wood: '#b8915f', rack: '#2f5d8a', white: '#f2f4f1', steel: '#9aa5a8',
  skin: '#d9a37e', skin2: '#a8714f', skin3: '#ecc6a2', gold: '#d4a51c', glass: '#bfe3f0',
};

// ---------- caches ----------
const matCache = new Map();
export function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0.02, ...opts }));
  }
  return matCache.get(key);
}
const geoCache = new Map();
function geo(key, make) { if (!geoCache.has(key)) geoCache.set(key, make()); return geoCache.get(key); }
export const G = {
  box: (w, h, d) => geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d)),
  cyl: (rt, rb, h, s = 18) => geo(`c${rt},${rb},${h},${s}`, () => new THREE.CylinderGeometry(rt, rb, h, s)),
  sph: (r, s = 18) => geo(`s${r},${s}`, () => new THREE.SphereGeometry(r, s, Math.max(8, Math.round(s * 0.7)))),
  cap: (r, l) => geo(`p${r},${l}`, () => new THREE.CapsuleGeometry(r, l, 4, 14)),
  hemi: (r) => geo(`h${r}`, () => new THREE.SphereGeometry(r, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2)),
  torus: (r, t, arc = Math.PI * 2) => geo(`t${r},${t},${arc}`, () => new THREE.TorusGeometry(r, t, 10, 40, arc)),
  plane: (w, h) => geo(`pl${w},${h}`, () => new THREE.PlaneGeometry(w, h)),
};
export function mesh(geometry, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
export function group(...children) { const g = new THREE.Group(); children.forEach(c => c && g.add(c)); return g; }

// ---------- texturas de texto ----------
const texCache = new Map();
const FONT_TITLE = '"Barlow Condensed", "Arial Narrow", sans-serif';
const FONT_BODY = '"Atkinson Hyperlegible", Arial, sans-serif';
export function textTexture(lines, o = {}) {
  const { w = 512, h = 256, bg = COLORS.paper, fg = COLORS.ink, size = 72, sub = 34, align = 'center', border = null, pad = 24, key = null } = o;
  const k = key || JSON.stringify([lines, w, h, bg, fg, size, sub, align, border]);
  if (texCache.has(k) && !o.fresh) return texCache.get(k);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  drawText(ctx, lines, { w, h, bg, fg, size, sub, align, border, pad });
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.userData = { canvas: cv };
  if (!o.fresh) texCache.set(k, t);
  return t;
}
function drawText(ctx, lines, { w, h, bg, fg, size, sub, align, border, pad }) {
  ctx.clearRect(0, 0, w, h);
  if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); }
  if (border) { ctx.strokeStyle = border; ctx.lineWidth = 12; ctx.strokeRect(6, 6, w - 12, h - 12); }
  const arr = Array.isArray(lines) ? lines : String(lines).split('\n');
  const sizes = arr.map((_, i) => (i === 0 ? size : sub));
  const total = sizes.reduce((a, b) => a + b * 1.15, 0);
  let y = (h - total) / 2;
  ctx.fillStyle = fg; ctx.textBaseline = 'top';
  ctx.textAlign = align;
  const x = align === 'center' ? w / 2 : align === 'left' ? pad : w - pad;
  arr.forEach((line, i) => {
    ctx.font = `${i === 0 ? 700 : 400} ${sizes[i]}px ${i === 0 ? FONT_TITLE : FONT_BODY}`;
    let s = sizes[i];
    while (ctx.measureText(line).width > w - pad * 2 && s > 12) { s -= 2; ctx.font = `${i === 0 ? 700 : 400} ${s}px ${i === 0 ? FONT_TITLE : FONT_BODY}`; }
    ctx.fillText(line, x, y + (sizes[i] - s) / 2);
    y += sizes[i] * 1.15;
  });
}
export function redrawTexture(tex, lines, o = {}) {
  const cv = tex.userData.canvas; const ctx = cv.getContext('2d');
  drawText(ctx, lines, { w: cv.width, h: cv.height, bg: COLORS.paper, fg: COLORS.ink, size: 72, sub: 34, align: 'center', border: null, pad: 24, ...o });
  tex.needsUpdate = true;
}
export function textPlane(lines, w, h, o = {}) {
  const ratio = w / h; const pw = o.px || 512;
  const tex = textTexture(lines, { w: pw, h: Math.round(pw / ratio), ...o });
  const m = new THREE.Mesh(G.plane(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, transparent: !o.bg && o.bg !== undefined }));
  m.receiveShadow = true;
  return m;
}
function stripeTexture(c1 = COLORS.yellow, c2 = COLORS.ink) {
  const k = 'stripe' + c1 + c2; if (texCache.has(k)) return texCache.get(k);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 32;
  const x = cv.getContext('2d'); x.fillStyle = c1; x.fillRect(0, 0, 128, 32); x.fillStyle = c2;
  for (let i = -32; i < 160; i += 32) { x.beginPath(); x.moveTo(i, 32); x.lineTo(i + 16, 32); x.lineTo(i + 32, 0); x.lineTo(i + 16, 0); x.fill(); }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; texCache.set(k, t); return t;
}

// ---------- entorno ----------
export function ground(size = 220, color = '#dfe3dc') {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat(color, { roughness: 1 }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true; m.position.y = -0.02; return m;
}
export function slab(w, d, color = COLORS.concrete, y = 0) {
  const m = mesh(G.box(w, 0.06, d), mat(color, { roughness: 0.95 }), 0, y - 0.03 + 0.001, 0); m.castShadow = false; return m;
}
/** Zona pintada en el piso con borde y texto. */
export function floorZone(w, d, color, title = '', o = {}) {
  const pxm = 64; const cw = Math.min(1024, Math.round(w * pxm)); const ch = Math.min(1024, Math.round(d * pxm));
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const x = cv.getContext('2d');
  x.fillStyle = color; x.globalAlpha = o.fill ?? 0.16; x.fillRect(0, 0, cw, ch); x.globalAlpha = 1;
  x.strokeStyle = color; x.lineWidth = 10;
  if (o.dashed) x.setLineDash([28, 18]);
  x.strokeRect(5, 5, cw - 10, ch - 10); x.setLineDash([]);
  if (title) {
    x.fillStyle = color; let s = Math.min(64, ch * 0.22);
    x.font = `700 ${s}px ${FONT_TITLE}`;
    while (x.measureText(title).width > cw - 40 && s > 14) { s -= 2; x.font = `700 ${s}px ${FONT_TITLE}`; }
    x.textAlign = 'left'; x.textBaseline = 'bottom'; x.fillText(title, 20, ch - 16);
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(G.plane(w, d), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 1, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.012; m.receiveShadow = true; m.renderOrder = 1;
  return m;
}
export function wall(w, h = 3, t = 0.2, color = '#e9ece6') {
  const m = mesh(G.box(w, h, t), mat(color), 0, h / 2, 0); return m;
}
export function hazardEdge(len, h = 0.12, d = 0.25) {
  const tex = stripeTexture().clone(); tex.needsUpdate = true; tex.repeat.set(len * 2, 1);
  const m = mesh(new THREE.BoxGeometry(len, h, d), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), 0, h / 2, 0);
  return m;
}

// ---------- personas ----------
const ROLES = {
  operario: { top: '#3d5a80', vest: COLORS.yellow, pants: '#2b3a4a', hat: COLORS.yellow, skin: COLORS.skin },
  tecnico: { top: COLORS.green, pants: '#1d5a4b', hair: '#2a1d14', skin: COLORS.skin2 },
  farmaceutico: { top: '#ffffff', coat: true, pants: '#46505a', hair: '#3b2a20', skin: COLORS.skin3 },
  enfermera: { top: '#8cc0de', pants: '#8cc0de', hair: '#5a3a22', skin: COLORS.skin, cap: '#ffffff' },
  medico: { top: '#ffffff', coat: true, pants: '#2f6f8f', hair: '#1e1e1e', skin: COLORS.skin2 },
  chofer: { top: '#7a7f87', pants: '#3a3f47', hat: COLORS.red, skin: COLORS.skin2 },
  proveedor: { top: COLORS.purple, pants: '#2e2a3a', hair: '#222222', skin: COLORS.skin3 },
  paciente: { top: '#b9c7d6', pants: '#b9c7d6', hair: '#777777', skin: COLORS.skin3 },
  jefe: { top: '#ffffff', coat: true, pants: COLORS.ink, hair: '#8a8a8a', skin: COLORS.skin },
  admin: { top: '#8a6fb0', pants: '#3c3550', hair: '#4a3020', skin: COLORS.skin2 },
  luz: { top: COLORS.green, pants: '#22303c', hair: '#3a1d10', skin: COLORS.skin, pony: true },
};
export function person(role = 'operario') {
  const p = ROLES[role] || ROLES.operario;
  const g = new THREE.Group(); g.name = role;
  const legs = [-0.1, 0.1].map(x => {
    const hip = new THREE.Group(); hip.position.set(x, 0.84, 0);
    hip.add(mesh(G.box(0.15, 0.78, 0.18), mat(p.pants), 0, -0.4, 0));
    hip.add(mesh(G.box(0.16, 0.08, 0.26), mat('#2a2a2a'), 0, -0.8, 0.04));
    g.add(hip); return hip;
  });
  const torso = mesh(G.cap(0.22, 0.4), mat(p.top), 0, 1.17, 0); torso.scale.set(1, 1, 0.72); g.add(torso);
  if (p.coat) { const coat = mesh(G.cyl(0.24, 0.3, 0.72, 16), mat('#ffffff'), 0, 1.0, 0); coat.scale.z = 0.78; g.add(coat); }
  if (p.vest) {
    g.add(mesh(G.box(0.47, 0.42, 0.34), mat(p.vest, { emissive: p.vest, emissiveIntensity: 0.12 }), 0, 1.17, 0));
    g.add(mesh(G.box(0.48, 0.05, 0.35), mat('#e9eef0', { metalness: 0.4, roughness: 0.3 }), 0, 1.06, 0));
  }
  const arms = [-0.3, 0.3].map(x => {
    const sh = new THREE.Group(); sh.position.set(x, 1.42, 0);
    sh.add(mesh(G.box(0.12, 0.58, 0.14), mat(p.coat ? '#ffffff' : p.top), 0, -0.29, 0));
    sh.add(mesh(G.sph(0.065, 10), mat(p.skin), 0, -0.62, 0));
    g.add(sh); return sh;
  });
  g.add(mesh(G.cyl(0.07, 0.08, 0.1, 10), mat(p.skin), 0, 1.5, 0));
  const head = mesh(G.sph(0.16), mat(p.skin), 0, 1.68, 0); g.add(head);
  if (p.hat) {
    g.add(mesh(G.hemi(0.175), mat(p.hat, { roughness: 0.4 }), 0, 1.72, 0));
    g.add(mesh(G.cyl(0.2, 0.2, 0.025, 18), mat(p.hat, { roughness: 0.4 }), 0, 1.73, 0.03));
  } else if (p.hair) {
    const hair = mesh(G.hemi(0.168), mat(p.hair), 0, 1.7, -0.01); g.add(hair);
  }
  if (p.cap) g.add(mesh(G.cyl(0.12, 0.14, 0.09, 14), mat(p.cap), 0, 1.84, 0));
  if (p.pony) { const t = mesh(G.cap(0.065, 0.2), mat(p.hair), 0, 1.6, -0.17); t.rotation.x = 0.35; g.add(t); }
  g.userData = {
    role, legs, arms, carrying: false,
    walk(d) {
      const s = Math.sin(d * 4.4) * 0.55;
      legs[0].rotation.x = s; legs[1].rotation.x = -s;
      if (!this.carrying) { arms[0].rotation.x = -s * 0.7; arms[1].rotation.x = s * 0.7; }
    },
    rest() { legs.forEach(l => (l.rotation.x = 0)); if (!this.carrying) arms.forEach(a => (a.rotation.x = 0)); },
    carryPose(on) { this.carrying = on; arms.forEach(a => (a.rotation.x = on ? -1.15 : 0)); },
    point(on) { arms[1].rotation.x = on ? -1.4 : 0; arms[1].rotation.z = on ? 0.2 : 0; },
  };
  return g;
}

// ---------- vehículos y manipulación ----------
export function truck({ color = COLORS.white, stripe = COLORS.green, label = 'Proveedor' } = {}) {
  const g = new THREE.Group(); g.name = 'camion';
  g.add(mesh(G.box(1.9, 0.3, 6.2), mat('#33393b'), 0, 0.62, -0.2));
  const cont = mesh(G.box(2.3, 2.45, 4.4), mat(color), 0, 2.0, -0.95); g.add(cont);
  g.add(mesh(G.box(2.32, 0.26, 4.42), mat(stripe), 0, 1.05, -0.95));
  const cab = mesh(G.box(2.3, 1.85, 1.6), mat(stripe), 0, 1.68, 2.1); g.add(cab);
  g.add(mesh(G.box(2.0, 0.75, 0.04), mat('#1b2a30', { roughness: 0.15, metalness: 0.3 }), 0, 2.05, 2.91));
  g.add(mesh(G.box(2.32, 0.2, 0.1), mat('#2b2f31'), 0, 0.85, 2.92));
  [[1.0, 2.1], [-1.0, 2.1], [1.0, -1.6], [-1.0, -1.6], [1.0, -2.55], [-1.0, -2.55]].forEach(([x, z]) => {
    const w = mesh(G.cyl(0.44, 0.44, 0.34, 20), mat('#1f2224'), x, 0.44, z); w.rotation.z = Math.PI / 2; g.add(w);
    const hub = mesh(G.cyl(0.2, 0.2, 0.36, 12), mat('#9aa5a8', { metalness: 0.5 }), x, 0.44, z); hub.rotation.z = Math.PI / 2; g.add(hub);
  });
  const doorPivot = new THREE.Group(); doorPivot.position.set(1.12, 2.0, -3.16);
  doorPivot.add(mesh(G.box(2.22, 2.3, 0.05), mat('#dfe3df'), -1.11, 0, 0)); g.add(doorPivot);
  if (label) {
    [1, -1].forEach(s => {
      const p = textPlane(label, 3.4, 0.9, { bg: color, fg: COLORS.ink, size: 92, px: 512 });
      p.position.set(1.162 * s, 2.25, -0.95); p.rotation.y = (Math.PI / 2) * s; g.add(p);
    });
  }
  g.userData = { door: doorPivot, rear: -3.15 };
  return g;
}
export function pallet() {
  const g = new THREE.Group(); g.name = 'pallet'; const w = mat(COLORS.wood);
  for (let i = 0; i < 5; i++) g.add(mesh(G.box(1.2, 0.03, 0.16), w, 0, 0.135, -0.42 + i * 0.21));
  for (const x of [-0.5, 0, 0.5]) for (const z of [-0.42, 0, 0.42]) g.add(mesh(G.box(0.14, 0.1, 0.14), mat('#a07a48'), x, 0.07, z));
  for (const x of [-0.5, 0, 0.5]) g.add(mesh(G.box(0.14, 0.025, 1.0), w, x, 0.012, 0));
  g.userData.top = 0.15; return g;
}
export function box({ w = 0.5, h = 0.34, d = 0.4, color = COLORS.cardboard, label = null, band = null } = {}) {
  const g = new THREE.Group(); g.name = 'caja';
  g.add(mesh(G.box(w, h, d), mat(color), 0, h / 2, 0));
  g.add(mesh(G.box(w + 0.004, 0.006, 0.07), mat('#e2cfa6'), 0, h + 0.002, 0));
  if (band) g.add(mesh(G.box(w + 0.006, 0.05, d + 0.006), mat(band), 0, h * 0.78, 0));
  if (label) {
    const p = textPlane(label, w * 0.82, h * 0.6, { size: 70, sub: 40, px: 256 });
    p.position.set(0, h * 0.45, d / 2 + 0.003); g.add(p);
  }
  g.userData.h = h; return g;
}
/** Pallet con cajas apiladas; devuelve {g, boxes}. */
export function palletLoad(n = 8, o = {}) {
  const g = pallet(); const boxes = [];
  const cols = 2, rows = 2; const bw = 0.55, bd = 0.46, bh = 0.36;
  for (let i = 0; i < n; i++) {
    const layer = Math.floor(i / (cols * rows)); const k = i % (cols * rows);
    const b = box({ w: bw, h: bh, d: bd, ...o });
    b.position.set(((k % cols) - 0.5) * (bw + 0.02), 0.15 + layer * bh, (Math.floor(k / cols) - 0.5) * (bd + 0.02));
    g.add(b); boxes.push(b);
  }
  g.userData.boxes = boxes; return g;
}
export function cart() {
  const g = new THREE.Group(); g.name = 'carro'; const m = mat('#c9d1d4', { metalness: 0.4, roughness: 0.4 });
  for (const y of [0.3, 0.7, 1.05]) g.add(mesh(G.box(1.0, 0.04, 0.6), m, 0, y, 0));
  for (const x of [-0.48, 0.48]) for (const z of [-0.28, 0.28]) g.add(mesh(G.box(0.04, 1.05, 0.04), m, x, 0.55, z));
  for (const x of [-0.42, 0.42]) for (const z of [-0.22, 0.22]) g.add(mesh(G.sph(0.07, 10), mat('#222'), x, 0.07, z));
  g.add(mesh(G.box(0.04, 0.4, 0.5), m, -0.52, 1.1, 0));
  return g;
}

// ---------- almacenamiento ----------
export function rack({ bays = 2, levels = 4, bw = 1.9, d = 0.9, lh = 0.72, base = 0.16 } = {}) {
  const g = new THREE.Group(); g.name = 'estanteria';
  const W = bays * bw; const H = base + levels * lh + 0.15;
  const up = mat(COLORS.rack, { roughness: 0.5, metalness: 0.3 }); const beam = mat(COLORS.orange, { roughness: 0.5, metalness: 0.2 });
  for (let i = 0; i <= bays; i++) for (const z of [-d / 2, d / 2]) g.add(mesh(G.box(0.08, H, 0.08), up, -W / 2 + i * bw, H / 2, z));
  for (let l = 0; l < levels; l++) {
    const y = base + l * lh;
    for (const z of [-d / 2, d / 2]) g.add(mesh(G.box(W, 0.1, 0.06), beam, 0, y, z));
    g.add(mesh(G.box(W, 0.025, d), mat('#c3cacb', { metalness: 0.3 }), 0, y + 0.06, 0));
  }
  g.userData = {
    W, H, bays, levels,
    slot(bay, level, i = 0, n = 3) {
      return new THREE.Vector3(-W / 2 + bw * (bay + 0.5) + (i - (n - 1) / 2) * (bw / n), base + level * lh + 0.075, 0);
    },
  };
  return g;
}
export function fridge({ label = '2 a 8 °C' } = {}) {
  const g = new THREE.Group(); g.name = 'heladera';
  g.add(mesh(G.box(0.9, 1.95, 0.72), mat('#f4f6f5', { roughness: 0.4 }), 0, 0.975, 0));
  g.add(mesh(G.box(0.78, 1.6, 0.02), mat('#cfdde3'), 0, 0.95, 0.27));
  for (let i = 0; i < 4; i++) g.add(mesh(G.box(0.78, 0.02, 0.55), mat('#e8eef0', { metalness: 0.3 }), 0, 0.35 + i * 0.38, 0.0));
  const door = mesh(G.box(0.84, 1.7, 0.03), new THREE.MeshStandardMaterial({ color: COLORS.glass, transparent: true, opacity: 0.32, roughness: 0.05 }), 0, 0.95, 0.375);
  door.castShadow = false; g.add(door);
  g.add(mesh(G.box(0.04, 0.5, 0.05), mat('#9aa5a8', { metalness: 0.6 }), 0.36, 1.0, 0.41));
  const tex = textTexture(['5.0 °C', label], { w: 256, h: 128, bg: '#0f2226', fg: '#7be0b0', size: 62, sub: 26, fresh: true });
  const disp = new THREE.Mesh(G.plane(0.38, 0.19), new THREE.MeshBasicMaterial({ map: tex }));
  disp.position.set(0, 1.84, 0.392); g.add(disp);
  g.userData = {
    tex, label,
    setTemp(t) {
      const ok = t >= 2 && t <= 8;
      redrawTexture(tex, [`${t.toFixed(1)} °C`, label], { bg: ok ? '#0f2226' : '#3a0f0f', fg: ok ? '#7be0b0' : '#ff8a80', size: 62, sub: 26 });
    },
    inside(shelf = 1, i = 0) { return new THREE.Vector3(-0.22 + i * 0.22, 0.37 + shelf * 0.38, 0.02); },
  };
  return g;
}
export function bin({ w = 0.45, h = 0.24, d = 0.55, color = COLORS.cold, label = null } = {}) {
  const g = new THREE.Group(); g.name = 'cajon'; const m = mat(color, { roughness: 0.6 }); const t = 0.02;
  g.add(mesh(G.box(w, t, d), m, 0, t / 2, 0));
  g.add(mesh(G.box(w, h, t), m, 0, h / 2, d / 2)); g.add(mesh(G.box(w, h * 0.7, t), m, 0, h * 0.35, -d / 2));
  g.add(mesh(G.box(t, h, d), m, -w / 2, h / 2, 0)); g.add(mesh(G.box(t, h, d), m, w / 2, h / 2, 0));
  if (label) { const p = textPlane(label, w * 0.8, h * 0.6, { size: 64, sub: 34, px: 256 }); p.position.set(0, h * 0.5, d / 2 + 0.012); g.add(p); }
  return g;
}

// ---------- documentos, dinero, oficina ----------
export function doc(title = 'Orden de compra', o = {}) {
  const g = new THREE.Group(); g.name = 'documento';
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 340;
  const x = cv.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 256, 340);
  x.fillStyle = o.color || COLORS.ink; x.fillRect(0, 0, 256, 56);
  x.fillStyle = '#ffffff'; x.font = `700 34px ${FONT_TITLE}`; x.textAlign = 'center'; x.textBaseline = 'middle';
  let s = 34; while (x.measureText(title).width > 236 && s > 14) { s -= 2; x.font = `700 ${s}px ${FONT_TITLE}`; }
  x.fillText(title, 128, 29);
  x.fillStyle = '#b9c2c0'; for (let i = 0; i < 9; i++) x.fillRect(22, 80 + i * 26, i % 3 === 2 ? 130 : 212, 9);
  if (o.stamp) { x.strokeStyle = o.stampColor || COLORS.green; x.lineWidth = 6; x.font = `700 40px ${FONT_TITLE}`; x.fillStyle = o.stampColor || COLORS.green; x.save(); x.translate(160, 285); x.rotate(-0.25); x.strokeRect(-80, -28, 160, 56); x.fillText(o.stamp, 0, 2); x.restore(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const front = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 });
  const sheet = new THREE.Mesh(G.box(0.42, 0.56, 0.012), [mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), front, mat('#ffffff')]);
  sheet.castShadow = true; sheet.position.y = 0.28; g.add(sheet);
  return g;
}
export function coins(n = 5) {
  const g = new THREE.Group(); g.name = 'monedas';
  for (let i = 0; i < n; i++) g.add(mesh(G.cyl(0.16, 0.16, 0.05, 20), mat(COLORS.gold, { metalness: 0.6, roughness: 0.35 }), (i % 2) * 0.02, 0.025 + i * 0.052, 0));
  return g;
}
export function desk(screen = 'Sistema') {
  const g = new THREE.Group(); g.name = 'escritorio';
  g.add(mesh(G.box(1.3, 0.05, 0.65), mat('#d9cdb8'), 0, 0.75, 0));
  for (const x of [-0.6, 0.6]) g.add(mesh(G.box(0.05, 0.75, 0.6), mat('#8d969a'), x, 0.375, 0));
  g.add(mesh(G.box(0.08, 0.3, 0.08), mat('#2b2f31'), 0, 0.92, -0.12));
  g.add(mesh(G.box(0.66, 0.42, 0.04), mat('#2b2f31'), 0, 1.22, -0.12));
  const scr = textPlane(screen, 0.6, 0.36, { bg: COLORS.ink, fg: '#ffffff', size: 70, px: 256 });
  scr.position.set(0, 1.22, -0.098); g.add(scr);
  g.add(mesh(G.box(0.45, 0.02, 0.15), mat('#3a3f42'), 0, 0.785, 0.12));
  g.userData.screen = scr; return g;
}
export function server() {
  const g = new THREE.Group(); g.name = 'servidor';
  g.add(mesh(G.box(0.8, 1.9, 0.8), mat(COLORS.ink, { roughness: 0.5 }), 0, 0.95, 0));
  for (let i = 0; i < 7; i++) g.add(mesh(G.box(0.6, 0.03, 0.02), mat('#57e3a4', { emissive: '#57e3a4', emissiveIntensity: 0.8 }), 0, 0.35 + i * 0.22, 0.41));
  return g;
}
export function scanner() {
  const g = new THREE.Group(); g.name = 'lector';
  g.add(mesh(G.box(0.12, 0.28, 0.06), mat('#30363a'), 0, 0.14, 0));
  g.add(mesh(G.box(0.1, 0.12, 0.02), mat('#57c7e3', { emissive: '#57c7e3', emissiveIntensity: 0.6 }), 0, 0.2, 0.035));
  return g;
}

// ---------- edificios ----------
export function building({ w = 4, d = 3, h = 2.6, color = '#e9ece6', roof = COLORS.ink, label = '', sign = COLORS.green, cross = false, columns = false } = {}) {
  const g = new THREE.Group(); g.name = 'edificio';
  g.add(mesh(G.box(w, h, d), mat(color), 0, h / 2, 0));
  g.add(mesh(G.box(w + 0.2, 0.18, d + 0.2), mat(roof), 0, h + 0.09, 0));
  g.add(mesh(G.box(0.9, 1.4, 0.04), mat('#47565c'), 0, 0.7, d / 2 + 0.02));
  const winM = mat('#9cc9da', { roughness: 0.2, metalness: 0.2 });
  const nW = Math.max(1, Math.floor(w / 1.2));
  for (let i = 0; i < nW; i++) { const x = -w / 2 + (i + 0.5) * (w / nW); if (Math.abs(x) < 0.6) continue; g.add(mesh(G.box(0.55, 0.5, 0.03), winM, x, h * 0.62, d / 2 + 0.02)); }
  if (columns) for (let i = 0; i < 5; i++) g.add(mesh(G.cyl(0.12, 0.12, h, 12), mat('#f6f6f2'), -w / 2 + 0.4 + i * ((w - 0.8) / 4), h / 2, d / 2 + 0.35));
  if (label) { const p = textPlane(label, Math.min(w * 0.9, 4), 0.55, { bg: sign, fg: '#ffffff', size: 86, px: 512 }); p.position.set(0, h + 0.5, d / 2 - 0.2); g.add(p); g.add(mesh(G.box(0.06, 0.4, 0.06), mat('#555'), 0, h + 0.2, d / 2 - 0.25)); }
  if (cross) { const c = new THREE.Group(); c.add(mesh(G.box(0.5, 0.16, 0.08), mat(COLORS.green, { emissive: COLORS.green, emissiveIntensity: 0.3 }))); c.add(mesh(G.box(0.16, 0.5, 0.08), mat(COLORS.green, { emissive: COLORS.green, emissiveIntensity: 0.3 }))); c.position.set(w / 2 - 0.5, h - 0.45, d / 2 + 0.05); g.add(c); }
  return g;
}
export function bed(withPatient = true) {
  const g = new THREE.Group(); g.name = 'cama';
  g.add(mesh(G.box(0.95, 0.12, 2.0), mat('#c9d1d4', { metalness: 0.4 }), 0, 0.5, 0));
  g.add(mesh(G.box(0.9, 0.14, 1.9), mat('#ffffff'), 0, 0.62, 0));
  g.add(mesh(G.box(0.95, 0.7, 0.06), mat('#c9d1d4', { metalness: 0.4 }), 0, 0.7, -1.0));
  for (const x of [-0.42, 0.42]) for (const z of [-0.9, 0.9]) g.add(mesh(G.box(0.05, 0.5, 0.05), mat('#8d969a'), x, 0.25, z));
  if (withPatient) {
    g.add(mesh(G.box(0.6, 0.12, 0.35), mat('#ffffff'), 0, 0.75, -0.75));
    g.add(mesh(G.sph(0.15), mat(COLORS.skin3), 0, 0.86, -0.72));
    g.add(mesh(G.box(0.75, 0.16, 1.3), mat('#8cc0de'), 0, 0.77, 0.2));
  }
  return g;
}

// ---------- automatización ----------
export function sadCabinet({ label = 'SAD' } = {}) {
  const g = new THREE.Group(); g.name = 'sad';
  g.add(mesh(G.box(1.3, 1.9, 0.7), mat('#e6ebee', { roughness: 0.45 }), 0, 0.95, 0));
  g.add(mesh(G.box(0.5, 0.34, 0.05), mat('#1a2a30', { roughness: 0.2 }), 0, 1.64, 0.36));
  const scr = textPlane(label, 0.46, 0.3, { bg: COLORS.ink, fg: '#7be0b0', size: 90, px: 256 }); scr.position.set(0, 1.64, 0.388); g.add(scr);
  const drawers = [];
  for (let r = 0; r < 4; r++) for (let cI = 0; cI < 3; cI++) {
    const m = mesh(G.box(0.36, 0.22, 0.04), new THREE.MeshStandardMaterial({ color: '#cbd5da', roughness: 0.5 }), -0.4 + cI * 0.4, 0.35 + r * 0.27, 0.37);
    g.add(m); drawers.push(m);
  }
  g.add(mesh(G.box(0.1, 0.06, 0.04), mat('#57c7e3', { emissive: '#57c7e3', emissiveIntensity: 0.8 }), 0.45, 1.4, 0.37));
  g.userData.drawers = drawers; return g;
}
export function carousel({ trays = 10, h = 3.4, w = 1.6 } = {}) {
  const g = new THREE.Group(); g.name = 'carrusel';
  const fm = mat('#dfe5e8', { roughness: 0.5 });
  g.add(mesh(G.box(w + 0.3, 0.15, 1.3), fm, 0, 0.075, 0)); g.add(mesh(G.box(w + 0.3, 0.15, 1.3), fm, 0, h, 0));
  for (const x of [-(w / 2 + 0.1), w / 2 + 0.1]) g.add(mesh(G.box(0.12, h, 1.3), fm, x, h / 2, 0));
  g.add(mesh(G.box(w + 0.3, h, 0.05), mat('#cfd8dc'), 0, h / 2, -0.62));
  const win = new THREE.Group(); win.position.set(0, 1.05, 0.7);
  for (const [x, y, ww, hh] of [[0, 0.3, w + 0.3, 0.06], [0, -0.3, w + 0.3, 0.06], [-(w / 2 + 0.12), 0, 0.06, 0.6], [w / 2 + 0.12, 0, 0.06, 0.6]]) win.add(mesh(G.box(ww, hh, 0.04), mat(COLORS.yellow, { emissive: COLORS.yellow, emissiveIntensity: 0.3 }), x, y, 0));
  g.add(win);
  const colors = [COLORS.cold, COLORS.green, COLORS.orange, COLORS.purple, COLORS.red, COLORS.teal];
  const items = [];
  for (let i = 0; i < trays; i++) {
    const t = new THREE.Group();
    t.add(mesh(G.box(w, 0.04, 0.5), mat('#b9c4c8', { metalness: 0.3 })));
    for (let k = 0; k < 4; k++) t.add(mesh(G.box(0.3, 0.14, 0.36), mat(colors[(i + k) % colors.length], { roughness: 0.6 }), -0.55 + k * 0.37, 0.09, 0));
    g.add(t); items.push(t);
  }
  const R = 0.32, top = h - 0.55, bot = 0.55, L = (top - bot);
  const perim = 2 * L + 2 * Math.PI * R;
  function place(phase) {
    items.forEach((t, i) => {
      let s = (((phase + i / trays) % 1) + 1) % 1 * perim;
      let y, z;
      if (s < L) { y = bot + s; z = -R; }
      else if (s < L + Math.PI * R) { const a = (s - L) / R; y = top + Math.sin(a) * R; z = -Math.cos(a) * R; }
      else if (s < 2 * L + Math.PI * R) { y = top - (s - L - Math.PI * R); z = R; }
      else { const a = (s - 2 * L - Math.PI * R) / R; y = bot - Math.sin(a) * R; z = Math.cos(a) * R; }
      t.position.set(0, y, z);
    });
  }
  place(0);
  g.userData = { place, phase: 0, items };
  return g;
}
export function unidoseMachine() {
  const g = new THREE.Group(); g.name = 'reenvasadora';
  g.add(mesh(G.box(1.4, 1.0, 0.8), mat('#e3e8ea'), 0, 0.5, 0));
  g.add(mesh(G.box(1.2, 0.55, 0.7), mat('#2b3438', { roughness: 0.3 }), 0, 1.3, 0));
  g.add(mesh(G.box(0.5, 0.3, 0.05), mat('#9cc9da', { roughness: 0.1 }), -0.25, 1.3, 0.36));
  g.add(mesh(G.cyl(0.18, 0.18, 0.6, 18), mat('#f0f0f0'), 0.45, 1.05, 0.2));
  return g;
}

// ---------- objetos pequeños e íconos ----------
export function ampoule(color = '#e8d7a0', band = COLORS.red) {
  const g = new THREE.Group(); g.name = 'ampolla';
  const glass = mat(color, { roughness: 0.15, transparent: true, opacity: 0.85 });
  g.add(mesh(G.cyl(0.06, 0.06, 0.24, 14), glass, 0, 0.12, 0));
  g.add(mesh(G.cyl(0.025, 0.06, 0.06, 14), glass, 0, 0.27, 0));
  g.add(mesh(G.cyl(0.03, 0.025, 0.08, 12), glass, 0, 0.34, 0));
  g.add(mesh(G.cyl(0.062, 0.062, 0.04, 14), mat(band), 0, 0.2, 0));
  return g;
}
export function vial(color = '#ffffff', cap = COLORS.cold) {
  const g = new THREE.Group(); g.name = 'vial';
  g.add(mesh(G.cyl(0.08, 0.08, 0.22, 16), mat(color, { roughness: 0.2, transparent: true, opacity: 0.9 }), 0, 0.11, 0));
  g.add(mesh(G.cyl(0.05, 0.05, 0.05, 14), mat('#cfd8dc'), 0, 0.245, 0));
  g.add(mesh(G.cyl(0.055, 0.055, 0.04, 14), mat(cap), 0, 0.285, 0));
  return g;
}
export function blister(color = COLORS.red) {
  const g = new THREE.Group(); g.name = 'blister';
  g.add(mesh(G.box(0.7, 0.02, 0.32), mat('#d9dee0', { metalness: 0.5, roughness: 0.3 }), 0, 0.01, 0));
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) g.add(mesh(G.sph(0.045, 10), mat(color, { roughness: 0.4 }), -0.26 + i * 0.13, 0.025, -0.07 + j * 0.14));
  return g;
}
export function thermometer(color = COLORS.red) {
  const g = new THREE.Group(); g.name = 'termometro';
  g.add(mesh(G.cyl(0.06, 0.06, 0.9, 14), mat('#ffffff', { transparent: true, opacity: 0.7, roughness: 0.1 }), 0, 0.6, 0));
  g.add(mesh(G.sph(0.11), mat(color), 0, 0.12, 0));
  const col = mesh(G.cyl(0.03, 0.03, 1, 10), mat(color), 0, 0.15, 0); col.geometry = col.geometry.clone(); col.geometry.translate(0, 0.5, 0); col.scale.y = 0.5; g.add(col);
  g.userData.column = col; return g;
}
export function sunIcon() {
  const g = new THREE.Group(); g.name = 'sol';
  g.add(mesh(G.sph(0.35), mat(COLORS.yellow, { emissive: COLORS.yellow, emissiveIntensity: 0.5 }), 0, 0, 0));
  for (let i = 0; i < 8; i++) { const r = mesh(G.box(0.08, 0.22, 0.05), mat(COLORS.orange), 0, 0, 0); const a = (i / 8) * Math.PI * 2; r.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0); r.rotation.z = a - Math.PI / 2; g.add(r); }
  return g;
}
export function dropIcon(color = COLORS.cold) {
  const g = new THREE.Group(); g.name = 'gota';
  const s = mesh(G.sph(0.28), mat(color, { roughness: 0.2 }), 0, 0.28, 0); g.add(s);
  const c = mesh(new THREE.ConeGeometry(0.2, 0.35, 18), mat(color, { roughness: 0.2 }), 0, 0.62, 0); g.add(c);
  return g;
}
export function bugIcon() {
  const g = new THREE.Group(); g.name = 'plaga';
  g.add(mesh(G.sph(0.22), mat('#5b3a29'), 0, 0.2, 0)); g.add(mesh(G.sph(0.13), mat('#3e271c'), 0, 0.22, 0.28));
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const l = mesh(G.box(0.3, 0.03, 0.03), mat('#2b1b13'), s * 0.25, 0.1, -0.12 + i * 0.12); l.rotation.z = s * 0.4; g.add(l); }
  return g;
}
export function noSign(color = COLORS.red) {
  const g = new THREE.Group(); g.name = 'prohibido';
  g.add(mesh(G.torus(0.42, 0.07), mat(color), 0, 0, 0));
  const b = mesh(G.box(0.8, 0.12, 0.1), mat(color), 0, 0, 0); b.rotation.z = Math.PI / 4; g.add(b);
  return g;
}
export function checkIcon(color = COLORS.green) {
  const g = new THREE.Group(); g.name = 'ok';
  const a = mesh(G.box(0.16, 0.38, 0.12), mat(color), -0.16, 0, 0); a.rotation.z = 0.75; g.add(a);
  const b = mesh(G.box(0.16, 0.8, 0.12), mat(color), 0.14, 0.18, 0); b.rotation.z = -0.6; g.add(b);
  return g;
}
export function crossIcon(color = COLORS.red) {
  const g = new THREE.Group(); g.name = 'error';
  for (const r of [0.785, -0.785]) { const m = mesh(G.box(0.16, 0.8, 0.12), mat(color), 0, 0, 0); m.rotation.z = r; g.add(m); }
  return g;
}
export function warnIcon() {
  const g = new THREE.Group(); g.name = 'alerta';
  const s = new THREE.Shape(); s.moveTo(0, 0.6); s.lineTo(0.55, -0.35); s.lineTo(-0.55, -0.35); s.closePath();
  g.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false }), mat(COLORS.yellow)));
  g.add(mesh(G.box(0.08, 0.3, 0.1), mat(COLORS.ink), 0, 0.1, 0.03)); g.add(mesh(G.sph(0.05, 8), mat(COLORS.ink), 0, -0.17, 0.05));
  return g;
}
export function snowflake(color = COLORS.cold) {
  const g = new THREE.Group(); g.name = 'frio';
  for (let i = 0; i < 3; i++) { const m = mesh(G.box(0.08, 0.9, 0.08), mat(color, { emissive: color, emissiveIntensity: 0.2 })); m.rotation.z = (i * Math.PI) / 3; g.add(m); }
  return g;
}
export function clockIcon() {
  const g = new THREE.Group(); g.name = 'reloj';
  const f = mesh(G.cyl(0.45, 0.45, 0.1, 28), mat('#ffffff'), 0, 0, 0); f.rotation.x = Math.PI / 2; g.add(f);
  const r = mesh(G.torus(0.45, 0.05), mat(COLORS.ink)); g.add(r);
  const h = mesh(G.box(0.05, 0.25, 0.03), mat(COLORS.ink), 0, 0.12, 0.07); g.add(h);
  const m = mesh(G.box(0.04, 0.34, 0.03), mat(COLORS.red), 0.08, -0.08, 0.08); m.rotation.z = 2.2; g.add(m);
  return g;
}
export function calendarIcon(text = '1') {
  const g = new THREE.Group(); g.name = 'calendario';
  g.add(mesh(G.box(0.8, 0.8, 0.1), mat('#ffffff'), 0, 0, 0));
  g.add(mesh(G.box(0.8, 0.2, 0.11), mat(COLORS.red), 0, 0.3, 0));
  const p = textPlane(text, 0.6, 0.5, { size: 120, px: 256 }); p.position.set(0, -0.08, 0.056); g.add(p);
  return g;
}
export function bookIcon(color = COLORS.ink, title = '') {
  const g = new THREE.Group(); g.name = 'libro';
  g.add(mesh(G.box(0.18, 0.9, 0.62), mat(color), 0, 0.45, 0));
  g.add(mesh(G.box(0.15, 0.86, 0.6), mat('#f3efe4'), 0.02, 0.45, 0.012));
  if (title) { const p = textPlane(title, 0.8, 0.14, { bg: color, fg: '#ffffff', size: 70, px: 256 }); p.rotation.set(0, -Math.PI / 2, Math.PI / 2); p.position.set(-0.091, 0.45, 0); g.add(p); }
  return g;
}
export function gauge({ r = 0.9, value = 0.5 } = {}) {
  const g = new THREE.Group(); g.name = 'indicador';
  g.add(mesh(G.cyl(0.35, 0.45, 0.25, 20), mat('#d0d6d8'), 0, 0.12, 0));
  g.add(mesh(G.box(0.12, 1.2, 0.12), mat('#9aa5a8'), 0, 0.8, 0));
  const face = new THREE.Group(); face.position.y = 1.5; g.add(face);
  face.add(mesh(new THREE.CircleGeometry(r * 1.15, 40, 0, Math.PI), mat('#ffffff')));
  const seg = [[0, 0.6, COLORS.red], [0.6, 0.85, COLORS.yellow], [0.85, 1, COLORS.green]];
  seg.forEach(([a, b, c]) => {
    const arc = (b - a) * Math.PI; const m = mesh(new THREE.TorusGeometry(r, 0.09, 8, 30, arc), mat(c), 0, 0, 0.02);
    m.rotation.z = Math.PI - b * Math.PI; face.add(m);
  });
  const ng = new THREE.BoxGeometry(r * 0.92, 0.06, 0.05); ng.translate(r * 0.46, 0, 0);
  const needle = mesh(ng, mat(COLORS.ink), 0, 0, 0.08); face.add(needle);
  face.add(mesh(G.cyl(0.08, 0.08, 0.06, 16), mat(COLORS.ink), 0, 0, 0.08).rotateX(Math.PI / 2));
  g.userData = { needle, face, value, set(v) { this.value = v; needle.rotation.z = Math.PI * (1 - Math.max(0, Math.min(1, v))); } };
  g.userData.set(value);
  return g;
}
/** Barra para gráficos: origen en la base, alto = scale.y */
export function bar({ w = 0.6, d = 0.6, color = COLORS.cold, h = 1 } = {}) {
  const gm = geo(`bar${w},${d}`, () => { const b = new THREE.BoxGeometry(w, 1, d); b.translate(0, 0.5, 0); return b; });
  const m = mesh(gm, mat(color, { roughness: 0.55 })); m.scale.y = Math.max(0.001, h); return m;
}
export function pedestal(color = COLORS.paper) {
  const g = new THREE.Group(); g.name = 'pedestal';
  g.add(mesh(G.cyl(0.9, 1.0, 0.3, 32), mat(color, { roughness: 0.7 }), 0, 0.15, 0));
  g.add(mesh(G.cyl(1.0, 1.0, 0.04, 32), mat(COLORS.ink), 0, 0.02, 0));
  return g;
}
/** Rebanada de "queso suizo" con agujeros [{x,y,r}] */
export function cheeseSlice(holes = [], { w = 2.4, h = 2.4, color = COLORS.yellow } = {}) {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath();
  holes.forEach(({ x, y, r }) => { const p = new THREE.Path(); p.absarc(x, y, r, 0, Math.PI * 2, true); s.holes.push(p); });
  const gm = new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 20 });
  gm.translate(0, 0, -0.09);
  const m = mesh(gm, mat(color, { roughness: 0.6 }));
  return m;
}
export function ship() {
  const g = new THREE.Group(); g.name = 'barco';
  const s = new THREE.Shape(); s.moveTo(-2.2, 0.6); s.lineTo(2.6, 0.6); s.lineTo(1.9, -0.5); s.lineTo(-1.8, -0.5); s.closePath();
  const hull = mesh(new THREE.ExtrudeGeometry(s, { depth: 1.4, bevelEnabled: false }), mat('#5a63c9')); hull.position.z = -0.7; g.add(hull);
  g.add(mesh(G.box(2.2, 0.8, 1.2), mat('#ffffff'), -0.3, 1.0, 0)); g.add(mesh(G.box(1.2, 0.6, 1.0), mat('#ffffff'), -0.4, 1.7, 0));
  g.add(mesh(G.cyl(0.18, 0.2, 0.7, 14), mat(COLORS.red), 0.5, 1.9, 0));
  return g;
}
export function rock(s = 1, color = '#8a7a5a') {
  const m = mesh(new THREE.DodecahedronGeometry(s, 0), mat(color, { flatShading: true, roughness: 1 })); m.scale.y = 1.25; return m;
}
export function brokenBox() {
  const g = new THREE.Group(); g.name = 'caja rota';
  const a = box({ w: 0.5, h: 0.34, d: 0.4, color: '#a98a5a' }); a.rotation.z = 0.25; g.add(a);
  const p = mesh(G.box(0.22, 0.03, 0.3), mat('#a98a5a'), 0.38, 0.02, 0.1); p.rotation.y = 0.6; g.add(p);
  const v = vial('#ffffff', COLORS.red); v.rotation.z = Math.PI / 2; v.position.set(-0.4, 0.08, 0.25); g.add(v);
  return g;
}
export function arrowMark(len = 2, color = COLORS.ink) {
  const s = new THREE.Shape(); const w = 0.18, hw = 0.42, hl = 0.6;
  s.moveTo(0, -w); s.lineTo(len - hl, -w); s.lineTo(len - hl, -hw); s.lineTo(len, 0); s.lineTo(len - hl, hw); s.lineTo(len - hl, w); s.lineTo(0, w); s.closePath();
  const m = new THREE.Mesh(new THREE.ShapeGeometry(s), mat(color)); m.rotation.x = -Math.PI / 2; m.position.y = 0.02; m.receiveShadow = true;
  return m;
}
export function phone() {
  const g = new THREE.Group(); g.name = 'celular';
  g.add(mesh(G.box(0.4, 0.8, 0.06), mat('#22282b'), 0, 0.4, 0));
  const scr = textPlane(['ALERTA', 'Heladera 9,4 °C'], 0.34, 0.68, { bg: '#3a0f0f', fg: '#ff8a80', size: 52, sub: 30, px: 256 }); scr.position.set(0, 0.4, 0.032); g.add(scr);
  return g;
}
export function syringe() {
  const g = new THREE.Group(); g.name = 'jeringa';
  const b = mesh(G.cyl(0.07, 0.07, 0.7, 16), mat('#ffffff', { transparent: true, opacity: 0.8 }), 0, 0, 0); b.rotation.z = Math.PI / 2; g.add(b);
  const p = mesh(G.cyl(0.03, 0.03, 0.4, 10), mat(COLORS.purple), 0.5, 0, 0); p.rotation.z = Math.PI / 2; g.add(p);
  const t = mesh(G.cyl(0.02, 0.04, 0.12, 10), mat('#ffffff'), -0.41, 0, 0); t.rotation.z = Math.PI / 2; g.add(t);
  return g;
}
export function sign(text, { w = 2.2, h = 0.6, bg = COLORS.red, fg = '#ffffff', post = 1.4 } = {}) {
  const g = new THREE.Group(); g.name = 'cartel';
  if (post) { g.add(mesh(G.box(0.07, post, 0.07), mat('#6b7478'), -w / 2 + 0.1, post / 2, 0)); g.add(mesh(G.box(0.07, post, 0.07), mat('#6b7478'), w / 2 - 0.1, post / 2, 0)); }
  const p = textPlane(text, w, h, { bg, fg, size: 80, px: 512 }); p.position.y = post + h / 2; g.add(p);
  const back = mesh(G.box(w, h, 0.03), mat(bg), 0, post + h / 2, -0.02); g.add(back);
  return g;
}
export function cage(w = 3, d = 2.4, h = 2) {
  const g = new THREE.Group(); g.name = 'jaula'; const m = mat('#7d878a', { metalness: 0.5, roughness: 0.4 });
  const posts = [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]];
  posts.forEach(([x, z]) => g.add(mesh(G.box(0.06, h, 0.06), m, x, h / 2, z)));
  for (let i = 0; i <= Math.round(w / 0.25); i++) { const x = -w / 2 + i * (w / Math.round(w / 0.25)); g.add(mesh(G.box(0.02, h, 0.02), m, x, h / 2, d / 2)); g.add(mesh(G.box(0.02, h, 0.02), m, x, h / 2, -d / 2)); }
  for (let i = 0; i <= Math.round(d / 0.25); i++) { const z = -d / 2 + i * (d / Math.round(d / 0.25)); g.add(mesh(G.box(0.02, h, 0.02), m, w / 2, h / 2, z)); }
  for (const y of [0.05, h]) { g.add(mesh(G.box(w, 0.04, 0.04), m, 0, y, d / 2)); g.add(mesh(G.box(w, 0.04, 0.04), m, 0, y, -d / 2)); g.add(mesh(G.box(0.04, 0.04, d), m, w / 2, y, 0)); g.add(mesh(G.box(0.04, 0.04, d), m, -w / 2, y, 0)); }
  return g;
}
export function window3d(w = 2, h = 1.2) {
  const g = new THREE.Group(); g.name = 'ventana';
  g.add(mesh(G.box(w, h, 0.06), mat('#bfe3f0', { transparent: true, opacity: 0.45, roughness: 0.05 }), 0, 0, 0));
  for (const [x, y, ww, hh] of [[0, h / 2, w, 0.08], [0, -h / 2, w, 0.08], [-w / 2, 0, 0.08, h], [w / 2, 0, 0.08, h], [0, 0, 0.05, h]]) g.add(mesh(G.box(ww, hh, 0.1), mat('#f4f6f3'), x, y, 0));
  return g;
}
export function curtain(w = 2, h = 1.3) {
  const m = mesh(G.box(w, h, 0.04), mat('#d6dde0', { roughness: 0.95 }), 0, 0, 0); m.name = 'cortina'; return m;
}
export function shield(color = COLORS.green) {
  const s = new THREE.Shape(); s.moveTo(0, 0.6); s.quadraticCurveTo(0.5, 0.55, 0.5, 0.3); s.quadraticCurveTo(0.45, -0.3, 0, -0.6); s.quadraticCurveTo(-0.45, -0.3, -0.5, 0.3); s.quadraticCurveTo(-0.5, 0.55, 0, 0.6);
  const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }), mat(color)); m.name = 'escudo'; return m;
}
export function magnifier() {
  const g = new THREE.Group(); g.name = 'lupa';
  g.add(mesh(G.torus(0.3, 0.05), mat(COLORS.ink)));
  g.add(mesh(new THREE.CircleGeometry(0.3, 24), mat('#bfe3f0', { transparent: true, opacity: 0.5 })));
  const h = mesh(G.box(0.08, 0.5, 0.08), mat(COLORS.ink), 0.32, -0.32, 0); h.rotation.z = Math.PI / 4; g.add(h);
  return g;
}
export function people(roles, spacing = 0.7) {
  const g = new THREE.Group(); roles.forEach((r, i) => { const p = person(r); p.position.x = (i - (roles.length - 1) / 2) * spacing; g.add(p); }); return g;
}
