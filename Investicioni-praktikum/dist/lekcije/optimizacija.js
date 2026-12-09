/* Sadržaj lekcije koji se učitava tek kad se ona otvori: koraci, simulacije, dopune i slučajevi iz prakse. */
Object.assign(koraci, {
  'p12-trenddoji': {
    theory: [
      "Strategija „Trend i doji“ spaja elemente iz cele druge polovine kursa. Pokretni prosek određuje smer trenda, doji ukazuje na moguće slabljenje kretanja, a pozicija se otvara suprotno trendu i zatvara na unapred zadatom cilju (TP) ili stopu (SL).",
      "Optimizacija je isprobavanje različitih vrednosti parametara da bi se našle one sa najboljim rezultatom na jednom delu podataka. Test je kasniji deo podataka koji pri tom izboru niste gledali, pa na njemu proveravate da li pravilo i dalje radi.",
      "Strategija koristi prost pokretni prosek perioda n nad cenama otvaranja. Ako je SMA tekućeg bara manji od SMA pre pet barova, trend je silazni, a ako je veći, uzlazni. Kada se na prethodnom završenom baru pojavi doji sa tolerancijom x u pipsima, smatra se da je trend posustao i otvara se pozicija suprotna trendu, dakle BUY posle silaznog i SELL posle uzlaznog trenda.",
      "Istovremeno je otvorena najviše jedna pozicija, sa fiksnim obimom od jednog lota i fiksnim nivoima TP i SL u pipsima. Novi signali se zanemaruju dok je pozicija otvorena, a pozicija koja ostane otvorena na poslednjem baru zatvara se po modelovanoj kotaciji tog zatvaranja.",
      "Strategija ima četiri parametra, period proseka n, toleranciju doji sveće x, cilj TP i stop SL. U izvornom testu na paru EUR/USD i okviru M15 tokom 18 meseci pretraživani su intervali za x od 0 do 10 sa korakom 1, za n od 10 do 20 sa korakom 1, za TP od 400 do 1000 sa korakom 50 i za SL od −400 do −1000 sa korakom 50 u poenima platforme. Puna mreža ima 13 · 13 · 11 · 11 = 20.449 kombinacija, a genetska pretraga je pronašla 253 profitabilne kombinacije.",
      "Najbolje kombinacije u izvornom testu imale su TP = 500 i x = 0 („pravi“ doji), uz profitni faktor između 3 i 4,2, ali na svega 24 naloga. Mali broj naloga i hiljade isprobanih kombinacija znače da je deo rezultata verovatno slučajan, pa se podaci dele na optimizacioni period, na kome se biraju parametri, i kasniji test period, na kome se izabrani parametri proveravaju bez izmene.",
      "Pad rezultata sa optimizacionog na test period meri se degradacijom, kao 1 − rezultat_test / rezultat_opt. Slabiji test može nastati zbog preprilagođavanja, ali i zbog promene tržišnog režima, pa degradaciju uvek čitate uz jednostavan reper na istom periodu."
    ],
    formulas: [
      ['Uslov za BUY', 'SMAₙ(0) < SMAₙ(5)  ∧  |O₁ − C₁| / pip ≤ x'],
      ['Uslov za SELL', 'SMAₙ(0) > SMAₙ(5)  ∧  |O₁ − C₁| / pip ≤ x'],
      ['Izlaz iz pozicije', 'P/L u pipsima ≥ TP  ∨  P/L u pipsima ≤ −SL'],
      ['Degradacija', '1 − rezultat_test / rezultat_opt']
    ],
    exampleIntro: [
      "Kupovni nalog na paru EUR/USD uz n = 11, x = 0,5 pipsa, TP = 50 pipsa i SL = 45 pipsa."
    ],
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
      "Moguća unapređenja ove strategije obuhvataju filter volatilnosti pomoću ATR-a, potvrdu sledećom svećom, izlaz na suprotan signal, određivanje veličine pozicije prema procentu rizika i proveru na više valutnih parova."
    ]
  },
  'termin-12': {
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
    exampleIntro: [
      "Mreža od 77 kombinacija Bollinger traka na SPY, sa treningom od 2016. do 2021. i testom od 2022. do 29. novembra 2024."
    ],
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
      "Pretraga po mreži je standardni prvi korak u kvantitativnim istraživanjima i u izboru hiperparametara modela mašinskog učenja."
    ]
  },
  'v10-optimizacija2d': {
    theory: [
      "Dvodimenzionalna toplotna mapa prikazuje svaku kombinaciju kao jedno polje, pa se odmah vidi da li je dobar rezultat okružen dobrim susedima ili stoji sam.",
      "Optimizacija sistematski pretražuje zadate intervale i korake dva parametra. Za 9 vrednosti cilja TP i 9 vrednosti stopa SL, od 20 do 100 pipsa sa korakom 10, dobija se 9 · 9 = 81 backtest na optimizacionom periodu. Kriterijum izbora bira se unapred, a može biti profit, profitni faktor, najveći pad ili broj naloga.",
      "Dobra kombinacija je ona čiji su i susedi dobri, takozvani plato, a ne izolovan vrh okružen lošim rezultatima. Izolovan vrh je najčešće posledica šuma, jer će i mala promena volatilnosti na novim podacima pomeriti tržište iz te jedne ćelije.",
      "Jednostavna mera robusnosti je prosek rezultata u 3 × 3 okolini izabranog polja. Uz robusnost obavezno proveravate i broj naloga, jer visok profitni faktor na desetak naloga nosi veliku nesigurnost.",
      "Različiti kriterijumi nagrađuju različite osobine. Kriterijum profita može izabrati oblast sa velikim padovima, kriterijum najmanjeg pada oblast sa veoma malo naloga, a kriterijum broja naloga uske nivoe TP i SL koji gomilaju troškove spreda."
    ],
    formulas: [
      ['Veličina 2D mreže', 'K = k₁ · k₂', 'za po 9 vrednosti TP i SL ukupno 81 kombinacija'],
      ['Stabilnost izbora', 'R̄ᵢⱼ = prosek rezultata u 3 × 3 okolini ćelije (i, j)'],
      ['Višekriterijumski uslov', 'PF ≥ prag  ∧  broj naloga ≥ minimum']
    ],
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
      '2D mape služe za proveru osetljivosti strategije, a zatim se isti izbor proverava kroz walk-forward pomeranje prozora.'
    ]
  },
  '2-4/c3': {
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
        ['Walk-forward (prozor 3 god.)', 'Šarpov racio 0,06 naspram 0,32 za uvek 20 / 2,0', 'ne']
      ]
    },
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
     ${pgLegend([['Kumulativni rezultat, pips', pgPalette.a], ['Optimizacioni period (osenčeno)', 'rgba(47,134,196,.35)'], ['Cena u pozadini (skalirano)', '#cfdbe4']])}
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
    situacija: 'Izvlači se 64 nasumične strategije koje svakog dana nasumično drže ili ne drže SPY, bez ikakvog pravila. Bira se ona sa najvećim Šarpom na treningu (2016. do 2021.) i prikazuje samo ona. Rezultat je prosek 200 ponavljanja.',
    vizual: {
      tip: 'stubovi', jedinica: 'Šarpov koeficijent',
      stavke: [
        {oznaka: 'Prikazana pobednička varijanta, trening', vrednost: 1.42, uloga: 'greska'},
        {oznaka: 'Ista varijanta na novom periodu', vrednost: 0.46, uloga: 'ispravno'},
        {oznaka: 'Kupi i drži, trening', vrednost: 0.98, uloga: 'osnova'}
      ],
      opis: 'Najbolja od 64 nasumične strategije prosečno ima Šarp 1,42 na treningu, bolje od kupi i drži, a na novom periodu 0,46.'
    },
    greska: {naslov: 'Skrivanje broja pokušaja', tekst: 'Čitalac ne zna koliko je varijanti isprobano, pa ne može da proceni koliko je rezultat posledica sreće. Čist šum od 64 pokušaja izgleda bolje od tržišta.'},
    ispravno: {naslov: 'Potpun zapis eksperimenta', tekst: 'Dokumentuju se sve varijante, podaci, parametri i seme, a zaključak se proverava na novom periodu.'},
    pouka: 'Rezultat bez broja pokušaja ne može se pošteno oceniti.'
  
  },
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
    {i: 1, naslov: 'Prikazani rezultat', tekst: 'Najbolja od 64 nasumične strategije prosečno ima Šarp 1,42 na treningu, iznad 0,98 za kupi i drži.'},
    {i: 2, naslov: 'Šta daje slučajnost', tekst: 'Strategije nemaju nikakvo pravilo, pa je ceo rezultat odabir najboljeg od 64 pokušaja.'},
    {i: 3, naslov: 'Novi period', tekst: 'Na novom periodu ista varijanta ima Šarp 0,46, pa u izveštaju uvek navedite koliko je varijanti isprobano.'}
  
  ]
});
/* ===== Četiri početne strategije za seminarske radove, svaka sa istom strukturom ===== */
Object.assign(koraci, {
  'p12-s1': {
    theory: [
      "Prost pokretni prosek (SMA, simple moving average) od n dana je aritmetička sredina poslednjih n zatvaranja, pa brzi prosek sa kratkim prozorom prati nedavne cene, dok spori prosek sa dugim prozorom prati dugoročni smer.",
      "Pravilo kupuje kada brzi prosek pređe iznad sporog (presek naviše, crossover), a izlazi u gotovinu kada brzi prosek padne ispod sporog.",
      "Brzi prosek iznad sporog znači da su nedavne cene više od dugoročnog proseka, što tumačimo kao uzlazni trend, slično kao kada je prosek vaših ocena u poslednjem mesecu veći od proseka cele godine, pa znate da napredujete.",
      "Slabost pravila je bočno tržište, jer se tada linije stalno seku i stvaraju lažne signale, a svaki od njih plaća trošak.",
      "Pravilo potiče iz literature (Brock, Lakonishok i LeBaron 1992, Journal of Finance). Par 20 i 100 je izbor za nastavu i nema izvor."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikator', 'Prost pokretni prosek (SMA) zatvaranja, brzi SMA(b) i spori SMA(s), b < s'],
        ['Ulaz', 'SMA(b) > SMA(s) na zatvaranju dana t, kupovina dana t + 1'],
        ['Izlaz', 'SMA(b) ≤ SMA(s) na zatvaranju dana t, izlazak dana t + 1'],
        ['Pozicija', '1 (držite SPY) ili 0 (gotovina), bez kratke prodaje i poluge'],
        ['Početni parametri', 'b = 20, s = 100'],
        ['Parametri za optimizaciju', 'b od 5 do 50 sa korakom 5, s od 50 do 200 sa korakom 25']
      ]
    },
    formulas: [
      ['Prost pokretni prosek', 'SMA(n) na t = (C(t) + C(t − 1) + … + C(t − n + 1)) / n'],
      ['Signal', 'signal(t) = 1 ako SMA(b) na t > SMA(s) na t, inače 0'],
      ['Pozicija', 'poz(t) = signal(t − 1)', 'pomeranje za jedan dan']
    ],
    exampleIntro: ["Presek proseka SMA(20) i SMA(100) na SPY."],
    guided: [
      ['Izračunajte SMA(20) zatvaranja.', 'Za svaki dan uzmite poslednjih 20 zatvaranja i podelite zbir sa 20.'],
      ['Izračunajte SMA(100) zatvaranja.', 'Isto sa 100 zatvaranja. Prvih 99 dana nema sporog proseka, pa nema signala.'],
      ['Odredite signal.', 'Signal je 1 kada je SMA(20) veći od SMA(100), a 0 inače.'],
      ['Pomerite signal za jedan dan.', 'Na zatvaranju dana t znate samo cene do tog dana, pa se pozicija menja tek dana t + 1.'],
      ['Obračunajte neto prinos.', 'Pozicija puta dnevni prinos SPY, uz oduzimanje 0,1% pri svakoj promeni pozicije.'],
      ['Uporedite sa Kupi i drži.', 'Pogledajte tabelu ispod simulacije. Prinos je manji, ali je najveći pad blaži.'],
      ['Napravite mapu parametara na treningu.', 'Najbolje polje na treningu je (5, 175), a na testu daje mnogo manje. Birajte plato, brzi 30 do 50 i spori 150 do 200.']
    ],
    experiment: [
      'Pomerajte „Dan t” unapred i pratite kada se brzi prosek (plava) seče sa sporim (narandžasta). Zapišite dan svakog preseka i proverite da li se pozicija menja tek sledećeg dana. Zatim smanjite brzi prosek na 5 i izbrojte koliko se kupovina dobija.'
    ],
    practice: [
      "Kratak brzi prosek (5) seče se često, pa trošak raste. Pokretni prosek sme da se računa nad celim nizom pre podele na trening i test, jer u svakom danu koristi samo prošlost, ali parametri ne smeju da se biraju gledajući test.",
      "Za seminarski rad možete proširiti pravilo eksponencijalnim prosekom (EMA) umesto prostog, trakom neosetljivosti u kojoj se ulazi tek kada je brzi prosek 1% iznad sporog, drugim instrumentom ili poređenjem sa pravilom „cena iznad SMA(200)”.",
      "Na stvarnim podacima strategija ima 11 trgovina i 6 je dobitnih. Dve najduže, od novembra 2016. do aprila 2018. (+23,7%) i od juna 2020. do februara 2022. (+50,0%), donose većinu rezultata. U godinama jakog rasta zaostaje za Kupi i drži za 10 do 16 procentnih poena (2016, 2019, 2020 i 2023), jer je deo godine u gotovini. Najveći pad je 22,1% naspram 33,7%. U 2022. je skoro isto kao Kupi i drži (−17,8% naspram −18,2%), jer je izašla tek početkom februara.",
      "Za seminarski rad prikažite grafikon kapitala, tabelu po godinama i tabelu trgovina kao ovde, pa odgovorite na pitanje da li smanjenje najvećeg pada vredi zaostatka u prinosu (na treningu 10,6% naspram 17,3% godišnje). Proverite i da li rezultat ostaje isti kada brzi prosek pomerite sa 20 na 15 ili 25, jer je to provera osetljivosti na parametar."
    ]
  },
  'p12-s2': {
    theory: [
      "Indeks relativne snage (RSI, Relative Strength Index) od n dana je broj od 0 do 100. Računa se kao RSI = 100 − 100 / (1 + RS), gde je RS prosečan rast podeljen prosečnim padom u poslednjih n dana, izravnat Vilderovim eksponencijalnim prosekom sa α = 1/n. Mala vrednost znači da su skoro svi poslednji dani bili padovi.",
      "Pravilo kupuje kada je RSI(2) ispod praga, ali samo ako je zatvaranje iznad SMA(200), a izlazi kada zatvaranje pređe iznad SMA(5).",
      "Ovo je povratak ka sredini (mean reversion), suprotno od praćenja trenda, jer se cena posle oštrog pada često delimično vrati, kao gumena traka koja se razvuče pa pusti, dok filter SMA(200) sprečava da kupite pad usred dugog silaznog trenda.",
      "RSI uvodi Wilder (1978), a Connors i Alvarez (2008) opisuju varijantu od 2 perioda sa filterom SMA(200), pri čemu se izvori razlikuju u pragu (10 ili 5) i u izlazu (zatvaranje iznad SMA(5) ili RSI iznad 65 ili 70), pa je ovo definisano pravilo za nastavu, a ne pravilo iz knjige."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikatori', 'RSI(n) sa Vilderovim izravnavanjem, SMA(200) i SMA(5) zatvaranja'],
        ['Ulaz', 'RSI(n) < prag i C > SMA(200) na zatvaranju dana t, kupovina dana t + 1'],
        ['Izlaz', 'C > SMA(5) na zatvaranju dana t, izlazak dana t + 1'],
        ['Pozicija', 'Između ulaza i izlaza zadržava se prethodno stanje'],
        ['Početni parametri', 'n = 2, prag = 10'],
        ['Parametri za optimizaciju', 'n iz skupa 2, 3, 4, 5, 7, 10, 14 i prag od 10 do 35 sa korakom 5']
      ]
    },
    formulas: [
      ['RS', 'RS = prosečan rast / prosečan pad', 'oba izravnata sa α = 1/n'],
      ['RSI', 'RSI = 100 − 100 / (1 + RS)'],
      ['Ulaz', 'RSI(n) < prag  ∧  C > SMA(200)'],
      ['Izlaz', 'C > SMA(5)']
    ],
    exampleIntro: ["RSI(2) sa pragom 10 na SPY."],
    guided: [
      ['Izračunajte dnevne promene zatvaranja.', 'Promena = C(t) − C(t − 1).'],
      ['Odvojite rastove i padove.', 'Rast je promena ako je pozitivna, inače 0. Pad je apsolutna vrednost promene ako je negativna, inače 0.'],
      ['Izravnajte oba niza.', 'Vilderov eksponencijalni prosek sa α = 1/n. Za n = 2 to je α = 0,5.'],
      ['Izračunajte RSI.', 'RS je prosečan rast podeljen prosečnim padom, pa RSI = 100 − 100 / (1 + RS).'],
      ['Izračunajte SMA(200) i SMA(5).', 'Prvih 199 dana nema filtera trenda, pa nema signala.'],
      ['Odredite ulaz i izlaz.', 'Ulaz je dan kada je RSI(2) < 10 i C > SMA(200). Izlaz je dan kada je C > SMA(5). Između njih zadržite stanje.'],
      ['Pomerite poziciju za jedan dan i obračunajte trošak.', 'Isto kao kod preseka proseka.']
    ],
    experiment: [
      'Pomerajte „Dan t” i pratite srednji panel. Kada RSI padne ispod praga, a cena je iznad SMA(200), pojavljuje se ulaz. Zatim povećajte prag sa 10 na 30 i izbrojte koliko se kupovina dobija, pa proverite da li su dobijeni dodatni ulazi kvalitetni.'
    ],
    practice: [
      "Treba imati u vidu da Vilderovo izravnavanje počinje od prve vrednosti, pa se RSI na početku niza razlikuje od vrednosti iz biblioteka, da prvih 200 dana nema SMA(200) i da na testu ima malo kupovina, zbog čega je rezultat osetljiv na slučaj.",
      "Za seminarski rad možete probati izlaz kada RSI pređe 65, prag 5 umesto 10, vremenski stop posle 5 dana, kamatu na gotovinu i druge instrumente.",
      "Na stvarnim podacima strategija ima 72 trgovine i 53 su dobitne (74%). Prosečna trgovina donosi 0,30%, najduža traje 8 dana, a u tržištu je samo 5 do 16% dana po godinama. Trošak od 0,2% po trgovini (0,1% pri ulazu i 0,1% pri izlazu) čini oko 40% prosečnog bruto prinosa od 0,5%, pa je rezultat jako osetljiv na trošak. Najveći pad je 13,9% naspram 33,7%, ali kapital raste samo do 1,23 naspram 3,44. Zato strategija služi kao dopuna, a ne kao zamena za držanje.",
      "Za seminarski rad ponovite izračunavanje sa troškom 0, 0,1% i 0,2% po promeni pozicije i prikažite koliko se rezultat menja, jer je to najvažnija osobina ove strategije. Uporedite i prag 10 sa pragom 5 i 15, i dužinu RSI 2 sa 3 i 4. Navedite da za Vajlderovo izravnavanje i Konorsovo pravilo knjige nisu pročitane, pa se pozovite samo na izvor koji ste stvarno imali."
    ]
  },
  'p12-s3': {
    theory: [
      "Donchian kanal od n dana ima gornju granicu (najviše zatvaranje prethodnih n dana) i donju granicu (najniže zatvaranje prethodnih m dana). Pripisuje se Richardu Donchianu.",
      "Pravilo kupuje kada zatvaranje pređe gornju granicu (proboj naviše, breakout), a izlazi kada zatvaranje padne ispod donje granice.",
      "Novi najviši nivo posle n dana znači da kupci preuzimaju, kao trkač koji prvi put prestigne sve ostale u poslednjih n krugova pa je verovatno u dobroj formi, a pošto je izlazni prozor kraći od ulaznog, ulaz je strog, izlaz je blaži i dobit se brzo štiti.",
      "Granice se pomeraju za jedan dan, jer cena ne sme biti deo sopstvenog maksimuma, tada nikada ne bi mogla da ga probije.",
      "Par 55 i 20 odgovara drugom sistemu „kornjača” (turtle trading) prema sekundarnim izvorima i treba ga potvrditi u knjizi pre navođenja. Kornjače su koristile dnevne maksimume i minimume, a ovde se koriste zatvaranja radi jednostavnosti."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikator', 'Donchian kanal zatvaranja, gornja granica na n dana i donja granica na m dana, obe pomerene za jedan dan'],
        ['Ulaz', 'C(t) > najviše zatvaranje prethodnih n dana, kupovina dana t + 1'],
        ['Izlaz', 'C(t) < najniže zatvaranje prethodnih m dana, izlazak dana t + 1'],
        ['Pozicija', 'Između ulaza i izlaza zadržava se prethodno stanje'],
        ['Početni parametri', 'n = 55, m = 20'],
        ['Parametri za optimizaciju', 'n iz skupa 10, 20, 30, 40, 55, 70, 85, 100 i m od 5 do 50 sa korakom 5']
      ]
    },
    formulas: [
      ['Gornja granica', 'G(t) = max C(t − n … t − 1)'],
      ['Donja granica', 'D(t) = min C(t − m … t − 1)'],
      ['Ulaz i izlaz', 'ulaz kada C(t) > G(t),  izlaz kada C(t) < D(t)']
    ],
    exampleIntro: ["Proboj kanala 55 i 20 na SPY."],
    guided: [
      ['Izračunajte najviše zatvaranje poslednjih 55 dana.', 'Pomerite ga za jedan dan, tako da se danas poredi sa prethodnih 55 dana.'],
      ['Izračunajte najniže zatvaranje poslednjih 20 dana.', 'Takođe pomereno za jedan dan.'],
      ['Odredite ulaz.', 'Ulaz je dan kada je zatvaranje iznad gornje granice.'],
      ['Odredite izlaz.', 'Izlaz je dan kada je zatvaranje ispod donje granice.'],
      ['Zadržite stanje između ta dva događaja.', 'Funkcija drzi iz termina 11 prenosi prethodno stanje.'],
      ['Pomerite poziciju za jedan dan i obračunajte trošak.', 'Isto kao kod ostalih strategija.']
    ],
    experiment: [
      'Pomerajte „Dan t” i pratite plavu (gornja granica) i narandžastu (donja granica) liniju. Zapišite dan svakog proboja. Zatim smanjite n na 20 i izbrojte lažne proboje, kada cena prođe nivo pa se vrati ispod.'
    ],
    practice: [
      "Spor izlaz vraća dobit tržištu, prebrz izlaz povećava trošak i broj lažnih signala, a pošto na testu ima malo kupovina, zaključak ne treba graditi na jednom testu.",
      "Za seminarski rad možete koristiti dnevne maksimume i minimume umesto zatvaranja, filter volatilnosti, veličinu pozicije prema ATR-u (average true range, prosečan pravi raspon) ili prvi sistem „kornjača” sa ulazom 20 i izlazom 10.",
      "Na stvarnim podacima strategija ima 26 trgovina i 16 je dobitnih (62%). Prosečna trgovina donosi 2,2%, najbolja 12,8%, najgora −6,3%, a prosečno traje 47 dana. U tržištu je 74 do 80% dana u 2017, 2021. i 2024, a svega 14% u 2022. Najveći pad je 18,8% naspram 33,7%. U 2022. gubi 13% naspram 18% za Kupi i drži.",
      "Za seminarski rad pošto su trgovine retke, prikažite celu tabelu trgovina i izdvojite koliko ih je izgubilo i koliko su tada izgubile. Promenite ulazni prozor sa 55 na 40 i 70 i izlazni sa 20 na 15 i 25, pa pokažite da li rezultat ostaje sličan. Navedite da su pravila 20/10 i 55/20 preuzeta iz sekundarnih izvora koje niste proverili u originalu."
    ]
  },
  'p12-s4': {
    theory: [
      "Prinos u poslednjih n dana, C(t) / C(t − n) − 1, poredi današnju cenu sa cenom od pre n dana. To je momentum vremenske serije (time series momentum), jer se imovina poredi sa samom sobom, a ne sa drugim hartijama.",
      "Pravilo kupuje kada je taj prinos veći od nule, a izlazi kada postane manji ili jednak nuli.",
      "Ako je tržište raslo u poslednjih n dana, verovatno će još neko vreme rasti, jer putnik gleda u kom smeru voz ide, a ne u kojoj je stanici.",
      "Moskowitz, Ooi i Pedersen (2012, Journal of Financial Economics 104(2), 228–250) pokazuju da je prinos u prethodnih 12 meseci pozitivan prediktor narednog prinosa na 58 likvidnih instrumenata, dok se naši rezultati odnose samo na SPY i ne ponavljaju njihov rad."
    ],
    table: {
      headers: ['Deo strategije', 'Opis'],
      rows: [
        ['Indikator', 'Prinos u poslednjih n dana, C(t) / C(t − n) − 1'],
        ['Ulaz', 'Prinos > 0 na zatvaranju dana t, kupovina dana t + 1'],
        ['Izlaz', 'Prinos ≤ 0 na zatvaranju dana t, izlazak dana t + 1'],
        ['Pozicija', '1 (držite SPY) ili 0 (gotovina)'],
        ['Početni parametar', 'n = 252 dana, oko 12 meseci'],
        ['Parametar za optimizaciju', 'n od 21 do 252 sa korakom 21, ukupno 12 vrednosti']
      ]
    },
    formulas: [
      ['Prinos unazad', 'R(t) = C(t) / C(t − n) − 1'],
      ['Signal', 'signal(t) = 1 ako R(t) > 0, inače 0'],
      ['Pozicija', 'poz(t) = signal(t − 1)']
    ],
    exampleIntro: ["Apsolutni momentum sa n = 252 na SPY."],
    guided: [
      ['Za svaki dan izračunajte prinos u poslednjih n dana.', 'R(t) = C(t) / C(t − n) − 1. Prvih n dana nema signala.'],
      ['Odredite signal.', 'Signal je 1 ako je R(t) > 0, a 0 inače.'],
      ['Pomerite signal za jedan dan.', 'Isto kao kod ostalih strategija.'],
      ['Obračunajte neto prinos sa troškom od 0,1%.', 'Pozicija puta dnevni prinos SPY, minus trošak pri promeni pozicije.']
    ],
    experiment: [
      'Pomerajte „Dan t” i pratite srednji panel sa prinosom R(t). Pozicija je 1 samo kada je R(t) iznad nule. Zatim smanjite n na 21 i izbrojte promene pozicije. Zapišite zašto kratak prozor trguje češće.'
    ],
    practice: [
      "Kratki prozori (21, 42) prave mnogo lažnih signala u bočnom tržištu, prozor od 252 dana reaguje kasno na krah, a cela strategija se oslanja na to da trendovi postoje, što nije zakon.",
      "Za seminarski rad možete dodati više instrumenata (akcije, obveznice, zlato), uporediti apsolutni i relativni momentum, ponderisati poziciju prema volatilnosti ili napraviti ansambl više prozora (63, 126, 252).",
      "Na stvarnim podacima strategija ima 21 trgovinu i samo 6 je dobitnih (29%), ali prosečna trgovina donosi 4,8%, najbolja 48,9%, a najgora −7,6%. Najduža pozicija traje 621 dan. Nekoliko velikih dobitaka pokriva mnogo malih gubitaka, što je uobičajen oblik praćenja trenda. Najveći pad je 31,6% naspram 33,7%, jer je strategija izašla 13. marta 2020. uz gubitak od 7,6%, a vratila se tek 7. maja posle dva kratka gubitka u aprilu i početkom maja. Zato je 2020. završila sa −3% naspram +18% za Kupi i drži.",
      "Za seminarski rad pokažite da je izbor prozora važan tako što ćete uporediti 126, 189, 252 i 315 dana na istom grafikonu kapitala. Objasnite zašto je udeo dobitnih trgovina nizak, a prosek visok, i zašto to ne znači da je strategija loša. Uporedite je sa presekom proseka iz prvog odeljka, jer obe prate trend, pa se rezultati ne smeju tretirati kao nezavisne potvrde."
    ]
  },
  'p12-s5': {
    theory: [
      "Svako polje mape je jedna kombinacija parametara, a boja je Šarpov racio, pa prvo pogledajte mapu na treningu i izaberite plato, to jest oblast u kojoj su i susedna polja dobra, zatim zamrznite izbor i tek tada pogledajte test.",
      "Šta rezultati pokazuju. Nijedna strategija ne nadmašuje Kupi i drži po godišnjem prinosu, a sve četiri imaju manji najveći pad. Polje koje je trening izabrao daje na testu manje od 40% svog Šarpa sa treninga.",
      "Ne smete da menjate mrežu posle otvaranja testa, da prijavite samo najbolje polje bez broja isprobanih kombinacija, da koristite cene iz budućnosti, da izostavite trošak niti da zaključak zasnujete na jednom periodu ili jednoj imovini."
    ],
    table: {
      headers: ['Pojam na engleskom', 'Na sajtu', 'Napomena'],
      rows: [
        ['moving average', 'pokretni prosek', 'SMA je prost (simple), EMA je eksponencijalni'],
        ['crossover', 'presek', 'dve linije se seku'],
        ['Relative Strength Index (RSI)', 'indeks relativne snage', 'skraćenica RSI se ne prevodi'],
        ['Donchian channel', 'Donchian kanal', 'ime autora se ne prevodi'],
        ['breakout', 'proboj', 'cena prolazi granicu kanala'],
        ['momentum', 'momentum', 'ne prevodi se'],
        ['time series momentum', 'momentum vremenske serije', 'isto što i apsolutni momentum'],
        ['mean reversion', 'povratak ka sredini', 'suprotno od praćenja trenda'],
        ['lookback window', 'prozor unazad', 'broj dana koji se posmatra'],
        ['drawdown', 'pad od prethodnog vrha', 'najveći pad je najgori takav pad'],
        ['Sharpe ratio', 'Šarpov racio', 'prosečan prinos podeljen standardnom devijacijom'],
        ['plateau', 'plato', 'oblast dobrih suseda na mapi'],
        ['walk-forward', 'walk-forward', 'ne prevodi se'],
        ['backtest', 'backtest', 'ne prevodi se']
      ]
    },
    formulas: [
      ['Degradacija', '1 − Šarp na testu / Šarp na treningu'],
      ['Bonferonijev prag', 'α / K', 'K je broj isprobanih kombinacija']
    ],
    exampleIntro: ["Izaberite strategiju i prikaz, pa zapišite najbolje polje na treningu i njegov Šarp na testu."],
    guided: [
      ['Izaberite strategiju.', 'Pogledajte mapu na treningu.'],
      ['Nađite najbolje polje.', 'Označeno je žutim okvirom.'],
      ['Proverite susede.', 'Ako su susedna polja mnogo slabija, najbolje polje je izolovan vrh.'],
      ['Prebacite prikaz na test.', 'Zapišite Šarp istog polja.'],
      ['Prebacite prikaz na razliku.', 'Tamnija polja gube više od treninga ka testu.']
    ],
    experiment: [
      'Za svaku od četiri strategije zapišite najbolje polje na treningu, njegov Šarp na testu i korelaciju rangova. Zatim zapišite koja strategija ima najmanji najveći pad i koja najmanji prinos.'
    ],
    practice: [
      "Rad počnite pravilom opisanim jednom rečenicom uz crtež, nastavite uslovom ulaska i izlaska, pseudokodom i kodom, pa prikažite rezultate sa početnim parametrima na sva tri perioda, mapu parametara sa izborom sa platoa i zamrznutim izborom, zatim test sa brojem isprobanih kombinacija i degradacijom, a završite jednim proširenjem i ograničenjima. Pun opis, kod i pitanja za studente nalaze se u dokumentu 14_pocetne_strategije u materijalima."
    ]
  }
});

