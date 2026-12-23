/* AD NAT · llantas y batería por vehículo. Las medidas están en js/vehiculos-data.js, las baterías en js/baterias-vehiculo-data.js y los productos en js/productos-data.js */
{
const {$, esc, C, WA} = AD;
const {k: DATO, m: MODELOS, p: TODOS} = PRODUCTOS;
const PAIS = {cr: 'c', ni: 'n', gt: 'g', pa: 'p'};
const VERSION = {cr: 'Versión de agencia en Costa Rica', ad: 'Versión vendida en Costa Rica', us: 'Versión de Estados Unidos', mx: 'Versión de México', cam: 'Versión de Centroamérica', co: 'Versión de Colombia', pe: 'Versión de Perú', ot: 'Versiones de otros países'};
const nombre = m => (m.b && !m.n.toUpperCase().includes(MARCAS[m.b].toUpperCase()) ? MARCAS[m.b] + ' ' : '') + m.n;
const dato = (p, k) => (p.e.find(e => DATO[e[0]] === k) || [])[1] || '';
const mod = p => MODELOS[p.m];
const delPais = () => TODOS.filter(p => p.p.includes(PAIS[AD.cty]));
const llantas = t => delPais().filter(p => p.t === t && mod(p).c === 'llantas' && ['auto', 'suv', 'carga'].includes(mod(p).u)).sort((a, b) => !!mod(b).g - !!mod(a).g);
/* Baterías. Un grupo es el tamaño de la caja con el positivo a la derecha (bornes hacia usted); con I al final, a la izquierda.
   MM son las medidas de la caja; PAR une grupos DIN con la misma base y 15 mm de diferencia de alto. */
const MM = {NS40: '195 × 127 × 225', 51: '238 × 129 × 225', 99: '207 × 175 × 175', L1: '207 × 175 × 190', 42: '242 × 175 × 175', 47: '242 × 175 × 190', 41: '278 × 175 × 175', 48: '278 × 175 × 190', '94R': '315 × 175 × 190', 49: '353 × 175 × 190', 35: '230 × 175 × 225', 24: '260 × 173 × 225', 27: '306 × 173 × 225', 65: '306 × 190 × 192'};
const PAR = {99: 'L1', L1: '99', 42: '47', 47: '42', 41: '48', 48: '41'};
const NOMBRE = {NS40: 'NS40ZL', NS40I: 'NS40Z', 51: '51R / NS60ZL', '51I': '51 / NS60Z', 99: '99', L1: 'L1 / H4', 42: '42', '42I': '42 invertida', 47: '47 / H5', '47I': '47 / 55530Z', 41: '41', 48: '48 / H6', '94R': '94R / H7', 49: '49 / H8', 35: '35 / 55D23L', '35I': '25 / 55D23R', 24: '24 / N50ZL', '24I': '24 / N50Z', 27: '27 / NX120ZL', '27I': '27 / NX120Z', 65: '65'};
const CAJA = [['NS40', /NS40/], ['51', /^51/], ['99', /^99/], ['42', /^42/], ['47', /^47/], ['41', /^41/], ['48', /^48/], ['94R', /94R/], ['49', /^49/], ['35', /^35/], ['24', /^24/], ['27', /^27/]];
const agm = p => dato(p, 'Tecnología') === 'AGM', cca = p => parseInt(dato(p, 'Arranque en frío')) || 0;
function grupo(p) {
  const g = dato(p, 'Grupo'), c = CAJA.find(x => x[1].test(g)), po = dato(p, 'Polaridad');
  /* las AGM L2 a L5 y la 51R traen el positivo a la derecha por norma, aunque la ficha no lo diga */
  return !c ? '' : po === '−/+' || !po && (/\bL[2-5]\b|^51R/.test(g)) ? c[0] : po === '+/−' ? c[0] + 'I' : '';
}
const baterias = g => delPais().filter(p => mod(p).c === 'baterias' && grupo(p) === g).sort((a, b) => cca(b) - cca(a));

const st = {m: '', n: '', a: '', ver: ''};
const esBat = () => st.ver === 'baterias';
const uniq = a => [...new Set(a)];
const deMarca = () => VEHICULOS.filter(v => v.m === st.m), deModelo = () => deMarca().filter(v => v.n === st.n);
const anios = v => Array.from({length: v.a[1] - v.a[0] + 1}, (_, i) => v.a[0] + i);
const op = (t, l, s) => `<option value="">${t}</option>` + l.map(x => `<option${String(x) === s ? ' selected' : ''}>${esc(x)}</option>`).join('');
function selectores() {
  const ms = uniq(VEHICULOS.map(v => v.m)).sort(), ns = uniq(deMarca().map(v => v.n)).sort((a, b) => a.localeCompare(b, 'es', {numeric: true})), as = uniq(deModelo().flatMap(anios)).sort((a, b) => b - a);
  if (!ms.includes(st.m)) st.m = st.n = st.a = ''; if (!ns.includes(st.n)) st.n = st.a = ''; if (!as.map(String).includes(st.a)) st.a = '';
  $('vM').innerHTML = op('Elija la marca', ms, st.m);
  $('vN').innerHTML = op('Elija el modelo', ns, st.n); $('vN').disabled = !st.m;
  $('vA').innerHTML = op('Elija el año', as, st.a); $('vA').disabled = !st.n;
}

const foto = m => m.g ? `<img src="img/p/${m.g}.webp" alt="${esc(nombre(m))}" loading="lazy">` : `<span class="sin">${m.b && CON_LOGO.includes(m.b) ? AD.logo(m.b) : `<b>${m.b ? MARCAS[m.b] : ''}</b>`}</span>`;
/* lista de cotización (js/cotizacion.js) */
const corto = p => mod(p).c === 'llantas' ? (dato(p, 'Índice de carga') ? 'Carga ' + dato(p, 'Índice de carga').split(' (')[0] + dato(p, 'Código de velocidad').charAt(0) : '') : [dato(p, 'Arranque en frío'), dato(p, 'Capacidad')].filter(Boolean).join(' · ');
const paraLista = p => { const m = mod(p); return {i: p.i, n: nombre(m), t: p.t || '', d: corto(p), g: m.g || '', p: p.p, v: p.v || []}; };
const rotulo = i => { const n = COT.tiene(i); return n ? `En su lista (${n})` : 'Agregar a la lista'; };
const tarjeta = p => { const m = mod(p); return `<article class="pc"><div class="pf">${foto(m)}${m.r ? `<i class="rf">${/^il-/.test(m.g) ? 'Ilustración' : 'Foto de referencia'}</i>` : ''}</div><span class="br">${m.b ? MARCAS[m.b] : ''}</span><h3><a href="productos.html?p=${p.i}">${p.t ? `${esc(p.t)} <small>${esc(m.n)}</small>` : esc(m.n)}</a></h3><span class="mt">${esc(corto(p))}</span><button type="button" class="add${COT.tiene(p.i) ? ' si' : ''}" data-add="${p.i}" aria-label="${esc(rotulo(p.i) + ': ' + nombre(m) + ' ' + (p.t || ''))}">${rotulo(p.i)}</button></article>`; };
const boton = (t, msg, cls = 'red') => `<a class="btn ${cls}" target="_blank" rel="noopener" href="${esc(AD.wa(msg))}">${WA}${t}</a>`;
const COSTADO = `<svg viewBox="0 0 300 150" role="img" aria-label="La medida está impresa en el costado de la llanta, por ejemplo 205/55R16"><defs><path id="arco" d="M36 150a114 114 0 0 1 228 0"/></defs><path d="M4 150a146 146 0 0 1 292 0z" fill="#191414"/><path d="M76 150a74 74 0 0 1 148 0z" fill="#fff"/><path d="M88 150a62 62 0 0 1 124 0z" fill="none" stroke="#8a7f7f" stroke-width="5"/><text fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="31"><textPath href="#arco" startOffset="50%" text-anchor="middle">205/55R16</textPath></text></svg>`;

function medida(t, quien, auto) {
  const l = llantas(t), pais = C[AD.cty];
  return `<div class="vmed"><header><h4>${esc(t)}</h4>${quien ? `<p>${esc(quien)}</p>` : ''}</header>` + (l.length
    ? `<div class="pgr">${l.slice(0, 4).map(tarjeta).join('')}</div><div class="acts"><a class="btn ghost" href="productos.html?cat=llantas&q=${encodeURIComponent(t)}">${l.length > 4 ? `Ver las ${l.length} llantas` : 'Ver detalles'} y medidas alternativas</a></div>`
    : `<p>No tenemos esta medida publicada en ${pais}. Un asesor le puede ofrecer una alternativa.</p><div class="acts">${boton('Consultar esta medida', `Hola AD NAT, busco llantas ${t} para mi ${auto} (${pais}).`)}</div>`) + '</div>';
}
const BORNES = `<svg viewBox="0 0 300 150" role="img" aria-label="Batería con los bornes hacia usted: aquí el positivo está a la derecha"><path d="M20 44h260v100H20z" fill="#191414"/><path d="M20 44h260v20H20z" fill="#3a3232"/><path d="M52 22h38v22H52z" fill="#8a7f7f"/><path d="M210 22h38v22h-38z" fill="#CF2028"/><g fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" text-anchor="middle"><text x="71" y="112" font-size="48">−</text><text x="229" y="112" font-size="48">+</text></g></svg>`;
const grilla = l => `<div class="pgr">${l.slice(0, 8).map(tarjeta).join('')}</div>`;
/* Alternativas: mismo borne y misma base, o un grupo que la propia fuente acepta. Con arranque y parada solo valen las AGM del mismo grupo. */
function bateria(b, auto) {
  const pais = C[AD.cty], lado = b.g.endsWith('I') ? 'izquierda' : 'derecha', caja = b.g.replace(/I$/, ''), par = PAR[caja] && PAR[caja] + (b.g.endsWith('I') ? 'I' : '');
  const todas = baterias(b.g).filter(p => !b.s || agm(p)), ok = todas.filter(p => !b.c || !cca(p) || cca(p) >= b.c), menos = todas.filter(p => !ok.includes(p));
  const min = b.c || 0, sirve = g => baterias(g).filter(p => cca(p) >= min);
  const otras = b.s ? [] : [...(b.t || []).map(g => [g, 'También la acepta la guía de aplicación. Mide ' + MM[g.replace(/I$/, '')] + ' mm: revise que quepa y quede bien sujeta.']), ...(par && !(b.t || []).includes(par) ? [[par, `Misma base y mismo lado del positivo, pero ${+MM[par.replace(/I$/, '')].slice(-3) > +MM[caja].slice(-3) ? '15 mm más alta: revise que cierre la tapa' : '15 mm más baja: revise que quede bien sujeta'}.`]] : [])].map(([g, t]) => [g, t, sirve(g)]).filter(x => x[2].length);
  const datos = [`${MM[caja]} mm`, `positivo a la ${lado}`, b.s && 'AGM o EFB', b.c && `referencia ${b.c} CCA`].filter(Boolean).join(' · ');
  return `<div class="vmed"><header><h4>Grupo ${NOMBRE[b.g]}</h4>${b.q ? `<p>${esc(b.q)}</p>` : ''}</header><p class="vdat">${datos}</p>`
    + (b.s ? `<p class="vin">La guía pide una batería para arranque y parada (Start-Stop). Solo mostramos AGM, que es igual o mejor. No la cambie por una corriente.</p>` : '')
    + (ok.length ? grilla(ok) : `<p>No tenemos publicada en ${pais} una batería que cumpla ${b.c && menos.length ? 'esa referencia' : 'con esto'}. Un asesor le dice qué opciones hay.</p>`)
    + (menos.length ? `<h5>Mismo tamaño, con menos arranque</h5><p class="vin">Quedan por debajo de los ${b.c} CCA de referencia. Confirme con un asesor antes de elegirlas.</p>${grilla(menos)}` : '')
    + otras.map(([g, t, l]) => `<h5>Alternativa: grupo ${NOMBRE[g]}</h5><p class="vin">${t}</p>${grilla(l)}`).join('')
    + `<div class="acts">${boton('Consultar esta batería', `Hola AD NAT, busco batería grupo ${NOMBRE[b.g]} para mi ${auto}${b.q ? ` (${b.q})` : ''}, en ${pais}. ¿Me la confirman?`, ok.length ? 'ghost' : 'red')}</div></div>`;
}
const leeBat = () => `<div class="vlee">${BORNES}<div><h3>Antes de comprar, revise su batería</h3><p>Póngase del lado de los bornes y compare el largo, el ancho, el alto y el lado del positivo. Elija un arranque (CCA) igual o mayor que el de la suya. Si el motor se apaga solo en los semáforos, necesita AGM o EFB.</p></div></div>`;
function resBaterias(auto, otro) {
  const pais = C[AD.cty], v = BATERIAS.find(v => v.m === st.m && v.n === st.n && v.a[0] <= +st.a && +st.a <= v.a[1]);
  if (!v) return leeBat() + `<div class="vnone"><h3>Todavía no tenemos la batería de este vehículo</h3><p>No encontramos una fuente segura para ${esc(auto)}, y preferimos no adivinar. Envíenos una foto de su batería y un asesor le dice cuál le sirve en ${pais}.</p><div class="acts">${boton('Consultar por WhatsApp', `Hola AD NAT, necesito batería para mi ${auto} (${pais}). Le envío la foto de la que tiene.`)}</div></div>`;
  return `<h2 class="vh2">Batería para ${esc(auto)}</h2><p class="vin">${v.b.length > 1 ? 'Cambia según el motor o la versión. Compare con la que tiene puesta.' : 'Esta es la batería que indica la guía.'} Vea lo que vendemos en ${pais}.</p>` + leeBat() + (v.x ? `<p class="vavi"><b>Importante.</b> ${esc(v.x)}</p>` : '')
    + v.b.map(b => bateria(b, auto)).join('') + `<p class="vfte">Fuente: ${esc(v.f)}. Las versiones de Costa Rica pueden variar: confirme siempre con un asesor.</p>` + otro;
}
function resultado() {
  const pais = C[AD.cty], auto = [st.m, st.n, st.a].filter(Boolean).join(' '), vs = st.a ? deModelo().filter(v => v.a[0] <= +st.a && +st.a <= v.a[1]) : [];
  $('vP').textContent = pais;
  document.title = (vs.length ? `${esBat() ? 'Batería' : 'Llantas'} para ${auto}` : 'Llantas y batería para su vehículo') + ' · AD NAT';
  document.querySelectorAll('[data-ver]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ver === st.ver));
  /* sin baterías publicadas en ese país, el botón abre todos los productos */
  const cat = esBat() ? 'baterias' : 'llantas', hay = delPais().some(p => mod(p).c === cat);
  const otro = `<div class="vnone"><h3>¿No encuentra su vehículo?</h3><p>Búsquelo directamente en nuestros productos: por ${esBat() ? 'grupo, marca o tipo' : 'medida, marca o tipo'}.</p><div class="acts"><a class="btn red" href="productos.html${hay ? '?cat=' + cat : ''}">Buscar en productos</a></div></div>`;
  const lee = n => `<div class="vlee">${COSTADO}<div><h3>Antes de comprar, revise su llanta</h3><p>${n > 1 ? 'Este vehículo salió con varias medidas según la versión. ' : ''}La medida está impresa en el costado, como 205/55R16. Si la suya es distinta, puede que otro dueño haya cambiado los rines o que su versión sea de otro mercado.</p></div></div>`;
  if (!vs.length) { $('vR').innerHTML = (esBat() ? leeBat() : lee(1)) + otro; return; }
  if (esBat()) { $('vR').innerHTML = resBaterias(auto, otro); return; }
  /* las versiones de Costa Rica van primero en los datos; de los otros mercados solo se muestran las medidas que falten */
  const vistas = new Set(), ver = vs.map(v => v.o === 'ad' ? {f: 'Registro de AD NAT de vehículos vendidos en Costa Rica', x: v.r ? 'Es la medida que tenemos registrada en años cercanos, antes y después de este. Otras versiones pueden llevar otra.' : '', ...v} : v).map(v => { const l = v.l.filter(x => !vistas.has(x[0])); l.forEach(x => vistas.add(x[0])); return {...v, l}; }).filter(v => v.l.length);
  const ejes = vs.some(v => v.l.some(x => /adelante|atrás/i.test(x[1])));
  const n = uniq(vs.flatMap(v => v.l.map(x => x[0]))).length;
  $('vR').innerHTML = `<h2 class="vh2">${esc(auto)}</h2><p class="vin">${n === 1 ? 'Medida original de fábrica' : `${n} medidas originales de fábrica, según la versión${ejes ? ' o si van adelante o atrás' : ''}`}, con lo que vendemos en ${pais}.</p>` + lee(n)
    + ver.map(v => `<section><h3 class="ver">${VERSION[v.o]}</h3>${v.x ? `<p class="vin">${esc(v.x)}</p>` : ''}${v.l.map(([t, q]) => medida(t, q, auto)).join('')}<p class="vfte">Fuente: ${esc(v.f)}.</p></section>`).join('')
    + `<div class="vnone"><h3>Confirme con un asesor</h3><p>Envíenos su vehículo y una foto del costado de la llanta, y le confirmamos la medida antes de comprar.</p><div class="acts">${boton('Confirmar por WhatsApp', `Hola AD NAT, busco llantas para mi ${auto} (${pais}). Medida original: ${uniq(vs.flatMap(v => v.l.map(x => x[0]))).join(' o ')}. ¿Me la confirman?`)}</div></div>`;
}
document.querySelectorAll('[data-ver]').forEach(b => b.addEventListener('click', () => elegir({ver: b.dataset.ver})));
const pintar = () => { selectores(); resultado(); };
const leer = () => { const u = new URLSearchParams(location.search); for (const k in st) st[k] = u.get(k) || ''; };
function elegir(o) {
  Object.assign(st, o); selectores();
  const u = new URLSearchParams(); for (const k in st) if (st[k]) u.set(k, st[k]);
  history.replaceState(null, '', 'vehiculos.html' + (u.size ? '?' + u : '')); resultado();
}
$('vF').addEventListener('submit', e => e.preventDefault());
$('vM').addEventListener('change', e => elegir({m: e.target.value, n: '', a: ''}));
$('vN').addEventListener('change', e => elegir({n: e.target.value, a: ''}));
$('vA').addEventListener('change', e => elegir({a: e.target.value}));
$('vR').addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; if (COT.tiene(b.dataset.add)) COT.abrir(); else COT.agregar(paraLista(TODOS.find(p => p.i === b.dataset.add))); });
document.addEventListener('cotizacion', () => $('vR').querySelectorAll('[data-add]').forEach(b => { b.textContent = rotulo(b.dataset.add); b.classList.toggle('si', !!COT.tiene(b.dataset.add)); b.setAttribute('aria-label', b.textContent + b.getAttribute('aria-label').replace(/^[^:]*/, '')); }));
document.addEventListener('pais', resultado);
addEventListener('popstate', () => { leer(); pintar(); });
leer(); pintar();
}
