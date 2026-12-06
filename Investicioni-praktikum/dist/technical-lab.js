const technicalLabLesson = {
  module: 2, id: '2-5', title: 'Laboratorija · Preokreti i testiranje strategija',
  intro: 'Zaustavite grafikon na dan signala, obrazložite svoje očekivanje i tek onda otkrivajte naredne sveće. Nakon toga ideju pretvorite u precizna pravila i izmerite kako se ona ponašaju u različitim tržišnim uslovima.',
  refs: [TECH, SNOOP],
  sections: [
    s('Čitajte preokret sveću po sveću', [
      'Analizu preokreta započnite od tržišne strukture. Tokom pada tražite niz nižih vrhova i nižih dna, imajući na umu da prvi oporavak samo stvara kandidata za dno, dok zatvaranje iznad prethodnog nižeg vrha i kasnije formirano više dno pružaju dodatne dokaze o promeni strukture. Kod slabljenja rasta redosled je obrnut. Zona prethodne reakcije cene služi kao referentni okvir za procenu, a granicu na kojoj hipoteza prestaje da važi zapišite unapred.',
      'Telo sveće iznosi |C − O|, donja senka min(O, C) − L, gornja senka H − max(O, C), a raspon H − L. U ovoj laboratoriji hammer ima donju senku najmanje dvostruko dužu od tela, gornju senku najviše jednaku telu i prethodni pad od tri uzastopno niža zatvaranja, dok shooting star ima obrnut odnos senki i prethodni rast. Boja tela sama po sebi ne menja klasifikaciju. Potvrda u laboratorijskoj vežbi podrazumeva da neka od narednih sveća zatvori iznad maksimuma hammer sveće, odnosno ispod minimuma zvezde, dok zatvaranje preko suprotnog ekstrema poništava hipotezu.',
      'Bikovsko obuhvatanje (bullish engulfing) nastaje kada telo rastuće sveće u potpunosti obuhvati telo prethodne opadajuće sveće, a medveđe obuhvatanje je njegov odraz u ogledalu. Doji u ovoj laboratoriji označava sveću čije telo zauzima najviše 10% raspona. Obuhvatanje i doji beleže se isključivo prema obliku, dok prethodni trend, lokacija na grafikonu i kasnija potvrda ostaju deo tumačenja.'
    ], 'Uporedite prva dva scenarija, čiji su podaci identični do završetka hammer sveće. Zapišite isti plan za obe putanje, a zatim otkrijte trenutak u kome opadajući scenario poništava hipotezu.', 'Potvrda sveće i promena tržišne strukture imaju različite pragove, jer prelazak preko maksimuma jedne hammer sveće sam po sebi ne odgovara na pitanje da li je probijen i prethodni niži vrh.', [
      q('Šta možeš znati na zatvaranju hammera?', ['Da sledeća sveća raste','OHLC, oblik i dotadašnji kontekst','Da je formirano više dno'], 1, 'Naredna sveća i njeno zatvaranje postaju poznati tek u replay-u.')
    ], {marketLab:true}),
    s('Kako čitati indikatore tokom promene smera', [
      'SMA je aritmetička sredina poslednjih N zatvaranja, dok se EMA ažurira kao α × Cₜ + (1 − α) × EMAₜ₋₁, gde je α = 2/(N + 1). Pri oporavku cena po pravilu najpre prelazi brži, a zatim sporiji prosek, što je posledica različitog stepena izglađivanja. Presek proseka, međutim, može znatno kasniti za cenom i višestruko se ponavljati u bočnom kretanju.',
      'MACD se računa kao EMA(12) − EMA(26), signalna linija kao EMA(9) MACD-a, a histogram kao razlika MACD-a i signalne linije. Tokom pada histogram može postati manje negativan dok je MACD i dalje ispod nule, pri čemu negativan MACD znači da je EMA(12) ispod EMA(26), a rast histograma pokazuje da MACD brže raste od signalne linije. Na grafikonu proverite da li je histogram prešao nulu pre samog MACD-a.',
      'RSI se računa kao 100 − 100/(1 + RS), gde je RS odnos izglađenih pozitivnih i izglađenih apsolutnih negativnih promena zatvaranja. Koristimo Wilderovo izglađivanje sa α = 1/N i inicijalizaciju kao u Python primeru, počevši od prve promene. RSI(2) je znatno osetljiviji od RSI(14), pa u padu treba razlikovati tri događaja: pad ispod 30, povratak iznad 30 i prelazak preko 50, imajući na umu da RSI može ostati ispod 30 tokom više sveća. Ako cena napravi niže dno, a RSI više dno, reč je o kandidatu za divergenciju, pa za potrebe testa odredite kako se dna uparuju i kada postaju poznata.',
      'Bollinger trake se računaju kao SMA(N) ± k × standardna devijacija uzorka zatvaranja u istom prozoru, a u laboratoriji su postavljene vrednosti N = 20 i k = 2. Cena ispod donje trake može označavati ekstrem u odnosu na prozor, ali i nastavak snažnog pada, dok su povratak unutar traka i dostizanje srednje linije dva različita događaja. Procenat probijanja traka izračunajte na samim podacima, jer granice izvedene iz normalne raspodele ovde nemaju automatsko važenje.',
      'ATR meri veličinu raspona, uključujući i jaz u odnosu na prethodno zatvaranje, preko izraza TR = max(H − L, |H − Cₜ₋₁|, |L − Cₜ₋₁|), dok ATR(14) izglađuje TR sa α = 1/14 nakon početnog proseka prvih 14 raspona. Relativni obim računa se kao RVOL = Vₜ / prosečan obim prethodnih 20 sveća. ATR, dakle, pruža meru veličine kretanja, a RVOL meru aktivnosti, dok se smer i potvrda čitaju iz same cene.'
    ], 'Ako je MACD −2, a signalna linija −2,4, histogram iznosi +0,4, što znači da je brzi EMA i dalje ispod sporog, ali je MACD već iznad signalne linije. Ako RVOL istovremeno iznosi 1,6, obim trgovanja je 60% veći od prethodnog proseka, što ukazuje na pojačano interesovanje učesnika.', 'RSI, MACD, pokretni proseci i Bollinger trake koriste istu seriju zatvaranja, pa njihova saglasnost često odražava zajednički ulaz, a ne nezavisne dokaze. Kada obrazlažete signal, zato jasno razdvojite kontekst cene, zamah, volatilnost i obim.', [
      q('Histogram je pozitivan, a MACD još negativan. Šta je tačno?', ['EMA(12) je iznad EMA(26)','MACD je iznad signalne linije, a EMA(12) ispod EMA(26)','Cena je sigurno iznad SMA(200)'],1,'Histogram i MACD imaju različite referentne nivoe.')
    ], {sourceVisuals:true}),
    s('Pretvorite ideju u pravilo i testirajte je', [
      'Strategija praćenja trenda zasniva se na stanju „MACD iznad signalne linije“ ili na preseku brzog i sporog proseka. Strategija povratka ka proseku, nasuprot tome, definiše odvojen uslov ulaza i uslov izlaza i između njih pamti otvorenu poziciju, tako da RSI može otvoriti poziciju posle pada ispod praga i zatvoriti je kada pređe 50, dok kod Bollinger traka ulaz može biti zatvaranje ispod donje trake, a izlaz zatvaranje iznad SMA(20). Kombinacija RSI(2) i SMA(200) spaja kratkoročni pad sa dugoročnim filterom trenda, kao u Python vežbi.',
      'Signal se računa na osnovu zatvorene sveće t, a izvršenje se modelira na otvaranju sveće t+1. Na raspolaganju su samo duga pozicija i gotovina, a procenat troška naplaćuje se pri svakoj promeni pozicije. U prozoru za procenu obe serije počinju od 100, pri čemu strategija „kupi i drži“ kupuje na prvom otvaranju. Otvorene pozicije na kraju vrednujemo po poslednjem zatvaranju, bez prinudne prodaje, najveći pad merimo na zatvaranjima, a udeo vremena u tržištu po sesijama u kojima je pozicija bila otvorena.',
      'U ovoj vežbi parametre biramo na ranijem periodu, a zatim zamrzavamo pravila. Razvojni i test prozor koriste različite delove iste serije, sa zajedničkom istorijom potrebnom za izračunavanje indikatora, a evaluacija u oba prozora počinje iz gotovine, uz mogućnost naloga formiranog na prethodnom zatvaranju. Uporedite prinos, najveći pad i broj naloga, imajući na umu da manji broj naloga ili dana u tržištu može objasniti razliku. Ako parametre promenite nakon što ste videli rezultat testa, taj prozor je postao deo izbora, pa je za nezavisnu proveru potreban novi period.'
    ], 'Na razvojnom periodu uporedite MACD i Bollinger trake, izaberite jedno pravilo, zamrznite njegove parametre i tek tada otkrijte test. Kada zatim povećate trošak, veći efekat trpi pravilo sa više naloga, jer se trošak naplaćuje pri svakoj promeni pozicije.', 'Ovi OHLCV scenariji namerno su konstruisani za potrebe učenja, pa njihovi prinosi i učestalost obrazaca ne predstavljaju procenu ponašanja stvarnih akcija. Za empirijsku proveru ista pravila primenite na više istorijskih instrumenata, uz dosledne korekcije OHLC podataka za korporativne događaje.', [
      q('Signal se računa sa zatvaranjem dana t. Koju cenu koristi laboratorija za nalog?', ['Otvaranje dana t','Maksimum dana t','Otvaranje dana t+1'],2,'Odluka je poznata tek po završetku t, a model koristi sledeće otvaranje.')
    ], {strategyLab:true})
  ]
};

