/* AD NAT · cotizar.html: carrito, datos del cliente, fotos y envío, en tres pasos.
   Los productos vienen de la lista (js/cotizacion.js), se eligen ahí mismo (js/elegir.js) o llegan en ?pide=, el texto del botón que trajo al cliente.
   En los países de CONFIG.registro la solicitud llega por correo y luego se ofrece WhatsApp; en los demás se abre WhatsApp con el resumen.
   En los países de CONFIG.particulares, a quien no cotiza para una empresa lo atiende otro número. */
{
const {$, C, esc} = AD, form = $('qform'), pasos = [...form.querySelectorAll('fieldset')], CLAVE = 'adnat-cliente', MAX = 4;
/* lugares y documento de cada país: [nombre del documento, ejemplo, revisión, aviso] */
const PAIS = {
  cr: {lugar: 'Provincia', l: ['San José', 'Alajuela', 'Cartago', 'Heredia', 'Guanacaste', 'Puntarenas', 'Limón'], ciudad: 'Cantón', tel: '8888-8888', doc: ['Cédula jurídica o física', '3-101-123456', /^\d{9,12}$/, 'La cédula jurídica tiene 10 dígitos y la física 9, con los ceros.']},
  ni: {lugar: 'Departamento', l: ['Managua', 'Boaco', 'Carazo', 'Chinandega', 'Chontales', 'Costa Caribe Norte', 'Costa Caribe Sur', 'Estelí', 'Granada', 'Jinotega', 'León', 'Madriz', 'Masaya', 'Matagalpa', 'Nueva Segovia', 'Río San Juan', 'Rivas'], ciudad: 'Municipio', tel: '8888-8888', doc: ['RUC', 'J0310000000000', /^[A-Z0-9]{14}$/, 'El RUC tiene 14 caracteres.']},
  gt: {lugar: 'Departamento', l: ['Guatemala', 'Alta Verapaz', 'Baja Verapaz', 'Chimaltenango', 'Chiquimula', 'El Progreso', 'Escuintla', 'Huehuetenango', 'Izabal', 'Jalapa', 'Jutiapa', 'Petén', 'Quetzaltenango', 'Quiché', 'Retalhuleu', 'Sacatepéquez', 'San Marcos', 'Santa Rosa', 'Sololá', 'Suchitepéquez', 'Totonicapán', 'Zacapa'], ciudad: 'Municipio', tel: '5555-5555', doc: ['NIT', '1234567-8', /^\d{5,12}[0-9K]$/, 'Revise el NIT. Escríbalo completo, con el dígito verificador.']},
  pa: {lugar: 'Provincia o comarca', l: ['Panamá', 'Panamá Oeste', 'Bocas del Toro', 'Chiriquí', 'Coclé', 'Colón', 'Darién', 'Herrera', 'Los Santos', 'Veraguas', 'Emberá-Wounaan', 'Guna Yala', 'Ngäbe-Buglé'], ciudad: 'Distrito', tel: '6666-6666', doc: ['RUC', '155612345-2-2015 DV 12', /^[A-Z0-9]{5,25}$/, 'Revise el RUC.']}
};
let paso = 0, fotos = [], cargando = 0, enviando = false;
const nuevoId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('');
const id = nuevoId();
const empresa = () => form.elements.tipo.value === 'Empresa', valor = i => $(i).value.trim();
const solo = t => t.toUpperCase().replace(/[^A-Z0-9]/g, '');
const registro = () => CONFIG.registro?.[AD.cty];
const otro = () => form.elements.tipo.value === 'Particular' && CONFIG.particulares?.[AD.cty];

/* ---------- lo que cambia con el país, la lista o el tipo de cliente ---------- */
/* el primer paso tiene dos vistas: la lista (carrito) y elegir productos (js/elegir.js) */
let eligiendo = !COT.ver().length;
const cuantos = n => n === 1 ? '1 producto' : n + ' productos';
function vista(elegir, mover) {
  eligiendo = elegir; limpiar();
  $('cVer').hidden = elegir; $('cElegir').hidden = !elegir; $('cTit').textContent = elegir ? 'Elija lo que necesita' : 'Productos en su lista';
  $('res').classList.toggle('junto', !elegir && !paso);
  botones(); if (mover) { form.scrollIntoView(); $('cTit').focus({preventScroll: true}); }
}
function productos() {
  const l = COT.ver(), u = l.reduce((n, r) => n + r.c, 0);
  $('rL').innerHTML = l.map(r => `<li><span class="mf">${r.g ? `<img src="img/p/${esc(r.g)}.webp" alt="">` : ''}</span><span>${esc(r.n)}${r.t ? ` <b>${esc(r.t)}</b>` : ''}${r.s ? `<small>${esc(r.s)}</small>` : ''}</span><b>× ${r.c}</b></li>`).join('');
  $('rT').textContent = l.length ? `${cuantos(l.length)}, ${u === 1 ? '1 unidad' : u + ' unidades'}` : 'Todavía no ha elegido productos.';
  $('cPideL').textContent = l.length ? '¿Necesita algo que no encontró?' : '¿No lo encuentra? Escríbanos qué necesita';
  if (!l.length && !eligiendo && !document.querySelector('#cList li, #cList .cotu')) vista(true); else botones();
}
function pais() {
  const p = PAIS[AD.cty], v = $('cLug').value;
  $('cLugL').textContent = p.lugar; $('cCiuL').textContent = p.ciudad; $('cDocL').textContent = p.doc[0]; $('cDoc').placeholder = 'Ej.: ' + p.doc[1]; $('cTel').placeholder = 'Ej.: ' + p.tel;
  $('cLug').innerHTML = '<option value="">Elija una opción</option>' + p.l.map(x => `<option${x === v ? ' selected' : ''}>${x}</option>`).join('');
  document.querySelectorAll('.nPais').forEach(e => { e.textContent = C[AD.cty]; });
  /* sin registro nada se guarda desde la página: los textos no lo prometen */
  const r = !!registro();
  $('cFotoB').hidden = !r; $('cFotoW').hidden = r; $('cMail').required = r; $('cMailL').innerHTML = r ? 'Correo' : 'Correo <i>(opcional)</i>';
  $('cOkT').textContent = `Autorizo a AD NAT, de Grupo Fanast, a ${r ? 'guardar' : 'usar'} estos datos para preparar la cotización y contactarme.`;
  productos(); cliente();
}
function cliente() {
  const e = empresa(), o = CONFIG.particulares?.[AD.cty];
  form.querySelectorAll('[data-empresa]').forEach(x => { x.hidden = !e; x.querySelectorAll('[data-req]').forEach(i => { i.required = e; }); });
  const ad = `AD NAT ${C[AD.cty]}`;
  $('cAtE').textContent = `Le atiende ${ad}, con venta por mayoreo.`; $('cAtP').textContent = o ? `Le atiende ${o.nombre}, ${o.detalle}.` : `Le atiende ${ad}.`;
  $('cAt').innerHTML = !form.elements.tipo.value ? '' : `Le atiende <b>${o && !e ? o.nombre : ad}</b><span>WhatsApp ${AD.fmt(o && !e ? o.whatsapp : AD.num(AD.cty))}</span>`;
}

/* ---------- fotos: se reducen en el teléfono antes de enviarlas ---------- */
async function reducir(f) {
  const url = URL.createObjectURL(f), img = new Image();
  try {
    img.src = url; await img.decode();
    const z = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.naturalWidth * z)); c.height = Math.max(1, Math.round(img.naturalHeight * z));
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', .8);
  } finally { URL.revokeObjectURL(url); }
}
const cuentaFotos = () => fotos.length ? `${fotos.length} de ${MAX} fotos.` : '';
const verFotos = () => { $('cFts').innerHTML = fotos.map((f, i) => `<div><img src="${f}" alt="Foto ${i + 1}"><button type="button" data-i="${i}" aria-label="Quitar foto ${i + 1}">×</button></div>`).join(''); };
$('cFoto').addEventListener('change', async e => {
  const fs = [...e.target.files]; e.target.value = ''; let mal = 0, extra = 0; cargando++; $('cFotoS').textContent = 'Preparando las fotos…';
  for (const f of fs) { if (fotos.length >= MAX) { extra++; continue; } try { const r = await reducir(f); if (fotos.length < MAX) fotos.push(r); else extra++; verFotos(); } catch (x) { mal++; } }
  cargando--; $('cFotoS').textContent = [cuentaFotos(), mal ? `${mal} no se ${mal === 1 ? 'pudo' : 'pudieron'} abrir; pruebe con JPG o PNG.` : '', extra ? `El máximo es ${MAX}.` : ''].filter(Boolean).join(' ');
});
$('cFts').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { fotos.splice(+b.dataset.i, 1); verFotos(); $('cFotoS').textContent = cuentaFotos(); } });

