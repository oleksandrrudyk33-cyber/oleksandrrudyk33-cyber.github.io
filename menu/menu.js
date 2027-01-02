/* Меню GidraLab Games: прогрес із локальних збережень ігор, остання гра, встановлення на телефон.
   Збереження лише читаються. Якщо гра змінить формат, її рядок просто не з’явиться. */
(function () {
  "use strict";
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var json = function (k) { try { var v = JSON.parse(get(k)); return v && typeof v === "object" ? v : null; } catch (e) { return null; } };
  var int = function (v, max) { v = Math.floor(+v); return v > 0 ? Math.min(v, max || 1e6) : 0; };
  var sum = function (a) { return a.reduce(function (s, v) { return s + int(v, 3); }, 0); };
  var vals = function (o) { return o && typeof o === "object" ? Object.keys(o).map(function (k) { return o[k]; }) : []; };
  var plural = function (n, one, few, many) { var a = n % 10, b = n % 100; return n + " " + (a === 1 && b !== 11 ? one : a > 1 && a < 5 && (b < 12 || b > 14) ? few : many); };
  var RAPIDS = ["Кодацький", "Сурський", "Лоханський", "Дзвонецький", "Ненаситець", "Вовнизький", "Будилівський", "Лишній", "Вільний"];
  var TOWNS = ["Вовчанськ", "Шебекіно", "Курськ", "Орел", "Тула", "Серпухів", "Москва"];
  var DRAGON = ["Яйце", "Дракошка", "Дракончик", "Молодий дракон", "Дорослий дракон", "Могутній дракон"];

  /* кожна функція повертає [текст, частка 0..1 або null] чи нічого, якщо ще не грали */
  var PROGRESS = {
    "/porohy/": function () {
      var s = json("porohy-save"), m; if (!s) return;
      m = int(s.max, 8); if (!m && !sum(vals(s.stars))) return;
      return ["Поріг " + (m + 1) + " з 9: " + RAPIDS[m], (m + 1) / 9];
    },
    "/vyshche/": function () {
      var s = json("vyshche3d"), h = s ? Math.max.apply(null, vals(s.rec).map(Number).concat(0)) : 0;
      if (!(h >= .01)) return;
      return ["Рекорд: " + (h < 1 ? Math.floor(h * 1000) + " м" : String(Math.floor(h * 10) / 10).replace(".", ",") + " км"), Math.min(1, h / 100)];
    },
    "/obval/": function () {
      var s = json("obval.save.v1"); if (!s) return;
      var n = vals(s.best).filter(Boolean).length, o = Math.max(int(s.open), n ? Math.min(n, 19) : 0);
      if (!o && !n) return;
      return ["Локація " + (o + 1) + (o < 20 ? " з 20" : ""), n / 20];
    },
    "/collegium-3d/action.html": function () {
      var k = "collegium.action.1", n = int(get(k + ".active"), 3), s = json(n > 1 ? k + ".slot" + n : k);
      if (!s || !int(s.level)) return;
      if (s.end != null) return ["Історію пройдено, рівень " + int(s.level), 1];
      return ["Розділ " + (int(s.i, 12) + 1) + " з 13, рівень " + int(s.level), int(s.i, 12) / 13];
    },
    "/sapphire-3d/": function () {
      var best = null, i, k, s;
      try { for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k.indexOf("sapphire_save_") === 0 && (s = json(k)) && (!best || String(s.savedAt) > String(best.savedAt))) best = s; } } catch (e) { }
      if (!best || typeof best.mission !== "number") return;
      return ["Місія " + (int(best.mission, 9) + 1) + " з 10", int(best.mission, 10) / 10];
    },
    "/kyivrus/": function () {
      var s = json("zolotyi_stil_v1"), m; if (!s) return;
      m = int(s.maxStage, 100); if (m < 2 && !int(s.ng) && !int(s.kills)) return;
      return ["Рівень " + Math.max(1, m) + " зі 100" + (int(s.ng) ? ", коло " + (int(s.ng) + 1) : ""), m / 100];
    },
    "/vinnytsia-traffic/": function () {
      var n = Math.min(63, sum(vals(json("vin3d-stars")))); if (!n) return;
      return [plural(n, "зірка", "зірки", "зірок") + " із 63", n / 63];
    },
    "/tankmarch/": function () {
      var s = json("tankmarch3d.save.v1"), m = json("tankmarch3d.stars.v1"), p = s && (s.cur || s.cp || s.shopSnap), n = 0, t;
      vals(m && m.s).forEach(function (a) { n += Math.min(3, sum(vals(a))); });
      if (!p && !n) return;
      t = p ? TOWNS[int(p.loc, 6)] : ""; n = Math.min(21, n);
      return [n ? (t ? t + ", " : "") + plural(n, "зірка", "зірки", "зірок") + " із 21" : "Лінія " + (int(p.loc, 6) + 1) + " з 7: " + t, n ? n / 21 : int(p.loc, 6) / 7];
    },
    "/defendus/": function () { var n = int(get("defendus_best")); return n ? ["Рекорд: хвиля " + n, null] : null; },
    "/dragon/": function () {
      var s = json("dragon_v1"), g; if (!s) return;
      g = int(s.stage, 5); if (!g && int(s.level) < 2) return;
      return [DRAGON[g] + (g ? ", рівень " + Math.max(1, int(s.lvl)) : ""), g / 5];
    },
    "/bomzh/": function () {
      var s = json("bomzh_v2") || json("bomzh_v1"), n = s ? int(s.level) : 0; if (n < 2) return;
      return n > 100 ? ["Усі 100 рівнів пройдено", 1] : ["Рівень " + n + " зі 100", (n - 1) / 100];
    }
  };
  /* щоденні завдання: напис, якщо сьогоднішнє ще не виконано. Лише для ігор, де вже є прогрес */
  var D = new Date(), two = function (n) { return (n < 10 ? "0" : "") + n; };
  var K = D.getFullYear() + "-" + (D.getMonth() + 1) + "-" + D.getDate(), KK = D.getFullYear() + "-" + two(D.getMonth() + 1) + "-" + two(D.getDate());
  var DAILY = {
    "/porohy/": function () { var s = json("porohy-save"); return s.day !== K && "Похід дня чекає"; },
    "/vinnytsia-traffic/": function () { var d = json("vin3d-daily"); return !(d && d.key === KK && d.done) && "Зміна дня чекає"; },
    "/obval/": function () { var d = json("obval.save.v1").day; return !(d && d.k === KK && int(d.s)) && "Споруда дня чекає"; },
    "/bomzh/": function () { var s = json("bomzh_v2"); return int(s.level) >= 5 && !(s.daily && s.daily.d === K && s.daily.won) && "Рівень дня чекає"; },
    "/kyivrus/": function () {
      var x = json("zolotyi_stil_v1").x || {}, q = x.day === K && Array.isArray(x.q) ? x.q : null;
      return !(q && q.length && q.every(function (v) { return v && v.done; })) && "Є завдання на сьогодні";
    }
  };
  var main = document.querySelector("main"), go = document.getElementById("go"), LAST = "gidralab.last", SEEN = "gidralab.seen";
  var link = function (h) { return Array.prototype.filter.call(main.children, function (a) { return a.getAttribute("href") === h; })[0]; };
  function el(tag, text) { var e = document.createElement(tag); if (text) e.textContent = text; return e; }

  /* data-new="РРРР-ММ-ДД|текст" на картці: два тижні показуємо «Нове: текст», доки гру не відкриють */
  function stick(a, h, played) {
    var old = a.querySelector("u"), n = (a.getAttribute("data-new") || "").split("|"), t = "", day = false, age = (D - new Date(n[0] + "T00:00:00")) / 864e5;
    if (old) old.remove();
    if (n[1] && age >= 0 && age < 14 && (json(SEEN) || {})[h] !== n.join("|")) t = "Нове: " + n[1];
    else if (played && DAILY[h]) { try { t = DAILY[h]() || ""; day = true; } catch (e) { } }
    if (!t) return;
    old = el("u", t); if (day) old.className = "day"; a.appendChild(old);
  }

  function draw() {
    Array.prototype.forEach.call(main.children, function (a) {
      var old = a.querySelector("em"), h = a.getAttribute("href"), p = null, em, bar;
      if (old) old.remove();
      try { p = PROGRESS[h] && PROGRESS[h](); } catch (e) { }
      stick(a, h, p);
      if (!p) return;
      em = el("em", p[0]);
      if (p[1] !== null) { bar = el("i"); bar.style.setProperty("--f", Math.round(Math.max(.02, Math.min(1, p[1])) * 100) + "%"); em.appendChild(bar); }
      (a.querySelector("div") || a).appendChild(em);
    });
    /* «Продовжити»: остання гра, яку відкрили з меню */
    var h = get(LAST), a = h && PROGRESS[h] ? link(h) : null, b, d, em;
    go.textContent = ""; go.hidden = !a; if (!a) return;
    b = el("a"); b.href = h; b.appendChild(a.querySelector("img").cloneNode()).removeAttribute("loading");
    d = b.appendChild(el("div")); d.appendChild(el("span", "Продовжити гру")); d.appendChild(el("b", a.querySelector("b").textContent));
    em = a.querySelector("em"); if (em) d.appendChild(el("span", em.textContent));
    b.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M9 4.500 24 15 9 25.500z" fill="#14262c" stroke="#14262c" stroke-width="3" stroke-linejoin="round"/></svg>');
    go.appendChild(b);
  }
  main.addEventListener("click", function (e) {
    var a = e.target.closest("a"), h = a && a.getAttribute("href");
    if (h && PROGRESS[h]) try {
      var s = json(SEEN) || {}; s[h] = a.getAttribute("data-new") || ""; localStorage.setItem(SEEN, JSON.stringify(s));
      localStorage.setItem(LAST, h);
    } catch (x) { }
  });
  draw();
  addEventListener("pageshow", function (e) { if (e.persisted) draw(); });

  /* резервна копія прогресу: лише ключі ігор, жодних інших даних сайту */
  var $ = function (i) { return document.getElementById(i); }, OWN = /^(porohy-|vyshche3d|obval\.|collegium\.|sapphire_|zolotyi_stil|vin3d-|vin-|tankmarch|defendus_|dragon_|bomzh_|gidralab\.)/, wait = null;
  var say = function (t) { $("say").textContent = t; setTimeout(function () { var e = $("ask").hidden ? $("say") : $("ask"); if (e.scrollIntoView) e.scrollIntoView({ block: "nearest" }); }, 0); };
  function pack() { var o = {}, i, k; for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (OWN.test(k)) o[k] = localStorage.getItem(k); } return o; }
  $("out").addEventListener("click", function () {
    try {
      var o = pack(), a = el("a"); if (!Object.keys(o).length) return say("Поки що немає чого зберігати: спершу зіграйте в якусь гру.");
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ gidralab: 1, date: KK, data: o })], { type: "application/json" }));
      a.download = "gidralab-progres-" + KK + ".json"; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 6e4); say("Файл " + a.download + " збережено в завантаження.");
    } catch (e) { say("Не вдалося зберегти: браузер не дає доступу до прогресу."); }
  });
  $("in").addEventListener("click", function () { $("file").click(); });
  $("file").addEventListener("change", function () {
    var f = this.files[0], r = new FileReader(); this.value = ""; wait = null; $("ask").hidden = true; if (!f) return;
    r.onload = function () {
      try {
        var o = JSON.parse(r.result), k = o && o.gidralab === 1 && o.data && typeof o.data === "object" ? Object.keys(o.data).filter(function (k) { return OWN.test(k) && typeof o.data[k] === "string"; }) : [];
        if (!k.length) throw 0;
        wait = {}; k.forEach(function (n) { wait[n] = o.data[n]; });
        say("Це копія від " + (/^\d{4}-\d\d-\d\d$/.test(o.date) ? o.date.split("-").reverse().join(".") : "невідомої дати") + ". Вона замінить нинішній прогрес у тих самих іграх."); $("ask").hidden = false;
      } catch (e) { say("У цьому файлі немає прогресу GidraLab Games."); }
    };
    r.onerror = function () { say("Не вдалося прочитати файл."); };
    r.readAsText(f);
  });
  $("no").addEventListener("click", function () { wait = null; $("ask").hidden = true; say("Нічого не змінено."); });
  $("yes").addEventListener("click", function () {
    if (!wait) return; var was = pack();
    try { Object.keys(wait).forEach(function (k) { localStorage.setItem(k, wait[k]); }); say("Прогрес відновлено."); }
    catch (e) { try { Object.keys(wait).forEach(function (k) { if (k in was) localStorage.setItem(k, was[k]); else localStorage.removeItem(k); }); } catch (x) { } say("Не вдалося відновити: у браузері замало місця. Прогрес лишився як був."); }
    wait = null; $("ask").hidden = true; draw();
  });

  /* кнопка встановлення: лише коли браузер сам дозволяє */
  var inst = document.getElementById("inst"), ask = null;
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); ask = e; inst.hidden = false; });
  addEventListener("appinstalled", function () { inst.hidden = true; });
  inst.addEventListener("click", function () { if (ask) { ask.prompt(); ask = null; inst.hidden = true; } });
})();
