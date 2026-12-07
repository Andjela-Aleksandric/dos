const pyLabs = {
  2:{
    title:'Prinos, volatilnost i pokretni prozor',
    question:'Dve akcije imaju sličan prosečan dnevni prinos, ali da li su slične i oscilacije njihovih cena?',
    theory:[
      'Polazimo od dve serije cena zatvaranja. Dnevni prinos je odnos današnje i prethodne cene umanjen za jedan, a ako vas zanima koliko je početnih 100 jedinica vredelo na kraju perioda, potrebno je pomnožiti faktore 1 + r. Aritmetička sredina dnevnih prinosa odgovara na drugo pitanje, odnosno kolika je bila prosečna dnevna promena.',
      'Volatilnost merimo standardnom devijacijom uzorka, a pokretni prozor ponavlja taj račun iz dana u dan. Prozor od pet sesija brzo reaguje kada u njega uđe veliki skok, ali se jednako brzo menja i kada taj skok iz njega ispadne. Za prvi prinos i prve nepotpune prozore nema dovoljno podataka, pa te vrednosti ostaju prazne.'
    ],
    steps:'Počnite sa prozorom od pet sesija, pronađite na grafikonu mesto sa najvećim razmakom između krivih, a zatim povećajte prozor na deset. Potom promenite scenario i objasnite šta se promenilo u ukupnom prinosu, a šta u volatilnosti.',
    controls:[['scenario','Serija A',[[0,'Oporavak'],[1,'Nastavak pada'],[2,'Zaokret naniže']]],['window','Pokretni prozor',[3,5,10,15],5],['view','Grafikon',[['vol','Pokretna volatilnost'],['corr','Pokretna korelacija prinosa'],['growth','Vrednost početnih 100']]]],
  },
  3:{
    title:'Očistimo seriju pre bilo kakvog zaključka',
    question:'Ako poslednja cena u test periodu premaši sve cene sa treninga, gde će se naći posle min-max skaliranja?',
    theory:[
      'Iz serije smo namerno uklonili pet zatvaranja. Popunjavanje prethodnom cenom koristi vrednost koja je na dan praznine već bila poznata, dok linearna interpolacija zahteva i levu i desnu poznatu cenu. Na istorijskom grafikonu interpolacija daje lep, gladak prelaz, ali desna cena stiže tek kasnije, pa bi njena upotreba u signalu značila korišćenje budućnosti.',
      'Kod min-max skaliranja minimum i maksimum računamo isključivo na ranijem periodu, a istu formulu potom primenjujemo i na test. Ako test zabeleži novi maksimum, skalirana vrednost može biti veća od 1, što jasno pokazuje da je nova cena izašla iz raspona na kome je transformacija podešena.'
    ],
    steps:'Prebacite način popunjavanja sa prethodne cene na interpolaciju, pa u tabeli pronađite jednu popunjenu sesiju i kolonu koja pokazuje kada je vrednost postala poznata. Zatim pomerite granicu trening perioda i pratite kako se menjaju raspon i vrednosti u testu.',
    controls:[['fill','Popunjavanje',[['ffill','Prethodna poznata cena'],['linear','Linearna interpolacija']]],['split','Broj sesija na treningu',[14,18,22,26],18],['scale','Transformacija',[['minmax','Min-max'],['z','Standardizacija (z-score)']]]],
  },
  4:{
    title:'Da li se cena oporavlja posle većeg pada?',
    question:'Prag zadajemo unapred. Šta ostaje od ideje o oporavku kada promenimo prag ili uračunamo trošak?',
    theory:[
      'Najpre proveravamo samu hipotezu tako što izdvajamo dane u kojima je zatvaranje palo više od zadatog praga i računamo prosečan prinos naredne sesije. Signal i ishod u tabeli imaju odvojene kolone, jer ih ne saznajemo u isto vreme. Prosečan ishod uvek čitajte zajedno sa brojem signala, jer jedan ili dva slučaja lako mogu promeniti zaključak.',
      'Zatim hipotezu pretvaramo u pravilo po kome signal izračunat na zatvaranju t otvara poziciju na otvaranju t + 1. U ovoj vežbi poziciju držimo do sledećeg otvaranja, a pri uzastopnim signalima ostajemo u poziciji, pri čemu se trošak naplaćuje pri svakom ulasku i izlasku. Na kraju perioda otvorenu poziciju vrednujemo bez prinudne prodaje, čime razdvajamo pitanje prosečnog ishoda signala od pitanja koliko bi vredela strategija zasnovana na njemu.'
    ],
    steps:'Smanjite prag sa 2% na 1% i pre pokretanja procenite da li će broj signala porasti. Zatim izaberite scenario nastavka pada i objasnite zašto isti signal može dati suprotan ishod.',
    controls:[['scenario','Scenario',[[0,'Oporavak'],[1,'Nastavak pada'],[3,'Bočni raspon']]],['threshold','Pad veći od',[0.5,1,1.5,2,3],1],['fee','Trošak po nalogu · bp',[0,5,10,25],10]],
  },
  11:{
    title:'Isti podaci, četiri Python strategije',
    question:'Kada je RSI nekoliko dana zaredom ispod praga, koliko naloga zaista šaljemo?',
    theory:[
      'Razdvajamo uslov za ulaz, uslov za izlaz i stanje pozicije. U poziciju ulazimo kada je RSI(2) ispod praga, a ako je uključen filter trenda, zatvaranje mora biti i iznad SMA(200). Izlazimo kada zatvaranje pređe SMA(5), dok u međuvremenu zadržavamo prethodnu poziciju, što je upravo ideja funkcije drzi.',
      'Signal računamo na osnovu završene sveće, a pomeranjem za jednu sesiju dobijamo poziciju na narednom otvaranju. U testu merimo ukupan neto prinos, najveći pad od prethodnog vrha i broj promena pozicije. U tabeli pronađite mesta na kojima je uslov ulaza ponovo ispunjen, a broj naloga ipak ostaje isti, jer je pozicija već otvorena.'
    ],
    steps:'Uporedite sva četiri pravila pri istom scenariju i trošku, izaberite strategiju za detaljan grafikon i pregled izvršenja, a zatim promenite tržišni režim i proverite da li se menja redosled pravila.',
    controls:[
      ['scenario','Scenario',[[0,'Oporavak'],[1,'Nastavak pada'],[2,'Zaokret naniže'],[3,'Bočni raspon']]],
      ['rule','Detaljan prikaz',[['rsi','RSI(2)'],['sma','Presek SMA'],['macd','MACD'],['bands','Bollinger trake']]],
      ['threshold','RSI prag ulaza',[5,10,15,25],10],
      ['trend','RSI filter trenda',[['on','Iznad SMA(200)'],['off','Isključen']]],
      ['fast','Kraći SMA',[5,10,15],10],['slow','Duži SMA',[20,30,50],30],
      ['window','Prozor Bollinger traka',[10,15,20,30],20],['band','Širina Bollinger traka (k)',[1,1.5,2,2.5],2],
      ['fee','Trošak po nalogu · bp',[0,5,10,25],10]
    ],
  },
  12:{
    title:'Pretraga po mreži i pošten test',
    question:'Koji prozor i koja širina traka daju najbolji Šarpov koeficijent na ranijim podacima?',
    theory:[
      'Menjamo dva parametra Bollinger traka, broj sesija u prozoru i koeficijent k. Za svaku kombinaciju simuliramo pravilo i računamo Šarpov koeficijent nakon troškova, pri čemu bezrizičnu stopu u ovom primeru postavljamo na nulu, a dnevni količnik sredine i standardne devijacije anualizujemo množenjem sa √252.',
      'Cene pre početka testa smemo koristiti za računanje prozora, jer su u tom trenutku već poznate, ali poslednji interval treninga mora se završiti pre otvaranja kojim počinje test. Parametre biramo isključivo na treningu, zamrzavamo najbolju kombinaciju i tek tada merimo rezultat na testu. Obratite pažnju i na susedne ćelije mreže, jer slične ocene oko maksimuma ukazuju na stabilan izbor, dok jedan usamljen vrh ukazuje na slučajnost.'
    ],
    steps:'Pokrenite pretragu i pronađite najbolju kombinaciju i dve susedne, zapišite šta očekujete na testu, a zatim ga otkrijte. Svaka promena postavki predstavlja novi eksperiment, a ako ste isti test već videli, za novu nezavisnu proveru potreban vam je kasniji period.',
    controls:[['scenario','Scenario',[[0,'Oporavak'],[1,'Nastavak pada'],[2,'Zaokret naniže'],[3,'Bočni raspon']]],['fee','Trošak po nalogu · bp',[0,5,10,25],10]],
  }
};

