const byId = id => document.getElementById(id);
function escapeHtml(value) {
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
}
const esc = escapeHtml;
/* Tekst sa isticanjem: **podebljano** postaje strong, a ostalo se i dalje bezbedno izbegava. */
/* Formule: x_abc postaje pravi podindeks, osim u programskom kodu */
function formulaHtml(value) {
  const t = String(value);
  if (/[A-Za-z]\.[a-z_]+\(|\[[^\]]*:[^\]]*\]/.test(t)) return esc(t);
  return esc(t).replace(/([A-Za-zμσθα′*]+)_([A-Za-zčćšžđČĆŠŽĐ0-9]+(?:\/[A-Za-zčćšžđ]+)?(?:_[A-Za-zčćšžđ]+)*)/g,
    (m, a, b) => a + '<sub>' + b.replace(/_/g, ' ') + '</sub>');
}
/* e^{…} u tekstu se ispisuje kao stepen broja e, onako kako se piše na papiru */
function stepen(html) { return html.replace(/e\^\{([^{}]*)\}/g, '<span class="stepen"><i>e</i><sup>$1</sup></span>'); }
function fmt(value) { return stepen(esc(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')); }
/* Brojevi se svuda pišu sa decimalnom tačkom, a hiljade se razdvajaju razmakom */
function brojevi(opcije) {
  const f = new Intl.NumberFormat('en-US', opcije);
  return {format: v => f.format(v).replace(/,/g, '\u00a0')};
}
/* Raspored po pojmovima: pojam, njegovo objašnjenje i odmah zatim formula koja mu pripada.
   Svaka lekcija dopunjuje ovaj objekat. Stavka je [podnaslov, ...delovi], a deo je ili spisak oznaka
   postojećih celina (p pasus, f formula, n objašnjenje, o tabela i ostalo), ili nova rečenica,
   ili spisak izostavljenih celina sa crticom na početku. */
const raspored = {};
const OZNAKE = /^-?([pfno]\d+)( [pfno]\d+)*$/;
function celineLekcije(poglavlje) {
  const koraci = [...poglavlje.querySelectorAll('.pg-step')].filter(s => ['Ideja', 'Pojmovi i formule'].includes(s.querySelector('h3')?.textContent));
  const celine = {}, broj = {p: 0, f: 0, n: 0, o: 0};
  const dodaj = (vrsta, el) => { celine[vrsta + broj[vrsta]++] = el; };
  koraci.forEach(k => [...k.children].forEach(el => {
    if (el.matches('h3')) return;
    if (el.matches('p:not(.callout):not(.paper-line)')) dodaj('p', el);
    else if (el.matches('.pg-formulas')) [...el.children].forEach(f => dodaj('f', f));
    else if (el.matches('.academic-notes')) [...el.children].forEach(n => dodaj('n', n));
    else dodaj('o', el);
  }));
  return {koraci, celine};
}
function slozi(poglavlje, kljuc) {
  const plan = raspored[kljuc];
  if (!poglavlje || !plan) return;
  const {koraci, celine} = celineLekcije(poglavlje);
  if (!koraci.length) return;
  const iskorisceno = new Set(), delovi = document.createDocumentFragment();
  let okvir = null;
  const stavi = (cilj, oznaka) => {
    const el = celine[oznaka];
    if (!el) return;
    iskorisceno.add(oznaka);
    if (oznaka[0] === 'f') {
      if (!okvir || cilj.lastChild !== okvir) { okvir = document.createElement('div'); okvir.className = 'pg-formulas'; cilj.append(okvir); }
      okvir.append(el);
    } else if (oznaka[0] === 'n') { el.querySelector('h3')?.remove(); cilj.append(...el.children); }
    else cilj.append(el);
  };
  plan.forEach(([naslov, ...stavke]) => {
    const pojam = document.createElement('div');
    pojam.className = 'pg-pojam';
    if (naslov) { const h = document.createElement('h4'); h.textContent = naslov; pojam.append(h); }
    stavke.forEach(s => {
      if (s[0] === '#') { // '#p1 p2' slaže navedene pasuse u numerisanu listu
        const ol = document.createElement('ol');
        ol.className = 'pg-guided';
        s.slice(1).split(' ').forEach(o => {
          if (!celine[o]) return;
          iskorisceno.add(o);
          const li = document.createElement('li');
          li.innerHTML = celine[o].innerHTML;
          ol.append(li);
        });
        pojam.append(ol);
      }
      else if (!OZNAKE.test(s)) pojam.insertAdjacentHTML('beforeend', '<p>' + akcent(s) + '</p>');
      else if (s[0] === '-') s.slice(1).split(' ').forEach(o => iskorisceno.add(o));
      else s.split(' ').forEach(o => stavi(pojam, o));
    });
    delovi.append(pojam);
  });
  // celina koju raspored ne pominje ne sme da nestane
  const ostalo = document.createElement('div');
  ostalo.className = 'pg-pojam';
  Object.keys(celine).filter(o => !iskorisceno.has(o)).forEach(o => stavi(ostalo, o));
  if (ostalo.children.length) delovi.append(ostalo);
  const [prvi, ...suvisni] = koraci;
  const naslov = prvi.querySelector('h3');
  naslov.textContent = plan.naslov || 'Pojmovi i formule';
  prvi.replaceChildren(naslov, delovi);
  suvisni.forEach(s => s.remove());
}
/* Podeoci y ose na okruglim vrednostima, bez ponovljenih natpisa */
function osaPodeoci(lo, hi, visina, natpis) {
  const cilj = Math.max(2, Math.min(5, Math.floor(visina / 30)));
  const baza = 10 ** Math.floor(Math.log10((hi - lo) / cilj));
  const dobri = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50].map(m => {
    const korak = m * baza, t = [];
    for (let k = Math.ceil(lo / korak); k * korak <= hi + korak * 1e-9; k++) t.push(Number((k * korak).toFixed(12)) || 0);
    return t;
  }).filter(t => t.length >= 2 && new Set(t.map(natpis)).size === t.length);
  return dobri.find(t => t.length <= cilj + 1) || dobri.at(-1) || [lo, hi];
}
/* Ako autor nije ručno istakao pojam, ističe se pojam koji paragraf definiše na samom početku. */
function akcent(value) {
  const t = String(value);
  if (t.includes('**')) return fmt(t);
  return stepen(istakniPojam(t));
}
function istakniPojam(t) {
  const m = t.match(/^([A-ZČĆŽŠĐ][^.,;:()]{2,58}?)( (?:je|su|označava|označavaju|meri|predstavlja|predstavljaju|se naziva|pokazuje|opisuje|čini|čine|znači|računa se|nastaje|postoji|ima|imaju)\b)/);
  if (m && m[1].split(' ').length <= 6 && !/\b(koj\w+|počinje|kada|ako|što|da|se)\b/i.test(m[1])) return '<strong>' + esc(m[1]) + '</strong>' + esc(t.slice(m[1].length));
  return esc(t);
}

// podaci (stubovi), tržišta (sveće), strategije (meta)
const modIkona = id => `<svg class="mod-ikona" viewBox="0 0 24 24" aria-hidden="true">${{
  osnove:'<path d="M4 20h16M7 17v-5M12 17V6M17 17v-8"/>',
  analiza:'<path d="M7 3v3M7 16v4M17 5v3M17 17v3"/><rect x="4.5" y="6" width="5" height="10" rx="1"/><rect x="14.5" y="8" width="5" height="9" rx="1"/>',
  strategije:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>'
}[id]||''}</svg>`;
const materialTopics = [
  {
    id:'osnove', title:'Podaci i statistika', terms:'P1-P3 · V2-V3',
    intro:'Polazna tačka kursa su podaci koji teku kroz vreme, pa ovaj modul obuhvata odlučivanje na osnovu više kriterijuma, statističku analizu vremenskih serija i pripremu podataka, uz prateće Python vežbe.',
    lessons:['uvod','statistika','pretprocesiranje']
  },
  {
    id:'analiza', title:'Tržišta i analiza', terms:'P4-P10 · V4-V9',
    intro:'Kako nastaje cena, šta nam govore sveće i tehnički indikatori i kako tumačimo finansijske izveštaje i raspoloženje tržišta.',
    lessons:['trzista','svece','indikatori','izvestaji','sentiment']
  },
  {
    id:'strategije', title:'Strategije, testiranje i dokumentacija', terms:'P6, P11-P13 · V10-V13',
    intro:'Od pravila koje računar može da izvrši, preko backtesta, merenja performansi i optimizacije, do upravljanja rizikom i dokumentacije strategije.',
    lessons:['algoritamsko','backtest','optimizacija','rizik','dokumentacija']
  }
];

function topicForMaterial(hash) {
  const id=coursePath(hash).split('/')[0];
  return materialTopics.find(topic=>topic.lessons.includes(id));
}

// Sve u kalkulatoru piše se u TeX zapisu, da brojevi i oznake imaju isti font kao ostale formule.
const interactiveFormulas = {
  return:{name:'Dnevni prinos', expression:'r = (Pₜ − Pₜ₋₁) / Pₜ₋₁', fixed:['Prethodna cena','P_{t-1}=100'],
    label:['Današnja cena','P_t'], min:80,max:120,initial:107,
    work:x=>`\\dfrac{${num(x)}-100}{100}=${num(x-100)}\\,\\%`},
  rsi:{name:'RSI',expression:'RSI = 100 − 100 / (1 + RS)',fixed:['Odnos prosečnog dobitka i prosečnog gubitka','RS'],
    label:['Odnos','RS'],min:0,max:6,step:0.1,initial:3,
    work:x=>`100-\\dfrac{100}{1+${num(x)}}=${num(100-100/(1+x))}`},
  bands:{name:'Bolindžerove trake',expression:'Donja / gornja traka = SMA ± k × s',fixed:['Prosek i standardna devijacija','SMA=100,\\ s=2'],
    label:['Multiplikator','k'],min:0.5,max:4,step:0.1,initial:2,
    work:x=>`100\\pm ${num(x)}\\cdot 2\\ \\Rightarrow\\ ${num(100-x*2)}\\ \\text{i}\\ ${num(100+x*2)}`},
  drawdown:{name:'Pad od prethodnog vrha',expression:'Pad = trenutna vrednost / prethodni vrh − 1',
    fixed:['Prethodni vrh portfolija','V=120'],label:['Trenutna vrednost portfolija','P'],min:60,max:120,initial:90,
    work:x=>`\\dfrac{${num(x)}}{120}-1=${num((x/120-1)*100)}\\,\\%`}
};

function renderHeroCandles() {
  const ohlc=[
    [31,41,23,36],[36,46,30,42],[42,55,36,48],[48,54,31,36],
    [36,43,21,29],[29,40,15,36],[37,52,31,47],[47,62,43,59],
    [59,73,54,66],[66,78,58,62],[62,87,60,80],[80,96,73,90],
    [90,99,80,86],[86,100,82,95]
  ];
  byId('hero-candles').innerHTML=ohlc.map(([o,h,l,c],i)=>`<span class="sheet-candle ${c<o?'red':''} ${i===5?'picked':''}" style="--low:${l}%;--range:${h-l}%;--size:${(Math.abs(c-o)/(h-l))*100}%;--body-base:${((Math.min(o,c)-l)/(h-l))*100}%;--step:${i}"><i></i></span>`).join('');
}

function renderLessonFormula(section,key) {
  if (section==='2-2/c2') return renderFormulaCalculator('rsi','formula-'+key+'/formule');
  if (section==='2-2/c4') return renderFormulaCalculator('bands','formula-'+key+'/formule');
  if (section==='2-5/c3') {
    return `<nav class="step-nav" aria-label="Formule za simulaciju">
      <a href="#indikatori/c4/formule">Formula za Bolindžerove trake</a>
      <a href="#backtest/c3/formule">Formula za pad od vrha</a>
    </nav>`;
  }
  const notes={
    '2-2':['EMAₜ = α × Cₜ + (1 − α) × EMAₜ₋₁','RSI = 100 − 100 / (1 + RS)','MACD = EMA(12) − EMA(26)','Donja / gornja traka = SMA ± k × s','TR = max(H − L, |H − Cₜ₋₁|, |L − Cₜ₋₁|)'],
    '2-3':['Telo = |C − O| · senka dole = min(O, C) − L'],
    '2-5':['Telo = |C − O| · raspon = H − L','Histogram = MACD − signal']
  };
  const [lesson,chapter]=section.split('/c');
  const line=notes[lesson]?.[Number(chapter)-1];
  return line?`<div class="paper-line">${formulaTeks(line)}</div>`:'';
}

function renderMaterialHub() {
  return `<section class="material-section" id="materijali" tabindex="-1">
    <h2>Moduli kursa</h2>
    
    <div class="topic-grid">${materialTopics.map(topic=>`
      <article class="topic-card" data-theme="${topic.id}">
        <div class="topic-entry">
          <span class="topic-symbol" aria-hidden="true">${modIkona(topic.id)}</span>
          <span class="pg-terms">${topic.lessons.length} ${topic.lessons.length<5?'lekcije':'lekcija'}</span>
          <h3>${esc(topic.title)}</h3>
          <p>${esc(topic.intro)}</p>
          <ul class="pg-card-lessons">${topic.lessons.map(id=>`<li><a href="#${id}">${esc((typeof course!=='undefined'?course:window.kursMeta).find(l=>l.id===id).title)}</a></li>`).join('')}</ul>
          <a class="topic-action" href="#${topic.lessons[0]}" aria-label="Otvorite modul ${esc(topic.title)}">Otvorite modul</a>
        </div>
      </article>`).join('')}</div>
  </section>`;
}

function renderFormulaCalculator(key,id) {
  const f=interactiveFormulas[key];
  const inputId=id+'-input';
  return `<section class="paper-calculator jump-target" id="${id}" data-calculator="${key}" tabindex="-1">
    <h3>Formula · ${f.name}</h3>
    <div class="paper-expression">${formulaTeks(f.expression)}</div>
    <p>${f.fixed[0]} ${lk.tex(f.fixed[1])}</p>
    <div class="formula-controls">
      <label for="${inputId}">${f.label[0]} ${lk.tex(f.label[1])}</label><span data-formula-value aria-hidden="true">${num(f.initial)}</span>
      <input type="range" id="${inputId}" min="${f.min}" max="${f.max}" step="${f.step??1}" value="${f.initial}">
    </div>
    <output for="${inputId}">${lk.tex(f.work(f.initial))}</output>
  </section>`;
}

function bindFormulaCalculators() {
  document.querySelectorAll('[data-calculator]').forEach(panel=>{
    const {work}=interactiveFormulas[panel.dataset.calculator];
    const input=panel.querySelector('input');
    const value=panel.querySelector('[data-formula-value]');
    const result=panel.querySelector('output');
    input.addEventListener('input',()=>{
      value.textContent=num(input.valueAsNumber);
      const src=work(input.valueAsNumber);
      if (window.katex) katex.render(src,result,{throwOnError:false,output:'htmlAndMathml'});
      else { result.innerHTML=lk.tex(src); lk.renderTex(result); }
    });
  });
}
