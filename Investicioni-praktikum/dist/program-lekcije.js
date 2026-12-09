/* Lekcije organizovane po koracima: ideja, pojmovi i formule, primer, isprobaj, praksa i zadatak.
   Programski kod platformi za trgovanje nije deo sadržaja; zadržane su samo ideje i postupci. */

// tekst koraka stiže sa lekcijom, iz lekcije/<id>.js, a ovde ostaju naslov, simulacija i pitanja
const koraci = {};
const stepSection = (sourceKey, title, steps, widget, questions = [], refs = [], kraj = null) => ({sourceKey, title, get steps() { return koraci[sourceKey] || {}; }, widget, questions, refs, kraj, text: []});

/* ===== Uvodni čas ===== */
const uvodSections = [
  stepSection('p1-sistem', 'Organizacioni sistem, odluka i vremenski uređeni podaci', null, 'sistem', [
    q('Šta je curenje informacija (look-ahead bias)?', ['Gubitak podataka pri prenosu', 'Upotreba podatka koji u trenutku odluke još nije bio dostupan', 'Prevelik broj atributa', 'Greška zaokruživanja'], 1, 'Odluka sme da koristi samo informacije poznate u trenutku kada je donesena.'),
    q('Rast cene privlači nove kupce koji dalje podižu cenu. Kakva je to sprega?', ['Negativna, stabilizujuća', 'Pozitivna, pojačavajuća', 'Nije povratna sprega', 'Spoljni ulaz'], 1, 'Izlaz (rast) pojačava sopstveni uzrok, pa nastaje pozitivna povratna sprega.')
  ]),
  stepSection('p1-agregacija', 'Višekriterijumsko odlučivanje i agregacija atributa', null, 'agregacija', [
    q('Koji operator modeluje „neophodan uslov”, odnosno pravilo po kome je alternativa dobra koliko i njen najslabiji kriterijum?', ['Maksimum', 'Minimum', 'Aritmetička sredina', 'Težinska suma'], 1, 'Minimum je nekompenzatoran operator jer jedan slab kriterijum određuje celu ocenu.'),
    q('Po čemu se OWA razlikuje od težinske sume?', ['Ne zahteva normalizaciju', 'Težine se dodeljuju poziciji u sortiranom nizu, ne kriterijumu', 'Uvek daje veću ocenu', 'Radi samo sa dva kriterijuma'], 1, 'OWA prvo sortira vrednosti, pa težine zavise od ranga vrednosti.'),
    q('Zašto se ponekad koristi normalizacija na [0,1; 0,9]?', ['Da bi rezultat bio u procentima', 'Da operatori poput proizvoda ne dobiju čistu nulu', 'Da se uklone outlieri', 'Da se smanji broj atributa'], 1, 'Nula u proizvodu poništava sve ostale kriterijume.')
  ])
];

