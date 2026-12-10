/* Sadržaj lekcije koji se učitava tek kad se ona otvori: koraci, simulacije, dopune i slučajevi iz prakse. */
Object.assign(koraci, {
});

/* ===== Simulacije ===== */

/* P12 · Strategija Trend i doji sa podelom na optimizaciju i test */
const pgTDRows = pgForexSeries(2024, 1500, {vol: 0.0009, dojiRate: 0.06});
stepWidgets.trenddoji = {
  render: key => pgShell(key, 'Strategija Trend i doji', 'simulirane cene, optimizacioni i test period', [
    ['range', 'n', 'Period SMA n (nad cenama otvaranja)', 5, 30, 1, 11, 'raw'],
    ['range', 'x', 'Doji tolerancija x, pips', 0, 4, 0.5, 0.5, 'raw'],
    ['range', 'tp', 'Take profit, pips', 10, 100, 5, 50, 'raw'],
    ['range', 'sl', 'Stop loss, pips', 10, 100, 5, 45, 'raw'],
    ['range', 'spread', 'Spred, pips', 0, 3, 0.1, 1.3, 'raw'],
    ['range', 'split', 'Kraj optimizacionog perioda (bar)', 600, 1300, 50, 1000, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Kumulativni rezultat strategije na optimizacionom i test periodu"></canvas>
     ${pgLegend([['Kumulativni rezultat, pips', pgPalette.a], ['Optimizacioni period (osenčeno)', 'rgba(47,134,196,.35)'], ['Cena u pozadini (skalirano)', '#cfdbe4']])}
     <div class="table-wrap" data-t></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const cfg = {rule: 'trenddoji', n: s.n, x: s.x, tp: s.tp, sl: s.sl, spread: s.spread};
    const tr = pgRunStrategy(pgTDRows, cfg, 0, s.split), te = pgRunStrategy(pgTDRows, cfg, s.split, pgTDRows.length);
    const trEnd = tr.equity[s.split - 1] ?? 0;
    const eq = pgTDRows.map((_, i) => i < s.split ? tr.equity[i] : (te.equity[i] ?? 0) + trEnd);
    const price = pgTDRows.map(r => r[3]), pmin = Math.min(...price), pmax = Math.max(...price), emin = Math.min(...eq.filter(Number.isFinite)), emax = Math.max(...eq.filter(Number.isFinite));
    const pScaled = price.map(p => emin + (p - pmin) / (pmax - pmin) * ((emax - emin) || 1));
    pgChart(root.querySelector('[data-c]'), {height: 300, n: pgTDRows.length, shade: {from: 0, to: s.split - 1}, panels: [{label: 'Kumulativno, pips', lines: [{values: pScaled, color: '#cfdbe4', width: 1, name: 'Cena (skalirano)'}, {values: eq, color: pgPalette.a, width: 2, name: 'Kumulativno, pips'}], hlines: [{y: 0}]}]});
    const a = pgMetrics(tr.trades), b = pgMetrics(te.trades);
    const row = (name, m) => `<tr><th scope="row">${name}</th><td>${m.n}</td><td>${num(Math.round(m.net))}</td><td>${pgPF(m.pf)}</td><td>${pgPct(m.win, 0)}</td><td>${pgPct(m.mddPct, 2)}</td></tr>`;
    root.querySelector('[data-t]').innerHTML = `<table><thead><tr><th scope="col">Period</th><th scope="col">Naloga</th><th scope="col">Profit, USD (1 lot)</th><th scope="col">Profitni faktor</th><th scope="col">Uspešnost</th><th scope="col">Drawdown %</th></tr></thead><tbody>${row('Optimizacija (1-' + s.split + ')', a)}${row('Test (' + (s.split + 1) + '-' + pgTDRows.length + ')', b)}</tbody></table>`;
    root.querySelector('[data-f]').textContent = (a.n < 30 || b.n < 30 ? 'U jednom od perioda ima manje od 30 naloga, pa je rezultat pod snažnim uticajem slučaja. ' : '') +
      `BUY pozicija se otvara kada je SMA(${s.n}) nad otvaranjima tekućeg bara manji od SMA pre 5 barova i kada je prethodni bar doji sa tolerancijom od ${pgFix(s.x, 1)} pipsa, dok je pravilo za SELL simetrično. Strategija drži najviše jednu poziciju od 1 lota, odnosno 10 USD po pipsu, izlazi na TP ili SL i zatvara preostalu poziciju na kraju prozora.`;
  })
};

/* V10 · Optimizacija dva parametra i provera na testu */
stepWidgets.optimizacija2d = {
  render: key => `<section class="ta-lab pg-lab" id="pg-${key}">
    <div class="ta-heading"><h3>Mapa optimizacije TP × SL</h3><span>simulirane cene, optimizacija bez curenja</span></div>
    <div class="pg-controls">${[['select', 'metric', 'Kriterijum', [['net', 'Profit'], ['pf', 'Profitni faktor'], ['dd', 'Drawdown % (manje je bolje)'], ['n', 'Broj naloga']], 'net'], ['range', 'n', 'SMA period n (fiksno)', 5, 30, 1, 11, 'raw'], ['range', 'x', 'Doji tolerancija x (fiksno)', 0, 4, 0.5, 0.5, 'raw']].map(pgControl).join('')}</div>
    <p class="micro">Kliknite polje da izaberete kombinaciju. Mreža obuhvata TP i SL od 20 do 100 pipsa sa korakom 10 (9 × 9 = 81 backtest) na optimizacionom periodu od bara 1 do bara 1000.</p>
    <div class="pg-heatwrap"><div class="pg-heat" data-heat role="grid" aria-label="Rezultati optimizacije TP i SL"></div></div>
    <div class="ta-controls"><button type="button" class="cta" data-reveal>Zamrznite izbor i pokrenite test</button></div>
    <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>
  </section>`,
  bind: key => {
    const vals = [20, 30, 40, 50, 60, 70, 80, 90, 100];
    let pick = null, revealed = false, cache = null;
    const root = byId('pg-' + key);
    const compute = s => {
      const sig = s.n + '/' + s.x;
      if (cache?.sig === sig) return cache;
      const grid = vals.map(sl => vals.map(tp => {
        const cfg = {rule: 'trenddoji', n: s.n, x: s.x, tp, sl, spread: 1.3};
        return {tp, sl, train: pgMetrics(pgRunStrategy(pgTDRows, cfg, 0, 1000).trades), test: null, cfg};
      }));
      cache = {sig, grid}; return cache;
    };
    const metricOf = (m, k) => k === 'net' ? m.net : k === 'pf' ? (m.pf === Infinity ? 5 : m.pf) : k === 'dd' ? m.mddPct * 100 : m.n;
    const cleanup = pgWire(key, (r, s) => {
      const {grid} = compute(s);
      const flat = grid.flat().map(c => metricOf(c.train, s.metric)).filter(Number.isFinite);
      const mn = Math.min(...flat), mx = Math.max(...flat);
      const best = grid.flat().reduce((a, c) => { const v = metricOf(c.train, s.metric); return (s.metric === 'dd' ? v < a.v : v > a.v) ? {v, c} : a; }, {v: s.metric === 'dd' ? Infinity : -Infinity, c: null}).c;
      r.querySelector('[data-heat]').innerHTML = `<div class="pg-heat-corner">SL ↓ / TP →</div>${vals.map(v => `<div class="pg-heat-h">${v}</div>`).join('')}${grid.map((rowCells, i) => `<div class="pg-heat-h">${vals[i]}</div>${rowCells.map((c, j) => {
        const v = metricOf(c.train, s.metric);
        const sel = pick && pick[0] === i && pick[1] === j;
        return `<button type="button" class="pg-cell${sel ? ' sel' : ''}${c === best ? ' best' : ''}" data-cell="${i},${j}" style="background:${pgHeat(v, mn, mx, s.metric === 'dd')}" title="TP ${c.tp}, SL ${c.sl}, vrednost ${pgFix(v, 2)}">${s.metric === 'net' ? pgFix(v / 1000, 1) + 'k' : pgFix(v, s.metric === 'n' ? 0 : 1)}</button>`;
      }).join('')}`).join('')}`;
      r.querySelectorAll('[data-cell]').forEach(b => b.addEventListener('click', () => {
        if (revealed) return;
        pick = b.dataset.cell.split(',').map(Number); r.querySelector('[data-k="metric"]').dispatchEvent(new Event('input'));
      }));
      const chosen = pick ? grid[pick[0]][pick[1]] : best;
      const neigh = []; const [pi, pj] = pick || [grid.findIndex(rw => rw.includes(best)), grid.find(rw => rw.includes(best)).indexOf(best)];
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = grid[pi + a]?.[pj + b]; if (c) neigh.push(c.train.net); }
      const items = [['Izabrano', 'TP ' + chosen.tp + ' / SL ' + chosen.sl], ['Profit na optimizaciji', num(Math.round(chosen.train.net)) + ' USD'], ['PF na optimizaciji', pgPF(chosen.train.pf)], ['Naloga', String(chosen.train.n)], ['Prosek profita 3×3 suseda', num(Math.round(pgMean(neigh))) + ' USD']];
      if (revealed) {
        chosen.test = chosen.test || pgMetrics(pgRunStrategy(pgTDRows, chosen.cfg, 1000, pgTDRows.length).trades);
        items.push(['Profit na testu', num(Math.round(chosen.test.net)) + ' USD', chosen.test.net < 0 ? 'neg' : 'pos'], ['PF na testu', pgPF(chosen.test.pf)], ['Naloga na testu', String(chosen.test.n)]);
      }
      r.querySelector('[data-read]').innerHTML = pgReadout(items);
      const profitable = grid.flat().filter(c => c.train.net > 0).length;
      r.querySelector('[data-f]').textContent = revealed
        ? 'Test je otkriven za unapred zamrznutu kombinaciju. Ako je pad rezultata sa optimizacionog na test period veliki, izbor je verovatno prilagođen šumu. Za novi izbor promenite n ili x, imajući na umu da je ovaj test period time već iskorišćen.'
        : `${profitable} od 81 kombinacija je profitabilno na optimizacionom periodu. Kada isprobamo mnogo kombinacija, najbolja će izgledati dobro i slučajno. Birajte polje okruženo dobrim susedima (stabilan plato), a ne izolovan vrh.`;
    });
    root.querySelector('[data-reveal]').addEventListener('click', e => {
      revealed = !revealed; e.currentTarget.textContent = revealed ? 'Novi izbor (sakrijte test)' : 'Zamrznite izbor i pokrenite test';
      root.querySelector('[data-k="metric"]').dispatchEvent(new Event('input'));
    });
    root.querySelector('[data-k="n"]').addEventListener('input', () => { revealed = false; pick = null; root.querySelector('[data-reveal]').textContent = 'Zamrznite izbor i pokrenite test'; });
    root.querySelector('[data-k="x"]').addEventListener('input', () => { revealed = false; pick = null; root.querySelector('[data-reveal]').textContent = 'Zamrznite izbor i pokrenite test'; });
    return cleanup;
  }
};

