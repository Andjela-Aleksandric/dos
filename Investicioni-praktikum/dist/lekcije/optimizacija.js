/* Sadržaj lekcije koji se učitava tek kad se ona otvori: koraci, simulacije, dopune i slučajevi iz prakse. */
Object.assign(koraci, {
  'p12-trenddoji': {
    context: [
      'Strategija „Trend i doji“ spaja elemente iz cele druge polovine kursa. Pokretni prosek određuje smer trenda, doji ukazuje na moguće slabljenje kretanja, a pozicija se otvara suprotno trendu i zatvara na unapred zadatom cilju (TP) ili stopu (SL).',
      'Kroz ovu celinu prolazite ceo put jedne strategije, od preciznog opisa i logičkog modela do podele na optimizacioni i test period, kao obrazac koji možete primeniti na sopstveni rad.',
      'Dva pojma trebaju vam odmah. Optimizacija je isprobavanje različitih vrednosti parametara da bi se našle one sa najboljim rezultatom na jednom delu podataka. Test je kasniji deo podataka koji pri tom izboru niste gledali, pa na njemu proveravate da li pravilo i dalje radi. Oba pojma detaljno obrađuje sledeći deo.'
    ],
    theory: [
      'Strategija koristi prost pokretni prosek perioda n nad cenama otvaranja. Ako je SMA tekućeg bara manji od SMA pre pet barova, trend je silazni, a ako je veći, uzlazni. Kada se na prethodnom završenom baru pojavi doji sa tolerancijom x u pipsima, smatra se da je trend posustao i otvara se pozicija suprotna trendu, dakle BUY posle silaznog i SELL posle uzlaznog trenda.',
      'Istovremeno je otvorena najviše jedna pozicija, sa fiksnim obimom od jednog lota i fiksnim nivoima TP i SL u pipsima. Novi signali se zanemaruju dok je pozicija otvorena, a pozicija koja ostane otvorena na poslednjem baru zatvara se po modelovanoj kotaciji tog zatvaranja.',
      'Strategija ima četiri parametra, period proseka n, toleranciju doji sveće x, cilj TP i stop SL. U izvornom testu na paru EUR/USD i okviru M15 tokom 18 meseci pretraživani su intervali za x od 0 do 10 sa korakom 1, za n od 10 do 20 sa korakom 1, za TP od 400 do 1000 sa korakom 50 i za SL od −400 do −1000 sa korakom 50 u poenima platforme. Puna mreža ima 13 · 13 · 11 · 11 = 20.449 kombinacija, a genetska pretraga je pronašla 253 profitabilne kombinacije.',
      'Najbolje kombinacije u izvornom testu imale su TP = 500 i x = 0 („pravi“ doji), uz profitni faktor između 3 i 4,2, ali na svega 24 naloga. Mali broj naloga i hiljade isprobanih kombinacija znače da je deo rezultata verovatno slučajan, pa se podaci dele na optimizacioni period, na kome se biraju parametri, i kasniji test period, na kome se izabrani parametri proveravaju bez izmene.',
      'Pad rezultata sa optimizacionog na test period meri se degradacijom, kao 1 − rezultat_test / rezultat_opt. Slabiji test može nastati zbog preprilagođavanja, ali i zbog promene tržišnog režima, pa degradaciju uvek čitate uz jednostavan reper na istom periodu.'
    ],
    formulas: [
      ['Uslov za BUY', 'SMA_n(0) < SMA_n(5)  ∧  |O₁ − C₁| / pip ≤ x'],
      ['Uslov za SELL', 'SMA_n(0) > SMA_n(5)  ∧  |O₁ − C₁| / pip ≤ x'],
      ['Izlaz iz pozicije', 'P/L u pipsima ≥ TP  ∨  P/L u pipsima ≤ −SL'],
      ['Degradacija', '1 − rezultat_test / rezultat_opt']
    ],
    exampleIntro: ['Pratimo jedan kupovni nalog strategije „Trend i doji“ na paru EUR/USD sa parametrima n = 11, x = 0,5 pipsa, TP = 50 pipsa i SL = 45 pipsa.'],
    guided: [
      ['Odredite smer trenda.', 'SMA(11) nad cenama otvaranja iznosi 1,08420 na tekućem baru, a 1,08510 pet barova ranije. Pošto je prosek pao, trend je silazni.'],
      ['Proverite prethodnu sveću.', 'Prethodni završeni bar ima O = 1,08395 i C = 1,08399, pa telo iznosi 0,4 pipsa. To je manje od granice x = 0,5 pipsa, pa je uslov za doji ispunjen.'],
      ['Otvorite poziciju.', 'Posle silaznog trenda i dojija otvara se BUY nalog na otvaranju tekućeg bara po Ask ceni, odnosno po Open uvećanom za spred.'],
      ['Postavite izlazne nivoe.', 'TP stoji 50 pipsa iznad ulaza, a SL 45 pipsa ispod. Pozicija ostaje otvorena dok se jedan od ta dva nivoa ne dodirne, a novi signali u međuvremenu se zanemaruju.'],
      ['Proverite na test periodu.', 'Kada se parametri izaberu na optimizacionom periodu, zamrzavaju se i bez izmene puštaju na kasniji test period. Veliki pad rezultata na testu znak je da je pravilo pratilo šum.']
    ],
    experiment: [
      'Prikaz radi na simuliranim cenama koje liče na EUR/USD, pa dobijeni profit ne govori ništa o stvarnom tržištu. Ostavite podrazumevane parametre (n = 11, x = 0,5, TP = 50, SL = 45, spred 1,3 i granica na baru 1000) i zapišite broj naloga, profit i profitni faktor na optimizaciji i na testu. Zatim promenite samo period SMA na n = 10, pa na n = 12, i zapišite koliko se menja profit na optimizaciji pri pomeraju od samo jednog bara.'
    ],
    practice: [
      'Moguća unapređenja ove strategije obuhvataju filter volatilnosti pomoću ATR-a, potvrdu sledećom svećom, izlaz na suprotan signal, određivanje veličine pozicije prema procentu rizika i proveru na više valutnih parova. Primer ispod pokazuje zašto rezultat sa treninga ne sme služiti kao očekivanje buduće zarade.'
    ]
  },
  'termin-12': {
    context: [
      'U lekciji o testiranju Bollinger trake su koristile parametre iz literature, prozor od 20 dana i dve standardne devijacije. Na treningu SPY od 2016. do 2021. to pravilo ima Šarpov racio 0,24, a pretraga mreže od 77 kombinacija nalazi prozor 15 i širinu 2,0 sa Šarpovim raciom 0,44.',
      'Pitanje je da li je pronađena kombinacija zaista bolje pravilo ili je samo najveća od 77 slučajnih procena. Zato izbor parametara posmatramo kao učenje modela, uz strogu podelu na trening i izdvojeni test.'
    ],
    theory: [
      'Parametri strategije čine vektor θ, za Bollinger trake par (n, k), a funkcija cilja (objective function) meri kvalitet pravila na izabranom skupu dana T. U vežbi za termin 12 funkcija cilja je Šarpov racio dnevnih prinosa posle troškova, uz bezrizičnu stopu nula.',
      'Pretraga po mreži (grid search) računa funkciju cilja za svaku kombinaciju iz konačnog skupa Θ i bira onu sa najvećom ocenom na treningu. Za prozor od 10 do 60 dana sa korakom 5 i širinu k od 1 do 2,5 sa korakom 0,25 mreža ima 11 · 7 = 77 kombinacija. Izabrana kombinacija θ* zatim se jednom ocenjuje na test periodu.',
      'Indikatori se smeju računati na celoj seriji, jer u svakom danu koriste samo dotadašnje cene. Prvi dani testa iz januara 2022. koriste kraj 2021. za pokretni prosek, a ti podaci su u januaru 2022. već bili poznati. Curenje nastaje tek kada rezultati iz test perioda utiču na izbor parametara.',
      'Procena Šarpovog racija na Y godina podataka je slučajna veličina sa standardnom greškom približno √((1 + S² / 2) / Y), što je za šest godina treninga oko 0,4. Kada birate najveću od K procena pravila bez stvarne prednosti, očekivani maksimum raste sa brojem pokušaja, približno kao √(2 ln K) za nezavisna pravila. Susedna polja mape nisu nezavisna, ali pristrasnost izbora i dalje raste sa veličinom mreže.',
      'Test se gleda jednom. Ako posle pogleda na test promenite mrežu, merilo ili period, test je postao deo treninga, pa za poštenu ocenu morate izdvojiti novi, kasniji period.'
    ],
    formulas: [
      ['Broj kombinacija', 'K = Π kᵢ', 'kᵢ je broj vrednosti i-tog parametra'],
      ['Funkcija cilja', 'Ŝ(θ; T) = √252 · r̄(θ; T) / s(θ; T)', 'Šarpov racio na skupu dana T'],
      ['Izbor i pošten test', 'θ* = argmax Ŝ(θ; trening),   ocena = Ŝ(θ*; test)'],
      ['Standardna greška Šarpa', 'σ(Ŝ) ≈ √((1 + S² / 2) / Y)', 'Y je broj godina u uzorku']
    ],
    exampleIntro: ['Pratimo pretragu mreže od 77 kombinacija Bollinger traka na SPY, sa treningom od 2016. do 2021. i testom od 2022. do 29. novembra 2024.'],
    guided: [
      ['Zadajte mrežu i funkciju cilja.', 'Prozor n ide od 10 do 60 sa korakom 5, a širina k od 1 do 2,5 sa korakom 0,25. Funkcija cilja je Šarpov racio na treningu uz trošak od 0,1% po promeni.'],
      ['Izaberite najbolju kombinaciju na treningu.', 'Mreža na treningu bira n = 15 i k = 2,0 sa Šarpovim raciom 0,44, iznad kombinacije 20 i 2,0 iz literature koja ima 0,24.'],
      ['Proverite oblik mape oko izbora.', 'Uglačana mapa 3 × 3 pokazuje da je najširi plato kod n = 35 i k = 1,0, daleko od izabranog polja 15 i 2,0.'],
      ['Zamrznite izbor i ocenite na testu.', 'Na testu kombinacija 15 i 2,0 daje Šarpov racio 0,82, dok 20 i 2,0 daje 0,71, a kupi i drži 0,63.'],
      ['Proverite da li trening zaista rangira mrežu.', 'Spirmanova korelacija rangova svih 77 polja između treninga i testa iznosi samo 0,20. Jedan dobar test zato nije dokaz da pretraga pouzdano bira parametre.']
    ],
    experiment: [
      'U prvoj mapi uporedite najbolju ćeliju na treningu (15 i 2,0) sa središtem platoa na uglačanoj mapi (35 i 1,0). U drugom prikazu za širinu k = 2,0 uporedite koji prozor n pobeđuje na treningu, a koji na testu. U trećem prikazu povećajte broj isprobanih pravila K sa 1 na 100 pri pravom Šarpovom raciju 0 i zapišite koliko poraste očekivani maksimum na treningu.'
    ],
    practice: [
      'Pretraga po mreži je standardni prvi korak u kvantitativnim istraživanjima i u izboru hiperparametara modela mašinskog učenja. Primer ispod pokazuje zašto ni dobar rezultat izabrane ćelije na jednom test periodu nije dovoljan dokaz kada je veza rangova slaba.'
    ]
  },
  'v10-optimizacija2d': {
    context: [
      'Kada optimizujete dva parametra istovremeno, pojedinačne tabele lako sakriju oblik prostora rezultata. Dvodimenzionalna toplotna mapa prikazuje svaku kombinaciju kao jedno polje, pa se odmah vidi da li je dobar rezultat okružen dobrim susedima ili stoji sam.',
      'Postupak je isti na svakoj platformi za trgovanje i u Pythonu, pa u ovoj celini vežbate čitanje mape, izbor platoa i proveru na zamrznutom testu.'
    ],
    theory: [
      'Optimizacija sistematski pretražuje zadate intervale i korake dva parametra. Za 9 vrednosti cilja TP i 9 vrednosti stopa SL, od 20 do 100 pipsa sa korakom 10, dobija se 9 · 9 = 81 backtest na optimizacionom periodu. Kriterijum izbora bira se unapred, a može biti profit, profitni faktor, najveći pad ili broj naloga.',
      'Dobra kombinacija je ona čiji su i susedi dobri, takozvani plato, a ne izolovan vrh okružen lošim rezultatima. Izolovan vrh je najčešće posledica šuma, jer će i mala promena volatilnosti na novim podacima pomeriti tržište iz te jedne ćelije.',
      'Jednostavna mera robusnosti je prosek rezultata u 3 × 3 okolini izabranog polja. Uz robusnost obavezno proveravate i broj naloga, jer visok profitni faktor na desetak naloga nosi veliku nesigurnost.',
      'Različiti kriterijumi nagrađuju različite osobine. Kriterijum profita može izabrati oblast sa velikim padovima, kriterijum najmanjeg pada oblast sa veoma malo naloga, a kriterijum broja naloga uske nivoe TP i SL koji gomilaju troškove spreda.'
    ],
    formulas: [
      ['Veličina 2D mreže', 'K = k₁ · k₂', 'za po 9 vrednosti TP i SL ukupno 81 kombinacija'],
      ['Stabilnost izbora', 'R̄ᵢⱼ = prosek rezultata u 3 × 3 okolini ćelije (i, j)'],
      ['Višekriterijumski uslov', 'PF ≥ prag  ∧  broj naloga ≥ minimum']
    ],
    exampleIntro: ['Pratimo postupak optimizacije dva parametra bez curenja informacija kroz četiri koraka.'],
    guided: [
      ['Podelite podatke pre pretrage.', 'Barovi od 1 do 1000 služe za optimizaciju, a barovi od 1001 do 1500 ostaju sakriveni za test. Test se ne otvara dok izbor nije završen.'],
      ['Pregledajte celu 2D mapu.', 'Za fiksne vrednosti n = 11 i x = 0,5 računate svih 81 kombinacija TP i SL od 20 do 100 pipsa sa korakom 10.'],
      ['Uporedite vrh i okolinu.', 'Uz profit izabranog polja odmah čitate i prosek profita 3 × 3 suseda, kao i broj naloga na optimizacionom periodu.'],
      ['Zamrznite izbor i pokrenite test.', 'Tek pošto ste zapisali izbor i obrazloženje, otkrivate rezultat na barovima od 1001 do 1500. Veliki pad rezultata pokazuje da je izbor bio prilagođen šumu.']
    ],
    experiment: [
      'Mapa radi na simuliranim cenama koje liče na EUR/USD, pa služi za vežbanje postupka, a ne za zaključke o tržištu. Ostavite n = 11 i x = 0,5 i kriterijum „Profit“. Zapišite koje polje TP i SL ima najveći profit na optimizaciji, koliki je prosek profita njegovih 3 × 3 suseda, a zatim zamrznite izbor, otkrijte test i zapišite profit na testu. Na kraju prebacite kriterijum na „Broj naloga“ i proverite da li se najbolja ćelija pomera u drugi ugao mape.'
    ],
    practice: [
      'U praksi se 2D mape koriste za proveru osetljivosti svake strategije, a zatim se isti izbor proverava kroz walk-forward pomeranje prozora. Primer ispod pokazuje kako se izolovani vrh raspada na testu, dok središte platoa čuva veći deo rezultata.'
    ]
  },
  '2-4/c3': {
    context: [
      'Kombinacija 15 i 2,0 za Bollinger trake izabrana na treningu SPY dala je na testu Šarpov racio 0,82, više i od parametara iz knjige i od kupi i drži. Pitanje je da li je optimizacija zaista pomogla ili je to ishod jedne podele koji se ne bi ponovio da je test počeo godinu ranije.',
      'Kada prostor parametara postane prevelik za punu mrežu, prelazimo na genetski algoritam, a zatim izbor proveravamo sa pet nezavisnih provera, uključujući walk-forward proveru kroz vreme i potpun zapis eksperimenta.'
    ],
    theory: [
      'MACD ima tri parametra, brzi, spori i signalni prosek. Za brzi od 2 do 30, spori od 10 do 100 i signalni od 2 do 30 puna mreža ima 29 · 91 · 29 = 76.531 kombinaciju. Genetski algoritam taj prostor pretražuje populacijom od N jedinki kroz G generacija, tako što zadržava bolju polovinu, ukršta roditelje i mutira parametre sa verovatnoćom p_m. Posle G generacija obavi najviše N · G pokretanja, u svesci 20 · 15 = 300.',
      'Bajesova optimizacija, na primer u biblioteci Optuna, pamti sve dotadašnje pokušaje i naredni bira tamo gde očekuje dobar rezultat ili veliku neizvesnost. Svi algoritmi pretrage rade isključivo na treningu i svi nose pristrasnost izbora koja raste sa brojem evaluacija.',
      'Da bismo proverili da li optimizacija zaista pomaže, koristimo pet provera. Poredimo pad na testu sa fiksnim parametrima iz literature, merimo rang izabrane kombinacije na testu, računamo Spirmanovu korelaciju rangova između treninga i testa, proveravamo da li je izbor na platou i pokrećemo walk-forward proveru.',
      'Walk-forward provera ponavlja podelu svake godine. Za svaku test godinu y parametri se biraju na L prethodnih godina, a zatim se godinom y trguje tim parametrima bez ikakvog znanja o budućnosti. Spojena serija poredi se sa fiksnim parametrima iz literature na istim godinama.',
      'Ponovljivost zahteva da drugi istraživač sa istim podacima i kodom dobije iste brojeve. Zbog toga zapis eksperimenta obavezno sadrži izvor i verziju podataka sa kontrolnim zbirom, datume podele, troškove, model izvršenja, broj svih isprobanih varijanti i seme generatora slučajnih brojeva.'
    ],
    formulas: [
      ['Spirmanova korelacija', 'ρ_S = 1 − 6 Σ (Rᵢ − Qᵢ)² / (m (m² − 1))', 'veza rangova na treningu i testu'],
      ['Walk-forward izbor', 'θ*_y = argmax Ŝ(θ; [y − L, y − 1])', 'izbor na L prethodnih godina'],
      ['Bonferonijeva korekcija', 'α_pojedinačno = α / K', 'za K isprobanih varijanti']
    ],
    table: {
      headers: ['Provera na SPY (Bollinger)', 'Rezultat', 'Optimizacija ima smisla'],
      rows: [
        ['Pad na testu i poređenje sa knjigom', '15 / 2,0 daje 0,44 na treningu i 0,82 na testu, a 20 / 2,0 daje 0,71 na testu', 'da'],
        ['Mesto na testu', 'bolja od 89,6% od 77 kombinacija', 'da'],
        ['Spirmanova korelacija ranga', '0,20 za svih 77 polja', 'ne'],
        ['Plato ili usamljeni vrh', 'plato je u 35 / 1,0, daleko od 15 / 2,0', 'ne'],
        ['Walk-forward (prozor 3 god.)', 'Šarpov racio 0,06 naspram 0,40 za uvek 20 / 2,0', 'ne']
      ]
    },
    exampleIntro: ['Pratimo kako pet provera na SPY za Bollinger trake vodi do konačne odluke o izboru parametara.'],
    guided: [
      ['Izmerite rezultat izabrane kombinacije.', 'Kombinacija 15 i 2,0 na testu daje 0,82 i bolja je od 89,6% mreže, pa prve dve provere deluju ohrabrujuće.'],
      ['Proverite ceo poredak na mapi.', 'Spirmanova korelacija rangova između treninga i testa je samo 0,20, što znači da trening slabo predviđa koje će polje biti dobro na testu.'],
      ['Proverite da li je izbor na platou.', 'Najširi plato na uglačanoj mapi nalazi se u 35 i 1,0, daleko od 15 i 2,0.'],
      ['Pokrenite walk-forward proveru.', 'Ponovljeni godišnji izbor na trogodišnjem prozoru daje Šarpov racio od samo 0,06, znatno ispod fiksnih parametara 20 i 2,0 iz literature.'],
      ['Donesite zaključak.', 'Tri od pet provera ne podržavaju optimizaciju. Pošten zaključak je zadržati parametre iz literature i zabeležiti svih 77 isprobanih kombinacija.']
    ],
    experiment: [
      'U prikazu genetskog algoritma ostavite podrazumevanu populaciju i generacije, promenite seme na 1, 2 i 3 i zapišite izabrane MACD parametre i njihov Šarpov racio na treningu. Zatim u walk-forward prikazu uporedite Šarpov racio ponovljene pretrage sa fiksnim parametrima 20 i 2,0 za dužine prozora od 1, 2 i 3 godine.',
      'Genetski algoritam u ovom prikazu radi na sintetičkoj seriji, na kojoj rezultat na testu može biti i bolji nego na treningu. Sveska za termin 12 radi na stvarnim cenama SPY i tamo parametri 9, 99 i 30 daju 1,11 na treningu i 0,67 na testu. Oba ishoda su moguća, pa zaključak ne donosite iz jednog testa.'
    ],
    practice: [
      'U investicionim fondovima i u akademskim radovima ponovljivost je preduslov za prihvatanje strategije. Tim za upravljanje rizikom ponavlja test sa istim podacima, kodom i semenom, a izveštaj koji skriva broj isprobanih varijanti odbacuje se kao pristrasan.'
    ]
  }
});

