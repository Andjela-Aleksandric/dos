/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p11-merila': {
    context: ['Dve strategije mogu završiti sa istim profitom, a da do njega stignu potpuno različitim putem, jedna mirno, a druga kroz pad od 40%. Merenje performansi zato odgovara na pitanje koliko je strategija zaradila po jedinici preuzetog rizika i koliko je dobijeni rezultat statistički pouzdan.'],
    theory: [
      'Neto profit jednak je razlici ukupnih prihoda i ukupnih rashoda, odnosno bruto dobiti i bruto gubitka. Profitni faktor je odnos zbira pozitivnih ishoda i apsolutnog zbira negativnih ishoda. Ako je u svaki ishod uračunat trošak, PF > 1 znači da je rezultat u tom periodu bio pozitivan. PF = 1,5 znači da je zbir dobitaka 1,5 puta veći od zbira gubitaka. Uspešnost (win rate) je udeo dobitnih naloga, ali sama po sebi ne govori ništa bez odnosa prosečnog dobitka i prosečnog gubitka.',
      'Drawdown predstavlja pad stanja računa od prethodnog vrha do kasnijeg dna, dok je maksimalni drawdown najveći takav pad u posmatranom periodu, izražen apsolutno (USD) ili procentualno u odnosu na vrh. Relativni drawdown u procentima ključan je za psihološku i finansijsku izdržljivost strategije, jer pad od 50% zahteva naknadni rast od čak 100% za potpuni oporavak.',
      'Dodatna merila su očekivanje po nalogu E = p·W − (1 − p)·L, faktor oporavka kao odnos neto profita i maksimalnog drawdown-a, najduži niz gubitaka, broj naloga kao mera pouzdanosti i Šarpov koeficijent, odnosno odnos prosečnog viška prinosa nad izabranom bezrizičnom stopom i standardne devijacije tog viška. U Python vežbi koristimo bezrizičnu stopu nula i faktor √252, što je uobičajena aproksimacija za dnevne prinose bez znatne autokorelacije. Uz zbirna merila navedite broj završenih trgovina. PF od 4 na pet trgovina vrlo je osetljiv na ishod samo jedne od njih.'
    ],
    formulas: [
      ['Profitni faktor', 'PF = Σ dobitaka / |Σ gubitaka|'],
      ['Očekivanje po nalogu', 'E = p · W̄ − (1 − p) · L̄', 'profitabilno ako p > L̄ / (W̄ + L̄)'],
      ['Drawdown u trenutku t', 'DDₜ = (maxₛ≤ₜ Kₛ − Kₜ) / maxₛ≤ₜ Kₛ'],
      ['Maks. drawdown', 'MDD = maxₜ DDₜ']
    ],
    note: 'Drawdown nije prosta razlika između najvećeg i najmanjeg stanja na računu, jer precizna definicija uzima u obzir hronološki redosled i meri najveći pad od nekog vrha do kasnijeg dna. Ako je najmanje stanje nastupilo pre najvećeg, njihova razlika predstavlja rast, a ne pad.',
    exampleIntro: ['Stanja računa: 100, 120, 90, 130, 110, 140 (hiljada USD).'],
    guided: [
      'Prethodni vrhovi: 100, 120, 120, 130, 130, 140.',
      'Padovi od vrha redom iznose 0, 0, 30 (25%), 0, 20 (15,4%) i 0.',
      'Maks. drawdown = 30.000 USD, odnosno 25%. Naivno „max − min” = 140 − 90 = 50 - pogrešno, jer je 140 nastupilo posle 90.',
      'Neto profit 40, faktor oporavka 40/30 = 1,33.'
    ],
    experiment: ['Menjajte uspešnost i odnos prosečnog dobitka i gubitka, a zatim promenite seme, odnosno redosled naloga, i uporedite drawdown pri istom profitu.'],
    practice: ['U izveštaju strategije uvek prikazujemo broj naloga, neto profit, PF, maksimalni drawdown u USD i procentima, krivu kapitala i podvodni grafikon. Pri izboru parametara, o kome govori lekcija o optimizaciji, često se traži kompromis u kome se bira najveći profit uz drawdown ispod unapred zadate granice.'],
    pitfalls: ['Win rate kao jedino merilo.', 'Drawdown kao max − min bez redosleda.', 'PF na malom broju naloga.', 'Poređenje strategija sa različitim periodima ili veličinom pozicije.'],
    task: 'Podesite uspešnost na 35% i pronađite najmanji odnos prosečnog dobitka i prosečnog gubitka (W̄/L̄) pri kome je očekivanje pozitivno, a zatim rezultat proverite formulom. Potom za isti skup parametara zapišite najmanji i najveći drawdown kroz pet različitih semena i uočite koliko redosled naloga utiče na rizik.'
  }
});
/* Simulacije ove lekcije */
/* P11 · Merenje performansi strategije */
stepWidgets.performanse = {
  render: key => pgShell(key, 'Profit, profitni faktor i drawdown', 'merenje performansi', [
    ['range', 'n', 'Broj naloga', 10, 300, 5, 80, 'raw'],
    ['range', 'win', 'Udeo dobitnih naloga', 0.2, 0.8, 0.01, 0.45, 'pct'],
    ['range', 'avgW', 'Prosečan dobitak, USD', 100, 3000, 50, 1500, 'raw'],
    ['range', 'avgL', 'Prosečan gubitak, USD', 100, 3000, 50, 1000, 'raw'],
    ['range', 'seed', 'Redosled naloga (seme)', 1, 50, 1, 9, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Kriva kapitala i podvodni grafikon"></canvas>
     ${pgLegend([['Stanje računa', pgPalette.a], ['Prethodni vrh', '#9fb0bd'], ['Pad od vrha (drawdown, %)', pgPalette.down]])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const amounts = pgRng(31), order = pgRng(s.seed * 13 + 1), cap = 100000;
    const winners = Math.round(s.n * s.win);
    const pl = Array.from({length:s.n}, (_, i) => (i < winners ? s.avgW : -s.avgL) * (0.4 + 1.2 * amounts()));
    for (let i = pl.length - 1; i > 0; i--) {
      const j = Math.floor(order() * (i + 1));
      [pl[i], pl[j]] = [pl[j], pl[i]];
    }
    let eq = cap, peak = cap, mdd = 0, mddPct = 0, streak = 0, maxStreak = 0;
    const equity = [cap], peaks = [cap], dd = [0];
    pl.forEach(x => {
      eq += x; peak = Math.max(peak, eq); mdd = Math.max(mdd, peak - eq); mddPct = Math.max(mddPct, (peak - eq) / peak);
      streak = x < 0 ? streak + 1 : 0; maxStreak = Math.max(maxStreak, streak);
      equity.push(eq); peaks.push(peak); dd.push(-(peak - eq) / peak * 100);
    });
    const gp = pgSum(pl.filter(x => x > 0)), gl = -pgSum(pl.filter(x => x < 0)), net = gp - gl;
    const naive = Math.max(...equity) - Math.min(...equity);
    const expect = s.win * s.avgW - (1 - s.win) * s.avgL;
    const std = pgStd(pl);
    const tStatistic = std > 0 ? pgMean(pl) / std * Math.sqrt(s.n) : NaN;
    pgChart(root.querySelector('[data-c]'), {height: 380, n: equity.length, xLabel: 'Redni broj naloga', panels: [
      {label: 'Stanje računa, USD', lines: [{values: peaks, color: '#9fb0bd', dash: [3, 3], width: 1}, {values: equity, color: pgPalette.a}], hlines: [{y: cap, label: 'početni kapital'}], fmt: v => pgFix(v / 1000, 0) + 'k'},
      {label: 'Drawdown, %', weight: 0.45, max: 0, bars: {values: dd, color: () => 'rgba(168,62,45,.6)'}, fmt: v => pgFix(v, 0)}
    ]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Neto profit', num(Math.round(net)) + ' USD', net < 0 ? 'neg' : 'pos'], ['Bruto dobit', num(Math.round(gp))], ['Bruto gubitak', num(Math.round(gl))],
      ['Profitni faktor', pgPF(gl ? gp / gl : Infinity), gp > gl ? 'pos' : 'neg'], ['Uspešnost', pgPct(pl.filter(x => x > 0).length / s.n, 1)],
      ['Očekivanje po nalogu (teorijski)', pgFix(expect, 0) + ' USD', expect < 0 ? 'neg' : 'pos'], ['Maks. drawdown', num(Math.round(mdd)) + ' USD'], ['Maks. drawdown %', pgPct(mddPct, 2)],
      ['Max − min stanja (naivno)', num(Math.round(naive)) + ' USD'], ['Faktor oporavka', pgFix(mdd ? net / mdd : NaN, 2)], ['Najduži niz gubitaka', String(maxStreak)], ['t-statistika proseka', pgFix(tStatistic, 2)]
    ]) + `<p class="ta-feedback">Drawdown je najveći pad od <em>prethodnog</em> vrha do kasnijeg dna, pa vrh mora prethoditi dnu. Prosta razlika najvećeg i najmanjeg stanja može da preceni pad kada je minimum nastupio ranije. Isti skup naloga u drugačijem redosledu (promenite seme) daje isti profit i profitni faktor, ali drugačiji drawdown. Strategija sa uspešnošću ispod 50% i dalje može biti profitabilna ako je prosečan dobitak dovoljno veći od prosečnog gubitka, pri čemu prag glasi p · W > (1 − p) · L.</p>`;
  })
};
Object.assign(dopuna, {
  'termin-4': {
    teorija: [
      'Hipoteza o oporavku posle pada pretpostavlja da tržište preterano reaguje na loše vesti, pa posle većeg pada sledi delimični povratak. Da bi se hipoteza mogla testirati, mora se pretvoriti u pravilo sa unapred zadatim pragom, na primer pad veći od 2%, i jasno definisanim ishodom, na primer prinos naredne sesije.',
      'Rezultat se poredi sa prosekom svih sesija, jer pozitivan prosek posle signala ne znači ništa ako je i prosek svih sesija jednako pozitivan. Pri tome treba voditi računa o broju slučajeva, jer veći prag daje izraženiji efekat, ali na manjem uzorku.'
    ],
    formule: [
      ['Signal', 'signalₜ = 1 ako rₜ < −prag'],
      ['Ishod', 'r̄ posle signala = prosek(rₜ₊₁ | signalₜ = 1)'],
      ['Razlika', 'Δ = r̄ posle signala − r̄ sve sesije']
    ],
    primer: {
      naslov: 'Kupovina posle pada na SPY, sveska za termin 3',
      koraci: [
        'Prosečan dnevni prinos SPY iznosi 0,061% za sve dane, 0,089% za dane posle pada i 0,039% za dane posle rasta.',
        'Pravilo „drži SPY samo dan posle pada“ bez troškova ima Šarpov racio 0,717, što je manje od 0,866 koliko ima kupi i drži.',
        'Pravilo je u tržištu 44,3% dana i menja poziciju 1.136 puta. Uz trošak od 0,1% po promeni Šarpov racio pada na −0,224, a godišnji prinos na −3,9%.',
        'Za BTC je odnos obrnut, jer posle pada prosek iznosi 0,154%, a posle rasta 0,495%. Ista hipoteza zato ne važi za svako sredstvo.'
      ],
      zakljucak: 'Uslovni prosek pokazuje da li hipoteza ima osnova, a tek neto rezultat posle troškova pokazuje da li od nje može nastati strategija.'
    },
    citanje: [
      'Tabela prikazuje signal i ishod u odvojenim kolonama, jer se signal zna na zatvaranju, a ishod tek posle naredne sesije. Prosečan ishod posle signala uporedite sa prosekom svih sesija.',
      'Povećajte prag i pratite da se broj signala brzo smanjuje, pa razlika postaje manje pouzdana. Uključite trošak i proverite koliko prosečnog ishoda ostaje posle ulaska i izlaska.',
      'Ako je procenjena prednost mala u odnosu na njenu nesigurnost, uzorak ne pruža dovoljno dokaza da je prinos posle signala veći.'
    ]
  },
  '2-5/c3': {
    teorija: [
      'Strategije se mogu zasnivati na stanju, kada je pozicija otvorena dokle god važi uslov, na primer dok je MACD iznad signalne linije, ili na događaju, kada se ulaz i izlaz definišu zasebno, na primer ulaz kada RSI padne ispod 30, a izlaz kada pređe 50. Strategije zasnovane na stanju prirodno prate trend, dok strategije sa odvojenim ulazom i izlazom češće služe za povratak ka proseku.',
      'Svaka strategija se poredi sa jednostavnom alternativom, najčešće sa kupi i drži pristupom. Strategija ima smisla samo ako postiže bolji prinos uz isti rizik ili isti prinos uz manji rizik, pa se pored ukupnog prinosa prate i najveći pad od vrha i vreme provedeno u poziciji.'
    ],
    formule: [
      ['Prinos strategije', 'r_strat,ₜ = pozicijaₜ₋₁ · rₜ', 'pozicija se određuje na kraju prethodnog dana'],
      ['Kapital', 'Vₜ = Vₜ₋₁ · (1 + r_strat,ₜ)'],
      ['Pad od vrha', 'DDₜ = Vₜ / maxₛ≤ₜ Vₛ − 1'],
      ['Izloženost', 'udeo dana sa otvorenom pozicijom']
    ],
    primer: {
      naslov: 'Strategija protiv kupi i drži',
      koraci: [
        'Kupi i drži u periodu donosi 24% uz najveći pad od 18%.',
        'MACD strategija donosi 15% uz najveći pad od 8% i izloženost od 55%.',
        'Odnos prinosa i najvećeg pada je 1,33 za kupi i drži i 1,88 za strategiju.',
        'Strategija ima manji prinos, ali bolji prinos po jedinici rizika, a ostatak vremena kapital je slobodan za druga ulaganja.'
      ],
      zakljucak: 'Poređenje samo po ukupnom prinosu je nepotpuno, jer zanemaruje rizik i vreme u kome je kapital izložen tržištu.'
    },
    citanje: [
      'Gornji grafikon prikazuje kapital strategije i kupi i drži, a donji razliku između njih, pa odmah vidite u kojim periodima strategija dodaje ili oduzima vrednost.',
      'Pređite mišem preko grafikona i uporedite vrednosti u trenucima najvećeg pada, jer tu se najbolje vidi da li strategija štiti kapital.',
      'Zamrznite parametre pre otkrivanja test perioda i uporedite rezultat na testu sa rezultatom na periodu na kome ste birali parametre.'
    ]
  },
  'termin-11': {
    teorija: [
      'Kada se poredi više strategija na istim podacima, završni kapital nije dovoljan kriterijum, jer dve strategije mogu stići do istog iznosa vrlo različitim putevima. Strategija sa dubokim padom od 40% zahteva oporavak od 67% samo da bi se vratila na prethodni vrh, pa je psihološki i finansijski znatno teža za održavanje.',
      'Dodavanje filtera, na primer trend filtera uz RSI pravilo, obično smanjuje broj naloga i najveći pad, ali može smanjiti i prinos. Troškovi trgovanja najviše pogađaju strategije sa velikim brojem naloga, pa se svaka promena pravila procenjuje uz realne troškove.'
    ],
    formule: [
      ['Potreban oporavak', 'oporavak = 1 / (1 − pad) − 1'],
      ['Neto prinos', 'r_neto = r_bruto − broj naloga · trošak'],
      ['Odnos prinosa i pada', 'Calmar ≈ godišnji prinos / |najveći pad|']
    ],
    primer: {
      naslov: 'Isti cilj, različit put',
      koraci: [
        'Strategija A završava sa +30% uz najveći pad od 10% i 20 naloga.',
        'Strategija B završava sa +30% uz najveći pad od 35% i 140 naloga.',
        'Uz trošak od 0,1% po nalogu, neto prinos A je oko 28%, a B oko 16%.',
        'Pad od 35% zahteva oporavak od 54%, pa je B rizičnija i skuplja, iako je bruto rezultat isti.'
      ]
    },
    citanje: [
      'Krive kapitala prikazuju put svake strategije, a tabela završni rezultat, najveći pad i broj naloga.',
      'Uporedite strategije po odnosu prinosa i najvećeg pada, a ne samo po završnoj vrednosti.',
      'Uključite troškove i pratite koja strategija gubi najviše, jer to je obično ona sa najviše naloga.'
    ]
  },
  'p11-merila': {
    teorija: [
      'Merila performansi opisuju različite aspekte rezultata. Neto profit pokazuje koliko je strategija zaradila, profitni faktor koliko dobitaka dolazi na jedan dinar gubitaka, uspešnost koliki je udeo dobitnih naloga, a maksimalni pad od vrha koliki je najveći privremeni gubitak koji je investitor morao da podnese.',
      'Merila treba čitati zajedno. Visoka uspešnost uz male dobitke i retke velike gubitke može dati negativno očekivanje, dok niska uspešnost uz velike dobitke može biti vrlo profitabilna. Maksimalni pad zavisi od redosleda naloga, pa ista lista rezultata, poređana drugačije, može dati sasvim drugačiji pad, što pokazuje da je i on slučajna veličina.'
    ],
    formule: [
      ['Neto profit', 'NP = bruto dobit − bruto gubitak'],
      ['Maksimalni pad', 'MDD = maxₜ (vrhₜ − Vₜ)'],
      ['Faktor oporavka', 'RF = NP / MDD']
    ],
    primer: {
      naslov: 'Visoka uspešnost, loš rezultat',
      koraci: [
        'Strategija ima uspešnost 80%, prosečan dobitak 50 USD i prosečan gubitak 250 USD.',
        'Očekivanje je 0,8 · 50 − 0,2 · 250 = 40 − 50 = −10 USD po nalogu.',
        'Profitni faktor je (0,8 · 50)/(0,2 · 250) = 0,8, pa je manji od 1.',
        'Da bi očekivanje bilo pozitivno, uspešnost bi morala biti iznad 250/300 ≈ 83,3%.'
      ],
      zakljucak: 'Uspešnost bez odnosa prosečnog dobitka i gubitka ne govori ništa o profitabilnosti.'
    },
    citanje: [
      'Kriva stanja računa prikazuje kapital posle svakog naloga, a donji grafikon pad od prethodnog vrha u procentima.',
      'Maksimalni pad je najdublja tačka donjeg grafikona, a „Max − min stanja (naivno)“ daje gornju granicu apsolutnog pada, ali zanemaruje redosled vrhova i dna.',
      'Promenite samo seme redosleda i uočite da neto profit i profitni faktor ostaju isti, a maksimalni pad i najduži niz gubitaka se menjaju.',
      'Uporedite očekivanje po nalogu sa neto profitom podeljenim brojem naloga. Razlika može poticati od zaokruživanja broja dobitnih naloga i od toga što prosečni ostvareni dobici i gubici u generisanom uzorku odstupaju od zadatih.'
    ]
  }
});
Object.assign(praksaSlucaj, {
  'termin-4': {
    naslov: 'Dobar uslovni prosek, loša strategija',
    situacija: 'U svesci za termin 3 SPY posle dana pada u proseku donosi 0,089%, a posle dana rasta 0,039%, pa student zaključuje da je kupovina posle pada isplativa strategija.',
    vizual: {
      tip: 'stubovi', jedinica: 'Šarpov racio',
      stavke: [
        {oznaka: 'Kupi i drži SPY', vrednost: 0.866, uloga: 'osnova'},
        {oznaka: 'Posle pada · bez troškova', vrednost: 0.717, uloga: 'greska'},
        {oznaka: 'Posle pada · trošak 0,1%', vrednost: -0.224, uloga: 'ispravno'}
      ],
      opis: 'Prednost od oko 0,03 procentna poena dnevno ne pokriva 1.136 promena pozicije.'
    },
    greska: {naslov: 'Zaključak bez troškova', tekst: 'Uslovni prosek ne pokazuje koliko često pravilo ulazi i izlazi. Ovde je to 1.136 promena, pa troškovi pojedu celu razliku.'},
    ispravno: {naslov: 'Neto rezultat uz poređenje sa osnovom', tekst: 'Pravilo se poredi sa kupi i drži posle troškova. Uz trošak od 0,1% godišnji prinos pravila je −3,9% uz najveći pad od 39,2%, a kupi i drži donosi 14,9% godišnje uz najveći pad od 33,7%.'},
    pouka: 'Statistička razlika postaje strategija tek kada preživi troškove i poređenje sa pasivnim ulaganjem.'
  },
  '2-5/c3': {
    naslov: 'Strategija koja „gubi“ od kupi i drži',
    situacija: 'MACD strategija donosi 15%, a kupi i drži 24%, pa student zaključuje da strategija nema smisla.',
    vizual: {
      tip: 'linije', jedinica: 'kapital', xIme: 'Mesec', x: ['0', '', '2', '', '4', '', '6', ''],
      serije: [
        {ime: 'Kupi i drži (pad do 18%)', uloga: 'greska', vrednosti: [100, 108, 115, 103, 95, 104, 116, 124]},
        {ime: 'Strategija (pad do 8%)', uloga: 'ispravno', vrednosti: [100, 104, 108, 106, 104, 107, 111, 115]}
      ],
      opis: 'Strategija ima manji prinos, ali i mnogo manji pad, a polovinu vremena kapital nije izložen tržištu.'
    },
    greska: {naslov: 'Poređenje samo po prinosu', tekst: 'Zanemaruju se najveći pad i izloženost, pa se rizik dve alternative ne uzima u obzir.'},
    ispravno: {naslov: 'Prinos po jedinici rizika', tekst: 'Porede se odnos prinosa i najvećeg pada, izloženost i stabilnost kapitala. Ovde je odnos 1,88 za strategiju i 1,33 za kupi i drži.'},
    pouka: 'Strategija se ocenjuje po tome koliko prinosa donosi za rizik koji preuzima.'
  },
  'termin-11': {
    naslov: 'Isti bruto rezultat, različit neto',
    situacija: 'Dve Python strategije završavaju sa bruto prinosom od 30%, ali strategija B ima 140 naloga, a strategija A samo 20.',
    vizual: {
      tip: 'stubovi', jedinica: '%',
      stavke: [
        {oznaka: 'B · bruto', vrednost: 30, uloga: 'greska'},
        {oznaka: 'B · neto (140 naloga)', vrednost: 16, uloga: 'osnova'},
        {oznaka: 'A · neto (20 naloga)', vrednost: 28, uloga: 'ispravno'}
      ],
      opis: 'Uz trošak od 0,1% po nalogu strategija sa mnogo naloga gubi skoro polovinu rezultata.'
    },
    greska: {naslov: 'Poređenje bez troškova', tekst: 'Strategije se rangiraju po bruto prinosu, pa ona sa mnogo naloga izgleda jednako dobro.'},
    ispravno: {naslov: 'Neto prinos, pad i broj naloga', tekst: 'Poređenje se radi posle troškova, uz najveći pad i broj naloga, jer svaki nalog nosi trošak i rizik izvršenja.'},
    pouka: 'Troškovi su sigurni, a prednost strategije nije, pa ih uvek uračunajte.'
  },
  'p11-merila': {
    naslov: 'Uspešnost od 80% i gubitak',
    situacija: 'Strategija dobija u četiri od pet naloga, pa trgovac smatra da je vrlo dobra, ali stanje računa posle godinu dana pada.',
    vizual: {
      tip: 'linije', jedinica: 'USD', xIme: 'Nalog', x: ['0', '', '', '', '4', '', '', '', '', '9', '', '', '', '13'],
      serije: [{ime: 'Stanje računa', uloga: 'osnova', vrednosti: [1000, 1050, 1100, 1150, 900, 950, 1000, 1050, 1100, 850, 900, 950, 1000, 750]}],
      nivoi: [{y: 1000, tekst: 'početni kapital'}],
      oznake: [{i: 4, serija: 0, tekst: 'jedan gubitak poništava pet dobitaka', uloga: 'greska'}],
      opis: 'Mali česti dobici i retki veliki gubici daju negativno očekivanje.'
    },
    greska: {naslov: 'Uspešnost kao glavno merilo', tekst: 'Visok udeo dobitnih naloga skriva činjenicu da je prosečan gubitak pet puta veći od prosečnog dobitka.'},
    ispravno: {naslov: 'Očekivanje i profitni faktor', tekst: 'Na grafikonu ima deset dobitaka po 50 i tri gubitka po 250. Neto je −250 USD, prosek je oko −19,23 USD po trgovini, a profitni faktor je 500/750 ≈ 0,67.'},
    pouka: 'Profitabilnost zavisi od odnosa uspešnosti i veličine dobitaka i gubitaka, a ne od uspešnosti same.'
  }
});
Object.assign(praksaSlucaj2, {
  'p11-merila': {
    naslov: 'Niska uspešnost i dobar rezultat',
    situacija: 'Strategija praćenja trenda dobija samo 35% naloga, ali su dobici u proseku tri puta veći od gubitaka.',
    vizual: {
      tip: 'linije', jedinica: 'din.', xIme: 'Nalog', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', '', '13', ''],
      serije: [{ime: 'Stanje računa', uloga: 'ispravno', vrednosti: [1000, 950, 900, 1050, 1000, 950, 900, 1050, 1000, 1150, 1100, 1050, 1000, 1150]}],
      opis: 'Niz malih gubitaka i povremeni veliki dobici daju rast računa.'
    },
    greska: {naslov: 'Odustajanje posle niza gubitaka', tekst: 'Posle tri gubitka zaredom trgovac menja strategiju i propušta upravo dobitni nalog koji nadoknađuje sve.'},
    ispravno: {naslov: 'Ocena prema očekivanju', tekst: 'E = 0,35 · 150 − 0,65 · 50 = 20 dinara po nalogu. Niz gubitaka je očekivan deo ove strategije.'},
    tok: [
      {i: 3, naslov: 'Dva gubitka', tekst: 'Posle dva gubitka račun je na 900, a psihološki pritisak raste.'},
      {i: 4, naslov: 'Veliki dobitak', tekst: 'Jedan nalog donosi 150 i vraća račun iznad početka.'},
      {i: 10, naslov: 'Obrazac se ponavlja', tekst: 'Posle novog niza gubitaka jedan dobitak podiže račun na 1.150.'},
      {i: 14, naslov: 'Pravilo', tekst: 'Pre početka izračunajte koliko gubitaka zaredom je očekivano za vašu uspešnost i ne menjajte strategiju pre te granice.'}
    ]
  }
});
Object.assign(praksaTok, {
  'termin-4': [
    {i: 1, naslov: 'Osnova', tekst: 'Kupi i drži SPY ima Šarpov racio 0,866, a poziciju menja samo jednom.'},
    {i: 2, naslov: 'Pravilo bez troškova', tekst: 'Držanje samo posle dana pada daje 0,717, uz 44,3% dana u tržištu.'},
    {i: 3, naslov: 'Pravilo sa troškom', tekst: 'Uz trošak od 0,1% po promeni i 1.136 promena Šarpov racio pada na −0,224.'}
  ],
  '2-5/c3': [
    {i: 3, naslov: 'Rast', tekst: 'Strategija kupi i drži dostiže 115, a aktivna strategija 108.'},
    {i: 5, naslov: 'Pad tržišta', tekst: 'Vrednost kupi i drži pada na 95, dok je aktivna strategija izašla iz tržišta i drži 104.'},
    {i: 8, naslov: 'Kraj', tekst: 'Aktivna strategija završava na 124, a kupi i drži na 115, uz najveći pad od 8% naspram 18%, pa strategija ima bolji odnos prinosa i rizika.'}
  ],
  'termin-11': [
    {i: 1, naslov: 'Bruto rezultat', tekst: 'Strategija B pre troškova ostvaruje 30%.'},
    {i: 2, naslov: 'Neto rezultat B', tekst: 'Sa 140 naloga i troškom od 0,1% po nalogu troškovi iznose 14 procentnih poena, pa ostaje 16%.'},
    {i: 3, naslov: 'Neto rezultat A', tekst: 'Strategija A ima 20 naloga i troškove od 2 procentna poena, pa joj ostaje 28%.'}
  ],
  'p11-merila': [
    {i: 4, naslov: 'Tri dobitka', tekst: 'Posle tri dobitna naloga račun raste na 1.150, a uspešnost je 100%.'},
    {i: 5, naslov: 'Jedan gubitak', tekst: 'Jedan gubitak od 250 poništava pet dobitaka od po 50, uključujući tri prethodna.'},
    {i: 14, naslov: 'Kraj', tekst: 'Uspešnost na kraju iznosi 77%, a račun je pao na 750. Strategiju zato ocenjujte očekivanim ishodom E = p · prosečan dobitak − (1 − p) · prosečan gubitak.'}
  ]
});
Object.assign(praksaPrimeri, {
  '2-5/c3': [
    'Pre nego što strategiju puste u rad sa stvarnim novcem, kvantitativni timovi je testiraju na istorijskim podacima sa realističnim troškovima, a zatim je nekoliko meseci prate na demo računu ili sa malim iznosom. Tek kada se rezultati u stvarnom vremenu slažu sa očekivanjima iz testa, kapital se postepeno povećava.',
    'Poređenje sa strategijom „kupi i drži“ obavezan je deo svakog izveštaja, jer strategija koja zarađuje manje od pasivnog ulaganja uz veći rizik nema ekonomsko opravdanje.'
  ]
});
Object.assign(academicNotes, {
 'termin-4':[
  ['Hipoteza pre strategije','Unapred fiksirajte prag pada i horizont ishoda, a zatim uslovni prosečni prinos posle signala uporedite sa svim uporedivim danima i navedite broj signala. Imajte na umu da dva događaja čiji se petodnevni ishodi preklapaju dele iste podatke, pa daju međusobno zavisne procene.'],
  ['Ishod i nalog','Signal izračunat na zatvaranju dana t izvršava se tek na otvaranju dana t + 1, jer cena zatvaranja nije bila poznata pre zatvaranja. U tabeli zato odvojite signal, stvarnu poziciju i trošak promene pozicije, pa ćete videti kako ista ideja može imati pozitivan uslovni prosek, a ipak dati slab neto rezultat portfolija.']
 ],
 '2-5/c3':[
  ['Pravila na papiru i u kodu','Najpre zapišite pravila ulaza i izlaza, model izvršenja, troškove i referentnu strategiju, a zatim za svaki datum izvezite signal i poziciju. Razlike između pravila poredite isključivo na istom uzorku i uz isti obračun troškova, jer se u suprotnom porede različiti uslovi, a ne različite ideje.']
 ],
 'termin-11':[
  ['Pravila praćenja trenda i povratka ka proseku','Presek SMA i presek MACD sa signalnom linijom spadaju u pravila praćenja trenda, dok RSI sa filtrom i Bollinger trake koriste odstupanje od proseka i zahtevaju poseban uslov izlaska. Kod svakog pravila zapišite šta tačno menja stanje pozicije i u kom trenutku se nalog izvršava.'],
  ['Šta stoji iza rezultata','Pored neto prinosa navedite najveći pad od prethodnog vrha, broj naloga i prosečnu izloženost, a rezultate strategija uporedite za iste datume. Imajte na umu da se u drugom tržišnom režimu redosled strategija može potpuno promeniti, pa metrike dobijene na malom broju trgovina i kratkom uzorku tumačite sa odgovarajućom rezervom.']
 ]
});
Object.assign(appliedNotes, {
 'termin-4':[
  ['Kako devet pravila koristi podatke',[
   'Pravila „cena iznad dugog proseka“ i „ukrštanje dva proseka“ prate trend. Momentum kroz dvanaest meseci bira sredstva prema ranijem rastu, dok rotacija prema Šarpovom koeficijentu poredi raniji prinos po jedinici volatilnosti. Kod rotacije unapred odredite trenutak izbora sredstva i trenutak od kog se novi izbor primenjuje.',
   'Strategija ciljane volatilnosti menja izloženost prema odnosu ciljne i procenjene volatilnosti, uz unapred zadatu gornju granicu izloženosti, dok portfolio jednakih težina služi kao koristan reper. Inverzna volatilnost daje veću težinu mirnijim sredstvima, ali zanemaruje njihovu međusobnu korelaciju, pa ako su volatilnosti 10% i 20%, inverzne vrednosti su u odnosu 2 prema 1 i normalizovane težine iznose oko 66,7% i 33,3%.',
   'Z-skor opisuje odstupanje cene od pokretnog proseka izraženo u standardnim devijacijama, dok pravilo kupovine posle pada zahteva unapred izabran negativan prinos. Oba pravila polaze od hipoteze povratka ka proseku, ali se aktiviraju u različitim danima, pa zabeležite koliko se signali preklapaju i koliko su ishodi slični kada se uračuna isti trošak.'
  ]]
 ],
 '2-5/c3':[
  ['Reprodukujte prvi nalog ručno',[
   'Na kraju dana t uslov prelazi iz netačnog u tačan, a sledeće otvaranje iznosi 103, pa zatim 105. Bruto prinos tog intervala iznosi 105/103 − 1, odnosno oko 1,94%, pa uz jednokratni ulazni trošak od 0,1% početni kapital od 100 raste na približno 101,84. Svaka naredna promena pozicije nosi sopstveni trošak, a za nalog koji ostane otvoren na kraju testa unapred navedite da li ga vrednujete po poslednjoj ceni ili simulirate izlaz.'
  ]]
 ],
 'termin-11':[
  ['Izmerite razliku na istim datumima',[
   'Za svaku sesiju izračunajte neto prinos strategije umanjen za prinos repera u istoj sesiji, jer razlika proseka opisuje prednost strategije na datom uzorku. T-test, međutim, pretpostavlja nezavisnost podataka, a klizni petodnevni prinosi dele po četiri sesije, pa standardna greška izračunata kao da su posmatranja nezavisna može biti preniska. Zato rezultat uporedite sa nepreklapajućim prozorima ili sa intervalom koji uvažava zavisnost, uz jasno navedenu metodu.',
   'Izračunajte i korelaciju dnevnih prinosa strategija, jer četiri različita naziva ne donose četvorostruku diverzifikaciju ako strategije drže istu akciju u istim danima. Pored ukupnog rezultata pogledajte periode rasta i pada repera, broj naloga i vreme provedeno u poziciji, kako biste mogli da objasnite zašto filter u jednom periodu pomaže, a u drugom eliminiše oporavak.'
  ]]
 ]
});
spojiTok();
