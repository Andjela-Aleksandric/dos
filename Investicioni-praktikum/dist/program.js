/* Plan i program, lekcije po koracima i interaktivne simulacije.
   Sav kod je običan JavaScript bez spoljnih biblioteka. */

/* ---------- Pomoćne funkcije: slučajni brojevi, statistika ---------- */
function pgRng(seed) {
  let a = (seed >>> 0) || 1;
  return () => {
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function pgNormal(rng) {
  let u = 0;
  while (!u) u = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng());
}
const pgSum = xs => xs.reduce((a, b) => a + b, 0);
const pgMean = xs => xs.length ? pgSum(xs) / xs.length : NaN;
function pgStd(xs) {
  if (xs.length < 2) return NaN;
  const m = pgMean(xs);
  return Math.sqrt(pgSum(xs.map(x => (x - m) ** 2)) / (xs.length - 1));
}
function pgQuantile(xs, p) {
  const s = [...xs].sort((a, b) => a - b);
  if (!s.length) return NaN;
  const h = (s.length - 1) * p, lo = Math.floor(h);
  return s[lo] + (h - lo) * ((s[lo + 1] ?? s[lo]) - s[lo]);
}
const pgMedian = xs => pgQuantile(xs, 0.5);
function pgSkew(xs) {
  const m = pgMean(xs), n = xs.length;
  const m2 = pgSum(xs.map(x => (x - m) ** 2)) / n, m3 = pgSum(xs.map(x => (x - m) ** 3)) / n;
  return m3 / m2 ** 1.5;
}
function pgKurt(xs) {
  const m = pgMean(xs), n = xs.length;
  const m2 = pgSum(xs.map(x => (x - m) ** 2)) / n, m4 = pgSum(xs.map(x => (x - m) ** 4)) / n;
  return m4 / m2 ** 2 - 3;
}
function pgPearson(a, b) {
  const ma = pgMean(a), mb = pgMean(b);
  let sab = 0, saa = 0, sbb = 0;
  a.forEach((x, i) => { sab += (x - ma) * (b[i] - mb); saa += (x - ma) ** 2; sbb += (b[i] - mb) ** 2; });
  return sab / Math.sqrt(saa * sbb);
}
function pgRanks(xs) {
  const order = xs.map((x, i) => [x, i]).sort((p, q) => p[0] - q[0]);
  const r = new Array(xs.length);
  for (let i = 0; i < order.length;) {
    let j = i;
    while (j + 1 < order.length && order[j + 1][0] === order[i][0]) j++;
    for (let k = i; k <= j; k++) r[order[k][1]] = (i + j) / 2 + 1;
    i = j + 1;
  }
  return r;
}
const pgSpearman = (a, b) => pgPearson(pgRanks(a), pgRanks(b));
function pgSMA(xs, n) {
  return xs.map((_, i) => i + 1 < n ? null : pgMean(xs.slice(i - n + 1, i + 1)));
}
function pgEMA(xs, n) {
  const k = 2 / (n + 1); let e = null;
  return xs.map((x, i) => {
    if (i + 1 < n) return null;
    e = e === null ? pgMean(xs.slice(0, n)) : k * x + (1 - k) * e;
    return e;
  });
}
function pgMovingMedian(xs, n) {
  return xs.map((_, i) => i + 1 < n ? null : pgMedian(xs.slice(i - n + 1, i + 1)));
}
function pgAcf(xs, maxLag) {
  const m = pgMean(xs), d = pgSum(xs.map(x => (x - m) ** 2));
  return Array.from({length: maxLag + 1}, (_, k) => {
    let s = 0;
    for (let t = k; t < xs.length; t++) s += (xs[t] - m) * (xs[t - k] - m);
    return s / d;
  });
}
const pgFix = (v, d = 2) => Number.isFinite(v) ? num(Math.round(v * 10 ** d) / 10 ** d) : '-';
const pgPct = (v, d = 2) => Number.isFinite(v) ? pgFix(v * 100, d) + '%' : '-';

/* Simulirana serija sveća sličnih valutnom paru (cena oko 1,10, pip = 0,0001). */
function pgForexSeries(seed, n, opts = {}) {
  const rng = pgRng(seed);
  const vol = opts.vol ?? 0.0011, start = opts.start ?? 1.1;
  const rows = [];
  let price = start, drift = 0;
  for (let i = 0; i < n; i++) {
    if (i % 60 === 0) drift = (rng() - 0.5) * vol * 0.5;
    const o = price;
    let c = o + drift + pgNormal(rng) * vol;
    if (rng() < (opts.dojiRate ?? 0.07)) c = o + (rng() - 0.5) * 0.00004;
    const h = Math.max(o, c) + Math.abs(pgNormal(rng)) * vol * 0.55;
    const l = Math.min(o, c) - Math.abs(pgNormal(rng)) * vol * 0.55;
    const r5 = x => Math.round(x * 1e5) / 1e5;
    rows.push([r5(o), r5(h), r5(l), r5(c)]);
    price = r5(c) + (rng() < 0.15 ? pgNormal(rng) * vol * 0.15 : 0);
    price = Math.round(price * 1e5) / 1e5;
  }
  return rows;
}

/* ---------- Grafikoni na platnu ---------- */
const pgPalette = {grid:'#e4eaf0', axis:'#3d5566', up:'#0b9c7c', down:'#c0392b', a:'#0967a0', b:'#d9822b', c:'#8781bd', d:'#032943', soft:'rgba(9,103,160,.08)', gold:'#e0a23a'};

function pgSetup(canvas, height) {
  const w = canvas.clientWidth || canvas.parentElement?.clientWidth || 600;
  canvas.style.height = height + 'px';
  const r = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * r);
  canvas.height = Math.round(height * r);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, w, height);
  ctx.font = '11px system-ui, sans-serif';
  return {ctx, w, h: height};
}

/* cfg: {height, n, panels:[{weight, min, max, lines, candles, bars, hlines, bands, markers, zones, label, fmt}], shade:{from,to,label}, xLabel} */
function pgChart(canvas, cfg) {
  const {ctx, w, h} = pgSetup(canvas, cfg.height || 320);
  const left = 54, right = w - 12, n = cfg.n;
  const total = cfg.panels.reduce((a, p) => a + (p.weight || 1), 0);
  const usable = h - 26 - 8 * (cfg.panels.length - 1) - 6;
  const xAt = i => left + (right - left) * (i + 0.5) / n;
  let y0 = 6;
  const hoverPanels = [];
  cfg.panels.forEach(p => {
    const ph = usable * (p.weight || 1) / total, top = y0, bottom = y0 + ph;
    y0 = bottom + 8;
    const vals = [];
    (p.lines || []).forEach(l => l.values.forEach(v => Number.isFinite(v) && vals.push(v)));
    (p.candles || []).forEach(r => r && vals.push(r[1], r[2]));
    (p.bars || {values: []}).values.forEach(v => Number.isFinite(v) && vals.push(v, 0));
    (p.bands || []).forEach(b => [...b.upper, ...b.lower].forEach(v => Number.isFinite(v) && vals.push(v)));
    (p.hlines || []).forEach(l => vals.push(l.y));
    let min = p.min ?? Math.min(...vals), max = p.max ?? Math.max(...vals);
    if (!Number.isFinite(min) || !Number.isFinite(max)) { min = 0; max = 1; }
    if (min === max) { min -= 1; max += 1; }
    const pad = (p.min !== undefined && p.max !== undefined) ? 0 : (max - min) * 0.06;
    const lo = min - pad, hi = max + pad;
    const yAt = v => bottom - (v - lo) / (hi - lo) * (bottom - top);
    const span = hi - lo, dig = span < 0.05 ? 5 : span < 0.5 ? 4 : span < 5 ? 3 : 2;
    const fv = v => Number.isFinite(v) ? (p.fmt && span >= 0.05 ? p.fmt(v) : new Intl.NumberFormat('sr-Latn-RS', {minimumFractionDigits: span < 0.5 ? dig : 0, maximumFractionDigits: dig}).format(v)) : v;
    hoverPanels.push({p, yAt, top, bottom, fv});
    ctx.fillStyle = '#fff'; ctx.fillRect(left, top, right - left, bottom - top);
    if (cfg.shade) {
      ctx.fillStyle = 'rgba(14,219,172,.10)';
      ctx.fillRect(xAt(cfg.shade.from) - (right - left) / n / 2, top, xAt(cfg.shade.to) - xAt(cfg.shade.from) + (right - left) / n, bottom - top);
    }
    (p.zones || []).forEach(z => {
      ctx.fillStyle = z.color; ctx.fillRect(left, yAt(z.to), right - left, yAt(z.from) - yAt(z.to));
    });
    ctx.strokeStyle = pgPalette.grid; ctx.lineWidth = 1; ctx.fillStyle = pgPalette.axis;
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let k = 0; k <= 4; k++) {
      const v = lo + (hi - lo) * k / 4, y = yAt(v);
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
      ctx.fillText(p.fmt ? p.fmt(v) : pgFix(v, Math.abs(hi - lo) < 0.05 ? 4 : Math.abs(hi - lo) < 5 ? 2 : 0), left - 5, y);
    }
    if (p.label) { ctx.textAlign = 'left'; ctx.fillStyle = '#546b7c'; ctx.fillText(p.label, left + 6, top + 9); }
    (p.bands || []).forEach(b => {
      ctx.fillStyle = b.color || 'rgba(21,107,140,.10)';
      ctx.beginPath(); let started = false;
      b.upper.forEach((v, i) => { if (!Number.isFinite(v)) return; started ? ctx.lineTo(xAt(i), yAt(v)) : ctx.moveTo(xAt(i), yAt(v)); started = true; });
      for (let i = b.lower.length - 1; i >= 0; i--) if (Number.isFinite(b.lower[i])) ctx.lineTo(xAt(i), yAt(b.lower[i]));
      ctx.closePath(); ctx.fill();
    });
    if (p.bars) {
      const bw = Math.max(1, (right - left) / n * 0.7);
      p.bars.values.forEach((v, i) => {
        if (!Number.isFinite(v)) return;
        ctx.fillStyle = p.bars.color ? p.bars.color(v, i) : (v >= 0 ? pgPalette.up : pgPalette.down);
        const ya = yAt(Math.max(0, v)), yb = yAt(Math.min(0, v));
        ctx.fillRect(xAt(i) - bw / 2, ya, bw, Math.max(1, yb - ya));
      });
    }
    (p.hlines || []).forEach(l => {
      ctx.strokeStyle = l.color || '#7c8d99'; ctx.setLineDash(l.dash || [4, 4]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(left, yAt(l.y)); ctx.lineTo(right, yAt(l.y)); ctx.stroke(); ctx.setLineDash([]);
      if (l.label) { ctx.fillStyle = l.color || '#7c8d99'; ctx.textAlign = 'right'; ctx.fillText(l.label, right - 4, yAt(l.y) - 7); }
    });
    if (p.candles) {
      const bw = Math.max(1, Math.min(14, (right - left) / n * 0.62));
      p.candles.forEach((r, i) => {
        if (!r) return;
        const [o, hh, ll, c] = r, x = xAt(i);
        ctx.strokeStyle = ctx.fillStyle = c >= o ? pgPalette.up : pgPalette.down;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, yAt(hh)); ctx.lineTo(x, yAt(ll)); ctx.stroke();
        const yt = yAt(Math.max(o, c)), yb = yAt(Math.min(o, c));
        if (c >= o && bw > 4) { ctx.fillStyle = '#fff'; ctx.fillRect(x - bw / 2, yt, bw, Math.max(1, yb - yt)); ctx.strokeRect(x - bw / 2, yt, bw, Math.max(1, yb - yt)); }
        else ctx.fillRect(x - bw / 2, yt, bw, Math.max(1, yb - yt));
      });
    }
    (p.lines || []).forEach(l => {
      ctx.strokeStyle = l.color; ctx.lineWidth = l.width || 1.8; ctx.setLineDash(l.dash || []);
      ctx.beginPath(); let started = false;
      l.values.forEach((v, i) => {
        if (!Number.isFinite(v)) { started = false; return; }
        started ? ctx.lineTo(xAt(i), yAt(v)) : ctx.moveTo(xAt(i), yAt(v)); started = true;
      });
      ctx.stroke(); ctx.setLineDash([]);
      if (l.dots) l.values.forEach((v, i) => { if (Number.isFinite(v) && l.dots(i)) { ctx.fillStyle = l.dotColor || pgPalette.gold; ctx.beginPath(); ctx.arc(xAt(i), yAt(v), 3.6, 0, 7); ctx.fill(); } });
    });
    (p.markers || []).forEach(m => {
      const x = xAt(m.i), y = yAt(m.y);
      ctx.fillStyle = m.color || (m.type === 'down' ? pgPalette.down : pgPalette.up);
      ctx.beginPath();
      if (m.type === 'up') { ctx.moveTo(x, y + 3); ctx.lineTo(x - 5, y + 11); ctx.lineTo(x + 5, y + 11); }
      else if (m.type === 'down') { ctx.moveTo(x, y - 3); ctx.lineTo(x - 5, y - 11); ctx.lineTo(x + 5, y - 11); }
      else if (m.type === 'x') { ctx.strokeStyle = m.color || '#333'; ctx.lineWidth = 2; ctx.moveTo(x - 4, y - 4); ctx.lineTo(x + 4, y + 4); ctx.moveTo(x + 4, y - 4); ctx.lineTo(x - 4, y + 4); ctx.stroke(); return; }
      else ctx.arc(x, y, m.r || 3.5, 0, 7);
      ctx.fill();
      if (m.label) { ctx.textAlign = 'center'; ctx.fillText(m.label, x, m.type === 'down' ? y - 17 : y + 20); }
    });
    ctx.strokeStyle = '#c8d4de'; ctx.strokeRect(left, top, right - left, bottom - top);
  });
  ctx.fillStyle = pgPalette.axis; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  const step = Math.max(1, Math.ceil(n / 10));
  for (let i = 0; i < n; i += step) ctx.fillText(cfg.xTick ? cfg.xTick(i) : String(i + 1), xAt(i), h - 12);
  if (cfg.xLabel) { ctx.textAlign = 'right'; ctx.fillText(cfg.xLabel, right, h - 1); }
  if (window.chartHover && cfg.hover !== false) {
    const nm = (color, fb) => chartLegendName(canvas, color, fb);
    chartHover(canvas, {
      n, xAt, left, right, top: 6, bottom: h - 26, band: Math.max(2, (right - left) / n),
      title: i => cfg.hoverTitle ? cfg.hoverTitle(i) : (cfg.xLabel ? cfg.xLabel + ': ' : cfg.panels.some(p => p.candles) ? 'Bar ' : 'Tačka ') + (cfg.xTick ? cfg.xTick(i) : String(i + 1)),
      rows: i => {
        const out = [];
        hoverPanels.forEach(({p, fv}) => {
          const r = p.candles?.[i];
          if (r) {
            const col = r[3] >= r[0] ? pgPalette.up : pgPalette.down;
            [['Otvaranje O', r[0]], ['Maksimum H', r[1]], ['Minimum L', r[2]], ['Zatvaranje C', r[3]]].forEach(([label, value]) => out.push({label, value: fv(value), color: col}));
          }
          (p.lines || []).forEach((l, k) => { if (!l.noHover) out.push({label: l.name || nm(l.color, (p.label || 'Serija') + (p.lines.length > 1 ? ' ' + (k + 1) : '')), value: fv(l.values[i]), color: l.color}); });
          if (p.bars) out.push({label: p.bars.name || p.label || 'Vrednost', value: p.bars.values[i], color: p.bars.color ? p.bars.color(p.bars.values[i], i) : (p.bars.values[i] >= 0 ? pgPalette.up : pgPalette.down)});
          (p.markers || []).filter(m => m.i === i && m.label).forEach(m => out.push({label: 'Oznaka', value: m.label, color: m.color || pgPalette.gold}));
        });
        return cfg.hoverRows ? cfg.hoverRows(i, out) : out;
      },
      points: i => hoverPanels.flatMap(({p, yAt}) => [
        ...(p.lines || []).filter(l => !l.noHover && Number.isFinite(l.values[i])).map(l => ({x: xAt(i), y: yAt(l.values[i]), color: l.color})),
        ...(p.bars && Number.isFinite(p.bars.values[i]) ? [{x: xAt(i), y: yAt(p.bars.values[i]), color: '#032943', r: 3.5}] : [])
      ])
    });
  }
  return {xAt};
}

