const marketChapters = [
 {
  sourceKey:'trzista-vreme',
  title:'Vremenska vrednost novca i finansijski sistem',
  text:[
   'Odakle zapravo dolazi cena akcije? Pođimo od preduzeća kome je potreban novac za izgradnju nove fabrike, dok s druge strane štediše raspolažu viškom sredstava. Ako preduzeće uzme kredit, banka posreduje između štediša i zajmoprimca, a ako izda obveznice ili akcije, investitori ga finansiraju neposredno, kupovinom hartija od vrednosti. Pri tome obveznica donosi ugovoreno potraživanje, dok akcija predstavlja vlasnički udeo i pravo na vrednost koja preostaje nakon izmirenja svih obaveza.',
   'Tržište povezuje učesnike, usmerava kapital ka najproduktivnijim upotrebama, otkriva cenu, omogućava prodaju hartije pre dospeća i prenos rizika. Model savršenog tržišta pretpostavlja veliki broj učesnika, homogenu robu, potpunu informisanost i slobodan ulaz, dok stvarne berze imaju transakcione troškove i razlike u pristupu informacijama. Infrastruktura se razvila od lokalnog susreta kupaca i prodavaca do elektronske knjige naloga, ali je osnovno pitanje ostalo isto, a to je po kojoj ceni dve strane mogu da se dogovore.',
   'Za investitora nije svejedno kada će novac stići, jer današnji iznos može odmah uložiti, inflacija vremenom smanjuje kupovnu moć, a buduća isplata uvek nosi rizik da izostane. Uz stopu r po periodu i n perioda, prosta kamata daje FV = PV × (1 + nr), a složena FV = PV × (1 + r)ⁿ, dok se budući iznos na današnju vrednost svodi deljenjem sa (1 + r)ⁿ. Pri poređenju novčanih tokova zato koristite istu valutu, isti datum vrednovanja i diskontnu stopu koja odgovara njihovom riziku i trajanju.'
  ],
  example:'Uporedimo 100.000 dinara danas i 110.000 dinara za godinu dana. Pri stopi od 8% obećana buduća uplata danas vredi približno 101.852 dinara, pa je bolja od trenutne isplate, ali pri stopi od 12% vredi svega oko 98.214 dinara. Odluka se, dakle, menja kada prinos alternativnog ulaganja pređe 10%, pod uslovom da su ostale pretpostavke nepromenjene.',
  lab:lab('Uporedite dve ponuđene isplate',[
   slider('Isplata za godinu, dinari',95000,125000,1000,110000),
   slider('Godišnja diskontna stopa, %',0,20,0.5,8)
  ],['Sadašnja vrednost buduće isplate','Razlika u odnosu na 100.000 danas'],(fv,rate)=>[fv/(1+rate/100),fv/(1+rate/100)-100000]),
  trap:'Razlikujte nominalnu i efektivnu kamatnu stopu, jer ako se nominalnih 6% godišnje pripisuje mesečno, efektivna godišnja stopa iznosi (1 + 0,06/12)¹² − 1, odnosno približno 6,17%. Stopa po periodu i broj perioda moraju uvek biti međusobno usklađeni.'
 },
 {
  sourceKey:'trzista-nalozi',
  title:'Berza, knjiga naloga i cena izvršenja',
  text:[
   'Na primarnom tržištu novac od nove emisije ide izdavaocu, dok na sekundarnom tržištu, kada postojeći vlasnik proda akciju drugom investitoru, novac ide prodavcu. Tržište novca služi kratkoročnom finansiranju i obuhvata instrumente poput trezorskih zapisa, a tržište kapitala okuplja akcije i dugoročni dug. Valute, plemeniti metali, robe i kriptoimovina imaju sopstvena tržišta, a derivate odlikuje to što njihova vrednost zavisi od neke osnovice, kao što su akcija, devizni kurs ili cena robe.',
   'Berza organizuje trgovanje, propisuje pravila uvrštenja i objavljuje informacije, dok se vanberzansko (OTC) trgovanje odvija kroz mrežu učesnika i može se razlikovati po transparentnosti, stepenu standardizacije i riziku druge ugovorne strane. Prelazak sa fizičkog parketa na elektronsko uparivanje omogućio je centralnu knjigu naloga na mnogim berzama. Pošto London, Njujork i Beograd imaju različite lokalne sesije, pojam „dnevnog zatvaranja“ ima smisla tek kada su poznati berza i vremenska zona.',
   'U knjizi naloga bid je najviša ponuđena kupovna cena, a ask najniža ponuđena prodajna cena, dok se razlika između njih naziva spred. Po pravilu prioriteta cene i vremena prednost ima povoljnija cena, a pri istoj ceni raniji nalog. Tržišni nalog za kupovinu preuzima raspoloživu količinu počevši od najnižeg ask nivoa, dok limit nalog određuje najvišu prihvatljivu cenu, pa ako na prihvatljivim nivoima nema dovoljno akcija, deo limit naloga ostaje neizvršen.',
   'U kontinuiranom trgovanju svako uparivanje ima sopstvenu cenu, dok se u aukciji otvaranja nalozi prikupljaju unapred i bira se jedinstvena cena koja maksimizuje mogući obim, uz dodatna pravila berze kada više cena daje isti obim. Ako bi na ceni 99 kupci tražili 1.200 akcija, a prodavci nudili 650, moglo bi se izvršiti 650 akcija. Na ceni 100, uz tražnju od 900 i ponudu od 800, izvršava se 800 akcija, dok je na ceni 101 moguće izvršiti samo 600. Među ove tri cene, dakle, cena 100 postiže najveći obim i postaje cena otvaranja.'
  ],
  example:'Poslednja transakcija izvršena je po ceni od 2.480 dinara, a najbolja prodajna cena iznosi 2.490. Kupovina 1.500 akcija preuzima 600 akcija po 2.490 i 900 po 2.495, pa ponderisana cena iznosi 2.493 dinara. Model koji ulaz računa po ceni poslednje transakcije u ovom konkretnom slučaju potcenjuje trošak za 19.500 dinara, i to pre provizije.',
  bookLab:true,
  trap:'Cena od 2.480 koju prikazuje grafikon opisuje već izvršenu transakciju. Za sledeći nalog zato morate pogledati raspoloživu dubinu knjige, veličinu sopstvenog naloga, spred i proviziju, jer na plitkom tržištu signal može biti lako uočljiv, a istovremeno skup za izvršenje.'
 },
 {
  sourceKey:'trzista-ucesnici',
  title:'Učesnici, Beogradska berza i devizna tržišta',
  text:[
   'Izdavalac pribavlja kapital i objavljuje informacije o poslovanju, broker izvršava ili prosleđuje nalog za račun klijenta, a diler trguje za sopstveni račun. Market mejker istovremeno kotira kupovnu i prodajnu cenu i upravlja zalihom hartija, dok institucionalni investitori, poput fondova i osiguravajućih društava, imaju drugačije ciljeve od malih investitora. Nakon uparivanja sledi poravnanje, u kome se razmenjuju novac i hartije i evidentira vlasništvo, zbog čega se datum zaključenja posla i datum poravnanja mogu razlikovati.',
   'U Srbiji Beogradska berza organizuje trgovanje, Komisija za hartije od vrednosti nadzire tržište kapitala, a Centralni registar vodi evidenciju vlasništva i učestvuje u poravnanju, dok Narodna banka Srbije ima ključnu ulogu u monetarnoj politici, bankarskom sistemu i na deviznom tržištu. Kroz faze prikupljanja naloga, otvaranja, kontinuiranog trgovanja i završetka sesije može se videti zašto jedan dnevni OHLC zapis sažima nekoliko različitih faza formiranja cene.',
   'Indeks BELEX15 prati odabrane likvidne akcije, dok BELEXline pruža širi pogled na domaće tržište. Pošto se sastav i ponderi indeksa menjaju kroz vreme, prinos istorijske korpe treba računati sa sastavom koji je tada važio. Pri kupovini preko brokera odvojeno posmatrajte proviziju, minimalnu naknadu, razliku između kupovne i prodajne cene i ostale troškove, jer uz hipotetičku proviziju od 0,5% i minimalnu naknadu od 500 dinara nalog od 10.000 dinara nosi trošak od čak 5%, dok nalog od 400.000 dinara nosi svega 0,5%.',
   'Devizno tržište povezuje velike banke i dilere, kompanije kojima je strana valuta potrebna za međunarodna plaćanja, investitore, centralne banke i manje klijente. Devize su potraživanja i sredstva na računima u stranoj valuti, dok efektivni strani novac čine novčanice i kovani novac. Kod para EUR/USD evro je bazna valuta, pa kotacija 1,10 znači 1,10 dolara za jedan evro. Glavni parovi po pravilu uključuju dolar, dok ga unakrsni parovi poput EUR/GBP izostavljaju, a pošto svaka transakcija uključuje dve valute, njihovi udeli u deviznom prometu sabiraju se do 200%.',
   'Spot ugovor predstavlja razmenu po dogovorenom tekućem kursu, forward unapred utvrđuje kurs za razmenu na kasniji datum, FX svop kombinuje dve razmene sa različitim datumima, a opcija daje pravo na razmenu prema uslovima ugovora. Likvidnost se menja tokom dana sa smenom azijske, evropske i američke sesije, a najveća je u periodima njihovog preklapanja. Međubankarske kotacije, kursevi za klijente i proizvodi sa polugom razlikuju se po uslovima izvršenja, troškovima i riziku.'
  ],
  example:'Pretpostavimo da kupite akciju denominovanu u dolarima koja poraste 8%, dok u istom periodu dolar oslabi 5% prema valuti u kojoj merite rezultat. Vrednost investicije u vašoj valuti tada se menja za 1,08 × 0,95 − 1 = 2,6% pre naknada, pa je valutni gubitak pojeo više od polovine prinosa. Uporedite ovaj rezultat sa slučajem u kome dolar ojača 5%.',
  lab:lab('Prinos akcije iz ugla domaćeg ulagača',[
   slider('Prinos akcije u stranoj valuti, %',-20,20,0.5,8),
   slider('Promena strane prema domaćoj valuti, %',-15,15,0.5,-5)
  ],['Prinos u domaćoj valuti, %','Razlika u odnosu na prinos akcije, p.p.'],
  (stock,fx)=>[stock+fx+stock*fx/100,fx+stock*fx/100]),
  trap:'Pri istorijskom poređenju koristite isti datum i isti smer kotacije, i imajte na umu da prinos cenovnog indeksa i ukupan prinos sa reinvestiranim dividendama odgovaraju na različita pitanja.'
 },
 {
  sourceKey:'trzista-monetarno',
  title:'Kamate, monetarni sistem i reakcija tržišta',
  text:[
   'Centralna banka utiče na likvidnost i uslove finansiranja putem referentne kamatne stope, operacija na otvorenom tržištu, obavezne rezerve i stalnih olakšica, pri čemu kamatni koridor čine stope po kojima banke kod centralne banke mogu da plasiraju ili pribave sredstva preko noći. Viša očekivana putanja kamatnih stopa povećava diskontnu stopu i smanjuje sadašnju vrednost udaljenih novčanih tokova. Na deviznom tržištu reakcija zavisi i od toga šta je već bilo ugrađeno u kotacije i kako se menja očekivana razlika kamatnih stopa između zemalja.',
   'Kada centralna banka prodaje devize za domaću valutu, ona u prvom koraku povlači domaću likvidnost iz sistema, a ako zatim domaćom operacijom vrati isti iznos likvidnosti, govorimo o sterilizovanoj intervenciji. U primeru sa nastave prodaja 100 miliona evra po kursu od 117,50 povlači 11,75 milijardi dinara. Uporedite bilans centralne banke pre i posle prodaje, a zatim dodajte domaću operaciju koja nadoknađuje likvidnost, i uočite da su devizne rezerve i dalje manje, iako je prvobitni efekat na dinarsku likvidnost neutralisan.',
   'Razvoj svetskog monetarnog sistema može se pratiti od zlatnog standarda, preko Breton Vudskog sistema, do savremenog fiat novca. U Breton Vudskom sistemu ostale valute bile su vezane za dolar, a dolar je za zvanične strane držaoce bio konvertibilan u zlato. Trifinova dilema opisuje napetost između svetske potrebe za dolarskom likvidnošću i poverenja u tu konvertibilnost, a suspenzija konvertibilnosti 1971. godine bila je prelomna tačka ka fleksibilnijim režimima. Zlato i danas ostaje deo deviznih rezervi, iako valute više nemaju zlatno pokriće, dok srebro ima i značajnu industrijsku tražnju, pa pre poređenja ova dva metala razmotrite njihovu namenu i rizike.',
   'Fiat novac počiva na poverenju u monetarne institucije i na prihvatanju u platnom prometu. Monetarni agregati grupišu sredstva prema likvidnosti, od novca za transakcije do širih oblika depozita, a obuhvat oznaka poput M1 i M2 zavisi od monetarnog područja. Uz godišnju inflaciju od 3%, nominalnih 100 evra za deset godina imaće kupovnu moć današnjih približno 74,41 evra. Približnu razliku nominalne stope i inflacije možete precizno proveriti formulom (1 + nominalna stopa) / (1 + inflacija) − 1.',
   'Evro je rezultat dugog procesa evropske monetarne integracije, od ranijih oblika saradnje i Ugovora iz Mastrihta do zajedničke monetarne politike, neopozivih kurseva konverzije i uvođenja gotovine. Zajednička valuta uklanja kursni rizik između nacionalnih valuta zemalja članica, ali razlike u riziku izdavalaca i uslovima finansiranja ostaju, a za domaćeg investitora u imovinu denominovanu u evrima i dalje je važan kurs EUR/RSD. Kada na grafikonu uočite jaz posle odluke centralne banke, povežite vreme objave, tržišna očekivanja i podatke o izvršenju pre nego što ga pripišete jednom uzroku.'
  ],
  example:'Obveznica isplaćuje 50 na kraju prve godine i 1.050 na kraju druge. Izračunajte njenu cenu pri zahtevanom prinosu od 5% i od 7%, pri čemu pri stopi od 5% cena iznosi tačno 1.000, a pri 7% oko 963,84, a zatim objasnite zašto ista promena stope snažnije utiče na sadašnju vrednost udaljenijeg novčanog toka.',
  lab:lab('Diskontovanje dva novčana toka',[
   slider('Zahtevani godišnji prinos, %',0,15,0.25,5)
  ],['Sadašnja vrednost kupona u godini 1','Sadašnja vrednost isplate u godini 2','Ukupna vrednost'],
  rate=>{const factor=1+rate/100;return [50/factor,1050/factor**2,50/factor+1050/factor**2];}),
  trap:'Najavu uvek uporedite sa prethodnim očekivanjem tržišta, jer ista odluka o kamatnoj stopi može imati sasvim različit efekat kada predstavlja iznenađenje i kada su je učesnici već uračunali u cenu.'
 }
].map(chapter=>({...chapter,refs:[]}));

