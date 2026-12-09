/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p6-automat': {
    theory: [
      "Algoritamsko (automatsko) trgovanje podrazumeva da se odluke o otvaranju i zatvaranju pozicija donose po unapred zapisanom pravilu, bez ručne intervencije.",
      "Strategija se ponaša kao konačni automat koji se u svakom trenutku nalazi u jednom od stanja, bez pozicije (RAVNO), u kupovini (KUPOVINA) ili u prodaji (PRODAJA). Životni ciklus obuhvata inicijalizaciju početnog stanja, obradu svake nove cene ili bara i zatvaranje po isteku uslova.",
      "Svako pravilo mora precizirati četiri dela, i to uslov ulaza (kada i u kom smeru), uslov izlaza (TP, SL, suprotan signal ili vreme), veličinu pozicije i ograničenja poput najviše jedne otvorene pozicije ili maksimalnog spreda. Ulazni parametri poput TP, SL i praga d izdvajaju se kao spoljni parametri radi lakšeg testiranja.",
      "Zapis u obliku automata primorava autora da unapred definiše sve rubne slučajeve, na primer šta se dešava ako novi signal stigne dok je pozicija već otvorena i kako se postupa kada su u istom baru dodirnuti i TP i SL."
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
      'Ostavite pravilo „Otvaranje bara iznad/ispod prethodnog za d pipsa“ (d = 6, TP = 20, SL = 20, spred 1), pa pomerite klizač „Trenutni bar“ do kraja (179) i zapišite broj zatvorenih naloga, zbir u pipsima i profitni faktor. Zatim povećajte spred sa 1 na 2 pipsa na istom baru 179 i uporedite novi zbir u pipsima i profitni faktor.'
    ],
    practice: [
      'Pre programiranja na bilo kojoj platformi pravilo se zapisuje kroz verbalni opis, logički model i dijagram toka. Ako dva člana tima iz istog opisa na istim podacima ne dobiju identičan spisak naloga, opis još nije dovoljno precizan.'
    ]
  },
  'p6-testiranje': {
    theory: [
      "Testiranje na istorijskim podacima (backtest) provodi strategiju kroz prošlost kao da se trgovalo u realnom vremenu. Ishod zavisi ne samo od pravila, već i od pretpostavki o izvršenju, odnosno cene ulaza, visine spreda i redosleda događaja unutar bara.",
      "Istorijske cene preuzimaju se sa jasnim navođenjem instrumenta, vremenskog opsega, vremenske zone i periode bara (M15, H1, H4, D1). Kvalitet podataka, uključujući praznine i greške u kotacijama, neposredno utiče na verodostojnost testa.",
      "Modeli izvršenja kreću se od cena otvaranja, preko kontrolnih tačaka nižeg vremenskog okvira, do tik podataka. Kada su u istom baru dodirnuti i TP i SL, a unutarbarna putanja nije poznata, konzervativna pretpostavka nalaže da je prvi dodirnut SL.",
      "Najteža metodološka greška je curenje budućnosti (look-ahead bias), kada se signal izračunat na zatvaranju bara izvrši po ceni koja je postojala pre zatvaranja. Strategija ima realnu vrednost tek ako ostaje uspešna uz realan spred, konzervativan redosled izlaza i ulaz na otvaranju narednog bara."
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
      'U simulaciji pretpostavki izvršenja ostavite pravilo „Otvaranje bara ± d pipsa“ (TP = 15, SL = 15, spred 1,2) i uporedite realni rezultat u pipsima sa referentnim optimističnim rezultatom. Zatim uključite samo „Optimistično (u istom baru prvo TP)“, pa potom uključite i „Greška (ulaz jedan bar pre signala)“ i zabeležite koja pretpostavka donosi veći prividni skok rezultata.'
    ],
    practice: [
      'Kod pravila sa malim ciljem i stopom (nekoliko pipsa) spred i redosled događaja unutar bara čine veliki udeo svakog naloga, pa zahtevaju tik podatke. Pravila sa širim ciljevima na H4 ili D1 znatno su manje osetljiva na sitne razlike u izvršenju.'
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
    ]) + `<p class="ta-feedback">Razlika između optimistične i realne krive nije „tehnički detalj“, već deo rezultata koji u stvarnom trgovanju ne postoji. Pri malim nivoima TP i SL spred i redosled događaja unutar bara čine veliki udeo svakog naloga, pa pretpostavke izvršenja mogu potpuno promeniti zaključak o strategiji.</p>`;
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
        'Spred od 1,5 pipsa na 120 naloga košta još 180 pipsa.',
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
Object.assign(praksaSlucaj, {
  'p6-automat': {
    naslov: 'Pravilo bez stanja pozicije',
    situacija: 'Strategija je opisana rečima „kupi kada se bar otvori iznad prethodnog“, bez pravila šta raditi kada je pozicija već otvorena.',
    vizual: {
      tip: 'stubovi', jedinica: 'otvorenih naloga',
      stavke: [
        {oznaka: 'Pravilo bez stanja', vrednost: 37, uloga: 'greska'},
        {oznaka: 'Konačni automat', vrednost: 21, uloga: 'ispravno'}
      ],
      opis: 'Bez stanja se svaki novi signal pretvara u novu poziciju, pa se izloženost nekontrolisano povećava.'
    },
    greska: {naslov: 'Nedorečen usmeni opis', tekst: 'Svaki ponovljeni signal otvara dodatnu poziciju, pa test i stvarno trgovanje daju različit broj naloga i različit rizik.'},
    ispravno: {naslov: 'Stanja i prelazi', tekst: 'Strategija se zapisuje kao automat sa stanjima RAVNO, KUPOVINA i PRODAJA, a za svako stanje navodi se šta se dešava sa novim signalom.'},
    pouka: 'Ako pravilo ne može da se zapiše kao automat, ono još nije dovoljno precizno da bi se testiralo.'
  },
  'p6-testiranje': {
    naslov: 'Test sa optimističnim izvršenjem',
    situacija: 'Kada su u istom baru dostignuti i cilj i stop, test pretpostavlja da je prvo dostignut cilj, a spred se ne računa.',
    vizual: {
      tip: 'linije', jedinica: 'pips', xIme: 'Mesec', x: ['0', '1', '2', '3', '4', '5', '6', '7'],
      serije: [
        {ime: 'Optimistične pretpostavke', uloga: 'greska', vrednosti: [0, 60, 140, 210, 300, 380, 470, 500]},
        {ime: 'Realne pretpostavke', uloga: 'ispravno', vrednosti: [0, -20, -30, -80, -110, -150, -210, -280]}
      ],
      opis: 'Isto pravilo na istim podacima daje +500 ili −280 pipsa, u zavisnosti od pretpostavki o izvršenju.'
    },
    greska: {naslov: 'Pretpostavke u korist strategije', tekst: 'Nejasni barovi se tumače kao dobitni, a troškovi se zanemaruju, pa test prikazuje prednost koja ne postoji.'},
    ispravno: {naslov: 'Konzervativno izvršenje', tekst: 'Kod nejasnih barova pretpostavlja se da je prvo dostignut stop, uračunava se spred, a ulaz se izvršava tek na sledećem baru.'},
    pouka: 'Strategija koja ne preživi realne pretpostavke nema stvarnu prednost.'
  }
});
Object.assign(praksaSlucaj2, {
  'p6-testiranje': {
    naslov: 'Isti signal sa i bez troškova',
    situacija: 'Kratkoročna strategija otvara oko 30 naloga mesečno. Prosečan bruto dobitak po nalogu je 1,5 pipsa, a spred je 1,2 pipsa.',
    vizual: {
      tip: 'stubovi', jedinica: 'pipsa mesečno',
      stavke: [
        {oznaka: 'Bruto rezultat', vrednost: 45, uloga: 'greska'},
        {oznaka: 'Spred', vrednost: -36, uloga: 'osnova'},
        {oznaka: 'Neto rezultat', vrednost: 9, uloga: 'ispravno'}
      ],
      opis: 'Skoro ceo dobitak odlazi na trošak trgovanja.'
    },
    greska: {naslov: 'Test bez spreda', tekst: 'Bruto test pokazuje 45 pipsa mesečno i deluje kao stabilna strategija.'},
    ispravno: {naslov: 'Trošak u svakom nalogu', tekst: 'Sa uračunatim spredom ostaje 9 pipsa, a uz proklizavanje od 0,3 pipsa rezultat je nula.'},
    tok: [
      {i: 1, naslov: 'Bruto', tekst: 'Trideset naloga sa prosečnim dobitkom od 1,5 pipsa daje bruto rezultat od 45 pipsa mesečno.'},
      {i: 2, naslov: 'Trošak', tekst: 'Spred od 1,2 pipsa na trideset naloga odnosi 36 pipsa.'},
      {i: 3, naslov: 'Neto', tekst: 'Ostaje samo 9 pipsa, pa kod strategija sa malim dobitkom po nalogu trošak postaje presudan i treba ga testirati i sa vrednošću nešto većom od uobičajene.'}
    ]
  }
});
Object.assign(praksaTok, {
  'p6-automat': [
    {i: 1, naslov: 'Bez stanja', tekst: 'Svaki novi signal otvara novu poziciju, pa nastaje 37 naloga i izloženost koju niko ne kontroliše.'},
    {i: 2, naslov: 'Automat', tekst: 'Kada strategija pamti stanje, signal se ignoriše dok je pozicija otvorena, pa ostaje 21 nalog i najviše jedna pozicija u svakom trenutku.'}
  ],
  'p6-testiranje': [
    {i: 3, naslov: 'Dva meseca', tekst: 'Optimistični test pokazuje +140 pipsa, a realni −30 pipsa.'},
    {i: 6, naslov: 'Razlika raste', tekst: 'Svaki bar u kome nije jasno da li je prvo dostignut cilj ili stop i svaki zanemaren spred povećava razliku između dva testa.'},
    {i: 8, naslov: 'Kraj', tekst: 'Na kraju perioda optimistični test pokazuje +500, a realni −280 pipsa, pa uvek pokrenite i najnepovoljniju realnu varijantu testa.'}
  ]
});
spojiTok();

