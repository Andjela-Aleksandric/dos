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
  'p12-tok': {
    theory: [
      "**Strategija trgovanja** je skup pravila koji unapred određuje kada se hartija kupuje, kada se prodaje i koliko se novca ulaže. Pravila moraju biti toliko određena da dve osobe, polazeći od istih podataka, dobiju iste trgovine. Rečenica „kupujem kada cena mnogo padne“ to ne ispunjava, jer ne kaže koliki je pad veliki ni kada se prodaje. Rečenica „kupujem narednog dana pošto RSI(14) na zatvaranju padne ispod 30, a prodajem narednog dana pošto pređe 70“ može se proveriti.",
      "Potpuno zapisana strategija ima pet delova. To su tržište na kome se primenjuje, uslov za ulaz, uslov za izlaz, brojevi koje je autor sam izabrao i koji se nazivaju **parametri**, i **trošak** svake promene pozicije.",
      "Većina tehničkih pravila polazi od jedne od dve pretpostavke. **Praćenje trenda** pretpostavlja da će se započeto kretanje cene još neko vreme nastaviti, pa se kupuje pošto je rast već počeo. **Povratak ka proseku** pretpostavlja da je veliko udaljavanje cene od uobičajenog nivoa privremeno, pa se kupuje posle pada. Pre izbora indikatora treba reći koju od te dve tvrdnje proveravate.",
      "Prema **hipotezi o efikasnom tržištu**, u njenom slabom obliku, podaci o prošlim cenama već su ugrađeni u sadašnju cenu, pa pravilo zasnovano samo na njima ne bi trebalo da donosi prinos veći od onoga koji odgovara preuzetom riziku. Istraživanja nisu saglasna. Jedna nalaze da jednostavna pravila imaju izvesnu moć predviđanja, a druga da ta prednost nestaje kada se uzme u obzir koliko je pravila isprobano. Zato se nijedna strategija ne prihvata bez provere.",
      "U ovoj lekciji sve strategije proveravaju se na **dnevnim cenama fonda SPY**, koji prati indeks S&P 500. Period od 2016. do 2021. služi za razvoj i izbor parametara, a period od 2022. do novembra 2024. za nezavisnu proveru. Svaka promena pozicije košta 0.1%, a signal izračunat na zatvaranju dana t izvršava se narednog dana, jer se u trenutku zatvaranja po toj ceni više ne može trgovati."
    ],
    table: {
      headers: ['Korak', 'Šta radite', 'Šta zapisujete', 'Česta greška'],
      rows: [
        ['1. Pretpostavka', 'Objasnite zašto bi cena posle signala išla u očekivanom smeru.', 'Jednu tvrdnju koja može da se pokaže netačnom.', 'Indikator se bira pre nego što se zna šta se njime proverava.'],
        ['2. Pravilo', 'Odredite uslov za ulaz, uslov za izlaz i veličinu pozicije.', 'Formule, pragove i trenutak izvršenja.', 'Pravilo koristi podatak koji u trenutku odluke nije bio poznat.'],
        ['3. Uslovi provere', 'Izaberite tržište, periode i trošak.', 'Datume oba perioda i iznos troška, pre prvog računa.', 'Periodi se menjaju dok rezultat ne postane lep.'],
        ['4. Početni test', 'Pokrenite pravilo sa uobičajenim vrednostima parametara.', 'Prinos, Šarpov racio, najveći pad i broj trgovina, uz isto za Kupi i drži.', 'Gleda se samo ukupna zarada.'],
        ['5. Optimizacija', 'Isprobajte druge vrednosti parametara na periodu za razvoj.', 'Opseg, merilo izbora i broj isprobanih kombinacija.', 'Prijavljuje se samo najbolji pokušaj.'],
        ['6. Provera i odluka', 'Uporedite izabrane i početne vrednosti na nezavisnom periodu.', 'Odluku i razloge, i kada glasi da se ništa ne menja.', 'Pravilo se popravlja posle uvida u test, a test se i dalje naziva nezavisnim.']
      ]
    }
  },
  'p12-s2': {
    theory: [
      "**Indeks relativne snage** (eng. Relative Strength Index, RSI) pokazuje koliki je udeo rasta u ukupnim promenama cene u poslednjem periodu. Kreće se od 0 do 100. Vrednost 50 znači da su prosečan rast i prosečan pad jednaki, vrednost blizu 0 da su gotovo sve promene bile naniže, a blizu 100 da su gotovo sve bile naviše.",
      "Strategija polazi od **povratka ka proseku**. Posle niza izrazitih padova deo prodavaca je već prodao, pa se očekuje bar delimičan oporavak. To je pretpostavka koju proveravamo, a ne svojstvo tržišta.",
      "Najpre se računa dnevna promena cene. Zatim se posebno prate rastovi i padovi i svaki od ta dva niza se izravnava, tako da nova vrednost dobija težinu 1/14, a prethodni prosek 13/14. Njihov količnik označava se sa RS.",
      "Pravilo kupuje kada RSI padne ispod 30, a prodaje kada pređe 70. Dok je između ta dva praga, zadržava se prethodno stanje, pa strategija ima pamćenje, jer ista vrednost RSI može da znači i držanje i čekanje.",
      "Vrednost 14 za dužinu i pragovi 30 i 70 uobičajeni su u literaturi i uzeti su unapred. Pri optimizaciji menjaju se samo pragovi. Viši donji prag daje češće ulaze, ali posle manjeg pada, a niži gornji prag ranije izlaze.",
      "Pravilo je pogodnije za tržište koje se kreće u rasponu. U dugom padu RSI ostaje nizak nedeljama, pa se kupuje rano i pozicija se drži dok cena i dalje pada, jer nema zaštitnog izlaza."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikator', 'RSI(14)'],
        ['Ulaz', 'RSI < 30 na zatvaranju dana t, kupovina dana t + 1'],
        ['Izlaz', 'RSI > 70 na zatvaranju dana t, prodaja dana t + 1'],
        ['Pozicija', '1 (ulaganje u SPY) ili 0 (gotovina)'],
        ['Početni parametri', '30 i 70'],
        ['Opseg pri optimizaciji', 'donji prag od 20 do 40, gornji od 50 do 75, sa korakom 5']
      ]
    },
    formulas: [
      ['Relativna snaga', 'RS = prosečan rast / prosečan pad', 'oba niza izravnata su sa α = 1/14'],
      ['RSI', 'RSI = 100 − 100 / (1 + RS)'],
      ['Ulaz i izlaz', 'ulaz kada RSI < 30,  izlaz kada RSI > 70']
    ],
    exampleIntro: ["Postupak za RSI(14) sa pragovima 30 i 70."],
    guided: [
      ['Izračunajte dnevne promene.', 'Od svakog zatvaranja oduzmite prethodno.'],
      ['Razdvojite rastove i padove.', 'Pad se upisuje kao pozitivan broj.'],
      ['Izravnajte oba niza i izračunajte RSI.', 'Primenite formule iznad.'],
      ['Odredite signal.', 'Ispod 30 signal postaje 1, iznad 70 postaje 0, a između zadržava prethodnu vrednost.'],
      ['Pomerite poziciju za jedan dan i obračunajte trošak.', 'Trošak se plaća samo na dan kada se pozicija promeni.']
    ],
    experiment: ['Pustite simulaciju dan po dan i pratite kada RSI prelazi pragove. Zatim podignite donji prag sa 30 na 40 i uporedite broj kupovina i koliko dugo se pozicija drži.'],
    practice: [
      "Na stvarnim podacima od 2016. do novembra 2024. pravilo je napravilo **9 trgovina, od kojih je 8 bilo dobitno**. Prosečna trgovina donela je 6.4% i trajala oko 85 dana, a najduža 179 dana.",
      "Visok udeo dobitnih trgovina ne znači da je rizik mali, jer je **najveći pad vrednosti uloga bio 28.4%**. Uz samo devet trgovina nijedan zaključak o uspešnosti pravila nije pouzdan."
    ]
  },
  'p12-s3': {
    theory: [
      "**MACD** (eng. Moving Average Convergence Divergence) meri razliku između kratkoročnog i dugoročnog proseka cene. Kada je razlika pozitivna, cene iz bliže prošlosti u proseku su više od onih iz dalje. **Signalna linija** je prosek same te razlike i služi da pokaže da li ona u poslednje vreme raste ili opada.",
      "Strategija polazi od **praćenja trenda**. Pretpostavlja se da kretanje koje jača ima izgleda da se još neko vreme nastavi, pa se hartija drži dok traje to jačanje.",
      "Koriste se **eksponencijalni pokretni proseci**, u kojima novije cene imaju veću težinu. Težina najnovije cene je α = 2/(n + 1), pa za 12 dana iznosi oko 0.15, a za 26 dana oko 0.07. Zbog toga kraći prosek brže prati promene.",
      "Hartija se drži kada je MACD **iznad signalne linije**. Tada je razlika dva proseka veća nego što je u proseku bila prethodnih dana, što se tumači kao jačanje rasta ili slabljenje pada. Kada MACD siđe na signalnu liniju ili ispod nje, prelazi se u gotovinu. MACD može da bude iznad signalne linije i dok je negativan, dakle dok je kratkoročni prosek još ispod dugoročnog.",
      "Parametri su dužine kratkog i dugog proseka, dok signalna linija ostaje 9 dana. Vrednosti 12, 26 i 9 uobičajene su u literaturi. Kraći proseci daju ranije, ali i češće signale.",
      "Pravilo je pogodnije kada kretanja cene traju nedeljama. Kada se cena kreće u uskom rasponu, dve linije se često seku, pa nastaje mnogo kratkih trgovina od kojih svaka plaća trošak."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikator', 'MACD = EMA(12) − EMA(26), signalna linija = EMA(9) od MACD'],
        ['Ulaz', 'MACD > signalna linija na zatvaranju dana t, kupovina dana t + 1'],
        ['Izlaz', 'MACD ≤ signalna linija, prodaja dana t + 1'],
        ['Pozicija', '1 (ulaganje u SPY) ili 0 (gotovina)'],
        ['Početni parametri', '12 i 26, signalna linija 9'],
        ['Opseg pri optimizaciji', 'kratki od 6 do 16 sa korakom 2, dugi 20, 23, 26, 29, 32, 35 i 40']
      ]
    },
    formulas: [
      ['Eksponencijalni prosek', 'EMA_t = α · C_t + (1 − α) · EMA_{t−1}', 'α = 2/(n + 1)'],
      ['MACD i signalna linija', 'MACD = EMA₁₂(C) − EMA₂₆(C),  S = EMA₉(MACD)'],
      ['Signal', 'signal_t = 1 ako je MACD > S, inače 0']
    ],
    exampleIntro: ["Postupak za MACD sa vrednostima 12, 26 i 9."],
    guided: [
      ['Izračunajte dva eksponencijalna proseka.', 'Jedan sa 12, a drugi sa 26 dana.'],
      ['Izračunajte MACD i signalnu liniju.', 'Oduzmite dugi prosek od kratkog, pa nad razlikom izračunajte EMA sa 9 dana.'],
      ['Odredite signal.', 'Signal je 1 kada je MACD iznad signalne linije.'],
      ['Pomerite poziciju za jedan dan i obračunajte trošak.', 'Trošak se plaća samo na dan kada se pozicija promeni.']
    ],
    experiment: ['Pratite preseke MACD i signalne linije. Zatim smanjite kratki prosek na 6 i uporedite broj kupovina.'],
    practice: [
      "Na stvarnim podacima pravilo je napravilo **96 trgovina, od kojih je 47 bilo dobitno** (49%). Prosečna trgovina donela je 0.65% i trajala oko 12 dana, najbolja 11.2%, a najgora −5.3%. Najveći pad bio je 16.2%.",
      "Ovo pravilo **trguje znatno češće od ostalih**, pa trošak od 0.2% za kupovinu i prodaju odnosi primetan deo zarade. To je jedan od razloga slabijeg rezultata na testu."
    ]
  },
  'p12-s4': {
    theory: [
      "**Bolindžerove trake** pokazuju koliko je današnja cena udaljena od skorašnjeg proseka, mereno skorašnjim kolebanjem. Srednja linija je prost prosek zatvaranja za n dana, a trake su od nje udaljene za k standardnih devijacija. Kada cena jače osciluje, trake se šire.",
      "Strategija polazi od **povratka ka proseku**. Cena ispod donje trake neuobičajeno je niska u odnosu na prethodnih dvadesetak dana, pa se očekuje da se vrati prema sredini.",
      "Računaju se prosek i standardna devijacija poslednjih n zatvaranja, uključujući i današnje. Zato nagli pad istovremeno spušta prosek i širi traku.",
      "Kupuje se kada zatvaranje padne ispod donje trake, a prodaje kada se vrati iznad srednje linije. Gornja traka u ovoj strategiji nema ulogu.",
      "Parametri su dužina prozora n i širina k. Uobičajene vrednosti su 20 i 2. Manje k daje češće signale, a duži prozor mirniju i sporiju srednju liniju. Cene ne prate normalnu raspodelu sa stalnim prosekom, pa se iz vrednosti k = 2 ne sme zaključiti da je izlazak van trake događaj sa poznatom malom verovatnoćom.",
      "Pravilo je pogodnije kada cena osciluje oko proseka koji se sporo menja. U snažnom padu cena ostaje ispod trake i spušta se dalje, a nema zaštitnog naloga koji bi ograničio gubitak."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikator', 'SMA(20) i donja traka SMA(20) − 2σ'],
        ['Ulaz', 'C < donja traka na zatvaranju dana t, kupovina dana t + 1'],
        ['Izlaz', 'C > SMA(20) na zatvaranju dana t, prodaja dana t + 1'],
        ['Pozicija', '1 (ulaganje u SPY) ili 0 (gotovina)'],
        ['Početni parametri', 'n = 20, k = 2'],
        ['Opseg pri optimizaciji', 'n iz skupa 10, 15, 20, 25, 30, 40, 50 i k iz skupa 1, 1.5, 2, 2.5']
      ]
    },
    formulas: [
      ['Donja traka', 'D = SMAₙ(C) − k · σₙ(C)'],
      ['Ulaz i izlaz', 'ulaz kada C < D,  izlaz kada C > SMAₙ(C)']
    ],
    exampleIntro: ["Postupak za trake sa vrednostima 20 i 2."],
    guided: [
      ['Izračunajte prosek i standardnu devijaciju.', 'Nad poslednjih 20 zatvaranja.'],
      ['Izračunajte donju traku.', 'Od proseka oduzmite dve standardne devijacije.'],
      ['Odredite ulaz i izlaz.', 'Ulaz je ispod donje trake, a izlaz iznad srednje linije.'],
      ['Pomerite poziciju za jedan dan i obračunajte trošak.', 'Trošak se plaća samo na dan kada se pozicija promeni.']
    ],
    experiment: ['Pratite kada cena prođe ispod donje trake. Zatim smanjite k na 1 i uporedite broj kupovina i dužinu držanja.'],
    practice: [
      "Na stvarnim podacima pravilo je napravilo **38 trgovina, od kojih su 32 bile dobitne** (84%). Prosečna trgovina donela je 0.97% i trajala oko 10 dana, najbolja 5.0%, a najgora −15.0%.",
      "Mnogo malih dobitaka i nekoliko velikih gubitaka **čest su oblik rezultata** pravila koja kupuju posle pada. Zato je najveći pad 29.7%, iako je udeo dobitnih trgovina visok."
    ]
  },
  'p12-kombinacija': {
    theory: [
      "Četvrta strategija spaja **dva tehnička indikatora i jednu statističku meru**, a svaka ima svoj zadatak. Prosek od 200 dana određuje smer dugoročnog kretanja, RSI(14) pokazuje da li je cena nedavno pala, a volatilnost koliko je tržište nemirno.",
      "Ideja je da se kupuje **kratkotrajan pad u mirnom rastućem tržištu**. Time se povratak ka proseku koristi samo kada ga dugoročni trend podržava.",
      "Volatilnost je standardna devijacija poslednjih 20 dnevnih prinosa pomnožena korenom iz 252, približnim brojem dana trgovanja u godini. Dnevno odstupanje od 1% odgovara godišnjoj volatilnosti od oko 16%.",
      "Za ulaz moraju biti ispunjena sva tri uslova, dok je za izlaz dovoljan jedan. Prodaje se kada RSI pređe 65 ili volatilnost pređe 25%.",
      "Pri optimizaciji menjaju se samo pragovi RSI za ulaz i izlaz. Dužina proseka, dužina RSI i granica volatilnosti takođe su izabrani brojevi, iako se ovde ne menjaju.",
      "Trend se proverava samo na ulazu. Pozicija zato ostaje otvorena i kada cena padne ispod proseka od 200 dana, sve dok RSI ne pređe 65 ili volatilnost ne pređe 25%, pa u sporom i dugom padu gubitak može dugo da raste."
    ],
    table: {
      headers: ['Deo strategije', 'Zadatak', 'Pravilo'],
      rows: [
        ['SMA(200)', 'smer trenda', 'za ulaz cena mora biti iznad proseka'],
        ['RSI(14)', 'trenutak ulaza i izlaza', 'ulaz ispod 45, izlaz iznad 65'],
        ['Volatilnost za 20 dana', 'zaštita u nemirnom periodu', 'ulaz samo ispod 25%, izlaz iznad 25%']
      ]
    },
    formulas: [
      ['Volatilnost', 'σ = s₂₀(r) · √252', 's₂₀ je standardna devijacija poslednjih 20 dnevnih prinosa'],
      ['Ulaz', 'C > SMA₂₀₀  ∧  RSI < 45  ∧  σ < 25%'],
      ['Izlaz', 'RSI > 65  ∨  σ > 25%']
    ],
    exampleIntro: ["Postupak za strategiju sa tri uslova."],
    guided: [
      ['Proverite trend.', 'Današnje zatvaranje mora biti iznad proseka od 200 dana.'],
      ['Proverite da li je cena pala.', 'RSI(14) mora biti ispod 45.'],
      ['Proverite da li je tržište mirno.', 'Volatilnost za 20 dana mora biti ispod 25%.'],
      ['Držite do izlaza.', 'Prodaje se kada RSI pređe 65 ili volatilnost pređe 25%.'],
      ['Pomerite poziciju za jedan dan i obračunajte trošak.', 'Trošak se plaća samo na dan kada se pozicija promeni.']
    ],
    experiment: ['Pomerajte izabrani dan i pročitajte ispod grafikona koji je uslov ispunjen. Zatim menjajte pragove RSI i uporedite broj kupovina.'],
    practice: [
      "Na stvarnim podacima od 2016. do novembra 2024. pravilo je napravilo **27 trgovina, od kojih su 24 bile dobitne** (89%). Prosečna trgovina donela je 3.0% i trajala oko 28 dana, najbolja 10.8%, a najgora −14.0%. Najveći pad bio je 18.1%, dok je za Kupi i drži iznosio 33.7%.",
      "Pragovi 45, 65 i 25% izabrani su **među nekoliko varijanti na podacima do 2021**, pa je rezultat u tom periodu bolji nego što bi se unapred moglo očekivati. Šarpov racio pada sa 1.16 u periodu za razvoj na 0.50 na testu."
    ]
  },
  'p12-s5': {
    theory: [
      "Strategije se porede **na istim podacima, u istom periodu i sa istim troškom**, i to sa početnim parametrima. Uz njih stoji i **Kupi i drži** (eng. buy and hold), odnosno jedna kupovina na početku perioda bez daljeg trgovanja, kao osnova za poređenje.",
      "Jedno merilo nije dovoljno. **Godišnji prinos** pokazuje koliko je uloženi novac rastao, **Šarpov racio** koliki je prinos u odnosu na kolebanje, **najveći pad** koliko je vrednost uloga najviše pala od prethodnog vrha, a **broj kupovina** koliko je opservacija iza zaključka i koliko se troška plaća.",
      "U ovom periodu **nijedna strategija nije imala veći godišnji prinos od Kupi i drži**, a sve četiri imale su manji najveći pad. Manji pad delom potiče od toga što strategije dobar deo vremena provode u gotovini, pa ga ne treba tumačiti kao dokaz da pravilo bira dobre trenutke."
    ],
    table: {
      headers: ['Strategija, 2022. do novembra 2024.', 'Godišnji prinos', 'Šarpov racio', 'Najveći pad', 'Kupovina'],
      rows: [
        ['RSI(14)', '8.0%', '0.60', '−20.6%', '3'],
        ['MACD', '3.7%', '0.37', '−15.2%', '30'],
        ['Bolindžerove trake', '7.5%', '0.71', '−9.2%', '14'],
        ['Trend, RSI i volatilnost', '4.4%', '0.50', '−13.8%', '6'],
        ['Kupi i drži', '10.1%', '0.63', '−24.5%', '1']
      ]
    }
  },
  'op-trazenje': {
    theory: [
      "**Optimizacija** je traženje vrednosti parametara koje po unapred izabranom merilu daju najbolji rezultat na periodu za razvoj. Test period se pri tom izboru ne koristi.",
      "Pre pretrage određuju se tri stvari, a to su parametri koji se menjaju, opseg i korak njihovih vrednosti i merilo izbora. Ovde je merilo Šarpov racio posle troškova, jer bi izbor samo po prinosu vodio ka najrizičnijim rešenjima.",
      "Kod **pretrage po mreži** računar proba svaku kombinaciju. Za parametre sa 6 i 7 vrednosti to su 42 kombinacije, koje se prikazuju kao mapa. Svako polje je jedna kombinacija, a tamnija boja znači veći Šarpov racio.",
      "Na mapi se traži **stabilna oblast**, deo u kome i susedna polja daju dobar rezultat. Usamljeno dobro polje često je posledica nekoliko srećnih trgovina, pa se pri maloj promeni parametra gubi.",
      "Broj kombinacija množi se sa svakim novim parametrom. Pet parametara sa po deset vrednosti daje 100 000 kombinacija, pa se tada koriste postupci koji ne obilaze sve.",
      "Najpre prebrojte kombinacije i izmerite koliko traje jedno testiranje. Ako se sve mogu izračunati za prihvatljivo vreme, koristite mrežu, a ako ne mogu, neki od ostala tri postupka. Nijedan algoritam ne štiti od preteranog prilagođavanja podacima, pa je provera na testu potrebna uz svaki od njih."
    ],
    formulas: [
      ['Broj kombinacija', 'K = k₁ · k₂ · … · kₘ', 'kᵢ je broj vrednosti i-tog parametra'],
      ['Izbor parametara', 'θ* = argmax S(θ)', 'S(θ) je merilo izračunato na periodu za razvoj']
    ],
    table: {"headers": ["Algoritam", "Koraci", "Karakteristike", "Kada se koristi"], "rows": [["Pretraga po mreži", "1. Za svaki parametar zadajte spisak vrednosti.\n2. Izračunajte merilo za svaku kombinaciju.\n3. Rezultate prikažite na mapi.\n4. Izaberite kombinaciju iz stabilne oblasti.", "Proverava sve zadate kombinacije i daje potpunu sliku. Isti ulaz uvek daje isti ishod. Broj kombinacija brzo raste.", "dva ili tri parametra sa malim brojem vrednosti"], ["Nasumična pretraga", "1. Zadajte opseg svakog parametra.\n2. Odredite broj pokušaja.\n3. Nasumično izvucite kombinacije i izračunajte merilo.\n4. Zadržite najbolju.", "Broj pokušaja ne zavisi od broja parametara. Uz 60 pokušaja verovatnoća da bar jedan bude među najboljih 5% iznosi oko 95%. Može da preskoči usku dobru oblast.", "više parametara, od kojih samo neki bitno utiču na rezultat"], ["Genetski algoritam", "1. Napravite početnu populaciju slučajnih kombinacija.\n2. Ocenite svaku merilom.\n3. Izaberite bolje.\n4. Ukrstite njihove vrednosti.\n5. Poneku nasumično promenite (mutacija).\n6. Ponavljajte kroz generacije.", "Pretražuje oko dobrih rešenja i može da menja i strukturu pravila. Ishod zavisi od slučajnog semena, veličine populacije i učestalosti mutacije.", "veliki prostor, kada se uz parametre biraju i pravila"], ["Bajesova optimizacija", "1. Izračunajte merilo za nekoliko početnih kombinacija.\n2. Procenite kako merilo zavisi od parametara.\n3. Izaberite sledeću kombinaciju tamo gde se očekuje dobar rezultat ili je procena nesigurna.\n4. Obnovite procenu i ponovite.", "Uči iz prethodnih pokušaja, pa ih zahteva manje. Kod merila sa mnogo šuma procena može da zavede.", "kada jedno testiranje traje dugo"]]},
    experiment: [
      "Na prvoj mapi izaberite strategiju i prikaz Šarpovog racija u periodu za razvoj, pa pronađite najbolje polje i pogledajte susedna. Zapišite koju biste kombinaciju izabrali pre nego što otvorite test.",
      "Druga simulacija pokazuje kako genetski algoritam kroz generacije dolazi do izbora na veštački napravljenoj seriji. Promenite seme i proverite da li bira iste parametre."
    ]
  },
  'op-provera': {
    theory: [
      "Parametri su izabrani tako da odgovaraju periodu za razvoj, pa je rezultat u tom periodu **po pravilu bolji od onoga koji se može očekivati kasnije**. Nezavisnu ocenu daje test period, koji se gleda jednom i posle kog se pravilo ne menja.",
      "Postavljaju se četiri pitanja. Da li izabrana kombinacija na testu daje više od početne? Od kolikog je dela isprobanih kombinacija bolja? Da li se poredak kombinacija iz perioda za razvoj ponavlja na testu? Da li su i susedne kombinacije bile dobre?",
      "Treće pitanje meri **Spirmanov koeficijent korelacije rangova**. Vrednost blizu 1 znači da je poredak ostao isti, a blizu 0 da rezultat iz perioda za razvoj ne govori ništa o testu.",
      "**Walk-forward provera** ponavlja ceo postupak kroz vreme. Parametri se svake godine biraju na prethodne četiri godine i njima se trguje naredne, pa nijedna trgovina ne koristi parametre izabrane na podacima iz te godine. U grafikonu za Bolindžerove trake dužina prozora može se menjati.",
      "Ako većina provera ne podrži izbor, **zadržavaju se početni parametri**. To je potpun rezultat istraživanja, koji se navodi zajedno sa brojem isprobanih kombinacija."
    ],
    formulas: [
      ['Pad rezultata', 'D = 1 − S_test / S_razvoj', 'S je Šarpov racio'],
      ['Spirmanov koeficijent', 'ρ = 1 − 6 Σ dᵢ² / (m (m² − 1))', 'dᵢ je razlika dva ranga, a m broj kombinacija']
    ],
    table: {
      headers: ['Provera', 'RSI(14)', 'MACD', 'Bolindžer', 'Tri uslova'],
      rows: [
        ['Izabrano u periodu za razvoj', '40 i 75', '8 i 40', '50 i 1', '45 i 65'],
        ['Šarpov racio, razvoj pa test', '0.87 pa 0.52', '0.99 pa 0.27', '0.36 pa 0.13', '1.16 pa 0.50'],
        ['1. Bolje od početnih na testu', 'ne (0.60)', 'ne (0.37)', 'ne (0.71)', 'isto kao početni'],
        ['2. Od kolikog dela kombinacija je bolje na testu', '63%', '45%', '29%', '60%'],
        ['3. Spirmanov koeficijent', '0.20', '−0.08', '0.44', '0.25'],
        ['4. Prosek suseda u periodu za razvoj', '0.69', '0.85', '0.32', '0.83'],
        ['Walk-forward, Kupi i drži 0.93', '0.64', '0.48', '0.14', '0.63']
      ]
    },
    experiment: ["U prvoj simulaciji povećajte broj isprobanih pravila koja nemaju nikakvu stvarnu prednost i pratite koliko raste najbolji rezultat u periodu za razvoj. Druga simulacija prikazuje walk-forward postupak za Bolindžerove trake."]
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

const pocDef = {
  s2: {
    kontrole: [['range', 'lo', 'Donji prag RSI', 20, 40, 5, 30, 'raw'], ['range', 'hi', 'Gornji prag RSI', 50, 75, 5, 70, 'raw']],
    racun(c, s) {
      const r = ipStrat.rsi(c, 14);
      const ulaz = c.map((_, i) => i >= 14 && r[i] < s.lo), izlaz = c.map((_, i) => r[i] > s.hi);
      return {sig: ipStrat.drzi(ulaz, izlaz), ind: {r, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [
        {weight: 3, label: 'Cena', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}]},
        {weight: 1.6, label: 'RSI(14)', min: 0, max: 100, lines: [{values: cut(ind.r), color: pgPalette.c, name: 'RSI(14)'}], hlines: [{y: s.lo, color: pgPalette.a, label: 'ulaz ' + s.lo}, {y: s.hi, color: pgPalette.down, label: 'izlaz ' + s.hi}]}
      ];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.r[t])) return `Dan ${t + 1}. RSI još nema dovoljno dana, pa ostajete u gotovini.`;
      return `Dan ${t + 1}. RSI ${pocF(ind.r[t], 1)}, pa ulaz ${ind.ulaz[t] ? 'je' : 'nije'} ispunjen, a izlaz ${ind.izlaz[t] ? 'je' : 'nije'}. Signal je ${sig[t]}.`;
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
      return {sig: ipStrat.drzi(ulaz, izlaz), ind: {sred, donja, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [{weight: 3, label: 'Cena, srednja linija i donja traka', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.sred), color: pgPalette.a, name: `SMA(${s.n})`}, {values: cut(ind.donja), color: pgPalette.b, name: 'Donja traka'}]}];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.donja[t])) return `Dan ${t + 1}. Trake još nemaju dovoljno dana, pa ostajete u gotovini.`;
      return `Dan ${t + 1}. Zatvaranje ${pocF(c[t])}, donja traka ${pocF(ind.donja[t])}, srednja linija ${pocF(ind.sred[t])}. Ulaz ${ind.ulaz[t] ? 'je' : 'nije'} ispunjen, a izlaz ${ind.izlaz[t] ? 'je' : 'nije'}. Signal je ${sig[t]}.`;
    }
  },
  s5: {
    kontrole: [['range', 'lo', 'RSI prag za ulaz', 35, 55, 5, 45, 'raw'], ['range', 'hi', 'RSI prag za izlaz', 55, 75, 5, 65, 'raw']],
    racun(c, s) {
      const r = ipStrat.rsi(c, 14), s200 = ipStrat.sma(c, 200), p = c.map((x, i) => i ? x / c[i - 1] - 1 : 0);
      const vol = c.map((_, i) => { if (i < 20) return NaN; const w = p.slice(i - 19, i + 1), m = w.reduce((a, x) => a + x, 0) / 20; return Math.sqrt(w.reduce((a, x) => a + (x - m) ** 2, 0) / 19 * 252); });
      const ulaz = c.map((x, i) => x > s200[i] && r[i] < s.lo && vol[i] < 0.25), izlaz = c.map((_, i) => r[i] > s.hi || vol[i] > 0.25);
      return {sig: ipStrat.drzi(ulaz, izlaz), ind: {r, s200, vol, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [
        {weight: 3, label: 'Cena i prosek od 200 dana', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.s200), color: pgPalette.b, name: 'SMA(200)'}]},
        {weight: 1.4, label: 'RSI(14)', min: 0, max: 100, lines: [{values: cut(ind.r), color: pgPalette.c, name: 'RSI(14)'}], hlines: [{y: s.lo, color: pgPalette.a, label: 'ulaz ' + s.lo}, {y: s.hi, color: pgPalette.down, label: 'izlaz ' + s.hi}]},
        {weight: 1.2, label: 'Volatilnost za 20 dana, %', lines: [{values: cut(ind.vol.map(v => v * 100)), color: pgPalette.a, name: 'Volatilnost, %'}], hlines: [{y: 25, color: pgPalette.down, label: '25%'}]}
      ];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.s200[t])) return `Dan ${t + 1}. Prosek od 200 dana još nema dovoljno podataka, pa ostajete u gotovini.`;
      return `Dan ${t + 1}. Cena ${c[t] > ind.s200[t] ? 'je iznad' : 'nije iznad'} proseka od 200 dana, RSI je ${pocF(ind.r[t], 1)}, a volatilnost ${pocF(ind.vol[t] * 100, 1)}%. Ulaz ${ind.ulaz[t] ? 'je' : 'nije'} ispunjen, a izlaz ${ind.izlaz[t] ? 'je' : 'nije'}. Signal je ${sig[t]}.`;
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
      cap *= 1 + pos[i] * r - 0.001 * Math.abs(pos[i] - pos[i - 1]); bh *= 1 + r;
      if (pos[i] > pos[i - 1]) buys++; if (pos[i] < pos[i - 1]) sells++;
    }
    const buyM = [], sellM = [];
    for (let i = 1; i <= t; i++) { if (sig[i] === 1 && sig[i - 1] === 0) buyM.push({i, y: c[i], type: 'up', color: pgPalette.a}); if (sig[i] === 0 && sig[i - 1] === 1) sellM.push({i, y: c[i], type: 'down', color: pgPalette.b}); }
    const paneli = def.paneli(c, s, id, ind, cut);
    paneli[0].markers = [...buyM, ...sellM, {i: t, y: c[t], type: 'circle', r: 5, color: pgPalette.gold}];
    paneli.push({weight: 0.9, label: 'Signal na zatvaranju (1 držite, 0 gotovina)', min: -0.2, max: 1.2, lines: [{values: cut(sig.map(x => x)), color: pgPalette.d, width: 2, name: 'Signal'}]});
    root.querySelector('[data-c]').xAt = pgChart(root.querySelector('[data-c]'), {height: window.innerWidth < 600 ? 360 : 420, n: N, panels: paneli, xLabel: 'Dan', xTick: i => String(i + 1)}).xAt;
    root.sig = sig;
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

