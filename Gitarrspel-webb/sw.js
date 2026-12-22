// BtT offline: sparar spelets filer i webbläsaren så att det startar utan nät (installera via "Lägg till på hemskärmen").
// Egna filer: nätet först (nyaste versionen), cachen om nätet saknas. Typsnitt: cachen först.
// YouTube, lrclib och annat externt går alltid via nätet (videon kräver nät; utan nät används metronomen).
const C = 'btt-202612221234';
const CORE = ['./', 'index.html', 'logo.svg', 'btt-256.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'icon-apple-180.png', 'manifest.webmanifest', 'synk.json', 'songs.js', 'songs-lib.js', 'songs-gh.js',
  'songs-barn.js', 'songs-tips.js', 'songs-ug.js', 'songs-ug2.js', 'songs-el.js', 'songs-sp.js', 'songs-sp2.js', 'tutorials/ovningar.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(u.pathname, cp)); } return res; })
      .catch(() => caches.match(u.pathname, {ignoreSearch: true}).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; })));
  }
});
