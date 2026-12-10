/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p6-automat': {
    theory: [
      "Algoritamsko (automatsko) trgovanje podrazumeva da se odluke o otvaranju i zatvaranju pozicija donose **po unapred** zapisanom pravilu, bez ručne intervencije.",
      "Strategija se ponaša kao **konačni automat** koji se u svakom trenutku nalazi u jednom od stanja, bez pozicije (RAVNO), u kupovini (KUPOVINA) ili u prodaji (PRODAJA). Životni ciklus obuhvata inicijalizaciju početnog stanja, obradu svake nove cene ili bara i zatvaranje po isteku uslova.",
      "Svako pravilo mora precizirati **četiri dela**, i to uslov ulaza (kada i u kom smeru), uslov izlaza (TP, SL, suprotan signal ili vreme), veličinu pozicije i ograničenja poput najviše jedne otvorene pozicije ili maksimalnog spreda. Ulazni parametri poput TP, SL i praga d izdvajaju se kao spoljni parametri radi lakšeg testiranja.",
      "Zapis u obliku automata primorava autora da unapred definiše **sve rubne slučajeve**, na primer šta se dešava ako novi signal stigne dok je pozicija već otvorena i kako se postupa kada su u istom baru dodirnuti i TP i SL."
    ],
    formulas: [
      ['Stanja automata', 'S ∈ {RAVNO, KUPOVINA, PRODAJA}'],
      ['Pravilo otvaranja bara', 'BUY ⇔ Open₀ ≥ Open₁ + d·pip,  SELL ⇔ Open₀ ≤ Open₁ − d·pip', 'indeks 0 je tekući bar, 1 prethodni'],
      ['Pravilo doji posle trenda', 'BUY ⇔ doji(bar 1) ∧ silazni(barovi 2, 3, 4) ∧ Open₀ ≥ Open₁ + d·pip'],
      ['Prelaz pri izlazu', 'zatvori ⇔ P/L ≥ TP ∨ P/L ≤ −SL', 'posle izlaza automat se vraća u RAVNO']
    ],
    flow: true,
    note: 'Barovi se numerišu unazad, tako da je 0 tekući (nezavršeni) bar, 1 prethodni završeni bar i tako redom. Pravilo sme da koristi Open₀ čim bar počne, ali ne sme da koristi High₀, Low₀ niti Close₀ tekućeg bara jer su te cene poznate tek po njegovom zatvaranju.',
    guided: [
      ['Inicijalizujte stanje pozicije.', 'Promenljiva stanja Pozicija dobija vrednost 0 kada nema otvorene pozicije ili 1 kada je pozicija aktivna, a na početku se postavlja na 0.'],
      ['Proverite BUY uslov kada nema pozicije.', 'Na svakoj novoj ceni pri Pozicija = 0 proveravamo da li je Open₀ ≥ Open₁ + d pipsa, da li je prethodni bar doji i da li su barovi 2, 3 i 4 opadajući (Close < Open).'],
      ['Proverite simetričan SELL uslov.', 'Ako BUY nije ispunjen, proveravamo rastuće barove 2 do 4 i pad otvaranja za najmanje d pipsa, pa pri ispunjenju otvaramo nalog i postavljamo Pozicija = 1.'],
      ['Proveravajte samo izlaz dok je pozicija otvorena.', 'Kada je Pozicija = 1, novi ulazni signali se ignorišu, a čim P/L dostigne TP ili SL pozicija se zatvara i Pozicija se vraća na 0.']
    ],
    experiment: [
      'Ostavite pravilo Otvaranje bara iznad/ispod prethodnog za d pipsa (d = 6, TP = 20, SL = 20, spred 1), pa pomerite klizač Trenutni bar do kraja (179) i zapišite broj zatvorenih naloga, zbir u pipsima i profitni faktor. Zatim povećajte spred sa 1 na 2 pipsa na istom baru 179 i uporedite novi zbir u pipsima i profitni faktor.'
    ],
    practice: [
      'Pre programiranja na bilo kojoj platformi pravilo se zapisuje kroz **verbalni opis, logički model i dijagra**m toka. Ako dva člana tima iz istog opisa na istim podacima ne dobiju identičan spisak naloga, opis još nije dovoljno precizan.'
    ]
  },
  'p6-testiranje': {
    theory: [
      "**Testiranje na istorijskim podacima** (backtest) provodi strategiju kroz prošlost kao da se trgovalo u realnom vremenu. Ishod zavisi ne samo od pravila, već i od pretpostavki o izvršenju, odnosno cene ulaza, visine spreda i redosleda događaja unutar bara.",
      "Istorijske cene preuzimaju se sa jasnim navođenjem **instrumenta, vremenskog opsega**, vremenske zone i periode bara (M15, H1, H4, D1). Kvalitet podataka, uključujući praznine i greške u kotacijama, neposredno utiče na verodostojnost testa.",
      "**Modeli izvršenja** kreću se od cena otvaranja, preko kontrolnih tačaka nižeg vremenskog okvira, do tik podataka. Kada su u istom baru dodirnuti i TP i SL, a unutarbarna putanja nije poznata, konzervativna pretpostavka nalaže da je prvi dodirnut SL.",
      "Najteža metodološka greška je **curenje budućnosti**, kada se signal izračunat na zatvaranju bara izvrši po ceni koja je postojala pre zatvaranja. Strategija ima realnu vrednost tek ako ostaje uspešna uz realan spred, konzervativan redosled izlaza i ulaz na otvaranju narednog bara."
    ],
    formulas: [
      ['Ulaz bez curenja', 'signal na zatvaranju bara t → ulaz na otvaranju bara t + 1'],
      ['BUY ulaz i izlaz', 'ulaz = Open + spred,  izlaz = Bid'],
      ['Konzervativni redosled', 'H ≥ TP ∧ L ≤ SL u istom baru → izlaz na SL'],
      ['Ukupni trošak spreda', 'trošak = broj naloga · spred · vrednost pipa']
    ],
    guided: [
      ['Definišite optimistični scenario.', 'Spred je 0, u nejasnom baru prvo se izvršava TP umesto SL, a ulaz se beleži pre nego što je signal uopšte poznat.'],
      ['Definišite realni scenario.', 'Spred iznosi 1 do 2 pipsa, u nejasnom baru prvo se izvršava SL, a ulaz nastupa tek na otvaranju bara posle signala.'],
      ['Uporedite krive kapitala.', 'Razlika između dve krive često menja čak i znak rezultata, jer deo profita iz optimističnog testa u stvarnosti ne postoji.'],
      ['Dokumentujte sve pretpostavke.', 'U izveštaju obavezno navedite izvor podataka, model izvršenja, visinu spreda i tretman nejasnih barova.']
    ],
    experiment: [
      'U simulaciji pretpostavki izvršenja ostavite pravilo Otvaranje bara ± d pipsa (TP = 15, SL = 15, spred 1.2) i uporedite realni rezultat u pipsima sa referentnim optimističnim rezultatom. Zatim uključite samo Optimistično (u istom baru prvo TP), pa potom uključite i Greška (ulaz jedan bar pre signala) i zabeležite koja pretpostavka donosi veći prividni skok rezultata.'
    ],
    practice: [
      'Kod pravila sa malim ciljem i stopom (nekoliko pipsa) spred i **redosled događaja unutar bara** čine veliki udeo svakog naloga, pa zahtevaju tik podatke. Pravila sa širim ciljevima na H4 ili D1 znatno su manje osetljiva na sitne razlike u izvršenju.'
    ]
  }
});
/* Simulacije ove lekcije */
/* P6 · Algoritamsko trgovanje: konačni automat strategije korak po korak */
stepWidgets.automat = {
  render: key => pgShell(key, 'Strategija kao konačni automat', 'od pravila do naloga', [
    ['select', 'rule', 'Pravilo ulaza', [['open', 'Otvaranje bara iznad/ispod prethodnog za d pipsa'], ['dojitrend', 'Doji posle 3 bara istog smera'], ['cross', 'Presek MA(5) i MA(20)']], 'open'],
    ['range', 'd', 'Prag d, pips', 1, 15, 1, 6, 'raw'],
    ['range', 'tp', 'Take profit, pips', 5, 60, 5, 20, 'raw'],
    ['range', 'sl', 'Stop loss, pips', 5, 60, 5, 20, 'raw'],
    ['range', 'spread', 'Spred, pips', 0, 3, 0.1, 1, 'raw'],
    ['range', 'bar', 'Trenutni bar', 10, 179, 1, 40, 'raw']
  ], `<div class="ta-controls"><button type="button" class="secondary" data-act="back">← Bar unazad</button><button type="button" class="cta" data-act="next">Sledeći bar →</button><button type="button" class="secondary" data-act="play">Pustite do kraja</button></div>
     <div class="pg-state" data-state></div>
     <canvas class="ta-canvas" data-c aria-label="Grafikon sa nalozima"></canvas>
     ${pgLegend([['Otvaranje BUY', pgPalette.up], ['Otvaranje SELL', pgPalette.down], ['Zatvaranje', '#333']])}
     <div class="ta-readout" data-read></div><ol class="pg-log" data-log></ol>`),
  bind: key => {
    const rows = pgForexSeries(8, 180, {dojiRate: 0.12});
    let timer = null;
    const cleanup = pgWire(key, (root, s) => {
      const cfg = {rule: s.rule, d: s.d, x: 1, tp: s.tp, sl: s.sl, spread: s.spread, fast: 5, slow: 20, keepOpenAtEnd:true};
      const end = s.bar + 1, run = pgRunStrategy(rows, cfg, 6, end);
      const view = rows.map((r, i) => i < end ? r : null);
      const markers = [];
      run.trades.forEach(t => { markers.push({i: t.i, y: t.dir > 0 ? rows[t.i][2] : rows[t.i][1], type: t.dir > 0 ? 'up' : 'down'}); markers.push({i: t.exitI, y: t.exit, type: 'x', color: '#333'}); });
      const openTrade = run.position;
      if (openTrade) markers.push({i: openTrade.i, y: openTrade.dir > 0 ? rows[openTrade.i][2] : rows[openTrade.i][1], type: openTrade.dir > 0 ? 'up' : 'down'});
      const lines = cfg.rule === 'cross' ? [{values: pgSMA(rows.map(r => r[3]), 5).map((v, i) => i < end ? v : null), color: pgPalette.a}, {values: pgSMA(rows.map(r => r[3]), 20).map((v, i) => i < end ? v : null), color: pgPalette.b}] : [];
      pgChart(root.querySelector('[data-c]'), {height: 300, n: rows.length, panels: [{candles: view, markers, lines, label: 'EUR/USD · simulirani barovi', fmt: v => pgFix(v, 4)}]});
      const state = openTrade ? `<strong>Otvorena je ${openTrade.dir > 0 ? 'BUY' : 'SELL'} pozicija.</strong> Dok je otvorena, proveravamo uslove za izlaz.` : `<strong>Nema otvorene pozicije.</strong> Na sledećem otvaranju proveravamo uslove za ulaz.`;
      root.querySelector('[data-state]').innerHTML = state;
      const m = pgMetrics(run.trades);
      root.querySelector('[data-read]').innerHTML = pgReadout([
        ['Zatvorenih naloga', String(m.n)], ['Zbir, pips', pgFix(pgSum(run.trades.map(t => t.pips)), 1), pgSum(run.trades.map(t => t.pips)) < 0 ? 'neg' : 'pos'],
        ['Uspešnost', pgPct(m.win, 0)], ['Profitni faktor', pgPF(m.pf)]
      ]);
      root.querySelector('[data-log]').innerHTML = run.events.slice(-8).map(e => `<li><span>Bar ${e.i + 1}</span> ${esc(e.text)}</li>`).join('') || '<li>Još nema događaja. Pomerite trenutni bar.</li>';
    });
    const root = byId('pg-' + key), range = root.querySelector('[data-k="bar"]');
    const move = d => { range.value = Math.max(10, Math.min(179, Number(range.value) + d)); range.dispatchEvent(new Event('input')); };
    root.querySelector('[data-act="next"]').addEventListener('click', () => move(1));
    root.querySelector('[data-act="back"]').addEventListener('click', () => move(-1));
    root.querySelector('[data-act="play"]').addEventListener('click', () => {
      clearInterval(timer);
      timer = setInterval(() => { if (Number(range.value) >= 179) clearInterval(timer); else move(1); }, 60);
    });
    return () => { clearInterval(timer); cleanup(); };
  }
};
/* ---------- Dijagram toka algoritma (SVG) ---------- */
function pgFlowchart() {
  const box = (x, y, w, h, t, cls = '') => `<g class="pg-fc ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${t.split('|').map((line, i, a) => `<text x="${x + w / 2}" y="${y + h / 2 + (i - (a.length - 1) / 2) * 15 + 4}">${esc(line)}</text>`).join('')}</g>`;
  const dia = (cx, cy, t) => `<g class="pg-fc dec"><polygon points="${cx},${cy - 34} ${cx + 94},${cy} ${cx},${cy + 34} ${cx - 94},${cy}"/>${t.split('|').map((line, i, a) => `<text x="${cx}" y="${cy + (i - (a.length - 1) / 2) * 17 + 4}">${esc(line)}</text>`).join('')}</g>`;
  const arrow = (x1, y1, x2, y2, label = '') => `<line class="pg-fc-arrow" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#pg-ah)"/>${label ? `<text class="pg-fc-label" x="${(x1 + x2) / 2 + 6}" y="${(y1 + y2) / 2 - 4}">${label}</text>` : ''}`;
  return `<figure class="visual pg-flow"><figcaption>Dijagram toka strategije sa jednom pozicijom (izvršava se na svaku novu cenu)</figcaption>
  <svg viewBox="0 0 760 420" role="img" aria-label="Dijagram toka: nova cena, provera pozicije, uslovi ulaza i izlaza">
    <defs><marker id="pg-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>
    ${box(300, 10, 160, 40, 'Nova cena (tik / bar)', 'start')}
    ${arrow(380, 50, 380, 78)}
    ${dia(380, 112, 'Postoji otvorena|pozicija?')}
    ${arrow(288, 112, 190, 112, 'ne')}${arrow(472, 112, 570, 112, 'da')}
    ${dia(140, 190, 'Uslov za|BUY?')}
    ${arrow(140, 144, 140, 158)}
    <line class="pg-fc-arrow" x1="190" y1="112" x2="140" y2="112"/><line class="pg-fc-arrow" x1="140" y1="112" x2="140" y2="158" marker-end="url(#pg-ah)"/>
    ${box(20, 260, 120, 44, 'Otvori BUY|po Ask', 'buy')}
    ${arrow(110, 216, 80, 258, 'da')}
    ${dia(260, 290, 'Uslov za|SELL?')}
    ${arrow(200, 205, 240, 258, 'ne')}
    ${box(200, 350, 120, 44, 'Otvori SELL|po Bid', 'sell')}
    ${arrow(260, 322, 260, 348, 'da')}
    ${box(370, 270, 110, 40, 'Čekaj sledeću|cenu')}
    ${arrow(352, 290, 370, 290, 'ne')}
    <line class="pg-fc-arrow" x1="570" y1="112" x2="610" y2="112"/><line class="pg-fc-arrow" x1="610" y1="112" x2="610" y2="158" marker-end="url(#pg-ah)"/>
    ${dia(610, 190, 'P/L ≥ TP ili|P/L ≤ SL?')}
    ${box(560, 260, 160, 44, 'Zatvori poziciju|(BUY po Bid, SELL po Ask)', 'close')}
    ${arrow(610, 222, 640, 258, 'da')}
    ${arrow(702, 190, 730, 190, 'ne')}<text class="pg-fc-label" x="676" y="214">drži</text>
    ${box(560, 340, 160, 44, 'Upis rezultata|u dnevnik naloga')}
    ${arrow(640, 304, 640, 338)}
  </svg></figure>`;
}
/* P6 · Uticaj pretpostavki izvršenja na isti test */
stepWidgets.izvrsenje = {
  render: key => pgShell(key, 'Isto pravilo, različite pretpostavke izvršenja', 'model izvršenja u testu', [
    ['select', 'rule', 'Pravilo', [['open', 'Otvaranje bara ± d pipsa'], ['cross', 'Presek MA(5) i MA(20)'], ['dojitrend', 'Doji posle 3 bara istog smera']], 'open'],
    ['range', 'tp', 'TP, pips', 5, 60, 5, 15, 'raw'], ['range', 'sl', 'SL, pips', 5, 60, 5, 15, 'raw'],
    ['range', 'spread', 'Spred, pips', 0, 3, 0.1, 1.2, 'raw'],
    ['check', 'tpFirst', 'Optimistično (u istom baru prvo TP)', false],
    ['check', 'lookahead', 'Greška (ulaz jedan bar pre signala)', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Krive kapitala"></canvas>
     ${pgLegend([['Izabrane pretpostavke', pgPalette.a], ['Referentno (spred 0, TP prvo, curenje)', '#e0a23a'], ['Realno (zadati spred, SL prvo, bez curenja)', pgPalette.up]])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rows = pgForexSeries(55, 900, {vol: 0.0010, dojiRate: 0.1});
    const base = {rule: s.rule, d: 5, x: 1, tp: s.tp, sl: s.sl, fast: 5, slow: 20};
    const mine = pgRunStrategy(rows, {...base, spread: s.spread, tpFirst: s.tpFirst, lookahead: s.lookahead});
    const opt = pgRunStrategy(rows, {...base, spread: 0, tpFirst: true, lookahead: true});
    const real = pgRunStrategy(rows, {...base, spread: s.spread});
    pgChart(root.querySelector('[data-c]'), {height: 280, n: rows.length, panels: [{label: 'Kumulativno, pips', hlines: [{y: 0}], lines: [
      {values: opt.equity, color: '#e0a23a', width: 1.4}, {values: real.equity, color: pgPalette.up, width: 1.4}, {values: mine.equity, color: pgPalette.a, width: 2.4}]}]});
    const m = r => pgSum(r.trades.map(t => t.pips));
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Izabrano, pips', pgFix(m(mine), 0), m(mine) < 0 ? 'neg' : 'pos'], ['Referentno optimistično', pgFix(m(opt), 0)], ['Realno', pgFix(m(real), 0), m(real) < 0 ? 'neg' : 'pos'],
      ['Naloga', String(mine.trades.length)], ['Zbir početnog spreda na ulazima', pgFix(mine.trades.length * s.spread, 0) + ' pips']
    ]) + `<p class="ta-feedback">Razlika između optimistične i realne krive nije tehnički detalj, već deo rezultata koji u stvarnom trgovanju ne postoji. Pri malim nivoima TP i SL spred i redosled događaja unutar bara čine veliki udeo svakog naloga, pa pretpostavke izvršenja mogu potpuno promeniti zaključak o strategiji.</p>`;
  })
};
Object.assign(dopuna, {
  'p6-automat': {
    primer: {
      naslov: 'Prolaz kroz pet barova',
      uvod: 'Prag d = 5 pipsa, TP = 20 i SL = 15 pipsa, a strategija je bez pozicije.',
      koraci: [
        'Bar 1 se otvara 7 pipsa iznad otvaranja prethodnog bara, pa automat prelazi u stanje KUPOVINA.',
        'Barovi 2 i 3 ne dostižu ni cilj ni stop, pa stanje ostaje isto, a novi signali se ignorišu.',
        'U baru 4 cena dostiže ulaz + 20, pa se pozicija zatvara sa dobitkom i automat se vraća u stanje RAVNO.',
        'Bar 5 nema signal, pa automat ostaje u stanju RAVNO.'
      ],
      zakljucak: 'Kada je strategija zapisana kao automat, svaki bar ima jednoznačan ishod, pa se rezultat može ponoviti i proveriti.'
    },
    citanje: [
      'Indikator stanja iznad grafikona pokazuje da li je automat bez pozicije ili u otvorenoj poziciji, a dnevnik ispod beleži poslednje događaje.',
      'Na grafikonu su ulazi označeni strelicama, a izlazi krstićem, dok brojači prikazuju broj zatvorenih naloga, zbir u pipsima, uspešnost i profitni faktor.',
      'Pomerite trenutni bar do kraja (179) i povećajte spred kako biste videli uticaj troška na ukupan zbir i profitni faktor.'
    ]
  },
  'p6-testiranje': {
    primer: {
      naslov: 'Razlika u pretpostavkama',
      koraci: [
        'Strategija ima 120 naloga, a u 15 barova i cilj od 20 i stop od 20 pipsa dostignuti su u istom baru.',
        'Optimistično, tih 15 naloga daje +300 pipsa, a konzervativno −300 pipsa, pa je razlika 600 pipsa.',
        'Spred od 1.5 pipsa na 120 naloga košta još 180 pipsa.',
        'Ako je optimistični rezultat bio +500 pipsa, realni rezultat je 500 − 600 − 180 = −280 pipsa.'
      ],
      zakljucak: 'Pre nego što poverujete rezultatu, ponovite test sa najnepovoljnijim realnim pretpostavkama, jer ako strategija tada ne preživi, nema stvarnu prednost.'
    },
    citanje: [
      'Krive prikazuju kumulativni rezultat u pipsima za izabrane pretpostavke, realnu varijantu i referentnu optimističnu varijantu.',
      'Razmak između krivih predstavlja deo rezultata koji potiče iz pretpostavki, a ne iz samog pravila.',
      'Uključujte pojedinačne pretpostavke jednu po jednu i pratite koliko svaka podiže krivu kapitala.'
    ]
  }
});

