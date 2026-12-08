/* Sadržaj lekcije koji se učitava tek kad se ona otvori: koraci, simulacije, dopune i slučajevi iz prakse. */
Object.assign(koraci, {
  'p13-dokumentacija': {
    context: [
      'Strategija koja nije dokumentovana ne može se proveriti, ponoviti niti unaprediti. Propisana struktura dokumentacije, sa početnim kapitalom od 100.000 USD, istovremeno služi kao obrazac za istraživački izveštaj koji jasno odgovara na pitanja šta je ideja, kako pravilo tačno radi, kako su izabrani parametri i kako se ponaša na podacima koje tokom razvoja nije videlo.',
      'Dobar izveštaj ne služi samo predaji rada. Pisanje preciznog verbalnog opisa i logičkog modela često već u pripremi otkriva nejasnoće u pravilu, dok tabela parametara i broja naloga odmah pokazuje da li je isprobano previše kombinacija za raspoloživ uzorak.'
    ],
    theory: [
      'Prvo poglavlje, teorijske osnove, definiše sve korišćene koncepte, kao što su indikatori, obrasci sveća, statističke veličine i operatori agregacije, uz formule i izvore. Drugo poglavlje opisuje model kroz verbalni opis ulaza, izlaza, broja otvorenih pozicija i veličine lota, zatim kroz matematički ili logički model ili pseudokod, i na kraju kroz algoritam ili dijagram toka.',
      'Treće poglavlje, optimizacija, navodi sve optimizovane parametre sa intervalima i korakom, podatke o instrumentima, vremenskom opsegu, periodi bara i spredu, kao i rezultate pretrage. Rezultati obuhvataju dvodimenzionalne mape zavisnosti dva parametra, tabele pet najboljih kombinacija po profitu, profitnom faktoru i najvećem padu u procentima, broj transakcija uz svaku kombinaciju i obrazloženje izbora sa platoa.',
      'Četvrto poglavlje, testiranje, opisuje izdvojeni period koji nastupa tek posle kraja optimizacije i obuhvata najmanje 500 perioda na više instrumenata, a za valute na najmanje dva od parova EUR/USD, USD/JPY, GBP/USD i AUD/USD. Prikazuju se grafik ulazaka i izlazaka, kriva stanja računa, zbirni izveštaj platforme i kritički komentar koji uključuje ograničenja i neuspehe.',
      'Peto poglavlje sadrži kod strategije kao prilog, pri čemu se ocenjuje doslednost logike sa modelom i dijagramom toka, a šesto poglavlje navodi svu citiranu literaturu. Da bi drugi istraživač dobio iste brojeve, izveštaj beleži izvor i verziju podataka, kontrolni zbir fajla, seme generatora slučajnih brojeva i ukupan broj isprobanih varijanti.',
      'Kada je ispitano K varijanti strategije, prag značajnosti za pojedinačnu varijantu spušta se po Bonferonijevoj korekciji na α / K. Izveštaj koji prikaže samo pobedničku varijantu bez broja pokušaja ne dopušta čitaocu da proceni udeo slučajnosti.'
    ],
    formulas: [
      ['Nezavisnost testa', 't_početak(test) > t_kraj(optimizacija)', 'bez preklapanja perioda'],
      ['Minimalni obim testa', 'n_test ≥ 500 perioda  ∧  najmanje 2 instrumenta'],
      ['Bonferonijev prag', 'α_pojedinačno = α / K', 'za K isprobanih kombinacija pri α = 0,05'],
      ['Ponovljivost', 'podaci + kontrolni zbir + parametri + trošak + seme']
    ],
    table: {
      headers: ['Poglavlje dokumentacije', 'Ključno pitanje recenzenta'],
      rows: [
        ['1. Teorijske osnove', 'Da li je svaki pojam precizno definisan i potkrepljen izvorom?'],
        ['2. Model strategije', 'Može li neko drugi iz opisa i dijagrama toka dobiti iste naloge?'],
        ['3. Optimizacija', 'Koliko je kombinacija isprobano, da li je izbor na platou i koliko ima naloga?'],
        ['4. Testiranje', 'Da li test počinje posle optimizacije, ima najmanje 500 barova i pokriva više instrumenata?'],
        ['5. Kod i 6. Literatura', 'Da li kod odgovara modelu i da li su svi navodi citirani u tekstu?']
      ]
    },
    exampleIntro: ['Uporedimo slabo i dobro obrazloženje izbora parametara u poglavlju o optimizaciji i testiranju.'],
    guided: [
      ['Izbegnite izbor samo po maksimumu.', 'Slabo obrazloženje bi glasilo da su TP = 500, SL = −450, x = 0 i n = 11 izabrani zato što daju najveći profit na optimizaciji.'],
      ['Pozovite se na 2D mape i plato.', 'Bolje obrazloženje navodi da mape TP/x i TP/n pokazuju stabilnu profitabilnost za TP = 500 i x = 0 kroz ceo opseg n od 10 do 12, pa je n = 11 izabrano iz sredine platoa.'],
      ['Navedite broj naloga i ograničenja.', 'Kombinacija ima 24 transakcije na optimizacionom periodu, što je mali uzorak, pa se rezultat obavezno proverava na kasnijem periodu i na najmanje dva valutna para.'],
      ['Sprovođenje testa bez izmene.', 'Test se pokreće na periodu odmah posle kraja optimizacije, na najmanje 500 barova, uz isti spred i isti lot, pri čemu se u izveštaju prikazuju i periodi gubitaka.'],
      ['Zabeležite konkretna unapređenja.', 'U diskusiji se navode ograničenja, poput oslanjanja na jedan režim volatilnosti, i konkretni predlozi za narednu iteraciju.']
    ],
    experiment: [
      'U proveri dokumentacije izaberite primer „Preklapanje optimizacije i testa“ i zapišite koliko od 6 uslova prolazi i koja dva uslova padaju. Zatim pomerite početak testa na godinu posle kraja optimizacije i povećajte dužinu testa na najmanje 500 barova, pa proverite kada ocena spremnosti prelazi na 6 od 6. Na kraju povećajte broj isprobanih kombinacija sa 1 na 100 i zapišite kako se menja Bonferonijev prag.'
    ],
    practice: [
      'U investicionim fondovima i bankama dokumentacija strategije prolazi nezavisnu proveru tima za upravljanje rizikom. Ako tim ne može da ponovi iste brojeve iz opisa, podataka i koda, strategija se odbacuje bez obzira na prikazani profit. Dva primera ispod pokazuju koliko preklapanje perioda i izostavljanje broja naloga iskrivljuju ocenu.'
    ]
  }
});

