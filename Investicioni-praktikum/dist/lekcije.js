// naslovi i pitanja starih delova su u osnovi, a tekst stiže sa lekcijom (stari-pomocnici.js)
function originalChapter(key) {
  const id=key.split('/c')[0];
  return {...stariDelovi[key],sourceKey:key,refs:stariIzvori[id]};
}

function practiceChapter(term,title) {
  return {title,pythonTerm:term,sourceKey:'termin-'+term,text:[dosTerms[term].theory],refs:[]};
}

// Lekcija o testiranju ima sopstvene skripte, koje stižu tek kada se lekcija otvori.
const lazyLk = (part, ime = 'lekcijaBacktest') => ({render: key => window[ime][part].render(key), bind: key => window[ime][part].bind(key)});

function combinedLesson(id,title,intro,sections,project) {
  const references = {
    statistika:[
      ['OpenStax, Rice University · Uvod u statistiku (engleski)','https://openstax.org/details/books/introductory-statistics-2e'],
      ['Penn State · Regresija, STAT 501 (engleski)','https://online.stat.psu.edu/stat501/lesson/1'],
      ['Penn State · Analiza vremenskih serija, STAT 510 (engleski)','https://online.stat.psu.edu/stat510/']],
    pretprocesiranje:[
      ['Penn State · Analiza glavnih komponenti, STAT 505 (engleski)','https://online.stat.psu.edu/stat505/Lesson11'],
      ['Uvod u statističko učenje, besplatan udžbenik (engleski)','https://www.statlearning.com/'],
      ['scikit-learn · Skaliranje i kodiranje podataka, dokumentacija (engleski)','https://scikit-learn.org/stable/modules/preprocessing.html']],
    trzista:[
      ['MIT OpenCourseWare · Teorija finansija (engleski)','https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/'],
      ['Open Yale Courses · Finansijska tržišta (engleski)','https://oyc.yale.edu/economics/econ-252'],
      ['Banka za međunarodna poravnanja · Promet na deviznom tržištu (engleski)','https://www.bis.org/statistics/rpfx22.htm']],
    algoritamsko:[
      ['MQL4 · Zvanična dokumentacija jezika (engleski)','https://docs.mql4.com/']],
    sentiment:[
      ['University of California, Berkeley · Efekat dispozicije (engleski)','https://faculty.haas.berkeley.edu/odean/papers%20current%20versions/areinvestorsreluctant.pdf']],
    svece:[SUPPORT,HEADSHOULDERS],
    backtest:[['Stanford · Šarpov koeficijent (engleski)','https://web.stanford.edu/~wfsharpe/art/sr/sr.htm'],OVERFIT,SNOOP],optimizacija:[DEFLATED,OVERFIT]
  };
  const refs=id==='uvod'?[]:[...new Map([...sections.flatMap(item=>item.refs),...(references[id]||[])].map(ref=>[ref[1],ref])).values()];
  return {id,title,intro,sections,refs,project};
}