const marketPivot = 220;
const marketTotal = 365;
const marketNames = ['Hammer · oporavak', 'Hammer · nastavak pada', 'Shooting star · zaokret naniže', 'Bočno kretanje · lažni prelazi'];
const roundPrice = value => Math.round(value * 100) / 100;

function marketSeries(scenario) {
  return Array.from({length:marketTotal}).reduce((rows, _, i) => {
    const t = i - marketPivot;
    const wave = Math.sin(i * 0.43) + 0.47 * Math.sin(i * 1.16);
    let c = 113 - 0.10 * i + 2.3 * Math.sin(i * 0.103) + wave;
    if (i >= 207) {
      const template = [104,103.5,103.2,102.4,103,102.2,101.3,102.1,101.2,100.4,99.7,99,98.3,99.3];
      c = template[i - 207] ?? (t < 16
        ? 99 + (scenario===1 ? -0.55 : 0.44)*t + wave
        : 101 + (scenario===1 ? -8 : 5) + 5*Math.sin(t*0.16) + 2.2*Math.sin(t*0.037) + wave + (scenario===1 ? -0.025 : 0.036)*t);
    }
    if (scenario===3) c = 101 + 2.4*Math.sin(i*0.36) + wave*0.45 + (i%39===0 ? -3.3 : 0);
    const prev = rows.at(-1)?.c ?? c;
    let o = prev + 0.22*Math.sin(i*2.14);
    let h = Math.max(o,c) + 0.23 + 0.47*(1+Math.sin(i*0.92));
    let l = Math.min(o,c) - 0.23 - 0.42*(1+Math.cos(i*1.62));
    let v = Math.round(800 + Math.abs(c-o)*360 + 170*(1+Math.cos(i*0.6)));
    if (i===marketPivot && scenario!==3) [o,h,l,c,v] = [98.4,99.6,96,99.3,2100];
    if (t===1 && (scenario===0 || scenario===2)) [o,h,l,c,v] = [99.4,101.7,98.9,101.4,1830];
    if (t===2 && scenario===1) [o,h,l,c,v] = [98.9,99.15,94.4,95.55,2280];
    if (scenario===2) [o,h,l,c] = [210-o,210-l,210-h,210-c];
    rows.push({o:roundPrice(o),h:roundPrice(h),l:roundPrice(l),c:roundPrice(c),v});
    return rows;
  }, []);
}

