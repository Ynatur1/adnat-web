/* Crea las páginas que lee Google: una por medida de llanta (llantas/), una por marca (marcas/), y el sitemap.

   Lo corre herramientas/version.py al final, así que basta con:  python3 herramientas/version.py
   Los productos salen de js/productos-data.js; el encabezado y el pie, de productos.html.
   No edite a mano llantas/, marcas/ ni sitemap.xml. Si dan conflicto al unir ramas, vuelva a correrlo.

   SITIO es la dirección pública (fanast.com; GitHub redirige www.fanast.com y ynatur1.github.io/adnat-web/ aquí). */
const SITIO = 'https://fanast.com/';

const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '..');
const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const trozo = (texto, re, que) => { const m = re.exec(texto); if (!m) throw new Error('No encontré ' + que); return m[0]; };

const js = leer('js/catalogo.js');
const {PRODUCTOS, MARCAS, MARCAS_PAIS, CON_LOGO, CONFIG, CATS, USOS} = new Function([
  leer('js/config.js'), leer('js/productos-data.js'),
  trozo(js, /^const svg = .*$/m, 'svg en js/catalogo.js'), trozo(js, /^const CATS = \{[\s\S]*?^\};/m, 'CATS en js/catalogo.js'), trozo(js, /^const USOS = \{[\s\S]*?^\};/m, 'USOS en js/catalogo.js'),
  'return {PRODUCTOS, MARCAS, MARCAS_PAIS, CON_LOGO, CONFIG, CATS, USOS};'].join('\n'))();
const PAISES = [['c', 'Costa Rica'], ['n', 'Nicaragua'], ['g', 'Guatemala'], ['p', 'Panamá']];

/* ---------- textos ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const unir = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(a[a.length - 1]) ? ' e ' : ' y ') + a[a.length - 1];
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/(\d) x (?=\d)/g, '$1x').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const letras = ps => PAISES.map(([l]) => l).filter(l => ps.some(p => p.p.includes(l))).join('');
const paises = l => unir(PAISES.filter(([k]) => l.includes(k)).map(x => x[1]));
const alfa = (a, b) => a.localeCompare(b, 'es', {numeric: true});
const unicos = a => [...new Set(a)];
const grupos = (a, f) => { const m = new Map(); for (const x of a) { const k = f(x); m.has(k) ? m.get(k).push(x) : m.set(k, [x]); } return m; };
const mm = n => Math.round(n).toLocaleString('es-CR').replace(/\s/g, ' ');

/* ---------- datos ---------- */
const TODOS = PRODUCTOS.p.map(p => ({...p, m: PRODUCTOS.m[p.m], f: Object.fromEntries(p.e.map(([k, v]) => [PRODUCTOS.k[k], v]))}));
const nombre = m => (m.b && !m.n.toUpperCase().includes(MARCAS[m.b].toUpperCase()) ? MARCAS[m.b] + ' ' : '') + m.n;
/* 29 x 2.2 y 29 x 2.20 son la misma medida, igual que 700 x 23 y 700 x 23C; 130/70R17 y 130/70-17 no */
const clave = t => t.replace(/(\.\d*?)0+(?!\d)/g, '$1').replace(/\.(?!\d)/g, '').replace(/^(700 x \d+)C$/, '$1').replace(/B-/, 'B').replace(/\s/g, '');
const ORDEN = Object.keys(USOS);
const medidas = [...grupos(TODOS.filter(p => p.m.c === 'llantas' && p.t), p => clave(p.t)).values()].map(ps => {
  const formas = [...grupos(ps, p => p.t)].sort((a, b) => b[1].length - a[1].length || b[0].length - a[0].length).map(x => x[0]);
  const usos = [...grupos(ps, p => p.m.u)].sort((a, b) => b[1].length - a[1].length).map(x => x[0]);
  const rin = /(\d+(?:\.\d+)?)(?: SL)?$/.exec(formas[0].replace(/\/5\.00$/, ""));
  return {t: formas[0], formas, ps, usos, l: letras(ps), marcas: unicos(ps.map(p => p.m.b).filter(Boolean)).sort((a, b) => alfa(MARCAS[a], MARCAS[b])), rin: usos[0] === 'bici' ? '' : rin && rin[1], url: 'llantas/' + slug(formas[0]) + '/'};
});
const deProducto = new Map(medidas.flatMap(x => x.ps.map(p => [p.i, x])));
const marcas = Object.keys(MARCAS).map(b => ({b, n: MARCAS[b], ps: TODOS.filter(p => p.m.b === b)})).filter(x => x.ps.length)
  .map(x => ({...x, l: letras(x.ps), url: 'marcas/' + slug(x.n) + '/', cats: Object.keys(CATS).filter(c => x.ps.some(p => p.m.c === c))})).sort((a, b) => alfa(a.n, b.n));