/* ===== Simulacije ===== */

/* P13 · Interaktivna provera dokumentacije i generator šablona */
const pgDocItems = [
  ['1. Teorijske osnove', 'Definicije svih korišćenih koncepata (indikatori, obrasci, statističke veličine), formule i reference.'],
  ['2.1 Verbalni opis modela', 'Precizan opis uslova za BUY i SELL, uslova izlaza, broja otvorenih pozicija i veličine lota.'],
  ['2.2 Matematički / logički model', 'Uslovi ulaza i izlaza zapisani kao formule ili pseudokod, uz pretpostavke izvršenja i spred.'],
  ['2.3 Algoritam / dijagram toka', 'Tok od nove cene, preko provere otvorene pozicije i uslova, do otvaranja ili zatvaranja naloga.'],
  ['3.1 Parametri optimizacije', 'Svi optimizovani parametri sa intervalom, korakom i ukupnim brojem kombinacija.'],
  ['3.2 Podaci za optimizaciju', 'Instrumenti, vremenski raspon, perioda bara (M15, H4, D1), izvor podataka i spred.'],
  ['3.3 Rezultati optimizacije', 'Dvodimenzionalne mape, tabele pet najboljih kombinacija po profitu, PF i padu %, broj naloga i obrazloženje.'],
  ['4.1 Podaci za test', 'Izdvojen period posle optimizacije, najmanje 500 perioda i najmanje dva instrumenta.'],
  ['4.2 Rezultati testa', 'Grafik ulazaka i izlazaka, kriva stanja računa, izveštaj platforme i kritički komentar.'],
  ['5. Kod strategije i 6. Literatura', 'Kod u prilogu usklađen sa modelom i spisak svih citiranih izvora.']
];

