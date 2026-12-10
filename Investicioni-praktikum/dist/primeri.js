/* Primeri po koracima. Svaki korak ima naslov, objašnjenje i po potrebi grafikon (g).
   Grafikoni su tri vrste: stubici i vodopad se crtaju kao HTML, a linije i sveće kao SVG u stvarnoj širini ekrana. */
const stubici = (naslov, stavke, opis) => ({tip: 'stubici', naslov, stavke, opis});
const vodopad = (naslov, stavke, opis) => ({tip: 'vodopad', naslov, stavke, opis});
const linija = (naslov, o) => Object.assign({tip: 'linija', naslov}, o);

const primeri = {
  'trzista-vreme': {
    uvod: 'Neko vam nudi 100 000 dinara odmah ili 110 000 dinara za godinu dana, a vi treba da odlučite šta je bolje.',
    koraci: [
      ['Zašto se iznosi ne porede direktno', 'Novac koji imate danas možete uložiti, pa za godinu dana vredi više. Zato se 110 000 iz budućnosti ne može staviti pored 100 000 od danas dok oba iznosa ne svedemo na isti trenutak.'],
      ['Svođenje na današnju vrednost', 'Buduću isplatu delimo sa 1 + r, gde je r prinos koji biste mogli da ostvarite negde drugde. Pri stopi od 8% dobijamo 110 000 / 1.08 ≈ 101 852 dinara, a pri stopi od 12% svega 110 000 / 1.12 ≈ 98 214 dinara.',
        stubici('Šta danas vredi više', [['Isplata odmah', 100000, '100 000', 'siva'], ['110 000 za godinu pri 8%', 101852, '101 852'], ['110 000 za godinu pri 12%', 98214, '98 214', 'crvena']])],
      ['Prelomna stopa', 'Odluka se menja tamo gde je današnja vrednost buduće isplate jednaka 100 000, a to je stopa od 10%. Ispod nje je bolje čekati, a iznad nje uzeti novac odmah i uložiti ga.',
        linija('Današnja vrednost 110 000 dinara pri različitim stopama', {
          serije: [{t: Array.from({length: 21}, (_, r) => [r, 110000 / (1 + r / 100)])}],
          nivoi: [[100000, '100 000 odmah', 'siva']], tacke: [[10, 100000, '10%']],
          xOznake: [0, 5, 10, 15, 20].map(r => [r, r + '%']), yFmt: v => brojevi().format(v)
        })]
    ],
    zakljucak: 'Isti ponuđeni iznosi mogu dati različitu odluku, jer ona zavisi od toga koliko novac može da zaradi na drugom mestu.'
  },
  'trzista-nalozi': {
    uvod: 'Poslednja transakcija izvršena je po 2 480 dinara, a vi tržišnim nalogom kupujete 1 500 akcija.',
    koraci: [
      ['Šta zaista stoji u knjizi naloga', 'Poslednja cena govori šta se već desilo, dok kupujete po cenama koje prodavci traže sada. Najbolja prodajna cena je 2 490, ali se po njoj nudi samo 600 akcija.'],
      ['Nalog prelazi na sledeći nivo', 'Prvih 600 akcija dobijate po 2 490, a preostalih 900 morate da uzmete po sledećoj ceni od 2 495.',
        stubici('Koliko akcija kupujete na kom nivou', [['Po 2 490', 600, '600 akcija'], ['Po 2 495', 900, '900 akcija']])],
      ['Prosečna cena izvršenja', 'Cena koju ste stvarno platili je prosek ponderisan količinama, (600 × 2 490 + 900 × 2 495) / 1 500 = 2 493 dinara.',
        linija('Cena svake kupljene akcije', {
          serije: [{ime: 'cena u knjizi', t: [[0, 2490], [600, 2490], [600, 2495], [1500, 2495]]}],
          nivoi: [[2493, 'prosek 2 493', 'crvena'], [2480, 'poslednja transakcija 2 480', 'siva']], y: [2476, 2499],
          xOznake: [[0, '0'], [600, '600'], [1500, '1 500']], xNaziv: 'broj kupljenih akcija', yFmt: v => brojevi().format(v)
        })],
      ['Skriveni trošak', 'Razlika po akciji je 2 493 − 2 480 = 13 dinara, što na 1 500 akcija iznosi 19 500 dinara i to pre provizije.']
    ],
    zakljucak: 'Test strategije koji ulaz računa po poslednjoj ceni u ovom slučaju prikazuje bolji rezultat od onog koji biste stvarno ostvarili.'
  },
  'trzista-ucesnici': {
    uvod: 'Kupujete akciju čija je cena u dolarima, a rezultat merite u drugoj valuti. Akcija poraste 8%, dok dolar u istom periodu oslabi 5% prema vašoj valuti.',
    koraci: [
      ['Dve promene deluju odvojeno', 'Prva promena je cena akcije u dolarima, a druga je vrednost samog dolara. Obe utiču na to koliko na kraju imate.'],
      ['Faktori se množe', 'Svaku promenu pišemo kao faktor, pa akcija daje 1.08, a dolar 0.95. Ukupna promena je 1.08 × 0.95 − 1 = 2.6% pre naknada, a ne 8% − 5% = 3%.',
        vodopad('Od 100 uloženih do krajnje vrednosti', [['Ulaganje', 100, '100', 'ukupno'], ['Akcija +8%', 8, '+8'], ['Dolar −5% na 108', -5.4, '−5.4'], ['Na kraju', 102.6, '102.6', 'ukupno']])],
      ['Šta bi bilo da dolar ojača', 'Da je dolar ojačao 5%, rezultat bi bio 1.08 × 1.05 − 1 = 13.4%, pa ista akcija daje sasvim drugačiji ishod.',
        stubici('Prinos u vašoj valuti', [['Samo akcija', 8, '+8%', 'siva'], ['Dolar slabi 5%', 2.6, '+2.6%'], ['Dolar jača 5%', 13.4, '+13.4%']])]
    ],
    zakljucak: 'Kod stranih ulaganja uvek razdvojite prinos same hartije od prinosa koji dolazi od kursa.'
  },
  'trzista-monetarno': {
    uvod: 'Obveznica isplaćuje 50 na kraju prve godine i 1 050 na kraju druge, a mi tražimo njenu cenu danas.',
    koraci: [
      ['Svaki novčani tok diskontujemo posebno', 'Isplatu iz prve godine delimo sa 1 + y, a isplatu iz druge godine sa (1 + y)², jer na nju čekate dve godine. Cena obveznice je zbir te dve današnje vrednosti.'],
      ['Cena pri zahtevanom prinosu od 5%', 'Dobijamo 50 / 1.05 ≈ 47.62 i 1 050 / 1.1025 ≈ 952.38, pa je cena tačno 1 000.'],
      ['Cena pri zahtevanom prinosu od 7%', 'Sada su vrednosti 46.73 i 917.11, a cena pada na 963.84. Druga isplata izgubila je mnogo više od prve, jer se na nju viša stopa primenjuje dva puta.',
        stubici('Pad današnje vrednosti kada prinos poraste sa 5% na 7%', [['Isplata iz 1. godine', -1.9, '−1.9%', 'crvena'], ['Isplata iz 2. godine', -3.7, '−3.7%', 'crvena']])],
      ['Veza cene i prinosa', 'Kada se račun ponovi za razne stope, vidi se da cena pada kad zahtevani prinos raste.',
        linija('Cena obveznice prema zahtevanom prinosu', {
          serije: [{t: Array.from({length: 21}, (_, i) => { const y = i / 200; return [i / 2, 50 / (1 + y) + 1050 / (1 + y) ** 2]; })}],
          nivoi: [[1000, 'par 1 000', 'siva']], tacke: [[5, 1000, '5%'], [7, 963.84, '963.84', 'ispod']],
          xOznake: [0, 5, 10].map(y => [y, y + '%']), xNaziv: 'zahtevani prinos', yFmt: v => brojevi({maximumFractionDigits: 0}).format(v)
        })]
    ],
    zakljucak: 'Ista promena stope jače pogađa udaljenije novčane tokove, pa su obveznice dužeg roka osetljivije na kamate.'
  },
  '2-2/c1': {
    uvod: 'Posmatramo cene 10, 11 i 12, posle kojih stiže nagli skok na 15.',
    koraci: [
      ['Prost prosek', 'SMA(3) sabira poslednje tri cene i deli ih sa tri, pa za 10, 11 i 12 iznosi 11. Svaka cena ima istu težinu.'],
      ['Težina nove cene kod EMA', 'Eksponencijalni prosek novoj ceni daje težinu α = 2 / (N + 1), što za N = 3 iznosi 0.5. Ostatak težine ostaje na prethodnom proseku.'],
      ['Reakcija na skok', 'Uz prethodni EMA od 11 i novu cenu 15 dobijamo 0.5 × 15 + 0.5 × 11 = 13. Prost prosek tada iznosi (11 + 12 + 15) / 3 ≈ 12.67, pa EMA reaguje nešto brže.',
        linija('Cena i dva proseka', {
          serije: [{ime: 'cena', t: [[1, 10], [2, 11], [3, 12], [4, 15]], ton: 'siva'}, {ime: 'SMA(3)', t: [[3, 11], [4, 12.67]], ton: 'crvena'}, {ime: 'EMA(3)', t: [[3, 11], [4, 13]]}],
          tacke: [[4, 15, '15'], [4, 13, '13'], [4, 12.67, '12.67', 'ispod']], xOznake: [1, 2, 3, 4].map(i => [i, i + '. dan']), y: [9, 16]
        })],
      ['Šta menja duži period', 'Što je N veći, to je težina nove cene manja, pa prosek sporije prati nagle promene.',
        stubici('Novi EMA posle iste cene od 15', [['N = 3, α = 0.5', 13, '13'], ['N = 9, α = 0.2', 11.8, '11.8'], ['N = 19, α = 0.1', 11.4, '11.4']])]
    ],
    zakljucak: 'Duži period daje manje lažnih signala, ali za uzvrat signal stiže kasnije.'
  },
  '2-2/c2': {
    uvod: 'Izglađeni prosečni dobitak iznosi 3, a izglađeni prosečni gubitak 1.',
    koraci: [
      ['Odnos dobitaka i gubitaka', 'RS dobijamo kada prosečan dobitak podelimo prosečnim gubitkom, pa je RS = 3 / 1 = 3.',
        stubici('Prosečan dobitak i gubitak', [['Dobitak', 3, '3'], ['Gubitak', 1, '1', 'crvena']])],
      ['Prevođenje na skalu od 0 do 100', 'RSI = 100 − 100 / (1 + 3) = 75, što znači da u poslednjem periodu rast snažno preovlađuje.'],
      ['Cena pravi viši vrh', 'Pretpostavimo zatim da cena napravi vrh na 100, spusti se do 94 i popne do novog vrha na 110. Sama po sebi to izgleda kao zdrav uzlazni trend.',
        linija('Cena, šematski prikaz', {
          serije: [{t: [[0, 90], [1, 100], [2, 94], [3, 102], [4, 110], [5, 104]]}],
          nivoi: [[94, 'poslednje dno', 'siva']], tacke: [[1, 100, '1. vrh 100'], [4, 110, '2. vrh 110']], y: [86, 116], visina: 190
        })],
      ['RSI pravi niži vrh', 'Na istim mestima RSI iznosi 78 pa 67, dakle cena raste uz sve slabiji zamah. To neslaganje zove se negativna divergencija.',
        linija('RSI na istim danima', {
          serije: [{t: [[0, 55], [1, 78], [2, 52], [3, 60], [4, 67], [5, 48]], ton: 'crvena'}],
          nivoi: [[70, '70', 'siva']], tacke: [[1, 78, '78'], [4, 67, '67']], y: [30, 90], visina: 170
        })]
    ],
    zakljucak: 'Divergencija je upozorenje, a ne signal za prodaju, pa pre zaključka sačekajte da cena probije poslednje dno.'
  },
  '2-2/c3': {
    uvod: 'Kratki eksponencijalni prosek EMA12 iznosi 105, dugi EMA26 iznosi 102, a signalna linija je na 3.5.',
    koraci: [
      ['Linija MACD', 'Od kratkog proseka oduzimamo dugi, pa je MACD = 105 − 102 = 3. Pozitivan broj znači da su skorašnje cene iznad dugoročnijeg nivoa.'],
      ['Histogram', 'Histogram je razlika linije MACD i signalne linije, pa iznosi 3 − 3.5 = −0.5.',
        stubici('Tri vrednosti MACD indikatora', [['MACD', 3, '3'], ['Signalna linija', 3.5, '3.5', 'siva'], ['Histogram', -0.5, '−0.5', 'crvena']])],
      ['Tumačenje', 'Kratki prosek je i dalje iznad dugog, ali je MACD već pao ispod svoje signalne linije, što znači da zamah rasta slabi.']
    ],
    zakljucak: 'MACD i histogram odgovaraju na dva različita pitanja, prvi o smeru trenda, a drugi o tome da li taj trend jača ili slabi.'
  },
  '2-2/c4': {
    uvod: 'Srednja linija SMA iznosi 100, standardna devijacija je 2, a množilac takođe 2.',
    koraci: [
      ['Granice traka', 'Gornja traka je 100 + 2 × 2 = 104, a donja 100 − 2 × 2 = 96.'],
      ['Relativna širina', 'Razmak traka delimo srednjom linijom, (104 − 96) / 100 = 8%, pa možemo porediti hartije različitih cena.',
        stubici('Položaj traka', [['Gornja traka', 104, '104'], ['Srednja linija', 100, '100', 'siva'], ['Donja traka', 96, '96', 'crvena']])],
      ['Dodir gornje trake u rasponu', 'Kada se cena kreće bočno i dotakne gornju traku, često se vraća ka sredini.',
        linija('Bočno kretanje, šematski prikaz', {
          serije: [{ime: 'cena', t: [[0, 99], [1, 102], [2, 98], [3, 101], [4, 104], [5, 101], [6, 99]]}],
          nivoi: [[104, 'gornja 104', 'siva'], [100, 'sredina 100', 'siva'], [96, 'donja 96', 'siva']], tacke: [[4, 104, 'dodir']], y: [94, 107], visina: 190
        })],
      ['Dodir gornje trake u trendu', 'U snažnom trendu cena može danima da prati gornju traku, koja se i sama penje. Tada dodir potvrđuje snagu kretanja.',
        linija('Uzlazni trend, šematski prikaz', {
          serije: [{ime: 'cena', t: [[0, 100], [1, 104], [2, 106], [3, 108], [4, 111], [5, 112], [6, 115]]},
            {ime: 'gornja traka', t: [[0, 104], [1, 105], [2, 107], [3, 109], [4, 111], [5, 113], [6, 115]], ton: 'siva', crtice: true}],
          y: [97, 119], visina: 190
        })]
    ],
    zakljucak: 'Isti dodir trake ima različito značenje, pa ga uvek čitajte zajedno sa smerom trenda.'
  },
  '2-2/c5': {
    uvod: 'Prethodno zatvaranje bilo je 100, a današnja sveća otvara naviše, sa maksimumom 110 i minimumom 107.',
    koraci: [
      ['Cenovna praznina', 'Između jučerašnjeg zatvaranja i današnjeg minimuma nema nijedne trgovine, pa na grafikonu ostaje rupa od 7 jedinica.',
        linija('Dva uzastopna dana', {
          svece: [[1, 97, 101, 96, 100], [2, 108, 110, 107, 109]], x: [0.4, 2.6],
          nivoi: [[100, 'prethodno zatvaranje 100', 'siva']], tacke: [[2, 110, '110'], [2, 107, '107', 'ispod']],
          xOznake: [[1, 'juče'], [2, 'danas']], y: [93, 114], visina: 220
        })],
      ['Tri moguće udaljenosti', 'Računamo dnevni raspon H − L = 3, zatim razliku maksimuma i prethodnog zatvaranja, koja je 10, i razliku minimuma i prethodnog zatvaranja, koja je 7.',
        stubici('Tri kandidata za True Range', [['H − L', 3, '3', 'siva'], ['|H − prethodno zatvaranje|', 10, '10'], ['|L − prethodno zatvaranje|', 7, '7', 'siva']])],
      ['Najveća vrednost pobeđuje', 'True Range je najveći od tri broja, dakle 10. ATR zatim dobijamo izglađivanjem tih dnevnih vrednosti kroz više dana.']
    ],
    zakljucak: 'Obična razlika maksimuma i minimuma ovde bi pokazala 3, pa bi skok na otvaranju potpuno promakao.'
  },
  '2-5/c2': {
    uvod: 'Linija MACD iznosi −2, signalna linija −2.4, a relativni obim trgovanja RVOL je 1.6.',
    koraci: [
      ['Histogram', 'Od linije MACD oduzimamo signalnu, pa dobijamo −2 − (−2.4) = +0.4.',
        stubici('MACD ispod nule, histogram iznad nule', [['MACD', -2, '−2', 'crvena'], ['Signalna linija', -2.4, '−2.4', 'siva'], ['Histogram', 0.4, '+0.4']])],
      ['Šta to znači za smer', 'MACD je negativan, pa je brzi EMA i dalje ispod sporog, ali je histogram pozitivan, što pokazuje da se pad usporava.'],
      ['Šta dodaje obim', 'RVOL poredi današnji obim sa prethodnim prosekom, pa vrednost 1.6 znači da se trguje 60% više nego obično.',
        stubici('Obim trgovanja', [['Prethodni prosek', 1, '1.0', 'siva'], ['Danas', 1.6, '1.6']])]
    ],
    zakljucak: 'Pojačan obim govori da promenu prati veće interesovanje, ali preokret trenda tek treba da potvrdi sama cena.'
  },
  '1-1/c2': {
    uvod: 'Firma počinje godinu sa 80 jedinica gotovine i 100 jedinica neto opreme.',
    koraci: [
      ['Dobit nastaje kada se proda', 'Firma proda robu za 100 na kredit, plati 60 troškova i knjiži 10 amortizacije, pa je neto dobit 100 − 60 − 10 = 30.'],
      ['Gotovina nastaje kada se naplati', 'Kupci još nisu platili 100, a amortizacija nije odliv novca. Zato je operativni novčani tok 30 + 10 − 100 = −60.',
        vodopad('Od neto dobiti do operativnog toka', [['Neto dobit', 30, '30', 'ukupno'], ['Amortizacija', 10, '+10'], ['Rast potraživanja', -100, '−100'], ['Operativni tok', -60, '−60', 'ukupno']])],
      ['Ulaganje i kredit', 'Firma zatim kupi opremu za 40 i uzme kredit od 50, pa godinu završava sa 30 gotovine.',
        vodopad('Kretanje gotovine tokom godine', [['Početna gotovina', 80, '80', 'ukupno'], ['Operativni tok', -60, '−60'], ['Kupovina opreme', -40, '−40'], ['Novi kredit', 50, '+50'], ['Završna gotovina', 30, '30', 'ukupno']])],
      ['Provera bilansa', 'Imovina je gotovina 30, potraživanja 100 i oprema 100 − 10 + 40 = 130, ukupno 260. Sa druge strane su kredit 50 i kapital 210, pa se bilans slaže.']
    ],
    zakljucak: 'Kompanija je profitabilna, a ipak troši gotovinu, i zato se bilans uspeha i izveštaj o novčanim tokovima čitaju zajedno.'
  },
  '1-1/c3': {
    uvod: 'Računamo slobodni novčani tok kompanije Apple za fiskalnu 2024. godinu i poredimo ga sa prethodnom. Svi iznosi su u milijardama dolara.',
    koraci: [
      ['Formula primenjena na podatke', 'FCF dobijamo kada od operativnog toka oduzmemo gotovinski CapEx, pa je 118.254 − 9.447 = 108.807. Godinu ranije isti račun daje 110.543 − 10.959 = 99.584.',
        vodopad('Fiskalna 2024. godina', [['Operativni tok', 118.254, '118.3', 'ukupno'], ['CapEx', -9.447, '−9.4'], ['FCF', 108.807, '108.8', 'ukupno']])],
      ['Dobit i gotovina idu na različite strane', 'Neto dobit je u istom periodu pala sa 96.995 na 93.736, iako je FCF porastao.',
        stubici('Dve godine uporedo', [['Neto dobit 2023', 96.995, '97.0', 'siva'], ['Neto dobit 2024', 93.736, '93.7', 'crvena'], ['FCF 2023', 99.584, '99.6', 'siva'], ['FCF 2024', 108.807, '108.8']])],
      ['Odakle dolazi razlika', 'Doprinos obaveza prema dobavljačima prešao je sa −1.889 na +6.020, što je promena od oko 7.9, dok je FCF porastao za oko 9.2.',
        stubici('Doprinos obaveza prema dobavljačima operativnom toku', [['2023', -1.889, '−1.9', 'crvena'], ['2024', 6.02, '+6.0']])]
    ],
    zakljucak: 'Dobar deo rasta potiče iz radnog kapitala, pa ga ne treba produžavati u budućnost bez provere ostalih velikih stavki.'
  },
  '1-1/c4': {
    uvod: 'Kompaniji u drugoj godini rastu i prihodi i dobit, a mi proveravamo odakle je došla gotovina. Svi iznosi su u milionima evra i dati su u tabeli ispod.',
    koraci: [
      ['Rast izgleda dobro', 'Prihodi rastu sa 200 na 260, odnosno za 30%, a neto dobit sa 32 na 42.'],
      ['Potraživanja rastu mnogo brže', 'Potraživanja skaču sa 30 na 65, što je rast od oko 117%, pa veliki deo prodaje još nije naplaćen.',
        stubici('Rast u drugoj godini', [['Prihodi', 30, '+30%'], ['Potraživanja', 117, '+117%', 'crvena']])],
      ['Zato operativni tok pada', 'Dobit od 42 uvećana za amortizaciju 12 i rast obaveza prema dobavljačima 12, a umanjena za rast potraživanja 35 i zaliha 15, daje operativni tok od svega 16.',
        vodopad('Od dobiti do operativnog toka u drugoj godini', [['Neto dobit', 42, '42', 'ukupno'], ['Amortizacija', 12, '+12'], ['Potraživanja', -35, '−35'], ['Zalihe', -15, '−15'], ['Dobavljači', 12, '+12'], ['Operativni tok', 16, '16', 'ukupno']])],
      ['Ko je finansirao rast', 'CapEx od 28 veći je od operativnog toka, pa je FCF −12. Gotovina ipak raste sa 50 na 63, jer je uzet novi kredit od 30 i otplaćeno 5.',
        vodopad('Kretanje gotovine u drugoj godini', [['Početna gotovina', 50, '50', 'ukupno'], ['FCF', -12, '−12'], ['Novi kredit', 30, '+30'], ['Otplata glavnice', -5, '−5'], ['Završna gotovina', 63, '63', 'ukupno']])],
      ['Šta još treba proveriti', 'Potraživanja mogu biti visoka zato što je deo prodaje ostvaren pred sam kraj godine, što je bezopasno, ili zato što kupci kasne. To razjašnjavaju starosna struktura potraživanja, naplata posle datuma bilansa i rezervisanja za kreditne gubitke.']
    ],
    zakljucak: 'Bez novog kredita kompanija bi godinu završila sa 33 miliona gotovine, pa je ceo rast gotovine finansiran zaduživanjem.',
    tabela: true
  },
  '1-2/c1': {
    uvod: 'Cena akcije je 60, zarada po akciji u proteklih godinu dana 3, a očekivana za narednu godinu 4.',
    koraci: [
      ['Dva pokazatelja P/E', 'Cenu delimo zaradom po akciji, pa je P/E za proteklu godinu 60 / 3 = 20, a forward P/E 60 / 4 = 15.'],
      ['Uključivanje rasta', 'PEG dobijamo kada P/E podelimo očekivanim godišnjim rastom zarade izraženim u procentima. Uz rast od 10% to je 15 / 10 = 1.5.'],
      ['Šta se dešava kada procena padne', 'Ako analitičari spuste očekivanu zaradu sa 4 na 3, forward P/E se pri istoj ceni vraća na 20.',
        stubici('P/E pri istoj ceni od 60', [['Protekla zarada 3', 20, '20×', 'siva'], ['Očekivana zarada 4', 15, '15×'], ['Spuštena procena 3', 20, '20×', 'crvena']])]
    ],
    zakljucak: 'Forward P/E je pouzdan samo koliko i procena zarade na kojoj počiva.'
  },
  '1-2/c3': {
    uvod: 'Kompanija ima neto dobit od 18 i prosečni kapital od 90.',
    koraci: [
      ['Prinos na kapital', 'ROE je dobit podeljena kapitalom, pa iznosi 18 / 90 = 20%.'],
      ['Otkup akcija menja imenilac', 'Ako kompanija otkupom sopstvenih akcija smanji prosečni kapital na 60, a dobit ostane ista, ROE raste na 30%, iako se samo poslovanje nije promenilo.',
        stubici('ROE pre i posle otkupa akcija', [['Pre otkupa', 20, '20%', 'siva'], ['Posle otkupa', 30, '30%']])],
      ['Prinos na ukupno investirani kapital', 'ROIC meri zaradu na sav uloženi novac, i vlasnički i pozajmljeni. NOPAT od 24 na kapital od 200 daje 12%.'],
      ['Poređenje sa cenom kapitala', 'Pošto procenjeni WACC iznosi 9%, kompanija zarađuje oko tri procentna poena više nego što je kapital košta, pa stvara vrednost.',
        stubici('Prinos na investirani kapital i njegova cena', [['ROIC', 12, '12%'], ['WACC', 9, '9%', 'crvena']])]
    ],
    zakljucak: 'Visok ROE može biti posledica strukture finansiranja, pa ga uvek proverite zajedno sa ROIC i cenom kapitala.'
  },
  '1-4/c1': {
    uvod: 'Prihodi kompanije rastu sa 100 na 110, dok potraživanja na kraju godine rastu sa 15 na 25.',
    koraci: [
      ['Stope rasta', 'Prihodi su porasli 10%, a potraživanja (25 − 15) / 15 ≈ 67%.',
        stubici('Šta je brže raslo', [['Prihodi', 10, '+10%'], ['Potraživanja', 67, '+67%', 'crvena']])],
      ['Zašto je to upozorenje', 'Kada potraživanja rastu mnogo brže od prodaje, moguće je da kupci sporije plaćaju ili da su prihodi priznati prerano.'],
      ['Kako se proverava', 'Pregledate naplatu po starosti potraživanja i izračunate DSO, prosečan broj dana do naplate, za koji su potrebni početno i završno stanje potraživanja i isti vremenski period za prihode.']
    ],
    zakljucak: 'Nesklad sam po sebi ne dokazuje problem, ali opravdava detaljnu proveru.'
  },
  '3-1/c2': {
    uvod: 'Akcije dve kompanije koštaju isto, po 48, ali njihove zarade nisu jednako trajne.',
    koraci: [
      ['Na prvi pogled B je jeftinija', 'Prijavljena zarada po akciji kod A je 4, a kod B 6, pa su P/E pokazatelji 48 / 4 = 12 i 48 / 6 = 8.'],
      ['Provera da li je zarada održiva', 'Kompanija B je na vrhuncu poslovnog ciklusa, pa je njena uobičajena, odnosno normalizovana zarada procenjena na 2.50.',
        stubici('Zarada po akciji', [['A, prijavljena i normalizovana', 4, '4'], ['B, prijavljena', 6, '6', 'siva'], ['B, normalizovana', 2.5, '2.50', 'crvena']])],
      ['P/E sa održivom zaradom', 'Kada cenu podelimo normalizovanom zaradom, B dobija P/E od 48 / 2.50 = 19.2, pa je znatno skuplja od kompanije A.',
        stubici('P/E pre i posle normalizacije', [['A', 12, '12×'], ['B, prijavljeni', 8, '8×', 'siva'], ['B, normalizovani', 19.2, '19.2×', 'crvena']])]
    ],
    zakljucak: 'Nizak P/E može biti zamka kada se računa na zaradi koja se neće ponoviti.'
  },
  'sentiment': {
    uvod: 'Kompanija objavi zaradu po akciji od 1.20, dok je tržište očekivalo 1.35, a objava stiže u 16:10, posle zatvaranja berze.',
    koraci: [
      ['Kada je informacija dostupna', 'Berza je već zatvorena, pa se na vest prvi put može reagovati tek narednog dana. Od tog trenutka merimo reakciju.'],
      ['Veličina iznenađenja', 'Ostvarena zarada je ispod očekivane za 0.15, odnosno za oko 11%.',
        stubici('Očekivana i ostvarena zarada po akciji', [['Očekivano', 1.35, '1.35', 'siva'], ['Ostvareno', 1.2, '1.20', 'crvena']])],
      ['Reakcija u odnosu na tržište', 'Akcija naredni dan poraste 0.5%, ali indeks poraste 2%, pa je relativna reakcija 0.5 − 2 = −1.5 procentnih poena.',
        stubici('Prinos narednog dana', [['Akcija', 0.5, '+0.5%'], ['Indeks', 2, '+2%', 'siva'], ['Akcija u odnosu na indeks', -1.5, '−1.5 p.p.', 'crvena']])]
    ],
    zakljucak: 'Akcija je porasla, a ipak je zaostala za tržištem, što se vidi tek kada se uporedi sa indeksom.'
  },
  '3-3/c1': {
    uvod: 'Plan je predviđao kupovinu po 50, zaštitni nalog (stop) na 46 i cilj na 60.',
    koraci: [
      ['Odnos po prvobitnom planu', 'Mogući dobitak je 60 − 50 = 10, a mogući gubitak 50 − 46 = 4, pa je odnos nagrade i rizika 2.5.'],
      ['Cena skoči pre ulaza', 'Ako kupite po 56 uz iste nivoe, dobitak se smanjuje na 4, a gubitak raste na 10, pa odnos pada na 0.4.',
        linija('Isti plan, dve ulazne cene', {
          serije: [{ime: 'cena', t: [[0, 49], [1, 50], [2, 51], [3, 53.5], [4, 56]]}],
          nivoi: [[60, 'cilj 60', 'plava'], [46, 'stop 46', 'crvena']], tacke: [[1, 50, 'plan 50'], [4, 56, 'skok 56']], y: [43, 63]
        })],
      ['Najviša prihvatljiva cena', 'Ako tražite odnos od najmanje 2, mora da važi (60 − ulaz) / (ulaz − 46) ≥ 2, odakle je ulaz najviše (60 + 2 × 46) / 3 ≈ 50.67 pre troškova.',
        linija('Odnos nagrade i rizika prema ulaznoj ceni', {
          serije: [{t: Array.from({length: 17}, (_, i) => { const u = 49 + i / 2; return [u, (60 - u) / (u - 46)]; })}],
          nivoi: [[2, 'najmanje 2', 'crvena']], tacke: [[50, 2.5, '2.5'], [56, 0.4, '0.4']], xOznake: [50, 52, 54, 56].map(v => [v, String(v)]), xNaziv: 'ulazna cena', y: [0, 4.2]
        })]
    ],
    zakljucak: 'Strah od propuštene prilike navodi na kupovinu po ceni pri kojoj plan više nema smisla.'
  },
  '3-3/c3': {
    uvod: 'Akciju ste kupili po 100, sada vredi 72 na tržištu, a nova procena vrednosti, posle trajnog pada marže, iznosi oko 68.',
    koraci: [
      ['Kupovna cena vas vezuje', 'Prirodno je čekati da se cena vrati na 100, jer se gubitak teško priznaje. Tržište, međutim, ne zna po kojoj ste ceni kupili.',
        stubici('Tri cene', [['Kupovna cena', 100, '100', 'siva'], ['Tržišna cena danas', 72, '72'], ['Nova procena vrednosti', 68, '68', 'crvena']])],
      ['Pitanje koje uklanja vezivanje', 'Zamislite da akciju danas nemate i procenite da li biste je kupili po 72 uz iste informacije.'],
      ['Ako je odgovor ne', 'Zadržavanje je tada isto što i nova kupovina po ceni višoj od procenjene vrednosti, pa preostaje samo da uračunate troškove i porez pri prodaji.'],
      ['Dnevnik odluka', 'Da biste kasnije mogli pošteno da ocenite odluku, pre nje zapišite stavke iz leve kolone tabele, a posle nje stavke iz desne.']
    ],
    zakljucak: 'Odluku o zadržavanju donosite prema onome što akcija sada vredi, a ne prema onome što ste za nju platili.',
    tabela: true
  },
  '3-2/c1': {
    uvod: 'Akciju kupujete po 50, zaštitni nalog (stop) je na 47, a cilj na 57.50.',
    koraci: [
      ['Nagrada i rizik', 'Mogući dobitak po akciji je 57.50 − 50 = 7.50, a mogući gubitak 50 − 47 = 3, pa je odnos 2.5.',
        linija('Plan trgovine', {
          serije: [{t: [[0, 50], [1, 50]], ton: 'siva'}], xOznake: [],
          nivoi: [[57.5, 'cilj 57.50, nagrada 7.50', 'plava'], [50, 'ulaz 50', 'siva'], [47, 'stop 47, rizik 3', 'crvena']], y: [45, 60], visina: 180
        })],
      ['Prag uspešnosti bez troškova', 'Pitamo koliko često morate biti u pravu da na duge staze ne gubite. To je 3 / (7.50 + 3) ≈ 28.57%.'],
      ['Trošak podiže prag', 'Uz trošak od 0.30 po akciji prag je (3 + 0.30) / 10.50 ≈ 31.43%.'],
      ['Očekivani rezultat', 'Za datu uspešnost p očekivanje je p × 7.50 − (1 − p) × 3 − 0.30. Ispod praga linija je ispod nule, a iznad njega strategija zarađuje.',
        linija('Očekivani rezultat po akciji prema uspešnosti', {
          serije: [{t: [[10, -2.25], [70, 4.05]]}], nivoi: [[0, 'nula', 'siva']],
          tacke: [[31.43, 0, '31.43%'], [40, 0.9, '0.90', 'iznad']], xOznake: [10, 30, 50, 70].map(p => [p, p + '%']), xNaziv: 'uspešnost'
        })]
    ],
    zakljucak: 'Dobar odnos nagrade i rizika vredi samo ako je stvarna uspešnost pouzdano iznad praga.'
  },
  '3-2/c2': {
    uvod: 'Portfolio vredi 10 000 evra, na jednu trgovinu rizikujete 0.75%, ulaz je 50, stop 47, a trošak 0.20 po akciji.',
    koraci: [
      ['Budžet rizika', 'Najveći planirani gubitak je 10 000 × 0.75% = 75 evra.'],
      ['Rizik po akciji', 'Svaka akcija nosi 3 evra do stopa i 0.20 evra troška, ukupno 3.20.'],
      ['Broj akcija', 'Budžet delimo rizikom po akciji i zaokružujemo naniže, 75 / 3.20 ≈ 23.4, pa kupujete 23 akcije.'],
      ['Stres sa cenovnom prazninom', 'Ako cena otvori mnogo niže i nalog bude izvršen tek na 42, gubitak po akciji je 8 evra uz 0.20 troška, pa ukupno gubite 23 × 8.20 = 188.60 evra.',
        linija('Stop na papiru i izvršenje posle praznine', {
          serije: [{ime: 'cena', t: [[0, 50], [1, 49], [2, 48.2], [2, 42], [3, 41.5]]}],
          nivoi: [[50, 'ulaz 50', 'siva'], [47, 'stop 47', 'crvena']], tacke: [[2, 42, 'izvršenje 42', 'ispod']], y: [38, 53]
        })],
      ['Poređenje', 'Po planu biste izgubili 23 × 3.20 = 73.60 evra, a posle praznine više od dvostrukog budžeta.',
        stubici('Gubitak na 23 akcije', [['Budžet rizika', 75, '75', 'siva'], ['Izvršenje na 47', 73.6, '73.60'], ['Izvršenje na 42', 188.6, '188.60', 'crvena']])]
    ],
    zakljucak: 'Zaštitni nalog ograničava planirani gubitak, ali ne i cenu po kojoj će biti izvršen.'
  },
  '3-3/c4': {
    uvod: 'Vraćamo se fiktivnom proizvođaču i proveravamo da li je predloženi plan sa ulazom na 49, stopom na 45 i prvim ciljem na 52 prihvatljiv.',
    koraci: [
      ['Plan na grafikonu', 'Nagrada do cilja je 52 − 49 = 3, a rizik do stopa 49 − 45 = 4, pa je odnos 0.75 i pre troškova.',
        linija('Predloženi ulaz, stop i cilj', {
          serije: [{t: [[0, 49], [1, 49]], ton: 'siva'}], xOznake: [],
          nivoi: [[52, 'cilj i otpor 52, nagrada 3', 'plava'], [49, 'ulaz 49', 'siva'], [45, 'stop 45, rizik 4', 'crvena']], y: [43, 54], visina: 180
        })],
      ['Zarada i novčani tok', 'Normalizovana zarada po akciji pala je sa 4 na 3, a operativni tok sa 90 na 65.',
        stubici('Ranije i sada', [['Operativni tok ranije', 90, '90', 'siva'], ['Operativni tok sada', 65, '65', 'crvena'], ['CapEx ranije', 30, '30', 'siva'], ['CapEx sada', 35, '35']])],
      ['Slobodni novčani tok', 'Kada od operativnog toka oduzmemo CapEx, FCF pada sa 90 − 30 = 60 na 65 − 35 = 30, dakle prepolovljen je.'],
      ['Šta može da promeni tezu', 'Proverite koliko procena vrednosti zavisi od normalizovane zarade od 3 i šta se dešava ako se potraživanja ne naplate ili dug ne bude refinansiran na vreme.']
    ],
    zakljucak: 'Uz odnos ispod 1 i slabiji novčani tok razumna odluka je čekanje, uz unapred zapisan uslov pod kojim biste plan ponovo razmotrili.'
  },
  'p3-redosled': {
    uvod: 'Imamo cene zatvaranja za osam dana, pri čemu za treći dan podatak nedostaje, a za peti piše 160, i od te serije želimo da napravimo ulaz za model.',
    koraci: [
      ['Pogledajte sirove podatke', 'Pre bilo kakve izmene proverite da li je kolona brojčana i nacrtajte seriju. Prazan treći dan i skok petog dana na grafikonu se vide odmah.',
        linija('Sirova serija bez trećeg dana', {
          serije: [{t: [[1, 100], [2, 102]], ton: 'siva'}, {t: [[4, 104], [5, 160], [6, 108], [7, 112], [8, 116]], ton: 'siva'}],
          tacke: [[5, 160, '160']], x: [1, 8], y: [85, 172], xOznake: [1, 2, 3, 4, 5, 6, 7, 8].map(d => [d, String(d)]), xNaziv: 'dan'
        })],
      ['Popunite prazninu bez gledanja unapred', 'Berza je trećeg dana bila otvorena, ali je zapis izgubljen. Prenosimo poslednju poznatu cenu, 102 (ffill), jer bi interpolacija između 102 i 104 koristila cenu koja tog dana još nije bila poznata.'],
      ['Proverite ekstremnu vrednost u izvoru', 'Vrednost 160 se ne briše samo zato što odskače. Pretpostavimo da izvor za peti dan pokazuje 106, pa je 160 greška unosa i ispravljamo je. Da je izvor potvrdio 160, vrednost bi ostala.',
        linija('Serija posle popunjavanja i ispravke', {
          serije: [{t: [[1, 100], [2, 102], [3, 102], [4, 104], [5, 106], [6, 108], [7, 112], [8, 116]]}],
          tacke: [[3, 102, 'ffill 102', 'ispod'], [5, 106, '106']], y: [96, 120], xOznake: [1, 2, 3, 4, 5, 6, 7, 8].map(d => [d, String(d)]), xNaziv: 'dan'
        })],
      ['Podelite po vremenu', 'Prvih šest dana čine trening skup, a poslednja dva test skup. Podela ide pre skaliranja, da test ne bi uticao na parametre.'],
      ['Naučite parametre samo na treningu', 'Na trening skupu najmanja cena je 100, a najveća 108, pa svaku cenu skaliramo kao (x − 100) / (108 − 100).'],
      ['Primenite iste parametre na test', 'Cene 112 i 116 daju 1.5 i 2.0. Izlazak iznad 1 nije greška, nego znak da je cena viša od svega što je model video na treningu.',
        stubici('Skalirane vrednosti po danima', [['Dan 1, trening', 0, '0'], ['Dan 2, trening', 0.25, '0.25'], ['Dan 3, trening', 0.25, '0.25'], ['Dan 4, trening', 0.5, '0.50'], ['Dan 5, trening', 0.75, '0.75'], ['Dan 6, trening', 1, '1.00'], ['Dan 7, test', 1.5, '1.50', 'crvena'], ['Dan 8, test', 2, '2.00', 'crvena']])],
      ['Šta bi se desilo uz curenje', 'Da smo maksimum uzeli iz cele serije, on bi bio 116, pa bi šesti dan umesto 1.00 dobio 0.50. Trening bi tada nosio informaciju o ceni koja se pojavila tek kasnije.',
        stubici('Šesti dan pri dva načina učenja parametara', [['Maksimum iz treninga', 1, '1.00'], ['Maksimum iz cele serije', 0.5, '0.50', 'crvena']])]
    ],
    zakljucak: 'Agregacija i redukcija dimenzionalnosti ovde nisu potrebne, jer imamo jednu kolonu i dnevni nivo nam odgovara, ali redosled ostalih koraka ostaje isti i na velikoj tabeli.'
  },
  'p12-tok': {
    uvod: 'Prođimo ceo tok na jednoj strategiji, preseku pokretnih proseka, da bi se videlo šta svaki korak daje.',
    koraci: [
      ['Ideja i pravilo', 'Kada je prosek poslednjih 20 dana iznad proseka poslednjih 100 dana, tržište je u uzlaznom trendu i držimo SPY, a inače smo u gotovini.'],
      ['Test sa početnim parametrima', 'Sa vrednostima 20 i 100 Šarpov racio je 0.83 na treningu i 0.65 na testu.'],
      ['Optimizacija na treningu', 'Od 70 kombinacija najbolja na treningu je 5 i 175, sa Šarpovim raciom 1.23.'],
      ['Provera na testu', 'Ista kombinacija na testu daje 0.44, manje od početnih parametara.',
        stubici('Šarpov racio pre i posle optimizacije', [['20 i 100, trening', 0.83, '0.83', 'siva'], ['5 i 175, trening', 1.23, '1.23'], ['20 i 100, test', 0.65, '0.65', 'siva'], ['5 i 175, test', 0.44, '0.44', 'crvena']])],
      ['Odluka', 'Optimizacija je popravila prošlost, a ne i nove podatke, pa zadržavamo 20 i 100.']
    ],
    zakljucak: 'Poenta optimizacije nije najveći broj na treningu, nego izbor koji i dalje radi na podacima koje nije video.'
  },
  'p12-s5': {
    uvod: 'Poredimo četiri strategije na testu po dva merila, koliko zarađuju i koliko najviše padaju.',
    koraci: [
      ['Godišnji prinos', 'Kupi i drži donosi najviše, a presek proseka mu je najbliži.',
        stubici('Godišnji prinos na testu', [['Presek proseka', 7.2, '7.2%'], ['RSI(2)', 2.5, '2.5%'], ['Donchian', 4.4, '4.4%'], ['Engulfing', 0.6, '0.6%'], ['Kupi i drži', 10.1, '10.1%', 'siva']])],
      ['Najveći pad', 'Sve četiri strategije imaju plići pad, jer deo vremena provode u gotovini.',
        stubici('Najveći pad na testu', [['Presek proseka', -19.5, '−19.5%', 'plava'], ['RSI(2)', -5.7, '−5.7%', 'plava'], ['Donchian', -17.3, '−17.3%', 'plava'], ['Engulfing', -7.0, '−7.0%', 'plava'], ['Kupi i drži', -24.5, '−24.5%', 'siva']])]
    ],
    zakljucak: 'Manji pad sam po sebi nije prednost ako se plaća gotovo celim prinosom, pa se oba broja čitaju zajedno.'
  },
  'op-trazenje': {
    uvod: 'Tražimo parametre za presek proseka, brzi od 5 do 50 i spori od 50 do 200 dana.',
    koraci: [
      ['Šta menjamo', 'Brzi prosek ima 10 vrednosti, a spori 7, što daje 70 kombinacija sa različitim prozorima.'],
      ['Najbolje polje', 'Na treningu pobeđuje 5 i 175, sa Šarpovim raciom 1.23.'],
      ['Susedi najboljeg polja', 'Prosek tog polja i njegovih suseda je 1.10, pa mala promena parametara ne briše rezultat.',
        stubici('Šarpov racio na treningu', [['Najbolje polje, 5 i 175', 1.23, '1.23'], ['Prosek susedstva 3 × 3', 1.1, '1.10'], ['Početni parametri, 20 i 100', 0.83, '0.83', 'siva']])],
      ['Zamrznite izbor', 'Zapišite izabrane vrednosti i broj isprobanih kombinacija pre nego što pogledate test.']
    ],
    zakljucak: 'Optimizacija daje kandidata, a ne dokaz, pa sledi provera na testu.'
  },
  'op-provera': {
    uvod: 'Proveravamo kandidata iz prethodnog poglavlja, brzi 5 i spori 175, redom kroz četiri provere.',
    koraci: [
      ['Pad na testu', 'Šarpov racio pada sa 1.23 na 0.44, dok početni parametri na testu daju 0.65. Nije prošlo.',
        stubici('Šarpov racio na testu', [['Izabrano, 5 i 175', 0.44, '0.44', 'crvena'], ['Početno, 20 i 100', 0.65, '0.65', 'siva']])],
      ['Mesto na testu', 'Izabrana kombinacija bolja je od svega 29% kombinacija na testu. Nije prošlo.'],
      ['Spirmanov koeficijent', 'Koeficijent iznosi −0.54, pa su kombinacije dobre na treningu na testu pretežno slabije. Nije prošlo.'],
      ['Plato', 'Susedi imaju prosek 1.10, pa je izbor na platou. Ovo jedino prolazi.'],
      ['Odluka', 'Tri od četiri provere ne prolaze, a ni walk-forward sa 0.89 ne nadmašuje Kupi i drži sa 0.93, pa zadržavamo 20 i 100.']
    ],
    zakljucak: 'Plato sam nije dovoljan, jer i cela dobra oblast na treningu može da oslabi kada se tržište promeni.'
  },
  'p1-sistem': {
    uvod: 'Imate 10 000 dinara i pravilo da posle dana u kome cena akcije poraste kupite 50 akcija po ceni zatvaranja sledećeg dana.',
    koraci: [
      ['Početno stanje', 'Stanje sistema čine gotovina i broj akcija, pa na početku imate 10 000 dinara i nijednu akciju.'],
      ['Ulaz iz okruženja', 'Cena na zatvaranju prvog dana je 100, a drugog 105. Rast je nova informacija koja na kraju drugog dana pokreće pravilo.',
        linija('Cena kroz pet dana', {
          serije: [{t: [[1, 100], [2, 105], [3, 106], [4, 110], [5, 108]]}],
          tacke: [[2, 105, 'signal'], [3, 106, 'kupovina 106', 'ispod']], y: [95, 115], xOznake: [1, 2, 3, 4, 5].map(d => [d, d + '. dan'])
        })],
      ['Prelaz u novo stanje', 'Trećeg dana kupujete po 106, pa se gotovina smanjuje na 10 000 − 50 × 106 = 4 700 dinara, a u portfoliju se pojavljuje 50 akcija.'],
      ['Izlaz koji merimo', 'Petog dana cena je 108, pa portfolio vredi 4 700 + 50 × 108 = 10 100 dinara.'],
      ['Isti račun uz curenje informacija', 'Da ste kupili već prvog dana po 100, „znajući“ da će cena sutra porasti, imali biste 10 400 dinara. Taj dobitak u stvarnosti nije bio dostupan.',
        stubici('Dobit posle pet dana', [['Odluka na osnovu poznatog', 100, '100'], ['Odluka uz pogled u budućnost', 400, '400', 'crvena']])]
    ],
    zakljucak: 'Rezultat je pošten samo ako svaka odluka koristi podatke koji su u tom trenutku već postojali.'
  },
  'p6-mql4-test': {
    uvod: 'Optimizujete ekspert savetnik sa tri parametra iz tabele iznad, a rezultati u ovom primeru su izmišljeni da bi se videlo kako se čitaju.',
    koraci: [
      ['Koliko kombinacija tester isprobava', 'Svaki od tri parametra ima po četiri vrednosti, pa je ukupno 4 × 4 × 4 = 64 kombinacije.'],
      ['Najveći profit na optimizacionom periodu', 'Držimo stopLoss i takeProfit na istim vrednostima i menjamo samo kraći prosek. Period 5 daje najveći profit, ali susedni period 6 završava u gubitku, pa je to usamljeni vrh.',
        stubici('Profit na optimizacionom periodu', [['Kraći prosek 5', 2400, '2 400'], ['Kraći prosek 6', -300, '−300', 'crvena'], ['Kraći prosek 7', 1300, '1 300'], ['Kraći prosek 8', 1400, '1 400']])],
      ['Izbor iz stabilne oblasti', 'Periodi 7 i 8 daju sličan profit, pa mala promena parametra ne menja bitno rezultat. Zato biramo 8, iako nije prvi na listi.'],
      ['Provera na kasnijem periodu', 'Obe kombinacije bez ikakve izmene puštamo na period koji nije korišćen u optimizaciji. Pre zaključka pogledajte i broj naloga, jer mali broj trgovina ne dokazuje mnogo.',
        stubici('Profit na kasnijem periodu', [['Kraći prosek 5', -600, '−600', 'crvena'], ['Kraći prosek 8', 900, '900']])]
    ],
    zakljucak: 'Prvi red izveštaja iz testera nije isto što i najbolji izbor, pa se parametri biraju po stabilnosti i potvrđuju na novim podacima.'
  }
};

