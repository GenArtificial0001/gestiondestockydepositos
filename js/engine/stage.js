// Escenario 3D único (un solo renderer WebGL) que se mueve entre vistas.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import { ground } from './models.js';

export class Stage {
  constructor() {
    this.el = document.createElement('div');
    this.el.className = 'stage';
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.domElement.className = 'stage-canvas';
    this.renderer.domElement.setAttribute('aria-label', 'Escena 3D del proceso. Arrastrá para girar, rueda o pellizco para acercar.');
    this.el.appendChild(this.renderer.domElement);

    this.labels = new CSS2DRenderer();
    this.labels.domElement.className = 'stage-labels';
    this.el.appendChild(this.labels.domElement);

    this.hud = document.createElement('div'); this.hud.className = 'stage-hud'; this.el.appendChild(this.hud);
    this.caption = document.createElement('div'); this.caption.className = 'stage-caption'; this.el.appendChild(this.caption);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#e3e7e0');
    this.scene.fog = new THREE.Fog('#e3e7e0', 60, 140);
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);
    this.camera.position.set(16, 14, 20);

    const hemi = new THREE.HemisphereLight('#f6f8f4', '#8e978e', 1.35); this.scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fff7ea', 2.1);
    sun.position.set(14, 26, 12); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera; sc.left = -30; sc.right = 30; sc.top = 30; sc.bottom = -30; sc.near = 1; sc.far = 80;
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
    this.scene.add(sun); this.sun = sun;
    this.scene.add(ground());

    this.world = new THREE.Group(); this.scene.add(this.world);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true; this.controls.dampingFactor = 0.08;
    this.controls.maxPolarAngle = Math.PI * 0.47; this.controls.minDistance = 3; this.controls.maxDistance = 70;
    this.controls.target.set(0, 0, 0);

    this.onFrame = null;
    this.clock = new THREE.Clock();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.el);
    this.renderer.setAnimationLoop(() => this.tick());
  }
  mount(container) { if (this.el.parentNode !== container) container.appendChild(this.el); this.resize(); }
  /** Corre el centro de la imagen hacia la derecha (fracción del ancho), para dejar lugar a un texto encima. */
  setShift(frac = 0) { this.shift = frac; this.resize(); }
  resize() {
    const w = this.el.clientWidth || 1, h = this.el.clientHeight || 1;
    this.renderer.setSize(w, h, false); this.labels.setSize(w, h);
    this.camera.aspect = w / h;
    const s = (this.shift || 0) * (w > 900 ? 1 : 0);
    if (s) this.camera.setViewOffset(w, h, -w * s, 0, w, h); else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }
  clear() {
    while (this.world.children.length) this.world.remove(this.world.children[0]);
    this.labels.domElement.querySelectorAll('.tag').forEach(e => e.remove());
    this.hud.innerHTML = ''; this.caption.innerHTML = '';
  }
  tick() {
    const dt = Math.min(this.clock.getDelta(), 0.1);
    if (!this.el.isConnected || document.hidden) return;
    if (this.onFrame) this.onFrame(dt);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.labels.render(this.scene, this.camera);
  }
}