const pgDocPresets = {
  potpun: {ime: 'Trend i doji', optEnd: 2021, testStart: 2022, barova: 700, inst: 2, komb: 81, naloga: 42, mape: true, kod: true},
  preklapanje: {ime: 'Trend i doji', optEnd: 2021, testStart: 2021, barova: 300, inst: 2, komb: 81, naloga: 40, mape: true, kod: true},
  skriveno: {ime: 'Brzi presek MA', optEnd: 2021, testStart: 2022, barova: 400, inst: 1, komb: 200, naloga: 14, mape: false, kod: false}
};

stepWidgets.dokumentacija = {
  render: key => pgShell(key, 'Provera dokumentacije i šablon', 'šest uslova recenzenta i generisan zapis', [
    ['select', 'primer', 'Izaberite primer izveštaja', [['potpun', 'Potpun i ponovljiv zapis'], ['preklapanje', 'Preklapanje optimizacije i testa'], ['skriveno', 'Kratak test i skriveni pokušaji']], 'potpun'],
    ['range', 'optEnd', 'Kraj optimizacije (godina)', 2019, 2023, 1, 2021, 'raw'],
    ['range', 'testStart', 'Početak testa (godina)', 2019, 2024, 1, 2022, 'raw'],
    ['range', 'barova', 'Dužina testa (broj barova)', 200, 1200, 100, 700, 'raw'],
    ['range', 'inst', 'Broj testiranih instrumenata', 1, 4, 1, 2, 'raw'],
    ['range', 'komb', 'Isprobanih kombinacija K', 1, 300, 1, 81, 'raw'],
    ['range', 'naloga', 'Broj naloga na testu', 5, 100, 1, 42, 'raw'],
    ['check', 'mape', 'Priložene 2D mape i sve kombinacije', true],
    ['check', 'kod', 'Zapisani izvor podataka, spred, seme i kod', true]
  ], `<div class="ta-readout" data-r></div>
     <p class="ta-feedback" data-f></p>
     <details><summary>Obavezna poglavlja dokumentacije</summary><ul class="pg-doc-outline">${pgDocItems.map(([t, d]) => `<li><strong>${esc(t)}</strong> — ${esc(d)}</li>`).join('')}</ul></details>
     <pre class="pg-template" data-template role="region" aria-label="Generisani šablon dokumentacije"></pre>
     <div class="ta-controls"><button type="button" class="secondary" data-copy>Kopirajte šablon</button></div>
     <p class="status" role="status" data-status></p>`),
  bind: key => {
    let preth = 'potpun';
    const root = byId('pg-' + key);
    const cleanup = pgWire(key, (r, s) => {
      if (s.primer !== preth) {
        preth = s.primer;
        const p = pgDocPresets[s.primer];
        if (p) {
          ['optEnd', 'testStart', 'barova', 'inst', 'komb', 'naloga'].forEach(k => { r.querySelector(`[data-k="${k}"]`).value = p[k]; });
          r.querySelector('[data-k="mape"]').checked = p.mape;
          r.querySelector('[data-k="kod"]').checked = p.kod;
          Object.assign(s, pgRead(r));
          r.querySelectorAll('[data-k]').forEach(el => {
            const out = el.closest('label')?.querySelector('output');
            if (out && el.type === 'range') out.textContent = pgFormat(Number(el.value), 'raw');
          });
        }
      }
      const okPodela = s.testStart > s.optEnd;
      const okBarovi = s.barova >= 500;
      const okInst = s.inst >= 2;
      const okNaloga = s.naloga >= 30;
      const okMape = Boolean(s.mape);
      const okKod = Boolean(s.kod);
      const proslo = [okPodela, okBarovi, okInst, okNaloga, okMape, okKod].filter(Boolean).length;
      const bonf = 0.05 / s.komb;
      const bonfTxt = bonf.toFixed(4).replace('.', ',');
      const padovi = [];
      if (!okPodela) padovi.push('podela perioda (test se preklapa sa optimizacijom)');
      if (!okBarovi) padovi.push(`dužina testa (${s.barova} je manje od 500 barova)`);
      if (!okInst) padovi.push('broj instrumenata (potrebna su najmanje dva)');
      if (!okNaloga) padovi.push(`broj naloga (${s.naloga} je premali uzorak za pouzdan zaključak)`);
      if (!okMape) padovi.push('nedostaju 2D mape i spisak svih isprobanih kombinacija');
      if (!okKod) padovi.push('nedostaju izvor podataka, spred, seme ili kod');

      r.querySelector('[data-r]').innerHTML = pgReadout([
        ['Spremnost dokumentacije', `${proslo} / 6`, proslo === 6 ? 'pos' : 'neg'],
        ['Podela perioda', okPodela ? 'Odvojeni' : 'Preklapanje', okPodela ? 'pos' : 'neg'],
        ['Dužina testa', `${s.barova} barova`, okBarovi ? 'pos' : 'neg'],
        ['Instrumenata', String(s.inst), okInst ? 'pos' : 'neg'],
        ['Naloga na testu', String(s.naloga), okNaloga ? 'pos' : 'neg'],
        ['Bonferonijev prag (α = 0,05)', bonfTxt]
      ]);
      r.querySelector('[data-f]').textContent = proslo === 6
        ? `Svih 6 uslova je ispunjeno. Pri ${s.komb} isprobanih kombinacija pojedinačna p-vrednost mora biti ispod ${bonfTxt} da bi rezultat bio značajan na nivou 5% posle Bonferonijeve korekcije.`
        : `Prolazi ${proslo} od 6 uslova. Potrebno je ispraviti sledeće — ${padovi.join('; ')}. Pri ${s.komb} kombinacija Bonferonijev prag iznosi ${bonfTxt}.`;

      const parovi = ['EUR/USD', 'USD/JPY', 'GBP/USD', 'AUD/USD'].slice(0, s.inst).join(', ');
      const ime = (pgDocPresets[s.primer] || pgDocPresets.potpun).ime;
      r.querySelector('[data-template]').textContent = `Dokumentacija strategije „${ime}“
Početni kapital 100.000 USD

1. Teorijske osnove
   Indikatori, obrasci i statistička merila sa formulama i izvorima.
2. Model
   2.1 Verbalni opis ulaza, izlaza, ograničenja jedne pozicije i fiksnog lota.
   2.2 Logički model BUY ⇔ (uslov 1) ∧ (uslov 2), izlaz ⇔ P/L ≥ TP ∨ P/L ≤ −SL.
   2.3 Dijagram toka usklađen sa kodom.
3. Optimizacija
   3.1 Parametri i mreža ukupno ${s.komb} kombinacija (Bonferonijev prag ${bonfTxt}).
   3.2 Podaci ${parovi}, optimizacioni period do kraja ${s.optEnd}. godine.
   3.3 Rezultati ${okMape ? '2D mape, 5 najboljih po profitu, PF i padu %, obrazloženje izbora sa platoa' : 'DOPUNITI 2D mape i sve isprobane kombinacije'}.
4. Testiranje
   4.1 Podaci ${parovi}, početak testa ${s.testStart}. (${okPodela ? 'posle optimizacije' : 'GREŠKA — PREKLAPANJE'}), dužina ${s.barova} barova.
   4.2 Rezultati ${s.naloga} naloga, grafik ulazaka i izlazaka, kriva stanja računa, izveštaj i ograničenja.
5. Kod strategije i ponovljivost
   ${okKod ? 'Priloženi kod, izvor podataka, kontrolni zbir, spred i seme generatora.' : 'DOPUNITI kod, izvor podataka, spred i seme.'}
6. Literatura
   Svi citirani izvori usklađeni sa tekstom.`;
    });
    root.querySelector('[data-copy]').addEventListener('click', async () => {
      const st = root.querySelector('[data-status]');
      try { await navigator.clipboard.writeText(root.querySelector('[data-template]').textContent); st.textContent = 'Šablon je kopiran.'; }
      catch { st.textContent = 'Kopiranje nije uspelo, pa označite tekst i kopirajte ga ručno.'; }
    });
    return cleanup;
  }
};

