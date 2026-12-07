/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p13-dokumentacija': {
    context: ['Strategija koja nije dokumentovana ne može se proveriti, ponoviti niti unaprediti. Dokumentacija ima propisanu strukturu (sa početnim kapitalom od 100.000 USD) i istovremeno služi kao obrazac za ozbiljan istraživački izveštaj koji objašnjava šta je ideja, kako strategija tačno radi, kako su izabrani parametri i kako se ponaša na podacima koje nije „videla”.'],
    theory: [
      'Prvo poglavlje, teorijske osnove, predstavlja sve korišćene koncepte, kao što su indikatori, obrasci, statističke veličine i fazi logika, sa formulama i referencama. Drugo poglavlje opisuje model kroz verbalni opis koji kaže kada strategija otvara i zatvara poziciju, zatim kroz matematički ili logički model ili pseudokod, koji je obavezan kod složenijih modela, i na kraju kroz algoritam ili dijagram toka.',
      'Treće poglavlje, optimizacija, navodi parametre sa intervalima i korakom, podatke o instrumentima, periodu i periodi bara, kao i rezultate. Rezultati obuhvataju 2D grafike zavisnosti dva parametra, tabele pet najboljih kombinacija po profitu, profitnom faktoru i drawdown-u u procentima, komentar uz broj transakcija i obrazložen izbor kombinacije.',
      'Četvrto poglavlje, testiranje, opisuje podatke za test, odnosno period posle optimizacionog od najmanje 500 perioda na više instrumenata, a za valute na najmanje dva od parova EUR/USD, USD/JPY, GBP/USD i AUD/USD. Uz to prikazuje rezultate kroz grafik ulazaka i izlazaka, krivu stanja računa, izveštaj platforme i komentar. Peto poglavlje sadrži kod strategije, a šesto literaturu.'
    ],
    table: {headers: ['Deo', 'Ključno pitanje recenzenta'], rows: [
      ['Teorijske osnove', 'Da li je svaki pojam definisan i potkrepljen izvorom?'],
      ['Model', 'Može li neko drugi iz opisa dobiti iste naloge?'],
      ['Optimizacija', 'Koliko je kombinacija isprobano i da li je izbor stabilan?'],
      ['Testiranje', 'Da li je test period posle optimizacije i dovoljno dug?'],
      ['Literatura', 'Da li su svi navodi citirani?']
    ]},
    exampleIntro: ['Kako izgleda dobro obrazloženje izbora parametara:'],
    guided: [
      'Loše obrazloženje bilo bi napisati da smo izabrali TP = 500, SL = −450, x = 0 i n = 11 samo zato što daju najveći profit.',
      'Bolje je napisati sledeće. „Mape TP/x i TP/n pokazuju da je strategija stabilno profitabilna za TP = 500 i x = 0, nezavisno od n u opsegu od 10 do 12, pa biramo n = 11 iz sredine platoa. Kombinacija ima 24 transakcije, što je malo, pa rezultat proveravamo na dva dodatna valutna para.“',
      'Test se sprovodi na periodu odmah posle optimizacije, na najmanje 500 barova, uz isti spred i isti lot, pri čemu se u izveštaju prikazuju i neuspesi.',
      'U komentaru je potrebno navesti ograničenja, poput malog broja naloga ili oslanjanja na jedan režim tržišta, kao i konkretna unapređenja.'
    ],
    experiment: ['Pregledajte strukturu dokumentacije i primer popunjenog šablona, koji možete da kopirate i dopunite podacima svoje strategije.'],
    practice: ['Dokumentacija je ujedno i alat za samoproveru, jer pisanje verbalnog opisa često otkriva nepreciznost pravila, dok tabela parametara pokazuje da li je optimizovano previše parametara u odnosu na broj raspoloživih naloga.'],
    pitfalls: ['Rezultati optimizacije predstavljeni kao rezultati testa.', 'Nedostaje broj transakcija uz merila.', 'Test na periodu koji se preklapa sa optimizacijom.', 'Dijagram toka koji ne odgovara kodu.', 'Literatura bez citata u tekstu.'],
    task: 'Napišite delove 2.1 i 3.1 za svoju strategiju (ili za presek MA iz lekcije o indikatorima) i proverite ih kontrolnom listom. Razmenite opis sa kolegom i proverite da li bi iz njega dobio iste naloge.'
  }
});
/* Simulacije ove lekcije */
/* P13 · Dokumentacija strategije: kontrolna lista i šablon */
const pgDocItems = [
  ['1. Teorijske osnove', 'Opis svih korišćenih koncepata (indikatori, obrasci, statističke veličine), formule i reference.'],
  ['2.1 Verbalni opis modela', 'Rečima se opisuje kada strategija otvara BUY ili SELL poziciju, kada je zatvara, koliko pozicija može biti otvoreno istovremeno i kolika je količina, odnosno lot.'],
  ['2.2 Matematički / logički model', 'Uslovi ulaza i izlaza zapisani kao formule ili pseudokod, uz pretpostavke izvršenja (cena, spred, redosled TP i SL).'],
  ['2.3 Algoritam / dijagram toka', 'Dijagram prikazuje tok od nove cene, preko provere da li postoji otvorena pozicija i provere uslova, do otvaranja ili zatvaranja pozicije.'],
  ['3.1 Parametri optimizacije', 'Koji parametri se optimizuju, interval i korak (na primer SL = −800 : 100 : −500).'],
  ['3.2 Podaci za optimizaciju', 'Instrument, vremenski interval, perioda bara (M15, H4, D1), izvor podataka i spred.'],
  ['3.3 Rezultati optimizacije', 'Dvodimenzionalne mape zavisnosti dva parametra, tabele pet najboljih kombinacija po profitu, profitnom faktoru i drawdown-u u procentima, broj transakcija i obrazloženje izbora.'],
  ['4.1 Podaci za test', 'Period posle optimizacionog perioda, najmanje 500 perioda, više instrumenata, na primer EUR/USD i USD/JPY.'],
  ['4.2 Rezultati testa', 'Grafik ulazaka i izlazaka, kriva stanja računa, izveštaj platforme i komentar.'],
  ['5. Kod strategije', 'Prilog sa kodom, u izabranom programskom jeziku, pri čemu se ocenjuje logika, a ne sintaksa.'],
  ['6. Literatura', 'Svi citirani radovi, knjige i sajtovi.']
];
stepWidgets.dokumentacija = {
  render: key => `<section class="ta-lab pg-lab" id="pg-${key}">
    <div class="ta-heading"><h3>Struktura dokumentacije i šablon</h3><span>dokumentacija</span></div>
    <ul class="pg-doc-outline">${pgDocItems.map(([t, d]) => `<li><strong>${esc(t)}</strong> - ${esc(d)}</li>`).join('')}</ul>
    <pre class="pg-template" data-out aria-label="Primer šablona dokumentacije"></pre>
    <div class="ta-controls"><button type="button" class="secondary" data-copy>Kopirajte šablon</button></div>
    <p class="status" role="status" data-status></p>
  </section>`,
  bind: key => {
    const root = byId('pg-' + key);
    const fill = () => {
      const v = {name: 'Trend i doji', inst: 'EUR/USD, USD/JPY', tf: 'M15', opt: '1.1.2019. - 31.12.2020.', test: '1.1.2021. - 30.6.2021.', par: 'n = 10 : 1 : 20, x = 0 : 1 : 10, TP = 400 : 50 : 1000, SL = −1000 : 50 : −400'};
      root.querySelector('[data-out]').textContent = `Dokumentacija strategije „${v.name}”
Početni kapital: 100.000 USD

1. Teorijske osnove
   - Indikatori i obrasci: … (formula, referenca)
2. Model
   2.1 Verbalni opis: strategija otvara BUY kada …, SELL kada …, zatvara kada …, uz najviše jednu poziciju i fiksan lot.
   2.2 Logički model: BUY ⇔ (uslov 1) ∧ (uslov 2), izlaz ⇔ P/L ≥ TP ∨ P/L ≤ SL
   2.3 Dijagram toka: (slika)
3. Optimizacija
   3.1 Parametri: ${v.par}
   3.2 Podaci: ${v.inst}, perioda ${v.tf}, period ${v.opt}
   3.3 Rezultati: 2D mape, pet najboljih kombinacija po profitu, profitnom faktoru i drawdown-u u %, broj transakcija, izabrana kombinacija i obrazloženje izbora
4. Testiranje
   4.1 Podaci: ${v.inst}, perioda ${v.tf}, period ${v.test} (posle optimizacije, ≥ 500 perioda)
   4.2 Rezultati: grafik ulazaka/izlazaka, kriva stanja računa, izveštaj, komentar
5. Kod strategije (prilog)
6. Literatura`;
    };
    root.querySelector('[data-copy]').addEventListener('click', async () => {
      const st = root.querySelector('[data-status]');
      try { await navigator.clipboard.writeText(root.querySelector('[data-out]').textContent); st.textContent = 'Šablon je kopiran.'; }
      catch { st.textContent = 'Kopiranje nije uspelo, pa označite tekst i kopirajte ga ručno.'; }
    });
    fill();
    return () => {};
  }
};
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
