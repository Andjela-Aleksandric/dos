/* Dopuna lekcija, drugi deo: finansijska tržišta, sveće i tehnički indikatori. */
Object.assign(dopuna, {
  'trzista-vreme': {
    teorija: [
      'Vremenska vrednost novca polazi od toga da dinar danas vredi više od dinara sutra, jer se današnji dinar može uložiti i doneti prinos, a uz to je izvestan, dok je budući izložen riziku i inflaciji. Diskontovanje je postupak kojim se budući novčani tok svodi na današnju vrednost, pa omogućava poređenje iznosa koji dospevaju u različitim trenucima.',
      'Diskontna stopa nije proizvoljan broj, već zahtevani prinos koji odražava cenu novca bez rizika i premiju za rizik konkretnog ulaganja. Što je ulaganje rizičnije, to je diskontna stopa viša, a sadašnja vrednost istog budućeg iznosa niža, pa je diskontovanje u osnovi svakog vrednovanja hartija od vrednosti.'
    ],
    formule: [
      ['Buduća vrednost', 'FV = PV · (1 + r)ⁿ'],
      ['Sadašnja vrednost', 'PV = FV / (1 + r)ⁿ'],
      ['Neprekidno ukamaćivanje', 'FV = PV · e^(r·n)'],
      ['Realna stopa (Fišer)', '1 + r_real = (1 + r_nom) / (1 + π)', 'π je stopa inflacije']
    ],
    primer: {
      naslov: 'Još jedan primer: ponuda sa isplatom za dve godine',
      uvod: 'Nudi vam se 120.000 dinara za dve godine ili 100.000 dinara danas, a zahtevani prinos iznosi 8% godišnje.',
      koraci: [
        'Sadašnja vrednost buduće isplate iznosi 120.000 / 1,08² = 120.000 / 1,1664 ≈ 102.881 dinar.',
        'Pošto je 102.881 veće od 100.000, odložena isplata je bolja pri stopi od 8%.',
        'Pri stopi od 10% sadašnja vrednost pada na 120.000 / 1,21 ≈ 99.174 dinara, pa bolja postaje današnja isplata.',
        'Prelomna stopa za koju su ponude jednake iznosi √1,2 − 1 ≈ 9,54% godišnje.'
      ],
      zakljucak: 'Odluka ne zavisi samo od iznosa, već i od zahtevanog prinosa, pa je izbor diskontne stope jednako važan kao i sami novčani tokovi.'
    },
    citanje: [
      'Sadašnja vrednost pokazuje koliko je buduća isplata vredna danas. Ako je veća od 100.000, odložena isplata je povoljnija.',
      'Pomerite diskontnu stopu i uočite da sadašnja vrednost opada nelinearno, jer stopa ulazi u imenilac.',
      'Razlika u odnosu na današnju isplatu menja znak upravo pri prelomnoj stopi, a ta stopa je interna stopa prinosa ponude.'
    ]
  },
  'trzista-nalozi': {
    teorija: [
      'Knjiga naloga je spisak svih aktivnih limitiranih naloga za kupovinu i prodaju, uređen po ceni. Najviša cena po kojoj neko želi da kupi naziva se najbolja ponuda za kupovinu (bid), a najniža cena po kojoj neko želi da proda najbolja ponuda za prodaju (ask), dok razlika između njih čini spred, koji predstavlja trošak trenutnog izvršenja.',
      'Tržišni nalog se izvršava odmah, tako što „troši“ likvidnost iz knjige, počevši od najbolje cene. Ako je nalog veći od količine na najboljem nivou, izvršava se i na narednim, lošijim nivoima, pa prosečna cena izvršenja zavisi od dubine knjige. Ova pojava naziva se uticaj na cenu i posebno je izražena kod manje likvidnih hartija, kakve su mnoge akcije na Beogradskoj berzi.'
    ],
    formule: [
      ['Spred', 'spred = Ask − Bid'],
      ['Srednja cena', 'mid = (Ask + Bid) / 2'],
      ['Prosečna cena izvršenja', 'P̄ = Σ (pₖ · qₖ) / Σ qₖ', 'zbir po nivoima koji su potrošeni'],
      ['Proklizavanje', 'slippage = P̄ − Ask', 'za tržišni nalog za kupovinu']
    ],
    primer: {
      naslov: 'Još jedan primer: kupovina 500 akcija',
      uvod: 'Na strani prodaje knjiga ima 200 akcija po 1.000, 200 po 1.005 i 400 po 1.015 dinara.',
      koraci: [
        'Prvih 200 akcija kupuje se po 1.000, sledećih 200 po 1.005, a poslednjih 100 po 1.015 dinara.',
        'Ukupan iznos je 200.000 + 201.000 + 101.500 = 502.500 dinara.',
        'Prosečna cena izvršenja je 502.500 / 500 = 1.005 dinara, što je 5 dinara ili 0,5% iznad najbolje ponude.',
        'Limitirani nalog po 1.000 dinara izbegao bi proklizavanje, ali bi bio izvršen samo za 200 akcija, a ostatak bi čekao u knjizi.'
      ],
      zakljucak: 'Izbor vrste naloga je izbor između izvesnosti izvršenja i kontrole cene.'
    },
    citanje: [
      'Leva strana knjige prikazuje kupce, a desna prodavce, pri čemu su najbolje cene najbliže sredini.',
      'Kada pošaljete tržišni nalog, pratite koje nivoe je nalog potrošio i kolika je prosečna cena u odnosu na najbolju ponudu.',
      'Povećajte količinu i uočite da prosečna cena izvršenja raste stepenasto, jer svaki novi nivo ima lošiju cenu.',
      'Posle izvršenja nova najbolja ponuda je viša, pa je vaš nalog sam pomerio tržišnu cenu.'
    ]
  },
  'trzista-ucesnici': {
    teorija: [
      'Na tržištu kapitala učestvuju emitenti, koji izdaju hartije da bi pribavili kapital, investitori, koji ulažu sredstva, i posrednici, kao što su brokeri, banke i berza, koji omogućavaju trgovanje. Regulator, u Srbiji Komisija za hartije od vrednosti, nadzire tržište kako bi zaštitio investitore i obezbedio jednak pristup informacijama.',
      'Kada investitor ulaže u stranu hartiju, njegov ukupni prinos zavisi od dva izvora rizika, od promene cene hartije u stranoj valuti i od promene deviznog kursa. Ova dva prinosa se ne sabiraju jednostavno, već se množe, pa za veće promene unakrsni član postaje primetan.'
    ],
    formule: [
      ['Prinos u domaćoj valuti', '1 + R_dom = (1 + R_str) · (1 + R_kurs)'],
      ['Približno', 'R_dom ≈ R_str + R_kurs', 'za male promene'],
      ['Unakrsni član', 'R_str · R_kurs']
    ],
    primer: {
      naslov: 'Još jedan primer: američka akcija u dinarima',
      uvod: 'Akcija na američkoj berzi poraste 12% u dolarima, a dolar u istom periodu oslabi prema dinaru za 8%.',
      koraci: [
        'Prinos u dinarima iznosi 1,12 · 0,92 − 1 = 3,04%.',
        'Približna formula daje 12% − 8% = 4%, pa je unakrsni član −0,96 procentnih poena.',
        'Ako bi dolar ojačao za 8%, prinos bi bio 1,12 · 1,08 − 1 = 20,96%.',
        'Ista akcija, sa istim rezultatom kompanije, daje domaćem ulagaču prinos između 3% i 21%, u zavisnosti od kursa.'
      ],
      zakljucak: 'Devizni rizik je zaseban izvor rizika koji se može zaštititi, ali ga ne smete zanemariti pri poređenju ulaganja.'
    },
    citanje: [
      'Prinos u domaćoj valuti je ono što ulagač zaista ostvaruje, a razlika u odnosu na prinos akcije pokazuje doprinos kursa.',
      'Postavite promenu kursa na nulu i proverite da su dva prinosa jednaka, što je dobra provera razumevanja formule.',
      'Postavite prinos akcije i promenu kursa na iste vrednosti suprotnog znaka i uočite da ukupni prinos nije nula, već blago negativan, zbog unakrsnog člana.'
    ]
  },
  'trzista-monetarno': {
    teorija: [
      'Referentna stopa utiče na uslove finansiranja, ali se promena na kredite i depozite prenosi različitom brzinom. Ako tržište poveća zahtevani prinos, uz iste novčane tokove cena obveznice pada. Reakcija akcija zavisi i od očekivane dobiti i od toga da li je odluka već bila ugrađena u cenu.',
      'Veza između kamatne stope i cene obveznice je obrnuta i nelinearna. Osetljivost cene na promenu stope meri se trajanjem (duration), koje se može tumačiti kao prosečno vreme do prijema novčanih tokova, ponderisano njihovom sadašnjom vrednošću. Što je trajanje duže, to je cena osetljivija na promenu kamatnih stopa.'
    ],
    formule: [
      ['Cena obveznice', 'P = Σₜ Cₜ / (1 + y)ᵗ + N / (1 + y)ⁿ'],
      ['Makolijevo trajanje', 'D = Σₜ t · PV(CFₜ) / P'],
      ['Modifikovano trajanje', 'D* = D / (1 + y)'],
      ['Promena cene', 'ΔP / P ≈ −D* · Δy']
    ],
    primer: {
      naslov: 'Još jedan primer: dvogodišnja obveznica',
      uvod: 'Obveznica nominalne vrednosti 1.000 isplaćuje kupon od 50 na kraju svake godine i dospeva za dve godine.',
      koraci: [
        'Pri prinosu od 5% cena iznosi 50/1,05 + 1.050/1,05² = 47,62 + 952,38 = 1.000.',
        'Pri prinosu od 6% cena iznosi 50/1,06 + 1.050/1,06² = 47,17 + 934,50 = 981,67.',
        'Trajanje pri 5% iznosi (1 · 47,62 + 2 · 952,38)/1.000 ≈ 1,95 godina, a modifikovano trajanje 1,86.',
        'Formula predviđa promenu cene od −1,86 · 1% = −1,86%, što je blizu stvarnih −1,83%.'
      ],
      zakljucak: 'Trajanje omogućava brzu procenu kamatnog rizika bez ponovnog računanja cene, a mala razlika potiče od konveksnosti.'
    },
    citanje: [
      'Sadašnje vrednosti kupona i glavnice pokazuju koliko svaki novčani tok doprinosi ceni, a njihov zbir je cena obveznice.',
      'Povećajte zahtevani prinos i uočite da isplata u drugoj godini gubi vrednost brže od kupona u prvoj, jer se diskontuje dva puta.',
      'Kada je zahtevani prinos jednak kuponskoj stopi od 5%, obveznica vredi tačno 1.000, odnosno trguje se po nominalnoj vrednosti.'
    ]
  },
  'p5-forex': {
    teorija: [
      'Na deviznom tržištu cena se uvek izražava kao odnos dve valute. U paru EUR/USD = 1,0850 bazna valuta je evro, a kotirana dolar, pa jedan evro vredi 1,0850 dolara. Kupovina para znači kupovinu bazne i istovremenu prodaju kotirane valute, pa pozicija zarađuje kada bazna valuta jača.',
      'Leveridž omogućava da se pozicija velike nominalne vrednosti otvori uz relativno mali iznos margine, ali time ne smanjuje rizik, već ga povećava, jer se dobitak i gubitak računaju na celu nominalnu vrednost. Ako gubitak smanji raspoloživa sredstva ispod zahtevanog nivoa margine, broker može automatski zatvoriti poziciju.'
    ],
    formule: [
      ['Nominalna vrednost', 'N = lotovi · 100.000 · kurs', 'u kotiranoj valuti'],
      ['Profit ili gubitak', 'P/L = Δ (u pipsima) · V_pip − spred · V_pip'],
      ['Nivo margine', 'nivo = kapital / iskorišćena margina · 100%']
    ],
    primer: {
      naslov: 'Još jedan primer: pozicija od 0,5 lota',
      uvod: 'Kupujete 0,5 lota EUR/USD po ceni Ask 1,0852, uz spred od 2 pipsa, leveridž 1:30 i račun od 5.000 USD.',
      koraci: [
        'Nominalna vrednost je 0,5 · 100.000 · 1,0852 = 54.260 USD.',
        'Potrebna margina je 54.260 / 30 ≈ 1.809 USD.',
        'Vrednost jednog pipa je 0,5 · 100.000 · 0,0001 = 5 USD, pa trošak spreda iznosi 10 USD.',
        'Ako Bid poraste za 40 pipsa, rezultat je (40 − 2) · 5 = 190 USD, odnosno 3,8% računa.',
        'Ako Bid padne za 100 pipsa, gubitak iznosi (100 + 2) · 5 = 510 USD, odnosno više od 10% računa, iako se kurs promenio manje od 1%.'
      ],
      zakljucak: 'Leveridž pretvara male promene kursa u velike promene vrednosti računa, pa veličinu pozicije treba određivati prema riziku, a ne prema raspoloživoj margini.'
    },
    citanje: [
      'Bid i Ask pokazuju po kojoj ceni možete prodati, odnosno kupiti, a njihova razlika je trošak koji plaćate odmah pri otvaranju.',
      'Vrednost jednog pipa pokazuje koliko dolara dobijate ili gubite za svaki pips pomeraja, pa je to najvažniji broj za procenu rizika.',
      'Grafikon P/L je prava linija koja ne prolazi kroz nulu, jer je pomerena za trošak spreda. Tačka preseka sa nulom pokazuje koliko pipsa cena mora da se pomeri da biste pokrili spred.',
      'Smanjite leveridž i uočite da se menja samo potrebna margina, dok P/L ostaje isti. Leveridž ne menja rizik pozicije, već samo koliko kapitala je vezano.',
      'Nivo margine ispod 100% upozorava da su gubici pojeli slobodna sredstva, a brokeri pri nivou od 50% ili manje obično zatvaraju poziciju.'
    ]
  },
  'p5-nalozi': {
    teorija: [
      'Na platformi za trgovanje nalozi se dele na tržišne, koji se izvršavaju odmah po trenutnoj ceni, i na čekajuće, koji se aktiviraju kada cena dostigne zadati nivo. Limit nalozi (Buy Limit, Sell Limit) postavljaju se na povoljniji nivo od trenutne cene i služe za ulaz po boljoj ceni, dok se stop nalozi (Buy Stop, Sell Stop) postavljaju na nepovoljniji nivo i služe za ulaz u smeru kretanja ili za ograničenje gubitka.',
      'Pri izvršenju je važno na kojoj strani se nalog aktivira. Nalog za kupovinu se izvršava po Ask ceni, a nalog za prodaju po Bid ceni, pa grafikon koji prikazuje samo Bid cene može zavarati, jer nalog za kupovinu zapravo zahteva da Ask, a ne Bid, dostigne nivo naloga. Kada cena preskoči nivo, na primer posle vikenda, stop nalog se izvršava po prvoj dostupnoj ceni, pa nastaje proklizavanje.'
    ],
    formule: [
      ['Ask cena', 'Ask = Bid + spred · veličina pipa'],
      ['Aktivacija Buy Stop', 'Ask ≥ nivo naloga'],
      ['Aktivacija Sell Stop', 'Bid ≤ nivo naloga'],
      ['Proklizavanje', 'slippage = |cena izvršenja − nivo naloga|']
    ],
    primer: {
      naslov: 'Još jedan primer: stop gubitka i vikend',
      uvod: 'Imate kupljenu poziciju i Sell Stop na 1,0800, a tržište se u petak zatvara na 1,0830.',
      koraci: [
        'Tokom vikenda objavi se loša vest, pa se tržište u ponedeljak otvara na 1,0770.',
        'Bid je već ispod nivoa naloga, pa se nalog aktivira odmah na otvaranju.',
        'Nalog se izvršava po 1,0770, a ne po 1,0800, pa proklizavanje iznosi 30 pipsa.',
        'Planirani gubitak od 30 pipsa (1,0830 − 1,0800) postao je stvarni gubitak od 60 pipsa.'
      ],
      zakljucak: 'Stop nalog ograničava gubitak samo u normalnim uslovima, a pri jazovima cene gubitak može biti znatno veći od planiranog.'
    },
    citanje: [
      'Horizontalna linija prikazuje nivo naloga, a sveće prikazuju Bid cene. Oznaka pokazuje bar na kome je nalog aktiviran.',
      'Polje „Ispravan položaj nivoa“ proverava da li je nalog postavljen na pravu stranu cene. Ako nije, platforma bi ga izvršila odmah, kao tržišni nalog.',
      'Kod naloga za kupovinu uočite da se aktivacija dešava ranije nego što bi Bid sveće sugerisale, jer Ask leži iznad Bid cene za iznos spreda.',
      'Uključite jaz i pratite polje proklizavanja. Stop nalozi u jazu dobijaju lošiju cenu, dok se limit nalozi izvršavaju po nivou naloga ili boljoj ceni.'
    ]
  },
  '2-1/c1': {
    teorija: [
      'Trend je preovlađujući smer kretanja cene u izabranom vremenskom okviru. Rastući trend se prepoznaje po nizu sve viših vrhova i sve viših dna, a opadajući po nizu sve nižih vrhova i dna. Kada vrhovi i dna nemaju jasan smer, tržište je u fazi konsolidacije, odnosno kreće se bočno.',
      'Isti instrument istovremeno može biti u rastućem trendu na nedeljnom grafikonu, a u opadajućem na satnom, pa analiza uvek počinje izborom vremenskog okvira koji odgovara horizontu odluke. Uobičajena praksa je da se smer određuje na višem okviru, a trenutak ulaza na nižem, kako se ne bi trgovalo protiv glavnog toka.'
    ],
    formule: [
      ['Rastući trend', 'Vrhₖ > Vrhₖ₋₁ i Dnoₖ > Dnoₖ₋₁'],
      ['Nagib linearnog trenda', 'b = Σ (t − t̄)(Pₜ − P̄) / Σ (t − t̄)²'],
      ['Procentualni nagib', 'nagib % = b / P̄ · 100']
    ],
    primer: {
      naslov: 'Još jedan primer: tri vremenska okvira',
      koraci: [
        'Na nedeljnom grafikonu akcija u poslednjih godinu dana pravi više vrhove na 92, 98 i 105 i viša dna na 80, 86 i 93, pa je dugoročni trend rastući.',
        'Na dnevnom grafikonu poslednje dve nedelje cena pada sa 105 na 97, što je korekcija unutar rastućeg trenda.',
        'Na satnom grafikonu cena je poslednji dan prestala da pravi niža dna i probila je kratku liniju pada.',
        'Ulaz u kupovinu ima smisla tek kada se signal na nižem okviru poklopi sa smerom višeg okvira, a zaštitni nalog postavlja se ispod dna od 93.'
      ],
      zakljucak: 'Usklađivanje vremenskih okvira smanjuje broj ulaza protiv glavnog trenda, ali ne garantuje uspeh, pa i dalje morate unapred odrediti nivo na kome je ideja pogrešna.'
    },
    citanje: [
      'Linija prikazuje cene zatvaranja, a pređite mišem preko grafikona kako biste očitali vrednost u svakoj tački.',
      'Potražite redom vrhove i dna i proverite da li je svaki naredni viši ili niži od prethodnog, jer to, a ne pojedinačna sveća, određuje trend.',
      'Mesto gde cena prvi put ne uspe da napravi novi vrh ili probije prethodno dno je prvi znak da trend slabi.'
    ]
  },
  'p7-anatomija': {
    teorija: [
      'Japanska sveća sažima trgovanje u jednom periodu kroz četiri cene, otvaranje, maksimum, minimum i zatvaranje. Telo sveće pokazuje odnos otvaranja i zatvaranja, pa govori ko je pobedio u periodu, kupci ili prodavci, dok senke pokazuju dokle je cena išla i odakle je vraćena, odnosno gde je jedna strana pokušala, ali nije uspela da zadrži cenu.',
      'Jednosvećni obrasci se definišu odnosima tela, senki i raspona. Doji ima vrlo malo telo, pa označava neodlučnost, hammer ima malo telo pri vrhu i dugu donju senku, pa pokazuje odbijanje nižih cena, a marubozu nema senke, pa pokazuje snažnu dominaciju jedne strane. Isti oblik ima različito značenje u zavisnosti od toga gde se pojavljuje, pa obrazac uvek treba tumačiti u kontekstu trenda.'
    ],
    formule: [
      ['Raspon', 'raspon = H − L']
    ],
    primer: {
      naslov: 'Još jedan primer: klasifikacija jedne sveće',
      uvod: 'Sveća ima O = 50, H = 51, L = 44 i C = 50,6.',
      koraci: [
        'Telo je |50,6 − 50| = 0,6, a raspon 51 − 44 = 7.',
        'Gornja senka je 51 − 50,6 = 0,4, a donja 50 − 44 = 6.',
        'Odnos tela i raspona je 0,6 / 7 ≈ 8,6%, pa pri toleranciji od 10% sveća ispunjava i uslov za doji.',
        'Donja senka je deset puta veća od tela, a gornja je manja od 10% raspona, pa sveća ispunjava i uslov za hammer, odnosno dragonfly doji.',
        'Ako se pojavi posle pada, tumači se kao odbijanje nižih cena, a ako se pojavi posle rasta, nosi znatno slabiju poruku.'
      ],
      zakljucak: 'Ista sveća može ispuniti više definicija, pa je važno unapred precizno zapisati pravila klasifikacije, posebno kada se obrasci prepoznaju automatski.'
    },
    citanje: [
      'Sveća na slici se crta prema vrednostima koje unesete ili prevučete mišem, a brojevi ispod prikazuju telo, senke i njihov odnos prema rasponu.',
      'Prepoznati obrasci su označeni, pa pratite kako mala promena zatvaranja može da prebaci sveću iz jedne kategorije u drugu.',
      'Povećajte toleranciju i uočite da sve više sveća postaje doji. Previsoka tolerancija čini obrazac čestim, ali bez informacije.',
      'Izaberite gotov obrazac iz liste i proverite koje uslove ispunjava, a zatim pomerite jednu cenu i pratite koji uslov prvi prestaje da važi.'
    ]
  },
  '2-3/c2': {
    teorija: [
      'Obrasci od dve sveće nose više informacija od jednosvećnih, jer pokazuju promenu odnosa snaga između dva perioda. Bikovski engulfing nastaje kada telo rastuće sveće potpuno obuhvati telo prethodne opadajuće sveće, što znači da su kupci ne samo zaustavili pad, već su cenu zatvorili iznad otvaranja prethodnog dana.',
      'Doji sam po sebi označava neodlučnost, pa ne predstavlja signal, već upozorenje da preovlađujuća strana gubi snagu. Zato se u praksi traži potvrda, odnosno naredna sveća koja se zatvara u smeru očekivanog preokreta. Potvrda smanjuje broj lažnih signala, ali pomera ulaz na kasniju i obično lošiju cenu, pa između pouzdanosti i cene ulaza uvek postoji kompromis.'
    ],
    formule: [
      ['Bikovski engulfing', 'Cₜ₋₁ < Oₜ₋₁, Cₜ > Oₜ, Oₜ ≤ Cₜ₋₁, Cₜ ≥ Oₜ₋₁'],
      ['Medveđi engulfing', 'Cₜ₋₁ > Oₜ₋₁, Cₜ < Oₜ, Oₜ ≥ Cₜ₋₁, Cₜ ≤ Oₜ₋₁'],
      ['Potvrda posle doji', 'Cₜ₊₁ > max(Oₜ, Cₜ)', 'za preokret naviše']
    ],
    primer: {
      naslov: 'Još jedan primer: engulfing sa i bez potvrde',
      koraci: [
        'Posle pada od 110 na 96, sveća ima O = 98 i C = 96, a naredna O = 95,5 i C = 99.',
        'Telo druge sveće (95,5 do 99) obuhvata telo prve (96 do 98), pa je ispunjen uslov bikovskog engulfinga.',
        'Ulaz na zatvaranju signalne sveće je po 99, a zaštitni nalog ispod minimuma obrasca, na primer 95.',
        'Ako se čeka potvrda, ulaz je tek kada sledeća sveća zatvori iznad 99, na primer po 100,5, pa je rizik do zaštitnog naloga veći za 1,5.'
      ],
      zakljucak: 'Potvrda menja odnos nagrade i rizika, pa je pri testiranju strategije potrebno proveriti obe varijante na istim podacima.'
    },
    citanje: [
      'Sveće na grafikonu prikazuju izabrani isečak, a pređite mišem preko sveće kako biste videli njene četiri cene.',
      'Uporedite tela dve uzastopne sveće i proverite da li drugo telo potpuno obuhvata prvo, jer senke nisu deo uslova.',
      'Posmatrajte i šta se dešava nakon obrasca, jer obrazac bez nastavka u očekivanom smeru nije bio pouzdan signal.'
    ]
  },
  'p7-skener': {
    teorija: [
      'Skener obrazaca primenjuje precizno definisano pravilo na celu istoriju i za svaki pronađeni slučaj meri šta se desilo u narednih h barova. Time se subjektivni utisak, da obrazac „radi“, zamenjuje merljivim pitanjem da li je prosečna promena posle obrasca drugačija od prosečne promene posle bilo kog bara.',
      'Pri tumačenju je ključna statistička nesigurnost. Ako se obrazac pojavio samo 15 puta, prosečna promena je vrlo nepouzdana procena, pa se uz prosek navodi i standardna greška. Uporedite ishod obrasca sa osnovom i uzmite u obzir nesigurnost obe procene. Kada se horizonti ishoda preklapaju, koristite nepreklopljene ishode ili metod koji uvažava vremensku zavisnost.'
    ],
    formule: [
      ['Prosečan ishod', 'Δ̄ₕ = (1/m) Σ Δₕ,ᵢ'],
      ['Razlika u odnosu na osnovu', 'z = (Δ̄ₕ,obrazac − Δ̄ₕ,svi) / SE']
    ],
    primer: {
      naslov: 'Još jedan primer: da li je razlika stvarna',
      uvod: 'Doji posle tri opadajuća bara pojavio se 24 puta, a prosečna promena za 5 barova iznosi +6 pipsa uz standardnu devijaciju od 30 pipsa.',
      koraci: [
        'Standardna greška je 30 / √24 ≈ 6,1 pips.',
        'Interval ±2 standardne greške je od −6,2 do +18,2 pipsa.',
        'Prosečna promena svih barova iznosi +0,5 pipsa, što je unutar intervala.',
        'Zaključak je da 24 slučaja nisu dovoljna da tvrdite da obrazac ima prednost, iako je prosek pozitivan.'
      ],
      zakljucak: 'Pre nego što obrazac uključite u strategiju, proverite broj slučajeva i interval nesigurnosti, a ne samo prosek.'
    },
    citanje: [
      'Grafikon označava mesta gde su pronađeni obrasci, a tabela za svaki uslov prikazuje broj slučajeva, prosečnu promenu i interval ±2 standardne greške.',
      'Red „Svi barovi“ je osnova za poređenje. Obrazac je zanimljiv samo ako se njegov prosek jasno razlikuje od osnove.',
      'Udeo rasta iznad 50% sam po sebi nije dovoljan, jer i nasumična serija može dati 55% na malom broju slučajeva.',
      'Promenite seme serije i uočite kako se rezultati menjaju. Ako se zaključak menja sa svakim semenom, obrazac nema stabilnu prednost.',
      'Povećajte broj barova N u trendu i pratite da se broj slučajeva brzo smanjuje, a interval nesigurnosti širi.'
    ]
  },
  '2-1/c2': {
    teorija: [
      'Podrška je cenovna zona u kojoj je tražnja u prošlosti bila dovoljno jaka da zaustavi pad, a otpor zona u kojoj je ponuda zaustavljala rast. Ove zone nastaju zato što učesnici pamte cene po kojima su trgovali, pa se na njih vraćaju sa nalozima. Što je zona više puta testirana i što je pri tome obim trgovanja bio veći, to se smatra značajnijom.',
      'Proboj nastaje kada cena zatvori jasno iznad otpora ili ispod podrške. Lažni proboj je situacija u kojoj cena kratko pređe nivo, aktivira stop naloge i naloge za ulaz, a zatim se vrati u prethodni raspon. Zato se proboj često potvrđuje zatvaranjem iznad nivoa, minimalnim procentualnim odstupanjem ili povećanim obimom, a nakon proboja nekadašnji otpor često postaje podrška.'
    ],
    formule: [
      ['Filter proboja', 'Cₜ > Otpor · (1 + f)', 'f je, na primer, 0,5% ili 0,5 · ATR'],
      ['Lažni proboj', 'Hₜ > Otpor i Cₜ < Otpor'],
      ['Zamena uloga', 'posle proboja: nova podrška ≈ stari otpor']
    ],
    primer: {
      naslov: 'Još jedan primer: dva pokušaja proboja',
      koraci: [
        'Akcija se tri meseca kreće između 180 i 200 dinara, a 200 je testiran četiri puta.',
        'U prvom pokušaju maksimum dana dostiže 203, ali zatvaranje je na 197, pa je to lažni proboj, a kupci koji su ušli iznad 200 sada su u gubitku.',
        'U drugom pokušaju cena zatvara na 206, uz obim dvostruko veći od proseka, a sledećih dana se vraća na 201 i ponovo raste.',
        'Povratak na 201 je test nekadašnjeg otpora kao nove podrške, a zaštitni nalog ima smisla postaviti ispod 197.'
      ],
      zakljucak: 'Pravilo za proboj treba da definiše i šta se smatra potvrdom i gde je ideja pogrešna, jer će lažnih proboja uvek biti.'
    },
    citanje: [
      'Horizontalne zone na grafikonu označavaju nivoe na kojima se cena ranije zaustavljala, a pređite mišem preko tačaka da vidite tačne vrednosti.',
      'Prebrojte koliko puta je cena dodirnula nivo pre proboja i uporedite zatvaranja sa maksimumima, jer razlika između njih otkriva lažne proboje.',
      'Posle proboja pratite da li se cena vraća na stari nivo i odbija od njega, što potvrđuje zamenu uloga podrške i otpora.'
    ]
  },
  '2-3/c3': {
    teorija: [
      'Formacije preokreta nastaju tokom dužeg perioda i pokazuju postepeno slabljenje trenda. Dvostruki vrh se sastoji od dva vrha na približno istoj visini i dna između njih, koje se naziva linija vrata. Formacija je potvrđena tek kada cena zatvori ispod linije vrata, a do tada je to samo konsolidacija unutar rastućeg trenda.',
      'Glava i ramena ima tri vrha, pri čemu je srednji najviši, a linija vrata spaja dna između njih. Uobičajena projekcija cilja polazi od visine formacije, odnosno rastojanja između vrha i linije vrata, koje se nanosi od tačke proboja naniže. Ta projekcija je samo okvirna i u praksi se koristi pre svega za procenu odnosa nagrade i rizika.'
    ],
    formule: [
      ['Visina formacije', 'h = Vrh − Linija vrata'],
      ['Projektovani cilj', 'cilj = Linija vrata − h'],
      ['Sličnost vrhova', '|Vrh₁ − Vrh₂| / Vrh₁ ≤ 2%']
    ],
    primer: {
      naslov: 'Još jedan primer: projekcija posle glave i ramena',
      koraci: [
        'Levo rame je na 140, glava na 152, desno rame na 141, a linija vrata na 130.',
        'Visina formacije je 152 − 130 = 22.',
        'Posle zatvaranja ispod 130 projektovani cilj je 130 − 22 = 108.',
        'Zaštitni nalog iznad desnog ramena (142) daje rizik od 12 za potencijal od 22, pa je odnos nagrade i rizika oko 1,8.'
      ],
      zakljucak: 'Formacija ima vrednost tek kada je potvrđena probojem, a projekcija cilja služi za planiranje, a ne kao obećanje ishoda.'
    },
    citanje: [
      'Na grafikonu potražite vrhove i liniju vrata i proverite da li je cena zatvorila ispod nje, jer bez toga formacija nije potvrđena.',
      'Uporedite visinu vrhova. Ako se drugi vrh znatno razlikuje od prvog, reč je o običnom kretanju, a ne o dvostrukom vrhu.',
      'Pratite rastojanje od proboja do najniže tačke posle njega i uporedite ga sa visinom formacije.'
    ]
  },
  '2-5/c1': {
    teorija: [
      'Preokret trenda se retko dešava u jednoj sveći. Obično prolazi kroz faze, najpre usporavanje, kada se tela sveća smanjuju i pojavljuju se duže senke u smeru trenda, zatim neodlučnost, kada se javljaju doji i spinning top sveće, i na kraju potvrdu, kada cena probije poslednji značajan nivo u suprotnom smeru.',
      'Čitanje sveću po sveću, bez pogleda u budućnost, najbolje uči disciplini, jer pokazuje koliko je u trenutku odluke stvarno bilo neizvesno. Isti obrazac koji naknadno izgleda očigledno, u trenutku nastanka je jedna od nekoliko mogućih priča, pa je cilj da za svaku sveću zapišete šta ona menja u vašoj proceni.'
    ],
    formule: [
      ['Usporavanje', 'telo ₜ < telo ₜ₋₁ < telo ₜ₋₂'],
      ['Odbijanje', 'senka u smeru trenda > 2 · telo'],
      ['Potvrda preokreta naniže', 'Cₜ < poslednje dno rastućeg trenda']
    ],
    primer: {
      naslov: 'Još jedan primer: dnevnik jednog preokreta',
      koraci: [
        'Sveće 1 do 3 su duge rastuće, sa zatvaranjima blizu maksimuma, pa je trend jak.',
        'Sveća 4 je rastuća, ali sa upola manjim telom i dugom gornjom senkom, što je prvi znak da prodavci vraćaju cenu.',
        'Sveća 5 je doji na novom maksimumu, pa kupci više ne uspevaju da zatvore više.',
        'Sveća 6 je opadajuća i zatvara ispod tela sveće 4, a sveća 7 probija dno pre sveće 4, čime je preokret potvrđen.'
      ],
      zakljucak: 'Svaka sveća pomera verovatnoće, ali tek potvrda daje signal, a do tada je smisleno samo pooštriti zaštitu postojeće pozicije.'
    },
    citanje: [
      'Grafikon otkriva sveće jednu po jednu, pa pre svakog otkrivanja zapišite šta očekujete i zašto.',
      'Pređite mišem preko sveće kako biste videli otvaranje, maksimum, minimum i zatvaranje, a zatim uporedite telo i senke sa prethodnom svećom.',
      'Kada se vratite na signalnu sveću, uporedite svoje beleške sa onim što se zaista desilo i označite gde ste promenili mišljenje.'
    ]
  },
  '2-2/c1': {
    teorija: [
      'Pokretni proseci izglađuju cenu i otkrivaju smer trenda. Prosti pokretni prosek (SMA) svim cenama u prozoru daje istu težinu, pa svaki stari podatak koji izlazi iz prozora može da pomeri prosek jednako kao i novi koji ulazi. Eksponencijalni prosek (EMA) daje geometrijski opadajuće težine, pa brže reaguje na novu cenu i nema skokova zbog izlaska starih podataka.',
      'Parametar α određuje koliko se EMA oslanja na novu cenu. Za period od 20 dana α iznosi 2/21 ≈ 9,5%, pa nova cena ima udeo od 9,5%, a prethodni EMA od 90,5%. Duži periodi daju glađu, ali sporiju liniju, pa izbor perioda zavisi od toga da li vam je važnije da rano prepoznate promenu ili da izbegnete lažne signale.'
    ],
    formule: [
      ['SMA', 'SMAₜ(n) = (Cₜ + Cₜ₋₁ + … + Cₜ₋ₙ₊₁) / n'],
      ['EMA', 'EMAₜ = α · Cₜ + (1 − α) · EMAₜ₋₁'],
      ['Faktor izglađivanja', 'α = 2 / (n + 1)'],
      ['Težina cene stare k perioda', 'wₖ = α (1 − α)ᵏ']
    ],
    primer: {
      naslov: 'Još jedan primer: reakcija na skok cene',
      uvod: 'Cena je dugo bila 100, pa su SMA(10) i EMA(10) oba jednaki 100. Danas cena skoči na 120.',
      koraci: [
        'SMA(10) postaje (9 · 100 + 120)/10 = 102.',
        'EMA(10) ima α = 2/11 ≈ 0,182, pa postaje 0,182 · 120 + 0,818 · 100 ≈ 103,6.',
        'Ako cena ostane na 120, SMA posle 10 dana dostiže 120, dok EMA posle 10 dana iznosi oko 117,3 i tek se asimptotski približava 120.',
        'Ako je skok bio samo jednodnevni, kada ta vrednost izađe iz prozora, SMA se menja u jednom koraku, dok njen uticaj na EMA postepeno slabi.'
      ],
      zakljucak: 'EMA brže reaguje u prvim danima, a SMA posle punog prozora potpuno zaboravlja prošlost, pa izbor zavisi od željenog ponašanja indikatora.'
    },
    citanje: [
      'Težina nove cene pokazuje koliki je udeo današnje cene u novom EMA, a zavisi samo od perioda.',
      'Smanjite period i uočite da težina raste, pa novi EMA prilazi novoj ceni. Za period 2 težina iznosi 67%.',
      'Novi EMA uvek leži između prethodnog EMA i nove cene, a udaljenost od prethodnog EMA jednaka je težini puta razlika cene i prethodnog EMA.'
    ]
  },
  '2-2/c2': {
    teorija: [
      'RSI (indeks relativne snage) poredi izglađene dobitke i apsolutne gubitke, uz period koji određuje koliko brzo reaguje i izražava ih na skali od 0 do 100. Vrednost blizu 100 znači da su u posmatranom periodu preovladavali dobici, a vrednost blizu 0 da su preovladavali gubici. Uobičajeni pragovi 70 i 30 označavaju preterani rast i preterani pad, ali u jakom trendu RSI može dugo ostati u tim zonama.',
      'Divergencija nastaje kada cena napravi novi vrh, a RSI ne napravi novi vrh, ili obrnuto na dnu. Ona pokazuje da se novi ekstrem cene ostvaruje uz slabiji zamah, pa upozorava na mogući preokret. Divergencija nije signal za ulaz sama po sebi, već informacija koju treba potvrditi ponašanjem cene.'
    ],
    formule: [
      ['Relativna snaga', 'RS = prosečan dobitak(n) / prosečan gubitak(n)'],
      ['RSI', 'RSI = 100 − 100 / (1 + RS)'],
      ['Vajlderovo izglađivanje', 'Ḡₜ = (Ḡₜ₋₁ · (n − 1) + Gₜ) / n'],
      ['Medveđa divergencija', 'Vrh₂ > Vrh₁ cene i RSI₂ < RSI₁']
    ],
    primer: {
      naslov: 'Još jedan primer: računanje RSI',
      uvod: 'U poslednjih 14 dana bilo je 9 rastućih dana sa ukupnim rastom od 18 i 5 opadajućih dana sa ukupnim padom od 6.',
      koraci: [
        'Prosečan dobitak je 18/14 ≈ 1,29, a prosečan gubitak 6/14 ≈ 0,43.',
        'RS iznosi 1,29 / 0,43 = 3.',
        'RSI iznosi 100 − 100/(1 + 3) = 75, pa je indikator u zoni preteranog rasta.',
        'Ako cena za dve nedelje napravi novi maksimum, a RSI na tom maksimumu iznosi 64, imate medveđu divergenciju.'
      ],
      zakljucak: 'Ista vrednost RSI ima različito značenje u trendu i u konsolidaciji, pa pragove 70 i 30 koristite u kontekstu, a ne mehanički.'
    },
    citanje: [
      'Kalkulator prikazuje kako se odnos RS pretvara u RSI. Pomerajte RS i uočite da je veza nelinearna, jer RS = 1 daje 50, RS = 3 daje 75, a RS = 9 daje 90.',
      'Kako RS raste, RSI se sve sporije približava 100, pa je razlika između 80 i 90 znatno teža za dostići nego između 50 i 60.'
    ]
  },
  '2-2/c3': {
    teorija: [
      'MACD meri razliku između kratkog i dugog eksponencijalnog proseka. Kada je kratki prosek iznad dugog, MACD je pozitivan i pokazuje da su skorašnje cene više od dugoročnog proseka, odnosno da postoji rastući zamah. Signalna linija je EMA same MACD linije, a histogram razlika između njih, pa histogram pokazuje da li zamah jača ili slabi.',
      'Zbog toga se MACD može čitati na tri nivoa. Znak MACD linije govori o smeru trenda, presek MACD i signalne linije o promeni zamaha, a veličina i smer histograma o ubrzanju. Pošto se svi delovi zasnivaju na prosecima, MACD kasni za cenom, pa je pouzdaniji u trendu nego u bočnom kretanju, gde daje mnogo lažnih preseka.'
    ],
    formule: [
      ['MACD linija', 'MACD = EMA₁₂(C) − EMA₂₆(C)'],
      ['Signalna linija', 'Signal = EMA₉(MACD)'],
      ['Histogram', 'Hist = MACD − Signal']
    ],
    primer: {
      naslov: 'Još jedan primer: tri dana MACD-a',
      koraci: [
        'Prvog dana EMA(12) = 105,0 i EMA(26) = 103,0, pa je MACD = 2,0, a signal 1,6 i histogram 0,4.',
        'Drugog dana MACD = 2,2 i signal 1,7, pa histogram raste na 0,5 i zamah jača.',
        'Trećeg dana MACD = 2,1 i signal 1,78, pa histogram pada na 0,32. Trend je i dalje rastući, ali ubrzanje slabi.',
        'Presek naniže, kada histogram pređe u negativnu zonu, bio bi sledeći signal, ali MACD bi i tada mogao biti pozitivan.'
      ],
      zakljucak: 'Pad histograma je najraniji, ali i najmanje pouzdan znak promene, dok je promena znaka MACD linije najkasniji, ali najstabilniji.'
    },
    citanje: [
      'Na grafikonu pratite odnos MACD i signalne linije, a pređite mišem kako biste očitali obe vrednosti u istom danu.',
      'Pronađite preseke i proverite šta je cena radila narednih dana, jer u bočnom kretanju preseci često dolaze jedan za drugim bez nastavka.',
      'Uporedite trenutak preseka sa vrhom ili dnom cene i uočite koliko signal kasni.'
    ]
  },
  '2-2/c4': {
    teorija: [
      'Bollinger trake postavljaju se na rastojanju od k standardnih devijacija iznad i ispod pokretnog proseka. Pošto se standardna devijacija računa na istom prozoru, trake se šire kada volatilnost raste i sužavaju kada opada. Pravilo od oko 95% važi za normalnu raspodelu oko poznate sredine i standardne devijacije. Kod Bollinger traka parametri se procenjuju u pokretnom prozoru koji može uključivati i trenutno zatvaranje. Zato udeo dodira i proboja merimo na datoj seriji, bez očekivanja da mora iznositi 5%.',
      'Sužavanje traka označava period niske volatilnosti, koji često prethodi snažnijem pomeranju cene, ali ne govori u kom smeru. Dodir gornje trake u trendu ne znači da je cena previsoka, već da je trend snažan, dok u bočnom kretanju dodir trake češće prethodi povratku ka proseku. Tumačenje zato zavisi od režima tržišta.'
    ],
    formule: [
      ['Srednja traka', 'SMAₜ(20)'],
      ['Gornja i donja traka', 'SMAₜ ± k · σₜ(20)'],
      ['Širina traka', 'BW = (gornja − donja) / SMA'],
      ['Položaj u trakama', '%B = (C − donja) / (gornja − donja)']
    ],
    primer: {
      naslov: 'Još jedan primer: %B i širina traka',
      uvod: 'SMA(20) iznosi 50, standardna devijacija 1,5, a cena zatvaranja 52,4.',
      koraci: [
        'Za k = 2 gornja traka je 53, a donja 47.',
        'Širina traka je 6/50 = 12%.',
        '%B je (52,4 − 47)/6 = 0,9, pa je cena blizu gornje trake.',
        'Ako se standardna devijacija za mesec dana smanji na 0,6, širina traka pada na 4,8%, što je signal sabijanja koji često prethodi većem pomeranju.'
      ],
      zakljucak: '%B i širina traka pretvaraju vizuelni utisak u brojeve koji se mogu koristiti u pravilima strategije.'
    },
    citanje: [
      'Na grafikonu su cena i trake, a pređite mišem da očitate gornju, srednju i donju traku u istom danu.',
      'Potražite delove gde se trake sužavaju i pratite šta se dešava neposredno posle toga.',
      'Prebrojte zatvaranja izvan traka i navedite koliko ste sveća posmatrali, uz period i vrednost k. Zatim uporedite isti pokazatelj u trendu i bočnom kretanju.'
    ]
  },
  '2-2/c5': {
    teorija: [
      'ATR (prosečni pravi raspon) meri uobičajenu veličinu dnevnog kretanja cene, uključujući i jazove između dana. Pravi raspon je najveća od tri veličine: dnevnog raspona, rastojanja od prethodnog zatvaranja do današnjeg maksimuma i rastojanja od prethodnog zatvaranja do današnjeg minimuma. Tako se jaz posle vesti uračunava u volatilnost, iako se ne vidi unutar same sveće.',
      'ATR se ne koristi za predviđanje smera, već za prilagođavanje rizika. Zaštitni nalog postavljen na 2 · ATR od ulaza automatski je širi u burnim, a uži u mirnim periodima, pa je udaljenost stopa uporediva u jedinicama ATR-a. Učestalost aktiviranja i dalje zavisi od raspodele kretanja, jaza i tržišnog režima. Isto važi za veličinu pozicije, koja se može računati tako da gubitak do zaštitnog naloga bude fiksan procenat kapitala.'
    ],
    formule: [
      ['Pravi raspon', 'TR = max(H − L, |H − Cₜ₋₁|, |L − Cₜ₋₁|)'],
      ['ATR', 'ATRₜ = (ATRₜ₋₁ · (n − 1) + TRₜ) / n'],
      ['Zaštitni nalog', 'SL = ulaz − m · ATR'],
      ['Veličina pozicije', 'količina = (kapital · rizik %) / (m · ATR)']
    ],
    primer: {
      naslov: 'Još jedan primer: pozicija prema ATR-u',
      uvod: 'Kapital iznosi 1.000.000 dinara, rizik po poziciji 1%, ATR(14) akcije 25 dinara, a ulaz po 1.200.',
      koraci: [
        'Zaštitni nalog na 2 · ATR je 1.200 − 50 = 1.150 dinara.',
        'Dozvoljeni gubitak je 1% · 1.000.000 = 10.000 dinara.',
        'Količina je 10.000 / 50 = 200 akcija, odnosno pozicija vredi 240.000 dinara.',
        'Ako se ATR udvostruči na 50, ista pravila daju zaštitni nalog na 1.100 i samo 100 akcija.'
      ],
      zakljucak: 'Kada se volatilnost poveća, pozicija se automatski smanjuje, pa rizik u dinarima ostaje isti.'
    },
    citanje: [
      'Dnevni raspon pokazuje samo H − L, a True Range uključuje i jaz od prethodnog zatvaranja.',
      'Pri početnim vrednostima prethodno zatvaranje od 100 leži ispod današnjeg minimuma od 107, pa True Range iznosi 10, a ne 3, jer obuhvata i jaz od 7. Spuštajte prethodno zatvaranje i pratite kako True Range raste zajedno sa jazom.',
      'Podignite prethodno zatvaranje u današnji raspon, između 107 i maksimuma, i uočite da su dve veličine tada jednake, pa razlika postoji samo kod jazova.'
    ]
  },
  '2-5/c2': {
    teorija: [
      'Tokom promene smera trenda indikatori iz različitih grupa reaguju u različitom trenutku. Oscilatori kao što su RSI i stohastik reaguju najranije, jer mere zamah, pa često pokazuju divergenciju pre nego što se cena okrene. Indikatori zasnovani na prosecima, kao što su MACD i preseci proseka, reaguju kasnije, ali uz manje lažnih signala.',
      'Zbog toga se u praksi indikatori ne koriste pojedinačno, već kao niz upozorenja i potvrda. Rani indikator upozorava da trend slabi, cena potvrđuje promenu probojem nivoa, a spori indikator potvrđuje novi trend. Važno je izbeći da više indikatora iste vrste, na primer RSI i stohastik, smatrate nezavisnim potvrdama, jer mere gotovo istu stvar.'
    ],
    formule: [
      ['Redosled reakcije', 'oscilator → cena → MACD → presek proseka'],
      ['Korelacija indikatora', 'Corr(RSI, Stoh) obično > 0,8', 'nisu nezavisne potvrde']
    ],
    primer: {
      naslov: 'Još jedan primer: hronologija promene smera',
      koraci: [
        'Cena pravi novi vrh, ali RSI ostaje niži nego na prethodnom vrhu, što je divergencija i prvo upozorenje.',
        'Nekoliko dana kasnije cena probija poslednje dno, pa je preokret potvrđen na nivou cene.',
        'MACD prelazi ispod signalne linije dva dana posle proboja, a histogram postaje negativan.',
        'SMA(20) prelazi ispod SMA(50) tek posle desetak dana, kada je veći deo pada već završen.'
      ],
      zakljucak: 'Rani signali su manje pouzdani, a kasni skuplji, pa strategija treba unapred da odredi koji signal služi za upozorenje, a koji za odluku.'
    },
    citanje: [
      'Na slikama uporedite trenutak u kome se svaki indikator okreće sa trenutkom preokreta cene.',
      'Obratite pažnju na indikatore koji se okreću istovremeno, jer to obično znači da mere istu informaciju.'
    ]
  },
  'p8-oscilatori': {
    teorija: [
      'Presek pokretnih proseka je trend-sledbenička metoda. Kada kraći prosek pređe iznad dužeg, kratkoročni zamah je postao jači od dugoročnog, pa se signal tumači kao početak rastućeg trenda. Envelope postavlja trake na fiksnom procentualnom rastojanju od proseka, pa zatvaranje izvan trake ukazuje na neuobičajeno udaljavanje cene od proseka.',
      'Stohastički oscilator meri gde se trenutno zatvaranje nalazi u odnosu na raspon poslednjih n perioda. Vrednost blizu 100 znači da je zatvaranje blizu najvišeg nivoa raspona, a blizu 0 da je blizu najnižeg. Linija %D je prosek linije %K i služi kao signalna linija. Kao i RSI, stohastik je koristan u bočnom kretanju, a u jakom trendu može dugo ostati u ekstremnoj zoni.'
    ],
    primer: {
      naslov: 'Još jedan primer: računanje stohastika',
      uvod: 'U poslednjih 14 dana maksimum je 1,1050, minimum 1,0900, a današnje zatvaranje 1,1020.',
      koraci: [
        'Raspon je 1,1050 − 1,0900 = 0,0150, odnosno 150 pipsa.',
        'Zatvaranje je 120 pipsa iznad minimuma.',
        '%K = 120/150 · 100 = 80, pa je zatvaranje u gornjoj petini raspona.',
        'Ako je %D, odnosno prosek poslednje tri vrednosti %K, jednak 85, a %K pada ispod njega, to je signal slabljenja zamaha.'
      ],
      zakljucak: 'Stohastik ne govori da je cena previsoka, već samo gde je zatvaranje u odnosu na nedavni raspon, pa je informativniji kada se poklapa sa nivoima podrške ili otpora.'
    },
    citanje: [
      'Na grafikonu cene označeni su signali izabranog indikatora, zeleni za kupovinu i crveni za prodaju, a brojači prikazuju koliko ih je bilo.',
      'Kod preseka proseka povećajte razliku između perioda i uočite da je preseka manje, ali da dolaze kasnije.',
      'Kod Envelope trake povećajte procenat i pratite kako broj zatvaranja izvan trake opada. Prag treba da odražava uobičajenu volatilnost instrumenta.',
      'Kod stohastika pratite odnos %K i %D u zonama iznad 80 i ispod 20 i uporedite signale sa narednim kretanjem cene.',
      'Promenite seme serije i proverite da li isti parametri daju sličan broj signala, jer nestabilan broj signala ukazuje na osetljivost na šum.'
    ]
  }
});
