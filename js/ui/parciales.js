// Modo práctica de parciales: cada pregunta con su tipo de consigna, corrección y la cita del PDF que respalda la respuesta.
import { h, norm, sourceBlock } from './dom.js';
import { EXAMENES, TIPOS } from '../content/index.js';

const LETRAS = 'abcdefgh';
const AUTO = new Set(['mc', 'multi', 'vf', 'completar', 'libre', 'asociar']);
const score = { ok: 0, done: 0 };
const answered = new Set();
let scoreEl = null;

export const TIPO_CORTO = { mc: 'Multiple choice (cruz)', multi: 'Selección múltiple', vf: 'Verdadero o falso', completar: 'Completar párrafo', libre: 'Completar con una palabra', asociar: 'Elegir del listado', situacion: 'Situación planteada', breve: 'Definir o explicar' };

// Lista plana de ítems con su ubicación (la usan el buscador y el reproductor)
export function examItems() {
  const out = [];
  EXAMENES.forEach(ex => ex.preguntas.forEach(q => q.items.forEach((it, i) => {
    const text = it.e || it.texto || q.consigna;
    const full = [text, q.consigna, q.situacion, ...(it.banco || []), ...(Array.isArray(it.ok) ? it.ok.filter(x => typeof x === 'string') : typeof it.ok === 'string' ? [it.ok] : []), ...(it.o || [])].filter(Boolean).join(' ');
    out.push({ ex, q, it, i, text, full, href: `#/parciales/${ex.id}/${q.n}`, label: `${ex.title}, pregunta ${q.n}${q.items.length > 1 ? ` (${itemLabel(q, it, i)})` : ''}`, links: [it.link, ...(it.links || [])].filter(Boolean) });
  })));
  return out;
}
function itemLabel(q, it, i) { const m = String(it.e || it.texto || '').match(/^([IVX]+|[A-H])\)/); return m ? m[1] : `ítem ${i + 1}`; }

function mark(key, ok) {
  if (answered.has(key)) return; answered.add(key);
  score.done++; if (ok) score.ok++;
  if (scoreEl) scoreEl.textContent = `${score.ok} de ${score.done} corregidas bien`;
}

function feedback(ok, it, extra) {
  const box = h('div', { class: `fb ${ok === true ? 'fb--ok' : ok === false ? 'fb--bad' : 'fb--info'}`, role: 'status' });
  if (ok !== null) box.append(h('p', { class: 'fb-head' }, ok ? 'Correcto' : 'Incorrecto'));
  if (extra) box.append(extra);
  if (it.exp) box.append(h('p', {}, it.exp));
  if (it.dudosa) box.append(h('p', { class: 'fb-warn' }, h('strong', {}, 'Ojo: '), it.dudosa));
  if (it.nota) box.append(h('p', { class: 'fb-warn' }, h('strong', {}, 'Nota: '), it.nota));
  const s = sourceBlock(it.src); if (s) box.append(s);
  const links = [it.link, ...(it.links || [])].filter(Boolean);
  if (links.length) box.append(h('p', { class: 'fb-links' }, links.map((l, k) => h('a', { class: 'btn btn-small', href: l }, links.length > 1 ? `Ver la animación ${k + 1}` : 'Ver la animación'))));
  return box;
}

function renderMC(it, key, multi) {
  const name = 'r-' + key; const out = h('div', { class: 'fb-slot' });
  const form = h('fieldset', { class: 'opts' }, h('legend', { class: 'sr-only' }, it.e));
  it.o.forEach((o, k) => form.append(h('label', { class: 'opt' }, h('input', { type: multi ? 'checkbox' : 'radio', name, value: k }), h('span', { class: 'opt-l' }, multi ? '' : `${LETRAS[k]})`), h('span', {}, o))));
  const check = () => {
    const sel = [...form.querySelectorAll('input')].filter(i => i.checked).map(i => +i.value);
    const want = multi ? it.ok : [it.ok];
    const ok = sel.length === want.length && want.every(w => sel.includes(w));
    [...form.querySelectorAll('.opt')].forEach((l, k) => { l.classList.toggle('is-right', want.includes(k)); l.classList.toggle('is-wrong', sel.includes(k) && !want.includes(k)); });
    mark(key, ok); out.replaceChildren(feedback(ok, it, multi ? h('p', {}, 'Correctas: ', want.map(w => it.o[w]).join(' · ')) : null));
  };
  if (multi) return [h('p', { class: 'stem' }, it.e), form, h('button', { class: 'btn btn-small', type: 'button', onclick: check }, 'Corregir'), out];
  form.addEventListener('change', check);
  return [h('p', { class: 'stem' }, it.e), form, out];
}

