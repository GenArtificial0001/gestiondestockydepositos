// Interfaz: rutas (#/, #/clase/N/C, #/doc/ID), panel de capítulos y controles del reproductor.
import { Stage } from './engine/stage.js';
import { Runner } from './engine/runner.js';
import { CLASES, DOCS, EXAMEN, ambient } from './content/index.js';

const app = document.getElementById('app');
const nav = document.querySelector('.classnav');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let stage, runner;

const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v; else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (v !== null && v !== undefined && v !== false) el.setAttribute(k, v);
  }
  kids.flat().forEach(c => c !== null && c !== undefined && el.append(c.nodeType ? c : document.createTextNode(c)));
  return el;
};

function buildNav() {
  nav.innerHTML = '';
  CLASES.forEach(cl => nav.append(h('a', { href: `#/clase/${cl.n}`, 'data-n': cl.n, title: cl.title }, String(cl.n))));
  DOCS.forEach(d => nav.append(h('a', { href: `#/doc/${d.id}`, class: 'navdoc', title: d.title }, d.short)));
}

function readPause(step) { const words = ((step.text || '') + ' ' + step.title).split(/\s+/).length; return Math.min(7, 1.4 + words * 0.16); }

function ensureStage() {
  if (!stage) {
    stage = new Stage();
    runner = new Runner(stage, { readPause });
  }
}

// ----------------------------------------------------------------- inicio
function renderHome() {
  document.title = 'Entendiendo la Gestión de Stock y Depósitos';
  app.className = 'view-home';
  app.innerHTML = '';
  const heroStage = h('div', { class: 'hero-stage' });
  const hero = h('section', { class: 'hero' }, heroStage,
    h('div', { class: 'hero-copy' },
      h('h1', {}, 'Entendiendo la Gestión de Stock y Depósitos'),
      h('p', { class: 'lede' }, 'Las 8 clases de la materia, en el orden de las diapositivas, armadas como escenas 3D que avanzan paso a paso: del camión del proveedor a la cama del paciente.'),
      h('div', { class: 'hero-actions' },
        h('a', { class: 'btn btn-primary', href: '#/clase/1' }, 'Empezar por la clase 1'),
        h('a', { class: 'btn', href: '#clases' }, 'Ver todas las clases'))));
  app.append(hero);

  const list = h('ol', { class: 'shelf' });
  CLASES.forEach(cl => {
    list.append(h('li', { class: 'shelf-row', style: `--accent:${cl.color}` },
      h('a', { class: 'shelf-num', href: `#/clase/${cl.n}`, 'aria-label': `Clase ${cl.n}` }, String(cl.n)),
      h('div', { class: 'shelf-body' },
        h('h3', {}, h('a', { href: `#/clase/${cl.n}` }, cl.title)),
        h('p', { class: 'shelf-sum' }, cl.summary),
        h('ul', { class: 'chips' }, cl.chapters.map((ch, i) => h('li', {}, h('a', { href: `#/clase/${cl.n}/${i + 1}` }, ch.title))))),
      h('div', { class: 'shelf-meta' }, `${cl.chapters.length} capítulos`, h('br'), `${cl.slides} diapositivas`)));
  });
  app.append(h('section', { class: 'band', id: 'clases' }, h('div', { class: 'band-head' }, h('h2', {}, 'Las clases'), h('p', {}, 'Cada clase sigue el orden de su PDF. Cada capítulo indica qué diapositivas cubre, para que puedas compararlo con el original.')), list));

  app.append(h('section', { class: 'band band-docs' }, h('div', { class: 'band-head' }, h('h2', {}, 'Documentos de la cátedra')),
    h('ul', { class: 'docs' }, DOCS.map(d => h('li', {}, h('a', { href: `#/doc/${d.id}` }, h('strong', {}, d.title), h('span', {}, d.summary)))),
      h('li', {}, h('a', { href: '#/clase/7/7' }, h('strong', {}, 'Tobar (2007): Provisión pública de medicamentos para APS en América Latina'), h('span', {}, 'Lectura complementaria, resumida como capítulo final de la clase 7.'))))));

  app.append(h('section', { class: 'band band-exam' }, h('div', { class: 'band-head' }, h('h2', {}, 'Lo que más aparece en los exámenes'), h('p', {}, 'Sacado de los parciales y recuperatorios que subiste. Cada tema lleva al capítulo donde se ve.')),
    h('ul', { class: 'exam' }, EXAMEN.map(e => h('li', {}, h('a', { href: e.href }, e.text))))));

  app.append(h('footer', { class: 'foot' }, h('p', {}, 'Material base: Gestión de Stocks y Depósitos, Tecnicatura Universitaria en Farmacia Hospitalaria, Universidad Nacional Arturo Jauretche (Dr. Cristian Damián Nápoli, 2025). Web de estudio sin fines comerciales; las escenas son reconstrucciones propias de los conceptos, no copias de las diapositivas.')));

  ensureStage();
  stage.mount(heroStage);
  stage.setShift(0.2);
  runner.ui = { readPause };
  runner.load(ambient);
  stage.controls.autoRotate = !reduceMotion; stage.controls.autoRotateSpeed = 0.35;
  stage.controls.enableZoom = false;
  markNav(null);
}