/* ---------- revisión de cada paso ---------- */
const limpiar = () => { $('err').hidden = true; form.querySelectorAll('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid')); };
function falla(el, msg) { $('err').textContent = msg; $('err').hidden = false; el.setAttribute('aria-invalid', 'true'); el.focus(); return false; }
function revisar(p) {
  limpiar();
  if (p === 0) {
    if (!COT.ver().length && !valor('cPide')) return falla(eligiendo ? $('eQ') : $('cPide'), 'Elija un producto o escriba qué necesita.');
    const f = COT.ver().find(r => r.falta); if (f) { vista(false); return falla($('cList').querySelector(`li:has(a[href$="p=${CSS.escape(encodeURIComponent(f.i))}"]) select`), `Elija la presentación de ${f.n}.`); }
  }
  if (p === 1 && !form.elements.tipo.value) return falla(form.querySelector('[name=tipo]'), 'Indique si cotiza una empresa o una persona.');
  for (const el of pasos[p].querySelectorAll('[required]:not([type=checkbox])'))
    if (!el.value.trim()) return falla(el, 'Falta: ' + form.querySelector(`label[for="${el.id}"]`).textContent.replace(/[¿?]/g, '').trim() + '.');
  if (p === 1) {
    const d = PAIS[AD.cty].doc, m = valor('cMail');
    if (empresa() && !d[2].test(solo(valor('cDoc')))) return falla($('cDoc'), d[3]);
    if (valor('cTel').replace(/\D/g, '').length < 8) return falla($('cTel'), 'Revise el WhatsApp: faltan dígitos.');
    if (m && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) return falla($('cMail'), 'Revise el correo.');
  }
  if (p === 2 && !$('cOk').checked) return falla($('cOk'), 'Marque la autorización para poder enviar sus datos.');
  return true;
}
const textoEnviar = () => registro() ? 'Enviar solicitud' : 'Enviar por WhatsApp';
function botones() {
  const n = COT.ver().length;
  $('qBack').hidden = !paso; $('rE').hidden = !paso; if (enviando) return;
  $('send').textContent = paso === pasos.length - 1 ? textoEnviar() : !paso && eligiendo && n ? `Ver mi lista (${n})` : 'Continuar';
}
function ir(p, mover = true) {
  paso = p; limpiar(); pasos.forEach((x, i) => { x.hidden = i !== p; });
  [...$('qs').children].forEach((x, i) => { x.className = i < p ? 'ya' : ''; if (i === p) x.setAttribute('aria-current', 'step'); else x.removeAttribute('aria-current'); });
  if (!p) vista(!COT.ver().length); else { $('res').classList.remove('junto'); botones(); }
  if (mover) { form.scrollIntoView(); pasos[p].querySelector('legend').focus({preventScroll: true}); }
}

