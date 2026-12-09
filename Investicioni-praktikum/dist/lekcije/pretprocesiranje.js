/* Sadržaj lekcije koji se učitava tek kad se ona otvori: koraci, simulacije, dopune i slučajevi iz prakse. */
Object.assign(koraci, {
  'p3-nedostajuci': {
    theory: [
      'Pre svake transformacije utvrđujemo tip atributa, jer od njega zavise dozvoljene operacije. Numerički podaci su kontinuirani (cena) ili diskretni (broj transakcija), dok su kategorijski nominalni bez redosleda (sektor) ili ordinalni sa redosledom (kreditni rejting). Ordinalne kategorije kodiramo rednim brojevima (label encoding), a nominalne binarnim 0/1 kolonama (one-hot encoding) kako ne bismo uveli nepostojeći redosled.',
      'Razlikujemo tri mehanizma nedostajanja. Kod MCAR nedostajanje nije povezano ni sa jednim podatkom, kod MAR zavisi od drugih posmatranih promenljivih, a kod MNAR zavisi od same nedostajuće vrednosti ili njenog neopaženog uzroka. Kada nedostaju cene upravo u danima velikih padova, svako jednostavno brisanje ili popunjavanje sistematski potcenjuje rizik.',
      'U vremenskim serijama neradni dan berze (vikend ili praznik) nije nedostajuća vrednost i ne popunjava se. Praznina postoji samo kada nedostaje zapis iz radne sesije. Prenos prethodne vrednosti (forward fill) koristi samo prošlost i dozvoljen je u simulaciji odluka, dok prenos naredne vrednosti (backward fill), linearna interpolacija i prosek cele serije koriste buduće podatke i stvaraju curenje informacija.'
    ],
    formulas: [
      ['Forward fill', 'x̂ₜ = poslednja poznata vrednost do trenutka t', 'koristi samo prošlost, bez curenja'],
      ['Linearna interpolacija', 'x̂ₜ = xᵢ + (xⱼ − xᵢ)(t − i) / (j − i)', 'zahteva buduću vrednost xⱼ'],
      ['RMSE popune', 'RMSE = √( (1/m) Σ (x̂ₜ − xₜ)² )', 'prosečna greška na popunjenim tačkama']
    ],
    exampleIntro: [
      "Niz prihoda glasi 40, 45, nedostajuća vrednost, 50 i 120."
    ],
    guided: [
      ['Izračunajte aritmetičku sredinu poznatih vrednosti.', 'Sredina iznosi (40 + 45 + 50 + 120) / 4 = 63,75, što je iznad svih uobičajenih vrednosti zbog ekstrema 120.'],
      ['Uporedite je sa medijanom.', 'Medijana poznatih vrednosti iznosi (45 + 50) / 2 = 47,5 i ostaje u realnom opsegu tipičnih opažanja.'],
      ['Proverite redosled u vremenskoj seriji.', 'Da je reč o dnevnoj seriji cena, forward fill daje 45, dok linearna interpolacija daje 47,5, ali koristi buduću vrednost 50.'],
      ['Zabeležite popunjene tačke.', 'Svaku popunu označite posebnom zastavicom kako biste kasnije proverili koliko rezultat zavisi od popunjenih dana.']
    ],
    experiment: [
      'U simulaciji izaberite obrazac nedostajanja „Nedostaju dani velikih padova (MNAR)“ pri udelu od 10% i uporedite RMSE popune, volatilnost posle popune i polje o korišćenju budućih podataka za „Prenos prethodne vrednosti (forward fill)“ i za „Linearnu interpolaciju“. Uporedite oba rezultata sa stvarnom volatilnošću serije.'
    ],
    practice: [
      'U istorijskoj simulaciji strategije dozvoljene su isključivo metode koje u trenutku t koriste podatke poznate do trenutka t. Interpolacija može poslužiti za opisni pregled završene istorije, ali ne i za generisanje signala. Brisanje redova u vremenskoj seriji spaja dva udaljena dana u jedan prividni prinos i iskrivljuje procenu volatilnosti.'
    ]
  },
  'p3-outlieri': {
    theory: [
      "Ekstremna vrednost može biti greška unosa (cena 1085 umesto 1,085), retka tržišna pojava ili stvarna promena režima. U finansijama je ekstremni dan često najvažniji podatak za procenu rizika, pa je slepo brisanje svih outliera ozbiljna metodološka greška.",
      "Univarijantne metode posmatraju svaki atribut zasebno. Po IQR pravilu ekstremom se označavaju vrednosti izvan ograda Q₁ − k·IQR i Q₃ + k·IQR (najčešće k = 1,5). Klasični z-skor poredi |z| sa pragom poput 3, ali je osetljiv na nenormalnost i na efekat maskiranja, jer više ekstremnih tačaka povećava standardnu devijaciju s i skriva jedna drugu. Robusni z-skor zasnovan na medijani i MAD ostaje znatno stabilniji.",
      "Postupak rada sa ekstremima ima četiri koraka, najpre detekcija pomoću IQR pravila, z-skora i grafikona, zatim provera u izvoru podataka i kontekstu, potom odluka da li vrednost ispraviti, zadržati ili transformisati, i na kraju dokumentovanje pravila i njegovog uticaja.",
      "Potvrđenu grešku ispravljamo iz izvora, stvaran događaj zadržavamo u proceni rizika, a kod modela osetljivih na repove možemo primeniti winsorizaciju kojom vrednosti izvan granica spuštamo na same granice bez smanjenja veličine uzorka."
    ],
    formulas: [
      ['IQR ograde', '[Q₁ − 1,5 · IQR,  Q₃ + 1,5 · IQR]'],
      ['Z-skor', 'z = (x − x̄) / s'],
      ['Robusni z (MAD)', 'z* = 0,6745 · (x − medijana) / MAD,  |z*| > 3,5', 'MAD = medijana |xᵢ − medijana|'],
      ['Winsorizacija', 'x̃ᵢ = min(max(xᵢ, donja), gornja)', 'granice se uvek uče na trening skupu']
    ],
    exampleIntro: [
      "Niz ima vrednosti 18, 21, 21, 24 i 52."
    ],
    guided: [
      ['Proverite IQR ograde.', 'Kvartili iznose Q₁ = 21 i Q₃ = 24, pa je IQR = 3, a gornja ograda 24 + 4,5 = 28,5, čime je vrednost 52 jasno označena.'],
      ['Izračunajte klasični z-skor.', 'Sredina iznosi x̄ = 27,2, a s ≈ 14,0, pa z-skor za 52 iznosi svega 1,77 jer je sam ekstrem naduvao standardnu devijaciju (maskiranje).'],
      ['Primenite robusni z-skor.', 'Medijana iznosi 21, a MAD = 3, pa z* = 0,6745 · 31 / 3 ≈ 6,97 nedvosmisleno izdvaja vrednost 52.'],
      ['Proverite izvor pre odluke.', 'Detekcija daje samo signal za proveru izvora, a tek potom se odlučuje o ispravci, zadržavanju ili winsorizaciji.']
    ],
    experiment: [
      'Ostavite k = 1,5 i prag |z| = 3, pa povećajte broj ekstremnih tačaka sa 3 na 6 i zapišite koliko tačaka označava IQR, koliko z-skor, a koliko robusni z (MAD). Zatim pri 6 ekstremnih tačaka promenite tretman u „Winsorizacija na ograde IQR“ i zabeležite promenu sredine i standardne devijacije s.'
    ],
    practice: [
      'Kod cenovnih serija svaki nagli skok prvo uporedite sa kalendarom podela akcija (split), isplata dividendi i promena kotacije. Za modele prinosa winsorizacija na trening granicama može ublažiti šum, dok se za procenu rizika (VaR i najveći pad) stvarni ekstremni dani obavezno zadržavaju.'
    ]
  },
  'p3-skaliranje': {
    theory: [
      "Metode osetljive na skalu, kao što su k-NN, SVM, PCA, neuronske mreže i agregacija atributa, zahtevaju da atributi budu na uporedivoj skali.",
      "Min-maks normalizacija preslikava vrednosti na [0, 1] i čuva relativni raspored, ali je osetljiva na ekstreme. Standardizacija (z-skor) oduzima sredinu i deli standardnom devijacijom, tako da trening skup dobija sredinu 0 i standardnu devijaciju 1, dok robusno skaliranje koristi medijanu i IQR.",
      "Osnovno metodološko pravilo glasi da se svi parametri transformacije (min, max, μ, σ, medijana, IQR) računaju isključivo na trening skupu i nepromenjeni primenjuju na validacioni i test skup. Zbog toga test vrednosti mogu izaći iznad 1 ili ispod 0, što nije greška, već vredna informacija da je nova cena izašla iz istorijskog opsega.",
      "Standardizacija ne pretvara raspodelu u normalnu, već samo menja centar i razmeru. Isti princip učenja parametara isključivo na treningu važi i za izbor atributa, popunjavanje medijanom i svaku drugu pripremu podataka."
    ],
    formulas: [
      ['Min-maks', 'x′ = (x − xₘᵢₙ) / (xₘₐₓ − xₘᵢₙ)', 'xₘᵢₙ i xₘₐₓ samo iz treninga'],
      ['Standardizacija', 'z = (x − μ) / σ', 'μ i σ samo iz treninga'],
      ['Robusno skaliranje', 'x′ = (x − medijana) / IQR', 'otpornije na ekstremne vrednosti']
    ],
    note: 'Tvrdnja da skalirane vrednosti imaju sredinu 0 i devijaciju 1 važi samo na trening skupu na kome su μ i σ izračunati. Na test skupu te veličine po pravilu odstupaju.',
    exampleIntro: ['Raspon cena na trening skupu je od 80 do 120, a u test periodu pojavljuje se cena 130.'],
    guided: [
      ['Primenite min-maks sa trening parametrima.', 'Dobijamo x′ = (130 − 80) / (120 − 80) = 1,25, čime vrednost jasno signalizira izlazak iznad trening maksimuma.'],
      ['Uočite grešku curenja.', 'Kada bi se maksimum računao na celom skupu (80 do 130), test cena bi dobila tačno 1, ali je u trenutku treninga cena 130 bila nepoznata.'],
      ['Proverite standardizaciju.', 'Uz trening parametre μ = 100 i σ = 10, cena 130 daje z = 3, što upozorava da je opažanje daleko izvan dotadašnjeg iskustva modela.'],
      ['Sačuvajte parametre treninga.', 'Sve transformacije čuvaju se zajedno sa modelom i primenjuju na buduće podatke bez ponovnog računanja.']
    ],
    experiment: [
      'Postavite kraj trening perioda na dan 100 uz transformaciju Min-maks i zapišite najveću skaliranu vrednost u testu i broj test tačaka izvan [0, 1]. Zatim uključite opciju „Parametri izračunati na celoj seriji (pogrešno)“ i proverite kako se te dve vrednosti menjaju.'
    ],
    practice: [
      "Kod serija cena sa dugoročnim trendom skaliranje nivoa gotovo uvek dovodi do izlaska budućih vrednosti iz trening opsega. Zbog toga se skaliraju prinosi, odnosi cene i pokretnog proseka ili se parametri računaju u pokretnom prozoru poslednjih N dana."
    ]
  },
  'p3-pca': {
    theory: [
      "Kada više atributa prenosi gotovo istu informaciju, poput nekoliko pokretnih proseka iste cene, model postaje redundantan i nestabilan. Redukcija dimenzionalnosti sažima podatke uz očuvanje najvećeg dela varijabilnosti.",
      "Izbor atributa (feature selection) zadržava podskup izvornih promenljivih kroz metode filtriranja, omotača (wrapper) ili ugrađene metode. Ekstrakcija atributa (feature extraction), poput analize glavnih komponenti (PCA), stvara nove ortogonalne promenljive kao linearne kombinacije postojećih.",
      "PCA pronalazi međusobno nekorelisane pravce (glavne komponente) koji redom objašnjavaju najveći udeo varijanse podataka. Udeo j-te komponente iznosi λⱼ / Σλ. Nekorelisanost komponenti pritom sama po sebi ne podrazumeva statističku nezavisnost.",
      "Pošto PCA meri varijansu, izrazito je osetljiva na jedinice merenja, pa atribut sa najvećim brojevima preuzima prvu komponentu ako podaci nisu standardizovani. Kao i kod skaliranja, sredine, devijacije i sopstveni vektori PCA uče se isključivo na trening skupu."
    ],
    formulas: [
      ['Kovarijaciona matrica', 'Σ = (1 / (n − 1)) XᵀX', 'X je centrirana matrica trening podataka'],
      ['Glavne komponente', 'Σ vⱼ = λⱼ vⱼ,  PCⱼ = X vⱼ'],
      ['Objašnjena varijansa', 'udeoⱼ = λⱼ / Σₖ λₖ', 'za 2 standardizovana atributa važi λ = 1 ± |r|']
    ],
    exampleIntro: [
      "Dva standardizovana atributa imaju korelaciju r = 0,8."
    ],
    guided: [
      ['Izračunajte sopstvene vrednosti korelacione matrice.', 'Matrica sa jedinicama na dijagonali i 0,8 van dijagonale ima sopstvene vrednosti λ₁ = 1,8 i λ₂ = 0,2.'],
      ['Odredite udeo prve komponente.', 'PC1 u pravcu (1, 1)/√2 objašnjava 1,8 / 2 = 90% ukupne varijanse i predstavlja zajednički nivo oba atributa.'],
      ['Protumačite drugu komponentu.', 'PC2 u pravcu (1, −1)/√2 objašnjava preostalih 10% i opisuje razliku između atributa.'],
      ['Ocenite kompromis redukcije.', 'Zadržavanjem samo PC1 dva atributa svodimo na jedan uz gubitak 10% varijanse.']
    ],
    experiment: [
      'Postavite korelaciju atributa na 0,9 i jedinicu drugog atributa na „100 × veća“ bez standardizacije, pa zapišite udeo varijanse koji objašnjava PC1 i ugao PC1. Zatim uključite „Standardizujte atribute pre PCA“ i uporedite novi udeo PC1 i ugao PC1.'
    ],
    practice: [
      'U finansijama PCA nad prinosima više akcija najčešće izdvaja zajednički tržišni faktor kao prvu komponentu i sektorske razlike kao naredne, dok kod krive prinosa prve tri komponente opisuju nivo, nagib i zakrivljenost. Komponente uvek treba tumačiti preko njihovih opterećenja, a fitovanje sprovesti samo na treningu.'
    ]
  }
});

