// Гра без мережі. Кеш лише для /obval/, інші ігри сайту не чіпає. VERSION міняйте разом із ?v= у index.html.
const VERSION = 17, NAME = 'obval-v' + VERSION;
const F = ['dela-gothic-one-cyrillic-400-normal', 'dela-gothic-one-latin-400-normal', 'golos-text-cyrillic-wght-normal', 'golos-text-latin-wght-normal'].map(f => 'fonts/' + f + '.woff2');
const X = ['wood_tap_0', 'wood_tap_1', 'wood_break_0', 'wood_break_1', 'clay_tap_0', 'clay_tap_1', 'clay_break_0', 'clay_break_1', 'stone_tap_0', 'stone_tap_1', 'stone_break_0', 'stone_break_1', 'collapse', 'soil'].map(f => 'sfx/' + f + '.mp3');
const ALL = ['./', 'game.js?v=' + VERSION, 'icon.svg', 'obval.webmanifest', 'icon-192.png', 'icon-512.png', ...F, ...X];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(ALL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('obval-v') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), base = new URL('./', self.registration.scope); if (r.method !== 'GET' || u.origin !== base.origin || !u.pathname.startsWith(base.pathname)) return;
  if (r.mode === 'navigate') { // спершу мережа, щоб оновлення приходили одразу; без неї або коли вона мовчить, беремо збережене
    e.respondWith((async () => { const c = await caches.open(NAME), saved = () => c.match('./'); try { return await Promise.race([fetch(r), new Promise((_, no) => setTimeout(no, 5000, 'довго'))]); } catch { return (await saved()) || fetch(r); } })()); return;
  }
  e.respondWith(caches.open(NAME).then(c => c.match(r)).then(m => m || fetch(r)));
});
