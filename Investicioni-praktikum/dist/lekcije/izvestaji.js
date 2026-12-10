/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
  '1-1/c2': {
    teorija: [
      'Neto dobit se računa po načelu nastanka poslovnog događaja, pa prihod ulazi u bilans uspeha kada je roba isporučena, bez obzira na to da li je kupac platio. Operativni novčani tok (eng. Cash Flow from Operations, CFO) pokazuje koliko je gotovine zaista ušlo iz poslovanja, pa se do njega dolazi tako što se neto dobit koriguje za nenovčane stavke, kao što je amortizacija, i za promene radnog kapitala.',
      'Rast potraživanja i zaliha vezuje gotovinu, pa smanjuje CFO, dok rast obaveza prema dobavljačima privremeno oslobađa gotovinu. Kada kompanija dugo prijavljuje rastuću dobit, a CFO zaostaje, to je znak da se dobit ne pretvara u novac, što je jedno od najvažnijih upozorenja u analizi finansijskih izveštaja.'
    ],
    formule: [
      ['Operativni novčani tok', 'CFO = neto dobit + amortizacija − Δ potraživanja − Δ zalihe + Δ obaveze'],
      ['Slobodni novčani tok', 'FCF = CFO − gotovinski CapEx'],
      ['Promena gotovine', 'Δ gotovina = CFO + CFI + CFF'],
      ['Odnos konverzije', 'CFO / neto dobit', 'dugoročno bi trebalo da bude blizu ili iznad 1']
    ],
    primer: {
      naslov: 'Dobit bez novca',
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
      'U kalkulatoru iznad smanjite naplatu od kupaca i proverite pri kom nivou CFO prelazi u negativnu zonu iako neto dobit ostaje pozitivna.',
      'Povećajte CapEx i uočite da se menjaju samo FCF i završna gotovina, dok CFO ostaje isti, jer CapEx pripada investicionim aktivnostima.'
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
      naslov: 'FCF prinos',
      uvod: 'Kompanija ima tržišnu kapitalizaciju od 2 milijarde evra, CFO od 180 miliona i CapEx od 60 miliona.',
      koraci: [
        'FCF iznosi 180 − 60 = 120 miliona evra.',
        'FCF prinos je 120 / 2 000 = 6%.',
        'Ako je amortizacija 90 miliona, odnos CapEx / amortizacija iznosi 0.67, pa kompanija ulaže manje nego što se imovina troši.',
        'Održivi FCF, sa CapEx-om jednakim amortizaciji, iznosio bi 180 − 90 = 90 miliona, pa održivi FCF prinos iznosi 4.5%.'
      ],
      zakljucak: 'Visok FCF koji se postiže smanjivanjem ulaganja nije održiv, pa ga pre vrednovanja korigujte za realan trošak održavanja.'
    },
    citanje: [
      'Stubovi upoređuju neto dobit i FCF u dve godine, a tačne iznose očitavate kada pređete mišem preko njih.',
      'Kada je FCF veći od neto dobiti, kompanija pretvara dobit u gotovinu bolje nego što računovodstveni rezultat sugeriše.',
      'Pratite i smer promene. Neto dobit u primeru blago pada, dok FCF raste, pa dve mere mogu dati suprotne poruke o istoj godini.'
    ]
  },
  '1-1/c4': {
    teorija: [
      'Rast gotovine u bilansu stanja ne znači sam po sebi da je poslovanje uspešno, jer gotovina može da raste i zbog novog kredita ili emisije akcija. Zato se izveštaj o novčanim tokovima čita po delovima, a pitanje ko je finansirao rast svodi se na poređenje operativnog i slobodnog novčanog toka sa finansijskim tokovima.',
      'Kada kompanija ima negativan FCF, a gotovina ipak raste, razliku je morao da pokrije neko spolja, banka ili akcionari. Takav model je održiv samo dok su ulaganja isplativa i dok je finansiranje dostupno, pa analitičar proverava da li rast prihoda prati rast CFO-a i kako se kreće neto dug.'
    ],
    formule: [
      ['Promena gotovine', 'Δ gotovina = FCF + neto zaduživanje + emisija − dividende'],
      ['Neto dug', 'neto dug = finansijske obaveze − gotovina'],
      ['Pokriće duga', 'neto dug / EBITDA']
    ],
    primer: {
      naslov: 'Gotovina bez kredita',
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
      naslov: 'Dve kompanije u istoj grani',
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
      'Promenite samo stopu rasta i pratite PEG. Isti Forward P/E može biti jeftin ili skup u zavisnosti od pretpostavljenog rasta.'
    ]
  },
  '1-2/c3': {
    teorija: [
      'ROE meri koliko neto dobiti kompanija ostvaruje na kapital akcionara, ali se može veštački povećati zaduživanjem, jer manji kapital uz istu dobit daje viši ROE. Zato se uz ROE prati i ROIC, koji meri prinos na ukupan uloženi kapital, sopstveni i pozajmljeni, nezavisno od načina finansiranja.',
      'Kompanija stvara vrednost samo kada je ROIC veći od prosečne cene kapitala (eng. Weighted Average Cost of Capital, WACC), odnosno kada zarađuje više nego što koštaju izvori finansiranja. Rast kompanije sa ROIC-om ispod WACC-a uništava vrednost, jer svaki novi uloženi dinar donosi manje nego što košta.'
    ],
    formule: [
      ['ROE', 'ROE = neto dobit / prosečan kapital'],
      ['DuPont', 'ROE = (dobit / prihodi) · (prihodi / imovina) · (imovina / kapital)'],
      ['ROIC', 'ROIC = NOPAT / uloženi kapital', 'NOPAT = EBIT · (1 − t)'],
      ['WACC', 'WACC = E/V · rₑ + D/V · r_d · (1 − t)'],
      ['Ekonomska dodata vrednost', 'EVA = (ROIC − WACC) · uloženi kapital']
    ],
    primer: {
      naslov: 'Rast koji uništava vrednost',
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
      naslov: 'DSO kroz dve godine',
      koraci: [
        'Prethodne godine prihodi su 300, a završna potraživanja 45. Pošto nemamo kreditnu prodaju ni prosečna potraživanja, koristimo približnu meru naplate 45/300 · 365 ≈ 55 dana.',
        'Ove godine prihodi su 330 (rast 10%), a potraživanja 75 (rast 67%), pa ista približna mera iznosi 75/330 · 365 ≈ 83 dana.',
        'Indeks potraživanja iznosi (75/330)/(45/300) ≈ 1.52.',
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
      naslov: 'Koliki pad je već u ceni',
      uvod: 'Akcija vredi 50, očekivani slobodni novčani tok vlasnicima kapitala (eng. Free Cash Flow to Equity, FCFE) po akciji naredne godine iznosi 6, a zahtevani prinos na akciju 10%.',
      koraci: [
        'P/FCF iznosi oko 8.3, što izgleda vrlo jeftino.',
        'Implicirani rast je g = 10% − 6/50 = −2%, što je trajni pad FCFE-a od 2% godišnje koji opravdava cenu od 50 uz pretpostavke modela.',
        'Ako je kompanija u grani koja nestaje, pa FCFE po pretpostavci opada 8% godišnje, vrednost je 6/(0.10 + 0.08) ≈ 33.',
        'Akcija koja izgleda jeftino po ceni od 50 je u tom scenariju precenjena za oko 50%.'
      ],
      zakljucak: 'Pitanje nije da li je racio nizak, već da li tržište potcenjuje ili ispravno procenjuje budući pad.'
    }
  }
});
Object.assign(academicNotes, {
 '1-1/c2':[
  ['Ista prodaja kroz tri izveštaja','Prodaja na odloženo plaćanje istovremeno povećava prihod i potraživanja, dok kasnija naplata menja samo strukturu aktive i operativni novčani tok. U indirektnoj metodi rast potraživanja od 35 smanjuje CFO za 35 kada su ostale stavke nepromenjene. Pri poređenju različitih kompanija proverite i kako su klasifikovane kamate, zakupi i ostali novčani tokovi.'],
  ['Od slobodnog toka do vrednosti','Razlika CFO − gotovinski CapEx koristan je prvi korak u proceni slobodnog novčanog toka. Pri vrednovanju se slobodni novčani tok firme (eng. Free Cash Flow to the Firm, FCFF) diskontuje ponderisanim troškom kapitala, a slobodni novčani tok vlasnika kapitala troškom sopstvenog kapitala. Ključno je proveriti da trošak finansiranja nije obuhvaćen dva puta, jednom u novčanom toku, a drugi put u diskontnoj stopi.']
 ],
 '1-2/c1':[
  ['Analiza osetljivosti umesto jedne cene','Umesto jedne procene vrednosti napravite matricu za EPS od 3, 4 i 5 i P/E od 12, 15 i 18, pa ćete dobiti raspon od 36 do 90. Zatim navedite podatak koji najviše menja procenu zarade i podatak koji bi promenio opravdani multiplikator. Kada se kompanije razlikuju po zaduženosti i CapEx-u, uporedite i pokazatelj EV/EBITDA uz novčane tokove.']
 ],
 '1-1/c4':[
  ['Vremenska vrednost','Novčani tok od 110 koji stiže za godinu dana, uz diskontnu stopu od 10%, danas vredi 100. Isti princip objašnjava zašto kod obveznice sa fiksnim tokovima viša zahtevana stopa prinosa smanjuje zbir sadašnjih vrednosti, odnosno cenu obveznice.'],
  ['Radni kapital i kvalitet dobiti','Uporedite rast prihoda sa rastom potraživanja i zaliha, a zatim proverite dospelu naplatu i raspored dospeća duga. Kada je podatak dostupan, kreditna prodaja zajedno sa prosečnim potraživanjima omogućava približnu procenu trajanja naplate. Na kraju zabeležite da li rast gotovine objašnjava samo poslovanje ili i finansiranje.']
 ]
});
Object.assign(appliedNotes, {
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
 ]
});