function marketIndicators(rows) {
  const result = [];
  let fast, slow, signal, atr, rvol;
  const rsi = [2,14].map(n=>({n,up:0,down:0}));
  rows.forEach((r,i) => {
    const prev = rows[i-1];
    fast = i ? fast + 2/13*(r.c-fast) : r.c;
    slow = i ? slow + 2/27*(r.c-slow) : r.c;
    const m = fast-slow;
    signal = i ? signal + 2/10*(m-signal) : m;
    const tr = prev ? Math.max(r.h-r.l,Math.abs(r.h-prev.c),Math.abs(r.l-prev.c)) : r.h-r.l;
    atr = i < 14 ? ((atr ?? 0)*i+tr)/(i+1) : atr+(tr-atr)/14;
    const ma = n => i+1 < n ? null : rows.slice(i+1-n,i+1).reduce((sum,item)=>sum+item.c,0)/n;
    const mid = ma(20);
    const sd = mid===null ? null : Math.sqrt(rows.slice(i-19,i+1).reduce((sum,item)=>sum+(item.c-mid)**2,0)/19);
    rvol = i<20 ? null : r.v/(rows.slice(i-20,i).reduce((sum,item)=>sum+item.v,0)/20);
    const osc = rsi.map(state=>{
      if (!prev) return null;
      const delta = r.c-prev.c;
      const gain = Math.max(delta,0), loss = Math.max(-delta,0);
      state.up = i===1 ? gain : state.up+(gain-state.up)/state.n;
      state.down = i===1 ? loss : state.down+(loss-state.down)/state.n;
      return state.down ? 100-100/(1+state.up/state.down) : state.up ? 100 : 50;
    });
    result.push({m,signal,hist:m-signal,atr:i>=13?atr:null,rvol,fast,slow,mid,sd,
      sma5:ma(5),sma50:ma(50),sma200:ma(200),rsi2:osc[0],rsi14:osc[1],
      upper:sd===null?null:mid+2*sd,lower:sd===null?null:mid-2*sd});
  });
  return result;
}

function candlePatterns(rows,i) {
  const {o,h,l,c} = rows[i];
  const prev = rows[i-1];
  const body = Math.abs(c-o);
  const top = h-Math.max(c,o), bottom = Math.min(c,o)-l;
  const last = rows.slice(Math.max(0,i-4),i).map(row=>row.c);
  const falling = last.length===4 && last.slice(1).every((p,j)=>p<last[j]);
  const rising = last.length===4 && last.slice(1).every((p,j)=>p>last[j]);
  const labels = [];
  if (body>0 && bottom>=2*body && top<=body && falling) labels.push('Hammer');
  if (body>0 && top>=2*body && bottom<=body && rising) labels.push('Shooting star');
  if (prev && prev.c<prev.o && c>o && o<=prev.c && c>=prev.o) labels.push('Bullish engulfing');
  if (prev && prev.c>prev.o && c<o && o>=prev.c && c<=prev.o) labels.push('Bearish engulfing');
  if (h>l && body<=(h-l)*0.10) labels.push('Doji');
  return labels;
}

function marketOptions() {
  return marketNames.map((label,i)=>`<option value="${i}">${label}</option>`).join('');
}

function renderTechnicalVisuals(kind) {
  const figures = {
    macd:['macd.png','MACD','Odnos brzog i sporog proseka, MACD, signalne linije i histograma'],
    bolindzer:['bolindzer.png','Bollinger trake','Donja, srednja i gornja traka na grafikonu cene']
  };
  if (!figures[kind]) return Object.keys(figures).map(renderTechnicalVisuals).join('');
  const [file,title,description]=figures[kind];
  return `<details class="ta-source"><summary>${title} · ilustracija</summary>
    <figure><img loading="lazy" src="tehnicka/${file}" alt="${description}"><figcaption>${title}</figcaption></figure>
  </details>`;
}

