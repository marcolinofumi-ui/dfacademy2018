/* Service worker DF Academy: salva solo i file dell'app (mai i dati). */
const V = 'dfa-pwa-v35';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png', 'pregresso.json', 'icons/logo-df.png', 'jspdf.min.js', 'loghi/labico.png', 'loghi/artena.png', 'loghi/torrenova.png', 'loghi/pvp.png', 'loghi/frascati.png', 'loghi/pomezia.png', 'loghi/eurdabliu.png', 'loghi/roccapriora.png', 'loghi/castlecup.png', 'loghi/civitavecchia.png', 'loghi/savio.png', 'loghi/lupa.png', 'loghi/proroma.png', 'loghi/capitolina.png', 'loghi/abalonga.png', 'loghi/aureliadi.png', 'loghi/spqr.png', 'loghi/trastevere.png', 'loghi/lepanto.png', 'loghi/velletri.png', 'loghi/valmontone.png', 'loghi/sancesareo.png', 'loghi/cinecitta.png', 'loghi/pontedinona.png', 'loghi/centocelle.png', 'fonts/big-shoulders-display-latin-800-normal.woff2', 'fonts/big-shoulders-display-latin-600-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; /* API e font: sempre dalla rete */
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error('http ' + r.status); const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