const course = [
  combinedLesson('uvod','Uvod u sisteme, odluke i agregaciju',
    'Zašto organizaciju i tržište posmatramo kao sistem koji se menja kroz vreme i na koji način se od više kriterijuma dolazi do jedne, obrazložene odluke.',
    uvodSections, 'Izaberite jedan investicioni problem, definišite najmanje četiri kriterijuma, normalizujte ih i uporedite poredak alternativa koji daju težinska suma i operator minimuma, uz kratko objašnjenje razlike.'),

  combinedLesson('statistika','Statistička analiza vremenskih serija',
    'Prinosi, raspodele, pokretni proseci i korelacija kao osnovni alati za opis vremenskih serija, koje na kraju lekcije primenjujemo i u Pythonu na dve cenovne serije.',[
    ...statistikaSections,
    practiceChapter(2,'Python vežba, prinosi i volatilnost')
  ], 'Za dve serije prinosa izračunajte aritmetičku sredinu, medijanu, standardnu devijaciju, asimetriju, spljoštenost i korelaciju, a zatim obrazložite koju pretpostavku o normalnosti raspodele ne biste smeli da koristite.'),

  combinedLesson('pretprocesiranje','Pretprocesiranje podataka',
    'Kako postupamo sa nedostajućim podacima, ekstremnim vrednostima i različitim skalama atributa, a da pritom ne „provirimo“ u budućnost. Lekcija se završava Python vežbom.',[
    ...pretprocesiranjeSections,
    practiceChapter(3,'Python vežba, praznine, podela i skaliranje')
  ], 'Opišite redosled koraka u pripremi dnevnih podataka o akcijama i za svaki korak navedite koji se parametri uče isključivo na trening skupu.'),

  combinedLesson('trzista','Finansijska tržišta i FOREX',
    'Od uloge finansijskog sistema i knjige naloga do valutnih parova, spreda, finansijske poluge i vrsta naloga na deviznom tržištu.',[
    ...marketChapters, ...forexSections
  ], 'Za jednu poziciju na paru EUR/USD sastavite plan trgovine koji sadrži tip naloga, ulaznu cenu, nivoe SL i TP i veličinu pozicije u lotovima, tako da rizik ne pređe 1% računa.'),

  combinedLesson('svece','Sveće, trend i obrasci',
    'Kako se trend prepoznaje na grafikonu, šta nam govore pojedinačne sveće i njihove kombinacije i kako statistički proveravamo da li obrazac zaista ima prediktivnu vrednost.',
    sveceSections, 'Uporedite dva scenarija koja počinju istom hammer svećom i za svaki zapišite uslov potvrde i prvu sveću koja taj uslov ispunjava ili poništava.'),

  combinedLesson('indikatori','Tehnički indikatori',
    'Istu cenovnu putanju posmatramo kroz trend, momentum i volatilnost, a zatim ove ideje pretvaramo u precizna, proverljiva pravila.',[
    originalChapter('2-2/c1'), originalChapter('2-2/c2'), {...originalChapter('2-2/c3'),sourceVisuals:'macd'},
    {...originalChapter('2-2/c4'),sourceVisuals:'bolindzer',addedTheory:[
      'Za poređenje veličine dnevnih pomaka koristimo ATR. Najpre se računa true range kao najveća od tri vrednosti, dnevnog raspona i dve apsolutne razlike u odnosu na prethodno zatvaranje, a zatim se taj raspon pokretno izglađuje, pa mera obuhvata i cenovni jaz između dve sesije.'
    ]},
    originalChapter('2-2/c5'), originalChapter('2-5/c2'), ...oscilatoriSections
  ], 'U simulatoru pratite prva tri zatvaranja posle signala i zapišite kada je histogram MACD-a promenio smer, kada je RSI prešao prag i da li je cena do tog trenutka potvrdila signal.'),

  combinedLesson('izvestaji','Fundamentalna analiza',
    'Odakle potiču dobit i gotovina, kolika je vrednost kompanije i kako prepoznati akciju koja samo izgleda jeftino.',[
    {...originalChapter('1-1/c2'),addedTheory:[
      'Bilans uspeha opisuje prihode i troškove u toku perioda, bilans stanja prikazuje imovinu i obaveze na određeni datum, a izveštaj o novčanim tokovima povezuje početnu i završnu gotovinu kroz poslovne, investicione i finansijske aktivnosti. Zato istu prodaju pratimo kroz dobit, potraživanja i, konačno, naplatu.'
    ]},
    originalChapter('1-1/c3'),
    {...originalChapter('1-1/c4'),addedTheory:[
      'Uz svaku računicu proverite i kada su podaci objavljeni, jer u istorijskoj analizi izveštaj sme da uđe u odluku tek od dana kada je postao javno dostupan.'
    ]},
    originalChapter('1-2/c1'), originalChapter('1-2/c3'), originalChapter('1-4/c1'), originalChapter('3-1/c2')
  ], 'Izaberite akciju sa niskim P/E pokazateljem, analizirajte njen novčani tok, ROIC i najmanje dve crvene zastavice, a zatim obrazložite da li je akcija zaista jeftina ili samo tako izgleda.'),

  combinedLesson('sentiment','Sentiment i ponašanje investitora',
    'Kako se meri raspoloženje tržišta, kada ga tumačimo suprotno („kontrarijanski“) i koje nas kognitivne pristrasnosti same navode na loše odluke.',[
    sentimentStep, {...sentimentChapter,sourceKey:'sentiment',refs:[]},
    originalChapter('3-3/c1'), originalChapter('3-3/c3')
  ], 'Sastavite indeks sentimenta od tri pokazatelja i opišite kako biste ga koristili kao filter za trgovanje, uz dnevnik odluka u kome beležite sopstvene pristrasnosti.'),

  combinedLesson('algoritamsko','Algoritamsko trgovanje',
    'Kako se pravilo trgovanja zapisuje dovoljno precizno da ga računar može izvršiti i koje pretpostavke moraju biti zadovoljene da bi test na istorijskim podacima imao smisla.',
    algoritamskoSections, 'Zapišite verbalni opis, pseudokod i dijagram toka jedne strategije sa jednom otvorenom pozicijom, a zatim je proverite u simulaciji, bar po bar.'),

  combinedLesson('backtest','Backtest i merenje performansi',
    'Od hipoteze o oporavku cene posle pada, preko pravila sa uračunatim troškovima, do pokazatelja koji pokazuju koliko je strategija zaista uspešna.',
    backtestSections, 'Uporedite pravilo kupovine posle pada i RSI strategiju sa trend filterom na istom periodu, prema broju naloga, neto prinosu, profitnom faktoru i maksimalnom padu kapitala.'),

  combinedLesson('optimizacija','Strategija i optimizacija',
    'Četiri strategije opisane po istom obrascu, a zatim optimizacija njihovih parametara i provera da li izabrane vrednosti rade i na periodu koji nismo koristili.',
    optimizacijaSections, 'Izaberite kombinaciju parametara sa mape, zapišite njen rezultat i rezultate dve susedne kombinacije, i tek nakon toga otkrijte rezultat testa.'),

  combinedLesson('rizik','Plan trgovine i rizik',
    'Ideju o ulaganju u akciju pretvaramo u odluku sa procenjenim ishodima, veličinom pozicije i jasno definisanim uslovom za promenu plana.',[
    originalChapter('3-2/c1'), originalChapter('3-2/c2'),
    {...originalChapter('3-3/c4'),addedTheory:[
      'Pre odluke zapišite jedan podatak koji ide u prilog vašoj tezi i jedan koji bi je oborio. Ako vas privlači samo to što cena može da se oporavi, proverite da li naplata, dug i zarada bez jednokratnih stavki vode istom zaključku.'
    ]}
  ], 'Predajte kratku investicionu belešku koja sadrži pretpostavke, računicu rizika, odluku i uslov koji bi je promenio.'),

  combinedLesson('dokumentacija','Dokumentacija strategije',
    'Struktura dokumentacije strategije, od teorijskih osnova, modela, optimizacije i testiranja do koda i literature.',
    dokumentacijaSections, 'Predajte dokumentaciju svoje strategije sa šest poglavlja opisanih u lekciji.')
];

