/* Sekcija „U praksi i česte greške“: konkretan slučaj sa vizualom, poređenjem greške i ispravnog postupka i poukom.
   Podaci su u praksaSlucaj (slucaj-1.js, slucaj-2.js). Vizual se crta kao SVG, a kartice greške i ispravnog postupka ističu svoj deo grafikona. */
const praksaSlucaj = {};

(function () {
  const BOJE = {greska: '#d64545', ispravno: '#0a9e7c', osnova: '#6f8394'};
  const W = 560, H = 240, L = 52, R = 18, T = 18, B = 34;
  const e = v => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const fmt = (v, u) => {
    const a = Math.abs(v);
    const d = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 1 : a >= 1 ? 2 : 3;
    return new Intl.NumberFormat('sr-Latn-RS', {maximumFractionDigits: d}).format(v) + (u ? ' ' + u : '');
  };
  const nice = (lo, hi) => {
    if (lo === hi) { lo -= 1; hi += 1; }
    const raw = (hi - lo) / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
    return [Math.floor(lo / step - 1e-9) * step, Math.ceil(hi / step + 1e-9) * step];
  };
  const ticks = (lo, hi) => {
    const out = [];
    const raw = (hi - lo) / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
    for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) out.push(Math.round(v / step) * step);
    return out;
  };
  function osa(lo, hi, u) {
    let out = '';
    for (const v of ticks(lo, hi)) {
      const y = T + (H - T - B) * (hi - v) / (hi - lo);
      out += `<line class="g" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="t" x="${L - 6}" y="${y + 4}" text-anchor="end">${e(fmt(v))}</text>`;
    }
    return out + (u ? `<text class="t u" x="${L - 6}" y="${T - 6}" text-anchor="end">${e(u)}</text>` : '');
  }
  function linije(v) {
    const n = Math.max(...v.serije.map(s => s.vrednosti.length));
    const sve = v.serije.flatMap(s => s.vrednosti).concat((v.nivoi || []).map(r => r.y)).filter(Number.isFinite);
    const [lo, hi] = nice(Math.min(...sve), Math.max(...sve));
    const x = i => L + (W - L - R) * i / Math.max(1, n - 1), y = val => T + (H - T - B) * (hi - val) / (hi - lo);
    let s = osa(lo, hi, v.jedinica);
    (v.x || []).forEach((lab, i) => { if (lab !== '') s += `<text class="t" x="${x(i)}" y="${H - B + 16}" text-anchor="middle">${e(lab)}</text>`; });
    (v.nivoi || []).forEach(r => {
      s += `<g class="r-${r.uloga || 'osnova'}"><line class="ref" x1="${L}" x2="${W - R}" y1="${y(r.y)}" y2="${y(r.y)}" stroke="${BOJE[r.uloga || 'osnova']}"/><text class="t ref-t" x="${W - R - 4}" y="${y(r.y) - 5}" text-anchor="end" fill="${BOJE[r.uloga || 'osnova']}">${e(r.tekst)}</text></g>`;
    });
    v.serije.forEach(se => {
      const c = BOJE[se.uloga];
      let d = '', pen = false;
      se.vrednosti.forEach((val, i) => {
        if (!Number.isFinite(val)) { pen = false; return; }
        d += (pen ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(val).toFixed(1);
        pen = true;
      });
      s += `<g class="r-${se.uloga}"><path class="ln" d="${d}" stroke="${c}"/>` + se.vrednosti.map((val, i) => Number.isFinite(val)
        ? `<circle class="pt" cx="${x(i)}" cy="${y(val)}" r="3.6" fill="${c}" data-tip="${e(se.ime)}|${e((v.x && v.x[i]) || (v.xIme || 'Tačka') + ' ' + (i + 1))}|${e(fmt(val, v.jedinica))}"/>` : '').join('') + '</g>';
    });
    s += oznake(v, i => x(i), (i, se) => y(v.serije[se ?? 0].vrednosti[i]));
    return s;
  }
  function svece(v) {
    const n = v.svece.length;
    const sve = v.svece.flat().concat((v.nivoi || []).map(r => r.y));
    const mn = Math.min(...sve), mx = Math.max(...sve), pad = (mx - mn) * 0.06;
    const lo = mn - pad, hi = mx + pad + (v.oznake?.length ? (mx - mn) * 0.32 : 0);
    const step = (W - L - R) / n, x = i => L + step * (i + 0.5), y = val => T + (H - T - B) * (hi - val) / (hi - lo);
    let s = osa(lo, hi, v.jedinica);
    (v.nivoi || []).forEach(r => {
      s += `<g class="r-${r.uloga || 'osnova'}"><line class="ref" x1="${L}" x2="${W - R}" y1="${y(r.y)}" y2="${y(r.y)}" stroke="${BOJE[r.uloga || 'osnova']}"/><text class="t ref-t" x="${W - R - 4}" y="${y(r.y) - 5}" text-anchor="end" fill="${BOJE[r.uloga || 'osnova']}">${e(r.tekst)}</text></g>`;
    });
    v.svece.forEach(([o, h, l, c], i) => {
      const up = c >= o, col = up ? '#0a9e7c' : '#d64545', bw = Math.min(18, step * 0.55);
      const top = y(Math.max(o, c)), bot = y(Math.min(o, c));
      s += `<g class="cd" data-tip="Sveća ${i + 1}|O ${e(fmt(o))} · H ${e(fmt(h))}|L ${e(fmt(l))} · C ${e(fmt(c))}"><line x1="${x(i)}" x2="${x(i)}" y1="${y(h)}" y2="${y(l)}" stroke="${col}" stroke-width="1.6"/><rect x="${x(i) - bw / 2}" y="${top}" width="${bw}" height="${Math.max(1.5, bot - top)}" fill="${up ? '#fff' : col}" stroke="${col}" stroke-width="1.6" rx="1.5"/><rect class="hit" x="${x(i) - step / 2}" y="${T}" width="${step}" height="${H - T - B}" fill="transparent"/></g>`;
    });
    s += oznake(v, x, i => y(v.svece[i][1]) - 11, true);
    return s;
  }
  function oznake(v, x, yOf, vrh) {
    return (v.oznake || []).map(m => {
      const c = BOJE[m.uloga || 'osnova'], cx = x(m.i), cy = m.y != null ? m.y : yOf(m.i, m.serija);
      const up = cy > T + 40, ty = vrh ? T + 6 : up ? cy - 16 : cy + 24;
      const anchor = cx > W - 150 ? 'end' : cx < L + 90 ? 'start' : 'middle';
      return `<g class="mk r-${m.uloga || 'osnova'}"><circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${c}" stroke-width="2.4"/><text class="mk-t" x="${cx}" y="${ty}" text-anchor="${anchor}" fill="${c}">${e(m.tekst)}</text></g>`;
    }).join('');
  }
  function stubovi(v) {
    const vals = v.stavke.map(s => s.vrednost);
    const lo0 = Math.min(0, ...vals), hi0 = Math.max(0, ...vals);
    const [lo, hi] = nice(lo0, hi0);
    const n = v.stavke.length, step = (W - L - R) / n, bw = Math.min(70, step * 0.56);
    const y = val => T + (H - T - B - 18) * (hi - val) / (hi - lo);
    let s = '';
    for (const val of ticks(lo, hi)) {
      const yy = y(val);
      s += `<line class="g" x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}"/><text class="t" x="${L - 6}" y="${yy + 4}" text-anchor="end">${e(fmt(val))}</text>`;
    }
    if (v.jedinica) s += `<text class="t u" x="${L - 6}" y="${T - 6}" text-anchor="end">${e(v.jedinica)}</text>`;
    s += `<line class="zero" x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}"/>`;
    v.stavke.forEach((it, i) => {
      const cx = L + step * (i + 0.5), c = BOJE[it.uloga || 'osnova'];
      const y1 = y(Math.max(0, it.vrednost)), y2 = y(Math.min(0, it.vrednost));
      const words = it.oznaka.split(' '), lines = [''];
      words.forEach(w => { if ((lines[lines.length - 1] + ' ' + w).trim().length > Math.max(12, step / 6.6)) lines.push(w); else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim(); });
      s += `<g class="br r-${it.uloga || 'osnova'}" data-tip="${e(it.oznaka)}||${e(fmt(it.vrednost, v.jedinica))}"><rect x="${cx - bw / 2}" y="${y1}" width="${bw}" height="${Math.max(1.5, y2 - y1)}" fill="${c}" rx="4" style="--d:${i * 90}ms"/>` +
        `<text class="val" x="${cx}" y="${it.vrednost >= 0 ? y1 - 6 : y2 + 14}" text-anchor="middle" fill="${c}">${e(fmt(it.vrednost))}</text>` +
        `<text class="t lab" x="${cx}" y="${H - B + 2}" text-anchor="middle">${lines.slice(0, 3).map((ln, j) => `<tspan x="${cx}" dy="${j ? 12 : 0}">${e(ln)}</tspan>`).join('')}</text></g>`;
    });
    return s;
  }
  function legenda(v) {
    const items = [];
    (v.serije || []).forEach(s => items.push([s.uloga, s.ime]));
    if (v.tip === 'svece') items.push(['ispravno', 'rastuća sveća'], ['greska', 'opadajuća sveća']);
    return items.length ? `<ul class="pg-case-legend">${items.map(([u, t]) => `<li class="r-${u}"><span style="background:${BOJE[u]}"></span>${e(t)}</li>`).join('')}</ul>` : '';
  }
  function svg(v) {
    const body = v.tip === 'stubovi' ? stubovi(v) : v.tip === 'svece' ? svece(v) : linije(v);
    const h = v.tip === 'stubovi' ? H + 12 : H;
    return `<svg class="pg-case-svg" viewBox="0 0 ${W} ${h}" role="img" aria-label="${e(v.opis || 'Vizual slučaja')}">${body}</svg>${legenda(v)}`;
  }

  window.renderSlucaj = function (k) {
    const c = praksaSlucaj[k];
    if (!c) return '';
    return `<div class="pg-case">
      <div class="pg-case-head"><span class="pg-case-tag">Slučaj iz prakse</span><h4>${e(c.naslov)}</h4><p>${e(c.situacija)}</p></div>
      <div class="pg-case-grid">
        <figure class="pg-case-fig">${svg(c.vizual)}${c.vizual.opis ? `<figcaption>${e(c.vizual.opis)}</figcaption>` : ''}</figure>
        <div class="pg-case-cards">
          <div class="pg-case-card bad" tabindex="0" data-focus="greska"><span class="pg-case-label">Česta greška</span><strong>${e(c.greska.naslov)}</strong><p>${e(c.greska.tekst)}</p></div>
          <div class="pg-case-card good" tabindex="0" data-focus="ispravno"><span class="pg-case-label">Ispravan postupak</span><strong>${e(c.ispravno.naslov)}</strong><p>${e(c.ispravno.tekst)}</p></div>
        </div>
      </div>
      <p class="pg-case-lesson"><strong>Pouka</strong>${e(c.pouka)}</p>
    </div>`;
  };

  /* Interakcija: kartica ističe svoj deo grafikona, a elementi sa data-tip prikazuju oblačić. */
  let tip;
  const tipEl = () => {
    if (!tip) { tip = document.createElement('div'); tip.className = 'chart-tip'; tip.hidden = true; document.body.appendChild(tip); }
    return tip;
  };
  const focus = (card, on) => {
    const box = card.closest('.pg-case');
    if (!box) return;
    box.dataset.focus = on ? card.dataset.focus : '';
  };
  document.addEventListener('pointerover', ev => {
    const card = ev.target.closest?.('.pg-case-card');
    if (card) focus(card, true);
    const el = ev.target.closest?.('.pg-case-svg [data-tip]');
    if (el) {
      const [a, b, c] = el.dataset.tip.split('|');
      const t = tipEl();
      t.innerHTML = `<strong>${e(a)}</strong>${b ? `<span class="chart-tip-row">${e(b)}</span>` : ''}${c ? `<span class="chart-tip-row">${e(c)}</span>` : ''}`;
      t.hidden = false;
      el.classList.add('on');
    }
  });
  document.addEventListener('pointermove', ev => {
    if (!tip || tip.hidden || !ev.target.closest?.('.pg-case-svg [data-tip]')) return;
    const tw = tip.offsetWidth;
    tip.style.left = Math.min(window.innerWidth - tw - 8, ev.clientX + 14) + 'px';
    tip.style.top = (ev.clientY + 14) + 'px';
  });
  document.addEventListener('pointerout', ev => {
    const card = ev.target.closest?.('.pg-case-card');
    if (card && !card.contains(ev.relatedTarget)) focus(card, false);
    const el = ev.target.closest?.('.pg-case-svg [data-tip]');
    if (el && !el.contains(ev.relatedTarget)) { el.classList.remove('on'); if (tip) tip.hidden = true; }
  });
  document.addEventListener('focusin', ev => { const c = ev.target.closest?.('.pg-case-card'); if (c) focus(c, true); });
  document.addEventListener('focusout', ev => { const c = ev.target.closest?.('.pg-case-card'); if (c) focus(c, false); });
  window.addEventListener('scroll', () => { if (tip) tip.hidden = true; }, {passive: true});
})();

/* Prelazi sekcija: svaka sekcija dela lekcije ulazi u vidno polje sa blagim pomeranjem, a marker na formulama se „povlači“ preko teksta. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, {rootMargin: '0px 0px -8% 0px', threshold: 0.06});
  const watch = root => {
    root.querySelectorAll?.('.pg-step:not([data-rv]), .pg-case:not([data-rv]), .pg-extra-example:not([data-rv]), .pg-reading:not([data-rv]), .pg-formulas:not([data-rv])').forEach(el => {
      el.dataset.rv = '1';
      if (reduce) el.classList.add('is-in'); else io.observe(el);
    });
  };
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && watch(n)))).observe(document.documentElement, {childList: true, subtree: true});
  document.addEventListener('DOMContentLoaded', () => watch(document));
})();
