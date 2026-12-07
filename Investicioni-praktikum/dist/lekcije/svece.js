/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(koraci, {
  'p7-anatomija': {
    context: [
      'Japanska sveća sažima trgovanje u jednom periodu u četiri cene, otvaranje (O), maksimum (H), minimum (L) i zatvaranje (C). Iz tih brojeva se vidi ko je vodio period i koliko je ta prednost bila uverljiva. Zatvaranje iznad otvaranja znači da su kupci završili jači, a duga senka pokazuje da je cena otišla daleko i da je odatle vraćena.',
      'Ove oblike analitičari često prepoznaju od oka, ali oko nije dosledno, pa ista sveća jednom deluje kao doji, a drugi put ne. Zato u ovom delu svaki oblik pretvaramo u merljiv uslov nad četiri cene. Tek kada je oblik tako zapisan, može da se izbroji na istoriji, proveri statistički i prepusti programu.'
    ],
    theory: [
      'Telo sveće je razlika između zatvaranja i otvaranja, |C − O|. Ako je C veće od O, sveća je rastuća i crta se kao bela ili zelena, a ako je manje, sveća je opadajuća i crta se kao crna ili crvena. Gornja senka je deo raspona iznad tela, H − max(O, C), a donja senka deo ispod tela, min(O, C) − L. Raspon H − L obuhvata celu sveću, pa telo i senke najlakše poredimo kao njegove delove.',
      'Udeo tela u rasponu govori koliko je jedna strana bila uverljiva. Kada telo zauzima veći deo raspona, cena je ceo period išla u jednom smeru. Kada je telo malo, a senke duge, cena je lutala i period se završio blizu mesta na kome je počeo. Sveća pri tome ne otkriva kojim redom su dostignuti maksimum i minimum, već samo gde su bili.',
      'Doji je sveća čije je zatvaranje praktično jednako otvaranju. Cene se na stvarnim podacima retko poklapaju do poslednje decimale, pa doji definišemo granicom i kažemo da je telo manje od zadatog dela raspona, na primer 5%. Vrstu dojija zatim određuju senke. Gravestone doji ima otvaranje i zatvaranje pri samom minimumu i dugu gornju senku, pa pokazuje da je rast tokom perioda odbijen. Dragonfly doji je njegov odraz, sa otvaranjem i zatvaranjem pri maksimumu i dugom donjom senkom. Long-legged doji ima duge senke na obe strane, a four-price doji nastaje kada su sve četiri cene iste.',
      'Marubozu je suprotnost dojiju, jer gotovo nema senki. Beli marubozu se otvara na minimumu i zatvara na maksimumu, a crni se otvara na maksimumu i zatvara na minimumu. U oba slučaja jedna strana je vodila od prvog do poslednjeg trenutka perioda.',
      'Hammer ima malo telo pri vrhu raspona i donju senku bar dva puta dužu od tela. Isti oblik dobija drugo ime u zavisnosti od toga šta mu je prethodilo. Posle pada to je hammer i pokazuje da su kupci odbranili niže cene, a posle rasta to je hanging man i upozorava da prodavci počinju da pritiskaju. Isti odnos važi za par inverted hammer i shooting star, koji imaju dugu gornju senku. Zato oblik nikada ne čitamo odvojeno od trenda koji mu je prethodio.'
    ],
    formulas: [
      ['Raspon', 'R = H − L'],
      ['Telo', 'B = |C − O|'],
      ['Gornja i donja senka', 'U = H − max(O, C),  D = min(O, C) − L'],
      ['Doji uz granicu ε', 'B ≤ ε · R'],
      ['Oblik hammer sveće', 'D ≥ 2B  i  U je kratka']
    ],
    note: 'Long-legged doji bi se mogao definisati strogom jednakošću H − O = O − L, ali takva jednakost se na decimalnim cenama gotovo nikada ne ostvaruje. Zato sve definicije u kursu koriste granicu izraženu u pipsima ili u procentu raspona, kao i strategija „Trend i doji“ kroz parametar x.',
    exampleIntro: ['Na satnom grafikonu EUR/USD jedna sveća ima O = 1,0850, H = 1,0890, L = 1,0848 i C = 1,0851. Klasifikovaćemo je redosledom koji možete primeniti na bilo koju sveću, uz granicu za doji od 5% raspona.'],
    guided: [
      ['Izračunajte raspon.', 'H − L = 1,0890 − 1,0848 = 0,0042, odnosno 42 pipsa.'],
      ['Izračunajte telo i njegov udeo u rasponu.', '|C − O| = 1,0851 − 1,0850 = 1 pip, što je 1/42 ≈ 2,4% raspona.'],
      ['Izračunajte obe senke.', 'Gornja senka je H − C = 1,0890 − 1,0851 = 39 pipsa, a donja O − L = 1,0850 − 1,0848 = 2 pipsa.'],
      ['Proverite uslov za doji.', 'Telo od 2,4% raspona manje je od granice od 5%, pa je sveća doji.'],
      ['Odredite vrstu dojija prema senkama.', 'Gornja senka zauzima oko 93% raspona, a donja oko 5%, pa je ovo gravestone doji.'],
      ['Protumačite oblik u kontekstu.', 'Kupci su tokom sata podigli cenu za 39 pipsa, a prodavci su je do zatvaranja vratili na nivo otvaranja. Posle rasta to je upozorenje da je viša cena odbijena, dok posle pada ista sveća nosi mnogo manje informacija.']
    ],
    experiment: ['Počnite od dugmeta Hammer, a zatim podižite minimum L sve dok sveća ne prestane da bude hammer. Isto uradite sa granicom za doji i zapišite pri kojoj vrednosti sveća sa malim telom postaje doji.'],
    practice: ['Sveća opisuje odnos snaga u jednom periodu, a ne gotov signal. Značenje dobija tek kroz položaj u trendu, blizinu podrške ili otpora i potvrdu naredne sveće, na primer zatvaranje ispod tela shooting stara. Dva primera ispod pokazuju kako se oblik čita zajedno sa trendom i šta potvrda menja u odluci.'],
    pitfalls: ['Stroga jednakost decimalnih cena u definiciji dojija.', 'Tumačenje hammer sveće bez prethodnog pada.', 'Ista granica u pipsima za različite vremenske okvire i instrumente, iako sveće od jednog minuta i od jednog dana imaju potpuno različite raspone.'],
    task: 'Napravite sveću koja je doji pri granici od 5%, ali ne i pri granici od 2%. Zatim zapišite pravilo prepoznavanja shooting stara kao uslove nad O, H, L, C i trendom prethodne tri sveće.'
  },
  'p7-skener': {
    context: ['Jedna sveća retko nosi dovoljno informacija, zbog čega se obrasci često kombinuju, kao što su trend od dva do tri bara istog smera, doji na određenoj poziciji ili doji posle kog sledi white marubozu. Ključno pitanje je uvek isto, a to je da li se posle obrasca dešava nešto drugačije nego u proseku.'],
    theory: [
      'Trend od N barova predstavlja N uzastopnih rastućih (C > O) ili opadajućih (C < O) barova. Pri tome treba odlučiti da li su dva ili tri bara dovoljna, da li je potrebno četiri od pet, ili da razlika između otvaranja prvog i zatvaranja poslednjeg bara bude veća od zadatog praga. Svaka takva definicija je hipoteza koju treba testirati, a ne unapred prihvaćena činjenica.',
      'U okviru vremenskog konteksta ispitujemo da li se trgovanje petkom, pred praznike ili u satima otvaranja tržišta razlikuje od ostalih perioda, kao i da li treba trgovati pri visokoj ili niskoj volatilnosti. Vremenske promenljive poput dana u nedelji ili sata mogu se dodati u pravilo, ali svako dodatno grananje povećava rizik od prilagođavanja šumu.',
      'Statistička provera obrasca sprovodi se tako što uporedimo prosečnu promenu cene h barova posle obrasca sa prosekom posle svih barova (osnovom). Razlika je ubedljiva samo ako je veća od nesigurnosti procene (standardna greška = s/√n) i ako se održava i posle troškova i na drugom periodu.'
    ],
    formulas: [
      ['Uzlazni trend od N barova', '∀k ∈ {1…N}: C₋ₖ > O₋ₖ'],
      ['Ishod obrasca', 'Δₕ = (Cₜ₊ₕ − Cₜ) / pip'],
      ['Standardna greška proseka', 'SE = s / √n,  interval ≈ x̄ ± 2·SE']
    ],
    exampleIntro: ['Obrazac „doji posle tri opadajuća bara” pojavio se 18 puta.'],
    guided: [
      'Prosečna promena tri bara posle obrasca iznosi +4,1 pipsa, a posle svih barova +0,2 pipsa.',
      'Uz standardnu devijaciju od 22 pipsa standardna greška iznosi 22/√18 ≈ 5,2 pipsa, pa približan interval od 4,1 ± 10,4 pipsa obuhvata i osnovu.',
      'Razlika od 3,9 pipsa mala je u odnosu na procenjenu nesigurnost. Tek kad imamo pouzdaniju procenu, poredimo je sa ukupnim troškom ulaza i izlaza.',
      'Da poluširina približnog intervala bude manja od 3,9 pipsa, uz s = 22 i nezavisne ishode potrebno je najmanje 128 slučajeva, jer je (2 · 22/3,9)² ≈ 127,3. To je račun preciznosti, a za planiranje snage testa potrebne su dodatne pretpostavke.'
    ],
    experiment: ['Menjajte toleranciju doji sveće, broj barova N i horizont ishoda, pri čemu pratite broj slučajeva i širinu intervala poverenja. Zatim promenite seriju (seme) i proverite da li obrazac koji je delovao uspešno zadržava svoju prednost i na novim podacima.'],
    practice: ['Ovo je isti postupak kao u Python vežbi o pravilu posle pada, u kome se od hipoteze dolazi do pravila sa unapred zadatim pragom, zatim se uslovni ishod poredi sa bezuslovnim, a pravilo se na kraju testira na drugom periodu. Tek obrazac koji preživi ovu proveru ulazi u strategiju.'],
    pitfalls: ['Zaključak iz nekoliko upečatljivih primera na grafikonu.', 'Podešavanje tolerancije dok obrazac „ne proradi”.', 'Poređenje bez osnove (bezuslovnog proseka).', 'Ignorisanje spreda kada je efekat nekoliko pipsa.'],
    task: 'Pronađite kombinaciju (x, N, h) gde obrazac izgleda profitabilno, a zatim promenite seme serije tri puta. Zapišite koliko puta je efekat ostao istog znaka i šta to govori o obrascu.'
  }
});
/* Simulacije ove lekcije */
/* P7 · Anatomija i klasifikacija pojedinačne sveće */
function pgClassify(o, h, l, c, tol) {
  const range = h - l, body = Math.abs(c - o), up = h - Math.max(o, c), dn = Math.min(o, c) - l;
  const t = tol / 100;
  if (range === 0) return ['Four-price doji', 'Sve četiri cene su iste, pa se cena tokom perioda nije pomerila.'];
  if (body <= t * range) {
    if (up <= t * range && dn > t * range) return ['Dragonfly doji', 'Otvaranje i zatvaranje su na samom maksimumu. Duga donja senka pokazuje da je cena tokom perioda pala, a da su je kupci do kraja vratili na početni nivo.'];
    if (dn <= t * range && up > t * range) return ['Gravestone doji', 'Otvaranje i zatvaranje su na samom minimumu. Duga gornja senka pokazuje da je cena tokom perioda rasla, a da su je prodavci do kraja vratili na početni nivo.'];
    if (Math.abs(up - dn) <= Math.max(t * range, 0.2 * range) && up > 0.3 * range) return ['Long-legged doji', 'Obe senke su duge i slične. Cena se kretala široko u oba smera, a period se završio tamo gde je počeo.'];
    return ['Doji', 'Telo je zanemarljivo u odnosu na raspon, pa su otvaranje i zatvaranje gotovo isti. Nijedna strana nije preuzela kontrolu.'];
  }
  if (up <= t * range && dn <= t * range) return c > o
    ? ['Beli marubozu', 'Sveća gotovo nema senki. Otvara se na minimumu i zatvara na maksimumu, pa su kupci vodili ceo period.']
    : ['Crni marubozu', 'Sveća gotovo nema senki. Otvara se na maksimumu i zatvara na minimumu, pa su prodavci vodili ceo period.'];
  if (dn >= 2 * body && up <= Math.max(body * 0.5, t * range)) return ['Hammer ili hanging man', 'Donja senka je bar dva puta duža od tela, a gornje senke gotovo nema. Posle pada ovaj oblik se zove hammer i pokazuje da su kupci odbranili cenu. Posle rasta isti oblik se zove hanging man i upozorava da je prodaja počela da pritiska.'];
  if (up >= 2 * body && dn <= Math.max(body * 0.5, t * range)) return ['Inverted hammer ili shooting star', 'Gornja senka je bar dva puta duža od tela, a donje senke gotovo nema. Posle rasta ovaj oblik se zove shooting star i pokazuje da je viša cena odbijena. Posle pada zove se inverted hammer i tek uz potvrdu narednom svećom nagoveštava preokret.'];
  if (body <= 0.33 * range && up > body * 0.8 && dn > body * 0.8) return ['Spinning top', 'Telo je malo, a senke postoje sa obe strane. Kupci i prodavci su se smenjivali, pa sveća pokazuje neodlučnost.'];
  if (body >= 0.7 * range) return c > o ? ['Duga rastuća sveća', 'Telo zauzima najveći deo raspona, pa su kupci vodili veći deo perioda.'] : ['Duga opadajuća sveća', 'Telo zauzima najveći deo raspona, pa su prodavci vodili veći deo perioda.'];
  return c > o ? ['Obična rastuća sveća', 'Zatvaranje je iznad otvaranja, ali ni telo ni senke ne čine poseban obrazac.'] : ['Obična opadajuća sveća', 'Zatvaranje je ispod otvaranja, ali ni telo ni senke ne čine poseban obrazac.'];
}
const pgCandlePresets = {
  doji: [50, 70, 30, 50.2], grave: [40, 85, 40, 40.3], dragon: [70, 70, 25, 69.8], long: [50, 80, 20, 50], white: [30, 75, 30, 75], black: [75, 75, 30, 30], hammer: [62, 67, 25, 66], star: [40, 80, 35, 36], spin: [48, 72, 28, 53]
};
// razmiče oznake po visini da se ne preklapaju, a zadržava ih unutar platna
function pgRazmakni(oznake, min, gornja, donja) {
  const xs = oznake.map(o => ({...o, yy: o.y})).sort((a, b) => a.y - b.y);
  for (let i = 0; i < xs.length; i++) xs[i].yy = Math.max(xs[i].yy, gornja, i ? xs[i - 1].yy + min : -Infinity);
  for (let i = xs.length - 1; i >= 0; i--) xs[i].yy = Math.min(xs[i].yy, donja, i < xs.length - 1 ? xs[i + 1].yy - min : Infinity);
  return xs;
}
stepWidgets.svece = {
  render: key => `<section class="ta-lab pg-lab" id="pg-${key}">
    <div class="ta-heading"><h3>Konstruktor sveće</h3><span>od četiri cene do oblika sveće</span></div>
    <p class="pg-presets-uvod" id="pg-${key}-uvod">Izaberite oblik da vidite tipične cene, a zatim pomerajte klizače ili tačke na sveći i pratite kada se oblik menja.</p>
    <div class="pg-presets" role="group" aria-labelledby="pg-${key}-uvod">${[['doji', 'Doji'], ['grave', 'Gravestone doji'], ['dragon', 'Dragonfly doji'], ['long', 'Long-legged doji'], ['white', 'Beli marubozu'], ['black', 'Crni marubozu'], ['hammer', 'Hammer'], ['star', 'Shooting star'], ['spin', 'Spinning top']].map(([k, n]) => `<button type="button" class="secondary" data-preset="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
    <div class="pg-candle-grid">
      <div class="pg-controls">${[['range', 'o', 'Otvaranje O', 0, 100, 0.1, 50, 'raw'], ['range', 'h', 'Maksimum H', 0, 100, 0.1, 70, 'raw'], ['range', 'l', 'Minimum L', 0, 100, 0.1, 30, 'raw'], ['range', 'c', 'Zatvaranje C', 0, 100, 0.1, 50.2, 'raw'], ['range', 'tol', 'Granica za doji (% raspona)', 0, 15, 0.5, 5, 'raw']].map(pgControl).join('')}</div>
      <canvas class="ta-canvas" data-c aria-label="Nacrtana sveća sa označenim cenama, telom i senkama"></canvas>
    </div>
    <div class="ta-feedback" data-class role="status"></div>
    <div class="ta-readout" data-read></div>
  </section>`,
  bind: key => {
    const root = byId('pg-' + key);
    const dugmad = [...root.querySelectorAll('[data-preset]')];
    const cleanup = pgWire(key, (r, s) => {
      let {o, h, l, c} = s;
      h = Math.max(h, o, c); l = Math.min(l, o, c);
      const H = 300, {ctx, w} = pgSetup(r.querySelector('[data-c]'), H);
      const gore = h - Math.max(o, c), telo = Math.abs(c - o), dole = Math.min(o, c) - l;
      const bw = Math.min(46, Math.max(26, w * 0.1));
      // sveća stoji tako da leve oznake (delovi sveće) i desne oznake (cene) uvek stanu u platno
      ctx.font = (w < 360 ? '11px' : '12px') + ' system-ui, sans-serif';
      const levo = Math.max(...['gornja senka ' + pgFix(gore, 1), 'telo ' + pgFix(telo, 1), 'donja senka ' + pgFix(dole, 1)].map(t => ctx.measureText(t).width));
      const desno = Math.max(...[h, o, l, c].map(v => ctx.measureText('H = ' + pgFix(v, 1)).width));
      const prostor = w - levo - desno - bw - 2 * 30;
      const x = Math.round(levo + 30 + bw / 2 + Math.max(0, prostor) / 2);
      const y = v => 284 - v / 100 * 268;
      ctx.strokeStyle = '#e3ebe5'; ctx.lineWidth = 1;
      for (let k = 0; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(10, y(k * 25)); ctx.lineTo(w - 10, y(k * 25)); ctx.stroke(); }
      const col = c >= o ? pgPalette.up : pgPalette.down;
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y(h)); ctx.lineTo(x, y(l)); ctx.stroke();
      ctx.fillStyle = c >= o ? '#fff' : col; ctx.lineWidth = 2;
      const top = y(Math.max(o, c)), bh = Math.max(2, Math.abs(y(o) - y(c)));
      ctx.fillRect(x - bw / 2, top, bw, bh); ctx.strokeRect(x - bw / 2, top, bw, bh);
      ctx.textBaseline = 'middle';
      // desno su cene, levo delovi sveće, svaka oznaka ima tanku liniju do mesta na koje se odnosi
      const crtaj = (xs, strana) => xs.forEach(o2 => {
        const x0 = strana > 0 ? x + bw / 2 + 4 : x - bw / 2 - 4, x1 = strana > 0 ? x + bw / 2 + 22 : x - bw / 2 - 22;
        ctx.strokeStyle = '#9fb1bd'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, o2.y); ctx.lineTo(x1, o2.yy); ctx.stroke();
        ctx.fillStyle = o2.boja || pgPalette.axis; ctx.textAlign = strana > 0 ? 'left' : 'right';
        ctx.fillText(o2.t, x1 + 4 * strana, o2.yy);
      });
      const cene = [['H', h], ['C', c], ['O', o], ['L', l]].map(([n, v]) => ({t: n + ' = ' + pgFix(v, 1), y: y(v), boja: n === 'C' ? col : null}));
      crtaj(pgRazmakni(cene, 16, 10, H - 8), 1);
      const delovi = [
        {t: 'gornja senka ' + pgFix(gore, 1), y: (y(h) + top) / 2},
        {t: 'telo ' + pgFix(telo, 1), y: top + bh / 2, boja: col},
        {t: 'donja senka ' + pgFix(dole, 1), y: (top + bh + y(l)) / 2}
      ];
      crtaj(pgRazmakni(delovi, 16, 10, H - 8), -1);
      const range = h - l, [ime, opis] = pgClassify(o, h, l, c, s.tol);
      r.querySelector('[data-class]').innerHTML = `<strong>${esc(ime)}.</strong> ${esc(opis)}`;
      r.querySelector('[data-read]').innerHTML = pgReadout([
        ['Raspon H − L', pgFix(range, 1)], ['Telo |C − O|', pgFix(telo, 1)], ['Telo u odnosu na raspon', range ? pgPct(telo / range, 0) : '-'],
        ['Gornja senka', pgFix(gore, 1)], ['Donja senka', pgFix(dole, 1)], ['Obe senke zajedno', pgFix(range - telo, 1)]
      ]);
      // označeno ostaje dugme čiji se oblik trenutno prikazuje
      dugmad.forEach(b => {
        const p = pgCandlePresets[b.dataset.preset];
        b.setAttribute('aria-pressed', String([s.o, s.h, s.l, s.c].every((v, i) => Math.abs(v - p[i]) < 0.05)));
      });
    });
    const cv = root.querySelector('[data-c]');
    let dragKey = null;
    const valAt = ev => Math.max(0, Math.min(100, (284 - (ev.clientY - cv.getBoundingClientRect().top)) / 268 * 100));
    const nearestKey = ev => {
      const v = valAt(ev);
      return ['h', 'l', 'o', 'c'].map(k => [k, Math.abs(Number(root.querySelector(`[data-k="${k}"]`).value) - v)]).sort((a, b) => a[1] - b[1])[0];
    };
    cv.classList.add('pg-draggable');
    cv.title = 'Prevucite O, H, L ili C mišem gore ili dole';
    cv.addEventListener('pointerdown', ev => { const [k, d] = nearestKey(ev); if (d < 12) { dragKey = k; cv.setPointerCapture(ev.pointerId); } });
    cv.addEventListener('pointermove', ev => {
      if (!dragKey) { cv.style.cursor = nearestKey(ev)[1] < 12 ? 'ns-resize' : ''; return; }
      const input = root.querySelector(`[data-k="${dragKey}"]`);
      input.value = Math.round(valAt(ev));
      input.dispatchEvent(new Event('input'));
    });
    cv.addEventListener('pointerup', () => { dragKey = null; });
    cv.addEventListener('pointercancel', () => { dragKey = null; });
    dugmad.forEach(b => b.addEventListener('click', () => {
      const [o, h, l, c] = pgCandlePresets[b.dataset.preset];
      [['o', o], ['h', h], ['l', l], ['c', c]].forEach(([k, v]) => { root.querySelector(`[data-k="${k}"]`).value = v; });
      root.querySelector('[data-k="o"]').dispatchEvent(new Event('input'));
    }));
    return cleanup;
  }
};

/* P7 · Skener obrazaca na seriji i statistička provera */
stepWidgets.skener = {
  render: key => pgShell(key, 'Skener obrazaca i šta se desilo posle njih', 'doji, marubozu, trend od N barova', [
    ['range', 'x', 'Doji tolerancija |O − C| ≤ x pips', 0, 5, 0.5, 1, 'raw'],
    ['range', 'm', 'Marubozu: senke ≤ m pips', 0, 3, 0.5, 1, 'raw'],
    ['range', 'N', 'Trend: N uzastopnih barova istog smera', 2, 5, 1, 3, 'raw'],
    ['range', 'h', 'Horizont ishoda, barova', 1, 10, 1, 3, 'raw'],
    ['range', 'seed', 'Serija (seme)', 1, 30, 1, 4, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Serija sa označenim obrascima"></canvas>
     ${pgLegend([['Doji', pgPalette.gold], ['Marubozu', pgPalette.c], ['Doji posle N opadajućih (potencijalni zaokret naviše)', pgPalette.up], ['Doji posle N rastućih', pgPalette.down]])}
     <div class="table-wrap" data-t></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const rows = pgForexSeries(100 + s.seed, 400, {dojiRate: 0.08}), pip = 0.0001, n = rows.length;
    const isDoji = r => Math.abs(r[0] - r[3]) <= s.x * pip;
    const isMaru = r => (r[1] - Math.max(r[0], r[3])) <= s.m * pip && (Math.min(r[0], r[3]) - r[2]) <= s.m * pip && Math.abs(r[3] - r[0]) > 5 * pip;
    const run = (i, dir) => Array.from({length: s.N}, (_, k) => rows[i - 1 - k]).every(r => r && (dir > 0 ? r[3] > r[0] : r[3] < r[0]));
    const fwd = i => i + s.h < n ? (rows[i + s.h][3] - rows[i][3]) / pip : null;
    const groups = {doji: [], maru: [], revUp: [], revDn: []}, markers = [];
    rows.forEach((r, i) => {
      if (isDoji(r)) { groups.doji.push(i); markers.push({i, y: r[1] + 3 * pip, type: 'dot', color: pgPalette.gold}); }
      if (isMaru(r)) { groups.maru.push(i); markers.push({i, y: r[2] - 3 * pip, type: 'dot', color: pgPalette.c}); }
      if (isDoji(r) && i > s.N && run(i, -1)) { groups.revUp.push(i); markers.push({i, y: r[2] - 6 * pip, type: 'up'}); }
      if (isDoji(r) && i > s.N && run(i, 1)) { groups.revDn.push(i); markers.push({i, y: r[1] + 6 * pip, type: 'down'}); }
    });
    const view = 160;
    pgChart(root.querySelector('[data-c]'), {height: 320, n: view, panels: [{candles: rows.slice(0, view), markers: markers.filter(m => m.i < view), label: 'Prvih 160 od 400 barova (statistika se računa na svih 400)', fmt: v => pgFix(v, 4)}]});
    const all = rows.map((_, i) => fwd(i)).filter(v => v !== null);
    const stat = idx => { const v = idx.map(fwd).filter(x => x !== null); return {n: v.length, m: pgMean(v), up: v.filter(x => x > 0).length / v.length, se: pgStd(v) / Math.sqrt(v.length)}; };
    const lines = [['Svi barovi (osnova)', {n: all.length, m: pgMean(all), up: all.filter(x => x > 0).length / all.length, se: pgStd(all) / Math.sqrt(all.length)}],
      ['Doji', stat(groups.doji)], ['Marubozu', stat(groups.maru)], ['Doji posle ' + s.N + ' opadajućih', stat(groups.revUp)], ['Doji posle ' + s.N + ' rastućih', stat(groups.revDn)]];
    root.querySelector('[data-t]').innerHTML = `<table><thead><tr><th>Uslov</th><th>Broj slučajeva</th><th>Prosečna promena za ${s.h} bar(a), pips</th><th>±2 st. greške</th><th>Udeo rasta</th></tr></thead><tbody>${
      lines.map(([name, st]) => `<tr><th scope="row">${name}</th><td>${st.n}</td><td>${pgFix(st.m, 2)}</td><td>${st.n > 1 ? '±' + pgFix(2 * st.se, 2) : '-'}</td><td>${pgPct(st.up, 0)}</td></tr>`).join('')}</tbody></table>`;
    const r1 = lines[3][1];
    root.querySelector('[data-f]').textContent = r1.n < 20
      ? `Obrazac „doji posle ${s.N} opadajućih“ zabeležen je ${r1.n} puta. Kada je uzorak mali, uporedite procenu sa širinom intervala i proverite je na drugoj seriji.`
      : `Uporedite prosečan prinos posle obrasca sa osnovom, odnosno sa prosekom svih barova. Prikazani interval je orijentacioni i ne uzima u obzir preklapanje ishoda. Proverite razliku i na nepreklopljenim ishodima, a ekonomski značaj ocenite posle troškova i na kasnijem periodu.`;
  })
};
Object.assign(dopuna, {
  '2-1/c1': {
    teorija: [
      'Trend je preovlađujući smer kretanja cene u izabranom vremenskom okviru. Rastući trend se prepoznaje po nizu sve viših vrhova i sve viših dna, a opadajući po nizu sve nižih vrhova i dna. Kada vrhovi i dna nemaju jasan smer, tržište je u fazi konsolidacije, odnosno kreće se bočno.',
      'Isti instrument istovremeno može biti u rastućem trendu na nedeljnom grafikonu, a u opadajućem na satnom, pa analiza uvek počinje izborom vremenskog okvira koji odgovara horizontu odluke. Uobičajena praksa je da se smer određuje na višem okviru, a trenutak ulaza na nižem, kako se ne bi trgovalo protiv glavnog toka.'
    ],
    formule: [
      ['Rastući trend', 'Vrhₖ > Vrhₖ₋₁ i Dnoₖ > Dnoₖ₋₁'],
      ['Nagib linearnog trenda', 'b = Σ (t − t̄)(Pₜ − P̄) / Σ (t − t̄)²'],
      ['Procentualni nagib', 'nagib % = b / P̄ · 100']
    ],
    primer: {
      naslov: 'Tri vremenska okvira',
      koraci: [
        'Na nedeljnom grafikonu akcija u poslednjih godinu dana pravi više vrhove na 92, 98 i 105 i viša dna na 80, 86 i 93, pa je dugoročni trend rastući.',
        'Na dnevnom grafikonu poslednje dve nedelje cena pada sa 105 na 97, što je korekcija unutar rastućeg trenda.',
        'Na satnom grafikonu cena je poslednji dan prestala da pravi niža dna i probila je kratku liniju pada.',
        'Ulaz u kupovinu ima smisla tek kada se signal na nižem okviru poklopi sa smerom višeg okvira, a zaštitni nalog postavlja se ispod dna od 93.'
      ],
      zakljucak: 'Usklađivanje vremenskih okvira smanjuje broj ulaza protiv glavnog trenda, ali ne garantuje uspeh, pa i dalje morate unapred odrediti nivo na kome je ideja pogrešna.'
    },
    citanje: [
      'Linija prikazuje cene zatvaranja, a vrednost u svakoj tački očitavate kada pređete mišem preko grafikona.',
      'Potražite redom vrhove i dna i proverite da li je svaki naredni viši ili niži od prethodnog, jer to, a ne pojedinačna sveća, određuje trend.',
      'Mesto gde cena prvi put ne uspe da napravi novi vrh ili probije prethodno dno je prvi znak da trend slabi.'
    ]
  },
  'p7-anatomija': {
    teorija: [],
    primer: {
      naslov: 'Kada sveća ispunjava dve definicije',
      uvod: 'Sveća ima O = 50, H = 51, L = 44 i C = 50,6, a granica za doji iznosi 10% raspona.',
      koraci: [
        'Raspon je 51 − 44 = 7, a telo 50,6 − 50 = 0,6, odnosno oko 8,6% raspona.',
        'Gornja senka je 51 − 50,6 = 0,4, a donja 50 − 44 = 6.',
        'Telo je ispod granice od 10%, pa je sveća doji. Gornja senka je kratka, a donja duga, pa je to dragonfly doji.',
        'Donja senka je deset puta duža od tela, a gornja je kratka, pa ista sveća ispunjava i uslov za hammer.',
        'Redosled provere odlučuje koje ime sveća dobija. Konstruktor ispod prvo proverava doji, pa ovu sveću prikazuje kao dragonfly doji.'
      ],
      zakljucak: 'Kada obrasce prepoznaje program, redosled uslova je deo definicije, pa ga zapišite zajedno sa granicama.'
    },
    citanje: [
      'Sveća se crta prema vrednostima sa klizača, a možete je menjati i prevlačenjem tačaka O, H, L i C mišem. Brojevi ispod sveće prikazuju raspon, telo i senke, pa svaku promenu oblika možete da proverite računom.',
      'Ispod sveće su ime oblika i kratko tumačenje. Pratite koja promena prva menja ime, jer je to granica koju vaša definicija mora precizno da zapiše.',
      'Povećajte granicu za doji i uočite da sve više sveća postaje doji. Preširoka granica čini obrazac čestim, ali on tada nosi sve manje informacija.'
    ]
  },
  '2-3/c2': {
    teorija: [
      'Obrasci od dve sveće nose više informacija od jednosvećnih, jer pokazuju promenu odnosa snaga između dva perioda. Rastući engulfing nastaje kada telo rastuće sveće potpuno obuhvati telo prethodne opadajuće sveće, što znači da su kupci ne samo zaustavili pad, već su cenu zatvorili iznad otvaranja prethodnog dana.',
      'Doji sam po sebi označava neodlučnost, pa ne predstavlja signal, već upozorenje da preovlađujuća strana gubi snagu. Zato se u praksi traži potvrda, odnosno naredna sveća koja se zatvara u smeru očekivanog preokreta. Potvrda smanjuje broj lažnih signala, ali pomera ulaz na kasniju i obično lošiju cenu, pa između pouzdanosti i cene ulaza uvek postoji kompromis.'
    ],
    formule: [
      ['Rastući engulfing', 'Cₜ₋₁ < Oₜ₋₁, Cₜ > Oₜ, Oₜ ≤ Cₜ₋₁, Cₜ ≥ Oₜ₋₁'],
      ['Opadajući engulfing', 'Cₜ₋₁ > Oₜ₋₁, Cₜ < Oₜ, Oₜ ≥ Cₜ₋₁, Cₜ ≤ Oₜ₋₁'],
      ['Potvrda posle doji', 'Cₜ₊₁ > max(Oₜ, Cₜ)', 'za preokret naviše']
    ],
    primer: {
      naslov: 'Engulfing sa i bez potvrde',
      koraci: [
        'Posle pada od 110 na 96, sveća ima O = 98 i C = 96, a naredna O = 95,5 i C = 99.',
        'Telo druge sveće (95,5 do 99) obuhvata telo prve (96 do 98), pa je ispunjen uslov rastućeg engulfing obrasca.',
        'Ulaz na zatvaranju signalne sveće je po 99, a zaštitni nalog ispod minimuma obrasca, na primer 95.',
        'Ako se čeka potvrda, ulaz je tek kada sledeća sveća zatvori iznad 99, na primer po 100,5, pa je rizik do zaštitnog naloga veći za 1,5.'
      ],
      zakljucak: 'Potvrda menja odnos nagrade i rizika, pa je pri testiranju strategije potrebno proveriti obe varijante na istim podacima.'
    },
    citanje: [
      'Sveće na grafikonu prikazuju izabrani isečak, a četiri cene svake sveće vidite kada pređete mišem preko nje.',
      'Uporedite tela dve uzastopne sveće i proverite da li drugo telo potpuno obuhvata prvo, jer senke nisu deo uslova.',
      'Posmatrajte i šta se dešava nakon obrasca, jer obrazac bez nastavka u očekivanom smeru nije bio pouzdan signal.'
    ]
  },
  'p7-skener': {
    teorija: [
      'Skener obrazaca primenjuje precizno definisano pravilo na celu istoriju i za svaki pronađeni slučaj meri šta se desilo u narednih h barova. Time se subjektivni utisak, da obrazac „radi“, zamenjuje merljivim pitanjem da li je prosečna promena posle obrasca drugačija od prosečne promene posle bilo kog bara.',
      'Pri tumačenju je ključna statistička nesigurnost. Ako se obrazac pojavio samo 15 puta, prosečna promena je vrlo nepouzdana procena, pa se uz prosek navodi i standardna greška. Uporedite ishod obrasca sa osnovom i uzmite u obzir nesigurnost obe procene. Kada se horizonti ishoda preklapaju, koristite nepreklopljene ishode ili metod koji uvažava vremensku zavisnost.'
    ],
    formule: [
      ['Prosečan ishod', 'Δ̄ₕ = (1/m) Σ Δₕ,ᵢ'],
      ['Razlika u odnosu na osnovu', 'z = (Δ̄ₕ,obrazac − Δ̄ₕ,svi) / SE']
    ],
    primer: {
      naslov: 'Da li je razlika stvarna',
      uvod: 'Doji posle tri opadajuća bara pojavio se 24 puta, a prosečna promena za 5 barova iznosi +6 pipsa uz standardnu devijaciju od 30 pipsa.',
      koraci: [
        'Standardna greška je 30 / √24 ≈ 6,1 pipsa.',
        'Interval ±2 standardne greške je od −6,2 do +18,2 pipsa.',
        'Prosečna promena svih barova iznosi +0,5 pipsa, što je unutar intervala.',
        'Zaključak je da 24 slučaja nisu dovoljna da tvrdite da obrazac ima prednost, iako je prosek pozitivan.'
      ],
      zakljucak: 'Pre nego što obrazac uključite u strategiju, proverite broj slučajeva i interval nesigurnosti, a ne samo prosek.'
    },
    citanje: [
      'Grafikon označava mesta gde su pronađeni obrasci, a tabela za svaki uslov prikazuje broj slučajeva, prosečnu promenu i interval ±2 standardne greške.',
      'Red „Svi barovi“ je osnova za poređenje. Obrazac je zanimljiv samo ako se njegov prosek jasno razlikuje od osnove.',
      'Udeo rasta iznad 50% sam po sebi nije dovoljan, jer i nasumična serija može dati 55% na malom broju slučajeva.',
      'Promenite seme serije i uočite kako se rezultati menjaju. Ako se zaključak menja sa svakim semenom, obrazac nema stabilnu prednost.',
      'Povećajte broj barova N u trendu i pratite da se broj slučajeva brzo smanjuje, a interval nesigurnosti širi.'
    ]
  },
  '2-1/c2': {
    teorija: [
      'Podrška je cenovna zona u kojoj je tražnja u prošlosti bila dovoljno jaka da zaustavi pad, a otpor zona u kojoj je ponuda zaustavljala rast. Ove zone nastaju zato što učesnici pamte cene po kojima su trgovali, pa se na njih vraćaju sa nalozima. Što je zona više puta testirana i što je pri tome obim trgovanja bio veći, to se smatra značajnijom.',
      'Proboj nastaje kada cena zatvori jasno iznad otpora ili ispod podrške. Lažni proboj je situacija u kojoj cena kratko pređe nivo, aktivira stop naloge i naloge za ulaz, a zatim se vrati u prethodni raspon. Zato se proboj često potvrđuje zatvaranjem iznad nivoa, minimalnim procentualnim odstupanjem ili povećanim obimom, a nakon proboja nekadašnji otpor često postaje podrška.'
    ],
    formule: [
      ['Filter proboja', 'Cₜ > Otpor · (1 + f)', 'f je, na primer, 0,5% ili 0,5 · ATR'],
      ['Lažni proboj', 'Hₜ > Otpor i Cₜ < Otpor'],
      ['Zamena uloga', 'posle proboja nova podrška ≈ stari otpor']
    ],
    primer: {
      naslov: 'Dva pokušaja proboja',
      koraci: [
        'Akcija se tri meseca kreće između 180 i 200 dinara, a 200 je testiran četiri puta.',
        'U prvom pokušaju maksimum dana dostiže 203, ali zatvaranje je na 197, pa je to lažni proboj, a kupci koji su ušli iznad 200 sada su u gubitku.',
        'U drugom pokušaju cena zatvara na 206, uz obim dvostruko veći od proseka, a sledećih dana se vraća na 201 i ponovo raste.',
        'Povratak na 201 je test nekadašnjeg otpora kao nove podrške, a zaštitni nalog ima smisla postaviti ispod 197.'
      ],
      zakljucak: 'Pravilo za proboj treba da definiše i šta se smatra potvrdom i gde je ideja pogrešna, jer će lažnih proboja uvek biti.'
    },
    citanje: [
      'Horizontalne zone na grafikonu označavaju nivoe na kojima se cena ranije zaustavljala, a tačne vrednosti vidite kada pređete mišem preko tačaka.',
      'Prebrojte koliko puta je cena dodirnula nivo pre proboja i uporedite zatvaranja sa maksimumima, jer razlika između njih otkriva lažne proboje.',
      'Posle proboja pratite da li se cena vraća na stari nivo i odbija od njega, što potvrđuje zamenu uloga podrške i otpora.'
    ]
  },
  '2-3/c3': {
    teorija: [
      'Formacije preokreta nastaju tokom dužeg perioda i pokazuju postepeno slabljenje trenda. Dvostruki vrh se sastoji od dva vrha na približno istoj visini i dna između njih, koje se naziva linija vrata. Formacija je potvrđena tek kada cena zatvori ispod linije vrata, a do tada je to samo konsolidacija unutar rastućeg trenda.',
      'Glava i ramena ima tri vrha, pri čemu je srednji najviši, a linija vrata spaja dna između njih. Uobičajena projekcija cilja polazi od visine formacije, odnosno rastojanja između vrha i linije vrata, koje se nanosi od tačke proboja naniže. Ta projekcija je samo okvirna i u praksi se koristi pre svega za procenu odnosa nagrade i rizika.'
    ],
    formule: [
      ['Visina formacije', 'h = Vrh − Linija vrata'],
      ['Projektovani cilj', 'cilj = Linija vrata − h'],
      ['Sličnost vrhova', '|Vrh₁ − Vrh₂| / Vrh₁ ≤ 2%']
    ],
    primer: {
      naslov: 'Projekcija posle glave i ramena',
      koraci: [
        'Levo rame je na 140, glava na 152, desno rame na 141, a linija vrata na 130.',
        'Visina formacije je 152 − 130 = 22.',
        'Posle zatvaranja ispod 130 projektovani cilj je 130 − 22 = 108.',
        'Zaštitni nalog iznad desnog ramena (142) daje rizik od 12 za potencijal od 22, pa je odnos nagrade i rizika oko 1,8.'
      ],
      zakljucak: 'Formacija ima vrednost tek kada je potvrđena probojem, a projekcija cilja služi za planiranje, a ne kao obećanje ishoda.'
    },
    citanje: [
      'Na grafikonu potražite vrhove i liniju vrata i proverite da li je cena zatvorila ispod nje, jer bez toga formacija nije potvrđena.',
      'Uporedite visinu vrhova. Ako se drugi vrh znatno razlikuje od prvog, reč je o običnom kretanju, a ne o dvostrukom vrhu.',
      'Pratite rastojanje od proboja do najniže tačke posle njega i uporedite ga sa visinom formacije.'
    ]
  },
  '2-5/c1': {
    teorija: [
      'Preokret trenda se retko dešava u jednoj sveći. Obično prolazi kroz faze, najpre usporavanje, kada se tela sveća smanjuju i pojavljuju se duže senke u smeru trenda, zatim neodlučnost, kada se javljaju doji i spinning top sveće, i na kraju potvrdu, kada cena probije poslednji značajan nivo u suprotnom smeru.',
      'Čitanje sveću po sveću, bez pogleda u budućnost, najbolje uči disciplini, jer pokazuje koliko je u trenutku odluke stvarno bilo neizvesno. Isti obrazac koji naknadno izgleda očigledno, u trenutku nastanka je jedna od nekoliko mogućih priča, pa je cilj da za svaku sveću zapišete šta ona menja u vašoj proceni.'
    ],
    formule: [
      ['Usporavanje', 'telo ₜ < telo ₜ₋₁ < telo ₜ₋₂'],
      ['Odbijanje', 'senka u smeru trenda > 2 · telo'],
      ['Potvrda preokreta naniže', 'Cₜ < poslednje dno rastućeg trenda']
    ],
    primer: {
      naslov: 'Dnevnik jednog preokreta',
      koraci: [
        'Sveće 1 do 3 su duge rastuće, sa zatvaranjima blizu maksimuma, pa je trend jak.',
        'Sveća 4 je rastuća, ali sa upola manjim telom i dugom gornjom senkom, što je prvi znak da prodavci vraćaju cenu.',
        'Sveća 5 je doji na novom maksimumu, pa kupci više ne uspevaju da zatvore više.',
        'Sveća 6 je opadajuća i zatvara ispod tela sveće 4, a sveća 7 probija dno pre sveće 4, čime je preokret potvrđen.'
      ],
      zakljucak: 'Svaka sveća pomera verovatnoće, ali tek potvrda daje signal, a do tada je smisleno samo pooštriti zaštitu postojeće pozicije.'
    },
    citanje: [
      'Grafikon otkriva sveće jednu po jednu, pa pre svakog otkrivanja zapišite šta očekujete i zašto.',
      'Pređite mišem preko sveće kako biste videli otvaranje, maksimum, minimum i zatvaranje, a zatim uporedite telo i senke sa prethodnom svećom.',
      'Kada se vratite na signalnu sveću, uporedite svoje beleške sa onim što se zaista desilo i označite gde ste promenili mišljenje.'
    ]
  }
});
Object.assign(praksaSlucaj, {
  '2-1/c1': {
    naslov: 'Prodaja protiv dnevnog trenda',
    situacija: 'Na satnom grafikonu cena pada nekoliko sati zaredom, pa trgovac prodaje, iako je dnevni trend jasno rastući.',
    vizual: {
      tip: 'linije', jedinica: 'cena', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [{ime: 'Dnevna cena zatvaranja', uloga: 'osnova', vrednosti: [92, 95, 98, 101, 105, 103, 100, 97, 99, 102, 106, 109]}],
      oznake: [
        {i: 7, serija: 0, tekst: 'prodaja na korekciji', uloga: 'greska'},
        {i: 8, serija: 0, tekst: 'kupovina uz trend', uloga: 'ispravno'}
      ],
      opis: 'Korekcija na nižem okviru završila se iznad prethodnog dna, pa se rastući trend nastavio.'
    },
    greska: {naslov: 'Odluka samo na nižem okviru', tekst: 'Kratkoročni pad tumači se kao promena trenda, pa se prodaje na dnu korekcije.'},
    ispravno: {naslov: 'Smer sa višeg, ulaz sa nižeg okvira', tekst: 'Smer se određuje na dnevnom grafikonu, a satni služi da se nađe trenutak kada se korekcija završava, uz stop ispod poslednjeg dna.'},
    pouka: 'Trend je pitanje vremenskog okvira, pa uvek proverite da li trgujete sa glavnim tokom ili protiv njega.'
  },
  'p7-anatomija': {
    naslov: '„Hammer“ na pogrešnom mestu',
    situacija: 'Posle četiri rastuće sveće pojavljuje se sveća sa malim telom pri vrhu i dugom donjom senkom. Početnik u njoj vidi hammer i kupuje, očekujući nastavak rasta.',
    vizual: {
      tip: 'svece', jedinica: 'cena',
      svece: [[50, 52, 49.5, 51.8], [51.8, 54, 51.5, 53.6], [53.6, 56, 53.2, 55.7], [55.7, 58, 55.4, 57.5], [57.5, 58.2, 54.5, 57.9], [57.9, 58.1, 55, 55.4], [55.4, 55.8, 52.5, 53], [53, 53.4, 50.8, 51.2]],
      oznake: [{i: 4, tekst: 'kupovina na „hammer-u“', uloga: 'greska'}],
      opis: 'Isti oblik posle rasta naziva se hanging man i upozorava na slabljenje kupaca.'
    },
    greska: {naslov: 'Obrazac bez konteksta', tekst: 'Oblik sveće se tumači isto bez obzira na prethodni trend, pa se kupuje na vrhu, neposredno pre pada.'},
    ispravno: {naslov: 'Oblik plus položaj u trendu', tekst: 'Hammer nagoveštava preokret naviše samo posle pada. Posle rasta isti oblik je hanging man i upozorava na slabljenje kupaca, a odluka se donosi tek kada ga naredna sveća potvrdi ili poništi.'},
    pouka: 'Sveća ne govori ništa sama po sebi, već tek u odnosu na trend i nivoe na kojima se pojavila.'
  },
  '2-3/c2': {
    naslov: 'Engulfing usred bočnog kretanja',
    situacija: 'Cena se nedeljama kreće oko 100 bez jasnog smera. Pojavljuje se rastući engulfing i trgovac odmah kupuje.',
    vizual: {
      tip: 'svece', jedinica: 'cena',
      svece: [[100, 101.5, 99, 100.8], [100.8, 101.2, 99.2, 99.5], [99.5, 100.6, 98.8, 100.2], [100.4, 100.9, 99.1, 99.4], [99.2, 101.6, 99, 101.3], [101.3, 101.5, 99.6, 99.9], [99.9, 100.4, 98.6, 98.9], [98.9, 99.8, 98.4, 99.5]],
      nivoi: [{y: 101.6, tekst: 'potvrda iznad 101,6', uloga: 'ispravno'}],
      oznake: [{i: 4, tekst: 'ulaz bez potvrde', uloga: 'greska'}],
      opis: 'Posle obrasca cena se vratila u raspon, a zatvaranje iznad maksimuma obrasca nikada nije usledilo.'
    },
    greska: {naslov: 'Obrazac bez prethodnog trenda', tekst: 'Engulfing je obrazac preokreta, a u bočnom kretanju nema šta da se preokrene, pa je signal gotovo nasumičan.'},
    ispravno: {naslov: 'Kontekst i potvrda', tekst: 'Obrazac se koristi posle jasnog pada ili na podršci, a ulaz se čeka do zatvaranja iznad maksimuma obrasca.'},
    pouka: 'Obrazci preokreta imaju smisla samo tamo gde postoji trend koji može da se preokrene.'
  },
  'p7-skener': {
    naslov: 'Zaključak na dvanaest slučajeva',
    situacija: 'Skener je pronašao 12 doji sveća posle tri opadajuća bara, a prosečna promena posle njih je +9 pipsa, pa trgovac zaključuje da je našao prednost.',
    vizual: {
      tip: 'stubovi', jedinica: 'pips za 5 barova',
      stavke: [
        {oznaka: 'Obrazac · 12 slučajeva', vrednost: 9, uloga: 'greska'},
        {oznaka: 'Obrazac · 400 slučajeva', vrednost: 1.2, uloga: 'ispravno'},
        {oznaka: 'Svi barovi', vrednost: 0.5, uloga: 'osnova'}
      ],
      opis: 'Na većem uzorku prosečan ishod obrasca gotovo se izjednačava sa prosekom svih barova.'
    },
    greska: {naslov: 'Prosek bez nesigurnosti', tekst: 'Uz standardnu devijaciju od 30 pipsa, standardna greška za 12 slučajeva iznosi oko 8,7 pipsa, pa je +9 sasvim moguće i kod nasumičnog obrasca.'},
    ispravno: {naslov: 'Veći uzorak i interval', tekst: 'Obrazac se proverava na dužoj istoriji i više instrumenata, a prosek se poredi sa osnovom uz interval od dve standardne greške.'},
    pouka: 'Mali uzorak lako proizvodi ubedljive proseke, pa uvek gledajte broj slučajeva i interval nesigurnosti.'
  },
  '2-1/c2': {
    naslov: 'Kupovina na prvom dodiru otpora',
    situacija: 'Otpor na 200 testiran je nekoliko puta. Čim maksimum dana pređe 200, trgovac kupuje, a cena se isti dan vraća ispod nivoa.',
    vizual: {
      tip: 'linije', jedinica: 'din', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', '', '13', ''],
      serije: [{ime: 'Cena', uloga: 'osnova', vrednosti: [190, 196, 199, 196, 201, 197, 193, 195, 199, 206, 203, 201, 207, 211]}],
      nivoi: [{y: 200, tekst: 'otpor 200'}],
      oznake: [
        {i: 4, serija: 0, tekst: 'ulaz na dodir', uloga: 'greska'},
        {i: 9, serija: 0, tekst: 'ulaz posle zatvaranja i obima', uloga: 'ispravno'}
      ],
      opis: 'Prvi proboj bio je lažan, a drugi je potvrđen zatvaranjem, obimom i testom starog otpora kao podrške.'
    },
    greska: {naslov: 'Dodir umesto potvrde', tekst: 'Kratak prelazak nivoa aktivira stop naloge i naloge za ulaz, a zatim se cena vraća, pa kupac ostaje u gubitku.'},
    ispravno: {naslov: 'Unapred definisana potvrda', tekst: 'Proboj se prihvata tek uz zatvaranje iznad nivoa, uz minimalno odstupanje ili veći obim, a stop se postavlja ispod nivoa.'},
    pouka: 'Lažnih proboja uvek ima, pa pravilo mora da definiše potvrdu i nivo na kome je ideja pogrešna.'
  },
  '2-3/c3': {
    naslov: 'Dvostruki vrh koji to nije bio',
    situacija: 'Cena dva puta dođe do 135, pa trgovac prodaje na drugom vrhu, očekujući pad, iako cena nije probila liniju vrata na 126.',
    vizual: {
      tip: 'linije', jedinica: 'cena', xIme: 'Nedelja', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [{ime: 'Cena', uloga: 'osnova', vrednosti: [120, 128, 135, 130, 126, 131, 135, 132, 129, 133, 138, 143]}],
      nivoi: [{y: 126, tekst: 'linija vrata 126', uloga: 'ispravno'}],
      oznake: [{i: 6, serija: 0, tekst: 'prodaja na drugom vrhu', uloga: 'greska'}],
      opis: 'Bez zatvaranja ispod linije vrata formacija nije potvrđena, a rastući trend se nastavio.'
    },
    greska: {naslov: 'Prodaja pre potvrde', tekst: 'Dva slična vrha proglašena su formacijom preokreta, iako je to bila samo konsolidacija unutar trenda.'},
    ispravno: {naslov: 'Čekanje proboja linije vrata', tekst: 'Formacija se računa tek kada cena zatvori ispod 126, a do tada se postojeća pozicija samo dodatno štiti.'},
    pouka: 'Formacija preokreta postoji tek kada je potvrđena, a do tada je samo jedna od mogućih priča.'
  },
  '2-5/c1': {
    naslov: 'Prodaja na prvom znaku neodlučnosti',
    situacija: 'U snažnom rastućem trendu pojavljuje se doji, pa trgovac odmah prodaje, uveren da je vrh postignut.',
    vizual: {
      tip: 'svece', jedinica: 'cena',
      svece: [[60, 62, 59.6, 61.8], [61.8, 64, 61.5, 63.7], [63.7, 65.5, 63.3, 65.2], [65.2, 66.4, 64.6, 66], [66, 67, 65.2, 66.1], [66.1, 68.5, 65.9, 68.2], [68.2, 70, 67.8, 69.6], [69.6, 70.4, 68.4, 68.8], [68.8, 69, 66.5, 66.8], [66.8, 67, 64.2, 64.5]],
      nivoi: [{y: 65.9, tekst: 'poslednje dno 65,9', uloga: 'ispravno'}],
      oznake: [{i: 4, tekst: 'prodaja na doji-ju', uloga: 'greska'}],
      opis: 'Posle doji-ja trend se nastavio još tri sveće, a preokret je potvrđen tek zatvaranjem ispod poslednjeg dna.'
    },
    greska: {naslov: 'Upozorenje tretirano kao signal', tekst: 'Jedna sveća neodlučnosti proglašena je preokretom, pa je pozicija otvorena protiv trenda koji je trajao još nekoliko dana.'},
    ispravno: {naslov: 'Upozorenje, pa potvrda', tekst: 'Doji je razlog da se pooštri zaštita postojeće pozicije, a nova prodaja čeka zatvaranje ispod poslednjeg dna rastućeg trenda.'},
    pouka: 'Preokret se gradi kroz više sveća, a odluka čeka tačku u kojoj je stari trend zaista narušen.'
  }
});
Object.assign(praksaSlucaj2, {
  'p7-anatomija': {
    naslov: 'Shooting star na vrhu raspona',
    situacija: 'Posle rasta od 92 do 100 pojavljuje se sveća sa dugom gornjom senkom i malim telom pri dnu. Trgovac koji drži poziciju razmišlja da li da proda.',
    vizual: {
      tip: 'svece', jedinica: 'din.',
      svece: [[92, 94, 91.6, 93.6], [93.6, 95.6, 93.2, 95.3], [95.3, 97.4, 95, 97], [97, 99.2, 96.8, 98.9], [99, 102.6, 98.7, 99.3], [99.3, 99.6, 97, 97.3], [97.3, 97.8, 95.2, 95.6], [95.6, 96.2, 94, 94.4]],
      nivoi: [{y: 98.7, tekst: 'dno sveće 98,7', uloga: 'ispravno'}],
      oznake: [{i: 4, tekst: 'shooting star', uloga: 'osnova'}, {i: 5, tekst: 'potvrda', uloga: 'ispravno'}],
      opis: 'Duga gornja senka pokazuje da su kupci podigli cenu na 102,6, a prodavci je vratili gotovo na otvaranje.'
    },
    greska: {naslov: 'Ignorisanje upozorenja', tekst: 'Trgovac vidi da se sveća zatvorila iznad otvaranja i zaključuje da su kupci dobili dan. Drži poziciju bez stopa, a cena u naredne tri sveće pada sa 99,3 na 94,4.'},
    ispravno: {naslov: 'Stop ispod sveće', tekst: 'Stop se pomera tik ispod dna sveće, na 98,7. Kada naredna sveća zatvori niže, pozicija se zatvara i čuva veći deo dobitka.'},
    tok: [
      {i: 4, naslov: 'Rast', tekst: 'Četiri sveće se zatvaraju blizu svojih maksimuma, pa kupci jasno vode tržište.'},
      {i: 5, naslov: 'Shooting star', tekst: 'Cena tokom perioda dostiže 102,6, a zatvara se na 99,3, pa je gornja senka oko jedanaest puta duža od tela.'},
      {i: 6, naslov: 'Potvrda', tekst: 'Naredna sveća se zatvara na 97,3, ispod dna prethodne sveće, pa se stop aktivira oko 98,7.'},
      {i: 8, naslov: 'Ishod', tekst: 'Cena pada na 94,4, pa je izlaz na potvrdi sačuvao oko 4,3 dinara po akciji.'}
    ]
  },
  '2-3/c2': {
    naslov: 'Rastući engulfing na podršci',
    situacija: 'Akcija pada nekoliko dana do poznate podrške na 80 dinara. Na samoj podršci pojavljuje se velika rastuća sveća koja obuhvata telo prethodne.',
    vizual: {
      tip: 'svece', jedinica: 'din.',
      svece: [[88, 88.4, 86.2, 86.6], [86.6, 87, 84.4, 84.8], [84.8, 85.2, 82.5, 82.9], [82.9, 83.2, 80.4, 81], [80.8, 84.2, 80.1, 83.9], [83.9, 85.6, 83.5, 85.2], [85.2, 87.3, 84.8, 86.9], [86.9, 88.6, 86.5, 88.2]],
      nivoi: [{y: 80, tekst: 'podrška 80', uloga: 'ispravno'}],
      oznake: [{i: 4, tekst: 'engulfing na podršci', uloga: 'ispravno'}],
      opis: 'Isti obrazac kao u bočnom rasponu, ali sada posle pada i na nivou gde su kupci već reagovali.'
    },
    greska: {naslov: 'Odbacivanje svih obrazaca', tekst: 'Posle loših iskustava sa obrascima u bočnom kretanju trgovac ih potpuno ignoriše i propušta jasan signal.'},
    ispravno: {naslov: 'Obrazac plus kontekst', tekst: 'Prethodni pad, poznata podrška i potvrda narednom svećom zajedno daju ulaz sa stopom ispod 80 i rizikom od oko 4%.'},
    tok: [
      {i: 4, naslov: 'Pad do podrške', tekst: 'Četiri opadajuće sveće spuštaju cenu do 81.'},
      {i: 5, naslov: 'Engulfing', tekst: 'Telo sveće od 80,8 do 83,9 obuhvata telo prethodne sveće, a najniža cena od 80,1 ostaje iznad podrške.'},
      {i: 6, naslov: 'Ulaz', tekst: 'Zatvaranje na 85,2, iznad maksimuma engulfing sveće, potvrđuje obrazac, pa se ulazi oko 85 sa stopom na 79,8.'},
      {i: 8, naslov: 'Ishod', tekst: 'Cena dostiže 88,2, pa je dobitak 3,2 uz rizik od 5,2. Obrazac ima vrednost samo tamo gde postoji kretanje koje može da preokrene.'}
    ]
  },
  '2-5/c1': {
    naslov: 'Tri sveće sa dugim donjim senkama',
    situacija: 'Posle pada od 15% tri dana zaredom cena tokom dana pada ispod 70, ali se svakog dana zatvara iznad tog nivoa.',
    vizual: {
      tip: 'svece', jedinica: 'din.',
      svece: [[80, 80.4, 77.6, 78], [78, 78.3, 75.2, 75.6], [75.6, 76, 72.4, 72.8], [72.8, 73.2, 68.6, 71.9], [71.9, 72.5, 68.9, 72.1], [72.1, 72.6, 69.2, 72.3], [72.3, 75.4, 72, 75.1], [75.1, 77.2, 74.8, 76.9], [76.9, 78.6, 76.4, 78.3], [78.3, 79.4, 77.6, 79.1]],
      nivoi: [{y: 70, tekst: 'nivo 70', uloga: 'ispravno'}],
      oznake: [{i: 6, tekst: 'potvrda', uloga: 'ispravno'}],
      opis: 'Ponovljeno odbijanje istog nivoa jače je od jedne sveće.'
    },
    greska: {naslov: 'Kupovina na prvoj senci', tekst: 'Kupovina na prvoj dugoj senci, uz stop odmah ispod nje, ima rizik da se stop pogodi na narednom testu nivoa.'},
    ispravno: {naslov: 'Čekanje izlaska iz zone', tekst: 'Ulaz posle zatvaranja iznad maksimuma tri sveće, na 75, sa stopom ispod 68,5. Rizik je veći, ali je verovatnoća znatno bolja.'},
    tok: [
      {i: 3, naslov: 'Pad', tekst: 'Tri snažne opadajuće sveće pokazuju da prodavci vode tržište.'},
      {i: 4, naslov: 'Prvo odbijanje', tekst: 'Cena pada do 68,6, a zatvara se na 71,9, što pokazuje da su se ispod 70 pojavili kupci.'},
      {i: 6, naslov: 'Treće odbijanje', tekst: 'Tri dana zaredom cena se vraća iznad 70, jer prodavci ne uspevaju da je zadrže niže.'},
      {i: 7, naslov: 'Potvrda', tekst: 'Zatvaranje na 75,1, iznad cele zone, predstavlja trenutak za ulaz.'},
      {i: 10, naslov: 'Ishod', tekst: 'Cena dostiže 79,1, pa je dobitak oko 4 dinara uz rizik od 6,5. Na sledećem otporu, blizu 80, razmotrite delimičan izlaz.'}
    ]
  },
  '2-1/c2': {
    naslov: 'Podrška koja postaje otpor',
    situacija: 'Akcija dugo drži podršku na 50 dinara. Posle loših vesti cena je probija i zatvara se na 47.',
    vizual: {
      tip: 'linije', jedinica: 'din.', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', '', '9', '', '11', ''],
      serije: [{ime: 'Cena', uloga: 'osnova', vrednosti: [53, 51, 50.4, 52, 50.6, 47, 46.2, 48.4, 49.8, 47.5, 45, 43.6]}],
      nivoi: [{y: 50, tekst: 'stara podrška 50', uloga: 'greska'}],
      oznake: [{i: 8, serija: 0, tekst: 'test odozdo', uloga: 'ispravno'}],
      opis: 'Posle proboja isti nivo zaustavlja rast, jer prethodni kupci žele da izađu bez gubitka.'
    },
    greska: {naslov: 'Kupovina na povratku', tekst: 'Trgovac misli da je pad bio preteran i kupuje kada cena dođe do 49,8. Cena se odbija od 50 i pada na 43,6.'},
    ispravno: {naslov: 'Promena uloge nivoa', tekst: 'Probijena podrška se tretira kao otpor. Povratak do 50 je mesto za izlaz iz preostalih pozicija ili za prodaju sa stopom iznad 51.'},
    tok: [
      {i: 5, naslov: 'Podrška drži', tekst: 'Cena dva puta testira nivo od 50 i oba puta se odbija naviše.'},
      {i: 6, naslov: 'Proboj', tekst: 'Posle loših vesti cena se zatvara na 47 i probija podršku.'},
      {i: 9, naslov: 'Test odozdo', tekst: 'Cena se vraća do 49,8, ali ne prelazi 50, jer mnogi koji su kupili iznad tog nivoa sada prodaju čim izađu na nulu.'},
      {i: 12, naslov: 'Ishod', tekst: 'Cena pada na 43,6, pa na grafikonu označavajte i probijene nivoe, jer oni često menjaju ulogu.'}
    ]
  }
});
Object.assign(praksaTok, {
  '2-1/c1': [
    {i: 5, naslov: 'Rastući trend', tekst: 'Na dnevnom grafikonu cena pravi sve više vrhove i sve viša dna i raste sa 92 na 105.'},
    {i: 8, naslov: 'Korekcija', tekst: 'Cena pada na 97. Na satnom grafikonu to izgleda kao snažan pad, ali je na dnevnom novo dno i dalje iznad prethodnog dna od 92, pa trend nije narušen.'},
    {i: 9, naslov: 'Ulaz uz trend', tekst: 'Prvi dan rasta posle korekcije predstavlja bolji ulaz od prodaje na padu, uz stop postavljen ispod 97.'},
    {i: 12, naslov: 'Ishod', tekst: 'Trend se nastavlja do 109, što potvrđuje da smer treba određivati na višem vremenskom okviru, a niži koristiti samo za izbor trenutka ulaza.'}
  ],
  'p7-anatomija': [
    {i: 4, naslov: 'Četiri rastuće sveće', tekst: 'Kupci vode tržište, a sveće se zatvaraju blizu svojih maksimuma.'},
    {i: 5, naslov: 'Sveća sa dugom donjom senkom', tekst: 'Cena je tokom perioda pala do 54,5, a zatvorila se na 57,9. Pošto se ovaj oblik pojavio posle rasta, reč je o hanging man sveći, koja pokazuje da su prodavci počeli da se pojavljuju.'},
    {i: 6, naslov: 'Potvrda', tekst: 'Naredna sveća se zatvara na 55,4, ispod tela prethodne sveće, čime je upozorenje potvrđeno.'},
    {i: 8, naslov: 'Ishod', tekst: 'Cena pada na 51,2 i briše gotovo ceo prethodni rast. Ime oblika i odluku zato određujte tek pošto pogledate kretanje koje mu je prethodilo.'}
  ],
  '2-3/c2': [
    {i: 4, naslov: 'Bočni raspon', tekst: 'Cena se kreće između 99 i 101 i nema izražen trend.'},
    {i: 5, naslov: 'Engulfing', tekst: 'Telo pete sveće obuhvata telo prethodne, ali u bočnom kretanju ne postoji pad koji bi ovaj obrazac mogao da preokrene.'},
    {i: 8, naslov: 'Bez potvrde', tekst: 'Cena se nijednom ne zatvara iznad 101,6 i vraća se u raspon, pa bi ulaz tek posle potvrde sačuvao kapital.'}
  ],
  'p7-skener': [
    {i: 1, naslov: 'Dvanaest slučajeva', tekst: 'Prosečan ishod od +9 pipsa izgleda ubedljivo, ali je standardna greška proseka oko 8,7 pipsa, pa rezultat ne isključuje slučajnost.'},
    {i: 2, naslov: 'Četiristo slučajeva', tekst: 'Na većem uzorku prosečan ishod obrasca pada na +1,2 pipsa.'},
    {i: 3, naslov: 'Osnova za poređenje', tekst: 'Svi barovi zajedno daju prosečno +0,5 pipsa. Razlika od 0,7 pipsa ne pokriva ni spred, pa obrazac nema prednost koja bi se mogla iskoristiti u trgovanju.'}
  ],
  '2-1/c2': [
    {i: 3, naslov: 'Otpor na 200', tekst: 'Cena dva puta prilazi nivou od 200 i oba puta se zaustavlja ispod njega.'},
    {i: 5, naslov: 'Prvi proboj', tekst: 'Cena kratko prelazi 200, a kupovina na sam dodir nivoa ulazi upravo tamo gde se aktiviraju tuđi stop nalozi.'},
    {i: 7, naslov: 'Lažni proboj', tekst: 'Cena se vraća na 193, pa je kupac koji je ušao na dodir u gubitku od 3,5%.'},
    {i: 10, naslov: 'Pravi proboj', tekst: 'Zatvaranje na 206 uz veliki obim trgovanja potvrđuje da je proboj stvaran.'},
    {i: 12, naslov: 'Test nivoa', tekst: 'Povratak na 201 testira stari otpor u novoj ulozi podrške, a odatle cena raste na 211.'}
  ],
  '2-3/c3': [
    {i: 3, naslov: 'Prvi vrh', tekst: 'Cena dostiže 135, a zatim se povlači.'},
    {i: 7, naslov: 'Drugi vrh', tekst: 'Cena ponovo dostiže 135, ali bi prodaja na ovom mestu bila nagađanje, jer linija vrata na 126 još nije probijena.'},
    {i: 9, naslov: 'Linija vrata drži', tekst: 'Cena pada na 129 i odbija se iznad linije vrata na 126.'},
    {i: 12, naslov: 'Nastavak trenda', tekst: 'Cena raste na 143, pa formacija dvostrukog vrha nije ni nastala, a prodaja na drugom vrhu donosi gubitak od oko 6%.'}
  ],
  '2-5/c1': [
    {i: 4, naslov: 'Jak trend', tekst: 'Četiri rastuće sveće zatvaraju se blizu svojih maksimuma.'},
    {i: 5, naslov: 'Doji', tekst: 'Doji na 66 pokazuje neodlučnost tržišta, što je razlog da podignete stop postojeće pozicije, ali ne i da prodajete.'},
    {i: 7, naslov: 'Trend se nastavlja', tekst: 'Cena raste do 69,6, pa bi prodaja na doji-ju u ovom trenutku već bila u gubitku.'},
    {i: 10, naslov: 'Potvrda preokreta', tekst: 'Zatvaranje na 64,5 nalazi se ispod poslednjeg dna od 65,9, i tek u tom trenutku preokret je potvrđen.'}
  ]
});
Object.assign(praksaPrimeri, {
  '2-1/c1': [
    'Trgovci na deviznom tržištu obično analizu počinju na višem vremenskom okviru, tako da na dnevnom grafikonu određuju smer trenda i ključne zone, a tek zatim na satnom grafikonu traže trenutak ulaza u smeru dnevnog trenda. Na taj način izbegavaju da kupuju u lokalnom oporavku unutar izraženog silaznog trenda.',
    'U automatizovanim sistemima swing tačke se programski određuju pravilom fiksnog broja sveća levo i desno, a datum potvrde čuva se kao posebna kolona, kako backtest ne bi koristio vrh pre nego što je on zaista bio poznat.'
  ],
  '2-3/c2': [
    'Obrasci od dve sveće najčešće se koriste kao okidač, a ne kao samostalan signal, pa analitičar najpre odredi zonu podrške na dnevnom grafikonu, a zatim čeka rastući engulfing upravo u toj zoni, uz stop ispod minimuma formacije. Bez zone i konteksta isti obrazac usred raspona ima mnogo manju vrednost.',
    'Pri programskom skeniranju tržišta važno je da se definicija obrasca ne menja od instrumenta do instrumenta, jer se samo tako može izmeriti stvarna učestalost i uspešnost obrasca na većem uzorku.'
  ],
  '2-1/c2': [
    'Institucionalni trgovci podršku i otpor često posmatraju kao zone u kojima se nalaze veliki limit nalozi ili stop nalozi drugih učesnika. Kratak proboj kroz očigledan nivo koji se brzo vrati u raspon, takozvani lažni proboj, nastaje upravo kada se aktiviraju stop nalozi, a nova tražnja izostane.',
    'U praksi se zato ulaz posle proboja često uslovljava zatvaranjem izvan zone ili ponovnim testom nivoa sa druge strane, uz stop koji nije postavljen na najočiglednijem mestu, tik iza okruglog broja.'
  ],
  '2-3/c3': [
    'Figure poput dvostrukog vrha i glave i ramena posebno su popularne među trgovcima akcijama na dnevnom i nedeljnom grafikonu, gde se formiraju tokom više nedelja. Profesionalni analitičari ih koriste prvenstveno za upravljanje rizikom, pa je probijanje linije vrata signal da treba smanjiti izloženost, a ne nužno i da treba otvoriti kratku poziciju.',
    'Pre nego što se osloni na projektovani cilj, praktičar proverava gde se nalaze naredne zone podrške, jer cilj izveden iz visine figure često nailazi na prepreku znatno ranije.'
  ],
  '2-5/c1': [
    'Metod „sveću po sveću“ koriste i profesionalni trgovci u treningu, tako što se grafikon zaustavi na trenutku odluke, zapiše se plan sa ulazom, stopom i ciljem, i tek tada se otkriva nastavak. Ovakva vežba razvija disciplinu i pokazuje koliko često se prvi utisak razlikuje od kasnijeg ishoda.',
    'Isti pristup primenjuje se i u proveri automatskih strategija, gde se simulacija izvršava bar po bar, a strategija u svakom trenutku vidi samo završene sveće, čime se sprečava curenje informacija iz budućnosti.'
  ]
});
Object.assign(academicNotes, {
 '2-1/c1':[
  ['Od transakcije do grafikona','Primarno tržište služi izdavanju novih hartija od vrednosti, dok se na sekundarnom tržištu one razmenjuju između postojećih i novih vlasnika. Cena koju vidite na grafikonu potiče iz izvršenih transakcija, a kupovna (bid) i prodajna (ask) cena, kao i razlika između njih, pomažu vam da procenite koliko bi stvarna cena izvršenja mogla odstupiti od prikazane.'],
  ['Kada je zona poznata','Ako lokalni vrh potvrđujete tek kada se sa njegove desne strane formiraju dve završene sveće, datum vrha i datum potvrde razlikovaće se za dve sesije, pa je neophodno sačuvati oba. Kod proboja otpora unapred zadajte uslov zatvaranja izvan zone i relativni obim trgovanja u odnosu na prethodne završene sesije, a posebno obeležite i slučajeve u kojima se cena vratila unutar zone.']
 ],
 '2-3/c2':[
  ['Anatomija i kontekst','Telo sveće računa se kao |C − O|, gornja senka kao H − max(O, C), a donja kao min(O, C) − L. Sveća istog oblika može predstavljati hammer posle pada ili hanging man posle rasta, pa je pre analize potrebno zadati način merenja prethodnog trenda, minimalni odnos senke i tela i uslov potvrde.'],
  ['Obrasci kroz dve i tri sesije','Obuhvatanje (engulfing) ocenjujemo poređenjem tela dve uzastopne sveće, pri čemu u pravilu eksplicitno odlučujemo da li dopuštamo jednake granice. Kod jutarnje zvezde posmatramo pad, malo telo srednje sveće i prodor treće sveće duboko u telo prve. Ako na tržištu koje radi gotovo neprekidno, kakav je FOREX, ublažite uslov za cenovni jaz, takvu varijantu beležite odvojeno. Doji opisuje bliskost otvaranja i zatvaranja, pa očekivanje o daljem kretanju uvek gradimo iz konteksta u kome se pojavio.'],
  ['Kako proveriti obrazac','Prinose posle pojave obrasca uporedite sa prinosima u danima bez obrasca u sličnom tržišnom režimu, a horizont, broj signala i način obračuna navedite unapred. Obrazac na taj način tretirate kao hipotezu koju treba testirati, a ne kao gotov zaključak.']
 ],
 '2-5/c1':[
  ['Protokol pre klika','Podesite dodatni razmak od ekstrema, minimalni relativni obim i najduže vreme čekanja na potvrdu, zabeležite svoje očekivanje, a zatim otkrivajte sveće jednu po jednu. Pri tome razlikujte dan na koji se obrazac formirao od dana kada je uslov prvi put bio ispunjen.'],
  ['Dnevnik ishoda','Isti obrazac može voditi sasvim različitim putanjama cene, pa signal, potvrdu i rezultat posle potvrde beležite u odvojenim kolonama. Budući prinos služi isključivo za ocenjivanje pravila, dok se sam signal računa samo iz podataka koji su u tom trenutku bili dostupni.']
 ]
});
Object.assign(appliedNotes, {
 '2-1/c1':[
  ['Od vremenske serije do zone',[
   'Na dnevnoj seriji označite uzastopne lokalne vrhove i dna, pri čemu viši vrhovi uz viša dna ukazuju na uzlaznu strukturu, a niži vrhovi uz niža dna na silaznu. Ako serija nema dosledan smer, opišite raspon i granice čije bi probijanje promenilo vašu procenu. Imajte na umu i da kod vrha koji se potvrđuje sa dve sveće sa desne strane nalog može koristiti taj nivo tek nakon završetka druge sveće.',
   'ZigZag indikator spaja izdvojene vrhove i dna i olakšava opis trenda, ali se njegova poslednja grana može menjati sve dok suprotni pomak ne dostigne zadati prag. Ako vrh koristite kao atribut modela, zato uz datum vrha beležite i datum njegove potvrde. Za predviđanje naredne vrednosti koristite poznata kašnjenja, sezonske atribute i meru volatilnosti, a pre klasifikacije cele putanje utvrdite koji je njen deo bio dostupan u trenutku dodele klase.',
   'Uporedite linearni i logaritamski prikaz iste serije. Pomak sa 50 na 60 i pomak sa 100 na 120 isti su u procentima, pa na logaritamskoj osi zauzimaju isti vertikalni razmak, zbog čega je izbor ose posebno važan kada serija obuhvata više godina. Pri poređenju dnevnog i nedeljnog grafikona nedeljnu sveću formirajte od prvog otvaranja, najviše i najniže cene i poslednjeg zatvaranja u nedelji, a dok nedelja traje, za signal koji zahteva završenu sveću koristite prethodnu nedelju.'
  ]]
 ],
 '2-3/c2':[
  ['Kada ista sveća postavlja drugo pitanje',[
   'Duga donja senka uz oporavak do zatvaranja pokazuje da niže cene nisu zadržane tokom sesije. Kada se takav oblik pojavi posle pada, nazivamo ga hammer, a na vrhu rasta sličan oblik nazivamo hanging man. Analogno tome, duga gornja senka posle pada daje inverted hammer, a posle rasta shooting star. Kontekst i uslov potvrde beležimo zasebno, kako bi drugi analitičar mogao da označi iste sveće na isti način.',
   'Pogled zatim proširite na dve i tri sesije. Kod obrasca piercing druga sveća, posle pada, zatvara iznad sredine prethodnog opadajućeg tela, dok dark cloud cover predstavlja obrnut slučaj posle rasta. Harami nastaje kada se drugo telo u potpunosti nalazi unutar prethodnog, a jutarnja i večernja zvezda dodaju treću sesiju kao potvrdu promene pritiska. Pri definisanju obrasca u kodu posebno dogovorite pravila za jaz, jednaka zatvaranja i minimalnu dužinu tela.',
   'Neka prethodna sveća ima O = 105 i C = 100, a naredna otvara na 99 i zatvara na 103. Zatvaranje je iznad sredine prethodnog tela, koja iznosi 102,50, ali drugo telo ne obuhvata ceo raspon od 100 do 105, pa se ne radi o obuhvatanju. Pre konačne klasifikacije proverite kretanje cene pre ovih sveća i da li vaša definicija zahteva otvaranje ispod prethodnog minimuma.'
  ]]
 ],
 '2-5/c1':[
  ['Zajednički početak, dve putanje',[
   'Na obe putanje najpre zabeležite maksimum i minimum signalne sveće. Prvi prolaz uradite bez dodatnog uslova obima, a u drugom zahtevajte relativni obim od najmanje 1,25 i dodatnih 0,25 ATR izvan granice. Ako je ATR 2,30, a maksimum hammer sveće 99,60, viši prag iznosi 100,175, pa zatvaranje između 99,60 i 100,175 zadovoljava prvo pravilo, ali ne i drugo.',
   'Posle laboratorije napravite tabelu sa tri kolone: prva potvrda, prva promena strukture i prva moguća cena izvršenja, a posebno upišite slučajeve u kojima je rok za potvrdu istekao. Ti slučajevi ulaze u evidenciju čak i kada vam je putanja sa potvrdom na grafikonu zanimljivija, jer bez njih procena uspešnosti postaje pristrasna.'
  ]]
 ]
});
spojiTok();
