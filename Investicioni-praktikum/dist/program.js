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
  cfg.panels.forEach((p, pi) => {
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
      // najniža vrednost gornjeg panela bi udarila u najvišu vrednost donjeg
      if (k === 0 && pi < cfg.panels.length - 1) continue;
      ctx.fillText(p.fmt ? p.fmt(v) : pgFix(v, Math.abs(hi - lo) < 0.05 ? 4 : Math.abs(hi - lo) < 5 ? 2 : 0), left - 5, y, left - 10);
    }
    if (p.label) { ctx.textAlign = 'left'; ctx.fillStyle = '#546b7c'; ctx.fillText(p.label, left + 6, top + 9, right - left - 12); }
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
      if (l.label) { ctx.fillStyle = l.color || '#7c8d99'; ctx.textAlign = 'right'; ctx.fillText(l.label, right - 4, Math.max(top + 7, yAt(l.y) - 7), right - left - 8); }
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
      if (m.label) {
        ctx.textAlign = 'center';
        const half = Math.min(ctx.measureText(m.label).width, w - 12) / 2;
        ctx.fillText(m.label, Math.max(half + 6, Math.min(w - half - 6, x)), m.type === 'down' ? y - 17 : y + 20, w - 12);
      }
    });
    ctx.strokeStyle = '#c8d4de'; ctx.strokeRect(left, top, right - left, bottom - top);
  });
  ctx.fillStyle = pgPalette.axis; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  const tickLabels = Array.from({length:n}, (_, i) => cfg.xTick ? cfg.xTick(i) : String(i + 1));
  const tickWidth = Math.max(35, ...tickLabels.map(label => ctx.measureText(label).width + 8));
  const step = Math.max(1, Math.ceil(n / 10), Math.ceil(tickWidth / ((right - left) / n)));
  for (let i = 0; i < n; i += step) {
    const label = tickLabels[i];
    const limit = Math.min(w - 12, (right - left) * step / n - 6);
    if (limit <= 0) continue;
    const half = Math.min(ctx.measureText(label).width, limit) / 2;
    ctx.fillText(label, Math.max(half + 6, Math.min(w - half - 6, xAt(i))), h - 12, limit);
  }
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
  if (fmt === 'pct2') return pgFix(value * 100, 2) + '%';
  if (fmt === 'p0') return pgFix(value, 0) + '%';
  if (fmt === 'pip') return pgFix(value, 1) + ' pips';
  if (fmt === 'x') return '×' + pgFix(value, 0);
  if (fmt === 'd1') return pgFix(value, 1);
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
/* OHLC je na Bid strani. Ask dobijamo dodavanjem fiksnog spreda.
   Na otvaranju je poznato da li je jaz već aktivirao izlaz. Unutar bara
   redosled dodira SL i TP ostaje pretpostavka. */
function pgRunStrategy(rows, cfg, from = 0, to = rows.length) {
  const raw = pgStrategySignals(rows, cfg), pip = 0.0001, spread = cfg.spread * pip;
  const sig = cfg.lookahead ? raw.map((_, i) => raw[i + 1] || 0) : raw;
  const trades = [], events = [], equity = new Array(rows.length).fill(null);
  let pos = null, cash = 0;
  for (let i = from; i < to; i++) {
    const [o, h, l, c] = rows[i];
    if (!pos && sig[i] && (cfg.keepOpenAtEnd || i < to - 1)) {
      const dir = sig[i], entry = dir > 0 ? o + spread : o;
      pos = {dir, entry, i, tp: dir > 0 ? entry + cfg.tp * pip : entry - cfg.tp * pip, sl: dir > 0 ? entry - cfg.sl * pip : entry + cfg.sl * pip};
      events.push({i, text: (dir > 0 ? 'BUY' : 'SELL') + ' otvoren po ' + pgFix(entry, 5), type: dir > 0 ? 'up' : 'down'});
    }
    if (pos) {
      let exit = null, why = '';
      const exitOpen = pos.dir > 0 ? o : o + spread;
      const hitSL = pos.dir > 0 ? l <= pos.sl : h + spread >= pos.sl;
      const hitTP = pos.dir > 0 ? h >= pos.tp : l + spread <= pos.tp;
      if (pos.dir * (exitOpen - pos.sl) <= 0) { exit = exitOpen; why = 'SL na otvaranju'; }
      else if (pos.dir * (exitOpen - pos.tp) >= 0) { exit = pos.tp; why = 'TP na otvaranju'; }
      else if (hitSL && (!hitTP || !cfg.tpFirst)) { exit = pos.sl; why = 'SL'; }
      else if (hitTP) { exit = pos.tp; why = 'TP'; }
      if (exit === null && !cfg.keepOpenAtEnd && i === to - 1) { exit = pos.dir > 0 ? c : c + spread; why = 'kraj perioda'; }
      if (exit !== null) {
        const pips = pos.dir * (exit - pos.entry) / pip;
        cash += pips; trades.push({...pos, exitI: i, exit, pips, why});
        events.push({i, text: 'Zatvoreno (' + why + '): ' + pgFix(pips, 1) + ' pips', type: pips >= 0 ? 'win' : 'loss'});
        pos = null;
      }
    }
    const open = pos ? pos.dir * ((pos.dir > 0 ? c : c + spread) - pos.entry) / pip : 0;
    equity[i] = cash + open;
  }
  return {trades, events, equity, sig, position:pos};
}
function pgMetrics(trades, pipValue = 10, capital = 100000) {
  const pl = trades.map(t => t.pips * pipValue);
  const gp = pgSum(pl.filter(x => x > 0)), gl = -pgSum(pl.filter(x => x < 0));
  let eq = capital, peak = capital, mdd = 0, mddPct = 0;
  pl.forEach(x => { eq += x; peak = Math.max(peak, eq); mdd = Math.max(mdd, peak - eq); mddPct = Math.max(mddPct, (peak - eq) / peak); });
  return {n: pl.length, net: gp - gl, gp, gl, pf: gl ? gp / gl : (gp ? Infinity : NaN), win: pl.length ? pl.filter(x => x > 0).length / pl.length : NaN, mdd, mddPct};
}
const pgPF = v => v === Infinity ? '∞' : pgFix(v, 2);