function renderMarketLab() {
  return `<div class="ta-lab" id="market-lab">
    <div class="ta-heading"><h3>Grafikon sa skrivenim ishodom</h3><span>Simulirani dnevni OHLCV</span></div>
    <div class="ta-fields">
      <label>Tržišni scenario<select data-market="scenario" aria-label="Tržišni scenario"><option value="0">A · Prvi test podrške</option><option value="1">B · Drugi test podrške</option><option value="2">C · Test otpora</option><option value="3">D · Bočni raspon</option></select></label>
      <label>Donji panel<select data-market="panel"><option value="macd">MACD (12, 26, 9)</option><option value="rsi">RSI (14 i 2)</option><option value="volume">Obim i RVOL</option><option value="atr">ATR (14)</option></select></label>
    </div>
    <fieldset class="ta-toggles"><legend>Slojevi grafikona cene</legend>
      <label><input type="checkbox" data-market="bands" checked> Bollinger trake</label>
      <label><input type="checkbox" data-market="ema" checked> EMA 12 / 26</label>
      <label><input type="checkbox" data-market="ma"> SMA 50 / 200</label>
      <label><input type="checkbox" data-market="zone" checked> Granice potvrde</label>
    </fieldset>
    <div class="ta-fields">
      <label>Dodatni razmak od ekstrema<select data-market="buffer"><option value="0">Bez razmaka</option><option value="0.25">0,25 × ATR</option><option value="0.5">0,50 × ATR</option></select></label>
      <label>Najmanji relativni obim<select data-market="minvol"><option value="0">Bez uslova</option><option value="1.25">1,25 × prethodni prosek</option><option value="1.5">1,50 × prethodni prosek</option></select></label>
      <label>Rok za potvrdu<select data-market="horizon"><option value="3">3 sesije</option><option value="5" selected>5 sesija</option><option value="10">10 sesija</option></select></label>
    </div>
    <canvas class="ta-canvas" data-market="chart" aria-label="Grafikon sveća i izabranog indikatora"></canvas>
    <p class="ta-legend" data-market="legend"></p>
    <div class="ta-controls">
      <button type="button" class="secondary" data-step="-1">Prethodna sveća</button>
      <button type="button" class="cta" data-step="1">Otkrijte sledeću</button>
      <button type="button" class="secondary" data-step="0">Vratite na signal</button>
    </div>
    <label class="ta-time">Sesija <output data-market="day"></output><input type="range" data-market="time" min="207" max="252" value="220"></label>
    <div class="ta-fields">
      <label>Moja hipoteza<select data-market="guess"><option value="">Izaberite pre sledeće sveće</option><option value="up">Potvrda nagore</option><option value="down">Potvrda nadole</option><option value="flat">Bez potvrde u zadatom roku</option></select></label>
    </div>
    <p class="ta-feedback" data-market="feedback" role="status"></p>
    <div class="ta-readout" data-market="readout"></div>
  </div>`;
}

function taPlot(canvas,height,draw) {
  const width = canvas.clientWidth;
  if (!width) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width*ratio;
  canvas.height = height*ratio;
  canvas.style.height = height+'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio,ratio);
  ctx.font = '11px system-ui';
  draw(ctx,width);
}

function taAxis(ctx,left,right,top,bottom,low,high) {
  const y = v => bottom-(v-low)/(high-low || 1)*(bottom-top);
  ctx.fillStyle = '#405e52';
  ctx.textAlign = 'right';
  for (let i=0;i<4;i++) {
    const v = low+(high-low)*i/3;
    ctx.fillText(num(Math.round(v*10)/10),left-6,y(v)+4);
    ctx.strokeStyle = '#e0e9e3';
    ctx.beginPath();ctx.moveTo(left,y(v));ctx.lineTo(right,y(v));ctx.stroke();
  }
  return y;
}

