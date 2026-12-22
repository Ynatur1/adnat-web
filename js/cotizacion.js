/* AD NAT · lista de cotización: varios productos con su cantidad en un solo WhatsApp, al número del país elegido.
   Se guarda en el navegador del cliente y sirve en todas las páginas. js/productos.js le entrega los productos.
   Cada renglón: {i producto, n nombre, t medida, d datos cortos, g foto, p países, v presentaciones [[nombre, países]], s presentación elegida, c cantidad} */
const COT = (() => {
  const {C, WA, esc} = AD, CLAVE = 'adnat-cotizacion', MAX = 60, PAIS = {cr: 'c', ni: 'n', gt: 'g', pa: 'p'};
  let ls = [], datos = {nombre: '', nota: ''}, antes = null;
  const cant = v => Math.min(9999, Math.max(1, parseInt(v, 10) || 1));
  const leer = () => {
    let o; try { o = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) { return; }
    ls = (Array.isArray(o?.ls) ? o.ls : []).filter(r => r && r.i && r.n).map(r => ({...r, p: r.p || '', v: r.v || [], s: r.s || '', c: cant(r.c)}));
    datos = {nombre: o?.nombre || '', nota: o?.nota || ''};
  };
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify({ls, ...datos})); } catch (e) {} };
  const aqui = r => r.p.includes(PAIS[AD.cty]);
  const pres = r => r.v.filter(v => v[1].includes(PAIS[AD.cty])).map(v => v[0]);
  /* con una sola presentación no hay nada que elegir; una que no existe en el país no se envía */
  const elegida = r => { const v = pres(r); return v.length === 1 ? v[0] : v.includes(r.s) ? r.s : ''; };
  const cuantos = n => n === 1 ? '1 producto' : n + ' productos';

  function mensaje() {
    const van = ls.filter(aqui), una = (r, k) => `${k + 1}. ${r.c} × ${r.n}${r.t ? ' ' + r.t : ''}${r.d ? ` (${r.d})` : ''}${elegida(r) ? ', ' + elegida(r) : ''}`;
    return [`Hola AD NAT, quisiera cotizar ${van.length === 1 ? 'este producto' : 'estos productos'} (${C[AD.cty]}):`, '', ...van.map(una),
      ...(datos.nombre.trim() || datos.nota.trim() ? [''] : []), ...(datos.nombre.trim() ? ['Nombre o empresa: ' + datos.nombre.trim()] : []), ...(datos.nota.trim() ? ['Comentario: ' + datos.nota.trim()] : [])].join('\n');
  }

  /* ---------- botón flotante y panel ---------- */
  const ICONO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="18" rx="2"/><path d="M9 2h6v4H9zM8 12h8M8 17h5"/></svg>';
  const boton = document.createElement('button'), panel = document.createElement('dialog'), voz = document.createElement('p');
  boton.type = 'button'; boton.className = 'cotb'; panel.className = 'cot'; panel.setAttribute('aria-labelledby', 'cotT');
  voz.className = 'cotv'; voz.setAttribute('role', 'status');
  panel.innerHTML = `<div class="cotc"><header><h2 id="cotT">Lista de cotización</h2><button type="button" class="cotx" data-c="cerrar" aria-label="Cerrar">×</button></header>
    <div class="cotl" id="cotS" tabindex="-1"><div id="cotL"></div><div class="cotd" id="cotD"><label for="cotN">Nombre o empresa (opcional)</label><input id="cotN" autocomplete="organization" maxlength="80"><label for="cotO">Comentario (opcional)</label><textarea id="cotO" rows="2" maxlength="400"></textarea></div></div>
    <footer id="cotF">
    <a class="btn red" id="cotW" target="_blank" rel="noopener"></a><div class="cota"><button type="button" class="lnk" data-c="copiar">Copiar lista</button><button type="button" class="lnk" data-c="vaciar">Vaciar lista</button></div></footer></div>`;
  document.body.append(boton, panel, voz);
  const q = s => panel.querySelector(s);

  const contador = (n, attrs = '') => `<div class="cotq"><button type="button" data-c="menos" aria-label="Quitar uno">−</button><input type="number" inputmode="numeric" min="1" max="9999" value="${n}" aria-label="Cantidad"${attrs}><button type="button" data-c="mas" aria-label="Agregar uno">+</button></div>`;
  const renglon = (r, k) => {
    const v = pres(r), ok = aqui(r);
    return `<li data-r="${k}"${ok ? '' : ' class="no"'}><div class="cotg">${r.g ? `<img src="img/p/${esc(r.g)}.webp" alt="">` : ICONO}</div><div class="coti">
      <a href="productos.html?p=${encodeURIComponent(r.i)}">${esc(r.n)}${r.t ? ` <b>${esc(r.t)}</b>` : ''}</a><small>${esc([r.d, v.length === 1 ? v[0] : ''].filter(Boolean).join(' · '))}</small>
      ${ok && v.length > 1 ? `<select data-c="pres" aria-label="Presentación"><option value="">Elija la presentación</option>${v.map(x => `<option${x === r.s ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>` : ''}
      ${ok ? '' : `<p>No está disponible en ${C[AD.cty]} y no se incluye en el mensaje.</p>`}
      <div class="cotp">${ok ? contador(r.c) : ''}<button type="button" class="lnk" data-c="quitar" aria-label="Quitar ${esc(r.n)}">Quitar</button></div></div></li>`;
  };
  const enlace = () => { q('#cotW').href = AD.wa(mensaje()); };
  function pintar() {
    const n = ls.filter(aqui).length;
    boton.hidden = !ls.length; document.body.classList.toggle('con-lista', !!ls.length);
    boton.innerHTML = `${ICONO}<span>Ver lista</span><b>${ls.length}</b>`;
    boton.setAttribute('aria-label', `Ver lista de cotización, ${cuantos(ls.length)}`);
    q('#cotL').innerHTML = (antes ? `<p class="cotu">${antes.txt} <button type="button" class="lnk" data-c="deshacer">Deshacer</button></p>` : '')
      + (ls.length ? `<ul>${ls.map(renglon).join('')}</ul>` : '<div class="cot0"><p>Su lista está vacía. Agregue productos y pídalos todos en un solo mensaje.</p><a class="btn" href="productos.html">Ver productos</a></div>');
    q('#cotF').hidden = !ls.length; q('#cotD').hidden = !n; q('#cotW').hidden = !n;
    q('#cotW').innerHTML = `${WA}Enviar ${cuantos(n)} a ${C[AD.cty]}`;
    q('[data-c=copiar]').hidden = !n; enlace();
  }
  const cambio = () => { guardar(); pintar(); document.dispatchEvent(new Event('cotizacion')); };
  const abrir = () => { antes = null; pintar(); q('#cotN').value = datos.nombre; q('#cotO').value = datos.nota; if (!panel.open) panel.showModal(); q('#cotS').scrollTop = 0; };
  const quitar = (nuevas, txt) => { antes = {ls, txt}; ls = nuevas; cambio(); q('#cotS').focus({preventScroll: true}); };

  /* agrega c unidades; si el producto ya está con esa presentación, las suma. Devuelve false si la lista está llena */
  function agregar(r, s = '', c = 1) {
    const ya = ls.find(x => x.i === r.i && x.s === s);
    if (!ya && ls.length >= MAX) { voz.textContent = `La lista admite ${MAX} productos. Envíela y empiece otra.`; voz.classList.add('ver'); setTimeout(() => voz.classList.remove('ver'), 5000); return false; }
    if (ya) ya.c = cant(ya.c + cant(c)); else { ls = [...ls, {...r, s, c: cant(c)}]; AD.medir?.('Agregar a la lista', {producto: r.n + (r.t ? ' ' + r.t : '')}); }
    antes = null; cambio(); voz.textContent = `${r.n} ${r.t || ''} agregado a la lista de cotización.`; return true;
  }
  /* pone al día los datos guardados con los de la página de productos; lo que ya no se vende queda sin país */
  function actualizar(f) { ls = ls.map(r => ({...r, ...(f(r.i) || {p: ''})})); guardar(); pintar(); }

  boton.addEventListener('click', abrir);
  panel.addEventListener('click', e => {
    if (e.target === panel) { panel.close(); return; }
    const b = e.target.closest('button[data-c]'), li = e.target.closest('[data-r]'), k = li && +li.dataset.r; if (!b) return;
    const a = b.dataset.c;
    if (a === 'cerrar') panel.close();
    if (a === 'quitar') quitar(ls.filter((_, j) => j !== k), `Quitó ${esc(ls[k].n)}.`);
    if (a === 'vaciar') quitar([], 'Vació la lista.');
    if (a === 'deshacer') { ls = antes.ls; antes = null; cambio(); q('#cotS').focus({preventScroll: true}); }
    if (a === 'copiar') navigator.clipboard.writeText(mensaje()).then(() => { b.textContent = 'Lista copiada'; }, () => { b.textContent = 'No se pudo copiar'; }).then(() => setTimeout(() => { b.textContent = 'Copiar lista'; }, 2500));
  });
  panel.addEventListener('close', () => { antes = null; });
  panel.addEventListener('change', e => {
    if (e.target.dataset.c !== 'pres') return;
    const k = +e.target.closest('[data-r]').dataset.r, r = ls[k], s = e.target.value, otra = ls.find((x, j) => j !== k && x.i === r.i && x.s === s);
    if (otra) { otra.c = cant(otra.c + r.c); ls = ls.filter(x => x !== r); } else r.s = s;
    antes = null; cambio(); q(`[data-r="${ls.indexOf(otra || r)}"] select`)?.focus({preventScroll: true});
  });
  panel.addEventListener('input', e => {
    if (e.target.id === 'cotN') datos.nombre = e.target.value; else if (e.target.id === 'cotO') datos.nota = e.target.value; else return;
    guardar(); enlace();
  });
  /* contadores del panel y de la ficha: los botones y el campo actualizan sin volver a dibujar */
  const anotar = el => { const li = el.closest('.cot [data-r]'); if (li) { ls[+li.dataset.r].c = cant(el.value); guardar(); enlace(); document.dispatchEvent(new Event('cotizacion')); } };
  document.addEventListener('click', e => {
    const b = e.target.closest('.cotq button'); if (!b) return;
    const el = b.parentNode.querySelector('input'); el.value = cant(cant(el.value) + (b.dataset.c === 'mas' ? 1 : -1)); anotar(el);
  });
  document.addEventListener('input', e => { if (e.target.matches('.cotq input')) anotar(e.target); });
  document.addEventListener('focusout', e => { if (e.target.matches('.cotq input')) e.target.value = cant(e.target.value); });
  document.addEventListener('pais', pintar);
  addEventListener('storage', e => { if (e.key === CLAVE || e.key === null) { ls = []; leer(); antes = null; pintar(); document.dispatchEvent(new Event('cotizacion')); } });
  /* al volver con el botón Atrás, el navegador puede mostrar la página como estaba antes de los cambios */
  addEventListener('pageshow', e => { if (e.persisted) { leer(); pintar(); document.dispatchEvent(new Event('cotizacion')); } });
  leer(); pintar();
  return {agregar, actualizar, abrir, contador, cant, mensaje, tiene: i => ls.filter(r => r.i === i).reduce((n, r) => n + r.c, 0)};
})();
