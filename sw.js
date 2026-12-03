/* Старий службовий скрипт кореня сайту: застосунок «Почухай» переїхав у /pochukai/.
   Цей скрипт лише прибирає себе та старий кеш, щоб не втручатися в інші сторінки сайту. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k === "pochukai-v3"; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.registration.unregister(); })
  );
});
