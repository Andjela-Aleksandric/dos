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
        : `Na optimizacionom periodu profitabilno je ${profitable} od 81 kombinacije. Kada isprobamo mnogo kombinacija, najbolja će izgledati dobro i slučajno. Birajte polje okruženo dobrim susedima, a ne izolovan vrh.`;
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

/* ===== Dopune ===== */
Object.assign(dopuna, {
});

/* Tabele u simulacijama su zatvorene dok korisnik ne klikne, a otvoreno stanje ostaje pri ponovnom crtanju */
function tabelaNaKlik(el, html) {
  const stara = el.querySelector('details')
  const otvoreno = stara && stara.open
  const m = html.match(/<caption>([\s\S]*?)<\/caption>/)
  el.innerHTML = `<details class="tabela-klik"${otvoreno ? ' open' : ''}><summary>${m ? 'Tabela: ' + m[1] : 'Prikaži tabelu'}</summary>${html}</details>`
}

/* ===== Strategije i optimizacija, tekst po redosledu: šira slika, zajednički postupak, pojedinačne strategije, poređenje, optimizacija i provera ===== */
Object.assign(koraci, {
  'p12-tok': {
    theory: [
      "**Strategija trgovanja** je skup pravila koji unapred određuje kada se hartija kupuje, a kada prodaje. Pravila moraju biti toliko određena da dve osobe, polazeći od istih podataka, dobiju iste trgovine. Rečenica „kupujem kada cena mnogo padne“ to ne ispunjava, jer ne kaže koliki je pad veliki. Rečenica „kupujem kada RSI(14) na zatvaranju padne ispod 30“ može se proveriti.",
      "U ovoj lekciji prate se četiri strategije na istim dnevnim cenama fonda SPY, koji prati indeks S&P 500. Svaka polazi od jedne od dve pretpostavke o tržištu. **Praćenje trenda** pretpostavlja da će se započeto kretanje cene još neko vreme nastaviti, pa se kupuje pošto je rast već počeo. **Povratak ka proseku** pretpostavlja da je veliko udaljavanje cene od uobičajenog nivoa privremeno, pa se kupuje posle pada.",
      "MACD prati trend, a RSI i Bolindžerove trake kupuju posle pada. Četvrta strategija spaja oba pristupa, jer kupuje posle pada, ali samo kada je dugoročni trend rastući, a tržište mirno. Grafikoni u delu Primer prikazuju sva četiri pravila na istim dvema godinama podataka, 2022. i 2023, sa označenim kupovinama i prodajama. Formule za sada nisu potrebne, dovoljno je videti kada koje pravilo reaguje.",
      "Sve četiri strategije grade se istim tokom izgradnje, pa ga treba razumeti pre pojedinačnih pravila.",
      "**Tržišni podaci.** Dnevne cene zatvaranja fonda SPY, prilagođene za dividende i podele.",
      "**Indikatori.** Iz cena se računa veličina koju je lakše čitati nego samu cenu, na primer RSI, MACD ili Bolindžerove trake.",
      "**Uslovi ulaza i izlaza.** Indikator se poredi sa pragom, pa za svaki dan znamo da li je ulaz ispunjen i da li je izlaz ispunjen.",
      "**Stanje pozicije.** Uslov za ulaz postavlja signal na 1, uslov za izlaz na 0, a ako nijedan nije ispunjen, signal ostaje isti kao prethodnog dana.",
      "**Izvršenje.** Signal određen na zatvaranju dana t postaje pozicija koja zarađuje prinos od tog zatvaranja do zatvaranja dana t + 1. Svaka promena pozicije košta 0.1%.",
      "**Prinos.** Dnevni prinos strategije je prinos cene pomnožen pozicijom, a zatim umanjen faktorom troška promene: (1 + pozicija · prinos cene) · (1 − trošak · |promena pozicije|) − 1.",
      "**Vrednovanje.** Iz niza dnevnih prinosa računaju se godišnji prinos, volatilnost, Šarpov koeficijent i najveći pad.",
      "Strategija je zato **dinamički sistem odlučivanja**, jer odluka za danas zavisi i od jučerašnjeg stanja. Treba razlikovati četiri pojma. **Indikator** je broj izračunat iz cena. **Signal** je ciljna pozicija koju strategija odredi na zatvaranju dana, 1 znači da se SPY drži, a 0 da se ne drži. **Pozicija** je ono što se stvarno drži narednog dana, pa je to signal pomeren za jedan dan. **Nalog** je promena pozicije, koja se dešava samo kada se signal promeni i koja se plaća.",
      "Signal ostaje isti dok se ne ispuni uslov za promenu. RSI može da padne ispod 30 jednog dana, a narednih dana da raste kroz 35, 42 i 55. Ni uslov za ulaz ni uslov za izlaz tada nisu ispunjeni, ali se SPY i dalje drži, sve dok RSI ne pređe 70. Zato u kodu postoji funkcija zadrzi, koja prenosi prethodno stanje. Ako se istog dana ispune oba uslova, prednost ima izlaz.",
      "Mali primer pokazuje ceo tok na šest dana. Cene su 100, 98, 96, 99, 102 i 103, a RSI 45, 28, 23, 42, 72 i 75. Drugog dana RSI pada ispod 30, signal postaje 1 i ostaje 1 sve do petog dana, kada RSI prelazi 70.",
      "Pozicija počinje tek trećeg dana, jer signal nastaje na zatvaranju drugog dana. Ulazi se po ceni 98, a prvi prinos pozicije je pad od 2.04% uz trošak ulaska od 0.1%. Signal za izlaz nastaje petog dana, pa pozicija postaje 0 šestog dana, kada se plaća trošak izlaska. Kapital na kraju je 1.0387, a da je SPY samo držan, bio bi 1.03.",
      "Kada bi se signal sa zatvaranja dana t primenio na prinos istog dana, strategija bi koristila cenu koju u trenutku odluke još ne zna. Ta greška se naziva look-ahead pristrasnost. Kod MACD strategije na SPY isti signal bez pomeranja daje 23.32% godišnje, a pravilno pomeren 6.78%. Prvi broj ne može da se ostvari.",
      "Podaci počinju 2. januara 2015, da bi indikatori do početka trening perioda imali dovoljno podataka za računanje. Strategije se razvijaju i biraju na periodu od 2016. do 2021, a nezavisno proveravaju na periodu od 2022. do 29. novembra 2024. Pozicija otvorena krajem 2015. prenosi se u 2016, ali se ne broji kao ulaz. Ulaz je prelazak signala sa 0 na 1 od 2016. Trgovina je zatvorena kada pozicija prestane, a ona koja je na kraju podataka još otvorena vrednuje se po poslednjem zatvaranju i ne broji se kao zatvorena.",
      "Račun pretpostavlja da je nalog izvršen po ceni zatvaranja na kojoj je signal nastao. To je pojednostavljenje, jer se konačna cena zatvaranja zna tek kada berza zatvori. Strožiji model izvršava nalog po narednom otvaranju, i taj model koristi lekcija o testiranju na simuliranim OHLC podacima.",
      "Šarpov koeficijent je godišnji, računat kao √252 puta prosek dnevnih prinosa podeljen njihovom standardnom devijacijom, bez bezrizične stope. To je uobičajeno pojednostavljenje za dnevne podatke, a ne tačna godišnja procena.",
      "U ovoj lekciji i njenim sveskama koriste se Wilderov RSI sa prostim prvim prosekom, standardna devijacija Bolindžerovih traka podeljena sa n i prednost izlaza kada se istog dana ispune oba uslova. Starije sveske uz lekciju o testiranju namerno koriste jednostavniji RSI, kod koga eksponencijalni prosek kreće od prve promene, standardnu devijaciju podeljenu sa n − 1 i prednost ulaza. Zato se vrednosti indikatora i rezultati u te dve lekcije malo razlikuju i ne treba ih mešati."
    ],
    table: {"headers": ["Strategija", "Pretpostavka", "Kupuje kada", "Prodaje kada"], "rows": [
      ["RSI(14), 30 i 70", "povratak posle pada", "RSI padne ispod 30", "RSI pređe 70"],
      ["MACD, 12, 26 i 9", "nastavak trenda", "MACD pređe iznad signalne linije", "MACD siđe na nju ili ispod nje"],
      ["Bolindžerove trake, 20 i 2", "povratak ka proseku", "cena padne ispod donje trake", "cena pređe prosek"],
      ["Trend, RSI i volatilnost, 45 i 65", "kratak pad u mirnom rastu", "ispunjena su sva tri uslova", "RSI pređe 65 ili volatilnost pređe 25%"]
    ]},
    table2: {"headers": ["Dan", "Cena", "RSI", "Ulaz", "Izlaz", "Signal", "Pozicija", "Prinos cene", "Prinos strategije", "Kapital"], "rows": [
      ["1", "100", "45", "ne", "ne", "0", "0", "0.00%", "0.00%", "1.0000"],
      ["2", "98", "28", "da", "ne", "1", "0", "−2.00%", "0.00%", "1.0000"],
      ["3", "96", "23", "da", "ne", "1", "1", "−2.04%", "−2.14%", "0.9786"],
      ["4", "99", "42", "ne", "ne", "1", "1", "3.13%", "3.13%", "1.0092"],
      ["5", "102", "72", "ne", "da", "0", "1", "3.03%", "3.03%", "1.0398"],
      ["6", "103", "75", "ne", "da", "0", "0", "0.98%", "−0.10%", "1.0387"]
    ]},
    kod: {naslov: "Python, stanje, pozicija i prinos", tekst: `def zadrzi(ulaz, izlaz):
    # Izlaz ima prednost ako se oba uslova ispune.
    stanje = pd.Series(np.nan, index=ulaz.index)
    stanje.loc[ulaz] = 1
    stanje.loc[izlaz] = 0
    return stanje.ffill().fillna(0)

primer = pd.DataFrame({"cena": [100, 98, 96, 99, 102, 103],
                       "RSI": [45, 28, 23, 42, 72, 75]})
primer["ulaz"] = primer["RSI"] < 30
primer["izlaz"] = primer["RSI"] > 70
primer["signal"] = zadrzi(primer["ulaz"], primer["izlaz"])
primer["pozicija"] = primer["signal"].shift(1).fillna(0)
primer["prinos cene"] = primer["cena"].pct_change().fillna(0)
promena = primer["pozicija"].diff().abs().fillna(primer["pozicija"])
primer["neto prinos"] = (1 + primer["pozicija"] * primer["prinos cene"]) * (1 - TROSAK * promena) - 1
primer["kapital"] = (1 + primer["neto prinos"]).cumprod()
primer.round(4)`},
    formulas: [
      ['Signal sa pamćenjem stanja', 's_t = 1 ako je ulaz, 0 ako je izlaz, inače s_{t−1}', 'ulaz i izlaz su uslovi izračunati na zatvaranju dana t, a izlaz ima prednost'],
      ['Pozicija', 'p_t = s_{t−1}', 'pozicija dana t zavisi samo od signala iz ranijih dana'],
      ['Prinos strategije', 'r_t = (1 + p_t · R_t)(1 − c · |p_t − p_{t−1}|) − 1', 'R_t je prinos cene, a c = 0.001 trošak po promeni pozicije']
    ]
  },
  'p12-s2': {
    theory: [
      "Posle niza jakih padova deo onih koji su želeli da prodaju to je već učinio, pa se očekuje bar delimičan oporavak. Strategija zato kupuje kada su padovi u poslednjih 14 dana nadjačali rastove, a prodaje kada prevagnu rastovi. Prevaga se meri indeksom relativne snage, **RSI**.",
      "Za svaki dan posmatra se promena cene u odnosu na prethodni dan. Pozitivne promene čine niz rastova, a negativne, uzete kao pozitivni brojevi, niz padova. Oba niza se zatim izravnavaju Wilderovim postupkom. Prvi prosek je prost prosek prvih 14 vrednosti, a svaki naredni se računa iz prethodnog tako što novi dan ulazi sa težinom 1/14, a stari prosek zadržava težinu 13/14. Količnik prosečnog rasta i prosečnog pada je relativna snaga RS, a RSI je njeno preslikavanje na skalu od 0 do 100. Kada su prosek rasta i prosek pada jednaki, RSI je 50.",
      "Za svaki dan izračunajte promenu cene u odnosu na prethodni dan i razdvojite je na rast i pad.",
      "Prvi prosek rasta i prosek pada uzmite kao proste proseke prvih 14 vrednosti, a svaki naredni izravnajte Wilderovim postupkom.",
      "Iz količnika dva proseka izračunajte RS, a zatim RSI.",
      "Kada RSI na zatvaranju padne ispod 30, signal postaje 1, pa se SPY drži od narednog dana.",
      "Držite sve dok RSI ne pređe 70, kada signal postaje 0. Ako nijedan uslov nije ispunjen, ostaje prethodno stanje."
    ],
    table: {"headers": ["Parametar", "Početna vrednost", "Vrednosti pri optimizaciji"], "rows": [["Dužina RSI", "14 dana", "ne menja se"], ["Donji prag za kupovinu", "30", "20, 25, 30, 35 i 40"], ["Gornji prag za prodaju", "70", "50, 60, 65, 70 i 75"]]},
    kod: {naslov: "Python, RSI i pravilo trgovanja", tekst: `def indeks_rsi(n=14):
    d = c.diff()
    rast = d.clip(lower=0)
    pad = -d.clip(upper=0)

    # Wilder: prvi prosek je prost, svaki naredni je rekurzivan.
    def wilder(x):
        if len(x) <= n:
            return pd.Series(np.nan, index=x.index)
        pocetak = x.iloc[1:n+1].mean()
        niz = pd.concat([pd.Series([pocetak], index=x.index[n:n+1]), x.iloc[n+1:]])
        return niz.ewm(alpha=1/n, adjust=False).mean().reindex(x.index)

    U, D = wilder(rast), wilder(pad)
    return (100 * U / (U + D)).mask((U == 0) & (D == 0), 50)

def rsi(donji=30, gornji=70):
    vrednost = indeks_rsi()
    return zadrzi(vrednost < donji, vrednost > gornji)`},
    formulas: [
      ['Rast i pad dana', 'Rast i pad: U_t = max(C_t − C_{t−1}, 0),  D_t = max(C_{t−1} − C_t, 0)', 'U je rast, a D pad izražen kao pozitivan broj'],
      ['Wilderovo izravnavanje', 'A_t = ((n − 1) · A_{t−1} + x_t) / n', 'x je rast ili pad dana, a prvi prosek A_n je prost prosek prvih n vrednosti'],
      ['Relativna snaga', 'RS = prosečan rast / prosečan pad', 'oba niza izravnata su Wilderovim postupkom, n = 14'],
      ['RSI', 'RSI = 100 − 100 / (1 + RS)'],
      ['Ulaz i izlaz', 'ulaz kada RSI < 30,  izlaz kada RSI > 70']
    ],
    experiment: ["Pustite simulaciju dan po dan, a zatim podignite donji prag sa 30 na 40 i uporedite broj kupovina."],
    practice: [
      "Na stvarnim podacima RSI je prvi put posle početka testa pao ispod 30 dana 21. januara 2022. godine, na 26.5, pa se SPY drži od zatvaranja tog dana po ceni 411.08. RSI je 12. avgusta 2022. dostigao 72.1 i signal je prešao na 0, a zatvaranje je tada bilo 403.85. Trgovina je zatvorena sa malim gubitkom, jer prelazak RSI preko 70 ne znači da je cena iznad cene ulaska.",
      "Od 2016. do novembra 2024. bilo je 9 ulaza i 9 zatvorenih trgovina, od kojih 8 dobitnih, sa prosečnim prinosom od 6.4%. Strategija je u tržištu 34% dana. Najveći pad ipak je iznosio 28.4%, a devet trgovina je premalo za pouzdan zaključak. Šarpov koeficijent je 0.44 na treningu i 0.60 na testu, a Kupi i drži ima 0.98 i 0.63."
    ]
  },
  'p12-s3': {
    theory: [
      "Kretanje cene koje jača ima izgleda da se još neko vreme nastavi. Strategija zato ne traži povratak ka proseku, nego prati smer kretanja pomoću razlike dva pokretna proseka, koja se naziva **MACD**.",
      "Polazi se od **pokretnog proseka**, proseka poslednjih n cena, koji izravnava dnevna kolebanja. **Eksponencijalni pokretni prosek (EMA)** daje veću težinu novijim cenama. Svaki novi EMA je ponderisani zbir današnje cene i jučerašnjeg EMA. To je diskretni sistem prvog reda, u kome je stanje sistema jučerašnji EMA, ulaz je današnja cena, a koeficijent α određuje koliko brzo sistem zaboravlja prošlost. Kratki EMA brzo prati cenu, a dugi sporo.",
      "Razlika kratkog i dugog EMA je **MACD**. Kada cena raste, kratki prosek je iznad dugog i MACD je pozitivan. **Signalna linija** je EMA samog MACD-a sa 9 dana, pa je sporija od njega. Razlika MACD-a i signalne linije je **histogram**, koji pokazuje da li MACD jača ili slabi. Strategija kupuje kada je histogram pozitivan, odnosno kada MACD pređe iznad signalne linije.",
      "Izračunajte eksponencijalni prosek cene za 12 i za 26 dana.",
      "Oduzmite dugi prosek od kratkog i tako dobijate MACD.",
      "Nad dobijenim vrednostima izračunajte eksponencijalni prosek od 9 dana, odnosno signalnu liniju.",
      "Kada MACD pređe iznad signalne linije, signal postaje 1 i SPY se drži od narednog dana.",
      "Kada MACD siđe na signalnu liniju ili ispod nje, signal postaje 0."
    ],
    table: {"headers": ["Parametar", "Početna vrednost", "Vrednosti pri optimizaciji"], "rows": [["Kratki prosek", "12 dana", "6, 8, 10, 12 i 16"], ["Dugi prosek", "26 dana", "20, 26, 32 i 40"], ["Signalna linija", "9 dana", "ne menja se"]]},
    kod: {naslov: "Python, MACD i pravilo trgovanja", tekst: `def macd_linije(brzi=12, spori=26, sig=9):
    m = c.ewm(span=brzi, adjust=False).mean() - c.ewm(span=spori, adjust=False).mean()
    return m, m.ewm(span=sig, adjust=False).mean()

def macd(brzi=12, spori=26, sig=9):
    m, s = macd_linije(brzi, spori, sig)
    return (m > s).astype(float)`},
    formulas: [
      ['Pokretni prosek', 'SMA_n(C_t) = (C_t + … + C_{t−n+1}) / n', 'prost prosek poslednjih n cena, sa istom težinom za svaku'],
      ['Eksponencijalni prosek', 'EMA_t = α · C_t + (1 − α) · EMA_{t−1}', 'α = 2/(n + 1), a prva vrednost jednaka je prvoj ceni'],
      ['MACD i signalna linija', 'MACD = EMA₁₂(C) − EMA₂₆(C),  S = EMA₉(MACD)'],
      ['Histogram', 'H_t = MACD_t − S_t'],
      ['Signal', 'signal_t = 1 ako je MACD > S, inače 0']
    ],
    experiment: ["Pratite preseke dve linije, a zatim smanjite kratki prosek na 6 i uporedite broj kupovina."],
    practice: [
      "Na stvarnim podacima MACD je 9. januara 2023. prešao iznad signalne linije (−1.58 prema −1.94), pa je SPY držan do 10. februara, kada je MACD (4.95) pao ispod signalne linije (5.01).",
      "Ovo pravilo menja stanje često. Od 2016. do novembra 2024. bilo je 95 ulaza, od kojih 47 dobitnih, sa prosečnim prinosom od 0.67% i najvećim padom od 16.2%. Pozicija preuzeta iz 2015. nije uračunata, a poslednja pozicija je na kraju podataka još otvorena, pa je zatvorenih trgovina 94. Trošak od 0.1% po promeni pozicije odnosi primetan deo zarade. Na celom periodu godišnji prinos je 9.08% bez troška i 6.78% sa troškom."
    ]
  },
  'p12-s4': {
    theory: [
      "Cena koja je mnogo niža od svog skorašnjeg proseka često mu se vrati. **Bolindžerove trake** određuju šta je „mnogo“ prema tome koliko je cena poslednjih dana kolebala. Kupuje se ispod donje trake, a prodaje kada se cena vrati iznad proseka.",
      "Srednja linija je **pokretni prosek** poslednjih n zatvaranja. Kolebanje se meri **standardnom devijacijom cena** istih n dana, i to onom koja deli sa n, a ne sa n − 1, jer prozor smatramo celim skupom koji opisujemo, a ne uzorkom. Što je kolebanje veće, trake su šire.",
      "Donja traka je za k standardnih devijacija ispod srednje linije. **Standardizovano odstupanje** z pokazuje za koliko standardnih devijacija je cena iznad ili ispod srednje linije, pa je cena ispod donje trake kada je z manje od −k. **Širina traka** računa se kao 2kσ podeljeno srednjom linijom i pokazuje koliko je tržište nemirno.",
      "Izračunajte prosek poslednjih 20 zatvaranja.",
      "Izračunajte standardnu devijaciju istih 20 cena.",
      "Od proseka oduzmite dve devijacije i tako dobijate donju traku.",
      "Kada zatvaranje padne ispod donje trake, signal postaje 1 i SPY se drži od narednog dana.",
      "Kada zatvaranje pređe prosek, signal postaje 0."
    ],
    table: {"headers": ["Parametar", "Početna vrednost", "Vrednosti pri optimizaciji"], "rows": [["Dužina proseka n", "20 dana", "10, 15, 20, 25, 30, 40 i 50"], ["Širina trake k", "2", "1, 1.5, 2 i 2.5"]]},
    kod: {naslov: "Python, Bolindžerove trake i pravilo trgovanja", tekst: `def trake(n=20, k=2):
    sredina = c.rolling(n).mean()
    sigma = c.rolling(n).std(ddof=0)
    return zadrzi(c < sredina - k * sigma, c > sredina)`},
    formulas: [
      ['Srednja linija i standardna devijacija', 'M_t = SMA_n(C_t),  σ_t = √( Σ (C_i − M_t)² / n )', 'zbir ide po poslednjih n zatvaranja, a deli se sa n'],
      ['Donja traka', 'D = SMAₙ(C) − k · σₙ(C)'],
      ['Odstupanje i širina', 'z_t = (C_t − M_t) / σ_t,  W_t = 2kσ_t / M_t'],
      ['Ulaz i izlaz', 'ulaz kada C < D,  izlaz kada C > SMAₙ(C)']
    ],
    experiment: ["Pratite kada cena prođe ispod donje trake, a zatim smanjite k na 1 i uporedite broj i dužinu trgovina."],
    practice: [
      "Na stvarnim podacima zatvaranje od 424.01 dana 19. januara 2022. bilo je ispod donje trake od 427.22 (srednja linija 440.46, z = −2.48), pa je SPY držan do 2. februara, kada je zatvaranje 429.26 prešlo srednju liniju od 425.74.",
      "Od 2016. do novembra 2024. bilo je 38 ulaza i 38 zatvorenih trgovina, od kojih 32 dobitna, sa prosečnim prinosom od 0.97%. Najgora trgovina donela je gubitak od 15.0%, pa je najveći pad 29.7% uprkos velikom udelu dobitnih. Strategija je u tržištu samo 17% dana. Šarpov koeficijent je 0.23 na treningu i 0.71 na testu."
    ]
  },
  'p12-kombinacija': {
    theory: [
      "Kupovina posle pada ima više smisla kada tržište dugoročno raste i kada je mirno. Zato strategija spaja tri kriterijuma, a svaki ima jedan zadatak. **Prosek od 200 dana** proverava trend, **RSI** da li je cena upravo pala, a **volatilnost** koliko je tržište nemirno.",
      "To je sistem odlučivanja sa više kriterijuma. Za ulaz moraju biti ispunjena sva tri uslova istovremeno (logičko I), a za izlaz je dovoljan jedan od dva (logičko ILI), RSI iznad 65 ili volatilnost iznad 25%. Zato je ulaz oprezan, a izlaz brz.",
      "Proverite da li je cena iznad proseka od 200 dana.",
      "Proverite da li je RSI ispod 45.",
      "Izračunajte volatilnost, odnosno standardnu devijaciju poslednjih 20 dnevnih prinosa preračunatu na godinu, i proverite da li je ispod 25%.",
      "Ako su sva tri uslova ispunjena, signal postaje 1 i SPY se drži od narednog dana.",
      "Signal postaje 0 pošto RSI pređe 65 ili volatilnost pređe 25%."
    ],
    table: {"headers": ["Parametar", "Početna vrednost", "Vrednosti pri optimizaciji"], "rows": [["Prosek za trend", "200 dana", "ne menja se"], ["Dužina RSI", "14 dana", "ne menja se"], ["RSI za ulaz", "45", "35, 40, 45 i 50"], ["RSI za izlaz", "65", "55, 60, 65, 70 i 75"], ["Granica volatilnosti za 20 dana", "25%", "ne menja se"]]},
    kod: {naslov: "Python, kombinovano pravilo", tekst: `def volatilnost(dana=20):
    return c.pct_change().rolling(dana).std() * np.sqrt(252)

def kombinacija(ulaz_rsi=45, izlaz_rsi=65, granica=0.25, trend=True, mir=True):
    r = indeks_rsi()
    v = volatilnost()
    ulaz = r < ulaz_rsi
    izlaz = r > izlaz_rsi
    if trend:
        ulaz &= c > c.rolling(200).mean()
    if mir:
        ulaz &= v < granica
        izlaz |= v > granica
    return zadrzi(ulaz, izlaz)`},
    formulas: [
      ['Volatilnost', 'σ = s₂₀(r) · √252', 's₂₀ je standardna devijacija poslednjih 20 dnevnih prinosa'],
      ['Ulaz', 'C > SMA₂₀₀  ∧  RSI < 45  ∧  σ < 25%'],
      ['Izlaz', 'RSI > 65  ∨  σ > 25%']
    ],
    rezultati: {
      tekst: "Uloga svakog filtera vidi se kada se dodaju jedan po jedan. Prve četiri kolone odnose se na trening period, a poslednja pokazuje isto pravilo na testu.",
      table: {
        headers: ['Varijanta', 'Godišnji prinos', 'Volatilnost', 'Šarpov koeficijent', 'Najveći pad', 'Šarp na testu'],
        rows: [
          ['samo RSI, 45 i 65', '13.12%', '16.02%', '0.85', '−30.58%', '0.44'],
          ['RSI i trend', '13.12%', '16.02%', '0.85', '−30.58%', '0.77'],
          ['RSI i volatilnost', '11.37%', '10.42%', '1.09', '−18.15%', '0.57'],
          ['sva tri uslova', '11.37%', '10.42%', '1.09', '−18.15%', '0.50']
        ]
      },
      napomena: "Trening je 2016. do 2021. Filter volatilnosti smanjuje volatilnost i najveći pad, pa raste Šarpov koeficijent. Filter trenda na treningu ništa ne menja, jer nijedan ulaz u tom periodu nije isključio. Na testu se razlika vidi, ali se pravilo ne menja posle gledanja testa. Da jeste, test bi postao deo izbora."
    },
    experiment: ["Pomerajte izabrani dan i pročitajte ispod grafikona koji uslov nije ispunjen."],
    practice: [
      "Od 2016. do novembra 2024. bilo je 27 ulaza i 27 zatvorenih trgovina, od kojih 24 dobitna, sa prosečnim prinosom od 3.0%. Pozicija otvorena 10. decembra 2015. prenosi se u 2016, ali nije uračunata. Najveći pad na treningu je 18.15%, a strategija je u tržištu 36% dana. Šarpov koeficijent je 1.09 na treningu i 0.50 na testu. Zbog tri uslova ulazi su retki, na testu ih je samo 5."
    ]
  },
  'p12-pregled': {
    theory: [
      "Četiri strategije porede se na istim podacima, uz iste troškove i iste definicije merila. Kao merilo služi strategija **kupi i drži**, koja kupuje SPY na početku i drži ga do kraja bez ikakvih promena.",
      "Svako pravilo počiva na određenoj slici tržišta, pa se uslovi u kojima ima smisla razlikuju. RSI i Bolindžerove trake imaju smisla kada se cena posle većih padova vraća ka uobičajenom nivou, na primer u bočnom ili umereno rastućem tržištu. U dugom padu mogu da ulaze više puta pre nego što se pad završi. MACD ima smisla kada se kretanja cene nastavljaju nedeljama i u rastu i u padu, dok u bočnom tržištu menja poziciju često i plaća troškove. Četvrta strategija pretpostavlja stabilan rast sa kratkim padovima i mirnim tržištem. Ostaje van pozicije u dugim padovima i pri visokoj volatilnosti, ali tako propušta i deo oporavka posle naglih padova. Rezultati na SPY u ovom periodu to delimično potvrđuju, ali potiču sa jednog tržišta i jednog razdoblja, pa ne omogućavaju da se bilo koja strategija proglasi najboljom. Izbor zavisi od toga kakvo se tržište očekuje i koliki su troškovi, a ne od jednog broja iz tabele."
    ],
    rezultati: {
      tekst: "Na test periodu nijedna strategija nije imala veći godišnji prinos od strategije kupi i drži, a sve četiri imale su manji najveći pad. Manji pad delom potiče od toga što strategije dobar deo vremena provode van pozicije, od 17% do 53% dana u tržištu, pa ga ne treba tumačiti kao dokaz da pravilo bira dobre trenutke. Po Šarpovom koeficijentu na treningu bolja je samo kombinacija (1.09 prema 0.98), a na testu samo Bolindžerove trake (0.71 prema 0.63). Nijedna strategija nije bolja na oba perioda.",
      table: {
        headers: ['Strategija', 'Šarp na treningu', 'Godišnji prinos na testu', 'Šarp na testu', 'Najveći pad na testu', 'Ulaza na testu'],
        rows: [
          ['RSI(14), 30 i 70', '0.44', '8.0%', '0.60', '−20.6%', '3'],
          ['MACD, 12, 26 i 9', '0.87', '3.7%', '0.37', '−15.2%', '30'],
          ['Bolindžerove trake, 20 i 2', '0.23', '7.5%', '0.71', '−9.2%', '14'],
          ['Trend, RSI i volatilnost, 45 i 65', '1.09', '4.4%', '0.50', '−13.8%', '5'],
          ['Kupi i drži', '0.98', '10.1%', '0.63', '−24.5%', '1']
        ]
      },
      napomena: "SPY, dnevne cene prilagođene za dividende, od 2. januara 2015. do 29. novembra 2024. Trening je 2016. do 2021, a test 2022. do 29. novembra 2024. Parametri su početni. Trošak je 0.1% po promeni pozicije, a pozicija zarađuje prinos od zatvaranja signala do narednog zatvaranja. Šarpov koeficijent je godišnji, bez bezrizične stope. Za Kupi i drži jedan ulaz je kupovina na početku perioda."
    }
  },
  'op-trazenje': {
    theory: [
      "Strategija ima parametre, na primer prag RSI, dužinu proseka ili širinu traka. **Optimizacija** je traženje onih vrednosti parametara koje po unapred izabranom merilu daju najbolji rezultat na trening periodu. Test period se u tom izboru ne koristi, jer služi da se izabrani parametri kasnije nezavisno provere.",
      "Svaki optimizacioni problem ima četiri dela. **Vektor parametara** θ čine brojevi koje menjamo, na primer θ = (n, k) za Bolindžerove trake. **Dopustivi prostor** Θ je skup vrednosti koje parametri smeju da uzmu, na primer n ∈ {10, 15, 20, 25, 30, 40, 50} i k ∈ {1, 1.5, 2, 2.5}. **Ograničenja** isključuju besmislene kombinacije, na primer brzi prosek koji je duži od sporog. **Funkcija cilja** S(θ) jednim brojem kaže koliko je kombinacija dobra. Ovde je to Šarpov koeficijent posle troškova na trening periodu. Prinos se ne koristi kao merilo, jer bi optimizacija tada birala najrizičnija rešenja.",
      "Treba razlikovati dve vrste parametara. **Parametri strategije**, poput praga RSI ili dužine proseka, određuju kako strategija trguje, i njih tražimo. **Parametri algoritma**, poput budžeta evaluacija, veličine populacije, verovatnoće mutacije ili broja početnih pokušaja, određuju kako teče sama pretraga. Njih zadajemo unapred i ne optimizujemo ih.",
      "Kada strategija ima dva parametra, ceo prostor pretrage može se prikazati kao **mapa funkcije cilja**. Svaka kombinacija je jedno polje, a boja polja je vrednost funkcije cilja. Svi algoritmi traže najbolje polje na toj mapi, a razlikuju se samo po tome koja polja izračunaju i kojim redom. Mapa u delu Primer prikazuje prostor pretrage za sve četiri strategije, sa Šarpovim koeficijentom na treningu, na testu i njihovom razlikom.",
      "Na mapi ne tražimo samo najbolje polje, nego **stabilnu oblast**, odnosno deo mape u kome su i susedna polja dobra. Usamljeno dobro polje često je posledica nekoliko srećnih trgovina, pa nestaje već pri maloj promeni parametra.",
      "Broj kombinacija dobija se množenjem broja vrednosti svih parametara. Dva parametra sa 7 i 4 vrednosti daju 28 kombinacija, a pet parametara sa po deset vrednosti već 100 000. Kada je jedno testiranje skupo, sve kombinacije se ne mogu izračunati, pa se koriste algoritmi koji biraju koje kombinacije vredi izračunati. Nijedan od njih ne štiti od preteranog prilagođavanja podacima, pa je provera na testu potrebna uz svaki algoritam.",
      "**Pretraga po mreži** (eng. grid search) za svaki parametar zadaje konačan spisak vrednosti i izračunava funkciju cilja za svaku kombinaciju. Daje potpunu mapu zadatog prostora, pa se na njoj odmah vidi i stabilna oblast, a isti ulaz uvek daje isti ishod. Slabost je broj kombinacija, koji raste množenjem, pa je pretraga po mreži praktična samo za jedan do tri parametra sa malim brojem vrednosti. Vrednosti između zadatih tačaka ostaju neproverene.",
      "**Nasumična pretraga** (eng. random search) unapred određuje budžet od B evaluacija i iz prostora od M kombinacija nasumično izvlači B različitih kombinacija, bez ponavljanja. Ne uči iz prethodnih pokušaja, ali njen budžet ne zavisi od broja parametara, pa je korisna kada parametara ima mnogo, a samo neki bitno utiču na rezultat. Njena pouzdanost može se izračunati. Ako je među M kombinacija K dobrih, verovatnoća da bar jedna od B izvučenih bude dobra je 1 − C(M − K, B) / C(M, B), gde je C(a, b) broj načina da se od a kombinacija izabere b. Za MACD prostor sa M = 280, K = 14 dobrih (5%) i B = 40 ta verovatnoća je oko 89%. Približni obrazac 1 − (1 − q)^B važi za izvlačenje sa vraćanjem i daje 87%, pa je razlika mala sve dok je B malo u odnosu na M.",
      "**Genetski algoritam** oponaša prirodnu selekciju. Čuva populaciju kombinacija, koje se nazivaju jedinke, i u svakoj generaciji ponavlja tri koraka. **Selekcija** zadržava bolju polovinu populacije kao roditelje. **Ukrštanje** pravi dete od dva različita roditelja, tako da svaki parametar deteta sa verovatnoćom 1/2 dolazi od jednog ili drugog roditelja. **Mutacija** sa verovatnoćom 0.3 zamenjuje jedan parametar deteta nasumičnom vrednošću iz dopustivog skupa. Ako takvo dete već postoji, zamenjuje se kombinacijom koja još nije isprobana. Selekcija i ukrštanje skupljaju pretragu oko dobrih rešenja, a mutacija čuva mogućnost da se pronađe nešto novo. Algoritam ne garantuje najbolju kombinaciju, a ishod zavisi od slučajnog semena, veličine populacije, verovatnoće mutacije i broja generacija.",
      "**Bajesova optimizacija** uči iz svih dosadašnjih evaluacija. Počinje sa 10 nasumičnih kombinacija, a zatim gradi **surogatni model**, odnosno jeftinu procenu funkcije cilja na osnovu do tada isprobanih kombinacija. Ovde je to Gausov proces sa Maternovim jezgrom. Za svaku neisprobanu kombinaciju model daje dve vrednosti, očekivanu vrednost μ i **neizvesnost** σ. Neizvesnost je mala blizu isprobanih kombinacija, a velika daleko od njih.",
      "Sledeću kombinaciju bira **akviziciona funkcija**, ovde očekivano poboljšanje (eng. expected improvement, EI). Ona daje prednost dvema vrstama kombinacija, onima sa velikim μ, gde se iskorišćava ono što je već poznato, i onima sa velikim σ, gde se istražuje nepoznato. Prvi sabirak formule raste sa μ, a drugi sa σ, pa se pretraga ne zaglavi ni u poznatoj ni u neistraženoj oblasti. Posle svake evaluacije model se obnavlja, a postupak se ponavlja dok se ne potroši budžet. Pošto pažljivo bira svaki pokušaj, Bajesova optimizacija se koristi kada jedno testiranje traje dugo. Kod funkcije cilja sa mnogo šuma model može da preceni slučajno dobre kombinacije.",
      "Algoritmi se porede na MACD strategiji sa tri parametra (brzi prosek, spori prosek i signalna linija), čiji prostor ima 280 dopustivih kombinacija. Svi algoritmi imaju isti budžet od 40 jedinstvenih evaluacija, odnosno oko 14% prostora. Funkcija cilja je unapred izračunata, pa se meri kvalitet pretrage, a ne trajanje backtesta. Posle 40 evaluacija medijana najboljeg rezultata iz 5 ponavljanja je 1.019 za nasumičnu pretragu, 1.004 za genetski algoritam i 1.019 za Bajesovu optimizaciju, a maksimum mreže je 1.043, za kombinaciju 8, 35 i 3. Razlike su male, jer je prostor mali, a pet ponavljanja je premalo da bi se algoritmi rangirali. Pretraga koja uči imala bi prednost tek kod skupog testiranja i većeg prostora."
    ],
    table: {"headers": ["Algoritam", "Kako radi", "Koraci", "Prednost", "Ograničenje", "Kada se koristi"], "rows": [["Pretraga po mreži", "Izračunava funkciju cilja za svaku kombinaciju unapred zadatih vrednosti parametara.", "1. Za svaki parametar zadajte konačan spisak vrednosti.\n2. Napravite sve kombinacije tih vrednosti i izbacite nedozvoljene.\n3. Za svaku kombinaciju izračunajte funkciju cilja.\n4. Izaberite kombinaciju sa najvećom vrednošću funkcije cilja.", "Nijedna kombinacija iz zadatog prostora nije preskočena, rezultat je ponovljiv, a ceo prostor može se prikazati kao mapa.", "Broj kombinacija jednak je proizvodu broja vrednosti svih parametara, pa sa svakim novim parametrom raste višestruko. Vrednosti između zadatih tačaka ostaju neproverene.", "Mali broj parametara sa malim brojem vrednosti, kada je jedno izračunavanje funkcije cilja brzo."], ["Nasumična pretraga", "Izračunava funkciju cilja za unapred zadat broj nasumično izabranih kombinacija.", "1. Odredite dopustive vrednosti svakog parametra.\n2. Zadajte budžet, odnosno broj kombinacija koje ćete izračunati.\n3. Nasumično izaberite toliko različitih kombinacija i za svaku izračunajte funkciju cilja.\n4. Izaberite najbolju među izračunatim kombinacijama.", "Trajanje pretrage određuje se budžetom, bez obzira na veličinu prostora. Kada samo neki parametri bitno utiču na rezultat, gotovo svaki pokušaj isproba novu vrednost tih parametara.", "Ne koristi rezultate prethodnih pokušaja, pa usku dobru oblast može da promaši. Ishod zavisi od slučajnog semena.", "Veliki prostor sa mnogo parametara, kao prvi i najjednostavniji postupak i kao osnova za poređenje sa drugim algoritmima."], ["Genetski algoritam", "Održava populaciju kombinacija i u svakoj generaciji pravi nove kombinacije od najboljih.", "1. Napravite početnu populaciju nasumičnih kombinacija, koje se nazivaju jedinke.\n2. Za svaku jedinku izračunajte funkciju cilja.\n3. Selekcija: najbolje jedinke postaju roditelji.\n4. Ukrštanje: od parametara dva roditelja nastaje dete.\n5. Mutacija: sa malom verovatnoćom poneki parametar deteta dobija nasumičnu vrednost.\n6. Roditelji i deca čine novu generaciju, pa se postupak ponavlja od koraka 2 dok se ne dostigne zadati broj generacija.", "Pokušaje troši uglavnom oko dobrih rešenja, pa u velikom prostoru dobru kombinaciju nalazi uz mali deo evaluacija. Ne zahteva da funkcija cilja bude glatka.", "Ne garantuje najbolju kombinaciju i može da se zadrži oko lokalnog maksimuma. Rezultat zavisi od semena, veličine populacije, verovatnoće mutacije i broja generacija.", "Veliki prostor sa više parametara, kada je pretraga po mreži preskupa."], ["Bajesova optimizacija", "Iz svih dosadašnjih rezultata procenjuje funkciju cilja i bira kombinaciju od koje očekuje najveće poboljšanje.", "1. Izračunajte funkciju cilja za nekoliko nasumičnih kombinacija.\n2. Na osnovu dobijenih rezultata napravite surogatni model, koji za svaku neisprobanu kombinaciju daje očekivanu vrednost μ i neizvesnost σ.\n3. Akvizicionom funkcijom, koja odmerava očekivanu vrednost i neizvesnost, izaberite sledeću kombinaciju.\n4. Izračunajte funkciju cilja za izabranu kombinaciju, dodajte rezultat modelu i ponavljajte od koraka 2 dok se ne potroši budžet.", "Svaki naredni pokušaj bira na osnovu svih prethodnih, pa do dobre kombinacije obično dolazi uz manje evaluacija od nasumične pretrage.", "Model se obnavlja posle svake evaluacije, što se isplati samo kada je jedno izračunavanje funkcije cilja skuplje od toga. Kod funkcije cilja sa mnogo šuma model može da preceni slučajno dobre kombinacije.", "Jedno izračunavanje funkcije cilja je skupo, pa broj evaluacija mora biti mali."]]},
    formulas: [
      ['Broj kombinacija', 'K = k₁ · k₂ · … · kₘ', 'kᵢ je broj vrednosti i-tog parametra'],
      ['Izbor parametara', 'θ* = argmax S(θ)', 'S(θ) je merilo izračunato na trening periodu'],
      ['Nasumična pretraga', 'P = 1 − C(M − K, B) / C(M, B)', 'M je broj kombinacija, K broj dobrih među njima, a B broj različitih izvučenih kombinacija, bez ponavljanja'],
      ['Ukrštanje', 'θ_dete = θ_roditelj sa verovatnoćom 1/2 po parametru', 'svaki parametar deteta dolazi od prvog ili drugog roditelja'],
      ['Očekivano poboljšanje', 'EI(θ) = (μ − f* − ξ) Φ(z) + σ φ(z)', 'f* je najbolja do sada izmerena vrednost, ξ = 0.01 prag poboljšanja, a Φ i φ su funkcija raspodele i gustina standardne normalne raspodele']
    ],
    experiment: [
      "Na prvoj mapi izaberite strategiju i prikaz Šarpovog koeficijenta na treningu, pa pronađite najbolje polje i pogledajte susedna. Zatim prebacite prikaz na test i uporedite ista polja. Druga simulacija prikazuje jednu generaciju genetskog algoritma na MACD prostoru, a treća Bajesovu optimizaciju, odnosno zašto je model izabrao baš tu kombinaciju. Poslednji grafikon poredi sva tri algoritma pod istim budžetom."
    ]
  },
  'op-provera': {
    theory: [
      "Parametri su izabrani tako da daju najbolji rezultat na trening periodu, pa je taj rezultat po pravilu bolji od onoga što se može očekivati na novim podacima. Deo uspeha na treningu potiče od stvarne pravilnosti tržišta, a deo od slučajnosti tog perioda, koja se neće ponoviti. Zato se izabrani parametri ocenjuju na **test periodu**, delu podataka koji nije korišćen pri izboru. Sposobnost strategije da zadrži rezultat na novim podacima naziva se **generalizacija**. Koliko je rezultat oslabio, meri **pad rezultata** D, odnosno relativno smanjenje Šarpovog koeficijenta sa treninga na test.",
      "Podela na trening i test prati četiri pravila. **Prvo**, vremenska serija deli se po vremenu, a ne nasumično, pa test uvek dolazi posle treninga, jer se strategija primenjuje na budućnost. **Drugo**, test obično obuhvata 20% do 35% podataka i dobro je da sadrži drugačije tržišne uslove od treninga. **Treće**, sve odluke donose se na treningu, i izbor parametara i izbor same strategije. **Četvrto**, test se gleda jednom, na kraju. Ako se posle pogleda na test promene parametri, test je postao deo treninga i njegov rezultat više nije nezavisna ocena.",
      "**Prekomerno prilagođavanje** (eng. overfitting) znači da izabrani parametri prate slučajnosti trening perioda, a ne pravilnost koja će se ponoviti. Na SPY se to vidi već pri izboru jednog parametra, dužine prozora Bolindžerovih traka uz k = 2. Na treningu je najbolji prozor od 35 dana, sa Šarpovim koeficijentom 0.32, a na testu isti prozor daje 0.51. Najbolji prozor na testu je 30 dana, sa 0.90. Krive treninga i testa nemaju isti oblik, pa najbolji parametar na jednom periodu nije svojstvo pravila, nego tog perioda. Izbor na celom periodu takođe daje prozor od 30 dana i 0.90 na testu, ali takav izbor nije bio moguć u januaru 2022, jer koristi i podatke posle tog trenutka. To je **curenje podataka** iz testa u trening.",
      "Koliko sam izbor najboljeg doprinosi rezultatu, vidi se na pravilima koja nemaju nikakvu vezu sa tržištem. Napravljeno je 1000 pravila koja svakih 20 dana nasumično ulaze u SPY ili izlaze iz njega. Kada se od N takvih pravila izabere ono sa najvećim Šarpovim koeficijentom na treningu, rezultat na treningu raste sa N, a rezultat na testu ostaje blizu proseka. Za N = 1 izabrano pravilo u proseku ima 0.64 na treningu i 0.38 na testu, a za N = 500 ima 1.64 na treningu i 0.46 na testu, dok je prosek svih 1000 pravila 0.66 na treningu i 0.40 na testu. Svaki broj je prosek 100 ponavljanja. Što se više kombinacija isproba, to je najbolji rezultat na treningu više precenjen.",
      "Izbor parametara proverava se sa četiri pitanja. Prve tri provere koriste test period, a četvrta samo trening. U ovoj lekciji test je već otvoren za sve četiri strategije, pa su prve tri provere **retrospektivna dijagnostika**, a ne nezavisna ocena.",
      "**Provera 1, pad na testu.** Da li izabrana kombinacija i na testu daje veći Šarpov koeficijent od početnih parametara? Ako ne daje, optimizacija na novim podacima nije donela ništa.",
      "**Provera 2, mesto na testu.** Od kolikog dela isprobanih kombinacija je izabrana kombinacija bolja na testu? Ako je bolja od većine, izbor ima smisla, a ako je oko sredine, nije bolji od nasumičnog izbora.",
      "**Provera 3, poredak.** Da li se redosled kombinacija sa treninga ponavlja na testu? Ako su dobre kombinacije na treningu ostale relativno dobre i na testu, trening nosi informaciju o budućnosti.",
      "**Provera 4, stabilna oblast.** Da li su na treningu i susedne kombinacije bile dobre, ili je izabrana kombinacija usamljen vrh? Kombinacija u sredini dobre oblasti pouzdanija je od usamljenog vrha.",
      "Treća provera koristi **Spirmanov koeficijent korelacije rangova**, koji meri koliko se poklapaju poreci kombinacija na treningu i na testu. Vrednost blizu 1 znači da je poredak ostao isti, vrednost blizu 0 da poredak sa treninga ne govori mnogo o testu, a negativna vrednost da se poredak delom obrnuo. Mreže imaju 20 do 28 kombinacija, a susedna polja nisu nezavisna, pa se koeficijent čita samo kao opis ovog uzorka, bez praga i bez testa značajnosti.",
      "Kod Bolindžerovih traka izabrane vrednosti 50 i 1 daju na testu Šarpov koeficijent 0.13, a početne 20 i 2 daju 0.71. Izabrana kombinacija bolja je na testu od samo 29% kombinacija. Spirmanov koeficijent je 0.44, pa se poredak delimično ponavlja, a susedna polja na treningu imaju prosek 0.32, blizu izabranih 0.36, pa izbor nije usamljen vrh. Ipak, najvažnije je da izabrani parametri na testu zaostaju za početnim.",
      "**Walk-forward provera** ponavlja podelu na trening i test kroz vreme. Parametri se za svaku godinu biraju na prethodne tri godine, a zatim se tom godinom trguje izabranim parametrima. Prozor se potom pomera za godinu dana i postupak se ponavlja. Trgovane godine spajaju se u jednu putanju, pa je svaki dan trgovan parametrima izabranim bez znanja o tom danu. Trošak se računa i na prelazima između godina, kada se parametri menjaju. Rezultat se poredi sa fiksnim početnim parametrima na istim godinama.",
      "Za Bolindžerove trake sa 28 kombinacija, od 2020. do novembra 2024, izabrani su redom parametri 30 i 2.5, 50 i 1, 50 i 1, 15 i 2 i 15 i 2. Walk-forward daje Šarpov koeficijent 0.02, fiksni početni parametri 20 i 2 daju 0.32, a Kupi i drži 0.78. Izabrani parametri menjaju se iz godine u godinu, što pokazuje da najbolji parametar ovde nije stabilna osobina tržišta.",
      "Provere se ne sabiraju u jednu ocenu, jer svaka odgovara na drugo pitanje. Najvažnija je prva, jer pokazuje da li je optimizacija na novim podacima donela išta u odnosu na početne parametre. Ako optimizovani parametri na testu ne nadmašuju početne, a ni walk-forward nije bolji od fiksnih parametara, zadržavaju se početni parametri, a uz rezultat se navodi i broj isprobanih kombinacija. U ovoj lekciji test je otvoren da bi se provere prikazale, pa više ne može da posluži kao nezavisna ocena. U pravom istraživanju parametri se posle otvaranja testa više ne biraju. Walk-forward je bliži nezavisnoj proveri, jer se u svakoj godini parametri biraju samo na prethodnim podacima, iako je mreža parametara zadata unapred."
    ],
    formulas: [
      ['Pad rezultata', 'D = 1 − S_test / S_trening', 'S je Šarpov koeficijent'],
      ['Spirmanov koeficijent', 'ρ = 1 − 6 Σ dᵢ² / (m (m² − 1))', 'dᵢ je razlika dva ranga, a m broj kombinacija. Skraćeni oblik važi bez izjednačenih rangova, a u kodu se računa korelacija rangova']
    ],
    table: {
      headers: ['Provera', 'RSI(14)', 'MACD', 'Bolindžer', 'Tri uslova'],
      rows: [
        ['Izabrano u trening periodu', '40 i 75', '8 i 40', '50 i 1', '45 i 65'],
        ['Šarpov koeficijent, trening pa test', '0.87 pa 0.52', '0.99 pa 0.27', '0.36 pa 0.13', '1.09 pa 0.50'],
        ['1. Pad na testu, bolje od početnih', 'ne (0.60)', 'ne (0.37)', 'ne (0.71)', 'isto kao početni'],
        ['2. Mesto na testu, bolja od datog udela kombinacija', '36%', '50%', '29%', '50%'],
        ['3. Poredak, Spirmanov koeficijent', '−0.03', '0.09', '0.44', '0.14'],
        ['4. Stabilna oblast, prosek suseda na treningu', '0.69', '0.84', '0.32', '0.81'],
        ['Walk-forward, Šarp od 2020. (Kupi i drži 0.78)', '0.51', '0.26', '0.02', '0.65'],
        ['Fiksni početni parametri, isti period', '0.38', '0.60', '0.32', '1.25']
      ]
    },
    experiment: ["Prva simulacija prikazuje izbor dužine prozora na treningu i testu. Druga prikazuje najbolje od N pravila bez ikakve prednosti, a treća walk-forward proveru za Bolindžerove trake."]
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
    ['select', 'st', 'Strategija', [['s2', 'RSI(14)'], ['s3', 'MACD i signalna linija'], ['s4', 'Bolindžerove trake'], ['s5', 'Trend, RSI i volatilnost']], 's3'],
    ['select', 'pr', 'Prikaz', [['trening', 'Šarp na treningu'], ['test', 'Šarp na testu'], ['razlika', 'Pad Šarpa, trening minus test']], 'trening']
  ], `<div class="pg-heatwrap"><div class="pg-heat" data-heat role="grid" aria-label="Šarpov koeficijent po kombinacijama parametara"></div></div>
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
    tabelaNaKlik(root.querySelector('[data-t]'), `<table><thead><tr><th scope="col">Period, početni parametri</th><th scope="col">Godišnji prinos</th><th scope="col">Šarp</th><th scope="col">Najveći pad</th><th scope="col">U tržištu</th><th scope="col">Kupovina</th></tr></thead><tbody>${re('Trening', S.res.trening)}${re('Test', S.res.test)}${re('Kupi i drži · test', D.bh.test)}</tbody></table>`);
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Najbolje na treningu', S.najbolji.join(' i ') + ', Šarp ' + fmt(S.najboljiTrening)],
      ['Isto polje na testu', fmt(S.najboljiTest)],
      ['Korelacija rangova', fmt(S.rho)],
      ['Prosek Šarpa na testu, cela mreža', fmt(S.prosekTest)],
      ['Walk-forward Šarp', fmt(S.wf[1]) + ' naspram ' + fmt(D.wfBh[1]) + ' za Kupi i drži']
    ]);
    root.querySelector('[data-f]').textContent = `Mreža ima ${S.nKomb} ${S.nKomb % 10 >= 2 && S.nKomb % 10 <= 4 && ![12, 13, 14].includes(S.nKomb % 100) ? 'kombinacije' : 'kombinacija'}. Polje koje je trening izabrao na testu daje ${fmt(S.najboljiTest)}, a prosek cele mreže je ${fmt(S.prosekTest)}. Korelacija rangova između treninga i testa iznosi ${fmt(S.rho)}, pa trening ${S.rho < 0.2 ? 'slabo ili nikako' : 'donekle'} najavljuje test.`;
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
const pocSh = (a, k = 1) => [...new Array(k).fill(NaN), ...a.slice(0, a.length - k)];
const pocMax = (a, n) => a.map((_, i) => i + 1 < n ? NaN : Math.max(...a.slice(i - n + 1, i + 1)));
const pocMin = (a, n) => a.map((_, i) => i + 1 < n ? NaN : Math.min(...a.slice(i - n + 1, i + 1)));
const pocF = (v, d = 2) => Number.isFinite(v) ? v.toFixed(d) : '–';
const uslovi = (ulaz, izlaz, veliko = false) => {
  const t = ulaz && izlaz ? 'ispunjeni su i uslov ulaza i uslov izlaza'
    : ulaz ? 'ispunjen je uslov ulaza, a uslov izlaza nije'
    : izlaz ? 'ispunjen je uslov izlaza, a uslov ulaza nije'
    : 'nije ispunjen ni uslov ulaza ni uslov izlaza';
  return veliko ? t[0].toUpperCase() + t.slice(1) : t;
};

const pocDef = {
  s2: {
    kontrole: [['range', 'lo', 'Donji prag RSI', 20, 40, 5, 30, 'raw'], ['range', 'hi', 'Gornji prag RSI', 50, 75, 5, 70, 'raw']],
    racun(c, s) {
      const r = ipStrat.rsiWilder(c, 14);
      const ulaz = c.map((_, i) => i >= 14 && r[i] < s.lo), izlaz = c.map((_, i) => r[i] > s.hi);
      return {sig: ipStrat.drziIzlaz(ulaz, izlaz), ind: {r, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [
        {weight: 3, label: 'Cena', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}]},
        {weight: 1.6, label: 'RSI(14)', min: 0, max: 100, lines: [{values: cut(ind.r), color: pgPalette.c, name: 'RSI(14)'}], hlines: [{y: s.lo, color: pgPalette.a, label: 'ulaz ' + s.lo}, {y: s.hi, color: pgPalette.down, label: 'izlaz ' + s.hi}]}
      ];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.r[t])) return `Dan ${t + 1}. RSI još nema dovoljno dana, pa se ne ulazi u poziciju.`;
      return `Dan ${t + 1}. RSI ${pocF(ind.r[t], 1)}, pa ${uslovi(ind.ulaz[t], ind.izlaz[t])}. Signal je ${sig[t]}.`;
    }
  },
  s3: {
    kontrole: [['range', 'b', 'Brzi EMA', 6, 16, 2, 12, 'raw'], ['range', 's', 'Spori EMA', 20, 40, 1, 26, 'raw']],
    racun(c, s) {
      const ema = (a, n) => { const al = 2 / (n + 1); let v = a[0]; return a.map(x => (v = al * x + (1 - al) * v)); };
      const f = ema(c, s.b), sp = ema(c, s.s), macd = c.map((_, i) => f[i] - sp[i]), lin = ema(macd, 9);
      return {sig: c.map((_, i) => macd[i] > lin[i] ? 1 : 0), ind: {macd, lin}};
    },
    paneli(c, s, k, ind, cut) {
      return [
        {weight: 3, label: 'Cena', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}]},
        {weight: 1.6, label: 'MACD i signalna linija', lines: [{values: cut(ind.macd), color: pgPalette.a, name: 'MACD'}, {values: cut(ind.lin), color: pgPalette.b, name: 'Signalna linija'}], hlines: [{y: 0, color: pgPalette.down, label: '0'}]}
      ];
    },
    tekst(c, s, t, ind, sig) {
      return `Dan ${t + 1}. MACD ${pocF(ind.macd[t])}, signalna linija ${pocF(ind.lin[t])}. MACD ${ind.macd[t] > ind.lin[t] ? 'je iznad signalne linije' : 'nije iznad signalne linije'}, pa je signal ${sig[t]}.`;
    }
  },
  s4: {
    kontrole: [['range', 'n', 'Prozor n', 10, 50, 5, 20, 'raw'], ['range', 'k', 'Širina trake k', 1, 2.5, 0.5, 2, 'raw']],
    racun(c, s) {
      const sred = ipStrat.sma(c, s.n);
      const donja = c.map((_, i) => { if (i + 1 < s.n) return NaN; const w = c.slice(i - s.n + 1, i + 1); return sred[i] - s.k * Math.sqrt(w.reduce((a, x) => a + (x - sred[i]) ** 2, 0) / s.n); });
      const ulaz = c.map((x, i) => x < donja[i]), izlaz = c.map((x, i) => x > sred[i]);
      return {sig: ipStrat.drziIzlaz(ulaz, izlaz), ind: {sred, donja, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [{weight: 3, label: 'Cena, srednja linija i donja traka', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.sred), color: pgPalette.a, name: `SMA(${s.n})`}, {values: cut(ind.donja), color: pgPalette.b, name: 'Donja traka'}]}];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.donja[t])) return `Dan ${t + 1}. Trake još nemaju dovoljno dana, pa se ne ulazi u poziciju.`;
      return `Dan ${t + 1}. Zatvaranje ${pocF(c[t])}, donja traka ${pocF(ind.donja[t])}, srednja linija ${pocF(ind.sred[t])}. ${uslovi(ind.ulaz[t], ind.izlaz[t], true)}. Signal je ${sig[t]}.`;
    }
  },
  s5: {
    kontrole: [['range', 'lo', 'RSI prag za ulaz', 35, 55, 5, 45, 'raw'], ['range', 'hi', 'RSI prag za izlaz', 55, 75, 5, 65, 'raw']],
    racun(c, s) {
      const r = ipStrat.rsiWilder(c, 14), s200 = ipStrat.sma(c, 200), p = c.map((x, i) => i ? x / c[i - 1] - 1 : 0);
      const vol = c.map((_, i) => { if (i < 20) return NaN; const w = p.slice(i - 19, i + 1), m = w.reduce((a, x) => a + x, 0) / 20; return Math.sqrt(w.reduce((a, x) => a + (x - m) ** 2, 0) / 19 * 252); });
      const ulaz = c.map((x, i) => x > s200[i] && r[i] < s.lo && vol[i] < 0.25), izlaz = c.map((_, i) => r[i] > s.hi || vol[i] > 0.25);
      return {sig: ipStrat.drziIzlaz(ulaz, izlaz), ind: {r, s200, vol, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [
        {weight: 3, label: 'Cena i prosek od 200 dana', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.s200), color: pgPalette.b, name: 'SMA(200)'}]},
        {weight: 1.4, label: 'RSI(14)', min: 0, max: 100, lines: [{values: cut(ind.r), color: pgPalette.c, name: 'RSI(14)'}], hlines: [{y: s.lo, color: pgPalette.a, label: 'ulaz ' + s.lo}, {y: s.hi, color: pgPalette.down, label: 'izlaz ' + s.hi}]},
        {weight: 1.2, label: 'Volatilnost za 20 dana, %', lines: [{values: cut(ind.vol.map(v => v * 100)), color: pgPalette.a, name: 'Volatilnost, %'}], hlines: [{y: 25, color: pgPalette.down, label: '25%'}]}
      ];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.s200[t])) return `Dan ${t + 1}. Prosek od 200 dana još nema dovoljno podataka, pa se ne ulazi u poziciju.`;
      return `Dan ${t + 1}. Cena ${c[t] > ind.s200[t] ? 'je iznad' : 'nije iznad'} proseka od 200 dana, RSI je ${pocF(ind.r[t], 1)}, a volatilnost ${pocF(ind.vol[t] * 100, 1)}%. ${uslovi(ind.ulaz[t], ind.izlaz[t], true)}. Signal je ${sig[t]}.`;
    }
  }
};

/* Dugmad i klik na grafikon samo pomeraju klizač za dan t, pa se sve ostalo crta istim putem. */
function pocUpravljanje(key, id, ugasi) {
  const root = byId('pg-' + key);
  if (!root) return ugasi;
  const t = root.querySelector('[data-k="t"]'), pusti = root.querySelector('[data-pusti]'), cv = root.querySelector('[data-c]');
  let sat = null;
  const stani = () => { clearInterval(sat); sat = null; pusti.textContent = '▶ Pusti'; };
  const idi = v => { t.value = Math.min(pocN, Math.max(1, v)); t.dispatchEvent(new Event('input', {bubbles: true})); };
  pusti.addEventListener('click', () => {
    if (sat) return stani();
    if (+t.value >= pocN) idi(200);
    pusti.textContent = '❚❚ Pauza';
    sat = setInterval(() => { idi(+t.value + 2); if (+t.value >= pocN || !root.isConnected) stani(); }, 80);
  });
  root.querySelectorAll('[data-korak]').forEach(b => b.addEventListener('click', () => { stani(); idi(+t.value + +b.dataset.korak); }));
  root.querySelector('[data-signal]').addEventListener('click', () => {
    stani();
    const sig = root.sig || [];
    let i = +t.value >= pocN ? 1 : +t.value;
    while (i < pocN - 1 && sig[i] === sig[i - 1]) i++;
    idi(i + 1);
  });
  cv.addEventListener('click', e => {
    if (!cv.xAt) return;
    stani();
    const x = e.clientX - cv.getBoundingClientRect().left;
    let best = 0;
    for (let i = 1; i < pocN; i++) if (Math.abs(cv.xAt(i) - x) < Math.abs(cv.xAt(best) - x)) best = i;
    idi(best + 1);
  });
  return () => { stani(); ugasi(); };
}

const pocSim = id => ({
  render: key => pgShell(key, 'Strategija korak po korak', 'simulirane cene, ne SPY', [
    ...pocDef[id].kontrole, ['range', 't', 'Prikaži do dana t', 1, pocN, 1, pocN, 'raw']
  ], `<div class="pg-pusti"><button type="button" data-pusti>▶ Pusti</button><button type="button" data-korak="-1">← Dan nazad</button><button type="button" data-korak="1">Sledeći dan →</button><button type="button" data-signal>Sledeći signal ⇥</button></div>
     <canvas class="ta-canvas" data-c aria-label="Cena, indikator i pozicija strategije"></canvas>
     ${pgLegend([['Kupovina (signal 0 u 1)', pgPalette.a], ['Prodaja (signal 1 u 0)', pgPalette.b], ['Izabrani dan t', pgPalette.gold]])}
     <p class="ta-feedback" data-f></p>
     <div class="ta-readout" data-read></div>
     <p class="micro">Cene su simulirane, pa rezultati nemaju veze sa pravim tržištem. Pravi rezultati na SPY nalaze se u tabeli ispod.</p>
     <div class="table-wrap" data-t></div>`),
  bind: key => pocUpravljanje(key, id, pgWire(key, (root, s) => {
    const def = pocDef[id], c = pocCene, N = pocN, t = Math.min(N, Math.max(1, s.t)) - 1;
    const {sig, ind} = def.racun(c, s);
    const cut = a => a.map((v, i) => i <= t ? v : NaN);
    const pos = [0, ...sig.slice(0, N - 1)];
    let cap = 1, bh = 1, buys = 0, sells = 0;
    for (let i = 1; i <= t; i++) {
      const r = c[i] / c[i - 1] - 1;
      cap *= (1 + pos[i] * r) * (1 - 0.001 * Math.abs(pos[i] - pos[i - 1])); bh *= 1 + r;
      if (pos[i] > pos[i - 1]) buys++; if (pos[i] < pos[i - 1]) sells++;
    }
    const buyM = [], sellM = [];
    for (let i = 1; i <= t; i++) { if (sig[i] === 1 && sig[i - 1] === 0) buyM.push({i, y: c[i], type: 'up', color: pgPalette.a}); if (sig[i] === 0 && sig[i - 1] === 1) sellM.push({i, y: c[i], type: 'down', color: pgPalette.b}); }
    const paneli = def.paneli(c, s, id, ind, cut);
    paneli[0].markers = [...buyM, ...sellM, {i: t, y: c[t], type: 'circle', r: 5, color: pgPalette.gold}];
    paneli.push({weight: 0.9, label: 'Signal na zatvaranju (1 u poziciji, 0 van pozicije)', min: -0.2, max: 1.2, lines: [{values: cut(sig.map(x => x)), color: pgPalette.d, width: 2, name: 'Signal'}]});
    root.querySelector('[data-c]').xAt = pgChart(root.querySelector('[data-c]'), {height: window.innerWidth < 600 ? 360 : 420, n: N, panels: paneli, xLabel: 'Dan', xTick: i => String(i + 1)}).xAt;
    root.sig = sig;
    const prom = sig[t] !== (t ? sig[t - 1] : 0) ? `Signal se promenio sa ${t ? sig[t - 1] : 0} na ${sig[t]}, pa se dana ${t + 2} ${sig[t] ? 'kupuje' : 'prodaje'}, uz trošak 0.1%.` : `Signal je isti kao prethodnog dana, pa se pozicija ne menja.`;
    root.querySelector('[data-f]').textContent = def.tekst(c, s, t, ind, sig) + ' ' + prom;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Pozicija na dan t', pos[t] ? '1, u poziciji' : '0, van pozicije'], ['Pozicija sutra', sig[t] ? '1, u poziciji' : '0, van pozicije'],
      ['Kupovina do dana t', String(buys)], ['Kapital strategije', pocF(cap * 100, 1)], ['Kapital kupi i drži', pocF(bh * 100, 1)]
    ]);
    const D = window.strategijeSeminar;
    if (D && D[id]) {
      const S = D[id], re = (n, m) => `<tr><th scope="row">${n}</th><td>${pocF(m[0] * 100, 1)}%</td><td>${pocF(m[1])}</td><td>${pocF(m[2] * 100, 1)}%</td><td>${Math.round(m[3] * 100)}%</td><td>${m[4]}</td></tr>`;
      tabelaNaKlik(root.querySelector('[data-t]'), `<table><caption>Rezultati na SPY, početni parametri ${esc(S.pocetni.join(' i '))}</caption><thead><tr><th scope="col">Period</th><th scope="col">Godišnji prinos</th><th scope="col">Šarp</th><th scope="col">Najveći pad</th><th scope="col">U tržištu</th><th scope="col">Kupovina</th></tr></thead><tbody>${re('Trening 2016–2021', S.res.trening)}${re('Test 2022–2024', S.res.test)}${re('Kupi i drži, test', D.bh.test)}</tbody></table>`);
    }
  }))
});
['s2', 's3', 's4', 's5'].forEach(id => { stepWidgets['pocetnaSim_' + id] = pocSim(id); });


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
        {weight: 0.55, label: 'Pozicija (1 u poziciji, 0 van pozicije)', min: -0.2, max: 1.2, fmt: v => (Math.abs(v) < 0.05 || Math.abs(v - 1) < 0.05) ? v.toFixed(0) : '', lines: [{values: pos, color: pgPalette.d, width: 2, name: 'Pozicija'}]}
      ]
    });
    const sve = S.trgovine, t = sve.filter(x => x[0] >= D.od), preneta = sve.length - t.length, w = t.filter(x => x[2] > 0).length, pr = t.map(x => x[2]), dn = t.map(x => x[3]);
    const un = Math.round(pos.reduce((a, b) => a + b, 0) / n * 100);
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Ulaza od 2016.', String(t.length)], ['Zatvorenih trgovina', String(t.filter(x => x[1] !== null).length)], ['Preuzeta iz 2015, otvorena na kraju', `${preneta}, ${t.filter(x => x[1] === null).length}`], ['Dobitnih među ulazima', `${w} od ${t.length}, ${Math.round(w / t.length * 100)}%`],
      ['Prosečna trgovina', f(pr.reduce((a, b) => a + b, 0) / t.length, 2)], ['Najbolja, najgora', `${f(Math.max(...pr))}, ${f(Math.min(...pr))}`],
      ['Prosečno trajanje', Math.round(dn.reduce((a, b) => a + b, 0) / t.length) + ' dana'], ['Najduža pozicija', Math.max(...dn) + ' dana'],
      ['Najveći pad strategije, Kupi i drži', `${f(Math.min(...S.pad), 1)}, ${f(Math.min(...S.padBh), 1)}`]
    ]);
    root.querySelector('[data-f]').textContent = `Kapital od 1 narastao je do ${S.kapital[n - 1].toFixed(2)} za strategiju i do ${S.bh[n - 1].toFixed(2)} za Kupi i drži. Nedeljna tačka pokazuje stanje na kraju nedelje, a pozicija u donjem panelu je 1 kada se drži SPY. Pređite mišem preko grafikona da biste videli vrednosti.`;
    tabelaNaKlik(root.querySelector('[data-god]'), `<table><caption>Prinos po godinama posle troškova</caption><thead><tr><th scope="col">Godina</th><th scope="col">Strategija</th><th scope="col">Kupi i drži</th><th scope="col">Razlika</th><th scope="col">Dana u tržištu</th></tr></thead><tbody>${Object.entries(S.godine).map(([y, v]) => `<tr><th scope="row">${y}</th><td>${f(v[0])}</td><td>${f(v[1])}</td><td>${f(v[0] - v[1])}</td><td>${Math.round(v[2] * 100)}%</td></tr>`).join('')}</tbody></table>`);
    tabelaNaKlik(root.querySelector('[data-trg]'), `<table><caption>Sve trgovine, redom, prinos posle troškova obe strane</caption><thead><tr><th scope="col">Ulaz</th><th scope="col">Izlaz</th><th scope="col">Dana</th><th scope="col">Prinos</th></tr></thead><tbody>${sve.map(x => `<tr><td>${x[0] < D.od ? x[0] + ' (iz 2015)' : x[0]}</td><td>${x[1] || 'još otvorena'}</td><td>${x[3]}</td><td>${f(x[2], 2)}</td></tr>`).join('')}</tbody></table>`);
  })
});
['s2', 's3', 's4', 's5'].forEach(id => { stepWidgets['pocetnaStvarno_' + id] = serSe(id); });

/* ===== Četiri strategije na jednom mestu, struktura i signali na stvarnom SPY ===== */
const pregledDef = {
  s2: {ime: 'RSI', s: {lo: 30, hi: 70},
    ideja: 'Posle niza izrazitih padova očekuje se oporavak, pa se tada kupuje, a prodaje se posle niza izrazitih rastova.',
    tok: ['RSI(14)', 'RSI padne ispod 30', 'RSI pređe 70', 'Donji i gornji prag']},
  s3: {ime: 'MACD', s: {b: 12, s: 26},
    ideja: 'SPY se drži dok je MACD iznad signalne linije, što se tumači kao jačanje rasta ili slabljenje pada.',
    tok: ['MACD i signalna linija', 'MACD pređe iznad linije', 'MACD padne ispod linije', 'Dužine dva proseka']},
  s4: {ime: 'Bolindžerove trake', s: {n: 20, k: 2},
    ideja: 'Kada je cena neuobičajeno niska u odnosu na skorašnji prosek, očekuje se povratak ka njemu.',
    tok: ['Prosek 20 dana i trake', 'Cena ispod donje trake', 'Cena iznad srednje linije', 'Dužina i širina']},
  s5: {ime: 'Trend, RSI i volatilnost', s: {lo: 45, hi: 65},
    ideja: 'Kupuje se posle kratkog pada u mirnom rastućem tržištu, uz tri uslova sa različitim zadacima.',
    tok: ['SMA(200), RSI(14) i volatilnost', 'Trend naviše, RSI ispod 45, volatilnost ispod 25%', 'RSI iznad 65 ili volatilnost iznad 25%', 'RSI pragovi za ulaz i izlaz']}
};
const pregledTok = tok => `<ol class="tok4">${['Indikator', 'Kupovina', 'Prodaja', 'Parametri'].map((n, i) => `<li><span>${n}</span>${esc(tok[i])}</li>`).join('')}</ol>`;
Object.keys(pregledDef).forEach((id, redni) => {
  const p = pregledDef[id];
  stepWidgets['pregled_' + id] = {
    render: key => pgShell(key, `${redni + 1}. ${p.ime}`, 'SPY, 2022. i 2023.', [],
      `<p>${esc(p.ideja)}</p>${pregledTok(p.tok)}<canvas class="ta-canvas" data-c aria-label="${esc(p.ime)}, cena, indikator, kupovine i prodaje"></canvas>
       ${pgLegend([['Kupovina', pgPalette.a], ['Prodaja', pgPalette.b]])}<p class="ta-feedback" data-f></p>`),
    bind: key => pgWire(key, root => {
      const D = window.ohlcvSpy;
      if (!D) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
      const c = D.c, def = pocDef[id], {sig, ind} = def.racun(c, p.s);
      const od = D.d.findIndex(d => d >= 20220101), kraj = D.d.findIndex(d => d > 20231231), n = kraj - od;
      const cut = a => a.slice(od, kraj);
      const paneli = def.paneli(c, p.s, id, ind, cut);
      const znaci = [];
      for (let i = od; i < kraj; i++) {
        if (sig[i] && !sig[i - 1]) znaci.push({i: i - od, y: c[i], type: 'up', color: pgPalette.a});
        if (!sig[i] && sig[i - 1]) znaci.push({i: i - od, y: c[i], type: 'down', color: pgPalette.b});
      }
      paneli[0].markers = znaci;
      const datum = i => { const d = String(D.d[od + i]); return d.slice(4, 6) + '.' + d.slice(0, 4); };
      pgChart(root.querySelector('[data-c]'), {height: paneli.length > 2 ? 460 : paneli.length > 1 ? 380 : 280, n, panels: paneli, xTick: datum});
      const kup = znaci.filter(z => z.type === 'up').length;
      root.querySelector('[data-f]').textContent = `U ove dve godine broj kupovina je ${kup}, a broj prodaja ${znaci.length - kup}.${sig[od - 1] ? ' Na početku perioda pozicija je već bila otvorena.' : ''}`;
    })
  };
});

/* ===== Poređenje četiri strategije na istim podacima, kapital od 2016. ===== */
stepWidgets.pregledKapital = {
  render: key => pgShell(key, 'Kapital četiri strategije i Kupi i drži', 'SPY, 2016. do novembra 2024, početni parametri', [],
    `<canvas class="ta-canvas" data-c aria-label="Kapital četiri strategije i Kupi i drži, početak je 1"></canvas>
     ${pgLegend([['RSI', pgPalette.a], ['MACD', pgPalette.b], ['Bolindžerove trake', pgPalette.c], ['Trend, RSI i volatilnost', pgPalette.down], ['Kupi i drži', '#8a99a6'], ['Osenčeno je test razdoblje od 2022.', '#cfe0ea']])}
     <p class="ta-feedback" data-f></p>
     <p class="micro">Kapital je normalizovan na 1 na početku 2016, prikazan je jednom nedeljno i računat je posle troška od 0.1% po promeni pozicije. Cene se ne objavljuju.</p>`),
  bind: key => pgWire(key, root => {
    const D = window.strategijeSerije;
    if (!D) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
    const ids = [['s2', 'RSI', pgPalette.a], ['s3', 'MACD', pgPalette.b], ['s4', 'Bolindžerove trake', pgPalette.c], ['s5', 'Trend, RSI i volatilnost', pgPalette.down]];
    const dat = D.s2.datumi, n = dat.length;
    const test = dat.findIndex(d => d >= '2022-01-03');
    pgChart(root.querySelector('[data-c]'), {
      height: window.innerWidth < 600 ? 320 : 380, n, xLabel: 'Mesec i godina', xTick: i => dat[i].slice(5, 7) + '.' + dat[i].slice(0, 4),
      hoverTitle: i => 'Nedelja koja se završava ' + dat[i], shade: {from: test, to: n - 1},
      panels: [{weight: 1, label: 'Kapital (početak = 1)', lines: [
        ...ids.map(([id, ime, boja]) => ({values: D[id].kapital, color: boja, width: 1.8, name: ime})),
        {values: D.s2.bh, color: '#8a99a6', width: 2.2, name: 'Kupi i drži'}]}]
    });
    const kraj = ids.map(([id, ime]) => `${D[id].kapital[n - 1].toFixed(2)} za strategiju ${ime}`).join(', ');
    root.querySelector('[data-f]').textContent = `Na kraju perioda kapital iznosi ${kraj}, a za Kupi i drži ${D.s2.bh[n - 1].toFixed(2)}. Veći konačni kapital ne znači bolje pravilo ako se plaća većim padom, pa se kapital čita zajedno sa tabelom iznad.`;
  })
};

/* ===== Optimizacija, izbor dužine prozora na treningu i testu ===== */
stepWidgets.opProzor = {
  render: key => pgShell(key, 'Izbor dužine prozora Bolindžerovih traka', 'SPY, k = 2, trošak 0.1%', [
    ['check', 'ceo', 'Prikaži i ceo period, koji sadrži test', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Šarpov koeficijent po dužini prozora na treningu, testu i celom periodu"></canvas>
     ${pgLegend([['Trening 2016. do 2021.', pgPalette.a], ['Test 2022. do 2024.', pgPalette.b], ['Ceo period, sadrži test', '#8a99a6']])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p><div class="table-wrap" data-t></div>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.spyT12;
    if (!D) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
    const P = D.prozori, tr = D.poProzoru.trening, te = D.poProzoru.test, ce = D.poProzoru.ceo;
    const am = a => a.indexOf(Math.max(...a)), it = am(tr), ic = am(ce), ib = am(te);
    const linije = [{values: tr, color: pgPalette.a, width: 2.4, name: 'Trening'}, {values: te, color: pgPalette.b, width: 2.4, name: 'Test'}];
    const oznake = [{i: it, y: tr[it], color: pgPalette.a, r: 5}];
    if (s.ceo) { linije.push({values: ce, color: '#8a99a6', width: 1.8, dash: [5, 4], name: 'Ceo period'}); oznake.push({i: ic, y: ce[ic], color: '#8a99a6', r: 5}); }
    pgChart(root.querySelector('[data-c]'), {height: 300, n: P.length, xLabel: 'Dužina prozora, dani', xTick: i => String(P[i]),
      panels: [{label: 'Šarpov koeficijent', lines: linije, markers: oznake, hlines: [{y: 0, color: pgPalette.axis, dash: []}]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Izbor na treningu', `${P[it]} dana, ${pocF(tr[it])}`], ['Isti prozor na testu', pocF(te[it])],
      ['Najbolji prozor na testu', `${P[ib]} dana, ${pocF(te[ib])}`], ['Izbor na celom periodu', `${P[ic]} dana, test ${pocF(te[ic])}`]]);
    root.querySelector('[data-f]').textContent = `Najbolji prozor na treningu je ${P[it]} dana, a najbolji na testu ${P[ib]} dana. Linije treninga i testa nemaju isti oblik, pa najbolji parametar na jednom periodu nije svojstvo pravila nego tog perioda.${s.ceo ? ` Izbor na celom periodu daje ${P[ic]} dana i na testu ${pocF(te[ic])}, ali takav izbor ne bi mogao da se napravi u januaru 2022, jer gleda i dane posle te tačke.` : ''}`;
    tabelaNaKlik(root.querySelector('[data-t]'), `<table><caption>Šarpov koeficijent po dužini prozora</caption><thead><tr><th scope="col">Prozor</th><th scope="col">Trening</th><th scope="col">Test</th><th scope="col">Ceo period</th></tr></thead><tbody>${P.map((p, i) => `<tr><th scope="row">${p}</th><td>${pocF(tr[i])}</td><td>${pocF(te[i])}</td><td>${pocF(ce[i])}</td></tr>`).join('')}</tbody></table>`);
  })
};

/* ===== Optimizacija, najbolje od N pravila bez ikakve prednosti ===== */
stepWidgets.opSreca = {
  render: key => pgShell(key, 'Najbolje od N pravila koja nemaju prednost', 'SPY, 1000 nasumičnih pravila, 100 ponavljanja za svako N', [],
    `<canvas class="ta-canvas" data-c aria-label="Prosečan Šarpov koeficijent najboljeg od N nasumičnih pravila na treningu i na testu"></canvas>
     ${pgLegend([['Najbolje na treningu', pgPalette.a], ['Isto pravilo na testu', pgPalette.b]])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p><div class="table-wrap" data-t></div>`),
  bind: key => pgWire(key, root => {
    const D = window.spyT12;
    if (!D) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
    const R = D.slucajna, red = R.redovi;
    pgChart(root.querySelector('[data-c]'), {height: 280, n: red.length, xLabel: 'Broj pravila N', xTick: i => String(red[i][0]),
      panels: [{label: 'Prosečan Šarpov koeficijent', lines: [
        {values: red.map(r => r[1]), color: pgPalette.a, width: 2.4, name: 'Trening'}, {values: red.map(r => r[2]), color: pgPalette.b, width: 2.4, name: 'Test'}],
        hlines: [{y: R.prosekTrening, color: pgPalette.a, label: 'prosek svih pravila na treningu ' + pocF(R.prosekTrening)}, {y: R.prosekTest, color: pgPalette.b, label: 'prosek svih pravila na testu ' + pocF(R.prosekTest)}]}]});
    const zadnji = red[red.length - 1];
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Pravila u skupu', String(R.n)], ['Ponavljanja po vrednosti N', String(R.ponavljanja)],
      [`N = ${zadnji[0]}, trening`, pocF(zadnji[1])], [`N = ${zadnji[0]}, test`, pocF(zadnji[2])]]);
    root.querySelector('[data-f]').textContent = `Pravila nasumično ulaze u poziciju u SPY-u ili izlaze iz nje u blokovima od 20 dana i nemaju vezu sa tržištem. Ipak, najbolje od ${zadnji[0]} pravila ima na treningu u proseku ${pocF(zadnji[1])}, a isto pravilo na testu ${pocF(zadnji[2])}, što je blizu proseka svih pravila. Trening raste sa brojem isprobanih pravila, a test ne.`;
    tabelaNaKlik(root.querySelector('[data-t]'), `<table><thead><tr><th scope="col">Broj pravila N</th><th scope="col">Trening</th><th scope="col">Test</th></tr></thead><tbody>${red.map(r => `<tr><th scope="row">${r[0]}</th><td>${pocF(r[1])}</td><td>${pocF(r[2])}</td></tr>`).join('')}</tbody></table>`);
  })
};

/* ===== Optimizacija, tri algoritma pod istim budžetom ===== */
stepWidgets.opAlgoritmi = {
  render: key => pgShell(key, 'Tri algoritma pod istim budžetom od 40 evaluacija', 'MACD sa tri parametra, 280 kombinacija, Šarp na treningu', [
    ['select', 'v', 'Prikaz', [['med', 'Medijana 5 ponavljanja'], ['0', 'Ponavljanje 1'], ['1', 'Ponavljanje 2'], ['2', 'Ponavljanje 3'], ['3', 'Ponavljanje 4'], ['4', 'Ponavljanje 5']], 'med']
  ], `<canvas class="ta-canvas" data-c aria-label="Najbolji Šarpov koeficijent do sada po broju evaluacija za tri algoritma"></canvas>
     ${pgLegend([['Nasumična pretraga', pgPalette.a], ['Genetski algoritam', pgPalette.b], ['Bajesova optimizacija', pgPalette.c], ['Maksimum mreže', pgPalette.gold]])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.spyT12;
    if (!D) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
    const A = D.algoritmi, imena = [['Random search', 'Nasumična pretraga', pgPalette.a], ['Genetski', 'Genetski algoritam', pgPalette.b], ['Bajesova', 'Bajesova optimizacija', pgPalette.c]];
    const med = a => { const x = [...a].sort((p, q) => p - q), m = x.length / 2; return x.length % 2 ? x[(x.length - 1) / 2] : (x[m - 1] + x[m]) / 2; };
    const kriva = ime => s.v === 'med' ? A.krive[ime][0].map((_, i) => med(A.krive[ime].map(k => k[i]))) : A.krive[ime][Number(s.v)];
    const k = Object.fromEntries(imena.map(([id]) => [id, kriva(id)]));
    pgChart(root.querySelector('[data-c]'), {height: 300, n: A.budzet, xLabel: 'Jedinstvene evaluacije', xTick: i => String(i + 1),
      panels: [{label: 'Najbolji Šarpov koeficijent do sada', lines: imena.map(([id, ime, boja]) => ({values: k[id], color: boja, width: 2.2, name: ime})),
        hlines: [{y: A.maksimum, color: pgPalette.gold, label: 'maksimum mreže ' + pocF(A.maksimum, 3)}]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout(imena.map(([id, ime]) => [ime + ', posle 40', `${pocF(k[id][A.budzet - 1], 3)}, ispod maksimuma za ${pocF(A.maksimum - k[id][A.budzet - 1], 3)}`]));
    root.querySelector('[data-f]').textContent = `Prostor ima ${A.prostor} dopustivih kombinacija, a svaki algoritam računa ${A.budzet} različitih, odnosno ${Math.round(A.budzet / A.prostor * 100)}%. Maksimum mreže je ${pocF(A.maksimum, 3)} za kombinaciju ${A.optimum.join(', ')}. Razlike između algoritama su male i menjaju se od ponavljanja do ponavljanja, pa se na ovako malom prostoru ne može proglasiti pobednik.`;
  })
};

/* ===== Optimizacija, jedna generacija genetskog algoritma ===== */
stepWidgets.opGeneracija = {
  render: key => pgShell(key, 'Jedna generacija genetskog algoritma', 'MACD (brzi, spori, signalna), Šarp na treningu, seme 0', [
    ['select', 'g', 'Generacija', [['1', 'Prva generacija'], ['2', 'Druga generacija']], '1']
  ], `<div class="table-wrap" data-pop></div><div class="table-wrap" data-deca></div>
     <ul class="legend"><li><span aria-hidden="true" class="gen gen-a">&nbsp;&nbsp;</span>vrednost od prvog roditelja</li><li><span aria-hidden="true" class="gen gen-b">&nbsp;&nbsp;</span>vrednost od drugog roditelja</li><li><span aria-hidden="true" class="gen gen-m">&nbsp;&nbsp;</span>mutacija</li></ul>
     <p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.spyT12;
    if (!D) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
    const G = D.genetski.generacije[Number(s.g) - 1], kom = x => x.join(' / ');
    const roditelji = new Set(G.roditelji.map(x => x.join(',')));
    const poredak = [...G.populacija].sort((a, b) => b[1] - a[1]);
    tabelaNaKlik(root.querySelector('[data-pop]'), `<table><caption>Populacija od ${G.populacija.length} kombinacija, poređana po Šarpovom koeficijentu</caption><thead><tr><th scope="col">Rang</th><th scope="col">Kombinacija</th><th scope="col">Šarp na treningu</th><th scope="col">Selekcija</th></tr></thead><tbody>${poredak.map(([x, v], i) => `<tr><th scope="row">${i + 1}</th><td>${kom(x)}</td><td>${pocF(v, 3)}</td><td>${roditelji.has(x.join(',')) ? 'roditelj' : 'otpada'}</td></tr>`).join('')}</tbody></table>`);
    let mut = 0;
    const red = G.deca.map((d, i) => {
      const a = G.roditelji[d.a], b = G.roditelji[d.b];
      const gen = j => {
        if (d.zamena) return `<td>${d.dete[j]}</td>`;
        if (d.mutacija && d.mutacija[0] === j) return `<td><span class="gen gen-m" title="pre mutacije ${d.mutacija[1]}">${d.dete[j]}</span></td>`;
        return `<td><span class="gen ${d.izvor[j] ? 'gen-a' : 'gen-b'}">${d.dete[j]}</span></td>`;
      };
      if (d.mutacija) mut++;
      return `<tr><th scope="row">${i + 1}</th><td>${kom(a)}</td><td>${kom(b)}</td>${[0, 1, 2].map(gen).join('')}<td>${pocF(d.ocena, 3)}</td><td>${d.zamena ? 'dete već postoji, zamenjeno neisprobanom kombinacijom' : d.mutacija ? 'mutacija' : ''}</td></tr>`;
    });
    tabelaNaKlik(root.querySelector('[data-deca]'), `<table><caption>Pet dece, svako od dva različita roditelja</caption><thead><tr><th scope="col">Dete</th><th scope="col">Prvi roditelj</th><th scope="col">Drugi roditelj</th><th scope="col">Brzi</th><th scope="col">Spori</th><th scope="col">Signalna</th><th scope="col">Šarp na treningu</th><th scope="col">Napomena</th></tr></thead><tbody>${red.join('')}</tbody></table>`);
    const najDete = Math.max(...G.deca.map(d => d.ocena)), najRod = Math.max(...G.populacija.map(p => p[1]));
    root.querySelector('[data-f]').textContent = `Selekcija zadržava pet najboljih kombinacija kao roditelje, a ostalih pet otpada. Svako dete uzima svaki parametar od jednog od dva roditelja, a ${mut === 0 ? 'u ovoj generaciji nijedno dete nije mutirano' : mut === 1 ? 'jedno dete je mutirano' : (['', '', 'dvoje', 'troje', 'četvoro', 'petoro'][mut] || mut) + ' dece je mutirano'}. Najbolje dete ima ${pocF(najDete, 3)}, a najbolji roditelj ${pocF(najRod, 3)}, pa deca ${najDete > najRod ? 'su ovog puta popravila' : 'nisu popravila'} najbolji rezultat. U sledećoj generaciji populaciju čine pet roditelja i pet dece.`;
  })
};

/* ===== Optimizacija, Bajesova optimizacija korak po korak ===== */
stepWidgets.opBajes = {
  render: key => pgShell(key, 'Bajesova optimizacija, zašto baš ta kombinacija', 'MACD sa tri parametra, Šarp na treningu, seme 0', [
    ['select', 'f', 'Gledamo model posle', [['10', '10 evaluacija'], ['20', '20 evaluacija'], ['30', '30 evaluacija']], '10']
  ], `<canvas class="ta-canvas" data-c aria-label="Šarpov koeficijent svake isprobane kombinacije i najbolji do sada"></canvas>
     ${pgLegend([['Isprobana kombinacija', pgPalette.a], ['Najbolje do sada', pgPalette.b], ['Sledeća izabrana', pgPalette.gold], ['Prvih 10 je nasumično', '#cfe0ea']])}
     <div class="table-wrap" data-t></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.spyT12;
    if (!D) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
    const B = D.bajes, faza = B.faze.find(x => x.evaluacija === s.f) || B.faze[0];
    const naj = B.ocene.map((_, i) => Math.max(...B.ocene.slice(0, i + 1)));
    pgChart(root.querySelector('[data-c]'), {height: 280, n: B.ocene.length, xLabel: 'Redni broj evaluacije', xTick: i => String(i + 1), shade: {from: 0, to: B.pocetnih - 1},
      panels: [{label: 'Šarpov koeficijent', lines: [{values: B.ocene, color: pgPalette.a, width: 1.4, name: 'Isprobana kombinacija'}, {values: naj, color: pgPalette.b, width: 2.4, name: 'Najbolje do sada'}],
        markers: [{i: faza.evaluacija, y: B.ocene[faza.evaluacija], color: pgPalette.gold, r: 6}]}]});
    const f = x => pocF(x, 3);
    tabelaNaKlik(root.querySelector('[data-t]'), `<table><caption>Pet kombinacija sa najvećim očekivanim poboljšanjem posle ${faza.evaluacija} evaluacija, najbolja do sada f* = ${f(faza.najbolji)}</caption><thead><tr><th scope="col">Kombinacija</th><th scope="col">μ, predviđeni Šarp</th><th scope="col">σ, neizvesnost</th><th scope="col">μ − f* − ξ</th><th scope="col">EI</th><th scope="col">Stvarni Šarp</th></tr></thead><tbody>${faza.kandidati.map((k, i) => `<tr><th scope="row">${k.x.join(' / ')}${i === 0 ? ' (izabrana)' : ''}</th><td>${f(k.mu)}</td><td>${f(k.sigma)}</td><td>${f(k.razlika)}</td><td>${pocF(k.ei, 4)}</td><td>${f(k.stvarno)}</td></tr>`).join('')}</tbody></table>`);
    const k0 = faza.kandidati[0];
    root.querySelector('[data-f]').textContent = `Posle ${faza.evaluacija} evaluacija model u proseku pripisuje neisprobanim kombinacijama neizvesnost ${f(faza.prosekSigma)}, a najveći predviđeni Šarp je ${f(faza.najveciMu)}, ispod najboljeg poznatog ${f(faza.najbolji)}. Zato je poboljšanje malo verovatno, ali je EI najveći za kombinaciju ${k0.x.join(' / ')}, koja ima visok μ (${f(k0.mu)}) i neizvesnost ${f(k0.sigma)}. Izabrana je i izračunata, a njen stvarni Šarp ${f(k0.stvarno)} algoritam saznaje tek tada. Stvarni Šarp u tabeli je prikazan radi pouke, algoritam ga pre računanja ne zna.`;
  })
};

/* ===== Optimizacija, walk-forward za Bolindžerove trake ===== */
stepWidgets.opWf = {
  render: key => pgShell(key, 'Walk-forward za Bolindžerove trake, 2020. do novembra 2024.', 'SPY, 28 kombinacija, izbor na prethodne tri godine, trošak 0.1%', [],
    `<canvas class="ta-canvas" data-c aria-label="Kapital walk-forward strategije, fiksnih parametara i Kupi i drži"></canvas>
     ${pgLegend([['Walk-forward', pgPalette.a], ['Fiksni parametri 20 i 2', pgPalette.b], ['Kupi i drži', '#8a99a6']])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p><div class="table-wrap" data-t></div>`),
  bind: key => pgWire(key, root => {
    const D = window.spyT12;
    if (!D) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
    const W = D.wf, dat = W.datumi, n = dat.length, f = x => pocF(x, 2), pr = x => (x * 100).toFixed(1) + '%';
    pgChart(root.querySelector('[data-c]'), {height: 300, n, xLabel: 'Mesec i godina', xTick: i => dat[i].slice(5, 7) + '.' + dat[i].slice(0, 4), hoverTitle: i => 'Nedelja koja se završava ' + dat[i],
      panels: [{label: 'Kapital (početak 2020 = 1)', lines: [{values: W.kapital.wf, color: pgPalette.a, width: 2.4, name: 'Walk-forward'}, {values: W.kapital.fiksni, color: pgPalette.b, width: 2, name: 'Fiksni parametri 20 i 2'}, {values: W.kapital.bh, color: '#8a99a6', width: 2, name: 'Kupi i drži'}]}]});
    const M = W.metrike;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Šarp, walk-forward', f(M.wf[1])], ['Šarp, fiksni 20 i 2', f(M.fiksni[1])], ['Šarp, Kupi i drži', f(M.bh[1])],
      ['Najveći pad, walk-forward', pr(M.wf[2])], ['Različitih izbora u 5 godina', String(new Set(Object.values(W.izbori).map(v => v.join('/'))).size)]]);
    root.querySelector('[data-f]').textContent = 'Svake godine parametri se biraju na prethodne tri godine, pa se tom godinom trguje. Godine se spajaju u jednu putanju pozicije, a trošak se računa i na prelazima između godina. Izbor se menja iz godine u godinu, a ponovljena optimizacija ovde ne daje bolji rezultat od fiksnih parametara.';
    tabelaNaKlik(root.querySelector('[data-t]'), `<table><caption>Prinos po godinama</caption><thead><tr><th scope="col">Godina</th><th scope="col">Izbor, n i k</th><th scope="col">Walk-forward</th><th scope="col">Fiksni 20 i 2</th><th scope="col">Kupi i drži</th></tr></thead><tbody>${W.godine.map((g, i) => `<tr><th scope="row">${g}</th><td>${W.izbori[g].join(' i ')}</td><td>${pr(W.prinosGodina.wf[i])}</td><td>${pr(W.prinosGodina.fiksni[i])}</td><td>${pr(W.prinosGodina.bh[i])}</td></tr>`).join('')}</tbody></table>`);
  })
};

/* Raspored objašnjenja po pojmovima, svaka strategija izlaže se istim redom, od ideje do tumačenja */
Object.assign(raspored, {
  'p12-tok': [
    ['Strategija kao skup pravila', 'p0'],
    ['Četiri strategije i njihove razlike', 'p1', 'o0', 'p2'],
    ['Isti tok izgradnje za sve četiri', 'p3', '#p4 p5 p6 p7 p8 p9 p10'],
    ['Strategija kao dinamički sistem odlučivanja', 'p11 p12', 'f0 f1 f2'],
    ['Mali primer, od cene do prinosa', 'p13', 'o1', 'p14', 'o2', 'p15'],
    ['Podaci i pretpostavke provere', 'p16 p17 p18 p19']
  ],
  'p12-s2': [
    ['Ideja i teorijska osnova', 'p0 p1'],
    ['Parametri', 'o0'],
    ['Kako se gradi', '#p2 p3 p4 p5 p6'],
    ['Formule', 'f0 f1 f2 f3 f4'],
    ['Python', 'o1']
  ],
  'p12-s3': [
    ['Ideja i teorijska osnova', 'p0 p1 p2'],
    ['Parametri', 'o0'],
    ['Kako se gradi', '#p3 p4 p5 p6 p7'],
    ['Formule', 'f0 f1 f2 f3 f4'],
    ['Python', 'o1']
  ],
  'p12-s4': [
    ['Ideja i teorijska osnova', 'p0 p1 p2'],
    ['Parametri', 'o0'],
    ['Kako se gradi', '#p3 p4 p5 p6 p7'],
    ['Formule', 'f0 f1 f2 f3'],
    ['Python', 'o1']
  ],
  'p12-kombinacija': [
    ['Ideja, sistem sa više kriterijuma', 'p0 p1'],
    ['Parametri', 'o0'],
    ['Kako se gradi', '#p2 p3 p4 p5 p6'],
    ['Formule', 'f0 f1 f2'],
    ['Python', 'o1'],
    ['Uloga svakog filtera', 'p7', 'o2', 'p8']
  ],
  'p12-pregled': [
    ['Kako se porede', 'p0'],
    ['Rezultati na istim podacima', 'p2', 'o0', 'p3'],
    ['Kada koja strategija ima smisla', 'p1']
  ],
  'op-trazenje': [
    ['Šta je optimizacija', 'p0'],
    ['Delovi optimizacionog problema', 'p1', 'f1'],
    ['Parametri strategije i parametri algoritma', 'p2'],
    ['Mapa funkcije cilja i stabilna oblast', 'p3 p4'],
    ['Zašto se ne računaju sve kombinacije', 'p5', 'f0'],
    ['Četiri algoritma ukratko', 'o0'],
    ['Pretraga po mreži', 'p6'],
    ['Nasumična pretraga', 'p7', 'f2'],
    ['Genetski algoritam', 'p8', 'f3'],
    ['Bajesova optimizacija', 'p9 p10', 'f4'],
    ['Poređenje pod istim budžetom', 'p11']
  ],
  'op-provera': [
    ['Zašto je potrebna provera na testu', 'p0', 'f0'],
    ['Pravila podele na trening i test', 'p1'],
    ['Prekomerno prilagođavanje', 'p2'],
    ['Koliko sreće donosi izbor najboljeg', 'p3'],
    ['Četiri provere izbora', 'p4 p5 p6 p7 p8'],
    ['Spirmanov koeficijent', 'p9', 'f1'],
    ['Rezultati provera', 'o0', 'p10'],
    ['Walk-forward provera', 'p11 p12'],
    ['Zaključak i ograničenja', 'p13']
  ]
});
