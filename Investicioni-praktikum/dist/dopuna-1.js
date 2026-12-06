/* Dopuna lekcija: detaljnija teorija, formule, dodatni rešeni primeri i uputstvo za čitanje rezultata simulacija.
   Ključ je sourceKey dela lekcije. Polja: teorija, formule [[naziv, formula, napomena]], primer {naslov, uvod, koraci, zakljucak}, citanje [stavke]. */
const dopuna = {};

Object.assign(dopuna, {
  'p1-sistem': {
    teorija: [
      'Sistemski pristup polazi od toga da se ponašanje organizacije ne može razumeti posmatranjem pojedinačnih odluka, već samo posmatranjem veza između stanja, ulaza, izlaza i povratnih sprega kroz vreme. Stanje sistema u trenutku t + 1 zavisi od stanja u trenutku t i od ulaza koji su na sistem delovali u međuvremenu, pa se dinamika sistema može zapisati kao pravilo prelaza iz jednog stanja u drugo.',
      'U finansijama je stanje, na primer, vrednost portfolija i otvorene pozicije, ulazi su nove informacije i odluke investitora, a izlaz je ostvareni prinos. Upravo zato su vremenski uređeni podaci osnovni materijal ovog kursa, jer svaka odluka mora biti doneta isključivo na osnovu stanja i informacija koji su postojali u trenutku odluke.'
    ],
    formule: [
      ['Prelaz stanja', 'Sₜ₊₁ = f(Sₜ, Uₜ)', 'stanje u narednom trenutku zavisi od tekućeg stanja i ulaza'],
      ['Izlaz sistema', 'Yₜ = g(Sₜ)', 'izlaz je ono što merimo, na primer prinos ili profit'],
      ['Informacioni skup', 'Odlukaₜ = h(Iₜ), Iₜ = {podaci poznati do t}', 'odluka sme da koristi samo prošlost i sadašnjost']
    ],
    primer: {
      naslov: 'Još jedan primer: zalihe u trgovinskom lancu',
      uvod: 'Trgovinski lanac svake nedelje naručuje robu na osnovu stanja zaliha i očekivane prodaje.',
      koraci: [
        'Stanje sistema je količina robe na zalihama na kraju nedelje, na primer 500 komada.',
        'Ulazi su porudžbina od 300 komada i prodaja od 420 komada, pa je novo stanje 500 + 300 − 420 = 380 komada.',
        'Povratna sprega postoji zato što niske zalihe navode menadžera da naruči više, a visoke da naruči manje, što je stabilizujuća sprega.',
        'Ako se porudžbina isporučuje sa kašnjenjem od dve nedelje, menadžer koji reaguje samo na trenutno stanje može da naruči previše, pa zalihe počinju da osciluju, što je klasičan primer dinamike sistema sa kašnjenjem.'
      ],
      zakljucak: 'Isti obrazac važi i na tržištu, gde kašnjenje između informacije i reakcije stvara oscilacije cene, zbog čega je razumevanje vremenske strukture podataka preduslov za svaku analizu.'
    }
  },
  'p1-agregacija': {
    teorija: [
      'Višekriterijumsko odlučivanje rešava problem izbora među alternativama koje se ocenjuju po više kriterijuma različite prirode. Pošto kriterijumi imaju različite jedinice i različit smer poželjnosti, pre spajanja ih je neophodno svesti na uporedivu skalu, a tek zatim izabrati operator agregacije koji odgovara logici odluke.',
      'Izbor operatora nije tehničko pitanje, već pitanje stava donosioca odluke. Težinska suma dozvoljava kompenzaciju, pa dobar prinos može nadoknaditi visok rizik. Minimum je potpuno nekompenzatorni operator, jer je alternativa dobra samo onoliko koliko je dobar njen najslabiji kriterijum. Geometrijska sredina se nalazi između ova dva pristupa, jer kažnjava vrlo slabe ocene, ali i dalje dozvoljava delimičnu kompenzaciju.'
    ],
    formule: [
      ['Težinska geometrijska sredina', 'G(x) = Π xᵢ^wᵢ, Σ wᵢ = 1', 'ako je bilo koji xᵢ = 0, ocena je 0'],
      ['Odnos operatora', 'min(x) ≤ G(x) ≤ A(x) ≤ max(x)', 'važi za iste težine i normalizovane vrednosti']
    ],
    primer: {
      naslov: 'Još jedan primer: izbor između dve akcije',
      uvod: 'Akcija A ima normalizovane ocene 0,9 za prinos i 0,2 za rizik, a akcija B ocene 0,6 i 0,6, uz jednake težine.',
      koraci: [
        'Težinska suma daje A = 0,5 · 0,9 + 0,5 · 0,2 = 0,55 i B = 0,5 · 0,6 + 0,5 · 0,6 = 0,60.',
        'Minimum daje A = 0,2 i B = 0,6, pa je razlika u korist B znatno veća.',
        'Geometrijska sredina daje A = √(0,9 · 0,2) ≈ 0,42 i B = 0,60.',
        'Svi operatori biraju B, ali težinska suma pokazuje da je izbor tesan, dok minimum pokazuje da A ima ozbiljnu slabost.'
      ],
      zakljucak: 'Kada različiti operatori daju isti poredak, odluka je robusna. Kada daju različit poredak, odluka zavisi od stava prema kompenzaciji i to treba eksplicitno navesti.'
    },
    citanje: [
      'Agregirana ocena svake alternative zavisi od tri izbora, od načina normalizacije, od operatora agregacije i od težina, pa menjajte jedan po jedan kako biste videli koji izbor najviše utiče na rezultat.',
      'Poredak alternativa po agregiranoj oceni je odluka koju bi izabrani operator doneo. Minimum nagrađuje alternativu bez slabosti, a maksimum alternativu sa bar jednom izuzetnom osobinom.',
      'Promenite operator i pratite da li se menjaju samo ocene ili i njihov poredak. Promena poretka znači da odluka nije robusna. Kod OWA operatora pomerajte orness od 0 ka 1 i uočite postepen prelaz od minimuma ka maksimumu.',
      'Pomerajte težine i potražite tačku u kojoj druga alternativa postaje najbolja. Koliko je ta tačka daleko od početnih težina govori koliko je odluka stabilna.'
    ]
  },
  'p2-prinosi': {
    teorija: [
      'Cena je nivo, a prinos je promena nivoa izražena u odnosu na početnu vrednost. Statistička analiza se gotovo uvek sprovodi na prinosima, jer su cene nestacionarne, odnosno njihov prosek i varijansa se menjaju kroz vreme, dok su prinosi pogodniji za poređenje instrumenata različitih cena. I kod prinosa se proseci i volatilnost mogu menjati između režima, pa stacionarnost treba proveriti.',
      'Prost i logaritamski prinos za male promene daju gotovo iste vrednosti, ali se razlikuju kod velikih promena i pri sabiranju kroz vreme. Prost prinos je prirodan za portfolio, jer je prinos portfolija ponderisani zbir prostih prinosa pojedinačnih hartija, dok je logaritamski prirodan za vremensku agregaciju, jer se log-prinosi sabiraju.'
    ],
    formule: [
      ['Prinos portfolija', 'Rₚ = Σ wᵢ Rᵢ', 'važi za proste, ali ne i za log-prinose']
    ],
    primer: {
      naslov: 'Još jedan primer: tri dana trgovanja',
      uvod: 'Cena akcije kreće se 200 → 210 → 189 → 198.',
      koraci: [
        'Prosti prinosi iznose 210/200 − 1 = 5%, 189/210 − 1 = −10% i 198/189 − 1 ≈ 4,76%.',
        'Zbir prostih prinosa iznosi −0,24%, ali stvarni ukupni prinos iznosi 198/200 − 1 = −1%, jer se prinosi moraju množiti kao 1,05 · 0,90 · 1,0476 − 1 ≈ −1%.',
        'Log-prinosi iznose 0,0488, −0,1054 i 0,0465, a njihov zbir −0,0101 = ln(198/200), pa sabiranje ovde daje tačan rezultat.',
        'Aritmetički prosek prostih prinosa (−0,08%) precenjuje prosečan rast, dok geometrijski prosek (≈ −0,33% dnevno) daje isti konačni kapital kada se ponavlja tri puta.'
      ],
      zakljucak: 'Kada izveštavate o ukupnom rezultatu ulaganja, koristite složeni ili geometrijski prinos, a kada radite statistiku na dnevnim podacima, log-prinosi su praktičniji.'
    },
    citanje: [
      'Grafikon prikazuje putanju cene koja naizmenično raste i pada za zadati procenat, pa je putanja posle svakog ciklusa niža od početne.',
      'Uporedite aritmetički i geometrijski prosek u očitavanju. Aritmetički prosek je nula kada su rast i pad isti, ali geometrijski je negativan, i upravo ta razlika predstavlja gubitak zbog volatilnosti.',
      'Povećajte procenat rasta i pada i pratite kako razlika raste približno sa kvadratom promene, pa dvostruko veće oscilacije daju oko četiri puta veći gubitak.',
      'Povećajte broj ciklusa i uočite da se gubitak akumulira, pa je kod volatilnih instrumenata razlika između prosečnog i stvarnog prinosa velika.'
    ]
  },
  'p2-deskriptiva': {
    teorija: [
      'Deskriptivna statistika sažima seriju prinosa u nekoliko brojeva koji opisuju centar, rasipanje i oblik raspodele. Za finansijske prinose oblik je posebno važan, jer su raspodele finansijskih prinosa često imaju pozitivan višak spljoštenosti i više velikih odstupanja nego normalna raspodela sa istom varijansom, pa se ekstremni dani dešavaju znatno češće nego što bi normalni model predvideo.',
      'Zbog toga se rizik ne opisuje samo standardnom devijacijom, već i kvantilima, odnosno vrednošću ispod koje se nalazi određeni procenat najgorih dana. Istorijski VaR na nivou 95% je upravo 5. percentil raspodele prinosa i odgovara na pitanje koliki gubitak nije premašen u 95% dana.'
    ],
    formule: [
      ['Asimetrija', 'g₁ = (1/n) Σ ((xᵢ − x̄)/s)³'],
      ['Višak spljoštenosti', 'g₂ = (1/n) Σ ((xᵢ − x̄)/s)⁴ − 3'],
      ['Istorijski VaR 95%', 'VaR = −P₅(prinosi)']
    ],
    primer: {
      naslov: 'Još jedan primer: dve akcije sa istom volatilnošću',
      uvod: 'Akcije A i B imaju istu dnevnu standardnu devijaciju od 1,5%, ali akcija B ima višak spljoštenosti 6, a akcija A približno 0.',
      koraci: [
        'Po normalnom modelu dan sa padom većim od 4,5% (tri standardne devijacije) javlja se u oko 0,13% dana, odnosno otprilike jednom u tri godine.',
        'Za akciju A to je približno tačno, ali za akciju B takvi dani se u istoriji javljaju nekoliko puta godišnje.',
        'Istorijski VaR 99% za akciju B je zato veći nego za akciju A, iako je standardna devijacija ista.',
        'Jarque-Bera test za akciju B daje veliku vrednost i p-vrednost blizu nule, pa odbacujemo pretpostavku normalnosti.'
      ],
      zakljucak: 'Dve serije sa istom volatilnošću mogu imati vrlo različit rizik ekstremnih gubitaka, pa uz standardnu devijaciju uvek pogledajte repove raspodele.'
    },
    citanje: [
      'Histogram prikazuje koliko je dana palo u svaki interval prinosa, a kriva normalne gustine pokazuje kako bi histogram izgledao da je raspodela normalna sa istom sredinom i devijacijom. Box plot ispod prikazuje kvartile, medijanu i ograde za ekstremne vrednosti.',
      'Izaberite raspodelu sa debelim repovima i uočite da su stubovi u sredini viši, a na krajevima postoje dani daleko od centra koje normalna kriva gotovo ne predviđa.',
      'U očitavanju pratite višak spljoštenosti i broj IQR outliera. Kod normalne raspodele višak spljoštenosti je blizu nule, a izvan ograda 1,5·IQR nalazi se manje od 1% dana.',
      'P-vrednost Jarque-Bera testa ispod 0,05 znači da odbacujemo normalnost. Smanjite broj opažanja i uočite da test tada često ne uspeva da otkrije i očigledno odstupanje.',
      'Dodajte jedan ekstremni dan i uporedite promenu sredine i medijane. Sredina se pomera, a medijana gotovo ne, što pokazuje robusnost medijane.'
    ]
  },
  'p2-pokretni': {
    teorija: [
      'Pokretne statistike računaju se nad prozorom fiksne dužine koji klizi kroz seriju, pa u svakom trenutku opisuju lokalno ponašanje serije. Pokretni prosek je linearni filter niskih frekvencija, jer propušta spore promene (trend) i prigušuje brze (šum), dok je pokretna medijana nelinearni filter koji je otporan na pojedinačne skokove.',
      'Svaki filter koji koristi samo prošle podatke nužno kasni za serijom. Za pokretni prosek dužine k kašnjenje iznosi približno (k − 1)/2 perioda, što objašnjava zašto signali zasnovani na dugim prosecima dolaze kasno, ali su stabilniji.'
    ],
    formule: [
      ['Približno kašnjenje MA', 'kašnjenje ≈ (k − 1)/2']
    ],
    primer: {
      naslov: 'Još jedan primer: pogrešna cena u podacima',
      uvod: 'Serija cena glasi 50, 51, 50, 52, 510, 53, 52, pri čemu je 510 greška u unosu (umesto 51).',
      koraci: [
        'Pokretni prosek dužine 3 na petoj tački iznosi (50 + 52 + 510)/3 ≈ 204, pa jedna greška pravi lažni „skok“ koji traje tri perioda.',
        'Pokretna medijana dužine 3 na istoj tački iznosi medijana(50, 52, 510) = 52, pa greška praktično nema uticaja.',
        'Na sledeće dve tačke prosek i dalje iznosi oko 205 i 205, dok medijana iznosi 53 i 53.',
        'Pravilo trgovanja zasnovano na preseku cene i proseka dalo bi lažne signale, dok bi pravilo zasnovano na medijani ostalo mirno.'
      ],
      zakljucak: 'Pokretna medijana je dobar izbor za čišćenje podataka i za detekciju grešaka, dok je pokretni prosek prirodniji za praćenje trenda na proverenim podacima.'
    },
    citanje: [
      'Na grafikonu su originalna serija sa šumom i jednim skokom, pokretni prosek MA(k) i pokretna medijana MM(k) iste dužine, a boje su objašnjene u legendi.',
      'Posmatrajte deo posle skoka. Prosek se podiže i ostaje povišen tačno k perioda, dok medijana skok gotovo ne beleži.',
      'U očitavanju „Najveći otklon MA posle skoka“ pokazuje koliko je prosek pomeren jednom tačkom. Uporedite ga sa otklonom medijane.',
      'Povećajte k i uočite da su obe krive glađe, ali da kasnije prate promenu nagiba i odsecaju vrhove talasa, što je cena izglađivanja.',
      'Uključite EMA i uočite da reaguje brže od običnog proseka iste dužine, jer novijim podacima daje veću težinu.'
    ]
  },
  'p2-korelacija': {
    teorija: [
      'Korelacija meri koliko se dve promenljive zajedno kreću i ključna je za diverzifikaciju, jer rizik portfolija zavisi ne samo od volatilnosti pojedinačnih hartija, već i od njihove međusobne korelacije. Dve hartije sa korelacijom blizu 1 ne smanjuju rizik kada se kombinuju, dok hartije sa niskom ili negativnom korelacijom značajno ga smanjuju.',
      'Autokorelacija primenjuje istu ideju na jednu seriju i njene prethodne vrednosti. Ako su prinosi autokorelisani, prošli prinosi nose informaciju o budućim, što bi bilo osnova za predviđanje. Kod likvidnih tržišta autokorelacija dnevnih prinosa obično je blizu nule, ali je autokorelacija apsolutnih prinosa pozitivna, što znači da se mirni i burni periodi grupišu.'
    ],
    formule: [
      ['Spirmanov koeficijent', 'ρ = 1 − 6 Σ dᵢ² / (n(n² − 1))', 'dᵢ je razlika rangova'],
      ['Varijansa dva sredstva', 'σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂']
    ],
    primer: {
      naslov: 'Još jedan primer: diverzifikacija dve akcije',
      uvod: 'Dve akcije imaju godišnju volatilnost od 20%, a portfolio ih sadrži u jednakom odnosu.',
      koraci: [
        'Ako je korelacija 1, volatilnost portfolija iznosi √(0,25 · 0,04 + 0,25 · 0,04 + 2 · 0,25 · 1 · 0,04) = 20%, pa diverzifikacije nema.',
        'Ako je korelacija 0, volatilnost iznosi √(0,01 + 0,01) ≈ 14,1%.',
        'Ako je korelacija −0,5, volatilnost iznosi √(0,02 − 0,01) = 10%.',
        'Ista dva sredstva, sa istim pojedinačnim rizikom, daju portfolio čiji se rizik prepolovi samo zbog niže korelacije.'
      ],
      zakljucak: 'Zato je procena korelacije, i njene stabilnosti kroz vreme, jedan od najvažnijih zadataka u upravljanju portfolijom. U krizama korelacije rastu, pa diverzifikacija slabi upravo kada je najpotrebnija.'
    },
    citanje: [
      'Na dijagramu rasipanja svaka tačka je jedan par prinosa. Što je oblak uži i izduženiji, veza je jača, a r² pokazuje koliki udeo varijanse jedne promenljive objašnjava linearna veza sa drugom.',
      'Uporedite Pirsonov i Spirmanov koeficijent u očitavanju. Kada dodate ekstremni par, Pirsonov se naglo menja, a Spirmanov ostaje stabilan, jer rangovi ograničavaju uticaj ekstremne vrednosti.',
      'Kod nelinearne monotone veze Spirmanov koeficijent je blizu 1, a Pirsonov znatno niži, jer Pirson meri samo linearnu vezu.',
      'Na ACF grafikonu izlazak stuba iz isprekidanih granica privlači pažnju na pojedinačno kašnjenje. Granice su orijentir za beli šum i ne koriguju istovremeni pregled više kašnjenja. Za AR(1) proces stubovi opadaju geometrijski, a sezonski period daje vrhove na višekratnicima perioda.'
    ]
  },
  'termin-2': {
    teorija: [
      'Python vežba povezuje teoriju sa praksom tako što iste formule primenjuje na dve stvarne serije cena. Dnevni prinosi dobijaju se metodom pct_change, ukupni rast proizvodom faktora 1 + r, a pokretna volatilnost metodom rolling(k).std(). Ova tri koraka čine osnovu gotovo svake analize finansijskih serija.',
      'Pokretna volatilnost pokazuje da rizik nije konstantan, već se menja kroz vreme i grupiše u periode, što je pojava poznata kao grupisanje volatilnosti. Zbog toga procena rizika na osnovu cele istorije može biti potcenjena u burnim, a precenjena u mirnim periodima.'
    ],
    formule: [
      ['Pokretna volatilnost', 'σₜ(k) = √( Σⱼ₌₀ᵏ⁻¹ (rₜ₋ⱼ − r̄ₜ)² / (k − 1) )'],
      ['Anualizovana volatilnost', 'σ_god ≈ σ_dnevna · √252'],
      ['Ukupan rast', 'Vₙ = 100 · Π (1 + rₜ)']
    ],
    primer: {
      naslov: 'Još jedan primer: anualizacija volatilnosti',
      koraci: [
        'Dnevna standardna devijacija prinosa iznosi 1,2%.',
        'Godišnja volatilnost je približno 1,2% · √252 ≈ 1,2% · 15,87 ≈ 19%.',
        'Ako pokretna volatilnost u poslednjih 20 dana iznosi 2,5% dnevno, to odgovara godišnjoj volatilnosti od oko 40%, pa je trenutni rizik dvostruko veći od istorijskog proseka.'
      ],
      zakljucak: 'Upravljači rizikom zato veličinu pozicije često prilagođavaju trenutnoj, a ne istorijskoj volatilnosti.'
    },
    citanje: [
      'Grafikon vrednosti pokazuje koliko je početnih 100 vredelo kroz vreme za svaku seriju, pa nagib krive odgovara ukupnom rastu.',
      'Grafikon pokretne volatilnosti pokazuje periode mira i nemira. Mesta sa najvećim razmakom između krivih su periodi u kojima se rizik dve serije najviše razlikuje.',
      'Kratak prozor brzo reaguje na veliki skok, ali jednako brzo zaboravlja, dok dugačak prozor daje stabilniju, ali sporiju procenu.',
      'Pokretna korelacija pokazuje da veza između dve serije nije stalna, što je važno za procenu diverzifikacije.'
    ]
  },
  'p3-nedostajuci': {
    teorija: [
      'Pre bilo kakve analize potrebno je utvrditi tip svakog atributa, jer od tipa zavise dozvoljene operacije. Aritmetičku sredinu ima smisla računati za cene, ali ne i za šifre sektora, a redosled ima smisla kod kreditnog rejtinga, ali ne i kod naziva berze.',
      'Kod nedostajućih vrednosti ključno je pitanje mehanizma, jer on određuje da li će metod popunjavanja uneti sistematsku grešku. Kada podaci nedostaju potpuno slučajno, brisanje redova smanjuje uzorak, ali ne iskrivljuje rezultat. Kada nedostajanje zavisi od same vrednosti, na primer kada nedostaju cene u danima velikih padova, svaki jednostavan metod daje pristrasnu procenu rizika.'
    ],
    formule: [
      ['Popunjavanje prethodnom vrednošću', 'x̂ₜ = xₜ₋₁', 'koristi samo prošlost, bez curenja'],
      ['RMSE popune', 'RMSE = √( (1/m) Σ (x̂ₜ − xₜ)² )']
    ],
    primer: {
      naslov: 'Još jedan primer: interpolacija i curenje informacija',
      uvod: 'Cena zatvaranja u utorak nedostaje, a poznato je da je u ponedeljak bila 100, a u sredu 110.',
      koraci: [
        'Popunjavanje prethodnom vrednošću daje 100 za utorak, što je vrednost koja je u utorak zaista bila poznata.',
        'Linearna interpolacija daje 105, što je bliže stvarnoj vrednosti, ali koristi sredinu, koja u utorak još nije bila poznata.',
        'Strategija koja u utorak kupuje kada cena poraste iznad 104 „videla“ bi signal koji u stvarnosti nije postojao.',
        'Za opis istorije interpolacija je prihvatljiva, ali za računanje signala treba koristiti samo vrednosti poznate u trenutku odluke.'
      ],
      zakljucak: 'Izbor metoda popunjavanja zavisi od svrhe analize, a ne samo od tačnosti popune.'
    },
    citanje: [
      'Grafikon prikazuje stvarnu (skrivenu) seriju, opažene vrednosti i popunjene vrednosti, pa odmah vidite koliko popuna odstupa od istine.',
      'RMSE popune meri prosečnu grešku popunjenih vrednosti. Interpolacija obično ima najmanji RMSE, ali polje „Koristi buduće podatke?“ tada pokazuje curenje, isto kao i prenos naredne vrednosti.',
      'Uporedite stvarnu volatilnost i volatilnost posle popune. Razlika pokazuje koliko metod menja procenu rizika, a prenos prethodne vrednosti, na primer, pravi dane bez promene i veštački smanjuje volatilnost.',
      'Izaberite MNAR obrazac, u kome nedostaju dani velikih padova, i uočite da svi metodi potcenjuju rizik, jer su najvažniji dani upravo oni koji nedostaju.'
    ]
  },
  'p3-outlieri': {
    teorija: [
      'Ekstremna vrednost je opažanje koje značajno odstupa od ostatka podataka, ali to ne znači automatski da je pogrešno. U finansijama su ekstremni dani često najvažniji podaci, jer upravo oni određuju najveće gubitke, pa ih treba razlikovati od grešaka u podacima, kao što su pogrešno unet decimalni zarez ili neispravljena podela akcija.',
      'Metode detekcije razlikuju se po robusnosti. Z-skor koristi sredinu i standardnu devijaciju, koje su i same pod uticajem ekstrema, pa više ekstremnih vrednosti može „sakriti“ jedna drugu. Metode zasnovane na medijani i interkvartilnom rasponu otpornije su, jer ove mere ne zavise od veličine ekstremnih vrednosti.'
    ],
    formule: [
      ['Winsorizacija', 'x̃ᵢ = min(max(xᵢ, donja), gornja)']
    ],
    primer: {
      naslov: 'Još jedan primer: maskiranje kod z-skora',
      uvod: 'Serija ima 20 vrednosti oko 10, uz dve ekstremne vrednosti 40 i 42.',
      koraci: [
        'Sredina je zbog ekstrema pomerena na oko 13, a standardna devijacija naduvana na oko 9.',
        'Z-skor za 40 iznosi (40 − 13)/9 ≈ 3, pa je jedva na granici, a za 42 iznosi oko 3,2.',
        'Da je bila samo jedna ekstremna vrednost, njen z-skor bio bi preko 4, pa druga ekstremna vrednost delimično maskira prvu.',
        'Medijana iznosi 10, a MAD oko 1, pa robusni z-skor za 40 iznosi približno 20, što jasno označava obe vrednosti.'
      ],
      zakljucak: 'Kada sumnjate da ima više ekstremnih vrednosti, koristite robusne metode ili IQR pravilo.'
    },
    citanje: [
      'Na grafikonu su obične tačke, tačke označene IQR pravilom i ograde Q1 − k·IQR i Q3 + k·IQR, a brojači pokazuju koliko tačaka označava svaka metoda.',
      'Povećajte broj ekstremnih tačaka i pratite koliko ih z-skor označava. Sa više ekstrema z-skor označava sve manje, što je efekat maskiranja.',
      'Robusni z-skor i IQR obično su manje osetljivi kada mali broj tačaka ode daleko u rep. Ako ekstremnih tačaka ima dovoljno, mogu pomeriti i medijanu ili kvartile.',
      'Uključite winsorizaciju i uočite da ekstremne vrednosti nisu obrisane, već spuštene na ogradu, pa uzorak ostaje iste veličine.'
    ]
  },
  'p3-skaliranje': {
    teorija: [
      'Skaliranje dovodi atribute na uporedivu skalu, što je važno za algoritme koji računaju udaljenosti ili kombinuju atribute, jer bi u suprotnom atribut sa najvećim brojevima dominirao rezultatom. Min-max normalizacija zadržava oblik raspodele i svodi vrednosti na interval, dok standardizacija centrira podatke na nulu i izražava ih u standardnim devijacijama.',
      'Najčešća metodološka greška je računanje parametara skaliranja na celom skupu podataka. Ako minimum, maksimum ili sredinu računate na podacima koji uključuju test period, model indirektno dobija informaciju o budućnosti. Ispravan postupak je da se parametri izračunaju isključivo na trening skupu i zatim primene, nepromenjeni, na test skup.'
    ],
    primer: {
      naslov: 'Još jedan primer: curenje kroz standardizaciju',
      uvod: 'Trening period ima prosečnu cenu 100 i standardnu devijaciju 5, a u test periodu cena raste na 130.',
      koraci: [
        'Ispravno skalirana test cena iznosi z = (130 − 100)/5 = 6, što jasno pokazuje da je cena izašla daleko iz istorijskog raspona.',
        'Pretpostavimo da bi mešanje treninga i testa dalo sredinu 110 i devijaciju 13. Ista cena tada dobija z ≈ 1,54. Ta dva parametra ovde su zadata radi poređenja i ne mogu se izvesti iz jedne test cene.',
        'Model treniran na takvim podacima „zna“ da će cene porasti, jer je informacija iz test perioda ugrađena u parametre skaliranja.',
        'Na takav rezultat ne možemo se osloniti kao na nezavisnu proveru, bez obzira na to da li je bolji ili gori.'
      ],
      zakljucak: 'Pravilo je jednostavno i nalaže da se sve što se uči iz podataka uči isključivo na trening skupu, uključujući i parametre pripreme podataka.'
    },
    citanje: [
      'Osenčeni deo grafikona je trening period, a ostatak je test. Linija prikazuje skaliranu seriju.',
      'Kod ispravnog postupka vrednosti u testu mogu izaći iz intervala [0, 1] ili iz uobičajenog raspona z-skora, što je ispravno ponašanje koje signalizira nove uslove.',
      'Uključite opciju greške, u kojoj se parametri računaju na celoj seriji, i uočite da test vrednosti „ulaze“ u raspon, jer su parametri prilagođeni i budućim podacima.',
      'Pomerajte kraj trening perioda i pratite kako se menjaju parametri u očitavanju. Što je trening kraći, to je veća verovatnoća da test izađe iz raspona.'
    ]
  },
  'p3-pca': {
    teorija: [
      'Analiza glavnih komponenti (PCA) pronalazi nove ose u prostoru atributa, tako da prva osa prolazi pravcem najveće varijanse podataka, druga pravcem najveće preostale varijanse, normalnim na prvu, i tako redom. Komponente su međusobno nekorelisane, pa možemo zadržati manji broj nekorelisanih komponenti. Nekorelisanost sama po sebi ne podrazumeva statističku nezavisnost.',
      'U finansijama se PCA koristi za analizu kretanja kamatnih stopa i prinosa akcija. Kod krive prinosa prve tri komponente obično objašnjavaju više od 95% varijanse i tumače se kao nivo, nagib i zakrivljenost krive, dok kod akcija prva komponenta često predstavlja zajedničko kretanje celog tržišta.'
    ],
    primer: {
      naslov: 'Još jedan primer: tri sektorska indeksa',
      uvod: 'Analizirate dnevne prinose tri sektorska indeksa čije su međusobne korelacije oko 0,7.',
      koraci: [
        'Sopstvene vrednosti korelacione matrice iznose približno 2,4, 0,3 i 0,3.',
        'Prva komponenta objašnjava 2,4/3 = 80% varijanse i ima približno jednake težine na sva tri indeksa, pa predstavlja zajedničko kretanje tržišta.',
        'Druga i treća komponenta zajedno objašnjavaju 20% i opisuju relativno kretanje sektora jednog prema drugom.',
        'Ako vas zanima samo tržišni rizik, jedna komponenta zamenjuje tri atributa uz gubitak od 20% informacije.'
      ],
      zakljucak: 'PCA je korisna kada su atributi jako korelisani, ali komponente uvek treba tumačiti preko njihovih težina, jer nemaju unapred dato ekonomsko značenje.'
    },
    citanje: [
      'Tačke prikazuju opservacije dva atributa, a ucrtani pravac je prva glavna komponenta, odnosno pravac najvećeg rasipanja. Ugao PC1 u očitavanju opisuje taj pravac brojem.',
      'Povećajte korelaciju i uočite da se oblak izdužuje, a udeo varijanse prve komponente raste ka 100%.',
      'Povećajte skalu drugog atributa bez standardizacije i uočite da se pravac PC1 okreće ka tom atributu, iako se veza nije promenila. To je osetljivost PCA na skalu.',
      'Uključite standardizaciju i proverite da se pravac vraća na dijagonalu, jer tada oba atributa imaju jednaku težinu.'
    ]
  },
  'termin-3': {
    teorija: [
      'Python vežba iz pretprocesiranja sprovodi ceo postupak pripreme na jednoj seriji, pri čemu se najpre popunjavaju praznine, zatim se serija hronološki deli na trening i test, i na kraju se transformacije uče na treningu i primenjuju na test. U pandas biblioteci to odgovara metodama ffill ili interpolate, zatim podeli po indeksu i na kraju ručnom računanju parametara na trening delu.',
      'Važno je da se redosled koraka poštuje, jer zamena redosleda, na primer skaliranje pre podele, unosi curenje informacija koje se kasnije teško otkriva.'
    ],
    formule: [
      ['Hronološka podela', 'trening = {t ≤ T}, test = {t > T}'],
      ['Primena na test', 'x′_test = (x_test − min_tr) / (max_tr − min_tr)']
    ],
    primer: {
      naslov: 'Još jedan primer: redosled koraka',
      koraci: [
        'Serija ima 300 dana, a granica treninga je dan 200.',
        'Praznine se popunjavaju prethodnom vrednošću, pa nijedna popuna ne koristi buduće dane.',
        'Minimum i maksimum računaju se samo na danima 1-200, na primer 80 i 120.',
        'Dan 250 sa cenom 126 dobija skaliranu vrednost (126 − 80)/40 = 1,15, što je ispravno, jer je cena iznad istorijskog maksimuma.'
      ]
    },
    citanje: [
      'Tabela pokazuje za svaku popunjenu sesiju kada je vrednost postala poznata, pa odmah vidite da li metod koristi budućnost.',
      'Grafikon skalirane serije pokazuje trening i test deo. Vrednosti iznad 1 u testu nisu greška, već signal da je cena izašla iz raspona treninga.',
      'Pomerajte granicu treninga i pratite kako se menjaju minimum, maksimum i broj test vrednosti izvan intervala.'
    ]
  }
});