function taLine(ctx, values, x, y, color, dash=[]) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.setLineDash(dash);
  ctx.beginPath();
  let connected = false;
  values.forEach((v,i)=>{
    if (!Number.isFinite(v)) { connected=false; return; }
    if (connected) ctx.lineTo(x(i),y(v));
    else ctx.moveTo(x(i),y(v));
    connected = true;
  });
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawMarket(canvas, rows, indicators, index, settings) {
  const start = 201;
  const end = Math.max(227,index+2);
  const visible = rows.slice(start,index+1);
  const ind = indicators.slice(start,index+1);
  const priceColors = {bands:'#657878', ema:'#935827', slow:'#7c4896', mid:'#657878', ma:'#1e6598', ma200:'#805426'};
  const layers = [];
  if (settings.bands) layers.push(['upper','bands'],['lower','bands'],['mid','mid']);
  if (settings.ema) layers.push(['fast','ema'],['slow','slow']);
  if (settings.ma) layers.push(['sma50','ma'],['sma200','ma200']);
  const vals = visible.flatMap(r=>[r.l,r.h]).concat(ind.flatMap(r=>layers.map(([key])=>r[key])).filter(Number.isFinite));
  if (settings.zone && index>=marketPivot) vals.push(settings.upper,settings.lower);
  const chartHeight = 365;
  taPlot(canvas,chartHeight,(ctx,w)=>{
    const left = 45, right = w-12;
    const step = (right-left)/(end-start+1);
    const x = i => left+(i+0.5)*step;
    const y = taAxis(ctx,left,right,20,222,Math.min(...vals)-0.7,Math.max(...vals)+0.7);
    if (settings.zone && index>=marketPivot) {
      [settings.upper,settings.lower].forEach(level=>{
        taLine(ctx,[level,level],i=>i?right:x(marketPivot-start),y,'#8b9a76',[4,4]);
      });
    }
    layers.forEach(([key,color])=>taLine(ctx,ind.map(r=>r[key]),x,y,priceColors[color],key==='slow'||key==='mid'||key==='sma200'?[4,3]:[]));
    const candleWidth = Math.max(2,step*0.56);
    visible.forEach((r,i)=>{
      const cx=x(i), green=r.c>=r.o;
      ctx.strokeStyle = ctx.fillStyle = green?'#177452':'#a63e34';
      ctx.lineWidth = 1;
      ctx.beginPath();ctx.moveTo(cx,y(r.h));ctx.lineTo(cx,y(r.l));ctx.stroke();
      ctx.fillRect(cx-candleWidth/2,Math.min(y(r.o),y(r.c)),candleWidth,Math.max(1.5,Math.abs(y(r.o)-y(r.c))));
      if (i+start===marketPivot) {
        ctx.beginPath();ctx.arc(cx,y(r.h)-5,3,0,Math.PI*2);ctx.fillStyle='#324131';ctx.fill();
      }
    });
    const cx = x(index-start);
    taLine(ctx,[20,344],()=>cx,v=>v,'#788e81',[3,4]);
    const panel = settings.panel;
    const range = panel==='rsi'?[0,100]:panel==='volume'?[0,Math.max(...visible.map(r=>r.v))*1.12]
      :panel==='atr'?[0,Math.max(...ind.map(r=>r.atr))*1.1]
      :[Math.min(0,...ind.flatMap(r=>[r.m,r.signal,r.hist]))-0.15,Math.max(0,...ind.flatMap(r=>[r.m,r.signal,r.hist]))+0.15];
    const py = taAxis(ctx,left,right,252,335,...range);
    if (panel==='macd' || panel==='volume') {
      const values=panel==='macd'?ind.map(r=>r.hist):visible.map(r=>r.v);
      values.forEach((value,i)=>{
        ctx.fillStyle=value<0?'#d19083':'#8ab9a4';
        ctx.fillRect(x(i)-candleWidth/2,Math.min(py(0),py(value)),candleWidth,Math.max(1,Math.abs(py(value)-py(0))));
      });
    }
    const lines=panel==='macd'?[['m','#166d50'],['signal','#935827']]:panel==='rsi'?[['rsi14','#166d50'],['rsi2','#935827']]:panel==='atr'?[['atr','#166d50']]:[];
    lines.forEach(([k,color])=>taLine(ctx,ind.map(r=>r[k]),x,py,color));
    if (panel==='rsi') [30,50,70].forEach(v=>taLine(ctx,[v,v],i=>i?right:left,py,'#8b9a76',[3,3]));
    if (panel==='macd') taLine(ctx,[0,0],i=>i?right:left,py,'#748679',[3,3]);
    ctx.fillStyle='#405e52';
    ctx.textAlign='center';
    for(let i=0;i<=end-start;i+=w<500?8:5) ctx.fillText(String(start+i+1),x(i),356);
    if (window.chartHover) {
      const names={upper:'Gornja Bollinger traka',lower:'Donja Bollinger traka',mid:'Srednja traka (SMA 20)',fast:'Brza EMA',slow:'Spora EMA',sma50:'SMA 50',sma200:'SMA 200'};
      const panelNames={m:'MACD linija',signal:'Signalna linija',hist:'MACD histogram',rsi14:'RSI 14',rsi2:'RSI 2',atr:'ATR'};
      chartHover(canvas,{n:visible.length,xAt:x,left,right,top:20,bottom:335,band:step,
        title:i=>'Sveća '+(start+i+1),
        rows:i=>{
          const r=visible[i], d=ind[i]||{}, col=r.c>=r.o?'#177452':'#a63e34';
          const out=[['Otvaranje',r.o],['Maksimum',r.h],['Minimum',r.l],['Zatvaranje',r.c]].map(([label,value])=>({label,value,color:col}));
          layers.forEach(([key,color])=>out.push({label:names[key],value:d[key],color:priceColors[color]}));
          if (panel==='volume') out.push({label:'Obim',value:r.v,color:'#8ab9a4'});
          else Object.keys(panelNames).filter(k=>(panel==='macd'&&['m','signal','hist'].includes(k))||(panel==='rsi'&&k.startsWith('rsi'))||(panel==='atr'&&k==='atr')).forEach(k=>out.push({label:panelNames[k],value:d[k],color:'#166d50'}));
          return out;
        },
        points:i=>layers.map(([key,color])=>({x:x(i),y:y(ind[i]?.[key]),color:priceColors[color]})).concat([{x:x(i),y:y(visible[i].c),color:'#032943',r:3.5}])
      });
    }
  });
}

function taMetric(label,value) {
  return `<div><dt>${label}</dt><dd>${value}</dd></div>`;
}
const taNum = value => Number.isFinite(value) ? num(Math.round(value*100)/100) : '-';

