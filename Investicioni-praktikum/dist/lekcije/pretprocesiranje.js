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
    ['select', 'method', 'Transformacija', [['mm', 'Min-maks na [0, 1]'], ['mm19', 'Min-maks na [0,1; 0,9]'], ['z', 'Z-skor (standardizacija)'], ['robust', 'Robusno (medijana i IQR)'], ['max', 'Deljenje maksimumom']], 'mm'],
    ['range', 'split', 'Kraj trening perioda (dan)', 60, 160, 5, 120, 'raw'],
    ['check', 'leak', 'Parametri izračunati na celoj seriji (pogrešno)', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Skalirana serija"></canvas>
     ${pgLegend([['Skalirana serija', pgPalette.a], ['Trening period (osenčeno)', 'rgba(47,134,196,.35)']])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(41), n = 200; let p = 80;
    const xs = Array.from({length: n}, (_, t) => (p = p * (1 + 0.004 + 0.015 * pgNormal(rng)) + (t > 150 ? 0.25 : 0)));
    const fit = s.leak ? xs : xs.slice(0, s.split);
    const mn = Math.min(...fit), mx = Math.max(...fit), m = pgMean(fit), sd = pgStd(fit), med = pgMedian(fit), iqr = pgQuantile(fit, 0.75) - pgQuantile(fit, 0.25);
    const f = x => s.method === 'mm' ? (x - mn) / (mx - mn) : s.method === 'mm19' ? 0.1 + 0.8 * (x - mn) / (mx - mn) : s.method === 'z' ? (x - m) / sd : s.method === 'robust' ? (x - med) / iqr : x / mx;
    const scaled = xs.map(f), test = scaled.slice(s.split);
    const outside = s.method === 'mm' || s.method === 'max' ? test.filter(v => v > 1 || v < 0).length : s.method === 'mm19' ? test.filter(v => v > 0.9 || v < 0.1).length : test.filter(v => Math.abs(v) > 3).length;
    const guides = s.method === 'mm19' ? [{y: 0.1, label: '0,1'}, {y: 0.9, label: '0,9'}] : s.method === 'mm' ? [{y: 0}, {y: 1, label: '1'}] : s.method === 'max' ? [{y: 1, label: '1'}] : [{y: 0}, {y: 3, label: '+3'}, {y: -3, label: '−3'}];
    pgChart(root.querySelector('[data-c]'), {height: 280, n, shade: {from: 0, to: s.split - 1}, panels: [{label: 'Skalirana vrednost', lines: [{values: scaled, color: pgPalette.a}], hlines: guides}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Parametri iz', s.leak ? 'cele serije (curenje!)' : 'samo treninga', s.leak ? 'neg' : 'pos'],
      ['min / max', pgFix(mn, 1) + ' / ' + pgFix(mx, 1)], ['μ / σ', pgFix(m, 1) + ' / ' + pgFix(sd, 1)],
      ['Max skalirano u testu', pgFix(Math.max(...test), 2)],
      [s.method === 'z' || s.method === 'robust' ? 'Test tačaka |z| > 3' : s.method === 'mm19' ? 'Test tačaka izvan [0,1; 0,9]' : 'Test tačaka izvan [0, 1]', String(outside)]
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
    naslov: 'Interpolacija koja „pogađa“ smer sledećeg dana',
    situacija: 'Na SPY od 2016. do novembra 2024. nasumično je obrisano 20% dana, a praznine su popunjene linearnom interpolacijom. Pravilo glasi da će sledeći dan biti u istom smeru kao današnja promena cene. Rezultat je prosek 300 nasumičnih izvlačenja, izmeren samo na popunjenim danima.',
    vizual: {
      tip: 'stubovi', jedinica: '% pogođenih smerova',
      stavke: [
        {oznaka: 'Interpolirane cene', vrednost: 72.4, uloga: 'greska'},
        {oznaka: 'Prave cene, isti dani', vrednost: 49.1, uloga: 'ispravno'}
      ],
      opis: 'Isto pravilo na istim danima pogađa smer u 49% slučajeva sa pravim cenama, a u 72% sa interpoliranim.'
    },
    greska: {naslov: 'Popuna iz susednih dana sa obe strane', tekst: 'Interpolirana cena današnjeg dana leži između jučerašnje i sutrašnje, pa današnja promena već nosi smer kretanja do sutra. Pravilo „zna“ ono što nije moglo da zna.'},
    ispravno: {naslov: 'Popuna samo prošlošću', tekst: 'Prenos poslednje poznate cene (ffill) u simulaciji odluka ne koristi nijedan podatak iz budućnosti. Interpolacija je dozvoljena samo za opis završene istorije.'},
    pouka: 'Rezultat od 72% na seriji u kojoj smer nije predvidiv (oko 49%) nije dokaz uspešnog pravila, već dokaz curenja informacija.'
  },
  'p3-outlieri': {
    naslov: 'Brisanje ekstremnih dana smanjuje VaR',
    situacija: 'Na dnevnim prinosima SPY od 2016. do novembra 2024. (2242 dana) uklonjena su 32 dana sa |z| > 3, a zatim je istorijski VaR na nivou 99% izračunat kao 1. percentil prinosa.',
    vizual: {
      tip: 'stubovi', jedinica: '% dnevnog gubitka',
      stavke: [
        {oznaka: 'VaR 99% posle brisanja', vrednost: 2.55, uloga: 'greska'},
        {oznaka: 'VaR 99% sa svim danima', vrednost: 3.28, uloga: 'ispravno'}
      ],
      opis: 'Brisanjem 32 dana od 2242 procena najvećeg uobičajenog gubitka pada sa 3,28% na 2,55%.'
    },
    greska: {naslov: 'Svaki ekstrem tretiran kao greška', tekst: 'Označeni dani su stvarni padovi tržišta, pa se brisanjem rizik prikazuje manjim nego što jeste.'},
    ispravno: {naslov: 'Razlikovanje greške i stvarnog događaja', tekst: 'Svaki označeni dan proverite u izvoru. Greške ispravite, a stvarne dane ostavite u uzorku, naročito kada se meri rizik.'},
    pouka: 'Ekstremna vrednost nije sinonim za grešku, a u finansijama su ekstremi često najvažniji podaci.'
  },
  'p3-skaliranje': {
    naslov: 'Min-maks na celoj seriji sakriva novi vrh cene',
    situacija: 'Cene zatvaranja SPY skaliraju se min-maks transformacijom. Trening su godine 2016. do 2021, a test 2022. do novembra 2024. Poredi se najveća skalirana vrednost u testu kada se min i max uzmu iz celog skupa i samo iz treninga.',
    vizual: {
      tip: 'stubovi', jedinica: 'najveća skalirana vrednost u testu',
      stavke: [
        {oznaka: 'Min i max iz celog skupa', vrednost: 1, uloga: 'greska'},
        {oznaka: 'Min i max samo iz treninga', vrednost: 1.48, uloga: 'ispravno'}
      ],
      opis: 'Sa parametrima iz treninga test dostiže 1,48, a čak 245 od 732 test dana je iznad trening maksimuma.'
    },
    greska: {naslov: 'Skaliranje pre podele', tekst: 'Maksimum uzet iz test perioda čini da novi vrh cene izgleda kao nešto već viđeno, a test je uvek tačno u opsegu od 0 do 1.'},
    ispravno: {naslov: 'Podela, pa skaliranje', tekst: 'Min i max se računaju samo na treningu (153,78 i 448,16 USD) i primenjuju na test. Vrednost iznad 1 je ispravan signal da je cena izašla iz opsega treninga.'},
    pouka: 'Kod serija sa trendom skaliranje nivoa cene vodi izlasku iz opsega, pa se skaliraju prinosi ili se parametri računaju u pokretnom prozoru.'
  },
  'p3-pca': {
    naslov: 'PCA koju je „preuzeo“ obim trgovanja',
    situacija: 'PCA se primenjuje na pet kolona SPY (Open, High, Low, Close, Volume) od 2016. do novembra 2024. Obim je izražen u akcijama, a cene u dolarima.',
    vizual: {
      tip: 'stubovi', jedinica: 'težina Volume u PC1 (apsolutna)',
      stavke: [
        {oznaka: 'Bez standardizacije', vrednost: 1, uloga: 'greska'},
        {oznaka: 'Sa standardizacijom', vrednost: 0.16, uloga: 'ispravno'}
      ],
      opis: 'Bez standardizacije PC1 je tačno obim trgovanja. Sa njom PC1 su četiri cene (težine 0,49), a obim ima težinu 0,16.'
    },
    greska: {naslov: 'Kolone u različitim jedinicama', tekst: 'Varijansa obima u akcijama je neuporedivo veća od varijanse cena, pa PC1 objašnjava skoro 100% varijanse, a to je samo obim.'},
    ispravno: {naslov: 'Standardizacija pre PCA', tekst: 'Posle standardizacije PC1 objašnjava 81,6%, a PC2 18,4% varijanse. PC1 je nivo cene, a PC2 je obim.'},
    pouka: 'PCA meri varijansu, pa rezultat bez standardizacije odražava izbor jedinica, a ne odnos među kolonama.'
  },
  'termin-3': {
    naslov: 'Skaliranje nivoa cene naspram prinosa',
    situacija: 'Na SPY se min-maks parametri uče na treningu (2016. do 2021). Poredi se najveća skalirana vrednost u testu (2022. do novembra 2024.) za nivo cene i za dnevni prinos.',
    vizual: {
      tip: 'stubovi', jedinica: 'najveća skalirana vrednost u testu',
      stavke: [
        {oznaka: 'Nivo cene', vrednost: 1.48, uloga: 'greska'},
        {oznaka: 'Dnevni prinos', vrednost: 0.82, uloga: 'ispravno'}
      ],
      opis: 'Prinosi ostaju u opsegu treninga, a cene izlaze iz njega zbog trenda.'
    },
    greska: {naslov: 'Skaliranje nivoa serije sa trendom', tekst: 'Cena u testu je stalno iznad trening maksimuma, pa su skalirane vrednosti izvan opsega i model ih nije video.'},
    ispravno: {naslov: 'Skaliranje prinosa', tekst: 'Prinosi nemaju trend, pa trening min i max dobro opisuju test period. Najmanji skalirani prinos u testu je 0,33, a najveći 0,82.'},
    pouka: 'Pre skaliranja proverite da li serija ima trend. Ako ima, skalirajte prinose, odnose cena ili koristite pokretni prozor.'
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
    {i: 1, naslov: 'Prave cene', tekst: 'Pravilo „sutra isto kao danas“ na popunjenim danima pogađa smer sledećeg dana u oko 49% slučajeva, što je na nivou bacanja novčića.'},
    {i: 2, naslov: 'Interpolirane cene', tekst: 'Isto pravilo na interpoliranim cenama pogađa u oko 72% slučajeva, jer je popunjena cena izračunata iz sutrašnje. Rezultat predobar za seriju bez predvidivosti znak je curenja, pa u simulaciji odluka koristite prenos poslednje poznate cene.'}
  ],
  'p3-outlieri': [
    {i: 1, naslov: 'Posle brisanja', tekst: 'Kada se ukloni 32 dana sa |z| većim od 3, VaR 99% iznosi 2,55% i rizik deluje manji.'},
    {i: 2, naslov: 'Sa svim danima', tekst: 'Sa svim danima VaR 99% iznosi 3,28%. Svaki ekstrem proverite u izvoru, greške ispravite, a stvarne dane ostavite u uzorku.'}
  ],
  'p3-skaliranje': [
    {i: 1, naslov: 'Parametri iz celog skupa', tekst: 'Najveća skalirana vrednost u testu je tačno 1, jer je maksimum uzet iz celog perioda.'},
    {i: 2, naslov: 'Parametri iz treninga', tekst: 'Min 153,78 i max 448,16 USD daju najveću vrednost u testu od 1,48. U Pythonu se fit poziva samo na treningu, a transform na treningu i testu.'}
  ],
  'p3-pca': [
    {i: 1, naslov: 'Bez standardizacije', tekst: 'PC1 ima težinu 1 na obimu i 0 na cenama, jer obim ima neuporedivo veću varijansu.'},
    {i: 2, naslov: 'Sa standardizacijom', tekst: 'PC1 objašnjava 81,6% varijanse, četiri cene imaju težinu oko 0,49, a obim −0,16. Obim čini PC2.'}
  ],
  'termin-3': [
    {i: 1, naslov: 'Nivo cene', tekst: 'Najveća skalirana cena u testu je 1,48, a 245 od 732 test dana je iznad trening maksimuma.'},
    {i: 2, naslov: 'Dnevni prinos', tekst: 'Najveći skalirani prinos u testu je 0,82, a najmanji 0,33, dakle sve ostaje unutar opsega treninga.'}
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

/* ===== Dopuna prema sveski sa vežbi (Pretprocesiranje), simulacije na stvarnim SPY podacima ===== */

/* P3 · Kodiranje kategorija */
stepWidgets.kodiranje = {
  render: key => pgShell(key, 'Kako se kategorije pretvaraju u brojeve', 'tipovi i kodiranje', [
    ['select', 'v', 'Promenljiva', [['sektor', 'Sektor kompanije (nominalna, bez redosleda)'], ['rejting', 'Kreditni rejting (ordinalna, ima redosled)']], 'sektor'],
    ['select', 'enc', 'Kodiranje', [['label', 'Label encoding, redni brojevi'], ['onehot', 'One-hot encoding, kolone 0 i 1']], 'label']
  ], `<div data-t></div><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const sek = ['IT', 'Energija', 'Banke', 'IT', 'Zdravlje'], rej = ['AAA', 'A', 'AA', 'BBB', 'AAA'];
    const data = s.v === 'sektor' ? sek : rej;
    const cats = s.v === 'sektor' ? ['Banke', 'Energija', 'IT', 'Zdravlje'] : ['BBB', 'A', 'AA', 'AAA'];
    const code = c => cats.indexOf(c);
    const head = s.enc === 'label' ? '<th scope="col">Kod</th>' : cats.map(c => `<th scope="col">${esc(c)}</th>`).join('');
    const rows = data.map((c, i) => `<tr><th scope="row">${i + 1}</th><td>${esc(c)}</td>${s.enc === 'label' ? `<td>${code(c)}</td>` : cats.map(k => `<td>${k === c ? 1 : 0}</td>`).join('')}</tr>`).join('');
    root.querySelector('[data-t]').innerHTML = `<div class="table-wrap"><table><thead><tr><th scope="col">Red</th><th scope="col">${s.v === 'sektor' ? 'Sektor' : 'Rejting'}</th>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    const bad = s.v === 'sektor' && s.enc === 'label', ok = s.v === 'rejting' && s.enc === 'label';
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Broj kolona posle kodiranja', s.enc === 'label' ? '1' : String(cats.length)],
      ['Uvodi redosled', s.enc === 'label' ? (s.v === 'sektor' ? 'Da, a ne postoji' : 'Da, i postoji') : 'Ne'],
      ['Ocena', bad ? 'Pogrešan izbor' : 'Ispravno', bad ? 'neg' : 'pos']
    ]) + `<p class="ta-feedback">${bad ? 'Sektori nemaju redosled, a redni brojevi ga uvode. Model bi video da je IT (2) dvaput veći od Energije (1) i da je Energija tačno između Banaka (0) i IT sektora, što ne znači ništa. Za nominalne promenljive koristite one-hot kolone.' : ok ? 'Rejting ima prirodan redosled BBB < A < AA < AAA, pa redni brojevi 0, 1, 2 i 3 čuvaju poredak. Razmak između susednih ocena ipak nije unapred poznat, pa ga ne tumačite kao jednaku razliku.' : s.v === 'sektor' ? 'Svaki sektor dobija svoju kolonu i u svakom redu je tačno jedna jedinica. Nijedan sektor nije veći od drugog, što je tačno za nominalnu promenljivu.' : 'One-hot za rejting čuva informaciju o pripadnosti, ali odbacuje redosled, pa model ne zna da je AAA bolji od A. Za ordinalne promenljive obično je bolji label encoding.'}</p>`;
  })
};

/* P3 · Popunjavanje nasumično obrisanih dana, stvarne cene SPY */
stepWidgets.popuneSpy = {
  render: key => pgShell(key, 'Koja popuna je najbliža istini, SPY od 2015. do 2024.', 'nedostajući podaci', [
    ['range', 'share', 'Udeo nasumično obrisanih dana', 0.01, 0.2, 0.01, 0.05, 'pct'],
    ['select', 'seed', 'Izvlačenje obrisanih dana', [[0, 'Prvo izvlačenje'], [1, 'Drugo izvlačenje'], [2, 'Treće izvlačenje']], 0]
  ], `<canvas class="ta-canvas" data-c aria-label="Prosečna greška pet načina popunjavanja"></canvas>
     ${pgLegend([['Koristi samo prošlost', pgPalette.a], ['Koristi i budućnost', pgPalette.b]])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const P = (window.ohlcvSpy || {}).c;
    if (!P) { root.querySelector('[data-read]').innerHTML = '<p>Podaci se učitavaju, osvežite stranicu.</p>'; return; }
    const n = P.length, rng = pgRng(11 + Number(s.seed) * 17), del = new Array(n).fill(false);
    let k = 0; const want = Math.round(n * s.share);
    while (k < want) { const i = 1 + Math.floor(rng() * (n - 2)); if (!del[i]) { del[i] = true; k++; } }
    const known = P.filter((_, i) => !del[i]), mean = pgMean(known), med = pgMedian(known);
    const prev = i => { let a = i - 1; while (a >= 0 && del[a]) a--; return a; }, next = i => { let b = i + 1; while (b < n && del[b]) b++; return b; };
    const meth = [
      ['prosek', i => mean, false], ['medijana', i => med, false],
      ['ffill', i => P[prev(i)], true], ['bfill', i => P[next(i)], true],
      ['interpolacija', i => { const a = prev(i), b = next(i); return P[a] + (P[b] - P[a]) * (i - a) / (b - a); }, true]
    ];
    const idx = P.map((_, i) => i).filter(i => del[i]);
    const mae = meth.map(([, f]) => pgMean(idx.map(i => Math.abs(f(i) - P[i]))));
    const future = [true, true, false, true, true];
    pgChart(root.querySelector('[data-c]'), {height: 240, n: 5, xTick: i => meth[i][0],
      panels: [{label: 'Prosečna greška, USD', fmt: v => pgFix(v, 1), min: 0, bars: {values: mae, color: (v, i) => future[i] ? pgPalette.b : pgPalette.a}}]});
    const best = mae.indexOf(Math.min(...mae));
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Obrisano dana', idx.length + ' od ' + n],
      ...meth.map(([ime], i) => ['Greška, ' + ime, pgFix(mae[i], 2) + ' USD', i === best ? 'pos' : '']),
      ['Najmanja greška bez budućnosti', 'ffill, ' + pgFix(mae[2], 2) + ' USD']
    ]) + `<p class="ta-feedback">Prosek i medijana cele serije greše za desetine dolara, jer je cena SPY u 2015. bila oko ${pgFix(P[0], 0)} dolara, a krajem 2024. oko ${pgFix(P[n - 1], 0)}. Zbog trenda jedna vrednost za ceo period nikad ne može biti blizu stvarne. Prenos prethodne vrednosti, prenos naredne vrednosti i interpolacija greše za nekoliko dolara ili manje, što je zanemarljivo prema desetinama dolara, jer je susedni dan najbolja procena. Prenos naredne vrednosti i interpolacija koriste sledeći dan, pa su dobri za opis istorije, ali ne za predviđanje.</p>`;
  })
};

/* P3 · Ekstremni dani SPY, tri metode detekcije i winsorizacija */
stepWidgets.outlieriSpy = {
  render: key => pgShell(key, 'Tri metode detekcije na dnevnim prinosima SPY', 'ekstremne vrednosti', [
    ['select', 'w', 'Period', [['sve', 'Ceo period, 2016 do 2024'], ['mirno', 'Mirna 2017. godina'], ['krah', 'Krah, 19. februar do 23. marta 2020'], ['medved', 'Medvedje tržište 2022']], 'sve'],
    ['select', 'wins', 'Winsorizacija', [[0.01, 'Na 1. i 99. percentil'], [0.05, 'Na 5. i 95. percentil'], [0, 'Bez winsorizacije']], 0.01]
  ], `<canvas class="ta-canvas" data-c aria-label="Dnevni prinosi SPY i označeni ekstremi"></canvas>
     ${pgLegend([['Označio i obični z-skor', pgPalette.down], ['Samo robusni z ili IQR', pgPalette.b], ['Ostali dani', '#9cc3de']])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const W = (window.prinosiSpy || {}).prozori;
    const w = W && W.find(x => x.id === s.w);
    if (!w) { root.querySelector('[data-read]').innerHTML = '<p>Podaci se učitavaju, osvežite stranicu.</p>'; return; }
    const x = w.r.map(v => v * 100), n = x.length, m = pgMean(x), sd = pgStd(x), med = pgMedian(x);
    const mad = pgMedian(x.map(v => Math.abs(v - med))), rsd = 1.4826 * mad;
    const q1 = pgQuantile(x, 0.25), q3 = pgQuantile(x, 0.75), iqr = q3 - q1, lo = q1 - 1.5 * iqr, hi = q3 + 1.5 * iqr;
    const fz = x.map(v => Math.abs((v - m) / sd) > 3), fr = x.map(v => Math.abs((v - med) / rsd) > 3), fi = x.map(v => v < lo || v > hi);
    const cnt = a => a.filter(Boolean).length;
    const kurt = a => { const N = a.length, mm = pgMean(a), m2 = pgSum(a.map(v => (v - mm) ** 2)) / N, m4 = pgSum(a.map(v => (v - mm) ** 4)) / N; return (N - 1) / ((N - 2) * (N - 3)) * ((N + 1) * (m4 / m2 ** 2 - 3) + 6); };
    const p = Number(s.wins), a = p ? pgQuantile(x, p) : -Infinity, b = p ? pgQuantile(x, 1 - p) : Infinity;
    const xw = x.map(v => Math.min(b, Math.max(a, v)));
    const markers = [];
    x.forEach((v, i) => { if (fz[i] || fr[i] || fi[i]) markers.push({i, y: v, type: 'dot', color: fz[i] ? pgPalette.down : pgPalette.b, r: fz[i] ? 5 : 3.5}); });
    pgChart(root.querySelector('[data-c]'), {height: 270, n, xTick: i => String(i + 1), xLabel: 'Trgovački dan',
      panels: [{label: 'Dnevni prinos, %', fmt: v => pgFix(v, 1), lines: [{values: x, color: '#9cc3de', width: 1}], markers,
        hlines: [{y: m + 3 * sd, color: pgPalette.down}, {y: m - 3 * sd, color: pgPalette.down}, {y: hi, color: pgPalette.a}, {y: lo, color: pgPalette.a}]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Dana u uzorku', String(n)], ['Std, običan', pgFix(sd, 2) + '%'], ['Robusna std, 1,4826 · MAD', pgFix(rsd, 2) + '%'],
      ['|z| > 3', String(cnt(fz))], ['|robusni z| > 3', String(cnt(fr))], ['IQR pravilo', String(cnt(fi))],
      ['Najmanji / najveći dan', pgFix(Math.min(...x), 2) + '% / ' + pgFix(Math.max(...x), 2) + '%'],
      ['Posle winsorizacije', p ? pgFix(Math.min(...xw), 2) + '% / ' + pgFix(Math.max(...xw), 2) + '%' : 'bez izmene'],
      ['Std pre / posle', pgFix(sd, 2) + '% / ' + pgFix(pgStd(xw), 2) + '%'],
      ['Spljoštenost pre / posle', pgFix(kurt(x), 1) + ' / ' + pgFix(kurt(xw), 1)]
    ]) + `<p class="ta-feedback">${s.w === 'sve' ? 'Na celom periodu obična standardna devijacija je znatno veća od robusne, jer su ekstremni dani povećali sami sebi granicu. Zato obični z-skor označi najmanje dana, robusni mnogo više, a IQR pravilo najviše.' : s.w === 'krah' ? 'U kraju od 23 dana nema prave „sredine“ i skoro svi dani su veliki, pa ekstremi više nisu retki. Prag izveden iz samog uzorka označava gotovo nijedan dan, jer su svi dani veliki, pa pravilo koje pretpostavlja mirnu većinu ovde nema smisla.' : 'Pravila koja računaju prag iz samog uzorka drugačije se ponašaju u svakom režimu, pa isti prag na mirnoj godini i na krizi označava različite dane.'} Winsorizacija smanjuje spljoštenost i volatilnost, ali briše upravo informaciju o najvećim gubicima, pa se ne primenjuje kada se meri rizik.</p>`;
  })
};

/* P3 · Vremenska agregacija OHLCV, stvarne cene SPY */
stepWidgets.resampleSpy = {
  render: key => pgShell(key, 'Dnevne sveće u mesečne, kvartalne i godišnje', 'vremenska agregacija', [
    ['select', 'per', 'Period', [['m', 'Mesec'], ['q', 'Kvartal'], ['g', 'Godina']], 'm'],
    ['select', 'agg', 'Pravilo za Close', [['last', 'last, poslednja cena perioda'], ['mean', 'mean, prosek cena perioda'], ['first', 'first, prva cena perioda'], ['max', 'max, najviša cena perioda']], 'last']
  ], `<canvas class="ta-canvas" data-c aria-label="Agregirana cena zatvaranja"></canvas>
     ${pgLegend([['Close po izabranom pravilu', pgPalette.a], ['High perioda', '#9cc3de'], ['Low perioda', '#9cc3de']])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.ohlcvSpy;
    if (!D) { root.querySelector('[data-read]').innerHTML = '<p>Podaci se učitavaju, osvežite stranicu.</p>'; return; }
    const keyOf = d => { const y = Math.floor(d / 10000), m = Math.floor(d / 100) % 100; return s.per === 'g' ? y : s.per === 'q' ? y * 10 + Math.floor((m - 1) / 3) + 1 : y * 100 + m; };
    const groups = [];
    D.d.forEach((d, i) => { const k = keyOf(d); if (!groups.length || groups[groups.length - 1].k !== k) groups.push({k, ix: []}); groups[groups.length - 1].ix.push(i); });
    const agg = groups.map(g => {
      const c = g.ix.map(i => D.c[i]);
      return {k: g.k, o: D.o[g.ix[0]], h: Math.max(...g.ix.map(i => D.h[i])), l: Math.min(...g.ix.map(i => D.l[i])), c: s.agg === 'last' ? c[c.length - 1] : s.agg === 'first' ? c[0] : s.agg === 'mean' ? pgMean(c) : Math.max(...c), cl: c[c.length - 1], v: pgSum(g.ix.map(i => D.v[i]))};
    });
    const L = agg[agg.length - 1], P = agg[agg.length - 2], F = agg[0];
    const lab = a => { const k = String(a.k); return s.per === 'g' ? k : s.per === 'q' ? 'K' + k.slice(-1) + ' ' + k.slice(0, 4) : k.slice(4) + '/' + k.slice(2, 4); };
    pgChart(root.querySelector('[data-c]'), {height: 270, n: agg.length, xTick: i => lab(agg[i]),
      panels: [{label: 'Cena SPY, USD', fmt: v => pgFix(v, 0), lines: [{values: agg.map(a => a.h), color: '#9cc3de', width: 1}, {values: agg.map(a => a.l), color: '#9cc3de', width: 1}, {values: agg.map(a => a.c), color: pgPalette.a, width: 2}]}]});
    const retAgg = L.c / F.c - 1, retTrue = L.cl / F.cl - 1;
    const ok = Math.abs(retAgg - retTrue) < 1e-9;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Dnevnih redova → perioda', D.d.length + ' → ' + agg.length],
      ['Poslednji period, Open', pgFix(L.o, 2)], ['High', pgFix(L.h, 2)], ['Low', pgFix(L.l, 2)], ['Close po pravilu', pgFix(L.c, 2)], ['Volume, mil. akcija', pgFix(L.v, 0)],
      ['Prinos poslednjeg perioda iz ovih cena', pgPct(L.c / P.c - 1, 2)], ['Stvaran prinos poslednjeg perioda', pgPct(L.cl / P.cl - 1, 2)],
      ['Ukupan prinos iz ovih cena', pgPct(retAgg, 1), ok ? 'pos' : 'neg'], ['Stvaran ukupan prinos istog razdoblja', pgPct(retTrue, 1)]
    ]) + `<p class="ta-feedback">${s.agg === 'last' ? 'Poslednja cena perioda daje prinose koji se množe u stvaran ukupan prinos, jer je to cena na koju bi se zaista moglo prodati na kraju perioda.' : s.agg === 'mean' ? 'Prosek cena ne odgovara nijednom danu u kome se trgovalo. Prinosi iz proseka su glatkiji, ali ne odgovaraju stvarnim, pa ni ukupan prinos nije stvaran. Prosek je ispravan za kolone kao što je dnevni raspon, a ne za cenu zatvaranja.' : 'Ovo pravilo ne opisuje kraj perioda, pa prinos iz njega ne odgovara onome što bi investitor zaista ostvario.'} Open je uvek prva cena perioda, High najviša, Low najniža, a Volume zbir, jer se obim sabira kroz vreme.</p>`;
  })
};

/* P3 · Agregacija kriterijuma, četiri sredstva */
stepWidgets.kriterijumi4 = {
  render: key => pgShell(key, 'Koje sredstvo je najbolje po tri kriterijuma', 'agregacija atributa', [
    ['select', 'op', 'Operator agregacije', [['avg', 'Prosek, svi kriterijumi jednako važni'], ['wsum', 'Težinska suma'], ['min', 'Minimum, najgori kriterijum'], ['max', 'Maksimum, najbolji kriterijum']], 'wsum'],
    ['range', 'w1', 'Težina prinosa', 0, 1, 0.05, 0.5, ''],
    ['range', 'w2', 'Težina volatilnosti', 0, 1, 0.05, 0.3, ''],
    ['range', 'w3', 'Težina najvećeg pada', 0, 1, 0.05, 0.2, '']
  ], `<div data-t></div><canvas class="ta-canvas" data-c aria-label="Ocena po sredstvu"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    /* sirovi kriterijumi prema vežbi, 2015 do novembra 2024 */
    const names = ['S&P 500', 'NVIDIA', 'Bitcoin', 'EUR/USD'];
    const raw = [[0.115, 0.179, -0.339], [0.770, 0.487, -0.663], [0.784, 0.695, -0.834], [-0.014, 0.079, -0.233]];
    const col = j => raw.map(r => r[j]), mn = [0, 1, 2].map(j => Math.min(...col(j))), mx = [0, 1, 2].map(j => Math.max(...col(j)));
    const nrm = raw.map(r => r.map((v, j) => { const t = (v - mn[j]) / (mx[j] - mn[j]); return j === 1 ? 1 - t : t; }));
    let w = [Number(s.w1), Number(s.w2), Number(s.w3)]; let ws = pgSum(w); w = ws > 0 ? w.map(v => v / ws) : [1 / 3, 1 / 3, 1 / 3];
    const score = nrm.map(r => s.op === 'avg' ? pgMean(r) : s.op === 'min' ? Math.min(...r) : s.op === 'max' ? Math.max(...r) : pgSum(r.map((v, j) => v * w[j])));
    const order = score.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
    const f = (v, d) => String(v.toFixed(d)).replace('.', ',');
    root.querySelector('[data-t]').innerHTML = `<div class="table-wrap"><table><thead><tr><th scope="col">Sredstvo</th><th scope="col">Prinos godišnje</th><th scope="col">Volatilnost</th><th scope="col">Najveći pad</th><th scope="col">Normalizovano (prinos, volatilnost, pad)</th></tr></thead><tbody>${raw.map((r, i) => `<tr><th scope="row">${names[i]}</th><td>${f(r[0] * 100, 1)}%</td><td>${f(r[1] * 100, 1)}%</td><td>${f(r[2] * 100, 1)}%</td><td>${nrm[i].map(v => f(v, 2)).join(' · ')}</td></tr>`).join('')}</tbody></table></div>`;
    pgChart(root.querySelector('[data-c]'), {height: 200, n: 4, xTick: i => names[i],
      panels: [{label: 'Ocena', fmt: v => pgFix(v, 2), min: 0, max: 1, bars: {values: score, color: (v, i) => i === order[0][1] ? pgPalette.a : '#9cc3de'}}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ...names.map((nm, i) => ['Ocena, ' + nm, pgFix(score[i], 2)]),
      ['Prvo mesto', names[order[0][1]] + (order[1] && Math.abs(order[0][0] - order[1][0]) < 1e-9 ? ' i ' + names[order[1][1]] + ' (izjednačeni)' : ''), 'pos'],
      ['Težine posle svođenja na zbir 1', w.map(v => pgFix(v, 2)).join(' / ')]
    ]) + `<p class="ta-feedback">${s.op === 'avg' ? 'Prosek tretira tri kriterijuma kao jednako važna, a dva od tri su mere rizika, pa vode sredstva sa malim rizikom.' : s.op === 'wsum' ? 'Težinska suma dozvoljava da visok prinos nadoknadi veći rizik. Ako težinu prinosa spustite na 0,1, a težine volatilnosti i pada podignete na 0,5 i 0,4, prvo mesto prelazi na evro, pa odluka zavisi od težina koje biramo.' : s.op === 'min' ? 'Minimum modeluje neophodan uslov, jer je sredstvo dobro koliko i njegov najgori kriterijum. Bitcoin i evro imaju 0, jer je svaki najgori po nečemu.' : 'Maksimum modeluje dovoljan uslov, jer je dovoljno da je sredstvo odlično po jednom kriterijumu. Bitcoin i evro dobijaju 1, a operator ih ne razlikuje.'} Kriterijumi su pre agregacije svedeni na [0, 1] tako da 1 uvek znači najbolje, a kod volatilnosti je smer obrnut.</p>`;
  })
};

/* P3 · Korelacija i PCA na pet kolona jedne cene (SPY) */
stepWidgets.pcaOhlcv = {
  render: key => pgShell(key, 'Pet kolona SPY, korelacija i glavne komponente', 'redukcija dimenzionalnosti', [
    ['select', 'cor', 'Korelacija obima sa cenom zatvaranja', [['p', 'Pirson, linearna veza'], ['s', 'Spirman, veza rangova']], 'p'],
    ['check', 'std', 'Standardizujte kolone pre PCA', true]
  ], `<canvas class="ta-canvas" data-c aria-label="Udeo varijanse po komponentama"></canvas><div data-t></div><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.ohlcvSpy;
    if (!D) { root.querySelector('[data-read]').innerHTML = '<p>Podaci se učitavaju, osvežite stranicu.</p>'; return; }
    const cols = [D.o, D.h, D.l, D.c, D.v.map(v => v * 1e6)], names = ['Open', 'High', 'Low', 'Close', 'Volume'], n = D.c.length;
    const R = a => s.cor === 's' ? pgRanks(a) : a;
    const cv = pgPearson(R(cols[3]), R(cols[4])), co = pgPearson(R(cols[0]), R(cols[3]));
    const X = cols.map(c => { const m = pgMean(c), sd = pgStd(c); return c.map(v => s.std ? (v - m) / sd : v - m); });
    const C = X.map(a => X.map(b => pgSum(a.map((v, i) => v * b[i])) / (n - 1)));
    /* Jakobijeva metoda za sopstvene vrednosti simetrične matrice */
    const A = C.map(r => r.slice()), V = [0, 1, 2, 3, 4].map(i => [0, 1, 2, 3, 4].map(j => i === j ? 1 : 0));
    for (let it = 0; it < 80; it++) {
      let p = 0, q = 1, big = 0;
      for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (Math.abs(A[i][j]) > big) { big = Math.abs(A[i][j]); p = i; q = j; }
      if (big < 1e-14 * (Math.abs(A[p][p]) + Math.abs(A[q][q]) + 1e-300)) break;
      const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), sn = t * c;
      for (let k = 0; k < 5; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - sn * akq; A[k][q] = sn * akp + c * akq; }
      for (let k = 0; k < 5; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - sn * aqk; A[q][k] = sn * apk + c * aqk; }
      for (let k = 0; k < 5; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - sn * vkq; V[k][q] = sn * vkp + c * vkq; }
    }
    const ev = [0, 1, 2, 3, 4].map(i => ({l: A[i][i], v: V.map(r => r[i])})).sort((a, b) => b.l - a.l);
    const tot = pgSum(ev.map(e => e.l)), share = ev.map(e => e.l / tot);
    ev.forEach(e => { const big = e.v.reduce((m, x) => Math.abs(x) > Math.abs(m) ? x : m, 0); if (big < 0) e.v = e.v.map(x => -x); });
    pgChart(root.querySelector('[data-c]'), {height: 190, n: 5, xTick: i => 'PC' + (i + 1),
      panels: [{label: 'Udeo varijanse', fmt: v => pgFix(v * 100, 0) + '%', min: 0, max: 1, bars: {values: share, color: () => pgPalette.a}}]});
    root.querySelector('[data-t]').innerHTML = `<div class="table-wrap"><table><thead><tr><th scope="col">Komponenta</th>${names.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${[0, 1].map(k => `<tr><th scope="row">PC${k + 1}</th>${ev[k].v.map(v => `<td>${pgFix(v, 2)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Korelacija Open i Close', pgFix(co, 4)], ['Korelacija Volume i Close', pgFix(cv, 3)],
      ['PC1 objašnjava', pgPct(share[0], 1)], ['PC1 i PC2 zajedno', pgPct(share[0] + share[1], 1)]
    ]) + `<p class="ta-feedback">${s.std ? 'Open, High, Low i Close imaju korelaciju skoro 1, pa nose istu informaciju o nivou cene, a obim je zasebna informacija. PC1 ima skoro jednake težine na četiri cene, a PC2 je skoro sav Volume, pa dve komponente čuvaju gotovo svu informaciju pet kolona.' : 'Bez standardizacije obim, izražen u stotinama miliona akcija, ima nesrazmerno veću varijansu od cene, pa PC1 postaje gotovo samo Volume i skoro sva varijansa pripada jednoj komponenti. To je posledica jedinica, a ne podataka.'}</p>`;
  })
};

/* ===== Dopune prema sveski sa vežbi (Pretprocesiranje), tekst ===== */
(function () {
  const dodaj = (k, polje, stavke, pozicija) => {
    const s = koraci[k]; if (!s) return;
    s[polje] = s[polje] || [];
    if (pozicija === undefined) s[polje].push(...stavke); else s[polje].splice(pozicija, 0, ...stavke);
  };

  /* Prvi pasus o tipovima prelazi u novi odeljak o tipovima podataka */
  const stariTipovi = koraci['p3-nedostajuci'] && koraci['p3-nedostajuci'].theory.shift();

  Object.assign(koraci, {
    'p3-tipovi': {
      theory: [
        'Pravi podaci skoro nikad nisu spremni za upotrebu. Imaju pogrešne tipove, prazna polja, greške, različite skale i previše ili premalo detalja. Loše pripremljeni podaci daju pogrešne rezultate koliko god model bio dobar, što se na engleskom kaže garbage in, garbage out (GIGO). Zato pretprocesiranje ide ovim redom, tipovi podataka, nedostajuće vrednosti, ekstremne vrednosti, normalizacija i standardizacija, agregacija i redukcija dimenzionalnosti.',
        'Na vežbama se koriste dnevne cene od januara 2015. do novembra 2024. za četiri sredstva. To su S&P 500 (berzanski indeks 500 najvećih američkih kompanija zajedno), NVIDIA (akcija jedne kompanije, proizvođača čipova), Bitcoin (digitalna valuta kojom se trguje 24 sata svaki dan) i EUR/USD (devizni kurs, koliko dolara košta jedan evro). Ovog puta se zadržavaju sve kolone koje Yahoo vraća, a to su cena otvaranja (Open), najviša (High) i najniža (Low) cena dana, cena zatvaranja (Close) i obim trgovanja (Volume), odnosno broj akcija kojima se trgovalo tog dana.',
        stariTipovi || '',
        'Tip promenljive određuje koje transformacije i koje modele smemo da koristimo, pa pre svake analize proveravamo da li je svaka kolona onog tipa koji očekujemo. U pandas-u se tip svake kolone vidi u dtypes, a tip indeksa u type(indeks). Kada je indeks pravi DatetimeIndex, datumi su pravi datumi, pa možemo da biramo periode (.loc["2023"]) i da grupišemo po mesecima.',
        'Identifikator (oznaka, šifra, ID) služi da razlikujemo redove, a nije prediktor. To što NVIDIA ima oznaku NVDA ne govori ništa o njenom prinosu.',
        'Obim trgovanja je ceo broj, a u sveski je ipak float64. Razlog je što originalna tabela ima prazna polja vikendom, kada Bitcoin radi, a NaN je decimalna vrednost, pa pandas celu kolonu pretvara u float. Kada se prazni redovi izbace (dropna), pravi tip se vraća metodom astype("int64").',
        'Modeli rade sa brojevima, pa kategorije moramo da kodiramo, a način zavisi od toga da li kategorije imaju redosled. Ordinalne kategorije kodiramo redom (label encoding), na primer nizak = 0, srednji = 1, visok = 2. Nominalne kategorije kodiramo kolonama sa 0 i 1 (one-hot encoding), po jedna nova kolona za svaku kategoriju. U pandas-u za to služe map i get_dummies.'
      ].filter(Boolean),
      table: {
        headers: ['Vrsta podatka', 'Primer iz finansija', 'Tip u pandas-u'],
        rows: [
          ['numerički, kontinualni', 'cena, prinos', 'float64'],
          ['numerički, diskretni', 'broj akcija, obim trgovanja', 'int64'],
          ['kategorijski, nominalni (bez redosleda)', 'vrsta sredstva, berza, sektor', 'category ili object'],
          ['kategorijski, ordinalni (ima redosled)', 'kreditni rejting AAA > AA > A, nivo rizika', 'category sa redosledom'],
          ['vremenski', 'datum trgovanja', 'datetime64'],
          ['tekstualni i identifikatori', 'naziv kompanije, oznaka NVDA, ISIN', 'object']
        ]
      },
      formulas: [
        ['Label encoding', 'kategorija → 0, 1, 2, …', 'samo kada kategorije imaju redosled'],
        ['One-hot encoding', 'kategorija → k kolona sa 0 i 1', 'kada kategorije nemaju redosled']
      ],
      exampleIntro: ['Tabela o pet kompanija ima kolone oznaka, datum, sektor, kreditni rejting, broj transakcija i cenu zatvaranja.'],
      guided: [
        ['Odredite tip svake kolone.', 'Oznaka je identifikator (object), datum je datetime64, sektor je nominalna kategorija, rejting je ordinalna kategorija, broj transakcija je int64, a cena zatvaranja float64.'],
        ['Odlučite koje kolone ne ulaze u model.', 'Identifikator ne ulazi, jer samo razlikuje redove. Datum se koristi kao indeks ili za izvođenje obeležja, a ne kao običan broj.'],
        ['Kodirajte sektor.', 'Sektor je nominalan, pa se kodira one-hot kolonama. Za IT, Energiju i Banke nastaju tri kolone i u svakom redu je tačno jedna jedinica. Label encoding bi uveo redosled koji ne postoji.'],
        ['Kodirajte rejting.', 'Rejting je ordinalan, pa label encoding BBB = 0, A = 1, AA = 2, AAA = 3 čuva poredak. Razmak između susednih ocena ipak nije unapred poznat, pa ga ne tumačite kao jednaku razliku.'],
        ['Proverite tip kolone sa obimom.', 'Ako kolona sa celim brojevima ima prazna polja, pandas je čuva kao float64. Posle izbacivanja ili popunjavanja praznih polja tip se vraća na int64 metodom astype.']
      ],
      experiment: [
        'U simulaciji izaberite sektor i label encoding i pročitajte ocenu. Zatim istu promenljivu kodirajte one-hot kolonama. Ponovite sa kreditnim rejtingom i uporedite koji izbor čuva informaciju, a koji uvodi redosled koji ne postoji.'
      ],
      practice: [
        'U seminarskom radu uz svaku promenljivu navedite tip i način kodiranja, jer od toga zavisi koje se transformacije i koji modeli smeju primeniti. Identifikatore izbacite iz skupa obeležja, a ordinalne kategorije kodirajte tako da redosled ostane sačuvan.'
      ]
    },
    'p3-agregacija': {
      theory: [
        'Agregacija je sažimanje više vrednosti u jednu. Postoje dva oblika. Vremenska agregacija pretvara dnevne podatke u mesečne, a agregacija atributa spaja više kriterijuma u jednu ocenu, za odlučivanje.',
        'Metoda resample grupiše vremensku seriju po periodima, a zatim biramo kako se sažima svaka kolona. Pravilo zavisi od značenja kolone. Open je prva cena u periodu (first), High najviša (max), Low najniža (min), Close poslednja (last), a Volume zbir (sum), jer se obim sabira kroz vreme. U pandas-u se to piše kao resample("ME").agg({"Open": "first", "High": "max", "Low": "min", "Close": "last", "Volume": "sum"}), gde "ME" znači kraj meseca.',
        'Prosek cene u mesecu (mean) bio bi pogrešan izbor za Close. Ne postoji dan kada se trgovalo po toj ceni, a mesečni prinos iz proseka ne odgovara stvarnom. Mesečni prinos iz poslednjih cena jednak je proizvodu dnevnih faktora rasta u tom mesecu, isto pravilo kao kod dnevnih prinosa. U simulaciji ispod to se vidi na SPY. Ukupan prinos od kraja prvog meseca do kraja novembra 2024. iznosi 258,4%, a iz mesečnih proseka bi izašlo 246,4%.',
        'Na vežbama je 2495 dnevnih redova za NVIDIA sažeto u 119 meseci. Poslednja tri meseca imaju zatvaranja 121,12, 132,40 i 137,88 dolara, pa su mesečni prinosi 1,7%, 9,3% i 4,1%. Isti broj redova i meseci važi i za SPY u simulaciji.',
        'Agregacija atributa se koristi kod višekriterijumskog odlučivanja. Primer sa vežbi pita koje je od četiri sredstva najbolje po tri kriterijuma, a to su godišnji prinos (veći je bolji), volatilnost (manja je bolja) i najveći pad (manji je bolji). Postupak ima tri koraka. Prvo se upoznamo sa atributima, zatim se svi normalizuju na [0, 1] tako da 1 uvek znači najbolje, a na kraju se agregiraju izabranim operatorom.',
        'Prinos i pad su po smeru veći je bolji (pad od −23% je bolji od −83%), pa min-maks direktno daje 1 najboljem. Kod volatilnosti je obrnuto, pa se računa 1 − n. Zato su posle normalizacije sva tri kriterijuma na istoj skali i istog smera.',
        'Četiri operatora daju različite poretke. Prosek tretira sve kriterijume kao jednako važne, pa u ovom primeru vode evro i S&P 500, jer su dva od tri kriterijuma mere rizika. Težinska suma sa težinama 0,5, 0,3 i 0,2 dozvoljava da visok prinos nadoknadi (kompenzuje) veći rizik, pa je prva NVIDIA. Minimum pokazuje koliko je sredstvo dobro po svom najgorem kriterijumu i modeluje neophodan uslov, pa sredstvo mora biti prihvatljivo po svemu. Bitcoin i evro imaju 0, jer je svaki najgori po nekom kriterijumu, a prva je NVIDIA. Maksimum ocenjuje po najboljem kriterijumu i modeluje dovoljan uslov. Bitcoin i evro imaju 1, jer je svaki najbolji po nečemu, pa ih maksimum ne razlikuje.',
        'Ovi operatori ne mogu da modeluju interakciju i korelaciju kriterijuma. Volatilnost i najveći pad su povezani, pa rizik u proseku ima veći uticaj nego što izgleda. Za to postoje složeniji operatori, na primer OWA, fazi logika i Šokeov integral.'
      ],
      table: {
        headers: ['Kolona', 'Mesečna vrednost', 'pandas'],
        rows: [
          ['Open', 'prva cena u mesecu', 'first'],
          ['High', 'najviša cena u mesecu', 'max'],
          ['Low', 'najniža cena u mesecu', 'min'],
          ['Close', 'poslednja cena u mesecu', 'last'],
          ['Volume', 'ukupan obim u mesecu', 'sum']
        ]
      },
      formulas: [
        ['Normalizacija, veći je bolji', 'n = (x − min) / (max − min)', 'prinos, pad'],
        ['Normalizacija, manji je bolji', 'n = 1 − (x − min) / (max − min)', 'volatilnost'],
        ['Težinska suma', 'S = w₁n₁ + w₂n₂ + w₃n₃', 'w₁ + w₂ + w₃ = 1'],
        ['Mesečni prinos', 'R = Close_kraj / Close_prethodni_kraj − 1', 'Close uzet kao last']
      ],
      exampleIntro: ['NVIDIA ima normalizovane kriterijume 0,98 za prinos, 0,34 za volatilnost i 0,28 za najveći pad.'],
      guided: [
        ['Izračunajte prosek.', '(0,98 + 0,34 + 0,28) / 3 = 0,53.'],
        ['Izračunajte težinsku sumu sa težinama 0,5, 0,3 i 0,2.', '0,5 · 0,98 + 0,3 · 0,34 + 0,2 · 0,28 = 0,49 + 0,102 + 0,056 = 0,648, odnosno oko 0,65.'],
        ['Izračunajte minimum i maksimum.', 'Minimum je 0,28, a maksimum 0,98.'],
        ['Uporedite sa evrom.', 'Evro ima 0, 1 i 1. Prosek je 0,67, težinska suma 0,5, minimum 0, a maksimum 1. Poredak NVIDIA i evra se menja sa operatorom, pa operator mora da se bira prema pitanju koje se postavlja.'],
        ['Sažmite dnevne podatke u mesečne.', 'Open uzmite kao first, High kao max, Low kao min, Close kao last i Volume kao sum, pa mesečni prinos računajte iz poslednjih cena.']
      ],
      experiment: [
        'U prvoj simulaciji izaberite Close = last, pa promenite na mean i uporedite ukupan prinos iz agregiranih cena sa stvarnim. Zatim pređite sa meseca na kvartal i godinu. U drugoj simulaciji pređite sa operatora na operator i zapišite ko je prvi. Kod težinske sume pomerite težinu prinosa sa 0,5 na 0,1 i pogledajte kada se menja prvo mesto.'
      ],
      practice: [
        'U seminarskom radu uz agregaciju atributa navedite težine, operator i razlog izbora, a zatim pokažite kako se poredak menja kada se težine promene. Normalizacija mora da obrne smer kriterijuma kod kojih je manje bolje, inače se rizik nagrađuje umesto kažnjava.'
      ]
    },
    'p3-redosled': {
      theory: [
        'Redosled koraka je deo metode. Svaki korak postavlja pitanje na koje odgovara, a svaki ima svoje alate u pandas-u i sklearn-u. Svi koraci koji uče parametre iz podataka, kao što su skaliranje, popunjavanje medijanom i PCA, ispravno rade samo kada se parametri uče na trening skupu.',
        'Prvo se proveravaju tipovi i kodiranje kategorija. Zatim se utvrđuje zašto vrednosti nedostaju (MCAR, MAR ili MNAR) i bira se način popunjavanja koji ne koristi budućnost. Ekstremne vrednosti se prvo proveravaju u izvoru, jer mogu biti greška ili stvaran događaj. Tek zatim dolazi skaliranje, pa agregacija i na kraju redukcija dimenzionalnosti, kada se pogleda da li neke kolone ponavljaju istu informaciju.'
      ],
      table: {
        headers: ['Korak', 'Pitanje', 'Alati'],
        rows: [
          ['tipovi podataka', 'da li je svaka kolona pravog tipa i kako kodirati kategorije', 'dtypes, astype, pd.to_datetime, map, get_dummies'],
          ['nedostajuće vrednosti', 'zašto nedostaju (MCAR, MAR, MNAR) i kako ih tretirati', 'isna, dropna, fillna, ffill, interpolate'],
          ['ekstremne vrednosti', 'da li je greška ili stvaran događaj', 'IQR, z-score, medijana i MAD, clip'],
          ['skaliranje', 'da li su kolone na uporedivoj skali', 'min-max, z-score, MinMaxScaler, StandardScaler'],
          ['agregacija', 'na kom nivou detalja i kako spojiti kriterijume', 'resample, težinska suma, min, max'],
          ['redukcija dimenzionalnosti', 'da li neke kolone ponavljaju istu informaciju', 'korelacija, PCA']
        ]
      },
      formulas: [
        ['Podela', 'trening = {t ≤ T}, test = {t > T}', 'hronološki, nikad nasumično'],
        ['Parametri', 'fit na treningu, transform na treningu i testu', 'min, max, μ, σ, komponente PCA']
      ],
      exampleIntro: ['Dnevni podaci za SPY od 2015. do novembra 2024. treba da postanu ulaz za model.'],
      guided: [
        ['Proverite tipove.', 'Sve cene su float64, obim je int64, a indeks je DatetimeIndex, pa se periodi biraju po datumu.'],
        ['Proverite praznine.', 'Kod jednog sredstva koje trguje radnim danima vikendi nisu praznine i ne popunjavaju se. Ako se spaja sa sredstvom koje trguje svaki dan, odlučite između dropna i ffill.'],
        ['Proverite ekstreme.', 'Dani sa velikim promenama proveravaju se u izvoru, a ne brišu automatski. Za modele se može primeniti winsorizacija, a za rizik se ne primenjuje.'],
        ['Podelite pa skalirajte.', 'Prvo hronološka podela, pa fit na treningu i transform na treningu i testu. Test vrednosti iznad 1 nisu greška.'],
        ['Smanjite broj kolona.', 'Open, High, Low i Close imaju korelaciju skoro 1, pa se zadržava Close i Volume. Posle standardizacije PCA daje isti zaključak.']
      ],
      experiment: [
        'Na kraju lekcije Python vežba sprovodi ceo postupak na jednoj seriji. Pratite redosled koraka iz tabele i za svaki korak zapišite koji se parametar uči i na kom delu podataka.'
      ],
      practice: [
        'U radu dokumentujte svaki korak, to jest pravilo i njegov uticaj na rezultate. Čitalac mora da može da ponovi pripremu istim redosledom i da vidi šta je promenjeno u podacima.'
      ]
    }
  });

  /* Nedostajuće vrednosti */
  const nd = koraci['p3-nedostajuci'];
  if (nd) {
    nd.table = {
      headers: ['Strategija', 'Kada se koristi'],
      rows: [
        ['nula', 'gotovo nikad za cene, jer cena 0 znači da sredstvo ne vredi ništa'],
        ['prosek', 'ne za vremenske serije, jer ignoriše vreme'],
        ['ffill', 'cene, ako nije bilo trgovine, važi poslednja cena'],
        ['bfill', 'samo u opravdanim slučajevima, jer koristi podatak iz budućnosti'],
        ['interpolacija', 'linearna ili spline, za merenja koja se menjaju postepeno'],
        ['sezonsko popunjavanje', 'isti period prethodnog ciklusa, kada postoji sezonalnost'],
        ['modeli', 'modeli vremenskih serija, Kalmanov filter']
      ]
    };
    dodaj('p3-nedostajuci', 'theory', [
      'Prvo prebrojimo prazna polja metodom isna().sum(). U sveski tabela ima 3621 red. S&P 500 i NVIDIA imaju po 1126 praznih dana, evro 1037, a Bitcoin nijedan. Berza ne radi vikendom i praznicima, a Bitcoin radi. Matrica nedostajanja prikazuje gde su prazna polja, a na prvih 21 dan crne kolone se ponavljaju na svakih sedam dana, što su vikendi. Prazna polja su kod tri sredstva u istim danima, a Bitcoin je ceo beo.',
      'Tri mehanizma nedostajanja se prepoznaju na primerima iz finansija. Kod MCAR prekid veze pri preuzimanju izgubi nasumične dane. Kod MAR cena akcije nedostaje subotom, što zavisi od dana u nedelji koji znamo, pa su vikendi u našim podacima MAR. Kod MNAR fond prestane da prijavljuje prinose kada posluje loše, jer nedostajanje zavisi od same nedostajuće vrednosti. Ako izbacimo fondove koji su prestali da prijavljuju, ostaju samo uspešni i prosečan prinos izgleda bolje nego što jeste (engl. survivorship bias). Obrazac nedostajanja može biti informativan, pa redove ne uklanjamo automatski.',
      'Za podatke bez vremenskog redosleda, na primer ankete i podatke o klijentima, koriste se brisanje (kada nedostaje malo i približno slučajno, uz proveru koliko uzorka gubimo), medijana za brojeve i modus za kategorije, medijana po grupi sličnih (na primer po sektoru, uz oprez od curenja podataka) i napredne metode kao što su k najbližih suseda, iterativna i višestruka imputacija. Kod vremenskih serija moramo da uvažimo redosled, pa za njih važi tabela strategija.',
      'Kod finansijskih podataka standard je ffill. Kada berza ne radi, važi cena sa poslednjeg zatvaranja. Prenos naredne vrednosti i interpolacija koriste buduću cenu, odnosno podatak koji tog dana nismo znali. U modelu koji predviđa to daje lažno dobre rezultate, a to je curenje podataka (engl. data leakage). Model tokom učenja dobije informaciju koju u stvarnoj upotrebi ne bi imao.',
      'Na vežbama se pet načina popunjavanja poredi tako što se cene NVIDIA bez praznih dana uzmu, namerno obriše 5% slučajnih dana (MCAR), prazna mesta se popune i izmeri prosečna greška samo na obrisanim danima. U sveski prosek cele serije greši 22,23 dolara, medijana 19,64, ffill 0,60, bfill 0,48 i interpolacija 0,45. Prosek i medijana greše za desetine dolara, jer je cena 2015. bila ispod 1 dolara, a 2024. preko 100. Tri načina koja koriste susedne dane greše manje od jednog dolara, jer je susedni dan najbolja procena nedostajućeg dana. bfill i interpolacija su malo bolji, ali koriste sledeći dan, pa se za predviđanje ne smeju koristiti. Ista vežba je ovde izvedena na SPY.',
      'Kada se četiri sredstva spajaju u jednu tabelu, a Bitcoin trguje svaki dan, postoje dve mogućnosti. Dropna izbaci dane kada neko sredstvo ne radi i ostavi 2492 reda. Ffill popuni vikende akcija poslednjom cenom i ostavi svih 3621 red. U sveski dnevna standardna devijacija prinosa S&P 500 posle dropna iznosi 1,125%, a posle ffill 0,934%, i čak 31% dana posle ffill nema promenu. Ffill unosi veštačke dane sa prinosom 0 i zato smanjuje volatilnost. Dropna gubi redove, ali je svaki prinos stvaran. To je razlika od slučaja jednog sredstva koje trguje samo radnim danima, gde vikendi nisu praznine i ne popunjavaju se.'
    ]);
    dodaj('p3-nedostajuci', 'guided', [
      ['Prebrojite prazna polja.', 'isna().sum() po kolonama daje 1126 za S&P 500 i NVIDIA, 1037 za evro i 0 za Bitcoin, od 3621 reda. Razlika od jednog sredstva do drugog ukazuje na različite kalendare, a ne na greške u podacima.'],
      ['Prepoznajte mehanizam.', 'Vikendi su MAR, jer nedostajanje objašnjava dan u nedelji koji znamo. Fond koji prestane da prijavljuje loše prinose je MNAR.'],
      ['Odlučite između dropna i ffill.', 'Ako je cilj procena volatilnosti, dropna daje stvarne dnevne prinose. Ffill pravi 31% dana bez promene, pa volatilnost deluje manja. Ako se model koristi na svakom kalendarskom danu, ffill je dozvoljen jer koristi samo prošlost.']
    ]);
    nd.experiment.push('U drugoj simulaciji obrišite 5% slučajnih dana SPY i uporedite pet načina popunjavanja. Prvo povećajte udeo na 20% i proverite da li se poredak menja, zatim promenite izvlačenje i uverite se da ffill ostaje blizu najboljeg.');
    nd.practice.push('U radu navedite tip nedostajanja, način popunjavanja i razlog izbora. Dodajte zastavicu za svaku popunjenu vrednost, kako biste mogli da proverite koliko rezultat zavisi od popunjenih dana.');
  }

  /* Ekstremne vrednosti */
  const ot = koraci['p3-outlieri'];
  if (ot) {
    ot.table = {
      headers: ['Odluka', 'Kada'],
      rows: [
        ['ispraviti', 'potvrđena greška unosa ili merenja, korigovati iz izvora'],
        ['zadržati', 'vrednost je stvarna i važna za problem, na primer krah tržišta kod analize rizika'],
        ['winsorizacija, ograničavanje', 'ograničiti repove po unapred definisanom pravilu'],
        ['robusni modeli', 'robusne metrike (medijana, MAE), transformacije (logaritam) ili modeli manje osetljivi na ekstreme']
      ]
    };
    dodaj('p3-outlieri', 'theory', [
      'Robusni z-skor računa se kao (x − medijana) / (1,4826 · MAD). Faktor 1,4826 čini da 1,4826 · MAD za normalnu raspodelu bude uporediv sa standardnom devijacijom, a isto je i 0,6745 · (x − medijana) / MAD, jer je 1 / 1,4826 ≈ 0,6745. Kao prag se koristi 3, a često i 3,5. Medijana i MAD ne reaguju na ekstremne vrednosti.',
      'Na vežbama se tri metode proveravaju na dnevnim prinosima S&P 500. Obična standardna devijacija je oko 1,12%, a robusna (1,4826 · MAD) samo oko 0,70%. Ekstremni dani povećali su standardnu devijaciju, pa su proširili granicu |z| > 3 i delimično sakrili sami sebe, a to je maskiranje. Zato obični z-skor označi oko 36 dana, robusni z-skor oko 137, a IQR pravilo oko 173. Na SPY od 2016. do novembra 2024. (2242 dana) dobija se isti obrazac, 32, 129 i 160 dana, uz običnu devijaciju 1,13% i robusnu 0,70%.',
      'Winsorizacija za 1. i 99. percentil svaku vrednost ispod 1. percentila postavlja na 1. percentil, a svaku iznad 99. na 99. percentil. U pandas-u to radi clip(lower, upper). Na vežbama su za dnevne prinose Bitcoina granice −10,2% i 10,7%, najgori dan se spušta sa −37,2% na −10,2%, najbolji sa 25,2% na 10,7%, standardna devijacija sa 3,64% na 3,35%, a spljoštenost (kurtosis) sa oko 7,6 na oko 1,9. Na SPY granice su −3,28% i 2,66%, najgori dan se spušta sa −10,94% na −3,28%, standardna devijacija sa 1,13% na 0,98%, a spljoštenost sa 13,4 na 1,7.',
      'Podaci posle winsorizacije postaju „lepši“ za model, ali gubi se informacija o najvećim gubicima. Winsorizacija se koristi kada model treba da nauči tipično ponašanje i ekstremi mu smetaju. Za merenje rizika (VaR, najveći pad) ekstremne dane ne diramo.'
    ]);
    dodaj('p3-outlieri', 'guided', [
      ['Primenite tri metode na SPY.', 'Na celom periodu običan z-skor označi 32 dana, robusni 129, a IQR pravilo 160, od 2242 dana. Robusna standardna devijacija 0,70% manja je od obične 1,13%.'],
      ['Pogledajte mirnu i krizu godinu.', 'U mirnoj 2017. standardna devijacija je 0,42%, a ekstremni dani su relativno retki. U kraju od 23 dana 2020. standardna devijacija je 4,83%, jer su gotovo svi dani veliki, pa pravilo sa pragom iz uzorka skoro ništa ne označava.'],
      ['Winsorizujte i uporedite.', 'Posle 1. i 99. percentila najgori dan SPY pada sa −10,94% na −3,28%, a spljoštenost sa 13,4 na 1,7. Za model prinosa to može da pomogne, a za VaR bi bilo pogrešno.']
    ]);
    ot.experiment.push('U drugoj simulaciji izaberite ceo period i uporedite broj označenih dana za tri metode. Pređite na krizu 2020. i primetite da se broj označenih dana ruši. Zatim promenite winsorizaciju na 5. i 95. percentil i pratite spljoštenost.');
    ot.practice.push('Pri izboru tretmana navedite razlog. Za modele prinosa winsorizacija sa granicama iz trening dela može da ublaži šum, a za VaR i najveći pad ekstremi se zadržavaju. Pravilo, granice i uticaj na rezultate treba da se dokumentuju.');
  }

  /* Skaliranje */
  const sk = koraci['p3-skaliranje'];
  if (sk) {
    sk.table = {
      headers: ['Metoda', 'Formula', 'Rezultat'],
      rows: [
        ['min-maks normalizacija', '(x − min) / (max − min)', 'vrednosti na [0, 1]'],
        ['min-maks na [0,1; 0,9]', '(x − min) · 0,8 / (max − min) + 0,1', 'vrednosti na [0,1; 0,9]'],
        ['normalizacija maksimumom', 'x / max', 'samo za pozitivne vrednosti'],
        ['standardizacija (z-score)', '(x − μ) / σ', 'sredina 0, standardna devijacija 1']
      ]
    };
    dodaj('p3-skaliranje', 'theory', [
      'S&P 500 je oko 6.000, a evro oko 1,05. Mnoge metode, kao što su PCA, k-NN, SVM, neuronske mreže i metode zasnovane na rastojanju, tretiraju veći broj kao važniji, pa kolona sa velikim brojevima pregazi ostale. Zato kolone svodimo na uporedivu skalu. Standardizacija je ista z-vrednost koja se koristi za ekstremne vrednosti.',
      'Min-maks je jednostavna i čuva relativni raspored vrednosti, ali je osetljiva na ekstreme, jer jedna ogromna vrednost postaje 1, a sve ostale se stisnu blizu 0. Standardizacija je takođe osetljiva na ekstreme, a robusna alternativa koristi medijanu i MAD, ili IQR, umesto proseka i standardne devijacije. Normalizacija na [0,1; 0,9] koristi se kada operator, kao što je proizvod, ne sme da dobije čistu nulu.',
      'Kada pravimo model, podatke delimo na trening, na kome model uči, i test, na kome ga proveravamo kao da je budućnost. Na vežbama je trening 2015. do 2022, a test 2023. do 2024. Parametre skaliranja računamo samo na treningu. U sklearn-u se to radi alatima MinMaxScaler i StandardScaler. Metoda fit pamti min i max, odnosno sredinu i devijaciju iz treninga, a transform ih primenjuje na test.',
      'U sveski su najveće normalizovane vrednosti u test skupu 4,52 za NVIDIA, 1,42 za S&P 500, 1,47 za Bitcoin i 0,56 za evro. Vrednosti izlaze iz opsega [0, 1] jer su cene 2024. bile više od svega iz perioda 2015. do 2022. To je očekivano i ispravno, jer model u stvarnosti ne zna buduće cene. Da je fit urađen na svim podacima, test bi bio tačno između 0 i 1, ali bi model tokom učenja znao najvišu cenu iz budućnosti.',
      'Isto važi za standardizaciju. Kada se StandardScaler nauči na dnevnim prinosima za 2015. do 2022, trening ima sredinu 0 i standardnu devijaciju 1. Na testu sredine u sveski iznose 0,05, 0,10, 0,03 i 0,01, a devijacije 0,68, 1,06, 0,72 i 0,82, jer je 2023. i 2024. bilo drugačije od 2015. do 2022. Standardizacija daje sredinu 0 i devijaciju 1 samo na skupu na kome je naučena.'
    ]);
    dodaj('p3-skaliranje', 'guided', [
      ['Primenite min-maks na [0,1; 0,9].', 'Uz min 80 i max 120 cena 100 daje (100 − 80) · 0,8 / 40 + 0,1 = 0,5. Cena 80 daje 0,1, cena 120 daje 0,9, a test cena 130 daje 0,1 + 0,8 · 50 / 40 = 1,1, pa je izvan opsega.'],
      ['Primenite deljenje maksimumom.', 'Cena 100 uz max 120 daje 100 / 120 ≈ 0,83. Ova metoda je ispravna samo za pozitivne vrednosti.']
    ]);
    sk.experiment.push('Promenite transformaciju na min-maks na [0,1; 0,9] i zapišite koliko test tačaka izlazi izvan opsega. Zatim izaberite deljenje maksimumom i proverite da li se broj menja.');
  }

  /* PCA i izbor atributa */
  const pc = koraci['p3-pca'];
  if (pc) {
    pc.table = {
      headers: ['Pristup', 'Šta radi', 'Primer'],
      rows: [
        ['izbor atributa (feature selection)', 'zadržava originalne promenljive koje su najrelevantnije', 'izbaciti High, Low i Open kada postoji Close'],
        ['ekstrakcija atributa (feature extraction)', 'pravi nove komponente iz postojećih promenljivih', 'PCA']
      ]
    };
    dodaj('p3-pca', 'theory', [
      'Dimenzije su atributi, odnosno kolone. Smanjujemo njihov broj, a čuvamo svojstva podataka, iz četiri razloga. Redundantnost znači da više promenljivih nosi sličnu informaciju. Šum znači da uklanjanje slabih ili nestabilnih obrazaca može pomoći. Efikasnost znači manje memorije i brže treniranje modela, a vizuelizacija znači svođenje na 2D ili 3D. Cena je mogući gubitak dela informacije.',
      'Za izbor atributa najjednostavnije je pogledati korelaciju. Pirsonov koeficijent meri linearnu vezu i pretpostavlja približno normalne podatke. Spirmanov meri vezu rangova, odnosno da li veća vrednost jednog prati veću vrednost drugog, ne zavisi od raspodele i radi i za ordinalne podatke. Na vežbama za NVIDIA Open, High, Low i Close imaju međusobnu korelaciju 1, jer nose praktično istu informaciju, a to je nivo cene tog dana. Obim trgovanja je drugačija informacija, sa Pirsonovom korelacijom −0,12 i Spirmanovom 0,059. Od pet kolona ostaju dve bez gubitka. Na SPY od 2015. do 2024. Open i Close imaju korelaciju 0,9997, a obim sa zatvaranjem −0,31 po Pirsonu i −0,34 po Spirmanu.',
      'Visoko korelisane atribute ponekad izbacujemo, a ponekad agregiramo u jedan. Korelaciju atributa sa izlazom, odnosno onim što predviđamo, proveravamo tek pri pravljenju modela i samo na trening skupu, inače dolazi do curenja podataka.',
      'PCA pravi nove kolone, glavne komponente, kao linearne kombinacije postojećih. Prva komponenta objašnjava što veći deo varijanse podataka, druga objašnjava najviše od onoga što je ostalo i nije korelisana sa prvom, i tako dalje. Pre PCA podatke standardizujemo kada su merne jedinice različite, inače bi kolona sa najvećim brojevima, obim trgovanja sa stotinama miliona, sama činila prvu komponentu.',
      'Na vežbama je za pet kolona NVIDIA prva komponenta oko 80% varijanse, a prve dve zajedno skoro 100%. PC1 ima skoro jednake težine na Open, High, Low i Close, a PC2 je skoro sav Volume. PCA je sam pronašao dve stvarne informacije u pet kolona, isto kao izbor atributa. Na SPY od 2015. do 2024. dobija se 82,5% i 17,5%, uz isti obrazac težina.',
      'PCA na standardizovanim dnevnim prinosima četiri sredstva daje drugačiju sliku. U sveski prva komponenta objašnjava samo oko 44%, a za 90% varijanse trebaju tri od četiri komponente. Prinosi su slabo korelisani, sa korelacijama oko 0,2 osim S&P 500 i NVIDIA, pa svako sredstvo nosi svoju informaciju. U PC1 najveće težine imaju S&P 500 i NVIDIA (po 0,66), što je zajedničko kretanje tržišta akcija, a PC2 je skoro sav EUR/USD (0,98). PCA mnogo pomaže kada su kolone jako povezane, a malo kada su skoro nezavisne, pa pre PCA pogledamo korelacionu matricu.'
    ]);
    dodaj('p3-pca', 'guided', [
      ['Pogledajte korelacionu matricu.', 'Open, High, Low i Close imaju korelaciju skoro 1, a obim ima malu i negativnu korelaciju sa cenom, pa su to dve različite informacije.'],
      ['Standardizujte pa primenite PCA.', 'Na SPY PC1 objašnjava oko 82,5% varijanse, a PC2 oko 17,5%. Težine na ceni su oko 0,49, a PC2 je oko 0,98 na obimu.'],
      ['Isključite standardizaciju.', 'Kada se obim izrazi u akcijama, njegova varijansa je neuporedivo veća, pa PC1 objašnjava gotovo svu varijansu i postaje skoro samo obim.']
    ]);
    pc.experiment.push('U drugoj simulaciji uporedite Pirsona i Spirmana, pa isključite standardizaciju i primetite kako udeo PC1 skače, što je posledica jedinica.');
  }

})();