function pgScatter(canvas, xs, ys, opts = {}) {
  const {ctx, w, h} = pgSetup(canvas, opts.height || 300);
  const left = 48, right = w - 12, top = 8, bottom = h - 28;
  const xmin = Math.min(...xs), xmax = Math.max(...xs), ymin = Math.min(...ys), ymax = Math.max(...ys);
  const xAt = v => left + (v - xmin) / ((xmax - xmin) || 1) * (right - left);
  const yAt = v => bottom - (v - ymin) / ((ymax - ymin) || 1) * (bottom - top);
  ctx.strokeStyle = pgPalette.grid; ctx.fillStyle = pgPalette.axis;
  for (let k = 0; k <= 4; k++) {
    const y = top + (bottom - top) * k / 4, x = left + (right - left) * k / 4;
    ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.moveTo(x, top); ctx.lineTo(x, bottom); ctx.stroke();
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(pgFix(ymax - (ymax - ymin) * k / 4, 1), left - 5, y);
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(pgFix(xmin + (xmax - xmin) * k / 4, 1), x, bottom + 6);
  }
  xs.forEach((x, i) => {
    ctx.fillStyle = opts.highlight?.(i) ? pgPalette.down : 'rgba(21,107,140,.55)';
    ctx.beginPath(); ctx.arc(xAt(x), yAt(ys[i]), opts.highlight?.(i) ? 5 : 3, 0, 7); ctx.fill();
  });
  if (opts.fit) {
    const mx = pgMean(xs), my = pgMean(ys);
    const b = pgSum(xs.map((x, i) => (x - mx) * (ys[i] - my))) / pgSum(xs.map(x => (x - mx) ** 2)), a = my - b * mx;
    ctx.strokeStyle = pgPalette.b; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(xAt(xmin), yAt(a + b * xmin)); ctx.lineTo(xAt(xmax), yAt(a + b * xmax)); ctx.stroke();
  }
  ctx.strokeStyle = '#c8d4de'; ctx.strokeRect(left, top, right - left, bottom - top);
  if (window.chartHover) chartHover(canvas, {kind: 'points', left, right, points: xs.map((x, i) => ({
    x: xAt(x), y: yAt(ys[i]), color: opts.highlight?.(i) ? pgPalette.down : pgPalette.a,
    title: opts.pointTitle ? opts.pointTitle(i) : 'Tačka ' + (i + 1),
    rows: [{label: opts.xName || 'x', value: x, color: pgPalette.a}, {label: opts.yName || 'y', value: ys[i], color: pgPalette.b}, ...(opts.extraRows ? opts.extraRows(i) : [])]
  }))});
}

function pgHeat(value, min, max, reverse) {
  if (!Number.isFinite(value)) return '#eef1ee';
  let t = (value - min) / ((max - min) || 1);
  if (reverse) t = 1 - t;
  t = Math.max(0, Math.min(1, t));
  const from = [168, 62, 45], mid = [246, 241, 226], to = [32, 99, 66];
  const mix = (a, b, u) => a.map((x, i) => Math.round(x + (b[i] - x) * u));
  const c = t < 0.5 ? mix(from, mid, t * 2) : mix(mid, to, (t - 0.5) * 2);
  return `rgb(${c.join(',')})`;
}

/* ---------- Kontrole simulacija ---------- */
function pgControl(c) {
  const [type, key, label] = c;
  if (type === 'range') {
    const [, , , min, max, step, value, fmt] = c;
    return `<label class="pg-control">${esc(label)} <output data-out="${key}"></output>
      <input type="range" data-k="${key}" data-fmt="${fmt || ''}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  }
  if (type === 'select') {
    const [, , , options, value] = c;
    return `<label class="pg-control">${esc(label)}<select data-k="${key}">${options.map(([v, name]) =>
      `<option value="${v}" ${String(v) === String(value) ? 'selected' : ''}>${esc(name)}</option>`).join('')}</select></label>`;
  }
  if (type === 'check') return `<label class="pg-check"><input type="checkbox" data-k="${key}" ${c[3] ? 'checked' : ''}> ${esc(label)}</label>`;
  return '';
}
function pgFormat(value, fmt) {
  if (fmt === 'pct') return pgFix(value * 100, 1) + '%';
  if (fmt === 'p0') return pgFix(value, 0) + '%';
  if (fmt === 'pip') return pgFix(value, 1) + ' pips';
  if (fmt === 'x') return '×' + pgFix(value, 0);
  if (fmt === 'raw') return String(value);
  return pgFix(value, 3);
}
function pgRead(root) {
  const out = {};
  root.querySelectorAll('[data-k]').forEach(el => {
    const k = el.dataset.k;
    if (el.type === 'checkbox') out[k] = el.checked;
    else if (el.tagName === 'SELECT') out[k] = isNaN(Number(el.value)) ? el.value : Number(el.value);
    else {
      out[k] = Number(el.value);
      const o = root.querySelector(`[data-out="${k}"]`);
      if (o) o.textContent = pgFormat(out[k], el.dataset.fmt);
    }
  });
  return out;
}
function pgReadout(items) {
  return `<dl>${items.map(([k, v, tone]) => `<div${tone ? ` class="pg-${tone}"` : ''}><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
}
function pgLegend(items) {
  return `<ul class="legend">${items.map(([name, color]) => `<li><span aria-hidden="true" style="background:${color}"></span>${esc(name)}</li>`).join('')}</ul>`;
}
function pgShell(key, title, tag, controls, body) {
  return `<section class="ta-lab pg-lab" id="pg-${key}">
    <div class="ta-heading"><h3>${esc(title)}</h3><span>${esc(tag)}</span></div>
    <div class="pg-controls">${controls.map(pgControl).join('')}</div>
    ${body}
  </section>`;
}
/* Povezuje kontrole sa funkcijom osvežavanja i prati promenu širine. */
function pgWire(key, refresh) {
  const root = byId('pg-' + key);
  if (!root) return () => {};
  const run = () => refresh(root, pgRead(root));
  root.querySelectorAll('[data-k]').forEach(el => el.addEventListener('input', run));
  let last = root.clientWidth;
  const ro = new ResizeObserver(() => { if (Math.abs(root.clientWidth - last) > 2) { last = root.clientWidth; run(); } });
  ro.observe(root);
  run();
  return () => ro.disconnect();
}

/* ---------- Simulacije ---------- */
const stepWidgets = {};

/* P1 · Višekriterijumsko odlučivanje i agregacija */
const pgAlternatives = [
  {name:'Akcija A', v:[18, 32, 24, 40]},
  {name:'Akcija B', v:[11, 18, 14, 85]},
  {name:'Akcija C', v:[7, 12, 9, 22]},
  {name:'Akcija D', v:[24, 45, 38, 160]}
];
const pgCriteria = [
  {name:'Prinos 12m, %', benefit:true}, {name:'Volatilnost, %', benefit:false},
  {name:'P/E', benefit:false}, {name:'Dnevni obim, mil.', benefit:true}
];
stepWidgets.agregacija = {
  render: key => pgShell(key, 'Agregacija kriterijuma: izbor akcije', 'višekriterijumsko odlučivanje', [
    ['range', 'w1', 'Težina · prinos', 0, 10, 1, 4, 'raw'], ['range', 'w2', 'Težina · volatilnost', 0, 10, 1, 3, 'raw'],
    ['range', 'w3', 'Težina · P/E', 0, 10, 1, 2, 'raw'], ['range', 'w4', 'Težina · obim', 0, 10, 1, 1, 'raw'],
    ['select', 'norm', 'Normalizacija', [['mm', 'Min-maks [0, 1]'], ['mm19', 'Min-maks [0,1; 0,9]'], ['max', 'Deljenje maksimumom']], 'mm'],
    ['select', 'op', 'Operator agregacije', [['ws', 'Težinska suma'], ['geo', 'Težinska geometrijska sredina'], ['min', 'Minimum (neophodan uslov)'], ['max', 'Maksimum (dovoljan uslov)'], ['owa', 'OWA operator'], ['prod', 't-norma: proizvod']], 'ws'],
    ['range', 'orness', 'OWA · optimizam (orness)', 0.05, 0.95, 0.05, 0.5, 'raw']
  ], `<div class="table-wrap" data-table></div><canvas class="ta-canvas" data-canvas aria-label="Rang alternativa"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const raw = pgAlternatives.map(a => a.v);
    const cols = pgCriteria.map((c, j) => raw.map(r => r[j]));
    const norm = raw.map(r => r.map((x, j) => {
      const col = cols[j], mn = Math.min(...col), mx = Math.max(...col);
      let t;
      if (s.norm === 'max') t = pgCriteria[j].benefit ? x / mx : mn / x;
      else {
        t = (x - mn) / (mx - mn);
        if (!pgCriteria[j].benefit) t = 1 - t;
        if (s.norm === 'mm19') t = 0.1 + 0.8 * t;
      }
      return t;
    }));
    const wRaw = [s.w1, s.w2, s.w3, s.w4], wSum = pgSum(wRaw) || 1, w = wRaw.map(x => x / wSum);
    const owaW = (() => {
      const a = 1 / s.orness - 1, n = 4, Q = r => r ** a;
      return Array.from({length: n}, (_, i) => Q((i + 1) / n) - Q(i / n));
    })();
    const score = norm.map(r => {
      if (s.op === 'ws') return pgSum(r.map((x, j) => w[j] * x));
      if (s.op === 'geo') return Math.exp(pgSum(r.map((x, j) => w[j] * Math.log(Math.max(x, 1e-6)))));
      if (s.op === 'min') return Math.min(...r.filter((_, j) => w[j] > 0));
      if (s.op === 'max') return Math.max(...r.filter((_, j) => w[j] > 0));
      if (s.op === 'prod') return r.filter((_, j) => w[j] > 0).reduce((a, b) => a * b, 1);
      const sorted = [...r].sort((a, b) => b - a);
      return pgSum(sorted.map((x, i) => owaW[i] * x));
    });
    root.querySelector('[data-table]').innerHTML = `<table><thead><tr><th>Alternativa</th>${pgCriteria.map(c => `<th>${esc(c.name)} ${c.benefit ? '↑' : '↓'}</th>`).join('')}<th>Ocena</th></tr></thead><tbody>${
      pgAlternatives.map((a, i) => `<tr><th scope="row">${a.name}</th>${a.v.map((x, j) => `<td>${num(x)} → <strong>${pgFix(norm[i][j], 2)}</strong></td>`).join('')}<td><strong>${pgFix(score[i], 3)}</strong></td></tr>`).join('')}</tbody></table>`;
    const canvas = root.querySelector('[data-canvas]');
    pgChart(canvas, {height: 190, n: 4, xTick: i => pgAlternatives[i].name,
      panels: [{min: 0, max: 1, bars: {values: score, color: v => v === Math.max(...score) ? pgPalette.up : '#9cc3de'}, label: 'Agregirana ocena'}]});
    const best = pgAlternatives[score.indexOf(Math.max(...score))].name;
    const order = score.map((v, i) => [v, pgAlternatives[i].name]).sort((a, b) => b[0] - a[0]).map(x => x[1]).join(' > ');
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Normalizovane težine', w.map(x => pgFix(x, 2)).join(' · ')],
      ['OWA težine po rangu', owaW.map(x => pgFix(x, 2)).join(' · ')],
      ['Najbolja alternativa', best], ['Poredak', order]
    ]) + `<p class="ta-feedback">${s.op === 'min' ? 'Minimum je nekompenzatoran: alternativa je dobra koliko i njen najslabiji kriterijum. Visok prinos ne može da „plati” lošu likvidnost.' :
      s.op === 'max' ? 'Maksimum modeluje dovoljan uslov: jedan odličan kriterijum je dovoljan. To je retko poželjno u investicionoj odluci jer ignoriše rizik.' :
      s.op === 'owa' ? 'OWA težine se dodeljuju poziciji u sortiranom nizu, a ne kriterijumu. Nizak orness približava OWA minimumu (pesimista), visok maksimumu (optimista). Težine kriterijuma ovde se ne koriste.' :
      s.op === 'prod' ? 'Proizvod je t-norma: svaki slab kriterijum množenjem obara ocenu. Sa normalizacijom [0, 1] jedna nula poništava sve ostalo, zato se često koristi opseg [0,1; 0,9].' :
      s.op === 'geo' ? 'Geometrijska sredina je delimično kompenzatorna: slab kriterijum se može nadoknaditi, ali skuplje nego kod težinske sume.' :
      'Težinska suma je potpuno kompenzatorna: gubitak na jednom kriterijumu nadoknađuje se dobitkom na drugom u odnosu težina.'}</p>`;
  })
};