/* ===== Simulacije ===== */

/* P3 · Nedostajuće vrednosti u vremenskoj seriji */
stepWidgets.nedostajuci = {
  render: key => pgShell(key, 'Popunjavanje praznina u seriji cena', 'nedostajući podaci', [
    ['select', 'method', 'Metod', [['ffill', 'Prenos prethodne vrednosti (forward fill)'], ['bfill', 'Prenos naredne vrednosti (backward fill)'], ['linear', 'Linearna interpolacija'], ['mean', 'Prosek cele serije'], ['median', 'Medijana cele serije'], ['drop', 'Brisanje redova']], 'ffill'],
    ['select', 'pattern', 'Obrazac nedostajanja', [['mcar', 'Nasumično (MCAR)'], ['block', 'Blok od 6 uzastopnih dana'], ['mnar', 'Nedostaju dani velikih padova (MNAR)']], 'mcar'],
    ['range', 'share', 'Udeo nedostajućih', 0.05, 0.3, 0.05, 0.1, 'pct']
  ], `<canvas class="ta-canvas" data-c aria-label="Serija sa popunjenim vrednostima"></canvas>
     ${pgLegend([['Stvarna (skrivena) serija', '#cfdbe4'], ['Opaženo', pgPalette.a], ['Popunjeno', pgPalette.gold]])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(31), n = 80; let p = 100;
    const truth = Array.from({length: n}, () => (p *= 1 + 0.012 * pgNormal(rng)));
    const rets = truth.map((v, i) => i ? v / truth[i - 1] - 1 : 0);
    const missing = new Set(), k = Math.round(n * s.share);
    if (s.pattern === 'block') for (let i = 0; i < Math.min(6, k); i++) missing.add(40 + i);
    else if (s.pattern === 'mnar') rets.map((r, i) => [r, i]).filter(([, i]) => i > 0 && i < n - 1).sort((a, b) => a[0] - b[0]).slice(0, k).forEach(([, i]) => missing.add(i));
    else { const r2 = pgRng(77); while (missing.size < k) { const i = 1 + Math.floor(r2() * (n - 2)); missing.add(i); } }
    const obs = truth.map((v, i) => missing.has(i) ? null : v);
    const known = obs.filter(v => v !== null);
    const filled = obs.map((v, i) => {
      if (v !== null) return v;
      if (s.method === 'drop') return null;
      if (s.method === 'mean') return pgMean(known);
      if (s.method === 'median') return pgMedian(known);
      let a = i - 1; while (a >= 0 && obs[a] === null) a--;
      let b = i + 1; while (b < n && obs[b] === null) b++;
      if (s.method === 'ffill') return a >= 0 ? obs[a] : obs[b];
      if (s.method === 'bfill') return b < n ? obs[b] : obs[a];
      if (a < 0) return obs[b]; if (b >= n) return obs[a];
      return obs[a] + (obs[b] - obs[a]) * (i - a) / (b - a);
    });
    const errs = [...missing].map(i => filled[i] === null ? null : filled[i] - truth[i]).filter(v => v !== null);
    const rmse = errs.length ? Math.sqrt(pgMean(errs.map(e => e * e))) : NaN;
    const usesFuture = ['bfill', 'linear', 'mean', 'median'].includes(s.method);
    const fr = filled.map((v, i) => i && v !== null && filled[i - 1] !== null ? v / filled[i - 1] - 1 : null).filter(v => v !== null);
    pgChart(root.querySelector('[data-c]'), {height: 280, n, panels: [{label: 'Cena', lines: [
      {values: truth, color: '#cfdbe4', width: 3}, {values: filled, color: pgPalette.a, width: 1.6, dots: i => missing.has(i) && filled[i] !== null}
    ]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Nedostaje', missing.size + ' od ' + n], ['RMSE popune', pgFix(rmse, 3)],
      ['Volatilnost stvarna', pgPct(pgStd(rets.slice(1)), 2)], ['Volatilnost posle popune', pgPct(pgStd(fr), 2)],
      ['Koristi buduće podatke?', usesFuture ? 'Da, curenje' : 'Ne', usesFuture ? 'neg' : 'pos']
    ]) + `<p class="ta-feedback">${s.method === 'ffill' ? 'Prenos prethodne vrednosti koristi samo prošlost, ali pravi ravne dane sa prinosom 0, što veštački smanjuje volatilnost, a sledeći stvarni dan dobija ceo nagomilani skok.' :
      s.method === 'linear' ? 'Interpolacija daje najmanju grešku na istorijskom grafikonu, ali u trenutku praznine desna tačka još nije postojala, pa bi njeno korišćenje u backtestu značilo curenje informacija iz budućnosti.' :
      s.method === 'bfill' ? 'Prenos naredne vrednosti direktno ugrađuje budućnost u prošlost, što je u istorijskoj simulaciji strategije nedopustivo.' :
      s.method === 'drop' ? 'Brisanje redova je opravdano samo kada je nedostajanje malo i slučajno (MCAR). U seriji cena brisanje spaja dva udaljena dana u jedan prividni prinos.' :
      'Prosek ili medijana cele serije zanemaruju redosled i trend, pa popunjena tačka može biti daleko od susednih cena, a pritom se računa iz celog uzorka, uključujući i budućnost.'}${s.pattern === 'mnar' ? ' Kod MNAR obrasca nedostaju upravo dani velikih padova, pa svaka popuna potcenjuje rizik, jer je mehanizam nedostajanja vezan za samu vrednost.' : ''}</p>`;
  })
};

/* P3 · Skaliranje bez curenja */
stepWidgets.skaliranje = {
  render: key => pgShell(key, 'Normalizacija i standardizacija na treningu i testu', 'skaliranje', [
    ['select', 'method', 'Transformacija', [['mm', 'Min-maks'], ['z', 'Z-skor (standardizacija)'], ['robust', 'Robusno (medijana i IQR)'], ['max', 'Deljenje maksimumom']], 'mm'],
    ['range', 'split', 'Kraj trening perioda (dan)', 60, 160, 5, 120, 'raw'],
    ['check', 'leak', 'Parametri izračunati na celoj seriji (pogrešno)', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Skalirana serija"></canvas>
     ${pgLegend([['Skalirana serija', pgPalette.a], ['Trening period (osenčeno)', 'rgba(14,219,172,.35)']])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(41), n = 200; let p = 80;
    const xs = Array.from({length: n}, (_, t) => (p = p * (1 + 0.004 + 0.015 * pgNormal(rng)) + (t > 150 ? 0.25 : 0)));
    const fit = s.leak ? xs : xs.slice(0, s.split);
    const mn = Math.min(...fit), mx = Math.max(...fit), m = pgMean(fit), sd = pgStd(fit), med = pgMedian(fit), iqr = pgQuantile(fit, 0.75) - pgQuantile(fit, 0.25);
    const f = x => s.method === 'mm' ? (x - mn) / (mx - mn) : s.method === 'z' ? (x - m) / sd : s.method === 'robust' ? (x - med) / iqr : x / mx;
    const scaled = xs.map(f), test = scaled.slice(s.split);
    const outside = s.method === 'mm' || s.method === 'max' ? test.filter(v => v > 1 || v < 0).length : test.filter(v => Math.abs(v) > 3).length;
    const guides = s.method === 'mm' ? [{y: 0}, {y: 1, label: '1'}] : s.method === 'max' ? [{y: 1, label: '1'}] : [{y: 0}, {y: 3, label: '+3'}, {y: -3, label: '−3'}];
    pgChart(root.querySelector('[data-c]'), {height: 280, n, shade: {from: 0, to: s.split - 1}, panels: [{label: 'Skalirana vrednost', lines: [{values: scaled, color: pgPalette.a}], hlines: guides}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Parametri iz', s.leak ? 'cele serije (curenje!)' : 'samo treninga', s.leak ? 'neg' : 'pos'],
      ['min / max', pgFix(mn, 1) + ' / ' + pgFix(mx, 1)], ['μ / σ', pgFix(m, 1) + ' / ' + pgFix(sd, 1)],
      ['Max skalirano u testu', pgFix(Math.max(...test), 2)],
      [s.method === 'z' || s.method === 'robust' ? 'Test tačaka |z| > 3' : 'Test tačaka izvan [0, 1]', String(outside)]
    ]) + `<p class="ta-feedback">${s.leak ? 'Kada min, max, μ i σ računamo na celoj seriji, trening unapred poznaje buduće ekstreme, pa test izgleda uredno ograničen, a model dobija informaciju koju u realnom vremenu ne bi imao.' : 'Parametre učimo samo na treningu i istu formulu primenjujemo na test. Ako cena u testu nadmaši raniji maksimum, skalirana vrednost prelazi 1, što je ispravan signal da smo izvan iskustva modela, a ne greška.'} Kod rastućih serija cena bolje je skalirati prinose nego nivoe.</p>`;
  })
};

/* P3 · Detekcija i tretman outliera */
stepWidgets.outlieri = {
  render: key => pgShell(key, 'IQR, z-skor i robusni z (MAD)', 'ekstremne vrednosti', [
    ['range', 'k', 'IQR množilac k', 1, 3, 0.25, 1.5, 'raw'],
    ['range', 'zt', 'Prag |z|', 2, 4, 0.25, 3, 'raw'],
    ['range', 'ext', 'Broj ekstremnih tačaka', 0, 8, 1, 3, 'raw'],
    ['select', 'treat', 'Tretman', [['keep', 'Zadrži'], ['wins', 'Winsorizacija na ograde IQR'], ['drop', 'Ukloni označene']], 'keep']
  ], `<canvas class="ta-canvas" data-c aria-label="Tačke i oznake outliera"></canvas>
     ${pgLegend([['Obična tačka', '#9cc3de'], ['Označeno IQR pravilom', pgPalette.down], ['Ograde Q1 − k·IQR i Q3 + k·IQR', pgPalette.a]])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(52), base = Array.from({length: 60}, () => 20 + 2.5 * pgNormal(rng));
    const xs = [...base]; for (let i = 0; i < s.ext; i++) xs[5 + i * 7] = 34 + i * 3 * (i % 2 ? -1 : 1) * (i % 3 ? 1 : -1);
    const q1 = pgQuantile(xs, 0.25), q3 = pgQuantile(xs, 0.75), iqr = q3 - q1, lo = q1 - s.k * iqr, hi = q3 + s.k * iqr;
    const m = pgMean(xs), sd = pgStd(xs), med = pgMedian(xs), mad = pgMedian(xs.map(x => Math.abs(x - med)));
    const fI = xs.map(x => x < lo || x > hi), fZ = xs.map(x => Math.abs((x - m) / sd) > s.zt), fM = xs.map(x => Math.abs(0.6745 * (x - med) / mad) > 3.5);
    const treated = s.treat === 'wins' ? xs.map(x => Math.min(hi, Math.max(lo, x))) : s.treat === 'drop' ? xs.filter((_, i) => !fI[i]) : xs;
    pgChart(root.querySelector('[data-c]'), {height: 260, n: xs.length, panels: [{label: 'Vrednost', hlines: [{y: lo, color: pgPalette.a}, {y: hi, color: pgPalette.a}],
      markers: xs.map((x, i) => ({i, y: x, type: 'dot', color: fI[i] ? pgPalette.down : '#9cc3de', r: fI[i] ? 5 : 3.5}))}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['IQR označava', String(fI.filter(Boolean).length)], ['z-skor označava', String(fZ.filter(Boolean).length)], ['Robusni z (MAD) označava', String(fM.filter(Boolean).length)],
      ['Sredina pre / posle', pgFix(m, 2) + ' / ' + pgFix(pgMean(treated), 2)], ['s pre / posle', pgFix(sd, 2) + ' / ' + pgFix(pgStd(treated), 2)]
    ]) + `<p class="ta-feedback">Z-skor koristi sredinu i standardnu devijaciju koje su i same pod uticajem ekstrema, pa dolazi do efekta maskiranja kod koga s raste sa brojem outliera, a z-skor ih sve teže otkriva. Medijana i MAD, nasuprot tome, ostaju stabilni. Označena vrednost je signal da treba proveriti izvor podataka, a ne dokaz greške.</p>`;
  })
};

/* P3 · PCA na dva atributa */
stepWidgets.pca = {
  render: key => pgShell(key, 'Glavne komponente dva korelisana atributa', 'redukcija dimenzionalnosti', [
    ['range', 'rho', 'Korelacija atributa', -0.95, 0.95, 0.05, 0.8, 'raw'],
    ['select', 'scale', 'Jedinica drugog atributa', [[1, 'Ista skala'], [10, '10 × veća'], [100, '100 × veća']], 1],
    ['check', 'std', 'Standardizujte atribute pre PCA', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Dijagram rasipanja i pravac PC1"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(64), n = 150;
    let xs = [], ys = [];
    for (let i = 0; i < n; i++) { const a = pgNormal(rng), b = pgNormal(rng); xs.push(a); ys.push((s.rho * a + Math.sqrt(1 - s.rho ** 2) * b) * s.scale); }
    if (s.std) { const mx = pgMean(xs), sx = pgStd(xs), my = pgMean(ys), sy = pgStd(ys); xs = xs.map(x => (x - mx) / sx); ys = ys.map(y => (y - my) / sy); }
    const mx = pgMean(xs), my = pgMean(ys);
    const cxx = pgSum(xs.map(x => (x - mx) ** 2)) / (n - 1), cyy = pgSum(ys.map(y => (y - my) ** 2)) / (n - 1), cxy = pgSum(xs.map((x, i) => (x - mx) * (ys[i] - my))) / (n - 1);
    const tr = cxx + cyy, det = cxx * cyy - cxy ** 2, l1 = tr / 2 + Math.sqrt(tr ** 2 / 4 - det), l2 = tr - l1;
    const vx = cxy !== 0 ? l1 - cyy : (cxx >= cyy ? 1 : 0), vy = cxy !== 0 ? cxy : (cxx >= cyy ? 0 : 1);
    const angle = Math.atan2(vy, vx) * 180 / Math.PI;
    const canvas = root.querySelector('[data-c]');
    pgScatter(canvas, xs, ys, {height: 300, xName: 'Atribut 1', yName: 'Atribut 2', pointTitle: i => 'Opservacija ' + (i + 1)});
    const ctx = canvas.getContext('2d');
    const w = canvas.clientWidth, h = 300, left = 48, right = w - 12, top = 8, bottom = h - 28;
    const xmin = Math.min(...xs), xmax = Math.max(...xs), ymin = Math.min(...ys), ymax = Math.max(...ys);
    const X = v => left + (v - xmin) / ((xmax - xmin) || 1) * (right - left), Y = v => bottom - (v - ymin) / ((ymax - ymin) || 1) * (bottom - top);
    const len = Math.hypot(vx, vy) || 1, t = 3 * Math.sqrt(l1);
    ctx.strokeStyle = pgPalette.b; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(X(mx - vx / len * t), Y(my - vy / len * t)); ctx.lineTo(X(mx + vx / len * t), Y(my + vy / len * t)); ctx.stroke();
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['λ₁ / λ₂', pgFix(l1, 3) + ' / ' + pgFix(l2, 3)], ['PC1 objašnjava', pgPct(l1 / tr, 1)], ['Ugao PC1', pgFix(angle, 1) + '°'],
      ['Pirsonov r', pgFix(pgPearson(xs, ys), 3)]
    ]) + `<p class="ta-feedback">Ucrtana prava linija predstavlja pravac prve glavne komponente PC1. ${!s.std && s.scale > 1 ? 'Bez standardizacije drugi atribut ima znatno veću varijansu samo zbog izbora jedinica, pa PC1 gotovo poklapa njegovu osu i prividno objašnjava skoro svu varijansu.' : 'Za standardizovane atribute PC1 leži na dijagonali (45° ili −45°), a objašnjeni udeo varijanse iznosi (1 + |r|) / 2.'}</p>`;
  })
};

