const dosTerms = {
  2: { exercises:['return','mean'],
    theory:'Polazimo od dve kolone dnevnih cena, koje najpre pretvaramo u prinose, a zatim posmatramo šta dobijamo kada analiziramo ceo period, a šta kada isti račun ponavljamo u kratkim pokretnim prozorima. Na taj način razdvajamo pitanje ukupnog rasta od pitanja koliko je taj rast bio stabilan.',
    example:'Cena raste sa 100 na 110, a zatim se vraća na 100. Prvi prinos iznosi 10%, drugi približno −9.09%, a ukupan prinos je 0%. Proverite zašto prost zbir dnevnih prinosa daje drugačiji rezultat.',
  },
  3: { exercises:['scale'],
    theory:'Pre nego što izračunamo bilo kakav signal, potrebno je utvrditi šta tabela zapravo sadrži, jer vikend bez trgovanja i izgubljena cena u radnoj sesiji zahtevaju sasvim različit tretman. U vežbi ćemo popuniti poznate praznine, podeliti seriju hronološki i za svaki korak proveriti koje informacije pri tome koristimo.',
    example:'Ako je raspon cena na trening skupu od 80 do 120, nova cena od 130 dobija skaliranu vrednost 1.25. Cena iz test perioda, dakle, može izaći iz intervala [0,1] kada premaši raniji maksimum, i to je ispravno ponašanje, a ne greška.',
  },
  4: { exercises:['statRule'],
    theory:'Polazimo od hipoteze da se cena posle većeg pada u narednoj sesiji u proseku oporavlja. Ovu hipotezu pretvaramo u pravilo sa unapred zadatim pragom i upoređujemo ishod posle signala sa prosekom svih sesija.',
    example:'Cena je na zatvaranju pala sa 100 na 97, pa prinos iznosi −3% i pravilo sa pragom od −2% generiše signal. Cenu modeliranog ulaza, međutim, određuje otvaranje naredne sesije, pa zapišite koji su podaci poznati na zatvaranju, a koji tek narednog jutra.',
  },
  11: { exercises:['drawdown','indicatorRule'],
    theory:'Dve strategije mogu završiti sa istim iznosom kapitala, a da do njega dođu sasvim različitim putem. Zato pored završnog prinosa pratimo i najveći pad od prethodnog vrha i broj naloga, a na primeru jednog RSI pravila proveravamo šta se menja kada mu dodamo trend filter i troškove.',
    example:'Ako se vrednost portfolija popne na 120, a zatim padne na 90, pad od vrha iznosi 25%. Istu strategiju uporedite i prema prinosu, broju naloga i vremenu provedenom u tržištu.',
  },
  12: { exercises:['grid'],
    theory:'U prethodnoj vežbi prag smo zadali unapred, a sada pretražujemo mrežu parametara i pitamo se u kojoj meri se izbor prenosi na drugi period. Na istom primeru jasno razdvajamo podatke na kojima biramo pravilo od podataka na kojima taj izbor proveravamo.',
    example:'Ako prozor od 20 sesija daje najbolji rezultat na trening periodu, uporedite ga sa prozorima od 15 i 30 sesija pri istoj širini traka, a tek zatim već izabranu kombinaciju proverite na test periodu.',
  },
};

