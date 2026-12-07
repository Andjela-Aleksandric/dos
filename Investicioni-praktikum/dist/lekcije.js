const originalLessons = [...fundamentals, ...technical, technicalLabLesson, ...synthesis];

function originalChapter(key) {
  const [id,part]=key.split('/c');
  const lesson=originalLessons.find(item=>item.id===id);
  return {...lesson.sections[Number(part)-1],sourceKey:key,refs:lesson.refs};
}

function practiceChapter(term,title) {
  return {title,pythonTerm:term,sourceKey:'termin-'+term,text:[dosTerms[term].theory],refs:[]};
}

// Lekcija o testiranju ima sopstvene skripte, koje stižu tek kada se lekcija otvori.
const lazyLk = part => ({render: key => lekcijaBacktest[part].render(key), bind: key => lekcijaBacktest[part].bind(key)});

function combinedLesson(id,title,intro,sections,project) {
  const references = {
    svece:[nisonReading,kdReading],indikatori:[nisonReading,kdReading],
    backtest:[kdReading],optimizacija:[kdReading],rizik:[kdReading]
  };
  const refs=[...new Map([...sections.flatMap(item=>item.refs),...(references[id]||[])].map(ref=>[ref[1],ref])).values()];
  return {id,title,intro,sections,refs,project};
}

const course = [
  combinedLesson('uvod','Uvod: sistemi, odluke i agregacija',
    'Zašto organizaciju i tržište posmatramo kao sistem koji se menja kroz vreme i na koji način se od više kriterijuma dolazi do jedne, obrazložene odluke.',
    uvodSections, 'Izaberite jedan investicioni problem, definišite najmanje četiri kriterijuma, normalizujte ih i uporedite poredak alternativa koji daju težinska suma i operator minimuma, uz kratko objašnjenje razlike.'),

  combinedLesson('statistika','Statistička analiza vremenskih serija',
    'Prinosi, raspodele, pokretni proseci i korelacija kao osnovni alati za opis vremenskih serija, koje na kraju lekcije primenjujemo i u Pythonu na dve cenovne serije.',[
    ...statistikaSections,
    practiceChapter(2,'Python vežba: prinosi i volatilnost')
  ], 'Za dve serije prinosa izračunajte aritmetičku sredinu, medijanu, standardnu devijaciju, asimetriju, spljoštenost i korelaciju, a zatim obrazložite koju pretpostavku o normalnosti raspodele ne biste smeli da koristite.'),

  combinedLesson('pretprocesiranje','Pretprocesiranje podataka',
    'Kako postupamo sa nedostajućim podacima, ekstremnim vrednostima i različitim skalama atributa, a da pritom ne „provirimo“ u budućnost. Lekcija se završava Python vežbom.',[
    ...pretprocesiranjeSections,
    practiceChapter(3,'Python vežba: praznine, podela i skaliranje')
  ], 'Opišite redosled koraka u pripremi dnevnih podataka o akcijama i za svaki korak navedite koji se parametri uče isključivo na trening skupu.'),

  combinedLesson('trzista','Finansijska tržišta i FOREX',
    'Od uloge finansijskog sistema i knjige naloga do valutnih parova, spreda, finansijske poluge i vrsta naloga na deviznom tržištu.',[
    ...marketChapters, ...forexSections
  ], 'Za jednu poziciju na paru EUR/USD sastavite plan trgovine koji sadrži tip naloga, ulaznu cenu, nivoe SL i TP i veličinu pozicije u lotovima, tako da rizik ne pređe 1% računa.'),

  combinedLesson('svece','Sveće, trend i obrasci',
    'Kako se trend prepoznaje na grafikonu, šta nam govore pojedinačne sveće i njihove kombinacije i kako statistički proveravamo da li obrazac zaista ima prediktivnu vrednost.',[
    {...originalChapter('2-1/c1'),title:'Trend, nivoi i vremenski okvir', addedTheory:[
      'Podršku i otpor posmatrajte kao zone, a ne kao precizne linije, i pre provere zapišite da li proboj zahteva samo dodir ili zatvaranje izvan zone. Pri promeni vremenskog okvira koristite isključivo završene sveće, tako da je u sredu, na primer, poznata sveća prethodne nedelje, dok zatvaranje tekuće nedelje još nije poznato.'
    ]},
    sveceSections[0], originalChapter('2-3/c2'), sveceSections[1],
    originalChapter('2-1/c2'), originalChapter('2-3/c3'), originalChapter('2-5/c1')
  ], 'Uporedite dva scenarija koja počinju istom hammer svećom i za svaki zapišite uslov potvrde i prvu sveću koja taj uslov ispunjava ili poništava.'),

  combinedLesson('indikatori','Tehnički indikatori',
    'Istu cenovnu putanju posmatramo kroz trend, zamah i volatilnost, a zatim ove ideje pretvaramo u precizna, proverljiva pravila.',[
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
    sentimentStep, {...sentimentChapter,sourceKey:'sentiment',refs:[['Kirkpatrick i Dahlquist · Sentiment',kdPreview+'ch07.html']]},
    originalChapter('3-3/c1'), originalChapter('3-3/c3')
  ], 'Sastavite indeks sentimenta od tri pokazatelja i opišite kako biste ga koristili kao filter za trgovanje, uz dnevnik odluka u kome beležite sopstvene pristrasnosti.'),

  combinedLesson('algoritamsko','Algoritamsko trgovanje',
    'Kako se pravilo trgovanja zapisuje dovoljno precizno da ga računar može izvršiti i koje pretpostavke moraju biti zadovoljene da bi test na istorijskim podacima imao smisla.',
    algoritamskoSections, 'Zapišite verbalni opis, pseudokod i dijagram toka jedne strategije sa jednom otvorenom pozicijom, a zatim je proverite u simulaciji, bar po bar.'),

  combinedLesson('backtest','Backtest i merenje performansi',
    'Od hipoteze o oporavku cene posle pada, preko pravila sa uračunatim troškovima, do pokazatelja koji pokazuju koliko je strategija zaista uspešna.',[
    practiceChapter(4,'Hipoteza i pravilo posle pada'),
    originalChapter('2-5/c3'),
    {title:'Od indikatora do pozicije uz funkciju drzi',sourceKey:'termin-11',lk:lazyLk('a'),refs:[]},
    {title:'Merenje performansi i poređenje sa Kupi i drži',sourceKey:'p11-merila',lk:lazyLk('b'),refs:[]}
  ], 'Uporedite pravilo kupovine posle pada i RSI strategiju sa trend filterom na istom periodu, prema broju naloga, neto prinosu, profitnom faktoru i maksimalnom padu kapitala.'),

  combinedLesson('optimizacija','Strategija i optimizacija',
    'Razvoj kompletne strategije, od opisa do testa, i izbor parametara na način koji omogućava da rezultat izdrži i proveru na periodu koji nismo koristili.',[
    ...strategijaSections,
    practiceChapter(12,'Mreža parametara i izdvojeni test'),
    optimizacija2dStep,
    {...originalChapter('2-4/c3'),title:'Ponovljiva provera i dokumentacija',addedTheory:[
      'Za sledeću proveru zapišite datume trening i test perioda, mrežu kandidata, merilo izbora, troškove, pretpostavku o izvršenju i rezultat nezavisnog testa. Ako vremenski prozor pomerate, u svakom koraku parametre ponovo birate na ranijim podacima, zamrzavate ih i proveravate na kasnijim.'
    ]}
  ], 'Izaberite kombinaciju parametara sa mape, zapišite njen rezultat i rezultate dve susedne kombinacije, i tek nakon toga otkrijte rezultat testa.'),

  combinedLesson('rizik','Plan trgovine i rizik',
    'Ideju o ulaganju u akciju pretvaramo u odluku sa procenjenim ishodima, veličinom pozicije i jasno definisanim uslovom za promenu plana.',[
    originalChapter('3-2/c1'), originalChapter('3-2/c2'),
    {...originalChapter('3-3/c4'),addedTheory:[
      'Pre odluke navedite jedan dokaz koji podržava vašu tezu i jedan koji bi je oborio. Ako vas privlači isključivo mogućnost oporavka cene, proverite da li naplata potraživanja, zaduženost i normalizovana zarada vode istom zaključku.'
    ]}
  ], 'Predajte kratku investicionu belešku koja sadrži pretpostavke, računicu rizika, odluku i uslov koji bi je promenio.'),

  combinedLesson('dokumentacija','Dokumentacija strategije',
    'Struktura seminarskog rada, od teorije, modela, optimizacije i testa do programskog koda i literature, uz primer popunjenog šablona.',
    dokumentacijaSections, 'Predajte dokumentaciju svoje strategije prema šablonu, sa dvodimenzionalnim mapama optimizacije, tabelama najboljih kombinacija i testom na najmanje dva instrumenta.')
];

