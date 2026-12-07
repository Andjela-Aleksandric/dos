/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
  'p13-dokumentacija': {
    teorija: [
      'Dokumentacija strategije služi da bi se rad mogao proveriti, ponoviti i kritički oceniti. Dokumentacija obično prati tok istraživanja, od opisa problema i hipoteze, preko podataka i pretprocesiranja, opisa strategije i postupka testiranja, do rezultata, diskusije i ograničenja.',
      'Najvažnije je jasno razdvojiti šta je određeno pre gledanja rezultata, a šta posle. Parametri izabrani na optimizacionom periodu, pravila izvršenja i kriterijum izbora moraju biti navedeni pre prikaza rezultata na testu, a ograničenja, kao što su kratak period, mali broj naloga ili pretpostavke o troškovima, treba otvoreno navesti, jer upravo ona određuju koliko se zaključcima može verovati.',
      'Podaci prolaze kroz tri faze, a dokumentacija za svaku navodi period. U razvoju se definišu pravila i parametri, u proveri se meri osetljivost na parametre i radi walk-forward, a završni test koristi period koji nije viđen tokom razvoja, uz realistične troškove. Pravilo mora biti zapisano dovoljno precizno da ga drugi može ponoviti bez vaše pomoći.'
    ],
    primer: {
      naslov: 'Struktura dokumentacije',
      koraci: [
        'Uvod: problem, hipoteza i šta strategija treba da pokaže.',
        'Podaci: instrument, period, izvor, učestalost i postupak pretprocesiranja.',
        'Metod: pravila strategije, parametri, pretpostavke o izvršenju i troškovima, podela na optimizaciju i test.',
        'Pravilo zapišite tako da ga drugi može ponoviti. Umesto „otvori poziciju posle ponovnog testa“ napišite „retest nivoa u roku od tri dana nakon potvrde, praćen zatvaranjem iznad tog nivoa“.',
        'Rezultati: merila performansi na oba perioda, krive kapitala i analiza osetljivosti.',
        'Diskusija i ograničenja: tumačenje rezultata, rizici i predlozi za dalji rad.'
      ]
    },
    citanje: [
      'Lista prikazuje obavezne delove dokumentacije sa kratkim opisom, a ispod nje je primer popunjenog šablona koji možete kopirati i dopuniti u svom dokumentu.',
      'Proverite da li su optimizacioni i test period jasno razdvojeni i da se ne preklapaju.',
      'Parametri treba da budu zapisani kao raspon i korak, kako bi čitalac znao koliko je kombinacija ispitano.'
    ]
  }
});
Object.assign(praksaSlucaj, {
  'p13-dokumentacija': {
    naslov: 'Test koji se preklapa sa optimizacijom',
    situacija: 'U izveštaju o testu optimizacija obuhvata 2019-2021, a test 2021-2022, pa je godina 2021 u oba perioda.',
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
Object.assign(praksaTok, {
  'p13-dokumentacija': [
    {i: 1, naslov: 'Preklapanje', tekst: 'Test koji delimično koristi podatke iz optimizacije pokazuje prinos od 18%.'},
    {i: 2, naslov: 'Odvojen test', tekst: 'Test samo na 2022. godini pokazuje 4%, pa u izveštaju navedite tačne datume oba perioda.'}
  ]
});
spojiTok();
