/* Interaktivni MACD i Bolindžerove trake na sintetičkoj seriji. Zamenjuju ranije statične slike. */
(function () {
  const put = n => n % 10 === 1 && n % 100 !== 11 ? 'put' : 'puta';
  const {fx, pc, figure} = lk;
  const S = ipStrat;
  let base = null;
  function series() {
    if (base) return base;
    const d = S.synthetic({n: 2491, mu: 0.000615, sd: 0.011267, phi: -0.12, start: '2015-01-02'}, 26);
    const from = d.dates.findIndex(x => x >= '2016-01-01');
    // tri isečka od 160 dana: najjači rast, najjači pad i najmirniji bočni period
    const W = 160, cand = [];
    for (let i = from; i + W < d.close.length; i += 10) cand.push([i, d.close[i + W - 1] / d.close[i] - 1]);
    const up = cand.reduce((a, b) => b[1] > a[1] ? b : a), dn = cand.reduce((a, b) => b[1] < a[1] ? b : a), fl = cand.reduce((a, b) => Math.abs(b[1]) < Math.abs(a[1]) ? b : a);
    base = {d, from, W, win: {rast: up[0], pad: dn[0], bocno: fl[0]}};
    return base;
  }
  const WIN = [['rast', 'Rast'], ['pad', 'Pad'], ['bocno', 'Bočno kretanje']];
  const Phi = x => 0.5 * (1 + erf(x / Math.SQRT2));
  function erf(x) { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
  const crossings = (a, b, from, to) => { let n = 0; for (let i = from + 1; i < to; i++) if (Number.isFinite(a[i - 1]) && Number.isFinite(b[i - 1]) && (a[i] - b[i]) * (a[i - 1] - b[i - 1]) < 0) n++; return n; };

  let seq = 0;
  function macdSpec() {
    const id = 'ind-macd-' + (++seq);
    return {
      id, title: 'MACD, signalna linija i histogram', tag: 'sintetička serija', height: 360,
      params: [
        {k: 'win', label: 'Isečak', type: 'seg', value: 'pad', options: WIN},
        {k: 'fast', label: 'Brzi EMA', type: 'range', min: 3, max: 30, step: 1, value: 12, fmt: v => String(v)},
        {k: 'slow', label: 'Spori EMA', type: 'range', min: 10, max: 60, step: 1, value: 26, fmt: v => String(v)},
        {k: 'sig', label: 'Signalna linija', type: 'range', min: 2, max: 20, step: 1, value: 9, fmt: v => String(v)}
      ],
      compute(p) {
        const {d, W, win} = series(), c = d.close;
        const ef = S.ewmSpan(c, p.fast), es = S.ewmSpan(c, p.slow);
        const m = ef.map((x, i) => x - es[i]), sg = S.ewmSpan(m, p.sig), h = m.map((x, i) => x - sg[i]);
        const a = win[p.win], b = a + W;
        const sl = x => x.slice(a, b);
        return {valid: p.fast < p.slow, dates: sl(d.dates), c: sl(c), ef: sl(ef), es: sl(es), m: sl(m), sg: sl(sg), h: sl(h),
          cross: crossings(m, sg, a, b), zero: crossings(m, m.map(() => 0), a, b), pos: sl(h).filter(x => x > 0).length, W, ret: c[b - 1] / c[a] - 1};
      },
      draw(cv, r, p, {chart, C}) {
        chart(cv, {n: r.W, height: 360, xTick: i => r.dates[i].slice(0, 7), xTicks: [0, 40, 80, 120, 159],
          panels: [
            {weight: 1.2, label: 'Cena i dva EMA', fmt: v => fx(v, 0), lines: [{values: r.c, color: C.ink, width: 1.4}, {values: r.ef, color: C.green, width: 1.8}, {values: r.es, color: C.gold, width: 1.8}]},
            {weight: 1, label: 'MACD, signal i histogram', fmt: v => fx(v, 1), bars: [{values: r.h, color: v => v >= 0 ? 'rgba(47,134,196,.45)' : 'rgba(168,64,47,.45)'}],
              lines: [{values: r.m, color: C.ink, width: 1.6}, {values: r.sg, color: C.gold, width: 1.6}], hlines: [{y: 0, color: C.muted}]}
          ],
          hover: {title: i => r.dates[i], rows: i => [{label: 'Cena', value: fx(r.c[i], 2), color: C.ink}, {label: 'MACD', value: fx(r.m[i], 3), color: C.ink}, {label: 'Signal', value: fx(r.sg[i], 3), color: C.gold}, {label: 'Histogram', value: fx(r.h[i], 3), color: C.green}]}});
      },
      legend: (p, r, C) => [['Cena', C.ink], [`EMA(${p.fast})`, C.green], [`EMA(${p.slow})`, C.gold], ['MACD', C.ink], ['Signalna linija', C.gold]],
      readout: (p, r) => [['Preseka MACD i signala', String(r.cross)], ['Promena znaka MACD', String(r.zero)], ['Dana sa pozitivnim histogramom', `${r.pos} od ${r.W}`], ['Promena cene u isečku', pc(r.ret, 1)]],
      explain(p, r) {
        if (!r.valid) return [`Brzi EMA (${p.fast}) nije kraći od sporog (${p.slow}), pa MACD gubi smisao. Kada je brzi prosek sporiji, znak MACD-a se obrće i pravilo kupuje posle pada umesto posle rasta. Zato i funkcija u notebook-u za takvu kombinaciju vraća None.`];
        const out = [`U ovih ${r.W} dana MACD menja znak ${r.zero} ${put(r.zero)}, a sa signalnom linijom se seče ${r.cross} ${put(r.cross)}. Signal je EMA same MACD linije, pa kasni za njom i svaki presek dolazi tek pošto se MACD već okrenuo.`];
        out.push(`Sa signalnim prosekom od ${p.sig} dana histogram je pozitivan ${r.pos} od ${r.W} dana. Kraći signalni prosek brže prati MACD i daje više preseka, a uz pravilo MACD > signal svaki presek znači jednu promenu pozicije i jedan trošak.`);
        if (p.win === 'bocno') out.push('U bočnom kretanju razmak između dva EMA je mali, pa MACD osciluje oko nule i preseci su najčešći, a najmanje informativni.');
        return out;
      },
      table: (p, r) => ({head: ['Datum', 'Cena', `EMA(${p.fast})`, `EMA(${p.slow})`, 'MACD', 'Signal', 'Histogram'], rows: r.dates.map((d, i) => [d, fx(r.c[i], 2), fx(r.ef[i], 2), fx(r.es[i], 2), fx(r.m[i], 3), fx(r.sg[i], 3), fx(r.h[i], 3)])}),
      code: {lines: [
        ['ema_b = cene.ewm(span=12, adjust=False).mean()', 'Brzi EMA, α = 2/(12 + 1).'],
        ['ema_s = cene.ewm(span=26, adjust=False).mean()', 'Spori EMA, α = 2/(26 + 1).'],
        ['macd = ema_b - ema_s', 'Razlika dva proseka.'],
        ['signal = ____  # TODO(ti): signalna linija je eksponencijalni prosek MACD linije od 9 dana', 'EMA same MACD linije.'],
        ['histogram = macd - signal', 'Pozitivan kada je MACD iznad signala.']
      ], todo: {line: 3, placeholder: 'signal = ____  # TODO(ti): signalna linija je eksponencijalni prosek MACD linije od 9 dana',
        hint: 'Oblik je isti kao kod ema_b i ema_s dva reda iznad, samo što se prosek računa nad serijom macd, a ne nad cenama.'}}
    };
  }

  function bbSpec() {
    const id = 'ind-bb-' + (++seq);
    return {
      id, title: 'Bolindžerove trake i debeli repovi', tag: 'sintetička serija', height: 330,
      params: [
        {k: 'win', label: 'Isečak', type: 'seg', value: 'pad', options: WIN},
        {k: 'n', label: 'Prozor N', type: 'range', min: 10, max: 60, step: 5, value: 20, fmt: v => String(v)},
        {k: 'k', label: 'Širina k', type: 'range', min: 1, max: 3, step: 0.25, value: 2, fmt: v => fx(v, 2)}
      ],
      compute(p) {
        const {d, from, W, win} = series(), c = d.close;
        const m = S.sma(c, p.n), s = S.rstd(c, p.n);
        const lo = m.map((x, i) => x - p.k * s[i]), hi = m.map((x, i) => x + p.k * s[i]);
        let below = 0, above = 0, tot = 0;
        for (let i = from; i < c.length; i++) { if (!Number.isFinite(lo[i])) continue; tot++; if (c[i] < lo[i]) below++; if (c[i] > hi[i]) above++; }
        const a = win[p.win], b = a + W, sl = x => x.slice(a, b);
        return {dates: sl(d.dates), c: sl(c), m: sl(m), lo: sl(lo), hi: sl(hi), W, below: below / tot, above: above / tot, theo: Phi(-p.k), tot};
      },
      draw(cv, r, p, {chart, C}) {
        chart(cv, {n: r.W, height: 330, xTick: i => r.dates[i].slice(0, 7), xTicks: [0, 40, 80, 120, 159],
          panels: [{label: 'Cena i trake', fmt: v => fx(v, 0),
            lines: [{values: r.hi, color: C.red, width: 1.3, dash: [5, 4]}, {values: r.lo, color: C.green, width: 1.3, dash: [5, 4]}, {values: r.m, color: C.muted, width: 1.3}, {values: r.c, color: C.ink, width: 1.6}],
            marks: r.c.map((x, i) => x < r.lo[i] ? {i, y: x, color: C.green, r: 3.5} : x > r.hi[i] ? {i, y: x, color: C.red, r: 3.5} : null).filter(Boolean)}],
          hover: {title: i => r.dates[i], rows: i => [{label: 'Cena', value: fx(r.c[i], 2), color: C.ink}, {label: 'Gornja traka', value: fx(r.hi[i], 2), color: C.red}, {label: 'Srednja', value: fx(r.m[i], 2), color: C.muted}, {label: 'Donja traka', value: fx(r.lo[i], 2), color: C.green}]}});
      },
      legend: (p, r, C) => [['Cena', C.ink], [`SMA(${p.n})`, C.muted], [`Gornja traka, +${fx(p.k, 2)}σ`, C.red, true], [`Donja traka, −${fx(p.k, 2)}σ`, C.green, true]],
      readout: (p, r) => [['Ispod donje trake', pc(r.below, 2)], ['Iznad gornje trake', pc(r.above, 2)], ['Normalna raspodela, Φ(−k)', pc(r.theo, 2)], ['Odnos stvarno i teorijski, donja', fx(r.below / r.theo, 2) + '×']],
      explain(p, r) {
        const out = [`Sa N = ${p.n} i k = ${fx(p.k, 2)} cena je ispod donje trake u ${pc(r.below, 2)} od ${r.tot} dana, a iznad gornje u ${pc(r.above, 2)}, dok bi pri normalnoj raspodeli svaki od ova dva udela bio ${pc(r.theo, 2)}.`];
        out.push(r.below > r.theo
          ? `Donji udeo je ${fx(r.below / r.theo, 1)} puta veći od teorijskog, jer dnevni prinosi imaju deblje repove od normalne raspodele, pa se odstupanja od ${fx(p.k, 2)} standardne devijacije dešavaju češće nego što bi ta raspodela predvidela.`
          : `Donji udeo je ovde manji od teorijskog. Standardna devijacija u prozoru uključuje i sam dan koji posmatramo, pa veliki skok istovremeno širi traku, a kod kratkog prozora i male širine to umanjuje broj izlazaka.`);
        if (p.n === 20 && p.k === 2) out.push('U vežbi sa tehničkim indikatorima isti račun na SPY od 2015. do novembra 2024. daje 4.41% dana ispod donje trake i isto toliko iznad gornje, naspram teorijskih 2.28%.');
        return out;
      },
      table: (p, r) => ({head: ['Datum', 'Cena', 'Donja', 'Srednja', 'Gornja', 'z'], rows: r.dates.map((d, i) => [d, fx(r.c[i], 2), fx(r.lo[i], 2), fx(r.m[i], 2), fx(r.hi[i], 2), fx((r.c[i] - r.m[i]) / ((r.hi[i] - r.m[i]) / p.k), 2)])}),
      code: {lines: [
        ['srednja = cene.rolling(20).mean()', 'SMA(20), prvih 19 dana je NaN.'],
        ['std20 = cene.rolling(20).std()', 'Standardna devijacija uzorka u istom prozoru, ddof = 1.'],
        ['donja = ____  # TODO(ti): donja traka, simetrično gornjoj', 'Cena ispod donje trake znači z < −2.'],
        ['(cene < donja).mean()', 'Udeo dana ispod donje trake.'],
        ['stats.norm.cdf(-2)', 'Teorijski udeo pri normalnoj raspodeli, 0.0228.']
      ], todo: {line: 2, placeholder: 'donja = ____  # TODO(ti): donja traka, simetrično gornjoj',
        hint: 'Srednja traka je SMA(20). Donja traka je za dve standardne devijacije iz istog prozora ispod nje.'},
      result: 'Udeo dana na SPY, 2015. do novembra 2024.\nispod donje    0.044\niznad gornje   0.044\nnormalna       0.023'}
    };
  }

  window.renderTechnicalVisuals = function (kind) {
    const specs = kind === 'macd' ? [macdSpec()] : kind === 'bolindzer' ? [bbSpec()] : [macdSpec(), bbSpec()];
    return specs.map(figure).join('');
  };
})();
