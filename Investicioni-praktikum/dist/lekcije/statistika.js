/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p2-prinosi': {
    context: [
      'Vremenska serija je niz opažanja xₜ zabeleženih u uzastopnim (ili nejednako razmaknutim) trenucima. Možemo je razložiti na trend (dugoročno kretanje nivoa), sezonalnost (obrazac koji se ponavlja u pravilnim intervalima) i šum (kratkoročna nepravilna kolebanja). Cene se beleže diskretno, po tiku, minutu ili danu, iako se trgovanje odvija gotovo kontinualno.',
      'Nivo cene sam po sebi ne govori mnogo, jer rast od 5 novčanih jedinica znači 5% za akciju od 100, ali svega 0,5% za akciju od 1000. Zbog toga analizu prebacujemo na prinose, koji su bezdimenzionalni i direktno uporedivi između različitih instrumenata.'
    ],
    theory: [
      'Prost prinos meri relativnu promenu između dve uzastopne cene, pa se za višeperiodski prinos prosti prinosi ne sabiraju, već množe po pravilu (1 + r₁)(1 + r₂)… − 1. Log-prinos predstavlja prirodni logaritam količnika cena i ima svojstvo aditivnosti kroz vreme, što ga čini izuzetno pogodnim za statističko modelovanje.',
      'Za male promene log-prinos približno je jednak prostom prinosu (ln(1 + r) ≈ r − r²/2), dok razlika raste sa veličinom promene, pa rast od 10% daje log-prinos od 9,53%, a pad od 10% daje −10,54%. U izveštajima se zbog razumljivosti najčešće koriste prosti prinosi, dok se u modelima koriste log-prinosi. Logaritamska transformacija nivoa (yₜ = ln Pₜ) može smanjiti asimetriju i stabilizovati varijansu, ali je definisana isključivo za pozitivne vrednosti i sama po sebi ne garantuje normalnost.'
    ],
    formulas: [
      ['Apsolutna promena', 'ΔPₜ = Pₜ − Pₜ₋₁'],
      ['Prost prinos', 'rₜ = (Pₜ − Pₜ₋₁) / Pₜ₋₁ = Pₜ / Pₜ₋₁ − 1'],
      ['Log-prinos', 'ℓₜ = ln(Pₜ / Pₜ₋₁) = ln Pₜ − ln Pₜ₋₁'],
      ['Višeperiodski', '1 + R = Π (1 + rₜ),  ln(1 + R) = Σ ℓₜ']
    ],
    note: 'Prost prinos se ponekad skraćeno zapisuje kao „Pₜ / Pₜ₋₁ − 100%”, ali je precizan zapis rₜ = Pₜ / Pₜ₋₁ − 1, što se u procentima zapisuje kao (Pₜ / Pₜ₋₁ − 1) · 100%.',
    exampleIntro: ['Cena raste sa 100 na 110, a zatim pada na 99.'],
    guided: [
      'Prvi prinos iznosi r₁ = 110/100 − 1 = 10%, a drugi r₂ = 99/110 − 1 = −10%.',
      'Zbir prostih prinosa iznosi 0%, ali stvarni ukupni prinos iznosi 99/100 − 1 = −1%, odnosno (1,10)(0,90) − 1 = −0,01.',
      'Log-prinosi iznose ln 1,1 = 0,0953 i ln 0,9 = −0,1054, a njihov zbir −0,0101 jednak je tačno ln 0,99, bez potrebe za množenjem.',
      'Iz toga sledi da pri računanju kumulativnog rezultata uvek sabiramo log-prinose ili množimo bruto prinose, a nikada ne sabiramo proste prinose.'
    ],
    experiment: ['Pomerite rast i pad i pratite razliku između zbira prostih prinosa i stvarnog ukupnog prinosa (efekat volatilnosti).'],
    practice: [
      'Simetričan rast i pad iste nenulte veličine ostavljaju gubitak, jer važi (1 + a)(1 − a) = 1 − a². Pri istoj aritmetičkoj sredini, veće rasipanje smanjuje složeni rast. Za male prinose približna veza geometrijskog proseka i varijanse glasi g ≈ μ − σ²/2.',
      'Kod podataka sa dividendama ili podelama akcija prinos se računa iz prilagođenih cena (adjusted close), inače podela 2:1 izgleda kao pad od 50%.'
    ],
    pitfalls: ['Sabiranje prostih prinosa kroz vreme.', 'Upoređivanje nivoa cena dve akcije umesto prinosa.', 'Log transformacija serije koja sadrži nule ili negativne vrednosti (npr. P/L).', 'Mešanje dnevnih i godišnjih prinosa bez anualizacije (σ_god ≈ σ_dan · √252 ako je zavisnost dnevnih prinosa zanemarljiva).'],
    task: 'Za niz cena 50, 55, 44, 48, 50 izračunajte proste i log-prinose, ukupni prinos na dva načina i proverite da se slažu. Koliki je aritmetički prosek prostih prinosa, a koliki stvarni prosečni (geometrijski) prinos po periodu?'
  },
  'p2-deskriptiva': {
    context: [
      'Pre bilo kog pravila trgovanja moramo da znamo kako izgleda „tipičan” dan i koliko su česti ekstremni dani. Deskriptivna statistika odgovara na tri pitanja: gde je centar raspodele, koliko su vrednosti rasute i kakav je oblik raspodele (asimetrija i repovi).',
      'Mnoge statističke metode pretpostavljaju normalnu raspodelu, ali dnevni prinosi akcija i valuta po pravilu imaju deblje repove, pa se padovi od 4 do 5 standardnih devijacija dešavaju znatno češće nego što normalna raspodela predviđa.'
    ],
    theory: [
      'Aritmetička sredina osetljiva je na ekstremne vrednosti i asimetriju raspodele, pa je medijana, odnosno 50. percentil, robusnija mera centra. Standardna devijacija uzorka, koja se računa deljenjem sa n − 1 (Beselova korekcija), opisuje rasipanje oko sredine. Kvantili dele uređene podatke na delove sa jednakim udelom opažanja, pa kvartili Q₁, Q₂ i Q₃ dele podatke na četiri dela, a percentil P₉₀ označava vrednost na kojoj ili ispod koje se nalazi oko 90% opažanja, pri čemu tačna vrednost zavisi od izabranog načina interpolacije.',
      'Asimetrija (skewness) je standardizovani treći centralni moment, dok je spljoštenost (kurtosis) četvrti. Četvrti stepen snažno naglašava velika odstupanja od sredine. Za normalnu raspodelu asimetrija iznosi 0, a spljoštenost 3, odnosno višak spljoštenosti je 0. Histogram prikazuje empirijsku raspodelu, a box plot kvartile, medijanu i moguće outliere izvan ograda Q₁ − 1,5·IQR i Q₃ + 1,5·IQR.',
      'Testovi normalnosti polaze od nulte hipoteze H₀ da podaci potiču iz normalne raspodele. Šapiro-Vilkov test pogodan je za manje uzorke, Jarque-Bera test zasniva se na asimetriji i spljoštenosti i često se koristi za finansijske podatke, a Kolmogorov-Smirnov test poredi empirijsku i teorijsku funkciju raspodele. Ako su parametri normalne raspodele procenjeni iz istog uzorka, klasični Kolmogorov-Smirnov test zahteva prilagođenu kalibraciju. Pri unapred zadatom nivou od 5% odbacujemo H₀ kada je p < 0,05. Veća p-vrednost samo znači da nemamo dovoljno dokaza protiv te hipoteze.'
    ],
    formulas: [
      ['Aritmetička sredina', 'x̄ = (1/n) Σ xᵢ'],
      ['St. devijacija uzorka', 's = √[ Σ (xᵢ − x̄)² / (n − 1) ]'],
      ['Interkvartilni raspon', 'IQR = Q₃ − Q₁'],
      ['Asimetrija / spljoštenost', 'S = m₃ / m₂^(3/2),  K = m₄ / m₂²', 'mₖ = (1/n) Σ (xᵢ − x̄)ᵏ'],
      ['Jarque-Bera', 'JB = n/6 · (S² + (K − 3)²/4)', 'pod H₀ približno χ² sa 2 stepena slobode za veliki nezavisan uzorak']
    ],
    exampleIntro: ['Posmatrajmo pet dnevnih prinosa koji iznose 0,4%, −0,2%, 0,1%, 0,3% i −3,0%.'],
    guided: [
      'Aritmetička sredina iznosi (0,4 − 0,2 + 0,1 + 0,3 − 3,0)/5 = −0,48%.',
      'Kada ih sortiramo (−3,0%, −0,2%, 0,1%, 0,3%, 0,4%), medijana iznosi 0,1%. Jedan loš dan povukao je aritmetičku sredinu daleko ispod tipičnog dana.',
      'Uz linearnu interpolaciju dobijamo Q₁ = −0,2 i Q₃ = 0,3, pa je IQR = 0,5, a donja ograda −0,2 − 0,75 = −0,95. Vrednost −3,0 je, dakle, mogući outlier.',
      'Iz ovoga sledi da sredinu i medijanu treba čitati zajedno, jer velika razlika između njih signalizira asimetriju ili ekstremne vrednosti.'
    ],
    experiment: ['Prebacujte se između normalne raspodele i raspodele sa debelim repovima pri istoj standardnoj devijaciji i pratite višak spljoštenosti, broj opažanja sa |z| > 3 i p-vrednost Jarque-Bera testa. Zatim smanjite veličinu uzorka na 30 i proverite koliko često test ne uspeva da otkrije nenormalnost.'],
    practice: [
      'Rizik zasnovan na σ i normalnoj raspodeli (na primer tvrdnja da se „pad veći od 3σ dešava jednom u 740 dana”) kod debelih repova sistematski potcenjuje verovatnoću velikih gubitaka. Zato se uz σ prate i empirijski kvantili (istorijski VaR) i najveći padovi.',
      'Pri velikom uzorku testovi normalnosti odbacuju H₀ i zbog sitnih, praktično nevažnih odstupanja, dok pri malom uzorku ne odbacuju ni velika. P-vrednost zato uvek čitajte zajedno sa veličinom uzorka i grafikonom (histogramom ili Q-Q dijagramom).'
    ],
    pitfalls: ['Tumačenje p ≥ 0,05 kao dokaza normalnosti.', 'Korišćenje sredine kao „tipične” vrednosti kod asimetričnih podataka.', 'Automatsko brisanje outliera pre provere da li su stvarni.', 'Deljenje sa n umesto n − 1 kod malog uzorka.'],
    task: 'Generišite uzorak sa debelim repovima (n = 250) i uzorak normalne raspodele istog σ. Zapišite za oba: x̄, medijanu, s, višak spljoštenosti, JB i p. Objasnite zašto bi pravilo „stop-loss na 3σ” bilo različito rizično u ta dva sveta.'
  },
  'p2-pokretni': {
    context: ['Šum otežava uočavanje trenda, pa pokretni prozor izglađuje seriju tako što svaku tačku zamenjuje sažetkom poslednjih k opažanja. Pokretni prosek je zbog toga osnova velikog broja tehničkih indikatora, uključujući SMA, EMA, MACD, Bollinger trake i Envelope.'],
    theory: [
      'Pokretni prosek MAₜ je aritmetička sredina poslednjih k vrednosti. Izglađuje kratkoročna kolebanja, ali reaguje na outliere i kasni približno (k − 1)/2 perioda za linearnim trendom. Pokretna medijana MMₜ je medijana istog prozora, pa je otpornija na ekstremne vrednosti i skokove, ali ima stepenast oblik i teže se analitički obrađuje.',
      'Eksponencijalni pokretni prosek (EMA) daje veću težinu novijim opažanjima i računa se kao EMAₜ = α xₜ + (1 − α) EMAₜ₋₁, uz α = 2/(k + 1). Manje kasni od SMA istog perioda, ali duže „pamti” stari šok, jer težine opadaju geometrijski i nikada ne postaju jednake nuli.',
      'Izbor dužine prozora k je kompromis. Mali prozor verno prati seriju, ali propušta i šum, dok veliki daje glatku krivu, ali kasni i odseca vrhove ciklusa. Za prvih k − 1 tačaka prosek nije definisan.'
    ],
    formulas: [
      ['Pokretni prosek', 'MAₜ = (1/k) Σᵢ₌₀ᵏ⁻¹ xₜ₋ᵢ'],
      ['Pokretna medijana', 'MMₜ = medijana(xₜ₋ₖ₊₁, …, xₜ)'],
      ['Eksponencijalni prosek', 'EMAₜ = α xₜ + (1 − α) EMAₜ₋₁,  α = 2/(k + 1)']
    ],
    exampleIntro: ['Posmatrajmo seriju 10, 11, 12, 40, 13, 14 sa prozorom dužine k = 3.'],
    guided: [
      'Pokretni prosek iznosi MA₃ = (10 + 11 + 12)/3 = 11, zatim MA₄ = (11 + 12 + 40)/3 = 21, MA₅ = 21,67 i MA₆ = 22,33.',
      'Pokretna medijana iznosi MM₃ = 11, zatim MM₄ = medijana(11, 12, 40) = 12, MM₅ = 13 i MM₆ = 14.',
      'Jedan skok na 40 podigao je prosek u tri uzastopna perioda za oko 10 jedinica, dok medijana na njega nije reagovala.',
      'Pre izbora metode morate da odgovorite na pitanje da li je vrednost 40 greška u podacima ili stvarni događaj. Izbor metode izglađivanja zavisi od odgovora.'
    ],
    experiment: ['Povećajte skok i veličinu prozora i uporedite RMSE i najveći otklon posle skoka za pokretni prosek i medijanu. Zatim uključite EMA i posmatrajte koliko brže reaguje na promenu nagiba.'],
    practice: ['U tehničkoj analizi pokretni prosek se koristi kao filter trenda, pri čemu cena iznad MA(200) označava uzlazni režim, zatim kao dinamička podrška ili otpor i u presecima kraćeg i dužeg proseka. U obradi signala, na primer kod praćenja pokreta, koristi se i za filtriranje šuma pre detekcije karakterističnih tačaka.'],
    pitfalls: ['Centriran pokretni prosek (koji koristi i buduće tačke) u istorijskoj simulaciji - curenje informacija.', 'Poređenje signala sa različitim prozorima bez uzimanja u obzir kašnjenja.', 'Optimizacija k samo na jednom periodu.'],
    task: 'Nađite najmanji k pri kojem MA ima manji RMSE od originalne serije pri šumu 2. Zatim pri istom k uporedite otklon posle skoka od 30 za MA i medijanu i objasnite razliku formulom.'
  },
  'p2-korelacija': {
    context: ['Diverzifikacija, izbor atributa i provera da li serija „pamti” svoju prošlost svode se na merenje zajedničkog kretanja. Korelacija između instrumenata određuje rizik portfolija, a autokorelacija prinosa govori da li postoji obrazac koji bi strategija mogla da iskoristi.'],
    theory: [
      'Pirsonov koeficijent r ∈ [−1, 1] meri jačinu i smer linearne veze, pri čemu vrednost blizu +1 označava jaku pozitivnu, vrednost blizu 0 slabu ili odsutnu linearnu, a vrednost blizu −1 jaku negativnu linearnu vezu. Pritom treba imati na umu da ekstremne vrednosti mogu snažno uticati na r.',
      'Spirmanov koeficijent je Pirsonov koeficijent izračunat na rangovima, pa meri monotonu, ali ne nužno linearnu vezu i otporniji je na ekstremne vrednosti. Kendalov τ je još jedna mera zasnovana na rangovima. Korelaciona matrica prikazuje koeficijente za sve parove promenljivih, pri čemu je dijagonala jednaka 1, a matrica je simetrična.',
      'Autokorelacija ρₖ = Corr(xₜ, xₜ₋ₖ) meri povezanost serije sa sopstvenom prošlošću na kašnjenju k. Autokorelaciona funkcija (ACF) otkriva sezonalnost, koja se ispoljava kao vrhovi na kašnjenjima p, 2p i tako dalje, i pomaže u izboru modela vremenskih serija, pa za pojedinačno kašnjenje koristimo približne granice ±1,96/√n kao orijentir pod pretpostavkom belog šuma.',
      'Korelacija ne podrazumeva uzročnost. Dve serije sa trendom, kao što su nivoi cena, mogu imati visoku korelaciju bez ikakve stvarne veze, što se naziva lažnom korelacijom, pa se korelacija u finansijama računa na prinosima.'
    ],
    formulas: [
      ['Pirsonov r', 'r = Σ(xᵢ − x̄)(yᵢ − ȳ) / √[Σ(xᵢ − x̄)² Σ(yᵢ − ȳ)²]'],
      ['Spirmanov ρ', 'ρ = r(rang x, rang y)', 'bez veza: 1 − 6Σdᵢ² / (n(n² − 1))'],
      ['Autokorelacija', 'ρₖ = Σₜ (xₜ − x̄)(xₜ₋ₖ − x̄) / Σₜ (xₜ − x̄)²']
    ],
    exampleIntro: ['Prinosi dve akcije u pet dana iznose za akciju A redom 1%, 2%, −1%, 0% i 3%, a za akciju B 2%, 3%, −2%, 1% i 5%.'],
    guided: [
      'Sredine iznose x̄ = 1 i ȳ = 1,8, pa su odstupanja za A redom 0, 1, −2, −1 i 2, a za B 0,2, 1,2, −3,8, −0,8 i 3,2.',
      'Zbir proizvoda odstupanja iznosi 0 + 1,2 + 7,6 + 0,8 + 6,4 = 16, zbir kvadrata za A iznosi 10, a za B 0,04 + 1,44 + 14,44 + 0,64 + 10,24 = 26,8.',
      'Koeficijent korelacije iznosi r = 16 / √(10 · 26,8) = 16 / 16,37 ≈ 0,977, što označava gotovo savršenu linearnu vezu.',
      'Rangovi su identični (A i B se kreću istim redosledom), pa je Spirmanov ρ = 1.'
    ],
    experiment: ['U prvoj simulaciji dodajte ekstremni par i nelinearnu monotonu vezu. U drugoj menjajte φ i sezonski period, pratite kako se menja oblik ACF-a, a zatim pređite na prve razlike.'],
    practice: [
      'Dnevni prinosi likvidnih instrumenata imaju autokorelaciju ρ₁ blizu nule, što je u skladu sa slabom formom efikasnosti tržišta. Kvadrati prinosa ili apsolutni prinosi, međutim, pokazuju izraženu autokorelaciju jer se volatilnost grupiše, pa posle burnog dana najčešće sledi još jedan buran dan.',
      'U pretprocesiranju visoko korelisani atributi nose redundantnu informaciju i mogu se odstraniti ili agregirati. Korelacija atributa sa izlazom deo je izgradnje modela i mora se računati isključivo na trening podacima kako ne bi došlo do curenja informacija.'
    ],
    pitfalls: ['Korelacija nivoa cena umesto prinosa.', 'Zaključivanje o uzročnosti.', 'Pretpostavka da je korelacija stabilna kroz vreme - u krizama raste.', 'Tumačenje ACF-a bez granica značajnosti je greška, jer se pri 24 kašnjenja jedno ili dva „značajna“ kašnjenja mogu očekivati i čisto slučajno.'],
    task: 'Podesite ρ = 0,3 i n = 30, pa n = 300. Objasnite zašto ista stvarna veza izgleda različito pouzdano. U ACF simulaciji pronađite φ za koje ρ₂ ≈ 0,25 i proverite pravilo ρₖ = φᵏ.'
  }
});
/* Simulacije ove lekcije */
/* P2 · Deskriptivna statistika, raspodela i normalnost */
stepWidgets.deskriptiva = {
  render: key => pgShell(key, 'Raspodela dnevnih prinosa', 'deskriptivna statistika i normalnost', [
    ['select', 'dist', 'Raspodela', [['n', 'Normalna'], ['t', 'Debeli repovi (Student t, 3 s.s.)'], ['ln', 'Asimetrična (desni rep)']], 't'],
    ['range', 'n', 'Broj opažanja n', 30, 600, 10, 250, 'raw'],
    ['range', 'sigma', 'Dnevna volatilnost σ, %', 0.5, 3, 0.1, 1.2, 'raw'],
    ['range', 'seed', 'Uzorak (seme)', 1, 40, 1, 7, 'raw'],
    ['check', 'outlier', 'Dodajte jedan ekstremni dan (−10%)', false]
  ], `<canvas class="ta-canvas" data-hist aria-label="Histogram prinosa"></canvas>
     ${pgLegend([['Histogram', '#9cc3de'], ['Normalna gustina sa istom μ i σ', pgPalette.b], ['Box plot: Q1-Q3, medijana, ograde 1,5·IQR', pgPalette.a]])}
     <div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(s.seed * 97 + 3), sd = s.sigma / 100;
    const xs = Array.from({length: s.n}, () => {
      if (s.dist === 'n') return 0.0003 + sd * pgNormal(rng);
      if (s.dist === 't') { const z = pgNormal(rng), v = pgNormal(rng) ** 2 + pgNormal(rng) ** 2 + pgNormal(rng) ** 2; return 0.0003 + sd * z / Math.sqrt(v / 3) / Math.sqrt(3); }
      return sd * (Math.exp(0.8 * pgNormal(rng)) - Math.exp(0.32)) / 1.1;
    });
    if (s.outlier) xs[Math.floor(s.n / 2)] = -0.10;
    const m = pgMean(xs), med = pgMedian(xs), st = pgStd(xs), sk = pgSkew(xs), ku = pgKurt(xs);
    const q1 = pgQuantile(xs, 0.25), q3 = pgQuantile(xs, 0.75), iqr = q3 - q1, lo = q1 - 1.5 * iqr, hi = q3 + 1.5 * iqr;
    const out = xs.filter(x => x < lo || x > hi).length, z3 = xs.filter(x => Math.abs((x - m) / st) > 3).length;
    const jb = s.n / 6 * (sk ** 2 + ku ** 2 / 4), p = Math.exp(-jb / 2);
    const bins = 25, mn = Math.min(...xs), mx = Math.max(...xs), bw = (mx - mn) / bins;
    const counts = Array(bins).fill(0); xs.forEach(x => counts[Math.min(bins - 1, Math.floor((x - mn) / bw))]++);
    const pdf = counts.map((_, i) => { const c = mn + (i + 0.5) * bw; return s.n * bw * Math.exp(-(((c - m) / st) ** 2) / 2) / (st * Math.sqrt(2 * Math.PI)); });
    const canvas = root.querySelector('[data-hist]');
    const {xAt} = pgChart(canvas, {height: 290, n: bins, xTick: i => pgPct(mn + i * bw, 1),
      panels: [{bars: {values: counts, color: () => '#9cc3de'}, lines: [{values: pdf, color: pgPalette.b, width: 2}], label: 'Broj dana po korpi', fmt: v => pgFix(v, 0)}]});
    const ctx = canvas.getContext('2d'), toX = v => xAt((v - mn) / bw - 0.5), y = 18;
    ctx.strokeStyle = pgPalette.a; ctx.lineWidth = 2;
    ctx.strokeRect(toX(q1), y - 7, toX(q3) - toX(q1), 14);
    ctx.beginPath(); ctx.moveTo(toX(med), y - 7); ctx.lineTo(toX(med), y + 7);
    ctx.moveTo(toX(Math.max(lo, mn)), y); ctx.lineTo(toX(q1), y); ctx.moveTo(toX(q3), y); ctx.lineTo(toX(Math.min(hi, mx)), y); ctx.stroke();
    ctx.fillStyle = pgPalette.down; xs.filter(x => x < lo || x > hi).forEach(x => { ctx.beginPath(); ctx.arc(toX(x), y, 2.5, 0, 7); ctx.fill(); });
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Sredina x̄', pgPct(m, 3)], ['Medijana', pgPct(med, 3)], ['St. devijacija s', pgPct(st, 3)],
      ['Asimetrija', pgFix(sk, 2)], ['Višak spljoštenosti', pgFix(ku, 2)], ['Q1 / Q3', pgPct(q1, 2) + ' / ' + pgPct(q3, 2)],
      ['IQR outlieri', String(out)], ['|z| > 3', String(z3)], ['Jarque-Bera', pgFix(jb, 1)], ['p-vrednost (χ², 2 s.s.)', p < 0.0001 ? '< 0,0001' : pgFix(p, 4), p < 0.05 ? 'neg' : 'pos']
    ]) + `<p class="ta-feedback">${p < 0.05 ? 'p < 0,05: odbacujemo H₀ da prinosi potiču iz normalne raspodele. ' : 'p ≥ 0,05: nemamo dovoljno dokaza protiv normalnosti, ali to ne dokazuje da je raspodela normalna, naročito kod malog n. '}${ku > 1 ? 'Pozitivan višak spljoštenosti znači deblje repove: ekstremni dani su češći nego što normalna raspodela predviđa, pa σ potcenjuje rizik velikih gubitaka.' : 'Spljoštenost je blizu normalne.'} ${Math.abs(m - med) > st * 0.05 ? 'Sredina i medijana se primetno razlikuju, pa proverite asimetriju i ekstremne vrednosti.' : ''}</p>`;
  })
};

/* P2 · Pokretni prosek i pokretna medijana */
stepWidgets.pokretni = {
  render: key => pgShell(key, 'Pokretni prosek naspram pokretne medijane', 'lokalni trend i šum', [
    ['range', 'k', 'Veličina prozora k', 3, 31, 2, 9, 'raw'],
    ['range', 'noise', 'Nivo šuma', 0, 4, 0.5, 1.5, 'raw'],
    ['range', 'spike', 'Veličina skoka (outlier)', 0, 30, 2, 18, 'raw'],
    ['check', 'ema', 'Prikažite i EMA istog perioda', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Serija i izglađivanje"></canvas>
     ${pgLegend([['Original', '#9fb0bd'], ['Pokretni prosek MA(k)', pgPalette.a], ['Pokretna medijana MM(k)', pgPalette.b], ['EMA(k)', pgPalette.c]])}
     <div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(11), n = 120;
    const xs = Array.from({length: n}, (_, t) => 100 + 0.12 * t + 6 * Math.sin(t / 14) + s.noise * pgNormal(rng) + (t === 60 ? s.spike : 0) + (t === 61 ? s.spike * 0.6 : 0));
    const ma = pgSMA(xs, s.k), mm = pgMovingMedian(xs, s.k), ema = pgEMA(xs, s.k);
    const lines = [{values: xs, color: '#9fb0bd', width: 1}, {values: ma, color: pgPalette.a}, {values: mm, color: pgPalette.b}];
    if (s.ema) lines.push({values: ema, color: pgPalette.c, dash: [5, 3]});
    pgChart(root.querySelector('[data-c]'), {height: 300, n, panels: [{lines, label: 'Vrednost serije'}], xLabel: 'Vreme t'});
    const truth = xs.map((_, t) => 100 + 0.12 * t + 6 * Math.sin(t / 14));
    const err = arr => Math.sqrt(pgMean(arr.map((v, i) => v === null ? null : (v - truth[i]) ** 2).filter(v => v !== null)));
    const peak = arr => Math.max(...arr.slice(60, 60 + s.k).map((v, i) => v === null ? 0 : v - truth[60 + i]));
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['RMSE MA naspram trenda', pgFix(err(ma), 2)], ['RMSE medijane', pgFix(err(mm), 2)],
      ['Najveći otklon MA posle skoka', pgFix(peak(ma), 2)], ['Najveći otklon medijane', pgFix(peak(mm), 2)],
      ['Kašnjenje MA ≈ (k−1)/2', pgFix((s.k - 1) / 2, 1) + ' perioda'], ['Izgubljeno na početku', (s.k - 1) + ' tačaka']
    ]) + `<p class="ta-feedback">Skok u trenutku t = 61 „razmazuje se“ kroz ceo prozor pokretnog proseka, jer svaka tačka u njemu učestvuje sa težinom 1/k, dok ga pokretna medijana praktično zanemaruje sve dok je zahvaćeno manje od polovine prozora. Veće k smanjuje šum, ali povećava kašnjenje i „odseca“ vrhove sinusnog talasa, pa izbor dužine prozora uvek predstavlja kompromis između glatkoće i brzine reakcije.</p>`;
  })
};

/* P2 · Autokorelacija */
stepWidgets.acf = {
  render: key => pgShell(key, 'Autokorelaciona funkcija (ACF)', 'zavisnost kroz vreme', [
    ['range', 'phi', 'Koeficijent AR(1) φ', -0.9, 0.95, 0.05, 0.6, 'raw'],
    ['range', 'season', 'Sezonski period (0 = bez)', 0, 24, 1, 0, 'raw'],
    ['range', 'n', 'Dužina serije n', 60, 600, 20, 240, 'raw'],
    ['select', 'what', 'Šta analiziramo', [['x', 'Samu seriju xₜ'], ['d', 'Prve razlike Δxₜ']], 'x']
  ], `<canvas class="ta-canvas" data-s aria-label="Serija"></canvas><canvas class="ta-canvas" data-a aria-label="ACF"></canvas>
     <p class="micro">Isprekidane linije: približne granice ±1,96/√n. Stubovi van njih ukazuju na statistički značajnu autokorelaciju na tom kašnjenju.</p><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(5); let x = 0;
    const xs = Array.from({length: s.n}, (_, t) => (x = s.phi * x + pgNormal(rng)) + (s.season ? 2 * Math.sin(2 * Math.PI * t / s.season) : 0));
    const series = s.what === 'd' ? xs.slice(1).map((v, i) => v - xs[i]) : xs;
    const acf = pgAcf(series, 24), band = 1.96 / Math.sqrt(series.length);
    pgChart(root.querySelector('[data-s]'), {height: 170, n: series.length, panels: [{lines: [{values: series, color: pgPalette.a, width: 1.2}], label: s.what === 'd' ? 'Δxₜ' : 'xₜ'}]});
    pgChart(root.querySelector('[data-a]'), {height: 190, n: 25, xTick: i => String(i), xLabel: 'Kašnjenje k',
      panels: [{min: -1, max: 1, bars: {values: acf, color: (v, i) => i === 0 ? '#9fb0bd' : Math.abs(v) > band ? pgPalette.b : '#9cc3de'}, hlines: [{y: band, color: pgPalette.a}, {y: -band, color: pgPalette.a}], label: 'ρₖ'}]});
    const sig = acf.slice(1).filter(v => Math.abs(v) > band).length;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['ρ₁', pgFix(acf[1], 3)], ['Teorijski ρ₁ za AR(1)', s.season ? '-' : pgFix(s.phi, 2)], ['ρ₂', pgFix(acf[2], 3)],
      ['Značajnih kašnjenja (1-24)', String(sig)], ['Granica ±1,96/√n', pgFix(band, 3)]
    ]) + `<p class="ta-feedback">Za AR(1) proces teorijski važi ρₖ = φᵏ, pa ACF opada geometrijski, a pri negativnom φ naizmenično menja znak. Sezonski period p proizvodi izražene vrhove na kašnjenjima p, 2p i tako dalje. Diferenciranje uklanja dugu memoriju nivoa serije, i upravo zato se u finansijama analiziraju prinosi, a ne nivoi cena.</p>`;
  })
};