/* ===== Statistička analiza ===== */
const statistikaSections = [
  stepSection('p2-prinosi', 'Vremenska serija, prost i log-prinos', null, ['logPrinos', 'prinosi'], [
    q('Cena ide 100 → 120 → 96. Koliki je ukupni prinos?', ['0%', '−4%', '+4%', '−20%'], 1, '96/100 − 1 = −4%; zbir prostih prinosa (20% − 20%) bi pogrešno dao 0%.'),
    q('Šta je ključna prednost log-prinosa?', ['Uvek su pozitivni', 'Sabiraju se kroz vreme', 'Jednaki su prostim za sve promene', 'Ne zahtevaju cene'], 1, 'ln(P₂/P₀) = ln(P₂/P₁) + ln(P₁/P₀).')
  ]),
  stepSection('p2-deskriptiva', 'Sredina, medijana, rasipanje, raspodela i normalnost', null, 'deskriptiva', [
    q('Jarque-Bera test daje p = 0,32. Šta možemo reći?', ['Podaci su normalni', 'Nemamo dovoljno dokaza da odbacimo normalnost', 'Odbacujemo normalnost', 'Podaci imaju debele repove'], 1, 'Test ne dokazuje H₀; samo nema dovoljno dokaza protiv nje.'),
    q('Koja mera centra je robusnija na ekstremne vrednosti?', ['Aritmetička sredina', 'Medijana', 'Standardna devijacija', 'Maksimum'], 1, 'Medijana zavisi od položaja, ne od veličine ekstremnih vrednosti.'),
    q('Pozitivan višak spljoštenosti dnevnih prinosa znači da…', ['ekstremni dani su češći nego kod normalne raspodele', 'prinosi su uvek pozitivni', 'raspodela je savršeno simetrična', 'σ precenjuje rizik velikih gubitaka'], 0, 'Debeli repovi znače više verovatnoće u ekstremima, zbog čega σ potcenjuje rizik.')
  ]),
  stepSection('p2-pokretni', 'Lokalni trend, pokretni prosek i pokretna medijana', null, 'pokretni', [
    q('Za linearni trend SMA sa prozorom k kasni približno…', ['k perioda', '(k − 1)/2 perioda', '1 period', 'ne kasni'], 1, 'Prosek k tačaka linearnog trenda jednak je vrednosti u sredini prozora.'),
    q('Zašto je pokretna medijana otpornija na pojedinačne skokove?', ['Koristi duži prozor', 'Zavisi od rasporeda, a ne od veličine ekstremne vrednosti', 'Koristi buduće vrednosti', 'Uvek je manja od proseka'], 1, 'Dok je manje od pola prozora zahvaćeno, ekstrem ne menja medijanu.')
  ]),
  stepSection('p2-korelacija', 'Korelacija, korelaciona matrica i autokorelacija', null, ['korelacija', 'acf'], [
    q('Spirmanov koeficijent meri…', ['samo linearnu vezu', 'monotonu vezu na osnovu rangova', 'uzročnost', 'autokorelaciju'], 1, 'Spirman je Pirson na rangovima, pa hvata svaku monotonu vezu.'),
    q('ACF ima izražene vrhove na kašnjenjima 12, 24, 36. Na šta to ukazuje?', ['Na šum', 'Na sezonalnost sa periodom 12', 'Na outlier', 'Na negativnu korelaciju'], 1, 'Ponavljanje na višekratnicima istog kašnjenja je znak sezonalnosti.'),
    q('Zašto korelaciju dve akcije računamo na prinosima, a ne na cenama?', ['Prinosi su veći', 'Nivoi sa trendom daju lažno visoku korelaciju', 'Cene nisu dostupne', 'Tako zahteva Pirson'], 1, 'Dva nezavisna rastuća trenda imaju visoku korelaciju nivoa.')
  ]),
  stepSection('p2-python', 'Python osnove i preuzimanje podataka za analizu', null, 'nvdaPet', []),
  stepSection('p2-hipoteze', 'Testiranje hipoteza, p-vrednost i t-test', null, ['novcic', 'tTest'], []),
  stepSection('p2-regresija', 'Linearna regresija, beta i mere greške modela', null, 'regresija5', []),
  stepSection('p2-rizik', 'Pad od vrha, VaR i statistički profil', null, 'padVaR', [])
];

