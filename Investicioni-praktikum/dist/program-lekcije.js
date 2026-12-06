/* Lekcije organizovane po koracima: ideja, pojmovi i formule, primer, isprobaj, praksa i zadatak.
   Programski kod platformi za trgovanje nije deo sadržaja; zadržane su ideje i postupci sa vežbi. */

const stepSection = (sourceKey, title, steps, widget, questions = [], refs = []) => ({sourceKey, title, steps, widget, questions, refs, text: []});

/* ===== Uvodni čas ===== */
const uvodSections = [
  stepSection('p1-sistem', 'Organizacioni sistem, odluka i vremenski uređeni podaci', {
    context: [
      'Dinamika organizacionih sistema posmatra organizaciju - preduzeće, banku, portfolio, pa i tržište u celini - kao sistem čije se stanje menja kroz vreme pod uticajem ulaza, odluka i povratnih sprega. Cena akcije ili kurs valute je izlaz takvog sistema: zbir odluka hiljada učesnika koji reaguju na informacije i na kretanje same cene.',
      'Zato je ceo predmet organizovan oko jednog pitanja: kako iz vremenski uređenih podataka doneti proverljivu odluku? Prvo upoznajemo podatke (statistika, pretprocesiranje), zatim sistem u kome odluka nastaje (finansijska tržišta), zatim alate za izvođenje signala (tehnička, fundamentalna i analiza sentimenta) i na kraju postupak kojim odluku pretvaramo u pravilo, merimo i dokumentujemo (strategije, performanse, optimizacija, dokumentacija).'
    ],
    theory: [
      'Stanje sistema je skup veličina koje u datom trenutku opisuju sistem (npr. stanje računa, otvorene pozicije, nivo cene). Ulaz je ono što na sistem deluje spolja (nova informacija, kamatna odluka), a izlaz ono što merimo (prinos, profit). Povratna sprega postoji kada izlaz utiče na buduće ulaze: rast cene privlači nove kupce (pozitivna, pojačavajuća sprega), a precenjenost podstiče prodaju (negativna, stabilizujuća sprega).',
      'Vremenski uređeni podaci imaju svojstvo koje tabelarni podaci nemaju: redosled nosi informaciju i informacija je dostupna tek od određenog trenutka. Svaka analiza u ovom kursu zato mora da odgovori na pitanje „šta sam znao u trenutku odluke?”. Kršenje tog pravila (curenje informacija, eng. look-ahead bias) najčešći je razlog zašto strategija izgleda odlično na istorijskim podacima, a gubi u realnom vremenu.',
      'Problem odlučivanja može biti jednokriterijumski - odluka se donosi na osnovu jedne vrednosti, kao kada centralna banka menja referentnu kamatnu stopu prema stopi inflacije - ili višekriterijumski, kada istovremeno vrednujemo prinos, rizik, likvidnost i cenu. Višekriterijumski problem rešavamo agregacijom: više atributa se sažima u jednu ocenu.'
    ],
    table: {headers: ['Faza kursa', 'Pitanje', 'Gde u kursu'], rows: [
      ['Podaci', 'Kako izgledaju podaci i šta je u njima pouzdano?', 'Podaci i statistika'],
      ['Sistem', 'Kako nastaje cena i šta znače nalozi, spred i leveridž?', 'Tržišta i analiza, početak'],
      ['Signal', 'Šta grafikon, izveštaji i sentiment govore o budućnosti?', 'Tržišta i analiza'],
      ['Odluka', 'Kako pravilo merimo, optimizujemo i dokumentujemo?', 'Strategije, testiranje i dokumentacija']
    ]},
    exampleIntro: ['Primer povratne sprege na tržištu, korak po korak:'],
    guided: [
      'Kompanija objavi bolji rezultat od očekivanog (spoljni ulaz).',
      'Cena raste već na otvaranju, jer deo učesnika kupuje zbog same informacije, a deo zbog rasta cene, što predstavlja pozitivnu povratnu spregu.',
      'Analitičari zatim računaju da je P/E sada iznad proseka sektora, pa vlasnici počinju da realizuju dobit, što predstavlja negativnu, stabilizujuću spregu.',
      'Cena se na kraju stabilizuje na novom nivou, što znači da je sistem prešao u novo stanje. Analitičar koji je kupio na zatvaranju prvog dana koristio je samo informacije dostupne tog dana, dok onaj ko „testira“ kupovinu na otvaranju na osnovu zatvaranja istog dana zapravo koristi budućnost.'
    ],
    experiment: ['Sledeća celina sadrži simulaciju agregacije. Ovde zapišite jednu odluku koju biste želeli da automatizujete i navedite stanje, ulaz, izlaz i jednu povratnu spregu u tom sistemu.'],
    practice: ['U praksi se dinamika sistema prepoznaje po tome što isti signal ne daje isti rezultat u različitim režimima: u trendu deluje pojačavajuća sprega, u bočnom kretanju stabilizujuća. Zato u kasnijim lekcijama svaki signal proveravamo u više scenarija i perioda.'],
    pitfalls: [
      'Mešanje trenutka kada je podatak nastao i trenutka kada je postao dostupan (izveštaj za kvartal objavljen mesec dana kasnije).',
      'Zaključivanje o uzroku iz same istovremenosti dva kretanja.',
      'Ocena odluke samo po ishodu: dobra odluka može dati loš ishod i obrnuto - ocenjuje se postupak na velikom broju slučajeva.'
    ],
    task: 'Za izabranu akciju ili valutni par napišite: (1) koje stanje pratite, (2) koja dva ulaza menjaju to stanje, (3) jednu pojačavajuću i jednu stabilizujuću povratnu spregu, (4) koji podatak u trenutku odluke još ne biste imali.'
  }, null, [
    q('Šta je curenje informacija (look-ahead bias)?', ['Gubitak podataka pri prenosu', 'Upotreba podatka koji u trenutku odluke još nije bio dostupan', 'Prevelik broj atributa', 'Greška zaokruživanja'], 1, 'Odluka sme da koristi samo informacije poznate u trenutku kada je donesena.'),
    q('Rast cene privlači nove kupce koji dalje podižu cenu. Kakva je to sprega?', ['Negativna, stabilizujuća', 'Pozitivna, pojačavajuća', 'Nije povratna sprega', 'Spoljni ulaz'], 1, 'Izlaz (rast) pojačava sopstveni uzrok - to je pozitivna povratna sprega.')
  ]),
  stepSection('p1-agregacija', 'Višekriterijumsko odlučivanje i agregacija atributa', {
    context: [
      'Kako „fer” sabrati BDP od 100.000.000 USD i stopu nezaposlenosti od 0,22? Ili, u investicionom jeziku, prinos od 18%, volatilnost od 32% i dnevni obim od 40 miliona? Atributi imaju različite jedinice, opsege i smer (veći prinos je bolji, veća volatilnost je gora). Bez pripreme, atribut sa najvećim brojevima bi „progutao” ostale.',
      'Postupak sa predavanja ima tri koraka. Najpre treba upoznati atribute, odnosno njihovo značenje, deskriptivne statistike, raspodele, nedostajuće i ekstremne vrednosti. Zatim ih treba pretprocesirati, što obuhvata analizu korelacija i normalizaciju, a ponekad i standardizaciju. Na kraju se bira metoda i funkcija agregacije.'
    ],
    theory: [
      'Normalizacija svodi atribute na zajednički interval, najčešće [0, 1], pri čemu za kriterijume tipa „trošak“, kod kojih je manja vrednost bolja, koristimo 1 − x′, kako bi veća normalizovana vrednost uvek značila bolju ocenu. Normalizacija maksimumom nije primenljiva kada atribut ima i pozitivne i negativne vrednosti, dok se opseg od 0,1 do 0,9 koristi kada operator, na primer proizvod, ne sme da dobije čistu nulu ili jedinicu.',
      'Operator agregacije A preslikava n vrednosti iz [0, 1] u jednu vrednost iz [0, 1] i mora da zadovolji ograničenost (A(0,…,0) = 0, A(1,…,1) = 1) i monotonost (ako nijedan ulaz ne opadne, ocena ne opada).',
      'Postoji više familija operatora agregacije. To su srednje vrednosti (aritmetička, geometrijska i harmonijska), minimum i maksimum, koji modeluju neophodan, odnosno dovoljan uslov, zatim težinska suma, koja je opštija od srednjih vrednosti, i OWA operatori, kod kojih se težine dodeljuju poziciji u sortiranom nizu, a ne kriterijumu. Iz fazi logike potiču t-norme i t-konorme (proizvod, Lukašijevičeva, parametarske Hamaherova i Jagerova) i fazi integrali (Šokeov i Sugenov). Težinska suma ne može da modeluje interakciju kriterijuma, dok t-norme to mogu, ali loše modeluju negaciju.'
    ],
    formulas: [
      ['Min-maks normalizacija', 'x′ = (x − min X) / (max X − min X)', 'za kriterijum troška: 1 − x′'],
      ['Min-maks na [0,1; 0,9]', 'x′ = 0,8 · (x − min X) / (max X − min X) + 0,1'],
      ['Normalizacija maksimumom', 'x′ = x / max X', 'samo za pozitivne vrednosti'],
      ['Težinska suma', 'A(x) = Σ wᵢ xᵢ, Σ wᵢ = 1'],
      ['OWA', 'A(x) = Σ wⱼ x₍ⱼ₎, x₍₁₎ ≥ x₍₂₎ ≥ …', 'orness = Σ wⱼ (n − j)/(n − 1)'],
      ['t-norma proizvod', 'T(x, y) = x · y']
    ],
    exampleIntro: ['Normalizujemo prinos akcija A-D: 18, 11, 7, 24 (%).'],
    guided: [
      'min = 7, max = 24, raspon = 17.',
      'Normalizovane vrednosti iznose A = (18 − 7)/17 = 0,647, B = 4/17 = 0,235, C = 0 i D = 1.',
      'Volatilnost 32, 18, 12, 45 je trošak: B: 1 − (18 − 12)/33 = 0,818, C: 1, D: 0.',
      'Sa težinama 0,4 (prinos) i 0,3 (volatilnost) težinska suma već daje A = 0,4·0,647 + 0,3·0,606 ≈ 0,44 pre ostalih kriterijuma - ocena je bez jedinica i uporediva.'
    ],
    experiment: ['Menjajte težine i operator. Posmatrajte kada se poredak menja: minimum kažnjava najslabiju tačku, maksimum nagrađuje najjaču, OWA sa niskim orness-om ponaša se pesimistično.'],
    practice: [
      'U investicionom kontekstu agregacija se koristi za rangiranje akcija (faktorski skorovi), za kreditni skoring i za kombinovanje više tehničkih signala u jedan. Izbor operatora je modelska odluka: da li loša likvidnost sme da se nadoknadi visokim prinosom?',
      'Visoko korelisani atributi, kao što su dva pokazatelja istog rizika, dvostruko ulaze u ocenu i time nesrazmerno utiču na rezultat, pa ih je pre agregacije potrebno izbaciti, spojiti u jedan ili im smanjiti težine.'
    ],
    pitfalls: [
      'Agregacija bez normalizacije - atribut sa najvećim brojevima dominira.',
      'Zaboravljen smer kriterijuma (trošak tretiran kao korist).',
      'Min-maks parametri izračunati na celom uzorku pa primenjeni na nove podatke bez provere opsega.',
      'Težine birane posle gledanja rezultata, tako da „pobedi” željena alternativa.'
    ],
    task: 'Podesite težine tako da pobedi akcija B, zatim promenite operator u minimum. Objasnite zašto se poredak promenio i koji operator biste branili pred investicionim odborom.'
  }, 'agregacija', [
    q('Koji operator modeluje „neophodan uslov” - alternativa je dobra koliko njen najslabiji kriterijum?', ['Maksimum', 'Minimum', 'Aritmetička sredina', 'Težinska suma'], 1, 'Minimum je nekompenzatoran: jedan slab kriterijum određuje ocenu.'),
    q('Po čemu se OWA razlikuje od težinske sume?', ['Ne zahteva normalizaciju', 'Težine se dodeljuju poziciji u sortiranom nizu, ne kriterijumu', 'Uvek daje veću ocenu', 'Radi samo sa dva kriterijuma'], 1, 'OWA prvo sortira vrednosti, pa težine zavise od ranga vrednosti.'),
    q('Zašto se ponekad koristi normalizacija na [0,1; 0,9]?', ['Da bi rezultat bio u procentima', 'Da operatori poput proizvoda ne dobiju čistu nulu', 'Da se uklone outlieri', 'Da se smanji broj atributa'], 1, 'Nula u proizvodu poništava sve ostale kriterijume.')
  ])
];