/* Stare numerisane adrese. Sa celinom 'Četiri strategije uporedo' c6 i c7 postale su jedna, pa c8 i c9 nose nove nazive. */
const staraAdresa = {
  'optimizacija/c6':'optimizacija/pregled', 'optimizacija/c7':'optimizacija/pregled',
  'optimizacija/c8':'optimizacija/trazenje', 'optimizacija/c9':'optimizacija/provera'
};

/* Prelazak sačuvanog napretka i beleški sa starih numerisanih adresa na nazive celina. Radi bezbedno više puta,
   jer nove adrese nisu u spisku starih. Vrsta je 'tekst' za beleške, 'gotovo' za pročitano i 'otvoreno' za započeto. */
function migrirajAdrese(obj, vrsta) {
  if (!obj || typeof obj !== 'object') return obj;
  const c6 = obj['optimizacija/c6'], c7 = obj['optimizacija/c7'], n = 'optimizacija/pregled';
  if (c6 !== undefined || c7 !== undefined) {
    if (vrsta === 'tekst') obj[n] = [obj[n], c6, c7].filter(Boolean).join('\n\n');
    else if (vrsta === 'gotovo') { if (c6 && c7) obj[n] = obj[n] || c6; }   // spojena celina je pročitana tek kad su pročitane obe stare
    else obj[n] = obj[n] || c6 || c7;
    delete obj['optimizacija/c6']; delete obj['optimizacija/c7'];
  }
  for (const [stari, novi] of [['optimizacija/c8', 'optimizacija/trazenje'], ['optimizacija/c9', 'optimizacija/provera']]) {
    if (obj[stari] !== undefined) { if (obj[novi] === undefined) obj[novi] = obj[stari]; delete obj[stari]; }
  }
  return obj;
}

