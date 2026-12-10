/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
const oblikBroja = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && ![12, 13, 14].includes(n % 100) ? b : c;
Object.assign(koraci, {
  'p7-anatomija': {
    theory: [
      "Japanska sveća sažima trgovanje u jednom periodu u **četiri cene**, otvaranje (O), maksimum (H), minimum (L) i zatvaranje (C). Iz tih brojeva se vidi ko je vodio period i koliko je ta prednost bila uverljiva. Zatvaranje iznad otvaranja znači da su kupci završili jači, a duga senka pokazuje da je cena otišla daleko i da je odatle vraćena.",
      "**Telo sveće** je razlika između zatvaranja i otvaranja, |C − O|. Ako je C veće od O, sveća je rastuća i crta se kao bela ili plava, a ako je manje, sveća je opadajuća i crta se kao crna ili crvena. Gornja senka je deo raspona iznad tela, H − max(O, C), a donja senka deo ispod tela, min(O, C) − L. Raspon H − L obuhvata celu sveću, pa telo i senke najlakše poredimo kao njegove delove.",
      "**Udeo tela u rasponu** govori koliko je jedna strana bila uverljiva. Kada telo zauzima veći deo raspona, cena je ceo period išla u jednom smeru. Kada je telo malo, a senke duge, cena je lutala i period se završio blizu mesta na kome je počeo. Sveća pri tome ne otkriva kojim redom su dostignuti maksimum i minimum, već samo gde su bili.",
      "**Doji** je sveća čije je zatvaranje praktično jednako otvaranju. Cene se na stvarnim podacima retko poklapaju do poslednje decimale, pa doji definišemo granicom i kažemo da je telo manje od zadatog dela raspona, na primer 5%. Vrstu dojija zatim određuju senke. Gravestone doji ima otvaranje i zatvaranje pri samom minimumu i dugu gornju senku, pa pokazuje da je rast tokom perioda odbijen. Dragonfly doji je njegov odraz, sa otvaranjem i zatvaranjem pri maksimumu i dugom donjom senkom. Long-legged doji ima duge senke na obe strane, a four-price doji nastaje kada su sve četiri cene iste.",
      "**Marubozu** je suprotnost dojiju, jer gotovo nema senki. Beli marubozu se otvara na minimumu i zatvara na maksimumu, a crni se otvara na maksimumu i zatvara na minimumu. U oba slučaja jedna strana je vodila od prvog do poslednjeg trenutka perioda.",
      "**Hammer** ima malo telo pri vrhu raspona i donju senku bar dva puta dužu od tela. Isti oblik dobija drugo ime u zavisnosti od toga šta mu je prethodilo. Posle pada to je hammer i pokazuje da su kupci odbranili niže cene, a posle rasta to je hanging man i upozorava da prodavci počinju da pritiskaju. Isti odnos važi za par inverted hammer i shooting star, koji imaju dugu gornju senku. Zato oblik nikada ne čitamo odvojeno od trenda koji mu je prethodio."
    ],
    formulas: [
      ['Raspon', 'R = H − L'],
      ['Telo', 'B = |C − O|'],
      ['Gornja i donja senka', 'U = H − max(O, C),  D = min(O, C) − L'],
      ['Doji uz granicu ε', 'B ≤ ε · R'],
      ['Oblik hammer sveće', 'D ≥ 2B  i  U je kratka']
    ],
    note: 'Long-legged doji bi se mogao definisati strogom jednakošću H − O = O − L, ali takva jednakost se na decimalnim cenama gotovo nikada ne ostvaruje. Zato sve definicije u kursu koriste granicu izraženu u pipsima ili u procentu raspona.',
    exampleIntro: [
      "Na satnom grafikonu EUR/USD jedna sveća ima O = 1.0850, H = 1.0890, L = 1.0848 i C = 1.0851. Granica za doji je 5% raspona."
    ],
    guided: [
      ['Izračunajte raspon.', 'H − L = 1.0890 − 1.0848 = 0.0042, odnosno 42 pipsa.'],
      ['Izračunajte telo i njegov udeo u rasponu.', '|C − O| = 1.0851 − 1.0850 = 1 pip, što je 1/42 ≈ 2.4% raspona.'],
      ['Izračunajte obe senke.', 'Gornja senka je H − C = 1.0890 − 1.0851 = 39 pipsa, a donja O − L = 1.0850 − 1.0848 = 2 pipsa.'],
      ['Proverite uslov za doji.', 'Telo od 2.4% raspona manje je od granice od 5%, pa je sveća doji.'],
      ['Odredite vrstu dojija prema senkama.', 'Gornja senka zauzima oko 93% raspona, a donja oko 5%, pa je ovo gravestone doji.'],
      ['Protumačite oblik u kontekstu.', 'Kupci su tokom sata podigli cenu za 39 pipsa, a prodavci su je do zatvaranja vratili na nivo otvaranja. Posle rasta to je upozorenje da je viša cena odbijena, dok posle pada ista sveća nosi mnogo manje informacija.']
    ],
    experiment: ['Počnite od dugmeta Hammer, a zatim podižite minimum L sve dok sveća ne prestane da bude hammer. Isto uradite sa granicom za doji i zapišite pri kojoj vrednosti sveća sa malim telom postaje doji.'],
    practice: [
      "Sveća opisuje odnos snaga u jednom periodu, **a ne gotov signal**. Značenje dobija tek kroz položaj u trendu, blizinu podrške ili otpora i potvrdu naredne sveće, na primer zatvaranje ispod tela shooting stara."
    ],
    pitfalls: ['Stroga jednakost decimalnih cena u definiciji dojija.', 'Tumačenje hammer sveće bez prethodnog pada.', 'Ista granica u pipsima za različite vremenske okvire i instrumente, iako sveće od jednog minuta i od jednog dana imaju potpuno različite raspone.'],
    task: 'Napravite sveću koja je doji pri granici od 5%, ali ne i pri granici od 2%. Zatim zapišite pravilo prepoznavanja shooting stara kao uslove nad O, H, L, C i trendom prethodne tri sveće.'
  },
  '2-1/c1': {
    theory: [
      '**Swing vrh** je sveća čije je zatvaranje više od zatvaranja k sveća levo i k sveća desno od nje, a swing dno je sveća čije je zatvaranje niže od svih tih suseda. Umesto zatvaranja mogu se koristiti maksimumi i minimumi, ali izbor treba zapisati i ne menjati ga usred analize. Parametar k određuje osetljivost pravila. Sa k = 1 pravilo pronalazi i sitna kolebanja, a sa k = 3 ili 4 vidi samo glavne talase.',
      'Desni deo pravila ima važnu posledicu. Vrh postaje poznat **tek kada se završi k sveća posle njega**, pa svaki vrh ima dva datuma, datum vrha i datum potvrde. U backtestu pravilo sme da koristi vrh tek od datuma potvrde. Ako bi koristilo datum vrha, gledalo bi u budućnost, a rezultat bi izgledao bolje nego što bi bio u stvarnom trgovanju.',
      'Struktura se čita iz **poslednja dva potvrđena vrha i poslednja dva potvrđena dna**. Kada su i vrh i dno viši od prethodnih, struktura je uzlazna, a kada su oba niža, silazna. U svim ostalim slučajevima cena je u rasponu ili prelazi iz jednog trenda u drugi, pa je poštenije to i zapisati nego tražiti trend na silu. Uzlazni trend je narušen kada se cena zatvori ispod poslednjeg potvrđenog dna, zbog čega je taj nivo i prirodno mesto za stop.',
      'Struktura zavisi od **vremenskog okvira**. Akcija može biti u rastućem trendu na nedeljnom grafikonu, a u padu na satnom, i oba opisa su tačna. Uobičajen postupak je da se smer odredi na višem okviru, a trenutak ulaza traži na nižem, kako se ne bi kupovalo u kratkom oporavku usred velikog pada ili prodavalo u korekciji jakog rasta. Na višem okviru koriste se samo završene sveće, pa je u sredu poznata sveća prethodne nedelje, a tekuća još nije.',
      'Kada serija obuhvata više godina, koristite **logaritamsku osu cene**. Pomak sa 50 na 60 i pomak sa 100 na 120 jednaki su u procentima, pa na logaritamskoj osi zauzimaju isti razmak, dok bi na linearnoj osi kasniji pomak izgledao dvostruko veći.'
    ],
    formulas: [
      ['Swing vrh', 'Cᵢ > Cⱼ za svako j od i − k do i + k, j ≠ i'],
      ['Trenutak potvrde', 'vrh iz sveće i poznat je posle sveće i + k'],
      ['Uzlazna struktura', 'V₂ > V₁ i D₂ > D₁'],
      ['Narušen uzlazni trend', 'Cₜ < poslednje potvrđeno dno']
    ],
    exampleIntro: [
      "Dnevna serija zatvaranja ima vrhove na 100, 108 i 114 i dna na 93, 99 i 105. Vrh i dno priznajemo pravilom sa k = 2."
    ],
    guided: [
      ['Zapišite pravilo pre gledanja grafikona.', 'Vrh je zatvaranje više od dva zatvaranja sa svake strane, a dno zatvaranje niže od njih. Vrh postaje poznat dve sveće posle svog datuma.'],
      ['Uporedite poslednja dva vrha.', 'Vrh na 114 viši je od vrha na 108.'],
      ['Uporedite poslednja dva dna.', 'Dno na 105 više je od dna na 99, pa je struktura uzlazna.'],
      ['Odredite nivo koji menja procenu.', 'Uzlazna struktura je narušena zatvaranjem ispod poslednjeg potvrđenog dna, dakle ispod 105.'],
      ['Proverite kako je nivo pređen.', 'Ako cena tokom dana padne na 104, a zatvori se na 106, pravilo zasnovano na zatvaranju strukturu ne menja. Ako se zatvori na 104, struktura je narušena, a sveća postaje kandidat za novo dno, koje će biti potvrđeno tek dve sveće kasnije.'],
      ['Pogledajte viši okvir.', 'Ako je nedeljna struktura i dalje uzlazna, pad do 104 se tretira kao korekcija koju treba pratiti, a ne kao signal za prodaju.']
    ],
    experiment: ['Pomerajte klizač Danas je sveća od 17 do 48 i zapišite prvu sveću na kojoj struktura prelazi iz uzlazne u silaznu. Ponovite isto za k = 1 i uporedite koliko ranije pravilo menja procenu. Zatim izaberite k = 4 i objasnite zašto ovo pravilo do kraja serije ne stiže do silazne strukture, iako je pad na grafikonu jasan.'],
    practice: [
      "Trgovci na deviznom tržištu obično smer i važne zone određuju na **dnevnom grafikonu**, a trenutak ulaza traže na satnom. U automatizovanim sistemima swing tačke se računaju istim pravilom sa fiksnim k, a trenutak potvrde čuva se kao posebna kolona, da backtest ne bi koristio vrh pre nego što je postao poznat."
    ]
  },
  '2-1/c2': {
    theory: [
      "**Podrška i otpor** su nivoi na kojima je cena ranije menjala smer. Podrška je zona u kojoj je tražnja više puta zaustavila pad, a otpor zona u kojoj je ponuda zaustavljala rast. Učesnici pamte cene po kojima su trgovali, pa se na te nivoe vraćaju sa novim nalozima.",
      "Nivo crtajte **kao zonu, a ne kao liniju**. Gornja ivica zone otpora je najviše zatvaranje ili maksimum u prethodnim reakcijama, a donja ivica mesto gde je cena počela da usporava. Zona je značajnija kada je testirana više puta i kada je na njoj obim trgovanja bio veći, ali iz samih OHLC podataka ne možete znati ko je postavio naloge niti koliko ih još čeka u zoni.",
      "Proboj otpora je zatvaranje iznad gornje ivice zone. **Lažni proboj** nastaje kada cena pređe zonu, aktivira stop naloge prodavaca i naloge za ulaz kupaca, a zatim se vrati ispod nje. Pravilo proboja zato može tražiti samo dodir, zatvaranje iznad zone, zatvaranje iznad zone uvećane za filter f, na primer 0.3% ili deo ATR, ili uz to i povećan obim. Svako pooštravanje smanjuje broj lažnih signala, ali pomera ulaz na višu cenu i povremeno propušta pravi proboj.",
      "**Obim** pomaže da se proceni koliko je učesnika stajalo iza pomaka. Relativni obim (eng. Relative Volume, RVOL) poredi obim dana sa prosekom prethodnih uporedivih perioda, a kod unutardnevnih podataka poredi se isto doba dana, jer je obim najveći na otvaranju i zatvaranju sesije. Visok obim sam po sebi ne određuje smer. Ako cena uz dvostruki obim pređe zonu i zatvori se na dnu dnevnog raspona, obim prati odbijanje viših cena, a ne proboj.",
      "Posle pravog proboja nekadašnji **otpor često postaje podrška**, jer kupci koji su čekali ispod nivoa sada kupuju na povratku do njega. Ova zamena uloga je hipoteza koja se proverava kao i sam proboj. Stop se postavlja ispod zone, a ne tik ispod okruglog broja, gde ga postavlja većina učesnika."
    ],
    formulas: [
      ['Proboj zatvaranjem', 'Cₜ > gornja ivica zone · (1 + f)'],
      ['Lažni proboj', 'Hₜ > gornja ivica i Cₜ < gornja ivica, ili povratak ispod zone u narednim danima'],
      ['Relativni obim', 'RVOLₜ = Vₜ / prosek V u prethodnih 20 perioda']
    ],
    exampleIntro: [
      "Akcija se tri meseca kreće između 180 i 200 dinara, a otpor na 200 testiran je četiri puta. Pravilo proboja traži zatvaranje iznad 200 uz relativni obim od najmanje 1.5."
    ],
    guided: [
      ['Zapišite zonu i pravilo pre prvog pokušaja.', 'Zona otpora je od 198 do 200. Proboj je zatvaranje iznad 200 uz RVOL od najmanje 1.5, a scenario se poništava zatvaranjem ispod 198.'],
      ['Proverite prvi pokušaj.', 'Maksimum dana je 203, ali zatvaranje je na 197, pa uslov nije ispunjen. Kupac koji je ušao na dodir nivoa po 200 sada je u gubitku od 1.5%.'],
      ['Proverite drugi pokušaj.', 'Cena se zatvara na 206 uz obim od 1.8 miliona akcija, dok je prosek 0.9 miliona. RVOL je 2.0, pa su oba uslova ispunjena.'],
      ['Odredite ulaz i stop.', 'Ulaz je na zatvaranju po 206, a stop ispod donje ivice zone, na 197. Rizik je 9 dinara po akciji.'],
      ['Pratite test zone sa druge strane.', 'Cena se vraća na 201 i ponovo raste, pa se nekadašnji otpor ponaša kao podrška. Zatvaranje ispod 198 bi i ovaj proboj proglasilo lažnim.']
    ],
    experiment: ['Počnite od pravila Maksimum iznad 105 i zapišite broj signala i lažnih signala. Zatim pređite na zatvaranje, pa na zatvaranje uz filter, i nađite najmanji filter koji izbacuje sve lažne signale. Na kraju vratite pravilo dodira, uključite uslov obima i objasnite zašto ni obim od 1.9 ne spašava lažni proboj na sveći 13.'],
    practice: [
      "Profesionalni trgovci podršku i otpor posmatraju kao mesta gde se gomilaju **limit nalozi i stop nalozi** drugih učesnika. Zato ulaz posle proboja uslovljavaju zatvaranjem izvan zone ili testom nivoa sa druge strane, a stop ne postavljaju tik iza okruglog broja."
    ]
  },
  '2-3/c2': {
    theory: [
      '**Rastući engulfing** nastaje posle pada, kada telo rastuće sveće potpuno obuhvati telo prethodne opadajuće sveće. Kupci tada nisu samo zaustavili pad, već su cenu zatvorili iznad otvaranja prethodnog perioda. Opadajući engulfing je njegov odraz posle rasta. Definicija gleda samo tela, a senke mogu izlaziti izvan njih. U pravilu unapred zapišite da li dopuštate jednake granice tela, jer se na decimalnim cenama to dešava češće nego što izgleda.',
      'Srodni obrasci razlikuju se po tome koliko duboko druga sveća prodire u prvu. Kod obrasca **piercing** druga sveća posle pada otvara ispod prethodnog zatvaranja i zatvara iznad sredine prethodnog opadajućeg tela, ali ga ne obuhvata celog, a dark cloud cover je obrnut slučaj posle rasta. Harami nastaje kada je drugo telo u potpunosti unutar prethodnog i pokazuje da je pritisak oslabio. Jutarnja i večernja zvezda dodaju treću sveću, pa se posle pada i male srednje sveće promena smera vidi u trećoj sveći, koja zatvara duboko u telu prve.',
      'Doji označava **neodlučnost** i sam po sebi nije signal, već upozorenje da strana koja je vodila gubi snagu. Isto važi za sve obrasce preokreta. Oni opisuju promenu ravnoteže koja se već dogodila, a ne garantuju nastavak, pa se u praksi traži potvrda, na primer zatvaranje naredne sveće iznad maksimuma obrasca.',
      'Potvrda **smanjuje broj lažnih signala**, ali ulaz pomera na kasniju i obično višu cenu. Stop ostaje ispod minimuma obrasca, pa sa potvrdom rizik raste, a prostor do sledećeg otpora se smanjuje. Zato se obrazac ocenjuje zajedno sa trendom koji mu je prethodio, sa zonom na kojoj se pojavio i sa odnosom mogućeg dobitka i rizika do sledeće prepreke.',
      'Na tržištu koje radi gotovo neprekidno, kakav je FOREX, između sveća retko postoji **cenovni jaz**, pa se definicije koje ga traže, poput jutarnje zvezde, ublažavaju. Takvu varijantu beležite odvojeno, da bi se rezultati mogli porediti sa literaturom.'
    ],
    formulas: [
      ['Rastući engulfing', 'Cₜ₋₁ < Oₜ₋₁, Cₜ > Oₜ, Oₜ ≤ Cₜ₋₁, Cₜ ≥ Oₜ₋₁'],
      ['Piercing', 'Cₜ₋₁ < Oₜ₋₁, Oₜ < Cₜ₋₁, (Oₜ₋₁ + Cₜ₋₁) / 2 < Cₜ < Oₜ₋₁'],
      ['Harami', 'max(Oₜ, Cₜ) < max(Oₜ₋₁, Cₜ₋₁) i min(Oₜ, Cₜ) > min(Oₜ₋₁, Cₜ₋₁)'],
      ['Potvrda preokreta naviše', 'Cₜ₊₁ > Hₜ'],
      ['Odnos nagrade i rizika', '(otpor − ulaz) / (ulaz − stop)']
    ],
    exampleIntro: [
      "Posle pada sa 110 na 96 sveća ima O = 98 i C = 96, a naredna O = 95.5, H = 99.4, L = 95.2 i C = 99. Sledeći otpor je na 106."
    ],
    guided: [
      ['Proverite prethodni trend.', 'Cena je pala sa 110 na 96 u sedam sveća, pa postoji pad koji obrazac može da preokrene.'],
      ['Proverite uslov obuhvatanja.', 'Prva sveća je opadajuća, druga rastuća, a telo druge, od 95.5 do 99, obuhvata telo prve, od 96 do 98. Obrazac je rastući engulfing.'],
      ['Postavite stop.', 'Stop ide ispod minimuma obrasca od 95.2, na 95.'],
      ['Izračunajte ulaz bez potvrde.', 'Ulaz na zatvaranju signalne sveće je 99, rizik je 99 − 95 = 4, a prostor do otpora 106 − 99 = 7. Odnos nagrade i rizika je 7 / 4 = 1.75.'],
      ['Izračunajte ulaz sa potvrdom.', 'Naredna sveća zatvara na 100.5, iznad maksimuma obrasca od 99.4. Rizik je sada 5.5, a prostor do otpora takođe 5.5, pa je odnos 1.0.'],
      ['Odlučite i zapišite razlog.', 'Potvrda je isključila trenutni nastavak pada, ali je odnos nagrade i rizika spustila sa 1.75 na 1.0. Kada je otpor ovako blizu, ulaz sa potvrdom više nije dobar, iako je oblik isti.']
    ],
    experiment: ['Za oba načina ulaza nađite najniži otpor pri kome je odnos nagrade i rizika najmanje 1.5. Zatim spustite stop na 93 i objasnite zašto širi stop smanjuje odnos, iako štiti od kratkog probijanja minimuma obrasca.'],
    practice: [
      "Obrasci od dve sveće najčešće služe kao **okidač unutar plana**, a ne kao samostalan signal. Analitičar najpre odredi zonu podrške na dnevnom grafikonu, a zatim čeka engulfing upravo u toj zoni, sa stopom ispod minimuma obrasca. Pri skeniranju više instrumenata definicija obrasca ostaje ista, jer se samo tako može izmeriti njegova stvarna učestalost."
    ]
  },
  '2-3/c3': {
    theory: [
      "Obe počivaju na istoj ideji, cena više **ne uspeva da napravi novi vrh**, a zatim probija nivo koji je do tada držao.",
      "**Dvostruki vrh** čine dva vrha približno iste visine i dno između njih. Horizontalna linija kroz to dno zove se linija vrata. Dok cena ne zatvori ispod linije vrata, dva vrha su samo zastoj unutar rastućeg trenda, jer se cena posle drugog vrha može vratiti naviše. Formacija je potvrđena prvim zatvaranjem ispod linije vrata. Dvostruko dno je isti oblik okrenut naopako.",
      "**Glava i ramena** ima tri vrha. Srednji, glava, viši je od dva bočna, levog i desnog ramena, a linija vrata spaja dna između njih. I ova formacija postoji tek posle zatvaranja ispod linije vrata. U definiciji zapišite koliko se ramena smeju razlikovati po visini i da li linija vrata sme biti kosa.",
      "Uslov sličnosti vrhova zapisuje se kao **dozvoljena relativna razlika**, na primer 2%. Ta granica određuje koliko formacija program pronalazi, pa se zapisuje pre gledanja grafikona. Ako je pomerate dok oblik ne proradi, na svakom grafikonu ćete naći formaciju koju ste želeli da vidite.",
      "Iz formacije se izvodi plan. **Visina h** je razlika između najvišeg vrha i linije vrata, a projektovani cilj dobija se kada se h nanese od linije vrata naniže. Stop se postavlja iznad poslednjeg vrha, odnosno desnog ramena, pa odnos mogućeg dobitka do cilja i rizika do stopa pokazuje da li se ulaz isplati. Cilj je okvir za planiranje, a ne obećanje. Cena često zastane ranije, na prvoj sledećoj zoni podrške, pa se cilj uvek poredi sa tim zonama.",
      "**Pravougaoni raspon i trougao** su srodne figure u kojima cena više puta reaguje na iste granice. Kod njih se unapred određuje i koliko dugo posmatrate figuru. Pri proveri svih ovih formacija merite učestalost potvrde, stvarno ostvaren pomak, vreme do cilja i najveći nepovoljan pomak, uz troškove i klizanje cene."
    ],
    formulas: [
      ['Sličnost vrhova', '|V₁ − V₂| / V₁ ≤ granica, na primer 2%'],
      ['Potvrda formacije', 'Cₜ < linija vrata'],
      ['Visina formacije', 'h = najviši vrh − linija vrata'],
      ['Projektovani cilj', 'cilj = linija vrata − h']
    ],
    exampleIntro: [
      "Na dnevnom grafikonu levo rame je na 140, glava na 152, desno rame na 141, a oba dna između njih na 130. Dozvoljena razlika ramena je 2%."
    ],
    guided: [
      ['Proverite oblik.', 'Glava od 152 viša je od oba ramena, a ramena se razlikuju za |140 − 141| / 140 ≈ 0.7%, manje od dozvoljenih 2%.'],
      ['Nacrtajte liniju vrata.', 'Oba dna su na 130, pa je linija vrata horizontalna na 130.'],
      ['Sačekajte potvrdu.', 'Dok se cena zatvara iznad 130, formacija ne postoji. Prvo zatvaranje ispod 130, na 129, potvrđuje je.'],
      ['Izračunajte visinu i cilj.', 'Visina je 152 − 130 = 22, a projektovani cilj 130 − 22 = 108.'],
      ['Postavite stop i izračunajte odnos.', 'Stop iznad desnog ramena je na 142. Uz ulaz na 129 rizik je 13, a mogući dobitak do cilja 21, pa je odnos nagrade i rizika oko 1.6.'],
      ['Uporedite cilj sa zonama.', 'Ako je prethodna podrška na 118, cena može tu da zastane, pa je razumno deo pozicije zatvoriti na 118, a ostatak voditi ka cilju.']
    ],
    experiment: ['U scenariju Dvostruki vrh nađite najmanju dozvoljenu razliku pri kojoj formacija još postoji. Zatim izaberite scenario bez potvrde i zapišite šta biste uradili sa postojećom kupovnom pozicijom na drugom vrhu. Na kraju uporedite odnos nagrade i rizika dvostrukog vrha i glave i ramena.'],
    practice: [
      "Ove formacije su najčešće na dnevnim i nedeljnim grafikonima akcija, gde nastaju tokom **više nedelja**. Profesionalni analitičari ih koriste pre svega za upravljanje rizikom, pa je proboj linije vrata signal da se smanji izloženost, a ne nužno i da se otvori kratka pozicija."
    ]
  },
  '2-5/c1': {
    theory: [
      'Preokret se retko dešava u jednoj sveći. Obično prolazi kroz **tri faze**. Prvo dolazi usporavanje, kada se tela sveća smanjuju, a senke u smeru trenda produžavaju. Zatim dolazi neodlučnost, kada se pojavljuju doji i spinning top sveće. Na kraju je potvrda, kada cena probije poslednji važan nivo u suprotnom smeru, kod pada poslednji niži vrh, a kod rasta poslednje dno.',
      'U laboratoriji hammer ima donju senku najmanje **dvostruko dužu od tela**, gornju senku najviše jednaku telu i tri uzastopno niža zatvaranja pre sebe, a shooting star ima obrnut odnos senki i rast pre sebe. Boja tela ne menja klasifikaciju. Doji je sveća čije telo zauzima najviše 10% raspona, a engulfing se beleži samo prema odnosu tela.',
      'Potvrda sveće i promena strukture su **dva različita praga**. Hammer je potvrđen kada neka od narednih sveća zatvori iznad njegovog maksimuma, a poništen kada zatvori ispod njegovog minimuma. Struktura se menja tek zatvaranjem iznad prethodnog nižeg vrha, pa potvrđen hammer još ne znači da je pad završen. Zato laboratorija nudi dodatni razmak od ekstrema, najmanji relativni obim i rok za potvrdu, koje podešavate pre otkrivanja prve sveće.',
      'Isti obrazac može voditi do sasvim različitih ishoda. Signal, potvrdu i ishod posle potvrde **zato beležite** u odvojenim kolonama, a u evidenciju ulaze i slučajevi u kojima je rok za potvrdu istekao. Bez njih bi procena uspešnosti bila pristrasna, jer bi u njoj ostali samo zanimljivi slučajevi.'
    ],
    formulas: [
      ['Usporavanje', 'telo ₜ < telo ₜ₋₁ < telo ₜ₋₂'],
      ['Hammer u laboratoriji', 'D ≥ 2B, U ≤ B i Cₜ₋₃ > Cₜ₋₂ > Cₜ₋₁'],
      ['Potvrda hammer sveće', 'Cₜ₊ⱼ > H + razmak, za j do isteka roka'],
      ['Poništenje', 'Cₜ₊ⱼ < L']
    ],
    exampleIntro: [
      "Prvi scenario u laboratoriji staje na hammer sveći sa O = 98.4, H = 99.6, L = 96 i C = 99.3, uz ATR od 2.3."
    ],
    guided: [
      ['Proverite oblik.', 'Telo je 99.3 − 98.4 = 0.9, donja senka 98.4 − 96 = 2.4, a gornja 99.6 − 99.3 = 0.3. Donja senka je duža od dvostrukog tela, a gornja kraća od tela, pa je sveća hammer.'],
      ['Zapišite uslov potvrde.', 'Bez dodatnog razmaka potvrda je zatvaranje iznad 99.6. Uz razmak od 0.25 ATR prag je 99.6 + 0.25 · 2.3 = 100.175.'],
      ['Zapišite uslov poništenja i rok.', 'Hipoteza je poništena zatvaranjem ispod 96. Ako u pet sesija nema ni potvrde ni poništenja, slučaj se beleži kao istekao.'],
      ['Zapišite šta potvrda ne znači.', 'Zatvaranje iznad 99.6 potvrđuje sveću, ali struktura se menja tek zatvaranjem iznad poslednjeg nižeg vrha pre hammer sveće.'],
      ['Otkrivajte sveće i beležite.', 'Pre svakog klika izaberite hipotezu, a posle njega upišite da li je nastupila potvrda, poništenje ili promena strukture i na kojoj sveći.']
    ],
    experiment: [
      "Grafikon staje na sveći signala, a naredne sveće otkrivate jednu po jednu. Pre svakog otkrivanja zapišite očekivanje i uslov koji bi ga potvrdio ili poništio.",
      "Izaberite prvi scenario, ostavite rok od pet sesija i bez dodatnog razmaka otkrivajte sveće do potvrde ili poništenja. Zatim isto uradite sa drugim scenarijom, čiji su podaci do hammer sveće isti, i zapišite prvu sveću na kojoj se dve putanje razlikuju i šta ste u tom trenutku mogli da znate."
    ],
    practice: [
      "Metod **sveću po sveću** koriste i profesionalni trgovci u obuci. Grafikon se zaustavi na trenutku odluke, zapiše se plan sa ulazom, stopom i ciljem, i tek tada se otkriva nastavak. Isti princip važi za proveru automatskih strategija, koje se simuliraju bar po bar i u svakom trenutku vide samo završene sveće."
    ]
  },
  'p7-skener': {
    theory: [
      "Skener primenjuje isto, **unapred zapisano pravilo** na celu istoriju i za svaki pronađeni slučaj meri šta se desilo posle njega.",
      "**Trend od N barova** je N uzastopnih rastućih barova, kod kojih je C veće od O, ili N uzastopnih opadajućih. To je jednostavnija zamena za strukturu vrhova i dna iz prvog dela, pogodna za skeniranje. I ona je hipoteza, pa se može tražiti i četiri od pet barova istog smera ili pomak veći od zadatog praga.",
      "**Ishod obrasca** je promena cene h barova posle njega, izražena u pipsima. Prosečan ishod posle obrasca poredi se sa osnovom, odnosno sa prosečnom promenom posle svih barova, jer i bez ikakvog obrasca cena u nekom periodu može u proseku rasti ili padati.",
      "Prosek iz malog broja slučajeva je nepouzdan. Njegova nesigurnost meri se **standardnom greškom** SE = s / √n, gde je s standardna devijacija ishoda, a n broj slučajeva. Razlika između obrasca i osnove ubedljiva je tek kada je veća od oko dve standardne greške, kada se održi posle troškova i kada se ponovi na drugoj seriji ili kasnijem periodu.",
      "Kada se horizonti susednih slučajeva preklapaju, ishodi **nisu nezavisni**, pa je izračunati interval uži nego što bi trebalo. Tada se koriste samo slučajevi koji se ne preklapaju ili metod koji uzima u obzir vremensku zavisnost. Isto tako, ako granicu za doji podešavate dok obrazac ne proradi, svaki rezultat je pristrasan, pa se pravilo zapisuje pre pokretanja skenera."
    ],
    formulas: [
      ['Uzlazni trend od N barova', 'Cₜ₋ₖ > Oₜ₋ₖ za k = 1, …, N'],
      ['Ishod obrasca', 'Δₕ = (Cₜ₊ₕ − Cₜ) / pip'],
      ['Standardna greška proseka', 'SE = s / √n, interval ≈ x̄ ± 2 · SE'],
      ['Razlika u odnosu na osnovu', 'z = (Δ̄ obrasca − Δ̄ svih barova) / SE']
    ],
    exampleIntro: [
      "Obrazac doji posle tri opadajuća bara pojavio se 18 puta. Prosečna promena tri bara posle njega je +4.1 pipsa, a posle svih barova +0.2 pipsa, uz standardnu devijaciju ishoda od 22 pipsa. Proverićemo da li je razlika stvarna."
    ],
    guided: [
      ['Izračunajte razliku od osnove.', '4.1 − 0.2 = 3.9 pipsa.'],
      ['Izračunajte standardnu grešku.', 'SE = 22 / √18 ≈ 5.2 pipsa.'],
      ['Postavite interval.', 'Približan interval je 4.1 ± 2 · 5.2, odnosno od −6.3 do +14.5 pipsa, i obuhvata osnovu od +0.2.'],
      ['Donesite zaključak.', 'Razlika od 3.9 pipsa manja je od nesigurnosti procene, pa 18 slučajeva ne dokazuje prednost obrasca.'],
      ['Procenite potreban uzorak.', 'Da poluširina intervala bude manja od 3.9 pipsa, potrebno je (2 · 22 / 3.9)² ≈ 127.3, dakle najmanje 128 nezavisnih slučajeva. To je račun preciznosti, a za planiranje snage testa potrebne su dodatne pretpostavke.'],
      ['Uporedite sa troškom.', 'I potvrđena razlika od 3.9 pipsa mora da pokrije spred i proviziju ulaza i izlaza, pa se obrazac proverava i posle troškova.']
    ],
    experiment: ['Pri podrazumevanim podešavanjima zapišite broj slučajeva i interval za doji posle tri opadajuća bara. Zatim menjajte seriju od 1 do 10 i zapišite koliko puta se prosek obrasca razlikuje od osnove za više od dve standardne greške. Na kraju povećajte N na 4 i objasnite zašto se interval širi.'],
    practice: ['Ovo je isti postupak kao kod pravila posle pada. Od hipoteze se dolazi do pravila sa **unapred zadatim prag**om, uslovni ishod se poredi sa bezuslovnim, a pravilo se na kraju proverava na drugom periodu. Samo obrazac koji prođe ovu proveru ulazi u strategiju, što je tema narednih lekcija o indikatorima i backtestu.']
  }
});
/* Simulacije ove lekcije */
/* P7 · Anatomija i klasifikacija pojedinačne sveće */
function pgClassify(o, h, l, c, tol) {
  const range = h - l, body = Math.abs(c - o), up = h - Math.max(o, c), dn = Math.min(o, c) - l;
  const t = tol / 100;
  if (range === 0) return ['Four-price doji', 'Sve četiri cene su iste, pa se cena tokom perioda nije pomerila.'];
  if (body <= t * range) {
    if (up <= t * range && dn > t * range) return ['Dragonfly doji', 'Otvaranje i zatvaranje su na samom maksimumu. Duga donja senka pokazuje da je cena tokom perioda pala, a da su je kupci do kraja vratili na početni nivo.'];
    if (dn <= t * range && up > t * range) return ['Gravestone doji', 'Otvaranje i zatvaranje su na samom minimumu. Duga gornja senka pokazuje da je cena tokom perioda rasla, a da su je prodavci do kraja vratili na početni nivo.'];
    if (Math.abs(up - dn) <= Math.max(t * range, 0.2 * range) && up > 0.3 * range) return ['Long-legged doji', 'Obe senke su duge i slične. Cena se kretala široko u oba smera, a period se završio tamo gde je počeo.'];
    return ['Doji', 'Telo je zanemarljivo u odnosu na raspon, pa su otvaranje i zatvaranje gotovo isti. Nijedna strana nije preuzela kontrolu.'];
  }
  if (up <= t * range && dn <= t * range) return c > o
    ? ['Beli marubozu', 'Sveća gotovo nema senki. Otvara se na minimumu i zatvara na maksimumu, pa su kupci vodili ceo period.']
    : ['Crni marubozu', 'Sveća gotovo nema senki. Otvara se na maksimumu i zatvara na minimumu, pa su prodavci vodili ceo period.'];
  if (dn >= 2 * body && up <= Math.max(body * 0.5, t * range)) return ['Hammer ili hanging man', 'Donja senka je bar dva puta duža od tela, a gornje senke gotovo nema. Posle pada ovaj oblik se zove hammer i pokazuje da su kupci odbranili cenu. Posle rasta isti oblik se zove hanging man i upozorava da je prodaja počela da pritiska.'];
  if (up >= 2 * body && dn <= Math.max(body * 0.5, t * range)) return ['Inverted hammer ili shooting star', 'Gornja senka je bar dva puta duža od tela, a donje senke gotovo nema. Posle rasta ovaj oblik se zove shooting star i pokazuje da je viša cena odbijena. Posle pada zove se inverted hammer i tek uz potvrdu narednom svećom nagoveštava preokret.'];
  if (body <= 0.33 * range && up > body * 0.8 && dn > body * 0.8) return ['Spinning top', 'Telo je malo, a senke postoje sa obe strane. Kupci i prodavci su se smenjivali, pa sveća pokazuje neodlučnost.'];
  if (body >= 0.7 * range) return c > o ? ['Duga rastuća sveća', 'Telo zauzima najveći deo raspona, pa su kupci vodili veći deo perioda.'] : ['Duga opadajuća sveća', 'Telo zauzima najveći deo raspona, pa su prodavci vodili veći deo perioda.'];
  return c > o ? ['Obična rastuća sveća', 'Zatvaranje je iznad otvaranja, ali ni telo ni senke ne čine poseban obrazac.'] : ['Obična opadajuća sveća', 'Zatvaranje je ispod otvaranja, ali ni telo ni senke ne čine poseban obrazac.'];
}
const pgCandlePresets = {
  doji: [50, 70, 30, 50.2], grave: [40, 85, 40, 40.3], dragon: [70, 70, 25, 69.8], long: [50, 80, 20, 50], white: [30, 75, 30, 75], black: [75, 75, 30, 30], hammer: [62, 67, 25, 66], star: [40, 80, 35, 36], spin: [48, 72, 28, 53]
};
// razmiče oznake po visini da se ne preklapaju, a zadržava ih unutar platna
function pgRazmakni(oznake, min, gornja, donja) {
  const xs = oznake.map(o => ({...o, yy: o.y})).sort((a, b) => a.y - b.y);
  for (let i = 0; i < xs.length; i++) xs[i].yy = Math.max(xs[i].yy, gornja, i ? xs[i - 1].yy + min : -Infinity);
  for (let i = xs.length - 1; i >= 0; i--) xs[i].yy = Math.min(xs[i].yy, donja, i < xs.length - 1 ? xs[i + 1].yy - min : Infinity);
  return xs;
}
stepWidgets.svece = {
  render: key => `<section class="ta-lab pg-lab" id="pg-${key}">
    <div class="ta-heading"><h3>Konstruktor sveće</h3><span>od četiri cene do oblika sveće</span></div>
    <p class="pg-presets-uvod" id="pg-${key}-uvod">Izaberite oblik da vidite tipične cene, a zatim pomerajte klizače ili tačke na sveći i pratite kada se oblik menja.</p>
    <div class="pg-presets" role="group" aria-labelledby="pg-${key}-uvod">${[['doji', 'Doji'], ['grave', 'Gravestone doji'], ['dragon', 'Dragonfly doji'], ['long', 'Long-legged doji'], ['white', 'Beli marubozu'], ['black', 'Crni marubozu'], ['hammer', 'Hammer'], ['star', 'Shooting star'], ['spin', 'Spinning top']].map(([k, n]) => `<button type="button" class="secondary" data-preset="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
    <div class="pg-candle-grid">
      <div class="pg-controls">${[['range', 'o', 'Otvaranje O', 0, 100, 0.1, 50, 'raw'], ['range', 'h', 'Maksimum H', 0, 100, 0.1, 70, 'raw'], ['range', 'l', 'Minimum L', 0, 100, 0.1, 30, 'raw'], ['range', 'c', 'Zatvaranje C', 0, 100, 0.1, 50.2, 'raw'], ['range', 'tol', 'Granica za doji (% raspona)', 0, 15, 0.5, 5, 'raw']].map(pgControl).join('')}</div>
      <canvas class="ta-canvas" data-c aria-label="Nacrtana sveća sa označenim cenama, telom i senkama"></canvas>
    </div>
    <div class="ta-feedback" data-class role="status"></div>
    <div class="ta-readout" data-read></div>
  </section>`,
  bind: key => {
    const root = byId('pg-' + key);
    const dugmad = [...root.querySelectorAll('[data-preset]')];
    const cleanup = pgWire(key, (r, s) => {
      let {o, h, l, c} = s;
      h = Math.max(h, o, c); l = Math.min(l, o, c);
      const H = 300, {ctx, w} = pgSetup(r.querySelector('[data-c]'), H);
      const gore = h - Math.max(o, c), telo = Math.abs(c - o), dole = Math.min(o, c) - l;
      const bw = Math.min(46, Math.max(26, w * 0.1));
      // sveća stoji tako da leve oznake (delovi sveće) i desne oznake (cene) uvek stanu u platno
      ctx.font = (w < 360 ? '11px' : '12px') + ' system-ui, sans-serif';
      const levo = Math.max(...['gornja senka ' + pgFix(gore, 1), 'telo ' + pgFix(telo, 1), 'donja senka ' + pgFix(dole, 1)].map(t => ctx.measureText(t).width));
      const desno = Math.max(...[h, o, l, c].map(v => ctx.measureText('H = ' + pgFix(v, 1)).width));
      const prostor = w - levo - desno - bw - 2 * 30;
      const x = Math.round(levo + 30 + bw / 2 + Math.max(0, prostor) / 2);
      const y = v => 284 - v / 100 * 268;
      ctx.strokeStyle = '#e3ebe5'; ctx.lineWidth = 1;
      for (let k = 0; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(10, y(k * 25)); ctx.lineTo(w - 10, y(k * 25)); ctx.stroke(); }
      const col = c >= o ? pgPalette.up : pgPalette.down;
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y(h)); ctx.lineTo(x, y(l)); ctx.stroke();
      ctx.fillStyle = c >= o ? '#fff' : col; ctx.lineWidth = 2;
      const top = y(Math.max(o, c)), bh = Math.max(2, Math.abs(y(o) - y(c)));
      ctx.fillRect(x - bw / 2, top, bw, bh); ctx.strokeRect(x - bw / 2, top, bw, bh);
      ctx.textBaseline = 'middle';
      // desno su cene, levo delovi sveće, svaka oznaka ima tanku liniju do mesta na koje se odnosi
      const crtaj = (xs, strana) => xs.forEach(o2 => {
        const x0 = strana > 0 ? x + bw / 2 + 4 : x - bw / 2 - 4, x1 = strana > 0 ? x + bw / 2 + 22 : x - bw / 2 - 22;
        ctx.strokeStyle = '#9fb1bd'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, o2.y); ctx.lineTo(x1, o2.yy); ctx.stroke();
        ctx.fillStyle = o2.boja || pgPalette.axis; ctx.textAlign = strana > 0 ? 'left' : 'right';
        ctx.fillText(o2.t, x1 + 4 * strana, o2.yy);
      });
      const cene = [['H', h], ['C', c], ['O', o], ['L', l]].map(([n, v]) => ({t: n + ' = ' + pgFix(v, 1), y: y(v), boja: n === 'C' ? col : null}));
      crtaj(pgRazmakni(cene, 16, 10, H - 8), 1);
      const delovi = [
        {t: 'gornja senka ' + pgFix(gore, 1), y: (y(h) + top) / 2},
        {t: 'telo ' + pgFix(telo, 1), y: top + bh / 2, boja: col},
        {t: 'donja senka ' + pgFix(dole, 1), y: (top + bh + y(l)) / 2}
      ];
      crtaj(pgRazmakni(delovi, 16, 10, H - 8), -1);
      const range = h - l, [ime, opis] = pgClassify(o, h, l, c, s.tol);
      r.querySelector('[data-class]').innerHTML = `<strong>${esc(ime)}.</strong> ${esc(opis)}`;
      r.querySelector('[data-read]').innerHTML = pgReadout([
        ['Raspon H − L', pgFix(range, 1)], ['Telo |C − O|', pgFix(telo, 1)], ['Telo u odnosu na raspon', range ? pgPct(telo / range, 0) : '-'],
        ['Gornja senka', pgFix(gore, 1)], ['Donja senka', pgFix(dole, 1)], ['Obe senke zajedno', pgFix(range - telo, 1)]
      ]);
      // označeno ostaje dugme čiji se oblik trenutno prikazuje
      dugmad.forEach(b => {
        const p = pgCandlePresets[b.dataset.preset];
        b.setAttribute('aria-pressed', String([s.o, s.h, s.l, s.c].every((v, i) => Math.abs(v - p[i]) < 0.05)));
      });
    });
    const cv = root.querySelector('[data-c]');
    let dragKey = null;
    const valAt = ev => Math.max(0, Math.min(100, (284 - (ev.clientY - cv.getBoundingClientRect().top)) / 268 * 100));
    const nearestKey = ev => {
      const v = valAt(ev);
      return ['h', 'l', 'o', 'c'].map(k => [k, Math.abs(Number(root.querySelector(`[data-k="${k}"]`).value) - v)]).sort((a, b) => a[1] - b[1])[0];
    };
    cv.classList.add('pg-draggable');
    cv.title = 'Prevucite O, H, L ili C mišem gore ili dole';
    cv.addEventListener('pointerdown', ev => { const [k, d] = nearestKey(ev); if (d < 12) { dragKey = k; cv.setPointerCapture(ev.pointerId); } });
    cv.addEventListener('pointermove', ev => {
      if (!dragKey) { cv.style.cursor = nearestKey(ev)[1] < 12 ? 'ns-resize' : ''; return; }
      const input = root.querySelector(`[data-k="${dragKey}"]`);
      input.value = Math.round(valAt(ev));
      input.dispatchEvent(new Event('input'));
    });
    cv.addEventListener('pointerup', () => { dragKey = null; });
    cv.addEventListener('pointercancel', () => { dragKey = null; });
    dugmad.forEach(b => b.addEventListener('click', () => {
      const [o, h, l, c] = pgCandlePresets[b.dataset.preset];
      [['o', o], ['h', h], ['l', l], ['c', c]].forEach(([k, v]) => { root.querySelector(`[data-k="${k}"]`).value = v; });
      root.querySelector('[data-k="o"]').dispatchEvent(new Event('input'));
    }));
    return cleanup;
  }
};

/* P7 · Skener obrazaca na seriji i statistička provera */
stepWidgets.skener = {
  render: key => pgShell(key, 'Skener obrazaca i šta se desilo posle njih', 'doji, marubozu, trend od N barova', [
    ['range', 'x', 'Granica za doji, |O − C| ≤ x pipsa', 0, 5, 0.5, 1, 'raw'],
    ['range', 'm', 'Senke marubozu sveće ≤ m pipsa', 0, 3, 0.5, 1, 'raw'],
    ['range', 'N', 'Trend od N uzastopnih barova istog smera', 2, 5, 1, 3, 'raw'],
    ['range', 'h', 'Horizont ishoda, barova', 1, 10, 1, 3, 'raw'],
    ['range', 'seed', 'Serija (seme)', 1, 30, 1, 4, 'raw']
  ], `<canvas class="ta-canvas" data-c aria-label="Serija sa označenim obrascima"></canvas>
     ${pgLegend([['Doji', pgPalette.gold], ['Marubozu', pgPalette.c], ['Doji posle N opadajućih (potencijalni zaokret naviše)', pgPalette.up], ['Doji posle N rastućih', pgPalette.down]])}
     <div class="table-wrap" data-t></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const rows = pgForexSeries(100 + s.seed, 400, {dojiRate: 0.08}), pip = 0.0001, n = rows.length;
    const isDoji = r => Math.abs(r[0] - r[3]) <= s.x * pip;
    const isMaru = r => (r[1] - Math.max(r[0], r[3])) <= s.m * pip && (Math.min(r[0], r[3]) - r[2]) <= s.m * pip && Math.abs(r[3] - r[0]) > 5 * pip;
    const run = (i, dir) => Array.from({length: s.N}, (_, k) => rows[i - 1 - k]).every(r => r && (dir > 0 ? r[3] > r[0] : r[3] < r[0]));
    const fwd = i => i + s.h < n ? (rows[i + s.h][3] - rows[i][3]) / pip : null;
    const groups = {doji: [], maru: [], revUp: [], revDn: []}, markers = [];
    rows.forEach((r, i) => {
      if (isDoji(r)) { groups.doji.push(i); markers.push({i, y: r[1] + 3 * pip, type: 'dot', color: pgPalette.gold}); }
      if (isMaru(r)) { groups.maru.push(i); markers.push({i, y: r[2] - 3 * pip, type: 'dot', color: pgPalette.c}); }
      if (isDoji(r) && i > s.N && run(i, -1)) { groups.revUp.push(i); markers.push({i, y: r[2] - 6 * pip, type: 'up'}); }
      if (isDoji(r) && i > s.N && run(i, 1)) { groups.revDn.push(i); markers.push({i, y: r[1] + 6 * pip, type: 'down'}); }
    });
    const view = 160;
    pgChart(root.querySelector('[data-c]'), {height: 320, n: view, panels: [{candles: rows.slice(0, view), markers: markers.filter(m => m.i < view), label: 'Prvih 160 od 400 barova, a statistika se računa na svih 400', fmt: v => pgFix(v, 4)}]});
    const all = rows.map((_, i) => fwd(i)).filter(v => v !== null);
    const stat = idx => { const v = idx.map(fwd).filter(x => x !== null); return {n: v.length, m: pgMean(v), up: v.filter(x => x > 0).length / v.length, se: pgStd(v) / Math.sqrt(v.length)}; };
    const lines = [['Svi barovi (osnova)', {n: all.length, m: pgMean(all), up: all.filter(x => x > 0).length / all.length, se: pgStd(all) / Math.sqrt(all.length)}],
      ['Doji', stat(groups.doji)], ['Marubozu', stat(groups.maru)], ['Doji posle ' + s.N + (s.N < 5 ? ' opadajuća' : ' opadajućih'), stat(groups.revUp)], ['Doji posle ' + s.N + (s.N < 5 ? ' rastuća' : ' rastućih'), stat(groups.revDn)]];
    root.querySelector('[data-t]').innerHTML = `<p class="micro">Promena cene ${s.h} ${s.h === 1 ? 'bar' : s.h < 5 ? 'bara' : 'barova'} posle uslova u pipsima, broj slučajeva n i udeo slučajeva sa rastom.</p><table><thead><tr><th>Uslov</th><th>n</th><th>Prosek</th><th>±2 SE</th><th>Rast</th></tr></thead><tbody>${
      lines.map(([name, st]) => `<tr><th scope="row">${name}</th><td>${st.n}</td><td>${pgFix(st.m, 2)}</td><td>${st.n > 1 ? '±' + pgFix(2 * st.se, 2) : '-'}</td><td>${pgPct(st.up, 0)}</td></tr>`).join('')}</tbody></table>`;
    const r1 = lines[3][1];
    root.querySelector('[data-f]').textContent = r1.n < 20
      ? `Obrazac doji posle ${s.N} ${s.N < 5 ? 'opadajuća bara' : 'opadajućih barova'} zabeležen je ${r1.n} ${r1.n % 10 === 1 && r1.n % 100 !== 11 ? 'put' : 'puta'}. Kada je uzorak mali, uporedite procenu sa širinom intervala i proverite je na drugoj seriji.`
      : `Uporedite prosečan prinos posle obrasca sa osnovom, odnosno sa prosekom svih barova. Prikazani interval je orijentacioni i ne uzima u obzir preklapanje ishoda. Proverite razliku i na nepreklopljenim ishodima, a ekonomski značaj ocenite posle troškova i na kasnijem periodu.`;
  })
};
/* Putanja cene kroz zadate tačke, sa malim talasanjem između njih. Tačke ostaju tačne. */
const pgPutanja = (tacke, talas = 0.6) => {
  const out = [];
  for (let k = 0; k < tacke.length - 1; k++) {
    const [i0, v0] = tacke[k], [i1, v1] = tacke[k + 1];
    for (let i = i0; i < i1; i++) {
      const u = (i - i0) / (i1 - i0);
      out.push(Math.round((v0 + (v1 - v0) * u + talas * Math.sin(Math.PI * u) * Math.sin(i * 1.9)) * 10) / 10);
    }
  }
  out.push(tacke[tacke.length - 1][1]);
  return out;
};

