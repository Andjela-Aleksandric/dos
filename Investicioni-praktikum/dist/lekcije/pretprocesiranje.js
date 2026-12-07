/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
  'p3-nedostajuci': {
    teorija: [
      'Pre bilo kakve analize potrebno je utvrditi tip svakog atributa, jer od tipa zavise dozvoljene operacije. Aritmetičku sredinu ima smisla računati za cene, ali ne i za šifre sektora, a redosled ima smisla kod kreditnog rejtinga, ali ne i kod naziva berze.',
      'Kod nedostajućih vrednosti ključno je pitanje mehanizma, jer on određuje da li će metod popunjavanja uneti sistematsku grešku. Kada podaci nedostaju potpuno slučajno, brisanje redova smanjuje uzorak, ali ne iskrivljuje rezultat. Kada nedostajanje zavisi od same vrednosti, na primer kada nedostaju cene u danima velikih padova, svaki jednostavan metod daje pristrasnu procenu rizika.'
    ],
    formule: [
      ['Popunjavanje prethodnom vrednošću', 'x̂ₜ = xₜ₋₁', 'koristi samo prošlost, bez curenja'],
      ['RMSE popune', 'RMSE = √( (1/m) Σ (x̂ₜ − xₜ)² )']
    ],
    primer: {
      naslov: 'Interpolacija i curenje informacija',
      uvod: 'Cena zatvaranja u utorak nedostaje, a poznato je da je u ponedeljak bila 100, a u sredu 110.',
      koraci: [
        'Popunjavanje prethodnom vrednošću daje 100 za utorak, što je vrednost koja je u utorak zaista bila poznata.',
        'Linearna interpolacija daje 105, što je bliže stvarnoj vrednosti, ali koristi sredinu, koja u utorak još nije bila poznata.',
        'Strategija koja u utorak kupuje kada cena poraste iznad 104 „videla“ bi signal koji u stvarnosti nije postojao.',
        'Za opis istorije interpolacija je prihvatljiva, ali za računanje signala treba koristiti samo vrednosti poznate u trenutku odluke.'
      ],
      zakljucak: 'Izbor metoda popunjavanja zavisi od svrhe analize, a ne samo od tačnosti popune.'
    },
    citanje: [
      'Grafikon prikazuje stvarnu (skrivenu) seriju, opažene vrednosti i popunjene vrednosti, pa odmah vidite koliko popuna odstupa od istine.',
      'RMSE popune meri prosečnu grešku popunjenih vrednosti. Interpolacija obično ima najmanji RMSE, ali polje „Koristi buduće podatke?“ tada pokazuje curenje, isto kao i prenos naredne vrednosti.',
      'Uporedite stvarnu volatilnost i volatilnost posle popune. Razlika pokazuje koliko metod menja procenu rizika, a prenos prethodne vrednosti, na primer, pravi dane bez promene i veštački smanjuje volatilnost.',
      'Izaberite MNAR obrazac, u kome nedostaju dani velikih padova, i uočite da svi metodi potcenjuju rizik, jer su najvažniji dani upravo oni koji nedostaju.'
    ]
  },
  'p3-outlieri': {
    teorija: [
      'Ekstremna vrednost je opažanje koje značajno odstupa od ostatka podataka, ali to ne znači automatski da je pogrešno. U finansijama su ekstremni dani često najvažniji podaci, jer upravo oni određuju najveće gubitke, pa ih treba razlikovati od grešaka u podacima, kao što su pogrešno unet decimalni zarez ili neispravljena podela akcija.',
      'Metode detekcije razlikuju se po robusnosti. Z-skor koristi sredinu i standardnu devijaciju, koje su i same pod uticajem ekstrema, pa više ekstremnih vrednosti može „sakriti“ jedna drugu. Metode zasnovane na medijani i interkvartilnom rasponu otpornije su, jer ove mere ne zavise od veličine ekstremnih vrednosti.'
    ],
    formule: [
      ['Winsorizacija', 'x̃ᵢ = min(max(xᵢ, donja), gornja)']
    ],
    primer: {
      naslov: 'Maskiranje kod z-skora',
      uvod: 'Serija ima 20 vrednosti oko 10, uz dve ekstremne vrednosti 40 i 42.',
      koraci: [
        'Sredina je zbog ekstrema pomerena na oko 13, a standardna devijacija naduvana na oko 9.',
        'Z-skor za 40 iznosi (40 − 13)/9 ≈ 3, pa je jedva na granici, a za 42 iznosi oko 3,2.',
        'Da je bila samo jedna ekstremna vrednost, njen z-skor bio bi preko 4, pa druga ekstremna vrednost delimično maskira prvu.',
        'Medijana iznosi 10, a MAD oko 1, pa robusni z-skor za 40 iznosi približno 20, što jasno označava obe vrednosti.'
      ],
      zakljucak: 'Kada sumnjate da ima više ekstremnih vrednosti, koristite robusne metode ili IQR pravilo.'
    },
    citanje: [
      'Na grafikonu su obične tačke, tačke označene IQR pravilom i ograde Q1 − k·IQR i Q3 + k·IQR, a brojači pokazuju koliko tačaka označava svaka metoda.',
      'Povećajte broj ekstremnih tačaka i pratite koliko ih z-skor označava. Sa više ekstrema z-skor označava sve manje, što je efekat maskiranja.',
      'Robusni z-skor i IQR obično su manje osetljivi kada mali broj tačaka ode daleko u rep. Ako ekstremnih tačaka ima dovoljno, mogu pomeriti i medijanu ili kvartile.',
      'Uključite winsorizaciju i uočite da ekstremne vrednosti nisu obrisane, već spuštene na ogradu, pa uzorak ostaje iste veličine.'
    ]
  },
  'p3-skaliranje': {
    teorija: [
      'Skaliranje dovodi atribute na uporedivu skalu, što je važno za algoritme koji računaju udaljenosti ili kombinuju atribute, jer bi u suprotnom atribut sa najvećim brojevima dominirao rezultatom. Min-max normalizacija zadržava oblik raspodele i svodi vrednosti na interval, dok standardizacija centrira podatke na nulu i izražava ih u standardnim devijacijama.',
      'Najčešća metodološka greška je računanje parametara skaliranja na celom skupu podataka. Ako minimum, maksimum ili sredinu računate na podacima koji uključuju test period, model indirektno dobija informaciju o budućnosti. Ispravan postupak je da se parametri izračunaju isključivo na trening skupu i zatim primene, nepromenjeni, na test skup.'
    ],
    primer: {
      naslov: 'Curenje kroz standardizaciju',
      uvod: 'Trening period ima prosečnu cenu 100 i standardnu devijaciju 5, a u test periodu cena raste na 130.',
      koraci: [
        'Ispravno skalirana test cena iznosi z = (130 − 100)/5 = 6, što jasno pokazuje da je cena izašla daleko iz istorijskog raspona.',
        'Pretpostavimo da bi mešanje treninga i testa dalo sredinu 110 i devijaciju 13. Ista cena tada dobija z ≈ 1,54. Ta dva parametra ovde su zadata radi poređenja i ne mogu se izvesti iz jedne test cene.',
        'Model treniran na takvim podacima „zna“ da će cene porasti, jer je informacija iz test perioda ugrađena u parametre skaliranja.',
        'Na takav rezultat ne možemo se osloniti kao na nezavisnu proveru, bez obzira na to da li je bolji ili gori.'
      ],
      zakljucak: 'Pravilo je jednostavno i nalaže da se sve što se uči iz podataka uči isključivo na trening skupu, uključujući i parametre pripreme podataka.'
    },
    citanje: [
      'Osenčeni deo grafikona je trening period, a ostatak je test. Linija prikazuje skaliranu seriju.',
      'Kod ispravnog postupka vrednosti u testu mogu izaći iz intervala [0, 1] ili iz uobičajenog raspona z-skora, što je ispravno ponašanje koje signalizira nove uslove.',
      'Uključite opciju greške, u kojoj se parametri računaju na celoj seriji, i uočite da test vrednosti „ulaze“ u raspon, jer su parametri prilagođeni i budućim podacima.',
      'Pomerajte kraj trening perioda i pratite kako se menjaju parametri u očitavanju. Što je trening kraći, to je veća verovatnoća da test izađe iz raspona.'
    ]
  },
  'p3-pca': {
    teorija: [
      'Analiza glavnih komponenti (PCA) pronalazi nove ose u prostoru atributa, tako da prva osa prolazi pravcem najveće varijanse podataka, druga pravcem najveće preostale varijanse, normalnim na prvu, i tako redom. Komponente su međusobno nekorelisane, pa možemo zadržati manji broj nekorelisanih komponenti. Nekorelisanost sama po sebi ne podrazumeva statističku nezavisnost.',
      'U finansijama se PCA koristi za analizu kretanja kamatnih stopa i prinosa akcija. Kod krive prinosa prve tri komponente obično objašnjavaju više od 95% varijanse i tumače se kao nivo, nagib i zakrivljenost krive, dok kod akcija prva komponenta često predstavlja zajedničko kretanje celog tržišta.'
    ],
    primer: {
      naslov: 'Tri sektorska indeksa',
      uvod: 'Analizirate dnevne prinose tri sektorska indeksa čije su međusobne korelacije oko 0,7.',
      koraci: [
        'Sopstvene vrednosti korelacione matrice iznose približno 2,4, 0,3 i 0,3.',
        'Prva komponenta objašnjava 2,4/3 = 80% varijanse i ima približno jednake težine na sva tri indeksa, pa predstavlja zajedničko kretanje tržišta.',
        'Druga i treća komponenta zajedno objašnjavaju 20% i opisuju relativno kretanje sektora jednog prema drugom.',
        'Ako vas zanima samo tržišni rizik, jedna komponenta zamenjuje tri atributa uz gubitak od 20% informacije.'
      ],
      zakljucak: 'PCA je korisna kada su atributi jako korelisani, ali komponente uvek treba tumačiti preko njihovih težina, jer nemaju unapred dato ekonomsko značenje.'
    },
    citanje: [
      'Tačke prikazuju opservacije dva atributa, a ucrtani pravac je prva glavna komponenta, odnosno pravac najvećeg rasipanja. Ugao PC1 u očitavanju opisuje taj pravac brojem.',
      'Povećajte korelaciju i uočite da se oblak izdužuje, a udeo varijanse prve komponente raste ka 100%.',
      'Povećajte skalu drugog atributa bez standardizacije i uočite da se pravac PC1 okreće ka tom atributu, iako se veza nije promenila. To je osetljivost PCA na skalu.',
      'Uključite standardizaciju i proverite da se pravac vraća na dijagonalu, jer tada oba atributa imaju jednaku težinu.'
    ]
  },
  'termin-3': {
    teorija: [
      'Python vežba iz pretprocesiranja sprovodi ceo postupak pripreme na jednoj seriji, pri čemu se najpre popunjavaju praznine, zatim se serija hronološki deli na trening i test, i na kraju se transformacije uče na treningu i primenjuju na test. U pandas biblioteci to odgovara metodama ffill ili interpolate, zatim podeli po indeksu i na kraju ručnom računanju parametara na trening delu.',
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
        'Dan 250 sa cenom 126 dobija skaliranu vrednost (126 − 80)/40 = 1,15, što je ispravno, jer je cena iznad istorijskog maksimuma.'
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
 'termin-3':[
  ['Šta zapravo nedostaje','Razlikujte neradni dan berze, nedostupan zapis i stvarnu nultu vrednost, jer svaki od ovih slučajeva zahteva drugačiji tretman. Pre popunjavanja nedostajućih vrednosti uskladite kalendar i vremensku zonu, a kod podele akcija proverite da li su cene otvaranja i zatvaranja prilagođene na istoj osnovi.'],
  ['Transformacije učimo na treningu','Min-max normalizacija i standardizacija koriste parametre izračunate isključivo na trening skupu, koji se zatim primenjuju na test skup, a isto važi i za smerove glavnih komponenti kod PCA. Ekstremna vrednost u test periodu može predstavljati stvaran tržišni događaj, pa pre izbacivanja proverite da li se radi o grešci u podacima ili o sastavnom delu rizika.']
 ]
});
Object.assign(appliedNotes, {
 'termin-3':[
  ['Od sirovih atributa do dobro definisanih ulaza',[
   'Datum i vremenska zona određuju redosled podataka. Cena i obim trgovanja su brojevi sa jedinicom mere, sektor je nominalna kategorija, a kreditni rejting ima prirodan redosled. Ako model zahteva numeričke ulaze, sektor predstavite binarnim kolonama, a rejting možete kodirati rangom, uz svest da razmak između susednih ocena nema unapred poznato metričko značenje.',
   'Prvi korak je razumeti zašto podatak nedostaje. Kod mehanizma MCAR nedostajanje je nezavisno i od opaženih i od neopaženih podataka, kod MAR se može objasniti opaženim atributima, a kod MNAR zavisi od same neopažene vrednosti ili njenog uzroka. Ako, na primer, cene nedostaju zbog prekida trgovanja upravo u stresnim danima, prosto brisanje takvih redova veštački ulepšava procenu rizika. U tabelarnim podacima svoje mesto imaju medijana po grupi, imputacija preko najbližih suseda i višestruka imputacija, dok u vremenskim serijama treba razmotriti poslednju poznatu vrednost, vrednost iz istog perioda prethodnog ciklusa ili model stanja kao što je Kalmanov filter.',
   'Za nedostajuće podatke na raspolaganju su brisanje, zamena medijanom, popunjavanje poslednjom poznatom vrednošću i interpolacija, a izbor zavisi od toga da li opisujete završenu istoriju ili računate signal u trenutku odluke, jer interpolacija koristi buduću vrednost. Obim trgovanja deset puta veći od medijane prvo uporedite sa objavama, promenama izvora podataka i korporativnim događajima. Pravilo tri standardne devijacije i interkvartilni raspon služe za pregled podataka, a uklanjanje, ograničavanje ili logaritmovanje ekstremnih vrednosti menja ono što model može da nauči.',
   'Agregacija kroz vreme formira novu sveću od prvog otvaranja O, najveće cene H, najmanje cene L, poslednjeg zatvaranja C i zbira obima V, dok agregacija atributa objedinjuje različite kriterijume u jednu ocenu. Ako likvidnost ima ocenu 0,8, profitabilnost 0,6, a njihove težine iznose 0,4 i 0,6, ponderisana ocena iznosi 0,68. Pre objedinjavanja uskladite skalu i smer poželjnosti, i imajte na umu da jako korelisani atributi mogu dvostruko nagraditi istu osobinu.',
   'Ponderisana suma dozvoljava da visoka ocena po jednom kriterijumu nadoknadi slabu ocenu po drugom. Ako, međutim, zahtevate da i likvidnost i kvalitet podataka pređu određeni prag, minimum ili proizvod dovode do drugačije odluke, dok maksimum predstavlja pravilo po kome je dovoljno da jedan kriterijum bude jak. Ova ideja se dalje razvija kroz t-norme i t-konorme, Sugeno i Šokeov integral i logičku agregaciju. Pre izbora operatora proverite ograničenost rezultata, monotonost u odnosu na poželjne kriterijume i da li međusobna zavisnost kriterijuma menja smisao ocene.',
   'Selekcija atributa zadržava originalne promenljive, dok PCA formira nove promenljive kao linearne kombinacije postojećih. Postupak je sledeći: najpre standardizujte atribute na trening skupu, izračunajte komponente, pogledajte udeo objašnjene varijanse, a zatim iste transformacije primenite na test skup. Prva komponenta često predstavlja zajedničko kretanje sredstava, ali njeno tumačenje treba proveriti preko težina i ponašanja komponente kroz vreme. Metode filtera rangiraju atribute pre obuke, metode omotača mere učinak modela na podskupovima atributa, a ugrađena selekcija odvija se tokom samog učenja, pri čemu se u svim slučajevima izbor vrši isključivo na trening skupu.',
   'Isti redosled primenjuje se i na slike, gde se najpre čiste oznake i usklađuju dimenzije, zatim se skaliraju vrednosti piksela, a potom se proverava da li augmentacija čuva značenje klase. Kod grafikona, na primer, rotacija može promeniti značenje vremenske ose. Ako rešavate problem klasifikacije sa retkim signalima, naduzorkovanje ili poduzorkovanje primenite isključivo unutar trening skupa, dok test skup zadržava originalnu učestalost klasa.'
  ]]
 ]
});
spojiTok();