/* Delovi 2 i 4. Prikazi sa SPY podacima iz lekcija-optimizacija.js */
const optFig = (ime, id) => ({
  render: () => lk.figure(window.lekcijaOptimizacija.specs[ime]),
  bind: () => { const c = lk.bind(id); lk.renderTex(byId('fig-' + id)); return c; }
});
stepWidgets.opMapa = optFig('fig1', 'op-mapa');
stepWidgets.opProzor = optFig('fig2', 'op-prozor');
stepWidgets.opSreca = optFig('fig3', 'op-sreca');
stepWidgets.opGenetski = optFig('fig4', 'op-genetski');
stepWidgets.opWf = optFig('fig5', 'op-wf');

/* ===== Dopune ===== */
Object.assign(dopuna, {
});

/* ===== Slučajevi iz prakse ===== */
/* ===== Četiri početne strategije, svaka sa istom strukturom ===== */
Object.assign(koraci, {
  'p12-s1': {
    theory: [
      "Prost pokretni prosek (SMA, simple moving average) od n dana je **aritmetička sredina poslednjih n zatvaran**ja, pa brzi prosek sa kratkim prozorom prati nedavne cene, dok spori prosek sa dugim prozorom prati dugoročni smer.",
      "**Pravilo kupuje** kada brzi prosek pređe iznad sporog (presek naviše, crossover), a izlazi u gotovinu kada brzi prosek padne ispod sporog.",
      "Brzi prosek iznad sporog znači da su nedavne cene više od dugoročnog proseka, što tumačimo kao **uzlazni tr**end, slično kao kada je prosek vaših ocena u poslednjem mesecu veći od proseka cele godine, pa znate da napredujete.",
      "Slabost pravila je **bočno tržište**, jer se tada linije stalno seku i stvaraju lažne signale, a svaki od njih plaća trošak.",
      "Presek pokretnih proseka je **jedno od najčešće proučavanih pravila**, a par 20 i 100 ovde je izabran kao pregledan primer za učenje."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikator', 'Prost pokretni prosek (eng. Simple Moving Average, SMA) zatvaranja, brzi SMA(b) i spori SMA(s), b < s'],
        ['Ulaz', 'SMA(b) > SMA(s) na zatvaranju dana t, kupovina dana t + 1'],
        ['Izlaz', 'SMA(b) ≤ SMA(s) na zatvaranju dana t, izlazak dana t + 1'],
        ['Pozicija', '1 (držite SPY) ili 0 (gotovina), bez kratke prodaje i poluge'],
        ['Početni parametri', 'b = 20, s = 100'],
        ['Parametri za optimizaciju', 'b od 5 do 50 sa korakom 5, s od 50 do 200 sa korakom 25']
      ]
    },
    formulas: [
      ['Prost pokretni prosek', 'SMA(n) na t = (C(t) + C(t − 1) + … + C(t − n + 1)) / n'],
      ['Signal', 'signal(t) = 1 ako SMA(b) na t > SMA(s) na t, inače 0'],
      ['Pozicija', 'poz(t) = signal(t − 1)', 'pomeranje za jedan dan']
    ],
    exampleIntro: ["Presek proseka SMA(20) i SMA(100) na SPY."],
    guided: [
      ['Izračunajte SMA(20) zatvaranja.', 'Za svaki dan uzmite poslednjih 20 zatvaranja i podelite zbir sa 20.'],
      ['Izračunajte SMA(100) zatvaranja.', 'Isto sa 100 zatvaranja. Prvih 99 dana nema sporog proseka, pa nema signala.'],
      ['Odredite signal.', 'Signal je 1 kada je SMA(20) veći od SMA(100), a 0 inače.'],
      ['Pomerite signal za jedan dan.', 'Na zatvaranju dana t znate samo cene do tog dana, pa se pozicija menja tek dana t + 1.'],
      ['Obračunajte neto prinos.', 'Pozicija puta dnevni prinos SPY, uz oduzimanje 0.1% pri svakoj promeni pozicije.'],
      ['Uporedite sa Kupi i drži.', 'Pogledajte tabelu ispod simulacije. Prinos je manji, ali je najveći pad blaži.'],
      ['Zapišite parametre.', 'Brzi 20 i spori 100 su početni parametri, a druge vrednosti isprobavamo tek u poglavlju o optimizaciji.']
    ],
    experiment: [
      'Pomerajte Dan t unapred i pratite kada se brzi prosek (plava) seče sa sporim (narandžasta). Zapišite dan svakog preseka i proverite da li se pozicija menja tek sledećeg dana. Zatim smanjite brzi prosek na 5 i izbrojte koliko se kupovina dobija.'
    ],
    practice: [
      "Kratak brzi prosek (5) seče se često, pa **trošak raste**. Pokretni prosek sme da se računa nad celim nizom pre podele na trening i test, jer u svakom danu koristi samo prošlost, ali parametri ne smeju da se biraju gledajući test.",
      "Na stvarnim podacima strategija ima **11 trgovina i 6 je dobitnih**. Dve najduže, od novembra 2016. do aprila 2018. (+23.7%) i od juna 2020. do februara 2022. (+50.0%), donose većinu rezultata. U godinama jakog rasta zaostaje za Kupi i drži za 10 do 16 procentnih poena (2016, 2019, 2020 i 2023), jer je deo godine u gotovini. Najveći pad je 22.1% naspram 33.7%. U 2022. je skoro isto kao Kupi i drži (−17.8% naspram −18.2%), jer je izašla tek početkom februara.",
      "Prava ocena ovog pravila je da li smanjenje najvećeg pada vredi **zaostatka u prinosu**, što je na treningu 10.6% naspram 17.3% godišnje. Pouzdanost rezultata se proverava i tako što se brzi prosek pomeri sa 20 na 15 ili 25, jer rezultat koji se tada drastično menja nije stabilan."
    ]
  },
  'p12-s2': {
    theory: [
      "Indeks relativne snage (eng. Relative Strength Index, RSI) od n dana je **broj od 0 do 100**. Računa se kao RSI = 100 − 100 / (1 + RS), gde je RS prosečan rast podeljen prosečnim padom u poslednjih n dana, izravnat Vilderovim eksponencijalnim prosekom sa α = 1/n. Mala vrednost znači da su skoro svi poslednji dani bili padovi.",
      "Pravilo kupuje kada je RSI(2) ispod praga, ali **samo ako je zatvaranje iznad SMA(200)**, a izlazi kada zatvaranje pređe iznad SMA(5).",
      "Ovo je **povratak ka sredini**, suprotno od praćenja trenda, jer se cena posle oštrog pada često delimično vrati, kao gumena traka koja se razvuče pa pusti, dok filter SMA(200) sprečava da kupite pad usred dugog silaznog trenda.",
      "Ovo je RSI sa kratkim periodom od 2, kojem je dodat **filter trenda SMA(200)**. Prag 10 i izlaz kada zatvaranje pređe SMA(5) su izbor koji se u praksi menja, pa ih treba posmatrati kao parametre pravila, a ne kao fiksne vrednosti."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikatori', 'RSI(n) sa eksponencijalnim izravnavanjem, SMA(200) i SMA(5) zatvaranja'],
        ['Ulaz', 'RSI(n) < prag i C > SMA(200) na zatvaranju dana t, kupovina dana t + 1'],
        ['Izlaz', 'C > SMA(5) na zatvaranju dana t, izlazak dana t + 1'],
        ['Pozicija', 'Između ulaza i izlaza zadržava se prethodno stanje'],
        ['Početni parametri', 'n = 2, prag = 10'],
        ['Parametri za optimizaciju', 'n iz skupa 2, 3, 4, 5, 7, 10, 14 i prag od 10 do 35 sa korakom 5']
      ]
    },
    formulas: [
      ['RS', 'RS = prosečan rast / prosečan pad', 'oba izravnata sa α = 1/n'],
      ['RSI', 'RSI = 100 − 100 / (1 + RS)'],
      ['Ulaz', 'RSI(n) < prag  ∧  C > SMA(200)'],
      ['Izlaz', 'C > SMA(5)']
    ],
    exampleIntro: ["RSI(2) sa pragom 10 na SPY."],
    guided: [
      ['Izračunajte dnevne promene zatvaranja.', 'Promena = C(t) − C(t − 1).'],
      ['Odvojite rastove i padove.', 'Rast je promena ako je pozitivna, inače 0. Pad je apsolutna vrednost promene ako je negativna, inače 0.'],
      ['Izravnajte oba niza.', 'Eksponencijalni prosek sa α = 1/n. Za n = 2 to je α = 0.5.'],
      ['Izračunajte RSI.', 'RS je prosečan rast podeljen prosečnim padom, pa RSI = 100 − 100 / (1 + RS).'],
      ['Izračunajte SMA(200) i SMA(5).', 'Prvih 199 dana nema filtera trenda, pa nema signala.'],
      ['Odredite ulaz i izlaz.', 'Ulaz je dan kada je RSI(2) < 10 i C > SMA(200). Izlaz je dan kada je C > SMA(5). Između njih zadržite stanje.'],
      ['Pomerite poziciju za jedan dan i obračunajte trošak.', 'Isto kao kod preseka proseka.']
    ],
    experiment: [
      'Pomerajte Dan t i pratite srednji panel. Kada RSI padne ispod praga, a cena je iznad SMA(200), pojavljuje se ulaz. Zatim povećajte prag sa 10 na 30 i izbrojte koliko se kupovina dobija, pa proverite da li su dobijeni dodatni ulazi kvalitetni.'
    ],
    practice: [
      "Treba imati u vidu da izravnavanje u RSI počinje od prve vrednosti, pa se RSI na početku niza razlikuje od vrednosti iz biblioteka, da prvih 200 dana nema SMA(200) i da na testu ima malo kupovina, zbog čega je rezultat **osetljiv na slučaj**.",
      "Na stvarnim podacima strategija ima **72 trgovine i 53 su dobitne** (74%). Prosečna trgovina donosi 0.30%, najduža traje 8 dana, a u tržištu je samo 5 do 16% dana po godinama. Trošak od 0.2% po trgovini (0.1% pri ulazu i 0.1% pri izlazu) čini oko 40% prosečnog bruto prinosa od 0.5%, pa je rezultat jako osetljiv na trošak. Najveći pad je 13.9% naspram 33.7%, ali kapital raste samo do 1.23 naspram 3.44. Zato strategija služi kao dopuna, a ne kao zamena za držanje.",
      "Najvažnija osobina ove strategije je koliko se rezultat menja kada se **trošak po promeni pozicije** poveća sa 0 na 0.1% i 0.2%, jer se trguje često. Ista provera se radi i za prag 10 naspram 5 i 15 i za dužinu RSI 2 naspram 3 i 4."
    ]
  },
  'p12-s3': {
    theory: [
      "**Donchian kanal** od n dana ima gornju granicu (najviše zatvaranje prethodnih n dana) i donju granicu (najniže zatvaranje prethodnih m dana). Pripisuje se Richardu Donchianu.",
      "**Pravilo kupuje** kada zatvaranje pređe gornju granicu (proboj naviše, breakout), a izlazi kada zatvaranje padne ispod donje granice.",
      "Novi najviši nivo posle n dana znači da **kupci preuzimaju**, kao trkač koji prvi put prestigne sve ostale u poslednjih n krugova pa je verovatno u dobroj formi, a pošto je izlazni prozor kraći od ulaznog, ulaz je strog, izlaz je blaži i dobit se brzo štiti.",
      "Granice se pomeraju za jedan dan, jer cena **ne sme biti deo sopstvenog maksimuma**, tada nikada ne bi mogla da ga probije.",
      "Pored para 20 i 10 često se koristi i **par 55 i 20**. U oba slučaja ovde se koriste zatvaranja radi jednostavnosti, iako se u praksi često koriste dnevni maksimumi i minimumi."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikator', 'Donchian kanal zatvaranja, gornja granica na n dana i donja granica na m dana, obe pomerene za jedan dan'],
        ['Ulaz', 'C(t) > najviše zatvaranje prethodnih n dana, kupovina dana t + 1'],
        ['Izlaz', 'C(t) < najniže zatvaranje prethodnih m dana, izlazak dana t + 1'],
        ['Pozicija', 'Između ulaza i izlaza zadržava se prethodno stanje'],
        ['Početni parametri', 'n = 55, m = 20'],
        ['Parametri za optimizaciju', 'n iz skupa 10, 20, 30, 40, 55, 70, 85, 100 i m od 5 do 50 sa korakom 5']
      ]
    },
    formulas: [
      ['Gornja granica', 'G(t) = max C(t − n … t − 1)'],
      ['Donja granica', 'D(t) = min C(t − m … t − 1)'],
      ['Ulaz i izlaz', 'ulaz kada C(t) > G(t),  izlaz kada C(t) < D(t)']
    ],
    exampleIntro: ["Proboj kanala 55 i 20 na SPY."],
    guided: [
      ['Izračunajte najviše zatvaranje poslednjih 55 dana.', 'Pomerite ga za jedan dan, tako da se danas poredi sa prethodnih 55 dana.'],
      ['Izračunajte najniže zatvaranje poslednjih 20 dana.', 'Takođe pomereno za jedan dan.'],
      ['Odredite ulaz.', 'Ulaz je dan kada je zatvaranje iznad gornje granice.'],
      ['Odredite izlaz.', 'Izlaz je dan kada je zatvaranje ispod donje granice.'],
      ['Zadržite stanje između ta dva događaja.', 'Funkcija drzi prenosi prethodno stanje.'],
      ['Pomerite poziciju za jedan dan i obračunajte trošak.', 'Isto kao kod ostalih strategija.']
    ],
    experiment: [
      'Pomerajte Dan t i pratite plavu (gornja granica) i narandžastu (donja granica) liniju. Zapišite dan svakog proboja. Zatim smanjite n na 20 i izbrojte lažne proboje, kada cena prođe nivo pa se vrati ispod.'
    ],
    practice: [
      "**Spor izlaz** vraća dobit tržištu, prebrz izlaz povećava trošak i broj lažnih signala, a pošto na testu ima malo kupovina, zaključak ne treba graditi na jednom testu.",
      "Na stvarnim podacima strategija ima **26 trgovina i 16 je dobitnih** (62%). Prosečna trgovina donosi 2.2%, najbolja 12.8%, najgora −6.3%, a prosečno traje 47 dana. U tržištu je 74 do 80% dana u 2017, 2021. i 2024, a svega 14% u 2022. Najveći pad je 18.8% naspram 33.7%. U 2022. gubi 13% naspram 18% za Kupi i drži.",
      "Pošto su **trgovine retke**, vredi pogledati celu tabelu trgovina i videti koliko ih je izgubilo i koliko su tada izgubile. Rezultat treba proveriti i promenom ulaznog prozora sa 55 na 40 i 70 i izlaznog sa 20 na 15 i 25, jer stabilno pravilo ostaje slično."
    ]
  },
  'p12-s4': {
    theory: [
      "**Bullish engulfing** je obrazac od dve sveće. Jučerašnja sveća je opadajuća, a današnja rastuća, i njeno telo obuhvata celo jučerašnje telo, jer se otvara na jučerašnjem zatvaranju ili ispod njega, a zatvara na jučerašnjem otvaranju ili iznad njega.",
      "Pravilo kupuje kada se obrazac pojavi, ali **samo ako je zatvaranje iznad SMA(n)**, pozicija se drži k dana, a zatim se izlazi u gotovinu. Ako se obrazac ponovi dok držite poziciju, rok od k dana počinje iznova.",
      "Smisao obrasca je da su kupci u jednom danu **poništili ceo pad prethodnog dana**, dok filter SMA(n) traži da se to dogodi u uzlaznom trendu, a ne usred dugog pada.",
      "Parametri su **dužina filtera n i broj dana držanja k**. Početne vrednosti n = 200 i k = 5 izabrane su unapred, bez gledanja rezultata."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Obrazac', 'Juče C < O, danas C > O, današnje telo obuhvata jučerašnje i veće je od njega'],
        ['Ulaz', 'Obrazac i C > SMA(n) na zatvaranju dana t, kupovina dana t + 1'],
        ['Izlaz', 'Posle k dana od poslednjeg obrasca'],
        ['Pozicija', '1 (držite SPY) ili 0 (gotovina)'],
        ['Početni parametri', 'n = 200, k = 5'],
        ['Parametri za optimizaciju', 'n iz skupa 50, 100, 150, 200, 250 i k iz skupa 1, 2, 3, 5, 7, 10, 15, 20']
      ]
    },
    formulas: [
      ['Obrazac', 'C(t − 1) < O(t − 1)  ∧  C(t) > O(t)  ∧  O(t) ≤ C(t − 1)  ∧  C(t) ≥ O(t − 1)'],
      ['Telo', 'C(t) − O(t) > O(t − 1) − C(t − 1)'],
      ['Ulaz', 'obrazac na dan t  ∧  C > SMA(n)']
    ],
    exampleIntro: ["Bullish engulfing sa n = 200 i k = 5 na SPY."],
    guided: [
      ['Proverite jučerašnju sveću.', 'Mora biti opadajuća, dakle C(t − 1) < O(t − 1).'],
      ['Proverite današnju sveću.', 'Mora biti rastuća, otvorena na jučerašnjem zatvaranju ili ispod njega i zatvorena na jučerašnjem otvaranju ili iznad njega, sa telom većim od jučerašnjeg.'],
      ['Proverite filter trenda.', 'Današnje zatvaranje mora biti iznad SMA(200).'],
      ['Odredite signal.', 'Signal je 1 na dan obrasca i naredna četiri dana, ukupno k = 5 dana.'],
      ['Pomerite poziciju za jedan dan i obračunajte trošak.', 'Isto kao kod ostalih strategija.']
    ],
    experiment: [
      'Pomerajte Dan t i pročitajte ispod grafikona da li je obrazac ispunjen. Zatim povećajte k sa 5 na 20 i uporedite koliko dugo strategija ostaje u tržištu.'
    ],
    practice: [
      "Na stvarnim podacima od 2016. do novembra 2024. strategija ima **48 trgovina i 27 je dobitnih** (56%). Prosečna trgovina donosi svega 0.09% posle troškova, najbolja 3.2%, najgora −2.6%, a prosečno traje 5 dana. Kapital raste samo od 1 do 1.04, dok Kupi i drži dostiže 3.44.",
      "Trošak od 0.2% po trgovini odnosi **veći deo bruto zarade**, koja je oko 0.29% po trgovini. Zato sam obrazac na SPY nije dovoljan razlog za kupovinu, a ovaj rezultat je koristan upravo zato što pokazuje da pravilo koje na grafikonu deluje ubedljivo mora da se proveri brojevima."
    ]
  },
  'p12-s5': {
    theory: [
      "Strategije se porede **na istim podacima i sa istim troškom**, i to sa početnim parametrima, pre bilo kakve optimizacije. Uz svaku stoji i Kupi i drži (eng. buy and hold), odnosno kupovina na početku bez ikakvog daljeg trgovanja.",
      "**Nijedna strategija ne nadmašuje Kupi i drži** po godišnjem prinosu, a sve četiri imaju manji najveći pad. Presek proseka na testu ima nešto viši Šarpov racio od Kupi i drži, dok bullish engulfing zaostaje i po prinosu i po Šarpovom raciju."
    ],
    table: {
      headers: ['Strategija, test 2022 do 2024', 'Godišnji prinos', 'Šarp', 'Najveći pad', 'Kupovina'],
      rows: [
        ['Presek proseka', '7.2%', '0.65', '−19.5%', '4'],
        ['RSI(2)', '2.5%', '0.53', '−5.7%', '25'],
        ['Donchian proboj', '4.4%', '0.57', '−17.3%', '7'],
        ['Bullish engulfing', '0.6%', '0.18', '−7.0%', '14'],
        ['Kupi i drži', '10.1%', '0.63', '−24.5%', '']
      ]
    }
  },
  'op-trazenje': {
    theory: [
      "**Optimizacija je isprobavanje različitih vrednosti parametara** po unapred zadatom merilu. Koristi se samo trening period, od 2016. do 2021, dok se test period, od 2022. do novembra 2024, u ovom poglavlju ne gleda pri izboru.",
      "Pre pretrage treba odrediti tri stvari, a to su **koji se parametri menjaju**, u kom opsegu i po kom merilu se bira. Merilo je ovde Šarpov racio posle troškova, jer bi biranje po prinosu vodilo ka najrizičnijim rešenjima.",
      "**Pretraga po mreži** proba svaku kombinaciju, pa dva parametra sa po 10 i 7 vrednosti daju 70 kombinacija koje se prikazuju na mapi. Svako polje mape je jedna kombinacija, a tamnija boja znači veći Šarpov racio.",
      "Na mapi se traži **plato**, odnosno oblast u kojoj su i susedna polja dobra. Usamljeni vrh najčešće nastaje slučajno, pa mala promena parametra briše dobar rezultat.",
      "Kada ima više parametara, puna mreža postaje prevelika, pa se koriste **genetski algoritam** ili Bajesova optimizacija. Genetski algoritam ukršta i menja najbolje kombinacije, a Bajesova optimizacija iz prethodnih pokušaja procenjuje gde vredi probati sledeće."
    ],
    formulas: [
      ['Broj kombinacija', 'K = k₁ · k₂ · … · kₘ', 'kᵢ je broj vrednosti i-tog parametra'],
      ['Izbor parametara', 'θ* = argmax Ŝ(θ; trening)']
    ],
    experiment: [
      "U prvoj simulaciji izaberite strategiju i prikaz Šarp na treningu, zatim nađite polje sa žutim okvirom i pogledajte njegove susede. Zapišite kombinaciju iz sredine platoa pre nego što otvorite test.",
      "Druga simulacija pokazuje kako genetski algoritam dolazi do izbora kroz generacije na simuliranoj seriji. Promenite seme i proverite da li bira iste parametre."
    ]
  },
  'op-provera': {
    theory: [
      "Parametri su izabrani tako da najbolje odgovaraju treningu, pa je rezultat na treningu **skoro uvek ulepšan**. Pošten sud daje tek test period, koji se gleda jednom i posle koga se ništa ne menja.",
      "**Prva provera** je pad na testu, pa izabrana kombinacija mora na testu biti bolja od početnih parametara. **Druga** je mesto na testu, jer izabrana kombinacija treba da bude među boljima od svih isprobanih.",
      "**Treća provera** je Spirmanov koeficijent, koji meri da li se poredak kombinacija sa treninga ponavlja na testu. Vrednost blizu nule ili negativna znači da trening ne najavljuje test. **Četvrta** proverava da li je izbor na platou.",
      "**Walk-forward** je dodatna provera, u kojoj se parametri svake godine biraju na prethodne četiri godine, a zatim se njima trguje naredne godine. Time se vidi šta bi se desilo da ste optimizaciju zaista ponavljali kroz vreme.",
      "Ako provere kažu da optimizacija nema smisla, **to je takođe rezultat**. Tada ostajete pri početnim parametrima i u izveštaju navodite koliko je kombinacija isprobano."
    ],
    formulas: [
      ['Degradacija', '1 − Šarp na testu / Šarp na treningu'],
      ['Spirmanova korelacija', 'ρ_S = 1 − 6 Σ (Rᵢ − Qᵢ)² / (m (m² − 1))', 'veza rangova na treningu i testu']
    ],
    table: {
      headers: ['Provera', 'Presek proseka', 'RSI(2)', 'Donchian', 'Engulfing'],
      rows: [
        ['Izabrano na treningu', '5 i 175', '10 i 30', '30 i 45', '150 i 20'],
        ['Šarp, trening pa test', '1.23 pa 0.44', '0.57 pa 0.08', '1.31 pa 0.30', '0.46 pa 0.27'],
        ['1. Bolje od početnih na testu', 'ne (0.65)', 'ne (0.53)', 'ne (0.57)', 'da (0.18)'],
        ['2. Slabije kombinacije na testu', '29%', '62%', '30%', '60%'],
        ['3. Spirmanov koeficijent', '−0.54', '0.13', '−0.46', '0.07'],
        ['4. Susedi na treningu (prosek 3 × 3)', '1.10, plato', '0.31, vrh', '1.22, plato', '0.42, plato'],
        ['Walk-forward Šarp, Kupi i drži 0.93', '0.89', '0.30', '0.53', '0.25']
      ]
    },
    experiment: [
      "U prvoj simulaciji povećajte broj isprobanih pravila bez ikakve stvarne prednosti i pratite koliko raste najbolji rezultat na treningu. Druga simulacija prikazuje walk-forward postupak na pravilu sa Bolindžerovim trakama."
    ]
  },
  'p12-tok': {
    theory: [
      "Strategija je **pravilo zapisano tako da ga druga osoba može ponoviti** i dobiti iste trgovine. Zato mora da kaže kada se kupuje, kada se prodaje, koji parametri postoje i koliki je trošak.",
      "Cela lekcija ide jednim tokom. Prvo se opisuju **četiri strategije** po istom obrascu i porede se sa početnim parametrima, a tek zatim dolazi optimizacija, najpre traženje parametara, pa provera da li izboru treba verovati.",
      "Svuda se koriste **dnevne cene SPY**, fonda koji prati indeks S&P 500, sa treningom od 2016. do 2021, testom od 2022. do novembra 2024. i troškom od 0.1% po promeni pozicije. Pozicija se uvek menja dan posle signala."
    ],
    table: {
      headers: ['Korak', 'Pitanje', 'Gde u lekciji'],
      rows: [
        ['1. Ideja', 'zašto bi ovo moglo da zarađuje', 'strategije 1 do 4'],
        ['2. Pravilo', 'kada ulazimo i kada izlazimo', 'strategije 1 do 4'],
        ['3. Test sa početnim parametrima', 'kako pravilo radi bez podešavanja', 'poređenje'],
        ['4. Optimizacija na treningu', 'koje vrednosti parametara biramo', 'optimizacija 1'],
        ['5. Provera na testu', 'da li izbor važi i na novim podacima', 'optimizacija 2'],
        ['6. Odluka', 'koje parametre zadržavamo i šta prijavljujemo', 'optimizacija 2']
      ]
    }
  }
});

