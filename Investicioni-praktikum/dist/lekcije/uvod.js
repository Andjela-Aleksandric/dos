/* Sadržaj lekcije koji se učitava tek kad se ona otvori: koraci, simulacije, dopune i slučajevi iz prakse. */
Object.assign(koraci, {
  'p1-sistem': {
    context: [
      'Dinamika organizacionih sistema posmatra organizaciju, bilo da je reč o preduzeću, banci, portfoliju ili tržištu u celini, kao sistem čije se stanje menja kroz vreme pod uticajem ulaza, odluka i povratnih sprega. Cena akcije ili devizni kurs predstavlja izlaz takvog sistema, odnosno zbir odluka hiljada učesnika koji reaguju na nove informacije i na kretanje same cene.',
      'Zbog toga je ceo kurs organizovan oko jednog centralnog pitanja, a to je kako iz vremenski uređenih podataka doneti proverljivu odluku. Najpre upoznajemo podatke kroz statistiku i pretprocesiranje, zatim sistem u kome odluka nastaje na finansijskim tržištima, potom alate za izvođenje signala pomoću tehničke, fundamentalne i analize sentimenta, i na kraju postupak kojim odluku pretvaramo u pravilo, merimo i dokumentujemo.'
    ],
    theory: [
      'Stanje sistema čini skup veličina koje u datom trenutku opisuju sistem, kao što su stanje računa, otvorene pozicije, nivo zaliha ili tekuća cena. Ulaz je ono što na sistem deluje spolja ili putem odluke, poput nove informacije, kamatne stope ili poslate porudžbine, dok je izlaz ono što merimo, kao što su ostvareni prinos ili profit. Stanje u narednom trenutku zavisi od tekućeg stanja i ulaza koji su delovali u međuvremenu, pa se dinamika sistema zapisuje kao pravilo prelaza stanja kroz vreme.',
      'Povratna sprega postoji onda kada izlaz ili stanje sistema utiču na buduće ulaze. Kada rast cene privlači nove kupce koji dalje podižu cenu, nastaje pozitivna, pojačavajuća sprega. Kada precenjenost podstiče prodaju i vraća cenu ka ravnoteži, deluje negativna, stabilizujuća sprega. Međutim, kada između odluke i njenog efekta postoji vremensko kašnjenje, i stabilizujuća sprega može da izazove oscilacije ako donosilac odluke ne uzima u obzir ono što je već pokrenuto.',
      'Vremenski uređeni podaci imaju svojstvo koje obični tabelarni podaci nemaju, jer njihov redosled nosi informaciju i svaki podatak postaje dostupan tek od određenog trenutka. Svaka analiza u ovom kursu zato mora da odgovori na pitanje šta je bilo poznato u trenutku donošenja odluke. Korišćenje podataka koji tada još nisu bili dostupni predstavlja curenje informacija (engl. look-ahead bias) i daje rezultat koji se u stvarnom vremenu ne bi mogao ostvariti.',
      'Problem odlučivanja može biti jednokriterijumski, kada se alternativa bira na osnovu jedne vrednosti poput troška, ili višekriterijumski, kada istovremeno vrednujemo prinos, rizik, likvidnost i cenu. Višekriterijumski problem rešavamo agregacijom, kojom se više atributa sažima u jednu uporedivu ocenu.'
    ],
    formulas: [
      ['Prelaz stanja', 'Sₜ₊₁ = f(Sₜ, Uₜ)', 'stanje u narednom trenutku zavisi od tekućeg stanja i ulaza'],
      ['Izlaz sistema', 'Yₜ = g(Sₜ)', 'izlaz je veličina koju merimo, na primer prinos ili profit'],
      ['Informacioni skup', 'Odlukaₜ = h(Iₜ),  Iₜ = {podaci poznati do t}', 'odluka sme da koristi samo prošlost i sadašnjost'],
      ['Korekcija sa kašnjenjem', 'Uₜ = max(0, D + r · (S* − S_ef))', 'S_ef je tekuće stanje ili zbir stanja i naloga u dolasku']
    ],
    table: {
      headers: ['Faza kursa', 'Glavno pitanje', 'Gde u kursu'],
      rows: [
        ['Podaci', 'Kako izgledaju podaci i šta je u njima pouzdano?', 'Podaci i statistika'],
        ['Sistem', 'Kako nastaje cena i šta znače nalozi, spred i leveridž?', 'Tržišta i analiza, početak'],
        ['Signal', 'Šta grafikon, izveštaji i sentiment govore o budućnosti?', 'Tržišta i analiza'],
        ['Odluka', 'Kako pravilo merimo, optimizujemo i dokumentujemo?', 'Strategije, testiranje i dokumentacija']
      ]
    },
    exampleIntro: ['Posmatrajmo primer povratne sprege na tržištu kroz četiri uzastopna koraka.'],
    guided: [
      ['Spoljni ulaz pokreće promenu.', 'Kompanija objavi bolji finansijski rezultat od očekivanog, što predstavlja novu informaciju u trenutku t.'],
      ['Pozitivna sprega ubrzava rast.', 'Cena raste već na otvaranju, jer deo učesnika kupuje zbog same informacije, a deo zbog rasta cene koji privlači dodatnu tražnju.'],
      ['Negativna sprega vraća ravnotežu.', 'Analitičari procenjuju da je odnos P/E sada iznad proseka sektora, pa vlasnici počinju da realizuju dobit i prodaja usporava rast.'],
      ['Sistem prelazi u novo stanje bez curenja budućnosti.', 'Cena se stabilizuje na novom nivou. Analitičar koji kupi na zatvaranju prvog dana koristi samo podatke dostupne tog dana, dok onaj ko „testira“ kupovinu na otvaranju pomoću zatvaranja istog dana zapravo koristi budućnost.']
    ],
    experiment: [
      'U simulaciji sistema sa kašnjenjem ostavite režim „Samo trenutno stanje“, jačinu korekcije 0,5 i ciljni nivo 400, pa povećajte kašnjenje isporuke sa 2 na 3 nedelje i zapišite najniži nivo zaliha i najveći pad ispod cilja. Zatim, pri istom kašnjenju od 3 nedelje, promenite režim na „Stanje plus roba u dolasku“ i uporedite pad ispod cilja i završno stanje u 16. nedelji.'
    ],
    practice: [
      'U praksi se dinamika sistema prepoznaje po tome što isti signal ne daje isti ishod u različitim tržišnim režimima, jer u snažnom trendu deluje pojačavajuća sprega, dok u bočnom kretanju preovlađuje stabilizujuća. Pored toga, mešanje trenutka kada je podatak nastao i trenutka kada je objavljen, kao kod kvartalnog izveštaja dostupnog tek nedeljama kasnije, vodi ka lažnim rezultatima u testiranju. Primer ispod pokazuje kako isto kašnjenje u upravljanju zalihama pretvara stabilizujuću spregu u oscilacije.'
    ]
  },
  'p1-agregacija': {
    context: [
      'Kako uporedivo sabrati bruto domaći proizvod od 100.000.000 USD i stopu nezaposlenosti od 0,22, ili u investicionom kontekstu prinos od 18%, volatilnost od 32% i dnevni obim od 40 miliona? Atributi imaju različite jedinice, opsege i smer poželjnosti, jer je veći prinos bolji, a veća volatilnost gora. Bez normalizacije bi atribut sa najvećim brojevima potisnuo sve ostale.',
      'Postupak višekriterijumskog odlučivanja ima tri koraka. Najpre treba upoznati atribute, njihovo značenje, deskriptivne statistike, raspodele, nedostajuće i ekstremne vrednosti. Zatim ih treba pretprocesirati kroz analizu korelacija i normalizaciju, a tek na kraju izabrati operator agregacije koji odgovara logici odluke.'
    ],
    theory: [
      'Normalizacija svodi atribute na zajednički bezdimenzioni interval, najčešće [0, 1]. Za kriterijume tipa „trošak“, kod kojih je manja vrednost bolja, primenjujemo preslikavanje 1 − x′ kako bi veća normalizovana vrednost uvek označavala povoljniju ocenu. Deljenje maksimumom preslikava nenegativne vrednosti u [0, 1] kada je maksimum pozitivan, dok se opseg [0,1; 0,9] koristi kada multiplikativni operator, poput proizvoda ili geometrijske sredine, ne sme da dobije čistu nulu.',
      'Operator agregacije A preslikava n vrednosti iz [0, 1] u jednu ocenu iz [0, 1] i mora da zadovolji ograničenost, A(0,…,0) = 0 i A(1,…,1) = 1, kao i monotonost, što znači da ocena ne opada ako nijedan ulaz nije opao. Za iste težine i normalizovane vrednosti uvek važi nejednakost min(x) ≤ G(x) ≤ A(x) ≤ max(x).',
      'Izbor operatora nije čisto tehničko pitanje, već izraz stava donosioca odluke prema kompenzaciji. Težinska suma je potpuno kompenzatorna, jer visok prinos može da nadoknadi visok rizik u odnosu koji određuju težine. Minimum je nekompenzatorni operator koji modeluje neophodan uslov, dok maksimum modeluje dovoljan uslov. Težinska geometrijska sredina nalazi se između njih, jer snažno kažnjava slabe ocene, a ipak dopušta delimičnu kompenzaciju.',
      'Kod OWA operatora (engl. Ordered Weighted Averaging) težine se ne dodeljuju pojedinačnom kriterijumu, već poziciji u opadajuće sortiranom nizu vrednosti, pa stepen optimizma (orness) neprekidno pomera operator od minimuma ka maksimumu. Iz fazi logike potiču t-norme i t-konorme, poput proizvoda i Lukašijevičeve norme, kao i fazi integrali, poput Šokeovog integrala koji obuhvata međusobno dopunjavanje ili preklapanje kriterijuma.'
    ],
    formulas: [
      ['Min-maks normalizacija', 'x′ = (x − min X) / (max X − min X)', 'za kriterijum troška koristi se 1 − x′'],
      ['Min-maks na [0,1; 0,9]', 'x′ = 0,8 · (x − min X) / (max X − min X) + 0,1', 'izbegava čistu nulu kod multiplikativnih operatora'],
      ['Normalizacija maksimumom', 'x′ = x / max X', 'za kriterijum koristi uz nenegativne vrednosti, a za trošak min X / x'],
      ['Težinska suma', 'A(x) = Σ wᵢ xᵢ,  wᵢ ≥ 0  ∧  Σ wᵢ = 1', 'potpuno kompenzatorni operator'],
      ['Težinska geometrijska sredina', 'G(x) = Π xᵢ^wᵢ,  Σ wᵢ = 1', 'ako je bilo koji xᵢ = 0, ocena je 0'],
      ['OWA operator', 'A(x) = Σ wⱼ x₍ⱼ₎,  x₍₁₎ ≥ x₍₂₎ ≥ …', 'orness = Σ wⱼ (n − j) / (n − 1)'],
      ['t-norma proizvod', 'T(x) = Π xᵢ', 'nekompenzatorno zajedničko ispunjavanje uslova']
    ],
    exampleIntro: ['Normalizujmo prinos i volatilnost akcija A, B, C i D i izračunajmo njihov delimični doprinos težinskoj sumi.'],
    guided: [
      ['Odredite raspon prinosa.', 'Prinosi akcija A, B, C i D iznose 18%, 11%, 7% i 24%, pa je minimum 7%, maksimum 24%, a raspon 17 procentnih poena.'],
      ['Normalizujte kriterijum koristi.', 'Primenom min-maks formule dobijamo A = (18 − 7)/17 = 0,647, B = 4/17 = 0,235, C = 0 i D = 1.'],
      ['Obrnite smer za kriterijum troška.', 'Volatilnost iznosi 32%, 18%, 12% i 45% (raspon 33), pa kao kriterijum troška daje A = 1 − (32 − 12)/33 = 0,394, B = 0,818, C = 1 i D = 0.'],
      ['Spojite bezdimenzione ocene težinama.', 'Sa težinama 0,4 za prinos i 0,3 za volatilnost, delimična težinska suma za akciju A iznosi 0,4 · 0,647 + 0,3 · 0,394 ≈ 0,377, a kada dodamo preostala dva kriterijuma dobijamo konačan, neposredno uporediv rang.']
    ],
    experiment: [
      'U simulaciji agregacije najpre pročitajte pobednika sa početnim težinama (4, 3, 2, 1) pod težinskom sumom i normalizacijom Min-maks [0, 1]. Zatim postavite težine na 7 za prinos i po 1 za volatilnost, P/E i obim, pa zapišite ko tada pobeđuje i sa kojom ocenom. Ne menjajući težine, promenite operator u „Minimum (neophodan uslov)“ i zabeležite novu ocenu akcije D i novog pobednika. Na kraju izaberite operator „t-norma proizvod“ i uporedite ocene akcija C i D pri normalizaciji [0, 1] i pri normalizaciji [0,1; 0,9].'
    ],
    practice: [
      'U investicionom kontekstu agregacija se koristi za rangiranje akcija pomoću faktorskih skorova, za kreditni skoring i za spajanje više tehničkih signala u jednu ocenu. Kada različiti operatori daju isti poredak, odluka je robusna, a kada menjaju poredak, odluka neposredno zavisi od stava prema kompenzaciji i to mora biti obrazloženo. Visoko korelisani atributi, poput dva pokazatelja istog rizika, dvostruko ulaze u ocenu i treba ih spojiti ili im smanjiti težine, dok se parametri normalizacije uvek uče na trening skupu, a ne na celoj seriji.'
    ]
  }
});

