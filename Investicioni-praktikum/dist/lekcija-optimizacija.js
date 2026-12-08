/* Lekcija o optimizaciji: mreža parametara sa izdvojenim testom (vežba sa Python sveskom)
   i provere optimizacije, od genetskog algoritma do walk-forward postupka. */
(function () {
  const {H, fx, pc, tex, figure, bind, questions, bindQuestions, renderTex} = lk;
  const S = ipStrat, D = window.spyT12;
  const R = String.raw;
  const f2 = v => fx(v, 2);
  const kf = k => fx(k, 2);
  const par = (p, k) => `${p}/${kf(k)}`;
  const P = D.prozori, K = D.k;
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = r => { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
  const procenat = v => fx(v * 100, 0) + '%';
  const nal = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? b : c;

  // isto kao rolling(3, center=True, min_periods=1).mean() po redovima, pa po kolonama
  function glatko(g) {
    const sr = (a, i) => { const x = a.slice(Math.max(0, i - 1), i + 2); return x.reduce((s, v) => s + v, 0) / x.length; };
    const pr = g.map((red, i) => red.map((_, j) => sr(g.map(rr => rr[j]), i)));
    return pr.map(red => red.map((_, j) => sr(red, j)));
  }
  const argmax = g => { let b = [0, 0]; g.forEach((red, i) => red.forEach((v, j) => { if (v > g[b[0]][b[1]]) b = [i, j]; })); return b; };
  const GL = glatko(D.mreza.trening);
  const NAJ = argmax(D.mreza.trening), PLATO = argmax(GL);
  const KNJ = [P.indexOf(20), K.indexOf(2)];
  const udeoIspod = (g, i, j) => { const v = g[i][j], svi = g.flat(); return svi.filter(x => x < v).length / svi.length; };

  // boja polja: zelena za pozitivan, crvena za negativan Šarpov racio, jačina raste do |1|
  function rgba(c, a) {
    const m = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (m) { let h = m[1]; if (h.length === 3) h = h.replace(/./g, x => x + x); return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${a})`; }
    const n = c.match(/rgba?\(([^)]+)\)/);
    if (n) { const [r, g, b] = n[1].split(',').map(Number); return `rgba(${r},${g},${b},${a})`; }
    return c;
  }
  function mapa(cv, g, sel, oznake, C) {
    const w = cv.clientWidth || 600, h = cv.clientHeight || 300, dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.dataset.raw = '1';
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    const L = 46, T = 6, B = 34, cw = (w - L - 8) / K.length, ch = (h - T - B) / P.length;
    ctx.font = (cw < 46 ? '10px' : '11px') + ' "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const oznaceno = new Set(oznake.map(([i, j]) => i + '/' + j));
    g.forEach((red, i) => red.forEach((v, j) => {
      const x = L + j * cw, y = T + i * ch, a = Number.isFinite(v) ? Math.min(1, Math.abs(v)) * 0.85 : 0, dole = oznaceno.has(i + '/' + j) ? 4 : 1;
      ctx.fillStyle = C.paper; ctx.fillRect(x, y, cw, ch);
      ctx.fillStyle = rgba(v >= 0 ? C.green : C.red, a); ctx.fillRect(x, y, cw, ch);
      ctx.fillStyle = a > 0.55 ? C.paper : C.ink; ctx.fillText(Number.isFinite(v) ? f2(v) : '?', x + cw / 2, y + ch / 2 + dole);
    }));
    ctx.strokeStyle = C.line; ctx.lineWidth = 1;
    for (let i = 0; i <= P.length; i++) { ctx.beginPath(); ctx.moveTo(L, T + i * ch); ctx.lineTo(L + K.length * cw, T + i * ch); ctx.stroke(); }
    for (let j = 0; j <= K.length; j++) { ctx.beginPath(); ctx.moveTo(L + j * cw, T); ctx.lineTo(L + j * cw, T + P.length * ch); ctx.stroke(); }
    const poPolju = new Map();
    oznake.forEach(([i, j, slovo]) => {
      const klj = i + '/' + j;
      poPolju.set(klj, poPolju.has(klj) ? poPolju.get(klj) + '/' + slovo : slovo);
    });
    poPolju.forEach((tekst, klj) => {
      const [i, j] = klj.split('/').map(Number);
      ctx.fillStyle = C.ink; ctx.font = 'bold 9px "IBM Plex Sans", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(tekst, L + j * cw + 2, T + i * ch + 1);
    });
    ctx.strokeStyle = C.gold; ctx.lineWidth = 3; ctx.strokeRect(L + sel[1] * cw + 1.5, T + sel[0] * ch + 1.5, cw - 3, ch - 3);
    ctx.fillStyle = C.muted; ctx.font = '11px "IBM Plex Sans", sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    P.forEach((p, i) => ctx.fillText(String(p), L - 6, T + i * ch + ch / 2));
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    K.forEach((k, j) => ctx.fillText(kf(k), L + j * cw + cw / 2, h - 18));
    ctx.fillText('k, broj standardnih devijacija', L + K.length * cw / 2, h - 4);
    ctx.save(); ctx.translate(11, T + P.length * ch / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('prozor (dani)', 0, 0); ctx.restore();
  }

  const PERIOD = {trening: 'treningu (2016-2021)', test: 'testu (od 2022)', ceo: 'celom periodu'};

  /* =========================================================
     Prikaz 1. Mapa Šarpovih racija za Bollinger trake na SPY
     ========================================================= */
  const fig1 = {
    id: 'op-mapa', title: 'Šarpov racio za 77 kombinacija Bollinger traka', tag: 'izvedeni rezultati za SPY, trošak 0,1%', height: 330, strip: [1, 2, 3],
    dataSwitch: () => `<button type="button" class="lk-btn" data-zamrzni>Zamrznite izbor i otključajte test</button><p class="drzi-help" data-zamrznuto>Test i ceo period se prikazuju tek kada zamrznete izabranu kombinaciju.</p>`,
    bindExtra(st) {
      st.root.querySelector('[data-zamrzni]').addEventListener('click', () => {
        const p = st.last.p; st.zamrznuto = [P.indexOf(p.p), K.indexOf(p.kk)];
        st.root.querySelector('[data-zamrznuto]').textContent = `Zamrznut izbor je ${par(p.p, p.kk)}. Sada možete da pogledate test i ceo period.`;
        st.update('user');
      });
      const cv = st.root.querySelector('canvas');
      if (cv) {
        cv.style.cursor = 'pointer';
        cv.addEventListener('click', e => {
          const rect = cv.getBoundingClientRect();
          const x = e.clientX - rect.left, y = e.clientY - rect.top;
          const L = 46, T = 6, B = 34, cw = (rect.width - L - 8) / K.length, ch = (rect.height - T - B) / P.length;
          const j = Math.floor((x - L) / cw), i = Math.floor((y - T) / ch);
          if (i >= 0 && i < P.length && j >= 0 && j < K.length) {
            st.root.querySelector('[data-k="p"]').value = String(P[i]);
            st.root.querySelector('[data-k="kk"]').value = String(K[j]);
            st.update('user');
          }
        });
      }
    },
    onReset(st) { st.zamrznuto = null; st.root.querySelector('[data-zamrznuto]').textContent = 'Test i ceo period se prikazuju tek kada zamrznete izabranu kombinaciju.'; },
    params: [
      {k: 'period', label: 'Period', type: 'seg', value: 'trening', options: [['trening', 'Trening'], ['test', 'Test'], ['ceo', 'Ceo period']]},
      {k: 'prikaz', label: 'Mapa', type: 'seg', value: 'sirovo', options: [['sirovo', 'Izmereno'], ['glatko', 'Uglačano 3 × 3']]},
      {k: 'p', label: 'Prozor', type: 'range', min: 10, max: 60, step: 5, value: 20, fmt: v => v + ' dana'},
      {k: 'kk', label: 'k', type: 'range', min: 1, max: 2.5, step: 0.25, value: 2, fmt: v => kf(v)}
    ],
    predict: {q: 'Šta očekujete za kombinaciju koja je najbolja na treningu kada prikaz prebacite na test?',
      options: [['gore', 'Biće među boljim'], ['sredina', 'Biće oko sredine'], ['dole', 'Biće među lošijim']],
      outcome(p0, r0, p, r) {
        if (p.period !== 'test' || r.skriveno) return null;
        const u = udeoIspod(D.mreza.test, NAJ[0], NAJ[1]);
        return {id: u >= 0.7 ? 'gore' : u >= 0.3 ? 'sredina' : 'dole',
          text: `Kombinacija ${par(P[NAJ[0]], K[NAJ[1]])} je na testu bolja od ${procenat(u)} kombinacija. To je jedan ishod jedne podele, pa ga drugi delovi lekcije proveravaju na više načina.`};
      }},
    compute(p, st) {
      const i = P.indexOf(p.p), j = K.indexOf(p.kk), skriveno = !st.zamrznuto && p.period !== 'trening';
      const g = p.prikaz === 'glatko' && p.period === 'trening' ? GL : p.prikaz === 'glatko' ? glatko(D.mreza[p.period]) : D.mreza[p.period];
      return {i, j, g, skriveno, z: st.zamrznuto, tr: D.mreza.trening[i][j], te: D.mreza.test[i][j], u: udeoIspod(D.mreza.test, i, j),
        best: argmax(g), naj: NAJ, plato: PLATO};
    },
    draw(cv, r, p, {C}) {
      if (r.skriveno) { mapa(cv, D.mreza.trening.map(red => red.map(() => NaN)), [r.i, r.j], [], C); return; }
      const oz = [[KNJ[0], KNJ[1], 'K'], [NAJ[0], NAJ[1], 'N']];
      if (r.z) oz.push([r.z[0], r.z[1], 'Z']);
      if (p.prikaz === 'glatko') oz.push([PLATO[0], PLATO[1], 'P']);
      mapa(cv, r.g, [r.i, r.j], oz, C);
    },
    legend: (p, r, C) => [['pozitivan Šarpov racio', C.green], ['negativan Šarpov racio', C.red], ['izabrana kombinacija', C.gold],
      ['N najbolja na treningu, K iz knjige 20/2' + (p.prikaz === 'glatko' ? ', P plato' : '') + (r.z ? ', Z zamrznut izbor' : ''), C.ink]],
    readout: (p, r) => [
      ['Izabrano, prozor/k', par(p.p, p.kk)], ['Šarpov racio na treningu', f2(r.tr)], ['Šarpov racio na testu', r.z ? f2(r.te) : 'posle zamrzavanja'],
      ['Na testu bolja od', r.z ? procenat(r.u) : 'posle zamrzavanja'], ['Najbolja na treningu', `${par(P[NAJ[0]], K[NAJ[1]])} · ${f2(D.mreza.trening[NAJ[0]][NAJ[1]])}`],
      ['Kupi i drži, trening · test', `${f2(D.bh.trening)} · ${f2(D.bh.test)}`]],
    explain(p, r) {
      const out = [];
      const gl = p.prikaz === 'glatko';
      if (r.skriveno) return [`Test još nije otključan. Na treningu kombinacija ${par(p.p, p.kk)} ima Šarpov racio ${f2(r.tr)}, a najbolja ${par(P[NAJ[0]], K[NAJ[1]])} ima ${f2(D.mreza.trening[NAJ[0]][NAJ[1]])}. Izaberite kombinaciju, zapišite šta očekujete i zamrznite izbor.`];
      if (!r.z) return [`Na treningu najveća vrednost je u polju ${par(P[NAJ[0]], K[NAJ[1]])}, ${f2(D.mreza.trening[NAJ[0]][NAJ[1]])}, a kombinacija ${par(p.p, p.kk)} ima ${f2(r.tr)}. ${gl ? `Uglačana mapa ima plato u polju ${par(P[PLATO[0]], K[PLATO[1]])}. ` : ''}Nijedno polje ne dostiže ${f2(D.bh.trening)}, koliko na istom periodu ima Kupi i drži. Kada izaberete kombinaciju, zamrznite izbor da biste otključali test.`];
      out.push(`Na ${PERIOD[p.period]} ${gl ? 'uglačana mapa' : 'mapa'} ima najveću vrednost u polju ${par(P[r.best[0]], K[r.best[1]])}, ${f2(r.g[r.best[0]][r.best[1]])}. Kombinacija ${par(p.p, p.kk)} ima Šarpov racio ${f2(r.tr)} na treningu i ${f2(r.te)} na testu i na testu je bolja od ${procenat(r.u)} od 77 kombinacija.`);
      if (p.period === 'trening' && !gl) out.push(`Nijedno polje ne dostiže ${f2(D.bh.trening)}, koliko na istom periodu ima Kupi i drži. Pravilo je u tržištu samo posle pada ispod donje trake, pa izbor parametara ovde bira najmanje loš način da se propusti rast.`);
      else if (p.period === 'test') out.push(`Na testu se poredak menja. Spirmanova korelacija ranga na treningu i ranga na testu za svih 77 polja je ${f2(D.spirman)}, pa dobro polje na treningu samo slabo najavljuje dobro polje na testu.`);
      else if (gl) out.push(`Uglačana vrednost je prosek polja i njegovih suseda. Plato je u polju ${par(P[PLATO[0]], K[PLATO[1]])}, daleko od najboljeg pojedinačnog polja ${par(P[NAJ[0]], K[NAJ[1]])}, što znači da je najbolje polje usamljen vrh.`);
      else out.push('Ceo period sadrži i test, pa izbor na ovoj mapi već zna kako se test završio. Takav broj ne može da se ostvari u trenutku odluke.');
      return out;
    },
    table: (p, r) => ({head: ['Prozor', ...K.map(kf)], rows: P.map((pp, i) => [String(pp), ...r.g[i].map(f2)])}),
    code: {
      title: 'Pretraga po mreži u svesci',
      lines: [
        ['def mreza(strategija, ime1, vrednosti1, ime2, vrednosti2, period=TRENING):', 'Ista funkcija radi za bilo koju strategiju sa dva parametra.'],
        ['    tabela = pd.DataFrame(index=list(vrednosti1), columns=list(vrednosti2), dtype=float)', 'Prazna tabela, redovi su vrednosti prvog, a kolone drugog parametra.'],
        ['    for a in vrednosti1:', ''],
        ['        for b in vrednosti2:', 'Svaka kombinacija je jedno pokretanje strategije.'],
        ['            tabela.loc[a, b] = ____  # TODO(ti): ocena strategije sa parametrima a i b na zadatom periodu', 'U polje se upisuje Šarpov racio posle troškova, izmeren samo na zadatom periodu.'],
        ['    tabela.index.name, tabela.columns.name = ime1, ime2', ''],
        ['    return tabela', ''],
        ['', ''],
        ['k_vrednosti = np.arange(1, 2.75, 0.25)', 'Sedam vrednosti, od 1 do 2,5.'],
        ['bb_trening = mreza(pozicija_bb, "prozor", prozori, "k", k_vrednosti)', 'Mapa na treningu, na kojoj se bira.'],
        ['bb_test = mreza(pozicija_bb, "prozor", prozori, "k", k_vrednosti, period=TEST)', 'Mapa na testu, koja se gleda tek posle izbora.'],
        ['najbolji_bb = bb_trening.stack().idxmax()', 'stack() pretvara tabelu u jednu kolonu sa indeksom (prozor, k), pa idxmax() vraća par.'],
        ['glatko = (bb_trening.rolling(3, center=True, min_periods=1).mean()', 'Prosek polja i suseda po prozoru.'],
        ['          .T.rolling(3, center=True, min_periods=1).mean().T)', 'Zatim isto po k. Na ivici mape prosek ide samo preko postojećih suseda.']
      ],
      todo: {line: 4, placeholder: '            tabela.loc[a, b] = ____  # TODO(ti): ocena strategije sa parametrima a i b na zadatom periodu',
        hint: 'Strategiju pozovite sa cenama c i parametrima prosleđenim po imenu, na primer **{ime1: a, ime2: b}, a dobijenu poziciju prosledite funkciji ocena.'},
      resultLabel: 'Rezultat u svesci na SPY',
      result: `najbolja kombinacija (prozor, k): (${D.najbolji[0]}, ${D.najbolji[1].toFixed(1)})   Sharpe na treningu: ${D.uporedi.najbolji.trening.toFixed(3)}
plato (prozor, k): (${D.plato[0]}, ${D.plato[1].toFixed(1)})   Sharpe na treningu: ${D.uporedi.plato.trening.toFixed(3)}`
    }
  };

  /* =========================================================
     Prikaz 2. Izbor prozora sa podelom i bez nje
     ========================================================= */
  const fig2 = {
    id: 'op-prozor', title: 'Trening, test i ceo period za svaki prozor', tag: 'izvedeni rezultati za SPY, trošak 0,1%', height: 280, strip: [0, 1, 2],
    params: [{k: 'kk', label: 'k', type: 'range', min: 1, max: 2.5, step: 0.25, value: 2, fmt: v => kf(v)}],
    compute(p) {
      const j = K.indexOf(p.kk), col = per => P.map((_, i) => D.mreza[per][i][j]);
      const tr = col('trening'), te = col('test'), ce = col('ceo');
      const ip = tr.indexOf(Math.max(...tr)), ic = ce.indexOf(Math.max(...ce));
      return {tr, te, ce, ip, ic};
    },
    draw(cv, r, p, {chart, C}) {
      chart(cv, {n: P.length, height: 280, xTick: i => String(P[i]), xTicks: P.map((_, i) => i),
        panels: [{label: 'Šarpov racio, prozor na osi x', fmt: v => fx(v, 1),
          lines: [{values: r.tr, color: C.green, width: 2.2}, {values: r.te, color: C.red, width: 2.2}, {values: r.ce, color: C.muted, dash: [5, 4]}],
          marks: [{i: r.ip, y: r.tr[r.ip], color: C.green, r: 5}, {i: r.ic, y: r.ce[r.ic], color: C.muted, r: 5}],
          hlines: [{y: 0, color: C.muted, dash: []}]}],
        hover: {title: i => `Prozor ${P[i]} dana`, rows: i => [
          {label: 'Trening', value: f2(r.tr[i]), color: C.green}, {label: 'Test', value: f2(r.te[i]), color: C.red}, {label: 'Ceo period', value: f2(r.ce[i]), color: C.muted}]}});
    },
    legend: (p, r, C) => [['trening', C.green], ['test', C.red], ['ceo period, uključuje test', C.muted, true]],
    readout: (p, r) => [['Pošten izbor, prozor', `${P[r.ip]} dana`], ['Njegov test', f2(r.te[r.ip])], ['Izbor sa curenjem', `${P[r.ic]} dana`],
      ['Njegov test', f2(r.te[r.ic])], ['Najbolji prozor na testu', `${P[r.te.indexOf(Math.max(...r.te))]} dana`]],
    explain(p, r) {
      const out = [`Uz k = ${kf(p.kk)} najbolji prozor na treningu je ${P[r.ip]} dana, a na celom periodu ${P[r.ic]} dana.`];
      if (r.ip === r.ic) out.push(`Ovde oba načina biraju isti prozor, pa izbor sa curenjem na testu nije bolji od poštenog. Curenje ipak nije bezopasno, jer je slučajnost to što test nije promenio izbor, a ne svojstvo postupka.`);
      else out.push(`Izbor sa curenjem na testu daje ${f2(r.te[r.ic])}, a pošten izbor ${f2(r.te[r.ip])}. Prvi broj ne bi mogao da se ostvari u januaru 2022, jer je izbor gledao i dane posle te tačke.`);
      out.push(`Linije treninga i testa nemaju isti oblik. Najbolji prozor na testu je ${P[r.te.indexOf(Math.max(...r.te))]} dana, pa najbolji parametar na jednom periodu nije svojstvo pravila nego tog perioda.`);
      return out;
    },
    table: (p, r) => ({head: ['Prozor', 'Trening', 'Test', 'Ceo period'], rows: P.map((pp, i) => [String(pp), f2(r.tr[i]), f2(r.te[i]), f2(r.ce[i])])}),
    code: {
      title: 'Izbor prozora u svesci, k = 2',
      lines: [
        ['prozori = range(10, 65, 5)', 'Jedanaest prozora, od 10 do 60 dana.'],
        ['po_prozoru = pd.DataFrame({p: {"trening": ocena(pozicija_bb(c, p), TRENING),', 'Za svaki prozor isti Šarpov racio na tri perioda.'],
        ['                               "test": ocena(pozicija_bb(c, p), TEST),', ''],
        ['                               "ceo period": ocena(pozicija_bb(c, p), slice("2016", None))}', 'Ceo period sadrži i test.'],
        ['                           for p in prozori}).T', ''],
        ['', ''],
        ['posteno = ____  # TODO(ti): prozor sa najvećim Šarpovim raciom na treningu', 'Pošten izbor gleda samo trening.'],
        ['curenje = po_prozoru["ceo period"].idxmax()', 'Izbor sa curenjem gleda i test.']
      ],
      todo: {line: 6, placeholder: 'posteno = ____  # TODO(ti): prozor sa najvećim Šarpovim raciom na treningu',
        hint: 'Pošten izbor gleda samo kolonu za trening. Metoda koja vraća indeks najveće vrednosti koristi se i u redu ispod.'},
      resultLabel: 'Rezultat u svesci na SPY',
      result: `pošten izbor (trening):   ${D.posteno}  Sharpe na testu: ${D.poProzoru.test[P.indexOf(D.posteno)].toFixed(3)}
izbor sa curenjem:        ${D.curenje}  Sharpe na testu: ${D.poProzoru.test[P.indexOf(D.curenje)].toFixed(3)}`
    }
  };

  /* =========================================================
     Prikaz 3. Najbolje od K pravila
     ========================================================= */
  const KS = [1, 2, 5, 10, 20, 50, 77, 100, 200, 500];
  const TEST_GOD = D.dana.test / 252;
  const BINS = Array.from({length: 46}, (_, i) => -1.5 + i * 0.1);
  function izbor(Kn, Y, s, M = 1500) {
    const r = rng(7 + Kn * 31 + Y * 7 + Math.round(s * 100));
    const sd = mu => Math.sqrt((1 + mu * mu / 2) / Y), sdT = mu => Math.sqrt((1 + mu * mu / 2) / TEST_GOD);
    let sumTr = 0, sumTe = 0, pravo = 0, ispod = 0;
    const hTr = BINS.map(() => 0), hTe = BINS.map(() => 0);
    const bin = v => Math.max(0, Math.min(BINS.length - 1, Math.round((v + 1.5) / 0.1)));
    for (let m = 0; m < M; m++) {
      let best = -Infinity, bj = 0;
      for (let j = 0; j < Kn; j++) { const mu = j === 0 ? s : 0; const v = mu + sd(mu) * gauss(r); if (v > best) { best = v; bj = j; } }
      const mu = bj === 0 ? s : 0, te = mu + sdT(mu) * gauss(r);
      sumTr += best; sumTe += te; if (bj === 0 && s > 0) pravo++; if (te < 0) ispod++;
      hTr[bin(best)]++; hTe[bin(te)]++;
    }
    return {tr: sumTr / M, te: sumTe / M, pravo: pravo / M, ispod: ispod / M, hTr: hTr.map(x => x / M), hTe: hTe.map(x => x / M), sd: sd(0)};
  }
  const fig3 = {
    id: 'op-sreca', title: 'Najbolje od K pravila na treningu i isto pravilo na testu', tag: 'simulacija sa poznatim Šarpovim raciom', height: 300, strip: [1, 2, 3],
    params: [
      {k: 'K', label: 'Broj isprobanih pravila K', type: 'select', value: 77, options: KS.map(k => [k, String(k)])},
      {k: 'Y', label: 'Dužina treninga', type: 'range', min: 1, max: 10, step: 1, value: 6, fmt: v => v + ' god.'},
      {k: 's', label: 'Pravi Šarpov racio jednog pravila', type: 'range', min: 0, max: 1, step: 0.1, value: 0, fmt: v => fx(v, 1)}
    ],
    predict: {q: 'Šta očekujete za najbolji Šarpov racio na treningu kada povećate K?',
      options: [['raste', 'Raste'], ['isto', 'Ostaje isti'], ['pada', 'Opada']],
      outcome(p0, r0, p, r) {
        if (p.K === p0.K) return null;
        const id = Math.abs(r.tr - r0.tr) < 0.02 ? 'isto' : r.tr > r0.tr ? 'raste' : 'pada';
        return {id, text: `Prosečan najbolji Šarpov racio na treningu promenio se sa ${f2(r0.tr)} na ${f2(r.tr)}, a prosečan rezultat istog pravila na testu sa ${f2(r0.te)} na ${f2(r.te)}.`};
      }},
    compute: p => izbor(p.K, p.Y, p.s),
    draw(cv, r, p, {chart, C}) {
      chart(cv, {n: BINS.length, cat: true, height: 300, xTick: i => (Math.round(BINS[i] * 10) % 5 === 0 ? fx(BINS[i], 1) : ''), xTicks: BINS.map((_, i) => i).filter(i => Math.round(BINS[i] * 10) % 5 === 0),
        panels: [
          {label: 'Najbolji na treningu', fmt: v => procenat(v), bars: [{values: r.hTr, color: C.green}], min: 0},
          {label: 'Isto pravilo na testu', fmt: v => procenat(v), bars: [{values: r.hTe, color: C.red}], min: 0}]});
    },
    legend: (p, r, C) => [['udeo ponavljanja, najbolji Šarpov racio na treningu', C.green], ['udeo ponavljanja, isto pravilo na testu', C.red]],
    readout: (p, r) => [['Standardna greška na treningu', f2(r.sd)], ['Prosečan najbolji na treningu', f2(r.tr)], ['Isto pravilo na testu', f2(r.te)],
      ['Izabrano je pravo pravilo', p.s > 0 ? procenat(r.pravo) : 'nema ga'], ['Test ispod nule', procenat(r.ispod)]],
    explain(p, r) {
      const out = [`Svako od ${p.K} ${nal(p.K, 'pravila', 'pravila', 'pravila')} na ${p.Y} ${nal(p.Y, 'godini', 'godine', 'godina')} treninga daje procenu Šarpovog racija sa standardnom greškom oko ${f2(r.sd)}. Najveća od tih procena u proseku iznosi ${f2(r.tr)}, a isto pravilo na testu od ${fx(TEST_GOD, 1)} godina daje u proseku ${f2(r.te)}.`];
      if (p.s === 0) out.push('Nijedno pravilo nema stvarnu prednost, pa je ceo rezultat na treningu posledica izbora najveće od slučajnih procena. Na testu se izbor vraća na nulu.');
      else out.push(`Jedno pravilo ima pravi Šarpov racio ${fx(p.s, 1)}, a izbor ga pronalazi u ${procenat(r.pravo)} ponavljanja. U ostalim ponavljanjima pobeđuje pravilo bez prednosti koje je na treningu imalo više sreće.`);
      if (p.K >= 50 && p.Y <= 3) out.push('Sa mnogo pravila i kratkim treningom razlika između treninga i testa je najveća, jer je šum procene velik, a izbor uzima njegov najveći deo.');
      return out;
    },
    table: (p, r) => ({head: ['Šarpov racio', 'Najbolji na treningu', 'Isto pravilo na testu'], rows: BINS.map((b, i) => [fx(b, 1), procenat(r.hTr[i]), procenat(r.hTe[i])]).filter((_, i) => r.hTr[i] > 0 || r.hTe[i] > 0)})
  };

  /* =========================================================
     Prikaz 4. Genetski algoritam na sintetičkoj seriji
     ========================================================= */
  let synth = null;
  const getSynth = () => {
    if (synth) return synth;
    const s = S.synthetic({n: 2491, mu: 0.000615, sd: 0.011267, phi: -0.12, start: '2015-01-02'}, 26);
    const i16 = s.dates.findIndex(d => d >= '2016-01-01'), i22 = s.dates.findIndex(d => d >= '2022-01-01');
    synth = {...s, i16, i22, cache: {}};
    return synth;
  };
  const GR = {brzi: [2, 30], spori: [10, 100], sig: [2, 30]};
  const sharpe = rs => { const m = S.mean(rs), d = S.sd(rs); return d > 0 ? m / d * Math.sqrt(252) : 0; };
  function ocenaMacd(j) {
    const s = getSynth(), key = `${j.brzi}/${j.spori}/${j.sig}`;
    if (s.cache[key]) return s.cache[key];
    if (j.brzi >= j.spori) return (s.cache[key] = {tr: -9, te: NaN});
    const o = {fast: j.brzi, slow: j.spori, sig: j.sig};
    return (s.cache[key] = {tr: sharpe(S.run(s.close, 'macd', o, s.i16, s.i22).rs), te: sharpe(S.run(s.close, 'macd', o, s.i22).rs)});
  }
  // Rečenica o semenima 1, 2 i 3 u renderB je ishod genetski(20, 15, 0.2, seme) na ovoj seriji.
  // Brojevi su upisani u tekst da se algoritam ne bi vrteo pri svakom otvaranju lekcije,
  // pa ih treba ponovo izračunati ako se promeni serija ili sam algoritam.
  function genetski(pop, gen, mut, seed) {
    const r = rng(seed), ceo = (a, b) => a + Math.floor(r() * (b - a + 1));
    const nasumicna = () => ({brzi: ceo(...GR.brzi), spori: ceo(...GR.spori), sig: ceo(...GR.sig)});
    let populacija = Array.from({length: pop}, nasumicna);
    const najbolji = [], prosek = [], vidjeno = new Set();
    let elita = [];
    for (let g = 0; g < gen; g++) {
      const ocene = populacija.map(j => { vidjeno.add(`${j.brzi}/${j.spori}/${j.sig}`); return ocenaMacd(j).tr; });
      const redosled = ocene.map((v, i) => i).sort((a, b) => ocene[b] - ocene[a]);
      elita = redosled.slice(0, pop / 2).map(i => populacija[i]);
      najbolji.push(ocene[redosled[0]]);
      prosek.push(ocenaMacd(populacija[redosled[0]]).te);
      const deca = [];
      while (deca.length < pop / 2) {
        const m = Math.floor(r() * elita.length); let t = Math.floor(r() * (elita.length - 1)); if (t >= m) t++;
        const dete = {}; Object.keys(GR).forEach(k => { dete[k] = r() < 0.5 ? elita[m][k] : elita[t][k]; });
        Object.keys(GR).forEach(k => { if (r() < mut) dete[k] = ceo(...GR[k]); });
        deca.push(dete);
      }
      populacija = [...elita, ...deca];
    }
    const pobednik = elita[0], o = ocenaMacd(pobednik);
    return {najbolji, prosek, pobednik, tr: o.tr, te: o.te, pokretanja: vidjeno.size, knjiga: ocenaMacd({brzi: 12, spori: 26, sig: 9})};
  }
  const fig4 = {
    id: 'op-genetski', title: 'Genetski algoritam za MACD sa tri parametra', tag: 'sintetička serija kalibrisana na SPY', height: 280, strip: [1, 2, 3],
    params: [
      {k: 'pop', label: 'Populacija', type: 'range', min: 10, max: 40, step: 10, value: 20, fmt: v => v + ' jedinki'},
      {k: 'gen', label: 'Generacija', type: 'range', min: 5, max: 30, step: 5, value: 15, fmt: v => String(v)},
      {k: 'mut', label: 'Verovatnoća mutacije', type: 'range', min: 0, max: 0.5, step: 0.05, value: 0.2, fmt: v => procenat(v)},
      {k: 'seed', label: 'Seme', type: 'seg', value: 1, options: [[1, '1'], [2, '2'], [3, '3']]}
    ],
    predict: {q: 'Ako povećate broj generacija, šta će se desiti sa najboljom jedinkom na testu?',
      options: [['raste', 'Biće bolja i na testu'], ['ne', 'Neće pouzdano biti bolja']],
      outcome(p0, r0, p, r) {
        if (p.gen <= p0.gen) return null;
        return {id: r.te > r0.te + 0.02 ? 'raste' : 'ne', text: `Na treningu najbolja jedinka ide sa ${f2(r0.tr)} na ${f2(r.tr)}, a na testu sa ${f2(r0.te)} na ${f2(r.te)}. Više generacija znači bolju pretragu treninga, a ne bolje predviđanje testa.`};
      }},
    compute: p => genetski(p.pop, p.gen, p.mut, p.seed),
    draw(cv, r, p, {chart, C}) {
      chart(cv, {n: r.najbolji.length, height: 280, xTick: i => String(i + 1),
        panels: [{label: 'Šarpov racio po generaciji', fmt: v => fx(v, 2),
          lines: [{values: r.najbolji, color: C.green, width: 2.2}, {values: r.prosek, color: C.red, width: 2.2}],
          hlines: [{y: r.knjiga.tr, color: C.gold, label: 'knjiga 12/26/9, trening'}]}],
        hover: {title: i => `Generacija ${i + 1}`, rows: i => [{label: 'Najbolja jedinka na treningu', value: f2(r.najbolji[i]), color: C.green}, {label: 'Ista jedinka na testu', value: f2(r.prosek[i]), color: C.red}]}});
    },
    legend: (p, r, C) => [['najbolja jedinka na treningu', C.green], ['ista jedinka na testu', C.red], ['MACD 12/26/9 na treningu', C.gold]],
    readout: (p, r) => [['Najbolja jedinka', `${r.pobednik.brzi}/${r.pobednik.spori}/${r.pobednik.sig}`], ['Šarpov racio na treningu', f2(r.tr)],
      ['Šarpov racio na testu', f2(r.te)], ['Isprobanih kombinacija', `${r.pokretanja} od 76.531`], ['Knjiga 12/26/9, trening · test', `${f2(r.knjiga.tr)} · ${f2(r.knjiga.te)}`]],
    explain(p, r) {
      const out = [`Algoritam je isprobao ${r.pokretanja} različitih kombinacija, ${fx(r.pokretanja / 76531 * 100, 2)}% punog prostora, i našao MACD ${r.pobednik.brzi}/${r.pobednik.spori}/${r.pobednik.sig} sa Šarpovim raciom ${f2(r.tr)} na treningu, prema ${f2(r.knjiga.tr)} za 12/26/9.`];
      let promena = 0, boljiTest = 0;
      for (let g = 1; g < r.najbolji.length; g++) if (r.najbolji[g] > r.najbolji[g - 1]) { promena++; if (r.prosek[g] > r.prosek[g - 1]) boljiTest++; }
      out.push(r.knjiga.te > r.knjiga.tr
        ? `Na testu ista jedinka daje ${f2(r.te)}, a knjiga ${f2(r.knjiga.te)}. I knjiga je na testu bolja nego na treningu, pa razlika između dva perioda ovde više govori o samom test periodu nego o izboru parametara.`
        : `Na testu ista jedinka daje ${f2(r.te)}, ${f2(r.tr - r.te)} manje nego na treningu, a knjiga ${f2(r.knjiga.te)}.`);
      out.push(`Od ${promena} ${nal(promena, 'poboljšanja', 'poboljšanja', 'poboljšanja')} najbolje jedinke na treningu, rezultat iste jedinke na testu se popravio ${boljiTest} ${nal(boljiTest, 'put', 'puta', 'puta')}.`);
      if (p.mut === 0) out.push('Bez mutacije deca nastaju samo od vrednosti koje već postoje u eliti, pa algoritam brzo prestaje da pretražuje nove delove prostora.');
      else if (r.najbolji.slice(-5).every(v => v === r.najbolji[r.najbolji.length - 1])) out.push('Najbolja vrednost se poslednjih pet generacija ne menja, jer elita preživljava netaknuta, a deca je nisu nadmašila.');
      return out;
    },
    table: (p, r) => ({head: ['Generacija', 'Najbolja jedinka na treningu', 'Ista jedinka na testu'], rows: r.najbolji.map((v, i) => [String(i + 1), f2(v), f2(r.prosek[i])])}),
    code: {
      title: 'Genetski algoritam u svesci',
      lines: [
        ['populacija = [nasumicna() for _ in range(20)]', 'Dvadeset nasumičnih kombinacija (brzi, spori, sig).'],
        ['najbolji_po_gen = []', ''],
        ['for generacija in range(15):', ''],
        ['    ocene = [fitnes(j) for j in populacija]', 'Fitnes je Šarpov racio na treningu, a nedozvoljena kombinacija dobija −9.'],
        ['    redosled = np.argsort(ocene)[::-1]', 'Indeksi jedinki od najbolje ka najgoroj.'],
        ['    elita = ____  # TODO(ti): selekcija, 10 najboljih jedinki', 'Bolja polovina prelazi u sledeću generaciju.'],
        ['    najbolji_po_gen.append(max(ocene))', ''],
        ['    deca = []', ''],
        ['    while len(deca) < 10:', ''],
        ['        m, t = rng.choice(10, size=2, replace=False)', 'Dva različita roditelja iz elite.'],
        ['        deca.append(mutacija(ukrstanje(elita[m], elita[t])))', 'Svaki parametar od jednog roditelja, pa mutacija sa verovatnoćom 0,2.'],
        ['    populacija = elita + deca', '']
      ],
      todo: {line: 5, placeholder: '    elita = ____  # TODO(ti): selekcija, 10 najboljih jedinki',
        hint: 'Niz redosled sadrži indekse jedinki od najbolje ka najgoroj. Uzmite prvih deset indeksa i za svaki jedinku iz populacije.'},
      resultLabel: 'Rezultat u svesci na SPY, seme 0',
      result: `najbolja jedinka: {'brzi': ${D.ga.jedinka.brzi}, 'spori': ${D.ga.jedinka.spori}, 'sig': ${D.ga.jedinka.sig}}   Sharpe na treningu: ${D.ga.trening.toFixed(3)}
pokretanja strategije: 300  umesto 76531`
    }
  };

  /* =========================================================
     Prikaz 5. Walk-forward na SPY
     ========================================================= */
  const YW = ['2019', '2020', '2021', '2022', '2023', '2024'];
  const fig5 = {
    id: 'op-wf', title: 'Walk-forward za Bollinger trake, 2019-2024', tag: 'izvedeni rezultati za SPY, trošak 0,1%', height: 300, strip: [0, 1, 3],
    params: [
      {k: 'skup', label: 'Kandidati', type: 'seg', value: 'uzi', options: [['uzi', '33, kao u svesci'], ['siri', 'svih 77']]},
      {k: 'L', label: 'Godina za izbor', type: 'seg', value: 3, options: [[1, '1'], [2, '2'], [3, '3']]}
    ],
    compute(p) {
      const w = D.wf[`${p.skup}-${p.L}`], kn = D.wfRef.knjiga, bh = D.wfRef.bh;
      const bolje = YW.filter(y => w.godine[y] > kn.godine[y]).length;
      return {w, kn, bh, bolje, razl: new Set(Object.values(w.izbori)).size};
    },
    draw(cv, r, p, {chart, C}) {
      const n = YW.length * 4, vals = (o, k) => Array.from({length: n}, (_, i) => i % 4 === k ? o.godine[YW[Math.floor(i / 4)]] : NaN);
      chart(cv, {n, cat: true, height: 300, xTick: i => i % 4 === 1 ? YW[Math.floor(i / 4)] : '', xTicks: YW.map((_, k) => k * 4 + 1),
        panels: [{label: 'Godišnji prinos', fmt: v => fx(v * 100, 0) + '%',
          bars: [{values: vals(r.w, 0), color: C.green}, {values: vals(r.kn, 1), color: C.gold}, {values: vals(r.bh, 2), color: C.muted}],
          hlines: [{y: 0, color: C.muted, dash: []}]}],
        hover: {title: i => YW[Math.floor(i / 4)], rows: i => { const y = YW[Math.floor(i / 4)]; return [
          {label: `Walk-forward, izbor ${r.w.izbori[y]}`, value: pc(r.w.godine[y], 1), color: C.green},
          {label: 'Uvek 20/2', value: pc(r.kn.godine[y], 1), color: C.gold}, {label: 'Kupi i drži', value: pc(r.bh.godine[y], 1), color: C.muted}]; }}});
    },
    legend: (p, r, C) => [['walk-forward', C.green], ['uvek 20/2', C.gold], ['Kupi i drži', C.muted]],
    readout: (p, r) => [['Walk-forward, Šarpov racio', f2(r.w.metrike.sharpe)], ['Uvek 20/2, Šarpov racio', f2(r.kn.metrike.sharpe)],
      ['Kupi i drži, Šarpov racio', f2(r.bh.metrike.sharpe)], ['Godine bolje od 20/2', `${r.bolje} od 6`], ['Različitih izbora', `${r.razl} od 6`]],
    explain(p, r) {
      const out = [`Svake godine parametri se biraju na ${p.L} ${nal(p.L, 'prethodnoj godini', 'prethodne godine', 'prethodnih godina')} među ${p.skup === 'uzi' ? 33 : 77} kandidata. Izbori su ${YW.map(y => r.w.izbori[y]).join(', ')}, pa se za šest godina pojavljuje ${r.razl} ${nal(r.razl, 'različit izbor', 'različita izbora', 'različitih izbora')}.`];
      out.push(`Spojene godine daju Šarpov racio ${f2(r.w.metrike.sharpe)} i godišnji prinos ${pc(r.w.metrike.god, 1)}, prema ${f2(r.kn.metrike.sharpe)} i ${pc(r.kn.metrike.god, 1)} za pravilo koje sve vreme koristi 20/2. Walk-forward je bolji u ${r.bolje} od 6 godina.`);
      out.push(r.w.metrike.sharpe < r.kn.metrike.sharpe ? 'Ponovljena optimizacija ovde ne donosi ništa, jer najbolji parametar prošlih godina ne najavljuje najbolji parametar sledeće.' : 'Ponovljena optimizacija je ovde bolja od fiksnih parametara, ali na šest godina to može biti i slučaj.');
      return out;
    },
    table: (p, r) => ({head: ['Godina', 'Izbor (prozor/k)', 'Walk-forward', 'Uvek 20/2', 'Kupi i drži'],
      rows: YW.map(y => [y, r.w.izbori[y], pc(r.w.godine[y], 1), pc(r.kn.godine[y], 1), pc(r.bh.godine[y], 1)])}),
    code: {
      title: 'Walk-forward u svesci',
      lines: [
        ['kombinacije = [(p, k) for p in range(10, 65, 5) for k in [1.5, 2.0, 2.5]]', 'Trideset tri kandidata.'],
        ['svi_prinosi = pd.DataFrame({f"{p}/{k}": prinos_spy(pozicija_bb(c, p, k)) for p, k in kombinacije})', 'Dnevni prinosi svih kandidata, jedna kolona po kandidatu.'],
        ['', ''],
        ['izbori = {}', ''],
        ['van_uzorka = []', ''],
        ['for godina in range(2019, 2025):', ''],
        ['    trening_god = svi_prinosi.loc[str(godina - 3):str(godina - 1)]', 'Samo tri prethodne godine.'],
        ['    najbolja = ____  # TODO(ti): kombinacija sa najvećim Šarpovim raciom na tri prethodne godine', 'Izbor ne zna ništa o godini kojom se trguje.'],
        ['    izbori[godina] = najbolja', ''],
        ['    van_uzorka.append(svi_prinosi.loc[str(godina), najbolja])', 'Godina se trguje izabranom kombinacijom.'],
        ['', ''],
        ['walk_forward = pd.concat(van_uzorka)', 'Svaki dan je van uzorka na kome je izbor napravljen.']
      ],
      todo: {line: 7, placeholder: '    najbolja = ____  # TODO(ti): kombinacija sa najvećim Šarpovim raciom na tri prethodne godine',
        hint: 'Funkciju sharpe primenite na svaku kolonu tabele trening_god, pa izaberite kolonu sa najvećom vrednošću.'},
      resultLabel: 'Rezultat u svesci na SPY, od 2019',
      result: `             walk-forward  uvek 20/2  kupi i drži
godišnji prinos   ${D.wf['uzi-3'].metrike.god.toFixed(3).padStart(8)}  ${D.wfRef.knjiga.metrike.god.toFixed(3).padStart(9)}  ${D.wfRef.bh.metrike.god.toFixed(3).padStart(11)}
Sharpe            ${D.wf['uzi-3'].metrike.sharpe.toFixed(3).padStart(8)}  ${D.wfRef.knjiga.metrike.sharpe.toFixed(3).padStart(9)}  ${D.wfRef.bh.metrike.sharpe.toFixed(3).padStart(11)}
najveći pad       ${D.wf['uzi-3'].metrike.pad.toFixed(3).padStart(8)}  ${D.wfRef.knjiga.metrike.pad.toFixed(3).padStart(9)}  ${D.wfRef.bh.metrike.pad.toFixed(3).padStart(11)}`
    }
  };

  /* =========================================================
     Analitička pitanja
     ========================================================= */
  const nj = D.uporedi.najbolji, pl = D.uporedi.plato, kb = D.knjiga.bb;
  const qA = [
    {q: `Kombinacija ${par(...D.najbolji)} ima najveći Šarpov racio na treningu, ${f2(nj.trening)}, a Kupi i drži na istom periodu ${f2(D.bh.trening)}. Da li izbor ${par(...D.najbolji)} pokazuje da Bollinger pravilo ima prednost na SPY?`,
      concepts: ['trening-test', 'pristrasnost-izbora'],
      options: [
        {t: 'Ne, jer je to najveća od 77 procena izmerenih na istim podacima, a i ona je ispod Kupi i drži.', ok: true,
          why: 'Najveća od mnogo procena sadrži i najveći deo šuma. Na šest godina treninga standardna greška Šarpovog racija je oko 0,4, pa razlika od nekoliko desetih između polja ne razlikuje pravila.'},
        {t: 'Da, jer je izbor napravljen samo na treningu, pa nema curenja podataka.', ok: false,
          why: 'Odsustvo curenja čini izbor poštenim, ali ne i dobrim. Pošten izbor i dalje bira najveću od slučajnih procena, a prednost se meri tek na podacima koji nisu korišćeni za izbor.'},
        {t: `Da, jer je ${f2(nj.trening)} skoro dvostruko više od ${f2(kb.trening)}, koliko na treningu ima 20/2 iz knjige.`, ok: false,
          why: 'Poređenje sa jednim poljem iste mape pokazuje samo da je izabrano polje najveće, što je tačno po konstrukciji. Pitanje je da li se razlika ponavlja na drugom periodu.'}
      ]},
    {q: `Na testu ${par(...D.najbolji)} daje ${f2(nj.test)}, 20/2 iz knjige ${f2(kb.test)}, a Kupi i drži ${f2(D.bh.test)}. Izabrana kombinacija je na testu bolja od ${procenat(D.boljaOd)} kombinacija, a Spirmanova korelacija ranga je ${f2(D.spirman)}. Kako zajedno tumačite ove brojeve?`,
      concepts: ['spirman', 'trening-test'],
      options: [
        {t: 'Izabrana kombinacija je ovaj put prošla dobro, ali slaba korelacija ranga pokazuje da se poredak sa treninga uglavnom ne prenosi, pa jedan dobar ishod ne potvrđuje postupak.', ok: true,
          why: `Mesto jedne kombinacije je jedan ishod. Korelacija ${f2(D.spirman)} za svih 77 polja kaže da bi drugo najbolje polje sa treninga moglo da prođe znatno lošije.`},
        {t: 'Optimizacija je dokazano uspela, jer je izabrana kombinacija bolja i od knjige i od Kupi i drži na testu.', ok: false,
          why: 'Test od 732 dana je jedan period. Provera kroz vreme u nastavku lekcije ponavlja izbor šest puta i daje drugačiju sliku.'},
        {t: 'Spirmanova korelacija je pozitivna, pa je svako bolje polje na treningu bolje i na testu.', ok: false,
          why: 'Korelacija ranga od 0,2 znači slabo slaganje poretka. Mnogi parovi polja menjaju redosled između treninga i testa.'}
      ]},
    {q: `Na uglačanoj mapi plato je u polju ${par(...D.plato)}, sa Šarpovim raciom ${f2(pl.trening)} na treningu i ${f2(pl.test)} na testu, dok najbolje polje ${par(...D.najbolji)} na testu daje ${f2(nj.test)}. Šta sledi za pravilo „birajte plato“?`,
      concepts: ['plato'],
      options: [
        {t: 'Pravilo smanjuje osetljivost izbora na šum, ali ne garantuje bolji test u svakom pojedinačnom slučaju, a ovde je usamljeni vrh slučajno prošao bolje.', ok: true,
          why: 'Plato je izbor koji manje zavisi od jedne ćelije. Prednost se vidi u proseku preko mnogo podela i tržišta, a ne u jednom poređenju.'},
        {t: 'Pravilo je pogrešno, jer je ovde najbolje polje bolje na testu.', ok: false,
          why: 'Jedan ishod ne može da obori pravilo koje govori o varijansi izbora. Isti zaključak u suprotnom smeru bio bi jednako neosnovan.'},
        {t: 'Plato je uvek bolji na testu, pa je ovde u podacima greška.', ok: false,
          why: 'Plato nije uvek bolji. Brojevi su izračunati iz iste mreže kao u svesci, a pravilo o platou ne daje garanciju za pojedinačan slučaj.'}
      ]}
  ];

  const wf3 = D.wf['uzi-3'], wk = D.wfRef.knjiga;
  const qB = [
    {q: `Genetski algoritam za MACD na SPY nalazi ${D.ga.jedinka.brzi}/${D.ga.jedinka.spori}/${D.ga.jedinka.sig} sa Šarpovim raciom ${f2(D.ga.trening)} na treningu i ${f2(D.ga.test)} na testu, a 12/26/9 iz knjige ima ${f2(D.knjiga.macd.trening)} i ${f2(D.knjiga.macd.test)}. Koja tvrdnja je opravdana?`,
      concepts: ['genetski', 'pristrasnost-izbora'],
      options: [
        {t: 'Za MACD je prva provera prošla, jer se prednost nad knjigom sa treninga zadržala i na testu, ali to je jedna kombinacija na jednoj podeli, pa zaključak čeka i ostale provere.', ok: true,
          why: `Na treningu je optimizovana kombinacija bolja od knjige za ${f2(D.ga.trening - D.knjiga.macd.trening)}, a na testu za ${f2(D.ga.test - D.knjiga.macd.test)}. Oba pravila gube između 40% i 60% Šarpovog racija između treninga i testa, što je delom promena tržišta, a ne samo posledica izbora.`},
        {t: 'Genetski algoritam je pronašao najbolju moguću kombinaciju od 76.531.', ok: false,
          why: 'Algoritam je isprobao oko 300 kombinacija. On nalazi dobru kombinaciju brzo, ali bez garancije da je ona najbolja u celom prostoru.'},
        {t: `Spori prosek od ${D.ga.jedinka.spori} dana je bolji od 26, jer je to pokazao test.`, ok: false,
          why: 'Test meri jednu kombinaciju na jednom periodu. Za tvrdnju o jednom parametru bilo bi potrebno da susedne vrednosti i drugi periodi pokažu isto.'}
      ]},
    {q: `Walk-forward sa 33 kandidata i tri godine za izbor daje Šarpov racio ${f2(wf3.metrike.sharpe)} od 2019, a pravilo koje sve vreme koristi 20/2 daje ${f2(wk.metrike.sharpe)}. Izbori su ${YW.map(y => wf3.izbori[y]).join(', ')}. Šta ovo govori o optimizaciji Bollinger traka na SPY?`,
      concepts: ['walk-forward'],
      options: [
        {t: 'Optimizacija ovde ne donosi ništa, jer izbor na prošlim godinama ne najavljuje dobru sledeću godinu, a skokovi izbora pokazuju da najbolji parametar nije stabilna osobina tržišta.', ok: true,
          why: 'Svaki dan walk-forward rezultata trgovan je parametrima izabranim bez znanja o tom danu, pa je to najstroža od provera u lekciji.'},
        {t: 'Walk-forward je loš postupak, jer daje gori rezultat od jednostavnog pravila.', ok: false,
          why: 'Walk-forward je merilo, a ne strategija. Loš rezultat znači da postupak izbora parametara ne prenosi prednost na nove podatke.'},
        {t: 'Treba izabrati dužinu prozora za izbor koja daje najbolji walk-forward rezultat.', ok: false,
          why: 'Biranjem dužine prozora prema rezultatu walk-forward provere ona postaje još jedan parametar optimizacije, pa i taj rezultat gubi značenje testa.'}
      ]},
    {q: 'Genetski algoritam u svesci za termin 12 prolazi kroz 15 generacija po 20 MACD kombinacija, a izveštaj prikazuje samo najbolju, sa Šarpovim raciom 1,11 na šest godina treninga. Šta je potrebno da bi čitalac mogao da proceni rezultat?',
      concepts: ['pristrasnost-izbora'],
      options: [
        {t: 'Broj isprobanih varijanti, mreža i merilo izbora, rezultat na periodu koji nije korišćen za izbor i poređenje sa jednostavnom referentnom strategijom.', ok: true,
          why: 'Bez broja pokušaja čitalac ne zna koliki deo rezultata očekuje i od slučajnih pravila. Na šest godina najveća od nekoliko stotina nezavisnih slučajnih procena često prelazi 1.'},
        {t: 'Dovoljna je p-vrednost za Šarpov racio najbolje varijante.', ok: false,
          why: 'Jedna p-vrednost ne uzima u obzir sve pokušaje. Uz Bonferonijevu korekciju prag za pojedinačnu varijantu je α podeljeno brojem isprobanih varijanti.'},
        {t: 'Dovoljno je ponoviti isti test na istim podacima sa drugim semenom.', ok: false,
          why: 'Isti podaci daju istu meru sreće. Seme menja samo put pretrage, a ne podatke na kojima je izbor napravljen.'}
      ]}
  ];

  /* =========================================================
     Tekst lekcije
     ========================================================= */
  function renderA() {
    return `<div class="lk">
      <div class="lk-problem"><p>U lekciji o testiranju parametri su uzeti iz literature, 20 dana i dve standardne devijacije za Bollinger trake. Na treningu od 2016. do 2021. to pravilo ima Šarpov racio ${f2(kb.trening)}, a pretraga 77 kombinacija nalazi ${par(...D.najbolji)} sa ${f2(nj.trening)}. Da li je to bolje pravilo ili samo najveća od 77 slučajnih procena?</p></div>
      <p>Na terminu o pretprocesiranju podatke ste delili na trening, na kome model uči, i test, na kome se proverava. Izbor parametara strategije je takođe učenje, pa za njega važi isto pravilo. Parametri se biraju samo na treningu, a test se gleda tek kada je izbor zamrznut.</p>

      <h3>Funkcija cilja i izbor</h3>
      <p>Neka je ${tex(R`\theta`)} vektor parametara, za Bollinger trake ${tex(R`\theta = (n, k)`)}, a ${tex(R`r^{s}_t(\theta)`)} dnevni prinos strategije posle troškova. Funkcija cilja (objective function) je Šarpov racio na skupu dana ${tex('T')}.</p>
      ${tex(R`\hat S(\theta; T) = \sqrt{252}\,\frac{\bar r^{s}(\theta; T)}{s(\theta; T)}`, true)}
      <p>Pretraga po mreži (grid search) računa ${tex(R`\hat S`)} za svaku kombinaciju iz konačnog skupa ${tex(R`\Theta`)} i bira najveću vrednost. Za prozor od 10 do 60 dana sa korakom 5 i ${tex('k')} od 1 do 2,5 sa korakom 0,25 to je ${tex(R`|\Theta| = 11 \cdot 7 = 77`)} pokretanja.</p>
      ${tex(R`\theta^{*} = \arg\max_{\theta \in \Theta} \hat S(\theta; T_{\text{trening}}), \qquad \text{ocena izbora} = \hat S(\theta^{*}; T_{\text{test}})`, true)}
      <p>Indikatori se računaju na celoj seriji, a uspeh se meri posebno na treningu i posebno na testu. To nije curenje, jer indikator u svakom danu koristi samo prošle cene. Prvi dani testa koriste kraj treninga za prosek od 20 dana, a ti dani bi u januaru 2022. već bili poznati.</p>
      ${figure(fig1)}

      <h3>Izbor sa podelom i bez nje</h3>
      <p>Ako se prozor bira na celom periodu, test je deo izbora i njegov rezultat više nije ocena budućnosti. Slika prikazuje jedan red mape za izabrano ${tex('k')} na tri perioda.</p>
      ${figure(fig2)}

      <h3>Koliko sreće donosi izbor najboljeg</h3>
      <p>Procena Šarpovog racija na ${tex('Y')} godina dnevnih podataka je slučajna veličina. Kada su prinosi nezavisni, njena standardna greška je približno</p>
      ${tex(R`\sigma(\hat S) \approx \sqrt{\frac{1 + S^{2}/2}{Y}}`, true)}
      <p>pa je na šest godina treninga oko 0,4. Ako se bira najveća od ${tex('K')} procena pravila bez prednosti, izabrana vrednost je pozitivna čak i kada je pravi Šarpov racio svih pravila nula. Za ${tex('K')} nezavisnih standardnih normalnih promenljivih važi ${tex(R`\mathbb{E}[\max_j Z_j] \le \sqrt{2 \ln K}`)}, pa očekivani maksimum raste sporo, ali stalno. Polja jedne mape nisu nezavisna, jer se susedni parametri malo razlikuju, pa je efektivan broj pokušaja manji od 77, ali veći od jedan.</p>
      ${figure(fig3)}

      <h3>Tumačenje i zamke</h3>
      <div class="lk-zamka"><p><strong>Test se gleda jednom.</strong> Ako posle pogleda na test promenite mrežu, merilo ili period, test je postao deo treninga. Svaki takav krug povećava broj pokušaja, a rezultat na testu postaje sve manje pošten.</p></div>
      <div class="lk-zamka"><p><strong>Šarpov racio umesto prinosa.</strong> Kada bi funkcija cilja bila samo prinos, optimizacija bi birala najrizičnija pravila. Šarpov racio meri prinos po jedinici rizika, ali i on ima standardnu grešku, pa razlike manje od nje ne razlikuju pravila.</p></div>
      <div class="lk-zamka"><p><strong>Nedozvoljene kombinacije.</strong> Kod MACD brzi prosek mora biti kraći od sporog. U svesci takve kombinacije dobijaju NaN ili −9, a ne nulu, da ih izbor nikada ne bi proglasio najboljim.</p></div>

      ${renderSveska(12)}
    </div>`;
  }

  const prov = [
    ['Pad na testu i poređenje sa knjigom', `${par(...D.najbolji)} daje ${f2(nj.trening)} na treningu i ${f2(nj.test)} na testu, a 20/2 iz knjige ${f2(kb.test)} na testu`, nj.test > kb.test ? 'da' : 'ne'],
    ['Mesto na testu', `bolja od ${procenat(D.boljaOd)} od 77 kombinacija`, D.boljaOd >= 0.7 ? 'da' : 'ne'],
    ['Spirmanova korelacija ranga', `${f2(D.spirman)} za svih 77 polja`, D.spirman >= 0.4 ? 'da' : 'ne'],
    ['Plato ili usamljeni vrh', `plato je u ${par(...D.plato)}, daleko od ${par(...D.najbolji)}`, 'ne'],
    ['Walk-forward', `Šarpov racio ${f2(wf3.metrike.sharpe)} prema ${f2(wk.metrike.sharpe)} za uvek 20/2`, wf3.metrike.sharpe > wk.metrike.sharpe ? 'da' : 'ne']
  ];

  function renderB() {
    return `<div class="lk">
      <div class="lk-problem"><p>Kombinacija ${par(...D.najbolji)} izabrana na treningu na testu je dala ${f2(nj.test)}, više od knjige i više od Kupi i drži. Da li je optimizacija pomogla, ili je to ishod jedne podele koji se ne bi ponovio da je test počinjao godinu ranije?</p></div>
      <p>U prethodnom delu izbor je napravljen jednom, na jednoj podeli i na mreži od 77 polja. Ovde se pretraga širi na prostor koji je prevelik za punu mrežu, a zatim se izbor proverava na više načina, od kojih poslednji ponavlja podelu kroz vreme.</p>

      <h3>Genetski algoritam</h3>
      <p>MACD ima tri parametra. Za brzi prosek od 2 do 30, spori od 10 do 100 i signalni od 2 do 30 puna mreža ima ${tex(R`29 \cdot 91 \cdot 29 = 76.531`)} kombinaciju. Genetski algoritam pretražuje taj prostor populacijom od ${tex('N')} jedinki. U svakoj generaciji računa fitnes ${tex(R`\hat S(\theta_i; T_{\text{trening}})`)}, zadržava bolju polovinu, a drugu polovinu popunjava decom. Dete svaki parametar uzima od jednog od dva roditelja sa verovatnoćom 1/2 i zatim ga sa verovatnoćom ${tex(R`p_m`)} zamenjuje nasumičnom vrednošću. Posle ${tex('G')} generacija broj pokretanja je najviše ${tex(R`N \cdot G`)}, u svesci ${tex(R`20 \cdot 15 = 300`)}.</p>
      <p>Bajesova optimizacija, na primer biblioteka Optuna, pamti sve dosadašnje pokušaje i sledeći postavlja tamo gde očekuje dobar rezultat ili gde još malo zna. Svi postupci pretrage rade samo na treningu i zato svi nose istu pristrasnost izbora, koja raste sa brojem isprobanih kombinacija.</p>
      ${figure(fig4)}
      <p>Sa podrazumevanim podešavanjima i semenom 1, 2 i 3 algoritam na istoj seriji nalazi 19/60/16, 26/36/30 i 24/89/24, sa Šarpovim raciom na treningu od 0,80 u sva tri slučaja. Vrlo različiti parametri daju skoro isti rezultat, pa funkcija cilja ima široku ravnu oblast, a tačne vrednosti izabrane u njoj nemaju posebno značenje.</p>
      <p>Na SPY isti postupak sa semenom 0 nalazi MACD ${D.ga.jedinka.brzi}/${D.ga.jedinka.spori}/${D.ga.jedinka.sig} sa Šarpovim raciom ${f2(D.ga.trening)} na treningu i ${f2(D.ga.test)} na testu, dok 12/26/9 ima ${f2(D.knjiga.macd.trening)} i ${f2(D.knjiga.macd.test)}.</p>

      <h3>Četiri provere i provera kroz vreme</h3>
      <p>Rang korelacija meri da li se poredak kombinacija čuva između treninga i testa. Ako su ${tex(R`R_i`)} i ${tex(R`Q_i`)} rangovi polja ${tex('i')} na treningu i na testu, Spirmanov koeficijent je</p>
      ${tex(R`\rho_S = 1 - \frac{6 \sum_{i} (R_i - Q_i)^{2}}{m (m^{2} - 1)}, \qquad m = 77`, true)}
      <p>Mesto izabrane kombinacije na testu je udeo polja sa manjim Šarpovim raciom, ${tex(R`u = \frac{1}{m} \sum_{i} \mathbf{1}\{\hat S_i^{\text{test}} < \hat S_{\theta^{*}}^{\text{test}}\}`)}. Uglačana mapa svakom polju dodeljuje prosek polja i njegovih suseda u okolini 3 × 3, a plato je najveća vrednost uglačane mape.</p>
      <p>Provera kroz vreme (walk-forward) ponavlja podelu svake godine. Za godinu ${tex('y')} parametri se biraju na ${tex('L')} prethodnih godina, a zatim se godinom ${tex('y')} trguje tim parametrima.</p>
      ${tex(R`\theta^{*}_y = \arg\max_{\theta \in \Theta} \hat S\big(\theta; [\,y - L,\ y - 1\,]\big), \qquad r^{\text{wf}}_t = r^{s}_t(\theta^{*}_{y(t)})`, true)}
      <p>Svaki dan spojene serije trgovan je parametrima izabranim bez znanja o tom danu. Poređenje sa fiksnim parametrima na istim godinama zato odgovara na pitanje da li postupak izbora donosi nešto.</p>
      ${figure(fig5)}

      <table class="lk-table lk-table-tekst"><caption>Provere za Bollinger trake na SPY</caption>
        <thead><tr><th scope="col">Provera</th><th scope="col">Rezultat</th><th scope="col">Optimizacija ima smisla</th></tr></thead>
        <tbody>${prov.map(([a, b, c]) => `<tr><th scope="row">${H(a)}</th><td>${H(b)}</td><td>${c}</td></tr>`).join('')}</tbody></table>
      <p>Dve provere koje gledaju samo jednu izabranu kombinaciju su prošle, a tri koje gledaju ceo poredak, oblik mape i ponovljeni izbor nisu. Zaključak je da se za ovo pravilo na SPY koriste parametri iz knjige, a dobar rezultat ${par(...D.najbolji)} na testu tumači kao ishod jedne podele.</p>

      <h3>Tumačenje i zamke</h3>
      <div class="lk-zamka"><p><strong>Broj pokušaja ide u izveštaj.</strong> Isti rezultat znači drugo posle jednog i posle 300 pokušaja. Za ${tex('K')} varijanti Bonferonijeva korekcija spušta prag značajnosti za pojedinačnu varijantu na ${tex(R`\alpha / K`)}, pa izveštaj navodi mrežu, merilo izbora i sve isprobane varijante, a ne samo pobedničku.</p></div>
      <div class="lk-zamka"><p><strong>Ponovljivost.</strong> Drugi istraživač sa istim podacima i istim kodom treba da dobije isti rezultat. Za to se beleže izvor i verzija podataka sa kontrolnim zbirom, datumi treninga i testa, troškovi, pretpostavka o izvršenju i seme generatora slučajnih brojeva, bez koga genetski algoritam daje drugu jedinku pri svakom pokretanju.</p></div>
      <div class="lk-zamka"><p><strong>Podaci kakvi su bili u trenutku odluke.</strong> Za akcije se koristi univerzum hartija kakav je bio u tom trenutku (point-in-time), uključujući i akcije koje su u međuvremenu skinute sa berze, jer bi ih spisak današnjih akcija izostavio i rezultat učinio boljim. Test simulira i spred, proviziju, klizanje cene i raspoloživu likvidnost, a za svaki nalog se beleže četiri trenutka, kada je podatak nastao, kada je postao dostupan, kada je signal izračunat i kada je nalog mogao da bude izvršen.</p></div>
      <div class="lk-zamka"><p><strong>Optimizacija walk-forward provere.</strong> Dužina prozora za izbor i skup kandidata su takođe parametri. Ako ih birate prema walk-forward rezultatu, i ta provera postaje deo treninga.</p></div>
      <div class="lk-zamka"><p><strong>Ne kao rezultat.</strong> Kada većina provera kaže ne, to je takođe nalaz. Parametri iz literature, izabrani bez pogleda na vaše podatke, tada su pošten izbor, a vreme se ne troši na traženje šuma. Iste provere važe za hiperparametre bilo kog modela mašinskog učenja.</p></div>

      <h3>Zapis jednog testa</h3>
      <p>Zapis koji kolega može da ponovi za Bollinger pravilo iz ove lekcije izgleda ovako.</p>
      <ul>
        <li><strong>Podaci.</strong> SPY, dnevne cene zatvaranja prilagođene za dividende i podele (auto_adjust), preuzete paketom yfinance, sa datumom preuzimanja i kontrolnim zbirom fajla.</li>
        <li><strong>Pravilo.</strong> Ulaz kada je zatvaranje ispod donje Bollinger trake, izlaz kada pređe srednju traku, pozicija od narednog dana, trošak 0,1% po promeni pozicije.</li>
        <li><strong>Periodi.</strong> Trening od 2016. do 2021, test od 2022. do 29. novembra 2024, bez ikakve izmene parametara posle otvaranja testa.</li>
        <li><strong>Isprobano.</strong> Mreža od 77 kombinacija, merilo izbora Šarpov racio na treningu, rezultati svih 77 kombinacija u prilogu, seme 0 za genetski algoritam.</li>
      </ul>
    </div>`;
  }

  function bindSection(which) {
    const ids = which === 'a' ? ['op-mapa', 'op-prozor', 'op-sreca'] : ['op-genetski', 'op-wf'];
    const cleanups = ids.map(id => bind(id));
    bindQuestions(document.getElementById('sadrzaj'));
    renderTex(document.getElementById('sadrzaj'));
    return () => cleanups.forEach(c => c && c());
  }

  window.lekcijaOptimizacija = {
    a: {render: renderA, bind: () => bindSection('a')},
    b: {render: renderB, bind: () => bindSection('b')},
    specs: {fig1, fig2, fig3, fig4, fig5}, qA, qB, glatko, genetski, izbor
  };
})();