/* P7 · Swing tačke, struktura i trenutak potvrde */
const pgSwingCene = pgPutanja([[0, 93], [5, 100], [8, 96], [13, 108], [17, 101], [22, 114], [26, 106], [31, 118], [35, 110], [39, 116], [44, 103], [47, 105]]);
stepWidgets.swing = {
  render: key => pgShell(key, 'Swing tačke i struktura trenda', 'šta je poznato kog dana', [
    ['range', 'k', 'Sveća sa svake strane vrha (k)', 1, 4, 1, 2, 'raw'],
    ['range', 'dan', 'Danas je sveća', 17, 48, 1, 48, 'raw'],
    ['check', 'potvrda', 'Prikaži trenutak potvrde', true]
  ], `<canvas class="ta-canvas" data-c aria-label="Cene zatvaranja sa potvrđenim vrhovima i dnima"></canvas>
     ${pgLegend([['Cena zatvaranja', pgPalette.a], ['Potvrđen vrh', pgPalette.down], ['Potvrđeno dno', pgPalette.up], ['Sveća na kojoj je tačka potvrđena', pgPalette.c]])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const c = pgSwingCene, n = c.length, k = s.k, t = s.dan - 1;
    const ekstrem = (i, znak) => i - k >= 0 && i + k < n && Array.from({length: 2 * k + 1}, (_, j) => i - k + j).every(j => j === i || znak * (c[i] - c[j]) > 0);
    const vrhovi = [], dna = [];
    for (let i = 0; i < n; i++) {
      if (i + k > t) break;
      if (ekstrem(i, 1)) vrhovi.push(i);
      if (ekstrem(i, -1)) dna.push(i);
    }
    const markers = [...vrhovi.map(i => ({i, y: c[i], type: 'down', color: pgPalette.down})), ...dna.map(i => ({i, y: c[i], type: 'up', color: pgPalette.up}))];
    if (s.potvrda) [...vrhovi, ...dna].forEach(i => markers.push({i: i + k, y: c[i + k], type: 'dot', color: pgPalette.c}));
    const hlines = [];
    if (vrhovi.length) hlines.push({y: c[vrhovi.at(-1)], color: pgPalette.down});
    if (dna.length) hlines.push({y: c[dna.at(-1)], color: pgPalette.up});
    pgChart(root.querySelector('[data-c]'), {height: 300, n, shade: {from: 0, to: t}, panels: [{lines: [{values: c.map((v, i) => i <= t ? v : NaN), color: pgPalette.a, width: 2}], markers, hlines, min: 90, max: 124, label: 'Osenčeno je ono što je poznato do sveće ' + (t + 1)}]});
    const dva = xs => xs.slice(-2).map(i => c[i]);
    const [h1, h2] = dva(vrhovi), [l1, l2] = dva(dna);
    let struktura = 'premalo potvrđenih tačaka';
    if (vrhovi.length > 1 && dna.length > 1) struktura = h2 > h1 && l2 > l1 ? 'uzlazna' : h2 < h1 && l2 < l1 ? 'silazna' : 'bez jasnog smera';
    const spisak = xs => xs.length ? xs.slice(-3).map(i => num(c[i])).join(', ') : 'nema';
    root.querySelector('[data-read]').innerHTML = pgReadout([['Poslednji vrhovi', spisak(vrhovi)], ['Poslednja dna', spisak(dna)], ['Struktura', struktura], ['Potvrda kasni', k + (k === 1 ? ' sveću' : ' sveće')]]);
    const kandidat = Array.from({length: k}, (_, j) => t - j).find(i => i > 0 && c[i] === Math.max(...c.slice(Math.max(0, i - k), t + 1)));
    root.querySelector('[data-f]').textContent = (kandidat !== undefined
      ? `Sveća ${kandidat + 1} je za sada najviša, ali još nije vrh, jer pravilo traži ${k} ${k === 1 ? 'nižu sveću' : 'niže sveće'} posle nje. `
      : '') + `Sa k = ${k} pravilo je pronašlo ${vrhovi.length} ${oblikBroja(vrhovi.length, 'vrh', 'vrha', 'vrhova')} i ${dna.length} ${oblikBroja(dna.length, 'dno', 'dna', 'dna')}. Manje k pronalazi i sitna kolebanja, a veće k vidi samo glavne talase, ali ih potvrđuje kasnije.`;
  })
};

/* P7 · Podrška, otpor i pravilo proboja */
const pgProbojSvece = [[100.2, 101.1, 99.6, 100.8], [100.8, 102, 100.5, 101.7], [101.7, 103.2, 101.4, 102.9], [102.9, 104.1, 102.6, 103.6], [103.6, 104.8, 103, 103.9], [103.9, 104.2, 102.1, 102.4], [102.4, 102.9, 101.3, 101.8], [101.8, 103, 101.5, 102.7], [102.7, 104.3, 102.4, 104], [104, 105.9, 103.8, 104.6], [104.6, 104.9, 102.9, 103.1], [103.1, 103.8, 102.4, 103.5], [103.5, 106.2, 103.3, 103.2], [103.2, 103.6, 101.9, 102.2], [102.2, 103.4, 101.8, 103.1], [103.1, 104.6, 102.9, 104.4], [104.4, 105.7, 104.1, 105.3], [105.3, 105.5, 103.6, 103.9], [103.9, 104.8, 103.5, 104.5], [104.5, 107.2, 104.3, 106.9], [106.9, 107.6, 106.2, 107.3], [107.3, 107.5, 105.2, 105.8], [105.8, 107.9, 105.6, 107.6], [107.6, 109.1, 107.3, 108.8], [108.8, 110.2, 108.4, 109.7], [109.7, 110.4, 108.9, 109.4]];
const pgProbojObim = [1, 0.9, 1.1, 1.2, 1.3, 1, 0.8, 0.9, 1.1, 1.4, 1, 0.8, 1.9, 1.1, 0.9, 1, 1.2, 1.3, 0.9, 2.1, 1.4, 1, 1.2, 1.3, 1.1, 0.9];
stepWidgets.proboj = {
  render: key => pgShell(key, 'Pravilo proboja otpora', 'zona od 104 do 105', [
    ['select', 'pravilo', 'Šta se računa kao proboj', [['dodir', 'Maksimum iznad 105'], ['zatv', 'Zatvaranje iznad 105'], ['filter', 'Zatvaranje iznad 105 uz filter']], 'zatv'],
    ['range', 'f', 'Filter iznad zone', 0, 0.01, 0.001, 0.003, 'pct'],
    ['check', 'obim', 'Traži relativni obim od najmanje 1.5', false]
  ], `<canvas class="ta-canvas" data-c aria-label="Sveće sa zonom otpora i signalima proboja"></canvas>
     ${pgLegend([['Zona otpora', 'rgba(224,162,58,.45)'], ['Proboj koji se održao', pgPalette.up], ['Lažni proboj', pgPalette.down], ['Relativni obim od najmanje 1.5', pgPalette.a]])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const sv = pgProbojSvece, ob = pgProbojObim, gornja = 105, donja = 104;
    const prag = s.pravilo === 'filter' ? gornja * (1 + s.f) : gornja;
    const uslov = i => i >= 0 && (s.pravilo === 'dodir' ? sv[i][1] > gornja : sv[i][3] > prag) && (!s.obim || ob[i] >= 1.5);
    const signali = [];
    sv.forEach((r, i) => {
      if (!uslov(i) || uslov(i - 1)) return;
      const lazan = sv.slice(i + 1, i + 4).some(x => x[3] < donja);
      const ulaz = s.pravilo === 'dodir' ? Math.max(gornja, r[0]) : r[3];
      signali.push({i, lazan, ulaz});
    });
    const markers = signali.map(g => ({i: g.i, y: sv[g.i][2] - 0.4, type: 'up', color: g.lazan ? pgPalette.down : pgPalette.up, }));
    pgChart(root.querySelector('[data-c]'), {height: 340, n: sv.length, panels: [
      {candles: sv, zones: [{from: donja, to: gornja, color: 'rgba(224,162,58,.22)'}], hlines: s.pravilo === 'filter' && s.f > 0 ? [{y: prag, color: pgPalette.b, label: 'prag ' + pgFix(prag, 2)}] : [], markers, label: 'Dnevne sveće', fmt: v => pgFix(v, 0)},
      {bars: {values: ob, color: v => v >= 1.5 ? pgPalette.a : '#b9c3cb'}, hlines: [{y: 1.5, label: '1.5'}], min: 0, max: 2.4, weight: 0.35, label: 'Relativni obim', fmt: v => pgFix(v, 1)}
    ]});
    const lazni = signali.filter(g => g.lazan).length, pravi = signali.find(g => !g.lazan);
    root.querySelector('[data-read]').innerHTML = pgReadout([['Signala', String(signali.length)], ['Lažnih', String(lazni), lazni ? 'neg' : ''], ['Ulaz na proboju koji se održao', pravi ? pgFix(pravi.ulaz, 1) + ' (sveća ' + (pravi.i + 1) + ')' : 'propušten']]);
    root.querySelector('[data-f]').textContent = !pravi
      ? 'Ovako strogo pravilo propušta i proboj koji se održao. Strožiji uslov smanjuje broj lažnih signala, ali posle određene granice izbacuje i dobre.'
      : lazni
        ? `Pravilo daje ${lazni} ${lazni === 1 ? 'lažni signal' : 'lažna signala'}. Lažnim se smatra signal posle koga se cena u naredne tri sveće zatvori ispod 104, ispod zone. Pooštrite uslov i pratite koliko kasnije i po kojoj ceni ulazite na proboju koji se održao.`
        : `Pravilo prepoznaje samo proboj koji se održao, a ulaz je po ${pgFix(pravi.ulaz, 1)}. Uporedite ovu cenu sa ulazom na dodir od 105, jer je ta razlika cena koju plaćate za manje lažnih signala.`;
  })
};

