/* Deo „Primeri“: konkretan slučaj sa vizualom i poređenjem greške i ispravnog postupka.
   Podaci su u praksaSlucaj, dodatni slučajevi u praksaSlucaj2, a koraci analize kroz vreme u praksaTok. Vizual se crta kao SVG, a kartice greške i ispravnog postupka ističu svoj deo grafikona.
   Sadržaj svake lekcije stoji u lekcije/<id>.js i dopunjuje ove objekte kad se lekcija otvori. Ključ je sourceKey dela lekcije.
   U dopuna su polja teorija, formule [[naziv, formula, napomena]], primer {naslov, uvod, koraci, zakljucak} i citanje [stavke]. */
const dopuna = {};
const praksaSlucaj = {};
const praksaSlucaj2 = {};
const praksaTok = {};
const praksaPrimeri = {};
// koraci analize kroz vreme idu uz slučaj iz iste lekcije
function spojiTok() { Object.entries(praksaTok).forEach(([k, v]) => { if (praksaSlucaj[k]) praksaSlucaj[k].tok = v; }); }

(function () {
  const BOJE = {greska: '#d64545', ispravno: '#0a9e7c', osnova: '#6f8394'};
  let W = 560, H = 240, LIM = Infinity;
  const L = 52, R = 18, T = 18, B = 34;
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
  function osa(lo, hi) {
    let out = '';
    for (const v of ticks(lo, hi)) {
      const y = T + (H - T - B) * (hi - v) / (hi - lo);
      const val = Math.abs(v) < 1e-9 ? 0 : v;
      out += `<line class="g" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="t" x="${L - 6}" y="${y + 4}" text-anchor="end">${e(fmt(val))}</text>`;
    }
    return out;
  }
  function linije(v) {
    const n = Math.max(...v.serije.map(s => s.vrednosti.length));
    const sve = v.serije.flatMap(s => s.vrednosti).concat((v.nivoi || []).map(r => r.y)).filter(Number.isFinite);
    const [lo, hi] = nice(Math.min(...sve), Math.max(...sve));
    const x = i => L + (W - L - R) * i / Math.max(1, n - 1), y = val => T + (H - T - B) * (hi - val) / (hi - lo);
    let s = osa(lo, hi);
    (v.x || []).forEach((lab, i) => { if (lab !== '') s += `<text class="t" x="${x(i)}" y="${H - B + 16}" text-anchor="${i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}">${e(lab)}</text>`; });
    (v.nivoi || []).forEach(r => {
      s += `<g class="r-${r.uloga || 'osnova'}"><line class="ref" x1="${L}" x2="${W - R}" y1="${y(r.y)}" y2="${y(r.y)}" stroke="${BOJE[r.uloga || 'osnova']}"/><text class="t ref-t" x="${W - R - 4}" y="${y(r.y) - 5}" text-anchor="end" fill="${BOJE[r.uloga || 'osnova']}">${e(r.tekst)}</text></g>`;
    });
    v.serije.forEach(se => {
      const c = BOJE[se.uloga];
      let d = '', pen = false;
      se.vrednosti.forEach((val, i) => {
        if (!Number.isFinite(val) || i >= LIM) { pen = false; return; }
        d += (pen ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(val).toFixed(1);
        pen = true;
      });
      s += `<g class="r-${se.uloga}"><path class="ln" d="${d}" stroke="${c}"/>` + se.vrednosti.map((val, i) => Number.isFinite(val) && i < LIM
        ? `<circle class="pt" cx="${x(i)}" cy="${y(val)}" r="3.6" fill="${c}" data-tip="${e(se.ime)}|${e((v.x && v.x[i]) || (v.xIme || 'Tačka') + ' ' + (i + 1))}|${e(fmt(val, v.jedinica))}"/>` : '').join('') + '</g>';
    });
    if (LIM < n) s += `<line class="now" x1="${x(LIM - 1)}" x2="${x(LIM - 1)}" y1="${T}" y2="${H - B}"/><rect class="future" x="${x(LIM - 1)}" y="${T}" width="${W - R - x(LIM - 1)}" height="${H - T - B}"/>`;
    s += oznake(v, i => x(i), (i, se) => y(v.serije[se ?? 0].vrednosti[i]));
    return s;
  }
  function svece(v) {
    const n = v.svece.length;
    const sve = v.svece.flat().concat((v.nivoi || []).map(r => r.y));
    const mn = Math.min(...sve), mx = Math.max(...sve), pad = (mx - mn) * 0.06;
    const lo = mn - pad, hi = mx + pad + (v.oznake?.length ? (mx - mn) * 0.32 : 0);
    const step = (W - L - R) / n, x = i => L + step * (i + 0.5), y = val => T + (H - T - B) * (hi - val) / (hi - lo);
    let s = osa(lo, hi);
    (v.nivoi || []).forEach(r => {
      s += `<g class="r-${r.uloga || 'osnova'}"><line class="ref" x1="${L}" x2="${W - R}" y1="${y(r.y)}" y2="${y(r.y)}" stroke="${BOJE[r.uloga || 'osnova']}"/><text class="t ref-t" x="${W - R - 4}" y="${y(r.y) - 5}" text-anchor="end" fill="${BOJE[r.uloga || 'osnova']}">${e(r.tekst)}</text></g>`;
    });
    v.svece.forEach(([o, h, l, c], i) => {
      if (i >= LIM) { s += `<text class="t" x="${x(i)}" y="${H - B + 16}" text-anchor="middle" opacity=".35">${i + 1}</text><rect class="future-c" x="${x(i) - step * 0.3}" y="${T + 4}" width="${step * 0.6}" height="${H - T - B - 8}" rx="6"/>`; return; }
      const up = c >= o, col = up ? '#0a9e7c' : '#d64545', bw = Math.min(34, step * 0.6);
      const top = y(Math.max(o, c)), bot = y(Math.min(o, c));
      s += `<g class="cd" data-tip="Sveća ${i + 1}|O ${e(fmt(o))} · H ${e(fmt(h))}|L ${e(fmt(l))} · C ${e(fmt(c))}"><line x1="${x(i)}" x2="${x(i)}" y1="${y(h)}" y2="${y(l)}" stroke="${col}" stroke-width="2.2"/><rect x="${x(i) - bw / 2}" y="${top}" width="${bw}" height="${Math.max(1.5, bot - top)}" fill="${up ? '#e8f8f2' : col}" stroke="${col}" stroke-width="2.2" rx="2.5"/><text class="t" x="${x(i)}" y="${H - B + 16}" text-anchor="middle">${i + 1}</text><rect class="hit" x="${x(i) - step / 2}" y="${T}" width="${step}" height="${H - T - B}" fill="transparent"/></g>`;
    });
    s += oznake(v, x, i => y(v.svece[i][1]) - 11, true);
    return s;
  }
  function oznake(v, x, yOf, vrh) {
    const zauzeto = [];
    return (v.oznake || []).filter(m => m.i < LIM).map(m => {
      const c = BOJE[m.uloga || 'osnova'], cx = x(m.i), cy = m.y != null ? m.y : yOf(m.i, m.serija);
      const up = cy > T + 40;
      let ty = vrh ? T + 6 : up ? cy - 16 : cy + 24;
      // susedne oznake na istoj visini spuštamo u sledeći red da se tekst ne preklapa
      const sir = String(m.tekst).length * 6.6;
      while (zauzeto.some(z => Math.abs(z.y - ty) < 13 && Math.abs(z.x - cx) < (z.s + sir) / 2 + 6)) ty += vrh || !up ? 14 : -14;
      zauzeto.push({x: cx, y: ty, s: sir});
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
    s += `<line class="zero" x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}"/>`;
    v.stavke.forEach((it, i) => {
      const cx = L + step * (i + 0.5), c = BOJE[it.uloga || 'osnova'];
      const y1 = y(Math.max(0, it.vrednost)), y2 = y(Math.min(0, it.vrednost));
      const words = it.oznaka.split(' '), lines = [''];
      const fut = i >= LIM;
      words.forEach(w => { if ((lines[lines.length - 1] + ' ' + w).trim().length > Math.max(12, step / 6.6)) lines.push(w); else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim(); });
      s += `<g class="br r-${it.uloga || 'osnova'}${fut ? ' fut' : ''}" data-tip="${e(it.oznaka)}||${e(fmt(it.vrednost, v.jedinica))}"><rect x="${cx - bw / 2}" y="${y1}" width="${bw}" height="${Math.max(1.5, y2 - y1)}" fill="${c}" rx="4" style="--d:${i * 90}ms"/>` +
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
    const unit = v.jedinica ? `<p class="pg-case-unit">${e(v.jedinica)}</p>` : '';
    return unit + svgOnly(v) + legenda(v);
  }
  function svgOnly(v, t) {
    const mob = window.innerWidth < 600;
    W = v.tip === 'svece' ? (mob ? 430 : 760) : (mob ? 400 : 560);
    H = v.tip === 'svece' ? 330 : mob ? 290 : 240;
    LIM = t ?? Infinity;
    const body = v.tip === 'stubovi' ? stubovi(v) : v.tip === 'svece' ? svece(v) : linije(v);
    LIM = Infinity;
    const h = v.tip === 'stubovi' ? H + 12 : H;
    const label = [v.opis || 'Grafikon primera', v.jedinica].filter(Boolean).join(' · ');
    return `<svg class="pg-case-svg" viewBox="0 0 ${W} ${h}" role="img" aria-label="${e(label)}">${body}</svg>`;
  }
  const duzina = v => v.tip === 'stubovi' ? v.stavke.length : v.tip === 'svece' ? v.svece.length : Math.max(...v.serije.map(s => s.vrednosti.length));
  function ocitavanje(v, t) {
    const i = t - 1;
    if (v.tip === 'stubovi') { const it = v.stavke[i]; return `<strong>${e(it.oznaka)}</strong> ${e(fmt(it.vrednost, v.jedinica))}`; }
    if (v.tip === 'svece') { const [o, h, l, c] = v.svece[i]; return `<strong>Sveća ${t}</strong> O ${e(fmt(o))} · H ${e(fmt(h))} · L ${e(fmt(l))} · C ${e(fmt(c))}`; }
    const lab = (v.x && v.x[i]) ? (v.xIme ? v.xIme + ' ' : '') + v.x[i] : (v.xIme || 'Tačka') + ' ' + t;
    return `<strong>${e(lab)}</strong> ` + v.serije.map(se => Number.isFinite(se.vrednosti[i]) ? `<span class="rd r-${se.uloga}"><i style="background:${BOJE[se.uloga]}"></i>${e(fmt(se.vrednosti[i], v.jedinica))}</span>` : '').join('');
  }
  const registar = {};
  let brojac = 0;

  function jedan(c, drugi) {
    const wide = c.vizual.tip === 'svece' ? ' wide' : '';
    const id = 'cs' + (++brojac), n = duzina(c.vizual), tok = c.tok || [];
    registar[id] = c;
    const start = n;
    const vreme = n > 1 ? `<div class="pg-case-time">
        <button type="button" class="pg-play" data-play aria-label="Pustite slučaj od početka">▶ Pustite</button>
        <label>${c.vizual.tip === 'stubovi' ? 'Korak' : 'Vreme'}<input type="range" min="1" max="${n}" value="${start}" data-time></label>
        <output class="pg-case-read">${ocitavanje(c.vizual, start)}</output>
      </div>` : '';
    const tokHtml = tok.length ? `<ol class="pg-case-tok">${tok.map((k, j) => `<li data-at="${k.i}"${k.i <= start ? ` class="on${j === tok.filter(z => z.i <= start).length - 1 ? ' cur' : ''}"` : ''}><button type="button" data-jump="${k.i}">${e(k.naslov || ('Trenutak ' + (j + 1)))}</button><p>${e(k.tekst)}</p></li>`).join('')}</ol>` : '';
    return `<div class="pg-case${drugi ? ' second' : ''}" data-case="${id}">
      <div class="pg-case-head"><span class="pg-case-tag">${drugi ? 'Dodatni primer' : 'Ilustrativni slučaj'}</span><h4>${e(c.naslov)}</h4><p>${e(c.situacija)}</p></div>
      <div class="pg-case-switch" role="group" aria-label="Šta prikazati na grafikonu">
        <span>Na grafikonu istaknite</span><button type="button" data-pin="" aria-pressed="true">Sve</button><button type="button" data-pin="greska" aria-pressed="false">Pogrešan pristup</button><button type="button" data-pin="ispravno" aria-pressed="false">Ispravan postupak</button>
      </div>
      <div class="pg-case-grid${wide}">
        <figure class="pg-case-fig">${svg(c.vizual)}${vreme}${c.vizual.opis ? `<figcaption>${e(c.vizual.opis)}</figcaption>` : ''}</figure>
        <div class="pg-case-cards">
          <div class="pg-case-card bad" tabindex="0" data-focus="greska"><span class="pg-case-label">Pogrešan pristup</span><strong>${e(c.greska.naslov)}</strong><p>${e(c.greska.tekst)}</p></div>
          <div class="pg-case-card good" tabindex="0" data-focus="ispravno"><span class="pg-case-label">Ispravan postupak</span><strong>${e(c.ispravno.naslov)}</strong><p>${e(c.ispravno.tekst)}</p></div>
        </div>
      </div>
      ${tokHtml ? `<div class="pg-case-walk"><h5>Kako se slučaj razvijao</h5><p class="pg-case-walk-uvod">Pređite mišem preko koraka ili ga dodirnite, pa će grafikon prikazati stanje u tom trenutku.</p>${tokHtml}</div>` : ''}
    </div>`;
  }
  function postavi(box, t, proba) {
    const c = registar[box.dataset.case];
    if (!c) return;
    if (!proba) box._t = t;
    const fig = box.querySelector('.pg-case-fig');
    fig.querySelector('svg').outerHTML = svgOnly(c.vizual, t);
    box.querySelector('[data-time]').value = t;
    box.querySelector('.pg-case-read').innerHTML = ocitavanje(c.vizual, t);
    let last = null;
    box.querySelectorAll('.pg-case-tok li').forEach(li => { const on = Number(li.dataset.at) <= t; li.classList.toggle('on', on); li.classList.remove('cur'); if (on) last = li; });
    last?.classList.add('cur');
  }
  document.addEventListener('input', ev => {
    const r = ev.target.closest?.('.pg-case [data-time]');
    if (r) postavi(r.closest('.pg-case'), Number(r.value));
  });
  document.addEventListener('click', ev => {
    const j = ev.target.closest?.('.pg-case-tok li[data-at]');
    if (j) { const box = j.closest('.pg-case'); if (box.querySelector('[data-time]')) postavi(box, Number(j.dataset.at)); return; }
    const p = ev.target.closest?.('.pg-case [data-play]');
    if (!p) return;
    const box = p.closest('.pg-case'), c = registar[box.dataset.case], n = duzina(c.vizual);
    clearInterval(box._timer);
    let t = 1;
    postavi(box, t);
    p.disabled = true;
    box._timer = setInterval(() => {
      t++;
      if (t > n || !box.isConnected) { clearInterval(box._timer); p.disabled = false; return; }
      postavi(box, t);
    }, c.vizual.tip === 'stubovi' ? 1100 : 650);
  });
  // pregled koraka pri prelasku mišem ili fokusu, a po izlasku grafikon se vraća na izabrani trenutak
  const pregled = ev => {
    const li = ev.target.closest?.('.pg-case-tok li[data-at]');
    if (!li) return;
    const box = li.closest('.pg-case');
    if (!box.querySelector('[data-time]')) return;
    if (box._t == null) box._t = Number(box.querySelector('[data-time]').value);
    postavi(box, Number(li.dataset.at), true);
  };
  const povratak = ev => {
    const ol = ev.target.closest?.('.pg-case-tok');
    if (!ol || (ev.relatedTarget && ol.contains(ev.relatedTarget))) return;
    const box = ol.closest('.pg-case');
    if (box._t != null && box.querySelector('[data-time]')) postavi(box, box._t);
  };
  document.addEventListener('mouseover', pregled);
  document.addEventListener('focusin', pregled);
  document.addEventListener('mouseout', povratak);
  document.addEventListener('focusout', povratak);
  window.renderSlucaj = function (k) {
    return (praksaSlucaj[k] ? jedan(praksaSlucaj[k]) : '') + (praksaSlucaj2[k] ? jedan(praksaSlucaj2[k], true) : '');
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
    box.dataset.focus = on ? card.dataset.focus : (box.dataset.pin || '');
  };
  document.addEventListener('click', ev => {
    const b = ev.target.closest?.('.pg-case-switch button');
    if (b) {
      const box = b.closest('.pg-case');
      box.dataset.pin = b.dataset.pin;
      box.dataset.focus = b.dataset.pin;
      b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      return;
    }
    const card = ev.target.closest?.('.pg-case .pg-case-card[data-focus]');
    if (card) {
      const box = card.closest('.pg-case');
      const pin = box.dataset.pin === card.dataset.focus ? '' : card.dataset.focus;
      box.querySelector(`.pg-case-switch button[data-pin="${pin}"]`)?.click();
    }
  });
  function placeTip(ev) {
    if (!tip || tip.hidden) return;
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = ev.clientX + 14, top = ev.clientY + 14;
    if (left + tw > window.innerWidth - 8) left = ev.clientX - tw - 14;
    if (top + th > window.innerHeight - 8) top = ev.clientY - th - 14;
    tip.style.left = Math.max(8, left) + 'px';
    tip.style.top = Math.max(8, top) + 'px';
  }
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
      placeTip(ev);
    }
  });
  document.addEventListener('pointerdown', ev => {
    const el = ev.target.closest?.('.pg-case-svg [data-tip]');
    if (el) {
      const [a, b, c] = el.dataset.tip.split('|');
      const t = tipEl();
      t.innerHTML = `<strong>${e(a)}</strong>${b ? `<span class="chart-tip-row">${e(b)}</span>` : ''}${c ? `<span class="chart-tip-row">${e(c)}</span>` : ''}`;
      t.hidden = false;
      el.classList.add('on');
      placeTip(ev);
    } else if (tip && !tip.hidden) {
      tip.hidden = true;
    }
  });
  document.addEventListener('pointermove', ev => {
    if (!tip || tip.hidden || !ev.target.closest?.('.pg-case-svg [data-tip]')) return;
    placeTip(ev);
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

/* Prelazi sekcija pri ulasku u vidno polje. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, {rootMargin: '0px 0px 40px 0px', threshold: 0});
  const watch = root => {
    root.querySelectorAll?.('.pg-step:not([data-rv]), .pg-case:not([data-rv]), .pg-extra-example:not([data-rv]), .pg-reading:not([data-rv])').forEach(el => {
      el.dataset.rv = '1';
      if (reduce) el.classList.add('is-in'); else io.observe(el);
    });
  };
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && watch(n)))).observe(document.documentElement, {childList: true, subtree: true});
  document.addEventListener('DOMContentLoaded', () => watch(document));
})();
