/* Generisano iz tools/sw.mjs. Ceo sajt se čuva pri prvoj poseti, pa radi i bez mreže. */
const CACHE = 'dos-0df5f427b5aa';
const FILES = ["./","app.js","curriculum.js","explore.js","favicon.svg","fonts/crimson-pro-latin-400.woff2","fonts/crimson-pro-latin-400i.woff2","fonts/crimson-pro-latin-500.woff2","fonts/crimson-pro-latin-500i.woff2","fonts/crimson-pro-latin-600.woff2","fonts/crimson-pro-latin-600i.woff2","fonts/crimson-pro-latin-700.woff2","fonts/crimson-pro-latin-700i.woff2","fonts/crimson-pro-latin-ext-400.woff2","fonts/crimson-pro-latin-ext-400i.woff2","fonts/crimson-pro-latin-ext-500.woff2","fonts/crimson-pro-latin-ext-500i.woff2","fonts/crimson-pro-latin-ext-600.woff2","fonts/crimson-pro-latin-ext-600i.woff2","fonts/crimson-pro-latin-ext-700.woff2","fonts/crimson-pro-latin-ext-700i.woff2","fonts/jetbrains-mono-latin-ext.woff2","fonts/jetbrains-mono-latin.woff2","fonts/jost-latin-400.woff2","fonts/jost-latin-400i.woff2","fonts/jost-latin-500.woff2","fonts/jost-latin-500i.woff2","fonts/jost-latin-600.woff2","fonts/jost-latin-600i.woff2","fonts/jost-latin-700.woff2","fonts/jost-latin-700i.woff2","fonts/jost-latin-ext-400.woff2","fonts/jost-latin-ext-400i.woff2","fonts/jost-latin-ext-500.woff2","fonts/jost-latin-ext-500i.woff2","fonts/jost-latin-ext-600.woff2","fonts/jost-latin-ext-600i.woff2","fonts/jost-latin-ext-700.woff2","fonts/jost-latin-ext-700i.woff2","fundamentals.js","hover.js","ikone/ikona-192.png","ikone/ikona-512.png","ikone/ikona-maskable-512.png","index.html","kurs.css","lekcija-backtest.js","lekcija-optimizacija.js","lekcije.js","lekcije/algoritamsko.js","lekcije/backtest.js","lekcije/dokumentacija.js","lekcije/indikatori.js","lekcije/izvestaji.js","lekcije/optimizacija.js","lekcije/pretprocesiranje.js","lekcije/rizik.js","lekcije/sentiment.js","lekcije/statistika.js","lekcije/svece.js","lekcije/trzista.js","lekcije/uvod.js","manifest.webmanifest","materiali.js","mono.css","napredak.js","nastava.js","okvir.js","podaci/kurs-meta.js","podaci/spy-t11.js","podaci/spy-t12.js","program-lekcije.js","program.js","python-lab.js","qr.svg","skripte.js","slucaj-vizual.js","stari-pomocnici.js","strategije.js","styles.css","sveske/DOS_termin_11_studentska_verzija.ipynb","sveske/DOS_termin_12_studentska_verzija.ipynb","synthesis.js","technical-lab.js","technical.js","theme.js","trzista.js","ucitaj.js","vendor/katex/fonts/KaTeX_AMS-Regular.woff2","vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2","vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2","vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2","vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2","vendor/katex/fonts/KaTeX_Main-Bold.woff2","vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2","vendor/katex/fonts/KaTeX_Main-Italic.woff2","vendor/katex/fonts/KaTeX_Main-Regular.woff2","vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2","vendor/katex/fonts/KaTeX_Math-Italic.woff2","vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2","vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2","vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2","vendor/katex/fonts/KaTeX_Script-Regular.woff2","vendor/katex/fonts/KaTeX_Size1-Regular.woff2","vendor/katex/fonts/KaTeX_Size2-Regular.woff2","vendor/katex/fonts/KaTeX_Size3-Regular.woff2","vendor/katex/fonts/KaTeX_Size4-Regular.woff2","vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2","vendor/katex/katex.min.css","vendor/katex/katex.min.js","vizual-indikatori.js"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('dos-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => {
    if (hit) return hit;
    return fetch(req).catch(() => req.mode === 'navigate' ? caches.match('./') : Response.error());
  }));
});