function bindMarketLab() {
  const root = byId('market-lab');
  const get = name => root.querySelector(`[data-market="${name}"]`);
  let scenario=0, rows=marketSeries(0), indicators=marketIndicators(rows);
  function refresh() {
    const index=Number(get('time').value);
    const r=rows[index], a=indicators[index];
    const base=rows[marketPivot];
    const horizon=Number(get('horizon').value);
    const minimumVolume=Number(get('minvol').value);
    const buffer=Number(get('buffer').value)*indicators[marketPivot].atr;
    const upper=base.h+buffer,lower=base.l-buffer;
    const end=Math.min(marketPivot+horizon,index);
    let confirmedAt=-1;
    for (let i=marketPivot+1;i<=end;i++) {
      if ((rows[i].c>upper||rows[i].c<lower) && indicators[i].rvol>=minimumVolume) {
        confirmedAt=i;
        break;
      }
    }
    const outcome=confirmedAt>=0?(rows[confirmedAt].c>upper?'up':'down'):index>=marketPivot+horizon?'flat':'';
    const labels={up:'zatvaranje iznad gornje granice',down:'zatvaranje ispod donje granice',flat:'bez potvrde u zadatom roku'};
    const guess=get('guess').value;
    ['guess','horizon','buffer','minvol'].forEach(name=>{get(name).disabled=index!==marketPivot;});
    get('day').textContent=index+1;
    const levels=`Granice ${taNum(lower)} i ${taNum(upper)} · rok ${horizon} sesija.`;
    get('feedback').textContent=index<marketPivot?'Pogled pre početne sveće.': outcome
      ? `${levels} Ishod · ${labels[outcome]}.${confirmedAt>=0?` Prva potvrda u sesiji ${confirmedAt+1}.`:''}${guess ? (guess===outcome?' Hipoteza se poklopila s ishodom.':' Hipoteza se razlikuje od ishoda.') : ''}`
      : `${levels} Podesi pravilo na početnoj sveći, pa otkrivaj po jednu sesiju. Proboj mora ispuniti i zadati uslov obima.`;
    const change = index>0 ? (r.c/rows[index-1].c-1)*100 : 0;
    const shape = candlePatterns(rows,index).join(' · ') || 'Bez označenog obrasca';
    const prior=indicators[index-1];
    const deltaHist=taNum(a.hist-prior.hist);
    const deltaRsi=taNum(a.rsi14-prior.rsi14);
    const tape=`Prethodna sesija u odnosu na ovu · promena RSI(14) ${deltaRsi} poena, promena MACD histograma ${deltaHist}.`;
    get('readout').innerHTML=`<p><strong>${shape}</strong> · promena zatvaranja ${taNum(change)}%</p><dl>${
      [['O',r.o],['H',r.h],['L',r.l],['C',r.c],['RSI 14',a.rsi14],['RSI 2',a.rsi2],['MACD',a.m],
       ['Signal',a.signal],['Histogram',a.hist],['ATR 14',a.atr],['RVOL',a.rvol],['SMA 200',a.sma200]]
      .map(([label,value])=>taMetric(label,taNum(value))).join('')}</dl><p class="micro">${tape}</p>`;
    const settings=Object.fromEntries(['bands','ema','ma','zone'].map(k=>[k,get(k).checked]));
    settings.panel=get('panel').value;
    Object.assign(settings,{upper,lower});
    get('legend').textContent=[
      settings.bands?'Sive · Bollinger trake':null,settings.ema?'Narandžasta i ljubičasta · EMA 12 / 26':null,
      settings.ma?'Plava i smeđa · SMA 50 / 200':null,
      {macd:'Donji panel · MACD zeleno, signal narandžasto, histogram stubići',rsi:'Donji panel · RSI 14 zeleno, RSI 2 narandžasto',volume:'Donji panel · obim',atr:'Donji panel · ATR 14'}[settings.panel]
    ].filter(Boolean).join('  /  ');
    drawMarket(get('chart'),rows,indicators,index,settings);
    root.querySelector('[data-step="-1"]').disabled=index===207;
    root.querySelector('[data-step="1"]').disabled=index===252;
  }
  root.addEventListener('input',e=>{
    if (e.target===get('scenario')) {
      scenario=Number(e.target.value);
      rows=marketSeries(scenario);
      indicators=marketIndicators(rows);
      get('guess').value='';
      get('time').value=marketPivot;
    }
    refresh();
  });
  root.querySelectorAll('[data-step]').forEach(button=>button.addEventListener('click',()=>{
    const step=Number(button.dataset.step);
    get('time').value=step?Number(get('time').value)+step:marketPivot;
    refresh();
  }));
  const ro=new ResizeObserver(entries=>{if (entries[0]?.target.isConnected) refresh();});
  ro.observe(get('chart').parentElement);
  refresh();
  return ()=>ro.disconnect();
}

const strategyRules = {
  macd:{label:'MACD · praćenje trenda', description:'Ulaz kada je MACD iznad signalne linije, a izlaz kada se MACD vrati na signalnu liniju ili ispod nje.'},
  ma:{label:'SMA 5 / 20 · praćenje trenda', description:'Ulaz kada je SMA(5) iznad SMA(20), a izlaz kada se vrati na SMA(20) ili ispod nje.'},
  rsi:{label:'RSI(14) · povratak ka proseku', description:'Ulaz kada RSI(14) padne ispod praga za ulaz, a izlaz kada poraste iznad praga za izlaz.'},
  bands:{label:'Bollinger trake · povratak ka proseku', description:'Ulaz kada cena zatvori ispod donje trake SMA(20) − k × s, a izlaz pri zatvaranju iznad SMA(20).'},
  rsi2:{label:'RSI(2) · kratkoročni pad', description:'Ulaz kada RSI(2) padne ispod praga, a izlaz pri zatvaranju iznad SMA(5), uz početno uključen trend filter SMA(200).'},
  candle:{label:'Sveće · hammer ili engulfing uz potvrdu', description:'Ulaz kada sveća koja sledi posle hammer ili bullish engulfing formacije zatvori iznad maksimuma formacije, a izlaz pri zatvaranju ispod njenog minimuma ili iznad SMA(20).'}
};