const pyWindows=[10,15,20,30];
const pyWidths=[1,1.5,2,2.5];
const pyRuleNames={rsi:'RSI(2)',sma:'Presek SMA',macd:'MACD',bands:'Bollinger trake'};
const pyWalkBounds=[[285,311],[311,337],[337,364]];
const pyMean=xs=>xs.length?xs.reduce((sum,x)=>sum+x,0)/xs.length:null;
function pyStd(xs) {
  if (xs.length<2) return null;
  const m=pyMean(xs);
  return Math.sqrt(xs.reduce((sum,x)=>sum+(x-m)**2,0)/(xs.length-1));
}
const pyPercent=x=>Number.isFinite(x)?taPercent(x):'-';
const pyRows = (a,b) => marketSeries(a).slice(205,b);
const pyPlotSeries=(name,values)=>({name,values});

function pyCorrelation(a,b) {
  const mA=pyMean(a),mB=pyMean(b),stdA=pyStd(a),stdB=pyStd(b);
  if (!stdA || !stdB) return null;
  const covariance=a.reduce((sum,x,i)=>sum+(x-mA)*(b[i]-mB),0)/(a.length-1);
  return Math.min(1,Math.max(-1,covariance/(stdA*stdB)));
}

function pyStatistics(config) {
  const a=pyRows(config.scenario,243).map(x=>x.c);
  const b=pyRows(3,243).map(x=>x.c);
  const returns=prices=>prices.map((x,i)=>i?x/prices[i-1]-1:null);
  const rollingVolatility=r=>r.map((x,i)=>i>=config.window?pyStd(r.slice(i-config.window+1,i+1)):null);
  const ar=returns(a),br=returns(b);
  const av=rollingVolatility(ar),bv=rollingVolatility(br);
  const corr=ar.map((_,i)=>i>=config.window?pyCorrelation(
    ar.slice(i-config.window+1,i+1),br.slice(i-config.window+1,i+1)):null);
  const views={
    vol:{caption:'Pokretna dnevna volatilnost (%)',series:[
      pyPlotSeries('Serija A',av.map(x=>x===null?null:100*x)),
      pyPlotSeries('Serija B',bv.map(x=>x===null?null:100*x))]},
    corr:{caption:'Pokretna Pearsonova korelacija dnevnih prinosa',series:[pyPlotSeries('Korelacija A i B',corr)]},
    growth:{caption:'Vrednost početnih 100 bez troškova',series:[
      pyPlotSeries('Serija A',a.map(x=>100*x/a[0])),pyPlotSeries('Serija B',b.map(x=>100*x/b[0]))]}
  };
  return {
    labels:['Sesija','Zatvaranje A','Prinos A','Prinos B','Volatilnost A','Volatilnost B','Korelacija'],
    rows:a.map((x,i)=>[i+1,taNum(x),pyPercent(ar[i]),pyPercent(br[i]),pyPercent(av[i]),pyPercent(bv[i]),taNum(corr[i])]),
    metrics:[['Ukupan prinos A',pyPercent(a.at(-1)/a[0]-1)],['Ukupan prinos B',pyPercent(b.at(-1)/b[0]-1)],
      ['Prosečan dnevni prinos A',pyPercent(pyMean(ar.slice(1)))],['Prosečan dnevni prinos B',pyPercent(pyMean(br.slice(1)))],
      ['Volatilnost A · poslednji prozor',pyPercent(av.at(-1))],['Volatilnost B · poslednji prozor',pyPercent(bv.at(-1))],['Korelacija · poslednji prozor',taNum(corr.at(-1))]],
    ...(views[config.view]||views.vol),data:{a,b,av,bv,corr}
  };
}

