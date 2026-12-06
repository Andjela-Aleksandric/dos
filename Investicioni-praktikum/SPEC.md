# Investicioni praktikum

Investicioni praktikum je statička veb aplikacija za predmet Dinamika organizacionih sistema. U zaglavlju aplikacije prikazuje se naziv Laboratorija za sisteme. Aplikacija je objavljena preko GitHub Pages: https://andjela-aleksandric.github.io/dos/

## Pokretanje na macOS-u

Posle pokretanja skripte otvorite `dist/index.html` u pregledaču. Nema instaliranja paketa, kompajliranja ni konfiguracije servera. Za pouzdano ponašanje lokalnog skladišta poslužite stranicu preko HTTP-a. Ako imate Python 3, iz korenskog foldera pokrenite:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
open 'http://127.0.0.1:8000/'
```

Komandu `open` pokrenite u drugom prozoru Terminala dok prvi služi stranicu. Python 3 je potreban samo za ovaj primer lokalnog servera. Skripta za izvoz se izvršava bez mreže.

## Arhitektura

| Fajl | Uloga |
| --- | --- |
| `dist/index.html`, `dist/styles.css` | HTML okvir, zajednički izgled, prilagodljiv raspored, stilovi padajućih menija i ostalih kontrola |
| `dist/app.js` | Rute zasnovane na fragmentu URL-a, prikaz lekcija i navigacije, formule, grafikoni i beleške |
| `dist/lekcije.js`, `dist/materiali.js` | Program, grupisanje po modulima, veze između lekcija, dostupne formule i podrška za ranije adrese |
| `dist/nastava.js` | Dodatna objašnjenja, primeri, literatura i izvori po celinama |
| `dist/trzista.js` | Finansijska tržišta i simulator knjige naloga |
| `dist/fundamentals.js`, `dist/technical.js`, `dist/synthesis.js` | Nastavni sadržaj o finansijskim izveštajima, tehničkoj analizi i proceni rizika |
| `dist/technical-lab.js`, `dist/tehnicka/` | Generisane OHLCV serije, grafikoni, tržišni scenariji, simulacije i dve PNG ilustracije |
| `dist/curriculum.js`, `dist/python-lab.js` | Interaktivne vežbe, ograničeni evaluator izraza, izračunavanja u pregledaču i izvoz Python primera |
| `dist/program-lekcije.js` | Delovi lekcija po koracima: ideja, pojmovi i formule, primer korak po korak, isprobajte i u praksi |
| `dist/hover.js` | Zajednički interaktivni sloj za sve grafikone: nišan, istaknute tačke i oblačić sa vrednostima pri prelasku mišem ili dodiru |
| `dist/praksa.js` | Primeri primene u praksi za delove lekcija koji nisu pisani po koracima |
| `dist/dopuna-1.js` … `dist/dopuna-3.js` | Za svaki od 57 delova: detaljnija teorija, formule označene žutim markerom, dodatni rešeni primer i uputstvo „Kako da čitate rezultat“ za simulacije |
| `dist/slucaj-vizual.js`, `dist/slucaj-1.js`, `dist/slucaj-2.js`, `dist/slucaj-3.js`, `dist/slucaj-tok.js` | Sekcija „U praksi“: za svaki deo konkretan slučaj sa SVG vizualom (linije, stubovi ili uvećane sveće), prekidačem prikaza, klizačem vremena sa dugmetom „Pustite“ i očitavanjem vrednosti, karticama „Pogrešan pristup“ i „Ispravan postupak“ i analizom kroz vreme vezanom za tačke grafikona. `slucaj-3.js` dodaje drugi slučaj za odabrane delove, a `slucaj-tok.js` analizu kroz vreme za prve slučajeve. Pouka i lista čestih grešaka se ne prikazuju |
| `dist/favicon.svg` | Ikonica sajta sa svećama |
| `dist/program.js` | Prikaz delova po koracima, biblioteka grafikona na platnu i 20 simulacija (agregacija, statistika, ACF, korelacija, PCA, pretprocesiranje, FOREX i nalozi, automat strategije, model izvršenja, sveće i skener obrazaca, oscilatori, sentiment, performanse, „Trend i doji”, 2D optimizacija, dokumentacija) |
| `../.github/workflows/pages.yml` | Objava foldera `dist` na GitHub Pages pri svakom push-u na `main` |

Skripte koriste običan JavaScript i učitavaju se redosledom navedenim u HTML-u. Nema servera aplikacije ni baze. Beleške se čuvaju u `localStorage` za dati pregledač i adresu. Izvoz obuhvata kod koji upravlja ovim podacima. Beleške iz drugih pregledača nisu deo izvornog koda.

Aktivne vežbe se računaju u pregledaču. Dugme za preuzimanje sastavlja `.py` primer sa trenutno izabranim vrednostima. Za izvršavanje tih primera u Jupyteru potrebni su Python, NumPy i pandas.

## Moduli i lekcije

Gradivo prati plan predmeta, ali bez oznaka termina. Kurs ima tri modula i 13 lekcija. Svaka lekcija je podeljena na delove, a na vrhu lekcije je pregled delova, kako bi student uvek znao gde se nalazi i šta sledi.

| Modul | Lekcije (identifikatori) |
| --- | --- |
| Podaci i statistika | `uvod`, `statistika`, `pretprocesiranje` |
| Tržišta i analiza | `trzista`, `svece`, `indikatori`, `izvestaji`, `sentiment` |
| Strategije, testiranje i dokumentacija | `algoritamsko`, `backtest`, `optimizacija`, `rizik`, `dokumentacija` |

Svaki deo lekcije ima iste sekcije: ideja, pojmovi i formule, primer korak po korak, isprobajte (simulacija sa tumačenjem rezultata) i u praksi. Sekcije se ne numerišu, a numerisane liste koriste se samo za stvarne korake postupka. Aplikacija nema polja za označavanje završenih lekcija ni zadatke za vežbu. U bočnom meniju se ispod otvorene lekcije vide svi njeni delovi, pa se između njih prelazi jednim klikom. Tekst je pisan akademskim stilom, obraćanjem sa „vi“, povezanim rečenicama bez tačke-zareza, a formule su označene žutim markerom koji se prostire samo ispod teksta formule. Natpisi o izvornim materijalima predmeta se ne prikazuju.

Izgled prati vizuelni identitet FON-a: tamnoplava #032943, mint akcenat #0EDBAC, plava #0967A0, fontovi Crimson Pro i Inter.

**MQL4 je isključen.** Termini V5-V10 su na predmetu rađeni u jeziku MQL4 (folderi `DOS - vezbe - 01 MT4` do `06 MT4`). Sintaksa, kod, indikatori, skripte i Expert Advisor-i u MQL4 nisu deo aplikacije, a preuzeti su samo opšti koncepti (FOREX, nalozi, telo i senke sveće, doji i marubozu, trend od N barova, pravila ulaza i izlaza, konačni automat strategije, testiranje, presek MA, Envelope, stohastik, profit, profitni faktor, drawdown, optimizacija i struktura dokumentacije) i obrađeni jezički neutralno. Gde su slajdovi bili neprecizni (prost prinos, standardizacija na testu, definicija drawdown-a, stroga jednakost kod doji-ja, tumačenje stohastika ispod 20), lekcija sadrži napomenu sa ispravnom formulacijom.

Kvizovi se za sada ne prikazuju, a ako se vrate, biće samo na kraju modula. Stari identifikatori (`1-1` … `3-3`, `termin-1` … `termin-13`, `modul-*`, kao i spojene lekcije `prinosi`, `podaci`, `forex`, `price-action`, `obrasci`, `oscilatori`, `vrednovanje`, `crvene-zastavice`, `performanse`, `strategija`) preusmeravaju se na nove lokacije.

Nastavni tekstovi, formule, primeri, vizuali i simulacije izrađeni ili integrisani u aplikaciji nalaze se u svojim izvornim fajlovima. Prethodni radni paketi predstavljaju ranije verzije projekta. Korisnički prilozi koji su služili kao literatura, uključujući izvorne prezentacije, scenarije vežbi, knjigu i nastavne sveske, nisu dodatne datoteke aplikacije. Referentni linkovi koji već postoje u lekcijama promeniće sadržaj samo ako ga promeni njihov izdavač.

## Sledeći koraci

1. Zabeležiti očekivane rezultate ključnih računica i provere navigacije kao automatizovane regresione provere.
2. Ako se uvode istorijski tržišni podaci, dokumentovati izvor, dozvolu za korišćenje, vremensku zonu, prilagođavanje cena i datum dostupnosti.
3. Pri dodavanju novih lekcija zadržati postojeće identifikatore i preusmerenja kako bi ranije veze i beleške ostale upotrebljive.