/* ===== Simulacije ===== */

/* P1 · Dinamika sistema sa povratnom spregom i kašnjenjem */
stepWidgets.sistem = {
  render: key => pgShell(key, 'Povratna sprega i kašnjenje isporuke', 'stanje sistema, ulaz i oscilacije', [
    ['select', 'rezim', 'Pravilo odlučivanja', [['naivno', 'Samo trenutno stanje (bez robe u dolasku)'], ['pipeline', 'Stanje plus roba u dolasku']], 'naivno'],
    ['range', 'kasnjenje', 'Kašnjenje isporuke (nedelje)', 1, 4, 1, 2, 'raw'],
    ['range', 'reakcija', 'Jačina korekcije (udeo manjka)', 0.2, 1.0, 0.1, 0.5, 'raw'],
    ['range', 'cilj', 'Ciljni nivo zaliha (kom.)', 300, 500, 50, 400, 'raw']
  ], `<canvas class="ta-canvas" data-canvas aria-label="Kretanje zaliha i porudžbina kroz 16 nedelja"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const D = 100, N = 16, d = Math.round(s.kasnjenje);
    const pipe = Array(d).fill(D);
    let S = 500;
    const zalihe = [S], porudzbine = [D];
    for (let t = 1; t <= N; t++) {
      const stiglo = pipe.shift();
      S = Math.max(0, S + stiglo - D);
      const naPutu = pgSum(pipe);
      const manjak = s.rezim === 'pipeline'
        ? (s.cilj + (d - 1) * D) - (S + naPutu)
        : (s.cilj - S);
      const ord = Math.max(0, D + s.reakcija * manjak);
      pipe.push(ord);
      zalihe.push(Math.round(S));
      porudzbine.push(Math.round(ord));
    }
    const minS = Math.min(...zalihe), maxS = Math.max(...zalihe);
    const padIspod = Math.max(0, s.cilj - minS);
    const zavrsno = zalihe[zalihe.length - 1];
    const maxOrd = Math.max(...porudzbine), minOrd = Math.min(...porudzbine);
    const canvas = root.querySelector('[data-canvas]');
    pgChart(canvas, {
      height: 250, n: N + 1, xTick: i => i % 2 === 0 ? 'N' + i : '',
      panels: [
        {
          min: Math.min(200, Math.floor((minS - 30) / 50) * 50),
          max: Math.max(550, Math.ceil((maxS + 30) / 50) * 50),
          label: 'Zalihe, stanje sistema (kom.)',
          hlines: [{y: s.cilj, label: 'cilj ' + s.cilj, color: pgPalette.axis}],
          lines: [{name: 'Zalihe', values: zalihe, color: s.rezim === 'pipeline' ? pgPalette.up : pgPalette.down, width: 2.2}]
        },
        {
          min: 0,
          max: Math.max(200, Math.ceil((maxOrd + 20) / 50) * 50),
          label: 'Porudžbine, ulaz sistema (kom./ned.)',
          hlines: [{y: D, label: 'prodaja ' + D, color: pgPalette.axis}],
          bars: {name: 'Porudžbina', values: porudzbine, color: () => pgPalette.a}
        }
      ]
    });
    const opaska = s.rezim === 'pipeline'
      ? `Kada odluka uračuna robu koja je već na putu, pad ispod cilja iznosi ${num(padIspod)} komada, a sistem u 16. nedelji završava na ${num(zavrsno)} komada bez preteranog naručivanja.`
      : (padIspod > 0
        ? `Pošto se ignoriše roba u dolasku, odluka naručuje višestruko za isti manjak. Zalihe padaju na ${num(minS)} komada, što je ${num(padIspod)} komada ispod cilja, dok se porudžbine kreću između ${num(minOrd)} i ${num(maxOrd)} komada.`
        : `Pri malom kašnjenju i blagoj korekciji sistem još ne probija cilj, ali povećanje kašnjenja ili jačine korekcije brzo pokreće oscilacije.`);
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Najniže zalihe', num(minS) + ' kom.'],
      ['Najveći pad ispod cilja', num(padIspod) + ' kom.'],
      ['Raspon zaliha', num(maxS - minS) + ' kom.'],
      ['Stanje u 16. nedelji', num(zavrsno) + ' kom.']
    ]) + `<p class="ta-feedback">${opaska}</p>`;
  })
};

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
    ['select', 'op', 'Operator agregacije', [['ws', 'Težinska suma'], ['geo', 'Težinska geometrijska sredina'], ['min', 'Minimum (neophodan uslov)'], ['max', 'Maksimum (dovoljan uslov)'], ['owa', 'OWA operator'], ['prod', 't-norma proizvod']], 'ws'],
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
      s.op === 'owa' ? 'OWA težine se dodeljuju poziciji u sortiranom nizu, a ne pojedinačnom kriterijumu. Nizak orness približava OWA minimumu (pesimista), dok ga visok orness približava maksimumu (optimista).' :
      s.op === 'prod' ? 'Proizvod pripada t-normama, pa svaki slab kriterijum množenjem obara ukupnu ocenu. Sa normalizacijom [0, 1] jedna nula poništava sve ostalo, zbog čega se često koristi opseg [0,1; 0,9].' :
      s.op === 'geo' ? 'Geometrijska sredina je delimično kompenzatorna, jer se slab kriterijum može nadoknaditi, ali po znatno višoj ceni nego kod težinske sume.' :
      'Težinska suma je potpuno kompenzatorna, jer se gubitak na jednom kriterijumu nadoknađuje dobitkom na drugom u odnosu koji određuju težine.'}</p>`;
  })
};

