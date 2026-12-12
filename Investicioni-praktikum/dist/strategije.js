/* Dve porodice implementacija, namerno razdvojene.
   1) rsiWilder, drziIzlaz, sma i ručno računata standardna devijacija sa deljenjem sa n prate sveske DOS_strategije i
      DOS_optimizacija. Koriste ih samo lekcije o strategijama i optimizaciji. Prvi prosek RSI je prost, a izlaz ima prednost.
   2) rsi (eksponencijalni prosek od prve promene), rstd (deljenje sa n − 1), drzi (prednost ulaza) i run (aditivni trošak)
      prate starije sveske za lekciju o testiranju. Koristi ih samo ta lekcija, pa se njeni brojevi malo razlikuju od brojeva
      u lekcijama o strategijama.
   Pravila iz vežbe sa tehničkim indikatorima, prevedena iz pandas koda u JS.
   Svaka funkcija prati istoimeni korak iz notebook-a, uključujući ewm(adjust=False),
   rolling().std() sa ddof = 1 i pomeranje pozicije za jedan dan. */
(function (root) {
  const NaN_ = Number.NaN;

  // ewm(span|alpha, adjust=False): prva definisana vrednost je početak, NaN se preskače
  function ewm(xs, alpha) {
    const out = new Array(xs.length).fill(NaN_);
    let prev = null;
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i];
      if (!Number.isFinite(x)) { if (prev !== null) out[i] = prev; continue; }
      prev = prev === null ? x : alpha * x + (1 - alpha) * prev;
      out[i] = prev;
    }
    return out;
  }
  const ewmSpan = (xs, span) => ewm(xs, 2 / (span + 1));

  function rolling(xs, n, fn) {
    const out = new Array(xs.length).fill(NaN_);
    for (let i = n - 1; i < xs.length; i++) out[i] = fn(xs.slice(i - n + 1, i + 1));
    return out;
  }
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  function sd(a) { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); }
  function sma(xs, n) {
    const out = new Array(xs.length).fill(NaN_); let s = 0;
    for (let i = 0; i < xs.length; i++) { s += xs[i]; if (i >= n) s -= xs[i - n]; if (i >= n - 1) out[i] = s / n; }
    return out;
  }
  const rstd = (xs, n) => rolling(xs, n, sd);

  function rsi(close, n = 14) {
    const ch = close.map((c, i) => i ? c - close[i - 1] : NaN_);
    const up = ch.map(x => Number.isFinite(x) ? Math.max(x, 0) : NaN_);
    const dn = ch.map(x => Number.isFinite(x) ? -Math.min(x, 0) : NaN_);
    const au = ewm(up, 1 / n), ad = ewm(dn, 1 / n);
    return au.map((u, i) => Number.isFinite(u) ? 100 - 100 / (1 + u / ad[i]) : NaN_);
  }

  // Wilderov RSI kao u sveskama: prvi prosek je prost prosek prvih n promena, svaki naredni je rekurzivan
  function rsiWilder(close, n = 14) {
    const up = close.map((c, i) => i ? Math.max(c - close[i - 1], 0) : NaN_), dn = close.map((c, i) => i ? Math.max(close[i - 1] - c, 0) : NaN_);
    const izravnaj = x => {
      const out = new Array(x.length).fill(NaN_);
      if (x.length <= n) return out;
      out[n] = mean(x.slice(1, n + 1));
      for (let i = n + 1; i < x.length; i++) out[i] = (out[i - 1] * (n - 1) + x[i]) / n;
      return out;
    };
    const U = izravnaj(up), D = izravnaj(dn);
    return U.map((u, i) => !Number.isFinite(u) ? NaN_ : (u === 0 && D[i] === 0) ? 50 : 100 * u / (u + D[i]));
  }

  // drziIzlaz(ulaz, izlaz): kao drzi, ali ako su istog dana ispunjena oba uslova, prednost ima izlaz
  function drziIzlaz(ulaz, izlaz) {
    const out = []; let s = 0;
    for (let i = 0; i < ulaz.length; i++) {
      if (izlaz[i]) s = 0; else if (ulaz[i]) s = 1;
      out.push(s);
    }
    return out;
  }

  // drzi(ulaz, izlaz): 1 na dan ulaza, 0 na dan izlaza, između se prenosi prethodno stanje
  function drzi(ulaz, izlaz) {
    const out = []; let s = 0;
    for (let i = 0; i < ulaz.length; i++) {
      if (ulaz[i]) s = 1; else if (izlaz[i]) s = 0;
      out.push(s);
    }
    return out;
  }
  const shift1 = a => [NaN_, ...a.slice(0, -1)];

  const RULES = {
    macd: {name: 'MACD > signal', make(c, o) {
      const f = ewmSpan(c, o.fast ?? 12), s = ewmSpan(c, o.slow ?? 26);
      const m = f.map((x, i) => x - s[i]), sig = ewmSpan(m, o.sig ?? 9);
      return {pos: shift1(m.map((x, i) => x > sig[i] ? 1 : 0)), lines: {macd: m, signal: sig}};
    }},
    rsi14: {name: 'RSI(14) 30/50', make(c, o) {
      const r = rsi(c, 14), lo = o.lo ?? 30, hi = o.hi ?? 50;
      return {pos: shift1(drzi(r.map(x => x < lo), r.map(x => x > hi))), lines: {rsi: r}};
    }},
    rsi2: {name: 'RSI(2) bez filtera', make(c, o) {
      const r = rsi(c, 2), p5 = sma(c, 5), t = o.prag ?? 10;
      return {pos: shift1(drzi(r.map(x => x < t), c.map((x, i) => x > p5[i]))), lines: {rsi: r}};
    }},
    rsi2t: {name: 'RSI(2) uz SMA(200)', make(c, o) {
      const r = rsi(c, 2), p5 = sma(c, 5), p200 = sma(c, 200), t = o.prag ?? 10;
      return {pos: shift1(drzi(r.map((x, i) => x < t && c[i] > p200[i]), c.map((x, i) => x > p5[i]))), lines: {rsi: r, sma200: p200}};
    }},
    bb: {name: 'Bolindžerove trake 20/2', make(c, o) {
      const n = o.n ?? 20, k = o.k ?? 2, m = sma(c, n), s = rstd(c, n);
      return {pos: shift1(drzi(c.map((x, i) => x < m[i] - k * s[i]), c.map((x, i) => x > m[i]))), lines: {mid: m}};
    }},
    bh: {name: 'Kupi i drži', make(c) { return {pos: c.map(() => 1), lines: {}}; }}
  };

  // prinos(poz, trosak): poz * r - trosak * |promena pozicije| na periodu od from do kraja
  function run(close, rule, opt = {}, from = 1, to = close.length) {
    const {pos, lines} = RULES[rule].make(close, opt);
    const cost = opt.cost ?? 0.001;
    const rs = [], ri = [], pz = [];
    for (let i = from; i < to; i++) {
      const r = close[i] / close[i - 1] - 1;
      const p = Number.isFinite(pos[i]) ? pos[i] : 0;
      const prev = i > from ? (Number.isFinite(pos[i - 1]) ? pos[i - 1] : 0) : p;
      rs.push(p * r - cost * Math.abs(p - prev)); ri.push(r); pz.push(p);
    }
    return {rs, r: ri, pos: pz, lines, rawPos: pos};
  }

  function metrics(rs, pos, bench) {
    const n = rs.length; let v = 1, peak = 1, dd = 0; const eq = [];
    for (const x of rs) { v *= 1 + x; peak = Math.max(peak, v); dd = Math.min(dd, v / peak - 1); eq.push(v); }
    const m = mean(rs), s = sd(rs);
    let changes = 0; for (let i = 1; i < pos.length; i++) changes += Math.abs(pos[i] - pos[i - 1]);
    const out = {
      god: v ** (252 / n) - 1, vol: s * Math.sqrt(252), sharpe: s > 0 ? m / s * Math.sqrt(252) : 0, pad: dd,
      ulozeno: mean(pos), promene: changes / (n / 252), n, eq
    };
    if (bench) {
      const d = rs.map((x, i) => x - bench[i]);
      const md = mean(d), sdd = sd(d), t = md / (sdd / Math.sqrt(n));
      out.dif = md * 252; out.t = t; out.p = 2 * (1 - tcdf(Math.abs(t), n - 1));
    }
    out.trades = trades(rs, pos);
    return out;
  }

  // pojedinačni nalozi: niz uzastopnih dana u poziciji, uz trošak ulaska i izlaska
  function trades(rs, pos) {
    const list = []; let cur = null;
    for (let i = 0; i < pos.length; i++) {
      if (pos[i] === 1) { if (!cur) cur = {from: i, v: 1}; cur.v *= 1 + rs[i]; }
      else if (cur) { cur.v *= 1 + rs[i]; list.push({from: cur.from, to: i, ret: cur.v - 1}); cur = null; }
    }
    if (cur) list.push({from: cur.from, to: pos.length - 1, ret: cur.v - 1, open: true});
    const wins = list.filter(t => t.ret > 0), loss = list.filter(t => t.ret <= 0);
    const gw = wins.reduce((s, t) => s + t.ret, 0), gl = -loss.reduce((s, t) => s + t.ret, 0);
    return {n: list.length, uspesnost: list.length ? wins.length / list.length : NaN_, pf: gl > 0 ? gw / gl : (gw > 0 ? Infinity : NaN_), list};
  }

  /* Studentova t raspodela preko regularizovane nepotpune beta funkcije */
  function lgamma(x) {
    const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    let y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t);
    let s = 1.000000000190015; for (const c of g) s += c / ++y;
    return -t + Math.log(2.5066282746310005 * s / x);
  }
  function betacf(a, b, x) {
    let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; let h = d;
    for (let m = 1; m <= 300; m++) {
      const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d;
      const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-14) break;
    }
    return h;
  }
  function ibeta(x, a, b) {
    if (x <= 0) return 0; if (x >= 1) return 1;
    const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
  }
  function tcdf(t, df) {
    const x = df / (df + t * t), p = 0.5 * ibeta(x, df / 2, 0.5);
    return t >= 0 ? 1 - p : p;
  }

  /* Sintetička serija kalibrisana na dnevne prinose SPY od 2016. do novembra 2024.
     GARCH(1,1) sa Studentovim inovacijama daje grupisanje volatilnosti i debele repove,
     a srednja vrednost i standardna devijacija se na kraju svode tačno na ciljne. */
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function normal(r) { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function businessDays(from, count) {
    const out = []; const d = new Date(from + 'T00:00:00Z');
    while (out.length < count) { const w = d.getUTCDay(); if (w && w < 6) out.push(d.toISOString().slice(0, 10)); d.setUTCDate(d.getUTCDate() + 1); }
    return out;
  }
  function synthetic(target, seed = 11) {
    const r = rng(seed), N = target.n, nu = 4;
    const omega = 2e-6, a = 0.14, b = 0.84;
    let h = omega / (1 - a - b), prev = 0; const raw = [];
    for (let i = 0; i < N; i++) {
      let chi = 0; for (let k = 0; k < nu; k++) chi += normal(r) ** 2;
      const z = normal(r) / Math.sqrt(chi / nu) / Math.sqrt(nu / (nu - 2));
      const e = Math.sqrt(h) * z;
      const x = target.phi * prev + e;
      raw.push(x); prev = x;
      h = omega + a * e * e + b * h;
    }
    const m = mean(raw), s = sd(raw);
    const ret = raw.map(x => (x - m) / s * target.sd + target.mu);
    const dates = businessDays(target.start, N + 1);
    const close = [100]; ret.forEach(x => close.push(close[close.length - 1] * (1 + x)));
    return {dates, close};
  }

  function moments(xs) {
    const m = mean(xs), s = sd(xs), n = xs.length;
    const m3 = xs.reduce((a, x) => a + (x - m) ** 3, 0) / n, m2 = xs.reduce((a, x) => a + (x - m) ** 2, 0) / n, m4 = xs.reduce((a, x) => a + (x - m) ** 4, 0) / n;
    let c = 0; for (let i = 1; i < n; i++) c += (xs[i] - m) * (xs[i - 1] - m);
    return {mu: m, sd: s, skew: m3 / m2 ** 1.5, kurt: m4 / m2 ** 2 - 3, acf1: c / (m2 * n)};
  }

  root.ipStrat = {ewm, ewmSpan, sma, rstd, rsi, rsiWilder, drzi, drziIzlaz, shift1, RULES, run, metrics, trades, tcdf, synthetic, moments, businessDays, mean, sd};
})(typeof window !== 'undefined' ? window : globalThis);
