/* Tema, platno i offline rad. Učitava se pre ostalih skripti,
   da bi prvi crtež grafikona već imao boje izabranog režima. */
(function () {
  const doc = document.documentElement;
  const ver = (document.currentScript?.src.split('?')[1]) || '';
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} }
  };
  const mq = matchMedia('(prefers-color-scheme: dark)');

  const savedTheme = store.get('ip-tema');
  if (savedTheme === 'light' || savedTheme === 'dark') doc.dataset.theme = savedTheme;

  const mode = () => doc.dataset.theme || (mq.matches ? 'dark' : 'light');
  window.ipMode = mode;

  // Stari grafikoni zadaju boje kao FON heks vrednosti. Presrećemo dodelu boje
  // na platnu i prevodimo je u paletu aktivnog režima.
  const proto = CanvasRenderingContext2D.prototype;
  ['fillStyle', 'strokeStyle', 'shadowColor'].forEach(prop => {
    const d = Object.getOwnPropertyDescriptor(proto, prop);
    Object.defineProperty(proto, prop, {
      get() { return d.get.call(this); },
      set(v) { d.set.call(this, typeof v === 'string' && !this.canvas.dataset.raw ? ipTheme.map(v, mode()) : v); },
      configurable: true
    });
  });
  const fontDesc = Object.getOwnPropertyDescriptor(proto, 'font');
  Object.defineProperty(proto, 'font', {
    get() { return fontDesc.get.call(this); },
    set(v) { fontDesc.set.call(this, String(v).replace(/system-ui,?\s*(sans-serif)?|Inter,?/g, '"Jost",').replace(/,\s*$/, '').replace(/,,/g, ',')); },
    configurable: true
  });
  // grafikon nacrtan pre nego što stigne font sajta crta se ponovo
  document.fonts?.addEventListener('loadingdone', e => { if (e.fontfaces.some(f => f.family.includes('Jost'))) softRedraw(); });
  const addStop = CanvasGradient.prototype.addColorStop;
  CanvasGradient.prototype.addColorStop = function (o, c) { return addStop.call(this, o, ipTheme.map(c, mode())); };

  // SVG i inline stilovi koje skripte upisuju kao HTML
  const ATTRS = ['fill', 'stroke', 'stop-color'];
  const HEX = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g;
  function recolor(el) {
    if (el.nodeType !== 1 || el.closest?.('.top,.site-footer,.qr-blok,.lk')) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (v && /^(#|rgb)/.test(v)) {
        if (!el.dataset['c0' + a]) el.dataset['c0' + a] = v;
        el.setAttribute(a, ipTheme.map(el.dataset['c0' + a], mode()));
      }
    }
    const st = el.getAttribute('style');
    if (st && HEX.test(st)) {
      if (!el.dataset.c0style) el.dataset.c0style = st;
      el.setAttribute('style', el.dataset.c0style.replace(HEX, c => ipTheme.map(c, mode())));
      if (el.classList.contains('pg-cell')) heatCell(el);
    }
    HEX.lastIndex = 0;
  }
  // Ćelije toplotne mape: boja se približi pozadini stranice dok tekst ne dobije kontrast od bar 4,5:1.
  function heatCell(el) {
    const bg = ipTheme.parse(getComputedStyle(el).backgroundColor);
    if (!bg) return;
    const dark = mode() === 'dark';
    const page = dark ? [27, 28, 25] : [250, 248, 243], ink = dark ? '#e9e5da' : '#1a1d1a';
    let c = bg.slice(0, 3);
    for (let i = 0; i < 12 && ipTheme.contrast(ipTheme.fmt(c, 1), ink) < 4.6; i++) c = c.map((v, k) => Math.round(v + (page[k] - v) * 0.15));
    el.style.background = ipTheme.fmt(c, 1);
    el.style.color = ink;
  }

  const sweep = root => {
    recolor(root);
    root.querySelectorAll?.('[fill],[stroke],[stop-color],[style*="#"],[style*="rgb"]').forEach(recolor);
  };
  new MutationObserver(list => {
    for (const m of list) m.addedNodes.forEach(n => n.nodeType === 1 && sweep(n));
  }).observe(doc, {childList: true, subtree: true});

  // Ponovo boji sve grafikone bez ponovnog crtanja lekcije, pa vrednosti u simulacijama ostaju iste.
  function softRedraw() {
    sweep(document.body);
    dispatchEvent(new Event('resize'));
    document.querySelectorAll('canvas').forEach(c => {
      if (c.parentElement?.chartData && typeof drawChart === 'function') drawChart(c, c.parentElement.chartData);
    });
    document.querySelectorAll('.pg-lab, .ta-lab').forEach(lab => {
      if (lab.closest('.lk-fig')) return;
      const el = lab.querySelector('[data-k], input, select');
      if (el) { el.dispatchEvent(new Event('input', {bubbles: true})); el.dispatchEvent(new Event('change', {bubbles: true})); }
    });
    document.dispatchEvent(new CustomEvent('ip-tema'));
  }

  function redraw() {
    sweep(document.body);
    const y = scrollY;
    if (typeof render === 'function' && document.getElementById('sadrzaj')) {
      // app.js crta lekciju samo kad se promeni ruta, pa je ovde ponovo crtamo ceo
      try { renderedRoute = null; } catch {}
      render(); scrollTo(0, y);
    }
    document.dispatchEvent(new CustomEvent('ip-tema'));
  }
  mq.addEventListener('change', () => { if (!doc.dataset.theme) softRedraw(); });

  function setTheme(next) {
    if (next === 'auto') { delete doc.dataset.theme; store.set('ip-tema', null); }
    else { doc.dataset.theme = next; store.set('ip-tema', next); }
    syncButtons();
    softRedraw();
  }
  window.ipSetTheme = setTheme;

  function syncButtons() {
    const t = document.querySelector('[data-tema]');
    if (t) {
      const dark = mode() === 'dark';
      t.setAttribute('aria-pressed', String(dark));
      t.querySelector('span').textContent = dark ? 'Svetli režim' : 'Tamni režim';
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.querySelector('.site-header');
    if (bar && !bar.querySelector('.view-tools')) {
      bar.insertAdjacentHTML('beforeend', `<div class="view-tools">
        <button type="button" class="view-btn" data-tema aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg><span>Tamni režim</span></button>
      </div>`);
      bar.querySelector('[data-tema]').addEventListener('click', () => setTheme(mode() === 'dark' ? 'light' : 'dark'));
    }
    syncButtons();
    sweep(document.body);
    // visina zaglavlja, da se lepljive trake na slikama zaustave ispod njega
    const top = document.querySelector('.top');
    if (top) new ResizeObserver(() => doc.style.setProperty('--vrh', top.offsetHeight + 'px')).observe(top);
  });

  // Štampa uvek ide u svetlom režimu, da tonovi na papiru budu čitljivi.
  let before = null;
  addEventListener('beforeprint', () => {
    before = doc.dataset.theme || 'auto';
    if (mode() === 'dark') { doc.dataset.theme = 'light'; softRedraw(); }
  });
  addEventListener('afterprint', () => {
    if (before && before !== (doc.dataset.theme || 'auto')) {
      if (before === 'auto') delete doc.dataset.theme; else doc.dataset.theme = before;
      softRedraw();
    }
    before = null;
  });

  // Font za kod nije potreban za prvi prikaz, pa ne zauzima mrežu dok stižu tekst i skripte lekcije.
  addEventListener('load', () => setTimeout(() => {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = 'mono.css' + (ver ? '?' + ver : '');
    document.head.append(l);
  }, 1500));

  if ('serviceWorker' in navigator && location.protocol !== 'file:' && !/[?&]nosw\b/.test(location.search)) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();