/* ===== Statistička analiza ===== */
const statistikaSections = [
  stepSection('p2-prinosi', 'Vremenska serija, prost i log-prinos', {
    context: [
      'Vremenska serija je niz opažanja xₜ zabeleženih u uzastopnim (ili nejednako razmaknutim) trenucima. Možemo je razložiti na trend (dugoročno kretanje nivoa), sezonalnost (obrazac koji se ponavlja u pravilnim intervalima) i šum (kratkoročna nepravilna kolebanja). Cene se beleže diskretno - po tiku, minutu, danu - iako se trgovanje odvija gotovo kontinualno.',
      'Nivo cene sam po sebi ne govori mnogo: rast od 5 jedinica znači 5% za akciju od 100 i 0,5% za akciju od 1000. Zato analizu prebacujemo na prinose, koji su bez jedinica i uporedivi između instrumenata.'
    ],
    theory: [
      'Prost prinos meri relativnu promenu između dve uzastopne cene, pa se za višeperiodski prinos prosti prinosi ne sabiraju, već množe: (1 + r₁)(1 + r₂)… − 1. Log-prinos je prirodni logaritam količnika cena, a log-prinosi se kroz vreme sabiraju, što ih zbog svojstva aditivnosti čini pogodnim za statističko modelovanje.',
      'Za male promene log-prinos ≈ prost prinos (ln(1 + r) ≈ r − r²/2). Razlika raste sa veličinom promene: rast od 10% je log-prinos 9,53%, pad od 10% je −10,54%. U izveštajima se koriste prosti prinosi zbog razumljivosti, a u modelima log-prinosi. Log transformacija nivoa (yₜ = ln Pₜ) može smanjiti asimetriju i stabilizovati varijansu, ali je definisana samo za pozitivne vrednosti i ne garantuje normalnost.'
    ],
    formulas: [
      ['Apsolutna promena', 'ΔPₜ = Pₜ − Pₜ₋₁'],
      ['Prost prinos', 'rₜ = (Pₜ − Pₜ₋₁) / Pₜ₋₁ = Pₜ / Pₜ₋₁ − 1'],
      ['Log-prinos', 'ℓₜ = ln(Pₜ / Pₜ₋₁) = ln Pₜ − ln Pₜ₋₁'],
      ['Višeperiodski', '1 + R = Π (1 + rₜ),  ln(1 + R) = Σ ℓₜ']
    ],
    note: 'Na slajdu je prost prinos zapisan kao „Pₜ / Pₜ₋₁ − 100%”. Precizno: rₜ = Pₜ / Pₜ₋₁ − 1, što se u procentima zapisuje kao (Pₜ / Pₜ₋₁ − 1) · 100%.',
    exampleIntro: ['Cena ide 100 → 110 → 99.'],
    guided: [
      'Prvi prinos iznosi r₁ = 110/100 − 1 = 10%, a drugi r₂ = 99/110 − 1 = −10%.',
      'Zbir prostih prinosa je 0%, ali stvarni ukupni prinos je 99/100 − 1 = −1%: (1,10)(0,90) − 1 = −0,01.',
      'Log-prinosi iznose ln 1,1 = 0,0953 i ln 0,9 = −0,1054, a njihov zbir −0,0101 jednak je tačno ln 0,99, bez potrebe za množenjem.',
      'Šta iz ovoga sledi: kod računanja kumulativnog rezultata sabiramo log-prinose ili množimo bruto prinose, nikad ne sabiramo proste prinose.'
    ],
    experiment: ['Pomerite rast i pad i pratite razliku između zbira prostih prinosa i stvarnog ukupnog prinosa (efekat volatilnosti).'],
    practice: [
      'Simetričan rast i pad iste veličine uvek ostavljaju gubitak: (1 + a)(1 − a) = 1 − a². Zato visoka volatilnost smanjuje geometrijski (složeni) prinos čak i kad je aritmetički prosek prinosa pozitivan - približno g ≈ μ − σ²/2.',
      'Kod podataka sa dividendama ili podelama akcija prinos se računa iz prilagođenih cena (adjusted close), inače podela 2:1 izgleda kao pad od 50%.'
    ],
    pitfalls: ['Sabiranje prostih prinosa kroz vreme.', 'Upoređivanje nivoa cena dve akcije umesto prinosa.', 'Log transformacija serije koja sadrži nule ili negativne vrednosti (npr. P/L).', 'Mešanje dnevnih i godišnjih prinosa bez anualizacije (σ_god ≈ σ_dan · √252).'],
    task: 'Za niz cena 50, 55, 44, 48, 50 izračunajte proste i log-prinose, ukupni prinos na dva načina i proverite da se slažu. Koliki je aritmetički prosek prostih prinosa, a koliki stvarni prosečni (geometrijski) prinos po periodu?'
  }, 'prinosi', [
    q('Cena ide 100 → 120 → 96. Koliki je ukupni prinos?', ['0%', '−4%', '+4%', '−20%'], 1, '96/100 − 1 = −4%; zbir prostih prinosa (20% − 20%) bi pogrešno dao 0%.'),
    q('Šta je ključna prednost log-prinosa?', ['Uvek su pozitivni', 'Sabiraju se kroz vreme', 'Jednaki su prostim za sve promene', 'Ne zahtevaju cene'], 1, 'ln(P₂/P₀) = ln(P₂/P₁) + ln(P₁/P₀).')
  ]),
  stepSection('p2-deskriptiva', 'Sredina, medijana, rasipanje, raspodela i normalnost', {
    context: [
      'Pre bilo kog pravila trgovanja moramo da znamo kako izgleda „tipičan” dan i koliko su česti ekstremni dani. Deskriptivna statistika odgovara na tri pitanja: gde je centar raspodele, koliko su vrednosti rasute i kakav je oblik raspodele (asimetrija i repovi).',
      'Mnoge statističke metode pretpostavljaju normalnu raspodelu. Dnevni prinosi akcija i valuta po pravilu imaju deblje repove od normalne: padovi od 4-5 standardnih devijacija dešavaju se znatno češće nego što normalna raspodela predviđa.'
    ],
    theory: [
      'Aritmetička sredina osetljiva je na ekstremne vrednosti i asimetriju raspodele, pa je medijana, odnosno 50. percentil, robusnija mera centra. Standardna devijacija uzorka, koja se računa deljenjem sa n − 1 (Beselova korekcija), opisuje rasipanje oko sredine. Kvantili dele uređene podatke na delove sa jednakim udelom opažanja: kvartili Q₁, Q₂ i Q₃ dele ih na četiri dela, a percentil P₉₀ označava vrednost na kojoj ili ispod koje se nalazi oko 90% opažanja, pri čemu tačna vrednost zavisi od izabranog načina interpolacije.',
      'Asimetrija (skewness) meri da li je jedan rep raspodele duži od drugog, a spljoštenost (kurtosis) meri debljinu repova. Za normalnu raspodelu asimetrija iznosi 0, a spljoštenost 3, odnosno višak spljoštenosti je 0. Histogram prikazuje empirijsku raspodelu, a box plot kvartile, medijanu i moguće outliere izvan ograda Q₁ − 1,5·IQR i Q₃ + 1,5·IQR.',
      'Testovi normalnosti polaze od nulte hipoteze H₀ da podaci potiču iz normalne raspodele. Šapiro-Vilkov test pogodan je za manje uzorke, Jarque-Bera test zasniva se na asimetriji i spljoštenosti i često se koristi za finansijske podatke, a Kolmogorov-Smirnov test poredi empirijsku i teorijsku funkciju raspodele. Ako je p < 0,05, odbacujemo H₀, a ako je p ≥ 0,05, nemamo dovoljno dokaza protiv H₀, što ne znači da je normalnost dokazana.'
    ],
    formulas: [
      ['Aritmetička sredina', 'x̄ = (1/n) Σ xᵢ'],
      ['St. devijacija uzorka', 's = √[ Σ (xᵢ − x̄)² / (n − 1) ]'],
      ['Interkvartilni raspon', 'IQR = Q₃ − Q₁'],
      ['Asimetrija / spljoštenost', 'S = m₃ / m₂^(3/2),  K = m₄ / m₂²', 'mₖ = (1/n) Σ (xᵢ − x̄)ᵏ'],
      ['Jarque-Bera', 'JB = n/6 · (S² + (K − 3)²/4)', 'pod H₀ ~ χ² sa 2 stepena slobode']
    ],
    exampleIntro: ['Pet dnevnih prinosa iznosi 0,4%, −0,2%, 0,1%, 0,3% i −3,0%.'],
    guided: [
      'Sredina: (0,4 − 0,2 + 0,1 + 0,3 − 3,0)/5 = −0,48%.',
      'Kada ih sortiramo (−3,0%, −0,2%, 0,1%, 0,3%, 0,4%), medijana iznosi 0,1%. Jedan loš dan povukao je aritmetičku sredinu daleko ispod tipičnog dana.',
      'Uz linearnu interpolaciju dobijamo Q₁ = −0,2 i Q₃ = 0,3, pa je IQR = 0,5, a donja ograda −0,2 − 0,75 = −0,95. Vrednost −3,0 je, dakle, mogući outlier.',
      'Iz ovoga sledi da sredinu i medijanu treba čitati zajedno, jer velika razlika između njih signalizira asimetriju ili ekstremne vrednosti.'
    ],
    experiment: ['Prebacujte se između normalne raspodele i raspodele sa debelim repovima pri istoj standardnoj devijaciji i pratite višak spljoštenosti, broj opažanja sa |z| > 3 i p-vrednost Jarque-Bera testa. Zatim smanjite veličinu uzorka na 30 i proverite koliko često test ne uspeva da otkrije nenormalnost.'],
    practice: [
      'Rizik zasnovan na σ i normalnoj raspodeli (npr. „pad veći od 3σ se dešava jednom u 740 dana”) kod debelih repova sistematski potcenjuje verovatnoću velikih gubitaka. Zato se uz σ prate i empirijski kvantili (istorijski VaR) i najveći padovi.',
      'Pri velikom uzorku testovi normalnosti odbacuju H₀ i zbog sitnih, praktično nevažnih odstupanja, dok pri malom uzorku ne odbacuju ni velika. P-vrednost zato uvek čitajte zajedno sa veličinom uzorka i grafikonom (histogramom ili Q-Q dijagramom).'
    ],
    pitfalls: ['Tumačenje p ≥ 0,05 kao dokaza normalnosti.', 'Korišćenje sredine kao „tipične” vrednosti kod asimetričnih podataka.', 'Automatsko brisanje outliera pre provere da li su stvarni.', 'Deljenje sa n umesto n − 1 kod malog uzorka.'],
    task: 'Generišite uzorak sa debelim repovima (n = 250) i uzorak normalne raspodele istog σ. Zapišite za oba: x̄, medijanu, s, višak spljoštenosti, JB i p. Objasnite zašto bi pravilo „stop-loss na 3σ” bilo različito rizično u ta dva sveta.'
  }, 'deskriptiva', [
    q('Jarque-Bera test daje p = 0,32. Šta možemo reći?', ['Podaci su normalni', 'Nemamo dovoljno dokaza da odbacimo normalnost', 'Odbacujemo normalnost', 'Podaci imaju debele repove'], 1, 'Test ne dokazuje H₀; samo nema dovoljno dokaza protiv nje.'),
    q('Koja mera centra je robusnija na ekstremne vrednosti?', ['Aritmetička sredina', 'Medijana', 'Standardna devijacija', 'Maksimum'], 1, 'Medijana zavisi od položaja, ne od veličine ekstremnih vrednosti.'),
    q('Pozitivan višak spljoštenosti dnevnih prinosa znači da…', ['ekstremni dani su češći nego kod normalne raspodele', 'prinosi su uvek pozitivni', 'raspodela je savršeno simetrična', 'σ precenjuje rizik velikih gubitaka'], 0, 'Debeli repovi: više mase u ekstremima, pa σ potcenjuje rizik.')
  ]),
  stepSection('p2-pokretni', 'Lokalni trend: pokretni prosek i pokretna medijana', {
    context: ['Šum otežava uočavanje trenda, pa pokretni prozor izglađuje seriju tako što svaku tačku zamenjuje sažetkom poslednjih k opažanja. Pokretni prosek je zbog toga osnova velikog broja tehničkih indikatora, uključujući SMA, EMA, MACD, Bollinger trake i Envelope.'],
    theory: [
      'Pokretni prosek MAₜ je aritmetička sredina poslednjih k vrednosti. Izglađuje kratkoročna kolebanja, ali reaguje na outliere i kasni približno (k − 1)/2 perioda za linearnim trendom. Pokretna medijana MMₜ je medijana prozora - robusnija na ekstremne vrednosti i skokove, ali „stepenasta” i teža za analitičku obradu.',
      'Eksponencijalni pokretni prosek (EMA) daje veću težinu novijim opažanjima: EMAₜ = α xₜ + (1 − α) EMAₜ₋₁, uz α = 2/(k + 1). Manje kasni od SMA istog perioda, ali duže „pamti” stari šok (težine opadaju geometrijski, nikada ne postaju nula).',
      'Izbor dužine prozora k je kompromis. Mali prozor verno prati seriju, ali propušta i šum, dok veliki daje glatku krivu, ali kasni i odseca vrhove ciklusa. Za prvih k − 1 tačaka prosek nije definisan.'
    ],
    formulas: [
      ['Pokretni prosek', 'MAₜ = (1/k) Σᵢ₌₀ᵏ⁻¹ xₜ₋ᵢ'],
      ['Pokretna medijana', 'MMₜ = medijana(xₜ₋ₖ₊₁, …, xₜ)'],
      ['Eksponencijalni prosek', 'EMAₜ = α xₜ + (1 − α) EMAₜ₋₁,  α = 2/(k + 1)']
    ],
    exampleIntro: ['Serija 10, 11, 12, 40, 13, 14 sa prozorom k = 3:'],
    guided: [
      'Pokretni prosek iznosi MA₃ = (10 + 11 + 12)/3 = 11, zatim MA₄ = (11 + 12 + 40)/3 = 21, MA₅ = 21,67 i MA₆ = 22,33.',
      'Pokretna medijana iznosi MM₃ = 11, zatim MM₄ = medijana(11, 12, 40) = 12, MM₅ = 13 i MM₆ = 14.',
      'Jedan skok (40) podigao je prosek tri uzastopna puta za ~10 jedinica, dok medijana nije reagovala.',
      'Pitanje koje sebi postavljamo: da li je 40 greška u podacima ili stvarni događaj? Izbor metode izglađivanja zavisi od odgovora.'
    ],
    experiment: ['Povećajte skok i veličinu prozora i uporedite RMSE i najveći otklon posle skoka za pokretni prosek i medijanu. Zatim uključite EMA i posmatrajte koliko brže reaguje na promenu nagiba.'],
    practice: ['U tehničkoj analizi pokretni prosek se koristi kao filter trenda (cena iznad MA(200) - uzlazni režim), kao dinamička podrška/otpor i u presecima kraćeg i dužeg proseka. U obradi signala (npr. pokret glave iz primera sa predavanja) koristi se i za filtriranje šuma pre detekcije karakterističnih tačaka.'],
    pitfalls: ['Centriran pokretni prosek (koji koristi i buduće tačke) u istorijskoj simulaciji - curenje informacija.', 'Poređenje signala sa različitim prozorima bez uzimanja u obzir kašnjenja.', 'Optimizacija k samo na jednom periodu.'],
    task: 'Nađite najmanji k pri kojem MA ima manji RMSE od originalne serije pri šumu 2. Zatim pri istom k uporedite otklon posle skoka od 30 za MA i medijanu i objasnite razliku formulom.'
  }, 'pokretni', [
    q('Za linearni trend SMA sa prozorom k kasni približno…', ['k perioda', '(k − 1)/2 perioda', '1 period', 'ne kasni'], 1, 'Prosek k tačaka linearnog trenda jednak je vrednosti u sredini prozora.'),
    q('Zašto je pokretna medijana otpornija na pojedinačne skokove?', ['Koristi duži prozor', 'Zavisi od rasporeda, a ne od veličine ekstremne vrednosti', 'Koristi buduće vrednosti', 'Uvek je manja od proseka'], 1, 'Dok je manje od pola prozora zahvaćeno, ekstrem ne menja medijanu.')
  ]),
  stepSection('p2-korelacija', 'Korelacija, korelaciona matrica i autokorelacija', {
    context: ['Diverzifikacija, izbor atributa i provera da li prošlost „pamti” - sve se svodi na merenje zajedničkog kretanja. Korelacija između instrumenata određuje rizik portfolija, a autokorelacija prinosa govori da li postoji obrazac koji bi strategija mogla da iskoristi.'],
    theory: [
      'Pirsonov koeficijent r ∈ [−1, 1] meri jačinu i smer linearne veze. r ≈ +1 je jaka pozitivna, r ≈ 0 slaba ili odsutna linearna, r ≈ −1 jaka negativna linearna veza. Ekstremne vrednosti mogu snažno uticati na r.',
      'Spirmanov koeficijent je Pirsonov koeficijent izračunat na rangovima, pa meri monotonu, ali ne nužno linearnu vezu i otporniji je na ekstremne vrednosti. Kendalov τ je još jedna mera zasnovana na rangovima. Korelaciona matrica prikazuje koeficijente za sve parove promenljivih, pri čemu je dijagonala jednaka 1, a matrica je simetrična.',
      'Autokorelacija ρₖ = Corr(xₜ, xₜ₋ₖ) meri povezanost serije sa sopstvenom prošlošću na kašnjenju k. Autokorelaciona funkcija (ACF) otkriva sezonalnost, koja se ispoljava kao vrhovi na kašnjenjima p, 2p i tako dalje, i pomaže u izboru modela vremenskih serija, pri čemu su približne granice značajnosti ±1,96/√n.',
      'Korelacija ne podrazumeva uzročnost. Dve serije sa trendom (nivoi cena) mogu imati visoku korelaciju bez ikakve veze (lažna korelacija), zato se korelacija u finansijama računa na prinosima.'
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
      'r = 16 / √(10 · 26,8) = 16 / 16,37 ≈ 0,977 - gotovo savršena linearna veza.',
      'Rangovi su identični (A i B se kreću istim redosledom), pa je Spirmanov ρ = 1.'
    ],
    experiment: ['U prvoj simulaciji dodajte ekstremni par i nelinearnu monotonu vezu. U drugoj menjajte φ i sezonski period, pratite kako se menja oblik ACF-a, a zatim pređite na prve razlike.'],
    practice: [
      'Dnevni prinosi likvidnih instrumenata imaju ρ₁ blizu nule - to je u skladu sa slabom efikasnošću tržišta. Kvadrati prinosa ili apsolutni prinosi, međutim, imaju izraženu autokorelaciju: volatilnost se grupiše (posle burnog dana sledi burni dan).',
      'U pretprocesiranju, visoko korelisani atributi nose redundantnu informaciju - mogu se odstraniti ili agregirati. Korelacija atributa sa izlazom je deo izgradnje modela i mora se računati samo na trening podacima (inače curenje).'
    ],
    pitfalls: ['Korelacija nivoa cena umesto prinosa.', 'Zaključivanje o uzročnosti.', 'Pretpostavka da je korelacija stabilna kroz vreme - u krizama raste.', 'Tumačenje ACF-a bez granica značajnosti je greška, jer se pri 24 kašnjenja jedno ili dva „značajna“ kašnjenja mogu očekivati i čisto slučajno.'],
    task: 'Podesite ρ = 0,3 i n = 30, pa n = 300. Objasnite zašto ista stvarna veza izgleda različito pouzdano. U ACF simulaciji pronađite φ za koje ρ₂ ≈ 0,25 i proverite pravilo ρₖ = φᵏ.'
  }, ['korelacija', 'acf'], [
    q('Spirmanov koeficijent meri…', ['samo linearnu vezu', 'monotonu vezu na osnovu rangova', 'uzročnost', 'autokorelaciju'], 1, 'Spirman je Pirson na rangovima - hvata svaku monotonu vezu.'),
    q('ACF ima izražene vrhove na kašnjenjima 12, 24, 36. Na šta to ukazuje?', ['Na šum', 'Na sezonalnost sa periodom 12', 'Na outlier', 'Na negativnu korelaciju'], 1, 'Ponavljanje na višekratnicima istog kašnjenja je znak sezonalnosti.'),
    q('Zašto korelaciju dve akcije računamo na prinosima, a ne na cenama?', ['Prinosi su veći', 'Nivoi sa trendom daju lažno visoku korelaciju', 'Cene nisu dostupne', 'Tako zahteva Pirson'], 1, 'Dva nezavisna rastuća trenda imaju visoku korelaciju nivoa.')
  ])
];

