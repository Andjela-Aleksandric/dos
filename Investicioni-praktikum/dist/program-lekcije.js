/* Lekcije organizovane po koracima: ideja, pojmovi i formule, primer, isprobaj, praksa i zadatak.
   Programski kod platformi za trgovanje nije deo sadržaja; zadržane su samo ideje i postupci. */

// tekst koraka stiže sa lekcijom, iz lekcije/<id>.js, a ovde ostaju naslov, simulacija i pitanja
const koraci = {};
const stepSection = (sourceKey, title, steps, widget, questions = [], refs = []) => ({sourceKey, title, get steps() { return koraci[sourceKey] || {}; }, widget, questions, refs, text: []});

/* ===== Uvodni čas ===== */
const uvodSections = [
  stepSection('p1-sistem', 'Organizacioni sistem, odluka i vremenski uređeni podaci', null, null, [
    q('Šta je curenje informacija (look-ahead bias)?', ['Gubitak podataka pri prenosu', 'Upotreba podatka koji u trenutku odluke još nije bio dostupan', 'Prevelik broj atributa', 'Greška zaokruživanja'], 1, 'Odluka sme da koristi samo informacije poznate u trenutku kada je donesena.'),
    q('Rast cene privlači nove kupce koji dalje podižu cenu. Kakva je to sprega?', ['Negativna, stabilizujuća', 'Pozitivna, pojačavajuća', 'Nije povratna sprega', 'Spoljni ulaz'], 1, 'Izlaz (rast) pojačava sopstveni uzrok - to je pozitivna povratna sprega.')
  ]),
  stepSection('p1-agregacija', 'Višekriterijumsko odlučivanje i agregacija atributa', null, 'agregacija', [
    q('Koji operator modeluje „neophodan uslov”, odnosno pravilo po kome je alternativa dobra koliko i njen najslabiji kriterijum?', ['Maksimum', 'Minimum', 'Aritmetička sredina', 'Težinska suma'], 1, 'Minimum je nekompenzatoran operator jer jedan slab kriterijum određuje celu ocenu.'),
    q('Po čemu se OWA razlikuje od težinske sume?', ['Ne zahteva normalizaciju', 'Težine se dodeljuju poziciji u sortiranom nizu, ne kriterijumu', 'Uvek daje veću ocenu', 'Radi samo sa dva kriterijuma'], 1, 'OWA prvo sortira vrednosti, pa težine zavise od ranga vrednosti.'),
    q('Zašto se ponekad koristi normalizacija na [0,1; 0,9]?', ['Da bi rezultat bio u procentima', 'Da operatori poput proizvoda ne dobiju čistu nulu', 'Da se uklone outlieri', 'Da se smanji broj atributa'], 1, 'Nula u proizvodu poništava sve ostale kriterijume.')
  ])
];

/* ===== Statistička analiza ===== */
const statistikaSections = [
  stepSection('p2-prinosi', 'Vremenska serija, prost i log-prinos', null, 'prinosi', [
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
    q('Spirmanov koeficijent meri…', ['samo linearnu vezu', 'monotonu vezu na osnovu rangova', 'uzročnost', 'autokorelaciju'], 1, 'Spirman je Pirson na rangovima - hvata svaku monotonu vezu.'),
    q('ACF ima izražene vrhove na kašnjenjima 12, 24, 36. Na šta to ukazuje?', ['Na šum', 'Na sezonalnost sa periodom 12', 'Na outlier', 'Na negativnu korelaciju'], 1, 'Ponavljanje na višekratnicima istog kašnjenja je znak sezonalnosti.'),
    q('Zašto korelaciju dve akcije računamo na prinosima, a ne na cenama?', ['Prinosi su veći', 'Nivoi sa trendom daju lažno visoku korelaciju', 'Cene nisu dostupne', 'Tako zahteva Pirson'], 1, 'Dva nezavisna rastuća trenda imaju visoku korelaciju nivoa.')
  ])
];

