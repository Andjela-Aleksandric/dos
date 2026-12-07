/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p12-trenddoji': {
    context: ['Strategija „Trend i doji” spaja elemente iz cele druge polovine kursa, pa pokretni prosek identifikuje trend, doji ukazuje na njegov mogući kraj, a pozicija se otvara suprotno trendu i zatvara na TP/SL. Prolazimo kroz celu strategiju, od opisa i modela do optimizacije i testa, kao šablon za sopstveni rad.'],
    theory: [
      'Strategija koristi prost pokretni prosek perioda n nad cenama otvaranja za određivanje trenda, pa ako je SMA tekućeg bara manji od SMA pre pet barova, trend je silazni, a ako je veći, uzlazni. Kada se pojavi doji sa tolerancijom x, smatra se da je trend prekinut i otvara se pozicija suprotna trendu, odnosno BUY posle silaznog i SELL posle uzlaznog trenda. Istovremeno je otvorena najviše jedna pozicija. U našoj simulaciji toleranciju doji sveće, udaljenost cilja i udaljenost stopa dosledno merimo u pipsima. Pozicija koja je i dalje otvorena na kraju testnog prozora zatvara se po modelovanoj kotaciji tog zatvaranja.',
      'Parametri strategije su n (period proseka), x (tolerancija doji sveće), TP i SL. U izvornom testu strategije parametri su optimizovani na intervalima x = 0 : 1 : 10, n = 10 : 1 : 20, TP = 400 : 50 : 1000 i SL = −400 : −50 : −1000 (kako su zabeleženi u izvornom testu), na paru EUR/USD, vremenskom okviru M15 i periodu od 18 meseci. Puna mreža sadrži 13 · 13 · 11 · 11 = 20.449 mogućih kombinacija. Rad navodi genetsku pretragu i 253 profitabilna rezultata. Veličina mreže sama po sebi ne pokazuje koliko je jedinstvenih kombinacija algoritam zaista ocenio.',
      'Najbolje kombinacije u izvornom testu imale su TP = 500 i x = 0 („pravi” doji), uz profitni faktor između 3 i 4,2, ali na svega 24 transakcije. Takav rezultat mora se tumačiti oprezno, jer mali broj naloga i hiljade isprobanih kombinacija znače da je deo ostvarenog uspeha verovatno slučajan, pa je test na kasnijem periodu i drugim valutnim parovima obavezan.'
    ],
    formulas: [
      ['Uslov za BUY', 'SMA_n(0) < SMA_n(5)  ∧  |O₁ − C₁| / pip ≤ x'],
      ['Uslov za SELL', 'SMA_n(0) > SMA_n(5)  ∧  |O₁ − C₁| / pip ≤ x'],
      ['Izlaz', 'P/L u pipsima ≥ TP  ∨  P/L u pipsima ≤ −SL']
    ],
    exampleIntro: ['Pratimo jedan nalog od signala do zatvaranja.'],
    guided: [
      'Pri vrednosti SMA(11) nad otvaranjima od 1,08420 na tekućem baru i 1,08510 pre pet barova, trend je silazni.',
      'Prethodni bar ima O = 1,08395 i C = 1,08399, pa razlika |O − C| = 0,4 pipsa ne prelazi prag x = 0,5 i bar je doji.',
      'Otvaramo BUY na otvaranju tekućeg bara po Ask = Open + spred.',
      'TP je postavljen 50 pipsa iznad ulaza, a SL 45 pipsa ispod, i pozicija ostaje otvorena dok se jedan od nivoa ne dodirne, pri čemu se novi signali u međuvremenu zanemaruju.'
    ],
    experiment: ['Menjajte parametre i granicu optimizacionog perioda. Pratite razliku između rezultata na optimizaciji i testu i broj naloga u svakom periodu.'],
    practice: [
      'Moguća unapređenja obuhvataju filter volatilnosti (ATR), potvrdu sledećom svećom, izlaz na suprotan signal, određivanje veličine pozicije prema riziku kao procenat kapitala po SL-u, kao i test na više parova i vremenskih okvira.',
      'Upravljanje rizikom (sledeća lekcija) određuje koliki deo kapitala sme da se izgubi po trgovini i pokazuje kako niz gubitaka utiče na kapital čak i kada je očekivanje strategije pozitivno.'
    ],
    pitfalls: ['Proglašavanje strategije uspešnom na osnovu optimizacionog perioda.', 'Mali broj naloga (npr. 24) kao osnova za zaključak.', 'Kontra-trend ulaz bez potvrde u snažnom trendu.', 'Fiksni TP/SL u pipsima kroz periode vrlo različite volatilnosti.'],
    task: 'Pronađite parametre koji na optimizaciji daju PF > 1,3 i bar 30 naloga. Zabeležite rezultat na testu. Zatim pomerite svaki parametar za jedan korak i zapišite da li se rezultat na optimizaciji drastično menja (nestabilnost) - to je priprema za sledeću celinu o optimizaciji.'
  },
  'v10-optimizacija2d': {
  context: ['Rezultati optimizacije najčešće se prikazuju dvodimenzionalnim mapama, na kojima boja polja za svaki par parametara pokazuje ostvareni rezultat. Postupak je isti na svakoj platformi, pa ga ovde prolazimo bez programskog koda.'],
  theory: [
    'Optimizacija je sistematsko pretraživanje prostora parametara, u kome se za svaki parametar zadaju interval i korak, kao na primer SL = −800 : 100 : −500, TP = 500 : 100 : 800 i kraći MA = 5 : 1 : 8 na periodu od 1.1.2019. do 31.12.2020. i vremenskom okviru H4. Potpuna pretraga isprobava sve kombinacije, dok se pri prevelikom broju kombinacija koristi genetski algoritam koji pretražuje samo obećavajuće oblasti.',
    'Kriterijum optimizacije mora biti izabran unapred, bilo da je to profit, profitni faktor, drawdown % ili njihova kombinacija. Rezultati se izveštavaju u vidu tabela po pet najboljih kombinacija za svaki kriterijum uz broj transakcija, kao i putem 2D mapa parova parametara.',
    'Pod robusnošću podrazumevamo da je dobra ona kombinacija čiji su i susedi dobri (plato), a ne izolovan vrh okružen lošim rezultatima, jer je izolovan vrh najčešće posledica šuma. Što više kombinacija isprobamo, to je veća verovatnoća da će najbolja izgledati dobro i čisto slučajno usled višestrukog testiranja (data snooping).'
  ],
  formulas: [
    ['Broj kombinacija', 'K = Π (brojVrednostiⱼ)', 'npr. 9 · 9 = 81'],
    ['Stabilnost izbora', 'ocena = prosek rezultata u 3 × 3 okolini']
  ],
  exampleIntro: ['Postupak bez curenja, korak po korak:'],
  guided: [
    'Podatke podelite na optimizacioni period, na primer barove od 1 do 1000, i test period koji sledi posle njega, od 1001 do 1500. Rezultati na test periodu ne gledaju se sve dok izbor parametara nije završen.',
    'Izaberite kriterijum i mrežu (TP i SL od 20 do 100 pipsa, korak 10).',
    'Na mapi izaberite polje na platou, zapišite izbor i obrazloženje.',
    'Tek tada pokrenite test sa zamrznutim parametrima i uporedite rezultate. Ako je pad rezultata velik, izbor je bio prilagođen šumu.'
  ],
  experiment: ['Menjajte kriterijum i fiksne parametre n i x. Zatim kliknite na izolovan vrh, pa na polje na platou, i za oba izbora zapišite rezultat testa.'],
  practice: ['Walk-forward provera ponavlja postupak u pokretnim prozorima, pa se strategija najpre optimizuje na periodu A i testira na periodu B, zatim optimizuje na periodu A+B ili na pomerenom prozoru i testira na periodu C, i tako dalje. Strategija je uverljiva ako je rezultat na nizu testova stabilan.'],
  pitfalls: ['Gledanje test perioda pre izbora.', 'Biranje maksimuma bez pogleda na susede.', 'Optimizacija na malom broju naloga.', 'Izveštavanje samo najbolje kombinacije, bez broja isprobanih.'],
  task: 'Za kriterijum „profit“ zapišite najbolje polje i njegov rezultat na testu, a zatim izaberite polje sa najboljim prosekom 3 × 3 suseda i uporedite rezultate. Koji je izbor bolje prošao na testu i zašto to nije slučajno?'
}
});
/* Simulacije ove lekcije */
/* P12 · Strategija „Trend i doji” sa podelom na optimizaciju i test */
const pgTDRows = pgForexSeries(2024, 1500, {vol: 0.0009, dojiRate: 0.06});
stepWidgets.trenddoji = {
  render: key => pgShell(key, 'Strategija „Trend i doji”', 'kompletna strategija, optimizacioni i test period', [
    ['range', 'n', 'Period SMA n (nad cenama otvaranja)', 5, 30, 1, 11, 'raw'],
    ['range', 'x', 'Doji tolerancija x, pips', 0, 4, 0.5, 0.5, 'raw'],
    ['range', 'tp', 'Take profit, pips', 10, 100, 5, 50, 'raw'],
    ['range', 'sl', 'Stop loss, pips', 10, 100, 5, 45, 'raw'],
    ['range', 'spread', 'Spred, pips', 0, 3, 0.1, 1.3, 'raw'],
    ['range', 'split', 'Kraj optimizacionog perioda (bar)', 600, 1300, 50, 1000, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Kriva kapitala strategije"></canvas>
     ${pgLegend([['Kumulativni rezultat, pips', pgPalette.a], ['Optimizacioni period (osenčeno)', 'rgba(14,219,172,.35)'], ['Cena (desno, skalirano)', '#cfdbe4']])}
     <div class="table-wrap" data-t></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const cfg = {rule: 'trenddoji', n: s.n, x: s.x, tp: s.tp, sl: s.sl, spread: s.spread};
    const tr = pgRunStrategy(pgTDRows, cfg, 0, s.split), te = pgRunStrategy(pgTDRows, cfg, s.split, pgTDRows.length);
    const trEnd = tr.equity[s.split - 1] ?? 0;
    const eq = pgTDRows.map((_, i) => i < s.split ? tr.equity[i] : (te.equity[i] ?? 0) + trEnd);
    const price = pgTDRows.map(r => r[3]), pmin = Math.min(...price), pmax = Math.max(...price), emin = Math.min(...eq.filter(Number.isFinite)), emax = Math.max(...eq.filter(Number.isFinite));
    const pScaled = price.map(p => emin + (p - pmin) / (pmax - pmin) * ((emax - emin) || 1));
    pgChart(root.querySelector('[data-c]'), {height: 300, n: pgTDRows.length, shade: {from: 0, to: s.split - 1}, panels: [{label: 'Kumulativno, pips', lines: [{values: pScaled, color: '#cfdbe4', width: 1}, {values: eq, color: pgPalette.a, width: 2}], hlines: [{y: 0}]}]});
    const a = pgMetrics(tr.trades), b = pgMetrics(te.trades);
    const row = (name, m) => `<tr><th scope="row">${name}</th><td>${m.n}</td><td>${num(Math.round(m.net))}</td><td>${pgPF(m.pf)}</td><td>${pgPct(m.win, 0)}</td><td>${pgPct(m.mddPct, 2)}</td></tr>`;
    root.querySelector('[data-t]').innerHTML = `<table><thead><tr><th>Period</th><th>Naloga</th><th>Profit, USD (1 lot)</th><th>Profitni faktor</th><th>Uspešnost</th><th>Drawdown %</th></tr></thead><tbody>${row('Optimizacija (1-' + s.split + ')', a)}${row('Test (' + (s.split + 1) + '-' + pgTDRows.length + ')', b)}</tbody></table>`;
    root.querySelector('[data-f]').textContent = (a.n < 30 || b.n < 30 ? `U jednom od perioda ima manje od 30 naloga, pa je rezultat pod snažnim uticajem slučaja. ` : '') +
      `BUY pozicija se otvara kada je SMA(${s.n}) nad otvaranjima tekućeg bara manji od SMA pre 5 barova, što označava silazni trend, i kada je prethodni bar doji sa tolerancijom od ${pgFix(s.x, 1)} pipsa, jer tada očekujemo kraj trenda i otvaramo poziciju suprotnu njemu. Pravilo za SELL je simetrično. Strategija u svakom trenutku drži najviše jednu poziciju sa fiksnim lotom od 1 lota, odnosno 10 USD po pipsu, izlazi na TP ili SL i zatvara preostalu poziciju na kraju prozora.`;
  })
};

/* V10/V12 · Optimizacija dva parametra i provera na testu */
stepWidgets.optimizacija2d = {
  render: key => `<section class="ta-lab pg-lab" id="pg-${key}">
    <div class="ta-heading"><h3>Mapa optimizacije: TP × SL</h3><span>optimizacija bez curenja</span></div>
    <div class="pg-controls">${[['select', 'metric', 'Kriterijum', [['net', 'Profit'], ['pf', 'Profitni faktor'], ['dd', 'Drawdown % (manje je bolje)'], ['n', 'Broj naloga']], 'net'], ['range', 'n', 'SMA period n (fiksno)', 5, 30, 1, 11, 'raw'], ['range', 'x', 'Doji tolerancija x (fiksno)', 0, 4, 0.5, 0.5, 'raw']].map(pgControl).join('')}</div>
    <p class="micro">Kliknite polje da izaberete kombinaciju. Mreža: TP i SL od 20 do 100 pipsa sa korakom 10 (9 × 9 = 81 backtest), optimizacioni period barovi 1-1000.</p>
    <div class="pg-heatwrap"><div class="pg-heat" data-heat role="grid" aria-label="Rezultati optimizacije"></div></div>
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
        return `<button type="button" class="pg-cell${sel ? ' sel' : ''}${c === best ? ' best' : ''}" data-cell="${i},${j}" style="background:${pgHeat(v, mn, mx, s.metric === 'dd')}" title="TP ${c.tp}, SL ${c.sl}: ${pgFix(v, 2)}">${s.metric === 'net' ? pgFix(v / 1000, 1) + 'k' : pgFix(v, s.metric === 'n' ? 0 : 1)}</button>`;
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
        ? `Test je otkriven za unapred zamrznutu kombinaciju. Ako je pad rezultata sa optimizacionog na test period veliki, izbor je verovatno prilagođen šumu. Za novi izbor promenite n ili x, imajući na umu da je ovaj test period time već iskorišćen.`
        : `${profitable} od 81 kombinacija je profitabilno na optimizacionom periodu. Kada isprobamo mnogo kombinacija, najbolja će izgledati dobro i slučajno. Birajte polje okruženo dobrim susedima (stabilan „plato”), a ne izolovan vrh.`;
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
