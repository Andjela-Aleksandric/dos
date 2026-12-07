/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
  'p10-sentiment': {
    teorija: [
      'Sentiment opisuje preovlađujuće raspoloženje investitora, od straha do euforije. Meri se anketama, kao što je udeo optimista i pesimista, tržišnim pokazateljima, kao što su odnos opcija za prodaju i kupovinu (put/call) i indeks implicitne volatilnosti, i analizom vesti i društvenih mreža.',
      'Kontrarijanski pristup polazi od toga da su ekstremni nivoi sentimenta znak da je većina već delovala. Kada su gotovo svi optimisti, malo je preostalih kupaca, pa je dalji rast teži, a kada su gotovo svi pesimisti, prodaja je verovatno već iscrpljena. Pošto su pojedinačni pokazatelji bučni, oni se standardizuju i kombinuju u složeni indeks.'
    ],
    formule: [
      ['Složeni indeks', 'S = (z_BB − z_put/call − z_vol) / 3', 'znak se okreće kod pokazatelja straha'],
      ['Kontrarijanski signal', 'S > 1,5 → oprez, S < −1,5 → prilika']
    ],
    primer: {
      naslov: 'Složeni indeks',
      koraci: [
        'Bull-bear razlika iznosi +35, a istorijski prosek je +8 uz devijaciju 15, pa je z = 1,8.',
        'Put/call odnos iznosi 0,6, a prosek je 0,9 uz devijaciju 0,15, pa je z = −2, a sa obrnutim znakom +2.',
        'Indeks volatilnosti iznosi 12, a prosek 19 uz devijaciju 6, pa je z ≈ −1,2, a sa obrnutim znakom +1,2.',
        'Složeni indeks je (1,8 + 2 + 1,2)/3 ≈ 1,67, pa je sentiment u zoni euforije i kontrarijanski čitalac bi bio oprezan.'
      ],
      zakljucak: 'Sentiment je bolji kao upozorenje na rizik nego kao precizan signal za ulaz, jer ekstremno raspoloženje može trajati mesecima.'
    },
    citanje: [
      'Stubovi prikazuju standardizovane vrednosti svakog pokazatelja, pri čemu su put/call i volatilnost prikazani sa obrnutim znakom, kako bi viša vrednost svuda značila veći optimizam.',
      'Složeni z je prosek tri standardizovana pokazatelja, a tumačenje se menja kada pređe pragove euforije ili straha.',
      'Pomerajte samo jedan pokazatelj do ekstrema i uočite da složeni indeks ne prelazi prag, jer su ostali neutralni. Kombinovanje smanjuje uticaj šuma jednog izvora.',
      'Povećajte optimiste i istovremeno smanjite put/call i volatilnost, pa pratite kako sva tri pokazatelja zajedno guraju indeks u zonu euforije.'
    ]
  },
  'sentiment': {
    teorija: [
      'Tržišna cena ne reaguje na vest samu po sebi, već na razliku između objavljenog i očekivanog. Ako analitičari očekuju rast dobiti od 15%, a kompanija objavi 10%, cena može pasti iako je vest objektivno pozitivna. Zato se u analizi vesti meri iznenađenje, a ne ton naslova.',
      'U empirijskim studijama reakcija na vest meri se kao abnormalni prinos, odnosno razlika između ostvarenog prinosa i prinosa koji bi se očekivao bez vesti. Kumulativni abnormalni prinos oko datuma objave pokazuje koliko je informacije tržište ugradilo u cenu i da li je to učinilo odmah ili postepeno.'
    ],
    formule: [
      ['Iznenađenje u zaradi', 'SUE = (EPS_objavljen − EPS_očekivan) / σ(prognoza)'],
      ['Abnormalni prinos', 'ARₜ = Rₜ − E[Rₜ]', 'E[Rₜ] je, na primer, prinos tržišta'],
      ['Kumulativni abnormalni prinos', 'CAR = Σₜ ARₜ']
    ],
    primer: {
      naslov: 'Dobra vest i pad cene',
      koraci: [
        'Kompanija objavi rast dobiti od 12%, a konsenzus analitičara je 18%.',
        'Na dan objave akcija padne 4%, a tržište poraste 1%, pa je abnormalni prinos −5%.',
        'Narednih pet dana abnormalni prinosi su −0,5%, −0,3%, 0,1%, 0 i −0,2%, pa CAR za šest dana iznosi −5,9%.',
        'Većina reakcije desila se prvog dana, što ukazuje da je tržište brzo ugradilo informaciju.'
      ],
      zakljucak: 'Ton vesti bez poređenja sa očekivanjem može dati pogrešan zaključak o smeru reakcije.'
    }
  },
  '3-3/c1': {
    teorija: [
      'Strah od propuštanja prilike (FOMO) navodi investitora da kupi posle naglog rasta, jer ga gubitak potencijalne zarade boli više nego što racionalna procena opravdava. Problem nije sam rast cene, već to što viša ulazna cena pri istom cilju i istom zaštitnom nivou menja odnos nagrade i rizika, često do tačke kada ulaganje više nema smisla.',
      'Najbolja zaštita je pravilo zapisano pre nego što se cena pokrene, odnosno najviša prihvatljiva ulazna cena za zadati cilj, stop i minimalni odnos nagrade i rizika. Ako je cena iznad te granice, odluka je unapred doneta, a nova kupovina zahteva novu analizu sa novim argumentima, a ne samo činjenicu da je cena porasla.'
    ],
    formule: [
      ['Odnos nagrade i rizika', 'R = (T − E) / (E − S)'],
      ['Najviša ulazna cena', 'E_max = (T + R_min · S) / (1 + R_min)']
    ],
    primer: {
      naslov: 'Granica ulaza',
      uvod: 'Cilj je 60, zaštitni nalog 46, a minimalni prihvatljivi odnos nagrade i rizika 2.',
      koraci: [
        'Najviša ulazna cena je (60 + 2 · 46)/3 ≈ 50,67.',
        'Pri ulazu po 50 odnos je (60 − 50)/(50 − 46) = 2,5, pa je ulaz prihvatljiv.',
        'Posle skoka na 56 odnos pada na (60 − 56)/(56 − 46) = 0,4, odnosno rizikujete 10 da biste zaradili 4.',
        'Da bi ulaz po 56 bio opravdan, cilj bi morao biti bar 56 + 2 · 10 = 76, a za to je potreban novi argument.'
      ],
      zakljucak: 'Rast cene sam po sebi pogoršava ulaz, pa unapred zapisana granica ulaza sprečava da emocija promeni plan.'
    },
    citanje: [
      'Stubovi pokazuju odnos nagrade i rizika za dve ulazne cene pri istom cilju i stopu.',
      'Pad sa 2,5 na 0,4 pokazuje da je kasniji ulaz, uz isti plan, više od šest puta lošiji.'
    ]
  },
  '3-3/c3': {
    teorija: [
      'Averzija prema gubitku znači da gubitak određenog iznosa doživljavamo snažnije nego dobitak istog iznosa. Istraživanja teorije izgleda procenjuju da je gubitak psihološki približno dva puta teži od jednakog dobitka. U investiranju se to ogleda u sklonosti da se dobitne pozicije prerano zatvaraju, a gubitne predugo drže, što se naziva efekat dispozicije.',
      'Dnevnik odluka je praktičan alat protiv ove pristrasnosti. Pre ulaza zapisujete razlog, cilj, nivo na kome je ideja pogrešna i očekivanu verovatnoću, a pri izlazu beležite da li je odluka bila u skladu sa planom. Tako odvajate kvalitet odluke od ishoda, jer dobra odluka može imati loš ishod i obrnuto.'
    ],
    formule: [
      ['Funkcija vrednosti', 'v(x) = x za x ≥ 0, v(x) = λ · x za x < 0', 'λ ≈ 2'],
      ['Udeo ostvarenih dobitaka', 'PGR = ostvareni dobici / (ostvareni + neostvareni dobici)'],
      ['Udeo ostvarenih gubitaka', 'PLR = ostvareni gubici / (ostvareni + neostvareni gubici)'],
      ['Efekat dispozicije', 'PGR − PLR > 0']
    ],
    primer: {
      naslov: 'Analiza dnevnika',
      koraci: [
        'U dnevniku je 40 pozicija, od kojih je 22 imalo dobitak, a 18 gubitak u nekom trenutku.',
        'Od 22 dobitne zatvoreno je 16 ranije od plana, a od 18 gubitnih samo 5 je zatvoreno na planiranom stopu, dok je 13 držano duže.',
        'PGR je oko 0,73, a PLR oko 0,28, pa je razlika 0,45 jasan znak efekta dispozicije.',
        'Prosečan dobitak je zbog toga manji od planiranog, a prosečan gubitak veći, pa je očekivanje strategije lošije nego u testu.'
      ],
      zakljucak: 'Dnevnik pretvara osećaj u merljive podatke i pokazuje gde se izvršenje razlikuje od plana.'
    }
  }
});
Object.assign(praksaSlucaj, {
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
  }
});
Object.assign(praksaSlucaj2, {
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
  }
});
Object.assign(praksaTok, {
  'p10-sentiment': [
    {i: 5, naslov: 'Euforija', tekst: 'Složeni indeks raspoloženja dostiže 1,9 i prelazi prag od 1,5, pa kupovina u ovom trenutku znači kupovinu kada je većina učesnika već kupila.'},
    {i: 8, naslov: 'Preokret raspoloženja', tekst: 'Indeks pada ispod nule, a zajedno sa njim padaju i cene.'},
    {i: 10, naslov: 'Strah', tekst: 'Indeks je na −1,7, pa je ovo trenutak da kupovinu ozbiljno razmotrite, uz potvrdu u kretanju cene.'}
  ],
  'sentiment': [
    {i: 1, naslov: 'Objava', tekst: 'Kompanija objavljuje rast dobiti od 12%, što zvuči kao dobra vest.'},
    {i: 2, naslov: 'Očekivanje', tekst: 'Tržište je očekivalo rast od 18%, pa objava predstavlja razočaranje od šest procentnih poena.'},
    {i: 3, naslov: 'Reakcija', tekst: 'Abnormalni prinos akcije iznosi −5%, pa pre reakcije na vest uvek proverite konsenzus analitičara.'}
  ],
  '3-3/c1': [
    {i: 1, naslov: 'Plan', tekst: 'Pri ulazu na 50, cilju na 60 i stopu na 46 planirani rizik iznosi 4 za potencijalni dobitak od 10.'},
    {i: 2, naslov: 'Granica', tekst: 'Da bi odnos dobitka i rizika ostao najmanje 2, ulazna cena ne sme biti viša od 50,67.'},
    {i: 3, naslov: 'FOMO ulaz', tekst: 'Pri ulazu na 56 rizik iznosi 10, a mogući dobitak samo 4, pa ulaz treba propustiti ako nemate novi argument za viši cilj.'}
  ],
  '3-3/c3': [
    {i: 2, naslov: 'Dobici', tekst: 'Planirani prosečni dobitak je 75, a ostvaren je samo 40, jer se dobitne pozicije zatvaraju prerano.'},
    {i: 4, naslov: 'Gubici', tekst: 'Planirani prosečni gubitak je 30, a ostvaren je 55, jer se gubitne pozicije drže predugo. Cilj i stop zato postavite kao naloge odmah pri ulazu.'}
  ]
});
Object.assign(praksaPrimeri, {
  'sentiment': [
    'Analitičke kuće danas automatski obrađuju hiljade vesti dnevno i svakoj dodeljuju ocenu tona, a zatim prate kako se ocena odnosi prema očekivanjima i reakciji cene. Ključna praktična lekcija je da tržište reaguje na iznenađenje, a ne na samu vest, pa se dobra vest koja je bila očekivana često završava padom cene.',
    'U studijama događaja koje se koriste u istraživanjima i u sudskim veštačenjima o šteti za investitore, upravo tržišno prilagođeni prinos služi za procenu koliko je neka objava zaista uticala na cenu.'
  ],
  '3-3/c1': [
    'FOMO je posebno izražen u periodima naglog rasta pojedinačnih akcija ili kriptovaluta, kada društvene mreže i mediji pojačavaju utisak da svi drugi zarađuju. Profesionalni trgovci se od toga štite pisanim planom trgovine, u kome je unapred određena najviša prihvatljiva ulazna cena.',
    'Ako cena pobegne iznad tog nivoa, disciplinovan trgovac propušta priliku i čeka novu postavku, svestan da je propuštena prilika jeftinija od ulaza sa lošim odnosom nagrade i rizika.'
  ],
  '3-3/c3': [
    'Dnevnik odluka standardna je praksa u profesionalnim fondovima, gde se pre svake odluke beleže teza, očekivani raspon ishoda i uslov invalidacije, a periodični pregled dnevnika pokazuje da li su procene bile dobro kalibrisane. Na taj način se ishod jedne trgovine odvaja od kvaliteta procesa.',
    'Pitanje „da li bih ovu akciju danas kupio po trenutnoj ceni?“ koriste mnogi upravljači portfolija upravo da bi neutralisali uticaj ulazne cene i averzije prema gubitku na odluku o prodaji.'
  ]
});
Object.assign(appliedNotes, {
 'sentiment':[
  ['Od naslova do vremenski poravnate mase podataka',[
   'Neslaganje između kretanja cene i tona vesti često se razjasni kada se pogleda šta je tržište već očekivalo. Koristan atribut je iznenađenje, na primer (objavljeni EPS − konsenzus) / |konsenzus|, pod uslovom da konsenzus ima smislen imenilac različit od nule, dok smer naslova, izvor i vreme prijema ostaju zasebne kolone. Pri obuci klasifikatora zadržite hronološku podelu podataka i pratite kako se rečnik vesti menja kroz vreme.',
   'Ako akcija poraste 0,5%, tržište 2%, a ranije procenjena beta iznosi 1,2, jednostavan model bez slobodnog člana očekuje rast akcije od 2,4%, pa je odstupanje −1,9 procentnih poena. Tržišno prilagođena razlika iz ranijeg primera iznosi −1,5, a razlika između ova dva rezultata potiče od toga što drugi račun uključuje istorijsku osetljivost akcije na indeks. Model očekivanog prinosa zato izaberite pre nego što pogledate ishod.'
  ]]
 ]
});
spojiTok();
