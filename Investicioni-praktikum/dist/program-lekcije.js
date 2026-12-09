/* Lekcije organizovane po koracima: ideja, pojmovi i formule, primer, isprobaj, praksa i zadatak.
   Programski kod platformi za trgovanje nije deo sadržaja; zadržane su samo ideje i postupci. */

// tekst koraka stiže sa lekcijom, iz lekcije/<id>.js, a ovde ostaju naslov, simulacija i pitanja
const koraci = {};
const stepSection = (sourceKey, title, steps, widget, questions = [], refs = [], kraj = null) => ({sourceKey, title, get steps() { return koraci[sourceKey] || {}; }, widget, questions, refs, kraj, text: []});

/* ===== Uvodni čas ===== */
const uvodSections = [
  stepSection('p1-sistem', 'Organizacioni sistem, odluka i vremenski uređeni podaci', null, [], []),
  stepSection('p1-agregacija', 'Višekriterijumsko odlučivanje i agregacija atributa', null, 'agregacija', [])
];

/* ===== Statistička analiza ===== */
const statistikaSections = [
  stepSection('p2-prinosi', 'Vremenska serija, prost i log-prinos', null, ['logKriva', 'logPrinos'], []),
  stepSection('p2-deskriptiva', 'Sredina, medijana, rasipanje, raspodela i normalnost', null, 'deskriptiva', []),
  stepSection('p2-pokretni', 'Lokalni trend, pokretni prosek i pokretna medijana', null, 'pokretni', []),
  stepSection('p2-korelacija', 'Korelacija, korelaciona matrica i autokorelacija', null, ['korelacija', 'acf'], []),
  stepSection('p2-python', 'Python osnove i preuzimanje podataka za analizu', null, 'nvdaPet', []),
  stepSection('p2-hipoteze', 'Testiranje hipoteza, p-vrednost i t-test', null, ['novcic', 'tTest'], []),
  stepSection('p2-regresija', 'Linearna regresija, beta i mere greške modela', null, 'regresija5', []),
  stepSection('p2-rizik', 'Pad od vrha, VaR i statistički profil', null, 'padVaR', [])
];

/* ===== Pretprocesiranje ===== */
const pretprocesiranjeSections = [
  stepSection('p3-tipovi', 'Tipovi podataka i kodiranje kategorija', null, 'kodiranje', []),
  stepSection('p3-nedostajuci', 'Nedostajuće vrednosti i popunjavanje', null, ['nedostajuci', 'popuneSpy'], []),
  stepSection('p3-outlieri', 'Detekcija i tretman ekstremnih vrednosti', null, ['outlieri', 'outlieriSpy'], []),
  stepSection('p3-skaliranje', 'Normalizacija, standardizacija i curenje podataka', null, 'skaliranje', []),
  stepSection('p3-agregacija', 'Agregacija podataka u vremenu i agregacija atributa', null, ['resampleSpy', 'kriterijumi4'], []),
  stepSection('p3-pca', 'Korelisani atributi i redukcija dimenzionalnosti (PCA)', null, ['pca', 'pcaOhlcv'], []),
  stepSection('p3-redosled', 'Redosled koraka pretprocesiranja', null, [], [])
];

/* ===== FOREX i platforme ===== */
const forexSections = [
  stepSection('p5-forex', 'FOREX, valutni par, Bid i Ask, spred, pip, lot i leveridž', null, 'forex', []),
  stepSection('p5-nalozi', 'Platforma za trgovanje i vrste naloga', null, 'nalozi', [])
];

/* ===== Algoritamsko trgovanje ===== */
const algoritamskoSections = [
  stepSection('p6-automat', 'Od ideje do automatskog pravila', null, 'automat', []),
  stepSection('p6-testiranje', 'Testiranje strategije na istorijskim podacima i model izvršenja', null, 'izvrsenje', []),
  stepSection('p6-mql4-osnove', 'MetaTrader 4 i MQL4, nizovi cena, indeksi i Point', null, 'mql4Indeksi', []),
  stepSection('p6-mql4-indikatori', 'Indikatori u MQL4, visina tela i prepoznavanje doji sveća', null, ['mql4Sveca', 'mql4Skripte1'], []),
  stepSection('p6-mql4-ekspert', 'Ekspert savetnik (Expert Advisor), nalozi i jedna otvorena pozicija', null, ['mql4Tok', 'mql4Skripte2'], []),
  stepSection('p6-mql4-test', 'Strategy Tester i optimizacija parametara u MetaTrader-u', null, [], [])
];

