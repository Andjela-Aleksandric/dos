/* Interaktivni prikazi u lekcijama: parametri, grafikon, objašnjenje koje prati
   brojeve, tabela, očekivanje pre promene i Python kod. Svaki prikaz ima čistu
   funkciju compute(p), pa se objašnjenje može proveriti i bez pregledača. */
(function () {
  const H = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const NF = {};
  const nf = (d) => NF[d] || (NF[d] = new Intl.NumberFormat('sr-Latn-RS', {minimumFractionDigits: d, maximumFractionDigits: d}));
  const fx = (v, d = 2) => Number.isFinite(v) ? nf(d).format(v).replace('-', '−') : '·';
  const pc = (v, d = 1) => Number.isFinite(v) ? fx(v * 100, d) + '%' : '·';
  const pp = v => !Number.isFinite(v) ? '·' : v < 0.001 ? '< 0,001' : fx(v, 3);

  /* Raspored oznaka na x osi. Kategorije sa dugim nazivima prelaze u dva reda, a kod vremenske ose
     preskače se svaka oznaka koja bi dodirnula prethodnu, uz zadržavanje prve i poslednje. */
  function rasporediX(ctx, cfg, n, xAt, left, right) {
    if (!cfg.xTick) return {oznake: [], dve: false};
    const ticks = cfg.xTicks || Array.from({length: 6}, (_, k) => Math.round(k * (n - 1) / 5));
    let xs = ticks.map(i => ({i, t: String(cfg.xTick(i) ?? '')})).filter(o => o.t);
    const sir = o => Math.max(...o.redovi.map(t => ctx.measureText(t).width));
    const smesti = o => { const w = sir(o); o.w = w; o.x = Math.min(right - w / 2, Math.max(left + w / 2 - 4, xAt(o.i))); return o; };
    const sudar = lista => lista.some((o, k) => k && o.x - o.w / 2 < lista[k - 1].x + lista[k - 1].w / 2 + 6);
    xs.forEach(o => { o.redovi = [o.t]; smesti(o); });
    let dve = false;
    if (sudar(xs) && cfg.cat) {
      xs.forEach(o => {
        const t = o.t, sred = t.length / 2;
        const mesta = [...t.matchAll(/[ +\/]/g)].map(m => m[0] === '+' ? m.index + 1 : m.index);
        if (!mesta.length) return;
        const k = mesta.sort((a, b) => Math.abs(a - sred) - Math.abs(b - sred))[0];
        o.redovi = [t.slice(0, k).trim(), t.slice(k).trim()].filter(Boolean);
        if (o.redovi.length > 1) dve = true;
        smesti(o);
      });
    }
    if (sudar(xs) && cfg.cat) {
      // nazivi kategorija se ne izostavljaju, već se smenjuju u dva reda
      xs.forEach((o, k) => { o.redovi = k % 2 ? ['', o.t] : [o.t]; smesti(o); });
      const red = r => xs.filter((_, k) => k % 2 === r);
      if (!sudar(red(0)) && !sudar(red(1))) return {oznake: xs, dve: true};
    }
    if (sudar(xs)) {
      const zadnji = xs[xs.length - 1], ostaju = [xs[0]];
      xs.slice(1).forEach(o => { const p = ostaju[ostaju.length - 1]; if (o.x - o.w / 2 >= p.x + p.w / 2 + 6) ostaju.push(o); });
      if (ostaju[ostaju.length - 1] !== zadnji) { while (ostaju.length > 1 && zadnji.x - zadnji.w / 2 < ostaju[ostaju.length - 1].x + ostaju[ostaju.length - 1].w / 2 + 6) ostaju.pop(); ostaju.push(zadnji); }
      xs = ostaju;
    }
    return {oznake: xs, dve};
  }

  /* ---------- formule ---------- */
  let katexReady = null;
  function loadKatex() {
    if (window.katex) return Promise.resolve();
    if (katexReady) return katexReady;
    katexReady = new Promise((ok, fail) => {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = 'vendor/katex/katex.min.css';
      document.head.append(l);
      const s = document.createElement('script');
      s.src = 'vendor/katex/katex.min.js'; s.onload = ok; s.onerror = fail;
      document.head.append(s);
    });
    return katexReady;
  }
  const tex = (src, display = false) => display
    ? `<div class="tex-blok" data-tex="${H(src)}" data-d="1"><span class="tex-izvor">${H(src)}</span></div>`
    : `<span data-tex="${H(src)}"><span class="tex-izvor">${H(src)}</span></span>`;
  // duga formula u kartici se smanjuje dok ne stane, a ispod 70% ostaje vodoravno pomeranje
  function texUklopi(n) {
    if (!n.closest('.pg-formula-expression')) return;
    n.style.fontSize = '';
    const siroka = () => n.scrollWidth > n.clientWidth + 1;
    const smanji = () => { n.style.fontSize = ''; for (let f = 95; f >= 80 && siroka(); f -= 5) n.style.fontSize = f + '%'; };
    smanji();
    // ako ni umanjena ne staje, prelama se u više redova, kao kad se piše na užem listu
    const prelomi = [
      /(,\\quad|,\\ )/g,
      /(?=\\wedge|\\vee|\\Leftrightarrow|\\to(?![a-z])|\\le(?![a-z])|\\ge(?![a-z])|=|>|<)/g,
      /(?=\\text\{i[ }]|\\ \\text\{|\+|\\cdot)/g
    ];
    const izvor = n.dataset.tex.replace(/\\text\{([^{}]{30,})\}/g, (m, t) => {
      const reci = t.split(' '), pola = Math.ceil(reci.length / 2);
      return '\\text{' + reci.slice(0, pola).join(' ') + ' }$$\\text{' + reci.slice(pola).join(' ') + '}';
    });
    let redovi = izvor.split('$$');
    for (const uzorak of prelomi) {
      if (!siroka()) return;
      redovi = redovi.flatMap(r => {
        const delovi = r.split(uzorak).reduce((a, d) => {
          if (d === undefined || d === '') return a;
          if (/^,\\(quad| )$/.test(d)) a[a.length - 1] += ',';
          else a.push(d);
          return a;
        }, []);
        // delovi se ne seku unutar zagrada, indeksa ni razlomaka
        return delovi.reduce((a, d) => {
          const p = a[a.length - 1];
          const otvoreno = p !== undefined && (p.split('{').length !== p.split('}').length || p.split('\\left').length !== p.split('\\right').length);
          if (otvoreno || (p !== undefined && p.length + d.length < 22)) a[a.length - 1] += d; else a.push(d);
          return a;
        }, []);
      });
      try {
        katex.render('\\begin{gathered}' + redovi.join('\\\\') + '\\end{gathered}', n, {displayMode: true, throwOnError: true, output: 'htmlAndMathml', strict: false});
      } catch { return; }
      smanji();
    }
  }
  addEventListener('resize', () => document.querySelectorAll('.pg-formula-expression .tex-blok[data-done]').forEach(texUklopi));
  // KaTeX fontovi stižu posle slaganja i menjaju širinu, pa se tada meri ponovo
  document.fonts?.addEventListener('loadingdone', () => document.querySelectorAll('.pg-formula-expression .tex-blok[data-done]').forEach(texUklopi));
  function texNode(n) {
    if (n.dataset.done) return;
    try {
      katex.render(n.dataset.tex, n, {displayMode: !!n.dataset.d, throwOnError: false, output: 'htmlAndMathml', strict: false});
      n.dataset.done = '1';
      texUklopi(n);
    } catch {}
  }
  // Formula se slaže tek kad se približi ekranu, pa KaTeX ne usporava prvi prikaz lekcije.
  const texPosmatrac = 'IntersectionObserver' in window ? new IntersectionObserver(unosi => {
    const vidljivi = unosi.filter(u => u.isIntersecting).map(u => u.target);
    if (!vidljivi.length) return;
    vidljivi.forEach(n => texPosmatrac.unobserve(n));
    // zahtev kreće tek posle prvog iscrtavanja, da tekst lekcije ne deli mrežu sa KaTeX-om
    requestAnimationFrame(() => setTimeout(() => loadKatex().then(() => vidljivi.forEach(texNode)).catch(() => {}), 0));
  }, {rootMargin: '400px 0px'}) : null;
  function renderTex(root = document) {
    const nodes = root.querySelectorAll('[data-tex]:not([data-done])');
    if (!nodes.length) return;
    if (texPosmatrac) nodes.forEach(n => texPosmatrac.observe(n));
    else loadKatex().then(() => nodes.forEach(texNode)).catch(() => {});
  }
  // Na papiru moraju biti sve formule, i one do kojih čitalac nije stigao.
  addEventListener('load', () => setTimeout(() => {
    if (document.querySelector('[data-tex]:not([data-done])')) loadKatex().catch(() => {});
  }, 3000));
  addEventListener('beforeprint', () => {
    if (window.katex) document.querySelectorAll('[data-tex]:not([data-done])').forEach(texNode);
  });

  /* ---------- crtanje ---------- */
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  const C = () => ({
    ink: css('--tinta') || '#1a1d1a', muted: css('--tinta-2') || '#4f534c', line: css('--linija') || '#e3ddcf',
    green: css('--zelena-2') || '#0967a0', gold: css('--zlatna') || '#0967a0', red: css('--crvena') || '#a8402f',
    paper: css('--list') || '#fffefb', soft: css('--povrsina') || '#eaf0f5', dark: css('--zelena') || '#032943'
  });

  // Jednostavan linijski grafikon sa jednim ili više panela, senčenjem i oznakama.
  function chart(canvas, cfg) {
    const col = C();
    const w = canvas.clientWidth || 600, h = canvas.clientHeight || cfg.height || 320;
    const r = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * r); canvas.height = Math.round(h * r);
    // boje dolaze iz CSS promenljivih aktivnog režima, pa ih okvir.js ne prevodi ponovo
    canvas.dataset.raw = '1';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(r, 0, 0, r, 0, 0); ctx.clearRect(0, 0, w, h);
    ctx.font = '11px "Jost", sans-serif';
    const left = cfg.left ?? 56, right = w - 10, n = cfg.n;
    const panels = cfg.panels, total = panels.reduce((a, p) => a + (p.weight || 1), 0);
    // cat: kategorije (stubići) zauzimaju jednake ćelije, inače tačke idu od ivice do ivice
    const xAt = cfg.cat ? i => left + (right - left) * (i + 0.5) / n : i => left + (right - left) * (n <= 1 ? 0.5 : i / (n - 1));
    // oznake na x osi se raspoređuju pre crtanja, da se nijedna ne preklopi sa susednom
    const osaX = rasporediX(ctx, cfg, n, xAt, left, right);
    const usable = h - 24 - (osaX.dve ? 13 : 0) - 10 * (panels.length - 1) - 6;
    let y0 = 6;
    const geo = [];
    panels.forEach(p => {
      const ph = usable * (p.weight || 1) / total, natpis = p.label ? 17 : 0, top = y0 + natpis, bottom = y0 + ph; y0 = bottom + 10;
      const vals = [];
      (p.lines || []).forEach(l => l.values.forEach(v => Number.isFinite(v) && vals.push(v)));
      (p.bars || []).forEach(b => b.values.forEach(v => Number.isFinite(v) && vals.push(v, 0)));
      (p.hlines || []).forEach(l => vals.push(l.y));
      let lo = p.min ?? Math.min(...vals), hi = p.max ?? Math.max(...vals);
      if (!Number.isFinite(lo) || !Number.isFinite(hi)) { lo = 0; hi = 1; }
      if (lo === hi) { lo -= 1; hi += 1; }
      if (p.min === undefined || p.max === undefined) { const pad = (hi - lo) * 0.06; lo -= p.min === undefined ? pad : 0; hi += p.max === undefined ? pad : 0; }
      const yAt = v => bottom - (v - lo) / (hi - lo) * (bottom - top);
      geo.push({p, yAt, top, bottom});
      ctx.fillStyle = col.paper; ctx.fillRect(left, top, right - left, bottom - top);
      (p.shade || []).forEach(s => {
        ctx.fillStyle = s.color || col.soft;
        s.on.forEach((on, i) => { if (on) { const x0 = xAt(i - 0.5), x1 = xAt(i + 0.5); ctx.fillRect(Math.max(left, x0), top, Math.min(right, x1) - Math.max(left, x0), bottom - top); } });
      });
      (p.spans || []).forEach(s => { ctx.fillStyle = s.color; ctx.fillRect(xAt(s.from), top, xAt(s.to) - xAt(s.from), bottom - top); if (s.label) { ctx.fillStyle = col.muted; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(s.label, xAt(s.from) + 5, top + 4); } });
      ctx.strokeStyle = col.line; ctx.lineWidth = 1; ctx.fillStyle = col.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      const ose = p.fmt || (v => fx(v, Math.abs(hi - lo) < 5 ? 2 : 0));
      const sledeci = panels[panels.indexOf(p) + 1];
      osaPodeoci(lo, hi, bottom - top, ose).forEach(v => {
        const y = yAt(v);
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
        // bez natpisa donjeg panela bi se oznake dva panela sudarile
        if (sledeci && !sledeci.label && y > bottom - 7) return;
        ctx.fillText(ose(v), left - 6, y);
      });
      (p.hlines || []).forEach(l => {
        ctx.strokeStyle = l.color || col.muted; ctx.setLineDash(l.dash || [4, 4]);
        ctx.beginPath(); ctx.moveTo(left, yAt(l.y)); ctx.lineTo(right, yAt(l.y)); ctx.stroke(); ctx.setLineDash([]);
        if (l.label) { ctx.fillStyle = l.color || col.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText(l.label, right - 4, yAt(l.y) - 3); }
      });
      (p.bars || []).forEach(b => {
        const bw = Math.max(1, (right - left) / Math.max(1, n) * 0.72);
        b.values.forEach((v, i) => {
          if (!Number.isFinite(v)) return;
          ctx.fillStyle = typeof b.color === 'function' ? b.color(v, i) : b.color;
          const ya = yAt(Math.max(0, v)), yb = yAt(Math.min(0, v));
          ctx.fillRect(xAt(i) - bw / 2, ya, bw, Math.max(1, yb - ya));
        });
      });
      (p.lines || []).forEach(l => {
        ctx.strokeStyle = l.color; ctx.lineWidth = l.width || 1.8; ctx.setLineDash(l.dash || []);
        ctx.beginPath(); let on = false;
        l.values.forEach((v, i) => { if (!Number.isFinite(v)) { on = false; return; } on ? ctx.lineTo(xAt(i), yAt(v)) : ctx.moveTo(xAt(i), yAt(v)); on = true; });
        ctx.stroke(); ctx.setLineDash([]);
      });
      (p.marks || []).forEach(m => {
        ctx.fillStyle = m.color; ctx.beginPath();
        const x = xAt(m.i), y = yAt(m.y);
        if (m.type === 'up') { ctx.moveTo(x, y + 2); ctx.lineTo(x - 5, y + 10); ctx.lineTo(x + 5, y + 10); }
        else if (m.type === 'down') { ctx.moveTo(x, y - 2); ctx.lineTo(x - 5, y - 10); ctx.lineTo(x + 5, y - 10); }
        else ctx.arc(x, y, m.r || 3.5, 0, 7);
        ctx.fill();
      });
      if (p.label) { ctx.fillStyle = col.muted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(p.label, 4, top - 9, w - 8); }
      ctx.strokeStyle = col.line; ctx.strokeRect(left, top, right - left, bottom - top);
    });
    if (osaX.oznake.length) {
      ctx.fillStyle = col.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      osaX.oznake.forEach(o => o.redovi.forEach((t, k) => ctx.fillText(t, o.x, h - 8 - (osaX.dve ? 13 : 0) + k * 13)));
    }
    if (window.chartHover && cfg.hover) {
      chartHover(canvas, {
        n, xAt: i => xAt(i), left, right, top: 6, bottom: h - 24, band: Math.max(2, (right - left) / n),
        indexAt: x => Math.max(0, Math.min(n - 1, Math.round(cfg.cat ? (x - left) / (right - left) * n - 0.5 : (x - left) / (right - left) * (n - 1)))),
        title: i => cfg.hover.title(i),
        rows: i => cfg.hover.rows(i),
        points: i => geo.flatMap(({p, yAt}) => (p.lines || []).filter(l => Number.isFinite(l.values[i]) && !l.noHover).map(l => ({x: xAt(i), y: yAt(l.values[i]), color: l.color})))
      });
    }
    return {xAt, geo};
  }

  /* ---------- prikaz ---------- */
  const figs = {};
  function control(p, id) {
    const name = `${id}-${p.k}`;
    if (p.type === 'range') return `<label for="${name}">${H(p.label)} <output data-o="${p.k}"></output>
      <input id="${name}" type="range" data-k="${p.k}" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.value}"></label>`;
    if (p.type === 'select') return `<label for="${name}">${H(p.label)}<select id="${name}" data-k="${p.k}">${p.options.map(([v, l]) => `<option value="${H(v)}"${String(v) === String(p.value) ? ' selected' : ''}>${H(l)}</option>`).join('')}</select></label>`;
    if (p.type === 'seg') return `<div role="group" aria-labelledby="${name}-l"><span id="${name}-l" style="display:block;font-size:.88rem;color:var(--tinta-2);margin-bottom:4px">${H(p.label)}</span><div class="lk-seg" data-seg="${p.k}">${p.options.map(([v, l]) => `<button type="button" data-v="${H(v)}" aria-pressed="${String(v) === String(p.value)}">${H(l)}</button>`).join('')}</div></div>`;
    return '';
  }

  function figure(spec) {
    figs[spec.id] = spec;
    const pred = '';
    return `<figure class="lk-fig" id="fig-${spec.id}" aria-labelledby="fig-${spec.id}-t">
      <div class="lk-fig-head"><h4 id="fig-${spec.id}-t">${H(spec.title)}</h4>${spec.tag ? `<span class="lk-oznaka">${H(spec.tag)}</span>` : ''}</div>
      <div class="lk-traka" aria-hidden="true"><div data-traka></div></div>
      ${spec.dataSwitch ? `<div class="lk-data" data-src-wrap>${spec.dataSwitch()}</div>` : ''}
      <div class="lk-ctrl">${spec.params.map(p => control(p, spec.id)).join('')}</div>
      ${pred}
      <div class="lk-fig-body">
        ${spec.noCanvas ? '' : `<canvas class="lk-canvas" role="img" aria-label="${H(spec.title)}" style="height:${spec.height || 320}px"></canvas>`}
        <ul class="lk-legend" data-legend></ul>
        <dl class="lk-read" data-read></dl>
      </div>
      <div class="lk-explain" aria-live="polite" data-explain></div>
      <div class="lk-actions">
        <button type="button" class="lk-btn sek" data-reset>Vrati podrazumevane vrednosti</button>
        ${spec.table ? `<button type="button" class="lk-btn sek" data-tbl aria-expanded="false" aria-controls="fig-${spec.id}-tbl">Prikaži tabelu sa podacima</button>` : ''}
      </div>
      ${spec.table ? `<div class="lk-table-wrap" id="fig-${spec.id}-tbl" hidden data-tblwrap></div>` : ''}
      ${spec.code ? code(spec.code, spec.id) : ''}
    </figure>`;
  }

  function readParams(root, spec) {
    const p = {};
    spec.params.forEach(d => {
      if (d.type === 'seg') {
        const b = root.querySelector(`[data-seg="${d.k}"] [aria-pressed="true"]`);
        const v = b ? b.dataset.v : d.value;
        p[d.k] = typeof d.value === 'number' ? Number(v) : v;
      } else {
        const el = root.querySelector(`[data-k="${d.k}"]`);
        p[d.k] = d.type === 'range' || typeof d.value === 'number' ? Number(el.value) : el.value;
        const o = root.querySelector(`[data-o="${d.k}"]`);
        if (o) o.textContent = d.fmt ? d.fmt(p[d.k]) : String(p[d.k]);
      }
    });
    return p;
  }

  function bind(id) {
    const spec = figs[id], root = document.getElementById('fig-' + id);
    if (!root) return () => {};
    let prevP = null, prevR = null, guess = null, guessFrom = null;
    const canvas = root.querySelector('canvas');
    const state = {spec, root};

    function table(r, p) {
      const t = spec.table(p, r);
      root.querySelector('[data-tblwrap]').innerHTML = `<table class="lk-table"><caption class="sr-only">${H(spec.title)}</caption><thead><tr>${t.head.map(h => `<th scope="col">${H(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(row => `<tr>${row.map((c, i) => i === 0 ? `<th scope="row">${H(c)}</th>` : `<td>${H(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }

    function update(trigger) {
      const p = readParams(root, spec);
      if (spec.prepare) spec.prepare(p, state);
      const r = spec.compute(p, state);
      if (canvas && spec.draw) spec.draw(canvas, r, p, {chart, C: C(), fx, pc});
      const lg = spec.legend ? spec.legend(p, r, C()) : [];
      root.querySelector('[data-legend]').innerHTML = lg.map(([n, c, dash]) => `<li><i style="background:${dash ? `repeating-linear-gradient(90deg,${c} 0 5px,transparent 5px 8px)` : c}"></i>${H(n)}</li>`).join('');
      const ro = spec.readout ? spec.readout(p, r) : [];
      // uska traka na telefonu ponavlja tri ključna broja dok grafikon nije na ekranu
      root.querySelector('[data-traka]').innerHTML = (spec.strip || [0, 1, 2]).map(i => ro[i]).filter(Boolean)
        .map(([k, v, tone]) => `<span${tone ? ` class="${tone}"` : ''}><small>${H(k)}</small>${H(v)}</span>`).join('');
      root.querySelector('[data-read]').innerHTML = ro.map(([k, v, tone]) => `<div${tone ? ` class="${tone}"` : ''}><dt>${H(k)}</dt><dd>${H(v)}</dd></div>`).join('');
      let paras = spec.explain(p, r, prevP, prevR);
      root.querySelector('[data-explain]').innerHTML = paras.map(s => `<p>${s}</p>`).join('');
      if (spec.table && !root.querySelector('[data-tblwrap]').hidden) table(r, p);
      document.querySelectorAll(`[data-lk^="${id}."]`).forEach(el => {
        const k = el.dataset.lk.slice(id.length + 1);
        if (r.inline && k in r.inline) el.textContent = r.inline[k];
      });
      state.last = {p, r};
      prevP = p; prevR = r;
    }
    state.update = update;

    root.querySelectorAll('[data-k]').forEach(el => el.addEventListener('input', () => update('user')));
    root.querySelectorAll('[data-seg] button').forEach(b => b.addEventListener('click', () => {
      b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      update('user');
    }));
    root.querySelectorAll('[data-pred-opts] button').forEach(b => b.addEventListener('click', () => {
      b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      guess = b.dataset.v; guessFrom = state.last;
    }));
    root.querySelector('[data-reset]').addEventListener('click', () => {
      spec.params.forEach(d => {
        if (d.type === 'seg') root.querySelectorAll(`[data-seg="${d.k}"] button`).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === String(d.value))));
        else root.querySelector(`[data-k="${d.k}"]`).value = d.value;
      });
      if (spec.onReset) spec.onReset(state);
      prevP = null; prevR = null;
      update('reset');
    });
    const tb = root.querySelector('[data-tbl]');
    if (tb) tb.addEventListener('click', () => {
      const wrap = root.querySelector('[data-tblwrap]');
      wrap.hidden = !wrap.hidden;
      tb.setAttribute('aria-expanded', String(!wrap.hidden));
      tb.textContent = wrap.hidden ? 'Prikaži tabelu sa podacima' : 'Sakrij tabelu';
      if (!wrap.hidden) table(state.last.r, state.last.p);
    });
    if (spec.bindExtra) spec.bindExtra(state);
    bindCode(root);
    update('init');
    let io = null;
    if (canvas && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([e]) => root.classList.toggle('van', e.intersectionRatio < 0.5 && e.boundingClientRect.top < 80), {rootMargin: '-60px 0px 0px 0px', threshold: [0, 0.25, 0.5, 0.75, 1]});
      io.observe(canvas);
    }
    let lastW = root.clientWidth;
    const ro = new ResizeObserver(() => { if (Math.abs(root.clientWidth - lastW) > 2) { lastW = root.clientWidth; update('resize'); } });
    ro.observe(root);
    const onResize = () => update('resize');
    addEventListener('resize', onResize);
    return () => { ro.disconnect(); io?.disconnect(); removeEventListener('resize', onResize); };
  }

  /* ---------- Python kod ---------- */
  // Red sa TODO(ti) prikazuje prazno mesto i nagoveštaj. Rešenje se može otkriti samo
  // ako stoji u lines, a redovi iz studentskih svezaka tu stoje samo kao prazno mesto.
  const todos = c => [].concat(c.todo || []);
  const imaResenje = (c, t) => c.lines[t.line][0] !== t.placeholder;
  function code(c, id) {
    const td = todos(c), nadji = i => td.find(t => t.line === i);
    return `<details class="lk-code" data-code="${id}"><summary>${H(c.title || 'Isti rezultat u Python-u')}</summary>
      <ol>${c.lines.map(([src, why], i) => { const t = nadji(i);
        return `<li${t ? ' class="todo" data-todo="' + i + '"' : ''}><pre>${H(t ? t.placeholder : src)}</pre><span>${H(why || '')}${t ? `<details class="lk-hint"><summary>Nagoveštaj</summary><p>${H(t.hint)}</p></details>` : ''}</span></li>`; }).join('')}</ol>
      ${td.some(t => imaResenje(c, t)) ? `<div class="lk-todo-help"><button type="button" class="lk-btn sek" data-sol>Prikaži rešenje</button></div>` : ''}
      ${c.result ? `<span class="lk-res-lbl">${H(c.resultLabel || 'Rezultat izvršavanja u notebook-u')}</span><pre class="lk-res">${H(c.result)}</pre>` : ''}
    </details>`;
  }
  function bindCode(root) {
    root.querySelectorAll('.lk-code').forEach(d => {
      const s = d.querySelector('[data-sol]');
      if (s) s.addEventListener('click', () => {
        const spec = figs[d.dataset.code] ? figs[d.dataset.code].code : codes[d.dataset.code];
        todos(spec).filter(t => imaResenje(spec, t)).forEach(t => {
          const li = d.querySelector(`[data-todo="${t.line}"]`);
          li.querySelector('pre').textContent = spec.lines[t.line][0];
          li.classList.remove('todo');
        });
        s.disabled = true; s.textContent = 'Rešenje je upisano u kod';
      });
    });
  }
  const codes = {};
  function codeBlock(id, c) { codes[id] = c; return code(c, id); }

  /* ---------- pitanja i mapa znanja ---------- */
  const KEY = 'ip-znanje-v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
  const qs = {};
  function questions() { return ''; }
  function bindQuestions() {}
  function conceptState(s) {
    if (!s) return 'jos';
    if (s.ok >= 2 && s.ok > s.miss) return 'razumem';
    if (s.miss > 0) return 'vezbam';
    return 'upoznata';
  }

  /* ---------- učitavanje CSV-a ---------- */
  // Fajl se čita u pregledaču preko FileReader-a. Ništa se ne šalje na mrežu.
  function parseCsv(text) {
    const lines = text.replace(/\r/g, '').split('\n').filter(l => l.trim());
    if (lines.length < 3) throw new Error('Fajl ima manje od tri reda.');
    const sep = (lines[0].match(/;/g) || []).length > (lines[0].match(/,/g) || []).length ? ';' : ',';
    const head = lines[0].split(sep).map(h => h.trim().replace(/^"|"$/g, '').toLowerCase());
    const di = head.findIndex(h => /^(date|datum|datetime|price)$/.test(h));
    let ci = head.findIndex(h => /^(adj close|adj_close|adjclose)$/.test(h));
    if (ci < 0) ci = head.findIndex(h => /^(close|zatvaranje|cena|spy)$/.test(h));
    if (di < 0 || ci < 0) throw new Error('Nisu pronađene kolone Date i Close.');
    const rows = [];
    for (const l of lines.slice(1)) {
      const c = l.split(sep).map(x => x.trim().replace(/^"|"$/g, ''));
      const d = c[di], v = Number(String(c[ci]).replace(sep === ';' ? ',' : /^$/, '.'));
      if (!/^\d{4}-\d{2}-\d{2}/.test(d) || !Number.isFinite(v) || v <= 0) continue;
      rows.push([d.slice(0, 10), v]);
    }
    rows.sort((a, b) => a[0] < b[0] ? -1 : 1);
    const dedup = rows.filter((r, i) => i === 0 || r[0] !== rows[i - 1][0]);
    if (dedup.length < 260) throw new Error(`Fajl ima ${dedup.length} ispravnih redova, a potrebno je najmanje 260 dana.`);
    return {dates: dedup.map(r => r[0]), close: dedup.map(r => r[1])};
  }
  function readCsv(file) {
    return new Promise((ok, fail) => {
      if (file.size > 20e6) { fail(new Error('Fajl je veći od 20 MB.')); return; }
      const fr = new FileReader();
      fr.onload = () => { try { ok(parseCsv(String(fr.result))); } catch (e) { fail(e); } };
      fr.onerror = () => fail(new Error('Fajl nije mogao da se pročita.'));
      fr.readAsText(file);
    });
  }

  // poveže sve prikaze u delu stranice koji još nisu povezani
  function bindAll(root) {
    if (!root) return () => {};
    const cl = [...root.querySelectorAll('.lk-fig:not([data-bound])')].map(el => { el.dataset.bound = '1'; return bind(el.id.slice(4)); });
    renderTex(root);
    return () => cl.forEach(c => c && c());
  }

  window.lk = {H, fx, pc, pp, tex, renderTex, chart, figure, bind, bindAll, codeBlock, bindCode, questions, bindQuestions, conceptState, loadKnowledge: load, saveKnowledge: save, readCsv, parseCsv, figs, colors: C};
})();