/* ===== Pretprocesiranje ===== */
const pretprocesiranjeSections = [
  stepSection('p3-tipovi', 'Tipovi podataka i kodiranje kategorija', null, 'kodiranje', []),
  stepSection('p3-nedostajuci', 'Nedostajuće vrednosti i popunjavanje', null, ['nedostajuci', 'popuneSpy'], [
    q('Nedostaju cene upravo u danima velikih padova (npr. prekid trgovanja). Koji je mehanizam?', ['MCAR', 'MAR', 'MNAR', 'Nije nedostajanje'], 2, 'Nedostajanje zavisi od same (neopažene) vrednosti.'),
    q('Koja metoda popunjavanja je dozvoljena u istorijskoj simulaciji odluka?', ['Linearna interpolacija', 'Backward fill', 'Forward fill', 'Prosek cele serije'], 2, 'Samo forward fill koristi isključivo informacije dostupne do trenutka t.'),
    q('Sektor kompanije (IT, energija, banke) treba kodirati…', ['label encoding 1, 2, 3', 'one-hot kolonama 0/1', 'min-maks normalizacijom', 'nije potrebno'], 1, 'Nominalna promenljiva nema redosled.')
  ]),
  stepSection('p3-outlieri', 'Detekcija i tretman ekstremnih vrednosti', null, ['outlieri', 'outlieriSpy'], [
    q('Zašto z-skor može da propusti outlier u malom uzorku?', ['Jer koristi medijanu', 'Jer ekstrem povećava s i sam sebe „maskira”', 'Jer ne radi sa negativnim brojevima', 'Jer zahteva n > 1000'], 1, 'Sredina i s su pod uticajem ekstrema.'),
    q('Šta je winsorizacija?', ['Brisanje outliera', 'Ograničavanje repova na unapred zadate granice', 'Log transformacija', 'Standardizacija'], 1, 'Vrednosti izvan granica zamenjuju se samim granicama.')
  ]),
  stepSection('p3-skaliranje', 'Normalizacija, standardizacija i curenje podataka', null, 'skaliranje', [
    q('Na kom skupu se računaju μ i σ za standardizaciju?', ['Na celom skupu', 'Samo na treningu', 'Samo na testu', 'Na validaciji'], 1, 'Parametri transformacije su deo modela i uče se samo na treningu.'),
    q('Min-maks skalirana test vrednost iznosi 1,25. Šta to znači?', ['Greška u kodu', 'Vrednost je iznad maksimuma iz treninga', 'Vrednost je negativna', 'Treba ponovo skalirati na celom skupu'], 1, 'Nova vrednost je izvan opsega na kome je transformacija naučena.')
  ]),
  stepSection('p3-agregacija', 'Agregacija podataka u vremenu i agregacija atributa', null, ['resampleSpy', 'kriterijumi4'], []),
  stepSection('p3-pca', 'Korelisani atributi i redukcija dimenzionalnosti (PCA)', null, ['pca', 'pcaOhlcv'], [
    q('Šta je prva glavna komponenta?', ['Atribut sa najvećom sredinom', 'Pravac najveće varijanse podataka', 'Najkorelisaniji atribut sa izlazom', 'Prvi atribut u tabeli'], 1, 'PC1 maksimizuje varijansu projekcije.'),
    q('Zašto se atributi standardizuju pre PCA?', ['Da budu normalni', 'Da atribut u većim jedinicama ne dominira komponentama', 'Da se ukloni korelacija', 'Nije potrebno'], 1, 'PCA nad kovarijansom zavisi od skale.')
  ]),
  stepSection('p3-redosled', 'Redosled koraka pretprocesiranja', null, [], [])
];

/* ===== FOREX i platforme ===== */
const forexSections = [
  stepSection('p5-forex', 'FOREX, valutni par, Bid i Ask, spred, pip, lot i leveridž', null, 'forex', [
    q('Po kojoj ceni se otvara BUY pozicija?', ['Bid', 'Ask', 'Srednjoj', 'Ceni zatvaranja dana'], 1, 'Kupujete od brokera po Ask ceni.'),
    q('Koliko vredi 1 pip za 1 lot EUR/USD?', ['1 USD', '10 USD', '100 USD', 'Zavisi od leveridža'], 1, '100.000 · 0,0001 = 10 USD; leveridž ne menja vrednost pipa.'),
    q('Leveridž 1:50 u odnosu na 1:10 pri istoj poziciji…', ['povećava vrednost pipa', 'smanjuje potrebnu marginu', 'smanjuje spred', 'povećava profit'], 1, 'Margina = nominalna vrednost / X.')
  ]),
  stepSection('p5-nalozi', 'Platforma za trgovanje i vrste naloga', null, 'nalozi', [
    q('Želite da kupite tek ako cena probije otpor iznad tekuće cene. Koji nalog?', ['Buy Limit', 'Buy Stop', 'Sell Limit', 'Sell Stop'], 1, 'Buy Stop se postavlja iznad tekuće cene i aktivira na proboju.'),
    q('Zašto SL ne garantuje tačan gubitak?', ['Zbog leveridža', 'Zbog jaza i proklizavanja pri izvršenju', 'Zbog spreda na ulazu', 'Garantuje uvek'], 1, 'Izvršava se po prvoj dostupnoj ceni posle aktiviranja.')
  ])
];