/* ===== Pretprocesiranje ===== */
const pretprocesiranjeSections = [
  stepSection('p3-nedostajuci', 'Tipovi podataka, kodiranje kategorija i nedostajuće vrednosti', null, 'nedostajuci', [
    q('Nedostaju cene upravo u danima velikih padova (npr. prekid trgovanja). Koji je mehanizam?', ['MCAR', 'MAR', 'MNAR', 'Nije nedostajanje'], 2, 'Nedostajanje zavisi od same (neopažene) vrednosti.'),
    q('Koja metoda popunjavanja je dozvoljena u istorijskoj simulaciji odluka?', ['Linearna interpolacija', 'Backward fill', 'Forward fill', 'Prosek cele serije'], 2, 'Samo forward fill koristi isključivo informacije dostupne do trenutka t.'),
    q('Sektor kompanije (IT, energija, banke) treba kodirati…', ['label encoding 1, 2, 3', 'one-hot kolonama 0/1', 'min-maks normalizacijom', 'nije potrebno'], 1, 'Nominalna promenljiva nema redosled.')
  ]),
  stepSection('p3-outlieri', 'Detekcija i tretman ekstremnih vrednosti', null, 'outlieri', [
    q('Zašto z-skor može da propusti outlier u malom uzorku?', ['Jer koristi medijanu', 'Jer ekstrem povećava s i sam sebe „maskira”', 'Jer ne radi sa negativnim brojevima', 'Jer zahteva n > 1000'], 1, 'Sredina i s su pod uticajem ekstrema.'),
    q('Šta je winsorizacija?', ['Brisanje outliera', 'Ograničavanje repova na unapred zadate granice', 'Log transformacija', 'Standardizacija'], 1, 'Vrednosti izvan granica zamenjuju se samim granicama.')
  ]),
  stepSection('p3-skaliranje', 'Normalizacija, standardizacija i curenje podataka', null, 'skaliranje', [
    q('Na kom skupu se računaju μ i σ za standardizaciju?', ['Na celom skupu', 'Samo na treningu', 'Samo na testu', 'Na validaciji'], 1, 'Parametri transformacije su deo modela i uče se samo na treningu.'),
    q('Min-maks skalirana test vrednost iznosi 1,25. Šta to znači?', ['Greška u kodu', 'Vrednost je iznad maksimuma iz treninga', 'Vrednost je negativna', 'Treba ponovo skalirati na celom skupu'], 1, 'Nova vrednost je izvan opsega na kome je transformacija naučena.')
  ]),
  stepSection('p3-pca', 'Korelisani atributi i redukcija dimenzionalnosti (PCA)', null, 'pca', [
    q('Šta je prva glavna komponenta?', ['Atribut sa najvećom sredinom', 'Pravac najveće varijanse podataka', 'Najkorelisaniji atribut sa izlazom', 'Prvi atribut u tabeli'], 1, 'PC1 maksimizuje varijansu projekcije.'),
    q('Zašto se atributi standardizuju pre PCA?', ['Da budu normalni', 'Da atribut u većim jedinicama ne dominira komponentama', 'Da se ukloni korelacija', 'Nije potrebno'], 1, 'PCA nad kovarijansom zavisi od skale.')
  ])
];

/* ===== FOREX i platforme ===== */
const forexSections = [
  stepSection('p5-forex', 'FOREX: valutni par, Bid i Ask, spred, pip, lot i leveridž', null, 'forex', [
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
  ])
];