/* ===== Candlestick obrasci ===== */
const sveceSections = [
  stepSection('2-1/c1', 'Trend, swing tačke i vremenski okvir', null, 'swing', []),
  stepSection('2-1/c2', 'Podrška, otpor i proboj', null, 'proboj', []),
  stepSection('p7-anatomija', 'Anatomija sveće i jednosvećni obrasci', null, 'svece', []),
  stepSection('2-3/c2', 'Obrasci od dve sveće i potvrda', null, 'potvrda', []),
  stepSection('2-3/c3', 'Dvostruki vrh i glava i ramena', null, 'formacija', []),
  stepSection('2-5/c1', 'Preokret sveću po sveću', null, 'preokret', []),
  stepSection('p7-skener', 'Skener obrazaca i statistička provera', null, 'skener', []),
  stepSection('p7-vise-sveca', 'Zvezde, tri vojnika i tri vrane, prozori i metode od tri sveće', null, ['zvezdaSvece', 'metodeSvece'], [])
];

/* ===== Oscilatori i presek proseka ===== */
const oscilatoriSections = [
  stepSection('p8-oscilatori', 'Presek pokretnih proseka, Envelope i stohastički oscilator', null, 'oscilatori', [])
];

/* ===== Analiza sentimenta ===== */
const sentimentStep = stepSection('p10-sentiment', 'Merenje sentimenta i kontrarijansko tumačenje', null, 'sentiment', []);

/* ===== Backtest i merenje performansi ===== */
const backtestSections = [
  stepSection('termin-4', 'Hipoteza i pravilo posle pada', null, 'poslePada', []),
  stepSection('2-5/c3', 'Pretvorite ideju u pravilo i testirajte je', null, 'pravilaTest', []),
  stepSection('termin-11', 'Od indikatora do pozicije uz funkciju drzi', null, ['btDrzi', 'btPravilo'], [], [],
    () => lk.questions('bt-a', window.lekcijaBacktest.qA)),
  stepSection('p11-merila', 'Merenje performansi i poređenje sa Kupi i drži', null, ['btSpy', 'btGodine', 'btNalozi'], [], [],
    () => lk.questions('bt-b', window.lekcijaBacktest.qB) + renderSveska(11)),
  stepSection('v4-statistika', 'Strategije zasnovane na statistici, devet pravila', null, 'statStrategije', [])
];

/* ===== Strategija i optimizacija ===== */
const optimizacijaSections = [
  stepSection('p12-trenddoji', 'Kompletna strategija Trend i doji', null, 'trenddoji', []),
  stepSection('termin-12', 'Mreža parametara i izdvojeni test', null, ['opMapa', 'opProzor', 'opSreca'], [], [],
    () => lk.questions('op-a', window.lekcijaOptimizacija.qA) + renderSveska(12)),
  stepSection('v10-optimizacija2d', 'Optimizacija dva parametra i 2D mape rezultata', null, 'optimizacija2d', []),
  stepSection('2-4/c3', 'Pretraga parametara i provere izbora', null, ['opGenetski', 'opWf'], [], [],
    () => lk.questions('op-b', window.lekcijaOptimizacija.qB)),
  stepSection('p12-s1', 'Presek pokretnih proseka', null, ['pocetnaSim_s1', 'pocetnaStvarno_s1'], []),
  stepSection('p12-s2', 'Indeks relativne snage RSI(2) sa filterom trenda', null, ['pocetnaSim_s2', 'pocetnaStvarno_s2'], []),
  stepSection('p12-s3', 'Proboj Donchianovog kanala', null, ['pocetnaSim_s3', 'pocetnaStvarno_s3'], []),
  stepSection('p12-s4', 'Apsolutni momentum', null, ['pocetnaSim_s4', 'pocetnaStvarno_s4'], []),
  stepSection('p12-s5', 'Mape parametara i poređenje četiri strategije', null, 'pocetneStrategije', []),
  stepSection('p12-zakljucak', 'Zaključak optimizacije, trening, test i četiri provere', null, [], [])
];

/* ===== Dokumentacija ===== */
const dokumentacijaSections = [
  stepSection('p13-dokumentacija', 'Struktura dokumentacije strategije', null, 'dokumentacija', [])
];