/* P7 · Engulfing i ulaz sa potvrdom ili bez nje */
const pgPotvrdaSvece = [[110, 110.6, 107.8, 108.2], [108.2, 108.8, 105.6, 106], [106, 106.9, 103.4, 103.8], [103.8, 104.6, 101.2, 101.6], [101.6, 102.3, 99.1, 99.5], [99.5, 100.1, 97.6, 98], [98, 98.4, 95.6, 96], [95.5, 99.4, 95.2, 99], [99, 100.9, 98.7, 100.5], [100.5, 102.4, 100.1, 102], [102, 103.6, 101.4, 103.1], [103.1, 104, 101.9, 102.4], [102.4, 105.2, 102.1, 104.8], [104.8, 106.3, 104.2, 105.9], [105.9, 106.2, 104.4, 104.9]];
stepWidgets.potvrda = {
  render: key => pgShell(key, 'Engulfing sa potvrdom i bez nje', 'ulaz, stop i prostor do otpora', [
    ['select', 'ulaz', 'Kada ulazite', [['signal', 'Na zatvaranju engulfing sveće'], ['potvrda', 'Na zatvaranju sveće potvrde']], 'signal'],
    ['range', 'otpor', 'Sledeći otpor', 101, 110, 0.5, 106, 'd1'],
    ['range', 'stop', 'Stop', 93, 95.2, 0.1, 95, 'd1']
  ], `<canvas class="ta-canvas" data-c aria-label="Pad, engulfing i nastavak sa nivoima ulaza, stopa i otpora"></canvas>
     ${pgLegend([['Ulaz', pgPalette.up], ['Stop', pgPalette.down], ['Sledeći otpor', pgPalette.b]])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const sv = pgPotvrdaSvece, i = s.ulaz === 'signal' ? 7 : 8, ulaz = sv[i][3];
    const rizik = ulaz - s.stop, prostor = s.otpor - ulaz, odnos = prostor / rizik;
    pgChart(root.querySelector('[data-c]'), {height: 320, n: sv.length, panels: [{candles: sv, fmt: v => pgFix(v, 0), label: 'Engulfing je sveća 8, potvrda sveća 9',
      hlines: [{y: ulaz, color: pgPalette.up, label: 'ulaz ' + pgFix(ulaz, 1)}, {y: s.stop, color: pgPalette.down, label: 'stop ' + pgFix(s.stop, 1)}, {y: s.otpor, color: pgPalette.b, label: 'otpor ' + pgFix(s.otpor, 1)}],
      markers: [{i, y: sv[i][2] - 0.6, type: 'up', color: pgPalette.up}]}]});
    root.querySelector('[data-read]').innerHTML = pgReadout([['Ulaz', pgFix(ulaz, 1)], ['Rizik do stopa', pgFix(rizik, 1)], ['Prostor do otpora', pgFix(prostor, 1), prostor <= 0 ? 'neg' : ''], ['Odnos nagrade i rizika', prostor > 0 ? pgFix(odnos, 2) : 'nema prostora', odnos < 1 ? 'neg' : 'pos']]);
    root.querySelector('[data-f]').textContent = prostor <= 0
      ? 'Ulaz je već iznad otpora, pa obrazac ne ostavlja prostor za dobitak do sledeće prepreke.'
      : odnos < 1
        ? `Na svaku jedinicu rizika dolazi ${pgFix(odnos, 2)} jedinica mogućeg dobitka. I lep obrazac postaje loš ulaz kada je otpor ovako blizu.`
        : `Na svaku jedinicu rizika dolazi ${pgFix(odnos, 2)} jedinica mogućeg dobitka. Uporedite oba načina ulaza pri istom otporu, jer potvrda smanjuje lažne signale, ali podiže ulaz i rizik.`;
  })
};

/* P7 · Dvostruki vrh i glava i ramena */
const pgFormacije = {
  dv: {ime: 'Dvostruki vrh', cene: pgPutanja([[0, 96], [4, 104], [7, 110], [10, 104], [12, 100], [15, 105], [18, 109], [21, 104], [24, 98], [27, 94], [30, 90], [33, 92]], 0.5), vrhovi: [7, 18], oznake: ['vrh 1', 'vrh 2'], vrat: 100},
  dvn: {ime: 'Dvostruki vrh bez potvrde', cene: pgPutanja([[0, 96], [4, 104], [7, 110], [10, 104], [12, 100], [15, 105], [18, 109], [21, 104], [23, 101], [26, 106], [29, 112], [33, 116]], 0.5), vrhovi: [7, 18], oznake: ['vrh 1', 'vrh 2'], vrat: 100},
  gr: {ime: 'Glava i ramena', cene: pgPutanja([[0, 122], [4, 134], [6, 140], [9, 130], [13, 146], [15, 152], [18, 141], [20, 130], [23, 136], [25, 141], [28, 133], [30, 129], [33, 120], [36, 110], [39, 108]], 0.5), vrhovi: [6, 15, 25], oznake: ['levo rame', 'glava', 'desno rame'], vrat: 130}
};
stepWidgets.formacija = {
  render: key => pgShell(key, 'Formacija, potvrda i projektovani cilj', 'linija vrata kao granica odluke', [
    ['select', 'sc', 'Scenario', [['dv', 'Dvostruki vrh'], ['dvn', 'Dvostruki vrh bez potvrde'], ['gr', 'Glava i ramena']], 'dv'],
    ['range', 'tol', 'Dozvoljena razlika vrhova ili ramena', 0.002, 0.03, 0.001, 0.02, 'pct'],
    ['check', 'cilj', 'Prikaži projektovani cilj', true]
  ], `<canvas class="ta-canvas" data-c aria-label="Cena sa vrhovima, linijom vrata i ciljem"></canvas>
     ${pgLegend([['Cena zatvaranja', pgPalette.a], ['Linija vrata', pgPalette.d], ['Stop', pgPalette.down], ['Projektovani cilj', pgPalette.b]])}
     <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
  bind: key => pgWire(key, (root, s) => {
    const f = pgFormacije[s.sc], c = f.cene, v = f.vrhovi.map(i => c[i]);
    const gr = v.length === 3, krajnji = gr ? [v[0], v[2]] : v, najvisi = Math.max(...v);
    const razlika = Math.abs(krajnji[0] - krajnji[1]) / krajnji[0];
    const oblik = razlika <= s.tol && (!gr || v[1] > Math.max(v[0], v[2]));
    const poslednji = f.vrhovi.at(-1), potvrda = c.findIndex((x, i) => i > poslednji && x < f.vrat);
    const h = najvisi - f.vrat, cilj = f.vrat - h, stop = Math.ceil(v.at(-1) + 1);
    const markers = f.vrhovi.map((i, j) => ({i, y: c[i], type: 'down', color: pgPalette.down, label: f.oznake[j]}));
    if (potvrda > 0 && oblik) markers.push({i: potvrda, y: c[potvrda], type: 'x', color: pgPalette.d});
    const hlines = [{y: f.vrat, color: pgPalette.d, dash: [], label: 'linija vrata ' + num(f.vrat)}];
    if (oblik) hlines.push({y: stop, color: pgPalette.down, label: 'stop ' + num(stop)});
    if (s.cilj && oblik) hlines.push({y: cilj, color: pgPalette.b, label: 'cilj ' + num(cilj)});
    pgChart(root.querySelector('[data-c]'), {height: 320, n: c.length, panels: [{lines: [{values: c, color: pgPalette.a, width: 2}], hlines, markers, min: Math.min(...c, cilj) - 1, max: Math.max(...c, stop) + 4, fmt: x => pgFix(x, 0)}]});
    const ulaz = potvrda > 0 ? c[potvrda] : NaN;
    root.querySelector('[data-read]').innerHTML = pgReadout([
      [gr ? 'Ramena se razlikuju' : 'Vrhovi se razlikuju', pgPct(razlika, 2), oblik ? '' : 'neg'],
      ['Visina formacije', num(h)],
      ['Status', !oblik ? 'nije formacija po vašoj definiciji' : potvrda > 0 ? 'potvrđena na sveći ' + (potvrda + 1) : 'nije potvrđena', !oblik || potvrda < 0 ? 'neg' : 'pos'],
      ['Odnos nagrade i rizika', oblik && potvrda > 0 ? pgFix((ulaz - cilj) / (stop - ulaz), 2) : '-']
    ]);
    root.querySelector('[data-f]').textContent = !oblik
      ? `Razlika od ${pgPct(razlika, 2)} veća je od dozvoljene, pa po ovoj definiciji formacije nema. Granicu zapišite pre gledanja grafikona, jer se inače pomera dok oblik ne proradi.`
      : potvrda < 0
        ? 'Oblik postoji, ali cena se nikada nije zatvorila ispod linije vrata, pa je ovo bila konsolidacija unutar rastućeg trenda, a ne preokret.'
        : `Ulaz na prvom zatvaranju ispod linije vrata je ${pgFix(ulaz, 1)}, stop iznad poslednjeg vrha je ${num(stop)}, a cilj ${num(cilj)}. Cilj je okvir za plan, pa ga uporedite sa prvom sledećom zonom podrške.`;
  })
};

/* P7 · Laboratorija preokreta sveću po sveću, iz technical-lab.js */
stepWidgets.preokret = {render: () => renderMarketLab(), bind: () => bindMarketLab()};
Object.assign(dopuna, {
  '2-1/c1': {
    primer: {
      naslov: 'Tri vremenska okvira',
      koraci: [
        'Na nedeljnom grafikonu akcija u poslednjih godinu dana pravi vrhove na 92, 98 i 105 i dna na 80, 86 i 93, pa je dugoročna struktura uzlazna.',
        'Na dnevnom grafikonu cena poslednje dve nedelje pada sa 105 na 97. Dno od 97 i dalje je iznad nedeljnog dna od 93, pa je to korekcija unutar rastućeg trenda.',
        'Na satnom grafikonu cena je poslednjeg dana prestala da pravi niža dna i probila je kratku liniju pada.',
        'Kupovina ima smisla tek sada, kada se signal na nižem okviru poklapa sa smerom višeg, a stop se postavlja ispod nedeljnog dna od 93.'
      ],
      zakljucak: 'Usklađivanje vremenskih okvira smanjuje broj ulaza protiv glavnog trenda, ali ne garantuje uspeh, pa nivo na kome je ideja pogrešna i dalje određujete unapred.'
    },
    citanje: [
      'Osenčeni deo grafikona je ono što je poznato do izabrane sveće. Trouglovi označavaju potvrđene vrhove i dna, a ljubičaste tačke sveće na kojima je svaka tačka potvrđena.',
      'Isprekidane linije pokazuju poslednji potvrđeni vrh i poslednje potvrđeno dno, čije vrednosti vidite i ispod grafikona. Zatvaranje ispod tog dna narušava uzlaznu strukturu.',
      'Razmak između trougla i ljubičaste tačke uvek je k sveća. To kašnjenje nosi svako pravilo zasnovano na swing tačkama.'
    ]
  },
  'p7-anatomija': {
    teorija: [],
    primer: {
      naslov: 'Kada sveća ispunjava dve definicije',
      uvod: 'Sveća ima O = 50, H = 51, L = 44 i C = 50.6, a granica za doji iznosi 10% raspona.',
      koraci: [
        'Raspon je 51 − 44 = 7, a telo 50.6 − 50 = 0.6, odnosno oko 8.6% raspona.',
        'Gornja senka je 51 − 50.6 = 0.4, a donja 50 − 44 = 6.',
        'Telo je ispod granice od 10%, pa je sveća doji. Gornja senka je kratka, a donja duga, pa je to dragonfly doji.',
        'Donja senka je deset puta duža od tela, a gornja je kratka, pa ista sveća ispunjava i uslov za hammer.',
        'Redosled provere odlučuje koje ime sveća dobija. Konstruktor ispod prvo proverava doji, pa ovu sveću prikazuje kao dragonfly doji.'
      ],
      zakljucak: 'Kada obrasce prepoznaje program, redosled uslova je deo definicije, pa ga zapišite zajedno sa granicama.'
    },
    citanje: [
      'Sveća se crta prema vrednostima sa klizača, a možete je menjati i prevlačenjem tačaka O, H, L i C mišem. Brojevi ispod sveće prikazuju raspon, telo i senke, pa svaku promenu oblika možete da proverite računom.',
      'Ispod sveće su ime oblika i kratko tumačenje. Pratite koja promena prva menja ime, jer je to granica koju vaša definicija mora precizno da zapiše.',
      'Povećajte granicu za doji i uočite da sve više sveća postaje doji. Preširoka granica čini obrazac čestim, ali on tada nosi sve manje informacija.'
    ]
  },
  '2-3/c2': {
    primer: {
      naslov: 'Piercing ili engulfing',
      uvod: 'Prethodna sveća ima O = 105 i C = 100, a naredna otvara na 99 i zatvara na 103.',
      koraci: [
        'Sredina prethodnog tela je (105 + 100) / 2 = 102.5, a zatvaranje od 103 je iznad nje.',
        'Drugo telo, od 99 do 103, ne obuhvata celo prvo telo, od 100 do 105, jer se završava ispod 105.',
        'Obrazac je zato piercing, a ne engulfing. Da je druga sveća zatvorila na 105 ili više, bio bi engulfing.',
        'Pre konačne klasifikacije proverite i pad koji je prethodio ovim svećama, jer bez njega nijedno od ova dva imena nema smisla.'
      ],
      zakljucak: 'Kada obrasce prepoznaje program, granice poput sredine tela i jednakih cena moraju biti zapisane, inače će dva analitičara istu seriju označiti različito.'
    },
    citanje: [
      'Sveće prikazuju pad, engulfing na sveći 8 i potvrdu na sveći 9. Isprekidane linije označavaju ulaz, stop i sledeći otpor, a vrednost svake piše uz desnu ivicu grafikona.',
      'Promenite način ulaza i pratite kako se pri istom otporu menjaju rizik i odnos nagrade i rizika.',
      'Spuštajte otpor i nađite nivo na kome obrazac prestaje da bude dobar ulaz. Taj nivo zavisi od cene ulaza, a ne od oblika sveća.'
    ]
  },
  'p7-skener': {
    citanje: [
      'Grafikon označava mesta gde su pronađeni obrasci, a tabela za svaki uslov prikazuje broj slučajeva, prosečnu promenu i interval od ±2 standardne greške (eng. Standard Error, SE).',
      'Red Svi barovi je osnova za poređenje. Obrazac je zanimljiv samo ako se njegov prosek jasno razlikuje od osnove.',
      'Udeo rasta iznad 50% sam po sebi nije dovoljan, jer i nasumična serija može dati 55% na malom broju slučajeva.',
      'Promenite seriju i uočite kako se rezultati menjaju. Ako se zaključak menja sa svakom serijom, obrazac nema stabilnu prednost.'
    ]
  },
  '2-1/c2': {
    primer: {
      naslov: 'Filter u procentima ili u ATR',
      uvod: 'Zona otpora je od 104 do 105, ATR iznosi 1.0, a sveća se zatvara na 105.3.',
      koraci: [
        'Filter od 0.3% daje prag 105 · 1.003 = 105.315, pa zatvaranje od 105.3 nije proboj.',
        'Filter od četvrtine ATR daje prag 105 + 0.25 · 1.0 = 105.25, pa ista sveća jeste proboj.',
        'Dva pravila sa naizgled sličnim pragom daju različite signale, pa se u izveštaju navodi i vrsta filtera, a ne samo njegova veličina.'
      ],
      zakljucak: 'Filter izražen preko ATR prilagođava se volatilnosti, pa je pogodniji kada isto pravilo primenjujete na mirne i nemirne periode.'
    },
    citanje: [
      'Osenčena traka je zona otpora od 104 do 105. Trouglovi ispod sveća označavaju signale izabranog pravila, a njihova boja, kao u legendi, pokazuje da li se proboj održao ili je bio lažan.',
      'Lažnim se smatra signal posle koga se cena u naredne tri sveće zatvori ispod 104. Pređite mišem preko sveće da vidite njene četiri cene.',
      'Donji panel prikazuje relativni obim. Istaknuti stubići označavaju dane sa obimom za najmanje 50% većim od proseka.'
    ]
  },
  '2-3/c3': {
    primer: {
      naslov: 'Dvostruki vrh koji još nije potvrđen',
      uvod: 'Vrhovi su na 110 i 109, dno između njih na 100, a poslednje zatvaranje na 101.',
      koraci: [
        'Vrhovi se razlikuju za |110 − 109| / 110 ≈ 0.9%, pa oblik ispunjava uslov sličnosti od 2%.',
        'Linija vrata je na 100, a zatvaranje od 101 je iznad nje, pa formacija još nije potvrđena.',
        'Ako se sledeća sveća zatvori na 99, formacija je potvrđena, visina je 110 − 100 = 10, a cilj 90.',
        'Ako cena umesto toga ponovo pređe 110, oblik je bio zastoj u trendu, a postojeća kupovna pozicija ostaje otvorena uz stop ispod 100.'
      ],
      zakljucak: 'Do potvrde formacija je samo jedna od mogućih priča, pa se pre zatvaranja ispod linije vrata menja samo zaštita postojeće pozicije, a ne smer trgovanja.'
    },
    citanje: [
      'Trouglovi označavaju vrhove, odnosno ramena i glavu, a puna horizontalna linija je linija vrata. Krstić označava prvo zatvaranje ispod linije vrata, odnosno potvrdu.',
      'Isprekidane linije su stop iznad poslednjeg vrha i projektovani cilj. Obe se prikazuju samo kada oblik ispunjava vašu definiciju.',
      'Smanjujte dozvoljenu razliku vrhova i pratite trenutak kada formacija nestaje. Tako vidite koliko zaključak zavisi od granice koju ste sami izabrali.'
    ]
  },
  '2-5/c1': {
    primer: {
      naslov: 'Dnevnik jednog preokreta',
      koraci: [
        'Sveće 1 do 3 su duge rastuće sveće sa zatvaranjima blizu maksimuma, pa je trend jak.',
        'Sveća 4 je rastuća, ali sa upola manjim telom i dugom gornjom senkom, što je prvi znak da prodavci vraćaju cenu.',
        'Sveća 5 je doji na novom maksimumu, pa kupci više ne uspevaju da zatvore više.',
        'Sveća 6 je opadajuća i zatvara ispod tela sveće 4, a sveća 7 probija dno pre sveće 4, čime je preokret potvrđen.'
      ],
      zakljucak: 'Svaka sveća menja procenu, ali tek potvrda daje signal, a do tada je smisleno samo pooštriti zaštitu postojeće pozicije.'
    },
    citanje: [
      'Laboratorija otkriva sveće jednu po jednu, pa pre svakog otkrivanja izaberite hipotezu i zapišite zašto.',
      'Pređite mišem preko sveće da vidite otvaranje, maksimum, minimum i zatvaranje, a zatim uporedite telo i senke sa prethodnom svećom.',
      'Kada se vratite na signalnu sveću, uporedite svoje beleške sa onim što se zaista desilo i označite gde ste promenili mišljenje.'
    ]
  }
});
/* Obrasci od tri i više sveća, prozori i obrasci nastavka*/
Object.assign(koraci, {
  'p7-vise-sveca': {
    theory: [
      "**Zvezda (star)** je sveća sa malim telom koje ne dodiruje telo prethodne duge sveće. Posle duge sveće u smeru trenda ona pokazuje da se snaga trenda malo istrošila, jer kupci i prodavci više nisu jasno podeljeni. Zvezda sama nije signal obrta, već prvi nagoveštaj koji se potvrđuje trećom svećom.",
      "**Morning star** je obrt na dnu u tri sveće. Prva je duga crna sveća, druga je zvezda sa malim telom, treća je bela sveća čije telo duboko ulazi u telo prve. Evening star je obrnuta slika na vrhu, u kojoj posle duge bele sveće i zvezde dolazi crna sveća koja zatvara duboko u telo prve. Imena potiču od planete Venere, koja se kao jutarnja zvezda vidi pred izlazak sunca, a kao večernja posle zalaska.",
      "Idealna zvezda ima **prazninu** između tela prve i druge sveće, a i između druge i treće. Druga praznina se retko viđa i nije neophodna. Odlučujuće je da druga sveća bude spinning top, a da treća sveća zatvori duboko u telo prve. Pouzdanije su situacije u kojima se tela ne preklapaju, u kojima treća sveća zatvara duboko u prvo telo i u kojima je obim mali na prvoj, a velik na trećoj sveći.",
      "Ako je druga sveća doji, obrazac se zove **morning doji star** ili evening doji star. Ako se pritom senke doji sveće ne dodiruju sa senkama prve i treće sveće, nastaje abandoned baby, što je ekvivalent zapadnjačkog ostrvskog vrha ili dna u kome je ostrvo doji. To je veoma redak obrazac.",
      "**Three white soldiers** su tri duge bele sveće sa sve višim zatvaranjima. Svaka se otvara unutar ili blizu tela prethodne i zatvara na maksimumu ili blizu njega. Posle pada ili mirnog perioda to je znak snage. Ako druga i treća, ili samo treća, pokazuju slabljenje (sve manja tela ili duge gornje senke), to je advance block i znak da se rast zaglavljuje, pa dugu poziciju treba zaštititi. Three black crows su ogledalo, tri duge crne sveće koje zatvaraju na minimumu ili blizu njega posle dužeg rasta.",
      "**Tweezers top i tweezers bottom** su dve sveće sa istim maksimumom ili istim minimumom. Na dnevnom grafikonu isti maksimum dva dana sam po sebi ne znači ništa, pa se obrazac uzima u obzir samo uz posebnu kombinaciju, na primer duga sveća pa mala sveća (harami), hanging man, shooting star ili varijacija dark cloud cover. Na nedeljnim i mesečnim grafikonima dva uzastopna ista ekstrema mogu da budu značajna i bez dodatne potvrde.",
      "**Prozor (window)** je praznina između dve sveće koja uključuje i senke. U rising window minimum današnje sveće leži iznad maksimuma jučerašnje, u falling window maksimum današnje sveće leži ispod jučerašnjeg minimuma. Prozor određuje trend i služi kao podrška ili otpor. Pad se poništava tek zatvaranjem iznad vrha falling window, a rast zatvaranjem ispod dna rising window. Kad se prozor i drugi obrazac sukobe (na primer hammer unutar falling window), prednost se daje prozoru.",
      "**Rising three methods** je obrazac nastavka rasta. Počinje dugom belom svećom, zatim sledi grupa malih tela (idealno tri, ali su dva do pet prihvatljiva) koja ostaju unutar raspona prve sveće, uključujući senke, a završava se jakom belom svećom koja zatvara iznad zatvaranja prve. Idealna mala tela su crna. Falling three methods je ogledalo posle duge crne sveće. Obrazac je pauza u trendu, slično zapadnjačkoj zastavi ili zastavici, a zakazuje se tek na trećoj sveći. Zato ulaz na završetku obrasca može imati loš odnos rizika i nagrade."
    ],
    table: {
      headers: ['Obrazac', 'Preduslov', 'Uslovi', 'Signal'],
      rows: [
        ['Morning star', 'Silazni trend', 'Duga crna, mala sveća bez dodira tela, bela sveća duboko u prvo telo', 'Obrt naviše'],
        ['Evening star', 'Uzlazni trend', 'Duga bela, mala sveća bez dodira tela, crna sveća duboko u prvo telo', 'Obrt naniže'],
        ['Abandoned baby', 'Trend pre doji sveće', 'Doji čije se senke ne dodiruju sa senkama susednih sveća', 'Redak obrt'],
        ['Three white soldiers', 'Pad ili miran period', 'Tri duge bele sveće, rastuća zatvaranja, zatvaranje blizu maksimuma', 'Snaga rasta'],
        ['Three black crows', 'Zreo rast', 'Tri duge crne sveće, opadajuća zatvaranja, zatvaranje blizu minimuma', 'Slabost, pad'],
        ['Tweezers top ili bottom', 'Trend pre dve sveće', 'Isti maksimum ili minimum uz posebnu kombinaciju sveća', 'Mogući obrt'],
        ['Rising ili falling window', 'Bilo koji', 'Praznina uključujući senke između dve sveće', 'Nastavak trenda, prozor je podrška ili otpor'],
        ['Rising three methods', 'Uzlazni trend', 'Duga bela, 2 do 5 malih tela unutar njenog raspona, jaka bela iznad prvog zatvaranja', 'Nastavak rasta'],
        ['Falling three methods', 'Silazni trend', 'Duga crna, 2 do 5 malih tela unutar njenog raspona, jaka crna ispod prvog zatvaranja', 'Nastavak pada']
      ]
    },
    formulas: [
      ['Telo sveće', 'telo = |C − O|', 'Meri snagu sesije, a malo telo je ono koje je malo u odnosu na raspon H − L'],
      ['Sredina tela prve sveće', 'S = (O₁ + C₁) / 2', 'Radna konvencija za pojam duboko ulazi, treća sveća zatvara iznad S kod morning star ili ispod S kod evening star'],
      ['Rising window', 'L(t) > H(t − 1)', 'Zona prozora je od H(t − 1) do L(t), a ona je podrška'],
      ['Falling window', 'H(t) < L(t − 1)', 'Zona prozora je od H(t) do L(t − 1), a ona je otpor'],
      ['Rising three methods', 'C₅ > C₁ ∧ max(O₂..₄, C₂..₄) ≤ H₁ ∧ min(O₂..₄, C₂..₄) ≥ L₁', 'Prva sveća je duga bela, tri srednja tela su unutar njenog raspona, peta zatvara iznad prvog zatvaranja']
    ],
    exampleIntro: ['Morning star na cenama u kojima je pad trajao nekoliko dana. Sveća 1 ima O = 105, H = 106, L = 97, C = 98. Sveća 2 ima O = 97, H = 98, L = 95, C = 96.5. Sveća 3 ima O = 97.5, H = 103, L = 97, C = 102.'],
    guided: [
      ['Proverite trend pre obrasca.', 'Obrazac se traži posle pada, jer je morning star obrt na dnu. Bez prethodnog pada isti niz sveća nema isto značenje.'],
      ['Proverite prvu sveću.', 'Telo je |98 − 105| = 7, a raspon H − L = 9, pa je sveća duga i crna. Ona dokazuje da su prodavci u kontroli.'],
      ['Proverite zvezdu.', 'Telo druge sveće je |96.5 − 97| = 0.5, što je malo u odnosu na prvo telo od 7. Njeno telo (96.5 do 97) ne dodiruje telo prve (98 do 105), jer je 97 manje od 98.'],
      ['Proverite treću sveću.', 'Bela je (97.5 < 102). Sredina prvog tela je S = (105 + 98) / 2 = 101.5, a zatvaranje 102 je iznad nje, pa treća sveća ulazi duboko u prvo telo.'],
      ['Odredite podršku.', 'Najniži minimum tri sveće je 95 i smatra se podrškom. Stop se stavlja ispod njega.'],
      ['Proverite ulaz.', 'Obrazac je gotov tek na zatvaranju treće sveće na 102. Ulaz po toj ceni sa stopom na 94.5 nosi rizik 7.5, a do prvog otpora na 105 ostaje 3. Odnos je loš, pa se razmatra čekanje na povratak ka podršci.']
    ],
    experiment: [
      'Na grafikonu EUR/USD ili SPY pronađite jedan primer morning star ili evening star. Označite pet stvari, trend pre obrasca, telo prve sveće, telo zvezde, sredinu prvog tela i zatvaranje treće sveće. Zatim izračunajte rizik do minimuma obrasca i razmak do prvog otpora ili podrške, pa odlučite da li bi ulaz na zatvaranju treće sveće imao smisla.'
    ],
    practice: [
      'Obrazac od tri sveće ima i svoje ograničenje, jer je potvrđen **tek na zatvaranju poslednje sveće**, pa se deo kretanja već dogodio. Ovo posebno važi za morning star, three black crows i rising three methods, pa se preporučuje da se sačeka korekcija ka podršci obrasca ili da se uporedi mogući profit sa rizikom do minimuma prve sveće.',
      'Na deviznom tržištu, na mnogim indeksima i na kratkim intradnevnim grafikonima otvaranje je često blizu prethodnog zatvaranja, pa praznine među telima nisu merilo. U tim slučajevima dozvoljeno je da se tela dodiruju.',
    ]
  }
});

/* ===== Zvezde i metode od tri sveće ===== */
(function () {
  const mir = (r, c) => r && [2 * c - r[0], 2 * c - r[2], 2 * c - r[1], 2 * c - r[3]];
  const zaokruzi = r => r.map(v => Math.round(v * 100) / 100);
  stepWidgets.zvezdaSvece = {
    render: key => pgShell(key, 'Morning star i evening star, koliko je obrazac ispunjen', 'zvezda, praznina, dubina i odnos nagrade i rizika', [
      ['select', 'smer', 'Obrazac', [['gore', 'Morning star posle pada'], ['dole', 'Evening star posle rasta']], 'gore'],
      ['range', 'zvezda', 'Telo zvezde u odnosu na telo prve sveće', 3, 80, 1, 12, 'p0'],
      ['range', 'razmak', 'Praznina između tela prve i druge sveće', -30, 40, 1, 15, 'p0'],
      ['range', 'dubina', 'Koliko treća sveća ulazi u telo prve', 0, 110, 1, 75, 'p0']
    ], `<canvas class="ta-canvas" data-c aria-label="Tri sveće obrasca zvezde sa ulazom, stopom i prvim otporom ili podrškom"></canvas>
       ${pgLegend([['Ulaz na zatvaranju treće sveće', pgPalette.a], ['Stop ispod ili iznad obrasca', pgPalette.down], ['Početak prve sveće', pgPalette.b]])}
       <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
    bind: key => pgWire(key, (root, s) => {
      const t1 = 7, gore = s.smer === 'gore';
      // morning star se računa na rastućem prikazu pada, a evening star je njegovo ogledalo oko sredine prve sveće
      const c1 = 98, o1 = 105, telo = s.zvezda / 100 * t1, razmak = s.razmak / 100 * t1;
      const zTop = c1 - razmak, zBot = zTop - telo;
      const r1 = [o1, o1 + 1, c1 - 1, c1];
      const r2 = [zTop, zTop + 0.6, zBot - 0.6, zBot];
      const c3 = c1 + s.dubina / 100 * t1;
      const r3 = [zBot + 0.2, Math.max(c3, zBot) + 0.5, Math.min(zBot, c3) - 0.4, c3];
      const pre = [[115, 116, 111.5, 112], [112, 113, 108.5, 109], [109, 110, 104.5, 105.4]];
      let sv = [...pre, r1, r2, r3];
      const sredina = (o1 + c1) / 2;
      const ulaz = c3, nizak = Math.min(r1[2], r2[2], r3[2]), stop = nizak - 0.5, ref = o1;
      let ulazP = ulaz, stopP = stop, refP = ref, sredinaP = sredina;
      if (!gore) { const c = 101.5; sv = sv.map(r => zaokruzi(mir(r, c))); ulazP = 2 * c - ulaz; stopP = 2 * c - stop; refP = 2 * c - ref; sredinaP = 2 * c - sredina; }
      else sv = sv.map(zaokruzi);
      const rizik = Math.abs(ulazP - stopP), prostor = Math.abs(refP - ulazP);
      const mala = telo <= 0.3 * t1, bezDodira = razmak > 0, duboko = s.dubina > 50;
      const ispunjen = mala && duboko;
      pgChart(root.querySelector('[data-c]'), {height: 320, n: sv.length, panels: [{candles: sv, fmt: v => pgFix(v, 0),
        label: gore ? 'Pad, zvezda i bela sveća' : 'Rast, zvezda i crna sveća',
        hlines: [{y: ulazP, color: pgPalette.a, label: 'ulaz ' + pgFix(ulazP, 1)}, {y: stopP, color: pgPalette.down, label: 'stop ' + pgFix(stopP, 1)}, {y: refP, color: pgPalette.b, label: 'početak prve sveće ' + pgFix(refP, 1)}],
        markers: [{i: 4, y: gore ? sv[4][2] - 0.8 : sv[4][1] + 0.8, type: gore ? 'up' : 'down', color: pgPalette.d}]}]});
      root.querySelector('[data-read]').innerHTML = pgReadout([
        ['Telo zvezde je malo (do 30% prvog tela)', mala ? 'Da' : 'Ne', mala ? '' : 'neg'],
        ['Treća sveća zatvara preko sredine prvog tela', duboko ? 'Da' : 'Ne', duboko ? '' : 'neg'],
        ['Tela se ne dodiruju', bezDodira ? 'Da' : 'Ne'],
        ['Rizik do stopa', pgFix(rizik, 1)],
        ['Prostor do početka prve sveće', pgFix(prostor, 1)],
        ['Odnos prostora i rizika', pgFix(prostor / rizik, 2)]
      ]);
      root.querySelector('[data-f]').textContent = !mala
        ? 'Druga sveća nema malo telo, pa nije zvezda i ovo nije morning ni evening star.'
        : !duboko
          ? 'Treća sveća ne ulazi dovoljno duboko u telo prve, pa obrazac nije potvrđen i bolje je čekati.'
          : prostor / rizik < 1
            ? 'Obrazac je ispunjen, ali je do prve prepreke manje prostora nego rizika. Zato se preporučuje da se sačeka povratak ka podršci obrasca.'
            : 'Obrazac je ispunjen i ostavlja više prostora nego rizika. Praznina među telima i dubina treće sveće samo povećavaju verovatnoću, ne garantuju ishod.';
    })
  };

  stepWidgets.metodeSvece = {
    render: key => pgShell(key, 'Rising three methods i falling three methods', 'pauza u trendu, broj malih sveća i poslednja sveća', [
      ['select', 'smer', 'Obrazac', [['gore', 'Rising three methods'], ['dole', 'Falling three methods']], 'gore'],
      ['range', 'broj', 'Broj malih sveća', 1, 6, 1, 3, 'raw'],
      ['range', 'izlazak', 'Koliko jedna mala sveća izlazi iz raspona prve', 0, 4, 0.5, 0, 'd1'],
      ['range', 'zatvaranje', 'Zatvaranje poslednje sveće u odnosu na zatvaranje prve', -4, 6, 0.5, 3, 'd1']
    ], `<canvas class="ta-canvas" data-c aria-label="Duga sveća, grupa malih sveća unutar njenog raspona i poslednja sveća obrasca tri metode"></canvas>
       ${pgLegend([['Zatvaranje prve sveće', pgPalette.b], ['Stop na dnu raspona prve sveće', pgPalette.down]])}
       <div class="ta-readout" data-read></div><p class="ta-feedback" data-f></p>`),
    bind: key => pgWire(key, (root, s) => {
      const gore = s.smer === 'gore';
      const o1 = 100, c1 = 110, h1 = 111, l1 = 99;
      const pre = [[90, 93, 89, 92], [92, 96, 91, 95], [95, 100.5, 94, 99.6]];
      const male = [];
      for (let k = 0; k < s.broj; k++) {
        const vrh = 108.4 - k * 0.8, o = k % 2 === 0 ? vrh : vrh - 1.2, c = k % 2 === 0 ? vrh - 1.2 : vrh;
        male.push([o, Math.max(o, c) + 0.5, Math.min(o, c) - 0.5, c]);
      }
      if (male.length && s.izlazak > 0) { const m = male[male.length - 1]; m[2] = l1 - s.izlazak; }
      const posl = male.length ? male[male.length - 1][3] : c1 - 1.5;
      const c5 = c1 + s.zatvaranje;
      const r5 = [posl + 0.4, Math.max(c5, posl) + 0.5, posl - 0.2, c5];
      let sv = [...pre, [o1, h1, l1, c1], ...male, r5];
      let linije = [c1, h1, l1];
      if (!gore) { const c = 104.5; sv = sv.map(r => zaokruzi(mir(r, c))); linije = linije.map(v => 2 * c - v); }
      else sv = sv.map(zaokruzi);
      const unutra = male.every(r => r[2] >= l1 && r[1] <= h1 + 0.6);
      const brojOk = s.broj >= 2 && s.broj <= 5;
      const zatvOk = s.zatvaranje > 0;
      const ulaz = gore ? c5 : 2 * 104.5 - c5, stop = linije[2];
      const rizik = Math.abs(ulaz - stop);
      pgChart(root.querySelector('[data-c]'), {height: 320, n: sv.length, panels: [{candles: sv, fmt: v => pgFix(v, 0),
        label: gore ? 'Rast, pauza i nastavak' : 'Pad, pauza i nastavak',
        hlines: [{y: linije[0], color: pgPalette.b, label: 'zatvaranje prve ' + pgFix(linije[0], 1)}, {y: linije[2], color: pgPalette.down, label: 'stop ' + pgFix(linije[2], 1)}]}]});
      root.querySelector('[data-read]').innerHTML = pgReadout([
        ['Male sveće unutar raspona prve', unutra ? 'Da' : 'Ne', unutra ? '' : 'neg'],
        ['Broj malih sveća od 2 do 5', brojOk ? 'Da' : 'Ne', brojOk ? '' : 'neg'],
        [gore ? 'Poslednja zatvara iznad zatvaranja prve' : 'Poslednja zatvara ispod zatvaranja prve', zatvOk ? 'Da' : 'Ne', zatvOk ? '' : 'neg'],
        ['Rizik do kraja raspona prve sveće', pgFix(rizik, 1)]
      ]);
      root.querySelector('[data-f]').textContent = !unutra
        ? 'Jedna mala sveća izlazi iz raspona prve sveće. Tada se ne radi o pauzi unutar iste borbe, pa obrazac nije ispunjen.'
        : !brojOk
          ? 'Dve do pet malih sveća je prihvatljivo, a idealno je tri. Sa ovim brojem obrazac nije ispunjen.'
          : !zatvOk
            ? 'Poslednja sveća ne probija zatvaranje prve, pa nastavak trenda nije potvrđen.'
            : 'Obrazac je ispunjen. Uočite da je ulaz tek na kraju obrasca, pa je rizik do kraja raspona prve sveće velik. Isplati se samo ako je sledeći otpor dovoljno daleko.';
    })
  };
})();


/* Raspored po pojmovima */
Object.assign(raspored, {
  '2-1/c1': [
    ['Swing vrh i swing dno', 'p0', 'f0'],
    ['Kada tačka postaje poznata', 'p1', 'f1'],
    ['Struktura trenda', 'p2', 'f2 f3'],
    ['Vremenski okvir', 'p3'],
    ['Logaritamska osa', 'p4'],
    ['Primena', 'p5']
  ],
  '2-1/c2': [
    ['Podrška i otpor', 'p0 p1'],
    ['Proboj i lažni proboj', 'p2', 'f0 f1'],
    ['Obim kao dodatna provera', 'p3', 'f2'],
    ['Zamena uloga nivoa', 'p4 p5']
  ],
  'p7-anatomija': [
    ['Četiri cene jedne sveće', 'p0'],
    ['Telo, senke i raspon', 'p1', 'f0 f1 f2', 'p2'],
    ['Doji', 'p3', 'f3', 'o0'],
    ['Marubozu', 'p4'],
    ['Hammer i srodni oblici', 'p5', 'f4'],
    ['Sveća nije gotov signal', 'p6']
  ],
  '2-3/c2': [
    ['Engulfing', 'p0', 'f0'],
    ['Srodni obrasci', 'p1', 'f1 f2', 'p2'],
    ['Potvrda i njena cena', 'p3', 'f3 f4'],
    ['Obrasci na deviznom tržištu', 'p4 p5']
  ],
  '2-3/c3': [
    ['Dvostruki vrh i dvostruko dno', 'p0 p1', 'f1'],
    ['Glava i ramena', 'p2'],
    ['Zadata sličnost vrhova', 'p3', 'f0'],
    ['Plan iz formacije', 'p4', 'f2 f3'],
    ['Srodne figure i provera', 'p5 p6']
  ],
  '2-5/c1': [
    ['Tri faze preokreta', 'p0', 'f0'],
    ['Pravila za prepoznavanje sveća', 'p1', 'f1'],
    ['Potvrda i poništenje', 'p2', 'f2 f3'],
    ['Beleženje ishoda', 'p3 p4']
  ],
  'p7-skener': [
    ['Šta radi skener', 'p0', 'p1', 'f0'],
    ['Ishod i osnova za poređenje', 'p2', 'f1'],
    ['Koliko je prosek pouzdan', 'p3', 'f2 f3'],
    ['Zamke pri proveri', 'p4 p5']
  ],
  'p7-vise-sveca': [
    ['Zvezda', 'p0', 'f0'],
    ['Morning star i evening star', 'p1 p2', 'f1', 'p3'],
    ['Tri vojnika i tri vrane', 'p4'],
    ['Tweezers', 'p5'],
    ['Prozor', 'p6', 'f2 f3'],
    ['Metode od tri sveće', 'p7', 'f4'],
    ['Pregled obrazaca', 'o0', 'p8 p9']
  ]
});
