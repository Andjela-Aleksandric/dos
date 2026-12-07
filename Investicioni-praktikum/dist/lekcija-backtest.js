/* Lekcija o testiranju pravila: od indikatora do pozicije (vežba sa Python strategijama)
   i merenje performansi uz poređenje sa strategijom Kupi i drži. */
(function () {
  const {H, fx, pc, pp, tex, figure, bind, codeBlock, questions, bindQuestions, renderTex} = lk;
  const S = ipStrat, D = window.spyT11;
  const R = String.raw;
  const ppt = v => fx(v * 100, 2).replace(/^(?!−)/, v > 0 ? '+' : '') + ' p.p.';

  const RULE_NAMES = {bh: 'Kupi i drži', macd: 'MACD > signal', rsi14: 'RSI(14) 30/50', rsi2: 'RSI(2) bez filtera', rsi2t: 'RSI(2) uz SMA(200)', bb: 'Bollinger 20/2'};
  const PERIODS = {trening: ['2016-01-01', '2022-01-01', 'treningu (2016-2021)'], test: ['2022-01-01', '9999', 'testu (od 2022)'], ceo: ['2016-01-01', '9999', 'celom periodu']};

  /* ---------- sintetička serija ---------- */
  let synth = null;
  const getSynth = () => synth || (synth = S.synthetic({n: 2491, mu: 0.000615, sd: 0.011267, phi: -0.12, start: '2015-01-02'}, 26));

  /* =========================================================
     Prikaz 1. Funkcija drzi dan po dan
     ========================================================= */
  const TOY = [100, 98.6, 97.1, 98.3, 99.4, 100.8, 100.1, 98.7, 97.6, 98.9, 100.2, 101.4];
  const TOY_U = [2, 8], TOY_Z = [5, 10];
  const dayList = xs => xs.length === 1 ? `dan ${xs[0]}` : `dane ${xs.slice(0, -1).join(', ')} i ${xs[xs.length - 1]}`;

  function toyRun(u, z, shifted, cost = 0.001) {
    const n = TOY.length;
    const where = u.map((x, i) => x ? 1 : z[i] ? 0 : NaN);
    const ff = []; let last = NaN;
    where.forEach(v => { if (!Number.isNaN(v)) last = v; ff.push(last); });
    const s0 = ff.map(v => Number.isNaN(v) ? 0 : v);
    const pos = shifted ? s0.map((v, i) => i ? s0[i - 1] : NaN) : s0.slice();
    const r = TOY.map((c, i) => i ? c / TOY[i - 1] - 1 : NaN);
    const rs = r.map((x, i) => {
      if (!i) return NaN;
      const dp = i > 1 || !shifted ? Math.abs(pos[i] - (Number.isNaN(pos[i - 1]) ? pos[i] : pos[i - 1])) : 0;
      return pos[i] * x - cost * dp;
    });
    let v = 1; for (let i = 1; i < n; i++) v *= 1 + rs[i];
    let ch = 0; for (let i = 1; i < n; i++) if (!Number.isNaN(pos[i - 1])) ch += Math.abs(pos[i] - pos[i - 1]);
    const inDays = pos.filter((p, i) => i && p === 1).length;
    return {where, ff, s0, pos, r, rs, total: v - 1, ch, inDays};
  }

  const fig1 = {
    id: 'bt-drzi', title: 'Funkcija drzi na dvanaest dana', tag: 'primer sa izmišljenim cenama', height: 260, strip: [2, 3, 1],
    dataSwitch: () => `<div class="drzi-grid" role="group" aria-label="Dani ulaza i izlaza">
        <span class="drzi-lbl">Ulaz</span>${TOY.map((_, i) => `<button type="button" data-u="${i}" aria-pressed="false" aria-label="Ulaz na dan ${i + 1}">${i + 1}</button>`).join('')}
        <span class="drzi-lbl">Izlaz</span>${TOY.map((_, i) => `<button type="button" data-z="${i}" aria-pressed="false" aria-label="Izlaz na dan ${i + 1}">${i + 1}</button>`).join('')}
      </div><p class="drzi-help">Dugmetom uključite ili isključite uslov ulaza ili izlaza za svaki dan.</p>`,
    params: [{k: 'shift', label: 'Pomeranje pozicije', type: 'seg', value: 'sa', options: [['sa', 'Sa shift(1)'], ['bez', 'Bez shift(1)']]}],
    prepare(p, st) {
      if (!st.u) { st.u = TOY.map((_, i) => TOY_U.includes(i)); st.z = TOY.map((_, i) => TOY_Z.includes(i)); }
      st.root.querySelectorAll('[data-u]').forEach(b => b.setAttribute('aria-pressed', String(st.u[+b.dataset.u])));
      st.root.querySelectorAll('[data-z]').forEach(b => b.setAttribute('aria-pressed', String(st.z[+b.dataset.z])));
    },
    onReset(st) { st.u = null; },
    bindExtra(st) {
      st.root.querySelectorAll('[data-u],[data-z]').forEach(b => b.addEventListener('click', () => {
        const arr = b.dataset.u !== undefined ? st.u : st.z, i = +(b.dataset.u ?? b.dataset.z);
        arr[i] = !arr[i];
        st.update('user');
      }));
    },
    compute(p, st) {
      const a = toyRun(st.u, st.z, true), b = toyRun(st.u, st.z, false);
      const cur = p.shift === 'sa' ? a : b;
      const bh = TOY[TOY.length - 1] / TOY[0] - 1;
      // intervali otvorene pozicije posle ffill i dani bez efekta
      const spans = []; let open = null;
      a.s0.forEach((v, i) => { if (v === 1 && open === null) open = i; if (v === 0 && open !== null) { spans.push([open, i]); open = null; } });
      if (open !== null) spans.push([open, null]);
      const idleU = [], idleZ = [];
      st.u.forEach((on, i) => { if (on && i && a.s0[i - 1] === 1) idleU.push(i + 1); });
      st.z.forEach((on, i) => { if (on && !st.u[i] && (i === 0 || a.s0[i - 1] === 0)) idleZ.push(i + 1); });
      const both = st.u.map((x, i) => x && st.z[i] ? i + 1 : 0).filter(Boolean);
      return {a, b, cur, bh, spans, idleU, idleZ, both, u: st.u, z: st.z};
    },
    draw(cv, r, p, {chart, C}) {
      chart(cv, {n: TOY.length, height: 260, xTick: i => 'dan ' + (i + 1), xTicks: TOY.map((_, i) => i).filter(i => cv.clientWidth > 520 || i % 2 === 0),
        panels: [{label: 'Cena zatvaranja', fmt: v => fx(v, 0),
          shade: [{on: r.cur.pos.map(x => x === 1), color: 'rgba(182,141,64,.22)'}],
          lines: [{values: TOY, color: C.ink, width: 2}],
          marks: [...r.u.map((x, i) => x && {i, y: TOY[i], type: 'up', color: C.green}), ...r.z.map((x, i) => x && {i, y: TOY[i], type: 'down', color: C.red})].filter(Boolean)}],
        hover: {title: i => 'Dan ' + (i + 1), rows: i => [
          {label: 'Cena', value: TOY[i], color: C.ink},
          {label: 'Pozicija', value: Number.isNaN(r.cur.pos[i]) ? 'NaN' : String(r.cur.pos[i]), color: C.gold},
          {label: 'Prinos strategije', value: Number.isNaN(r.cur.rs[i]) ? 'NaN' : pc(r.cur.rs[i], 2), color: C.green}]}});
    },
    legend: (p, r, C) => [['Cena zatvaranja', C.ink], ['Dani u poziciji', 'rgba(182,141,64,.5)'], ['Ulaz ▲ i izlaz ▼', C.green]],
    readout: (p, r) => [
      ['Dana u poziciji', String(r.cur.inDays)], ['Promena pozicije', String(r.cur.ch)],
      ['Strategija, ukupno', pc(r.cur.total, 2), r.cur.total >= r.bh ? 'dobar' : ''], ['Kupi i drži, ukupno', pc(r.bh, 2)],
      ['Razlika bez i sa shift(1)', ppt(r.b.total - r.a.total)]
    ],
    explain(p, r) {
      const out = [];
      if (!r.u.some(Boolean)) return ['Nijedan dan nema uslov ulaza, pa where() daje samo nule i NaN, a pozicija ostaje 0 ceo period. Uključite ulaz na bar jedan dan.'];
      const sp = r.spans.map(([a, b]) => b === null ? `od dana ${a + 1} do kraja perioda` : `od dana ${a + 1} do dana ${b}`).join(' i ');
      out.push(`Posle where() i ffill() stanje je 1 ${sp}, jer ffill() prenosi poslednju zabeleženu jedinicu sve do prvog dana izlaza.`
        + (r.idleU.length ? ` Ulaz na ${dayList(r.idleU)} ne menja ništa, jer je pozicija već otvorena.` : '')
        + (r.idleZ.length ? ` Izlaz na ${dayList(r.idleZ)} takođe ne menja ništa, jer pozicija tada nije otvorena.` : '')
        + (r.both.length ? ` Na ${dayList(r.both)} važe oba uslova, a where() zadržava vrednost iz niza ulaz, pa prednost ima ulaz.` : ''));
      if (p.shift === 'sa') {
        out.push(`Sa shift(1) pozicija zarađuje prinos tek od dana posle signala, pa strategija donosi ${pc(r.a.total, 2)} uz ${r.a.ch} promena pozicije i trošak od 0,1% po promeni.`);
      } else {
        out.push(`Bez shift(1) pozicija već na dan signala dobija prinos tog dana, iako je upravo zatvaranje tog dana proizvelo signal. Rezultat se zato menja sa ${pc(r.a.total, 2)} na ${pc(r.b.total, 2)}, a razlika od ${ppt(r.b.total - r.a.total)} nije ostvariva, već je posledica korišćenja podatka iz budućnosti (look-ahead bias).`);
      }
      out.push(`Kupi i drži u istih dvanaest dana donosi ${pc(r.bh, 2)}.`);
      return out;
    },
    predict: {
      q: 'Pre nego što prebacite pomeranje ili promenite dan, izaberite šta očekujete za ukupan prinos strategije.',
      options: [['raste', 'Raste'], ['pada', 'Opada'], ['isto', 'Ostaje isti']],
      outcome(p0, r0, p1, r1) {
        const d = r1.cur.total - r0.cur.total;
        const id = Math.abs(d) < 1e-9 ? 'isto' : d > 0 ? 'raste' : 'pada';
        return {id, text: `Ukupan prinos strategije promenio se sa ${pc(r0.cur.total, 2)} na ${pc(r1.cur.total, 2)}.`};
      }
    },
    table: (p, r) => ({
      head: ['Dan', 'Cena', 'ulaz', 'izlaz', 'where()', 'ffill()', 'fillna(0)', p.shift === 'sa' ? 'shift(1)' : 'pozicija', 'r_t', 'r_s,t'],
      rows: TOY.map((c, i) => ['Dan ' + (i + 1), fx(c, 1), r.u[i] ? 'True' : 'False', r.z[i] ? 'True' : 'False',
        Number.isNaN(r.a.where[i]) ? 'NaN' : fx(r.a.where[i], 1), Number.isNaN(r.a.ff[i]) ? 'NaN' : fx(r.a.ff[i], 1), fx(r.a.s0[i], 1),
        Number.isNaN(r.cur.pos[i]) ? 'NaN' : fx(r.cur.pos[i], 1), Number.isNaN(r.cur.r[i]) ? 'NaN' : pc(r.cur.r[i], 2), Number.isNaN(r.cur.rs[i]) ? 'NaN' : pc(r.cur.rs[i], 2)])
    }),
    code: {
      title: 'Funkcija drzi u Python-u',
      lines: [
        ['def drzi(ulaz, izlaz):', 'Ulaz i izlaz su logičke serije sa istim indeksom kao cene.'],
        ['    stanje = ulaz.astype(float).where(ulaz | izlaz)', 'where() zadržava vrednost samo u danima sa nekim signalom. Ulaz daje 1,0, izlaz daje 0,0, a ostali dani postaju NaN.'],
        ['    return stanje.____  # TODO(ti): prenesite poslednje stanje unapred, a početak popunite nulom', 'ffill() prenosi poslednje poznato stanje na NaN dane, a fillna(0) popunjava dane pre prvog signala.'],
        ['', ''],
        ['u = pd.Series([False, True, False, False, False])', 'Ulaz na drugi dan.'],
        ['i = pd.Series([False, False, False, True, False])', 'Izlaz na četvrti dan.'],
        ['drzi(u, i)', 'Pozicija je 1 od drugog do trećeg dana, a od četvrtog ponovo 0.']
      ],
      todo: {line: 2, placeholder: '    return stanje.____  # TODO(ti): prenesite poslednje stanje unapred, a početak popunite nulom',
        hint: 'Potrebne su dve metode jedna za drugom. Prva upisuje poslednju poznatu vrednost u NaN dane, a druga menja NaN vrednosti koje su ostale na početku serije.'},
      result: '0    0.0\n1    1.0\n2    1.0\n3    0.0\n4    0.0\ndtype: float64'
    }
  };

  /* =========================================================
     Prikaz 2. Pravilo na seriji cena (sintetička ili vaš CSV)
     ========================================================= */
  function seriesFor(st) { return st.src === 'csv' && st.csv ? st.csv : getSynth(); }
  function periodSlice(data, period) {
    const from = Math.max(1, data.dates.findIndex(x => x >= '2016-01-01'));
    const [a, b] = PERIODS[period];
    let i0 = data.dates.findIndex(x => x >= a); let i1 = data.dates.findIndex(x => x >= b);
    if (i0 < 0) i0 = from; if (i1 < 0) i1 = data.close.length;
    i0 = Math.max(i0, from);
    return {from, i0, i1, ok: i1 - i0 > 60};
  }
  function runOn(data, rule, cost, period) {
    let {from, i0, i1, ok} = periodSlice(data, period);
    if (!ok) ({from, i0, i1} = periodSlice(data, 'ceo'));
    const full = S.run(data.close, rule, {cost}, from), bh = S.run(data.close, 'bh', {cost: 0}, from);
    const off = i0 - from, len = i1 - i0, sl = a => a.slice(off, off + len);
    const m = S.metrics(sl(full.rs), sl(full.pos), sl(bh.r)), mb = S.metrics(sl(bh.r), sl(bh.pos));
    const zero = S.metrics(sl(S.run(data.close, rule, {cost: 0}, from).rs), sl(full.pos));
    const lines = {}; Object.entries(full.lines).forEach(([k, v]) => { lines[k] = v.slice(from + off, from + off + len); });
    return {m, mb, zero, lines, pos: sl(full.pos), dates: data.dates.slice(from + off, from + off + len), ok, i0, i1};
  }

  const fig2 = {
    id: 'bt-pravilo', title: 'Pravilo, trošak i period', height: 380, strip: [0, 2, 4],
    dataSwitch: () => `<span>Podaci</span><div class="lk-seg" data-src><button type="button" data-v="sint" aria-pressed="true">Sintetička serija kalibrisana na SPY</button><button type="button" data-v="csv" aria-pressed="false">Učitaj svoj CSV</button></div>
      <span class="sinteticko" data-src-lbl>Sintetički podaci</span>
      <div class="lk-csv" data-csv hidden><label class="lk-btn sek" style="display:inline-flex;align-items:center;cursor:pointer">Izaberite fajl<input type="file" accept=".csv,text/csv" data-file style="position:absolute;width:1px;height:1px;opacity:0"></label>
        <p>Fajl se čita samo u vašem pregledaču i ne šalje se nigde. Potrebne su kolone <code>Date</code> u obliku <code>2016-01-04</code> i <code>Close</code> ili <code>Adj Close</code>, sa najmanje 260 dana. Takav fajl daje <code>yf.download("SPY", start="2015-01-01", end="2024-11-30", auto_adjust=True)["Close"].to_csv("spy.csv")</code> u Colab-u, a odgovara i fajl preuzet sa Yahoo Finance.</p><p data-csv-msg aria-live="polite"></p></div>`,
    params: [
      {k: 'rule', label: 'Pravilo', type: 'seg', value: 'macd', options: [['macd', 'MACD > signal'], ['rsi14', 'RSI(14) 30/50'], ['rsi2', 'RSI(2)'], ['rsi2t', 'RSI(2) uz SMA(200)']]},
      {k: 'cost', label: 'Trošak po promeni pozicije', type: 'range', min: 0, max: 0.5, step: 0.05, value: 0.1, fmt: v => fx(v, 2) + '%'},
      {k: 'period', label: 'Period', type: 'seg', value: 'trening', options: [['trening', 'Trening 2016-2021'], ['test', 'Test od 2022'], ['ceo', 'Ceo period']]}
    ],
    prepare(p, st) { st.src = st.src || 'sint'; },
    bindExtra(st) {
      const box = st.root.querySelector('[data-csv]'), msg = st.root.querySelector('[data-csv-msg]'), lbl = st.root.querySelector('[data-src-lbl]');
      st.root.querySelectorAll('[data-src] button').forEach(b => b.addEventListener('click', () => {
        st.root.querySelectorAll('[data-src] button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        box.hidden = b.dataset.v !== 'csv';
        if (b.dataset.v === 'sint') { st.src = 'sint'; lbl.textContent = 'Sintetički podaci'; st.update('user'); }
        else if (st.csv) { st.src = 'csv'; lbl.textContent = 'Vaš fajl ' + st.csvName; st.update('user'); }
      }));
      st.root.querySelector('[data-file]').addEventListener('change', e => {
        const f = e.target.files[0]; if (!f) return;
        lk.readCsv(f).then(d => {
          st.csv = d; st.csvName = f.name; st.src = 'csv';
          lbl.textContent = 'Vaš fajl ' + f.name;
          msg.className = ''; msg.textContent = `Učitano je ${d.dates.length} dana, od ${d.dates[0]} do ${d.dates[d.dates.length - 1]}.`;
          st.update('user');
        }).catch(err => { msg.className = 'lk-csv-err'; msg.textContent = err.message; });
      });
    },
    onReset(st) {
      st.src = 'sint';
      st.root.querySelectorAll('[data-src] button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === 'sint')));
      st.root.querySelector('[data-csv]').hidden = true;
      st.root.querySelector('[data-src-lbl]').textContent = 'Sintetički podaci';
    },
    compute(p, st) {
      const data = seriesFor(st), c = p.cost / 100;
      const res = runOn(data, p.rule, c, p.period);
      res.cost = c; res.src = st.src; res.period = res.ok ? p.period : 'ceo';
      return res;
    },
    draw(cv, r, p, {chart, C}) {
      const eq = r.m.eq, eqb = r.mb.eq, n = eq.length;
      const years = []; r.dates.forEach((d, i) => { if (i === 0 || d.slice(0, 4) !== r.dates[i - 1].slice(0, 4)) years.push(i); });
      const ind = p.rule === 'macd'
        ? {label: 'MACD i signalna linija', lines: [{values: r.lines.macd, color: C.green, width: 1.3}, {values: r.lines.signal, color: C.gold, width: 1.3}], hlines: [{y: 0, color: C.muted}]}
        : {label: p.rule === 'rsi14' ? 'RSI(14)' : 'RSI(2)', min: 0, max: 100, lines: [{values: r.lines.rsi, color: C.green, width: 1}],
          hlines: p.rule === 'rsi14' ? [{y: 30, color: C.red, label: '30'}, {y: 50, color: C.muted, label: '50'}] : [{y: 10, color: C.red, label: '10'}]};
      chart(cv, {n, height: 380, xTick: i => r.dates[i].slice(0, 4), xTicks: years.filter((_, k) => cv.clientWidth > 560 || k % 2 === 0),
        panels: [
          {weight: 1.6, label: 'Vrednost 1 uložene jedinice', fmt: v => fx(v, 2),
            shade: [{on: r.pos.map(x => x === 1), color: 'rgba(182,141,64,.16)'}],
            lines: [{values: eqb, color: C.muted, width: 1.4, dash: [5, 4]}, {values: eq, color: C.green, width: 2}]},
          {weight: 1, ...ind}
        ],
        hover: {title: i => r.dates[i], rows: i => [
          {label: RULE_NAMES[p.rule], value: fx(eq[i], 3), color: C.green},
          {label: 'Kupi i drži', value: fx(eqb[i], 3), color: C.muted},
          {label: 'Pozicija', value: String(r.pos[i]), color: C.gold}]}});
    },
    legend: (p, r, C) => [[RULE_NAMES[p.rule], C.green], ['Kupi i drži', C.muted, true], ['Dani u poziciji', 'rgba(182,141,64,.45)']],
    readout: (p, r) => [
      ['Godišnji prinos', pc(r.m.god, 1)], ['Kupi i drži', pc(r.mb.god, 1)],
      ['Šarpov racio', fx(r.m.sharpe, 2), r.m.sharpe >= r.mb.sharpe ? 'dobar' : 'los'], ['Šarpov racio, Kupi i drži', fx(r.mb.sharpe, 2)],
      ['Najveći pad', pc(r.m.pad, 1)], ['Dana u tržištu', pc(r.m.ulozeno, 1)], ['Promena godišnje', fx(r.m.promene, 1)],
      ['Nalozi i uspešnost', `${r.m.trades.n} · ${pc(r.m.trades.uspesnost, 0)}`], ['Profitni faktor', Number.isFinite(r.m.trades.pf) ? fx(r.m.trades.pf, 2) : '·'],
      ['t i p naspram Kupi i drži', `${fx(r.m.t, 2)} · ${pp(r.m.p)}`, r.m.p < 0.05 ? (r.m.dif < 0 ? 'los' : 'dobar') : '']
    ],
    explain(p, r, p0, r0) {
      const name = RULE_NAMES[p.rule], per = PERIODS[r.period][2], c = r.cost * 100;
      const drag = r.zero.god - r.m.god;
      const out = [];
      if (!r.ok) out.push('Vaš fajl ne pokriva izabrani period, pa prikaz koristi sve dane iz fajla od 2016. nadalje.');
      out.push(`Na ${per} pravilo ${name} je u tržištu ${pc(r.m.ulozeno, 1)} dana i menja poziciju ${fx(r.m.promene, 1)} puta godišnje, pa trošak od ${fx(c, 2)}% po promeni odnosi ${fx(drag * 100, 2)} procentnih poena godišnjeg prinosa, blizu procene ${fx(r.m.promene, 1)} · ${fx(c, 2)}% = ${fx(r.m.promene * c, 2)} p.p.`);
      const a = r.m.sharpe * r.m.vol, ab = r.mb.sharpe * r.mb.vol;
      if (ab > 0 && a > 0) {
        out.push(`Prosečan godišnji prinos pravila je ${fx(a / ab * 100, 0)}% prosečnog prinosa Kupi i drži, a volatilnost ${fx(r.m.vol / r.mb.vol * 100, 0)}% njene volatilnosti, pa je Šarpov racio ${r.m.sharpe >= r.mb.sharpe ? 'viši' : 'niži'}, ${fx(r.m.sharpe, 2)} naspram ${fx(r.mb.sharpe, 2)}.`);
      } else {
        out.push(`Šarpov racio pravila je ${fx(r.m.sharpe, 2)}, a Kupi i drži ${fx(r.mb.sharpe, 2)}, uz prosečan godišnji prinos od ${pc(a, 1)} naspram ${pc(ab, 1)}.`);
      }
      out.push(`Prosečna razlika prema Kupi i drži iznosi ${pc(r.m.dif, 1)} godišnje, t = ${fx(r.m.t, 2)} i p = ${pp(r.m.p)}, pa ${r.m.p < 0.05 ? (r.m.dif < 0 ? 'je pravilo na nivou od 5% značajno slabije od Kupi i drži' : 'je pravilo na nivou od 5% značajno bolje od Kupi i drži') : 'razliku na nivou od 5% ne možemo da odvojimo od slučajnosti'}.`);
      return out;
    },
    predict: {
      q: 'Pre sledeće promene izaberite šta očekujete da će se desiti sa Šarpovim raciom pravila.',
      options: [['raste', 'Raste'], ['pada', 'Opada'], ['isto', 'Ostaje skoro isti']],
      outcome(p0, r0, p1, r1) {
        const d = r1.m.sharpe - r0.m.sharpe, id = Math.abs(d) < 0.02 ? 'isto' : d > 0 ? 'raste' : 'pada';
        let why = '';
        if (p0.rule === p1.rule && p0.period === p1.period && p0.cost !== p1.cost) why = ` Promenio se samo trošak, a efekat je srazmeran broju promena pozicije, kojih ovo pravilo ima ${fx(r1.m.promene, 1)} godišnje.`;
        else if (p0.rule === p1.rule && p0.period !== p1.period) why = ' Promenio se period, pa isto pravilo radi u drugom tržišnom režimu.';
        return {id, text: `Šarpov racio promenio se sa ${fx(r0.m.sharpe, 2)} na ${fx(r1.m.sharpe, 2)}.${why}`};
      }
    },
    table: (p, r) => {
      const ys = {};
      r.dates.forEach((d, i) => { const y = d.slice(0, 4); ys[y] = ys[y] || {v: 1, b: 1, in: 0, n: 0}; ys[y].n++; ys[y].in += r.pos[i]; });
      let prev = 1, prevb = 1;
      r.dates.forEach((d, i) => { const y = d.slice(0, 4); const last = i === r.dates.length - 1 || r.dates[i + 1].slice(0, 4) !== y; if (last) { ys[y].v = r.m.eq[i] / prev - 1; ys[y].b = r.mb.eq[i] / prevb - 1; prev = r.m.eq[i]; prevb = r.mb.eq[i]; } });
      return {head: ['Godina', RULE_NAMES[p.rule], 'Kupi i drži', 'Dana u tržištu', 'Dana ukupno'],
        rows: Object.entries(ys).map(([y, o]) => [y, pc(o.v, 1), pc(o.b, 1), String(o.in), String(o.n)])};
    },
    code: {
      title: 'Ista pravila u notebook-u',
      lines: [
        ['ema12 = cene.ewm(span=12, adjust=False).mean()', 'Rekurzivni EMA, e_t = α·c_t + (1 − α)·e_{t−1} uz α = 2/13. Sa adjust=False nema dodatnog ponderisanja početka serije.'],
        ['ema26 = cene.ewm(span=26, adjust=False).mean()', 'Sporiji prosek, α = 2/27.'],
        ['macd = ema12 - ema26', 'Pozitivan kada je kraći prosek iznad dužeg.'],
        ['signal = ____  # TODO(ti): signalna linija je eksponencijalni prosek MACD linije od 9 dana', 'Signalna linija je EMA same MACD linije.'],
        ['poz_macd = (macd > signal).astype(int).shift(1)', 'Uslov sa zatvaranja dana t određuje poziciju za prinos dana t + 1.'],
        ['', ''],
        ['def izracunaj_rsi(cene, n=14):', ''],
        ['    promena = cene.diff()', 'Dnevna promena cene, prvi dan je NaN.'],
        ['    rast = promena.clip(lower=0)', 'clip(lower=0) pretvara padove u nule, pa ostaju samo rastovi.'],
        ['    pad = -promena.clip(upper=0)', 'clip(upper=0) zadržava padove, a minus ih pretvara u pozitivne brojeve.'],
        ['    prosecni_rast = rast.ewm(alpha=1 / n, adjust=False).mean()', 'Vajlderovo izglađivanje sa α = 1/n, sporije od EMA istog prozora.'],
        ['    prosecni_pad = pad.ewm(alpha=1 / n, adjust=False).mean()', ''],
        ['    return ____  # TODO(ti): RSI iz odnosa prosečnog rasta i prosečnog pada', 'RSI je između 0 i 100. Kada nema padova, deljenje daje beskonačno, pa je RSI 100.'],
        ['', ''],
        ['rsi = izracunaj_rsi(cene)', ''],
        ['poz_rsi = drzi(rsi < 30, rsi > 50).shift(1)', 'Ulaz ispod 30, izlaz iznad 50, a između važi poslednje stanje.'],
        ['rsi2 = izracunaj_rsi(cene, 2)', ''],
        ['poz_rsi2_trend = drzi(____, cene > prosek5).shift(1)  # TODO(ti): ulaz kada je RSI(2) ispod 10, samo iznad proseka od 200 dana', 'Pravilo Larija Konorsa (Larry Connors) sa RSI(2). Ulaz posle kratkog pada samo iznad SMA(200), izlaz kada cena pređe SMA(5).'],
        ['', ''],
        ['def prinos(poz, trosak=0.001):', ''],
        ['    poz = poz.loc[r.index]', 'Merimo od januara 2016, a 2015. služi samo da se prosecima obezbedi istorija.'],
        ['    promena = poz.diff().abs().fillna(0)', 'Trošak se plaća samo na dan promene pozicije.'],
        ['    return poz * r - trosak * promena', 'Dnevni prinos strategije posle troškova.']
      ],
      todo: [
        {line: 3, placeholder: 'signal = ____  # TODO(ti): signalna linija je eksponencijalni prosek MACD linije od 9 dana',
          hint: 'Oblik je isti kao kod ema12 i ema26 dva reda iznad, samo što se prosek računa nad serijom macd, a ne nad cenama.'},
        {line: 12, placeholder: '    return ____  # TODO(ti): RSI iz odnosa prosečnog rasta i prosečnog pada',
          hint: 'Odnos RS je prosečan rast podeljen prosečnim padom. RSI je 100 − 100 / (1 + RS), pa je uvek između 0 i 100.'},
        {line: 17, placeholder: 'poz_rsi2_trend = drzi(____, cene > prosek5).shift(1)  # TODO(ti): ulaz kada je RSI(2) ispod 10, samo iznad proseka od 200 dana',
          hint: 'Ulaz čine dva uslova, da je rsi2 ispod 10 i da je cena iznad prosek200. Dva logička niza spajate operatorom &, a svaki uslov stavite u zagrade.'}
      ],
      resultLabel: 'Rezultat u notebook-u na SPY, ceo period, trošak 0,1%',
      result: `                     godišnji prinos  volatilnost  Sharpe  najveći pad  uloženo  promene godišnje
kupi i drži                    0.149        0.179   0.866       -0.337    1.000             0.000
MACD > signal                  0.068        0.104   0.686       -0.162    0.528            21.375
MACD > 0                       0.091        0.110   0.840       -0.182    0.730             7.312
RSI 30/50                      0.013        0.110   0.175       -0.287    0.065             2.475
Bolindžer                      0.040        0.128   0.371       -0.293    0.171             8.325
RSI(2) + prosek 200            0.023        0.062   0.402       -0.139    0.110            16.200`
    }
  };

  /* =========================================================
     Prikaz 3. Izvedeni rezultati za SPY
     ========================================================= */
  const SR = ['bh', 'macd', 'rsi14', 'rsi2', 'rsi2t', 'bb'];
  const get = (rule, cost, per) => {
    const a = D.m[`${rule}|${cost}|${per}`]; const o = {};
    D.polja.forEach((k, i) => { o[k] = a[i]; });
    return o;
  };
  const fig3 = {
    id: 'bt-spy', title: 'Šest pravila na SPY, trening i test', tag: 'izvedeni rezultati, bez objavljenih cena', height: 300, strip: [0, 2, 3],
    params: [
      {k: 'rule', label: 'Istaknuto pravilo', type: 'seg', value: 'rsi2t', options: [['macd', 'MACD'], ['rsi14', 'RSI(14)'], ['rsi2', 'RSI(2)'], ['rsi2t', 'RSI(2) uz SMA(200)'], ['bb', 'Bollinger']]},
      {k: 'cost', label: 'Trošak po promeni pozicije', type: 'seg', value: '0.001', options: [['0', '0%'], ['0.0005', '0,05%'], ['0.001', '0,1%'], ['0.002', '0,2%'], ['0.005', '0,5%']]},
      {k: 'period', label: 'Period', type: 'seg', value: 'trening', options: [['trening', 'Trening 2016-2021'], ['test', 'Test od 2022'], ['ceo', 'Ceo period']]}
    ],
    compute(p) {
      const all = Object.fromEntries(SR.map(k => [k, get(k, p.cost, p.period)]));
      const five = SR.slice(1);
      const sig = five.filter(k => all[k].p < 0.05), bonf = five.filter(k => all[k].p < 0.01);
      const rank = per => { const s = five.map(k => [k, get(k, p.cost, per).sharpe]).sort((a, b) => b[1] - a[1]); return s.findIndex(x => x[0] === p.rule) + 1; };
      return {all, sel: all[p.rule], bh: all.bh, sig, bonf, rTr: rank('trening'), rTe: rank('test')};
    },
    draw(cv, r, p, {chart, C}) {
      chart(cv, {n: SR.length, cat: true, height: 300, xTick: i => ['Kupi i drži', 'MACD', 'RSI(14)', 'RSI(2)', 'RSI(2)+SMA', 'Bollinger'][i], xTicks: SR.map((_, i) => i),
        panels: [{label: 'Šarpov racio', fmt: v => fx(v, 1),
          bars: [{values: SR.map(k => r.all[k].sharpe), color: (v, i) => SR[i] === p.rule ? C.gold : SR[i] === 'bh' ? C.muted : C.green}],
          hlines: [{y: r.bh.sharpe, color: C.muted, label: 'Kupi i drži'}]}],
        hover: {title: i => RULE_NAMES[SR[i]], rows: i => [{label: 'Šarpov racio', value: fx(r.all[SR[i]].sharpe, 2), color: C.green}, {label: 'Godišnji prinos', value: pc(r.all[SR[i]].god, 1), color: C.green}, {label: 'p naspram Kupi i drži', value: SR[i] === 'bh' ? '·' : pp(r.all[SR[i]].p), color: C.gold}]}});
    },
    legend: (p, r, C) => [['Istaknuto pravilo', C.gold], ['Ostala pravila', C.green], ['Kupi i drži', C.muted]],
    readout: (p, r) => {
      const s = r.sel;
      return [['Godišnji prinos', pc(s.god, 1)], ['Volatilnost', pc(s.vol, 1)], ['Šarpov racio', fx(s.sharpe, 2), s.sharpe >= r.bh.sharpe ? 'dobar' : 'los'],
        ['Najveći pad', pc(s.pad, 1)], ['Kalmarov racio', fx(s.god / -s.pad, 2)], ['Dana u tržištu', pc(s.ulozeno, 1)], ['Promena godišnje', fx(s.promene, 1)],
        ['Nalozi i uspešnost', `${s.nalozi} · ${pc(s.uspesnost, 0)}`], ['Profitni faktor', s.pf === null ? '·' : fx(s.pf, 2)],
        ['Razlika naspram Kupi i drži', pc(s.dif, 1) + ' god.'], ['t i p', `${fx(s.t, 2)} · ${pp(s.p)}`, s.p < 0.05 ? (s.dif < 0 ? 'los' : 'dobar') : '']];
    },
    explain(p, r) {
      const s = r.sel, b = r.bh, per = PERIODS[p.period][2], name = RULE_NAMES[p.rule];
      const out = [`${name} na ${per} ima Šarpov racio ${fx(s.sharpe, 2)} naspram ${fx(b.sharpe, 2)} kod Kupi i drži, uz godišnji prinos ${pc(s.god, 1)} prema ${pc(b.god, 1)} i najveći pad ${pc(s.pad, 1)} prema ${pc(b.pad, 1)}.`];
      out.push(`Prosečna dnevna razlika, preračunata na godinu, iznosi ${pc(s.dif, 1)}, a t-test daje t = ${fx(s.t, 2)} i p = ${pp(s.p)}, pa ${s.p < 0.05 ? (s.dif < 0 ? 'je pravilo na nivou od 5% značajno slabije od Kupi i drži' : 'je pravilo na nivou od 5% značajno bolje') : 'razlika nije značajna na nivou od 5%'}.`);
      const k = r.sig.length;
      out.push(`Od pet pravila ${k === 0 ? 'nijedno nema' : k === 1 ? 'jedno ima' : k + ' imaju'} p ispod 0,05${k ? ` i ${k === 1 ? 'njegova razlika je' : 'sve razlike su'} ${r.sig.every(x => r.all[x].dif < 0) ? 'negativne' : 'različitog znaka'}` : ''}. Kada se testira pet pravila, verovatnoća da bar jedno slučajno pređe prag od 0,05 iznosi 1 − 0,95⁵ ≈ 22,6%, pa Bonferonijeva korekcija spušta prag na 0,01, a ispod njega je ${r.bonf.length === 0 ? 'nijedno pravilo' : r.bonf.length === 1 ? 'jedno pravilo' : r.bonf.length + ' pravila'}.`);
      out.push(`Po Šarpovom raciju ovo pravilo je ${r.rTr}. od pet na treningu i ${r.rTe}. na testu${r.rTr === r.rTe ? ', pa je poredak ostao isti' : ', pa se poredak promenio sa promenom režima tržišta'}.`);
      return out;
    },
    predict: {
      q: 'Pre sledeće promene izaberite šta očekujete za Šarpov racio istaknutog pravila.',
      options: [['raste', 'Raste'], ['pada', 'Opada'], ['isto', 'Ostaje skoro isti']],
      outcome(p0, r0, p1, r1) {
        const d = r1.sel.sharpe - r0.sel.sharpe, id = Math.abs(d) < 0.02 ? 'isto' : d > 0 ? 'raste' : 'pada';
        return {id, text: `Šarpov racio promenio se sa ${fx(r0.sel.sharpe, 2)} na ${fx(r1.sel.sharpe, 2)}.`};
      }
    },
    table: (p, r) => ({
      head: ['Pravilo', 'God. prinos', 'Volatilnost', 'Sharpe', 'Najveći pad', 'Calmar', 'U tržištu', 'Promene/god.', 'Nalozi', 'PF', 't', 'p'],
      rows: SR.map(k => { const s = r.all[k]; return [RULE_NAMES[k], pc(s.god, 1), pc(s.vol, 1), fx(s.sharpe, 2), pc(s.pad, 1), fx(s.god / -s.pad, 2), pc(s.ulozeno, 1), fx(s.promene, 1), k === 'bh' ? '·' : String(s.nalozi), s.pf === null || k === 'bh' ? '·' : fx(s.pf, 2), s.t === null ? '·' : fx(s.t, 2), s.p === null ? '·' : pp(s.p)]; })
    }),
    code: {
      title: 't-test razlike prema Kupi i drži',
      lines: [
        ['razlika = prinos(poz)["SPY"] - r["SPY"]', 'Za svaki dan, prinos strategije posle troškova minus prinos SPY.'],
        ['stats.ttest_1samp(razlika, 0)', 'H0 kaže da je očekivana dnevna razlika nula. Test koristi t = d̄ / (s_d / √n) sa n − 1 stepeni slobode.'],
        ['', ''],
        ['TRENING = slice("2016", "2021")', 'Isti period za trening kao u vežbi sa optimizacijom.'],
        ['TEST = slice("2022", None)', 'Test počinje januarom 2022. i traje do kraja podataka.'],
        ['stats.ttest_1samp(razlika.loc[TEST], 0).pvalue', 'Ista provera samo na test periodu.']
      ],
      resultLabel: 'Rezultat u notebook-u na SPY, ceo period, trošak 0,1%',
      result: `                     prosečna dnevna razlika  p-vrednost
MACD > signal                        -0.0003      0.0871
MACD > 0                             -0.0002      0.1883
RSI 30/50                            -0.0005      0.0042
Bolindžer                            -0.0004      0.0107
RSI(2) + prosek 200                  -0.0005      0.0211`
    }
  };

  /* =========================================================
     Prikaz 4. RSI(2) po godinama, sa i bez filtera
     ========================================================= */
  const YEARS = Object.keys(D.godine.bh);
  const fig4 = {
    id: 'bt-godine', title: 'RSI(2) po godinama, sa filterom SMA(200) i bez njega', tag: 'izvedeni rezultati za SPY, trošak 0,1%', height: 300,
    params: [{k: 'y', label: 'Godina', type: 'range', min: +YEARS[0], max: +YEARS[YEARS.length - 1], step: 1, value: 2022, fmt: v => String(v)}],
    compute(p) {
      const y = String(p.y), g = D.godine;
      return {y, bh: g.bh[y], bez: g.rsi2[y], sa: g.rsi2t[y], nb: g.rsi2_nalozi[y] || 0, ns: g.rsi2t_nalozi[y] || 0, below: D.ispod200[y]};
    },
    draw(cv, r, p, {chart, C}) {
      const n = YEARS.length * 4, vals = k => Array.from({length: n}, (_, i) => i % 4 === ({bh: 0, rsi2: 1, rsi2t: 2})[k] ? D.godine[k][YEARS[Math.floor(i / 4)]] : NaN);
      const yi = YEARS.indexOf(r.y);
      chart(cv, {n, cat: true, height: 300, xTick: i => i % 4 === 1 ? (cv.clientWidth > 560 ? YEARS[Math.floor(i / 4)] : "'" + YEARS[Math.floor(i / 4)].slice(2)) : '', xTicks: YEARS.map((_, k) => k * 4 + 1),
        panels: [{label: 'Godišnji prinos', fmt: v => fx(v * 100, 0) + '%',
          spans: [{from: yi * 4 - 0.5, to: yi * 4 + 2.5, color: 'rgba(182,141,64,.18)'}],
          bars: [{values: vals('bh'), color: C.muted}, {values: vals('rsi2'), color: C.red}, {values: vals('rsi2t'), color: C.green}],
          hlines: [{y: 0, color: C.muted, dash: []}]}],
        hover: {title: i => YEARS[Math.floor(i / 4)], rows: i => { const y = YEARS[Math.floor(i / 4)]; return [
          {label: 'Kupi i drži', value: pc(D.godine.bh[y], 1), color: C.muted},
          {label: 'RSI(2) bez filtera', value: pc(D.godine.rsi2[y], 1), color: C.red},
          {label: 'RSI(2) uz SMA(200)', value: pc(D.godine.rsi2t[y], 1), color: C.green}]; }}});
    },
    legend: (p, r, C) => [['Kupi i drži', C.muted], ['RSI(2) bez filtera', C.red], ['RSI(2) uz SMA(200)', C.green]],
    readout: (p, r) => [['Kupi i drži', pc(r.bh, 1)], ['RSI(2) bez filtera', pc(r.bez, 1)], ['RSI(2) uz SMA(200)', pc(r.sa, 1)],
      ['Nalozi bez i sa filterom', `${r.nb} · ${r.ns}`], ['Dana ispod SMA(200)', `${r.below[0]} od ${r.below[1]}`]],
    explain(p, r) {
      const out = [`U ${r.y}. SPY je bio ispod SMA(200) ${r.below[0]} od ${r.below[1]} dana, pa je filter pustio ${r.ns} ${r.ns === 1 ? 'nalog' : r.ns >= 2 && r.ns <= 4 ? 'naloga' : 'naloga'}, a pravilo bez filtera otvorilo je ${r.nb}.`,
        `Bez filtera pravilo je donelo ${pc(r.bez, 1)}, sa filterom ${pc(r.sa, 1)}, a Kupi i drži ${pc(r.bh, 1)}.`];
      if (r.below[0] === 0) out.push('Kada cena nijednog dana nije ispod SMA(200), filter ne uklanja nijedan ulaz i oba pravila daju isti rezultat.');
      else if (r.below[0] > r.below[1] / 2) out.push('Kada je cena veći deo godine ispod dugog proseka, filter isključuje upravo kupovine posle oštrih padova, pa razlika zavisi od toga da li su se ti padovi brzo oporavljali.');
      else out.push(`Filter je uklonio ${r.nb - r.ns} ${r.nb - r.ns === 1 ? 'nalog' : 'naloga'}, a filter je promenio godišnji prinos za ${fx((r.sa - r.bez) * 100, 2)} procentnih poena.`);
      return out;
    },
    table: () => ({head: ['Godina', 'Kupi i drži', 'RSI(2) bez filtera', 'RSI(2) uz SMA(200)', 'Nalozi bez', 'Nalozi sa', 'Dana ispod SMA(200)'],
      rows: YEARS.map(y => [y, pc(D.godine.bh[y], 1), pc(D.godine.rsi2[y], 1), pc(D.godine.rsi2t[y], 1), String(D.godine.rsi2_nalozi[y] || 0), String(D.godine.rsi2t_nalozi[y] || 0), `${D.ispod200[y][0]} od ${D.ispod200[y][1]}`])})
  };

  /* =========================================================
     Prikaz 5. Isti nalozi, drugi redosled
     ========================================================= */
  const K0 = 100000;
  const usd = v => fx(Math.round(v), 0) + ' USD';
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // Veličine dobitaka i gubitaka su lognormalne oko zadatog proseka i ne zavise od semena.
  // Seme menja samo redosled, pa neto profit i profitni faktor ostaju isti.
  function sizes(k, mean, seed) {
    const r = rng(seed), out = [];
    for (let i = 0; i < k; i++) { const u = Math.max(1e-9, r()), v = r(); out.push(Math.exp(0.6 * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v))); }
    const m = out.reduce((a, b) => a + b, 0) / (k || 1);
    return out.map(x => Math.round(x / m * mean));
  }
  function tradeRun(n, p, W, L, seed) {
    const k = Math.round(p * n);
    const wins = sizes(k, W, 101), losses = sizes(n - k, L, 202).map(x => -x);
    const fixW = W * k - wins.reduce((a, b) => a + b, 0), fixL = -L * (n - k) - losses.reduce((a, b) => a + b, 0);
    if (k) wins[0] += fixW; if (n - k) losses[0] += fixL;
    const x = [...wins, ...losses], r = rng(seed * 7919);
    for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
    const eq = [K0], peak = [K0], dd = [0];
    x.forEach((v, i) => { const e = eq[i] + v; eq.push(e); peak.push(Math.max(peak[i], e)); dd.push(e / peak[i + 1] - 1); });
    let mdd = 0, mddUsd = 0, iTr = 0;
    dd.forEach((d, i) => { if (d < mdd) { mdd = d; iTr = i; } mddUsd = Math.max(mddUsd, peak[i] - eq[i]); });
    let iPk = iTr; while (iPk > 0 && eq[iPk] !== peak[iTr]) iPk--;
    const gp = x.filter(v => v > 0).reduce((a, b) => a + b, 0), gl = -x.filter(v => v < 0).reduce((a, b) => a + b, 0);
    let run = 0, streak = 0; x.forEach(v => { run = v < 0 ? run + 1 : 0; streak = Math.max(streak, run); });
    const mu = (gp - gl) / n, sd = Math.sqrt(x.reduce((a, v) => a + (v - mu) ** 2, 0) / (n - 1));
    const iMax = eq.indexOf(Math.max(...eq)), iMin = eq.indexOf(Math.min(...eq));
    return {x, eq, peak, dd, k, np: gp - gl, gp, gl, pf: gl ? gp / gl : Infinity, mdd, mddUsd, iPk, iTr, naive: eq[iMax] - eq[iMin], iMax, iMin,
      streak, t: mu / (sd / Math.sqrt(n)), E: p * W - (1 - p) * L, prag: L / (W + L), oporavak: mdd ? 1 / (1 + mdd) - 1 : 0};
  }

  const fig5 = {
    id: 'bt-nalozi', title: 'Isti nalozi, drugi redosled', tag: 'simulirani nalozi, početni kapital 100.000 USD', height: 320, strip: [0, 4, 9],
    params: [
      {k: 'n', label: 'Broj naloga', type: 'range', min: 10, max: 200, step: 10, value: 80, fmt: v => String(v)},
      {k: 'p', label: 'Uspešnost', type: 'range', min: 20, max: 90, step: 5, value: 45, fmt: v => v + '%'},
      {k: 'w', label: 'Prosečan dobitak', type: 'range', min: 250, max: 3000, step: 250, value: 1500, fmt: v => fx(v, 0) + ' USD'},
      {k: 'l', label: 'Prosečan gubitak', type: 'range', min: 250, max: 3000, step: 250, value: 1000, fmt: v => fx(v, 0) + ' USD'},
      {k: 'seed', label: 'Redosled naloga (seme)', type: 'range', min: 1, max: 30, step: 1, value: 9, fmt: v => String(v)}
    ],
    compute: p => tradeRun(p.n, p.p / 100, p.w, p.l, p.seed),
    draw(cv, r, p, {chart, C}) {
      const n = r.eq.length, step = n > 120 ? 40 : n > 60 ? 20 : 10;
      chart(cv, {n, height: 320, xTick: i => String(i), xTicks: Array.from({length: Math.floor((n - 1) / step) + 1}, (_, k) => k * step),
        panels: [
          {weight: 1.7, label: 'Stanje računa, USD', fmt: v => fx(v / 1000, 0) + 'k',
            spans: r.mdd < 0 ? [{from: r.iPk, to: r.iTr, color: 'rgba(168,64,47,.10)'}] : [],
            lines: [{values: r.peak, color: C.muted, width: 1.2, dash: [4, 4], noHover: true}, {values: r.eq, color: C.green, width: 2}],
            hlines: [{y: K0, color: C.muted, dash: [2, 3]}]},
          {weight: 1, max: 0, fmt: v => fx(v * 100, 0) + '%', lines: [{values: r.dd, color: C.red, width: 1.5}]}
        ],
        hover: {title: i => i ? 'Nalog ' + i : 'Početak', rows: i => [
          {label: 'Ishod naloga', value: i ? usd(r.x[i - 1]) : '·', color: r.x[i - 1] > 0 ? C.green : C.red},
          {label: 'Stanje', value: usd(r.eq[i]), color: C.green},
          {label: 'Prethodni vrh', value: usd(r.peak[i]), color: C.muted},
          {label: 'Pad od vrha', value: pc(r.dd[i], 1), color: C.red}]}});
    },
    legend: (p, r, C) => [['Stanje računa', C.green], ['Prethodni vrh', C.muted, true], ['Pad od vrha', C.red]],
    readout: (p, r) => [
      ['Neto profit', usd(r.np), r.np >= 0 ? 'dobar' : 'los'], ['Profitni faktor', Number.isFinite(r.pf) ? fx(r.pf, 2) : '·'],
      ['Uspešnost', pc(r.k / p.n, 0)], ['Očekivanje po nalogu', usd(r.E)],
      ['Najveći pad', pc(r.mdd, 1)], ['Najveći pad, USD', usd(r.mddUsd)], ['Max − min stanja (naivno)', usd(r.naive)],
      ['Faktor oporavka', r.mddUsd ? fx(r.np / r.mddUsd, 2) : '·'], ['Potreban oporavak', pc(r.oporavak, 1)],
      ['Najduži niz gubitaka', String(r.streak)], ['t-statistika proseka', fx(r.t, 2)]
    ],
    explain(p, r, p0, r0) {
      const out = [];
      const iznad = p.p / 100 > r.prag;
      out.push(`Uz uspešnost ${p.p}% i prosečan dobitak ${usd(p.w)} naspram gubitka ${usd(p.l)}, očekivanje je ${fx(p.p / 100, 2)} · ${fx(p.w, 0)} − ${fx(1 - p.p / 100, 2)} · ${fx(p.l, 0)} = ${usd(r.E)} po nalogu. Prag isplativosti je L / (W + L) = ${pc(r.prag, 1)}, pa je uspešnost ${iznad ? 'iznad praga' : p.p / 100 === r.prag ? 'tačno na pragu' : 'ispod praga'}.`);
      const dob = k => { const d = k % 10, s = k % 100; return d === 1 && s !== 11 ? 'je dobitan' : d >= 2 && d <= 4 && (s < 12 || s > 14) ? 'su dobitna' : 'je dobitno'; };
      let s2 = `Od ${p.n} naloga ${r.k} ${dob(r.k)}, neto profit je ${usd(r.np)}, a profitni faktor ${Number.isFinite(r.pf) ? fx(r.pf, 2) : 'nije definisan jer nema gubitaka'}.`;
      if (p0 && r0 && p0.seed !== p.seed && p0.n === p.n && p0.p === p.p && p0.w === p.w && p0.l === p.l) s2 += ` Promenili ste samo redosled, pa su neto profit i profitni faktor ostali isti, a najveći pad ${pc(r0.mdd, 1) === pc(r.mdd, 1) ? `je ostao ${pc(r.mdd, 1)}` : `se promenio sa ${pc(r0.mdd, 1)} na ${pc(r.mdd, 1)}`}.`;
      out.push(s2);
      if (r.mdd < 0) {
        let s3 = `Najveći pad od vrha je ${usd(r.mddUsd)}, odnosno ${pc(r.mdd, 1)}, ${r.iPk ? `od naloga ${r.iPk}` : 'od početnog kapitala'} do naloga ${r.iTr}, a za povratak na vrh potreban je rast od ${pc(r.oporavak, 1)}.`;
        if (r.iMin < r.iMax && r.naive > r.mddUsd + 0.5) s3 += ` Prosta razlika najvišeg i najnižeg stanja daje ${usd(r.naive)}, ali je najniže stanje (nalog ${r.iMin}) nastupilo pre najvišeg (nalog ${r.iMax}), pa ta razlika meri rast, a ne pad.`;
        out.push(s3);
      }
      out.push(p.n <= 30
        ? `Sa samo ${p.n} naloga t-statistika proseka je ${fx(r.t, 2)}, pa nekoliko naloga više ili manje znatno pomera profitni faktor. Pre zaključka proverite rezultat na više naloga.`
        : `Najduži niz gubitaka je ${r.streak}, a t-statistika prosečnog naloga ${fx(r.t, 2)}${Math.abs(r.t) < 2 ? ', pa prosek još ne možemo da odvojimo od nule' : ''}.`);
      return out;
    },
    predict: {
      q: 'Pre sledeće promene izaberite šta očekujete za najveći pad od vrha.',
      options: [['raste', 'Pad se produbljuje'], ['pada', 'Pad se smanjuje'], ['isto', 'Ostaje skoro isti']],
      outcome(p0, r0, p1, r1) {
        const d = r1.mdd - r0.mdd, id = Math.abs(d) < 0.002 ? 'isto' : d < 0 ? 'raste' : 'pada';
        return {id, text: `Najveći pad promenio se sa ${pc(r0.mdd, 1)} na ${pc(r1.mdd, 1)}.`};
      }
    },
    table: (p, r) => ({head: ['Nalog', 'Ishod', 'Stanje', 'Prethodni vrh', 'Pad od vrha'],
      rows: r.x.map((v, i) => ['Nalog ' + (i + 1), usd(v), usd(r.eq[i + 1]), usd(r.peak[i + 1]), pc(r.dd[i + 1], 2)])}),
    code: {
      title: 'Pad od vrha i očekivanje u pandas-u',
      lines: [
        ['ishodi = pd.Series(nalozi)', 'Dobitak ili gubitak svakog naloga u USD, hronološkim redom.'],
        ['stanje = 100_000 + ishodi.cumsum()', 'Stanje računa posle svakog naloga.'],
        ['vrh = stanje.cummax().clip(lower=100_000)', 'Najveće stanje do tog naloga. Početni kapital je prvi vrh.'],
        ['pad = stanje / vrh - 1', 'Pad od prethodnog vrha, nula na svakom novom vrhu.'],
        ['mdd = pad.min()', 'Najveći pad je najdublja tačka donjeg grafikona.'],
        ['pf = ishodi[ishodi > 0].sum() / -ishodi[ishodi < 0].sum()', 'Profitni faktor ne zavisi od redosleda naloga.'],
        ['E = p * W - (1 - p) * L', 'Očekivanje po nalogu. Pozitivno je kada je p > L / (W + L).']
      ],
      todo: {line: 2, placeholder: 'vrh = stanje.____  # TODO(ti): najveće stanje do svakog naloga, uz početni kapital kao prvi vrh',
        hint: 'Potreban je kumulativni maksimum serije. Pošto stanje počinje posle prvog naloga, ograničite ga odozdo početnim kapitalom.'}
    }
  };

  /* =========================================================
     Pitanja
     ========================================================= */
  const bs = D.bezShift, g = D.m;
  const qA = [
    {q: `U kodu izostavite shift(1) i ponovo pokrenete test na SPY uz trošak 0,1%. MACD > signal tada pokazuje ${pc(bs.macd[0], 1)} godišnje umesto ${pc(get('macd', '0.001', 'ceo').god, 1)}, a RSI(2) bez filtera ${pc(bs.rsi2[0], 1)} umesto ${pc(get('rsi2', '0.001', 'ceo').god, 1)}. Zašto ista greška deluje u suprotnim smerovima?`,
      concepts: ['shift-lookahead'],
      options: [
        {t: 'Bez pomeranja pozicija dobija prinos dana čije je zatvaranje proizvelo signal. MACD ulazi posle rasta pa dobija taj rast, a RSI(2) ulazi posle pada pa dobija taj pad i izlazi na dan oporavka koji onda propušta.', ok: true,
          why: 'Smer greške zavisi od toga da li pravilo prati trend ili kupuje posle pada. Oba broja bez pomeranja su neostvariva, jer koriste cenu zatvaranja pre nego što je bila poznata.'},
        {t: 'Bez shift(1) trošak se obračunava dva puta, pa pravila sa više naloga gube više.', ok: false,
          why: 'Broj promena pozicije ne zavisi od pomeranja, jer se ceo niz samo pomera za jedan dan. MACD i RSI(2) imaju skoro isti broj promena, 21,4 i 21,8 godišnje, pa troškovi ne mogu da objasne suprotan smer.'},
        {t: 'MACD zaista predviđa cenu, pa mu shift(1) samo smanjuje prednost, dok RSI(2) nema nikakvu informaciju.', ok: false,
          why: `Sa pomeranjem MACD donosi ${pc(get('macd', '0.001', 'ceo').god, 1)} godišnje, manje od ${pc(get('bh', '0.001', 'ceo').god, 1)} kod Kupi i drži, pa rezultat bez pomeranja ne govori ništa o stvarnoj moći predviđanja.`}
      ]},
    {q: `Pri trošku od 0,1% RSI(14) 30/50 menja poziciju ${fx(get('rsi14', '0.001', 'ceo').promene, 1)} puta godišnje, a RSI(2) uz SMA(200) ${fx(get('rsi2t', '0.001', 'ceo').promene, 1)} puta. Koliko otprilike godišnjeg prinosa svako pravilo gubi kada trošak poraste sa 0 na 0,5%?`,
      concepts: ['troskovi'],
      options: [
        {t: `Oko ${fx((get('rsi14', '0', 'ceo').god - get('rsi14', '0.005', 'ceo').god) * 100, 1)} procentnih poena kod RSI(14) i oko ${fx((get('rsi2t', '0', 'ceo').god - get('rsi2t', '0.005', 'ceo').god) * 100, 1)} kod RSI(2) uz SMA(200), jer je gubitak približno broj promena godišnje puta trošak.`, ok: true,
          why: `Procena ${fx(get('rsi14', '0.001', 'ceo').promene, 1)} · 0,5% i ${fx(get('rsi2t', '0.001', 'ceo').promene, 1)} · 0,5% daje skoro iste brojeve kao test. Kod RSI(2) uz SMA(200) godišnji prinos pada sa ${pc(get('rsi2t', '0', 'ceo').god, 1)} na ${pc(get('rsi2t', '0.005', 'ceo').god, 1)}.`},
        {t: 'Isto kod oba pravila, jer trošak zavisi samo od veličine pozicije, a ona je kod oba pravila jedna jedinica.', ok: false,
          why: 'Trošak se plaća na svaku promenu pozicije, pa ukupan gubitak raste sa brojem promena, a ne sa veličinom jedne pozicije.'},
        {t: 'Više kod RSI(14), jer je to pravilo kraće u tržištu, pa svaki nalog nosi veći deo troška.', ok: false,
          why: 'Dužina boravka u tržištu ne ulazi u obračun troška. RSI(14) ima najmanje promena od svih pravila, pa gubi najmanje.'}
      ]},
    {q: `Pravila RSI(14) 30/50 i RSI(2) uz SMA(200) su u tržištu između ${pc(get('rsi14', '0.001', 'ceo').ulozeno, 0)} i ${pc(get('rsi2t', '0.001', 'ceo').ulozeno, 0)} dana. Koja pretpostavka iz notebook-a najviše potcenjuje njihov rezultat u 2023. i 2024. godini?`,
      concepts: ['rf-kamata'],
      options: [
        {t: 'Novac van tržišta ne donosi kamatu, iako su kratkoročne kamatne stope u SAD tada bile oko 5% godišnje.', ok: true,
          why: 'Pravilo koje je 90% vremena van tržišta u stvarnosti drži novac u kratkoročnim državnim zapisima. U periodu sa kamatom od oko 5% to bi pravilima koja su retko u tržištu dodalo nekoliko procentnih poena godišnje, a Kupi i drži ništa.'},
        {t: 'Cene su prilagođene za dividende, pa strategija dobija dividende i dok je van tržišta.', ok: false,
          why: 'Sa auto_adjust=True dividenda je ugrađena u dnevni prinos, a strategija dobija dnevni prinos samo dok je u poziciji. Dividende zato idu u korist Kupi i drži, a ne pravila.'},
        {t: 'Trošak od 0,1% obračunava se i u danima kada je pravilo van tržišta.', ok: false,
          why: 'Izraz trosak · |Δpoz| je različit od nule samo na dan promene pozicije, pa dani van tržišta ne nose nikakav trošak.'}
      ]}
  ];
  const rd = D.raspodela, N22 = D.nalozi2022.rsi2t.lista;
  const qB = [
    {q: `Često se tvrdi da filter SMA(200) štiti pravilo RSI(2) u godinama pada. U 2022. SPY je bio ispod SMA(200) ${D.ispod200['2022'][0]} od ${D.ispod200['2022'][1]} dana i izgubio je ${pc(-D.godine.bh['2022'], 1)}. Pravilo bez filtera otvorilo je ${D.godine.rsi2_nalozi['2022']} naloga i zaradilo ${pc(D.godine.rsi2['2022'], 1)}, a pravilo sa filterom otvorilo je ${D.godine.rsi2t_nalozi['2022']} naloga i izgubilo ${pc(-D.godine.rsi2t['2022'], 1)}. Šta ovi brojevi pokazuju?`,
      concepts: ['filter-trenda'],
      options: [
        {t: `Filter je smanjio izloženost, ali nije zaštitio rezultat. Isključio je skoro sve ulaze, pa i kratke odskoke posle oštrih padova od kojih pravilo bez filtera živi. Od dva naloga koja je pustio, oba u januaru, jedan je doneo ${pc(N22[0][2], 2)}, a drugi ${pc(N22[1][2], 2)}.`, ok: true,
          why: `Pravilo bez filtera bilo je u poziciji ${pc(D.udeo2022.rsi2, 1)} dana, a sa filterom ${pc(D.udeo2022.rsi2t, 1)}. Manje dana u tržištu znači manji rizik, ali u 2022. bez filtera je ${D.nalozi2022.rsi2.dobitnih} od ${D.nalozi2022.rsi2.n} naloga bilo dobitno, pa je filter odsekao upravo dobitne kupovine posle padova.`},
        {t: 'Filter je zaštitio kapital, jer je gubitak sa filterom manji od gubitka SPY.', ok: false,
          why: `Poređenje sa SPY ovde ne odgovara na pitanje o filteru. Isto pravilo bez filtera završilo je godinu sa dobitkom od ${pc(D.godine.rsi2['2022'], 1)}, pa je filter rezultat pogoršao za ${fx((D.godine.rsi2['2022'] - D.godine.rsi2t['2022']) * 100, 1)} procentnih poena.`},
        {t: 'Razliku prave troškovi, jer je pravilo sa filterom imalo više promena pozicije.', ok: false,
          why: `Filter je smanjio broj naloga sa ${D.godine.rsi2_nalozi['2022']} na ${D.godine.rsi2t_nalozi['2022']}, pa su troškovi sa filterom bili manji, a ne veći.`}
      ]},
    {q: 'Kako uvođenje filtera SMA(200) menja raspodelu dnevnih prinosa u danima kada je RSI(2) u poziciji?',
      concepts: ['filter-trenda', 'raspodela-prinosa'],
      options: [
        {t: `Repovi postaju tanji. Višak spljoštenosti pada sa ${fx(rd.rsi2.kurt, 1)} na ${fx(rd.rsi2t.kurt, 1)}, a najgori dan sa ${pc(rd.rsi2.min, 1)} na ${pc(rd.rsi2t.min, 1)}, jer filter isključuje ulaze u silaznom trendu, kada su veliki padovi najčešći.`, ok: true,
          why: `Standardna devijacija dnevnog prinosa u poziciji pada sa ${pc(rd.rsi2.sd, 2)} na ${pc(rd.rsi2t.sd, 2)}, a sa njom i najveći pad celog pravila, sa ${pc(get('rsi2', '0.001', 'ceo').pad, 1)} na ${pc(get('rsi2t', '0.001', 'ceo').pad, 1)}.`},
        {t: 'Asimetrija postaje pozitivna, pa filter pretvara pravilo u strategiju sa retkim velikim dobicima.', ok: false,
          why: `Asimetrija ostaje skoro ista, ${fx(rd.rsi2.skew, 2)} bez filtera i ${fx(rd.rsi2t.skew, 2)} sa filterom. Menjaju se repovi, a ne nagib raspodele.`},
        {t: 'Filter udvostručuje prosečan dnevni prinos, a oblik raspodele ostaje isti.', ok: false,
          why: `Prosečan dnevni prinos u poziciji raste sa ${pc(rd.rsi2.mu, 3)} na ${pc(rd.rsi2t.mu, 3)}, za oko trećinu, a najveća promena je u repovima.`}
      ]},
    {q: `Na testu od 2022. RSI(14) 30/50 ima Šarpov racio ${fx(get('rsi14', '0.001', 'test').sharpe, 2)}, a Kupi i drži ${fx(get('bh', '0.001', 'test').sharpe, 2)}, dok t-test razlike daje p = ${pp(get('rsi14', '0.001', 'test').p)} uz negativnu prosečnu razliku. Šta sledi?`,
      concepts: ['sharpe', 'ttest'],
      options: [
        {t: `Viši Šarpov racio dolazi od male volatilnosti, jer je pravilo u tržištu samo ${pc(get('rsi14', '0.001', 'test').ulozeno, 1)} dana, a t-test o razlici prosečnih prinosa ne može ovu razliku da odvoji od slučaja.`, ok: true,
          why: `Godišnji prinos pravila je ${pc(get('rsi14', '0.001', 'test').god, 1)}, a Kupi i drži ${pc(get('bh', '0.001', 'test').god, 1)}. Šarpov racio meri prinos po jedinici rizika, a t-test samo prosečnu razliku, pa dva pokazatelja mogu da govore različito.`},
        {t: 'RSI(14) je dokazano bolji, jer ima viši Šarpov racio na periodu koji nije korišćen za izbor.', ok: false,
          why: `Na treningu isto pravilo ima Šarpov racio ${fx(get('rsi14', '0.001', 'trening').sharpe, 2)} i najslabije je od pet, pa jedan dobar test period od manje od tri godine ne dokazuje prednost.`},
        {t: `p = ${pp(get('rsi14', '0.001', 'test').p)} znači da je verovatnoća da je RSI(14) bolji od Kupi i drži oko ${fx(get('rsi14', '0.001', 'test').p * 100, 0)}%.`, ok: false,
          why: 'p-vrednost je verovatnoća da se pod nultom hipotezom dobije razlika bar ovolika kao izmerena. Ona nije verovatnoća da je neka hipoteza tačna.'}
      ]}
  ];

  /* =========================================================
     Tekst lekcije
     ========================================================= */
  const nb = get('macd', '0.001', 'ceo'), nbh = get('bh', '0.001', 'ceo');

  function renderA() {
    return `<div class="lk">
      <div class="lk-problem"><p>Na grafiku RSI(14) za SPY lako je pronaći trenutke kada je indikator pao ispod 30, a cena se zatim oporavila. Taj utisak ipak ne odgovara na pravo pitanje, a to je da li pravilo „kupi ispod 30, prodaj iznad 50“ posle troškova donosi više od pukog držanja SPY.</p></div>
      <p>U lekciji o tehničkim indikatorima MACD, RSI i Bollinger trake posmatrali ste kao signale na grafiku, a u prethodnom delu ove lekcije ideju ste zapisali kao pravilo ulaza i izlaza. Sada isto pravilo pišemo u pandas-u i proveravamo ga na podacima. Da bi provera imala smisla, indikator mora da postane niz pozicija u kome svaki dan sadrži samo ono što je u trenutku odluke bilo poznato.</p>

      <h3>Od signala do pozicije</h3>
      <p>Neka je ${tex('c_t')} cena zatvaranja dana ${tex('t')}, a ${tex(R`r_t = c_t / c_{t-1} - 1`)} dnevni prost prinos. Pravilo daje dva logička niza, uslov ulaza ${tex('u_t')} i uslov izlaza ${tex('z_t')}, koji zavise samo od cena do dana ${tex('t')}. Stanje pozicije ${tex(R`s_t \in \{0, 1\}`)} određuje funkcija drzi.</p>
      ${tex(R`s_t = \begin{cases} 1, & u_t \\ 0, & \lnot u_t \wedge z_t \\ s_{t-1}, & \text{u ostalim danima} \end{cases} \qquad s_0 = 0`, true)}
      <p>U pandas-u se ovo dobija bez petlje. Izraz <code>ulaz.astype(float).where(ulaz | izlaz)</code> upisuje 1 na dan ulaza, 0 na dan izlaza i NaN u sve ostale dane, metoda <code>ffill()</code> prenosi poslednje poznato stanje unapred, a <code>fillna(0)</code> popunjava dane pre prvog signala. Kada su istog dana ispunjena oba uslova, prednost ima ulaz, jer <code>where</code> zadržava vrednost iz niza ulaz.</p>
      <p>Dnevni prinos ${tex('r_t')} zarađuje pozicija sa prethodnog zatvaranja, ${tex(R`p_t = s_{t-1}`)}, što u kodu radi <code>shift(1)</code>. Prinos strategije posle troškova je</p>
      ${tex(R`r^{s}_t = p_t\, r_t - c\,\lvert p_t - p_{t-1} \rvert`, true)}
      <p>gde je ${tex('c')} trošak po promeni pozicije, u vežbi 0,1%. Ova postavka podrazumeva da nalog izvršavate po ceni zatvaranja dana na kome je signal izračunat, što je u praksi približno moguće nalogom pred zatvaranje berze (market on close). Strožija varijanta izvršava nalog po otvaranju narednog dana.</p>

      <h4>Četiri pravila iz vežbe</h4>
      <ul>
        <li><strong>MACD &gt; signal.</strong> ${tex(R`m_t = \mathrm{EMA}_{12}(c)_t - \mathrm{EMA}_{26}(c)_t`)}, signalna linija je ${tex(R`\mathrm{EMA}_9(m)_t`)}, a pozicija je 1 dok je ${tex('m_t')} iznad signala. EMA se računa rekurzivno, ${tex(R`e_t = \alpha c_t + (1-\alpha) e_{t-1}`)} uz ${tex(R`\alpha = 2/(n+1)`)}, što je <code>ewm(span=n, adjust=False)</code>.</li>
        <li><strong>RSI(14) 30/50.</strong> ${tex(R`\mathrm{RSI}_t = 100 - \dfrac{100}{1 + G_t / L_t}`)}, gde su ${tex('G_t')} i ${tex('L_t')} Vajlderovi proseci rastova i padova sa ${tex(R`\alpha = 1/n`)}. Ulaz je ispod 30, izlaz iznad 50.</li>
        <li><strong>RSI(2) bez filtera.</strong> Ulaz kada je RSI(2) ispod 10, izlaz kada zatvaranje pređe SMA(5). Ovo je pravilo Larija Konorsa (Larry Connors) sa RSI(2). Indikator ConnorsRSI je nešto drugo, jer kombinuje tri komponente.</li>
        <li><strong>RSI(2) uz SMA(200).</strong> Isto pravilo, ali ulaz važi samo dok je zatvaranje iznad SMA(200).</li>
      </ul>

      <h4>Kada ovakav test važi, a kada pada</h4>
      <ul>
        <li>Signal mora biti poznat na zatvaranju. Bez <code>shift(1)</code> pozicija koristi cenu koja tada još nije postojala, a rezultat više ne opisuje nijednu ostvarivu strategiju.</li>
        <li>Trošak je isti za svaki nalog. Kod SPY i malog naloga to je razumna aproksimacija, a kod nelikvidne akcije trošak raste sa veličinom naloga.</li>
        <li>Cene su prilagođene za dividende (<code>auto_adjust=True</code>), pa ih Kupi i drži dobija u celosti, a pravilo samo dok je u poziciji.</li>
        <li>Novac van tržišta ne donosi kamatu, što potcenjuje pravila koja su retko u tržištu.</li>
      </ul>

      <h3>Funkcija drzi dan po dan</h3>
      <p>U prikazu ispod birate dane ulaza i izlaza i odmah vidite svaki međukorak. Probajte da uključite ulaz na dan kada je pozicija već otvorena, ili da isti dan označite i kao ulaz i kao izlaz, a zatim prebacite pomeranje na „Bez shift(1)“. Strategija sada donosi <span data-lk="bt-drzi.total" class="num"></span>.</p>
      ${figure(fig1)}

      <h3>Pravilo na seriji cena</h3>
      <p>Grafikon ispod radi na sintetičkoj seriji koja ima istu prosečnu vrednost, standardnu devijaciju, debele repove i negativnu autokorelaciju prvog reda kao dnevni prinosi SPY od januara 2016. do 29. novembra 2024. Dani su raspoređeni po istom kalendaru, pa podela na trening 2016-2021 i test od 2022. važi kao u notebook-u. Ako učitate sopstveni CSV sa SPY ili nekim drugim instrumentom, svi brojevi se računaju na vašim podacima.</p>
      ${figure(fig2)}

      <h3>Tumačenje i zamke</h3>
      <div class="lk-zamka"><p><strong>Podatak iz budućnosti.</strong> Bez <code>shift(1)</code> MACD &gt; signal na SPY daje ${pc(bs.macd[0], 1)} godišnje i Šarpov racio ${fx(bs.macd[1], 2)}, a RSI(2) bez filtera ${pc(bs.rsi2[0], 1)}. Oba broja su neostvariva i suprotnog su znaka, pa vas ova greška može zavarati i optimizmom i pesimizmom.</p></div>
      <div class="lk-zamka"><p><strong>Troškovi su linearni u broju promena.</strong> Gubitak godišnjeg prinosa približno je jednak proizvodu broja promena pozicije godišnje i troška po promeni. Pravilo sa 20 promena godišnje gubi oko 2 procentna poena za svakih 0,1% troška.</p></div>
      <div class="lk-zamka"><p><strong>Sintetička serija nije SPY.</strong> Ona ima iste prve momente i debele repove, ali ne i iste tržišne događaje. Služi da vidite mehanizam pravila, a brojeve za SPY čitate u sledećem delu, iz izvedenih rezultata vežbe.</p></div>

      <h3>Proverite zaključivanje</h3>
      ${questions('bt-a', qA)}
    </div>`;
  }

  function renderB() {
    return `<div class="lk">
      <div class="lk-problem"><p>Na SPY od januara 2016. do 29. novembra 2024. pravilo MACD &gt; signal donosi ${pc(nb.god, 1)} godišnje, a Kupi i drži ${pc(nbh.god, 1)}. Najveći pad MACD pravila je ${pc(nb.pad, 1)}, upola manji od ${pc(nbh.pad, 1)}. Koje pravilo je bolje i da li razlika uopšte postoji ili je posledica slučaja?</p></div>
      <p>U prethodnom delu dobili ste niz dnevnih prinosa strategije ${tex(R`r^{s}_t`)}. Iz njega se računaju svi pokazatelji uspešnosti, a za svaki od njih važno je znati šta tačno meri i šta propušta.</p>

      <h3>Pokazatelji</h3>
      <p>Neka je ${tex(R`V_t = \prod_{\tau \le t} (1 + r^{s}_\tau)`)} vrednost jedne uložene jedinice i ${tex('n')} broj dana. Notebook koristi 252 dana trgovanja u godini.</p>
      ${tex(R`\text{godišnji prinos} = V_n^{252/n} - 1 \qquad \sigma_{\text{god}} = s\,\sqrt{252} \qquad \text{Sharpe} = \frac{\bar r^{s}}{s}\,\sqrt{252}`, true)}
      <p>Šarpov racio (Sharpe ratio) u vežbi računamo uz bezrizičnu stopu nula, pa je to prosečan prinos po jedinici volatilnosti. Najveći pad (maximum drawdown) meri najdublji pad vrednosti ispod prethodnog vrha.</p>
      ${tex(R`\mathrm{MDD} = \min_t \left( \frac{V_t}{\max_{\tau \le t} V_\tau} - 1 \right)`, true)}
      <p>Za pojedinačne naloge, odnosno za nizove uzastopnih dana u poziciji, računamo uspešnost kao udeo dobitnih naloga i profitni faktor (profit factor) kao odnos zbira dobitaka i apsolutnog zbira gubitaka. Broj promena pozicije godišnje je ${tex(R`\sum_t \lvert p_t - p_{t-1} \rvert / (n/252)`)}, a udeo dana u tržištu je prosek pozicije.</p>
      ${tex(R`\mathrm{PF} = \frac{\sum_{k:\,R_k>0} R_k}{\left\lvert \sum_{k:\,R_k \le 0} R_k \right\rvert}`, true)}
      <p>Najveći pad se meri hronološki, od vrha do kasnijeg dna. Prosta razlika najvećeg i najmanjeg stanja nije isto, jer kada je najmanje stanje nastupilo pre najvećeg, ta razlika meri rast. Pad od ${tex('D')} zahteva rast od ${tex(R`1/(1-D) - 1`)} samo za povratak na prethodni vrh, pa pad SPY od ${pc(D.padBH.pad, 1)} u martu 2020. traži rast od ${pc(1 / (1 + D.padBH.pad) - 1, 1)}. Zato se prinos često stavlja u odnos sa padom, kao Kalmarov racio (Calmar ratio) godišnjeg prinosa i apsolutnog najvećeg pada, ili kao faktor oporavka, odnos neto profita i najvećeg pada u novcu.</p>
      ${tex(R`\text{Calmar} = \frac{\text{godišnji prinos}}{\lvert \mathrm{MDD} \rvert} \qquad \mathrm{RF} = \frac{\text{neto profit}}{\mathrm{MDD}_{\text{USD}}}`, true)}
      <p>Uspešnost sama ne govori da li je pravilo isplativo. Ako je ${tex('p')} uspešnost, ${tex(R`\bar W`)} prosečan dobitak i ${tex(R`\bar L`)} prosečan gubitak, očekivani ishod jednog naloga je</p>
      ${tex(R`E = p\,\bar W - (1-p)\,\bar L, \qquad E > 0 \iff p > \frac{\bar L}{\bar W + \bar L}`, true)}

      <h4>Da li je razlika stvarna</h4>
      <p>Za svaki dan posmatramo razliku ${tex(R`d_t = r^{s}_t - r_t`)} i testiramo nultu hipotezu da je njena očekivana vrednost nula. Funkcija <code>stats.ttest_1samp(d, 0)</code> računa</p>
      ${tex(R`t = \frac{\bar d}{s_d / \sqrt{n}}, \qquad df = n - 1`, true)}
      <p>Test pretpostavlja da su dnevne razlike približno nezavisne i iz iste raspodele. Pozicija traje više dana i volatilnost se grupiše, pa je standardna greška u praksi potcenjena, a robusnije varijante su Newey-West standardna greška ili blok bootstrap. Test poredi prosečne prinose, a ne Šarpov racio, pa pravilo sa manjom volatilnošću može imati viši Šarpov racio i istovremeno negativnu prosečnu razliku.</p>
      <p>Kada isto pitanje postavimo za ${tex('m')} pravila, verovatnoća bar jednog lažnog nalaza na nivou ${tex(R`\alpha`)} raste na ${tex(R`1 - (1-\alpha)^m`)}, što je za pet pravila i ${tex(R`\alpha = 0{,}05`)} oko 22,6%. Bonferonijeva korekcija zato traži ${tex(R`p < \alpha / m`)}, odnosno 0,01.</p>

      <h3>Šest pravila na SPY</h3>
      <p>Brojevi u ovom prikazu izračunati su istim kodom kao u notebook-u, na SPY sa cenama prilagođenim za dividende, od 4. januara 2016. do 29. novembra 2024. Trening obuhvata 2016-2021 (1.508 dana), a test 2022-2024 (732 dana). Na sajtu su samo izvedeni pokazatelji, a sirove cene možete preuzeti sami i učitati ih u prethodni prikaz.</p>
      ${figure(fig3)}

      <h3>Filter trenda po godinama</h3>
      <p>Isto pravilo RSI(2) sa filterom SMA(200) i bez njega daje vrlo različite godine. Pomerajte godinu i pratite koliko je dana cena bila ispod dugog proseka.</p>
      ${figure(fig4)}

      <h3>Isti nalozi, drugi redosled</h3>
      <p>Pokazatelji iz tabele iznad računaju se iz istih naloga, ali ne reaguju isto na njihov redosled. Prikaz ispod pravi niz naloga sa zadatom uspešnošću i prosečnim dobitkom i gubitkom. Seme menja samo redosled, pa pratite šta ostaje isto, a šta se menja. Trenutno je neto profit <span data-lk="bt-nalozi.np" class="num"></span>, a najveći pad <span data-lk="bt-nalozi.mdd" class="num"></span>.</p>
      ${figure(fig5)}

      <h3>Tumačenje i zamke</h3>
      <div class="lk-zamka"><p><strong>Viši Šarpov racio nije isto što i veći prinos.</strong> Pravilo koje je u tržištu 5% dana ima malu volatilnost, pa i skroman prinos daje visok Šarpov racio. Za ulagača koji ne može da uloži više kapitala, odnosno ne koristi polugu, viši Šarpov racio ne znači i više novca na kraju.</p></div>
      <div class="lk-zamka"><p><strong>Višestruko testiranje (multiple testing).</strong> Kada isprobate pet pravila i izdvojite ono sa najboljim p, prag od 0,05 više ne važi. Prijavite koliko pravila ste ispitali i koristite korigovan prag.</p></div>
      <div class="lk-zamka"><p><strong>Visoka uspešnost uz gubitak.</strong> Pravilo koje dobija 80% naloga, sa prosečnim dobitkom od 50 USD i prosečnim gubitkom od 250 USD, ima očekivanje 0,8 · 50 − 0,2 · 250 = −10 USD po nalogu i profitni faktor 0,8. Pri takvom odnosu dobitka i gubitka uspešnost mora biti iznad 250 / 300 ≈ 83,3%. Obrnuto, pravilo praćenja trenda sa uspešnošću od 35% i dobicima tri puta većim od gubitaka ima pozitivno očekivanje.</p></div>
      <div class="lk-zamka"><p><strong>Najveći pad je slučajna veličina.</strong> Isti nalozi u drugom redosledu daju isti neto profit i profitni faktor, ali drugi najveći pad i drugi najduži niz gubitaka. Jedna istorijska putanja zato ne pokazuje koliki pad treba očekivati ubuduće.</p></div>
      <div class="lk-zamka"><p><strong>Mali broj naloga.</strong> Profitni faktor 4 na pet naloga menja se drastično sa ishodom jednog naloga. Uz svaki zbirni pokazatelj navedite broj naloga. RSI(14) 30/50 na celom periodu ima samo ${get('rsi14', '0.001', 'ceo').nalozi} naloga.</p></div>
      <div class="lk-zamka"><p><strong>Pet pravila nije pet nezavisnih ideja.</strong> Dnevni prinosi RSI(14) 30/50 i Bollinger pravila imaju korelaciju ${fx(D.korelacija.r[2][5], 2)}, jer oba kupuju posle pada ispod proseka, dok MACD &gt; signal i RSI(2) bez filtera imaju korelaciju ${fx(D.korelacija.r[1][3], 2)}. Kombinacija pravila sa visokom korelacijom ne donosi diversifikaciju.</p></div>
      <div class="lk-zamka"><p><strong>Režim tržišta.</strong> RSI(14) 30/50 je po Šarpovom raciju najslabiji na treningu, a najbolji na testu. Poredak pravila na jednom periodu zato nije dokaz da će isti poredak važiti i na sledećem.</p></div>

      <h3>Proverite zaključivanje</h3>
      ${questions('bt-b', qB)}
      ${renderSveska(11)}
    </div>`;
  }

  function bindSection(which) {
    const ids = which === 'a' ? ['bt-drzi', 'bt-pravilo'] : ['bt-spy', 'bt-godine', 'bt-nalozi'];
    const cleanups = ids.map(id => bind(id));
    bindQuestions(document.getElementById('sadrzaj'));
    renderTex(document.getElementById('sadrzaj'));
    return () => cleanups.forEach(c => c && c());
  }

  // vrednost u tekstu iznad prvog prikaza
  const origCompute = fig1.compute;
  fig1.compute = (p, st) => { const r = origCompute(p, st); r.inline = {total: pc(r.cur.total, 2)}; return r; };

  const origCompute5 = fig5.compute;
  fig5.compute = p => { const r = origCompute5(p); r.inline = {np: usd(r.np), mdd: pc(r.mdd, 1)}; return r; };

  window.lekcijaBacktest = {
    a: {render: renderA, bind: () => bindSection('a')},
    b: {render: renderB, bind: () => bindSection('b')},
    specs: {fig1, fig2, fig3, fig4, fig5}, qA, qB, toyRun, tradeRun
  };
})();
