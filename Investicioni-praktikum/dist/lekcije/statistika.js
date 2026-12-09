/* Sadržaj lekcije koji se učitava tek kad se ona otvori: koraci, simulacije, dopune i slučajevi iz prakse. */
Object.assign(koraci, {
  'p2-prinosi': {
    theory: [
      "Vremenska serija predstavlja niz opažanja xₜ zabeleženih u uzastopnim trenucima. Možemo je razložiti na trend, koji opisuje dugoročno kretanje nivoa, sezonalnost, koja predstavlja obrazac što se ponavlja u pravilnim intervalima, i šum, odnosno kratkoročna nepravilna kolebanja.",
      "Statistička analiza se radi na prinosima, jer su uporedivi među hartijama, dok se prosek i varijansa cena menjaju kroz vreme.",
      "Prost prinos meri relativnu promenu između dve uzastopne cene. Za višeperiodski rezultat prosti prinosi se ne sabiraju, već se množe faktori (1 + r₁)(1 + r₂)… − 1. Prost prinos je prirodan u analizi portfolija, jer je prinos portfolija ponderisani zbir prostih prinosa pojedinačnih hartija.",
      "Logaritamski prinos predstavlja prirodni logaritam količnika cena i ima svojstvo aditivnosti kroz vreme, što ga čini izuzetno pogodnim za vremensku agregaciju i statističko modelovanje. Za male promene log-prinos približno je jednak prostom prinosu (ln(1 + r) ≈ r − r²/2), dok razlika raste sa veličinom promene, pa rast od 10% daje log-prinos od 9,53%, a pad od 10% daje −10,54%.",
      "Log-prinosi se koriste iz četiri praktična razloga, a svaki ćete videti na pravim podacima u simulaciji ispod.",
      "Prvi razlog je sabiranje kroz vreme. Ukupan prinos za mnogo dana dobija se kao zbir dnevnih log-prinosa, jer je ln(P₅/P₀) = ln(P₁/P₀) + ln(P₂/P₁) + … + ln(P₅/P₄). Sa prostim prinosima to ne radi, pa se pri sabiranju dobija pogrešan ukupni rezultat. Na SPY-u od 2016. do novembra 2024. cena je porasla za 248,4%, a zbir dnevnih prostih prinosa daje samo 139,1%.",
      "Drugi razlog je simetrija. Ako cena ode sa 100 na 110 i vrati se na 100, prosti prinosi su +10% i −9,09%, pa njihov prosek (+0,45%) pogrešno sugeriše rast iako je cena ostala ista. Log-prinosi su +9,53% i −9,53%, njihov zbir i prosek su nula, što tačno opisuje da se ništa nije promenilo.",
      "Treći razlog je pretvaranje u godišnje brojke. Prosečan dnevni log-prinos pomnožen sa 252 trgovačka dana daje godišnji log-prinos, a exp(godišnji log-prinos) − 1 daje godišnji složeni prinos (CAGR). Dnevna standardna devijacija log-prinosa pomnožena sa √252 daje godišnju volatilnost, pod pretpostavkom da su dnevni prinosi približno nezavisni.",
      "Četvrti razlog je statistika. Prost prinos ne može biti ispod −100%, dok log-prinos može imati bilo koju vrednost, pa su log-prinosi bliži simetričnoj raspodeli koju većina metoda (korelacija, regresija, testovi normalnosti) pretpostavlja. Zato se standardne statističke metode u ovoj lekciji računaju na log-prinosima.",
      "Prosti prinosi ostaju pravi izbor u dva slučaja. Prvi je prinos portfolija, jer je Rₚ = Σ wᵢ Rᵢ tačno samo za proste prinose, pa se pojedinačni log-prinosi pre ponderisanja pretvaraju u proste kao exp(ℓ) − 1. Drugi je izveštavanje o jednom trgovanju, jer je „kupio za 100, prodao za 110, dobit 10%” svima razumljivo.",
      "Logaritamska transformacija nivoa (yₜ = ln Pₜ) može smanjiti asimetriju i stabilizovati varijansu, ali je definisana isključivo za pozitivne vrednosti i sama po sebi ne garantuje normalnost. I kod prinosa se proseci i volatilnost mogu menjati između tržišnih režima, pa stacionarnost uvek treba proveriti."
    ],
    formulas: [
      ['Apsolutna promena', 'ΔPₜ = Pₜ − Pₜ₋₁'],
      ['Prost prinos', 'rₜ = (Pₜ − Pₜ₋₁) / Pₜ₋₁ = Pₜ / Pₜ₋₁ − 1'],
      ['Log-prinos', 'ℓₜ = ln(Pₜ / Pₜ₋₁) = ln Pₜ − ln Pₜ₋₁'],
      ['Višeperiodski prinos', '1 + R = Π (1 + rₜ),  ln(1 + R) = Σ ℓₜ'],
      ['Prinos portfolija', 'Rₚ = Σ wᵢ Rᵢ', 'važi za proste, ali ne i za log-prinose']
    ],
    table: {
      headers: ['Zadatak', 'Koristite', 'Razlog'],
      rows: [
        ['Ukupni rezultat kroz više dana', 'Proizvod faktora (1 + r) ili exp(zbir log-prinosa) − 1', 'Prosti prinosi se množe, a ne sabiraju'],
        ['Prosečan rast po godini (CAGR)', 'exp(prosečan dnevni log-prinos · 252) − 1', 'Prosek log-prinosa tačno opisuje rast kapitala'],
        ['Volatilnost, korelacija, regresija na dnevnim serijama', 'Log-prinosi', 'Aditivni su i bliži simetričnoj raspodeli'],
        ['Prinos portfolija iz više hartija', 'Prosti prinosi sa ponderima, Σ wᵢ rᵢ', 'Ponderisani zbir važi samo za proste prinose'],
        ['Izveštaj o jednom trgovanju', 'Prost prinos', 'Najrazumljiviji, na primer 100 do 110 je +10%']
      ]
    },
    note: 'Prost prinos se ponekad skraćeno zapisuje kao „Pₜ / Pₜ₋₁ − 100%”, ali je precizan zapis rₜ = Pₜ / Pₜ₋₁ − 1, što u procentima iznosi (Pₜ / Pₜ₋₁ − 1) · 100%.',
    exampleIntro: ['Cena akcije raste sa 100 na 110, a zatim pada na 99.'],
    guided: [
      ['Izračunajte pojedinačne proste prinose.', 'Prvi prinos iznosi r₁ = 110/100 − 1 = 10%, a drugi r₂ = 99/110 − 1 = −10%.'],
      ['Uporedite zbir i složeni rezultat.', 'Zbir prostih prinosa iznosi 0%, ali stvarni ukupni prinos iznosi 99/100 − 1 = −1%, odnosno (1,10)(0,90) − 1 = −0,01.'],
      ['Proverite aditivnost log-prinosa.', 'Log-prinosi iznose ln 1,1 = 0,0953 i ln 0,9 = −0,1054, a njihov zbir −0,0101 jednak je tačno ln 0,99.'],
      ['Primenite pravilo agregacije.', 'Pri računanju kumulativnog rezultata uvek sabiramo log-prinose ili množimo bruto faktore (1 + rₜ), a nikada ne sabiramo proste prinose.'],
      ['Pogledajte simetriju.', 'Cena ide sa 100 na 110 i nazad na 100. Prosti prinosi su +10% i −9,09%, njihov prosek je +0,45%, a ukupni prinos je 0%. Log-prinosi su +9,53% i −9,53%, njihov zbir je 0 i poklapa se sa ukupnim prinosom.'],
      ['Primenite to na pravim podacima.', 'SPY od januara 2016. do novembra 2024. ima 2242 dnevna prinosa. Cena je ukupno porasla za 248,4%, ali je zbir dnevnih prostih prinosa 139,1%, što je pogrešno, dok je zbir dnevnih log-prinosa 1,2482, a exp(1,2482) − 1 = 248,4%, što je tačno.'],
      ['Pretvorite u godišnju brojku.', '2242 dana je 2242 / 252 ≈ 8,9 godina. Prosečan dnevni log-prinos pomnožen sa 252 daje 14,03% godišnje, a exp(0,1403) − 1 = 15,06% je godišnji složeni prinos. Prosek prostih prinosa pomnožen sa 252 daje 15,64% i precenjuje rast.'],
      ['Izračunajte rizik istim prinosima.', 'Standardna devijacija dnevnih log-prinosa pomnožena sa √252 daje godišnju volatilnost od 17,94%. Ta brojka je uporediva sa drugim hartijama, a dnevna nije.']
    ],
    experiment: [
      'U prvoj simulaciji izaberite mirnu 2017. godinu i zapišite stvarni prinos, zbir prostih prinosa i exp(zbir log-prinosa) − 1. Zatim izaberite krah iz februara i marta 2020. i ceo period od 2016. do novembra 2024. i uporedite razliku između stvarnog prinosa i zbira prostih prinosa. Zaključite kada je ta razlika velika, a kada mala.',
      'U drugoj simulaciji postavite rast i pad na 20% pri istih 5 ciklusa i zapišite novi stvarni ukupni prinos i geometrijski prosek po periodu.'
    ],
    practice: [
      'Za seminarski rad. Navedite da su prinosi računati iz prilagođenih zatvaranja, statistiku i godišnje pretvaranje radite na log-prinosima, a ukupni rezultat strategije prikažite kao proizvod faktora (1 + dnevni prinos strategije) ili exp(zbir log-prinosa) − 1. Nikada ne sabirajte proste prinose da biste dobili ukupni rezultat, jer to daje manji broj od stvarnog, kao što pokazuje SPY primer iznad.',
      'Simetričan rast i pad iste nenulte veličine uvek ostavljaju gubitak, jer važi (1 + a)(1 − a) = 1 − a². Pri istoj aritmetičkoj sredini, veće rasipanje umanjuje složeni rast po približnoj vezi g ≈ μ − σ²/2. Kod podataka sa dividendama ili podelama akcija prinos se računa iz prilagođenih cena (adjusted close), jer u suprotnom podela 2:1 izgleda kao pad od 50%.'
    ]
  },
  'p2-deskriptiva': {
    theory: [
      "Mnoge statističke metode pretpostavljaju normalnu raspodelu, ali dnevni prinosi akcija i valuta po pravilu imaju pozitivan višak spljoštenosti i deblje repove, pa se padovi od četiri do pet standardnih devijacija javljaju znatno češće nego što normalna raspodela predviđa.",
      "Aritmetička sredina osetljiva je na ekstremne vrednosti i asimetriju raspodele, pa je medijana, odnosno 50. percentil, robusnija mera centra. Standardna devijacija uzorka, koja se računa deljenjem sa n − 1 (Beselova korekcija), meri rasipanje oko sredine. Kvantili dele uređene podatke na delove sa jednakim udelom opažanja, pa kvartili Q₁, Q₂ i Q₃ dele podatke na četiri dela, dok istorijski VaR na nivou 95% predstavlja 5. percentil raspodele prinosa sa suprotnim znakom.",
      "Asimetrija (skewness) predstavlja standardizovani treći centralni moment, dok je spljoštenost (kurtosis) četvrti, koji snažno naglašava velika odstupanja od sredine. Za normalnu raspodelu asimetrija iznosi 0, a spljoštenost 3, odnosno višak spljoštenosti je 0. Histogram prikazuje empirijsku raspodelu, dok box plot prikazuje kvartile, medijanu i potencijalne ekstremne vrednosti izvan ograda Q₁ − 1,5·IQR i Q₃ + 1,5·IQR.",
      "Testovi normalnosti polaze od nulte hipoteze H₀ da podaci potiču iz normalne raspodele. Šapiro-Vilkov test pogodan je za manje uzorke, Jarque-Bera test zasniva se na asimetriji i spljoštenosti i često se primenjuje na finansijske serije, a Kolmogorov-Smirnov test poredi empirijsku i teorijsku funkciju raspodele. Pri nivou značajnosti od 5% odbacujemo H₀ kada je p < 0,05, dok p ≥ 0,05 ne dokazuje normalnost, već samo pokazuje da nema dovoljno dokaza za njeno odbacivanje."
    ],
    formulas: [
      ['Aritmetička sredina', 'x̄ = (1/n) Σ xᵢ'],
      ['St. devijacija uzorka', 's = √[ Σ (xᵢ − x̄)² / (n − 1) ]'],
      ['Interkvartilni raspon', 'IQR = Q₃ − Q₁'],
      ['Asimetrija i spljoštenost', 'S = m₃ / m₂^(3/2),  K = m₄ / m₂²', 'mₖ = (1/n) Σ (xᵢ − x̄)ᵏ, višak je K − 3'],
      ['Jarque-Bera test', 'JB = (n/6) · (S² + (K − 3)² / 4)', 'pod H₀ približno χ² sa 2 stepena slobode'],
      ['Istorijski VaR 95%', 'VaR = −P₅(prinosi)', 'gubitak koji nije premašen u 95% dana']
    ],
    exampleIntro: [
      "Pet dnevnih prinosa iznosi 0,4%, −0,2%, 0,1%, 0,3% i −3,0%."
    ],
    guided: [
      ['Izračunajte aritmetičku sredinu.', 'Zbir pet prinosa iznosi −2,4%, pa aritmetička sredina iznosi −2,4% / 5 = −0,48%.'],
      ['Odredite medijanu uređenog niza.', 'Kada prinose sortiramo (−3,0%, −0,2%, 0,1%, 0,3%, 0,4%), medijana iznosi 0,1%, jer jedan loš dan povlači sredinu daleko ispod tipičnog dana.'],
      ['Proverite IQR ograde.', 'Uz Q₁ = −0,2% i Q₃ = 0,3%, interkvartilni raspon je IQR = 0,5%, pa donja ograda iznosi −0,2 − 0,75 = −0,95%, što vrednost −3,0% izdvaja kao ekstremnu.'],
      ['Čitajte mere zajedno.', 'Velika razlika između sredine i medijane odmah upozorava na asimetriju ili prisustvo ekstremnih vrednosti.']
    ],
    experiment: [
      'Ostavite početni uzorak (seme 7, n = 250, σ = 1,2%) i uporedite višak spljoštenosti i p-vrednost Jarque-Bera testa za raspodelu sa debelim repovima i za normalnu raspodelu. Zatim na normalnoj raspodeli uključite jedan ekstremni dan (−10%) i zapišite kako su se promenili sredina, medijana i p-vrednost.'
    ],
    practice: [
      'Procena rizika zasnovana isključivo na σ i normalnoj raspodeli kod debelih repova sistematski potcenjuje verovatnoću velikih gubitaka, pa se uz σ uvek prate empirijski kvantili (istorijski VaR) i najveći padovi. Pri velikom uzorku testovi normalnosti odbacuju H₀ i zbog praktično nevažnih odstupanja, dok pri malom uzorku često ne otkrivaju ni izraženu nenormalnost, pa p-vrednost uvek treba čitati zajedno sa veličinom uzorka i histogramom.'
    ]
  },
  'p2-pokretni': {
    theory: [
      'Pokretni prosek MAₜ je aritmetička sredina poslednjih k vrednosti i deluje kao linearni filter niskih frekvencija koji propušta spori trend, a prigušuje brzi šum. Osetljiv je na ekstremne vrednosti i za linearnim trendom kasni približno (k − 1)/2 perioda.',
      'Pokretna medijana MMₜ računa medijanu istog prozora i predstavlja nelinearni filter koji je otporan na pojedinačne skokove i greške u podacima sve dok je zahvaćeno manje od polovine prozora, ali daje stepenastu krivu.',
      'Eksponencijalni pokretni prosek (EMA) dodeljuje veću težinu novijim opažanjima putem parametra α = 2/(k + 1). Manje kasni od običnog proseka istog perioda, ali duže zadržava trag starog šoka jer težine opadaju geometrijski. Izbor dužine prozora k uvek je kompromis između glatkoće i brzine reakcije, a za prvih k − 1 tačaka prosek nije definisan.'
    ],
    formulas: [
      ['Pokretni prosek', 'MAₜ = (1/k) Σᵢ₌₀ᵏ⁻¹ xₜ₋ᵢ'],
      ['Približno kašnjenje MA', 'kašnjenje ≈ (k − 1) / 2', 'za linearni trend bez korišćenja budućih vrednosti'],
      ['Pokretna medijana', 'MMₜ = medijana(xₜ₋ₖ₊₁, …, xₜ)'],
      ['Eksponencijalni prosek', 'EMAₜ = α xₜ + (1 − α) EMAₜ₋₁,  α = 2 / (k + 1)']
    ],
    exampleIntro: [
      "Serija glasi 10, 11, 12, 40, 13, 14, a prozor je k = 3."
    ],
    guided: [
      ['Izračunajte pokretni prosek.', 'Dobijamo MA₃ = (10 + 11 + 12)/3 = 11, zatim MA₄ = (11 + 12 + 40)/3 = 21, MA₅ = 21,67 i MA₆ = 22,33.'],
      ['Izračunajte pokretnu medijanu.', 'Dobijamo MM₃ = 11, zatim MM₄ = medijana(11, 12, 40) = 12, MM₅ = 13 i MM₆ = 14.'],
      ['Uporedite uticaj skoka.', 'Jedan skok na 40 podigao je pokretni prosek u tri uzastopna perioda za oko 10 jedinica, dok pokretna medijana na njega nije reagovala.'],
      ['Odlučite prema prirodi podatka.', 'Pre izbora metode proverite da li je vrednost 40 greška u unosu ili stvarni tržišni događaj, jer od toga zavisi da li želite da je prigušite ili zabeležite.']
    ],
    experiment: [
      'Pri početnim vrednostima (k = 9, šum 1,5, skok 18) zapišite najveći otklon posle skoka za pokretni prosek MA(k) i pokretnu medijanu MM(k), kao i procenjeno kašnjenje MA. Zatim povećajte skok sa 18 na 30 i proverite kako se promenio otklon pokretnog proseka, a kako otklon pokretne medijane.'
    ],
    practice: [
      'U tehničkoj analizi pokretni prosek služi kao filter trenda, dinamička podrška ili otpor i osnova za preseke kraćeg i dužeg proseka, dok se pokretna medijana koristi za čišćenje podataka i detekciju grešaka pre izvođenja signala. Centrirani pokretni prosek koji uključuje buduće vrednosti ne sme se koristiti u istorijskoj simulaciji jer unosi curenje informacija.'
    ]
  },
  'p2-korelacija': {
    theory: [
      'Pirsonov koeficijent r ∈ [−1, 1] meri jačinu i smer linearne veze između dve promenljive, a ekstremni parovi mogu snažno da ga pomere. Spirmanov koeficijent ρ predstavlja Pirsonov koeficijent izračunat nad rangovima, pa meri svaku monotonu vezu i znatno je otporniji na ekstremne vrednosti. Korelaciona matrica je simetrična i ima jedinice na glavnoj dijagonali.',
      'Autokorelacija ρₖ = Corr(xₜ, xₜ₋ₖ) meri povezanost serije sa sopstvenim prošlim vrednostima na kašnjenju k. Autokorelaciona funkcija (ACF) otkriva sezonalnost kroz vrhove na kašnjenjima p, 2p i tako dalje, a približne granice ±1,96/√n služe kao orijentir pod pretpostavkom belog šuma.',
      'Korelacija ne podrazumeva uzročnost. Dve nezavisne serije sa trendom, poput nivoa cena dve akcije, mogu imati visoku lažnu korelaciju, zbog čega se korelacija u finansijama uvek računa na prinosima. Osim toga, korelacija nije stalna kroz vreme i u krizama po pravilu raste upravo kada je diverzifikacija najpotrebnija.'
    ],
    formulas: [
      ['Pirsonov koeficijent', 'r = Σ(xᵢ − x̄)(yᵢ − ȳ) / √[Σ(xᵢ − x̄)² Σ(yᵢ − ȳ)²]'],
      ['Spirmanov koeficijent', 'ρ = r(rang x, rang y)', 'bez izjednačenih rangova 1 − 6Σdᵢ² / (n(n² − 1))'],
      ['Autokorelacija', 'ρₖ = Σₜ (xₜ − x̄)(xₜ₋ₖ − x̄) / Σₜ (xₜ − x̄)²'],
      ['Varijansa dva sredstva', 'σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂', 'niža korelacija smanjuje rizik portfolija']
    ],
    exampleIntro: ['Prinosi dve akcije u pet dana iznose za akciju A redom 1%, 2%, −1%, 0% i 3%, a za akciju B 2%, 3%, −2%, 1% i 5%.'],
    guided: [
      ['Izračunajte sredine i odstupanja.', 'Sredine iznose x̄ = 1% i ȳ = 1,8%, pa su odstupanja za A redom 0, 1, −2, −1 i 2, a za B 0,2, 1,2, −3,8, −0,8 i 3,2.'],
      ['Saberite proizvode i kvadrate odstupanja.', 'Zbir proizvoda iznosi 16, zbir kvadrata za A iznosi 10, a za B iznosi 26,8.'],
      ['Izračunajte Pirsonov koeficijent.', 'Dobijamo r = 16 / √(10 · 26,8) = 16 / 16,37 ≈ 0,977, što ukazuje na vrlo jaku linearnu vezu.'],
      ['Uporedite sa Spirmanovim koeficijentom.', 'Pošto su rangovi vrednosti obe akcije potpuno identični, Spirmanov koeficijent iznosi tačno ρ = 1.']
    ],
    experiment: [
      'U prvoj simulaciji (Pirson naspram Spirmana) pri ρ = 0,6 i n = 80 najpre uključite jedan ekstremni par i zapišite promenu Pirsonovog r i Spirmanovog ρ, a zatim isključite ekstremni par i uključite nelinearnu monotonu vezu (y = eˣ) pa uporedite oba koeficijenta. U drugoj simulaciji (ACF) postavite φ = 0,8, sezonski period 0 i n = 240, pa uporedite broj značajnih kašnjenja za samu seriju xₜ i za prve razlike Δxₜ.'
    ],
    practice: [
      'Dnevni prinosi likvidnih instrumenata najčešće imaju autokorelaciju ρ₁ blizu nule, dok apsolutni i kvadrirani prinosi pokazuju izraženu pozitivnu autokorelaciju jer se mirni i burni periodi grupišu. U pretprocesiranju visoko korelisani atributi prenose redundantnu informaciju, dok se korelacija atributa sa ciljnom promenljivom uvek računa isključivo na trening skupu kako bi se sprečilo curenje informacija.'
    ]
  }
});