/* ===== Dopune ===== */
Object.assign(dopuna, {
  'p13-dokumentacija': {
    primer: {
      naslov: 'Preciznost opisa koja omogućava ponavljanje',
      koraci: [
        'U uvodu zapišite istraživačko pitanje, hipotezu i merilo po kome ćete zaključiti da li pravilo ima prednost.',
        'U delu o podacima navedite instrumente, tačne datume, vremensku zonu, izvor i postupak pretprocesiranja.',
        'Pravilo zapišite bez dvosmislenosti, pa umesto „otvori poziciju posle ponovnog testa“ napišite „ulaz na otvaranju narednog bara ako cena u roku od tri bara ponovo dotakne zonu i zatvori iznad nje“.',
        'U rezultatima prikažite merila za optimizaciju i test odvojeno, zajedno sa krivom kapitala, brojem naloga i analizom osetljivosti.',
        'U diskusiji otvoreno navedite ograničenja, rizike i konkretne korake za unapređenje.'
      ],
      zakljucak: 'Dobar zapis omogućava kolegi da bez dodatnih pitanja ponovi proračun i dobije iste naloge.'
    },
    citanje: [
      'Šest kartica iznad šablona prate ključne uslove recenzenta, od odvojenosti perioda i dužine testa do Bonferonijevog praga za broj isprobanih kombinacija.',
      'Kada promenite bilo koji klizač ili opciju, šablon ispod se odmah ažurira i označava stavke koje još treba dopuniti.',
      'Klikom na „Kopirajte šablon“ dobijate gotovu osnovu za sopstveni dokument.'
    ]
  }
});

