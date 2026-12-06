const TECH = ['Fidelity · Vodič kroz tehničke indikatore','https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/overview'];
const SNOOP = ['Sullivan, Timmermann i White · Data-snooping pri testiranju pravila','https://doi.org/10.1111/0022-1082.00163'];
const line = (label, series, guides = [], x = 'Period', y = 'Cena') => ({type:'line',label,series,guides,x,y});
const candles = (label, rows) => ({type:'candles',label,rows});
const technical = [
{
 module:2,id:'2-1',title:'Trend, podrška, otpor i obim',
 intro:'Nauči da opisuješ strukturu tržišta, proveriš proboj i razlikuješ izmerenu aktivnost od interpretacije ponašanja kupaca i prodavaca.',
 refs:[TECH,SNOOP],
 sections:[
 s('Struktura i swing tačke',[
 'Strukturu čine lokalni vrhovi i dna na odabranom horizontu. Rastući vrhovi i dna ukazuju na uzlaznu strukturu. Niži vrhovi i dna ukazuju na silaznu. Kad vrhovi i dna ne daju dosledan sled, označi raspon ili prelaznu strukturu.',
 'Definiši swing pre analize. Primer pravila je da kandidat za vrh mora imati bar dve niže sveće levo i dve desno. Vrh sa tim pravilom znaš tek dve sveće kasnije. U backtestu upotrebi datum potvrde, inače koristiš informaciju iz budućnosti.'
 ],'Vrhovi 100, 108 i 114 sa dnima 93, 99 i 105 opisuju uzlazni sled. Ako cena padne ispod 105, proveri da li je to dnevno zatvaranje ili kratko probijanje. Promena jedne swing tačke može označiti prelaz koji zahteva potvrdu.','Ekstremi na jednom grafikonu zavise od vremenskog okvira i pravila. Promena sa dnevnih na satne sveće može prikazati niz lokalnih preokreta unutar istog dnevnog trenda.',[
 q('Kada je poznat swing vrh definisan sa dve kasnije sveće?', ['U trenutku vrha','Jednu sveću pre vrha','Po završetku druge kasnije sveće','Na kraju godine'],2,'Desni deo pravila zahteva dve završene sveće.'),
 q('Koji niz je konzistentan sa uzlaznom strukturom?', ['Vrhovi 100-108-114, dna 93-99-105','Vrhovi 100-108-114, dna 99-96-93','Vrhovi 114-108-100, dna 105-99-93','Vrhovi 100-100-100, dna 90-90-90'],0,'I vrhovi i dna uzastopno rastu.')
 ],{chart:line('Rastući vrhovi i dna · simulirani podaci',[{name:'Cena',values:[93,100,99,108,105,114]}])}),
 s('Podrška, otpor i lažni proboj',[
 'Zonu podrške obeleži tamo gde se ranije prodajni pritisak više puta usporio. Otpor je zona u kojoj su prethodni pokušaji rasta zapeli. OHLC prikazuje ishod trgovanja. Iz samih sveća ne možeš pouzdano identifikovati ko je postavio naloge ni buduću količinu koja čeka u zoni.',
 'Pre nego što pogledaš ishod zapiši širinu zone i uslov za proboj. Na primer, traži zatvaranje iznad 105 i da naredna dnevna sveća zadrži zonu između 104 i 105. Povratak ispod zone po istom pravilu može invalidirati scenario. Proboj i promena uloge zone jesu hipoteze sa različitim ishodima.'
 ],'Cena u toku dana dosegne 106, ali zatvara na 103 ispod zone između 104 i 105. Pravilo zasnovano na zatvaranju taj slučaj još ne klasifikuje kao potvrđen proboj.','Ako svaki prethodni vrh naknadno pomeraš da odgovara novom kretanju, model će izgledati preciznije na istoriji. Fiksiraj pravila unapred i proveri sve signale.',[
 q('Zona je od 104 do 105, a pravilo zahteva dnevno zatvaranje iznad 105. Maksimum je 106, zatvaranje 103. Šta imaš?', ['Potvrđen proboj','Unutardnevni pokušaj bez ispunjenog uslova','Potvrđen ponovni test podrške','Dokazan novi trend'],1,'Maksimum je prešao zonu, a zatvaranje nije ispunilo unapred zadat uslov.'),
 q('Koji postupak najviše smanjuje naknadno prilagođavanje zone?', ['Pomeranje zone posle svakog proboja','Crtanje tek posle više meseci','Definisanje zone i kriterijuma pre sledeće sveće','Brisanje neuspelih zona'],2,'Unapred definisana pravila zadržavaju i neuspehe u proceni.')
 ],{chart:line('Pokušaj proboja pa zatvaranje ispod zone',[{name:'Zatvaranje',values:[98,102,104,101,104,103]},{name:'Dnevni maksimum',values:[100,103,105,103,105,106]}],[{name:'Gornja ivica zone',value:105},{name:'Donja ivica zone',value:104}])}),
 s('Obim i likvidnost',[
 'Relativni obim možeš računati kao obim završene sveće / prosek prethodnih uporedivih perioda. Za intraday poredi isto doba dana jer obim često zavisi od otvaranja i zatvaranja sesije. Obim meri koliko se akcija razmenilo. Svaka transakcija ima kupca i prodavca. Smer pritiska zaključuješ iz toga kako je cena reagovala u kontekstu.',
 'Spoji obim sa rasponom, mestom zatvaranja i održavanjem zone. Uporedi sa likvidnošću, spreadom i posebnim događajima poput objave rezultata, promene sastava indeksa ili aukcije zatvaranja. Definiši i izvor podataka kada se instrument trguje na više mesta.'
 ],'Proboj iznad 105 ima 1,8 miliona akcija naspram prosečnih 0,9 miliona, RVOL 2×. Ako zatvori blizu maksimuma i kasnije zadrži zonu, imaš više nezavisnih opažanja. Ako zatvori na dnu dnevnog raspona, jak obim prati odbijanje viših cena.','Visok obim ne određuje sam smer i može nastati zbog tehničkog jedinstvenog događaja. Nizak obim kod nelikvidne akcije može pratiti veliki, teško izvršiv pomak.',[
 q('Koliki je relativni obim uz današnjih 1,8 miliona i prosečnih 0,9 miliona?', ['0,5×','0,9×','1,8×','2,0×'],3,'1,8 / 0,9 = 2,0.'),
 q('Jak obim prati pokušaj rasta i završetak na dnevnom minimumu. Šta je najtačnije?', ['Obim potvrđuje uzlazni trend','Cena je odbila više nivoe uz veliku aktivnost','Kupci su bili dvostruko brojniji','Ishod sutra je unapred određen'],1,'Povećan obim govori o aktivnosti, a položaj zatvaranja o ishodu sesije.')
 ],{chart:bars('Simulirani obim i bazna linija',[['Referentni prosek',0.9],['Dan proboja',1.8]],'mil. akcija')})
 ]},
{
 module:2,id:'2-2',title:'SMA, EMA, RSI, MACD, Bollinger Bands i ATR',
 intro:'Razumi šta svaki indikator računa, koju informaciju sažima i kada više indikatora samo ponavlja istu informaciju o ceni.',
 refs:[TECH,SNOOP],
 sections:[
 s('Pokretni proseci · SMA i EMA 20, 50 i 200',[
 'SMA(N) je aritmetički prosek poslednjih N cena. Pri pomeranju prozora nova cena ulazi, a najstarija izlazi. EMA(N) = α × nova cena + (1 − α) × prethodni EMA, gde je standardno α = 2/(N + 1). Proveri inicijalizaciju EMA i koristi dovoljno prethodne istorije.',
 'SMA ili EMA 20 na dnevnom grafikonu opisuje kraću putanju, 50 srednji horizont, a 200 duži. Posmatraj nagib i poziciju cene, uz potvrdu strukture. Na nedeljnom grafikonu, 20 znači 20 nedelja. Definiši da li su podaci korigovani za split i kakav tretman dividendi koristiš u poređenju i testiranju.'
 ],'Za cene 10, 11 i 12 SMA(3) je 11. Ako je prethodni EMA(3) 11, a nova cena 15, α je 0,5 i novi EMA je 13. Povećanje N smanjuje težinu nove cene i reakciju na nagle promene.','Preseci proseka kasne za cenom i u rasponu mogu davati mnogo naizmeničnih signala. Prosek može da se pomeri zbog stare cene koja ispada iz prozora. Presek nije samostalan dokaz budućeg prinosa.',[
 q('Koliko iznosi SMA(3) za cene 10, 11 i 12?', ['10','11','12','33'],1,'Aritmetički prosek je (10 + 11 + 12) / 3 = 11.'),
 q('Koliki je novi EMA(3) uz prethodni EMA 11 i novu cenu 15?', ['12','13','14','15'],1,'α = 2 / 4 = 0,5, pa je EMA 13.')
 ],{lab:lab('Reakcija EMA na novu cenu uz prethodni EMA 100',[
 slider('Nova cena',80,130,1,115),slider('EMA period',2,200,1,20)
 ],['Težina nove cene, %','Novi EMA'],(price,n)=>[200/(n+1),100+(price-100)*2/(n+1)])}),
 s('RSI i divergencije',[
 'RSI = 100 − 100/(1 + RS), gde je RS odnos izglađenih prosečnih pozitivnih promena i apsolutnih negativnih promena. Wilderova uobičajena inicijalizacija je prosek prvih N promena, pa za svaki novi period koristiš (prethodni prosek × (N − 1) + nova komponenta) / N. Čest period je 14.',
 'Bearish divergencija povezuje viši vrh cene sa nižim odgovarajućim vrhom RSI-ja. Bullish divergencija povezuje niže dno cene sa višim odgovarajućim dnom RSI-ja. Odaberi pravilo swing tačaka za obe serije. Divergencija je upozorenje da se relativni intenzitet menja i može trajati bez preokreta.'
 ],'Ako su izglađeni prosečni dobitak 3, a gubitak 1, RS je 3 i RSI je 75. Ako cena napravi vrhove 100 i 110, dok RSI na odgovarajućim vrhovima padne sa 78 na 67, dobijaš bearish divergenciju. Traži proverljivu promenu cenovne strukture pre zaključka o preokretu.','RSI iznad 70 može dugo pratiti snažan trend. Pragovi 70/30 su konvencije. RSI meri kretanje istog instrumenta kroz vreme, dok relativna snaga prema indeksu zahteva posebnu seriju odnosa cena ili prinosa.',[
 q('Koliki je RSI ako je prosečan dobitak 3, a prosečan gubitak 1?', ['25','50','67','75'],3,'RS = 3. RSI = 100 − 100/4 = 75.'),
 q('Šta predstavlja viši vrh cene uz niži odgovarajući vrh RSI-ja?', ['Bullish divergenciju','Bearish divergenciju','Potvrđenu prodaju','Povećanje obima'],1,'Cena pravi novi vrh, dok oscilator pokazuje slabiji relativni zamah.')
 ],{table:table(['Swing vrh','Cena','RSI'],[['Prvi','100','78'],['Drugi','110','67']])}),
 s('MACD · Razlika dva proseka',[
 'U čestoj postavci MACD linija je EMA(12) − EMA(26). Signalna linija je EMA(9) same MACD linije. Histogram prikazuje MACD minus signal. Presek nule MACD linije odgovara jednakosti brzog i sporog EMA. Presek nule histograma odgovara susretu MACD i signalne linije.',
 'Čitaj znak i promenu odvojeno. Pozitivan MACD uz histogram koji pada može značiti da je brzi EMA i dalje iznad sporog, a razlika slabi u odnosu na svoju izglađenu vrednost. MACD je izražen u jedinicama cene i veličina nije direktno uporediva između dve akcije različitih cena.'
 ],'EMA12 je 105, EMA26 je 102, a signalna linija 3,5. MACD = 3, histogram = −0,5. Kratki prosek je i dalje iznad dugog, dok je MACD ispod signalne linije.','U bočnom tržištu česti preseci mogu koštati više nego što zarađuju. MACD i presek pokretnih proseka dele istu osnovu i njihovo slaganje daje manje nezavisnih dokaza nego što deluje.',[
 q('Šta pokazuje MACD histogram?', ['EMA12 minus EMA26','MACD minus njegova signalna linija','Cena minus EMA200','Dnevni obim minus prosečan obim'],1,'Histogram oduzima signalnu liniju od MACD linije.'),
 q('MACD = 3, signal = 3,5. Kakav je histogram?', ['−0,5','0','0,5','6,5'],0,'3 − 3,5 = −0,5.')
 ],{chart:line('MACD i signalna linija',[{name:'MACD',values:[-1,0.5,1.8,3.2,3.9,3]},{name:'Signal',values:[-0.8,0.1,0.9,2.1,3.2,3.5]}],[{name:'Nula',value:0}],'Period','Vrednost')}),
 s('Bollinger Bands · Širenje i sužavanje',[
 'Tipična postavka koristi SMA(20) i pojaseve SMA ± 2 standardne devijacije cena u istom prozoru. Širina = (gornji − donji pojas) / srednji pojas kada je sredina pozitivna. Proveri podešavanja perioda, multiplikatora i verzije računanja devijacije kada porediš platforme.',
 'Sužavanje opisuje manju varijabilnost u prozoru. Širenje pokazuje veću varijabilnost. U trendu se cena može kretati uz jedan pojas. Granice su pomerljivi deskriptivni nivoi na istorijskim cenama, bez automatskog značenja verovatnoće.'
 ],'SMA je 100, standardna devijacija 2 i multiplikator 2. Pojasevi su 96 i 104, a relativna širina 8%. Dodir 104 uz rast i novi vrh daje drugačiji kontekst od istog dodira unutar stabilnog raspona.','Suženje ne određuje smer izlaska iz raspona. U kretanju cena nema opšteg pravila da će 95% budućih cena ležati unutar dva pokretna pojasa.',[
 q('SMA je 100, devijacija 2, multiplikator 2. Gde je gornji pojas?', ['96','102','104','108'],2,'100 + 2 × 2 = 104.'),
 q('Koju informaciju daje suženje pojaseva?', ['Smer narednog proboja','Pad disperzije cena u posmatranom prozoru','Nivo budućeg obima','Siguran povratak na prosek'],1,'Suženje opisuje disperziju u korišćenom prozoru.')
 ],{chart:line('Simulirani pojasevi kroz smirivanje pa širenje',[{name:'Gornji pojas',values:[106,105,103.5,102.8,104,107,109]},{name:'Cena',values:[104,100,99,101,103,106,107]},{name:'Donji pojas',values:[94,95,96.5,97.2,97,95,94]}])}),
 s('ATR · Koliki je uobičajeni raspon?',[
 'True Range je maksimum od H − L, apsolutne razlike H i prethodnog zatvaranja i apsolutne razlike L i prethodnog zatvaranja. Time uzimaš u obzir cenovne praznine između sesija. ATR je izglađeni TR, često Wilderovim postupkom i periodom 14. ATR% = ATR / cena × 100 može pomoći u relativnom poređenju.',
 'Primer primene je odmeraavanje tehničkog stop nivoa u odnosu na uobičajeni raspon. Ako je granica raspona udaljena 0,3 ATR, česti pomaci te veličine su relevantni za mogućnost prerane aktivacije. Kombinuj ATR sa invalidacijom teze, likvidnošću i budžetom rizika.'
 ],'Prethodno zatvaranje je 100, današnji maksimum 110, minimum 107. H − L = 3, |H − prethodno zatvaranje| = 10, |L − prethodno zatvaranje| = 7. TR je 10.','ATR nema smer i kasni za šokom. Posle skoka može ostati uvećan i kad se tržište smiri. Distanca od 2 ATR nije garancija realizacije stop naloga ili maksimalnog gubitka.',[
 q('Koliki je TR u primeru sa maksimumom 110, minimumom 107 i prethodnim zatvaranjem 100?', ['3','7','10','17'],2,'Maksimum kandidata 3, 10 i 7 iznosi 10.'),
 q('Koji zaključak podržava porast ATR-a samostalno?', ['Raspon kretanja se povećao','Kupci su preuzeli trend','Verovatnoća rasta je 70%','Cena će se vratiti na prosek'],0,'ATR opisuje tipičnu veličinu raspona bez pravca.')
 ],{lab:lab('Uključi cenovnu prazninu u True Range',[
 slider('Prethodno zatvaranje',85,120,1,100),slider('Današnji maksimum uz minimum 107',107,120,1,110)
 ],['Dnevni raspon','True Range'],(prev,high)=>[high-107,Math.max(high-107,Math.abs(high-prev),Math.abs(107-prev))])})
 ]},
{
 module:2,id:'2-3',title:'Obrasci na grafikonu i sveće',
 intro:'Čitaj odnos otvaranja, maksimuma, minimuma i zatvaranja. Prevedi obrasce u pravila koja možeš objektivno proveriti.',
 refs:[TECH,SNOOP],
 sections:[
 s('Anatomija sveće i kontekst',[
 'Sveća prikazuje O, H, L i C. Razlika između otvaranja i zatvaranja čini telo. Raspon H − L obuhvata celo kretanje, a senke pokazuju ekstreme van tela. Duga donja senka znači da je cena trgovana znatno niže i da se odatle vratila do zatvaranja.',
 'Isti oblik ima drugačije značenje posle pada do podrške, usred raspona ili nakon velikog cenovnog skoka. Hammer posle pada razmatraj kao hipotezu odbijanja nižih cena. Zapiši odnos tela i senke, relativni raspon, položaj zatvaranja i uslov potvrde.'
 ],'O 100, H 104, L 92, C 103. Telo je 3, donja senka 8, gornja 1. Kupci su do zatvaranja vratili većinu dnevnog pada. Pratimo šta cena radi u sledećim završnim svećama.','Iz OHLC-a ne možeš pouzdano rekonstruisati redosled maksimuma i minimuma niti identitet učesnika. Duga senka na nelikvidnoj akciji može nastati malim nalogom.',[
 q('Za O 100, H 104, L 92 i C 103 koliko iznosi donja senka?', ['1','3','8','12'],2,'Donja senka je min(100, 103) − 92 = 8.'),
 q('Šta iz OHLC sveće možeš zaključiti bez detaljnijih podataka?', ['Tačan redosled svih transakcija','Identitet kupaca','Ekstreme perioda i poziciju zatvaranja','Smer sledeće sveće'],2,'OHLC direktno prikazuje ekstreme i završnu cenu.')
 ],{chart:candles('Simulirani pad i sveća sa dugom donjom senkom',[[111,112,105,106],[106,108,99,100],[100,104,92,103],[103,107,102,106]])}),
 s('Engulfing, doji i potvrda',[
 'Kod bullish engulfing-a novo naviše telo obuhvata telo prethodne padajuće sveće, uz definisane uslove jednakosti i prethodnog kretanja. Senke mogu viriti. Doji pokazuje otvaranje blizu zatvaranja, pa unapred zadaj toleranciju prema rasponu ili veličini minimalnog cenovnog koraka.',
 'Formacija pruža opis prethodne promene ravnoteže. Moguća potvrda je naredno zatvaranje iznad maksimuma formacije, uz prihvatljivu distancu do invalidacije. Ako se potvrda pojavi pa se cena već udaljila, kalkulacija rizika i potencijalnog prinosa može postati nepovoljna.'
 ],'Prva sveća otvara na 103 i zatvara na 99. Sledeća otvara na 98 i zatvara na 105. Drugo telo obuhvata prvo. Ako je sledeći važan otpor na 106, prostor do njega je mali u odnosu na granicu ispod 98.','Ako tražiš formacije tek posle vidljivog preokreta, uspešni slučajevi će ti češće upadati u oči. Zabeleži sve pojave po istom kriterijumu, uključujući neuspešne.',[
 q('Šta mora da obuhvati novo telo kod uobičajene definicije engulfing formacije?', ['Prethodno telo','Sve senke prethodne sveće','Prethodni mesečni maksimum','ATR14'],0,'Engulfing se definiše preko odnosa tela, uz zadata pravila jednakosti.'),
 q('Doji pouzdano govori da…', ['Sledeća sveća raste','Otvaranje i zatvaranje leže blizu','Obim je nizak','Započeo je snažan silazni trend'],1,'Doji opisuje bliskost otvaranja i zatvaranja. Smer proizlazi iz šireg konteksta.')
 ],{chart:candles('Poređenje tela kroz tri sveće',[[108,110,102,103],[103,104,97,99],[98,106,97,105]])}),
 s('Double top, Head and Shoulders i rasponi',[
 'Double top traži dva cenovna vrha bliske visine i međudno. Pad ispod zone međudna može biti objektivniji signal od prepoznavanja dva vrha. Head and Shoulders definišeš preko tri vrha sa višim srednjim vrhom i linijom koja spaja dva dna. Pravila visine, odstupanja i zatvaranja izvan linije zadaj pre posmatranja ishoda.',
 'Kod pravougaonog raspona ili trougla koristi ponovljene reakcije i utvrdi horizont. Klasični projektovani cilj na osnovu visine figure koristi kao scenario. Proveri putanju cene, sledeće važne zone i koliko se ishod razlikuje uz troškove i klizanje cene.'
 ],'Vrhovi su 110 i 109, a međudno 100. Ako pravilo traži zatvaranje ispod 100, zatvaranje 101 ostavlja obrazac nepotvrđenim. Projekcija visine od približno 10 ispod nivoa 100 daje oko 90 kao ilustrativan cilj.','Geometrijska sličnost ne dokazuje prediktivnu moć. Pored cilja testiraj učestalost završetka, dostignuti pomak, vreme do cilja i maksimalni nepovoljan pomak.',[
 q('Vrhovi su 110 i 109, međudno 100, a tekuće zatvaranje 101. Prema pravilu zatvaranja ispod 100 obrazac je…', ['Potvrđen','Još nepotvrđen','Već stigao do cilja','Poništen rastom obima'],1,'Granica je 100, a zatvaranje ostaje iznad nje.'),
 q('Kako koristiš projektovani cilj iz visine figure?', ['Kao garantovan ishod','Kao scenario koji proveravaš uz zone i empirijske ishode','Kao dokaz da troškovi ne postoje','Kao zamenu za invalidaciju'],1,'Projekcija je konstrukcija iz obrasca i traži proveru u praksi.')
 ],{chart:line('Dva vrha i zona međudna',[{name:'Zatvaranje',values:[96,104,110,104,100,105,109,105,101,98]}],[{name:'Međudno',value:100}])})
 ]},
{
 module:2,id:'2-4',title:'Nedeljni, dnevni i satni grafikon',
 intro:'Dodeli svakom horizontu zasebnu ulogu, objasni konflikte i ponovi analizu bez korišćenja podataka iz budućnosti.',
 refs:[TECH,SNOOP],
 sections:[
 s('Nedeljni kontekst i dnevni scenario',[
 'Najpre odaberi koliko dugo očekuješ da teza važi. Za višenedeljni swing nedeljni grafikon služi za kontekst, dnevni za zone i uslov potvrde. Na nedeljnom gledaj završene sveće, glavne vrhove i dna i susedne zone. Na dnevnom preciziraj strukturu, uslov potvrde i nivo invalidacije.',
 'Niži horizont može biti u korekciji unutar višeg trenda. Naziv trenda u belešci uvek veži za horizont. Ako dnevno kretanje naruši važni nedeljni nivo, modeluj više ishoda umesto da automatski tretiraš svaku dnevnu slabost kao priliku.'
 ],'Nedeljni vrhovi i dna rastu. Dnevna cena se povlači prema zoni podrške između 96 i 98. Scenario je odbijanje uz dnevno zatvaranje iznad 100. Pad ispod definisanog nivoa 95 invalidira ovaj konkretan scenario.','Tekuća nedeljna sveća u sredu može izgledati kao proboj i do petka zatvoriti unutar zone. Istorijski test treba da zna kada ti je nedeljno zatvaranje bilo dostupno.',[
 q('Koja nedeljna sveća je konačno dostupna u sredu pre zatvaranja sedmice?', ['Sveća te sedmice sa petkovim zatvaranjem','Poslednja završena nedeljna sveća','Prva sveća naredne nedelje','Sreda plus procenjeni petak'],1,'Petkovo zatvaranje tekuće nedeljne sveće još nije poznato.'),
 q('Šta dnevni pad unutar nedeljnog rasta može predstavljati?', ['Korekciju na nižem horizontu','Uvek kraj višeg trenda','Dokaz nepostojećeg rizika','Signal da zanemariš dnevnu strukturu'],0,'Trendovi različitih horizonata mogu neko vreme ići u suprotnim smerovima.')
 ],{chart:line('Nedeljni kontekst · simulirana zatvaranja',[{name:'Nedeljno zatvaranje',values:[88,92,90,97,94,102,96,105,98]}],[],'Nedelja')}),
 s('Satni grafikon za pravilo izvršenja',[
 'Satni grafikon može da pomogne u preciziranju ulaza, spread-a i vremenskog okidača. Definiši relevantnu sesiju i proveri da li su u seriji uključeni premarket i after-hours. Ako odluka zavisi od dnevnog zatvaranja, satno zatvaranje pre kraja dana ne ispunjava dnevni uslov.',
 'Zadaj unapred prioritet pravila. Primer je prihvatanje satnog okidača samo nakon potvrđenog dnevnog signala. Ako je dnevni argument zasnovan na zatvaranju, izvršenje u istorijskom testu simuliraj na prvom ostvarivom narednom trenutku uz dosledan model cene.'
 ],'Dnevni signal se pojavi u ponedeljak na zatvaranju iznad 100. U utorak prvi sat zatvara na 101, drugi sat spušta cenu do 100,2, a treći zatvara na 101,5. U skladu sa zadatim pravilom možeš posmatrati održavanje zone, pa izračunati rizik prema unapred definisanoj granici.','Previše usko satno pravilo može često izbaciti poziciju zbog normalnog šuma. Proveri da li pravilo i veličina pozicije odgovaraju horizontu dnevne teze.',[
 q('Strategija zahteva dnevno zatvaranje iznad 100. U 13h satna sveća zatvara na 102. Kako to klasifikuješ?', ['Dnevni signal je konačan','Satni podatak postoji, dnevna potvrda tek sledi','Ovaj podatak predstavlja petkov maksimum','Dnevni nivo je automatski poništen'],1,'Dnevno zatvaranje ima drugo vreme dostupnosti.'),
 q('Kada u testu možeš najranije koristiti završeno dnevno zatvaranje?', ['Pre otvaranja istog dana','Kada ti je zatvaranje stvarno dostupno, uz prvi ostvarivi termin izvršenja','Uvek u prethodnom satu','Na poslednjem minimumu istog dana'],1,'Signal i cena izvršenja moraju da budu vremenski izvodljivi.')
 ],{table:table(['Horizont','Uloga','Signal iz primera'],[['Nedelja','Kontekst','Rastuća struktura'],['Dan','Scenario','Završetak iznad 100'],['Sat','Izvršenje','Održavanje zone nakon dnevne potvrde']])}),
 s('Reproduktivna analiza i testiranje',[
 'Snimaj datum, instrument, izvor podataka, prilagođavanja, vreme sesije, uslov ulaza, invalidaciju i pravila izlaska. U testu koristi point-in-time univerzum ako možeš, uključujući delistirane akcije, i period u kojem strategija nije podešavana. Simuliraj spread, provizije, klizanje i dostupnost likvidnosti.',
 'Hronološka podela i walk-forward pomažu da se vidi stabilnost kroz režime. Ako uporediš mnogo parametara, najbolji istorijski rezultat može biti posledica pretraživanja. Beleži broj isprobanih varijanti i proveri osetljivost na male promene parametara.'
 ],'Pravilo „otvori ulaz posle ponovnog testa“ preciziraj kao retest unutar tri dana nakon potvrde i zatvaranje iznad nivoa. Zatim proveri isto pravilo na izdvojenom periodu i uporedi sa jednostavnom referencom uz iste troškove.','Backtest samo na današnjim sastavnicama indeksa može isključiti propale firme. Tanka likvidnost i transakcioni troškovi mogu poništiti malu istorijsku prednost.',[
 q('Test koristi samo današnje članice indeksa za prethodnih 20 godina. Koji je glavni problem?', ['Survivorship bias','Vremenska zona otvaranja','Dvostruko računanje ATR-a','Isti spread za sve sate'],0,'Današnji sastav može izostaviti firme koje su ranije propale ili bile isključene.'),
 q('Posle 200 probanih kombinacija jedna izgleda odlično. Šta provera treba da uključi?', ['Još optimizacije na istom skupu','Neviđen hronološki period i osetljivost na parametre','Uklanjanje gubitaka','Poređenje samo sa drugom najboljom kombinacijom'],1,'Neviđen period i stabilnost parametara testiraju da li rezultat preživljava izbor modela.')
 ],{table:table(['Faza','Upotreba podataka'],[['Razvoj','Definisanje pravila i parametara'],['Provera','Osetljivost i walk-forward'],['Završni test','Neviđen period i realistični troškovi']])})
 ]}
];