/* P2 · Deskriptivna statistika, raspodela i normalnost */
stepWidgets.deskriptiva = {
  render: key => pgShell(key, 'Raspodela dnevnih prinosa', 'deskriptivna statistika i normalnost', [
    ['select', 'dist', 'Raspodela', [['n', 'Normalna'], ['t', 'Debeli repovi (Student t, 3 s.s.)'], ['ln', 'Asimetrična (desni rep)']], 't'],
    ['range', 'n', 'Broj opažanja n', 30, 600, 10, 250, 'raw'],
    ['range', 'sigma', 'Dnevna volatilnost σ, %', 0.5, 3, 0.1, 1.2, 'raw'],
    ['range', 'seed', 'Uzorak (seme)', 1, 40, 1, 7, 'raw'],
    ['check', 'outlier', 'Dodajte jedan ekstremni dan (−10%)', false]
  ], `<canvas class="ta-canvas" data-hist aria-label="Histogram prinosa"></canvas>
     ${pgLegend([['Histogram', '#9cc3de'], ['Normalna gustina sa istom μ i σ', pgPalette.b], ['Box plot: Q1-Q3, medijana, ograde 1,5·IQR', pgPalette.a]])}
     <div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(s.seed * 97 + 3), sd = s.sigma / 100;
    const xs = Array.from({length: s.n}, () => {
      if (s.dist === 'n') return 0.0003 + sd * pgNormal(rng);
      if (s.dist === 't') { const z = pgNormal(rng), v = pgNormal(rng) ** 2 + pgNormal(rng) ** 2 + pgNormal(rng) ** 2; return 0.0003 + sd * z / Math.sqrt(v / 3) / Math.sqrt(3); }
      return sd * (Math.exp(0.8 * pgNormal(rng)) - Math.exp(0.32)) / 1.1;
    });
    if (s.outlier) xs[Math.floor(s.n / 2)] = -0.10;
    const m = pgMean(xs), med = pgMedian(xs), st = pgStd(xs), sk = pgSkew(xs), ku = pgKurt(xs);
    const q1 = pgQuantile(xs, 0.25), q3 = pgQuantile(xs, 0.75), iqr = q3 - q1, lo = q1 - 1.5 * iqr, hi = q3 + 1.5 * iqr;
    const out = xs.filter(x => x < lo || x > hi).length, z3 = xs.filter(x => Math.abs((x - m) / st) > 3).length;
    const jb = s.n / 6 * (sk ** 2 + ku ** 2 / 4), p = Math.exp(-jb / 2);
    const bins = 25, mn = Math.min(...xs), mx = Math.max(...xs), bw = (mx - mn) / bins;
    const counts = Array(bins).fill(0); xs.forEach(x => counts[Math.min(bins - 1, Math.floor((x - mn) / bw))]++);
    const pdf = counts.map((_, i) => { const c = mn + (i + 0.5) * bw; return s.n * bw * Math.exp(-(((c - m) / st) ** 2) / 2) / (st * Math.sqrt(2 * Math.PI)); });
    const canvas = root.querySelector('[data-hist]');
    const {xAt} = pgChart(canvas, {height: 290, n: bins, xTick: i => pgPct(mn + i * bw, 1),
      panels: [{bars: {values: counts, color: () => '#9cc3de'}, lines: [{values: pdf, color: pgPalette.b, width: 2}], label: 'Broj dana po korpi', fmt: v => pgFix(v, 0)}]});
    const ctx = canvas.getContext('2d'), toX = v => xAt((v - mn) / bw - 0.5), y = 18;
    ctx.strokeStyle = pgPalette.a; ctx.lineWidth = 2;
    ctx.strokeRect(toX(q1), y - 7, toX(q3) - toX(q1), 14);
    ctx.beginPath(); ctx.moveTo(toX(med), y - 7); ctx.lineTo(toX(med), y + 7);
    ctx.moveTo(toX(Math.max(lo, mn)), y); ctx.lineTo(toX(q1), y); ctx.moveTo(toX(q3), y); ctx.lineTo(toX(Math.min(hi, mx)), y); ctx.stroke();
    ctx.fillStyle = pgPalette.down; xs.filter(x => x < lo || x > hi).forEach(x => { ctx.beginPath(); ctx.arc(toX(x), y, 2.5, 0, 7); ctx.fill(); });
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Sredina x̄', pgPct(m, 3)], ['Medijana', pgPct(med, 3)], ['St. devijacija s', pgPct(st, 3)],
      ['Asimetrija', pgFix(sk, 2)], ['Višak spljoštenosti', pgFix(ku, 2)], ['Q1 / Q3', pgPct(q1, 2) + ' / ' + pgPct(q3, 2)],
      ['IQR outlieri', String(out)], ['|z| > 3', String(z3)], ['Jarque-Bera', pgFix(jb, 1)], ['p-vrednost (χ², 2 s.s.)', p < 0.0001 ? '< 0,0001' : pgFix(p, 4), p < 0.05 ? 'neg' : 'pos']
    ]) + `<p class="ta-feedback">${p < 0.05 ? 'p < 0,05: odbacujemo H₀ da prinosi potiču iz normalne raspodele. ' : 'p ≥ 0,05: nemamo dovoljno dokaza protiv normalnosti - to ne dokazuje da je raspodela normalna, naročito kod malog n. '}${ku > 1 ? 'Pozitivan višak spljoštenosti znači deblje repove: ekstremni dani su češći nego što normalna raspodela predviđa, pa σ potcenjuje rizik velikih gubitaka.' : 'Spljoštenost je blizu normalne.'} ${Math.abs(m - med) > st * 0.05 ? 'Sredina i medijana se primetno razlikuju - proverite asimetriju i ekstremne vrednosti.' : ''}</p>`;
  })
};

/* P2 · Pokretni prosek i pokretna medijana */
stepWidgets.pokretni = {
  render: key => pgShell(key, 'Pokretni prosek naspram pokretne medijane', 'lokalni trend i šum', [
    ['range', 'k', 'Veličina prozora k', 3, 31, 2, 9, 'raw'],
    ['range', 'noise', 'Nivo šuma', 0, 4, 0.5, 1.5, 'raw'],
    ['range', 'spike', 'Veličina skoka (outlier)', 0, 30, 2, 18, 'raw'],
    ['check', 'ema', 'Prikažite i EMA istog perioda', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Serija i izglađivanje"></canvas>
     ${pgLegend([['Original', '#9fb0bd'], ['Pokretni prosek MA(k)', pgPalette.a], ['Pokretna medijana MM(k)', pgPalette.b], ['EMA(k)', pgPalette.c]])}
     <div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(11), n = 120;
    const xs = Array.from({length: n}, (_, t) => 100 + 0.12 * t + 6 * Math.sin(t / 14) + s.noise * pgNormal(rng) + (t === 60 ? s.spike : 0) + (t === 61 ? s.spike * 0.6 : 0));
    const ma = pgSMA(xs, s.k), mm = pgMovingMedian(xs, s.k), ema = pgEMA(xs, s.k);
    const lines = [{values: xs, color: '#9fb0bd', width: 1}, {values: ma, color: pgPalette.a}, {values: mm, color: pgPalette.b}];
    if (s.ema) lines.push({values: ema, color: pgPalette.c, dash: [5, 3]});
    pgChart(root.querySelector('[data-c]'), {height: 300, n, panels: [{lines, label: 'Vrednost serije'}], xLabel: 'Vreme t'});
    const truth = xs.map((_, t) => 100 + 0.12 * t + 6 * Math.sin(t / 14));
    const err = arr => Math.sqrt(pgMean(arr.map((v, i) => v === null ? null : (v - truth[i]) ** 2).filter(v => v !== null)));
    const peak = arr => Math.max(...arr.slice(60, 60 + s.k).map((v, i) => v === null ? 0 : v - truth[60 + i]));
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['RMSE MA naspram trenda', pgFix(err(ma), 2)], ['RMSE medijane', pgFix(err(mm), 2)],
      ['Najveći otklon MA posle skoka', pgFix(peak(ma), 2)], ['Najveći otklon medijane', pgFix(peak(mm), 2)],
      ['Kašnjenje MA ≈ (k−1)/2', pgFix((s.k - 1) / 2, 1) + ' perioda'], ['Izgubljeno na početku', (s.k - 1) + ' tačaka']
    ]) + `<p class="ta-feedback">Skok u trenutku t = 61 „razmazuje se“ kroz ceo prozor pokretnog proseka, jer svaka tačka u njemu učestvuje sa težinom 1/k, dok ga pokretna medijana praktično zanemaruje sve dok je zahvaćeno manje od polovine prozora. Veće k smanjuje šum, ali povećava kašnjenje i „odseca“ vrhove sinusnog talasa, pa izbor dužine prozora uvek predstavlja kompromis između glatkoće i brzine reakcije.</p>`;
  })
};

/* P2 · Autokorelacija */
stepWidgets.acf = {
  render: key => pgShell(key, 'Autokorelaciona funkcija (ACF)', 'zavisnost kroz vreme', [
    ['range', 'phi', 'Koeficijent AR(1) φ', -0.9, 0.95, 0.05, 0.6, 'raw'],
    ['range', 'season', 'Sezonski period (0 = bez)', 0, 24, 1, 0, 'raw'],
    ['range', 'n', 'Dužina serije n', 60, 600, 20, 240, 'raw'],
    ['select', 'what', 'Šta analiziramo', [['x', 'Samu seriju xₜ'], ['d', 'Prve razlike Δxₜ']], 'x']
  ], `<canvas class="ta-canvas" data-s aria-label="Serija"></canvas><canvas class="ta-canvas" data-a aria-label="ACF"></canvas>
     <p class="micro">Isprekidane linije: približne granice ±1,96/√n. Stubovi van njih ukazuju na statistički značajnu autokorelaciju na tom kašnjenju.</p><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(5); let x = 0;
    const xs = Array.from({length: s.n}, (_, t) => (x = s.phi * x + pgNormal(rng)) + (s.season ? 2 * Math.sin(2 * Math.PI * t / s.season) : 0));
    const series = s.what === 'd' ? xs.slice(1).map((v, i) => v - xs[i]) : xs;
    const acf = pgAcf(series, 24), band = 1.96 / Math.sqrt(series.length);
    pgChart(root.querySelector('[data-s]'), {height: 170, n: series.length, panels: [{lines: [{values: series, color: pgPalette.a, width: 1.2}], label: s.what === 'd' ? 'Δxₜ' : 'xₜ'}]});
    pgChart(root.querySelector('[data-a]'), {height: 190, n: 25, xTick: i => String(i), xLabel: 'Kašnjenje k',
      panels: [{min: -1, max: 1, bars: {values: acf, color: (v, i) => i === 0 ? '#9fb0bd' : Math.abs(v) > band ? pgPalette.b : '#9cc3de'}, hlines: [{y: band, color: pgPalette.a}, {y: -band, color: pgPalette.a}], label: 'ρₖ'}]});
    const sig = acf.slice(1).filter(v => Math.abs(v) > band).length;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['ρ₁', pgFix(acf[1], 3)], ['Teorijski ρ₁ za AR(1)', s.season ? '-' : pgFix(s.phi, 2)], ['ρ₂', pgFix(acf[2], 3)],
      ['Značajnih kašnjenja (1-24)', String(sig)], ['Granica ±1,96/√n', pgFix(band, 3)]
    ]) + `<p class="ta-feedback">Za AR(1) proces teorijski važi ρₖ = φᵏ, pa ACF opada geometrijski, a pri negativnom φ naizmenično menja znak. Sezonski period p proizvodi izražene vrhove na kašnjenjima p, 2p i tako dalje. Diferenciranje uklanja dugu memoriju nivoa serije, i upravo zato se u finansijama analiziraju prinosi, a ne nivoi cena.</p>`;
  })
};

/* P2 · Pirsonova i Spirmanova korelacija */
stepWidgets.korelacija = {
  render: key => pgShell(key, 'Pirson naspram Spirmana', 'zajedničko kretanje', [
    ['range', 'rho', 'Ciljna linearna veza ρ', -0.95, 0.95, 0.05, 0.6, 'raw'],
    ['range', 'n', 'Broj parova', 20, 300, 10, 80, 'raw'],
    ['check', 'outlier', 'Dodajte jedan ekstremni par', false],
    ['check', 'mono', 'Nelinearna, ali monotona veza (y = eˣ)', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Dijagram rasipanja"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(21);
    let xs = [], ys = [];
    for (let i = 0; i < s.n; i++) {
      const a = pgNormal(rng), b = pgNormal(rng);
      xs.push(a); ys.push(s.rho * a + Math.sqrt(1 - s.rho ** 2) * b);
    }
    if (s.mono) ys = xs.map(x => Math.exp(1.6 * x));
    if (s.outlier) { xs.push(4.5); ys.push(s.mono ? -3 : -6); }
    const pr = pgPearson(xs, ys), sr = pgSpearman(xs, ys);
    pgScatter(root.querySelector('[data-c]'), xs, ys, {fit: true, highlight: i => s.outlier && i === xs.length - 1, xName: 'Prinos X (standardizovan)', yName: 'Prinos Y', pointTitle: i => s.outlier && i === xs.length - 1 ? 'Ekstremni par' : 'Par ' + (i + 1)});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Pirsonov r', pgFix(pr, 3)], ['Spirmanov ρ (rangovi)', pgFix(sr, 3)], ['Razlika', pgFix(pr - sr, 3)], ['r² (udeo objašnjene varijanse)', pgPct(pr ** 2, 1)]
    ]) + `<p class="ta-feedback">${s.mono ? 'Veza je savršeno monotona pa je Spirmanov koeficijent blizu 1, dok Pirson, koji meri samo linearnu vezu, ostaje niži. ' : ''}${s.outlier ? 'Jedna crvena tačka može znatno pomeriti Pirsonov koeficijent; rang-korelacija je otpornija jer ekstrem dobija samo najviši rang. ' : ''}Korelacija ne govori o uzročnosti, a u finansijama se menja kroz vreme - u krizi korelacije između akcija obično rastu upravo kada je diverzifikacija najpotrebnija.</p>`;
  })
};

