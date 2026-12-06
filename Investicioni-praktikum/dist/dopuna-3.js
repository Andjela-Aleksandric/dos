/* Dopuna lekcija, treći deo: fundamentalna analiza, sentiment, algoritamsko trgovanje, backtest, optimizacija, rizik i dokumentacija. */
Object.assign(dopuna, {
  '1-1/c2': {
    teorija: [
      'Neto dobit se računa po načelu nastanka poslovnog događaja, pa prihod ulazi u bilans uspeha kada je roba isporučena, bez obzira na to da li je kupac platio. Operativni novčani tok (CFO) pokazuje koliko je gotovine zaista ušlo iz poslovanja, pa se do njega dolazi tako što se neto dobit koriguje za nenovčane stavke, kao što je amortizacija, i za promene radnog kapitala.',
      'Rast potraživanja i zaliha vezuje gotovinu, pa smanjuje CFO, dok rast obaveza prema dobavljačima privremeno oslobađa gotovinu. Kada kompanija dugo prijavljuje rastuću dobit, a CFO zaostaje, to je znak da se dobit ne pretvara u novac, što je jedno od najvažnijih upozorenja u analizi finansijskih izveštaja.'
    ],
    formule: [
      ['Operativni novčani tok', 'CFO = neto dobit + amortizacija − Δ potraživanja − Δ zalihe + Δ obaveze'],
      ['Slobodni novčani tok', 'FCF = CFO − gotovinski CapEx'],
      ['Promena gotovine', 'Δ gotovina = CFO + CFI + CFF'],
      ['Odnos konverzije', 'CFO / neto dobit', 'dugoročno bi trebalo da bude blizu ili iznad 1']
    ],
    primer: {
      naslov: 'Još jedan primer: dobit bez novca',
      uvod: 'Kompanija prijavljuje neto dobit od 50 miliona, amortizaciju od 10 miliona, rast potraživanja od 45 miliona i rast zaliha od 15 miliona.',
      koraci: [
        'CFO iznosi 50 + 10 − 45 − 15 = 0 miliona.',
        'Ako je gotovinski CapEx 20 miliona, FCF iznosi −20 miliona.',
        'Kompanija je, dakle, prijavila dobit, ali je morala da potroši 20 miliona gotovine koju mora da nadoknadi kreditom ili emisijom akcija.',
        'Odnos konverzije CFO / neto dobit iznosi 0, što je ozbiljno upozorenje ako se ponavlja više godina.'
      ],
      zakljucak: 'Uporedite neto dobit sa operativnim novčanim tokom i pratite naplatu, zalihe i plaćanje obaveza. Jedno tromesečje može odstupati zbog sezonskih pomeranja ili jednokratnih stavki.'
    },
    citanje: [
      'Neto dobit ostaje ista bez obzira na naplatu, a CFO raste sa svakim milionom koji kupci plate, pa razlika između njih pokazuje koliko dobiti je ostalo u potraživanjima.',
      'Povećajte naplatu i pratite kako potraživanja opadaju, a CFO i završna gotovina rastu.',
      'Povećajte CapEx i uočite da se menjaju samo FCF i završna gotovina, dok CFO ostaje isti, jer CapEx pripada investicionim aktivnostima.',
      'Kada je FCF negativan, kompanija mora da se finansira spolja, pa uz to proverite i kretanje duga.'
    ]
  },
  '1-1/c3': {
    teorija: [
      'Slobodni novčani tok pokazuje koliko gotovine kompanija stvara posle ulaganja potrebnih za održavanje i rast poslovanja. Upravo iz FCF-a se isplaćuju dividende, otkupljuju akcije i vraćaju dugovi, pa se on smatra najboljom merom stvarne sposobnosti kompanije da stvara vrednost za vlasnike.',
      'Pri tumačenju FCF-a važno je razlikovati CapEx za održavanje od CapEx-a za rast. Kompanija koja privremeno ima nizak FCF zbog velikih ulaganja u nove kapacitete može biti u boljoj poziciji od kompanije sa visokim FCF-om koja ne ulaže dovoljno da bi sačuvala postojeću imovinu. Zato se FCF prati kroz više godina i poredi sa amortizacijom, koja je gruba procena troška održavanja.'
    ],
    formule: [
      ['FCF', 'FCF = CFO − gotovinski CapEx'],
      ['FCF marža', 'FCF / prihodi'],
      ['FCF prinos', 'FCF / tržišna kapitalizacija'],
      ['Odnos ulaganja i amortizacije', 'CapEx / amortizacija', 'vrednost ispod 1 duže vreme znači podinvestiranje']
    ],
    primer: {
      naslov: 'Još jedan primer: FCF prinos',
      uvod: 'Kompanija ima tržišnu kapitalizaciju od 2 milijarde evra, CFO od 180 miliona i CapEx od 60 miliona.',
      koraci: [
        'FCF iznosi 180 − 60 = 120 miliona evra.',
        'FCF prinos je 120 / 2.000 = 6%.',
        'Ako je amortizacija 90 miliona, odnos CapEx / amortizacija iznosi 0,67, pa kompanija ulaže manje nego što se imovina troši.',
        'Održivi FCF, sa CapEx-om jednakim amortizaciji, iznosio bi 180 − 90 = 90 miliona, pa održivi FCF prinos iznosi 4,5%.'
      ],
      zakljucak: 'Visok FCF koji se postiže smanjivanjem ulaganja nije održiv, pa ga pre vrednovanja korigujte za realan trošak održavanja.'
    },
    citanje: [
      'Stubovi upoređuju neto dobit i FCF u dve godine, a pređite mišem da očitate tačne iznose.',
      'Kada je FCF veći od neto dobiti, kompanija pretvara dobit u gotovinu bolje nego što računovodstveni rezultat sugeriše.',
      'Pratite i smer promene. Neto dobit u primeru blago pada, dok FCF raste, pa dve mere mogu dati suprotne poruke o istoj godini.'
    ]
  },
  '1-1/c4': {
    teorija: [
      'Rast gotovine u bilansu stanja ne znači sam po sebi da je poslovanje uspešno, jer gotovina može da raste i zbog novog kredita ili emisije akcija. Zato se izveštaj o novčanim tokovima čita po delovima, a pitanje „ko je finansirao rast“ svodi se na poređenje operativnog i slobodnog novčanog toka sa finansijskim tokovima.',
      'Kada kompanija ima negativan FCF, a gotovina ipak raste, razliku je morao da pokrije neko spolja, banka ili akcionari. Takav model je održiv samo dok su ulaganja isplativa i dok je finansiranje dostupno, pa analitičar proverava da li rast prihoda prati rast CFO-a i kako se kreće neto dug.'
    ],
    formule: [
      ['Promena gotovine', 'Δ gotovina = FCF + neto zaduživanje + emisija − dividende'],
      ['Neto dug', 'neto dug = finansijske obaveze − gotovina'],
      ['Pokriće duga', 'neto dug / EBITDA']
    ],
    primer: {
      naslov: 'Još jedan primer: gotovina bez kredita',
      koraci: [
        'Gotovina na početku godine iznosi 40 miliona, a na kraju 55 miliona, što izgleda kao uspešna godina.',
        'FCF iznosi −25 miliona, a kompanija je uzela novi kredit od 50 miliona i isplatila dividendu od 10 miliona.',
        'Provera daje 40 − 25 + 50 − 10 = 55 miliona, pa je stanje usaglašeno.',
        'Bez kredita završna gotovina bila bi 5 miliona, pa je ceo rast gotovine i deo dividende finansiran zaduživanjem.'
      ],
      zakljucak: 'Pre nego što prihvatite tvrdnju o snažnijem poslovanju, uradite obračun gotovine bez finansijskih tokova.'
    }
  },
  '1-2/c1': {
    teorija: [
      'Racio P/E pokazuje koliko investitori plaćaju za jedan dinar zarade i najčešće se tumači kao broj godina za koje bi se, pri nepromenjenoj zaradi, vratila cena akcije. Visok P/E ne znači automatski da je akcija skupa, jer tržište može očekivati brz rast zarade, a nizak P/E može odražavati očekivanje pada.',
      'Forward P/E koristi prognoziranu zaradu za narednu godinu, pa bolje odražava očekivanja, ali zavisi od tačnosti prognoze. PEG racio deli P/E stopom rasta zarade i pokušava da uporedi kompanije različitog rasta. Vrednost PEG oko 1 se tradicionalno smatra fer, ali taj prag je samo okvirni orijentir i ne uzima u obzir rizik, kvalitet zarade ni trajanje rasta.'
    ],
    formule: [
      ['P/E', 'P/E = cena akcije / EPS'],
      ['Forward P/E', 'cena / prognozirani EPS'],
      ['PEG', 'PEG = (P/E) / (rast EPS-a u %)'],
      ['Prinos zarade', 'E/P = EPS / cena', 'recipročna vrednost P/E']
    ],
    primer: {
      naslov: 'Još jedan primer: dve kompanije u istoj grani',
      koraci: [
        'Kompanija A ima cenu 80 i prognozirani EPS 4, pa je Forward P/E 20, a rast zarade iznosi 20%, pa je PEG 1.',
        'Kompanija B ima cenu 45 i EPS 3, pa je Forward P/E 15, a rast iznosi 5%, pa je PEG 3.',
        'Po P/E kompanija B izgleda jeftinije, a po PEG-u skuplja.',
        'Ako se rast kompanije A uspori na 10%, njen PEG raste na 2, pa je procena vrednosti vrlo osetljiva na pretpostavku o rastu.'
      ],
      zakljucak: 'Racije vrednovanja su polazna tačka za pitanja, a ne konačan odgovor, jer kriju pretpostavke o rastu i riziku.'
    },
    citanje: [
      'Forward P/E pokazuje koliko godina prognozirane zarade plaćate kroz cenu akcije.',
      'Povećajte cenu i uočite da oba pokazatelja rastu linearno, a povećajte prognozirani EPS i uočite da oba opadaju.',
      'Promenite samo stopu rasta i pratite PEG. Isti Forward P/E može biti „jeftin“ ili „skup“ u zavisnosti od pretpostavljenog rasta.'
    ]
  },
  '1-2/c3': {
    teorija: [
      'ROE meri koliko neto dobiti kompanija ostvaruje na kapital akcionara, ali se može veštački povećati zaduživanjem, jer manji kapital uz istu dobit daje viši ROE. Zato se uz ROE prati i ROIC, koji meri prinos na ukupan uloženi kapital, sopstveni i pozajmljeni, nezavisno od načina finansiranja.',
      'Kompanija stvara vrednost samo kada je ROIC veći od prosečne cene kapitala (WACC), odnosno kada zarađuje više nego što koštaju izvori finansiranja. Rast kompanije sa ROIC-om ispod WACC-a uništava vrednost, jer svaki novi uloženi dinar donosi manje nego što košta.'
    ],
    formule: [
      ['ROE', 'ROE = neto dobit / prosečan kapital'],
      ['DuPont', 'ROE = (dobit / prihodi) · (prihodi / imovina) · (imovina / kapital)'],
      ['ROIC', 'ROIC = NOPAT / uloženi kapital', 'NOPAT = EBIT · (1 − t)'],
      ['WACC', 'WACC = E/V · rₑ + D/V · r_d · (1 − t)'],
      ['Ekonomska dodata vrednost', 'EVA = (ROIC − WACC) · uloženi kapital']
    ],
    primer: {
      naslov: 'Još jedan primer: rast koji uništava vrednost',
      koraci: [
        'Kompanija ima uloženi kapital od 500 miliona, ROIC od 7% i WACC od 9%.',
        'EVA iznosi (7% − 9%) · 500 = −10 miliona godišnje.',
        'Ako kompanija udvostruči uloženi kapital uz isti ROIC, EVA pada na −20 miliona.',
        'Prihodi i dobit rastu, ali vrednost za akcionare opada, jer svaki novi projekat zarađuje manje od cene kapitala.'
      ],
      zakljucak: 'Rast ima vrednost samo uz povrat iznad cene kapitala, pa kod kompanija koje brzo rastu uvek proverite odnos ROIC i WACC.'
    },
    citanje: [
      'Prva dva stuba pokazuju da ista dobit od 18 daje ROE od 20% ili 30%, u zavisnosti od veličine kapitala, pa viši ROE može biti posledica zaduživanja.',
      'Druga dva stuba upoređuju ROIC i WACC. Razlika između njih je marža stvaranja vrednosti na svaki uloženi dinar.'
    ]
  },
  '1-4/c1': {
    teorija: [
      'Kvalitet prihoda se procenjuje kroz pitanje da li se prijavljeni prihodi pretvaraju u naplatu. Kada potraživanja rastu znatno brže od prihoda, moguće je da kompanija prodaje uz duže rokove plaćanja, prodaje kupcima slabijeg boniteta ili prihod priznaje prerano.',
      'Slično važi i za zalihe, jer rast zaliha brži od rasta prodaje može značiti zastarelost robe ili precenjenu potražnju, a kapitalizacija rashoda, odnosno njihovo knjiženje kao imovine umesto kao troška, privremeno povećava dobit. Ovakve signale treba pratiti kroz više perioda i porediti sa konkurentima, jer pojedinačna promena može imati opravdano objašnjenje.'
    ],
    formule: [
      ['Prosečno vreme naplate', 'DSO = prosečna potraživanja / prihodi · 365'],
      ['Dani vezivanja zaliha', 'DIO = prosečne zalihe / trošak prodate robe · 365'],
      ['Indeks potraživanja', 'DSRI = (Pot₁ / Prih₁) / (Pot₀ / Prih₀)', 'vrednost znatno iznad 1 je upozorenje']
    ],
    primer: {
      naslov: 'Još jedan primer: DSO kroz dve godine',
      koraci: [
        'Prethodne godine prihodi su 300, a završna potraživanja 45. Pošto nemamo kreditnu prodaju ni prosečna potraživanja, koristimo približnu meru naplate 45/300 · 365 ≈ 55 dana.',
        'Ove godine prihodi su 330 (rast 10%), a potraživanja 75 (rast 67%), pa ista približna mera iznosi 75/330 · 365 ≈ 83 dana.',
        'Indeks potraživanja iznosi (75/330)/(45/300) ≈ 1,52.',
        'Kupci u proseku plaćaju četiri nedelje kasnije, pa je potrebno proveriti promene ugovornih rokova i strukturu kupaca.'
      ],
      zakljucak: 'Rast prihoda koji ne prati naplata treba tumačiti oprezno, čak i kada je neto dobit rekordna.'
    },
    citanje: [
      'Stubovi upoređuju rast prihoda i rast potraživanja u istoj godini.',
      'Kada je stub potraživanja višestruko viši od stuba prihoda, kompanija naplaćuje sporije nego ranije, što je razlog da se detaljnije ispita kvalitet prihoda.'
    ]
  },
  '3-1/c2': {
    teorija: [
      'Zamka vrednosti nastaje kada akcija izgleda jeftino po pokazateljima kao što su P/E ili P/B, ali je niska cena opravdana, jer se sposobnost kompanije da zarađuje trajno pogoršava. Niski racio tada ne meri potcenjenost, već tržišno očekivanje da će buduća zarada biti niža od sadašnje.',
      'Da biste razlikovali stvarnu priliku od zamke, potrebno je proceniti održivost zarade. Proverava se trend marži, kvalitet prihoda, potreban nivo ulaganja, zaduženost i konkurentska pozicija. Korisno je izračunati koju stopu rasta implicira trenutna cena i zatim proceniti da li je ta stopa realna.'
    ],
    formule: [
      ['Implicirani rast (Gordon)', 'g = r − FCFE₁ / P'],
      ['Vrednost uz pad zarade', 'P = FCFE₁ / (r − g), g < r'],
      ['Normalizovani P/E', 'P / prosečna EPS kroz ciklus']
    ],
    primer: {
      naslov: 'Još jedan primer: koliki pad je već u ceni',
      uvod: 'Akcija vredi 50, očekivani slobodni novčani tok vlasnicima kapitala (FCFE) po akciji naredne godine iznosi 6, a zahtevani prinos na akciju 10%.',
      koraci: [
        'P/FCF iznosi oko 8,3, što izgleda vrlo jeftino.',
        'Implicirani rast je g = 10% − 6/50 = −2%, što je trajni pad FCFE-a od 2% godišnje koji opravdava cenu od 50 uz pretpostavke modela.',
        'Ako je kompanija u grani koja nestaje, pa FCFE po pretpostavci opada 8% godišnje, vrednost je 6/(0,10 + 0,08) ≈ 33.',
        'Akcija koja izgleda jeftino po ceni od 50 je u tom scenariju precenjena za oko 50%.'
      ],
      zakljucak: 'Pitanje nije da li je racio nizak, već da li tržište potcenjuje ili ispravno procenjuje budući pad.'
    }
  },
  'p10-sentiment': {
    teorija: [
      'Sentiment opisuje preovlađujuće raspoloženje investitora, od straha do euforije. Meri se anketama, kao što je udeo optimista i pesimista, tržišnim pokazateljima, kao što su odnos opcija za prodaju i kupovinu (put/call) i indeks implicitne volatilnosti, i analizom vesti i društvenih mreža.',
      'Kontrarijanski pristup polazi od toga da su ekstremni nivoi sentimenta znak da je većina već delovala. Kada su gotovo svi optimisti, malo je preostalih kupaca, pa je dalji rast teži, a kada su gotovo svi pesimisti, prodaja je verovatno već iscrpljena. Pošto su pojedinačni pokazatelji bučni, oni se standardizuju i kombinuju u složeni indeks.'
    ],
    formule: [
      ['Složeni indeks', 'S = (z_BB − z_put/call − z_vol) / 3', 'znak se okreće kod pokazatelja straha'],
      ['Kontrarijanski signal', 'S > 1,5 → oprez, S < −1,5 → prilika']
    ],
    primer: {
      naslov: 'Još jedan primer: složeni indeks',
      koraci: [
        'Bull-bear razlika iznosi +35, a istorijski prosek je +8 uz devijaciju 15, pa je z = 1,8.',
        'Put/call odnos iznosi 0,6, a prosek je 0,9 uz devijaciju 0,15, pa je z = −2, a sa obrnutim znakom +2.',
        'Indeks volatilnosti iznosi 12, a prosek 19 uz devijaciju 6, pa je z ≈ −1,2, a sa obrnutim znakom +1,2.',
        'Složeni indeks je (1,8 + 2 + 1,2)/3 ≈ 1,67, pa je sentiment u zoni euforije i kontrarijanski čitalac bi bio oprezan.'
      ],
      zakljucak: 'Sentiment je bolji kao upozorenje na rizik nego kao precizan signal za ulaz, jer ekstremno raspoloženje može trajati mesecima.'
    },
    citanje: [
      'Stubovi prikazuju standardizovane vrednosti svakog pokazatelja, pri čemu su put/call i volatilnost prikazani sa obrnutim znakom, kako bi viša vrednost svuda značila veći optimizam.',
      'Složeni z je prosek tri standardizovana pokazatelja, a tumačenje se menja kada pređe pragove euforije ili straha.',
      'Pomerajte samo jedan pokazatelj do ekstrema i uočite da složeni indeks ne prelazi prag, jer su ostali neutralni. Kombinovanje smanjuje uticaj šuma jednog izvora.',
      'Povećajte optimiste i istovremeno smanjite put/call i volatilnost, pa pratite kako sva tri pokazatelja zajedno guraju indeks u zonu euforije.'
    ]
  },
  'sentiment': {
    teorija: [
      'Tržišna cena ne reaguje na vest samu po sebi, već na razliku između objavljenog i očekivanog. Ako analitičari očekuju rast dobiti od 15%, a kompanija objavi 10%, cena može pasti iako je vest objektivno pozitivna. Zato se u analizi vesti meri iznenađenje, a ne ton naslova.',
      'U empirijskim studijama reakcija na vest meri se kao abnormalni prinos, odnosno razlika između ostvarenog prinosa i prinosa koji bi se očekivao bez vesti. Kumulativni abnormalni prinos oko datuma objave pokazuje koliko je informacije tržište ugradilo u cenu i da li je to učinilo odmah ili postepeno.'
    ],
    formule: [
      ['Iznenađenje u zaradi', 'SUE = (EPS_objavljen − EPS_očekivan) / σ(prognoza)'],
      ['Abnormalni prinos', 'ARₜ = Rₜ − E[Rₜ]', 'E[Rₜ] je, na primer, prinos tržišta'],
      ['Kumulativni abnormalni prinos', 'CAR = Σₜ ARₜ']
    ],
    primer: {
      naslov: 'Još jedan primer: dobra vest i pad cene',
      koraci: [
        'Kompanija objavi rast dobiti od 12%, a konsenzus analitičara je 18%.',
        'Na dan objave akcija padne 4%, a tržište poraste 1%, pa je abnormalni prinos −5%.',
        'Narednih pet dana abnormalni prinosi su −0,5%, −0,3%, 0,1%, 0 i −0,2%, pa CAR za šest dana iznosi −5,9%.',
        'Većina reakcije desila se prvog dana, što ukazuje da je tržište brzo ugradilo informaciju.'
      ],
      zakljucak: 'Ton vesti bez poređenja sa očekivanjem može dati pogrešan zaključak o smeru reakcije.'
    }
  },
  '3-3/c1': {
    teorija: [
      'Strah od propuštanja prilike (FOMO) navodi investitora da kupi posle naglog rasta, jer ga gubitak potencijalne zarade boli više nego što racionalna procena opravdava. Problem nije sam rast cene, već to što viša ulazna cena pri istom cilju i istom zaštitnom nivou menja odnos nagrade i rizika, često do tačke kada ulaganje više nema smisla.',
      'Najbolja zaštita je pravilo zapisano pre nego što se cena pokrene, odnosno najviša prihvatljiva ulazna cena za zadati cilj, stop i minimalni odnos nagrade i rizika. Ako je cena iznad te granice, odluka je unapred doneta, a nova kupovina zahteva novu analizu sa novim argumentima, a ne samo činjenicu da je cena porasla.'
    ],
    formule: [
      ['Odnos nagrade i rizika', 'R = (T − E) / (E − S)'],
      ['Najviša ulazna cena', 'E_max = (T + R_min · S) / (1 + R_min)']
    ],
    primer: {
      naslov: 'Još jedan primer: granica ulaza',
      uvod: 'Cilj je 60, zaštitni nalog 46, a minimalni prihvatljivi odnos nagrade i rizika 2.',
      koraci: [
        'Najviša ulazna cena je (60 + 2 · 46)/3 ≈ 50,67.',
        'Pri ulazu po 50 odnos je (60 − 50)/(50 − 46) = 2,5, pa je ulaz prihvatljiv.',
        'Posle skoka na 56 odnos pada na (60 − 56)/(56 − 46) = 0,4, odnosno rizikujete 10 da biste zaradili 4.',
        'Da bi ulaz po 56 bio opravdan, cilj bi morao biti bar 56 + 2 · 10 = 76, a za to je potreban novi argument.'
      ],
      zakljucak: 'Rast cene sam po sebi pogoršava ulaz, pa unapred zapisana granica ulaza sprečava da emocija promeni plan.'
    },
    citanje: [
      'Stubovi pokazuju odnos nagrade i rizika za dve ulazne cene pri istom cilju i stopu.',
      'Pad sa 2,5 na 0,4 pokazuje da je kasniji ulaz, uz isti plan, više od šest puta lošiji.'
    ]
  },
  '3-3/c3': {
    teorija: [
      'Averzija prema gubitku znači da gubitak određenog iznosa doživljavamo snažnije nego dobitak istog iznosa. Istraživanja teorije izgleda procenjuju da je gubitak psihološki približno dva puta teži od jednakog dobitka. U investiranju se to ogleda u sklonosti da se dobitne pozicije prerano zatvaraju, a gubitne predugo drže, što se naziva efekat dispozicije.',
      'Dnevnik odluka je praktičan alat protiv ove pristrasnosti. Pre ulaza zapisujete razlog, cilj, nivo na kome je ideja pogrešna i očekivanu verovatnoću, a pri izlazu beležite da li je odluka bila u skladu sa planom. Tako odvajate kvalitet odluke od ishoda, jer dobra odluka može imati loš ishod i obrnuto.'
    ],
    formule: [
      ['Funkcija vrednosti', 'v(x) = x za x ≥ 0, v(x) = λ · x za x < 0', 'λ ≈ 2'],
      ['Udeo ostvarenih dobitaka', 'PGR = ostvareni dobici / (ostvareni + neostvareni dobici)'],
      ['Udeo ostvarenih gubitaka', 'PLR = ostvareni gubici / (ostvareni + neostvareni gubici)'],
      ['Efekat dispozicije', 'PGR − PLR > 0']
    ],
    primer: {
      naslov: 'Još jedan primer: analiza dnevnika',
      koraci: [
        'U dnevniku je 40 pozicija, od kojih je 22 imalo dobitak, a 18 gubitak u nekom trenutku.',
        'Od 22 dobitne zatvoreno je 16 ranije od plana, a od 18 gubitnih samo 5 je zatvoreno na planiranom stopu, dok je 13 držano duže.',
        'PGR je oko 0,73, a PLR oko 0,28, pa je razlika 0,45 jasan znak efekta dispozicije.',
        'Prosečan dobitak je zbog toga manji od planiranog, a prosečan gubitak veći, pa je očekivanje strategije lošije nego u testu.'
      ],
      zakljucak: 'Dnevnik pretvara osećaj u merljive podatke i pokazuje gde se izvršenje razlikuje od plana.'
    }
  },
  'p6-automat': {
    teorija: [
      'Da bi računar mogao da izvrši strategiju, ona mora biti zapisana kao konačni automat, odnosno kao skup stanja i pravila prelaza između njih. Najjednostavnija strategija ima tri stanja, bez pozicije, u kupovini i u prodaji, a pravila prelaza određuju kada se otvara i zatvara pozicija.',
      'Ovakav zapis primorava autora da precizira sve što se u usmenom opisu podrazumeva. Mora biti jasno šta se dešava kada se signal pojavi dok je pozicija već otvorena, da li se u istom baru može izaći i ponovo ući i šta se dešava kada su i cilj i stop dostignuti u istom baru. Svaka nejasnoća u ovim pravilima kasnije se pojavljuje kao razlika između testa i stvarnog trgovanja.'
    ],
    formule: [
      ['Stanja', 'S ∈ {RAVNO, KUPOVINA, PRODAJA}'],
      ['Prelaz pri ulazu', 'RAVNO → KUPOVINA ako Open₀ ≥ Open₁ + d · pip'],
      ['Prelaz pri izlazu', 'KUPOVINA → RAVNO ako Bid ≥ ulaz + TP ili Bid ≤ ulaz − SL']
    ],
    primer: {
      naslov: 'Još jedan primer: prolaz kroz pet barova',
      uvod: 'Prag d = 5 pipsa, TP = 20 i SL = 15 pipsa, a strategija je bez pozicije.',
      koraci: [
        'Bar 1 se otvara 7 pipsa iznad otvaranja prethodnog bara, pa automat prelazi u stanje KUPOVINA.',
        'Barovi 2 i 3 ne dostižu ni cilj ni stop, pa stanje ostaje isto, a novi signali se ignorišu.',
        'U baru 4 cena dostiže ulaz + 20, pa se pozicija zatvara sa dobitkom i automat se vraća u stanje RAVNO.',
        'Bar 5 nema signal, pa automat ostaje u stanju RAVNO.'
      ],
      zakljucak: 'Kada je strategija zapisana kao automat, svaki bar ima jednoznačan ishod, pa se rezultat može ponoviti i proveriti.'
    },
    citanje: [
      'Dijagram stanja pokazuje u kom stanju je automat na trenutnom baru i koji je prelaz poslednji aktiviran.',
      'Na grafikonu su ulazi i izlazi označeni strelicama, pa možete proveriti da je svaki prelaz posledica tačno jednog pravila.',
      'Brojači pokazuju broj zatvorenih naloga, zbir u pipsima, uspešnost i profitni faktor. Profitni faktor iznad 1 znači da su dobici veći od gubitaka.',
      'Povećajte spred i uporedite cenu ulaza, pogađanje nivoa za izlaz i broj naloga. Kod strategije sa fiksnim TP i SL promena spreda može promeniti i to da li je nalog zatvoren.',
      'Promenite odnos TP i SL i pratite kako se menjaju uspešnost i profitni faktor. Veći TP smanjuje uspešnost, ali može povećati profitni faktor.'
    ]
  },
  'p6-testiranje': {
    teorija: [
      'Rezultat backtesta zavisi ne samo od pravila, već i od pretpostavki o izvršenju. Kada se u istom baru dostignu i cilj i stop, iz podataka na nivou bara ne možemo znati šta se desilo prvo, pa optimistična pretpostavka da je prvi dostignut cilj sistematski precenjuje rezultat.',
      'Najteža greška je pogled u budućnost, kada se ulaz izvršava po ceni koja je postojala pre nego što je signal mogao biti poznat. Na primer, signal izračunat na zatvaranju bara izvršava se po otvaranju istog bara. Takva strategija u testu izgleda izuzetno, a u stvarnosti je neizvodljiva. Ispravan test koristi konzervativne pretpostavke, realan spred i proveru da se svaka odluka zasniva samo na podacima poznatim u tom trenutku.'
    ],
    formule: [
      ['Ulaz bez curenja', 'signal na zatvaranju bara t → ulaz na otvaranju bara t + 1'],
      ['Konzervativni redosled', 'ako H ≥ TP i L ≤ SL u istom baru → izlaz na SL'],
      ['Ukupni trošak spreda', 'trošak = broj naloga · spred · vrednost pipa']
    ],
    primer: {
      naslov: 'Još jedan primer: razlika u pretpostavkama',
      koraci: [
        'Strategija ima 120 naloga, a u 15 barova i cilj od 20 i stop od 20 pipsa dostignuti su u istom baru.',
        'Optimistično, tih 15 naloga daje +300 pipsa, a konzervativno −300 pipsa, pa je razlika 600 pipsa.',
        'Spred od 1,5 pipsa na 120 naloga košta još 180 pipsa.',
        'Ako je optimistični rezultat bio +500 pipsa, realni rezultat je 500 − 600 − 180 = −280 pipsa.'
      ],
      zakljucak: 'Pre nego što poverujete rezultatu, ponovite test sa najnepovoljnijim realnim pretpostavkama, jer ako strategija tada ne preživi, nema stvarnu prednost.'
    },
    citanje: [
      'Dve krive prikazuju kumulativni rezultat u pipsima za izabrane pretpostavke i za referentnu, optimističnu varijantu.',
      'Razmak između krivih je deo rezultata koji potiče iz pretpostavki, a ne iz pravila. Što je razmak veći, to je test manje pouzdan.',
      'Uključite grešku sa ulazom pre signala i uočite da kriva postaje gotovo prava linija naviše, što je tipičan znak curenja informacija.',
      'Uporedite ukupan trošak spreda sa ukupnim rezultatom. Ako je trošak blizu rezultata, mala promena uslova trgovanja briše prednost.'
    ]
  },
  'termin-4': {
    teorija: [
      'Hipoteza o oporavku posle pada pretpostavlja da tržište preterano reaguje na loše vesti, pa posle većeg pada sledi delimični povratak. Da bi se hipoteza mogla testirati, mora se pretvoriti u pravilo sa unapred zadatim pragom, na primer pad veći od 2%, i jasno definisanim ishodom, na primer prinos naredne sesije.',
      'Rezultat se poredi sa prosekom svih sesija, jer pozitivan prosek posle signala ne znači ništa ako je i prosek svih sesija jednako pozitivan. Pri tome treba voditi računa o broju slučajeva, jer veći prag daje izraženiji efekat, ali na manjem uzorku.'
    ],
    formule: [
      ['Signal', 'signalₜ = 1 ako rₜ < −prag'],
      ['Ishod', 'r̄ posle signala = prosek(rₜ₊₁ | signalₜ = 1)'],
      ['Razlika', 'Δ = r̄ posle signala − r̄ sve sesije']
    ],
    primer: {
      naslov: 'Još jedan primer: tumačenje rezultata',
      koraci: [
        'Na 1.000 sesija signal sa pragom od 2% pojavio se 48 puta.',
        'Prosečan prinos naredne sesije posle signala je 0,35%, a prosek svih sesija 0,05%.',
        'Ako je standardna devijacija 48 ishoda posle signala 1,5% i ishodi su približno nezavisni, standardna greška njihove sredine je 1,5/√48 ≈ 0,22 procentna poena.',
        'Razlika od 0,30 procentnih poena manja je od dve takve standardne greške. To je gruba provera uz osnovu tretiranu kao fiksnu. Za formalni test razlike treba uvažiti da se uzorci preklapaju.'
      ]
    },
    citanje: [
      'Tabela prikazuje signal i ishod u odvojenim kolonama, jer se signal zna na zatvaranju, a ishod tek posle naredne sesije. Prosečan ishod posle signala uporedite sa prosekom svih sesija.',
      'Povećajte prag i pratite da se broj signala brzo smanjuje, pa razlika postaje manje pouzdana. Uključite trošak i proverite koliko prosečnog ishoda ostaje posle ulaska i izlaska.',
      'Ako je procenjena prednost mala u odnosu na njenu nesigurnost, uzorak ne pruža dovoljno dokaza da je prinos posle signala veći.'
    ]
  },
  '2-5/c3': {
    teorija: [
      'Strategije se mogu zasnivati na stanju, kada je pozicija otvorena dokle god važi uslov, na primer dok je MACD iznad signalne linije, ili na događaju, kada se ulaz i izlaz definišu zasebno, na primer ulaz kada RSI padne ispod 30, a izlaz kada pređe 50. Strategije zasnovane na stanju prirodno prate trend, dok strategije sa odvojenim ulazom i izlazom češće služe za povratak ka proseku.',
      'Svaka strategija se poredi sa jednostavnom alternativom, najčešće sa kupi i drži pristupom. Strategija ima smisla samo ako postiže bolji prinos uz isti rizik ili isti prinos uz manji rizik, pa se pored ukupnog prinosa prate i najveći pad od vrha i vreme provedeno u poziciji.'
    ],
    formule: [
      ['Prinos strategije', 'r_strat,ₜ = pozicijaₜ₋₁ · rₜ', 'pozicija se određuje na kraju prethodnog dana'],
      ['Kapital', 'Vₜ = Vₜ₋₁ · (1 + r_strat,ₜ)'],
      ['Pad od vrha', 'DDₜ = Vₜ / maxₛ≤ₜ Vₛ − 1'],
      ['Izloženost', 'udeo dana sa otvorenom pozicijom']
    ],
    primer: {
      naslov: 'Još jedan primer: strategija protiv kupi i drži',
      koraci: [
        'Kupi i drži u periodu donosi 24% uz najveći pad od 18%.',
        'MACD strategija donosi 15% uz najveći pad od 8% i izloženost od 55%.',
        'Odnos prinosa i najvećeg pada je 1,33 za kupi i drži i 1,88 za strategiju.',
        'Strategija ima manji prinos, ali bolji prinos po jedinici rizika, a ostatak vremena kapital je slobodan za druga ulaganja.'
      ],
      zakljucak: 'Poređenje samo po ukupnom prinosu je nepotpuno, jer zanemaruje rizik i vreme u kome je kapital izložen tržištu.'
    },
    citanje: [
      'Gornji grafikon prikazuje kapital strategije i kupi i drži, a donji razliku između njih, pa odmah vidite u kojim periodima strategija dodaje ili oduzima vrednost.',
      'Pređite mišem preko grafikona i uporedite vrednosti u trenucima najvećeg pada, jer tu se najbolje vidi da li strategija štiti kapital.',
      'Zamrznite parametre pre otkrivanja test perioda i uporedite rezultat na testu sa rezultatom na periodu na kome ste birali parametre.'
    ]
  },
  'termin-11': {
    teorija: [
      'Kada se poredi više strategija na istim podacima, završni kapital nije dovoljan kriterijum, jer dve strategije mogu stići do istog iznosa vrlo različitim putevima. Strategija sa dubokim padom od 40% zahteva oporavak od 67% samo da bi se vratila na prethodni vrh, pa je psihološki i finansijski znatno teža za održavanje.',
      'Dodavanje filtera, na primer trend filtera uz RSI pravilo, obično smanjuje broj naloga i najveći pad, ali može smanjiti i prinos. Troškovi trgovanja najviše pogađaju strategije sa velikim brojem naloga, pa se svaka promena pravila procenjuje uz realne troškove.'
    ],
    formule: [
      ['Potreban oporavak', 'oporavak = 1 / (1 − pad) − 1'],
      ['Neto prinos', 'r_neto = r_bruto − broj naloga · trošak'],
      ['Odnos prinosa i pada', 'Calmar ≈ godišnji prinos / |najveći pad|']
    ],
    primer: {
      naslov: 'Još jedan primer: isti cilj, različit put',
      koraci: [
        'Strategija A završava sa +30% uz najveći pad od 10% i 20 naloga.',
        'Strategija B završava sa +30% uz najveći pad od 35% i 140 naloga.',
        'Uz trošak od 0,1% po nalogu, neto prinos A je oko 28%, a B oko 16%.',
        'Pad od 35% zahteva oporavak od 54%, pa je B rizičnija i skuplja, iako je bruto rezultat isti.'
      ]
    },
    citanje: [
      'Krive kapitala prikazuju put svake strategije, a tabela završni rezultat, najveći pad i broj naloga.',
      'Uporedite strategije po odnosu prinosa i najvećeg pada, a ne samo po završnoj vrednosti.',
      'Uključite troškove i pratite koja strategija gubi najviše, jer to je obično ona sa najviše naloga.'
    ]
  },
  'p11-merila': {
    teorija: [
      'Merila performansi opisuju različite aspekte rezultata. Neto profit pokazuje koliko je strategija zaradila, profitni faktor koliko dobitaka dolazi na jedan dinar gubitaka, uspešnost koliki je udeo dobitnih naloga, a maksimalni pad od vrha koliki je najveći privremeni gubitak koji je investitor morao da podnese.',
      'Merila treba čitati zajedno. Visoka uspešnost uz male dobitke i retke velike gubitke može dati negativno očekivanje, dok niska uspešnost uz velike dobitke može biti vrlo profitabilna. Maksimalni pad zavisi od redosleda naloga, pa ista lista rezultata, poređana drugačije, može dati sasvim drugačiji pad, što pokazuje da je i on slučajna veličina.'
    ],
    formule: [
      ['Neto profit', 'NP = bruto dobit − bruto gubitak'],
      ['Maksimalni pad', 'MDD = maxₜ (vrhₜ − Vₜ)'],
      ['Faktor oporavka', 'RF = NP / MDD']
    ],
    primer: {
      naslov: 'Još jedan primer: visoka uspešnost, loš rezultat',
      koraci: [
        'Strategija ima uspešnost 80%, prosečan dobitak 50 USD i prosečan gubitak 250 USD.',
        'Očekivanje je 0,8 · 50 − 0,2 · 250 = 40 − 50 = −10 USD po nalogu.',
        'Profitni faktor je (0,8 · 50)/(0,2 · 250) = 0,8, pa je manji od 1.',
        'Da bi očekivanje bilo pozitivno, uspešnost bi morala biti iznad 250/300 ≈ 83,3%.'
      ],
      zakljucak: 'Uspešnost bez odnosa prosečnog dobitka i gubitka ne govori ništa o profitabilnosti.'
    },
    citanje: [
      'Kriva stanja računa prikazuje kapital posle svakog naloga, a donji grafikon pad od prethodnog vrha u procentima.',
      'Maksimalni pad je najdublja tačka donjeg grafikona, a „Max − min stanja (naivno)“ daje gornju granicu apsolutnog pada, ali zanemaruje redosled vrhova i dna.',
      'Promenite samo seme redosleda i uočite da neto profit i profitni faktor ostaju isti, a maksimalni pad i najduži niz gubitaka se menjaju.',
      'Uporedite očekivanje po nalogu sa neto profitom podeljenim brojem naloga. Razlika može poticati od zaokruživanja broja dobitnih naloga i od toga što prosečni ostvareni dobici i gubici u generisanom uzorku odstupaju od zadatih.'
    ]
  },
  'p12-trenddoji': {
    teorija: [
      'Strategija „Trend i doji“ kombinuje meru trenda i signal neodlučnosti. Pokretni prosek nad cenama otvaranja pokazuje da li je cena u poslednjih pet barova padala ili rasla, a doji posle takvog kretanja tumači se kao znak iscrpljenosti i mogućeg zaokreta. Zato strategija kupuje kada je prosek opadao i pojavi se doji, a prodaje kada je prosek rastao. Svaki deo strategije ima parametar, period proseka, toleranciju za doji, cilj i stop, pa je strategija pogodna za učenje postupka optimizacije.',
      'Podaci se dele na optimizacioni period, na kome se biraju parametri, i test period, na kome se izabrani parametri proveravaju bez ikakve izmene. Slabiji rezultat na testu može biti posledica preprilagođavanja, promene tržišnog režima ili slučajne varijacije. Da biste ih bolje razdvojili, uporedite izbor sa jednostavnim reperom na više kasnijih perioda.'
    ],
    formule: [
      ['Degradacija', 'degradacija = 1 − rezultat_test / rezultat_opt']
    ],
    primer: {
      naslov: 'Još jedan primer: optimizacija i test',
      koraci: [
        'Na optimizacionom periodu najbolja kombinacija daje 820 pipsa uz profitni faktor 1,9.',
        'Na test periodu iste dužine isti parametri daju 210 pipsa uz profitni faktor 1,2.',
        'Degradacija iznosi 1 − 210/820 ≈ 74%.',
        'Strategija je i dalje pozitivna, ali je očekivanje mnogo skromnije, pa realna procena treba da se zasniva na testu.'
      ]
    },
    citanje: [
      'Grafikon prikazuje kumulativni rezultat u pipsima, a osenčeni deo je optimizacioni period. Cena je u pozadini skalirana radi orijentacije.',
      'Tabela poredi optimizacioni i test period po broju naloga, profitu, profitnom faktoru, uspešnosti i padu.',
      'Pomerajte kraj optimizacionog perioda i pratite koliko se menja rezultat na testu. Ako je jako osetljiv, strategija nije stabilna.',
      'Promenite period proseka za nekoliko jedinica. Robusna strategija daje sličan rezultat za susedne vrednosti parametara.'
    ]
  },
  'termin-12': {
    teorija: [
      'Pretraga po mreži isprobava sve kombinacije parametara iz zadatog skupa i bira najbolju prema izabranom kriterijumu. Što je mreža gušća, veća je verovatnoća da će najbolji rezultat biti posledica slučajnosti, jer se među mnogo kombinacija uvek nađe neka koja se dobro uklopila u šum.',
      'Zato se izbor uvek proverava na izdvojenom periodu koji nije korišćen pri pretrazi. Izdvojeni period omogućava nezavisnu proveru istorijskog učinka, pod uslovom da rezultati testa nisu uticali na izbor. Razliku između treninga i testa posmatrajte zajedno sa promenom tržišnih uslova i učinkom repera.'
    ],
    formule: [
      ['Broj kombinacija', 'K = Π kᵢ', 'kᵢ je broj vrednosti i-tog parametra'],
      ['Izbor', 'θ* = argmax_θ kriterijum(θ, trening)'],
      ['Pošten test', 'rezultat = kriterijum(θ*, test)'],
      ['Šarpov koeficijent', 'SR = r̄ / s · √252', 'dnevni prinosi posle troškova, bezrizična stopa 0']
    ],
    primer: {
      naslov: 'Još jedan primer: koliko kombinacija je previše',
      koraci: [
        'Prozor Bollinger traka ima 4 vrednosti (10, 15, 20, 30), a koeficijent k takođe 4, pa mreža ima 16 kombinacija.',
        'Ako nijedna kombinacija nema stvarnu prednost, očekivani maksimum od 16 slučajnih rezultata je oko 1,8 standardnih devijacija iznad proseka, a kod mreže od 100 kombinacija čak oko 2,5.',
        'Najbolja kombinacija će zato izgledati ubedljivo, iako je očekivani rezultat na testu jednak nuli.',
        'Ako je rezultat izabrane kombinacije na testu blizu proseka mreže, u tom periodu ne vidimo jasnu prednost odabira. Ponovni izbor prema toj mreži bio bi novo podešavanje, a za njegovu proveru bio bi potreban novi period.'
      ]
    },
    citanje: [
      'Mreža prikazuje Šarpov koeficijent svake kombinacije prozora i širine traka na treningu, a označena je izabrana kombinacija.',
      'Uporedite rezultat izabrane kombinacije na testu sa njenim rezultatom na pretrazi i sa prosekom svih kombinacija.',
      'Ako su susedne kombinacije znatno lošije od izabrane, izbor je verovatno slučajan vrh.'
    ]
  },
  'v10-optimizacija2d': {
    teorija: [
      'Kada se optimizuju dva parametra, rezultati se mogu prikazati kao toplotna mapa, u kojoj svaka ćelija predstavlja jednu kombinaciju, a boja kriterijum. Mapa omogućava da se vidi ne samo najbolja tačka, već i oblik celog prostora rezultata.',
      'Robusna oblast je široka zona u kojoj su rezultati dobri i slični, dok je izolovani vrh pojedinačna ćelija okružena lošim rezultatima. Izolovani vrh je najčešće posledica šuma, pa je bolje izabrati središte robusne oblasti, čak i kada ono ima nešto slabiji rezultat od apsolutnog maksimuma. Prosek susednih ćelija je jednostavna mera robusnosti.'
    ],
    formule: [
      ['Robusni izbor', 'θ* = argmax R̄ᵢⱼ'],
      ['Višekriterijumski izbor', 'PF ≥ prag i broj naloga ≥ minimum']
    ],
    primer: {
      naslov: 'Još jedan primer: vrh ili plato',
      koraci: [
        'Ćelija (SMA 14, tolerancija 2) daje 900 pipsa, a njenih osam suseda u proseku 150 pipsa.',
        'Ćelija (SMA 30, tolerancija 4) daje 620 pipsa, a susedi u proseku 560 pipsa.',
        'Prosek 3×3 susedstva je oko 233 za prvu i oko 567 za drugu ćeliju.',
        'Druga ćelija je bolji izbor, jer će mala promena tržišnih uslova verovatnije zadržati rezultat u okviru platoa.'
      ],
      zakljucak: 'Pri optimizaciji ne tražite najviši vrh, već najširi plato.'
    },
    citanje: [
      'Svaka ćelija mape je jedna kombinacija perioda proseka i tolerancije, a boja pokazuje vrednost izabranog kriterijuma.',
      'Pređite mišem preko ćelija i uporedite profit izabrane kombinacije sa „Prosekom profita 3×3 suseda“.',
      'Promenite kriterijum na profitni faktor ili broj naloga i uočite da se najbolja ćelija pomera, jer različiti kriterijumi nagrađuju različite osobine.',
      'Potražite oblasti sa malim brojem naloga, jer visok profitni faktor na desetak naloga nije pouzdan.'
    ]
  },
  '2-4/c3': {
    teorija: [
      'Ponovljivost znači da drugi istraživač, sa istim podacima i istim kodom, dobija isti rezultat. Za to je potrebno zabeležiti izvor i verziju podataka, sve parametre, pretpostavke o izvršenju i troškovima, period optimizacije i testa, kao i seme generatora slučajnih brojeva.',
      'Dokumentacija treba da zabeleži i sve isprobane varijante, a ne samo konačnu. Broj isprobanih strategija direktno utiče na to koliko je verovatno da je najbolji rezultat slučajan, pa izveštaj koji prikazuje samo pobedničku varijantu daje pristrasnu sliku.'
    ],
    formule: [
      ['Kontrolni zbir podataka', 'hash(podaci) beleži se uz rezultat'],
      ['Korekcija za broj pokušaja', 'α_pojedinačno ≈ α / K', 'Bonferonijeva korekcija za K varijanti']
    ],
    primer: {
      naslov: 'Još jedan primer: zapis jednog testa',
      koraci: [
        'Podaci: EUR/USD, satni barovi, izvor i datum preuzimanja, kontrolni zbir datoteke.',
        'Pravilo: SMA(20) nad otvaranjem, doji tolerancija 2 pipsa, TP 30, SL 20, spred 1,5 pipsa.',
        'Periodi: optimizacija 2019-2022, test 2023-2024, bez ikakve izmene parametara posle otvaranja testa.',
        'Isprobano: 64 kombinacije, izabrana po kriterijumu proseka susedstva, uz rezultate svih 64 u prilogu.'
      ]
    }
  },
  '3-2/c1': {
    teorija: [
      'Odnos nagrade i rizika poredi potencijalni dobitak do cilja sa potencijalnim gubitkom do zaštitnog naloga. Sam po sebi on ne govori da li je strategija dobra, jer mora biti povezan sa verovatnoćom uspeha. Odnos 3 prema 1 uz uspešnost od 20% daje negativno očekivanje, dok odnos 1 prema 1 uz uspešnost od 60% daje pozitivno.',
      'Očekivana vrednost objedinjuje obe veličine i troškove. Prag uspešnosti je najmanja stopa dobitnih ishoda pri kojoj je očekivanje jednako nuli, pa ga treba uporediti sa realno procenjenom uspešnošću iz testa. Troškovi podižu prag, pa strategije sa malim ciljevima posebno osetljivo reaguju na spred i proviziju.'
    ],
    formule: [
      ['Očekivana vrednost', 'E = p · G − (1 − p) · L − c'],
      ['Prag uspešnosti', 'p* = (L + c) / (G + L)'],
      ['Odnos nagrade i rizika', 'R = G / L']
    ],
    primer: {
      naslov: 'Još jedan primer: uticaj troška',
      uvod: 'Dobitak iznosi 7,50, gubitak 3, a trošak po akciji 0,30.',
      koraci: [
        'Prag uspešnosti je (3 + 0,30)/(7,50 + 3) ≈ 31,4%.',
        'Pri uspešnosti od 40% očekivanje je 0,4 · 7,50 − 0,6 · 3 − 0,30 = 0,90.',
        'Ako trošak poraste na 1, prag raste na 4/10,5 ≈ 38,1%, a očekivanje pada na 0,20.',
        'Strategija sa uspešnošću od 35% bila bi profitabilna uz trošak od 0,30, a gubitna uz trošak od 1.'
      ],
      zakljucak: 'Razlika između realne uspešnosti i praga je stvarna marža sigurnosti strategije.'
    },
    citanje: [
      'Očekivani rezultat je prosečan dobitak ili gubitak po akciji ako se ista odluka ponavlja mnogo puta.',
      'Prag uspešnosti ne zavisi od stope dobitnih ishoda, već samo od dobitka, gubitka i troška.',
      'Pomerite stopu dobitnih ishoda tačno na prag i proverite da je očekivani rezultat jednak nuli.',
      'Povećajte trošak i uočite da prag raste, pa strategija mora biti uspešnija da bi ostala profitabilna.'
    ]
  },
  '3-2/c2': {
    teorija: [
      'Veličina pozicije određuje koliki deo kapitala je izložen riziku jedne odluke. Uobičajeno pravilo fiksnog rizika ograničava gubitak do zaštitnog naloga na mali procenat kapitala, na primer 1%, pa niz od deset uzastopnih gubitaka smanjuje kapital za oko 10%, a ne za polovinu.',
      'Zaštitni nalog ne garantuje da će gubitak biti ograničen, jer pri jazu cene ili naglom padu likvidnosti nalog može biti izvršen znatno lošije. Zato se uz planirani rizik računa i gubitak u stresnom scenariju, na primer pri jazu jednakom nekoliko dnevnih raspona, i proverava da li je i taj gubitak prihvatljiv.'
    ],
    formule: [
      ['Količina', 'Q = (kapital · rizik %) / (ulaz − stop)'],
      ['Gubitak u stresu', 'gubitak_stres = Q · (ulaz − cena posle jaza)'],
      ['Kapital posle n gubitaka', 'Vₙ = V₀ · (1 − rizik %)ⁿ']
    ],
    primer: {
      naslov: 'Još jedan primer: planirani i stvarni gubitak',
      uvod: 'Kapital je 2.000.000 dinara, rizik 1%, ulaz 800 i stop 760 dinara.',
      koraci: [
        'Količina je 20.000 / 40 = 500 akcija.',
        'Ako se stop izvrši po 760, gubitak je 20.000 dinara, odnosno 1%.',
        'Ako posle loše vesti akcija otvori na 680, gubitak je 500 · 120 = 60.000 dinara, odnosno 3%.',
        'Ako je najveći prihvatljiv gubitak u stresu 2%, pozicija mora biti manja, na primer 330 akcija.'
      ],
      zakljucak: 'Veličina pozicije se određuje prema najgorem realnom scenariju, a ne samo prema rastojanju do stopa.'
    }
  },
  '3-3/c4': {
    teorija: [
      'Završni slučaj povezuje fundamentalnu analizu, tehničku analizu i upravljanje rizikom u jednu odluku. Fundamentalna analiza odgovara na pitanje da li je kompanija kvalitetna i kolika je njena vrednost, tehnička analiza na pitanje kada je povoljan trenutak za ulaz, a upravljanje rizikom na pitanje koliko uložiti i kada priznati da je procena bila pogrešna.',
      'Odluka je dobra ako je doneta na osnovu informacija dostupnih u trenutku odluke, sa jasno zapisanim pretpostavkama i planom izlaza. Ishod, koji zavisi i od slučajnosti, procenjuje se odvojeno, pa se kroz više odluka meri da li proces daje pozitivno očekivanje.'
    ],
    formule: [
      ['Margina sigurnosti', 'MS = (procenjena vrednost − cena) / procenjena vrednost'],
      ['Odnos nagrade i rizika', 'R = (cilj − ulaz) / (ulaz − stop)'],
      ['Veličina pozicije', 'Q = kapital · rizik % / (ulaz − stop)']
    ],
    primer: {
      naslov: 'Još jedan primer: odluka u tri koraka',
      koraci: [
        'Procenjena vrednost akcije na osnovu FCF-a je 120, a cena 95, pa je margina sigurnosti oko 21%.',
        'Cena je na podršci kod 93, a RSI pokazuje bikovsku divergenciju, pa je ulaz po 95 sa stopom na 89 tehnički opravdan.',
        'Cilj od 115 daje odnos nagrade i rizika (115 − 95)/(95 − 89) ≈ 3,3.',
        'Uz kapital od 1.000.000 i rizik od 1%, količina je 10.000 / 6 ≈ 1.666 akcija.'
      ],
      zakljucak: 'Svaki korak odluke ima zapisan argument, pa se posle ishoda može utvrditi koji deo procene je bio dobar, a koji nije.'
    }
  },
  'p13-dokumentacija': {
    teorija: [
      'Dokumentacija strategije služi da bi se rad mogao proveriti, ponoviti i kritički oceniti. Struktura seminarskog rada obično prati tok istraživanja, od opisa problema i hipoteze, preko podataka i pretprocesiranja, opisa strategije i postupka testiranja, do rezultata, diskusije i ograničenja.',
      'Najvažnije je jasno razdvojiti šta je određeno pre gledanja rezultata, a šta posle. Parametri izabrani na optimizacionom periodu, pravila izvršenja i kriterijum izbora moraju biti navedeni pre prikaza rezultata na testu, a ograničenja, kao što su kratak period, mali broj naloga ili pretpostavke o troškovima, treba otvoreno navesti, jer upravo ona određuju koliko se zaključcima može verovati.'
    ],
    primer: {
      naslov: 'Još jedan primer: struktura rada',
      koraci: [
        'Uvod: problem, hipoteza i doprinos rada.',
        'Podaci: instrument, period, izvor, učestalost i postupak pretprocesiranja.',
        'Metod: pravila strategije, parametri, pretpostavke o izvršenju i troškovima, podela na optimizaciju i test.',
        'Rezultati: merila performansi na oba perioda, krive kapitala i analiza osetljivosti.',
        'Diskusija i ograničenja: tumačenje rezultata, rizici i predlozi za dalji rad.'
      ]
    },
    citanje: [
      'Lista prikazuje obavezne delove rada sa kratkim opisom, a polja ispod popunjavaju šablon koji možete kopirati i nastaviti u svom dokumentu.',
      'Proverite da li su optimizacioni i test period jasno razdvojeni i da se ne preklapaju.',
      'Parametri treba da budu zapisani kao raspon i korak, kako bi čitalac znao koliko je kombinacija ispitano.'
    ]
  }
});
