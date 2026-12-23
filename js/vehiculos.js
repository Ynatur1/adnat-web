/* AD NAT · llantas y batería por vehículo. Las medidas están en js/vehiculos-data.js y los productos en js/productos-data.js */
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
/* grupos BCI con el borne positivo a la derecha: solo entran las baterías con esa polaridad */
const GRUPO = {'35': /^35\b/, '24F': /^24F|N50ZL/, '47': /^47\b/};
const baterias = g => delPais().filter(p => mod(p).c === 'baterias' && GRUPO[g].test(dato(p, 'Grupo')) && dato(p, 'Polaridad') === '−/+').sort((a, b) => !!mod(b).g - !!mod(a).g);

const st = {m: '', n: '', a: ''};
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
function bateria(v) {
  if (!v.b) return '';
  const pais = C[AD.cty];
  return v.b.map(([g, quien]) => { const l = baterias(g); return `<div class="vmed"><header><h4>Batería grupo ${g}</h4>${quien ? `<p>${esc(quien)}</p>` : ''}</header>${l.length ? `<div class="pgr">${l.slice(0, 4).map(tarjeta).join('')}</div>` : `<p>No tenemos este grupo publicado en ${pais}.</p>`}</div>`; }).join('');
}
function resultado() {
  const pais = C[AD.cty], auto = [st.m, st.n, st.a].filter(Boolean).join(' '), vs = st.a ? deModelo().filter(v => v.a[0] <= +st.a && +st.a <= v.a[1]) : [];
  $('vP').textContent = pais;
  document.title = (vs.length ? `Llantas para ${auto}` : 'Llantas para su vehículo') + ' · AD NAT';
  const otro = `<div class="vnone"><h3>¿No encuentra su vehículo?</h3><p>Solo publicamos medidas confirmadas en documentos del fabricante o en vehículos vendidos en Costa Rica, y la lista sigue creciendo. Escríbanos la marca, el modelo y el año, y un asesor le ayuda.</p><div class="acts">${boton('Preguntar por mi vehículo', `Hola AD NAT, necesito llantas o batería para mi vehículo (${pais}). Marca, modelo y año: `)}</div></div>`;
  const lee = n => `<div class="vlee">${COSTADO}<div><h3>Antes de comprar, revise su llanta</h3><p>${n > 1 ? 'Este vehículo salió con varias medidas según la versión. ' : ''}La medida está impresa en el costado, como 205/55R16. Si la suya es distinta, puede que otro dueño haya cambiado los rines o que su versión sea de otro mercado.</p></div></div>`;
  if (!vs.length) { $('vR').innerHTML = lee(1) + otro; return; }
  /* las versiones de Costa Rica van primero en los datos; de los otros mercados solo se muestran las medidas que falten */
  const vistas = new Set(), ver = vs.map(v => v.o === 'ad' ? {f: 'Registro de AD NAT de vehículos vendidos en Costa Rica', x: v.r ? 'Es la medida que tenemos registrada en años cercanos, antes y después de este. Otras versiones pueden llevar otra.' : '', ...v} : v).map(v => { const l = v.l.filter(x => !vistas.has(x[0])); l.forEach(x => vistas.add(x[0])); return {...v, l}; }).filter(v => v.l.length || v.b);
  const ejes = vs.some(v => v.l.some(x => /adelante|atrás/i.test(x[1])));
  const n = uniq(vs.flatMap(v => v.l.map(x => x[0]))).length;
  $('vR').innerHTML = `<h2 class="vh2">${esc(auto)}</h2><p class="vin">${n === 1 ? 'Medida original de fábrica' : `${n} medidas originales de fábrica, según la versión${ejes ? ' o si van adelante o atrás' : ''}`}, con lo que vendemos en ${pais}.</p>` + lee(n)
    + ver.map(v => `<section><h3 class="ver">${VERSION[v.o]}</h3>${v.x ? `<p class="vin">${esc(v.x)}</p>` : ''}${v.l.map(([t, q]) => medida(t, q, auto)).join('')}${bateria(v)}<p class="vfte">Fuente: ${esc(v.f)}.</p></section>`).join('')
    + `<div class="vnone"><h3>Confirme con un asesor</h3><p>Envíenos su vehículo y una foto del costado de la llanta, y le confirmamos la medida antes de comprar.</p><div class="acts">${boton('Confirmar por WhatsApp', `Hola AD NAT, busco llantas para mi ${auto} (${pais}). Medida original: ${uniq(vs.flatMap(v => v.l.map(x => x[0]))).join(' o ')}. ¿Me la confirman?`)}</div></div>`;
}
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
