/* Sadržaj lekcije koji se učitava tek kad se ona otvori: koraci, simulacije, dopune i slučajevi iz prakse. */
Object.assign(koraci, {
  'termin-4': {
    theory: [
      "Hipoteza tvrdi nešto o prosečnom ishodu posle određenog događaja, dok strategija mora da kaže kada tačno kupujete, koliko dugo držite poziciju i koliko vas svaki nalog košta.",
      "Da bi se hipoteza mogla proveriti, prag i horizont zadajete unapred. Signal je dan u kome je prinos manji od minus praga, na primer od −1%, a ishod je prinos naredne sesije. Prosečan ishod posle signala ima smisla samo uz poređenje sa osnovom, odnosno sa prosekom svih sesija. Pozitivan prosek posle pada ništa ne dokazuje ako je i prosečna sesija jednako pozitivna.",
      "Razlika dva proseka nosi i slučajnu grešku. Standardna greška proseka posle signala jednaka je standardnoj devijaciji tih ishoda podeljenoj korenom broja signala, pa sa manje signala brzo raste. Odnos razlike i standardne greške je t vrednost. Kada je ona manja od približno dva, uzorak ne razlikuje efekat od slučaja. Viši prag daje izraženiji prosečan efekat, ali na manjem broju slučajeva, pa dokaz zbog toga ne mora biti jači.",
      "Signal je poznat tek na zatvaranju dana pada. Pravilo zato drži poziciju od tog zatvaranja do sledećeg, što je u praksi približno ostvarivo nalogom pred zatvaranje berze. Strožija varijanta kupuje na otvaranju narednog dana i propušta deo oporavka koji se dogodi preko noći. Kod uzastopnih signala pozicija ostaje otvorena, a trošak se plaća pri svakom ulasku i svakom izlasku.",
      "Uslovni prosek ne govori koliko često pravilo menja poziciju. Pravilo koje je u tržištu samo nekoliko procenata dana ima i mali godišnji prinos, iako je svaki njegov dan u proseku dobar. Svaka promena pozicije nosi trošak, pa je gubitak godišnjeg prinosa približno jednak broju promena godišnje pomnoženom troškom po promeni. Pravilo se zato uvek poredi sa strategijom kupi i drži, i to po neto godišnjem prinosu i po Šarpovom raciju.",
      "Šarpov racio meri prinos po jedinici volatilnosti. Pravilo koje je retko u tržištu ima malu volatilnost, pa može imati viši Šarpov racio od indeksa, a ipak donositi manje novca. Ova dva pokazatelja zato čitate zajedno."
    ],
    formulas: [
      ['Signal', 'sₜ = 1 ako je rₜ < −prag, inače sₜ = 0'],
      ['Ishod posle signala', 'r̄₁ = prosek rₜ₊₁ u danima sa sₜ = 1'],
      ['Razlika i t vrednost', 'Δ = r̄₁ − r̄,   t = Δ / (σ₁ / √n₁)'],
      ['Neto prinos pravila', 'rᴾₜ₊₁ = sₜ · rₜ₊₁ − c · |sₜ − sₜ₋₁|'],
      ['Gubitak zbog troška', 'približno broj promena godišnje · c']
    ],
    exampleIntro: [
      "U svesci za termin 3 ova hipoteza je proverena na stvarnim dnevnim cenama SPY. Pravilo drži SPY samo dan posle dana pada, a trošak je 0,1% po promeni pozicije."
    ],
    guided: [
      ['Izračunajte osnovu.', 'Prosečan dnevni prinos SPY za sve dane iznosi 0,061%. Sa tim brojem poredite svaki uslovni prosek.'],
      ['Izračunajte uslovne proseke.', 'Posle dana pada naredna sesija u proseku donosi 0,089%, a posle dana rasta 0,039%. Razlika od oko 0,03 procentna poena ide u smeru hipoteze.'],
      ['Pretvorite hipotezu u pravilo.', 'Pozicija je 1 dan posle dana pada i 0 u ostalim danima. Pravilo je u tržištu 44,3% dana.'],
      ['Uporedite pravilo bez troškova sa osnovom.', 'Šarpov racio pravila je 0,717, a strategije kupi i drži 0,866. Pravilo zaostaje već pre troškova, jer propušta više od polovine dana u kojima indeks raste.'],
      ['Uračunajte troškove.', 'Pravilo menja poziciju 1.136 puta. Uz 0,1% po promeni Šarpov racio pada na −0,224, a godišnji prinos na −3,9%, dok kupi i drži donosi 14,9% godišnje.'],
      ['Zapišite zaključak.', 'Uslovni prosek ide u smeru hipoteze, ali je razlika premala da pokrije troškove čestih promena. Hipoteza ima osnova, a strategija ne.']
    ],
    experiment: [
      'Simulacija koristi sintetičku seriju od 2.231 dana sa istim prosekom i volatilnošću kao dnevni prinosi SPY i sa blagom negativnom autokorelacijom, pa je efekat oporavka u njoj izraženiji nego u stvarnim podacima. Pri trošku 0 pomerajte prag od 0,5% do 3% i zapišite pri kom pragu je razlika proseka najveća, a pri kom je t vrednost najveća. Zatim postavite prag na 1% i povećavajte trošak dok Šarpov racio pravila ne padne ispod Šarpovog racija kupi i drži.'
    ],
    practice: [
      "Uslovni prosek je prvi filter za svaku ideju. Kvantitativni analitičari pre pisanja strategije proveravaju da li efekat postoji i koliko je velik u odnosu na troškove, a pravilo grade tek posle toga."
    ]
  },
  '2-5/c3': {
    theory: [
      "Pravilo zapisujete do kraja, zajedno sa izvršenjem i troškom. Parametre birate samo na razvojnom periodu, a skriveni test otkrivate jednom, kada su parametri zamrznuti.",
      "Pravila se mogu zasnivati na stanju ili na događaju. Kod pravila zasnovanog na stanju pozicija je otvorena dokle god važi uslov, na primer dok je MACD iznad signalne linije ili dok je SMA(5) iznad SMA(20). Takva pravila prirodno prate trend. Kod pravila zasnovanog na događaju ulaz i izlaz su odvojeni uslovi, na primer ulaz kada RSI padne ispod 30 i izlaz kada pređe 50, pa pravilo između njih pamti otvorenu poziciju. Ova pravila češće služe za povratak ka proseku.",
      "Pravilo je potpuno tek kada odgovara na pet pitanja. To su uslov ulaza, uslov izlaza, trenutak izvršenja, trošak i postupak sa pozicijom koja je otvorena na kraju perioda. U simulaciji se signal računa na zatvorenoj sveći t, nalog se izvršava na otvaranju sveće t + 1, a moguća je samo kupovna pozicija ili gotovina. Pozicija otvorena na kraju vrednuje se po poslednjem zatvaranju, bez prinudne prodaje.",
      "Filter je dodatni uslov za ulaz. Filter trenda dopušta kupovinu samo dok je zatvaranje iznad SMA(200), a filter obima samo kada je relativni obim najmanje 1,2. Filter smanjuje broj naloga i često i najveći pad, ali može izbaciti upravo dobre ulaze, pa se njegova korist meri, a ne pretpostavlja.",
      "Razvojni period služi za izbor pravila i parametara. Test period se ne gleda dok izbor nije završen, jer svaki pogled na test i njega pretvara u razvojni period. Ako posle otkrivanja testa promenite pravilo, za poštenu proveru vam treba novi, kasniji period. Na testu od nekoliko desetina sesija i sa malo naloga razlika između pravila često je slučajna, pa uz rezultat uvek navodite i broj naloga.",
      "Svako pravilo se poredi sa strategijom kupi i drži na istom periodu i uz isti trošak. Pravilo ima smisla ako donosi veći prinos uz isti rizik ili isti prinos uz manji rizik, pa se pored prinosa prate najveći pad od vrha i udeo vremena provedenog u tržištu."
    ],
    formulas: [
      ['Izvršenje', 'signal na zatvaranju t, nalog po otvaranju t + 1'],
      ['Kapital', 'Vₜ = Vₜ₋₁ · (1 + rᴾₜ),   V₀ = 100'],
      ['Trošak naloga', 'pri svakoj promeni pozicije V se množi sa (1 − c)'],
      ['Pad od vrha', 'DDₜ = Vₜ / max(V₀ … Vₜ) − 1'],
      ['Odnos prinosa i pada', 'ukupan prinos / |najveći pad|']
    ],
    exampleIntro: ['Na kraju dana t MACD prelazi iznad signalne linije. Sledeće otvaranje je 103, a zatvaranje tog dana 105. Trošak je 0,1% po nalogu, a kapital pre ulaza 100. Proverite prvi nalog ručno, pa ga uporedite sa tabelom naloga u simulatoru.'],
    guided: [
      ['Odredite trenutak odluke.', 'Signal je poznat tek na zatvaranju dana t, pa se nalog šalje za otvaranje dana t + 1. Po ceni zatvaranja dana t više ne možete da kupite.'],
      ['Obračunajte trošak ulaza.', 'Kupovina po 103 umanjuje kapital za 0,1%, sa 100 na 99,9.'],
      ['Obračunajte prvi dan u poziciji.', 'Od otvaranja do zatvaranja cena raste sa 103 na 105, odnosno za 1,94%. Kapital je 99,9 · 105 / 103 ≈ 101,84.'],
      ['Pratite naredne dane.', 'Dok uslov važi, pozicija ostaje otvorena bez novog troška. Prvi dan kada MACD padne na signalnu liniju ili ispod nje daje nalog za prodaju na sledećem otvaranju i još jedan trošak od 0,1%.'],
      ['Uporedite sa osnovom.', 'Kupi i drži kupuje na prvom otvaranju perioda i trošak plaća jednom. Rezultat pravila čitate samo u odnosu na tu liniju, na istim sesijama.']
    ],
    experiment: [
      'Izaberite seriju „Bočno kretanje · lažni prelazi“ i trošak od 10 baznih poena. Na razvojnom periodu uporedite MACD i Bollinger trake i zapišite prinos i broj naloga za oba pravila. Zatim podignite trošak na 50 baznih poena i proverite koje pravilo gubi više i zašto. Na kraju izaberite bolje pravilo, zamrznite parametre, otkrijte test i zapišite da li je prednost opstala.'
    ],
    practice: [
      "Pre nego što strategiju puste u rad sa stvarnim novcem, kvantitativni timovi je testiraju na istorijskim podacima sa realističnim troškovima, a zatim je nekoliko meseci prate na demo računu ili sa malim iznosom. Kapital se povećava tek kada se rezultati u stvarnom vremenu slažu sa testom."
    ]
  },
  'termin-11': {
    theory: [
      'Pravilo daje dva logička niza. Uslov ulaza uₜ i uslov izlaza zₜ zavise samo od cena do dana t. Funkcija drzi od njih pravi stanje pozicije. Na dan ulaza stanje je 1, na dan izlaza 0, a u svim ostalim danima ostaje kao prethodnog dana. Kada su istog dana ispunjena oba uslova, prednost ima ulaz.',
      'U pandas-u ovo ide bez petlje. Izraz ulaz.astype(float).where(ulaz | izlaz) upisuje 1 na dan ulaza, 0 na dan izlaza i NaN u ostale dane. Metoda ffill() zatim prenosi poslednje poznato stanje unapred, a fillna(0) popunjava dane pre prvog signala.',
      'Stanje izračunato na zatvaranju dana t zarađuje tek prinos narednog dana, pa se pozicija pomera za jedan dan metodom shift(1). Bez tog pomeranja pozicija koristi cenu zatvaranja pre nego što je ona postojala, pa rezultat ne opisuje nijednu ostvarivu strategiju. Trošak se plaća pri svakoj promeni pozicije, pa se od prinosa oduzima c · |pₜ − pₜ₋₁|.',
      'Vežba poredi četiri pravila. MACD > signal drži poziciju dok je razlika EMA(12) i EMA(26) iznad svoje EMA(9) i prati trend. RSI(14) 30/50 ulazi kada indikator padne ispod 30, a izlazi kada pređe 50. RSI(2) bez filtera ulazi kada je RSI(2) ispod 10, a izlazi kada zatvaranje pređe SMA(5), po pravilu Larija Konorsa (Larry Connors). Četvrto pravilo je isto, ali ulaz dopušta samo dok je zatvaranje iznad SMA(200).',
      'Ovakav test važi uz četiri pretpostavke. Signal je poznat na zatvaranju, a nalog se izvršava po toj ceni, što je u praksi približno ostvarivo nalogom pred zatvaranje berze (market on close). Trošak je isti za svaki nalog, što je za SPY i mali nalog razumno. Cene su prilagođene za dividende, pa ih kupi i drži dobija u celosti, a pravilo samo dok je u poziciji. Novac van tržišta ne donosi kamatu, što potcenjuje pravila koja su retko u tržištu.'
    ],
    formulas: [
      ['Stanje pozicije', 'sₜ = 1 ako uₜ,   sₜ = 0 ako zₜ i nije uₜ,   inače sₜ = sₜ₋₁'],
      ['Pozicija koja zarađuje', 'pₜ = sₜ₋₁,   u kodu shift(1)'],
      ['Neto prinos', 'rᴾₜ = pₜ · rₜ − c · |pₜ − pₜ₋₁|'],
      ['EMA', 'eₜ = α · cₜ + (1 − α) · eₜ₋₁,   α = 2 / (n + 1)'],
      ['RSI', 'RSI = 100 − 100 / (1 + G / L)', 'G i L su Vajlderovi proseci rasta i pada, sa α = 1 / n']
    ],
    exampleIntro: [
      "Prvi grafikon ispod koristi dvanaest izmišljenih cena. Ulaz je uključen na dane 3 i 9, a izlaz na dane 6 i 11, uz trošak od 0,1% po promeni pozicije."
    ],
    guided: [
      ['Zapišite uslove.', 'Ulaz važi na dane 3 i 9, izlaz na dane 6 i 11. Dan 3 je posle dva dana pada, sa cenom 97,1.'],
      ['Primenite drzi.', 'Stanje je 1 od dana 3 do dana 5, jer ffill() prenosi jedinicu do prvog izlaza na dan 6. Zatim je 0 sve do ulaza na dan 9, pa 1 na dane 9 i 10.'],
      ['Pomerite stanje za jedan dan.', 'Pozicija koja zarađuje je 1 na dane 4, 5 i 6 i na dane 10 i 11. Signal sa zatvaranja dana 3 zarađuje tek rast dana 4, sa 97,1 na 98,3.'],
      ['Obračunajte troškove.', 'Pozicija se menja četiri puta, na dane 4, 7, 10 i 12, pa se četiri puta oduzima po 0,1%.'],
      ['Saberite rezultat.', 'Pet dana u poziciji daje strategiji 6,15% posle troškova, dok kupi i drži u istih dvanaest dana donosi 1,40%.'],
      ['Uklonite pomeranje.', 'Bez shift(1) pozicija dobija i prinos dana na koji je signal nastao, pa rezultat pada na 0,61%. Pravilo je isto, a razlika od 5,54 procentna poena potiče samo od toga koji dan pozicija zarađuje.']
    ],
    experiment: [
      'U prvom grafikonu uključite izlaz i na dan 3, tako da je taj dan istovremeno i ulaz i izlaz, i proverite da li se stanje menja. Zatim prebacite na „Bez shift(1)“ i objasnite zašto se rezultat menja. U drugom grafikonu, na sintetičkoj seriji i periodu „Ceo period“, nađite pravilo sa najviše promena pozicije godišnje i zapišite koliko godišnjeg prinosa ono izgubi kada trošak poraste sa 0 na 0,5%.'
    ],
    practice: [
      "Pretvaranje signala u pozicije je mesto na kome nastaje najveći broj grešaka u testovima. Iskusni analitičari zato pre bilo kakvog zbirnog rezultata ispišu tabelu sa signalom, stanjem i pozicijom za nekoliko dana i ručno provere prvi nalog."
    ]
  },
  'p11-merila': {
    theory: [
      'Iz niza dnevnih prinosa strategije računa se vrednost jedne uložene jedinice Vₜ. Godišnji prinos je geometrijski, uz 252 dana trgovanja u godini. Volatilnost je standardna devijacija dnevnih prinosa pomnožena sa √252. Šarpov racio (Sharpe ratio) je u vežbi prosečan dnevni prinos podeljen standardnom devijacijom i pomnožen sa √252, uz bezrizičnu stopu nula.',
      'Najveći pad (maximum drawdown) je najdublji pad vrednosti ispod prethodnog vrha i meri se hronološki, od vrha do kasnijeg dna. Razlika najvećeg i najmanjeg stanja nije isto, jer kada je najmanje stanje nastupilo pre najvećeg, ta razlika meri rast. Pad od D traži rast od 1 / (1 − D) − 1 samo za povratak na vrh, pa je pad SPY od 33,7% u martu 2020. tražio rast od 50,9%. Zato se prinos stavlja u odnos sa padom, kao Kalmarov racio (Calmar ratio) ili kao faktor oporavka.',
      'Za pojedinačne naloge, odnosno nizove uzastopnih dana u poziciji, računaju se uspešnost, kao udeo dobitnih naloga, i profitni faktor (profit factor), kao odnos zbira dobitaka i apsolutnog zbira gubitaka. Uspešnost sama ne govori da li je pravilo isplativo. Očekivani ishod naloga zavisi i od prosečnog dobitka i prosečnog gubitka, pa pravilo sa 80% dobitnih naloga može gubiti, a pravilo sa 35% zarađivati.',
      'Neto profit i profitni faktor ne zavise od redosleda naloga, ali najveći pad i najduži niz gubitaka zavise. Ista lista naloga u drugom redosledu daje drugi pad, pa je i istorijski najveći pad samo jedna od mogućih vrednosti.',
      'Da li je razlika stvarna, proverava se na dnevnim razlikama dₜ = rᴾₜ − rₜ. Test proverava da li je njihova očekivana vrednost nula i pretpostavlja da su razlike približno nezavisne. Pozicija traje više dana i volatilnost se grupiše, pa je standardna greška u praksi potcenjena, a otpornije varijante su Newey-West standardna greška i blok bootstrap. Test poredi prosečne prinose, a ne Šarpov racio, pa pravilo sa manjom volatilnošću može imati viši Šarpov racio i istovremeno negativnu prosečnu razliku.',
      'Kada isto pitanje postavite za m pravila, verovatnoća bar jednog lažnog nalaza na nivou α raste na 1 − (1 − α)ᵐ, što je za pet pravila i α = 0,05 oko 22,6%. Bonferonijeva korekcija zato traži p < α / m, odnosno p < 0,01 za pet pravila.'
    ],
    formulas: [
      ['Godišnji prinos', '(Vₙ)^(252 / n) − 1'],
      ['Šarpov racio', '(r̄ / s) · √252'],
      ['Najveći pad', 'MDD = min (Vₜ / max(V₀ … Vₜ) − 1)'],
      ['Potreban oporavak', '1 / (1 − D) − 1'],
      ['Profitni faktor', 'zbir dobitaka / |zbir gubitaka|'],
      ['Očekivanje naloga', 'E = p · W̄ − (1 − p) · L̄,   E > 0 kada je p > L̄ / (W̄ + L̄)'],
      ['t statistika', 't = d̄ / (s_d / √n)']
    ],
    exampleIntro: [
      "MACD > signal i kupi i drži na SPY od 4. januara 2016. do 29. novembra 2024, uz trošak od 0,1% po promeni pozicije."
    ],
    guided: [
      ['Izračunajte godišnji prinos.', 'MACD > signal donosi 6,79% godišnje, a kupi i drži 14,89%. Po prinosu je kupi i drži jasno bolji.'],
      ['Uporedite rizik.', 'Volatilnost pravila je 10,36%, a kupi i drži 17,89%, jer je pravilo u tržištu samo 52,8% dana. Šarpov racio je 0,69 naspram 0,87, pa kupi i drži vodi i po prinosu po jedinici rizika.'],
      ['Izmerite pad od vrha.', 'Najveći pad pravila je 16,2%, a kupi i drži 33,7%, od 19. februara do 23. marta 2020. Kalmarov racio je 6,79 / 16,2 ≈ 0,42 za pravilo i 14,89 / 33,7 ≈ 0,44 za kupi i drži.'],
      ['Pogledajte naloge.', 'Pravilo je imalo 96 naloga, uspešnost od 49,0% i profitni faktor 1,86. Dobici su u proseku veći od gubitaka, pa pravilo zarađuje iako dobija manje od polovine naloga.'],
      ['Testirajte razliku.', 'Prosečna dnevna razlika prema kupi i drži, preračunata na godinu, iznosi −8,39%, uz t = −1,71 i p = 0,087. Na nivou od 5% ovu razliku ne možete odvojiti od slučaja.'],
      ['Zapišite zaključak.', 'Pravilo prepolovljava najveći pad, ali po svakom merilu prinosa zaostaje. Ono ima smisla samo za ulagača kome je dubina pada važnija od prinosa, i to bez dokaza da razlika nije slučajna.']
    ],
    experiment: [
      'U prikazu šest pravila izaberite trening period i trošak od 0,1% i nađite pravilo sa najvišim Šarpovim raciom. Zatim prebacite na test i zapišite na kom je mestu isto pravilo. U prikazu naloga ostavite prosečan dobitak od 1.500 i gubitak od 1.000 USD, menjajte samo seme i zapišite koji pokazatelji ostaju isti, a koji se menjaju. Na kraju smanjujte uspešnost i nađite najvišu uspešnost pri kojoj je očekivanje po nalogu negativno.'
    ],
    practice: [
      "U izveštajima fondova i u stručnoj literaturi rezultat strategije se navodi uz najveći pad, broj naloga i period testa, a sve češće i uz broj isprobanih varijanti."
    ]
  }
});