/* ===== Dopune, primeri i slučajevi iz prakse ===== */
Object.assign(dopuna, {
  'p1-sistem': {
    primer: {
      naslov: 'Zalihe u trgovinskom lancu',
      uvod: 'Trgovinski lanac svake nedelje naručuje robu na osnovu stanja zaliha i očekivane prodaje.',
      koraci: [
        'Stanje sistema čini količina robe na zalihama na kraju nedelje, na primer 500 komada.',
        'Ulazi su isporučena porudžbina od 300 komada i prodaja od 420 komada, pa je novo stanje 500 + 300 − 420 = 380 komada.',
        'Povratna sprega postoji zato što niske zalihe navode menadžera da naruči više, a visoke da naruči manje, što je stabilizujuća sprega.',
        'Ako se porudžbina isporučuje sa kašnjenjem od dve ili tri nedelje, menadžer koji reaguje samo na trenutno stanje naručuje više puta za isti manjak, pa zalihe počinju da osciluju.'
      ],
      zakljucak: 'Isti obrazac važi i na finansijskim tržištima, gde kašnjenje između informacije, naloga i izvršenja stvara oscilacije cene, zbog čega je razumevanje vremenske strukture podataka preduslov za svaku analizu.'
    },
    citanje: [
      'Gornji grafik prikazuje kretanje zaliha kroz 16 nedelja u odnosu na isprekidanu liniju ciljnog nivoa, dok donji grafik prikazuje nedeljne porudžbine u odnosu na stalnu prodaju od 100 komada.',
      'Povećavajte kašnjenje isporuke u režimu koji gleda samo trenutno stanje i pratite kako raste pad ispod cilja i kako se pojačavaju oscilacije porudžbina.',
      'Prebacite režim na „Stanje plus roba u dolasku“ uz isto kašnjenje i uočite kako sistem bez prebacivanja i oscilacija prilazi ciljnom nivou.'
    ]
  },
  'p1-agregacija': {
    primer: {
      naslov: 'Izbor između dve akcije',
      uvod: 'Akcija A ima normalizovane ocene 0,9 za prinos i 0,2 za rizik, dok akcija B ima ocene 0,6 i 0,6, uz jednake težine.',
      koraci: [
        'Težinska suma daje A = 0,5 · 0,9 + 0,5 · 0,2 = 0,55 i B = 0,5 · 0,6 + 0,5 · 0,6 = 0,60.',
        'Minimum daje A = 0,20 i B = 0,60, pa je prednost akcije B znatno izraženija.',
        'Geometrijska sredina daje A = √(0,9 · 0,2) ≈ 0,42 i B = 0,60.',
        'Svi operatori biraju akciju B, ali težinska suma pokazuje tesnu razliku, dok minimum otkriva da akcija A ima ozbiljnu slabost na kriterijumu rizika.'
      ],
      zakljucak: 'Kada različiti operatori daju isti poredak, odluka je robusna. Kada daju različit poredak, izbor neposredno zavisi od stava prema kompenzaciji i to treba eksplicitno navesti.'
    },
    citanje: [
      'Tabela iznad grafikona prikazuje izvornu vrednost svakog kriterijuma i njenu normalizovanu ocenu posle strelice, dok poslednja kolona i stubovi ispod prikazuju konačnu agregiranu ocenu.',
      'Menjajte težine, normalizaciju i operator jedan po jedan da biste videli koji izbor zaista menja pobednika, a koji samo pomera visinu ocena.',
      'Kod OWA operatora pomerajte optimizam (orness) od 0,05 ka 0,95 i pratite postepen prelaz od pesimističnog minimuma ka optimističnom maksimumu.'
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
    greska: {naslov: 'Odluka na osnovu trenutnog stanja', tekst: 'Menadžer ne računa porudžbine koje su već na putu, pa naručuje više puta za isti manjak. Zalihe zato osciluju između 260 i 640 komada.'},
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
      opis: 'Težinska suma blago favorizuje akciju A, dok minimum otkriva da akcija A ima kritičnu slabost.'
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
