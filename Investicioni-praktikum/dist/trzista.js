const marketChapters = [
 {
  sourceKey:'trzista-vreme',
  title:'Vremenska vrednost novca i finansijski sistem',
  text:[
   'Odakle dolazi cena akcije? Pođimo od firme kojoj je potreban novac za novu fabriku. Štediše raspolažu viškom sredstava, a firma ih traži. Ako firma uzme kredit, banka posreduje između štediša i zajmoprimca. Ako izda obveznice ili akcije, investitori finansiraju firmu kupovinom hartija. Obveznica daje ugovoreno potraživanje, dok akcija daje vlasnički udeo i pravo na preostalu vrednost nakon izmirenja obaveza.',
   'Tržište povezuje učesnike, usmerava kapital, otkriva cenu, daje mogućnost prodaje pre dospeća i omogućava prenos rizika. Ideal savršenog tržišta pretpostavlja mnogo učesnika, istovrsnu robu, dobru informisanost i slobodan ulaz. Stvarne berze imaju troškove i razlike u pristupu informacijama. Od lokalnog susreta kupaca i prodavaca do elektronske knjige naloga promenila se infrastruktura, dok je pitanje koje posmatramo isto: po kojoj ceni dve strane mogu da se dogovore?',
   'Za ulagača je važno kada će novac stići. Današnji iznos možete odmah uložiti, inflacija vremenom menja kupovnu moć, a buduća isplata može izostati. Uz stopu r po periodu i n perioda, prosta kamata daje FV = PV × (1 + nr), dok složena daje FV = PV × (1 + r)ⁿ. Da budući iznos prevedete na današnji, podelite ga sa (1 + r)ⁿ. U poređenju tokova koristite istu valutu, isti datum vrednovanja i stopu koja odgovara njihovom riziku i periodu.'
  ],
  example:'Uporedite 100.000 dinara danas i 110.000 dinara za godinu. Pri 8% buduća obećana uplata danas vredi približno 101.852 dinara. Pri 12% vredi približno 98.214. Odluka se menja kada stopa alternativnog ulaganja pređe 10%, ako su ostale pretpostavke iste.',
  lab:lab('Uporedite dve ponuđene isplate',[
   slider('Isplata za godinu, dinari',95000,125000,1000,110000),
   slider('Godišnja diskontna stopa, %',0,20,0.5,8)
  ],['Sadašnja vrednost buduće isplate','Razlika u odnosu na 100.000 danas'],(fv,rate)=>[fv/(1+rate/100),fv/(1+rate/100)-100000]),
  trap:'Razlikujte nominalnu i efektivnu stopu. Ako se nominalnih 6% pripisuje mesečno, efektivno je (1 + 0,06/12)¹² − 1, približno 6,17%. Stopa po periodu i broj perioda moraju biti usklađeni.'
 },
 {
  sourceKey:'trzista-nalozi',
  title:'Berza, knjiga naloga i cena izvršenja',
  text:[
   'Novac od nove emisije ide izdavaocu na primarnom tržištu. Kada postojeći vlasnik proda akciju drugom investitoru na sekundarnom tržištu, novac ide prodavcu. Tržište novca služi kratkoročnom finansiranju i obuhvata, recimo, trezorske zapise. Tržište kapitala okuplja akcije i dugoročniji dug. Valute, plemeniti metali, robe i kriptoimovina imaju sopstvena tržišta. Derivate odlikuje to što im vrednost zavisi od osnovice, kao što su akcija, kurs ili cena robe.',
   'Berza organizuje trgovanje, propisuje pravila uvrštenja i objavljuje informacije. Vanberzansko trgovanje, poznato kao OTC, odvija se kroz mrežu učesnika i može imati drugačiju transparentnost, standardizaciju i rizik druge strane. Kretanje od fizičkog parketa do elektronskog uparivanja omogućilo je centralnu knjigu naloga na mnogim berzama. London, Njujork i Beograd imaju različite lokalne sesije, pa „dnevno zatvaranje“ ima smisla tek kada znate berzu i vremensku zonu.',
   'U knjizi naloga bid je najviša ponuđena kupovna cena, ask najniža ponuđena prodajna cena. Razlika je spred. Kod prioriteta cene i vremena prednost ima povoljnija cena, a pri istoj ceni raniji nalog. Tržišna kupovina uzima raspoloživu količinu počev od najnižeg ask nivoa, dok kupovni limit postavlja najvišu prihvatljivu cenu. Ako na prihvatljivim nivoima nema dovoljno akcija, deo limita ostaje neizvršen.',
   'U kontinuiranom trgovanju svako uparivanje ima svoju cenu. U aukciji otvaranja nalozi se skupljaju unapred, pa se bira jedna cena koja maksimizuje mogući obim, uz dodatna pravila berze kada je više cena izjednačeno. Ako bi na 99 kupci uzeli 1.200 akcija, a prodavci ponudili 650, moguće je izvršiti 650. Ako na 100 kupci traže 900, a prodavci nude 800, izvršava se 800. Ako je na 101 moguće samo 600, među ove tri cene 100 postiže najveći obim.'
  ],
  example:'Poslednja transakcija bila je po 2.480 dinara, a prvi ask je 2.490. Kupovina 1.500 akcija uzima 600 po 2.490 i 900 po 2.495. Ponderisana cena iznosi 2.493 dinara. Kada model ulaz računa po poslednjoj transakciji, ovaj konkretan nalog potcenjuje trošak za 19.500 dinara pre provizije.',
  bookLab:true,
  trap:'Kad grafikon prikaže 2.480, ta cena opisuje izvršenu transakciju. Za sledeći nalog pogledajte raspoloživu dubinu, veličinu naloga, spred i proviziju. Na tankom tržištu isti signal može biti lako uočljiv i skup za izvršavanje.'
 },
 {
  sourceKey:'trzista-ucesnici',
  title:'Učesnici, Beogradska berza i devizna tržišta',
  text:[
   'Izdavalac pribavlja kapital i objavljuje informacije o poslovanju. Broker izvršava ili prosleđuje nalog za račun klijenta. Diler trguje za svoj račun, a market mejker kotira kupovnu i prodajnu stranu i upravlja zalihom hartija. Institucionalni investitori, kao što su fondovi i osiguravači, imaju različite ciljeve od malih investitora. Posle uparivanja sledi poravnanje, kada se razmenjuju novac i hartije, uz evidenciju vlasništva. Zato datum posla i datum poravnanja mogu biti različiti.',
   'Na primeru Srbije, Beogradska berza organizuje trgovanje, Komisija za hartije od vrednosti nadzire tržište kapitala, a Centralni registar vodi evidenciju i učestvuje u poravnanju. Narodna banka Srbije ima uloge u monetarnoj politici, bankarskom sistemu i deviznom tržištu. Istorijat i tržišni segmenti objašnjavaju razvoj domaćeg tržišta. Kroz fazu prikupljanja naloga, otvaranje, kontinuirano trgovanje i završetak sesije može se videti zašto jedan dnevni OHLC zapis sabira različite faze formiranja cene.',
   'BELEX15 prati odabrane likvidne akcije, dok BELEXline daje širi pogled na domaće tržište. Korpa i ponderi indeksa menjaju se kroz vreme. Prinos istorijske korpe zato računajte sa sastavom koji je važio tada. Pri kupovini preko brokera odvojite proviziju, minimalnu naknadu, razliku kupovne i prodajne cene i ostale troškove. Uz hipotetičku proviziju 0,5% i minimum 500 dinara, nalog od 10.000 dinara nosi trošak od 5%, a nalog od 400.000 trošak od 0,5%.',
   'Devizno tržište povezuje velike banke i dilere, kompanije kojima novac treba za međunarodna plaćanja, investitore, centralne banke i manje klijente. Devize predstavljaju potraživanja i stanje u stranoj valuti, a efektivni strani novac su novčanice i kovani novac. Kod EUR/USD, evro je bazna valuta, pa kotacija 1,10 znači 1,10 dolara za evro. Glavni parovi često uključuju dolar, a unakrsni par poput EUR/GBP ga izostavlja. Svaka transakcija ima dve valute, pa se njihovi udeli u deviznom prometu sabiraju do 200%.',
   'Spot je ugovor o razmeni po dogovorenom tekućem kursu. Forward unapred utvrđuje kurs razmene za kasniji datum. FX svop kombinuje dve razmene s različitim datumima, a opcija daje pravo na razmenu prema uslovima ugovora. Likvidnost se menja sa smenom azijske, evropske i američke sesije i njihovim preklapanjem. Međubankarske kotacije, kursevi za klijente i proizvodi sa polugom imaju različite uslove izvršenja, troškove i rizik.'
  ],
  example:'Kupite dolarsku akciju koja poraste 8%. Tokom istog perioda dolar oslabi 5% prema valuti u kojoj merite rezultat. Vrednost investicije u toj valuti menja se za 1,08 × 0,95 − 1 = 2,6%, pre naknada. Uporedite taj račun sa slučajem kada dolar ojača 5%.',
  lab:lab('Prinos akcije iz ugla domaćeg ulagača',[
   slider('Prinos akcije u stranoj valuti, %',-20,20,0.5,8),
   slider('Promena strane prema domaćoj valuti, %',-15,15,0.5,-5)
  ],['Prinos u domaćoj valuti, %','Razlika u odnosu na prinos akcije, p.p.'],
  (stock,fx)=>[stock+fx+stock*fx/100,fx+stock*fx/100]),
  trap:'Kod istorijskog poređenja koristite isti datum i smer kotacije. Prinos indeksa cena i ukupan prinos sa reinvestiranim dividendama odgovaraju različitim pitanjima.'
 },
 {
  sourceKey:'trzista-monetarno',
  title:'Kamate, monetarni sistem i reakcija tržišta',
  text:[
   'Centralna banka utiče na likvidnost i uslove finansiranja putem referentne stope, operacija na otvorenom tržištu, obavezne rezerve i stalnih olakšica. Kamatni koridor čine stope po kojima banke kod centralne banke mogu da plasiraju ili pribave sredstva preko noći. Viša očekivana putanja stopa može da poveća diskontnu stopu i smanji vrednost udaljenih tokova. Na deviznom tržištu reakcija zavisi i od toga šta je ranije ugrađeno u kotacije i kako se menja očekivana razlika stopa između zemalja.',
   'Pri prodaji deviza za domaću valutu centralna banka inicijalno povlači domaću likvidnost. Ako zatim domaćom operacijom vrati isti iznos likvidnosti, govorimo o sterilizovanoj intervenciji. U primeru iz nastave prodaja 100 miliona evra po kursu 117,50 povlači 11,75 milijardi dinara. Uporedite bilans pre i posle prodaje, pa dodajte domaću operaciju koja nadoknađuje likvidnost. Devizne rezerve su i dalje manje iako je prvi efekat na dinarsku likvidnost neutralisan.',
   'Svetski monetarni sistem može se pratiti od zlatnog standarda preko Breton Vudsa do savremenog fiat novca. U Breton Vudsu druge valute bile su vezane za dolar, a dolar je za zvanične strane držaoce imao vezu sa zlatom. Trifinova dilema opisuje tenziju između svetske potrebe za dolarskom likvidnošću i poverenja u konvertibilnost. Suspenzija konvertibilnosti 1971. bila je prelomna tačka prema fleksibilnijim režimima. Zlato ostaje deo rezervi i kada valuta nema zlatno pokriće. Srebro ima i značajnu industrijsku tražnju, pa najpre uporedite namenu i rizike oba metala.',
   'Fiat novac počiva na monetarnim institucijama i prihvatanju u platnom prometu. Monetarni agregati grupišu sredstva po likvidnosti, od novca za transakcije prema širim oblicima depozita. Obuhvat oznaka kao što su M1 i M2 zavisi od monetarnog područja. Uz godišnju inflaciju od 3% nominalnih 100 evra za deset godina ima kupovnu moć današnjih približno 74,41. Približnu razliku nominalne stope i inflacije možete proveriti tačno formulom (1 + nominalna stopa) / (1 + inflacija) − 1.',
   'Evro je rezultat evropske monetarne integracije, od ranijih oblika saradnje i ugovora iz Mastrihta do zajedničke monetarne politike, neopozivih kurseva konverzije i uvođenja gotovine. Zajednička valuta uklanja kursni rizik između nacionalnih valuta članica monetarne unije, dok razlike u riziku izdavalaca i finansiranju ostaju. Za domaćeg ulagača u evro imovinu i dalje je važan odnos EUR/RSD. Kada na grafikonu vidite jaz posle odluke centralne banke, spojite vreme objave, tržišna očekivanja i podatke o izvršenju pre nego što ga pripišete jednom uzroku.'
  ],
  example:'Obveznica plaća 50 na kraju prve godine i 1.050 na kraju druge. Izračunajte cenu pri zahtevanom prinosu 5% i 7%. Pri 5% iznosi 1.000, pri 7% oko 963,84. Zatim objasnite zašto ista promena stope jače utiče na udaljeniji tok.',
  lab:lab('Diskontovanje dva novčana toka',[
   slider('Zahtevani godišnji prinos, %',0,15,0.25,5)
  ],['Sadašnja vrednost kupona u godini 1','Sadašnja vrednost isplate u godini 2','Ukupna vrednost'],
  rate=>{const factor=1+rate/100;return [50/factor,1050/factor**2,50/factor+1050/factor**2];}),
  trap:'Uporedite najavu sa prethodnim očekivanjem. Ista odluka o kamati može imati različit efekat kada je iznenađenje i kada su je učesnici već uračunali u cenu.'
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