/* Pomoćna boja za mapu, jedna plava skala */
const pocetneBoja = (t) => {
  t = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
  const a = [228, 238, 247], b = [9, 103, 160], c = a.map((x, i) => Math.round(x + (b[i] - x) * t));
  return {bg: `rgb(${c.join(',')})`, fg: t > 0.5 ? '#fff' : '#032943'};
};
stepWidgets.pocetneStrategije = {
  render: key => pgShell(key, 'Mapa parametara četiri početne strategije', 'SPY, trening 2016 do 2021, test 2022 do 2024', [
    ['select', 'st', 'Strategija', [['s1', 'Presek pokretnih proseka'], ['s2', 'RSI(2) sa filterom trenda'], ['s3', 'Proboj kanala (Donchian)'], ['s4', 'Bullish engulfing sa filterom trenda']], 's1'],
    ['select', 'pr', 'Prikaz', [['trening', 'Šarp na treningu'], ['test', 'Šarp na testu'], ['razlika', 'Pad Šarpa, trening minus test']], 'trening']
  ], `<div class="pg-heatwrap"><div class="pg-heat" data-heat role="grid" aria-label="Šarpov racio po kombinacijama parametara"></div></div>
     <p class="micro" data-mikro></p>
     <div class="table-wrap" data-t></div>
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.strategijeSeminar; if (!D) return;
    const S = D[s.st], A = S.osi[0], B = S.osi[1] || [null];
    const val = (a, b) => { if (s.st === 's1' && a >= b) return NaN; const g = S.g[b === null ? String(a) : a + ',' + b]; if (!g) return NaN; return s.pr === 'trening' ? g[0] : s.pr === 'test' ? g[1] : g[0] - g[1]; };
    const vals = []; A.forEach(a => B.forEach(b => vals.push(val(a, b)))); const f = vals.filter(Number.isFinite);
    const mn = Math.min(...f), mx = Math.max(...f);
    const nm = x => String(x);
    const fmt = x => Number.isFinite(x) ? x.toFixed(2) : '';
    const kol = B.length;
    const najb = S.najbolji.join(',');
    root.querySelector('[data-heat]').style.gridTemplateColumns = `96px repeat(${kol},minmax(42px,1fr))`;
    root.querySelector('[data-heat]').innerHTML = `<div class="pg-heat-corner">${esc(S.imena[0])}${S.osi[1] ? ' ↓ / ' + esc(S.imena[1]) + ' →' : ''}</div>` +
      B.map(b => `<div class="pg-heat-h">${b === null ? 'Šarp' : b}</div>`).join('') +
      A.map(a => `<div class="pg-heat-h">${a}</div>` + B.map(b => {
        const v = val(a, b), c = pocetneBoja((v - mn) / ((mx - mn) || 1));
        const key2 = b === null ? String(a) : a + ',' + b;
        const jeNajb = key2 === najb, jePocetni = key2 === S.pocetni.join(',');
        return `<div class="pg-cell" style="background:${c.bg};color:${c.fg};${jeNajb ? 'outline:3px solid #e0a23a;outline-offset:-3px;' : jePocetni ? 'outline:2px dashed #032943;outline-offset:-3px;' : ''}" title="${esc(key2)}">${fmt(v)}</div>`;
      }).join('')).join('');
    root.querySelector('[data-mikro]').textContent = 'Žuti okvir označava najbolje polje na treningu, a isprekidani okvir početne parametre. Što je polje tamnije, to je veća vrednost.';
    const re = (n, m) => `<tr><th scope="row">${n}</th><td>${(m[0] * 100).toFixed(1)}%</td><td>${fmt(m[1])}</td><td>${(m[2] * 100).toFixed(1)}%</td><td>${Math.round(m[3] * 100)}%</td><td>${m[4]}</td></tr>`;
    root.querySelector('[data-t]').innerHTML = `<table><thead><tr><th scope="col">Period, početni parametri</th><th scope="col">Godišnji prinos</th><th scope="col">Šarp</th><th scope="col">Najveći pad</th><th scope="col">U tržištu</th><th scope="col">Kupovina</th></tr></thead><tbody>${re('Trening', S.res.trening)}${re('Test', S.res.test)}${re('Ranije 2005 do 2015', S.res.ranije)}${re('Kupi i drži · test', D.bh.test)}</tbody></table>`;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Najbolje na treningu', S.najbolji.join(' i ') + ', Šarp ' + fmt(S.najboljiTrening)],
      ['Isto polje na testu', fmt(S.najboljiTest)],
      ['Korelacija rangova', fmt(S.rho)],
      ['Prosek Šarpa na testu, cela mreža', fmt(S.prosekTest)],
      ['Walk-forward Šarp', fmt(S.wf[1]) + ' naspram ' + fmt(D.wfBh[1]) + ' za Kupi i drži']
    ]);
    root.querySelector('[data-f]').textContent = `Mreža ima ${S.nKomb} kombinacija. Polje koje je trening izabrao na testu daje ${fmt(S.najboljiTest)}, a prosek cele mreže je ${fmt(S.prosekTest)}. Korelacija rangova između treninga i testa iznosi ${fmt(S.rho)}, pa trening ${S.rho < 0.2 ? 'slabo ili nikako' : 'donekle'} najavljuje test.`;
  })
};

/* ===== Simulacija korak po korak za četiri početne strategije, na simuliranim cenama ===== */
const pocN = 700;
const pocCene = (() => {
  const rng = pgRng(6); let c = 100, drift = 0; const out = [c];
  for (let i = 1; i < pocN; i++) {
    if (i % 80 === 1) drift = (rng() - 0.5) * 0.0036;
    c *= 1 + drift + pgNormal(rng) * 0.0095; out.push(c);
  }
  return out;
})();
/* simulirano otvaranje: jučerašnje zatvaranje uz mali skok preko noći */
const pocOtv = (() => { const rng = pgRng(11); return pocCene.map((x, i) => i ? pocCene[i - 1] * (1 + pgNormal(rng) * 0.004) : x); })();
const pocSh = (a, k = 1) => [...new Array(k).fill(NaN), ...a.slice(0, a.length - k)];
const pocMax = (a, n) => a.map((_, i) => i + 1 < n ? NaN : Math.max(...a.slice(i - n + 1, i + 1)));
const pocMin = (a, n) => a.map((_, i) => i + 1 < n ? NaN : Math.min(...a.slice(i - n + 1, i + 1)));
const pocF = (v, d = 2) => Number.isFinite(v) ? v.toFixed(d) : '–';

const pocDef = {
  s1: {
    kontrole: [['range', 'b', 'Brzi prosek SMA(b)', 5, 50, 5, 20, 'raw'], ['range', 's', 'Spori prosek SMA(s)', 50, 200, 25, 100, 'raw']],
    racun(c, s) {
      const f = ipStrat.sma(c, s.b), sp = ipStrat.sma(c, s.s);
      const sig = c.map((_, i) => f[i] > sp[i] ? 1 : 0);
      return {sig, ind: {f, sp}};
    },
    paneli(c, s, k, ind, cut) {
      return [{weight: 3, label: 'Cena i pokretni proseci', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.f), color: pgPalette.a, name: `SMA(${s.b})`}, {values: cut(ind.sp), color: pgPalette.b, name: `SMA(${s.s})`}]}];
    },
    tekst(c, s, t, ind, sig) {
      const f = ind.f[t], sp = ind.sp[t];
      if (!Number.isFinite(sp)) return `Dan ${t + 1}. Spori prosek SMA(${s.s}) još nema dovoljno dana, pa nema signala i ostajete u gotovini.`;
      return `Dan ${t + 1}. Zatvaranje ${pocF(c[t])}, SMA(${s.b}) ${pocF(f)}, SMA(${s.s}) ${pocF(sp)}. SMA(${s.b}) je ${f > sp ? 'iznad' : 'ispod ili jednak'} SMA(${s.s}), pa je signal ${sig[t]}.`;
    }
  },
  s2: {
    kontrole: [['range', 'n', 'Dužina RSI(n)', 2, 14, 1, 2, 'raw'], ['range', 'prag', 'Prag RSI', 5, 35, 5, 10, 'raw']],
    racun(c, s) {
      const r = ipStrat.rsi(c, s.n), s200 = ipStrat.sma(c, 200), s5 = ipStrat.sma(c, 5);
      const ulaz = c.map((x, i) => r[i] < s.prag && x > s200[i]), izlaz = c.map((x, i) => x > s5[i]);
      return {sig: ipStrat.drzi(ulaz, izlaz), ind: {r, s200, s5, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [
        {weight: 3, label: 'Cena, SMA(200) i SMA(5)', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.s200), color: pgPalette.b, name: 'SMA(200)'}, {values: cut(ind.s5), color: pgPalette.a, width: 1.2, name: 'SMA(5)'}]},
        {weight: 1.6, label: `RSI(${s.n})`, min: 0, max: 100, lines: [{values: cut(ind.r), color: pgPalette.c, name: `RSI(${s.n})`}], hlines: [{y: s.prag, color: pgPalette.down, label: 'prag ' + s.prag}]}
      ];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.s200[t])) return `Dan ${t + 1}. SMA(200) još nema dovoljno dana, pa nema signala i ostajete u gotovini.`;
      return `Dan ${t + 1}. RSI(${s.n}) ${pocF(ind.r[t], 1)} ${ind.r[t] < s.prag ? 'je ispod' : 'nije ispod'} praga ${s.prag}, zatvaranje ${pocF(c[t])} ${c[t] > ind.s200[t] ? 'je iznad' : 'nije iznad'} SMA(200) ${pocF(ind.s200[t])}, pa ulaz ${ind.ulaz[t] ? 'je' : 'nije'} ispunjen. Zatvaranje ${c[t] > ind.s5[t] ? 'je iznad' : 'nije iznad'} SMA(5) ${pocF(ind.s5[t])}, pa izlaz ${ind.izlaz[t] ? 'je' : 'nije'} ispunjen. Signal je ${sig[t]}.`;
    }
  },
  s3: {
    kontrole: [['range', 'n', 'Ulazni prozor n', 10, 100, 5, 55, 'raw'], ['range', 'm', 'Izlazni prozor m', 5, 50, 5, 20, 'raw']],
    racun(c, s) {
      const gore = pocSh(pocMax(c, s.n)), dole = pocSh(pocMin(c, s.m));
      const ulaz = c.map((x, i) => x > gore[i]), izlaz = c.map((x, i) => x < dole[i]);
      return {sig: ipStrat.drzi(ulaz, izlaz), ind: {gore, dole, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [{weight: 3, label: 'Cena i Donchian kanal', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.gore), color: pgPalette.a, name: `Gornja granica (${s.n})`}, {values: cut(ind.dole), color: pgPalette.b, name: `Donja granica (${s.m})`}]}];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.gore[t]) || !Number.isFinite(ind.dole[t])) return `Dan ${t + 1}. Kanal još nema dovoljno dana, pa nema signala i ostajete u gotovini.`;
      return `Dan ${t + 1}. Zatvaranje ${pocF(c[t])}, gornja granica ${pocF(ind.gore[t])}, donja granica ${pocF(ind.dole[t])}. Zatvaranje ${ind.ulaz[t] ? 'je iznad' : 'nije iznad'} gornje granice, a ${ind.izlaz[t] ? 'je ispod' : 'nije ispod'} donje. Signal je ${sig[t]}.`;
    }
  },
  s4: {
    kontrole: [['range', 'n', 'Filter trenda SMA(n)', 50, 250, 50, 200, 'raw'], ['range', 'k', 'Dana držanja k', 1, 20, 1, 5, 'raw']],
    racun(c, s) {
      const o = pocOtv, sma = ipStrat.sma(c, s.n);
      const obr = c.map((x, i) => i > 0 && c[i - 1] < o[i - 1] && x > o[i] && o[i] <= c[i - 1] && x >= o[i - 1] && x - o[i] > o[i - 1] - c[i - 1]);
      const ulaz = obr.map((v, i) => v && c[i] > sma[i]);
      return {sig: c.map((_, i) => ulaz.slice(Math.max(0, i - s.k + 1), i + 1).some(Boolean) ? 1 : 0), ind: {sma, obr, ulaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [{weight: 3, label: 'Cena i filter trenda', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.sma), color: pgPalette.b, name: `SMA(${s.n})`}]}];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.sma[t])) return `Dan ${t + 1}. SMA(${s.n}) još nema dovoljno dana, pa nema signala i ostajete u gotovini.`;
      return `Dan ${t + 1}. Juče O ${pocF(pocOtv[t - 1])} i C ${pocF(c[t - 1])}, danas O ${pocF(pocOtv[t])} i C ${pocF(c[t])}, pa obrazac ${ind.obr[t] ? 'jeste' : 'nije'} ispunjen. Zatvaranje ${c[t] > ind.sma[t] ? 'je iznad' : 'nije iznad'} SMA(${s.n}) ${pocF(ind.sma[t])}. Signal je ${sig[t]}.`;
    }
  }
};

const pocSim = id => ({
  render: key => pgShell(key, 'Strategija korak po korak', 'simulirane cene, ne SPY', [
    ...pocDef[id].kontrole, ['range', 't', 'Prikaži do dana t', 1, pocN, 1, pocN, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Cena, indikator i pozicija strategije"></canvas>
     ${pgLegend([['Kupovina (signal 0 u 1)', pgPalette.a], ['Prodaja (signal 1 u 0)', pgPalette.b], ['Izabrani dan t', pgPalette.gold]])}
     <p class="ta-feedback" data-f></p>
     <div class="ta-readout" data-read></div>
     <p class="micro">Cene su simulirane, pa rezultati nemaju veze sa pravim tržištem. Pravi rezultati na SPY nalaze se u tabeli ispod.</p>
     <div class="table-wrap" data-t></div>`),
  bind: key => pgWire(key, (root, s) => {
    const def = pocDef[id], c = pocCene, N = pocN, t = Math.min(N, Math.max(1, s.t)) - 1;
    const {sig, ind} = def.racun(c, s);
    const cut = a => a.map((v, i) => i <= t ? v : NaN);
    const pos = [0, ...sig.slice(0, N - 1)];
    let cap = 1, bh = 1, buys = 0, sells = 0;
    for (let i = 1; i <= t; i++) {
      const r = c[i] / c[i - 1] - 1;
      cap *= 1 + pos[i] * r - 0.001 * Math.abs(pos[i] - pos[i - 1]); bh *= 1 + r;
      if (pos[i] > pos[i - 1]) buys++; if (pos[i] < pos[i - 1]) sells++;
    }
    const buyM = [], sellM = [];
    for (let i = 1; i <= t; i++) { if (sig[i] === 1 && sig[i - 1] === 0) buyM.push({i, y: c[i], type: 'up', color: pgPalette.a}); if (sig[i] === 0 && sig[i - 1] === 1) sellM.push({i, y: c[i], type: 'down', color: pgPalette.b}); }
    const paneli = def.paneli(c, s, id, ind, cut);
    paneli[0].markers = [...buyM, ...sellM, {i: t, y: c[t], type: 'circle', r: 5, color: pgPalette.gold}];
    paneli.push({weight: 0.9, label: 'Signal na zatvaranju (1 držite, 0 gotovina)', min: -0.2, max: 1.2, lines: [{values: cut(sig.map(x => x)), color: pgPalette.d, width: 2, name: 'Signal'}]});
    pgChart(root.querySelector('[data-c]'), {height: window.innerWidth < 600 ? 360 : 420, n: N, panels: paneli, xLabel: 'Dan', xTick: i => String(i + 1)});
    const prom = sig[t] !== (t ? sig[t - 1] : 0) ? `Signal se promenio sa ${t ? sig[t - 1] : 0} na ${sig[t]}, pa se dana ${t + 2} ${sig[t] ? 'kupuje' : 'prodaje'}, uz trošak 0.1%.` : `Signal je isti kao prethodnog dana, pa se pozicija ne menja.`;
    root.querySelector('[data-f]').textContent = def.tekst(c, s, t, ind, sig) + ' ' + prom;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Pozicija na dan t', pos[t] ? '1, držite' : '0, gotovina'], ['Pozicija sutra', sig[t] ? '1, držite' : '0, gotovina'],
      ['Kupovina do dana t', String(buys)], ['Kapital strategije', pocF(cap * 100, 1)], ['Kapital kupi i drži', pocF(bh * 100, 1)]
    ]);
    const D = window.strategijeSeminar;
    if (D && D[id]) {
      const S = D[id], re = (n, m) => `<tr><th scope="row">${n}</th><td>${pocF(m[0] * 100, 1)}%</td><td>${pocF(m[1])}</td><td>${pocF(m[2] * 100, 1)}%</td><td>${Math.round(m[3] * 100)}%</td><td>${m[4]}</td></tr>`;
      root.querySelector('[data-t]').innerHTML = `<table><caption>Rezultati na SPY, početni parametri ${esc(S.pocetni.join(' i '))}</caption><thead><tr><th scope="col">Period</th><th scope="col">Godišnji prinos</th><th scope="col">Šarp</th><th scope="col">Najveći pad</th><th scope="col">U tržištu</th><th scope="col">Kupovina</th></tr></thead><tbody>${re('Trening 2016–2021', S.res.trening)}${re('Test 2022–2024', S.res.test)}${re('Ranije 2005–2015', S.res.ranije)}${re('Kupi i drži, test', D.bh.test)}</tbody></table>`;
    }
  })
});
['s1', 's2', 's3', 's4'].forEach(id => { stepWidgets['pocetnaSim_' + id] = pocSim(id); });


