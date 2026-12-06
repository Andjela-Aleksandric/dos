const originalLessons = [...fundamentals, ...technical, technicalLabLesson, ...synthesis];

function originalChapter(key) {
  const [id,part]=key.split('/c');
  const lesson=originalLessons.find(item=>item.id===id);
  return {...lesson.sections[Number(part)-1],sourceKey:key,refs:lesson.refs};
}

function practiceChapter(term,title) {
  return {title,pythonTerm:term,sourceKey:'termin-'+term,text:[dosTerms[term].theory],refs:[]};
}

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
    'Zašto organizaciju i tržište posmatramo kao sistem koji se menja kroz vreme, i kako se od više kriterijuma dolazi do jedne odluke.',
    uvodSections, 'Izaberi jedan investicioni problem, postavi bar četiri kriterijuma, normalizuj ih i uporedi poredak koji daju težinska suma i minimum.'),

  combinedLesson('statistika','Statistička analiza vremenskih serija',
    'Prinosi, raspodele, pokretni proseci i korelacija. Na kraju sve to radimo i u Pythonu na dve cenovne serije.',[
    ...statistikaSections,
    practiceChapter(2,'Python vežba: prinosi i volatilnost')
  ], 'Za dve serije prinosa izračunaj sredinu, medijanu, σ, asimetriju, spljoštenost i korelaciju. Napiši koju pretpostavku o normalnosti ne bi smela da koristiš.'),

  combinedLesson('pretprocesiranje','Pretprocesiranje podataka',
    'Šta radimo sa prazninama, ekstremima i različitim skalama, i kako da pritom ne „provirimo” u budućnost. Završavamo Python vežbom.',[
    ...pretprocesiranjeSections,
    practiceChapter(3,'Python vežba: praznine, podela i skaliranje')
  ], 'Napiši redosled koraka pripreme dnevnih podataka o akcijama i za svaki korak navedi šta se uči samo na treningu.'),

  combinedLesson('trzista','Finansijska tržišta i FOREX',
    'Od uloge finansijskog sistema i knjige naloga do valutnih parova, spreda, leveridža i vrsta naloga.',[
    ...marketChapters, ...forexSections
  ], 'Uzmi jednu poziciju na EUR/USD i napiši plan: tip naloga, ulaz, SL i TP i veličinu u lotovima tako da rizik bude 1% računa.'),

  combinedLesson('svece','Sveće, trend i obrasci',
    'Kako se trend vidi na grafikonu, šta nam pojedinačne sveće govore i kako proveravamo da li obrazac zaista nešto znači.',[
    {...originalChapter('2-1/c1'),title:'Trend, nivoi i vremenski okvir', addedTheory:[
      'Podršku i otpor posmatraj kao zone. Pre provere zapiši da li proboj traži samo dodir ili zatvaranje izvan zone. Pri promeni vremenskog okvira koristi samo završene sveće. Na primer, u sredu je poznata prošlonedeljna sveća, dok je zatvaranje tekuće nedelje još nepoznato.'
    ]},
    sveceSections[0], originalChapter('2-3/c2'), sveceSections[1],
    originalChapter('2-1/c2'), originalChapter('2-3/c3'), originalChapter('2-5/c1')
  ], 'Uporedi dva scenarija koja počinju istim hammerom. Za svaki zapiši uslov potvrde i prvu sveću koja ga ispunjava ili poništava.'),

  combinedLesson('indikatori','Tehnički indikatori',
    'Jednu cenovnu putanju čitamo kroz trend, zamah i volatilnost, pa iste ideje pretvaramo u precizna pravila.',[
    originalChapter('2-2/c1'), originalChapter('2-2/c2'), {...originalChapter('2-2/c3'),sourceVisuals:'macd'},
    {...originalChapter('2-2/c4'),sourceVisuals:'bolindzer',addedTheory:[
      'Za poređenje veličine dnevnih pomaka koristimo ATR. Prvo računamo true range kao maksimum dnevnog raspona i dve apsolutne razlike u odnosu na prethodno zatvaranje. Pokretno izglađivanje tog raspona daje ATR. Tako se u meri vidi i jaz između dve sesije.'
    ]},
    originalChapter('2-2/c5'), originalChapter('2-5/c2'), ...oscilatoriSections
  ], 'U simulatoru prati prva tri zatvaranja posle signala. Zapiši kada se okrenuo histogram MACD-a, kada je RSI prešao prag i da li je cena do tada potvrdila signal.'),

  combinedLesson('izvestaji','Fundamentalna analiza',
    'Odakle dolaze dobit i gotovina, koliko vredi kompanija i kako prepoznati akciju koja samo izgleda jeftino.',[
    {...originalChapter('1-1/c2'),addedTheory:[
      'Bilans uspeha opisuje prihod i troškove perioda. Bilans stanja pokazuje imovinu i obaveze na određeni datum. Novčani tokovi povezuju početnu i završnu gotovinu kroz poslovanje, ulaganja i finansiranje. Zato istu prodaju pratimo kroz dobit, potraživanja i eventualnu naplatu.'
    ]},
    originalChapter('1-1/c3'),
    {...originalChapter('1-1/c4'),addedTheory:[
      'Uz računicu pogledaj kada su podaci objavljeni. U istorijskoj analizi izveštaj ulazi u odluku tek od dana kada je bio dostupan.'
    ]},
    originalChapter('1-2/c1'), originalChapter('1-2/c3'), originalChapter('1-4/c1'), originalChapter('3-1/c2')
  ], 'Izaberi akciju sa niskim P/E. Proveri novčani tok, ROIC i dve crvene zastavice, pa napiši da li je jeftina ili samo izgleda jeftino.'),

  combinedLesson('sentiment','Sentiment i ponašanje investitora',
    'Kako se meri raspoloženje tržišta, kada ga čitamo „naopako” i koje nas pristrasnosti same navode na loše odluke.',[
    sentimentStep, {...sentimentChapter,sourceKey:'sentiment',refs:[['Kirkpatrick i Dahlquist · Sentiment',kdPreview+'ch07.html']]},
    originalChapter('3-3/c1'), originalChapter('3-3/c3')
  ], 'Sastavi indeks sentimenta od tri pokazatelja i napiši kako bi ga koristila kao filter, uz dnevnik odluka u kome beležiš sopstvene pristrasnosti.'),

  combinedLesson('algoritamsko','Algoritamsko trgovanje',
    'Pravilo trgovanja zapisano tako precizno da ga može izvršiti računar, i pretpostavke bez kojih test na istoriji ne znači mnogo.',
    algoritamskoSections, 'Zapiši verbalni opis, pseudokod i dijagram toka jedne strategije sa jednom pozicijom i proveri je u simulaciji bar po bar.'),

  combinedLesson('backtest','Backtest i merenje performansi',
    'Od hipoteze o oporavku posle pada do pravila sa troškovima, pa do brojeva koji kažu koliko je strategija zaista dobra.',[
    practiceChapter(4,'Hipoteza i pravilo posle pada'),
    originalChapter('2-5/c3'),
    practiceChapter(11,'Poređenje Python strategija'),
    ...performanseSections
  ], 'Uporedi pravilo posle pada i RSI sa trend filterom na istom periodu: broj naloga, neto prinos, profitni faktor i maksimalni pad.'),

  combinedLesson('optimizacija','Strategija i optimizacija',
    'Kompletna strategija od opisa do testa, zatim izbor parametara tako da rezultat preživi i period koji nismo gledali.',[
    ...strategijaSections,
    practiceChapter(12,'Mreža parametara i izdvojeni test'),
    optimizacija2dStep,
    {...originalChapter('2-4/c3'),title:'Ponovljiva provera i dokumentacija',addedTheory:[
      'Za sledeću proveru zapiši datume treninga i testa, mrežu kandidata, merilo izbora, trošak, pretpostavku izvršenja i rezultat nezavisnog testa. Ako pomeraš vremenski prozor, u svakom koraku ponovo biraš parametre na ranijim podacima, zamrzavaš ih i proveravaš na kasnijim.'
    ]}
  ], 'Izaberi kombinaciju sa mape, zapiši rezultat za nju i dve susedne vrednosti, pa tek onda otkrij test.'),

  combinedLesson('rizik','Plan trgovine i rizik',
    'Ideju o akciji pretvaramo u odluku sa procenjenim ishodima, veličinom pozicije i jasnim uslovom za promenu plana.',[
    originalChapter('3-2/c1'), originalChapter('3-2/c2'),
    {...originalChapter('3-3/c4'),addedTheory:[
      'Pre odluke navedi jedan dokaz koji ide u prilog tezi i jedan koji bi je oborio. Ako te privlači samo oporavak cene, proveri da li naplata, dug i normalizovana zarada daju isti zaključak.'
    ]}
  ], 'Predaj kratku investicionu belešku sa pretpostavkama, računicom rizika, odlukom i uslovom koji bi je promenio.'),

  combinedLesson('dokumentacija','Dokumentacija strategije',
    'Kako izgleda seminarski rad: teorija, model, optimizacija, test, kod i literatura, uz kontrolnu listu i šablon.',
    dokumentacijaSections, 'Predaj dokumentaciju svoje strategije po šablonu, sa 2D mapama optimizacije, tabelama najboljih kombinacija i testom na bar dva instrumenta.')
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
