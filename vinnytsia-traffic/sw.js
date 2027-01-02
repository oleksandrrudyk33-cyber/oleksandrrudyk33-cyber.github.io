/* «Вінниця: Traffic Jam»: спершу мережа, без неї гра береться з кешу. Шрифти й three.js беруться з кешу одразу. Стара гра в 2d/ сюди не входить. */
const CACHE = 'vin3d-11', V = '?v=11', D = ['centr', 'vyshenka', 'podillia', 'zamostia', 'kyivska', 'stare', 'tiazhyliv', 'pyrohove'];
const SHELL = ['./', 'three.min.js', 'citymap.js' + V, 'sim.js' + V, 'world.js' + V, 'game.js' + V, 'manifest.webmanifest', 'icon-192.png', ...['rubik-latin-500', 'rubik-latin-700', 'rubik-cyrillic-500', 'rubik-cyrillic-700', 'unbounded-latin-900', 'unbounded-cyrillic-900'].map(f => 'fonts/' + f + '-normal.woff2'), ...D.map(d => 'd/' + d + '.js')];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('vin3d-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/2d/')) return;
  const put = res => { if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return res; };
  if (/fonts\/|three\.min\.js$/.test(u.pathname)) { e.respondWith(caches.match(r).then(m => m || fetch(r).then(put))); return; }
  e.respondWith(fetch(r).then(put).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
