/* Analiza kroz vreme za slučajeve iz prakse. Svaki korak je vezan za tačku, sveću ili stub na grafikonu, a brojanje počinje od 1. */
const praksaTok = {
  'p1-sistem': [
    {i: 2, naslov: 'Prvi manjak', tekst: 'Zalihe padaju sa 500 na 380 komada. Menadžer koji gleda samo trenutno stanje naručuje 20 komada do cilja, ali sledeće nedelje ponovo vidi manjak, jer porudžbina još nije stigla, pa naručuje još jednom.'},
    {i: 4, naslov: 'Dupla porudžbina je na putu', tekst: 'Kada zalihe dođu do dna od 260 komada, za isti manjak su već naručene tri pošiljke. Menadžer koji uračunava robu u dolasku u ovom trenutku ne bi naručio ništa dodatno.'},
    {i: 7, naslov: 'Višak od 640 komada', tekst: 'Sve porudžbine stižu gotovo istovremeno, pa zalihe skaču daleko iznad cilja. Menadžer tada prestaje da naručuje, zalihe ponovo padaju i ciklus kreće iz početka.'},
    {i: 12, naslov: 'Pravilo koje možete primeniti', tekst: 'Kada odluka deluje sa kašnjenjem, uvek posmatrajte zbir trenutnog stanja i onoga što je već pokrenuto. Isto pravilo važi za naloge na berzi koji još nisu izvršeni i za pozicije koje su u procesu zatvaranja.'}
  ],
  'p1-agregacija': [
    {i: 2, naslov: 'Težinska suma', tekst: 'Sa jednakim težinama akcija A dobija ocenu 0,62, a akcija B ocenu 0,58, pa razlika deluje mala i u korist akcije A.'},
    {i: 4, naslov: 'Minimum otkriva slabost', tekst: 'Najslabiji kriterijum akcije A je likvidnost sa ocenom 0,10, dok je najslabija ocena akcije B 0,45. Ako likvidnost smatrate neophodnim uslovom, akcija A ispada iz izbora bez obzira na visok prinos.'},
    {i: 4, naslov: 'Kako da odlučite', tekst: 'Najpre odredite koji kriterijumi predstavljaju neophodne uslove, a koji se mogu međusobno nadoknaditi. Uslove proverite minimumom ili pragom, a alternative koje ih ispunjavaju rangirajte težinskom sumom.'}
  ],
  'p2-prinosi': [
    {i: 3, naslov: 'Posle dva meseca', tekst: 'Rast od 10% i pad od 10% daju aritmetički prosek prinosa jednak nuli, ali ulog od 100 vredi 99, jer je 1,1 · 0,9 = 0,99.'},
    {i: 5, naslov: 'Gubitak se ponavlja', tekst: 'Svaki naredni par takvih meseci umanjuje vrednost za još 1%, pa posle četiri meseca ulog vredi 98,01.'},
    {i: 9, naslov: 'Kraj perioda', tekst: 'Posle osam meseci ulog vredi 96,06, iako je prosečan mesečni prinos i dalje nula. Kada upoređujete fondove, zato tražite složeni godišnji prinos (CAGR), a ne prosečan mesečni prinos.'}
  ],
  'p2-deskriptiva': [
    {i: 1, naslov: 'Šta kaže normalni model', tekst: 'Prema normalnoj raspodeli, pad veći od tri standardne devijacije ima verovatnoću od oko 0,135%, pa se u 252 trgovačka dana očekuje približno 0,34 takvih dana godišnje.'},
    {i: 2, naslov: 'Šta kaže istorija', tekst: 'U stvarnim podacima takvih dana ima oko četiri godišnje, što je više od deset puta više od očekivanog. Za procenu gubitaka zato koristite istorijske kvantile i stres scenarije, a ne samo standardnu devijaciju.'}
  ],
  'p2-pokretni': [
    {i: 4, naslov: 'Mirna serija', tekst: 'Cena se kreće između 50 i 52, a pokretni prosek i pokretna medijana prate je gotovo identično.'},
    {i: 5, naslov: 'Pogrešan unos', tekst: 'U podacima se umesto 52 pojavljuje 80. Pokretni prosek zbog toga skače na 60,7 i šalje signal za kupovinu, dok medijana ostaje na 52.'},
    {i: 7, naslov: 'Greška još traje', tekst: 'Dva dana kasnije prosek je i dalje oko 61,7, jer pogrešna vrednost ostaje u prozoru, pa strategija koja kupuje na skoku proseka drži poziciju bez stvarnog razloga.'},
    {i: 9, naslov: 'Šta da radite u praksi', tekst: 'Pre računanja signala proverite sve dnevne promene veće od, na primer, 15% i uporedite ih sa drugim izvorom podataka. Pokretna medijana pritom može da posluži kao jednostavan automatski detektor ovakvih grešaka.'}
  ],
  'p2-korelacija': [
    {i: 5, naslov: 'Mirni meseci', tekst: 'Pokretna korelacija je oko 0,3, baš kao što je investitor pretpostavio, pa diverzifikacija smanjuje rizik portfolija.'},
    {i: 8, naslov: 'Kriza', tekst: 'Korelacija skače na 0,86, obe akcije padaju istovremeno i portfolio gubi gotovo kao da je ceo kapital uložen u jednu akciju.'},
    {i: 12, naslov: 'Kako da primenite', tekst: 'Rizik portfolija izračunajte dva puta, jednom sa uobičajenom korelacijom, a drugi put sa korelacijom bliskom jedinici. Ako je gubitak u drugom scenariju neprihvatljiv, izloženost smanjite unapred, a ne tek kada kriza počne.'}
  ],
  'termin-2': [
    {i: 1, naslov: 'Dnevna volatilnost', tekst: 'Standardna devijacija dnevnih prinosa akcije iznosi 1,2%.'},
    {i: 2, naslov: 'Pogrešno skaliranje', tekst: 'Ako se dnevna devijacija pomnoži sa 252, dobija se 302%, što bi značilo da se cena tipično menja nekoliko puta tokom godine, a to nema smisla za ovakvu akciju.'},
    {i: 3, naslov: 'Ispravno skaliranje', tekst: 'Pri nezavisnim prinosima sabiraju se varijanse, a ne standardne devijacije, pa godišnja volatilnost iznosi 1,2% · √252 ≈ 19%. Na isti način nedeljne podatke skalirate faktorom √52.'}
  ],
  'p3-nedostajuci': [
    {i: 1, naslov: 'Test sa interpolacijom', tekst: 'Interpolirani dani nose informaciju iz narednog dana, pa strategija deluje kao da unapred zna smer kretanja i ostvaruje 14% godišnje.'},
    {i: 2, naslov: 'Test bez budućih podataka', tekst: 'Kada se praznina popuni poslednjom poznatom cenom, koja je u tom trenutku zaista bila dostupna, rezultat pada na 6% godišnje.'},
    {i: 3, naslov: 'Stvarno trgovanje', tekst: 'U stvarnom trgovanju strategija ostvaruje 5,5%, što je vrlo blizu ispravnog testa. Zato u svakom testu proverite da li se neka vrednost računa iz podataka koji nastaju posle trenutka odluke.'}
  ],
  'p3-outlieri': [
    {i: 1, naslov: 'Posle brisanja', tekst: 'Ako se uklone svi dani kod kojih je |z| veće od 3, VaR na nivou od 99% iznosi 2,8% i rizik deluje umereno.'},
    {i: 2, naslov: 'Sa stvarnim ekstremima', tekst: 'Kada se stvarni padovi zadrže, VaR raste na 4,6%. Svaki ekstrem zato proverite u drugom izvoru, greške u podacima ispravite, a stvarne događaje ostavite u uzorku.'}
  ],
  'p3-skaliranje': [
    {i: 1, naslov: 'Rezultat koji zavarava', tekst: 'Kada se parametri skaliranja izračunaju na celom skupu podataka, model na testu postiže tačnost od 64%.'},
    {i: 2, naslov: 'Ispravan test', tekst: 'Kada se sredina i standardna devijacija računaju samo na trening skupu, tačnost na testu pada na 52%.'},
    {i: 3, naslov: 'Stvarni rad', tekst: 'U produkciji model postiže 51%, što potvrđuje da je ispravan test realna procena. U Pythonu to znači da se metoda fit poziva samo na treningu, a transform se zatim primenjuje na test.'}
  ],
  'p3-pca': [
    {i: 2, naslov: 'Bez standardizacije', tekst: 'Obim trgovanja ima težinu 0,99, a prinos samo 0,02 u prvoj komponenti, pa PCA praktično posmatra samo obim, jer je on izražen u mnogo većim brojevima.'},
    {i: 4, naslov: 'Sa standardizacijom', tekst: 'Posle standardizacije oba atributa dobijaju težinu oko 0,7, pa prva komponenta opisuje njihovu zajedničku varijaciju. Pre PCA zato uvek proverite jedinice merenja i standardizujte atribute.'}
  ],
  'termin-3': [
    {i: 1, naslov: 'Skaliranje pre podele', tekst: 'Najveća skalirana vrednost u testu je tačno 1, jer je maksimum uzet iz celog perioda, pa novi vrh cene modelu izgleda kao nešto već viđeno.'},
    {i: 2, naslov: 'Skaliranje posle podele', tekst: 'Kada se maksimum uzme samo iz treninga, najveća vrednost u testu iznosi 1,15 i jasno pokazuje da je cena izašla iz raspona treninga, a upravo tu informaciju model mora da dobije.'}
  ],
  'trzista-vreme': [
    {i: 1, naslov: 'Ponuda A', tekst: 'Danas dobijate 100.000 dinara i možete ih odmah uložiti.'},
    {i: 2, naslov: 'Ponuda B na papiru', tekst: 'Za tri godine dobijate 120.000 dinara, što na prvi pogled izgleda kao 20% više.'},
    {i: 3, naslov: 'Ponuda B danas', tekst: 'Uz diskontnu stopu od 10% godišnje, sadašnja vrednost ponude B iznosi 120.000 / 1,331 ≈ 90.158 dinara. Ponuda A je bolja sve dok je vaš alternativni prinos veći od približno 6,3% godišnje.'}
  ],
  'trzista-nalozi': [
    {i: 1, naslov: 'Jedan tržišni nalog', tekst: 'Tržišni nalog kupuje 200 akcija po 1.000, 200 po 1.005 i 100 po 1.015 dinara, pa je prosečna cena 1.005 dinara, a ukupan trošak 2.500 dinara veći od očekivanog.'},
    {i: 2, naslov: 'Limitirani nalozi u delovima', tekst: 'Kada se kupovina podeli na nekoliko limitiranih naloga i sačeka da se knjiga naloga popuni, dodatni trošak pada na oko 500 dinara, ali raste rizik da deo naloga ostane neizvršen.'}
  ],
  'trzista-ucesnici': [
    {i: 1, naslov: 'Prinos na stranoj berzi', tekst: 'Akcija je u dolarima porasla 12%.'},
    {i: 2, naslov: 'Kurs', tekst: 'Dolar je u istom periodu oslabio 8% prema dinaru, pa svaki dolar pri konverziji vredi manje dinara.'},
    {i: 3, naslov: 'Vaš stvarni prinos', tekst: 'Prinos u dinarima iznosi 1,12 · 0,92 − 1 ≈ 3,04%. Kod stranih ulaganja zato pratite i kretanje kursa i razmotrite zaštitu, na primer terminskim ugovorom.'}
  ],
  'trzista-monetarno': [
    {i: 1, naslov: 'Duga obveznica', tekst: 'Modifikovano trajanje od oko 8 znači da rast kamatne stope od jednog procentnog poena snižava cenu obveznice za približno 8%.'},
    {i: 2, naslov: 'Kratka obveznica', tekst: 'Uz trajanje od 1,9 isti rast stope donosi gubitak od približno 1,9%. Kada se očekuje rast kamata, skraćivanje trajanja je zato osnovna zaštita portfolija obveznica.'}
  ],
  'p5-forex': [
    {i: 1, naslov: 'Pozicija od 5 lotova', tekst: 'Jedan pip na pet standardnih lotova EUR/USD vredi 50 USD, pa bi pad od 100 pipsa, što je manje od 1% kursa, odneo 5.000 USD, odnosno ceo račun, a broker bi poziciju prinudno zatvorio i pre toga.'},
    {i: 2, naslov: 'Pozicija od 0,5 lota', tekst: 'Jedan pip tada vredi 5 USD, pa isti pad košta 500 USD, odnosno 10% računa. Veličinu pozicije zato računajte kao količnik dozvoljenog gubitka i proizvoda broja pipsa do stopa i vrednosti pipsa po lotu.'}
  ],
  'p5-nalozi': [
    {i: 3, naslov: 'Zatvaranje u petak', tekst: 'Kurs se zatvara na 1,0830, a stop je postavljen na 1,0800, pa planirani gubitak iznosi 30 pipsa.'},
    {i: 4, naslov: 'Otvaranje u ponedeljak', tekst: 'Tržište otvara na 1,0770, ispod nivoa stopa, pa stop nalog postaje tržišni i izvršava se po 1,0770, a gubitak iznosi 60 pipsa umesto planiranih 30.'},
    {i: 6, naslov: 'Šta da primenite', tekst: 'Pred vikend ili važnu objavu proverite koliki bi bio gubitak pri jazu dva do tri puta većem od rastojanja do stopa i po potrebi smanjite poziciju.'}
  ],
  '2-1/c1': [
    {i: 5, naslov: 'Rastući trend', tekst: 'Na dnevnom grafikonu cena pravi sve više vrhove i sve viša dna i raste sa 92 na 105.'},
    {i: 8, naslov: 'Korekcija', tekst: 'Cena pada na 97. Na satnom grafikonu to izgleda kao snažan pad, ali je na dnevnom novo dno i dalje iznad prethodnog dna od 92, pa trend nije narušen.'},
    {i: 9, naslov: 'Ulaz uz trend', tekst: 'Prvi dan rasta posle korekcije predstavlja bolji ulaz od prodaje na padu, uz stop postavljen ispod 97.'},
    {i: 12, naslov: 'Ishod', tekst: 'Trend se nastavlja do 109, što potvrđuje da smer treba određivati na višem vremenskom okviru, a niži koristiti samo za izbor trenutka ulaza.'}
  ],
  'p7-anatomija': [
    {i: 4, naslov: 'Četiri rastuće sveće', tekst: 'Kupci vode tržište, a sveće se zatvaraju blizu svojih maksimuma.'},
    {i: 5, naslov: 'Sveća sa dugom donjom senkom', tekst: 'Cena je tokom perioda pala do 54,5, a zatvorila se na 57,9. Pošto se ovaj oblik pojavio posle rasta, reč je o hanging man sveći, koja pokazuje da su prodavci počeli da se pojavljuju.'},
    {i: 6, naslov: 'Potvrda', tekst: 'Naredna sveća se zatvara na 55,4, ispod tela prethodne sveće, čime je upozorenje potvrđeno.'},
    {i: 8, naslov: 'Ishod', tekst: 'Cena pada na 51,2. Pre nego što obrazac imenujete i na osnovu njega odlučite, zato uvek pogledajte kretanje koje mu je prethodilo.'}
  ],
  '2-3/c2': [
    {i: 4, naslov: 'Bočni raspon', tekst: 'Cena se kreće između 99 i 101 i nema izražen trend.'},
    {i: 5, naslov: 'Engulfing', tekst: 'Telo pete sveće obuhvata telo prethodne, ali u bočnom kretanju ne postoji pad koji bi ovaj obrazac mogao da preokrene.'},
    {i: 8, naslov: 'Bez potvrde', tekst: 'Cena se nijednom ne zatvara iznad 101,6 i vraća se u raspon, pa bi ulaz tek posle potvrde sačuvao kapital.'}
  ],
  'p7-skener': [
    {i: 1, naslov: 'Dvanaest slučajeva', tekst: 'Prosečan ishod od +9 pipsa izgleda ubedljivo, ali je standardna greška proseka oko 8,7 pipsa, pa rezultat ne isključuje slučajnost.'},
    {i: 2, naslov: 'Četiristo slučajeva', tekst: 'Na većem uzorku prosečan ishod obrasca pada na +1,2 pipsa.'},
    {i: 3, naslov: 'Osnova za poređenje', tekst: 'Svi barovi zajedno daju prosečno +0,5 pipsa. Razlika od 0,7 pipsa ne pokriva ni spred, pa obrazac nema prednost koja bi se mogla iskoristiti u trgovanju.'}
  ],
  '2-1/c2': [
    {i: 3, naslov: 'Otpor na 200', tekst: 'Cena dva puta prilazi nivou od 200 i oba puta se zaustavlja ispod njega.'},
    {i: 5, naslov: 'Prvi proboj', tekst: 'Cena kratko prelazi 200, a kupovina na sam dodir nivoa ulazi upravo tamo gde se aktiviraju tuđi stop nalozi.'},
    {i: 7, naslov: 'Lažni proboj', tekst: 'Cena se vraća na 193, pa je kupac koji je ušao na dodir u gubitku od 3,5%.'},
    {i: 10, naslov: 'Pravi proboj', tekst: 'Zatvaranje na 206 uz veliki obim trgovanja potvrđuje da je proboj stvaran.'},
    {i: 12, naslov: 'Test nivoa', tekst: 'Povratak na 201 testira stari otpor u novoj ulozi podrške, a odatle cena raste na 211.'}
  ],
  '2-3/c3': [
    {i: 3, naslov: 'Prvi vrh', tekst: 'Cena dostiže 135, a zatim se povlači.'},
    {i: 7, naslov: 'Drugi vrh', tekst: 'Cena ponovo dostiže 135, ali bi prodaja na ovom mestu bila nagađanje, jer linija vrata na 126 još nije probijena.'},
    {i: 9, naslov: 'Linija vrata drži', tekst: 'Cena pada na 129 i odbija se iznad linije vrata na 126.'},
    {i: 12, naslov: 'Nastavak trenda', tekst: 'Cena raste na 143, pa formacija dvostrukog vrha nije ni nastala, a prodaja na drugom vrhu donosi gubitak od oko 6%.'}
  ],
  '2-5/c1': [
    {i: 4, naslov: 'Jak trend', tekst: 'Četiri rastuće sveće zatvaraju se blizu svojih maksimuma.'},
    {i: 5, naslov: 'Doji', tekst: 'Doji na 66 pokazuje neodlučnost tržišta, što je razlog da podignete stop postojeće pozicije, ali ne i da prodajete.'},
    {i: 7, naslov: 'Trend se nastavlja', tekst: 'Cena raste do 69,6, pa bi prodaja na doji-ju u ovom trenutku već bila u gubitku.'},
    {i: 10, naslov: 'Potvrda preokreta', tekst: 'Zatvaranje na 64,5 nalazi se ispod poslednjeg dna od 65,9, i tek u tom trenutku preokret je potvrđen.'}
  ],
  '2-2/c1': [
    {i: 1, naslov: 'Brzi prosek', tekst: 'Brzi prosek generiše 46 naloga godišnje, pa uz spred od 0,2% po nalogu troškovi iznose oko 9%, a neto rezultat je −4%.'},
    {i: 2, naslov: 'Sporiji prosek', tekst: 'EMA(30) generiše 9 naloga i ostvaruje +6% posle troškova. Period proseka zato birajte prema trendu koji pratite i strategiju uvek testirajte sa uračunatim troškovima.'}
  ],
  '2-2/c2': [
    {i: 3, naslov: 'RSI prelazi 70', tekst: 'Trgovac prodaje kada RSI dostigne 72, jer smatra da je cena previsoka.'},
    {i: 8, naslov: 'Trend traje', tekst: 'RSI se zadržava između 74 i 80, a cena nastavlja da raste, pa pozicija ostaje u gubitku.'},
    {i: 12, naslov: 'Šta raditi umesto toga', tekst: 'Pre prodaje sačekajte divergenciju, odnosno niži vrh RSI-a uz viši vrh cene, a zatim i probijanje poslednjeg dna cene.'}
  ],
  '2-2/c3': [
    {i: 1, naslov: 'Bočno kretanje', tekst: 'U bočnom tržištu samo 34% preseka donosi dobitak, jer se proseci stalno prepliću.'},
    {i: 2, naslov: 'Trend', tekst: 'U trendu uspešnost raste na 58%, pa strategiji dodajte filter režima tržišta, na primer uslov da je cena iznad SMA(200).'}
  ],
  '2-2/c4': [
    {i: 3, naslov: 'Dodir gornje trake', tekst: 'Cena dodiruje gornju Bollinger traku i trgovac prodaje, očekujući povratak ka sredini.'},
    {i: 6, naslov: 'Hod uz traku', tekst: 'Cena nastavlja da raste zajedno sa trakom i svakog dana se zatvara blizu nje, pa prodaja ostaje u gubitku.'},
    {i: 9, naslov: 'Šta raditi', tekst: 'U trendu koristite srednju traku kao pomični stop, a prodaju protiv trenda razmatrajte tek kada se trake suze i tržište pređe u bočno kretanje.'}
  ],
  '2-2/c5': [
    {i: 1, naslov: 'Fiksni stop', tekst: 'Kada ATR poraste na 40 pipsa, stop od 20 pipsa nalazi se unutar uobičajenog dnevnog kretanja i aktivira se u 62% slučajeva.'},
    {i: 2, naslov: 'Stop prema ATR-u', tekst: 'Stop na udaljenosti od 2 · ATR aktivira se zbog šuma u 18% slučajeva, a manja pozicija čuva isti rizik izražen u novcu.'}
  ],
  '2-5/c2': [
    {i: 1, naslov: 'Dve iste potvrde', tekst: 'Korelacija od 0,88 pokazuje da RSI i Stochastic gotovo uvek daju isti signal, pa druga potvrda ne donosi novu informaciju.'},
    {i: 2, naslov: 'Prava dopuna', tekst: 'Relativni obim ima korelaciju od samo 0,12 sa RSI-jem, pa donosi novu informaciju o snazi kretanja.'}
  ],
  'p8-oscilatori': [
    {i: 2, naslov: 'Prva kupovina', tekst: 'Stochastic pada ispod 20 i trgovac kupuje, smatrajući da je tržište preprodato.'},
    {i: 6, naslov: 'Druga kupovina', tekst: 'Stochastic je na 9, a cena i dalje pada, pa su obe pozicije u gubitku.'},
    {i: 10, naslov: 'Šta raditi', tekst: 'U padajućem trendu sačekajte da Stochastic poraste iznad 80, a zatim tražite prodaju u smeru trenda.'}
  ],
  '1-1/c2': [
    {i: 2, naslov: 'Prva razlika', tekst: 'Neto dobit raste na 46, dok novčani tok iz poslovanja pada na 38.'},
    {i: 3, naslov: 'Razlika raste', tekst: 'Dobit dostiže 53, a novčani tok pada na 30, jer potraživanja i zalihe rastu brže od prodaje.'},
    {i: 4, naslov: 'Upozorenje', tekst: 'Odnos novčanog toka i dobiti pada na 0,3, pa pre bilo kakve kupovine proverite DSO, zalihe i eventualne promene u priznavanju prihoda.'}
  ],
  '1-1/c3': [
    {i: 1, naslov: 'Prijavljeni FCF', tekst: 'Novčani tok iz poslovanja od 180 miliona umanjen za kapitalne izdatke od 60 miliona daje slobodni novčani tok od 120 miliona.'},
    {i: 2, naslov: 'Održivi FCF', tekst: 'Ako se kapitalni izdaci izjednače sa amortizacijom od 90 miliona, koliko je potrebno za održavanje imovine, FCF iznosi 90 miliona, a FCF prinos 4,5% umesto 6%.'}
  ],
  '1-1/c4': [
    {i: 1, naslov: 'Početak godine', tekst: 'Kompanija ima 40 miliona gotovine.'},
    {i: 2, naslov: 'Kraj godine', tekst: 'Gotovina je porasla na 55 miliona, što menadžment predstavlja kao uspeh.'},
    {i: 3, naslov: 'Bez kredita', tekst: 'Slobodni novčani tok je bio negativan i iznosio −25 miliona, a dividenda 10 miliona, pa bi bez kredita gotovina pala na 5 miliona. Rast gotovine je zapravo finansiran kreditom od 50 miliona.'}
  ],
  '1-2/c1': [
    {i: 1, naslov: 'Akcija B', tekst: 'P/E od 15 uz očekivani rast dobiti od 5% daje PEG od 3.'},
    {i: 2, naslov: 'Akcija A', tekst: 'P/E od 20 uz rast od 20% daje PEG od 1, pa je akcija A povoljnija ako verujete u prognozu rasta. Pre odluke ipak proverite koliko je taj rast održiv.'}
  ],
  '1-2/c3': [
    {i: 1, naslov: 'ROE', tekst: 'Prinos na kapital od 30% izgleda odlično, ali je posledica male osnovice sopstvenog kapitala i velikog zaduženja.'},
    {i: 2, naslov: 'ROIC', tekst: 'Prinos na ukupan uloženi kapital iznosi samo 7%.'},
    {i: 3, naslov: 'WACC', tekst: 'Prosečna cena kapitala iznosi 9%, pa svaki uloženi dinar donosi dva procentna poena manje nego što košta i kompanija uništava vrednost.'}
  ],
  '1-4/c1': [
    {i: 2, naslov: 'Prva godina', tekst: 'Prihodi rastu 8%, a naplata samo 4%.'},
    {i: 3, naslov: 'Razilaženje', tekst: 'U odnosu na početni period prihodi su veći za 18%, a naplata za samo 3%.'},
    {i: 4, naslov: 'Upozorenje', tekst: 'Prihodi su veći za 30%, a naplata je manja za 1%, dok je DSO porastao sa 55 na 83 dana. Proverite ko su novi kupci i pod kojim rokovima plaćanja posluju.'}
  ],
  '3-1/c2': [
    {i: 2, naslov: 'Prvi pad', tekst: 'Cena pada 8%, a slobodni novčani tok 12%, pa je akcija u odnosu na FCF zapravo poskupela.'},
    {i: 4, naslov: 'Dokupljivanje', tekst: 'Investitor dokupljuje na 74, iako je FCF već pao na 67.'},
    {i: 6, naslov: 'Kraj', tekst: 'Cena je na 60, a FCF na 52. Pre dokupljivanja zato proverite da li se pogoršava sama zarada kompanije, a ne samo cena akcije.'}
  ],
  'p10-sentiment': [
    {i: 5, naslov: 'Euforija', tekst: 'Složeni indeks raspoloženja dostiže 1,9 i prelazi prag od 1,5, pa kupovina u ovom trenutku znači kupovinu kada je većina učesnika već kupila.'},
    {i: 8, naslov: 'Preokret raspoloženja', tekst: 'Indeks pada ispod nule, a zajedno sa njim padaju i cene.'},
    {i: 10, naslov: 'Strah', tekst: 'Indeks je na −1,7, pa je ovo trenutak da kupovinu ozbiljno razmotrite, uz potvrdu u kretanju cene.'}
  ],
  'sentiment': [
    {i: 1, naslov: 'Objava', tekst: 'Kompanija objavljuje rast dobiti od 12%, što zvuči kao dobra vest.'},
    {i: 2, naslov: 'Očekivanje', tekst: 'Tržište je očekivalo rast od 18%, pa objava predstavlja razočaranje od šest procentnih poena.'},
    {i: 3, naslov: 'Reakcija', tekst: 'Abnormalni prinos akcije iznosi −5%, pa pre reakcije na vest uvek proverite konsenzus analitičara.'}
  ],
  '3-3/c1': [
    {i: 1, naslov: 'Plan', tekst: 'Pri ulazu na 50, cilju na 60 i stopu na 46 planirani rizik iznosi 4 za potencijalni dobitak od 10.'},
    {i: 2, naslov: 'Granica', tekst: 'Da bi odnos dobitka i rizika ostao najmanje 2, ulazna cena ne sme biti viša od 50,67.'},
    {i: 3, naslov: 'FOMO ulaz', tekst: 'Pri ulazu na 56 rizik iznosi 10, a mogući dobitak samo 4, pa ulaz treba propustiti ako nemate novi argument za viši cilj.'}
  ],
  '3-3/c3': [
    {i: 2, naslov: 'Dobici', tekst: 'Planirani prosečni dobitak je 75, a ostvaren je samo 40, jer se dobitne pozicije zatvaraju prerano.'},
    {i: 4, naslov: 'Gubici', tekst: 'Planirani prosečni gubitak je 30, a ostvaren je 55, jer se gubitne pozicije drže predugo. Cilj i stop zato postavite kao naloge odmah pri ulazu.'}
  ],
  'p6-automat': [
    {i: 1, naslov: 'Bez stanja', tekst: 'Svaki novi signal otvara novu poziciju, pa nastaje 37 naloga i izloženost koju niko ne kontroliše.'},
    {i: 2, naslov: 'Automat', tekst: 'Kada strategija pamti stanje, signal se ignoriše dok je pozicija otvorena, pa ostaje 21 nalog i najviše jedna pozicija u svakom trenutku.'}
  ],
  'p6-testiranje': [
    {i: 3, naslov: 'Dva meseca', tekst: 'Optimistični test pokazuje +140 pipsa, a realni −30 pipsa.'},
    {i: 6, naslov: 'Razlika raste', tekst: 'Svaki bar u kome nije jasno da li je prvo dostignut cilj ili stop i svaki zanemaren spred povećava razliku između dva testa.'},
    {i: 8, naslov: 'Kraj', tekst: 'Na kraju perioda optimistični test pokazuje +500, a realni −280 pipsa, pa uvek pokrenite i najnepovoljniju realnu varijantu testa.'}
  ],
  'termin-4': [
    {i: 1, naslov: 'Strog prag', tekst: 'Strog prag daje samo 9 signala sa prosekom od +0,9%, pa jedan veliki dan može da nosi ceo rezultat.'},
    {i: 2, naslov: 'Blaži prag', tekst: 'Blaži prag daje 85 signala sa prosekom od +0,12%.'},
    {i: 3, naslov: 'Osnova za poređenje', tekst: 'Sve sesije zajedno daju prosečno +0,05%, pa je prednost pravila mala i nestaje posle troškova.'}
  ],
  '2-5/c3': [
    {i: 3, naslov: 'Rast', tekst: 'Strategija kupi i drži dostiže 115, a aktivna strategija 108.'},
    {i: 5, naslov: 'Pad tržišta', tekst: 'Vrednost kupi i drži pada na 95, dok je aktivna strategija izašla iz tržišta i drži 104.'},
    {i: 8, naslov: 'Kraj', tekst: 'Aktivna strategija završava na 124, a kupi i drži na 115, uz najveći pad od 8% naspram 18%, pa strategija ima bolji odnos prinosa i rizika.'}
  ],
  'termin-11': [
    {i: 1, naslov: 'Bruto rezultat', tekst: 'Strategija B pre troškova ostvaruje 30%.'},
    {i: 2, naslov: 'Neto rezultat B', tekst: 'Sa 140 naloga i troškom od 0,1% po nalogu troškovi iznose 14 procentnih poena, pa ostaje 16%.'},
    {i: 3, naslov: 'Neto rezultat A', tekst: 'Strategija A ima 20 naloga i troškove od 2 procentna poena, pa joj ostaje 28%.'}
  ],
  'p11-merila': [
    {i: 4, naslov: 'Tri dobitka', tekst: 'Posle tri dobitna naloga račun raste na 1.150, a uspešnost je 100%.'},
    {i: 5, naslov: 'Jedan gubitak', tekst: 'Jedan gubitak od 250 poništava pet dobitaka od po 50, uključujući tri prethodna.'},
    {i: 14, naslov: 'Kraj', tekst: 'Uspešnost na kraju iznosi 77%, a račun je pao na 750. Strategiju zato ocenjujte očekivanim ishodom E = p · prosečan dobitak − (1 − p) · prosečan gubitak.'}
  ],
  'p12-trenddoji': [
    {i: 1, naslov: 'Optimizacija', tekst: 'Na podacima na kojima su parametri birani strategija ostvaruje 820 pipsa.'},
    {i: 2, naslov: 'Test', tekst: 'Na novim podacima ostvaruje 210 pipsa, što je pad od 74%. Rezultat uporedite sa reperom na istom testnom periodu i proverite da li se ponavlja u drugim prozorima.'}
  ],
  'termin-12': [
    {i: 1, naslov: 'Trening', tekst: 'Najbolja kombinacija parametara u mreži ima Šarpov koeficijent od 1,9.'},
    {i: 2, naslov: 'Test', tekst: 'Isti parametri na testu daju Šarpov koeficijent od samo 0,3.'},
    {i: 3, naslov: 'Poređenje', tekst: 'Prosek cele mreže na testu iznosi 0,25, pa izbor najbolje kombinacije nije doneo gotovo nikakvu prednost.'}
  ],
  'v10-optimizacija2d': [
    {i: 2, naslov: 'Izolovani vrh', tekst: 'Kombinacija na izolovanom vrhu ostvaruje 900 pipsa na optimizaciji, ali −120 pipsa na testu.'},
    {i: 4, naslov: 'Plato', tekst: 'Kombinacija iz sredine platoa ostvaruje 620 pipsa na optimizaciji i 410 na testu, pa birajte oblast u kojoj su dobre i susedne kombinacije.'}
  ],
  '2-4/c3': [
    {i: 1, naslov: 'Prikazani rezultat', tekst: 'Šarpov koeficijent od 1,6 izgleda odlično.'},
    {i: 2, naslov: 'Šta daje slučajnost', tekst: 'Najbolja od 64 nasumične strategije na istim podacima u proseku postiže oko 1,5.'},
    {i: 3, naslov: 'Novi period', tekst: 'Na novim podacima Šarpov koeficijent pada na 0,2, pa u radu uvek navedite koliko je varijanti isprobano.'}
  ],
  '3-2/c1': [
    {i: 1, naslov: 'Veliki cilj', tekst: 'Uz uspešnost od 20% i cilj od 3R očekivani ishod iznosi 0,2 · 3 − 0,8 · 1 = −0,2R po nalogu.'},
    {i: 2, naslov: 'Manji cilj', tekst: 'Uz uspešnost od 60% i cilj od 1R očekivani ishod iznosi 0,6 · 1 − 0,4 · 1 = +0,2R. Minimalnu potrebnu uspešnost računajte kao L / (G + L).'}
  ],
  '3-2/c2': [
    {i: 1, naslov: 'Plan', tekst: 'Stop na 760 uz poziciju od 500 akcija ograničava gubitak na 1% računa.'},
    {i: 2, naslov: 'Jaz', tekst: 'Kada cena otvori na 680, ispod stopa, gubitak iznosi 3% računa.'},
    {i: 3, naslov: 'Pozicija za stres', tekst: 'Sa 330 akcija isti jaz košta oko 2% računa, pa veličinu pozicije računajte prema najgorem realnom scenariju, a ne samo prema nivou stopa.'}
  ],
  '3-3/c4': [
    {i: 2, naslov: 'Ulaz', tekst: 'Cena raste na 97 i analiza deluje tačno.'},
    {i: 4, naslov: 'Stop', tekst: 'Cena pada na 89, pa po planu izlazite sa gubitkom od 6,3%.'},
    {i: 7, naslov: 'Bez plana', tekst: 'Bez stopa gubitak dostiže 11,6% i nastavlja da raste, a odluka o izlasku prepušta se nadi.'}
  ],
  'p13-dokumentacija': [
    {i: 1, naslov: 'Preklapanje', tekst: 'Test koji delimično koristi podatke iz optimizacije pokazuje prinos od 18%.'},
    {i: 2, naslov: 'Odvojen test', tekst: 'Test samo na 2022. godini pokazuje 4%, pa u radu navedite tačne datume oba perioda.'}
  ]
};
Object.entries(praksaTok).forEach(([k, v]) => { if (praksaSlucaj[k]) praksaSlucaj[k].tok = v; });