function pyPreprocess(config) {
  const missing=[3,9,16,23,30];
  const raw=pyRows(0,241).map((r,i)=>missing.includes(i)?null:r.c);
  const knownAt=raw.map((x,i)=>x!==null?i:config.fill==='ffill'?i-1:i+1);
  const filled=raw.map((x,i)=>x??(config.fill==='ffill'?raw[i-1]:(raw[i-1]+raw[i+1])/2));
  const train=filled.slice(0,config.split);
  const low=Math.min(...train),high=Math.max(...train);
  const z=config.scale==='z',avg=pyMean(train),std=pyStd(train);
  const scaled=filled.map(x=>z?(x-avg)/std:(x-low)/(high-low));
  const outside=scaled.slice(config.split).filter(x=>x<0||x>1).length;
  return {
    labels:['Sesija','Skup','Ulazna cena','Posle popunjavanja','Poznato u sesiji',z?'z-score':'Min-max'],
    rows:raw.map((x,i)=>[i+1,i<config.split?'Trening':'Test',taNum(x),taNum(filled[i]),knownAt[i]+1,taNum(scaled[i])]),
    metrics:[['Praznih redova',missing.length],
      ...(z?[['Sredina treninga',taNum(avg)],['Std. dev. treninga',taNum(std)],['Sredina z na testu',taNum(pyMean(scaled.slice(config.split)))]]:
        [['Minimum treninga',taNum(low)],['Maksimum treninga',taNum(high)],['Test izvan [0, 1]',outside]])],
    series:[pyPlotSeries(z?'Standardizovane vrednosti':'Skalirane vrednosti',scaled)], split:config.split,
    caption:z?'Standardizacija · trening i test':'Min-max skaliranje · trening i test', data:{raw}
  };
}

function pyPositions(rows,rule) {
  let state=0;
  return rows.map((row,i)=>{
    const {entry,exit}=rule(row,i);
    if (state && exit) state=0;
    else if (!state && entry) state=1;
    return state;
  });
}

function pyBacktest(rows,decisions,start,end,fee) {
  let position=0,net=100,gross=100,benchmark=100,peak=100,dd=0,orders=0;
  const daily=[],records=[];
  for(let i=start;i<end;i++){
    const applied=decisions[i-1];
    const change=Math.abs(applied-position);
    const underlying=rows[i+1].o/rows[i].o-1;
    const factor=(1+applied*underlying)*(1-change*fee/10000);
    net*=factor;
    gross*=1+applied*underlying;
    benchmark*=(1+underlying)*(i===start?1-fee/10000:1);
    orders+=change;
    position=applied;
    peak=Math.max(peak,net);
    dd=Math.min(dd,net/peak-1);
    daily.push(factor-1);
    records.push({i,applied,change,underlying,net,gross,benchmark});
  }
  const std=pyStd(daily);
  return {records,orders,dd,sharpe:std>0?Math.sqrt(252)*pyMean(daily)/std:null,net,gross,benchmark};
}