/* ===== Dopune, primeri i slučajevi iz prakse ===== */
Object.assign(dopuna, {
  'p3-nedostajuci': {
    primer: {
      naslov: 'Interpolacija i curenje informacija',
      uvod: 'Cena zatvaranja u utorak nedostaje, a poznato je da je u ponedeljak bila 100, a u sredu 110.',
      koraci: [
        'Popunjavanje prethodnom vrednošću daje 100 za utorak, što je vrednost koja je u utorak zaista bila poznata.',
        'Linearna interpolacija daje 105, što je bliže stvarnoj vrednosti, ali koristi cenu iz srede koja u utorak još nije postojala.',
        'Strategija koja u utorak kupuje kada cena poraste iznad 104 dobila bi signal koji u stvarnom vremenu nije postojao.',
        'Za opis istorije interpolacija je prihvatljiva, ali za simulaciju odluka treba koristiti samo vrednosti poznate do trenutka t.'
      ],
      zakljucak: 'Izbor metoda popunjavanja zavisi od svrhe analize, a ne samo od najmanjeg RMSE.'
    },
    citanje: [
      'Grafikon prikazuje stvarnu (skrivenu) seriju, opažene tačke i popunjene vrednosti, pa odmah vidite koliko popuna odstupa od stvarnog kretanja.',
      'Uporedite RMSE popune, volatilnost posle popune i oznaku korišćenja budućih podataka za različite metode.',
      'Izaberite MNAR obrazac u kome nedostaju dani velikih padova i uočite da popuna potcenjuje stvarnu volatilnost.'
    ]
  },
  'p3-outlieri': {
    primer: {
      naslov: 'Maskiranje kod z-skora',
      uvod: 'Serija ima 20 vrednosti oko 10, uz dve ekstremne vrednosti 40 i 42.',
      koraci: [
        'Sredina je zbog ekstrema pomerena na oko 13, a standardna devijacija naduvana na oko 9.',
        'Z-skor za 40 iznosi (40 − 13) / 9 ≈ 3, pa je jedva na granici, dok za 42 iznosi oko 3,2.',
        'Da je postojala samo jedna ekstremna vrednost, njen z-skor bio bi veći od 4, pa druga ekstremna tačka delimično maskira prvu.',
        'Medijana iznosi 10, a MAD oko 1, pa robusni z-skor za 40 iznosi približno 20 i jasno izdvaja obe tačke.'
      ],
      zakljucak: 'Kada postoji više ekstremnih vrednosti, oslonite se na IQR pravilo ili robusni z-skor zasnovan na medijani i MAD.'
    },
    citanje: [
      'Grafikon prikazuje tačke uzorka, označene ekstreme po IQR pravilu i gornju i donju ogradu, dok brojači ispod porede IQR, z-skor i robusni z (MAD).',
      'Povećavajte broj ekstremnih tačaka i pratite kako klasični z-skor usled maskiranja otkriva sve manji udeo ekstrema.',
      'Promenite tretman u winsorizaciju i uporedite promenu sredine i standardne devijacije bez brisanja opažanja.'
    ]
  },
  'p3-skaliranje': {
    primer: {
      naslov: 'Curenje kroz standardizaciju',
      uvod: 'Trening period ima prosečnu cenu 100 i standardnu devijaciju 5, a u test periodu cena raste na 130.',
      koraci: [
        'Ispravno skalirana test cena iznosi z = (130 − 100) / 5 = 6 i jasno pokazuje da je cena izašla daleko iz istorijskog raspona.',
        'Ako bi mešanje treninga i testa dalo sredinu 110 i devijaciju 13, ista cena bi dobila z ≈ 1,54.',
        'Model treniran na tako skaliranim podacima dobija informaciju iz budućnosti ugrađenu u parametre transformacije.',
        'Na takav rezultat ne možemo se osloniti kao na nezavisnu proveru.'
      ],
      zakljucak: 'Sve što se uči iz podataka, uključujući parametre pripreme, uči se isključivo na trening skupu.'
    },
    citanje: [
      'Osenčeni deo grafikona predstavlja trening period, a ostatak test period, dok linija prikazuje skaliranu seriju.',
      'Kod ispravnog postupka vrednosti u testu izlaze iznad 1 ili izvan opsega treninga, što je ispravan signal novih tržišnih uslova.',
      'Uključite opciju računanja parametara na celoj seriji i uočite kako test vrednosti veštački ostaju unutar granica.'
    ]
  },
  'p3-pca': {
    primer: {
      naslov: 'Tri sektorska indeksa',
      uvod: 'Analizirate dnevne prinose tri sektorska indeksa čije su međusobne korelacije oko 0,7.',
      koraci: [
        'Sopstvene vrednosti korelacione matrice iznose približno 2,4, 0,3 i 0,3.',
        'Prva komponenta objašnjava 2,4 / 3 = 80% varijanse i ima približno jednake težine na sva tri indeksa, pa predstavlja zajedničko kretanje tržišta.',
        'Druga i treća komponenta zajedno objašnjavaju 20% i opisuju relativno kretanje sektora jednog prema drugom.',
        'Ako vas zanima samo tržišni faktor, jedna komponenta zamenjuje tri atributa uz gubitak 20% varijanse.'
      ],
      zakljucak: 'PCA je najkorisnija kada su atributi jako korelisani, ali značenje komponenti uvek proveravajte preko njihovih težina.'
    },
    citanje: [
      'Tačke prikazuju opservacije dva atributa, a ucrtana prava predstavlja prvu glavnu komponentu PC1, čiji su ugao i udeo varijanse dati u očitavanju.',
      'Povećajte skalu drugog atributa bez standardizacije i uočite kako se pravac PC1 okreće ka njegovoj osi zbog samih jedinica merenja.',
      'Uključite standardizaciju i proverite da se ugao PC1 vraća na 45°, čime oba atributa dobijaju jednaku težinu.'
    ]
  },
  'termin-3': {
    teorija: [
      'Python vežba iz pretprocesiranja sprovodi ceo postupak pripreme na jednoj seriji. Najpre se popunjavaju praznine, zatim se serija hronološki deli na trening i test, i na kraju se transformacije uče na treningu i primenjuju na test. U pandas biblioteci to odgovara metodama ffill ili interpolate, zatim podeli po indeksu i na kraju ručnom računanju parametara na trening delu.',
      'Važno je da se redosled koraka poštuje, jer zamena redosleda, na primer skaliranje pre podele, unosi curenje informacija koje se kasnije teško otkriva.'
    ],
    formule: [
      ['Hronološka podela', 'trening = {t ≤ T}, test = {t > T}'],
      ['Primena na test', 'x′_test = (x_test − min_tr) / (max_tr − min_tr)']
    ],
    primer: {
      naslov: 'Redosled koraka',
      koraci: [
        'Serija ima 300 dana, a granica treninga je dan 200.',
        'Praznine se popunjavaju prethodnom vrednošću, pa nijedna popuna ne koristi buduće dane.',
        'Minimum i maksimum računaju se samo na danima od 1 do 200, na primer 80 i 120.',
        'Dan 250 sa cenom 126 dobija skaliranu vrednost (126 − 80) / 40 = 1,15, što je ispravno, jer je cena iznad istorijskog maksimuma.'
      ]
    },
    citanje: [
      'Tabela pokazuje za svaku popunjenu sesiju kada je vrednost postala poznata, pa odmah vidite da li metod koristi budućnost.',
      'Grafikon skalirane serije pokazuje trening i test deo. Vrednosti iznad 1 u testu nisu greška, već signal da je cena izašla iz raspona treninga.',
      'Pomerajte granicu treninga i pratite kako se menjaju minimum, maksimum i broj test vrednosti izvan intervala.'
    ]
  }
});