/* P3 · Nedostajuće vrednosti u vremenskoj seriji */
stepWidgets.nedostajuci = {
  render: key => pgShell(key, 'Popunjavanje praznina u seriji cena', 'nedostajući podaci', [
    ['select', 'method', 'Metod', [['ffill', 'Prenos prethodne vrednosti (forward fill)'], ['bfill', 'Prenos naredne vrednosti (backward fill)'], ['linear', 'Linearna interpolacija'], ['mean', 'Prosek cele serije'], ['median', 'Medijana cele serije'], ['drop', 'Brisanje redova']], 'ffill'],
    ['select', 'pattern', 'Obrazac nedostajanja', [['mcar', 'Nasumično (MCAR)'], ['block', 'Blok od 6 uzastopnih dana'], ['mnar', 'Nedostaju dani velikih padova (MNAR)']], 'mcar'],
    ['range', 'share', 'Udeo nedostajućih', 0.05, 0.3, 0.05, 0.1, 'pct']
  ], `<canvas class="ta-canvas" data-c aria-label="Serija sa popunjenim vrednostima"></canvas>
     ${pgLegend([['Stvarna (skrivena) serija', '#cfdbe4'], ['Opaženo', pgPalette.a], ['Popunjeno', pgPalette.gold]])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(31), n = 80; let p = 100;
    const truth = Array.from({length: n}, () => (p *= 1 + 0.012 * pgNormal(rng)));
    const rets = truth.map((v, i) => i ? v / truth[i - 1] - 1 : 0);
    const missing = new Set(), k = Math.round(n * s.share);
    if (s.pattern === 'block') for (let i = 0; i < Math.min(6, k); i++) missing.add(40 + i);
    else if (s.pattern === 'mnar') rets.map((r, i) => [r, i]).filter(([, i]) => i > 0 && i < n - 1).sort((a, b) => a[0] - b[0]).slice(0, k).forEach(([, i]) => missing.add(i));
    else { const r2 = pgRng(77); while (missing.size < k) { const i = 1 + Math.floor(r2() * (n - 2)); missing.add(i); } }
    const obs = truth.map((v, i) => missing.has(i) ? null : v);
    const known = obs.filter(v => v !== null);
    const filled = obs.map((v, i) => {
      if (v !== null) return v;
      if (s.method === 'drop') return null;
      if (s.method === 'mean') return pgMean(known);
      if (s.method === 'median') return pgMedian(known);
      let a = i - 1; while (a >= 0 && obs[a] === null) a--;
      let b = i + 1; while (b < n && obs[b] === null) b++;
      if (s.method === 'ffill') return a >= 0 ? obs[a] : obs[b];
      if (s.method === 'bfill') return b < n ? obs[b] : obs[a];
      if (a < 0) return obs[b]; if (b >= n) return obs[a];
      return obs[a] + (obs[b] - obs[a]) * (i - a) / (b - a);
    });
    const errs = [...missing].map(i => filled[i] === null ? null : filled[i] - truth[i]).filter(v => v !== null);
    const rmse = errs.length ? Math.sqrt(pgMean(errs.map(e => e * e))) : NaN;
    const usesFuture = ['bfill', 'linear', 'mean', 'median'].includes(s.method);
    const fr = filled.map((v, i) => i && v !== null && filled[i - 1] !== null ? v / filled[i - 1] - 1 : null).filter(v => v !== null);
    pgChart(root.querySelector('[data-c]'), {height: 280, n, panels: [{label: 'Cena', lines: [
      {values: truth, color: '#cfdbe4', width: 3}, {values: filled, color: pgPalette.a, width: 1.6, dots: i => missing.has(i) && filled[i] !== null}
    ]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Nedostaje', missing.size + ' od ' + n], ['RMSE popune', pgFix(rmse, 3)],
      ['Volatilnost stvarna', pgPct(pgStd(rets.slice(1)), 2)], ['Volatilnost posle popune', pgPct(pgStd(fr), 2)],
      ['Koristi buduće podatke?', usesFuture ? 'Da - curenje' : 'Ne', usesFuture ? 'neg' : 'pos']
    ]) + `<p class="ta-feedback">${s.method === 'ffill' ? 'Prenos prethodne vrednosti koristi samo prošlost, ali pravi „ravne” dane sa prinosom 0 - to veštački smanjuje volatilnost, a sledeći stvarni dan dobija ceo nagomilani skok.' :
      s.method === 'linear' ? 'Interpolacija daje najmanju grešku na istorijskom grafikonu, ali u trenutku praznine desna tačka još nije postojala: u backtestu bi to bilo curenje informacija iz budućnosti.' :
      s.method === 'bfill' ? 'Prenos naredne vrednosti direktno ugrađuje budućnost u prošlost - u istorijskoj simulaciji strategije to je zabranjeno.' :
      s.method === 'drop' ? 'Brisanje redova je opravdano samo kada je nedostajanje malo i slučajno (MCAR). U seriji cena brisanje spaja dva udaljena dana u jedan „prinos”.' :
      'Prosek ili medijana cele serije zanemaruju redosled i trend: popunjena tačka može biti daleko od susednih cena, a računa se iz celog uzorka, uključujući budućnost.'} ${s.pattern === 'mnar' ? 'Kod MNAR obrasca nedostaju upravo dani velikih padova - svaka popuna potcenjuje rizik jer je mehanizam nedostajanja vezan za samu vrednost.' : ''}</p>`;
  })
};

/* P3 · Skaliranje bez curenja */
stepWidgets.skaliranje = {
  render: key => pgShell(key, 'Normalizacija i standardizacija: trening naspram testa', 'skaliranje', [
    ['select', 'method', 'Transformacija', [['mm', 'Min-maks'], ['z', 'Z-skor (standardizacija)'], ['robust', 'Robusno: (x − medijana) / IQR'], ['max', 'Deljenje maksimumom']], 'mm'],
    ['range', 'split', 'Kraj trening perioda (dan)', 60, 160, 5, 120, 'raw'],
    ['check', 'leak', 'Greška: parametri izračunati na celoj seriji', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Skalirana serija"></canvas>
     ${pgLegend([['Skalirana serija', pgPalette.a], ['Trening period (osenčeno)', 'rgba(14,219,172,.35)']])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(41), n = 200; let p = 80;
    const xs = Array.from({length: n}, (_, t) => (p = p * (1 + 0.004 + 0.015 * pgNormal(rng)) + (t > 150 ? 0.25 : 0)));
    const fit = s.leak ? xs : xs.slice(0, s.split);
    const mn = Math.min(...fit), mx = Math.max(...fit), m = pgMean(fit), sd = pgStd(fit), med = pgMedian(fit), iqr = pgQuantile(fit, 0.75) - pgQuantile(fit, 0.25);
    const f = x => s.method === 'mm' ? (x - mn) / (mx - mn) : s.method === 'z' ? (x - m) / sd : s.method === 'robust' ? (x - med) / iqr : x / mx;
    const scaled = xs.map(f), test = scaled.slice(s.split);
    const outside = s.method === 'mm' || s.method === 'max' ? test.filter(v => v > 1 || v < 0).length : test.filter(v => Math.abs(v) > 3).length;
    const guides = s.method === 'mm' ? [{y: 0}, {y: 1, label: '1'}] : s.method === 'max' ? [{y: 1, label: '1'}] : [{y: 0}, {y: 3, label: '+3'}, {y: -3, label: '−3'}];
    pgChart(root.querySelector('[data-c]'), {height: 280, n, shade: {from: 0, to: s.split - 1}, panels: [{label: 'Skalirana vrednost', lines: [{values: scaled, color: pgPalette.a}], hlines: guides}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Parametri iz', s.leak ? 'cele serije (curenje!)' : 'samo treninga', s.leak ? 'neg' : 'pos'],
      ['min / max', pgFix(mn, 1) + ' / ' + pgFix(mx, 1)], ['μ / σ', pgFix(m, 1) + ' / ' + pgFix(sd, 1)],
      ['Max skalirano u testu', pgFix(Math.max(...test), 2)],
      [s.method === 'z' || s.method === 'robust' ? 'Test tačaka |z| > 3' : 'Test tačaka izvan [0, 1]', String(outside)]
    ]) + `<p class="ta-feedback">${s.leak ? 'Kada min, max, μ i σ računamo na celoj seriji, trening „zna” buduće ekstreme: test izgleda uredno ograničen, a model dobija informaciju koju u realnom vremenu ne bi imao.' : 'Parametre učimo samo na treningu i istu formulu primenjujemo na test. Ako cena u testu nadmaši raniji maksimum, skalirana vrednost prelazi 1 - to je ispravan signal da smo izvan iskustva modela, a ne greška.'} Kod rastućih serija cena bolje je skalirati prinose nego nivoe.</p>`;
  })
};

/* P3 · Detekcija i tretman outliera */
stepWidgets.outlieri = {
  render: key => pgShell(key, 'IQR, z-skor i robusni z (MAD)', 'ekstremne vrednosti', [
    ['range', 'k', 'IQR množilac k', 1, 3, 0.25, 1.5, 'raw'],
    ['range', 'zt', 'Prag |z|', 2, 4, 0.25, 3, 'raw'],
    ['range', 'ext', 'Broj ekstremnih tačaka', 0, 8, 1, 3, 'raw'],
    ['select', 'treat', 'Tretman', [['keep', 'Zadrži'], ['wins', 'Winsorizacija na ograde IQR'], ['drop', 'Ukloni označene']], 'keep']
  ], `<canvas class="ta-canvas" data-c aria-label="Tačke i oznake outliera"></canvas>
     ${pgLegend([['Obična tačka', '#9cc3de'], ['Označeno IQR pravilom', pgPalette.down], ['Ograde Q1 − k·IQR i Q3 + k·IQR', pgPalette.a]])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(52), base = Array.from({length: 60}, () => 20 + 2.5 * pgNormal(rng));
    const xs = [...base]; for (let i = 0; i < s.ext; i++) xs[5 + i * 7] = 34 + i * 3 * (i % 2 ? -1 : 1) * (i % 3 ? 1 : -1);
    const q1 = pgQuantile(xs, 0.25), q3 = pgQuantile(xs, 0.75), iqr = q3 - q1, lo = q1 - s.k * iqr, hi = q3 + s.k * iqr;
    const m = pgMean(xs), sd = pgStd(xs), med = pgMedian(xs), mad = pgMedian(xs.map(x => Math.abs(x - med)));
    const fI = xs.map(x => x < lo || x > hi), fZ = xs.map(x => Math.abs((x - m) / sd) > s.zt), fM = xs.map(x => Math.abs(0.6745 * (x - med) / mad) > 3.5);
    const treated = s.treat === 'wins' ? xs.map(x => Math.min(hi, Math.max(lo, x))) : s.treat === 'drop' ? xs.filter((_, i) => !fI[i]) : xs;
    pgChart(root.querySelector('[data-c]'), {height: 260, n: xs.length, panels: [{label: 'Vrednost', hlines: [{y: lo, color: pgPalette.a}, {y: hi, color: pgPalette.a}],
      markers: xs.map((x, i) => ({i, y: x, type: 'dot', color: fI[i] ? pgPalette.down : '#9cc3de', r: fI[i] ? 5 : 3.5}))}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['IQR označava', String(fI.filter(Boolean).length)], ['z-skor označava', String(fZ.filter(Boolean).length)], ['Robusni z (MAD) označava', String(fM.filter(Boolean).length)],
      ['Sredina pre / posle', pgFix(m, 2) + ' / ' + pgFix(pgMean(treated), 2)], ['s pre / posle', pgFix(sd, 2) + ' / ' + pgFix(pgStd(treated), 2)]
    ]) + `<p class="ta-feedback">Z-skor koristi sredinu i standardnu devijaciju koje su i same pod uticajem ekstrema, pa dolazi do takozvanog maskiranja: što je outliera više, σ više raste i z-skor ih sve teže otkriva. Medijana i MAD, nasuprot tome, ostaju stabilni. Označena vrednost je signal da treba proveriti izvor podataka, a ne dokaz greške, jer je u finansijama ekstremni dan često sasvim stvaran i upravo najvažniji za procenu rizika.</p>`;
  })
};

/* P5 · FOREX kalkulator: pip, lot, spred, leveridž, margina */
stepWidgets.forex = {
  render: key => pgShell(key, 'Kalkulator FOREX pozicije', 'valutni par, pip, lot, leveridž', [
    ['select', 'pair', 'Valutni par', [['eurusd', 'EUR/USD (pip = 0,0001)'], ['usdjpy', 'USD/JPY (pip = 0,01)']], 'eurusd'],
    ['select', 'dir', 'Smer', [['buy', 'BUY - kupujem baznu valutu'], ['sell', 'SELL - prodajem baznu valutu']], 'buy'],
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
      ['Bid / Ask', pgFix(bid, jpy ? 3 : 5) + ' / ' + pgFix(ask, jpy ? 3 : 5)], ['Jedinica bazne valute', num(units)],
      ['Vrednost 1 pipa', pgFix(pipValueUSD, 2) + ' USD'], ['Trošak spreda', pgFix(s.spread * pipValueUSD, 2) + ' USD'],
      ['Nominalna vrednost', num(Math.round(notionalUSD)) + ' USD'], ['Potrebna margina', num(Math.round(margin)) + ' USD', margin > s.balance ? 'neg' : ''],
      ['P/L pri pomeraju', pgFix(cur, 2) + ' USD', cur < 0 ? 'neg' : 'pos'], ['Promena računa', pgPct(cur / s.balance, 2), cur < 0 ? 'neg' : 'pos'],
      ['Nivo margine', margin ? pgPct(level, 0) : '-', level < 1 ? 'neg' : '']
    ]) + `<p class="ta-feedback">${margin > s.balance ? 'Margina je veća od stanja računa - platforma ne bi dozvolila otvaranje ove pozicije. ' : ''}Pozicija se otvara po Ask (kupovina) a zatvara po Bid (prodaja) ceni, pa trgovina počinje sa gubitkom jednakim spredu: cena mora da se pomeri ${pgFix(s.spread, 1)} pipsa u vašu korist samo da biste bili na nuli. Leveridž menja potrebnu marginu, ali ne i vrednost pipa: isti pomeraj od ${s.move} pipsa daje isti iznos u USD, a relativno na uloženu marginu efekat je ${s.lev} puta jači.</p>`;
  })
};

/* Zajedničko: pravila i izvršenje strategije sa jednom pozicijom i TP/SL u pipsima */
function pgStrategySignals(rows, cfg) {
  const open = rows.map(r => r[0]), sig = new Array(rows.length).fill(0), pip = 0.0001;
  const ma = cfg.rule === 'trenddoji' ? pgSMA(open, cfg.n) : null;
  const fast = cfg.rule === 'cross' ? pgSMA(rows.map(r => r[3]), cfg.fast) : null, slow = cfg.rule === 'cross' ? pgSMA(rows.map(r => r[3]), cfg.slow) : null;
  for (let i = 6; i < rows.length; i++) {
    const p = rows[i - 1];
    if (cfg.rule === 'open') {
      if (open[i] >= open[i - 1] + cfg.d * pip) sig[i] = 1;
      else if (open[i] <= open[i - 1] - cfg.d * pip) sig[i] = -1;
    } else if (cfg.rule === 'dojitrend') {
      const doji = Math.abs(p[0] - p[3]) <= cfg.x * pip;
      const down = [2, 3, 4].every(k => rows[i - k][3] < rows[i - k][0]), up = [2, 3, 4].every(k => rows[i - k][3] > rows[i - k][0]);
      if (doji && down && open[i] >= open[i - 1] + cfg.d * pip) sig[i] = 1;
      else if (doji && up && open[i] <= open[i - 1] - cfg.d * pip) sig[i] = -1;
    } else if (cfg.rule === 'trenddoji') {
      if (ma[i] === null || ma[i - 5] === null) continue;
      const doji = Math.abs(p[0] - p[3]) <= cfg.x * pip;
      if (doji && ma[i] < ma[i - 5]) sig[i] = 1;
      else if (doji && ma[i] > ma[i - 5]) sig[i] = -1;
    } else if (cfg.rule === 'cross') {
      const a = fast[i - 1], b = slow[i - 1], a2 = fast[i - 2], b2 = slow[i - 2];
      if ([a, b, a2, b2].some(v => v === null)) continue;
      if (a > b && a2 <= b2) sig[i] = 1; else if (a < b && a2 >= b2) sig[i] = -1;
    }
  }
  return sig;
}
/* Izvršenje: ulaz na otvaranju bara i (odluka koristi samo završene barove i Open[i]).
   BUY se otvara po Ask = Open + spred, zatvara po Bid. Ako su TP i SL dodirnuti u istom baru, pretpostavljamo SL (konzervativno). */
function pgRunStrategy(rows, cfg, from = 0, to = rows.length) {
  const raw = pgStrategySignals(rows, cfg), pip = 0.0001, spread = cfg.spread * pip;
  const sig = cfg.lookahead ? raw.map((_, i) => raw[i + 1] || 0) : raw;
  const trades = [], events = [], equity = new Array(rows.length).fill(null);
  let pos = null, cash = 0;
  for (let i = from; i < to; i++) {
    const [o, h, l, c] = rows[i];
    if (!pos && sig[i] && i < to - 1) {
      const dir = sig[i], entry = dir > 0 ? o + spread : o;
      pos = {dir, entry, i, tp: dir > 0 ? entry + cfg.tp * pip : entry - cfg.tp * pip, sl: dir > 0 ? entry - cfg.sl * pip : entry + cfg.sl * pip};
      events.push({i, text: (dir > 0 ? 'BUY' : 'SELL') + ' otvoren po ' + pgFix(entry, 5), type: dir > 0 ? 'up' : 'down'});
    }
    if (pos) {
      let exit = null, why = '';
      const hitSL = pos.dir > 0 ? l <= pos.sl : h + spread >= pos.sl;
      const hitTP = pos.dir > 0 ? h - spread >= pos.tp : l + spread <= pos.tp;
      if (hitSL && (!hitTP || !cfg.tpFirst)) { exit = pos.sl; why = 'SL'; }
      else if (hitTP) { exit = pos.tp; why = 'TP'; }
      if (!exit && i === to - 1) { exit = pos.dir > 0 ? c : c + spread; why = 'kraj perioda'; }
      if (exit) {
        const pips = pos.dir * (exit - pos.entry) / pip;
        cash += pips; trades.push({...pos, exitI: i, exit, pips, why});
        events.push({i, text: 'Zatvoreno (' + why + '): ' + pgFix(pips, 1) + ' pips', type: pips >= 0 ? 'win' : 'loss'});
        pos = null;
      }
    }
    const open = pos ? pos.dir * ((pos.dir > 0 ? c : c + spread) - pos.entry) / pip : 0;
    equity[i] = cash + open;
  }
  return {trades, events, equity, sig};
}
function pgMetrics(trades, pipValue = 10, capital = 100000) {
  const pl = trades.map(t => t.pips * pipValue);
  const gp = pgSum(pl.filter(x => x > 0)), gl = -pgSum(pl.filter(x => x < 0));
  let eq = capital, peak = capital, mdd = 0, mddPct = 0;
  pl.forEach(x => { eq += x; peak = Math.max(peak, eq); mdd = Math.max(mdd, peak - eq); mddPct = Math.max(mddPct, (peak - eq) / peak); });
  return {n: pl.length, net: gp - gl, gp, gl, pf: gl ? gp / gl : (gp ? Infinity : NaN), win: pl.length ? pl.filter(x => x > 0).length / pl.length : NaN, mdd, mddPct};
}
const pgPF = v => v === Infinity ? '∞' : pgFix(v, 2);