function renderStrategyLab() {
  return `<div class="ta-lab" id="strategy-lab">
    <div class="ta-heading"><h3>Simulator pravila</h3><span>Simulirani dnevni OHLCV</span></div>
    <div class="ta-fields">
      <label>Serija<select data-strategy="scenario">${marketOptions()}</select></label>
      <label>Pravilo<select data-strategy="rule">${Object.entries(strategyRules).map(([k,v])=>`<option value="${k}">${v.label}</option>`).join('')}</select></label>
    </div>
    <p class="ta-feedback" data-strategy="description"></p>
    <div class="ta-fields">
      <label data-option="threshold">RSI prag ulaza<select data-strategy="threshold"><option value="5">5</option><option value="10">10</option><option value="15">15</option><option value="20">20</option><option value="25">25</option><option value="30" selected>30</option><option value="35">35</option><option value="40">40</option></select></label>
      <label data-option="exit">RSI prag izlaza<select data-strategy="exit"><option value="50" selected>50</option><option value="55">55</option><option value="60">60</option><option value="65">65</option><option value="70">70</option><option value="75">75</option></select></label>
      <label data-option="width">Širina trake k<select data-strategy="width"><option value="1">1</option><option value="1.5">1,5</option><option value="2" selected>2</option><option value="2.5">2,5</option><option value="3">3</option></select></label>
      <label>Trošak po nalogu · bazni poeni<select data-strategy="cost"><option value="0">0</option><option value="5">5</option><option value="10" selected>10</option><option value="25">25</option><option value="50">50</option></select></label>
    </div>
    <fieldset class="ta-toggles"><legend>Filteri za ulaz</legend>
      <label><input type="checkbox" data-strategy="trend"> Zatvaranje iznad SMA(200)</label>
      <label><input type="checkbox" data-strategy="volume"> RVOL ≥ 1,2</label>
    </fieldset>
    <div class="ta-controls">
      <button type="button" class="cta" data-strategy="lock">Zamrznite parametre i otkrijte test</button>
      <button type="button" class="secondary" data-strategy="reset" hidden>Novi eksperiment</button>
    </div>
    <p class="micro" data-strategy="status" role="status"></p>
    <div data-strategy="results"></div>
  </div>`;
}

function simulateStrategy(rows,ind,start,end,config) {
  let position=0, nav=100, peak=100, maxDraw=0, count=0, exposed=0;
  let stop=null;
  const equity=[100], benchmark=[100], fills=[];
  for (let i=start;i<end;i++) {
    const signalIndex=i-1, yesterday=rows[signalIndex], data=ind[signalIndex];
    const current=rows[i];
    if (position && i>start) nav*=current.o/yesterday.c;
    const crossForm=rows[signalIndex-1];
    let entry=false, exit=false;
    switch(config.rule) {
      case 'macd': entry=data.m>data.signal;exit=!entry;break;
      case 'ma': entry=data.sma5>data.mid;exit=!entry;break;
      case 'rsi': entry=data.rsi14<config.threshold;exit=data.rsi14>config.exit;break;
      case 'rsi2': entry=data.rsi2<config.threshold;exit=yesterday.c>data.sma5;break;
      case 'bands': entry=yesterday.c<data.mid-config.width*data.sd;exit=yesterday.c>data.mid;break;
      case 'candle': {
        const pattern=candlePatterns(rows,signalIndex-1);
        entry=(pattern.includes('Hammer') || pattern.includes('Bullish engulfing')) && yesterday.c>crossForm.h;
        exit=yesterday.c<stop || yesterday.c>data.mid;
        break;
      }
    }
    const filter=(!config.trend || yesterday.c>data.sma200) && (!config.volume || data.rvol>=1.2);
    const next=position ? Number(!exit) : Number(entry && filter);
    if (next!==position) {
      count++;
      nav*=1-config.cost/10000;
      fills.push({day:i+1,signal:i,side:next?'Kupovina':'Prodaja',price:current.o});
      stop=next && config.rule==='candle' ? crossForm.l : null;
    }
    position=next;
    if (position) {
      exposed++;
      nav*=current.c/current.o;
    }
    peak=Math.max(peak,nav);
    maxDraw=Math.min(maxDraw,nav/peak-1);
    equity.push(nav);
    benchmark.push(100*(1-config.cost/10000)*current.c/rows[start].o);
  }
  return {equity,benchmark,maxDraw,count,exposure:exposed/(end-start),fills};
}

function taPercent(v) { return taNum(v*100)+'%'; }

function drawStrategyChart(canvas,data,start) {
  const values=data.equity.concat(data.benchmark);
  taPlot(canvas,174,(ctx,w)=>{
    const x=i=>44+i/(data.equity.length-1)*(w-56);
    const y=taAxis(ctx,44,w-12,13,147,Math.min(...values)-1,Math.max(...values)+1);
    taLine(ctx,data.equity,x,y,'#177452');
    taLine(ctx,data.benchmark,x,y,'#925728',[5,3]);
    ctx.textAlign='center';
    ctx.fillStyle='#405e52';
    [1,Math.floor(data.equity.length/2),data.equity.length-1].forEach((i,j)=>{
      ctx.textAlign=j===2?'right':j===0?'left':'center';
      ctx.fillText(String(start+i),x(i),165);
    });
    if (window.chartHover) chartHover(canvas,{n:data.equity.length,xAt:x,left:44,right:w-12,top:13,bottom:147,
      title:i=>'Dan '+(start+i),
      rows:i=>[{label:'Strategija',value:data.equity[i],color:'#177452'},{label:'Kupi i drži',value:data.benchmark[i],color:'#925728'},{label:'Razlika',value:data.equity[i]-data.benchmark[i],color:'#032943'}],
      points:i=>[{x:x(i),y:y(data.equity[i]),color:'#177452'},{x:x(i),y:y(data.benchmark[i]),color:'#925728'}]});
  });
}