/* ===== Simulacije ===== */

/* Deo 1. Hipoteza posle pada na sintetičkoj seriji kalibrisanoj na SPY */
let btPadSerija = null;
function btPadPodaci() {
  if (btPadSerija) return btPadSerija;
  const d = ipStrat.synthetic({n: 2491, mu: 0.000615, sd: 0.011267, phi: -0.12, start: '2015-01-02'}, 26);
  const i0 = d.dates.findIndex(x => x >= '2016-01-04');
  const c = d.close.slice(i0 - 1);
  btPadSerija = {dates: d.dates.slice(i0), r: c.slice(1).map((x, i) => x / c[i] - 1)};
  return btPadSerija;
}
function btPadRun(prag, trosak) {
  const {r} = btPadPodaci();
  let p = 0, V = 1, G = 1, B = 1, promene = 0;
  const posle = [], svi = [], neto = [], kV = [], kG = [], kB = [];
  for (let k = 0; k < r.length; k++) {
    const sig = k > 0 && r[k - 1] < -prag;
    const poz = sig ? 1 : 0, d = Math.abs(poz - p);
    promene += d;
    const g = poz * r[k], n = g - trosak * d;
    G *= 1 + g; V *= 1 + n; B *= 1 + r[k];
    neto.push(n); kV.push(V); kG.push(G); kB.push(B);
    if (k > 0) { svi.push(r[k]); if (sig) posle.push(r[k]); }
    p = poz;
  }
  const god = r.length / 252, ann = v => v ** (1 / god) - 1;
  const m1 = pgMean(posle), m0 = pgMean(svi), se = pgStd(posle) / Math.sqrt(posle.length);
  return {n: posle.length, m1, m0, dif: m1 - m0, se, t: (m1 - m0) / se, promene: promene / god, udeo: posle.length / r.length,
    annG: ann(G), annN: ann(V), annB: ann(B), shN: pgMean(neto) / pgStd(neto) * Math.sqrt(252), shB: pgMean(r) / pgStd(r) * Math.sqrt(252), kV, kG, kB};
}
stepWidgets.poslePada = {
  render: key => pgShell(key, 'Kupovina posle pada', 'sintetička serija kalibrisana na SPY', [
    ['range', 'prag', 'Signal kada dnevni pad pređe', 0.005, 0.03, 0.0025, 0.01, 'pct2'],
    ['range', 'trosak', 'Trošak po promeni pozicije', 0, 0.002, 0.0001, 0, 'pct2']
  ], `<canvas class="ta-canvas" data-c aria-label="Vrednost jedne uložene jedinice za kupi i drži i za pravilo pre i posle troškova"></canvas>
     ${pgLegend([['Kupi i drži', pgPalette.b], ['Pravilo pre troškova', pgPalette.c], ['Pravilo posle troškova', pgPalette.a]])}
     <p class="micro">Hipoteza</p><div class="ta-readout" data-h></div>
     <p class="micro">Strategija</p><div class="ta-readout" data-s></div>
     <p class="ta-feedback" data-f></p>
     <details><summary>Isti račun u pandas-u</summary><pre class="dos-code"><code data-kod></code></pre></details>`),
  bind: key => pgWire(key, (root, s) => {
    const x = btPadRun(s.prag, s.trosak), {dates} = btPadPodaci();
    pgChart(root.querySelector('[data-c]'), {height: 300, n: dates.length, xTick: i => dates[i].slice(0, 4), hoverTitle: i => dates[i],
      panels: [{fmt: v => pgFix(v, 2), label: 'Vrednost 1 uložene jedinice', lines: [
        {values: x.kB, color: pgPalette.b, dash: [5, 4], name: 'Kupi i drži'},
        {values: x.kG, color: pgPalette.c, name: 'Pravilo pre troškova', width: 1.4},
        {values: x.kV, color: pgPalette.a, name: 'Pravilo posle troškova'}]}]});
    const pp = v => pgFix(v * 100, 3) + ' p.p.';
    root.querySelector('[data-h]').innerHTML = pgReadout([['Broj signala', String(x.n)], ['Prosek posle signala', pgPct(x.m1, 3)], ['Prosek svih sesija', pgPct(x.m0, 3)],
      ['Razlika', pp(x.dif)], ['Standardna greška', pp(x.se)], ['t vrednost', pgFix(x.t, 2), x.t >= 2 ? 'pos' : 'neg']]);
    root.querySelector('[data-s]').innerHTML = pgReadout([['Dana u tržištu', pgPct(x.udeo, 1)], ['Promena godišnje', pgFix(x.promene, 1)],
      ['Godišnje pre troškova', pgPct(x.annG, 2)], ['Godišnje posle troškova', pgPct(x.annN, 2), x.annN < x.annB ? 'neg' : 'pos'], ['Kupi i drži godišnje', pgPct(x.annB, 2)],
      ['Šarpov racio pravila', pgFix(x.shN, 2), x.shN < x.shB ? 'neg' : 'pos'], ['Šarpov racio kupi i drži', pgFix(x.shB, 2)]]);
    const gubitak = x.annG - x.annN;
    root.querySelector('[data-f]').textContent = (x.t >= 2
      ? `Posle pada većeg od ${pgFix(s.prag * 100, 2)}% naredna sesija u proseku donosi ${pp(x.dif)} više od obične, a t vrednost ${pgFix(x.t, 2)} pokazuje da razlika nije samo slučajna. `
      : `Razlika od ${pp(x.dif)} je manja od dve standardne greške, pa uzorak od ${x.n} signala ne odvaja efekat od slučaja. `)
      + (s.trosak === 0
        ? `Bez troška se linije pravila pre i posle troškova poklapaju. Pravilo je u tržištu samo ${pgPct(x.udeo, 1)} dana, pa godišnje donosi ${pgPct(x.annN, 2)} naspram ${pgPct(x.annB, 2)} kod kupi i drži.`
        : `Uz ${pgFix(x.promene, 1)} promena godišnje trošak odnosi ${pgFix(gubitak * 100, 2)} procentnih poena godišnjeg prinosa, približno ${pgFix(x.promene, 1)} · ${pgFix(s.trosak * 100, 2)}%.`);
    root.querySelector('[data-kod]').textContent = `import pandas as pd

prag = ${pgFix(s.prag, 4).replace(',', '.')}       # signal kada je dnevni prinos manji od -prag
trosak = ${pgFix(s.trosak, 4).replace(',', '.')}     # trošak po promeni pozicije

r = cene.pct_change()                   # dnevni prost prinos
signal = r < -prag
ishod = r.shift(-1)                     # prinos naredne sesije
print("broj signala", signal.sum())
print("posle signala", ishod[signal].mean(), "sve sesije", ishod.mean())
se = ishod[signal].std() / signal.sum() ** 0.5
print("t", (ishod[signal].mean() - ishod.mean()) / se)

poz = signal.astype(int).shift(1).fillna(0)   # pozicija se drži dan posle signala
neto = poz * r - trosak * poz.diff().abs().fillna(0)
print("godišnje", (1 + neto).prod() ** (252 / len(neto)) - 1)`;
  })
};

