const SEC = ['SEC · Čitanje finansijskih izveštaja','https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements'];
const APPLE = ['Apple · Form 10-K, fiskalna 2024.','https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm'];
const VAL = ['Aswath Damodaran · Materijali za vrednovanje','https://pages.stern.nyu.edu/~adamodar/'];
const FED = ['Federalne rezerve · Kako monetarna politika deluje na ekonomiju','https://www.federalreserve.gov/faqs/money_12856.htm'];
const FCFREF = ['KPMG · Definicije i ograničenja objavljenog FCF-a','https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/non-gaap-financial-measures.pdf#page=87'];
const q = (prompt, options, correct, why) => ({prompt, options, correct, why});
const s = (title, text, example, trap, questions, extra={}) => ({title, text, example, trap, questions, ...extra});
const table = (headers, rows) => ({headers, rows});
const lab = (label, inputs, metrics, calculate) => ({label, inputs, metrics, calculate});
const slider = (label, min, max, step, start) => ({label,min,max,step,start});
const bars = (label, items, unit='') => ({label, items, unit});
const fundamentals = [
{
 module:1, id:'1-1', title:'Tri finansijska izveštaja i FCF',
 intro:'Poveži dobit, završnu gotovinu i obaveze kroz isti poslovni događaj. Zatim proceni koliko je slobodni novčani tok održiv.',
 refs:[SEC,APPLE,FCFREF],
 sections:[
 s('Tri izveštaja, tri pitanja',[
 'Bilans uspeha meri rezultat tokom perioda. Od prihoda oduzmi trošak prodate robe da dobiješ bruto dobit. Kada uključiš operativne rashode, dolaziš do operativne dobiti, a uz kamatu, ostale neoperativne stavke i porez do neto dobiti. Uporedi iste sezonske periode i proveri da li se rezultat menja zbog obima, cena ili strukture prodaje.',
 'Bilans stanja je presek imovine, obaveza i kapitala na određeni datum. Dug i obaveze prema dobavljačima imaju različitu ekonomsku ulogu. Od samog iznosa gotovine važan je i raspored dospeća. Izveštaj o tokovima prati operativne (CFO), investicione (CFI) i finansijske (CFF) tokove tokom perioda. Za poređenje pogledaj šta je obuhvaćeno usklađenjem gotovine, posebno ograničenu gotovinu i efekat kurseva.'
 ],'Prodaja od 100 miliona na odloženo plaćanje povećava prihod i potraživanja ako su uslovi za priznavanje prihoda ispunjeni. Kasnija naplata povećava gotovinu i smanjuje potraživanje, uz evidentiranje priliva u CFO-u.','Dobit može rasti zbog jednokratnog dobitka. Gotovina može rasti zbog duga. Proveri operativni rezultat, poreklo gotovine i dospeća pre zaključka o snazi poslovanja.',[
 q('Šta raste kada kupac plati ranije priznatu prodaju?', ['Prihod','Gotovina','Potraživanja','Trošak prodate robe'],1,'Naplata menja strukturu imovine. Gotovina raste, a potraživanje pada.'),
 q('Gde se prikazuje priliv od novog bankarskog kredita?', ['CFO','CFI','CFF','Neto dobit'],2,'Zaduživanje je finansijski tok.')
 ],{table:table(['Izveštaj','Vreme','Traži'],[['Bilans uspeha','Period','Izvor dobiti'],['Bilans stanja','Datum','Potraživanja, zalihe, dug'],['Novčani tokovi','Period','Izvor i upotreba gotovine']])}),
 s('Od neto dobiti do operativnog toka',[
 'Kod indirektne metode polaziš od neto dobiti i usklađuješ je za nenovčane stavke, stvari prikazane izvan operativnog toka i promene operativne imovine i obaveza. Amortizacija se dodaje nazad. Rast potraživanja i zaliha tipično se oduzima, a rast obaveza prema dobavljačima dodaje.',
 'U izveštaju koristi objavljene korekcije. Razlike iz bilansa stanja mogu uključiti akvizicije, kurs ili druge nenovčane promene. Proveri kako se završni iznos gotovine u izveštaju o tokovima usklađuje sa bilansom stanja.'
 ],'Firma počinje sa 80 gotovine i 100 neto opreme. Proda za 100 na kredit, plati 60 troškova i knjiži 10 amortizacije. Neto dobit je 30, a CFO je 30 + 10 − 100 = −60. Uz kupovinu opreme za 40 i kredit od 50 završava sa 30 gotovine. Imovina je 30 + 100 + 130 = 260, a obaveze i kapital 50 + 210 = 260.','Poboljšanje CFO-a zbog odlaganja obaveza može se preokrenuti čim stignu računi. Razlikuj ugovorene rokove od kašnjenja u plaćanju.',[
 q('Koliki je CFO uz neto dobit 30, amortizaciju 10 i rast potraživanja 100, bez drugih promena?', ['40','−60','−70','140'],1,'Računica je 30 + 10 − 100 = −60.'),
 q('Koja stavka sama po sebi najčešće povećava CFO u usklađivanju?', ['Rast potraživanja','Rast zaliha','Rast obaveza prema dobavljačima','Kupovina opreme'],2,'Rast dobavljačkih obaveza obično znači da deo poslovnih troškova još nije plaćen.')
 ],{lab:lab('Promeni naplatu i gotovinski CapEx',[
 slider('Naplata, mil. €',0,100,5,0),slider('CapEx, mil. €',0,60,5,40)
 ],['Neto dobit','Potraživanja','CFO','FCF','Završna gotovina'],(naplata,capex)=>[30,100-naplata,naplata-60,naplata-60-capex,70+naplata-capex])}),
 s('FCF i održivost novčanog toka',[
 'Koristimo FCF = CFO − gotovinski CapEx. Gotovinski CapEx ovde je iznos plaćen za materijalnu dugotrajnu imovinu i unosi se kao pozitivan iznos rashoda gotovine. FCF je izvedena mera sa više mogućih definicija. Za poređenja prvo uskladi šta ulazi u CapEx, kako su klasifikovane kamate i lizing i da li je kompanija objavila dodatna prilagođavanja.',
 'Razdvoji ulaganja u održavanje i rast kada imaš podatke. Održavanje čuva postojeći kapacitet, a rast dodaje novi. Odložena zamena opreme može privremeno podići FCF. Slično, rast FCF-a zbog zaliha ili obaveza može biti vremenski efekat. Otplata glavnice je izvan ove formule. Za procenu likvidnosti uvrsti i plan dospeća.'
 ],'Apple je u FY 2024. imao 118,254 mlrd. USD CFO i 9,447 mlrd. USD gotovinskog CapEx-a. Po našoj formuli FCF je 108,807 mlrd. USD, u odnosu na 99,584 u FY 2023. Neto dobit je pala sa 96,995 na 93,736 mlrd. USD. U usklađenju CFO-a, doprinos dobavljačkih obaveza prešao je sa −1,889 na +6,020 mlrd. USD. Proveri ostale velike stavke pre ekstrapolacije.','Kod većeg FCF-a prvo raščlani šta dolazi iz operativne zarade, šta iz radnog kapitala, a šta iz nižih ulaganja. Isti broj vredi različito ako se uzroci razlikuju.',[
 q('CFO je 80, gotovinski CapEx 23, a otplata glavnice 10. Koliki je FCF po definiciji iz lekcije?', ['47','57','70','103'],1,'FCF iznosi 80 − 23 = 57. Otplata glavnice se prikazuje u finansijskim tokovima.'),
 q('Koji nalaz najviše dovodi u pitanje održivost rasta FCF-a uz nepromenjen CFO?', ['Viši CapEx za novu fabriku','Veća gotovina zbog novog kredita','Odlaganje nužnog remonta','Veća bruto marža'],2,'Odlaganje remonta smanjuje ulaganja sada uz mogući obavezan izdatak kasnije.')
 ],{chart:bars('Apple · FY 2023. i FY 2024.',[['Neto dobit 2023',96.995],['Neto dobit 2024',93.736],['FCF 2023',99.584],['FCF 2024',108.807]],'mlrd. USD')}),
 s('Studija slučaja · Ko je finansirao rast?',[
 'Menadžment kaže da viši prihod, neto dobit i završna gotovina pokazuju snažnije poslovanje. Izvedi poslovni tok iz neto dobiti i promena radnog kapitala. Zatim uporedi FCF u obe godine i napravi obračun gotovine sa novim kreditom i bez njega.',
 'Završni bilans prve godine je početni bilans druge. Druga godina uključuje novi kredit od 30 i otplatu glavnice od 5 miliona. CapEx je jedini investicioni odliv. Nema drugih korekcija CFO-a.'
 ],'Nakon računice formuliši dve hipoteze o rastu potraživanja. Prodaja pred kraj godine može objasniti kratkoročan porast. Kašnjenje naplate zahteva proveru starenja potraživanja, naplate posle datuma bilansa i rezervisanja za kreditne gubitke.','Rast potraživanja je signal za proveru. Isti iznos može predstavljati normalnu sezonu ili pogoršanu naplatu.',[
 q('Koliki su CFO i FCF u drugoj godini?', ['16 i −12','28 i 0','40 i 12','54 i 26'],0,'CFO = 42 + 12 − 35 − 15 + 12 = 16. FCF = 16 − 28 = −12, u prvoj godini iznosi 16.'),
 q('Kolika je završna gotovina sa kreditom, a kolika bez njega uz istu otplatu?', ['63 i 33','68 i 38','50 i 20','63 i 38'],0,'Sa kreditom 50 + 16 − 28 + 30 − 5 = 63. Bez priliva od 30 iznosi 33.')
 ],{table:table(['Mil. €','Godina 1','Godina 2'],[['Prihodi','200','260'],['Neto dobit','32','42'],['Amortizacija','-','12'],['Završna potraživanja','30','65'],['Završne zalihe','40','55'],['Završne obaveze prema dobavljačima','20','32'],['CFO','36','Izračunaj'],['CapEx','20','28'],['Završna gotovina','50','Izračunaj']]),notes:true})
 ]},
{
 module:1, id:'1-2', title:'Vrednovanje, profitabilnost i dug',
 intro:'Uporedi šta tržište plaća sa kvalitetom dobiti, povratom na kapital i načinom finansiranja. Prepoznaj kada nizak multiplikator stvara privid jeftinoće.',
 refs:[VAL,SEC],
 sections:[
 s('P/E, Forward P/E i PEG',[
 'Trailing P/E je cena akcije podeljena sa EPS-om za prethodnih 12 meseci. Forward P/E koristi procenjeni EPS za jasno definisan budući period. Time u račun uvodi pretpostavke o prodaji, maržama i broju akcija. Uporedi osnovu EPS-a i vremenski horizont kod svih kompanija.',
 'PEG deli P/E očekivanom godišnjom stopom rasta EPS-a izraženom kao broj procentnih poena. Za 15% u imeniocu koristiš 15. Navedi horizont i verziju P/E. PEG je gruba prečica jer istu stopu rasta možeš dobiti različitim nivoima rizika, reinvestiranja i trajanja rasta.'
 ],'Cena 60, trailing EPS 3 i forward EPS 4 daju P/E 20× i 15×. Ako dosledno koristiš forward P/E 15× i očekivani godišnji rast EPS-a od 10% za narednih nekoliko godina, PEG je 1,5. Ako procena EPS-a padne sa 4 na 3, forward P/E se uz istu cenu vraća na 20×.','Ciklična firma može izgledati jeftino kada je dobit blizu vrhunca. P/E za gubitak nema uobičajeno značenje, a PEG blizu nultog ili negativnog rasta postaje posebno nepouzdan. Rast EPS-a može poticati od otkupa akcija ili niske početne baze.',[
 q('Cena je 60, a forward EPS je revidiran sa 4 na 3. Koliki je novi forward P/E?', ['15×','20×','24×','45×'],1,'Sa cenom 60 i EPS-om 3 dobijaš 20×.'),
 q('Koja situacija najviše povećava rizik od lažno niskog trailing P/E?', ['Dobit uključuje vrhunac ciklusa','Nizak dug','Stabilna marža kroz više ciklusa','Izostanak novih akvizicija'],0,'Trenutno visoka dobit na vrhuncu ciklusa spušta multiplikator.')
 ],{lab:lab('Osetljivost Forward P/E i PEG',[
 slider('Cena akcije, €',25,100,5,60),slider('Prognozirani EPS, €',1,8,0.5,4),slider('Godišnji rast EPS-a, %',2,30,1,10)
 ],['Forward P/E, ×','PEG'],(price,eps,g)=>[price/eps,price/eps/g])}),
 s('P/B i EV/EBITDA',[
 'P/B je tržišna kapitalizacija podeljena knjigovodstvenim kapitalom koji pripada običnim akcionarima. Ima najviše smisla kada je knjigovodstvena osnova relevantna za sposobnost ostvarivanja prinosa. Kod banaka ga čitaj uz kvalitet kredita, kapital i održivi ROE. Vrednost interno razvijenog brenda i softvera često je slabo predstavljena u knjigovodstvenom kapitalu.',
 'Za jednostavnu firmu EV ≈ tržišna kapitalizacija + finansijski dug − gotovina i ekvivalenti. Kada je relevantno, uskladi tretman manjinskih interesa, preferencijalnih akcija, zakupa i ostalih neoperativnih stavki sa obuhvatom EBITDA. EV/EBITDA olakšava poređenje firmi različitog finansiranja, uz kontrolu računovodstvenih razlika i potreba za ulaganjima.'
 ],'Firma A ima tržišnu kapitalizaciju 400, dug 180, gotovinu 30 i EBITDA 55. EV je približno 550, a EV/EBITDA 10×. Firma B ima isti multiplikator, ali plaća 35 za održavanje opreme, dok A plaća 10. Isti multiplikator ostavlja različit prostor za generisanje gotovine.','EV/EBITDA izostavlja ulaganja, radni kapital i poreze. P/B ispod 1× može odražavati očekivane otpise ili nizak ROE. P/B uz negativan kapital gubi korisno standardno tumačenje.',[
 q('Koliki je približan EV za tržišnu kapitalizaciju 400, dug 180 i gotovinu 30?', ['250','400','550','610'],2,'Dodaješ finansijski dug, a oduzimaš gotovinu. 400 + 180 − 30 = 550.'),
 q('Kod kog poređenja je P/B obično upotrebljiviji uz dodatnu kontrolu ROE i kvaliteta aktive?', ['Dve uporedive banke','Banka i proizvođač čipova','Dve firme sa negativnim kapitalom','Dva proizvoda iste banke'],0,'Kod banaka je bilansna baza važna za poslovanje. Poređenje i dalje zavisi od kvaliteta aktive i održivog povrata.')
 ],{table:table(['Mera','Brojilac','Imenilac','Dodatna provera'],[['P/B','Vrednost običnog kapitala','Knjigovodstveni kapital','Kvalitet aktive i ROE'],['EV/EBITDA','Vrednost poslovanja','EBITDA','Održavanje, radni kapital i usklađen obuhvat']])}),
 s('ROE, ROIC i cena kapitala',[
 'ROE računaš kao neto dobit koja pripada običnim akcionarima podeljenu prosečnim knjigovodstvenim kapitalom običnih akcionara. DuPont analiza razdvaja neto maržu, obrt imovine i finansijsku polugu. Kada uskladiš period, proizvodiš ROE iz neto dobiti/prihoda, prihoda/prosečne imovine i prosečne imovine/prosečnog kapitala.',
 'ROIC ≈ NOPAT / prosečni investirani kapital. Kao početnu procenu koristiš operativnu dobit posle normalizovanog poreza i kapital uložen u poslovanje, uz dosledno isključivanje viška gotovine. Proveri tretman goodwill-a, zakupa i kapitalizovanih ulaganja. Uporedi održivi ROIC sa procenjenim troškom kapitala (WACC) i razmotri koliko može da se reinvestira po takvom prinosu.'
 ],'Neto dobit 18 i prosečni kapital 90 daju ROE 20%. Ako otkup akcija smanji prosečni kapital na 60 uz istu dobit, ROE postaje 30%. NOPAT od 24 na prosečni investirani kapital 200 daje ROIC 12%. Uz procenjeni WACC 9%, raspon iznosi oko tri procentna poena.','Otkupi akcija i poluga mogu podići ROE. Mali ili negativni imenilac čini ROE nestabilnim. ROIC može delovati veći ako su sredstva već snažno amortizovana ili su značajna ulaganja knjižena kao tekući rashodi. WACC je procena sa rasponom.',[
 q('Šta prvo proveravaš kada ROE raste uz istu neto dobit?', ['Da li je pala knjigovodstvena osnovica kapitala','Da li je porastao prihod od prodaje','Da li je porastao ATR','Da li je porastao broj dobavljača'],0,'Manji kapital povećava količnik uz istu dobit.'),
 q('NOPAT je 24, prosečni investirani kapital 200, WACC 9%. Koliki je raspon ROIC iznad WACC-a?', ['3 procentna poena','12 procentnih poena','9 procentnih poena','21 procentni poen'],0,'ROIC je 12%, pa je razlika 12% − 9% = 3 procentna poena.')
 ],{chart:bars('Ista dobit 18, drugačiji kapital',[['ROE uz kapital 90',20],['ROE uz kapital 60',30],['ROIC iz primera',12],['WACC iz primera',9]],'%')}),
 s('Debt-to-Equity i poređenje scenarija',[
 'Za ovu lekciju Debt-to-Equity = kamatonosni dug / knjigovodstveni kapital. Neki izvori koriste sve obaveze. Različite definicije mogu drastično promeniti poređenje. Kreni od rasporeda dospeća, fiksnih i promenljivih kamata i zaštitnih klauzula, pa modeluj pokriće kamata i likvidnost u stresu.',
 'Uporedi firme istog poslovnog modela i faze ciklusa. U tabelu upiši multiplikatore, rokove duga i pretpostavke. Potom izračunaj raspon vrednovanja u scenarijima sa slabijom, baznom i jačom zaradom. Pouzdanost zaključka zavisi od osetljivosti na pretpostavke.'
 ],'Dug od 120 uz knjigovodstveni kapital 80 daje D/E 1,5×. Ako EBIT iznosi 30, a godišnja kamata 10, pokriće je 3×. Ako EBIT padne na 21 i kamata pri refinansiranju poraste na 14, pokriće pada na 1,5×.','Nizak D/E može sakriti skoro dospeće ili skup dug. Visok D/E može odražavati nizak knjigovodstveni kapital posle otkupa. Pokriće kamata samo po sebi ne pokriva otplatu glavnice i novac potreban za poslovanje.',[
 q('Koja dva podatka su najkorisnija uz D/E kada znatan dug uskoro dospeva?', ['RSI i obim','Raspored dospeća i izvori likvidnosti','Cena akcije i PEG','Bruto prihod i broj akcija'],1,'Rok i raspoloživo finansiranje pokazuju sposobnost plaćanja u relevantnom periodu.'),
 q('Koliko je pokriće kamata uz EBIT 21 i kamatu 14?', ['0,67×','1,0×','1,5×','3,0×'],2,'Pokriće iznosi 21 / 14 = 1,5×.')
 ],{table:table(['Scenario','EBIT','Kamata','Pokriće'],[['Bazni','30','10','3,0×'],['Stres','21','14','1,5×']])})
 ]},
{
 module:1,id:'1-3',title:'Konkurentska prednost, menadžment i makro',
 intro:'Prevedi priču o biznisu u tvrdnje koje možeš da proveriš kroz ponašanje kupaca, alokaciju kapitala i reakciju na ciklus.',
 refs:[FED,VAL,SEC],
 sections:[
 s('Economic moat kao hipoteza',[
 'Identifikuj mehanizam koji konkurentu otežava da ponudi isti proizvod uz istu ekonomiku. Brend može podržati premijsku cenu, troškovi promene dobavljača usporavaju odlazak, mrežni efekti povećavaju korisnost proizvoda rastom mreže, a ekonomija obima može smanjiti trošak po jedinici. Tržišni udeo je početna opservacija. Za svaki mehanizam treba ti merljiva posledica.',
 'Za brend proveri učinak promene cene na količinu i udeo, uz miks kanala. Za troškove promene prati zadržavanje korisnika i obnovu ugovora kada konkurent spusti cenu. Za obim proveri troškove po jedinici uz normalizovanu iskorišćenost. Na kraju pitaj koliko dugo može da traje povrat iznad troška kapitala.'
 ],'Hipoteza za Coca-Colu je da prepoznatljivost brenda i distribucija podržavaju prodaju i cenu. Poredi učinak cena, obima i miksa kroz više perioda i kanala. Ako prosečna ostvarena cena raste zahvaljujući većoj prodaji skupljih pakovanja, odvoji taj efekat od čiste promene cena.','Privremena nestašica kod konkurenta može podići marže i udeo. Rast marži tokom jedne godine ostavlja otvoreno pitanje trajnosti.',[
 q('Koji podatak najbolje proverava uzdržavanje od prelaska kod konkurenta?', ['Stopa obnavljanja ugovora kada konkurencija snizi cenu','Broj objava kompanije','Visina cene akcije','Nominalni rast ukupnog tržišta'],0,'Ponašanje stvarnih kupaca u prisustvu jeftinije alternative direktno ispituje hipotezu.'),
 q('Šta bi poljuljalo tezu o trajnoj cenovnoj moći?', ['Stabilan obim pri višoj relativnoj ceni','Sve jača distribucija','Stalan pad udela i količine nakon podizanja relativne cene','Rast kvaliteta proizvoda'],2,'Ponavljan gubitak kupaca usled viših cena govori protiv sposobnosti održavanja premije.')
 ],{table:table(['Mehanizam','Dokaz koji tražiš'],[['Brend','Relativna cena i obim'],['Trošak prelaska','Obnova ugovora'],['Mrežni efekti','Korisnost i angažovanost po rastu mreže'],['Obim','Trošak po jedinici na sličnom kapacitetu']])}),
 s('Menadžment i upotreba kapitala',[
 'Poredi obećanja sa realizacijom i prati odluke kroz vreme. Kapital može ići u organski rast, akvizicije, smanjenje duga, dividende i otkup akcija. Svaka odluka ima alternativni trošak. Za akvizicije traži plaćenu cenu, naknadne otpise i doprinos gotovini. Za otkup proveri cenu, finansiranje i neto promenu razvodnjenog broja akcija.',
 'U dokumentu o naknadama proveri šta menadžment nagrađuje. Cilj vezan samo za prihod može podstaći akvizicije ili rabate. Cilj zasnovan na prilagođenom EPS-u zahteva proveru šta je prilagođeno i koliko su otkupi doprineli cilju. Pogledaj i kako su ranije prognoze revidirane, posebno kada se promene okolnosti.'
 ],'Uz dobit 100 i 100 akcija EPS je 1. Ako broj akcija padne na 90 uz istu dobit, EPS raste na oko 1,11. Proveri cenu po kojoj su akcije otkupljene i da li je firma pritom uvećala dug.','Dobra komunikacija i visoka ostvarenost bonus ciljeva mogu koegzistirati sa slabim povratom na kapital i lošim rezultatom akvizicija.',[
 q('EPS je porastao, a dobit ostala ista. Koji podatak je najkorisniji?', ['Neto promena prosečnog broja razvodnjenih akcija','Nivo kamate centralne banke','Broj konkurentskih prodavnica','Dnevni obim trgovanja'],0,'Manje akcija povećava EPS uz istu ukupnu dobit.'),
 q('Koja analiza najdirektnije ocenjuje alokaciju kapitala u akviziciji?', ['Rast konsolidovanog prihoda u mesecu kupovine','Plaćena cena, realizovani tokovi i naknadni otpisi','Ocena tona na konferenciji','Najveća dnevna cena akcije'],1,'Potrebno je povezati investirani iznos sa realizovanim ekonomskim rezultatima.')
 ],{chart:bars('Dobit 100 uz smanjenje broja akcija',[['EPS uz 100 akcija',1],['EPS uz 90 akcija',100/90]],'€ po akciji')}),
 s('Kamatne stope, inflacija i ciklus',[
 'Kamatne stope deluju kroz više kanala. Viša diskontna stopa umanjuje sadašnju vrednost istih budućih tokova. Promenljivi dug ili skoro refinansiranje može povećati kamatni rashod. Slabija pristupačnost kredita utiče na kupce koji kupovinu finansiraju dugom. Odvoji direktan efekat na firmu od efekta na potražnju i vrednovanje.',
 'Kod inflacije razdvoji prodajne cene, količine i ulazne troškove. Osetljivost na ciklus traži drugačiju osnovu za analizu. Za proizvođača ciklične robe pogledaj normalizovanu prodajnu cenu, iskorišćenost, maržu i CapEx kroz više godina. Bazni scenario opisuje pretpostavke, dok stres scenario pokazuje koliko je firma ranjiva na kombinovane šokove.'
 ],'Projektovani tok od 100 za pet godina vredi 68,06 pri diskontnoj stopi 8% i 56,74 pri 12%, uz isti tok. U drugom scenariju mogu se promeniti i sami tokovi. Proizvođač koji ne može preneti skuplje inpute na kupce može istovremeno imati manju maržu.','Skok stope ne pogađa svaku firmu jednako. Fiksno finansiranje i prirodna zaštita prihodom u istoj valuti mogu promeniti efekat. Poređenje samo preko jednog kvartala meša sezonu sa ciklusom.',[
 q('Šta se dešava sa sadašnjom vrednošću istog pozitivnog toka ako diskontna stopa raste?', ['Raste','Pada','Ostaje ista','Zavisi od broja akcija'],1,'Veća diskontna stopa povećava imenilac u obračunu sadašnje vrednosti.'),
 q('Rast prihoda prati pad količine i bruto marže. Šta je najopravdanije proveriti?', ['Da li više prodajne cene pokrivaju rast ulaznih troškova i pad obima','Da li novi P/E automatski potvrđuje snagu','Da li je akcija iznad 200-dnevnog proseka','Da li je menadžment ranije isplatio dividendu'],0,'Raščlamba cene, obima i troškova razjašnjava uzrok promene prihoda i marže.')
 ],{lab:lab('Sadašnja vrednost toka od 100',[
 slider('Diskontna stopa, %',3,20,0.5,8),slider('Rok, godine',1,15,1,5)
 ],['Sadašnja vrednost, €'],(rate,years)=>[100/(1+rate/100)**years])})
 ]},
{
 module:1,id:'1-4',title:'Crvene zastavice u izveštajima',
 intro:'Uoči nedoslednosti, proveri alternativna objašnjenja i odredi koji podatak bi potvrdio ili opovrgao radnu hipotezu.',
 refs:[SEC,FCFREF],
 sections:[
 s('Kvalitet prihoda, zaliha i rashoda',[
 'Uporedi kretanje prihoda, potraživanja i naplate kroz više perioda. Izračunaj DSO ≈ prosečna potraživanja / kreditna prodaja × broj dana. Ako kreditna prodaja nije dostupna, ukupni prihodi služe kao približna osnova uz jasno ograničenje. Pogledaj dospela nenaplaćena potraživanja, koncentraciju kupaca, rezervisanja i promene rokova.',
 'Rast zaliha uz stagnaciju obima proveri po kategorijama i kroz otpise. Ako se politika kapitalizacije promeni, deo troškova prelazi u imovinu i rashod se raspoređuje na kasnije periode. Uporedi kapitalizaciju sa amortizacijom, praksom prethodnih godina i uticajem na klasifikaciju tokova.'
 ],'Prihodi porastu sa 100 na 110 (+10%), a završna potraživanja sa 15 na 25 (+67%). To opravdava proveru naplate po starosti. Izračun DSO zahteva početna i završna stanja i usklađen vremenski period.','Brži rast potraživanja može biti posledica sezone ili akvizicije. Slika postaje ozbiljnija uz slabu naknadnu naplatu i rast starijih potraživanja.',[
 q('Koji podatak razlikuje prodaju pred kraj godine od pogoršane naplate?', ['Ukupan broj akcija','Naknadne naplate i starosna struktura potraživanja','Najviši istorijski P/E','Dnevni SMA'],1,'Naknadna naplata i starost otvorenih iznosa testiraju dva objašnjenja.'),
 q('Koji neposredan efekat može imati kapitalizovanje izdatka umesto trenutnog rashoda?', ['Viša tekuća dobit uz priznavanje imovine','Manja gotovina samo zbog promene knjiženja','Niža tekuća dobit uvek','Niža neto imovina pri ulaganju'],0,'Kapitalizovan izdatak se priznaje kao imovina, pa se rashod po pravilu raspoređuje kroz vreme.')
 ],{chart:bars('Promena u odnosu na prethodnu godinu',[['Prihodi',10],['Potraživanja',100*(25/15-1)]],'%')}),
 s('Dug i operativna otpornost',[
 'Napravi plan dospeća glavnice i kamate uz raspoloživu gotovinu i kreditne linije. Razdvoji ugovorene izvore od očekivanog refinansiranja. Proveri kamatne stope, valutnu usklađenost, ograničenja u ugovorima i izloženost unakrsnom dospeću gde je relevantno.',
 'Pokriće kamata posmatraj kroz stres na EBIT i cenu refinansiranja. Za gotovinski stres uračunaj CapEx održavanja i sezonski radni kapital. Tabele dospeća i napomene o likvidnosti pomažu da vidiš vremenski redosled rizika.'
 ],'Gotovina je 30, očekivani FCF 20, a glavnica koja dospeva 70. Uz pretpostavku da je gotovina raspoloživa, CFO/FCF već uključuje sve tekuće kamate i nema drugih tokova, nedostaje 20. Ako firma zadržava minimalnu rezervu 10, finansijski jaz raste na 30.','Pozitivna dobit i FCF ne garantuju dovoljnu likvidnost na dan dospeća. Ako se očekivani priliv pomera za nekoliko meseci, godišnji zbir može prikriti jaz.',[
 q('Koliki je jaz pri gotovini 30, FCF-u 20, glavnici 70 i minimalnoj rezervi 10?', ['10','20','30','40'],2,'Za glavnicu možeš izdvojiti 30 + 20 − 10 = 40. Do dospeća od 70 nedostaje 30.'),
 q('Koji izvor ima čvršću osnovu u stres scenariju?', ['Plan novog kredita bez ponude','Mogućnost prodaje opreme po knjigovodstvenoj ceni','Ugovorena raspoloživa kreditna linija uz ispunjene uslove','Očekivana emisija akcija uz nepoznatu cenu'],2,'Ugovorena linija uz ispunjene uslove ima proverljivu dostupnost.')
 ],{table:table(['Raspoloživo','Mil. €'],[['Početna gotovina','30'],['Očekivani FCF','+20'],['Potrebna rezerva','−10'],['Glavnica','−70'],['Finansijski jaz','30']])}),
 s('Marže i normalizacija rezultata',[
 'Razdvoji bruto od operativne marže. Bruto marža je bruto dobit / prihod i može signalizirati promene cene, miksa, nabavke ili proizvodne iskorišćenosti. Operativna marža uključuje i operativne rashode, pa traži šta se promenilo u prodaji, administraciji i razvoju. Uporedi i segmente jer rast udela slabijeg segmenta može oboriti ukupnu maržu.',
 'Uporedi prijavljene i prilagođene rezultate. Za svaku isključenu stavku proceni učestalost i ekonomski trošak. Proveri neto dobit, CFO, ulaganja, napomene, mišljenje revizora i promene računovodstvenih politika kao povezane dokaze.'
 ],'Prihod poraste sa 100 na 120, a bruto dobit sa 40 na 42. Dobit je viša, bruto marža pada sa 40% na 35%. Ako najveći rast dolazi iz segmenta sa manjom maržom, proveri da li je pojedinačna marža tog segmenta stabilna i kakav trend očekuješ za miks.','Rast u nominalnom iznosu može prikriti slabljenje ekonomike po evru prihoda. Ponavljajuće „jednokratne“ korekcije mogu stvoriti ulepšan trend prilagođene dobiti.',[
 q('Kolika je bruto marža uz prihod 120 i bruto dobit 42?', ['28%','35%','40%','42%'],1,'42 / 120 = 35%. Pad sa 40% iznosi pet procentnih poena.'),
 q('Kako tretiraš isti „jednokratni“ trošak koji firma isključuje svake godine?', ['Automatski ga zanemaruješ','Gledaš samo dnevnu cenu','Proveravaš ekonomsku učestalost i pokazuješ rezultat sa njim','Premeštaš ga u dug'],2,'Često ponavljanje upućuje da trošak treba uzeti u obzir u normalizovanoj proceni.')
 ],{chart:bars('Bruto marža kroz dva perioda',[['Prethodni period',40],['Tekući period',35]],'%')})
 ]}
];
