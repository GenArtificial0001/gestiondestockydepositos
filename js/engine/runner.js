// Motor de capítulos: cada capítulo tiene setup(c) y steps[{title,text,cam,run}].
// Los pasos son funciones async que usan los ayudantes de Ctx (to, path, tag, link...).
// Para saltar a un paso, se reconstruye la escena y se reproducen los anteriores en modo instantáneo.
import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { mesh, mat, G } from './models.js';

const EASE = {
  linear: t => t,
  inOut: t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  out: t => 1 - Math.pow(1 - t, 3),
  in: t => t * t * t,
  back: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
};
const KEYS = { x: ['position', 'x'], y: ['position', 'y'], z: ['position', 'z'], rx: ['rotation', 'x'], ry: ['rotation', 'y'], rz: ['rotation', 'z'], sx: ['scale', 'x'], sy: ['scale', 'y'], sz: ['scale', 'z'] };

export class Ctx {
  constructor(runner, gen) {
    this.runner = runner; this.stage = runner.stage; this.gen = gen;
    this.o = {}; this.instant = false; this.state = {};
  }
  get alive() { return this.runner.gen === this.gen; }
  get world() { return this.stage.world; }
  add(obj, x = 0, y = 0, z = 0, ry = 0) { obj.position.set(x, y, z); obj.rotation.y = ry; this.world.add(obj); return obj; }
  tween(dur, apply, ease = 'inOut') {
    if (this.instant || dur <= 0) { apply(1); return Promise.resolve(); }
    return new Promise(res => this.runner.tweens.push({ gen: this.gen, t: 0, dur, apply, ease: EASE[ease] || EASE.inOut, res }));
  }
  wait(s = 0.6) { return this.tween(s, () => {}); }
  par(...ps) { return Promise.all(ps.flat()); }
  /** Interpola propiedades: x,y,z,rx,ry,rz,s (escala uniforme),sx,sy,sz */
  to(obj, props, dur = 1, ease = 'inOut') {
    const from = {}, to = {};
    for (const [k, v] of Object.entries(props)) {
      if (k === 's') { for (const a of ['sx', 'sy', 'sz']) { from[a] = obj.scale[a[1]]; to[a] = v; } continue; }
      const [p, a] = KEYS[k]; from[k] = obj[p][a]; to[k] = v;
    }
    return this.tween(dur, e => { for (const k in to) { const [p, a] = KEYS[k]; obj[p][a] = from[k] + (to[k] - from[k]) * e; } }, ease);
  }
  /** Mueve un objeto por puntos [[x,z],...] o [[x,y,z],...] mirando hacia donde avanza. */
  path(obj, pts, speed = 1.7, o = {}) {
    const P = [new THREE.Vector3().copy(obj.position), ...pts.map(p => (p.length === 3 ? new THREE.Vector3(p[0], p[1], p[2]) : new THREE.Vector3(p[0], obj.position.y, p[1])))];
    const seg = []; let L = 0;
    for (let i = 1; i < P.length; i++) { const l = P[i].distanceTo(P[i - 1]); seg.push(l); L += l; }
    const ud = obj.userData; const face = o.face !== false;
    const startRy = obj.rotation.y;
    const apply = e => {
      let d = e * L, i = 0;
      while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
      const a = P[i], b = P[i + 1] || P[i]; const k = seg[i] ? d / seg[i] : 1;
      obj.position.lerpVectors(a, b, Math.min(1, k));
      if (face && seg[i] > 0.001) {
        const target = Math.atan2(b.x - a.x, b.z - a.z) + (o.reverse ? Math.PI : 0);
        let cur = obj.rotation.y; let diff = ((target - cur + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        obj.rotation.y = this.instant ? target : cur + diff * 0.25;
      }
      if (ud.walk) { if (e < 1) ud.walk(e * L); else ud.rest(); }
    };
    if (this.instant) {
      apply(1);
      if (face && P.length > 1) { const a = P[P.length - 2], b = P[P.length - 1]; if (a.distanceTo(b) > 0.001) obj.rotation.y = Math.atan2(b.x - a.x, b.z - a.z) + (o.reverse ? Math.PI : 0); }
      else obj.rotation.y = startRy;
      return Promise.resolve();
    }
    return this.tween(Math.max(0.2, L / speed), apply, o.ease || 'linear');
  }
  face(obj, x, z, dur = 0.4) { const t = Math.atan2(x - obj.position.x, z - obj.position.z); let d = ((t - obj.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI; return this.to(obj, { ry: obj.rotation.y + d }, dur); }
  cam(pos, target, dur = 1.6) {
    const cam = this.stage.camera, ctl = this.stage.controls;
    const p0 = cam.position.clone(), t0 = ctl.target.clone();
    const p1 = new THREE.Vector3(...pos), t1 = new THREE.Vector3(...target);
    return this.tween(dur, e => { cam.position.lerpVectors(p0, p1, e); ctl.target.lerpVectors(t0, t1, e); });
  }
  pop(obj, dur = 0.5, s = 1) { obj.scale.setScalar(0.001); obj.visible = true; return this.to(obj, { s }, dur, 'back'); }
  async vanish(obj, dur = 0.4) { await this.to(obj, { s: 0.001 }, dur, 'in'); obj.visible = false; if (obj.parent) obj.parent.remove(obj); this._killTags(obj); }
  hide(obj) { obj.visible = false; obj.scale.setScalar(0.001); return obj; }
  /** Etiqueta flotante (HTML). kind: info|in|out|cold|bad|ok|warn|money|data */
  tag(target, text, kind = 'info', o = {}) {
    const el = document.createElement('div');
    el.className = `tag tag--${kind}${o.big ? ' tag--big' : ''}`;
    if (o.sub) { el.innerHTML = `<strong></strong><span></span>`; el.firstChild.textContent = text; el.lastChild.textContent = o.sub; }
    else el.textContent = text;
    const obj = new CSS2DObject(el);
    obj.position.set(o.x || 0, o.y ?? 2.2, o.z || 0);
    if (target && target.isObject3D) target.add(obj);
    else { const a = new THREE.Object3D(); a.position.set(...(target || [0, 0, 0])); this.world.add(a); a.add(obj); }
    obj.userData.isTag = true;
    if (!this.instant) { el.classList.add('tag--enter'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('tag--enter'))); }
    return obj;
  }
  untag(t) { if (!t) return; if (t.parent) t.parent.remove(t); t.element.remove(); }
  /** Quita etiquetas de la escena. filter: selector CSS o función(element) → true para quitar. */
  clearTags(filter = null) {
    const list = []; this.world.traverse(o => { if (o.isCSS2DObject) list.push(o); });
    list.forEach(o => { const el = o.element; const hit = !filter || (typeof filter === 'string' ? el.matches(filter) : filter(el)); if (hit) { if (o.parent) o.parent.remove(o); el.remove(); } });
  }
  _killTags(obj) { obj.traverse(o => { if (o.isCSS2DObject) o.element.remove(); }); }
  setTag(t, text) { if (t) t.element.textContent = text; }
  /** Chips de datos sobre la escena */
  metric(key, label, value, kind = 'info') {
    const hud = this.stage.hud; let el = hud.querySelector(`[data-k="${key}"]`);
    if (!el) { el = document.createElement('div'); el.dataset.k = key; el.innerHTML = '<span class="m-l"></span><span class="m-v"></span>'; hud.appendChild(el); }
    el.className = `metric metric--${kind}`;
    el.querySelector('.m-l').textContent = label; el.querySelector('.m-v').textContent = value;
    if (!this.instant) { el.classList.remove('metric--flash'); void el.offsetWidth; el.classList.add('metric--flash'); }
  }
  dropMetric(key) { const el = this.stage.hud.querySelector(`[data-k="${key}"]`); if (el) el.remove(); }
  clearMetrics() { this.stage.hud.innerHTML = ''; }
  /** Resalta un objeto (emisivo) unas veces. Clona materiales para no afectar a otros. */
  pulse(obj, color = '#f2c230', times = 2, dur = 0.45) {
    const mats = [];
    obj.traverse(o => { if (o.isMesh && !o.userData.ownMat) { o.material = Array.isArray(o.material) ? o.material.map(m => m.clone()) : o.material.clone(); o.userData.ownMat = true; } if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.emissive && mats.push(m)); });
    const c = new THREE.Color(color); const base = mats.map(m => ({ c: m.emissive.clone(), i: m.emissiveIntensity }));
    return this.tween(dur * times * 2, e => {
      const k = Math.sin(e * Math.PI * times * 2 - Math.PI / 2) * 0.5 + 0.5; const kk = e >= 1 ? 0 : k;
      mats.forEach((m, i) => { m.emissive.copy(base[i].c).lerp(c, kk); m.emissiveIntensity = base[i].i + kk * 0.9; });
    }, 'linear');
  }
  /** Tiñe (permanente) un objeto */
  tint(obj, color, intensity = 0.5) {
    obj.traverse(o => { if (o.isMesh) { if (!o.userData.ownMat) { o.material = Array.isArray(o.material) ? o.material.map(m => m.clone()) : o.material.clone(); o.userData.ownMat = true; } (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.emissive) { m.emissive.set(color); m.emissiveIntensity = intensity; } }); } });
  }
  untint(obj) { this.tint(obj, '#000000', 0); }
  loop(fn) { this.runner.loops.push({ gen: this.gen, fn, t: 0 }); }
  /** Lleva un objeto en las manos de una persona */
  carry(person, item, local = [0, 0.95, 0.42]) {
    person.add(item); item.position.set(...local); item.rotation.set(0, 0, 0);
    if (person.userData.carryPose) person.userData.carryPose(true);
  }
  /** Suelta un objeto en una posición del mundo (anima la caída) */
  drop(item, x, y, z, dur = 0.45, parent = null) {
    const holder = item.parent; this.world.attach(item);
    if (holder && holder.userData && holder.userData.carryPose) holder.userData.carryPose(false);
    const target = new THREE.Vector3(x, y, z);
    if (parent) { parent.updateMatrixWorld(); parent.localToWorld(target); }
    const p = this.to(item, { x: target.x, y: target.y, z: target.z }, dur, 'out');
    if (parent) return p.then(() => parent.attach(item));
    return p;
  }
  /** Conexión entre puntos: devuelve {group, curve}. dashed = flujo de información */
  link(a, b, o = {}) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const mid = A.clone().add(B).multiplyScalar(0.5); mid.y += o.arc ?? 0;
    const curve = o.points ? new THREE.CatmullRomCurve3(o.points.map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0.2) : (o.arc ? new THREE.QuadraticBezierCurve3(A, mid, B) : new THREE.LineCurve3(A, B));
    const g = new THREE.Group(); const color = o.color || '#12343b'; const r = o.r || 0.05;
    const len = curve.getLength();
    if (o.dashed) {
      const n = Math.max(2, Math.floor(len / 0.42)); const m = mat(color);
      for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 0.55) / n; const p0 = curve.getPointAt(t0), p1 = curve.getPointAt(Math.min(1, t1));
        const seg = new THREE.Mesh(G.cap(r, 1), m); const d = p0.distanceTo(p1);
        seg.scale.set(1, Math.max(0.01, d - r * 2), 1); seg.position.copy(p0).add(p1).multiplyScalar(0.5);
        seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize()); g.add(seg);
      }
    } else {
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, Math.round(len * 6)), r, 8, false), mat(color)));
    }
    if (o.arrow !== false) {
      const tip = curve.getPointAt(1), dir = curve.getTangentAt(1).normalize();
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 3.2, r * 7, 12), mat(color));
      cone.position.copy(tip).addScaledVector(dir, -r * 3.5); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); g.add(cone);
    }
    g.traverse(m => { if (m.isMesh) m.castShadow = false; });
    this.world.add(g);
    return { group: g, curve };
  }
  /** Envía un objeto (o un paquete esférico) a lo largo de una curva una vez */
  async packet(curve, o = {}) {
    const obj = o.obj || mesh(G.sph(o.size || 0.16, 14), mat(o.color || '#f2c230', { emissive: o.color || '#f2c230', emissiveIntensity: 0.6 }));
    if (!obj.parent) this.world.add(obj);
    const dur = o.dur || Math.max(0.8, curve.getLength() / (o.speed || 5));
    await this.tween(dur, e => { obj.position.copy(curve.getPointAt(e)); if (o.lift) obj.position.y += o.lift; }, o.ease || 'inOut');
    if (!o.keep) { if (obj.parent) obj.parent.remove(obj); this._killTags(obj); }
    return obj;
  }
  /** Flujo continuo de puntos por una curva */
  stream(curve, o = {}) {
    const g = new THREE.Group(); const n = o.n || 6; const color = o.color || '#f2c230';
    for (let i = 0; i < n; i++) g.add(new THREE.Mesh(G.sph(o.size || 0.09, 10), mat(color, { emissive: color, emissiveIntensity: 0.7 })));
    this.world.add(g);
    const speed = o.speed || 0.25;
    this.loop((dt, s) => { s.p = ((s.p || 0) + dt * speed) % 1; g.children.forEach((m, i) => m.position.copy(curve.getPointAt((s.p + i / n) % 1))); });
    g.children.forEach((m, i) => m.position.copy(curve.getPointAt(i / n)));
    return g;
  }
  count(key, label, from, to, dur = 1, fmt = v => Math.round(v), kind = 'info') {
    return this.tween(dur, e => this.metric(key, label, fmt(from + (to - from) * e), kind), 'out');
  }
}

