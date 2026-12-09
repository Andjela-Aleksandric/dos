/* Dopune lekcija, polja teorija, formule [[naziv, formula, napomena]] i citanje [stavke].
   Sadržaj svake lekcije stoji u lekcije/<id>.js i dopunjuje ovaj objekat kad se lekcija otvori. Ključ je sourceKey dela lekcije. */
const dopuna = {};


/* Prelazi sekcija pri ulasku u vidno polje. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, {rootMargin: '0px 0px 40px 0px', threshold: 0});
  const watch = root => {
    root.querySelectorAll?.('.pg-step:not([data-rv]), .pg-case:not([data-rv]), .pg-extra-example:not([data-rv]), .pg-reading:not([data-rv])').forEach(el => {
      el.dataset.rv = '1';
      if (reduce) el.classList.add('is-in'); else io.observe(el);
    });
  };
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && watch(n)))).observe(document.documentElement, {childList: true, subtree: true});
  document.addEventListener('DOMContentLoaded', () => watch(document));
})();
