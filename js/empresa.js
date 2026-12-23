/* AD NAT · antes de abrir WhatsApp para cotizar, pregunta si es para una empresa. La respuesta va en el mensaje.
   En los países de CONFIG.particulares, a quien no cotiza para una empresa lo atiende otro número.
   Pregunta en todo enlace a wa.me, menos en los que llevan data-directo (contacto general, no cotización). */
const EMPRESA = (() => {
  const {C, WA, esc} = AD, CLAVE = 'adnat-cliente', $ = AD.$;
  let r = {tipo: '', empresa: ''}, texto = '', desde = '';
  try { const o = JSON.parse(localStorage.getItem(CLAVE)); if (o) r = {tipo: ['si', 'no'].includes(o.tipo) ? o.tipo : '', empresa: String(o.empresa || '')}; } catch (e) {}
  const caja = document.createElement('dialog'); caja.className = 'emp'; caja.setAttribute('aria-labelledby', 'empT');
  caja.innerHTML = `<form id="empF" novalidate><button type="button" class="cotx" id="empX" aria-label="Cerrar">×</button>
    <h2 id="empT">¿Cotiza para una empresa?</h2>
    <div class="empo" role="radiogroup" aria-labelledby="empT"><label><input type="radio" name="emp" value="si">Sí, para una empresa</label><label><input type="radio" name="emp" value="no">No, es para mí</label></div>
    <div id="empE"><label for="empN">Nombre de la empresa</label><input id="empN" autocomplete="organization" maxlength="80" aria-describedby="empM"></div>
    <p class="empn" id="empA"></p><p class="empm" id="empM" role="alert"></p>
    <a class="btn red" id="empW" target="_blank" rel="noopener" data-directo>${WA}Continuar a WhatsApp</a></form>`;
  document.body.append(caja);

  const otro = () => r.tipo === 'no' && CONFIG.particulares?.[AD.cty];
  const falta = () => !r.tipo ? 'Elija una opción para continuar.' : r.tipo === 'si' && !r.empresa.trim() ? 'Escriba el nombre de la empresa.' : '';
  function enlace() {
    const o = otro(), fin = r.tipo === 'si' ? 'Empresa: ' + r.empresa.trim() : 'Cliente particular (no es empresa)';
    const msg = (o ? texto.replace(/^Hola AD NAT/, 'Hola ' + o.nombre) : texto) + '\n\n' + fin + (o ? '\nEscribo desde la página de AD NAT.' : '');
    const a = $('empW'); a.href = o ? `https://wa.me/${o.whatsapp}?text=${encodeURIComponent(msg)}` : AD.wa(msg);
    a.dataset.desde = desde; a.dataset.cliente = r.tipo === 'si' ? 'Empresa' : 'Particular';
  }
  function pintar() {
    caja.querySelectorAll('[name=emp]').forEach(x => { x.checked = x.value === r.tipo; });
    $('empE').hidden = r.tipo !== 'si'; $('empM').textContent = '';
    const o = CONFIG.particulares?.[AD.cty];
    $('empA').textContent = !o || !r.tipo ? '' : r.tipo === 'si' ? `Le atiende AD NAT ${C[AD.cty]}, con venta por mayoreo.` : `Le atiende ${o.nombre}, ${o.detalle}: ${AD.fmt(o.whatsapp)}.`;
    enlace();
  }
  /* url: enlace de WhatsApp con el mensaje; de: nombre del botón o página, para las estadísticas */
  function preguntar(url, de) {
    texto = new URL(url).searchParams.get('text') || ''; desde = de;
    $('empN').value = r.empresa; pintar(); caja.showModal();
    (caja.querySelector('[name=emp]:checked') || caja.querySelector('[name=emp]')).focus();
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="https://wa.me/"]'); if (!a || 'directo' in a.dataset) return;
    e.preventDefault(); e.stopPropagation(); preguntar(a.href, AD.desde(a));
  }, true);
  caja.addEventListener('change', e => { if (e.target.name === 'emp') { r.tipo = e.target.value; pintar(); } });
  $('empN').addEventListener('input', e => { r.empresa = e.target.value; $('empM').textContent = ''; enlace(); });
  $('empF').addEventListener('submit', e => { e.preventDefault(); $('empW').click(); });
  $('empW').addEventListener('click', e => {
    const f = falta(); if (f) { e.preventDefault(); $('empM').textContent = f; (r.tipo ? $('empN') : caja.querySelector('[name=emp]')).focus(); return; }
    try { localStorage.setItem(CLAVE, JSON.stringify(r)); } catch (x) {}
    setTimeout(() => caja.close());
  });
  $('empX').addEventListener('click', () => caja.close());
  caja.addEventListener('click', e => { if (e.target === caja) caja.close(); });
  return {preguntar};
})();