function renderVF(it, key) {
  const out = h('div', { class: 'fb-slot' });
  const pick = v => { const ok = v === it.ok; btns.forEach(b => { b.classList.toggle('is-right', (b.dataset.v === 'V') === it.ok); b.classList.toggle('is-wrong', (b.dataset.v === 'V') === v && !ok); }); mark(key, ok); out.replaceChildren(feedback(ok, it, h('p', {}, 'Respuesta: ', h('strong', {}, it.ok ? 'Verdadero' : 'Falso')))); };
  const btns = [h('button', { class: 'btn btn-small vf', type: 'button', 'data-v': 'V', onclick: () => pick(true) }, 'V'), h('button', { class: 'btn btn-small vf', type: 'button', 'data-v': 'F', onclick: () => pick(false) }, 'F')];
  return [h('div', { class: 'vf-row' }, h('p', { class: 'stem' }, it.e), h('div', { class: 'vf-btns' }, btns)), out];
}

function renderCompletar(it, key) {
  const out = h('div', { class: 'fb-slot' });
  const sels = [];
  const para = h('p', { class: 'cloze' });
  it.texto.split(/(\{\d+\})/).forEach(part => {
    const m = part.match(/^\{(\d+)\}$/);
    if (!m) { para.append(part); return; }
    const s = h('select', { 'aria-label': `Espacio ${+m[1] + 1}` }, h('option', { value: '' }, '…'), it.banco.map(b => h('option', { value: b }, b)));
    s.dataset.i = m[1]; sels.push(s); para.append(s);
  });
  const okFor = i => [it.ok[i], ...((it.alt || {})[i] || [])];
  const check = () => {
    let all = true;
    sels.forEach(s => { const good = okFor(+s.dataset.i).includes(s.value); all = all && good; s.classList.toggle('is-right', good); s.classList.toggle('is-wrong', !good); });
    mark(key, all); out.replaceChildren(feedback(all, it, h('p', {}, 'Respuestas: ', it.ok.join(' · '))));
  };
  const reveal = () => { sels.forEach(s => { s.value = it.ok[+s.dataset.i]; s.classList.add('is-right'); s.classList.remove('is-wrong'); }); answered.add(key); out.replaceChildren(feedback(null, it)); };
  return [h('p', { class: 'bank' }, h('span', { class: 'bank-l' }, 'Palabras dadas: '), it.banco.join(' // ')), para,
    h('div', { class: 'row-btns' }, h('button', { class: 'btn btn-small', type: 'button', onclick: check }, 'Corregir'), h('button', { class: 'btn btn-small btn-quiet', type: 'button', onclick: reveal }, 'Ver respuestas')), out];
}

function renderLibre(it, key) {
  const out = h('div', { class: 'fb-slot' });
  const inp = h('input', { type: 'text', class: 'libre', 'aria-label': 'Tu respuesta', autocomplete: 'off' });
  const check = () => { const ok = (it.acepta || it.ok).map(norm).includes(norm(inp.value)); inp.classList.toggle('is-right', ok); inp.classList.toggle('is-wrong', !ok); mark(key, ok); out.replaceChildren(feedback(ok, it, h('p', {}, 'Respuesta: ', h('strong', {}, it.ok[0])))); };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  return [h('p', { class: 'stem' }, it.e), h('div', { class: 'row-btns' }, inp, h('button', { class: 'btn btn-small', type: 'button', onclick: check }, 'Corregir')), out];
}

function renderAsociar(it, key) {
  const out = h('div', { class: 'fb-slot' });
  const s = h('select', { 'aria-label': 'Elegí del listado' }, h('option', { value: '' }, 'Elegí…'), it.banco.map(b => h('option', { value: b }, b)));
  s.addEventListener('change', () => { const ok = s.value === it.ok; s.classList.toggle('is-right', ok); s.classList.toggle('is-wrong', !ok); mark(key, ok); out.replaceChildren(feedback(ok, it, h('p', {}, 'Respuesta: ', h('strong', {}, it.ok)))); });
  return [h('p', { class: 'stem' }, it.e), s, out];
}

function renderAbierta(it, key) {
  const out = h('div', { class: 'fb-slot' });
  const ta = h('textarea', { rows: 3, 'aria-label': 'Tu respuesta', placeholder: 'Escribí tu respuesta y después comparala con la respuesta modelo.' });
  const reveal = () => {
    answered.add(key);
    const box = h('div', { class: 'fb fb--info' }, h('p', { class: 'fb-head' }, 'Respuesta modelo'), h('ul', {}, it.puntos.map(p => h('li', {}, p))));
    if (it.nota) box.append(h('p', { class: 'fb-warn' }, h('strong', {}, 'Nota: '), it.nota));
    const s = sourceBlock(it.src); if (s) box.append(s);
    box.append(h('p', { class: 'fb-links' }, it.links.map((l, k) => h('a', { class: 'btn btn-small', href: l }, it.links.length > 1 ? `Ver la animación ${k + 1}` : 'Ver la animación'))));
    out.replaceChildren(box);
  };
  return [h('p', { class: 'stem' }, it.e), ta, h('button', { class: 'btn btn-small', type: 'button', onclick: reveal }, 'Ver respuesta modelo'), out];
}

