/* Sadržaj lekcije koji se učitava tek kad se ona otvori: pojmovi, formule i simulacija. */
Object.assign(koraci, {
  'p1-sistem': {
    theory: [
      "**Organizacioni sistem** je svaka celina čije se stanje menja kroz vreme pod uticajem ulaza, odluka i povratnih sprega, bilo da je reč o preduzeću, banci, portfoliju ili tržištu u celini. Cena akcije ili devizni kurs je izlaz takvog sistema, jer je zbir odluka hiljada učesnika koji reaguju na nove informacije i na kretanje same cene.",
      "Da bismo sistem opisali, razlikujemo tri veličine. **Stanje** je skup veličina koje u datom trenutku opisuju sistem, na primer stanje računa, otvorene pozicije ili tekuća cena. **Ulaz** je ono što na sistem deluje spolja ili putem odluke, na primer nova informacija, kamatna stopa ili poslata porudžbina. **Izlaz** je ono što merimo, na primer ostvareni prinos ili profit. Stanje u narednom trenutku zavisi od tekućeg stanja i ulaza, pa se dinamika sistema zapisuje kao pravilo prelaza stanja kroz vreme.",
      "**Povratna sprega** postoji kada izlaz ili stanje sistema utiču na buduće ulaze. Ako rast cene privlači nove kupce koji dalje podižu cenu, sprega je pozitivna i pojačava promenu, a ako precenjenost podstiče prodaju koja vraća cenu ka ravnoteži, sprega je negativna i stabilizuje sistem. Kada između odluke i njenog efekta postoji kašnjenje, čak i stabilizujuća sprega može da izazove oscilacije, jer donosilac odluke ne uzima u obzir ono što je već pokrenuto.",
      "**Vremenski uređeni podaci** nose informaciju i u svom redosledu, jer svaki podatak postaje dostupan tek od određenog trenutka. Zato svaka analiza u ovom kursu mora da odgovori na pitanje šta je bilo poznato u trenutku odluke. Korišćenje podataka koji tada nisu bili dostupni je **curenje podataka** i daje rezultat koji se u stvarnom vremenu ne bi mogao ostvariti.",
      "Odluke se razlikuju i po tome koliko merila uzimaju u obzir. **Jednokriterijumska** odluka bira alternativu prema jednoj vrednosti, na primer prema trošku, dok **višekriterijumska** istovremeno vrednuje prinos, rizik, likvidnost i cenu. Njom se bavi sledeće poglavlje."
    ],
    formulas: [
      ['Prelaz stanja', 'Sₜ₊₁ = f(Sₜ, Uₜ)', 'stanje u narednom trenutku zavisi od tekućeg stanja i ulaza'],
      ['Izlaz sistema', 'Yₜ = g(Sₜ)', 'izlaz je veličina koju merimo, na primer prinos ili profit'],
      ['Informacioni skup', 'Odlukaₜ = h(Iₜ),  Iₜ = {podaci poznati do t}', 'odluka sme da koristi samo prošlost i sadašnjost']
    ],
    table: {
      headers: ['Faza kursa', 'Glavno pitanje', 'Gde u kursu'],
      rows: [
        ['Podaci', 'Kako izgledaju podaci i šta je u njima pouzdano?', 'Podaci i statistika'],
        ['Sistem', 'Kako nastaje cena i šta znače nalozi, spred i leveridž?', 'Tržišta i analiza, početak'],
        ['Signal', 'Šta grafikon, izveštaji i sentiment govore o budućnosti?', 'Tržišta i analiza'],
        ['Odluka', 'Kako pravilo merimo, optimizujemo i dokumentujemo?', 'Strategije, testiranje i dokumentacija']
      ]
    }
  },
  'p1-agregacija': {
    theory: [
      "Pri izboru između akcija, fondova ili strategija retko postoji jedno merilo. Svaka alternativa ima više **atributa**, na primer prinos, volatilnost, odnos cene i dobiti (P/E) i obim trgovanja, a oni imaju različite jedinice, opsege i smer poželjnosti, jer je veći prinos bolji, a veća volatilnost lošija. Zato se atributi prvo normalizuju, a zatim agregiraju u jednu ocenu.",
      "**Normalizacija** svodi atribute na zajednički bezdimenzioni interval, najčešće [0,1], da atribut sa najvećim brojevima ne bi potisnuo ostale. Kod kriterijuma troška, gde je manja vrednost bolja, primenjuje se preslikavanje 1 − x′, pa veća normalizovana vrednost uvek znači bolju ocenu. Deljenje maksimumom svodi nenegativne vrednosti na [0,1] kada je maksimum pozitivan. Interval [0.1,0.9] koristi se kada operator množi ocene, kao proizvod ili geometrijska sredina, jer jedna čista nula poništava celu ocenu. Normalizacija se može izvesti i fazi skupom, x′ = f(x), gde je f funkcija pripadnosti, na primer sigmoidna, trapezna ili Gausova.",
      "**Operator agregacije** F spaja n normalizovanih vrednosti u jednu ocenu iz [0,1]. Mora biti ograničen, F(0, …, 0) = 0 i F(1, …, 1) = 1, i monoton, što znači da ocena ne opada ako nijedan ulaz nije opao. Za iste težine i normalizovane vrednosti uvek važi min(x) ≤ G(x) ≤ A(x) ≤ max(x), gde je G težinska geometrijska sredina, a A težinska aritmetička sredina.",
      "Izbor operatora izražava **stav prema kompenzaciji**, odnosno pitanje da li loš kriterijum sme da se nadoknadi dobrim. Težinska suma je potpuno kompenzatorna, pa visok prinos može da nadoknadi visok rizik u odnosu koji određuju težine. Minimum nije kompenzatoran i modeluje neophodan uslov, jer je alternativa dobra onoliko koliko je dobar njen najslabiji kriterijum, dok maksimum modeluje dovoljan uslov. Težinska geometrijska sredina je između njih, jer snažno kažnjava slabe ocene, a ipak dopušta delimičnu kompenzaciju.",
      "Kod **uređenog težinskog usrednjavanja** (eng. Ordered Weighted Averaging, OWA) težine ne pripadaju kriterijumima, već mestu u opadajuće poređanom nizu ocena, pa stepen optimizma neprekidno pomera operator od minimuma ka maksimumu. Iz fazi logike potiču **t-norme i t-konorme**, binarni operatori nad vrednostima iz [0,1] koji se lako uopštavaju na n atributa. T-norma modeluje logičko i, a t-konorma logičko ili. Najjednostavnije su minimum i maksimum, zatim algebarski proizvod T(a, b) = a · b sa algebarskom sumom S(a, b) = a + b − a · b i Lukašijevičeva norma T(a, b) = max(0, a + b − 1). Za ocene a = 0.6 i b = 0.5 minimum daje 0.5, proizvod 0.30 i Lukašijevičeva norma 0.10, dok maksimum daje 0.6, a algebarska suma 0.8, pa strože norme zahtevaju da su obe ocene visoke, a blaže da je dovoljna jedna. Parametarske porodice, Hamaherova, Jagerova, Švajcer–Sklarova i Frenkova, dodaju parametar koji podešava strogost. Fazi integrali, poput Šokeovog, obuhvataju međusobno dopunjavanje ili preklapanje kriterijuma."
    ],
    formulas: [
      ['Min-maks normalizacija', 'x′ = (x − min X) / (max X − min X)', 'za kriterijum troška koristi se 1 − x′'],
      ['Min-maks na [0.1,0.9]', 'x′ = 0.8 · (x − min X) / (max X − min X) + 0.1', 'izbegava čistu nulu kod multiplikativnih operatora'],
      ['Normalizacija maksimumom', 'x′ = x / max X', 'za kriterijum koristi, a za trošak min X / x, uz nenegativne vrednosti'],
      ['Težinska suma', 'A(x) = Σ wᵢ xᵢ,  wᵢ ≥ 0  ∧  Σ wᵢ = 1', 'potpuno kompenzatorni operator'],
      ['Težinska geometrijska sredina', 'G(x) = Π xᵢ^wᵢ,  Σ wᵢ = 1', 'ako je bilo koji xᵢ = 0, ocena je 0'],
      ['OWA operator', 'A(x) = Σ wⱼ x₍ⱼ₎,  x₍₁₎ ≥ x₍₂₎ ≥ …', 'stepen optimizma = Σ wⱼ (n − j) / (n − 1)'],
      ['T-norma proizvod', 'T(x) = Π xᵢ', 'nekompenzatorno zajedničko ispunjavanje uslova']
    ],
    experiment: [
      "Zamislite da od četiri akcije birate jednu za portfolio, pri čemu želite visok prinos i obim, a nisku volatilnost i P/E. **Akcija A** je jeftina i stabilna, ali nosi skroman prinos od 7%, **akcija C** nosi najviši prinos od 24%, ali je najrizičnija i najskuplja, dok su B i D između njih. Sa početnim težinama (prinos 4, volatilnost 3, P/E 2, obim 1) i težinskom sumom pobeđuje akcija A sa ocenom 0.642. Ako težinu prinosa podignete na 7, a ostale spustite na 1, pobeđuje akcija C sa 0.700, što pokazuje da izbor zavisi od toga šta donosilac odluke smatra važnim, a ne samo od podataka.",
      "Vratite težine, pa operator promenite u minimum. Sada pobeđuje akcija D sa 0.211, jer je njen najslabiji kriterijum bolji od najslabijih kriterijuma ostalih akcija. Na kraju izaberite t-normu proizvod uz normalizaciju [0,1], pa akcije B i C dobijaju ocenu 0 zbog po jednog najgoreg kriterijuma, a prelaskom na [0.1,0.9] dobijaju male, ali pozitivne ocene."
    ]
  }
});