/* ===== Simulacije ===== */

/* P2 · Deskriptivna statistika, raspodela i normalnost */
stepWidgets.deskriptiva = {
  render: key => pgShell(key, 'Raspodela dnevnih prinosa', 'deskriptivna statistika i normalnost', [
    ['select', 'dist', 'Raspodela', [['n', 'Normalna'], ['t', 'Debeli repovi (Student t, 3 s.s.)'], ['ln', 'Asimetrična (desni rep)']], 't'],
    ['range', 'n', 'Broj opažanja n', 30, 600, 10, 250, 'raw'],
    ['range', 'sigma', 'Dnevna volatilnost σ, %', 0.5, 3, 0.1, 1.2, 'raw'],
    ['range', 'seed', 'Uzorak (seme)', 1, 40, 1, 7, 'raw'],
    ['check', 'outlier', 'Dodajte jedan ekstremni dan (−10%)', false]
  ], `<canvas class="ta-canvas" data-hist aria-label="Histogram prinosa"></canvas>
     ${pgLegend([['Histogram', '#9cc3de'], ['Normalna gustina sa istom μ i σ', pgPalette.b], ['Box plot (od Q1 do Q3, medijana i ograde 1,5·IQR)', pgPalette.a]])}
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
    ]) + `<p class="ta-feedback">${p < 0.05 ? 'Pošto je p < 0,05, odbacujemo hipotezu H₀ da prinosi potiču iz normalne raspodele. ' : 'Pošto je p ≥ 0,05, nemamo dovoljno dokaza protiv normalnosti, ali to ne dokazuje da je raspodela normalna, naročito kod malog uzorka. '}${ku > 1 ? 'Pozitivan višak spljoštenosti ukazuje na debele repove, pa su ekstremni dani češći nego što normalni model predviđa i σ potcenjuje rizik velikih gubitaka.' : 'Spljoštenost je blizu normalne.'}${Math.abs(m - med) > st * 0.05 ? ' Sredina i medijana se primetno razlikuju, pa proverite asimetriju i ekstremne vrednosti.' : ''}</p>`;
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
    ]) + `<p class="ta-feedback">Skok u trenutku t = 61 razmazuje se kroz ceo prozor pokretnog proseka, jer svaka tačka učestvuje sa težinom 1/k, dok ga pokretna medijana praktično zanemaruje sve dok je zahvaćeno manje od polovine prozora. Veće k smanjuje šum, ali povećava kašnjenje i zaravnjuje vrhove talasa, pa izbor dužine prozora uvek predstavlja kompromis između glatkoće i brzine reakcije.</p>`;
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
     <p class="micro">Isprekidane linije označavaju približne granice ±1,96/√n, a stubovi izvan tih granica ukazuju na statistički značajnu autokorelaciju na datom kašnjenju.</p><div class="ta-readout" data-read></div>`),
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
      ['Značajnih kašnjenja (od 1 do 24)', String(sig)], ['Granica ±1,96/√n', pgFix(band, 3)]
    ]) + `<p class="ta-feedback">Za AR(1) proces teorijski važi ρₖ = φᵏ, pa ACF opada geometrijski, a pri negativnom φ naizmenično menja znak. Sezonski period p proizvodi izražene vrhove na kašnjenjima p, 2p i tako dalje. Diferenciranje uklanja dugu memoriju nivoa serije, zbog čega se u finansijama analiziraju prinosi umesto nivoa cena.</p>`;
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
    ]) + `<p class="ta-feedback">${s.mono ? 'Veza je savršeno monotona, pa je Spirmanov koeficijent blizu 1, dok Pirson, koji meri samo linearnu vezu, ostaje niži. ' : ''}${s.outlier ? 'Izdvojena ekstremna tačka znatno pomera Pirsonov koeficijent, dok rang-korelacija ostaje stabilnija, jer ekstrem dobija samo najviši rang. ' : ''}Korelacija ne govori o uzročnosti, a u finansijama se menja kroz vreme, pa u krizama korelacije između akcija obično rastu upravo kada je diverzifikacija najpotrebnija.</p>`;
  })
};

