// Juego "El primer mes de Luz": Luz recorre el depósito y resuelve situaciones de los parciales.
// Usa el mismo Stage y Runner que el resto de la web: el mundo se arma como un capítulo con setup()
// y el bucle del juego corre con c.loop(). Las preguntas y sus citas vienen de js/content/juego.js (generado).
import * as THREE from 'three';
import * as M from '../engine/models.js';
import { depotBase, fillRack } from '../engine/kits.js';
import { h, sourceBlock } from '../ui/dom.js';
import { MISIONES, QUIEN, ESTACIONES } from '../content/juego.js';

const SAVE = 'gsd-juego';
const C = M.COLORS;
const LETRAS = 'abcdefgh';
const BOUNDS = { x0: -10.5, x1: 10.5, z0: -6.5, z1: 6.5 };
const CELL = 0.25, RADIUS = 0.32, SPEED = 3.1;
const ZONAS = {
  almacen: { n: 'Estanterías', p: [1.5, 1.05, -1.15] },
  frio: { n: 'Cadena de frío', p: [-6.45, 1.1, -5.9] },
  noaptos: { n: 'No aptos', p: [8.2, 0.35, 4.7] },
  salida: { n: 'Stage de salida', p: [9.0, 0.3, -1.2] },
};

const fresh = () => ({ m: 0, r: 0, res: {}, intro: true, fin: false });
let S = fresh();
try {
  const s = JSON.parse(localStorage.getItem(SAVE) || 'null');
  if (s && Number.isInteger(s.m) && s.m >= 0 && s.m < MISIONES.length) {
    const ids = new Set(MISIONES.flatMap(m => m.retos.map(r => r.id)));
    S = { ...fresh(), m: s.m, r: Math.max(0, Math.min(MISIONES[s.m].retos.length, Number.isInteger(s.r) ? s.r : 0)), fin: s.fin === true,
      res: Object.fromEntries(Object.entries(s.res || {}).filter(([id, r]) => ids.has(id) && r && typeof r.ok === 'boolean')) };
  }
} catch (_) { /* una partida dañada se reinicia sin bloquear el juego */ }
const save = () => { try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (_) { /* sin almacenamiento */ } };
const pts = () => Object.values(S.res).filter(r => r.ok).length * 10;
const total = MISIONES.reduce((n, m) => n + m.retos.length, 0);