/* ===== Algoritamsko trgovanje ===== */
const algoritamskoSections = [
  stepSection('p6-automat', 'Od ideje do automatskog pravila', null, 'automat', [
    q('Koji podatak tekućeg (nezavršenog) bara sme da koristi pravilo koje se proverava na početku bara?', ['Close', 'High', 'Open', 'Low'], 2, 'Samo otvaranje je poznato na početku bara.'),
    q('Čemu služi promenljiva stanja „Pozicija”?', ['Za izračunavanje profita', 'Da strategija ne otvori novu poziciju dok postoji otvorena', 'Za crtanje grafikona', 'Za izbor instrumenta'], 1, 'Stanje automata određuje koja se pravila proveravaju.'),
    q('Šta od navedenog NIJE obavezni deo pravila trgovanja?', ['Uslov ulaza', 'Uslov izlaza', 'Programski jezik platforme', 'Veličina pozicije'], 2, 'Pravilo je nezavisno od jezika u kome se implementira.')
  ]),
  stepSection('p6-testiranje', 'Testiranje strategije na istorijskim podacima i model izvršenja', null, 'izvrsenje', [
    q('TP i SL su dodirnuti u istom baru, putanja nije poznata. Koja pretpostavka je konzervativna?', ['Prvo TP', 'Prvo SL', 'Nijedan', 'Prosek'], 1, 'Pretpostavka gubitka ne precenjuje strategiju.'),
    q('Model „samo cene otvaranja” je korektan kada…', ['pravilo koristi High tekućeg bara', 'pravilo odlučuje na otvaranju bara i nema unutarbarnih izlaza', 'je spred nula', 'uvek'], 1, 'Tada unutarbarna putanja ne utiče na odluke.')
  ]),
  stepSection('p6-mql4-osnove', 'MetaTrader 4 i MQL4, nizovi cena, indeksi i Point', null, [], []),
  stepSection('p6-mql4-indikatori', 'Indikatori u MQL4, visina tela, senke, strelice, doji i marubozu', null, 'mql4Sveca', []),
  stepSection('p6-mql4-ekspert', 'Ekspert savetnik (Expert Advisor), nalozi i jedna otvorena pozicija', null, [], []),
  stepSection('p6-mql4-test', 'Strategy Tester i optimizacija parametara u MetaTrader-u', null, [], [])
];

