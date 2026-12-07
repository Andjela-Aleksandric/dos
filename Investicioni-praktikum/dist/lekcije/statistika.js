/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
  'p2-prinosi': {
    teorija: [
      'Cena je nivo, a prinos je promena nivoa izražena u odnosu na početnu vrednost. Statistička analiza se gotovo uvek sprovodi na prinosima, jer su cene nestacionarne, odnosno njihov prosek i varijansa se menjaju kroz vreme, dok su prinosi pogodniji za poređenje instrumenata različitih cena. I kod prinosa se proseci i volatilnost mogu menjati između režima, pa stacionarnost treba proveriti.',
      'Prost i logaritamski prinos za male promene daju gotovo iste vrednosti, ali se razlikuju kod velikih promena i pri sabiranju kroz vreme. Prost prinos je prirodan za portfolio, jer je prinos portfolija ponderisani zbir prostih prinosa pojedinačnih hartija, dok je logaritamski prirodan za vremensku agregaciju, jer se log-prinosi sabiraju.'
    ],
    formule: [
      ['Prinos portfolija', 'Rₚ = Σ wᵢ Rᵢ', 'važi za proste, ali ne i za log-prinose']
    ],
    primer: {
      naslov: 'Tri dana trgovanja',
      uvod: 'Cena akcije tokom tri dana raste sa 200 na 210, zatim pada na 189 i završava na 198.',
      koraci: [
        'Prosti prinosi iznose 210/200 − 1 = 5%, 189/210 − 1 = −10% i 198/189 − 1 ≈ 4,76%.',
        'Zbir prostih prinosa iznosi −0,24%, ali stvarni ukupni prinos iznosi 198/200 − 1 = −1%, jer se prinosi moraju množiti kao 1,05 · 0,90 · 1,0476 − 1 ≈ −1%.',
        'Log-prinosi iznose 0,0488, −0,1054 i 0,0465, a njihov zbir −0,0101 = ln(198/200), pa sabiranje ovde daje tačan rezultat.',
        'Aritmetički prosek prostih prinosa (−0,08%) precenjuje prosečan rast, dok geometrijski prosek (≈ −0,33% dnevno) daje isti konačni kapital kada se ponavlja tri puta.'
      ],
      zakljucak: 'Kada izveštavate o ukupnom rezultatu ulaganja, koristite složeni ili geometrijski prinos, a kada radite statistiku na dnevnim podacima, log-prinosi su praktičniji.'
    },
    citanje: [
      'Grafikon prikazuje putanju cene koja naizmenično raste i pada za zadati procenat, pa je putanja posle svakog ciklusa niža od početne.',
      'Uporedite aritmetički i geometrijski prosek u očitavanju. Aritmetički prosek je nula kada su rast i pad isti, ali geometrijski je negativan, i upravo ta razlika predstavlja gubitak zbog volatilnosti.',
      'Povećajte procenat rasta i pada i pratite kako razlika raste približno sa kvadratom promene, pa dvostruko veće oscilacije daju oko četiri puta veći gubitak.',
      'Povećajte broj ciklusa i uočite da se gubitak akumulira, pa je kod volatilnih instrumenata razlika između prosečnog i stvarnog prinosa velika.'
    ]
  },
  'p2-deskriptiva': {
    teorija: [
      'Deskriptivna statistika sažima seriju prinosa u nekoliko brojeva koji opisuju centar, rasipanje i oblik raspodele. Za finansijske prinose oblik je posebno važan, jer raspodele finansijskih prinosa često imaju pozitivan višak spljoštenosti i više velikih odstupanja nego normalna raspodela sa istom varijansom, pa se ekstremni dani dešavaju znatno češće nego što bi normalni model predvideo.',
      'Zbog toga se rizik ne opisuje samo standardnom devijacijom, već i kvantilima, odnosno vrednošću ispod koje se nalazi određeni procenat najgorih dana. Istorijski VaR na nivou 95% je upravo 5. percentil raspodele prinosa i odgovara na pitanje koliki gubitak nije premašen u 95% dana.'
    ],
    formule: [
      ['Asimetrija', 'g₁ = (1/n) Σ ((xᵢ − x̄)/s)³'],
      ['Višak spljoštenosti', 'g₂ = (1/n) Σ ((xᵢ − x̄)/s)⁴ − 3'],
      ['Istorijski VaR 95%', 'VaR = −P₅(prinosi)']
    ],
    primer: {
      naslov: 'Dve akcije sa istom volatilnošću',
      uvod: 'Akcije A i B imaju istu dnevnu standardnu devijaciju od 1,5%, ali akcija B ima višak spljoštenosti 6, a akcija A približno 0.',
      koraci: [
        'Po normalnom modelu dan sa padom većim od 4,5% (tri standardne devijacije) javlja se u oko 0,13% dana, odnosno otprilike jednom u tri godine.',
        'Za akciju A to je približno tačno, ali za akciju B takvi dani se u istoriji javljaju nekoliko puta godišnje.',
        'Istorijski VaR 99% za akciju B je zato veći nego za akciju A, iako je standardna devijacija ista.',
        'Jarque-Bera test za akciju B daje veliku vrednost i p-vrednost blizu nule, pa odbacujemo pretpostavku normalnosti.'
      ],
      zakljucak: 'Dve serije sa istom volatilnošću mogu imati vrlo različit rizik ekstremnih gubitaka, pa uz standardnu devijaciju uvek pogledajte repove raspodele.'
    },
    citanje: [
      'Histogram prikazuje koliko je dana palo u svaki interval prinosa, a kriva normalne gustine pokazuje kako bi histogram izgledao da je raspodela normalna sa istom sredinom i devijacijom. Box plot ispod prikazuje kvartile, medijanu i ograde za ekstremne vrednosti.',
      'Izaberite raspodelu sa debelim repovima i uočite da su stubovi u sredini viši, a na krajevima postoje dani daleko od centra koje normalna kriva gotovo ne predviđa.',
      'U očitavanju pratite višak spljoštenosti i broj IQR outliera. Kod normalne raspodele višak spljoštenosti je blizu nule, a izvan ograda 1,5·IQR nalazi se manje od 1% dana.',
      'P-vrednost Jarque-Bera testa ispod 0,05 znači da odbacujemo normalnost. Smanjite broj opažanja i uočite da test tada često ne uspeva da otkrije i očigledno odstupanje.',
      'Dodajte jedan ekstremni dan i uporedite promenu sredine i medijane. Sredina se pomera, a medijana gotovo ne, što pokazuje robusnost medijane.'
    ]
  },
  'p2-pokretni': {
    teorija: [
      'Pokretne statistike računaju se nad prozorom fiksne dužine koji klizi kroz seriju, pa u svakom trenutku opisuju lokalno ponašanje serije. Pokretni prosek je linearni filter niskih frekvencija, jer propušta spore promene (trend) i prigušuje brze (šum), dok je pokretna medijana nelinearni filter koji je otporan na pojedinačne skokove.',
      'Svaki filter koji koristi samo prošle podatke nužno kasni za serijom. Za pokretni prosek dužine k kašnjenje iznosi približno (k − 1)/2 perioda, što objašnjava zašto signali zasnovani na dugim prosecima dolaze kasno, ali su stabilniji.'
    ],
    formule: [
      ['Približno kašnjenje MA', 'kašnjenje ≈ (k − 1)/2']
    ],
    primer: {
      naslov: 'Pogrešna cena u podacima',
      uvod: 'Serija cena glasi 50, 51, 50, 52, 510, 53, 52, pri čemu je 510 greška u unosu (umesto 51).',
      koraci: [
        'Pokretni prosek dužine 3 na petoj tački iznosi (50 + 52 + 510)/3 ≈ 204, pa jedna greška pravi lažni „skok“ koji traje tri perioda.',
        'Pokretna medijana dužine 3 na istoj tački iznosi medijana(50, 52, 510) = 52, pa greška praktično nema uticaja.',
        'Na sledeće dve tačke prosek i dalje iznosi oko 205 i 205, dok medijana iznosi 53 i 53.',
        'Pravilo trgovanja zasnovano na preseku cene i proseka dalo bi lažne signale, dok bi pravilo zasnovano na medijani ostalo mirno.'
      ],
      zakljucak: 'Pokretna medijana je dobar izbor za čišćenje podataka i za detekciju grešaka, dok je pokretni prosek prirodniji za praćenje trenda na proverenim podacima.'
    },
    citanje: [
      'Na grafikonu su originalna serija sa šumom i jednim skokom, pokretni prosek MA(k) i pokretna medijana MM(k) iste dužine, a boje su objašnjene u legendi.',
      'Posmatrajte deo posle skoka. Prosek se podiže i ostaje povišen tačno k perioda, dok medijana skok gotovo ne beleži.',
      'U očitavanju „Najveći otklon MA posle skoka“ pokazuje koliko je prosek pomeren jednom tačkom. Uporedite ga sa otklonom medijane.',
      'Povećajte k i uočite da su obe krive glađe, ali da kasnije prate promenu nagiba i odsecaju vrhove talasa, što je cena izglađivanja.',
      'Uključite EMA i uočite da reaguje brže od običnog proseka iste dužine, jer novijim podacima daje veću težinu.'
    ]
  },
  'p2-korelacija': {
    teorija: [
      'Korelacija meri koliko se dve promenljive zajedno kreću i ključna je za diverzifikaciju, jer rizik portfolija zavisi ne samo od volatilnosti pojedinačnih hartija, već i od njihove međusobne korelacije. Dve hartije sa korelacijom blizu 1 ne smanjuju rizik kada se kombinuju, dok hartije sa niskom ili negativnom korelacijom značajno ga smanjuju.',
      'Autokorelacija primenjuje istu ideju na jednu seriju i njene prethodne vrednosti. Ako su prinosi autokorelisani, prošli prinosi nose informaciju o budućim, što bi bilo osnova za predviđanje. Kod likvidnih tržišta autokorelacija dnevnih prinosa obično je blizu nule, ali je autokorelacija apsolutnih prinosa pozitivna, što znači da se mirni i burni periodi grupišu.'
    ],
    formule: [
      ['Spirmanov koeficijent', 'ρ = 1 − 6 Σ dᵢ² / (n(n² − 1))', 'dᵢ je razlika rangova'],
      ['Varijansa dva sredstva', 'σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂']
    ],
    primer: {
      naslov: 'Diverzifikacija dve akcije',
      uvod: 'Dve akcije imaju godišnju volatilnost od 20%, a portfolio ih sadrži u jednakom odnosu.',
      koraci: [
        'Ako je korelacija 1, volatilnost portfolija iznosi √(0,25 · 0,04 + 0,25 · 0,04 + 2 · 0,25 · 1 · 0,04) = 20%, pa diverzifikacije nema.',
        'Ako je korelacija 0, volatilnost iznosi √(0,01 + 0,01) ≈ 14,1%.',
        'Ako je korelacija −0,5, volatilnost iznosi √(0,02 − 0,01) = 10%.',
        'Ista dva sredstva, sa istim pojedinačnim rizikom, daju portfolio čiji se rizik prepolovi samo zbog niže korelacije.'
      ],
      zakljucak: 'Zato je procena korelacije, i njene stabilnosti kroz vreme, jedan od najvažnijih zadataka u upravljanju portfolijom. U krizama korelacije rastu, pa diverzifikacija slabi upravo kada je najpotrebnija.'
    },
    citanje: [
      'Na dijagramu rasipanja svaka tačka je jedan par prinosa. Što je oblak uži i izduženiji, veza je jača, a r² pokazuje koliki udeo varijanse jedne promenljive objašnjava linearna veza sa drugom.',
      'Uporedite Pirsonov i Spirmanov koeficijent u očitavanju. Kada dodate ekstremni par, Pirsonov se naglo menja, a Spirmanov ostaje stabilan, jer rangovi ograničavaju uticaj ekstremne vrednosti.',
      'Kod nelinearne monotone veze Spirmanov koeficijent je blizu 1, a Pirsonov znatno niži, jer Pirson meri samo linearnu vezu.',
      'Na ACF grafikonu izlazak stuba iz isprekidanih granica privlači pažnju na pojedinačno kašnjenje. Granice su orijentir za beli šum i ne koriguju istovremeni pregled više kašnjenja. Za AR(1) proces stubovi opadaju geometrijski, a sezonski period daje vrhove na višekratnicima perioda.'
    ]
  },
  'termin-2': {
    teorija: [
      'Python vežba povezuje teoriju sa praksom tako što iste formule primenjuje na dve stvarne serije cena. Dnevni prinosi dobijaju se metodom pct_change, ukupni rast proizvodom faktora 1 + r, a pokretna volatilnost metodom rolling(k).std(). Ova tri koraka čine osnovu gotovo svake analize finansijskih serija.',
      'Pokretna volatilnost pokazuje da rizik nije konstantan, već se menja kroz vreme i grupiše u periode, što je pojava poznata kao grupisanje volatilnosti. Zbog toga procena rizika na osnovu cele istorije može biti potcenjena u burnim, a precenjena u mirnim periodima.'
    ],
    formule: [
      ['Pokretna volatilnost', 'σₜ(k) = √( Σⱼ₌₀ᵏ⁻¹ (rₜ₋ⱼ − r̄ₜ)² / (k − 1) )'],
      ['Anualizovana volatilnost', 'σ_god ≈ σ_dnevna · √252'],
      ['Ukupan rast', 'Vₙ = 100 · Π (1 + rₜ)']
    ],
    primer: {
      naslov: 'Anualizacija volatilnosti',
      koraci: [
        'Dnevna standardna devijacija prinosa iznosi 1,2%.',
        'Godišnja volatilnost je približno 1,2% · √252 ≈ 1,2% · 15,87 ≈ 19%.',
        'Ako pokretna volatilnost u poslednjih 20 dana iznosi 2,5% dnevno, to odgovara godišnjoj volatilnosti od oko 40%, pa je trenutni rizik dvostruko veći od istorijskog proseka.'
      ],
      zakljucak: 'Upravljači rizikom zato veličinu pozicije često prilagođavaju trenutnoj, a ne istorijskoj volatilnosti.'
    },
    citanje: [
      'Grafikon vrednosti pokazuje koliko je početnih 100 vredelo kroz vreme za svaku seriju, pa nagib krive odgovara ukupnom rastu.',
      'Grafikon pokretne volatilnosti pokazuje periode mira i nemira. Mesta sa najvećim razmakom između krivih su periodi u kojima se rizik dve serije najviše razlikuje.',
      'Kratak prozor brzo reaguje na veliki skok, ali jednako brzo zaboravlja, dok dugačak prozor daje stabilniju, ali sporiju procenu.',
      'Pokretna korelacija pokazuje da veza između dve serije nije stalna, što je važno za procenu diverzifikacije.'
    ]
  }
});
Object.assign(praksaSlucaj, {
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
  }
});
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
  }
});
Object.assign(praksaTok, {
  'p2-prinosi': [
    {i: 3, naslov: 'Posle dva meseca', tekst: 'Rast od 10% i pad od 10% daju aritmetički prosek prinosa jednak nuli, ali ulog od 100 vredi 99, jer je 1,1 · 0,9 = 0,99.'},
    {i: 5, naslov: 'Gubitak se ponavlja', tekst: 'Svaki naredni par takvih meseci umanjuje vrednost za još 1%, pa posle četiri meseca ulog vredi 98,01.'},
    {i: 9, naslov: 'Kraj perioda', tekst: 'Posle osam meseci ulog vredi 96,06, iako je prosečan mesečni prinos i dalje nula. Kada upoređujete fondove, zato tražite složeni godišnji prinos (CAGR), a ne prosečan mesečni prinos.'}
  ],
  'p2-deskriptiva': [
    {i: 1, naslov: 'Šta kaže normalni model', tekst: 'Prema normalnoj raspodeli, pad veći od tri standardne devijacije ima verovatnoću od oko 0,135%, pa se u 252 trgovačka dana očekuje približno 0,34 takvih dana godišnje.'},
    {i: 2, naslov: 'Šta kaže istorija', tekst: 'U stvarnim podacima takvih dana ima oko četiri godišnje, što je više od deset puta više od očekivanog. Za procenu gubitaka zato koristite istorijske kvantile i stres scenarije, a ne samo standardnu devijaciju.'}
  ],
  'p2-pokretni': [
    {i: 4, naslov: 'Mirna serija', tekst: 'Cena se kreće između 50 i 52, a pokretni prosek i pokretna medijana prate je gotovo identično.'},
    {i: 5, naslov: 'Pogrešan unos', tekst: 'U podacima se umesto 52 pojavljuje 80. Pokretni prosek zbog toga skače na 60,7 i šalje signal za kupovinu, dok medijana ostaje na 52.'},
    {i: 7, naslov: 'Greška još traje', tekst: 'Dva dana kasnije prosek je i dalje oko 61,7, jer pogrešna vrednost ostaje u prozoru, pa strategija koja kupuje na skoku proseka drži poziciju bez stvarnog razloga.'},
    {i: 9, naslov: 'Šta da radite u praksi', tekst: 'Pre računanja signala proverite sve dnevne promene veće od, na primer, 15% i uporedite ih sa drugim izvorom podataka. Pokretna medijana pritom može da posluži kao jednostavan automatski detektor ovakvih grešaka.'}
  ],
  'p2-korelacija': [
    {i: 5, naslov: 'Mirni meseci', tekst: 'Pokretna korelacija je oko 0,3, baš kao što je investitor pretpostavio, pa diverzifikacija smanjuje rizik portfolija.'},
    {i: 8, naslov: 'Kriza', tekst: 'Korelacija skače na 0,86, obe akcije padaju istovremeno i portfolio gubi gotovo kao da je ceo kapital uložen u jednu akciju.'},
    {i: 12, naslov: 'Kako da primenite', tekst: 'Rizik portfolija izračunajte dva puta, jednom sa uobičajenom korelacijom, a drugi put sa korelacijom bliskom jedinici. Ako je gubitak u drugom scenariju neprihvatljiv, izloženost smanjite unapred, a ne tek kada kriza počne.'}
  ],
  'termin-2': [
    {i: 1, naslov: 'Dnevna volatilnost', tekst: 'Standardna devijacija dnevnih prinosa akcije iznosi 1,2%.'},
    {i: 2, naslov: 'Pogrešno skaliranje', tekst: 'Ako se dnevna devijacija pomnoži sa 252, dobija se 302%, što bi značilo da se cena tipično menja nekoliko puta tokom godine, a to nema smisla za ovakvu akciju.'},
    {i: 3, naslov: 'Ispravno skaliranje', tekst: 'Pri nezavisnim prinosima sabiraju se varijanse, a ne standardne devijacije, pa godišnja volatilnost iznosi 1,2% · √252 ≈ 19%. Na isti način nedeljne podatke skalirate faktorom √52.'}
  ]
});
Object.assign(academicNotes, {
 'termin-2':[
  ['Od prostog do logaritamskog prinosa','Kada cena poraste sa 100 na 110, a zatim se vrati na 100, dnevni prosti prinosi iznose +10% i približno −9,09%, iako se cena vratila na početnu vrednost. Ukupan prost prinos zato se ne dobija sabiranjem, već množenjem faktora 1 + r, dok se logaritamski prinosi mogu sabirati, a prost prinos iz njihovog zbira dobijamo kao exp(zbir) − 1.'],
  ['Rasipanje, repovi i zavisnost','Pored standardne devijacije pogledajte i kvantile i najgore dane, jer upravo oni opisuju rizik repova raspodele. Pirsonov koeficijent meri linearnu vezu usklađenih prinosa, Spirmanov poredi rangove, a autokorelacija meri vezu serije sa njenim sopstvenim kašnjenjem. U zadatku zato jasno navedite da li računate na cenama, na prinosima ili na apsolutnim prinosima.']
 ]
});
Object.assign(appliedNotes, {
 'termin-2':[
  ['Opis serije, regresija i procena rizika',[
   'U pandas tabeli datum koristite kao indeks, a cene pretvorite u prinose pre nego što počnete da poredite različite instrumente. Kada poredite tržišni fond, pojedinačnu akciju, kriptoimovinu i valutni par, imajte u vidu da oni imaju različite kalendare trgovanja, pa pre računanja korelacije uskladite datume na kojima obe serije imaju valjan prinos. Geometrijska stopa korisna je za opis prosečnog rasta uloženog kapitala, dok su medijana i kvartili korisni kada najveći pomaci iskrivljuju aritmetički prosek.',
   'Kod vremenske serije zabeležite frekvenciju, vremensku zonu i pravilnost razmaka između opservacija. Trend opisuje dugotrajnije pomeranje nivoa, sezonalnost ponavljanje vezano za kalendar, a rezidual ono što preostaje posle modeliranih komponenti. Za uzastopne cene 100, 102, 125, 103 i 104 pokretni prosek dužine pet iznosi 106,8, a pokretna medijana 103, pri čemu obe mere ublažavaju sitna kolebanja, ali medijana znatno snažnije ograničava uticaj izdvojenog skoka.',
   'Istu seriju posmatrajte kroz histogram, kutijasti dijagram i QQ grafikon. Koeficijent asimetrije govori o razlici između levog i desnog repa, a eksces spljoštenosti o koncentraciji velikih odstupanja u poređenju sa normalnom raspodelom, dok test normalnosti formalno ispituje pretpostavku o raspodeli. Pri testiranju prosečnog prinosa posebno proverite zavisnost prinosa kroz vreme, koja se u finansijskim serijama često jasnije vidi u apsolutnim prinosima nego u samim prinosima.',
   'U regresiji prinosa akcije na prinos indeksa nagib predstavlja procenjenu tržišnu osetljivost, tako da beta od 1,4 znači da model, pri promeni indeksa od jednog procentnog poena, očekuje promenu akcije od 1,4 procentna poena. R² opisuje udeo objašnjene varijabilnosti, MAE prosečnu apsolutnu grešku, a RMSE snažnije kažnjava velike promašaje. Za procenu rizika pogledajte i istorijski VaR, kao kvantil raspodele gubitaka, i najveći pad kapitala od prethodnog vrha, jer ove dve mere opisuju različite aspekte rizika.'
  ]]
 ]
});
spojiTok();