function renderItem(q, it, key) {
  const t = q.tipo;
  const body = t === 'mc' ? renderMC(it, key) : t === 'multi' ? renderMC(it, key, true) : t === 'vf' ? renderVF(it, key)
    : t === 'completar' ? renderCompletar(it, key) : t === 'libre' ? renderLibre(it, key) : t === 'asociar' ? renderAsociar(it, key) : renderAbierta(it, key);
  return h('li', { class: `item item--${t}` }, body);
}

function renderQuestion(ex, q) {
  return h('section', { class: 'q', id: `q-${ex.id}-${q.n}` },
    h('header', { class: 'q-head' },
      h('h3', {}, `Pregunta ${q.n}`),
      h('span', { class: `q-tipo q-tipo--${q.tipo}` }, TIPO_CORTO[q.tipo]),
      q.puntaje ? h('span', { class: 'q-pts' }, q.puntaje) : null),
    h('p', { class: 'q-consigna' }, h('strong', {}, 'Consigna: '), q.consigna),
    h('p', { class: 'q-modo' }, TIPOS[q.tipo] + (AUTO.has(q.tipo) ? '. Se corrige sola.' : '. Escribís y la comparás con la respuesta modelo.')),
    q.situacion ? h('blockquote', { class: 'q-sit' }, q.situacion) : null,
    h('ol', { class: 'items' }, q.items.map((it, i) => renderItem(q, it, `${ex.id}-${q.n}-${i}`))));
}

export function renderParciales(app, parts) {
  const [examId, qn] = parts; const tipo = examId === 'tipo' ? qn : null;
  document.title = 'Parciales | Entendiendo la Gestión de Stock y Depósitos';
  app.className = 'view-page'; app.innerHTML = '';
  const counts = {}; EXAMENES.forEach(ex => ex.preguntas.forEach(q => { counts[q.tipo] = (counts[q.tipo] || 0) + q.items.length; }));
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  scoreEl = h('p', { class: 'score', 'aria-live': 'polite' }, score.done ? `${score.ok} de ${score.done} corregidas bien` : 'Todavía no corregiste ninguna');

  const head = h('header', { class: 'page-head' },
    h('p', { class: 'crumb' }, h('a', { href: '#/' }, 'Inicio'), ' / Parciales'),
    h('h1', {}, 'Practicar los parciales'),
    h('p', { class: 'lede' }, `Las ${total} consignas de los parciales, recuperatorios y el cuestionario que subiste, transcriptas de las fotos. Cada respuesta trae la cita del PDF que la respalda y un botón a la animación donde se ve el tema.`),
    h('p', { class: 'warn-line' }, 'Las respuestas marcadas con "Ojo" o "Nota" no están textuales en el PDF: son una propuesta y conviene confirmarlas con el docente.'));

  const filters = h('nav', { class: 'tipo-filter', 'aria-label': 'Filtrar por tipo de consigna' },
    h('a', { href: '#/parciales', class: !tipo ? 'is-on' : '' }, `Todas (${total})`),
    Object.keys(TIPO_CORTO).filter(t => counts[t]).map(t => h('a', { href: `#/parciales/tipo/${t}`, class: tipo === t ? 'is-on' : '' }, `${TIPO_CORTO[t]} (${counts[t]})`)));

  const toc = h('ol', { class: 'exam-toc' }, EXAMENES.map(ex => h('li', {}, h('a', { href: `#/parciales/${ex.id}` }, ex.title), h('span', {}, `${ex.preguntas.length} ${ex.preguntas.length === 1 ? 'pregunta' : 'preguntas'}`))));

  const body = h('div', { class: 'exams' });
  EXAMENES.forEach(ex => {
    const qs = ex.preguntas.filter(q => !tipo || q.tipo === tipo);
    if (!qs.length) return;
    body.append(h('article', { class: 'exam-block', id: `ex-${ex.id}` },
      h('header', { class: 'exam-head' }, h('h2', {}, ex.title), h('p', {}, ex.fuente)),
      qs.map(q => renderQuestion(ex, q))));
  });

  app.append(h('div', { class: 'page page--exams' }, head, h('div', { class: 'exam-bar' }, filters, scoreEl), tipo ? null : toc, body));
  // desplazarse al examen o pregunta pedidos
  const target = !tipo && (qn ? document.getElementById(`q-${examId}-${qn}`) : examId ? document.getElementById(`ex-${examId}`) : null);
  if (target) { target.classList.add('is-target'); requestAnimationFrame(() => target.scrollIntoView({ block: 'start' })); } else window.scrollTo(0, 0);
}