Object.assign(koraci, {
  'p12-pregled': {
    theory: [
      "Sve četiri strategije **grade se na isti način**. Svaka ima indikator, uslov za kupovinu, uslov za prodaju i po dva parametra koji se kasnije optimizuju. Razlikuju se po tome šta očekuju od cene posle signala.",
      "**MACD prati trend**, jer kupuje pošto je rast već počeo. **RSI i Bolindžerove trake kupuju posle pada**, u očekivanju povratka ka proseku. **Četvrta strategija spaja oba pristupa**, jer kupuje posle pada, ali samo kada je dugoročni trend rastući, a tržište mirno."
    ],
    table: {
      headers: ['Strategija', 'Pretpostavka', 'Pogoduje joj', 'Šteti joj'],
      rows: [
        ['RSI', 'povratak posle pada', 'kretanje u rasponu', 'dug pad'],
        ['MACD', 'nastavak trenda', 'kretanja koja traju nedeljama', 'česti preseci linija u mirnom tržištu'],
        ['Bolindžerove trake', 'povratak ka proseku', 'oscilovanje oko stabilnog proseka', 'nagao i dubok pad'],
        ['Trend, RSI i volatilnost', 'kratak pad u mirnom rastu', 'rast sa povremenim padovima', 'spor i dug pad posle ulaza']
      ]
    }
  }
});
Object.assign(raspored, {'p12-pregled': [['Šta im je zajedničko', 'p0'], ['Po čemu se razlikuju', 'p1', 'o0']]});

