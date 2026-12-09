/* Interaktivni sloj za grafikone na platnu: vertikalni nišan, istaknute tačke i oblačić sa vrednostima.
   Svaka funkcija koja crta grafikon poziva chartHover(canvas, model) na kraju crtanja. */
(function () {
  let tip;
  function tipEl() {
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'chart-tip';
      tip.setAttribute('role', 'status');
      tip.hidden = true;
      document.body.appendChild(tip);
    }
    return tip;
  }
  const numFmt = new Intl.NumberFormat('sr-Latn-RS', {maximumFractionDigits: 5});
  function fmtValue(v) {
    if (typeof v === 'string') return v;
    if (!Number.isFinite(v)) return '-';
    const a = Math.abs(v);
    const d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 0.1 ? 3 : 5;
    return new Intl.NumberFormat('sr-Latn-RS', {maximumFractionDigits: d}).format(v);
  }
  const probe = document.createElement('span');
  function norm(color) {
    if (!color) return '';
    probe.style.color = '';
    probe.style.color = color;
    if (!probe.isConnected) document.body.appendChild(probe);
    return getComputedStyle(probe).color;
  }
  function legendName(canvas, color, fallback) {
    const root = canvas.closest('.pg-lab, .ta-lab, figure, .lab');
    if (!root || !color) return fallback;
    const want = norm(color);
    for (const li of root.querySelectorAll('.legend li')) {
      const sw = li.querySelector('span');
      if (sw && norm(sw.style.background || sw.style.backgroundColor) === want) return li.textContent.trim();
    }
    return fallback;
  }

  function nearestIndex(m, x) {
    if (m.indexAt) return m.indexAt(x);
    let best = -1, dist = Infinity;
    for (let i = 0; i < m.n; i++) {
      const d = Math.abs(m.xAt(i) - x);
      if (d < dist) { dist = d; best = i; }
    }
    return best;
  }

  function restore(canvas) {
    if (canvas._pgSnap) canvas.getContext('2d').putImageData(canvas._pgSnap, 0, 0);
  }

  function draw(canvas, ev) {
    const m = canvas._pgHover;
    if (!m) return;
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left, y = ev.clientY - rect.top;
    const ctx = canvas.getContext('2d');
    if (!canvas._pgSnap) canvas._pgSnap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    restore(canvas);
    const ratio = canvas.width / (canvas.clientWidth || 1);
    const t = tipEl();
    if (x < (m.left ?? 0) - 6 || x > (m.right ?? rect.width) + 6) { t.hidden = true; return; }
    let title = '', rows = [], marks = [];
    if (m.kind === 'points') {
      let best = -1, dist = 18 * 18;
      m.points.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < dist) { dist = d; best = i; } });
      if (best < 0) { t.hidden = true; canvas.style.cursor = ''; return; }
      const p = m.points[best];
      title = p.title || '';
      rows = p.rows || [];
      marks = [{x: p.x, y: p.y, color: p.color || '#032943', r: 6}];
      canvas.style.cursor = 'pointer';
    } else {
      const i = nearestIndex(m, x);
      if (i < 0 || i >= m.n) { t.hidden = true; return; }
      const cx = m.xAt(i);
      title = m.title ? m.title(i) : 'Tačka ' + (i + 1);
      rows = m.rows(i).filter(r => r && (typeof r.value === 'string' || Number.isFinite(r.value)));
      marks = (m.points ? m.points(i) : []).filter(p => Number.isFinite(p.y));
      ctx.save();
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.strokeStyle = 'rgba(3,41,67,.45)';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, m.top ?? 0); ctx.lineTo(cx, m.bottom ?? rect.height); ctx.stroke();
      if (m.band) {
        ctx.fillStyle = 'rgba(47,134,196,.12)';
        ctx.fillRect(cx - m.band / 2, m.top ?? 0, m.band, (m.bottom ?? rect.height) - (m.top ?? 0));
      }
      ctx.restore();
    }
    ctx.save();
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    marks.forEach(p => {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r || 4.5, 0, 7);
      ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = 2.2; ctx.strokeStyle = p.color || '#032943'; ctx.stroke();
    });
    ctx.restore();
    if (!rows.length && !title) { t.hidden = true; return; }
    t.innerHTML = (title ? `<strong>${escTip(title)}</strong>` : '') + rows.map(r =>
      `<span class="chart-tip-row"><i style="background:${r.color || '#0967a0'}"></i>${escTip(r.label)}<b>${escTip(fmtValue(r.value))}</b></span>`).join('');
    t.hidden = false;
    const tw = t.offsetWidth, th = t.offsetHeight;
    let left = ev.clientX + 16, top = ev.clientY + 14;
    if (left + tw > window.innerWidth - 8) left = ev.clientX - tw - 16;
    if (top + th > window.innerHeight - 8) top = ev.clientY - th - 14;
    t.style.left = Math.max(8, left) + 'px';
    t.style.top = Math.max(8, top) + 'px';
  }
  function escTip(v) {
    return String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  }
  function leave(canvas) {
    restore(canvas);
    canvas.style.cursor = '';
    tipEl().hidden = true;
  }

  window.chartHover = function (canvas, model) {
    if (!canvas) return;
    canvas._pgHover = model;
    canvas._pgSnap = null;
    canvas.classList.add('has-hover');
    if (canvas._pgBound) return;
    canvas._pgBound = true;
    canvas.addEventListener('pointermove', ev => draw(canvas, ev));
    canvas.addEventListener('pointerdown', ev => draw(canvas, ev));
    canvas.addEventListener('pointerleave', () => leave(canvas));
  };
  window.chartLegendName = legendName;
  window.addEventListener('scroll', () => { if (tip) tip.hidden = true; }, {passive: true});
})();