/* ===== Simulacije ===== */

/* P12 · Strategija „Trend i doji” sa podelom na optimizaciju i test */
const pgTDRows = pgForexSeries(2024, 1500, {vol: 0.0009, dojiRate: 0.06});
stepWidgets.trenddoji = {
  render: key => pgShell(key, 'Strategija „Trend i doji”', 'simulirane cene, optimizacioni i test period', [
    ['range', 'n', 'Period SMA n (nad cenama otvaranja)', 5, 30, 1, 11, 'raw'],
    ['range', 'x', 'Doji tolerancija x, pips', 0, 4, 0.5, 0.5, 'raw'],
    ['range', 'tp', 'Take profit, pips', 10, 100, 5, 50, 'raw'],
    ['range', 'sl', 'Stop loss, pips', 10, 100, 5, 45, 'raw'],
    ['range', 'spread', 'Spred, pips', 0, 3, 0.1, 1.3, 'raw'],
    ['range', 'split', 'Kraj optimizacionog perioda (bar)', 600, 1300, 50, 1000, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Kumulativni rezultat strategije na optimizacionom i test periodu"></canvas>
     ${pgLegend([['Kumulativni rezultat, pips', pgPalette.a], ['Optimizacioni period (osenčeno)', 'rgba(14,219,172,.35)'], ['Cena u pozadini (skalirano)', '#cfdbe4']])}
     <div class="table-wrap" data-t></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const cfg = {rule: 'trenddoji', n: s.n, x: s.x, tp: s.tp, sl: s.sl, spread: s.spread};
    const tr = pgRunStrategy(pgTDRows, cfg, 0, s.split), te = pgRunStrategy(pgTDRows, cfg, s.split, pgTDRows.length);
    const trEnd = tr.equity[s.split - 1] ?? 0;
    const eq = pgTDRows.map((_, i) => i < s.split ? tr.equity[i] : (te.equity[i] ?? 0) + trEnd);
    const price = pgTDRows.map(r => r[3]), pmin = Math.min(...price), pmax = Math.max(...price), emin = Math.min(...eq.filter(Number.isFinite)), emax = Math.max(...eq.filter(Number.isFinite));
    const pScaled = price.map(p => emin + (p - pmin) / (pmax - pmin) * ((emax - emin) || 1));
    pgChart(root.querySelector('[data-c]'), {height: 300, n: pgTDRows.length, shade: {from: 0, to: s.split - 1}, panels: [{label: 'Kumulativno, pips', lines: [{values: pScaled, color: '#cfdbe4', width: 1, name: 'Cena (skalirano)'}, {values: eq, color: pgPalette.a, width: 2, name: 'Kumulativno, pips'}], hlines: [{y: 0}]}]});
    const a = pgMetrics(tr.trades), b = pgMetrics(te.trades);
    const row = (name, m) => `<tr><th scope="row">${name}</th><td>${m.n}</td><td>${num(Math.round(m.net))}</td><td>${pgPF(m.pf)}</td><td>${pgPct(m.win, 0)}</td><td>${pgPct(m.mddPct, 2)}</td></tr>`;
    root.querySelector('[data-t]').innerHTML = `<table><thead><tr><th scope="col">Period</th><th scope="col">Naloga</th><th scope="col">Profit, USD (1 lot)</th><th scope="col">Profitni faktor</th><th scope="col">Uspešnost</th><th scope="col">Drawdown %</th></tr></thead><tbody>${row('Optimizacija (1-' + s.split + ')', a)}${row('Test (' + (s.split + 1) + '-' + pgTDRows.length + ')', b)}</tbody></table>`;
    root.querySelector('[data-f]').textContent = (a.n < 30 || b.n < 30 ? 'U jednom od perioda ima manje od 30 naloga, pa je rezultat pod snažnim uticajem slučaja. ' : '') +
      `BUY pozicija se otvara kada je SMA(${s.n}) nad otvaranjima tekućeg bara manji od SMA pre 5 barova i kada je prethodni bar doji sa tolerancijom od ${pgFix(s.x, 1)} pipsa, dok je pravilo za SELL simetrično. Strategija drži najviše jednu poziciju od 1 lota, odnosno 10 USD po pipsu, izlazi na TP ili SL i zatvara preostalu poziciju na kraju prozora.`;
  })
};

/* V10 · Optimizacija dva parametra i provera na testu */
stepWidgets.optimizacija2d = {
  render: key => `<section class="ta-lab pg-lab" id="pg-${key}">
    <div class="ta-heading"><h3>Mapa optimizacije TP × SL</h3><span>simulirane cene, optimizacija bez curenja</span></div>
    <div class="pg-controls">${[['select', 'metric', 'Kriterijum', [['net', 'Profit'], ['pf', 'Profitni faktor'], ['dd', 'Drawdown % (manje je bolje)'], ['n', 'Broj naloga']], 'net'], ['range', 'n', 'SMA period n (fiksno)', 5, 30, 1, 11, 'raw'], ['range', 'x', 'Doji tolerancija x (fiksno)', 0, 4, 0.5, 0.5, 'raw']].map(pgControl).join('')}</div>
    <p class="micro">Kliknite polje da izaberete kombinaciju. Mreža obuhvata TP i SL od 20 do 100 pipsa sa korakom 10 (9 × 9 = 81 backtest) na optimizacionom periodu od bara 1 do bara 1000.</p>
    <div class="pg-heatwrap"><div class="pg-heat" data-heat role="grid" aria-label="Rezultati optimizacije TP i SL"></div></div>
    <div class="ta-controls"><button type="button" class="cta" data-reveal>Zamrznite izbor i pokrenite test</button></div>
    <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>
  </section>`,
  bind: key => {
    const vals = [20, 30, 40, 50, 60, 70, 80, 90, 100];
    let pick = null, revealed = false, cache = null;
    const root = byId('pg-' + key);
    const compute = s => {
      const sig = s.n + '/' + s.x;
      if (cache?.sig === sig) return cache;
      const grid = vals.map(sl => vals.map(tp => {
        const cfg = {rule: 'trenddoji', n: s.n, x: s.x, tp, sl, spread: 1.3};
        return {tp, sl, train: pgMetrics(pgRunStrategy(pgTDRows, cfg, 0, 1000).trades), test: null, cfg};
      }));
      cache = {sig, grid}; return cache;
    };
    const metricOf = (m, k) => k === 'net' ? m.net : k === 'pf' ? (m.pf === Infinity ? 5 : m.pf) : k === 'dd' ? m.mddPct * 100 : m.n;
    const cleanup = pgWire(key, (r, s) => {
      const {grid} = compute(s);
      const flat = grid.flat().map(c => metricOf(c.train, s.metric)).filter(Number.isFinite);
      const mn = Math.min(...flat), mx = Math.max(...flat);
      const best = grid.flat().reduce((a, c) => { const v = metricOf(c.train, s.metric); return (s.metric === 'dd' ? v < a.v : v > a.v) ? {v, c} : a; }, {v: s.metric === 'dd' ? Infinity : -Infinity, c: null}).c;
      r.querySelector('[data-heat]').innerHTML = `<div class="pg-heat-corner">SL ↓ / TP →</div>${vals.map(v => `<div class="pg-heat-h">${v}</div>`).join('')}${grid.map((rowCells, i) => `<div class="pg-heat-h">${vals[i]}</div>${rowCells.map((c, j) => {
        const v = metricOf(c.train, s.metric);
        const sel = pick && pick[0] === i && pick[1] === j;
        return `<button type="button" class="pg-cell${sel ? ' sel' : ''}${c === best ? ' best' : ''}" data-cell="${i},${j}" style="background:${pgHeat(v, mn, mx, s.metric === 'dd')}" title="TP ${c.tp}, SL ${c.sl}, vrednost ${pgFix(v, 2)}">${s.metric === 'net' ? pgFix(v / 1000, 1) + 'k' : pgFix(v, s.metric === 'n' ? 0 : 1)}</button>`;
      }).join('')}`).join('')}`;
      r.querySelectorAll('[data-cell]').forEach(b => b.addEventListener('click', () => {
        if (revealed) return;
        pick = b.dataset.cell.split(',').map(Number); r.querySelector('[data-k="metric"]').dispatchEvent(new Event('input'));
      }));
      const chosen = pick ? grid[pick[0]][pick[1]] : best;
      const neigh = []; const [pi, pj] = pick || [grid.findIndex(rw => rw.includes(best)), grid.find(rw => rw.includes(best)).indexOf(best)];
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = grid[pi + a]?.[pj + b]; if (c) neigh.push(c.train.net); }
      const items = [['Izabrano', 'TP ' + chosen.tp + ' / SL ' + chosen.sl], ['Profit na optimizaciji', num(Math.round(chosen.train.net)) + ' USD'], ['PF na optimizaciji', pgPF(chosen.train.pf)], ['Naloga', String(chosen.train.n)], ['Prosek profita 3×3 suseda', num(Math.round(pgMean(neigh))) + ' USD']];
      if (revealed) {
        chosen.test = chosen.test || pgMetrics(pgRunStrategy(pgTDRows, chosen.cfg, 1000, pgTDRows.length).trades);
        items.push(['Profit na testu', num(Math.round(chosen.test.net)) + ' USD', chosen.test.net < 0 ? 'neg' : 'pos'], ['PF na testu', pgPF(chosen.test.pf)], ['Naloga na testu', String(chosen.test.n)]);
      }
      r.querySelector('[data-read]').innerHTML = pgReadout(items);
      const profitable = grid.flat().filter(c => c.train.net > 0).length;
      r.querySelector('[data-f]').textContent = revealed
        ? 'Test je otkriven za unapred zamrznutu kombinaciju. Ako je pad rezultata sa optimizacionog na test period veliki, izbor je verovatno prilagođen šumu. Za novi izbor promenite n ili x, imajući na umu da je ovaj test period time već iskorišćen.'
        : `${profitable} od 81 kombinacija je profitabilno na optimizacionom periodu. Kada isprobamo mnogo kombinacija, najbolja će izgledati dobro i slučajno. Birajte polje okruženo dobrim susedima (stabilan plato), a ne izolovan vrh.`;
    });
    root.querySelector('[data-reveal]').addEventListener('click', e => {
      revealed = !revealed; e.currentTarget.textContent = revealed ? 'Novi izbor (sakrijte test)' : 'Zamrznite izbor i pokrenite test';
      root.querySelector('[data-k="metric"]').dispatchEvent(new Event('input'));
    });
    root.querySelector('[data-k="n"]').addEventListener('input', () => { revealed = false; pick = null; root.querySelector('[data-reveal]').textContent = 'Zamrznite izbor i pokrenite test'; });
    root.querySelector('[data-k="x"]').addEventListener('input', () => { revealed = false; pick = null; root.querySelector('[data-reveal]').textContent = 'Zamrznite izbor i pokrenite test'; });
    return cleanup;
  }
};

