/* Analiza kroz vreme za slučajeve iz prakse: svaki korak je vezan za tačku, sveću ili stub na grafikonu (i počinje od 1). */
const praksaTok = {
  'p1-sistem': [
    {i: 2, naslov: 'Prvi manjak', tekst: 'Zalihe padaju sa 500 na 380. Menadžer koji gleda samo stanje naručuje 20 komada do cilja, ali i sledeće nedelje vidi manjak, jer porudžbina još nije stigla, pa naručuje ponovo.'},
    {i: 4, naslov: 'Dupla porudžbina je na putu', tekst: 'Na dnu od 260 komada već su naručene tri pošiljke za isti manjak. Ispravan pristup bi uračunao robu u dolasku i ne bi naručio ništa dodatno.'},
    {i: 7, naslov: 'Višak od 640 komada', tekst: 'Sve porudžbine stižu zajedno, pa zalihe skaču daleko iznad cilja. Sada menadžer prestaje da naručuje i ciklus kreće iz početka.'},
    {i: 12, naslov: 'Pravilo koje možete primeniti', tekst: 'Kada odluka deluje sa kašnjenjem, uvek računajte „stanje + ono što je već pokrenuto“. Isto važi za naloge na berzi koji još nisu izvršeni i za pozicije koje se zatvaraju.'}
  ],
  'p1-agregacija': [
    {i: 2, naslov: 'Težinska suma', tekst: 'Sa jednakim težinama A dobija 0,62, a B 0,58. Razlika je mala i deluje kao da je A nešto bolja.'},
    {i: 4, naslov: 'Minimum otkriva slabost', tekst: 'Najslabiji kriterijum akcije A je likvidnost sa ocenom 0,10, a akcije B 0,45. Ako likvidnost smatrate neophodnom, A ispada iz izbora.'},
    {i: 4, naslov: 'Kako da odlučite', tekst: 'Najpre zapišite koji kriterijumi su uslovi, a koji se mogu nadoknaditi. Uslove proverite minimumom ili pragom, a preostale alternative rangirajte težinskom sumom.'}
  ],
  'p2-prinosi': [
    {i: 3, naslov: 'Posle dva meseca', tekst: 'Rast od 10% i pad od 10% vraćaju aritmetički prosek na nulu, ali ulog vredi 99, jer 1,1 · 0,9 = 0,99.'},
    {i: 5, naslov: 'Gubitak se ponavlja', tekst: 'Svaki par meseci oduzima još 1%, pa posle četiri meseca vrednost je 98,01.'},
    {i: 9, naslov: 'Kraj perioda', tekst: 'Posle osam meseci ulog vredi 96,06. Kada upoređujete fondove, tražite složeni godišnji prinos (CAGR), a ne prosečan mesečni prinos.'}
  ],
  'p2-deskriptiva': [
    {i: 1, naslov: 'Šta kaže normalni model', tekst: 'Pad veći od tri standardne devijacije ima verovatnoću 0,135%, pa se u 252 trgovačka dana očekuje oko 0,34 takva dana godišnje.'},
    {i: 2, naslov: 'Šta kaže istorija', tekst: 'U stvarnim podacima takvih dana ima oko četiri godišnje, više od deset puta više. Za procenu gubitaka koristite istorijske kvantile i stres scenarije, a ne samo σ.'}
  ],
  'p2-pokretni': [
    {i: 4, naslov: 'Mirna serija', tekst: 'Cena se kreće između 50 i 52, a prosek i medijana prate je gotovo identično.'},
    {i: 5, naslov: 'Pogrešan unos', tekst: 'Pojavljuje se 80 umesto 52. Prosek skače na 60,7 i šalje signal za kupovinu, a medijana ostaje na 52.'},
    {i: 7, naslov: 'Greška još traje', tekst: 'Dva dana kasnije prosek je i dalje oko 61,7, jer 80 ostaje u prozoru. Strategija koja kupuje na skoku proseka sada drži poziciju bez razloga.'},
    {i: 9, naslov: 'Šta da radite u praksi', tekst: 'Pre računanja signala proverite dnevne promene veće od, na primer, 15% i uporedite ih sa drugim izvorom podataka. Pokretna medijana je dobar automatski detektor takvih grešaka.'}
  ],
  'p2-korelacija': [
    {i: 5, naslov: 'Mirni meseci', tekst: 'Pokretna korelacija je oko 0,3, baš kao što je investitor pretpostavio, pa diverzifikacija radi.'},
    {i: 8, naslov: 'Kriza', tekst: 'Korelacija skače na 0,86. Obe akcije padaju istovremeno i portfolio gubi gotovo kao da je u jednoj akciji.'},
    {i: 12, naslov: 'Kako da primenite', tekst: 'Rizik portfolija izračunajte dva puta, sa uobičajenom korelacijom i sa korelacijom blizu 1. Ako je gubitak u drugom slučaju neprihvatljiv, smanjite izloženost unapred.'}
  ],
  'termin-2': [
    {i: 1, naslov: 'Dnevna volatilnost', tekst: 'Standardna devijacija dnevnih prinosa iznosi 1,2%.'},
    {i: 2, naslov: 'Pogrešno skaliranje', tekst: 'Množenjem sa 252 dobija se 302%, što bi značilo da se cena tipično menja tri puta godišnje.'},
    {i: 3, naslov: 'Ispravno skaliranje', tekst: 'Varijansa se sabira, pa je godišnja σ = 1,2% · √252 ≈ 19%. Isto pravilo koristite i za nedeljne podatke, sa √52.'}
  ],
  'p3-nedostajuci': [
    {i: 1, naslov: 'Test sa interpolacijom', tekst: 'Popunjeni dani nose informaciju iz narednog dana, pa strategija deluje kao da unapred zna smer i ostvaruje 14% godišnje.'},
    {i: 2, naslov: 'Test bez budućih podataka', tekst: 'Kada se praznina popuni poslednjom poznatom cenom, rezultat pada na 6%.'},
    {i: 3, naslov: 'Stvarnost', tekst: 'U stvarnom trgovanju strategija ostvaruje 5,5%, što je vrlo blizu ispravnog testa, pa u svakom testu uvek proverite da li se neka vrednost računa iz podataka posle trenutka odluke.'}
  ],
  'p3-outlieri': [
    {i: 1, naslov: 'Posle brisanja', tekst: 'Ako se uklone svi dani sa |z| > 3, VaR 99% iznosi 2,8% i deluje kao umeren rizik.'},
    {i: 2, naslov: 'Sa stvarnim ekstremima', tekst: 'Sa zadržanim stvarnim padovima VaR raste na 4,6%. Ekstrem proverite u drugom izvoru, ispravite grešku, a stvarne događaje ostavite.'}
  ],
  'p3-skaliranje': [
    {i: 1, naslov: 'Rezultat koji zavarava', tekst: 'Parametri skaliranja izračunati na celom skupu daju tačnost od 64% na testu.'},
    {i: 2, naslov: 'Ispravan test', tekst: 'Kada se sredina i devijacija računaju samo na treningu, tačnost pada na 52%.'},
    {i: 3, naslov: 'Stvarni rad', tekst: 'U produkciji model daje 51%, što potvrđuje da je ispravan test realna procena. U Pythonu to znači fit samo na treningu, a transform na testu.'}
  ],
  'p3-pca': [
    {i: 2, naslov: 'Bez standardizacije', tekst: 'Obim ima težinu 0,99, a prinos 0,02 u prvoj komponenti, pa PCA vidi samo obim.'},
    {i: 4, naslov: 'Sa standardizacijom', tekst: 'Oba atributa dobijaju težinu oko 0,7, pa prva komponenta opisuje njihovu zajedničku varijaciju. Pre PCA uvek proverite jedinice i standardizujte atribute.'}
  ],
  'termin-3': [
    {i: 1, naslov: 'Skaliranje pre podele', tekst: 'Najveća vrednost u testu je tačno 1, jer je maksimum uzet iz celog perioda, pa novi vrh izgleda kao nešto poznato.'},
    {i: 2, naslov: 'Skaliranje posle podele', tekst: 'Najveća vrednost u testu je 1,15, što jasno pokazuje da je cena izašla iz raspona treninga. To je signal koji model mora da vidi.'}
  ],
  'trzista-vreme': [
    {i: 1, naslov: 'Ponuda A', tekst: 'Dobijate 100.000 dinara danas i možete ih odmah uložiti.'},
    {i: 2, naslov: 'Ponuda B na papiru', tekst: 'Za tri godine dobijate 120.000 dinara, što izgleda kao 20% više.'},
    {i: 3, naslov: 'Ponuda B danas', tekst: 'Diskontovano sa 10% godišnje, 120.000 / 1,331 ≈ 90.158 dinara. Ponuda A je bolja sve dok je vaš alternativni prinos iznad oko 6,3% godišnje.'}
  ],
  'trzista-nalozi': [
    {i: 1, naslov: 'Jedan tržišni nalog', tekst: 'Nalog kupuje 200 po 1.000, 200 po 1.005 i 100 po 1.015 dinara, pa je prosečna cena 1.005 i trošak 2.500 dinara iznad očekivanog.'},
    {i: 2, naslov: 'Limitirani nalozi u delovima', tekst: 'Kupovina u nekoliko limitiranih naloga, uz čekanje da se knjiga popuni, smanjuje trošak na oko 500 dinara, uz rizik da deo naloga ostane neizvršen.'}
  ],
  'trzista-ucesnici': [
    {i: 1, naslov: 'Prinos na stranoj berzi', tekst: 'Akcija je porasla 12% u dolarima.'},
    {i: 2, naslov: 'Kurs', tekst: 'Dolar je oslabio 8% prema dinaru, pa svaki dolar vredi manje kada ga konvertujete.'},
    {i: 3, naslov: 'Vaš stvarni prinos', tekst: '1,12 · 0,92 − 1 ≈ 3,04%. Kod stranih ulaganja zato pratite i kurs i razmislite o zaštiti, na primer terminskim ugovorom.'}
  ],
  'trzista-monetarno': [
    {i: 1, naslov: 'Duga obveznica', tekst: 'Modifikovano trajanje od oko 8 znači da rast stope od 1 p.p. snižava cenu za oko 8%.'},
    {i: 2, naslov: 'Kratka obveznica', tekst: 'Uz trajanje od 1,9 gubitak je oko 1,9%. Kada se očekuje rast kamata, skraćivanje trajanja je osnovna zaštita portfolija obveznica.'}
  ],
  'p5-forex': [
    {i: 1, naslov: 'Pozicija od 5 lotova', tekst: 'Jedan pips vredi 50 USD, pa pad od 100 pipsa, manje od 1% kursa, odnosi 5.000 USD, ceo račun.'},
    {i: 2, naslov: 'Pozicija od 0,5 lota', tekst: 'Jedan pips vredi 5 USD, pa isti pad košta 500 USD, odnosno 10% računa, zbog čega se veličina pozicije uvek računa kao količnik dozvoljenog gubitka i proizvoda broja pipsa do stopa i vrednosti pipa po lotu.'}
  ],
  'p5-nalozi': [
    {i: 3, naslov: 'Zatvaranje u petak', tekst: 'Cena je 1,0830, a stop je na 1,0800, pa planirani gubitak iznosi 30 pipsa.'},
    {i: 4, naslov: 'Otvaranje u ponedeljak', tekst: 'Tržište otvara na 1,0770, ispod stopa. Nalog postaje tržišni i izvršava se po 1,0770, pa je gubitak 60 pipsa.'},
    {i: 6, naslov: 'Šta da primenite', tekst: 'Pred vikend ili važnu objavu proverite koliki bi bio gubitak pri jazu od 2-3 puta rastojanja do stopa i po potrebi smanjite poziciju.'}
  ],
  '2-1/c1': [
    {i: 5, naslov: 'Rastući trend', tekst: 'Dnevne cene prave više vrhove i viša dna, od 92 do 105.'},
    {i: 8, naslov: 'Korekcija', tekst: 'Cena pada na 97. Na satnom grafikonu to izgleda kao jak pad, ali na dnevnom je dno i dalje iznad prethodnog dna od 92.'},
    {i: 9, naslov: 'Ulaz uz trend', tekst: 'Prvi dan rasta posle korekcije je bolji ulaz, sa stopom ispod 97.'},
    {i: 12, naslov: 'Ishod', tekst: 'Trend se nastavlja do 109, što potvrđuje da smer uvek treba određivati na višem vremenskom okviru, a niži koristiti samo za trenutak ulaza.'}
  ],
  'p7-anatomija': [
    {i: 4, naslov: 'Četiri rastuće sveće', tekst: 'Kupci dominiraju, zatvaranja su blizu maksimuma.'},
    {i: 5, naslov: 'Sveća sa dugom donjom senkom', tekst: 'Cena je tokom dana pala do 54,5, a zatvorila se na 57,9. Posle rasta ovo je hanging man, znak da su se prodavci pojavili.'},
    {i: 6, naslov: 'Potvrda', tekst: 'Naredna sveća zatvara na 55,4, ispod tela prethodne, pa je upozorenje potvrđeno.'},
    {i: 8, naslov: 'Ishod', tekst: 'Cena pada na 51,2. Pre nego što imenujete obrazac, uvek pogledajte šta mu je prethodilo.'}
  ],
  '2-3/c2': [
    {i: 4, naslov: 'Bočni raspon', tekst: 'Cena se kreće između 99 i 101 bez trenda.'},
    {i: 5, naslov: 'Engulfing', tekst: 'Telo pete sveće obuhvata prethodnu, ali u bočnom kretanju nema pada koji bi se preokrenuo.'},
    {i: 8, naslov: 'Bez potvrde', tekst: 'Cena se nikada ne zatvara iznad 101,6 i vraća se u raspon. Ulaz samo posle potvrde sačuvao bi kapital.'}
  ],
  'p7-skener': [
    {i: 1, naslov: '12 slučajeva', tekst: 'Prosek od +9 pipsa izgleda ubedljivo, ali standardna greška je oko 8,7 pipsa.'},
    {i: 2, naslov: '400 slučajeva', tekst: 'Na većem uzorku prosek pada na +1,2 pipsa.'},
    {i: 3, naslov: 'Osnova', tekst: 'Svi barovi daju +0,5 pipsa. Razlika od 0,7 pipsa ne pokriva ni spred, pa obrazac nema upotrebljivu prednost.'}
  ],
  '2-1/c2': [
    {i: 3, naslov: 'Otpor na 200', tekst: 'Cena dva puta prilazi nivou i zaustavlja se ispod njega.'},
    {i: 5, naslov: 'Prvi proboj', tekst: 'Cena kratko prelazi 200. Kupovina na dodir ulazi tačno tamo gde se aktiviraju tuđi stopovi.'},
    {i: 7, naslov: 'Lažni proboj', tekst: 'Cena se vraća na 193, a kupac je u gubitku od 3,5%.'},
    {i: 10, naslov: 'Pravi proboj', tekst: 'Zatvaranje na 206 uz veliki obim potvrđuje proboj.'},
    {i: 12, naslov: 'Test nivoa', tekst: 'Povratak na 201 testira stari otpor kao podršku, a odatle cena raste na 211.'}
  ],
  '2-3/c3': [
    {i: 3, naslov: 'Prvi vrh', tekst: 'Cena dostiže 135 i povlači se.'},
    {i: 7, naslov: 'Drugi vrh', tekst: 'Cena ponovo dostiže 135. Prodaja ovde je nagađanje, jer linija vrata na 126 nije probijena.'},
    {i: 9, naslov: 'Linija vrata drži', tekst: 'Cena pada na 129 i odbija se iznad 126.'},
    {i: 12, naslov: 'Nastavak trenda', tekst: 'Cena raste na 143. Formacija nije ni nastala, a prodaja na drugom vrhu donosi gubitak od oko 6%.'}
  ],
  '2-5/c1': [
    {i: 4, naslov: 'Jak trend', tekst: 'Četiri rastuće sveće sa zatvaranjima pri vrhu.'},
    {i: 5, naslov: 'Doji', tekst: 'Neodlučnost na 66. Ovo je razlog da podignete stop postojeće pozicije, a ne da prodajete.'},
    {i: 7, naslov: 'Trend se nastavlja', tekst: 'Cena raste do 69,6, pa bi prodaja na doji-ju već bila u gubitku.'},
    {i: 10, naslov: 'Potvrda preokreta', tekst: 'Zatvaranje na 64,5 je ispod poslednjeg dna od 65,9. Tek sada je preokret potvrđen.'}
  ],
  '2-2/c1': [
    {i: 1, naslov: 'Brzi prosek', tekst: '46 naloga godišnje, uz spred od 0,2% po nalogu, troškovi iznose oko 9%, pa je rezultat −4%.'},
    {i: 2, naslov: 'Sporiji prosek', tekst: 'EMA(30) daje 9 naloga i +6% posle troškova, pa period proseka uvek birajte prema trendu koji pratite i obavezno testirajte posle uračunatih troškova.'}
  ],
  '2-2/c2': [
    {i: 3, naslov: 'RSI prelazi 70', tekst: 'Trgovac prodaje na 72, jer smatra da je cena previsoka.'},
    {i: 8, naslov: 'Trend traje', tekst: 'RSI ostaje između 74 i 80, a cena nastavlja da raste.'},
    {i: 12, naslov: 'Šta raditi umesto toga', tekst: 'Čekajte divergenciju, niži vrh RSI-a uz viši vrh cene, i probijanje poslednjeg dna cene pre nego što prodate.'}
  ],
  '2-2/c3': [
    {i: 1, naslov: 'Bočno kretanje', tekst: 'Samo 34% preseka donosi dobitak, jer se proseci stalno prepliću.'},
    {i: 2, naslov: 'Trend', tekst: 'U trendu je uspešnost 58%. Dodajte filter režima, na primer da je cena iznad SMA(200).'}
  ],
  '2-2/c4': [
    {i: 3, naslov: 'Dodir gornje trake', tekst: 'Cena dodiruje traku i trgovac prodaje.'},
    {i: 6, naslov: 'Hod uz traku', tekst: 'Cena raste zajedno sa trakom, svaki dan blizu nje.'},
    {i: 9, naslov: 'Šta raditi', tekst: 'U trendu koristite srednju traku kao pomični stop, a prodaju protiv trenda razmatrajte samo kada se trake sužavaju i tržište je bočno.'}
  ],
  '2-2/c5': [
    {i: 1, naslov: 'Fiksni stop', tekst: 'Kada ATR poraste na 40 pipsa, stop od 20 pipsa je unutar običnog dnevnog kretanja i pogađa se u 62% slučajeva.'},
    {i: 2, naslov: 'Stop prema ATR-u', tekst: 'Stop na 2 · ATR pogađa se zbog šuma u 18% slučajeva, a manja pozicija drži isti rizik u dinarima.'}
  ],
  '2-5/c2': [
    {i: 1, naslov: 'Dve iste potvrde', tekst: 'Korelacija 0,88 znači da RSI i stohastik gotovo uvek govore isto.'},
    {i: 2, naslov: 'Prava dopuna', tekst: 'Relativni obim ima korelaciju 0,12 sa RSI-jem, pa donosi novu informaciju o snazi kretanja.'}
  ],
  'p8-oscilatori': [
    {i: 2, naslov: 'Prva kupovina', tekst: 'Stohastik pada ispod 20 i trgovac kupuje.'},
    {i: 6, naslov: 'Druga kupovina', tekst: 'Stohastik je na 9, a cena i dalje pada, pa obe pozicije su u gubitku.'},
    {i: 10, naslov: 'Šta raditi', tekst: 'U padu čekajte da stohastik izađe iznad 80 i tada tražite prodaju, u smeru trenda.'}
  ],
  '1-1/c2': [
    {i: 2, naslov: 'Prva razlika', tekst: 'Dobit raste na 46, a CFO pada na 38.'},
    {i: 3, naslov: 'Razlika raste', tekst: 'Dobit 53, CFO 30. Potraživanja i zalihe rastu brže od prodaje.'},
    {i: 4, naslov: 'Upozorenje', tekst: 'CFO / dobit = 0,3. Proverite DSO, zalihe i promene u priznavanju prihoda pre bilo kakve kupovine.'}
  ],
  '1-1/c3': [
    {i: 1, naslov: 'Prijavljeni FCF', tekst: 'CFO 180 minus CapEx 60 daje 120 miliona.'},
    {i: 2, naslov: 'Održivi FCF', tekst: 'Sa CapEx-om jednakim amortizaciji od 90 miliona, FCF je 90 miliona, a FCF prinos 4,5% umesto 6%.'}
  ],
  '1-1/c4': [
    {i: 1, naslov: 'Početak godine', tekst: 'Gotovina 40 miliona.'},
    {i: 2, naslov: 'Kraj godine', tekst: 'Gotovina 55 miliona, što menadžment prikazuje kao uspeh.'},
    {i: 3, naslov: 'Bez kredita', tekst: '40 − 25 (FCF) − 10 (dividenda) = 5 miliona. Rast je finansiran kreditom od 50 miliona.'}
  ],
  '1-2/c1': [
    {i: 1, naslov: 'Akcija B', tekst: 'P/E 15 uz rast od 5% daje PEG 3.'},
    {i: 2, naslov: 'Akcija A', tekst: 'P/E 20 uz rast od 20% daje PEG 1. Ako verujete u prognozu rasta, A je povoljnija, a proverite i koliko je rast održiv.'}
  ],
  '1-2/c3': [
    {i: 1, naslov: 'ROE', tekst: '30% izgleda odlično, ali je posledica male osnovice kapitala.'},
    {i: 2, naslov: 'ROIC', tekst: 'Prinos na ukupan uloženi kapital je samo 7%.'},
    {i: 3, naslov: 'WACC', tekst: 'Cena kapitala je 9%, pa svaki uloženi dinar gubi 2 procentna poena vrednosti godišnje.'}
  ],
  '1-4/c1': [
    {i: 2, naslov: 'Prva godina', tekst: 'Prihodi +8%, naplata +4%.'},
    {i: 3, naslov: 'Razilaženje', tekst: 'Prihodi +18% u odnosu na početak, naplata +3%.'},
    {i: 4, naslov: 'Upozorenje', tekst: 'Prihodi +30%, naplata −1%. DSO je porastao sa 55 na 83 dana, pa proverite ko su novi kupci i kakvi su rokovi.'}
  ],
  '3-1/c2': [
    {i: 2, naslov: 'Prvi pad', tekst: 'Cena pada 8%, a FCF 12%, pa je akcija zapravo poskupela u odnosu na FCF.'},
    {i: 4, naslov: 'Dokupljivanje', tekst: 'Investitor dokupljuje na 74, a FCF je već na 67.'},
    {i: 6, naslov: 'Kraj', tekst: 'Cena 60, FCF 52. Pre dokupljivanja proverite da li se pogoršava sama zarada, a ne samo cena.'}
  ],
  'p10-sentiment': [
    {i: 5, naslov: 'Euforija', tekst: 'Složeni indeks 1,9 je iznad praga 1,5. Kupovina ovde znači kupovinu kada je većina već kupila.'},
    {i: 8, naslov: 'Preokret raspoloženja', tekst: 'Indeks pada ispod nule, a cene padaju.'},
    {i: 10, naslov: 'Strah', tekst: 'Indeks −1,7. Ovo je trenutak da se kupovina ozbiljno razmotri, uz potvrdu cene.'}
  ],
  'sentiment': [
    {i: 1, naslov: 'Objava', tekst: 'Rast dobiti od 12% zvuči kao dobra vest.'},
    {i: 2, naslov: 'Očekivanje', tekst: 'Tržište je očekivalo 18%, pa je objava razočaranje od 6 procentnih poena.'},
    {i: 3, naslov: 'Reakcija', tekst: 'Abnormalni prinos −5%. Pre reakcije na vest uvek pronađite konsenzus analitičara.'}
  ],
  '3-3/c1': [
    {i: 1, naslov: 'Plan', tekst: 'Pri ulazu na 50, cilju na 60 i stopu na 46, planirani rizik iznosi 4 za potencijalni dobitak od 10.'},
    {i: 2, naslov: 'Granica', tekst: 'Za minimalni odnos 2, najviša ulazna cena je 50,67.'},
    {i: 3, naslov: 'FOMO ulaz', tekst: 'Po 56 rizik je 10, a mogući dobitak 4. Ako nemate novi argument za viši cilj, propustite ulaz.'}
  ],
  '3-3/c3': [
    {i: 2, naslov: 'Dobici', tekst: 'Plan 75, ostvareno 40, jer se dobitak zatvara prerano.'},
    {i: 4, naslov: 'Gubici', tekst: 'Plan 30, ostvareno 55, jer se gubitak drži predugo. Postavite cilj i stop kao naloge odmah pri ulazu.'}
  ],
  'p6-automat': [
    {i: 1, naslov: 'Bez stanja', tekst: 'Svaki novi signal otvara novu poziciju, pa nastaje 37 naloga i nekontrolisana izloženost.'},
    {i: 2, naslov: 'Automat', tekst: 'Signal se ignoriše dok je pozicija otvorena, pa ostaje 21 nalog i jedna pozicija u svakom trenutku.'}
  ],
  'p6-testiranje': [
    {i: 3, naslov: 'Dva meseca', tekst: 'Optimistični test je na +140 pipsa, a realni na −30.'},
    {i: 6, naslov: 'Razlika raste', tekst: 'Svaki nejasan bar i svaki spred povećava razliku.'},
    {i: 8, naslov: 'Kraj', tekst: '+500 naspram −280 pipsa. Uvek pokrenite i najnepovoljniju realnu varijantu testa.'}
  ],
  'termin-4': [
    {i: 1, naslov: 'Strog prag', tekst: '9 signala i prosek +0,9%, ali jedan veliki dan može da nosi ceo rezultat.'},
    {i: 2, naslov: 'Blaži prag', tekst: '85 signala i prosek +0,12%.'},
    {i: 3, naslov: 'Osnova', tekst: 'Sve sesije daju +0,05%, pa je prednost mala i nestaje posle troškova.'}
  ],
  '2-5/c3': [
    {i: 3, naslov: 'Rast', tekst: 'Kupi i drži je na 115, a strategija na 108.'},
    {i: 5, naslov: 'Pad tržišta', tekst: 'Kupi i drži pada na 95, a strategija je izašla i drži 104.'},
    {i: 8, naslov: 'Kraj', tekst: '124 naspram 115, ali sa padom od 18% naspram 8%. Odnos prinosa i pada je bolji za strategiju.'}
  ],
  'termin-11': [
    {i: 1, naslov: 'Bruto', tekst: 'Strategija B pre troškova ostvaruje 30%.'},
    {i: 2, naslov: 'Neto B', tekst: '140 naloga · 0,1% = 14 p.p. troškova, pa ostaje 16%.'},
    {i: 3, naslov: 'Neto A', tekst: '20 naloga · 0,1% = 2 p.p., pa ostaje 28%.'}
  ],
  'p11-merila': [
    {i: 4, naslov: 'Tri dobitka', tekst: 'Račun raste na 1.150, uspešnost 100%.'},
    {i: 5, naslov: 'Jedan gubitak', tekst: 'Gubitak od 250 poništava pet dobitaka od po 50, uključujući tri prethodna u ovom primeru.'},
    {i: 14, naslov: 'Kraj', tekst: 'Uspešnost 77%, a račun je na 750. Računajte očekivanje E = p · prosečan dobitak − (1 − p) · prosečan gubitak.'}
  ],
  'p12-trenddoji': [
    {i: 1, naslov: 'Optimizacija', tekst: '820 pipsa na podacima na kojima su parametri birani.'},
    {i: 2, naslov: 'Test', tekst: '210 pipsa na novim podacima, degradacija 74%. Uporedite rezultat sa reperom na istom testnom periodu i proverite da li se ponavlja na drugim prozorima.'}
  ],
  'termin-12': [
    {i: 1, naslov: 'Trening', tekst: 'Najbolji Šarpov koeficijent u mreži je 1,9.'},
    {i: 2, naslov: 'Test', tekst: 'Isti parametri daju 0,3.'},
    {i: 3, naslov: 'Poređenje', tekst: 'Prosek mreže na testu je 0,25, pa izbor nije doneo gotovo ništa.'}
  ],
  'v10-optimizacija2d': [
    {i: 2, naslov: 'Izolovani vrh', tekst: '900 pipsa na optimizaciji, −120 na testu.'},
    {i: 4, naslov: 'Plato', tekst: '620 na optimizaciji, 410 na testu. Birajte oblast u kojoj su i susedne kombinacije dobre.'}
  ],
  '2-4/c3': [
    {i: 1, naslov: 'Prikazani rezultat', tekst: 'Šarp 1,6 izgleda odlično.'},
    {i: 2, naslov: 'Šta daje slučajnost', tekst: 'Najbolja od 64 nasumične strategije očekivano daje oko 1,5.'},
    {i: 3, naslov: 'Novi period', tekst: 'Na novim podacima Šarp je 0,2. U radu navedite koliko je varijanti isprobano.'}
  ],
  '3-2/c1': [
    {i: 1, naslov: 'Veliki cilj', tekst: '0,2 · 3 − 0,8 · 1 = −0,2 R po nalogu.'},
    {i: 2, naslov: 'Manji cilj', tekst: '0,6 · 1 − 0,4 · 1 = +0,2 R. Prag uspešnosti računajte kao L / (G + L).'}
  ],
  '3-2/c2': [
    {i: 1, naslov: 'Plan', tekst: 'Stop na 760 uz 500 akcija daje gubitak od 1%.'},
    {i: 2, naslov: 'Jaz', tekst: 'Otvaranje na 680 daje gubitak od 3%.'},
    {i: 3, naslov: 'Pozicija za stres', tekst: 'Sa 330 akcija isti jaz košta 2%. Veličinu računajte prema najgorem realnom scenariju.'}
  ],
  '3-3/c4': [
    {i: 2, naslov: 'Ulaz', tekst: 'Cena raste na 97, analiza deluje tačno.'},
    {i: 4, naslov: 'Stop', tekst: 'Cena pada na 89. Po planu izlazite sa gubitkom od 6,3%.'},
    {i: 7, naslov: 'Bez plana', tekst: 'Bez stopa gubitak je 11,6% i raste, a odluka postaje nada.'}
  ],
  'p13-dokumentacija': [
    {i: 1, naslov: 'Preklapanje', tekst: 'Test koji delimično koristi podatke optimizacije daje 18%.'},
    {i: 2, naslov: 'Odvojen test', tekst: 'Čist test na 2022. daje 4%. U radu navedite tačne datume oba perioda.'}
  ]
};
Object.entries(praksaTok).forEach(([k, v]) => { if (praksaSlucaj[k]) praksaSlucaj[k].tok = v; });
