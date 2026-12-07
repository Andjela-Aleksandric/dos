/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
  '1-1/c2': {
    teorija: [
      'Neto dobit se računa po načelu nastanka poslovnog događaja, pa prihod ulazi u bilans uspeha kada je roba isporučena, bez obzira na to da li je kupac platio. Operativni novčani tok (CFO) pokazuje koliko je gotovine zaista ušlo iz poslovanja, pa se do njega dolazi tako što se neto dobit koriguje za nenovčane stavke, kao što je amortizacija, i za promene radnog kapitala.',
      'Rast potraživanja i zaliha vezuje gotovinu, pa smanjuje CFO, dok rast obaveza prema dobavljačima privremeno oslobađa gotovinu. Kada kompanija dugo prijavljuje rastuću dobit, a CFO zaostaje, to je znak da se dobit ne pretvara u novac, što je jedno od najvažnijih upozorenja u analizi finansijskih izveštaja.'
    ],
    formule: [
      ['Operativni novčani tok', 'CFO = neto dobit + amortizacija − Δ potraživanja − Δ zalihe + Δ obaveze'],
      ['Slobodni novčani tok', 'FCF = CFO − gotovinski CapEx'],
      ['Promena gotovine', 'Δ gotovina = CFO + CFI + CFF'],
      ['Odnos konverzije', 'CFO / neto dobit', 'dugoročno bi trebalo da bude blizu ili iznad 1']
    ],
    primer: {
      naslov: 'Dobit bez novca',
      uvod: 'Kompanija prijavljuje neto dobit od 50 miliona, amortizaciju od 10 miliona, rast potraživanja od 45 miliona i rast zaliha od 15 miliona.',
      koraci: [
        'CFO iznosi 50 + 10 − 45 − 15 = 0 miliona.',
        'Ako je gotovinski CapEx 20 miliona, FCF iznosi −20 miliona.',
        'Kompanija je, dakle, prijavila dobit, ali je morala da potroši 20 miliona gotovine koju mora da nadoknadi kreditom ili emisijom akcija.',
        'Odnos konverzije CFO / neto dobit iznosi 0, što je ozbiljno upozorenje ako se ponavlja više godina.'
      ],
      zakljucak: 'Uporedite neto dobit sa operativnim novčanim tokom i pratite naplatu, zalihe i plaćanje obaveza. Jedno tromesečje može odstupati zbog sezonskih pomeranja ili jednokratnih stavki.'
    },
    citanje: [
      'Neto dobit ostaje ista bez obzira na naplatu, a CFO raste sa svakim milionom koji kupci plate, pa razlika između njih pokazuje koliko dobiti je ostalo u potraživanjima.',
      'Povećajte naplatu i pratite kako potraživanja opadaju, a CFO i završna gotovina rastu.',
      'Povećajte CapEx i uočite da se menjaju samo FCF i završna gotovina, dok CFO ostaje isti, jer CapEx pripada investicionim aktivnostima.',
      'Kada je FCF negativan, kompanija mora da se finansira spolja, pa uz to proverite i kretanje duga.'
    ]
  },
  '1-1/c3': {
    teorija: [
      'Slobodni novčani tok pokazuje koliko gotovine kompanija stvara posle ulaganja potrebnih za održavanje i rast poslovanja. Upravo iz FCF-a se isplaćuju dividende, otkupljuju akcije i vraćaju dugovi, pa se on smatra najboljom merom stvarne sposobnosti kompanije da stvara vrednost za vlasnike.',
      'Pri tumačenju FCF-a važno je razlikovati CapEx za održavanje od CapEx-a za rast. Kompanija koja privremeno ima nizak FCF zbog velikih ulaganja u nove kapacitete može biti u boljoj poziciji od kompanije sa visokim FCF-om koja ne ulaže dovoljno da bi sačuvala postojeću imovinu. Zato se FCF prati kroz više godina i poredi sa amortizacijom, koja je gruba procena troška održavanja.'
    ],
    formule: [
      ['FCF', 'FCF = CFO − gotovinski CapEx'],
      ['FCF marža', 'FCF / prihodi'],
      ['FCF prinos', 'FCF / tržišna kapitalizacija'],
      ['Odnos ulaganja i amortizacije', 'CapEx / amortizacija', 'vrednost ispod 1 duže vreme znači podinvestiranje']
    ],
    primer: {
      naslov: 'FCF prinos',
      uvod: 'Kompanija ima tržišnu kapitalizaciju od 2 milijarde evra, CFO od 180 miliona i CapEx od 60 miliona.',
      koraci: [
        'FCF iznosi 180 − 60 = 120 miliona evra.',
        'FCF prinos je 120 / 2.000 = 6%.',
        'Ako je amortizacija 90 miliona, odnos CapEx / amortizacija iznosi 0,67, pa kompanija ulaže manje nego što se imovina troši.',
        'Održivi FCF, sa CapEx-om jednakim amortizaciji, iznosio bi 180 − 90 = 90 miliona, pa održivi FCF prinos iznosi 4,5%.'
      ],
      zakljucak: 'Visok FCF koji se postiže smanjivanjem ulaganja nije održiv, pa ga pre vrednovanja korigujte za realan trošak održavanja.'
    },
    citanje: [
      'Stubovi upoređuju neto dobit i FCF u dve godine, a tačne iznose očitavate kada pređete mišem preko njih.',
      'Kada je FCF veći od neto dobiti, kompanija pretvara dobit u gotovinu bolje nego što računovodstveni rezultat sugeriše.',
      'Pratite i smer promene. Neto dobit u primeru blago pada, dok FCF raste, pa dve mere mogu dati suprotne poruke o istoj godini.'
    ]
  },
  '1-1/c4': {
    teorija: [
      'Rast gotovine u bilansu stanja ne znači sam po sebi da je poslovanje uspešno, jer gotovina može da raste i zbog novog kredita ili emisije akcija. Zato se izveštaj o novčanim tokovima čita po delovima, a pitanje „ko je finansirao rast“ svodi se na poređenje operativnog i slobodnog novčanog toka sa finansijskim tokovima.',
      'Kada kompanija ima negativan FCF, a gotovina ipak raste, razliku je morao da pokrije neko spolja, banka ili akcionari. Takav model je održiv samo dok su ulaganja isplativa i dok je finansiranje dostupno, pa analitičar proverava da li rast prihoda prati rast CFO-a i kako se kreće neto dug.'
    ],
    formule: [
      ['Promena gotovine', 'Δ gotovina = FCF + neto zaduživanje + emisija − dividende'],
      ['Neto dug', 'neto dug = finansijske obaveze − gotovina'],
      ['Pokriće duga', 'neto dug / EBITDA']
    ],
    primer: {
      naslov: 'Gotovina bez kredita',
      koraci: [
        'Gotovina na početku godine iznosi 40 miliona, a na kraju 55 miliona, što izgleda kao uspešna godina.',
        'FCF iznosi −25 miliona, a kompanija je uzela novi kredit od 50 miliona i isplatila dividendu od 10 miliona.',
        'Provera daje 40 − 25 + 50 − 10 = 55 miliona, pa je stanje usaglašeno.',
        'Bez kredita završna gotovina bila bi 5 miliona, pa je ceo rast gotovine i deo dividende finansiran zaduživanjem.'
      ],
      zakljucak: 'Pre nego što prihvatite tvrdnju o snažnijem poslovanju, uradite obračun gotovine bez finansijskih tokova.'
    }
  },
  '1-2/c1': {
    teorija: [
      'Racio P/E pokazuje koliko investitori plaćaju za jedan dinar zarade i najčešće se tumači kao broj godina za koje bi se, pri nepromenjenoj zaradi, vratila cena akcije. Visok P/E ne znači automatski da je akcija skupa, jer tržište može očekivati brz rast zarade, a nizak P/E može odražavati očekivanje pada.',
      'Forward P/E koristi prognoziranu zaradu za narednu godinu, pa bolje odražava očekivanja, ali zavisi od tačnosti prognoze. PEG racio deli P/E stopom rasta zarade i pokušava da uporedi kompanije različitog rasta. Vrednost PEG oko 1 se tradicionalno smatra fer, ali taj prag je samo okvirni orijentir i ne uzima u obzir rizik, kvalitet zarade ni trajanje rasta.'
    ],
    formule: [
      ['P/E', 'P/E = cena akcije / EPS'],
      ['Forward P/E', 'cena / prognozirani EPS'],
      ['PEG', 'PEG = (P/E) / (rast EPS-a u %)'],
      ['Prinos zarade', 'E/P = EPS / cena', 'recipročna vrednost P/E']
    ],
    primer: {
      naslov: 'Dve kompanije u istoj grani',
      koraci: [
        'Kompanija A ima cenu 80 i prognozirani EPS 4, pa je Forward P/E 20, a rast zarade iznosi 20%, pa je PEG 1.',
        'Kompanija B ima cenu 45 i EPS 3, pa je Forward P/E 15, a rast iznosi 5%, pa je PEG 3.',
        'Po P/E kompanija B izgleda jeftinije, a po PEG-u skuplja.',
        'Ako se rast kompanije A uspori na 10%, njen PEG raste na 2, pa je procena vrednosti vrlo osetljiva na pretpostavku o rastu.'
      ],
      zakljucak: 'Racije vrednovanja su polazna tačka za pitanja, a ne konačan odgovor, jer kriju pretpostavke o rastu i riziku.'
    },
    citanje: [
      'Forward P/E pokazuje koliko godina prognozirane zarade plaćate kroz cenu akcije.',
      'Povećajte cenu i uočite da oba pokazatelja rastu linearno, a povećajte prognozirani EPS i uočite da oba opadaju.',
      'Promenite samo stopu rasta i pratite PEG. Isti Forward P/E može biti „jeftin“ ili „skup“ u zavisnosti od pretpostavljenog rasta.'
    ]
  },
  '1-2/c3': {
    teorija: [
      'ROE meri koliko neto dobiti kompanija ostvaruje na kapital akcionara, ali se može veštački povećati zaduživanjem, jer manji kapital uz istu dobit daje viši ROE. Zato se uz ROE prati i ROIC, koji meri prinos na ukupan uloženi kapital, sopstveni i pozajmljeni, nezavisno od načina finansiranja.',
      'Kompanija stvara vrednost samo kada je ROIC veći od prosečne cene kapitala (WACC), odnosno kada zarađuje više nego što koštaju izvori finansiranja. Rast kompanije sa ROIC-om ispod WACC-a uništava vrednost, jer svaki novi uloženi dinar donosi manje nego što košta.'
    ],
    formule: [
      ['ROE', 'ROE = neto dobit / prosečan kapital'],
      ['DuPont', 'ROE = (dobit / prihodi) · (prihodi / imovina) · (imovina / kapital)'],
      ['ROIC', 'ROIC = NOPAT / uloženi kapital', 'NOPAT = EBIT · (1 − t)'],
      ['WACC', 'WACC = E/V · rₑ + D/V · r_d · (1 − t)'],
      ['Ekonomska dodata vrednost', 'EVA = (ROIC − WACC) · uloženi kapital']
    ],
    primer: {
      naslov: 'Rast koji uništava vrednost',
      koraci: [
        'Kompanija ima uloženi kapital od 500 miliona, ROIC od 7% i WACC od 9%.',
        'EVA iznosi (7% − 9%) · 500 = −10 miliona godišnje.',
        'Ako kompanija udvostruči uloženi kapital uz isti ROIC, EVA pada na −20 miliona.',
        'Prihodi i dobit rastu, ali vrednost za akcionare opada, jer svaki novi projekat zarađuje manje od cene kapitala.'
      ],
      zakljucak: 'Rast ima vrednost samo uz povrat iznad cene kapitala, pa kod kompanija koje brzo rastu uvek proverite odnos ROIC i WACC.'
    },
    citanje: [
      'Prva dva stuba pokazuju da ista dobit od 18 daje ROE od 20% ili 30%, u zavisnosti od veličine kapitala, pa viši ROE može biti posledica zaduživanja.',
      'Druga dva stuba upoređuju ROIC i WACC. Razlika između njih je marža stvaranja vrednosti na svaki uloženi dinar.'
    ]
  },
  '1-4/c1': {
    teorija: [
      'Kvalitet prihoda se procenjuje kroz pitanje da li se prijavljeni prihodi pretvaraju u naplatu. Kada potraživanja rastu znatno brže od prihoda, moguće je da kompanija prodaje uz duže rokove plaćanja, prodaje kupcima slabijeg boniteta ili prihod priznaje prerano.',
      'Slično važi i za zalihe, jer rast zaliha brži od rasta prodaje može značiti zastarelost robe ili precenjenu potražnju, a kapitalizacija rashoda, odnosno njihovo knjiženje kao imovine umesto kao troška, privremeno povećava dobit. Ovakve signale treba pratiti kroz više perioda i porediti sa konkurentima, jer pojedinačna promena može imati opravdano objašnjenje.'
    ],
    formule: [
      ['Prosečno vreme naplate', 'DSO = prosečna potraživanja / prihodi · 365'],
      ['Dani vezivanja zaliha', 'DIO = prosečne zalihe / trošak prodate robe · 365'],
      ['Indeks potraživanja', 'DSRI = (Pot₁ / Prih₁) / (Pot₀ / Prih₀)', 'vrednost znatno iznad 1 je upozorenje']
    ],
    primer: {
      naslov: 'DSO kroz dve godine',
      koraci: [
        'Prethodne godine prihodi su 300, a završna potraživanja 45. Pošto nemamo kreditnu prodaju ni prosečna potraživanja, koristimo približnu meru naplate 45/300 · 365 ≈ 55 dana.',
        'Ove godine prihodi su 330 (rast 10%), a potraživanja 75 (rast 67%), pa ista približna mera iznosi 75/330 · 365 ≈ 83 dana.',
        'Indeks potraživanja iznosi (75/330)/(45/300) ≈ 1,52.',
        'Kupci u proseku plaćaju četiri nedelje kasnije, pa je potrebno proveriti promene ugovornih rokova i strukturu kupaca.'
      ],
      zakljucak: 'Rast prihoda koji ne prati naplata treba tumačiti oprezno, čak i kada je neto dobit rekordna.'
    },
    citanje: [
      'Stubovi upoređuju rast prihoda i rast potraživanja u istoj godini.',
      'Kada je stub potraživanja višestruko viši od stuba prihoda, kompanija naplaćuje sporije nego ranije, što je razlog da se detaljnije ispita kvalitet prihoda.'
    ]
  },
  '3-1/c2': {
    teorija: [
      'Zamka vrednosti nastaje kada akcija izgleda jeftino po pokazateljima kao što su P/E ili P/B, ali je niska cena opravdana, jer se sposobnost kompanije da zarađuje trajno pogoršava. Niski racio tada ne meri potcenjenost, već tržišno očekivanje da će buduća zarada biti niža od sadašnje.',
      'Da biste razlikovali stvarnu priliku od zamke, potrebno je proceniti održivost zarade. Proverava se trend marži, kvalitet prihoda, potreban nivo ulaganja, zaduženost i konkurentska pozicija. Korisno je izračunati koju stopu rasta implicira trenutna cena i zatim proceniti da li je ta stopa realna.'
    ],
    formule: [
      ['Implicirani rast (Gordon)', 'g = r − FCFE₁ / P'],
      ['Vrednost uz pad zarade', 'P = FCFE₁ / (r − g), g < r'],
      ['Normalizovani P/E', 'P / prosečna EPS kroz ciklus']
    ],
    primer: {
      naslov: 'Koliki pad je već u ceni',
      uvod: 'Akcija vredi 50, očekivani slobodni novčani tok vlasnicima kapitala (FCFE) po akciji naredne godine iznosi 6, a zahtevani prinos na akciju 10%.',
      koraci: [
        'P/FCF iznosi oko 8,3, što izgleda vrlo jeftino.',
        'Implicirani rast je g = 10% − 6/50 = −2%, što je trajni pad FCFE-a od 2% godišnje koji opravdava cenu od 50 uz pretpostavke modela.',
        'Ako je kompanija u grani koja nestaje, pa FCFE po pretpostavci opada 8% godišnje, vrednost je 6/(0,10 + 0,08) ≈ 33.',
        'Akcija koja izgleda jeftino po ceni od 50 je u tom scenariju precenjena za oko 50%.'
      ],
      zakljucak: 'Pitanje nije da li je racio nizak, već da li tržište potcenjuje ili ispravno procenjuje budući pad.'
    }
  }
});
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
  }
});
Object.assign(praksaSlucaj2, {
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
  }
});
Object.assign(praksaTok, {
  '1-1/c2': [
    {i: 2, naslov: 'Prva razlika', tekst: 'Neto dobit raste na 46, dok novčani tok iz poslovanja pada na 38.'},
    {i: 3, naslov: 'Razlika raste', tekst: 'Dobit dostiže 53, a novčani tok pada na 30, jer potraživanja i zalihe rastu brže od prodaje.'},
    {i: 4, naslov: 'Upozorenje', tekst: 'Odnos novčanog toka i dobiti pada na 0,3, pa pre bilo kakve kupovine proverite DSO, zalihe i eventualne promene u priznavanju prihoda.'}
  ],
  '1-1/c3': [
    {i: 1, naslov: 'Prijavljeni FCF', tekst: 'Novčani tok iz poslovanja od 180 miliona umanjen za kapitalne izdatke od 60 miliona daje slobodni novčani tok od 120 miliona.'},
    {i: 2, naslov: 'Održivi FCF', tekst: 'Ako se kapitalni izdaci izjednače sa amortizacijom od 90 miliona, koliko je potrebno za održavanje imovine, FCF iznosi 90 miliona, a FCF prinos 4,5% umesto 6%.'}
  ],
  '1-1/c4': [
    {i: 1, naslov: 'Početak godine', tekst: 'Kompanija ima 40 miliona gotovine.'},
    {i: 2, naslov: 'Kraj godine', tekst: 'Gotovina je porasla na 55 miliona, što menadžment predstavlja kao uspeh.'},
    {i: 3, naslov: 'Bez kredita', tekst: 'Slobodni novčani tok je bio negativan i iznosio −25 miliona, a dividenda 10 miliona, pa bi bez kredita gotovina pala na 5 miliona. Rast gotovine je zapravo finansiran kreditom od 50 miliona.'}
  ],
  '1-2/c1': [
    {i: 1, naslov: 'Akcija B', tekst: 'P/E od 15 uz očekivani rast dobiti od 5% daje PEG od 3.'},
    {i: 2, naslov: 'Akcija A', tekst: 'P/E od 20 uz rast od 20% daje PEG od 1, pa je akcija A povoljnija ako verujete u prognozu rasta. Pre odluke ipak proverite koliko je taj rast održiv.'}
  ],
  '1-2/c3': [
    {i: 1, naslov: 'ROE', tekst: 'Prinos na kapital od 30% izgleda odlično, ali je posledica male osnovice sopstvenog kapitala i velikog zaduženja.'},
    {i: 2, naslov: 'ROIC', tekst: 'Prinos na ukupan uloženi kapital iznosi samo 7%.'},
    {i: 3, naslov: 'WACC', tekst: 'Prosečna cena kapitala iznosi 9%, pa svaki uloženi dinar donosi dva procentna poena manje nego što košta i kompanija uništava vrednost.'}
  ],
  '1-4/c1': [
    {i: 2, naslov: 'Prva godina', tekst: 'Prihodi rastu 8%, a naplata samo 4%.'},
    {i: 3, naslov: 'Razilaženje', tekst: 'U odnosu na početni period prihodi su veći za 18%, a naplata za samo 3%.'},
    {i: 4, naslov: 'Upozorenje', tekst: 'Prihodi su veći za 30%, a naplata je manja za 1%, dok je DSO porastao sa 55 na 83 dana. Proverite ko su novi kupci i pod kojim rokovima plaćanja posluju.'}
  ],
  '3-1/c2': [
    {i: 2, naslov: 'Prvi pad', tekst: 'Cena pada 8%, a slobodni novčani tok 12%, pa je akcija u odnosu na FCF zapravo poskupela.'},
    {i: 4, naslov: 'Dokupljivanje', tekst: 'Investitor dokupljuje na 74, iako je FCF već pao na 67.'},
    {i: 6, naslov: 'Kraj', tekst: 'Cena je na 60, a FCF na 52. Pre dokupljivanja zato proverite da li se pogoršava sama zarada kompanije, a ne samo cena akcije.'}
  ]
});
Object.assign(praksaPrimeri, {
  '1-1/c2': [
    'Kreditni analitičari u bankama gotovo uvek počinju od izveštaja o novčanim tokovima, a ne od bilansa uspeha, jer se kredit otplaćuje iz gotovine, a ne iz dobiti. Firma koja godinama prikazuje dobit, a ima negativan operativni novčani tok, ulazi u posebnu kategoriju rizika.',
    'Investitori na isti način proveravaju kvalitet zarade, pa ako je odnos operativnog novčanog toka i neto dobiti dugoročno blizu 1 ili veći, dobit se smatra kvalitetnom, a ako je stalno znatno manji, potrebno je ispitati potraživanja i zalihe.'
  ],
  '1-1/c3': [
    'Slobodni novčani tok je osnova za isplatu dividendi i otkup akcija, pa analitičari prate odnos isplaćenih dividendi i FCF-a, jer kompanija koja isplaćuje više od slobodnog novčanog toka finansira dividende zaduživanjem ili smanjenjem gotovine, što dugoročno nije održivo.',
    'U vrednovanju putem diskontovanih novčanih tokova (DCF) upravo se projektovani FCF diskontuje na sadašnju vrednost, pa svaka greška u proceni održivog FCF-a direktno utiče na procenu vrednosti kompanije.'
  ],
  '1-1/c4': [
    'Studije slučaja poput ove deo su svakodnevnog rada analitičara pri proceni kompanija pre izdavanja obveznica ili odobravanja kredita. Posebna pažnja posvećuje se situacijama u kojima rast gotovine potiče od novog duga, jer menadžment u saopštenjima često ističe rast gotovine bez objašnjenja njenog izvora.',
    'Revizori i regulatori rast potraživanja brži od rasta prihoda tretiraju kao jedan od standardnih signala za dodatnu proveru priznavanja prihoda.'
  ],
  '1-2/c1': [
    'P/E je najčešće citiran pokazatelj vrednovanja u finansijskoj štampi i izveštajima brokera, pa se indeksi i sektori redovno porede po prosečnom P/E. Iskusni analitičari, međutim, uvek proveravaju da li je P/E izračunat na prošloj ili očekivanoj zaradi, jer razlika u ciklusu može biti velika.',
    'PEG je postao popularan kao alat za izbor akcija rasta, pri čemu investitori traže kompanije sa PEG ispod 1, smatrajući da tržište tada nedovoljno ceni rast, ali uz obaveznu proveru kvaliteta i održivosti tog rasta.'
  ],
  '1-2/c3': [
    'Investitori poput Vorena Bafeta ističu da je dugoročno visok povrat na kapital uz nisku zaduženost jedan od najpouzdanijih znakova kvalitetne kompanije, a DuPont analiza u praksi služi upravo tome da se proveri da li visok ROE potiče iz marže i obrta ili iz poluge.',
    'Konsultantske kuće i korporativni finansijski timovi koriste razliku između ROIC i WACC kao meru stvaranja vrednosti pri odlučivanju o novim investicijama i akvizicijama.'
  ],
  '1-4/c1': [
    'Mnogi poznati računovodstveni skandali otkriveni su upravo analizom radnog kapitala, kada su potraživanja i zalihe rasli mnogo brže od prihoda, dok je operativni novčani tok zaostajao za dobiti. Analitičari koji su pratili DSO i obrt zaliha uočili su probleme pre zvaničnih objava.',
    'U svakodnevnoj praksi kratkoročni investitori prate i promenu DSO iz kvartala u kvartal, jer nagli rast može najaviti slabiju naplatu ili agresivnije uslove prodaje.'
  ],
  '3-1/c2': [
    'Zamke vrednosti česte su u industrijama koje prolaze kroz strukturne promene, kao što su tradicionalni mediji, maloprodaja koju potiskuje internet trgovina ili proizvođači tehnologije koja zastareva. Akcije takvih kompanija godinama mogu izgledati jeftino po P/E, dok zarada i dalje opada.',
    'Investitori koji traže potcenjene kompanije zato uz nizak multiplikator uvek traže i katalizator, odnosno konkretan događaj ili promenu koja bi mogla da zatvori razliku između cene i vrednosti.'
  ]
});
Object.assign(academicNotes, {
 '1-1/c2':[
  ['Ista prodaja kroz tri izveštaja','Prodaja na odloženo plaćanje istovremeno povećava prihod i potraživanja, dok kasnija naplata menja samo strukturu aktive i operativni novčani tok. U indirektnoj metodi rast potraživanja od 35 smanjuje CFO za 35 kada su ostale stavke nepromenjene. Pri poređenju različitih kompanija proverite i kako su klasifikovane kamate, zakupi i ostali novčani tokovi.'],
  ['Od slobodnog toka do vrednosti','Razlika CFO − gotovinski CapEx koristan je prvi korak u proceni slobodnog novčanog toka. Pri vrednovanju se slobodni novčani tok firme (FCFF) diskontuje ponderisanim troškom kapitala (WACC), a slobodni novčani tok vlasnika (FCFE) troškom sopstvenog kapitala. Ključno je proveriti da trošak finansiranja nije obuhvaćen dva puta, jednom u novčanom toku, a drugi put u diskontnoj stopi.']
 ],
 '1-2/c1':[
  ['Analiza osetljivosti umesto jedne cene','Umesto jedne procene vrednosti napravite matricu za EPS od 3, 4 i 5 i P/E od 12, 15 i 18, pa ćete dobiti raspon od 36 do 90. Zatim navedite podatak koji najviše menja procenu zarade i podatak koji bi promenio opravdani multiplikator. Kada se kompanije razlikuju po zaduženosti i CapEx-u, uporedite i pokazatelj EV/EBITDA uz novčane tokove.']
 ],
 '1-1/c4':[
  ['Vremenska vrednost','Novčani tok od 110 koji stiže za godinu dana, uz diskontnu stopu od 10%, danas vredi 100. Isti princip objašnjava zašto kod obveznice sa fiksnim tokovima viša zahtevana stopa prinosa smanjuje zbir sadašnjih vrednosti, odnosno cenu obveznice.'],
  ['Radni kapital i kvalitet dobiti','Uporedite rast prihoda sa rastom potraživanja i zaliha, a zatim proverite dospelu naplatu i raspored dospeća duga. Kada je podatak dostupan, kreditna prodaja zajedno sa prosečnim potraživanjima omogućava približnu procenu trajanja naplate. Na kraju zabeležite da li rast gotovine objašnjava samo poslovanje ili i finansiranje.']
 ]
});
Object.assign(appliedNotes, {
 '1-1/c2':[
  ['Ispratite prodaju od fakture do gotovine',[
   'Firma fakturiše 100, plaća 60 troškova i knjiži amortizaciju od 10, pa njena dobit iznosi 30. Ako je naplatila samo 25, nenaplaćeno potraživanje iznosi 75, a CFO iznosi 30 + 10 − 75 = −35. Ukoliko je uz to platila još 40 za opremu, novčani tok posle ulaganja iznosi −75. Kredit može vratiti stanje na računu iznad nule, ali operativna i investiciona računica pri tome ostaju nepromenjene.'
  ]]
 ],
 '1-2/c1':[
  ['Uporedite tržišnu cenu, multiplikator i vrednost tokova',[
   'Ista akcija košta 60. Ako je EPS za poslednjih dvanaest meseci 3, trailing P/E iznosi 20, dok prognozirani EPS od 4 daje forward P/E od 15. Promenite najpre procenu EPS-a, a zatim multiplikator, i videćete koji deo promene procenjene vrednosti potiče od samog poslovanja, a koji od zahtevanog prinosa ili očekivanog rasta.',
   'Pokazatelj P/B povežite sa profitabilnošću kapitala i kvalitetom aktive, a EV/EBITDA proverite zajedno sa dugom, ulaganjima u održavanje opreme i radnim kapitalom. Kada rast ROE prati rast zaduženosti, pogledajte ROIC i trošak ukupnog kapitala. Izvori dobiti, način finansiranja i održivost ulaganja objašnjavaju mnogo više od poređenja dva izolovana multiplikatora.'
  ]]
 ],
 '1-1/c4':[
  ['Dva scenarija i dokaz koji ih razdvaja',[
   'Napravite dva scenarija, jedan sa urednom naplatom i jedan sa kašnjenjem. U oba pođite od iste prodaje i dobiti, a menjajte samo broj naplaćenih faktura. Prvo uporedite CFO i slobodni novčani tok, a zatim izračunajte koliko kredita je potrebno da se pokrije manjak. U završnoj belešci navedite šta biste proverili u starosnoj strukturi potraživanja i u napomenama o dospeću duga.'
  ]]
 ]
});
spojiTok();
