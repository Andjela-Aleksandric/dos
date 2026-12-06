const technicalLabLesson = {
  module: 2, id: '2-5', title: 'Laboratorija · Preokreti i testiranje strategija',
  intro: 'Zaustavi grafikon na dan signala, obrazloži očekivanje i otkrij naredne sveće. Zatim pretvori ideju u pravila i izmeri šta rade u različitim tržišnim uslovima.',
  refs: [TECH, SNOOP],
  sections: [
    s('Čitaj preokret sveću po sveću', [
      'Počni od strukture. Tokom pada traži niz nižih vrhova i dna. Prvi oporavak samo pravi kandidata za dno. Zatvaranje preko prethodnog nižeg vrha i kasnije više dno daju dodatne informacije o promeni strukture. Kod slabljenja rasta redosled je obrnut. Zona prethodne reakcije daje referentni okvir za procenu, a granicu poništenja hipoteze zapiši unapred.',
      'Telo sveće je |C − O|, donja senka min(O, C) − L, gornja H − max(O, C), a raspon H − L. U laboratoriji hammer ima donju senku bar dvostruko dužu od tela, gornju najviše koliko telo i prethodni pad (tri uzastopno niža zatvaranja). Shooting star ima obrnut odnos senki i prethodni rast. Obojenost tela sama ne menja klasifikaciju. Potvrda u laboratorijskoj vežbi znači da kasnija sveća zatvori iznad maksimuma hammera ili ispod minimuma zvezde. Zatvaranje preko suprotnog ekstrema poništava tu hipotezu.',
      'Bullish engulfing nastaje kada rastuće telo potpuno obuhvati prethodno padajuće telo. Bearish engulfing je njegov odraz. Doji ovde znači da telo zauzima najviše 10% raspona. Engulfing i doji se beleže prema obliku. Prethodni trend, lokacija i kasnija potvrda ostaju deo tumačenja.'
    ], 'Uporedi prva dva scenarija. Podaci su jednaki do završetka hammera. Zapiši isti plan na obe putanje, pa otkrij kada padajući scenario poništava hipotezu.', 'Potvrda sveće i promena tržišne strukture imaju različite pragove. Prelazak preko maksimuma jednog hammera sam po sebi ostavlja otvoreno pitanje prethodnog nižeg vrha.', [
      q('Šta možeš znati na zatvaranju hammera?', ['Da sledeća sveća raste','OHLC, oblik i dotadašnji kontekst','Da je formirano više dno'], 1, 'Naredna sveća i njeno zatvaranje postaju poznati tek u replay-u.')
    ], {marketLab:true}),
    s('Kako čitati indikatore tokom promene smera', [
      'SMA je aritmetička sredina poslednjih N zatvaranja. EMA se ažurira kao α × Cₜ + (1 − α) × EMAₜ₋₁, gde je α = 2/(N + 1). Pri oporavku cena često prelazi brži prosek pre sporijeg. Takav redosled je moguć zbog različitog izglađivanja. Presek proseka može znatno kasniti i da se ponavlja u bočnom kretanju.',
      'MACD = EMA(12) − EMA(26), signal = EMA(9) MACD-a, histogram = MACD − signal. Tokom pada histogram može postati manje negativan dok MACD još ostaje ispod nule. Negativan MACD znači EMA(12) < EMA(26). Rast histograma znači da se razlika između MACD-a i signalne linije povećava. Proveri na grafikonu da li je histogram prešao nulu pre samog MACD-a.',
      'RSI = 100 − 100/(1 + RS), gde je RS odnos izglađenih pozitivnih promena i apsolutnih negativnih promena zatvaranja. Koristimo Wilderovo izglađivanje α = 1/N. Inicijalizacija je kao u svesci sa termina 11, počevši od prve promene. RSI(2) je osetljiviji od RSI(14). U padu razlikuj nivo ispod 30, povratak iznad 30 i prelazak 50. RSI može ostati ispod 30 kroz više sveća. Ako cena pravi niže dno uz više dno RSI-ja, to je kandidat za divergenciju. Za test odredi kako se oba dna uparuju i kada postaju poznata.',
      'Bolindžerove trake su SMA(N) ± k × standardna devijacija uzorka zatvaranja u istom prozoru. U laboratoriji su N = 20 i k = 2. Cena ispod donje trake može označiti ekstrem u odnosu na prozor ili nastavak snažnog pada. Povratak unutar trake i dosezanje srednje linije su dva različita događaja. Procenat proboja izračunaj na podacima. Granice iz normalne raspodele ovde nemaju automatsko važenje.',
      'ATR meri raspon i jaz prema prethodnom zatvaranju. TR = max(H − L, |H − Cₜ₋₁|, |L − Cₜ₋₁|), a ATR(14) izglađuje TR sa α = 1/14 nakon početnog proseka 14 raspona. Relativni obim RVOL = Vₜ / prosečan V prethodnih 20 sveća. ATR pruža meru veličine kretanja, a RVOL meru aktivnosti. Smer i potvrdu čitaj preko cene.'
    ], 'Ako je MACD −2, a signal −2,4, histogram iznosi +0,4. Brzi EMA je i dalje ispod sporog, dok je MACD već iznad signalne linije. Ako je RVOL 1,6, obim je 60% viši od prethodnog proseka.', 'RSI, MACD, proseci i trake svi koriste istu seriju zatvaranja. Njihova saglasnost često odražava zajednički ulaz. Razdvoji kontekst cene, zamah, volatilnost i obim kad obrazlažeš signal.', [
      q('Histogram je pozitivan, a MACD još negativan. Šta je tačno?', ['EMA(12) je iznad EMA(26)','MACD je iznad signalne linije, a EMA(12) ispod EMA(26)','Cena je sigurno iznad SMA(200)'],1,'Histogram i MACD imaju različite referentne nivoe.')
    ], {sourceVisuals:true}),
    s('Pretvori ideju u pravilo i testiraj je', [
      'Trend strategija prati stanje MACD > signal ili presek brzog i sporog proseka. Strategija povratka ka proseku postavlja uslov ulaza i uslov izlaza, a između njih pamti poziciju. RSI može uvesti poziciju posle pada ispod praga i zatvoriti je iznad 50. Kod traka ulaz može biti zatvaranje ispod donje trake, a izlaz zatvaranje iznad SMA(20). RSI(2) sa SMA(200) spaja kratkoročni pad s dugoročnim filterom, kao na terminu 11.',
      'Signal koristi zatvorenu sveću t. Izvršenje se modelira na otvaranju t+1. U ponudi su dugu pozicija i gotovina. Procenat troška se naplaćuje pri svakoj promeni pozicije. U prozoru za procenu obe serije kreću od 100, a buy-and-hold kupuje na prvom otvaranju. Otvorene pozicije na kraju vrednujemo po poslednjem zatvaranju, bez prinudne prodaje. Najveći pad merimo po zatvaranjima, a udeo u tržištu po sesijama u kojima je pozicija otvorena nakon otvaranja.',
      'Na terminu 12 parametre biramo na ranijem periodu i zatim zamrzavamo pravila. Ovde razvojni i test prozor koriste različite delove iste serije sa zajedničkom istorijom indikatora. Evaluacija u oba počinje iz gotovine uz moguć nalog formiran na prethodnom zatvaranju. Uporedi prinos, najveći pad i broj naloga. Manji broj naloga ili dana u tržištu može objasniti razliku. Ako promeniš parametre nakon otkrivanja testa, taj prozor učestvuje u izboru i za nezavisnu proveru potreban je novi period.'
    ], 'Na razvoju uporedi MACD i Bolindžerove trake. Izaberi jedno pravilo, zamrzni parametre i otkrij test. Potom povećaj trošak u novom eksperimentu i objasni koje pravilo trpi veći efekat i zašto.', 'Ovo su namerno konstruisani OHLCV scenariji za učenje. Njihovi prinosi i učestalost obrazaca ne procenjuju ponašanje stvarnih akcija. Za empirijsku proveru primeni ista pravila na više istorijskih instrumenata, uz dosledne korekcije OHLC podataka za korporativne događaje.', [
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
    bolindzer:['bolindzer.png','Bolindžerove trake','Donja, srednja i gornja traka na grafikonu cene']
  };
  if (!figures[kind]) return Object.keys(figures).map(renderTechnicalVisuals).join('');
  const [file,title,description]=figures[kind];
  return `<details class="ta-source"><summary>${title} iz materijala sa vežbi</summary>
    <figure><img loading="lazy" src="tehnicka/${file}" alt="${description}"><figcaption>${title} iz materijala sa vežbi DOS, termin 11</figcaption></figure>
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
      <label><input type="checkbox" data-market="bands" checked> Bolindžerove trake</label>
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
      <button type="button" class="cta" data-step="1">Otkrij sledeću</button>
      <button type="button" class="secondary" data-step="0">Vrati na signal</button>
    </div>
    <label class="ta-time">Sesija <output data-market="day"></output><input type="range" data-market="time" min="207" max="252" value="220"></label>
    <div class="ta-fields">
      <label>Moja hipoteza<select data-market="guess"><option value="">Izaberi pre sledeće sveće</option><option value="up">Potvrda nagore</option><option value="down">Potvrda nadole</option><option value="flat">Bez potvrde u zadatom roku</option></select></label>
    </div>
    <p class="ta-feedback" data-market="feedback" role="status"></p>
    <div class="ta-readout" data-market="readout"></div>
  </div>`;
}

function taPlot(canvas,height,draw) {
  const width = canvas.clientWidth;
  if (!width) return;
  const ratio = window.devicePixelRatio || 1;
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
      settings.bands?'Sive · Bolindžer':null,settings.ema?'Narandžasta i ljubičasta · EMA 12 / 26':null,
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
  macd:{label:'MACD · praćenje trenda', description:'Ulaz uz MACD iznad signala. Izlaz kada se MACD vrati na signal ili ispod njega.'},
  ma:{label:'SMA 5 / 20 · praćenje trenda', description:'Ulaz uz SMA(5) iznad SMA(20). Izlaz kada se vrati na SMA(20) ili ispod njega.'},
  rsi:{label:'RSI(14) · povratak ka proseku', description:'Ulaz kad RSI(14) padne ispod praga ulaza. Izlaz kad RSI(14) poraste preko praga izlaza.'},
  bands:{label:'Bolindžerove trake · povratak ka proseku', description:'Ulaz kad cena zatvori ispod donje trake SMA(20) − k × s. Izlaz uz zatvaranje iznad SMA(20).'},
  rsi2:{label:'RSI(2) · kratkoročni pad', description:'Ulaz kad RSI(2) padne ispod praga. Izlaz uz zatvaranje iznad SMA(5). Početno je uključen trend filter SMA(200).'},
  candle:{label:'Sveće · hammer ili engulfing uz potvrdu', description:'Ulaz kad sledeća sveća posle hammera ili bullish engulfing formacije zatvori iznad maksimuma formacije. Izlaz na zatvaranju ispod njenog minimuma ili iznad SMA(20).'}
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
      <label data-option="threshold">RSI prag ulaza<input data-strategy="threshold" type="number" min="1" max="49" step="1" value="30"></label>
      <label data-option="exit">RSI prag izlaza<input data-strategy="exit" type="number" min="50" max="99" step="1" value="50"></label>
      <label data-option="width">Širina trake k<input data-strategy="width" type="number" min="0.5" max="4" step="0.1" value="2"></label>
      <label>Trošak po nalogu · bazni poeni<input data-strategy="cost" type="number" min="0" max="300" step="1" value="10"></label>
    </div>
    <fieldset class="ta-toggles"><legend>Filteri za ulaz</legend>
      <label><input type="checkbox" data-strategy="trend"> Zatvaranje iznad SMA(200)</label>
      <label><input type="checkbox" data-strategy="volume"> RVOL ≥ 1,2</label>
    </fieldset>
    <div class="ta-controls">
      <button type="button" class="cta" data-strategy="lock">Zamrzni parametre i otkrij test</button>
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
    return Math.min(Number(e.max),Math.max(Number(e.min),Number.isFinite(e.valueAsNumber)?e.valueAsNumber:fallback));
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
      ? 'Isti parametri važe na razvoju i testu. Ako ponovo koristiš ovaj test za izbor parametara, tretiraj ga kao razvojni.'
      : 'Test period je sakriven. U razvoju možeš menjati pravilo, pragove, filtere i trošak. 10 baznih poena = 0,10% po nalogu.';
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
