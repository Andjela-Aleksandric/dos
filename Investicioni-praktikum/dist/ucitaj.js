/* Početna strana učitava samo osnovu. Skripte sa sadržajem lekcija stižu tek kada se
   otvori lekcija ili kada student dodirne link ka njoj, pa prvi prikaz ne čeka ceo kurs. */
(function () {
  const ver = (document.currentScript?.src.split('?')[1]) || '';
  const SADRZAJ = ['hover.js', 'fundamentals.js', 'technical.js', 'technical-lab.js', 'synthesis.js', 'curriculum.js',
    'trzista.js', 'nastava.js', 'program-lekcije.js', 'lekcije.js', 'dopuna-1.js', 'dopuna-2.js', 'dopuna-3.js', 'slucaj-vizual.js',
    'slucaj-1.js', 'slucaj-2.js', 'slucaj-3.js', 'slucaj-tok.js', 'program.js', 'praksa.js', 'app.js'];
  // skripte koje trebaju samo pojedinim lekcijama
  const GRUPE = {
    backtest: ['python-lab.js', 'strategije.js', 'podaci/spy-t11.js', 'lekcija-backtest.js'],
    indikatori: ['strategije.js', 'vizual-indikatori.js'],
    statistika: ['python-lab.js'], pretprocesiranje: ['python-lab.js'], optimizacija: ['python-lab.js']
  };
  const stanje = {};
  function dodaj(lista) {
    const nove = lista.filter(f => !stanje[f]);
    nove.forEach((f, i) => {
      stanje[f] = new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = f + (ver ? '?' + ver : '');
        s.async = false; // redosled izvršavanja ostaje isti kao u spisku
        s.onload = res; s.onerror = rej;
        document.head.append(s);
      });
    });
    return Promise.all(lista.map(f => stanje[f]));
  }
  let obecanje = null;
  const ucitaj = () => obecanje || (obecanje = dodaj(SADRZAJ));
  // Vraća obećanje ako lekciji još nešto nedostaje, a null ako je sve tu.
  window.ipGrupa = id => { const g = GRUPE[id]; if (!g || g.every(f => stanje[f]?.gotovo)) return null; return dodaj(g).then(() => g.forEach(f => { stanje[f].gotovo = true; })); };
  window.ipUcitaj = ucitaj;

  const pocetna = h => !h || /^(kurs|materijali|putanja|sadrzaj|pocetna)$/.test(h.split('/')[0]);
  if (pocetna(location.hash.slice(1))) {
    const main = document.getElementById('sadrzaj');
    main.innerHTML = renderMaterialHub();
    renderHeroCandles();
    window.ipPocetna = true;
    const cilj = location.hash.slice(1);
    if (cilj === 'materijali' || cilj === 'putanja') addEventListener('DOMContentLoaded', () => document.getElementById(cilj)?.scrollIntoView({block: 'start', behavior: 'instant'}));
  } else { const g = location.hash.slice(1).split('/')[0]; if (GRUPE[g]) window.ipGrupa(g); ucitaj(); }

  addEventListener('hashchange', () => { if (!pocetna(location.hash.slice(1))) ucitaj(); });
  // čim student krene ka lekciji, skripte počinju da stižu
  const unapred = e => { if (e.target.closest?.('a[href^="#"]:not([href="#materijali"]):not([href="#putanja"])')) ucitaj(); };
  addEventListener('pointerdown', unapred, {passive: true});
  addEventListener('focusin', unapred);
})();