function renderStrategyResult(title,data) {
  const orders = data.fills.map(fill=>`<tr><td>${fill.signal}</td><td>${fill.day}</td><td>${fill.side}</td><td>${taNum(fill.price)}</td></tr>`).join('');
  return `<section class="ta-result">
    <h3>${title}</h3>
    <div class="ta-readout"><dl>${[
      ['Prinos strategije',taPercent(data.equity.at(-1)/100-1)],['Kupi i drži',taPercent(data.benchmark.at(-1)/100-1)],
      ['Najveći pad',taPercent(data.maxDraw)],['Nalozi',data.count],['U tržištu',taPercent(data.exposure)]
    ].map(([label,value])=>taMetric(label,value)).join('')}</dl></div>
    <canvas class="ta-canvas" aria-label="Poređenje vrednosti strategije i kupi i drži"></canvas>
    <p class="ta-legend">Puna zelena · strategija / isprekidana smeđa · kupi i drži</p>
    <details><summary>Nalozi i datum izvršenja</summary>${orders?`<div class="table-wrap"><table><thead><tr><th>Sesija odluke</th><th>Sesija naloga</th><th>Nalog</th><th>Otvaranje</th></tr></thead><tbody>${orders}</tbody></table></div>`:'<p>U ovom prozoru nema izvršenih naloga.</p>'}</details>
  </section>`;
}

function bindStrategyLab() {
  const root=byId('strategy-lab');
  const get=name=>root.querySelector(`[data-strategy="${name}"]`);
  const controls=[...root.querySelectorAll('input,select')];
  let locked=false, dataForCharts=[];
  let previousScenario=null, rows, indicators;
  const numeric=(name,fallback)=>{
    const e=get(name);
    const v=Number(e.value);
    if (!Number.isFinite(v)) return fallback;
    const lo=e.min!==undefined&&e.min!==''?Number(e.min):-Infinity, hi=e.max!==undefined&&e.max!==''?Number(e.max):Infinity;
    return Math.min(hi,Math.max(lo,v));
  };
  function draw() {
    root.querySelectorAll('canvas').forEach((canvas,i)=>drawStrategyChart(canvas,...dataForCharts[i]));
  }
  function refresh() {
    const rule=get('rule').value;
    const scenario=Number(get('scenario').value);
    if (previousScenario!==scenario) {
      rows=marketSeries(scenario);
      indicators=marketIndicators(rows);
      previousScenario=scenario;
    }
    root.querySelector('[data-option="threshold"]').hidden=!['rsi','rsi2'].includes(rule);
    root.querySelector('[data-option="width"]').hidden=rule!=='bands';
    root.querySelector('[data-option="exit"]').hidden=rule!=='rsi';
    get('description').textContent=strategyRules[rule].description;
    const config={rule,threshold:numeric('threshold',rule==='rsi2'?10:30),exit:numeric('exit',50),
      width:numeric('width',2),cost:numeric('cost',10),trend:get('trend').checked,volume:get('volume').checked};
    dataForCharts = [[simulateStrategy(rows,indicators,205,285,config),205]];
    const results=[renderStrategyResult('Razvoj · sesije od 206 do 285',dataForCharts[0][0])];
    if (locked) {
      dataForCharts.push([simulateStrategy(rows,indicators,285,marketTotal,config),285]);
      results.push(renderStrategyResult('Test · sesije od 286 do 365',dataForCharts[1][0]));
    }
    controls.forEach(el=>{el.disabled=locked;});
    get('lock').hidden=locked;
    get('reset').hidden=!locked;
    get('status').textContent=locked
      ? 'Isti parametri važe i na razvojnom i na test periodu. Ako ovaj test ponovo upotrebite za izbor parametara, tretirajte ga kao razvojni period.'
      : 'Test period je sakriven. Na razvojnom periodu možete menjati pravilo, pragove, filtere i trošak, pri čemu 10 baznih poena odgovara trošku od 0,10% po nalogu.';
    get('results').innerHTML=results.join('');
    draw();
  }
  root.addEventListener('input',e=>{
    if (e.target===get('rule')) {
      get('threshold').value=e.target.value==='rsi2'?10:30;
      get('trend').checked=e.target.value==='rsi2';
    }
    refresh();
  });
  root.addEventListener('change',e=>{
    if(e.target.type==='number') {
      const defaultValue=e.target===get('threshold')&&get('rule').value==='rsi2'?10:Number(e.target.defaultValue);
      e.target.value=numeric(e.target.dataset.strategy,defaultValue);
      refresh();
    }
  });
  get('lock').addEventListener('click',()=>{locked=true;refresh();get('reset').focus();});
  get('reset').addEventListener('click',()=>{locked=false;refresh();get('rule').focus();});
  const ro=new ResizeObserver(()=>draw());
  ro.observe(root);
  refresh();
  return ()=>ro.disconnect();
}