function pyStrategyOutput(run,signals,extra) {
  return {
    labels:['Sesija','Signal t − 1','Pozicija na otvaranju','Nalog','Prinos akcije','Neto vrednost'],
    rows:run.records.map(r=>[r.i+1,signals[r.i-1]?'Da':'Ne',r.applied,r.change?'Da':'-',pyPercent(r.underlying),taNum(r.net)]),
    metrics:[['Neto prinos',pyPercent(run.net/100-1)],['Najveći pad',pyPercent(run.dd)],['Kupi i drži',pyPercent(run.benchmark/100-1)],['Nalozi',run.orders],...extra],
    series:[pyPlotSeries('Neto', [100,...run.records.map(x=>x.net)]),pyPlotSeries('Bruto',[100,...run.records.map(x=>x.gross)]),pyPlotSeries('Kupi i drži',[100,...run.records.map(x=>x.benchmark)])],
    caption:'Vrednost portfolija · početnih 100'
  };
}

function pyBandRules(rows,window,k) {
  return rows.map((row,i)=>{
    if (i+1<window) return {entry:false,exit:false};
    const prices=rows.slice(i+1-window,i+1).map(x=>x.c);
    const mid=pyMean(prices);
    return {entry:row.c<mid-k*pyStd(prices),exit:row.c>mid};
  });
}

function pyStrategy(config,term) {
  const rows=marketSeries(config.scenario);
  const start=205,end=299;
  if (term===4) {
    const signals=rows.map((r,i)=>i>0 && r.c/rows[i-1].c-1 < -config.threshold/100);
    const run=pyBacktest(rows,signals.map(Number),start,end,config.fee);
    const observations=run.records.filter(r=>signals[r.i-1]);
    return {...pyStrategyOutput(run,signals,[
      ['Dana sa signalom',observations.length],['Prinos posle signala',pyPercent(pyMean(observations.map(r=>r.underlying)))],
      ['Prosek svih intervala',pyPercent(pyMean(run.records.map(r=>r.underlying)))]
    ]),data:{rows,start,end}};
  }
  const indicators=marketIndicators(rows),closes=rows.map(r=>r.c);
  const rsiSignals=rows.map((r,i)=>{
    const a=indicators[i];
    return a.rsi2!==null && a.rsi2<config.threshold && (config.trend==='off'||(a.sma200!==null&&r.c>a.sma200));
  });
  const bands=pyBandRules(rows,config.window,config.band);
  const decisions={
    rsi:pyPositions(rows,(r,i)=>({entry:rsiSignals[i],exit:indicators[i].sma5!==null&&r.c>indicators[i].sma5})),
    sma:rows.map((_,i)=>Number(i+1>=config.slow
      && pyMean(closes.slice(i+1-config.fast,i+1))>pyMean(closes.slice(i+1-config.slow,i+1)))),
    macd:indicators.map(a=>Number(a.m>a.signal)),
    bands:pyPositions(rows,(_,i)=>bands[i])
  };
  const runs=Object.fromEntries(Object.entries(decisions).map(([key,positions])=>
    [key,pyBacktest(rows,positions,start,end,config.fee)]));
  const rule=config.rule;
  const signals=rule==='rsi'?rsiSignals:rule==='bands'?bands.map(r=>r.entry):decisions[rule].map(Boolean);
  return {
    ...pyStrategyOutput(runs[rule],signals,[['Šarp',taNum(runs[rule].sharpe)]]),
    caption:pyRuleNames[rule]+' · vrednost portfolija · početnih 100',
    comparison:{
      heading:'Poređenje strategija',
      headers:['Pravilo','Neto prinos','Maksimalni pad','Šarp','Nalozi','Izloženost'],
      rows:Object.entries(runs).map(([key,run])=>[
        pyRuleNames[key],pyPercent(run.net/100-1),pyPercent(run.dd),taNum(run.sharpe),run.orders,
        pyPercent(pyMean(run.records.map(record=>record.applied)))
      ])
    },
    runs,data:{rows,start,end}
  };
}