/* ===== Pretprocesiranje ===== */
const pretprocesiranjeSections = [
  stepSection('p3-nedostajuci', 'Tipovi podataka, kodiranje kategorija i nedostajuće vrednosti', {
    context: ['Model je dobar koliko i podaci koji u njega ulaze. Pretprocesiranje nije „čišćenje” radi lepšeg izgleda, već skup odluka koje menjaju rezultat i moraju biti dokumentovane i ponovljive - naročito kod vremenskih serija, gde svaka odluka može nehotice uvesti informaciju iz budućnosti.'],
    theory: [
      'Podaci mogu biti numerički, i to kontinuirani (na primer cena) ili diskretni (na primer broj transakcija), zatim kategorijski, i to nominalni bez redosleda (na primer sektor) ili ordinalni sa redosledom (na primer kreditni rejting), kao i vremenski i tekstualni, pri čemu identifikator nije prediktor. Ordinalne kategorije kodiramo rednim brojevima (label encoding), a nominalne pomoću 0/1 kolona (one-hot encoding), jer bi brojevi 1, 2 i 3 uveli nepostojeći redosled.',
      'Razlikujemo tri mehanizma nedostajanja. Kod MCAR nedostajanje nije povezano sa podacima, kod MAR zavisi od drugih posmatranih promenljivih, a kod MNAR zavisi od same nedostajuće vrednosti ili njenog neopaženog uzroka. Pošto obrazac nedostajanja može nositi informaciju, redove ne brišemo automatski.',
      'Tabelarni podaci: brisanje (kad je nedostajanja malo i približno slučajno), medijana (numerički, otporna na outliere) ili modus (kategorije), grupno popunjavanje, napredne metode (k-NN, iterativna i višestruka imputacija). Vremenske serije: prenos prethodne (forward fill) ili naredne vrednosti (backward fill), linearna ili spline interpolacija, sezonsko popunjavanje, modeli stanja (Kalmanov filter).',
      'Za trgovanje je najvažnije ovo: neradni dan (vikend, praznik) nije nedostajuća vrednost - tog dana nije bilo trgovanja i ne treba ga popunjavati. Nedostajuća je cena u radnoj sesiji.'
    ],
    formulas: [
      ['Forward fill', 'x̂ₜ = poslednja poznata vrednost do trenutka t', 'koristi samo prošlost'],
      ['Linearna interpolacija', 'x̂ₜ = xₐ + (x_b − xₐ)(t − a)/(b − a)', 'zahteva budući x_b']
    ],
    exampleIntro: ['Prihodi: 40, 45, -, 50, 120 (primer sa predavanja).'],
    guided: [
      'Prosek poznatih vrednosti: (40 + 45 + 50 + 120)/4 = 63,75.',
      'Medijana poznatih: (45 + 50)/2 = 47,5.',
      'Ekstremna vrednost 120 pomera prosek iznad svih „običnih“ vrednosti, dok medijana ostaje u njihovom opsegu.',
      'Da je reč o vremenskoj seriji cena, forward fill bi dao 45, a interpolacija 47,5 - ali interpolacija koristi vrednost 50 koja stiže tek sledećeg dana.'
    ],
    experiment: ['Menjajte metod popunjavanja i obrazac nedostajanja i pratite RMSE popune, promenu procenjene volatilnosti i oznaku curenja informacija. Posebnu pažnju posvetite MNAR obrascu, u kome nedostaju upravo dani velikih padova, i uočite kako on veštački smanjuje procenjeni rizik.'],
    practice: ['U backtestu važi jednostavno pravilo: dozvoljene su samo metode koje u trenutku t koriste podatke do t. Interpolacija je prihvatljiva za opisnu analizu istorije, ali ne i za simulaciju odluka. Svaka popuna se beleži u kolonu-zastavicu kako bi se kasnije moglo proveriti koliko rezultat zavisi od popunjenih tačaka.'],
    pitfalls: ['Popunjavanje vikenda kao da su nedostajući dani.', 'Popuna prosekom cele serije (koristi budućnost i ignoriše trend).', 'One-hot kodiranje ordinalne promenljive ili label encoding nominalne.', 'Brisanje redova u vremenskoj seriji - dva udaljena dana postaju „uzastopna”.'],
    task: 'Za MNAR obrazac uporedite stvarnu volatilnost i volatilnost posle forward fill-a. Objasnite zašto bi strategija testirana na popunjenim podacima potcenila rizik i kako biste to dokumentovali.'
  }, 'nedostajuci', [
    q('Nedostaju cene upravo u danima velikih padova (npr. prekid trgovanja). Koji je mehanizam?', ['MCAR', 'MAR', 'MNAR', 'Nije nedostajanje'], 2, 'Nedostajanje zavisi od same (neopažene) vrednosti.'),
    q('Koja metoda popunjavanja je dozvoljena u istorijskoj simulaciji odluka?', ['Linearna interpolacija', 'Backward fill', 'Forward fill', 'Prosek cele serije'], 2, 'Samo forward fill koristi isključivo informacije dostupne do trenutka t.'),
    q('Sektor kompanije (IT, energija, banke) treba kodirati…', ['label encoding 1, 2, 3', 'one-hot kolonama 0/1', 'min-maks normalizacijom', 'nije potrebno'], 1, 'Nominalna promenljiva nema redosled.')
  ]),
  stepSection('p3-outlieri', 'Detekcija i tretman ekstremnih vrednosti', {
    context: ['Ekstremna vrednost može biti greška unosa (cena 1085 umesto 1,085), retka pojava ili stvarna promena režima. U finansijama je ekstremni dan često najvažniji podatak za procenu rizika, pa je pravilo „ukloni outliere” opasno.'],
    theory: [
      'Univarijantne metode posmatraju svaki atribut posebno. Po IQR pravilu outlier je vrednost ispod Q₁ − k·IQR ili iznad Q₃ + k·IQR, uobičajeno sa k = 1,5. Z-skor označava vrednosti čije je |z| veće od praga, na primer 3, ali je osetljiv na nenormalnost i na same outliere, pa se koristi i robusni z-skor zasnovan na medijani i MAD. Multivarijantne metode, kao što su k-NN udaljenosti, klasterovanje i autoenkoderi, otkrivaju tačke koje su neobične samo u kombinaciji atributa.',
      'Proces odlučivanja ima četiri koraka: otkriti (IQR, z-skor, grafici), proveriti (izvor, jedinice, kontekst), odlučiti (ispraviti, zadržati ili transformisati) i dokumentovati pravilo i njegov uticaj na rezultate.',
      'Postoji nekoliko tretmana. Potvrđenu grešku ispravljamo iz izvora, stvarnu i važnu vrednost zadržavamo, a repove možemo ograničiti winsorizacijom po unapred definisanom pravilu. Treća mogućnost su robusni modeli i metrike, kao što su medijana, MAD i Huberov gubitak.'
    ],
    formulas: [
      ['IQR ograde', '[Q₁ − 1,5·IQR,  Q₃ + 1,5·IQR]'],
      ['Z-skor', 'z = (x − x̄) / s'],
      ['Robusni z (MAD)', 'z* = 0,6745 (x − medijana) / MAD,  |z*| > 3,5', 'MAD = medijana |xᵢ − medijana|']
    ],
    exampleIntro: ['Vrednosti 18, 21, 21, 24, 52 (primer sa predavanja).'],
    guided: [
      'Kvartili iznose Q₁ = 21 i Q₃ = 24, pa je IQR = 3, a gornja ograda 24 + 4,5 = 28,5, zbog čega je vrednost 52 označena kao outlier.',
      'x̄ = 27,2, s ≈ 14,0 → z(52) = 1,77. Z-skor ga ne označava jer je ekstrem sam „naduvao” s (maskiranje).',
      'Medijana 21, MAD = 3 → z* = 0,6745 · 31/3 ≈ 6,97 → jasno označen.',
      'Detekcija daje signal za proveru, ne dokaz greške. Sledeći korak je provera izvora.'
    ],
    experiment: ['Povećavajte broj ekstremnih tačaka i pratite koliko ih svaka metoda vidi. Uključite winsorizaciju i uporedite sredinu i s pre i posle.'],
    practice: ['Kod cenovnih serija proverite podele akcija (split), isplate dividendi, promene valute kotacije i praznike sa niskim obimom trgovanja. Za modele prinosa winsorizacija na 1. i 99. percentil predstavlja čest kompromis, ali se za procenu rizika, odnosno za drawdown i VaR, ekstremne vrednosti zadržavaju.'],
    pitfalls: ['Automatsko brisanje svega iznad |z| > 3.', 'Granice za winsorizaciju računate na celom uzorku (curenje).', 'Ignorisanje maskiranja kada ima više outliera.', 'Nedokumentovan tretman - rezultat se ne može ponoviti.'],
    task: 'Sa 6 ekstremnih tačaka zapišite koliko označava svaka metoda. Napišite jedno pravilo tretmana koje biste primenili na dnevne prinose za model, i jedno za procenu rizika, i obrazložite razliku.'
  }, 'outlieri', [
    q('Zašto z-skor može da propusti outlier u malom uzorku?', ['Jer koristi medijanu', 'Jer ekstrem povećava s i sam sebe „maskira”', 'Jer ne radi sa negativnim brojevima', 'Jer zahteva n > 1000'], 1, 'Sredina i s su pod uticajem ekstrema.'),
    q('Šta je winsorizacija?', ['Brisanje outliera', 'Ograničavanje repova na unapred zadate granice', 'Log transformacija', 'Standardizacija'], 1, 'Vrednosti izvan granica zamenjuju se samim granicama.')
  ]),
  stepSection('p3-skaliranje', 'Normalizacija, standardizacija i curenje podataka', {
    context: ['Metode osetljive na skalu (k-NN, SVM, PCA, neuronske mreže, agregacija atributa) traže da atributi budu uporedivi. Skaliranje je jednostavno, ali je i najčešće mesto curenja podataka: ako parametre transformacije računamo na celom skupu, trening „vidi” budućnost.'],
    theory: [
      'Min-maks normalizacija preslikava vrednosti na [0, 1] (ili izabrani opseg). Jednostavna je i čuva relativni raspored, ali je osetljiva na outliere i nove vrednosti mogu izaći iz opsega. Standardizacija (z-skor) oduzima sredinu i deli standardnom devijacijom - rezultat ima sredinu 0 i SD 1 na skupu na kome su parametri izračunati. Robusna alternativa koristi medijanu i IQR ili MAD.',
      'Jedno pravilo važi uvek: parametre (min, max, μ, σ, medijana) računamo samo na trening skupu i istu transformaciju primenjujemo na validacioni i test skup. Zato test vrednosti mogu izaći iz [0, 1] ili imati sredinu različitu od 0 - to je informacija, ne greška.',
      'Standardizacija ne čini raspodelu normalnom, već je samo pomera i skalira. Za agregaciju atributa predavanje preporučuje normalizaciju na interval [0, 1] ili primenu fazi skupa, dok standardizacija ima više smisla kod algoritama mašinskog učenja.'
    ],
    formulas: [
      ['Min-maks', 'x′ = (x − x_min) / (x_max − x_min)'],
      ['Standardizacija', 'z = (x − μ) / σ', 'μ i σ samo iz treninga'],
      ['Robusno skaliranje', 'x′ = (x − medijana) / IQR']
    ],
    note: 'Formulacija „rezultat ima sredinu 0 i SD 1” važi samo na skupu na kome su μ i σ izračunati (trening). Na test skupu sredina i SD skaliranih vrednosti po pravilu odstupaju od 0 i 1.',
    exampleIntro: ['Raspon cena na trening skupu je od 80 do 120, a na testu se pojavljuje cena 130.'],
    guided: [
      'x′ = (130 − 80) / (120 − 80) = 50/40 = 1,25.',
      'Kada bismo min i max računali na celom skupu (80-130), test vrednost bi bila 1 - „lepše”, ali pogrešno, jer u trenutku treninga 130 nije postojalo.',
      'Za z-skor: ako je na treningu μ = 100, σ = 10, cena 130 daje z = 3 - signal da smo daleko od iskustva modela.',
      'Isti princip važi za izbor atributa po korelaciji sa izlazom, popunjavanje medijanom i svaku drugu „naučenu” transformaciju.'
    ],
    experiment: ['Pomerajte granicu treninga i menjajte transformaciju. Uključite grešku „parametri na celoj seriji” i posmatrajte kako test prestaje da izlazi iz opsega.'],
    practice: ['Kod serija cena sa trendom skaliranje nivoa je problematično jer će budućnost gotovo sigurno izaći iz opsega. Zato se skaliraju prinosi, odnosi (cena/MA) ili se koristi pokretni prozor: parametri se računaju na poslednjih N dana pre trenutka t.'],
    pitfalls: ['fit transformacije na celom skupu pre podele.', 'Nasumična (ne vremenska) podela vremenske serije na trening i test.', 'Tumačenje vrednosti > 1 kao greške.', 'Standardizacija u uverenju da čini podatke normalnim.'],
    task: 'Sa granicom treninga na danu 100 zapišite najveću skaliranu vrednost u testu za min-maks i z-skor, sa i bez greške curenja. Objasnite kako bi strategija „kupi kad je skalirana cena < 0,2” različito izgledala u ta dva slučaja.'
  }, 'skaliranje', [
    q('Na kom skupu se računaju μ i σ za standardizaciju?', ['Na celom skupu', 'Samo na treningu', 'Samo na testu', 'Na validaciji'], 1, 'Parametri transformacije su deo modela i uče se samo na treningu.'),
    q('Min-maks skalirana test vrednost iznosi 1,25. Šta to znači?', ['Greška u kodu', 'Vrednost je iznad maksimuma iz treninga', 'Vrednost je negativna', 'Treba ponovo skalirati na celom skupu'], 1, 'Nova vrednost je izvan opsega na kome je transformacija naučena.')
  ]),
  stepSection('p3-pca', 'Korelisani atributi i redukcija dimenzionalnosti (PCA)', {
    context: ['Kada više atributa nosi sličnu informaciju (npr. SMA 20, SMA 50 i EMA 30 iste cene), model troši resurse na redundansu, a ocene težina postaju nestabilne. Redukcija dimenzionalnosti smanjuje broj atributa uz očuvanje što više informacija.'],
    theory: [
      'Postoje dva pristupa. Izbor atributa (feature selection) zadržava podskup originalnih promenljivih i obuhvata metode filtriranja, koje su jeftinije, ali često lošije, metode omotača (wrapper), koje su skuplje, ali često bolje, i ugrađene (embedded) metode. Ekstrakcija atributa (feature extraction) kreira nove komponente iz postojećih, na primer pomoću PCA, LDA, kernel PCA ili autoenkodera.',
      'Analiza glavnih komponenti (PCA) traži ortogonalne pravce (glavne komponente) koji redom objašnjavaju najveći deo varijanse. Prva komponenta PC1 je pravac najvećeg rasipanja. Komponente su linearne kombinacije atributa i nisu međusobno korelisane. Udeo objašnjene varijanse komponente j je λⱼ / Σλ, gde su λ sopstvene vrednosti kovarijacione (ili korelacione) matrice.',
      'PCA je osetljiva na skalu atributa, pa atribut izražen u većim jedinicama dominira prvom komponentom. Zato je atribute potrebno standardizovati pre PCA kada su njihove merne jedinice različite, imajući na umu da je cena redukcije dimenzionalnosti delimično izgubljena informacija i teže tumačenje komponenti.'
    ],
    formulas: [
      ['Kovarijaciona matrica', 'Σ = (1/(n − 1)) XᵀX', 'X centrirano'],
      ['Glavne komponente', 'Σ vⱼ = λⱼ vⱼ,  PCⱼ = X vⱼ'],
      ['Objašnjena varijansa', 'udeoⱼ = λⱼ / Σₖ λₖ', 'za 2 standardizovana atributa: λ = 1 ± |r|']
    ],
    exampleIntro: ['Dva standardizovana atributa sa korelacijom r = 0,8.'],
    guided: [
      'Korelaciona matrica dva atributa sa jedinicama na dijagonali i korelacijom 0,8 van dijagonale ima sopstvene vrednosti 1,8 i 0,2.',
      'Prva glavna komponenta objašnjava 1,8/2 = 90% varijanse, a njen pravac (1, 1)/√2 predstavlja „zajednički nivo“ oba atributa.',
      'PC2 = (1, −1)/√2 objašnjava 10% - „razlika” između atributa.',
      'Ako zadržimo samo PC1, iz dva atributa pravimo jedan uz gubitak 10% varijanse.'
    ],
    experiment: ['Menjajte korelaciju i jedinice drugog atributa. Uključite i isključite standardizaciju i pratite kako se menja ugao PC1 i udeo objašnjene varijanse.'],
    practice: ['U finansijama PCA nad prinosima više akcija daje „tržišni faktor” kao prvu komponentu (sve akcije se kreću zajedno) i sektorske faktore kao sledeće. Za strategije trgovanja PCA se koristi za sažimanje velikog broja indikatora, ali parametri PCA (sredine, σ, sopstveni vektori) računaju se samo na treningu.'],
    pitfalls: ['PCA bez standardizacije nad atributima u različitim jedinicama.', 'Fitovanje PCA na celom skupu pre podele (curenje).', 'Tumačenje komponenti kao da imaju ekonomsko značenje bez provere opterećenja.'],
    task: 'Podesite r = 0,9 i drugi atribut 100 puta veći. Zapišite udeo PC1 bez i sa standardizacijom i objasnite zašto se pravac PC1 menja.'
  }, 'pca', [
    q('Šta je prva glavna komponenta?', ['Atribut sa najvećom sredinom', 'Pravac najveće varijanse podataka', 'Najkorelisaniji atribut sa izlazom', 'Prvi atribut u tabeli'], 1, 'PC1 maksimizuje varijansu projekcije.'),
    q('Zašto se atributi standardizuju pre PCA?', ['Da budu normalni', 'Da atribut u većim jedinicama ne dominira komponentama', 'Da se ukloni korelacija', 'Nije potrebno'], 1, 'PCA nad kovarijansom zavisi od skale.')
  ])
];