/* Delovi 2 i 4. Prikazi sa SPY podacima iz lekcija-optimizacija.js */
const optFig = (ime, id) => ({
  render: () => lk.figure(window.lekcijaOptimizacija.specs[ime]),
  bind: () => { const c = lk.bind(id); lk.renderTex(byId('fig-' + id)); return c; }
});
stepWidgets.opMapa = optFig('fig1', 'op-mapa');
stepWidgets.opProzor = optFig('fig2', 'op-prozor');
stepWidgets.opSreca = optFig('fig3', 'op-sreca');
stepWidgets.opGenetski = optFig('fig4', 'op-genetski');
stepWidgets.opWf = optFig('fig5', 'op-wf');

/* ===== Dopune ===== */
Object.assign(dopuna, {
  'p12-trenddoji': {
    primer: {
      naslov: 'Degradacija na SPY u svesci za termin 12',
      uvod: 'Isti postupak sveska za termin 12 primenjuje na MACD pravilo za SPY, sa treningom od 2016. do 2021. i testom od 2022.',
      koraci: [
        'Genetski algoritam na treningu bira parametre 9, 99 i 30 sa Šarpovim raciom 1,11.',
        'Na testu isti parametri daju 0,67, pa degradacija iznosi 1 − 0,67 / 1,11 ≈ 40%.',
        'Kupi i drži na istim periodima pada sa 0,98 na 0,63, odnosno za oko 35%, pa veći deo pada potiče od slabije 2022. godine, a ne od optimizacije.',
        'MACD sa uobičajenim parametrima 12, 26 i 9 pada sa 0,87 na 0,37, za oko 58%.'
      ],
      zakljucak: 'Degradaciju čitajte samo uz reper na istom periodu, jer i strategija bez optimizacije može izgubiti veći deo rezultata kada se tržište promeni.'
    },
    citanje: [
      'Grafikon prikazuje kumulativni rezultat u pipsima, a osenčeni deo je optimizacioni period. Cena u pozadini je skalirana radi orijentacije.',
      'Tabela poredi optimizacioni i test period po broju naloga, profitu, profitnom faktoru, uspešnosti i padu.',
      'Pomerajte kraj optimizacionog perioda i pratite koliko se menja rezultat na testu. Ako je jako osetljiv, strategija nije stabilna.'
    ]
  },
  'termin-12': {
    primer: {
      naslov: 'Koliko kombinacija je previše',
      koraci: [
        'Prozor Bollinger traka ima 4 vrednosti (10, 15, 20, 30), a koeficijent k takođe 4, pa mreža ima 16 kombinacija.',
        'Ako nijedna kombinacija nema stvarnu prednost, očekivani maksimum od 16 slučajnih rezultata je oko 1,8 standardnih devijacija iznad proseka, a kod mreže od 100 kombinacija oko 2,5.',
        'Najbolja kombinacija će zato izgledati ubedljivo na treningu, iako je očekivani rezultat na testu jednak nuli.',
        'Ako je rezultat izabrane kombinacije na testu blizu proseka mreže, u tom periodu nema jasne prednosti odabira.'
      ],
      zakljucak: 'Što je mreža veća, to viši rezultat na treningu može nastati čistim slučajem.'
    },
    citanje: [
      'Prvi prikaz je toplotna mapa 77 kombinacija prozora n i širine k, gde možete prebacivati sirovu i uglačanu mapu 3 × 3.',
      'Drugi prikaz prati jedan red mape za izabrano k na treningu, testu i celom periodu, pokazujući kako se vrh pomera.',
      'Treći prikaz meri pristrasnost izbora za K slučajnih pravila sa zadatim pravim Šarpovim raciom i dužinom treninga.'
    ]
  },
  'v10-optimizacija2d': {
    primer: {
      naslov: 'Vrh ili plato',
      koraci: [
        'Ćelija (TP 90, SL 20) daje 900 pipsa, a njenih osam suseda u proseku 150 pipsa.',
        'Ćelija (TP 60, SL 50) daje 620 pipsa, a susedi u proseku 560 pipsa.',
        'Prosek 3 × 3 susedstva je oko 233 za prvu i oko 567 za drugu ćeliju.',
        'Druga ćelija je bolji izbor, jer će mala promena tržišnih uslova verovatnije zadržati rezultat u okviru platoa.'
      ],
      zakljucak: 'Pri optimizaciji ne tražite najviši vrh, već najširi plato.'
    },
    citanje: [
      'Svaka ćelija mape je jedna kombinacija cilja TP i stopa SL, a intenzitet polja pokazuje vrednost izabranog kriterijuma.',
      'Kliknite polje i uporedite profit izabrane kombinacije sa prosekom profita 3 × 3 suseda.',
      'Promenite kriterijum na profitni faktor ili broj naloga i uočite da se najbolje polje pomera, jer različiti kriterijumi nagrađuju različite osobine.'
    ]
  },
  '2-4/c3': {
    primer: {
      naslov: 'Zapis jednog testa koji kolega može da ponovi',
      koraci: [
        'Podaci su dnevne cene zatvaranja za SPY prilagođene za dividende i podele, uz zabeležen izvor, datum preuzimanja i kontrolni zbir fajla.',
        'Pravilo kupuje kada zatvaranje padne ispod donje Bollinger trake, izlazi iznad srednje trake, pozicija važi od narednog dana i trošak je 0,1% po promeni.',
        'Periodi su trening od 2016. do 2021. i test od 2022. do 29. novembra 2024, bez ikakve izmene parametara posle otvaranja testa.',
        'Isprobano je 77 kombinacija po Šarpovom raciju na treningu, sa rezultatima svih 77 kombinacija u prilogu i zabeleženim semenom 0 za genetski algoritam.'
      ],
      zakljucak: 'Bez kompletnog zapisa podataka, parametara, broja pokušaja i semena test nije ponovljiv.'
    },
    citanje: [
      'U prikazu genetskog algoritma pratite kako najbolja jedinka i prosek populacije rastu kroz generacije, a zatim promenite seme i proverite koliko se izabrani parametri razlikuju.',
      'U walk-forward prikazu pratite godišnji izbor parametara i uporedite spojenu krivu ponovljene pretrage sa fiksnim parametrima 20 i 2,0 na istim godinama.'
    ]
  }
});

/* ===== Slučajevi iz prakse ===== */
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
spojiTok();
