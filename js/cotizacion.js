/* AD NAT · lista de cotización: varios productos con su cantidad, que se envían juntos por WhatsApp.
   La lista se ve y se envía en cotizar.html, dentro de #cotPag. Los pedidos de texto (botones de WhatsApp y formulario del inicio) usan un panel con las mismas preguntas.
   Antes de enviar pregunta si es para una empresa o una persona. Ninguno de los dos dice quién atiende.
   Se guarda en el navegador del cliente y sirve en todas las páginas. js/productos.js le entrega los productos.
   Cada renglón: {i producto, n nombre, t medida, d datos cortos, g foto, p países, v presentaciones [[nombre, países]], s presentación elegida, c cantidad} */
const COT = (() => {
  const {C, esc} = AD, CLAVE = 'adnat-cotizacion', MAX = 60, PAIS = {cr: 'c', ni: 'n', gt: 'g', pa: 'p'};
  let ls = [], antes = null, pide = '';
  const cant = v => Math.min(9999, Math.max(1, parseInt(v, 10) || 1));
  const leer = () => {
    let o; try { o = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) { return; }
    ls = (Array.isArray(o?.ls) ? o.ls : []).filter(r => r && r.i && r.n).map(r => ({...r, p: r.p || '', v: r.v || [], s: r.s || '', c: cant(r.c)}));
  };
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify({ls})); } catch (e) {} };
  const aqui = r => r.p.includes(PAIS[AD.cty]);
  const pres = r => r.v.filter(v => v[1].includes(PAIS[AD.cty])).map(v => v[0]);
  /* con una sola presentación no hay nada que elegir; una que no existe en el país no se envía */
  const elegida = r => { const v = pres(r); return v.length === 1 ? v[0] : v.includes(r.s) ? r.s : ''; };
  const cuantos = n => n === 1 ? '1 producto' : n + ' productos';

  const lineas = () => ls.filter(aqui).map(r => ({producto: r.n + (r.t ? ' ' + r.t : ''), detalle: r.d || '', presentacion: elegida(r), cantidad: r.c}));
  const mensaje = () => lineas().map(x => `• ${x.cantidad} × ${x.producto}${x.detalle ? ` (${x.detalle.replace(/^Carga (?=\d)/, '')})` : ''}${x.presentacion ? ', ' + x.presentacion : ''}`).join('\n');

  /* ---------- botón flotante y panel ---------- */
  const ICONO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="18" rx="2"/><path d="M9 2h6v4H9zM8 12h8M8 17h5"/></svg>';
  const PAG = document.getElementById('cotPag'), boton = document.createElement('button'), panel = PAG || document.createElement('dialog'), voz = document.createElement('p');
  boton.type = 'button'; boton.className = 'cotb'; if (!PAG) { panel.className = 'cot'; panel.setAttribute('aria-labelledby', 'cotT'); }
  voz.className = 'cotv'; voz.setAttribute('role', 'status');
  const FORM = `<form id="cotQ" novalidate><fieldset><legend>¿Para quién es la cotización?</legend><label><input type="radio" name="tipo" value="Empresa">Una empresa</label><label><input type="radio" name="tipo" value="Particular">Una persona</label></fieldset>
    <div id="cotD"><label data-emp class="ancho"><span>Empresa o razón social</span><input name="empresa" autocomplete="organization" maxlength="100"></label>
      <label data-emp id="cotDT"><span>Tipo de cédula</span><select name="doctipo"></select></label>
      <label data-emp id="cotDN"><span></span><input name="doc" autocomplete="off" maxlength="30"></label>
      <label id="cotDC"><span>Persona de contacto</span><input name="nombre" autocomplete="name" maxlength="80"></label>
      <label data-emp><span>Puesto <i>(opcional)</i></span><input name="puesto" autocomplete="organization-title" maxlength="60" placeholder="Ej.: Jefe de flota"></label></div>
    <p id="cotE" role="alert" hidden></p><button class="btn red" type="submit">${AD.WA}Enviar por WhatsApp</button><p id="cotO" role="status" hidden>Abrimos WhatsApp con su cotización. Presione enviar allá para que nos llegue.</p></form>`;
  panel.innerHTML = PAG
    ? `<div class="cotl" id="cotS" tabindex="-1"><h2 id="cotT"></h2><div id="cotL"></div><div class="cota"><a class="btn ghost" href="productos.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Agregar más productos</a><button type="button" class="lnk" data-c="copiar">Copiar lista</button><button type="button" class="lnk" data-c="vaciar">Vaciar lista</button></div></div>
    <div class="cotf" id="cotF">${FORM}</div>`
    : `<div class="cotc"><header><h2 id="cotT">Pida su cotización</h2><button type="button" class="cotx" data-c="cerrar" aria-label="Cerrar">×</button></header>
    <div class="cotl" id="cotS" tabindex="-1"><div id="cotL"></div></div><footer id="cotF">${FORM}</footer></div>`;
  document.body.append(boton, voz); if (!PAG) document.body.append(panel);
  const q = s => panel.querySelector(s);

  const contador = (n, attrs = '') => `<div class="cotq"><button type="button" data-c="menos" aria-label="Quitar uno">−</button><input type="number" inputmode="numeric" min="1" max="9999" value="${n}" aria-label="Cantidad"${attrs}><button type="button" data-c="mas" aria-label="Agregar uno">+</button></div>`;
  const renglon = (r, k) => {
    const v = pres(r), ok = aqui(r);
    return `<li data-r="${k}"${ok ? '' : ' class="no"'}><div class="cotg">${r.g ? `<img src="img/p/${esc(r.g)}.webp" alt="">` : ICONO}</div><div class="coti">
      <a href="productos.html?p=${encodeURIComponent(r.i)}">${esc(r.n)}${r.t ? ` <b>${esc(r.t)}</b>` : ''}</a><small>${esc([r.d, v.length === 1 ? v[0] : ''].filter(Boolean).join(' · '))}</small>
      ${ok && v.length > 1 ? `<select data-c="pres" aria-label="Presentación"><option value="">Elija la presentación</option>${v.map(x => `<option${x === r.s ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>` : ''}
      ${ok ? '' : `<p>No está disponible en ${C[AD.cty]} y no se incluye en la cotización.</p>`}
      <div class="cotp">${ok ? contador(r.c) : ''}<button type="button" class="lnk" data-c="quitar" aria-label="Quitar ${esc(r.n)}">Quitar</button></div></div></li>`;
  };
  const deshacer = () => antes ? `<p class="cotu">${antes.txt} <button type="button" class="lnk" data-c="deshacer">Deshacer</button></p>` : '';
  function pintar() {
    const n = ls.filter(aqui).length;
    boton.hidden = !ls.length || !!PAG; document.body.classList.toggle('con-lista', !boton.hidden);
    boton.innerHTML = `${ICONO}<span>Cotizar mi lista</span><b>${ls.length}</b>`;
    boton.setAttribute('aria-label', `Cotizar mi lista, ${cuantos(ls.length)}`);
    if (!PAG) { q('#cotL').innerHTML = `<p class="cotm">${esc(pide)}</p>`; quien(); return; }
    q('#cotT').textContent = ls.length ? `Sus productos (${ls.length})` : 'Su lista está vacía';
    q('#cotL').innerHTML = deshacer() + (ls.length ? `<ul>${ls.map(renglon).join('')}</ul>` : '<div class="cot0"><p>Agregue los productos que necesita y cotícelos todos juntos.</p><a class="btn red" href="productos.html">Ver productos</a></div>');
    PAG.classList.toggle('solo', !n); q('#cotF').hidden = !n; q('.cota').hidden = !ls.length; q('[data-c=copiar]').hidden = !n;
    quien();
  }
  /* ---------- quién cotiza. Se recuerda solo en el navegador del cliente ---------- */
  const form = q('#cotQ'), campo = form.elements, QUIEN = 'adnat-cliente';
  const otro = () => campo.tipo.value === 'Particular' && CONFIG.particulares?.[AD.cty];
  /* documento de la empresa en cada país: [nombre en el mensaje, ejemplo, revisión, aviso]. Con varios tipos, el cliente elige */
  const DOC = {
    cr: {'Jurídica': ['Cédula jurídica', '3-101-123456', /^\d{10}$/, 'La cédula jurídica tiene 10 dígitos.'], 'Física': ['Cédula física', '1-0234-0567', /^\d{9}$/, 'La cédula física tiene 9 dígitos, con los ceros.'], 'DIMEX': ['DIMEX', '155812345678', /^\d{11,12}$/, 'El DIMEX tiene 11 o 12 dígitos.']},
    ni: {RUC: ['RUC', 'J0310000000000', /^[A-Z0-9]{14}$/, 'El RUC tiene 14 caracteres.']},
    gt: {NIT: ['NIT', '1234567-8', /^\d{5,12}[0-9K]$/, 'Revise el NIT. Escríbalo completo, con el dígito verificador.']},
    pa: {RUC: ['RUC', '155612345-2-2015 DV 12', /^[A-Z0-9]{5,25}$/, 'Revise el RUC.']}
  };
  const doc = () => DOC[AD.cty][campo.doctipo.value];
  let docPais = '';
  function quien() {
    const t = campo.tipo.value, emp = t === 'Empresa', tipos = Object.keys(DOC[AD.cty]);
    /* el documento cambia con el país: el de otro país no sirve */
    if (docPais !== AD.cty) { docPais = AD.cty; campo.doctipo.innerHTML = tipos.map(x => `<option>${x}</option>`).join(''); campo.doc.value = ''; }
    q('#cotD').hidden = !t; panel.classList.toggle('emp', emp);
    form.querySelectorAll('[data-emp]').forEach(x => { x.hidden = !emp; });
    if (tipos.length < 2) q('#cotDT').hidden = true;
    q('#cotDN').classList.toggle('ancho', tipos.length < 2); q('#cotDN span').textContent = tipos.length < 2 ? tipos[0] : 'Número de cédula'; campo.doc.placeholder = 'Ej.: ' + doc()[1];
    q('#cotDC').classList.toggle('ancho', !emp); q('#cotDC span').hidden = !emp; campo.nombre.placeholder = emp ? '' : 'Su nombre'; campo.nombre.setAttribute('aria-label', emp ? 'Persona de contacto' : 'Su nombre');
  }
  const falla = (el, t) => { q('#cotE').textContent = t; q('#cotE').hidden = false; el.focus(); };
  form.addEventListener('input', () => { q('#cotE').hidden = q('#cotO').hidden = true; });
  form.addEventListener('change', e => { quien(); if (!PAG && e.target.name === 'tipo') q('#cotQ [type=submit]').scrollIntoView({block: 'nearest'}); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const tipo = campo.tipo.value, nombre = campo.nombre.value.trim(), empresa = tipo === 'Empresa' ? campo.empresa.value.trim() : '', o = otro();
    if (!tipo) return falla(campo.tipo[0], 'Elija si es para una empresa o una persona.');
    if (tipo === 'Empresa' && !empresa) return falla(campo.empresa, 'Escriba la empresa o razón social.');
    const d = doc(), num = campo.doc.value.trim(), puesto = campo.puesto.value.trim();
    if (empresa && !d[2].test(num.toUpperCase().replace(/[^A-Z0-9]/g, ''))) return falla(campo.doc, num ? d[3] : `Escriba el número de ${d[0].replace('Cédula', 'cédula')}.`);
    if (!nombre) return falla(campo.nombre, empresa ? 'Escriba la persona de contacto.' : 'Escriba su nombre.');
    try { localStorage.setItem(QUIEN, JSON.stringify({tipo, nombre, empresa: campo.empresa.value.trim(), pais: AD.cty, doctipo: campo.doctipo.value, doc: num, puesto})); } catch (x) {}
    const saludo = `Hola ${o ? o.nombre : 'AD NAT'}, soy ${nombre}. `;
    const texto = [...(pide ? [saludo + pide] : [saludo + 'Quisiera cotizar:', mensaje()]), ...(empresa ? [`Empresa: ${empresa}\n${d[0]}: ${num}\nContacto: ${nombre}${puesto && `, ${puesto}`}`] : []), `${pide ? 'Les escribo desde' : 'Vi los productos en'} la página de AD NAT. ¡Gracias!`].join('\n\n');
    AD.medir('WhatsApp', {desde: pide ? document.title.replace(/ · AD NAT$/, '') : 'Lista de cotización', cliente: tipo});
    window.open(o ? `https://wa.me/${o.whatsapp}?text=${encodeURIComponent(texto)}` : AD.wa(texto), '_blank', 'noopener'); q('#cotO').hidden = false;
  });
  try { const g = JSON.parse(localStorage.getItem(QUIEN)); if (['Empresa', 'Particular'].includes(g?.tipo)) { campo.tipo.value = g.tipo; campo.nombre.value = g.nombre || ''; campo.empresa.value = g.empresa || ''; campo.puesto.value = g.puesto || ''; quien(); if (g.pais === AD.cty && g.doc) { if (DOC[AD.cty][g.doctipo]) campo.doctipo.value = g.doctipo; campo.doc.value = g.doc; quien(); } } } catch (e) {}

  const cambio = () => { guardar(); pintar(); document.dispatchEvent(new Event('cotizacion')); };
  /* sin texto lleva a la página de la lista; con texto abre el panel */
  const abrir = (texto = '', nombre = '') => {
    if (!texto) { if (!PAG) location.href = 'cotizar.html'; return; }
    pide = texto; if (nombre) campo.nombre.value = nombre; q('#cotE').hidden = q('#cotO').hidden = true; pintar(); if (!panel.open) panel.showModal(); q('#cotS').scrollTop = 0;
  };
  const enfocar = () => q('#cotS').focus({preventScroll: true});
  const quitar = (nuevas, txt) => { antes = {ls, txt}; ls = nuevas; cambio(); enfocar(); };

  /* agrega c unidades; si el producto ya está con esa presentación, las suma. Devuelve false si la lista está llena */
  function agregar(r, s = '', c = 1) {
    const ya = ls.find(x => x.i === r.i && x.s === s);
    if (!ya && ls.length >= MAX) { voz.textContent = `La lista admite ${MAX} productos. Envíela y empiece otra.`; voz.classList.add('ver'); setTimeout(() => voz.classList.remove('ver'), 5000); return false; }
    if (ya) ya.c = cant(ya.c + cant(c)); else { ls = [...ls, {...r, s, c: cant(c)}]; AD.medir?.('Agregar a la lista', {producto: r.n + (r.t ? ' ' + r.t : '')}); }
    antes = null; cambio(); voz.textContent = `${r.n} ${r.t || ''} agregado a la lista de cotización.`; return true;
  }
  /* pone al día los datos guardados con los de la página de productos; lo que ya no se vende queda sin país */
  function actualizar(f) { ls = ls.map(r => ({...r, ...(f(r.i) || {p: ''})})); guardar(); pintar(); }

  boton.addEventListener('click', () => abrir());
  const clic = e => {
    if (!PAG && e.target === panel) { panel.close(); return; }
    const b = e.target.closest('button[data-c]'), li = e.target.closest('[data-r]'), k = li && +li.dataset.r; if (!b) return;
    const a = b.dataset.c;
    if (a === 'cerrar') panel.close();
    if (a === 'quitar') quitar(ls.filter((_, j) => j !== k), `Quitó ${esc(ls[k].n)}.`);
    if (a === 'vaciar') quitar([], 'Vació la lista.');
    if (a === 'deshacer') { ls = antes.ls; antes = null; cambio(); enfocar(); }
    if (a === 'copiar') navigator.clipboard.writeText(mensaje()).then(() => { b.textContent = 'Lista copiada'; }, () => { b.textContent = 'No se pudo copiar'; }).then(() => setTimeout(() => { b.textContent = 'Copiar lista'; }, 2500));
  };
  /* los enlaces a WhatsApp de un pedido hacen antes la misma pregunta; los que llevan data-directo (contacto general) abren WhatsApp */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="https://wa.me/"]'); if (!a || PAG || 'directo' in a.dataset) return;
    e.preventDefault(); e.stopPropagation();
    const t = (new URL(a.href).searchParams.get('text') || '').replace(/^Hola AD NAT, /, '').replace(` (${C[AD.cty]})`, '').replace(`, en ${C[AD.cty]}`, ''); abrir(t.charAt(0).toUpperCase() + t.slice(1));
  }, true);
  panel.addEventListener('close', () => { pide = ''; });
  const eligePres = e => {
    if (e.target.dataset.c !== 'pres') return;
    const k = +e.target.closest('[data-r]').dataset.r, r = ls[k], s = e.target.value, otra = ls.find((x, j) => j !== k && x.i === r.i && x.s === s);
    if (otra) { otra.c = cant(otra.c + r.c); ls = ls.filter(x => x !== r); } else r.s = s;
    antes = null; cambio(); panel.querySelector(`[data-r="${ls.indexOf(otra || r)}"] select`)?.focus({preventScroll: true});
  };
  panel.addEventListener('click', clic); panel.addEventListener('change', eligePres);
  /* contadores de la lista (data-r: renglón) y de la ficha: actualizan sin volver a dibujar el contador que se usa */
  const anotar = el => {
    const li = el.closest('[data-r]'), r = li ? ls[+li.dataset.r] : null; if (!r) return;
    r.c = cant(el.value); guardar(); document.dispatchEvent(new Event('cotizacion'));
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('.cotq button'); if (!b) return;
    const el = b.parentNode.querySelector('input');
    el.value = cant(cant(el.value) + (b.dataset.c === 'mas' ? 1 : -1)); anotar(el);
  });
  document.addEventListener('input', e => { if (e.target.matches('.cotq input')) anotar(e.target); });
  document.addEventListener('focusout', e => { if (e.target.matches('.cotq input')) e.target.value = cant(e.target.value); });
  document.addEventListener('pais', pintar);
  addEventListener('storage', e => { if (e.key === CLAVE || e.key === null) { ls = []; leer(); antes = null; pintar(); document.dispatchEvent(new Event('cotizacion')); } });
  /* al volver con el botón Atrás, el navegador puede mostrar la página como estaba antes de los cambios */
  addEventListener('pageshow', e => { if (e.persisted) { leer(); pintar(); document.dispatchEvent(new Event('cotizacion')); } });
  leer(); pintar();
  return {agregar, actualizar, abrir, contador, cant, lineas, tiene: i => ls.filter(r => r.i === i).reduce((n, r) => n + r.c, 0)};
})();