/* P6 · Algoritamsko trgovanje: konačni automat strategije korak po korak */
stepWidgets.automat = {
  render: key => pgShell(key, 'Strategija kao konačni automat', 'od pravila do naloga', [
    ['select', 'rule', 'Pravilo ulaza', [['open', 'Otvaranje bara iznad/ispod prethodnog za d pipsa'], ['dojitrend', 'Doji posle 3 bara istog smera'], ['cross', 'Presek MA(5) i MA(20)']], 'open'],
    ['range', 'd', 'Prag d, pips', 1, 15, 1, 6, 'raw'],
    ['range', 'tp', 'Take profit, pips', 5, 60, 5, 20, 'raw'],
    ['range', 'sl', 'Stop loss, pips', 5, 60, 5, 20, 'raw'],
    ['range', 'spread', 'Spred, pips', 0, 3, 0.1, 1, 'raw'],
    ['range', 'bar', 'Trenutni bar', 10, 179, 1, 40, 'raw']
  ], `<div class="ta-controls"><button type="button" class="secondary" data-act="back">← Bar unazad</button><button type="button" class="cta" data-act="next">Sledeći bar →</button><button type="button" class="secondary" data-act="play">Pustite do kraja</button></div>
     <div class="pg-state" data-state></div>
     <canvas class="ta-canvas" data-c aria-label="Grafikon sa nalozima"></canvas>
     ${pgLegend([['Otvaranje BUY', pgPalette.up], ['Otvaranje SELL', pgPalette.down], ['Zatvaranje', '#333']])}
     <div class="ta-readout" data-read></div><ol class="pg-log" data-log></ol>`),
  bind: key => {
    const rows = pgForexSeries(8, 180, {dojiRate: 0.12});
    let timer = null;
    const cleanup = pgWire(key, (root, s) => {
      const cfg = {rule: s.rule, d: s.d, x: 1, tp: s.tp, sl: s.sl, spread: s.spread, fast: 5, slow: 20};
      const end = s.bar + 1, run = pgRunStrategy(rows, cfg, 6, end);
      const view = rows.map((r, i) => i < end ? r : null);
      const markers = [];
      run.trades.forEach(t => { markers.push({i: t.i, y: t.dir > 0 ? rows[t.i][2] : rows[t.i][1], type: t.dir > 0 ? 'up' : 'down'}); markers.push({i: t.exitI, y: t.exit, type: 'x', color: '#333'}); });
      const lastOpen = run.events.filter(e => e.type === 'up' || e.type === 'down').at(-1);
      const openTrade = lastOpen && !run.trades.some(t => t.i === lastOpen.i) ? lastOpen : null;
      if (openTrade) markers.push({i: openTrade.i, y: openTrade.type === 'up' ? rows[openTrade.i][2] : rows[openTrade.i][1], type: openTrade.type});
      const lines = cfg.rule === 'cross' ? [{values: pgSMA(rows.map(r => r[3]), 5).map((v, i) => i < end ? v : null), color: pgPalette.a}, {values: pgSMA(rows.map(r => r[3]), 20).map((v, i) => i < end ? v : null), color: pgPalette.b}] : [];
      pgChart(root.querySelector('[data-c]'), {height: 300, n: rows.length, panels: [{candles: view, markers, lines, label: 'EUR/USD · simulirani barovi', fmt: v => pgFix(v, 4)}]});
      const state = openTrade ? `<strong>Stanje: otvorena ${openTrade.type === 'up' ? 'BUY' : 'SELL'} pozicija</strong> - na svakoj novoj ceni proveravamo samo izlaz (TP/SL); nova pozicija se ne otvara.` : `<strong>Stanje: nema otvorene pozicije</strong> - na svakoj novoj ceni proveravamo uslov za BUY, pa za SELL.`;
      root.querySelector('[data-state]').innerHTML = state;
      const m = pgMetrics(run.trades);
      root.querySelector('[data-read]').innerHTML = pgReadout([
        ['Zatvorenih naloga', String(m.n)], ['Zbir, pips', pgFix(pgSum(run.trades.map(t => t.pips)), 1), pgSum(run.trades.map(t => t.pips)) < 0 ? 'neg' : 'pos'],
        ['Uspešnost', pgPct(m.win, 0)], ['Profitni faktor', pgPF(m.pf)]
      ]);
      root.querySelector('[data-log]').innerHTML = run.events.slice(-8).map(e => `<li><span>Bar ${e.i + 1}</span> ${esc(e.text)}</li>`).join('') || '<li>Još nema događaja. Pomerite trenutni bar.</li>';
    });
    const root = byId('pg-' + key), range = root.querySelector('[data-k="bar"]');
    const move = d => { range.value = Math.max(10, Math.min(179, Number(range.value) + d)); range.dispatchEvent(new Event('input')); };
    root.querySelector('[data-act="next"]').addEventListener('click', () => move(1));
    root.querySelector('[data-act="back"]').addEventListener('click', () => move(-1));
    root.querySelector('[data-act="play"]').addEventListener('click', () => {
      clearInterval(timer);
      timer = setInterval(() => { if (Number(range.value) >= 179) clearInterval(timer); else move(1); }, 60);
    });
    return () => { clearInterval(timer); cleanup(); };
  }
};

/* P7 · Anatomija i klasifikacija pojedinačne sveće */
function pgClassify(o, h, l, c, tol) {
  const range = h - l, body = Math.abs(c - o), up = h - Math.max(o, c), dn = Math.min(o, c) - l;
  const t = tol / 100, out = [];
  if (range === 0) return ['Four-price doji: O = H = L = C, potpuno odsustvo trgovanja ili kretanja'];
  const doji = body <= t * range;
  if (doji) {
    if (up <= t * range && dn > t * range) out.push('Dragonfly doji: O ≈ C ≈ H, duga donja senka');
    else if (dn <= t * range && up > t * range) out.push('Gravestone doji: O ≈ C ≈ L, duga gornja senka');
    else if (Math.abs(up - dn) <= Math.max(t * range, 0.2 * range) && up > 0.3 * range) out.push('Long-legged doji: senke slične i duge');
    else out.push('Doji: telo zanemarljivo u odnosu na raspon');
  } else if (up <= t * range && dn <= t * range) out.push(c > o ? 'White (bullish) marubozu: O = L i C = H' : 'Black (bearish) marubozu: O = H i C = L');
  else if (dn >= 2 * body && up <= Math.max(body * 0.5, t * range)) out.push('Hammer / hanging man: donja senka ≥ 2 × telo (naziv zavisi od trenda pre sveće)');
  else if (up >= 2 * body && dn <= Math.max(body * 0.5, t * range)) out.push('Inverted hammer / shooting star: gornja senka ≥ 2 × telo (naziv zavisi od trenda)');
  else if (body <= 0.33 * range && up > body * 0.8 && dn > body * 0.8) out.push('Spinning top: malo telo, senke na obe strane - neodlučnost');
  else if (body >= 0.7 * range) out.push(c > o ? 'Duga bela sveća: dominacija kupaca' : 'Duga crna sveća: dominacija prodavaca');
  else out.push(c > o ? 'Obična rastuća sveća' : 'Obična opadajuća sveća');
  return out;
}
const pgCandlePresets = {
  doji: [50, 70, 30, 50.2], grave: [40, 85, 40, 40.3], dragon: [70, 70, 25, 69.8], long: [50, 80, 20, 50], white: [30, 75, 30, 75], black: [75, 75, 30, 30], hammer: [62, 65, 25, 66], star: [40, 80, 37, 36], spin: [48, 72, 28, 53]
};
stepWidgets.svece = {
  render: key => `<section class="ta-lab pg-lab" id="pg-${key}">
    <div class="ta-heading"><h3>Konstruktor sveće</h3><span>O, H, L, C → oblik</span></div>
    <div class="pg-presets">${[['doji', 'Doji'], ['grave', 'Gravestone'], ['dragon', 'Dragonfly'], ['long', 'Long-legged'], ['white', 'White marubozu'], ['black', 'Black marubozu'], ['hammer', 'Hammer'], ['star', 'Shooting star'], ['spin', 'Spinning top']].map(([k, n]) => `<button type="button" class="secondary" data-preset="${k}">${n}</button>`).join('')}</div>
    <div class="pg-candle-grid">
      <div class="pg-controls">${[['range', 'o', 'Otvaranje O', 0, 100, 0.1, 50, 'raw'], ['range', 'h', 'Maksimum H', 0, 100, 0.1, 70, 'raw'], ['range', 'l', 'Minimum L', 0, 100, 0.1, 30, 'raw'], ['range', 'c', 'Zatvaranje C', 0, 100, 0.1, 50.2, 'raw'], ['range', 'tol', 'Tolerancija (% raspona)', 0, 15, 0.5, 5, 'raw']].map(pgControl).join('')}</div>
      <canvas class="ta-canvas" data-c aria-label="Nacrtana sveća sa oznakama"></canvas>
    </div>
    <div class="ta-feedback" data-class role="status"></div>
    <div class="ta-readout" data-read></div>
  </section>`,
  bind: key => {
    const root = byId('pg-' + key);
    const cleanup = pgWire(key, (r, s) => {
      let {o, h, l, c} = s;
      h = Math.max(h, o, c); l = Math.min(l, o, c);
      const {ctx, w} = pgSetup(r.querySelector('[data-c]'), 300);
      const y = v => 280 - v / 100 * 260, x = w / 2, bw = 46;
      ctx.strokeStyle = '#e3ebe5'; for (let k = 0; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(10, y(k * 25)); ctx.lineTo(w - 10, y(k * 25)); ctx.stroke(); }
      const col = c >= o ? pgPalette.up : pgPalette.down;
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y(h)); ctx.lineTo(x, y(l)); ctx.stroke();
      ctx.fillStyle = c >= o ? '#fff' : col; ctx.lineWidth = 2;
      const top = y(Math.max(o, c)), bh = Math.max(2, Math.abs(y(o) - y(c)));
      ctx.fillRect(x - bw / 2, top, bw, bh); ctx.strokeRect(x - bw / 2, top, bw, bh);
      ctx.fillStyle = pgPalette.axis; ctx.font = '12px system-ui'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      [['H', h], ['L', l], ['O', o], ['C', c]].forEach(([n, v], i) => { ctx.fillText(n + ' = ' + pgFix(v, 1), x + (i < 2 ? 14 : bw / 2 + 10), y(v) + (n === 'C' && Math.abs(c - o) < 4 ? 12 : 0)); });
      ctx.textAlign = 'right';
      ctx.fillText('gornja senka ' + pgFix(h - Math.max(o, c), 1), x - bw / 2 - 10, (y(h) + top) / 2);
      ctx.fillText('telo ' + pgFix(Math.abs(c - o), 1), x - bw / 2 - 10, top + bh / 2);
      ctx.fillText('donja senka ' + pgFix(Math.min(o, c) - l, 1), x - bw / 2 - 10, (top + bh + y(l)) / 2);
      const range = h - l;
      r.querySelector('[data-class]').innerHTML = '<strong>Klasifikacija:</strong> ' + pgClassify(o, h, l, c, s.tol).map(esc).join('; ');
      r.querySelector('[data-read]').innerHTML = pgReadout([
        ['Raspon H − L', pgFix(range, 1)], ['Telo |C − O|', pgFix(Math.abs(c - o), 1)], ['Telo / raspon', range ? pgPct(Math.abs(c - o) / range, 0) : '-'],
        ['Gornja senka', pgFix(h - Math.max(o, c), 1)], ['Donja senka', pgFix(Math.min(o, c) - l, 1)], ['Senka ukupno', pgFix(range - Math.abs(c - o), 1)]
      ]);
    });
    const cv = root.querySelector('[data-c]');
    let dragKey = null;
    const valAt = ev => Math.max(0, Math.min(100, (280 - (ev.clientY - cv.getBoundingClientRect().top)) / 260 * 100));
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
    root.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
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
      ? `Samo ${r1.n} slučajeva obrasca „doji posle ${s.N} opadajućih”. Sa toliko malo opažanja prosek je nepouzdan - interval ±2 st. greške je širi od same razlike.`
      : `Uporedite prosečan prinos posle obrasca sa osnovom, odnosno sa prosekom svih barova. Razlika se može smatrati „stvarnom“ tek kada je veća od širine intervala i kada opstane i posle uračunavanja troškova (spreda), na drugoj seriji (drugo seme) i u drugom periodu.`;
  })
};

