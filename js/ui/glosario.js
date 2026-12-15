// Glosario: definición simple, fórmula, ejemplo, cita del PDF, paso animado y preguntas de parcial donde aparece.
import { h, norm, sourceBlock } from './dom.js';
import { GLOSARIO } from '../content/index.js';
import { examItems } from './parciales.js';

export const TERMS = [...GLOSARIO].sort((a, b) => a.t.localeCompare(b.t, 'es'));

// preguntas de parcial que nombran el término o uno de sus alias
function examHits(term) {
  const keys = [term.t, ...term.alias].map(k => norm(k.replace(/\(.*?\)/g, ''))).filter(k => k.length > 3);
  const seen = new Set();
  return examItems().filter(x => {
    const t = norm(x.full);
    const hit = keys.some(k => new RegExp(`(^|[^a-z])${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(t)) || x.links.includes(term.link);
    if (!hit || seen.has(x.href)) return false; seen.add(x.href); return true;
  });
}

function termCard(term) {
  const hits = examHits(term);
  return h('article', { class: 'term', id: `g-${term.id}` },
    h('header', {}, h('h3', {}, term.t), h('span', { class: 'term-cat' }, term.cat)),
    h('p', { class: 'term-x' }, term.x),
    term.f ? h('div', { class: 'formula' }, h('span', { class: 'formula-l' }, 'Fórmula'), h('pre', {}, term.f)) : null,
    term.ej ? h('p', { class: 'term-ej' }, h('strong', {}, 'Ejemplo: '), term.ej) : null,
    sourceBlock(term.src),
    h('div', { class: 'term-foot' },
      h('a', { class: 'btn btn-small btn-primary', href: term.link }, 'Ver la animación'),
      hits.length ? h('details', { class: 'term-exam' }, h('summary', {}, `Aparece en ${hits.length} ${hits.length === 1 ? 'pregunta' : 'preguntas'} de parcial`),
        h('ul', {}, hits.map(x => h('li', {}, h('a', { href: x.href }, x.label))))) : null));
}

export function renderGlosario(app, parts) {
  const focus = parts[0];
  document.title = 'Glosario | Entendiendo la Gestión de Stock y Depósitos';
  app.className = 'view-page'; app.innerHTML = '';
  const cats = [...new Set(GLOSARIO.map(t => t.cat))];
  const list = h('div', { class: 'terms' });
  const cards = TERMS.map(t => { const el = termCard(t); el._t = t; el._n = norm([t.t, ...t.alias, t.x].join(' ')); return el; });
  let cat = null;
  const filter = h('input', { type: 'search', class: 'term-filter', placeholder: 'Filtrar el glosario', 'aria-label': 'Filtrar el glosario' });
  const empty = h('p', { class: 'empty', hidden: true }, 'Ningún término coincide. Probá con otra palabra o usá el buscador de arriba, que también busca en las clases y los parciales.');
  const apply = () => {
    const q = norm(filter.value); let n = 0;
    cards.forEach(c => { const on = (!cat || c._t.cat === cat) && (!q || q.split(' ').every(w => c._n.includes(w))); c.hidden = !on; if (on) n++; });
    empty.hidden = n > 0; letters.querySelectorAll('a').forEach(a => { a.classList.toggle('is-off', !cards.some(c => !c.hidden && norm(c._t.t)[0] === a.dataset.l)); });
  };
  filter.addEventListener('input', apply);
  const chips = h('div', { class: 'tipo-filter', role: 'group', 'aria-label': 'Categorías' },
    [null, ...cats].map(c => h('button', { type: 'button', class: c === null ? 'is-on' : '', onclick: e => { cat = c; chips.querySelectorAll('button').forEach(b => b.classList.toggle('is-on', b === e.currentTarget)); apply(); } }, c || `Todos (${TERMS.length})`)));
  const letters = h('nav', { class: 'letters', 'aria-label': 'Índice alfabético' },
    [...new Set(TERMS.map(t => norm(t.t)[0]))].map(l => h('a', { href: '#', 'data-l': l, onclick: e => { e.preventDefault(); const c = cards.find(x => !x.hidden && norm(x._t.t)[0] === l); if (c) c.scrollIntoView({ block: 'start' }); } }, l.toUpperCase())));
  cards.forEach(c => list.append(c));

  app.append(h('div', { class: 'page page--terms' },
    h('header', { class: 'page-head' },
      h('p', { class: 'crumb' }, h('a', { href: '#/' }, 'Inicio'), ' / Glosario'),
      h('h1', {}, 'Glosario'),
      h('p', { class: 'lede' }, `${TERMS.length} conceptos de la materia. Cada uno tiene una explicación simple, la fórmula si la hay, la frase del PDF con su diapositiva y un botón a la animación donde se ve.`),
      h('p', { class: 'warn-line' }, 'Cuando el PDF no define un término (por ejemplo "insumo" o "proveedor"), se indica con "No está en el PDF". Los ejemplos con números son nuestros.')),
    h('div', { class: 'term-tools' }, filter, chips, letters), empty, list));
  apply();
  const target = focus && document.getElementById(`g-${focus}`);
  if (target) { target.classList.add('is-target'); requestAnimationFrame(() => target.scrollIntoView({ block: 'start' })); } else window.scrollTo(0, 0);
}
