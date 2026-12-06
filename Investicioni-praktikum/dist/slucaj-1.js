/* Slučajevi iz prakse, prvi deo: podaci, statistika, pretprocesiranje, tržišta, sveće i indikatori. */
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
    greska: {naslov: 'Odluka na osnovu trenutnog stanja', tekst: 'Menadžer ne računa porudžbine koje su već na putu, pa naručuje dva puta za isti manjak. Zalihe zato osciluju između 260 i 640 komada.'},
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
      opis: 'Težinska suma blago favorizuje akciju A, a minimum otkriva da A ima kritičnu slabost.'
    },
    greska: {naslov: 'Kompenzacija tamo gde ona nema smisla', tekst: 'Težinska suma dozvoljava da visok prinos nadoknadi gotovo nultu likvidnost, pa bira akciju koju možda nećete moći da prodate kada vam zatreba.'},
    ispravno: {naslov: 'Likvidnost kao neophodan uslov', tekst: 'Kriterijum bez koga ulaganje nema smisla tretira se kao uslov, operatorom minimuma ili pragom, a tek zatim se ostale osobine kombinuju kompenzatorno.'},
    pouka: 'Pre izbora operatora zapitajte se da li dobra ocena jednog kriterijuma zaista može da nadoknadi lošu ocenu drugog.'
  },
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
  },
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
    greska: {naslov: 'Popuna koja koristi budući podatak', tekst: 'Vrednost za utorak izračunata je iz cene u sredu, pa signal u utorak već „zna“ smer kretanja.'},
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
    greska: {naslov: 'Atributi u različitim jedinicama', tekst: 'Varijansa obima u komadima je milionima puta veća od varijanse prinosa, pa PCA „otkriva“ samo obim.'},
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
  },
  'trzista-vreme': {
    naslov: 'Ponuda koja samo izgleda veća',
    situacija: 'Kupac nudi 100.000 dinara danas ili 120.000 dinara za tri godine, a vi biste novac mogli da uložite uz prinos od 10% godišnje.',
    vizual: {
      tip: 'stubovi', jedinica: 'din',
      stavke: [
        {oznaka: 'Ponuda A danas', vrednost: 100000, uloga: 'osnova'},
        {oznaka: 'Ponuda B nominalno', vrednost: 120000, uloga: 'greska'},
        {oznaka: 'Ponuda B danas (PV)', vrednost: 90158, uloga: 'ispravno'}
      ],
      opis: 'Sadašnja vrednost buduće isplate iznosi 120.000 / 1,1³ ≈ 90.158 dinara.'
    },
    greska: {naslov: 'Poređenje nominalnih iznosa', tekst: 'Iznosi koji dospevaju u različitim trenucima porede se direktno, pa veći broj deluje kao bolja ponuda.'},
    ispravno: {naslov: 'Svođenje na isti trenutak', tekst: 'Buduća isplata se diskontuje zahtevanim prinosom, pa se vidi da je današnjih 100.000 vrednije za skoro 10.000 dinara.'},
    pouka: 'Novac iz različitih trenutaka poredite tek kada ga svedete na isti trenutak.'
  },
  'trzista-nalozi': {
    naslov: 'Veliki tržišni nalog u plitkoj knjizi',
    situacija: 'Želite da kupite 500 akcija manje likvidne kompanije. Na najboljoj ceni od 1.000 dinara nudi se samo 200 akcija.',
    vizual: {
      tip: 'stubovi', jedinica: 'din proklizavanja',
      stavke: [
        {oznaka: 'Jedan tržišni nalog za 500', vrednost: 2500, uloga: 'greska'},
        {oznaka: 'Limitirani nalozi u delovima', vrednost: 500, uloga: 'ispravno'}
      ],
      opis: 'Ukupan trošak u odnosu na kupovinu po najboljoj ceni.'
    },
    greska: {naslov: 'Pretpostavka da je cena ona sa ekrana', tekst: 'Tržišni nalog troši tri nivoa knjige i kupuje po prosečnoj ceni od 1.005 dinara, pa je trošak 2.500 dinara veći od očekivanog.'},
    ispravno: {naslov: 'Provera dubine i deljenje naloga', tekst: 'Pre slanja se proveri koliko akcija ima na svakom nivou, a veća kupovina se izvršava limitiranim nalozima u nekoliko delova.'},
    pouka: 'Cena na ekranu važi samo za količinu koja je na tom nivou ponuđena.'
  },
  'trzista-ucesnici': {
    naslov: 'Dobra akcija, loš kurs',
    situacija: 'Kupili ste američku akciju koja je za godinu dana porasla 12%, ali je dolar u istom periodu oslabio prema dinaru za 8%.',
    vizual: {
      tip: 'stubovi', jedinica: '%',
      stavke: [
        {oznaka: 'Prinos u dolarima', vrednost: 12, uloga: 'greska'},
        {oznaka: 'Promena kursa', vrednost: -8, uloga: 'osnova'},
        {oznaka: 'Prinos u dinarima', vrednost: 3.04, uloga: 'ispravno'}
      ],
      opis: 'Ukupni prinos domaćeg ulagača je (1,12 · 0,92) − 1 ≈ 3,04%.'
    },
    greska: {naslov: 'Prinos u valuti hartije', tekst: 'Rezultat se ocenjuje samo prema promeni cene na stranoj berzi, kao da kurs ne postoji.'},
    ispravno: {naslov: 'Prinos u valuti u kojoj trošite', tekst: 'Prinos se preračunava u domaću valutu množenjem faktora rasta cene i kursa, a devizni rizik se po potrebi štiti.'},
    pouka: 'Strano ulaganje nosi dva rizika, rizik hartije i rizik kursa, i oba utiču na vaš stvarni rezultat.'
  },
  'trzista-monetarno': {
    naslov: 'Duga obveznica pred rast kamata',
    situacija: 'Investitor bira između dvogodišnje i desetogodišnje obveznice, a centralna banka najavljuje povećanje referentne stope.',
    vizual: {
      tip: 'stubovi', jedinica: '% promene cene pri +1 p.p.',
      stavke: [
        {oznaka: 'Obveznica 10 godina (D* ≈ 8)', vrednost: -8, uloga: 'greska'},
        {oznaka: 'Obveznica 2 godine (D* ≈ 1,9)', vrednost: -1.9, uloga: 'ispravno'}
      ],
      opis: 'Približna promena cene je −D* · Δy, pa duža obveznica gubi znatno više.'
    },
    greska: {naslov: 'Izbor samo po višem kuponu', tekst: 'Duža obveznica ima nešto viši kupon, ali je zbog dugog trajanja mnogo osetljivija na rast kamatnih stopa.'},
    ispravno: {naslov: 'Izbor uz proveru trajanja', tekst: 'Uz prinos se računa modifikovano trajanje i procenjuje gubitak pri očekivanoj promeni stopa.'},
    pouka: 'Trajanje pretvara očekivanje o kamatama u procenu gubitka ili dobitka cene.'
  },
  'p5-forex': {
    naslov: 'Pozicija otvorena „do kraja margine“',
    situacija: 'Na računu od 5.000 USD, uz leveridž 1:200 koji nude pojedini brokeri van EU, trgovac otvara 5 lotova EUR/USD, jer potrebna margina od oko 2.700 USD staje u račun.',
    vizual: {
      tip: 'stubovi', jedinica: 'USD gubitka pri padu od 100 pipsa',
      stavke: [
        {oznaka: '5 lotova', vrednost: -5000, uloga: 'greska'},
        {oznaka: '0,5 lota', vrednost: -500, uloga: 'ispravno'}
      ],
      opis: 'Pri 5 lotova jedan pips vredi 50 USD, pa bi pad od 100 pipsa odneo ceo račun, a broker poziciju prinudno zatvara i ranije, kada nivo margine padne ispod praga.'
    },
    greska: {naslov: 'Veličina prema raspoloživoj margini', tekst: 'Leveridž se tumači kao preporuka, pa pomeranje kursa manje od 1% briše veći deo računa i dovodi do prinudnog zatvaranja pozicije.'},
    ispravno: {naslov: 'Veličina prema riziku', tekst: 'Najpre se odredi koliki gubitak je prihvatljiv, na primer 2% računa, i rastojanje do stopa, pa se iz toga izračuna broj lotova.'},
    pouka: 'Leveridž određuje koliko kapitala je vezano, a veličina pozicije određuje koliki je rizik.'
  },
  'p5-nalozi': {
    naslov: 'Stop gubitka preko vikenda',
    situacija: 'Imate kupljenu poziciju sa Sell Stop nalogom na 1,0800. Tržište se u petak zatvara na 1,0830, a u ponedeljak otvara na 1,0770.',
    vizual: {
      tip: 'linije', jedinica: 'EUR/USD', x: ['čet', 'pet', 'pet', 'pon', 'pon', 'pon'],
      serije: [{ime: 'Bid cena', uloga: 'osnova', vrednosti: [1.085, 1.084, 1.083, 1.077, 1.0765, 1.078]}],
      nivoi: [{y: 1.08, tekst: 'Sell Stop 1,0800', uloga: 'greska'}],
      oznake: [{i: 3, serija: 0, tekst: 'izvršenje 1,0770', uloga: 'ispravno'}],
      opis: 'Cena preskače nivo naloga, pa se nalog izvršava po prvoj dostupnoj ceni.'
    },
    greska: {naslov: 'Stop kao garancija', tekst: 'Planirani gubitak od 30 pipsa smatra se najvećim mogućim, pa je pozicija prevelika za stvarni rizik.'},
    ispravno: {naslov: 'Plan i za jaz', tekst: 'Veličina pozicije se proverava i za scenario jaza, na primer dvostrukog rastojanja do stopa, a pred važne događaje pozicija se smanjuje.'},
    pouka: 'Stop nalog ograničava gubitak u normalnim uslovima, a jaz cene može ga udvostručiti.'
  },
  '2-1/c1': {
    naslov: 'Prodaja protiv dnevnog trenda',
    situacija: 'Na satnom grafikonu cena pada nekoliko sati zaredom, pa trgovac prodaje, iako je dnevni trend jasno rastući.',
    vizual: {
      tip: 'linije', jedinica: 'cena', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [{ime: 'Dnevna cena zatvaranja', uloga: 'osnova', vrednosti: [92, 95, 98, 101, 105, 103, 100, 97, 99, 102, 106, 109]}],
      oznake: [
        {i: 7, serija: 0, tekst: 'prodaja na korekciji', uloga: 'greska'},
        {i: 8, serija: 0, tekst: 'kupovina uz trend', uloga: 'ispravno'}
      ],
      opis: 'Korekcija na nižem okviru završila se iznad prethodnog dna, pa se rastući trend nastavio.'
    },
    greska: {naslov: 'Odluka samo na nižem okviru', tekst: 'Kratkoročni pad tumači se kao promena trenda, pa se prodaje na dnu korekcije.'},
    ispravno: {naslov: 'Smer sa višeg, ulaz sa nižeg okvira', tekst: 'Smer se određuje na dnevnom grafikonu, a satni služi da se nađe trenutak kada se korekcija završava, uz stop ispod poslednjeg dna.'},
    pouka: 'Trend je pitanje vremenskog okvira, pa uvek proverite da li trgujete sa glavnim tokom ili protiv njega.'
  },
  'p7-anatomija': {
    naslov: '„Hammer“ na pogrešnom mestu',
    situacija: 'Posle četiri rastuće sveće pojavljuje se sveća sa malim telom pri vrhu i dugom donjom senkom, pa je početnik prepoznaje kao bikovski hammer.',
    vizual: {
      tip: 'svece', jedinica: 'cena',
      svece: [[50, 52, 49.5, 51.8], [51.8, 54, 51.5, 53.6], [53.6, 56, 53.2, 55.7], [55.7, 58, 55.4, 57.5], [57.5, 58.2, 54.5, 57.9], [57.9, 58.1, 55, 55.4], [55.4, 55.8, 52.5, 53], [53, 53.4, 50.8, 51.2]],
      oznake: [{i: 4, tekst: 'kupovina na „hammer-u“', uloga: 'greska'}],
      opis: 'Isti oblik posle rasta naziva se hanging man i upozorava na slabljenje kupaca.'
    },
    greska: {naslov: 'Obrazac bez konteksta', tekst: 'Oblik sveće se tumači isto bez obzira na prethodni trend, pa se kupuje na vrhu, neposredno pre pada.'},
    ispravno: {naslov: 'Oblik plus položaj u trendu', tekst: 'Hammer ima bikovsko značenje posle pada. Posle rasta isti oblik je upozorenje, a odluka se donosi tek uz potvrdu naredne sveće.'},
    pouka: 'Sveća ne govori ništa sama po sebi, već tek u odnosu na trend i nivoe na kojima se pojavila.'
  },
  '2-3/c2': {
    naslov: 'Engulfing usred bočnog kretanja',
    situacija: 'Cena se nedeljama kreće oko 100 bez jasnog smera. Pojavljuje se bikovski engulfing i trgovac odmah kupuje.',
    vizual: {
      tip: 'svece', jedinica: 'cena',
      svece: [[100, 101.5, 99, 100.8], [100.8, 101.2, 99.2, 99.5], [99.5, 100.6, 98.8, 100.2], [100.4, 100.9, 99.1, 99.4], [99.2, 101.6, 99, 101.3], [101.3, 101.5, 99.6, 99.9], [99.9, 100.4, 98.6, 98.9], [98.9, 99.8, 98.4, 99.5]],
      nivoi: [{y: 101.6, tekst: 'potvrda iznad 101,6', uloga: 'ispravno'}],
      oznake: [{i: 4, tekst: 'ulaz bez potvrde', uloga: 'greska'}],
      opis: 'Posle obrasca cena se vratila u raspon, a zatvaranje iznad maksimuma obrasca nikada nije usledilo.'
    },
    greska: {naslov: 'Obrazac bez prethodnog trenda', tekst: 'Engulfing je obrazac preokreta, a u bočnom kretanju nema šta da se preokrene, pa je signal gotovo nasumičan.'},
    ispravno: {naslov: 'Kontekst i potvrda', tekst: 'Obrazac se koristi posle jasnog pada ili na podršci, a ulaz se čeka do zatvaranja iznad maksimuma obrasca.'},
    pouka: 'Obrazci preokreta imaju smisla samo tamo gde postoji trend koji može da se preokrene.'
  },
  'p7-skener': {
    naslov: 'Zaključak na dvanaest slučajeva',
    situacija: 'Skener je pronašao 12 doji sveća posle tri opadajuća bara, a prosečna promena posle njih je +9 pipsa, pa trgovac zaključuje da je našao prednost.',
    vizual: {
      tip: 'stubovi', jedinica: 'pips za 5 barova',
      stavke: [
        {oznaka: 'Obrazac · 12 slučajeva', vrednost: 9, uloga: 'greska'},
        {oznaka: 'Obrazac · 400 slučajeva', vrednost: 1.2, uloga: 'ispravno'},
        {oznaka: 'Svi barovi', vrednost: 0.5, uloga: 'osnova'}
      ],
      opis: 'Na većem uzorku prosečan ishod obrasca gotovo se izjednačava sa prosekom svih barova.'
    },
    greska: {naslov: 'Prosek bez nesigurnosti', tekst: 'Uz standardnu devijaciju od 30 pipsa, standardna greška za 12 slučajeva iznosi oko 8,7 pipsa, pa je +9 sasvim moguće i kod nasumičnog obrasca.'},
    ispravno: {naslov: 'Veći uzorak i interval', tekst: 'Obrazac se proverava na dužoj istoriji i više instrumenata, a prosek se poredi sa osnovom uz interval od dve standardne greške.'},
    pouka: 'Mali uzorak lako proizvodi ubedljive proseke, pa uvek gledajte broj slučajeva i interval nesigurnosti.'
  },
  '2-1/c2': {
    naslov: 'Kupovina na prvom dodiru otpora',
    situacija: 'Otpor na 200 testiran je nekoliko puta. Čim maksimum dana pređe 200, trgovac kupuje, a cena se isti dan vraća ispod nivoa.',
    vizual: {
      tip: 'linije', jedinica: 'din', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', '', '13', ''],
      serije: [{ime: 'Cena', uloga: 'osnova', vrednosti: [190, 196, 199, 196, 201, 197, 193, 195, 199, 206, 203, 201, 207, 211]}],
      nivoi: [{y: 200, tekst: 'otpor 200'}],
      oznake: [
        {i: 4, serija: 0, tekst: 'ulaz na dodir', uloga: 'greska'},
        {i: 9, serija: 0, tekst: 'ulaz posle zatvaranja i obima', uloga: 'ispravno'}
      ],
      opis: 'Prvi proboj bio je lažan, a drugi je potvrđen zatvaranjem, obimom i testom starog otpora kao podrške.'
    },
    greska: {naslov: 'Dodir umesto potvrde', tekst: 'Kratak prelazak nivoa aktivira stop naloge i naloge za ulaz, a zatim se cena vraća, pa kupac ostaje u gubitku.'},
    ispravno: {naslov: 'Unapred definisana potvrda', tekst: 'Proboj se prihvata tek uz zatvaranje iznad nivoa, uz minimalno odstupanje ili veći obim, a stop se postavlja ispod nivoa.'},
    pouka: 'Lažnih proboja uvek ima, pa pravilo mora da definiše potvrdu i nivo na kome je ideja pogrešna.'
  },
  '2-3/c3': {
    naslov: 'Dvostruki vrh koji to nije bio',
    situacija: 'Cena dva puta dođe do 135, pa trgovac prodaje na drugom vrhu, očekujući pad, iako cena nije probila liniju vrata na 126.',
    vizual: {
      tip: 'linije', jedinica: 'cena', xIme: 'Nedelja', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [{ime: 'Cena', uloga: 'osnova', vrednosti: [120, 128, 135, 130, 126, 131, 135, 132, 129, 133, 138, 143]}],
      nivoi: [{y: 126, tekst: 'linija vrata 126', uloga: 'ispravno'}],
      oznake: [{i: 6, serija: 0, tekst: 'prodaja na drugom vrhu', uloga: 'greska'}],
      opis: 'Bez zatvaranja ispod linije vrata formacija nije potvrđena, a rastući trend se nastavio.'
    },
    greska: {naslov: 'Prodaja pre potvrde', tekst: 'Dva slična vrha proglašena su formacijom preokreta, iako je to bila samo konsolidacija unutar trenda.'},
    ispravno: {naslov: 'Čekanje proboja linije vrata', tekst: 'Formacija se računa tek kada cena zatvori ispod 126, a do tada se postojeća pozicija samo dodatno štiti.'},
    pouka: 'Formacija preokreta postoji tek kada je potvrđena, a do tada je samo jedna od mogućih priča.'
  },
  '2-5/c1': {
    naslov: 'Prodaja na prvom znaku neodlučnosti',
    situacija: 'U snažnom rastućem trendu pojavljuje se doji, pa trgovac odmah prodaje, uveren da je vrh postignut.',
    vizual: {
      tip: 'svece', jedinica: 'cena',
      svece: [[60, 62, 59.6, 61.8], [61.8, 64, 61.5, 63.7], [63.7, 65.5, 63.3, 65.2], [65.2, 66.4, 64.6, 66], [66, 67, 65.2, 66.1], [66.1, 68.5, 65.9, 68.2], [68.2, 70, 67.8, 69.6], [69.6, 70.4, 68.4, 68.8], [68.8, 69, 66.5, 66.8], [66.8, 67, 64.2, 64.5]],
      nivoi: [{y: 65.9, tekst: 'poslednje dno 65,9', uloga: 'ispravno'}],
      oznake: [{i: 4, tekst: 'prodaja na doji-ju', uloga: 'greska'}],
      opis: 'Posle doji-ja trend se nastavio još tri sveće, a preokret je potvrđen tek zatvaranjem ispod poslednjeg dna.'
    },
    greska: {naslov: 'Upozorenje tretirano kao signal', tekst: 'Jedna sveća neodlučnosti proglašena je preokretom, pa je pozicija otvorena protiv trenda koji je trajao još nekoliko dana.'},
    ispravno: {naslov: 'Upozorenje, pa potvrda', tekst: 'Doji je razlog da se pooštri zaštita postojeće pozicije, a nova prodaja čeka zatvaranje ispod poslednjeg dna rastućeg trenda.'},
    pouka: 'Preokret se gradi kroz više sveća, a odluka čeka tačku u kojoj je stari trend zaista narušen.'
  },
  '2-2/c1': {
    naslov: 'Prekratak prosek i troškovi',
    situacija: 'Trgovac koristi presek cene i EMA(5) jer „brzo reaguje“, a na kraju godine shvata da je napravio 46 naloga.',
    vizual: {
      tip: 'stubovi', jedinica: '% posle troškova',
      stavke: [
        {oznaka: 'EMA(5) · 46 naloga', vrednost: -4, uloga: 'greska'},
        {oznaka: 'EMA(30) · 9 naloga', vrednost: 6, uloga: 'ispravno'}
      ],
      opis: 'Kratak prosek hvata mnogo šuma, pa troškovi i lažni preseci pojedu rezultat.'
    },
    greska: {naslov: 'Brzina bez računanja troškova', tekst: 'Svaki mali talas proizvodi presek, pa se plaća spred na desetinama naloga koji ne nose informaciju.'},
    ispravno: {naslov: 'Period usklađen sa horizontom', tekst: 'Period proseka bira se prema dužini trenda koji želite da pratite, a test se uvek radi posle troškova.'},
    pouka: 'Brži indikator nije bolji ako veći deo njegovih signala reaguje na šum.'
  },
  '2-2/c2': {
    naslov: 'Prodaja jer je RSI iznad 70',
    situacija: 'U snažnom rastućem trendu RSI pređe 70, pa trgovac prodaje, iako cena i dalje pravi nove vrhove.',
    vizual: {
      tip: 'linije', jedinica: 'RSI', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [{ime: 'RSI(14)', uloga: 'osnova', vrednosti: [62, 68, 72, 75, 78, 74, 76, 80, 77, 79, 82, 78]}],
      nivoi: [{y: 70, tekst: 'prag 70', uloga: 'greska'}],
      oznake: [{i: 2, serija: 0, tekst: 'prodaja na 72', uloga: 'greska'}],
      opis: 'U jakom trendu RSI može nedeljama ostati iznad 70, dok cena nastavlja da raste.'
    },
    greska: {naslov: 'Prag kao automatski signal', tekst: 'Vrednost iznad 70 tumači se kao „previsoka cena“, iako u trendu ona samo potvrđuje snagu kupaca.'},
    ispravno: {naslov: 'Divergencija i proboj', tekst: 'U trendu se prati divergencija između cene i RSI, a prodaja se razmatra tek kada cena probije poslednje dno.'},
    pouka: 'Oscilator meri zamah, a ne vrednost, pa njegove pragove čitajte u kontekstu trenda.'
  },
  '2-2/c3': {
    naslov: 'MACD u bočnom kretanju',
    situacija: 'Strategija trguje svaki presek MACD i signalne linije, bez obzira na to da li tržište ima trend.',
    vizual: {
      tip: 'stubovi', jedinica: '% uspešnih signala',
      stavke: [
        {oznaka: 'Preseci u bočnom kretanju', vrednost: 34, uloga: 'greska'},
        {oznaka: 'Preseci u trendu', vrednost: 58, uloga: 'ispravno'}
      ],
      opis: 'Isti indikator ima vrlo različitu pouzdanost u zavisnosti od režima tržišta.'
    },
    greska: {naslov: 'Indikator trenda bez trenda', tekst: 'U bočnom kretanju proseci se stalno prepliću, pa preseci dolaze jedan za drugim i uglavnom donose gubitke.'},
    ispravno: {naslov: 'Filter režima', tekst: 'Signal se prihvata samo kada postoji trend, na primer kada je cena iznad SMA(200) ili kada je ADX iznad praga.'},
    pouka: 'Svaki indikator ima tržište za koje je napravljen, pa uz signal proverite i režim.'
  },
  '2-2/c4': {
    naslov: 'Prodaja na gornjoj traci u trendu',
    situacija: 'Cena dodiruje gornju Bollinger traku, pa trgovac prodaje, očekujući povratak ka proseku, ali cena nastavlja da „hoda“ uz traku.',
    vizual: {
      tip: 'linije', jedinica: 'cena', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', '', '9'],
      serije: [
        {ime: 'Cena', uloga: 'osnova', vrednosti: [100, 102, 104, 106, 107, 109, 111, 112, 114]},
        {ime: 'Gornja traka (lažni signal prodaje)', uloga: 'greska', vrednosti: [101, 103, 105, 107, 108, 110, 112, 113, 115]},
        {ime: 'Srednja traka (izlaz u trendu)', uloga: 'ispravno', vrednosti: [97, 98, 99, 100, 101, 102, 103, 104, 105]}
      ],
      opis: 'U snažnom trendu cena dugo ostaje uz gornju traku.'
    },
    greska: {naslov: 'Traka kao granica cene', tekst: 'Dodir gornje trake tumači se kao preterivanje, iako u trendu znači da kupci dominiraju.'},
    ispravno: {naslov: 'Tumačenje prema režimu', tekst: 'U trendu se srednja traka koristi kao pomični stop, a povratak ka proseku traži se samo u bočnom kretanju.'},
    pouka: 'Bollinger trake mere volatilnost, a ne „pravu“ cenu.'
  },
  '2-2/c5': {
    naslov: 'Isti stop za mirne i burne dane',
    situacija: 'Trgovac uvek postavlja stop na 20 pipsa od ulaza, bez obzira na to da li je tržište mirno ili nemirno.',
    vizual: {
      tip: 'stubovi', jedinica: 'Udeo aktiviranih stopova (%)',
      stavke: [
        {oznaka: 'Fiksni stop 20 pipsa', vrednost: 62, uloga: 'greska'},
        {oznaka: 'Stop 2 × ATR', vrednost: 18, uloga: 'ispravno'}
      ],
      opis: 'U burnim periodima fiksni stop je unutar uobičajenog dnevnog kretanja.'
    },
    greska: {naslov: 'Stop nezavisan od volatilnosti', tekst: 'Kada ATR iznosi 40 pipsa, stop od 20 pipsa udaljen je samo pola uobičajenog raspona. Na grafikonu su ilustrativni udeli aktiviranja, koji sami po sebi ne govore koji bi stop dao bolji neto rezultat.'},
    ispravno: {naslov: 'Stop i veličina prema ATR-u', tekst: 'Stop se postavlja na nekoliko ATR-a od ulaza, a veličina pozicije smanjuje se tako da planirani gubitak do stopa ostane isti procenat kapitala. Proverite i kako bi jaz ili proklizavanje promenili stvarni gubitak.'},
    pouka: 'Rastojanje do stopa treba da odražava uobičajeno kretanje tržišta, a rizik se kontroliše veličinom pozicije.'
  },
  '2-5/c2': {
    naslov: 'Dve potvrde koje su zapravo jedna',
    situacija: 'Trgovac kupuje jer su i RSI i Stochastic u zoni preprodatosti, pa smatra da ima dve nezavisne potvrde.',
    vizual: {
      tip: 'stubovi', jedinica: 'korelacija',
      stavke: [
        {oznaka: 'RSI i Stochastic', vrednost: 0.88, uloga: 'greska'},
        {oznaka: 'RSI i relativni obim', vrednost: 0.12, uloga: 'ispravno'}
      ],
      opis: 'Oscilatori zamaha mere gotovo istu stvar, pa njihova saglasnost ne donosi novu informaciju.'
    },
    greska: {naslov: 'Brojanje sličnih indikatora', tekst: 'Dva oscilatora iste vrste skoro uvek se slažu, pa „dvostruka potvrda“ daje lažni osećaj sigurnosti.'},
    ispravno: {naslov: 'Potvrda iz druge grupe', tekst: 'Signal zamaha potvrđuje se informacijom druge vrste, na primer probojem nivoa na cenovnom grafikonu ili povećanim obimom.'},
    pouka: 'Potvrda vredi samo ako nosi informaciju koju prvi indikator nema.'
  },
  'p8-oscilatori': {
    naslov: 'Stochastic ispod 20 u padu',
    situacija: 'Tržište je u jasnom padu, a trgovac kupuje svaki put kada Stochastic padne ispod 20.',
    vizual: {
      tip: 'linije', jedinica: '%K', xIme: 'Bar', x: ['1', '', '3', '', '5', '', '7', '', '9', ''],
      serije: [{ime: 'Stochastic %K', uloga: 'osnova', vrednosti: [35, 18, 12, 22, 15, 9, 17, 8, 14, 11]}],
      nivoi: [{y: 20, tekst: 'prag 20', uloga: 'greska'}],
      oznake: [{i: 1, serija: 0, tekst: 'kupovina', uloga: 'greska'}, {i: 5, serija: 0, tekst: 'opet kupovina', uloga: 'greska'}],
      opis: 'U padu Stochastic dugo ostaje nizak, pa svaki „signal“ kupovine dolazi usred kretanja naniže.'
    },
    greska: {naslov: 'Kontra-trend bez filtera', tekst: 'Nizak Stochastic tumači se kao jeftina cena, pa se kupuje više puta dok tržište nastavlja da pada.'},
    ispravno: {naslov: 'Oscilator u smeru trenda', tekst: 'U padu se nizak Stochastic ignoriše, a koristi se izlazak iznad 80 kao trenutak za prodaju u smeru trenda.'},
    pouka: 'Oscilatori najbolje rade u bočnom kretanju ili za ulaz u smeru trenda posle korekcije.'
  }
});