Object.assign(praksaSlucaj, {
  'p3-nedostajuci': {
    naslov: 'Interpolacija koja je „predvidela“ budućnost',
    situacija: 'U seriji nedostaju pojedini dani, pa ih analitičar popunjava linearnom interpolacijom i zatim na istoj seriji testira strategiju.',
    vizual: {
      tip: 'stubovi', jedinica: '% godišnje',
      stavke: [
        {oznaka: 'Test uz interpolaciju', vrednost: 14, uloga: 'greska'},
        {oznaka: 'Test uz prethodnu vrednost', vrednost: 6, uloga: 'ispravno'},
        {oznaka: 'Stvarno trgovanje', vrednost: 5.5, uloga: 'osnova'}
      ],
      opis: 'Interpolacija koristi cenu koja će tek biti objavljena, pa test izgleda mnogo bolje od stvarnosti.'
    },
    greska: {naslov: 'Popuna koja koristi budući podatak', tekst: 'Vrednost za utorak izračunata je iz cene u sredu, pa signal u utorak već zna smer kretanja.'},
    ispravno: {naslov: 'Popuna samo poznatim podacima', tekst: 'Za računanje signala koristi se poslednja poznata vrednost, a interpolacija se ostavlja za opisne grafikone istorije.'},
    pouka: 'Metod popunjavanja birajte prema tome šta je u trenutku odluke zaista bilo poznato.'
  },
  'p3-outlieri': {
    naslov: 'Brisanje ekstremnih dana iz istorije prinosa',
    situacija: 'Pri čišćenju podataka analitičar uklanja sve dane sa |z| > 3, uključujući i stvarne padove tržišta, a zatim računa VaR.',
    vizual: {
      tip: 'stubovi', jedinica: '% dnevno',
      stavke: [
        {oznaka: 'VaR 99% posle brisanja ekstrema', vrednost: 2.8, uloga: 'greska'},
        {oznaka: 'VaR 99% sa stvarnim ekstremima', vrednost: 4.6, uloga: 'ispravno'}
      ],
      opis: 'Uklanjanjem stvarnih padova procena najvećeg uobičajenog gubitka smanjuje se za skoro trećinu.'
    },
    greska: {naslov: 'Svaki ekstrem tretiran kao greška', tekst: 'Brišu se i dani velikih padova, iako su to stvarni događaji, pa se rizik prikazuje manjim nego što jeste.'},
    ispravno: {naslov: 'Razlikovanje grešaka i stvarnih događaja', tekst: 'Svaki ekstrem se proverava u izvoru, greške se ispravljaju, a stvarni ekstremi ostaju u podacima ili se, kod modela osetljivih na njih, winsorizuju uz napomenu.'},
    pouka: 'Ekstremna vrednost nije sinonim za grešku, a u finansijama su ekstremi često najvažniji podaci.'
  },
  'p3-skaliranje': {
    naslov: 'Model koji je na testu bio predobar',
    situacija: 'Model za predviđanje smera cene pre podele podataka standardizuje sve atribute na celom skupu, pa na testu postiže tačnost od 64%.',
    vizual: {
      tip: 'stubovi', jedinica: '% tačnih',
      stavke: [
        {oznaka: 'Test · skaliranje na celom skupu', vrednost: 64, uloga: 'greska'},
        {oznaka: 'Test · skaliranje samo na treningu', vrednost: 52, uloga: 'ispravno'},
        {oznaka: 'Stvarni rad modela', vrednost: 51, uloga: 'osnova'}
      ],
      opis: 'Parametri skaliranja izračunati na celom skupu nose informaciju iz test perioda.'
    },
    greska: {naslov: 'Priprema podataka pre podele', tekst: 'Sredina i devijacija uključuju test period, pa model indirektno zna kuda će se cene kretati.'},
    ispravno: {naslov: 'Parametri samo sa treninga', tekst: 'Podaci se najpre dele hronološki, a parametri skaliranja računaju se na treningu i nepromenjeni primenjuju na test.'},
    pouka: 'Sve što se uči, uključujući i parametre pripreme, uči se samo na podacima iz prošlosti.'
  },
  'p3-pca': {
    naslov: 'PCA koju je „preuzeo“ obim trgovanja',
    situacija: 'Analitičar primenjuje PCA na dnevni prinos u procentima i obim trgovanja u komadima, bez standardizacije.',
    vizual: {
      tip: 'stubovi', jedinica: 'težina u PC1',
      stavke: [
        {oznaka: 'Obim · bez standardizacije', vrednost: 0.99, uloga: 'greska'},
        {oznaka: 'Prinos · bez standardizacije', vrednost: 0.02, uloga: 'greska'},
        {oznaka: 'Obim · standardizovano', vrednost: 0.71, uloga: 'ispravno'},
        {oznaka: 'Prinos · standardizovano', vrednost: 0.7, uloga: 'ispravno'}
      ],
      opis: 'Bez standardizacije prva komponenta gotovo u potpunosti prati atribut sa najvećim brojevima.'
    },
    greska: {naslov: 'Atributi u različitim jedinicama', tekst: 'Varijansa obima u komadima je milionima puta veća od varijanse prinosa, pa PCA otkriva samo obim.'},
    ispravno: {naslov: 'Standardizacija pre PCA', tekst: 'Posle standardizacije svaki atribut ima jediničnu varijansu, pa komponente odražavaju stvarnu zajedničku strukturu podataka.'},
    pouka: 'PCA meri varijansu, pa je rezultat bez standardizacije posledica izbora jedinica, a ne odnosa među atributima.'
  },
  'termin-3': {
    naslov: 'Test koji nikada ne izlazi iz raspona',
    situacija: 'U Python kodu min-max skaliranje je urađeno pre podele na trening i test, pa sve test vrednosti leže između 0 i 1.',
    vizual: {
      tip: 'stubovi', jedinica: 'najveća skalirana vrednost u testu',
      stavke: [
        {oznaka: 'Parametri sa cele serije', vrednost: 1, uloga: 'greska'},
        {oznaka: 'Parametri samo sa treninga', vrednost: 1.15, uloga: 'ispravno'}
      ],
      opis: 'Vrednost iznad 1 u testu je ispravan znak da je cena izašla iz raspona viđenog na treningu.'
    },
    greska: {naslov: 'Skaliranje pre podele', tekst: 'Maksimum je uzet iz test perioda, pa novi vrh cene izgleda kao nešto već viđeno.'},
    ispravno: {naslov: 'Podela, pa skaliranje', tekst: 'Najpre se popune praznine prošlim vrednostima, zatim se serija podeli, a minimum i maksimum računaju se samo na treningu.'},
    pouka: 'Redosled koraka pripreme je deo metode, a ne tehnički detalj.'
  }
});