const dosExercises = {
  return:{
    title:'Dnevni prinos',variables:{prethodna:100, danas:107},starter:'danas - prethodna',
    prompt:'Izmenite izraz tako da dobijete decimalni prinos, na primer 0.07 za rast od 7%.',
    solution:'(danas - prethodna) / prethodna', hint:'Promenu cene podelite cenom iz prethodne sesije.',
    cases:[[100,107,0.07],[80,72,-0.1],[120,120,0]]
  },
  mean:{
    title:'Prosek cena',variables:{cene:[100,106,104,110]},starter:'sum(cene)',
    prompt:'Izračunajte aritmetičku sredinu liste cena pomoću funkcija sum i len.',
    solution:'sum(cene) / len(cene)',hint:'Zbir podelite dužinom liste.',
    cases:[[[100,106,104,110],105],[[80,90],85],[[15,15,15],15]]
  },
  scale:{
    title:'Min-max na novom podatku',variables:{cena:130, minimum:80, maksimum:120},starter:'cena - minimum',
    prompt:'Skalirajte cenu granicama izračunatim na trening skupu, imajući na umu da rezultat može biti veći od 1.',
    solution:'(cena - minimum) / (maksimum - minimum)',hint:'Od cene oduzmite minimum, a rezultat podelite rasponom.',
    cases:[[130,80,120,1.25],[90,80,120,0.25],[50,60,100,-0.25]]
  },
  statRule:{
    title:'Signal posle pada',variables:{prinos:-0.035, prag:-0.02},starter:'prinos > prag',
    prompt:'Vratite True samo kada je prinos strogo manji od praga pada.',
    solution:'prinos < prag',hint:'Prinos od −3.5% manji je od −2%, dok je pri jednakosti rezultat False.',
    cases:[[-0.035,-0.02,true],[-0.01,-0.02,false],[-0.02,-0.02,false]]
  },
  drawdown:{
    title:'Pad od prethodnog vrha',variables:{vrh:120,vrednost:90},starter:'vrednost - vrh',
    prompt:'Izrazite pad kao relativnu promenu. Za prikazane vrednosti rezultat iznosi −0.25.',
    solution:'vrednost / vrh - 1',hint:'Tekuću vrednost podelite vrhom, a zatim oduzmite 1.',
    cases:[[120,90,-0.25],[80,80,0],[105,84,-0.2]]
  },
  indicatorRule:{
    title:'RSI sa filterom trenda',variables:{rsi:7,prag:10,cena:104,sma200:100},starter:'rsi < prag',
    prompt:'Vratite True samo ako je RSI ispod praga, a cena strogo iznad SMA(200).',
    solution:'rsi < prag and cena > sma200',hint:'Povežite dva poređenja operatorom and.',
    cases:[[7,10,104,100,true],[7,10,98,100,false],[13,10,104,100,false],[7,10,100,100,false]]
  },
  grid:{
    title:'Izbor skora na treningu',variables:{trening:[0.4,0.8,0.6],test:[0.9,0.2,0.7]},starter:'max(test)',
    prompt:'Izračunajte najbolji skor na osnovu trening rezultata, a pozicije u listama odgovaraju periodima 10, 20 i 40.',
    solution:'max(trening)',hint:'Izaberite maksimum iz liste trening rezultata, a rezultate testa pogledajte tek nakon izbora.',
    cases:[[[0.4,0.8,0.6],[0.9,0.2,0.7],0.8],[[0.2,0.1,0.3],[1,0.2,0.2],0.3],[[-0.5,-0.3,-0.4],[0.6,0.9,1],-0.3]]
  }
};