/* Deo 2. Simulator pravila sa razvojnim i skrivenim test periodom */
function btPozicije(fills, start, end) {
  const out = []; let p = 0, f = 0;
  for (let i = start; i < end; i++) {
    while (f < fills.length && fills[f].day === i + 1) { p = fills[f].side === 'Kupovina' ? 1 : 0; f++; }
    out.push(p);
  }
  return out;
}
stepWidgets.pravilaTest = {
  render: key => pgShell(key, 'Simulator pravila', 'simulirani dnevni podaci, razvoj i skriveni test', [
    ['select', 'serija', 'Serija', [[0, 'Hammer · oporavak'], [1, 'Hammer · nastavak pada'], [2, 'Shooting star · zaokret naniže'], [3, 'Bočno kretanje · lažni prelazi']], 3],
    ['select', 'pravilo', 'Pravilo', Object.entries(strategyRules).map(([k, v]) => [k, v.label]), 'macd'],
    ['range', 'prag', 'RSI prag ulaza', 5, 40, 5, 30, 'raw'],
    ['range', 'izlaz', 'RSI prag izlaza', 50, 75, 5, 50, 'raw'],
    ['range', 'k', 'Širina trake k', 1, 3, 0.5, 2, 'd1'],
    ['select', 'trosak', 'Trošak po nalogu u baznim poenima', [[0, '0'], [5, '5'], [10, '10'], [25, '25'], [50, '50']], 10],
    ['check', 'trend', 'Filter trenda, zatvaranje iznad SMA(200)', false],
    ['check', 'obim', 'Filter obima, RVOL najmanje 1,2', false]
  ], `<p class="ta-feedback" data-opis></p>
     <div class="ta-controls"><button type="button" class="cta" data-zamrzni>Zamrznite parametre i otkrijte test</button><button type="button" class="secondary" data-novi hidden>Novi eksperiment</button></div>
     <canvas class="ta-canvas" data-c aria-label="Kapital pravila i kupi i drži, sa danima u poziciji"></canvas>
     ${pgLegend([['Pravilo', pgPalette.a], ['Kupi i drži', pgPalette.b], ['Dani u poziciji', pgPalette.c]])}
     <p class="micro" data-st role="status"></p>
     <div class="ta-readout" data-r></div><p class="ta-feedback" data-f></p>
     <details><summary>Nalozi i sesije izvršenja</summary><div data-nalozi></div></details>`),
  bind: key => {
    let otkriven = false, preth = null, cache = {};
    const root = byId('pg-' + key);
    const cleanup = pgWire(key, (root, s) => {
      if (preth !== null && s.pravilo !== preth) {
        root.querySelector('[data-k="prag"]').value = s.pravilo === 'rsi2' ? 10 : 30;
        root.querySelector('[data-k="trend"]').checked = s.pravilo === 'rsi2';
        Object.assign(s, pgRead(root));
      }
      preth = s.pravilo;
      root.querySelector('[data-k="prag"]').closest('label').hidden = !['rsi', 'rsi2'].includes(s.pravilo);
      root.querySelector('[data-k="izlaz"]').closest('label').hidden = s.pravilo !== 'rsi';
      root.querySelector('[data-k="k"]').closest('label').hidden = s.pravilo !== 'bands';
      root.querySelectorAll('[data-k]').forEach(el => { el.disabled = otkriven; });
      root.querySelector('[data-zamrzni]').hidden = otkriven;
      root.querySelector('[data-novi]').hidden = !otkriven;
      root.querySelector('[data-opis]').textContent = strategyRules[s.pravilo].description;
      if (!cache[s.serija]) { const rows = marketSeries(s.serija); cache[s.serija] = {rows, ind: marketIndicators(rows)}; }
      const {rows, ind} = cache[s.serija];
      const cfg = {rule: s.pravilo, threshold: s.prag, exit: s.izlaz, width: s.k, cost: s.trosak, trend: s.trend, volume: s.obim};
      const dev = simulateStrategy(rows, ind, 205, 285, cfg);
      const test = otkriven ? simulateStrategy(rows, ind, 285, marketTotal, cfg) : null;
      const kraj = dev.equity.at(-1), krajB = dev.benchmark.at(-1);
      const strat = [...dev.equity.slice(1), ...(test ? test.equity.slice(1).map(v => v * kraj / 100) : [])];
      const bh = [...dev.benchmark.slice(1), ...(test ? test.benchmark.slice(1).map(v => v * krajB / 100) : [])];
      const poz = [...btPozicije(dev.fills, 205, 285), ...(test ? btPozicije(test.fills, 285, marketTotal) : [])];
      pgChart(root.querySelector('[data-c]'), {height: 330, n: strat.length, xTick: i => String(206 + i), xLabel: 'Sesija',
        shade: test ? {from: 80, to: strat.length - 1} : null,
        panels: [{fmt: v => pgFix(v, 0), label: test ? 'Kapital, test je osenčen' : 'Kapital na razvojnom periodu', lines: [
          {values: bh, color: pgPalette.b, dash: [5, 4], name: 'Kupi i drži'}, {values: strat, color: pgPalette.a, name: 'Pravilo'}]},
        {weight: 0.25, min: 0, max: 1, fmt: v => v === 0 || v === 1 ? String(v) : '', bars: {values: poz, name: 'U poziciji', color: () => pgPalette.c}}]});
      const red = (ime, d) => [[ime + ', pravilo', pgPct(d.equity.at(-1) / 100 - 1, 2), d.equity.at(-1) < d.benchmark.at(-1) ? 'neg' : 'pos'], [ime + ', kupi i drži', pgPct(d.benchmark.at(-1) / 100 - 1, 2)],
        [ime + ', najveći pad', pgPct(d.maxDraw, 2)], [ime + ', nalozi', String(d.count)], [ime + ', u tržištu', pgPct(d.exposure, 1)]];
      root.querySelector('[data-r]').innerHTML = pgReadout([...red('Razvoj', dev), ...(test ? red('Test', test) : [])]);
      root.querySelector('[data-st]').textContent = otkriven
        ? 'Na testu obe linije nastavljaju od vrednosti na kraju razvoja, a brojevi ispod mere svaki period posebno, od 100. Ako ovaj test iskoristite za novi izbor, on postaje razvojni period.'
        : 'Test period od sesije 286 do 365 je sakriven. Menjajte pravilo, pragove, filtere i trošak samo na razvojnom periodu, od sesije 206 do 285.';
      const rp = dev.equity.at(-1) / 100 - 1, rb = dev.benchmark.at(-1) / 100 - 1;
      root.querySelector('[data-f]').textContent = (test
        ? `Na razvoju pravilo ima ${pgPct(rp, 2)} naspram ${pgPct(rb, 2)}, a na testu ${pgPct(test.equity.at(-1) / 100 - 1, 2)} naspram ${pgPct(test.benchmark.at(-1) / 100 - 1, 2)}. `
          + ((rp > rb) === (test.equity.at(-1) > test.benchmark.at(-1)) ? 'Odnos prema kupi i drži je isti na oba perioda.' : 'Odnos prema kupi i drži se na testu promenio, pa razvojni rezultat nije izdržao proveru.')
        : `Pravilo ima ${dev.count} naloga i ${pgPct(rp, 2)} prinosa naspram ${pgPct(rb, 2)} kod kupi i drži. Trošak od ${s.trosak} baznih poena po nalogu ukupno odnosi oko ${pgFix(dev.count * s.trosak / 100, 2)} procentnih poena.`);
      const tabela = (ime, d) => d.fills.map(f => `<tr><td>${ime}</td><td>${f.signal}</td><td>${f.day}</td><td>${f.side}</td><td>${pgFix(f.price, 2)}</td></tr>`).join('');
      const redovi = tabela('Razvoj', dev) + (test ? tabela('Test', test) : '');
      root.querySelector('[data-nalozi]').innerHTML = redovi ? `<div class="table-wrap"><table><thead><tr><th scope="col">Period</th><th scope="col">Sesija odluke</th><th scope="col">Sesija naloga</th><th scope="col">Nalog</th><th scope="col">Otvaranje</th></tr></thead><tbody>${redovi}</tbody></table></div>` : '<p>U ovom periodu nema izvršenih naloga.</p>';
    });
    const osvezi = () => root.querySelector('[data-k]').dispatchEvent(new Event('input'));
    root.querySelector('[data-zamrzni]').addEventListener('click', () => { otkriven = true; osvezi(); root.querySelector('[data-novi]').focus(); });
    root.querySelector('[data-novi]').addEventListener('click', () => { otkriven = false; osvezi(); root.querySelector('[data-k="pravilo"]').focus(); });
    return cleanup;
  }
};