Object.assign(praksaSlucaj2, {
  'p3-outlieri': {
    naslov: 'Akcija posle podele koja izgleda kao krah',
    situacija: 'Kompanija deli akciju u odnosu 1 prema 4, pa cena sa 400 prelazi na 100 dinara. Podaci koje analitičar preuzima nisu prilagođeni za podelu.',
    vizual: {
      tip: 'linije', jedinica: 'din.', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', ''],
      serije: [
        {ime: 'Neprilagođena cena', uloga: 'greska', vrednosti: [392, 398, 404, 400, 101, 103, 104, 106]},
        {ime: 'Cena prilagođena za podelu', uloga: 'ispravno', vrednosti: [98, 99.5, 101, 100, 101, 103, 104, 106]}
      ],
      oznake: [{i: 4, serija: 0, tekst: 'prividni pad −75%', uloga: 'greska'}],
      opis: 'Ista akcija u istim danima. Pad postoji samo u neprilagođenim podacima.'
    },
    greska: {naslov: 'Ekstrem kao stvaran događaj', tekst: 'Model vidi dnevni pad od 75% i procenjuje ogromnu volatilnost, a strategija praćenja trenda prodaje akciju koja zapravo raste.'},
    ispravno: {naslov: 'Provera korporativnih događaja', tekst: 'Svaku dnevnu promenu veću od 30% uporedite sa kalendarom podela i dividendi. Posle prilagođavanja serija je glatka, a rast se jasno vidi.'},
    tok: [
      {i: 4, naslov: 'Pre podele', tekst: 'Pre podele cena akcije raste sa 392 na 400 dinara.'},
      {i: 5, naslov: 'Dan podele', tekst: 'Neprilagođena serija pada na 101, pa bi ovaj dan, ako ga ne proverite, imao z vrednost veću od 20.'},
      {i: 8, naslov: 'Posle provere', tekst: 'Prilagođena serija pokazuje rast od 8% za osam dana. U Pythonu zato koristite kolonu prilagođene cene ili sami podelite cene pre podele faktorom podele.'}
    ]
  }
});