function pyGrid(config,revealed) {
  const rows=marketSeries(config.scenario);
  const start=205,split=285,end=364;
  const rules=pyWindows.flatMap(window=>pyWidths.map(k=>{
    const inputs=pyBandRules(rows,window,k);
    return {window,k,decisions:pyPositions(rows,(_,i)=>inputs[i])};
  }));
  const evaluate=boundary=>rules.map(rule=>{
    const training=pyBacktest(rows,rule.decisions,start,boundary-1,config.fee);
    return {...rule,score:training.sharpe,training};
  });
  const winner=candidates=>candidates.filter(r=>r.score!==null).sort((a,b)=>b.score-a.score)[0];
  const fixed=rules.find(rule=>rule.window===20&&rule.k===2);
  const candidates=evaluate(split);
  const best=winner(candidates);
  const test=best&&revealed?pyBacktest(rows,best.decisions,split,end,config.fee):null;
  const folds=revealed?pyWalkBounds.map(([left,right])=>{
    const picked=winner(evaluate(left));
    const run=picked?pyBacktest(rows,picked.decisions,left,right,config.fee):null;
    const baseline=pyBacktest(rows,fixed.decisions,left,right,config.fee);
    return {left,right,picked,run,baseline};
  }):[];
  const metrics=best?[
    ['Izabrani prozor',best.window],['Izabrani k',taNum(best.k)],['Šarp · trening',taNum(best.score)],
    ...(test?[['Šarp · test',taNum(test.sharpe)],['Neto prinos · test',pyPercent(test.net/100-1)],['Najveći pad · test',pyPercent(test.dd)]]:[])
  ]:[['Kombinacije sa definisanim skorom',0]];
  const comparison=folds.length?{
    heading:'Walk-forward · provera kroz tri uzastopna perioda',
    note:'Trening period se proširuje pre svakog testa, a svaki red predstavlja zaseban eksperiment sa početnih 100, ulaznim troškom ako postoji otvorena pozicija i vrednovanjem na završnom otvaranju. Rezultat uporedite sa fiksnim pravilom N = 20 i k = 2 u istom periodu.',
    headers:['Trening do otvaranja','Test od i do otvaranja','Prozor','k','Šarp na testu','Neto prinos','Fiksno N = 20, k = 2','Nalozi'],
    rows:folds.map(({left,right,picked,run,baseline})=>[
      left,(left+1)+' do '+(right+1),picked?.window??'-',taNum(picked?.k),taNum(run?.sharpe),
      run?pyPercent(run.net/100-1):'-',pyPercent(baseline.net/100-1),run?.orders??'-'
    ])
  }:null;
  return {metrics,candidates,best,test,folds,comparison,data:{rows,start,end,split},
    labels:['Prozor',...pyWidths.map(k=>'k = '+num(k))],
    rows:pyWindows.map(w=>[w,...candidates.filter(c=>c.window===w).map(c=>taNum(c.score))]),
    series:test?[pyPlotSeries('Strategija · test',[100,...test.records.map(r=>r.net)]),pyPlotSeries('Kupi i drži · test',[100,...test.records.map(r=>r.benchmark)])]:
      best?[pyPlotSeries('Izabrana strategija · trening',[100,...best.training.records.map(r=>r.net)])]:[],
    caption:test?'Vrednost portfolija na testu · početnih 100':'Vrednost na treningu · početnih 100'};
}

const pyBacktestCode=`def backtest(podaci, odluka, pocetak, kraj, trosak_bp):
    # Signal se zna na zatvaranju t. Pozicija vazi od otvaranja t + 1.
    pozicija = odluka.shift(1, fill_value=0).iloc[pocetak:kraj]
    akcija = (podaci.Open.shift(-1) / podaci.Open - 1).iloc[pocetak:kraj]
    promena = pozicija.diff().abs().fillna(pozicija)
    bruto = pozicija * akcija
    neto = (1 + bruto) * (1 - promena * trosak_bp / 10_000) - 1
    vrednost = 100 * (1 + neto).cumprod()
    vrh = vrednost.cummax().clip(lower=100)
    benchmark = 100 * (1 - trosak_bp / 10_000) * (1 + akcija).cumprod()
    rezultat = pd.DataFrame({
        "akcija": akcija,
        "pozicija": pozicija,
        "nalog": promena,
        "bruto": bruto,
        "neto": neto,
        "vrednost": vrednost,
        "pad": vrednost / vrh - 1,
        "kupi_i_drzi": benchmark,
    })
    rezultat.index = rezultat.index + 1  # Broj sesije u tabeli
    return rezultat

def metrike(rezultat):
    r = rezultat.neto
    sigma = r.std(ddof=1)
    return {
        "neto_prinos": rezultat.vrednost.iloc[-1] / 100 - 1,
        "maksimalni_pad": rezultat["pad"].min(),
        "nalozi": int(rezultat.nalog.sum()),
        "kupi_i_drzi": rezultat.kupi_i_drzi.iloc[-1] / 100 - 1,
        "sharpe": np.sqrt(252) * r.mean() / sigma if sigma > 0 else np.nan,
    }`;

const pyHoldCode=`def drzi(ulaz, izlaz):
    stanje = 0
    stanja = []
    for kupi, prodaj in zip(ulaz, izlaz):
        if stanje and prodaj:
            stanje = 0
        elif not stanje and kupi:
            stanje = 1
        stanja.append(stanje)
    return pd.Series(stanja, index=ulaz.index)`;

function pyList(name,values) {
  const lines=[];
  for(let i=0;i<values.length;i+=12) lines.push('    '+values.slice(i,i+12).map(x=>x===null?'None':String(x)).join(', ')+',');
  return name+' = [\n'+lines.join('\n')+'\n]';
}