export function renderJuego(app, env) {
  const { stage, runner } = env;
  document.title = 'Juego: el primer mes de Luz | Entendiendo la Gestión de Stock y Depósitos';
  app.className = 'view-game'; app.innerHTML = '';
  const ac = new AbortController(); const sig = { signal: ac.signal };
  env.onLeave(() => {
    ac.abort(); clearTimeout(hintTimer); stage.controls.enabled = true;
    // También se sale a páginas sin escena: hay que invalidar efectos pendientes.
    runner.gen++; runner.tweens = []; runner.loops = [];
  });

  // ------------------------------------------------------------------ interfaz
  const stageEl = h('div', { class: 'game-stage' });
  const misEl = h('p', { class: 'g-mis' }), objEl = h('p', { class: 'g-obj' }), ptsEl = h('p', { class: 'g-pts', 'aria-live': 'polite' });
  const btnMenu = h('button', { class: 'btn btn-small', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'g-drawer' }, 'Misiones');
  const top = h('header', { class: 'g-top' }, h('div', { class: 'g-top-t' }, misEl, objEl), ptsEl, btnMenu);
  const dlg = h('section', { class: 'g-dialog', role: 'dialog', 'aria-label': 'Situación de la misión', 'aria-live': 'polite', hidden: true });
  const knob = h('span', { class: 'g-knob' });
  const joy = h('div', { class: 'g-joy', 'aria-hidden': 'true' }, knob);
  const btnGo = h('button', { class: 'g-go', type: 'button' }, 'Ir al objetivo');
  const drawer = h('aside', { class: 'g-drawer', id: 'g-drawer', hidden: true, 'aria-label': 'Misiones' });
  const hint = h('p', { class: 'g-hint' }, matchMedia('(pointer: coarse)').matches ? 'Mové a Luz con el círculo de abajo o tocá el piso.' : 'Mové a Luz con las flechas o W A S D, o hacé clic en el piso.');
  app.append(h('div', { class: 'game' }, stageEl, top, hint, dlg, joy, btnGo, drawer));
  const hintTimer = setTimeout(() => hint.classList.add('is-gone'), 6000);

  stage.mount(stageEl); stage.setShift(0); stage.setLift(0);
  stage.controls.enabled = false; stage.controls.autoRotate = false;

  // ------------------------------------------------------------------ mundo
  let c = null;                      // contexto de animación del runner
  const W = {};                      // objetos del mundo
  let grid = null;
  let missionEpoch = 0;
  let entranceReady = true;
  const chapter = { title: 'Juego', steps: [], view: [[-5, 10, 12], [-5, 0, 3]], setup: build, autostart: cc => cc.loop(update) };
  runner.ui = {}; runner.speed = 1; runner.load(chapter);

  function build(cc) {
    c = cc;
    depotBase(c);
    fillRack(c, c.o.racks[0], 22); fillRack(c, c.o.racks[1], 16, { box: k => (k < 6 ? { label: 'Amoxicilina', color: '#d9c08a' } : {}) });
    W.compras = c.add(M.desk('Compras'), 2.6, 0, 5.5, Math.PI);
    c.add(M.floorZone(3, 2.2, C.purple, 'Compras', { fill: 0.06 }), 2.6, 0, 5.5);
    // cuadro de mandos: pantalla grande con indicadores
    W.tablero = new THREE.Group();
    W.tablero.add(M.mesh(M.G.box(0.12, 1.2, 0.12), M.mat('#2b2f31'), 0, 0.6, 0));
    W.tablero.add(M.mesh(M.G.box(2.5, 1.5, 0.1), M.mat('#2b2f31'), 0, 1.85, 0));
    const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 600; W.tabCv = cv;
    W.tabTex = new THREE.CanvasTexture(cv); W.tabTex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(M.G.plane(2.36, 1.38), new THREE.MeshBasicMaterial({ map: W.tabTex })); scr.position.set(0, 1.85, 0.06); W.tablero.add(scr);
    c.add(W.tablero, -1.4, 0, 6.1, Math.PI); drawTablero(false);
    // la inspección: ventana con sol, sándwich, caja contra la pared, termómetro y cebos
    W.ventana = c.add(M.window3d(2, 1.2), 5.4, 1.7, -6.84);
    W.sol = c.add(M.mesh(M.G.box(2.2, 0.01, 2.6), new THREE.MeshBasicMaterial({ color: '#fff1b8', transparent: true, opacity: 0.55 })), 5.4, 0.02, -5.4);
    const sand = new THREE.Group(); sand.add(M.mesh(M.G.box(0.3, 0.05, 0.2), M.mat('#e8c27a'), 0, 0, 0)); sand.add(M.mesh(M.G.box(0.3, 0.04, 0.2), M.mat('#7aa84a'), 0, 0.045, 0)); sand.add(M.mesh(M.G.box(0.3, 0.05, 0.2), M.mat('#e8c27a'), 0, 0.09, 0));
    const r1 = c.o.racks[1]; const sp = r1.userData.slot(2, 1, 2, 3); sand.position.copy(sp); sand.position.y += 0.02; r1.add(sand); W.sandwich = sand;
    W.pared = c.add(M.box({ w: 0.6, h: 0.4, d: 0.5, label: 'Gasas' }), 7.2, 0.2, -6.6);
    W.term = c.add(M.thermometer(C.red), -1.6, 0.9, -6.75);
    W.termTxt = c.add(M.textPlane('24 °C', 0.7, 0.35, { bg: '#ffffff', size: 90, px: 256 }), -1.0, 1.6, -6.84);
    for (const x of [-3.4, -0.2]) c.add(M.box({ w: 0.25, h: 0.12, d: 0.18, color: '#2b2f31' }), x, 0.06, -6.6);
    // camión de Norgreen en el patio
    W.truck = c.add(M.truck({ label: 'Norgreen SA', stripe: C.purple }), -26, 0, 0, -Math.PI / 2);
    // personas
    W.luz = c.add(M.person('luz'), -4.2, 0, 3.0, Math.PI);
    const ring = M.mesh(new THREE.RingGeometry(0.34, 0.44, 32), new THREE.MeshBasicMaterial({ color: C.yellow, side: THREE.DoubleSide }), 0, 0.03, 0); ring.rotation.x = -Math.PI / 2; W.luz.add(ring);
    c.tag(W.luz, 'Luz', 'in', { y: 2.15 });
    W.npc = {
      ines: c.add(M.person('jefe'), -4.6, 0, 5.0, Math.PI),
      tomas: c.add(M.person('operario'), -3.6, 0, 1.0, -Math.PI / 2),
      ruben: c.add(M.person('chofer'), -12.6, 0, 3.0, Math.PI / 2),
      sofia: c.add(M.person('enfermera'), 4.4, 0, 4.4, -Math.PI / 2),
    };
    for (const [k, p] of Object.entries(W.npc)) c.tag(p, QUIEN[k].n, 'node', { y: 2.15 });
    W.npc.sofia.visible = false;
    // baliza del objetivo
    W.beacon = new THREE.Group();
    const cone = M.mesh(new THREE.ConeGeometry(0.28, 0.55, 18), M.mat(C.yellow, { emissive: C.yellow, emissiveIntensity: 0.5 }), 0, 2.9, 0); cone.rotation.x = Math.PI; W.beacon.add(cone);
    const bring = M.mesh(new THREE.RingGeometry(0.75, 0.95, 40), new THREE.MeshBasicMaterial({ color: C.yellow, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }), 0, 0.04, 0); bring.rotation.x = -Math.PI / 2; W.beacon.add(bring);
    W.beaconCone = cone; W.beacon.visible = false; c.world.add(W.beacon);
    W.fx = new THREE.Group(); c.world.add(W.fx);
    grid = buildGrid();
  }

  function drawTablero(conRec) {
    const x = W.tabCv.getContext('2d');
    x.fillStyle = C.ink; x.fillRect(0, 0, 1000, 600);
    x.fillStyle = C.yellow; x.fillRect(0, 0, 1000, 12);
    x.fillStyle = '#ffffff'; x.font = '700 58px "Barlow Condensed", sans-serif'; x.textBaseline = 'top'; x.fillText('Cuadro de mandos · Depósito', 40, 40);
    const tiles = [['Índice de rotación', '1,05', C.green], ['Cobertura', '28,6 días', C.green], ['Roturas del mes', '3', C.orange], ['Eficiencia en la recepción', conRec ? '86,7 %' : '86,7 %', C.red]];
    tiles.forEach(([l, v, col], i) => {
      const tx = 40 + (i % 2) * 470, ty = 140 + Math.floor(i / 2) * 220;
      x.fillStyle = '#1c4750'; x.fillRect(tx, ty, 450, 200); x.fillStyle = col; x.fillRect(tx, ty, 12, 200);
      x.fillStyle = '#cfe0dc'; x.font = '400 36px "Atkinson Hyperlegible", sans-serif'; x.fillText(l, tx + 34, ty + 24);
      x.fillStyle = '#ffffff'; x.font = '700 92px "Barlow Condensed", sans-serif'; x.fillText(v, tx + 34, ty + 78);
    });
    x.fillStyle = '#cfe0dc'; x.font = '400 28px "Atkinson Hyperlegible", sans-serif'; x.fillText('Meta de recepción: más de 90 %', 40, 568);
    W.tabTex.needsUpdate = true;
  }

  // ------------------------------------------------------------------ grilla para caminar (A*)
  function buildGrid() {
    const nx = Math.round((BOUNDS.x1 - BOUNDS.x0) / CELL) + 1, nz = Math.round((BOUNDS.z1 - BOUNDS.z0) / CELL) + 1;
    const block = new Uint8Array(nx * nz);
    const solids = [...c.o.racks, ...c.o.fridges, c.o.cage, c.o.desk, W.compras, W.tablero, W.pared, c.o.badSign];
    const box = new THREE.Box3();
    c.world.updateMatrixWorld(true);
    for (const o of solids) {
      if (!o) continue; box.setFromObject(o);
      for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
        const x = BOUNDS.x0 + i * CELL, z = BOUNDS.z0 + k * CELL;
        if (x > box.min.x - RADIUS && x < box.max.x + RADIUS && z > box.min.z - RADIUS && z < box.max.z + RADIUS) block[i * nz + k] = 1;
      }
    }
    return { nx, nz, block };
  }
  const cellOf = (x, z) => [Math.round((x - BOUNDS.x0) / CELL), Math.round((z - BOUNDS.z0) / CELL)];
  const free = (i, k) => i >= 0 && k >= 0 && i < grid.nx && k < grid.nz && !grid.block[i * grid.nz + k];
  const freeAt = (x, z) => { const [i, k] = cellOf(x, z); return free(i, k); };
  const posOf = (i, k) => [BOUNDS.x0 + i * CELL, BOUNDS.z0 + k * CELL];
  function nearestFree(x, z) {
    const [i0, k0] = cellOf(Math.min(BOUNDS.x1, Math.max(BOUNDS.x0, x)), Math.min(BOUNDS.z1, Math.max(BOUNDS.z0, z)));
    for (let r = 0; r < 30; r++) for (let di = -r; di <= r; di++) for (let dk = -r; dk <= r; dk++) {
      if (Math.max(Math.abs(di), Math.abs(dk)) !== r) continue;
      if (free(i0 + di, k0 + dk)) return [i0 + di, k0 + dk];
    }
    return [i0, k0];
  }
  function findPath(from, to) {
    const [si, sk] = nearestFree(from[0], from[1]), [ti, tk] = nearestFree(to[0], to[1]);
    const N = grid.nx * grid.nz, g = new Float32Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
    const open = [[0, si, sk]]; g[si * grid.nz + sk] = 0;
    const hh = (i, k) => Math.hypot(i - ti, k - tk);
    while (open.length) {
      let bi = 0; for (let q = 1; q < open.length; q++) if (open[q][0] < open[bi][0]) bi = q;
      const [, i, k] = open.splice(bi, 1)[0]; const id = i * grid.nz + k;
      if (closed[id]) continue; closed[id] = 1;
      if (i === ti && k === tk) break;
      for (let di = -1; di <= 1; di++) for (let dk = -1; dk <= 1; dk++) {
        if (!di && !dk) continue; const ni = i + di, nk = k + dk;
        if (!free(ni, nk) || (di && dk && (!free(i + di, k) || !free(i, k + dk)))) continue;
        const nid = ni * grid.nz + nk, ng = g[id] + (di && dk ? 1.414 : 1);
        if (ng < g[nid]) { g[nid] = ng; prev[nid] = id; open.push([ng + hh(ni, nk), ni, nk]); }
      }
    }
    let id = ti * grid.nz + tk; if (prev[id] < 0 && id !== si * grid.nz + sk) return [posOf(ti, tk)];
    const cells = []; while (id >= 0) { cells.push([Math.floor(id / grid.nz), id % grid.nz]); id = prev[id]; }
    cells.reverse();
    // suavizado: saltar puntos con línea de vista
    const pts = cells.map(([i, k]) => posOf(i, k)); const out = [pts[0]];
    let a = 0;
    while (a < pts.length - 1) { let b = pts.length - 1; while (b > a + 1 && !sight(pts[a], pts[b])) b--; out.push(pts[b]); a = b; }
    return out.slice(1);
  }
  function sight(a, b) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.ceil(d / (CELL * 0.5)); for (let s = 1; s < n; s++) { const t = s / n; if (!freeAt(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)) return false; } return true; }

  // ------------------------------------------------------------------ movimiento y cámara
  const keys = new Set(); const joyV = { x: 0, z: 0 };
  let walkPath = null, walked = 0, busy = false, arrived = false, target = null;
  const npcPaths = new Map();
  const camOff = new THREE.Vector3(); const tmp = new THREE.Vector3();

  function update(dt) {
    const luz = W.luz; if (!luz) return;
    let mx = 0, mz = 0;
    if (!busy && drawer.hidden) {
      if (keys.has('ArrowLeft') || keys.has('a')) mx -= 1; if (keys.has('ArrowRight') || keys.has('d')) mx += 1;
      if (keys.has('ArrowUp') || keys.has('w')) mz -= 1; if (keys.has('ArrowDown') || keys.has('s')) mz += 1;
      mx += joyV.x; mz += joyV.z;
    }
    const mag = Math.hypot(mx, mz);
    if (mag > 0.15) { walkPath = null; step(luz, mx / Math.max(1, mag), mz / Math.max(1, mag), dt); }
    else if (!busy && drawer.hidden && walkPath && walkPath.length) {
      const [tx, tz] = walkPath[0]; const dx = tx - luz.position.x, dz = tz - luz.position.z; const d = Math.hypot(dx, dz);
      if (d < 0.12) walkPath.shift(); else step(luz, dx / d, dz / d, dt, true, d);
      if (!walkPath.length) { walkPath = null; luz.userData.rest(); }
    } else luz.userData.rest();
    // NPC que caminan a su lugar
    for (const [p, path] of npcPaths) {
      if (!path.length) { npcPaths.delete(p); p.userData.rest(); if (p.userData.lookAt) faceTo(p, ...p.userData.lookAt); continue; }
      const [tx, tz] = path[0]; const dx = tx - p.position.x, dz = tz - p.position.z; const d = Math.hypot(dx, dz);
      if (d < 0.12) path.shift(); else { const s = Math.min(d, 2.4 * dt); p.position.x += dx / d * s; p.position.z += dz / d * s; turn(p, Math.atan2(dx, dz), dt); p.userData._w = (p.userData._w || 0) + s; p.userData.walk(p.userData._w); }
    }
    // llegada al objetivo
    if (target && !busy && drawer.hidden) {
      const st = ESTACIONES[target]; const d = Math.hypot(st.p[0] - luz.position.x, st.p[1] - luz.position.z);
      if (d < 1.1 && !arrived && (mis().id !== 'entrada' || entranceReady)) { arrived = true; walkPath = null; luz.userData.rest(); onArrive(); }
    }
    // cámara que sigue a Luz
    const portrait = stageEl.clientWidth < stageEl.clientHeight;
    camOff.set(0, portrait ? 11.5 : 8.6, portrait ? 10.5 : 8.8);
    const k = 1 - Math.exp(-dt * 3.2);
    tmp.copy(luz.position).add(camOff); stage.camera.position.lerp(tmp, k);
    tmp.copy(luz.position); tmp.y += 0.9; stage.controls.target.lerp(tmp, k);
    if (W.beacon.visible) { W.beaconCone.position.y = 2.9 + Math.sin(performance.now() / 260) * 0.18; W.beaconCone.rotation.y += dt * 1.5; }
  }
  function step(p, dx, dz, dt, auto, distance = Infinity) {
    const s = Math.min(SPEED * dt, distance); const nx = p.position.x + dx * s, nz = p.position.z + dz * s;
    let moved = false;
    if (auto || freeAt(nx, nz)) { p.position.x = nx; p.position.z = nz; moved = true; }
    else if (freeAt(nx, p.position.z)) { p.position.x = nx; moved = true; }
    else if (freeAt(p.position.x, nz)) { p.position.z = nz; moved = true; }
    p.position.x = Math.min(BOUNDS.x1, Math.max(BOUNDS.x0, p.position.x)); p.position.z = Math.min(BOUNDS.z1, Math.max(BOUNDS.z0, p.position.z));
    turn(p, Math.atan2(dx, dz), dt);
    if (moved) { walked += s; p.userData.walk(walked); arrived = arrived && target && Math.hypot(ESTACIONES[target].p[0] - p.position.x, ESTACIONES[target].p[1] - p.position.z) < 1.6; }
  }
  function turn(p, ang, dt) { const d = ((ang - p.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI; p.rotation.y += d * Math.min(1, dt * 10); }
  function faceTo(p, x, z) { p.rotation.y = Math.atan2(x - p.position.x, z - p.position.z); }
  function walkTo(x, z) { if (busy) return; walkPath = findPath([W.luz.position.x, W.luz.position.z], [x, z]); }
  function npcTo(key, x, z, look) {
    const p = W.npc[key]; if (!p) return; p.visible = true;
    const [i, k] = nearestFree(x, z); const [fx, fz] = posOf(i, k);
    p.userData.lookAt = look; npcPaths.set(p, findPath([p.position.x, p.position.z], [fx, fz]));
  }

  // teclado, joystick y toque en el piso
  window.addEventListener('keydown', e => {
    if (/input|textarea|select/i.test(e.target.tagName)) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'w', 'a', 's', 'd'].includes(k) && !busy) { keys.add(k); if (k.startsWith('Arrow')) e.preventDefault(); }
  }, sig);
  window.addEventListener('keyup', e => keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key), sig);
  window.addEventListener('blur', () => keys.clear(), sig);
  let joyId = null; const JR = 46;
  joy.addEventListener('pointerdown', e => { joyId = e.pointerId; joy.setPointerCapture(e.pointerId); moveJoy(e); }, sig);
  joy.addEventListener('pointermove', e => { if (e.pointerId === joyId) moveJoy(e); }, sig);
  const endJoy = e => { if (e.pointerId !== joyId) return; joyId = null; joyV.x = joyV.z = 0; knob.style.transform = ''; };
  joy.addEventListener('pointerup', endJoy, sig); joy.addEventListener('pointercancel', endJoy, sig);
  function moveJoy(e) {
    const r = joy.getBoundingClientRect(); let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy); if (d > JR) { dx *= JR / d; dy *= JR / d; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`; joyV.x = dx / JR; joyV.z = dy / JR;
  }
  const canvas = stage.renderer.domElement; let down = null;
  canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; }, sig);
  canvas.addEventListener('pointerup', e => {
    if (!down || busy) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); const quick = performance.now() - down.t < 500; down = null;
    if (moved > 10 || !quick) return;
    const r = canvas.getBoundingClientRect(); const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, stage.camera);
    const hit = ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3());
    if (hit) walkTo(hit.x, hit.z);
  }, sig);
  btnGo.onclick = () => { if (target) walkTo(...ESTACIONES[target].p); };
  btnMenu.onclick = () => toggleDrawer();

  // ------------------------------------------------------------------ efectos en la escena
  const alive = () => c && c.alive;
  function ftag(target, text, kind = 'info', o = {}) { const t = c.tag(target, text, kind, { y: 1.6, ...o }); t.element.classList.add('g-fx'); return t; }
  function clearFx() { c.clearTags('.g-fx'); while (W.fx.children.length) W.fx.remove(W.fx.children[0]); c.clearMetrics(); }
  // vuelo en arco hasta un punto del mundo
  function fly(obj, [x, y, z], dur = 1) {
    // W.fx tiene transformación identidad; conservar allí los objetos permite limpiarlos.
    if (obj.parent !== W.fx) W.fx.attach(obj);
    const p0 = obj.position.clone(); const arc = 1.2 + Math.hypot(x - p0.x, z - p0.z) * 0.08;
    return c.tween(dur, e => { obj.position.set(p0.x + (x - p0.x) * e, p0.y + (y - p0.y) * e + arc * 4 * e * (1 - e), p0.z + (z - p0.z) * e); });
  }
  const st = id => ESTACIONES[id].p;

  async function prepMission(i) {
    const epoch = missionEpoch;
    clearFx(); npcPaths.clear();
    W.npc.sofia.visible = false;
    const mid = MISIONES[i].id;
    entranceReady = mid !== 'entrada';
    if (mid === 'entrada') {
      W.carga = W.tergo = null;
      W.truck.position.set(-26, 0, 0); W.truck.rotation.y = -Math.PI / 2; W.npc.ruben.visible = false;
      c.path(W.truck, [[-14.55, 0]], 5, { reverse: true }).then(() => {
        if (!alive() || epoch !== missionEpoch) return; W.npc.ruben.visible = true; W.npc.ruben.position.set(-12.4, 0, 2.6); npcTo('ruben', -10.0, 2.4, st('entrada'));
        W.carga = M.palletLoad(8, { label: 'Ampicilina' }); W.carga.position.set(-9.4, 0, -0.9); W.fx.add(W.carga); c.pop(W.carga);
        W.tergo = M.box({ w: 0.5, h: 0.4, d: 0.45, color: '#f2f4f1', label: 'Figastrín' }); W.tergo.position.set(-8.4, 0.2, -1.4); W.fx.add(W.tergo); c.pop(W.tergo);
        entranceReady = true;
      });
    } else {
      W.truck.position.set(-14.55, 0, 0); W.npc.ruben.visible = false;
      if (i > 0 && MISIONES[i - 1].id === 'entrada') c.path(W.truck, [[-30, 0]], 6);
    }
  }
  function spawnAt(stationId, r) {
    // elementos que aparecen al empezar un desafío
    const s = st(stationId);
    if (r.fx === 'zona') { const b = M.box({ w: 0.5, h: 0.36, d: 0.45, label: r.item.split(' ')[0], color: r.id === 'aplastada' ? '#a98a5a' : r.id === 'insulina' ? '#e9f1f6' : C.cardboard }); b.position.set(s[0] + 0.6, 0.18, s[1] - 1.0); W.fx.add(b); c.pop(b); W.item = b; ftag(b, r.item, 'info', { y: 0.7 }); }
    if (r.fx === 'fefo') {
      W.lotA = M.box({ w: 0.45, h: 0.3, d: 0.4, color: '#e9f1f6', label: 'Lote A' }); W.lotB = M.box({ w: 0.45, h: 0.3, d: 0.4, color: '#e9f1f6', label: 'Lote B' });
      W.lotA.position.set(s[0] + 0.3, 0.15, s[1] + 0.9); W.lotB.position.set(s[0] + 1.0, 0.15, s[1] + 0.9); W.fx.add(W.lotA, W.lotB);
      ftag(W.lotA, 'Lote A · llegó primero · vence en diciembre', 'info', { y: 0.6 }); ftag(W.lotB, 'Lote B · llegó después · vence en octubre', 'info', { y: 1.1 });
    }
    if (r.fx === 'heladera') { const f = c.o.fridges[1]; f.userData.setTemp && f.userData.setTemp(11); c.pulse(f, C.red, 3); ftag(f, '11 °C: fuera de rango', 'bad', { y: 2.3 }); }
    if (r.fx === 'stock') { ftag(c.o.racks[1], 'Stock físico: 40 cajas', 'level', { y: 2.9 }); c.metric('ped', 'Pedidas al proveedor', '100', 'in'); c.metric('ins', 'Demanda no satisfecha', '50', 'bad'); }
    if (r.fx === 'devolucion') { const b = M.palletLoad(6, { label: 'Antibiótico', color: '#d6c3a0' }); b.position.set(s[0] - 0.8, 0, s[1] + 1.2); b.scale.setScalar(0.8); W.fx.add(b); c.pop(b, 0.5, 0.8); ftag(b, 'Devueltas de planta', 'warn', { y: 1.4 }); }
    if (r.fx === 'remito') { const oc = M.doc('Orden de compra'), re = M.doc('Remito', { color: C.purple }); oc.position.set(-6.0, 1.2, 5.0); re.position.set(-5.2, 1.2, 5.0); oc.rotation.y = re.rotation.y = Math.PI; W.fx.add(oc, re); c.pop(oc); c.pop(re); }
    if (r.id === 'dopamina') { npcTo('sofia', st('compras')[0] + 1.3, st('compras')[1] - 0.6, st('compras')); }
    if (r.metrica) { c.metric(r.metrica[0], r.metrica[1], '?', 'info'); }
  }
  async function react(r, ok, choice) {
    const epoch = missionEpoch;
    const current = () => alive() && epoch === missionEpoch;
    if (!current()) return;
    const s = st(r.at);
    if (r.id === 'norgreen' && W.carga) {
      if (choice === 0) { const bx = W.carga.userData.boxes.slice(4); for (const [k, b] of bx.entries()) { W.fx.attach(b); fly(b, [-8.4 + k * 0.6, 0.18, 0.8], 0.7); c.tint(b, C.red, 0.35); } ftag([-7.6, 0, 0.8], 'Nunca en el piso', 'bad', { y: 0.9 }); }
      if (choice === 2) ftag(W.carga, 'Primero hay que mirar la orden de compra', 'bad', { y: 1.8 });
      const oc = M.doc('Orden de compra'), re = M.doc('Remito', { color: C.purple }); oc.position.set(s[0] - 0.5, 2.6, s[1] + 0.2); re.position.set(s[0] + 0.5, 2.6, s[1] + 0.2); W.fx.add(oc, re); c.pop(oc); c.pop(re);
      ftag([s[0], 3.4, s[1] + 0.2], 'Remito = orden de compra', 'ok', { y: 0 });
      await c.wait(0.6); if (current()) c.path(W.carga, [[-5.6, -0.6]], 2.2, { face: false });
    }
    if (r.id === 'figastrin' && W.tergo) {
      if (ok) { await fly(W.tergo, [-5.3, 1.1, -5.9], 1.1); if (current()) ftag(W.tergo, 'Separado e identificado hasta evaluarlo', 'cold', { y: 0.7 }); }
      else { await fly(W.tergo, [1.5, 1.05, -1.15], 1.1); if (current()) { ftag(W.tergo, 'Se rompió la cadena de frío', 'bad', { y: 0.7 }); await c.wait(1.2); if (current()) { await fly(W.tergo, [-5.3, 1.1, -5.9], 1.1); ftag(W.tergo, 'Va a la heladera, separado', 'cold', { y: 0.7 }); } } }
    }
    if (r.fx === 'zona' && W.item) {
      const item = W.item;
      const right = r.zonas[r.ok], chosen = r.zonas[choice];
      c.clearTags(el => el.classList.contains('g-fx') && el.textContent === r.item);
      await fly(item, ZONAS[chosen].p, 1.1);
      if (!current()) return;
      if (ok) ftag(item, `${ZONAS[right].n}: correcto`, 'ok', { y: 0.8 });
      else { const t = ftag(item, 'No va acá', 'bad', { y: 0.8 }); await c.wait(1); if (!current()) return; c.untag(t); await fly(item, ZONAS[right].p, 1.1); if (current()) ftag(item, `Va en ${ZONAS[right].n.toLowerCase()}`, 'ok', { y: 0.8 }); }
    }
    if (r.fx === 'inspeccion') {
      ftag(W.ventana, 'Sol directo: falta cortina', 'bad', { y: 1.0 }); ftag(W.sandwich, 'No se come en el depósito', 'bad', { y: 0.6 }); ftag(W.pared, 'Falta espacio contra la pared', 'bad', { y: 0.8 });
      ftag(W.termTxt, 'Menos de 30 °C: bien', 'ok', { y: 0.5 });
      await c.wait(2.2); if (!current()) return;
      const cur = M.curtain(2.1, 1.3); cur.position.set(5.4, 1.7, -6.76); W.fx.add(cur); c.pop(cur); W.sol.visible = false;
      c.vanish(W.sandwich); c.to(W.pared, { z: -6.0 }, 0.8);
    }
    if (r.fx === 'fefo') {
      const sal = ZONAS.salida.p; await fly(W.lotB, sal, 1.3); if (current()) ftag(W.lotB, 'FEFO: sale el que vence antes', 'ok', { y: 0.7 });
    }
    if (r.fx === 'heladera') { const f = c.o.fridges[1]; ftag(f, ok ? 'Registrado, avisado y separado' : 'Hay que registrar y avisar', ok ? 'ok' : 'bad', { y: 2.8 }); await c.wait(1.5); if (current() && f.userData.setTemp) f.userData.setTemp(5); }
    if (r.fx === 'stock') { ftag(c.o.racks[1], 'Neto: 40 − 50 = −10', 'bad', { y: 3.5 }); ftag(c.o.racks[1], 'Disponible: 40 + 100 − 50 = 90', 'ok', { y: 4.1 }); }
    if (r.fx === 'devolucion') ftag([s[0] - 0.8, 0, s[1] + 1.2], 'Stock sobrante', 'warn', { y: 2.0 });
    if (r.metrica) c.metric(r.metrica[0], r.metrica[1], r.metrica[2], ok ? 'ok' : 'info');
  }

  // ------------------------------------------------------------------ flujo del juego
  const mis = () => MISIONES[S.m]; const reto = () => mis() && mis().retos[S.r];
  function hud() {
    if (S.fin) { misEl.textContent = 'Resultado del recorrido'; objEl.textContent = Object.keys(S.res).length === total ? 'Luz completó su primer mes.' : 'Quedan situaciones pendientes. Podés elegirlas en Misiones.'; }
    else { misEl.textContent = `Misión ${S.m + 1} de ${MISIONES.length} · ${mis().titulo}`; objEl.textContent = target ? `Llevá a Luz a: ${ESTACIONES[target].n}` : mis().objetivo; }
    ptsEl.textContent = `${pts()} puntos`;
    btnGo.hidden = !target || busy;
  }
  function setTarget(id) {
    target = id; arrived = false;
    const p = ESTACIONES[id].p; W.beacon.position.set(p[0], 0, p[1]); W.beacon.visible = true;
    // las personas que hablan en esta estación van a esperar a Luz
    const speakers = [...new Set(mis().retos.slice(S.r).filter(r => r.at === id).map(r => r.quien).filter(q => q !== 'luz' && q !== 'sofia'))];
    speakers.forEach((q, i) => { if (q === 'ruben') return; npcTo(q, p[0] + (i ? -1.1 : 1.1), p[1] - 0.9, p); });
    hud();
  }
  function clearTarget() { target = null; W.beacon.visible = false; hud(); }

  function startMission(i, fromIntro = true) {
    missionEpoch++; walkPath = null; keys.clear();
    S.m = i;
    if (fromIntro) { S.r = 0; MISIONES[i].retos.forEach(r => delete S.res[r.id]); }
    S.fin = false; save();
    prepMission(i); clearTarget();
    if (S.r >= mis().retos.length) missionEnd();
    else if (S.r === 0) showIntro(); else setTarget(reto().at);
  }
  function onArrive() { const r = reto(); if (r && r.at === target) openReto(r); }

  function speaker(q) { const p = QUIEN[q]; return h('div', { class: 'g-who' }, h('span', { class: 'g-ava', style: `background:${p.c}` }, p.n[0]), h('p', {}, h('strong', {}, p.n), h('span', {}, p.r))); }
  function openDialog(...kids) { busy = true; walkPath = null; keys.clear(); joyV.x = joyV.z = 0; knob.style.transform = ''; dlg.replaceChildren(...kids.filter(k => k != null && k !== false)); dlg.hidden = false; dlg.scrollTop = 0; app.classList.add('is-talking'); stage.setShift(-0.22); stage.setLift(0.22); hud(); const f = dlg.querySelector('button'); if (f && !matchMedia('(pointer: coarse)').matches) f.focus({ preventScroll: true }); }
  function closeDialog() { busy = false; dlg.hidden = true; app.classList.remove('is-talking'); stage.setShift(0); stage.setLift(0); hud(); }

  function showIntro() {
    const m = mis();
    openDialog(h('p', { class: 'g-chip' }, `Misión ${S.m + 1} de ${MISIONES.length}`), h('h2', {}, m.titulo), speaker(m.quien), h('p', { class: 'g-txt' }, m.intro),
      h('p', { class: 'g-small' }, `${m.retos.length} situaciones. Cada una trae la frase del PDF que la respalda.`),
      h('div', { class: 'g-actions' }, h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { closeDialog(); setTarget(reto().at); } }, 'Empezar')));
  }

  function openReto(r) {
    clearTarget(); spawnAt(r.at, r);
    const npc = W.npc[r.quien]; if (npc) faceTo(npc, W.luz.position.x, W.luz.position.z);
    if (npc) faceTo(W.luz, npc.position.x, npc.position.z);
    const head = [h('p', { class: 'g-chip' }, `Misión ${S.m + 1} · ${mis().titulo} · situación ${S.r + 1} de ${mis().retos.length}`), speaker(r.quien), h('p', { class: 'g-txt' }, r.texto),
      r.src.some(s => /propuesta/i.test(s.own || '')) ? h('p', { class: 'g-small' }, 'Respuesta propuesta a partir del material. La decisión final corresponde al farmacéutico.') : null,
      r.examen ? h('p', { class: 'g-exam' }, 'Viene de: ', h('a', { href: r.examen.h }, r.examen.l)) : null];
    const body = h('div', { class: 'g-body' }); const fb = h('div', { class: 'g-fb' });
    const done = (ok, choice, extra) => {
      S.res[r.id] = { ok }; save(); hud();
      fb.replaceChildren(h('p', { class: `g-res ${ok ? 'is-ok' : 'is-bad'}` }, ok ? 'Correcto · +10' : 'No era esa'), extra || document.createTextNode(''), h('p', {}, r.exp), sourceBlock(r.src),
        h('div', { class: 'g-actions' }, h('a', { class: 'btn btn-small', href: r.link, onclick: advanceSaved }, 'Ver la animación'), h('button', { class: 'btn btn-primary', type: 'button', onclick: next }, 'Seguir')));
      react(r, ok, choice);
      requestAnimationFrame(() => fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
    };
    if (r.tipo === 'choice') {
      const bs = r.o.map((o, i) => h('button', { class: 'g-opt', type: 'button', onclick: () => { bs.forEach((b, k) => { b.disabled = true; b.classList.toggle('is-right', k === r.ok); b.classList.toggle('is-wrong', k === i && i !== r.ok); }); done(i === r.ok, i); } }, h('span', { class: 'g-l' }, `${LETRAS[i]})`), h('span', {}, o)));
      body.append(...bs);
    } else if (r.tipo === 'multi') {
      const sel = new Set();
      const bs = r.o.map((o, i) => h('button', { class: 'g-opt g-opt--multi', type: 'button', 'aria-pressed': 'false', onclick: e => { if (e.currentTarget.disabled) return; sel.has(i) ? sel.delete(i) : sel.add(i); e.currentTarget.setAttribute('aria-pressed', sel.has(i) ? 'true' : 'false'); } }, h('span', { class: 'g-box', 'aria-hidden': 'true' }), h('span', {}, o)));
      const go = h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { const ok = r.ok.length === sel.size && r.ok.every(i => sel.has(i)); bs.forEach((b, k) => { b.disabled = true; b.classList.toggle('is-right', r.ok.includes(k)); b.classList.toggle('is-wrong', sel.has(k) && !r.ok.includes(k)); }); go.remove(); done(ok, [...sel]); } }, 'Corregir');
      body.append(h('p', { class: 'g-small' }, 'Marcá todas las que correspondan.'), ...bs, h('div', { class: 'g-actions' }, go));
    } else if (r.tipo === 'order') {
      const pool = r.o.map((t, i) => ({ t, i })).sort(() => Math.random() - 0.5); if (pool.every((p, k) => p.i === k)) pool.reverse();
      const seq = []; const list = h('ol', { class: 'g-seq' }); const poolEl = h('div', { class: 'g-pool' });
      const paint = () => { list.replaceChildren(...seq.map(p => h('li', {}, p.t))); poolEl.replaceChildren(...pool.filter(p => !seq.includes(p)).map(p => h('button', { class: 'g-opt', type: 'button', onclick: () => { seq.push(p); paint(); } }, p.t))); go.disabled = seq.length !== pool.length; };
      const undo = h('button', { class: 'btn btn-small', type: 'button', onclick: () => { seq.pop(); paint(); } }, 'Deshacer');
      const go = h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { const ok = seq.every((p, k) => p.i === k); undo.remove(); go.remove(); poolEl.remove(); list.querySelectorAll('li').forEach((li, k) => li.classList.add(seq[k].i === k ? 'is-right' : 'is-wrong')); done(ok, null, h('ol', { class: 'g-seq g-seq--ok' }, r.o.map(t => h('li', {}, t)))); } }, 'Corregir');
      body.append(h('p', { class: 'g-small' }, 'Tu orden:'), list, poolEl, h('div', { class: 'g-actions' }, undo, go)); paint();
    } else if (r.tipo === 'remito') {
      const vals = r.o.map(() => null);
      const rows = r.o.map((row, i) => {
        const b1 = h('button', { class: 'g-bit', type: 'button', 'aria-label': `${row.k}: 1` }, '1'), b0 = h('button', { class: 'g-bit', type: 'button', 'aria-label': `${row.k}: 0` }, '0');
        const pick = v => { vals[i] = v; b1.classList.toggle('is-on', v === 1); b0.classList.toggle('is-on', v === 0); go.disabled = vals.includes(null); };
        b1.onclick = () => pick(1); b0.onclick = () => pick(0);
        return h('div', { class: 'g-row' }, h('div', { class: 'g-row-t' }, h('strong', {}, row.k), row.oc ? h('span', {}, `OC: ${row.oc}`) : null, h('span', {}, `Remito: ${row.re}`)), h('div', { class: 'g-bits' }, b1, b0), h('p', { class: 'g-por', hidden: true }, row.por));
      });
      const go = h('button', { class: 'btn btn-primary', type: 'button', disabled: true, onclick: () => {
        let ok = true; rows.forEach((el, i) => { const good = vals[i] === r.o[i].ok; ok = ok && good; el.classList.add(good ? 'is-right' : 'is-wrong'); el.querySelector('.g-por').hidden = false; el.querySelectorAll('button').forEach(b => (b.disabled = true)); });
        go.remove(); done(ok, null);
      } }, 'Corregir');
      body.append(...rows, h('div', { class: 'g-actions' }, go));
    }
    openDialog(...head, body, fb);
  }

  function next() {
    S.r++; save();
    const m = mis();
    if (S.r < m.retos.length) {
      const r = reto();
      if (r.at === dlgStation()) { openReto(r); return; }
      closeDialog(); setTarget(r.at); return;
    }
    missionEnd();
  }
  // si sale a ver la animación, al volver sigue con la situación siguiente
  function advanceSaved() {
    S.r++;
    if (S.r >= mis().retos.length) { if (S.m === MISIONES.length - 1) S.fin = true; else { S.m++; S.r = 0; } }
    save();
  }
  function dlgStation() { const prev = mis().retos[S.r - 1]; return prev && prev.at; }

  function missionEnd() {
    const m = mis(); const ok = m.retos.filter(r => S.res[r.id] && S.res[r.id].ok).length;
    const last = S.m === MISIONES.length - 1;
    openDialog(h('p', { class: 'g-chip' }, `Misión ${S.m + 1} completa`), h('h2', {}, m.titulo), speaker(m.quien), h('p', { class: 'g-txt' }, m.cierre),
      h('p', { class: 'g-score' }, `${ok} de ${m.retos.length} bien`, h('span', { class: 'g-stars', 'aria-hidden': 'true' }, '★'.repeat(stars(m)) + '☆'.repeat(3 - stars(m)))),
      h('div', { class: 'g-actions' }, h('button', { class: 'btn', type: 'button', onclick: () => startMission(S.m) }, 'Repetir la misión'),
        h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { if (last) { S.fin = true; save(); showFinal(); } else startMission(S.m + 1); } }, last ? 'Ver el resultado' : 'Siguiente misión')));
  }
  function stars(m) { const ok = m.retos.filter(r => S.res[r.id] && S.res[r.id].ok).length; const f = ok / m.retos.length; return f === 1 ? 3 : f >= 0.6 ? 2 : f > 0 ? 1 : 0; }

  function showFinal() {
    clearTarget(); hud();
    const fails = MISIONES.flatMap(m => m.retos.filter(r => S.res[r.id] && !S.res[r.id].ok).map(r => ({ m, r })));
    const pending = total - Object.keys(S.res).length;
    openDialog(h('p', { class: 'g-chip' }, 'Fin del primer mes'), h('h2', {}, `${pts()} de ${total * 10} puntos`),
      h('ul', { class: 'g-summary' }, MISIONES.map((m, i) => h('li', {}, h('span', {}, `${i + 1}. ${m.titulo}`), h('span', { class: 'g-stars' }, '★'.repeat(stars(m)) + '☆'.repeat(3 - stars(m)))))),
      pending ? h('p', { class: 'g-small' }, `Te quedan ${pending} situaciones sin responder. Abrí Misiones para continuar.`) : null,
      fails.length ? h('div', {}, h('p', { class: 'g-small' }, 'Para repasar:'), h('ul', { class: 'g-review' }, fails.map(({ r }) => h('li', {}, h('a', { href: r.link }, r.texto.length > 90 ? r.texto.slice(0, 88) + '…' : r.texto))))) : !pending ? h('p', {}, 'Todas bien. Probá ahora con las consignas reales.') : null,
      h('div', { class: 'g-actions' }, h('a', { class: 'btn', href: '#/parciales' }, 'Practicar los parciales'), h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { S = fresh(); save(); startMission(0); } }, 'Jugar de nuevo')));
  }

  function toggleDrawer(open = drawer.hidden) {
    drawer.hidden = !open; btnMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) return;
    drawer.replaceChildren(h('h2', {}, 'Misiones'), h('p', { class: 'g-small' }, 'Podés jugar en orden o ir directo a una misión.'),
      h('ol', { class: 'g-mlist' }, MISIONES.map((m, i) => { const done = m.retos.every(r => S.res[r.id]); return h('li', { class: i === S.m ? 'is-cur' : '' }, h('button', { type: 'button', onclick: () => { toggleDrawer(false); closeDialog(); startMission(i); } }, h('span', {}, `${i + 1}. ${m.titulo}`), h('span', { class: 'g-stars' }, done ? '★'.repeat(stars(m)) + '☆'.repeat(3 - stars(m)) : `${m.retos.length} situaciones`))); })),
      h('div', { class: 'g-actions' }, h('button', { class: 'btn btn-small', type: 'button', onclick: () => { if (confirmReset.hidden) { confirmReset.hidden = false; return; } } }, 'Empezar de cero'), h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: () => toggleDrawer(false) }, 'Cerrar')),
      confirmReset);
  }
  const confirmReset = h('p', { class: 'g-confirm', hidden: true }, 'Se borran los puntos. ', h('button', { class: 'btn btn-small', type: 'button', onclick: () => { S = fresh(); save(); confirmReset.hidden = true; toggleDrawer(false); closeDialog(); startMission(0); } }, 'Sí, empezar de cero'));

  // ------------------------------------------------------------------ arranque
  if (S.fin) showFinal(); else startMission(S.m, false);
  hud();
}
