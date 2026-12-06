const dosTerms = {
  2: { exercises:['return','mean'],
    theory:'Imamo dve kolone dnevnih cena. Prvo ih pretvaramo u prinose, pa gledamo šta se dobija kada posmatramo ceo period, a šta kada račun ponavljamo u kratkim prozorima. Tako odvajamo pitanje ukupnog rasta od pitanja koliko je taj rast bio miran.',
    example:'Cena ide sa 100 na 110, pa nazad na 100. Prvi prinos je 10%, drugi oko −9,09%, a ukupan prinos je 0%. Proveri zašto prost zbir daje drugačiji broj.',
    source:'DOS T1-2 i sveska Uvod u Python i statistiku.'
  },
  3: { exercises:['scale'],
    theory:'Pre nego što računamo signal, pogledajmo šta u tabeli zapravo imamo. Vikend bez trgovanja i izgubljena cena u radnoj sesiji traže različit tretman. U vežbi ćemo popuniti poznate praznine, podeliti seriju po vremenu i proveriti koje informacije koristimo u svakom koraku.',
    example:'Ako je opseg treninga od 80 do 120, nova cena 130 dobija skaliranu vrednost 1,25. Cena iz testa može izaći iz [0,1] kada premaši raniji maksimum.',
    source:'Sveska Pretprocesiranje i DOS T1-3 dodatna.'
  },
  4: { exercises:['statRule'],
    theory:'Prvo postavimo hipotezu: posle većeg pada cena se u narednoj sesiji u proseku oporavlja. Pretvorićemo je u pravilo sa unapred zadatim pragom i uporediti ishod posle signala sa prosekom svih sesija.',
    example:'Cena je na zatvaranju pala sa 100 na 97. Prinos je −3%, pa pravilo sa pragom −2% daje signal. Otvaranje sledeće sesije određuje cenu modeliranog ulaza. Zapišite koji podaci su poznati na zatvaranju, a koji tek narednog jutra.',
    source:'PDF Uvod u finansijska tržišta i sveska Strategije zasnovane na statistici.'
  },
  11: { exercises:['drawdown','indicatorRule'],
    theory:'Dve strategije mogu završiti sa istim iznosom, a da do njega dođu sasvim različitim putem. Zato uz završni prinos pratimo pad od prethodnog vrha i broj naloga. Uzećemo jedno RSI pravilo i proverićemo šta se menja kada dodamo trend filter i troškove.',
    example:'Ako se vrednost portfolija popne na 120 i zatim padne na 90, pad sa vrha je 25%. Istu strategiju poredi i prema prinosu, broju naloga i vremenu provedenom u tržištu.',
    source:'Sveska Tehnički indikatori i statistika i scenario za termin 11.'
  },
  12: { exercises:['grid'],
    theory:'Na prethodnoj vežbi prag smo zadali unapred. Sada pretražujemo mrežu parametara i pitamo se koliko se izbor prenosi na drugi period. Na istom primeru razdvojićemo podatke na kojima biramo pravilo od podataka na kojima proveravamo taj izbor.',
    example:'Ako prozor od 20 sesija ima najbolji rezultat na treningu, uporedite ga sa prozorima od 15 i 30 sesija za istu širinu traka. Zatim proverite već izabranu kombinaciju na testu.',
    source:'Sveska Optimizacija strategija i scenario za termin 12.'
  },
};