/* ===== FOREX i platforme ===== */
const forexSections = [
  stepSection('p5-forex', 'FOREX: valutni par, Bid i Ask, spred, pip, lot i leveridž', {
    context: [
      'Finansijska tržišta su organizovana mesta na kojima se susreću ponuda i tražnja za finansijskim instrumentima. Na berzama poput NYSE, NASDAQ, LSE i Beogradske berze trguje se akcijama, drugim hartijama od vrednosti i robom, na deviznom tržištu (FOREX) valutnim parovima, a postoje i tržišta kriptovaluta.',
      'FOREX je globalno decentralizovano tržište koje radi približno 24 sata, pet dana u nedelji (pauza od zatvaranja SAD u petak do otvaranja Azije u ponedeljak). Pristup je preko platformi brokera, a regulativa se razlikuje od države do države. Vežbe predmeta koriste FOREX zbog dostupnosti besplatnih demo naloga i istorijskih podataka.'
    ],
    theory: [
      'Valutni par izražava cenu bazne valute u kotacionoj: EUR/USD = 1,0850 znači da 1 evro košta 1,0850 dolara. Trgovati se može u oba smera: BUY (kupovina bazne valute) i SELL (prodaja). Broker kotira dve cene: Bid (po kojoj broker kupuje od vas, vi prodajete) i Ask (po kojoj vi kupujete), Ask > Bid. Razlika je spred - prihod brokera i vaš trošak („kuća uvek dobija”).',
      'Osnovna ideja trgovine je kupiti po niskoj Ask ceni, sačekati rast i prodati po višoj Bid ceni. Dobit se realizuje tek zatvaranjem pozicije, a dok je pozicija otvorena, dobit je samo nerealizovana. Ključna pitanja, odnosno kada je Ask dovoljno nizak, kada je Bid dovoljno visok, koliko čekati i kada se povući, upravo su pitanja na koja odgovaraju analiza i pravila trgovanja.',
      'Pip je jedinica promene kursa: četvrta decimala za većinu parova (0,0001), druga za parove sa jenom (0,01). Mnogi brokeri prikazuju i petu decimalu (pipeta). Standardni lot je 100.000 jedinica bazne valute (mini 10.000, mikro 1.000). Promene kursa su male, ali česte, pa se profit ostvaruje velikom nominalnom vrednošću - zato brokeri nude leveridž: uz leveridž 1:X kupovna moć je X puta veća od uloženih sredstava (margine).'
    ],
    formulas: [
      ['Spred', 'spred = Ask − Bid', 'u pipsima: (Ask − Bid) / pip'],
      ['Vrednost pipa (kotaciona valuta USD)', 'vrednost pipa = lot · 100.000 · pip', 'EUR/USD, 1 lot: 10 USD'],
      ['Potrebna margina', 'margina = nominalna vrednost / X'],
      ['P/L BUY pozicije', 'P/L = (Bid_izlaz − Ask_ulaz) / pip · vrednost pipa']
    ],
    exampleIntro: ['Kupujete 1 lot EUR/USD po kotaciji Bid 1,0850 i Ask 1,0852, što znači da je spred 2 pipsa, uz leveridž 1:30.'],
    guided: [
      'Nominalna vrednost pozicije iznosi 100.000 EUR · 1,0852 = 108.520 USD, pa je potrebna margina 108.520 / 30 ≈ 3.617 USD.',
      'Vrednost pipa: 100.000 · 0,0001 = 10 USD. Odmah po otvaranju pozicija je na −2 pipsa = −20 USD (spred).',
      'Ako Bid poraste na 1,0890 (+40 pipsa), P/L = (1,0890 − 1,0852)/0,0001 · 10 = 38 · 10 = 380 USD.',
      'Relativno na marginu to je 380/3.617 ≈ 10,5%, dok je kurs porastao samo 0,35% - leveridž uvećava i dobitke i gubitke.'
    ],
    experiment: ['Menjajte lot, leveridž, spred i smer. Proverite da leveridž menja samo marginu, a ne vrednost pipa, i da je tačka pokrića pomerena za spred.'],
    practice: [
      'Platforme se razlikuju po uslovima: margina, leveridž, rolover (kamata za držanje pozicije preko noći), spred i provizija. Pri niskom nivou margine (equity/margina) platforma automatski zatvara pozicije (margin call / stop out).',
      'Za backtest je ključno da model izvršenja poštuje razliku između Bid i Ask cene, pa se BUY otvara po Ask i zatvara po Bid, a SELL obrnuto. Strategija koja često trguje sa malim ciljem u pipsima može biti profitabilna bez spreda, a gubitna kada se spred uračuna.'
    ],
    pitfalls: ['Računanje dobiti iz srednje cene, bez spreda.', 'Poistovećivanje leveridža sa profitabilnošću.', 'Zaboravljena konverzija vrednosti pipa za parove čija kotaciona valuta nije valuta računa (USD/JPY).', 'Mešanje pipa i pipete (4. i 5. decimala).'],
    task: 'Za USD/JPY = 151,20, spred 1,5 pipsa i 0,5 lota izračunajte vrednost pipa u USD, trošak spreda i P/L ako kurs padne 30 pipsa, a vi ste u SELL poziciji. Proverite rezultat simulacijom.'
  }, 'forex', [
    q('Po kojoj ceni se otvara BUY pozicija?', ['Bid', 'Ask', 'Srednjoj', 'Ceni zatvaranja dana'], 1, 'Kupujete od brokera po Ask ceni.'),
    q('Koliko vredi 1 pip za 1 lot EUR/USD?', ['1 USD', '10 USD', '100 USD', 'Zavisi od leveridža'], 1, '100.000 · 0,0001 = 10 USD; leveridž ne menja vrednost pipa.'),
    q('Leveridž 1:50 u odnosu na 1:10 pri istoj poziciji…', ['povećava vrednost pipa', 'smanjuje potrebnu marginu', 'smanjuje spred', 'povećava profit'], 1, 'Margina = nominalna vrednost / X.')
  ]),
  stepSection('p5-nalozi', 'Platforma za trgovanje i vrste naloga', {
    context: ['Platforme (MetaTrader, SAXO Trader, FOREX Trader i druge) objedinjuju kotacije, grafikone, unos naloga, praćenje otvorenih pozicija i istoriju trgovanja. Na vežbama je korišćen demo nalog: isti tok kao sa pravim novcem, bez finansijskog rizika. Ovde obrađujemo opšte elemente svake platforme, nezavisno od proizvođača i jezika za automatizaciju.'],
    theory: [
      'Platforma za trgovanje sadrži listu instrumenata sa Bid i Ask cenama, navigator sa nalozima, indikatorima i strategijama, grafikone (sveće, barove ili liniju, u vremenskim okvirima od jednog minuta do jednog meseca) i terminal sa otvorenim pozicijama, istorijom zatvorenih pozicija i izveštajima. Izveštaj o istoriji računa osnova je za merenje performansi.',
      'Nalog definiše: instrument, količinu (lot), smer (BUY/SELL), tip izvršenja i zaštitne nivoe. Tržišni nalog (market) izvršava se odmah po tekućoj ceni. Nalozi na čekanju (pending): Buy Limit (kupi ako cena padne do nivoa ispod tekuće), Buy Stop (kupi ako cena poraste do nivoa iznad tekuće - proboj), Sell Limit (prodaj ako poraste do nivoa iznad), Sell Stop (prodaj ako padne do nivoa ispod).',
      'Stop loss (SL) ograničava gubitak, a take profit (TP) određuje tačku izlaska sa dobitkom, i oba se izvršavaju automatski kada cena dostigne zadati nivo. Pri brzom kretanju ili jazu (gap) stop nalog se izvršava po prvoj dostupnoj ceni, koja može biti lošija od zadate, a ta razlika naziva se proklizavanje (slippage).'
    ],
    table: {headers: ['Nalog', 'Položaj nivoa', 'Logika', 'Pokreće ga'], rows: [
      ['Buy Limit', 'ispod tekuće Ask', 'kupi jeftinije, očekuje odbijanje od podrške', 'Ask ≤ nivo'],
      ['Buy Stop', 'iznad tekuće Ask', 'kupi na proboju otpora', 'Ask ≥ nivo'],
      ['Sell Limit', 'iznad tekuće Bid', 'prodaj skuplje, očekuje odbijanje od otpora', 'Bid ≥ nivo'],
      ['Sell Stop', 'ispod tekuće Bid', 'prodaj na proboju podrške', 'Bid ≤ nivo']
    ]},
    exampleIntro: ['EUR/USD Bid 1,0850 / Ask 1,0852. Očekujete proboj otpora na 1,0880.'],
    guided: [
      'Postavljate Buy Stop na 1,0880, SL na 1,0855 (25 pipsa ispod), TP na 1,0930 (50 pipsa iznad) - odnos rizika i dobiti 1 : 2.',
      'Cena raste, a kada Ask dostigne 1,0880, nalog postaje tržišni BUY nalog.',
      'Ako cena nastavi do Bid 1,0930, TP zatvara poziciju: +50 pipsa. Ako se vrati do Bid 1,0855, SL zatvara: −25 pipsa.',
      'Pri vesti sa jazom cena može otvoriti na 1,0840 - SL se izvršava na 1,0840, gubitak je 40, a ne 25 pipsa.'
    ],
    experiment: ['Birajte tip naloga i nivo, pa posmatrajte na kom se baru nalog aktivira i po kojoj bi ceni bio izvršen.'],
    practice: ['Automatizovana strategija u suštini radi isto što i trgovac u terminalu, jer prati cenu, otvara nalog kada je uslov ispunjen i zatvara ga na nivou TP ili SL. Prednost automatizacije je disciplina i doslednost, a mana to što se pravilo izvršava i onda kada se okruženje, na primer spred ili likvidnost, razlikuje od pretpostavljenog.'],
    pitfalls: ['Zamena Limit i Stop naloga (Buy Limit iznad tekuće cene se odmah izvršava kao tržišni).', 'SL postavljen unutar spreda - zatvaranje odmah posle otvaranja.', 'Pretpostavka da se SL uvek izvršava tačno na nivou.'],
    task: 'Za scenario „očekujem odbijanje od podrške na 1,0820” izaberite tip naloga, nivoe SL i TP sa odnosom 1 : 1,5 i opišite šta se dešava ako cena probije podršku jazom.'
  }, 'nalozi', [
    q('Želite da kupite tek ako cena probije otpor iznad tekuće cene. Koji nalog?', ['Buy Limit', 'Buy Stop', 'Sell Limit', 'Sell Stop'], 1, 'Buy Stop se postavlja iznad tekuće cene i aktivira na proboju.'),
    q('Zašto SL ne garantuje tačan gubitak?', ['Zbog leveridža', 'Zbog jaza i proklizavanja pri izvršenju', 'Zbog spreda na ulazu', 'Garantuje uvek'], 1, 'Izvršava se po prvoj dostupnoj ceni posle aktiviranja.')
  ])
];