function pythonExpression(text, variables) {
  if (!text.trim()) throw new Error('Unesite izraz za proveru.');
  if (text.length > 200) throw new Error('Izraz može imati najviše 200 znakova.');
  const tokens = text.match(/\d+\.\d*|\.\d+|\d+|[a-zA-Z_]\w*|<=|>=|==|!=|[^\s]/g) || [];
  let i=0;
  const peek=()=>tokens[i];
  const take=()=>tokens[i++];
  const accept=expected=>peek()===expected && Boolean(take());
  function requireToken(expected) {
    if (!accept(expected)) throw new Error('Očekivan znak '+expected+'.');
  }
  function number(value) {
    if (typeof value==='boolean') return Number(value);
    if (typeof value!=='number') throw new Error('Ovde je potreban broj. Za listu upotrebite sum, len, min ili max.');
    return value;
  }
  function atom() {
    if (accept('(')) {
      const value=and();
      requireToken(')');
      return value;
    }
    const token=take();
    if (token && /^(?:\d|\.\d)/.test(token)) return ()=>Number(token);
    if (token==='True' || token==='False') return ()=>token==='True';
    if (['sum','len','min','max'].includes(token)) {
      requireToken('(');
      const arg=and();
      requireToken(')');
      return ()=>{
        const list=arg();
        if (!Array.isArray(list)) throw new Error(token+' u ovoj vežbi očekuje listu.');
        if (token==='sum') return list.reduce((total,value)=>total+value,0);
        if (token==='len') return list.length;
        return token==='min'?Math.min(...list):Math.max(...list);
      };
    }
    if (Object.hasOwn(variables,token)) return ()=>variables[token];
    throw new Error(token?'Nepoznat izraz ili naziv „'+token+'“.':'Nedostaje deo izraza.');
  }
  function unary() {
    if (accept('-')) {
      const arg=unary();
      return ()=>-number(arg());
    }
    if (accept('+')) {
      const arg=unary();
      return ()=>number(arg());
    }
    return atom();
  }
  function binary(term,operators,combine) {
    let left=term();
    while (operators.includes(peek())) {
      const operator=take(), right=term(), previous=left;
      left=()=>combine(operator,number(previous()),number(right()));
    }
    return left;
  }
  function product() {
    return binary(unary,['*','/'],(op,a,b)=>{
      if (op==='*') return a*b;
      if (b===0) throw new Error('Deljenje nulom nije definisano.');
      return a/b;
    });
  }
  function sum() {
    return binary(product,['+','-'],(op,a,b)=>op==='+'?a+b:a-b);
  }
  function comparison() {
    let previous=sum();
    const tests=[];
    const ops=['<','>','<=','>=','==','!='];
    const compare={
      '<':(a,b)=>a<b, '>':(a,b)=>a>b, '<=':(a,b)=>a<=b, '>=':(a,b)=>a>=b,
      '==':(a,b)=>a===b, '!=':(a,b)=>a!==b
    };
    while (ops.includes(peek())) {
      const op=take(), next=sum(), left=previous;
      tests.push(()=>compare[op](number(left()),number(next())));
      previous=next;
    }
    return tests.length?()=>tests.every(test=>test()):previous;
  }
  function and() {
    let left=comparison();
    while (accept('and')) {
      const previous=left, right=comparison();
      left=()=>{
        const value=previous();
        return (Array.isArray(value)?value.length:value)?right():value;
      };
    }
    return left;
  }
  const code=and();
  if (i!==tokens.length) throw new Error('Neočekivan deo izraza „'+peek()+'“. Proverite operatore i zagrade.');
  return code();
}

function renderPythonPractice(number,key) {
  const term=dosTerms[number];
  return `<p class="practical"><strong>Primer</strong>${esc(term.example)}</p>
    ${number===2?renderFormulaCalculator('return','formula-'+key+'/formule'):''}
    ${number===11?renderFormulaCalculator('drawdown','formula-'+key+'/formule'):''}
    ${renderPythonLab(number)}
    ${renderSveska(number)}
    `;
}

// Studentske sveske za Colab. Ključni red u nekoliko ćelija je prazan i označen sa TODO(ti).
// Kartice sa studentskim sveskama (TODO polja) više se ne prikazuju na sajtu, fajlovi ostaju u folderu sveske.
const sveske = {};
function renderSveska(number) {
  const fajl = sveske[number];
  if (!fajl) return '';
  return `<div class="sveska"><h3>${number===11?'Python sveska za backtest, studentska verzija':'Python sveska za optimizaciju, studentska verzija'}</h3>
    <p>Tekst i pomoćni kod isti su kao na času. U sedam ćelija jedan red je prazan i označen sa <code>TODO(ti)</code>. Popunite ga, pokrenite ćeliju i uporedite rezultat sa tekstom iznad nje. Ispod takve ćelije je nagoveštaj koji se otvara klikom.</p>
    <p class="sveska-dugmad"><a class="cta" href="https://colab.research.google.com/github/Andjela-Aleksandric/dos/blob/main/Investicioni-praktikum/dist/sveske/${fajl}" target="_blank" rel="noopener">Otvori u Colab-u</a>
    <a class="secondary" href="sveske/${fajl}" download>Preuzmi svesku</a></p></div>`;
}