/* P8 · Presek pokretnih proseka, Envelope i stohastički oscilator */
function pgStochastic(rows, kN, dN, slow) {
  const raw = rows.map((_, i) => {
    if (i + 1 < kN) return null;
    const w = rows.slice(i - kN + 1, i + 1), hh = Math.max(...w.map(r => r[1])), ll = Math.min(...w.map(r => r[2]));
    return hh === ll ? 50 : 100 * (rows[i][3] - ll) / (hh - ll);
  });
  const smooth = (xs, n) => xs.map((_, i) => { const w = xs.slice(Math.max(0, i - n + 1), i + 1); return w.length < n || w.some(v => v === null) ? null : pgMean(w); });
  const k = slow > 1 ? smooth(raw, slow) : raw;
  return {k, d: smooth(k, dN)};
}
stepWidgets.oscilatori = {
  render: key => pgShell(key, 'MA presek, Envelope i stohastički oscilator', 'indikatori iz vežbi bez programskog koda', [
    ['select', 'view', 'Indikator', [['cross', 'Presek kraćeg i dužeg MA'], ['env', 'Envelope (MA ± p%)'], ['stoch', 'Stohastički oscilator %K / %D']], 'cross'],
    ['range', 'fast', 'Kraći MA / Envelope period', 3, 30, 1, 5, 'raw'],
    ['range', 'slow', 'Duži MA', 10, 60, 1, 20, 'raw'],
    ['range', 'env', 'Envelope odstupanje p, %', 0.05, 0.6, 0.05, 0.15, 'raw'],
    ['range', 'kN', 'Stohastik %K period', 5, 21, 1, 14, 'raw'],
    ['range', 'dN', 'Stohastik %D period', 2, 5, 1, 3, 'raw'],
    ['range', 'seed', 'Serija (seme)', 1, 30, 1, 3, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Cena i indikator"></canvas><div data-leg></div><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rows = pgForexSeries(200 + s.seed, 160, {vol: 0.0012}), close = rows.map(r => r[3]);
    const panels = [{candles: rows, label: 'Cena', fmt: v => pgFix(v, 4)}];
    let read = [], legend = [], note = '';
    if (s.view === 'cross') {
      const f = pgSMA(close, s.fast), sl = pgSMA(close, Math.max(s.slow, s.fast + 1)), marks = [];
      for (let i = 1; i < rows.length; i++) if (f[i] !== null && sl[i] !== null && f[i - 1] !== null && sl[i - 1] !== null) {
        if (f[i] > sl[i] && f[i - 1] <= sl[i - 1]) marks.push({i, y: rows[i][2], type: 'up'});
        if (f[i] < sl[i] && f[i - 1] >= sl[i - 1]) marks.push({i, y: rows[i][1], type: 'down'});
      }
      panels[0].lines = [{values: f, color: pgPalette.a}, {values: sl, color: pgPalette.b}]; panels[0].markers = marks;
      legend = [['MA(' + s.fast + ')', pgPalette.a], ['MA(' + Math.max(s.slow, s.fast + 1) + ')', pgPalette.b], ['Presek naviše (BUY)', pgPalette.up], ['Presek naniže (SELL)', pgPalette.down]];
      read = [['Preseka naviše', String(marks.filter(m => m.type === 'up').length)], ['Preseka naniže', String(marks.filter(m => m.type === 'down').length)]];
      note = 'Uslov za BUY iz vežbi glasi: na prethodnom baru MA(kraći) < MA(duži), a na tekućem MA(kraći) > MA(duži), što znači da je reč o preseku, a ne samo o međusobnom odnosu proseka. U bočnom tržištu preseci su česti i uglavnom lažni, dok u izraženom trendu kasne za približno polovinu dužeg perioda.';
    } else if (s.view === 'env') {
      const ma = pgSMA(close, s.fast), up = ma.map(v => v === null ? null : v * (1 + s.env / 100)), dn = ma.map(v => v === null ? null : v * (1 - s.env / 100)), marks = [];
      rows.forEach((r, i) => { if (up[i] !== null && r[3] > up[i]) marks.push({i, y: r[1], type: 'down'}); if (dn[i] !== null && r[3] < dn[i]) marks.push({i, y: r[2], type: 'up'}); });
      panels[0].lines = [{values: ma, color: pgPalette.a}, {values: up, color: pgPalette.c, dash: [4, 3]}, {values: dn, color: pgPalette.c, dash: [4, 3]}];
      panels[0].bands = [{upper: up, lower: dn, color: 'rgba(100,75,138,.07)'}]; panels[0].markers = marks;
      legend = [['MA(' + s.fast + ')', pgPalette.a], ['Envelope ± ' + pgFix(s.env, 2) + '%', pgPalette.c], ['Zatvaranje ispod donje (kontra-trend BUY)', pgPalette.up], ['Zatvaranje iznad gornje (SELL)', pgPalette.down]];
      read = [['Zatvaranja iznad gornje', String(marks.filter(m => m.type === 'down').length)], ['Zatvaranja ispod donje', String(marks.filter(m => m.type === 'up').length)]];
      note = 'Envelope je pokretni prosek pomeren za fiksni procenat naviše i naniže. Za razliku od Bollinger traka, njegova širina ne zavisi od volatilnosti, pa u mirnom periodu cena retko dodiruje trake, a u burnom gotovo stalno. Proboj trake može se tumačiti kontra-trend, kao najava povratka ka proseku, ili kao početak novog trenda, pa pravilo mora unapred precizirati koje tumačenje testiramo.';
    } else {
      const st = pgStochastic(rows, s.kN, s.dN, 3), marks = [];
      for (let i = 1; i < rows.length; i++) if ([st.k[i], st.d[i], st.k[i - 1], st.d[i - 1]].every(v => v !== null)) {
        if (st.k[i] > st.d[i] && st.k[i - 1] <= st.d[i - 1] && st.k[i] < 20) marks.push({i, y: st.k[i], type: 'up'});
        if (st.k[i] < st.d[i] && st.k[i - 1] >= st.d[i - 1] && st.k[i] > 80) marks.push({i, y: st.k[i], type: 'down'});
      }
      panels.push({min: 0, max: 100, weight: 0.7, label: 'Stohastik', lines: [{values: st.k, color: pgPalette.a}, {values: st.d, color: pgPalette.b, dash: [4, 3]}],
        hlines: [{y: 80, label: '80'}, {y: 20, label: '20'}], zones: [{from: 80, to: 100, color: 'rgba(168,62,45,.07)'}, {from: 0, to: 20, color: 'rgba(32,99,66,.07)'}], markers: marks});
      legend = [['%K (usporeni, 3)', pgPalette.a], ['%D = SMA(' + s.dN + ') od %K', pgPalette.b], ['%K preseca %D naviše ispod 20', pgPalette.up], ['%K preseca %D naniže iznad 80', pgPalette.down]];
      const inOB = st.k.filter(v => v !== null && v > 80).length, inOS = st.k.filter(v => v !== null && v < 20).length;
      read = [['%K poslednji', pgFix(st.k.at(-1), 1)], ['%D poslednji', pgFix(st.d.at(-1), 1)], ['Barova iznad 80', String(inOB)], ['Barova ispod 20', String(inOS)], ['Signala', String(marks.length)]];
      note = '%K = 100 · (C − najniži minimum n barova) / (najviši maksimum − najniži minimum) pokazuje gde se zatvaranje nalazi unutar nedavnog raspona. Dugotrajni boravak iznad 80 karakteriše snažan uzlazni trend, a boravak ispod 20 snažan silazni trend, pa oscilator u trendu može dugo ostati u ekstremnoj zoni. Signal „prekupljenosti“ zato sam po sebi nije poziv na prodaju.';
    }
    pgChart(root.querySelector('[data-c]'), {height: s.view === 'stoch' ? 420 : 320, n: rows.length, panels});
    root.querySelector('[data-leg]').innerHTML = pgLegend(legend);
    root.querySelector('[data-read]').innerHTML = pgReadout(read) + `<p class="ta-feedback">${note}</p>`;
  })
};

/* P10 · Sentiment: kontrarijanski pokazatelj */
stepWidgets.sentiment = {
  render: key => pgShell(key, 'Anketa sentimenta i kontrarijansko tumačenje', 'analiza sentimenta', [
    ['range', 'bull', 'Optimisti (bull), %', 10, 70, 1, 52, 'raw'],
    ['range', 'bear', 'Pesimisti (bear), %', 10, 70, 1, 22, 'raw'],
    ['range', 'pc', 'Put/call odnos', 0.4, 1.6, 0.05, 0.62, 'raw'],
    ['range', 'vol', 'Indeks implicitne volatilnosti', 10, 60, 1, 13, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Z-skorovi pokazatelja sentimenta"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const spread = s.bull - s.bear;
    /* Ilustrativni dugoročni proseci i standardne devijacije, ne zvanični podaci. */
    const z = [(spread - 6) / 15, (s.pc - 0.95) / 0.18 * -1, (s.vol - 19) / 7 * -1];
    const names = ['Bull − bear razlika', 'Put/call (obrnut znak)', 'Volatilnost (obrnut znak)'];
    const comp = pgMean(z);
    pgChart(root.querySelector('[data-c]'), {height: 200, n: 4, xTick: i => [...names, 'Složeni indeks'][i],
      panels: [{min: -3, max: 3, bars: {values: [...z, comp], color: v => v > 1 ? pgPalette.down : v < -1 ? pgPalette.up : '#9fb0bd'}, hlines: [{y: 1}, {y: -1}], label: 'z-skor: + euforija, − strah'}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Bull − bear', pgFix(spread, 0) + ' p.p.'], ['Složeni z', pgFix(comp, 2), comp > 1 ? 'neg' : comp < -1 ? 'pos' : ''],
      ['Tumačenje', comp > 1 ? 'Euforija - kontrarijanski oprez' : comp < -1 ? 'Strah - kontrarijanska prilika' : 'Neutralno']
    ]) + `<p class="ta-feedback">Pokazatelji su standardizovani prema ilustrativnim dugoročnim prosecima, a ne prema zvaničnim vrednostima, pa ih je moguće sabrati u jedan indeks. Sentiment se na ekstremima tumači kontrarijanski: kada su gotovo svi učesnici optimisti, preostalo je malo potencijalnih kupaca. U srednjoj zoni pokazatelj ne nosi korisnu informaciju, a ekstremi mogu potrajati, pa sentiment opisuje „gorivo“ tržišta, a ne tačan trenutak preokreta.</p>`;
  })
};

/* P11 · Merenje performansi strategije */
stepWidgets.performanse = {
  render: key => pgShell(key, 'Profit, profitni faktor i drawdown', 'merenje performansi', [
    ['range', 'n', 'Broj naloga', 10, 300, 5, 80, 'raw'],
    ['range', 'win', 'Udeo dobitnih naloga', 0.2, 0.8, 0.01, 0.45, 'pct'],
    ['range', 'avgW', 'Prosečan dobitak, USD', 100, 3000, 50, 1500, 'raw'],
    ['range', 'avgL', 'Prosečan gubitak, USD', 100, 3000, 50, 1000, 'raw'],
    ['range', 'seed', 'Redosled naloga (seme)', 1, 50, 1, 9, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Kriva kapitala i podvodni grafikon"></canvas>
     ${pgLegend([['Stanje računa', pgPalette.a], ['Prethodni vrh', '#9fb0bd'], ['Pad od vrha (drawdown, %)', pgPalette.down]])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(s.seed * 13 + 1), cap = 100000;
    const pl = Array.from({length: s.n}, () => rng() < s.win ? s.avgW * (0.4 + 1.2 * rng()) : -s.avgL * (0.4 + 1.2 * rng()));
    let eq = cap, peak = cap, mdd = 0, mddPct = 0, streak = 0, maxStreak = 0;
    const equity = [cap], peaks = [cap], dd = [0];
    pl.forEach(x => {
      eq += x; peak = Math.max(peak, eq); mdd = Math.max(mdd, peak - eq); mddPct = Math.max(mddPct, (peak - eq) / peak);
      streak = x < 0 ? streak + 1 : 0; maxStreak = Math.max(maxStreak, streak);
      equity.push(eq); peaks.push(peak); dd.push(-(peak - eq) / peak * 100);
    });
    const gp = pgSum(pl.filter(x => x > 0)), gl = -pgSum(pl.filter(x => x < 0)), net = gp - gl;
    const naive = Math.max(...equity) - Math.min(...equity);
    const expect = s.win * s.avgW - (1 - s.win) * s.avgL;
    const sharpe = pgMean(pl) / pgStd(pl) * Math.sqrt(s.n);
    pgChart(root.querySelector('[data-c]'), {height: 380, n: equity.length, xLabel: 'Redni broj naloga', panels: [
      {label: 'Stanje računa, USD', lines: [{values: peaks, color: '#9fb0bd', dash: [3, 3], width: 1}, {values: equity, color: pgPalette.a}], hlines: [{y: cap, label: 'početni kapital'}], fmt: v => pgFix(v / 1000, 0) + 'k'},
      {label: 'Drawdown, %', weight: 0.45, max: 0, bars: {values: dd, color: () => 'rgba(168,62,45,.6)'}, fmt: v => pgFix(v, 0)}
    ]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Neto profit', num(Math.round(net)) + ' USD', net < 0 ? 'neg' : 'pos'], ['Bruto dobit', num(Math.round(gp))], ['Bruto gubitak', num(Math.round(gl))],
      ['Profitni faktor', pgPF(gl ? gp / gl : Infinity), gp > gl ? 'pos' : 'neg'], ['Uspešnost', pgPct(pl.filter(x => x > 0).length / s.n, 1)],
      ['Očekivanje po nalogu (teorijski)', pgFix(expect, 0) + ' USD', expect < 0 ? 'neg' : 'pos'], ['Maks. drawdown', num(Math.round(mdd)) + ' USD'], ['Maks. drawdown %', pgPct(mddPct, 2)],
      ['Max − min stanja (naivno)', num(Math.round(naive)) + ' USD'], ['Faktor oporavka', pgFix(mdd ? net / mdd : NaN, 2)], ['Najduži niz gubitaka', String(maxStreak)], ['t-statistika proseka', pgFix(sharpe, 2)]
    ]) + `<p class="ta-feedback">Drawdown je najveći pad od <em>prethodnog</em> vrha do kasnijeg dna, a ne razlika između najvećeg i najmanjeg stanja u celom periodu, jer ta razlika zanemaruje redosled: ako je minimum nastupio pre maksimuma, radi se o rastu, a ne o padu. Isti skup naloga u drugačijem redosledu (promenite seme) daje isti profit i profitni faktor, ali drugačiji drawdown. Strategija sa uspešnošću ispod 50% i dalje može biti profitabilna ako je prosečan dobitak dovoljno veći od prosečnog gubitka, pri čemu prag glasi p · W > (1 − p) · L.</p>`;
  })
};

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
    root.querySelector('[data-f]').textContent = (a.n < 30 || b.n < 30 ? `Upozorenje: u jednom od perioda ima manje od 30 naloga, pa je rezultat pod snažnim uticajem slučaja. ` : '') +
      `Uslov za BUY: SMA(${s.n}) nad otvaranjima tekućeg bara manji je od SMA pre 5 barova (silazni trend) i prethodni bar je doji sa tolerancijom ${pgFix(s.x, 1)} pipsa - očekujemo kraj trenda i otvaramo poziciju suprotnu trendu. SELL je simetričan. Jedna pozicija u svakom trenutku, fiksan lot (1 lot = 10 USD po pipsu), izlaz isključivo na TP/SL.`;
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

/* P13 · Dokumentacija strategije: kontrolna lista i šablon */
const pgDocItems = [
  ['1. Teorijske osnove', 'Opis svih korišćenih koncepata (indikatori, obrasci, statističke veličine), formule i reference.'],
  ['2.1 Verbalni opis modela', 'Rečima: kada strategija otvara BUY/SELL, kada zatvara, koliko pozicija istovremeno, kolika je količina (lot).'],
  ['2.2 Matematički / logički model', 'Uslovi ulaza i izlaza zapisani kao formule ili pseudokod, uz pretpostavke izvršenja (cena, spred, redosled TP i SL).'],
  ['2.3 Algoritam / dijagram toka', 'Dijagram: nova cena → ima li pozicije → uslovi → otvaranje/zatvaranje.'],
  ['3.1 Parametri optimizacije', 'Koji parametri se optimizuju, interval i korak (npr. SL = −800 : 100 : −500).'],
  ['3.2 Podaci za optimizaciju', 'Instrument, vremenski interval, perioda bara (M15, H4, D1), izvor podataka i spred.'],
  ['3.3 Rezultati optimizacije', 'Dvodimenzionalne mape zavisnosti dva parametra, tabele pet najboljih kombinacija po profitu, profitnom faktoru i drawdown-u u procentima, broj transakcija i obrazloženje izbora.'],
  ['4.1 Podaci za test', 'Period posle optimizacionog perioda, najmanje 500 perioda, više instrumenata (npr. EUR/USD i USD/JPY).'],
  ['4.2 Rezultati testa', 'Grafik ulazaka i izlazaka, kriva stanja računa, izveštaj platforme i komentar.'],
  ['5. Kod strategije', 'Prilog sa kodom, u jeziku po izboru predmeta, pri čemu se ocenjuje logika, a ne sintaksa.'],
  ['6. Literatura', 'Svi citirani radovi, knjige i sajtovi.']
];
stepWidgets.dokumentacija = {
  render: key => `<section class="ta-lab pg-lab" id="pg-${key}">
    <div class="ta-heading"><h3>Struktura seminarskog rada i šablon</h3><span>dokumentacija</span></div>
    <ul class="pg-doc-outline">${pgDocItems.map(([t, d]) => `<li><strong>${esc(t)}</strong> - ${esc(d)}</li>`).join('')}</ul>
    <div class="pg-controls">
      <label class="pg-control">Naziv strategije<input type="text" data-tpl="name" value="Trend i doji"></label>
      <label class="pg-control">Instrumenti<input type="text" data-tpl="inst" value="EUR/USD, USD/JPY"></label>
      <label class="pg-control">Perioda bara<input type="text" data-tpl="tf" value="M15"></label>
      <label class="pg-control">Optimizacija (od-do)<input type="text" data-tpl="opt" value="1.1.2019. - 31.12.2020."></label>
      <label class="pg-control">Test (od-do)<input type="text" data-tpl="test" value="1.1.2021. - 30.6.2021."></label>
      <label class="pg-control">Parametri (naziv = od : korak : do)<input type="text" data-tpl="par" value="n = 10 : 1 : 20, x = 0 : 1 : 10, TP = 400 : 50 : 1000, SL = −1000 : 50 : −400"></label>
    </div>
    <textarea class="pg-template" data-out rows="14" aria-label="Generisani šablon dokumentacije" readonly></textarea>
    <div class="ta-controls"><button type="button" class="secondary" data-copy>Kopirajte šablon</button></div>
    <p class="status" role="status" data-status></p>
  </section>`,
  bind: key => {
    const root = byId('pg-' + key);
    const fill = () => {
      const v = Object.fromEntries([...root.querySelectorAll('[data-tpl]')].map(i => [i.dataset.tpl, i.value]));
      root.querySelector('[data-out]').value = `Seminarski rad - strategija „${v.name}”
Početni kapital: 100.000 USD

1. Teorijske osnove
   - Indikatori i obrasci: … (formula, referenca)
2. Model
   2.1 Verbalni opis: strategija otvara BUY kada …, SELL kada …, zatvara kada …, uz najviše jednu poziciju i fiksan lot.
   2.2 Logički model: BUY ⇔ (uslov 1) ∧ (uslov 2), izlaz ⇔ P/L ≥ TP ∨ P/L ≤ SL
   2.3 Dijagram toka: (slika)
3. Optimizacija
   3.1 Parametri: ${v.par}
   3.2 Podaci: ${v.inst}, perioda ${v.tf}, period ${v.opt}
   3.3 Rezultati: 2D mape, pet najboljih kombinacija po profitu, profitnom faktoru i drawdown-u u %, broj transakcija, izabrana kombinacija i obrazloženje izbora
4. Testiranje
   4.1 Podaci: ${v.inst}, perioda ${v.tf}, period ${v.test} (posle optimizacije, ≥ 500 perioda)
   4.2 Rezultati: grafik ulazaka/izlazaka, kriva stanja računa, izveštaj, komentar
5. Kod strategije (prilog)
6. Literatura`;
    };
    root.querySelectorAll('[data-tpl]').forEach(i => i.addEventListener('input', fill));
    root.querySelector('[data-copy]').addEventListener('click', async () => {
      const st = root.querySelector('[data-status]');
      try { await navigator.clipboard.writeText(root.querySelector('[data-out]').value); st.textContent = 'Šablon je kopiran.'; }
      catch { root.querySelector('[data-out]').select(); st.textContent = 'Tekst je označen - kopirajte ga ručno.'; }
    });
    fill();
    return () => {};
  }
};

/* ---------- Dijagram toka algoritma (SVG) ---------- */
function pgFlowchart() {
  const box = (x, y, w, h, t, cls = '') => `<g class="pg-fc ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${t.split('|').map((line, i, a) => `<text x="${x + w / 2}" y="${y + h / 2 + (i - (a.length - 1) / 2) * 15 + 4}">${esc(line)}</text>`).join('')}</g>`;
  const dia = (cx, cy, t) => `<g class="pg-fc dec"><polygon points="${cx},${cy - 32} ${cx + 92},${cy} ${cx},${cy + 32} ${cx - 92},${cy}"/>${t.split('|').map((line, i, a) => `<text x="${cx}" y="${cy + (i - (a.length - 1) / 2) * 14 + 4}">${esc(line)}</text>`).join('')}</g>`;
  const arrow = (x1, y1, x2, y2, label = '') => `<line class="pg-fc-arrow" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#pg-ah)"/>${label ? `<text class="pg-fc-label" x="${(x1 + x2) / 2 + 6}" y="${(y1 + y2) / 2 - 4}">${label}</text>` : ''}`;
  return `<figure class="visual pg-flow"><figcaption>Dijagram toka strategije sa jednom pozicijom (izvršava se na svaku novu cenu)</figcaption>
  <svg viewBox="0 0 760 420" role="img" aria-label="Dijagram toka: nova cena, provera pozicije, uslovi ulaza i izlaza">
    <defs><marker id="pg-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>
    ${box(300, 10, 160, 40, 'Nova cena (tik / bar)', 'start')}
    ${arrow(380, 50, 380, 78)}
    ${dia(380, 112, 'Postoji otvorena|pozicija?')}
    ${arrow(288, 112, 190, 112, 'ne')}${arrow(472, 112, 570, 112, 'da')}
    ${dia(140, 190, 'Uslov za|BUY?')}
    ${arrow(140, 144, 140, 158)}
    <line class="pg-fc-arrow" x1="190" y1="112" x2="140" y2="112"/><line class="pg-fc-arrow" x1="140" y1="112" x2="140" y2="158" marker-end="url(#pg-ah)"/>
    ${box(20, 260, 120, 44, 'Otvori BUY|po Ask', 'buy')}
    ${arrow(110, 216, 80, 258, 'da')}
    ${dia(260, 290, 'Uslov za|SELL?')}
    ${arrow(200, 205, 240, 258, 'ne')}
    ${box(200, 350, 120, 44, 'Otvori SELL|po Bid', 'sell')}
    ${arrow(260, 322, 260, 348, 'da')}
    ${box(370, 270, 110, 40, 'Čekaj sledeću|cenu')}
    ${arrow(352, 290, 370, 290, 'ne')}
    <line class="pg-fc-arrow" x1="570" y1="112" x2="610" y2="112"/><line class="pg-fc-arrow" x1="610" y1="112" x2="610" y2="158" marker-end="url(#pg-ah)"/>
    ${dia(610, 190, 'P/L ≥ TP ili|P/L ≤ SL?')}
    ${box(560, 260, 160, 44, 'Zatvori poziciju|(BUY po Bid, SELL po Ask)', 'close')}
    ${arrow(610, 222, 640, 258, 'da')}
    ${arrow(702, 190, 730, 190, 'ne')}<text class="pg-fc-label" x="676" y="214">drži</text>
    ${box(560, 340, 160, 44, 'Upis rezultata|u dnevnik naloga')}
    ${arrow(640, 304, 640, 338)}
  </svg></figure>`;
}

/* ---------- Prikaz lekcije po koracima ---------- */
function pgStepList(blocks,key) {
  const list=blocks.filter(([,inner])=>inner && inner.trim());
  return `<div class="pg-steps">${list.map(([title,inner],i)=>`<section class="pg-step" aria-labelledby="step-${key}-${i}">
    <h3 id="step-${key}-${i}">${esc(title)}</h3>${inner}</section>`).join('')}</div>`;
}
/* ---------- Dopuna: detaljnija teorija, formule, dodatni primeri i tumačenje rezultata ---------- */
function dopunaDeo(k) { return (typeof dopuna !== 'undefined' && dopuna[k]) || {}; }
function dopunaTeorija(k) {
  const d = dopunaDeo(k);
  const paras = (d.teorija || []).map(p => `<p>${esc(p)}</p>`).join('');
  const f = (d.formule || []).map(([name, expr, note]) => `<div class="pg-formula"><span>${esc(name)}</span><mark>${esc(expr)}</mark>${note ? `<small>${esc(note)}</small>` : ''}</div>`).join('');
  return paras + (f ? `<div class="pg-formulas">${f}</div>` : '');
}
function dopunaPrimer(k) {
  const pr = dopunaDeo(k).primer;
  if (!pr) return '';
  return `<div class="pg-extra-example"><h4>${esc(pr.naslov || 'Još jedan primer')}</h4>${pr.uvod ? `<p>${esc(pr.uvod)}</p>` : ''}<ol>${pr.koraci.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${pr.zakljucak ? `<p>${esc(pr.zakljucak)}</p>` : ''}</div>`;
}
function dopunaCitanje(k) {
  const c = dopunaDeo(k).citanje;
  if (!c?.length) return '';
  return `<div class="pg-reading"><h4>Kako da čitate rezultat</h4><ul>${c.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
}
function renderSteps(item, key) {
  const st = item.steps;
  const paras = xs => (xs || []).map(p => `<p>${esc(p)}</p>`).join('');
  const formulas = (st.formulas || []).map(([name, f, note]) => `<div class="pg-formula"><span>${esc(name)}</span><mark>${esc(f)}</mark>${note ? `<small>${esc(note)}</small>` : ''}</div>`).join('');
  const guided = st.guided ? `<ol class="pg-guided">${st.guided.map(g => `<li>${esc(g)}</li>`).join('')}</ol>` : '';
  const widget = [].concat(item.widget || []).map((w, j) => stepWidgets[w] ? stepWidgets[w].render(key.replace('/', '-') + '-' + j) : '').join('');
  const pitfalls = st.pitfalls ? `<ul class="pg-pitfalls">${st.pitfalls.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : '';
  return pgStepList([
    ['Ideja', paras(st.context)],
    ['Pojmovi i formule', paras(st.theory) + dopunaTeorija(item.sourceKey) + (formulas ? `<div class="pg-formulas">${formulas}</div>` : '') + (st.table ? renderTable(st.table, item.title) : '') + (st.flow ? pgFlowchart() : '') + (st.note ? `<p class="callout"><strong>Preciznija formulacija:</strong> ${esc(st.note)}</p>` : '')],
    ['Primer korak po korak', paras(st.exampleIntro) + guided + dopunaPrimer(item.sourceKey)],
    ['Isprobajte', paras(st.experiment) + widget + dopunaCitanje(item.sourceKey)],
    ['U praksi i česte greške', renderSlucaj(item.sourceKey) + paras(st.practice) + pitfalls]
  ], key);
}
function bindSteps(item, key) {
  return [].concat(item.widget || []).map((w, j) => stepWidgets[w] ? stepWidgets[w].bind(key.replace('/', '-') + '-' + j) : null).filter(Boolean);
}

/* ---------- Kvizovi (iz postojećih i novih celina) ---------- */
function renderQuiz(item, key) {
  if (!item.questions?.length) return '';
  return `<section class="quiz" id="quiz-${key.replace('/', '-')}"><h3>Proveri razumevanje</h3>
    ${item.questions.map((qq, i) => `<fieldset data-q="${i}"><legend>${i + 1}. ${esc(qq.prompt)}</legend>
      <div class="options">${qq.options.map((o, j) => `<label><input type="radio" name="q-${key}-${i}" value="${j}"> ${esc(o)}</label>`).join('')}</div>
      <p class="explanation" hidden></p></fieldset>`).join('')}
    <p class="quiz-status" role="status"></p></section>`;
}
function bindQuiz(item, key) {
  const root = byId('quiz-' + key.replace('/', '-'));
  if (!root) return;
  const status = root.querySelector('.quiz-status');
  const show = (fs, qq, chosen) => {
    fs.querySelectorAll('label').forEach((l, j) => {
      l.classList.toggle('correct-answer', j === qq.correct);
      l.classList.toggle('wrong-answer', j === chosen && j !== qq.correct);
    });
    const ex = fs.querySelector('.explanation');
    ex.hidden = false;
    ex.textContent = (chosen === qq.correct ? 'Tačno. ' : 'Nije tačno. ') + qq.why;
  };
  const update = () => {
    const done = item.questions.filter((qq, i) => progress.answers[item.sourceKey + '/q' + i] === qq.correct).length;
    status.textContent = done + ' od ' + item.questions.length + ' tačnih odgovora.';
  };
  item.questions.forEach((qq, i) => {
    const fs = root.querySelector(`[data-q="${i}"]`), saved = progress.answers[item.sourceKey + '/q' + i];
    if (Number.isInteger(saved)) { fs.querySelector(`input[value="${saved}"]`).checked = true; show(fs, qq, saved); }
    fs.addEventListener('change', e => {
      const v = Number(e.target.value);
      progress.answers[item.sourceKey + '/q' + i] = v; saveProgress(); show(fs, qq, v); update();
    });
  });
  update();
}

/* ---------- Plan i program: predavanja P1-P13 i vežbe V1-V13 ---------- */
const dosPlan = [
  {p:'P1', pt:'Uvodni čas', v:'V1', vt:'-', lessons:['uvod'], vlinks:[], src:'DOS T1-3 dodatna (problem odlučivanja i agregacija)'},
  {p:'P2', pt:'Statistička analiza', v:'V2', vt:'Python · Uvod i statistička analiza', lessons:['statistika'], vlinks:['statistika/c5'], src:'DOS T1-2 · sveska termin 1'},
  {p:'P3', pt:'Pretprocesiranje podataka', v:'V3', vt:'Python · Pretprocesiranje', lessons:['pretprocesiranje'], vlinks:['pretprocesiranje/c5'], src:'DOS T1-3, DOS T1-3 dodatna · sveska termin 2'},
  {p:'P4', pt:'Uvod u finansijska tržišta', v:'V4', vt:'Python · Strategija bez indikatora (na bazi statistike)', lessons:['trzista'], vlinks:['backtest/c1'], src:'DOS T2-1 · sveska termin 3'},
  {p:'P5', pt:'Uvod u finansijska tržišta (nastavak)', v:'V5', vt:'MQL4 · izuzeto', mql:true, lessons:['trzista/c3','trzista/c5'], vlinks:['trzista/c6'], src:'DOS T2-1 · vežbe 01 MT4 (FOREX, platforme, nalozi, bez programiranja)'},
  {p:'P6', pt:'Algoritamsko trgovanje', v:'V6', vt:'MQL4 · izuzeto', mql:true, lessons:['algoritamsko'], vlinks:['svece/c2'], src:'vežbe 02 MT4 (telo i senka sveće, trend od N barova, samo logika)'},
  {p:'P7', pt:'Tehnička analiza · Candlestick obrasci', v:'V7', vt:'MQL4 · izuzeto', mql:true, lessons:['svece'], vlinks:['svece/c4'], src:'Nison · vežbe 03 MT4 (doji, marubozu, obrasci u nizu, samo logika)'},
  {p:'P8', pt:'Tehnička analiza · Tehnički indikatori', v:'V8', vt:'MQL4 · izuzeto', mql:true, lessons:['indikatori'], vlinks:['algoritamsko/c2'], src:'vežbe 04 MT4 (prva strategija, nalozi, testiranje, samo logika)'},
  {p:'P9', pt:'Fundamentalna analiza', v:'V9', vt:'MQL4 · izuzeto', mql:true, lessons:['izvestaji'], vlinks:['indikatori/c7','backtest/c4'], src:'vežbe 05 MT4 (MA presek, Envelope, Stochastic, parametri uspešnosti)'},
  {p:'P10', pt:'Analiza sentimenta', v:'V10', vt:'Optimizacija strategije (postupak bez programskog koda)', mql:true, lessons:['sentiment'], vlinks:['optimizacija/c3'], src:'vežbe 06 MT4 (parametri za optimizaciju, postupak bez koda)'},
  {p:'P11', pt:'Merenje performansi', v:'V11', vt:'Python · Strategija', lessons:['backtest/c4'], vlinks:['backtest/c3'], src:'Vežbe 6 (parametri uspešnosti) · sveska i scenario termin 11'},
  {p:'P12', pt:'Strategije', v:'V12', vt:'Python · Optimizacija', lessons:['optimizacija','rizik'], vlinks:['optimizacija/c2'], src:'Primer seminarskog rada · sveska i scenario termin 12'},
  {p:'P13', pt:'Dokumentacija', v:'V13', vt:'Dokumentacija', lessons:['dokumentacija'], vlinks:['dokumentacija'], src:'[DOS] dokumentacija · primer seminarskog rada'}
];
function pgLessonTitle(path) {
  const [id, c] = path.split('/');
  const lesson = course.find(l => l.id === id);
  if (!lesson) return path;
  return c ? lesson.title + ' · ' + (lesson.sections[Number(c.slice(1)) - 1]?.title || '') : lesson.title;
}
function termsFor(lessonId) {
  const out = [];
  dosPlan.forEach(r => {
    if (r.lessons.some(p => p.split('/')[0] === lessonId)) out.push(r.p);
    if (r.vlinks.some(p => p.split('/')[0] === lessonId)) out.push(r.v + (r.mql ? '*' : ''));
  });
  return [...new Set(out)];
}
function renderPlan(compact) {
  return `<section class="material-section pg-plan" id="plan" tabindex="-1">
    <h2>Plan i program: predavanja i vežbe</h2>
    <p class="lead">Trinaest nedelja nastave. Svaki red povezuje predavanje (P) i vežbe (V) iste nedelje sa lekcijama u aplikaciji. Termini V5-V10 su na predmetu rađeni u jeziku MQL4; programski kod (sintaksa, indikatori, skripte i Expert Advisor-i u MQL4) <strong>nije deo ovog kursa</strong>, ali su sve opšte ideje iz tih vežbi - logika sveća, pravila ulaza i izlaza, testiranje, merenje performansi i optimizacija - obrađene jezički neutralno i povezane ispod (oznaka *).</p>
    <div class="table-wrap"><table class="pg-plan-table"><thead><tr><th scope="col">Nedelja</th><th scope="col">Predavanje</th><th scope="col">Lekcije</th><th scope="col">Vežbe</th><th scope="col">Gde je obrađeno</th>${compact ? '' : '<th scope="col">Izvorni materijal</th>'}</tr></thead>
    <tbody>${dosPlan.map((r, i) => `<tr><th scope="row">${i + 1}</th><td><strong>${r.p}</strong> ${esc(r.pt)}</td>
      <td>${r.lessons.map(l => `<a href="#${l}">${esc(pgLessonTitle(l))}</a>`).join('<br>')}</td>
      <td><strong>${r.v}</strong> ${r.mql ? `<span class="pg-mql">${esc(r.vt)}</span>` : esc(r.vt)}</td>
      <td>${r.vlinks.length ? r.vlinks.map(l => `<a href="#${l}">${esc(pgLessonTitle(l))}</a>${r.mql ? ' *' : ''}`).join('<br>') : '-'}</td>
      ${compact ? '' : `<td class="micro">${esc(r.src)}</td>`}</tr>`).join('')}</tbody></table></div>
    <p class="micro">* Iz MQL4 termina preuzeti su samo koncepti i postupci, bez programskog koda. Redosled lekcija u modulima prati nedelje 1-13.</p>
  </section>`;
}

/* P2 · Prost i log-prinos */
stepWidgets.prinosi = {
  render: key => pgShell(key, 'Prost prinos, log-prinos i efekat volatilnosti', 'prinosi', [
    ['range', 'up', 'Rast u periodima naviše, %', 0, 50, 1, 10, 'raw'],
    ['range', 'down', 'Pad u periodima naniže, %', 0, 50, 1, 10, 'raw'],
    ['range', 'pairs', 'Broj ciklusa (rast pa pad)', 1, 20, 1, 5, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Putanja cene"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const path = [100], simple = [], logs = [];
    for (let i = 0; i < s.pairs; i++) [s.up / 100, -s.down / 100].forEach(r => { path.push(path.at(-1) * (1 + r)); simple.push(r); logs.push(Math.log(1 + r)); });
    const total = path.at(-1) / 100 - 1, arith = pgMean(simple), geo = (path.at(-1) / 100) ** (1 / simple.length) - 1;
    pgChart(root.querySelector('[data-c]'), {height: 230, n: path.length, xTick: i => String(i), xLabel: 'Period',
      panels: [{label: 'Cena', lines: [{values: path, color: pgPalette.a, dots: () => true, dotColor: pgPalette.a}], hlines: [{y: 100, label: 'početak'}]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Zbir prostih prinosa', pgPct(pgSum(simple), 2)], ['Stvarni ukupni prinos', pgPct(total, 2), total < 0 ? 'neg' : 'pos'],
      ['Zbir log-prinosa', pgFix(pgSum(logs), 4)], ['ln(1 + ukupni)', pgFix(Math.log(1 + total), 4)],
      ['Aritmetički prosek po periodu', pgPct(arith, 3)], ['Geometrijski prosek po periodu', pgPct(geo, 3)]
    ]) + `<p class="ta-feedback">Zbir log-prinosa uvek je jednak ln(1 + ukupni prinos), dok za zbir prostih prinosa to ne važi. Pri jednakom rastu i padu za iznos a ukupni rezultat po ciklusu iznosi (1 + a)(1 − a) − 1 = −a² < 0, što znači da volatilnost sama po sebi umanjuje složeni prinos.</p>`;
  })
};

/* P3 · PCA na dva atributa */
stepWidgets.pca = {
  render: key => pgShell(key, 'Glavne komponente dva korelisana atributa', 'redukcija dimenzionalnosti', [
    ['range', 'rho', 'Korelacija atributa', -0.95, 0.95, 0.05, 0.8, 'raw'],
    ['select', 'scale', 'Jedinica drugog atributa', [[1, 'Ista skala'], [10, '10 × veća'], [100, '100 × veća']], 1],
    ['check', 'std', 'Standardizujte atribute pre PCA', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Dijagram rasipanja i pravac PC1"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rng = pgRng(64), n = 150;
    let xs = [], ys = [];
    for (let i = 0; i < n; i++) { const a = pgNormal(rng), b = pgNormal(rng); xs.push(a); ys.push((s.rho * a + Math.sqrt(1 - s.rho ** 2) * b) * s.scale); }
    if (s.std) { const mx = pgMean(xs), sx = pgStd(xs), my = pgMean(ys), sy = pgStd(ys); xs = xs.map(x => (x - mx) / sx); ys = ys.map(y => (y - my) / sy); }
    const mx = pgMean(xs), my = pgMean(ys);
    const cxx = pgSum(xs.map(x => (x - mx) ** 2)) / (n - 1), cyy = pgSum(ys.map(y => (y - my) ** 2)) / (n - 1), cxy = pgSum(xs.map((x, i) => (x - mx) * (ys[i] - my))) / (n - 1);
    const tr = cxx + cyy, det = cxx * cyy - cxy ** 2, l1 = tr / 2 + Math.sqrt(tr ** 2 / 4 - det), l2 = tr - l1;
    const vx = cxy !== 0 ? l1 - cyy : (cxx >= cyy ? 1 : 0), vy = cxy !== 0 ? cxy : (cxx >= cyy ? 0 : 1);
    const angle = Math.atan2(vy, vx) * 180 / Math.PI;
    const canvas = root.querySelector('[data-c]');
    pgScatter(canvas, xs, ys, {height: 300, xName: 'Atribut 1', yName: 'Atribut 2', pointTitle: i => 'Opservacija ' + (i + 1)});
    const {ctx, } = {ctx: canvas.getContext('2d')};
    const w = canvas.clientWidth, h = 300, left = 48, right = w - 12, top = 8, bottom = h - 28;
    const xmin = Math.min(...xs), xmax = Math.max(...xs), ymin = Math.min(...ys), ymax = Math.max(...ys);
    const X = v => left + (v - xmin) / ((xmax - xmin) || 1) * (right - left), Y = v => bottom - (v - ymin) / ((ymax - ymin) || 1) * (bottom - top);
    const len = Math.hypot(vx, vy) || 1, t = 3 * Math.sqrt(l1);
    ctx.strokeStyle = pgPalette.b; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(X(mx - vx / len * t), Y(my - vy / len * t)); ctx.lineTo(X(mx + vx / len * t), Y(my + vy / len * t)); ctx.stroke();
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['λ₁ / λ₂', pgFix(l1, 3) + ' / ' + pgFix(l2, 3)], ['PC1 objašnjava', pgPct(l1 / tr, 1)], ['Ugao PC1', pgFix(angle, 1) + '°'],
      ['Pirsonov r', pgFix(pgPearson(xs, ys), 3)]
    ]) + `<p class="ta-feedback">Narandžasta linija je pravac PC1. ${!s.std && s.scale > 1 ? 'Bez standardizacije drugi atribut ima mnogo veću varijansu samo zbog jedinica, pa PC1 gotovo poklapa njegovu osu i „objašnjava” skoro svu varijansu - to je artefakt skale, ne struktura podataka.' : 'Za standardizovane atribute PC1 leži na dijagonali (45° ili −45°), a objašnjeni udeo je (1 + |r|)/2.'}</p>`;
  })
};

/* P5 · Vrste naloga */
stepWidgets.nalozi = {
  render: key => pgShell(key, 'Kada se nalog aktivira i po kojoj ceni', 'tržišni i nalozi na čekanju', [
    ['select', 'type', 'Tip naloga', [['bl', 'Buy Limit'], ['bs', 'Buy Stop'], ['sl', 'Sell Limit'], ['ss', 'Sell Stop']], 'bs'],
    ['range', 'level', 'Nivo naloga, pips od početne Bid cene', -60, 60, 2, 20, 'raw'],
    ['range', 'spread', 'Spred, pips', 0.5, 5, 0.5, 2, 'raw'],
    ['check', 'gap', 'Ubacite jaz (gap) od 25 pipsa naniže na baru 30', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Putanja cene i nivo naloga"></canvas><div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rows = pgForexSeries(17, 60, {vol: 0.0007}), pip = 0.0001, base = rows[0][0];
    if (s.gap) for (let i = 29; i < rows.length; i++) rows[i] = rows[i].map(v => v - 25 * pip);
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
      ['Početni Bid / Ask', pgFix(base, 5) + ' / ' + pgFix(base + sp, 5)], ['Nivo naloga', pgFix(lvl, 5)],
      ['Ispravan položaj nivoa?', valid ? 'Da' : 'Ne - izvršio bi se odmah kao tržišni', valid ? 'pos' : 'neg'],
      ['Aktiviran na baru', at !== null ? String(at + 1) : 'nije aktiviran'], ['Cena izvršenja', fill !== null ? pgFix(fill, 5) : '-'],
      ['Proklizavanje', fill !== null ? pgFix(slip, 1) + ' pips' : '-', slip > 0.05 ? 'neg' : '']
    ]) + `<p class="ta-feedback">Nalozi za kupovinu porede se sa Ask cenom (Bid + spred), a nalozi za prodaju sa Bid cenom. Ako bar otvori „preko“ zadatog nivoa, odnosno sa jazom, nalog se izvršava po ceni otvaranja, a ne po zadatom nivou, a razlika između te dve cene naziva se proklizavanje.</p>`;
  })
};

/* P6 · Uticaj pretpostavki izvršenja na isti test */
stepWidgets.izvrsenje = {
  render: key => pgShell(key, 'Isto pravilo, različite pretpostavke izvršenja', 'model izvršenja u testu', [
    ['select', 'rule', 'Pravilo', [['open', 'Otvaranje bara ± d pipsa'], ['cross', 'Presek MA(5) i MA(20)'], ['dojitrend', 'Doji posle 3 bara istog smera']], 'open'],
    ['range', 'tp', 'TP, pips', 5, 60, 5, 15, 'raw'], ['range', 'sl', 'SL, pips', 5, 60, 5, 15, 'raw'],
    ['range', 'spread', 'Spred, pips', 0, 3, 0.1, 1.2, 'raw'],
    ['check', 'tpFirst', 'Optimistično: u istom baru prvo TP', false],
    ['check', 'lookahead', 'Greška: ulaz jedan bar pre nego što je signal poznat', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Krive kapitala"></canvas>
     ${pgLegend([['Izabrane pretpostavke', pgPalette.a], ['Referentno: spred 0, TP prvo, curenje', '#e0a23a'], ['Realno: zadati spred, SL prvo, bez curenja', pgPalette.up]])}<div class="ta-readout" data-read></div>`),
  bind: key => pgWire(key, (root, s) => {
    const rows = pgForexSeries(55, 900, {vol: 0.0010, dojiRate: 0.1});
    const base = {rule: s.rule, d: 5, x: 1, tp: s.tp, sl: s.sl, fast: 5, slow: 20};
    const mine = pgRunStrategy(rows, {...base, spread: s.spread, tpFirst: s.tpFirst, lookahead: s.lookahead});
    const opt = pgRunStrategy(rows, {...base, spread: 0, tpFirst: true, lookahead: true});
    const real = pgRunStrategy(rows, {...base, spread: s.spread});
    pgChart(root.querySelector('[data-c]'), {height: 280, n: rows.length, panels: [{label: 'Kumulativno, pips', hlines: [{y: 0}], lines: [
      {values: opt.equity, color: '#e0a23a', width: 1.4}, {values: real.equity, color: pgPalette.up, width: 1.4}, {values: mine.equity, color: pgPalette.a, width: 2.4}]}]});
    const m = r => pgSum(r.trades.map(t => t.pips));
    root.querySelector('[data-read]').innerHTML = pgReadout([
      ['Izabrano, pips', pgFix(m(mine), 0), m(mine) < 0 ? 'neg' : 'pos'], ['Referentno optimistično', pgFix(m(opt), 0)], ['Realno', pgFix(m(real), 0), m(real) < 0 ? 'neg' : 'pos'],
      ['Naloga', String(mine.trades.length)], ['Trošak spreda ukupno', pgFix(mine.trades.length * s.spread, 0) + ' pips']
    ]) + `<p class="ta-feedback">Razlika između optimistične i realne krive nije „tehnički detalj“, već deo rezultata koji u stvarnom trgovanju ne postoji. Pri malim nivoima TP i SL spred i redosled događaja unutar bara čine veliki udeo svakog naloga, pa pretpostavke izvršenja mogu potpuno promeniti zaključak o strategiji.</p>`;
  })
};