/* ===== MetaTrader 4 i MQL4 ===== */
Object.assign(koraci, {
  'p6-mql4-osnove': {
    theory: [
      "MetaTrader 4 (MT4) je platforma na kojoj se pravila iz prethodnih lekcija pretvaraju u program. Programi se pišu u jeziku MQL4, u uređivaču MetaEditor, a dele se u dve vrste. **Indikator (indicator)** samo crta vrednosti na grafikonu ili u posebnom prozoru, dok **ekspert savetnik (eng. Expert Advisor, EA)** šalje naloge za otvaranje i zatvaranje pozicija.",
      "Cene sveća čitaju se iz nizova Open[], High[], Low[], Close[], Time[] i Volume[], a **indeks 0 je uvek tekući bar koji se još formira**. Indeks 1 je poslednji završeni bar, indeks 2 onaj pre njega i tako unazad u prošlost. Zato se u pravilima koja čekaju potvrdu obično koristi bar sa indeksom 1, jer se cene tekućeg bara još menjaju.",
      "Cena se izražava u poenima. **Point je najmanja promena cene instrumenta**, na primer 0.0001 kod valutnog para sa četiri decimale, što je jedan pip. Kod brokera koji kotiraju pet decimala Point iznosi 0.00001, pa je pip jednak deset poena. Zato svaki prag napisan kao n · Point treba proveriti na svom brokeru."
    ],
    table: {
      headers: ['Element MQL4', 'Značenje'],
      rows: [
        ['Open[i], High[i], Low[i], Close[i]', 'Cene otvaranja, maksimuma, minimuma i zatvaranja bara sa indeksom i'],
        ['Ask, Bid', 'Tekuća cena kupovine i prodaje, Ask je veće od Bid za spred'],
        ['Point', 'Najmanja promena cene, 0.0001 ili 0.00001 zavisno od broja decimala'],
        ['input', 'Spoljni parametar koji se menja bez izmene koda i koji može da se optimizuje']
      ]
    },
    formulas: [
      ['Visina tela u poenima', '|Open[i] − Close[i]| / Point', 'apsolutna vrednost, jer sveća može biti rastuća ili opadajuća'],
      ['Visina senki u poenima', '(High[i] − Low[i]) / Point − visina tela']
    ],
    experiment: [
      'Na crtežu su tri bara sa njihovim indeksima. Povećajte pomak otvaranja tekućeg bara i pratite kada je Open[0] od Open[1] veće bar za 10 poena, jer se baš to proverava u pravilu eksperta iz trećeg odeljka.'
    ],
    practice: [
      'Petlja koja računa prosek na poslednjih n barova mora da stane **n barova pre početka istorije**, inače čita van niza. Jednakost cena zapisana kao == retko važi na stvarnim podacima, pa se u praksi koristi tolerancija.'
    ]
  },
  'p6-mql4-indikatori': {
    theory: [
      "Indikator ima dve funkcije. **OnInit** se izvršava jednom pri pokretanju i povezuje nizove u koje se upisuju vrednosti za crtanje (bafere) sa grafičkim stilom, a **OnCalculate** se poziva pri svakoj novoj ceni i te nizove popunjava. Najjednostavniji indikator prolazi kroz barove petljom i za svaki bar upiše jednu vrednost, na primer visinu tela svake sveće u poenima.",
      "Prepoznavanje obrasca svodi se na uslov nad cenama bara. Doji sveća je ona kod koje su Open i Close jednaki, ali jednakost cena retko važi na stvarnim podacima, pa se uvodi **tolerancija x**, odnosno uslov |Open − Close| ≤ x · Point. Kada je uslov ispunjen, indikator postavlja strelicu na primer 15 poena iznad maksimuma sveće.",
      "Kod složenijih obrazaca uslovi se proveravaju **jedan za drugim**, a sveća dobija prvu vrstu čiji je uslov ispunjen. Gravestone doji ima Close na minimumu, dragonfly doji na maksimumu, long-legged doji na sredini raspona, a four-price doji sve četiri cene jednake."
    ],
    table: {
      headers: ['Vrsta', 'Uslov', 'Značenje'],
      rows: [
        ['Gravestone doji', 'Open ≈ Close, Close ≈ Low, High > Low', 'Otvaranje i zatvaranje na minimumu, duga gornja senka'],
        ['Dragonfly doji', 'Open ≈ Close, Close ≈ High, High > Low', 'Otvaranje i zatvaranje na maksimumu, duga donja senka'],
        ['Long-legged doji', 'Open ≈ Close, obe senke jednake', 'Otvaranje i zatvaranje na sredini raspona'],
        ['Four-price doji', 'Open = Close = High = Low', 'Sve četiri cene jednake, nema raspona']
      ]
    },
    formulas: [
      ['Doji sa tolerancijom x', '|Open − Close| ≤ x · Point'],
      ['Strelica iznad sveće', 'High[i] + 15 · Point']
    ],
    experiment: [
      'Pomerajte klizače da biste dobili svaku od četiri vrste doji sveće. Zatim povećajte toleranciju x na 3 poena i uočite koje sveće počinju da se prepoznaju iako Open nije tačno jednak Close. Dole možete preuzeti dva gotova indikatora koja rade isto što i ovaj crtež.'
    ],
    practice: []
  },
  'p6-mql4-ekspert': {
    theory: [
      "Ekspert savetnik zapisuje pravilo kao program koji se izvršava na svaki tik, odnosno na svaku novu cenu. Funkcija **OnTick** prvo proverava da li postoji otvorena pozicija. Ako ne postoji, proverava uslov za ulaz, a ako postoji, proverava uslov za izlaz. Zbog toga ekspert u svakom trenutku ima najviše jednu otvorenu poziciju.",
      "Nalog se šalje funkcijom **OrderSend**, kojoj se zadaju instrument, smer, količina u lotovima, cena, dozvoljeno proklizavanje i **magični broj** koji identifikuje naloge baš ovog eksperta. Funkcija vraća broj naloga, a on se čuva kako bi se pozicija kasnije pronašla funkcijom OrderSelect.",
      "Izlaz se proverava na osnovu OrderProfit(), koji vraća **profit u valuti depozita, a ne u pipsima**. Zato su takeProfit = 100 i stopLoss = −100 novčani iznosi. Za EUR/USD i račun u dolarima pip vredi oko 10 dolara po lotu, pa je prag od 100 dolara oko 10 pipsa pri lotu 1, a oko 100 pipsa pri lotu 0.1."
    ],
    formulas: [
      ['Ulaz BUY', 'Open[1] + 10 · Point ≤ Open[0]', 'otvaranje tekućeg bara je bar 10 poena iznad prethodnog'],
      ['Izlaz', 'OrderProfit() > takeProfit ili OrderProfit() < stopLoss', 'novčani iznosi u valuti depozita']
    ],
    experiment: [
      'Dijagram prikazuje šta ekspert radi na jednom tiku. Preuzmite ekspert, pokrenite ga u Strategy Tester-u i uporedite broj naloga kada prag ulaza sa 10 poena povećate na 20, pa objasnite zašto je naloga manje.'
    ],
    practice: [
      'Stop loss i take profit u ovom ekspertu **nisu poslati brokeru**, već ih proverava sam kod na svakom tiku, pa ne rade dok ekspert ne radi. Broj naloga se čuva u promenljivoj, pa ekspert ne zna za poziciju otvorenu u prethodnoj sesiji.'
    ]
  },
  'p6-mql4-test': {
    theory: [
      "**Strategy Tester** je deo MetaTrader-a koji ekspert savetnik pušta kroz istorijske podatke. U njemu se bira ekspert, instrument, perioda bara (na primer M15 ili H4), model tikova (Every tick, Control points ili Open prices only) i datum početka i kraja. Istorijske podatke treba prvo preuzeti i proveriti u prozoru History Center, jer rupe u podacima menjaju rezultat.",
      "Kod **optimizacije** za svaki spoljni parametar (input) zadaju se Start, Step i Stop. Tester isproba sve kombinacije i za svaku prikaže profit, profit faktor, najveći pad u procentima i broj naloga. Za veliki broj kombinacija može se uključiti genetski algoritam, koji ne ispituje sve kombinacije, pa je brži, ali ne garantuje da je isprobana najbolja.",
      "Rezultate **ne treba birati po najvećem profitu**, jer je to najčešće slučajno pogođena kombinacija. Bolje je izabrati vrednosti iz sredine oblasti u kojoj su i susedne kombinacije dobre, a zatim ih bez izmene proveriti na kasnijem periodu koji nije korišćen u optimizaciji. Kombinacije sa malo naloga ne biraju se kao pouzdane."
    ],
    table: {
      headers: ['Parametar', 'Start', 'Step', 'Stop', 'Broj vrednosti'],
      rows: [
        ['stopLoss', '−500', '−100', '−800', '4'],
        ['takeProfit', '500', '100', '800', '4'],
        ['kraciMAPeriod', '5', '1', '8', '4'],
        ['Ukupno kombinacija', '', '', '', '4 · 4 · 4 = 64']
      ]
    },
    formulas: [
      ['Broj kombinacija', 'N = ∏ ((Stop − Start) / Step + 1)', 'proizvod broja vrednosti svih parametara']
    ],
    practice: [
      'Spred i model tikova menjaju rezultat, pa ih zabeležite uz rezultat. Optimizacija i test **ne smeju da dele** period, a broj isprobanih kombinacija mora da stoji u izveštaju, kako je opisano u lekciji o dokumentaciji.'
    ]
  }
});

