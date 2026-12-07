// Pravi dist/podaci/kurs-meta.js sa nazivima lekcija iz lekcije.js.
// Početna strana ih koristi pre nego što se učita sadržaj lekcija.
import fs from 'node:fs';
const dist = new URL('../dist/', import.meta.url);
const src = fs.readFileSync(new URL('lekcije.js', dist), 'utf8');
const lekcije = [...src.matchAll(/combinedLesson\('([^']+)','([^']+)'/g)].map(m => ({id: m[1], title: m[2]}));
if (lekcije.length < 13) throw new Error('Našao sam samo ' + lekcije.length + ' lekcija u lekcije.js');
fs.writeFileSync(new URL('podaci/kurs-meta.js', dist),
  '/* Generisano iz tools/kurs-meta.mjs. Nazivi lekcija za početnu stranu. */\nwindow.kursMeta=' + JSON.stringify(lekcije) + ';\n');
console.log('kurs-meta.js', lekcije.length, 'lekcija');
