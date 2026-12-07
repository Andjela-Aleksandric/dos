/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p1-sistem': {
    context: [
      'Dinamika organizacionih sistema posmatra organizaciju, bilo da je reč o preduzeću, banci, portfoliju ili tržištu u celini, kao sistem čije se stanje menja kroz vreme pod uticajem ulaza, odluka i povratnih sprega. Cena akcije ili kurs valute predstavlja izlaz takvog sistema, odnosno zbir odluka hiljada učesnika koji reaguju na informacije i na kretanje same cene.',
      'Zbog toga je ceo kurs organizovan oko jednog centralnog pitanja, a to je kako iz vremenski uređenih podataka doneti proverljivu odluku. Najpre upoznajemo podatke kroz statistiku i pretprocesiranje, zatim sistem u kome odluka nastaje na finansijskim tržištima, potom alate za izvođenje signala pomoću tehničke, fundamentalne i analize sentimenta, i na kraju postupak kojim odluku pretvaramo u pravilo, merimo i dokumentujemo.'
    ],
    theory: [
      'Stanje sistema je skup veličina koje u datom trenutku opisuju sistem, kao što su stanje računa, otvorene pozicije ili nivo cene. Ulaz je ono što na sistem deluje spolja, poput nove informacije ili kamatne odluke, dok je izlaz ono što merimo, kao što su prinos ili profit. Povratna sprega postoji onda kada izlaz utiče na buduće ulaze, pa tako rast cene privlači nove kupce i stvara pozitivnu, pojačavajuću spregu, dok precenjenost podstiče prodaju i stvara negativnu, stabilizujuću spregu.',
      'Vremenski uređeni podaci imaju svojstvo koje obični tabelarni podaci nemaju, jer njihov redosled nosi informaciju i svaki podatak postaje dostupan tek od određenog trenutka. Svaka analiza u ovom kursu zato mora da odgovori na pitanje šta je bilo poznato u trenutku donošenja odluke. Korišćenje podataka koji tada još nisu bili dostupni oblik je curenja informacija (engl. look-ahead bias). Takav test može dati rezultat koji se u stvarnom vremenu ne bi mogao ostvariti.',
      'Problem odlučivanja može biti jednokriterijumski, kada se odluka donosi na osnovu jedne vrednosti, kao kada unapred zadato pravilo bira alternativu isključivo prema trošku, ili višekriterijumski, kada istovremeno vrednujemo prinos, rizik, likvidnost i cenu. Višekriterijumski problem rešavamo agregacijom, kojom se više atributa sažima u jednu ocenu.'
    ],
    table: {headers: ['Faza kursa', 'Pitanje', 'Gde u kursu'], rows: [
      ['Podaci', 'Kako izgledaju podaci i šta je u njima pouzdano?', 'Podaci i statistika'],
      ['Sistem', 'Kako nastaje cena i šta znače nalozi, spred i leveridž?', 'Tržišta i analiza, početak'],
      ['Signal', 'Šta grafikon, izveštaji i sentiment govore o budućnosti?', 'Tržišta i analiza'],
      ['Odluka', 'Kako pravilo merimo, optimizujemo i dokumentujemo?', 'Strategije, testiranje i dokumentacija']
    ]},
    exampleIntro: ['Posmatrajmo primer povratne sprege na tržištu kroz četiri uzastopna koraka.'],
    guided: [
      'Kompanija objavi bolji rezultat od očekivanog (spoljni ulaz).',
      'Cena raste već na otvaranju, jer deo učesnika kupuje zbog same informacije, a deo zbog rasta cene, što predstavlja pozitivnu povratnu spregu.',
      'Analitičari zatim računaju da je P/E sada iznad proseka sektora, pa vlasnici počinju da realizuju dobit, što predstavlja negativnu, stabilizujuću spregu.',
      'Cena se na kraju stabilizuje na novom nivou, što znači da je sistem prešao u novo stanje. Analitičar koji je kupio na zatvaranju prvog dana koristio je samo informacije dostupne tog dana, dok onaj ko „testira“ kupovinu na otvaranju na osnovu zatvaranja istog dana zapravo koristi budućnost.'
    ],
    experiment: ['Sledeća celina sadrži simulaciju agregacije. Ovde zapišite jednu odluku koju biste želeli da automatizujete i navedite stanje, ulaz, izlaz i jednu povratnu spregu u tom sistemu.'],
    practice: ['U praksi se dinamika sistema prepoznaje po tome što isti signal ne daje isti rezultat u različitim tržišnim režimima, jer u trendu deluje pojačavajuća sprega, dok u bočnom kretanju preovlađuje stabilizujuća. Zbog toga u kasnijim lekcijama svaki signal proveravamo u više scenarija i perioda.'],
    pitfalls: [
      'Mešanje trenutka kada je podatak nastao i trenutka kada je postao dostupan, kao kod kvartalnog izveštaja koji se objavljuje mesec dana kasnije.',
      'Zaključivanje o uzročnoj vezi samo na osnovu istovremenog kretanja dve veličine.',
      'Ocenjivanje odluke isključivo po njenom ishodu, jer i dobra odluka može dati loš ishod i obrnuto, pa se uvek ocenjuje postupak na velikom broju slučajeva.'
    ],
    task: 'Za izabranu akciju ili valutni par napišite: (1) koje stanje pratite, (2) koja dva ulaza menjaju to stanje, (3) jednu pojačavajuću i jednu stabilizujuću povratnu spregu, (4) koji podatak u trenutku odluke još ne biste imali.'
  },
  'p1-agregacija': {
    context: [
      'Kako „fer” sabrati BDP od 100.000.000 USD i stopu nezaposlenosti od 0,22? Ili, u investicionom jeziku, prinos od 18%, volatilnost od 32% i dnevni obim od 40 miliona? Atributi imaju različite jedinice, opsege i smer (veći prinos je bolji, veća volatilnost je gora). Bez pripreme, atribut sa najvećim brojevima bi „progutao” ostale.',
      'Postupak ima tri koraka. Najpre treba upoznati atribute, odnosno njihovo značenje, deskriptivne statistike, raspodele, nedostajuće i ekstremne vrednosti. Zatim ih treba pretprocesirati, što obuhvata analizu korelacija i normalizaciju, a ponekad i standardizaciju. Na kraju se bira metoda i funkcija agregacije.'
    ],
    theory: [
      'Normalizacija svodi atribute na zajednički interval, najčešće [0, 1], pri čemu za kriterijume tipa „trošak“, kod kojih je manja vrednost bolja, koristimo 1 − x′, kako bi veća normalizovana vrednost uvek značila bolju ocenu. Deljenje maksimumom preslikava vrednosti u [0, 1] kada su nenegativne i maksimum je veći od nule, dok se opseg od 0,1 do 0,9 koristi kada operator, na primer proizvod, ne sme da dobije čistu nulu ili jedinicu.',
      'Operator agregacije A preslikava n vrednosti iz [0, 1] u jednu vrednost iz [0, 1] i mora da zadovolji ograničenost (A(0,…,0) = 0, A(1,…,1) = 1) i monotonost (ako nijedan ulaz ne opadne, ocena ne opada).',
      'Postoji više familija operatora agregacije. To su srednje vrednosti (aritmetička, geometrijska i harmonijska), minimum i maksimum, koji modeluju neophodan, odnosno dovoljan uslov, zatim težinska suma, koja je opštija od srednjih vrednosti, i OWA operatori, kod kojih se težine dodeljuju poziciji u sortiranom nizu, a ne kriterijumu. Iz fazi logike potiču t-norme i t-konorme (proizvod, Lukašijevičeva, parametarske Hamaherova i Jagerova) i fazi integrali (Šokeov i Sugenov). Težinska suma sabira doprinose kriterijuma nezavisno. T-norma modeluje zajedničko ispunjavanje uslova, dok se Šokeov integral može koristiti kada se kriterijumi dopunjuju ili prenose sličnu informaciju. Negacija je zaseban operator fazi logike.'
    ],
    formulas: [
      ['Min-maks normalizacija', 'x′ = (x − min X) / (max X − min X)', 'za kriterijum troška koristi se 1 − x′'],
      ['Min-maks na [0,1; 0,9]', 'x′ = 0,8 · (x − min X) / (max X − min X) + 0,1'],
      ['Normalizacija maksimumom', 'x′ = x / max X', 'za nenegativne vrednosti uz pozitivan maksimum'],
      ['Težinska suma', 'A(x) = Σ wᵢ xᵢ, wᵢ ≥ 0 i Σ wᵢ = 1'],
      ['OWA', 'A(x) = Σ wⱼ x₍ⱼ₎, x₍₁₎ ≥ x₍₂₎ ≥ …', 'orness = Σ wⱼ (n − j)/(n − 1)'],
      ['t-norma proizvod', 'T(x, y) = x · y']
    ],
    exampleIntro: ['Normalizujmo prinos akcija A, B, C i D koji iznosi 18%, 11%, 7% i 24%.'],
    guided: [
      'Najmanji prinos je 7%, najveći 24%, pa raspon iznosi 17 procentnih poena.',
      'Normalizovane vrednosti iznose A = (18 − 7)/17 = 0,647, B = 4/17 = 0,235, C = 0 i D = 1.',
      'Volatilnost za iste akcije iznosi 32%, 18%, 12% i 45% i predstavlja kriterijum troška, pa normalizacijom dobijamo A = 1 − (32 − 12)/33 = 0,394, B = 1 − (18 − 12)/33 = 0,818, C = 1 i D = 0.',
      'Sa težinama 0,4 za prinos i 0,3 za volatilnost, težinska suma već daje A = 0,4·0,647 + 0,3·0,394 ≈ 0,38 pre uključivanja preostalih kriterijuma, pri čemu je dobijena ocena bez jedinica i neposredno uporediva.'
    ],
    experiment: ['Menjajte težine i operator agregacije i posmatrajte kada se poredak alternativa menja. Minimum kažnjava najslabiju tačku, maksimum nagrađuje najjaču, dok se OWA sa niskim stepenom orness-a ponaša pesimistično.'],
    practice: [
      'U investicionom kontekstu agregacija se koristi za rangiranje akcija pomoću faktorskih skorova, za kreditni skoring i za kombinovanje više tehničkih signala u jednu ocenu. Izbor operatora predstavlja suštinsku modelsku odluku o tome da li loša likvidnost sme da se nadoknadi visokim prinosom.',
      'Visoko korelisani atributi, kao što su dva pokazatelja istog rizika, dvostruko ulaze u ocenu i time nesrazmerno utiču na rezultat, pa ih je pre agregacije potrebno izbaciti, spojiti u jedan ili im smanjiti težine.'
    ],
    pitfalls: [
      'Agregacija bez normalizacije, pri kojoj atribut sa najvećim brojevima dominira.',
      'Zaboravljen smer kriterijuma (trošak tretiran kao korist).',
      'Min-maks parametri izračunati na celom uzorku pa primenjeni na nove podatke bez provere opsega.',
      'Težine birane posle gledanja rezultata, tako da „pobedi” željena alternativa.'
    ],
    task: 'Podesite težine tako da pobedi akcija B, zatim promenite operator u minimum. Objasnite zašto se poredak promenio i koji operator biste branili pred investicionim odborom.'
  }
});
/* Simulacije ove lekcije */
/* P1 · Višekriterijumsko odlučivanje i agregacija */
const pgAlternatives = [
  {name:'Akcija A', v:[18, 32, 24, 40]},
  {name:'Akcija B', v:[11, 18, 14, 85]},
  {name:'Akcija C', v:[7, 12, 9, 22]},
  {name:'Akcija D', v:[24, 45, 38, 160]}
];
const pgCriteria = [
  {name:'Prinos 12m, %', benefit:true}, {name:'Volatilnost, %', benefit:false},
  {name:'P/E', benefit:false}, {name:'Dnevni obim, mil.', benefit:true}
];
stepWidgets.agregacija = {
  render: key => pgShell(key, 'Agregacija kriterijuma pri izboru akcije', 'višekriterijumsko odlučivanje', [
    ['range', 'w1', 'Težina · prinos', 0, 10, 1, 4, 'raw'], ['range', 'w2', 'Težina · volatilnost', 0, 10, 1, 3, 'raw'],
    ['range', 'w3', 'Težina · P/E', 0, 10, 1, 2, 'raw'], ['range', 'w4', 'Težina · obim', 0, 10, 1, 1, 'raw'],
    ['select', 'norm', 'Normalizacija', [['mm', 'Min-maks [0, 1]'], ['mm19', 'Min-maks [0,1; 0,9]'], ['max', 'Deljenje maksimumom']], 'mm'],
    ['select', 'op', 'Operator agregacije', [['ws', 'Težinska suma'], ['geo', 'Težinska geometrijska sredina'], ['min', 'Minimum (neophodan uslov)'], ['max', 'Maksimum (dovoljan uslov)'], ['owa', 'OWA operator'], ['prod', 't-norma: proizvod']], 'ws'],
    ['range', 'orness', 'OWA · optimizam (orness)', 0.05, 0.95, 0.05, 0.5, 'raw']
  ], `<div class="table-wrap" data-table></div><canvas class="ta-canvas" data-canvas aria-label="Rang alternativa"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const raw = pgAlternatives.map(a => a.v);
    const cols = pgCriteria.map((c, j) => raw.map(r => r[j]));
    const norm = raw.map(r => r.map((x, j) => {
      const col = cols[j], mn = Math.min(...col), mx = Math.max(...col);
      let t;
      if (s.norm === 'max') t = pgCriteria[j].benefit ? x / mx : mn / x;
      else {
        t = (x - mn) / (mx - mn);
        if (!pgCriteria[j].benefit) t = 1 - t;
        if (s.norm === 'mm19') t = 0.1 + 0.8 * t;
      }
      return t;
    }));
    const wRaw = [s.w1, s.w2, s.w3, s.w4], wSum = pgSum(wRaw) || 1, w = wRaw.map(x => x / wSum);
    const owaW = (() => {
      const a = 1 / s.orness - 1, n = 4, Q = r => r ** a;
      return Array.from({length: n}, (_, i) => Q((i + 1) / n) - Q(i / n));
    })();
    const score = norm.map(r => {
      if (s.op === 'ws') return pgSum(r.map((x, j) => w[j] * x));
      if (s.op === 'geo') return Math.exp(pgSum(r.map((x, j) => w[j] * Math.log(Math.max(x, 1e-6)))));
      if (s.op === 'min') return Math.min(...r.filter((_, j) => w[j] > 0));
      if (s.op === 'max') return Math.max(...r.filter((_, j) => w[j] > 0));
      if (s.op === 'prod') return r.filter((_, j) => w[j] > 0).reduce((a, b) => a * b, 1);
      const sorted = [...r].sort((a, b) => b - a);
      return pgSum(sorted.map((x, i) => owaW[i] * x));
    });
    root.querySelector('[data-table]').innerHTML = `<table><thead><tr><th>Alternativa</th>${pgCriteria.map(c => `<th>${esc(c.name)} ${c.benefit ? '↑' : '↓'}</th>`).join('')}<th>Ocena</th></tr></thead><tbody>${
      pgAlternatives.map((a, i) => `<tr><th scope="row">${a.name}</th>${a.v.map((x, j) => `<td>${num(x)} → <strong>${pgFix(norm[i][j], 2)}</strong></td>`).join('')}<td><strong>${pgFix(score[i], 3)}</strong></td></tr>`).join('')}</tbody></table>`;
    const canvas = root.querySelector('[data-canvas]');
    pgChart(canvas, {height: 190, n: 4, xTick: i => pgAlternatives[i].name,
      panels: [{min: 0, max: 1, bars: {values: score, color: v => v === Math.max(...score) ? pgPalette.up : '#9cc3de'}, label: 'Agregirana ocena'}]});
    const best = pgAlternatives[score.indexOf(Math.max(...score))].name;
    const order = score.map((v, i) => [v, pgAlternatives[i].name]).sort((a, b) => b[0] - a[0]).map(x => x[1]).join(' > ');
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Normalizovane težine', w.map(x => pgFix(x, 2)).join(' · ')],
      ['OWA težine po rangu', owaW.map(x => pgFix(x, 2)).join(' · ')],
      ['Najbolja alternativa', best], ['Poredak', order]
    ]) + `<p class="ta-feedback">${s.op === 'min' ? 'Minimum je nekompenzatoran operator, jer je alternativa dobra onoliko koliko je dobar njen najslabiji kriterijum. Visok prinos ne može da „plati” lošu likvidnost.' :
      s.op === 'max' ? 'Maksimum modeluje dovoljan uslov, pa je za visoku ocenu dovoljan jedan odličan kriterijum. To je retko poželjno u investicionoj odluci jer ignoriše rizik.' :
      s.op === 'owa' ? 'OWA težine se dodeljuju poziciji u sortiranom nizu, a ne kriterijumu. Nizak orness približava OWA minimumu (pesimista), visok maksimumu (optimista). Težine kriterijuma ovde se ne koriste.' :
      s.op === 'prod' ? 'Proizvod pripada t-normama, pa svaki slab kriterijum množenjem obara ukupnu ocenu. Sa normalizacijom [0, 1] jedna nula poništava sve ostalo, zato se često koristi opseg [0,1; 0,9].' :
      s.op === 'geo' ? 'Geometrijska sredina je delimično kompenzatorna, jer se slab kriterijum može nadoknaditi, ali po višoj ceni nego kod težinske sume.' :
      'Težinska suma je potpuno kompenzatorna, jer se gubitak na jednom kriterijumu nadoknađuje dobitkom na drugom u odnosu koji određuju težine.'}</p>`;
  })
};
Object.assign(dopuna, {
  'p1-sistem': {
    teorija: [
      'Sistemski pristup polazi od toga da se ponašanje organizacije ne može razumeti posmatranjem pojedinačnih odluka, već samo posmatranjem veza između stanja, ulaza, izlaza i povratnih sprega kroz vreme. Stanje sistema u trenutku t + 1 zavisi od stanja u trenutku t i od ulaza koji su na sistem delovali u međuvremenu, pa se dinamika sistema može zapisati kao pravilo prelaza iz jednog stanja u drugo.',
      'U finansijama je stanje, na primer, vrednost portfolija i otvorene pozicije, ulazi su nove informacije i odluke investitora, a izlaz je ostvareni prinos. Upravo zato su vremenski uređeni podaci osnova ovog kursa, jer svaka odluka mora biti doneta isključivo na osnovu stanja i informacija koji su postojali u trenutku odluke.'
    ],
    formule: [
      ['Prelaz stanja', 'Sₜ₊₁ = f(Sₜ, Uₜ)', 'stanje u narednom trenutku zavisi od tekućeg stanja i ulaza'],
      ['Izlaz sistema', 'Yₜ = g(Sₜ)', 'izlaz je ono što merimo, na primer prinos ili profit'],
      ['Informacioni skup', 'Odlukaₜ = h(Iₜ), Iₜ = {podaci poznati do t}', 'odluka sme da koristi samo prošlost i sadašnjost']
    ],
    primer: {
      naslov: 'Zalihe u trgovinskom lancu',
      uvod: 'Trgovinski lanac svake nedelje naručuje robu na osnovu stanja zaliha i očekivane prodaje.',
      koraci: [
        'Stanje sistema je količina robe na zalihama na kraju nedelje, na primer 500 komada.',
        'Ulazi su porudžbina od 300 komada i prodaja od 420 komada, pa je novo stanje 500 + 300 − 420 = 380 komada.',
        'Povratna sprega postoji zato što niske zalihe navode menadžera da naruči više, a visoke da naruči manje, što je stabilizujuća sprega.',
        'Ako se porudžbina isporučuje sa kašnjenjem od dve nedelje, menadžer koji reaguje samo na trenutno stanje može da naruči previše, pa zalihe počinju da osciluju, što je klasičan primer dinamike sistema sa kašnjenjem.'
      ],
      zakljucak: 'Isti obrazac važi i na tržištu, gde kašnjenje između informacije i reakcije stvara oscilacije cene, zbog čega je razumevanje vremenske strukture podataka preduslov za svaku analizu.'
    }
  },
  'p1-agregacija': {
    teorija: [
      'Višekriterijumsko odlučivanje rešava problem izbora među alternativama koje se ocenjuju po više kriterijuma različite prirode. Pošto kriterijumi imaju različite jedinice i različit smer poželjnosti, pre spajanja ih je neophodno svesti na uporedivu skalu, a tek zatim izabrati operator agregacije koji odgovara logici odluke.',
      'Izbor operatora nije tehničko pitanje, već pitanje stava donosioca odluke. Težinska suma dozvoljava kompenzaciju, pa dobar prinos može nadoknaditi visok rizik. Minimum je potpuno nekompenzatorni operator, jer je alternativa dobra samo onoliko koliko je dobar njen najslabiji kriterijum. Geometrijska sredina se nalazi između ova dva pristupa, jer kažnjava vrlo slabe ocene, ali i dalje dozvoljava delimičnu kompenzaciju.'
    ],
    formule: [
      ['Težinska geometrijska sredina', 'G(x) = Π xᵢ^wᵢ, Σ wᵢ = 1', 'ako je bilo koji xᵢ = 0, ocena je 0'],
      ['Odnos operatora', 'min(x) ≤ G(x) ≤ A(x) ≤ max(x)', 'važi za iste težine i normalizovane vrednosti']
    ],
    primer: {
      naslov: 'Izbor između dve akcije',
      uvod: 'Akcija A ima normalizovane ocene 0,9 za prinos i 0,2 za rizik, a akcija B ocene 0,6 i 0,6, uz jednake težine.',
      koraci: [
        'Težinska suma daje A = 0,5 · 0,9 + 0,5 · 0,2 = 0,55 i B = 0,5 · 0,6 + 0,5 · 0,6 = 0,60.',
        'Minimum daje A = 0,2 i B = 0,6, pa je razlika u korist B znatno veća.',
        'Geometrijska sredina daje A = √(0,9 · 0,2) ≈ 0,42 i B = 0,60.',
        'Svi operatori biraju B, ali težinska suma pokazuje da je izbor tesan, dok minimum pokazuje da A ima ozbiljnu slabost.'
      ],
      zakljucak: 'Kada različiti operatori daju isti poredak, odluka je robusna. Kada daju različit poredak, odluka zavisi od stava prema kompenzaciji i to treba eksplicitno navesti.'
    },
    citanje: [
      'Agregirana ocena svake alternative zavisi od tri izbora, od načina normalizacije, od operatora agregacije i od težina, pa menjajte jedan po jedan kako biste videli koji izbor najviše utiče na rezultat.',
      'Poredak alternativa po agregiranoj oceni je odluka koju bi izabrani operator doneo. Minimum nagrađuje alternativu bez slabosti, a maksimum alternativu sa bar jednom izuzetnom osobinom.',
      'Promenite operator i pratite da li se menjaju samo ocene ili i njihov poredak. Promena poretka znači da odluka nije robusna. Kod OWA operatora pomerajte orness od 0 ka 1 i uočite postepen prelaz od minimuma ka maksimumu.',
      'Pomerajte težine i potražite tačku u kojoj druga alternativa postaje najbolja. Koliko je ta tačka daleko od početnih težina govori koliko je odluka stabilna.'
    ]
  }
});
Object.assign(praksaSlucaj, {
  'p1-sistem': {
    naslov: 'Menadžer zaliha koji ne vidi kašnjenje',
    situacija: 'Prodavnica želi da drži oko 400 komada robe na stanju. Porudžbina stiže tek posle dve nedelje, a menadžer svake nedelje naručuje onoliko koliko trenutno nedostaje do cilja.',
    vizual: {
      tip: 'linije', jedinica: 'kom.', xIme: 'Nedelja', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [
        {ime: 'Zalihe kada se gleda samo trenutno stanje', uloga: 'greska', vrednosti: [500, 380, 300, 260, 330, 520, 640, 560, 400, 300, 350, 480]},
        {ime: 'Zalihe kada se uračuna roba u dolasku', uloga: 'ispravno', vrednosti: [500, 420, 400, 395, 400, 402, 400, 399, 400, 401, 400, 400]}
      ],
      nivoi: [{y: 400, tekst: 'ciljni nivo 400'}],
      opis: 'Ista potražnja i isti cilj, a razlika je samo u tome da li odluka uzima u obzir robu koja je već naručena.'
    },
    greska: {naslov: 'Odluka na osnovu trenutnog stanja', tekst: 'Menadžer ne računa porudžbine koje su već na putu, pa naručuje dva puta za isti manjak. Zalihe zato osciluju između 260 i 640 komada.'},
    ispravno: {naslov: 'Stanje plus roba u dolasku', tekst: 'Porudžbina se računa prema zalihama uvećanim za robu u dolasku, pa sistem brzo i bez preterivanja dolazi do cilja od 400 komada.'},
    pouka: 'Kašnjenje između odluke i efekta pretvara stabilizujuću povratnu spregu u izvor oscilacija, pa svaka odluka mora uzeti u obzir i ono što je već pokrenuto.'
  },
  'p1-agregacija': {
    naslov: 'Akcija sa odličnim prinosom i bez likvidnosti',
    situacija: 'Birate između akcija A i B. Akcija A ima izuzetan prošli prinos, ali se njome trguje nekoliko puta mesečno, dok je akcija B prosečna po svim kriterijumima.',
    vizual: {
      tip: 'stubovi', jedinica: 'ocena',
      stavke: [
        {oznaka: 'A · težinska suma', vrednost: 0.62, uloga: 'greska'},
        {oznaka: 'B · težinska suma', vrednost: 0.58, uloga: 'ispravno'},
        {oznaka: 'A · minimum', vrednost: 0.1, uloga: 'greska'},
        {oznaka: 'B · minimum', vrednost: 0.45, uloga: 'ispravno'}
      ],
      opis: 'Težinska suma blago favorizuje akciju A, a minimum otkriva da A ima kritičnu slabost.'
    },
    greska: {naslov: 'Kompenzacija tamo gde ona nema smisla', tekst: 'Težinska suma dozvoljava da visok prinos nadoknadi gotovo nultu likvidnost, pa bira akciju koju možda nećete moći da prodate kada vam zatreba.'},
    ispravno: {naslov: 'Likvidnost kao neophodan uslov', tekst: 'Kriterijum bez koga ulaganje nema smisla tretira se kao uslov, operatorom minimuma ili pragom, a tek zatim se ostale osobine kombinuju kompenzatorno.'},
    pouka: 'Pre izbora operatora zapitajte se da li dobra ocena jednog kriterijuma zaista može da nadoknadi lošu ocenu drugog.'
  }
});
Object.assign(praksaTok, {
  'p1-sistem': [
    {i: 2, naslov: 'Prvi manjak', tekst: 'Zalihe padaju sa 500 na 380 komada. Menadžer koji gleda samo trenutno stanje naručuje 20 komada do cilja, ali sledeće nedelje ponovo vidi manjak, jer porudžbina još nije stigla, pa naručuje još jednom.'},
    {i: 4, naslov: 'Dupla porudžbina je na putu', tekst: 'Kada zalihe dođu do dna od 260 komada, za isti manjak su već naručene tri pošiljke. Menadžer koji uračunava robu u dolasku u ovom trenutku ne bi naručio ništa dodatno.'},
    {i: 7, naslov: 'Višak od 640 komada', tekst: 'Sve porudžbine stižu gotovo istovremeno, pa zalihe skaču daleko iznad cilja. Menadžer tada prestaje da naručuje, zalihe ponovo padaju i ciklus kreće iz početka.'},
    {i: 12, naslov: 'Pravilo koje možete primeniti', tekst: 'Kada odluka deluje sa kašnjenjem, uvek posmatrajte zbir trenutnog stanja i onoga što je već pokrenuto. Isto pravilo važi za naloge na berzi koji još nisu izvršeni i za pozicije koje su u procesu zatvaranja.'}
  ],
  'p1-agregacija': [
    {i: 2, naslov: 'Težinska suma', tekst: 'Sa jednakim težinama akcija A dobija ocenu 0,62, a akcija B ocenu 0,58, pa razlika deluje mala i u korist akcije A.'},
    {i: 4, naslov: 'Minimum otkriva slabost', tekst: 'Najslabiji kriterijum akcije A je likvidnost sa ocenom 0,10, dok je najslabija ocena akcije B 0,45. Ako likvidnost smatrate neophodnim uslovom, akcija A ispada iz izbora bez obzira na visok prinos.'},
    {i: 4, naslov: 'Kako da odlučite', tekst: 'Najpre odredite koji kriterijumi predstavljaju neophodne uslove, a koji se mogu međusobno nadoknaditi. Uslove proverite minimumom ili pragom, a alternative koje ih ispunjavaju rangirajte težinskom sumom.'}
  ]
});
spojiTok();