function renderSveskaStrategije(vrsta = 'strategije') {
  const opis = {
    strategije: ['DOS_strategije.ipynb', 'Python sveska, četiri strategije', 'Sveska prati lekciju redom, od tabele pravila i malog primera, preko RSI, MACD, Bolindžerovih traka i kombinovane strategije, do poređenja na istim podacima. Sve ćelije su popunjene.'],
    optimizacija: ['DOS_optimizacija.ipynb', 'Python sveska, optimizacija', 'Sveska koristi iste podatke i funkcije kao sveska o strategijama. Redom su izbor parametra, mape za sve četiri strategije, tri algoritma pod istim budžetom, nasumična pravila, četiri provere i walk-forward. Sve ćelije su popunjene.']
  }[vrsta];
  const fajl = opis[0];
  return `<div class="sveska"><h3>${opis[1]}</h3>
    <p>${opis[2]}</p>
    <p class="sveska-dugmad"><a class="cta" href="https://colab.research.google.com/github/Andjela-Aleksandric/dos/blob/main/Investicioni-praktikum/dist/sveske/${fajl}" target="_blank" rel="noopener">Otvori u Colab-u</a>
    <a class="secondary" href="sveske/${fajl}" download>Preuzmi svesku</a></p></div>`;
}

function bindPythonPractice(number) {
  return bindPythonLab(number);
}

function renderDosExercise(id) {
  const data=dosExercises[id];
  const setup=Object.entries(data.variables).map(([k,v])=>k+' = '+JSON.stringify(v)).join('\n');
  return `<section class="ta-lab dos-editor jump-target" id="dos-exercise-${id}" tabindex="-1">
    <div class="ta-heading"><h3>${esc(data.title)}</h3><span>Python · jedan izraz</span></div>
    <p>${esc(data.prompt)}</p>
    <pre class="dos-code"><code>${esc(setup)}</code></pre>
    <form>
      <label for="dos-expression-${id}">Izraz koji prosleđujete u <code>print(…)</code></label>
      <input type="text" id="dos-expression-${id}" value="${esc(data.starter)}" spellcheck="false" autocomplete="off" maxlength="200">
      <div class="ta-controls">
        <button type="submit" class="cta">Pokrenite i proverite</button>
        <button type="reset" class="secondary">Vratite početni izraz</button>
      </div>
      <div class="ta-feedback dos-output" role="status">Izmenite izraz i pokrenite ga da biste videli rezultat i proveru na dodatnim podacima.</div>
    </form>
    <details><summary>Pomoć i rešenje za Jupyter</summary>
      <p>${esc(data.hint)}</p>
      <pre class="dos-code"><code>${esc(setup+'\nprint('+data.solution+')')}</code></pre>
    </details>
    <p class="micro">Podržani su aritmetika, poređenja, <code>and</code>, zagrade i <code>sum</code>, <code>len</code>, <code>min</code>, <code>max</code> za zadate liste.</p>
  </section>`;
}

function bindDosExercise(id) {
  const data=dosExercises[id], root=byId('dos-exercise-'+id);
  const form=root.querySelector('form'), input=form.querySelector('input'), output=form.querySelector('[role="status"]');
  const display=value=>typeof value==='boolean'?(value?'True':'False'):
    Array.isArray(value)?JSON.stringify(value):String(Number(value.toFixed(6)));
  const correct=(value,expected)=>typeof expected==='boolean'?value===expected:
    typeof value==='number' && Math.abs(value-expected)<1e-9;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    try {
      const value=pythonExpression(input.value,data.variables);
      const names=Object.keys(data.variables);
      const passes=data.cases.filter(row=>{
        const sample=Object.fromEntries(names.map((name,i)=>[name,row[i]]));
        try { return correct(pythonExpression(input.value,sample),row.at(-1)); }
        catch { return false; }
      }).length;
      const summary=passes===data.cases.length?'Svi primeri su prošli.':
        'Prošlo je '+passes+' od '+data.cases.length+' primera. Proverite uslov i redosled računanja.';
      output.textContent='Rezultat · '+display(value)+'. '+summary;
    } catch(error) {
      output.textContent=error.message;
    }
  });
  form.addEventListener('reset',()=>{
    output.textContent='Početni izraz je vraćen. Izmenite ga i pokušajte ponovo.';
  });
}
