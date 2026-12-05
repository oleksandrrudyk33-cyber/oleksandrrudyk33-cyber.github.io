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
      path(x, [[hx - 10, hy - 2], [hx + 12, hy - 2], [hx + 12, hy + 2], [hx - 10, hy + 2]], '#2e2218');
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
  return { setScale, mk, post, shade, lg, path, poly, ell, line, limb, rect, cache: cached, flashOf, humanoid, beast, PAL, on: false };
})();