/* P2 · Poenta log-prinosa na stvarnim podacima o SPY-u */
stepWidgets.logPrinos = {
  render: key => pgShell(key, 'Zbir prostih prinosa naspram zbira log-prinosa na stvarnom SPY-u', 'četiri stvarna perioda', [
    ['select', 'prozor', 'Period', (window.prinosiSpy?.prozori || []).map(w => [w.id, w.naziv]), 'sve']
  ], `<canvas class="ta-canvas" data-c aria-label="Kumulativni prinos SPY-a, zbir prostih prinosa i exp(zbir log-prinosa) minus 1"></canvas>
     ${pgLegend([['Stvarni prinos cene', pgPalette.a], ['Zbir dnevnih prostih prinosa', pgPalette.b], ['exp(zbir log-prinosa) − 1', pgPalette.d]])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const w = (window.prinosiSpy?.prozori || []).find(x => x.id === s.prozor);
    if (!w) return;
    const r = w.r, n = r.length;
    const stvarni = [0], zbirP = [0], zbirL = [0], eksp = [0];
    let f = 1, sp = 0, sl = 0;
    r.forEach(v => { f *= 1 + v; sp += v; sl += Math.log(1 + v); stvarni.push(f - 1); zbirP.push(sp); zbirL.push(sl); eksp.push(Math.exp(sl) - 1); });
    const ukupno = f - 1, ml = sl / n, sdl = Math.sqrt(r.reduce((a, v) => a + (Math.log(1 + v) - ml) ** 2, 0) / (n - 1));
    const mp = sp / n, god = Math.exp(ml * 252) - 1;
    pgChart(root.querySelector('[data-c]'), {height: 300, n: n + 1, xLabel: 'Trgovački dan', xTick: i => String(i),
      hoverTitle: i => 'Dan ' + i,
      panels: [{label: 'Kumulativni prinos od prvog dana', fmt: v => pgFix(v * 100, 0) + '%', lines: [
        {values: zbirP, color: pgPalette.b, width: 2}, {values: stvarni, color: pgPalette.a, width: 2.4}, {values: eksp, color: pgPalette.d, width: 1.2, dash: [5, 4]}],
        hlines: [{y: 0}]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Period', w.od.split('-').reverse().join('.') + ' do ' + w['do'].split('-').reverse().join('.')],
      ['Broj dnevnih prinosa', String(n)],
      ['Stvarni ukupni prinos', pgPct(ukupno, 1), ukupno < 0 ? 'neg' : 'pos'],
      ['Zbir prostih prinosa (pogrešan način)', pgPct(sp, 1)],
      ['Greška sabiranja prostih', pgFix((sp - ukupno) * 100, 1) + ' p.p.'],
      ['Zbir log-prinosa', pgFix(sl, 4)],
      ['exp(zbir log-prinosa) − 1', pgPct(Math.exp(sl) - 1, 1)],
      ['Prosek prostih · 252', pgPct(mp * 252, 1)],
      ['Prosek log-prinosa · 252', pgPct(ml * 252, 1)],
      ['exp(prosek log · 252) − 1', pgPct(god, 1)],
      ['Volatilnost, σ · √252', pgPct(sdl * Math.sqrt(252), 1)]
    ]);
    root.querySelector('[data-f]').textContent = (n < 100
      ? 'Period je kratak, pa su godišnji redovi u tabeli samo vežba formule, a ne procena. Prosek i σ iz 23 dana ne opisuju godinu.'
      : n < 400
        ? 'Godišnji redovi su ovde smisleni, jer period traje oko godinu dana.'
        : 'Period traje skoro devet godina, pa godišnji redovi pokazuju prosečan godišnji rast. Prosek prostih prinosa precenjuje ga u odnosu na exp(prosek log-prinosa · 252) − 1, koji se poklapa sa stvarnim rastom kapitala.')
      + ' Zbir prostih prinosa se razlikuje od stvarnog za ' + pgFix(Math.abs(sp - ukupno) * 100, 1) + ' procentnih poena, a exp(zbir log-prinosa) − 1 se slaže sa stvarnim prinosom do zaokruživanja. Razlika je veća što je tržište nemirnije.';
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

/* ===== Dopune, primeri i slučajevi iz prakse ===== */
Object.assign(dopuna, {
  'p2-prinosi': {
    primer: {
      naslov: 'Tri dana trgovanja',
      uvod: 'Cena akcije tokom tri dana raste sa 200 na 210, zatim pada na 189 i završava na 198.',
      koraci: [
        'Prosti prinosi iznose 210/200 − 1 = 5%, 189/210 − 1 = −10% i 198/189 − 1 ≈ 4,76%.',
        'Zbir prostih prinosa iznosi −0,24%, ali stvarni ukupni prinos iznosi 198/200 − 1 = −1%, jer se faktori množe kao 1,05 · 0,90 · 1,0476 − 1 ≈ −1%.',
        'Log-prinosi iznose 0,0488, −0,1054 i 0,0465, a njihov zbir −0,0101 = ln(198/200), pa sabiranje ovde daje tačan rezultat.',
        'Aritmetički prosek prostih prinosa (−0,08%) precenjuje prosečan rast, dok geometrijski prosek (≈ −0,33% dnevno) daje tačan konačni kapital.'
      ],
      zakljucak: 'Kada izveštavate o ukupnom rezultatu ulaganja, koristite složeni ili geometrijski prinos, a za statističku analizu dnevnih serija log-prinosi su praktičniji.'
    },
    citanje: [
      'Grafikon prikazuje putanju cene koja naizmenično raste i pada za zadati procenat, pa je putanja posle svakog ciklusa niža od početnog nivoa 100.',
      'Uporedite aritmetički i geometrijski prosek u očitavanju. Kada su rast i pad jednaki, aritmetički prosek je nula, ali geometrijski je negativan i predstavlja cenu volatilnosti.',
      'Povećajte procenat rasta i pada i uočite da gubitak po ciklusu raste približno sa kvadratom promene.'
    ]
  },
  'p2-deskriptiva': {
    primer: {
      naslov: 'Dve akcije sa istom volatilnošću',
      uvod: 'Akcije A i B imaju istu dnevnu standardnu devijaciju od 1,5%, ali akcija B ima višak spljoštenosti 6, dok akcija A ima približno 0.',
      koraci: [
        'Po normalnom modelu dan sa padom većim od 4,5% (tri standardne devijacije) javlja se u oko 0,13% dana, odnosno približno jednom u tri godine.',
        'Za akciju A ta procena je blizu stvarnosti, ali za akciju B takvi dani se u istoriji javljaju nekoliko puta godišnje.',
        'Istorijski VaR 99% za akciju B znatno je veći nego za akciju A, iako je standardna devijacija identična.',
        'Jarque-Bera test za akciju B daje veliku statistiku i p-vrednost blizu nule, pa odbacujemo pretpostavku normalnosti.'
      ],
      zakljucak: 'Dve serije sa istom volatilnošću mogu imati vrlo različit rizik ekstremnih gubitaka, pa uz standardnu devijaciju uvek proverite repove raspodele.'
    },
    citanje: [
      'Histogram prikazuje broj dana u svakom intervalu prinosa, a glatka kriva pokazuje normalnu gustinu sa istom sredinom i devijacijom. Box plot na vrhu označava kvartile, medijanu i ograde za ekstremne vrednosti.',
      'Izaberite raspodelu sa debelim repovima i uočite dane daleko od centra koje normalna kriva gotovo ne predviđa.',
      'Uključite jedan ekstremni dan i uporedite pomeraj sredine i medijane kako biste neposredno videli robusnost medijane.'
    ]
  },
  'p2-pokretni': {
    primer: {
      naslov: 'Pogrešna cena u podacima',
      uvod: 'Serija cena glasi 50, 51, 50, 52, 510, 53, 52, gde je 510 greška u unosu umesto 51.',
      koraci: [
        'Pokretni prosek dužine 3 na petoj tački iznosi (50 + 52 + 510)/3 ≈ 204, pa jedna greška pravi lažni skok koji traje tri perioda.',
        'Pokretna medijana dužine 3 na istoj tački iznosi medijana(50, 52, 510) = 52, pa greška praktično nema uticaja.',
        'Na sledeće dve tačke prosek ostaje oko 205, dok medijana iznosi 53 i 53.',
        'Pravilo trgovanja zasnovano na proseku dalo bi lažne signale, dok bi pravilo zasnovano na medijani ostalo mirno.'
      ],
      zakljucak: 'Pokretna medijana je pouzdan alat za čišćenje podataka i detekciju grešaka, dok je pokretni prosek prirodniji za praćenje trenda na proverenim podacima.'
    },
    citanje: [
      'Na grafikonu su prikazani originalna serija sa šumom i skokom, pokretni prosek MA(k) i pokretna medijana MM(k) iste dužine, označeni u legendi.',
      'Posmatrajte deo posle skoka u trenutku t = 61 i u očitavanju uporedite najveći otklon MA i medijane.',
      'Povećajte dužinu prozora k i uočite da krive postaju glađe, ali da kašnjenje raste i da se vrhovi talasa zaravnjuju.'
    ]
  },
  'p2-korelacija': {
    primer: {
      naslov: 'Diverzifikacija dve akcije',
      uvod: 'Dve akcije imaju godišnju volatilnost od 20%, a portfolio ih sadrži u jednakom odnosu.',
      koraci: [
        'Ako je korelacija 1, volatilnost portfolija iznosi √(0,25 · 0,04 + 0,25 · 0,04 + 2 · 0,25 · 1 · 0,04) = 20%, pa diverzifikacije nema.',
        'Ako je korelacija 0, volatilnost iznosi √(0,01 + 0,01) ≈ 14,1%.',
        'Ako je korelacija −0,5, volatilnost iznosi √(0,02 − 0,01) = 10%.',
        'Ista dva sredstva, sa istim pojedinačnim rizikom, daju portfolio čiji se rizik prepolovi samo zahvaljujući nižoj korelaciji.'
      ],
      zakljucak: 'Procena korelacije i njene stabilnosti kroz vreme ključna je u upravljanju portfolijom, jer u krizama korelacije rastu upravo kada je zaštita najpotrebnija.'
    },
    citanje: [
      'Na dijagramu rasipanja svaka tačka predstavlja jedan par prinosa, a r² pokazuje udeo varijanse koji objašnjava linearna veza.',
      'Uporedite Pirsonov i Spirmanov koeficijent pri dodavanju ekstremnog para i pri uključivanju nelinearne monotone veze.',
      'Na ACF grafikonu posmatrajte koliko stubova prelazi isprekidane granice ±1,96/√n pre i posle prelaska na prve razlike Δxₜ.'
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
  'p2-deskriptiva': {
    naslov: 'Rizik procenjen normalnom raspodelom',
    situacija: 'Na dnevnim prinosima SPY od 2016. do novembra 2024. (2242 dana, oko 8,9 godina) prebrojani su dani sa padom većim od tri standardne devijacije ispod proseka i upoređeni sa onim što kaže normalna raspodela.',
    vizual: {
      tip: 'stubovi', jedinica: 'dana godišnje',
      stavke: [
        {oznaka: 'Normalni model', vrednost: 0.34, uloga: 'greska'},
        {oznaka: 'SPY, stvarni podaci', vrednost: 2.47, uloga: 'ispravno'}
      ],
      opis: 'Normalna raspodela predviđa 3 takva dana u celom periodu, a u stvarnosti ih je 22.'
    },
    greska: {naslov: 'Pretpostavka normalnosti', tekst: 'Normalni model kaže da se pad veći od tri standardne devijacije dešava otprilike jednom u tri godine, pa rizik ekstremnih gubitaka izgleda zanemarljivo.'},
    ispravno: {naslov: 'Provera repova na podacima', tekst: 'Stvarnih padova te veličine ima oko sedam puta više od očekivanog, a 13 od 22 se desilo 2020. godine. Zato prebrojte prekoračenja na stvarnim podacima i navedite dužinu perioda.'},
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
    situacija: 'Portfolio ima dve akcije u jednakim delovima, svaka sa godišnjom volatilnošću 20%. U mirnim godinama korelacija je oko 0,3, a u krizi raste ka 1. Volatilnost portfolija je σ · √((1 + ρ) / 2).',
    vizual: {
      tip: 'stubovi', jedinica: '% godišnje',
      stavke: [
        {oznaka: 'Korelacija 0,3', vrednost: 16.1, uloga: 'greska'},
        {oznaka: 'Korelacija 0,86', vrednost: 19.3, uloga: 'ispravno'},
        {oznaka: 'Korelacija 1', vrednost: 20, uloga: 'osnova'}
      ],
      opis: 'Pri ρ = 0,3 portfolio ima volatilnost 16,1%. Pri ρ = 0,86 ona je 19,3%, a pri ρ = 1 diverzifikacije nema.'
    },
    greska: {naslov: 'Jedna korelacija za sva vremena', tekst: 'Procena iz mirnog perioda koristi se kao da je stalna, pa je rizik portfolija u krizi potcenjen.'},
    ispravno: {naslov: 'Stres scenario sa korelacijom bliskom 1', tekst: 'Rizik se izračuna dva puta, sa uobičajenom korelacijom i sa korelacijom bliskom jedinici. Ako je drugi rezultat neprihvatljiv, izloženost se smanjuje unapred.'},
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

Object.assign(praksaTok, {
  'p2-deskriptiva': [
    {i: 1, naslov: 'Šta kaže normalni model', tekst: 'Prema normalnoj raspodeli pad veći od tri standardne devijacije ima verovatnoću 0,135%, pa se u 252 trgovačka dana očekuje oko 0,34 takvih dana godišnje.'},
    {i: 2, naslov: 'Šta kaže istorija', tekst: 'Na SPY je takvih dana 22 u 8,9 godina, odnosno 2,47 godišnje, što je oko sedam puta više. Za procenu gubitaka koristite istorijske kvantile i stres scenarije, a ne samo standardnu devijaciju.'}
  ],
  'p2-pokretni': [
    {i: 4, naslov: 'Mirna serija', tekst: 'Cena se kreće između 50 i 52, a pokretni prosek i pokretna medijana prate je gotovo identično.'},
    {i: 5, naslov: 'Pogrešan unos', tekst: 'U podacima se umesto 52 pojavljuje 80. Pokretni prosek zbog toga skače na 60,7 i šalje signal za kupovinu, dok medijana ostaje na 52.'},
    {i: 7, naslov: 'Greška još traje', tekst: 'Dva dana kasnije prosek je i dalje oko 61,7, jer pogrešna vrednost ostaje u prozoru, pa strategija koja kupuje na skoku proseka drži poziciju bez stvarnog razloga.'},
    {i: 9, naslov: 'Šta da radite u praksi', tekst: 'Pre računanja signala proverite sve dnevne promene veće od 15% i uporedite ih sa drugim izvorom podataka. Pokretna medijana pritom može da posluži kao jednostavan automatski detektor ovakvih grešaka.'}
  ],
  'p2-korelacija': [
    {i: 1, naslov: 'Mirni period', tekst: 'Uz korelaciju 0,3 dve akcije od po 20% daju portfolio sa volatilnošću 16,1%, pa diverzifikacija smanjuje rizik za skoro petinu.'},
    {i: 2, naslov: 'Kriza', tekst: 'Kada korelacija poraste na 0,86, volatilnost portfolija je 19,3%, a pri korelaciji 1 jednaka je volatilnosti pojedinačne akcije.'},
    {i: 3, naslov: 'Kako da primenite', tekst: 'Rizik portfolija računajte dva puta, sa uobičajenom korelacijom i sa korelacijom bliskom jedinici. Ako je gubitak u drugom scenariju neprihvatljiv, izloženost smanjite unapred.'}
  ],
  'termin-2': [
    {i: 1, naslov: 'Dnevna volatilnost', tekst: 'Standardna devijacija dnevnih prinosa akcije iznosi 1,2%.'},
    {i: 2, naslov: 'Pogrešno skaliranje', tekst: 'Ako se dnevna devijacija pomnoži sa 252, dobija se 302%, što bi značilo da se cena tipično menja nekoliko puta tokom godine, a to nema smisla za ovakvu akciju.'},
    {i: 3, naslov: 'Ispravno skaliranje', tekst: 'Pri nezavisnim prinosima sabiraju se varijanse, a ne standardne devijacije, pa godišnja volatilnost iznosi 1,2% · √252 ≈ 19%. Na isti način nedeljne podatke skalirate faktorom √52.'}
  ]
});

Object.assign(academicNotes, {
  'termin-2': [
    ['Od prostog do logaritamskog prinosa', 'Kada cena poraste sa 100 na 110, a zatim se vrati na 100, dnevni prosti prinosi iznose +10% i približno −9,09%, iako se cena vratila na početnu vrednost. Ukupan prost prinos zato se ne dobija sabiranjem, već množenjem faktora 1 + r, dok se logaritamski prinosi mogu sabirati, a prost prinos iz njihovog zbira dobijamo kao exp(zbir) − 1.'],
    ['Rasipanje, repovi i zavisnost', 'Pored standardne devijacije pogledajte i kvantile i najgore dane, jer upravo oni opisuju rizik repova raspodele. Pirsonov koeficijent meri linearnu vezu usklađenih prinosa, Spirmanov poredi rangove, a autokorelacija meri vezu serije sa njenim sopstvenim kašnjenjem. U zadatku zato jasno navedite da li računate na cenama, na prinosima ili na apsolutnim prinosima.']
  ]
});

Object.assign(appliedNotes, {
  'termin-2': [
    ['Opis serije, regresija i procena rizika', [
      'U pandas tabeli datum koristite kao indeks, a cene pretvorite u prinose pre nego što počnete da poredite različite instrumente. Kada poredite tržišni fond, pojedinačnu akciju, kriptoimovinu i valutni par, imajte u vidu da oni imaju različite kalendare trgovanja, pa pre računanja korelacije uskladite datume na kojima obe serije imaju valjan prinos. Geometrijska stopa korisna je za opis prosečnog rasta uloženog kapitala, dok su medijana i kvartili korisni kada najveći pomaci iskrivljuju aritmetički prosek.',
      'Kod vremenske serije zabeležite frekvenciju, vremensku zonu i pravilnost razmaka između opservacija. Trend opisuje dugotrajnije pomeranje nivoa, sezonalnost ponavljanje vezano za kalendar, a rezidual ono što preostaje posle modeliranih komponenti. Za uzastopne cene 100, 102, 125, 103 i 104 pokretni prosek dužine pet iznosi 106,8, a pokretna medijana 103. Obe mere ublažavaju sitna kolebanja, ali medijana znatno snažnije ograničava uticaj izdvojenog skoka.',
      'Istu seriju posmatrajte kroz histogram, kutijasti dijagram i QQ grafikon. Koeficijent asimetrije govori o razlici između levog i desnog repa, a eksces spljoštenosti o koncentraciji velikih odstupanja u poređenju sa normalnom raspodelom, dok test normalnosti formalno ispituje pretpostavku o raspodeli. Pri testiranju prosečnog prinosa posebno proverite zavisnost prinosa kroz vreme, koja se u finansijskim serijama često jasnije vidi u apsolutnim prinosima nego u samim prinosima.',
      'U regresiji prinosa akcije na prinos indeksa nagib predstavlja procenjenu tržišnu osetljivost, tako da beta od 1,4 znači da model, pri promeni indeksa od jednog procentnog poena, očekuje promenu akcije od 1,4 procentna poena. R² opisuje udeo objašnjene varijabilnosti, MAE prosečnu apsolutnu grešku, a RMSE snažnije kažnjava velike promašaje. Za procenu rizika pogledajte i istorijski VaR, kao kvantil raspodele gubitaka, i najveći pad kapitala od prethodnog vrha, jer ove dve mere opisuju različite aspekte rizika.'
    ]]
  ]
});
spojiTok();

/* Dopuna prema slajdovima predavanja 2 (modus, Kendal, heteroskedastičnost) */
(function () {
  const d = koraci['p2-deskriptiva'], c = koraci['p2-korelacija'], p = koraci['p2-pokretni'];
  if (d) d.theory = (d.theory || []).concat([
    "Pored sredine i medijane, treća mera centra je modus, odnosno najčešća vrednost. Koristi se za kategorije i diskretne podatke, jer sredina i medijana za njih nemaju smisla. Za tri izmerene ocene 4, 5, 5 modus je 5.",
    "Asimetrija (skewness) pokazuje da li je jedan rep raspodele duži, a spljoštenost (kurtosis) koliko su repovi debeli u odnosu na normalnu raspodelu. Dnevni prinosi imaju debele repove, pa se ekstremni dani javljaju češće nego što bi normalna raspodela predvidela."
  ]);
  if (c) c.theory = (c.theory || []).concat([
    "Treći koeficijent korelacije je Kendalov τ (Kendall). Poredi parove opažanja. Par je saglasan ako je promenljiva koja je veća po x veća i po y, a nesaglasan ako nije. τ = (broj saglasnih parova − broj nesaglasnih parova) / ukupan broj parova. Kao i Spirmanov koeficijent, zavisi samo od rangova.",
    "Ako su rangovi x 1, 2, 3, 4, a rangovi y 1, 3, 2, 4, od 6 parova je 5 saglasnih i 1 nesaglasan, pa je τ = (5 − 1)/6 = 0,67, a Spirmanov koeficijent za iste rangove je 1 − 6 · 2 / (4 · 15) = 0,80. Pirsonov koeficijent meri linearnu vezu, a Spirmanov i Kendalov monotonu."
  ]);
  if (p) p.theory = (p.theory || []).concat([
    "Heteroskedastičnost znači da varijansa serije nije konstantna kroz vreme. Kod prinosa se mirni i nemirni periodi grupišu, pa jedan veliki dnevni pomak obično prate drugi veliki pomaci. Zato se rizik pokretnog prozora (na primer standardna devijacija poslednjih 20 dana) menja i ne sme se tretirati kao konstanta."
  ]);
})();

/* ===== Dopune prema sveski sa vežbi (Uvod u Python i statistika) ===== */
(function () {
  const dodaj = (k, polje, stavke, pozicija) => {
    const s = koraci[k]; if (!s) return;
    s[polje] = s[polje] || [];
    if (pozicija === undefined) s[polje].push(...stavke); else s[polje].splice(pozicija, 0, ...stavke);
  };

  /* Prinosi */
  dodaj('p2-prinosi', 'theory', [
    "Zašto se posmatra prinos, a ne promena cene u novcu. Akcija A ide sa 100 na 110, a akcija B sa 1000 na 1010. Obe su porasle za 10 novčanih jedinica, ali sa 1000 uloženih u A kupite 10 akcija i zaradite 100, a u B kupite jednu i zaradite 10. Prinos akcije A je 10%, a akcije B 1%. Prinos nema jedinicu, pa se mogu porediti akcija od jednog dolara i akcija od hiljadu dolara, ili akcija i valuta.",
    "Količnik Pₜ / Pₜ₋₁ zove se faktor rasta. Faktor 1,10 znači +10%, a faktor 0,95 znači −5%. Ukupan prinos je proizvod faktora umanjen za 1. Ako ulog od 100 prvog dana dobije 50%, a drugog izgubi 50%, dobijamo 100 → 150 → 75. Pad od 50% računa se od veće osnovice od 150, pa je gubitak 75, a ne 50. Zbir prinosa je 0%, a stvarni rezultat je 1,5 · 0,5 − 1 = −25%.",
    "Logaritam pretvara množenje u sabiranje, ln(a · b) = ln a + ln b. Na primer dekadni logaritam brojeva 10, 100, 1000 i 10000 je 1, 2, 3 i 4, pa svako množenje sa 10 znači +1. U finansijama se koristi prirodni logaritam sa osnovom e ≈ 2,718, a exp je njegova obrnuta operacija. Broj e dolazi iz kamate. Ulog od 100 uz kamatu od 100% godišnje daje 200 ako se kamata pripiše jednom, 261,30 ako se pripisuje mesečno, 271,46 ako se pripisuje dnevno, a pri neprekidnom pripisivanju približava se granici 100 · e ≈ 271,83.",
    "Za male promene log-prinos je skoro isti kao običan prinos, jer je ln(1 + R) ≈ R − R²/2, a R² je zanemarljivo. Običan prinos od 0,1% daje log-prinos 0,10%, prinos od 1% daje 0,995%, prinos od 5% daje 4,88%, prinos od 20% daje 18,23%, a prinos od 50% samo 40,55%. Log-prinos je uvek malo manji od običnog, a razlika raste sa veličinom promene. Dnevni prinosi su obično ispod nekoliko procenata, pa je za dnevne podatke razlika zanemarljiva.",
    "Simetrija se vidi na primeru 100 → 150 → 100. Običan prinos je +50% pa −33,3%, iako smo se vratili tamo gde smo bili. Log-prinosi su +40,55% i −40,55%, istih veličina i suprotnih znakova, pa im je zbir tačno 0.",
    "Logaritamska skala na grafikonu služi dugim serijama koje rastu stotinama puta. Na običnoj skali početak serije izgleda kao ravna linija pored nule, jer je visina srazmerna promeni u novcu. Na logaritamskoj y osi jednaka visina znači jednaku promenu u procentima, pa rast sa 300 na 3.000 izgleda isto kao rast sa 3.000 na 30.000. Zato se u izveštajima koriste obični prinosi, a u statističkim modelima i na grafikonima dugih serija log-prinosi i log skala.",
    "Da bi se više sredstava prikazalo na jednom grafikonu, svaka serija se svede na 100 na početku, tako što se podeli svojom prvom vrednošću i pomnoži sa 100. Sve linije tada kreću iz iste tačke, a kraj linije pokazuje koliko bi vredelo 100 uloženih na početku. Bez toga bi kurs evra, koji je oko 1, na istom grafikonu bio ravna linija pored Bitcoina od oko 97.000.",
    "Godišnji prinos se dobija množenjem dnevnih faktora (1 + r) unutar svake godine i oduzimanjem 1, a u pandas-u to radi groupby po godini sa prod(). Prinosi se ne sabiraju ni po godinama. U sveski sa vežbi NVIDIA je 2022. izgubila oko 50%, a 2023. dobila oko 239%, što zajedno nije −50% + 239% = +189%, nego 0,50 · 3,39 − 1 ≈ +70%."
  ], 3);
  dodaj('p2-prinosi', 'guided', [
    ['Uporedite dve akcije sa istom promenom u novcu.', 'Akcija A ide sa 100 na 110, prinos je 110/100 − 1 = 10%. Akcija B ide sa 1000 na 1010, prinos je 1010/1000 − 1 = 1%. Ista promena od 10 jedinica daje deset puta različit prinos.'],
    ['Pokažite da se prinosi ne sabiraju.', 'Prvi dan +50%, drugi dan −50%. Zbir prinosa je 0, a stvarni rezultat je (1 + 0,5)(1 − 0,5) − 1 = 0,75 − 1 = −25%.'],
    ['Pokažite simetriju log-prinosa.', 'Cena ide 100 → 150 → 100. ln(150/100) = +0,4055 i ln(100/150) = −0,4055, zbir je 0. Obični prinosi su +50% i −33,3%.'],
    ['Primenite to na pet stvarnih dana.', 'NVIDIA je 22, 25, 26, 27. i 29. novembra 2024. zatvorila na 141,95, 136,02, 136,92, 135,34 i 138,25 dolara. Dnevni prinosi su −4,18%, +0,66%, −1,15% i +2,15%. Njihov zbir je −2,52%, a stvarni prinos nedelje je 138,25/141,95 − 1 = −2,61%. Zbir log-prinosa je −0,026411 i jednak je ln(138,25/141,95).']
  ]);

  /* Sredina, rasipanje, raspodela */
  dodaj('p2-deskriptiva', 'theory', [
    "Prosek i medijana na primeru. Pet dnevnih prinosa je 1%, −2%, 1,5%, 0,5% i 25%. Prosek je 0,26 / 5 = 5,2%, a četiri od pet dana su ispod 2%. Jedan neobično veliki dan povukao je prosek naviše. Medijana je treći element sortiranog niza, 1%, i bolje opisuje tipičan dan. Kad bi umesto 25% stajalo 250%, medijana bi i dalje bila 1%, a prosek bi bio 50,2%.",
    "Razlika proseka i medijane govori o obliku podataka. Ako je prosek manji od medijane, nekoliko velikih padova vuče prosek naniže. Ako je prosek veći od medijane, nekoliko velikih skokova vuče ga naviše. Zato se u vežbi za svako sredstvo porede prosek i medijana. Kod indeksa S&P 500 medijana je veća od proseka, jer nekoliko velikih padova, poput onih u martu 2020, vuče prosek naniže, a kod Bitcoina je obrnuto, jer ga nekoliko ogromnih skokova vuče naviše.",
    "Mod je najčešća vrednost i prirodan je za podatke sa malo mogućih vrednosti. Za ocene 8, 9, 10, 9, 7, 9 i 10 mod je 9. Prinosi imaju mnogo decimala i skoro se nikad ne ponove tačno, pa se pre traženja moda zaokruže, na primer na 0,1%.",
    "Geometrijska sredina je stvarni prosečan rast po periodu. Pomnože se svi faktori rasta, izvadi se n-ti koren i oduzme 1. Za +50% pa −50% obična sredina je 0, a geometrijska je √(1,5 · 0,5) − 1 ≈ −13,4% po danu, što je upravo ono što se desilo, jer dva dana po −13,4% daju −25%. Geometrijska sredina nije veća od obične, a približno važi G ≈ prosek − σ²/2, pa je gubitak veći što prinos više skače.",
    "Raspon, najveća minus najmanja vrednost, najprostija je mera rasipanja. Za dva niza sa istim prosekom od 1% dnevno, mirni 1%, 1,2%, 0,8%, 1,1%, 0,9% ima raspon 0,4 procentna poena, a burni +10%, −8%, +6%, −5%, +2% ima raspon 18 procentnih poena. Raspon gleda samo dva dana i ignoriše ostale, pa je jedan ekstreman dan potpuno određuje. Bolja mera koristi sve dane.",
    "Varijansa se računa u tri koraka. Prvo se odredi odstupanje svakog dana od proseka, a njihov zbir je uvek 0, jer se pozitivna i negativna poništavaju. Zatim se odstupanja kvadriraju, pa postaju pozitivna, a velika dobijaju veću težinu, jer je 0,09² čak 81 put veće od 0,01². Na kraju se zbir kvadrata podeli sa n − 1. Deljenje sa n − 1 umesto sa n ispravlja činjenicu da se prosek računa iz istih podataka, pa su odstupanja od njega malo manja nego od pravog, nepoznatog proseka. Kod hiljada dana razlika je zanemarljiva. Napomena za kod, numpy np.var i np.std dele sa n, pa se piše ddof=1, a pandas .std() i .var() dele sa n − 1.",
    "Standardna devijacija je koren varijanse i vraća nas iz procenata na kvadrat u procente. U finansijama se standardna devijacija prinosa zove volatilnost i najčešća je mera rizika. Godišnja volatilnost je dnevna pomnožena korenom broja dana trgovanja, jer se za zbir nezavisnih veličina sabiraju varijanse, a ne standardne devijacije. Koristi se 252 za akcije, 365 za Bitcoin koji se trguje svaki dan i oko 250 za devizne kurseve, pa je √252 ≈ 15,9.",
    "P-ti percentil je vrednost ispod koje je p% podataka, pa je pedeseti percentil medijana, a kvantil je isto, samo što se zadaje brojem od 0 do 1, pa je kvantil 0,05 peti percentil. Kvartili Q1, Q2 i Q3 su 25., 50. i 75. percentil, a interkvartilni raspon IQR = Q3 − Q1 je širina srednjih 50% podataka i za razliku od raspona ne zavisi od ekstrema. Numpy koristi percentile (np.percentile), a pandas kvantile (.quantile).",
    "Normalna raspodela je simetrično zvono potpuno određeno prosekom i standardnom devijacijom. Pravilo 68-95-99,7 kaže da je unutar jedne standardne devijacije 68% vrednosti, unutar dve 95%, a unutar tri 99,7%. Van tri standardne devijacije je samo 0,27% vrednosti, otprilike jednom u 370. Pravi prinosi imaju viši i uži vrh i deblje repove, odnosno više mirnih i više ekstremnih dana nego što normalna raspodela predviđa.",
    "Histogram deli prinose na intervale i za svaki broji dane, pa je visina stuba broj dana. Glatka kriva preko njega nastaje tako što se oko svake tačke postavi malo zvono, pa se sva zvona saberu. Broj intervala menja izgled, jer sa premalo stubova slika je gruba, a sa previše liči na šum. QQ grafik poredi kvantile podataka sa kvantilima normalne raspodele, pa tačke leže na pravoj liniji samo kad su podaci normalni. Kod prinosa se krajevi savijaju od prave, što pokazuje debele repove.",
    "Asimetrija i spljoštenost opisuju oblik. Asimetrija 0 znači simetriju, pozitivna znači duži desni rep sa povremenim velikim skokovima, a negativna duži levi rep sa povremenim velikim padovima. Višak spljoštenosti 0 znači kao normalna raspodela, pozitivan znači deblje repove i veću sklonost ekstremima. Kod S&P 500 asimetrija je negativna, što znači da su veliki padovi češći od velikih skokova.",
    "Ekstremne vrednosti se mogu naći na dva načina. Pravilo tri standardne devijacije koristi z = (x − prosek) / σ i označava |z| > 3, a normalna raspodela očekuje samo 0,27% takvih dana. Pravilo IQR označava sve van granica Q1 − 1,5 · IQR i Q3 + 1,5 · IQR i ne zavisi od proseka ni σ. Box plot crta upravo to pravilo, kutija ide od Q1 do Q3, crta u kutiji je medijana, brkovi idu do poslednje vrednosti unutar 1,5 · IQR, a kružići su ekstremne vrednosti. Ekstremni dan koji je greška u podacima ispravlja se, a stvaran događaj se ne briše, jer je to često najvažniji dan u podacima."
  ]);
  dodaj('p2-deskriptiva', 'guided', [
    ['Izračunajte varijansu burnog niza, korak 1.', 'Prosek burnog niza +10%, −8%, +6%, −5%, +2% je 1%. Odstupanja su 9, −9, 5, −6 i 1 procentni poen, a njihov zbir je 0.'],
    ['Varijansa, korak 2 i 3.', 'Kvadrati odstupanja izraženi u jedinicama 0,0001 su 81, 81, 25, 36 i 1, njihov zbir je 224, tj. 0,0224. Podeljeno sa n − 1 = 4 daje varijansu 0,0056, a koren je standardna devijacija 0,0748, odnosno 7,48%. Mirni niz ima standardnu devijaciju samo 0,45%, a isti prosek.'],
    ['Pretvorite dnevnu volatilnost u godišnju.', 'Dnevna standardna devijacija 1,2% puta √252 ≈ 15,87 daje oko 19%. Za Bitcoin se koristi √365 ≈ 19,1, jer se trguje svaki dan.'],
    ['Primenite IQR pravilo na sedam brojeva.', 'Niz 2, 3, 3, 4, 4, 5, 15 ima Q1 = 3 i Q3 = 4,5, pa je IQR = 1,5. Granice su 3 − 2,25 = 0,75 i 4,5 + 2,25 = 6,75, pa je jedini ekstremni broj 15.'],
    ['Pogledajte ekstremne dane na SPY-u.', 'Od 2016. do novembra 2024. SPY ima 2242 dnevna prinosa. Njih 32 ima |z| > 3, a normalna raspodela očekuje oko 6, što je oko pet puta više, dok je prvi percentil prinosa −3,28%, pa u jednom od sto dana pad premaši tu vrednost, a IQR je 0,95%. Najgori dan je 16. mart 2020. sa −10,9%.'],
    ['Proverite normalnost na pravim podacima.', 'Višak spljoštenosti dnevnih prinosa SPY-a je 13,3, a asimetrija −0,58. Shapiro-Wilk i Jarque-Bera daju p-vrednost praktično nula, pa se normalnost odbacuje.']
  ]);

  /* Pokretni proseci, volatilnost */
  dodaj('p2-pokretni', 'theory', [
    "Pokretni prosek poslednjih n dana računa se za svaki dan iznova, pa se prozor pomera dan po dan. U pandas-u to je rolling(3).mean(). Za cene 10, 12, 11, 13, 15, 14 pokretni prosek od tri dana je redom 11, 12, 13 i 14, a prva dva dana nemaju vrednost jer za njih nema dovoljno podataka. Kod akcija se često upoređuju prosek od 50 i od 200 dana, kratki prati cenu bliže, a dugi pokazuje spori trend.",
    "Pokretna medijana je isto, ali se za svaki prozor računa medijana, rolling(3).median(), pa kao i obična medijana ne reaguje na jedan ekstreman dan. Za niz 10, 11, 10, 30, 11, 10, 12 pokretni prosek od tri dana je 10,3, 17, 17, 17 i 11, a pokretna medijana 10, 11, 11, 11 i 11. Prosek tri dana prenosi skok od 30 na tri uzastopna dana, a medijana ga potpuno ignoriše.",
    "Pokretna volatilnost je standardna devijacija poslednjih 63 dana, što je oko tri meseca trgovanja, preračunata na godišnju množenjem sa √252. Za svaki dan pokazuje koliko je tržište bilo burno u prethodna tri meseca. Zato se vidi grupisanje volatilnosti, jer mirni i nemirni periodi dolaze u talasima, a rizik nije konstanta."
  ]);

  /* Korelacija */
  dodaj('p2-korelacija', 'theory', [
    "Dijagram rasipanja prikazuje svaki dan kao jednu tačku, sa prinosom jednog sredstva na x osi i prinosom drugog na y osi. Koristi se samo za dane u kojima postoje oba sredstva. Koeficijent korelacije je broj između −1 i 1, gde 1 znači da se kreću potpuno zajedno, −1 potpuno suprotno, a 0 da nisu linearno povezani.",
    "Primer sa tri niza. Niz a₁ = 1%, −2%, 3%, −1%, 2% i niz a₂ = 2%, −3%, 5%, −1%, 3% idu u istom smeru, a korelacija im je 0,9966. Niz a₃ = −1%, 2%, −3%, 1%, −2% je tačno suprotan od a₁, pa im je korelacija −1.",
    "Korelaciona matrica sadrži korelacije svakog para sredstava. Na dijagonali su jedinice, jer je sredstvo savršeno povezano samo sa sobom, a matrica je simetrična. Heat map je ista tabela obojena po jačini veze, od plave za pozitivnu, preko bele za nikakvu, do crvene za negativnu, sa skalom fiksiranom od −1 do 1 da boje budu uporedive.",
    "Korelacija se uvek računa na prinosima, a ne na cenama. Dve serije koje samo rastu imaju veliku korelaciju cena čak i kad nemaju nikakve veze. U vežbi se zato za NVIDIA i Bitcoin uporede obe korelacije, na cenama i na prinosima, da bi se videla razlika. Pokretna korelacija, na primer u prozoru od 126 dana, tj. šest meseci, pokazuje da veza nije stalna.",
    "Autokorelacija sa pomakom k je korelacija serije sa istom serijom pomerenom za k dana, a u pandas-u se pomeranje radi sa shift(1), pa prvi red nema prethodnu vrednost. Posmatraju se dve stvari, autokorelacija prinosa koja kaže da li je današnji smer povezan sa jučerašnjim i autokorelacija apsolutne vrednosti prinosa, koja kaže da li veliki pomaci prate velike pomake. Kod SPY-a od 2016. do 2024. prva iznosi −0,14, a druga +0,38, pa je smer gotovo nepredvidiv, a veličina pomaka ne."
  ]);
})();

/* ===== Nove sekcije prema vežbi 1 ===== */
Object.assign(koraci, {
  'p2-python': {
    theory: [
      "Svaka promenljiva u Python-u ima tip koji Python prepoznaje sam. Decimalni broj je float, na primer cena 138,25. Ceo broj je int, na primer 10 akcija. Tekst je str i uvek je pod navodnicima, na primer oznaka NVDA. Logička vrednost je bool, True ili False. Imena promenljivih pišu se malim slovima, bez razmaka (umesto razmaka ide donja crta), bez slova š, đ, č, ć, ž i ne smeju počinjati brojem.",
      "Osnovne operacije su sabiranje i oduzimanje (+ i −), množenje i deljenje (* i /), stepen (**), celobrojno deljenje (//) i ostatak pri deljenju (%). Redosled je kao u matematici, prvo stepen, pa množenje i deljenje, pa sabiranje i oduzimanje, a zagrade menjaju redosled. Za 1000 dolara i cenu 138,25 izraz 1000 // 138.25 daje 7 celih akcija, a 1000 % 138.25 daje 32,25 koliko novca ostaje.",
      "Lepši ispis daje f-string. Slovo f ispred navodnika dozvoljava da se vrednost ubaci u vitičastim zagradama, a posle dvotačke se bira izgled. Oznaka :.2f daje dve decimale, :,.2f dodaje zarez za hiljade, :.1% množi sa 100 i dodaje znak procenta, a :+.2f uvek prikazuje znak, i za pozitivne brojeve. Prinos (138,25 − 120) / 120 = 0,1521 tako se ispisuje kao 15,2%.",
      "Decimalni brojevi nisu uvek tačni. Rezultat izraza 0.1 + 0.2 nije tačno 0,3, pa je 0.1 + 0.2 == 0.3 netačno. Razlog je što računar pamti brojeve u binarnom sistemu, u kome se tačno mogu zapisati samo razlomci čiji je imenilac stepen dvojke. Broj 0,1 = 1/10 ima peticu u imeniocu, pa u binarnom sistemu ima beskonačan zapis, kao 1/3 u dekadnom, a računar ga skraćuje na 64 bita, oko 15 do 17 tačnih cifara. Za statistiku to nije problem, jer cene imaju dve do četiri decimale, a greška je na sedamnaestoj. Problem je samo poređenje sa ==, pa se decimalni brojevi porede posle zaokruživanja, na primer round(0.1 + 0.2, 10) == 0.3.",
      "Lista čuva više vrednosti po redu, u uglastim zagradama. Indeksi kreću od 0, a negativni indeksi broje od kraja, pa je cene[0] prva, a cene[-1] poslednja vrednost. Isečak cene[1:3] uzima elemente sa indeksima 1 i 2, bez indeksa 3. Funkcije len, min, max i sum daju dužinu, najmanju, najveću vrednost i zbir, a prosek je sum(cene) / len(cene).",
      "Naredba if izvršava kod samo ako je uslov tačan, a else ako nije. Poređenja su >, <, >=, <=, == i !=. Važna su dva detalja, dvotačka na kraju reda i uvlačenje, koje određuje šta pripada uslovu, a bez njega se dobija IndentationError. Petlja for ponavlja kod za svaku vrednost, a range(1, 5) daje brojeve 1, 2, 3, 4, jer se kraj ne uključuje. Za pet cena petlja ide od 1 do 4, jer prvi dan nema prethodni sa kojim bi se poredio, pa se iz pet cena dobija četiri promene.",
      "Funkcija se definiše sa def, ime i ulazi, a rezultat vraća sa return. Funkcija procentualna_promena(stara, nova) vraća (nova − stara) / stara, pa za 100 i 110 daje 0,1. Rečnik povezuje ključ sa vrednošću. Portfolio {NVDA: 10, BTC: 0.05} sa cenama {NVDA: 138.25, BTC: 97512} daje vrednosti pozicija 1382,50 i 4875,60 dolara, ukupno 6258,10, a petlja .items() daje parove ključ i vrednost.",
      "Biblioteke su gotove funkcije koje se uvoze sa import, a as daje kratko ime. Numpy (np) računa nad nizovima brojeva, pandas (pd) daje tabele, matplotlib (plt) i seaborn (sns) crtaju grafike, scipy.stats daje statističke testove i raspodele, sklearn.metrics daje mere greške modela, a yfinance (yf) preuzima cene sa Yahoo Finance. Numpy računa nad celim nizom odjednom. Ako je c niz cena, c[1:] su cene od drugog dana (danas), a c[:-1] cene do pretposlednjeg dana (juče), pa je c[1:] / c[:-1] − 1 niz svih prinosa bez petlje.",
      "Pravi podaci se preuzimaju funkcijom yf.download sa oznakama sredstava na Yahoo-u, ^GSPC za S&P 500, NVDA, BTC-USD i EURUSD=X, od 1. januara 2015. do kraja novembra 2024. Parametar auto_adjust=True daje prilagođene cene, koje ispravljaju podele akcija i dividende. NVIDIA je 2024. podelila svaku akciju na 10, cena tog dana padne 10 puta, a vlasnik ima 10 puta više akcija, pa bi bez prilagođavanja izgledalo da je došlo do lažnog pada od 90%. Zadržava se samo cena zatvaranja (Close).",
      "Rezultat je pandas tabela, DataFrame, u kojoj su kolone sredstva, redovi dani, a datumi su indeks. NaN, Not a Number, stoji tamo gde nema podatka, na primer za akcije vikendom i praznikom, kada Bitcoin trguje. Metode head i tail pokazuju prvih i poslednjih pet redova. Metoda pct_change() za sve dane odjednom deli svaku vrednost prethodnom i oduzima 1, a prvi dan je NaN, pa se izbacuje sa dropna(). Prinos se računa posebno za svako sredstvo, tako da je prinos Bitcoina u ponedeljak promena od nedelje, a prinos akcije promena od petka. Za poređenje sredstava istog dana pravi se tabela samo od dana kada postoje sva četiri sredstva, df.dropna().pct_change().dropna()."
    ],
    table: {
      headers: ['Biblioteka', 'Skraćenica', 'Čemu služi'],
      rows: [
        ['numpy', 'np', 'Račun nad nizovima brojeva (log, koren, proizvod)'],
        ['pandas', 'pd', 'Tabele podataka i serije sa datumima'],
        ['matplotlib, seaborn', 'plt, sns', 'Grafici, histogram i heat map'],
        ['scipy.stats', 'stats', 'Statistički testovi i raspodele'],
        ['sklearn.metrics', '', 'Mere greške modela, MAE, RMSE i R²'],
        ['yfinance', 'yf', 'Preuzimanje cena sa Yahoo Finance']
      ]
    },
    formulas: [
      ['Prinos', 'procentualna_promena(stara, nova) = (nova − stara) / stara', 'funkcija iz vežbe'],
      ['Svi prinosi odjednom', 'c[1:] / c[:-1] − 1', 'numpy, bez petlje'],
      ['Ukupan prinos', 'np.prod(1 + r) − 1', 'proizvod faktora rasta'],
      ['Dnevni prinosi tabele', 'df.pct_change().dropna()', 'pandas, prvi dan se izbacuje']
    ],
    exampleIntro: ['NVIDIA je u poslednjih pet dana novembra 2024. zatvarala na 141,95, 136,02, 136,92, 135,34 i 138,25 dolara. Pretvorite ih u prinose, korak po korak.'],
    guided: [
      ['Napravite listu cena i proverite je.', 'cene = [141.95, 136.02, 136.92, 135.34, 138.25]. Prva je cene[0] = 141,95, poslednja cene[-1] = 138,25, dužina je 5, najniža 135,34, najviša 141,95, a prosek 688,48 / 5 = 137,696.'],
      ['Izračunajte promene u dolarima petljom.', 'Za i od 1 do 4, promena je cene[i] − cene[i−1], pa je −5,93, +0,90, −1,58 i +2,91.'],
      ['Pretvorite promene u prinose.', 'Svaka promena se podeli prethodnom cenom, pa su prinosi −4,18%, +0,66%, −1,15% i +2,15%.'],
      ['Isto uradite numpy-jem.', 'c[1:] / c[:-1] − 1 daje −0,0418, 0,0066, −0,0115 i 0,0215 jednom naredbom.'],
      ['Uporedite zbir i stvarni rezultat.', 'Zbir prinosa je −2,52%, a stvarni prinos nedelje je np.prod(1 + r) − 1 = 138,25 / 141,95 − 1 = −2,61%.'],
      ['Proverite log-prinose.', 'Zbir četiri dnevna log-prinosa je −0,026411 i jednak je np.log(138,25 / 141,95), log-prinosu za celu nedelju.'],
      ['Proverite vrednost portfolija.', 'Za 10 akcija NVIDIA po 138,25 i 0,05 Bitcoina po 97.512 vrednosti su 1.382,50 i 4.875,60, ukupno 6.258,10 dolara.']
    ],
    experiment: [
      'U simulaciji ispod promenite poslednju cenu i posmatrajte kako se menjaju prinosi, zbir prinosa, stvarni prinos i zbir log-prinosa. Proverite da zbir log-prinosa uvek tačno prati ln(poslednja / prva), a zbir prostih prinosa ne.'
    ],
    practice: [
      'Za seminarski rad. Pre računanja zabeležite izvor podataka, razdoblje, da li su cene prilagođene i kako su tretirani dani bez trgovanja. Prinose računajte posebno za svako sredstvo, pa ih uskladite po datumima tek za poređenje, kao što je urađeno u vežbi.',
      'Decimalno poređenje. Nikad ne poredite decimalne brojeve sa ==, već ih prvo zaokružite. Isto važi za proveru da li je zbir prinosa jednak nuli.'
    ]
  },

  'p2-hipoteze': {
    theory: [
      "Testiranje hipoteza ima tri koraka. Prvo se postavi nulta hipoteza H₀, pretpostavka koja se proverava. Zatim se izračuna p-vrednost, verovatnoća da se dobije ovakvo ili veće odstupanje ako je H₀ tačna. Na kraju, ako je p < 0,05, podaci nisu u skladu sa H₀ i ona se odbacuje. P-vrednost nije verovatnoća da je H₀ tačna, već mera koliko su podaci čudni ako jeste tačna.",
      "Primer sa novčićem. H₀ kaže da je novčić pošten, odnosno da je verovatnoća glave 0,5. Bacanjem 100 puta, 55 glava daje p = 0,3682, pa to nije neobično. Sa 60 glava p = 0,0569, što je tik iznad granice od 0,05, pa H₀ još ne odbacujemo. Sa 70 glava p = 0,00008, pa je H₀ odbačena. Isti broj glava ima različitu težinu zavisno od broja bacanja, jer 60% glava u 10 bacanja ne znači ništa, a u 1000 bacanja je izuzetno neobično.",
      "Testovi normalnosti polaze od H₀ da su prinosi normalno raspodeljeni. Shapiro-Wilk poredi sortirane podatke sa kvantilima normalne raspodele, slično QQ grafiku. Jarque-Bera proverava da li su asimetrija i spljoštenost blizu 0. Kontrola na simuliranim normalnim brojevima ne treba da odbaci H₀. Na dnevnim prinosima SPY-a od 2016. do 2024. oba testa daju p praktično nula, pa se normalnost odbacuje. Odbacivanje ne kaže koliko su podaci nenormalni, to kažu asimetrija, spljoštenost i QQ grafik.",
      "T-test za jedan uzorak proverava da li je prosečan dnevni prinos različit od nule. H₀ je da je prosek 0. Test računa t = prosek / (s / √n), prosek podeljen svojom nesigurnošću, koja opada sa korenom broja podataka. Veliko |t|, oko 2 ili više, daje malu p-vrednost. Dnevni prinosi se mnogo kolebaju u odnosu na svoj prosek, pa je dokaz o očekivanom prinosu slab i kad je dugoročni rast veliki. Zato je u finansijama mnogo teže pouzdano proceniti očekivani prinos nego rizik.",
      "U sveski sa vežbi za period od 2015. do 2024. NVIDIA i Bitcoin imaju vrlo malu p-vrednost, pa je njihov prosek pouzdano iznad nule. Za EUR/USD je p oko 0,69, pa nema dokaza da se kurs u proseku menjao. Za S&P 500 je p oko 0,03, jer je dnevni prosek oko 20 puta manji od dnevnog skakanja. Za SPY od 2016. do novembra 2024. dobija se t = 2,61 i p = 0,0091."
    ],
    formulas: [
      ['T-statistika', 't = x̄ / (s / √n)', 'x̄ je prosek, s standardna devijacija uzorka, n broj dana'],
      ['Odluka', 'p < 0,05 ⇒ odbacujemo H₀', 'prag od 5% je dogovor, ne zakon'],
      ['Binomni test', 'P(k glava u n bacanja) = C(n, k) · 0,5ⁿ', 'p-vrednost je zbir verovatnoća ishoda bar toliko neobičnih']
    ],
    table: {
      headers: ['SPY', 'Dana', 'Prosek dnevno', 't', 'p', 'Odluka pri 5%'],
      rows: [
        ['Ceo period 2016 do 2024', '2242', '+0,062%', '2,61', '0,0091', 'Prosek je različit od nule'],
        ['Mirna 2017', '250', '+0,076%', '2,86', '0,0047', 'Prosek je različit od nule'],
        ['Krah 2020, 19.2 do 23.3', '23', '−1,66%', '−1,65', '0,1135', 'Nema dokaza'],
        ['Medvedje tržište 2022', '250', '−0,071%', '−0,73', '0,4646', 'Nema dokaza']
      ]
    },
    exampleIntro: ['Proverite da li je SPY u 2022. godini u proseku padao dnevno. Prosek dnevnih prinosa je −0,071%, standardna devijacija 1,53%, a n = 250.'],
    guided: [
      ['Postavite H₀.', 'H₀ kaže da je pravi prosečan dnevni prinos jednak nuli.'],
      ['Izračunajte nesigurnost proseka.', 'Standardna greška je s / √n = 1,53% / √250 = 1,53% / 15,81 ≈ 0,097%.'],
      ['Izračunajte t.', 't = −0,071% / 0,097% ≈ −0,73. Prosek je manje od jedne standardne greške udaljen od nule.'],
      ['Pročitajte p-vrednost.', 'Za t = −0,73 i 249 stepeni slobode p = 0,4646, mnogo iznad 0,05.'],
      ['Donesite zaključak.', 'Ne odbacujemo H₀. To ne znači da je prosek tačno nula, već da godina podataka nije dovoljna da se pokaže da se razlikuje od nule, iako je cena te godine pala za 18,6%.']
    ],
    experiment: [
      'U prvoj simulaciji povećajte broj bacanja sa 100 na 400 uz isti udeo glava od 55% i zapišite kako se p-vrednost menja. U drugoj izaberite redom sva četiri perioda SPY-a i uporedite prosek, t i p. Zaključite zašto mirna 2017. ima malu p-vrednost uz prosek od samo 0,076% dnevno, a krah 2020. veliku uz prosek od −1,66% dnevno.'
    ],
    practice: [
      'Za seminarski rad. Uz svaki test navedite H₀, nivo značajnosti, p-vrednost i zaključak jednom rečenicom. Ako p nije ispod 0,05, ne tvrdite da je nešto dokazano, već da nema dovoljno dokaza.',
      'Statistička značajnost nije isto što i praktična korist. Pri velikom uzorku i mala razlika dobija malu p-vrednost, a pri malom uzorku i velika razlika može ostati nezapažena.'
    ]
  },

  'p2-regresija': {
    theory: [
      "Korelacija kaže da li su dve veličine povezane, a regresija koliko. Pitanje je koliko u proseku poraste prinos akcije kad tržište poraste 1%. Traži se prava ŷ = a + b · x koja najbolje prolazi kroz tačke dijagrama rasipanja. Ovde je x nezavisna promenljiva, na primer prinos tržišta, ŷ predviđena vrednost, na primer prinos akcije (kapica znači predviđeno), b je nagib, odnosno promena y kad x poraste za 1, a a je odsečak, vrednost y kad je x jednako 0.",
      "Najbolja prava je ona sa najmanjim zbirom kvadrata grešaka, što je metoda najmanjih kvadrata. Greška, odnosno rezidual, je vertikalno rastojanje tačke od prave, e = y − ŷ. Kvadrira se iz istog razloga kao kod varijanse, da se plus i minus ne ponište. Za x = −1, 0, 1, 2, −2 i y = −2, 0,5, 2, 3,5, −3,5 dobija se b = 1,8 i a = 0,1.",
      "U finansijama se nagib regresije prinosa akcije na prinos tržišta zove beta (β), osetljivost akcije na tržište, a odsečak alfa (α), deo prinosa koji ne potiče od tržišta. Beta 1 znači da se akcija kreće kao tržište, β veće od 1 da pojačava kretanje tržišta i da je rizičnija, β između 0 i 1 da ga ublažava, a β oko 0 da ne zavisi od tržišta. Funkcija stats.linregress daje nagib, odsečak, korelaciju i p-vrednost za H₀ da je nagib 0.",
      "U sveski sa vežbi NVIDIA na S&P 500 daje β oko 1,75, α oko 0,19% dnevno, r oko 0,64 i p-vrednost praktično nula. Kad S&P 500 poraste 1%, NVIDIA u proseku poraste oko 1,75%, a kad padne 1%, u proseku padne oko 1,75%.",
      "Koliko je model dobar kažu tri mere greške. MAE je prosek apsolutnih grešaka, prosečna veličina promašaja u procentnim poenima. RMSE je koren proseka kvadrata grešaka i jače kažnjava velike greške, a uvek je veći ili jednak od MAE, jer jedna greška od 10 vredi kao sto grešaka od 1. R² = 1 − Σe² / Σ(y − ȳ)² poredi greške modela sa greškama najjednostavnijeg modela, koji svaki dan predviđa prosek. R² = 1 je savršen model, a R² = 0 znači da nije bolji od proseka. Kod jedne nezavisne promenljive R² je kvadrat korelacije.",
      "U sveski sa vežbi MAE za NVIDIA je oko 1,6 procentnih poena, RMSE je veći od MAE zbog dana sa velikim greškama, kao što je objava rezultata, a R² je oko 0,4, što znači da tržište objašnjava oko 40% dnevnog kretanja NVIDIA, a ostalo su vesti o samoj kompaniji. Bitcoin ima β skoro 1, ali R² samo oko 5%, pa veza postoji, ali tržište objašnjava vrlo mali deo njegovog kretanja. To je primer kada beta i R² pričaju različite priče. Evro praktično ne zavisi od berze."
    ],
    formulas: [
      ['Regresiona prava', 'ŷ = a + b · x', 'b je beta, a je alfa'],
      ['Greška', 'e = y − ŷ', 'stvarno minus predviđeno'],
      ['MAE', 'MAE = (1/n) Σ |e|', 'prosečna veličina greške'],
      ['RMSE', 'RMSE = √[(1/n) Σ e²]', 'RMSE ≥ MAE'],
      ['R²', 'R² = 1 − Σe² / Σ(y − ȳ)²', 'udeo objašnjenog kretanja']
    ],
    exampleIntro: ['Pet dana, prinos tržišta x = −1, 0, 1, 2, −2 (%) i prinos akcije y = −2, 0,5, 2, 3,5, −3,5 (%).'],
    guided: [
      ['Nađite pravu.', 'Metoda najmanjih kvadrata daje nagib b = 1,8 i odsečak a = 0,1. Akcija se kreće 1,8 puta jače od tržišta.'],
      ['Izračunajte predviđene vrednosti.', 'ŷ = 0,1 + 1,8x daje −1,7, 0,1, 1,9, 3,7 i −3,5.'],
      ['Izračunajte greške.', 'e = y − ŷ daje −0,3, 0,4, 0,1, −0,2 i 0. Zbir grešaka je 0.'],
      ['Izračunajte MAE i RMSE.', 'MAE = (0,3 + 0,4 + 0,1 + 0,2 + 0) / 5 = 0,20. RMSE = √[(0,09 + 0,16 + 0,01 + 0,04 + 0) / 5] = √0,06 ≈ 0,245. RMSE je veći od MAE.'],
      ['Izračunajte R².', 'Zbir kvadrata grešaka je 0,30, a zbir kvadrata odstupanja y od proseka 32,7, pa je R² = 1 − 0,30 / 32,7 ≈ 0,991. Kvadrat korelacije je isti.'],
      ['Dodajte jednu neobičnu tačku.', 'U simulaciji pomerite prinos akcije u danu kada je tržište 0 sa 0,5 na 4. Nagib ostaje 1,8, jer tačka na sredini x ose ne okreće pravu, ali se odsečak podiže na 0,8, MAE raste na 1,28, a R² pada na oko 0,72.']
    ],
    experiment: [
      'U simulaciji pomerajte prinos akcije za dan kada je prinos tržišta 0 i pratite beta, alfa, MAE, RMSE i R². Zapišite pri kojoj vrednosti R² padne ispod 0,9 i uporedite da li RMSE ostaje veći od MAE.'
    ],
    practice: [
      'Za seminarski rad. Pri regresiji akcije na tržište uvek navedite i beta i R², jer beta bez R² može da zavara, kao kod Bitcoina. Greške modela računajte na podacima koje model nije video, jer su greške na istim podacima na kojima je model napravljen optimistične.',
      'Regresija opisuje vezu, ne uzročnost. Beta iz prošlosti nije garancija za budućnost, jer se korelacije menjaju kroz vreme, naročito u krizama.'
    ]
  },

  'p2-rizik': {
    theory: [
      "Najveći pad od vrha, drawdown, meri koliko je vrednost u jednom trenutku bila ispod svog dotadašnjeg maksimuma. Za svaki dan računa se najviša cena do tog dana, kumulativni maksimum, a pad od vrha je cena / dotadašnji maksimum − 1. To je mera rizika koju investitori najviše osećaju. Najveći pad je najdublja tačka te serije.",
      "Oporavak od pada je teži nego što izgleda. Posle pada od d potreban je rast od 1 / (1 − d) − 1. Posle pada od 34% potreban je rast od oko 52%, posle pada od 50% rast od 100%, a posle pada od 83% rast od oko 488%. Zato se i mali gubici čuvaju od velikih.",
      "Vrednost pod rizikom, VaR 99%, je gubitak koji se premaši u jednom od sto dana, odnosno prvi percentil prinosa sa promenjenim znakom. Istorijski VaR se dobija direktno iz podataka. Normalni VaR bi se dobio kad bi se pretpostavilo da su prinosi normalni, prosek + z · σ, gde je z = −2,326 vrednost ispod koje je 1% normalne raspodele. Zbog debelih repova normalni VaR je kod pravih serija manji od istorijskog, pa normalna raspodela potcenjuje rizik. Ko računa rizik po normalnoj raspodeli, misli da je bezbedniji nego što jeste. Slabost VaR je što kaže granicu koja se premaši u 1% dana, ali ne kaže koliko se izgubi kad se premaši.",
      "Statistički profil sabira sve mere sa ovog časa po sredstvu u jednu tabelu. Čine ga ukupni prinos, prosek i medijana dnevno, godišnja volatilnost, asimetrija, spljoštenost, VaR 99%, najveći pad, p-vrednost testa normalnosti, broj ekstremnih dana sa |z| > 3, korelacija sa S&P 500 i beta prema S&P 500.",
      "U sveski sa vežbi za period od 2015. do kraja novembra 2024. dobija se sledeća slika. S&P 500 je skoro utrostručio vrednost, volatilnost je oko 18%, najveći pad oko trećine (oko −34% u martu 2020), a beta je 1. NVIDIA je porasla oko 286 puta, ali joj je volatilnost oko 49%, najveći pad oko dve trećine (oko −66% u oktobru 2022), a beta oko 1,75. Bitcoin je porastao oko 310 puta, volatilnost je oko 71%, pad oko 83% (decembar 2018), a sa tržištem je slabo povezan. EUR/USD je mirno sredstvo, volatilnost oko 8%, najveći pad oko −23% (septembar 2022), bez veze sa berzom i u minusu za ceo period. Nijedno sredstvo nije normalno raspodeljeno."
    ],
    formulas: [
      ['Pad od vrha', 'DDₜ = Pₜ / max(P₁..Pₜ) − 1', 'najveći pad je min DDₜ'],
      ['Potreban oporavak', 'g = 1 / (1 − d) − 1', 'd je pad izražen kao udeo'],
      ['Istorijski VaR 99%', 'VaR = −P₁(prinosi)', 'minus prvi percentil'],
      ['Normalni VaR 99%', 'VaR = −(μ − 2,326 · σ)', 'ako su prinosi normalni']
    ],
    table: {
      headers: ['SPY', 'Najveći pad', 'Dno', 'Istorijski VaR 99%', 'Normalni VaR 99%'],
      rows: [
        ['Ceo period 2016 do 2024', '−33,7%', '23.03.2020', '3,28%', '2,56%'],
        ['Mirna 2017', '−2,6%', '13.04.2017', '1,35%', '0,91%'],
        ['Krah 2020', '−33,7%', '23.03.2020', '10,64%', '12,89%'],
        ['Medvedje tržište 2022', '−24,5%', '12.10.2022', '3,75%', '3,63%']
      ]
    },
    exampleIntro: ['SPY u celom periodu 2016 do novembra 2024, 2242 dnevna prinosa.'],
    guided: [
      ['Izračunajte kumulativni maksimum.', 'Za svaki dan se zapamti najviša cena do tada. U februaru 2020. vrh je bio pre pada.'],
      ['Izračunajte pad od vrha i najveći pad.', 'Pad od vrha je cena / vrh − 1, a njegov minimum je −33,7% i javlja se 23. marta 2020.'],
      ['Izračunajte potreban oporavak.', '1 / (1 − 0,337) − 1 = 1 / 0,663 − 1 ≈ 0,508, pa treba rast od oko 51% da bi se stiglo na stari vrh.'],
      ['Izračunajte istorijski VaR 99%.', 'Prvi percentil dnevnih prinosa je −3,28%, pa je VaR 3,28%. U jednom od sto dana gubitak je veći.'],
      ['Izračunajte normalni VaR.', 'Prosek 0,062% i σ 1,126% daju −(0,062% − 2,326 · 1,126%) = 2,56%. Normalni VaR je manji od istorijskog 3,28%, pa potcenjuje rizik.'],
      ['Uporedite sa kratkim periodom.', 'Za krah od 23 dana normalni VaR je veći od istorijskog, jer je uzorak mali i nema debelih repova. Zaključak o potcenjivanju važi za dugu seriju, ne za svaki kratak prozor.']
    ],
    experiment: [
      'Izaberite redom sva četiri perioda i zapišite najveći pad, potreban oporavak i obe vrednosti VaR 99%. Objasnite zašto je za ceo period normalni VaR manji od istorijskog, a za krah 2020. veći.'
    ],
    practice: [
      'Za seminarski rad. Uz svaku strategiju prikažite najveći pad i potreban oporavak, jer odnos prinosa i najvećeg pada kaže više od prosečnog prinosa. VaR uvek navedite zajedno sa načinom računanja, istorijski ili normalni, i dužinom serije.'
    ]
  }
});

/* ===== Prikazi za nove sekcije ===== */
(function () {
  const lg = x => { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015; c.forEach(v => { s += v / ++y; }); return -t + Math.log(2.5066282746310005 * s / x); };
  const betacf = (a, b, x) => { let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; let h = d; for (let m = 1; m <= 200; m++) { const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-12) break; } return h; };
  const ibeta = (x, a, b) => { if (x <= 0) return 0; if (x >= 1) return 1; const bt = Math.exp(lg(a + b) - lg(a) - lg(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; };
  const pT = (t, df) => ibeta(df / (df + t * t), df / 2, 0.5);
  const logPmf = (n, k) => lg(n + 1) - lg(k + 1) - lg(n - k + 1) - n * Math.LN2;
  const prozori = () => (window.prinosiSpy?.prozori || []);
  const datum = d => d.split('-').reverse().join('.');

  stepWidgets.nvdaPet = {
    render: key => pgShell(key, 'Pet cena NVIDIA, od cena do prinosa', 'lista, prinosi, zbir i log-prinosi', [
      ['range', 'zadnja', 'Poslednja cena (29. novembar), USD', 125, 150, 0.25, 138.25, '']
    ], `<canvas class="ta-canvas" data-c aria-label="Pet cena zatvaranja NVIDIA i dnevni prinosi"></canvas><div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
    bind: key => pgWire(key, (root, s) => {
      const c = [141.95, 136.02, 136.92, 135.34, s.zadnja], r = [];
      for (let i = 1; i < 5; i++) r.push(c[i] / c[i - 1] - 1);
      const zbir = pgSum(r), stvarno = c[4] / c[0] - 1, zl = pgSum(r.map(v => Math.log(1 + v)));
      pgChart(root.querySelector('[data-c]'), {height: 280, n: 5, xTick: i => ['22.11.', '25.11.', '26.11.', '27.11.', '29.11.'][i],
        panels: [{weight: 1.4, label: 'Cena zatvaranja, USD', fmt: v => pgFix(v, 0), lines: [{values: c, color: pgPalette.a, dots: () => true, dotColor: pgPalette.a}]},
          {weight: 1, label: 'Dnevni prinos, %', fmt: v => pgFix(v, 1) + '%', bars: {values: [NaN, ...r.map(v => v * 100)], color: v => v >= 0 ? pgPalette.a : pgPalette.b}, hlines: [{y: 0}]}]});
      root.querySelector('[data-read]').innerHTML = pgReadout([
        ['Prinosi, %', r.map(v => pgFix(v * 100, 2)).join(' / ')], ['Zbir prinosa', pgPct(zbir, 2)], ['Stvarni prinos nedelje', pgPct(stvarno, 2)],
        ['Zbir log-prinosa', pgFix(zl, 6)], ['ln(poslednja / prva)', pgFix(Math.log(c[4] / c[0]), 6)], ['Prosek cena', pgFix(pgMean(c), 3)]
      ]);
      root.querySelector('[data-f]').textContent = 'Zbir prostih prinosa se razlikuje od stvarnog prinosa za ' + pgFix(Math.abs(zbir - stvarno) * 100, 3) + ' procentnih poena, a zbir log-prinosa se poklapa sa ln(poslednja / prva) u svim decimalama.';
    })
  };

  stepWidgets.novcic = {
    render: key => pgShell(key, 'Koliko glava je dovoljno da posumnjamo u novčić', 'binomni test, H₀ je pošten novčić', [
      ['range', 'n', 'Broj bacanja', 10, 1000, 10, 100, 'raw'],
      ['range', 'udeo', 'Udeo glava', 40, 75, 1, 60, 'p0']
    ], `<canvas class="ta-canvas" data-c aria-label="Verovatnoće broja glava pri poštenom novčiću i označeni ekstremni ishodi"></canvas><div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
    bind: key => pgWire(key, (root, s) => {
      const n = s.n, k = Math.round(n * s.udeo / 100), sd = Math.sqrt(n) / 2, lo = Math.max(0, Math.round(n / 2 - 4 * sd)), hi = Math.min(n, Math.round(n / 2 + 4 * sd));
      const lp = Array.from({length: n + 1}, (_, i) => logPmf(n, i)), ref = lp[k];
      let p = 0; lp.forEach(v => { if (v <= ref + 1e-7) p += Math.exp(v); }); p = Math.min(1, p);
      const idx = [], val = []; for (let i = lo; i <= hi; i++) { idx.push(i); val.push(Math.exp(lp[i])); }
      pgChart(root.querySelector('[data-c]'), {height: 260, n: idx.length, xTick: i => String(idx[i]), xLabel: 'Broj glava', hoverTitle: i => idx[i] + ' glava',
        panels: [{label: 'Verovatnoća broja glava, pošten novčić', fmt: v => pgFix(v * 100, 1) + '%', bars: {values: val, color: (v, i) => lp[idx[i]] <= ref + 1e-7 ? pgPalette.b : pgPalette.a}}]});
      root.querySelector('[data-read]').innerHTML = pgReadout([['Bacanja', String(n)], ['Glava', String(k)], ['p-vrednost', pgFix(p, 5)], ['Odluka pri 5%', p < 0.05 ? 'Odbacujemo H₀' : 'Ne odbacujemo H₀']]);
      root.querySelector('[data-f]').textContent = 'Narandžasti stubovi su ishodi bar toliko neobični kao ' + k + ' glava, a njihov zbir je p-vrednost. Isti udeo glava je sve čudniji što je bacanja više, jer se prosek pri većem uzorku manje kolebe.';
    })
  };

  stepWidgets.tTest = {
    render: key => pgShell(key, 'Da li je prosečan dnevni prinos SPY-a različit od nule', 't-test na četiri stvarna perioda', [
      ['select', 'prozor', 'Period', prozori().map(w => [w.id, w.naziv]), 'sve']
    ], `<canvas class="ta-canvas" data-c aria-label="Histogram dnevnih prinosa SPY-a i položaj proseka"></canvas><div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
    bind: key => pgWire(key, (root, s) => {
      const w = prozori().find(x => x.id === s.prozor); if (!w) return;
      const r = w.r, n = r.length, m = pgMean(r), sd = pgStd(r), se = sd / Math.sqrt(n), t = m / se, p = pT(t, n - 1);
      const lo = Math.min(...r), hi = Math.max(...r), B = 31, bw = (hi - lo) / B, h = Array(B).fill(0);
      r.forEach(v => { h[Math.min(B - 1, Math.floor((v - lo) / bw))]++; });
      const im = Math.min(B - 1, Math.max(0, Math.floor((m - lo) / bw)));
      pgChart(root.querySelector('[data-c]'), {height: 250, n: B, xTick: i => pgFix((lo + (i + 0.5) * bw) * 100, 1), xLabel: 'Dnevni prinos, %', hoverTitle: i => 'Prinos oko ' + pgFix((lo + (i + 0.5) * bw) * 100, 2) + '%',
        panels: [{label: 'Broj dana, strelica je prosek', fmt: v => pgFix(v, 0), bars: {values: h, color: () => pgPalette.a}, markers: [{i: im, y: h[im] + Math.max(...h) * 0.04, type: 'down', color: pgPalette.b}]}]});
      root.querySelector('[data-read]').innerHTML = pgReadout([
        ['Period', datum(w.od) + ' do ' + datum(w['do'])], ['Dana n', String(n)], ['Prosek dnevno', pgPct(m, 3)], ['Standardna devijacija', pgPct(sd, 2)],
        ['Standardna greška s/√n', pgPct(se, 3)], ['t', pgFix(t, 2)], ['p-vrednost', pgFix(p, 4)], ['Odluka pri 5%', p < 0.05 ? 'Prosek je različit od nule' : 'Nema dokaza']]);
      root.querySelector('[data-f]').textContent = p < 0.05
        ? 'Prosek je dovoljno daleko od nule u odnosu na svoju nesigurnost. To ne znači da će prosek ostati isti, već da ovaj period nije mogao da se desi slučajno pri pravom proseku od nule.'
        : 'Prosek je u okviru slučajnog kolebanja oko nule. Čak i veliki prosečan pad može da ostane nedokazan kad je period kratak ili kad su dnevna kolebanja velika.';
    })
  };

  stepWidgets.regresija5 = {
    render: key => pgShell(key, 'Prava kroz pet tačaka, beta, MAE, RMSE i R²', 'prinos tržišta na x osi, prinos akcije na y osi', [
      ['range', 'sred', 'Prinos akcije kad je tržište 0, %', -6, 6, 0.5, 0.5, 'd1'],
      ['range', 'kraj', 'Prinos akcije kad je tržište −2, %', -8, 0, 0.5, -3.5, 'd1']
    ], `<canvas class="ta-canvas" data-c aria-label="Pet tačaka i regresiona prava"></canvas>
       ${pgLegend([['Stvarni prinos akcije', pgPalette.b], ['Regresiona prava', pgPalette.a]])}
       <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
    bind: key => pgWire(key, (root, s) => {
      const x = [-2, -1, 0, 1, 2], y = [s.kraj, -2, s.sred, 2, 3.5];
      const mx = pgMean(x), my = pgMean(y), b = pgSum(x.map((v, i) => (v - mx) * (y[i] - my))) / pgSum(x.map(v => (v - mx) ** 2)), a = my - b * mx;
      const yh = x.map(v => a + b * v), e = y.map((v, i) => v - yh[i]);
      const mae = pgMean(e.map(Math.abs)), rmse = Math.sqrt(pgMean(e.map(v => v * v))), r2 = 1 - pgSum(e.map(v => v * v)) / pgSum(y.map(v => (v - my) ** 2));
      pgChart(root.querySelector('[data-c]'), {height: 280, n: 5, xTick: i => ['−2', '−1', '0', '1', '2'][i], xLabel: 'Prinos tržišta, %', hoverTitle: i => 'Tržište ' + ['−2', '−1', '0', '1', '2'][i] + '%',
        panels: [{label: 'Prinos akcije, %', fmt: v => pgFix(v, 1), lines: [{values: yh, color: pgPalette.a, width: 2.2}], markers: y.map((v, i) => ({i, y: v, color: pgPalette.b, r: 5}))}]});
      root.querySelector('[data-read]').innerHTML = pgReadout([['Nagib b, beta', pgFix(b, 2)], ['Odsečak a, alfa', pgFix(a, 2)], ['MAE', pgFix(mae, 3)], ['RMSE', pgFix(rmse, 3)], ['R²', pgFix(r2, 3)], ['Zbir grešaka', pgFix(pgSum(e), 3)]]);
      root.querySelector('[data-f]').textContent = 'Zbir grešaka je uvek 0, a RMSE nije manji od MAE. ' + (r2 > 0.95 ? 'Tačke leže blizu prave, pa model objašnjava gotovo celo kretanje.' : r2 > 0.7 ? 'Prava i dalje dobro opisuje tačke, ali jedna neobična tačka već podiže grešku i spušta R².' : 'Jedna tačka je skrenula pravu, pa model objašnjava mnogo manje kretanja nego pre.');
    })
  };

  stepWidgets.padVaR = {
    render: key => pgShell(key, 'Pad od vrha i VaR 99% na stvarnom SPY-u', 'kapital, pad od vrha, istorijski i normalni VaR', [
      ['select', 'prozor', 'Period', prozori().map(w => [w.id, w.naziv]), 'sve']
    ], `<canvas class="ta-canvas" data-c aria-label="Vrednost uloga od 100 i pad od vrha za SPY"></canvas><div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
    bind: key => pgWire(key, (root, s) => {
      const w = prozori().find(x => x.id === s.prozor); if (!w) return;
      const r = w.r, n = r.length, kap = [100]; r.forEach(v => kap.push(kap.at(-1) * (1 + v)));
      let vrh = 100; const dd = kap.map(v => { vrh = Math.max(vrh, v); return v / vrh - 1; });
      const mn = Math.min(...dd), im = dd.indexOf(mn), srt = [...r].sort((p, q) => p - q);
      const pos = 0.01 * (n - 1), lo = Math.floor(pos), per1 = srt[lo] + (pos - lo) * (srt[Math.min(n - 1, lo + 1)] - srt[lo]);
      const m = pgMean(r), sd = pgStd(r), varN = -(m - 2.3263478740408408 * sd), varI = -per1, opor = 1 / (1 + mn) - 1;
      pgChart(root.querySelector('[data-c]'), {height: 320, n: n + 1, xLabel: 'Trgovački dan', xTick: i => String(i), hoverTitle: i => 'Dan ' + i,
        panels: [{weight: 1.2, label: 'Vrednost početnih 100', fmt: v => pgFix(v, 0), lines: [{values: kap, color: pgPalette.a, width: 1.8}], hlines: [{y: 100}]},
          {weight: 1, label: 'Pad od vrha, %', fmt: v => pgFix(v * 100, 0) + '%', lines: [{values: dd, color: pgPalette.b, width: 1.6}], markers: [{i: im, y: mn, type: 'down', color: pgPalette.d}]}]});
      root.querySelector('[data-read]').innerHTML = pgReadout([
        ['Najveći pad od vrha', pgPct(mn, 1), 'neg'], ['Dan najvećeg pada', String(im)], ['Potreban oporavak', pgPct(opor, 1)],
        ['Istorijski VaR 99%', pgPct(varI, 2)], ['Normalni VaR 99%', pgPct(varN, 2)], ['Razlika istorijski minus normalni', pgFix((varI - varN) * 100, 2) + ' p.p.']]);
      root.querySelector('[data-f]').textContent = varI > varN
        ? 'Istorijski VaR je veći od normalnog, pa bi normalna raspodela potcenila rizik. To se vidi kad serija ima debele repove, kao ceo period sa martom 2020.'
        : 'U ovom kratkom periodu normalni VaR je veći od istorijskog, jer uzorak nema debele repove ili je prekratak. Zaključak o potcenjivanju rizika važi za dugu seriju.';
    })
  };
})();
