/* Putanja kroz plan predmeta, mapa znanja i kratko ponavljanje.
   Sve se čuva samo u localStorage ovog pregledača. */
(function () {
  const KEY = 'ip-napredak-v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {open: {}, done: {}}; } catch { return {open: {}, done: {}}; } };
  const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
  const H = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  // Redosled prati nedelje predmeta. V1 nema sadržaj, a V5 do V10 su na predmetu rađeni u MQL4,
  // pa ovde vode na iste pojmove obrađene bez tog jezika.
  const PLAN = [
    ['P1', 'Uvodni čas', ['uvod/c1', 'uvod/c2']],
    ['P2', 'Statistička analiza', ['statistika/c1', 'statistika/c2', 'statistika/c3', 'statistika/c4']],
    ['V2', 'Python, uvod i statistika', ['statistika/c5']],
    ['P3', 'Pretprocesiranje podataka', ['pretprocesiranje/c1', 'pretprocesiranje/c2', 'pretprocesiranje/c3', 'pretprocesiranje/c4']],
    ['V3', 'Python, pretprocesiranje', ['pretprocesiranje/c5']],
    ['P4', 'Finansijska tržišta, novac i berza', ['trzista/c1', 'trzista/c2']],
    ['V4', 'Strategija zasnovana na statistici', ['backtest/c1', 'backtest/c2']],
    ['P5', 'Učesnici i monetarni sistem', ['trzista/c3', 'trzista/c4']],
    ['V5', 'FOREX i vrste naloga', ['trzista/c5', 'trzista/c6']],
    ['P6', 'Algoritamsko trgovanje', ['algoritamsko/c1']],
    ['V6', 'Testiranje i model izvršenja', ['algoritamsko/c2']],
    ['P7', 'Candlestick obrasci', ['svece/c1', 'svece/c2', 'svece/c3', 'svece/c4', 'svece/c5', 'svece/c6']],
    ['V7', 'Skener obrazaca', ['svece/c7']],
    ['P8', 'Tehnički indikatori', ['indikatori/c1', 'indikatori/c2', 'indikatori/c3', 'indikatori/c4', 'indikatori/c5', 'indikatori/c6']],
    ['V8', 'Presek proseka, Envelope i Stochastic', ['indikatori/c7']],
    ['P9', 'Fundamentalna analiza', ['izvestaji/c1', 'izvestaji/c2', 'izvestaji/c3', 'izvestaji/c4', 'izvestaji/c5', 'izvestaji/c6', 'izvestaji/c7']],
    ['', 'Dodatno · plan trgovine i rizik', ['rizik/c1', 'rizik/c2', 'rizik/c3']],
    ['V9', 'Kompletna strategija', ['optimizacija/c1']],
    ['P10', 'Analiza sentimenta', ['sentiment/c1', 'sentiment/c2', 'sentiment/c3', 'sentiment/c4']],
    ['V10', 'Optimizacija dva parametra', ['optimizacija/c3']],
    ['P11', 'Merenje performansi', ['backtest/c4']],
    ['V11', 'Python, strategije', ['backtest/c3']],
    ['P12', 'Strategije', ['optimizacija/c4']],
    ['V12', 'Python, optimizacija', ['optimizacija/c2']],
    ['P13', 'Dokumentacija', ['dokumentacija/c1']],
    ['V13', 'Dokumentacija', ['dokumentacija/c1']]
  ];

  const CONCEPTS = {
    'shift-lookahead': 'Pomeranje pozicije i podatak iz budućnosti',
    'troskovi': 'Troškovi i broj promena pozicije',
    'rf-kamata': 'Pretpostavke testa o kamati i dividendama',
    'filter-trenda': 'Filter trenda SMA(200)',
    'raspodela-prinosa': 'Raspodela prinosa i debeli repovi',
    'sharpe': 'Šarpov racio',
    'ttest': 't-test razlike prema Kupi i drži',
    'trening-test': 'Podela na trening i test',
    'pristrasnost-izbora': 'Izbor najboljeg od mnogo pokušaja',
    'plato': 'Plato i usamljeni vrh na mapi parametara',
    'spirman': 'Rang na treningu i rang na testu',
    'genetski': 'Genetski algoritam',
    'walk-forward': 'Walk-forward provera'
  };
  let pitanjaUcitana = false;
  const STATES = {razumem: 'razumem', vezbam: 'vežbam', upoznata: 'upoznata', jos: 'još ne'};

  function stateOf(keys, d) {
    if (keys.every(k => d.done[k])) return 'procitano';
    if (keys.some(k => d.open[k] || d.done[k])) return 'zapoceto';
    return 'novo';
  }

  function allQuestions() {
    const out = [];
    [window.lekcijaBacktest, window.lekcijaOptimizacija].filter(Boolean).forEach(l => [...l.qA, ...l.qB].forEach(q => out.push(q)));
    return out;
  }

  function renderPath() {
    const d = load(), kn = lk.loadKnowledge();
    const items = PLAN.map(([lbl, name, keys]) => {
      const st = stateOf(keys, d);
      const sr = st === 'procitano' ? 'pročitano' : st === 'zapoceto' ? 'započeto' : 'nije otvoreno';
      return `<li><a href="#${keys[0]}" data-stanje="${st}"><span class="putanja-oznaka">${H(lbl || '+')}</span><span class="putanja-naziv">${H(name)}</span><span class="putanja-stanje" role="img" aria-label="${sr}"></span></a></li>`;
    }).join('');
    const concepts = Object.entries(CONCEPTS).map(([k, label]) => { const s = lk.conceptState(kn[k]); return `<li data-s="${s}">${H(label)} <span class="sr-only">, ${STATES[s]}</span></li>`; }).join('');

    // kratko ponavljanje posle pauze od bar dva dana
    let review = '';
    const now = Date.now(), last = d.lastVisit || now;
    const weak = Object.entries(kn).filter(([, s]) => lk.conceptState(s) === 'vezbam').map(([k]) => k);
    if (now - last > 2 * 864e5 && weak.length) {
      // pitanja su u skriptama lekcija, pa ih po potrebi prvo učitavamo
      if (!pitanjaUcitana && window.ipUcitaj) {
        pitanjaUcitana = true;
        Promise.all([ipUcitaj(), ipGrupa('backtest'), ipGrupa('optimizacija')]).then(() => { const m = document.querySelector('#putanja'); if (m) { m.outerHTML = renderPath(); bindHome(); } });
      }
      const qs = allQuestions().filter(q => (q.concepts || []).some(c => weak.includes(c))).slice(0, 3);
      if (qs.length) review = `<div class="ponavljanje"><h3>Kratko ponavljanje</h3><p class="putanja-uvod">Od poslednje posete prošlo je više od dva dana, a ovi pojmovi su vam ostali u stanju „vežbam“.</p>${lk.questions('ponavljanje', qs)}</div>`;
    }
    return `<section class="putanja" id="putanja" aria-labelledby="putanja-t">
      <h2 id="putanja-t">Putanja kroz predmet</h2>
      <p class="putanja-uvod">Predavanja su označena slovom P, a vežbe slovom V, istim redom kao u planu predmeta. Krug je pun kada pročitate sve delove do kraja.</p>
      <ol class="putanja-grid">${items}</ol>
      ${review}
      <div class="mapa"><h3>Mapa znanja</h3><ul>${concepts}</ul>
        <p class="mapa-legenda"><span>Zeleno znači razumem.</span><span>Zlatni okvir znači vežbam.</span><span>Pun okvir znači upoznata.</span><span>Tanak okvir znači još ne.</span></p></div>
      <div class="putanja-dno"><span>Napredak se čuva samo u ovom pregledaču, na ovom uređaju. Nema naloga ni slanja podataka.</span>
        <button type="button" class="dugme-tiho" data-obrisi>Obriši moj napredak</button></div>
      <div class="qr-blok"><img src="qr.svg" alt="QR kod sa adresom sajta" width="132" height="132"><p>Adresa kursa <strong>andjela-aleksandric.github.io/dos</strong> Posle prve posete sajt radi i bez interneta i može da se instalira na telefon ili laptop.</p></div>
    </section>`;
  }

  function mountHome() {
    const main = document.getElementById('sadrzaj');
    if (!main || !main.querySelector('#materijali') || main.querySelector('#putanja')) return;
    main.insertAdjacentHTML('afterbegin', renderPath());
    bindHome();
  }
  function bindHome() {
    const main = document.getElementById('sadrzaj');
    lk.bindQuestions(main.querySelector('#putanja'));
    main.querySelector('[data-obrisi]').addEventListener('click', () => {
      if (!confirm('Obrisati sav napredak i odgovore sačuvane u ovom pregledaču?')) return;
      try {
        localStorage.removeItem(KEY);
        localStorage.removeItem('ip-znanje-v1');
        localStorage.removeItem('investicioni-praktikum-course-v2');
      } catch {}
      main.querySelector('#putanja').outerHTML = renderPath();
      bindHome();
    });
  }

  // Deo je otvoren kada se prikaže, a pročitan kada student stigne do dugmadi na njegovom kraju.
  let io = null;
  function trackLesson() {
    const d = load();
    const key = location.hash.slice(1).split('/').slice(0, 2).join('/');
    const sec = document.querySelector('.lesson-chapter:not([hidden])');
    if (!sec) return;
    const k = sec.dataset.chapter || key;
    d.open[k] = d.open[k] || Date.now();
    save(d);
    io?.disconnect();
    const end = sec.querySelector('.chapter-actions') || sec.lastElementChild;
    if (!end || !('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { const x = load(); x.done[k] = x.done[k] || Date.now(); save(x); io.disconnect(); }
    });
    io.observe(end);
  }

  function onRoute() {
    setTimeout(() => {
      mountHome(); trackLesson();
      const pd = document.getElementById('print-dno');
      if (pd) pd.textContent = 'Lekcija je odštampana sa adrese ' + location.href + ' · Dinamika organizacionih sistema, Katedra za upravljanje sistemima';
    }, 0);
  }
  addEventListener('hashchange', onRoute);
  addEventListener('DOMContentLoaded', () => {
    onRoute();
    // vreme poslednje posete se upisuje tek kada student napusti stranicu, da ponavljanje vidi prethodnu posetu
    addEventListener('pagehide', () => { const d = load(); d.lastVisit = Date.now(); save(d); });
  });
  document.addEventListener('ip-tema', onRoute);
  document.addEventListener('ip-ucitano', onRoute);

  window.ipNapredak = {PLAN, CONCEPTS, load, save, renderPath};
})();