const orderBook = [[2490,600],[2495,1200],[2505,900]];

function executeBookOrder(size, limit) {
  let filled=0, value=0;
  const executions=orderBook.map(([price,available])=>{
    const quantity=price<=limit?Math.min(size-filled,available):0;
    filled+=quantity;
    value+=quantity*price;
    return [price,available,quantity];
  });
  return {executions,filled,value,average:filled?value/filled:null};
}

function renderBookLab(key) {
  return `<section class="lab book-lab" id="knjiga-${key}">
    <h3>Isprobajte nalog za kupovinu</h3>
    <p>Najbolji bid je 2.480, a najbolji ask 2.490 dinara. Prvo pošaljite tržišni nalog za 1.500 akcija, pa postavite limit od 2.490 i uporedite rezultat.</p>
    <div class="lab-controls">
      <label>Količina akcija <input data-quantity type="range" min="100" max="3200" step="100" value="1500"> <output data-quantity-label>1.500</output></label>
      <label>Vrsta naloga <select data-order><option value="market">Tržišni nalog</option><option value="2490">Limit 2.490</option><option value="2495">Limit 2.495</option><option value="2480">Limit 2.480</option></select></label>
    </div>
    <div class="table-wrap"><table><caption>Prodajna strana knjige naloga</caption><thead><tr><th scope="col">Cena, dinari</th><th scope="col">Ponuđeno</th><th scope="col">Izvršeno</th><th scope="col">Udeo izvršene količine</th></tr></thead><tbody></tbody></table></div>
    <p class="status" role="status" data-book-result></p>
  </section>`;
}

function bindBookLab(key) {
  const root=byId('knjiga-'+key);
  const size=root.querySelector('[data-quantity]');
  const order=root.querySelector('[data-order]');
  const update=()=>{
    const quantity=Number(size.value);
    const {executions,filled,value,average}=executeBookOrder(quantity,order.value==='market'?Infinity:Number(order.value));
    root.querySelector('[data-quantity-label]').textContent=num(quantity);
    root.querySelector('tbody').innerHTML=executions.map(([price,available,matched])=>`<tr><th scope="row">${num(price)}</th><td>${num(available)}</td><td>${num(matched)}</td><td><meter min="0" max="${available}" value="${matched}" aria-label="Izvršeno ${num(matched)} od ${num(available)} akcija"></meter></td></tr>`).join('');
    const summary=average===null?'Nema izvršenja po zadatom limitu.':`Prosečna cena ${num(average)} dinara. Vrednost kupovine ${num(value)} dinara pre provizije.`;
    root.querySelector('[data-book-result]').textContent=`Izvršeno ${num(filled)} od ${num(quantity)} akcija. ${summary}`;
  };
  size.addEventListener('input',update);
  order.addEventListener('change',update);
  update();
}
