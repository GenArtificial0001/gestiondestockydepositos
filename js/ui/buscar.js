// Buscador: glosario, pasos animados y preguntas de parcial, sin distinguir tildes ni mayúsculas.
import { h, norm } from './dom.js';
import { CLASES, DOCS } from '../content/index.js';
import { TERMS } from './glosario.js';
import { examItems, TIPO_CORTO } from './parciales.js';

let INDEX = null;
function buildIndex() {
  const idx = [];
  TERMS.forEach(t => idx.push({ kind: 'Glosario', title: t.t, sub: t.cat, href: `#/glosario/${t.id}`, nt: norm([t.t, ...t.alias].join(' ')), nx: norm([t.x, t.ej, t.vida, ...t.src.map(s => s.q || s.own)].filter(Boolean).join(' ')), w: 3 }));
  const addSteps = (owner, base, label) => owner.chapters.forEach((ch, ci) => {
    idx.push({ kind: 'Capítulo', title: ch.title, sub: `${label} · capítulo ${ci + 1}`, href: `${base}/${ci + 1}`, nt: norm(ch.title), nx: norm(ch.summary), w: 2 });
    ch.steps.forEach((st, si) => idx.push({ kind: 'Animación', title: st.title, sub: `${label} · ${ch.title} · paso ${si + 1}`, href: `${base}/${ci + 1}/${si + 1}`, nt: norm(st.title), nx: norm((st.text || '') + ' ' + (st.src || []).map(s => s.q || s.own).join(' ')), w: 1 }));
  });
  CLASES.forEach(cl => addSteps(cl, `#/clase/${cl.n}`, `Clase ${cl.n}`));
  DOCS.forEach(d => addSteps(d, `#/doc/${d.id}`, d.short));
  examItems().forEach(x => idx.push({ kind: 'Parcial', title: x.text.length > 140 ? x.text.slice(0, 137) + '…' : x.text, sub: `${x.label} · ${TIPO_CORTO[x.q.tipo]}`, href: x.href, nt: norm(x.text), nx: norm([x.full, x.it.exp, ...(x.it.puntos || [])].join(' ')), w: 0 }));
  return idx;
}

export function search(q) {
  INDEX = INDEX || buildIndex();
  const words = norm(q).split(' ').filter(w => w.length > 1);
  if (!words.length) return [];
  const res = [];
  for (const e of INDEX) {
    let s = 0, all = true;
    for (const w of words) {
      if (e.nt.startsWith(w)) s += 8; else if (e.nt.includes(' ' + w) ) s += 6; else if (e.nt.includes(w)) s += 4; else if (e.nx.includes(w)) s += 1; else { all = false; break; }
    }
    if (all) res.push({ e, s: s + e.w + (e.nt === norm(q) ? 20 : 0) });
  }
  return res.sort((a, b) => b.s - a.s).map(r => r.e);
}

// Campo de búsqueda con lista desplegable en la barra superior
export function mountSearch(host) {
  const input = h('input', { type: 'search', id: 'q', placeholder: 'Buscar un concepto', autocomplete: 'off', role: 'combobox', 'aria-expanded': 'false', 'aria-controls': 'q-list', 'aria-label': 'Buscar un concepto en el glosario, las clases y los parciales' });
  const list = h('ul', { id: 'q-list', class: 'q-list', role: 'listbox', hidden: true });
  const box = h('div', { class: 'search', role: 'search' }, input, list);
  host.append(box);
  let items = [], sel = -1;
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); sel = -1; };
  const go = href => { close(); input.value = ''; input.blur(); location.hash = href; };
  const paint = () => [...list.children].forEach((li, k) => { li.classList.toggle('is-sel', k === sel); li.setAttribute('aria-selected', k === sel ? 'true' : 'false'); });
  const update = () => {
    const q = input.value; const res = search(q); list.innerHTML = ''; sel = -1;
    if (norm(q).length < 2) { close(); return; }
    items = res.slice(0, 8).map(e => ({ href: e.href, el: h('li', { role: 'option' }, h('a', { href: e.href, onclick: ev => { ev.preventDefault(); go(e.href); } }, h('span', { class: `q-kind q-kind--${norm(e.kind)}` }, e.kind), h('span', { class: 'q-t' }, e.title), h('span', { class: 'q-s' }, e.sub))) }));
    if (!res.length) items = [{ href: null, el: h('li', { class: 'q-none' }, 'Sin resultados. Probá con otra palabra, por ejemplo "remito" o "punto de pedido".') }];
    else items.push({ href: `#/buscar/${encodeURIComponent(q.trim())}`, el: h('li', { role: 'option', class: 'q-all' }, h('a', { href: `#/buscar/${encodeURIComponent(q.trim())}`, onclick: ev => { ev.preventDefault(); go(`#/buscar/${encodeURIComponent(q.trim())}`); } }, `Ver los ${res.length} resultados`)) });
    items.forEach(i => list.append(i.el)); list.hidden = false; input.setAttribute('aria-expanded', 'true');
  };
  input.addEventListener('input', update);
  input.addEventListener('focus', () => { if (input.value) update(); });
  input.addEventListener('keydown', e => {
    const nav = items.filter(i => i.href);
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); paint(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(-1, sel - 1); paint(); }
    else if (e.key === 'Enter') { e.preventDefault(); const it = items[sel]; if (it && it.href) go(it.href); else if (nav.length && norm(input.value).length > 1) go(`#/buscar/${encodeURIComponent(input.value.trim())}`); }
    else if (e.key === 'Escape') { close(); }
  });
  document.addEventListener('click', e => { if (!box.contains(e.target)) close(); });
}

export function renderBuscar(app, q) {
  document.title = `Buscar "${q}" | Entendiendo la Gestión de Stock y Depósitos`;
  app.className = 'view-page'; app.innerHTML = '';
  const res = search(q);
  const groups = ['Glosario', 'Capítulo', 'Animación', 'Parcial'];
  const names = { Glosario: 'En el glosario', Capítulo: 'Capítulos', Animación: 'Pasos animados', Parcial: 'Preguntas de parcial' };
  app.append(h('div', { class: 'page' },
    h('header', { class: 'page-head' }, h('p', { class: 'crumb' }, h('a', { href: '#/' }, 'Inicio'), ' / Buscar'),
      h('h1', {}, `Resultados para "${q}"`),
      h('p', { class: 'lede' }, res.length ? `${res.length} resultados. Los pasos animados abren la escena justo en ese momento.` : 'No hay resultados. Probá con otra palabra o revisá el glosario completo.')),
    !res.length ? h('p', {}, h('a', { class: 'btn', href: '#/glosario' }, 'Ir al glosario')) : null,
    groups.map(g => { const r = res.filter(x => x.kind === g); return r.length ? h('section', { class: 'results' }, h('h2', {}, `${names[g]} (${r.length})`), h('ul', {}, r.slice(0, 60).map(e => h('li', {}, h('a', { href: e.href }, h('span', { class: 'q-t' }, e.title), h('span', { class: 'q-s' }, e.sub)))))) : null; })));
  window.scrollTo(0, 0);
}
