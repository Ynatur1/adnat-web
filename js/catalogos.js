/* AD NAT · página de catálogos: filtros, buscador por página y visor de PDF */
{
const {$, esc, C: COUNTRIES, WA, paint: paintWa} = AD;
const DIVS = {llantas:'Llantas', lubricantes:'Lubricantes'};
const byId = Object.fromEntries(CATALOGS.map(c => [c.id, c]));

const wa = msg => AD.wa(msg + ' (' + COUNTRIES[AD.cty] + ')');

/* ---------- buscador ----------
   norm y SIZES deben coincidir con herramientas/indexar.py */
const dec = x => x.includes('.') ? x.replace(/0+$/, '').replace(/\.$/, '') : x;
const SIZES = [
  [/(^|[^\d.])(\d{2,3})[/ ](\d{2,3})\s?(?:Z?RF?|D|B|-|\/)?\s?-?(\d{2}(?:\.5)?)(?!\d)/g, m => `${m[2]}/${m[3]}-${m[4]}`],
  [/(^|[^\d.])(\d{2,3}(?:\.\d{1,2})?)\s?X\s?(\d{1,2}(?:\.\d{1,2})?)\s?(?:R|-)\s?(\d{1,2}(?:\.5)?)(?![\d.])/g, m => `${dec(m[2])}X${dec(m[3])}-${m[4]}`],
  [/(^|[^\d./X])(\d{1,2}(?:\.\d{1,2})?)\s?(?:R|-)\s?(\d{2}(?:\.5)?)(?![\d.])/g, m => `${dec(m[2])}-${m[3]}`]
];
const STOP = new Set('DE LA EL LOS LAS UN UNA Y O EN CON PARA POR DEL AL A E MI THE AND FOR WITH OF'.split(' '));
/* palabras en español que en varios catálogos aparecen en inglés */
const ALIAS = {GRASA:['GREASE'], REFRIGERANTE:['COOLANT','ANTIFREEZE'], ANTICONGELANTE:['ANTIFREEZE','COOLANT'], COOLANT:['REFRIGERANTE','ANTICONGELANTE'], FRENO:['BRAKE'], HIDRAULICO:['HYDRAULIC'], TRANSMISION:['TRANSMISSION'], ADITIVO:['ADDITIVE'], LIMPIADOR:['CLEANER'], CADENA:['CHAIN'], SILICON:['SILICONE'], SILICONA:['SILICONE'], PEGAMENTO:['GLUE'], MONTACARGA:['FORKLIFT'], MINICARGADOR:['SKID'], RETROEXCAVADOR:['BACKHOE'], RETROEXCAVADORA:['BACKHOE'], COSECHADORA:['HARVESTER','COMBINE'], REMOLQUE:['TRAILER'], ENGRANAJE:['GEAR'], COMPRESOR:['COMPRESSOR'], BARRO:['MUD'], ORUGA:['TRACKS'], DIFERENCIAL:['DIFFERENTIAL']};
const plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/×/g, 'X').replace(/–/g, '-').replace(/,/g, '.');
const words = t => plain(t).match(/[A-Z0-9]+/g) || [];
const stem = w => w.length > 4 && w !== 'SUPERS' && /[A-Z]S$/.test(w) ? w.replace(/([BCDFGJLNRZ])ES$|S$/, '$1') : w;

/* consulta -> lista de términos; cada término es una lista de alternativas {w, exact} */
function parse(q) {
  let s = plain(q).trim().replace(/\bSUPER S\b/g, 'SUPERS'); const terms = [];
  for (const [rx, key] of SIZES) s = s.replace(rx, (...m) => { terms.push([{w: key(m), exact: true}]); return ' '; });
  s = s.replace(/(^|\D)(\d{2,3})\/(\d{2})(?!\d)/g, (_, x, a, b) => { terms.push([{w: `${a}/${b}-`}]); return ' '; });
  s = s.replace(/\b(\d{1,2})W[\s/-]?(\d{2})\b/g, (_, a, b) => { terms.push([{w: `${a}W${b}`, exact: true}]); return ' '; });
  s = s.replace(/\b([A-Z]{1,3})[ -]?(\d{1,4}[A-Z]?)\b/g, (m, a, b) => { if (STOP.has(a)) return m; terms.push([{w: a + b, exact: b.length < 3}]); return ' '; });
  for (const w of s.match(/[A-Z0-9]+/g) || []) {
    if (STOP.has(w) || (w.length < 2 && !/\d/.test(w))) continue;
    const r = stem(w);
    terms.push([r, ...(ALIAS[r] || [])].map(x => ({w: x, exact: x.length < 3})));
  }
  return terms;
}

