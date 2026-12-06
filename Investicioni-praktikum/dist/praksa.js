/* Primene u praksi za delove lekcija koji nisu organizovani kroz stepSection.
   Svaki unos opisuje konkretnu situaciju u kojoj se znanje iz tog dela koristi. */
const praksaPrimeri = {
  'trzista-vreme': [
    'Banke, lizing kuće i investicioni fondovi svakodnevno koriste diskontovanje, pa kada banka odobrava stambeni kredit, rata se računa formulom anuiteta, a kada fond procenjuje obveznicu, cena se dobija kao zbir diskontovanih kupona i glavnice. Isti postupak primenjuje i preduzeće koje bira između dva projekta, jer upoređuje njihove neto sadašnje vrednosti pri istoj stopi.',
    'U ličnim finansijama ovo znanje koristite kada poredite ponude štednje sa različitim načinom pripisivanja kamate ili kada procenjujete da li je isplativije platiti robu odmah uz popust ili na rate bez kamate, a u oba slučaja odgovor daje sadašnja vrednost.'
  ],
  'trzista-nalozi': [
    'Portfolio menadžeri koji kupuju velike pakete akcija retko šalju jedan tržišni nalog, jer bi on „pojeo“ više nivoa knjige naloga i podigao prosečnu cenu. Umesto toga nalog dele na manje delove ili koriste limit naloge i algoritme poput VWAP-a, koji izvršenje raspoređuju tokom dana.',
    'Na Beogradskoj berzi, gde je likvidnost mnogih akcija niska, ovaj problem je još izraženiji, pa pre kupovine treba pogledati dubinu knjige naloga i proceniti koliko bi vaš nalog pomerio cenu, jer razlika između poslednje cene i stvarne cene izvršenja može biti veća od očekivanog prinosa.'
  ],
  'trzista-ucesnici': [
    'Domaći investitor koji kupuje akcije preko brokera prolazi kroz ceo lanac opisan u ovom delu, pri čemu broker prosleđuje nalog berzi, nalog se uparuje u knjizi naloga, a Centralni registar promenu vlasništva evidentira pri saldiranju, dva radna dana posle zaključenja posla (T+2). Zbog minimalnih naknada mali nalozi su relativno skupi, pa se u praksi isplati ređe trgovati većim iznosima.',
    'Kompanije koje izvoze ili uvoze robu svakodnevno su izložene deviznom riziku. Izvoznik koji za tri meseca očekuje uplatu u evrima može forward ugovorom unapred fiksirati kurs i tako zaštititi maržu, čak i ako se kurs u međuvremenu promeni na njegovu štetu.'
  ],
  'trzista-monetarno': [
    'Na dan objave odluke o referentnoj kamatnoj stopi analitičari u bankama prate tri stvari: samu odluku, saopštenje o budućoj politici i reakciju kursa i prinosa na državne obveznice u prvim minutima. Ako je odluka bila očekivana, tržište često reaguje tek na ton saopštenja, a ne na samu promenu stope.',
    'Za investitora u akcije ovo ima neposrednu posledicu, jer rast očekivanih kamatnih stopa najviše pogađa kompanije čija je vrednost vezana za udaljene novčane tokove, kao što su tehnološke kompanije u fazi rasta, dok banke ponekad imaju koristi od viših stopa.'
  ],
  '2-1/c1': [
    'Trgovci na deviznom tržištu obično analizu počinju na višem vremenskom okviru, tako da na dnevnom grafikonu određuju smer trenda i ključne zone, a tek zatim na satnom grafikonu traže trenutak ulaza u smeru dnevnog trenda. Na taj način izbegavaju da kupuju u lokalnom oporavku unutar izraženog silaznog trenda.',
    'U automatizovanim sistemima swing tačke se programski određuju pravilom fiksnog broja sveća levo i desno, a datum potvrde čuva se kao posebna kolona, kako backtest ne bi koristio vrh pre nego što je on zaista bio poznat.'
  ],
  '2-3/c2': [
    'Obrasci od dve sveće najčešće se koriste kao okidač, a ne kao samostalan signal, pa analitičar najpre odredi zonu podrške na dnevnom grafikonu, a zatim čeka bikovsko obuhvatanje upravo u toj zoni, uz stop ispod minimuma formacije. Bez zone i konteksta isti obrazac usred raspona ima mnogo manju vrednost.',
    'Pri programskom skeniranju tržišta važno je da se definicija obrasca ne menja od instrumenta do instrumenta, jer se samo tako može izmeriti stvarna učestalost i uspešnost obrasca na većem uzorku.'
  ],
  '2-1/c2': [
    'Institucionalni trgovci podršku i otpor često posmatraju kao zone u kojima se nalaze veliki limit nalozi ili stop nalozi drugih učesnika. Kratak proboj kroz očigledan nivo koji se brzo vrati u raspon, takozvani lažni proboj, nastaje upravo kada se aktiviraju stop nalozi, a nova tražnja izostane.',
    'U praksi se zato ulaz posle proboja često uslovljava zatvaranjem izvan zone ili ponovnim testom nivoa sa druge strane, uz stop koji nije postavljen na najočiglednijem mestu, tik iza okruglog broja.'
  ],
  '2-3/c3': [
    'Figure poput dvostrukog vrha i glave i ramena posebno su popularne među trgovcima akcijama na dnevnom i nedeljnom grafikonu, gde se formiraju tokom više nedelja. Profesionalni analitičari ih koriste prvenstveno za upravljanje rizikom, pa je probijanje linije vrata signal da treba smanjiti izloženost, a ne nužno i da treba otvoriti kratku poziciju.',
    'Pre nego što se osloni na projektovani cilj, praktičar proverava gde se nalaze naredne zone podrške, jer cilj izveden iz visine figure često nailazi na prepreku znatno ranije.'
  ],
  '2-5/c1': [
    'Metod „sveću po sveću“ koriste i profesionalni trgovci u treningu, tako što se grafikon zaustavi na trenutku odluke, zapiše se plan sa ulazom, stopom i ciljem, i tek tada se otkriva nastavak. Ovakva vežba razvija disciplinu i pokazuje koliko često se prvi utisak razlikuje od kasnijeg ishoda.',
    'Isti pristup primenjuje se i u proveri automatskih strategija, gde se simulacija izvršava bar po bar, a strategija u svakom trenutku vidi samo završene sveće, čime se sprečava curenje informacija iz budućnosti.'
  ],
  '2-2/c1': [
    'Pokretni prosek od 200 dana jedan je od najpraćenijih pokazatelja na svetskim tržištima, pa finansijski mediji redovno izveštavaju kada indeks poput S&P 500 padne ispod njega, dok ga mnogi fondovi koriste kao jednostavan filter režima i smanjuju izloženost akcijama kada je cena ispod proseka.',
    'Kraći proseci, poput EMA 20, češće se koriste za praćenje dinamičke podrške u trendu i za određivanje trenutka ulaza, pri čemu trgovac čeka da se cena povuče do proseka pre nego što kupi.'
  ],
  '2-2/c2': [
    'RSI se u praksi najčešće koristi kao filter, a ne kao samostalan signal. Strategije povratka ka proseku na akcijama, poput kupovine kada RSI(2) padne ispod 10 dok je cena iznad SMA(200), godinama su bile predmet istraživanja upravo zato što kombinuju kratkoročnu preprodatost sa dugoročnim uzlaznim trendom.',
    'Divergencije analitičari koriste kao upozorenje da treba pooštriti upravljanje rizikom, na primer pomeriti stop ili delimično realizovati dobit, a ne kao znak za trenutni ulaz u suprotnom smeru.'
  ],
  '2-2/c3': [
    'MACD je široko rasprostranjen na platformama za trgovanje jer jednim pogledom pokazuje i smer i promenu zamaha. Mnogi trgovci prate presek histograma i nule kao rani signal slabljenja trenda, dok presek MACD i nule koriste kao potvrdu promene smera.',
    'Pošto je MACD izražen u jedinicama cene, pri skeniranju većeg broja akcija praktičari ga često normalizuju, na primer deljenjem sa cenom ili sa ATR-om, kako bi vrednosti bile uporedive.'
  ],
  '2-2/c4': [
    'Bollinger trake koriste se na dva suprotna načina, tako da na tržištima koja se kreću u rasponu, poput nekih valutnih parova tokom azijske sesije, trgovci kupuju blizu donje i prodaju blizu gornje trake, dok na tržištima sa trendom suženje traka posmatraju kao najavu proboja.',
    'Opcioni trgovci posebno prate suženje traka, jer niska istorijska volatilnost često znači jeftinije opcije, pa se kupovina opcija pre očekivanog širenja smatra povoljnijom.'
  ],
  '2-2/c5': [
    'ATR je jedan od najkorisnijih alata za upravljanje rizikom, pa mnogi trgovci stop postavljaju na udaljenosti od 1,5 do 3 ATR od ulaza i veličinu pozicije prilagođavaju tako da gubitak do stopa uvek iznosi isti procenat računa, bez obzira na to koliko je instrument volatilan.',
    'Upravnici fondova ATR koriste i za poređenje volatilnosti različitih instrumenata, pa u portfoliju sa više valutnih parova manju poziciju dobijaju oni čiji je ATR, izražen u procentima cene, veći.'
  ],
  '2-5/c2': [
    'U praksi se nekoliko indikatora obično posmatra zajedno na istom grafikonu, ali iskusni analitičari biraju po jedan indikator za svaku dimenziju: pokretne proseke za trend, RSI ili MACD za zamah, ATR za volatilnost i obim za potvrdu. Tako izbegavaju da im tri indikatora izvedena iz iste cene daju lažan utisak tri nezavisne potvrde.',
    'Pri pisanju istraživačkog izveštaja o preokretu uobičajeno je da se za svaki indikator navede tačan trenutak signala, kako bi čitalac mogao da proceni koliko je svaki od njih kasnio za cenom.'
  ],
  '1-1/c2': [
    'Kreditni analitičari u bankama gotovo uvek počinju od izveštaja o novčanim tokovima, a ne od bilansa uspeha, jer se kredit otplaćuje iz gotovine, a ne iz dobiti. Firma koja godinama prikazuje dobit, a ima negativan operativni novčani tok, ulazi u posebnu kategoriju rizika.',
    'Investitori na isti način proveravaju kvalitet zarade, pa ako je odnos operativnog novčanog toka i neto dobiti dugoročno blizu 1 ili veći, dobit se smatra kvalitetnom, a ako je stalno znatno manji, potrebno je ispitati potraživanja i zalihe.'
  ],
  '1-1/c3': [
    'Slobodni novčani tok je osnova za isplatu dividendi i otkup akcija, pa analitičari prate odnos isplaćenih dividendi i FCF-a, jer kompanija koja isplaćuje više od slobodnog novčanog toka finansira dividende zaduživanjem ili smanjenjem gotovine, što dugoročno nije održivo.',
    'U vrednovanju putem diskontovanih novčanih tokova (DCF) upravo se projektovani FCF diskontuje na sadašnju vrednost, pa svaka greška u proceni održivog FCF-a direktno utiče na procenu vrednosti kompanije.'
  ],
  '1-1/c4': [
    'Studije slučaja poput ove deo su svakodnevnog rada analitičara pri proceni kompanija pre izdavanja obveznica ili odobravanja kredita. Posebna pažnja posvećuje se situacijama u kojima rast gotovine potiče od novog duga, jer menadžment u saopštenjima često ističe rast gotovine bez objašnjenja njenog izvora.',
    'Revizori i regulatori rast potraživanja brži od rasta prihoda tretiraju kao jedan od standardnih signala za dodatnu proveru priznavanja prihoda.'
  ],
  '1-2/c1': [
    'P/E je najčešće citiran pokazatelj vrednovanja u finansijskoj štampi i izveštajima brokera, pa se indeksi i sektori redovno porede po prosečnom P/E. Iskusni analitičari, međutim, uvek proveravaju da li je P/E izračunat na prošloj ili očekivanoj zaradi, jer razlika u ciklusu može biti velika.',
    'PEG je postao popularan kao alat za izbor akcija rasta, pri čemu investitori traže kompanije sa PEG ispod 1, smatrajući da tržište tada nedovoljno ceni rast, ali uz obaveznu proveru kvaliteta i održivosti tog rasta.'
  ],
  '1-2/c3': [
    'Investitori poput Vorena Bafeta ističu da je dugoročno visok povrat na kapital uz nisku zaduženost jedan od najpouzdanijih znakova kvalitetne kompanije, a DuPont analiza u praksi služi upravo tome da se proveri da li visok ROE potiče iz marže i obrta ili iz poluge.',
    'Konsultantske kuće i korporativni finansijski timovi koriste razliku između ROIC i WACC kao meru stvaranja vrednosti pri odlučivanju o novim investicijama i akvizicijama.'
  ],
  '1-4/c1': [
    'Mnogi poznati računovodstveni skandali otkriveni su upravo analizom radnog kapitala, kada su potraživanja i zalihe rasli mnogo brže od prihoda, dok je operativni novčani tok zaostajao za dobiti. Analitičari koji su pratili DSO i obrt zaliha uočili su probleme pre zvaničnih objava.',
    'U svakodnevnoj praksi kratkoročni investitori prate i promenu DSO iz kvartala u kvartal, jer nagli rast može najaviti slabiju naplatu ili agresivnije uslove prodaje.'
  ],
  '3-1/c2': [
    'Zamke vrednosti česte su u industrijama koje prolaze kroz strukturne promene, kao što su tradicionalni mediji, maloprodaja koju potiskuje internet trgovina ili proizvođači tehnologije koja zastareva. Akcije takvih kompanija godinama mogu izgledati jeftino po P/E, dok zarada i dalje opada.',
    'Investitori koji traže potcenjene kompanije zato uz nizak multiplikator uvek traže i katalizator, odnosno konkretan događaj ili promenu koja bi mogla da zatvori razliku između cene i vrednosti.'
  ],
  'sentiment': [
    'Analitičke kuće danas automatski obrađuju hiljade vesti dnevno i svakoj dodeljuju ocenu tona, a zatim prate kako se ocena odnosi prema očekivanjima i reakciji cene. Ključna praktična lekcija je da tržište reaguje na iznenađenje, a ne na samu vest, pa se dobra vest koja je bila očekivana često završava padom cene.',
    'U studijama događaja koje se koriste u istraživanjima i u sudskim veštačenjima o šteti za investitore, upravo tržišno prilagođeni prinos služi za procenu koliko je neka objava zaista uticala na cenu.'
  ],
  '3-3/c1': [
    'FOMO je posebno izražen u periodima naglog rasta pojedinačnih akcija ili kriptovaluta, kada društvene mreže i mediji pojačavaju utisak da svi drugi zarađuju. Profesionalni trgovci se od toga štite pisanim planom trgovine, u kome je unapred određena najviša prihvatljiva ulazna cena.',
    'Ako cena pobegne iznad tog nivoa, disciplinovan trgovac propušta priliku i čeka novu postavku, svestan da je propuštena prilika jeftinija od ulaza sa lošim odnosom nagrade i rizika.'
  ],
  '3-3/c3': [
    'Dnevnik odluka standardna je praksa u profesionalnim fondovima, gde se pre svake odluke beleže teza, očekivani raspon ishoda i uslov invalidacije, a periodični pregled dnevnika pokazuje da li su procene bile dobro kalibrisane. Na taj način se ishod jedne trgovine odvaja od kvaliteta procesa.',
    'Pitanje „da li bih ovu akciju danas kupio po trenutnoj ceni?“ koriste mnogi upravljači portfolija upravo da bi neutralisali uticaj ulazne cene i averzije prema gubitku na odluku o prodaji.'
  ],
  '2-5/c3': [
    'Pre nego što strategiju puste u rad sa stvarnim novcem, kvantitativni timovi je testiraju na istorijskim podacima sa realističnim troškovima, a zatim je nekoliko meseci prate na demo računu ili sa malim iznosom. Tek kada se rezultati u stvarnom vremenu slažu sa očekivanjima iz testa, kapital se postepeno povećava.',
    'Poređenje sa strategijom „kupi i drži“ obavezan je deo svakog izveštaja, jer strategija koja zarađuje manje od pasivnog ulaganja uz veći rizik nema ekonomsko opravdanje.'
  ],
  '2-4/c3': [
    'U investicionoj industriji ponovljivost je preduslov za odobravanje strategije, pa tim za upravljanje rizikom samostalno ponavlja backtest sa istim podacima i parametrima, a strategija se odbacuje ako rezultat nije moguće reprodukovati. Zbog toga se uz izveštaj predaju i kod, podaci i dnevnik svih isprobanih varijanti.',
    'Isti standard važi i u akademskim radovima i u seminarskom radu, gde čitalac mora moći da ponovi svaki korak i dobije iste brojeve.'
  ],
  '3-2/c1': [
    'Profesionalni trgovci odnos nagrade i rizika određuju pre ulaska u svaku poziciju i retko ulaze u trgovine sa odnosom manjim od 1,5 do 2. Važnija od samog odnosa je, međutim, kombinacija odnosa i stvarne uspešnosti, pa se oba podatka redovno prate u statistici trgovanja.',
    'Na platformama za trgovanje alat za određivanje nivoa stopa i cilja automatski prikazuje odnos nagrade i rizika, ali odgovornost da su nivoi postavljeni na smislenim mestima, a ne samo radi lepog odnosa, ostaje na trgovcu.'
  ],
  '3-2/c2': [
    'Pravilo fiksnog procenta rizika, najčešće od 0,5% do 2% računa po trgovini, osnovni je princip upravljanja novcem kod većine profesionalnih trgovaca. Ono obezbeđuje da ni niz od deset uzastopnih gubitaka ne ugrozi račun, jer se veličina pozicije automatski smanjuje kako kapital opada.',
    'Fondovi pored rizika pojedinačne pozicije prate i ukupnu izloženost po sektorima i faktorima, jer u periodima krize korelacije rastu i pozicije koje su delovale nezavisno počinju da gube istovremeno.'
  ],
  '3-3/c4': [
    'Investiciona beleška poput ove standardan je dokument u fondovima i bankama, u kome analitičar na jednoj do dve strane predstavlja tezu, ključne brojeve, rizike i plan izvršenja, a investicioni komitet na osnovu nje donosi odluku. Dobra beleška uvek sadrži i jasan uslov pod kojim se teza napušta.',
    'Kombinacija fundamentalne i tehničke analize u istoj belešci uobičajena je u praksi, jer fundamentalna analiza odgovara na pitanje šta kupiti, a tehnička na pitanje kada i pod kojim uslovima.'
  ]
};
