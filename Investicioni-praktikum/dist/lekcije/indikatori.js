/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p8-oscilatori': {
    theory: [
      "U automatskim strategijama često se koriste **presek dva pokretna proseka** za praćenje trenda, Envelope za merenje odstupanja od proseka i stohastički oscilator za položaj zatvaranja unutar skorijeg raspona.",
      "Kod preseka pokretnih proseka **kraći MA brže reaguje** na promenu cene, pa BUY signal nastaje kada kraći prosek pređe iznad dužeg, odnosno kada je na prethodnom baru MA₁ ≤ MA₂, a na tekućem MA₁ > MA₂, dok SELL nastaje simetrično. Uslov mora obuhvatiti oba bara, jer bi samo MA₁ > MA₂ opisivalo stanje režima, a ne trenutak preseka.",
      "**Envelope** postavlja dve trake na fiksnom procentualnom rastojanju p iznad i ispod pokretnog proseka. Za razliku od Bollinger traka, širina ne zavisi od volatilnosti, pa proboj trake u bočnom tržištu može predstavljati kontra-trend signal povratka ka proseku, a u trendu početak snažnog momentuma.",
      "**Stohastički oscilator** ima dve linije. Linija %K pokazuje gde se zatvaranje nalazi unutar raspona poslednjih n barova (0 je minimum, 100 maksimum), dok je %D pokretni prosek linije %K. Prelazak iznad 80 označava zonu prekupljenosti, a ispod 20 zonu preprodatosti, ali u snažnom trendu oscilator može dugo ostati u ekstremnoj zoni, pa sam prag nije dovoljan razlog za suprotan nalog."
    ],
    formulas: [
      ['Presek naviše', 'MA₁(1) ≤ MA₂(1)  ∧  MA₁(0) > MA₂(0)', 'događaj preseka zahteva proveru dva uzastopna bara'],
      ['Envelope trake', 'gornja = MA · (1 + p),  donja = MA · (1 − p)', 'fiksno procentualno odstupanje od proseka'],
      ['Stochastic %K', '%K = 100 · (C − LLₙ) / (HHₙ − LLₙ)', 'LL i HH su najniži minimum i najviši maksimum u n barova'],
      ['Stochastic %D', '%D = SMAₘ(%K)', 'kod usporenog oscilatora %K se prethodno izgladi sa 3']
    ],
    note: 'Dug ostanak ispod 20 znači da su zatvaranja blizu dna skorijeg raspona i u silaznom trendu može trajati više barova. Kada je raspon nula, osnovna formula je nedefinisana, a simulator za takav bar koristi neutralnu vrednost 50.',
    guided: [
      ['Definišite ulazni BUY uslov.', 'BUY nastaje kada je na prethodnom baru MA(20) bio iznad donje Envelope(10) trake, a na tekućem je ispod nje, uz dodatni uslov da je prethodni bar bio izrazito silazni (Open = High).'],
      ['Definišite ulazni SELL uslov.', 'SELL signal nastaje kada stohastički oscilator pređe iznad 80, što označava ulazak u zonu prekupljenosti.'],
      ['Odredite mehanizam izlaza.', 'Pozicija se zatvara dostizanjem unapred zadatog nivoa TP ili SL.'],
      ['Proverite simetriju pravila pre testa.', 'BUY uslov deluje kontra-trend (kupovina tokom pada), dok SELL reaguje na prekupljenost koja u snažnom trendu može potrajati, pa svaki smer treba testirati i odvojeno.']
    ],
    experiment: [
      'Ostavite seriju sa semenom 3 i u prikazu Presek kraćeg i dužeg MA zapišite broj preseka naviše i naniže za MA(5) i MA(20), a zatim povećajte kraći MA na 10 i duži na 40 i uporedite ukupan broj preseka. Potom prebacite indikator na Stohastički oscilator %K / %D (periodi 14 i 3, seme 3) i zapišite broj barova iznad 80, broj barova ispod 20 i ukupan broj signala.'
    ],
    practice: [
      'Oscilatori poput Stochastic-a i RSI-ja **pouzdaniji su u bočnom tržištu**, dok indikatori trenda poput preseka MA bolje rade u izraženom trendu. Uobičajena praksa je upotreba filtera režima, tako da se oscilatorski BUY signal prihvata samo kada cena potvrđuje uzlazni dugoročni trend, na primer iznad MA(200).'
    ]
  }
});
/* Simulacije ove lekcije */
/* P8 · Presek pokretnih proseka, Envelope i stohastički oscilator */
function pgStochastic(rows, kN, dN, slow) {
  const raw = rows.map((_, i) => {
    if (i + 1 < kN) return null;
    const w = rows.slice(i - kN + 1, i + 1), hh = Math.max(...w.map(r => r[1])), ll = Math.min(...w.map(r => r[2]));
    return hh === ll ? 50 : 100 * (rows[i][3] - ll) / (hh - ll);
  });
  const smooth = (xs, n) => xs.map((_, i) => { const w = xs.slice(Math.max(0, i - n + 1), i + 1); return w.length < n || w.some(v => v === null) ? null : pgMean(w); });
  const k = slow > 1 ? smooth(raw, slow) : raw;
  return {k, d: smooth(k, dN)};
}
stepWidgets.oscilatori = {
  render: key => pgShell(key, 'MA presek, Envelope i Stochastic oscilator', 'presek proseka, Envelope i Stochastic', [
    ['select', 'view', 'Indikator', [['cross', 'Presek kraćeg i dužeg MA'], ['env', 'Envelope (MA ± p%)'], ['stoch', 'Stohastički oscilator %K / %D']], 'cross'],
    ['range', 'fast', 'Kraći MA / Envelope period', 3, 30, 1, 5, 'raw'],
    ['range', 'slow', 'Duži MA', 10, 60, 1, 20, 'raw'],
    ['range', 'env', 'Envelope odstupanje p, %', 0.05, 0.6, 0.05, 0.15, 'raw'],
    ['range', 'kN', 'Stochastic %K period', 5, 21, 1, 14, 'raw'],
    ['range', 'dN', 'Stochastic %D period', 2, 5, 1, 3, 'raw'],
    ['range', 'seed', 'Serija (seme)', 1, 30, 1, 3, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Cena i indikator"></canvas><div data-leg></div><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rows = pgForexSeries(200 + s.seed, 160, {vol: 0.0012}), close = rows.map(r => r[3]);
    const panels = [{candles: rows, label: 'Cena', fmt: v => pgFix(v, 4)}];
    let read = [], legend = [], note = '';
    if (s.view === 'cross') {
      const f = pgSMA(close, s.fast), sl = pgSMA(close, Math.max(s.slow, s.fast + 1)), marks = [];
      for (let i = 1; i < rows.length; i++) if (f[i] !== null && sl[i] !== null && f[i - 1] !== null && sl[i - 1] !== null) {
        if (f[i] > sl[i] && f[i - 1] <= sl[i - 1]) marks.push({i, y: rows[i][2], type: 'up'});
        if (f[i] < sl[i] && f[i - 1] >= sl[i - 1]) marks.push({i, y: rows[i][1], type: 'down'});
      }
      panels[0].lines = [{values: f, color: pgPalette.a}, {values: sl, color: pgPalette.b}]; panels[0].markers = marks;
      legend = [['MA(' + s.fast + ')', pgPalette.a], ['MA(' + Math.max(s.slow, s.fast + 1) + ')', pgPalette.b], ['Presek naviše (BUY)', pgPalette.up], ['Presek naniže (SELL)', pgPalette.down]];
      read = [['Preseka naviše', String(marks.filter(m => m.type === 'up').length)], ['Preseka naniže', String(marks.filter(m => m.type === 'down').length)]];
      note = 'Presek naviše beležimo kada je kraći prosek prethodno bio ispod dužeg ili jednak njemu, a sada je iznad. U bočnom kretanju proseci mogu često menjati redosled. Kašnjenje signala zavisi od oba prozora i putanje cene.';
    } else if (s.view === 'env') {
      const ma = pgSMA(close, s.fast), up = ma.map(v => v === null ? null : v * (1 + s.env / 100)), dn = ma.map(v => v === null ? null : v * (1 - s.env / 100)), marks = [];
      rows.forEach((r, i) => { if (up[i] !== null && r[3] > up[i]) marks.push({i, y: r[1], type: 'down'}); if (dn[i] !== null && r[3] < dn[i]) marks.push({i, y: r[2], type: 'up'}); });
      panels[0].lines = [{values: ma, color: pgPalette.a}, {values: up, color: pgPalette.c, dash: [4, 3]}, {values: dn, color: pgPalette.c, dash: [4, 3]}];
      panels[0].bands = [{upper: up, lower: dn, color: 'rgba(100,75,138,.07)'}]; panels[0].markers = marks;
      legend = [['MA(' + s.fast + ')', pgPalette.a], ['Envelope ± ' + pgFix(s.env, 2) + '%', pgPalette.c], ['Zatvaranje ispod donje (kontra-trend BUY)', pgPalette.up], ['Zatvaranje iznad gornje (SELL)', pgPalette.down]];
      read = [['Zatvaranja iznad gornje', String(marks.filter(m => m.type === 'down').length)], ['Zatvaranja ispod donje', String(marks.filter(m => m.type === 'up').length)]];
      note = 'Envelope je pokretni prosek pomeren za fiksni procenat naviše i naniže. Za razliku od Bollinger traka, njegova širina ne zavisi od volatilnosti, pa u mirnom periodu cena retko dodiruje trake, a u burnom gotovo stalno. Proboj trake može se tumačiti kontra-trend, kao najava povratka ka proseku, ili kao početak novog trenda, pa pravilo mora unapred precizirati koje tumačenje testiramo.';
    } else {
      const st = pgStochastic(rows, s.kN, s.dN, 3), marks = [];
      for (let i = 1; i < rows.length; i++) if ([st.k[i], st.d[i], st.k[i - 1], st.d[i - 1]].every(v => v !== null)) {
        if (st.k[i] > st.d[i] && st.k[i - 1] <= st.d[i - 1] && st.k[i] < 20) marks.push({i, y: st.k[i], type: 'up'});
        if (st.k[i] < st.d[i] && st.k[i - 1] >= st.d[i - 1] && st.k[i] > 80) marks.push({i, y: st.k[i], type: 'down'});
      }
      panels.push({min: 0, max: 100, weight: 0.7, label: 'Stochastic', lines: [{values: st.k, color: pgPalette.a}, {values: st.d, color: pgPalette.b, dash: [4, 3]}],
        hlines: [{y: 80, label: '80'}, {y: 20, label: '20'}], zones: [{from: 80, to: 100, color: 'rgba(168,62,45,.07)'}, {from: 0, to: 20, color: 'rgba(47,134,196,.07)'}], markers: marks});
      legend = [['%K (usporeni, 3)', pgPalette.a], ['%D = SMA(' + s.dN + ') od %K', pgPalette.b], ['%K preseca %D naviše ispod 20', pgPalette.up], ['%K preseca %D naniže iznad 80', pgPalette.down]];
      const inOB = st.k.filter(v => v !== null && v > 80).length, inOS = st.k.filter(v => v !== null && v < 20).length;
      read = [['%K poslednji', pgFix(st.k.at(-1), 1)], ['%D poslednji', pgFix(st.d.at(-1), 1)], ['Barova iznad 80', String(inOB)], ['Barova ispod 20', String(inOS)], ['Signala', String(marks.length)]];
      note = '%K = 100 · (C − najniži minimum n barova) / (najviši maksimum − najniži minimum) pokazuje gde se zatvaranje nalazi unutar nedavnog raspona. Dugotrajni boravak iznad 80 karakteriše snažan uzlazni trend, a boravak ispod 20 snažan silazni trend, pa oscilator u trendu može dugo ostati u ekstremnoj zoni. Signal prekupljenosti zato sam po sebi nije poziv na prodaju.';
    }
    pgChart(root.querySelector('[data-c]'), {height: s.view === 'stoch' ? 420 : 320, n: rows.length, panels});
    root.querySelector('[data-leg]').innerHTML = pgLegend(legend);
    root.querySelector('[data-read]').innerHTML = pgReadout(read) + `<p class="ta-feedback">${note}</p>`;
  })
};
Object.assign(dopuna, {
  '2-2/c1': {
    teorija: [
      'Pokretni proseci izglađuju cenu i otkrivaju smer trenda. Prosti pokretni prosek (eng. Simple Moving Average, SMA) svim cenama u prozoru daje istu težinu, pa svaki stari podatak koji izlazi iz prozora može da pomeri prosek jednako kao i novi koji ulazi. Eksponencijalni prosek (eng. Exponential Moving Average, EMA) daje geometrijski opadajuće težine, pa brže reaguje na novu cenu i nema skokova zbog izlaska starih podataka.',
      'Parametar α određuje koliko se EMA oslanja na novu cenu. Za period od 20 dana α iznosi 2/21 ≈ 9.5%, pa nova cena ima udeo od 9.5%, a prethodni EMA od 90.5%. Duži periodi daju glađu, ali sporiju liniju, pa izbor perioda zavisi od toga da li vam je važnije da rano prepoznate promenu ili da izbegnete lažne signale.'
    ],
    formule: [
      ['SMA', 'SMAₜ(n) = (Cₜ + Cₜ₋₁ + … + Cₜ₋ₙ₊₁) / n'],
      ['EMA', 'EMAₜ = α · Cₜ + (1 − α) · EMAₜ₋₁'],
      ['Faktor izglađivanja', 'α = 2 / (n + 1)'],
      ['Težina cene stare k perioda', 'wₖ = α (1 − α)ᵏ']
    ],
    primer: {
      naslov: 'Reakcija na skok cene',
      uvod: 'Cena je dugo bila 100, pa su SMA(10) i EMA(10) oba jednaki 100. Danas cena skoči na 120.',
      koraci: [
        'SMA(10) postaje (9 · 100 + 120)/10 = 102.',
        'EMA(10) ima α = 2/11 ≈ 0.182, pa postaje 0.182 · 120 + 0.818 · 100 ≈ 103.6.',
        'Ako cena ostane na 120, SMA posle 10 dana dostiže 120, dok EMA posle 10 dana iznosi oko 117.3 i tek se asimptotski približava 120.',
        'Ako je skok bio samo jednodnevni, kada ta vrednost izađe iz prozora, SMA se menja u jednom koraku, dok njen uticaj na EMA postepeno slabi.'
      ],
      zakljucak: 'EMA brže reaguje u prvim danima, a SMA posle punog prozora potpuno zaboravlja prošlost, pa izbor zavisi od željenog ponašanja indikatora.'
    },
    citanje: [
      'Težina nove cene pokazuje koliki je udeo današnje cene u novom EMA, a zavisi samo od perioda.',
      'Smanjite period i uočite da težina raste, pa novi EMA prilazi novoj ceni. Za period 2 težina iznosi 67%.',
      'Novi EMA uvek leži između prethodnog EMA i nove cene, a udaljenost od prethodnog EMA jednaka je težini puta razlika cene i prethodnog EMA.'
    ]
  },
  '2-2/c2': {
    teorija: [
      'Indeks relativne snage (eng. Relative Strength Index, RSI) poredi izglađene dobitke i apsolutne gubitke, uz period koji određuje koliko brzo reaguje i izražava ih na skali od 0 do 100. Vrednost blizu 100 znači da su u posmatranom periodu preovladavali dobici, a vrednost blizu 0 da su preovladavali gubici. Uobičajeni pragovi 70 i 30 označavaju preterani rast i preterani pad, ali u jakom trendu RSI može dugo ostati u tim zonama.',
      'Divergencija nastaje kada cena napravi novi vrh, a RSI ne napravi novi vrh, ili obrnuto na dnu. Ona pokazuje da se novi ekstrem cene ostvaruje uz slabiji momentum, pa upozorava na mogući preokret. Divergencija nije signal za ulaz sama po sebi, već informacija koju treba potvrditi ponašanjem cene.'
    ],
    formule: [
      ['Relativna snaga', 'RS = prosečan dobitak(n) / prosečan gubitak(n)'],
      ['RSI', 'RSI = 100 − 100 / (1 + RS)'],
      ['Izglađivanje prosečnog rasta', 'Ḡₜ = (Ḡₜ₋₁ · (n − 1) + Gₜ) / n'],
      ['Negativna divergencija', 'Vrh₂ > Vrh₁ cene i RSI₂ < RSI₁']
    ],
    primer: {
      naslov: 'Računanje RSI',
      uvod: 'U poslednjih 14 dana bilo je 9 rastućih dana sa ukupnim rastom od 18 i 5 opadajućih dana sa ukupnim padom od 6.',
      koraci: [
        'Prosečan dobitak je 18/14 ≈ 1.29, a prosečan gubitak 6/14 ≈ 0.43.',
        'RS iznosi 1.29 / 0.43 = 3.',
        'RSI iznosi 100 − 100/(1 + 3) = 75, pa je indikator u zoni preteranog rasta.',
        'Ako cena za dve nedelje napravi novi maksimum, a RSI na tom maksimumu iznosi 64, imate negativnu divergenciju, jer momentum slabi iako cena još raste.'
      ],
      zakljucak: 'Ista vrednost RSI ima različito značenje u trendu i u konsolidaciji, pa pragove 70 i 30 koristite u kontekstu, a ne mehanički.'
    },
    citanje: [
      'Kalkulator prikazuje kako se odnos RS pretvara u RSI. Pomerajte RS i uočite da je veza nelinearna, jer RS = 1 daje 50, RS = 3 daje 75, a RS = 9 daje 90.',
      'Kako RS raste, RSI se sve sporije približava 100, pa je za pomak sa 80 na 90 potrebna znatno veća promena RS nego za pomak sa 50 na 60.'
    ]
  },
  '2-2/c3': {
    teorija: [
      'MACD meri razliku između kratkog i dugog eksponencijalnog proseka. Kada je kratki prosek iznad dugog, MACD je pozitivan i pokazuje da su skorašnje cene više od dugoročnog proseka, odnosno da postoji rastući momentum. Signalna linija je EMA same MACD linije, a histogram razlika između njih, pa histogram pokazuje da li momentum jača ili slabi.',
      'Zbog toga se MACD može čitati na tri nivoa. Znak MACD linije govori o smeru trenda, presek MACD i signalne linije o promeni momentuma, a veličina i smer histograma o ubrzanju. Pošto se svi delovi zasnivaju na prosecima, MACD kasni za cenom, pa je pouzdaniji u trendu nego u bočnom kretanju, gde daje mnogo lažnih preseka.'
    ],
    formule: [
      ['MACD linija', 'MACD = EMA₁₂(C) − EMA₂₆(C)'],
      ['Signalna linija', 'Signal = EMA₉(MACD)'],
      ['Histogram', 'Hist = MACD − Signal']
    ],
    primer: {
      naslov: 'Tri dana MACD-a',
      koraci: [
        'Prvog dana EMA(12) = 105.0 i EMA(26) = 103.0, pa je MACD = 2.0, a signal 1.6 i histogram 0.4.',
        'Drugog dana MACD = 2.2 i signal 1.7, pa histogram raste na 0.5 i momentum jača.',
        'Trećeg dana MACD = 2.1 i signal 1.78, pa histogram pada na 0.32. Trend je i dalje rastući, ali ubrzanje slabi.',
        'Presek naniže, kada histogram pređe u negativnu zonu, bio bi sledeći signal, ali MACD bi i tada mogao biti pozitivan.'
      ],
      zakljucak: 'Pad histograma je najraniji, ali i najmanje pouzdan znak promene, dok je promena znaka MACD linije najkasniji, ali najstabilniji.'
    },
    citanje: [
      'Na grafikonu pratite odnos MACD i signalne linije, a obe vrednosti u istom danu očitavate kada pređete mišem preko grafikona.',
      'Pronađite preseke i proverite šta je cena radila narednih dana, jer u bočnom kretanju preseci često dolaze jedan za drugim bez nastavka.',
      'Uporedite trenutak preseka sa vrhom ili dnom cene i uočite koliko signal kasni.'
    ]
  },
  '2-2/c4': {
    teorija: [
      'Bollinger trake postavljaju se na rastojanju od k standardnih devijacija iznad i ispod pokretnog proseka. Pošto se standardna devijacija računa na istom prozoru, trake se šire kada volatilnost raste i sužavaju kada opada. Pravilo od oko 95% važi za normalnu raspodelu oko poznate sredine i standardne devijacije. Kod Bollinger traka parametri se procenjuju u pokretnom prozoru koji može uključivati i trenutno zatvaranje. Zato udeo dodira i proboja merimo na datoj seriji, bez očekivanja da mora iznositi 5%.',
      'Sužavanje traka označava period niske volatilnosti, koji često prethodi snažnijem pomeranju cene, ali ne govori u kom smeru. Dodir gornje trake u trendu ne znači da je cena previsoka, već da je trend snažan, dok u bočnom kretanju dodir trake češće prethodi povratku ka proseku. Tumačenje zato zavisi od režima tržišta.'
    ],
    formule: [
      ['Srednja traka', 'SMAₜ(20)'],
      ['Gornja i donja traka', 'SMAₜ ± k · σₜ(20)'],
      ['Širina traka', 'BW = (gornja − donja) / SMA'],
      ['Položaj u trakama', '%B = (C − donja) / (gornja − donja)']
    ],
    primer: {
      naslov: '%B i širina traka',
      uvod: 'SMA(20) iznosi 50, standardna devijacija 1.5, a cena zatvaranja 52.4.',
      koraci: [
        'Za k = 2 gornja traka je 53, a donja 47.',
        'Širina traka je 6/50 = 12%.',
        '%B je (52.4 − 47)/6 = 0.9, pa je cena blizu gornje trake.',
        'Ako se standardna devijacija za mesec dana smanji na 0.6, širina traka pada na 4.8%, što je signal sabijanja koji često prethodi većem pomeranju.'
      ],
      zakljucak: '%B i širina traka pretvaraju vizuelni utisak u brojeve koji se mogu koristiti u pravilima strategije.'
    },
    citanje: [
      'Na grafikonu su cena i trake, a gornju, srednju i donju traku u istom danu očitavate kada pređete mišem preko grafikona.',
      'Potražite delove gde se trake sužavaju i pratite šta se dešava neposredno posle toga.',
      'Prebrojte zatvaranja izvan traka i navedite koliko ste sveća posmatrali, uz period i vrednost k. Zatim uporedite isti pokazatelj u trendu i bočnom kretanju.'
    ]
  },
  '2-2/c5': {
    teorija: [
      'ATR (prosečni pravi raspon) meri uobičajenu veličinu dnevnog kretanja cene, uključujući i jazove između dana. Pravi raspon je najveća od tri veličine, odnosno dnevnog raspona, rastojanja od prethodnog zatvaranja do današnjeg maksimuma i rastojanja od prethodnog zatvaranja do današnjeg minimuma. Tako se jaz posle vesti uračunava u volatilnost, iako se ne vidi unutar same sveće.',
      'ATR se ne koristi za predviđanje smera, već za prilagođavanje rizika. Zaštitni nalog postavljen na 2 · ATR od ulaza automatski je širi u burnim, a uži u mirnim periodima, pa je udaljenost stopa uporediva u jedinicama ATR-a. Učestalost aktiviranja i dalje zavisi od raspodele kretanja, jaza i tržišnog režima. Isto važi za veličinu pozicije, koja se može računati tako da gubitak do zaštitnog naloga bude fiksan procenat kapitala.'
    ],
    formule: [
      ['Pravi raspon', 'TR = max(H − L, |H − Cₜ₋₁|, |L − Cₜ₋₁|)'],
      ['ATR', 'ATRₜ = (ATRₜ₋₁ · (n − 1) + TRₜ) / n'],
      ['Zaštitni nalog', 'SL = ulaz − m · ATR'],
      ['Veličina pozicije', 'količina = (kapital · rizik %) / (m · ATR)']
    ],
    primer: {
      naslov: 'Pozicija prema ATR-u',
      uvod: 'Kapital iznosi 1 000 000 dinara, rizik po poziciji 1%, ATR(14) akcije 25 dinara, a ulaz po 1 200.',
      koraci: [
        'Zaštitni nalog na 2 · ATR je 1 200 − 50 = 1 150 dinara.',
        'Dozvoljeni gubitak je 1% · 1 000 000 = 10 000 dinara.',
        'Količina je 10 000 / 50 = 200 akcija, odnosno pozicija vredi 240 000 dinara.',
        'Ako se ATR udvostruči na 50, ista pravila daju zaštitni nalog na 1 100 i samo 100 akcija.'
      ],
      zakljucak: 'Kada se volatilnost poveća, pozicija se automatski smanjuje, pa rizik u dinarima ostaje isti.'
    },
    citanje: [
      'Dnevni raspon pokazuje samo H − L, a True Range uključuje i jaz od prethodnog zatvaranja.',
      'Pri početnim vrednostima prethodno zatvaranje od 100 leži ispod današnjeg minimuma od 107, pa True Range iznosi 10, a ne 3, jer obuhvata i jaz od 7. Spuštajte prethodno zatvaranje i pratite kako True Range raste zajedno sa jazom.',
      'Podignite prethodno zatvaranje u današnji raspon, između 107 i maksimuma, i uočite da su dve veličine tada jednake, pa razlika postoji samo kod jazova.'
    ]
  },
  '2-5/c2': {
    teorija: [
      'Tokom promene smera trenda indikatori iz različitih grupa reaguju u različitom trenutku. Oscilatori kao što su RSI i Stochastic po pravilu reaguju najranije, jer mere momentum, pa često pokazuju divergenciju pre nego što se cena okrene. Indikatori zasnovani na prosecima, kao što su MACD i preseci proseka, reaguju kasnije, ali uz manje lažnih signala.',
      'Zbog toga se u praksi indikatori ne koriste pojedinačno, već kao niz upozorenja i potvrda. Rani indikator upozorava da trend slabi, cena potvrđuje promenu probojem nivoa, a spori indikator potvrđuje novi trend. Važno je izbeći da više indikatora iste vrste, na primer RSI i Stochastic, smatrate nezavisnim potvrdama, jer mere gotovo istu stvar.'
    ],
    formule: [
      ['Uobičajen redosled reakcije', 'oscilator → cena → MACD → presek proseka'],
      ['Korelacija indikatora', 'Corr(RSI(14), %K(14)) ≈ 0.85', 'na dnevnim podacima SPY od 2016. do novembra 2024, pa to nisu nezavisne potvrde']
    ],
    primer: {
      naslov: 'Hronologija promene smera',
      koraci: [
        'Cena pravi novi vrh, ali RSI ostaje niži nego na prethodnom vrhu, što je divergencija i prvo upozorenje.',
        'Nekoliko dana kasnije cena probija poslednje dno, pa je preokret potvrđen na nivou cene.',
        'MACD prelazi ispod signalne linije dva dana posle proboja, a histogram postaje negativan.',
        'SMA(20) prelazi ispod SMA(50) tek posle desetak dana, kada je veći deo pada već završen.'
      ],
      zakljucak: 'Rani signali su manje pouzdani, a kasni skuplji, pa strategija treba unapred da odredi koji signal služi za upozorenje, a koji za odluku.'
    },
    citanje: [
      'Na slikama uporedite trenutak u kome se svaki indikator okreće sa trenutkom preokreta cene.',
      'Obratite pažnju na indikatore koji se okreću istovremeno, jer to obično znači da mere istu informaciju.'
    ]
  },
  'p8-oscilatori': {
    primer: {
      naslov: 'Računanje Stochastic-a',
      uvod: 'U poslednjih 14 dana maksimum je 1.1050, minimum 1.0900, a današnje zatvaranje 1.1020.',
      koraci: [
        'Raspon je 1.1050 − 1.0900 = 0.0150, odnosno 150 pipsa.',
        'Zatvaranje je 120 pipsa iznad minimuma.',
        '%K = 120/150 · 100 = 80, pa se zatvaranje nalazi na 80% raspona, blizu njegovog maksimuma.',
        'Ako je %D, odnosno prosek poslednje tri vrednosti %K, jednak 85, a %K pada ispod njega, to je signal slabljenja momentuma.'
      ],
      zakljucak: 'Stochastic ne govori da je cena previsoka, već samo gde je zatvaranje u odnosu na nedavni raspon, pa je informativniji kada se poklapa sa nivoima podrške ili otpora.'
    },
    citanje: [
      'Na grafikonu cene strelice naviše označavaju signale za kupovinu, a strelice naniže signale za prodaju, dok brojači ispod prikazuju ukupan broj signala.',
      'Kod preseka proseka povećajte periode MA i uočite da broj preseka opada, ali signali dolaze kasnije.',
      'Kod Stochastic-a pratite koliko barova ostaje iznad 80 ili ispod 20 i koliko preseka linija %K i %D nastaje unutar tih zona.'
    ]
  }
});
Object.assign(academicNotes, {
 '2-2/c1':[
  ['Zašto se proseci razilaze','SMA daje jednaku težinu svim podacima u prozoru, dok EMA zadržava opadajući uticaj starijih posmatranja i brže reaguje na skorije cene. Zato proseke poredite pri istim periodima i obezbedite dovoljno prethodne istorije za takozvano zagrevanje, kako početne vrednosti ne bi iskrivile rezultat.'],
  ['Trend i raspon','Na delu serije sa izraženim trendom i na delu u rasponu prebrojte preseke i izmerite koliko se cena pomerila pre nego što je presek potvrđen. Zatim proverite da li brža reakcija EMA opravdava dodatne naloge kada se uračunaju troškovi trgovanja.']
 ],
 '2-2/c2':[
  ['Kako nastaje RS','Pozitivne promene cene čine niz rasta, a apsolutne vrednosti negativnih promena niz pada. Izglađivanje koje RSI koristi je EMA sa α = 1/n, pa ako je prosečan pad jednak nuli, a prosečan rast pozitivan, RSI iznosi 100. Na potpuno ravnoj seriji oba proseka mogu biti nula, pa dogovorno koristimo RSI od 50.'],
  ['Signal, potvrda i izlaz','Uporedite RSI(2) i RSI(14) na istom nizu i uočite koliko kraći period češće dostiže ekstremne vrednosti. Kada analizirate divergenciju, dokumentujte koje vrhove upoređujete i kada su oni postali poznati. Ako strategiju gradite na pragu za ulaz, odredite i posebno pravilo za izlaz, na primer zatvaranje iznad kratkog pokretnog proseka.']
 ],
 '2-2/c3':[
  ['Dva različita preseka','MACD prelazi nulu kada se dva EMA izjednače, a histogram prelazi nulu kada se izjednače MACD i signalna linija. Histogram, prema tome, može rasti i dok je brzi EMA još ispod sporog, što znači da pad gubi momentum. Uporedite broj naloga i neto učinak strategije zasnovane na MACD-u i strategije preseka SMA u istom scenariju.']
 ],
 '2-2/c4':[
  ['Trake kao standardizovano odstupanje','Kada je standardna devijacija pozitivna, zatvaranje ispod donje trake ekvivalentno je uslovu z = (C − SMA)/s < −k, pa se Bollinger trake mogu tumačiti kao standardizovano odstupanje od proseka. Unapred zapišite i kako se pravilo ponaša kada je s = 0, i imajte na umu da isto odstupanje u rasponu i u ubrzanom padu nosi sasvim različit kontekst.'],
  ['ATR uključuje jaz','Ako je jučerašnje zatvaranje bilo 100, a današnji minimum i maksimum 104 i 109, dnevni raspon iznosi 5, dok je true range 9, jer obuhvata i jaz na otvaranju. ATR izglađuje takve raspone i omogućava da planiranu udaljenost do stopa uporedite sa uobičajenim kretanjem cene, dok se smer kretanja procenjuje zasebno.']
 ]
});
Object.assign(appliedNotes, {
 '2-2/c1':[
  ['Brži prosek menja i signal i trošak',[
   'Uz prethodni EMA od 100 i novu cenu od 110, EMA(9) koristi težinu 0.2 i raste na 102, dok EMA(49) koristi težinu 0.04 i raste samo na 100.40. Kraći prozor zato na preokretu često reaguje ranije, ali ista ta osobina u bočnom rasponu proizvodi više kratkih preseka koji se brzo poništavaju. Promenu proseka, sam presek i izvršenje naloga posmatrajte kao tri različita trenutka.'
  ]]
 ],
 '2-2/c2':[
  ['Osmislite dva različita pravila iz istog RSI',[
   'Prvo pravilo testira da li se prinosi u narednih pet sesija posle pada RSI-ja ispod 30 razlikuju od prinosa u uporedivim danima. Drugo pravilo kupuje na sledećem otvaranju ako je RSI(2) ispod 10, a zatvaranje iznad SMA(200), i izlazi prema kratkom proseku. Prvo pravilo, dakle, meri uslovni ishod, a drugo generiše tok stvarnih pozicija, i tabela rezultata pomaže vam da ove dve računice jasno razlikujete.'
  ]]
 ],
 '2-2/c3':[
  ['Pročitajte oba preseka na istom primeru',[
   'Neka MACD raste sa −1.2 na −0.6, a signalna linija sa −1.0 na −0.8, tako da histogram prelazi sa −0.2 na +0.2. Kratki EMA je i dalje ispod dugog, ali se razlika između njih oporavlja brže od signalne linije, što ukazuje na slabljenje pada. U laboratoriji pronađite takvu situaciju i proverite da li je cena do tog dana probila poslednji lokalni otpor.'
  ]]
 ],
 '2-2/c4':[
  ['Ista cena, različite trake i isti smer bez ATR',[
   'Za sredinu od 100, standardnu devijaciju 2 i k = 2 donja traka se nalazi na 96, a ako devijacija poraste na 3 uz istu sredinu, donja traka pada na 94. Zatvaranje na 95 se u prvom slučaju nalazi van traka, a u drugom unutar njih, iako se cena nije promenila. Za razliku od traka, ATR raste i posle velikog skoka i posle velikog pada, pa je koristan za procenu veličine pomaka, dok se smer proverava strukturom i zatvaranjem.',
   'Indikator uvek treba povezati sa konkretnim pravilom. Strategija povratka ka proseku može zahtevati zatvaranje ispod donje trake i izlaz tek iznad srednje, dok strategija proboja koristi sasvim drugi mehanizam, u kome suženje traka prati izlazak iz zone u smeru promene. Ove strategije testirajte odvojeno, kako biste znali koja je hipoteza zaista dala rezultat.'
  ]]
 ]
});

/* Račun od nule na malim brojevima, dodat ispred postojeće teorije svakog odeljka. */
(function () {
  const pre = (k, niz) => { if (dopuna[k]) dopuna[k].teorija = niz.concat(dopuna[k].teorija || []); };
  pre('2-2/c1', [
    'Cena svakog dana skače nagore i nadole, pa je smer teško videti. Pokretni prosek izglađuje te skokove tako što svakog dana računa prosek poslednjih n zatvaranja, a prozor od n dana se svakog dana pomera za jedno mesto.',
    'Primer sa SMA(3). Zatvaranja su 10, 11, 12, 15, 14, 13. Trećeg dana SMA je (10 + 11 + 12)/3 = 11, četvrtog (11 + 12 + 15)/3 = 12.67, petog (12 + 15 + 14)/3 = 13.67, a šestog (15 + 14 + 13)/3 = 14. Prva dva dana nemaju vrednost, jer nema dovoljno podataka. Šestog dana cena pada sa 14 na 13, a prosek ipak raste sa 13.67 na 14, jer iz prozora izlazi 12, a ulazi 13. Prosek se menja za razliku između cene koja ulazi i cene koja izlazi, podeljenu sa n.',
    'Zbog toga prosek kasni. Kod rastućeg trenda u pravoj liniji SMA(n) pokazuje vrednost staru (n − 1)/2 dana. Za SMA(20) to je 9.5 dana, a za SMA(200) skoro 100 dana. Duži prosek je glatkiji, ali stariji.',
    'EMA ne izbacuje stare cene odjednom, već im svakog dana smanjuje težinu. Računa se u jednom koraku, EMA danas = α · cena + (1 − α) · EMA juče. Za n = 3 imamo α = 50%, za n = 9 α = 20%, za n = 20 α = 9.5%, a za n = 49 α = 4%. Ako je EMA(3) juče bio 11, a cena je danas 15, novi EMA je 0.5 · 15 + 0.5 · 11 = 13. EMA mora odnekud da krene, najčešće od SMA prvih n dana, pa istoriju pre početka grafikona koristite kao zagrevanje.'
  ]);
  pre('2-2/c2', [
    'RSI odgovara na jedno pitanje, da li su u poslednjih n dana jači bili dani rasta ili dani pada. Postupak ima pet koraka. Prvo izračunate promenu zatvaranja za svaki dan. Drugo, promene razdvojite na dobitke i gubitke, a gubitak zapisujete kao pozitivan broj. Treće, izračunate prosečan dobitak i prosečan gubitak. Četvrto, RS je prosečan dobitak podeljen prosečnim gubitkom. Peto, RSI = 100 − 100/(1 + RS).',
    'Primer sa sedam dana. Promene su +1, +2, −1, +3, −2, +1, +1. Zbir dobitaka je 8, a zbir gubitaka 3. Isti broj dana u imeniocu se skrati, pa je RS = 8/3 = 2.67, a RSI = 100 − 100/3.67 = 72.7. Kad bi svi dani bili rast, gubitak bi bio 0 i RSI bi bio 100. Kad bi svi bili pad, RSI bi bio 0. Kad su dobici i gubici jednaki, RS = 1 i RSI = 50.',
    'Uobičajeni period je 14, a izglađivanje je takvo da je prosek novog dana (n − 1)/n starog proseka plus 1/n nove vrednosti. To je EMA sa α = 1/n. Kraći period, na primer RSI(2), reaguje na svaki skok i skoro uvek se nalazi blizu 0 ili 100, pa se koristi za kratkoročne povratke ka sredini, a RSI(14) se pomera sporije.'
  ]);
  pre('2-2/c3', [
    'MACD je razlika dva eksponencijalna proseka, brzog (12 dana) i sporog (26 dana). Zamislite dva čoveka koji hodaju iza cene, jedan brzo, a drugi sporo. Dok cena raste, brzi je bliži ceni, pa je ispred sporog i razlika je pozitivna. Kad rast uspori, brzi se vraća ka sporom i razlika se smanjuje iako cena još raste. Zato MACD pokazuje momentum, a ne cenu.',
    'Ako je EMA(12) = 105, a EMA(26) = 103, MACD je 2, dok je signalna linija EMA(9) samog MACD-a, a histogram razlika između njih. Histogram se okreće prvi, presek MACD i signala posle njega, a promena znaka MACD linije poslednja, pa je svaka naredna faza pouzdanija, ali i kasnija.'
  ]);
  pre('2-2/c4', [
    'Bollinger trake dodaju pokretnom proseku meru toga koliko cena obično odstupa od njega, a to je standardna devijacija. Primer sa tri cene 48, 50 i 52. Prosek je 50, odstupanja su −2, 0 i 2, kvadrati 4, 0 i 4, zbir 8, podeljen sa 3 daje 2.67, a koren je 1.63. Trake sa k = 2 su 50 ± 2 · 1.63, odnosno 46.73 i 53.27. Cena 52 daje %B = (52 − 46.73)/(53.27 − 46.73) = 0.81, što znači da je cena na 81% raspona između donje i gornje trake.',
    'Podrazumevane vrednosti su period 20 i k = 2, a Bolindžer je za duže proseke predlagao nešto veće k (2.1 za 50), a za kraće manje (1.9 za 10). U većini izvora se devijacija računa deljenjem sa n, a ne sa n − 1, što pri n = 20 menja trake za oko 2.6%.'
  ]);
  if (dopuna['2-2/c4']) dopuna['2-2/c4'].teorija.splice(2, 0, 'Isti račun može da se zapiše kao z-skor, z = (C − SMA) / σ. Donja traka odgovara vrednosti z = −2, a gornja z = +2. Ako bi dnevna odstupanja bila normalna, ispod donje trake nalazilo bi se oko 2.3% dana (z < −2 ima verovatnoću 0.0228), ali na stvarnim podacima taj udeo je veći zbog debelih repova.');
  pre('2-2/c5', [
    'Običan dnevni raspon H − L ne vidi jaz između zatvaranja i sledećeg otvaranja. Pravi raspon uzima najveću od tri vrednosti, H − L, |H − juče zatvaranje| i |L − juče zatvaranje|. Ako je juče zatvaranje bilo 100, a danas cena otvori na 108 i kreće se do 111, običan raspon je 3, a pravi 11.',
    'ATR je izglađeni prosek pravih raspona. Prvi ATR(n) je običan prosek prvih n vrednosti, na primer za pravi raspon 4, 6 i 5 ATR(3) je 5. Posle toga se koristi isto izglađivanje kao kod RSI, ATR danas = (ATR juče · (n − 1) + pravi raspon danas)/n. ATR je u jedinicama cene, pa se za poređenje različitih instrumenata deli cenom.'
  ]);
  pre('2-5/c2', [
    'Pre nego što dodate novi indikator, postavite tri pitanja. Na koje pitanje odgovara, trend, momentum, volatilnost ili obim. Da li je to pitanje već pokriveno indikatorom koji koristite. Da li ste proverili osetljivost na period, na primer da rezultat ne propadne kada se 14 promeni na 13 ili 15. Pet indikatora iz iste porodice daju jedan odgovor pet puta.'
  ]);
  if (koraci['p8-oscilatori']) koraci['p8-oscilatori'].theory = [
    '**Presek je događaj, a ne stanje**. Stanje glasi MA1 > MA2 i traje mnogo dana. Događaj glasi da je juče važilo MA1 ≤ MA2, a danas MA1 > MA2, i javlja se jednom. Primer sa SMA(2) i SMA(3). Ako je juče SMA(2) bio 12.0 a SMA(3) 12.3, a danas je 12.6 prema 12.4, presek naviše je upravo nastao.',
    'Stochastic %K pokazuje gde je zatvaranje **unutar raspona poslednjih n dana**, %K = 100 · (C − najniže)/(najviše − najniže). Primer sa najvišim 1.1050, najnižim 1.0900 i zatvaranjem 1.1020 daje 100 · 0.0120/0.0150 = 80. Vrednost 80 znači da je zatvaranje blizu vrha raspona, a ne da je cena skupa. %D je običan prosek tri poslednje vrednosti %K. Standardni period je 14.'
  ].concat(koraci['p8-oscilatori'].theory || []);
})();

/* Raspored po pojmovima */
Object.assign(raspored, {
  '2-2/c1': [
    ['Čemu služi pokretni prosek', 'p6'],
    ['Prosti pokretni prosek (SMA)', 'p2', 'f0', 'p3'],
    ['Kašnjenje proseka', 'p4'],
    ['Eksponencijalni prosek (EMA)', 'p5', 'f1 f2 f3', 'p7', '-p0 n0'],
    ['Izbor perioda', 'p1'],
    ['Šta brži prosek menja', 'n2', 'n1']
  ],
  '2-2/c2': [
    ['Šta meri RSI', 'p5'],
    ['Računanje RSI', 'p2', 'f0 f1', 'p3'],
    ['Izglađivanje i period', 'p4', 'f2', 'p0', 'n0'],
    ['Divergencija', 'p1', 'f3', '-p6'],
    ['Signal, potvrda i izlaz', 'n1', '-n2'],
    ['', 'o0']
  ],
  '2-2/c3': [
    ['Šta meri MACD', 'p4', 'p2'],
    ['MACD linija, signal i histogram', 'f0 f1 f2', 'p3', '-p0'],
    ['Tri nivoa čitanja', 'p5', 'p1'],
    ['Dva različita preseka', 'n0', 'n1']
  ],
  '2-2/c4': [
    ['Trake oko proseka', 'p6', 'f0 f1'],
    ['Primer računanja', 'p3', 'f2 f3', '-p0'],
    ['Period i širina', 'p4'],
    ['Trake kao z-skor', 'p5', 'n0'],
    ['Sužavanje i širenje', 'p7', '-p1 p2 n1 n2'],
    ['', 'o0']
  ],
  '2-2/c5': [
    ['Šta meri ATR', 'p4'],
    ['Pravi raspon', 'p2', 'f0'],
    ['Prosečni pravi raspon', 'p3', 'f1', '-p0'],
    ['ATR u upravljanju rizikom', 'p5', 'f2 f3', 'p1']
  ],
  '2-5/c2': [
    ['Koje pitanje indikator postavlja', 'p5'],
    ['Redosled reakcije', 'p6', 'f0'],
    ['Pokretni proseci i MACD', 'p0 p1'],
    ['RSI i Bollinger trake', 'p2 p3'],
    ['Raspon i obim', 'p4'],
    ['Niz upozorenja i potvrda', 'p7', 'f1']
  ],
  'p8-oscilatori': [
    ['Tri alata u automatskim strategijama', 'p2'],
    ['Presek pokretnih proseka', 'p3', 'f0', 'p0'],
    ['Envelope', 'p4', 'f1'],
    ['Stohastički oscilator', 'p5', 'f2 f3', 'p1', 'o0'],
    ['Režim tržišta', 'p6']
  ]
});
