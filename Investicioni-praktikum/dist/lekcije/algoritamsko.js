/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
  'p6-automat': {
    teorija: [
      'Da bi računar mogao da izvrši strategiju, ona mora biti zapisana kao konačni automat, odnosno kao skup stanja i pravila prelaza između njih. Najjednostavnija strategija ima tri stanja, bez pozicije, u kupovini i u prodaji, a pravila prelaza određuju kada se otvara i zatvara pozicija.',
      'Ovakav zapis primorava autora da precizira sve što se u usmenom opisu podrazumeva. Mora biti jasno šta se dešava kada se signal pojavi dok je pozicija već otvorena, da li se u istom baru može izaći i ponovo ući i šta se dešava kada su i cilj i stop dostignuti u istom baru. Svaka nejasnoća u ovim pravilima kasnije se pojavljuje kao razlika između testa i stvarnog trgovanja.'
    ],
    formule: [
      ['Stanja', 'S ∈ {RAVNO, KUPOVINA, PRODAJA}'],
      ['Prelaz pri ulazu', 'RAVNO → KUPOVINA ako Open₀ ≥ Open₁ + d · pip'],
      ['Prelaz pri izlazu', 'KUPOVINA → RAVNO ako Bid ≥ ulaz + TP ili Bid ≤ ulaz − SL']
    ],
    primer: {
      naslov: 'Prolaz kroz pet barova',
      uvod: 'Prag d = 5 pipsa, TP = 20 i SL = 15 pipsa, a strategija je bez pozicije.',
      koraci: [
        'Bar 1 se otvara 7 pipsa iznad otvaranja prethodnog bara, pa automat prelazi u stanje KUPOVINA.',
        'Barovi 2 i 3 ne dostižu ni cilj ni stop, pa stanje ostaje isto, a novi signali se ignorišu.',
        'U baru 4 cena dostiže ulaz + 20, pa se pozicija zatvara sa dobitkom i automat se vraća u stanje RAVNO.',
        'Bar 5 nema signal, pa automat ostaje u stanju RAVNO.'
      ],
      zakljucak: 'Kada je strategija zapisana kao automat, svaki bar ima jednoznačan ishod, pa se rezultat može ponoviti i proveriti.'
    },
    citanje: [
      'Dijagram stanja pokazuje u kom stanju je automat na trenutnom baru i koji je prelaz poslednji aktiviran.',
      'Na grafikonu su ulazi i izlazi označeni strelicama, pa možete proveriti da je svaki prelaz posledica tačno jednog pravila.',
      'Brojači pokazuju broj zatvorenih naloga, zbir u pipsima, uspešnost i profitni faktor. Profitni faktor iznad 1 znači da su dobici veći od gubitaka.',
      'Povećajte spred i uporedite cenu ulaza, dostizanje nivoa za izlaz i broj naloga. Kod strategije sa fiksnim TP i SL promena spreda može promeniti i to da li je nalog zatvoren.',
      'Promenite odnos TP i SL i pratite kako se menjaju uspešnost i profitni faktor. Veći TP smanjuje uspešnost, ali može povećati profitni faktor.'
    ]
  },
  'p6-testiranje': {
    teorija: [
      'Rezultat backtesta zavisi ne samo od pravila, već i od pretpostavki o izvršenju. Kada se u istom baru dostignu i cilj i stop, iz podataka na nivou bara ne možemo znati šta se desilo prvo, pa optimistična pretpostavka da je prvi dostignut cilj sistematski precenjuje rezultat.',
      'Najteža greška je pogled u budućnost, kada se ulaz izvršava po ceni koja je postojala pre nego što je signal mogao biti poznat. Na primer, signal izračunat na zatvaranju bara izvršava se po otvaranju istog bara. Takva strategija u testu izgleda izuzetno, a u stvarnosti je neizvodljiva. Ispravan test koristi konzervativne pretpostavke, realan spred i proveru da se svaka odluka zasniva samo na podacima poznatim u tom trenutku.'
    ],
    formule: [
      ['Ulaz bez curenja', 'signal na zatvaranju bara t → ulaz na otvaranju bara t + 1'],
      ['Konzervativni redosled', 'ako H ≥ TP i L ≤ SL u istom baru → izlaz na SL'],
      ['Ukupni trošak spreda', 'trošak = broj naloga · spred · vrednost pipa']
    ],
    primer: {
      naslov: 'Razlika u pretpostavkama',
      koraci: [
        'Strategija ima 120 naloga, a u 15 barova i cilj od 20 i stop od 20 pipsa dostignuti su u istom baru.',
        'Optimistično, tih 15 naloga daje +300 pipsa, a konzervativno −300 pipsa, pa je razlika 600 pipsa.',
        'Spred od 1,5 pipsa na 120 naloga košta još 180 pipsa.',
        'Ako je optimistični rezultat bio +500 pipsa, realni rezultat je 500 − 600 − 180 = −280 pipsa.'
      ],
      zakljucak: 'Pre nego što poverujete rezultatu, ponovite test sa najnepovoljnijim realnim pretpostavkama, jer ako strategija tada ne preživi, nema stvarnu prednost.'
    },
    citanje: [
      'Dve krive prikazuju kumulativni rezultat u pipsima za izabrane pretpostavke i za referentnu, optimističnu varijantu.',
      'Razmak između krivih je deo rezultata koji potiče iz pretpostavki, a ne iz pravila. Što je razmak veći, to je test manje pouzdan.',
      'Uključite grešku sa ulazom pre signala i uočite da kriva postaje gotovo prava linija naviše, što je tipičan znak curenja informacija.',
      'Uporedite ukupan trošak spreda sa ukupnim rezultatom. Ako je trošak blizu rezultata, mala promena uslova trgovanja briše prednost.'
    ]
  }
});
Object.assign(praksaSlucaj, {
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
  }
});
Object.assign(praksaSlucaj2, {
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
  }
});
Object.assign(praksaTok, {
  'p6-automat': [
    {i: 1, naslov: 'Bez stanja', tekst: 'Svaki novi signal otvara novu poziciju, pa nastaje 37 naloga i izloženost koju niko ne kontroliše.'},
    {i: 2, naslov: 'Automat', tekst: 'Kada strategija pamti stanje, signal se ignoriše dok je pozicija otvorena, pa ostaje 21 nalog i najviše jedna pozicija u svakom trenutku.'}
  ],
  'p6-testiranje': [
    {i: 3, naslov: 'Dva meseca', tekst: 'Optimistični test pokazuje +140 pipsa, a realni −30 pipsa.'},
    {i: 6, naslov: 'Razlika raste', tekst: 'Svaki bar u kome nije jasno da li je prvo dostignut cilj ili stop i svaki zanemaren spred povećava razliku između dva testa.'},
    {i: 8, naslov: 'Kraj', tekst: 'Na kraju perioda optimistični test pokazuje +500, a realni −280 pipsa, pa uvek pokrenite i najnepovoljniju realnu varijantu testa.'}
  ]
});
spojiTok();
