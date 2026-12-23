/* AD NAT · productos: buscador, filtros y ficha técnica. Los datos están en js/productos-data.js */
{
const {$, esc, C, WA} = AD;
const {k: DATO, m: MODELOS, p: TODOS} = PRODUCTOS;
const svg = d => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const CATS = {
  llantas: {n: 'Llantas', s: 'llanta', i: svg('<circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3"/><path d="M24 14v7M24 27v7M14 24h7M27 24h7M24 5v4M24 39v4M5 24h4M39 24h4M10.6 10.6l2.8 2.8M34.6 34.6l2.8 2.8M37.4 10.6l-2.8 2.8M13.4 34.6l-2.8 2.8"/>')},
  lubricantes: {n: 'Lubricantes', s: 'lubricante aceite', i: svg('<path d="M18 5h9v6l8 7v22a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V17l6-6z"/><path d="M27 11h4l4 4v3M17 24h13v12H17z"/>')},
  baterias: {n: 'Baterías', s: 'bateria', i: svg('<path d="M5 15h38v24H5zM10 15v-5h7v5M31 15v-5h7v5M11 25h8M30 25h8M34 21v8"/>')},
  filtros: {n: 'Filtros', s: 'filtro', i: svg('<path d="M12 12h24v26a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4zM10 6h28v6H10zM18 18v18M24 18v18M30 18v18"/>')},
  neumaticos: {n: 'Neumáticos y protectores', s: 'neumatico camara protector flap', i: svg('<circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="11"/><path d="M24 13v6M22 19h4M8.5 16a17 17 0 0 1 6-6"/>')},
  motopartes: {n: 'Partes de moto', s: 'moto repuesto', i: svg('<rect x="4" y="16" width="19" height="16" rx="8"/><rect x="25" y="16" width="19" height="16" rx="8"/><circle cx="12" cy="24" r="2.5"/><circle cx="36" cy="24" r="2.5"/><path d="M19 24h10"/>')},
  escobillas: {n: 'Escobillas', s: 'escobilla limpiaparabrisas wiper', i: svg('<path d="M6 34a26 26 0 0 1 36-14M10 40 36 10M31 9l8 4M24 24v14"/>')},
  mangueras: {n: 'Mangueras y acoples', s: 'manguera acople conector fitting', i: svg('<path d="M8 6v14a9 9 0 0 0 18 0v-2a7 7 0 0 1 14 0v24M4 6h8M4 12h8M36 36h8M36 42h8"/>')},
  fajas: {n: 'Fajas', s: 'faja correa banda', i: svg('<circle cx="14" cy="30" r="5"/><circle cx="35" cy="17" r="4"/><path d="M8.5 20.5 31 7.7a10.5 10.5 0 0 1 9 18.6L20 40a11 11 0 0 1-11.5-19.5z"/>')},
  repuestos: {n: 'Repuestos', s: 'repuesto', i: svg('<path d="M24 4l17 10v20L24 44 7 34V14z"/><circle cx="24" cy="24" r="8"/>')},
  movilidad: {n: 'Movilidad eléctrica', s: 'bicicleta scooter electrico', i: svg('<path d="M27 4 11 27h12l-3 17 17-24H25z"/>')},
  taller: {n: 'Equipo de taller', s: 'taller herramienta', i: svg('<path d="M29 8a10 10 0 0 0-9 14L6 36a4.5 4.5 0 0 0 6 6l14-14a10 10 0 0 0 13-13l-6 6-6-2-2-6z"/>')}
};
const USOS = {
  auto: 'Automóvil', suv: 'SUV y pickup', carga: 'Carga ligera y van', camion: 'Camión y bus', moto: 'Motocicleta', atv: 'ATV y UTV', agro: 'Agrícola',
  otr: 'Industrial y construcción', kart: 'Karting', bici: 'Bicicleta', trans: 'Transmisión y dirección', hidra: 'Hidráulicos y engranajes',
  refri: 'Refrigerantes', frenos: 'Frenos', grasa: 'Grasas', aditivo: 'Aditivos y cuidado',
  edel: 'Delanteras', etras: 'Traseras', ecam: 'Camión y bus', eadap: 'Adaptadores',
  mhid: 'Mangueras hidráulicas', mind: 'Mangueras industriales', mneu: 'Mangueras neumáticas', ahid: 'Acoples hidráulicos', adap: 'Adaptadores hidráulicos', bronce: 'Adaptadores de bronce', rapido: 'Acoples rápidos', aind: 'Acoples industriales', gaza: 'Gazas y férulas',
  fauto: 'Automotrices', find: 'Industriales', bombillo: 'Bombillos y eléctrico', rueda: 'Tuercas y aros', alin: 'Alineación y dirección', motor: 'Motor',
  equipo: 'Equipos', lubeq: 'Lubricación', herr: 'Herramientas', aire: 'Aire y medidores', valv: 'Válvulas y TPMS', parche: 'Parches y reparación', raspa: 'Raspas y piedras', pesa: 'Pesas de balanceo', acc: 'Accesorios'
};
const PAIS = {cr: 'c', ni: 'n', gt: 'g', pa: 'p'};
/* selector propio de cada categoría: dato de la ficha con el que se filtra */
const EXTRA = {llantas: ['Rin', 'Todos los rines'], lubricantes: ['Viscosidad', 'Todas las viscosidades'], baterias: ['Grupo', 'Todos los grupos'], filtros: ['Tipo', 'Todos los tipos'], escobillas: ['Largo', 'Todos los largos'], mangueras: ['Norma', 'Todas las normas'], fajas: ['Canales', 'Todos los canales']};
const PASO = 48;

/* ---------- buscador ---------- */
const plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/×/g, 'X').replace(/[–−]/g, '-').replace(/,/g, '.');
/* 205/55R16, 205 55 16 y 31x10.50R15 quedan como "205 55 16" y "31 10.5 15" */
const nums = s => s.replace(/(\d)\s*(?:\/|X|-|Z?R(?:F)?-?|B-?)\s*(?=\d)/g, '$1 ').replace(/(\d+\.\d*?)0+(?!\d)/g, '$1').replace(/\.(?!\d)/g, ' ');
const visc = s => s.replace(/\b(\d{1,2})W[\s/-]?(\d{2})\b/g, '$1W$2');
const stem = w => w.length > 4 && /[A-Z]S$/.test(w) ? w.replace(/([BCDFGJLNRZ])ES$|S$/, '$1') : w;
const toks = s => (nums(visc(s)).match(/[A-Z0-9.]+/g) || []);
const STOP = new Set('DE LA EL LOS LAS UN UNA Y O EN CON PARA POR DEL AL A'.split(' '));
const nombre = m => (m.b && !m.n.toUpperCase().includes(MARCAS[m.b].toUpperCase()) ? MARCAS[m.b] + ' ' : '') + m.n;
for (const p of TODOS) {
  p.m = MODELOS[p.m]; p.f = Object.fromEntries(p.e.map(([k, v]) => [DATO[k], v]));
  const t = plain([p.t || '', nombre(p.m), CATS[p.m.c].s, USOS[p.m.u] || '', /trasero/.test(p.m.n) ? 'corona' : '', p.m.u === 'refri' ? 'coolant anticongelante' : '', ...p.e.map(e => e[1]).filter(v => !/neumático|LT/.test(v))].join(' '));
  p.w = toks(t).map(stem); p.j = plain(nombre(p.m) + ' ' + (p.t || '')).replace(/[^A-Z0-9]/g, '');
  p.s = ' ' + toks(plain((p.t || '') + ' ' + p.m.n + ' ' + (p.f.Medida || ''))).join(' ') + ' ';
}
const porId = Object.fromEntries(TODOS.map(p => [p.i, p]));
/* separa las medidas, que se buscan completas y en orden, de las demás palabras; 91V o 121/118S junto a una medida es el índice de carga y velocidad */
function separar(q) {
  let s = plain(q), ind = null; const med = [];
  s = s.replace(/(^|[^\d.A-Z])(\d+(?:\.\d+)?(?:\s*(?:\/|X|-|Z?R|B)\s*-?\s*\d+(?:\.\d+)?)+|\d{3} \d{2} \d{2}(?:\.5)?)(?![\dA-Z])/g, (m, a, x) => { med.push(' ' + nums(x).trim().replace(/\s+/g, ' ')); return a; });
  s = s.replace(/(^|\s)(\d{3})(\d{2})(\d{2})(?=\s|$)/g, (_, a, x, y, z) => { med.push(` ${x} ${y} ${z}`); return a; });
  if (med.length) s = s.replace(/(^|\s)(\d{2,3})(?:\/\d{2,3})?([LMNPQRSTHVWY])(?=\s|$)/, (_, a, c, v) => { ind = {c: +c, v: KMH[v]}; return a; });
  return {med, ws: toks(s).filter(w => !STOP.has(w)).map(stem), ind};
}
function buscar(q, list) {
  const {med, ws, ind} = separar(q);
  if (!med.length && !ws.length) return list;
  let r = list.filter(p => med.every(m => p.s.includes(m + ' ') || p.s.includes(m + '.')) && ws.every(w => p.w.some(x => /^[\d.]+$/.test(w) && w.length < 3 ? x === w : x.startsWith(w))) && (!ind || !p.a || p.a.c >= ind.c && p.a.v >= ind.v));
  if (!r.length) { const j = plain(q).replace(/[^A-Z0-9]/g, ''); if (j.length > 2) r = list.filter(p => p.j.includes(j)); }
  return r;
}

