# Investicioni praktikum

Investicioni praktikum je statička veb aplikacija za predmet Dinamika organizacionih sistema na Katedri za upravljanje sistemima FON-a. Objavljena je preko GitHub Pages na https://andjela-aleksandric.github.io/dos/ i ostaje besplatna, bez naloga, analitike, praćenja i spoljnih servisa.

## Pokretanje na macOS-u

Stranica se poslužuje preko HTTP-a, jer offline rad i lokalno skladište ne rade pouzdano kada se `index.html` otvori direktno. Iz korenskog foldera pokrenite

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
open 'http://127.0.0.1:8000/'
```

Komandu `open` pokrenite u drugom prozoru Terminala. Kada se radi na kodu, dodajte `?nosw` na adresu da pregledač ne bi služio staru verziju iz keša.

## Arhitektura

| Fajl | Uloga |
| --- | --- |
| `dist/index.html`, `dist/styles.css` | HTML okvir i zajednički izgled. Boje u `styles.css` su tokeni koje generiše `tools/paleta.mjs` |
| `dist/kurs.css`, `dist/fonts/` | Lokalni fontovi, paleta, tamni režim, projektor, štampa i izgled novih interaktivnih lekcija |
| `dist/theme.js`, `dist/okvir.js` | Preslikavanje starih boja u paletu za svetli i tamni režim, dugmad Projektor i Tamni režim, štampa u svetlom režimu i registracija rada bez mreže |
| `dist/app.js` | Rute zasnovane na fragmentu URL-a, prikaz lekcija i navigacije, formule, grafikoni i beleške |
| `dist/lekcije.js`, `dist/materiali.js` | Program, grupisanje po modulima, veze između lekcija i podrška za ranije adrese |
| `dist/explore.js` | Zajednička komponenta za interaktivne slike (`lk.figure`), lokalni KaTeX, blokovi koda sa objašnjenjem po redovima, analitička pitanja i učitavanje CSV fajla |
| `dist/strategije.js` | Pravila trgovanja, backtest i metrike prevedeni iz sveske za termin 11 u JavaScript |
| `dist/lekcija-backtest.js`, `dist/podaci/spy-t11.js` | Lekcija o testiranju strategija (V11 i P11) i izvedeni SPY rezultati bez cena |
| `dist/lekcije/optimizacija.js`, `dist/podaci/spy-t12.js`, `dist/podaci/strategije-seminar.js`, `dist/podaci/strategije-serije.js` | Celine o strategijama i optimizaciji. Brojevi i serije generisani su iz referentnih sveski `DOS_strategije.ipynb` i `DOS_optimizacija.ipynb` (SPY 2015-01-02 do 2024-11-29, trening 2016 do 2021, test od 2022) |
| `dist/vizual-indikatori.js` | Interaktivni MACD i Bolindžerovi opsezi umesto ranijih PNG slika |
| `dist/napredak.js`, `dist/qr.svg` | Putanja P1 do P13 i V1 do V13, mapa znanja, ponavljanje posle pauze, brisanje napretka i QR kod sa adresom sajta |
| `dist/manifest.webmanifest`, `dist/sw.js`, `dist/ikone/` | Instalacija sajta i rad bez mreže posle prve posete |
| `dist/vendor/katex/` | KaTeX sa licencom. Učitava se tek kada se formula približi ekranu, posle prvog prikaza teksta, a pred štampu se iscrtavaju sve formule |
| `dist/nastava.js` | Dodatna objašnjenja, primeri, literatura i izvori po celinama |
| `dist/trzista.js` | Finansijska tržišta i simulator knjige naloga |
| `dist/stari-pomocnici.js` | Izvori, pomoćne funkcije i naslovi i pitanja starih delova kursa (`stariDelovi`, `stariIzvori`), koje osnova koristi za adrese i sadržaj kursa |
| `dist/fundamentals.js`, `dist/technical.js`, `dist/synthesis.js` | Tekst, primeri i laboratorije starih delova o finansijskim izveštajima, tehničkoj analizi i proceni rizika. Učitavaju se samo uz lekcije koje ih koriste i funkcijom `napuniStare` dopunjuju delove kursa |
| `dist/technical-lab.js` | Generisane OHLCV serije, grafikoni, tržišni scenariji i simulacije |
| `dist/curriculum.js`, `dist/python-lab.js` | Interaktivne vežbe, ograničeni evaluator izraza, izračunavanja u pregledaču i izvoz Python primera |
| `dist/program-lekcije.js`, `dist/program.js` | Naslovi i pitanja delova lekcija po koracima, prikaz koraka i biblioteka grafikona na platnu. Tekst koraka (objekat `koraci`) i simulacije (`stepWidgets`) nalaze se u `dist/lekcije/<id>.js` lekcije kojoj pripadaju. Svaki deo po koracima ima isti tok, Ideja, Pojmovi i formule, Primer korak po korak sa parovima radnja i rezultat, Isprobajte sa konkretnim zadatkom i Primeri. Svih 13 lekcija programa (`uvod`, `statistika`, `pretprocesiranje`, `trzista`, `svece`, `indikatori`, `izvestaji`, `sentiment`, `algoritamsko`, `backtest`, `optimizacija`, `rizik` i `dokumentacija`) usklađeno je u ovom obliku, a postojeće laboratorije, poput `renderMarketLab` iz `technical-lab.js` i prikaza iz `lekcija-backtest.js` i `lekcije/optimizacija.js`, uključuju se kao simulacije koraka |
| `dist/hover.js` | Nišan i oblačić sa vrednostima na grafikonima pri prelasku mišem ili dodiru |
| `dist/slucaj-vizual.js` | Sekcija „U praksi“ sa SVG vizualima i klizačem vremena, kao i prazni objekti `dopuna`, `praksaSlucaj`, `praksaSlucaj2`, `praksaTok` i `praksaPrimeri` koje pune fajlovi lekcija |
| `dist/lekcije/<id>.js` | Sadržaj jedne lekcije koji stiže tek kad se ona otvori. To su detaljnija teorija, rešeni primeri, uputstva za čitanje simulacija, slučajevi iz prakse sa analizom kroz vreme, primeri primene i akademske beleške. Ključ je `sourceKey` dela lekcije |
| `tools/` | Lokalni alati za paletu, keš i SPY rezultate, opisani u `tools/README.md`. Ne objavljuju se |
| `../.github/workflows/pages.yml` | Objava foldera `dist` na GitHub Pages pri svakom push-u na `main` |

Skripte koriste običan JavaScript. Spisak skripti osnove i dodataka po lekcijama (`SADRZAJ` i `DODACI`) nalazi se u `dist/skripte.js`, koji se učitava u zaglavlju i odmah najavljuje pregledaču skripte lekcije sa adrese. Početna strana učitava samo osnovu iz HTML-a, a `dist/ucitaj.js` dodaje zajednički sadržaj kursa i, posebno za svaku lekciju, njen fajl iz `dist/lekcije/` sa dodatnim skriptama iz spiska `DODACI`. Fajl lekcije se izvršava posle osnove jer puni objekte koje osnova pravi. Posle svake izmene u `dist` pokreće se `node tools/sw.mjs`, a broj verzije u `index.html` se podiže.

## Moduli i lekcije

Kurs ima tri modula i 13 lekcija, a `rizik` je dodatna lekcija posle P9, bez oznake P.

| Modul | Lekcije (identifikatori) |
| --- | --- |
| Podaci i statistika | `uvod`, `statistika`, `pretprocesiranje` |
| Tržišta i analiza | `trzista`, `svece`, `indikatori`, `izvestaji`, `sentiment` |
| Strategije, testiranje i dokumentacija | `algoritamsko`, `backtest`, `optimizacija`, `rizik`, `dokumentacija` |

Oznake P1 do P13 i V1 do V13 vide se samo na putanji na početnoj strani, gde je svaka oznaka vezana za deo lekcije. U samim lekcijama oznaka termina nema.

Lekcije se postepeno prepisuju u novi oblik, redom V11 i P11, V12 i P12, P13, pa od P1. Prepisan deo ima pet celina.

1. Veza sa ranijim gradivom i problem koji deo rešava.
2. Matematička formulacija i pretpostavke, sa formulama u KaTeX-u.
3. Interaktivna slika i Python kod.
4. Tumačenje i zamke.
5. Dva ili tri analitička pitanja.

Interaktivna slika ima klizače i prekidače koji ponovo računaju grafikon, tabelu i brojeve u tekstu, kao i objašnjenje od dve do četiri rečenice koje se menja sa parametrima. Pre promene student može dugmetom da izabere šta očekuje. Svaka slika ima dugme za vraćanje početnih vrednosti i dugme za tabelu podataka. Python kod je dat uz izračunate rezultate i objašnjenje po redovima, a jedan red je označen kao `TODO(ti)` sa nagoveštajem i rešenjem na klik. Kod se ne izvršava u pregledaču.

Analitička pitanja nemaju ocenu. Za svaku ponuđenu opciju student dobija obrazloženje zašto je tačna ili netačna. Odgovori pomeraju pojam na mapi znanja u stanje razumem, vežbam, upoznata ili još ne. Kada se student vrati posle više od dva dana, početna strana nudi ponavljanje pojmova koji su u stanju vežbam.

Delovi koji još nisu prepisani zadržavaju raniji oblik sa sekcijama ideja, pojmovi i formule, primer korak po korak, isprobajte i u praksi.

Tekst je pisan akademskim stilom, latinicom, ekavicom i obraćanjem sa „vi“, povezanim rečenicama bez tačke-zareza i bez dugih crta. Strani termin se u zagradi navodi samo pri prvom pominjanju.

## Izgled

Paleta je papir #FAF8F3, tinta #1A1D1A, zelena #14452F i zlatna #B68D40. Zlatna se koristi samo za linije, okvire i ukrase, a tekst, linkovi i male oznake u toj boji koriste #8A6A2E, sa kontrastom 4,73:1 na papiru. Svaka nova nijansa koja nosi tekst meri se za kontrast u svetlom i tamnom režimu i mora da ispuni WCAG AA. Identitet FON-a, tamnoplava #032943 i mint #0EDBAC, ostaje samo u zaglavlju i podnožju.

Naslovi su u fontu Newsreader, tekst u IBM Plex Sans, a brojevi u JetBrains Mono sa ciframa iste širine. JetBrains Mono je u `dist/mono.css` i stiže posle učitavanja strane, a do tada se koristi sistemski monospace. Svi fontovi i KaTeX se učitavaju sa sajta, bez Google Fonts i CDN-a.

Sajt ima tamni režim koji prati sistem ili izbor u zaglavlju, radi sa tastature, na telefonu jednim palcem i poštuje smanjeno kretanje.

Dugme Projektor uvećava tekst i grafikone i skriva bočne elemente. Na ekranu 1280×720 grafikon i objašnjenje staju bez skrolovanja.

Štampana verzija prikazuje formule i vrednosti simulacije u trenutku štampe, bez kontrola, uvek u svetlom režimu i sa adresom lekcije u podnožju.

## Podaci

Sveska je izvor istine. Period je od januara 2016. do 29. novembra 2024, trening od 2016. do 2021, a test od 2022. Svaka razlika između sveske i lekcije prijavljuje se pre izmene.

SPY cene se računaju lokalno kodom iz sveske, a objavljuju se samo izvedeni rezultati. Postupak je u `tools/README.md`. Interaktivni grafikoni rade na sintetičkoj seriji kalibrisanoj na SPY (GARCH(1,1) sa Studentovim t šumom), koja je na slici jasno označena.

Dugme „Učitaj svoj CSV“ obrađuje fajl samo u pregledaču, bez slanja na mrežu. Fajl mora imati kolonu Date i kolonu Close ili Adj Close, bar 260 redova i najviše 20 MB.

Naknade se uzimaju iz zvaničnog cenovnika Beogradske berze i jednog brokera kao primera, uz datum provere.

## Napredak i privatnost

Napredak, mapa znanja i beleške čuvaju se samo u `localStorage` pregledača na tom uređaju. Dugme „Obriši moj napredak“ na početnoj strani briše sve te podatke.

## Materijali predmeta

Folder `materijali/` je izvan Git-a i ništa iz njega se ne objavljuje bez potvrde autorke. Pre objave se heš svakog fajla iz `dist` poredi sa fajlovima iz `materijali/` i sa slikama izvučenim iz docx i pptx fajlova.

Studentske verzije svezaka za termine 11 i 12 su u `dist/sveske/`, sa dugmadima „Otvori u Colab-u“ i „Preuzmi svesku“ u lekcijama o testiranju i optimizaciji. U sedam ćelija svake sveske ključni red je prazan i označen sa `TODO(ti)`. Generator i rešenja su samo u `materijali/alati/`. Isti redovi se ni na sajtu ne prikazuju, već stoje kao prazan red sa nagoveštajem. Provera `tools/provera-resenja.mjs` pada ako se neko rešenje pojavi van `materijali/`, a pokreće se pre svakog commita i pre svake objave.

**MQL4 je isključen.** Termini V5 do V10 su na predmetu rađeni u jeziku MQL4. Sintaksa, kod, indikatori, skripte i Expert Advisor-i u MQL4 nisu deo aplikacije, a opšti koncepti su obrađeni jezički neutralno. Gde su slajdovi bili neprecizni, lekcija sadrži napomenu sa ispravnom formulacijom.

Stari identifikatori (`1-1` … `3-3`, `termin-1` … `termin-13`, `modul-*`, kao i spojene lekcije `prinosi`, `podaci`, `forex`, `price-action`, `obrasci`, `oscilatori`, `vrednovanje`, `crvene-zastavice`, `performanse`, `strategija`) preusmeravaju se na nove lokacije.

## Provera pre objave

Za svaku prepisanu lekciju proverava se sledeće.

1. Svaki broj u tekstu je izračunat kodom i poređen sa sveskom.
2. Svaka slika je proverena na bar tri kombinacije parametara, uključujući krajnje vrednosti.
3. Snimci ekrana na telefonu, računaru, sa tastature i u tamnom režimu.
4. Lighthouse za telefon i računar.
5. Rad bez mreže, sa isključenom mrežom u DevTools.
6. Učitavanje CSV fajla ne šalje nijedan mrežni zahtev.
7. Kontrast svake boje koja nosi tekst, u oba režima.
8. Nijedan fajl iz `materijali/` nije u `dist`.