/* Pomoćna boja za mapu, jedna plava skala */
const pocetneBoja = (t) => {
  t = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
  const a = [228, 238, 247], b = [9, 103, 160], c = a.map((x, i) => Math.round(x + (b[i] - x) * t));
  return {bg: `rgb(${c.join(',')})`, fg: t > 0.5 ? '#fff' : '#032943'};
};
stepWidgets.pocetneStrategije = {
  render: key => pgShell(key, 'Mapa parametara četiri početne strategije', 'SPY, trening 2016 do 2021, test 2022 do 2024', [
    ['select', 'st', 'Strategija', [['s1', 'Presek pokretnih proseka'], ['s2', 'RSI(2) sa filterom trenda'], ['s3', 'Proboj kanala (Donchian)'], ['s4', 'Apsolutni momentum']], 's1'],
    ['select', 'pr', 'Prikaz', [['trening', 'Šarp na treningu'], ['test', 'Šarp na testu'], ['razlika', 'Pad Šarpa, trening minus test']], 'trening']
  ], `<div class="pg-heatwrap"><div class="pg-heat" data-heat role="grid" aria-label="Šarpov racio po kombinacijama parametara"></div></div>
     <p class="micro" data-mikro></p>
     <div class="table-wrap" data-t></div>
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.strategijeSeminar; if (!D) return;
    const S = D[s.st], A = S.osi[0], B = S.osi[1] || [null];
    const val = (a, b) => { if (s.st === 's1' && a >= b) return NaN; const g = S.g[b === null ? String(a) : a + ',' + b]; if (!g) return NaN; return s.pr === 'trening' ? g[0] : s.pr === 'test' ? g[1] : g[0] - g[1]; };
    const vals = []; A.forEach(a => B.forEach(b => vals.push(val(a, b)))); const f = vals.filter(Number.isFinite);
    const mn = Math.min(...f), mx = Math.max(...f);
    const nm = x => String(x).replace('.', ',');
    const fmt = x => Number.isFinite(x) ? x.toFixed(2).replace('.', ',') : '';
    const kol = B.length;
    const najb = S.najbolji.join(',');
    root.querySelector('[data-heat]').style.gridTemplateColumns = `96px repeat(${kol},minmax(42px,1fr))`;
    root.querySelector('[data-heat]').innerHTML = `<div class="pg-heat-corner">${esc(S.imena[0])}${S.osi[1] ? ' ↓ / ' + esc(S.imena[1]) + ' →' : ''}</div>` +
      B.map(b => `<div class="pg-heat-h">${b === null ? 'Šarp' : b}</div>`).join('') +
      A.map(a => `<div class="pg-heat-h">${a}</div>` + B.map(b => {
        const v = val(a, b), c = pocetneBoja((v - mn) / ((mx - mn) || 1));
        const key2 = b === null ? String(a) : a + ',' + b;
        const jeNajb = key2 === najb, jePocetni = key2 === S.pocetni.join(',');
        return `<div class="pg-cell" style="background:${c.bg};color:${c.fg};${jeNajb ? 'outline:3px solid #e0a23a;outline-offset:-3px;' : jePocetni ? 'outline:2px dashed #032943;outline-offset:-3px;' : ''}" title="${esc(key2)}">${fmt(v)}</div>`;
      }).join('')).join('');
    root.querySelector('[data-mikro]').textContent = 'Žuti okvir označava najbolje polje na treningu, a isprekidani okvir početne parametre. Što je polje tamnije, to je veća vrednost.';
    const re = (n, m) => `<tr><th scope="row">${n}</th><td>${(m[0] * 100).toFixed(1).replace('.', ',')}%</td><td>${fmt(m[1])}</td><td>${(m[2] * 100).toFixed(1).replace('.', ',')}%</td><td>${Math.round(m[3] * 100)}%</td><td>${m[4]}</td></tr>`;
    root.querySelector('[data-t]').innerHTML = `<table><thead><tr><th scope="col">Period, početni parametri</th><th scope="col">Godišnji prinos</th><th scope="col">Šarp</th><th scope="col">Najveći pad</th><th scope="col">U tržištu</th><th scope="col">Kupovina</th></tr></thead><tbody>${re('Trening', S.res.trening)}${re('Test', S.res.test)}${re('Ranije 2005 do 2015', S.res.ranije)}${re('Kupi i drži · test', D.bh.test)}</tbody></table>`;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Najbolje na treningu', S.najbolji.join(' i ') + ', Šarp ' + fmt(S.najboljiTrening)],
      ['Isto polje na testu', fmt(S.najboljiTest)],
      ['Korelacija rangova', fmt(S.rho)],
      ['Prosek Šarpa na testu, cela mreža', fmt(S.prosekTest)],
      ['Walk-forward Šarp', fmt(S.wf[1]) + ' naspram ' + fmt(D.wfBh[1]) + ' za Kupi i drži']
    ]);
    root.querySelector('[data-f]').textContent = `Mreža ima ${S.nKomb} kombinacija. Polje koje je trening izabrao na testu daje ${fmt(S.najboljiTest)}, a prosek cele mreže je ${fmt(S.prosekTest)}. Korelacija rangova između treninga i testa iznosi ${fmt(S.rho)}, pa trening ${S.rho < 0.2 ? 'slabo ili nikako' : 'donekle'} najavljuje test.`;
  })
};

/* ===== Simulacija korak po korak za četiri početne strategije, na simuliranim cenama ===== */
const pocN = 700;
const pocCene = (() => {
  const rng = pgRng(6); let c = 100, drift = 0; const out = [c];
  for (let i = 1; i < pocN; i++) {
    if (i % 80 === 1) drift = (rng() - 0.5) * 0.0036;
    c *= 1 + drift + pgNormal(rng) * 0.0095; out.push(c);
  }
  return out;
})();
const pocSh = (a, k = 1) => [...new Array(k).fill(NaN), ...a.slice(0, a.length - k)];
const pocMax = (a, n) => a.map((_, i) => i + 1 < n ? NaN : Math.max(...a.slice(i - n + 1, i + 1)));
const pocMin = (a, n) => a.map((_, i) => i + 1 < n ? NaN : Math.min(...a.slice(i - n + 1, i + 1)));
const pocF = (v, d = 2) => Number.isFinite(v) ? v.toFixed(d).replace('.', ',') : '–';

const pocDef = {
  s1: {
    kontrole: [['range', 'b', 'Brzi prosek SMA(b)', 5, 50, 5, 20, 'raw'], ['range', 's', 'Spori prosek SMA(s)', 50, 200, 25, 100, 'raw']],
    racun(c, s) {
      const f = ipStrat.sma(c, s.b), sp = ipStrat.sma(c, s.s);
      const sig = c.map((_, i) => f[i] > sp[i] ? 1 : 0);
      return {sig, ind: {f, sp}};
    },
    paneli(c, s, k, ind, cut) {
      return [{weight: 3, label: 'Cena i pokretni proseci', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.f), color: pgPalette.a, name: `SMA(${s.b})`}, {values: cut(ind.sp), color: pgPalette.b, name: `SMA(${s.s})`}]}];
    },
    tekst(c, s, t, ind, sig) {
      const f = ind.f[t], sp = ind.sp[t];
      if (!Number.isFinite(sp)) return `Dan ${t + 1}. Spori prosek SMA(${s.s}) još nema dovoljno dana, pa nema signala i ostajete u gotovini.`;
      return `Dan ${t + 1}. Zatvaranje ${pocF(c[t])}, SMA(${s.b}) ${pocF(f)}, SMA(${s.s}) ${pocF(sp)}. SMA(${s.b}) je ${f > sp ? 'iznad' : 'ispod ili jednak'} SMA(${s.s}), pa je signal ${sig[t]}.`;
    }
  },
  s2: {
    kontrole: [['range', 'n', 'Dužina RSI(n)', 2, 14, 1, 2, 'raw'], ['range', 'prag', 'Prag RSI', 5, 35, 5, 10, 'raw']],
    racun(c, s) {
      const r = ipStrat.rsi(c, s.n), s200 = ipStrat.sma(c, 200), s5 = ipStrat.sma(c, 5);
      const ulaz = c.map((x, i) => r[i] < s.prag && x > s200[i]), izlaz = c.map((x, i) => x > s5[i]);
      return {sig: ipStrat.drzi(ulaz, izlaz), ind: {r, s200, s5, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [
        {weight: 3, label: 'Cena, SMA(200) i SMA(5)', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.s200), color: pgPalette.b, name: 'SMA(200)'}, {values: cut(ind.s5), color: pgPalette.a, width: 1.2, name: 'SMA(5)'}]},
        {weight: 1.6, label: `RSI(${s.n})`, min: 0, max: 100, lines: [{values: cut(ind.r), color: pgPalette.c, name: `RSI(${s.n})`}], hlines: [{y: s.prag, color: pgPalette.down, label: 'prag ' + s.prag}]}
      ];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.s200[t])) return `Dan ${t + 1}. SMA(200) još nema dovoljno dana, pa nema signala i ostajete u gotovini.`;
      return `Dan ${t + 1}. RSI(${s.n}) ${pocF(ind.r[t], 1)} ${ind.r[t] < s.prag ? 'je ispod' : 'nije ispod'} praga ${s.prag}, zatvaranje ${pocF(c[t])} ${c[t] > ind.s200[t] ? 'je iznad' : 'nije iznad'} SMA(200) ${pocF(ind.s200[t])}, pa ulaz ${ind.ulaz[t] ? 'je' : 'nije'} ispunjen. Zatvaranje ${c[t] > ind.s5[t] ? 'je iznad' : 'nije iznad'} SMA(5) ${pocF(ind.s5[t])}, pa izlaz ${ind.izlaz[t] ? 'je' : 'nije'} ispunjen. Signal je ${sig[t]}.`;
    }
  },
  s3: {
    kontrole: [['range', 'n', 'Ulazni prozor n', 10, 100, 5, 55, 'raw'], ['range', 'm', 'Izlazni prozor m', 5, 50, 5, 20, 'raw']],
    racun(c, s) {
      const gore = pocSh(pocMax(c, s.n)), dole = pocSh(pocMin(c, s.m));
      const ulaz = c.map((x, i) => x > gore[i]), izlaz = c.map((x, i) => x < dole[i]);
      return {sig: ipStrat.drzi(ulaz, izlaz), ind: {gore, dole, ulaz, izlaz}};
    },
    paneli(c, s, k, ind, cut) {
      return [{weight: 3, label: 'Cena i Donchian kanal', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C'}, {values: cut(ind.gore), color: pgPalette.a, name: `Gornja granica (${s.n})`}, {values: cut(ind.dole), color: pgPalette.b, name: `Donja granica (${s.m})`}]}];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.gore[t]) || !Number.isFinite(ind.dole[t])) return `Dan ${t + 1}. Kanal još nema dovoljno dana, pa nema signala i ostajete u gotovini.`;
      return `Dan ${t + 1}. Zatvaranje ${pocF(c[t])}, gornja granica ${pocF(ind.gore[t])}, donja granica ${pocF(ind.dole[t])}. Zatvaranje ${ind.ulaz[t] ? 'je iznad' : 'nije iznad'} gornje granice, a ${ind.izlaz[t] ? 'je ispod' : 'nije ispod'} donje. Signal je ${sig[t]}.`;
    }
  },
  s4: {
    kontrole: [['range', 'n', 'Prozor unazad n (dana)', 21, 252, 21, 252, 'raw']],
    racun(c, s) {
      const mom = c.map((x, i) => i >= s.n ? x / c[i - s.n] - 1 : NaN);
      return {sig: mom.map(x => x > 0 ? 1 : 0), ind: {mom, staro: pocSh(c, s.n)}};
    },
    paneli(c, s, k, ind, cut) {
      return [
        {weight: 3, label: 'Cena i cena pre n dana', lines: [{values: cut(c), color: pgPalette.d, width: 1.4, name: 'Cena C(t)'}, {values: cut(ind.staro), color: pgPalette.b, dash: [4, 3], name: `Cena pre ${s.n} dana`}]},
        {weight: 1.6, label: `Prinos unazad R(t) u %`, lines: [{values: cut(ind.mom.map(x => x * 100)), color: pgPalette.a, name: 'R(t), %'}], hlines: [{y: 0, color: pgPalette.down, label: '0'}]}
      ];
    },
    tekst(c, s, t, ind, sig) {
      if (!Number.isFinite(ind.mom[t])) return `Dan ${t + 1}. Nema još ${s.n} dana istorije, pa nema signala i ostajete u gotovini.`;
      return `Dan ${t + 1}. Zatvaranje ${pocF(c[t])}, pre ${s.n} dana ${pocF(ind.staro[t])}, prinos unazad R = ${pocF(ind.mom[t] * 100, 1)}%. R je ${ind.mom[t] > 0 ? 'veći' : 'manji ili jednak'} od nule, pa je signal ${sig[t]}.`;
    }
  }
};

const pocSim = id => ({
  render: key => pgShell(key, 'Strategija korak po korak', 'simulirane cene, ne SPY', [
    ...pocDef[id].kontrole, ['range', 't', 'Prikaži do dana t', 1, pocN, 1, pocN, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Cena, indikator i pozicija strategije"></canvas>
     ${pgLegend([['Kupovina (signal 0 u 1)', pgPalette.a], ['Prodaja (signal 1 u 0)', pgPalette.b], ['Izabrani dan t', pgPalette.gold]])}
     <p class="ta-feedback" data-f></p>
     <div class="ta-readout" data-read></div>
     <p class="micro">Cene su simulirane, pa rezultati nemaju veze sa pravim tržištem. Pravi rezultati na SPY nalaze se u tabeli ispod.</p>
     <div class="table-wrap" data-t></div>`),
  bind: key => pgWire(key, (root, s) => {
    const def = pocDef[id], c = pocCene, N = pocN, t = Math.min(N, Math.max(1, s.t)) - 1;
    const {sig, ind} = def.racun(c, s);
    const cut = a => a.map((v, i) => i <= t ? v : NaN);
    const pos = [0, ...sig.slice(0, N - 1)];
    let cap = 1, bh = 1, buys = 0, sells = 0;
    for (let i = 1; i <= t; i++) {
      const r = c[i] / c[i - 1] - 1;
      cap *= 1 + pos[i] * r - 0.001 * Math.abs(pos[i] - pos[i - 1]); bh *= 1 + r;
      if (pos[i] > pos[i - 1]) buys++; if (pos[i] < pos[i - 1]) sells++;
    }
    const buyM = [], sellM = [];
    for (let i = 1; i <= t; i++) { if (sig[i] === 1 && sig[i - 1] === 0) buyM.push({i, y: c[i], type: 'up', color: pgPalette.a}); if (sig[i] === 0 && sig[i - 1] === 1) sellM.push({i, y: c[i], type: 'down', color: pgPalette.b}); }
    const paneli = def.paneli(c, s, id, ind, cut);
    paneli[0].markers = [...buyM, ...sellM, {i: t, y: c[t], type: 'circle', r: 5, color: pgPalette.gold}];
    paneli.push({weight: 0.9, label: 'Signal na zatvaranju (1 držite, 0 gotovina)', min: -0.2, max: 1.2, lines: [{values: cut(sig.map(x => x)), color: pgPalette.d, width: 2, name: 'Signal'}]});
    pgChart(root.querySelector('[data-c]'), {height: window.innerWidth < 600 ? 360 : 420, n: N, panels: paneli, xLabel: 'Dan', xTick: i => String(i + 1)});
    const prom = sig[t] !== (t ? sig[t - 1] : 0) ? `Signal se promenio sa ${t ? sig[t - 1] : 0} na ${sig[t]}, pa se dana ${t + 2} ${sig[t] ? 'kupuje' : 'prodaje'}, uz trošak 0,1%.` : `Signal je isti kao prethodnog dana, pa se pozicija ne menja.`;
    root.querySelector('[data-f]').textContent = def.tekst(c, s, t, ind, sig) + ' ' + prom;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Pozicija na dan t', pos[t] ? '1, držite' : '0, gotovina'], ['Pozicija sutra', sig[t] ? '1, držite' : '0, gotovina'],
      ['Kupovina do dana t', String(buys)], ['Kapital strategije', pocF(cap * 100, 1)], ['Kapital kupi i drži', pocF(bh * 100, 1)]
    ]);
    const D = window.strategijeSeminar;
    if (D && D[id]) {
      const S = D[id], re = (n, m) => `<tr><th scope="row">${n}</th><td>${pocF(m[0] * 100, 1)}%</td><td>${pocF(m[1])}</td><td>${pocF(m[2] * 100, 1)}%</td><td>${Math.round(m[3] * 100)}%</td><td>${m[4]}</td></tr>`;
      root.querySelector('[data-t]').innerHTML = `<table><caption>Rezultati na SPY, početni parametri ${esc(S.pocetni.join(' i '))}</caption><thead><tr><th scope="col">Period</th><th scope="col">Godišnji prinos</th><th scope="col">Šarp</th><th scope="col">Najveći pad</th><th scope="col">U tržištu</th><th scope="col">Kupovina</th></tr></thead><tbody>${re('Trening 2016–2021', S.res.trening)}${re('Test 2022–2024', S.res.test)}${re('Ranije 2005–2015', S.res.ranije)}${re('Kupi i drži, test', D.bh.test)}</tbody></table>`;
    }
  })
});
['s1', 's2', 's3', 's4'].forEach(id => { stepWidgets['pocetnaSim_' + id] = pocSim(id); });

