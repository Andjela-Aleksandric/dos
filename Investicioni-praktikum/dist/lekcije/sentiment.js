/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p10-sentiment': {
    theory: [
      "**Sentiment** je preovlađujuće raspoloženje učesnika na tržištu, koje se kreće između optimizma i straha. Cena ne zavisi samo od fundamentalne vrednosti kompanije, već i od toga koliko je učesnika već kupilo ili prodalo. Kada su gotovo svi optimisti, potencijalnih novih kupaca je malo, a kada su svi u panici, prodavci su se već iscrpli.",
      "Podaci o sentimentu prikupljaju se iz **anketa investitora** (udeo optimista i pesimista), tržišnih pokazatelja (odnos put i call opcija, indeksi implicitne volatilnosti, obim i širina tržišta), podataka o pozicioniranju na terminskim tržištima i obrade teksta iz vesti i društvenih mreža.",
      "**Kontrarijanski princip** polazi od toga da su ekstremni nivoi sentimenta znak da je većina učesnika već delovala, pa se euforija tumači kao rizik pada, a strah kao moguća prilika za kupovinu. U srednjoj zoni sentiment ne nosi korisnu informaciju, a pošto ekstremi mogu trajati mesecima, koristi se kao filter režima i upozorenje na rizik, a ne kao precizan okidač za ulaz.",
      "Da bismo pokazatelje u različitim jedinicama objedinili u **složeni indeks**, standardizujemo ih prema prethodnoj istoriji (z-skor) i usklađujemo smer tako da viša vrednost svuda označava veći optimizam (znak se okreće kod put/call odnosa i volatilnosti). Time primenjujemo istu logiku normalizacije i agregacije kao u uvodnoj lekciji."
    ],
    formulas: [
      ['Bull-bear razlika', 'S = %optimista − %pesimista'],
      ['Standardizovani sentiment', 'z = (S − μ_ist) / σ_ist', 'μ i σ iz prethodnog perioda, bez curenja'],
      ['Složeni indeks', 'Z = (z_BB − z_put/call − z_vol) / 3', 'znak se okreće kod pokazatelja straha'],
      ['Kontrarijanski pragovi', 'Z > 1 → oprez,  Z < −1 → prilika', 'u srednjoj zoni nema prednosti']
    ],
    exampleIntro: ['Anketa pokazuje 55% optimista i 20% pesimista, odnos put i call opcija iznosi 0.6, a indeks volatilnosti 12.'],
    guided: [
      ['Standardizujte anketni sentiment.', 'Razlika optimista i pesimista iznosi 35 procentnih poena, pa uz istorijski prosek 6 i σ od 15 dobijamo z = 1.93, što ukazuje na izražen optimizam.'],
      ['Uskladite smer tržišnih pokazatelja.', 'Nizak put/call odnos (malo zaštite od pada) i niska volatilnost (samozadovoljstvo) posle okretanja znaka takođe daju visoke pozitivne z-skorove.'],
      ['Primite signal kao filter rizika.', 'Kada složeni z-skor pređe 1, kontrarijanski oprez opravdava smanjenje veličine pozicije ili pooštravanje stopa, umesto automatskog otvaranja suprotne pozicije.'],
      ['Proverite istorijski ishod.', 'Pre uvođenja filtera proverite prosečan prinos u narednih jedan do tri meseca posle sličnih ekstrema i broj zabeleženih slučajeva.']
    ],
    experiment: [
      'U simulaciji sentimenta najpre zapišite složeni skor i tumačenje pri početnim vrednostima (optimisti 52%, pesimisti 22%, put/call 0.62, volatilnost 13). Zatim pomerite put/call na 0.95 i volatilnost na 19 (neutralne nivoe), ostavljajući optimiste na 52% i pesimiste na 22%, i proverite novo tumačenje. Na kraju postavite optimiste na 20%, pesimiste na 55%, put/call na 1.30 i volatilnost na 35, pa zabeležite novi složeni skor i tumačenje.'
    ],
    practice: [
      'Analiza sentimenta neposredno se povezuje sa **bihevioralnim finansijama** (FOMO, pristrasnost potvrđivanja i averzija prema gubitku), jer je masovno raspoloženje zbir pojedinačnih pristrasnosti. U strategijama sentiment služi kao filter režima koji se uvek standardizuje na prošlim podacima i testira istim postupkom kao tehnički signali.'
    ]
  }
});
/* Simulacije ove lekcije */
/* P10 · Sentiment: kontrarijanski pokazatelj */
stepWidgets.sentiment = {
  render: key => pgShell(key, 'Anketa sentimenta i kontrarijansko tumačenje', 'analiza sentimenta', [
    ['range', 'bull', 'Optimisti (bull), %', 10, 70, 1, 52, 'raw'],
    ['range', 'bear', 'Pesimisti (bear), %', 10, 70, 1, 22, 'raw'],
    ['range', 'pc', 'Put/call odnos', 0.4, 1.6, 0.01, 0.62, 'raw'],
    ['range', 'vol', 'Indeks implicitne volatilnosti', 10, 60, 1, 13, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Z-skorovi pokazatelja sentimenta"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const bearInput = root.querySelector('[data-k="bear"]');
    const bears = Math.min(s.bear, 100 - s.bull);
    bearInput.max = Math.min(70, 100 - s.bull);
    bearInput.value = bears;
    root.querySelector('[data-out="bear"]').textContent = String(bears);
    const spread = s.bull - bears;
    /* Ilustrativni dugoročni proseci i standardne devijacije, ne zvanični podaci. */
    const z = [((spread - 6) / 15) || 0, ((0.95 - s.pc) / 0.18) || 0, ((19 - s.vol) / 7) || 0];
    const names = ['Bull − bear', 'Put/call', 'Volatilnost', 'Indeks'];
    const comp = pgMean(z);
    pgChart(root.querySelector('[data-c]'), {height: 200, n: 4, xTick: i => names[i],
      panels: [{bars: {values: [...z, comp], color: v => v > 1 ? pgPalette.down : v < -1 ? pgPalette.up : '#9fb0bd'}, hlines: [{y: 1}, {y: -1}], label: 'z-skor'}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Neutralnih ispitanika', pgFix(100 - s.bull - bears, 0) + '%'], ['Bull − bear', pgFix(spread, 0) + ' p.p.'],
      ['z · bull − bear', pgFix(z[0], 2)], ['z · put/call, obrnut znak', pgFix(z[1], 2)], ['z · volatilnost, obrnut znak', pgFix(z[2], 2)],
      ['Složeni skor', pgFix(comp, 2), comp > 1 ? 'neg' : comp < -1 ? 'pos' : ''],
      ['Tumačenje', comp > 1 ? 'Euforija, kontrarijanski oprez' : comp < -1 ? 'Strah, kontrarijanska prilika' : 'Neutralno']
    ]) + `<p class="ta-feedback">Pokazatelji su standardizovani prema ilustrativnim dugoročnim prosecima, a ne prema zvaničnim vrednostima, pa ih je moguće sabrati u jedan indeks. Sentiment se na ekstremima tumači kontrarijanski, jer kada su gotovo svi učesnici optimisti, preostalo je malo potencijalnih kupaca. U srednjoj zoni pokazatelj ne nosi korisnu informaciju, a ekstremi mogu potrajati, pa sentiment pokazuje koliko je učesnika već zauzelo stranu, a ne i kada će se tržište okrenuti.</p>`;
  })
};
Object.assign(dopuna, {
  'p10-sentiment': {
    primer: {
      naslov: 'Složeni indeks',
      koraci: [
        'Bull-bear razlika iznosi +35, a istorijski prosek je +6 uz devijaciju 15, pa je z = 1.93.',
        'Put/call odnos iznosi 0.6, a prosek je 0.9 uz devijaciju 0.15, pa je z = −2, a sa obrnutim znakom +2.',
        'Indeks volatilnosti iznosi 12, a prosek 19 uz devijaciju 6, pa je z ≈ −1.2, a sa obrnutim znakom +1.2.',
        'Složeni indeks je (1.93 + 2 + 1.2)/3 ≈ 1.71, pa je sentiment u zoni euforije i kontrarijanski čitalac bi bio oprezan.'
      ],
      zakljucak: 'Sentiment je bolji kao upozorenje na rizik nego kao precizan signal za ulaz, jer ekstremno raspoloženje može trajati mesecima.'
    },
    citanje: [
      'Stubovi prikazuju standardizovane vrednosti svakog pokazatelja, a put/call i volatilnost okrenuti po znaku kako bi viša vrednost svuda označavala veći optimizam.',
      'Složeni z predstavlja prosek tri pokazatelja, a tumačenje se menja kada pređe pragove +1 ili −1.',
      'Pomerite samo jedan pokazatelj do ekstrema dok su ostali neutralni i uočite kako kombinovanje smanjuje uticaj šuma pojedinačnog izvora.'
    ]
  },
  'sentiment': {
    teorija: [
      'Tržišna cena ne reaguje na vest samu po sebi, već na razliku između objavljenog i očekivanog. Ako analitičari očekuju rast dobiti od 15%, a kompanija objavi 10%, cena može pasti iako je vest objektivno pozitivna. Zato se u analizi vesti meri iznenađenje, a ne ton naslova.',
      'U empirijskim studijama reakcija na vest meri se kao abnormalni prinos, odnosno razlika između ostvarenog prinosa i prinosa koji bi se očekivao bez vesti. Kumulativni abnormalni prinos oko datuma objave pokazuje koliko je informacije tržište ugradilo u cenu i da li je to učinilo odmah ili postepeno.'
    ],
    formule: [
      ['Iznenađenje u zaradi', 'SUE = (EPS objavljeni − EPS očekivani) / σ(prognoza)'],
      ['Abnormalni prinos', 'ARₜ = Rₜ − E[Rₜ]', 'E[Rₜ] je, na primer, prinos tržišta'],
      ['Kumulativni abnormalni prinos', 'CAR = Σₜ ARₜ']
    ],
    primer: {
      naslov: 'Dobra vest i pad cene',
      koraci: [
        'Kompanija objavi rast dobiti od 12%, a konsenzus analitičara je 18%.',
        'Na dan objave akcija padne 4%, a tržište poraste 1%, pa je abnormalni prinos −5%.',
        'Narednih pet dana abnormalni prinosi su −0.5%, −0.3%, 0.1%, 0 i −0.2%, pa CAR za šest dana iznosi −5.9%.',
        'Većina reakcije desila se prvog dana, što ukazuje da je tržište brzo ugradilo informaciju.'
      ],
      zakljucak: 'Ton vesti bez poređenja sa očekivanjem može dati pogrešan zaključak o smeru reakcije.'
    }
  },
  '3-3/c1': {
    teorija: [
      'Strah od propuštanja prilike (eng. Fear Of Missing Out, FOMO) navodi investitora da kupi posle naglog rasta, jer ga gubitak potencijalne zarade boli više nego što racionalna procena opravdava. Problem nije sam rast cene, već to što viša ulazna cena pri istom cilju i istom zaštitnom nivou menja odnos nagrade i rizika, često do tačke kada ulaganje više nema smisla.',
      'Najbolja zaštita je pravilo zapisano pre nego što se cena pokrene, odnosno najviša prihvatljiva ulazna cena za zadati cilj, stop i minimalni odnos nagrade i rizika. Ako je cena iznad te granice, odluka je unapred doneta, a nova kupovina zahteva novu analizu sa novim argumentima, a ne samo činjenicu da je cena porasla.'
    ],
    formule: [
      ['Odnos nagrade i rizika', 'R = (T − E) / (E − S)'],
      ['Najviša ulazna cena', 'Eₘₐₓ = (T + Rₘᵢₙ · S) / (1 + Rₘᵢₙ)']
    ],
    primer: {
      naslov: 'Granica ulaza',
      uvod: 'Cilj je 60, zaštitni nalog 46, a minimalni prihvatljivi odnos nagrade i rizika 2.',
      koraci: [
        'Najviša ulazna cena je (60 + 2 · 46)/3 ≈ 50.67.',
        'Pri ulazu po 50 odnos je (60 − 50)/(50 − 46) = 2.5, pa je ulaz prihvatljiv.',
        'Posle skoka na 56 odnos pada na (60 − 56)/(56 − 46) = 0.4, odnosno rizikujete 10 da biste zaradili 4.',
        'Da bi ulaz po 56 bio opravdan, cilj bi morao biti bar 56 + 2 · 10 = 76, a za to je potreban novi argument.'
      ],
      zakljucak: 'Rast cene sam po sebi pogoršava ulaz, pa unapred zapisana granica ulaza sprečava da emocija promeni plan.'
    },
    citanje: [
      'Stubovi pokazuju odnos nagrade i rizika za dve ulazne cene pri istom cilju i stopu.',
      'Pad sa 2.5 na 0.4 pokazuje da je kasniji ulaz, uz isti plan, više od šest puta lošiji.'
    ]
  },
  '3-3/c3': {
    teorija: [
      'Averzija prema gubitku znači da gubitak određenog iznosa doživljavamo snažnije nego dobitak istog iznosa. Istraživanja teorije izgleda procenjuju da je gubitak psihološki približno dva puta teži od jednakog dobitka. U investiranju se to ogleda u sklonosti da se dobitne pozicije prerano zatvaraju, a gubitne predugo drže, što se naziva efekat dispozicije.',
      'Dnevnik odluka je praktičan alat protiv ove pristrasnosti. Pre ulaza zapisujete razlog, cilj, nivo na kome je ideja pogrešna i očekivanu verovatnoću, a pri izlazu beležite da li je odluka bila u skladu sa planom. Tako odvajate kvalitet odluke od ishoda, jer dobra odluka može imati loš ishod i obrnuto.'
    ],
    formule: [
      ['Funkcija vrednosti', 'v(x) = x za x ≥ 0, v(x) = λ · x za x < 0', 'λ ≈ 2'],
      ['Udeo ostvarenih dobitaka', 'PGR = ostvareni dobici / (ostvareni + neostvareni dobici)'],
      ['Udeo ostvarenih gubitaka', 'PLR = ostvareni gubici / (ostvareni + neostvareni gubici)'],
      ['Efekat dispozicije', 'PGR − PLR > 0']
    ],
    primer: {
      naslov: 'Analiza dnevnika',
      koraci: [
        'U dnevniku je 40 pozicija, od kojih je 22 imalo dobitak, a 18 gubitak u nekom trenutku.',
        'Od 22 dobitne zatvoreno je 16 ranije od plana, a od 18 gubitnih samo 5 je zatvoreno na planiranom stopu, dok je 13 držano duže.',
        'PGR je oko 0.73, a PLR oko 0.28, pa je razlika 0.45 jasan znak efekta dispozicije.',
        'Prosečan dobitak je zbog toga manji od planiranog, a prosečan gubitak veći, pa je očekivanje strategije lošije nego u testu.'
      ],
      zakljucak: 'Dnevnik pretvara osećaj u merljive podatke i pokazuje gde se izvršenje razlikuje od plana.'
    }
  }
});
Object.assign(appliedNotes, {
 'sentiment':[
  ['Od naslova do vremenski poravnate mase podataka',[
   'Neslaganje između kretanja cene i tona vesti često se razjasni kada se pogleda šta je tržište već očekivalo. Koristan atribut je iznenađenje, na primer (objavljeni EPS − konsenzus) / |konsenzus|, pod uslovom da konsenzus ima smislen imenilac različit od nule, dok smer naslova, izvor i vreme prijema ostaju zasebne kolone. Pri obuci klasifikatora zadržite hronološku podelu podataka i pratite kako se rečnik vesti menja kroz vreme.',
   'Ako akcija poraste 0.5%, tržište 2%, a ranije procenjena beta iznosi 1.2, jednostavan model bez slobodnog člana očekuje rast akcije od 2.4%, pa je odstupanje −1.9 procentnih poena. Tržišno prilagođena razlika iz ranijeg primera iznosi −1.5, a razlika između ova dva rezultata potiče od toga što drugi račun uključuje istorijsku osetljivost akcije na indeks. Model očekivanog prinosa zato izaberite pre nego što pogledate ishod.'
  ]]
 ]
});

/* Raspored po pojmovima */
Object.assign(raspored, {
  'p10-sentiment': [
    ['Šta je sentiment', 'p0'],
    ['Odakle dolaze podaci', 'p1', 'f0'],
    ['Složeni indeks', 'p3', 'f1 f2'],
    ['Kontrarijansko tumačenje', 'p2', 'f3'],
    ['Veza sa ponašanjem investitora', 'p4']
  ],
  'sentiment': [
    ['Vest, očekivanje i reakcija', 'p2', 'f0', 'p0'],
    ['Abnormalni prinos', 'p3', 'p1', 'f1 f2'],
    ['Od naslova do podataka', 'n0']
  ],
  '3-3/c1': [
    ['Strah od propuštanja prilike (FOMO)', 'p2', 'p0'],
    ['Najviša prihvatljiva cena', 'p3', 'p1', 'f0 f1']
  ],
  '3-3/c3': [
    ['Averzija prema gubitku', 'p2', 'f0'],
    ['Efekat dispozicije', 'p0', 'f1 f2 f3'],
    ['Dnevnik odluka', 'p3', 'p1']
  ]
});