/* ===== Candlestick obrasci ===== */
const sveceSections = [
  stepSection('2-1/c1', 'Trend, swing tačke i vremenski okvir', null, 'swing', [
    q('Vrh se priznaje kada su dve sveće levo i dve sveće desno od njega niže. Kada se taj vrh može koristiti u pravilu trgovanja?', ['Na zatvaranju sveće vrha', 'Na zatvaranju prve sveće posle vrha', 'Na zatvaranju druge sveće posle vrha', 'Tek kada cena probije vrh'], 2, 'Pravilo traži dve završene sveće sa desne strane, pa je vrh poznat tek dve sveće posle svog datuma.'),
    q('Koji niz opisuje uzlaznu strukturu?', ['Vrhovi 100, 108 i 114, dna 93, 99 i 105', 'Vrhovi 100, 108 i 114, dna 99, 96 i 93', 'Vrhovi 114, 108 i 100, dna 105, 99 i 93', 'Vrhovi 100, 100 i 100, dna 90, 90 i 90'], 0, 'I vrhovi i dna uzastopno rastu. U drugom nizu vrhovi rastu, a dna padaju, pa je to širenje raspona.'),
    q('Nedeljni trend je rastući, a satni grafikon pokazuje pad od nekoliko sati. Šta je najbolje tumačenje?', ['Trend se promenio, pa treba prodati', 'Satni pad je verovatno korekcija koju treba pratiti do poslednjeg dna višeg okvira', 'Satni grafikon je uvek važniji', 'Vremenski okviri nisu povezani'], 1, 'Smer se čita na višem okviru, a niži služi za izbor trenutka ulaza.')
  ]),
  stepSection('2-1/c2', 'Podrška, otpor i proboj', null, 'proboj', [
    q('Zona otpora je od 104 do 105, a pravilo traži dnevno zatvaranje iznad 105. Maksimum dana je 106, a zatvaranje 103. Kako se dan klasifikuje?', ['Potvrđen proboj', 'Pokušaj proboja bez ispunjenog uslova', 'Potvrđen test podrške', 'Početak novog trenda'], 1, 'Maksimum je prešao zonu, ali zatvaranje nije ispunilo unapred zadat uslov.'),
    q('Koji postupak najviše smanjuje naknadno prilagođavanje zone podacima?', ['Pomeranje zone posle svakog proboja', 'Crtanje zone tek posle više meseci', 'Zapisivanje zone i uslova proboja pre naredne sveće', 'Brisanje zona koje nisu uspele'], 2, 'Unapred zapisano pravilo zadržava i neuspele proboje, pa procena ostaje poštena.'),
    q('Dan proboja ima obim 1,8 miliona akcija, a prosek prethodnih 20 dana iznosi 0,9 miliona. Koliki je relativni obim?', ['0,5', '0,9', '1,8', '2,0'], 3, 'Relativni obim je 1,8 / 0,9 = 2,0, dakle dvostruko više od proseka.')
  ]),
  stepSection('p7-anatomija', 'Anatomija sveće i jednosvećni obrasci', null, 'svece', [
    q('Za sveću važi O = C = H i H > L. Koja je to sveća?', ['Gravestone doji', 'Dragonfly doji', 'Beli marubozu', 'Four-price doji'], 1, 'Cena je trgovana samo ispod otvaranja i vratila se do njega, pa sveća ima samo dugu donju senku.'),
    q('Po čemu se razlikuju hammer i hanging man?', ['Po obliku', 'Po boji tela', 'Po trendu pre sveće', 'Po obimu'], 2, 'Oblik je isti, a ime i značenje zavise od toga da li je sveći prethodio pad ili rast.'),
    q('Šta važi za beli marubozu?', ['O = H i C = L', 'O = L i C = H', 'O = C', 'H = L'], 1, 'Rastuća sveća bez senki otvara se na minimumu i zatvara na maksimumu.')
  ]),
  stepSection('2-3/c2', 'Obrasci od dve sveće i potvrda', null, 'potvrda', [
    q('Šta telo nove sveće mora da obuhvati kod rastućeg engulfing obrasca?', ['Telo prethodne sveće', 'Sve senke prethodne sveće', 'Prethodni mesečni maksimum', 'Raspon poslednjih pet sveća'], 0, 'Engulfing se definiše preko tela, a senke mogu izlaziti izvan njega.'),
    q('Šta doji pouzdano govori?', ['Da će naredna sveća rasti', 'Da su otvaranje i zatvaranje blizu', 'Da je obim nizak', 'Da je počeo silazni trend'], 1, 'Doji opisuje samo bliskost otvaranja i zatvaranja, a očekivanje se gradi iz konteksta.'),
    q('Ulaz posle potvrde je po 100,5, a na zatvaranju signalne sveće bi bio po 99. Stop je na 95. Za koliko potvrda povećava rizik?', ['Za 0,5', 'Za 1,5', 'Za 4', 'Ne menja ga'], 1, 'Rizik raste sa 99 − 95 = 4 na 100,5 − 95 = 5,5, dakle za 1,5.')
  ]),
  stepSection('2-3/c3', 'Dvostruki vrh i glava i ramena', null, 'formacija', [
    q('Vrhovi su na 110 i 109, linija vrata na 100, a tekuće zatvaranje na 101. Prema pravilu zatvaranja ispod 100 formacija je', ['potvrđena', 'još nepotvrđena', 'već stigla do cilja', 'poništena rastom obima'], 1, 'Granica je 100, a zatvaranje je i dalje iznad nje.'),
    q('Levo rame je na 140, glava na 152, desno rame na 141, a linija vrata na 130. Koliki je projektovani cilj?', ['118', '108', '111', '100'], 1, 'Visina je 152 − 130 = 22, pa je cilj 130 − 22 = 108.'),
    q('Kako se koristi projektovani cilj iz visine formacije?', ['Kao siguran ishod', 'Kao scenario za odnos nagrade i rizika koji se proverava uz naredne zone', 'Kao zamena za stop', 'Kao dokaz da troškovi ne utiču na rezultat'], 1, 'Projekcija je okvir za planiranje, a cena često zastane ranije, na prvoj sledećoj zoni.')
  ]),
  stepSection('2-5/c1', 'Preokret sveću po sveću', null, 'preokret', [
    q('Šta znate u trenutku zatvaranja hammer sveće?', ['Da će naredna sveća rasti', 'Četiri cene sveće, njen oblik i kretanje do tog trenutka', 'Da je nastalo više dno'], 1, 'Naredna sveća i njeno zatvaranje postaju poznati tek kada ih otkrijete.'),
    q('Doji se pojavio posle četiri snažne rastuće sveće. Šta je razumna odluka za postojeću kupovnu poziciju?', ['Odmah otvoriti prodaju', 'Podići stop i sačekati potvrdu', 'Dokupiti jer je trend jak', 'Ukloniti stop'], 1, 'Doji je upozorenje, a preokret potvrđuje tek zatvaranje ispod poslednjeg dna.')
  ]),
  stepSection('p7-skener', 'Skener obrazaca i statistička provera', null, 'skener', [
    q('Obrazac ima prosečan ishod od +4 pipsa, n = 16 i s = 20 pipsa. Da li je efekat pouzdan?', ['Da, jer je pozitivan', 'Ne, jer interval od ±2 standardne greške, oko ±10 pipsa, obuhvata nulu', 'Da, jer je n veće od 10', 'Ne može se reći'], 1, 'Standardna greška je 20 / 4 = 5, pa interval 4 ± 10 obuhvata nulu.'),
    q('Šta je osnova u proveri obrasca?', ['Najbolji pronađeni slučaj', 'Prosečan ishod posle svih barova', 'Ishod posle doji sveće', 'Spred'], 1, 'Ishod posle obrasca poredimo sa ishodom posle bilo kog bara.')
  ]),
  stepSection('p7-vise-sveca', 'Zvezde, tri vojnika i tri vrane, prozori i metode od tri sveće', null, ['zvezdaSvece', 'metodeSvece'], [])
];

