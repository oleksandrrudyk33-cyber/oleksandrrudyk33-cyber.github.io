/* «Дев'ять порогів»: спершу мережа, без неї гра береться з кешу. Шрифти й three.js беруться з кешу одразу. */
const CACHE = 'porohy-19', SHELL = ['./', 'three.min.js', 'game.js?v=19', 'manifest.webmanifest', 'icon-192.png', 'fonts/alegreya-cyrillic-900-normal.woff2', 'fonts/alegreya-latin-900-normal.woff2', 'fonts/alegreya-sans-cyrillic-500-normal.woff2', 'fonts/alegreya-sans-cyrillic-700-normal.woff2', 'fonts/alegreya-sans-cyrillic-800-normal.woff2', 'fonts/alegreya-sans-latin-500-normal.woff2', 'fonts/alegreya-sans-latin-700-normal.woff2', 'fonts/alegreya-sans-latin-800-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('porohy-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  const put = res => { if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return res; };
  if (/fonts\/|three\.min\.js$/.test(u.pathname)) { e.respondWith(caches.match(r).then(m => m || fetch(r).then(put))); return; }
  e.respondWith(fetch(r).then(put).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
