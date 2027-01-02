/* «Танковий марш» без інтернету. Сторінка: спершу мережа, без неї кеш. Файли з ?v=N, шрифти й three.js: з кешу одразу.
   Список скриптів береться із самої сторінки, тож номер версії тут міняти не треба. Стара 2D-гра в /2d/ не зачіпається. */
const C = 'tankmarch3d', FIX = ['three.min.js', 'manifest.webmanifest', 'icon-192.png', 'fonts/golos-c.woff2', 'fonts/golos-l.woff2', 'fonts/oswald-c.woff2', 'fonts/oswald-l.woff2'];
const abs = p => new URL(p, registration.scope).href;
async function keep(res) { // зберегти сторінку разом з усіма її скриптами; доки нові не завантажились, лишаються старі
  const html = await res.clone().text(), list = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => abs(m[1])).concat(FIX.map(abs)), c = await caches.open(C);
  for (const u of list) if (!await c.match(u)) { const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, r); }
  await c.put(abs('./'), res); const want = new Set([...list, abs('./')]); for (const k of await c.keys()) if (!want.has(k.url)) await c.delete(k);
}
addEventListener('install', e => e.waitUntil(fetch(abs('./'), { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return keep(r); }).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/2d/')) return;
  if (r.mode === 'navigate') {
    const net = fetch(r).then(x => { if (x.ok) { const k = x.clone(); e.waitUntil(keep(k).catch(() => { })); } return x; });
    const old = new Promise(ok => setTimeout(ok, 4000)).then(() => caches.match(abs('./'))).then(m => m || net); // дуже повільна мережа: через 4 с беремо кеш
    e.respondWith(Promise.race([net, old]).catch(() => caches.match(abs('./')).then(m => m || Response.error()))); return;
  }
  e.respondWith(caches.open(C).then(c => c.match(r)).then(m => m || fetch(r)));
});