const legacyDestinations = {
  '1-1':'izvestaji', '1-2':'izvestaji/c4', '1-3':'izvestaji', '1-4':'izvestaji/c6',
  '2-1':'svece', '2-2':'indikatori', '2-3':'svece/c3', '2-4':'optimizacija/trazenje',
  '2-5':'svece/c6', '3-1':'izvestaji/c7', '3-2':'rizik', '3-3':'sentiment/c3',
  'termin-1':'uvod', 'termin-5':'trzista/c3', 'termin-6':'algoritamsko', 'termin-7':'svece',
  'termin-8':'indikatori', 'termin-9':'izvestaji', 'termin-10':'sentiment', 'termin-13':'dokumentacija', 'p12-s5':'optimizacija/pregled',
  'povezivanje':'izvestaji/c1', 'simulacija':'izvestaji/c1', 'apple':'izvestaji/c3', 'vezba':'izvestaji/c3', 'lekcija':'izvestaji'
};

/* Lekcije koje su spojene u veće celine: stari položaji vode na isti sadržaj u novoj lekciji. */
const mergedLessons = {
  prinosi:{home:'statistika', keys:['termin-2']},
  podaci:{home:'pretprocesiranje', keys:['termin-3']},
  forex:{home:'trzista', keys:['p5-forex','p5-nalozi']},
  'price-action':{home:'svece', keys:['2-1/c1','2-3/c2','2-5/c1','sentiment']},
  obrasci:{home:'svece', keys:['2-1/c2','2-1/c3','2-3/c1','2-3/c3','2-4/c1','2-4/c2']},
  oscilatori:{home:'indikatori', keys:['p8-oscilatori']},
  vrednovanje:{home:'izvestaji', keys:['1-2/c1','1-2/c2','1-2/c3','1-2/c4','1-3/c1','1-3/c2','1-3/c3']},
  'crvene-zastavice':{home:'izvestaji', keys:['1-4/c1','1-4/c2','1-4/c3','3-1/c1','3-1/c2','3-1/c3']},
  performanse:{home:'backtest', keys:['p11-merila']},
  strategija:{home:'optimizacija', keys:['p12-tok']}
};

const retainedChapters = new Map(course.flatMap(lesson=>lesson.sections.map((section,i)=>
  [section.sourceKey,lesson.id+'/'+(section.slug||'c'+(i+1))])));

function coursePath(hash) {
  if (hash==='modul-programiranje') return 'statistika';
  if (hash==='modul-analiza') return 'trzista';
  if (hash==='modul-strategije') return 'backtest';
  const previousModule=materialTopics.find(topic=>hash==='modul-'+topic.id);
  if (previousModule) return previousModule.lessons[0];
  const [base,part]=hash.split('/');
  // stare numerisane adrese lekcije o strategiji i optimizaciji vode na iste teme pod stabilnim nazivom
  const stara=staraAdresa[base+'/'+part];
  if (stara) return [stara,...hash.split('/').slice(2)].join('/');
  if (course.some(lesson=>lesson.id===base)) return hash;
  if (mergedLessons[base]) {
    const key=/^c\d+$/.test(part||'')?mergedLessons[base].keys[Number(part.slice(1))-1]:mergedLessons[base].keys[0];
    const target=key&&retainedChapters.get(key);
    return target?[target,...hash.split('/').slice(2)].join('/'):mergedLessons[base].home;
  }
  if (part==='formule' || part?.startsWith('vezba-')) {
    const chapter=retainedChapters.get(base);
    if (chapter) return chapter+'/'+part;
  }
  if (part?.endsWith('-formule')) {
    const chapter=retainedChapters.get(base+'/'+part.replace(/-formule$/,''));
    if (chapter) return chapter+'/formule';
  }
  return retainedChapters.get(hash) || legacyDestinations[hash] || legacyDestinations[base] || hash;
}