/* ---------- Prikaz lekcije po koracima ---------- */
function pgStepList(blocks,key) {
  const list=blocks.filter(([,inner])=>inner && inner.trim());
  return `<div class="pg-steps">${list.map(([title,inner],i)=>`<section class="pg-step" aria-labelledby="step-${key}-${i}">
    <h3 id="step-${key}-${i}">${esc(title)}</h3>${inner}</section>`).join('')}</div>`;
}
/* ---------- Dopuna: detaljnija teorija, formule, dodatni primeri i tumačenje rezultata ---------- */
function dopunaDeo(k) { return (typeof dopuna !== 'undefined' && dopuna[k]) || {}; }
function renderFormulaRows(formulas = []) {
  if (!formulas.length) return '';
  const rows = formulas.map(([name, expression, note]) => `
    <div class="pg-formula">
      <span>${esc(name)}</span>
      <div class="pg-formula-expression"><mark>${esc(expression)}</mark></div>
      ${note ? `<small>${esc(note)}</small>` : ''}
    </div>`).join('');
  return `<div class="pg-formulas">${rows}</div>`;
}

function dopunaTeorija(k) {
  const d = dopunaDeo(k);
  const paras = (d.teorija || []).map(p => `<p>${esc(p)}</p>`).join('');
  return paras + renderFormulaRows(d.formule);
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
  const formulas = renderFormulaRows(st.formulas);
  const guided = st.guided ? `<ol class="pg-guided">${st.guided.map(g => Array.isArray(g) ? `<li><strong>${esc(g[0])}</strong> ${esc(g[1])}</li>` : `<li>${esc(g)}</li>`).join('')}</ol>` : '';
  const widget = [].concat(item.widget || []).map((w, j) => stepWidgets[w] ? stepWidgets[w].render(key.replace('/', '-') + '-' + j) : '').join('');
  return pgStepList([
    ['Ideja', paras(st.context)],
    ['Pojmovi i formule', paras(st.theory) + dopunaTeorija(item.sourceKey) + formulas + (st.table ? renderTable(st.table, item.title) : '') + (st.flow ? pgFlowchart() : '') + (st.note ? `<p class="callout"><strong>Preciznija definicija.</strong> ${esc(st.note)}</p>` : '')],
    ['Primer korak po korak', paras(st.exampleIntro) + guided + dopunaPrimer(item.sourceKey)],
    ['Isprobajte', paras(st.experiment) + widget + dopunaCitanje(item.sourceKey)],
    ['Primeri', paras(st.practice) + renderSlucaj(item.sourceKey)],
    ['Proverite zaključivanje', item.kraj ? item.kraj(key) : '']
  ], key);
}
function bindSteps(item, key) {
  const out = [].concat(item.widget || []).map((w, j) => stepWidgets[w] ? stepWidgets[w].bind(key.replace('/', '-') + '-' + j) : null).filter(Boolean);
  // pitanja sa obrazloženjem svake ponuđene opcije pune i mapu znanja na stranici napretka
  if (item.kraj) lk.bindQuestions(byId('section-' + key));
  return out;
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