/* ===== Oscilatori i presek proseka ===== */
const oscilatoriSections = [
  stepSection('p8-oscilatori', 'Presek pokretnih proseka, Envelope i stohastički oscilator', null, 'oscilatori', [
    q('Zašto BUY presek zahteva uslov i na prethodnom baru?', ['Da bude sporiji', 'Da se detektuje događaj preseka, a ne samo stanje', 'Zbog spreda', 'Nije potrebno'], 1, 'Bez prethodnog bara signal bi se ponavljao na svakom baru trenda.'),
    q('%K = 90 znači…', ['cena je 90% iznad proseka', 'zatvaranje je blizu vrha raspona poslednjih n barova', 'RSI je 90', 'prodaj'], 1, '%K meri položaj zatvaranja u rasponu.'),
    q('Po čemu se Envelope razlikuje od Bollinger traka?', ['Koristi EMA', 'Širina je fiksni procenat, ne zavisi od volatilnosti', 'Nema srednje linije', 'Koristi obim'], 1, 'Bolindžer koristi standardnu devijaciju, Envelope fiksni procenat.')
  ])
];

/* ===== Analiza sentimenta ===== */
const sentimentStep = stepSection('p10-sentiment', 'Merenje sentimenta i kontrarijansko tumačenje', null, 'sentiment', [
  q('Kada je kontrarijansko tumačenje sentimenta najkorisnije?', ['U srednjoj zoni', 'Na ekstremima', 'Uvek', 'Nikada'], 1, 'Informacija je u ekstremima; u sredini nema prednosti.'),
  q('Zašto se put/call odnos uzima sa obrnutim znakom u indeksu optimizma?', ['Jer je uvek negativan', 'Jer veći odnos znači više straha', 'Jer je u procentima', 'Greška'], 1, 'Više put opcija = više zaštite od pada = pesimizam.')
]);

