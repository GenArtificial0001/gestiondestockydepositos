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
    term.ej ? h('p', { class: 'term-ej' }, h('strong', {}, term.vida ? 'En la farmacia: ' : 'Ejemplo: '), term.ej) : null,
    term.vida ? h('div', { class: 'term-vida' }, h('p', { class: 'term-vida-l' }, 'Ejemplo de la vida cotidiana'), h('p', {}, term.vida)) : null,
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
  const cards = TERMS.map(t => { const el = termCard(t); el._t = t; el._n = norm([t.t, ...t.alias, t.x, t.vida || ''].join(' ')); return el; });
  let cat = null;
  const filter = h('input', { type: 'search', class: 'term-filter', placeholder: 'Filtrar el glosario', 'aria-label': 'Filtrar el glosario' });
  const count = h('p', { class: 'term-count', 'aria-live': 'polite' });
  const tools = h('div', { class: 'term-tools' });
  const empty = h('p', { class: 'empty', hidden: true }, 'Ningún término coincide. Probá con otra palabra o usá el buscador de arriba, que también busca en las clases y los parciales.');
  const apply = () => {
    const q = norm(filter.value); let n = 0;
    cards.forEach(c => { const on = (!cat || c._t.cat === cat) && (!q || q.split(' ').every(w => c._n.includes(w))); c.hidden = !on; if (on) n++; });
    empty.hidden = n > 0; letters.querySelectorAll('a').forEach(a => { a.classList.toggle('is-off', !cards.some(c => !c.hidden && norm(c._t.t)[0] === a.dataset.l)); });
    count.textContent = n === TERMS.length ? `${n} términos` : `${n} de ${TERMS.length} términos`;
  };
  // al filtrar, llevar el primer resultado justo debajo de la barra fija para que se vea completo (con su cita del PDF)
  const showFirst = () => {
    const first = cards.find(c => !c.hidden); if (!first) return;
    const fixed = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--topbar')) || 56) + (getComputedStyle(tools).position === 'sticky' ? tools.offsetHeight : 0);
    const top = first.getBoundingClientRect().top;
    if (top < fixed || top > window.innerHeight * 0.45) window.scrollBy(0, top - fixed - 10);
  };
  filter.addEventListener('input', () => { apply(); if (filter.value.trim()) showFirst(); });
  const catSel = h('select', { class: 'term-cat-sel', 'aria-label': 'Categoría' }, h('option', { value: '' }, 'Todas las categorías'), cats.map(c => h('option', { value: c }, c)));
  catSel.addEventListener('change', () => { cat = catSel.value || null; apply(); showFirst(); });
  const letters = h('nav', { class: 'letters', 'aria-label': 'Índice alfabético' },
    [...new Set(TERMS.map(t => norm(t.t)[0]))].map(l => h('a', { href: '#', 'data-l': l, onclick: e => { e.preventDefault(); const c = cards.find(x => !x.hidden && norm(x._t.t)[0] === l); if (c) c.scrollIntoView({ block: 'start' }); } }, l.toUpperCase())));
  cards.forEach(c => list.append(c));

  app.append(h('div', { class: 'page page--terms' },
    h('header', { class: 'page-head' },
      h('p', { class: 'crumb' }, h('a', { href: '#/' }, 'Inicio'), ' / Glosario'),
      h('h1', {}, 'Glosario'),
      h('p', { class: 'lede' }, `${TERMS.length} conceptos de la materia. Cada uno tiene una explicación simple, la fórmula si la hay, la frase del PDF con su diapositiva y un botón a la animación donde se ve.`),
      h('p', { class: 'warn-line' }, 'Cuando el PDF no define un término (por ejemplo "insumo" o "proveedor"), se indica con "No está en el PDF". Los ejemplos con números son nuestros.')),
    tools, empty, list));
  tools.append(h('div', { class: 'term-row' }, filter, catSel, count), letters);
  apply();
  const target = focus && document.getElementById(`g-${focus}`);
  if (target) { target.classList.add('is-target'); requestAnimationFrame(() => target.scrollIntoView({ block: 'start' })); } else window.scrollTo(0, 0);
}