const dosExercises = {
  return:{
    title:'Dnevni prinos',variables:{prethodna:100, danas:107},starter:'danas - prethodna',
    prompt:'Izmeni izraz da dobiješ decimalni prinos, na primer 0.07 za rast od 7%.',
    solution:'(danas - prethodna) / prethodna', hint:'Promenu cene podeli cenom od prethodne sesije.',
    cases:[[100,107,0.07],[80,72,-0.1],[120,120,0]]
  },
  mean:{
    title:'Prosek cena',variables:{cene:[100,106,104,110]},starter:'sum(cene)',
    prompt:'Izračunaj aritmetičku sredinu liste cena pomoću sum i len.',
    solution:'sum(cene) / len(cene)',hint:'Zbir podeli dužinom liste.',
    cases:[[[100,106,104,110],105],[[80,90],85],[[15,15,15],15]]
  },
  scale:{
    title:'Min-max na novom podatku',variables:{cena:130, minimum:80, maksimum:120},starter:'cena - minimum',
    prompt:'Skaliraj cenu granicama sa treninga. Izlaz može biti veći od 1.',
    solution:'(cena - minimum) / (maksimum - minimum)',hint:'Od cene oduzmi minimum i rezultat podeli rasponom.',
    cases:[[130,80,120,1.25],[90,80,120,0.25],[50,60,100,-0.25]]
  },
  statRule:{
    title:'Signal posle pada',variables:{prinos:-0.035, prag:-0.02},starter:'prinos > prag',
    prompt:'Vrati True samo kada je prinos strogo manji od praga pada.',
    solution:'prinos < prag',hint:'Prinos od −3,5% manji je od −2%. Pri jednakosti je ishod False.',
    cases:[[-0.035,-0.02,true],[-0.01,-0.02,false],[-0.02,-0.02,false]]
  },
  drawdown:{
    title:'Pad od prethodnog vrha',variables:{vrh:120,vrednost:90},starter:'vrednost - vrh',
    prompt:'Izrazi pad kao relativnu promenu. Rezultat za prikazane vrednosti je −0.25.',
    solution:'vrednost / vrh - 1',hint:'Podeli tekuću vrednost vrhom, pa oduzmi 1.',
    cases:[[120,90,-0.25],[80,80,0],[105,84,-0.2]]
  },
  indicatorRule:{
    title:'RSI sa filterom trenda',variables:{rsi:7,prag:10,cena:104,sma200:100},starter:'rsi < prag',
    prompt:'Vrati True samo ako je RSI ispod praga i cena strogo iznad SMA(200).',
    solution:'rsi < prag and cena > sma200',hint:'Poveži dva poređenja operatorom and.',
    cases:[[7,10,104,100,true],[7,10,98,100,false],[13,10,104,100,false],[7,10,100,100,false]]
  },
  grid:{
    title:'Izbor skora na treningu',variables:{trening:[0.4,0.8,0.6],test:[0.9,0.2,0.7]},starter:'max(test)',
    prompt:'Izračunaj najbolji skor prema treningu. Pozicije u listama odgovaraju periodima 10, 20 i 40.',
    solution:'max(trening)',hint:'Odaberi maksimum iz liste trening. Test rezultati se gledaju nakon izbora.',
    cases:[[[0.4,0.8,0.6],[0.9,0.2,0.7],0.8],[[0.2,0.1,0.3],[1,0.2,0.2],0.3],[[-0.5,-0.3,-0.4],[0.6,0.9,1],-0.3]]
  }
};

function pythonExpression(text, variables) {
  if (!text.trim()) throw new Error('Unesi izraz za proveru.');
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
    if (typeof value!=='number') throw new Error('Ovde je potreban broj. Za listu upotrebi sum, len, min ili max.');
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
  if (i!==tokens.length) throw new Error('Neočekivan deo izraza „'+peek()+'“. Proveri operatore i zagrade.');
  return code();
}

function renderPythonPractice(number,key) {
  const term=dosTerms[number];
  return `<p class="practical"><strong>Primer</strong>${esc(term.example)}</p>
    ${number===2?renderFormulaCalculator('return','formula-'+key+'/formule'):''}
    ${number===11?renderFormulaCalculator('drawdown','formula-'+key+'/formule'):''}
    ${renderPythonLab(number)}
    <details class="py-quick-check"><summary>Vežba pisanja Python izraza</summary>${term.exercises.map(renderDosExercise).join('')}</details>
    <p class="micro dos-source">Materijal sa predmeta · ${esc(term.source)}</p>`;
}

function bindPythonPractice(number) {
  dosTerms[number].exercises.forEach(bindDosExercise);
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
      <label for="dos-expression-${id}">Izraz koji prosleđuješ u <code>print(…)</code></label>
      <input type="text" id="dos-expression-${id}" value="${esc(data.starter)}" spellcheck="false" autocomplete="off" maxlength="200">
      <div class="ta-controls">
        <button type="submit" class="cta">Pokreni i proveri</button>
        <button type="reset" class="secondary">Vrati početni izraz</button>
      </div>
      <div class="ta-feedback dos-output" role="status">Izmeni izraz i pokreni ga da vidiš rezultat i proveru na dodatnim podacima.</div>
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
        'Prošlo je '+passes+' od '+data.cases.length+' primera. Proveri uslov i redosled računanja.';
      output.textContent='Rezultat · '+display(value)+'. '+summary;
    } catch(error) {
      output.textContent=error.message;
    }
  });
  form.addEventListener('reset',()=>{
    output.textContent='Početni izraz je vraćen. Izmeni ga i probaj ponovo.';
  });
}