const direcciones = [...medidas, ...marcas].map(x => x.url);
if (new Set(direcciones).size !== direcciones.length) throw new Error('Dos páginas quedaron con la misma dirección: ' + direcciones.filter((u, i) => direcciones.indexOf(u) !== i));

/* ---------- plantilla ---------- */
const base = leer('productos.html');
const cabeza = trozo(base, /<header class="hd">[\s\S]*?<\/header>/, 'el encabezado de productos.html').replace(' aria-current="page"', '');
const pie = trozo(base, /<footer>[\s\S]*?<\/footer>/, 'el pie de productos.html');
const fuentes = trozo(base, /<link rel="preconnect"[\s\S]*?display=swap">/, 'las fuentes de productos.html');
/* los mismos estilos y guiones de productos.html, menos los del buscador. Van sin ?v= para no reescribir cientos de páginas en cada cambio */
const sinV = a => a.map(m => m[0].replace(/\?v=\w+/, '')).join('\n');
const estilos = sinV([...base.matchAll(/<link rel="stylesheet" href="css\/[^>]*>/g)]);
const guiones = sinV([...base.matchAll(/<script\b[^>]*\bsrc=[^>]*><\/script>/g)].filter(m => !/js\/(productos(-data)?|buscar|catalogo)\.js/.test(m[0])));
const WA = trozo(leer('js/comun.js'), /<svg viewBox="0 0 24 24"[\s\S]*?<\/svg>/, 'el ícono de WhatsApp');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
const botonWa = (msg, texto) => `<a class="btn red wa-link" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp.cr}?text=${encodeURIComponent(msg)}" data-msg="${esc(msg)}">${WA}${texto}</a>`;

/* ruta: [nombre, dirección] de las páginas de arriba. lista: [nombre, dirección] de lo que contiene */
function pagina({url, titulo, desc, h1, intro, cuerpo, ruta, lista, l, extra = '', scripts = ''}) {
  const migas = [['Inicio', ''], ...ruta, [h1, url]];
  const datos = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'BreadcrumbList', itemListElement: migas.map(([name, u], i) => ({'@type': 'ListItem', position: i + 1, name, item: SITIO + u}))},
    {'@type': 'CollectionPage', name: titulo, url: SITIO + url, inLanguage: 'es', about: h1, isPartOf: {'@type': 'WebSite', name: 'AD NAT', url: SITIO},
      mainEntity: {'@type': 'ItemList', itemListElement: lista.slice(0, 100).map(([name, u], i) => ({'@type': 'ListItem', position: i + 1, name, url: SITIO + u}))}}]};
  return `<!DOCTYPE html>
<!-- Página creada por herramientas/paginas.js; no la edite a mano -->
<html lang="es">
<head>
<meta charset="utf-8">
<base href="${'../'.repeat(url.split('/').length - 1)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)} · AD NAT</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(titulo)} · AD NAT">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CR">
<meta property="og:url" content="${SITIO + url}">
<meta property="og:site_name" content="AD NAT">
<meta property="og:image" content="${SITIO}img/compartir.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AD NAT: llantas, lubricantes, baterías, filtros y equipo de taller">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITIO + url}">
<meta name="theme-color" content="#CF2028">
<link rel="icon" href="img/logo-adnat.svg" type="image/svg+xml">
${fuentes}
${estilos}
<link rel="stylesheet" href="css/paginas.css">
<script type="application/ld+json">${json(datos)}</script>
</head>
<body>

${cabeza}

<main data-paises="${l}">
<section class="chero" aria-labelledby="pT">
  <div class="wm" aria-hidden="true"><span>AD NAT</span><span>AD NAT</span></div>
  <div class="in">
    <nav class="migas" aria-label="Ruta">${migas.slice(0, -1).map(([n, u]) => `<a href="${u || 'index.html'}">${esc(n)}</a>`).join('')}</nav>
    <h1 id="pT">${esc(h1)}</h1>
    <p>${esc(intro)}</p>${extra && '\n    ' + extra}
  </div>
</section>
<div class="lib"><div class="in">
<div class="otro" id="otro" hidden></div>
${cuerpo}
</div></div>
</main>

${pie}

${guiones}
${scripts}<script src="js/paginas.js"></script>
</body>
</html>
`;
}
const enlace = (x, t = x.t) => `<a href="${x.url}" data-p="${x.l}">${esc(t)}</a>`;
const ficha = p => 'productos.html?p=' + p.i;
const foto = m => m.g ? `<img src="img/p/${m.g}.webp" alt="${esc(nombre(m))}" loading="lazy">` : `<span class="sin">${CATS[m.c].i}${m.b && CON_LOGO.includes(m.b) ? `<img src="img/b-${m.b}.webp" alt="${MARCAS[m.b]}" loading="lazy">` : m.b ? `<b>${MARCAS[m.b]}</b>` : ''}</span>`;

/* ---------- una página por medida ---------- */
/* qué significan los números de la medida */
function explicar(t) {
  let x;
  if ((x = /^(\d{2,3})\/(\d{2,3})(?:Z?R|B-?|-)(\d{2}(?:\.5)?)$/.exec(t)) && x[2] <= 100) return [['Ancho', x[1] + ' mm'], ['Perfil', `${x[2]} % del ancho`], ['Rin', x[3] + ' pulgadas'], ['Diámetro aproximado', mm(x[3] * 25.4 + x[1] * x[2] / 50) + ' mm']];
  if ((x = /^(\d{2}(?:\.\d)?) x (\d+(?:\.\d+)?)(?:R|-)(\d{1,2})$/.exec(t))) return [['Diámetro aproximado', x[1] + ' pulgadas'], ['Ancho', x[2] + ' pulgadas'], ['Rin', x[3] + ' pulgadas']];
  if ((x = /^(\d{1,2}\.\d{1,2})(?:R|-)(\d{2}(?:\.5)?)$/.exec(t))) return [['Ancho aproximado', x[1] + ' pulgadas'], ['Rin', x[2] + ' pulgadas']];
  return [];
}
/* los datos cortos y lo que se guarda en la lista de cotización, igual que en productos.html */
const {corto, paraLista} = new Function('DATO', 'TODOS', 'nombre', [trozo(js, /^const CLAVE = .*$/m, 'CLAVE en js/catalogo.js'), trozo(js, /^const corto = .*$/m, 'corto en js/catalogo.js'), trozo(js, /^const gemelos = .*$/m, 'gemelos en js/catalogo.js'), trozo(js, /^const paraLista = [\s\S]*?^\};/m, 'paraLista en js/catalogo.js'), 'return {corto, paraLista};'].join('\n'))(PRODUCTOS.k, TODOS, nombre);
const usosDe = x => unir(x.usos.map(u => USOS[u] === 'SUV y pickup' || USOS[u] === 'ATV y UTV' ? USOS[u] : USOS[u].toLowerCase()));