spojiTok();

/* ===== Stvarni SPY, kapital, pad, pozicija i trgovine za početne parametre svake strategije ===== */
const serSe = id => ({
  render: key => pgShell(key, 'Strategija na stvarnom SPY, 2016. do novembra 2024.', 'početni parametri', [
    ['check', 'oznake', 'Prikaži kupovine i prodaje', true]
  ], `<canvas class="ta-canvas" data-c aria-label="Kapital strategije i Kupi i drži, pad od prethodnog vrha i pozicija"></canvas>
     ${pgLegend([['Strategija posle troškova', pgPalette.a], ['Kupi i drži', pgPalette.b], ['Kupovina', pgPalette.a], ['Prodaja', pgPalette.d], ['Osenčeno je test razdoblje od 2022.', '#cfe0ea']])}
     <p class="ta-feedback" data-f></p>
     <div class="ta-readout" data-read></div>
     <p class="micro">Kapital je normalizovan na 1 na početku, prikazan je jednom nedeljno i računat je posle troška od 0,1% po promeni pozicije. Pad je najgori u svakom petodnevnom razmaku. Cene se ne objavljuju.</p>
     <div class="table-wrap" data-god></div>
     <div class="table-wrap pg-skrol" data-trg></div>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.strategijeSerije, S = D && D[id];
    if (!S) { root.querySelector('[data-f]').textContent = 'Podaci nisu učitani.'; return; }
    const f = (x, k = 1) => (x * 100).toFixed(k).replace('.', ',') + '%', n = S.datumi.length;
    const pos = S.datumi.map(d => S.trgovine.some(t => t[0] <= d && (t[1] === null || d < t[1])) ? 1 : 0);
    const at = d => { let j = 0; while (j < n - 1 && S.datumi[j] < d) j++; return j; };
    const mk = [];
    if (s.oznake) S.trgovine.forEach(t => {
      mk.push({i: at(t[0]), y: S.kapital[at(t[0])], type: 'up', color: pgPalette.a});
      if (t[1]) mk.push({i: at(t[1]), y: S.kapital[at(t[1])], type: 'down', color: pgPalette.d});
    });
    const god = d => d.slice(0, 4);
    pgChart(root.querySelector('[data-c]'), {
      height: window.innerWidth < 600 ? 380 : 460, n, xLabel: 'Mesec i godina', xTick: i => S.datumi[i].slice(5, 7) + '.' + S.datumi[i].slice(0, 4), hoverTitle: i => 'Nedelja koja se završava ' + S.datumi[i],
      shade: {from: at('2022-01-03'), to: n - 1, label: 'test'},
      panels: [
        {weight: 1.7, label: 'Kapital (početak = 1)', lines: [{values: S.kapital, color: pgPalette.a, width: 2.4, name: 'Strategija'}, {values: S.bh, color: pgPalette.b, width: 1.8, name: 'Kupi i drži'}], markers: mk},
        {weight: 0.9, label: 'Pad od prethodnog vrha', min: Math.floor(Math.min(...S.padBh) * 10) / 10, max: 0.02, fmt: v => (v * 100).toFixed(0) + '%', lines: [{values: S.padBh, color: pgPalette.b, width: 1.6, name: 'Kupi i drži'}, {values: S.pad, color: pgPalette.a, width: 2.2, name: 'Strategija'}]},
        {weight: 0.55, label: 'Pozicija (1 drži, 0 gotovina)', min: -0.2, max: 1.2, fmt: v => (Math.abs(v) < 0.05 || Math.abs(v - 1) < 0.05) ? v.toFixed(0) : '', lines: [{values: pos, color: pgPalette.d, width: 2, name: 'Pozicija'}]}
      ]
    });
    const t = S.trgovine, w = t.filter(x => x[2] > 0).length, pr = t.map(x => x[2]), dn = t.map(x => x[3]);
    const un = Math.round(pos.reduce((a, b) => a + b, 0) / n * 100);
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Broj trgovina', String(t.length)], ['Dobitnih', `${w} od ${t.length}, ${Math.round(w / t.length * 100)}%`],
      ['Prosečna trgovina', f(pr.reduce((a, b) => a + b, 0) / t.length, 2)], ['Najbolja, najgora', `${f(Math.max(...pr))}, ${f(Math.min(...pr))}`],
      ['Prosečno trajanje', Math.round(dn.reduce((a, b) => a + b, 0) / t.length) + ' dana'], ['Najduža pozicija', Math.max(...dn) + ' dana'],
      ['Najveći pad strategije, Kupi i drži', `${f(Math.min(...S.pad), 1)}, ${f(Math.min(...S.padBh), 1)}`]
    ]);
    root.querySelector('[data-f]').textContent = `Kapital od 1 narastao je do ${S.kapital[n - 1].toFixed(2).replace('.', ',')} za strategiju i do ${S.bh[n - 1].toFixed(2).replace('.', ',')} za Kupi i drži. Nedeljna tačka pokazuje stanje na kraju nedelje, a pozicija u donjem panelu je 1 kada se drži SPY. Pređite mišem preko grafikona da biste videli vrednosti.`;
    root.querySelector('[data-god]').innerHTML = `<table><caption>Prinos po godinama posle troškova</caption><thead><tr><th scope="col">Godina</th><th scope="col">Strategija</th><th scope="col">Kupi i drži</th><th scope="col">Razlika</th><th scope="col">Dana u tržištu</th></tr></thead><tbody>${Object.entries(S.godine).map(([y, v]) => `<tr><th scope="row">${y}</th><td>${f(v[0])}</td><td>${f(v[1])}</td><td>${f(v[0] - v[1])}</td><td>${Math.round(v[2] * 100)}%</td></tr>`).join('')}</tbody></table>`;
    root.querySelector('[data-trg]').innerHTML = `<table><caption>Sve trgovine, redom, prinos posle troškova obe strane</caption><thead><tr><th scope="col">Ulaz</th><th scope="col">Izlaz</th><th scope="col">Dana</th><th scope="col">Prinos</th></tr></thead><tbody>${t.map(x => `<tr><td>${x[0]}</td><td>${x[1] || 'još otvorena'}</td><td>${x[3]}</td><td>${f(x[2], 2)}</td></tr>`).join('')}</tbody></table>`;
  })
});
['s1', 's2', 's3', 's4'].forEach(id => { stepWidgets['pocetnaStvarno_' + id] = serSe(id); });

/* Dopuna prema scenariju termina 12, Bajesova optimizacija */
(function () {
  const d = koraci['2-4/c3'];
  if (d) d.theory = (d.theory || []).concat([
    "Razlika prema genetskom algoritmu je u pamćenju. Genetski algoritam pamti samo trenutnu populaciju, a Bajesova optimizacija (Bayesian optimization) sve dosadašnje pokušaje, pa iz njih gradi model koji procenjuje gde je rezultat verovatno dobar i gde je neizvesnost velika.",
    "U biblioteci Optuna podrazumevani postupak je TPE (Tree-structured Parzen Estimator). On pokušaje deli na bolju i goru grupu i bira parametre koji više liče na bolju grupu nego na goru. U vežbi se zadaju 100 pokušaja (n_trials = 100) i seme 0, pa svi dobijaju iste brojeve, a svaki pokušaj se ocenjuje isključivo na treningu.",
    "Sva tri postupka, mreža, genetski algoritam i Bajesova optimizacija, traže maksimum na istim podacima. Zato svaki od njih prilagođava parametre šumu u treningu, a koliko je prilagođavanje štetno proverava se tek na testu i u četiri provere (pad na testu, mesto izabranog izbora među svim kombinacijama, korelacija rangova na treningu i testu, plato)."
  ]);
})();

/* Zaključak vežbe, termin 12 */
Object.assign(koraci, {
  'p12-zakljucak': {
    theory: [
      'Izbor parametara je učenje. U trgovini se trening zove in-sample, a test out-of-sample. Ako parametre biramo gledajući ceo period, rezultat na tom periodu je lažno dobar, jer su parametri prilagođeni baš tim podacima. Vremenska serija se deli po vremenu, a ne nasumično, jer test mora da bude posle treninga. Test je obično 20% do 35% podataka i poželjno je da sadrži drugačije tržište od treninga. U vežbi je trening 2016. do 2021, a test 2022. do novembra 2024, pa su u testu i pad iz 2022. i rast 2023. i 2024.',
      'Funkcija cilja je broj koji optimizacija povećava. U vežbi je to Šarp posle troškova, prinos po jedinici rizika. Kada bi se povećavao samo prinos, optimizacija bi birala najrizičnije strategije. Na treningu se bira sve, i parametri i to koju strategiju uopšte koristimo.',
      'Redosled rada je podela na trening i test, optimizacija samo na treningu i tek na kraju provera. Izbor postupka zavisi od problema. Pretraga po mreži koristi se kada su 1 do 2 parametra i želimo da vidimo celu mapu. Genetski algoritam koristi se kada ima više parametara i prostor je prevelik za pun grid, jer MACD sa brzim prosekom od 2 do 30, sporim od 10 do 100 i signalnim od 2 do 30 ima 29 · 91 · 29 = 76.531 kombinaciju. Bajesova optimizacija koristi se kada je svako pokretanje skupo i želimo što manje pokušaja.',
      'Optimizacija ima smisla samo ako prođe provere. Prva provera je pad Šarpa na testu, koji mora biti mali, a optimizovana strategija na testu mora biti bolja od one sa parametrima iz knjige. Druga provera je mesto izabrane kombinacije među svima na testu, koje mora biti među boljima. Treća je Spirmanov koeficijent između ranga na treningu i ranga na testu, koji mora biti jasno pozitivan. Četvrta proverava da li je izbor na platou ili je usamljena ćelija. Walk-forward mora biti bolji od fiksnih parametara.',
      'Ako provere kažu da optimizacija nema smisla, to je takođe rezultat. Tada se koriste parametri iz knjige i ne troši se vreme na traženje šuma. Isti postupci i iste provere važe za hiperparametre bilo kog modela mašinskog učenja.'
    ],
    table: {
      headers: ['Provera', 'Ima smisla', 'Nema smisla'],
      rows: [
        ['1. pad na testu', 'mali, a na testu bolja od knjige', 'veliki, ili lošija od knjige'],
        ['2. mesto na testu', 'među boljim kombinacijama', 'oko sredine ili ispod'],
        ['3. Spirman trening i test', 'jasno pozitivan', 'blizu nule ili negativan'],
        ['4. plato ili šiljak', 'izbor je na platou', 'usamljena ćelija'],
        ['walk-forward', 'bolji od fiksnih parametara', 'nije bolji']
      ]
    },
    formulas: [
      ['Broj kombinacija punog grida', 'K = k₁ · k₂ · … · kₘ', 'MACD 12/26/9 raspon daje 76.531'],
      ['Izbor i pošten test', 'θ* = argmax Ŝ(θ; trening),  ocena = Ŝ(θ*; test)']
    ],
    exampleIntro: ['Optimizacija prozora Bolindžerovih traka daje najbolji prozor na treningu, a drugi na celom periodu.'],
    guided: [
      ['Izaberite prozor pošteno.', 'Bira se prozor sa najvećim Šarpom na treningu, pa se njegov rezultat čita na testu. To je rezultat koji bismo zaista dobili.'],
      ['Izaberite prozor sa curenjem.', 'Bira se prozor sa najvećim Šarpom na celom periodu, koji uključuje test. Na testu izgleda jednako dobro ili bolje, ali samo zato što je izbor video test.'],
      ['Uporedite sa parametrima iz knjige.', 'Knjiga je pošten konkurent, jer njene parametre nismo birali gledajući naše podatke. Ako optimizovana strategija na testu nije bolja, koristi se knjiga.'],
      ['Proverite sve četiri provere.', 'Pad na testu, mesto na testu, Spirman i plato daju zajedno sliku da li je prednost stvarna ili je sreća od mnogo pokušaja.']
    ],
    experiment: [
      'Na mapi iz drugog poglavlja izaberite izolovanu ćeliju i ćeliju na platou. Zapišite rezultat obe na testu i objasnite koja je pouzdanija.'
    ],
    practice: [
      'U radu navedite funkciju cilja, trening i test periode, broj isprobanih kombinacija i sve četiri provere. Rezultat na testu iznesite jednom, a pri tom uvek uporedite sa parametrima iz knjige i sa kupi i drži.'
    ]
  }
});
