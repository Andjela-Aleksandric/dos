# Alati

Ovi skriptovi se pokreću lokalno i ne objavljuju se. Na sajt ide samo ono što upišu u `dist`.

| Skript | Šta radi |
| --- | --- |
| `paleta.mjs` | Pretvara boje iz `dist/styles.css` u tokene sa svetlom i tamnom vrednošću i menja porodice fontova u lokalne. Može da se pokrene više puta bez štete. |
| `sw.mjs` | Pravi `dist/sw.js` sa spiskom svih fajlova i novim imenom keša. Pokreće se posle svake izmene u `dist`, inače posetioci ostaju na staroj verziji. |
| `spy-izvedeno.js` | Iz lokalnih SPY cena računa metrike za lekciju o testiranju strategija. |
| `provera-resenja.mjs` | Pada ako se van `materijali/` pojavi red iz rešenja studentskih svezaka. U `resenja-otisci.json` su samo dužine i heševi rešenja, iz kojih se rešenja ne mogu pročitati. |

## Kako se ponovo prave SPY rezultati

Cene se nikad ne objavljuju. U `dist/podaci/spy-t11.js` i `dist/podaci/spy-t12.js` idu samo izvedene metrike.

Cene se preuzimaju u praznom privremenom folderu, uz paket yfinance.

```bash
python3 - <<'EOF'
import yfinance as yf, json
tickeri = {"SPY": "SPY", "NVDA": "NVDA", "BTC-USD": "BTC", "EURUSD=X": "EURUSD"}
df = yf.download(list(tickeri), start="2015-01-01", end="2024-11-30", auto_adjust=True, progress=False)["Close"]
df = df.rename(columns=tickeri)
df.to_pickle("cene_raw.pkl")
c = df[["SPY", "NVDA", "BTC", "EURUSD"]].dropna()
json.dump({"dates": [str(d.date()) for d in c.index], "close": list(c["SPY"])}, open("spy_local.json", "w"))
EOF
```

Zajednički dani sa NVDA, BTC i EURUSD zadržavaju se namerno, jer tako radi i sveska. Zato period od 2016. ima 2240 dana.

Zatim se iz istog foldera računaju metrike i pokreće kontrola u pandas-u.

```bash
node /putanja/do/tools/spy-izvedeno.js /putanja/do/dist/strategije.js
python3 /putanja/do/materijali/alati/spy_t11.py
```

Prvi korak pravi `spy-t11-izvedeno.json`. Njegov sadržaj ide u `dist/podaci/spy-t11.js` kao `window.spyT11 = …`. Drugi korak daje iste brojeve iz pandas-a. Poslednja provera je dala najveću razliku 5e-6 na 105 kombinacija pravila, troška i perioda.

Kontrola u pandas-u je u `materijali/alati/`, jer sadrži rešenja ćelija koje su u studentskoj svesci prazne.

Za lekciju o optimizaciji iz istog foldera se pokreće `python3 /putanja/do/materijali/alati/spy_t12.py`. Skript ponavlja svesku za termin 12 i pravi `spy-t12-izvedeno.json`, čiji sadržaj ide u `dist/podaci/spy-t12.js` kao `window.spyT12 = …`.

Yahoo povremeno ispravlja istorijske cene, pa novo preuzimanje može da pomeri treću decimalu. Ako se to desi, brojeve u tekstu lekcije treba ponovo proveriti.

## Studentske sveske

Generator `materijali/alati/studentske.py` je van Git-a, jer sadrži rešenja. Iz svezaka sa objašnjenjima pravi studentske verzije u `dist/sveske/`, u kojima je ključni red u sedam ćelija prazan i označen sa `TODO(ti)`, i proverava da nijedno rešenje nije ostalo u svesci.

```bash
cd /putanja/do/dos
python3 -I materijali/alati/studentske.py Investicioni-praktikum/dist/sveske
node Investicioni-praktikum/tools/provera-resenja.mjs --otisci materijali/alati/studentske.py
node Investicioni-praktikum/tools/provera-resenja.mjs
```

Drugi red osvežava otiske posle svake izmene rešenja u generatoru. Treći proverava ceo repo i pada ako neko rešenje stoji van `materijali/`.
