/* Lekcije organizovane po koracima: ideja, pojmovi i formule, primer, isprobaj, praksa i zadatak.
   Programski kod platformi za trgovanje nije deo sadržaja; zadržane su samo ideje i postupci. */

const stepSection = (sourceKey, title, steps, widget, questions = [], refs = []) => ({sourceKey, title, steps, widget, questions, refs, text: []});

/* ===== Uvodni čas ===== */
const uvodSections = [
  stepSection('p1-sistem', 'Organizacioni sistem, odluka i vremenski uređeni podaci', {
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
  }, null, [
    q('Šta je curenje informacija (look-ahead bias)?', ['Gubitak podataka pri prenosu', 'Upotreba podatka koji u trenutku odluke još nije bio dostupan', 'Prevelik broj atributa', 'Greška zaokruživanja'], 1, 'Odluka sme da koristi samo informacije poznate u trenutku kada je donesena.'),
    q('Rast cene privlači nove kupce koji dalje podižu cenu. Kakva je to sprega?', ['Negativna, stabilizujuća', 'Pozitivna, pojačavajuća', 'Nije povratna sprega', 'Spoljni ulaz'], 1, 'Izlaz (rast) pojačava sopstveni uzrok - to je pozitivna povratna sprega.')
  ]),
  stepSection('p1-agregacija', 'Višekriterijumsko odlučivanje i agregacija atributa', {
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
  }, 'agregacija', [
    q('Koji operator modeluje „neophodan uslov”, odnosno pravilo po kome je alternativa dobra koliko i njen najslabiji kriterijum?', ['Maksimum', 'Minimum', 'Aritmetička sredina', 'Težinska suma'], 1, 'Minimum je nekompenzatoran operator jer jedan slab kriterijum određuje celu ocenu.'),
    q('Po čemu se OWA razlikuje od težinske sume?', ['Ne zahteva normalizaciju', 'Težine se dodeljuju poziciji u sortiranom nizu, ne kriterijumu', 'Uvek daje veću ocenu', 'Radi samo sa dva kriterijuma'], 1, 'OWA prvo sortira vrednosti, pa težine zavise od ranga vrednosti.'),
    q('Zašto se ponekad koristi normalizacija na [0,1; 0,9]?', ['Da bi rezultat bio u procentima', 'Da operatori poput proizvoda ne dobiju čistu nulu', 'Da se uklone outlieri', 'Da se smanji broj atributa'], 1, 'Nula u proizvodu poništava sve ostale kriterijume.')
  ])
];

/* ===== Statistička analiza ===== */
const statistikaSections = [
  stepSection('p2-prinosi', 'Vremenska serija, prost i log-prinos', {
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
  }, 'prinosi', [
    q('Cena ide 100 → 120 → 96. Koliki je ukupni prinos?', ['0%', '−4%', '+4%', '−20%'], 1, '96/100 − 1 = −4%; zbir prostih prinosa (20% − 20%) bi pogrešno dao 0%.'),
    q('Šta je ključna prednost log-prinosa?', ['Uvek su pozitivni', 'Sabiraju se kroz vreme', 'Jednaki su prostim za sve promene', 'Ne zahtevaju cene'], 1, 'ln(P₂/P₀) = ln(P₂/P₁) + ln(P₁/P₀).')
  ]),
  stepSection('p2-deskriptiva', 'Sredina, medijana, rasipanje, raspodela i normalnost', {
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
  }, 'deskriptiva', [
    q('Jarque-Bera test daje p = 0,32. Šta možemo reći?', ['Podaci su normalni', 'Nemamo dovoljno dokaza da odbacimo normalnost', 'Odbacujemo normalnost', 'Podaci imaju debele repove'], 1, 'Test ne dokazuje H₀; samo nema dovoljno dokaza protiv nje.'),
    q('Koja mera centra je robusnija na ekstremne vrednosti?', ['Aritmetička sredina', 'Medijana', 'Standardna devijacija', 'Maksimum'], 1, 'Medijana zavisi od položaja, ne od veličine ekstremnih vrednosti.'),
    q('Pozitivan višak spljoštenosti dnevnih prinosa znači da…', ['ekstremni dani su češći nego kod normalne raspodele', 'prinosi su uvek pozitivni', 'raspodela je savršeno simetrična', 'σ precenjuje rizik velikih gubitaka'], 0, 'Debeli repovi znače više verovatnoće u ekstremima, zbog čega σ potcenjuje rizik.')
  ]),
  stepSection('p2-pokretni', 'Lokalni trend, pokretni prosek i pokretna medijana', {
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
  }, 'pokretni', [
    q('Za linearni trend SMA sa prozorom k kasni približno…', ['k perioda', '(k − 1)/2 perioda', '1 period', 'ne kasni'], 1, 'Prosek k tačaka linearnog trenda jednak je vrednosti u sredini prozora.'),
    q('Zašto je pokretna medijana otpornija na pojedinačne skokove?', ['Koristi duži prozor', 'Zavisi od rasporeda, a ne od veličine ekstremne vrednosti', 'Koristi buduće vrednosti', 'Uvek je manja od proseka'], 1, 'Dok je manje od pola prozora zahvaćeno, ekstrem ne menja medijanu.')
  ]),
  stepSection('p2-korelacija', 'Korelacija, korelaciona matrica i autokorelacija', {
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
  }, ['korelacija', 'acf'], [
    q('Spirmanov koeficijent meri…', ['samo linearnu vezu', 'monotonu vezu na osnovu rangova', 'uzročnost', 'autokorelaciju'], 1, 'Spirman je Pirson na rangovima - hvata svaku monotonu vezu.'),
    q('ACF ima izražene vrhove na kašnjenjima 12, 24, 36. Na šta to ukazuje?', ['Na šum', 'Na sezonalnost sa periodom 12', 'Na outlier', 'Na negativnu korelaciju'], 1, 'Ponavljanje na višekratnicima istog kašnjenja je znak sezonalnosti.'),
    q('Zašto korelaciju dve akcije računamo na prinosima, a ne na cenama?', ['Prinosi su veći', 'Nivoi sa trendom daju lažno visoku korelaciju', 'Cene nisu dostupne', 'Tako zahteva Pirson'], 1, 'Dva nezavisna rastuća trenda imaju visoku korelaciju nivoa.')
  ])
];