Object.assign(praksaTok, {
  'p3-nedostajuci': [
    {i: 1, naslov: 'Test sa interpolacijom', tekst: 'Interpolirani dani nose informaciju iz narednog dana, pa strategija deluje kao da unapred zna smer kretanja i ostvaruje 14% godišnje.'},
    {i: 2, naslov: 'Test bez budućih podataka', tekst: 'Kada se praznina popuni poslednjom poznatom cenom, koja je u tom trenutku zaista bila dostupna, rezultat pada na 6% godišnje.'},
    {i: 3, naslov: 'Stvarno trgovanje', tekst: 'U stvarnom trgovanju strategija ostvaruje 5,5%, što je vrlo blizu ispravnog testa. Zato u svakom testu proverite da li se neka vrednost računa iz podataka koji nastaju posle trenutka odluke.'}
  ],
  'p3-outlieri': [
    {i: 1, naslov: 'Posle brisanja', tekst: 'Ako se uklone svi dani kod kojih je |z| veće od 3, VaR na nivou od 99% iznosi 2,8% i rizik deluje umereno.'},
    {i: 2, naslov: 'Sa stvarnim ekstremima', tekst: 'Kada se stvarni padovi zadrže, VaR raste na 4,6%. Svaki ekstrem zato proverite u drugom izvoru, greške u podacima ispravite, a stvarne događaje ostavite u uzorku.'}
  ],
  'p3-skaliranje': [
    {i: 1, naslov: 'Rezultat koji zavarava', tekst: 'Kada se parametri skaliranja izračunaju na celom skupu podataka, model na testu postiže tačnost od 64%.'},
    {i: 2, naslov: 'Ispravan test', tekst: 'Kada se sredina i standardna devijacija računaju samo na trening skupu, tačnost na testu pada na 52%.'},
    {i: 3, naslov: 'Stvarni rad', tekst: 'U produkciji model postiže 51%, što potvrđuje da je ispravan test realna procena. U Pythonu to znači da se metoda fit poziva samo na treningu, a transform se zatim primenjuje na test.'}
  ],
  'p3-pca': [
    {i: 2, naslov: 'Bez standardizacije', tekst: 'Obim trgovanja ima težinu 0,99, a prinos samo 0,02 u prvoj komponenti, pa PCA praktično posmatra samo obim, jer je on izražen u mnogo većim brojevima.'},
    {i: 4, naslov: 'Sa standardizacijom', tekst: 'Posle standardizacije oba atributa dobijaju težinu oko 0,7, pa prva komponenta opisuje njihovu zajedničku varijaciju. Pre PCA zato uvek proverite jedinice merenja i standardizujte atribute.'}
  ],
  'termin-3': [
    {i: 1, naslov: 'Skaliranje pre podele', tekst: 'Najveća skalirana vrednost u testu je tačno 1, jer je maksimum uzet iz celog perioda, pa novi vrh cene modelu izgleda kao nešto već viđeno.'},
    {i: 2, naslov: 'Skaliranje posle podele', tekst: 'Kada se maksimum uzme samo iz treninga, najveća vrednost u testu iznosi 1,15 i jasno pokazuje da je cena izašla iz raspona treninga, a upravo tu informaciju model mora da dobije.'}
  ]
});

