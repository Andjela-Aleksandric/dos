/* Spisak skripti kursa. Učitava se u zaglavlju, pre stilova, pa skripte lekcije sa adrese
   počinju da stižu zajedno sa CSS-om, a ne tek kada ucitaj.js dođe na red. Izvršava ih i
   dalje ucitaj.js, istim redom kao pre, ovde se samo najavljuju pregledaču. */
(function () {
  const ver = (document.currentScript?.src.split('?')[1]) || '';
  const SADRZAJ = ['hover.js', 'stari-pomocnici.js', 'curriculum.js',
    'trzista.js', 'nastava.js', 'formule-tex.js', 'program-lekcije.js', 'lekcije.js', 'slucaj-vizual.js', 'program.js', 'primeri.js', 'app.js'];
  // skripte koje trebaju samo pojedinim lekcijama, uz sadržaj same lekcije iz lekcije/<id>.js
  const DODACI = {
    backtest: ['technical-lab.js', 'strategije.js', 'podaci/spy-t11.js', 'podaci/ohlcv-spy.js', 'lekcija-backtest.js'],
    indikatori: ['technical.js', 'technical-lab.js', 'strategije.js', 'vizual-indikatori.js'],
    statistika: ['technical-lab.js', 'python-lab.js', 'podaci/prinosi-spy.js'], pretprocesiranje: ['technical-lab.js', 'python-lab.js', 'podaci/prinosi-spy.js', 'podaci/ohlcv-spy.js'],
    svece: ['technical-lab.js'], izvestaji: ['fundamentals.js', 'synthesis.js'],
    sentiment: ['synthesis.js'], rizik: ['synthesis.js'],
    optimizacija: ['strategije.js', 'podaci/ohlcv-spy.js', 'podaci/spy-t12.js', 'podaci/strategije-seminar.js', 'podaci/strategije-serije.js', 'lekcija-optimizacija.js']
  };
  const GRUPE = {};
  window.kursMeta.forEach(({id}) => { GRUPE[id] = [...(DODACI[id] || []), 'lekcije/' + id + '.js']; });
  const pocetna = h => !h || /^(kurs|materijali|putanja|sadrzaj|pocetna)$/.test(h.split('/')[0]);
  window.kursSkripte = {ver, SADRZAJ, GRUPE, pocetna};

  const h = location.hash.slice(1);
  if (pocetna(h)) return;
  [...SADRZAJ, ...(GRUPE[h.split('/')[0]] || [])].forEach(f => {
    const l = document.createElement('link');
    l.rel = 'preload'; l.as = 'script'; l.href = f + (ver ? '?' + ver : '');
    document.head.append(l);
  });
})();
