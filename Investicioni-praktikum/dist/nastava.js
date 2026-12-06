const kdPreview='https://www.oreilly.com/library/view/technical-analysis-the/9780132599580/';
const kdReading=['Kirkpatrick i Dahlquist · Technical Analysis, 2. izdanje, sadržaj i dostupni odlomci',kdPreview+'bk01-toc.html'];
const nisonReading=['Steve Nison · Japanese Candlestick Charting Techniques, 2. izdanje, poglavlja od 3 do 8 i od 11 do 14','https://www.penguinrandomhouse.com/books/350650/japanese-candlestick-charting-techniques-by-steve-nison/9780735201811/'];

const sentimentChapter=s('Tržišne informacije i sentiment',[
  'U analizi tržišnih informacija potrebno je razdvojiti tri stvari: činjenicu, očekivanje i reakciju cene. Pozitivan naslov o rastu dobiti ima ograničenu vrednost ako je tržište unapred očekivalo još veći rast. Pri pripremi podataka zato čuvajte i vreme objave i vreme prijema u vašem sistemu, uz vremensku zonu, grupišite agencijske naslove koji izveštavaju o istom događaju i posebno beležite neutralnu ocenu teksta, kao i dane u kojima nijedna vest nije pristigla.',
  'Kao uvod u studiju događaja računamo prinos akcije i prinos tržišnog indeksa u istom vremenskom prozoru, pa njihova razlika predstavlja jednostavnu meru tržišno prilagođenog prinosa, a za više dana dnevne razlike možemo sabrati. U proširenom modelu beta koeficijent se procenjuje na podacima pre događaja. Tumačenje rezultata ipak otežavaju preklapanje objava i međusobna zavisnost posmatranja.'
], 'Pretpostavimo da kompanija objavi EPS od 1,20, dok je tržište očekivalo 1,35, i da objava stiže u 16:10, posle zatvaranja berze. Narednog dana akcija poraste 0,5%, ali indeks poraste 2%, pa relativna reakcija iznosi −1,5 procentnih poena - akcija je, uprkos rastu, zaostala za tržištem. Vremensku liniju zato razložite na trenutak objave, prvi trenutak u kome je signal bio raspoloživ i period merenja.',
'Ako se u istom vremenskom prozoru dogodi više događaja, sam prinos ne može pokazati koji je od njih izazvao promenu cene.',[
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
  'termin-11':'Scenario za čas o merenju performansi i obe Python sveske.',
  'termin-12':'Scenario za čas o optimizaciji i obe Python sveske.'
};

const academicNotes={
 '2-1/c1':[
  ['Od transakcije do grafikona','Primarno tržište služi izdavanju novih hartija od vrednosti, dok se na sekundarnom tržištu one razmenjuju između postojećih i novih vlasnika. Cena koju vidite na grafikonu potiče iz izvršenih transakcija, a kupovna (bid) i prodajna (ask) cena, kao i razlika između njih, pomažu vam da procenite koliko bi stvarna cena izvršenja mogla odstupiti od prikazane.'],
  ['Kada je zona poznata','Ako lokalni vrh potvrđujete tek kada se sa njegove desne strane formiraju dve završene sveće, datum vrha i datum potvrde razlikovaće se za dve sesije, pa je neophodno sačuvati oba. Kod proboja otpora unapred zadajte uslov zatvaranja izvan zone i relativni obim trgovanja u odnosu na prethodne završene sesije, a posebno obeležite i slučajeve u kojima se cena vratila unutar zone.']
 ],
 '2-3/c2':[
  ['Anatomija i kontekst','Telo sveće računa se kao |C − O|, gornja senka kao H − max(O, C), a donja kao min(O, C) − L. Sveća istog oblika može predstavljati hammer posle pada ili hanging man posle rasta, pa je pre analize potrebno zadati način merenja prethodnog trenda, minimalni odnos senke i tela i uslov potvrde.'],
  ['Obrasci kroz dve i tri sesije','Obuhvatanje (engulfing) ocenjujemo poređenjem tela dve uzastopne sveće, pri čemu u pravilu eksplicitno odlučujemo da li dopuštamo jednake granice. Kod jutarnje zvezde posmatramo pad, malo telo srednje sveće i prodor treće sveće duboko u telo prve. Ako na tržištu koje radi gotovo neprekidno, kakav je FOREX, ublažite uslov za cenovni jaz, takvu varijantu beležite odvojeno. Doji opisuje bliskost otvaranja i zatvaranja, pa očekivanje o daljem kretanju uvek gradimo iz konteksta u kome se pojavio.'],
  ['Kako proveriti obrazac','Prinose posle pojave obrasca uporedite sa prinosima u danima bez obrasca u sličnom tržišnom režimu, a horizont, broj signala i način obračuna navedite unapred. Obrazac na taj način tretirate kao hipotezu koju treba testirati, a ne kao gotov zaključak.']
 ],
 '2-5/c1':[
  ['Protokol pre klika','Podesite dodatni razmak od ekstrema, minimalni relativni obim i najduže vreme čekanja na potvrdu, zabeležite svoje očekivanje, a zatim otkrivajte sveće jednu po jednu. Pri tome razlikujte dan na koji se obrazac formirao od dana kada je uslov prvi put bio ispunjen.'],
  ['Dnevnik ishoda','Isti obrazac može voditi sasvim različitim putanjama cene, pa signal, potvrdu i rezultat posle potvrde beležite u odvojenim kolonama. Budući prinos služi isključivo za ocenjivanje pravila, dok se sam signal računa samo iz podataka koji su u tom trenutku bili dostupni.']
 ],
 '2-2/c1':[
  ['Zašto se proseci razilaze','SMA daje jednaku težinu svim podacima u prozoru, dok EMA zadržava opadajući uticaj starijih posmatranja i brže reaguje na skorije cene. Zato proseke poredite pri istim periodima i obezbedite dovoljno prethodne istorije za takozvano zagrevanje, kako početne vrednosti ne bi iskrivile rezultat.'],
  ['Trend i raspon','Na delu serije sa izraženim trendom i na delu u rasponu prebrojte preseke i izmerite koliko se cena pomerila pre nego što je presek potvrđen. Zatim proverite da li brža reakcija EMA opravdava dodatne naloge kada se uračunaju troškovi trgovanja.']
 ],
 '2-2/c2':[
  ['Kako nastaje RS','Pozitivne promene cene čine niz rasta, a apsolutne vrednosti negativnih promena niz pada. Wilderovo izglađivanje koristi α = 1/n, pa ako je prosečan pad jednak nuli, a prosečan rast pozitivan, RSI iznosi 100. Na potpuno ravnoj seriji oba proseka mogu biti nula, pa u Python vežbi u tom slučaju dogovorno koristimo RSI od 50.'],
  ['Signal, potvrda i izlaz','Uporedite RSI(2) i RSI(14) na istom nizu i uočite koliko kraći period češće dostiže ekstremne vrednosti. Kada analizirate divergenciju, dokumentujte koje vrhove upoređujete i kada su oni postali poznati. Ako strategiju gradite na pragu za ulaz, odredite i posebno pravilo za izlaz, na primer zatvaranje iznad kratkog pokretnog proseka.']
 ],
 '2-2/c3':[
  ['Dva različita preseka','MACD prelazi nulu kada se dva EMA izjednače, a histogram prelazi nulu kada se izjednače MACD i signalna linija. Histogram, prema tome, može rasti i dok je brzi EMA još ispod sporog, što znači da pad gubi zamah. Na Python vežbi uporedite broj naloga i neto učinak strategije zasnovane na MACD-u i strategije preseka SMA u istom scenariju.']
 ],
 '2-2/c4':[
  ['Trake kao standardizovano odstupanje','Kada je standardna devijacija pozitivna, zatvaranje ispod donje trake ekvivalentno je uslovu z = (C − SMA)/s < −k, pa se Bollinger trake mogu tumačiti kao standardizovano odstupanje od proseka. Unapred zapišite i kako se pravilo ponaša kada je s = 0, i imajte na umu da isto odstupanje u rasponu i u ubrzanom padu nosi sasvim različit kontekst.'],
  ['ATR uključuje jaz','Ako je jučerašnje zatvaranje bilo 100, a današnji minimum i maksimum 104 i 109, dnevni raspon iznosi 5, dok je true range 9, jer obuhvata i jaz na otvaranju. ATR izglađuje takve raspone i omogućava da planiranu udaljenost do stopa uporedite sa uobičajenim kretanjem cene, dok se smer kretanja procenjuje zasebno.']
 ],
 '1-1/c2':[
  ['Ista prodaja kroz tri izveštaja','Prodaja na odloženo plaćanje istovremeno povećava prihod i potraživanja, dok kasnija naplata menja samo strukturu aktive i operativni novčani tok. U indirektnoj metodi rast potraživanja od 35 smanjuje CFO za 35 kada su ostale stavke nepromenjene. Pri poređenju različitih kompanija proverite i kako su klasifikovane kamate, zakupi i ostali novčani tokovi.'],
  ['Od slobodnog toka do vrednosti','Razlika CFO − gotovinski CapEx koristan je prvi korak u proceni slobodnog novčanog toka. Pri vrednovanju se slobodni novčani tok firme (FCFF) diskontuje ponderisanim troškom kapitala (WACC), a slobodni novčani tok vlasnika (FCFE) troškom sopstvenog kapitala. Ključno je proveriti da trošak finansiranja nije obuhvaćen dva puta - jednom u novčanom toku, a drugi put u diskontnoj stopi.']
 ],
 '1-2/c1':[
  ['Analiza osetljivosti umesto jedne cene','Umesto jedne procene vrednosti napravite matricu za EPS od 3, 4 i 5 i P/E od 12, 15 i 18, pa ćete dobiti raspon od 36 do 90. Zatim navedite podatak koji najviše menja procenu zarade i podatak koji bi promenio opravdani multiplikator. Kada se kompanije razlikuju po zaduženosti i CapEx-u, uporedite i pokazatelj EV/EBITDA uz novčane tokove.']
 ],
 '1-1/c4':[
  ['Vremenska vrednost','Novčani tok od 110 koji stiže za godinu dana, uz diskontnu stopu od 10%, danas vredi 100. Isti princip objašnjava zašto kod obveznice sa fiksnim tokovima viša zahtevana stopa prinosa smanjuje zbir sadašnjih vrednosti, odnosno cenu obveznice.'],
  ['Radni kapital i kvalitet dobiti','Uporedite rast prihoda sa rastom potraživanja i zaliha, a zatim proverite dospelu naplatu i raspored dospeća duga. Kada je podatak dostupan, kreditna prodaja zajedno sa prosečnim potraživanjima omogućava približnu procenu trajanja naplate. Na kraju zabeležite da li rast gotovine objašnjava samo poslovanje ili i finansiranje.']
 ],
 'termin-2':[
  ['Od prostog do logaritamskog prinosa','Na nizu cena 100 → 110 → 100 dnevni prosti prinosi iznose +10% i približno −9,09%, iako se cena vratila na početnu vrednost. Ukupan prost prinos zato se ne dobija sabiranjem, već množenjem faktora 1 + r, dok se logaritamski prinosi mogu sabirati, a prost prinos iz njihovog zbira dobijamo kao exp(zbir) − 1.'],
  ['Rasipanje, repovi i zavisnost','Pored standardne devijacije pogledajte i kvantile i najgore dane, jer upravo oni opisuju rizik repova raspodele. Pirsonov koeficijent meri linearnu vezu usklađenih prinosa, Spirmanov poredi rangove, a autokorelacija meri vezu serije sa njenim sopstvenim kašnjenjem. U zadatku zato jasno navedite da li računate na cenama, na prinosima ili na apsolutnim prinosima.']
 ],
 'termin-3':[
  ['Šta zapravo nedostaje','Razlikujte neradni dan berze, nedostupan zapis i stvarnu nultu vrednost, jer svaki od ovih slučajeva zahteva drugačiji tretman. Pre popunjavanja nedostajućih vrednosti uskladite kalendar i vremensku zonu, a kod podele akcija proverite da li su cene otvaranja i zatvaranja prilagođene na istoj osnovi.'],
  ['Transformacije učimo na treningu','Min-max normalizacija i standardizacija koriste parametre izračunate isključivo na trening skupu, koji se zatim primenjuju na test skup, a isto važi i za smerove glavnih komponenti kod PCA. Ekstremna vrednost u test periodu može predstavljati stvaran tržišni događaj, pa pre izbacivanja proverite da li se radi o grešci u podacima ili o sastavnom delu rizika.']
 ],
 'termin-4':[
  ['Hipoteza pre strategije','Unapred fiksirajte prag pada i horizont ishoda, a zatim uslovni prosečni prinos posle signala uporedite sa svim uporedivim danima i navedite broj signala. Imajte na umu da dva događaja čiji se petodnevni ishodi preklapaju dele iste podatke, pa daju međusobno zavisne procene.'],
  ['Ishod i nalog','Signal izračunat na zatvaranju dana t izvršava se tek na otvaranju dana t + 1, jer cena zatvaranja nije bila poznata pre zatvaranja. U tabeli zato odvojite signal, stvarnu poziciju i trošak promene pozicije, pa ćete videti kako ista ideja može imati pozitivan uslovni prosek, a ipak dati slab neto rezultat portfolija.']
 ],
 '2-5/c3':[
  ['Pravila na papiru i u kodu','Najpre zapišite pravila ulaza i izlaza, model izvršenja, troškove i referentnu strategiju, a zatim za svaki datum izvezite signal i poziciju. Razlike između pravila poredite isključivo na istom uzorku i uz isti obračun troškova, jer se u suprotnom porede različiti uslovi, a ne različite ideje.']
 ],
 'termin-11':[
  ['Pravila praćenja trenda i povratka ka proseku','Presek SMA i presek MACD sa signalnom linijom spadaju u pravila praćenja trenda, dok RSI sa filtrom i Bollinger trake koriste odstupanje od proseka i zahtevaju poseban uslov izlaska. Kod svakog pravila zapišite šta tačno menja stanje pozicije i u kom trenutku se nalog izvršava.'],
  ['Šta stoji iza rezultata','Pored neto prinosa navedite najveći pad od prethodnog vrha, broj naloga i prosečnu izloženost, a rezultate strategija uporedite za iste datume. Imajte na umu da se u drugom tržišnom režimu redosled strategija može potpuno promeniti, pa metrike dobijene na malom broju trgovina i kratkom uzorku tumačite sa odgovarajućom rezervom.']
 ],
 'termin-12':[
  ['Mreža, cilj i stabilnost','Pretraga po mreži (grid search) ocenjuje sve kombinacije parametara, genetski algoritam koristi ocenu pri odabiru i ukrštanju kandidata, a optimizacija zasnovana na modelu predlaže koje parametre ima smisla testirati sledeće. Da bi poređenje metoda bilo pošteno, fiksirajte vremensku podelu podataka, troškove i funkciju cilja.'],
  ['Jedan test ili više pomeranja','Walk-forward postupak ponavlja izbor parametara na ranijim podacima i proveru na narednom prozoru, pomerajući oba prozora kroz vreme. Za svako pomeranje zapišite granicu i trošak ponovnog ulaza, a zatim uporedite ponovno biranje parametara sa fiksnim pravilom, na primer N = 20 i k = 2, pod istim troškovima.']
 ],
 '2-4/c3':[
  ['Provera koju kolega može da ponovi','Sačuvajte datume, vremensku zonu, način prilagođavanja cena, mrežu parametara, merilo izbora, model izvršenja i referentni portfolio, a uz to priložite i tabelu signala i pozicija. Proračun zatim ponovite uz viši trošak i susedne vrednosti parametara, beležeći sve probe, kako bi kolega mogao da ponovi vašu analizu i dođe do istog rezultata.']
 ],
 '3-2/c1':[
  ['Očekivanje u novcu','Za uspešnost p, bruto dobitak G, bruto gubitak L i trošak c, očekivanje po trgovini iznosi pG − (1 − p)L − c. Za G = 7,50, L = 3 i c = 0,30 tačka pokrića nalazi se na oko 31,43%, što znači da strategija mora biti uspešna u gotovo trećini slučajeva da bi pokrila troškove. U belešci zato navedite i broj trgovina na osnovu kojih procenjujete p.']
 ],
 '3-2/c2':[
  ['Plan naspram stresa','Količinu dobijamo kada budžet rizika podelimo zbirom udaljenosti do stopa i troška po akciji. Pored toga proverite mogući jaz na otvaranju i zajednički pad više pozicija, imajući na umu da likvidnost pre objave pruža samo ograničenu informaciju o ceni po kojoj bi nalog mogao biti izvršen nakon objave.']
 ],
 '3-3/c4':[
  ['Odluka koju možemo proveriti','U belešci navedite šta je bilo poznato u trenutku odluke, kolika je vrednost akcije u najmanje dva scenarija i koji bi dokaz oborio vašu tezu. Dodajte i stres račun za slabiju naplatu i otvaranje ispod stopa, a na kraju zapišite koji biste podatak sledeći potražili.']
 ]
};

const appliedNotes = {
 'trzista-vreme':[
  ['Od kamate do odluke o projektu',[
   'Nacrtajte vremensku liniju i trenutak „danas“ označite sa t = 0. Neto sadašnja vrednost (NPV) jednaka je sadašnjoj vrednosti svih budućih priliva i odliva umanjenoj za početno ulaganje. Ako danas uložite 100, a na kraju svake od naredne dve godine dobijete po 60, pri stopi od 8% NPV iznosi oko 7,00. Pozitivna NPV znači da projekat, pod datim pretpostavkama, stvara više vrednosti od alternative koju predstavlja diskontna stopa.',
   'Za kredit sa jednakim ratama koje dospevaju na kraju perioda važi A = PV × r / (1 − (1 + r)⁻ⁿ). Za kredit od 15.000 evra na pet godina, uz nominalnu kamatnu stopu od 6% i mesečne rate, r iznosi 0,005, n iznosi 60, a rata oko 289,99 evra bez naknada. Kod redovne štednje, nasuprot tome, posmatrate buduću vrednost niza uplata: ako na kraju svakog meseca tokom 40 godina uplaćujete po 200 uz nominalnih 7% sa mesečnim kamatenjem, ukupno ćete uplatiti 96.000, a buduća vrednost iznosiće oko 525.000 - razliku čini upravo složena kamata.',
   'Vreme udvostručenja ulaganja pri složenoj kamati računa se kao ln(2) / ln(1 + r), dok pravilo 72 daje brzu približnu procenu: pri godišnjoj stopi od 8% novac se udvostručuje za oko devet godina. Ovaj račun možete odmah uporediti sa diskontovanjem i sa realnom vrednošću novca, koja se obrađuje u celini o inflaciji.'
  ]]
 ],
 'trzista-nalozi':[
  ['Od naloga do podataka koje analiziramo',[
   'Fjučers je standardizovan berzanski ugovor o budućoj kupovini ili prodaji, forward se dogovara neposredno između dve strane, opcija kupcu daje pravo, ali ne i obavezu, uz plaćenu premiju, a svop predstavlja razmenu novčanih tokova pod dogovorenim uslovima. Isti izveštaj o veličini tržišta može prikazivati dnevni promet, tržišnu kapitalizaciju ili nominalnu vrednost otvorenih ugovora, pa najpre utvrdite koju veličinu zapravo čitate. Kod kriptoimovine centralizovana menjačnica obično ima knjigu naloga, dok decentralizovano tržište može koristiti bazene likvidnosti.',
   'Poslednju transakciju, najbolju kupovnu i prodajnu cenu i raspoložive količine čuvajte kao zasebne podatke. Sveća se gradi isključivo od završenih transakcija, pa se dnevni maksimum od 105 može pojaviti i uz vrlo malu količinu. Zamislite pravilo koje kupuje čim cena dotakne 105 i u laboratoriji proverite šta se dešava sa prosečnom cenom izvršenja kada je tražena količina veća od one koja je raspoloživa na prvom ask nivou.'
  ]]
 ],
 'trzista-ucesnici':[
  ['Indeks kao merilo i valutna zaštita',[
   'Pri izboru referentnog indeksa prvo odredite tržište, valutu i vrstu prinosa koju poredite. Ako akcija poraste 4%, a domaći indeks 6% u istom periodu, akcija je za indeksom zaostala 2 procentna poena. Tržišna kapitalizacija jednaka je ceni pomnoženoj brojem akcija, ali indeks može veću težinu davati slobodno raspoloživim akcijama (free float) i ograničavati udeo pojedinačne kompanije.',
   'Za uvoznika kome za tri meseca dospeva faktura od 50.000 evra, rast kursa EUR/RSD direktno povećava trošak u dinarima. Ako unapred ugovori kurs od 118, njegova obaveza iznosi tačno 5.900.000 dinara bez obzira na buduće kretanje kursa, što ilustruje osnovnu namenu forward ugovora. Mali investitor koji trguje uz finansijsku polugu nalazi se u drugačijoj situaciji: svaka promena osnovice odnosi se na poziciju veću od uplaćenog iznosa, pa u račun mora uključiti troškove finansiranja, vrednost kolaterala i uslov prinudnog zatvaranja pozicije.'
  ]]
 ],
 'trzista-monetarno':[
  ['Od monetarne odluke do hipoteze',[
   'Pri analizi monetarne odluke važno je poštovati redosled. Najpre zapišite šta je tržište očekivalo, zatim izdvojite samu odluku, poruku o budućim kamatnim stopama i vreme objave, i tek tada posmatrajte kurs, prinose obveznica i akcije u istom vremenskom prozoru. Ako je istog dana objavljena i vest o zaradi neke kompanije, reakciju indeksa i sektora odvojite od reakcije te konkretne akcije.',
   'Račun kupovne moći iz ove celine povežite sa prvim primerom o štednji: ako novac nominalno raste 7% godišnje, a cene 3%, realni rast iznosi približno 3,88%, jer je (1,07 / 1,03) − 1 ≈ 0,0388. Pri proceni vrednosti akcije dosledno kombinujte nominalne prognoze sa nominalnom diskontnom stopom ili realne prognoze sa realnom stopom.'
  ]]
 ],
 '2-1/c1':[
  ['Od vremenske serije do zone',[
   'Na dnevnoj seriji označite uzastopne lokalne vrhove i dna: viši vrhovi uz viša dna ukazuju na uzlaznu strukturu, a niži vrhovi uz niža dna na silaznu. Ako serija nema dosledan smer, opišite raspon i granice čije bi probijanje promenilo vašu procenu. Imajte na umu i da kod vrha koji se potvrđuje sa dve sveće sa desne strane nalog može koristiti taj nivo tek nakon završetka druge sveće.',
   'ZigZag indikator spaja izdvojene vrhove i dna i olakšava opis trenda, ali se njegova poslednja grana može menjati sve dok suprotni pomak ne dostigne zadati prag. Ako vrh koristite kao atribut modela, zato uz datum vrha beležite i datum njegove potvrde. Za predviđanje naredne vrednosti koristite poznata kašnjenja, sezonske atribute i meru volatilnosti, a pre klasifikacije cele putanje utvrdite koji je njen deo bio dostupan u trenutku dodele klase.',
   'Uporedite linearni i logaritamski prikaz iste serije. Pomak sa 50 na 60 i pomak sa 100 na 120 isti su u procentima, pa na logaritamskoj osi zauzimaju isti vertikalni razmak, zbog čega je izbor ose posebno važan kada serija obuhvata više godina. Pri poređenju dnevnog i nedeljnog grafikona nedeljnu sveću formirajte od prvog otvaranja, najviše i najniže cene i poslednjeg zatvaranja u nedelji, a dok nedelja traje, za signal koji zahteva završenu sveću koristite prethodnu nedelju.'
  ]]
 ],
 '2-3/c2':[
  ['Kada ista sveća postavlja drugo pitanje',[
   'Duga donja senka uz oporavak do zatvaranja pokazuje da niže cene nisu zadržane tokom sesije. Kada se takav oblik pojavi posle pada, nazivamo ga hammer, a na vrhu rasta sličan oblik nazivamo hanging man. Analogno tome, duga gornja senka posle pada daje inverted hammer, a posle rasta shooting star. Kontekst i uslov potvrde beležimo zasebno, kako bi drugi analitičar mogao da označi iste sveće na isti način.',
   'Pogled zatim proširite na dve i tri sesije. Kod obrasca piercing druga sveća, posle pada, zatvara iznad sredine prethodnog opadajućeg tela, dok dark cloud cover predstavlja obrnut slučaj posle rasta. Harami nastaje kada se drugo telo u potpunosti nalazi unutar prethodnog, a jutarnja i večernja zvezda dodaju treću sesiju kao potvrdu promene pritiska. Pri definisanju obrasca u kodu posebno dogovorite pravila za jaz, jednaka zatvaranja i minimalnu dužinu tela.',
   'Neka prethodna sveća ima O = 105 i C = 100, a naredna otvara na 99 i zatvara na 103. Zatvaranje je iznad sredine prethodnog tela, koja iznosi 102,50, ali drugo telo ne obuhvata ceo raspon od 100 do 105, pa se ne radi o obuhvatanju. Pre konačne klasifikacije proverite kretanje cene pre ovih sveća i da li vaša definicija zahteva otvaranje ispod prethodnog minimuma.'
  ]]
 ],
 '2-5/c1':[
  ['Zajednički početak, dve putanje',[
   'Na obe putanje najpre zabeležite maksimum i minimum signalne sveće. Prvi prolaz uradite bez dodatnog uslova obima, a u drugom zahtevajte relativni obim od najmanje 1,25 i dodatnih 0,25 ATR izvan granice. Ako je ATR 2,30, a maksimum hammera 99,60, viši prag iznosi 100,175, pa zatvaranje između 99,60 i 100,175 zadovoljava prvo pravilo, ali ne i drugo.',
   'Posle laboratorije napravite tabelu sa tri kolone: prva potvrda, prva promena strukture i prva moguća cena izvršenja, a posebno upišite slučajeve u kojima je rok za potvrdu istekao. Ti slučajevi ulaze u evidenciju čak i kada vam je putanja sa potvrdom na grafikonu zanimljivija, jer bez njih procena uspešnosti postaje pristrasna.'
  ]]
 ],
 'sentiment':[
  ['Od naslova do vremenski poravnate mase podataka',[
   'Neslaganje između kretanja cene i tona vesti često se razjasni kada se pogleda šta je tržište već očekivalo. Koristan atribut je iznenađenje, na primer (objavljeni EPS − konsenzus) / |konsenzus|, pod uslovom da konsenzus ima smislen imenilac različit od nule, dok smer naslova, izvor i vreme prijema ostaju zasebne kolone. Pri obuci klasifikatora zadržite hronološku podelu podataka i pratite kako se rečnik vesti menja kroz vreme.',
   'Ako akcija poraste 0,5%, tržište 2%, a ranije procenjena beta iznosi 1,2, jednostavan model bez slobodnog člana očekuje rast akcije od 2,4%, pa je odstupanje −1,9 procentnih poena. Tržišno prilagođena razlika iz ranijeg primera iznosi −1,5, a razlika između ova dva rezultata potiče od toga što drugi račun uključuje istorijsku osetljivost akcije na indeks. Model očekivanog prinosa zato izaberite pre nego što pogledate ishod.'
  ]]
 ],
 '2-2/c1':[
  ['Brži prosek menja i signal i trošak',[
   'Uz prethodni EMA od 100 i novu cenu od 110, EMA(9) koristi težinu 0,2 i raste na 102, dok EMA(49) koristi težinu 0,04 i raste samo na 100,40. Kraći prozor zato na preokretu često reaguje ranije, ali ista ta osobina u bočnom rasponu proizvodi više kratkih preseka koji se brzo poništavaju. Promenu proseka, sam presek i izvršenje naloga posmatrajte kao tri različita trenutka.'
  ]]
 ],
 '2-2/c2':[
  ['Osmislite dva različita pravila iz istog RSI',[
   'Prvo pravilo testira da li se prinosi u narednih pet sesija posle pada RSI-ja ispod 30 razlikuju od prinosa u uporedivim danima. Drugo pravilo kupuje na sledećem otvaranju ako je RSI(2) ispod 10, a zatvaranje iznad SMA(200), i izlazi prema kratkom proseku. Prvo pravilo, dakle, meri uslovni ishod, a drugo generiše tok stvarnih pozicija, i tabela rezultata iz Python vežbe pomaže vam da ove dve računice jasno razlikujete.'
  ]]
 ],
 '2-2/c3':[
  ['Pročitajte oba preseka na istom primeru',[
   'Neka MACD raste sa −1,2 na −0,6, a signalna linija sa −1,0 na −0,8, tako da histogram prelazi sa −0,2 na +0,2. Kratki EMA je i dalje ispod dugog, ali se razlika između njih oporavlja brže od signalne linije, što ukazuje na slabljenje pada. U laboratoriji pronađite takvu situaciju i proverite da li je cena do tog dana probila poslednji lokalni otpor.'
  ]]
 ],
 '2-2/c4':[
  ['Ista cena, različite trake i isti smer bez ATR',[
   'Za sredinu od 100, standardnu devijaciju 2 i k = 2 donja traka se nalazi na 96, a ako devijacija poraste na 3 uz istu sredinu, donja traka pada na 94. Zatvaranje na 95 se u prvom slučaju nalazi van traka, a u drugom unutar njih, iako se cena nije promenila. Za razliku od traka, ATR raste i posle velikog skoka i posle velikog pada, pa je koristan za procenu veličine pomaka, dok se smer proverava strukturom i zatvaranjem.',
   'Indikator uvek treba povezati sa konkretnim pravilom. Strategija povratka ka proseku može zahtevati zatvaranje ispod donje trake i izlaz tek iznad srednje, dok strategija proboja koristi sasvim drugi mehanizam - suženje traka praćeno izlaskom iz zone u smeru promene. Ove strategije testirajte odvojeno, kako biste znali koja je hipoteza zaista dala rezultat.'
  ]]
 ],
 '1-1/c2':[
  ['Ispratite prodaju od fakture do gotovine',[
   'Firma fakturiše 100, plaća 60 troškova i knjiži amortizaciju od 10, pa njena dobit iznosi 30. Ako je naplatila samo 25, nenaplaćeno potraživanje iznosi 75, a CFO iznosi 30 + 10 − 75 = −35. Ukoliko je uz to platila još 40 za opremu, novčani tok posle ulaganja iznosi −75. Kredit može vratiti stanje na računu iznad nule, ali operativna i investiciona računica pri tome ostaju nepromenjene.'
  ]]
 ],
 '1-2/c1':[
  ['Uporedite tržišnu cenu, multiplikator i vrednost tokova',[
   'Ista akcija košta 60. Ako je EPS za poslednjih dvanaest meseci 3, trailing P/E iznosi 20, dok prognozirani EPS od 4 daje forward P/E od 15. Promenite najpre procenu EPS-a, a zatim multiplikator, i videćete koji deo promene procenjene vrednosti potiče od samog poslovanja, a koji od zahtevanog prinosa ili očekivanog rasta.',
   'Pokazatelj P/B povežite sa profitabilnošću kapitala i kvalitetom aktive, a EV/EBITDA proverite zajedno sa dugom, ulaganjima u održavanje opreme i radnim kapitalom. Kada rast ROE prati rast zaduženosti, pogledajte ROIC i trošak ukupnog kapitala. Izvori dobiti, način finansiranja i održivost ulaganja objašnjavaju mnogo više od poređenja dva izolovana multiplikatora.'
  ]]
 ],
 '1-1/c4':[
  ['Dva scenarija i dokaz koji ih razdvaja',[
   'Napravite dva scenarija, jedan sa urednom naplatom i jedan sa kašnjenjem. U oba pođite od iste prodaje i dobiti, a menjajte samo broj naplaćenih faktura. Prvo uporedite CFO i slobodni novčani tok, a zatim izračunajte koliko kredita je potrebno da se pokrije manjak. U završnoj belešci navedite šta biste proverili u starosnoj strukturi potraživanja i u napomenama o dospeću duga.'
  ]]
 ],
 'termin-2':[
  ['Opis serije, regresija i procena rizika',[
   'U pandas tabeli datum koristite kao indeks, a cene pretvorite u prinose pre nego što počnete da poredite različite instrumente. Sveska poredi tržišni fond, pojedinačnu akciju, kriptoimovinu i valutni par, koji imaju različite kalendare trgovanja, pa pre računanja korelacije uskladite datume na kojima obe serije imaju valjan prinos. Geometrijska stopa korisna je za opis prosečnog rasta uloženog kapitala, dok su medijana i kvartili korisni kada najveći pomaci iskrivljuju aritmetički prosek.',
   'Kod vremenske serije zabeležite frekvenciju, vremensku zonu i pravilnost razmaka između opservacija. Trend opisuje dugotrajnije pomeranje nivoa, sezonalnost ponavljanje vezano za kalendar, a rezidual ono što preostaje posle modeliranih komponenti. Za uzastopne cene 100, 102, 125, 103 i 104 pokretni prosek dužine pet iznosi 106,8, a pokretna medijana 103: obe mere ublažavaju sitna kolebanja, ali medijana znatno snažnije ograničava uticaj izdvojenog skoka.',
   'Istu seriju posmatrajte kroz histogram, kutijasti dijagram i QQ grafikon. Koeficijent asimetrije govori o razlici između levog i desnog repa, a eksces spljoštenosti o koncentraciji velikih odstupanja u poređenju sa normalnom raspodelom, dok test normalnosti formalno ispituje pretpostavku o raspodeli. Pri testiranju prosečnog prinosa posebno proverite zavisnost prinosa kroz vreme, koja se u finansijskim serijama često jasnije vidi u apsolutnim prinosima nego u samim prinosima.',
   'U regresiji prinosa akcije na prinos indeksa nagib predstavlja procenjenu tržišnu osetljivost: beta od 1,4 znači da model, pri promeni indeksa od jednog procentnog poena, očekuje promenu akcije od 1,4 procentna poena. R² opisuje udeo objašnjene varijabilnosti, MAE prosečnu apsolutnu grešku, a RMSE snažnije kažnjava velike promašaje. Za procenu rizika pogledajte i istorijski VaR, kao kvantil raspodele gubitaka, i najveći pad kapitala od prethodnog vrha, jer ove dve mere opisuju različite aspekte rizika.'
  ]]
 ],
 'termin-3':[
  ['Od sirovih atributa do dobro definisanih ulaza',[
   'Datum i vremenska zona određuju redosled podataka. Cena i obim trgovanja su brojevi sa jedinicom mere, sektor je nominalna kategorija, a kreditni rejting ima prirodan redosled. Ako model zahteva numeričke ulaze, sektor predstavite binarnim kolonama, a rejting možete kodirati rangom, uz svest da razmak između susednih ocena nema unapred poznato metričko značenje.',
   'Prvi korak je razumeti zašto podatak nedostaje. Kod mehanizma MCAR nedostajanje je nezavisno i od opaženih i od neopaženih podataka, kod MAR se može objasniti opaženim atributima, a kod MNAR zavisi od same neopažene vrednosti ili njenog uzroka. Ako, na primer, cene nedostaju zbog prekida trgovanja upravo u stresnim danima, prosto brisanje takvih redova veštački ulepšava procenu rizika. U tabelarnim podacima svoje mesto imaju medijana po grupi, imputacija preko najbližih suseda i višestruka imputacija, dok u vremenskim serijama treba razmotriti poslednju poznatu vrednost, vrednost iz istog perioda prethodnog ciklusa ili model stanja kao što je Kalmanov filter.',
   'Za nedostajuće podatke na raspolaganju su brisanje, zamena medijanom, popunjavanje poslednjom poznatom vrednošću i interpolacija, a izbor zavisi od toga da li opisujete završenu istoriju ili računate signal u trenutku odluke - interpolacija, naime, koristi buduću vrednost. Obim trgovanja deset puta veći od medijane prvo uporedite sa objavama, promenama izvora podataka i korporativnim događajima. Pravilo tri standardne devijacije i interkvartilni raspon služe za pregled podataka, a uklanjanje, ograničavanje ili logaritmovanje ekstremnih vrednosti menja ono što model može da nauči.',
   'Agregacija kroz vreme formira novu sveću od prvog otvaranja O, najveće cene H, najmanje cene L, poslednjeg zatvaranja C i zbira obima V, dok agregacija atributa objedinjuje različite kriterijume u jednu ocenu. Ako likvidnost ima ocenu 0,8, profitabilnost 0,6, a njihove težine iznose 0,4 i 0,6, ponderisana ocena iznosi 0,68. Pre objedinjavanja uskladite skalu i smer poželjnosti, i imajte na umu da jako korelisani atributi mogu dvostruko nagraditi istu osobinu.',
   'Ponderisana suma dozvoljava da visoka ocena po jednom kriterijumu nadoknadi slabu ocenu po drugom. Ako, međutim, zahtevate da i likvidnost i kvalitet podataka pređu određeni prag, minimum ili proizvod dovode do drugačije odluke, dok maksimum predstavlja pravilo po kome je dovoljno da jedan kriterijum bude jak. U materijalu sa predavanja ova ideja se dalje razvija kroz t-norme i t-konorme, Sugeno i Šokeov integral i logičku agregaciju. Pre izbora operatora proverite ograničenost rezultata, monotonost u odnosu na poželjne kriterijume i da li međusobna zavisnost kriterijuma menja smisao ocene.',
   'Selekcija atributa zadržava originalne promenljive, dok PCA formira nove promenljive kao linearne kombinacije postojećih. Postupak je sledeći: najpre standardizujte atribute na trening skupu, izračunajte komponente, pogledajte udeo objašnjene varijanse, a zatim iste transformacije primenite na test skup. Prva komponenta često predstavlja zajedničko kretanje sredstava, ali njeno tumačenje treba proveriti preko težina i ponašanja komponente kroz vreme. Metode filtera rangiraju atribute pre obuke, metode omotača mere učinak modela na podskupovima atributa, a ugrađena selekcija odvija se tokom samog učenja - u svim slučajevima izbor se vrši isključivo na trening skupu.',
   'Slajdovi sa predavanja primenjuju isti redosled i na slike: najpre se čiste oznake i usklađuju dimenzije, zatim se skaliraju vrednosti piksela, a potom se proverava da li augmentacija čuva značenje klase. Kod grafikona, na primer, rotacija može promeniti značenje vremenske ose. Ako rešavate problem klasifikacije sa retkim signalima, naduzorkovanje ili poduzorkovanje primenite isključivo unutar trening skupa, dok test skup zadržava originalnu učestalost klasa.'
  ]]
 ],
 'termin-4':[
  ['Kako devet pravila iz sveske koristi podatke',[
   'Pravila „cena iznad dugog proseka“ i „ukrštanje dva proseka“ prate trend. Momentum kroz dvanaest meseci bira sredstva prema ranijem rastu, dok rotacija prema Šarpovom koeficijentu poredi raniji prinos po jedinici volatilnosti. Kod rotacije unapred odredite trenutak izbora sredstva i trenutak od kog se novi izbor primenjuje.',
   'Strategija ciljane volatilnosti menja izloženost prema odnosu ciljne i procenjene volatilnosti, uz unapred zadatu gornju granicu izloženosti, dok portfolio jednakih težina služi kao koristan reper. Inverzna volatilnost daje veću težinu mirnijim sredstvima, ali zanemaruje njihovu međusobnu korelaciju: ako su volatilnosti 10% i 20%, inverzne vrednosti su u odnosu 2 prema 1, pa normalizovane težine iznose oko 66,7% i 33,3%.',
   'Z-skor opisuje odstupanje cene od pokretnog proseka izraženo u standardnim devijacijama, dok pravilo kupovine posle pada zahteva unapred izabran negativan prinos. Oba pravila polaze od hipoteze povratka ka proseku, ali se aktiviraju u različitim danima, pa zabeležite koliko se signali preklapaju i koliko su ishodi slični kada se uračuna isti trošak.'
  ]]
 ],
 '2-5/c3':[
  ['Reprodukujte prvi nalog ručno',[
   'Na kraju dana t uslov prelazi iz netačnog u tačan, a sledeće otvaranje iznosi 103, pa zatim 105. Bruto prinos tog intervala iznosi 105/103 − 1, odnosno oko 1,94%, pa uz jednokratni ulazni trošak od 0,1% početni kapital od 100 raste na približno 101,84. Svaka naredna promena pozicije nosi sopstveni trošak, a za nalog koji ostane otvoren na kraju testa unapred navedite da li ga vrednujete po poslednjoj ceni ili simulirate izlaz.'
  ]]
 ],
 'termin-11':[
  ['Izmerite razliku na istim datumima',[
   'Za svaku sesiju izračunajte neto prinos strategije umanjen za prinos repera u istoj sesiji, jer razlika proseka opisuje prednost strategije na datom uzorku. T-test iz sveske, međutim, pretpostavlja nezavisnost podataka, a klizni petodnevni prinosi dele po četiri sesije, pa standardna greška izračunata kao da su posmatranja nezavisna može biti preniska. Zato rezultat uporedite sa nepreklapajućim prozorima ili sa intervalom koji uvažava zavisnost, uz jasno navedenu metodu.',
   'Izračunajte i korelaciju dnevnih prinosa strategija, jer četiri različita naziva ne donose četvorostruku diverzifikaciju ako strategije drže istu akciju u istim danima. Pored ukupnog rezultata pogledajte periode rasta i pada repera, broj naloga i vreme provedeno u poziciji, kako biste mogli da objasnite zašto filter u jednom periodu pomaže, a u drugom eliminiše oporavak.'
  ]]
 ],
 'termin-12':[
  ['Četiri provere izbora parametara',[
   'Najpre uporedite pad rezultata između trening i test perioda i uporedite ga sa rezultatom fiksnih parametara iz literature. Zatim odredite rang izabrane kombinacije među svim kombinacijama na testu, izračunajte Spirmanovu korelaciju rangova na treningu i testu i, konačno, uporedite susedne ćelije oko maksimuma. Rangiranje svih kombinacija na testu služi isključivo naknadnoj dijagnostici: ako na osnovu njega promenite izbor, za sledeću ocenu morate izdvojiti novi, neviđeni period.',
   'Genetski algoritam razvija populaciju kandidata selekcijom, ukrštanjem i mutacijom, pri čemu u primeru sa MACD-om odbacujete kandidate kod kojih brzi period nije kraći od sporog. Bajesova pretraga, poput TPE postupka u biblioteci Optuna, koristi prethodne ocene kako bi usmerila naredne predloge. Metode poredite uz isti broj evaluacija, isto seme generatora slučajnih brojeva i istu funkciju cilja. Mreža u laboratoriji namerno je mala, kako biste mogli da pregledate celu površinu rezultata, dok originalna sveska prikazuje i druga dva postupka.'
  ]]
 ],
 '2-4/c3':[
  ['Dokumentujte četiri vremena',[
   'Za jedan nalog zapišite četiri trenutka: kada je podatak nastao, kada je postao dostupan, kada ste izračunali signal i kada ste nalog mogli da izvršite. U zapis dodajte i kako se postupa sa praznim cenama, koji su kod i parametri korišćeni i da li simulacija naplaćuje trošak i na ulazu i na izlazu, kako bi kolega pri ponavljanju proračuna dobio iste datume i iznose.'
  ]]
 ],
 '3-2/c1':[
  ['Koliko je skupa pretpostavka o uspešnosti',[
   'Uz bruto dobitak od 7,50, bruto gubitak od 3 i trošak od 0,30, očekivanje po trgovini iznosi 0,90 ako je uspešno 40% trgovina, ali pada na −0,15 ako je uspešno samo 30%. Zadržite istu bruto prednost i izračunajte koliko se tačka pokrića pomera kada trošak poraste u periodu slabe likvidnosti.'
  ]]
 ],
 '3-2/c2':[
  ['Budžet, izvršenje i zajednički rizik',[
   'Ako budžet rizika iznosi 200, stop je udaljen 3, a trošak po akciji 0,20, možete planirati 62 akcije pre primene dodatnih ograničenja. Ukoliko, međutim, tržište otvori 5 jedinica ispod ulaza, procenjeni gubitak pri izvršenju po toj ceni iznosi 62 × 5,20 = 322,40, što je znatno više od planiranog budžeta. Proverite i šta se dešava kada istovremeno držite dve akcije iz istog sektora.'
  ]]
 ],
 '3-3/c4':[
  ['Završni rad kroz jednu odluku',[
   'Izaberite jednu akciju i odgovarajući indeks, opišite strukturu cene i objavu koja je promenila očekivanja tržišta, a zatim definišite jedno pravilo trgovanja, uz trenutak izvršenja, procenjeni trošak i uslov koji bi oborio vašu tezu. Izračunajte neto prinos, najveći pad, broj naloga i rezultat repera u istom periodu, a u zaključku jasno odvojite nalaz o samoj akciji od nalaza o pravilu.'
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