function pyNotebook(term,config,result,revealed) {
  const header='import numpy as np\nimport pandas as pd\n';
  const {data}=result;
  if (term===2) {
    return `${header}
${pyList('a',data.a)}
${pyList('b',data.b)}
prozor = ${config.window}
cene = pd.DataFrame({"A": a, "B": b}, index=range(1, len(a) + 1))
prinosi = cene.pct_change(fill_method=None)
volatilnost = prinosi.rolling(prozor).std(ddof=1)
korelacija = prinosi.A.rolling(prozor).corr(prinosi.B)
indeksirano = cene / cene.iloc[0] * 100
ukupno = (1 + prinosi).prod() - 1
print("Ukupni prinosi:")
print(ukupno)
print(pd.concat({"cene": cene, "prinos": prinosi, "volatilnost": volatilnost,
                 "korelacija": korelacija, "vrednost_100": indeksirano}, axis=1))
`;
  }
  if (term===3) {
    return `${header}
${pyList('cene',data.raw)}
podela = ${config.split}
sirovo = pd.Series(cene, index=range(1, len(cene) + 1), dtype=float)
popunjeno = sirovo.${config.fill==='ffill'?'ffill()':'interpolate(method="linear", limit_area="inside")'}
trening = popunjeno.iloc[:podela]
${config.scale==='z'?`sredina = trening.mean()
sigma = trening.std(ddof=1)
skalirano = (popunjeno - sredina) / sigma
print("Sredina i standardna devijacija treninga:", sredina, sigma)
print("Sredina z na testu:", skalirano.iloc[podela:].mean())`:`minimum, maksimum = trening.min(), trening.max()
skalirano = (popunjeno - minimum) / (maksimum - minimum)
test = skalirano.iloc[podela:]
print("Opseg treninga:", minimum, maksimum)
print("Test izvan [0, 1]:", int(((test < 0) | (test > 1)).sum()))`}
print(pd.DataFrame({"ulaz": sirovo, "popunjeno": popunjeno, "skalirano": skalirano}))
`;
  }
  const datasets=`${pyList('otvaranje',data.rows.map(r=>r.o))}
${pyList('zatvaranje',data.rows.map(r=>r.c))}
podaci = pd.DataFrame({"Open": otvaranje, "Close": zatvaranje})
trosak_bp = ${config.fee}
`;
  if (term===4) {
    return `${header}
${datasets}
${pyBacktestCode}

prag = -${config.threshold} / 100
signal = podaci.Close.pct_change(fill_method=None).lt(prag)
rezultat = backtest(podaci, signal.astype(int), ${data.start}, ${data.end}, trosak_bp)
posle_signala = rezultat.loc[rezultat.pozicija.eq(1), "akcija"]
print("Broj signala i prosecan prinos posle signala:", len(posle_signala), posle_signala.mean())
print("Prosek svih intervala:", rezultat.akcija.mean())
print(metrike(rezultat))
print(rezultat)
`;
  }
  if (term===11) {
    return `${header}
${datasets}
${pyHoldCode}

${pyBacktestCode}

cene = podaci.Close
promena = cene.diff()
rast = promena.clip(lower=0).ewm(alpha=1 / 2, adjust=False).mean()
pad = (-promena.clip(upper=0)).ewm(alpha=1 / 2, adjust=False).mean()
rsi = (100 - 100 / (1 + rast / pad)).mask(rast.eq(0) & pad.eq(0), 50)
rsi_ulaz = rsi.lt(${config.threshold})
if ${config.trend==='on'?'True':'False'}:
    rsi_ulaz = rsi_ulaz & cene.gt(cene.rolling(200).mean())

sma = cene.rolling(${config.fast}).mean().gt(cene.rolling(${config.slow}).mean())
macd = cene.ewm(span=12, adjust=False).mean() - cene.ewm(span=26, adjust=False).mean()
# Nagoveštaj: oblik je isti kao kod dva eksponencijalna proseka u redu iznad, samo što se prosek od 9 dana računa nad serijom macd
signal = ____  # TODO(ti): signalna linija je eksponencijalni prosek MACD linije od 9 dana
sredina = cene.rolling(${config.window}).mean()
s = cene.rolling(${config.window}).std(ddof=1)
odluke = {
    "rsi": drzi(rsi_ulaz, cene.gt(cene.rolling(5).mean())),
    "sma": sma.astype(int),
    "macd": macd.gt(signal).astype(int),
    "bands": drzi(cene.lt(sredina - ${config.band} * s), cene.gt(sredina)),
}
rezultati = {
    ime: backtest(podaci, odluka, ${data.start}, ${data.end}, trosak_bp)
    for ime, odluka in odluke.items()
}
poredjenje = pd.DataFrame({
    ime: {**metrike(r), "izlozenost": r.pozicija.mean()} for ime, r in rezultati.items()
}).T
print(poredjenje)
rezultat = rezultati["${config.rule}"]
print(rezultat)
`;
  }
  return `${header}
${datasets}
${pyHoldCode}

${pyBacktestCode}

def odluka_trake(cena, prozor, k):
    sredina = cena.rolling(prozor).mean()
    s = cena.rolling(prozor).std(ddof=1)
    ulaz = cena.lt(sredina - k * s)
    izlaz = cena.gt(sredina)
    return drzi(ulaz, izlaz)

odluke = {
    (prozor, k): odluka_trake(podaci.Close, prozor, k)
    for prozor in ${JSON.stringify(pyWindows)}
    for k in ${JSON.stringify(pyWidths)}
}

def rangiraj(granica):
    redovi = []
    for (prozor, k), odluka in odluke.items():
        trening = backtest(podaci, odluka, ${data.start}, granica - 1, trosak_bp)
        redovi.append((prozor, k, metrike(trening)["sharpe"]))
    mreza = pd.DataFrame(redovi, columns=["prozor", "k", "sharpe_trening"])
    rang = mreza.dropna().sort_values("sharpe_trening", ascending=False, kind="stable")
    return mreza, rang

mreza, rang = rangiraj(${data.split})
print(mreza.pivot(index="prozor", columns="k", values="sharpe_trening"))
if not rang.empty:
    najbolji = rang.iloc[0]
    print("Izabrano na treningu:", najbolji.to_dict())
    if ${revealed?'True':'False'}:
        parametri = (int(najbolji.prozor), najbolji.k)
        test = backtest(podaci, odluke[parametri], ${data.split}, ${data.end}, trosak_bp)
        print("Izdvojeni test:", metrike(test))
if ${revealed?'True':'False'}:
    walk_forward = []
    for pocetak, kraj in ${JSON.stringify(pyWalkBounds)}:
        _, rang = rangiraj(pocetak)
        fiksno = backtest(podaci, odluke[(20, 2)], pocetak, kraj, trosak_bp)
        red = {
            "test_od": pocetak + 1, "do_otvaranja": kraj + 1,
            "fiksno_20_2": metrike(fiksno)["neto_prinos"],
        }
        if not rang.empty:
            izabrano = rang.iloc[0]
            parametri = (int(izabrano.prozor), izabrano.k)
            test_prozora = backtest(podaci, odluke[parametri], pocetak, kraj, trosak_bp)
            red.update({"prozor": parametri[0], "k": parametri[1], **metrike(test_prozora)})
        walk_forward.append(red)
    print(pd.DataFrame(walk_forward))
`;
}