/* Delovi 3 i 4. Prikazi sa SPY podacima i funkcijom drzi iz lekcija-backtest.js */
const btFig = (ime, id) => ({
  render: () => lk.figure(window.lekcijaBacktest.specs[ime]),
  bind: () => { const c = lk.bind(id); lk.renderTex(byId('fig-' + id)); return c; }
});
stepWidgets.btDrzi = btFig('fig1', 'bt-drzi');
stepWidgets.btPravilo = btFig('fig2', 'bt-pravilo');
stepWidgets.btSpy = btFig('fig3', 'bt-spy');
stepWidgets.btGodine = btFig('fig4', 'bt-godine');
stepWidgets.btNalozi = btFig('fig5', 'bt-nalozi');

/* ===== Dopune ===== */
Object.assign(dopuna, {
  'termin-4': {
    primer: {
      naslov: 'Koliko signala je dovoljno',
      uvod: 'Posle 25 signala prosečan ishod je 0,40%, prosek svih sesija 0,06%, a standardna devijacija ishoda posle signala 1,5%.',
      koraci: [
        'Razlika proseka je 0,40 − 0,06 = 0,34 procentna poena.',
        'Standardna greška proseka posle signala je 1,5 / √25 = 0,30 procentnih poena.',
        't vrednost je 0,34 / 0,30 ≈ 1,13, pa je razlika manja od dve standardne greške.',
        'Uz istu razliku i istu devijaciju t vrednost dostiže 2 kada je √n ≥ 2 · 1,5 / 0,34, odnosno pri najmanje 78 signala.'
      ],
      zakljucak: 'Isti prosečan efekat postaje uverljiv tek na dovoljno velikom uzorku, pa broj signala zapisujete uz svaki uslovni prosek.'
    },
    citanje: [
      'Tri linije prikazuju vrednost jedne uložene jedinice. Isprekidana linija je kupi i drži, a dve pune linije su pravilo pre i posle troškova, kao u legendi. Pređite mišem preko grafikona da vidite vrednosti na izabrani dan.',
      'Pri trošku 0 linije pravila pre i posle troškova se poklapaju. Što je razmak između njih veći, to troškovi više troše prednost signala.',
      'Brojevi su podeljeni u dve grupe. Prva meri hipotezu, odnosno razliku proseka i njenu t vrednost, a druga strategiju, odnosno godišnji prinos i Šarpov racio u poređenju sa kupi i drži.'
    ]
  },
  '2-5/c3': {
    primer: {
      naslov: 'Isti signal, drugo izvršenje',
      uvod: 'Signal je poznat na zatvaranju od 100. Sledeće otvaranje je 101,5, a zatvaranje tog dana 102.',
      koraci: [
        'Test koji kupuje po zatvaranju dana signala beleži prvog dana rast od 2%.',
        'Simulator kupuje po otvaranju narednog dana, pa beleži samo rast od 101,5 do 102, odnosno 0,49%.',
        'Razlika od oko 1,5 procentna poena je skok preko noći, koji kupac posle signala nije mogao da uhvati.',
        'Na stotinu naloga takva razlika menja ukupan rezultat više nego bilo koji izbor parametara.'
      ],
      zakljucak: 'Trenutak izvršenja je deo pravila i zapisuje se pre testa, zajedno sa uslovima ulaza i izlaza.'
    },
    citanje: [
      'Gornji panel prikazuje kapital pravila punom linijom i kupi i drži isprekidanom linijom, obe od 100. Donji panel stubićima označava sesije u kojima je pravilo u poziciji.',
      'Pre otkrivanja vidite samo razvojni period. Posle otkrivanja test je osenčen, a linije na njemu nastavljaju od vrednosti na kraju razvoja.',
      'U tabeli naloga sesija odluke je sveća na kojoj je signal izračunat, a sesija naloga sledeća sveća, na čijem otvaranju se nalog izvršava.'
    ]
  },
  'termin-11': {
    citanje: [
      'U prvom grafikonu osenčeni stubovi su dani u kojima pozicija zarađuje, a trouglovi označavaju dane ulaza i izlaza. Tabela sa podacima prikazuje svaki međukorak, od uslova preko where() i ffill() do pozicije i prinosa.',
      'U drugom grafikonu gornji panel prikazuje vrednost jedne uložene jedinice za pravilo i kupi i drži, a donji izabrani indikator. Osenčeni delovi gornjeg panela su dani u poziciji.',
      'Pre promene parametra izaberite šta očekujete, pa uporedite očekivanje sa rezultatom. Tumačenje ispod grafikona objašnjava razliku.'
    ]
  },
  'p11-merila': {
    primer: {
      naslov: 'Visoka uspešnost, loš rezultat',
      uvod: 'Strategija ima uspešnost 80%, prosečan dobitak 50 USD i prosečan gubitak 250 USD.',
      koraci: [
        'Očekivanje je 0,8 · 50 − 0,2 · 250 = 40 − 50 = −10 USD po nalogu.',
        'Profitni faktor je (0,8 · 50) / (0,2 · 250) = 0,8, dakle manji od 1.',
        'Da bi očekivanje bilo pozitivno, uspešnost bi morala biti iznad 250 / 300 ≈ 83,3%.'
      ],
      zakljucak: 'Uspešnost bez odnosa prosečnog dobitka i gubitka ne govori ništa o profitabilnosti.'
    },
    citanje: [
      'Prikaz šest pravila poredi Šarpov racio svakog pravila, a isprekidana linija je nivo kupi i drži. Istaknuto pravilo je izdvojeno u legendi, a brojevi ispod se odnose na njega.',
      'Prikaz po godinama poredi isto pravilo RSI(2) sa filterom SMA(200) i bez njega, uz broj dana u kojima je cena bila ispod dugog proseka.',
      'U prikazu naloga gornji panel je stanje računa posle svakog naloga, a donji pad od prethodnog vrha. Najveći pad je najdublja tačka donjeg panela. Seme menja samo redosled naloga.'
    ]
  }
});

