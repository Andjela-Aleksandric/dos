const kdPreview='https://www.oreilly.com/library/view/technical-analysis-the/9780132599580/';
const kdReading=['Kirkpatrick i Dahlquist · Technical Analysis, 2. izdanje, sadržaj i dostupni odlomci',kdPreview+'bk01-toc.html'];
const nisonReading=['Steve Nison · Japanese Candlestick Charting Techniques, 2. izdanje, poglavlja od 3 do 8 i od 11 do 14','https://www.penguinrandomhouse.com/books/350650/japanese-candlestick-charting-techniques-by-steve-nison/9780735201811/'];

const sentimentChapter=s('Tržišne informacije i sentiment',[
  'Razdvojite činjenicu, očekivanje i reakciju cene. Pozitivan naslov o rastu dobiti ima ograničenu vrednost ako je tržište očekivalo veći rast. Za pripremu podataka čuvajte vreme objave i vreme prijema u sistemu, uz vremensku zonu. Agencijske naslove o istom događaju grupišite. Zabeležite posebno neutralnu ocenu teksta i dan bez pristigle vesti.',
  'Za uvod u studiju događaja računamo prinos akcije i indeksa u istom vremenskom prozoru. Razlika je jednostavna mera tržišno prilagođenog prinosa. Za više dana možemo sabrati dnevne razlike. U proširenom modelu beta se procenjuje pre događaja. Preklapanje objava i zavisnost posmatranja otežavaju tumačenje rezultata.'
], 'EPS je 1,20, očekivanje 1,35, a objava stiže u 16:10 posle zatvaranja. Sledeće sesije akcija raste 0,5%, a indeks 2%. Relativna reakcija je −1,5 procentnih poena. Razložite vremensku liniju na objavu, prvi raspoloživ signal i period merenja.',
'Ako više događaja pada u isti prozor, prinos sam po sebi ne pokazuje koji događaj je izazvao promenu.',[
  q('Koji signal može koristiti objavu posle zatvaranja?', ['Signal već obračunat na tom zatvaranju','Prvi signal formiran posle objave','Signal prethodne sesije'],1,'Uslov je da informacija već bude dostupna u trenutku odluke.'),
  q('Akcija poraste 0,5%, a indeks 2%. Koliki je tržišno prilagođeni prinos?', ['+2,5 p.p.','+1,5 p.p.','−1,5 p.p.'],2,'Razlika prinosa za isti prozor je 0,5 − 2.')
],{table:table(['Podatak','Vrednost','Uloga'],[['Vreme','16:10','Dostupnost informacije'],['EPS','1,20 uz očekivanih 1,35','Iznenađenje'],['Akcija i indeks','+0,5% i +2%','Relativna reakcija']])});

const courseSources={
  'trzista-vreme':'DOS T2-1, celine o vremenskoj vrednosti, tržištu i finansijskom sistemu.',
  'trzista-nalozi':'DOS T2-1, vrste finansijskih tržišta, berza i primeri knjige naloga i aukcije.',
  'trzista-ucesnici':'DOS T2-1, domaće tržište kapitala, devizno tržište i učesnici.',
  'trzista-monetarno':'DOS T2-1, centralna banka, svetski monetarni sistem i evro.',
  '2-1/c1':'DOS T2-1 · Uvod u finansijska tržišta. DOS T1-3 dodatna · vremenski uređeni podaci, podrška i otpor.',
  '1-1/c4':'DOS T2-1 · Vremenska vrednost novca i diskontovanje.',
  'termin-2':'DOS T1-2 · Analiza vremenski uređenih podataka. Uvod u Python i statistika.',
  'termin-3':'DOS T1-3 i dodatni slajdovi · Pretprocesiranje. Python sveska za pretprocesiranje.',
  'termin-4':'Python vežbe · Strategije zasnovane na statistici, strategija kupovine posle pada.',
  'termin-11':'Termin 11 · Scenario za čas i obe Python sveske.',
  'termin-12':'Termin 12 · Scenario za čas i obe Python sveske.'
};

