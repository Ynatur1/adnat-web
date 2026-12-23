/* AD NAT · elegir productos dentro de cotizar.html: categorías con foto, buscador, filtros y tarjetas que se agregan a la lista.
   El catálogo está en js/catalogo.js y la lista en js/cotizacion.js */
const ELEGIR = (() => {
  const {$, esc, C} = AD, {TODOS, CATS, USOS, EXTRA, porId, nombre, buscar, delPais, foto, marcaFoto, corto, paraLista, entera, orden, variados} = CATALOGO, PASO = 12;
  /* fotos de img/ según las marcas del país, como en DIVISIONS de index.html. Las categorías que no están aquí llevan su ícono */
  const has = b => AD.marcas().includes(b);
  const IMAGEN = {
    llantas: () => has('bkt') ? 'cat-llantas' : has('maxxis') ? 'cat-llantas-pa' : 'cat-llantas-gt',
    lubricantes: () => !has('pemco') ? has('repsol') ? 'cat-lubricantes' : 'cat-lubricantes-pa' : has('repsol') ? 'cat-lubricantes-ni' : 'cat-lubricantes-gt',
    baterias: () => has('powermax') ? 'cat-baterias' : 'cat-baterias-turman', filtros: () => 'cat-filtros', motopartes: () => 'cat-moto',
    taller: () => has('cemb') ? 'cat-equipo' : 'cat-equipo-elevador', mangueras: () => 'div-mangueras'
  };
  const st = {q: '', cat: '', uso: '', marca: '', x: ''}; let ver = PASO, hallados = [], t, tb, contada = '';
  const pasa = (p, no) => (no === 'cat' || !st.cat || p.m.c === st.cat) && (no === 'uso' || !st.uso || p.m.u === st.uso) && (no === 'marca' || !st.marca || p.m.b === st.marca) && (no === 'x' || !st.x || p.f[EXTRA[st.cat]?.[0]] === st.x);
  const cuantos = i => COT.ver().find(r => r.i === i)?.c || 0;
  const accion = p => { const n = cuantos(p.i); return n ? `<div class="epon"><span>En su lista</span>${COT.contador(n)}</div>` : `<button type="button" class="add" data-e="${p.i}" aria-label="Agregar ${esc(nombre(p.m) + (p.t ? ' ' + p.t : ''))}">Agregar</button>`; };
  const tarjeta = p => `<article class="pc" data-i="${p.i}"${cuantos(p.i) ? ' data-si' : ''}><div class="pf">${foto(p.m)}${marcaFoto(p.m)}</div><span class="br">${p.m.b ? MARCAS[p.m.b] : CATS[p.m.c].n}</span><h3>${p.t ? `${esc(p.t)} <small>${esc(p.m.n)}</small>` : entera(p.m.n)}</h3><span class="mt">${esc(corto(p))}</span><a class="efi" href="productos.html?p=${p.i}" target="_blank" rel="noopener" aria-label="Ficha técnica de ${esc(nombre(p.m) + (p.t ? ' ' + p.t : ''))}, se abre en otra pestaña">Ver ficha</a><div class="eac">${accion(p)}</div></article>`;
  const boton = (k, n, si) => `<button type="button" data-k="${k}" aria-pressed="${si}">${n}</button>`;

  function pintar() {
    const todos = delPais(), base = st.q.trim() ? buscar(st.q, todos) : todos, inicio = !(st.q.trim() || st.cat || st.marca), n = C[AD.cty];
    const cats = Object.keys(CATS).filter(c => (inicio ? todos : base).some(p => p.m.c === c) || c === st.cat);
    $('eQ').placeholder = textoBuscar(AD.cty);
    $('eCat').hidden = !inicio; $('eBar').hidden = $('eR').hidden = inicio; $('eMore').hidden = true;
    $('eCat').innerHTML = inicio ? cats.map(c => `<button type="button" data-k="${c}"${c === 'mangueras' ? ' class="fo"' : ''}><b>${CATS[c].n}</b>${IMAGEN[c] ? `<img src="img/${IMAGEN[c]()}.webp" alt="">` : CATS[c].i}</button>`).join('') : '';
    if (inicio) { $('eCh').innerHTML = $('eUse').innerHTML = $('eSel').innerHTML = $('eR').innerHTML = ''; return; }
    $('eCh').innerHTML = cats.length > 1 ? cats.map(c => boton(c, CATS[c].n, c === st.cat)).join('') : '';
    const us = st.cat ? Object.keys(USOS).filter(u => base.some(p => p.m.u === u && pasa(p, 'uso'))) : [];
    $('eUse').innerHTML = us.length > 1 || st.uso ? us.map(u => boton(u, USOS[u], u === st.uso)).join('') : '';
    const op = (v, sel) => v.map(([k, x]) => `<option value="${esc(k)}"${k === sel ? ' selected' : ''}>${esc(x)}</option>`).join('');
    const bs = [...new Set(base.filter(p => pasa(p, 'marca') && p.m.b).map(p => p.m.b))].sort((a, b) => MARCAS[a].localeCompare(MARCAS[b]));
    let h = bs.length > 1 || st.marca ? `<label class="sel"><select data-s="marca" aria-label="Marca"><option value="">Todas las marcas</option>${op(bs.map(b => [b, MARCAS[b]]), st.marca)}</select></label>` : '';
    if (EXTRA[st.cat]) { const [k, x] = EXTRA[st.cat], v = orden(new Set(base.filter(p => pasa(p, 'x') && p.f[k]).map(p => p.f[k]))); if (v.length > 1 || st.x) h += `<label class="sel"><select data-s="x" aria-label="${k}"><option value="">${x}</option>${op(v.map(y => [y, k === 'Rin' ? 'Rin ' + y.replace(' pulgadas', '') : y]), st.x)}</select></label>`; }
    $('eSel').innerHTML = h;
    hallados = base.filter(p => pasa(p)); if (!st.q.trim() && !st.uso && !st.marca && !st.x) hallados = variados(hallados);
    $('eN').textContent = (hallados.length === 1 ? '1 producto' : hallados.length + ' productos') + (st.q.trim() ? ` para “${st.q.trim()}”` : '');
    $('eR').innerHTML = hallados.length ? hallados.slice(0, ver).map(tarjeta).join('') : `<div class="none"><h3>No encontramos ese producto en ${n}</h3><p>Pruebe solo con la medida o el modelo, o escríbanos qué necesita y lo revisamos.</p><button type="button" class="btn" data-escribir>Escribir lo que necesito</button></div>`;
    $('eMore').hidden = hallados.length <= ver;
    clearTimeout(tb); tb = setTimeout(contar, 2000);
  }
  /* estadísticas: la búsqueda, cuando la persona deja de escribir */
  function contar() {
    clearTimeout(tb); const q = st.q.trim(); if (q.length < 2 || q.includes('@') || q.length > 80) return;
    const texto = BUSCAR.plain(q).replace(/\s+/g, ' '), id = AD.cty + texto; if (id === contada) return; contada = id;
    AD.medir(buscar(q, delPais()).length ? 'Búsqueda' : 'Búsqueda sin resultado', {busqueda: texto});
  }
  const ir = o => { Object.assign(st, o); ver = PASO; pintar(); };
  const limpio = {q: '', cat: '', uso: '', marca: '', x: ''};

  $('eQ').addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => ir({...limpio, q: $('eQ').value}), 200); });
  const busca = () => { clearTimeout(t); ir({...limpio, q: $('eQ').value}); if (st.q.trim()) $('eBar').scrollIntoView({block: 'start'}); };
  $('eB').addEventListener('click', busca);
  $('eQ').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('eQ').blur(); busca(); } });
  $('eCat').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ir({cat: b.dataset.k}); $('eCh').querySelector(`[data-k="${b.dataset.k}"]`)?.focus({preventScroll: true}); $('cElegir').scrollIntoView({block: 'start'}); });
  for (const [el, k] of [['eCh', 'cat'], ['eUse', 'uso']]) $(el).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const v = b.dataset.k, x = $(el).scrollLeft; ir(k === 'cat' ? {cat: v, uso: '', x: '', marca: ''} : {uso: st.uso === v ? '' : v, x: ''});
    $(el).scrollLeft = x; $(el).querySelector(`[data-k="${v}"]`)?.focus({preventScroll: true});
  });
  $('eSel').addEventListener('change', e => { const k = e.target.dataset.s; ir({[k]: e.target.value}); $('eSel').querySelector(`[data-s="${k}"]`)?.focus({preventScroll: true}); });
  $('eClr').addEventListener('click', () => { $('eQ').value = ''; ir(limpio); $('cElegir').scrollIntoView({block: 'start'}); });
  $('eMore').addEventListener('click', () => { const d = ver; ver += PASO; pintar(); $('eR').querySelectorAll('.pc')[d]?.querySelector('button')?.focus({preventScroll: true}); });
  $('eR').addEventListener('click', e => {
    if (e.target.closest('[data-escribir]')) { const p = $('cPide'); if (!p.value.trim()) p.value = st.q.trim(); p.focus(); return; }
    const b = e.target.closest('[data-e]'); if (b && COT.agregar(paraLista(porId[b.dataset.e]))) $('eR').querySelector(`[data-i="${b.dataset.e}"] [data-c=mas]`)?.focus({preventScroll: true});
  });
  /* al cambiar la lista solo se toca lo necesario de cada tarjeta, para no perder el campo donde se escribe */
  document.addEventListener('cotizacion', () => $('eR').querySelectorAll('.pc').forEach(a => {
    const n = cuantos(a.dataset.i), i = a.querySelector('input'), foco = a.contains(document.activeElement);
    if (!!n !== 'si' in a.dataset) { a.toggleAttribute('data-si', !!n); a.querySelector('.eac').innerHTML = accion(porId[a.dataset.i]); if (foco) a.querySelector('button').focus({preventScroll: true}); }
    else if (i && i !== document.activeElement) i.value = n;
  }));
  document.addEventListener('pais', () => ir(delPais().some(p => pasa(p)) ? {} : {...limpio, q: st.q}));
  pintar();
  /* abre el buscador con un texto si da resultados en el país; si no, devuelve false */
  return {abrir(q) { if (!q || !buscar(q, delPais()).length) return false; $('eQ').value = q; ir({...limpio, q}); return true; }};
})();