// ----------------------------------------------------------------- clase / documento
function renderPlayer(kind, item, chIndex) {
  const chapters = item.chapters; const ci = Math.max(0, Math.min(chapters.length - 1, (chIndex || 1) - 1));
  const ch = chapters[ci];
  document.title = `${kind === 'clase' ? 'Clase ' + item.n : item.short}: ${ch.title} | Entendiendo la Gestión de Stock y Depósitos`;
  app.className = 'view-player';
  app.innerHTML = '';
  const stageWrap = h('div', { class: 'player-stage' });
  const stepList = h('ol', { class: 'steps' });
  const btnPrev = h('button', { class: 'btn', type: 'button', 'aria-label': 'Paso anterior' }, '◀ Anterior');
  const btnPlay = h('button', { class: 'btn btn-primary', type: 'button' }, '▶ Reproducir');
  const btnNext = h('button', { class: 'btn', type: 'button', 'aria-label': 'Paso siguiente' }, 'Siguiente ▶');
  const btnReset = h('button', { class: 'btn btn-quiet', type: 'button' }, 'Reiniciar');
  const speed = h('button', { class: 'btn btn-quiet', type: 'button', 'aria-label': 'Velocidad' }, '1×');
  const progress = h('div', { class: 'progress' }, h('span'));

  const base = `#/${kind}/${kind === 'clase' ? item.n : item.id}`;
  const chapterNav = h('ol', { class: 'chapters' }, chapters.map((c, i) => h('li', { class: i === ci ? 'is-current' : '' },
    h('a', { href: `${base}/${i + 1}`, 'aria-current': i === ci ? 'page' : null },
      h('span', { class: 'ch-n' }, String(i + 1)), h('span', { class: 'ch-t' }, c.title), c.slides ? h('span', { class: 'ch-s' }, `diap. ${c.slides}`) : null))));
  const squares = h('ol', { class: 'ch-squares' }, chapters.map((c, i) => h('li', { class: i === ci ? 'is-current' : '' }, h('a', { href: `${base}/${i + 1}`, title: c.title, 'aria-label': `Capítulo ${i + 1}: ${c.title}`, 'aria-current': i === ci ? 'page' : null }, String(i + 1)))));

  const temario = item.temario ? h('details', { class: 'temario' }, h('summary', {}, 'Temario completo de la clase'),
    h('ul', {}, item.temario.map(t => h('li', {}, h('strong', {}, t.t), t.s ? h('ul', {}, t.s.map(s => h('li', {}, s))) : null)))) : null;

  const notes = ch.notes ? h('div', { class: 'notes', html: ch.notes }) : null;
  const widget = h('div', { class: 'widget-slot' });

  const prevCh = ci > 0 ? `#/${kind}/${kind === 'clase' ? item.n : item.id}/${ci}` : null;
  const nextCh = ci < chapters.length - 1 ? `#/${kind}/${kind === 'clase' ? item.n : item.id}/${ci + 2}` : (kind === 'clase' && item.n < CLASES.length ? `#/clase/${item.n + 1}` : null);

  const panel = h('aside', { class: 'panel', 'aria-label': 'Capítulos y pasos' },
    h('div', { class: 'panel-head', style: `--accent:${item.color || '#12343b'}` },
      h('p', { class: 'crumb' }, h('a', { href: '#/' }, 'Inicio'), kind === 'clase' ? ` / Clase ${item.n}` : ' / Documento'),
      h('h1', {}, item.title),
      item.source ? h('p', { class: 'src' }, item.source) : null),
    h('nav', { class: 'chapter-nav', 'aria-label': 'Capítulos' }, squares),
    h('section', { class: 'chapter' },
      h('h2', {}, h('span', { class: 'ch-badge' }, `Capítulo ${ci + 1} de ${chapters.length}`), ch.title),
      ch.slides ? h('p', { class: 'slides' }, `Diapositivas ${ch.slides} del PDF`) : null,
      h('p', { class: 'ch-sum' }, ch.summary || ''),
      h('div', { class: 'controls' }, btnPrev, btnPlay, btnNext, btnReset, speed), progress,
      stepList, widget, notes,
      h('div', { class: 'pager' }, prevCh ? h('a', { class: 'btn', href: prevCh }, '◀ Capítulo anterior') : h('span'), nextCh ? h('a', { class: 'btn btn-primary', href: nextCh }, ci < chapters.length - 1 ? 'Capítulo siguiente ▶' : 'Clase siguiente ▶') : h('span'))),
    h('details', { class: 'all-chapters' }, h('summary', {}, 'Todos los capítulos'), chapterNav),
    temario);

  app.append(h('div', { class: 'player' }, stageWrap, panel));

  ensureStage();
  stage.mount(stageWrap);
  stage.setShift(0);
  stage.controls.autoRotate = false; stage.controls.enableZoom = true;

  const caption = () => stage.caption;
  runner.ui = {
    readPause,
    onLoad(chap) {
      stepList.innerHTML = '';
      chap.steps.forEach((s, i) => stepList.append(h('li', {}, h('button', { type: 'button', onclick: () => { runner.pause(); runner.goTo(i); } }, h('span', { class: 'st-n' }, String(i + 1)), h('span', { class: 'st-t' }, s.title)))));
    },
    onStep(i) {
      [...stepList.children].forEach((li, k) => { li.classList.toggle('is-current', k === i); li.classList.toggle('is-done', k < i); });
      const s = runner.steps[i];
      progress.firstChild.style.width = `${((i + 1) / runner.steps.length) * 100}%`;
      const cap = caption(); cap.innerHTML = '';
      if (s) {
        cap.append(h('p', { class: 'cap-n' }, `Paso ${i + 1} de ${runner.steps.length}`), h('p', { class: 'cap-t' }, s.title), s.text ? h('p', { class: 'cap-x' }, s.text) : null);
        cap.classList.add('is-on');
        const cur = stepList.children[i]; if (cur && cur.scrollIntoView && !isInView(cur)) cur.scrollIntoView({ block: 'nearest' });
      } else {
        cap.append(h('p', { class: 'cap-t' }, ch.title), h('p', { class: 'cap-x' }, 'Tocá Reproducir para ver el capítulo completo, o Siguiente para avanzar de a un paso.'));
        cap.classList.add('is-on');
      }
      btnPrev.disabled = i < 0; btnNext.disabled = i >= runner.steps.length - 1;
    },
    onPlay(on) { btnPlay.textContent = on ? '❚❚ Pausa' : '▶ Reproducir'; btnPlay.setAttribute('aria-pressed', on ? 'true' : 'false'); },
  };
  btnPlay.onclick = () => (runner.playing ? runner.pause() : runner.play());
  btnNext.onclick = () => { runner.pause(); runner.next(); };
  btnPrev.onclick = () => { runner.pause(); runner.prev(); };
  btnReset.onclick = () => runner.reset();
  speed.onclick = () => { runner.speed = runner.speed === 1 ? 2 : runner.speed === 2 ? 0.5 : 1; speed.textContent = `${runner.speed === 0.5 ? '½' : runner.speed}×`; };

  runner.load(ch);
  if (ch.widget) ch.widget(widget, runner);
  markNav(kind === 'clase' ? item.n : item.id);
}
function isInView(el) { const r = el.getBoundingClientRect(); const p = el.closest('.panel'); if (!p) return true; const pr = p.getBoundingClientRect(); return r.top >= pr.top && r.bottom <= pr.bottom; }
function markNav(key) { [...nav.children].forEach(a => a.classList.toggle('is-current', String(a.dataset.n || a.getAttribute('href').split('/').pop()) === String(key))); }

function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'clase') {
    const cl = CLASES.find(c => c.n === Number(parts[1]));
    if (cl) { renderPlayer('clase', cl, Number(parts[2]) || 1); window.scrollTo(0, 0); return; }
  }
  if (parts[0] === 'doc') {
    const d = DOCS.find(x => x.id === parts[1]);
    if (d) { renderPlayer('doc', d, Number(parts[2]) || 1); window.scrollTo(0, 0); return; }
  }
  if (location.hash && location.hash !== '#/' && !location.hash.startsWith('#/')) { // anclas internas (#clases)
    if (app.className !== 'view-home') { renderHome(); const t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }
    return;
  }
  renderHome();
}

document.addEventListener('keydown', e => {
  if (!runner || app.className !== 'view-player' || /input|textarea|select/i.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight') { runner.pause(); runner.next(); }
  else if (e.key === 'ArrowLeft') { runner.pause(); runner.prev(); }
  else if (e.key === ' ' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') { e.preventDefault(); runner.playing ? runner.pause() : runner.play(); }
});

(async function start() {
  buildNav();
  try { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]); } catch (_) { /* sin fuentes */ }
  window.addEventListener('hashchange', route);
  route();
  window.__app = { get runner() { return runner; }, get stage() { return stage; } };
})();