/* ===== Stvarni SPY, kapital, pad, pozicija i trgovine za početne parametre svake strategije ===== */
const serSe = id => ({
  render: key => pgShell(key, 'Strategija na stvarnom SPY, 2016. do novembra 2024.', 'početni parametri', [
    ['check', 'oznake', 'Prikaži kupovine i prodaje', true]
  ], `<canvas class="ta-canvas" data-c aria-label="Kapital strategije i Kupi i drži, pad od prethodnog vrha i pozicija"></canvas>
     ${pgLegend([['Strategija posle troškova', pgPalette.a], ['Kupi i drži', pgPalette.b], ['Kupovina', pgPalette.a], ['Prodaja', pgPalette.d], ['Osenčeno je test razdoblje od 2022.', '#cfe0ea']])}
     <p class="ta-feedback" data-f></p>
     <div class="ta-readout" data-read></div>
     <p class="micro">Kapital je normalizovan na 1 na početku, prikazan je jednom nedeljno i računat je posle troška od 0.1% po promeni pozicije. Pad je najgori u svakom petodnevnom razmaku. Cene se ne objavljuju.</p>
     <div class="table-wrap" data-god></div>
     <div class="table-wrap pg-skrol" data-trg></div>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.strategijeSerije, S = D && D[id];
    if (!S) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
    const f = (x, k = 1) => (x * 100).toFixed(k) + '%', n = S.datumi.length;
    const pos = S.datumi.map(d => S.trgovine.some(t => t[0] <= d && (t[1] === null || d < t[1])) ? 1 : 0);
    const at = d => { let j = 0; while (j < n - 1 && S.datumi[j] < d) j++; return j; };
    const mk = [];
    if (s.oznake) S.trgovine.forEach(t => {
      mk.push({i: at(t[0]), y: S.kapital[at(t[0])], type: 'up', color: pgPalette.a});
      if (t[1]) mk.push({i: at(t[1]), y: S.kapital[at(t[1])], type: 'down', color: pgPalette.d});
    });
    const god = d => d.slice(0, 4);
    pgChart(root.querySelector('[data-c]'), {
      height: window.innerWidth < 600 ? 380 : 460, n, xLabel: 'Mesec i godina', xTick: i => S.datumi[i].slice(5, 7) + '.' + S.datumi[i].slice(0, 4), hoverTitle: i => 'Nedelja koja se završava ' + S.datumi[i],
      shade: {from: at('2022-01-03'), to: n - 1, label: 'test'},
      panels: [
        {weight: 1.7, label: 'Kapital (početak = 1)', lines: [{values: S.kapital, color: pgPalette.a, width: 2.4, name: 'Strategija'}, {values: S.bh, color: pgPalette.b, width: 1.8, name: 'Kupi i drži'}], markers: mk},
        {weight: 0.9, label: 'Pad od prethodnog vrha', min: Math.floor(Math.min(...S.padBh) * 10) / 10, max: 0.02, fmt: v => (v * 100).toFixed(0) + '%', lines: [{values: S.padBh, color: pgPalette.b, width: 1.6, name: 'Kupi i drži'}, {values: S.pad, color: pgPalette.a, width: 2.2, name: 'Strategija'}]},
        {weight: 0.55, label: 'Pozicija (1 drži, 0 gotovina)', min: -0.2, max: 1.2, fmt: v => (Math.abs(v) < 0.05 || Math.abs(v - 1) < 0.05) ? v.toFixed(0) : '', lines: [{values: pos, color: pgPalette.d, width: 2, name: 'Pozicija'}]}
      ]
    });
    const t = S.trgovine, w = t.filter(x => x[2] > 0).length, pr = t.map(x => x[2]), dn = t.map(x => x[3]);
    const un = Math.round(pos.reduce((a, b) => a + b, 0) / n * 100);
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Broj trgovina', String(t.length)], ['Dobitnih', `${w} od ${t.length}, ${Math.round(w / t.length * 100)}%`],
      ['Prosečna trgovina', f(pr.reduce((a, b) => a + b, 0) / t.length, 2)], ['Najbolja, najgora', `${f(Math.max(...pr))}, ${f(Math.min(...pr))}`],
      ['Prosečno trajanje', Math.round(dn.reduce((a, b) => a + b, 0) / t.length) + ' dana'], ['Najduža pozicija', Math.max(...dn) + ' dana'],
      ['Najveći pad strategije, Kupi i drži', `${f(Math.min(...S.pad), 1)}, ${f(Math.min(...S.padBh), 1)}`]
    ]);
    root.querySelector('[data-f]').textContent = `Kapital od 1 narastao je do ${S.kapital[n - 1].toFixed(2)} za strategiju i do ${S.bh[n - 1].toFixed(2)} za Kupi i drži. Nedeljna tačka pokazuje stanje na kraju nedelje, a pozicija u donjem panelu je 1 kada se drži SPY. Pređite mišem preko grafikona da biste videli vrednosti.`;
    root.querySelector('[data-god]').innerHTML = `<table><caption>Prinos po godinama posle troškova</caption><thead><tr><th scope="col">Godina</th><th scope="col">Strategija</th><th scope="col">Kupi i drži</th><th scope="col">Razlika</th><th scope="col">Dana u tržištu</th></tr></thead><tbody>${Object.entries(S.godine).map(([y, v]) => `<tr><th scope="row">${y}</th><td>${f(v[0])}</td><td>${f(v[1])}</td><td>${f(v[0] - v[1])}</td><td>${Math.round(v[2] * 100)}%</td></tr>`).join('')}</tbody></table>`;
    root.querySelector('[data-trg]').innerHTML = `<table><caption>Sve trgovine, redom, prinos posle troškova obe strane</caption><thead><tr><th scope="col">Ulaz</th><th scope="col">Izlaz</th><th scope="col">Dana</th><th scope="col">Prinos</th></tr></thead><tbody>${t.map(x => `<tr><td>${x[0]}</td><td>${x[1] || 'još otvorena'}</td><td>${x[3]}</td><td>${f(x[2], 2)}</td></tr>`).join('')}</tbody></table>`;
  })
});
['s1', 's2', 's3', 's4'].forEach(id => { stepWidgets['pocetnaStvarno_' + id] = serSe(id); });

Object.assign(raspored, {
  'p12-tok': [
    ['Šta je strategija', 'p0'],
    ['Podaci i pravila igre', 'p2'],
    ['Tok rada', 'p1', 'o0']
  ],
  'p12-s1': [
    ['Ideja', 'p2', 'p0', 'f0'],
    ['Pravilo za ulaz i izlaz', 'p1', 'f1 f2'],
    ['Parametri', 'p4', 'o0'],
    ['Kada ne radi', 'p3']
  ],
  'p12-s2': [
    ['Ideja', 'p2', 'p0', 'f0 f1'],
    ['Pravilo za ulaz i izlaz', 'p1', 'f2 f3'],
    ['Parametri', 'p3', 'o0'],
    ['Kada ne radi', 'U dugom padu cena se posle oštrog dana ne vraća, a filter SMA(200) zaustavlja kupovine tek kada cena već padne ispod njega.']
  ],
  'p12-s3': [
    ['Ideja', 'p2', 'p0', 'f0 f1'],
    ['Pravilo za ulaz i izlaz', 'p1', 'p3', 'f2'],
    ['Parametri', 'p4', 'o0'],
    ['Kada ne radi', 'U bočnom tržištu cena često probije granicu pa se odmah vrati, a svaki takav lažni proboj plaća trošak.']
  ],
  'p12-s4': [
    ['Ideja', 'p2', 'p0', 'f0 f1'],
    ['Pravilo za ulaz i izlaz', 'p1', 'f2'],
    ['Parametri', 'p3', 'o0'],
    ['Kada ne radi', 'Obrazac se javlja i u bočnom tržištu, gde posle njega nema nastavka rasta, pa se plaća trošak bez zarade.']
  ],
  'p12-s5': [
    ['Kako porediti strategije', 'p0'],
    ['Rezultati sa početnim parametrima', 'o0', 'p1']
  ],
  'op-trazenje': [
    ['Šta je optimizacija', 'p0'],
    ['Šta se zadaje pre pretrage', 'p1', 'f1'],
    ['Mreža i mapa', 'p2', 'f0'],
    ['Biramo plato', 'p3'],
    ['Kada je parametara mnogo', 'p4']
  ],
  'op-provera': [
    ['Zašto trening nije dovoljan', 'p0', 'f0'],
    ['Četiri provere', 'p1 p2', 'f1'],
    ['Walk-forward', 'p3'],
    ['Odluka', 'o0', 'p4']
  ]
});