/* ===== MetaTrader 4 i MQL4, prema vežbama 3 do 6 (fajlovi 01 do 11) ===== */
Object.assign(koraci, {
  'p6-mql4-osnove': {
    theory: [
      "Indikator (indicator) crta vrednosti na grafikonu ili u posebnom prozoru i ne trguje. Ekspert savetnik (Expert Advisor, EA) trguje, odnosno šalje naloge za otvaranje i zatvaranje pozicija. U MetaTrader-u 4 (MT4) oba se pišu u jeziku MQL4, u uređivaču MetaEditor.",
      "Cene sveće čitaju se iz nizova Time[], Open[], High[], Low[], Close[] i Volume[]. Indeks 0 je tekući bar koji se još formira, indeks 1 je poslednji završen bar, indeks 2 onaj pre njega i tako unazad. Promenljive Ask i Bid sadrže tekuću cenu kupovine i prodaje, a Bars broj barova u istoriji.",
      "Point je najmanja promena cene instrumenta. Kod valutnih parova sa četiri decimale iznosi 0,0001 i jednak je jednom pipsu. Kod brokera koji kotiraju pet decimala Point iznosi 0,00001, pa je jedan pip jednak deset Point-ova. Zato svaki prag izražen kao n puta Point treba proveriti na svom brokeru.",
      "Indikator ima dve funkcije. OnInit se izvršava jednom pri pokretanju i povezuje bafere (buffer) sa nizovima u koje se upisuju vrednosti za crtanje. OnCalculate se poziva pri svakoj novoj ceni i popunjava te nizove. Ekspert ima OnInit, OnTick (poziva se na svaku novu cenu, odnosno tik) i OnDeinit (pri gašenju). Ključna reč input pravi spoljni parametar koji se menja bez izmene koda i koji optimizator može da probira."
    ],
    table: {
      headers: ['Element MQL4', 'Značenje'],
      rows: [
        ['Open[i], High[i], Low[i], Close[i]', 'Cene otvaranja, maksimuma, minimuma i zatvaranja bara sa indeksom i'],
        ['Indeks 0, 1, 2', 'Tekući bar koji se formira, poslednji završen bar, bar pre njega'],
        ['Ask, Bid', 'Tekuća cena kupovine i prodaje, Ask je veće od Bid za spred'],
        ['Point', 'Najmanja promena cene, 0,0001 ili 0,00001 zavisno od broja decimala'],
        ['Bars', 'Broj barova u istoriji grafikona'],
        ['SetIndexBuffer(k, niz)', 'Povezuje k-ti bafer indikatora sa nizom koji se crta'],
        ['input int n = 5', 'Spoljni parametar, vidi se u prozoru Inputs i može da se optimizuje']
      ]
    },
    formulas: [
      ['Visina tela u poenima', 'MathAbs(Open[i] − Close[i]) / Point', 'apsolutna vrednost, jer sveća može biti rastuća ili opadajuća'],
      ['Ukupna visina sveće u poenima', '(High[i] − Low[i]) / Point'],
      ['Visina senki u poenima', '(High[i] − Low[i]) / Point − visina tela'],
      ['Cena n pipsa iznad maksimuma', 'High[i] + n · Point', 'za strelicu iznad sveće']
    ],
    exampleIntro: ['Indikator visinaTelaKendlstika (fajl 01) crta visinu tela svake sveće u posebnom prozoru. Sveća ima Open = 1,1020 i Close = 1,1032, a Point je 0,0001.'],
    guided: [
      ['Povežite bafer sa nizom.', 'U funkciji OnInit poziv SetIndexBuffer(0, visinaTelaKendlstikaBuffer) povezuje prvi bafer sa nizom u koji upisujete vrednosti za crtanje.'],
      ['Počnite od najstarijeg bara.', 'U funkciji OnCalculate brojač se postavlja na i = Bars − 1, što je najstariji bar, a petlja while (i >= 0) ide ka tekućem baru.'],
      ['Izračunajte visinu tela.', 'Za svaki bar upisuje se MathAbs((Open[i] − Close[i]) / Point). Za zadatu sveću to je |1,1020 − 1,1032| / 0,0001 = 12 poena.'],
      ['Pređite na sledeći bar.', 'Na kraju petlje i se smanjuje za 1, pa se isto računa za sledeći noviji bar, sve do indeksa 0.'],
      ['Vratite broj obrađenih barova.', 'Funkcija vraća rates_total, čime javlja platformi koliko je barova obrađeno, pa pri sledećem pozivu ne računa sve ispočetka.']
    ],
    experiment: [
      'U MetaEditor-u otvorite fajl 01 visinaTelaKendlstika.mq4, prevedite ga (Compile), zakačite na grafikon EUR/USD i uporedite visinu tela koju crta sa svećom na grafikonu. Zatim ispišite vrednost Point na svom brokeru naredbom Comment(DoubleToString(Point, Digits)) i proverite da li je jedan pip jednak jednom ili deset Point-ova.'
    ],
    practice: [
      'Zamke. Cene tekućeg bara (indeks 0) još nisu konačne, pa se u pravilu koristi bar sa indeksom 1. Petlja koja računa prosek na poslednjih n barova mora da stane n barova pre početka istorije, kao u fajlu 06 gde je i = Bars − 1 − periodDuzi, inače čita van niza. Jednakost cena zapisana kao == retko važi na stvarnim podacima, pa se u praksi koristi tolerancija.'
    ]
  },
  'p6-mql4-indikatori': {
    theory: [
      "Fajl 02 (mojPrviIndikator) ima tri bafera. Visina senke crta se kao histogram, visina tela kao linija, a strelica se postavlja iznad bara čije je telo veće od k = 30 poena. Visina senke je ukupna visina sveće umanjena za visinu tela.",
      "Fajl 03 (mojDrugiIndikator) razlikuje dan u nedelji funkcijom DayOfWeek(). Ponedeljkom traži dva rastuća bara zaredom (barovi 1 i 2, Open < Close), a ostalim danima tri (barovi 1, 2 i 3), pa strelicu postavlja 10 poena iznad maksimuma bara 1. Za opadajući trend simetrično postavlja strelicu ispod minimuma. Ostalim danima dodatno ispisuje poruku funkcijom Alert.",
      "Fajl 04 (razlicitiDoji) prepoznaje četiri vrste doji sveća. Svaka vrsta ima svoj bafer, a strelica se postavlja 15 poena iznad maksimuma. Uslovi se proveravaju redom (else if), pa sveća dobija prvu vrstu čiji je uslov ispunjen. Uslov High > Low u prva tri slučaja isključuje sveću kod koje su sve četiri cene jednake, a ona se prepoznaje poslednjim uslovom.",
      "Fajl 05 (MarubozuDoji) traži beli marubozu na baru 2 (rastući, a zbir senki manji od 4 poena) posle koga sledi bar 1 čiji je ceo raspon manji od 2 poena, odnosno gotovo četvorocenovni doji. Ako su oba uslova ispunjena, strelica se postavlja na bar 0. Fajl 06 (mojPeti) računa dva pokretna proseka petljom, kao prosek sredina barova, pri čemu je sredina bara Low + (High − Low) / 2."
    ],
    table: {
      headers: ['Vrsta', 'Uslov u kodu', 'Značenje'],
      rows: [
        ['Gravestone doji', 'Open == Close, Close == Low, High > Low', 'Otvaranje i zatvaranje na minimumu, duga gornja senka'],
        ['Dragonfly doji', 'Open == Close, Close == High, High > Low', 'Otvaranje i zatvaranje na maksimumu, duga donja senka'],
        ['Long-legged doji', 'Open == Close, High − Open == Open − Low, High > Low', 'Otvaranje i zatvaranje na sredini raspona, obe senke jednake'],
        ['Four-price doji', 'Open == Close == High == Low', 'Sve četiri cene jednake, nema raspona'],
        ['Beli marubozu, bar 2', 'Open[2] < Close[2], High[2] − Low[2] − |Open[2] − Close[2]| < 4 · Point', 'Rastuća sveća gotovo bez senki'],
        ['Mali bar, bar 1', 'High[1] − Low[1] < 2 · Point', 'Raspon manji od dva poena, doji']
      ]
    },
    formulas: [
      ['Doji bez tolerancije', 'Open == Close'],
      ['Doji sa tolerancijom x', '|Open − Close| ≤ x · Point', 'primer seminarskog rada „Trend i doji” optimizuje x od 0 do 10'],
      ['Strelica iznad sveće', 'High[i] + 15 · Point', 'za fajl 04, 10 · Point za fajlove 03 i 05']
    ],
    exampleIntro: ['Sveća ima Open = Close = 1,1050 i High = 1,1070, a Low = 1,1050.'],
    guided: [
      ['Proverite da li je doji.', 'Open == Close je tačno, pa je sveća doji.'],
      ['Proverite da li ima raspon.', 'High > Low, jer je 1,1070 veće od 1,1050, pa to nije četvorocenovni doji.'],
      ['Odredite vrstu redom kao u kodu.', 'Prvi uslov je Close == Low, tačno je, pa je ovo gravestone doji. Ostali uslovi se ne proveravaju jer se koristi else if.'],
      ['Postavite strelicu.', 'graveStoneBuffer[i] = High[i] + 15 · Point = 1,1070 + 0,0015 = 1,1085.']
    ],
    experiment: [
      'Pomerajte klizače da biste dobili svaku od četiri doji sveća prema uslovima iz koda. Zatim povećajte toleranciju x na 3 poena i uočite koje sveće počinju da se prepoznaju iako Open nije tačno jednak Close.'
    ],
    practice: [
      'Zamke. U fajlu 04 poziv koji ispisuje oznaku „Gravestone Doji” nalazi se u petlji van uslova, pa se tekst ispisuje bez obzira na to koja je vrsta doji prepoznata. Pronađite ga i premestite u odgovarajuću granu. Tačna jednakost cena (==) na stvarnim podacima retko važi, pa se u zadacima koristi tolerancija x.'
    ]
  },
  'p6-mql4-ekspert': {
    theory: [
      "Ekspert savetnik zapisuje pravilo iz prethodnih odeljaka kao program koji se izvršava na svaki tik. Funkcija OnTick prvo proverava da li postoji otvorena pozicija. Ako ne postoji, proverava uslove za ulaz, a ako postoji, proverava uslov za izlaz.",
      "Stanje pozicije čuva se u globalnoj promenljivoj terminala Pozicija. Funkcija GlobalVariableSet(\"Pozicija\", 0) u OnInit postavlja je na nulu pri svakom pokretanju, a GlobalVariableGet(\"Pozicija\") je čita. Broj naloga ticketNumber čuva rezultat funkcije OrderSend i služi da se pozicija kasnije pronađe.",
      "OrderSend(Symbol(), OP_BUY, lots, Ask, 10, 0, 0, \"\", 27205, 0, CLR_NONE) šalje nalog redom za instrument, smer, količinu u lotovima, cenu, dozvoljeno proklizavanje (10 poena), stop loss, take profit, komentar, magični broj 27205 koji identifikuje naloge ovog eksperta, rok važenja i boju strelice. Stop loss i take profit su ovde 0, pa izlaz proverava sam kod.",
      "Za izlaz se nalog prvo označi funkcijom OrderSelect(ticketNumber, SELECT_BY_TICKET). Zatim se proverava OrderProfit(), koji vraća profit u valuti depozita, a ne u pipsima. Zato su takeProfit = 100 i stopLoss = −100 novčani iznosi. Za EUR/USD i račun u dolarima jedan pip vredi oko 10 dolara po lotu, pa je prag 100 oko 10 pipsa pri lotu 1, a oko 100 pipsa pri lotu 0,1. BUY pozicija zatvara se po ceni Bid, a SELL po ceni Ask, jer se zatvara suprotnom transakcijom."
    ],
    table: {
      headers: ['Fajl', 'Uslov ulaza', 'Izlaz'],
      rows: [
        ['07 prviEkspert', 'Nema pozicije, odmah kupuje 1 lot', 'Na sledećem tiku zatvara poziciju, služi da se pokaže rad naloga'],
        ['08 drugiEkspert', 'Kupi: Open[1] + 10 · Point ≤ Open[0], Prodaj: Open[1] − 10 · Point ≥ Open[0]', 'OrderProfit() > TakeProfit ili < StopLoss'],
        ['09 treciEkspert', 'Kupi: Open[1] + 2 · Point ≤ Open[0], doji na baru 1, bearish barovi 2, 3 i 4. Prodaj simetrično uz bullish barove', 'Isto kao u 08']
      ]
    },
    formulas: [
      ['Ulaz BUY, fajl 09', 'Kupi() ∧ Doji() ∧ SilazniTrend()', 'Open[1] + 2·Point ≤ Open[0], Open[1] == Close[1], Open[k] > Close[k] za k = 2, 3, 4'],
      ['Ulaz SELL, fajl 09', 'Prodaj() ∧ Doji() ∧ UzlazniTrend()', 'Open[1] − 2·Point ≥ Open[0], Open[1] == Close[1], Open[k] < Close[k] za k = 2, 3, 4'],
      ['Izlaz', 'OrderProfit() > TakeProfit ∨ OrderProfit() < StopLoss', 'novčani iznosi u valuti depozita']
    ],
    exampleIntro: ['Treći ekspert, lots = 1, takeProfit = 100, stopLoss = −100. Barovi 4, 3 i 2 su opadajući, bar 1 je doji, a Open[1] = 1,1000.'],
    guided: [
      ['Proverite da li postoji pozicija.', 'GlobalVariableGet("Pozicija") je 0, pa se proveravaju uslovi za ulaz.'],
      ['Proverite uslov Kupi().', 'Tekući Open[0] = 1,1003, a Open[1] + 2 · Point = 1,1000 + 0,0002 = 1,1002. Pošto je 1,1002 ≤ 1,1003, Kupi() vraća true.'],
      ['Proverite doji i trend.', 'Open[1] == Close[1] je tačno i barovi 4, 3, 2 su opadajući, pa je ceo uslov Kupi() ∧ Doji() ∧ SilazniTrend() ispunjen.'],
      ['Pošaljite nalog.', 'OrderSend šalje BUY za 1 lot po ceni Ask, sačuva se ticketNumber, a Pozicija postaje 1.'],
      ['Pratite poziciju na svakom tiku.', 'OrderSelect pronalazi nalog, a ako je OrderProfit() veći od 100 ili manji od −100, OrderClose zatvara poziciju po ceni Bid.'],
      ['Vratite stanje.', 'Ako je OrderClose uspeo, Pozicija postaje 0 i ekspert ponovo traži ulaz. Ako nije, GetLastError() vraća broj greške koji se ispisuje funkcijom Print.']
    ],
    experiment: [
      'Prevedite fajl 08 drugiEkspert.mq4, pokrenite ga u Strategy Tester-u na jednom paru i zapišite broj naloga. Zatim u fajlu 09 povećajte prag u funkcijama Kupi i Prodaj sa 2 na 10 poena i uporedite broj naloga, pa objasnite zašto se broj naloga smanjio.'
    ],
    practice: [
      'Zamke. Kod u OnInit vraća Pozicija na 0 pri svakom pokretanju, pa ekspert ne zna za poziciju otvorenu u prethodnoj sesiji. Stop loss i take profit nisu poslati brokeru, već ih proverava kod na svakom tiku, pa ne rade dok ekspert ne radi. Doji kao Open[1] == Close[1] retko je tačno, pa je tolerancija bolji izbor.'
    ]
  },
  'p6-mql4-test': {
    theory: [
      "Strategy Tester je deo MetaTrader-a koji ekspert savetnik pušta kroz istorijske podatke. Istorijski podaci se preuzimaju i proveravaju u prozoru History Center (Tools, History Center). U Strategy Tester-u se bira ekspert, instrument, perioda bara (na primer M15 ili H4), model tikova (Every tick, Control points ili Open prices only), datumi početka i kraja i, po želji, opcija Optimization.",
      "Kod optimizacije za svaki spoljni parametar (input) zadaju se Start, Step i Stop. Tester isproba sve kombinacije i za svaku prikaže Profit, Profit factor, Drawdown u procentima i broj naloga. Za veliki broj kombinacija može se uključiti genetski algoritam koji ne ispituje sve kombinacije. U primeru seminarskog rada „Trend i doji” mreža ima 13 · 13 · 11 · 11 = 20.449 kombinacija, a genetskim algoritmom pronađeno je 253 profitabilne.",
      "Za fajl 10 (cetvrtiEkspert) parametri za optimizaciju su stopLoss od −500 do −800 sa korakom −100, takeProfit od 500 do 800 sa korakom 100 i kraciMAPeriod od 5 do 8 sa korakom 1, na periodu od 1.1.2019. do 31.12.2020. i periodi bara H4. Svaki parametar ima 4 vrednosti, pa je broj kombinacija 4 · 4 · 4 = 64.",
      "Fajl 11 (petiEkspert) kombinuje Envelope i stohastički oscilator. Kupi je tačno kada je MA(MAPeriod) u prethodnom baru iznad donje Envelope trake, u tekućem ispod nje i kada je Open[1] == High[1]. Prodaj je tačno kada je Stochastic %K veći od overZona = 80. U kodu ovog eksperta postoji nepodudarnost. Spoljni parametar StochasticPeriod = 10 nije korišćen, jer je u pozivu iStochastic upisano 5 (K period 5, D period 3, usporavanje 3). Takvu nepodudarnost treba pronaći pre optimizacije, jer izmena tog parametra u testeru ne menja rezultat."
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
      ['Broj kombinacija', 'N = ∏ (Stop − Start) / Step + 1', 'proizvod broja vrednosti svih parametara'],
      ['Ulaz BUY, fajl 10', 'SMA kraći(1) < SMA duži(1) ∧ SMA kraći(0) > SMA duži(0)', 'presek naviše, računat nad cenama otvaranja, indeks 1 je prethodni bar'],
      ['Ulaz SELL, fajl 10', 'SMA kraći(1) > SMA duži(1) ∧ SMA kraći(0) < SMA duži(0)', 'presek naniže']
    ],
    exampleIntro: ['Optimizacija četvrtog eksperta na periodu 1.1.2019. do 31.12.2020, perioda bara H4.'],
    guided: [
      ['Proverite podatke.', 'U History Center-u proverite da za izabrani par postoje H4 podaci za 2019. i 2020. godinu, bez većih praznina.'],
      ['Podesite tester.', 'U Strategy Tester-u izaberite ekspert cetvrtiEkspert, instrument, periodu H4 i datume 1.1.2019. do 31.12.2020, pa uključite opciju Optimization.'],
      ['Zadajte parametre.', 'U Expert properties, na kartici Inputs, uključite stopLoss, takeProfit i kraciMAPeriod i upišite Start, Step i Stop iz tabele.'],
      ['Izračunajte broj kombinacija.', 'Svaki parametar ima 4 vrednosti, pa tester ispituje 4 · 4 · 4 = 64 kombinacije.'],
      ['Pročitajte rezultate.', 'Poređajte rezultate po Profit-u, Profit factor-u i Drawdown-u u procentima i za svaku kombinaciju zabeležite broj naloga. Kombinacije sa malo naloga ne biraju se kao pouzdane.'],
      ['Izaberite parametre sa platoa.', 'Otvorite 2D grafik dva parametra i izaberite vrednosti iz sredine oblasti gde su susedne kombinacije takođe dobre, ne najbolju pojedinačnu.'],
      ['Testirajte na kasnijem periodu.', 'Izabrane parametre pustite bez izmene na periodu koji počinje posle 31.12.2020, kao što to traži dokumentacija strategije.']
    ],
    experiment: [
      'Izračunajte koliko kombinacija ima mreža iz primera „Trend i doji” (x od 0 do 10, n od 10 do 20, TakeProfit od 400 do 1000 sa korakom 50, StopLoss od −400 do −1000 sa korakom −50) i uporedite sa 20.449. Zatim, u simulatoru optimizacije u lekciji o strategijama, uočite zašto rezultat izabran po najvećem profitu na optimizaciji obično slabije prolazi na testu.'
    ],
    practice: [
      'Zamke. Genetski algoritam daje rezultat brže, ali ne garantuje da je isprobana najbolja kombinacija. Spred i model tikova menjaju rezultat, pa ih zabeležite u dokumentaciji. Optimizacija i test ne smeju da dele period, a broj isprobanih kombinacija mora da stoji u izveštaju, kako je opisano u lekciji o dokumentaciji.'
    ]
  }
});

/* Sveća i uslovi doji iz fajla 04 (razlicitiDoji.mq4), sa tolerancijom x */
stepWidgets.mql4Sveca = {
  render: key => pgShell(key, 'Sveća i uslovi iz koda', 'jedinica je Point', [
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
      `<text x="4" y="${y(C) + (C === O ? 16 : 4)}" font-size="11" fill="#3d5566">Close</text>`;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Visina tela', telo + ' poena'], ['Ukupna visina', ukupno + ' poena'],
      ['Gornja, donja senka', gS + ', ' + dS + ' poena'], ['Doji (|Open − Close| ≤ x)', doji ? 'da' : 'ne'], ['Vrsta po kodu', vrsta]
    ]);
    root.querySelector('[data-f]').textContent = x === 0 ? 'Pri x = 0 uslovi su tačne jednakosti kao u fajlu 04, pa se doji prepoznaje samo kada je telo tačno 0.' : 'Pri x veće od 0 jednakosti iz koda postaju provere u okviru x poena, pa se prepoznaju i sveće koje samo liče na doji.';
  })
};