/* ===== Pretprocesiranje ===== */
const pretprocesiranjeSections = [
  stepSection('p3-nedostajuci', 'Tipovi podataka, kodiranje kategorija i nedostajuće vrednosti', {
    context: ['Model je dobar koliko i podaci koji u njega ulaze. Pretprocesiranje nije „čišćenje” radi lepšeg izgleda, već skup odluka koje menjaju rezultat i moraju biti dokumentovane i ponovljive, naročito kod vremenskih serija, gde svaka odluka može nehotice uvesti informaciju iz budućnosti.'],
    theory: [
      'Podaci mogu biti numerički, i to kontinuirani (na primer cena) ili diskretni (na primer broj transakcija), zatim kategorijski, i to nominalni bez redosleda (na primer sektor) ili ordinalni sa redosledom (na primer kreditni rejting), kao i vremenski i tekstualni, pri čemu identifikator nije prediktor. Ordinalne kategorije kodiramo rednim brojevima (label encoding), a nominalne pomoću 0/1 kolona (one-hot encoding), jer bi brojevi 1, 2 i 3 uveli nepostojeći redosled.',
      'Razlikujemo tri mehanizma nedostajanja. Kod MCAR nedostajanje nije povezano sa podacima, kod MAR zavisi od drugih posmatranih promenljivih, a kod MNAR zavisi od same nedostajuće vrednosti ili njenog neopaženog uzroka. Pošto obrazac nedostajanja može nositi informaciju, redove ne brišemo automatski.',
      'Za tabelarne podatke koriste se brisanje (kada je nedostajanja malo i približno je slučajno), zamena medijanom kod numeričkih atributa otporna na ekstremne vrednosti ili modusom kod kategorija, grupno popunjavanje, kao i naprednije metode poput k-NN, iterativne i višestruke imputacije. Za vremenske serije primenjuju se prenos prethodne vrednosti (forward fill) ili naredne vrednosti (backward fill), linearna ili spline interpolacija, sezonsko popunjavanje i modeli stanja kao što je Kalmanov filter.',
      'Za trgovanje je najvažnije razlikovati vrstu praznine, jer neradni dan (vikend ili praznik) nije nedostajuća vrednost pošto tog dana nije bilo trgovanja i ne treba ga popunjavati. Nedostajuća vrednost postoji samo onda kada nedostaje cena u radnoj sesiji.'
    ],
    formulas: [
      ['Forward fill', 'x̂ₜ = poslednja poznata vrednost do trenutka t', 'koristi samo prošlost'],
      ['Linearna interpolacija', 'x̂ₜ = xₐ + (x_b − xₐ)(t − a)/(b − a)', 'zahteva budući x_b']
    ],
    exampleIntro: ['Posmatrajmo seriju prihoda koja iznosi 40, 45, nedostajuću vrednost, 50 i 120.'],
    guided: [
      'Aritmetička sredina poznatih vrednosti iznosi (40 + 45 + 50 + 120)/4 = 63,75.',
      'Medijana poznatih vrednosti iznosi (45 + 50)/2 = 47,5.',
      'Ekstremna vrednost 120 pomera prosek iznad svih „običnih“ vrednosti, dok medijana ostaje u njihovom opsegu.',
      'Da je reč o vremenskoj seriji cena, forward fill bi dao 45, a interpolacija 47,5, ali interpolacija koristi vrednost 50, koja postaje poznata tek sledećeg dana.'
    ],
    experiment: ['Menjajte metod popunjavanja i obrazac nedostajanja i pratite RMSE popune, promenu procenjene volatilnosti i oznaku curenja informacija. Posebnu pažnju posvetite MNAR obrascu, u kome nedostaju upravo dani velikih padova, i uočite kako on veštački smanjuje procenjeni rizik.'],
    practice: ['U backtestu važi jednostavno pravilo da su dozvoljene isključivo metode koje u trenutku t koriste podatke poznate do trenutka t. Interpolacija je prihvatljiva za opisnu analizu istorije, ali ne i za simulaciju odluka. Svaka popuna beleži se u posebnu kolonu-zastavicu kako bi se kasnije moglo proveriti koliko rezultat zavisi od popunjenih tačaka.'],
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
    exampleIntro: ['Posmatrajmo niz vrednosti 18, 21, 21, 24 i 52.'],
    guided: [
      'Kvartili iznose Q₁ = 21 i Q₃ = 24, pa je IQR = 3, a gornja ograda 24 + 4,5 = 28,5, zbog čega je vrednost 52 označena kao outlier.',
      'Sredina iznosi x̄ = 27,2 uz standardnu devijaciju s ≈ 14,0, pa z-skor za 52 iznosi 1,77 i ne označava ga kao ekstrem jer je sama vrednost 52 „naduvala” s (efekat maskiranja).',
      'Sa druge strane, medijana iznosi 21, a MAD = 3, pa robusni z-skor iznosi z* = 0,6745 · 31/3 ≈ 6,97 i jasno izdvaja ovu tačku.',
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
    context: ['Metode osetljive na skalu (k-NN, SVM, PCA, neuronske mreže, agregacija atributa) traže da atributi budu uporedivi. Skaliranje je jednostavan korak, ali je i najčešće mesto curenja podataka, jer ako parametre transformacije računamo na celom skupu, trening „vidi” budućnost.'],
    theory: [
      'Min-maks normalizacija preslikava vrednosti na [0, 1] ili drugi izabrani opseg. Jednostavna je i čuva relativni raspored, ali je osetljiva na ekstremne vrednosti i nove vrednosti mogu izaći iz opsega. Standardizacija (z-skor) oduzima sredinu i deli standardnom devijacijom, tako da rezultat ima sredinu 0 i standardnu devijaciju 1 na skupu na kome su parametri izračunati, dok robusna alternativa koristi medijanu i IQR ili MAD.',
      'Jedno pravilo važi uvek, a to je da parametre (min, max, μ, σ, medijana) računamo isključivo na trening skupu i istu transformaciju primenjujemo na validacioni i test skup. Zbog toga test vrednosti mogu izaći iz intervala [0, 1] ili imati sredinu različitu od 0, što predstavlja korisnu informaciju, a ne grešku.',
      'Standardizacija ne čini raspodelu normalnom, već je samo pomera i skalira. Za agregaciju atributa obično se preporučuje normalizacija na interval [0, 1] ili primena fazi skupa, dok standardizacija ima više smisla kod algoritama mašinskog učenja.'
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
      'Kada bismo minimum i maksimum računali na celom skupu, od 80 do 130, test vrednost bi bila tačno 1, što deluje uredno, ali je pogrešno, jer u trenutku treninga cena od 130 još nije postojala.',
      'Pri standardizaciji sa trening parametrima μ = 100 i σ = 10, cena 130 daje z = 3, što signalizira da se nalazimo daleko izvan uobičajenog iskustva modela.',
      'Isti princip važi za izbor atributa po korelaciji sa izlazom, popunjavanje medijanom i svaku drugu „naučenu” transformaciju.'
    ],
    experiment: ['Pomerajte granicu treninga i menjajte transformaciju. Uključite grešku „parametri na celoj seriji” i posmatrajte kako test prestaje da izlazi iz opsega.'],
    practice: ['Kod serija cena sa trendom skaliranje nivoa je problematično jer će budućnost gotovo sigurno izaći iz opsega. Zbog toga se skaliraju prinosi i odnosi (poput cene i pokretnog proseka) ili se koristi pokretni prozor u kome se parametri računaju na poslednjih N dana pre trenutka t.'],
    pitfalls: ['fit transformacije na celom skupu pre podele.', 'Nasumična (ne vremenska) podela vremenske serije na trening i test.', 'Tumačenje vrednosti > 1 kao greške.', 'Standardizacija u uverenju da čini podatke normalnim.'],
    task: 'Sa granicom treninga na danu 100 zapišite najveću skaliranu vrednost u testu za min-maks i z-skor, sa i bez greške curenja. Objasnite kako bi strategija „kupi kad je skalirana cena < 0,2” različito izgledala u ta dva slučaja.'
  }, 'skaliranje', [
    q('Na kom skupu se računaju μ i σ za standardizaciju?', ['Na celom skupu', 'Samo na treningu', 'Samo na testu', 'Na validaciji'], 1, 'Parametri transformacije su deo modela i uče se samo na treningu.'),
    q('Min-maks skalirana test vrednost iznosi 1,25. Šta to znači?', ['Greška u kodu', 'Vrednost je iznad maksimuma iz treninga', 'Vrednost je negativna', 'Treba ponovo skalirati na celom skupu'], 1, 'Nova vrednost je izvan opsega na kome je transformacija naučena.')
  ]),
  stepSection('p3-pca', 'Korelisani atributi i redukcija dimenzionalnosti (PCA)', {
    context: ['Kada više atributa nosi sličnu informaciju (na primer SMA 20, SMA 50 i EMA 30 iste cene), model troši resurse na redundansu, a ocene težina postaju nestabilne. Redukcija dimenzionalnosti smanjuje broj atributa uz očuvanje što više informacija.'],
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
      'FOREX je globalno decentralizovano tržište koje radi približno 24 sata, pet dana u nedelji (pauza traje od zatvaranja njujorške sesije u petak do otvaranja azijsko-pacifičkih tržišta na početku nove nedelje). Pristup je preko platformi brokera, a regulativa se razlikuje od države do države. U ovom kursu FOREX koristimo zbog dostupnosti besplatnih demo naloga i istorijskih podataka.'
    ],
    theory: [
      'Valutni par izražava cenu bazne valute u kotacionoj, tako da EUR/USD = 1,0850 znači da 1 evro košta 1,0850 dolara. Trgovati se može u oba smera, putem kupovine bazne valute (BUY) ili njene prodaje (SELL). Broker kotira dve cene, pri čemu je Bid cena po kojoj vi prodajete (broker kupuje od vas), a Ask cena po kojoj vi kupujete, gde uvek važi Ask > Bid. Njihova razlika je spred, koji predstavlja prihod brokera i vaš neposredni trošak.',
      'Osnovna ideja trgovine je kupiti po niskoj Ask ceni, sačekati rast i prodati po višoj Bid ceni. Dobit se realizuje tek zatvaranjem pozicije, dok je tokom trajanja pozicije samo nerealizovana. Upravo pitanja kada je Ask dovoljno nizak, kada je Bid dovoljno visok, koliko čekati i kada se povući čine suštinu analize i pravila trgovanja.',
      'Pip je osnovna jedinica promene kursa i za većinu parova predstavlja četvrtu decimalu (0,0001), dok za parove sa japanskim jenom predstavlja drugu decimalu (0,01), a mnogi brokeri prikazuju i petu decimalu (pipetu). Standardni lot iznosi 100.000 jedinica bazne valute (mini 10.000, mikro 1.000). Pošto su pojedinačne promene kursa male, ali česte, profit se ostvaruje velikom nominalnom vrednošću, zbog čega brokeri nude leveridž, pri kome je kupovna moć uz odnos 1:X čak X puta veća od uloženih sredstava, odnosno margine.'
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
      'Vrednost jednog pipa iznosi 100.000 · 0,0001 = 10 USD, pa je odmah po otvaranju pozicija u minusu 2 pipsa, odnosno −20 USD zbog spreda.',
      'Ako Bid poraste na 1,0890 (+40 pipsa), P/L = (1,0890 − 1,0852)/0,0001 · 10 = 38 · 10 = 380 USD.',
      'Relativno na marginu to je 380/3.617 ≈ 10,5%, dok je Bid porastao oko 0,37% u odnosu na početni Bid. Viši leveridž ostavlja isti novčani rezultat za isti lot, ali menja njegov odnos prema potrebnoj margini.'
    ],
    experiment: ['Menjajte lot, leveridž, spred i smer. Proverite da leveridž menja samo marginu, a ne vrednost pipa, i da je tačka pokrića pomerena za spred.'],
    practice: [
      'Platforme se razlikuju po uslovima trgovanja koji uključuju marginu, leveridž, rolover (kamatu za držanje pozicije preko noći), spred i proviziju. Pri niskom nivou margine (odnosu equity-ja i margine) platforma automatski zatvara pozicije putem margin call-a ili stop out-a.',,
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
    context: ['Platforme za trgovanje (MetaTrader, SAXO Trader, FOREX Trader i druge) objedinjuju kotacije, grafikone, unos naloga, praćenje otvorenih pozicija i istoriju trgovanja. Za učenje se koristi demo nalog koji ima isti tok kao i trgovanje pravim novcem, ali bez finansijskog rizika. Ovde obrađujemo opšte elemente svake platforme, nezavisno od proizvođača i jezika za automatizaciju.'],
    theory: [
      'Platforma za trgovanje sadrži listu instrumenata sa Bid i Ask cenama, navigator sa nalozima, indikatorima i strategijama, grafikone (sveće, barove ili liniju, u vremenskim okvirima od jednog minuta do jednog meseca) i terminal sa otvorenim pozicijama, istorijom zatvorenih pozicija i izveštajima. Izveštaj o istoriji računa osnova je za merenje performansi.',
      'Nalog definiše instrument, količinu (lot), smer (BUY ili SELL), tip izvršenja i zaštitne nivoe. Tržišni nalog (market) izvršava se odmah po tekućoj ceni, dok se nalozi na čekanju (pending) aktiviraju kada cena dostigne zadati nivo. Među njima razlikujemo Buy Limit (kupovina ako cena padne do nivoa ispod tekuće), Buy Stop (kupovina ako cena poraste do nivoa iznad tekuće radi hvatanja proboja), Sell Limit (prodaja ako cena poraste do nivoa iznad tekuće) i Sell Stop (prodaja ako cena padne do nivoa ispod tekuće).',
      'Stop loss (SL) ograničava gubitak, a take profit (TP) određuje tačku izlaska sa dobitkom, i oba se izvršavaju automatski kada cena dostigne zadati nivo. Pri brzom kretanju ili jazu (gap) stop nalog se izvršava po prvoj dostupnoj ceni, koja može biti lošija od zadate, a ta razlika naziva se proklizavanje (slippage).'
    ],
    table: {headers: ['Nalog', 'Položaj nivoa', 'Logika', 'Pokreće ga'], rows: [
      ['Buy Limit', 'ispod tekuće Ask', 'kupi jeftinije, očekuje odbijanje od podrške', 'Ask ≤ nivo'],
      ['Buy Stop', 'iznad tekuće Ask', 'kupi na proboju otpora', 'Ask ≥ nivo'],
      ['Sell Limit', 'iznad tekuće Bid', 'prodaj skuplje, očekuje odbijanje od otpora', 'Bid ≥ nivo'],
      ['Sell Stop', 'ispod tekuće Bid', 'prodaj na proboju podrške', 'Bid ≤ nivo']
    ]},
    exampleIntro: ['Neka je na paru EUR/USD kotacija Bid 1,0850 / Ask 1,0852, a očekujete proboj otpora na 1,0880.'],
    guided: [
      'Postavljate Buy Stop na 1,0880, SL na 1,0855 (25 pipsa ispod) i TP na 1,0930 (50 pipsa iznad), pa je planirani odnos rizika i dobiti 1:2 ako se ulaz izvrši po 1,0880.',
      'Cena raste, a kada Ask dostigne 1,0880, nalog postaje tržišni BUY nalog.',
      'Ako cena nastavi do Bid 1,0930, TP zatvara poziciju sa dobitkom od +50 pipsa, dok u slučaju povratka do Bid 1,0855 SL zatvara poziciju sa gubitkom od −25 pipsa.',
      'Pri vesti sa jazom cena može otvoriti na 1,0840, pa ako je to prva raspoloživa Bid cena i izvršenje je na njoj moguće, gubitak iznosi 40 pipsa.'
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
      'Algoritamsko (automatsko) trgovanje podrazumeva da se odluke o otvaranju i zatvaranju pozicija donose po unapred zapisanom pravilu, bez ručne intervencije. Njegove prednosti su to što smanjuje gubitke izazvane emocijama, ne zahteva stalno sedenje ispred ekrana, gradi disciplinu i omogućava praćenje više instrumenata istovremeno, dok je cena takvog pristupa to što pravilo mora biti potpuno precizno jer računar ne „razume” nameru.',
      'Pravila ovde zapisujemo na način razumljiv svakome, rečima, logičkim izrazima, pseudokodom i dijagramom toka, a zatim ih proveravamo u simulaciji. Kada je pravilo jasno i nedvosmisleno zapisano, njegovo prevođenje u bilo koji programski jezik postaje čisto tehnički zadatak.'
    ],
    theory: [
      'Na platformama za trgovanje postoji nekoliko tipova programa, a koncept je isti na svim platformama. Strategija ili „ekspert“ prati tržište, samostalno otvara i zatvara pozicije i može se testirati na istorijskim podacima. Prilagođeni indikator izračunava i crta vrednosti, ali ne trguje, skripta jednokratno izvršava niz naredbi, a biblioteka sadrži skup korisničkih funkcija.',
      'Životni ciklus strategije zasnovan je na događajima i obuhvata inicijalizaciju (postavljanje početnog stanja, na primer da nema otvorene pozicije), obradu svake nove cene ili novog bara i deinicijalizaciju. Strategija se pritom ponaša kao konačni automat, jer se u svakom trenutku nalazi u jednom stanju (nema pozicije, BUY ili SELL), a nova cena izaziva prelaz samo ako je propisani uslov ispunjen.',
      'Svako pravilo ima četiri obavezna dela, i to uslov ulaza (kada i u kom smeru), uslov izlaza (TP, SL, suprotan signal, vreme), veličinu pozicije (fiksan lot ili procenat kapitala) i ograničenja (najviše jedna otvorena pozicija, vreme trgovanja, maksimalni spred). Ulazni parametri poput TP, SL ili perioda proseka izdvajaju se kao spoljni parametri kako bi se mogli optimizovati.'
    ],
    formulas: [
      ['Pravilo otvaranja bara', 'BUY ⇔ Open₀ ≥ Open₁ + d·pip, a SELL ⇔ Open₀ ≤ Open₁ − d·pip', 'indeks 0 = tekući bar, 1 = prethodni'],
      ['Pravilo „doji posle trenda”', 'BUY ⇔ doji(bar 1) ∧ silazni(barovi 2, 3, 4) ∧ Open₀ ≥ Open₁ + d·pip'],
      ['Izlaz', 'zatvori ⇔ P/L ≥ TP ∨ P/L ≤ −SL']
    ],
    flow: true,
    note: 'Barovi se ovde numerišu unazad, tako da je 0 tekući (nezavršeni) bar, 1 prethodni završeni bar, 2 pretprethodni i tako redom. Pravilo sme da koristi Open₀ jer je ta cena poznata čim bar počne, ali ne sme da koristi High₀, Low₀ niti Close₀ tekućeg bara pošto su te vrednosti poznate tek kada se bar završi.',
    exampleIntro: ['Prevedimo verbalni opis jedne strategije u precizan algoritam korak po korak.'],
    guided: [
      'Promenljiva stanja „Pozicija” ima vrednost 0 kada nema otvorene pozicije ili 1 kada postoji otvorena pozicija, a inicijalizacija je postavlja na 0.',
      'Na svaku novu cenu, ako je Pozicija = 0, proveravamo BUY uslov da je otvaranje tekućeg bara ≥ otvaranje prethodnog + d pipsa, da je prethodni bar doji i da su barovi 2, 3 i 4 opadajući (Close < Open).',
      'Ako BUY nije ispunjen, proveravamo simetričan SELL uslov (rastući barovi od 2 do 4 i pad otvaranja za najmanje d pipsa), pa ako je ispunjen, otvaramo nalog i postavljamo Pozicija = 1.',
      'Ako je Pozicija = 1, proveravamo isključivo izlaz, pa čim je P/L iznad TP ili ispod SL, zatvaramo poziciju i vraćamo Pozicija = 0, bez otvaranja novih ulaza dok je pozicija aktivna.'
    ],
    experiment: ['Pomerajte bar po bar i čitajte stanje automata i dnevnik događaja. Uporedite tri pravila ulaza i proverite kako spred menja zbir u pipsima.'],
    practice: ['Pre programiranja na bilo kojoj platformi pravilo se zapisuje kao u dokumentaciji seminarskog rada, kroz verbalni opis, logički model i dijagram toka. Ako dva člana tima iz opisa ne mogu da dobiju iste naloge na istim podacima, opis nije dovoljno precizan.'],
    pitfalls: ['Korišćenje zatvaranja tekućeg bara u uslovu koji se proverava na početku bara.', 'Nedefinisano ponašanje kada su TP i SL dodirnuti u istom baru.', 'Više otvorenih pozicija zbog nedostatka promenljive stanja.', 'Pragovi u pipsima koji ne odgovaraju broju decimala instrumenta.'],
    task: 'Zapišite pseudokod za presek MA(5) i MA(20) sa izlazom na TP/SL i najviše jednom pozicijom. Zatim u simulaciji pronađite prvi bar na kome bi se otvorila pozicija i proverite da li vaš pseudokod daje isti bar.'
  }, 'automat', [
    q('Koji podatak tekućeg (nezavršenog) bara sme da koristi pravilo koje se proverava na početku bara?', ['Close', 'High', 'Open', 'Low'], 2, 'Samo otvaranje je poznato na početku bara.'),
    q('Čemu služi promenljiva stanja „Pozicija”?', ['Za izračunavanje profita', 'Da strategija ne otvori novu poziciju dok postoji otvorena', 'Za crtanje grafikona', 'Za izbor instrumenta'], 1, 'Stanje automata određuje koja se pravila proveravaju.'),
    q('Šta od navedenog NIJE obavezni deo pravila trgovanja?', ['Uslov ulaza', 'Uslov izlaza', 'Programski jezik platforme', 'Veličina pozicije'], 2, 'Pravilo je nezavisno od jezika u kome se implementira.')
  ]),
  stepSection('p6-testiranje', 'Testiranje strategije na istorijskim podacima i model izvršenja', {
    context: ['Testiranje na istorijskim podacima (backtest) pušta strategiju kroz prošlost kao da se trgovalo u realnom vremenu. Rezultat zavisi ne samo od samog pravila već i od pretpostavki o izvršenju, odnosno po kojoj ceni ulazimo, koliki je spred i šta se dešava unutar bara. Ove pretpostavke sastavni su deo strategije i moraju biti jasno zapisane.'],
    theory: [
      'Istorijske cene preuzimaju se sa platforme (kod MetaTrader-a iz „History Center“-a) ili od spoljnog dobavljača, uz jasno navođenje instrumenta, perioda, vremenske zone i perioda bara (M1, M15, H1, H4, D1). Kvalitet podataka, uključujući eventualne rupe i pogrešne cene, neposredno utiče na pouzdanost rezultata.',
      'Poređajmo modele od najgrubljeg do najdetaljnijeg. Cene otvaranja dovoljne su kada se sve odluke i izvršenja dešavaju na otvaranju, bez izlaza unutar bara. Kontrolne tačke aproksimiraju putanju podacima nižeg vremenskog okvira. Tikovi nude detaljniji redosled događaja, ali kvalitet testa i dalje zavisi od toga da li su stvarni ili rekonstruisani i kako se modelira izvršenje. Kada su u istom baru dodirnuti i TP i SL, a putanja unutar bara nije poznata, konzervativna pretpostavka je da je prvo dodirnut SL.',
      'Rezultat testa obuhvata listu naloga (ulaz, izlaz, razlog i P/L), krivu stanja računa i zbirna merila (profit, profitni faktor, drawdown i broj naloga). Vizuelni pregled ulazaka i izlazaka na grafikonu otkriva logičke greške koje zbirni brojevi često prikrivaju.'
    ],
    formulas: [
      ['BUY ulaz / izlaz', 'ulaz = Open + spred, izlaz = Bid'],
      ['Curenje u testu', 'odluka(t) koristi podatak iz t + 1 ⇒ nevažeći test']
    ],
    exampleIntro: ['Uporedimo isto pravilo pod dve krajnje pretpostavke. Zatim u simulatoru promenimo jednu pretpostavku po jednu da bismo utvrdili njen uticaj.'],
    guided: [
      'Pod optimističnim pretpostavkama spred iznosi 0, TP se izvršava pre SL u istom baru, a ulaz se beleži u baru pre nego što je signal uopšte poznat (curenje informacija).',
      'Pod realnim pretpostavkama spred iznosi 1 do 2 pipsa, SL se izvršava pre TP kada je unutarbarna putanja nepoznata, a ulaz se obavlja na otvaranju bara posle signala.',
      'Dobijeni rezultati mogu se razlikovati čak i po znaku, pa je strategija „dobra” samo ako ostaje uspešna pod realnim pretpostavkama.',
      'Zbog toga se u dokumentaciji obavezno navode izvor podataka, model izvršenja i uračunati troškovi.'
    ],
    experiment: ['Uključujte i isključujte pretpostavke i pratite kako se menja kriva kapitala i ukupan rezultat istog pravila.'],
    practice: ['Kod pravila sa malim TP/SL (nekoliko pipsa) redosled unutar bara i spred dominiraju rezultatom, pa takva pravila zahtevaju tik podatke. Pravila sa ciljem od desetina ili stotina pipsa na H4 ili D1 manje su osetljiva.'],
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
      'Prvi korak je upravo merenje, odnosno određivanje visine tela i senki i označavanje sveća čije telo pređe zadati prag. Zatim su definisane vrste doji i marubozu sveća.'
    ],
    theory: [
      'Telo sveće iznosi |C − O|, a boja ili popunjenost pokazuje smer, pa je sveća sa C > O rastuća (bela ili zelena), a sveća sa C < O opadajuća (crna ili crvena). Gornja senka iznosi H − max(O, C), donja min(O, C) − L, a ukupan raspon H − L. Odnos tela i raspona pokazuje „ubeđenost“ tržišta, pa dugo telo ukazuje na dominaciju jedne strane, a kratko telo sa dugim senkama na neodlučnost.',
      'Kod doji sveće važi O = C, odnosno u praksi |C − O| ≤ tolerancija. Gravestone doji ima O = C = L i H > L, što znači da je cena tokom perioda bila samo iznad otvaranja i vratila se. Dragonfly doji ima O = C = H i H > L, pa je cena bila samo ispod otvaranja. Long-legged doji ima O = C i duge, približno jednake senke, a four-price doji O = H = L = C. Marubozu nema senke. Kod rastuće varijante važi O = L i C = H, a kod opadajuće O = H i C = L. Otvaranje i zatvaranje jesu na krajevima raspona, dok redosled kretanja unutar sveće ostaje nepoznat.',
      'Hammer i hanging man imaju isti oblik, malo telo pri vrhu i donju senku bar dvostruko dužu od tela, ali se razlikuju po kontekstu, jer se hammer javlja posle pada kao potencijalni zaokret naviše, dok se hanging man javlja posle rasta. Isto važi za inverted hammer i shooting star, što potvrđuje da oblik bez konteksta trenda nije signal.'
    ],
    formulas: [
      ['Telo', 'B = |C − O|'],
      ['Gornja / donja senka', 'U = H − max(O, C),  D = min(O, C) − L'],
      ['Doji sa tolerancijom', '|C − O| ≤ ε · (H − L)  ili  |C − O| ≤ x pipsa'],
      ['Hammer (oblik)', 'D ≥ 2B  ∧  U ≤ mali deo raspona']
    ],
    note: 'Long-legged doji se može definisati strogom jednakošću H − O = O − L, ali na stvarnim podacima stroga jednakost decimalnih cena gotovo se nikada ne dešava, pa u svim definicijama koristimo toleranciju izraženu u pipsima ili procentu raspona, kao i u primeru seminarskog rada (parametar x).',
    exampleIntro: ['Sveća O = 1,0850, H = 1,0890, L = 1,0848, C = 1,0851.'],
    guided: [
      'Telo iznosi 1 pip, a raspon 42 pipsa, pa telo čini 2,4% raspona.',
      'Gornja senka iznosi 1,0890 − 1,0851 = 39 pipsa, a donja 1,0850 − 1,0848 = 2 pipsa.',
      'Sa tolerancijom od 5% raspona, ova sveća predstavlja doji sa dugom gornjom senkom i gotovo bez donje senke, odnosno gravestone doji.',
      'Tumačenje je da su kupci podigli cenu za 39 pipsa, ali su je prodavci vratili na nivo otvaranja. Posle rasta to predstavlja upozorenje, dok posle pada ima manju težinu.'
    ],
    experiment: ['Koristite dugmad sa obrascima, pa pomerajte O, H, L, C i toleranciju. Pratite kada se klasifikacija menja i koliko je granica osetljiva.'],
    practice: ['Sveća pruža informaciju o odnosu snaga u jednom periodu, a ne samostalan signal, pa potvrdu daju sledeća sveća (na primer zatvaranje ispod tela shooting stara) i položaj u odnosu na podršku, otpor i trend.'],
    pitfalls: ['Stroga jednakost decimalnih cena u definiciji doji-ja.', 'Tumačenje hammer sveće bez prethodnog pada.', 'Ista tolerancija u pipsima za različite vremenske okvire i instrumente (M1 i D1 imaju potpuno različite raspone).'],
    task: 'Napravite sveću koja je doji pri toleranciji 5%, ali ne i pri 2%. Zatim zapišite pravilo prepoznavanja shooting stara uslovima nad O, H, L, C i trendom prethodna tri bara.'
  }, 'svece', [
    q('O = C = H i H > L. Koja je to sveća?', ['Gravestone doji', 'Dragonfly doji', 'White marubozu', 'Four-price doji'], 1, 'Cena je bila samo ispod otvaranja i vratila se - duga donja senka.'),
    q('Hammer i hanging man se razlikuju po…', ['obliku', 'boji tela', 'trendu pre sveće', 'obimu'], 2, 'Isti oblik dobija naziv i značenje prema kontekstu.'),
    q('White marubozu znači…', ['O = H, C = L', 'O = L, C = H', 'O = C', 'H = L'], 1, 'Rastuća sveća otvara se na minimumu i zatvara na maksimumu.')
  ]),
  stepSection('p7-skener', 'Obrasci u nizu, trend od N barova i statistička provera', {
    context: ['Jedna sveća retko nosi dovoljno informacija, zbog čega se obrasci često kombinuju, kao što su trend od dva do tri bara istog smera, doji na određenoj poziciji ili doji posle kog sledi white marubozu. Ključno pitanje je uvek isto, a to je da li se posle obrasca dešava nešto drugačije nego u proseku.'],
    theory: [
      'Trend od N barova predstavlja N uzastopnih rastućih (C > O) ili opadajućih (C < O) barova. Pri tome treba odlučiti da li su dva ili tri bara dovoljna, da li je potrebno četiri od pet, ili da razlika između otvaranja prvog i zatvaranja poslednjeg bara bude veća od zadatog praga. Svaka takva definicija je hipoteza koju treba testirati, a ne unapred prihvaćena činjenica.',
      'U okviru vremenskog konteksta ispitujemo da li se trgovanje petkom, pred praznike ili u satima otvaranja tržišta razlikuje od ostalih perioda, kao i da li treba trgovati pri visokoj ili niskoj volatilnosti. Vremenske promenljive poput dana u nedelji ili sata mogu se dodati u pravilo, ali svako dodatno grananje povećava rizik od prilagođavanja šumu.',
      'Statistička provera obrasca sprovodi se tako što uporedimo prosečnu promenu cene h barova posle obrasca sa prosekom posle svih barova (osnovom). Razlika je ubedljiva samo ako je veća od nesigurnosti procene (standardna greška = s/√n) i ako se održava i posle troškova i na drugom periodu.'
    ],
    formulas: [
      ['Uzlazni trend od N barova', '∀k ∈ {1…N}: C₋ₖ > O₋ₖ'],
      ['Ishod obrasca', 'Δₕ = (Cₜ₊ₕ − Cₜ) / pip'],
      ['Standardna greška proseka', 'SE = s / √n,  interval ≈ x̄ ± 2·SE']
    ],
    exampleIntro: ['Obrazac „doji posle tri opadajuća bara” pojavio se 18 puta.'],
    guided: [
      'Prosečna promena tri bara posle obrasca iznosi +4,1 pipsa, a posle svih barova +0,2 pipsa.',
      'Uz standardnu devijaciju od 22 pipsa standardna greška iznosi 22/√18 ≈ 5,2 pipsa, pa približan interval od 4,1 ± 10,4 pipsa obuhvata i osnovu.',
      'Razlika od 3,9 pipsa mala je u odnosu na procenjenu nesigurnost. Tek kad imamo pouzdaniju procenu, poredimo je sa ukupnim troškom ulaza i izlaza.',
      'Da poluširina približnog intervala bude manja od 3,9 pipsa, uz s = 22 i nezavisne ishode potrebno je najmanje 128 slučajeva, jer je (2 · 22/3,9)² ≈ 127,3. To je račun preciznosti, a za planiranje snage testa potrebne su dodatne pretpostavke.'
    ],
    experiment: ['Menjajte toleranciju doji sveće, broj barova N i horizont ishoda, pri čemu pratite broj slučajeva i širinu intervala poverenja. Zatim promenite seriju (seme) i proverite da li obrazac koji je delovao uspešno zadržava svoju prednost i na novim podacima.'],
    practice: ['Ovo je isti postupak kao u Python vežbi o pravilu posle pada, u kome se od hipoteze dolazi do pravila sa unapred zadatim pragom, zatim se uslovni ishod poredi sa bezuslovnim, a pravilo se na kraju testira na drugom periodu. Tek obrazac koji preživi ovu proveru ulazi u strategiju.'],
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
    context: ['Pored SMA, EMA, RSI, MACD, Bollinger traka i ATR-a (prethodni delovi ove lekcije), obrađujemo i tri indikatora koja se često koriste u automatskim strategijama: presek dva pokretna proseka (trend), Envelope (odstupanje od proseka) i stohastički oscilator (položaj zatvaranja u rasponu). Ovde ih pretvaramo u precizna pravila.'],
    theory: [
      'Kod preseka proseka kraći MA brže reaguje na promenu cene, pa BUY signal nastaje kada kraći MA pređe preko dužeg, odnosno kada je na prethodnom baru MA_k ≤ MA_d, a na tekućem MA_k > MA_d, dok SELL signal nastaje simetrično. Uslov mora obuhvatiti oba bara, jer bi samo „MA_k > MA_d” opisivalo stanje (režim), a ne događaj preseka.',
      'Envelope se sastoji od dva pokretna proseka pomerena za fiksni procenat p naviše i naniže. Proboj gornje trake tumači se kao znak za prodaju (kontra-trend, očekivanje povratka ka proseku), proboj donje kao znak za kupovinu. Za razliku od Bollinger traka, širina ne zavisi od volatilnosti.',
      'Stohastički oscilator ima dve linije. Linija %K pokazuje gde se zatvaranje nalazi unutar raspona poslednjih n barova, pri čemu 0 znači minimum, a 100 maksimum, dok je %D pokretni prosek linije %K. Presek linija ukazuje na moguću promenu smera, prelazak iznad 80 na ulazak u zonu prekupljenosti, a dugotrajni boravak iznad 80 na snažan uzlazni trend. Analogno tome, prelazak ispod 20 označava zonu preprodatosti, a boravak ispod 20 snažan silazni trend.'
    ],
    formulas: [
      ['Presek naviše', 'MA_k(1) ≤ MA_d(1)  ∧  MA_k(0) > MA_d(0)'],
      ['Envelope', 'gornja = MA · (1 + p),  donja = MA · (1 − p)'],
      ['Stochastic %K', '%K = 100 · (C − LL_n) / (HH_n − LL_n)', 'LL, HH: najniži minimum i najviši maksimum n barova'],
      ['Stochastic %D', '%D = SMA_m(%K)', 'usporeni: %K se prethodno izgladi sa 3']
    ],
    note: 'Dug ostanak ispod 20 znači da su zatvaranja blizu dna skorijeg raspona. U silaznom trendu to može trajati više barova, pa sam prag ne potvrđuje preokret. Kada je raspon nula, osnovna formula je nedefinisana, a simulator za takav bar koristi neutralnu vrednost 50.',
    exampleIntro: ['Sledeća strategija kombinuje više indikatora, a njena logika može se rekonstruisati na sledeći način:'],
    guided: [
      'BUY nastaje kada je na prethodnom baru MA(20) bio iznad donje Envelope(10) trake, a na tekućem je ispod nje, što znači da je prosek „propao“ kroz donju traku, uz dodatni uslov da je prethodni bar bio izrazito silazni (Open = High).',
      'SELL signal nastaje kada je stohastički oscilator iznad 80, što ukazuje na zonu prekupljenosti.',
      'Izlaz iz pozicije nastupa na nivou TP ili SL.',
      'Pre testiranja treba uočiti da je BUY uslov kontra-trend strategija (kupovina tokom pada), dok je SELL zasnovan na prekupljenosti koja u snažnom trendu može potrajati, pa pravila nisu simetrična i moraju se testirati odvojeno.'
    ],
    experiment: ['Prebacujte indikatore i menjajte periode. Posebno uočite koliko preseka MA nastaje u bočnom delu serije i koliko dugo Stochastic ostaje u zonama tokom trenda.'],
    practice: ['Oscilatori (Stochastic, RSI) rade bolje u bočnom tržištu, dok indikatori trenda (presek MA) rade bolje u trendu. Uobičajena praksa je upotreba filtera režima, tako da se oscilatorski signal prihvata samo u smeru dužeg trenda, na primer BUY na preprodatosti samo kada je cena iznad MA(200).'],
    pitfalls: ['Presek definisan samo uslovom na tekućem baru (stanje umesto događaja).', 'Prodaja čim Stochastic pređe 80 u snažnom trendu.', 'Envelope sa istim p za mirne i burne periode.', 'Kombinovanje mnogo indikatora bez testa svakog dela.'],
    task: 'Zapišite potpuno pravilo „Stochastic presek ispod 20 u smeru MA(50)” sa ulazom na otvaranju sledećeg bara i izlazom na TP/SL. Prebrojte u simulaciji koliko signala daje svaki deo pravila odvojeno.'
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
    'Podaci o sentimentu prikupljaju se iz više izvora, među kojima su ankete investitora (udeo optimista i pesimista), tržišni pokazatelji (odnos put i call opcija, indeksi implicitne volatilnosti, obim i širina tržišta), podaci o pozicioniranju velikih i malih učesnika na terminskim tržištima, kao i analiza teksta iz vesti i sa društvenih mreža primenom obrade prirodnog jezika.',
    'Kontrarijanski princip podrazumeva da se ekstremni sentiment tumači suprotno, pa se euforija posmatra kao rizik pada, a strah kao prilika za kupovinu, dok u srednjoj zoni sentiment ne nosi korisnu informaciju. Pošto ekstremi mogu trajati dugo, sentiment se koristi kao filter ili opis okruženja, a ne kao precizan okidač za ulaz.',
      'Da bismo pokazatelje u različitim jedinicama sabrali, standardizujemo ih u odnosu na sopstvenu istoriju (z-skor) i usklađujemo znak (veći put/call znači više straha). To je ista logika agregacije kao u uvodnoj lekciji, zasnovana na normalizaciji, smeru kriterijuma i izboru operatora.'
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
    'Kada složeni z-skor pređe 1, to je znak za kontrarijanski oprez, pa je opravdano smanjiti veličinu pozicija ili pooštriti SL, umesto automatskog otvaranja prodajne pozicije.',
    'Potrebno je zatim istorijski proveriti koliki je bio prosečan prinos u narednih jedan do tri meseca posle sličnih očitavanja i na koliko se slučajeva taj prosek zasniva.'
  ],
  experiment: ['Pomerajte pokazatelje do ekstrema i nazad. Pratite kako se složeni z menja i kada prelazi pragove ±1.'],
  practice: ['Analiza sentimenta povezuje se sa bihevioralnim finansijama (FOMO, pristrasnost potvrđivanja, averzija prema gubitku) iz narednih celina ove lekcije, jer je masovno ponašanje zbir individualnih pristrasnosti. U strategijama se sentiment najčešće koristi kao filter režima, a pravilo se testira istim postupkom kao tehnički signali.'],
  pitfalls: ['Kontrarijanska trgovina u srednjoj zoni sentimenta.', 'Standardizacija na celom uzorku (curenje).', 'Mešanje sentimenta i fundamenta, jer visok optimizam može biti opravdan snažnim rastom zarada.', 'Previđanje da ekstrem može trajati mesecima.'],
  task: 'Definišite pravilo filtera po kome se BUY signali tehničke strategije prihvataju samo kada je složeni sentiment z < 1, a zatim opišite kako biste proverili da li taj filter poboljšava rezultat bez curenja informacija.'
}, 'sentiment', [
  q('Kada je kontrarijansko tumačenje sentimenta najkorisnije?', ['U srednjoj zoni', 'Na ekstremima', 'Uvek', 'Nikada'], 1, 'Informacija je u ekstremima; u sredini nema prednosti.'),
  q('Zašto se put/call odnos uzima sa obrnutim znakom u indeksu optimizma?', ['Jer je uvek negativan', 'Jer veći odnos znači više straha', 'Jer je u procentima', 'Greška'], 1, 'Više put opcija = više zaštite od pada = pesimizam.')
]);

