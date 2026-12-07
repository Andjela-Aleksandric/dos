// Izvedeni rezultati za lekciju: samo metrike i godišnji zbirovi, bez cena.
const fs=require('fs'),vm=require('vm');const ctx={};vm.runInNewContext(fs.readFileSync(process.argv[2],'utf8'),ctx);const S=ctx.ipStrat;
const d=JSON.parse(fs.readFileSync('spy_local.json'));const from=d.dates.findIndex(x=>x>='2016-01-01');
const bench=S.run(d.close,'bh',{cost:0},from).r;
const P={trening:['2016','2022'],test:['2022','9999'],ceo:['2016','9999']};
const R5=x=>Math.round(x*1e5)/1e5;
const out={izvor:'SPY, Yahoo Finance auto_adjust=True, zajednički dani sa NVDA, BTC i EURUSD kao u notebook-u',period:[d.dates[from],d.dates[d.dates.length-1]],m:{}};
for(const rule of ['bh','macd','rsi14','rsi2','rsi2t','bb']) for(const c of [0,0.0005,0.001,0.002,0.005]){
  const full=S.run(d.close,rule,{cost:c},from);
  for(const [pn,[a,b]] of Object.entries(P)){
    const i0=d.dates.findIndex(x=>x>=a), i1=d.dates.findIndex(x=>x>=b), to=i1<0?d.close.length:i1, off=i0-from,len=to-i0;
    const rs=full.rs.slice(off,off+len),pos=full.pos.slice(off,off+len),br=bench.slice(off,off+len);
    const m=S.metrics(rs,pos,rule==='bh'?null:br);
    out.m[`${rule}|${c}|${pn}`]=[m.god,m.vol,m.sharpe,m.pad,m.ulozeno,m.promene,m.n,m.dif??null,m.t??null,m.p??null,m.trades.n,m.trades.uspesnost,Number.isFinite(m.trades.pf)?m.trades.pf:null].map(x=>x===null?null:R5(x));
  }
}
out.polja=['god','vol','sharpe','pad','ulozeno','promene','n','dif','t','p','nalozi','uspesnost','pf'];
// godišnji prinosi pri trošku 0,1%
out.godine={};
for(const rule of ['bh','macd','rsi14','rsi2','rsi2t','bb']){const R=S.run(d.close,rule,{cost:0.001},from);const g={};
  R.rs.forEach((x,i)=>{const y=d.dates[from+i].slice(0,4);g[y]=(g[y]??1)*(1+x);});out.godine[rule]=Object.fromEntries(Object.entries(g).map(([y,v])=>[y,R5(v-1)]));
  const T=S.trades(R.rs,R.pos).list;const n={};T.forEach(t=>{const y=d.dates[from+t.from].slice(0,4);n[y]=(n[y]||0)+1;});out.godine[rule+'_nalozi']=n;}
// raspodela dnevnih prinosa dok je pravilo u poziciji
out.raspodela={};for(const rule of ['rsi2','rsi2t','bh']){const R=S.run(d.close,rule,{cost:0.001},from);const x=R.rs.filter((v,i)=>R.pos[i]===1);const m=S.moments(x);
  out.raspodela[rule]={dana:x.length,mu:R5(m.mu),sd:R5(m.sd),skew:R5(m.skew),kurt:R5(m.kurt),min:R5(Math.min(...x)),max:R5(Math.max(...x))};}
const i22=d.dates.findIndex(x=>x>='2022-01-01'),i23=d.dates.findIndex(x=>x>='2023-01-01');const p200=S.sma(d.close,200);
out.ispod200_2022=[d.close.slice(i22,i23).filter((c,k)=>c<p200[i22+k]).length,i23-i22];
out.ispod200={};d.dates.forEach((t,i)=>{if(i<from)return;const y=t.slice(0,4);out.ispod200[y]=out.ispod200[y]||[0,0];out.ispod200[y][1]++;if(d.close[i]<p200[i])out.ispod200[y][0]++;});
out.bezShift={};for(const rule of ['macd','rsi14','rsi2','rsi2t','bb']){const orig=S.RULES[rule].make;const raw=orig(d.close,{}).pos;const nos=[...raw.slice(1),raw[raw.length-1]];S.RULES[rule].make=()=>({pos:nos,lines:{}});const b=S.run(d.close,rule,{cost:0.001},from);S.RULES[rule].make=orig;const mb=S.metrics(b.rs,b.pos,bench);out.bezShift[rule]=[R5(mb.god),R5(mb.sharpe)];}
out.udeo2022={};for(const rule of ['rsi2','rsi2t']){const R=S.run(d.close,rule,{cost:0.001},from);const a=d.dates.findIndex(x=>x>='2022-01-01')-from,b=d.dates.findIndex(x=>x>='2023-01-01')-from;out.udeo2022[rule]=R5(R.pos.slice(a,b).reduce((s,x)=>s+x,0)/(b-a));}
// korelacija dnevnih prinosa pravila na celom periodu, trošak 0,1%
{const K=['bh','macd','rsi14','rsi2','rsi2t','bb'];const X=K.map(k=>S.run(d.close,k,{cost:0.001},from).rs);
 const cor=(a,b)=>{const ma=S.mean(a),mb=S.mean(b);let sab=0,sa=0,sb=0;for(let i=0;i<a.length;i++){sab+=(a[i]-ma)*(b[i]-mb);sa+=(a[i]-ma)**2;sb+=(b[i]-mb)**2;}return sab/Math.sqrt(sa*sb);};
 out.korelacija={pravila:K,r:K.map((_,i)=>K.map((_,j)=>R5(cor(X[i],X[j]))))};
}
// nalozi u 2022. i najveći pad Kupi i drži sa datumom
{out.nalozi2022={};for(const rule of ['rsi2','rsi2t']){const R=S.run(d.close,rule,{cost:0.001},from);const T=S.trades(R.rs,R.pos).list.filter(t=>d.dates[from+t.from].startsWith('2022'));
  out.nalozi2022[rule]={n:T.length,dobitnih:T.filter(t=>t.ret>0).length,lista:T.map(t=>[d.dates[from+t.from],d.dates[from+t.to],R5(t.ret)])};}
 let v=1,pk=1,pkd='',m=0,at=null;bench.forEach((x,i)=>{v*=1+x;if(v>pk){pk=v;pkd=d.dates[from+i];}if(v/pk-1<m){m=v/pk-1;at=[pkd,d.dates[from+i]];}});out.padBH={pad:R5(m),od:at[0],do:at[1]};}
fs.writeFileSync('spy-t11-izvedeno.json',JSON.stringify(out));
console.log(Object.keys(out.m).length,'kombinacija', JSON.stringify(out.raspodela), out.ispod200_2022, JSON.stringify(out.godine.rsi2t_nalozi));