/* ---------- crtanje ---------- */
const grafLista = [];
function grafHtml(g) {
  const naslov = `<figcaption>${esc(g.naslov)}</figcaption>`;
  if (g.tip === 'linija') {
    grafLista.push(g);
    const imena = (g.serije || []).filter(s => s.ime);
    const legenda = imena.length > 1 ? `<div class="pr-legenda">${imena.map(s => `<span class="g-${s.ton || 'plava'}">${esc(s.ime)}</span>`).join('')}</div>` : '';
    return `<figure class="pr-graf">${naslov}${legenda}<div class="pr-svg" data-graf="${grafLista.length - 1}"></div></figure>`;
  }
  /* stubići od nule, a kod vodopada svaki korak počinje tamo gde je prethodni stao */
  let tok = 0;
  const redovi = g.stavke.map(([ime, v, ispis, vrsta]) => {
    let a = 0, b = v, ton = vrsta || (v < 0 ? 'crvena' : 'plava');
    if (g.tip === 'vodopad') {
      if (vrsta === 'ukupno') { tok = v; ton = 'siva'; } else { a = tok; b = tok + v; tok = b; ton = v < 0 ? 'crvena' : 'plava'; }
    }
    return {ime, ispis, ton, a: Math.min(a, b), b: Math.max(a, b)};
  });
  const min = Math.min(0, ...redovi.map(r => r.a)), max = Math.max(0, ...redovi.map(r => r.b)), s = max - min || 1;
  return `<figure class="pr-graf">${naslov}${redovi.map(r => `<div class="pr-red"><span class="pr-ime">${esc(r.ime)}</span><span class="pr-traka">${min < 0 ? `<i class="pr-nula" style="left:${-min / s * 100}%"></i>` : ''}<b class="g-${r.ton}" style="left:${(r.a - min) / s * 100}%;width:${(r.b - r.a) / s * 100}%"></b></span><span class="pr-broj">${esc(r.ispis)}</span></div>`).join('')}</figure>`;
}