/* ===== Backtest i merenje performansi ===== */
const backtestSections = [
  stepSection('termin-4', 'Hipoteza i pravilo posle pada', null, 'poslePada', [
    q('Posle dana pada naredna sesija u proseku donosi +0,09%, a prosek svih sesija je +0,06%. Šta je potrebno da bi ta razlika postala isplativa strategija?', ['Ništa, pozitivan uslovni prosek je dovoljan', 'Da razlika ostane značajna na uzorku i da posle troškova izdrži poređenje sa kupi i drži', 'Da se prag poveća dok t vrednost ne pređe 1', 'Da se trošak postavi na nulu'], 1, 'Uslovni prosek ne uzima u obzir broj promena pozicije, troškove i dane kada je kapital van tržišta.'),
    q('Zašto pravilo koje je u tržištu samo 10% dana može imati viši Šarpov racio od indeksa, a niži godišnji prinos?', ['Jer se Šarpov racio računa bez troškova', 'Jer retko učešće u tržištu smanjuje volatilnost, pa količnik prinosa i volatilnosti može biti veći iako je ukupan prinos manji', 'Jer indeks nema volatilnost', 'Jer Šarpov racio ne zavisi od prinosa'], 1, 'Manja volatilnost smanjuje imenilac Šarpovog racija, pa se prinos i Šarpov racio uvek čitaju zajedno.'),
    q('Pravilo menja poziciju 120 puta godišnje uz trošak od 0,1% po promeni. Koliko godišnjeg prinosa približno odnosi trošak?', ['0,1 procentni poen', '1,2 procentna poena', '12 procentnih poena', '24 procentna poena'], 2, 'Približan gubitak je 120 · 0,1% = 12 procentnih poena godišnje.')
  ]),
  stepSection('2-5/c3', 'Pretvorite ideju u pravilo i testirajte je', null, 'pravilaTest', [
    q('Signal se računa na zatvaranju dana t. Po kojoj ceni simulator izvršava nalog?', ['Po otvaranju dana t', 'Po maksimumu dana t', 'Po otvaranju dana t + 1', 'Po zatvaranju dana t + 1'], 2, 'Signal je poznat tek na zatvaranju dana t, pa se nalog izvršava na narednom otvaranju.'),
    q('Izabrali ste pravilo na razvojnom periodu, otkrili test, videli da je rezultat slab i zatim promenili prag ulaza. Kakav je sada status test perioda?', ['Ostaje nezavisan test', 'Postao je deo razvojnog perioda, pa je za novu proveru potreban nov, neviđen period', 'Postaje dovoljan ako se smanji trošak', 'Nije važan ako je broj naloga veći od 5'], 1, 'Svako prilagođavanje posle pogleda na test uvodi informacije iz testa u izbor pravila.'),
    q('Koje pravilo pri povećanju troška po nalogu po pravilu gubi više prinosa?', ['Pravilo sa manjim brojem naloga', 'Pravilo sa većim brojem naloga', 'Kupi i drži', 'Trošak jednako utiče na sva pravila'], 1, 'Trošak se naplaćuje pri svakoj promeni pozicije, pa češći ulazi i izlazi nose veći ukupan trošak.')
  ]),
  stepSection('termin-11', 'Od indikatora do pozicije uz funkciju drzi', null, ['btDrzi', 'btPravilo'], [], [],
    () => lk.questions('bt-a', window.lekcijaBacktest.qA)),
  stepSection('p11-merila', 'Merenje performansi i poređenje sa Kupi i drži', null, ['btSpy', 'btGodine', 'btNalozi'], [], [],
    () => lk.questions('bt-b', window.lekcijaBacktest.qB) + renderSveska(11)),
  stepSection('v4-statistika', 'Strategije zasnovane na statistici, devet pravila iz vežbi', null, 'statStrategije', [])
];

