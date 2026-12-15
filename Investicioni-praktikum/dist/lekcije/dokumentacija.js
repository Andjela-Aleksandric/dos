/* Sadržaj lekcije koji se učitava tek kad se ona otvori. */
Object.assign(koraci, {
  'p13-dokumentacija': {
    theory: [
      "Dokumentacija strategije se sastoji od šest poglavlja, napisanih tako da druga osoba iz njih može da ponovi postupak i dobije iste naloge i iste rezultate. Svi rezultati računaju se uz početni kapital od 100 000 dolara.",
      "U prvom poglavlju se definiše sve što strategija koristi, na primer indikatori, obrasci sveća, matematičke i statističke veličine i pojmovi iz fazi logike, uz formulu i izvor za svaki pojam, odnosno rad ili sajt u kome se pominje.",
      "U drugom poglavlju se isto pravilo zapisuje na tri načina. Najpre rečima, sa uslovima ulaza i izlaza, brojem otvorenih pozicija i veličinom lota, zatim matematički, logički ili kao pseudokod, i na kraju algoritmom ili dijagramom toka. Matematički ili logički model nije obavezan, osim kada strategija počiva na ozbiljnijoj matematici ili na fazi sistemu, koji se tada ovde objašnjava.",
      "U trećem poglavlju se navode optimizovani parametri sa intervalima i korakom, kao i instrumenti, vremenski opseg, perioda bara, spred i izvor podataka. Zatim se prikazuju dvodimenzionalni grafici iz MetaTrader-a koji pokazuju kako rezultat zavisi od dva parametra i tabele pet najboljih kombinacija po profitu, profitnom faktoru i najvećem padu u procentima, uz broj transakcija za svaku, ukupan broj isprobanih kombinacija i obrazloženje izabranih vrednosti.",
      "U četvrtom poglavlju se strategija testira na periodu koji počinje posle kraja optimizacije, ima najmanje 500 perioda i obuhvata više instrumenata. Za valute su potrebna najmanje dva od parova EUR/USD, USD/JPY, USD/GBP i USD/AUD (u MetaTrader-u se poslednja dva kotiraju kao GBP/USD i AUD/USD), dok je za akcije i mešovite kombinacije potrebno odobrenje asistenta. Prilažu se grafik ulazaka i izlazaka, kriva stanja računa, zbirni izveštaj platforme i komentar rezultata sa ograničenjima i neuspesima.",
      "U petom poglavlju se prilaže kod strategije, koji mora da odgovara modelu i dijagramu toka iz drugog poglavlja.",
      "U šestom poglavlju se navodi sva literatura na koju se tekst poziva."
    ]
  }
});

Object.assign(raspored, {
  'p13-dokumentacija': [
    ['', 'p0'],
    ['1. Teorijske osnove', 'p1'],
    ['2. Model strategije', 'p2'],
    ['3. Optimizacija', 'p3'],
    ['4. Testiranje', 'p4'],
    ['5. Kod strategije', 'p5'],
    ['6. Literatura', 'p6']
  ]
});
/* Poglavlje nema formule, pa naslov celine govori šta zaista sadrži. */
raspored['p13-dokumentacija'].naslov = 'Šta dokumentacija sadrži';
