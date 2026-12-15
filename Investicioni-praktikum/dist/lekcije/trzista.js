/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p5-forex': {
    theory: [
      "Finansijska tržišta su organizovana mesta na kojima se susreću **ponuda i tražnja** za finansijskim instrumentima. Na berzama poput NYSE, NASDAQ, LSE i Beogradske berze trguje se akcijama, drugim hartijama od vrednosti i robom, na deviznom tržištu (eng. Foreign Exchange, FOREX) valutnim parovima, a postoje i tržišta kriptovaluta.",
      "**FOREX** je globalno decentralizovano tržište koje radi približno 24 sata, pet dana u nedelji, od otvaranja azijsko-pacifičkih tržišta do zatvaranja njujorške sesije u petak.",
      "**Valutni par** izražava cenu bazne valute u kotiranoj, pa EUR/USD = 1.0850 znači da jedan evro košta 1.0850 dolara. Kupovina para (BUY) znači kupovinu bazne i istovremenu prodaju kotirane valute, dok prodaja (SELL) deluje obrnuto. Broker kotira dve cene. Bid je cena po kojoj prodajete, a Ask cena po kojoj kupujete, uz Ask > Bid. Njihova razlika čini spred, koji predstavlja neposredni trošak otvaranja pozicije.",
      "Dobit ili gubitak realizuje se **tek zatvaranjem pozicije**, dok je tokom trajanja pozicije samo nerealizovana. Pip je osnovna jedinica promene kursa i za većinu parova iznosi četvrtu decimalu (0.0001), dok za parove sa japanskim jenom iznosi drugu decimalu (0.01). Standardni lot obuhvata 100 000 jedinica bazne valute (mini 10 000, mikro 1 000).",
      "**Leveridž** (odnos 1:X) omogućava otvaranje velike nominalne vrednosti uz manju uloženu marginu, ali time ne menja vrednost pipa ni novčani rizik za isti lot, već uvećava relativni efekat svake promene kursa u odnosu na uloženu marginu. Kada gubitak obori nivo margine ispod praga brokera, dolazi do poziva za doplatu ili prinudnog zatvaranja pozicije."
    ],
    formulas: [
      ['Spred', 'spred = Ask − Bid', 'u pipsima (Ask − Bid) / pip'],
      ['Vrednost pipa (kotaciona USD)', 'Vₚᵢₚ = lot · 100 000 · pip', 'za 1 lot EUR/USD iznosi 10 USD'],
      ['Potrebna margina', 'margina = nominalna vrednost / X', 'X je koeficijent leveridža'],
      ['P/L BUY pozicije', 'P/L = (Bid izlaza − Ask ulaza) / pip · Vₚᵢₚ', 'odmah po otvaranju jednak je minus spredu'],
      ['Nivo margine', 'nivo = (kapital / iskorišćena margina) · 100%']
    ],
    exampleIntro: ['Kupujete 1 lot EUR/USD po kotaciji Bid 1.0850 i Ask 1.0852 (spred 2 pipsa) uz leveridž 1:30.'],
    guided: [
      ['Izračunajte nominalnu vrednost i marginu.', 'Nominalna vrednost je 100 000 EUR · 1.0852 = 108 520 USD, pa potrebna margina uz leveridž 1:30 iznosi 108 520 / 30 ≈ 3 617 USD.'],
      ['Odredite vrednost pipa i početni trošak.', 'Jedan pip vredi 100 000 · 0.0001 = 10 USD, pa je pozicija odmah po otvaranju u minusu 2 pipsa, odnosno −20 USD zbog spreda.'],
      ['Izračunajte rezultat posle pomeraja.', 'Ako Bid poraste na 1.0890 (+40 pipsa), P/L iznosi (1.0890 − 1.0852) / 0.0001 · 10 = 38 · 10 = 380 USD.'],
      ['Uporedite novčani i relativni efekat.', 'Dobitak od 380 USD predstavlja oko 10.5% margine iako je kurs porastao svega 0.37%. Viši leveridž ne menja tih 380 USD, već samo smanjuje potrebnu marginu.']
    ],
    experiment: [
      'U FOREX kalkulatoru ostavite EUR/USD, smer BUY, 1 lot, spred 1.3 pipsa i pomeraj +40 pipsa, pa uporedite vrednost 1 pipa, potrebnu marginu i P/L pri leveridžu 1:30 i pri leveridžu 1:100. Zatim promenite par na USD/JPY, smer na SELL, 0.5 lota, spred 1.5 pipsa i pomeraj −30 pipsa, pa zapišite vrednost 1 pipa i ostvareni P/L.'
    ],
    practice: [
      'Platforme se razlikuju po **uslovima trgovanja** koji uključuju marginu, leveridž, rolover za držanje pozicije preko noći, spred i proviziju. U istorijskoj simulaciji model izvršenja mora poštovati razliku Bid i Ask cena, jer strategija sa malim ciljem u pipsima može izgledati profitabilno bez spreda, a biti gubitna kada se spred uračuna.'
    ]
  },
  'p5-nalozi': {
    theory: [
      '**Nalog definiše** instrument, količinu (lot), smer (BUY ili SELL), tip izvršenja i zaštitne nivoe. Tržišni nalog izvršava se odmah po tekućoj ceni, dok se čekajući nalozi aktiviraju tek kada cena dostigne zadati nivo. Limit nalozi (Buy Limit, Sell Limit) postavljaju se na povoljniji nivo od trenutne cene, a stop nalozi (Buy Stop, Sell Stop) na nepovoljniji nivo radi hvatanja proboja ili ograničenja gubitka.',
      'Pri izvršenju važno je **na kojoj strani spreda** se nalog proverava. Nalozi za kupovinu porede se sa Ask cenom (Bid + spred), a nalozi za prodaju sa Bid cenom, pa grafikon koji crta samo Bid cene može stvoriti utisak da nivo nije dostignut iako je Ask već aktivirao nalog.',
      '**Nalog za ograničenje gubitka** (eng. Stop Loss, SL) ograničava gubitak, a nalog za ciljani profit (eng. Take Profit, TP) zatvara poziciju sa dobitkom. Pri naglom kretanju ili jazu cene preko vikenda stop nalog se izvršava po prvoj dostupnoj ceni, a razlika između zadatog nivoa i cene izvršenja predstavlja proklizavanje.'
    ],
    formulas: [
      ['Ask cena', 'Ask = Bid + spred · pip'],
      ['Aktivacija Buy Stop', 'Ask ≥ nivo naloga', 'proverava se na strani Ask'],
      ['Aktivacija Sell Stop', 'Bid ≤ nivo naloga', 'proverava se na strani Bid'],
      ['Proklizavanje', 'slippage = |cena izvršenja − nivo naloga|']
    ],
    table: {headers: ['Nalog', 'Položaj nivoa', 'Logika', 'Pokreće ga'], rows: [
      ['Buy Limit', 'ispod tekuće Ask', 'kupi jeftinije, očekuje odbijanje od podrške', 'Ask ≤ nivo'],
      ['Buy Stop', 'iznad tekuće Ask', 'kupi na proboju otpora', 'Ask ≥ nivo'],
      ['Sell Limit', 'iznad tekuće Bid', 'prodaj skuplje, očekuje odbijanje od otpora', 'Bid ≥ nivo'],
      ['Sell Stop', 'ispod tekuće Bid', 'prodaj na proboju podrške', 'Bid ≤ nivo']
    ]},
    exampleIntro: ['Na paru EUR/USD kotacija je Bid 1.0850 / Ask 1.0852, a očekujete proboj otpora na 1.0880.'],
    guided: [
      ['Postavite čekajući nalog i zaštite.', 'Zadajete Buy Stop na 1.0880, SL na 1.0855 (25 pipsa ispod) i TP na 1.0930 (50 pipsa iznad), uz odnos rizika i dobiti 1 prema 2.'],
      ['Pratite aktivaciju po Ask ceni.', 'Kada Ask dostigne 1.0880, nalog postaje tržišni BUY nalog.'],
      ['Uporedite ishode bez jaza.', 'Rast Bid cene do 1.0930 donosi +50 pipsa, dok pad do 1.0855 zatvara poziciju sa −25 pipsa.'],
      ['Uračunajte rizik jaza.', 'Ako posle vesti tržište otvori sa jazom na Bid 1.0840, stop nalog se izvršava po prvoj dostupnoj ceni, pa gubitak iznosi 40 umesto 25 pipsa.']
    ],
    experiment: [
      'U simulaciji naloga ostavite Buy Stop i spred 2 pipsa bez jaza, pa spustite nivo naloga na +10 pipsa i zapišite bar aktivacije i proklizavanje. Zatim na istom nivou (+10 pipsa) promenite tip naloga na Buy Limit i proverite polje o ispravnom položaju nivoa. Na kraju izaberite Sell Stop na −58 pipsa i uporedite aktivaciju bez jaza i sa uključenim jazom od 35 pipsa naniže na baru 30.'
    ],
    practice: [
      '**Automatizovana strategija** prati cenu, otvara nalog po zadatom pravilu i zatvara ga na nivou TP ili SL. Prednost automatizacije su disciplina i doslednost, ali stop nalog nikada nije apsolutna garancija cene izvršenja kada nastupi jaz ili kada spred naglo poraste.'
    ]
  }
});
/* Simulacije ove lekcije */
/* P5 · FOREX kalkulator: pip, lot, spred, leveridž, margina */
stepWidgets.forex = {
  render: key => pgShell(key, 'Kalkulator FOREX pozicije', 'valutni par, pip, lot, leveridž', [
    ['select', 'pair', 'Valutni par', [['eurusd', 'EUR/USD (pip = 0.0001)'], ['usdjpy', 'USD/JPY (pip = 0.01)']], 'eurusd'],
    ['select', 'dir', 'Smer', [['buy', 'BUY (kupujem baznu valutu)'], ['sell', 'SELL (prodajem baznu valutu)']], 'buy'],
    ['range', 'lot', 'Veličina u lotovima', 0.01, 3, 0.01, 1, 'raw'],
    ['range', 'spread', 'Spred, pips', 0.2, 5, 0.1, 1.3, 'raw'],
    ['range', 'lev', 'Leveridž 1:X', 1, 500, 1, 30, 'x'],
    ['range', 'move', 'Pomeraj Bid cene, pips', -150, 150, 1, 40, 'raw'],
    ['range', 'balance', 'Stanje računa, USD', 1000, 100000, 1000, 10000, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Dobitak ili gubitak u zavisnosti od pomeraja"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const jpy = s.pair === 'usdjpy', pip = jpy ? 0.01 : 0.0001, bid = jpy ? 151.2 : 1.0850, ask = bid + s.spread * pip;
    const units = s.lot * 100000;
    const pipValueUSD = jpy ? units * pip / bid : units * pip;
    const notionalUSD = jpy ? units : units * ask;
    const margin = notionalUSD / s.lev;
    const sign = s.dir === 'buy' ? 1 : -1;
    const pl = m => (sign * m - s.spread) * pipValueUSD;
    const xs = Array.from({length: 61}, (_, i) => -150 + i * 5);
    const ys = xs.map(pl);
    const cur = pl(s.move), equity = s.balance + cur, level = equity / margin;
    pgChart(root.querySelector('[data-c]'), {height: 230, n: xs.length, xTick: i => String(xs[i]), xLabel: 'Pomeraj cene u pipsima',
      panels: [{label: 'P/L u USD', lines: [{values: ys, color: pgPalette.a, dots: i => Math.abs(xs[i] - s.move) < 2.5}], hlines: [{y: 0}],
        zones: [{from: Math.min(0, ...ys), to: 0, color: 'rgba(168,62,45,.06)'}]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Bid / Ask', bid.toFixed(jpy ? 3 : 5) + ' / ' + ask.toFixed(jpy ? 3 : 5)], ['Jedinica bazne valute', num(units)],
      ['Vrednost 1 pipa', pgFix(pipValueUSD, 2) + ' USD'], ['Trošak spreda', pgFix(s.spread * pipValueUSD, 2) + ' USD'],
      ['Nominalna vrednost', num(Math.round(notionalUSD)) + ' USD'], ['Potrebna margina', num(Math.round(margin)) + ' USD', margin > s.balance ? 'neg' : ''],
      ['P/L pri pomeraju', pgFix(cur, 2) + ' USD', cur < 0 ? 'neg' : 'pos'], ['Promena računa', pgPct(cur / s.balance, 2), cur < 0 ? 'neg' : 'pos'],
      ['Nivo margine', margin ? pgPct(level, 0) : '-', level < 1 ? 'neg' : '']
    ]) + `<p class="ta-feedback">${margin > s.balance ? 'Margina je veća od stanja računa, pa platforma ne bi dozvolila otvaranje ove pozicije. ' : ''}Pozicija se otvara po Ask ceni (kupovina), a zatvara po Bid ceni (prodaja), pa trgovina počinje sa gubitkom jednakim spredu i cena mora da se pomeri ${pgFix(s.spread, 1)} pipsa u vašu korist samo da biste stigli do nule. Leveridž menja potrebnu marginu, ali ne i vrednost pipa, pa isti pomeraj od ${s.move} pipsa daje isti iznos u USD, dok je efekat u odnosu na uloženu marginu ${s.lev} puta jači.</p>`;
  })
};
/* P5 · Vrste naloga */
stepWidgets.nalozi = {
  render: key => pgShell(key, 'Kada se nalog aktivira i po kojoj ceni', 'tržišni i nalozi na čekanju', [
    ['select', 'type', 'Tip naloga', [['bl', 'Buy Limit'], ['bs', 'Buy Stop'], ['sl', 'Sell Limit'], ['ss', 'Sell Stop']], 'bs'],
    ['range', 'level', 'Nivo naloga, pips od početne Bid cene', -60, 60, 2, 20, 'raw'],
    ['range', 'spread', 'Spred, pips', 0.5, 5, 0.5, 2, 'raw'],
    ['check', 'gap', 'Ubacite jaz od 35 pipsa naniže na baru 30', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Putanja cene i nivo naloga"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rows = pgForexSeries(17, 60, {vol: 0.0007}), pip = 0.0001, base = rows[0][0];
    if (s.gap) for (let i = 29; i < rows.length; i++) rows[i] = rows[i].map(v => v - 35 * pip);
    const lvl = base + s.level * pip, sp = s.spread * pip;
    const buy = s.type[0] === 'b', isLimit = s.type[1] === 'l';
    const valid = buy ? (isLimit ? lvl < base + sp : lvl > base + sp) : (isLimit ? lvl > base : lvl < base);
    let fill = null, at = null;
    if (valid) for (let i = 1; i < rows.length && at === null; i++) {
      const [o, h, l] = rows[i], askO = o + sp, askH = h + sp, askL = l + sp;
      if (s.type === 'bl' && askL <= lvl) { at = i; fill = Math.min(askO, lvl); }
      if (s.type === 'bs' && askH >= lvl) { at = i; fill = Math.max(askO, lvl); }
      if (s.type === 'sl' && h >= lvl) { at = i; fill = Math.max(o, lvl); }
      if (s.type === 'ss' && l <= lvl) { at = i; fill = Math.min(o, lvl); }
    }
    pgChart(root.querySelector('[data-c]'), {height: 270, n: rows.length, panels: [{candles: rows, label: 'Bid sveće', fmt: v => pgFix(v, 4),
      hlines: [{y: lvl, color: buy ? pgPalette.up : pgPalette.down, label: 'nivo naloga'}],
      markers: at !== null ? [{i: at, y: fill, type: 'dot', color: pgPalette.gold, r: 6}] : []}]});
    const slip = fill !== null ? Math.abs(fill - lvl) / pip : 0;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Početni Bid / Ask', base.toFixed(5) + ' / ' + (base + sp).toFixed(5)], ['Nivo naloga', lvl.toFixed(5)],
      ['Ispravan položaj nivoa?', valid ? 'Da' : 'Ne, izvršio bi se odmah kao tržišni', valid ? 'pos' : 'neg'],
      ['Aktiviran na baru', at !== null ? String(at + 1) : 'nije aktiviran'], ['Cena izvršenja', fill !== null ? fill.toFixed(5) : '-'],
      ['Proklizavanje', fill !== null ? pgFix(slip, 1) + ' pips' : '-', slip > 0.05 ? 'neg' : '']
    ]) + `<p class="ta-feedback">Nalozi za kupovinu porede se sa Ask cenom (Bid + spred), a nalozi za prodaju sa Bid cenom. Ako bar otvori preko zadatog nivoa, odnosno sa jazom, nalog se izvršava po ceni otvaranja, a ne po zadatom nivou, a razlika između te dve cene naziva se proklizavanje.</p>`;
  })
};
Object.assign(dopuna, {
  'trzista-vreme': {
    teorija: [
      'Vremenska vrednost novca polazi od toga da dinar danas vredi više od dinara sutra, jer se današnji dinar može uložiti i doneti prinos, a uz to je izvestan, dok je budući izložen riziku i inflaciji. Diskontovanje je postupak kojim se budući novčani tok svodi na današnju vrednost, pa omogućava poređenje iznosa koji dospevaju u različitim trenucima.',
      'Diskontna stopa nije proizvoljan broj, već zahtevani prinos koji odražava cenu novca bez rizika i premiju za rizik konkretnog ulaganja. Što je ulaganje rizičnije, to je diskontna stopa viša, a sadašnja vrednost istog budućeg iznosa niža, pa je diskontovanje u osnovi svakog vrednovanja hartija od vrednosti.'
    ],
    formule: [
      ['Buduća vrednost', 'FV = PV · (1 + r)ⁿ'],
      ['Sadašnja vrednost', 'PV = FV / (1 + r)ⁿ'],
      ['Neprekidno ukamaćivanje', 'FV = PV · e^(r·n)'],
      ['Realna stopa (Fišer)', '1 + rᵣₑₐₗ = (1 + rₙₒₘ) / (1 + π)', 'π je stopa inflacije']
    ],
    primer: {
      naslov: 'Ponuda sa isplatom za dve godine',
      uvod: 'Nudi vam se 120 000 dinara za dve godine ili 100 000 dinara danas, a zahtevani prinos iznosi 8% godišnje.',
      koraci: [
        'Sadašnja vrednost buduće isplate iznosi 120 000 / 1.08² = 120 000 / 1.1664 ≈ 102 881 dinar.',
        'Pošto je 102 881 veće od 100 000, odložena isplata je bolja pri stopi od 8%.',
        'Pri stopi od 10% sadašnja vrednost pada na 120 000 / 1.21 ≈ 99 174 dinara, pa bolja postaje današnja isplata.',
        'Prelomna stopa za koju su ponude jednake iznosi √1.2 − 1 ≈ 9.54% godišnje.'
      ],
      zakljucak: 'Odluka ne zavisi samo od iznosa, već i od zahtevanog prinosa, pa je izbor diskontne stope jednako važan kao i sami novčani tokovi.'
    },
    citanje: [
      'Sadašnja vrednost pokazuje koliko je buduća isplata vredna danas. Ako je veća od 100 000, odložena isplata je povoljnija.',
      'Pomerite diskontnu stopu i uočite da sadašnja vrednost opada nelinearno, jer stopa ulazi u imenilac.',
      'Razlika u odnosu na današnju isplatu menja znak upravo pri prelomnoj stopi, a ta stopa je interna stopa prinosa ponude.'
    ]
  },
  'trzista-nalozi': {
    teorija: [
      'Knjiga naloga je spisak svih aktivnih limitiranih naloga za kupovinu i prodaju, uređen po ceni. Najviša cena po kojoj neko želi da kupi naziva se najbolja ponuda za kupovinu (eng. bid), a najniža cena po kojoj neko želi da proda najbolja ponuda za prodaju (eng. ask), dok razlika između njih čini spred, koji predstavlja trošak trenutnog izvršenja.',
      'Tržišni nalog se izvršava odmah, tako što troši likvidnost iz knjige, počevši od najbolje cene. Ako je nalog veći od količine na najboljem nivou, izvršava se i na narednim, lošijim nivoima, pa prosečna cena izvršenja zavisi od dubine knjige. Ova pojava naziva se uticaj na cenu i posebno je izražena kod manje likvidnih hartija, kakve su mnoge akcije na Beogradskoj berzi.'
    ],
    formule: [
      ['Spred', 'spred = Ask − Bid'],
      ['Srednja cena', 'mid = (Ask + Bid) / 2'],
      ['Prosečna cena izvršenja', 'P̄ = Σ (pₖ · qₖ) / Σ qₖ', 'zbir po nivoima koji su potrošeni'],
      ['Proklizavanje', 'slippage = P̄ − Ask', 'za tržišni nalog za kupovinu']
    ],
    primer: {
      naslov: 'Kupovina 500 akcija',
      uvod: 'Na strani prodaje knjiga ima 200 akcija po 1 000, 200 po 1 005 i 400 po 1 015 dinara.',
      koraci: [
        'Prvih 200 akcija kupuje se po 1 000, sledećih 200 po 1 005, a poslednjih 100 po 1 015 dinara.',
        'Ukupan iznos je 200 000 + 201 000 + 101 500 = 502 500 dinara.',
        'Prosečna cena izvršenja je 502 500 / 500 = 1 005 dinara, što je 5 dinara ili 0.5% iznad najbolje ponude.',
        'Limitirani nalog po 1 000 dinara izbegao bi proklizavanje, ali bi bio izvršen samo za 200 akcija, a ostatak bi čekao u knjizi.'
      ],
      zakljucak: 'Izbor vrste naloga je izbor između izvesnosti izvršenja i kontrole cene.'
    },
    citanje: [
      'Leva strana knjige prikazuje kupce, a desna prodavce, a najbolje cene su najbliže sredini.',
      'Kada pošaljete tržišni nalog, pratite koje nivoe je nalog potrošio i kolika je prosečna cena u odnosu na najbolju ponudu.',
      'Povećajte količinu i uočite da prosečna cena izvršenja raste stepenasto, jer svaki novi nivo ima lošiju cenu.',
      'Posle izvršenja nova najbolja ponuda je viša, pa je vaš nalog sam pomerio tržišnu cenu.'
    ]
  },
  'trzista-ucesnici': {
    teorija: [
      'Na tržištu kapitala učestvuju emitenti, koji izdaju hartije da bi pribavili kapital, investitori, koji ulažu sredstva, i posrednici, kao što su brokeri, banke i berza, koji omogućavaju trgovanje. Regulator, u Srbiji Komisija za hartije od vrednosti, nadzire tržište kako bi zaštitio investitore i obezbedio jednak pristup informacijama.',
      'Kada investitor ulaže u stranu hartiju, njegov ukupni prinos zavisi od dva izvora rizika, od promene cene hartije u stranoj valuti i od promene deviznog kursa. Ova dva prinosa se ne sabiraju jednostavno, već se množe, pa za veće promene unakrsni član postaje primetan.'
    ],
    formule: [
      ['Prinos u domaćoj valuti', '1 + R₁ = (1 + R₂) · (1 + Rₖ)', 'R₁ je prinos u domaćoj valuti, R₂ prinos hartije u stranoj valuti, Rₖ promena kursa'],
      ['Približno', 'R₁ ≈ R₂ + Rₖ', 'za male promene'],
      ['Unakrsni član', 'R₂ · Rₖ']
    ],
    primer: {
      naslov: 'Američka akcija u dinarima',
      uvod: 'Akcija na američkoj berzi poraste 12% u dolarima, a dolar u istom periodu oslabi prema dinaru za 8%.',
      koraci: [
        'Prinos u dinarima iznosi 1.12 · 0.92 − 1 = 3.04%.',
        'Približna formula daje 12% − 8% = 4%, pa je unakrsni član −0.96 procentnih poena.',
        'Ako bi dolar ojačao za 8%, prinos bi bio 1.12 · 1.08 − 1 = 20.96%.',
        'Ista akcija, sa istim rezultatom kompanije, daje domaćem ulagaču prinos između 3% i 21%, u zavisnosti od kursa.'
      ],
      zakljucak: 'Devizni rizik je zaseban izvor rizika koji se može zaštititi, ali ga ne smete zanemariti pri poređenju ulaganja.'
    },
    citanje: [
      'Prinos u domaćoj valuti je ono što ulagač zaista ostvaruje, a razlika u odnosu na prinos akcije pokazuje doprinos kursa.',
      'Postavite promenu kursa na nulu i proverite da su dva prinosa jednaka, što je dobra provera razumevanja formule.',
      'Postavite prinos akcije i promenu kursa na iste vrednosti suprotnog znaka i uočite da ukupni prinos nije nula, već blago negativan, zbog unakrsnog člana.'
    ]
  },
  'trzista-monetarno': {
    teorija: [
      'Referentna stopa utiče na uslove finansiranja, ali se promena na kredite i depozite prenosi različitom brzinom. Ako tržište poveća zahtevani prinos, uz iste novčane tokove cena obveznice pada. Reakcija akcija zavisi i od očekivane dobiti i od toga da li je odluka već bila ugrađena u cenu.',
      'Veza između kamatne stope i cene obveznice je obrnuta i nelinearna. Osetljivost cene na promenu stope meri se trajanjem, koje se može tumačiti kao prosečno vreme do prijema novčanih tokova, ponderisano njihovom sadašnjom vrednošću. Što je trajanje duže, to je cena osetljivija na promenu kamatnih stopa.'
    ],
    formule: [
      ['Cena obveznice', 'P = Σₜ Cₜ / (1 + y)ᵗ + N / (1 + y)ⁿ'],
      ['Makolijevo trajanje', 'D = Σₜ t · PV(CFₜ) / P'],
      ['Modifikovano trajanje', 'D* = D / (1 + y)'],
      ['Promena cene', 'ΔP / P ≈ −D* · Δy']
    ],
    primer: {
      naslov: 'Dvogodišnja obveznica',
      uvod: 'Obveznica nominalne vrednosti 1 000 isplaćuje kupon od 50 na kraju svake godine i dospeva za dve godine.',
      koraci: [
        'Pri prinosu od 5% cena iznosi 50/1.05 + 1 050/1.05² = 47.62 + 952.38 = 1 000.',
        'Pri prinosu od 6% cena iznosi 50/1.06 + 1 050/1.06² = 47.17 + 934.50 = 981.67.',
        'Trajanje pri 5% iznosi (1 · 47.62 + 2 · 952.38)/1 000 ≈ 1.95 godina, a modifikovano trajanje 1.86.',
        'Formula predviđa promenu cene od −1.86 · 1% = −1.86%, što je blizu stvarnih −1.83%.'
      ],
      zakljucak: 'Trajanje omogućava brzu procenu kamatnog rizika bez ponovnog računanja cene, a mala razlika potiče od konveksnosti.'
    },
    citanje: [
      'Sadašnje vrednosti kupona i glavnice pokazuju koliko svaki novčani tok doprinosi ceni, a njihov zbir je cena obveznice.',
      'Povećajte zahtevani prinos i uočite da isplata u drugoj godini gubi vrednost brže od kupona u prvoj, jer se diskontuje dva puta.',
      'Kada je zahtevani prinos jednak kuponskoj stopi od 5%, obveznica vredi tačno 1 000, odnosno trguje se po nominalnoj vrednosti.'
    ]
  },
  'p5-forex': {
    primer: {
      naslov: 'Pozicija od 0.5 lota',
      uvod: 'Kupujete 0.5 lota EUR/USD po ceni Ask 1.0852, uz spred od 2 pipsa, leveridž 1:30 i račun od 5 000 USD.',
      koraci: [
        'Nominalna vrednost je 0.5 · 100 000 · 1.0852 = 54 260 USD.',
        'Potrebna margina je 54 260 / 30 ≈ 1 809 USD.',
        'Vrednost jednog pipa je 0.5 · 100 000 · 0.0001 = 5 USD, pa trošak spreda iznosi 10 USD.',
        'Ako Bid poraste za 40 pipsa, rezultat je (40 − 2) · 5 = 190 USD, odnosno 3.8% računa.',
        'Ako Bid padne za 100 pipsa, gubitak iznosi (100 + 2) · 5 = 510 USD, odnosno više od 10% računa, iako se kurs promenio manje od 1%.'
      ],
      zakljucak: 'Leveridž pretvara male promene kursa u velike promene vrednosti računa, pa veličinu pozicije treba određivati prema riziku, a ne prema raspoloživoj margini.'
    },
    citanje: [
      'Bid i Ask pokazuju po kojoj ceni možete prodati, odnosno kupiti, a njihova razlika je trošak koji plaćate odmah pri otvaranju.',
      'Vrednost jednog pipa pokazuje koliko dolara dobijate ili gubite za svaki pips pomeraja, pa je to najvažniji broj za procenu rizika.',
      'Grafikon P/L je prava linija pomerena za trošak spreda, a tačka preseka sa nulom pokazuje koliko pipsa cena mora da se pomeri da biste pokrili spred.',
      'Promenite leveridž i uočite da se menja samo potrebna margina, dok P/L i vrednost pipa ostaju nepromenjeni.'
    ]
  },
  'p5-nalozi': {
    primer: {
      naslov: 'Stop gubitka i vikend',
      uvod: 'Imate kupljenu poziciju i Sell Stop na 1.0800, a tržište se u petak zatvara na 1.0830.',
      koraci: [
        'Tokom vikenda objavi se loša vest, pa se tržište u ponedeljak otvara na 1.0770.',
        'Bid je već ispod nivoa naloga, pa se nalog aktivira odmah na otvaranju.',
        'Nalog se izvršava po 1.0770, a ne po 1.0800, pa proklizavanje iznosi 30 pipsa.',
        'Planirani gubitak od 30 pipsa (1.0830 − 1.0800) postao je stvarni gubitak od 60 pipsa.'
      ],
      zakljucak: 'Stop nalog ograničava gubitak samo u normalnim uslovima, a pri jazovima cene gubitak može biti znatno veći od planiranog.'
    },
    citanje: [
      'Horizontalna linija prikazuje nivo naloga, a sveće prikazuju Bid cene, dok tačka označava bar na kome je nalog aktiviran.',
      'Polje Ispravan položaj nivoa proverava da li je nalog postavljen na pravu stranu cene kako se ne bi izvršio odmah kao tržišni.',
      'Uključite jaz i pratite polje proklizavanja da biste videli kako stop nalog u jazu dobija cenu otvaranja umesto zadatog nivoa.'
    ]
  }
});
Object.assign(appliedNotes, {
 'trzista-vreme':[
  ['Od kamate do odluke o projektu',[
   'Nacrtajte vremensku liniju i trenutak danas označite sa t = 0. Neto sadašnja vrednost (eng. Net Present Value, NPV) jednaka je sadašnjoj vrednosti svih budućih priliva i odliva umanjenoj za početno ulaganje. Ako danas uložite 100, a na kraju svake od naredne dve godine dobijete po 60, pri stopi od 8% NPV iznosi oko 7.00. Pozitivna NPV znači da projekat, pod datim pretpostavkama, stvara više vrednosti od alternative koju predstavlja diskontna stopa.',
   'Za kredit sa jednakim ratama koje dospevaju na kraju perioda važi A = PV × r / (1 − (1 + r)⁻ⁿ). Za kredit od 15 000 evra na pet godina, uz nominalnu kamatnu stopu od 6% i mesečne rate, r iznosi 0.005, n iznosi 60, a rata oko 289.99 evra bez naknada. Kod redovne štednje, nasuprot tome, posmatrate buduću vrednost niza uplata, pa ako na kraju svakog meseca tokom 40 godina uplaćujete po 200 uz nominalnih 7% sa mesečnim kamatenjem, ukupno ćete uplatiti 96 000, dok će buduća vrednost iznositi oko 525 000. Razliku čini upravo složena kamata.',
   'Vreme udvostručenja ulaganja pri složenoj kamati računa se kao ln(2) / ln(1 + r), dok pravilo 72 daje brzu približnu procenu, po kojoj se pri godišnjoj stopi od 8% novac udvostručuje za oko devet godina. Ovaj račun možete odmah uporediti sa diskontovanjem i sa realnom vrednošću novca, koja se obrađuje u celini o inflaciji. Kada se kamata obračunava m puta godišnje, stopa po periodu je r/m, pa važi FV = PV · (1 + r/m)^(m·n), a efektivna godišnja stopa iznosi (1 + r/m)^m − 1. Uz nominalnih 6% godišnje efektivna stopa je 6.00% pri godišnjem, 6.17% pri mesečnom i 6.18% pri dnevnom kamatenju. Banke u Srbiji su zato dužne da korisniku iskažu efektivnu kamatnu stopu (EKS), koja obuhvata i troškove kredita.'
  ]]
 ],
 'trzista-nalozi':[
  ['Od naloga do podataka koje analiziramo',[
   'Fjučers je standardizovan berzanski ugovor o budućoj kupovini ili prodaji, forward se dogovara neposredno između dve strane, opcija kupcu daje pravo, ali ne i obavezu, uz plaćenu premiju, a svop predstavlja razmenu novčanih tokova pod dogovorenim uslovima. Isti izveštaj o veličini tržišta može prikazivati dnevni promet, tržišnu kapitalizaciju ili nominalnu vrednost otvorenih ugovora, pa najpre utvrdite koju veličinu zapravo čitate. Kod kriptoimovine centralizovana menjačnica obično ima knjigu naloga, dok decentralizovano tržište može koristiti bazene likvidnosti.',
   'Poslednju transakciju, najbolju kupovnu i prodajnu cenu i raspoložive količine čuvajte kao zasebne podatke. Sveća se gradi isključivo od završenih transakcija, pa se dnevni maksimum od 105 može pojaviti i uz vrlo malu količinu. Zamislite pravilo koje kupuje čim cena dotakne 105 i u laboratoriji proverite šta se dešava sa prosečnom cenom izvršenja kada je tražena količina veća od one koja je raspoloživa na prvom ask nivou.'
  ]]
 ],
 'trzista-ucesnici':[
  ['Indeks kao merilo i valutna zaštita',[
   'Pri izboru referentnog indeksa prvo odredite tržište, valutu i vrstu prinosa koju poredite. Ako akcija poraste 4%, a domaći indeks 6% u istom periodu, akcija je za indeksom zaostala 2 procentna poena. Tržišna kapitalizacija jednaka je ceni pomnoženoj brojem akcija, ali indeks može veću težinu davati slobodno raspoloživim akcijama (eng. free float) i ograničavati udeo pojedinačne kompanije.',
   'Za uvoznika kome za tri meseca dospeva faktura od 50 000 evra, rast kursa EUR/RSD direktno povećava trošak u dinarima. Ako unapred ugovori kurs od 118, njegova obaveza iznosi tačno 5 900 000 dinara bez obzira na buduće kretanje kursa, što ilustruje osnovnu namenu forward ugovora. Mali investitor koji trguje uz finansijsku polugu nalazi se u drugačijoj situaciji, jer se svaka promena osnovice odnosi na poziciju veću od uplaćenog iznosa, pa u račun mora uključiti troškove finansiranja, vrednost kolaterala i uslov prinudnog zatvaranja pozicije.'
  ]]
 ],
 'trzista-monetarno':[
  ['Od monetarne odluke do hipoteze',[
   'Pri analizi monetarne odluke važno je poštovati redosled. Najpre zapišite šta je tržište očekivalo, zatim izdvojite samu odluku, poruku o budućim kamatnim stopama i vreme objave, i tek tada posmatrajte kurs, prinose obveznica i akcije u istom vremenskom prozoru. Ako je istog dana objavljena i vest o zaradi neke kompanije, reakciju indeksa i sektora odvojite od reakcije te konkretne akcije.',
   'Račun kupovne moći iz ove celine povežite sa prvim primerom o štednji, jer ako novac nominalno raste 7% godišnje, a cene 3%, realni rast iznosi približno 3.88%, pošto je (1.07 / 1.03) − 1 ≈ 0.0388. Pri proceni vrednosti akcije dosledno kombinujte nominalne prognoze sa nominalnom diskontnom stopom ili realne prognoze sa realnom stopom.'
  ]]
 ]
});

/* Raspored po pojmovima */
Object.assign(raspored, {
  'trzista-vreme': [
    ['Kako preduzeće dolazi do novca', 'p0'],
    ['Čemu služi tržište', 'p1'],
    ['Vremenska vrednost novca', 'p3', 'Najjednostavniji račun povezuje današnji i budući iznos preko stope po periodu r i broja perioda n. Uz prostu kamatu važi FV = PV · (1 + nr), a uz složenu se kamata obračunava i na već dobijenu kamatu.', 'f0 f1 f2', '-p2'],
    ['Diskontna stopa', 'p4'],
    ['Realna stopa', 'Diskontovanje uzima u obzir prinos i rizik, a kupovnu moć novca menja i inflacija, pa se nominalna stopa prevodi u realnu.', 'f3'],
    ['Od kamate do odluke', 'n0']
  ],
  'trzista-nalozi': [
    ['Primarno i sekundarno tržište', 'p0'],
    ['Berza i vanberzansko trgovanje', 'p1'],
    ['Knjiga naloga i spred', 'p2', 'f0 f1', '-p4'],
    ['Vrste izvršenja', 'p5', 'f2 f3'],
    ['Aukcija otvaranja', 'p3'],
    ['Podaci koje analiziramo', 'n0']
  ],
  'trzista-ucesnici': [
    ['Učesnici na tržištu', 'p0', '-p5'],
    ['Tržište kapitala u Srbiji', 'p1 p2'],
    ['Devizno tržište', 'p3 p4'],
    ['Prinos ulaganja u stranu hartiju', 'p6', 'f0 f1 f2'],
    ['Indeks kao merilo i valutna zaštita', 'n0']
  ],
  'trzista-monetarno': [
    ['Centralna banka i kamatne stope', 'p0', 'p5'],
    ['Devizne intervencije', 'p1'],
    ['Cena obveznice i trajanje', 'Najneposredniji efekat promene stope vidi se na obveznicama, čija je cena zbir diskontovanih kupona i nominalne vrednosti.', 'f0', 'p6', 'f1 f2 f3'],
    ['Monetarni sistem', 'p2'],
    ['Fiat novac i inflacija', 'p3'],
    ['Evro i kursni rizik', 'p4'],
    ['Kako analizirati monetarnu odluku', 'n0']
  ],
  'p5-forex': [
    ['Finansijska tržišta', 'p0 p1'],
    ['Valutni par, Bid, Ask i spred', 'p2', 'f0'],
    ['Pip i lot', 'p3', 'f1 f3'],
    ['Leveridž i margina', 'p4', 'f2 f4'],
    ['Uslovi trgovanja na platformi', 'p5']
  ],
  'p5-nalozi': [
    ['Šta sadrži nalog', 'p0', 'o0'],
    ['Na kojoj strani spreda se nalog izvršava', 'p1', 'f0 f1 f2'],
    ['Zaštitni nivoi i proklizavanje', 'p2', 'f3'],
    ['Automatizovano izvršenje', 'p3']
  ]
});
