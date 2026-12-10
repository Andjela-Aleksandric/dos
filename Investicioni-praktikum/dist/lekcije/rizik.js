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
      uvod: 'Dobitak iznosi 7.50, gubitak 3, a trošak po akciji 0.30.',
      koraci: [
        'Prag uspešnosti je (3 + 0.30)/(7.50 + 3) ≈ 31.4%.',
        'Pri uspešnosti od 40% očekivanje je 0.4 · 7.50 − 0.6 · 3 − 0.30 = 0.90.',
        'Ako trošak poraste na 1, prag raste na 4/10.5 ≈ 38.1%, a očekivanje pada na 0.20.',
        'Strategija sa uspešnošću od 35% bila bi profitabilna uz trošak od 0.30, a gubitna uz trošak od 1.'
      ],
      zakljucak: 'Razlika između realne uspešnosti i praga je stvarna marža sigurnosti strategije.'
    },
    citanje: [
      'Očekivani rezultat je prosečan dobitak ili gubitak po akciji ako se ista odluka ponavlja mnogo puta, dok prag uspešnosti zavisi samo od dobitka, gubitka i troška.',
      'Pomerite stopu dobitnih ishoda tačno na izračunati prag uspešnosti i proverite da očekivani rezultat iznosi tačno 0.',
      'Povećajte trošak po akciji sa 0.30 na 1.00 i zapišite za koliko procentnih poena raste prag uspešnosti.'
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
      uvod: 'Kapital je 2 000 000 dinara, rizik 1%, ulaz 800 i stop 760 dinara.',
      koraci: [
        'Količina je 20 000 / 40 = 500 akcija.',
        'Ako se stop izvrši po 760, gubitak je 20 000 dinara, odnosno 1%.',
        'Ako posle loše vesti akcija otvori na 680, gubitak je 500 · 120 = 60 000 dinara, odnosno 3%.',
        'Ako je najveći prihvatljiv gubitak u stresu 2%, pozicija mora biti manja, na primer 330 akcija.'
      ],
      zakljucak: 'Veličina pozicije se određuje prema najgorem realnom scenariju, a ne samo prema rastojanju do stopa.'
    }
  },
  '3-3/c4': {
    teorija: [
      'Ovde se sve što ste do sada učili sreće u jednoj odluci. Najpre se pitate da li je kompanija dobra i koliko vredi, zatim da li je sada povoljan trenutak za ulaz, a na kraju koliko novca uložiti i po čemu ćete znati da ste pogrešili.',
      'Dobra odluka može loše da se završi, a loša ponekad donese zaradu, jer u ishodu uvek ima i slučaja. Zato odluku ocenjujete po onome što ste znali kada ste je doneli, po zapisanim pretpostavkama i planu izlaza, a tek kroz veći broj odluka vidite da li vaš način rada donosi rezultat.'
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
        'Cilj od 115 daje odnos nagrade i rizika (115 − 95)/(95 − 89) ≈ 3.3.',
        'Uz kapital od 1 000 000 i rizik od 1%, količina je 10 000 / 6 ≈ 1 666 akcija.'
      ],
      zakljucak: 'Svaki korak odluke ima zapisan argument, pa se posle ishoda može utvrditi koji deo procene je bio dobar, a koji nije.'
    }
  }
});
Object.assign(academicNotes, {
 '3-2/c1':[
  ['Očekivanje u novcu','Za uspešnost p, bruto dobitak G, bruto gubitak L i trošak c, očekivanje po trgovini iznosi pG − (1 − p)L − c. Za G = 7.50, L = 3 i c = 0.30 tačka pokrića nalazi se na oko 31.43%, što znači da strategija mora biti uspešna u gotovo trećini slučajeva da bi pokrila troškove. U belešci zato navedite i broj trgovina na osnovu kojih procenjujete p.']
 ],
 '3-2/c2':[
  ['Plan naspram stresa','Količinu dobijamo kada budžet rizika podelimo zbirom udaljenosti do stopa i troška po akciji. Pored toga proverite mogući jaz na otvaranju i zajednički pad više pozicija, imajući na umu da likvidnost pre objave pruža samo ograničenu informaciju o ceni po kojoj bi nalog mogao biti izvršen nakon objave.']
 ],
 '3-3/c4':[
  ['Odluka koju možemo proveriti','U belešci zapišite šta ste znali u trenutku odluke, koliko akcija vredi u povoljnijem i u nepovoljnijem scenariju i koji bi podatak oborio vašu tezu. Izračunajte i šta se dešava ako najveći kupac ode ili ako cena otvori ispod stopa, pa na kraju navedite koji biste podatak prvi potražili.']
 ]
});
Object.assign(appliedNotes, {
 '3-2/c1':[
  ['Koliko je skupa pretpostavka o uspešnosti',[
   'Uz bruto dobitak od 7.50, bruto gubitak od 3 i trošak od 0.30, očekivanje po trgovini iznosi 0.90 ako je uspešno 40% trgovina, ali pada na −0.15 ako je uspešno samo 30%. Zadržite istu bruto prednost i izračunajte koliko se tačka pokrića pomera kada trošak poraste u periodu slabe likvidnosti.'
  ]]
 ],
 '3-2/c2':[
  ['Budžet, izvršenje i zajednički rizik',[
   'Ako budžet rizika iznosi 200, stop je udaljen 3, a trošak po akciji 0.20, možete planirati 62 akcije pre primene dodatnih ograničenja. Ukoliko, međutim, tržište otvori 5 jedinica ispod ulaza, procenjeni gubitak pri izvršenju po toj ceni iznosi 62 × 5.20 = 322.40, što je znatno više od planiranog budžeta. Proverite i šta se dešava kada istovremeno držite dve akcije iz istog sektora.'
  ]]
 ],
 '3-3/c4':[
  ['Završni rad kroz jednu odluku',[
   'Sada isti postupak ponovite na stvarnoj kompaniji koju sami izaberete, na primer na onoj koja zarađuje od veštačke inteligencije. Pročitajte njen poslednji godišnji izveštaj, opišite kretanje cene i vest koja je promenila očekivanja, pa zapišite jedno pravilo za ulaz i izlaz i uslov pod kojim biste od svoje teze odustali. Zatim pravilo proverite na istorijskim cenama, uz trošak, i uporedite ga sa kupovinom i držanjem. Na kraju posebno napišite šta ste zaključili o kompaniji, a šta o pravilu.'
  ]]
 ]
});

Object.assign(raspored, {
  '3-2/c1': [
    ['Odnos nagrade i rizika', 'p2', 'f2'],
    ['Očekivana vrednost', 'p0', 'f0', 'n1'],
    ['Prag uspešnosti', 'p3 p1', 'f1', 'n0']
  ],
  '3-2/c2': [
    ['Budžet rizika i količina', 'p2 p0', 'f0'],
    ['Gubitak u stresu', 'p3 p1', 'f1', 'n1', '-n0'],
    ['Niz uzastopnih gubitaka', 'Pravilo fiksnog rizika vredi i kroz više trgovina, jer se svaki sledeći gubitak računa na već umanjen kapital.', 'f2']
  ],
  '3-3/c4': [
    ['Tri pitanja jedne odluke', 'p3'],
    ['Slučaj koji rešavate', 'p0 p1', 'f0 f1 f2'],
    ['Dokaz protiv sopstvene teze', 'p2 p4', 'n0'],
    ['Završni zadatak', 'n1']
  ]
});