/* ===== Slučajevi iz prakse ===== */
Object.assign(praksaSlucaj, {
  'p13-dokumentacija': {
    naslov: 'Test koji se preklapa sa optimizacijom',
    situacija: 'U izveštaju o testu optimizacija obuhvata period od 2019. do 2021, a test od 2021. do 2022, pa je 2021. godina uključena u oba perioda.',
    vizual: {
      tip: 'stubovi', jedinica: '% prinosa na testu',
      stavke: [
        {oznaka: 'Test sa preklapanjem 2021-2022', vrednost: 18, uloga: 'greska'},
        {oznaka: 'Odvojen test 2022', vrednost: 4, uloga: 'ispravno'}
      ],
      opis: 'Preklapanje perioda prenosi deo prilagođavanja iz optimizacije u rezultat testa.'
    },
    greska: {naslov: 'Nejasno razdvojeni periodi', tekst: 'Deo testa je već korišćen za izbor parametara, pa prikazani prinos od 18% više nije nezavisna provera.'},
    ispravno: {naslov: 'Jasno zapisani i odvojeni periodi', tekst: 'U dokumentaciji se navode tačni datumi oba perioda, test počinje tek posle kraja optimizacije, a parametri ostaju zamrznuti.'},
    pouka: 'Dokumentacija mora omogućiti čitaocu da proveri da li je test zaista bio nezavisan.'
  }
});
Object.assign(praksaSlucaj2, {
  'p13-dokumentacija': {
    naslov: 'Izveštaj bez broja naloga i spreda',
    situacija: 'Student prijavljuje profitni faktor 2,8 iz testa bez spreda na samo 12 naloga, dok realan test sa spredom na 80 naloga daje 1,1.',
    vizual: {
      tip: 'stubovi', jedinica: 'profitni faktor',
      stavke: [
        {oznaka: '12 naloga bez spreda', vrednost: 2.8, uloga: 'greska'},
        {oznaka: '80 naloga sa spredom', vrednost: 1.1, uloga: 'ispravno'}
      ],
      opis: 'Bez broja naloga i uračunatog spreda zbirno merilo deluje znatno ubedljivije nego što jeste.'
    },
    greska: {naslov: 'Izostavljanje uslova izvršenja', tekst: 'Čitalac ne vidi ni veličinu uzorka ni trošak spreda, pa profitni faktor od 2,8 tumači kao stabilnu prednost.'},
    ispravno: {naslov: 'Potpun prikaz uzorka i troškova', tekst: 'Uz svako merilo stoje broj naloga, period testa, spred i model izvršenja, pa se odmah vidi stvarna snaga dokaza.'},
    pouka: 'Zbirni pokazatelj bez broja naloga i troškova nema upotrebnu vrednost.'
  }
});
Object.assign(praksaTok, {
  'p13-dokumentacija': [
    {i: 1, naslov: 'Preklapanje', tekst: 'Test koji delimično koristi podatke iz optimizacije pokazuje prinos od 18%.'},
    {i: 2, naslov: 'Odvojen test', tekst: 'Test samo na 2022. godini pokazuje 4%, pa u izveštaju uvek navedite tačne datume oba perioda.'}
  ]
});
spojiTok();