function renderPythonLab(term) {
  const lab=pyLabs[term];
  if (!lab) return '';
  const fields=lab.controls.map(([key,label,values,initial])=>`
    <label>${label}<select data-py-control="${key}">${values.map(option=>{
      const [value,name]=Array.isArray(option)?option:[option,option];
      return `<option value="${value}" ${initial===value?'selected':''}>${name}</option>`;
    }).join('')}</select></label>`).join('');
  return `<section class="py-workshop jump-target" id="python-lab-${term}" tabindex="-1">
    <header class="py-lab-intro"><h3>${lab.title}</h3><p class="py-question">${lab.question}</p>
      ${lab.theory.map(p=>`<p>${p}</p>`).join('')}
    </header>
    <div class="py-work-area">
      <h4>Isprobajte na podacima</h4>
      <p>${lab.steps}</p>
      <p class="micro">Simulirane dnevne serije za poređenje postupaka.</p>
      <div class="ta-fields py-controls${term===11?' py-controls-comparison':''}">${fields}</div>
      ${term===12?`<div class="ta-controls">
        <button type="button" class="cta" data-py-reveal>Zamrznite izbor i prikažite test</button>
        <button type="button" class="secondary" data-py-reset hidden>Novi eksperiment</button>
      </div><p class="micro" data-py-lock></p>`:''}
      <dl class="py-metrics" data-py-metrics></dl>
      <div data-py-comparison hidden></div>
      <figure class="py-figure" data-py-figure>
        <figcaption data-py-caption></figcaption>
        <canvas class="ta-canvas" aria-label="Grafikon rezultata simulacije"></canvas>
        <div class="py-legend" data-py-legend></div>
      </figure>
      <details class="py-details" ${term===12?'open':''}><summary>${term===12?'Mreža parametara · Šarp na treningu':'Pogledajte redove tabele'}</summary>
        <label class="py-row-control" data-py-row-control hidden>Prvi red prikaza
          <input type="range" min="0" max="0" value="0" data-py-row>
        </label>
        <div data-py-table></div>
        ${term===12?'<p class="micro">Prazna ocena znači da Šarp nije definisan, na primer zbog nulte volatilnosti prinosa na treningu.</p>':''}
      </details>
    </div>
    <details class="py-details"><summary>Python kod za Jupyter</summary>
      <p>Preuzmite kod sa trenutno izabranim vrednostima i pokrenite ga u Jupyteru uz NumPy i pandas. U pregledaču se izračunava isti primer.</p>
      <a class="secondary" data-py-download download="dos-termin-${term}.py">Preuzmite .py</a>
      <pre class="dos-code py-code"><code data-py-code></code></pre>
    </details>
  </section>`;
}