function paginaMedida(x) {
  const h1 = 'Llantas ' + x.t, donde = paises(x.l), cuantos = b => x.ps.filter(p => p.m.b === b).length;
  /* primero las marcas con más modelos en la medida */
  const ms = [...x.marcas].sort((a, b) => cuantos(b) - cuantos(a)).map(b => MARCAS[b]);
  const conMarca = ms.length ? ` ${ms.length > 6 ? ms.slice(0, 6).join(', ') + ' y más marcas' : unir(ms)}` : '';
  const ps = [...x.ps].sort((a, b) => !a.m.g - !b.m.g || !a.m.b - !b.m.b || alfa(nombre(a.m), nombre(b.m)));
  const dims = explicar(x.t);
  const otras = medidas.filter(y => y !== x && x.rin && y.rin === x.rin && y.usos[0] === x.usos[0]).sort((a, b) => alfa(a.t, b.t));
  const formas = x.formas.slice(1);
  const cuerpo = `<div class="bar"><h2>Modelos en medida ${esc(x.t)}</h2></div>
<div class="pgr">${ps.map(p => `<article class="pc" data-p="${p.p}"><div class="pf">${foto(p.m)}${p.m.r ? `<i class="rf">${/^il-/.test(p.m.g) ? 'Ilustración' : 'Foto de referencia'}</i>` : ''}</div><span class="br">${p.m.b ? MARCAS[p.m.b] : 'Llantas'}</span><h3><a href="${ficha(p)}">${esc(p.m.n)} <small>${esc(p.t)}</small></a></h3><span class="mt">${esc(corto(p))}</span><span class="mt">${paises(letras([p]))}</span><button type="button" class="add" data-add="${esc(JSON.stringify(paraLista(p)))}" hidden>Agregar a la lista</button></article>`).join('\n')}</div>
<div class="acts">${botonWa(`Hola AD NAT, quisiera cotizar llantas ${x.t}.`, 'Cotizar esta medida')}<a class="btn ghost" href="productos.html?q=${encodeURIComponent(x.t)}">Ver en el buscador</a></div>
${dims.length ? `<section class="blq"><h2>Qué significa ${esc(x.t)}</h2><dl class="dims">${dims.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><p>${formas.length ? `También se escribe ${unir(formas.map(esc))}. ` : ''}La medida va impresa en el costado de la llanta. Confírmela, junto con el índice de carga, en el manual de su vehículo.</p></section>` : ''}
${x.marcas.length ? `<section class="blq"><h2>Marcas con esta medida</h2><div class="pgs">${x.marcas.map(b => { const ps = x.ps.filter(p => p.m.b === b), m = marcas.find(y => y.b === b); return `<a href="${m.url}" data-p="${letras(ps)}">${esc(m.n)}</a>`; }).join('')}</div></section>` : ''}
${otras.length ? `<section class="blq" data-p="${letras(otras.flatMap(y => y.ps))}"><h2>Otras medidas de rin ${x.rin}</h2><div class="pgs">${otras.map(y => enlace(y)).join('')}</div></section>` : ''}`;
  return pagina({url: x.url, titulo: `${h1} en ${donde}`, h1, l: x.l, cuerpo, ruta: [['Llantas por medida', 'llantas/']],
    desc: `Llantas ${x.t}${conMarca} para ${usosDe(x)} en ${donde}. Vea la ficha técnica de cada modelo y cotice por WhatsApp.`,
    intro: `Para ${usosDe(x)}.${conMarca ? (ms.length > 1 ? ' Marcas' : ' Marca') + conMarca + '.' : ''}`,
    lista: ps.map(p => [`${nombre(p.m)} ${p.t}`, ficha(p)])});
}

/* ---------- una página por marca ---------- */
/* secciones de la página de una marca: por categoría y uso; los filtros, por su dato Tipo. n es el nombre del uso, vacío si no tiene */
const seccionesDe = x => [...grupos(x.ps, p => p.m.c + '/' + (p.m.u || (p.m.c === 'filtros' && p.f.Tipo) || ''))].map(([k, ps]) => { const [c, u] = k.split('/'); return {c, u, n: USOS[u] || u, id: slug(k), ps}; })
  .sort((a, b) => x.cats.indexOf(a.c) - x.cats.indexOf(b.c) || !a.u - !b.u || ORDEN.indexOf(a.u) - ORDEN.indexOf(b.u) || alfa(a.n, b.n));
/* filtro por tipo: un botón por sección de la página. js/paginas.js deja los del país elegido y muestra solo lo que se marque */
function filtroMarca(x) {
  const ss = seccionesDe(x), porCat = grupos(ss, s => s.c), todo = '<button type="button" data-t="">Ver todo</button>';
  if (ss.length < 2) return '';
  const boton = s => `<button type="button" data-t="${s.id}" data-p="${letras(s.ps)}">${esc(s.n || (porCat.get(s.c).length > 1 ? 'Otros' : CATS[s.c].n))}</button>`;
  return `<div class="fil" id="fil" role="group" aria-label="Filtrar por tipo">${porCat.size < 2 ? `<div class="chips">${todo}${ss.map(boton).join('')}</div>`
    : `<div class="chips">${todo}</div>` + [...porCat].map(([c, v]) => `<div class="fcat" data-p="${letras(v.flatMap(s => s.ps))}"><b>${CATS[c].n}</b><div class="chips">${v.map(boton).join('')}</div></div>`).join('')}</div>\n`;
}
/* buscador por medida, viscosidad, grupo o referencia, según lo que venda la marca. Cada sección tiene su ejemplo por país: el más repetido ahí */
const BUSCA = {llantas: ['Medida', p => p.t], lubricantes: ['Viscosidad o nombre', p => p.f.Viscosidad], baterias: ['Grupo', p => p.f.Grupo && p.f.Grupo.split(' / ')[0]], filtros: ['Referencia o vehículo', p => p.f.Referencia],
  neumaticos: ['Medida', p => p.f.Medida], mangueras: ['Medida', p => p.t], fajas: ['Referencia', p => p.t], escobillas: ['Largo o referencia', p => p.t], motopartes: ['Moto o pieza', p => p.f['Aplicación']]};
function buscaMarca(x) {
  if (x.ps.length < 8) return '';
  const ej = Object.fromEntries(seccionesDe(x).filter(s => BUSCA[s.c]).map(s => { const [texto, dato] = BUSCA[s.c], r = {};
    for (const [l] of PAISES) { const v = [...grupos(s.ps.filter(p => p.p.includes(l) && dato(p)), dato)].sort((a, b) => b[1].length - a[1].length)[0]; if (v) r[l] = `${texto}, ej. ${v[0]}`; }
    return [s.id, r]; }));
  return `<form class="find bus" id="bus" role="search" data-marca="${esc(x.n)}" data-ej="${esc(JSON.stringify(ej))}"><input id="busQ" type="search" placeholder="Buscar" aria-label="Buscar en ${esc(x.n)}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button class="btn red" type="submit">Buscar</button></form>\n`;
}
/* lo que se puede buscar de un producto además de su nombre y su medida */
const datosDe = ps => esc(unicos(ps.flatMap(p => p.e.map(e => e[1])).filter(v => !ps.some(p => p.t === v))).join(' '));
function paginaMarca(x) {
  const donde = paises(x.l), h1 = x.cats.length === 1 ? `${CATS[x.cats[0]].n} ${x.n}` : `Productos ${x.n}`;
  const busca = buscaMarca(x), cuerpo = busca + filtroMarca(x) + (busca && '<div id="busR" role="status"></div>\n') + seccionesDe(x).map(s => {
    const tit = x.cats.length > 1 ? [CATS[s.c].n, s.n].filter(Boolean).join(' · ') : s.n || CATS[s.c].n;
    const mods = [...grupos(s.ps, p => p.m)].sort((a, b) => !a[0].g - !b[0].g || alfa(a[0].n, b[0].n));
    return `<section class="blq" data-s="${s.id}" data-p="${letras(s.ps)}"><h2>${esc(tit)}</h2><div class="mods">${mods.map(([m, ps]) => {
      /* las llantas llevan a la página de su medida; lo demás, a su ficha técnica */
      const vistos = new Set(), en = s.c === 'llantas'
        ? [...grupos(ps.filter(p => deProducto.has(p.i)), p => deProducto.get(p.i))].sort((a, b) => alfa(a[0].t, b[0].t)).map(([y, q]) => `<a href="${y.url}" data-p="${letras(q)}" data-i="${q[0].i}">${esc(y.t)}</a>`)
        : ps.filter(p => { const k = (p.t || '') + p.p; return p.t && !vistos.has(k) && vistos.add(k); }).map(p => `<a href="${ficha(p)}" data-p="${p.p}" data-q="${datosDe(ps.filter(o => o.t === p.t && o.p === p.p))}">${esc(p.t)}</a>`);
      return `<article class="mod" data-p="${letras(ps)}"${en.length ? '' : ` data-q="${datosDe(ps)}"`}>${m.g ? `<img src="img/p/${m.g}.webp" alt="${esc(nombre(m))}" loading="lazy">` : ''}<div><h3><a href="${ficha(ps[0])}">${esc(m.n)}</a></h3><p>${esc(m.d || '')}</p>${en.length ? `<div class="pgs">${en.join('')}</div>` : ''}</div></article>`;
    }).join('\n')}</div></section>`;
  }).join('\n') + `\n<div class="acts">${botonWa(`Hola AD NAT, quisiera cotizar productos ${x.n}.`, 'Cotizar ' + esc(x.n))}<a class="btn ghost" href="productos.html?marca=${x.b}">Ver en el buscador</a></div>`;
  return pagina({url: x.url, titulo: `${h1} en ${donde}`, h1, l: x.l, cuerpo, ruta: [['Marcas', 'marcas/']], scripts: busca && '<script src="js/buscar.js"></script>\n',
    desc: `${CATS[x.cats[0]].n}${x.cats.length > 1 ? ' y otros productos' : ''} ${x.n} en ${donde}. Vea modelos, medidas y fichas técnicas, y cotice por WhatsApp con AD NAT.`,
    intro: `${unir(x.cats.map((c, i) => i ? CATS[c].n.toLowerCase() : CATS[c].n))} ${x.n} en ${donde}.`,
    lista: unicos(x.ps.map(p => p.m)).map(m => [nombre(m), ficha(x.ps.find(p => p.m === m))])});
}

/* ---------- índices ---------- */
const TODAS = 'Costa Rica, Nicaragua, Guatemala y Panamá';
const indiceMedidas = () => pagina({url: 'llantas/', titulo: `Llantas por medida en ${TODAS}`, h1: 'Llantas por medida', l: 'cngp', ruta: [],
  desc: `Todas las medidas de llantas que vende AD NAT en ${TODAS}: automóvil, SUV, camión, motocicleta, agrícola e industrial.`,
  intro: 'Elija la medida que dice el costado de su llanta y vea los modelos que vendemos.',
  lista: medidas.map(x => ['Llantas ' + x.t, x.url]),
  cuerpo: ORDEN.map(u => { const v = medidas.filter(x => x.usos.includes(u)).sort((a, b) => parseFloat(a.rin || 0) - parseFloat(b.rin || 0) || alfa(a.t, b.t)); if (!v.length) return '';
    const deUso = x => letras(x.ps.filter(p => p.m.u === u));
    return `<section class="blq" data-p="${letras(v.flatMap(x => x.ps.filter(p => p.m.u === u)))}"><h2>${USOS[u]}</h2>${[...grupos(v, x => x.rin)].map(([r, xs]) => `<div class="rin" data-p="${unicos(xs.flatMap(x => [...deUso(x)])).join('')}">${r ? `<h3>Rin ${r}</h3>` : ''}<div class="pgs">${xs.map(x => `<a href="${x.url}" data-p="${deUso(x)}">${esc(x.t)}</a>`).join('')}</div></div>`).join('\n')}</section>`; }).filter(Boolean).join('\n')});
/* marcas/: una sección por país con las marcas de MARCAS_PAIS (js/config.js), agrupadas como DIVISIONS en index.html. js/paginas.js deja a la vista el país elegido */
const DIVISIONS = new Function(trozo(leer('index.html'), /^const DIVISIONS=\[[\s\S]*?^\];/m, 'DIVISIONS en index.html') + 'return DIVISIONS;')();
const CLAVES = {cr: 'c', ni: 'n', gt: 'g', pa: 'p'};
/* qué productos entran en cada línea de MARCAS_PAIS */
const LINEA = {
  auto: m => m.c === 'llantas' && ['auto', 'suv', 'carga', 'camion'].includes(m.u), moto: m => m.c === 'llantas' && m.u === 'moto', agro: m => m.c === 'llantas' && ['agro', 'otr'].includes(m.u),
  lubricantes: m => m.c === 'lubricantes', baterias: m => m.c === 'baterias', filtros: m => m.c === 'filtros', escobillas: m => m.c === 'escobillas',
  partesmoto: m => m.c === 'motopartes', taller: m => m.c === 'taller', mangueras: m => m.c === 'mangueras', fajas: m => m.c === 'fajas'
};
for (const k of unicos(Object.values(MARCAS_PAIS).flatMap(Object.keys))) if (!LINEA[k] || !DIVISIONS.some(d => k in d.seg)) throw new Error('Falta la línea ' + k + ' en LINEA o en DIVISIONS');
function tarjetaMarca(b, linea, l, pais) {
  const x = marcas.find(y => y.b === b), n = MARCAS[b];
  const cara = CON_LOGO.includes(b) ? `<img src="img/b-${b}.webp" alt="" loading="lazy"><span>${esc(n)}</span>` : `<b>${esc(n)}</b>`;
  if (!x || !x.l.includes(l)) { const msg = `Hola AD NAT, quisiera consultar por productos ${n}`; return `<a class="wa-link" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp[pais]}?text=${encodeURIComponent(msg)}" data-msg="${esc(msg)}">${cara}<small>Consultar por WhatsApp</small></a>`; }
  /* si la marca tiene más cosas que esta línea, su página abre con el filtro puesto en la línea */
  const visibles = seccionesDe(x).filter(s => letras(s.ps).includes(l)), son = visibles.filter(s => LINEA[linea](s.ps[0].m));
  return `<a href="${x.url}${son.length && son.length < visibles.length ? '#' + son.map(s => s.id).join(',') : ''}">${cara}</a>`;
}
const indiceMarcas = () => pagina({url: 'marcas/', titulo: `Marcas de llantas, lubricantes y baterías en ${TODAS}`, h1: 'Nuestras marcas', l: 'cngp', ruta: [],
  desc: `Marcas de llantas, lubricantes, baterías, filtros, mangueras y equipo de taller que vende AD NAT en ${TODAS}.`,
  intro: 'Elija su país y vea las marcas que manejamos ahí.',
  extra: `<div class="cgrid" role="group" aria-label="País">${Object.entries(CLAVES).map(([k, l]) => `<button type="button" class="cbt" data-ir="${k}" aria-pressed="false"><b>${paises(l)}</b></button>`).join('')}</div>`,
  lista: marcas.map(x => [x.n, x.url]),
  cuerpo: Object.entries(CLAVES).map(([k, l]) => `<section class="mpais" data-p="${l}" aria-labelledby="m-${k}"><h2 id="m-${k}">Marcas en ${paises(l)}</h2>
${DIVISIONS.map(d => { const segs = Object.entries(d.seg).filter(([s]) => (MARCAS_PAIS[k][s] || []).length); if (!segs.length) return '';
    return `<div class="mdiv"><h3>${d.n}</h3><div>${segs.map(([s, t]) => `<div class="mseg">${t ? `<h4>${t}</h4>` : ''}<div class="mlogos">${MARCAS_PAIS[k][s].map(b => tarjetaMarca(b, s, l, k)).join('')}</div></div>`).join('\n')}</div></div>`; }).filter(Boolean).join('\n')}</section>`).join('\n')})
  .replace('<a href="marcas/">Marcas</a>', '<a href="marcas/" aria-current="page">Marcas</a>');

/* ---------- escribir ---------- */
const hoy = new Date().toISOString().slice(0, 10);
const fechas = fs.existsSync(path.join(RAIZ, 'sitemap.xml')) ? Object.fromEntries([...leer('sitemap.xml').matchAll(/<loc>https?:\/\/(?:ynatur1\.github\.io\/adnat-web|(?:adnat\.)?fanast\.com)\/(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map(m => [m[1], m[2]])) : {};
const nucleo = h => (/<main[\s\S]*<\/main>/.exec(h) || [''])[0];
const nuevas = new Map([['llantas/', indiceMedidas()], ['marcas/', indiceMarcas()], ...medidas.map(x => [x.url, paginaMedida(x)]), ...marcas.map(x => [x.url, paginaMarca(x)])]);
let cambios = 0;
for (const [url, html] of nuevas) {
  const f = path.join(RAIZ, url, 'index.html'), antes = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  if (nucleo(antes) !== nucleo(html)) fechas[url] = hoy;
  if (antes !== html) { fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f, html); cambios++; }
}
/* medidas y marcas que ya no están */
for (const d of ['llantas', 'marcas']) for (const n of fs.readdirSync(path.join(RAIZ, d), {withFileTypes: true})) if (n.isDirectory() && !nuevas.has(`${d}/${n.name}/`)) { fs.rmSync(path.join(RAIZ, d, n.name), {recursive: true}); cambios++; }
/* la dirección pública en las páginas hechas a mano */
for (const f of fs.readdirSync(RAIZ).filter(f => f.endsWith('.html'))) {
  const a = leer(f), b = a.replace(/https:\/\/(?:ynatur1\.github\.io\/adnat-web|(?:adnat\.)?fanast\.com)\//g, SITIO);
  if (a !== b) { fs.writeFileSync(path.join(RAIZ, f), b); cambios++; }
}
const urls = ['', 'productos.html', 'vehiculos.html', 'llantas/', 'marcas/', 'nosotros.html', 'asesoria.html', ...marcas.map(x => x.url), ...medidas.map(x => x.url).sort(alfa)];
fs.writeFileSync(path.join(RAIZ, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITIO + u}</loc><lastmod>${fechas[u] || hoy}</lastmod></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(RAIZ, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}sitemap.xml\n`);
console.log(`${medidas.length} medidas, ${marcas.length} marcas, ${cambios} archivos cambiados`);