/* Preuzimanje gotovih skripti */
function mql4Preuzmi(spisak) {
  return key => `<div class="pg-downloads"><h4>Skripte za preuzimanje</h4><ul>${spisak.map(([f, opis]) =>
    `<li><a href="mql4/${f}" download>${f}</a> ${esc(opis)}</li>`).join('')}</ul></div>`;
}
const mql4Crtez = (key, svg, opis) => `<svg class="mql4-sveca" viewBox="0 0 ${svg.w} ${svg.h}" role="img" aria-label="${esc(opis)}" style="width:100%;max-width:${svg.w}px;height:auto;display:block;margin:10px auto">${svg.body}</svg>`;

/* Tri bara i njihovi indeksi */
stepWidgets.mql4Indeksi = {
  render: key => pgShell(key, 'Indeksi barova i uslov ulaza', 'jedinica je Point', [
    ['range', 'pomak', 'Open[0] − Open[1] (poeni)', -20, 30, 1, 12, 'raw']
  ], `<svg data-svg viewBox="0 0 360 220" role="img" aria-label="Tri bara sa indeksima 2, 1 i 0" style="width:100%;max-width:420px;height:auto;display:block;margin:0 auto"></svg>
      <p class="ta-feedback" data-f></p>
      <div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    // barovi: indeks 2, 1, 0 sleva nadesno, cene u poenima iznad proizvoljne osnove
    const bars = [{i: 2, o: 40, c: 52}, {i: 1, o: 52, c: 46}, {i: 0, o: 46 + s.pomak, c: 46 + s.pomak + 4}];
    const lo = 20, hi = 100, y = v => 190 - (v - lo) / (hi - lo) * 170;
    let g = '';
    bars.forEach((b, k) => {
      const x = 50 + k * 110, top = y(Math.max(b.o, b.c)), h = Math.max(2, Math.abs(y(b.o) - y(b.c)));
      const rast = b.c > b.o;
      g += `<line x1="${x}" y1="${y(Math.max(b.o, b.c) + 5)}" x2="${x}" y2="${y(Math.min(b.o, b.c) - 5)}" stroke="#032943" stroke-width="2.5"/>` +
        `<rect x="${x - 18}" y="${top}" width="36" height="${h}" fill="${rast ? '#fff' : '#032943'}" stroke="#032943" stroke-width="2.5"/>` +
        `<text x="${x}" y="212" text-anchor="middle" font-size="12" fill="#3d5566">indeks ${b.i}</text>`;
    });
    g += `<line x1="22" y1="${y(52)}" x2="330" y2="${y(52)}" stroke="#d9822b" stroke-dasharray="4 4"/>` +
         `<text x="326" y="${y(52) - 5}" text-anchor="end" font-size="11" fill="#3d5566">Open[1]</text>`;
    root.querySelector('[data-svg]').innerHTML = g;
    const prag = 10, ulaz = s.pomak >= prag;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Open[0] − Open[1]', s.pomak + ' poena'], ['Uslov Open[1] + 10 · Point ≤ Open[0]', ulaz ? 'ispunjen, ekspert kupuje' : 'nije ispunjen']
    ]);
    root.querySelector('[data-f]').textContent = '';
  })
};

/* Tok jednog tika u ekspertu */
stepWidgets.mql4Tok = {
  render: key => `<figure class="pg-flow"><svg viewBox="0 0 520 250" role="img" aria-label="Tok jednog tika u ekspertu savetniku" style="width:100%;max-width:560px;height:auto;display:block;margin:10px auto">
    <defs><marker id="${key}-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#3d5566"/></marker></defs>
    <g font-size="12" fill="#032943" text-anchor="middle">
      <rect x="10" y="95" width="90" height="40" rx="8" fill="#e6eef4" stroke="#0967a0"/><text x="55" y="119">Nov tik</text>
      <path d="M100 115H135" stroke="#3d5566" marker-end="url(#${key}-ar)"/>
      <path d="M185 80L235 115L185 150L135 115z" fill="#fff" stroke="#0967a0"/><text x="185" y="112">Ima li</text><text x="185" y="127">pozicije</text>
      <path d="M185 80V40H290" fill="none" stroke="#3d5566" marker-end="url(#${key}-ar)"/><text x="215" y="34" font-size="11">ne</text>
      <rect x="290" y="20" width="130" height="40" rx="8" fill="#fff" stroke="#0967a0"/><text x="355" y="45">Uslov ulaza?</text>
      <path d="M420 40H450" stroke="#3d5566" marker-end="url(#${key}-ar)"/>
      <rect x="450" y="20" width="62" height="40" rx="8" fill="#e6eef4" stroke="#0967a0"/><text x="481" y="38" font-size="11">OrderSend</text><text x="481" y="52" font-size="11">kupi</text>
      <path d="M185 150V210H290" fill="none" stroke="#3d5566" marker-end="url(#${key}-ar)"/><text x="215" y="204" font-size="11">da</text>
      <rect x="290" y="190" width="130" height="40" rx="8" fill="#fff" stroke="#0967a0"/><text x="355" y="208" font-size="11">Profit iznad TP</text><text x="355" y="222" font-size="11">ili ispod SL?</text>
      <path d="M420 210H450" stroke="#3d5566" marker-end="url(#${key}-ar)"/>
      <rect x="450" y="190" width="62" height="40" rx="8" fill="#e6eef4" stroke="#0967a0"/><text x="481" y="208" font-size="11">OrderClose</text><text x="481" y="222" font-size="11">zatvori</text>
    </g></svg></figure>`,
  bind: () => null
};
stepWidgets.mql4Skripte1 = {render: mql4Preuzmi([['visinaTela.mq4', 'indikator koji u posebnom prozoru crta visinu tela svake sveće'], ['doji.mq4', 'indikator koji strelicom označava sveće kod kojih je razlika između Open i Close najviše x poena']]), bind: () => null};
stepWidgets.mql4Skripte2 = {render: mql4Preuzmi([['ekspert.mq4', 'ekspert savetnik sa jednom otvorenom pozicijom, ulazi na skok otvaranja, a izlazi na zadati profit ili gubitak']]), bind: () => null};

/* Sveća i uslovi doji sa tolerancijom x */
stepWidgets.mql4Sveca = {
  render: key => pgShell(key, 'Sveća i uslovi doji', 'jedinica je Point', [
    ['range', 'telo', 'Close − Open (poeni)', -30, 30, 1, 0, 'raw'],
    ['range', 'gore', 'Gornja senka (poeni)', 0, 40, 1, 20, 'raw'],
    ['range', 'dole', 'Donja senka (poeni)', 0, 40, 1, 0, 'raw'],
    ['range', 'x', 'Tolerancija x (poeni)', 0, 10, 1, 0, 'raw']
  ], `<svg class="mql4-sveca" data-svg viewBox="0 0 220 240" role="img" aria-label="Sveća sa izabranim telom i senkama" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto"></svg>
      <p class="ta-feedback" data-f></p>
      <div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const O = 0, C = s.telo, H = Math.max(O, C) + s.gore, L = Math.min(O, C) - s.dole, x = s.x;
    const telo = Math.abs(O - C), ukupno = H - L, gS = H - Math.max(O, C), dS = Math.min(O, C) - L;
    const doji = telo <= x;
    let vrsta = 'nije doji';
    if (doji && C - L <= x && H > L) vrsta = 'Gravestone doji, strelica na High + 15 · Point';
    else if (doji && H - C <= x && H > L) vrsta = 'Dragonfly doji, strelica na High + 15 · Point';
    else if (doji && Math.abs((H - O) - (O - L)) <= x && H > L) vrsta = 'Long-legged doji, strelica na High + 15 · Point';
    else if (doji && H - L <= x) vrsta = 'Four-price doji, strelica na High + 15 · Point';
    const lo = L - 6, hi = H + 6, y = v => 20 + (hi - v) / Math.max(1, hi - lo) * 200;
    const rastuca = C > O, bodyTop = y(Math.max(O, C)), bodyH = Math.max(2, Math.abs(y(O) - y(C)));
    root.querySelector('[data-svg]').innerHTML =
      `<line x1="110" y1="${y(H)}" x2="110" y2="${y(L)}" stroke="#032943" stroke-width="3"/>` +
      `<rect x="85" y="${bodyTop}" width="50" height="${bodyH}" fill="${rastuca ? '#ffffff' : '#032943'}" stroke="#032943" stroke-width="3"/>` +
      `<text x="146" y="${y(H) + 4}" font-size="11" fill="#3d5566">High ${H}</text>` +
      `<text x="146" y="${y(L) + 4}" font-size="11" fill="#3d5566">Low ${L}</text>` +
      `<text x="4" y="${y(O) + 4}" font-size="11" fill="#3d5566">Open</text>` +
      `<text x="4" y="${y(C) + (Math.abs(y(C) - y(O)) < 16 ? y(O) - y(C) + 20 : 4)}" font-size="11" fill="#3d5566">Close</text>`;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Visina tela', telo + ' poena'], ['Ukupna visina', ukupno + ' poena'],
      ['Gornja, donja senka', gS + ', ' + dS + ' poena'], ['Doji (|Open − Close| ≤ x)', doji ? 'da' : 'ne'], ['Vrsta sveće', vrsta]
    ]);
    root.querySelector('[data-f]').textContent = x === 0 ? 'Pri x = 0 uslovi su tačne jednakosti kao u osnovnom pravilu, pa se doji prepoznaje samo kada je telo tačno 0.' : 'Pri x veće od 0 jednakosti postaju provere u okviru x poena, pa se prepoznaju i sveće koje samo liče na doji.';
  })
};