let index = null, loading = null;
function loadIndex() {
  return loading = loading || fetch('catalogos/indice.json').then(r => { if (!r.ok) throw r; return r.json(); }).then(j => {
    const start = []; let n = 0;
    for (const [id, c] of j.docs) { start.push({id, from: n}); n += c; }
    index = {t: j.t, keys: Object.keys(j.t).sort(), start};
  }).catch(() => { loading = null; });
}
/* páginas de un término: Map id -> Set(páginas) */
function hits(term) {
  const out = new Map(); if (!index) return out;
  const add = key => {
    let p = 0, d = 0; const v = index.t[key];
    for (const x of typeof v === 'number' ? [v] : v) {
      p += x;
      while (d + 1 < index.start.length && index.start[d + 1].from <= p) d++;
      const {id, from} = index.start[d];
      if (!out.has(id)) out.set(id, new Set());
      out.get(id).add(p - from + 1);
    }
  };
  for (const {w, exact} of term) {
    if (exact) { if (Object.prototype.hasOwnProperty.call(index.t, w)) add(w); continue; }
    let lo = 0, hi = index.keys.length;
    while (lo < hi) { const m = (lo + hi) >> 1; index.keys[m] < w ? lo = m + 1 : hi = m; }
    for (; lo < index.keys.length && index.keys[lo].startsWith(w); lo++) add(index.keys[lo]);
  }
  return out;
}
const META = Object.fromEntries(CATALOGS.map(c => [c.id, words([CAT_BRANDS[c.b], CAT_BRANDS[c.b].replace(/ /g, ''), DIVS[c.div], c.t, c.d, c.k, c.y, ...c.u.map(u => USES[u])].join(' '))]));
const both = (a, b) => new Set([...a].filter(x => b.has(x)));

function search(q, list) {
  const terms = parse(q); if (!terms.length) return [];
  const found = terms.map(hits), res = [];
  for (const c of list) {
    let pages = null, soft = [], ok = true;
    terms.forEach((t, i) => {
      if (!ok) return;
      const meta = t.some(a => META[c.id].some(w => a.exact ? w === a.w : w.startsWith(a.w)));
      const p = found[i].get(c.id);
      if (!p && !meta) ok = false;
      else if (meta) { if (p && p.size <= c.n * .6) soft.push(p); }   // describe al catálogo: afina, no excluye
      else pages = pages ? both(pages, p) : p;
    });
    if (!ok || (pages && !pages.size)) continue;
    for (const p of soft) { const x = pages ? both(pages, p) : p; if (x.size) pages = x; }
    res.push({c, pages: pages ? [...pages].sort((a, b) => a - b) : []});
  }
  return res;
}

/* ---------- estado y filtros (viven en la dirección, para poder compartirla) ---------- */
const st = {q: '', div: '', uso: '', marca: ''};
function readUrl() {
  const p = new URLSearchParams(location.search);
  st.q = p.get('q') || '';
  st.div = DIVS[p.get('tipo')] ? p.get('tipo') : '';
  st.uso = USES[p.get('uso')] ? p.get('uso') : '';
  st.marca = CAT_BRANDS[p.get('marca')] ? p.get('marca') : '';
  return {c: byId[p.get('c')], p: parseInt(p.get('p')) || 1};
}
function url(extra = {}) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries({q: st.q, tipo: st.div, uso: st.uso, marca: st.marca, ...extra})) if (v) p.set(k, v);
  const s = p.toString(); return 'catalogos.html' + (s ? '?' + s : '');
}
const pass = (c, skip) => (skip === 'div' || !st.div || c.div === st.div) && (skip === 'uso' || !st.uso || c.u.includes(st.uso)) && (skip === 'marca' || !st.marca || c.b === st.marca);