/* ===== Algoritamsko trgovanje ===== */
const algoritamskoSections = [
  stepSection('p6-automat', 'Od ideje do automatskog pravila', {
    context: [
      'Algoritamsko (automatsko) trgovanje znači da se odluke o otvaranju i zatvaranju pozicija donose po unapred zapisanom pravilu, bez ručne intervencije. Prednosti iz vežbi: smanjuje gubitke zbog emocija, ne zahteva sedenje ispred ekrana, gradi disciplinu i omogućava praćenje više instrumenata istovremeno. Cena: pravilo mora biti potpuno precizno - računar ne „razume” nameru.',
      'Pravila ovde zapisujemo na način razumljiv svakome - rečima, logičkim izrazima, pseudokodom i dijagramom toka - a zatim ih proveravamo u simulaciji. Kada je pravilo jasno i nedvosmisleno zapisano, njegovo prevođenje u bilo koji programski jezik postaje čisto tehnički zadatak.'
    ],
    theory: [
      'Na platformama za trgovanje postoji nekoliko tipova programa, a koncept je isti na svim platformama. Strategija ili „ekspert“ prati tržište, samostalno otvara i zatvara pozicije i može se testirati na istorijskim podacima. Prilagođeni indikator izračunava i crta vrednosti, ali ne trguje, skripta jednokratno izvršava niz naredbi, a biblioteka sadrži skup korisničkih funkcija.',
      'Životni ciklus strategije zasnovan je na događajima: inicijalizacija (postavljanje početnog stanja, npr. „nema otvorene pozicije”), obrada svake nove cene ili novog bara i deinicijalizacija. Strategija je konačni automat: u svakom trenutku je u jednom stanju (nema pozicije / BUY / SELL), a nova cena izaziva prelaz samo ako je uslov ispunjen.',
      'Pravilo ima četiri obavezna dela: uslov ulaza (kada i u kom smeru), uslov izlaza (TP, SL, suprotan signal, vreme), veličinu pozicije (fiksan lot ili procenat kapitala) i ograničenja (najviše jedna otvorena pozicija, vreme trgovanja, maksimalni spred). Ulazni parametri (TP, SL, period proseka…) izdvajaju se kao spoljni parametri da bi se mogli optimizovati.'
    ],
    formulas: [
      ['Pravilo iz vežbi (otvaranje bara)', 'BUY ⇔ Open₀ ≥ Open₁ + d·pip, a SELL ⇔ Open₀ ≤ Open₁ − d·pip', 'indeks 0 = tekući bar, 1 = prethodni'],
      ['Pravilo „doji posle trenda”', 'BUY ⇔ doji(bar 1) ∧ silazni(barovi 2, 3, 4) ∧ Open₀ ≥ Open₁ + d·pip'],
      ['Izlaz', 'zatvori ⇔ P/L ≥ TP ∨ P/L ≤ −SL']
    ],
    flow: true,
    note: 'U materijalima vežbi barovi se numerišu unazad: 0 je tekući (nezavršeni) bar, 1 prethodni završeni, 2 pretprethodni… Pravilo sme da koristi Open₀ (poznato čim bar počne), ali ne i High₀, Low₀ ili Close₀ tekućeg bara - oni su poznati tek kada se bar završi.',
    exampleIntro: ['Prevedimo verbalni opis „treće strategije” sa vežbi u precizan algoritam:'],
    guided: [
      'Stanje: „Pozicija” = 0 (nema) ili 1 (ima). Inicijalizacija postavlja 0.',
      'Na svaku novu cenu: ako je Pozicija = 0, proveri BUY uslov: otvaranje tekućeg bara ≥ otvaranje prethodnog + d pipsa, prethodni bar je doji, a barovi 2, 3 i 4 su opadajući (Close < Open).',
      'Ako BUY nije ispunjen, proveri simetričan SELL uslov (rastući barovi 2-4, pad otvaranja za d pipsa). Ako je ispunjen, otvori nalog i postavi Pozicija = 1.',
      'Ako je Pozicija = 1, proveri samo izlaz: ako je P/L iznad TP ili ispod SL, zatvori i postavi Pozicija = 0. Nijedan novi ulaz dok je pozicija otvorena.'
    ],
    experiment: ['Pomerajte bar po bar i čitajte stanje automata i dnevnik događaja. Uporedite tri pravila ulaza i proverite kako spred menja zbir u pipsima.'],
    practice: ['Pre programiranja bilo koje platforme pravilo se zapisuje kao u dokumentaciji seminarskog rada: verbalni opis, logički model i dijagram toka. Ako dva člana tima iz opisa ne mogu da dobiju iste naloge na istim podacima, opis nije dovoljno precizan.'],
    pitfalls: ['Korišćenje zatvaranja tekućeg bara u uslovu koji se proverava na početku bara.', 'Nedefinisano ponašanje kada su TP i SL dodirnuti u istom baru.', 'Više otvorenih pozicija zbog nedostatka promenljive stanja.', 'Pragovi u pipsima koji ne odgovaraju broju decimala instrumenta.'],
    task: 'Zapišite pseudokod za presek MA(5) i MA(20) sa izlazom na TP/SL i najviše jednom pozicijom. Zatim u simulaciji pronađite prvi bar na kome bi se otvorila pozicija i proverite da li vaš pseudokod daje isti bar.'
  }, 'automat', [
    q('Koji podatak tekućeg (nezavršenog) bara sme da koristi pravilo koje se proverava na početku bara?', ['Close', 'High', 'Open', 'Low'], 2, 'Samo otvaranje je poznato na početku bara.'),
    q('Čemu služi promenljiva stanja „Pozicija”?', ['Za izračunavanje profita', 'Da strategija ne otvori novu poziciju dok postoji otvorena', 'Za crtanje grafikona', 'Za izbor instrumenta'], 1, 'Stanje automata određuje koja se pravila proveravaju.'),
    q('Šta od navedenog NIJE obavezni deo pravila trgovanja?', ['Uslov ulaza', 'Uslov izlaza', 'Programski jezik platforme', 'Veličina pozicije'], 2, 'Pravilo je nezavisno od jezika u kome se implementira.')
  ]),
  stepSection('p6-testiranje', 'Testiranje strategije na istorijskim podacima i model izvršenja', {
    context: ['Testiranje na istorijskim podacima (backtest) pušta strategiju kroz prošlost kao da se trgovalo u realnom vremenu. Rezultat zavisi ne samo od pravila već i od pretpostavki o izvršenju: po kojoj ceni ulazimo, koliki je spred, šta se dešava unutar bara. Ove pretpostavke su deo strategije i moraju biti zapisane.'],
    theory: [
      'Podaci: istorijske cene sa platforme (kod MetaTrader-a „History Center”) ili od dobavljača, sa jasno navedenim instrumentom, periodom, vremenskom zonom i periodom bara (M1, M15, H1, H4, D1). Kvalitet podataka (rupe, pogrešne cene) direktno utiče na rezultat.',
      'Postoje tri modela izvršenja. Model „svaki tik“ je najprecizniji, jer simulira kretanje unutar bara, model „kontrolne tačke“ aproksimira kretanje na osnovu manjeg vremenskog okvira, a model „samo cene otvaranja“ je najbrži, ali je korektan samo ako pravilo odlučuje na otvaranju bara. Kada su u istom baru dodirnuti i TP i SL, a putanja unutar bara nije poznata, konzervativna pretpostavka je da je prvo dodirnut SL.',
      'Rezultat testa: lista naloga (ulaz, izlaz, razlog, P/L), kriva stanja računa i zbirna merila (profit, profitni faktor, drawdown, broj naloga). Vizuelni pregled - ulasci i izlasci na grafikonu - otkriva logičke greške koje brojevi kriju.'
    ],
    formulas: [
      ['BUY ulaz / izlaz', 'ulaz = Open + spred, izlaz = Bid'],
      ['Curenje u testu', 'odluka(t) koristi podatak iz t + 1 ⇒ nevažeći test']
    ],
    exampleIntro: ['Isto pravilo, tri skupa pretpostavki:'],
    guided: [
      'Optimistično: spred 0, TP pre SL u istom baru, ulaz u baru pre nego što je signal poznat (curenje).',
      'Realno: spred 1-2 pipsa, SL pre TP kada je putanja nepoznata, ulaz na otvaranju bara posle signala.',
      'Rezultati se mogu razlikovati i po znaku. Strategija je „dobra” samo ako je dobra pod realnim pretpostavkama.',
      'U dokumentaciji se navode sve tri stavke: izvor podataka, model izvršenja i trošak.'
    ],
    experiment: ['Uključujte i isključujte pretpostavke i pratite kako se menja kriva kapitala i ukupan rezultat istog pravila.'],
    practice: ['Kod pravila sa malim TP/SL (nekoliko pipsa) redosled unutar bara i spred dominiraju rezultatom - takva pravila zahtevaju tik podatke. Pravila sa ciljem od desetina ili stotina pipsa na H4 ili D1 manje su osetljiva.'],
    pitfalls: ['Test bez spreda i provizije.', 'Odluka na osnovu zatvaranja i izvršenje na istom zatvaranju bez obrazloženja.', 'Previše kratak period (malo naloga).', 'Gledanje samo završnog profita bez krive kapitala.'],
    task: 'Za pravilo „otvaranje bara” zapišite rezultat pod optimističnim i pod realnim pretpostavkama. Koja pretpostavka pojedinačno najviše menja rezultat?'
  }, 'izvrsenje', [
    q('TP i SL su dodirnuti u istom baru, putanja nije poznata. Koja pretpostavka je konzervativna?', ['Prvo TP', 'Prvo SL', 'Nijedan', 'Prosek'], 1, 'Pretpostavka gubitka ne precenjuje strategiju.'),
    q('Model „samo cene otvaranja” je korektan kada…', ['pravilo koristi High tekućeg bara', 'pravilo odlučuje na otvaranju bara i nema unutarbarnih izlaza', 'je spred nula', 'uvek'], 1, 'Tada unutarbarna putanja ne utiče na odluke.')
  ])
];

