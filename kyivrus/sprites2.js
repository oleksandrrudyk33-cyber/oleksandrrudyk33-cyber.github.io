'use strict';
/* ===== Новий рушій графіки: векторні «оригінали» → пікселі 640×360 =====
   Кожен спрайт малюється кривими й градієнтами (як SVG), після чого автоматично
   перетворюється на пікселі: жорсткий край, обмежена палітра, 1-піксельний контур.
   Світ гри лишається в логічних 320×180; спрайти мають вдвічі щільніші пікселі (sc = 2). */
const SPR2 = (() => {
  let SC = 2, U = .52; const BU0 = { wolf: .6, boar: .66, bear: .78, bog: .8, dragon: .8 }; let BU = Object.assign({}, BU0);
  function setScale(sc) { SC = sc; U = .26 * sc; for (const k in BU0) BU[k] = BU0[k] * sc / 2; cache.clear(); }                       // U — фізичних пікселів на одну «одиницю» малюнка (герой ≈ 100 одиниць)
  const OLC = [28, 18, 24]; const cache = new Map();
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
  
  const cached = (key, fn) => { let v = cache.get(key); if (!v) { v = fn(); cache.set(key, v); } return v; };

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16), cl = v => Math.max(0, Math.min(255, v));
    return '#' + ((1 << 24) | (cl((n >> 16) + amt) << 16) | (cl(((n >> 8) & 255) + amt) << 8) | cl((n & 255) + amt)).toString(16).slice(1);
  }
  // перетворення на піксель-арт: поріг прозорості, постеризація, контур
  function post(k, q, outline) {
    const x = k.getContext('2d'), w = k.width, h = k.height, d = x.getImageData(0, 0, w, h), a = d.data, lv = q - 1;
    for (let i = 0; i < a.length; i += 4) {
      if (a[i + 3] < 120) { a[i + 3] = 0; continue; }
      a[i + 3] = 255; for (let j = 0; j < 3; j++) a[i + j] = Math.round(a[i + j] / 255 * lv) / lv * 255;
    }
    if (outline) {
      const o = new Uint8ClampedArray(a), r = outline[0], g = outline[1], b = outline[2];
      for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) {
        const i = (y * w + xx) * 4; if (a[i + 3]) continue;
        if ((xx < w - 1 && a[i + 7]) || (xx > 0 && a[i - 1]) || (y < h - 1 && a[i + w * 4 + 3]) || (y > 0 && a[i - w * 4 + 3])) { o[i] = r; o[i + 1] = g; o[i + 2] = b; o[i + 3] = 255; }
      }
      d.data.set(o);
    }
    x.putImageData(d, 0, 0); return k;
  }
  function flashOf(c) {
    const f = mk(c.width, c.height), g = f.getContext('2d'); g.drawImage(c, 0, 0);
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(0, 0, c.width, c.height); return f;
  }
  /* ---- векторні примітиви ---- */
  const lg = (x, x0, y0, x1, y1, a, b) => { const q = x.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
  function path(x, pts, fill, close = true) {
    x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) x.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    const l = pts[pts.length - 1]; x.lineTo(l[0], l[1]); if (close) x.closePath(); if (fill) { x.fillStyle = fill; x.fill(); }
  }
  function poly(x, pts, fill) { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fillStyle = fill; x.fill(); }
  function ell(x, cx, cy, rx, ry, fill, rot = 0) { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, 7); x.fillStyle = fill; x.fill(); }
  function line(x, a, b, col, w) { x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
  function limb(x, pts, col, w) { x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke(); }
  const rect = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };

  /* ---- палітри ---- */
  const METAL = [null, ['#b3b8c0', '#6d737d'], ['#cdd3db', '#868e9a'], ['#e3e8ee', '#9ca6b3'], ['#f1f4f8', '#aeb9c8'], ['#fbeeb8', '#caa447']];
  const GOLD = ['#f6d96a', '#a9822a'], WOOD = ['#9a6a38', '#5e3a1a'];
  const BODYP = {
    shirt: { a: '#e6dcc0', b: '#b3a583', trim: '#8b6b4a', pants: '#a99d80' },
    rags: { a: '#5a5262', b: '#322d38', trim: '#6a6070', pants: '#3a3440' },
    leather: { a: '#a06c3e', b: '#5e3a20', trim: '#d6ab70', pants: '#6b5a44' },
    chain: { a: '#aab3be', b: '#5d666f', trim: '#d8dee5', pants: '#4f4a46' },
    lamellar: { a: '#bcc6d2', b: '#6c7885', trim: '#e0bc50', pants: '#4a4a55' },
    royal: { a: '#3a63b8', b: '#1c326b', trim: '#f0cc55', pants: '#243c7e', cloak: '#b02a30' }
  };
  const BOOTP = {
    lapti: { a: '#d8c596', b: '#8f7a4e', h: 12 }, shoes: { a: '#7a5638', b: '#3f2a1a', h: 11 },
    boots: { a: '#6a4528', b: '#33200f', h: 22 }, iron: { a: '#a5adb8', b: '#575e66', h: 24 },
    royal: { a: '#b8303a', b: '#701a1f', h: 26, gold: 1 }
  };

  /* ================= ЛЮДИНА ================= */
  function weapon(x, type, tier, acc) {
    const m = METAL[tier] || METAL[1];
    const shaft = (a, b, w) => { x.fillStyle = lg(x, 0, -w / 2, 0, w / 2, WOOD[0], WOOD[1]); x.fillRect(-w / 2, -b, w, b - a); };
    x.save();
    // зброя орієнтована вгору (d — вгору по осі -y), початок у руці
    if (type === 'club') {
      path(x, [[-3, 4], [-3.4, -20], [-6, -34], [-1, -40], [6, -34], [3.6, -20], [3, 4]], lg(x, -6, 0, 6, 0, WOOD[0], WOOD[1]));
      for (const [px, py] of [[-3, -30], [3, -34], [0, -26], [-1, -37]]) ell(x, px, py, 1.2, 1.2, '#c9c2b0');
    } else if (type === 'axe') {
      rect(x, -2, -50, 4, 58, WOOD[0]); rect(x, 0.5, -50, 1.5, 58, WOOD[1]);
      path(x, [[2, -48], [14, -52], [20, -42], [14, -32], [2, -34]], lg(x, 2, -52, 20, -32, m[0], m[1]));
      line(x, [4, -46], [16, -46], '#ffffff', .9);
    } else if (type === 'bow') {
      limb(x, [[2, 8], [10, -10], [2, -28]], lg(x, 0, -28, 10, 8, WOOD[0], WOOD[1]), 2.4); line(x, [2, 8], [2, -28], 'rgba(235,235,225,.9)', .6); line(x, [2, -10], [14, -10], '#cfd2d8', .8);
    } else if (type === 'spear') {
      rect(x, -1.8, -70, 3.6, 84, WOOD[0]); rect(x, .4, -70, 1.4, 84, WOOD[1]);
      poly(x, [[-4.5, -70], [0, -90], [4.5, -70], [0, -66]], lg(x, -4, -90, 4, -66, m[0], m[1])); line(x, [0, -86], [0, -70], '#fff', .8);
      poly(x, [[-3, -66], [3, -66], [3.5, -62], [-3.5, -62]], '#c9362a');
    } else if (type === 'mace') {
      rect(x, -2, -38, 4, 46, WOOD[0]); rect(x, .5, -38, 1.5, 46, WOOD[1]);
      ell(x, 0, -44, 8, 9, lg(x, -8, -52, 8, -36, m[0], m[1]));
      for (let a = 0; a < 6; a++) { const r = a * 1.047; poly(x, [[Math.cos(r) * 7 - 2, -44 + Math.sin(r) * 8 - 2], [Math.cos(r) * 12, -44 + Math.sin(r) * 13], [Math.cos(r) * 7 + 2, -44 + Math.sin(r) * 8 + 2]], m[1]); }
    } else if (type === 'sword' || type === 'saber' || type === 'royal') {
      const len = type === 'royal' ? 54 : 46, curve = type === 'saber' ? 7 : 0;
      path(x, [[-3.2, -6], [-3 + curve * .2, -len * .5], [-1 + curve, -len + 6], [curve + 2, -len - 2], [3.2 + curve, -len * .5], [3.2, -6]], lg(x, -3, 0, 3, 0, m[0], m[1]));
      line(x, [0.2, -8], [curve * .8, -len + 4], 'rgba(255,255,255,.9)', 1); line(x, [1.8, -9], [curve * .9 + 1.5, -len * .6], 'rgba(60,70,90,.55)', .8);
      const gold = type === 'royal';
      path(x, [[-9, -5], [-9, -2], [9, -2], [9, -5], [4, -6.5], [-4, -6.5]], gold ? lg(x, 0, -6, 0, -1, GOLD[0], GOLD[1]) : lg(x, 0, -6, 0, -1, '#d9b04a', '#8a6a22'));
      ell(x, -9, -3.5, 2, 2, gold ? '#fff0a0' : '#c9a043'); ell(x, 9, -3.5, 2, 2, gold ? '#fff0a0' : '#c9a043');
      rect(x, -2, -2, 4, 11, '#5a3418'); rect(x, -2, 1, 4, .8, '#3c2412'); rect(x, -2, 4, 4, .8, '#3c2412');
      ell(x, 0, 11, 3.4, 3.4, gold ? '#f6d96a' : '#d9b04a');
    }
    if (acc) ell(x, 0, type === 'spear' ? -62 : -14, 1.8, 1.8, acc);
    x.restore();
  }
  function shield(x, st, cx, cy, acc) {
    if (st === 'wicker') {
      ell(x, cx, cy, 14, 14.5, lg(x, cx - 14, cy - 14, cx + 14, cy + 14, '#d3ac6a', '#8a6a3a'));
      x.strokeStyle = '#7a5a2c'; x.lineWidth = 1.2;
      for (let i = -10; i <= 10; i += 4) { x.beginPath(); x.moveTo(cx + i, cy - 12); x.lineTo(cx + i, cy + 12); x.stroke(); x.beginPath(); x.moveTo(cx - 12, cy + i); x.lineTo(cx + 12, cy + i); x.stroke(); }
      ell(x, cx, cy, 3.2, 3.2, '#6b4a22');
    } else if (st === 'round') {
      ell(x, cx, cy, 14.5, 15, lg(x, cx - 14, cy - 14, cx + 14, cy + 14, '#bcc3cd', '#6d737d'));
      ell(x, cx, cy, 12, 12.4, lg(x, cx - 12, cy - 12, cx + 12, cy + 12, '#b07848', '#6b4526'));
      x.strokeStyle = '#4a2f18'; x.lineWidth = 1; for (const o of [-6, 0, 6]) { x.beginPath(); x.moveTo(cx + o, cy - 11); x.lineTo(cx + o, cy + 11); x.stroke(); }
      ell(x, cx, cy, 4.4, 4.4, lg(x, cx - 4, cy - 4, cx + 4, cy + 4, '#e8edf2', '#8a929e'));
    } else if (st === 'rimmed') {
      ell(x, cx, cy, 14.8, 15.2, lg(x, cx - 14, cy - 14, cx + 14, cy + 14, '#d6dce4', '#7c838e'));
      ell(x, cx, cy, 12, 12.4, lg(x, cx - 12, cy - 12, cx + 12, cy + 12, '#d04c3c', '#7a1a14'));
      for (let a = 0; a < 6; a++) line(x, [cx, cy], [cx + 12 * Math.cos(a * 1.047), cy + 12 * Math.sin(a * 1.047)], '#f0e3c0', 1.4);
      for (let a = 0; a < 10; a++) ell(x, cx + 13.4 * Math.cos(a * .628), cy + 13.8 * Math.sin(a * .628), .9, .9, '#fff');
      ell(x, cx, cy, 4.6, 4.6, lg(x, cx - 4, cy - 4, cx + 4, cy + 4, '#f6d96a', '#a9822a'));
    } else {
      const royal = st === 'royal';
      const pts = [[cx - 12, cy - 17], [cx + 12, cy - 17], [cx + 12, cy - 4], [cx + 8, cy + 8], [cx, cy + 22], [cx - 8, cy + 8], [cx - 12, cy - 4]];
      path(x, pts, royal ? lg(x, cx - 12, cy - 17, cx + 12, cy + 22, GOLD[0], GOLD[1]) : lg(x, cx - 12, cy - 17, cx + 12, cy + 22, '#cdd3db', '#6d737d'));
      const inn = pts.map(p => [cx + (p[0] - cx) * .8, cy + (p[1] - cy) * .8 + (p[1] < cy ? 1 : 0)]);
      path(x, inn, royal ? lg(x, cx - 10, cy - 14, cx + 10, cy + 18, '#3a63b8', '#1c326b') : lg(x, cx - 10, cy - 14, cx + 10, cy + 18, '#a8b2bf', '#4f5864'));
      line(x, [cx, cy - 14], [cx, cy + 14], royal ? '#f0cc55' : '#2a4d9b', 2.2); line(x, [cx - 7, cy - 4], [cx + 7, cy - 4], royal ? '#f0cc55' : '#2a4d9b', 2.2);
      if (royal) { ell(x, cx, cy - 4, 3, 3, '#e04040'); }
    }
    if (acc) ell(x, cx + 7, cy - 7, 1.8, 1.8, acc);
  }
  function helm(x, st, hx, hy, hair, acc) {
    // (hx,hy) — центр голови
    if (st === 'cap') {
      path(x, [[hx - 12, hy - 1], [hx - 10, hy - 11], [hx, hy - 15], [hx + 10, hy - 11], [hx + 12, hy - 2], [hx + 16, hy - 1], [hx + 12, hy + 1], [hx - 8, hy + 1]], lg(x, hx - 12, hy - 15, hx + 12, hy, '#b08454', '#6d4f30'));
      line(x, [hx - 10, hy - 3], [hx + 11, hy - 3], '#4e3822', 1.4); ell(x, hx, hy - 15, 2.4, 2.4, '#8a6a4a');
    } else if (st === 'fur') {
      path(x, [[hx - 14, hy - 1], [hx - 15, hy - 10], [hx - 6, hy - 18], [hx + 4, hy - 20], [hx + 14, hy - 12], [hx + 14, hy - 1], [hx + 8, hy + 1], [hx - 8, hy + 1]], lg(x, hx - 14, hy - 20, hx + 14, hy, '#8a7058', '#4a3828'));
      for (let i = 0; i < 9; i++) line(x, [hx - 13 + i * 3.2, hy - 1], [hx - 14 + i * 3.2, hy - 7 - (i % 3)], '#b09a80', .9);
      path(x, [[hx - 12, hy - 7], [hx + 12, hy - 7], [hx + 12, hy - 4], [hx - 12, hy - 4]], '#2e2218');
    } else {
      const royal = st === 'royal', col = royal ? GOLD : ['#e8ecf1', '#7b838f'];
      if (st === 'cone') {
        path(x, [[hx - 12, hy], [hx - 11, hy - 10], [hx - 3, hy - 20], [hx + 2, hy - 29], [hx + 5, hy - 20], [hx + 12, hy - 10], [hx + 12, hy], [hx - 6, hy + 1]], lg(x, hx - 12, hy - 29, hx + 12, hy, col[0], col[1]));
        line(x, [hx + 2, hy - 29], [hx + 2, hy - 22], '#ffffff', 1); rect(x, hx - 12, hy - 3, 25, 3, '#6b7480');
      } else {
        path(x, [[hx - 12, hy], [hx - 12, hy - 11], [hx - 4, hy - 19], [hx + 6, hy - 19], [hx + 13, hy - 10], [hx + 13, hy], [hx + 8, hy - 3], [hx - 9, hy - 3]], lg(x, hx - 12, hy - 19, hx + 13, hy, col[0], col[1]));
        rect(x, hx - 12, hy - 4, 25, 3.5, royal ? '#a9822a' : '#6b7480');
        for (const rx of [-8, -3, 2, 7]) ell(x, hx + rx, hy - 2.3, .9, .9, royal ? '#fff0a0' : '#dfe4ea');
        line(x, [hx, hy - 19], [hx + 1, hy - 5], 'rgba(255,255,255,.55)', 1.2);
      }
      if (st === 'nasal' || st === 'royal' || st === 'aventail') poly(x, [[hx + 11, hy - 4], [hx + 14, hy - 4], [hx + 14, hy + 8], [hx + 11, hy + 8]], royal ? GOLD[1] : '#a5adb8');
      if (st === 'aventail') {
        path(x, [[hx - 13, hy - 2], [hx - 13, hy + 18], [hx - 4, hy + 20], [hx + 4, hy + 12], [hx - 2, hy + 4]], lg(x, hx - 13, hy, hx + 4, hy + 20, '#aab3be', '#5d666f'));
        x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = .7; for (let yy = hy + 1; yy < hy + 19; yy += 3) for (let xx = hx - 12 + ((yy | 0) % 2) * 1.5; xx < hx - 3; xx += 3) { x.beginPath(); x.arc(xx, yy, 1.1, Math.PI, 0); x.stroke(); }
      }
      if (royal) { poly(x, [[hx - 1, hy - 19], [hx + 1, hy - 19], [hx + 1, hy - 28], [hx - 1, hy - 28]], '#c63a2a'); ell(x, hx, hy - 12, 2.2, 2.2, '#e04050'); }
    }
    if (acc) ell(x, hx + 4, hy - 8, 1.7, 1.7, acc);
  }
  function torso(x, st, main, l, bob, acc) {
    const B = BODYP[st] || BODYP.shirt, a = main || B.a, b = main ? shade(main, -55) : B.b;
    const top = -66 + bob, bot = -33 + bob;
    const sh = [[-10 + l, top + 4], [-4 + l, top - 1], [8 + l, top - 1], [14 + l, top + 6], [14, bot], [-11, bot]];
    path(x, sh, lg(x, -11, top, 14, bot, a, b));
    if (st === 'shirt') {
      path(x, [[-11, bot - 4], [14, bot - 4], [15, bot + 4], [-12, bot + 4]], b); line(x, [0 + l, top], [4 + l, top + 8], '#8b6b4a', 1.4);
      for (let i = 0; i < 4; i++) line(x, [-8, top + 8 + i * 6], [10, top + 8 + i * 6], 'rgba(0,0,0,.08)', 1);
    } else if (st === 'rags') {
      for (let i = 0; i < 5; i++) poly(x, [[-11 + i * 5.5, bot + 2], [-8 + i * 5.5, bot + 9 + (i % 2) * 3], [-5 + i * 5.5, bot + 2]], b);
      poly(x, [[-4, top + 10], [3, top + 9], [0, top + 17]], '#6a4a38'); line(x, [4 + l, top + 2], [-2 + l, top + 14], '#1e1a22', 1.3);
    } else if (st === 'leather') {
      rect(x, 5 + l, top + 1, 2, 24, 'rgba(0,0,0,.28)'); for (let i = 0; i < 5; i++) line(x, [3 + l, top + 4 + i * 4.5], [9 + l, top + 4 + i * 4.5], B.trim, 1);
      path(x, [[-10 + l, top + 5], [-4 + l, top], [4 + l, top + 7], [-3 + l, top + 11]], lg(x, -10, top, 4, top + 11, B.trim, '#7a5530'));
    } else if (st === 'chain') {
      x.save(); path(x, sh, null); x.clip(); x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = .8;
      for (let yy = top; yy < bot; yy += 3) for (let xx = -12 + ((yy | 0) % 2) * 1.6; xx < 15; xx += 3.2) { x.beginPath(); x.arc(xx, yy, 1.25, Math.PI, 0); x.stroke(); } x.restore();
      path(x, [[-11, bot - 4], [14, bot - 4], [15, bot + 7], [-12, bot + 7]], lg(x, 0, bot - 4, 0, bot + 7, a, b));
    } else if (st === 'lamellar') {
      x.save(); path(x, sh, null); x.clip();
      for (let yy = top; yy < bot; yy += 4.2) { rect(x, -12, yy, 28, 1.1, 'rgba(0,0,0,.35)'); for (let xx = -9; xx < 15; xx += 4) ell(x, xx + l * .3, yy + 2.4, .7, .7, B.trim); } x.restore();
      rect(x, -11, top + 2, 25, 2, B.trim); rect(x, -11, bot - 2, 25, 2, B.trim);
    } else if (st === 'royal') {
      rect(x, -11, top + 2, 25, 3, B.trim); rect(x, -11, bot - 3, 26, 3, B.trim); line(x, [2 + l, top + 3], [2, bot], B.trim, 2.4);
      for (let i = 0; i < 4; i++) ell(x, 2 + l * (1 - i / 4), top + 10 + i * 5.5, 1.6, 1.6, '#fff0a0');
      path(x, [[-11, bot - 1], [15, bot - 1], [16, bot + 9], [-12, bot + 9]], lg(x, 0, bot, 0, bot + 9, a, b)); rect(x, -12, bot + 7, 28, 2, B.trim);
    }
    // пояс
    rect(x, -11, bot - 6, 26, 5, '#5a3418'); rect(x, -11, bot - 6, 26, 1.2, '#8a5a30'); rect(x, 0, bot - 7, 6, 7, lg(x, 0, bot - 7, 6, bot, GOLD[0], GOLD[1])); rect(x, 1.5, bot - 5, 3, 3, '#5a3418');
    if (acc) ell(x, 6 + l, top + 12, 1.8, 1.8, acc);
  }

  function humanoid(look, pose) {
    const key = 'H' + JSON.stringify(look) + JSON.stringify(pose);
    return cached(key, () => {
      const OX = 80, OY = 140, Wu = 210, Hu = 150;
      const k = mk(Wu * U, Hu * U), x = k.getContext('2d'); x.scale(U, U); x.translate(OX, OY);
      const walk = pose.walk | 0, atkT = pose.atk;
      let bob = 0, swing = 0, lift = 0;
      if (pose.moving) { swing = [10, 0, -10, 0][walk]; bob = [0, -2, 0, -2][walk]; lift = walk === 1 ? 1 : walk === 3 ? -1 : 0; }
      else if (pose.idle) bob = pose.idle & 1 ? -1.6 : 0;
      let lean = 0, armA = 125, wpA = 35;
      if (atkT != null) {
        const K = [[0, 125, 35, 0], [.3, 40, -45, -2.5], [.55, 100, 108, 5], [.8, 115, 70, 2.5], [1, 125, 35, 0]];
        for (let i = 0; i < K.length - 1; i++) if (atkT >= K[i][0] && atkT <= K[i + 1][0]) {
          const u = (atkT - K[i][0]) / (K[i + 1][0] - K[i][0]);
          armA = K[i][1] + (K[i + 1][1] - K[i][1]) * u; wpA = K[i][2] + (K[i + 1][2] - K[i][2]) * u; lean = K[i][3] + (K[i + 1][3] - K[i][3]) * u; break;
        }
      }
      const sk = look.skin || '#e3b48e', skd = shade(sk, -34), hair = look.hair || '#6b4423';
      const B = BODYP[look.body || 'shirt'] || BODYP.shirt, acc = look.acc || {};
      const mainC = look.bodyMain || B.a;
      // тінь не малюємо (гра малює свою)
      // плащ
      if (B.cloak) path(x, [[-8 + lean, -62 + bob], [-22 + lean, -52 + bob], [-30, -26], [-34, -4], [-22, -9], [-14, -2], [-8, -12], [-2, -36]], lg(x, -34, -62, 0, -2, B.cloak, shade(B.cloak, -60)));
      // ноги
      const bp = BOOTP[look.boots || 'lapti'] || BOOTP.lapti, pants = look.pants || B.pants;
      const leg = (hx, fx, fy, back) => {
        const pc = back ? shade(pants, -30) : pants, hy = -34 + bob;
        limb(x, [[hx, hy], [(hx + fx) / 2 + 3, (hy + fy - bp.h) / 2], [fx, fy - bp.h]], pc, 9.5);
        const bc = back ? [shade(bp.a, -28), shade(bp.b, -18)] : [bp.a, bp.b];
        path(x, [[fx - 6, fy - bp.h], [fx + 5.5, fy - bp.h], [fx + 5.5, fy - 7], [fx + 14, fy - 5], [fx + 14, fy], [fx - 7, fy]], lg(x, fx - 6, fy - bp.h, fx + 8, fy, bc[0], bc[1]));
        if (bp.gold) rect(x, fx - 6, fy - bp.h, 11.5, 2.6, GOLD[0]);
        if (look.boots === 'lapti') { for (let i = 0; i < 3; i++) line(x, [fx - 5, fy - 9 + i * 2.6], [fx + 5, fy - 7 + i * 2.6], '#8f7a4e', .9); }
        if (look.boots === 'boots' || look.boots === 'shoes') rect(x, fx - 6, fy - 2.6, 20, 2.6, '#21140a');
        if (look.boots === 'iron') { line(x, [fx - 5, fy - bp.h + 6], [fx + 5, fy - bp.h + 6], '#e8edf2', 1); for (const yy of [-bp.h + 3, -bp.h + 9]) ell(x, fx + 4, fy + yy, .9, .9, '#fff'); }
      };
      leg(-2, -3 - swing, lift === 1 ? -5 : 0, true);
      // задня рука (під щитом)
      limb(x, [[-3 + lean, -62 + bob], [-10 + lean, -50 + bob], [-6 + lean, -42 + bob]], shade(mainC, -45), 7); ell(x, -6 + lean, -41 + bob, 3.3, 3.3, shade(sk, -22));
      torso(x, look.body || 'shirt', look.bodyMain, lean, bob, acc.body);
      if (look.amulet) { const col = ['', '#c9b58a', '#f0e6c8', '#c98a43', '#d6dde4', '#f6d96a'][look.amulet]; line(x, [-3 + lean, -66 + bob], [5 + lean, -52 + bob], 'rgba(60,40,20,.8)', .9); ell(x, 5 + lean, -50 + bob, 2.6, 3, lg(x, 3, -53, 8, -47, col, shade(col, -50))); if (acc.amulet) ell(x, 5 + lean, -50 + bob, 1.2, 1.2, acc.amulet); }
      leg(5, 6 + swing, lift === -1 ? -5 : 0, false);
      // голова
      const hx = 1 + lean, hy = -78 + bob;
      x.save(); x.translate(hx, hy + 16); x.scale(1.38, 1.38); x.translate(-hx, -(hy + 16));
      path(x, [[hx - 11, hy - 6], [hx - 13, hy + 6], [hx - 6, hy + 14], [hx - 4, hy + 4]], hair); // волосся ззаду
      path(x, [[hx - 3, hy + 10], [hx + 5, hy + 10], [hx + 5, hy + 18], [hx - 3, hy + 18]], skd); // шия
      ell(x, hx, hy, 11, 11.5, lg(x, hx - 9, hy - 10, hx + 9, hy + 11, shade(sk, 14), shade(sk, -32)));
      ell(x, hx - 9, hy + 1, 2.2, 3.2, skd); // вухо
      poly(x, [[hx + 9, hy], [hx + 13, hy + 4], [hx + 9, hy + 5]], shade(sk, -10)); // ніс
      ell(x, hx + 5, hy - 1.5, 1.7, 1.9, '#241812'); ell(x, hx + 5.6, hy - 2.2, .6, .6, '#fff');
      line(x, [hx + 2, hy - 5.5], [hx + 8, hy - 5], shade(hair, -20), 1.5); line(x, [hx + 4, hy + 6.5], [hx + 8, hy + 6.8], '#8a4a40', 1);
      if (look.beard) path(x, [[hx - 9, hy + 2], [hx - 5, hy + 12], [hx + 4, hy + 18], [hx + 10, hy + 9], [hx + 8, hy + 4], [hx + 4, hy + 8], [hx - 4, hy + 6]], lg(x, hx - 9, hy, hx + 10, hy + 18, shade(hair, 12), shade(hair, -30)));
      if (look.helm) helm(x, look.helm, hx, hy + 1, hair, acc.helm);
      else path(x, [[hx - 12, hy + 2], [hx - 12, hy - 8], [hx - 4, hy - 14], [hx + 6, hy - 13], [hx + 11, hy - 6], [hx + 6, hy - 8], [hx - 2, hy - 8]], lg(x, hx - 12, hy - 14, hx + 11, hy, shade(hair, 18), shade(hair, -25)));
      x.restore();
      // щит
      if (look.shield) shield(x, look.shield, -4 + lean, -46 + bob, acc.shield);
      // передня рука та зброя
      const sx = 5 + lean, sy = -62 + bob, ar = armA * Math.PI / 180, L = 21;
      const hxp = sx + Math.sin(ar) * L, hyp = sy - Math.cos(ar) * L, ex = sx + Math.sin(ar) * L * .5 - Math.cos(ar) * 2.5, ey = sy - Math.cos(ar) * L * .5 - Math.sin(ar) * 2.5;
      limb(x, [[sx, sy], [ex, ey], [hxp, hyp]], shade(mainC, -12), 7.4);
      if (look.body === 'chain' || look.body === 'lamellar') { limb(x, [[sx, sy], [(sx + ex) / 2, (sy + ey) / 2]], B.trim, 7.8); }
      if (look.wType) { x.save(); x.translate(hxp, hyp); x.rotate(wpA * Math.PI / 180); weapon(x, look.wType, look.wTier || 1, acc.weapon); x.restore(); }
      ell(x, hxp, hyp, 3.7, 3.7, lg(x, hxp - 3, hyp - 3, hxp + 3, hyp + 3, shade(sk, 10), shade(sk, -26)));
      if (look.claws) for (let i = -1; i <= 1; i++) line(x, [hxp + i * 2, hyp], [hxp + i * 2.4 + Math.sin(ar) * 7, hyp - Math.cos(ar) * 7], '#e8f0ea', 1.4);
      return { c: post(k, 9, OLC), ax: OX * U / SC, ay: OY * U / SC, sc: SC };
    });
  }

  /* ================= ЗВІРІ ================= */
  const PAL = {
    wolf: { fur: '#9aa0aa', dark: '#4d5260', belly: '#d6dae0', eye: '#f2c14e' },
    darkwolf: { fur: '#5e626e', dark: '#262830', belly: '#8c909a', eye: '#ff5a3a' },
    werewolf: { fur: '#8a4a3c', dark: '#3a1d18', belly: '#c08070', eye: '#ffdd44' },
    boar: { fur: '#7a5538', dark: '#3e2616', belly: '#a8805e', snout: '#d89a98', eye: '#ffffff' },
    bear: { fur: '#7a5638', dark: '#3a271a', belly: '#9a7a58', snout: '#b08a68', eye: '#f5d76e' },
    werebear: { fur: '#4d4856', dark: '#1e1a24', belly: '#6a6472', snout: '#7a7080', eye: '#ff4a4a' },
    lynx: { fur: '#c9a36a', dark: '#4a3322', belly: '#efe0c4', eye: '#9be04a' },
    direboar: { fur: '#4a3a34', dark: '#1e1612', belly: '#7a6258', snout: '#c08080', eye: '#ff5a3a' },
    whitewolf: { fur: '#eef2f6', dark: '#9aa6b6', belly: '#ffffff', eye: '#5ac8ff' },
    bog: { fur: '#5f9058', dark: '#2f4f32', belly: '#8cb86a', eye: '#ffe14a' }
  };
  function legsSwing(f) { return [[5, -5], [0, 0], [-5, 5], [0, 0]][f.leg | 0]; }
  function drawWolf(x, p, f) {
    const [a, b] = legsSwing(f), L = (f.lunge | 0) * 4;
    path(x, [[-28, -38], [-46, -48], [-58, -38], [-50, -29], [-32, -26]], lg(x, -58, -48, -28, -26, p.fur, p.dark));
    for (const [lx, sw, back] of [[-26, a, 1], [-13, b, 0], [14, b, 1], [27, a, 0]]) {
      const c0 = back ? p.dark : p.fur;
      limb(x, [[lx, -28], [lx + sw * .5, -14], [lx + sw, -2]], lg(x, lx, -28, lx, 0, c0, p.dark), 9); rect(x, lx + sw - 5, -3, 11, 3, back ? shade(p.belly, -40) : p.belly);
    }
    path(x, [[-36, -40], [-26, -54], [0, -57], [24, -52], [36, -42], [32, -26], [0, -22], [-32, -24]], lg(x, 0, -57, 0, -22, p.fur, shade(p.fur, -45)));
    path(x, [[-28, -28], [0, -23], [28, -28], [20, -21], [-16, -20]], 'rgba(255,255,255,.35)');
    for (let i = 0; i < 8; i++) line(x, [-22 + i * 7, -54], [-25 + i * 7, -45], p.belly, .9);
    path(x, [[22 + L, -54], [34 + L, -60], [44 + L, -52], [46 + L, -36], [34 + L, -32]], lg(x, 22, -60, 46, -32, p.fur, shade(p.fur, -30)));
    path(x, [[34 + L, -54], [46 + L, -58], [58 + L, -48], [72 + L, -38], [75 + L, -33], [64 + L, -28], [46 + L, -28], [36 + L, -33]], lg(x, 34, -58, 75, -28, p.fur, shade(p.fur, -35)));
    poly(x, [[36 + L, -55], [38 + L, -72], [48 + L, -56]], p.dark); poly(x, [[46 + L, -56], [54 + L, -70], [58 + L, -52]], shade(p.dark, -20)); poly(x, [[39 + L, -57], [40 + L, -67], [45 + L, -57]], '#c88a8a');
    ell(x, 52 + L, -45, 2.4, 1.9, p.eye, -.2); rect(x, 52 + L, -46, 1.4, 1.8, '#111'); ell(x, 74 + L, -36, 2.8, 2.2, '#14141a');
    line(x, [50 + L, -31], [68 + L, -31], '#2a1a1a', 1.2);
    for (const tx of [55, 60, 65]) poly(x, [[tx + L, -31], [tx + 2 + L, -31], [tx + 1 + L, f.lunge ? -24 : -27]], '#f6f6f6');
    line(x, [46 + L, -49], [56 + L, -51], p.dark, 1.2);
  }
  function drawBoar(x, p, f) {
    const [a, b] = legsSwing(f), L = (f.lunge | 0) * 4;
    for (const [lx, sw, back] of [[-22, a, 1], [-10, b, 0], [16, b, 1], [28, a, 0]]) { limb(x, [[lx, -22], [lx + sw * .4, -10], [lx + sw, -2]], back ? p.dark : p.fur, 10); rect(x, lx + sw - 5, -4, 10, 4, '#2a1a10'); }
    path(x, [[-34, -26], [-30, -46], [-12, -58], [14, -58], [32, -46], [34, -26], [24, -16], [-4, -14], [-26, -16]], lg(x, 0, -58, 0, -14, p.fur, shade(p.fur, -48)));
    path(x, [[-32, -48], [-20, -64], [-4, -62], [10, -66], [24, -58], [32, -48], [10, -54], [-12, -54]], lg(x, 0, -66, 0, -48, p.dark, shade(p.dark, -20)));
    for (let i = 0; i < 9; i++) poly(x, [[-28 + i * 6.6, -56], [-26 + i * 6.6, -66 - (i % 2) * 4], [-23 + i * 6.6, -56]], p.dark);
    path(x, [[-24, -26], [0, -20], [26, -26], [16, -18], [-14, -16]], 'rgba(255,255,255,.28)');
    path(x, [[28 + L, -52], [42 + L, -56], [54 + L, -42], [52 + L, -26], [38 + L, -22], [28 + L, -30]], lg(x, 28, -56, 54, -22, p.fur, shade(p.fur, -38)));
    path(x, [[50 + L, -42], [62 + L, -40], [64 + L, -28], [52 + L, -26]], lg(x, 50, -42, 64, -26, p.snout, shade(p.snout, -50)));
    ell(x, 61 + L, -34, 1.5, 2.2, '#2a1a1a'); poly(x, [[51 + L, -26], [54 + L, -26], [58 + L, -40 + (f.lunge ? -6 : 0) + 6], [54 + L, -20]], '#f4eed8');
    poly(x, [[34 + L, -52], [38 + L, -64], [44 + L, -52]], p.dark); ell(x, 44 + L, -45, 2.3, 2.3, '#fff'); ell(x, 44.8 + L, -45, 1.2, 1.2, '#000');
    path(x, [[-36, -34], [-46, -38], [-44, -30]], p.dark);
  }
  function drawBear(x, p, f) {
    const [a, b] = legsSwing(f), L = (f.lunge | 0) * 5;
    for (const [lx, sw, back] of [[-28, a, 1], [-12, b, 0], [14, b, 1], [30, a, 0]]) { limb(x, [[lx, -34], [lx + sw * .4, -16], [lx + sw, -3]], back ? p.dark : p.fur, 16); for (const c of [-4, 0, 4]) line(x, [lx + sw + c, -2], [lx + sw + c + 3, 1], '#eee', 1.3); }
    path(x, [[-44, -34], [-40, -62], [-20, -82], [8, -84], [34, -70], [44, -44], [38, -26], [0, -20], [-34, -24]], lg(x, 0, -84, 0, -20, p.fur, shade(p.fur, -52)));
    path(x, [[-34, -70], [-14, -90], [10, -92], [26, -78], [8, -80], [-14, -78]], lg(x, 0, -92, 0, -76, shade(p.fur, 22), p.fur));
    for (let i = 0; i < 12; i++) line(x, [-36 + i * 7, -78 + (i % 3) * 5], [-39 + i * 7, -62 + (i % 3) * 6], shade(p.fur, 28), 1.1);
    path(x, [[-34, -38], [0, -30], [36, -38], [24, -26], [-18, -24]], 'rgba(255,255,255,.18)');
    path(x, [[30 + L, -82], [46 + L, -90], [60 + L, -78], [62 + L, -58], [48 + L, -50], [34 + L, -60]], lg(x, 30, -90, 62, -50, p.fur, shade(p.fur, -38)));
    path(x, [[56 + L, -68], [72 + L, -64], [72 + L, -52], [56 + L, -52]], lg(x, 56, -68, 72, -52, p.snout, shade(p.snout, -45)));
    ell(x, 71 + L, -63, 3, 2.4, '#111'); ell(x, 38 + L, -92, 5, 5, p.dark); ell(x, 54 + L, -91, 5, 5, shade(p.dark, -20)); ell(x, 38 + L, -92, 2.4, 2.4, shade(p.fur, 10));
    ell(x, 52 + L, -75, 2.4, 2, p.eye); rect(x, 52 + L, -76, 1.3, 1.8, '#111');
    if (f.lunge) { line(x, [58 + L, -53], [72 + L, -53], '#2a1010', 1.6); for (const tx of [61, 66, 70]) poly(x, [[tx + L, -53], [tx + 2 + L, -53], [tx + 1 + L, -48]], '#fff'); }
  }
  function drawBog(x, p, f) {
    const b = [0, -2, 0, 2][f.leg | 0], L = (f.lunge | 0) * 4;
    for (const [rx, h] of [[-14, 30], [-8, 38], [12, 34]]) { line(x, [rx, -34], [rx + 1, -34 - h * .3 + b * .3], '#6b8e23', 1.8); poly(x, [[rx - 2, -34 - h * .35], [rx + 3, -34 - h * .35], [rx + .5, -34 - h * .55]], '#8aab38'); }
    path(x, [[-20, 0], [-26, -16], [-18, -34], [0, -42], [20, -34], [28, -16], [20, 0]], lg(x, 0, -42, 0, 0, p.fur, shade(p.fur, -52)));
    path(x, [[-12, -4], [-16, -16], [0, -22], [14, -16], [10, -4]], 'rgba(220,255,200,.3)');
    for (const [dx, dy, r] of [[-12, -20, 4], [8, -28, 3.5], [6, -10, 3], [-4, -32, 2.5]]) ell(x, dx, dy, r, r * .85, p.dark);
    path(x, [[-6 + L, -64 + b], [-8 + L, -50 + b], [4 + L, -40 + b], [16 + L, -50 + b], [14 + L, -64 + b], [4 + L, -70 + b]], lg(x, -8, -70, 16, -40, shade(p.fur, 22), p.dark));
    ell(x, -.5 + L, -57 + b, 3.4, 3.4, p.eye); ell(x, 9 + L, -57 + b, 3.4, 3.4, p.eye); ell(x, 0 + L, -57 + b, 1.3, 1.9, '#000'); ell(x, 9.6 + L, -57 + b, 1.3, 1.9, '#000');
    path(x, [[-1 + L, -47 + b], [10 + L, -47 + b], [8 + L, -44 + b], [1 + L, -44 + b]], '#1e2a1e');
    limb(x, [[-14, -34], [-30 + L, -26], [-34 + L, -14]], p.fur, 8); limb(x, [[16, -34], [30 + L, -28 + b], [36 + L, -16 + b]], p.fur, 8);
    for (const [hx, hy] of [[-34 + L, -14], [36 + L, -16 + b]]) for (const c of [-3, 0, 3]) line(x, [hx + c, hy], [hx + c * 1.4, hy + 6], '#d6e0c0', 1.4);
    for (const c of [-10, 6]) line(x, [c, -4], [c, 0], p.dark, 4);
  }
  function drawDragon(x, p, f) {
    const b = [0, -2, 0, 2][f.leg | 0], L = (f.lunge | 0) * 6, G = ['#4aa05a', '#1f5a2e'], G2 = '#2f6b3a';
    path(x, [[-46, -30], [-80, -22], [-110, -34], [-96, -42], [-70, -36], [-44, -42]], lg(x, -110, -42, -44, -22, G[0], G[1]));
    poly(x, [[-30, -60], [-60, -108 + b], [-34, -92 + b], [-20, -112 + b], [-8, -88 + b], [8, -100 + b], [4, -60]], lg(x, -60, -112, 8, -60, '#2f7a42', '#143a20'));
    for (const lx of [-34, 26]) { limb(x, [[lx, -28], [lx - 3, -14], [lx + 3, -2]], G[1], 15); for (const c of [-5, 0, 5]) line(x, [lx + 3 + c, -2], [lx + 5 + c, 3], '#eee', 1.6); }
    path(x, [[-48, -40], [-40, -66], [-12, -78], [24, -74], [48, -56], [50, -36], [26, -22], [-10, -18], [-42, -24]], lg(x, 0, -78, 0, -18, G[0], G[1]));
    path(x, [[-40, -28], [0, -22], [44, -30], [30, -20], [-14, -18]], lg(x, 0, -30, 0, -18, '#e6efa0', '#a9b86a'));
    for (let i = 0; i < 7; i++) poly(x, [[-40 + i * 12, -72 + (i % 2) * -2], [-35 + i * 12, -82 - (i % 2) * 2], [-30 + i * 12, -72]], G2);
    x.save(); x.strokeStyle = 'rgba(0,0,0,.22)'; x.lineWidth = 1; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(-30 + i * 14, -50 + (i % 2) * 4, 5, 0, Math.PI); x.stroke(); } x.restore();
    const heads = [[34, -86, 0], [48, -108, -1], [58, -80, 1]];
    heads.forEach(([hx, hy, d], i) => {
      const nx = hx + L, ny = hy + b;
      limb(x, [[22, -64], [(22 + nx) / 2 - 6, (-64 + ny) / 2 - 8], [nx - 8, ny + 2]], lg(x, 22, -64, nx, ny, G[0], G[1]), 12);
      path(x, [[nx - 10, ny - 7], [nx + 6, ny - 11], [nx + 22, ny - 4], [nx + 25, ny + 3], [nx + 8, ny + 8], [nx - 8, ny + 5]], lg(x, nx - 10, ny - 11, nx + 25, ny + 8, '#58b868', G[1]));
      poly(x, [[nx - 6, ny - 8], [nx - 14, ny - 17], [nx - 2, ny - 10]], '#e6efa0'); poly(x, [[nx + 2, ny - 10], [nx - 2, ny - 20], [nx + 7, ny - 11]], '#e6efa0');
      ell(x, nx + 6, ny - 3, 2.4, 2, '#ff4a2a'); rect(x, nx + 6, ny - 4, 1.2, 2, '#200');
      line(x, [nx + 10, ny + 4], [nx + 24, ny + 3], '#200808', 1.3);
      if (f.lunge) { path(x, [[nx + 24, ny], [nx + 40, ny - 4], [nx + 50, ny + 2], [nx + 38, ny + 6]], lg(x, nx + 24, ny, nx + 50, ny, '#ffe26a', '#ff5a2a')); }
    });
  }
  const BEAST = { wolf: [drawWolf, 70, 130, 100, 90, 'wolf'], boar: [drawBoar, 70, 80, 110, 90, 'boar'], bear: [drawBear, 80, 100, 130, 110, 'bear'], bog: [drawBog, 50, 70, 80, 80, 'bog'], dragon: [drawDragon, 130, 130, 190, 150, 'wolf'] };
  function beast(kind, palName, pose) {
    const key = 'B' + kind + palName + (pose.leg | 0) + '_' + (pose.lunge | 0);
    return cached(key, () => {
      const d = BEAST[kind], OX = d[1] + 10, Wu = OX + d[2] + 20, OY = d[3] + 6, Hu = OY + 12;
      const u = BU[kind] || U, k = mk(Wu * u, Hu * u), x = k.getContext('2d'); x.scale(u, u); x.translate(OX, OY);
      d[0](x, PAL[palName] || PAL[kind] || PAL.wolf, pose);
      return { c: post(k, 9, OLC), ax: OX * u / SC, ay: OY * u / SC, sc: SC };
    });
  }

  /* ================= ФОНИ ================= */
  const hs = (i, sd) => { const x = Math.sin(i * 127.1 + sd * 311.7) * 43758.5453; return x - Math.floor(x); };
  const strip = (key, lw, h, q, fn) => cached(key, () => { const k = mk(lw * SC, h * SC), x = k.getContext('2d'); x.scale(SC, SC); fn(x, lw, h); return post(k, q, null); });
  function pineV(x, cx, by, h, c1) {
    rect(x, cx - 1.2, by - 6, 2.6, 6, '#4a3322');
    for (let t = 0; t < 4; t++) { const w = 15 - t * 3, y1 = by - 4 - h * t / 4.2, y0 = y1 - h * .42; poly(x, [[cx, y0], [cx + w / 2, y1], [cx - w / 2, y1]], lg(x, cx - w / 2, y0, cx + w / 2, y1, shade(c1, 22), shade(c1, -22))); }
  }
  function birchV(x, cx, by, h, leaf) {
    limb(x, [[cx, by], [cx + .6, by - h]], '#ece8dc', 2.4); for (let i = 3; i < h; i += 5) rect(x, cx - 1, by - i, 1.6, .9, '#222');
    for (const [dx, dy, r] of [[-4, -5, 5], [3, -7, 5.5], [0, -11, 5.8], [-5, -11, 4], [5, -12, 4]]) ell(x, cx + dx, by - h + dy, r, r * .85, lg(x, cx + dx - r, by - h + dy - r, cx + dx + r, by - h + dy + r, shade(leaf, 24), shade(leaf, -28)));
  }
  function oakV(x, cx, by, h, leaf) {
    path(x, [[cx - 2.4, by], [cx - 1.4, by - h * .6], [cx - 2.6, by - h], [cx + 2.8, by - h], [cx + 1.6, by - h * .6], [cx + 2.4, by]], lg(x, cx - 3, 0, cx + 3, 0, '#6a4a2a', '#3e2a16'));
    for (const [dx, dy, r] of [[-7, -3, 7], [7, -4, 7], [0, -9, 8.5], [-3, -1, 7.5], [4, -1, 7]]) ell(x, cx + dx, by - h + dy, r, r * .82, lg(x, cx + dx - r, by - h + dy - r, cx + dx + r, by - h + dy + r, shade(leaf, 26), shade(leaf, -34)));
    for (let i = 0; i < 6; i++) ell(x, cx - 8 + hs(i, cx) * 16, by - h - 6 + hs(i, 3) * 9, 1.3, 1, shade(leaf, 38));
  }
  function deadV(x, cx, by, h) {
    limb(x, [[cx, by], [cx + 1, by - h * .5], [cx - 1, by - h]], '#2a2218', 3.4);
    limb(x, [[cx + 1, by - h * .5], [cx + 7, by - h * .6], [cx + 10, by - h * .8]], '#2a2218', 2); limb(x, [[cx, by - h * .65], [cx - 6, by - h * .75], [cx - 8, by - h * .95]], '#2a2218', 1.8);
    limb(x, [[cx - 1, by - h * .9], [cx + 3, by - h * 1.05]], '#2a2218', 1.4);
  }
  function reedsV(x, cx, by) { for (let i = 0; i < 7; i++) { const hh = 9 + hs(i, cx) * 8; limb(x, [[cx + i * 1.6, by + 4], [cx + i * 1.6 + (i % 2 ? 1.2 : -1.2), by - hh]], '#5a7a3a', 1.1); ell(x, cx + i * 1.6 + (i % 2 ? 1.2 : -1.2), by - hh - 1.6, .9, 2.4, '#7a5a2a'); } }
  function kurganV(x, cx, by, r) { path(x, [[cx - r * 1.8, by], [cx - r * 1.3, by - r * .8], [cx, by - r * 1.15], [cx + r * 1.3, by - r * .8], [cx + r * 1.8, by]], lg(x, cx, by - r, cx, by, '#e2c882', '#a8884a')); for (let i = 0; i < 5; i++) line(x, [cx - r + i * r * .5, by - r * .5], [cx - r + i * r * .5 + 1, by - r * .75], '#8fa24a', .8); }
  function hutV(x, cx, by) {
    const w = 26, h = 15; rect(x, cx - w / 2, by - h, w, h, lg(x, 0, by - h, 0, by, '#9a7650', '#6e4e2e')); for (let i = 2; i < h; i += 3) rect(x, cx - w / 2, by - h + i, w, .8, 'rgba(0,0,0,.28)');
    poly(x, [[cx - w / 2 - 4, by - h + 1], [cx, by - h - 12], [cx + w / 2 + 4, by - h + 1]], lg(x, cx, by - h - 12, cx, by - h, '#e0bc62', '#a98238'));
    for (let i = 0; i < 6; i++) line(x, [cx - 11 + i * 4.4, by - h - 1], [cx - 11 + i * 4.4 - 3, by - h + 1], 'rgba(100,70,20,.55)', .9);
    path(x, [[cx - 8, by], [cx - 8, by - 8], [cx - 5, by - 10], [cx - 2, by - 8], [cx - 2, by]], '#3b2a1a'); rect(x, cx + 3, by - 11, 6, 5.5, '#f6dc8c'); rect(x, cx + 5.8, by - 11, .8, 5.5, '#6b4e30'); rect(x, cx + 3, by - 8.4, 6, .8, '#6b4e30');
  }
  function wallV(x, cx, by, h) {
    const w = 34; rect(x, cx - w / 2, by - h, w, h, lg(x, 0, by - h, 0, by, '#b69a74', '#7a6140'));
    for (let i = 0; i < w; i += 6) rect(x, cx - w / 2 + i, by - h - 3.5, 3.6, 3.6, '#b69a74');
    for (let j = 4; j < h; j += 5) { rect(x, cx - w / 2, by - h + j, w, .7, 'rgba(0,0,0,.3)'); for (let i = (j / 5 % 2) * 4; i < w; i += 8) rect(x, cx - w / 2 + i, by - h + j - 5, .7, 5, 'rgba(0,0,0,.2)'); }
    path(x, [[cx - 3.5, by], [cx - 3.5, by - 8], [cx, by - 11], [cx + 3.5, by - 8], [cx + 3.5, by]], '#3b2a1a');
  }
  function churchV(x, cx, by) {
    rect(x, cx - 8, by - 22, 16, 22, lg(x, cx - 8, 0, cx + 8, 0, '#fbf3df', '#cfc4a8')); rect(x, cx - 2.2, by - 15, 4.4, 8, '#6f98c8');
    path(x, [[cx - 7, by - 24], [cx - 7, by - 31], [cx - 3, by - 40], [cx, by - 46], [cx + 3, by - 40], [cx + 7, by - 31], [cx + 7, by - 24]], lg(x, cx - 7, by - 46, cx + 7, by - 24, '#f6d96a', '#a9822a'));
    rect(x, cx - .5, by - 54, 1, 9, '#f0cc55'); rect(x, cx - 3, by - 51.5, 6, 1, '#f0cc55');
  }
  function fgFor(B) { return B.obj; }
  function drawObj(x, B, kind, cx, by, a, b) {
    if (kind === 'pine') pineV(x, cx, by, 24 + a * 16, '#2f5a3f');
    else if (kind === 'birch') birchV(x, cx, by, 18 + a * 9, '#c8a43c');
    else if (kind === 'oak') { if (b > .72 && B.tree === 'oak' && !B.river) hutV(x, cx, by + 2); else oakV(x, cx, by, 11 + a * 7, '#4d8a3f'); }
    else if (kind === 'dead') { if (b > .6) reedsV(x, cx, by); else deadV(x, cx, by + 2, 24 + a * 12); }
    else if (kind === 'kurgan') kurganV(x, cx, by + 4, 8 + a * 8);
    else if (kind === 'hut') { if (b > .55) hutV(x, cx, by + 2); else oakV(x, cx, by, 12 + a * 7, '#4d8a3f'); }
    else if (kind === 'wall') wallV(x, cx, by + 4, 22 + a * 9);
  }
  let bgKey = '';
  function bgStrips(B, id) {
    const P = id + '_';
    return {
      sky: null,
      far: strip(P + 'far', 640, 90, 12, (x, W, H) => {
        const sd = hs(id.length, 5) * 6 + 1;
        if (B.peaks) { for (let i = 0; i < 9; i++) { const cx = i * 80 + hs(i, 3) * 30 - 10, h = 44 + hs(i, 4) * 34; for (const o of [-640, 0, 640]) { poly(x, [[cx + o - h * .95, H], [cx + o, H - h], [cx + o + h * .95, H]], lg(x, cx + o - h, H - h, cx + o + h, H, shade(B.far, 18), shade(B.far, -26))); poly(x, [[cx + o - h * .2, H - h * .8], [cx + o, H - h], [cx + o + h * .2, H - h * .8], [cx + o + h * .06, H - h * .7], [cx + o - h * .05, H - h * .78]], '#f4f7fb'); } } }
        else {
          x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= 160; i++) { const px = i * 4, y = H - 26 - Math.sin(px / 640 * 6.2832 * 2 + sd) * 9 - Math.sin(px / 640 * 6.2832 * 5 + sd * 2) * 4 - 6; x.lineTo(px, y); } x.lineTo(640, H); x.closePath(); x.fillStyle = lg(x, 0, H - 44, 0, H, shade(B.far, 16), shade(B.far, -14)); x.fill();
          if (B.obj === 'pine') for (let i = 0; i < 70; i++) { const px = i * 9.14, y = H - 31 - Math.sin(px / 640 * 6.2832 * 2 + sd) * 9 - Math.sin(px / 640 * 6.2832 * 5 + sd * 2) * 4; poly(x, [[px, y - 12], [px + 4, y + 2], [px - 4, y + 2]], shade(B.far, -18)); }
        }
        if (B.obj === 'wall') for (let i = 0; i < 6; i++) churchV(x, i * 107 + 40 + hs(i, 8) * 30, H - 10);
      }),
      mid: strip(P + 'mid', 640, 60, 12, (x, W, H) => {
        const n = B.obj === 'hut' ? 12 : 20, gap = W / n;
        for (let i = 0; i < n; i++) { const cx = i * gap + hs(i, 11) * gap * .6, a = hs(i, 12), b = hs(i, 13); for (const o of [-W, 0, W]) drawObj(x, B, B.obj, cx + o, 50, a, b); }
      }),
      ground: strip(P + 'gr', 320, 42, 12, (x, W, H) => {
        x.fillStyle = lg(x, 0, 0, 0, 12, shade(B.ground, 18), B.ground); x.fillRect(0, 0, W, 2); x.fillStyle = lg(x, 0, 2, 0, 12, B.ground, B.ground2); x.fillRect(0, 2, W, 10);
        x.fillStyle = lg(x, 0, 12, 0, 32, shade(B.path, 12), shade(B.path, -14)); x.fillRect(0, 12, W, 20); rect(x, 0, 12, W, .8, shade(B.path, -34)); rect(x, 0, 31.2, W, .8, shade(B.path, -38));
        for (let i = 0; i < 26; i++) { const px = i * 12.3 + hs(i, 1) * 4, py = 14 + hs(i, 2) * 15; ell(x, px, py, 1.6 + hs(i, 3) * 2, .7, shade(B.path, -24)); ell(x, px + 4, py + 1.2, 1.2, .5, shade(B.path, 20)); }
        x.fillStyle = lg(x, 0, 32, 0, 42, B.ground2, shade(B.ground2, -18)); x.fillRect(0, 32, W, 10);
        for (let i = 0; i < 12; i++) ell(x, i * 27 + hs(i, 6) * 10, 36 + hs(i, 7) * 4, 5 + hs(i, 9) * 4, 1, shade(B.ground2, 10));
      }),
      grass: strip(P + 'gf', 400, 16, 10, (x, W, H) => { for (let i = 0; i < 70; i++) { const px = i * 5.7 + hs(i, 4) * 3, hh = 4 + hs(i, 5) * 6, c = hs(i, 6) > .5 ? shade(B.ground, 28) : shade(B.ground, -4); limb(x, [[px, H], [px + (hs(i, 7) - .5) * 3, H - hh]], c, 1.2); } })
    };
  }
  const hex2 = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, t) => { const p = hex2(a), q = hex2(b); return 'rgb(' + p.map((v, i) => Math.round(v + (q[i] - v) * t)).join(',') + ')'; };
  function bands(g, x0, y0, w, h, c0, c1, n) { for (let i = 0; i < n; i++) { g.fillStyle = mix(c0, c1, i / (n - 1)); const ya = y0 + h * i / n, yb = y0 + h * (i + 1) / n; g.fillRect(x0, ya, w, yb - ya + .3); } }
  function cloudSpr(i) { return cached('cloud' + i, () => { const k = mk(70 * SC, 26 * SC), x = k.getContext('2d'); x.scale(SC, SC); const P = [[[12, 17, 8, 6], [26, 12, 9, 9], [41, 14, 9, 8], [54, 18, 7, 5], [34, 18, 12, 6]], [[10, 18, 7, 5], [22, 13, 8, 8], [38, 11, 10, 10], [52, 16, 8, 7], [30, 19, 13, 5]], [[14, 16, 9, 7], [30, 14, 8, 8], [44, 17, 9, 6], [24, 19, 12, 5]]][i % 3]; for (const [cx, cy, rx, ry] of P) ell(x, cx, cy, rx, ry, '#ffffff'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = lg(x, 0, 6, 0, 24, 'rgba(255,255,255,0)', 'rgba(150,170,200,.75)'); x.fillRect(0, 0, 70, 26); x.globalCompositeOperation = 'destination-out'; x.fillRect(0, 22.5, 70, 8); return post(k, 8, null); }); }
  function sunSpr(day) { return cached('sun' + day, () => { const k = mk(44 * SC, 44 * SC), x = k.getContext('2d'); x.scale(SC, SC); ell(x, 22, 22, 20, 20, day ? 'rgba(255,248,200,.35)' : 'rgba(220,240,230,.18)'); ell(x, 22, 22, 11, 11, day ? lg(x, 12, 12, 32, 32, '#fffbe0', '#ffd96a') : lg(x, 12, 12, 32, 32, '#f4f8f4', '#b8c8c0')); return post(k, 8, null); }); }
  function drawBg(g, B, cam, t) {
    const id = B.sky[0] + B.far, S = bgStrips(B, id), q = v => v / SC;
    const blit = (c, x, y, a) => { if (a != null) g.globalAlpha = a; g.drawImage(c, x, y, q(c.width), q(c.height)); if (a != null) g.globalAlpha = 1; };
    const tile = (c, par, y, ext) => { const lw = q(c.width), off = ((cam * par) % lw + lw) % lw; for (let x = -off; x < 330; x += lw) blit(c, x, y); };
    bands(g, 0, 0, 320, 140, B.sky[0], B.sky[1], 18);
    const sx = 236 - Math.round(cam * .01) % 400; blit(sunSpr(!B.dark), sx - 22, 2, .9);
    for (let i = 0; i < 4; i++) { const c = cloudSpr(i % 3), lw = 420, px = (((i * 110 - (cam * .03 + t * 6) * (1 + i % 2 * .4)) % lw) + lw) % lw - 60; blit(c, px, 8 + (i * 17) % 34, .62); }
    tile(S.far, B.peaks ? .06 : .08, 144 - q(S.far.height) + 0);
    if (B.river) { g.fillStyle = '#4a8ac8'; g.fillRect(0, 110, 320, 18); g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 14; i++) { const wx = (((i * 47 - cam * .12 - t * 8) % 340) + 340) % 340; g.fillRect(wx, 112 + (i * 5) % 14, 6, .8); } }
    g.fillStyle = B.mid; g.fillRect(0, 124, 320, 20);
    tile(S.mid, .35, 134 - 50);
    if (B.fog) { g.fillStyle = 'rgba(200,225,210,.28)'; g.fillRect(0, 118, 320, 32); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(210,230,215,.25)'; g.fillRect((((i * 90 - (cam * .2 + t * 5)) % 400) + 400) % 400 - 60, 128 + i * 4, 60, 4); } }
    tile(S.ground, 1, 138);
    tile(S.grass, 1.15, 166);
    if (B.dark) { g.fillStyle = 'rgba(8,14,20,' + B.dark + ')'; g.fillRect(0, 0, 320, 180); }
  }
  const logical = (key, W, H, OX, OY, q, fn) => cached(key, () => { const k = mk(W * SC, H * SC), x = k.getContext('2d'); x.scale(SC, SC); x.translate(OX, OY); fn(x); return { c: post(k, q, OLC), ax: OX, ay: OY, sc: SC }; });
  function chestSprite(tier, open) {
    return logical('C' + tier + open, 30, 30, 15, 27, 16, x => {
      const body = ['#7a4a22', '#6d5a46', '#a8841f'][tier], lid = ['#8d5a2b', '#85715c', '#e0b93b'][tier], band = ['#3f2a1a', '#a7aeb7', '#fff0a0'][tier];
      path(x, [[-8, 0], [-8.4, -10], [8.4, -10], [8, 0]], lg(x, -8, -10, 8, 0, shade(body, 24), shade(body, -34)));
      for (let i = 0; i < 3; i++) line(x, [-7, -7.5 + i * 3], [7, -7.5 + i * 3], 'rgba(0,0,0,.22)', .6);
      if (open) {
        ell(x, 0, -12, 7, 3, lg(x, 0, -16, 0, -8, '#fff8d0', '#ffd24a'));
        path(x, [[-8.4, -10], [-9, -17], [-6, -22], [6, -22], [9, -17], [8.4, -10], [6, -12], [-6, -12]], lg(x, 0, -22, 0, -10, shade(lid, 28), shade(lid, -26)));
        for (let i = 0; i < 4; i++) line(x, [-3 + i * 2, -14], [-2.4 + i * 2, -18], 'rgba(255,240,150,.8)', .7);
      } else path(x, [[-8.6, -10], [-8.6, -15], [-5, -19.5], [5, -19.5], [8.6, -15], [8.6, -10]], lg(x, 0, -19.5, 0, -10, shade(lid, 30), shade(lid, -28)));
      rect(x, -8, -10, 2.2, 10, band); rect(x, 5.8, -10, 2.2, 10, band); if (!open) { rect(x, -8.6, -16, 2.4, 6, band); rect(x, 6.2, -16, 2.4, 6, band); }
      path(x, [[-2, -9], [2, -9], [2, -4.5], [0, -3], [-2, -4.5]], lg(x, -2, -9, 2, -3, '#ffe27a', '#a9822a')); ell(x, 0, -6.4, .7, .7, '#3a2a10');
    });
  }
  function propSprite(kind) {
    return logical('P' + kind, 44, 50, 22, 46, 14, x => {
      if (kind === 'idol') {
        path(x, [[-5, 0], [-4.4, -22], [-6, -28], [-4, -34], [4, -34], [6, -28], [4.4, -22], [5, 0]], lg(x, -6, 0, 6, 0, '#9a7448', '#5e4222'));
        path(x, [[-5, -34], [-7, -40], [0, -44], [7, -40], [5, -34]], lg(x, -7, -44, 7, -34, '#b0884e', '#6e4e28'));
        ell(x, -2.3, -30, 1.2, 1.4, '#f0e2a8'); ell(x, 2.3, -30, 1.2, 1.4, '#f0e2a8'); line(x, [-2, -26], [2, -26], '#3f2a1a', .9);
        rect(x, -5, -20, 10, 1.2, '#b8321f'); rect(x, -5, -13, 10, 1.2, '#b8321f'); ell(x, 0, -17, 1.6, 1.6, '#e8c050');
        poly(x, [[-9, 0], [-7, -4], [7, -4], [9, 0]], lg(x, 0, -4, 0, 0, '#8a8a8a', '#505050')); ell(x, -9, -1.5, 3, 1.6, '#e8a03a'); ell(x, 9, -1.5, 3, 1.6, '#e8a03a'); ell(x, -9, -3.6, 1.2, 2, '#ffd070'); ell(x, 9, -3.6, 1.2, 2, '#ffd070');
      } else if (kind === 'cart') {
        path(x, [[-17, -8], [-18, -17], [18, -17], [17, -8]], lg(x, 0, -17, 0, -8, '#a8733a', '#6b4526'));
        for (let i = 0; i < 4; i++) line(x, [-16, -15 + i * 2], [16, -15 + i * 2], 'rgba(0,0,0,.2)', .5);
        path(x, [[-14, -17], [-12, -27], [0, -30], [12, -27], [14, -17]], lg(x, 0, -30, 0, -17, '#efe2b8', '#bba878')); for (let i = -2; i <= 2; i++) line(x, [i * 5, -29], [i * 5 + 1, -17], 'rgba(120,90,50,.5)', .6);
        rect(x, -14, -20, 28, 2.4, '#b8321f'); line(x, [17, -10], [28, -6], '#5e3a1a', 2);
        for (const wx of [-10, 10]) { ell(x, wx, -5, 6, 6, lg(x, wx - 6, -11, wx + 6, 1, '#6a4a2a', '#2e2010')); ell(x, wx, -5, 4, 4, '#4a3320'); ell(x, wx, -5, 1.4, 1.4, '#d4b27a'); for (let a = 0; a < 4; a++) line(x, [wx, -5], [wx + Math.cos(a * .785) * 4.5, -5 + Math.sin(a * .785) * 4.5], '#c9a06a', .7), line(x, [wx, -5], [wx - Math.cos(a * .785) * 4.5, -5 - Math.sin(a * .785) * 4.5], '#c9a06a', .7); }
      } else if (kind === 'well') {
        path(x, [[-11, 0], [-11, -11], [11, -11], [11, 0]], lg(x, -11, -11, 11, 0, '#aaa69e', '#6b6860'));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) rect(x, -11 + c * 5.6 + (r % 2) * 2.8, -11 + r * 3.6, 5.2, 3.2, 'rgba(0,0,0,.14)');
        ell(x, 0, -11, 11, 3, '#3a6ea8'); ell(x, -2, -11.4, 4, 1, '#7fb4e8');
        rect(x, -11, -27, 2.4, 17, '#6a4a2a'); rect(x, 8.6, -27, 2.4, 17, '#6a4a2a');
        path(x, [[-14, -27], [0, -34], [14, -27], [12, -25], [0, -30], [-12, -25]], lg(x, 0, -34, 0, -25, '#9a6a38', '#5e3a1a')); line(x, [0, -29], [0, -19], '#888', .8); rect(x, -2.6, -19, 5.2, 4.4, lg(x, -3, -19, 3, -14, '#8a5a30', '#4e3016'));
      } else if (kind === 'sign') {
        path(x, [[-1.8, 0], [-1.4, -36], [1.8, -36], [2, 0]], lg(x, -2, 0, 2, 0, '#8a5e34', '#4e3016'));
        path(x, [[2, -34], [15, -34], [18, -30.5], [15, -27], [2, -27]], lg(x, 0, -34, 0, -27, '#c08848', '#7a4e24')); line(x, [5, -30.5], [14, -30.5], '#3f2a1a', 1);
        path(x, [[-2, -24], [-15, -24], [-18, -20.5], [-15, -17], [-2, -17]], lg(x, 0, -24, 0, -17, '#c08848', '#7a4e24')); line(x, [-5, -20.5], [-14, -20.5], '#3f2a1a', 1);
        ell(x, 0, 0, 5, 1.6, 'rgba(60,40,20,.5)');
      }
    });
  }
  return { setScale, bands, cloudSpr, drawBg, chestSprite, propSprite, mk, post, shade, lg, path, poly, ell, line, limb, rect, cache: cached, flashOf, humanoid, beast, PAL, on: false };
})();
