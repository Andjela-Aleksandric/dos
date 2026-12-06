/* Slučajevi iz prakse, drugi deo: fundamentalna analiza, sentiment, strategije, testiranje, optimizacija, rizik i dokumentacija. */
Object.assign(praksaSlucaj, {
  '1-1/c2': {
    naslov: 'Rekordna dobit, sve manje gotovine',
    situacija: 'Kompanija četiri godine zaredom prijavljuje rast neto dobiti, a investitor kupuje akcije oslanjajući se samo na bilans uspeha.',
    vizual: {
      tip: 'linije', jedinica: 'mil. €', x: ['2021', '2022', '2023', '2024'],
      serije: [
        {ime: 'Neto dobit', uloga: 'greska', vrednosti: [40, 46, 53, 61]},
        {ime: 'Operativni novčani tok (CFO)', uloga: 'ispravno', vrednosti: [42, 38, 30, 18]}
      ],
      opis: 'Razlika između dobiti i CFO-a raste, jer se prodaja sve sporije naplaćuje.'
    },
    greska: {naslov: 'Oslanjanje samo na dobit', tekst: 'Rast dobiti tumači se kao jačanje poslovanja, iako se sve veći deo prihoda zadržava u potraživanjima i zalihama.'},
    ispravno: {naslov: 'Poređenje dobiti i CFO-a', tekst: 'Prati se odnos CFO / neto dobit kroz više godina. Pad ispod 1 koji traje više godina razlog je za detaljnu analizu radnog kapitala.'},
    pouka: 'Dobit koja se ne pretvara u gotovinu ne može dugoročno da finansira ni rast ni dividende.'
  },
  '1-1/c3': {
    naslov: 'Visok FCF zbog smanjenih ulaganja',
    situacija: 'Kompanija prijavljuje FCF od 120 miliona i FCF prinos od 6%, ali ulaže svega 60 miliona, odnosno dve trećine amortizacije od 90 miliona.',
    vizual: {
      tip: 'stubovi', jedinica: 'mil. €',
      stavke: [
        {oznaka: 'Prijavljeni FCF', vrednost: 120, uloga: 'greska'},
        {oznaka: 'Održivi FCF (CapEx = amortizacija)', vrednost: 90, uloga: 'ispravno'}
      ],
      opis: 'Kada se CapEx podigne na nivo amortizacije, slobodni tok je za četvrtinu manji.'
    },
    greska: {naslov: 'FCF bez provere ulaganja', tekst: 'Visok FCF tumači se kao snaga, iako potiče od odlaganja ulaganja koja će kasnije morati da se nadoknade.'},
    ispravno: {naslov: 'Normalizovani FCF', tekst: 'CapEx se poredi sa amortizacijom kroz više godina, a za vrednovanje se koristi održivi FCF.'},
    pouka: 'Slobodni novčani tok je pouzdan pokazatelj samo ako je CapEx dovoljan da se sačuva postojeća imovina.'
  },
  '1-1/c4': {
    naslov: 'Gotovina koja je pozajmljena',
    situacija: 'Menadžment ističe da je gotovina porasla sa 40 na 55 miliona, a u istoj godini kompanija je uzela kredit od 50 miliona.',
    vizual: {
      tip: 'stubovi', jedinica: 'mil. €',
      stavke: [
        {oznaka: 'Početna gotovina', vrednost: 40, uloga: 'osnova'},
        {oznaka: 'Završna gotovina prijavljena', vrednost: 55, uloga: 'greska'},
        {oznaka: 'Završna gotovina bez kredita', vrednost: 5, uloga: 'ispravno'}
      ],
      opis: 'Bez novog kredita gotovina bi pala na 5 miliona, jer je FCF bio negativan.'
    },
    greska: {naslov: 'Rast gotovine kao dokaz uspeha', tekst: 'Posmatra se samo stanje gotovine, bez pitanja odakle je novac došao.'},
    ispravno: {naslov: 'Obračun po izvorima', tekst: 'Promena gotovine se razlaže na FCF, zaduživanje, emisije i dividende, pa se vidi da je rast finansiran kreditom.'},
    pouka: 'Uvek pitajte ko je finansirao rast gotovine, poslovanje ili poverioci.'
  },
  '1-2/c1': {
    naslov: 'Jeftina akcija po P/E, skupa po rastu',
    situacija: 'Akcija B ima Forward P/E 15, a akcija A 20, pa investitor bira B kao jeftiniju, ne gledajući očekivani rast zarade.',
    vizual: {
      tip: 'stubovi', jedinica: 'PEG',
      stavke: [
        {oznaka: 'Akcija B · P/E 15, rast 5%', vrednost: 3, uloga: 'greska'},
        {oznaka: 'Akcija A · P/E 20, rast 20%', vrednost: 1, uloga: 'ispravno'}
      ],
      opis: 'Kada se P/E podeli stopom rasta, akcija A je povoljnija.'
    },
    greska: {naslov: 'Racio bez pretpostavki', tekst: 'Niži P/E smatra se automatski boljim, iako odražava i znatno sporiji rast zarade.'},
    ispravno: {naslov: 'Racio uz rast i rizik', tekst: 'P/E se tumači zajedno sa očekivanim rastom, kvalitetom zarade i rizikom, a pretpostavka o rastu se proverava.'},
    pouka: 'Racio vrednovanja je sažetak očekivanja tržišta, pa ga čitajte zajedno sa tim očekivanjima.'
  },
  '1-2/c3': {
    naslov: 'Visok ROE iz zaduživanja',
    situacija: 'Kompanija ima ROE od 30%, pa izgleda kao odlična investicija, ali je veći deo imovine finansiran dugom.',
    vizual: {
      tip: 'stubovi', jedinica: '%',
      stavke: [
        {oznaka: 'ROE', vrednost: 30, uloga: 'greska'},
        {oznaka: 'ROIC', vrednost: 7, uloga: 'ispravno'},
        {oznaka: 'WACC', vrednost: 9, uloga: 'osnova'}
      ],
      opis: 'Prinos na ukupan uloženi kapital je ispod cene kapitala, iako je ROE visok.'
    },
    greska: {naslov: 'ROE bez strukture finansiranja', tekst: 'Visok ROE posledica je malog kapitala i velike poluge, a ne profitabilnog poslovanja.'},
    ispravno: {naslov: 'ROIC naspram WACC-a', tekst: 'Proverava se da li prinos na sav uloženi kapital prelazi njegovu cenu. Ovde je ROIC 7%, a WACC 9%, pa kompanija uništava vrednost.'},
    pouka: 'Poluga može da napumpa ROE, ali ne može da stvori vrednost koju poslovanje ne zarađuje.'
  },
  '1-4/c1': {
    naslov: 'Prihodi rastu, naplata stoji',
    situacija: 'Prihodi kompanije rastu oko 10% godišnje, a analitičar ne proverava koliko se od toga zaista naplaćuje.',
    vizual: {
      tip: 'linije', jedinica: 'indeks', x: ['2021', '2022', '2023', '2024'],
      serije: [
        {ime: 'Prihodi', uloga: 'greska', vrednosti: [100, 108, 118, 130]},
        {ime: 'Naplata od kupaca', uloga: 'ispravno', vrednosti: [100, 104, 103, 99]}
      ],
      opis: 'Razlika između prihoda i naplate gomila se u potraživanjima, a prosečno vreme naplate raste sa 55 na 83 dana.'
    },
    greska: {naslov: 'Rast prihoda bez provere naplate', tekst: 'Rast prihoda prihvata se kao dokaz tražnje, iako može poticati od dužih rokova plaćanja ili prodaje slabijim kupcima.'},
    ispravno: {naslov: 'DSO i indeks potraživanja', tekst: 'Kroz više godina prate se DSO, odnos potraživanja i prihoda i kašnjenja u naplati, uz poređenje sa konkurentima.'},
    pouka: 'Prihod postaje vredan tek kada se naplati.'
  },
  '3-1/c2': {
    naslov: 'Kupovina na svakom padu „jeftine“ akcije',
    situacija: 'Akcija ima nizak P/FCF, pa je investitor dokupljuje na svakom padu, uveren da je tržište potcenjuje.',
    vizual: {
      tip: 'linije', jedinica: 'indeks', xIme: 'Kvartal', x: ['1', '2', '3', '4', '5', '6'],
      serije: [
        {ime: 'Cena akcije', uloga: 'greska', vrednosti: [100, 92, 82, 74, 66, 60]},
        {ime: 'Slobodni novčani tok', uloga: 'ispravno', vrednosti: [100, 88, 77, 67, 59, 52]}
      ],
      opis: 'Cena pada, ali slobodni tok pada još brže, pa akcija postaje skuplja, a ne jeftinija.'
    },
    greska: {naslov: 'Nizak racio kao dokaz potcenjenosti', tekst: 'Pad cene se tumači kao prilika, iako tržište ispravno predviđa trajni pad zarade.'},
    ispravno: {naslov: 'Implicirani rast i održivost', tekst: 'Izračuna se koju stopu rasta implicira cena i proveri da li su marže, prihodi i konkurentska pozicija stabilni.'},
    pouka: 'Akcija nije jeftina zato što je pala, već samo ako je cena niža od vrednosti budućih novčanih tokova.'
  },
  'p10-sentiment': {
    naslov: 'Kupovina u trenutku opšte euforije',
    situacija: 'Ankete pokazuju rekordan broj optimista, volatilnost je niska, a investitor kupuje jer „svi očekuju rast“.',
    vizual: {
      tip: 'linije', jedinica: 'složeni z', xIme: 'Mesec', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [{ime: 'Složeni indeks sentimenta', uloga: 'osnova', vrednosti: [0.2, 0.6, 1.1, 1.6, 1.9, 1.7, 0.9, -0.2, -1.1, -1.7, -1.2, -0.4]}],
      nivoi: [{y: 1.5, tekst: 'euforija', uloga: 'greska'}, {y: -1.5, tekst: 'strah', uloga: 'ispravno'}],
      oznake: [{i: 4, serija: 0, tekst: 'kupovina u euforiji', uloga: 'greska'}, {i: 9, serija: 0, tekst: 'razmatranje kupovine', uloga: 'ispravno'}],
      opis: 'Ekstremi sentimenta često prethode promeni smera, jer je većina već delovala.'
    },
    greska: {naslov: 'Praćenje većine na ekstremu', tekst: 'Kada su gotovo svi optimisti, malo je preostalih kupaca, pa je rizik razočaranja najveći.'},
    ispravno: {naslov: 'Sentiment kao upozorenje', tekst: 'Euforija je razlog za oprez i manju poziciju, a strah razlog da se kupovina ozbiljno razmotri, uz potvrdu cene.'},
    pouka: 'Sentiment najviše govori na ekstremima, i to obično suprotno od onoga što većina misli.'
  },
  'sentiment': {
    naslov: 'Dobra vest i pad cene',
    situacija: 'Kompanija objavi rast dobiti od 12%, pa investitor kupuje, a akcija sledećeg dana padne 4%.',
    vizual: {
      tip: 'stubovi', jedinica: '%',
      stavke: [
        {oznaka: 'Objavljeni rast dobiti', vrednost: 12, uloga: 'greska'},
        {oznaka: 'Očekivanje tržišta', vrednost: 18, uloga: 'ispravno'},
        {oznaka: 'Abnormalni prinos', vrednost: -5, uloga: 'osnova'}
      ],
      opis: 'Tržište je očekivalo više, pa je „dobra“ vest zapravo bila razočaranje.'
    },
    greska: {naslov: 'Ton naslova umesto iznenađenja', tekst: 'Pozitivan naslov tumači se kao signal za kupovinu, bez poređenja sa očekivanjima koja su već u ceni.'},
    ispravno: {naslov: 'Objavljeno naspram očekivanog', tekst: 'Meri se razlika između objavljenog i očekivanog rezultata, a reakcija cene poredi se sa tržištem kroz abnormalni prinos.'},
    pouka: 'Cena reaguje na iznenađenje, a ne na vest.'
  },
  '3-3/c1': {
    naslov: 'Ulaz posle skoka od 12%',
    situacija: 'Planirali ste kupovinu po 50, sa ciljem 60 i stopom 46. Cena je za dva dana skočila na 56, pa kupujete iz straha da ne propustite rast.',
    vizual: {
      tip: 'stubovi', jedinica: 'odnos nagrade i rizika',
      stavke: [
        {oznaka: 'Ulaz po 50 (plan)', vrednost: 2.5, uloga: 'ispravno'},
        {oznaka: 'Granica ulaza 50,67', vrednost: 2, uloga: 'osnova'},
        {oznaka: 'Ulaz po 56 (FOMO)', vrednost: 0.4, uloga: 'greska'}
      ],
      opis: 'Uz isti cilj i stop, kasniji ulaz rizikuje 10 da bi zaradio 4.'
    },
    greska: {naslov: 'Promena plana zbog rasta cene', tekst: 'Viša cena se prihvata bez nove analize, pa odnos nagrade i rizika pada sa 2,5 na 0,4.'},
    ispravno: {naslov: 'Unapred zapisana granica', tekst: 'Najviša ulazna cena izračuna se pre početka, pa se iznad 50,67 kupuje samo uz novi argument i novi cilj.'},
    pouka: 'Propuštena prilika ne košta ništa, a loš ulaz košta.'
  },
  '3-3/c3': {
    naslov: 'Rano uzimanje dobitka, kasno priznanje gubitka',
    situacija: 'Dnevnik trgovanja pokazuje da su dobitne pozicije zatvarane pre cilja, a gubitne držane duže od planiranog stopa.',
    vizual: {
      tip: 'stubovi', jedinica: 'USD',
      stavke: [
        {oznaka: 'Prosečan dobitak · plan', vrednost: 75, uloga: 'ispravno'},
        {oznaka: 'Prosečan dobitak · ostvareno', vrednost: 40, uloga: 'greska'},
        {oznaka: 'Prosečan gubitak · plan', vrednost: 30, uloga: 'ispravno'},
        {oznaka: 'Prosečan gubitak · ostvareno', vrednost: 55, uloga: 'greska'}
      ],
      opis: 'Efekat dispozicije menja odnos dobitka i gubitka i pretvara pozitivnu strategiju u negativnu.'
    },
    greska: {naslov: 'Odluke vođene osećajem gubitka', tekst: 'Zatvaranje dobitka donosi olakšanje, a priznavanje gubitka bol, pa se izvršenje sistematski udaljava od plana.'},
    ispravno: {naslov: 'Dnevnik i unapred postavljeni nalozi', tekst: 'Cilj i stop se postavljaju kao nalozi pri ulazu, a dnevnik meri razliku između planiranog i ostvarenog izlaza.'},
    pouka: 'Strategija vredi onoliko koliko je disciplinovano izvršenje.'
  },
  'p6-automat': {
    naslov: 'Pravilo bez stanja pozicije',
    situacija: 'Strategija je opisana rečima „kupi kada se bar otvori iznad prethodnog“, bez pravila šta raditi kada je pozicija već otvorena.',
    vizual: {
      tip: 'stubovi', jedinica: 'otvorenih naloga',
      stavke: [
        {oznaka: 'Pravilo bez stanja', vrednost: 37, uloga: 'greska'},
        {oznaka: 'Konačni automat', vrednost: 21, uloga: 'ispravno'}
      ],
      opis: 'Bez stanja se svaki novi signal pretvara u novu poziciju, pa se izloženost nekontrolisano povećava.'
    },
    greska: {naslov: 'Nedorečen usmeni opis', tekst: 'Svaki ponovljeni signal otvara dodatnu poziciju, pa test i stvarno trgovanje daju različit broj naloga i različit rizik.'},
    ispravno: {naslov: 'Stanja i prelazi', tekst: 'Strategija se zapisuje kao automat sa stanjima RAVNO, KUPOVINA i PRODAJA, a za svako stanje navodi se šta se dešava sa novim signalom.'},
    pouka: 'Ako pravilo ne može da se zapiše kao automat, ono još nije dovoljno precizno da bi se testiralo.'
  },
  'p6-testiranje': {
    naslov: 'Test sa optimističnim izvršenjem',
    situacija: 'Kada su u istom baru dostignuti i cilj i stop, test pretpostavlja da je prvo dostignut cilj, a spred se ne računa.',
    vizual: {
      tip: 'linije', jedinica: 'pips', xIme: 'Mesec', x: ['0', '1', '2', '3', '4', '5', '6', '7'],
      serije: [
        {ime: 'Optimistične pretpostavke', uloga: 'greska', vrednosti: [0, 60, 140, 210, 300, 380, 470, 500]},
        {ime: 'Realne pretpostavke', uloga: 'ispravno', vrednosti: [0, -20, -30, -80, -110, -150, -210, -280]}
      ],
      opis: 'Isto pravilo na istim podacima daje +500 ili −280 pipsa, u zavisnosti od pretpostavki o izvršenju.'
    },
    greska: {naslov: 'Pretpostavke u korist strategije', tekst: 'Nejasni barovi se tumače kao dobitni, a troškovi se zanemaruju, pa test prikazuje prednost koja ne postoji.'},
    ispravno: {naslov: 'Konzervativno izvršenje', tekst: 'Kod nejasnih barova pretpostavlja se da je prvo dostignut stop, uračunava se spred, a ulaz se izvršava tek na sledećem baru.'},
    pouka: 'Strategija koja ne preživi realne pretpostavke nema stvarnu prednost.'
  },
  'termin-4': {
    naslov: 'Visok prag i mali broj signala',
    situacija: 'Sa pragom pada od 3% prosečan prinos naredne sesije je +0,9%, pa student zaključuje da se cena posle većeg pada pouzdano oporavlja.',
    vizual: {
      tip: 'stubovi', jedinica: '% naredne sesije',
      stavke: [
        {oznaka: 'Prag 3% · 9 signala', vrednost: 0.9, uloga: 'greska'},
        {oznaka: 'Prag 1% · 85 signala', vrednost: 0.12, uloga: 'ispravno'},
        {oznaka: 'Sve sesije', vrednost: 0.05, uloga: 'osnova'}
      ],
      opis: 'Na većem broju signala efekat se gotovo izjednačava sa prosekom svih sesija.'
    },
    greska: {naslov: 'Zaključak na devet slučajeva', tekst: 'Prosek od devet signala zavisi od jednog ili dva velika dana, pa ne predstavlja pouzdan dokaz.'},
    ispravno: {naslov: 'Broj signala i troškovi', tekst: 'Rezultat se čita zajedno sa brojem signala i standardnom greškom, a proverava se i posle troškova ulaska i izlaska.'},
    pouka: 'Što je prag strožiji, efekat je izraženiji, ali i manje pouzdan.'
  },
  '2-5/c3': {
    naslov: 'Strategija koja „gubi“ od kupi i drži',
    situacija: 'MACD strategija donosi 15%, a kupi i drži 24%, pa student zaključuje da strategija nema smisla.',
    vizual: {
      tip: 'linije', jedinica: 'kapital', xIme: 'Mesec', x: ['0', '', '2', '', '4', '', '6', ''],
      serije: [
        {ime: 'Kupi i drži (pad do 18%)', uloga: 'greska', vrednosti: [100, 108, 115, 103, 95, 104, 116, 124]},
        {ime: 'Strategija (pad do 8%)', uloga: 'ispravno', vrednosti: [100, 104, 108, 106, 104, 107, 111, 115]}
      ],
      opis: 'Strategija ima manji prinos, ali i mnogo manji pad, a polovinu vremena kapital nije izložen tržištu.'
    },
    greska: {naslov: 'Poređenje samo po prinosu', tekst: 'Zanemaruju se najveći pad i izloženost, pa se rizik dve alternative ne uzima u obzir.'},
    ispravno: {naslov: 'Prinos po jedinici rizika', tekst: 'Porede se odnos prinosa i najvećeg pada, izloženost i stabilnost kapitala. Ovde je odnos 1,88 za strategiju i 1,33 za kupi i drži.'},
    pouka: 'Strategija se ocenjuje po tome koliko prinosa donosi za rizik koji preuzima.'
  },
  'termin-11': {
    naslov: 'Isti bruto rezultat, različit neto',
    situacija: 'Dve Python strategije završavaju sa bruto prinosom od 30%, ali strategija B ima 140 naloga, a strategija A samo 20.',
    vizual: {
      tip: 'stubovi', jedinica: '%',
      stavke: [
        {oznaka: 'B · bruto', vrednost: 30, uloga: 'greska'},
        {oznaka: 'B · neto (140 naloga)', vrednost: 16, uloga: 'osnova'},
        {oznaka: 'A · neto (20 naloga)', vrednost: 28, uloga: 'ispravno'}
      ],
      opis: 'Uz trošak od 0,1% po nalogu strategija sa mnogo naloga gubi skoro polovinu rezultata.'
    },
    greska: {naslov: 'Poređenje bez troškova', tekst: 'Strategije se rangiraju po bruto prinosu, pa ona sa mnogo naloga izgleda jednako dobro.'},
    ispravno: {naslov: 'Neto prinos, pad i broj naloga', tekst: 'Poređenje se radi posle troškova, uz najveći pad i broj naloga, jer svaki nalog nosi trošak i rizik izvršenja.'},
    pouka: 'Troškovi su sigurni, a prednost strategije nije, pa ih uvek uračunajte.'
  },
  'p11-merila': {
    naslov: 'Uspešnost od 80% i gubitak',
    situacija: 'Strategija dobija u četiri od pet naloga, pa trgovac smatra da je vrlo dobra, ali stanje računa posle godinu dana pada.',
    vizual: {
      tip: 'linije', jedinica: 'USD', xIme: 'Nalog', x: ['0', '', '', '', '4', '', '', '', '', '9', '', '', '', '13'],
      serije: [{ime: 'Stanje računa', uloga: 'osnova', vrednosti: [1000, 1050, 1100, 1150, 900, 950, 1000, 1050, 1100, 850, 900, 950, 1000, 750]}],
      nivoi: [{y: 1000, tekst: 'početni kapital'}],
      oznake: [{i: 4, serija: 0, tekst: 'jedan gubitak poništava pet dobitaka', uloga: 'greska'}],
      opis: 'Mali česti dobici i retki veliki gubici daju negativno očekivanje.'
    },
    greska: {naslov: 'Uspešnost kao glavno merilo', tekst: 'Visok udeo dobitnih naloga skriva činjenicu da je prosečan gubitak pet puta veći od prosečnog dobitka.'},
    ispravno: {naslov: 'Očekivanje i profitni faktor', tekst: 'Na grafikonu ima deset dobitaka po 50 i tri gubitka po 250. Neto je −250 USD, prosek je oko −19,23 USD po trgovini, a profitni faktor je 500/750 ≈ 0,67.'},
    pouka: 'Profitabilnost zavisi od odnosa uspešnosti i veličine dobitaka i gubitaka, a ne od uspešnosti same.'
  },
  'p12-trenddoji': {
    naslov: 'Rezultat optimizacije kao očekivanje',
    situacija: 'Na optimizacionom periodu strategija „Trend i doji“ donosi 820 pipsa, pa trgovac planira kapital prema tom rezultatu.',
    vizual: {
      tip: 'stubovi', jedinica: 'pips',
      stavke: [
        {oznaka: 'Optimizacioni period', vrednost: 820, uloga: 'greska'},
        {oznaka: 'Test period', vrednost: 210, uloga: 'ispravno'}
      ],
      opis: 'Rezultat testa je oko 74% niži nego na optimizacionom periodu.'
    },
    greska: {naslov: 'Planiranje po najboljem rezultatu', tekst: 'Rezultat na podacima na kojima su birani parametri uključuje i prilagođavanje šumu, pa je previše optimističan.'},
    ispravno: {naslov: 'Očekivanje iz testa', tekst: 'Realna procena zasniva se na test periodu koji nije korišćen pri izboru, a velika degradacija je znak za oprez.'},
    pouka: 'Rezultat optimizacije je gornja granica, a test je realna procena.'
  },
  'termin-12': {
    naslov: 'Najbolja ćelija mreže na novom periodu',
    situacija: 'Pretraga po mreži Bollinger parametara pronalazi Šarpov koeficijent 1,9 na treningu, a na testu isti parametri daju 0,3.',
    vizual: {
      tip: 'stubovi', jedinica: 'Šarpov koeficijent',
      stavke: [
        {oznaka: 'Najbolji na treningu', vrednost: 1.9, uloga: 'greska'},
        {oznaka: 'Isti parametri na testu', vrednost: 0.3, uloga: 'ispravno'},
        {oznaka: 'Prosek mreže na testu', vrednost: 0.25, uloga: 'osnova'}
      ],
      opis: 'Na testu je izabrana kombinacija jedva bolja od proseka svih kombinacija.'
    },
    greska: {naslov: 'Maksimum kao procena', tekst: 'Najbolji od mnogo rezultata je i najbolje uklopljen u slučajnost, pa precenjuje buduće ponašanje.'},
    ispravno: {naslov: 'Zamrznut izbor i pošten test', tekst: 'Parametri se biraju samo na treningu, zamrzavaju, a zatim jednom proveravaju na periodu koji nije viđen.'},
    pouka: 'Što više kombinacija isprobate, to je veća razlika između najboljeg rezultata i stvarnog očekivanja.'
  },
  'v10-optimizacija2d': {
    naslov: 'Izolovani vrh na toplotnoj mapi',
    situacija: 'Na mapi profita jedna ćelija daje 900 pipsa, a njeni susedi oko 150, dok druga oblast daje stabilnih 560 do 620 pipsa.',
    vizual: {
      tip: 'stubovi', jedinica: 'pips',
      stavke: [
        {oznaka: 'Vrh · optimizacija', vrednost: 900, uloga: 'greska'},
        {oznaka: 'Vrh · test', vrednost: -120, uloga: 'greska'},
        {oznaka: 'Plato · optimizacija', vrednost: 620, uloga: 'ispravno'},
        {oznaka: 'Plato · test', vrednost: 410, uloga: 'ispravno'}
      ],
      opis: 'Izolovani vrh se na testu raspada, a središte platoa zadržava veći deo rezultata.'
    },
    greska: {naslov: 'Izbor apsolutnog maksimuma', tekst: 'Ćelija okružena lošim rezultatima najverovatnije je slučajan pogodak, pa mala promena tržišta briše njenu prednost.'},
    ispravno: {naslov: 'Središte robusne oblasti', tekst: 'Bira se kombinacija sa najboljim prosekom susedstva 3 × 3, uz dovoljan broj naloga.'},
    pouka: 'U optimizaciji ne tražite najviši vrh, već najširi plato.'
  },
  '2-4/c3': {
    naslov: 'Izveštaj sa samo jednom varijantom',
    situacija: 'Student je isprobao 64 varijante strategije, a u radu prikazuje samo pobedničku, sa Šarpovim koeficijentom 1,6.',
    vizual: {
      tip: 'stubovi', jedinica: 'Šarpov koeficijent',
      stavke: [
        {oznaka: 'Prikazana pobednička varijanta', vrednost: 1.6, uloga: 'greska'},
        {oznaka: 'Očekivani najbolji od 64 nasumične', vrednost: 1.5, uloga: 'osnova'},
        {oznaka: 'Isto pravilo na novom periodu', vrednost: 0.2, uloga: 'ispravno'}
      ],
      opis: 'Najbolji od 64 pokušaja jedva je bolji od onoga što bi dao i čist šum.'
    },
    greska: {naslov: 'Skrivanje broja pokušaja', tekst: 'Čitalac ne zna koliko je varijanti isprobano, pa ne može da proceni koliko je rezultat posledica sreće.'},
    ispravno: {naslov: 'Potpun zapis eksperimenta', tekst: 'Dokumentuju se sve varijante, podaci, parametri i seme, a zaključak se proverava na novom periodu.'},
    pouka: 'Rezultat bez broja pokušaja ne može se pošteno oceniti.'
  },
  '3-2/c1': {
    naslov: 'Odnos 3 prema 1 koji gubi',
    situacija: 'Trgovac bira samo pozicije sa odnosom nagrade i rizika 3, ali takvi ciljevi se dostižu u svega 20% slučajeva.',
    vizual: {
      tip: 'stubovi', jedinica: 'R po nalogu',
      stavke: [
        {oznaka: 'R = 3, uspešnost 20%', vrednost: -0.2, uloga: 'greska'},
        {oznaka: 'R = 1, uspešnost 60%', vrednost: 0.2, uloga: 'ispravno'}
      ],
      opis: 'Očekivanje je 0,2 · 3 − 0,8 · 1 = −0,2 R, odnosno 0,6 · 1 − 0,4 · 1 = +0,2 R.'
    },
    greska: {naslov: 'Odnos bez verovatnoće', tekst: 'Visok odnos nagrade i rizika smatra se dovoljnim, iako su udaljeni ciljevi retko dostignuti.'},
    ispravno: {naslov: 'Očekivana vrednost i prag', tekst: 'Prag uspešnosti računa se kao L / (G + L), a stvarna uspešnost iz testa mora biti jasno iznad njega, i to posle troškova.'},
    pouka: 'Odnos nagrade i rizika ima smisla samo zajedno sa verovatnoćom da se cilj dostigne.'
  },
  '3-2/c2': {
    naslov: 'Gubitak tri puta veći od planiranog',
    situacija: 'Pozicija od 500 akcija ima stop na 760, uz ulaz po 800, pa je planirani gubitak 1% kapitala. Posle loše vesti akcija otvara na 680.',
    vizual: {
      tip: 'stubovi', jedinica: '% kapitala',
      stavke: [
        {oznaka: 'Planirani gubitak', vrednost: -1, uloga: 'osnova'},
        {oznaka: 'Gubitak pri jazu · 500 akcija', vrednost: -3, uloga: 'greska'},
        {oznaka: 'Gubitak pri jazu · 330 akcija', vrednost: -2, uloga: 'ispravno'}
      ],
      opis: 'Pozicija prilagođena stresnom scenariju ograničava gubitak i kada stop ne može da se izvrši po planu.'
    },
    greska: {naslov: 'Veličina samo prema stopu', tekst: 'Pretpostavlja se da će stop uvek biti izvršen po zadatoj ceni, pa jaz utrostručava gubitak.'},
    ispravno: {naslov: 'Provera stresnog scenarija', tekst: 'Pozicija se računa i za realan jaz, na primer pad od 15%, i smanjuje dok gubitak u tom scenariju ne bude prihvatljiv.'},
    pouka: 'Veličinu pozicije određuje najgori realan scenario, a ne samo rastojanje do stopa.'
  },
  '3-3/c4': {
    naslov: 'Dobra analiza bez plana izlaza',
    situacija: 'Fundamentalna i tehnička analiza ukazuju na kupovinu po 95, ali investitor ne postavlja stop, jer veruje u svoju procenu vrednosti.',
    vizual: {
      tip: 'linije', jedinica: 'cena', xIme: 'Nedelja', x: ['0', '1', '2', '3', '4', '5', '6', '7'],
      serije: [{ime: 'Cena posle ulaza', uloga: 'osnova', vrednosti: [95, 97, 93, 89, 88, 86, 84, 85]}],
      nivoi: [{y: 89, tekst: 'planirani stop 89', uloga: 'ispravno'}],
      oznake: [{i: 3, serija: 0, tekst: 'izlaz po planu −6,3%', uloga: 'ispravno'}, {i: 6, serija: 0, tekst: 'bez stopa −11,6%', uloga: 'greska'}],
      opis: 'Bez unapred određenog izlaza gubitak raste dok se procena ne promeni.'
    },
    greska: {naslov: 'Uverenje umesto plana', tekst: 'Pad cene se tumači kao još bolja prilika, pa gubitak raste bez jasne tačke u kojoj se ideja proglašava pogrešnom.'},
    ispravno: {naslov: 'Odluka sa tri dela', tekst: 'Uz procenu vrednosti i trenutak ulaza unapred se zapisuju stop, cilj i veličina pozicije, pa je gubitak ograničen na 6,3%.'},
    pouka: 'Dobra analiza bez upravljanja rizikom je samo mišljenje.'
  },
  'p13-dokumentacija': {
    naslov: 'Test koji se preklapa sa optimizacijom',
    situacija: 'U seminarskom radu optimizacija obuhvata 2019-2021, a test 2021-2022, pa je godina 2021 u oba perioda.',
    vizual: {
      tip: 'stubovi', jedinica: '% prinosa na testu',
      stavke: [
        {oznaka: 'Test se preklapa sa optimizacijom', vrednost: 18, uloga: 'greska'},
        {oznaka: 'Odvojen test 2022', vrednost: 4, uloga: 'ispravno'}
      ],
      opis: 'Preklapanje perioda prenosi deo prilagođavanja iz optimizacije u test.'
    },
    greska: {naslov: 'Nejasno razdvojeni periodi', tekst: 'Deo testa je već korišćen za izbor parametara, pa rezultat testa više nije nezavisna provera.'},
    ispravno: {naslov: 'Jasno zapisani i odvojeni periodi', tekst: 'U dokumentaciji se navode tačni datumi oba perioda, test počinje posle kraja optimizacije, a parametri se ne menjaju posle otvaranja testa.'},
    pouka: 'Dokumentacija treba da omogući čitaocu da proveri da li je test zaista bio nezavisan.'
  }
});