/* P2 · Pirsonova i Spirmanova korelacija */
stepWidgets.korelacija = {
  render: key => pgShell(key, 'Pirson naspram Spirmana', 'zajedničko kretanje', [
    ['range', 'rho', 'Ciljna linearna veza ρ', -0.95, 0.95, 0.05, 0.6, 'raw'],
    ['range', 'n', 'Broj parova', 20, 300, 10, 80, 'raw'],
    ['check', 'outlier', 'Dodajte jedan ekstremni par', false],
    ['check', 'mono', 'Nelinearna, ali monotona veza (y = eˣ)', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Dijagram rasipanja"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(21);
    let xs = [], ys = [];
    for (let i = 0; i < s.n; i++) {
      const a = pgNormal(rng), b = pgNormal(rng);
      xs.push(a); ys.push(s.rho * a + Math.sqrt(1 - s.rho ** 2) * b);
    }
    if (s.mono) ys = xs.map(x => Math.exp(1.6 * x));
    if (s.outlier) { xs.push(4.5); ys.push(s.mono ? -3 : -6); }
    const pr = pgPearson(xs, ys), sr = pgSpearman(xs, ys);
    pgScatter(root.querySelector('[data-c]'), xs, ys, {fit: true, highlight: i => s.outlier && i === xs.length - 1, xName: 'Prinos X (standardizovan)', yName: 'Prinos Y', pointTitle: i => s.outlier && i === xs.length - 1 ? 'Ekstremni par' : 'Par ' + (i + 1)});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Pirsonov r', pgFix(pr, 3)], ['Spirmanov ρ (rangovi)', pgFix(sr, 3)], ['Razlika', pgFix(pr - sr, 3)], ['r² (udeo objašnjene varijanse)', pgPct(pr ** 2, 1)]
    ]) + `<p class="ta-feedback">${s.mono ? 'Veza je savršeno monotona, pa je Spirmanov koeficijent blizu 1, dok Pirson, koji meri samo linearnu vezu, ostaje niži. ' : ''}${s.outlier ? 'Jedna crvena tačka može znatno pomeriti Pirsonov koeficijent, dok je rang-korelacija otpornija, jer ekstrem dobija samo najviši rang. ' : ''}Korelacija ne govori o uzročnosti, a u finansijama se menja kroz vreme - u krizi korelacije između akcija obično rastu upravo kada je diverzifikacija najpotrebnija.</p>`;
  })
};
/* P2 · Prost i log-prinos */
stepWidgets.prinosi = {
  render: key => pgShell(key, 'Prost prinos, log-prinos i efekat volatilnosti', 'prinosi', [
    ['range', 'up', 'Rast u periodima naviše, %', 0, 50, 1, 10, 'raw'],
    ['range', 'down', 'Pad u periodima naniže, %', 0, 50, 1, 10, 'raw'],
    ['range', 'pairs', 'Broj ciklusa (rast pa pad)', 1, 20, 1, 5, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Putanja cene"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const path = [100], simple = [], logs = [];
    for (let i = 0; i < s.pairs; i++) [s.up / 100, -s.down / 100].forEach(r => { path.push(path.at(-1) * (1 + r)); simple.push(r); logs.push(Math.log(1 + r)); });
    const total = path.at(-1) / 100 - 1, arith = pgMean(simple), geo = (path.at(-1) / 100) ** (1 / simple.length) - 1;
    pgChart(root.querySelector('[data-c]'), {height: 230, n: path.length, xTick: i => String(i), xLabel: 'Period',
      panels: [{label: 'Cena', lines: [{values: path, color: pgPalette.a, dots: () => true, dotColor: pgPalette.a}], hlines: [{y: 100, label: 'početak'}]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Zbir prostih prinosa', pgPct(pgSum(simple), 2)], ['Stvarni ukupni prinos', pgPct(total, 2), total < 0 ? 'neg' : 'pos'],
      ['Zbir log-prinosa', pgFix(pgSum(logs), 4)], ['ln(1 + ukupni)', pgFix(Math.log(1 + total), 4)],
      ['Aritmetički prosek po periodu', pgPct(arith, 3)], ['Geometrijski prosek po periodu', pgPct(geo, 3)]
    ]) + `<p class="ta-feedback">Zbir log-prinosa uvek je jednak ln(1 + ukupni prinos), dok za zbir prostih prinosa to ne važi. Pri jednakom rastu i padu za iznos a ukupni rezultat po ciklusu iznosi (1 + a)(1 − a) − 1 = −a² < 0, što znači da volatilnost sama po sebi umanjuje složeni prinos.</p>`;
  })
};
Object.assign(dopuna, {
  'p2-prinosi': {
    teorija: [
      'Cena je nivo, a prinos je promena nivoa izražena u odnosu na početnu vrednost. Statistička analiza se gotovo uvek sprovodi na prinosima, jer su cene nestacionarne, odnosno njihov prosek i varijansa se menjaju kroz vreme, dok su prinosi pogodniji za poređenje instrumenata različitih cena. I kod prinosa se proseci i volatilnost mogu menjati između režima, pa stacionarnost treba proveriti.',
      'Prost i logaritamski prinos za male promene daju gotovo iste vrednosti, ali se razlikuju kod velikih promena i pri sabiranju kroz vreme. Prost prinos je prirodan za portfolio, jer je prinos portfolija ponderisani zbir prostih prinosa pojedinačnih hartija, dok je logaritamski prirodan za vremensku agregaciju, jer se log-prinosi sabiraju.'
    ],
    formule: [
      ['Prinos portfolija', 'Rₚ = Σ wᵢ Rᵢ', 'važi za proste, ali ne i za log-prinose']
    ],
    primer: {
      naslov: 'Tri dana trgovanja',
      uvod: 'Cena akcije tokom tri dana raste sa 200 na 210, zatim pada na 189 i završava na 198.',
      koraci: [
        'Prosti prinosi iznose 210/200 − 1 = 5%, 189/210 − 1 = −10% i 198/189 − 1 ≈ 4,76%.',
        'Zbir prostih prinosa iznosi −0,24%, ali stvarni ukupni prinos iznosi 198/200 − 1 = −1%, jer se prinosi moraju množiti kao 1,05 · 0,90 · 1,0476 − 1 ≈ −1%.',
        'Log-prinosi iznose 0,0488, −0,1054 i 0,0465, a njihov zbir −0,0101 = ln(198/200), pa sabiranje ovde daje tačan rezultat.',
        'Aritmetički prosek prostih prinosa (−0,08%) precenjuje prosečan rast, dok geometrijski prosek (≈ −0,33% dnevno) daje isti konačni kapital kada se ponavlja tri puta.'
      ],
      zakljucak: 'Kada izveštavate o ukupnom rezultatu ulaganja, koristite složeni ili geometrijski prinos, a kada radite statistiku na dnevnim podacima, log-prinosi su praktičniji.'
    },
    citanje: [
      'Grafikon prikazuje putanju cene koja naizmenično raste i pada za zadati procenat, pa je putanja posle svakog ciklusa niža od početne.',
      'Uporedite aritmetički i geometrijski prosek u očitavanju. Aritmetički prosek je nula kada su rast i pad isti, ali geometrijski je negativan, i upravo ta razlika predstavlja gubitak zbog volatilnosti.',
      'Povećajte procenat rasta i pada i pratite kako razlika raste približno sa kvadratom promene, pa dvostruko veće oscilacije daju oko četiri puta veći gubitak.',
      'Povećajte broj ciklusa i uočite da se gubitak akumulira, pa je kod volatilnih instrumenata razlika između prosečnog i stvarnog prinosa velika.'
    ]
  },
  'p2-deskriptiva': {
    teorija: [
      'Deskriptivna statistika sažima seriju prinosa u nekoliko brojeva koji opisuju centar, rasipanje i oblik raspodele. Za finansijske prinose oblik je posebno važan, jer raspodele finansijskih prinosa često imaju pozitivan višak spljoštenosti i više velikih odstupanja nego normalna raspodela sa istom varijansom, pa se ekstremni dani dešavaju znatno češće nego što bi normalni model predvideo.',
      'Zbog toga se rizik ne opisuje samo standardnom devijacijom, već i kvantilima, odnosno vrednošću ispod koje se nalazi određeni procenat najgorih dana. Istorijski VaR na nivou 95% je upravo 5. percentil raspodele prinosa i odgovara na pitanje koliki gubitak nije premašen u 95% dana.'
    ],
    formule: [
      ['Asimetrija', 'g₁ = (1/n) Σ ((xᵢ − x̄)/s)³'],
      ['Višak spljoštenosti', 'g₂ = (1/n) Σ ((xᵢ − x̄)/s)⁴ − 3'],
      ['Istorijski VaR 95%', 'VaR = −P₅(prinosi)']
    ],
    primer: {
      naslov: 'Dve akcije sa istom volatilnošću',
      uvod: 'Akcije A i B imaju istu dnevnu standardnu devijaciju od 1,5%, ali akcija B ima višak spljoštenosti 6, a akcija A približno 0.',
      koraci: [
        'Po normalnom modelu dan sa padom većim od 4,5% (tri standardne devijacije) javlja se u oko 0,13% dana, odnosno otprilike jednom u tri godine.',
        'Za akciju A to je približno tačno, ali za akciju B takvi dani se u istoriji javljaju nekoliko puta godišnje.',
        'Istorijski VaR 99% za akciju B je zato veći nego za akciju A, iako je standardna devijacija ista.',
        'Jarque-Bera test za akciju B daje veliku vrednost i p-vrednost blizu nule, pa odbacujemo pretpostavku normalnosti.'
      ],
      zakljucak: 'Dve serije sa istom volatilnošću mogu imati vrlo različit rizik ekstremnih gubitaka, pa uz standardnu devijaciju uvek pogledajte repove raspodele.'
    },
    citanje: [
      'Histogram prikazuje koliko je dana palo u svaki interval prinosa, a kriva normalne gustine pokazuje kako bi histogram izgledao da je raspodela normalna sa istom sredinom i devijacijom. Box plot ispod prikazuje kvartile, medijanu i ograde za ekstremne vrednosti.',
      'Izaberite raspodelu sa debelim repovima i uočite da su stubovi u sredini viši, a na krajevima postoje dani daleko od centra koje normalna kriva gotovo ne predviđa.',
      'U očitavanju pratite višak spljoštenosti i broj IQR outliera. Kod normalne raspodele višak spljoštenosti je blizu nule, a izvan ograda 1,5·IQR nalazi se manje od 1% dana.',
      'P-vrednost Jarque-Bera testa ispod 0,05 znači da odbacujemo normalnost. Smanjite broj opažanja i uočite da test tada često ne uspeva da otkrije i očigledno odstupanje.',
      'Dodajte jedan ekstremni dan i uporedite promenu sredine i medijane. Sredina se pomera, a medijana gotovo ne, što pokazuje robusnost medijane.'
    ]
  },
  'p2-pokretni': {
    teorija: [
      'Pokretne statistike računaju se nad prozorom fiksne dužine koji klizi kroz seriju, pa u svakom trenutku opisuju lokalno ponašanje serije. Pokretni prosek je linearni filter niskih frekvencija, jer propušta spore promene (trend) i prigušuje brze (šum), dok je pokretna medijana nelinearni filter koji je otporan na pojedinačne skokove.',
      'Svaki filter koji koristi samo prošle podatke nužno kasni za serijom. Za pokretni prosek dužine k kašnjenje iznosi približno (k − 1)/2 perioda, što objašnjava zašto signali zasnovani na dugim prosecima dolaze kasno, ali su stabilniji.'
    ],
    formule: [
      ['Približno kašnjenje MA', 'kašnjenje ≈ (k − 1)/2']
    ],
    primer: {
      naslov: 'Pogrešna cena u podacima',
      uvod: 'Serija cena glasi 50, 51, 50, 52, 510, 53, 52, pri čemu je 510 greška u unosu (umesto 51).',
      koraci: [
        'Pokretni prosek dužine 3 na petoj tački iznosi (50 + 52 + 510)/3 ≈ 204, pa jedna greška pravi lažni „skok“ koji traje tri perioda.',
        'Pokretna medijana dužine 3 na istoj tački iznosi medijana(50, 52, 510) = 52, pa greška praktično nema uticaja.',
        'Na sledeće dve tačke prosek i dalje iznosi oko 205 i 205, dok medijana iznosi 53 i 53.',
        'Pravilo trgovanja zasnovano na preseku cene i proseka dalo bi lažne signale, dok bi pravilo zasnovano na medijani ostalo mirno.'
      ],
      zakljucak: 'Pokretna medijana je dobar izbor za čišćenje podataka i za detekciju grešaka, dok je pokretni prosek prirodniji za praćenje trenda na proverenim podacima.'
    },
    citanje: [
      'Na grafikonu su originalna serija sa šumom i jednim skokom, pokretni prosek MA(k) i pokretna medijana MM(k) iste dužine, a boje su objašnjene u legendi.',
      'Posmatrajte deo posle skoka. Prosek se podiže i ostaje povišen tačno k perioda, dok medijana skok gotovo ne beleži.',
      'U očitavanju „Najveći otklon MA posle skoka“ pokazuje koliko je prosek pomeren jednom tačkom. Uporedite ga sa otklonom medijane.',
      'Povećajte k i uočite da su obe krive glađe, ali da kasnije prate promenu nagiba i odsecaju vrhove talasa, što je cena izglađivanja.',
      'Uključite EMA i uočite da reaguje brže od običnog proseka iste dužine, jer novijim podacima daje veću težinu.'
    ]
  },
  'p2-korelacija': {
    teorija: [
      'Korelacija meri koliko se dve promenljive zajedno kreću i ključna je za diverzifikaciju, jer rizik portfolija zavisi ne samo od volatilnosti pojedinačnih hartija, već i od njihove međusobne korelacije. Dve hartije sa korelacijom blizu 1 ne smanjuju rizik kada se kombinuju, dok hartije sa niskom ili negativnom korelacijom značajno ga smanjuju.',
      'Autokorelacija primenjuje istu ideju na jednu seriju i njene prethodne vrednosti. Ako su prinosi autokorelisani, prošli prinosi nose informaciju o budućim, što bi bilo osnova za predviđanje. Kod likvidnih tržišta autokorelacija dnevnih prinosa obično je blizu nule, ali je autokorelacija apsolutnih prinosa pozitivna, što znači da se mirni i burni periodi grupišu.'
    ],
    formule: [
      ['Spirmanov koeficijent', 'ρ = 1 − 6 Σ dᵢ² / (n(n² − 1))', 'dᵢ je razlika rangova'],
      ['Varijansa dva sredstva', 'σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂']
    ],
    primer: {
      naslov: 'Diverzifikacija dve akcije',
      uvod: 'Dve akcije imaju godišnju volatilnost od 20%, a portfolio ih sadrži u jednakom odnosu.',
      koraci: [
        'Ako je korelacija 1, volatilnost portfolija iznosi √(0,25 · 0,04 + 0,25 · 0,04 + 2 · 0,25 · 1 · 0,04) = 20%, pa diverzifikacije nema.',
        'Ako je korelacija 0, volatilnost iznosi √(0,01 + 0,01) ≈ 14,1%.',
        'Ako je korelacija −0,5, volatilnost iznosi √(0,02 − 0,01) = 10%.',
        'Ista dva sredstva, sa istim pojedinačnim rizikom, daju portfolio čiji se rizik prepolovi samo zbog niže korelacije.'
      ],
      zakljucak: 'Zato je procena korelacije, i njene stabilnosti kroz vreme, jedan od najvažnijih zadataka u upravljanju portfolijom. U krizama korelacije rastu, pa diverzifikacija slabi upravo kada je najpotrebnija.'
    },
    citanje: [
      'Na dijagramu rasipanja svaka tačka je jedan par prinosa. Što je oblak uži i izduženiji, veza je jača, a r² pokazuje koliki udeo varijanse jedne promenljive objašnjava linearna veza sa drugom.',
      'Uporedite Pirsonov i Spirmanov koeficijent u očitavanju. Kada dodate ekstremni par, Pirsonov se naglo menja, a Spirmanov ostaje stabilan, jer rangovi ograničavaju uticaj ekstremne vrednosti.',
      'Kod nelinearne monotone veze Spirmanov koeficijent je blizu 1, a Pirsonov znatno niži, jer Pirson meri samo linearnu vezu.',
      'Na ACF grafikonu izlazak stuba iz isprekidanih granica privlači pažnju na pojedinačno kašnjenje. Granice su orijentir za beli šum i ne koriguju istovremeni pregled više kašnjenja. Za AR(1) proces stubovi opadaju geometrijski, a sezonski period daje vrhove na višekratnicima perioda.'
    ]
  },
  'termin-2': {
    teorija: [
      'Python vežba povezuje teoriju sa praksom tako što iste formule primenjuje na dve stvarne serije cena. Dnevni prinosi dobijaju se metodom pct_change, ukupni rast proizvodom faktora 1 + r, a pokretna volatilnost metodom rolling(k).std(). Ova tri koraka čine osnovu gotovo svake analize finansijskih serija.',
      'Pokretna volatilnost pokazuje da rizik nije konstantan, već se menja kroz vreme i grupiše u periode, što je pojava poznata kao grupisanje volatilnosti. Zbog toga procena rizika na osnovu cele istorije može biti potcenjena u burnim, a precenjena u mirnim periodima.'
    ],
    formule: [
      ['Pokretna volatilnost', 'σₜ(k) = √( Σⱼ₌₀ᵏ⁻¹ (rₜ₋ⱼ − r̄ₜ)² / (k − 1) )'],
      ['Anualizovana volatilnost', 'σ_god ≈ σ_dnevna · √252'],
      ['Ukupan rast', 'Vₙ = 100 · Π (1 + rₜ)']
    ],
    primer: {
      naslov: 'Anualizacija volatilnosti',
      koraci: [
        'Dnevna standardna devijacija prinosa iznosi 1,2%.',
        'Godišnja volatilnost je približno 1,2% · √252 ≈ 1,2% · 15,87 ≈ 19%.',
        'Ako pokretna volatilnost u poslednjih 20 dana iznosi 2,5% dnevno, to odgovara godišnjoj volatilnosti od oko 40%, pa je trenutni rizik dvostruko veći od istorijskog proseka.'
      ],
      zakljucak: 'Upravljači rizikom zato veličinu pozicije često prilagođavaju trenutnoj, a ne istorijskoj volatilnosti.'
    },
    citanje: [
      'Grafikon vrednosti pokazuje koliko je početnih 100 vredelo kroz vreme za svaku seriju, pa nagib krive odgovara ukupnom rastu.',
      'Grafikon pokretne volatilnosti pokazuje periode mira i nemira. Mesta sa najvećim razmakom između krivih su periodi u kojima se rizik dve serije najviše razlikuje.',
      'Kratak prozor brzo reaguje na veliki skok, ali jednako brzo zaboravlja, dok dugačak prozor daje stabilniju, ali sporiju procenu.',
      'Pokretna korelacija pokazuje da veza između dve serije nije stalna, što je važno za procenu diverzifikacije.'
    ]
  }
});
Object.assign(praksaSlucaj, {
  'p2-prinosi': {
    naslov: 'Fond koji „u proseku ne gubi“',
    situacija: 'Fond u izveštaju navodi da je prosečan mesečni prinos bio 0%, jer je naizmenično imao mesece sa +10% i −10%.',
    vizual: {
      tip: 'linije', jedinica: '€', xIme: 'Mesec', x: ['0', '1', '2', '3', '4', '5', '6', '7', '8'],
      serije: [
        {ime: 'Utisak iz aritmetičkog proseka', uloga: 'greska', vrednosti: [100, 100, 100, 100, 100, 100, 100, 100, 100]},
        {ime: 'Stvarna vrednost uloga', uloga: 'ispravno', vrednosti: [100, 110, 99, 108.9, 98.01, 107.81, 97.03, 106.73, 96.06]}
      ],
      opis: 'Posle osam meseci ulog od 100 vredi 96,06, iako je aritmetički prosek prinosa nula.'
    },
    greska: {naslov: 'Aritmetički prosek kao mera rasta', tekst: 'Prosek od 0% sugeriše da je ulog sačuvan, ali se prinosi množe, pa svaki par +10% i −10% smanjuje vrednost za 1%.'},
    ispravno: {naslov: 'Geometrijski prosek i ukupni prinos', tekst: 'Ukupni prinos je 96,06 / 100 − 1 ≈ −3,9%, a geometrijski prosek oko −0,5% mesečno, što tačno opisuje šta se desilo sa novcem.'},
    pouka: 'Kada izveštavate o rastu kapitala, koristite složeni ili geometrijski prinos, jer volatilnost sama po sebi smanjuje rezultat.'
  },
  'p2-deskriptiva': {
    naslov: 'Rizik procenjen normalnom raspodelom',
    situacija: 'Analitičar procenjuje koliko često akcija može da padne više od tri standardne devijacije u jednom danu i za to koristi normalnu raspodelu.',
    vizual: {
      tip: 'stubovi', jedinica: 'dana godišnje',
      stavke: [
        {oznaka: 'Normalni model', vrednost: 0.34, uloga: 'greska'},
        {oznaka: 'Ilustrativni istorijski uzorak', vrednost: 4, uloga: 'ispravno'}
      ],
      opis: 'Broj dana sa padom većim od tri standardne devijacije u prosečnoj godini.'
    },
    greska: {naslov: 'Pretpostavka normalnosti', tekst: 'Normalni model kaže da se takav dan desi otprilike jednom u tri godine, pa rizik ekstremnih gubitaka izgleda zanemarljivo.'},
    ispravno: {naslov: 'Provera repova na podacima', tekst: 'U ovom ilustrativnom uzorku ima četiri takva dana godišnje. Na stvarnim podacima prebrojte prekoračenja i navedite dužinu perioda. Test normalnosti sam ne procenjuje učestalost padova.'},
    pouka: 'Standardna devijacija opisuje uobičajene dane, a za planiranje gubitaka važni su repovi raspodele.'
  },
  'p2-pokretni': {
    naslov: 'Jedna pogrešna cena i lažni signal',
    situacija: 'U seriji cena pojavila se greška u unosu, 80 umesto 52. Strategija kupuje kada pokretni prosek dužine 3 naglo poraste.',
    vizual: {
      tip: 'linije', jedinica: 'din', xIme: 'Dan', x: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
      serije: [
        {ime: 'Cena sa greškom u unosu', uloga: 'osnova', vrednosti: [50, 51, 50, 52, 80, 53, 52, 53, 54]},
        {ime: 'Pokretni prosek MA(3)', uloga: 'greska', vrednosti: [null, null, 50.3, 51, 60.7, 61.7, 61.7, 52.7, 53]},
        {ime: 'Pokretna medijana MM(3)', uloga: 'ispravno', vrednosti: [null, null, 50, 51, 52, 53, 53, 53, 53]}
      ],
      oznake: [{i: 4, serija: 1, tekst: 'lažni skok proseka', uloga: 'greska'}],
      opis: 'Prosek ostaje povišen tri dana posle jedne pogrešne cene, a medijana je gotovo ne primećuje.'
    },
    greska: {naslov: 'Signal iz neproverenih podataka', tekst: 'Pokretni prosek prenosi grešku na tri uzastopna dana, pa strategija kupuje na skoku koji se nikada nije desio.'},
    ispravno: {naslov: 'Provera i robusni filter', tekst: 'Podaci se pre računanja signala proveravaju, a za otkrivanje grešaka koristi se pokretna medijana, koja ne reaguje na pojedinačne skokove.'},
    pouka: 'Linearni filteri prenose svaku grešku u podacima, pa čišćenje podataka mora prethoditi računanju signala.'
  },
  'p2-korelacija': {
    naslov: 'Diverzifikacija koja nestane u krizi',
    situacija: 'Portfolio je sastavljen od dve akcije čija je korelacija u mirnim godinama bila oko 0,3, pa je investitor očekivao znatno smanjenje rizika.',
    vizual: {
      tip: 'linije', jedinica: 'korelacija', xIme: 'Mesec', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [
        {ime: 'Pretpostavljena korelacija', uloga: 'greska', vrednosti: [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3]},
        {ime: 'Pokretna korelacija prinosa', uloga: 'ispravno', vrednosti: [0.28, 0.32, 0.3, 0.35, 0.31, 0.45, 0.72, 0.86, 0.84, 0.6, 0.42, 0.35]}
      ],
      oznake: [{i: 7, serija: 1, tekst: 'kriza', uloga: 'ispravno'}],
      opis: 'U kriznim mesecima korelacija raste na 0,86, pa portfolio pada gotovo kao jedna akcija.'
    },
    greska: {naslov: 'Jedna korelacija za sva vremena', tekst: 'Procena iz mirnog perioda koristi se kao da je stalna, pa je rizik portfolija u krizi znatno potcenjen.'},
    ispravno: {naslov: 'Pokretna korelacija i stres scenario', tekst: 'Korelacija se prati kroz vreme, a rizik portfolija se proverava i pri korelaciji bliskoj 1, kakva se viđa u krizama.'},
    pouka: 'Diverzifikacija najviše slabi upravo kada je najpotrebnija, pa korelaciju procenjujte i u nepovoljnim uslovima.'
  },
  'termin-2': {
    naslov: 'Godišnja volatilnost od 300%',
    situacija: 'Student izračuna dnevnu volatilnost od 1,2% i, da bi dobio godišnju vrednost, pomnoži je brojem trgovačkih dana.',
    vizual: {
      tip: 'stubovi', jedinica: '%',
      stavke: [
        {oznaka: 'Dnevna volatilnost', vrednost: 1.2, uloga: 'osnova'},
        {oznaka: 'Pomnoženo sa 252', vrednost: 302.4, uloga: 'greska'},
        {oznaka: 'Pomnoženo sa √252', vrednost: 19, uloga: 'ispravno'}
      ],
      opis: 'Ista dnevna volatilnost daje potpuno različite godišnje vrednosti u zavisnosti od pravila anualizacije.'
    },
    greska: {naslov: 'Linearno skaliranje standardne devijacije', tekst: 'Varijansa se sabira kroz vreme, a standardna devijacija ne, pa množenje sa 252 daje besmislenih 302%.'},
    ispravno: {naslov: 'Skaliranje korenom vremena', tekst: 'Za nezavisne dnevne prinose godišnja volatilnost je dnevna pomnožena sa √252, odnosno oko 19%.'},
    pouka: 'Prinos se skalira vremenom, a volatilnost korenom vremena.'
  }
});
Object.assign(praksaSlucaj2, {
  'p2-korelacija': {
    naslov: 'Zlato kao zaštita koja jednom ne zaštiti',
    situacija: 'Investitor drži akcije i zlato, jer je korelacija njihovih mesečnih prinosa u prethodnih pet godina bila oko −0,2. U trenutku naglog manjka likvidnosti fondovi prodaju sve što mogu da prodaju, pa i zlato.',
    vizual: {
      tip: 'linije', jedinica: 'indeks', xIme: 'Nedelja', x: ['1', '', '3', '', '5', '', '7', '', '9', ''],
      serije: [
        {ime: 'Akcije', uloga: 'greska', vrednosti: [100, 101, 99, 94, 86, 82, 84, 88, 91, 93]},
        {ime: 'Zlato', uloga: 'osnova', vrednosti: [100, 100.5, 100, 97, 93, 95, 99, 103, 105, 106]}
      ],
      oznake: [{i: 4, serija: 1, tekst: 'oba padaju', uloga: 'greska'}],
      opis: 'U prve dve nedelje krize zlato pada zajedno sa akcijama, a zaštitnu ulogu preuzima tek kasnije.'
    },
    greska: {naslov: 'Oslonac na prosečnu korelaciju', tekst: 'Investitor očekuje da zlato poraste baš kada akcije padaju i zato ne drži gotovinu. Kada mu zatreba novac za poziv za doplatu, mora da proda zlato sa gubitkom.'},
    ispravno: {naslov: 'Zaštita za prve dane krize', tekst: 'Deo portfolija se drži u gotovini ili kratkim državnim zapisima, koji ne padaju u šoku likvidnosti. Zlato ostaje zaštita za duži horizont.'},
    tok: [
      {i: 3, naslov: 'Mirno tržište', tekst: 'Akcije i zlato se kreću gotovo nezavisno, kao što pokazuje istorijska korelacija.'},
      {i: 5, naslov: 'Šok likvidnosti', tekst: 'Akcije padaju 14%, a zlato 7%, pa je korelacija u ovim nedeljama pozitivna, jer učesnici prodaju sve što je likvidno.'},
      {i: 8, naslov: 'Zaštita se vraća', tekst: 'Kada se tržište smiri, zlato raste iznad početne vrednosti, a investitor koji je morao da ga proda u petoj nedelji propušta taj oporavak.'},
      {i: 10, naslov: 'Pravilo', tekst: 'Za svaku zaštitu proverite kako se ponašala u najgorim nedeljama prošlih kriza, a ne samo kakva je prosečna korelacija.'}
    ]
  }
});
Object.assign(praksaTok, {
  'p2-prinosi': [
    {i: 3, naslov: 'Posle dva meseca', tekst: 'Rast od 10% i pad od 10% daju aritmetički prosek prinosa jednak nuli, ali ulog od 100 vredi 99, jer je 1,1 · 0,9 = 0,99.'},
    {i: 5, naslov: 'Gubitak se ponavlja', tekst: 'Svaki naredni par takvih meseci umanjuje vrednost za još 1%, pa posle četiri meseca ulog vredi 98,01.'},
    {i: 9, naslov: 'Kraj perioda', tekst: 'Posle osam meseci ulog vredi 96,06, iako je prosečan mesečni prinos i dalje nula. Kada upoređujete fondove, zato tražite složeni godišnji prinos (CAGR), a ne prosečan mesečni prinos.'}
  ],
  'p2-deskriptiva': [
    {i: 1, naslov: 'Šta kaže normalni model', tekst: 'Prema normalnoj raspodeli, pad veći od tri standardne devijacije ima verovatnoću od oko 0,135%, pa se u 252 trgovačka dana očekuje približno 0,34 takvih dana godišnje.'},
    {i: 2, naslov: 'Šta kaže istorija', tekst: 'U stvarnim podacima takvih dana ima oko četiri godišnje, što je više od deset puta više od očekivanog. Za procenu gubitaka zato koristite istorijske kvantile i stres scenarije, a ne samo standardnu devijaciju.'}
  ],
  'p2-pokretni': [
    {i: 4, naslov: 'Mirna serija', tekst: 'Cena se kreće između 50 i 52, a pokretni prosek i pokretna medijana prate je gotovo identično.'},
    {i: 5, naslov: 'Pogrešan unos', tekst: 'U podacima se umesto 52 pojavljuje 80. Pokretni prosek zbog toga skače na 60,7 i šalje signal za kupovinu, dok medijana ostaje na 52.'},
    {i: 7, naslov: 'Greška još traje', tekst: 'Dva dana kasnije prosek je i dalje oko 61,7, jer pogrešna vrednost ostaje u prozoru, pa strategija koja kupuje na skoku proseka drži poziciju bez stvarnog razloga.'},
    {i: 9, naslov: 'Šta da radite u praksi', tekst: 'Pre računanja signala proverite sve dnevne promene veće od, na primer, 15% i uporedite ih sa drugim izvorom podataka. Pokretna medijana pritom može da posluži kao jednostavan automatski detektor ovakvih grešaka.'}
  ],
  'p2-korelacija': [
    {i: 5, naslov: 'Mirni meseci', tekst: 'Pokretna korelacija je oko 0,3, baš kao što je investitor pretpostavio, pa diverzifikacija smanjuje rizik portfolija.'},
    {i: 8, naslov: 'Kriza', tekst: 'Korelacija skače na 0,86, obe akcije padaju istovremeno i portfolio gubi gotovo kao da je ceo kapital uložen u jednu akciju.'},
    {i: 12, naslov: 'Kako da primenite', tekst: 'Rizik portfolija izračunajte dva puta, jednom sa uobičajenom korelacijom, a drugi put sa korelacijom bliskom jedinici. Ako je gubitak u drugom scenariju neprihvatljiv, izloženost smanjite unapred, a ne tek kada kriza počne.'}
  ],
  'termin-2': [
    {i: 1, naslov: 'Dnevna volatilnost', tekst: 'Standardna devijacija dnevnih prinosa akcije iznosi 1,2%.'},
    {i: 2, naslov: 'Pogrešno skaliranje', tekst: 'Ako se dnevna devijacija pomnoži sa 252, dobija se 302%, što bi značilo da se cena tipično menja nekoliko puta tokom godine, a to nema smisla za ovakvu akciju.'},
    {i: 3, naslov: 'Ispravno skaliranje', tekst: 'Pri nezavisnim prinosima sabiraju se varijanse, a ne standardne devijacije, pa godišnja volatilnost iznosi 1,2% · √252 ≈ 19%. Na isti način nedeljne podatke skalirate faktorom √52.'}
  ]
});
Object.assign(academicNotes, {
 'termin-2':[
  ['Od prostog do logaritamskog prinosa','Kada cena poraste sa 100 na 110, a zatim se vrati na 100, dnevni prosti prinosi iznose +10% i približno −9,09%, iako se cena vratila na početnu vrednost. Ukupan prost prinos zato se ne dobija sabiranjem, već množenjem faktora 1 + r, dok se logaritamski prinosi mogu sabirati, a prost prinos iz njihovog zbira dobijamo kao exp(zbir) − 1.'],
  ['Rasipanje, repovi i zavisnost','Pored standardne devijacije pogledajte i kvantile i najgore dane, jer upravo oni opisuju rizik repova raspodele. Pirsonov koeficijent meri linearnu vezu usklađenih prinosa, Spirmanov poredi rangove, a autokorelacija meri vezu serije sa njenim sopstvenim kašnjenjem. U zadatku zato jasno navedite da li računate na cenama, na prinosima ili na apsolutnim prinosima.']
 ]
});
Object.assign(appliedNotes, {
 'termin-2':[
  ['Opis serije, regresija i procena rizika',[
   'U pandas tabeli datum koristite kao indeks, a cene pretvorite u prinose pre nego što počnete da poredite različite instrumente. Kada poredite tržišni fond, pojedinačnu akciju, kriptoimovinu i valutni par, imajte u vidu da oni imaju različite kalendare trgovanja, pa pre računanja korelacije uskladite datume na kojima obe serije imaju valjan prinos. Geometrijska stopa korisna je za opis prosečnog rasta uloženog kapitala, dok su medijana i kvartili korisni kada najveći pomaci iskrivljuju aritmetički prosek.',
   'Kod vremenske serije zabeležite frekvenciju, vremensku zonu i pravilnost razmaka između opservacija. Trend opisuje dugotrajnije pomeranje nivoa, sezonalnost ponavljanje vezano za kalendar, a rezidual ono što preostaje posle modeliranih komponenti. Za uzastopne cene 100, 102, 125, 103 i 104 pokretni prosek dužine pet iznosi 106,8, a pokretna medijana 103, pri čemu obe mere ublažavaju sitna kolebanja, ali medijana znatno snažnije ograničava uticaj izdvojenog skoka.',
   'Istu seriju posmatrajte kroz histogram, kutijasti dijagram i QQ grafikon. Koeficijent asimetrije govori o razlici između levog i desnog repa, a eksces spljoštenosti o koncentraciji velikih odstupanja u poređenju sa normalnom raspodelom, dok test normalnosti formalno ispituje pretpostavku o raspodeli. Pri testiranju prosečnog prinosa posebno proverite zavisnost prinosa kroz vreme, koja se u finansijskim serijama često jasnije vidi u apsolutnim prinosima nego u samim prinosima.',
   'U regresiji prinosa akcije na prinos indeksa nagib predstavlja procenjenu tržišnu osetljivost, tako da beta od 1,4 znači da model, pri promeni indeksa od jednog procentnog poena, očekuje promenu akcije od 1,4 procentna poena. R² opisuje udeo objašnjene varijabilnosti, MAE prosečnu apsolutnu grešku, a RMSE snažnije kažnjava velike promašaje. Za procenu rizika pogledajte i istorijski VaR, kao kvantil raspodele gubitaka, i najveći pad kapitala od prethodnog vrha, jer ove dve mere opisuju različite aspekte rizika.'
  ]]
 ]
});
spojiTok();