function crtajLiniju(el, g) {
  const W = Math.round(el.clientWidth), H = g.visina || 230;
  if (!W || el.dataset.w === String(W)) return;
  el.dataset.w = W;
  const sve = (g.serije || []).flatMap(s => s.t), svece = g.svece || [];
  const xs = [...sve.map(t => t[0]), ...svece.map(c => c[0])];
  const ys = [...sve.map(t => t[1]), ...svece.flatMap(c => [c[2], c[3]]), ...(g.nivoi || []).map(n => n[0])];
  const [x0, x1] = g.x || [Math.min(...xs), Math.max(...xs)];
  let [y0, y1] = g.y || [Math.min(...ys), Math.max(...ys)];
  if (!g.y) { const p = (y1 - y0) * 0.14 || 1; y0 -= p; y1 += p; }
  const fy = g.yFmt || (v => brojevi({maximumFractionDigits: 2}).format(v));
  const podeoci = osaPodeoci(y0, y1, H - 40, fy);
  const L = Math.max(...podeoci.map(v => fy(v).length), 2) * 6.5 + 12, R = W - 12, T = 10;
  const B = H - (g.xNaziv ? 36 : g.xOznake?.length ? 22 : 10);
  const X = x => L + 8 + (R - L - 16) * (x - x0) / (x1 - x0 || 1), Y = y => B - (B - T) * (y - y0) / (y1 - y0);
  const tekst = (x, y, t, klasa = '', sidro = 'middle') => `<text x="${x}" y="${y}" text-anchor="${sidro}" class="${klasa}">${esc(t)}</text>`;
  let s = podeoci.map(v => `<line class="pr-mreza" x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}"/>${tekst(L - 6, Y(v) + 4, fy(v), 'pr-osa', 'end')}`).join('');
  s += (g.nivoi || []).map(([v, , ton]) => `<line class="pr-nivo g-${ton}" x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}"/>`).join('');
  s += svece.map(([x, o, h, l, c]) => {
    const ton = c >= o ? 'plava' : 'crvena', bw = Math.min(34, (R - L) / 8);
    return `<line class="pr-linija g-${ton}" x1="${X(x)}" x2="${X(x)}" y1="${Y(h)}" y2="${Y(l)}"/><rect class="g-${ton}" x="${X(x) - bw / 2}" y="${Y(Math.max(o, c))}" width="${bw}" height="${Math.max(2, Math.abs(Y(o) - Y(c)))}"/>`;
  }).join('');
  s += (g.serije || []).map(r => `<polyline class="pr-linija g-${r.ton || 'plava'}${r.crtice ? ' pr-crtice' : ''}" points="${r.t.map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}"/>`).join('');
  s += (g.nivoi || []).map(([v, t]) => tekst(L + 6, Y(v) - 5, t, 'pr-natpis', 'start')).join('');
  s += (g.tacke || []).map(([x, y, t, gde]) => {
    const px = X(x), sidro = px > R - 40 ? 'end' : px < L + 40 ? 'start' : 'middle';
    return `<circle class="pr-tacka" cx="${px}" cy="${Y(y)}" r="4"/>${tekst(px, Y(y) + (gde === 'ispod' ? 17 : -9), t, 'pr-natpis pr-jak', sidro)}`;
  }).join('');
  const oznake = g.xOznake || [];
  s += oznake.map(([x, t], i) => tekst(X(x), B + 15, t, 'pr-osa', i === 0 && X(x) < L + 20 ? 'start' : X(x) > R - 20 ? 'end' : 'middle')).join('');
  if (g.xNaziv) s += tekst((L + R) / 2, H - 4, g.xNaziv, 'pr-osa');
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(g.naslov)}">${s}</svg>`;
}

const grafPosmatrac = window.ResizeObserver ? new ResizeObserver(stavke => requestAnimationFrame(() => stavke.forEach(e => crtajLiniju(e.target, grafLista[+e.target.dataset.graf])))) : null;
function crtajPrimere(koren) {
  /* vidljivo poglavlje se crta odmah, a posmatrač docrtava skrivena i prati promenu širine */
  koren.querySelectorAll('.pr-svg').forEach(el => { crtajLiniju(el, grafLista[+el.dataset.graf]); grafPosmatrac?.observe(el); });
}

function renderPrimer(key, tabela) {
  const p = primeri[key];
  return `<p>${fmt(p.uvod)}</p><ol class="pr-koraci">${p.koraci.map(([n, t, g]) => `<li><h4>${esc(n)}</h4><p>${fmt(t)}</p>${g ? grafHtml(g) : ''}</li>`).join('')}</ol>${p.tabela ? tabela : ''}<p class="pr-zakljucak">${fmt(p.zakljucak)}</p>`;
}