/* Raspored po pojmovima */
Object.assign(raspored, {
  '1-1/c2': [
    ['Tri finansijska izveštaja', 'p2'],
    ['Neto dobit i operativni novčani tok', 'p3', 'f0 f3'],
    ['Indirektna metoda', 'p0', 'p4', 'f1 f2'],
    ['Primer od fakture do gotovine', 'n2', 'n0'],
    ['Kako proveriti izveštaj', 'p1', 'n1']
  ],
  '1-1/c3': [
    ['Slobodni novčani tok', 'p2', 'p0', 'f0 f1 f2'],
    ['Ulaganja u održavanje i u rast', 'p3', 'f3', 'p1']
  ],
  '1-1/c4': [
    ['Pitanje ko je finansirao rast', 'p3', 'p0', 'f0'],
    ['Studija slučaja', 'p1', 'n2'],
    ['Dug i njegovo pokriće', 'p4', 'f1 f2', 'n1'],
    ['Vreme objave i vrednost novca', 'p2', 'n0']
  ],
  '1-2/c1': [
    ['P/E i prinos zarade', 'p2', 'p0', 'f0 f3'],
    ['Forward P/E', 'p3', 'f1', '-p1'],
    ['PEG', 'f2', 'Pošto istu stopu rasta mogu imati kompanije sa vrlo različitim rizikom, potrebom za reinvestiranjem i trajanjem rasta, PEG je gruba prečica. Za rast EPS-a od 15% u imenilac se unosi 15, a uz rezultat se uvek navode horizont i verzija P/E.'],
    ['Osetljivost procene', 'n0', 'n1']
  ],
  '1-2/c3': [
    ['Prinos na kapital (ROE)', 'p0', 'f0 f1'],
    ['Prinos na uloženi kapital (ROIC)', 'p2', 'p1', 'f2'],
    ['Cena kapitala i stvaranje vrednosti', 'p3', 'f3 f4']
  ],
  '1-4/c1': [
    ['Kvalitet prihoda', 'p2', 'p0', 'f0 f2'],
    ['Zalihe', 'p3', 'f1'],
    ['Kapitalizacija rashoda', 'p1']
  ],
  '3-1/c2': [
    ['Šta je zamka vrednosti', 'p2', 'p0'],
    ['Da li je zarada održiva', 'p3', 'f0 f1 f2'],
    ['Plan pre odluke', 'p1']
  ]
});
