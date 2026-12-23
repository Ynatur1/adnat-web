/* AD NAT · páginas de llantas/ y marcas/: deja a la vista solo lo que se vende en el país elegido.
   Si allá no hay nada de la página, la muestra completa y avisa en qué países se vende. */
{
const LETRA = {cr: 'c', ni: 'n', gt: 'g', pa: 'p'}, {$, C} = AD, main = document.querySelector('main');
/* filtro por tipo de las páginas de marca: los tipos marcados van en la dirección, #llantas-auto,llantas-suv */
const fil = $('fil');
let tipos = location.hash.slice(1).split(',').filter(Boolean);
const filtrar = () => {
  const botones = [...fil.querySelectorAll('[data-t]:not([data-t=""])')].filter(b => !b.hidden), ids = botones.map(b => b.dataset.t), ver = tipos.filter(t => ids.includes(t));
  fil.hidden = ids.length < 2;
  fil.querySelector('[data-t=""]').setAttribute('aria-pressed', !ver.length);
  botones.forEach(b => b.setAttribute('aria-pressed', ver.includes(b.dataset.t)));
  /* en el celular cada fila se desliza: deja a la vista el tipo marcado */
  const b = botones.find(b => ver.includes(b.dataset.t)), fila = b && b.parentNode;
  if (b) { const f = fila.getBoundingClientRect(), r = b.getBoundingClientRect(); if (r.left < f.left || r.right > f.right) fila.scrollLeft += r.left - f.left - 16; }
  if (ver.length) main.querySelectorAll('[data-s]').forEach(s => { if (!ver.includes(s.dataset.s)) s.hidden = true; });
};
/* buscador de las páginas de marca: deja solo las medidas y los modelos que coinciden, junto con el tipo marcado */
const bus = $('bus');
let q = bus ? new URLSearchParams(location.search).get('q') || '' : '', indice, contada = q;
const LISTOS = new Set(['RIN', 'ARO', 'MEDIDA', 'MEDIDAS', 'LLANTA', 'LLANTAS', 'PULGADAS']);
const indexar = () => [...main.querySelectorAll('.mod')].map(art => {
  const h = art.querySelector('h3 a'), n = h.textContent, sec = art.closest('[data-s]'), tit = sec.querySelector('h2').textContent, pills = [...art.querySelectorAll('.pgs a')];
  const entrada = (e, t, d) => ({e, w: BUSCAR.toks(BUSCAR.plain([t, bus.dataset.marca, n, tit, d].join(' '))).map(BUSCAR.stem), s: ' ' + BUSCAR.toks(BUSCAR.plain(t + ' ' + n)).join(' ') + ' ', j: BUSCAR.plain(n + t).replace(/[^A-Z0-9]/g, '')});
  return {art, sec, h, href: h.getAttribute('href'), son: pills.length ? pills.map(a => entrada(a, a.textContent, a.dataset.q || '')) : [entrada(null, '', art.dataset.q || '')]};
});
const buscar = (l, hay) => {
  indice ??= indexar();
  const todas = indice.flatMap(m => m.son.map(x => ({m, x}))).filter(({m, x}) => !hay || (x.e || m.art).dataset.p.includes(l));
  const {med, ws} = BUSCAR.separar(q), pal = ws.filter(w => !LISTOS.has(w)), junto = BUSCAR.plain(q).replace(/[^A-Z0-9]/g, '');
  let r = todas.filter(({x}) => med.every(m => x.s.includes(m + ' ') || x.s.includes(m + '.')) && pal.every(w => x.w.some(y => /^[\d.]+$/.test(w) && w.length < 3 ? y === w : y.startsWith(w))));
  if (!r.length && junto.length > 2) r = todas.filter(({x}) => x.j.includes(junto));
  return r;
};
const mostrar = (l, hay) => {
  const texto = q.trim(), sale = $('busR');
  if (indice) indice.forEach(m => m.h.setAttribute('href', m.href));
  const sec = [...main.querySelectorAll('[data-s]')].find(s => !s.hidden)?.dataset.s;
  $('busQ').placeholder = JSON.parse(bus.dataset.ej)[sec]?.[l] || 'Buscar producto';
  sale.innerHTML = '';
  if (!texto) return;
  const todas = buscar(l, hay), r = todas.filter(({m}) => !m.sec.hidden), arts = new Set(r.map(({m}) => m.art)), marcadas = new Set(r.map(({x}) => x.e)), secs = new Set(r.map(({m}) => m.sec));
  indice.forEach(m => {
    if (!arts.has(m.art)) { m.art.hidden = true; return; }
    m.son.forEach(x => { if (x.e && !marcadas.has(x.e)) x.e.hidden = true; });
    /* el nombre del modelo lleva a la ficha de la medida encontrada */
    const a = r.find(x => x.m === m).x.e; if (a) m.h.setAttribute('href', a.dataset.i ? 'productos.html?p=' + a.dataset.i : a.getAttribute('href'));
  });
  main.querySelectorAll('[data-s]').forEach(s => { if (!secs.has(s)) s.hidden = true; });
  const donde = hay ? ' en ' + C[AD.cty] : '', t = AD.esc(texto), marca = AD.esc(bus.dataset.marca);
  sale.innerHTML = r.length ? `<p class="busn">${arts.size} ${arts.size === 1 ? 'modelo' : 'modelos'} con «${t}»</p>`
    : `<div class="otro"><p>${todas.length ? `No hay «${t}» en el tipo elegido.` : `No encontramos «${t}» en ${marca}${donde}.`}</p><div class="pgs">${todas.length ? `<button type="button" data-t="">Buscar en todo ${marca}</button>` : ''}<a href="productos.html?q=${encodeURIComponent(texto)}">Buscar en todas las marcas</a></div></div>`;
};
const direccion = () => { const u = new URLSearchParams(location.search); q.trim() ? u.set('q', q.trim()) : u.delete('q'); const s = u.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + (tipos.length ? '#' + tipos : '')); };
const pintar = () => {
  const l = LETRA[AD.cty], hay = main.dataset.paises.includes(l);
  main.querySelectorAll('[data-p]').forEach(e => { e.hidden = hay && !e.dataset.p.includes(l); });
  if (fil) filtrar();
  if (bus) mostrar(l, hay);
  main.querySelectorAll('[data-add]').forEach(b => {
    const r = JSON.parse(b.dataset.add), n = COT.tiene(r.i);
    b.hidden = !r.p.includes(l); b.classList.toggle('si', !!n); b.textContent = n ? `En su lista (${n})` : 'Agregar a la lista';
    b.setAttribute('aria-label', `${b.textContent}: ${r.n} ${r.t}`);
  });
  main.querySelectorAll('.cbt').forEach(b => b.setAttribute('aria-pressed', b.dataset.ir === AD.cty));
  $('otro').hidden = hay;
  $('otro').innerHTML = hay ? '' : `<p>No está en ${C[AD.cty]}. Se vende en:</p><div class="pgs">${Object.keys(C).filter(c => main.dataset.paises.includes(LETRA[c])).map(c => `<button type="button" data-ir="${c}">${C[c]}</button>`).join('')}</div>`;
};
main.addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) { $('country').value = b.dataset.ir; $('country').dispatchEvent(new Event('change')); } });
main.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; const r = JSON.parse(b.dataset.add); if (COT.tiene(r.i)) COT.abrir(); else COT.agregar(r); });
if (fil) main.addEventListener('click', e => {
  const b = e.target.closest('[data-t]'); if (!b) return;
  tipos = b.dataset.t ? [b.dataset.t] : [];
  direccion(); pintar();
});
if (bus) {
  $('busQ').value = q;
  $('busQ').addEventListener('input', e => { q = e.target.value; direccion(); pintar(); });
  bus.addEventListener('submit', e => { e.preventDefault(); $('busQ').blur(); if (q.trim()) $('busR').scrollIntoView(); });
  /* al salir se cuenta la última búsqueda, como en productos.html */
  addEventListener('pagehide', () => {
    const t = q.trim(); if (!t || t === contada) return; contada = t;
    AD.medir($('busR').querySelector('.otro') ? 'Búsqueda sin resultado' : 'Búsqueda', {busqueda: BUSCAR.plain(t).replace(/\s+/g, ' ').slice(0, 80)});
  });
}
document.addEventListener('cotizacion', pintar);
document.addEventListener('pais', pintar);
pintar();
}