/* ---------- medidas alternativas (solo auto, SUV, pickup y carga ligera) ----------
   Mismo rin, diámetro total con 2 % de diferencia como máximo, ancho con 8 % como máximo, y carga y velocidad
   iguales o mayores que las de la medida buscada. Las de carga reforzada (LT o C) solo se comparan entre ellas.
   p.a: {k medida, w ancho, d diámetro en mm, r rin, c índice de carga, v km/h, l reforzada} */
const KMH = {L: 120, M: 130, N: 140, P: 150, Q: 160, R: 170, S: 180, T: 190, H: 210, V: 240, W: 270, Y: 300};
const clave = t => nums(plain(t)).trim().replace(/\s+/g, ' ');
const porMedida = new Map();
for (const p of TODOS) {
  if (p.m.c !== 'llantas' || !['auto', 'suv', 'carga'].includes(p.m.u)) continue;
  const c = p.f['Índice de carga'] || '', v = /(\d+) km/.exec(p.f['Código de velocidad'] || ''); let x;
  if (!c || !v) continue;
  const a = {k: clave(p.t), c: parseInt(c), v: +v[1], l: /^\d+\//.test(c) || /LT/.test(p.f.Tipo || '') || p.f['Capas (PR)'] >= 8};
  if ((x = /^(\d{3})\/(\d{2})Z?R(\d{2})$/.exec(p.t))) Object.assign(a, {w: +x[1], r: +x[3], d: x[3] * 25.4 + x[1] * x[2] / 50});
  else if ((x = /^(\d{3})R(\d{2})$/.exec(p.t))) Object.assign(a, {w: +x[1], r: +x[2], d: x[2] * 25.4 + x[1] * 1.6}); /* 195R14: perfil 80 */
  else if ((x = /^(\d{2}) x (\d+\.\d+)R(\d{2})$/.exec(p.t))) Object.assign(a, {w: x[2] * 25.4, r: +x[3], d: x[1] * 25.4, l: true}); /* 31 x 10.50R15 */
  else continue;
  p.a = a; porMedida.set(a.k, [...(porMedida.get(a.k) || []), p]);
}
/* sin la marca LT, una llanta con mucha más carga que la normal de su medida también es reforzada */
for (const g of porMedida.values()) { const min = Math.min(...g.map(p => p.a.c)); for (const p of g) if (p.a.c >= min + 7) p.a.l = true; }
function alternativas(q, list) {
  const {med, ws, ind} = separar(q); if (med.length !== 1) return [];
  const k = med[0].trim(), g = porMedida.get(k); if (!g) return [];
  const {w, d, r} = g[0].a, usos = new Set(g.map(p => p.m.u)), pide = new Map();
  for (const l of [false, true]) {
    const h = g.filter(p => p.a.l === l && (!ind || p.a.c >= ind.c && p.a.v >= ind.v));
    if (h.length) pide.set(l, ind || {c: Math.min(...h.map(p => p.a.c)), v: Math.min(...h.map(p => p.a.v))});
  }
  const dif = p => Math.abs(p.a.d - d);
  return list.filter(p => p.a && p.a.k !== k && p.a.r === r && usos.has(p.m.u) && pide.has(p.a.l) && p.a.c >= pide.get(p.a.l).c && p.a.v >= pide.get(p.a.l).v
    && dif(p) <= d * .02 && Math.abs(p.a.w - w) <= w * .08 && !/run ?flat/i.test(p.m.n) && ws.every(x => p.w.some(y => y.startsWith(x))))
    .map(p => ({p, d: Math.round(p.a.d - d)})).sort((x, y) => dif(x.p) - dif(y.p) || Math.abs(x.p.a.w - w) - Math.abs(y.p.a.w - w) || x.p.a.w - y.p.a.w);
}

/* ---------- estado: vive en la dirección, para poder compartirla ---------- */
const st = {q: '', cat: '', uso: '', marca: '', x: '', p: ''}; let ver = PASO;
const leer = () => {
  const u = new URLSearchParams(location.search);
  for (const k in st) st[k] = u.get(k) || '';
  if (!CATS[st.cat]) st.cat = st.x = ''; if (!USOS[st.uso]) st.uso = ''; if (!MARCAS[st.marca]) st.marca = '';
};
const dir = o => { const u = new URLSearchParams(); for (const [k, v] of Object.entries(o)) if (v) u.set(k, v); const s = u.toString(); return 'productos.html' + (s ? '?' + s : ''); };
const delPais = () => TODOS.filter(p => p.p.includes(PAIS[AD.cty]));
const pasa = (p, no) => (no === 'cat' || !st.cat || p.m.c === st.cat) && (no === 'uso' || !st.uso || p.m.u === st.uso) && (no === 'marca' || !st.marca || p.m.b === st.marca) && (no === 'x' || !st.x || p.f[EXTRA[st.cat]?.[0]] === st.x);

const foto = m => m.g ? `<img src="img/p/${m.g}.webp" alt="${esc(nombre(m))}" loading="lazy">` : `<span class="sin">${CATS[m.c].i}${m.b && CON_LOGO.includes(m.b) ? AD.logo(m.b) : m.b ? `<b>${MARCAS[m.b]}</b>` : ''}</span>`;
const CLAVE = {llantas: ['Índice de carga', 'Capas (PR)', 'Posición', 'Posición y uso', 'Terreno', 'Compuesto', 'Costado'], lubricantes: ['Base', 'API', 'Tipo'], baterias: ['Arranque en frío', 'Capacidad', 'Polaridad'], neumaticos: ['Válvula'], motopartes: ['Huecos', 'Sello'], filtros: ['Aplicación', 'Otras referencias', 'Formato'], escobillas: ['Referencia', 'Posición'], mangueras: ['Tipo de manguera', 'Presión máxima', 'Conexión', 'Norma'], fajas: ['Largo aproximado', 'Largo interior nominal', 'Canales']};
const corto = p => (CLAVE[p.m.c] || []).filter(k => p.f[k]).slice(0, 2).map(k => k === 'Capas (PR)' ? p.f[k] + ' capas' : k === 'Índice de carga' ? 'Carga ' + p.f[k].split(' (')[0] + (p.f['Código de velocidad'] || '').charAt(0) : k === 'API' ? 'API ' + p.f[k] : k === 'Huecos' ? p.f[k] + ' huecos' : k === 'Válvula' ? 'Válvula ' + p.f[k] : k === 'Tipo de manguera' ? 'Para manguera ' + p.f[k] : k === 'Canales' ? p.f[k] + ' canales' : /^Largo/.test(k) ? 'Largo ' + p.f[k].split(' (')[0] : p.f[k]).join(' · ');
/* lista de cotización (js/cotizacion.js): lo que se guarda de cada producto. Si otro tiene la misma medida y los mismos datos cortos, se agrega el dato que lo distingue */
const gemelos = new Map(); for (const p of TODOS) { const k = nombre(p.m) + '|' + p.t; gemelos.set(k, [...(gemelos.get(k) || []), p]); }
const paraLista = p => {
  const d = corto(p), g = gemelos.get(nombre(p.m) + '|' + p.t).filter(x => x !== p && corto(x) === d);
  const otro = g.length ? p.e.filter(([k, v]) => !d.includes(v) && g.some(x => x.f[DATO[k]] !== v)).map(e => e[1])[0] : '';
  return {i: p.i, n: nombre(p.m), t: p.t || '', d: [d, otro].filter(Boolean).join(' · '), g: p.m.g || '', p: p.p, v: p.v || []};
};
const rotulo = i => { const n = COT.tiene(i); return n ? `En su lista (${n})` : 'Agregar a la lista'; };
const agrega = p => p.p.includes(PAIS[AD.cty]) ? `<button type="button" class="add${COT.tiene(p.i) ? ' si' : ''}" data-add="${p.i}" aria-label="${esc(rotulo(p.i) + ': ' + nombre(p.m) + (p.t ? ' ' + p.t : ''))}">${rotulo(p.i)}</button>` : '';
// la referencia de un filtro (ML-3614) no se parte en dos renglones
const entera = t => esc(t).replace(/\bM[A-Z]-[\dA-Z]+/g, '<span class="nb">$&</span>');
const tarjeta = (p, nota) => `<article class="pc"><div class="pf">${foto(p.m)}${p.m.r ? `<i class="rf">${/^il-/.test(p.m.g) ? 'Ilustración' : 'Foto de referencia'}</i>` : ''}</div><span class="br">${p.m.b ? MARCAS[p.m.b] : CATS[p.m.c].n}</span><h3><a href="${esc(dir({p: p.i}))}" data-p="${p.i}">${p.t ? `${esc(p.t)} <small>${esc(p.m.n)}</small>` : entera(p.m.n)}</a></h3><span class="mt">${esc(corto(p))}</span>${nota ? `<span class="mt">${nota}</span>` : ''}${agrega(p)}</article>`;
const orden = a => [...a].sort((x, y) => parseFloat(x) - parseFloat(y) || String(x).localeCompare(y, 'es', {numeric: true}));

/* sin búsqueda ni filtros, primero una medida de cada modelo con foto, para que no salga la misma foto repetida */
const variados = a => { const n = new Map(), v = a.map(p => { const i = n.get(p.m) || 0; n.set(p.m, i + 1); return [i + (p.m.g ? 0 : 4), p]; }); const c = Object.keys(CATS); return v.sort((x, y) => c.indexOf(x[1].m.c) - c.indexOf(y[1].m.c) || x[0] - y[0]).map(x => x[1]); };
let hallados = [];
function filtros(base) {
  const cats = Object.keys(CATS).filter(c => base.some(p => p.m.c === c));
  $('fCat').hidden = cats.length < 2 && !st.cat;
  $('fCat').innerHTML = cats.map(c => `<button type="button" data-k="${c}" aria-pressed="${c === st.cat}">${CATS[c].i}<span>${CATS[c].n}</span></button>`).join('');
  const act = $('fCat').querySelector('[aria-pressed=true]'); if (act) $('fCat').scrollLeft = act.offsetLeft - $('fCat').offsetLeft - 16;
  const us = st.cat ? Object.keys(USOS).filter(u => base.some(p => p.m.u === u && pasa(p, 'uso'))) : [];
  $('fUse').innerHTML = us.length > 1 || st.uso ? us.map(u => `<button type="button" data-k="${u}" aria-pressed="${u === st.uso}">${USOS[u]}</button>`).join('') : '';
  const op = (v, sel) => v.map(([k, n]) => `<option value="${esc(k)}"${k === sel ? ' selected' : ''}>${esc(n)}</option>`).join('');
  const bs = [...new Set(base.filter(p => pasa(p, 'marca') && p.m.b).map(p => p.m.b))].sort((a, b) => MARCAS[a].localeCompare(MARCAS[b]));
  let h = bs.length > 1 || st.marca ? `<label class="sel"><select data-s="marca" aria-label="Marca"><option value="">Todas las marcas</option>${op(bs.map(b => [b, MARCAS[b]]), st.marca)}</select></label>` : '';
  if (EXTRA[st.cat]) { const [k, t] = EXTRA[st.cat], v = orden(new Set(base.filter(p => pasa(p, 'x') && p.f[k]).map(p => p.f[k]))); if (v.length > 1 || st.x) h += `<label class="sel"><select data-s="x" aria-label="${k}"><option value="">${t}</option>${op(v.map(x => [x, k === 'Rin' ? 'Rin ' + x.replace(' pulgadas', '') : x]), st.x)}</select></label>`; }
  $('fSel').innerHTML = h;
}
const EJEMPLOS = {cr: ['265/70R16', 'Grandtrek AT5', '20W-50', 'Filtro Hilux', 'Escobilla 20', 'K060880'], gt: ['265/70R16', 'RXQuest', '15W-40', 'ATF'], ni: ['265/70R16', 'Grandtrek AT5', '20W-50', 'Batería 31', '18.4-34'], pa: ['110/70-17', 'Geomax', 'ATF', 'Batería 27']};
function lista() {
  const n = C[AD.cty];
  $('cP').textContent = `Lo que vendemos en ${n}, cada producto con su ficha técnica. Agregue varios a su lista y cotícelos en un solo WhatsApp.`;
  $('try').innerHTML = EJEMPLOS[AD.cty].map(x => `<button type="button">${x}</button>`).join('');
  const base = st.q.trim() ? buscar(st.q, delPais()) : delPais();
  document.body.classList.toggle('conf', !!(st.q || st.cat || st.marca));
  filtros(base); hallados = base.filter(p => pasa(p));
  if (!st.q && !st.uso && !st.marca && !st.x) hallados = variados(hallados);
  $('count').textContent = (hallados.length === 1 ? '1 producto' : hallados.length + ' productos') + (st.q.trim() ? ` para “${st.q.trim()}”` : '') + ' en ' + n;
  $('clear').hidden = !(st.q || st.cat || st.uso || st.marca || st.x); $('clear').textContent = st.q ? 'Quitar búsqueda y filtros' : 'Quitar filtros';
  $('list').innerHTML = hallados.length ? `<div class="pgr">${hallados.slice(0, ver).map(p => tarjeta(p)).join('')}</div>` : `<div class="none"><h3>No encontramos ese producto en ${n}</h3><p>Pruebe solo con la medida o el modelo, o escríbanos y lo revisamos.</p><div class="acts"><a class="btn red" target="_blank" rel="noopener" href="${esc(AD.wa(`Hola AD NAT, busco ${st.q.trim() || 'un producto'} (${n}).`))}">${WA}Preguntar por WhatsApp</a></div></div>`;
  $('more').hidden = hallados.length <= ver;
  otrasMedidas(n);
  clearTimeout(tb); tb = setTimeout(contarBusqueda, 2000);
}
/* estadísticas: cuenta la búsqueda cuando la persona deja de escribir, abre un producto o sale. Sin resultado = nada en ese país, aun sin filtros */
let tb, contada = '';
function contarBusqueda() {
  clearTimeout(tb);
  const q = st.q.trim(); if (q.length < 2 || q.includes('@')) return;
  const r = buscar(q, delPais()), {med, ws} = separar(q); let texto = plain(q).replace(/\s+/g, ' ').slice(0, 80);
  /* 205/55R16, 205 55 16 y 2055516 se cuentan como la misma medida */
  if (med.length === 1 && !ws.length) { const k = med[0].trim(); texto = r.find(p => p.t && clave(p.t) === k)?.t || k.replace(/^(\d{3}) (\d{2}) (\S+)$/, '$1/$2-$3'); }
  const id = AD.cty + texto; if (id === contada) return; contada = id;
  AD.medir(r.length ? 'Búsqueda' : 'Búsqueda sin resultado', {busqueda: texto});
}
addEventListener('pagehide', contarBusqueda);
/* bloque aparte, debajo de las medidas exactas */
let verAlt = 8;
function otrasMedidas(n) {
  let alt = st.q.trim() ? alternativas(st.q, delPais()).filter(x => pasa(x.p)) : [];
  /* de tres en tres por medida, para que se vean todas las medidas y no solo la primera */
  const van = {}; alt = alt.map(x => [Math.floor((van[x.p.t] = (van[x.p.t] ?? -1) + 1) / 3), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  $('alt').hidden = $('irAlt').hidden = !alt.length; if (!alt.length) { $('alt').innerHTML = ''; return; }
  const ms = Object.keys(van);
  $('irAlt').textContent = ms.length === 1 ? 'Ver 1 medida alternativa' : `Ver ${ms.length} medidas alternativas`;
  $('irAlt').hidden = !hallados.length;
  $('alt').innerHTML = `<h2>Otras medidas que le pueden servir</h2>
    <p>Son distintas de la que buscó, pero tienen el mismo rin y casi el mismo tamaño. Antes de comprar, un asesor debe confirmar que le sirven a su vehículo.</p>
    <div class="chips">${ms.map(t => `<button type="button" data-med="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    <div class="pgr">${alt.slice(0, verAlt).map(({p, d}) => tarjeta(p, d ? `${Math.abs(d)} mm más ${d > 0 ? 'alta' : 'baja'}` : 'Misma altura')).join('')}</div>
    <div class="acts">${alt.length > verAlt ? '<button class="btn ghost" type="button" id="masAlt">Ver más alternativas</button>' : ''}<a class="btn red" target="_blank" rel="noopener" href="${esc(AD.wa(`Hola AD NAT, busco llantas ${st.q.trim()} (${n}). ¿Qué medidas alternativas le sirven a mi vehículo?`))}">${WA}Consultar con un asesor</a></div>`;
}

/* ---------- ficha técnica ---------- */
const DESTACA = {llantas: ['Índice de carga', 'Código de velocidad', 'Capas (PR)', 'Diámetro total aproximado', 'Rin'], lubricantes: ['Viscosidad', 'Grado', 'Tipo', 'API', 'ACEA', 'JASO', 'Base'], baterias: ['Arranque en frío', 'Capacidad', 'Reserva de capacidad', 'Voltaje'], motopartes: ['Dientes', 'Huecos', 'Piñón trasero', 'Piñón delantero', 'Paso', 'Eslabones'], neumaticos: ['Medida', 'Válvula'], filtros: ['Tipo', 'Referencia', 'Aplicación', 'Rosca'], escobillas: ['Largo', 'Posición', 'Referencia'], mangueras: ['Norma', 'Presión máxima', 'Tipo de manguera', 'Forma', 'Material', 'Conexión'], fajas: ['Canales', 'Sección', 'Largo aproximado', 'Largo interior nominal']};
const partir = v => { const i = v.indexOf(' ('); return i > 0 ? [v.slice(0, i), v.slice(i + 2, -1)] : [v, '']; };
function ficha(p) {
  const m = p.m, n = nombre(m), aqui = p.p.includes(PAIS[AD.cty]), pais = C[AD.cty], tit = n + (p.t ? ' ' + p.t : '');
  const tiles = (DESTACA[m.c] || []).filter(k => p.f[k] && !(k === 'Medida' && p.t)).slice(0, 3);
  const filas = p.e.filter(([k]) => !(DATO[k] === 'Medida' && p.t) && DATO[k] !== 'Vehículos');
  const otras = TODOS.filter(x => x.m === m && x !== p && x.p.includes(PAIS[AD.cty]));
  const cerca = otras.length > 60 ? otras.slice(Math.max(0, Math.min(otras.findIndex(x => TODOS.indexOf(x) > TODOS.indexOf(p)) - 20, otras.length - 40)), otras.length).slice(0, 40) : otras;
  const rep = new Set(otras.map(x => x.t).concat(p.t).filter((t, i, a) => a.indexOf(t) !== i));
  const otra = x => { const d = rep.has(x.t) ? x.e.filter(([k, v]) => p.f[DATO[k]] !== v && DATO[k] !== 'Medida').map(e => partir(e[1])[0])[0] : ''; return `<a href="${esc(dir({p: x.i}))}" data-p="${x.i}">${x.t ? esc(x.t) + (d ? ` <small>${esc(d)}</small>` : '') : esc(d || nombre(m))}</a>`; };
  const pres = (p.v || []).filter(v => !aqui || v[1].includes(PAIS[AD.cty])).map(v => v[0]);
  const otroPais = Object.keys(PAIS).find(c => p.p.includes(PAIS[c]));
  $('ficha').innerHTML = `<article class="fx"><div class="in">
  <a class="lnk vol" href="${esc(dir({...st, p: ''}))}" id="volver">Volver a productos</a>
  <div class="hoja">
    <header class="fh"><img src="img/logo-adnat.svg" alt="AD NAT" width="118" height="32"><span>Ficha técnica</span></header>
    <div class="fg">
      <figure class="ff${m.g ? '' : ' vac'}">${foto(m).replace(' loading="lazy"', '')}${m.r ? `<figcaption>${m.r === 1 ? 'Imagen de referencia de la línea.' : esc(m.r)}</figcaption>` : ''}</figure>
      <div class="fi">
        <div class="fb">${m.b && CON_LOGO.includes(m.b) && m.g ? AD.logo(m.b) : `<b>${m.b ? MARCAS[m.b] : CATS[m.c].n}</b>`}<span>${[m.b ? CATS[m.c].n : '', USOS[m.u]].filter(Boolean).join(' · ')}</span></div>
        <h1>${entera(m.n)}</h1>${p.t ? `<p class="med">${esc(p.t)}</p>` : ''}
        <p class="fd">${esc(m.d)}</p>
        ${tiles.length ? `<dl class="ft">${tiles.map(k => { const [a, b] = partir(p.f[k]); return `<div><dt>${k}</dt><dd>${esc(a)}${b ? `<small>${esc(b)}</small>` : ''}</dd></div>`; }).join('')}</dl>` : ''}
        ${aqui && pres.length > 1 ? `<fieldset class="elige"><legend>Presentaciones</legend>${pres.map(v => `<label><input type="radio" name="pres" value="${esc(v)}">${esc(v)}</label>`).join('')}</fieldset>` : pres.length ? `<h2>Presentaciones</h2><ul class="lines">${pres.map(v => `<li>${esc(v)}</li>`).join('')}</ul>` : ''}
        ${aqui ? `<div class="addf">${COT.contador(1, ' id="cuantos"')}<button class="btn red" type="button" id="alista">Agregar a la lista</button></div><p class="ya" id="ya" hidden></p>` : ''}
        <div class="acts">${aqui ? `<a class="btn" target="_blank" rel="noopener" href="${esc(AD.wa(`Hola AD NAT, quisiera cotizar: ${tit} (${pais}).`))}">${WA}Cotizar solo este</a>` : `<button class="btn red" type="button" data-ir="${otroPais}">Ver en ${C[otroPais]}</button>`}<button class="btn ghost" type="button" id="imp">Imprimir o guardar PDF</button></div>
        ${aqui ? '' : `<p class="aviso">Este producto no está en ${pais}. Lo vendemos en ${C[otroPais]}.</p>`}
      </div>
    </div>
    <div class="fg2">
      ${filas.length ? `<section><h2>Especificaciones</h2><table>${filas.map(([k, v]) => `<tr><th scope="row">${DATO[k]}</th><td>${esc(v)}</td></tr>`).join('')}</table></section>` : ''}
      ${p.f['Vehículos'] ? `<section><h2>Vehículos</h2><dl class="veh">${p.f['Vehículos'].split('; ').map(x => { const [a, b] = x.split(': '); return `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`; }).join('')}</dl></section>` : ''}
      ${m.f ? `<section><h2>Características</h2><ul class="car">${m.f.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
    </div>
    <footer class="fp"><span>Consulte disponibilidad y precio en ${pais}. ${aqui ? 'WhatsApp ' + AD.fmt(AD.num(AD.cty)) + ' · ' : ''}${CONFIG.email}</span><span>Confirme la medida o el grado con el manual de su vehículo.</span></footer>
  </div>
  ${otras.length ? `<section class="ot"><h2>Otras medidas de ${esc(m.n)} en ${pais}</h2><div class="pgs">${cerca.map(otra).join('')}${cerca.length < otras.length ? `<a href="${esc(dir({cat: m.c, marca: m.b, q: m.n}))}">Ver las ${otras.length + 1}</a>` : ''}</div></section>` : ''}
  </div></article>`;
  document.title = tit + ' · Ficha técnica · AD NAT'; enLista();
}

/* pone al día los botones de agregar cuando cambia la lista */
function enLista() {
  document.querySelectorAll('[data-add]').forEach(b => { const t = rotulo(b.dataset.add); b.textContent = t; b.classList.toggle('si', !!COT.tiene(b.dataset.add)); b.setAttribute('aria-label', t + b.getAttribute('aria-label').replace(/^[^:]*/, '')); });
  const n = st.p && COT.tiene(st.p); if ($('ya')) { $('ya').hidden = !n; $('ya').innerHTML = n ? `Tiene ${n} en su lista. <button type="button" class="lnk" data-ver>Ver lista</button>` : ''; }
}
document.addEventListener('cotizacion', enLista);

let vista = '';
function pintar() {
  const p = porId[st.p]; if (p && vista !== p.i) AD.medir('Ver producto', {producto: nombre(p.m) + (p.t ? ' ' + p.t : '')}); vista = p ? p.i : ''; $('lista').hidden = !!p; $('ficha').hidden = !p; $('q').value = st.q;
  if (p) ficha(p); else { document.title = 'Productos y fichas técnicas · AD NAT'; lista(); }
}
/* cambia el estado, lo guarda en la dirección y vuelve a dibujar */
let scroll = 0, dentro = false;
function ir(o, nueva) {
  Object.assign(st, o); if (!('p' in o)) { ver = PASO; verAlt = 8; }
  history[nueva ? 'pushState' : 'replaceState'](null, '', dir(st)); pintar();
}
const abrir = id => { contarBusqueda(); if (!st.p) scroll = scrollY; dentro = true; ir({p: id}, true); scrollTo({top: 0, behavior: 'instant'}); };
$('find').addEventListener('submit', e => { e.preventDefault(); clearTimeout(t); ir({q: $('q').value}); $('q').blur(); $('count').scrollIntoView({block: 'center'}); });
let t; $('q').addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => ir({q: $('q').value}), 180); });
$('try').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ir({q: b.textContent, cat: '', uso: '', marca: '', x: ''}); });
for (const [el, k] of [['fCat', 'cat'], ['fUse', 'uso']]) $(el).addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const v = b.dataset.k, x = $(el).scrollLeft; ir(k === 'cat' ? {cat: st.cat === v ? '' : v, uso: '', x: '', marca: ''} : {uso: st.uso === v ? '' : v, x: ''});
  $(el).scrollLeft = x; $(el).querySelector(`[data-k="${v}"]`)?.focus({preventScroll: true});
});
$('fSel').addEventListener('change', e => { const k = e.target.dataset.s; ir({[k]: e.target.value}); $('fSel').querySelector(`[data-s="${k}"]`)?.focus({preventScroll: true}); });
$('clear').addEventListener('click', () => ir({q: '', cat: '', uso: '', marca: '', x: ''}));
$('irAlt').addEventListener('click', () => $('alt').scrollIntoView({block: 'start'}));
$('alt').addEventListener('click', e => {
  const b = e.target.closest('[data-med]'); if (b) { ir({q: b.dataset.med, x: '', marca: '', uso: ''}); $('count').scrollIntoView({block: 'center'}); return; }
  if (e.target.closest('#masAlt')) { const d = verAlt; verAlt += 16; lista(); $('alt').querySelectorAll('.pc a')[d]?.focus({preventScroll: true}); }
});
$('more').addEventListener('click', () => { const d = ver; ver += PASO; lista(); $('list').querySelectorAll('.pc a')[d]?.focus({preventScroll: true}); });
document.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  const a = e.target.closest('[data-p]'); if (a) { e.preventDefault(); abrir(a.dataset.p); return; }
  if (e.target.closest('#volver')) { e.preventDefault(); ir({p: ''}, true); scrollTo({top: dentro ? scroll : 0, behavior: 'instant'}); return; }
  if (e.target.closest('#imp')) print();
  const n = e.target.closest('[data-add]'); if (n) { if (COT.tiene(n.dataset.add)) COT.abrir(); else COT.agregar(paraLista(porId[n.dataset.add])); return; }
  if (e.target.closest('[data-ver]')) { COT.abrir(); return; }
  if (e.target.closest('#alista')) { COT.agregar(paraLista(porId[st.p]), document.querySelector('[name=pres]:checked')?.value || '', $('cuantos').value); $('cuantos').value = 1; return; }
  const c = e.target.closest('[data-ir]'); if (c) { $('country').value = c.dataset.ir; $('country').dispatchEvent(new Event('change')); }
});
addEventListener('popstate', () => { const f = st.p; leer(); pintar(); if (f && !st.p) scrollTo({top: scroll, behavior: 'instant'}); });
/* al cambiar de país se quitan los filtros que allá no existen */
document.addEventListener('pais', () => {
  if (!st.p) { const b = delPais(); if (st.cat && !b.some(p => p.m.c === st.cat)) Object.assign(st, {cat: '', uso: '', x: ''}); if (st.marca && !b.some(p => p.m.b === st.marca)) st.marca = ''; if (!b.some(p => pasa(p))) st.uso = st.x = ''; }
  ver = PASO; history.replaceState(null, '', dir(st)); pintar();
});
COT.actualizar(i => porId[i] && paraLista(porId[i]));
leer(); pintar();
}
