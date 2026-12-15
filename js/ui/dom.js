// Utilidades de interfaz compartidas: creación de nodos, texto normalizado y citas del PDF.

export const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v; else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (v !== null && v !== undefined && v !== false) el.setAttribute(k, v);
  }
  kids.flat().forEach(c => c !== null && c !== undefined && c !== false && el.append(c.nodeType ? c : document.createTextNode(c)));
  return el;
};

// minúsculas y sin tildes, para buscar y comparar
export const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();

const DOC_NAME = { R: 'Instructivo de recepción', T: 'Tobar (2007)' };
export function srcRef(s) {
  if (DOC_NAME[s.c]) return `${DOC_NAME[s.c]}, página ${s.p}`;
  return `Clase ${s.c}, diapositiva ${s.p}`;
}

// Bloque "Dice el PDF": citas textuales separadas de las notas propias.
// list: [{c, p, q, img?, lay?} | {own}]; opts.max limita las citas visibles (el resto se cuenta)
export function sourceBlock(list, opts = {}) {
  if (!list || !list.length) return null;
  const quotes = list.filter(s => !s.own), own = list.filter(s => s.own);
  const max = opts.max || quotes.length;
  const wrap = h('div', { class: `src-block${opts.compact ? ' src-block--compact' : ''}` });
  if (quotes.length) {
    const groups = [];
    quotes.slice(0, max).forEach(s => {
      const ref = srcRef(s); const last = groups[groups.length - 1];
      if (last && last.ref === ref && !!last.img === !!s.img) last.items.push(s); else groups.push({ ref, img: s.img, items: [s] });
    });
    groups.forEach(g => wrap.append(h('figure', { class: `src-quote${g.img ? ' is-img' : ''}` },
      h('figcaption', {}, h('span', { class: 'src-label' }, 'Dice el PDF'), ' ', g.ref, g.img ? ' (texto de la imagen)' : ''),
      g.items.map(s => h('blockquote', {}, g.img ? s.q : `«${s.q}»`)))));
    if (quotes.length > max) wrap.append(h('p', { class: 'src-more' }, `+ ${quotes.length - max} ${quotes.length - max === 1 ? 'cita más' : 'citas más'} en el panel`));
  }
  own.forEach(s => wrap.append(h('p', { class: 'src-own' }, h('span', { class: 'src-label src-label--own' }, 'No está en el PDF'), ' ', s.own)));
  return wrap;
}
