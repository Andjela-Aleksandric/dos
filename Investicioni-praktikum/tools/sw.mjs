// Pravi dist/sw.js sa spiskom svih fajlova sajta. Verzija keša je hash sadržaja,
// pa svaka izmena bilo kog fajla automatski zamenjuje stari keš kod studenata.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const dist = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../dist');
const skip = f => /(^|\/)(__|\.)|\/sw\.js$|^sw\.js$|\.txt$|LICENSE$/.test(f);
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(dist, dir), {withFileTypes: true})) {
    const rel = dir ? dir + '/' + e.name : e.name;
    if (skip(rel)) continue;
    if (e.isDirectory()) walk(rel); else files.push(rel);
  }
})('');
files.sort();
const hash = crypto.createHash('sha256');
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(dist, f)));
const version = hash.digest('hex').slice(0, 12);

// index.html se kešira i pod adresom "./" jer tako stiže prva poseta
const list = ['./', ...files];
const sw = `/* Generisano iz tools/sw.mjs. Ceo sajt se čuva pri prvoj poseti, pa radi i bez mreže. */
const CACHE = 'dos-${version}';
const FILES = ${JSON.stringify(list)};

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('dos-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// prvo mreža, da studenti odmah vide novu verziju, a keš samo kada mreže nema
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req, {cache: 'no-cache'}).catch(() => caches.match(req, {ignoreSearch: true})
    .then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
`;
fs.writeFileSync(path.join(dist, 'sw.js'), sw);
console.log('sw.js', version, files.length, 'fajlova');