const academicNotes={
 '2-1/c1':[
  ['Od transakcije do grafikona','Primarno tržište služi izdavanju hartija, a sekundarno razmeni između postojećih i novih vlasnika. Cena na grafikonu potiče iz izvršenih transakcija. Bid, ask i njihova razlika pomažu da procenite koliko bi modelirana cena izvršenja mogla odstupiti od prikazane cene.'],
  ['Kada je zona poznata','Ako lokalni vrh traži dve završene sveće sa desne strane, datum vrha i datum potvrde razlikuju se za dve sesije. Sačuvajte oba datuma. Za proboj otpora unapred zadajte zatvaranje izvan zone i relativni obim prema prethodnim završenim sesijama. Obeležite i povratak unutar zone.']
 ],
 '2-3/c2':[
  ['Anatomija i kontekst','Telo je |C − O|, gornja senka H − max(O, C), a donja min(O, C) − L. Sličan oblik može biti hammer posle pada ili hanging man posle rasta. Zadajte kako merite prethodni trend, odnos senke i tela i uslov potvrde.'],
  ['Obrasci kroz dve i tri sesije','Engulfing ocenjujemo preko tela dve sveće. U kodu eksplicitno odlučujemo da li dopuštamo jednake granice. Kod jutarnje zvezde posmatramo pad, malo srednje telo i prodor treće sveće u telo prve. Ako na tržištu koje radi skoro neprekidno ublažite uslov za jaz, tu varijantu beležite odvojeno. Doji opisuje bliskost otvaranja i zatvaranja, pa očekivanje gradimo iz konteksta.'],
  ['Kako proveriti obrazac','Uporedite prinose posle obrasca sa danima bez obrasca u sličnom režimu. Unapred navedite horizont, broj signala i način obračuna. Obrazac je hipoteza koju vredi testirati.']
 ],
 '2-5/c1':[
  ['Protokol pre klika','Podesite dodatni razmak od ekstrema, minimalni relativni obim i najduže čekanje. Zabeležite očekivanje, pa otkrivajte po jednu sveću. Odvojite dan formiranja obrasca od dana kada je uslov prvi put ispunjen.'],
  ['Dnevnik ishoda','Isti obrazac može voditi različitim putanjama. Zapišite signal, potvrdu i rezultat posle potvrde u odvojene kolone. Budući prinos služi za ocenjivanje pravila. Signal se računa samo iz tada dostupnih podataka.']
 ],
 '2-2/c1':[
  ['Zašto se proseci razilaze','SMA daje jednaku težinu podacima u prozoru. EMA zadržava opadajući uticaj starijih posmatranja i više reaguje na skorije. Poredite iste periode i uključite istoriju za zagrevanje.'],
  ['Trend i raspon','Na trendu i u rasponu prebrojte preseke i izmerite koliko se cena pomerila pre potvrde. Proverite da li brža reakcija opravdava dodatne naloge posle troškova.']
 ],
 '2-2/c2':[
  ['Kako nastaje RS','Pozitivne promene daju niz rasta, a apsolutne negativne promene niz pada. Wilderovo izglađivanje koristi α = 1/n. Ako prosečan pad iznosi nula, a rast je pozitivan, RSI je 100. Na ravnoj seriji oba mogu biti nula. U Python vežbi tada koristimo RSI 50.'],
  ['Signal, potvrda i izlaz','Uporedite RSI(2) i RSI(14) na istom nizu. Pri divergenciji dokumentujte koje vrhove upoređujete i kada su postali poznati. Za strategiju uz prag ulaza odredite posebno pravilo izlaza, recimo zatvaranje iznad kratkog proseka.']
 ],
 '2-2/c3':[
  ['Dva različita preseka','MACD prelazi nulu pri izjednačavanju dva EMA. Histogram prelazi nulu pri izjednačavanju MACD-a i signalne linije. Histogram može rasti dok je brzi EMA još ispod sporog. Na Python vežbi uporedite broj naloga i neto učinak MACD-a i preseka SMA u istom scenariju.']
 ],
 '2-2/c4':[
  ['Trake kao standardizovano odstupanje','Pri pozitivnoj standardnoj devijaciji zatvaranje ispod donje trake znači z = (C − SMA)/s < −k. Zapišite ponašanje pravila kada je s = 0. Isto odstupanje u rasponu i u ubrzanom padu nosi različit kontekst.'],
  ['ATR uključuje jaz','Ako je jučerašnje zatvaranje 100, a današnji minimum i maksimum 104 i 109, dnevni raspon je 5, a true range 9. ATR izglađuje takve raspone i omogućava poređenje planirane distance do stopa sa uobičajenim pomeranjem. Smer procenjujemo zasebno.']
 ],
 '1-1/c2':[
  ['Ista prodaja kroz tri izveštaja','Prodaja na odloženo plaćanje utiče na prihod i potraživanja. Naknadna naplata menja sastav aktive i operativni tok. U indirektnoj metodi rast potraživanja od 35 smanjuje CFO za 35 uz ostalo jednako. Pri poređenju firmi proverite klasifikaciju kamata, zakupa i ostalih novčanih tokova.'],
  ['Od slobodnog toka do vrednosti','CFO − gotovinski CapEx je koristan prvi račun. Pri vrednovanju FCFF uparujemo sa WACC-om, a FCFE sa troškom sopstvenog kapitala. Proverite da li ste trošak finansiranja već obuhvatili u toku ili stopi.']
 ],
 '1-2/c1':[
  ['Analiza osetljivosti umesto jedne cene','Za EPS 3, 4 i 5 i P/E 12, 15 i 18 napravite matricu vrednosti. Navedite podatak koji najviše menja procenu zarade i podatak koji bi menjao opravdani multiplikator. Kod razlika u dugu i CapEx-u uporedite i EV/EBITDA uz novčane tokove.']
 ],
 '1-1/c4':[
  ['Vremenska vrednost','Tok od 110 kroz godinu uz diskont od 10% danas vredi 100. Kod obveznice sa fiksnim tokovima viša zahtevana stopa spušta njihov zbir sadašnjih vrednosti.'],
  ['Radni kapital i kvalitet dobiti','Uporedite rast prihoda, potraživanja i zaliha, pa pogledajte dospelu naplatu i raspored duga. Kada je dostupna, kreditna prodaja sa prosečnim potraživanjima omogućava približnu procenu trajanja naplate. Zabeležite da li rast gotovine objašnjava poslovanje ili finansiranje.']
 ],
 'termin-2':[
  ['Od prostog do logaritamskog prinosa','Na nizu 100 → 110 → 100, dnevni prinosi su +10% i približno −9,09%. Konačan prost prinos računamo množenjem faktora 1 + r. Logaritamski prinosi se sabiraju, a prost prinos obnavljamo kao exp(zbir) − 1.'],
  ['Rasipanje, repovi i zavisnost','Uz standardnu devijaciju pogledajte kvantile i najgore dane. Pearson meri linearnu vezu usklađenih prinosa, Spearman poredi rangove, a autokorelacija meri vezu niza sa sopstvenim kašnjenjem. U zadatku jasno recite da li računate na cenama, prinosima ili apsolutnim prinosima.']
 ],
 'termin-3':[
  ['Šta zapravo nedostaje','Razlikujte neradni dan berze, nedostupan zapis i pravu nulu. Uskladite kalendar i vremensku zonu pre popunjavanja. Pri podeli akcija proverite da li su otvaranje i zatvaranje na istoj osnovi prilagođavanja.'],
  ['Transformacije učimo na treningu','Min-max i standardizacija koriste parametre treninga i primenjuju ih na test. Kod PCA na treningu učimo i smerove komponenti. Ekstrem na testu može predstavljati stvaran tržišni događaj. Pre izbacivanja proverite da li je greška ili deo rizika.']
 ],
 'termin-4':[
  ['Hipoteza pre strategije','Fiksirajte prag pada i horizont ishoda. Uporedite uslovni prosek sa svim uporedivim danima i navedite broj signala. Dva događaja sa preklopljenim petodnevnim ishodom dele podatke i daju zavisne procene.'],
  ['Ishod i nalog','Signal iz zatvaranja t pomeramo do otvaranja t + 1. U tabeli odvojite signal, stvarnu poziciju i trošak promene pozicije. Tako ista ideja može imati pozitivan uslovni prosek i slab neto portfolio.']
 ],
 '2-5/c3':[
  ['Pravila na papiru i u kodu','Najpre zapišite ulaz, izlaz, model izvršenja, trošak i referencu. Za svaki datum izvezite signal i poziciju. Razliku među pravilima uporedite na istom uzorku i uz isti obračun troška.']
 ],
 'termin-11':[
  ['Pravila praćenja trenda i povratka ka proseku','Presek SMA i MACD sa signalnom linijom prate trend. RSI sa filtrom i Bolindžerove trake koriste odstupanje i poseban uslov izlaska. Kod svakog pravila zapišite šta menja stanje pozicije i kada se nalog izvršava.'],
  ['Šta stoji iza rezultata','Uz neto prinos navedite pad od prethodnog vrha, broj naloga i izloženost. Uporedite rezultate pri istim datumima. U drugom režimu može se promeniti redosled strategija. Uz mali broj trgovina i kratak uzorak tumačite metrike sa odgovarajućom rezervom.']
 ],
 'termin-12':[
  ['Mreža, cilj i stabilnost','Grid search ocenjuje sve kombinacije. Genetski algoritam koristi ocenu pri odabiru kandidata, a optimizacija zasnovana na modelu predlaže koje parametre testirati sledeće. Za poređenje fiksirajte vremensku podelu, troškove i funkciju cilja.'],
  ['Jedan test ili više pomeranja','Walk-forward ponavlja izbor na ranijim podacima i proveru na sledećem prozoru. Za svako pomeranje zapišite granicu i trošak ponovnog ulaza. Uporedite ponovno biranje parametara sa fiksnim pravilom sa N = 20 i k = 2 pod istim troškom.']
 ],
 '2-4/c3':[
  ['Provera koju kolega može da ponovi','Sačuvajte datume, vremensku zonu, prilagođavanje cena, mrežu, merilo izbora, model izvršenja i referentni portfolio. Priložite tabelu signala i pozicija. Ponovite proračun uz viši trošak i susedne parametre, uz evidentiranje svih proba.']
 ],
 '3-2/c1':[
  ['Očekivanje u novcu','Za uspešnost p, bruto dobitak G, bruto gubitak L i trošak c očekivanje je pG − (1 − p)L − c. Za G = 7,50, L = 3 i c = 0,30, tačka pokrića je oko 31,43%. U belešci priložite broj trgovina na kojima procenjujete p.']
 ],
 '3-2/c2':[
  ['Plan naspram stresa','Budžet rizika delimo sumom distance do stopa i troška po akciji da dobijemo količinu. Proverite jaz na otvaranju i zajednički pad pozicija. Likvidnost pre objave pruža ograničenu informaciju o mogućoj ceni izvršenja nakon objave.']
 ],
 '3-3/c4':[
  ['Odluka koju možemo proveriti','U belešci navedite šta je bilo poznato, koliko akcija vredi u najmanje dva scenarija i koji dokaz bi oborio tezu. Dodajte stres račun za slabiju naplatu i otvaranje ispod stopa. Zapišite podatak koji biste sledeći tražili.']
 ]
};

