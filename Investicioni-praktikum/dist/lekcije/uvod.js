/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
  'p1-sistem': {
    teorija: [
      'Sistemski pristup polazi od toga da se ponašanje organizacije ne može razumeti posmatranjem pojedinačnih odluka, već samo posmatranjem veza između stanja, ulaza, izlaza i povratnih sprega kroz vreme. Stanje sistema u trenutku t + 1 zavisi od stanja u trenutku t i od ulaza koji su na sistem delovali u međuvremenu, pa se dinamika sistema može zapisati kao pravilo prelaza iz jednog stanja u drugo.',
      'U finansijama je stanje, na primer, vrednost portfolija i otvorene pozicije, ulazi su nove informacije i odluke investitora, a izlaz je ostvareni prinos. Upravo zato su vremenski uređeni podaci osnova ovog kursa, jer svaka odluka mora biti doneta isključivo na osnovu stanja i informacija koji su postojali u trenutku odluke.'
    ],
    formule: [
      ['Prelaz stanja', 'Sₜ₊₁ = f(Sₜ, Uₜ)', 'stanje u narednom trenutku zavisi od tekućeg stanja i ulaza'],
      ['Izlaz sistema', 'Yₜ = g(Sₜ)', 'izlaz je ono što merimo, na primer prinos ili profit'],
      ['Informacioni skup', 'Odlukaₜ = h(Iₜ), Iₜ = {podaci poznati do t}', 'odluka sme da koristi samo prošlost i sadašnjost']
    ],
    primer: {
      naslov: 'Zalihe u trgovinskom lancu',
      uvod: 'Trgovinski lanac svake nedelje naručuje robu na osnovu stanja zaliha i očekivane prodaje.',
      koraci: [
        'Stanje sistema je količina robe na zalihama na kraju nedelje, na primer 500 komada.',
        'Ulazi su porudžbina od 300 komada i prodaja od 420 komada, pa je novo stanje 500 + 300 − 420 = 380 komada.',
        'Povratna sprega postoji zato što niske zalihe navode menadžera da naruči više, a visoke da naruči manje, što je stabilizujuća sprega.',
        'Ako se porudžbina isporučuje sa kašnjenjem od dve nedelje, menadžer koji reaguje samo na trenutno stanje može da naruči previše, pa zalihe počinju da osciluju, što je klasičan primer dinamike sistema sa kašnjenjem.'
      ],
      zakljucak: 'Isti obrazac važi i na tržištu, gde kašnjenje između informacije i reakcije stvara oscilacije cene, zbog čega je razumevanje vremenske strukture podataka preduslov za svaku analizu.'
    }
  },
  'p1-agregacija': {
    teorija: [
      'Višekriterijumsko odlučivanje rešava problem izbora među alternativama koje se ocenjuju po više kriterijuma različite prirode. Pošto kriterijumi imaju različite jedinice i različit smer poželjnosti, pre spajanja ih je neophodno svesti na uporedivu skalu, a tek zatim izabrati operator agregacije koji odgovara logici odluke.',
      'Izbor operatora nije tehničko pitanje, već pitanje stava donosioca odluke. Težinska suma dozvoljava kompenzaciju, pa dobar prinos može nadoknaditi visok rizik. Minimum je potpuno nekompenzatorni operator, jer je alternativa dobra samo onoliko koliko je dobar njen najslabiji kriterijum. Geometrijska sredina se nalazi između ova dva pristupa, jer kažnjava vrlo slabe ocene, ali i dalje dozvoljava delimičnu kompenzaciju.'
    ],
    formule: [
      ['Težinska geometrijska sredina', 'G(x) = Π xᵢ^wᵢ, Σ wᵢ = 1', 'ako je bilo koji xᵢ = 0, ocena je 0'],
      ['Odnos operatora', 'min(x) ≤ G(x) ≤ A(x) ≤ max(x)', 'važi za iste težine i normalizovane vrednosti']
    ],
    primer: {
      naslov: 'Izbor između dve akcije',
      uvod: 'Akcija A ima normalizovane ocene 0,9 za prinos i 0,2 za rizik, a akcija B ocene 0,6 i 0,6, uz jednake težine.',
      koraci: [
        'Težinska suma daje A = 0,5 · 0,9 + 0,5 · 0,2 = 0,55 i B = 0,5 · 0,6 + 0,5 · 0,6 = 0,60.',
        'Minimum daje A = 0,2 i B = 0,6, pa je razlika u korist B znatno veća.',
        'Geometrijska sredina daje A = √(0,9 · 0,2) ≈ 0,42 i B = 0,60.',
        'Svi operatori biraju B, ali težinska suma pokazuje da je izbor tesan, dok minimum pokazuje da A ima ozbiljnu slabost.'
      ],
      zakljucak: 'Kada različiti operatori daju isti poredak, odluka je robusna. Kada daju različit poredak, odluka zavisi od stava prema kompenzaciji i to treba eksplicitno navesti.'
    },
    citanje: [
      'Agregirana ocena svake alternative zavisi od tri izbora, od načina normalizacije, od operatora agregacije i od težina, pa menjajte jedan po jedan kako biste videli koji izbor najviše utiče na rezultat.',
      'Poredak alternativa po agregiranoj oceni je odluka koju bi izabrani operator doneo. Minimum nagrađuje alternativu bez slabosti, a maksimum alternativu sa bar jednom izuzetnom osobinom.',
      'Promenite operator i pratite da li se menjaju samo ocene ili i njihov poredak. Promena poretka znači da odluka nije robusna. Kod OWA operatora pomerajte orness od 0 ka 1 i uočite postepen prelaz od minimuma ka maksimumu.',
      'Pomerajte težine i potražite tačku u kojoj druga alternativa postaje najbolja. Koliko je ta tačka daleko od početnih težina govori koliko je odluka stabilna.'
    ]
  }
});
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
  }
});
Object.assign(praksaTok, {
  'p1-sistem': [
    {i: 2, naslov: 'Prvi manjak', tekst: 'Zalihe padaju sa 500 na 380 komada. Menadžer koji gleda samo trenutno stanje naručuje 20 komada do cilja, ali sledeće nedelje ponovo vidi manjak, jer porudžbina još nije stigla, pa naručuje još jednom.'},
    {i: 4, naslov: 'Dupla porudžbina je na putu', tekst: 'Kada zalihe dođu do dna od 260 komada, za isti manjak su već naručene tri pošiljke. Menadžer koji uračunava robu u dolasku u ovom trenutku ne bi naručio ništa dodatno.'},
    {i: 7, naslov: 'Višak od 640 komada', tekst: 'Sve porudžbine stižu gotovo istovremeno, pa zalihe skaču daleko iznad cilja. Menadžer tada prestaje da naručuje, zalihe ponovo padaju i ciklus kreće iz početka.'},
    {i: 12, naslov: 'Pravilo koje možete primeniti', tekst: 'Kada odluka deluje sa kašnjenjem, uvek posmatrajte zbir trenutnog stanja i onoga što je već pokrenuto. Isto pravilo važi za naloge na berzi koji još nisu izvršeni i za pozicije koje su u procesu zatvaranja.'}
  ],
  'p1-agregacija': [
    {i: 2, naslov: 'Težinska suma', tekst: 'Sa jednakim težinama akcija A dobija ocenu 0,62, a akcija B ocenu 0,58, pa razlika deluje mala i u korist akcije A.'},
    {i: 4, naslov: 'Minimum otkriva slabost', tekst: 'Najslabiji kriterijum akcije A je likvidnost sa ocenom 0,10, dok je najslabija ocena akcije B 0,45. Ako likvidnost smatrate neophodnim uslovom, akcija A ispada iz izbora bez obzira na visok prinos.'},
    {i: 4, naslov: 'Kako da odlučite', tekst: 'Najpre odredite koji kriterijumi predstavljaju neophodne uslove, a koji se mogu međusobno nadoknaditi. Uslove proverite minimumom ili pragom, a alternative koje ih ispunjavaju rangirajte težinskom sumom.'}
  ]
});
spojiTok();