/* ===== Merenje performansi ===== */
const performanseSections = [
  stepSection('p11-merila', 'Profit, profitni faktor, uspešnost i drawdown', {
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
  }, 'performanse', [
    q('Bruto dobit 30.000, bruto gubitak 20.000. Koliki je PF?', ['0,67', '1,5', '10.000', '50'], 1, '30.000 / 20.000 = 1,5.'),
    q('Stanja: 100 → 80 → 150 → 120. Koliki je maks. drawdown %?', ['20%', '46,7%', '30%', '50%'], 0, '100 → 80 je 20%, 150 → 120 je 20%; razlika max − min (70) nije drawdown.'),
    q('Uspešnost 40%, prosečan dobitak 300, prosečan gubitak 150. Očekivanje po nalogu?', ['−30', '+30', '+120', '0'], 1, '0,4·300 − 0,6·150 = 120 − 90 = 30.')
  ])
];

/* ===== Strategije ===== */
const strategijaSections = [
  stepSection('p12-trenddoji', 'Kompletna strategija „Trend i doji”', {
    context: ['Primer seminarskog rada spaja elemente iz cele druge polovine kursa, pa pokretni prosek identifikuje trend, doji ukazuje na njegov mogući kraj, a pozicija se otvara suprotno trendu i zatvara na TP/SL. Prolazimo kroz celu strategiju, od opisa i modela do optimizacije i testa, kao šablon za sopstveni rad.'],
    theory: [
      'Strategija koristi prost pokretni prosek perioda n nad cenama otvaranja za određivanje trenda, pa ako je SMA tekućeg bara manji od SMA pre pet barova, trend je silazni, a ako je veći, uzlazni. Kada se pojavi doji sa tolerancijom x, smatra se da je trend prekinut i otvara se pozicija suprotna trendu, odnosno BUY posle silaznog i SELL posle uzlaznog trenda. Istovremeno je otvorena najviše jedna pozicija. U našoj simulaciji toleranciju doji sveće, udaljenost cilja i udaljenost stopa dosledno merimo u pipsima. Pozicija koja je i dalje otvorena na kraju testnog prozora zatvara se po modelovanoj kotaciji tog zatvaranja.',
      'Parametri strategije su n (period proseka), x (tolerancija doji sveće), TP i SL. U primeru rada optimizovani su na intervalima x = 0 : 1 : 10, n = 10 : 1 : 20, TP = 400 : 50 : 1000 i SL = −400 : −50 : −1000 (kako su zabeleženi u radu), na paru EUR/USD, vremenskom okviru M15 i periodu od 18 meseci. Puna mreža sadrži 13 · 13 · 11 · 11 = 20.449 mogućih kombinacija. Rad navodi genetsku pretragu i 253 profitabilna rezultata. Veličina mreže sama po sebi ne pokazuje koliko je jedinstvenih kombinacija algoritam zaista ocenio.',
      'Najbolje kombinacije u primeru rada imale su TP = 500 i x = 0 („pravi” doji), uz profitni faktor između 3 i 4,2, ali na svega 24 transakcije. Takav rezultat mora se tumačiti oprezno, jer mali broj naloga i hiljade isprobanih kombinacija znače da je deo ostvarenog uspeha verovatno slučajan, pa je test na kasnijem periodu i drugim valutnim parovima obavezan.'
    ],
    formulas: [
      ['Uslov za BUY', 'SMA_n(0) < SMA_n(5)  ∧  |O₁ − C₁| / pip ≤ x'],
      ['Uslov za SELL', 'SMA_n(0) > SMA_n(5)  ∧  |O₁ − C₁| / pip ≤ x'],
      ['Izlaz', 'P/L u pipsima ≥ TP  ∨  P/L u pipsima ≤ −SL']
    ],
    exampleIntro: ['Prolazak kroz jedan nalog:'],
    guided: [
      'Pri vrednosti SMA(11) nad otvaranjima od 1,08420 na tekućem baru i 1,08510 pre pet barova, trend je silazni.',
      'Prethodni bar ima O = 1,08395 i C = 1,08399, pa razlika |O − C| = 0,4 pipsa ne prelazi prag x = 0,5 i bar je doji.',
      'Otvaramo BUY na otvaranju tekućeg bara po Ask = Open + spred.',
      'TP je postavljen 50 pipsa iznad ulaza, a SL 45 pipsa ispod, i pozicija ostaje otvorena dok se jedan od nivoa ne dodirne, pri čemu se novi signali u međuvremenu zanemaruju.'
    ],
    experiment: ['Menjajte parametre i granicu optimizacionog perioda. Pratite razliku između rezultata na optimizaciji i testu i broj naloga u svakom periodu.'],
    practice: [
      'Moguća unapređenja koja se navode i u poglavlju „Unapređenja” primera rada obuhvataju filter volatilnosti (ATR), potvrdu sledećom svećom, izlaz na suprotan signal, određivanje veličine pozicije prema riziku kao procenat kapitala po SL-u, kao i test na više parova i vremenskih okvira.',
      'Upravljanje rizikom (sledeća lekcija) određuje koliki deo kapitala sme da se izgubi po trgovini i pokazuje kako niz gubitaka utiče na kapital čak i kada je očekivanje strategije pozitivno.'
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
  context: ['Rezultati optimizacije najčešće se prikazuju dvodimenzionalnim mapama, na kojima boja polja za svaki par parametara pokazuje ostvareni rezultat. Postupak je isti na svakoj platformi, pa ga ovde prolazimo bez programskog koda.'],
  theory: [
    'Optimizacija je sistematsko pretraživanje prostora parametara, u kome se za svaki parametar zadaju interval i korak, kao na primer SL = −800 : 100 : −500, TP = 500 : 100 : 800 i kraći MA = 5 : 1 : 8 na periodu od 1.1.2019. do 31.12.2020. i vremenskom okviru H4. Potpuna pretraga isprobava sve kombinacije, dok se pri prevelikom broju kombinacija koristi genetski algoritam koji pretražuje samo obećavajuće oblasti.',
    'Kriterijum optimizacije mora biti izabran unapred, bilo da je to profit, profitni faktor, drawdown % ili njihova kombinacija. Rezultati se izveštavaju u vidu tabela po pet najboljih kombinacija za svaki kriterijum uz broj transakcija, kao i putem 2D mapa parova parametara.',
    'Pod robusnošću podrazumevamo da je dobra ona kombinacija čiji su i susedi dobri (plato), a ne izolovan vrh okružen lošim rezultatima, jer je izolovan vrh najčešće posledica šuma. Što više kombinacija isprobamo, to je veća verovatnoća da će najbolja izgledati dobro i čisto slučajno usled višestrukog testiranja (data snooping).'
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
    'Tek tada pokrenite test sa zamrznutim parametrima i uporedite rezultate. Ako je pad rezultata velik, izbor je bio prilagođen šumu.'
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
    context: ['Strategija koja nije dokumentovana ne može se proveriti, ponoviti niti unaprediti. Dokumentacija ima propisanu strukturu (sa početnim kapitalom od 100.000 USD) i istovremeno služi kao obrazac za ozbiljan istraživački izveštaj koji objašnjava šta je ideja, kako strategija tačno radi, kako su izabrani parametri i kako se ponaša na podacima koje nije „videla”.'],
    theory: [
      'Prvo poglavlje, teorijske osnove, predstavlja sve korišćene koncepte, kao što su indikatori, obrasci, statističke veličine i fazi logika, sa formulama i referencama. Drugo poglavlje opisuje model kroz verbalni opis koji kaže kada strategija otvara i zatvara poziciju, zatim kroz matematički ili logički model ili pseudokod, koji je obavezan kod složenijih modela, i na kraju kroz algoritam ili dijagram toka.',
      'Treće poglavlje, optimizacija, navodi parametre sa intervalima i korakom, podatke o instrumentima, periodu i periodi bara, kao i rezultate. Rezultati obuhvataju 2D grafike zavisnosti dva parametra, tabele pet najboljih kombinacija po profitu, profitnom faktoru i drawdown-u u procentima, komentar uz broj transakcija i obrazložen izbor kombinacije.',
      'Četvrto poglavlje, testiranje, opisuje podatke za test, odnosno period posle optimizacionog od najmanje 500 perioda na više instrumenata, a za valute na najmanje dva od parova EUR/USD, USD/JPY, GBP/USD i AUD/USD. Uz to prikazuje rezultate kroz grafik ulazaka i izlazaka, krivu stanja računa, izveštaj platforme i komentar. Peto poglavlje sadrži kod strategije, a šesto literaturu.'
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
      'Loše obrazloženje bilo bi napisati da smo izabrali TP = 500, SL = −450, x = 0 i n = 11 samo zato što daju najveći profit.',
      'Bolje je napisati sledeće. „Mape TP/x i TP/n pokazuju da je strategija stabilno profitabilna za TP = 500 i x = 0, nezavisno od n u opsegu od 10 do 12, pa biramo n = 11 iz sredine platoa. Kombinacija ima 24 transakcije, što je malo, pa rezultat proveravamo na dva dodatna valutna para.“',
      'Test se sprovodi na periodu odmah posle optimizacije, na najmanje 500 barova, uz isti spred i isti lot, pri čemu se u izveštaju prikazuju i neuspesi.',
      'U komentaru je potrebno navesti ograničenja, poput malog broja naloga ili oslanjanja na jedan režim tržišta, kao i konkretna unapređenja.'
    ],
    experiment: ['Pregledajte strukturu dokumentacije i primer popunjenog šablona, koji možete da kopirate i dopunite podacima svoje strategije.'],
    practice: ['Dokumentacija je ujedno i alat za samoproveru, jer pisanje verbalnog opisa često otkriva nepreciznost pravila, dok tabela parametara pokazuje da li je optimizovano previše parametara u odnosu na broj raspoloživih naloga.'],
    pitfalls: ['Rezultati optimizacije predstavljeni kao rezultati testa.', 'Nedostaje broj transakcija uz merila.', 'Test na periodu koji se preklapa sa optimizacijom.', 'Dijagram toka koji ne odgovara kodu.', 'Literatura bez citata u tekstu.'],
    task: 'Napišite delove 2.1 i 3.1 za svoju strategiju (ili za presek MA iz lekcije o indikatorima) i proverite ih kontrolnom listom. Razmenite opis sa kolegom i proverite da li bi iz njega dobio iste naloge.'
  }, 'dokumentacija', [
    q('Koliko najmanje perioda treba da obuhvati test prema uputstvu?', ['50', '100', '500', '10.000'], 2, 'Uputstvo traži minimum 500 perioda posle optimizacionog perioda.'),
    q('Po kojim kriterijumima se prikazuje 5 najboljih kombinacija?', ['Samo profit', 'Profit, profitni faktor i drawdown %', 'Broj naloga', 'Spred'], 1, 'Tri tabele - po profitu, PF i drawdown-u %.')
  ])
];