/* Sve četiri strategije izlažu se istim redom, da bi se mogle porediti deo po deo. */
const redosledStrategije = [
  ['Čemu služi', 'p0 p1'],
  ['Kako se računa', 'p2', 'f0 f1'],
  ['Pravilo trgovanja', 'p3', 'o0']
];
Object.assign(raspored, {
  'p12-tok': [
    ['Šta je strategija', 'p0 p1'],
    ['Od koje pretpostavke polazite', 'p2'],
    ['Zašto je provera neophodna', 'p3'],
    ['Podaci i uslovi provere', 'p4'],
    ['Šest koraka od ideje do odluke', 'o0']
  ],
  'p12-s2': [...redosledStrategije,
    ['Parametri', 'p4'], ['Kada radi, a kada ne', 'p5']
  ],
  'p12-s3': [['Čemu služi', 'p0 p1'], ['Kako se računa', 'p2', 'f0 f1'], ['Pravilo trgovanja', 'p3', 'f2', 'o0'],
    ['Parametri', 'p4'], ['Kada radi, a kada ne', 'p5']
  ],
  'p12-s4': [...redosledStrategije,
    ['Parametri', 'p4'], ['Kada radi, a kada ne', 'p5']
  ],
  'p12-kombinacija': [['Čemu služi', 'p0 p1'], ['Kako se računa', 'p2', 'f0'], ['Pravilo trgovanja', 'p3', 'f1 f2', 'o0'],
    ['Parametri', 'p4'], ['Kada radi, a kada ne', 'p5']
  ],
  'p12-s5': [['Kako se porede strategije', 'p0'], ['Šta pokazuje svako merilo', 'p1'], ['Rezultati sa početnim parametrima', 'o0', 'p2']],
  'op-trazenje': [
    ['Šta je optimizacija', 'p0'],
    ['Šta se određuje pre pretrage', 'p1', 'f0 f1'],
    ['Mapa parametara', 'p2'],
    ['Stabilna oblast i usamljeni rezultat', 'p3'],
    ['Algoritmi pretrage', 'p4', 'o0'],
    ['Kako da izaberete', 'p5']
  ],
  'op-provera': [
    ['Zašto period za razvoj nije dovoljan', 'p0', 'f0'],
    ['Četiri provere', 'p1 p2', 'f1'],
    ['Walk-forward', 'p3', 'Na primer, za 2020. godinu parametri se biraju na periodu od 2016. do 2019, a za 2021. na periodu od 2017. do 2020. Spojene trgovane godine daju rezultat u kome nijedan parametar nije izabran gledajući godinu u kojoj se koristi.'],
    ['Rezultati i odluka', 'o0', 'p4', 'Primer je MACD. Par 8 i 40 na testu daje 0.27, a početnih 12 i 26 daju 0.37. Izabrani par bolji je od samo 45% kombinacija, a Spirmanov koeficijent je −0.08. Susedna polja jesu dobra, ali tri od četiri provere ne podržavaju izbor, pa ostaju vrednosti 12 i 26.']
  ]
});
