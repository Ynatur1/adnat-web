/* AD NAT · catálogo: categorías, buscador y datos cortos de cada producto. Lo usan productos.html (js/productos.js) y cotizar.html (js/elegir.js).
   Los datos están en js/productos-data.js. herramientas/paginas.js lee de aquí svg, CATS, USOS, CLAVE, corto, gemelos y paraLista: si cambia un nombre, cámbielo allá */
const CATALOGO = (() => {
const {esc} = AD;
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

const {plain, nums, toks, stem, separar} = BUSCAR;
const nombre = m => (m.b && !m.n.toUpperCase().includes(MARCAS[m.b].toUpperCase()) ? MARCAS[m.b] + ' ' : '') + m.n;
for (const p of TODOS) {
  p.m = MODELOS[p.m]; p.f = Object.fromEntries(p.e.map(([k, v]) => [DATO[k], v]));
  const t = plain([p.t || '', nombre(p.m), CATS[p.m.c].s, USOS[p.m.u] || '', /trasero/.test(p.m.n) ? 'corona' : '', p.m.u === 'refri' ? 'coolant anticongelante' : '', ...p.e.map(e => e[1]).filter(v => !/neumático|LT/.test(v))].join(' '));
  p.w = toks(t).map(stem); p.j = plain(nombre(p.m) + ' ' + (p.t || '')).replace(/[^A-Z0-9]/g, '');
  p.s = ' ' + toks(plain((p.t || '') + ' ' + p.m.n + ' ' + (p.f.Medida || ''))).join(' ') + ' ';
}
const porId = Object.fromEntries(TODOS.map(p => [p.i, p]));
function buscar(q, list) {
  const {med, ws, ind} = separar(q);
  if (!med.length && !ws.length) return list;
  let r = list.filter(p => med.every(m => p.s.includes(m + ' ') || p.s.includes(m + '.')) && ws.every(w => p.w.some(x => /^[\d.]+$/.test(w) && w.length < 3 ? x === w : x.startsWith(w))) && (!ind || !p.a || p.a.c >= ind.c && p.a.v >= ind.v));
  if (!r.length) { const j = plain(q).replace(/[^A-Z0-9]/g, ''); if (j.length > 2) r = list.filter(p => p.j.includes(j)); }
  return r;
}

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
// la referencia de un filtro (ML-3614) no se parte en dos renglones
const entera = t => esc(t).replace(/\bM[A-Z]-[\dA-Z]+/g, '<span class="nb">$&</span>');
const orden = a => [...a].sort((x, y) => parseFloat(x) - parseFloat(y) || String(x).localeCompare(y, 'es', {numeric: true}));

/* sin búsqueda ni filtros, primero una medida de cada modelo con foto, para que no salga la misma foto repetida */
const variados = a => { const n = new Map(), v = a.map(p => { const i = n.get(p.m) || 0; n.set(p.m, i + 1); return [i + (p.m.g ? 0 : 4), p]; }); const c = Object.keys(CATS); return v.sort((x, y) => c.indexOf(x[1].m.c) - c.indexOf(y[1].m.c) || x[0] - y[0]).map(x => x[1]); };
const delPais = () => TODOS.filter(p => p.p.includes(PAIS[AD.cty]));
const marcaFoto = m => m.r ? `<i class="rf">${/^il-/.test(m.g) ? 'Ilustración' : 'Foto de referencia'}</i>` : '';
return {DATO, TODOS, CATS, USOS, PAIS, EXTRA, porId, nombre, buscar, delPais, foto, marcaFoto, corto, paraLista, entera, orden, variados};
})();