const legacyDestinations = {
  '1-1':'izvestaji', '1-2':'izvestaji/c4', '1-3':'izvestaji', '1-4':'izvestaji/c6',
  '2-1':'svece', '2-2':'indikatori', '2-3':'svece/c3', '2-4':'optimizacija/c5',
  '2-5':'svece/c7', '3-1':'izvestaji/c7', '3-2':'rizik', '3-3':'sentiment/c3',
  'termin-1':'uvod', 'termin-5':'trzista/c3', 'termin-6':'algoritamsko', 'termin-7':'svece',
  'termin-8':'indikatori', 'termin-9':'izvestaji', 'termin-10':'sentiment', 'termin-13':'dokumentacija',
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
  strategija:{home:'optimizacija', keys:['p12-trenddoji']}
};

const retainedChapters = new Map(course.flatMap(lesson=>lesson.sections.map((section,i)=>
  [section.sourceKey,lesson.id+'/c'+(i+1)])));

function coursePath(hash) {
  if (hash==='modul-programiranje') return 'prinosi';
  if (hash==='modul-analiza') return 'trzista';
  if (hash==='modul-strategije') return 'backtest';
  const previousModule=materialTopics.find(topic=>hash==='modul-'+topic.id);
  if (previousModule) return previousModule.lessons[0];
  const [base,part]=hash.split('/');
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
