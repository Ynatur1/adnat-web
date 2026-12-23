/* AD NAT · páginas de llantas/ y marcas/: deja a la vista solo lo que se vende en el país elegido.
   Si allá no hay nada de la página, la muestra completa y avisa en qué países se vende. */
{
const LETRA = {cr: 'c', ni: 'n', gt: 'g', pa: 'p'}, {$, C} = AD, main = document.querySelector('main');
const pintar = () => {
  const l = LETRA[AD.cty], hay = main.dataset.paises.includes(l);
  main.querySelectorAll('[data-p]').forEach(e => { e.hidden = hay && !e.dataset.p.includes(l); });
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
document.addEventListener('cotizacion', pintar);
document.addEventListener('pais', pintar);
pintar();
}