/* ---------- datos y envío ---------- */
const GUARDA = ['cEmp', 'cDoc', 'cNeg', 'cYa', 'cName', 'cRole', 'cTel', 'cMail', 'cLug', 'cCiu'];
function datos() {
  const e = empresa(), s = (i, si = true) => si ? valor(i) : '';
  return {id, pais: C[AD.cty], tipo: form.elements.tipo.value, atiende: otro() ? otro().nombre : 'AD NAT', empresa: s('cEmp', e), documento: s('cDoc', e), negocio: s('cNeg', e), yaCliente: s('cYa', e), contacto: s('cName'), puesto: s('cRole', e), whatsapp: s('cTel'), correo: s('cMail'),
    lugar: s('cLug'), ciudad: s('cCiu'), productos: COT.lineas(), pide: s('cPide'), paraCuando: s('cCua'), frecuencia: s('cFre', e), comentarios: s('cCom'), acepta: $('cOk').checked, web: form.elements.web.value, segundos: Math.round(performance.now() / 1000)};
}
function resumen(d) {
  const o = otro(), t = (k, v) => v ? `${k}: ${v}` : '';
  const pedido = [...d.productos.map((x, i) => `${i + 1}. ${x.cantidad} × ${x.producto}${x.detalle ? ` (${x.detalle})` : ''}${x.presentacion ? ', ' + x.presentacion : ''}`), d.pide && (d.productos.length ? 'También: ' : '') + d.pide];
  const datos = [d.tipo === 'Empresa' ? t('Empresa', d.empresa) : 'Cliente particular (no es empresa)', t(PAIS[AD.cty].doc[0], d.documento), t('Tipo de negocio', d.negocio), t('Ya es cliente', d.yaCliente), t('Puesto', d.puesto), t('WhatsApp', d.whatsapp), t('Correo', d.correo),
    t('Lugar', `${d.ciudad}, ${d.lugar}`), t('Lo necesita', d.paraCuando), t('Cada cuánto compra', d.frecuencia), t('Comentarios', d.comentarios), o ? 'Escribo desde la página de AD NAT.' : ''];
  return [`Hola ${o ? o.nombre : 'AD NAT'}, soy ${d.contacto}${d.empresa ? ` de ${d.empresa}` : ''}. Quisiera cotizar (${d.pais}):`, ...[pedido, datos].map(b => b.filter(Boolean).join('\n'))].join('\n\n');
}
const enlace = d => { const o = otro(); return o ? `https://wa.me/${o.whatsapp}?text=${encodeURIComponent(resumen(d))}` : AD.wa(resumen(d)); };
function listo(d, porWa, correo) {
  form.hidden = $('res').hidden = $('qs').hidden = true; $('qdone').hidden = false;
  $('qdT').textContent = porWa ? 'Falta un paso: envíe el mensaje' : 'Recibimos su solicitud';
  $('qdP').textContent = porWa ? 'Abrimos WhatsApp con el resumen de su cotización. Presione enviar para que nos llegue.' : `Gracias, ${d.contacto}. Un asesor de ${d.atiende} le contactará.${correo ? ` Le enviamos una confirmación a ${d.correo}; si no la ve, revise el correo no deseado.` : ''} Si tiene prisa, envíe también el resumen por WhatsApp.`;
  $('qdW').innerHTML = AD.WA + (porWa ? 'Abrir WhatsApp de nuevo' : 'Enviar también por WhatsApp'); $('qdW').href = enlace(d); $('qdW').dataset.cliente = d.tipo; $('qdW').dataset.desde = 'Cotización';
  $('qdV').hidden = !d.productos.length;
  $('qdone').scrollIntoView({block: 'center'}); $('qdT').focus({preventScroll: true});
}
form.addEventListener('submit', async e => {
  e.preventDefault(); if (enviando) return;
  if (!paso && eligiendo && COT.ver().length) return vista(false, true);
  if (!revisar(paso)) return;
  if (paso < pasos.length - 1) return ir(paso + 1);
  for (let p = 0; p < paso; p++) if (!revisar(p)) { const m = $('err').textContent; ir(p); $('err').textContent = m; $('err').hidden = false; return; }
  if (cargando) return falla($('cFoto'), 'Espere un momento, las fotos se están preparando.');
  const d = datos();
  try { localStorage.setItem(CLAVE, JSON.stringify({tipo: d.tipo, ...Object.fromEntries(GUARDA.map(i => [i, valor(i)]))})); } catch (x) {}
  const destino = registro();
  if (!destino) { AD.medir('WhatsApp', {desde: 'Cotización', cliente: d.tipo}); window.open(enlace(d), '_blank', 'noopener'); return listo(d, true); }
  enviando = true; $('send').disabled = $('qBack').disabled = true; $('send').textContent = fotos.length ? 'Enviando datos y fotos…' : 'Enviando…';
  try {
    const r = await fetch(destino, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({...d, fotos})}), j = await r.json();
    if (!j.ok) throw new Error(j.error || '');
    AD.medir('Cotización', {cliente: d.tipo}); listo(d, false, j.correo === true);
  } catch (x) {
    $('err').innerHTML = `No pudimos enviar los datos. Sus respuestas siguen aquí: intente de nuevo o <a target="_blank" rel="noopener" href="${esc(enlace(d))}">envíelas por WhatsApp</a>.`; $('err').hidden = false;
  } finally { enviando = false; $('send').disabled = $('qBack').disabled = false; $('send').textContent = textoEnviar(); }
});
$('qBack').addEventListener('click', () => ir(paso - 1));
$('cMas').addEventListener('click', () => vista(true, true));
$('rE').addEventListener('click', () => ir(0));
$('qdV').addEventListener('click', () => { COT.vaciar(); $('qdV').hidden = true; });
form.addEventListener('input', limpiar);
form.addEventListener('change', e => { if (e.target.name === 'tipo') cliente(); });
document.addEventListener('cotizacion', productos);
document.addEventListener('pais', pais);

/* los datos del cliente se recuerdan en su navegador para la próxima cotización */
pais();
try {
  const g = JSON.parse(localStorage.getItem(CLAVE));
  if (g) { GUARDA.forEach(i => { if (typeof g[i] === 'string') $(i).value = g[i]; }); if (['Empresa', 'Particular'].includes(g.tipo)) form.elements.tipo.value = g.tipo; cliente(); }
} catch (e) {}
COT.montar($('cList'));
ir(0, false);
/* lo que pedía el botón de otra página se busca en el catálogo; si no está, queda escrito para el asesor */
const pide = (new URLSearchParams(location.search).get('pide') || '').trim().slice(0, 1000);
if (pide) { if (ELEGIR.abrir(pide.replace(/^productos? /i, '').replace(/\.$/, ''))) vista(true); else $('cPide').value = pide; }
}