function drawFilters() {
  const all = catsHere();
  $('fDiv').innerHTML = [['', 'Todos'], ...Object.entries(DIVS)].map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${k === st.div}">${n}</button>`).join('');
  const uses = Object.keys(USES).filter(u => all.some(c => c.u.includes(u) && pass(c, 'uso')));
  $('fUse').innerHTML = uses.map(k => `<button type="button" data-k="${k}" aria-pressed="${k === st.uso}">${USES[k]}</button>`).join('');
  const brands = Object.keys(CAT_BRANDS).filter(b => all.some(c => c.b === b && pass(c, 'marca')));
  $('fBrand').innerHTML = brands.map(k => `<button type="button" data-k="${k}" aria-pressed="${k === st.marca}" title="${CAT_BRANDS[k]}">${AD.logo(k)}</button>`).join('');
}
for (const [el, key] of [['fDiv', 'div'], ['fUse', 'uso'], ['fBrand', 'marca']]) $(el).addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const k = b.dataset.k, x = $(el).scrollLeft; st[key] = st[key] === k ? '' : k;
  sync(); $(el).scrollLeft = x; $(el).querySelector(`[data-k="${k}"]`)?.focus({preventScroll: true});
});

const metaLine = c => [c.y && 'Edición ' + c.y, c.l, c.n + ' páginas'].filter(Boolean).join(' · ');
const cover = c => `<img src="catalogos/portadas/${c.id}.webp" alt="" width="480" height="679" loading="lazy">`;
const open = (c, p) => esc(url({c: c.id, p: p > 1 ? p : ''}));
const card = c => `<article class="cc"><div class="cv">${cover(c)}</div><span class="br">${CAT_BRANDS[c.b]}</span><h3><a href="${open(c)}" data-c="${c.id}">${esc(c.t)}</a></h3><p>${esc(c.d)}</p><span class="mt">${metaLine(c)}</span></article>`;
const MAX = 10;
const pageLinks = (c, ps) => ps.map(p => `<a href="${open(c, p)}" data-c="${c.id}" data-p="${p}" aria-label="Página ${p}">${p}</a>`).join('');
const row = ({c, pages}) => `<article class="rr"><a href="${open(c, pages[0])}" data-c="${c.id}" data-p="${pages[0] || 1}" tabindex="-1" aria-hidden="true">${cover(c)}</a><div><span class="br">${CAT_BRANDS[c.b]}</span><h3><a href="${open(c, pages[0])}" data-c="${c.id}" data-p="${pages[0] || 1}">${esc(c.t)}</a></h3>${pages.length
  ? `<div class="pgs"><span>${pages.length === 1 ? 'Página' : 'Páginas'}</span>${pageLinks(c, pages.slice(0, MAX))}${pages.length > MAX ? `<button type="button" data-more="${c.id}">Ver ${pages.length - MAX} más</button>` : ''}</div>`
  : `<span class="mt note">${metaLine(c)}</span>`}</div></article>`;