/* Raspored po pojmovima */
Object.assign(raspored, {
  'p6-automat': [
    ['Šta je algoritamsko trgovanje', 'p0', 'p2'],
    ['Strategija kao automat stanja', 'p1', 'f0'],
    ['Pravila prelaza', 'p3', 'f1 f2 f3'],
    ['Od opisa do dijagrama toka', 'p4', 'o0'],
    ['Numerisanje barova', 'o1']
  ],
  'p6-testiranje': [
    ['Šta je testiranje na istorijskim podacima', 'p0 p1'],
    ['Curenje budućnosti', 'p3', 'f0'],
    ['Model izvršenja', 'p2', 'f1 f2'],
    ['Trošak spreda', 'p4', 'f3']
  ],
  'p6-mql4-osnove': [
    ['Platforma i jezik', 'p0'],
    ['Nizovi cena i indeksi', 'p1', 'o0'],
    ['Point i pip', 'p2', 'f0 f1'],
    ['Česte greške', 'p3']
  ],
  'p6-mql4-indikatori': [
    ['Građa indikatora', 'p0'],
    ['Doji sa tolerancijom', 'p1', 'f0 f1'],
    ['Vrste doji sveća', 'p2', 'o0']
  ],
  'p6-mql4-ekspert': [
    ['Tok eksperta', 'p0', 'f0'],
    ['Slanje naloga', 'p1'],
    ['Izlaz iz pozicije', 'p2', 'f1', 'p3']
  ],
  'p6-mql4-test': [
    ['Strategy Tester', 'p0'],
    ['Optimizacija parametara', 'p1', 'f0', 'o0'],
    ['Kako birati rezultat', 'p2 p3']
  ]
});