/* ===== Candlestick obrasci ===== */
const sveceSections = [
  stepSection('p7-anatomija', 'Anatomija sveće i jednosvećni obrasci', {
    context: [
      'Japanska sveća sažima jedan period u četiri cene: otvaranje (O), maksimum (H), minimum (L) i zatvaranje (C). Tehnička analiza polazi od pretpostavke da se odnos ponude i tražnje i psihologija učesnika vide u obliku sveća i njihovih nizova. Da bismo obrazac ispitali ili automatizovali, vizuelni opis moramo pretvoriti u merljive uslove nad O, H, L, C.',
      'Na vežbama je prvi korak bio upravo merenje: visina tela, visina senke, i oznaka kada telo pređe zadati prag. Zatim su definisane vrste doji i marubozu sveća.'
    ],
    theory: [
      'Telo sveće iznosi |C − O|, a boja ili popunjenost pokazuje smer, pa je sveća sa C > O rastuća (bela ili zelena), a sveća sa C < O opadajuća (crna ili crvena). Gornja senka iznosi H − max(O, C), donja min(O, C) − L, a ukupan raspon H − L. Odnos tela i raspona pokazuje „ubeđenost“ tržišta, pa dugo telo ukazuje na dominaciju jedne strane, a kratko telo sa dugim senkama na neodlučnost.',
      'Kod doji sveće važi O = C, odnosno u praksi |C − O| ≤ tolerancija. Gravestone doji ima O = C = L i H > L, što znači da je cena tokom perioda bila samo iznad otvaranja i vratila se. Dragonfly doji ima O = C = H i H > L, pa je cena bila samo ispod otvaranja. Long-legged doji ima O = C i duge, približno jednake senke, a four-price doji O = H = L = C. Marubozu nema senke, pa white marubozu (O = L i C = H) predstavlja konstantan rast, a black marubozu (O = H i C = L) konstantan pad.',
      'Hammer i hanging man imaju isti oblik - malo telo pri vrhu i donju senku bar dvostruko dužu od tela - ali se razlikuju po kontekstu: hammer posle pada (potencijalni zaokret naviše), hanging man posle rasta. Isto važi za inverted hammer i shooting star. Oblik bez konteksta trenda nije signal.'
    ],
    formulas: [
      ['Telo', 'B = |C − O|'],
      ['Gornja / donja senka', 'U = H − max(O, C),  D = min(O, C) − L'],
      ['Doji sa tolerancijom', '|C − O| ≤ ε · (H − L)  ili  |C − O| ≤ x pipsa'],
      ['Hammer (oblik)', 'D ≥ 2B  ∧  U ≤ mali deo raspona']
    ],
    note: 'U materijalu sa vežbi long-legged doji je definisan strogom jednakošću H − O = O − L. Na stvarnim podacima stroga jednakost decimalnih cena gotovo se nikada ne dešava, pa u svim definicijama koristimo toleranciju izraženu u pipsima ili procentu raspona, kao i u primeru seminarskog rada (parametar x).',
    exampleIntro: ['Sveća O = 1,0850, H = 1,0890, L = 1,0848, C = 1,0851.'],
    guided: [
      'Telo iznosi 1 pip, a raspon 42 pipsa, pa telo čini 2,4% raspona.',
      'Gornja senka iznosi 1,0890 − 1,0851 = 39 pipsa, a donja 1,0850 − 1,0848 = 2 pipsa.',
      'Sa tolerancijom 5% raspona: doji sa dugom gornjom senkom i gotovo bez donje - gravestone doji.',
      'Tumačenje je da su kupci podigli cenu za 39 pipsa, ali su je prodavci vratili na nivo otvaranja. Posle rasta to predstavlja upozorenje, dok posle pada ima manju težinu.'
    ],
    experiment: ['Koristite dugmad sa obrascima, pa pomerajte O, H, L, C i toleranciju. Pratite kada se klasifikacija menja i koliko je granica osetljiva.'],
    practice: ['Nison naglašava da je sveća informacija o odnosu snaga u jednom periodu, a ne samostalan signal: potvrdu daje sledeća sveća (npr. zatvaranje ispod tela shooting stara) i položaj u odnosu na podršku, otpor i trend.'],
    pitfalls: ['Stroga jednakost decimalnih cena u definiciji doji-ja.', 'Tumačenje hammera bez prethodnog pada.', 'Ista tolerancija u pipsima za različite vremenske okvire i instrumente (M1 i D1 imaju potpuno različite raspone).'],
    task: 'Napravite sveću koja je doji pri toleranciji 5%, ali ne i pri 2%. Zatim zapišite pravilo prepoznavanja shooting stara uslovima nad O, H, L, C i trendom prethodna tri bara.'
  }, 'svece', [
    q('O = C = H i H > L. Koja je to sveća?', ['Gravestone doji', 'Dragonfly doji', 'White marubozu', 'Four-price doji'], 1, 'Cena je bila samo ispod otvaranja i vratila se - duga donja senka.'),
    q('Hammer i hanging man se razlikuju po…', ['obliku', 'boji tela', 'trendu pre sveće', 'obimu'], 2, 'Isti oblik dobija naziv i značenje prema kontekstu.'),
    q('White marubozu znači…', ['O = H, C = L', 'O = L, C = H', 'O = C', 'H = L'], 1, 'Konstantan rast: otvaranje na minimumu, zatvaranje na maksimumu.')
  ]),
  stepSection('p7-skener', 'Obrasci u nizu, trend od N barova i statistička provera', {
    context: ['Jedna sveća retko nosi dovoljno informacija. Na vežbama su obrasci kombinovani: trend od 2-3 bara istog smera, doji na određenoj poziciji, doji pa white marubozu… Pitanje je uvek isto: da li se posle obrasca dešava nešto drugačije nego u proseku?'],
    theory: [
      'Trend od N barova: N uzastopnih rastućih (C > O) ili opadajućih (C < O) barova. Na vežbama je razmatrano da li su 2 ili 3 bara dovoljna, da li 4 od 5, ili da razlika između otvaranja prvog i zatvaranja poslednjeg bara bude veća od praga. Svaka definicija je hipoteza koju treba testirati, a ne činjenica.',
      'Vremenski kontekst: da li se trgovanje petkom, pred praznike ili u satima otvaranja tržišta razlikuje od ostalih? Da li trgovati pri visokoj ili niskoj volatilnosti? Vremenske promenljive (dan u nedelji, sat) mogu se dodati u pravilo - ali svako dodatno grananje povećava rizik od prilagođavanja šumu.',
      'Statistička provera obrasca: uporedimo prosečnu promenu cene h barova posle obrasca sa prosekom posle svih barova (osnova). Razlika je ubedljiva samo ako je veća od nesigurnosti procene (standardna greška = s/√n) i ostaje posle troškova i na drugom periodu.'
    ],
    formulas: [
      ['Uzlazni trend od N barova', '∀k ∈ {1…N}: C₋ₖ > O₋ₖ'],
      ['Ishod obrasca', 'Δₕ = (Cₜ₊ₕ − Cₜ) / pip'],
      ['Standardna greška proseka', 'SE = s / √n,  interval ≈ x̄ ± 2·SE']
    ],
    exampleIntro: ['Obrazac „doji posle tri opadajuća bara” pojavio se 18 puta.'],
    guided: [
      'Prosečna promena tri bara posle obrasca iznosi +4,1 pips, a posle svih barova +0,2 pipsa.',
      's = 22 pipsa → SE = 22/√18 ≈ 5,2 → interval ≈ 4,1 ± 10,4 pipsa, obuhvata i osnovu.',
      'Razlika od 3,9 pipsa manja je od tipičnog spreda + slučajne greške. Šta iz ovoga sledi: nema dovoljno dokaza.',
      'Da bi ista razlika bila značajna, trebalo bi otprilike (2·22/3,9)² ≈ 127 slučajeva.'
    ],
    experiment: ['Menjajte toleranciju doji sveće, broj barova N i horizont ishoda, pri čemu pratite broj slučajeva i širinu intervala poverenja. Zatim promenite seriju (seme) i proverite da li obrazac koji je delovao uspešno zadržava svoju prednost i na novim podacima.'],
    practice: ['Ovo je isti postupak kao u Python vežbi o pravilu posle pada: hipoteza → pravilo sa unapred zadatim pragom → poređenje uslovnog i bezuslovnog ishoda → test na drugom periodu. Tek obrazac koji preživi ovu proveru ulazi u strategiju.'],
    pitfalls: ['Zaključak iz nekoliko upečatljivih primera na grafikonu.', 'Podešavanje tolerancije dok obrazac „ne proradi”.', 'Poređenje bez osnove (bezuslovnog proseka).', 'Ignorisanje spreda kada je efekat nekoliko pipsa.'],
    task: 'Pronađite kombinaciju (x, N, h) gde obrazac izgleda profitabilno, a zatim promenite seme serije tri puta. Zapišite koliko puta je efekat ostao istog znaka i šta to govori o obrascu.'
  }, 'skener', [
    q('Obrazac ima prosečan ishod +4 pipsa, n = 16, s = 20 pipsa. Da li je efekat pouzdan?', ['Da, pozitivan je', 'Ne, ±2·SE ≈ ±10 pipsa obuhvata nulu', 'Da, n > 10', 'Ne može se reći'], 1, 'SE = 20/4 = 5; interval 4 ± 10 obuhvata 0.'),
    q('Šta je „osnova” u proveri obrasca?', ['Najbolji slučaj', 'Prosečan ishod posle svih barova', 'Ishod posle doji-ja', 'Spred'], 1, 'Uslovni ishod poredimo sa bezuslovnim.')
  ])
];