/* ===== Strategija i optimizacija ===== */
const optimizacijaSections = [
  stepSection('p12-trenddoji', 'Kompletna strategija „Trend i doji”', null, 'trenddoji', [
    q('Kada strategija „Trend i doji” otvara BUY poziciju?', ['Kada je trend uzlazni i pojavi se doji', 'Kada je trend silazni i pojavi se doji', 'Na svakoj doji sveći', 'Čim SMA poraste'], 1, 'Doji posle silaznog trenda tumači se kao slabljenje pada, pa se otvara kupovna pozicija suprotna trendu.'),
    q('Najbolja kombinacija u izvornom testu imala je profitni faktor 4,2 na 24 naloga. Šta je ispravan zaključak?', ['Strategija je dokazano profitabilna', 'Rezultat je obećavajući, ali nepouzdan, pa je potreban test na novom periodu i drugim parovima', 'Treba odmah povećati veličinu lota', 'Profitni faktor je pogrešno izračunat'], 1, 'Mali broj naloga i hiljade isprobanih kombinacija znače da je deo rezultata verovatno slučajan.')
  ]),
  stepSection('termin-12', 'Mreža parametara i izdvojeni test', null, ['opMapa', 'opProzor', 'opSreca'], [], [],
    () => lk.questions('op-a', window.lekcijaOptimizacija.qA) + renderSveska(12)),
  stepSection('v10-optimizacija2d', 'Optimizacija dva parametra i 2D mape rezultata', null, 'optimizacija2d', [
    q('Zašto biramo polje na platou, a ne izolovan maksimum?', ['Zbog brzine proračuna', 'Jer je stabilna oblast dobrih suseda manje verovatno posledica šuma', 'Jer uvek ima najviše naloga', 'Nema razlike između vrha i platoa'], 1, 'Okolina dobrih rezultata ukazuje na otpornost strategije na male promene tržišta.'),
    q('Kada je dozvoljeno pogledati rezultat na test periodu?', ['Pre izbora parametara', 'Tokom pretrage mreže', 'Tek posle zamrzavanja izabranih parametara', 'Nikada'], 2, 'Ako test utiče na izbor, prestaje da bude nezavisna provera.')
  ]),
  stepSection('2-4/c3', 'Pretraga parametara i provere izbora', null, ['opGenetski', 'opWf'], [], [],
    () => lk.questions('op-b', window.lekcijaOptimizacija.qB)),
  stepSection('p12-s1', 'Presek pokretnih proseka (moving average crossover)', null, ['pocetnaSim_s1', 'pocetnaStvarno_s1'], []),
  stepSection('p12-s2', 'Indeks relativne snage RSI(2) sa filterom trenda', null, ['pocetnaSim_s2', 'pocetnaStvarno_s2'], []),
  stepSection('p12-s3', 'Proboj kanala (Donchian channel breakout)', null, ['pocetnaSim_s3', 'pocetnaStvarno_s3'], []),
  stepSection('p12-s4', 'Apsolutni momentum (time series momentum)', null, ['pocetnaSim_s4', 'pocetnaStvarno_s4'], []),
  stepSection('p12-s5', 'Mape parametara i poređenje četiri strategije', null, 'pocetneStrategije', []),
  stepSection('p12-zakljucak', 'Zaključak optimizacije, trening, test i četiri provere', null, [], [])
];

/* ===== Dokumentacija ===== */
const dokumentacijaSections = [
  stepSection('p13-dokumentacija', 'Struktura dokumentacije strategije', null, 'dokumentacija', [
    q('Koliko najmanje perioda treba da obuhvati test prema uputstvu?', ['50', '100', '500', '10.000'], 2, 'Uputstvo zahteva minimum 500 perioda posle kraja optimizacionog perioda.'),
    q('Po kojim kriterijumima se prikazuje pet najboljih kombinacija u poglavlju o optimizaciji?', ['Samo po profitu', 'Po profitu, profitnom faktoru i najvećem padu u procentima', 'Samo po broju naloga', 'Po veličini spreda'], 1, 'Izveštaj sadrži tri tabele najboljih kombinacija, po profitu, profitnom faktoru i padu u procentima.'),
    q('Isprobano je 100 kombinacija parametara uz osnovni nivo značajnosti α = 0,05. Koliki je Bonferonijev prag za pojedinačnu kombinaciju?', ['0,05', '0,005', '0,0005', '0,5'], 2, 'Po Bonferonijevoj korekciji prag je 0,05 / 100 = 0,0005.')
  ])
];