/* ===== Slučajevi iz prakse ===== */
Object.assign(praksaSlucaj, {
  'termin-4': {
    naslov: 'Dobar uslovni prosek, loša strategija',
    situacija: 'U svesci za termin 3 SPY posle dana pada u proseku donosi 0,089%, a posle dana rasta 0,039%, pa student zaključuje da je kupovina posle pada isplativa strategija.',
    vizual: {
      tip: 'stubovi', jedinica: 'Šarpov racio',
      stavke: [
        {oznaka: 'Kupi i drži SPY', vrednost: 0.866, uloga: 'osnova'},
        {oznaka: 'Posle pada · bez troškova', vrednost: 0.717, uloga: 'greska'},
        {oznaka: 'Posle pada · trošak 0,1%', vrednost: -0.224, uloga: 'ispravno'}
      ],
      opis: 'Prednost od oko 0,03 procentna poena dnevno ne pokriva 1.136 promena pozicije.'
    },
    greska: {naslov: 'Zaključak bez troškova', tekst: 'Uslovni prosek ne pokazuje koliko često pravilo ulazi i izlazi. Ovde je to 1.136 promena, pa troškovi pojedu celu razliku.'},
    ispravno: {naslov: 'Neto rezultat uz poređenje sa osnovom', tekst: 'Pravilo se poredi sa kupi i drži posle troškova. Uz trošak od 0,1% godišnji prinos pravila je −3,9% uz najveći pad od 39,2%, a kupi i drži donosi 14,9% godišnje uz najveći pad od 33,7%.'},
    pouka: 'Statistička razlika postaje strategija tek kada preživi troškove i poređenje sa pasivnim ulaganjem.'
  },
  '2-5/c3': {
    naslov: 'Strategija koja zaostaje po prinosu',
    situacija: 'Pravilo „cena iznad proseka 200 dana“ na SPY donosi 11,5% godišnje posle troškova, a kupi i drži 14,9%, pa student zaključuje da pravilo nema smisla.',
    vizual: {
      tip: 'stubovi', jedinica: 'godišnji prinos podeljen najvećim padom',
      stavke: [
        {oznaka: 'Kupi i drži · 14,9% i pad 33,7%', vrednost: 0.44, uloga: 'greska'},
        {oznaka: 'Prosek 200 · 11,5% i pad 21,6%', vrednost: 0.53, uloga: 'ispravno'}
      ],
      opis: 'Pravilo ima manji prinos, ali je po odnosu prinosa i najvećeg pada bolje, a uloženo je 82% dana.'
    },
    greska: {naslov: 'Poređenje samo po prinosu', tekst: 'Zanemaruju se najveći pad i izloženost, pa se rizik dve alternative ne uzima u obzir.'},
    ispravno: {naslov: 'Prinos po jedinici rizika', tekst: 'Porede se prinos, volatilnost (11,9% naspram 17,9%), najveći pad i Šarp (0,98 naspram 0,87). Odnos 11,5 / 21,6 ≈ 0,53 za pravilo i 14,9 / 33,7 ≈ 0,44 za kupi i drži.'},
    pouka: 'Strategija se ocenjuje po tome koliko prinosa donosi za rizik koji preuzima.'
  
  },
  'termin-11': {
    naslov: 'Isti bruto rezultat, različit neto',
    situacija: 'Dve Python strategije završavaju sa bruto prinosom od 30%, ali strategija B ima 140 naloga, a strategija A samo 20.',
    vizual: {
      tip: 'stubovi', jedinica: '%',
      stavke: [
        {oznaka: 'B · bruto', vrednost: 30, uloga: 'greska'},
        {oznaka: 'B · neto, 140 naloga', vrednost: 16, uloga: 'osnova'},
        {oznaka: 'A · neto, 20 naloga', vrednost: 28, uloga: 'ispravno'}
      ],
      opis: 'Uz trošak od 0,1% po nalogu strategija sa mnogo naloga gubi skoro polovinu rezultata.'
    },
    greska: {naslov: 'Poređenje bez troškova', tekst: 'Strategije se rangiraju po bruto prinosu, pa ona sa mnogo naloga izgleda jednako dobro.'},
    ispravno: {naslov: 'Neto prinos, pad i broj naloga', tekst: 'Poređenje se radi posle troškova, uz najveći pad i broj naloga, jer svaki nalog nosi trošak i rizik izvršenja.'},
    pouka: 'Troškovi su sigurni, a prednost strategije nije, pa ih uvek uračunajte.'
  },
  'p11-merila': {
    naslov: 'Uspešnost od 77% i gubitak',
    situacija: 'Strategija dobija u deset od trinaest naloga, pa trgovac smatra da je vrlo dobra, ali stanje računa na kraju pada.',
    vizual: {
      tip: 'linije', jedinica: 'USD', xIme: 'Nalog', x: ['0', '', '', '', '4', '', '', '', '', '9', '', '', '', '13'],
      serije: [{ime: 'Stanje računa', uloga: 'osnova', vrednosti: [1000, 1050, 1100, 1150, 900, 950, 1000, 1050, 1100, 850, 900, 950, 1000, 750]}],
      nivoi: [{y: 1000, tekst: 'početni kapital'}],
      oznake: [{i: 4, serija: 0, tekst: 'jedan gubitak briše pet dobitaka', uloga: 'greska'}],
      opis: 'Mali česti dobici i retki veliki gubici daju negativno očekivanje.'
    },
    greska: {naslov: 'Uspešnost kao glavno merilo', tekst: 'Visok udeo dobitnih naloga skriva činjenicu da je prosečan gubitak pet puta veći od prosečnog dobitka.'},
    ispravno: {naslov: 'Očekivanje i profitni faktor', tekst: 'Na grafikonu je deset dobitaka po 50 i tri gubitka po 250 USD. Neto je −250 USD, prosek oko −19,23 USD po nalogu, a profitni faktor 500 / 750 ≈ 0,67.'},
    pouka: 'Profitabilnost zavisi od odnosa uspešnosti i veličine dobitaka i gubitaka, a ne od uspešnosti same.'
  }
});
Object.assign(praksaSlucaj2, {
  'termin-4': {
    naslov: 'Ista hipoteza na drugom sredstvu',
    situacija: 'Pošto je SPY posle dana pada u proseku rastao više nego posle dana rasta, student isto pravilo bez nove provere primenjuje na bitkoin (BTC).',
    vizual: {
      tip: 'stubovi', jedinica: '% narednog dana',
      stavke: [
        {oznaka: 'SPY posle pada', vrednost: 0.089, uloga: 'osnova'},
        {oznaka: 'SPY posle rasta', vrednost: 0.039, uloga: 'osnova'},
        {oznaka: 'BTC posle pada', vrednost: 0.154, uloga: 'greska'},
        {oznaka: 'BTC posle rasta', vrednost: 0.495, uloga: 'ispravno'}
      ],
      opis: 'Kod SPY je naredni dan bolji posle pada, a kod BTC posle rasta.'
    },
    greska: {naslov: 'Prenošenje zaključka', tekst: 'Hipoteza o preteranoj reakciji pretpostavlja da učesnici posle pada kupuju. Kod BTC u istom periodu važi suprotno, jer posle dana rasta naredni dan u proseku donosi 0,495%, a posle dana pada 0,154%.'},
    ispravno: {naslov: 'Nova provera za svako sredstvo', tekst: 'Uslovni proseci se računaju posebno za svako sredstvo i period. Kod BTC podaci više podržavaju nastavak kretanja (momentum) nego oporavak, pa bi kupovina posle pada tamo radila protiv sopstvene ideje.'},
    pouka: 'Hipoteza važi za tržište i period na kome je proverena, a ne za svaku seriju cena.'
  },
  'termin-11': {
    naslov: 'Greška od jednog dana',
    situacija: 'Student zaboravi shift(1) i dobije da MACD > signal na SPY donosi 23,4% godišnje, više nego kupi i drži.',
    vizual: {
      tip: 'stubovi', jedinica: '% godišnje',
      stavke: [
        {oznaka: 'MACD bez shift(1)', vrednost: 23.39, uloga: 'greska'},
        {oznaka: 'MACD sa shift(1)', vrednost: 6.79, uloga: 'ispravno'},
        {oznaka: 'RSI(2) bez shift(1)', vrednost: -24.86, uloga: 'greska'},
        {oznaka: 'RSI(2) sa shift(1)', vrednost: 1.92, uloga: 'ispravno'}
      ],
      opis: 'Ista greška pravilu koje prati trend dodaje, a pravilu koje kupuje posle pada oduzima prinos.'
    },
    greska: {naslov: 'Pozicija zarađuje dan svog signala', tekst: 'Bez pomeranja MACD ulazi posle rasta i dobija taj isti rast, a RSI(2) ulazi posle pada, dobija taj pad i izlazi na dan oporavka. Oba broja su neostvariva.'},
    ispravno: {naslov: 'Pozicija od narednog dana', tekst: 'Sa shift(1) MACD donosi 6,79% godišnje, a RSI(2) 1,92%, uz trošak od 0,1% po promeni. To su rezultati koje je bilo moguće ostvariti.'},
    pouka: 'Greška od jednog dana može da zavara i optimizmom i pesimizmom, pa prvi nalog uvek proverite ručno.'
  },
  'p11-merila': {
    naslov: 'Niska uspešnost i dobar rezultat',
    situacija: 'Strategija praćenja trenda dobija samo 35% naloga, ali su dobici u proseku tri puta veći od gubitaka.',
    vizual: {
      tip: 'linije', jedinica: 'din.', xIme: 'Nalog', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', '', '13', ''],
      serije: [{ime: 'Stanje računa', uloga: 'ispravno', vrednosti: [1000, 950, 900, 1050, 1000, 950, 900, 1050, 1000, 1150, 1100, 1050, 1000, 1150]}],
      opis: 'Niz malih gubitaka i povremeni veliki dobici daju rast računa.'
    },
    greska: {naslov: 'Odustajanje posle niza gubitaka', tekst: 'Posle tri gubitka zaredom trgovac menja strategiju i propušta upravo dobitni nalog koji nadoknađuje sve.'},
    ispravno: {naslov: 'Ocena prema očekivanju', tekst: 'E = 0,35 · 150 − 0,65 · 50 = 20 dinara po nalogu. Niz gubitaka je očekivan deo ove strategije.'},
    tok: [
      {i: 3, naslov: 'Dva gubitka', tekst: 'Posle dva gubitka račun je na 900, a psihološki pritisak raste.'},
      {i: 4, naslov: 'Veliki dobitak', tekst: 'Jedan nalog donosi 150 i vraća račun iznad početka.'},
      {i: 10, naslov: 'Obrazac se ponavlja', tekst: 'Posle novog niza gubitaka jedan dobitak podiže račun na 1.150.'},
      {i: 14, naslov: 'Pravilo', tekst: 'Pre početka izračunajte koliko gubitaka zaredom je očekivano za vašu uspešnost i ne menjajte strategiju pre te granice.'}
    ]
  }
});
Object.assign(praksaTok, {
  'termin-4': [
    {i: 1, naslov: 'Osnova', tekst: 'Kupi i drži SPY ima Šarpov racio 0,866, a poziciju menja samo jednom.'},
    {i: 2, naslov: 'Pravilo bez troškova', tekst: 'Držanje samo posle dana pada daje 0,717, uz 44,3% dana u tržištu.'},
    {i: 3, naslov: 'Pravilo sa troškom', tekst: 'Uz trošak od 0,1% po promeni i 1.136 promena Šarpov racio pada na −0,224.'}
  ],
  '2-5/c3': [
    {i: 1, naslov: 'Prinos i rizik kupi i drži', tekst: 'Kupi i drži donosi 14,9% godišnje uz najveći pad −33,7% i volatilnost 17,9%, pa je odnos prinosa i pada 0,44.'},
    {i: 2, naslov: 'Prinos i rizik pravila', tekst: 'Pravilo donosi 11,5% uz pad −21,6% i volatilnost 11,9%, pa je odnos 0,53, a Šarp 0,98 naspram 0,87.'}
  ],
  'termin-11': [
    {i: 1, naslov: 'Bruto rezultat', tekst: 'Strategija B pre troškova ostvaruje 30%.'},
    {i: 2, naslov: 'Neto rezultat B', tekst: 'Sa 140 naloga i troškom od 0,1% po nalogu troškovi iznose 14 procentnih poena, pa ostaje 16%.'},
    {i: 3, naslov: 'Neto rezultat A', tekst: 'Strategija A ima 20 naloga i troškove od 2 procentna poena, pa joj ostaje 28%.'}
  ],
  'p11-merila': [
    {i: 4, naslov: 'Tri dobitka', tekst: 'Posle tri dobitna naloga račun raste na 1.150, a uspešnost je 100%.'},
    {i: 5, naslov: 'Jedan gubitak', tekst: 'Jedan gubitak od 250 briše pet dobitaka od po 50, uključujući tri prethodna.'},
    {i: 14, naslov: 'Kraj', tekst: 'Uspešnost na kraju iznosi 77%, a račun je pao na 750. Strategiju zato ocenjujte očekivanim ishodom E = p · prosečan dobitak − (1 − p) · prosečan gubitak.'}
  ]
});
spojiTok();