let last = [];
function draw() {
  const list = catsHere().filter(c => pass(c)), en = ' para ' + COUNTRIES[AD.cty];
  $('clear').hidden = !(st.q || st.div || st.uso || st.marca);
  $('clear').textContent = st.q ? 'Quitar búsqueda y filtros' : 'Quitar filtros';
  if (!st.q.trim()) {
    $('count').textContent = list.length === 1 ? '1 catálogo' + en : list.length + ' catálogos' + en;
    $('list').innerHTML = list.length ? `<div class="cgr">${list.map(card).join('')}</div>` : `<div class="none"><h3>No hay catálogos con esos filtros${en}</h3><p>Quite los filtros para ver todos los de su país.</p></div>`;
    return;
  }
  if (!index && loading) { $('count').textContent = 'Buscando…'; return; }
  last = search(st.q, list);
  $('count').textContent = last.length ? `“${st.q.trim()}” está en ${last.length === 1 ? '1 catálogo' : last.length + ' catálogos'}${en}` : `Sin resultados para “${st.q.trim()}” en ${COUNTRIES[AD.cty]}`;
  $('list').innerHTML = last.length ? `<div class="rs">${last.map(row).join('')}</div>`
    : `<div class="none"><h3>Puede que lo tengamos igual</h3><p>Pruebe con menos palabras o quite los filtros. También puede preguntarnos y le confirmamos.</p><a class="btn red wa-link" target="_blank" rel="noopener" data-msg="${esc('Hola AD NAT, busco: ' + st.q.trim())}">${WA}Preguntar por WhatsApp</a></div>`;
  paintWa();
}
async function sync(push = true) {
  if (push) history.replaceState(null, '', url());
  if (document.activeElement !== $('q')) $('q').value = st.q;
  document.body.classList.toggle('searching', !!st.q.trim());
  drawFilters();
  if (st.q.trim() && !index) { const l = loadIndex(); draw(); await l; }
  draw();
}
let timer;
$('q').addEventListener('focus', loadIndex, {once: true});
$('q').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => { st.q = $('q').value; sync(); }, 220); });
$('find').addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); st.q = $('q').value; $('q').blur(); sync(); if (matchMedia('(max-width:800px)').matches) $('filters').scrollIntoView(); });
$('try').innerHTML = ['205/55R16', '295/80R22.5', '110/70-17', '5W-30', 'Refrigerante', 'Montacargas'].map(x => `<button type="button">${x}</button>`).join('');
$('try').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.q = $('q').value = b.textContent; sync(); } });
$('clear').addEventListener('click', () => { Object.assign(st, {q: '', div: '', uso: '', marca: ''}); $('q').value = ''; sync(); });
$('list').addEventListener('click', e => {
  const m = e.target.closest('[data-more]');
  if (m) { const r = last.find(x => x.c.id === m.dataset.more); m.insertAdjacentHTML('beforebegin', pageLinks(r.c, r.pages.slice(MAX))); const f = m.previousElementSibling; m.remove(); f.focus(); return; }
  const a = e.target.closest('a[data-c]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault();
  history.pushState({viewer: true}, '', a.getAttribute('href'));
  show(byId[a.dataset.c], +a.dataset.p || 1);
});

/* ---------- visor ---------- */
const V = {c: null, doc: null, page: 1, zoom: 1, task: null, run: 0};
let lib;
const pdfjs = () => lib = lib || import('./pdfjs/pdf.min.js').then(m => { m.GlobalWorkerOptions.workerSrc = new URL('js/pdfjs/pdf.worker.min.js', document.baseURI).href; return m; });
const pdfUrl = c => `catalogos/pdf/${c.id}.pdf`;

async function show(c, p) {
  if (V.c === c && V.doc) { V.page = p; return paint(); }
  const run = ++V.run; V.doc?.loadingTask.destroy();
  Object.assign(V, {c, doc: null, page: Math.min(Math.max(p, 1), c.n), zoom: 1});
  $('vT').textContent = `${CAT_BRANDS[c.b]} · ${c.t}`; $('vS').textContent = `${metaLine(c)} · ${c.mb.toLocaleString('es')} MB`;
  $('vDown').href = pdfUrl(c); $('vDown').download = `AD NAT - ${CAT_BRANDS[c.b]} - ${c.t}.pdf`;
  $('vWa').innerHTML = WA + 'Cotizar'; $('vC').hidden = true; $('vM').textContent = 'Abriendo catálogo…'; bar();
  if (!$('vw').open) { $('vw').showModal(); document.documentElement.style.overflow = 'hidden'; $('vB').focus(); }
  try {
    const m = await pdfjs(), base = new URL('js/pdfjs/', document.baseURI).href;
    const doc = await m.getDocument({url: pdfUrl(c), disableAutoFetch: true, disableStream: true, rangeChunkSize: 262144, cMapUrl: base + 'cmaps/', cMapPacked: true, standardFontDataUrl: base + 'standard_fonts/', isEvalSupported: false}).promise;
    if (run !== V.run) return doc.loadingTask.destroy();
    V.doc = doc; V.page = Math.min(V.page, doc.numPages); await paint();
  } catch (e) {
    if (run !== V.run) return;
    console.error(e);
    $('vM').innerHTML = `No pudimos mostrar el catálogo aquí.<a class="btn red" href="${pdfUrl(c)}" target="_blank" rel="noopener">Abrir el PDF</a>`;
  }
}
function bar() {
  const n = V.doc?.numPages || V.c.n;
  $('vN').value = V.page; $('vOf').textContent = 'de ' + n;
  $('vPrev').disabled = V.page <= 1; $('vNext').disabled = V.page >= n; $('vOut').disabled = V.zoom <= 1; $('vIn').disabled = V.zoom >= 4;
  $('vWa').href = wa(`Hola AD NAT, quisiera cotizar del catálogo ${CAT_BRANDS[V.c.b]}, ${V.c.t}, página ${V.page}${st.q.trim() ? ': ' + st.q.trim() : ''}`);
}
let turn = 0;
async function paint(keep) {
  bar(); if (!V.doc) return;
  const mine = ++turn, doc = V.doc; V.task?.cancel();
  if (!keep) history.replaceState(history.state, '', url({c: V.c.id, p: V.page > 1 ? V.page : ''}));
  const wait = setTimeout(() => { if (mine === turn) $('vM').textContent = $('vC').hidden ? 'Abriendo catálogo…' : ''; }, 150);
  try {
    const pg = await doc.getPage(V.page); if (mine !== turn || doc !== V.doc) return;
    const v1 = pg.getViewport({scale: 1}), w = $('vB').clientWidth - 24, h = $('vB').clientHeight - 24;
    const fit = w < 700 ? w / v1.width : Math.min(w / v1.width, h / v1.height);
    const css = fit * V.zoom, dpr = Math.min(devicePixelRatio || 1, 2);
    const k = Math.min(dpr, Math.sqrt(16e6 / (v1.width * v1.height * css * css)));
    const vp = pg.getViewport({scale: css * k}), cv = document.createElement('canvas');
    cv.width = Math.floor(vp.width); cv.height = Math.floor(vp.height);
    V.task = pg.render({canvasContext: cv.getContext('2d'), viewport: vp}); await V.task.promise;
    if (mine !== turn) return;
    const box = $('vB'), fx = box.scrollWidth > box.clientWidth ? (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth : .5, fy = keep ? (box.scrollTop + box.clientHeight / 2) / box.scrollHeight : 0;
    cv.id = 'vC'; cv.style.width = Math.floor(v1.width * css) + 'px'; cv.style.height = Math.floor(v1.height * css) + 'px';
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', `Página ${V.page}`);
    $('vC').replaceWith(cv); $('vM').textContent = '';
    box.scrollLeft = keep ? fx * box.scrollWidth - box.clientWidth / 2 : 0; box.scrollTop = keep ? fy * box.scrollHeight - box.clientHeight / 2 : 0;
  } catch (e) { if (e?.name !== 'RenderingCancelledException' && mine === turn) { console.error(e); $('vM').innerHTML = `No pudimos mostrar esta página.<a class="btn red" href="${pdfUrl(V.c)}" target="_blank" rel="noopener">Abrir el PDF</a>`; } }
  finally { clearTimeout(wait); }
}
const go = p => { const n = V.doc?.numPages || V.c.n; p = Math.min(Math.max(p || 1, 1), n); if (p !== V.page) { V.page = p; paint(); } else bar(); };
const zoom = z => { V.zoom = Math.min(Math.max(z, 1), 4); paint(true); };
function hide() { V.run++; turn++; V.doc?.loadingTask.destroy(); V.doc = V.c = null; if ($('vw').open) $('vw').close(); document.documentElement.style.overflow = ''; }
const leave = () => { if (history.state?.viewer) history.back(); else { hide(); history.replaceState(null, '', url()); } };
$('vClose').addEventListener('click', leave);
$('vw').addEventListener('cancel', e => { e.preventDefault(); leave(); });
$('vPrev').addEventListener('click', () => go(V.page - 1));
$('vNext').addEventListener('click', () => go(V.page + 1));
$('vIn').addEventListener('click', () => zoom(V.zoom * 1.5));
$('vOut').addEventListener('click', () => zoom(V.zoom / 1.5));
$('vN').addEventListener('focus', e => e.target.select());
$('vN').addEventListener('change', e => go(parseInt(e.target.value)));
$('vw').addEventListener('keydown', e => {
  if (e.target === $('vN')) { if (e.key === 'Enter') e.target.blur(); return; }
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(V.page + 1); }
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(V.page - 1); }
  if (e.key === '+') zoom(V.zoom * 1.5);
  if (e.key === '-') zoom(V.zoom / 1.5);
});
let tx = null, ty;
$('vB').addEventListener('touchstart', e => { tx = e.touches.length === 1 && V.zoom === 1 && (window.visualViewport?.scale || 1) < 1.05 ? e.touches[0].clientX : null; ty = e.touches[0].clientY; }, {passive: true});
$('vB').addEventListener('touchmove', e => { if (e.touches.length > 1) tx = null; }, {passive: true});
$('vB').addEventListener('touchend', e => { if (tx === null) return; const t = e.changedTouches[0], dx = t.clientX - tx; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(t.clientY - ty)) go(V.page + (dx < 0 ? 1 : -1)); tx = null; });
let rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { if (V.doc) paint(true); }, 200); });

function route() { const o = readUrl(); sync(false); if (o.c) show(o.c, o.p); else if (V.c) hide(); }
addEventListener('popstate', route);
/* al cambiar de país, quita los filtros que ahí no tienen catálogos */
document.addEventListener('pais', () => {
  const all = catsHere();
  if (!all.some(c => c.b === st.marca)) st.marca = '';
  if (!all.some(c => c.u.includes(st.uso) && pass(c, 'uso'))) st.uso = '';
  sync();
});
route();
}
