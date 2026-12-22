/* AD NAT · país, WhatsApp y menú, compartidos por todas las páginas. Los números están en js/config.js */
const AD = (() => {
  const C = {cr: 'Costa Rica', ni: 'Nicaragua', gt: 'Guatemala', pa: 'Panamá'};
  const WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const $ = i => document.getElementById(i);
  // sin elección guardada, el país sale de la zona horaria del dispositivo
  let cty = 'cr';
  try { cty = {'America/Managua': 'ni', 'America/Guatemala': 'gt', 'America/Panama': 'pa'}[Intl.DateTimeFormat().resolvedOptions().timeZone] || 'cr'; } catch (e) {}
  try { const s = localStorage.getItem('adnat-country'); if (C[s]) cty = s; } catch (e) {}
  const num = c => (CONFIG.whatsapp[c] || CONFIG.whatsapp.cr || '').replace(/\D/g, '');
  const fmt = n => n ? '+' + n.slice(0, 3) + ' ' + n.slice(3, 7) + '-' + n.slice(7) : '';
  const wa = (msg, c = cty) => 'https://wa.me/' + num(c) + '?text=' + encodeURIComponent(msg);
  // marcas del país elegido (js/config.js): de una o varias líneas, o todas
  const marcas = (...seg) => { const m = MARCAS_PAIS[cty]; return [...new Set((seg.length ? seg : Object.keys(m)).flatMap(s => m[s] || []))]; };
  const logo = b => !CON_LOGO.includes(b) ? `<span class="nom">${MARCAS[b]}</span>` : `<img src="img/b-${b}.webp" alt="${MARCAS[b]}" loading="lazy">`;
  // logos primero; las marcas sin logo van en una sola línea de texto
  const marcasLn = (list, f = logo) => { const n = list.filter(b => !CON_LOGO.includes(b)); return n.length < 3 ? [list.map(f).join(''), ''] : [list.filter(b => CON_LOGO.includes(b)).map(f).join(''), n.map(b => MARCAS[b]).join(', ')]; };
  const paint = () => document.querySelectorAll('.wa-link').forEach(a => a.href = wa(a.dataset.msg + ' (' + C[cty] + ')'));
  $('country').innerHTML = Object.entries(C).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
  $('country').value = cty;
  $('country').addEventListener('change', e => {
    cty = e.target.value; try { localStorage.setItem('adnat-country', cty); } catch (x) {}
    paint(); document.dispatchEvent(new Event('pais'));
  });
  const menu = open => { document.body.classList.toggle('open', open); $('burger').setAttribute('aria-expanded', open); };
  $('burger').addEventListener('click', () => menu(!document.body.classList.contains('open')));
  $('nav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  if ($('yr')) $('yr').textContent = new Date().getFullYear();
  // pie de página: un WhatsApp por país, según js/config.js
  if ($('tels')) $('tels').innerHTML = Object.keys(C).filter(c => CONFIG.whatsapp[c]).map(c => `<a target="_blank" rel="noopener" href="${wa('Hola AD NAT, escribo desde ' + C[c] + '.', c)}">${WA}<span><b>${C[c]}</b>${fmt(num(c))}</span></a>`).join('');
  paint();
  /* estadísticas: medir('Evento', {dato: 'valor'}) agrega solo el país elegido. Nunca enviar nombres, teléfonos ni el texto de los mensajes.
     Cada evento y cada dato cuentan para el límite mensual del plan gratis de Umami. */
  const mide = CONFIG.estadisticas?.id && CONFIG.estadisticas.sitios.includes(location.hostname), cola = [], ruta = location.pathname.replace(/index\.html$/, '');
  const enviar = f => { if (window.umami) f(); else cola.push(f); };
  const medir = (evento, datos) => { if (!mide) return; const d = {...datos, pais: C[cty]}; enviar(() => umami.track(p => ({...p, url: ruta, name: evento, data: d}))); };
  if (mide) {
    // la visita se envía a mano: el buscador cambia la dirección con cada letra y contaría visitas de más
    enviar(() => umami.track(p => ({...p, url: ruta})));
    const s = document.createElement('script');
    s.src = 'https://cloud.umami.is/script.js'; s.async = true; s.dataset.websiteId = CONFIG.estadisticas.id; s.dataset.autoTrack = 'false';
    s.onload = () => { if (window.umami) cola.splice(0).forEach(f => f()); };
    document.head.append(s);
  }
  // todo enlace a WhatsApp se cuenta solo, con el título de la página o ficha donde está
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="https://wa.me/"]'); if (a) medir('WhatsApp', {desde: a.id === 'cotW' ? 'Lista de cotización' : document.title.replace(/ · AD NAT$/, '')}); });
  return {C, WA, $, esc, num, fmt, wa, medir, paint, marcas, logo, marcasLn, get cty() { return cty; }};
})();