export class Runner {
  constructor(stage, ui = {}) {
    this.stage = stage; this.ui = ui; this.gen = 0; this.tweens = []; this.loops = [];
    this.speed = 1; this.playing = false; this.index = -1; this.doneIndex = -1; this.running = false;
    stage.onFrame = dt => this.frame(dt);
  }
  frame(dt) {
    dt *= this.speed;
    const list = this.tweens; this.tweens = [];
    for (const t of list) {
      if (t.gen !== this.gen) continue;
      t.t += dt; const k = Math.min(1, t.t / t.dur);
      t.apply(t.ease(k));
      if (k >= 1) t.res(); else this.tweens.push(t);
    }
    for (const l of this.loops) if (l.gen === this.gen) { l.t += dt; l.fn(dt, l); }
  }
  load(chapter) {
    this.chapter = chapter; this.playing = false;
    this.build();
    this.ui.onLoad && this.ui.onLoad(chapter);
  }
  build() {
    this.gen++; this.tweens = []; this.loops = [];
    this.stage.clear();
    this.ctx = new Ctx(this, this.gen);
    const ch = this.chapter;
    this.ctx.instant = true;
    ch.setup(this.ctx);
    const v = ch.view || [[16, 14, 20], [0, 0, 0]];
    this.stage.camera.position.set(...v[0]); this.stage.controls.target.set(...v[1]);
    this.ctx.instant = false;
    this.index = -1; this.doneIndex = -1; this.running = false;
    this.ui.onStep && this.ui.onStep(-1);
    if (ch.autostart) ch.autostart(this.ctx);
  }
  get steps() { return this.chapter ? this.chapter.steps : []; }
  async runStep(i) {
    const ctx = this.ctx; const step = this.steps[i]; if (!step) return;
    this.index = i; this.running = true;
    this.ui.onStep && this.ui.onStep(i);
    if (step.cam) await ctx.cam(step.cam[0], step.cam[1], step.camDur || 1.5);
    if (ctx !== this.ctx) return;
    if (step.run) await step.run(ctx);
    else await ctx.wait(0.3);
    if (ctx !== this.ctx) return;
    this.running = false; this.doneIndex = i;
    this.ui.onStepDone && this.ui.onStepDone(i);
    if (this.playing) {
      if (i < this.steps.length - 1) {
        await ctx.wait(this.ui.readPause ? this.ui.readPause(step) : 2.2);
        if (ctx === this.ctx && this.playing && this.index === i && !this.running) this.runStep(i + 1);
      } else { this.playing = false; this.ui.onPlay && this.ui.onPlay(false); this.ui.onEnd && this.ui.onEnd(); }
    }
  }
  async goTo(i) {
    i = Math.max(0, Math.min(this.steps.length - 1, i));
    this.build();
    const ctx = this.ctx; ctx.instant = true;
    for (let k = 0; k < i; k++) {
      const s = this.steps[k];
      if (s.cam) await ctx.cam(s.cam[0], s.cam[1]);
      if (s.run) await s.run(ctx);
      if (ctx !== this.ctx) return;
    }
    ctx.instant = false;
    this.runStep(i);
  }
  next() {
    if (this.index >= this.steps.length - 1) return;
    if (!this.running && this.doneIndex === this.index) this.runStep(this.index + 1);
    else this.goTo(this.index + 1);
  }
  prev() { if (this.index <= 0) { this.build(); return; } this.goTo(this.index - 1); }
  play() {
    this.playing = true; this.ui.onPlay && this.ui.onPlay(true);
    if (this.index >= this.steps.length - 1 && !this.running) { this.goTo(0); return; }
    if (!this.running) this.runStep(this.index + 1);
  }
  pause() { this.playing = false; this.ui.onPlay && this.ui.onPlay(false); }
  reset() { this.playing = false; this.ui.onPlay && this.ui.onPlay(false); this.build(); }
}
