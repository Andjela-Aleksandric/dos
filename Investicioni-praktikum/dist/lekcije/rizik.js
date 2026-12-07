/* Sadržaj lekcije koji se učitava tek kad se ona otvori: dopune, slučajevi iz prakse, primeri i beleške. */
Object.assign(dopuna, {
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
      naslov: 'Uticaj troška',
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
      naslov: 'Planirani i stvarni gubitak',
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
      naslov: 'Odluka u tri koraka',
      koraci: [
        'Procenjena vrednost akcije na osnovu FCF-a je 120, a cena 95, pa je margina sigurnosti oko 21%.',
        'Cena je na podršci kod 93, a RSI pokazuje pozitivnu divergenciju, pa je ulaz po 95 sa stopom na 89 tehnički opravdan.',
        'Cilj od 115 daje odnos nagrade i rizika (115 − 95)/(95 − 89) ≈ 3,3.',
        'Uz kapital od 1.000.000 i rizik od 1%, količina je 10.000 / 6 ≈ 1.666 akcija.'
      ],
      zakljucak: 'Svaki korak odluke ima zapisan argument, pa se posle ishoda može utvrditi koji deo procene je bio dobar, a koji nije.'
    }
  }
});
Object.assign(praksaSlucaj, {
  '3-2/c1': {
    naslov: 'Odnos 3 prema 1 koji gubi',
    situacija: 'Trgovac bira samo pozicije sa odnosom nagrade i rizika 3, ali takvi ciljevi se dostižu u svega 20% slučajeva.',
    vizual: {
      tip: 'stubovi', jedinica: 'R po nalogu',
      stavke: [
        {oznaka: 'R = 3, uspešnost 20%', vrednost: -0.2, uloga: 'greska'},
        {oznaka: 'R = 1, uspešnost 60%', vrednost: 0.2, uloga: 'ispravno'}
      ],
      opis: 'Očekivanje je 0,2 · 3 − 0,8 · 1 = −0,2 R, odnosno 0,6 · 1 − 0,4 · 1 = +0,2 R.'
    },
    greska: {naslov: 'Odnos bez verovatnoće', tekst: 'Visok odnos nagrade i rizika smatra se dovoljnim, iako su udaljeni ciljevi retko dostignuti.'},
    ispravno: {naslov: 'Očekivana vrednost i prag', tekst: 'Prag uspešnosti računa se kao L / (G + L), a stvarna uspešnost iz testa mora biti jasno iznad njega, i to posle troškova.'},
    pouka: 'Odnos nagrade i rizika ima smisla samo zajedno sa verovatnoćom da se cilj dostigne.'
  },
  '3-2/c2': {
    naslov: 'Gubitak tri puta veći od planiranog',
    situacija: 'Pozicija od 500 akcija ima stop na 760, uz ulaz po 800, pa je planirani gubitak 1% kapitala. Posle loše vesti akcija otvara na 680.',
    vizual: {
      tip: 'stubovi', jedinica: '% kapitala',
      stavke: [
        {oznaka: 'Planirani gubitak', vrednost: -1, uloga: 'osnova'},
        {oznaka: 'Gubitak pri jazu · 500 akcija', vrednost: -3, uloga: 'greska'},
        {oznaka: 'Gubitak pri jazu · 330 akcija', vrednost: -2, uloga: 'ispravno'}
      ],
      opis: 'Pozicija prilagođena stresnom scenariju ograničava gubitak i kada stop ne može da se izvrši po planu.'
    },
    greska: {naslov: 'Veličina samo prema stopu', tekst: 'Pretpostavlja se da će stop uvek biti izvršen po zadatoj ceni, pa jaz utrostručava gubitak.'},
    ispravno: {naslov: 'Provera stresnog scenarija', tekst: 'Pozicija se računa i za realan jaz, na primer pad od 15%, i smanjuje dok gubitak u tom scenariju ne bude prihvatljiv.'},
    pouka: 'Veličinu pozicije određuje najgori realan scenario, a ne samo rastojanje do stopa.'
  },
  '3-3/c4': {
    naslov: 'Dobra analiza bez plana izlaza',
    situacija: 'Fundamentalna i tehnička analiza ukazuju na kupovinu po 95, ali investitor ne postavlja stop, jer veruje u svoju procenu vrednosti.',
    vizual: {
      tip: 'linije', jedinica: 'cena', xIme: 'Nedelja', x: ['0', '1', '2', '3', '4', '5', '6', '7'],
      serije: [{ime: 'Cena posle ulaza', uloga: 'osnova', vrednosti: [95, 97, 93, 89, 88, 86, 84, 85]}],
      nivoi: [{y: 89, tekst: 'planirani stop 89', uloga: 'ispravno'}],
      oznake: [{i: 3, serija: 0, tekst: 'izlaz po planu −6,3%', uloga: 'ispravno'}, {i: 6, serija: 0, tekst: 'bez stopa −11,6%', uloga: 'greska'}],
      opis: 'Bez unapred određenog izlaza gubitak raste dok se procena ne promeni.'
    },
    greska: {naslov: 'Uverenje umesto plana', tekst: 'Pad cene se tumači kao još bolja prilika, pa gubitak raste bez jasne tačke u kojoj se ideja proglašava pogrešnom.'},
    ispravno: {naslov: 'Odluka sa tri dela', tekst: 'Uz procenu vrednosti i trenutak ulaza unapred se zapisuju stop, cilj i veličina pozicije, pa je gubitak ograničen na 6,3%.'},
    pouka: 'Dobra analiza bez upravljanja rizikom je samo mišljenje.'
  }
});
Object.assign(praksaSlucaj2, {
  '3-2/c1': {
    naslov: 'Veličina pozicije prema volatilnosti',
    situacija: 'Trgovac uvek kupuje 1.000 akcija, bez obzira da li je akcija mirna ili volatilna.',
    vizual: {
      tip: 'stubovi', jedinica: '% računa',
      stavke: [
        {oznaka: 'Mirna akcija · fiksno', vrednost: 0.6, uloga: 'osnova'},
        {oznaka: 'Volatilna akcija · fiksno', vrednost: 2.4, uloga: 'greska'},
        {oznaka: 'Volatilna akcija · prema ATR-u', vrednost: 1, uloga: 'ispravno'}
      ],
      opis: 'Isti broj akcija nosi četiri puta veći rizik kod volatilne akcije.'
    },
    greska: {naslov: 'Fiksan broj akcija', tekst: 'Rizik po nalogu zavisi od toga koja je akcija izabrana, pa jedan nalog može da odnese više nego četiri prethodna.'},
    ispravno: {naslov: 'Rizik kao polazna tačka', tekst: 'Broj akcija = (1% računa) / (2 · ATR). Svaki nalog tada nosi isti rizik.'},
    tok: [
      {i: 1, naslov: 'Mirna akcija', tekst: 'Kod mirne akcije ATR je mali, pa gubitak do stopa iznosi 0,6% računa.'},
      {i: 2, naslov: 'Volatilna akcija', tekst: 'Isti broj akcija volatilne akcije, čiji je ATR četiri puta veći, nosi rizik od 2,4% računa.'},
      {i: 3, naslov: 'Prilagođena pozicija', tekst: 'Sa oko 420 akcija rizik pada na 1%, pa veličinu pozicije računajte pre svakog naloga, a ne jednom za sve.'}
    ]
  },
  '3-3/c4': {
    naslov: 'Pomični stop koji čuva dobitak',
    situacija: 'Trgovac kupuje na 100 sa stopom na 94. Kada cena poraste, pomera stop prema pravilu, a ne prema osećaju.',
    vizual: {
      tip: 'linije', jedinica: 'din.', xIme: 'Dan', x: ['1', '', '3', '', '5', '', '7', ''],
      serije: [
        {ime: 'Cena', uloga: 'osnova', vrednosti: [100, 104, 109, 113, 111, 115, 108, 104]},
        {ime: 'Pomični stop', uloga: 'ispravno', vrednosti: [94, 98, 103, 107, 107, 109, 109, 109]}
      ],
      oznake: [{i: 6, serija: 0, tekst: 'izlaz na 109', uloga: 'ispravno'}],
      opis: 'Stop prati cenu na rastojanju od 6 dinara i nikada se ne spušta.'
    },
    greska: {naslov: 'Stop koji se ne pomera', tekst: 'Sa stopom na 94 dobitak od 15 dinara se gotovo ceo vraća kada cena padne na 104.'},
    ispravno: {naslov: 'Pravilo pomeranja', tekst: 'Stop se pomera na najviše zatvaranje minus 6 dinara. Izlaz na 109 čuva 9 dinara dobitka.'},
    tok: [
      {i: 3, naslov: 'Stop iznad ulaza', tekst: 'Stop je podignut na 103, iznad ulazne cene, pa nalog više ne može da završi gubitkom.'},
      {i: 6, naslov: 'Novi vrh', tekst: 'Cena dostiže novi vrh na 115, a stop se pomera na 109.'},
      {i: 7, naslov: 'Izlaz', tekst: 'Cena pada na 108, pa se stop aktivira na 109.'},
      {i: 8, naslov: 'Pravilo', tekst: 'Rastojanje stopa odredite unapred, na primer prema ATR-u, i stop pomerajte samo u smeru dobitka.'}
    ]
  }
});
Object.assign(praksaTok, {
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
  ]
});
Object.assign(praksaPrimeri, {
  '3-2/c1': [
    'Profesionalni trgovci odnos nagrade i rizika određuju pre ulaska u svaku poziciju i retko ulaze u trgovine sa odnosom manjim od 1,5 do 2. Važnija od samog odnosa je, međutim, kombinacija odnosa i stvarne uspešnosti, pa se oba podatka redovno prate u statistici trgovanja.',
    'Na platformama za trgovanje alat za određivanje nivoa stopa i cilja automatski prikazuje odnos nagrade i rizika, ali odgovornost da su nivoi postavljeni na smislenim mestima, a ne samo radi lepog odnosa, ostaje na trgovcu.'
  ],
  '3-2/c2': [
    'Pravilo fiksnog procenta rizika, najčešće od 0,5% do 2% računa po trgovini, osnovni je princip upravljanja novcem kod većine profesionalnih trgovaca. Ono obezbeđuje da ni niz od deset uzastopnih gubitaka ne ugrozi račun, jer se veličina pozicije automatski smanjuje kako kapital opada.',
    'Fondovi pored rizika pojedinačne pozicije prate i ukupnu izloženost po sektorima i faktorima, jer u periodima krize korelacije rastu i pozicije koje su delovale nezavisno počinju da gube istovremeno.'
  ],
  '3-3/c4': [
    'Investiciona beleška poput ove standardan je dokument u fondovima i bankama, u kome analitičar na jednoj do dve strane predstavlja tezu, ključne brojeve, rizike i plan izvršenja, a investicioni komitet na osnovu nje donosi odluku. Dobra beleška uvek sadrži i jasan uslov pod kojim se teza napušta.',
    'Kombinacija fundamentalne i tehničke analize u istoj belešci uobičajena je u praksi, jer fundamentalna analiza odgovara na pitanje šta kupiti, a tehnička na pitanje kada i pod kojim uslovima.'
  ]
});
Object.assign(academicNotes, {
 '3-2/c1':[
  ['Očekivanje u novcu','Za uspešnost p, bruto dobitak G, bruto gubitak L i trošak c, očekivanje po trgovini iznosi pG − (1 − p)L − c. Za G = 7,50, L = 3 i c = 0,30 tačka pokrića nalazi se na oko 31,43%, što znači da strategija mora biti uspešna u gotovo trećini slučajeva da bi pokrila troškove. U belešci zato navedite i broj trgovina na osnovu kojih procenjujete p.']
 ],
 '3-2/c2':[
  ['Plan naspram stresa','Količinu dobijamo kada budžet rizika podelimo zbirom udaljenosti do stopa i troška po akciji. Pored toga proverite mogući jaz na otvaranju i zajednički pad više pozicija, imajući na umu da likvidnost pre objave pruža samo ograničenu informaciju o ceni po kojoj bi nalog mogao biti izvršen nakon objave.']
 ],
 '3-3/c4':[
  ['Odluka koju možemo proveriti','U belešci navedite šta je bilo poznato u trenutku odluke, kolika je vrednost akcije u najmanje dva scenarija i koji bi dokaz oborio vašu tezu. Dodajte i stres račun za slabiju naplatu i otvaranje ispod stopa, a na kraju zapišite koji biste podatak sledeći potražili.']
 ]
});
Object.assign(appliedNotes, {
 '3-2/c1':[
  ['Koliko je skupa pretpostavka o uspešnosti',[
   'Uz bruto dobitak od 7,50, bruto gubitak od 3 i trošak od 0,30, očekivanje po trgovini iznosi 0,90 ako je uspešno 40% trgovina, ali pada na −0,15 ako je uspešno samo 30%. Zadržite istu bruto prednost i izračunajte koliko se tačka pokrića pomera kada trošak poraste u periodu slabe likvidnosti.'
  ]]
 ],
 '3-2/c2':[
  ['Budžet, izvršenje i zajednički rizik',[
   'Ako budžet rizika iznosi 200, stop je udaljen 3, a trošak po akciji 0,20, možete planirati 62 akcije pre primene dodatnih ograničenja. Ukoliko, međutim, tržište otvori 5 jedinica ispod ulaza, procenjeni gubitak pri izvršenju po toj ceni iznosi 62 × 5,20 = 322,40, što je znatno više od planiranog budžeta. Proverite i šta se dešava kada istovremeno držite dve akcije iz istog sektora.'
  ]]
 ],
 '3-3/c4':[
  ['Završni rad kroz jednu odluku',[
   'Izaberite jednu akciju i odgovarajući indeks, opišite strukturu cene i objavu koja je promenila očekivanja tržišta, a zatim definišite jedno pravilo trgovanja, uz trenutak izvršenja, procenjeni trošak i uslov koji bi oborio vašu tezu. Izračunajte neto prinos, najveći pad, broj naloga i rezultat repera u istom periodu, a u zaključku jasno odvojite nalaz o samoj akciji od nalaza o pravilu.'
  ]]
 ]
});
spojiTok();
