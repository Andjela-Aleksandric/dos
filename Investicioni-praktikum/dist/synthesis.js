const ORDERS = ['Investor.gov · Stop, stop-limit i trailing stop nalozi','https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15'];
const BEHAVIOR = ['Investor.gov · Obrasci ponašanja investitora','https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-72'];
const synthesis = [
{
 module:3,id:'3-1',title:'Spajanje analiza i prepoznavanje value trap-a',
 intro:'Izgradi tezu o vrednosti, proveri šta bi je opovrglo i odvojeno proceni da li su uslovi za ulaz dovoljno jasni.',
 refs:[VAL,SEC,SNOOP],
 sections:[
 s('Od biznisa do raspona vrednosti',[
 'Formuliši kako firma generiše gotovinu, šta je tržište možda već ugradilo u cenu i koji dokaz bi promenio tvoju procenu. Koristi normalizovane zarade ili novčane tokove i tri scenarija. Pretpostavke o marži, količini, obrtnom kapitalu i reinvestiranju moraju biti međusobno usklađene.',
 'U jednostavnom modelu možeš pomnožiti normalizovani razvodnjeni EPS očekivanim P/E da proceniš vrednost po akciji. U DCF-u tokove pre finansiranja diskontuješ WACC-om i od vrednosti poslovanja prelaziš na kapital odgovarajućim korekcijama neto duga i drugih stavki. Tokove koji pripadaju akcionarima diskontuješ troškom sopstvenog kapitala. U oba modela procena može biti snažno osetljiva na pretpostavke.'
 ],'EPS 2,50 uz P/E 12× daje 30 u stresu. EPS 4 uz P/E 15× daje baznih 60. EPS 4,80 uz P/E 17× daje 81,60 u jačem scenariju. Na tržišnoj ceni od 48, ishod zavisi od toga koji scenario dobije težinu i kako se rizik meri.','Precizan iznos procene može prikriti širok raspon. Istorijski P/E treba obrazložiti u odnosu na sadašnji rast, povrat na kapital, ciklus i rizik.',[
 q('Koji model ispravno uparuje tok i stopu?', ['Tok pre finansiranja i WACC','Tok pre finansiranja i stopa dividende','Tok akcionarima i stopa na gotovinu','Neto dobit i ATR'],0,'Tokove raspoložive finansijerima poslovanja uparuješ s ponderisanim troškom kapitala.'),
 q('Koliko vredi akcija u primeru uz normalizovani EPS 4 i P/E 15×?', ['15','19','48','60'],3,'4 × 15 = 60.')
 ],{chart:bars('Vrednost po akciji u tri scenarija',[['Stresni',30],['Bazni',60],['Jači',81.6]],'€')}),
 s('Value trap · Kako proveravaš privid jeftinoće',[
 'Value trap nastaje kada niska cena u odnosu na prijavljenu zaradu, imovinu ili prošlu cenu prikriva trajno pogoršanje mogućnosti zarade. Uporedi finansijske izveštaje prema ranijim lekcijama. Posebno ispitaj stabilnost marži, kvalitet prihoda, potreban CapEx, tehničku zamenu proizvoda i sposobnost refinansiranja.',
 'Napiši šta bi opravdalo nižu cenu. Slaba godina zbog privremenog remonta traži drugačiju reakciju od trajnog gubitka najvećeg kupca. Definiši signal oporavka po poslovnom pokazatelju i rok za proveru. Tehnička podrška može služiti za detaljnije posmatranje načina ulaza, dok se uzrok niske cene ispituje u poslovnim podacima.'
 ],'Dve firme koštaju 48. A ima trajno održiv EPS 4 i stabilnu naplatu. B ima prijavljeni EPS 6 na vrhuncu ciklusa i procenjeni normalizovani EPS 2,50. Prijavljeni P/E firme B je 8×, a normalizovani 19,2×.','Veliki pad sa istorijskog maksimuma i nizak trailing P/E mogu biti dve posledice istog slabljenja, pa njihovo slaganje nije nezavisan dokaz jeftinoće.',[
 q('Cena je 48, prijavljeni EPS 6, normalizovani EPS 2,50. Koliki je P/E na normalizovanom EPS-u?', ['8×','12×','19,2×','24×'],2,'48 / 2,50 = 19,2×.'),
 q('Koji podatak najbolje razlikuje privremenu slabost od trajnog problema kod dobavljača sa jednim velikim kupcem?', ['Dnevna senka sveće','Stanje obima trgovanja','Razlozi promene ugovora i mogućnost nadoknade izgubljene prodaje','Cena pre pet godina'],2,'Ekonomika odnosa sa kupcem i zamena prodaje direktno utiču na buduće tokove.')
 ],{table:table(['Kompanija','Cena','Prijavljeni EPS','Normalizovani EPS','Normalizovani P/E'],[['A','48','4','4','12×'],['B','48','6','2,50','19,2×']])}),
 s('Kompletan plan · Teza, katalizator i izvršenje',[
 'Zapiši tezu u formatu tvrdnja, dokaz, konkurentsko objašnjenje i uslov invalidacije. Dodaj katalizator i rok, poput naplate potraživanja u narednom izveštaju. Odvojeno definiši tehnički scenario, nivo ulaza, stop prema cenovnoj strukturi, cilj i uslove za odluku da preskočiš priliku.',
 'Razlikuj invalidaciju pozicije na grafikonu i invalidaciju fundamentalne teze. Cena može probiti tehnički nivo dok se poslovna pretpostavka još testira. Isto tako, iznenadni gubitak ključnog kupca može oboriti poslovnu tezu dok je cena još iznad tehničke zone. U oba slučaja zabeleži koju odluku pravilo traži.'
 ],'Simulirana firma sa baznom vrednošću 60 kotira na 48. Dnevna zona je od 46 do 48. Planirani ulaz je 49 po potvrdi, tehnička invalidacija 45, cilj 58, a objava rezultata je sutra. Uz izvršenje na pomenutim nivoima plan nudi potencijal +9 uz −4 po akciji. Zbog objave izračunaj i rezultat pri otvaranju na 40.','Bazna vrednost je procena višeg horizonta. Cilj iz plana izvršenja mora biti dostižan unutar horizonta i uz relevantne troškove, događaje i likvidnost.',[
 q('Ulaz 49, cilj 58, stop 45. Kolika je nominalna nagrada po jedinici planiranog rizika?', ['1,0×','1,5×','2,25×','4,0×'],2,'Nagrada je 9, a planirani rizik 4. Odnos je 2,25.'),
 q('Posle objave se potvrdi trajan gubitak glavnog kupca, ali cena je još iznad stopa. Šta prvo proveravaš?', ['Da li je fundamentalni uslov invalidacije ispunjen','Samo trenutni RSI','Da li je kupovna cena ista','Da li je jedan dan nedovoljan za bilo kakvu proveru'],0,'Direktan dokaz o promeni poslovanja prvo se upoređuje sa tezom.')
 ],{chart:line('Od zone između 46 i 48 do uslova iz scenarija',[{name:'Cena do odluke',values:[51,49,47,46.5,48,49]}],[{name:'Cilj iz plana',value:58},{name:'Stop iz plana',value:45}])})
 ]},
{
 module:3,id:'3-2',title:'Rizik, veličina pozicije i izlaz',
 intro:'Prevedi distancu do stopa i moguće nepovoljne ishode u veličinu pozicije. Odvoj rizik po poziciji od rizika celog portfolija.',
 refs:[ORDERS,SNOOP],
 sections:[
 s('Risk-to-reward i očekivana vrednost',[
 'Ovde koristimo nagrada/rizik. Za long poziciju nominalna nagrada je cilj − ulaz, a planirani rizik ulaz − stop. Ako koristiš zapis rizik:nagrada, npr. 1:2,5, u račun očekivane vrednosti i dalje idu stvarni iznosi i empirijski ishodi. Uz dve moguće isplate, očekivanje po akciji je p × prosečan dobitak − (1 − p) × prosečan gubitak − prosečan trošak po akciji.',
 'Sa simetričnim troškom koji plaćaš po trgovini, prag uspešnosti je (gubitak + trošak)/(dobitak + gubitak), ako su dobitak i gubitak bruto. U stvarnosti postoji više ishoda, poput delimičnog izlaska, vremenskog stopa i gap-a. Za očekivanje koristi realizovanu statistiku ili razuman raspon scenarija.'
 ],'Ulaz je 50, stop 47, a cilj 57,50. Nominalna nagrada/rizik = 7,50 / 3 = 2,5. Bez troškova prag uspešnosti je 3 / 10,50 ≈ 28,57%. Uz trošak 0,30 po akciji prag raste na oko 31,43%.','Atraktivan odnos ne znači atraktivnu trgovinu ako se cilj retko realizuje ili ako su realni gubici zbog neizvršenja i klizanja veći od modeliranih.',[
 q('Bruto dobitak 7,50, bruto gubitak 3, trošak 0,30. Koliki je približan prag uspešnosti?', ['25%','28,57%','31,43%','40%'],2,'(3 + 0,30) / (7,50 + 3) ≈ 31,43%.'),
 q('Pri verovatnoći dobitka 40%, bruto dobitku 7,50, bruto gubitku 3 i trošku 0,30, koliki je očekivani rezultat po akciji?', ['−0,30','0,90','1,20','3,00'],1,'0,4 × 7,50 − 0,6 × 3 − 0,30 = 0,90.')
 ],{lab:lab('Očekivanje po akciji uz dobitak 7,50 i gubitak 3',[
 slider('Stopa dobitnih ishoda, %',10,85,1,40),slider('Trošak po akciji, €',0,1,0.05,0.3)
 ],['Očekivani rezultat, €','Prag uspešnosti, %'],(p,c)=>[p/100*7.5-(1-p/100)*3-c,100*(3+c)/10.5])}),
 s('Veličina pozicije i gubitak u stresu',[
 'Najpre odredi novčani budžet rizika i nivo invalidacije. Broj akcija = ceo deo budžeta rizika / (udaljenost do stopa + procenjeni varijabilni trošak po akciji), posle izdvajanja fiksnih troškova ako ih ima. Zatim primeni ograničenje nominalne izloženosti, raspoloživa sredstva, veličinu lota i likvidnost.',
 'Dodaj stres scenario bez izvršenja na stop ceni. Kod više pozicija meri zajedničku izloženost istom sektoru, faktoru, valuti ili događaju. Korelacije u stresu mogu ojačati. Budžet jedne trgovine je lokalno ograničenje, dok ukupan portfolio zahteva procenu istovremenog gubitka.'
 ],'Na portfoliju 10.000, ilustrativni budžet od 0,75% iznosi 75. Uz ulaz 50, stop 47 i trošak 0,20 po akciji, račun daje ⌊75/3,20⌋ = 23 akcije. Ako se izvrši na 42, približni gubitak je 23 × 8,20 = 188,60.','Prevelika nominalna pozicija može nastati kad je stop veoma blizu. Ograniči veličinu i po nominalnom iznosu i po stres gubitku, uz pretpostavku da se normalno izvršenje ponekad razlikuje od plana.',[
 q('Budžet je 75, a rizik sa troškovima 3,20 po akciji. Najviše celih akcija prema tom budžetu je…', ['22','23','24','25'],1,'23 × 3,20 = 73,60. Sledeća akcija bi podigla planirani rizik iznad 75.'),
 q('Tri pozicije su u istom sektoru i osetljive su na isti događaj. Šta proveravaš?', ['Samo pojedinačni stop','Zajednički stres gubitak i koncentraciju','Samo zbir dividendi','Samo broj simbola u portfoliju'],1,'Više tickera može imati sličnu izloženost, pa iskusiš istovremene gubitke.')
 ],{table:table(['Po 23 akcije','Izvršenje','Gubitak sa 0,20 troška/akciji'],[['Po planu','47','73,60 €'],['Gap naniže','42','188,60 €']])}),
 s('Stop-loss, take-profit i plan izvršenja',[
 'Stop-market se po aktivaciji uglavnom pretvara u tržišni nalog. Izvršenje zavisi od dostupnih cena. Stop-limit nakon aktivacije postavlja limit sa rizikom da ostane bez izvršenja. Tačni uslovi aktiviranja i dostupnost naloga zavise od brokera i tržišta. Proveri vreme trgovanja, spread, dubinu i očekivane objave.',
 'Cilj definiši po zoni, odnosu nagrade i rizika ili vremenskom uslovu. U plan upiši šta radiš ako cena stagnira, dođe do delimičnog izvršenja ili se teza promeni. Prati razliku između planirane i ostvarene cene. Analiziraj i trošak prerano zatvorenih pozicija uz isti kriterijum.'
 ],'Sell stop-market je na 47, a naredna dostupna cena posle vesti je 42. Izvršenje može biti blizu nove tržišne cene. Sell stop-limit sa stopom 47 i limitom 46 može ostati neizvršen ako nema kupaca na 46 ili više.','Stop ograničava plan i određuje reakciju. Određivanje apsolutnog maksimalnog gubitka traži model gap-a i likvidnosti. Ako promeniš pravilo tokom trgovine, evidentiraj dokaz i razlog.',[
 q('Sell stop-market na 47, prva raspoloživa likvidnost je oko 42. Šta je moguće?', ['Garantovano je izvršenje na 47','Izvršenje može biti oko 42','Nalog automatski postaje limit 47','Ostvareni gubitak je uvek isti kao planirani'],1,'Aktiviran tržišni nalog se izvršava po raspoloživim tržišnim cenama.'),
 q('Koji rizik ima stop-limit pri cenovnoj praznini?', ['Rizik neizvršenja','Uvek izvršenje po ceni nižoj od limita','Uvek dvostruku proviziju','Izvršenje samo pre otvaranja'],0,'Ispod prodajnog limita možda nema transakcije koju nalog sme da prihvati.')
 ],{table:table(['Nalog','Po aktiviranju','Rizik'],[['Stop-market','Tržišni nalog','Cena izvršenja odstupa'],['Stop-limit','Limitirani nalog','Nalog može ostati neizvršen'],['Take-profit limit','Ograničava prihvatljivu cenu','Dostignuta kotacija ne garantuje izvršenje cele količine']] )})
 ]},
{
 module:3,id:'3-3',title:'FOMO, pristrasnost potvrđivanja i averzija prema gubitku',
 intro:'Pretvori kognitivne zamke u proverljiva pravila odlučivanja, pa oceni kvalitet procesa kroz više odluka.',
 refs:[BEHAVIOR,SNOOP],
 sections:[
 s('FOMO i skačuća cena',[
 'FOMO se često vidi kao kupovina posle skoka uz promenu plana izvršenja. Zabeleži koji novi dokaz je promenio vrednovanje i koliko je sama cena promenila odnos nagrade i rizika. Unapred definiši najvišu prihvatljivu cenu za dati stop i cilj.',
 'Uz cilj T, stop S i minimalnu nagradu/rizik k, pre troškova najviši ulaz je (T + k × S)/(1 + k). Nakon skoka ponovo izračunaj uslove i sredi šta treba odustati ili revidirati. Ako novi fundamentalni dokaz menja cilj, zapiši kako utiče na procenjene tokove.'
 ],'Plan je bio ulaz 50, stop 46, cilj 60, odnos 2,5. Na ceni 56, uz ista dva nivoa odnos pada na 0,4. Za minimalni odnos 2, najviši ulaz je (60 + 2 × 46)/3 = 50,67 pre troškova.','Promena cilja neposredno nakon skoka bez nove procene lako postaje opravdanje za skuplji ulaz.',[
 q('Odnos nagrade i rizika uz ulaz 56, stop 46 i cilj 60 iznosi…', ['0,4×','2,0×','2,5×','4,0×'],0,'Potencijalna nagrada je 4, a rizik 10.'),
 q('Koji potez direktno smanjuje FOMO?', ['Pomeranje cilja posle svake zelene sveće','Unapred definisana maksimalna ulazna cena i preračunavanje posle skoka','Oslanjanje na broj komentara','Dodavanje pozicije pri rastu bilo koje veličine'],1,'Pravila vezuju ulaz za ekonomiku planirane trgovine.')
 ],{chart:bars('Odnos nagrade i rizika pri dve ulazne cene',[['Ulaz 50',2.5],['Ulaz 56',0.4]],'×')}),
 s('Confirmation bias · Traženje dokaza protiv teze',[
 'Pristrasnost potvrđivanja se vidi kada uzimaš više srodnih signala kao nezavisnu potvrdu ili tražiš samo izvore koji podržavaju već donetu odluku. U dnevnik stavi najjači argument protiv ulaganja, podatak koji te može razuveriti i rok za proveru.',
 'Sprovedi premortem. Zamisli da je teza propala za godinu dana i napiši dva verovatna uzroka, merljive rane pokazatelje i reakciju. Poredi tvrdnju iz prezentacije menadžmenta sa stavkama u 10-K, napomenama, ponašanjem kupaca i podacima konkurencije.'
 ],'Hipoteza je da proizvođač ima cenovnu moć. Suprotna hipoteza je da rast cena potiče od privremene nestašice, uz sve slabiju količinu. Testiraj zadržavanje kupaca i obim nakon normalizacije tržišta, uz uporedive proizvode i periode.','RSI, MACD i pokretni prosek izvode se iz iste cene. Zajednički signal ima manju informativnu vrednost od dokaza iz različitih izvora.',[
 q('Koji dokaz direktno slabi tezu o trajnoj cenovnoj moći?', ['Posle relativnog poskupljenja firma više kvartala gubi kupce i količinu','Cena akcije kratko raste','Menadžment ponavlja tezu','MACD i RSI istovremeno rastu'],0,'Gubitak kupaca pri održavanju viših cena direktno testira mehanizam teze.'),
 q('Koja formulacija je najpogodnija za dnevnik hipoteza?', ['Firma je odlična','Pratiću vesti','Teza slabi ako se obnova ugovora spusti ispod 85% u naredna dva kvartala','Volela bih da rast potraje'],2,'Prag i vremenski okvir omogućavaju proveru i reakciju.')
 ],{table:table(['Popuni pre odluke','Primer'],[['Tvrdnja','Firma održava cenovnu premiju'],['Alternativa','Premija dolazi iz kratkotrajne nestašice'],['Test','Obnova ugovora i obim posle normalizacije'],['Prag za izmenu','Obnova ispod 85% u naredna dva kvartala']])}),
 s('Loss aversion i dnevnik odluka',[
 'Averzija prema gubitku može podstaći zadržavanje loše pozicije da bi se izbeglo realizovanje gubitka. Ulazna cena je bitna za merenje prethodnog ishoda i poreske posledice. Današnji izbor počiva na budućim tokovima, preostalom riziku i alternativama.',
 'U dnevniku zamrzni šta si znala pre odluke. Zabeleži procenjeni raspon, okidač, planirani rizik, stvarni ishod i odstupanja od pravila. Odvojeno oceni ishod i proces. Za procene verovatnoća grupiši dovoljno sličnih signala i proveri učestalost ishoda. Procena 60% traži proveru na uzorku kroz vreme, uz veličinu uzorka i promene režima.'
 ],'Kupila si po 100, cena sada iznosi 72, a nova baza vrednosti je oko 68 posle trajnog pada marže. Zamisli da danas nemaš akciju i proceni da li bi je kupila po 72 uz iste informacije. Zatim uzmi u obzir troškove i posledice konkretne odluke.','Jedna uspešna trgovina može proizaći iz lošeg procesa, a jedna neuspešna iz dosledno sprovedenog plana. Vrednuj niz odluka, posebno kalibraciju i poštovanje pravila.',[
 q('Pozicija je kupljena po 100 i sada je na 72 uz novu procenu vrednosti 68. Šta je najkorisnije pitanje?', ['Kad će se vratiti na 100?','Da li današnje informacije i alternative opravdavaju držanje po ceni 72?','Koliki je bio prvi dnevni maksimum?','Da li je gubitak vidljiv tek kada prodam?'],1,'Držanje je nova odluka uz sadašnju cenu, rizik i ažuriranu tezu.'),
 q('Kako procenjuješ kvalitet procesa kada je ishod jedne trgovine loš?', ['Zaključuješ da je proces uvek pogrešan','Menjaš pravilo tako da izbaci taj jedan gubitak','Porediš postupak sa unapred zapisanim pravilima i pratiš niz uporedivih odluka','Gledaš samo poslednju ostvarenu cenu'],2,'Proces i kalibracija zahtevaju evidentirana pravila i ponovljiva opažanja.')
 ],{table:table(['Zabeleži pre odluke','Dopuni posle odluke'],[['Teza i osnovni scenario','Realizovani ishod i uzrok'],['Šta je invalidira','Da li je invalidacija nastupila'],['Očekivani raspon i planirani rizik','Ostvareni gubitak ili dobitak i odstupanja'],['Uslovi za ulaz i izlaz','Da li si sledila plan']])}),
 s('Završni slučaj · Od izveštaja do odluke',[
 'Fiktivni proizvođač kotira na 48. Prijavljeni EPS je 6, normalizovani 3, a raniji normalizovani EPS bio je 4. CFO pada sa 90 na 65, gotovinski CapEx raste sa 30 na 35, a potraživanja rastu brže od prihoda. Narednog kvartala dospeva značajan dug. Cena se odbila iz zone od 45 do 47, ali je dnevni otpor na 52.',
 'U investicionoj belešci poveži FCF, normalizovano vrednovanje, kreditni rizik, scenario izvršenja i ključni dokaz protiv teze. Zapiši šta bi moralo da se promeni da bi prilika bila ponovo zanimljiva. Odluka može biti čekanje, odbacivanje ili uslovni plan, uz kriterijume koje možeš proveriti.'
 ],'Plan ulaz 49, stop 45 i prvi cilj 52 daje nagradu 3 na planirani rizik 4 pre troškova. Proveri koliko vrednost zavisi od normalizovanog EPS-a 3 i šta bi naplata potraživanja i refinansiranje promenili u tezi.','Nemoj da potvrđen tehnički odbitak prevagne nad višom cenom normalizovane dobiti i slabijom gotovinom bez novog dokaza. Završi belešku uslovom koji bi promenio odluku.',[
 q('Šta daju normalizovani P/E i FCF u tekućem periodu?', ['8× i 60','16× i 30','16× i 60','8× i 30'],1,'48 / 3 = 16×. FCF je 65 − 35 = 30, naspram prethodnih 60.'),
 q('Koji je najpotpuniji prvi korak analize slučaja?', ['Zaključiti da je niska vrednost potvrđena odbitkom','Kupiti po istim uslovima zato što je P/E 8×','Proveriti naplatu i refinansiranje, pa ponovo proceniti tezu i odnos nagrade i rizika','Pomeriti stop na osnovu željenog odnosa bez provere strukture'],2,'Naplata i dug direktno utiču na održivost teze, dok plan ulaza ima slab odnos nagrade i rizika pre troškova.')
 ],{table:table(['Pokazatelj','Ranije','Tekuće'],[['Normalizovani EPS','4','3'],['CFO','90','65'],['Gotovinski CapEx','30','35'],['Tehnička zona','-','od 45 do 47'],['Dnevni otpor','-','52']]),notes:true})
 ]}
];
