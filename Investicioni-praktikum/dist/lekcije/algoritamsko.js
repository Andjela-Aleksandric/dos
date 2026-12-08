/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p6-automat': {
    context: [
      'Algoritamsko (automatsko) trgovanje podrazumeva da se odluke o otvaranju i zatvaranju pozicija donose po unapred zapisanom pravilu, bez ručne intervencije. Prednosti ovakvog pristupa su doslednost, uklanjanje impulsivnih odluka i mogućnost praćenja više instrumenata istovremeno, dok je cena to što pravilo mora biti potpuno nedvosmisleno jer računar izvršava ono što je napisano, a ne ono što je autor zamislio.',
      'Pravila ovde zapisujemo rečima, logičkim izrazima, pseudokodom i dijagramom toka, a zatim ih proveravamo bar po bar u simulaciji. Kada je pravilo precizno definisano, njegovo prevođenje u bilo koji programski jezik postaje tehnički korak.'
    ],
    theory: [
      'Strategija se ponaša kao konačni automat koji se u svakom trenutku nalazi u jednom od stanja — bez pozicije (RAVNO), u kupovini (KUPOVINA) ili u prodaji (PRODAJA). Životni ciklus obuhvata inicijalizaciju početnog stanja, obradu svake nove cene ili bara i zatvaranje po isteku uslova.',
      'Svako pravilo mora precizirati četiri dela, i to uslov ulaza (kada i u kom smeru), uslov izlaza (TP, SL, suprotan signal ili vreme), veličinu pozicije i ograničenja poput najviše jedne otvorene pozicije ili maksimalnog spreda. Ulazni parametri poput TP, SL i praga d izdvajaju se kao spoljni parametri radi lakšeg testiranja.',
      'Zapis u obliku automata primorava autora da unapred definiše sve rubne slučajeve, na primer šta se dešava ako novi signal stigne dok je pozicija već otvorena i kako se postupa kada su u istom baru dodirnuti i TP i SL.'
    ],
    formulas: [
      ['Stanja automata', 'S ∈ {RAVNO, KUPOVINA, PRODAJA}'],
      ['Pravilo otvaranja bara', 'BUY ⇔ Open₀ ≥ Open₁ + d·pip,  SELL ⇔ Open₀ ≤ Open₁ − d·pip', 'indeks 0 je tekući bar, 1 prethodni'],
      ['Pravilo doji posle trenda', 'BUY ⇔ doji(bar 1) ∧ silazni(barovi 2, 3, 4) ∧ Open₀ ≥ Open₁ + d·pip'],
      ['Prelaz pri izlazu', 'zatvori ⇔ P/L ≥ TP ∨ P/L ≤ −SL', 'posle izlaza automat se vraća u RAVNO']
    ],
    flow: true,
    note: 'Barovi se numerišu unazad, tako da je 0 tekući (nezavršeni) bar, 1 prethodni završeni bar i tako redom. Pravilo sme da koristi Open₀ čim bar počne, ali ne sme da koristi High₀, Low₀ niti Close₀ tekućeg bara jer su te cene poznate tek po njegovom zatvaranju.',
    exampleIntro: ['Prevedimo verbalni opis strategije sa jednom pozicijom u precizan algoritam korak po korak.'],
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
    context: [
      'Testiranje na istorijskim podacima (backtest) provodi strategiju kroz prošlost kao da se trgovalo u realnom vremenu. Ishod zavisi ne samo od pravila, već i od pretpostavki o izvršenju, odnosno cene ulaza, visine spreda i redosleda događaja unutar bara.'
    ],
    theory: [
      'Istorijske cene preuzimaju se sa jasnim navođenjem instrumenta, vremenskog opsega, vremenske zone i periode bara (M15, H1, H4, D1). Kvalitet podataka, uključujući praznine i greške u kotacijama, neposredno utiče na verodostojnost testa.',
      'Modeli izvršenja kreću se od cena otvaranja, preko kontrolnih tačaka nižeg vremenskog okvira, do tik podataka. Kada su u istom baru dodirnuti i TP i SL, a unutarbarna putanja nije poznata, konzervativna pretpostavka nalaže da je prvi dodirnut SL.',
      'Najteža metodološka greška je curenje budućnosti (look-ahead bias), kada se signal izračunat na zatvaranju bara izvrši po ceni koja je postojala pre zatvaranja. Strategija ima realnu vrednost tek ako ostaje uspešna uz realan spred, konzervativan redosled izlaza i ulaz na otvaranju narednog bara.'
    ],
    formulas: [
      ['Ulaz bez curenja', 'signal na zatvaranju bara t → ulaz na otvaranju bara t + 1'],
      ['BUY ulaz i izlaz', 'ulaz = Open + spred,  izlaz = Bid'],
      ['Konzervativni redosled', 'H ≥ TP ∧ L ≤ SL u istom baru → izlaz na SL'],
      ['Ukupni trošak spreda', 'trošak = broj naloga · spred · vrednost pipa']
    ],
    exampleIntro: ['Uporedimo isto pravilo pod optimističnim i pod realnim pretpostavkama izvršenja.'],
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