const appliedNotes = {
 'trzista-vreme':[
  ['Od kamate do odluke o projektu',[
   'Povucite vremensku liniju i postavite danas na t = 0. Neto sadašnja vrednost je sadašnja vrednost svih budućih priliva i odliva umanjena za početno ulaganje. Ako danas uložite 100, a na kraju svake od dve godine dobijete 60, pri 8% NPV je oko 7,00. Viša pozitivna NPV znači da projekat, pod datim pretpostavkama, dodaje veću vrednost u odnosu na alternativu sadržanu u stopi.',
   'Za kredit sa jednakim ratama na kraju perioda važi A = PV × r / (1 − (1 + r)⁻ⁿ). Za 15.000 evra na pet godina uz nominalnih 6% i mesečne rate, r je 0,005, n je 60, a rata oko 289,99 evra bez naknada. Kada redovno štedite, posmatrate buduću vrednost niza uplata. Ako se po 200 uplaćuje na kraju svakog meseca tokom 40 godina uz nominalnih 7% sa mesečnim kamatenjem, ukupno je uplaćeno 96.000, a buduća vrednost je oko 525.000.',
   'Vreme udvostručenja pri složenoj kamati računamo kao ln(2) / ln(1 + r). Pravilo 72 daje brzu procenu. Uz godišnjih 8% dobijamo oko devet godina. Taj račun možemo odmah uporediti sa diskontovanjem i realnom vrednošću u celini o inflaciji.'
  ]]
 ],
 'trzista-nalozi':[
  ['Od naloga do podataka koje analiziramo',[
   'Fjučers standardizuje buduću kupovinu ili prodaju, forward se dogovara između strana, opcija daje pravo uz plaćenu premiju, a svop razmenjuje tokove po dogovorenim uslovima. Isti izveštaj o veličini tržišta može prikazati dnevni promet, tržišnu kapitalizaciju ili nominalnu vrednost otvorenih ugovora. Najpre utvrdite koju veličinu čitate. Kod kriptoimovine centralizovana menjačnica može imati knjigu naloga, dok decentralizovano tržište može koristiti bazene likvidnosti.',
   'Sačuvajte poslednju transakciju, bid, ask i količine kao posebne podatke. Sveća se gradi od završenih transakcija, pa se dnevni maksimum od 105 može pojaviti i uz vrlo malu količinu. Zamislite da pravilo kupuje čim cena dotakne 105. U laboratoriji proverite šta se dešava sa prosečnom cenom kad je tražena količina veća od količine na prvom ask nivou.'
  ]]
 ],
 'trzista-ucesnici':[
  ['Indeks kao merilo i valutna zaštita',[
   'Kad birate referentni indeks, prvo odredite tržište, valutu i vrstu prinosa. Ako akcija poraste 4%, a domaći indeks 6%, akcija je zaostala 2 procentna poena uz odgovarajući period. Tržišna kapitalizacija je cena puta broj akcija, dok indeks može davati veću težinu slobodno raspoloživim akcijama i postavljati ograničenje pojedinačnog pondera.',
   'Uvozniku kome za tri meseca dospeva faktura od 50.000 evra rast EUR/RSD povećava dinarski trošak. Uz unapred dogovoren kurs 118, novčana obaveza po toj razmeni je 5.900.000 dinara. Takav račun pokazuje čemu služi forward. U slučaju malog investitora koji trguje uz polugu, rast ili pad osnovice se odnosi na veću poziciju od uplaćenog iznosa. U račun zato dodajte troškove finansiranja, vrednost kolaterala i uslov prinudnog zatvaranja.'
  ]]
 ],
 'trzista-monetarno':[
  ['Od monetarne odluke do hipoteze',[
   'Pratite redosled. Prvo zapišite prethodno očekivanje tržišta. Zatim izdvojte odluku, poruku o budućim stopama i vreme objave. Tek onda pogledajte kurs, prinos obveznica i akcije u istom prozoru. Ako je istog dana objavljena i vest o zaradi, odvojite reakciju indeksa i sektora od reakcije konkretne akcije.',
   'Uparite račun kupovne moći iz ove celine sa prvim primerom o štednji. Ako novac nominalno raste 7%, a cene 3%, realni rast je oko 3,88%. Kada procenjujete akciju, koristite nominalne prognoze sa nominalnom stopom, ili realne prognoze sa realnom stopom.'
  ]]
 ],
 '2-1/c1':[
  ['Od vremenske serije do zone',[
   'Na istom dnevnom nizu označite uzastopne lokalne vrhove i dna. Viši vrhovi uz viša dna daju uzlaznu strukturu. Niži vrhovi uz niža dna daju silaznu. Ako niz nema dosledan smer, opišite raspon i granice koje bi tu procenu promenile. Kod vrha potvrđenog sa dve sveće desno, nalog može koristiti nivo tek po završetku te druge sveće.',
   'ZigZag može spojiti izdvojene vrhove i dna i olakšati opis trenda, ali poslednja grana može da se promeni dok suprotni pomak ne dosegne zadati prag. Ako vrh koristite kao atribut, zabeležite datum potvrde uz datum samog vrha. Za predviđanje naredne vrednosti koristite poznata kašnjenja, sezonske atribute i meru volatilnosti. Za klasifikovanje cele putanje prvo odredite koji deo putanje je dostupan kada se dodeljuje klasa.',
   'Uporedite linearni i logaritamski prikaz. Pomak sa 50 na 60 i sa 100 na 120 je isti u procentima, pa na logaritamskoj osi ima isti vertikalni razmak. Izbor ose je važan kad ista serija obuhvata više godina. U poređenju dnevnog i nedeljnog grafikona formirajte nedeljnu sveću od prvog otvaranja, najviše i najniže cene i poslednjeg zatvaranja. Dok sedmica traje, za signal koji traži završenu sveću koristite prethodnu sedmicu.'
  ]]
 ],
 '2-3/c2':[
  ['Kada ista sveća postavlja drugo pitanje',[
   'Duga donja senka uz oporavak do zatvaranja govori da niže cene nisu zadržane tokom te sesije. Posle pada taj oblik nazivamo hammer. Na vrhu rasta sličan oblik nazivamo hanging man. Duga gornja senka može dati inverted hammer posle pada ili shooting star posle rasta. Kontekst i uslov potvrde zapisujemo posebno, da bi drugi student mogao da označi iste sveće.',
   'Zatim produžite pogled na dve i tri sesije. Kod piercing obrasca druga sveća posle pada zatvara iznad sredine prethodnog opadajućeg tela. Dark cloud cover razmatra obrnut slučaj posle rasta. Harami nastaje kada je drugo telo unutar prethodnog. Jutarnja i večernja zvezda dodaju treću sesiju kao potvrdu promene pritiska. Kod definisanja obrasca u kodu posebno dogovorite pravila za jaz, jednaka zatvaranja i minimalnu dužinu tela.',
   'Na prethodnoj sveći O = 105 i C = 100. Naredna otvara na 99 i zatvara na 103. Zatvaranje je iznad sredine 102,50, ali drugo telo ne obuhvata ceo raspon od 100 do 105. Pre klasifikacije proverite kuda je cena išla ranije i da li vaša definicija traži otvaranje ispod prethodnog minimuma.'
  ]]
 ],
 '2-5/c1':[
  ['Zajednički početak, dve putanje',[
   'Na obe putanje prvo zabeležite maksimum i minimum signalne sveće. Prvi prolaz uradite bez dodatnog uslova obima. U drugom pokušaju tražite relativni obim od najmanje 1,25 i dodatnih 0,25 ATR izvan granice. Ako je ATR 2,30 i maksimum hammera 99,60, viši prag iznosi 100,175. Zatvaranje između 99,60 i 100,175 prolazi prvo pravilo i ne prolazi drugo.',
   'Posle laboratorije napravite tri kolone: prva potvrda, prva promena strukture i prva moguća cena izvršenja. Posebno upišite slučajeve kada istekne rok. Ti slučajevi ulaze u evidenciju i kada vam je na grafikonu zanimljivija putanja sa potvrdom.'
  ]]
 ],
 'sentiment':[
  ['Od naslova do vremenski poravnate mase podataka',[
   'Neslaganje između cene i tona vesti često se razjasni kada pogledate šta je već bilo očekivano. Koristan atribut je iznenađenje, na primer (objavljeni EPS − konsenzus) / |konsenzus| kada konsenzus ima smislen nenulti imenilac. Smer naslova, izvor i vreme prijema ostaju posebne kolone. Pri obuci klasifikatora zadržite hronološku podelu i pratite promenu rečnika kroz vreme.',
   'Ako akcija poraste 0,5%, tržište 2%, a ranije procenjena beta je 1,2, onda jednostavan model bez preseka očekuje 2,4% i daje odstupanje −1,9 procentnih poena. Tržišno prilagođena razlika iz primera je −1,5. Razlikuju se jer drugi račun uključuje istorijsku osetljivost akcije na indeks. Odaberite očekivani model pre otkrivanja ishoda.'
  ]]
 ],
 '2-2/c1':[
  ['Brži prosek menja i signal i trošak',[
   'Uz prethodni EMA od 100 i novu cenu 110, EMA(9) koristi težinu 0,2 i postaje 102, dok EMA(49) koristi 0,04 i postaje 100,40. Na preokretu kraći prozor često reaguje ranije. U bočnom rasponu ta ista osobina može proizvesti više kratkih već poništenih preseka. Posmatrajte izmenu proseka, presek i izvršenje kao tri različita trenutka.'
  ]]
 ],
 '2-2/c2':[
  ['Osmislite dva različita pravila iz istog RSI',[
   'Prvo pravilo testira da li su prinosi narednih pet sesija posle RSI ispod 30 drugačiji od uporedivih dana. Drugo kupuje na sledećem otvaranju ako je RSI(2) ispod 10 i zatvaranje iznad SMA(200), a izlazi prema kratkom proseku. Jedno meri uslovni ishod, drugo pravi tok stvarnih pozicija. Tabela rezultata iz Python vežbe pomaže da razlikujete te dve računice.'
  ]]
 ],
 '2-2/c3':[
  ['Pročitajte oba preseka na istom primeru',[
   'Neka MACD raste sa −1,2 na −0,6, a signalna linija sa −1,0 na −0,8. Histogram prelazi sa −0,2 na +0,2. Kratki EMA je i dalje ispod dugog, ali se razlika oporavlja brže od signalne linije. U laboratoriji pronađite takvu situaciju, pa proverite da li je cena do tog dana savladala poslednji lokalni otpor.'
  ]]
 ],
 '2-2/c4':[
  ['Ista cena, različite trake i isti smer bez ATR',[
   'Za sredinu 100, odstupanje 2 i k = 2 donja traka je 96. Ako odstupanje poraste na 3 uz istu sredinu, donja traka je 94. Zatvaranje 95 se u prvom slučaju nalazi van, a u drugom unutar traka. Uporedite sa ATR: on raste i posle velikog skoka i posle velikog pada. Koristan je za razmeru pomaka, a smer proveravamo strukturom i zatvaranjem.',
   'Povežite indikator sa pravilom. Strategija povratka ka proseku može tražiti zatvaranje ispod donje trake i izlaz tek iznad srednje. Strategija proboja koristi drugi mehanizam, suženje pa izlazak iz zone u smeru promene. Testirajte ih odvojeno da biste znali koja hipoteza je dala rezultat.'
  ]]
 ],
 '1-1/c2':[
  ['Ispratite prodaju od fakture do gotovine',[
   'Firma fakturiše 100, plaća 60 troškova i knjiži amortizaciju 10. Dobit je 30. Ako naplati 25, nenaplaćeno potraživanje iznosi 75, pa CFO iznosi 30 + 10 − 75 = −35. Ako je platila još 40 za opremu, CFO umanjen za taj izdatak iznosi −75. Kredit može vratiti iznos na računu iznad nule, dok operativna i investiciona računica ostaju iste.'
  ]]
 ],
 '1-2/c1':[
  ['Uporedite tržišnu cenu, multiplikator i vrednost tokova',[
   'Ista akcija košta 60. Ako je EPS za poslednjih dvanaest meseci 3, trailing P/E je 20. Prognozirani EPS od 4 daje forward P/E od 15. Prvo promenite procenu EPS, a potom promenite multiplikator. Tako ćete videti koji deo promene procenjene vrednosti dolazi od biznisa, a koji od zahtevanog prinosa ili očekivanog rasta.',
   'P/B povežite sa profitabilnošću kapitala i kvalitetom aktive. EV/EBITDA proverite uz dug, održavanje opreme i radni kapital. Kada rast ROE prati veća zaduženost, pogledajte ROIC i cenu ukupnog kapitala. Izvori dobiti, način finansiranja i održivost ulaganja objašnjavaju više od poređenja dva usamljena multiplikatora.'
  ]]
 ],
 '1-1/c4':[
  ['Dva scenarija i dokaz koji ih razdvaja',[
   'Napravite scenario uredne naplate i scenario kašnjenja. Za oba počnite od iste prodaje i dobiti, pa promenite samo broj naplaćenih faktura. Prvo uporedite CFO i slobodan tok, zatim izračunajte koliko kredita treba da pokrijete manjak. U završnoj belešci navedite šta biste proverili u starosnoj strukturi potraživanja i beleškama o dospeću duga.'
  ]]
 ],
 'termin-2':[
  ['Opis serije, regresija i procena rizika',[
   'U pandas tabeli koristite datum kao indeks i pretvorite cene u prinose pre poređenja različitih instrumenata. U svesci se porede tržišni fond, pojedinačna akcija, kriptoimovina i valutni par. Kalendari su im različiti, pa pre korelacije uskladite datume na kojima oba niza imaju valjan prinos. Geometrijska stopa je korisna za prosečan rast uloženog kapitala, dok su medijana i kvartili korisni kad najveći pomaci vuku aritmetički prosek.',
   'Kod vremenske serije zabeležite frekvenciju, vremensku zonu i pravilnost razmaka. Trend opisuje dugotrajnije pomeranje nivoa, sezonalnost ponavljanje po kalendaru, a rezidual ono što ostaje posle modeliranih komponenti. Na uzastopne cene (100, 102, 125, 103, 104), pokretni prosek od pet daje 106,8, a medijana 103. Obe mere ublažavaju sitna kolebanja, dok medijana snažnije ograničava uticaj izdvojenog skoka.',
   'Istu seriju pogledajte kroz histogram, kutijasti dijagram i QQ grafikon. Asimetrija govori o razlici levog i desnog repa, a eksces spljoštenosti o koncentraciji velikih odstupanja u odnosu na normalnu raspodelu. Test normalnosti ispituje pretpostavku o raspodeli. Pri testiranju prosečnog prinosa posebno proverite zavisnost prinosa kroz vreme. U finansijskim serijama zavisnost se može jasnije videti u apsolutnim prinosima nego u samim prinosima.',
   'U regresiji prinosa akcije na prinos indeksa nagib je procenjena tržišna osetljivost. Primer: beta 1,4 znači da model uz promenu indeksa od 1 procentnog poena očekuje promenu akcije od 1,4 procentna poena, uz isti presek. R² opisuje objašnjeni deo varijabilnosti, MAE prosečnu apsolutnu grešku, a RMSE jače reaguje na velike promašaje. Za rizik pogledajte i istorijski VaR kao kvantil gubitaka i najveći pad kapitala od prethodnog vrha. Kvantil i pad od vrha opisuju različite delove rizika.'
  ]]
 ],
 'termin-3':[
  ['Od sirovih atributa do dobro definisanih ulaza',[
   'Datum i vremenska zona određuju redosled. Cena i obim su brojevi sa jedinicom, sektor je nominalna kategorija, a kreditni rejting ima prirodan redosled. Za sektor koristite binarne kolone ako model traži brojeve. Rejting možete kodirati rangom, uz proveru da razmak između susednih ocena nema unapred poznato metričko značenje.',
   'Najpre opišite zašto nedostaje podatak. Kod MCAR nedostajanje je nezavisno i od opaženih i od neopaženih podataka. Kod MAR možemo ga objasniti opaženim atributima, a kod MNAR zavisi od neopažene vrednosti ili njenog uzroka. Ako cene nedostaju zbog prekida trgovanja baš u stresnim danima, samo brisanje može ulepšati procenu rizika. Medijana po grupi, imputacija preko suseda i višestruka imputacija imaju svoja mesta u tabelarnim podacima. U vremenskim nizovima razmotrite prethodnu poznatu vrednost, isti period prethodnog ciklusa ili model stanja kao što je Kalmanov filter.',
   'Za nedostajuće podatke razmotrite brisanje, medijanu, popunjavanje prethodnom dostupnom vrednošću i interpolaciju. Izbor zavisi od toga da li opisujete završenu istoriju ili računate signal u trenutku odluke. Rast obima koji je deset puta veći od medijane prvo proverite prema objavama, promeni izvora i korporativnim događajima. Pravilo tri standardne devijacije i interkvartilni raspon služe pregledu. Uklanjanje, ograničavanje ili logaritmovanje vrednosti menja ono što model može da nauči.',
   'Agregacija kroz vreme pravi novu sveću od prvog O, maksimuma H, minimuma L, poslednjeg C i zbira V. Agregacija atributa spaja različite kriterijume. Ako likvidnost ima ocenu 0,8, profitabilnost 0,6 i težine 0,4 i 0,6, ponderisana ocena iznosi 0,68. Pre spajanja uskladite skalu i smer poželjnosti. Jako korelisani atributi mogu dvaput nagraditi istu osobinu.',
   'Ponderisana suma dopušta da visok rezultat po jednom kriterijumu pokrije slab po drugom. Ako zahtevate da i likvidnost i kvalitet podataka pređu prag, minimum ili proizvod daju drugačiju odluku. Maksimum je primer pravila gde je dovoljno da je jedan kriterijum jak. U materijalu se ova ideja dalje razvija kroz t norme i t konorme, Sugeno i Šokeov integral i logičku agregaciju. Pre izbora operatora proverite ograničenost rezultata, monotonost prema poželjnom kriterijumu i da li međusobna zavisnost kriterijuma menja smisao ocene.',
   'Kod izbora atributa zadržavate originalne promenljive, a PCA pravi nove linearne kombinacije. Najpre standardizujte potrebne atribute na treningu. Izračunajte komponente, pogledajte učešće objašnjene varijanse, pa iste transformacije primenite na test. Prva komponenta može predstavljati zajedničko kretanje sredstava. Tumačenje proverite pomoću težina i ponašanja komponente kroz vreme. Metoda filtera rangira atribute pre obuke, metoda obavijanja meri učinak modela na podskupovima, a ugrađena selekcija se vrši tokom učenja. Primenite ceo izbor samo na treningu.',
   'Slajdovi primenjuju isti redosled i na slike: očistite oznake, uskladite dimenzije, skalirajte vrednosti piksela, a zatim proverite da li augmentacija čuva značenje klase. Kod grafikona rotacija može promeniti značenje vremenske ose. Ako rešavate klasifikaciju uz retke signale, naduzorkovanje ili poduzorkovanje primenite tek unutar treninga, sa originalnom učestalošću u testu.'
  ]]
 ],
 'termin-4':[
  ['Kako devet pravila iz sveske koristi podatke',[
   'Cena iznad dugog proseka i ukrštanje dva proseka prate trend. Momentum kroz dvanaest meseci bira po ranijem rastu, a rotacija po Šarpovom koeficijentu poredi raniji prinos po jedinici volatilnosti. Kod rotacije unapred odredite kada birate sredstvo i kada se novi izbor primenjuje.',
   'Ciljana volatilnost menja izloženost prema odnosu ciljne i procenjene volatilnosti, uz unapred zadatu granicu izloženosti. Portfolio jednakih težina je koristan reper. Inverzna volatilnost daje veću težinu mirnijim sredstvima, ali zanemaruje njihovu međusobnu korelaciju. Ako su volatilnosti 10% i 20%, inverzne vrednosti imaju odnos 2 prema 1, pa su normalizovane težine oko 66,7% i 33,3%.',
   'Z skor opisuje odstupanje od pokretnog proseka u jedinicama standardne devijacije. Pravilo posle pada traži unapred izabrani negativni prinos. Oba mogu voditi ka hipotezi povratka, ali se aktiviraju na različite dane. Zabeležite koliko se signali preklapaju i koliko su ishodi bliski posle istog troška.'
  ]]
 ],
 '2-5/c3':[
  ['Reprodukujte prvi nalog ručno',[
   'Na kraju dana t uslov prelazi iz netačnog u tačan. Sledeće otvaranje je 103, zatim 105. Bruto prinos intervala je 105/103 − 1, oko 1,94%. Uz jednokratni ulazni trošak od 0,1%, početni kapital 100 postaje približno 101,84. Naredna promena pozicije nosi sopstveni trošak. Kad nalog ostane otvoren na kraju testa, unapred navedite da li ga vrednujete ili simulirate izlaz.'
  ]]
 ],
 'termin-11':[
  ['Izmerite razliku na istim datumima',[
   'Za svaku sesiju izračunajte neto prinos strategije umanjen za prinos repera na istoj sesiji. Razlika proseka opisuje prednost na datom uzorku. T test iz sveske ima pretpostavke o zavisnosti podataka. Klizni petodnevni prinosi dele četiri sesije, pa standardna greška zasnovana na nezavisnim posmatranjima može biti preniska. Uporedite sa nepreklapajućim prozorima ili intervalom koji uvažava zavisnost, uz jasno navedenu metodu.',
   'Napravite i korelaciju dnevnih prinosa strategija. Četiri etikete ne daju četvorostruku diverzifikaciju ako strategije drže istu akciju istih dana. Pored ukupnog rezultata pogledajte periode rasta i pada repera, broj naloga i vreme u poziciji. Tako možete objasniti zašto filter pomaže u jednom periodu, a u drugom uklanja oporavak.'
  ]]
 ],
 'termin-12':[
  ['Četiri provere izbora parametara',[
   'Prvo uporedite pad između treninga i testa i rezultat fiksnih parametara iz literature. Zatim pronađite rang izabrane kombinacije među svim kombinacijama na testu. Treće, izračunajte Spirmanovu korelaciju rangova treninga i testa. Četvrto, uporedite susedne ćelije oko maksimuma. Rangiranje svih kombinacija na testu služi naknadnoj dijagnostici. Ako promenite izbor na osnovu njega, za sledeću ocenu izdvojite novi period.',
   'Genetski algoritam menja populaciju selekcijom, ukrštanjem i mutacijom. U MACD primeru odbacite kandidate kod kojih brzi period nije kraći od sporog. Bajesova pretraga poput TPE postupka u Optuni koristi prethodne ocene da usmeri naredne predloge. Poredite uz isti budžet evaluacija, seme generatora i funkciju cilja. Mreža u laboratoriji namerno je mala da biste mogli pregledati celu površinu; originalna sveska pokazuje i druga dva postupka.'
  ]]
 ],
 '2-4/c3':[
  ['Dokumentujte četiri vremena',[
   'Za jedan nalog napišite vreme nastanka podatka, kada je postao dostupan, kada ste izračunali signal i kada ste mogli da izvršite nalog. U zapis dodajte šta se dešava pri praznim cenama, koji kod i parametri su korišćeni i da li simulacija plaća trošak na ulazu i izlazu. Kolega treba da dobije iste datume i iznose kada ponovi proračun.'
  ]]
 ],
 '3-2/c1':[
  ['Koliko je skupa pretpostavka o uspešnosti',[
   'Uz bruto dobitak 7,50, bruto gubitak 3 i trošak 0,30, očekivanje je 0,90 ako uspeva 40% trgovina. Ako uspeva 30%, očekivanje je −0,15. Zadržite istu bruto prednost i izračunajte koliko se tačka pokrića menja ako trošak poraste tokom slabe likvidnosti.'
  ]]
 ],
 '3-2/c2':[
  ['Budžet, izvršenje i zajednički rizik',[
   'Ako je budžet 200, stop udaljen 3, a trošak po akciji 0,20, možete planirati 62 akcije pre dodatnih ograničenja. Ako se otvaranje desi 5 ispod ulaza, procenjeni gubitak pri izvršenju po tom otvaranju iznosi 62 × 5,20 = 322,40. Proverite i šta se dešava ako istovremeno imate dve akcije iz istog sektora.'
  ]]
 ],
 '3-3/c4':[
  ['Završni rad kroz jednu odluku',[
   'Uzmite jednu akciju i odgovarajući indeks. Opišite strukturu cene i objavu koja menja očekivanja. Odaberite jedno pravilo i navedite trenutak izvršenja, procenjeni trošak i šta može da obori tezu. Izračunajte neto prinos, najveći pad, broj naloga i rezultat repera na istom periodu. U zaključku odvojite nalaz o akciji od nalaza o pravilu.'
  ]]
 ]
};

function renderAcademicNotes(sourceKey) {
  const notes=[...(academicNotes[sourceKey]||[]),...(appliedNotes[sourceKey]||[])];
  if (!notes.length) return '';
  return `<div class="academic-notes">${notes.map(([title,body])=>
    `<div><h3>${esc(title)}</h3>${[body].flat().map(paragraph=>`<p>${esc(paragraph)}</p>`).join('')}</div>`).join('')}
    ${courseSources[sourceKey]?`<p class="micro">${esc(courseSources[sourceKey])}</p>`:''}</div>`;
}
