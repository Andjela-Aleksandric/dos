/* Dodatni slučajevi iz prakse: drugi primer za odabrane podlekcije, sa analizom kroz vreme. */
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
  },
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
  },
  'p5-nalozi': {
    naslov: 'Limitirani nalog koji nikad nije izvršen',
    situacija: 'Trgovac želi da kupi akciju posle dobrih rezultata, ali postavlja limit 2% ispod trenutne cene, nadajući se boljoj ceni.',
    vizual: {
      tip: 'linije', jedinica: 'din.', xIme: 'Dan', x: ['1', '2', '3', '4', '5', '6', '7', '8'],
      serije: [{ime: 'Cena akcije', uloga: 'osnova', vrednosti: [500, 503, 498.5, 507, 512, 519, 524, 530]}],
      nivoi: [{y: 490, tekst: 'limit kupovine 490', uloga: 'greska'}, {y: 500, tekst: 'cena pri odluci', uloga: 'ispravno'}],
      opis: 'Cena se ni jednom ne spušta do limita, pa nalog ostaje neizvršen dok akcija raste 6%.'
    },
    greska: {naslov: 'Limit daleko od tržišta', tekst: 'Ušteda od 2% na ceni je bila važnija od samog ulaza. Trgovac na kraju kupuje po 530, 8% iznad limita.'},
    ispravno: {naslov: 'Limit prema razlogu ulaza', tekst: 'Kada je razlog ulaza nova informacija, limit se postavlja tik iznad trenutne ponude ili se koristi tržišni nalog za deo pozicije.'},
    tok: [
      {i: 1, naslov: 'Odluka', tekst: 'U trenutku odluke cena je 500, a limitirani nalog za kupovinu postavljen je na 490.'},
      {i: 3, naslov: 'Najbliže limitu', tekst: 'Najniža dnevna cena iznosi 498,5, što je i dalje 8,5 dinara iznad limita, pa nalog ostaje neizvršen.'},
      {i: 8, naslov: 'Propuštena prilika', tekst: 'Cena je porasla na 530, pa pre slanja limitiranog naloga uvek procenite koliko bi vas koštalo da nalog uopšte ne bude izvršen.'}
    ]
  },
  'p7-anatomija': {
    naslov: 'Shooting star na vrhu raspona',
    situacija: 'Posle rasta od 92 do 100 pojavljuje se sveća sa dugom gornjom senkom i malim telom pri dnu. Trgovac koji drži poziciju razmišlja da li da proda.',
    vizual: {
      tip: 'svece', jedinica: 'din.',
      svece: [[92, 94, 91.6, 93.6], [93.6, 95.6, 93.2, 95.3], [95.3, 97.4, 95, 97], [97, 99.2, 96.8, 98.9], [99, 102.6, 98.7, 99.3], [99.3, 99.6, 97, 97.3], [97.3, 97.8, 95.2, 95.6], [95.6, 96.2, 94, 94.4]],
      nivoi: [{y: 98.7, tekst: 'dno sveće 98,7', uloga: 'ispravno'}],
      oznake: [{i: 4, tekst: 'shooting star', uloga: 'osnova'}, {i: 5, tekst: 'potvrda', uloga: 'ispravno'}],
      opis: 'Duga gornja senka pokazuje da su kupci podigli cenu na 102,6, a prodavci je vratili gotovo na otvaranje.'
    },
    greska: {naslov: 'Ignorisanje upozorenja', tekst: 'Trgovac vidi zelenu sveću i zaključuje da je dan bio dobar za kupce. Drži poziciju bez stopa i gubi sav dobitak iz poslednje dve sveće.'},
    ispravno: {naslov: 'Stop ispod sveće', tekst: 'Stop se pomera tik ispod dna sveće, na 98,7. Kada naredna sveća zatvori niže, pozicija se zatvara sa očuvanim dobitkom.'},
    tok: [
      {i: 4, naslov: 'Rast', tekst: 'Četiri sveće se zatvaraju blizu svojih maksimuma, pa kupci jasno vode tržište.'},
      {i: 5, naslov: 'Shooting star', tekst: 'Cena tokom perioda dostiže 102,6, a zatvara se na 99,3, pa je gornja senka oko jedanaest puta duža od tela.'},
      {i: 6, naslov: 'Potvrda', tekst: 'Naredna sveća se zatvara na 97,3, ispod dna prethodne sveće, pa se stop aktivira oko 98,7.'},
      {i: 8, naslov: 'Ishod', tekst: 'Cena pada na 94,4, pa je izlaz na potvrdi sačuvao oko 4,3 dinara po akciji.'}
    ]
  },
  '2-3/c2': {
    naslov: 'Bullish engulfing na podršci',
    situacija: 'Akcija pada nekoliko dana do poznate podrške na 80 dinara. Na samoj podršci pojavljuje se velika rastuća sveća koja obuhvata telo prethodne.',
    vizual: {
      tip: 'svece', jedinica: 'din.',
      svece: [[88, 88.4, 86.2, 86.6], [86.6, 87, 84.4, 84.8], [84.8, 85.2, 82.5, 82.9], [82.9, 83.2, 80.4, 81], [80.8, 84.2, 80.1, 83.9], [83.9, 85.6, 83.5, 85.2], [85.2, 87.3, 84.8, 86.9], [86.9, 88.6, 86.5, 88.2]],
      nivoi: [{y: 80, tekst: 'podrška 80', uloga: 'ispravno'}],
      oznake: [{i: 4, tekst: 'engulfing na podršci', uloga: 'ispravno'}],
      opis: 'Isti obrazac kao u bočnom rasponu, ali sada posle pada i na nivou gde su kupci već reagovali.'
    },
    greska: {naslov: 'Odbacivanje svih obrazaca', tekst: 'Posle loših iskustava sa obrascima u bočnom kretanju trgovac ih potpuno ignoriše i propušta jasan signal.'},
    ispravno: {naslov: 'Obrazac plus kontekst', tekst: 'Prethodni pad, poznata podrška i potvrda narednom svećom zajedno daju ulaz sa stopom ispod 80 i rizikom od oko 4%.'},
    tok: [
      {i: 4, naslov: 'Pad do podrške', tekst: 'Četiri opadajuće sveće spuštaju cenu do 81.'},
      {i: 5, naslov: 'Engulfing', tekst: 'Telo sveće od 80,8 do 83,9 obuhvata telo prethodne sveće, a najniža cena od 80,1 ostaje iznad podrške.'},
      {i: 6, naslov: 'Ulaz', tekst: 'Zatvaranje na 85,2, iznad maksimuma engulfing sveće, potvrđuje obrazac, pa se ulazi oko 85 sa stopom na 79,8.'},
      {i: 8, naslov: 'Ishod', tekst: 'Cena dostiže 88,2, pa je dobitak 3,2 uz rizik od 5,2. Obrazac ima vrednost samo tamo gde postoji kretanje koje može da preokrene.'}
    ]
  },
  '2-5/c1': {
    naslov: 'Tri sveće sa dugim donjim senkama',
    situacija: 'Posle pada od 15% tri dana zaredom cena tokom dana pada ispod 70, ali se svakog dana zatvara iznad tog nivoa.',
    vizual: {
      tip: 'svece', jedinica: 'din.',
      svece: [[80, 80.4, 77.6, 78], [78, 78.3, 75.2, 75.6], [75.6, 76, 72.4, 72.8], [72.8, 73.2, 68.6, 71.9], [71.9, 72.5, 68.9, 72.1], [72.1, 72.6, 69.2, 72.3], [72.3, 75.4, 72, 75.1], [75.1, 77.2, 74.8, 76.9], [76.9, 78.6, 76.4, 78.3], [78.3, 79.4, 77.6, 79.1]],
      nivoi: [{y: 70, tekst: 'nivo 70', uloga: 'ispravno'}],
      oznake: [{i: 6, tekst: 'potvrda', uloga: 'ispravno'}],
      opis: 'Ponovljeno odbijanje istog nivoa jače je od jedne sveće.'
    },
    greska: {naslov: 'Kupovina na prvoj senci', tekst: 'Kupovina na prvoj dugoj senci, uz stop odmah ispod nje, ima rizik da se stop pogodi na narednom testu nivoa.'},
    ispravno: {naslov: 'Čekanje izlaska iz zone', tekst: 'Ulaz posle zatvaranja iznad maksimuma tri sveće, na 75, sa stopom ispod 68,5. Rizik je veći, ali je verovatnoća znatno bolja.'},
    tok: [
      {i: 3, naslov: 'Pad', tekst: 'Tri snažne opadajuće sveće pokazuju da prodavci vode tržište.'},
      {i: 4, naslov: 'Prvo odbijanje', tekst: 'Cena pada do 68,6, a zatvara se na 71,9, što pokazuje da su se ispod 70 pojavili kupci.'},
      {i: 6, naslov: 'Treće odbijanje', tekst: 'Tri dana zaredom cena se vraća iznad 70, jer prodavci ne uspevaju da je zadrže niže.'},
      {i: 7, naslov: 'Potvrda', tekst: 'Zatvaranje na 75,1, iznad cele zone, predstavlja trenutak za ulaz.'},
      {i: 10, naslov: 'Ishod', tekst: 'Cena dostiže 79,1, pa je dobitak oko 4 dinara uz rizik od 6,5. Na sledećem otporu, blizu 80, razmotrite delimičan izlaz.'}
    ]
  },
  '2-1/c2': {
    naslov: 'Podrška koja postaje otpor',
    situacija: 'Akcija dugo drži podršku na 50 dinara. Posle loših vesti cena je probija i zatvara se na 47.',
    vizual: {
      tip: 'linije', jedinica: 'din.', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [{ime: 'Cena', uloga: 'osnova', vrednosti: [53, 51, 50.4, 52, 50.6, 47, 46.2, 48.4, 49.8, 47.5, 45, 43.6]}],
      nivoi: [{y: 50, tekst: 'stara podrška 50', uloga: 'greska'}],
      oznake: [{i: 8, serija: 0, tekst: 'test odozdo', uloga: 'ispravno'}],
      opis: 'Posle proboja isti nivo zaustavlja rast, jer prethodni kupci žele da izađu bez gubitka.'
    },
    greska: {naslov: 'Kupovina na povratku', tekst: 'Trgovac misli da je pad bio preteran i kupuje kada cena dođe do 49,8. Cena se odbija od 50 i pada na 43,6.'},
    ispravno: {naslov: 'Promena uloge nivoa', tekst: 'Probijena podrška se tretira kao otpor. Povratak do 50 je mesto za izlaz iz preostalih pozicija ili za prodaju sa stopom iznad 51.'},
    tok: [
      {i: 5, naslov: 'Podrška drži', tekst: 'Cena dva puta testira nivo od 50 i oba puta se odbija naviše.'},
      {i: 6, naslov: 'Proboj', tekst: 'Posle loših vesti cena se zatvara na 47 i probija podršku.'},
      {i: 9, naslov: 'Test odozdo', tekst: 'Cena se vraća do 49,8, ali ne prelazi 50, jer mnogi koji su kupili iznad tog nivoa sada prodaju čim izađu na nulu.'},
      {i: 12, naslov: 'Ishod', tekst: 'Cena pada na 43,6, pa na grafikonu označavajte i probijene nivoe, jer oni često menjaju ulogu.'}
    ]
  },
  '2-2/c2': {
    naslov: 'Divergencija koja je zaista upozorila',
    situacija: 'Cena pravi novi vrh na 128, a RSI ostaje ispod svog prethodnog vrha. Trgovac drži poziciju iz ranijeg rasta.',
    vizual: {
      tip: 'linije', jedinica: 'vrednost', xIme: 'Nedelja', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [
        {ime: 'Cena', uloga: 'osnova', vrednosti: [100, 108, 116, 121, 117, 123, 128, 124, 119, 113, 109, 106]},
        {ime: 'RSI(14)', uloga: 'greska', vrednosti: [55, 68, 76, 79, 63, 68, 66, 54, 46, 40, 37, 35]}
      ],
      oznake: [{i: 6, serija: 1, tekst: 'niži vrh RSI-a', uloga: 'greska'}],
      opis: 'Viši vrh cene uz niži vrh RSI-a pokazuje da rast gubi snagu.'
    },
    greska: {naslov: 'Gledanje samo cene', tekst: 'Novi vrh cene deluje kao potvrda trenda, pa trgovac ne pomera stop i vraća veći deo dobiti.'},
    ispravno: {naslov: 'Divergencija plus probijeno dno', tekst: 'Divergencija je upozorenje, a izlaz sledi kada cena probije poslednje dno na 117. Tako se izlazi oko 117 umesto na 106.'},
    tok: [
      {i: 4, naslov: 'Prvi vrh', tekst: 'Cena dostiže prvi vrh na 121, a RSI je na 79.'},
      {i: 7, naslov: 'Drugi vrh', tekst: 'Cena pravi viši vrh na 128, a RSI dostiže samo 66, što je divergencija, pa stop podignite ispod dna od 117.'},
      {i: 9, naslov: 'Potvrda', tekst: 'Cena pada na 119, a sledećeg dana probija 117, pa se pozicija zatvara.'},
      {i: 12, naslov: 'Ishod', tekst: 'Cena pada na 106, pa je izlaz na potvrdi sačuvao oko 11 dinara po akciji.'}
    ]
  },
  'p8-oscilatori': {
    naslov: 'Stochastic u bočnom rasponu',
    situacija: 'Akcija se tri meseca kreće između 40 i 46 dinara. Trgovac koristi Stochastic za ulaze na krajevima raspona.',
    vizual: {
      tip: 'linije', jedinica: 'vrednost', xIme: 'Nedelja', x: ['1', '', '3', '', '5', '', '7', '', '9', ''],
      serije: [
        {ime: 'Cena', uloga: 'osnova', vrednosti: [43, 41, 40.4, 42.5, 45.2, 45.8, 43.6, 40.8, 41.6, 44.4]},
        {ime: 'Stochastic', uloga: 'ispravno', vrednosti: [45, 22, 12, 48, 84, 90, 52, 15, 28, 74]}
      ],
      nivoi: [{y: 20, tekst: 'zona 20'}, {y: 80, tekst: 'zona 80'}],
      opis: 'U rasponu bez trenda oscilator radi upravo ono za šta je napravljen.'
    },
    greska: {naslov: 'Isti alat i u trendu', tekst: 'Kada se raspon jednom probije, isti signali počinju da daju gubitke, a trgovac nastavlja jer je alat ranije radio.'},
    ispravno: {naslov: 'Pravilo za raspon i izlaz', tekst: 'Kupovina kada Stochastic izađe iznad 20 blizu 40, prodaja blizu 46. Ako se cena zatvori van raspona, strategija se pauzira.'},
    tok: [
      {i: 3, naslov: 'Dno raspona', tekst: 'Cena je na dnu raspona, na 40,4, a Stochastic na 12.'},
      {i: 4, naslov: 'Kupovina', tekst: 'Stochastic izlazi iznad 20, pa se kupuje na 42,5 sa stopom ispod 39,5.'},
      {i: 6, naslov: 'Prodaja', tekst: 'Stochastic dostiže 90, a cena 45,8, blizu vrha raspona, pa se pozicija zatvara sa dobitkom od 3,3 dinara.'},
      {i: 10, naslov: 'Pravilo', tekst: 'Oscilator koristite u rasponu, a pre svakog ulaza proverite da li raspon i dalje postoji.'}
    ]
  },
  '1-1/c2': {
    naslov: 'Kada je novčani tok bolji od dobiti',
    situacija: 'Kompanija prijavljuje pad dobiti zbog velike amortizacije nove fabrike. Tržište reaguje padom cene.',
    vizual: {
      tip: 'linije', jedinica: 'mil. din.', xIme: 'Godina', x: ['1', '2', '3', '4'],
      serije: [
        {ime: 'Neto dobit', uloga: 'greska', vrednosti: [40, 34, 31, 36]},
        {ime: 'Novčani tok iz poslovanja', uloga: 'ispravno', vrednosti: [48, 55, 62, 68]}
      ],
      opis: 'Dobit pada zbog troška koji nije odliv gotovine, a novac iz poslovanja stalno raste.'
    },
    greska: {naslov: 'Prodaja na naslovu', tekst: 'Investitor prodaje akciju zbog pada dobiti, ne gledajući da je pad posledica računovodstvenog troška.'},
    ispravno: {naslov: 'Čitanje sva tri izveštaja', tekst: 'Razlika između CFO i dobiti potiče od amortizacije. Fabrika radi i donosi novac, pa je pad cene prilika, a ne upozorenje.'},
    tok: [
      {i: 2, naslov: 'Pad dobiti', tekst: 'Dobit pada na 34, a novčani tok iz poslovanja raste na 55, pri čemu razlika potiče od amortizacije nove investicije.'},
      {i: 3, naslov: 'Rast gotovine', tekst: 'Novčani tok je dvostruko veći od dobiti, pa proverite da li razlika potiče od nenovčanih troškova, kao u ovom slučaju, ili od jednokratnih priliva.'},
      {i: 4, naslov: 'Oporavak', tekst: 'Dobit raste na 36 i tržište menja procenu kompanije.'}
    ]
  },
  '1-2/c1': {
    naslov: 'Niski P/E ciklične kompanije',
    situacija: 'Čeličana ima P/E od 5 na vrhuncu ciklusa, jer je dobit izuzetno visoka. Investitor je smatra najjeftinijom akcijom u sektoru.',
    vizual: {
      tip: 'linije', jedinica: 'vrednost', xIme: 'Godina', x: ['1', '2', '3', '4', '5', '6'],
      serije: [
        {ime: 'P/E', uloga: 'greska', vrednosti: [12, 8, 5, 9, 28, 14]},
        {ime: 'Cena (indeks)', uloga: 'osnova', vrednosti: [60, 85, 100, 72, 48, 55]}
      ],
      oznake: [{i: 2, serija: 0, tekst: 'najniži P/E', uloga: 'greska'}],
      opis: 'Kod cikličnih kompanija najniži P/E se javlja na vrhu ciklusa, kada je dobit privremeno najveća.'
    },
    greska: {naslov: 'P/E na vrhuncu dobiti', tekst: 'Kupovina na P/E od 5 je kupovina po najvišoj ceni ciklusa. Kada dobit padne, cena pada više od 50%.'},
    ispravno: {naslov: 'Normalizovana dobit', tekst: 'Za ciklične kompanije koristite prosečnu dobit kroz ceo ciklus ili cenu u odnosu na knjigovodstvenu vrednost.'},
    tok: [
      {i: 2, naslov: 'Rast ciklusa', tekst: 'Dobit raste brže od cene akcije, pa P/E opada.'},
      {i: 3, naslov: 'Vrh', tekst: 'P/E od 5 izgleda povoljno, iako je cena na svom maksimumu.'},
      {i: 5, naslov: 'Dno ciklusa', tekst: 'Dobit je gotovo nestala, pa P/E raste na 28 i akcija izgleda skupo upravo kada je najjeftinija.'},
      {i: 6, naslov: 'Pravilo', tekst: 'Kod cikličnih kompanija tumačite P/E obrnuto i uvek proverite u kom delu ciklusa je sektor.'}
    ]
  },
  'p6-testiranje': {
    naslov: 'Isti signal sa i bez troškova',
    situacija: 'Kratkoročna strategija otvara oko 30 naloga mesečno. Prosečan bruto dobitak po nalogu je 1,5 pipsa, a spred je 1,2 pipsa.',
    vizual: {
      tip: 'stubovi', jedinica: 'pipsa mesečno',
      stavke: [
        {oznaka: 'Bruto rezultat', vrednost: 45, uloga: 'greska'},
        {oznaka: 'Spred', vrednost: -36, uloga: 'osnova'},
        {oznaka: 'Neto rezultat', vrednost: 9, uloga: 'ispravno'}
      ],
      opis: 'Skoro ceo dobitak odlazi na trošak trgovanja.'
    },
    greska: {naslov: 'Test bez spreda', tekst: 'Bruto test pokazuje 45 pipsa mesečno i deluje kao stabilna strategija.'},
    ispravno: {naslov: 'Trošak u svakom nalogu', tekst: 'Sa uračunatim spredom ostaje 9 pipsa, a uz proklizavanje od 0,3 pipsa rezultat je nula.'},
    tok: [
      {i: 1, naslov: 'Bruto', tekst: 'Trideset naloga sa prosečnim dobitkom od 1,5 pipsa daje bruto rezultat od 45 pipsa mesečno.'},
      {i: 2, naslov: 'Trošak', tekst: 'Spred od 1,2 pipsa na trideset naloga odnosi 36 pipsa.'},
      {i: 3, naslov: 'Neto', tekst: 'Ostaje samo 9 pipsa, pa kod strategija sa malim dobitkom po nalogu trošak postaje presudan i treba ga testirati i sa vrednošću nešto većom od uobičajene.'}
    ]
  },
  'p11-merila': {
    naslov: 'Niska uspešnost i dobar rezultat',
    situacija: 'Strategija praćenja trenda dobija samo 35% naloga, ali su dobici u proseku tri puta veći od gubitaka.',
    vizual: {
      tip: 'linije', jedinica: 'din.', xIme: 'Nalog', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', '', '13', ''],
      serije: [{ime: 'Stanje računa', uloga: 'ispravno', vrednosti: [1000, 950, 900, 1050, 1000, 950, 900, 1050, 1000, 1150, 1100, 1050, 1000, 1150]}],
      opis: 'Niz malih gubitaka i povremeni veliki dobici daju rast računa.'
    },
    greska: {naslov: 'Odustajanje posle niza gubitaka', tekst: 'Posle tri gubitka zaredom trgovac menja strategiju i propušta upravo dobitni nalog koji nadoknađuje sve.'},
    ispravno: {naslov: 'Ocena prema očekivanju', tekst: 'E = 0,35 · 150 − 0,65 · 50 = 20 dinara po nalogu. Niz gubitaka je očekivan deo ove strategije.'},
    tok: [
      {i: 3, naslov: 'Dva gubitka', tekst: 'Posle dva gubitka račun je na 900, a psihološki pritisak raste.'},
      {i: 4, naslov: 'Veliki dobitak', tekst: 'Jedan nalog donosi 150 i vraća račun iznad početka.'},
      {i: 10, naslov: 'Obrazac se ponavlja', tekst: 'Posle novog niza gubitaka jedan dobitak podiže račun na 1.150.'},
      {i: 14, naslov: 'Pravilo', tekst: 'Pre početka izračunajte koliko gubitaka zaredom je očekivano za vašu uspešnost i ne menjajte strategiju pre te granice.'}
    ]
  },
  '3-2/c1': {
    naslov: 'Veličina pozicije prema volatilnosti',
    situacija: 'Trgovac uvek kupuje 1.000 akcija, bez obzira da li je akcija mirna ili volatilna.',
    vizual: {
      tip: 'stubovi', jedinica: '% računa',
      stavke: [
        {oznaka: 'Mirna akcija · fiksno', vrednost: 0.6, uloga: 'osnova'},
        {oznaka: 'Volatilna akcija · fiksno', vrednost: 2.4, uloga: 'greska'},
        {oznaka: 'Volatilna akcija · prema ATR-u', vrednost: 1, uloga: 'ispravno'}
      ],
      opis: 'Isti broj akcija nosi četiri puta veći rizik kod volatilne akcije.'
    },
    greska: {naslov: 'Fiksan broj akcija', tekst: 'Rizik po nalogu zavisi od toga koja je akcija izabrana, pa jedan nalog može da odnese više nego četiri prethodna.'},
    ispravno: {naslov: 'Rizik kao polazna tačka', tekst: 'Broj akcija = (1% računa) / (2 · ATR). Svaki nalog tada nosi isti rizik.'},
    tok: [
      {i: 1, naslov: 'Mirna akcija', tekst: 'Kod mirne akcije ATR je mali, pa gubitak do stopa iznosi 0,6% računa.'},
      {i: 2, naslov: 'Volatilna akcija', tekst: 'Isti broj akcija volatilne akcije, čiji je ATR četiri puta veći, nosi rizik od 2,4% računa.'},
      {i: 3, naslov: 'Prilagođena pozicija', tekst: 'Sa oko 420 akcija rizik pada na 1%, pa veličinu pozicije računajte pre svakog naloga, a ne jednom za sve.'}
    ]
  },
  'p10-sentiment': {
    naslov: 'Panika koja je bila prilika',
    situacija: 'Posle naglog pada indeksa mediji pišu o krizi, a indeks straha je na najvišem nivou u poslednjih pet godina.',
    vizual: {
      tip: 'linije', jedinica: 'indeks', xIme: 'Nedelja', x: ['1', '', '3', '', '5', '', '7', '', '9', ''],
      serije: [
        {ime: 'Berzanski indeks', uloga: 'osnova', vrednosti: [100, 97, 91, 84, 80, 83, 88, 92, 95, 98]},
        {ime: 'Indeks straha', uloga: 'greska', vrednosti: [18, 24, 35, 48, 52, 40, 30, 25, 21, 19]}
      ],
      oznake: [{i: 4, serija: 1, tekst: 'vrh straha', uloga: 'ispravno'}],
      opis: 'Vrh straha poklapa se sa dnom tržišta gotovo u istoj nedelji.'
    },
    greska: {naslov: 'Prodaja zajedno sa svima', tekst: 'Investitor prodaje u petoj nedelji, na dnu, jer vesti deluju sve gore.'},
    ispravno: {naslov: 'Plan za ekstremni strah', tekst: 'Unapred određen deo gotovine se ulaže u delovima kada indeks straha pređe 45 i počne da opada.'},
    tok: [
      {i: 4, naslov: 'Strah raste', tekst: 'Berzanski indeks pada 16%, a indeks straha raste na 48.'},
      {i: 5, naslov: 'Vrh', tekst: 'Indeks straha dostiže 52, a berzanski indeks 80, pa prodaja u ovom trenutku zaključava gubitak.'},
      {i: 6, naslov: 'Prvi znak', tekst: 'Strah pada na 40, pa je ovo trenutak za prvi deo kupovine.'},
      {i: 10, naslov: 'Oporavak', tekst: 'Berzanski indeks se vraća na 98, što pokazuje da se u krizi zaista sprovodi samo plan napravljen pre nje.'}
    ]
  },
  '3-3/c4': {
    naslov: 'Pomični stop koji čuva dobitak',
    situacija: 'Trgovac kupuje na 100 sa stopom na 94. Kada cena poraste, pomera stop prema pravilu, a ne prema osećaju.',
    vizual: {
      tip: 'linije', jedinica: 'din.', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', ''],
      serije: [
        {ime: 'Cena', uloga: 'osnova', vrednosti: [100, 104, 109, 113, 111, 115, 108, 104]},
        {ime: 'Pomični stop', uloga: 'ispravno', vrednosti: [94, 98, 103, 107, 107, 109, 109, 109]}
      ],
      oznake: [{i: 6, serija: 0, tekst: 'izlaz na 109', uloga: 'ispravno'}],
      opis: 'Stop prati cenu na rastojanju od 6 dinara i nikada se ne spušta.'
    },
    greska: {naslov: 'Stop koji se ne pomera', tekst: 'Sa stopom na 94 dobitak od 15 dinara se gotovo ceo vraća kada cena padne na 104.'},
    ispravno: {naslov: 'Pravilo pomeranja', tekst: 'Stop se pomera na najviše zatvaranje minus 6 dinara. Izlaz na 109 čuva 9 dinara dobitka.'},
    tok: [
      {i: 3, naslov: 'Stop iznad ulaza', tekst: 'Stop je podignut na 103, iznad ulazne cene, pa nalog više ne može da završi gubitkom.'},
      {i: 6, naslov: 'Novi vrh', tekst: 'Cena dostiže novi vrh na 115, a stop se pomera na 109.'},
      {i: 7, naslov: 'Izlaz', tekst: 'Cena pada na 108, pa se stop aktivira na 109.'},
      {i: 8, naslov: 'Pravilo', tekst: 'Rastojanje stopa odredite unapred, na primer prema ATR-u, i stop pomerajte samo u smeru dobitka.'}
    ]
  }
});
