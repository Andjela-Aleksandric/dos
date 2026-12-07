/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
  'p12-trenddoji': {
    teorija: [
      'Strategija „Trend i doji“ kombinuje meru trenda i signal neodlučnosti. Pokretni prosek nad cenama otvaranja pokazuje da li je cena u poslednjih pet barova padala ili rasla, a doji posle takvog kretanja tumači se kao znak iscrpljenosti i mogućeg zaokreta. Zato strategija kupuje kada je prosek opadao i pojavi se doji, a prodaje kada je prosek rastao. Svaki deo strategije ima parametar, period proseka, toleranciju za doji, cilj i stop, pa je strategija pogodna za učenje postupka optimizacije.',
      'Podaci se dele na optimizacioni period, na kome se biraju parametri, i test period, na kome se izabrani parametri proveravaju bez ikakve izmene. Slabiji rezultat na testu može biti posledica preprilagođavanja, promene tržišnog režima ili slučajne varijacije. Da biste ih bolje razdvojili, uporedite izbor sa jednostavnim reperom na više kasnijih perioda.'
    ],
    formule: [
      ['Degradacija', 'degradacija = 1 − rezultat_test / rezultat_opt']
    ],
    primer: {
      naslov: 'Degradacija na SPY u svesci za termin 12',
      uvod: 'Isti postupak sveska za termin 12 primenjuje na MACD pravilo za SPY, sa treningom od 2016. do 2021. i testom od 2022.',
      koraci: [
        'Genetski algoritam na treningu bira parametre 9, 99 i 30 sa Šarpovim raciom 1,11.',
        'Na testu isti parametri daju 0,67, pa degradacija iznosi 1 − 0,67/1,11 ≈ 40%.',
        'Kupi i drži na istim periodima pada sa 0,98 na 0,63, odnosno za oko 35%, pa veći deo pada potiče od slabije 2022. godine, a ne od optimizacije.',
        'MACD sa uobičajenim parametrima 12, 26 i 9 pada sa 0,87 na 0,37, za oko 58%.'
      ],
      zakljucak: 'Degradaciju čitajte samo uz reper na istom periodu, jer i strategija bez optimizacije može izgubiti veći deo rezultata kada se tržište promeni.'
    },
    citanje: [
      'Grafikon prikazuje kumulativni rezultat u pipsima, a osenčeni deo je optimizacioni period. Cena je u pozadini skalirana radi orijentacije.',
      'Tabela poredi optimizacioni i test period po broju naloga, profitu, profitnom faktoru, uspešnosti i padu.',
      'Pomerajte kraj optimizacionog perioda i pratite koliko se menja rezultat na testu. Ako je jako osetljiv, strategija nije stabilna.',
      'Promenite period proseka za nekoliko jedinica. Robusna strategija daje sličan rezultat za susedne vrednosti parametara.'
    ]
  },
  'termin-12': {
    teorija: [
      'Pretraga po mreži isprobava sve kombinacije parametara iz zadatog skupa i bira najbolju prema izabranom kriterijumu. Što je mreža gušća, veća je verovatnoća da će najbolji rezultat biti posledica slučajnosti, jer se među mnogo kombinacija uvek nađe neka koja se dobro uklopila u šum.',
      'Zato se izbor uvek proverava na izdvojenom periodu koji nije korišćen pri pretrazi. Izdvojeni period omogućava nezavisnu proveru istorijskog učinka, pod uslovom da rezultati testa nisu uticali na izbor. Razliku između treninga i testa posmatrajte zajedno sa promenom tržišnih uslova i učinkom repera.'
    ],
    formule: [
      ['Broj kombinacija', 'K = Π kᵢ', 'kᵢ je broj vrednosti i-tog parametra'],
      ['Izbor', 'θ* = argmax_θ kriterijum(θ, trening)'],
      ['Pošten test', 'rezultat = kriterijum(θ*, test)'],
      ['Šarpov koeficijent', 'SR = r̄ / s · √252', 'dnevni prinosi posle troškova, bezrizična stopa 0']
    ],
    primer: {
      naslov: 'Koliko kombinacija je previše',
      koraci: [
        'Prozor Bollinger traka ima 4 vrednosti (10, 15, 20, 30), a koeficijent k takođe 4, pa mreža ima 16 kombinacija.',
        'Ako nijedna kombinacija nema stvarnu prednost, očekivani maksimum od 16 slučajnih rezultata je oko 1,8 standardnih devijacija iznad proseka, a kod mreže od 100 kombinacija čak oko 2,5.',
        'Najbolja kombinacija će zato izgledati ubedljivo, iako je očekivani rezultat na testu jednak nuli.',
        'Ako je rezultat izabrane kombinacije na testu blizu proseka mreže, u tom periodu ne vidimo jasnu prednost odabira. Ponovni izbor prema toj mreži bio bi novo podešavanje, a za njegovu proveru bio bi potreban novi period.'
      ]
    },
    citanje: [
      'Mreža prikazuje Šarpov koeficijent svake kombinacije prozora i širine traka na treningu, a označena je izabrana kombinacija.',
      'Uporedite rezultat izabrane kombinacije na testu sa njenim rezultatom na pretrazi i sa prosekom svih kombinacija.',
      'Ako su susedne kombinacije znatno lošije od izabrane, izbor je verovatno slučajan vrh.'
    ]
  },
  'v10-optimizacija2d': {
    teorija: [
      'Kada se optimizuju dva parametra, rezultati se mogu prikazati kao toplotna mapa, u kojoj svaka ćelija predstavlja jednu kombinaciju, a boja kriterijum. Mapa omogućava da se vidi ne samo najbolja tačka, već i oblik celog prostora rezultata.',
      'Robusna oblast je široka zona u kojoj su rezultati dobri i slični, dok je izolovani vrh pojedinačna ćelija okružena lošim rezultatima. Izolovani vrh je najčešće posledica šuma, pa je bolje izabrati središte robusne oblasti, čak i kada ono ima nešto slabiji rezultat od apsolutnog maksimuma. Prosek susednih ćelija je jednostavna mera robusnosti.'
    ],
    formule: [
      ['Robusni izbor', 'θ* = argmax R̄ᵢⱼ'],
      ['Višekriterijumski izbor', 'PF ≥ prag i broj naloga ≥ minimum']
    ],
    primer: {
      naslov: 'Vrh ili plato',
      koraci: [
        'Ćelija (SMA 14, tolerancija 2) daje 900 pipsa, a njenih osam suseda u proseku 150 pipsa.',
        'Ćelija (SMA 30, tolerancija 4) daje 620 pipsa, a susedi u proseku 560 pipsa.',
        'Prosek 3×3 susedstva je oko 233 za prvu i oko 567 za drugu ćeliju.',
        'Druga ćelija je bolji izbor, jer će mala promena tržišnih uslova verovatnije zadržati rezultat u okviru platoa.'
      ],
      zakljucak: 'Pri optimizaciji ne tražite najviši vrh, već najširi plato.'
    },
    citanje: [
      'Svaka ćelija mape je jedna kombinacija perioda proseka i tolerancije, a boja pokazuje vrednost izabranog kriterijuma.',
      'Pređite mišem preko ćelija i uporedite profit izabrane kombinacije sa „Prosekom profita 3×3 suseda“.',
      'Promenite kriterijum na profitni faktor ili broj naloga i uočite da se najbolja ćelija pomera, jer različiti kriterijumi nagrađuju različite osobine.',
      'Potražite oblasti sa malim brojem naloga, jer visok profitni faktor na desetak naloga nije pouzdan.'
    ]
  },
  '2-4/c3': {
    teorija: [
      'Ponovljivost znači da drugi istraživač, sa istim podacima i istim kodom, dobija isti rezultat. Za to je potrebno zabeležiti izvor i verziju podataka, sve parametre, pretpostavke o izvršenju i troškovima, period optimizacije i testa, kao i seme generatora slučajnih brojeva.',
      'Dokumentacija treba da zabeleži i sve isprobane varijante, a ne samo konačnu. Broj isprobanih strategija direktno utiče na to koliko je verovatno da je najbolji rezultat slučajan, pa izveštaj koji prikazuje samo pobedničku varijantu daje pristrasnu sliku.'
    ],
    formule: [
      ['Kontrolni zbir podataka', 'hash(podaci) beleži se uz rezultat'],
      ['Korekcija za broj pokušaja', 'α_pojedinačno ≈ α / K', 'Bonferonijeva korekcija za K varijanti']
    ],
    primer: {
      naslov: 'Zapis jednog testa',
      koraci: [
        'Podaci: EUR/USD, satni barovi, izvor i datum preuzimanja, kontrolni zbir datoteke.',
        'Pravilo: SMA(20) nad otvaranjem, doji tolerancija 2 pipsa, TP 30, SL 20, spred 1,5 pipsa.',
        'Periodi: optimizacija 2019-2022, test 2023-2024, bez ikakve izmene parametara posle otvaranja testa.',
        'Isprobano: 64 kombinacije, izabrana po kriterijumu proseka susedstva, uz rezultate svih 64 u prilogu.'
      ]
    }
  }
});
Object.assign(praksaSlucaj, {
  'p12-trenddoji': {
    naslov: 'Rezultat optimizacije kao očekivanje',
    situacija: 'Genetski algoritam u svesci za termin 12 pronalazi MACD parametre sa Šarpovim raciom 1,11 na treningu, pa student očekuje isti rezultat i ubuduće.',
    vizual: {
      tip: 'stubovi', jedinica: 'Šarpov racio',
      stavke: [
        {oznaka: 'MACD 9/99/30 · trening', vrednost: 1.112, uloga: 'greska'},
        {oznaka: 'MACD 9/99/30 · test', vrednost: 0.670, uloga: 'ispravno'},
        {oznaka: 'Kupi i drži · test', vrednost: 0.633, uloga: 'osnova'}
      ],
      opis: 'Na testu od 2022. izabrani parametri daju tek nešto više od kupi i drži.'
    },
    greska: {naslov: 'Planiranje po najboljem rezultatu', tekst: 'Rezultat na podacima na kojima su birani parametri uključuje i prilagođavanje šumu, pa je previše optimističan.'},
    ispravno: {naslov: 'Očekivanje iz testa', tekst: 'Realna procena zasniva se na test periodu koji nije korišćen pri izboru, uz reper na istom periodu. Ovde test daje 0,67, a kupi i drži 0,63.'},
    pouka: 'Rezultat optimizacije je gornja granica, a test je realna procena.'
  },
  'termin-12': {
    naslov: 'Najbolja ćelija mreže na novom periodu',
    situacija: 'Mreža Bollinger parametara u svesci za termin 12 bira prozor 15 i širinu 2,0 sa Šarpovim raciom 0,44 na treningu. Na testu ista kombinacija daje 0,82, pa student zaključuje da je pretraga pronašla stabilnu prednost.',
    vizual: {
      tip: 'stubovi', jedinica: 'Šarpov racio na testu',
      stavke: [
        {oznaka: 'Izabrana kombinacija 15 i 2,0', vrednost: 0.820, uloga: 'greska'},
        {oznaka: 'Prosek svih 77 kombinacija', vrednost: 0.331, uloga: 'osnova'},
        {oznaka: 'Kupi i drži', vrednost: 0.633, uloga: 'ispravno'}
      ],
      opis: 'Redosled kombinacija na treningu i na testu slabo se poklapa, jer Spirmanova korelacija rangova iznosi samo 0,20.'
    },
    greska: {naslov: 'Jedan dobar test kao dokaz', tekst: 'Dobar rezultat izabrane kombinacije ne znači da trening pouzdano rangira kombinacije. Uz tako slabu vezu rangova i susedna ćelija je na testu mogla da ispadne loša.'},
    ispravno: {naslov: 'Zamrznut izbor, reper i više perioda', tekst: 'Parametri se biraju samo na treningu, zamrzavaju i jednom proveravaju na testu uz reper na istom periodu, a zatim se postupak ponavlja kroz više godina.'},
    pouka: 'Jedan uspešan test ne dokazuje da pretraga ume da bira. To pokazuje tek ponovljena provera na više perioda.'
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
    situacija: 'Student je isprobao 64 varijante strategije, a u izveštaju prikazuje samo pobedničku, sa Šarpovim koeficijentom 1,6.',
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
  }
});
Object.assign(praksaTok, {
  'p12-trenddoji': [
    {i: 1, naslov: 'Trening', tekst: 'Genetski algoritam bira parametre 9, 99 i 30 sa Šarpovim raciom 1,11.'},
    {i: 2, naslov: 'Test', tekst: 'Na testu od 2022. isti parametri daju 0,67, što je degradacija od oko 40%.'},
    {i: 3, naslov: 'Reper', tekst: 'Kupi i drži na testu daje 0,63, pa optimizovana strategija na novim podacima jedva nadmašuje pasivno ulaganje.'}
  ],
  'termin-12': [
    {i: 1, naslov: 'Izabrana kombinacija', tekst: 'Na testu kombinacija 15 i 2,0 daje 0,82, više nego na treningu.'},
    {i: 2, naslov: 'Prosek mreže', tekst: 'Svih 77 kombinacija na testu u proseku daje 0,33, pa je izabrana bolja od oko 90% mreže, iako rang na treningu to slabo najavljuje.'},
    {i: 3, naslov: 'Reper', tekst: 'Kupi i drži na testu daje 0,63. Prednost izbora potvrdite na više perioda pre nego što na nju računate.'}
  ],
  'v10-optimizacija2d': [
    {i: 2, naslov: 'Izolovani vrh', tekst: 'Kombinacija na izolovanom vrhu ostvaruje 900 pipsa na optimizaciji, ali −120 pipsa na testu.'},
    {i: 4, naslov: 'Plato', tekst: 'Kombinacija iz sredine platoa ostvaruje 620 pipsa na optimizaciji i 410 na testu, pa birajte oblast u kojoj su dobre i susedne kombinacije.'}
  ],
  '2-4/c3': [
    {i: 1, naslov: 'Prikazani rezultat', tekst: 'Šarpov koeficijent od 1,6 izgleda odlično.'},
    {i: 2, naslov: 'Šta daje slučajnost', tekst: 'Najbolja od 64 nasumične strategije na istim podacima u proseku postiže oko 1,5.'},
    {i: 3, naslov: 'Novi period', tekst: 'Na novim podacima Šarpov koeficijent pada na 0,2, pa u izveštaju uvek navedite koliko je varijanti isprobano.'}
  ]
});
Object.assign(praksaPrimeri, {
  '2-4/c3': [
    'U investicionoj industriji ponovljivost je preduslov za odobravanje strategije, pa tim za upravljanje rizikom samostalno ponavlja backtest sa istim podacima i parametrima, a strategija se odbacuje ako rezultat nije moguće reprodukovati. Zbog toga se uz izveštaj predaju i kod, podaci i dnevnik svih isprobanih varijanti.',
    'Isti standard važi i u akademskim radovima, gde čitalac mora moći da ponovi svaki korak i dobije iste brojeve.'
  ]
});
Object.assign(academicNotes, {
 'termin-12':[
  ['Mreža, cilj i stabilnost','Pretraga po mreži (grid search) ocenjuje sve kombinacije parametara, genetski algoritam koristi ocenu pri odabiru i ukrštanju kandidata, a optimizacija zasnovana na modelu predlaže koje parametre ima smisla testirati sledeće. Da bi poređenje metoda bilo pošteno, fiksirajte vremensku podelu podataka, troškove i funkciju cilja.'],
  ['Jedan test ili više pomeranja','Walk-forward postupak ponavlja izbor parametara na ranijim podacima i proveru na narednom prozoru, pomerajući oba prozora kroz vreme. Za svako pomeranje zapišite granicu i trošak ponovnog ulaza, a zatim uporedite ponovno biranje parametara sa fiksnim pravilom, na primer N = 20 i k = 2, pod istim troškovima.']
 ],
 '2-4/c3':[
  ['Provera koju kolega može da ponovi','Sačuvajte datume, vremensku zonu, način prilagođavanja cena, mrežu parametara, merilo izbora, model izvršenja i referentni portfolio, a uz to priložite i tabelu signala i pozicija. Proračun zatim ponovite uz viši trošak i susedne vrednosti parametara, beležeći sve probe, kako bi kolega mogao da ponovi vašu analizu i dođe do istog rezultata.']
 ]
});
Object.assign(appliedNotes, {
 'termin-12':[
  ['Četiri provere izbora parametara',[
   'Najpre izmerite pad rezultata između trening i test perioda i uporedite ga sa rezultatom fiksnih parametara iz literature. Zatim odredite rang izabrane kombinacije među svim kombinacijama na testu, izračunajte Spirmanovu korelaciju rangova na treningu i testu i, konačno, uporedite susedne ćelije oko maksimuma. Rangiranje svih kombinacija na testu služi isključivo naknadnoj dijagnostici, pa ako na osnovu njega promenite izbor, za sledeću ocenu morate izdvojiti novi, neviđeni period.',
   'Genetski algoritam razvija populaciju kandidata selekcijom, ukrštanjem i mutacijom, pri čemu u primeru sa MACD-om odbacujete kandidate kod kojih brzi period nije kraći od sporog. Bajesova pretraga, poput TPE postupka u biblioteci Optuna, koristi prethodne ocene kako bi usmerila naredne predloge. Metode poredite uz isti broj evaluacija, isto seme generatora slučajnih brojeva i istu funkciju cilja. Mreža u laboratoriji namerno je mala, kako biste mogli da pregledate celu površinu rezultata, a isti postupak se može primeniti i na veću mrežu.'
  ]]
 ],
 '2-4/c3':[
  ['Dokumentujte četiri vremena',[
   'Za jedan nalog zapišite četiri trenutka: kada je podatak nastao, kada je postao dostupan, kada ste izračunali signal i kada ste nalog mogli da izvršite. U zapis dodajte i kako se postupa sa praznim cenama, koji su kod i parametri korišćeni i da li simulacija naplaćuje trošak i na ulazu i na izlazu, kako bi kolega pri ponavljanju proračuna dobio iste datume i iznose.'
  ]]
 ]
});
spojiTok();
