// Pada ako se u repou, van materijali/, pojavi red iz rešenja studentskih svezaka.
//
// Rešenja su samo u materijali/alati/studentske.py, koji nije u Git-u. Ovde se čuvaju
// samo otisci (dužina i dva heša), pa iz repoa ne može da se pročita nijedno rešenje.
//
//   node tools/provera-resenja.mjs                  proverava sve fajlove u repou
//   node tools/provera-resenja.mjs --otisci <py>    pravi otiske iz generatora svezaka
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const ovde = path.dirname(new URL(import.meta.url).pathname);
const koren = path.resolve(ovde, '../..');
const fajlOtisaka = path.join(ovde, 'resenja-otisci.json');

// Razmaci, kosa crta i HTML oznake se ne računaju, pa red ostaje prepoznat i u JSON-u,
// u JavaScript stringu i u HTML-u.
const ENT = {'&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#39;': "'", '&#x27;': "'"};
const normalizuj = t => t.replace(/&(lt|gt|amp|quot|#39|#x27);/g, m => ENT[m]).replace(/[\s\\]+/g, '');

const P1 = 1000000007, B1 = 911, P2 = 998244353, B2 = 3571;
function hes(t) {
  let a = 0, b = 0;
  for (let i = 0; i < t.length; i++) { a = (a * B1 + t.charCodeAt(i)) % P1; b = (b * B2 + t.charCodeAt(i)) % P2; }
  return a + ':' + b;
}
function stepen(B, P, n) { let r = 1; for (let i = 0; i < n; i++) r = (r * B) % P; return r; }

if (process.argv[2] === '--otisci') {
  const src = fs.readFileSync(process.argv[3], 'utf8');
  // drugi element svake n-torke (broj ćelije, 'rešenje', 'red sa TODO(ti)', 'nagoveštaj')
  const resenja = [...src.matchAll(/^\s*\(\d+, '((?:[^'\\]|\\.)*)',/gm)].map(m => m[1].split('  #')[0].trim());
  if (!resenja.length) throw new Error('nisam našla nijedno rešenje u ' + process.argv[3]);
  const otisci = resenja.map(r => { const n = normalizuj(r); return {duzina: n.length, hes: hes(n)}; });
  fs.writeFileSync(fajlOtisaka, JSON.stringify(otisci, null, 1) + '\n');
  console.log('otisaka', otisci.length);
  process.exit(0);
}

const otisci = JSON.parse(fs.readFileSync(fajlOtisaka, 'utf8'));
const poDuzini = new Map();
otisci.forEach((o, i) => { if (!poDuzini.has(o.duzina)) poDuzini.set(o.duzina, new Map()); poDuzini.get(o.duzina).set(o.hes, i + 1); });

const fajlovi = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], {cwd: koren, encoding: 'utf8'})
  .split('\0').filter(f => f && !f.startsWith('materijali/') && !/\.(png|jpe?g|gif|webp|ico|woff2?|ttf|otf|pdf|zip|docx|pptx)$/i.test(f));

const nalazi = [];
for (const f of fajlovi) {
  let tekst;
  try { tekst = fs.readFileSync(path.join(koren, f), 'utf8'); } catch { continue; }
  // svaki znak normalizovanog teksta pamti svoj red u fajlu
  const redovi = [], znaci = [];
  let red = 1;
  const cist = tekst.replace(/&(lt|gt|amp|quot|#39|#x27);/g, m => ENT[m]);
  for (const c of cist) {
    if (c === '\n') red++;
    if (/[\s\\]/.test(c)) continue;
    znaci.push(c); redovi.push(red);
  }
  const t = znaci.join('');
  for (const [L, mapa] of poDuzini) {
    if (t.length < L) continue;
    const s1 = stepen(B1, P1, L - 1), s2 = stepen(B2, P2, L - 1);
    let a = 0, b = 0;
    for (let i = 0; i < t.length; i++) {
      const k = t.charCodeAt(i);
      if (i >= L) {
        const o = t.charCodeAt(i - L);
        a = (a - (o * s1) % P1 + P1) % P1; b = (b - (o * s2) % P2 + P2) % P2;
      }
      a = (a * B1 + k) % P1; b = (b * B2 + k) % P2;
      if (i >= L - 1) {
        const broj = mapa.get(a + ':' + b);
        if (broj) nalazi.push(`${f}:${redovi[i - L + 1]} sadrži rešenje br. ${broj}`);
      }
    }
  }
}

if (nalazi.length) {
  console.error('U repou je pronađen kod iz rešenja studentskih svezaka:\n  ' + nalazi.join('\n  '));
  console.error('Rešenja smeju da stoje samo u materijali/.');
  process.exit(1);
}
console.log(`Provereno ${fajlovi.length} fajlova, nijedno od ${otisci.length} rešenja nije u repou.`);