/* ===== Strategije zasnovane na statistici (vežbe, termin 3), šest pravila na SPY ===== */
stepWidgets.statStrategije = {
  render: key => pgShell(key, 'Šest pravila iz vežbi na SPY, 2016. do 2024.', 'strategije i troškovi', [
    ['select', 'st', 'Pravilo', [['ma', 'Cena iznad proseka 200 dana'], ['krst', 'Ukrštanje proseka 50 i 200'], ['cv', 'Ciljana volatilnost 15%'], ['z', 'Z-score, cena daleko ispod proseka'], ['pad', 'Kupovina posle dana pada'], ['mom', 'Momentum 12 meseci']], 'ma'],
    ['range', 'trosak', 'Trošak po promeni pozicije', 0, 0.005, 0.0005, 0.001, 'pct2']
  ], `<canvas class="ta-canvas" data-c aria-label="Vrednost jednog dolara, pravilo i kupi i drži"></canvas>
     ${pgLegend([['Kupi i drži', pgPalette.b], ['Pravilo posle troškova', pgPalette.a]])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const D = window.ohlcvSpy;
    if (!D) { root.querySelector('[data-read]').innerHTML = '<p>Podaci se učitavaju, osvežite stranicu.</p>'; return; }
    const c = D.c, n = c.length, t0 = D.d.findIndex(d => d >= 20160101);
    const roll = (len, f) => c.map((_, i) => i + 1 < len ? NaN : f(c.slice(i + 1 - len, i + 1)));
    const ma = (len) => roll(len, pgMean), sd = (len) => roll(len, pgStd);
    const pr = c.map((v, i) => i ? v / c[i - 1] - 1 : NaN);
    const shift = a => a.map((_, i) => i ? (Number.isFinite(a[i - 1]) ? a[i - 1] : 0) : 0);
    let sig;
    if (s.st === 'ma') { const m = ma(200); sig = c.map((v, i) => v > m[i] ? 1 : 0); }
    else if (s.st === 'krst') { const a = ma(50), b = ma(200); sig = c.map((_, i) => a[i] > b[i] ? 1 : 0); }
    else if (s.st === 'cv') { const vol = pr.map((_, i) => i < 21 ? NaN : pgStd(pr.slice(i - 20, i + 1)) * Math.sqrt(252)); sig = vol.map(v => Number.isFinite(v) ? Math.min(1, 0.15 / v) : NaN); }
    else if (s.st === 'z') { const m = ma(20), q = sd(20); sig = c.map((v, i) => (v - m[i]) / q[i] < -2 ? 1 : 0); }
    else if (s.st === 'pad') sig = pr.map(v => v < 0 ? 1 : 0);
    else sig = c.map((v, i) => i >= 252 && v / c[i - 252] - 1 > 0 ? 1 : 0);
    const pos = shift(sig), run = (tr, p) => { const out = []; for (let i = t0; i < n; i++) out.push(p[i] * pr[i] - (i === t0 ? 0 : tr * Math.abs(p[i] - p[i - 1]))); return out; };
    const bh = pr.slice(t0), rs = run(s.trosak, pos), rs0 = run(0, pos), L = rs.length;
    const met = a => { let v = 1, pk = 1, dd = 0; const path = a.map(x => (v *= 1 + x)); path.forEach(x => { pk = Math.max(pk, x); dd = Math.min(dd, x / pk - 1); }); return {g: Math.pow(v, 252 / a.length) - 1, vol: pgStd(a) * Math.sqrt(252), sh: pgMean(a) / pgStd(a) * Math.sqrt(252), dd, path}; };
    const m = met(rs), b = met(bh), m0 = met(rs0);
    const udeo = pgMean(pos.slice(t0)), prom = pgSum(pos.slice(t0 + 1).map((p, i) => Math.abs(p - pos[t0 + i])));
    pgChart(root.querySelector('[data-c]'), {height: 290, n: L, xTick: i => String(D.d[t0 + i]).slice(0, 4), hoverTitle: i => String(D.d[t0 + i]),
      panels: [{fmt: v => pgFix(v, 2), label: 'Vrednost 1 dolara', lines: [{values: b.path, color: pgPalette.b, dash: [5, 4], name: 'Kupi i drži'}, {values: m.path, color: pgPalette.a, name: 'Pravilo posle troškova'}]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Godišnji prinos', pgPct(m.g, 1), m.g < b.g ? 'neg' : 'pos'], ['Kupi i drži', pgPct(b.g, 1)],
      ['Volatilnost', pgPct(m.vol, 1)], ['Kupi i drži', pgPct(b.vol, 1)],
      ['Šarp posle troškova', pgFix(m.sh, 2), m.sh < b.sh ? 'neg' : 'pos'], ['Šarp bez troškova', pgFix(m0.sh, 2)], ['Šarp kupi i drži', pgFix(b.sh, 2)],
      ['Najveći pad', pgPct(m.dd, 1)], ['Kupi i drži', pgPct(b.dd, 1)],
      ['Uloženo u proseku', pgPct(udeo, 0)], ['Promena pozicije', pgFix(prom, 0)]
    ]);
    const tekst = {
      ma: 'Pravilo izlazi iz tržišta kada cena padne ispod proseka 200 dana. Prinos je niži od kupi i drži, ali su volatilnost i najveći pad znatno manji, pa je Šarp veći. Strategija kupuje sigurnost, a ne veći prinos.',
      krst: 'Presek proseka 50 i 200 menja poziciju retko (osam puta), pa troškovi skoro ne smetaju. Ipak kasni, pa je najveći pad isti kao kod kupi i drži.',
      cv: 'Pozicija je deo novca u tržištu, 15% podeljeno sa volatilnošću poslednjih mesec dana, najviše 100%. Kada tržište postane nemirno, ulog se smanjuje, pa je najveći pad je za oko 14 procentnih poena manji, a Šarp iznad kupi i drži.',
      z: 'Kupuje samo kada je cena više od dve standardne devijacije ispod proseka 20 dana, što je oko 4% dana. Šarp je nizak, a prinos mali, jer pravilo je gotovo uvek van tržišta. Mala izloženost daje mali rizik, ali i mali prinos.',
      pad: 'Pravilo menja poziciju više od hiljadu puta. Bez troškova ima solidan Šarp, a sa troškom od 0,1% po promeni postaje negativno. Pomerite trošak na 0 i uporedite.',
      mom: 'Pozicija je 1 kada je prinos poslednjih 252 dana pozitivan. Pravilo ostaje u tržištu oko 83% dana, pa se najviše razlikuje samo u godinama dugog pada.'
    }[s.st];
    root.querySelector('[data-f]').textContent = tekst + ' Svaka pozicija se računa iz signala prethodnog dana (shift), pa nema curenja informacija.';
  })
};

Object.assign(koraci, {
  'v4-statistika': {
    theory: [
      'Vežba iz statistike meri devet pravila na istim podacima. To su dnevne cene zatvaranja SPY, NVIDIA, Bitcoina i evra od januara 2015. do novembra 2024., samo za dane kada se trguje svim sredstvima, a prinosi se mere od 2016. godine (2240 dana). Svako pravilo daje poziciju, to jest deo novca u sredstvu za svaki dan, a prinos strategije je pozicija puta prinos sredstva umanjen za trošak od 0,1% po promeni pozicije.',
      'Signal izračunat na zatvaranju dana t određuje poziciju za dan t + 1, što se u pandas-u piše shift(1). Bez toga bi pravilo koristilo cenu koju još ne zna. Sve strategije se mere istim četirima merilima. Godišnji prinos je v^(252 / n) − 1, gde je v vrednost jednog uloženog dolara, a n broj dana. Volatilnost je dnevna standardna devijacija puta √252. Šarpov koeficijent je prosečan dnevni prinos podeljen standardnom devijacijom puta √252, bez bezrizične stope. Najveći pad je najgori pad od prethodnog vrha vrednosti.',
      'Kupi i drži je osnova sa kojom se poredi sve ostalo. U sveski SPY ima godišnji prinos 14,9%, volatilnost 17,9%, Šarp 0,87 i najveći pad −33,7%. NVIDIA ima 78,4%, 50,1%, 1,41 i −66,3%, Bitcoin 84,0%, 69,3%, 1,23 i −83,0%, a evro −0,4%, 7,4%, −0,02 i −23,3%.',
      'Strategija 1 drži sredstvo kada je cena iznad proseka poslednjih 200 dana, a inače je u gotovini. Strategija 2 drži sredstvo kada je prosek 50 dana iznad proseka 200 dana. Strategija 4, ciljana volatilnost, drži deo novca jednak 15% podeljeno sa godišnjom volatilnošću poslednjih 21 dana, najviše 100%, pa se ulog smanjuje kada tržište postane nemirno. Strategija 5 kupuje kada je cena više od dve standardne devijacije ispod proseka poslednjih 20 dana (z < −2). Strategija 6 drži sredstvo dan posle dana pada. Strategija 7 drži sredstvo kada je prinos poslednjih 252 dana pozitivan.',
      'Tri strategije koriste više sredstava odjednom. Strategija 3 svakog dana drži samo sredstvo sa najvećim Šarpovim koeficijentom poslednjih 126 dana. U sveski daje 74,0% godišnje uz volatilnost 56,8%, Šarp 1,26 i najveći pad −63,7%, a novac je bio 47% dana u NVIDIA, 27% u Bitcoinu, 23% u SPY i 3% u evru. Strategija 8 drži po 25% u svakom sredstvu i daje 48,2%, 26,0%, Šarp 1,64 i pad −46,3%, a korelacije dnevnih prinosa su 0,64 za SPY i NVIDIA, oko 0,2 za Bitcoin sa akcijama i oko 0 za evro. Strategija 9 daje svakom sredstvu težinu srazmernu 1 / volatilnost poslednjih 63 dana. Prosečne težine su SPY 0,29, NVIDIA 0,09, Bitcoin 0,07 i evro 0,56, a rezultat je 16,1%, 10,7%, Šarp 1,45 i pad −26,8%.',
      'Rezultate treba čitati sa oprezom. NVIDIA i Bitcoin su u ovom periodu imali kupi i drži prinose od oko 78% i 84% godišnje, a sredstva su izabrana znajući to unapred, pa visoki prinosi rotacije i jednakih težina odražavaju izbor sredstava, a ne samo pravilo. Pravila sa jednim sredstvom imaju smisla samo u poređenju sa kupi i drži na istom sredstvu. U tabeli ispod, na SPY, nijedno pravilo ne nadmašuje kupi i drži po prinosu, ali nekoliko ima viši Šarp ili manji pad.'
    ],
    table: {
      headers: ['Pravilo na SPY, posle troškova', 'Godišnji prinos', 'Volatilnost', 'Šarp', 'Najveći pad', 'Uloženo'],
      rows: [
        ['kupi i drži', '14,9%', '17,9%', '0,87', '−33,7%', '100%'],
        ['cena iznad proseka 200', '11,5%', '11,9%', '0,98', '−21,6%', '82%'],
        ['ukrštanje 50 i 200', '10,5%', '14,7%', '0,75', '−33,7%', '81%'],
        ['ciljana volatilnost 15%', '13,0%', '12,7%', '1,03', '−19,0%', '89%'],
        ['z-score ispod −2', '2,9%', '6,1%', '0,51', '−8,6%', '4%'],
        ['posle dana pada', 'oko −4%', '13,6%', '−0,23', '−39,6%', '44%'],
        ['momentum 12 meseci', '9,2%', '13,7%', '0,71', '−31,6%', '83%']
      ]
    },
    formulas: [
      ['Pozicija', 'pₜ = sₜ₋₁', 'signal sa kašnjenjem od jednog dana'],
      ['Neto prinos', 'rᴾₜ = pₜ · rₜ − c · |pₜ − pₜ₋₁|', 'c = 0,001'],
      ['Šarp', 'S = prosek(r) / std(r) · √252'],
      ['Ciljana volatilnost', 'pₜ = min(1, 15% / σ̂ₜ₋₁)', 'σ̂ je godišnja volatilnost poslednjih 21 dana'],
      ['Z-vrednost', 'z = (P − prosek₂₀) / std₂₀', 'kupovina kada je z < −2'],
      ['Inverzna volatilnost', 'wᵢ = (1 / σᵢ) / Σⱼ (1 / σⱼ)', 'težine sabiraju na 1']
    ],
    exampleIntro: ['Primeri sa malim brojevima za tri računa iz vežbe.'],
    guided: [
      ['Izračunajte ulog kod ciljane volatilnosti.', 'Ako je volatilnost poslednjih mesec dana 30%, ulog je 15% / 30% = 0,5. Ako je 10%, računa se 1,5, ali clip(upper=1) ograničava ulog na 1, bez pozajmljenog novca.'],
      ['Izračunajte z-vrednost.', 'Cena je 95, prosek poslednjih 20 dana je 100, a standardna devijacija 2. Dobija se z = (95 − 100) / 2 = −2,5, što je ispod −2, pa pravilo kupuje sledećeg dana.'],
      ['Izračunajte težine inverzne volatilnosti.', 'Sredstvo A ima volatilnost 10%, a B 40%. Dobija se 1 / 0,10 = 10 i 1 / 0,40 = 2,5, pa su težine 10 / 12,5 = 0,8 i 2,5 / 12,5 = 0,2. Mirnije sredstvo dobija veću težinu.'],
      ['Izračunajte trošak promena.', 'Pravilo koje menja poziciju 47 puta uz 0,1% po promeni gubi oko 47 · 0,1% = 4,7% ukupno za devet godina, odnosno oko 0,5 procentnih poena godišnje. Pravilo koje menja poziciju 1140 puta gubi zbirno oko 114% uloga na troškovima, što je mnogo više od svake zarade koju pravilo ostvari.'],
      ['Poredite pravilo sa kupi i drži.', 'Ne gledajte samo prinos. Pravilo sa nižim prinosom i mnogo manjim padom može imati viši Šarp, ali ga morate porediti i sa kupi i drži na istom sredstvu.']
    ],
    experiment: [
      'U simulaciji izaberite pravilo i povećavajte trošak sa 0 na 0,5%. Zapišite za koje pravilo Šarp posle troškova prvo postane manji od Šarpa kupi i drži. Zatim vratite trošak na 0,1% i za svako pravilo uporedite najveći pad sa kupi i drži.'
    ],
    practice: [
      'U seminarskom radu za svako pravilo navedite uloženi deo, broj promena, Šarp sa troškovima i bez njih i najveći pad, a ne samo prinos. Pravilo koje je retko u tržištu ili koje često menja poziciju mora se meriti uz troškove. Za strategije sa više sredstava objasnite zašto je izabran upravo taj skup sredstava, jer izbor unapred poznatih pobednika preuveličava rezultat.'
    ]
  }
});
