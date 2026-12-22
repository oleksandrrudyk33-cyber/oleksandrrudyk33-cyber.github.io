/* Службовий скрипт гри «Золотий стіл»: мережа в пріоритеті (завжди свіжа версія), офлайн — з кешу. */
var CACHE = "zolotyi-stil-v101";
var SHELL = ["./", "./index.html", "./data.js", "./audio.js", "./sprites.js", "./sprites2.js", "./extras.js", "./game.js", "./icons.js", "./three.min.js", "./biomes3d.js", "./scene3d.js", "./fonts/ruslan-display-cyrillic-400-normal.woff2", "./fonts/ruslan-display-latin-400-normal.woff2", "./fonts/alegreya-sans-cyrillic-500-normal.woff2", "./fonts/alegreya-sans-latin-500-normal.woff2", "./fonts/alegreya-sans-cyrillic-800-normal.woff2", "./fonts/alegreya-sans-latin-800-normal.woff2", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf("zolotyi-stil") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" }).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (m) { return m || caches.match("./index.html"); });
    })
  );
});