function drawPythonLab(canvas,result) {
  const colors=['#126452','#934f2f','#315e8b'];
  const values=result.series.flatMap(s=>s.values).filter(Number.isFinite);
  if (!values.length) return;
  const min=Math.min(...values),max=Math.max(...values),margin=Math.max((max-min)*0.1,0.05);
  taPlot(canvas,185,(ctx,width)=>{
    const left=44,right=width-12;
    const n=result.series[0].values.length;
    const x=i=>left+i/(n-1)*(right-left);
    const y=taAxis(ctx,left,right,15,154,min-margin,max+margin);
    result.series.forEach((s,i)=>taLine(ctx,s.values,x,y,colors[i],i===1?[5,3]:[]));
    if (result.split) taLine(ctx,[15,154],()=>x(result.split-0.5),value=>value,'#877649',[3,3]);
    ctx.fillStyle='#405e52';
    ctx.textAlign='center';
    const ticks=[0,Math.floor((n-1)/2),n-1];
    const off=(result.caption.includes('portfolija')||result.caption.startsWith('Vrednost na treningu')?0:1);
    ticks.forEach(i=>ctx.fillText(String(i+off),x(i),172));
    if (window.chartHover) chartHover(canvas,{n,xAt:x,left,right,top:15,bottom:154,
      title:i=>'Sesija '+(i+off)+(result.split&&i>=result.split?' · test':''),
      rows:i=>result.series.map((s,k)=>({label:s.name||s.label||('Serija '+(k+1)),value:s.values[i],color:colors[k]})),
      points:i=>result.series.map((s,k)=>({x:x(i),y:y(s.values[i]),color:colors[k]}))});
  });
}

function bindPythonLab(term) {
  const lab=pyLabs[term];
  if (!lab) return null;
  const root=byId('python-lab-'+term);
  const select=name=>root.querySelector('[data-py-'+name+']');
  const inputs=[...root.querySelectorAll('[data-py-control]')];
  const canvas=root.querySelector('canvas');
  let result, revealed=false, bytesUrl;
  function updateTable() {
    const control=select('row');
    const start=Number(control.value);
    const visible=result.rows.slice(start,start+9);
    const [headers,body]=[result.labels,visible];
    select('table').innerHTML=renderTable({headers,rows:body},term===12?'Šarp na treningu po kombinaciji parametara':'Proračun po sesijama');
    if (result.best) {
      const row=Math.floor(result.candidates.indexOf(result.best)/pyWidths.length);
      const col=pyWidths.indexOf(result.best.k);
      const cell=select('table').querySelectorAll('tbody tr')[row]?.querySelectorAll('td')[col];
      if (cell) {
        cell.classList.add('py-grid-best');
        cell.setAttribute('aria-label','Najbolji Šarp na treningu: '+cell.textContent);
      }
    }
  }
  function update() {
    const config=Object.fromEntries(inputs.map(el=>[el.dataset.pyControl,Number.isFinite(Number(el.value))?Number(el.value):el.value]));
    result=term===2?pyStatistics(config):term===3?pyPreprocess(config):term===12?pyGrid(config,revealed):pyStrategy(config,term);
    inputs.forEach(el=>{el.disabled=revealed;});
    if (term===12) {
      select('reveal').hidden=revealed;
      select('reveal').disabled=!result.best;
      select('reset').hidden=!revealed;
      select('lock').textContent=revealed?'Parametri su zamrznuti. Mreža prikazuje rezultate na treningu, a ispod nje su izdvojeni test i tri walk-forward prozora.':'Najpre pročitajte mrežu rezultata na treningu. Test počinje od sesije 286 i prikazuje se tek nakon izbora parametara.';
    }
    const comparison=select('comparison');
    comparison.hidden=!result.comparison;
    if (result.comparison) {
      const group=result.comparison;
      comparison.innerHTML=`<h4>${esc(group.heading)}</h4>${group.note?`<p class="micro">${esc(group.note)}</p>`:''}
        ${renderTable(group,group.heading)}`;
    }
    select('metrics').innerHTML=result.metrics.map(([name,value])=>taMetric(name,value)).join('');
    select('figure').hidden=!result.series.length;
    select('caption').textContent=result.caption;
    select('legend').textContent=result.series.map(s=>s.name).join(', ')+(result.split?'. Uspravna isprekidana linija deli trening i test.':'');
    select('row-control').hidden=result.rows.length<=9;
    select('row').max=Math.max(0,result.rows.length-9);
    select('row').value=0;
    updateTable();
    drawPythonLab(canvas,result);
    const code=pyNotebook(term,config,result,revealed);
    select('code').textContent=code;
    if (bytesUrl) URL.revokeObjectURL(bytesUrl);
    bytesUrl=URL.createObjectURL(new Blob([code],{type:'text/x-python;charset=utf-8'}));
    select('download').href=bytesUrl;
  }
  inputs.forEach(input=>input.addEventListener('change',update));
  select('row').addEventListener('input',updateTable);
  select('reveal')?.addEventListener('click',()=>{revealed=true;update();select('reset').focus();});
  select('reset')?.addEventListener('click',()=>{revealed=false;update();inputs[0].focus();});
  const observer=new ResizeObserver(()=>drawPythonLab(canvas,result));
  update();
  observer.observe(canvas.parentElement);
  return ()=>{
    observer.disconnect();
    if (bytesUrl) URL.revokeObjectURL(bytesUrl);
  };
}