/* ===== Oscilatori i presek proseka ===== */
const oscilatoriSections = [
  stepSection('p8-oscilatori', 'Presek pokretnih proseka, Envelope i stohastički oscilator', {
    context: ['Pored SMA, EMA, RSI, MACD, Bollinger traka i ATR-a (prethodni delovi ove lekcije), na vežbama smo radili i tri indikatora koja se često koriste u automatskim strategijama: presek dva pokretna proseka (trend), Envelope (odstupanje od proseka) i stohastički oscilator (položaj zatvaranja u rasponu). Ovde ih pretvaramo u precizna pravila.'],
    theory: [
      'Presek proseka: kraći MA brže reaguje na promenu cene. BUY signal nastaje kada kraći MA pređe preko dužeg: na prethodnom baru MA_k < MA_d, a na tekućem MA_k > MA_d. SELL simetrično. Uslov mora sadržati oba bara - samo „MA_k > MA_d” bio bi stanje (režim), a ne događaj (presek).',
      'Envelope se sastoji od dva pokretna proseka pomerena za fiksni procenat p naviše i naniže. Proboj gornje trake tumači se kao znak za prodaju (kontra-trend, očekivanje povratka ka proseku), proboj donje kao znak za kupovinu. Za razliku od Bollinger traka, širina ne zavisi od volatilnosti.',
      'Stohastički oscilator ima dve linije. Linija %K pokazuje gde se zatvaranje nalazi unutar raspona poslednjih n barova, pri čemu 0 znači minimum, a 100 maksimum, dok je %D pokretni prosek linije %K. Presek linija ukazuje na moguću promenu smera, prelazak iznad 80 na ulazak u zonu prekupljenosti, a dugotrajni boravak iznad 80 na snažan uzlazni trend. Analogno tome, prelazak ispod 20 označava zonu preprodatosti, a boravak ispod 20 snažan silazni trend.'
    ],
    formulas: [
      ['Presek naviše', 'MA_k(1) < MA_d(1)  ∧  MA_k(0) > MA_d(0)'],
      ['Envelope', 'gornja = MA · (1 + p),  donja = MA · (1 − p)'],
      ['Stohastik %K', '%K = 100 · (C − LL_n) / (HH_n − LL_n)', 'LL, HH: najniži minimum i najviši maksimum n barova'],
      ['Stohastik %D', '%D = SMA_m(%K)', 'usporeni: %K se prethodno izgladi sa 3']
    ],
    note: 'Na slajdu vežbi stoji „ostanak ispod 20 - veliki uzlazni trend”. Ispravno je: dugotrajan ostanak ispod 20 ukazuje na snažan SILAZNI trend (zatvaranja su stalno pri dnu raspona).',
    exampleIntro: ['„Peta strategija“ sa vežbi kombinuje više indikatora, a njena logika može se rekonstruisati na sledeći način:'],
    guided: [
      'BUY nastaje kada je na prethodnom baru MA(20) bio iznad donje Envelope(10) trake, a na tekućem je ispod nje, što znači da je prosek „propao“ kroz donju traku, uz dodatni uslov da je prethodni bar bio izrazito silazni (Open = High).',
      'SELL: stohastik iznad 80 (prekupljenost).',
      'Izlaz: TP ili SL.',
      'Pre nego što testiramo, primetimo: BUY je kontra-trend (kupujemo pad), SELL je zasnovan na prekupljenosti koja u trendu može dugo trajati - pravila nisu simetrična i moraju se testirati odvojeno.'
    ],
    experiment: ['Prebacujte indikatore i menjajte periode. Posebno uočite koliko preseka MA nastaje u bočnom delu serije i koliko dugo stohastik ostaje u zonama tokom trenda.'],
    practice: ['Oscilatori (stohastik, RSI) rade bolje u bočnom tržištu, a indikatori trenda (presek MA) u trendu. Česta praksa je filter režima: oscilatorski signal se prihvata samo u smeru dužeg trenda (npr. BUY na preprodatosti samo kada je cena iznad MA(200)).'],
    pitfalls: ['Presek definisan samo uslovom na tekućem baru (stanje umesto događaja).', 'Prodaja čim stohastik pređe 80 u snažnom trendu.', 'Envelope sa istim p za mirne i burne periode.', 'Kombinovanje mnogo indikatora bez testa svakog dela.'],
    task: 'Zapišite potpuno pravilo „stohastik presek ispod 20 u smeru MA(50)” sa ulazom na otvaranju sledećeg bara i izlazom na TP/SL. Prebrojte u simulaciji koliko signala daje svaki deo pravila odvojeno.'
  }, 'oscilatori', [
    q('Zašto BUY presek zahteva uslov i na prethodnom baru?', ['Da bude sporiji', 'Da se detektuje događaj preseka, a ne samo stanje', 'Zbog spreda', 'Nije potrebno'], 1, 'Bez prethodnog bara signal bi se ponavljao na svakom baru trenda.'),
    q('%K = 90 znači…', ['cena je 90% iznad proseka', 'zatvaranje je blizu vrha raspona poslednjih n barova', 'RSI je 90', 'prodaj'], 1, '%K meri položaj zatvaranja u rasponu.'),
    q('Po čemu se Envelope razlikuje od Bollinger traka?', ['Koristi EMA', 'Širina je fiksni procenat, ne zavisi od volatilnosti', 'Nema srednje linije', 'Koristi obim'], 1, 'Bolindžer koristi standardnu devijaciju, Envelope fiksni procenat.')
  ])
];

/* ===== Analiza sentimenta ===== */
const sentimentStep = stepSection('p10-sentiment', 'Merenje sentimenta i kontrarijansko tumačenje', {
  context: ['Sentiment je preovlađujuće raspoloženje učesnika na tržištu, koje se kreće između optimizma i straha. Cena ne zavisi samo od vrednosti kompanije, već i od toga koliko je učesnika već kupilo ili prodalo. Kada su gotovo svi optimisti, potencijalnih novih kupaca je malo, a kada su svi u panici, prodavci su se već iscrpli.'],
  theory: [
    'Izvori sentimenta: ankete investitora (udeo optimista i pesimista), tržišni pokazatelji (odnos put i call opcija, indeksi implicitne volatilnosti, obim i širina tržišta), pozicioniranje (izveštaji o pozicijama velikih i malih učesnika na terminskim tržištima) i tekst (vesti, društvene mreže - analiza teksta i obrada prirodnog jezika).',
      'Kontrarijanski princip: ekstremni sentiment se tumači suprotno - euforija kao rizik pada, strah kao prilika. U srednjoj zoni sentiment ne nosi korisnu informaciju. Ekstremi mogu trajati dugo, pa se sentiment koristi kao filter ili uslov okruženja, a ne kao precizan okidač.',
      'Da bismo pokazatelje u različitim jedinicama sabrali, standardizujemo ih u odnosu na sopstvenu istoriju (z-skor) i usklađujemo znak (veći put/call znači više straha). To je ista logika agregacije kao u uvodnoj lekciji: normalizacija, smer kriterijuma i operator.'
  ],
  formulas: [
    ['Bull-bear razlika', 'S = %optimista − %pesimista'],
    ['Standardizovani sentiment', 'z = (S − μ_ist) / σ_ist', 'μ i σ iz prethodnog perioda'],
    ['Složeni indeks', 'Z = (1/m) Σ sⱼ zⱼ', 'sⱼ = ±1 usklađuje smer']
  ],
  exampleIntro: ['Anketa pokazuje 55% optimista i 20% pesimista, odnos put i call opcija iznosi 0,6, a indeks volatilnosti 12.'],
  guided: [
    'Razlika između optimista i pesimista iznosi 35 procentnih poena, pa uz istorijski prosek od 6 i σ od 15 dobijamo z = 1,93, što ukazuje na izražen optimizam.',
    'Nizak put/call (malo zaštite od pada) i niska volatilnost (samozadovoljstvo) daju istog smera z-skorove.',
    'Složeni z > 1: kontrarijanski oprez - npr. smanjiti veličinu pozicija ili pooštriti SL, a ne automatski prodati.',
    'Proveriti istorijski: koliki je bio prosečan prinos narednih 1-3 meseca posle sličnih očitavanja, i koliko slučajeva postoji.'
  ],
  experiment: ['Pomerajte pokazatelje do ekstrema i nazad. Pratite kako se složeni z menja i kada prelazi pragove ±1.'],
  practice: ['Analiza sentimenta povezuje se sa bihevioralnim finansijama (FOMO, potvrđivanje, averzija prema gubitku) iz narednih celina ove lekcije: masovno ponašanje je zbir individualnih pristrasnosti. Za strategije se sentiment najčešće koristi kao filter režima, a pravilo se testira istim postupkom kao tehnički signali.'],
  pitfalls: ['Kontrarijanska trgovina u srednjoj zoni sentimenta.', 'Standardizacija na celom uzorku (curenje).', 'Mešanje sentimenta i fundamenta: visok optimizam može biti opravdan rastom zarada.', 'Previđanje da ekstrem može trajati mesecima.'],
  task: 'Definišite pravilo filtera: „BUY signali tehničke strategije se prihvataju samo kada je složeni sentiment z < 1”. Opišite kako biste proverili da li filter poboljšava rezultat bez curenja informacija.'
}, 'sentiment', [
  q('Kada je kontrarijansko tumačenje sentimenta najkorisnije?', ['U srednjoj zoni', 'Na ekstremima', 'Uvek', 'Nikada'], 1, 'Informacija je u ekstremima; u sredini nema prednosti.'),
  q('Zašto se put/call odnos uzima sa obrnutim znakom u indeksu optimizma?', ['Jer je uvek negativan', 'Jer veći odnos znači više straha', 'Jer je u procentima', 'Greška'], 1, 'Više put opcija = više zaštite od pada = pesimizam.')
]);

/* ===== Merenje performansi ===== */
const performanseSections = [
  stepSection('p11-merila', 'Profit, profitni faktor, uspešnost i drawdown', {
    context: ['Dve strategije mogu završiti sa istim profitom a da do njega stignu potpuno različitim putem: jedna mirno, druga kroz pad od 40%. Merenje performansi odgovara na pitanje „koliko je strategija zaradila po jedinici preuzetog rizika i koliko je rezultat pouzdan”.'],
    theory: [
      'Neto profit jednak je razlici ukupnih prihoda i ukupnih rashoda, odnosno bruto dobiti i bruto gubitka. Profitni faktor je odnos bruto dobiti i bruto gubitka, pa PF > 1 znači da je strategija bila profitabilna u posmatranom periodu, a PF = 1,5 da je svaki izgubljeni dolar pratilo 1,5 zarađenih. Uspešnost (win rate) je udeo dobitnih naloga, ali sama po sebi ne govori ništa bez odnosa prosečnog dobitka i prosečnog gubitka.',
      'Drawdown je pad stanja računa od prethodnog vrha do kasnijeg dna. Maksimalni drawdown je najveći takav pad u periodu, apsolutno (USD) ili procentualno (u odnosu na vrh). Relativni drawdown % je ključan za psihološku i finansijsku izdržljivost strategije: pad od 50% zahteva rast od 100% za oporavak.',
      'Dodatna merila su očekivanje po nalogu E = p·W − (1 − p)·L, faktor oporavka kao odnos neto profita i maksimalnog drawdown-a, najduži niz gubitaka, broj naloga kao mera pouzdanosti i Šarpov racio, odnosno anualizovani odnos prosečnog prinosa i standardne devijacije prinosa. Broj transakcija mora pratiti svako merilo, jer je PF = 4 ostvaren na pet naloga samo anegdota.'
    ],
    formulas: [
      ['Profitni faktor', 'PF = Σ dobitaka / |Σ gubitaka|'],
      ['Očekivanje po nalogu', 'E = p · W̄ − (1 − p) · L̄', 'profitabilno ako p > L̄ / (W̄ + L̄)'],
      ['Drawdown u trenutku t', 'DDₜ = (maxₛ≤ₜ Kₛ − Kₜ) / maxₛ≤ₜ Kₛ'],
      ['Maks. drawdown', 'MDD = maxₜ DDₜ']
    ],
    note: 'Na slajdu vežbi drawdown je opisan kao „razlika između najvećeg i najmanjeg stanja na računu”. Precizna definicija uzima u obzir redosled: to je najveći pad od nekog vrha do kasnijeg dna. Ako je najmanje stanje nastupilo pre najvećeg, njihova razlika je rast, a ne pad.',
    exampleIntro: ['Stanja računa: 100, 120, 90, 130, 110, 140 (hiljada USD).'],
    guided: [
      'Prethodni vrhovi: 100, 120, 120, 130, 130, 140.',
      'Padovi od vrha redom iznose 0, 0, 30 (25%), 0, 20 (15,4%) i 0.',
      'Maks. drawdown = 30.000 USD, odnosno 25%. Naivno „max − min” = 140 − 90 = 50 - pogrešno, jer je 140 nastupilo posle 90.',
      'Neto profit 40, faktor oporavka 40/30 = 1,33.'
    ],
    experiment: ['Menjajte uspešnost i odnos prosečnog dobitka i gubitka, a zatim promenite seme, odnosno redosled naloga, i uporedite drawdown pri istom profitu.'],
    practice: ['U izveštaju strategije uvek prikazujemo: broj naloga, neto profit, PF, maks. drawdown (USD i %), krivu kapitala i podvodni grafikon. Pri izboru parametara (lekcija o optimizaciji) često se traži kompromis: najveći profit uz drawdown ispod unapred zadate granice.'],
    pitfalls: ['Win rate kao jedino merilo.', 'Drawdown kao max − min bez redosleda.', 'PF na malom broju naloga.', 'Poređenje strategija sa različitim periodima ili veličinom pozicije.'],
    task: 'Podesite uspešnost na 35% i pronađite najmanji odnos prosečnog dobitka i prosečnog gubitka (W̄/L̄) pri kome je očekivanje pozitivno, a zatim rezultat proverite formulom. Potom za isti skup parametara zapišite najmanji i najveći drawdown kroz pet različitih semena i uočite koliko redosled naloga utiče na rizik.'
  }, 'performanse', [
    q('Bruto dobit 30.000, bruto gubitak 20.000. Koliki je PF?', ['0,67', '1,5', '10.000', '50'], 1, '30.000 / 20.000 = 1,5.'),
    q('Stanja: 100 → 80 → 150 → 120. Koliki je maks. drawdown %?', ['20%', '46,7%', '20% (150 → 120 i 100 → 80 su jednaki)', '50%'], 2, '100 → 80 je 20%, 150 → 120 je 20%; razlika max − min (70) nije drawdown.'),
    q('Uspešnost 40%, prosečan dobitak 300, prosečan gubitak 150. Očekivanje po nalogu?', ['−30', '+30', '+120', '0'], 1, '0,4·300 − 0,6·150 = 120 − 90 = 30.')
  ])
];