/* ===== Simulacija ===== */

/* P1 · Višekriterijumsko odlučivanje i agregacija */
const pgAlternatives = [
  {name:'Akcija A', v:[7, 21, 10, 147]},
  {name:'Akcija B', v:[5, 35, 19, 132]},
  {name:'Akcija C', v:[24, 42, 39, 49]},
  {name:'Akcija D', v:[9, 28, 23, 113]}
];
const pgCriteria = [
  {name:'Prinos 12m, %', benefit:true}, {name:'Volatilnost, %', benefit:false},
  {name:'P/E', benefit:false}, {name:'Dnevni obim, mil.', benefit:true}
];
stepWidgets.agregacija = {
  render: key => pgShell(key, 'Izbor jedne od četiri akcije', 'višekriterijumsko odlučivanje', [
    ['range', 'w1', 'Težina · prinos', 0, 10, 1, 4, 'raw'], ['range', 'w2', 'Težina · volatilnost', 0, 10, 1, 3, 'raw'],
    ['range', 'w3', 'Težina · P/E', 0, 10, 1, 2, 'raw'], ['range', 'w4', 'Težina · obim', 0, 10, 1, 1, 'raw'],
    ['select', 'norm', 'Normalizacija', [['mm', 'Min-maks [0,1]'], ['mm19', 'Min-maks [0.1,0.9]'], ['max', 'Deljenje maksimumom']], 'mm'],
    ['select', 'op', 'Operator agregacije', [['ws', 'Težinska suma'], ['geo', 'Težinska geometrijska sredina'], ['min', 'Minimum (neophodan uslov)'], ['max', 'Maksimum (dovoljan uslov)'], ['owa', 'OWA operator'], ['prod', 'T-norma proizvod']], 'ws'],
    ['range', 'orness', 'OWA · stepen optimizma', 0.05, 0.95, 0.05, 0.5, 'raw']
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
    const wRaw = [s.w1, s.w2, s.w3, s.w4], wSum = pgSum(wRaw);
    const w = wSum > 0 ? wRaw.map(x => x / wSum) : [0.25, 0.25, 0.25, 0.25];
    const owaW = (() => {
      const a = 1 / s.orness - 1, n = 4, Q = r => r ** a;
      return Array.from({length: n}, (_, i) => Q((i + 1) / n) - Q(i / n));
    })();
    const score = norm.map(r => {
      const aktivni = r.filter((_, j) => w[j] > 0);
      const skup = aktivni.length ? aktivni : r;
      if (s.op === 'ws') return pgSum(r.map((x, j) => w[j] * x));
      if (s.op === 'geo') return Math.exp(pgSum(r.map((x, j) => w[j] * Math.log(Math.max(x, 1e-6)))));
      if (s.op === 'min') return Math.min(...skup);
      if (s.op === 'max') return Math.max(...skup);
      if (s.op === 'prod') return skup.reduce((a, b) => a * b, 1);
      const sorted = [...r].sort((a, b) => b - a);
      return pgSum(sorted.map((x, i) => owaW[i] * x));
    });
    root.querySelector('[data-table]').innerHTML = `<table><thead><tr><th scope="col">Alternativa</th>${pgCriteria.map(c => `<th scope="col">${esc(c.name)} ${c.benefit ? '↑' : '↓'}</th>`).join('')}<th scope="col">Ocena</th></tr></thead><tbody>${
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
    ]) + `<p class="ta-feedback">${s.op === 'min' ? 'Minimum je nekompenzatoran operator, jer je alternativa dobra onoliko koliko je dobar njen najslabiji kriterijum. Visok prinos ne može da nadoknadi lošu volatilnost ili visok P/E.' :
      s.op === 'max' ? 'Maksimum modeluje dovoljan uslov, pa je za visoku ocenu dovoljan jedan odličan kriterijum. To je retko poželjno u investicionoj odluci jer zanemaruje rizik.' :
      s.op === 'owa' ? 'OWA težine se dodeljuju poziciji u sortiranom nizu, a ne pojedinačnom kriterijumu. Nizak stepen optimizma približava OWA minimumu (pesimista), a visok maksimumu (optimista).' :
      s.op === 'prod' ? 'Proizvod pripada t-normama, pa svaki slab kriterijum množenjem obara ukupnu ocenu. Sa normalizacijom [0,1] jedna nula poništava sve ostalo, zbog čega se često koristi opseg [0.1,0.9].' :
      s.op === 'geo' ? 'Geometrijska sredina je delimično kompenzatorna, jer se slab kriterijum može nadoknaditi, ali po znatno višoj ceni nego kod težinske sume.' :
      'Težinska suma je potpuno kompenzatorna, jer se gubitak na jednom kriterijumu nadoknađuje dobitkom na drugom u odnosu koji određuju težine.'}</p>`;
  })
};

Object.assign(dopuna, {
  'p1-agregacija': {
    citanje: [
      'Tabela iznad grafikona prikazuje izvornu vrednost svakog kriterijuma i njenu normalizovanu ocenu posle strelice, dok poslednja kolona i stubovi ispod prikazuju konačnu agregiranu ocenu.',
      'Menjajte težine, normalizaciju i operator jedan po jedan da biste videli koji izbor zaista menja pobednika, a koji samo pomera visinu ocena.',
      'Kod OWA operatora pomerajte stepen optimizma od 0.05 ka 0.95 i pratite postepen prelaz od pesimističnog minimuma ka optimističnom maksimumu.'
    ]
  }
});

/* Raspored po pojmovima */
Object.assign(raspored, {
  'p1-sistem': [
    ['Organizacioni sistem', 'p0'],
    ['Stanje, ulaz i izlaz', 'p1', 'f0 f1'],
    ['Povratna sprega', 'p2'],
    ['Šta znamo u trenutku odluke', 'p3', 'f2'],
    ['Jedno ili više merila', 'p4', 'o0']
  ],
  'p1-agregacija': [
    ['Više atributa, jedna ocena', 'p0'],
    ['Normalizacija atributa', 'p1', 'f0 f1 f2'],
    ['Operator agregacije', 'p2'],
    ['Kompenzacija između kriterijuma', 'Kada su atributi svedeni na isti interval, ostaje pitanje kako ih spojiti, a izbor operatora izražava stav prema kompenzaciji, odnosno da li loš kriterijum sme da se nadoknadi dobrim. Težinska suma je potpuno kompenzatorna, pa visok prinos može da nadoknadi visok rizik u odnosu koji određuju težine.', 'f3',
      'Težinska geometrijska sredina kompenzaciju dopušta samo delimično, jer snažno kažnjava slabe ocene.', 'f4',
      'Na krajevima te skale su minimum i maksimum. Minimum nije kompenzatoran i modeluje neophodan uslov, jer je alternativa dobra onoliko koliko je dobar njen najslabiji kriterijum, dok maksimum modeluje dovoljan uslov.', '-p3'],
    ['Uređeno težinsko usrednjavanje (OWA)', 'Između minimuma i maksimuma može se kretati i postepeno. Kod uređenog težinskog usrednjavanja (eng. Ordered Weighted Averaging, OWA) težine ne pripadaju kriterijumima, već mestu u opadajuće poređanom nizu ocena, pa stepen optimizma neprekidno pomera operator od minimuma ka maksimumu.', 'f5'],
    ['T-norme i t-konorme', 'Isto pitanje strogosti postavlja i fazi logika, u kojoj t-norma modeluje logičko i, a t-konorma logičko ili. To su operatori nad dve vrednosti iz [0,1] koji se lako uopštavaju na n atributa. Najjednostavnije su minimum i maksimum, zatim algebarski proizvod T(a, b) = a · b sa algebarskom sumom S(a, b) = a + b − a · b i Lukašijevičeva norma T(a, b) = max(0, a + b − 1).', 'f6',
      'Za ocene a = 0.6 i b = 0.5 minimum daje 0.5, proizvod 0.30 i Lukašijevičeva norma 0.10, dok maksimum daje 0.6, a algebarska suma 0.8, pa strože norme zahtevaju da su obe ocene visoke, a blažima je dovoljna jedna. Parametarske porodice, Hamaherova, Jagerova, Švajcer–Sklarova i Frenkova, imaju dodatni parametar kojim se strogost podešava, a fazi integrali, poput Šokeovog i Sugenovog, uzimaju u obzir i to da se kriterijumi dopunjuju ili preklapaju.', '-p4']
  ]
});