Object.assign(academicNotes, {
  'termin-3': [
    ['Šta zapravo nedostaje', 'Razlikujte neradni dan berze, nedostupan zapis i stvarnu nultu vrednost, jer svaki od ovih slučajeva zahteva drugačiji tretman. Pre popunjavanja nedostajućih vrednosti uskladite kalendar i vremensku zonu, a kod podele akcija proverite da li su cene otvaranja i zatvaranja prilagođene na istoj osnovi.'],
    ['Transformacije učimo na treningu', 'Min-max normalizacija i standardizacija koriste parametre izračunate isključivo na trening skupu, koji se zatim primenjuju na test skup, a isto važi i za smerove glavnih komponenti kod PCA. Ekstremna vrednost u test periodu može predstavljati stvaran tržišni događaj, pa pre izbacivanja proverite da li se radi o grešci u podacima ili o sastavnom delu rizika.']
  ]
});

Object.assign(appliedNotes, {
  'termin-3': [
    ['Od sirovih atributa do dobro definisanih ulaza', [
      'Datum i vremenska zona određuju redosled podataka. Cena i obim trgovanja su brojevi sa jedinicom mere, sektor je nominalna kategorija, a kreditni rejting ima prirodan redosled. Ako model zahteva numeričke ulaze, sektor predstavite binarnim kolonama, a rejting možete kodirati rangom, uz svest da razmak između susednih ocena nema unapred poznato metričko značenje.',
      'Prvi korak je razumeti zašto podatak nedostaje. Kod mehanizma MCAR nedostajanje je nezavisno i od opaženih i od neopaženih podataka, kod MAR se može objasniti opaženim atributima, a kod MNAR zavisi od same neopažene vrednosti ili njenog uzroka. Ako cene nedostaju zbog prekida trgovanja upravo u stresnim danima, prosto brisanje takvih redova veštački ulepšava procenu rizika. U tabelarnim podacima svoje mesto imaju medijana po grupi, imputacija preko najbližih suseda i višestruka imputacija, dok u vremenskim serijama treba razmotriti poslednju poznatu vrednost, vrednost iz istog perioda prethodnog ciklusa ili model stanja kao što je Kalmanov filter.',
      'Za nedostajuće podatke na raspolaganju su brisanje, zamena medijanom, popunjavanje poslednjom poznatom vrednošću i interpolacija, a izbor zavisi od toga da li opisujete završenu istoriju ili računate signal u trenutku odluke, jer interpolacija koristi buduću vrednost. Obim trgovanja deset puta veći od medijane prvo uporedite sa objavama, promenama izvora podataka i korporativnim događajima. Pravilo tri standardne devijacije i interkvartilni raspon služe za pregled podataka, a uklanjanje, ograničavanje ili logaritmovanje ekstremnih vrednosti menja ono što model može da nauči.',
      'Agregacija kroz vreme formira novu sveću od prvog otvaranja O, najveće cene H, najmanje cene L, poslednjeg zatvaranja C i zbira obima V, dok agregacija atributa objedinjuje različite kriterijume u jednu ocenu. Ako likvidnost ima ocenu 0,8, profitabilnost 0,6, a njihove težine iznose 0,4 i 0,6, ponderisana ocena iznosi 0,68. Pre objedinjavanja uskladite skalu i smer poželjnosti, i imajte na umu da jako korelisani atributi mogu dvostruko nagraditi istu osobinu.',
      'Ponderisana suma dozvoljava da visoka ocena po jednom kriterijumu nadoknadi slabu ocenu po drugom. Ako zahtevate da i likvidnost i kvalitet podataka pređu određeni prag, minimum ili proizvod dovode do drugačije odluke, dok maksimum predstavlja pravilo po kome je dovoljno da jedan kriterijum bude jak. Ova ideja se dalje razvija kroz t-norme i t-konorme, Sugeno i Šokeov integral i logičku agregaciju. Pre izbora operatora proverite ograničenost rezultata, monotonost u odnosu na poželjne kriterijume i da li međusobna zavisnost kriterijuma menja smisao ocene.',
      'Selekcija atributa zadržava originalne promenljive, dok PCA formira nove promenljive kao linearne kombinacije postojećih. Najpre standardizujte atribute na trening skupu, izračunajte komponente, pogledajte udeo objašnjene varijanse, a zatim iste transformacije primenite na test skup. Prva komponenta često predstavlja zajedničko kretanje sredstava, ali njeno tumačenje treba proveriti preko težina i ponašanja komponente kroz vreme. Metode filtera rangiraju atribute pre obuke, metode omotača mere učinak modela na podskupovima atributa, a ugrađena selekcija odvija se tokom samog učenja. U svim slučajevima izbor se vrši isključivo na trening skupu.',
      'Isti redosled primenjuje se i na slike, gde se najpre čiste oznake i usklađuju dimenzije, zatim se skaliraju vrednosti piksela, a potom se proverava da li augmentacija čuva značenje klase. Kod grafikona rotacija može promeniti značenje vremenske ose. Ako rešavate problem klasifikacije sa retkim signalima, naduzorkovanje ili poduzorkovanje primenite isključivo unutar trening skupa, dok test skup zadržava originalnu učestalost klasa.'
    ]]
  ]
});
spojiTok();