/* Znakovi za indeks (ₜ, ₋₁, ₁₂) ne postoje u fontu sajta, pa bi ih pregledač crtao drugim fontom.
   Zato se u prikazanom tekstu pišu običnim slovima i ciframa u pravom podindeksu. */
(() => {
  const znak = {'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','₊':'+','₋':'−','ₐ':'a','ₑ':'e','ₒ':'o','ₓ':'x','ₕ':'h','ₖ':'k','ₗ':'l','ₘ':'m','ₙ':'n','ₚ':'p','ₛ':'s','ₜ':'t','ᵢ':'i','ⱼ':'j'};
  const niz = new RegExp('([' + Object.keys(znak).join('') + ']+)');
  const preskoci = 'code,pre,textarea,option,select,script,style,svg,sub,.katex,[data-tex]';
  const sredi = koren => {
    const hod = document.createTreeWalker(koren, NodeFilter.SHOW_TEXT);
    const cvorovi = koren.nodeType === 3 ? [koren] : [];
    while (hod.nextNode()) cvorovi.push(hod.currentNode);
    cvorovi.forEach(t => {
      if (!niz.test(t.data) || !t.parentElement || t.parentElement.closest(preskoci)) return;
      const delovi = t.data.split(niz).map((deo, i) => {
        if (!(i % 2)) return document.createTextNode(deo);
        const sub = document.createElement('sub'); sub.textContent = [...deo].map(z => znak[z]).join(''); return sub;
      });
      // omotač čuva razmake u rasporedima gde bi svaki deo postao zasebna kolona
      const omot = document.createElement('ip-i'); omot.append(...delovi); t.replaceWith(omot);
    });
  };
  // skripta je u zaglavlju, pa se čeka da telo strane postoji
  const kreni = () => {
    sredi(document.body);
    new MutationObserver(promene => promene.forEach(p => p.addedNodes.forEach(sredi))).observe(document.body, {childList: true, subtree: true});
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', kreni); else kreni();
})();
