/* AD NAT · páginas de llantas/ y marcas/: deja a la vista solo lo que se vende en el país elegido.
   Si allá no hay nada de la página, la muestra completa y avisa en qué países se vende. */
{
const LETRA = {cr: 'c', ni: 'n', gt: 'g', pa: 'p'}, {$, C} = AD, main = document.querySelector('main');
/* filtro por tipo de las páginas de marca: los tipos marcados van en la dirección, #llantas-auto,llantas-suv */
const fil = $('fil');
let tipos = location.hash.slice(1).split(',').filter(Boolean);
const filtrar = () => {
  const botones = [...fil.querySelectorAll('[data-t]:not([data-t=""])')].filter(b => !b.hidden), ids = botones.map(b => b.dataset.t), ver = tipos.filter(t => ids.includes(t));
  fil.hidden = ids.length < 2;
  fil.querySelector('[data-t=""]').setAttribute('aria-pressed', !ver.length);
  botones.forEach(b => b.setAttribute('aria-pressed', ver.includes(b.dataset.t)));
  /* en el celular cada fila se desliza: deja a la vista el tipo marcado */
  const b = botones.find(b => ver.includes(b.dataset.t)), fila = b && b.parentNode;
  if (b) { const f = fila.getBoundingClientRect(), r = b.getBoundingClientRect(); if (r.left < f.left || r.right > f.right) fila.scrollLeft += r.left - f.left - 16; }
  if (ver.length) main.querySelectorAll('[data-s]').forEach(s => { if (!ver.includes(s.dataset.s)) s.hidden = true; });
};
const pintar = () => {
  const l = LETRA[AD.cty], hay = main.dataset.paises.includes(l);
  main.querySelectorAll('[data-p]').forEach(e => { e.hidden = hay && !e.dataset.p.includes(l); });
  if (fil) filtrar();
  main.querySelectorAll('[data-add]').forEach(b => {
    const r = JSON.parse(b.dataset.add), n = COT.tiene(r.i);
    b.hidden = !r.p.includes(l); b.classList.toggle('si', !!n); b.textContent = n ? `En su lista (${n})` : 'Agregar a la lista';
    b.setAttribute('aria-label', `${b.textContent}: ${r.n} ${r.t}`);
  });
  main.querySelectorAll('.cbt').forEach(b => b.setAttribute('aria-pressed', b.dataset.ir === AD.cty));
  $('otro').hidden = hay;
  $('otro').innerHTML = hay ? '' : `<p>No está en ${C[AD.cty]}. Se vende en:</p><div class="pgs">${Object.keys(C).filter(c => main.dataset.paises.includes(LETRA[c])).map(c => `<button type="button" data-ir="${c}">${C[c]}</button>`).join('')}</div>`;
};
main.addEventListener('click', e => { const b = e.target.closest('[data-ir]'); if (b) { $('country').value = b.dataset.ir; $('country').dispatchEvent(new Event('change')); } });
main.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; const r = JSON.parse(b.dataset.add); if (COT.tiene(r.i)) COT.abrir(); else COT.agregar(r); });
if (fil) fil.addEventListener('click', e => {
  const b = e.target.closest('[data-t]'); if (!b) return;
  tipos = b.dataset.t ? [b.dataset.t] : [];
  history.replaceState(null, '', location.pathname + location.search + (tipos.length ? '#' + tipos : ''));
  pintar();
});
document.addEventListener('cotizacion', pintar);
document.addEventListener('pais', pintar);
pintar();
}