/* ===== Candlestick obrasci ===== */
const sveceSections = [
  stepSection('p7-anatomija', 'Anatomija sveće i jednosvećni obrasci', null, 'svece', [
    q('O = C = H i H > L. Koja je to sveća?', ['Gravestone doji', 'Dragonfly doji', 'White marubozu', 'Four-price doji'], 1, 'Cena je bila samo ispod otvaranja i vratila se - duga donja senka.'),
    q('Hammer i hanging man se razlikuju po…', ['obliku', 'boji tela', 'trendu pre sveće', 'obimu'], 2, 'Isti oblik dobija naziv i značenje prema kontekstu.'),
    q('White marubozu znači…', ['O = H, C = L', 'O = L, C = H', 'O = C', 'H = L'], 1, 'Rastuća sveća otvara se na minimumu i zatvara na maksimumu.')
  ]),
  stepSection('p7-skener', 'Obrasci u nizu, trend od N barova i statistička provera', null, 'skener', [
    q('Obrazac ima prosečan ishod +4 pipsa, n = 16, s = 20 pipsa. Da li je efekat pouzdan?', ['Da, pozitivan je', 'Ne, ±2·SE ≈ ±10 pipsa obuhvata nulu', 'Da, n > 10', 'Ne može se reći'], 1, 'SE = 20/4 = 5; interval 4 ± 10 obuhvata 0.'),
    q('Šta je „osnova” u proveri obrasca?', ['Najbolji slučaj', 'Prosečan ishod posle svih barova', 'Ishod posle doji-ja', 'Spred'], 1, 'Uslovni ishod poredimo sa bezuslovnim.')
  ])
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

/* ===== Merenje performansi ===== */
const performanseSections = [
  stepSection('p11-merila', 'Profit, profitni faktor, uspešnost i drawdown', null, 'performanse', [
    q('Bruto dobit 30.000, bruto gubitak 20.000. Koliki je PF?', ['0,67', '1,5', '10.000', '50'], 1, '30.000 / 20.000 = 1,5.'),
    q('Stanja: 100 → 80 → 150 → 120. Koliki je maks. drawdown %?', ['20%', '46,7%', '30%', '50%'], 0, '100 → 80 je 20%, 150 → 120 je 20%; razlika max − min (70) nije drawdown.'),
    q('Uspešnost 40%, prosečan dobitak 300, prosečan gubitak 150. Očekivanje po nalogu?', ['−30', '+30', '+120', '0'], 1, '0,4·300 − 0,6·150 = 120 − 90 = 30.')
  ])
];

/* ===== Strategije ===== */
const strategijaSections = [
  stepSection('p12-trenddoji', 'Kompletna strategija „Trend i doji”', null, 'trenddoji', [
    q('Kada strategija „Trend i doji” otvara BUY?', ['Kad je trend uzlazni i pojavi se doji', 'Kad je trend silazni i pojavi se doji', 'Na svakom doji-ju', 'Kad SMA raste'], 1, 'Doji posle silaznog trenda tumači se kao kraj pada - pozicija suprotna trendu.'),
    q('Najbolja kombinacija u izvornom testu imala je PF 4,2 na 24 naloga. Šta je ispravan zaključak?', ['Strategija je dokazano profitabilna', 'Rezultat je obećavajući, ali nepouzdan - potreban je test na novom periodu i drugim parovima', 'Treba povećati lot', 'PF je pogrešno izračunat'], 1, 'Mali broj naloga i mnogo isprobanih kombinacija.')
  ])
];

/* V10 / V12 · dopuna lekcije Optimizacija */
const optimizacija2dStep = stepSection('v10-optimizacija2d', 'Optimizacija dva parametra i 2D mape rezultata', null, 'optimizacija2d', [
  q('Zašto biramo polje na „platou”, a ne izolovan maksimum?', ['Zbog brzine', 'Jer je stabilan rezultat manje verovatno posledica šuma', 'Jer ima više naloga', 'Nema razlike'], 1, 'Okolina dobrih rezultata ukazuje na stvarnu, a ne slučajnu zavisnost.'),
  q('Kada je dozvoljeno pogledati rezultat na test periodu?', ['Pre izbora', 'Tokom izbora', 'Tek posle zamrzavanja izabranih parametara', 'Nikada'], 2, 'Inače test postaje deo optimizacije.')
]);

/* ===== Dokumentacija ===== */
const dokumentacijaSections = [
  stepSection('p13-dokumentacija', 'Struktura dokumentacije strategije', null, 'dokumentacija', [
    q('Koliko najmanje perioda treba da obuhvati test prema uputstvu?', ['50', '100', '500', '10.000'], 2, 'Uputstvo traži minimum 500 perioda posle optimizacionog perioda.'),
    q('Po kojim kriterijumima se prikazuje 5 najboljih kombinacija?', ['Samo profit', 'Profit, profitni faktor i drawdown %', 'Broj naloga', 'Spred'], 1, 'Tri tabele - po profitu, PF i drawdown-u %.')
  ])
];