/* ===== Strategije ===== */
const strategijaSections = [
  stepSection('p12-trenddoji', 'Kompletna strategija „Trend i doji”', {
    context: ['Primer seminarskog rada sa predmeta spaja elemente iz cele druge polovine kursa: pokretni prosek identifikuje trend, doji ukazuje na njegov mogući kraj, a pozicija se otvara suprotno trendu i zatvara na TP/SL. Prolazimo kroz celu strategiju - opis, model, optimizaciju i test - kao šablon za sopstveni rad.'],
    theory: [
      'Strategija koristi prost pokretni prosek perioda n nad cenama otvaranja za određivanje trenda, pa ako je SMA tekućeg bara manji od SMA pre pet barova, trend je silazni, a ako je veći, uzlazni. Kada se pojavi doji sa tolerancijom x, smatra se da je trend prekinut i otvara se pozicija suprotna trendu, odnosno BUY posle silaznog i SELL posle uzlaznog trenda. Istovremeno je otvorena najviše jedna pozicija, sa fiksnim lotom i fiksnim nivoima TP i SL, a izlaz je isključivo na tim nivoima.',
      'Parametri strategije su n (period proseka), x (tolerancija doji sveće), TP i SL. U primeru rada optimizovani su na intervalima x = 0 : 1 : 10, n = 10 : 1 : 20, TP = 400 : 50 : 1000 i SL = −400 : −50 : −1000 (u poenima platforme), na paru EUR/USD, vremenskom okviru M15 i periodu od 18 meseci. To ukupno daje 13 · 13 · 11 · 11 = 20.449 kombinacija, koje su pretražene genetskim algoritmom, a 253 su bile profitabilne.',
      'Šta pokazuje primer rada: najbolje kombinacije imale su TP = 500 i x = 0 („pravi” doji), uz PF između 3 i 4,2 - ali na samo 24 transakcije. Takav rezultat se mora tumačiti oprezno: mali broj naloga i hiljade isprobanih kombinacija znače da je deo „uspeha” verovatno slučajan. Test na kasnijem periodu i drugim valutnim parovima je obavezan.'
    ],
    formulas: [
      ['Uslov za BUY', 'SMA_n(0) < SMA_n(5)  ∧  |O₁ − C₁| ≤ x'],
      ['Uslov za SELL', 'SMA_n(0) > SMA_n(5)  ∧  |O₁ − C₁| ≤ x'],
      ['Izlaz', 'P/L ≥ TP  ∨  P/L ≤ −SL']
    ],
    exampleIntro: ['Prolazak kroz jedan nalog:'],
    guided: [
      'SMA(11) nad otvaranjima: tekući 1,08420, pre 5 barova 1,08510 → silazni trend.',
      'Prethodni bar: O = 1,08395, C = 1,08399 → |O − C| = 0,4 pipsa ≤ x = 0,5 → doji.',
      'Otvaramo BUY na otvaranju tekućeg bara po Ask = Open + spred.',
      'TP je postavljen 50 pipsa iznad ulaza, a SL 45 pipsa ispod, i pozicija ostaje otvorena dok se jedan od nivoa ne dodirne, pri čemu se novi signali u međuvremenu zanemaruju.'
    ],
    experiment: ['Menjajte parametre i granicu optimizacionog perioda. Pratite razliku između rezultata na optimizaciji i testu i broj naloga u svakom periodu.'],
    practice: [
      'Moguća unapređenja (kao u poglavlju „Unapređenja” primera rada): filter volatilnosti (ATR), potvrda sledećom svećom, izlaz na suprotan signal, veličina pozicije prema riziku (procenat kapitala po SL-u), test na više parova i vremenskih okvira.',
      'Upravljanje rizikom (lekcija posle ove) određuje koliki deo kapitala sme da se izgubi po nalogu - strategija bez tog pravila može biti profitabilna u proseku, a ipak bankrotirati u nizu gubitaka.'
    ],
    pitfalls: ['Proglašavanje strategije uspešnom na osnovu optimizacionog perioda.', 'Mali broj naloga (npr. 24) kao osnova za zaključak.', 'Kontra-trend ulaz bez potvrde u snažnom trendu.', 'Fiksni TP/SL u pipsima kroz periode vrlo različite volatilnosti.'],
    task: 'Pronađite parametre koji na optimizaciji daju PF > 1,3 i bar 30 naloga. Zabeležite rezultat na testu. Zatim pomerite svaki parametar za jedan korak i zapišite da li se rezultat na optimizaciji drastično menja (nestabilnost) - to je priprema za sledeću celinu o optimizaciji.'
  }, 'trenddoji', [
    q('Kada strategija „Trend i doji” otvara BUY?', ['Kad je trend uzlazni i pojavi se doji', 'Kad je trend silazni i pojavi se doji', 'Na svakom doji-ju', 'Kad SMA raste'], 1, 'Doji posle silaznog trenda tumači se kao kraj pada - pozicija suprotna trendu.'),
    q('Najbolja kombinacija u primeru rada imala je PF 4,2 na 24 naloga. Šta je ispravan zaključak?', ['Strategija je dokazano profitabilna', 'Rezultat je obećavajući, ali nepouzdan - potreban je test na novom periodu i drugim parovima', 'Treba povećati lot', 'PF je pogrešno izračunat'], 1, 'Mali broj naloga i mnogo isprobanih kombinacija.')
  ])
];

/* V10 / V12 · dopuna lekcije Optimizacija */
const optimizacija2dStep = stepSection('v10-optimizacija2d', 'Optimizacija dva parametra i 2D mape rezultata', {
  context: ['Na vežbama i u primeru seminarskog rada rezultati optimizacije prikazani su dvodimenzionalnim mapama: za svaki par parametara boja polja pokazuje rezultat. Postupak je isti na svakoj platformi, pa ga ovde prolazimo bez koda.'],
  theory: [
    'Optimizacija je sistematsko pretraživanje prostora parametara, u kome se za svaki parametar zadaju interval i korak. U materijalu sa vežbi to su, na primer, SL = −800 : 100 : −500, TP = 500 : 100 : 800 i kraći MA = 5 : 1 : 8, na periodu od 1.1.2019. do 31.12.2020. i vremenskom okviru H4. Potpuna pretraga isprobava sve kombinacije, a kada ih je previše, koristi se genetski algoritam koji pretražuje samo obećavajuće oblasti.',
    'Kriterijum optimizacije mora biti izabran unapred: profit, profitni faktor, drawdown % ili kombinacija. Rezultati se izveštavaju kao tabele 5 najboljih kombinacija po svakom kriterijumu, uz broj transakcija, i kao 2D mape parova parametara.',
    'Robusnost: dobra kombinacija je ona čiji su i susedi dobri (plato), a ne izolovan vrh okružen lošim rezultatima. Izolovan vrh je najčešće posledica šuma. Što više kombinacija isprobamo, to je veća verovatnoća da će najbolja izgledati dobro i slučajno (data snooping, višestruko testiranje).'
  ],
  formulas: [
    ['Broj kombinacija', 'K = Π (brojVrednostiⱼ)', 'npr. 9 · 9 = 81'],
    ['Stabilnost izbora', 'ocena = prosek rezultata u 3 × 3 okolini']
  ],
  exampleIntro: ['Postupak bez curenja, korak po korak:'],
  guided: [
    'Podatke podelite na optimizacioni period, na primer barove od 1 do 1000, i test period koji sledi posle njega, od 1001 do 1500. Rezultati na test periodu ne gledaju se sve dok izbor parametara nije završen.',
    'Izaberite kriterijum i mrežu (TP i SL od 20 do 100 pipsa, korak 10).',
    'Na mapi izaberite polje na platou, zapišite izbor i obrazloženje.',
    'Tek tada pokrenite test sa zamrznutim parametrima i uporedite rezultate. Ako je pad velik - izbor je bio prilagođen šumu.'
  ],
  experiment: ['Menjajte kriterijum i fiksne parametre n i x. Zatim kliknite na izolovan vrh, pa na polje na platou, i za oba izbora zapišite rezultat testa.'],
  practice: ['Walk-forward provera ponavlja postupak u pokretnim prozorima, pa se strategija najpre optimizuje na periodu A i testira na periodu B, zatim optimizuje na periodu A+B ili na pomerenom prozoru i testira na periodu C, i tako dalje. Strategija je uverljiva ako je rezultat na nizu testova stabilan.'],
  pitfalls: ['Gledanje test perioda pre izbora.', 'Biranje maksimuma bez pogleda na susede.', 'Optimizacija na malom broju naloga.', 'Izveštavanje samo najbolje kombinacije, bez broja isprobanih.'],
  task: 'Za kriterijum „profit“ zapišite najbolje polje i njegov rezultat na testu, a zatim izaberite polje sa najboljim prosekom 3 × 3 suseda i uporedite rezultate. Koji je izbor bolje prošao na testu i zašto to nije slučajno?'
}, 'optimizacija2d', [
  q('Zašto biramo polje na „platou”, a ne izolovan maksimum?', ['Zbog brzine', 'Jer je stabilan rezultat manje verovatno posledica šuma', 'Jer ima više naloga', 'Nema razlike'], 1, 'Okolina dobrih rezultata ukazuje na stvarnu, a ne slučajnu zavisnost.'),
  q('Kada je dozvoljeno pogledati rezultat na test periodu?', ['Pre izbora', 'Tokom izbora', 'Tek posle zamrzavanja izabranih parametara', 'Nikada'], 2, 'Inače test postaje deo optimizacije.')
]);

/* ===== Dokumentacija ===== */
const dokumentacijaSections = [
  stepSection('p13-dokumentacija', 'Struktura dokumentacije i seminarskog rada', {
    context: ['Strategija koja nije dokumentovana ne može se proveriti, ponoviti ni unaprediti. Dokumentacija na predmetu ima propisanu strukturu (početni kapital 100.000 USD) i istovremeno je obrazac za ozbiljan istraživački izveštaj: šta je ideja, kako tačno radi, kako su izabrani parametri i kako se ponaša na podacima koje nije „videla”.'],
    theory: [
      '1. Teorijske osnove - svi korišćeni koncepti (indikatori, obrasci, statističke veličine, fazi logika) sa formulama i referencama. 2. Model - 2.1 verbalni opis (kada otvara, kada zatvara), 2.2 matematički/logički model ili pseudokod (opciono, obavezno kod složenijih modela), 2.3 algoritam/dijagram toka.',
      '3. Optimizacija - 3.1 parametri (koji, interval, korak), 3.2 podaci (instrumenti, interval, perioda bara), 3.3 rezultati: 2D grafici zavisnosti dva parametra, tabele 5 najboljih kombinacija po profitu, profitnom faktoru i drawdown-u %, komentar uz broj transakcija, izabrana kombinacija i obrazloženje.',
      '4. Testiranje, koje obuhvata podatke (period posle optimizacionog, najmanje 500 perioda, više instrumenata, za valute najmanje dva od parova EUR/USD, USD/JPY, GBP/USD i AUD/USD) i rezultate (grafik ulazaka i izlazaka, kriva stanja računa, izveštaj platforme i komentar). 5. Kod strategije. 6. Literatura.'
    ],
    table: {headers: ['Deo', 'Ključno pitanje recenzenta'], rows: [
      ['Teorijske osnove', 'Da li je svaki pojam definisan i potkrepljen izvorom?'],
      ['Model', 'Može li neko drugi iz opisa dobiti iste naloge?'],
      ['Optimizacija', 'Koliko je kombinacija isprobano i da li je izbor stabilan?'],
      ['Testiranje', 'Da li je test period posle optimizacije i dovoljno dug?'],
      ['Literatura', 'Da li su svi navodi citirani?']
    ]},
    exampleIntro: ['Kako izgleda dobro obrazloženje izbora parametara:'],
    guided: [
      'Loše: „Izabrali smo TP = 500, SL = −450, x = 0, n = 11 jer daje najveći profit.”',
      'Bolje je napisati: „Mape TP/x i TP/n pokazuju da je strategija stabilno profitabilna za TP = 500 i x = 0, nezavisno od n u opsegu od 10 do 12, pa biramo n = 11 iz sredine platoa. Kombinacija ima 24 transakcije, što je malo, pa rezultat proveravamo na dva dodatna valutna para.“',
      'Test se sprovodi na periodu odmah posle optimizacije, na najmanje 500 barova, uz isti spred i isti lot, i u izveštaju se prikazuju i neuspesi.',
      'Komentar: navesti ograničenja (mali broj naloga, jedan režim tržišta) i konkretna unapređenja.'
    ],
    experiment: ['Označite delove dokumentacije koje ste završili (čuva se u pregledaču) i generišite šablon sa sopstvenim podacima.'],
    practice: ['Dokumentacija je i alat za samoproveru: pisanje verbalnog opisa često otkriva nepreciznost pravila, a tabela parametara otkriva da je optimizovano previše parametara za broj raspoloživih naloga.'],
    pitfalls: ['Rezultati optimizacije predstavljeni kao rezultati testa.', 'Nedostaje broj transakcija uz merila.', 'Test na periodu koji se preklapa sa optimizacijom.', 'Dijagram toka koji ne odgovara kodu.', 'Literatura bez citata u tekstu.'],
    task: 'Napišite delove 2.1 i 3.1 za svoju strategiju (ili za presek MA iz lekcije o indikatorima) i proverite ih kontrolnom listom. Razmenite opis sa kolegom: da li bi iz njega dobio iste naloge?'
  }, 'dokumentacija', [
    q('Koliko najmanje perioda treba da obuhvati test prema uputstvu?', ['50', '100', '500', '10.000'], 2, 'Uputstvo traži minimum 500 perioda posle optimizacionog perioda.'),
    q('Po kojim kriterijumima se prikazuje 5 najboljih kombinacija?', ['Samo profit', 'Profit, profitni faktor i drawdown %', 'Broj naloga', 'Spred'], 1, 'Tri tabele - po profitu, PF i drawdown-u %.')
  ])
];