/* Dopuna prema slajdovima predavanja 3 */
(function () {
  const n = koraci['p3-nedostajuci'], o = koraci['p3-outlieri'], pc = koraci['p3-pca'];
  if (n) n.theory = (n.theory || []).concat([
    "Identifikator (ID) je vrsta podatka koja ima jedinstvenu vrednost za svaki red, pa nije prediktor i ne ulazi u model. Tabelarni podaci popunjavaju se brisanjem (kada je nedostajanja malo i približno slučajno), medijanom za numeričke i modusom za kategorijske promenljive, medijanom po grupi sličnih redova (uz oprez da se ne iskoriste informacije iz test skupa) i naprednim metodama. Napredne metode su k najbližih suseda, iterativna imputacija, koja svaku kolonu sa nedostajućim vrednostima predviđa regresijom na ostale i ponavlja postupak do stabilizacije, i višestruka imputacija koja pravi više popunjenih skupova.",
    "Kod vremenskih serija redosled je važan. Prenos poslednje ili sledeće vrednosti (forward fill, backward fill) pogodan je samo kad se vrednost zaista ne menja. Linearna interpolacija spaja susedne poznate tačke pravom, a splajn (spline) glatkom krivom, koja može da prestreli iznad poznatih vrednosti. Sezonsko popunjavanje uzima vrednost iz istog perioda prethodnog ciklusa, kad sezonalnost ima smisla. Svaka interpolacija sme da koristi samo prošlost ako se popunjava serija koja se koristi za predviđanje."
  ]);
  if (o) o.theory = (o.theory || []).concat([
    "Pored histograma i box plot-a, ekstremi se uočavaju dijagramom rasturanja (scatter plot) dve promenljive i pregledom serije po vremenu. Ekstrem koji je stvaran i bitan za problem, na primer pad tržišta u martu 2020, ne sme se ukloniti samo zato što statistički izgleda neobično."
  ]);
  if (pc) pc.theory = (pc.theory || []).concat([
    "Izbor atributa (feature selection) ima tri porodice metoda. Metode filtriranja ocenjuju svaki atribut zasebno, na primer po korelaciji sa izlazom, i jeftine su, ali često slabije. Metode omotača (wrapper) isprobavaju podskupove atributa sa modelom, skuplje su i često bolje. Ugrađene metode (embedded) biraju atribute tokom treniranja, na primer regularizacijom koja koeficijente nevažnih atributa svodi na nulu.",
    "Kad jedna klasa ima mnogo manje primera od druge, balansiranje klasa radi se dupliranjem ili sintetizovanjem primera retke klase (oversampling) ili izbacivanjem dela primera česte klase (undersampling). Balansiranje se primenjuje samo na trening skup, inače test skup više ne odražava stvarnu učestalost klasa."
  ]);
})();
