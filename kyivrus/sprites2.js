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
  let GRAIN = null;
  function grainPat(x) {   // дрібне зерно: фактура тканини, шкіри, дерева, каменю
    if (!GRAIN) { const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'), d = g.createImageData(96, 96); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() < .5 ? 0 : 255, a = Math.random() * 26; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = a; } g.putImageData(d, 0, 0); GRAIN = c; }
    return x.createPattern(GRAIN, 'repeat');
  }
  const REAL = typeof location === 'undefined' || !/pix=1/.test(location.search);   // реалістичний рендер (без постеризації)
  function post(k, q, outline) {
    if (REAL) {   // згладжені краї, без обмеженої палітри; замість жорсткого контуру — м'яка контактна тінь по краю
      const x0 = k.getContext('2d'); x0.setTransform(1, 0, 0, 1, 0, 0);
      x0.globalCompositeOperation = 'source-atop';
      if (outline) { const gr = x0.createLinearGradient(0, 0, k.width * .55, k.height); gr.addColorStop(0, 'rgba(255,240,205,.16)'); gr.addColorStop(.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(8,6,24,.24)'); x0.fillStyle = gr; x0.fillRect(0, 0, k.width, k.height); }
      x0.fillStyle = grainPat(x0); x0.globalAlpha = outline ? .55 : .4; x0.fillRect(0, 0, k.width, k.height); x0.globalAlpha = 1; x0.globalCompositeOperation = 'source-over';
      if (!outline) return k;
      const x = k.getContext('2d'), o = mk(k.width, k.height), g = o.getContext('2d'), b = Math.max(1, k.width / 200);
      g.shadowColor = 'rgba(14,8,12,.9)'; g.shadowBlur = b * 1.6; g.drawImage(k, 0, 0);
      g.shadowBlur = b * .6; g.drawImage(k, 0, 0); g.shadowColor = 'transparent'; g.drawImage(k, 0, 0);
      x.clearRect(0, 0, k.width, k.height); x.drawImage(o, 0, 0); return k;
    }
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
    } else if (type === 'trident') {
      rect(x, -1.5, -62, 3, 76, lg(x, -1.5, 0, 1.5, 0, WOOD[0], WOOD[1])); line(x, [0, -62], [0, 12], 'rgba(255,230,190,.18)', .5);
      path(x, [[-1.6, -62], [-1.6, -66], [-7.5, -70], [-8, -86], [-5.8, -86], [-5.2, -74], [-1.6, -72], [-1.6, -90], [0, -98], [1.6, -90], [1.6, -72], [5.2, -74], [5.8, -86], [8, -86], [7.5, -70], [1.6, -66], [1.6, -62]], lg(x, -8, 0, 8, 0, m[0], m[1]));
      line(x, [0, -72], [0, -94], 'rgba(255,255,255,.7)', .6); rect(x, -3, -62.5, 6, 3, lg(x, -3, 0, 3, 0, GOLD[0], GOLD[1])); poly(x, [[-2.2, -58], [2.2, -58], [4, -50], [0, -53], [-4, -50]], '#9c2a22');
    } else if (type === 'warpick') {
      rect(x, -1.8, -44, 3.6, 58, lg(x, -1.8, 0, 1.8, 0, WOOD[0], WOOD[1]));
      path(x, [[-2, -46], [-2, -41], [12, -36], [19, -26], [15, -35], [6, -45]], lg(x, 0, -46, 19, -26, m[0], m[1])); path(x, [[2, -46], [2, -41], [6, -41], [6, -47]], lg(x, 2, -47, 6, -41, shade(m[0], -10), m[1]));
      path(x, [[-6, -47], [-7, -41], [-2, -41], [-2, -46]], lg(x, -7, -47, -2, -41, m[0], m[1])); line(x, [3, -43], [15, -31], 'rgba(255,255,255,.55)', .6); line(x, [0, -44], [0, 12], 'rgba(255,230,190,.15)', .5);
    } else if (type === 'javelin') {
      rect(x, -1.2, -52, 2.4, 66, lg(x, -1.2, 0, 1.2, 0, WOOD[0], WOOD[1]));
      path(x, [[-1.4, -52], [-3.4, -58], [0, -74], [3.4, -58], [1.4, -52]], lg(x, -3, 0, 3, 0, m[0], m[1])); line(x, [0, -54], [0, -70], 'rgba(255,255,255,.7)', .6);
      line(x, [-1.2, -46], [1.2, -46], '#7a3a20', 1.4); line(x, [-1.2, -42], [1.2, -42], '#7a3a20', 1.4); poly(x, [[-1.2, 10], [-4, 16], [0, 13], [4, 16], [1.2, 10]], '#d8d0b8');
    } else if (type === 'axe') {
      rect(x, -2, -50, 4, 58, WOOD[0]); rect(x, 0.5, -50, 1.5, 58, WOOD[1]);
      path(x, [[2, -48], [14, -52], [20, -42], [14, -32], [2, -34]], lg(x, 2, -52, 20, -32, m[0], m[1]));
      line(x, [4, -46], [16, -46], '#ffffff', .9);
    } else if (type === 'dagger') {
      path(x, [[-2.4, -3], [-2, -16], [0, -25], [2, -16], [2.4, -3]], lg(x, -2, 0, 2, 0, m[0], m[1])); line(x, [0, -5], [0, -22], 'rgba(255,255,255,.8)', .7);
      rect(x, -5, -4, 10, 2, lg(x, 0, -4, 0, -2, '#d9b04a', '#8a6a22')); rect(x, -1.6, -2, 3.2, 8, '#5a3418'); ell(x, 0, 8, 2, 2, '#d9b04a');
    } else if (type === 'handaxe') {
      rect(x, -1.5, -28, 3, 36, WOOD[0]); path(x, [[1.5, -27], [10, -30], [13, -22], [10, -14], [1.5, -17]], lg(x, 1, -30, 13, -14, m[0], m[1])); line(x, [3, -25], [10, -25], '#fff', .7);
    } else if (type === 'shortsword') {
      path(x, [[-3, -4], [-2.6, -26], [0, -36], [2.6, -26], [3, -4]], lg(x, -3, 0, 3, 0, m[0], m[1])); line(x, [0, -6], [0, -32], 'rgba(255,255,255,.85)', .9);
      rect(x, -7, -4.5, 14, 2.4, lg(x, 0, -5, 0, -2, '#d9b04a', '#8a6a22')); rect(x, -1.8, -2, 3.6, 9, '#5a3418'); ell(x, 0, 9, 2.6, 2.6, '#d9b04a');
    } else if (type === 'hoe') {
      rect(x, -1.6, -56, 3.2, 66, lg(x, -2, 0, 2, 0, WOOD[0], WOOD[1])); path(x, [[0, -56], [14, -52], [15, -42], [9, -44], [3, -49]], lg(x, 0, -56, 15, -42, m[0], m[1])); line(x, [3, -53], [13, -50], '#fff', .6);
    } else if (type === 'scythe') {
      rect(x, -1.5, -70, 3, 82, lg(x, -2, 0, 2, 0, WOOD[0], WOOD[1])); x.beginPath(); x.moveTo(0, -70); x.bezierCurveTo(14, -80, 32, -72, 40, -56); x.bezierCurveTo(30, -66, 14, -70, 0, -66); x.closePath(); x.fillStyle = lg(x, 0, -80, 40, -56, m[0], m[1]); x.fill(); line(x, [4, -70], [30, -68], '#fff', .6);
      rect(x, -4, -34, 8, 2.4, WOOD[1]); rect(x, -4, -20, 8, 2.4, WOOD[1]);
    } else if (type === 'pitchfork') {
      rect(x, -1.6, -62, 3.2, 74, lg(x, -2, 0, 2, 0, WOOD[0], WOOD[1])); line(x, [-6, -66], [6, -66], m[1], 2.2); for (const dx of [-6, 0, 6]) poly(x, [[dx - 1.2, -64], [dx + 1.2, -64], [dx, -80]], lg(x, dx, -80, dx, -64, m[0], m[1]));
    } else if (type === 'flail') {
      rect(x, -2, -24, 4, 32, lg(x, -2, 0, 2, 0, WOOD[0], WOOD[1])); for (let i = 0; i < 4; i++) ell(x, 3 + i * 2.6, -30 - i * 2.2, 1.4, 1.1, m[1]); ell(x, 14, -40, 5, 5, lg(x, 10, -44, 18, -36, m[0], m[1])); for (let a = 0; a < 6; a++) poly(x, [[14 + Math.cos(a * 1.05) * 4, -40 + Math.sin(a * 1.05) * 4], [14 + Math.cos(a * 1.05) * 8, -40 + Math.sin(a * 1.05) * 8], [14 + Math.cos(a * 1.05 + .4) * 4, -40 + Math.sin(a * 1.05 + .4) * 4]], m[1]);
    } else if (type === 'claymore' || type === 'greatsword') {
      const L2 = 74; path(x, [[-4.4, -8], [-4, -L2 * .5], [-1.4, -L2 + 8], [0, -L2 - 4], [1.4, -L2 + 8], [4, -L2 * .5], [4.4, -8]], lg(x, -4, 0, 4, 0, m[0], m[1])); line(x, [0, -10], [0, -L2 + 4], 'rgba(255,255,255,.9)', 1.2);
      path(x, [[-12, -7], [-12, -3], [12, -3], [12, -7], [5, -9], [-5, -9]], lg(x, 0, -9, 0, -3, '#d9b04a', '#8a6a22')); ell(x, -12, -5, 2.4, 2.4, '#c9a043'); ell(x, 12, -5, 2.4, 2.4, '#c9a043'); rect(x, -2.4, -3, 4.8, 15, '#5a3418'); ell(x, 0, 14, 3.6, 3.6, '#d9b04a');
    } else if (type === 'halberd') {
      rect(x, -1.8, -76, 3.6, 92, lg(x, -2, 0, 2, 0, WOOD[0], WOOD[1])); poly(x, [[-3.4, -76], [0, -96], [3.4, -76]], lg(x, 0, -96, 0, -76, m[0], m[1])); path(x, [[1.5, -76], [16, -80], [20, -66], [16, -56], [1.5, -62]], lg(x, 1, -80, 20, -56, m[0], m[1])); poly(x, [[-1.5, -72], [-11, -70], [-1.5, -65]], m[1]); line(x, [4, -74], [15, -68], '#fff', .7);
    } else if (type === 'hammer') {
      rect(x, -2, -52, 4, 62, lg(x, -2, 0, 2, 0, WOOD[0], WOOD[1])); path(x, [[-11, -62], [11, -62], [12, -50], [-12, -50]], lg(x, -11, -62, 11, -50, m[0], m[1])); rect(x, -11, -62, 22, 2, 'rgba(255,255,255,.4)'); poly(x, [[11, -60], [18, -56], [11, -52]], m[1]);
    } else if (type === 'axe2') {
      rect(x, -2, -60, 4, 72, lg(x, -2, 0, 2, 0, WOOD[0], WOOD[1])); for (const sd of [1, -1]) { path(x, [[sd * 2, -58], [sd * 16, -66], [sd * 21, -52], [sd * 16, -38], [sd * 2, -46]], lg(x, 0, -66, sd * 21, -38, m[0], m[1])); } line(x, [4, -56], [16, -52], '#fff', .7); poly(x, [[-2, -60], [0, -70], [2, -60]], m[1]);
    } else if (type === 'crossbow') {
      rect(x, -2, -32, 4, 38, lg(x, -2, 0, 2, 0, WOOD[0], WOOD[1])); x.beginPath(); x.moveTo(-14, -28); x.quadraticCurveTo(0, -38, 14, -28); x.strokeStyle = m[1]; x.lineWidth = 3; x.lineCap = 'round'; x.stroke(); line(x, [-14, -28], [0, -22], 'rgba(235,235,225,.9)', .7); line(x, [14, -28], [0, -22], 'rgba(235,235,225,.9)', .7); if (BOWP >= 0) { line(x, [0, -22], [0, -40], '#cfd2d8', 1.1); poly(x, [[-1.8, -38], [1.8, -38], [0, -46]], '#e8edf2'); }
    } else if (type === 'bow') {
      limb(x, [[2, 8], [10, -10], [2, -28]], lg(x, 0, -28, 10, 8, WOOD[0], WOOD[1]), 2.4);
      const pl = BOWP > 0 ? BOWP : 0, nx = 2 - 18 * pl;
      line(x, [2, -28], [nx, -10], 'rgba(235,235,225,.9)', .6); line(x, [nx, -10], [2, 8], 'rgba(235,235,225,.9)', .6);
      if (BOWP >= 0) { line(x, [nx, -10], [nx + 26, -10], '#cfd2d8', .9); poly(x, [[nx + 26, -12], [nx + 32, -10], [nx + 26, -8]], '#e8edf2'); line(x, [nx, -10], [nx - 3, -12], '#c9362a', .8); line(x, [nx, -10], [nx - 3, -8], '#c9362a', .8); }
    } else if (type === 'spear') {
      rect(x, -1.5, -66, 3, 80, lg(x, -1.5, 0, 1.5, 0, WOOD[0], WOOD[1])); line(x, [0, -66], [0, 12], 'rgba(255,230,190,.18)', .5);
      path(x, [[-1.8, -66], [-5.2, -74], [-4, -83], [0, -96], [4, -83], [5.2, -74], [1.8, -66]], lg(x, -5, 0, 5, 0, m[0], m[1])); line(x, [0, -68], [0, -93], 'rgba(255,255,255,.7)', .6); line(x, [-.2, -68], [-.2, -93], 'rgba(40,50,70,.45)', .5);
      path(x, [[-2.4, -66.5], [2.4, -66.5], [2.1, -61], [-2.1, -61]], lg(x, -2, 0, 2, 0, shade(m[0], -20), shade(m[1], -10)));
      poly(x, [[-2.2, -60], [2.2, -60], [4.4, -50], [0, -53], [-4.4, -50]], '#9c2a22');
    } else if (type === 'mace') {
      rect(x, -2, -38, 4, 46, WOOD[0]); rect(x, .5, -38, 1.5, 46, WOOD[1]);
      ell(x, 0, -44, 8, 9, lg(x, -8, -52, 8, -36, m[0], m[1]));
      for (let a = 0; a < 6; a++) { const r = a * 1.047; poly(x, [[Math.cos(r) * 7 - 2, -44 + Math.sin(r) * 8 - 2], [Math.cos(r) * 12, -44 + Math.sin(r) * 13], [Math.cos(r) * 7 + 2, -44 + Math.sin(r) * 8 + 2]], m[1]); }
    } else if (type === 'sword' || type === 'saber' || type === 'royal') {
      const len = type === 'royal' ? 62 : 56, cv = type === 'saber' ? 8 : 0, gold = type === 'royal';
      // клинок: двосічний, з долом; шабля — легко вигнута
      x.beginPath(); x.moveTo(-2.7, -7); x.lineTo(-2.5 + cv * .25, -len * .5); x.quadraticCurveTo(-1.6 + cv * .75, -len + 7, cv + .4, -len - 1); x.quadraticCurveTo(2 + cv * .9, -len + 8, 2.7 + cv * .25, -len * .5); x.lineTo(2.7, -7); x.closePath();
      x.fillStyle = lg(x, -2.7, 0, 2.7, 0, m[0], m[1]); x.fill();
      x.strokeStyle = 'rgba(50,60,78,.5)'; x.lineWidth = .9; x.beginPath(); x.moveTo(-.5, -9); x.quadraticCurveTo(-.2 + cv * .5, -len * .5, cv * .8, -len + 8); x.stroke();
      x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = .5; x.beginPath(); x.moveTo(1.6, -9); x.quadraticCurveTo(1.7 + cv * .55, -len * .55, 1.4 + cv * .8, -len + 9); x.stroke();
      path(x, [[-8.5, -6.8], [-8.5, -4.6], [-2.5, -4], [2.5, -4], [8.5, -4.6], [8.5, -6.8], [2.5, -7.6], [-2.5, -7.6]], gold ? lg(x, 0, -7, 0, -4, GOLD[0], GOLD[1]) : lg(x, 0, -7.6, 0, -4, '#cfd5dc', '#6d7580'));
      rect(x, -1.7, -4, 3.4, 10, lg(x, -1.7, 0, 1.7, 0, '#6a4a2a', '#2e1c0c'));
      for (let k = 0; k < 4; k++) line(x, [-1.7, -3 + k * 2.4], [1.7, -1.8 + k * 2.4], 'rgba(20,10,4,.55)', .6);
      ell(x, 0, 7.6, 2.5, 2.2, gold ? '#f6d96a' : lg(x, -2, 6, 2, 9, '#d7dce2', '#6d7580'));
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

  let BOWP = 0;   // натяг тятиви: 0..1, -1 = вистрілено
  function humanoid(look, pose) {
    const key = 'H' + JSON.stringify(look) + JSON.stringify(pose);
    return cached(key, () => {
      const OX = 90, OY = 175, Wu = 290, Hu = 290, HU = .9;
      const k = mk(Wu * U * HU, Hu * U * HU), x = k.getContext('2d'); x.scale(U * HU, U * HU); x.translate(OX, OY);
      const walk = pose.walk | 0, atkT = pose.atk;
      let bob = 0, swing = 0, lift = 0;
      if (pose.moving) { swing = [10, 0, -10, 0][walk]; bob = [0, -2, 0, -2][walk]; lift = walk === 1 ? 1 : walk === 3 ? -1 : 0; }
      else if (pose.idle) bob = [0, -.7, -1.5, -.7][pose.idle & 3];
      let lean = 0, armA = 125, wpA = 35;
      if (pose.moving && look.claws) lean = [2.5, 3.5, 2.5, 3.5][walk];
      if (pose.moving && look.gait) { const G = look.gait; if (G === 'heavy') lean = -1.2; else if (G === 'sneak') lean = [4, 5, 4, 5][walk]; else if (G === 'stride') lean = [1.5, 0, 1.5, 0][walk]; }
      if (!pose.moving && pose.idle && atkT == null) armA += [0, 2, 4, 2][pose.idle & 3];
      if (atkT != null) {
        const wt = look.wType, grp = /^(spear|trident|javelin|pitchfork|halberd)$/.test(wt) ? 1 : /^(club|mace|hammer|warpick|axe|handaxe|flail|hoe|greatsword|claymore|scythe)$/.test(wt) ? 2 : /^(dagger|shortsword)$/.test(wt) ? 3 : 0;
        const K = look.gait === 'sneak' && grp !== 1 ? [[0, 125, 35, 0], [.25, 95, 0, 2], [.5, 70, 95, 7], [.75, 100, 60, 3], [1, 125, 35, 0]] : look.claws ? [[0, 125, 35, 0], [.3, 70, 20, -1.5], [.55, 62, 70, 7.5], [.8, 90, 50, 3.5], [1, 125, 35, 0]] : grp === 1 ? [[0, 125, 35, 0], [.3, 100, 62, -2], [.55, 78, 88, 5.5], [.8, 98, 72, 2.5], [1, 125, 35, 0]]
          : grp === 2 ? [[0, 125, 35, 0], [.35, 32, -78, -3.8], [.55, 108, 118, 6.5], [.8, 116, 78, 3], [1, 125, 35, 0]]
          : grp === 3 ? [[0, 125, 35, 0], [.18, 72, -8, -1.2], [.36, 104, 102, 3.2], [.58, 72, -8, -1.2], [.78, 100, 98, 2.8], [1, 125, 35, 0]]
          : [[0, 125, 35, 0], [.3, 40, -45, -2.5], [.55, 100, 108, 5], [.8, 115, 70, 2.5], [1, 125, 35, 0]];
        for (let i = 0; i < K.length - 1; i++) if (atkT >= K[i][0] && atkT <= K[i + 1][0]) {
          const u = (atkT - K[i][0]) / (K[i + 1][0] - K[i][0]);
          armA = K[i][1] + (K[i + 1][1] - K[i][1]) * u; wpA = K[i][2] + (K[i + 1][2] - K[i][2]) * u; lean = K[i][3] + (K[i + 1][3] - K[i][3]) * u; break;
        }
      }
      if (pose.block) { armA = 68; wpA = -18; lean = -1.8; } else if (pose.dodge) { armA = 112; wpA = 50; lean = -4; }
      const rg = look.wType === 'bow' || look.wType === 'crossbow';
      BOWP = -1;
      if (rg && atkT != null) {
        const ap = atkT < .2 ? atkT / .2 : atkT > .85 ? 1 - (atkT - .85) / .15 : 1;
        armA = 125 + (82 - 125) * ap; wpA = 35 + ((look.wType === 'bow' ? 0 : 90) - 35) * ap;
        lean = atkT >= .55 && atkT < .75 ? -1.8 : 0; BOWP = atkT < .55 ? Math.min(1, atkT / .4) : -1;
      }
      const sk = look.skin || '#e3b48e', skd = shade(sk, -34), hair = look.hair || '#6b4423';
      const B = BODYP[look.body || 'shirt'] || BODYP.shirt, acc = look.acc || {};
      const mainC = look.bodyMain || B.a;
      // тінь не малюємо (гра малює свою)
      // ===== реалістичні пропорції: ≈7 голів, довгі ноги, вузькі плечі =====
      const HIP = -58, SHY = -98, FY = (y) => 1.3 * y - 13.1;
      // плащ
      const clk = look.cloak || B.cloak; if (clk) { x.save(); x.translate(0, -13.1); x.scale(1.06, 1.3); path(x, [[-8 + lean, -62 + bob], [-22 + lean, -52 + bob], [-30, -26], [-34, -4], [-22, -9], [-14, -2], [-8, -12], [-2, -36]], lg(x, -34, -62, 0, -2, clk, shade(clk, -60))); x.restore(); }
      // ноги: стегно + гомілка з коліном
      const bp = BOOTP[look.boots || 'lapti'] || BOOTP.lapti, pants = look.pants || B.pants;
      const leg = (hx, fx, fy, back) => {
        const pc = back ? shade(pants, -30) : pants, hy = HIP + bob * .6, ay = fy - bp.h, mx = (hx + fx) / 2 + 4.5, my = (hy + ay) / 2 + 1;
        limb(x, [[hx, hy], [mx, my]], lg(x, hx, hy, mx, my, shade(pc, 8), shade(pc, -14)), 13.5);
        limb(x, [[mx, my], [fx, ay]], lg(x, mx, my, fx, ay, pc, shade(pc, -22)), 9.4);
        ell(x, mx, my, 4.6, 4.8, shade(pc, -4));
        const bc = back ? [shade(bp.a, -28), shade(bp.b, -18)] : [bp.a, bp.b];
        path(x, [[fx - 6, ay], [fx + 5.5, ay], [fx + 5.5, fy - 7], [fx + 15, fy - 5], [fx + 15, fy], [fx - 7, fy]], lg(x, fx - 6, ay, fx + 8, fy, bc[0], bc[1]));
        if (bp.gold) rect(x, fx - 6, ay, 11.5, 2.6, GOLD[0]);
        if (look.boots === 'lapti') { for (let i = 0; i < 3; i++) line(x, [fx - 5, fy - 9 + i * 2.6], [fx + 5, fy - 7 + i * 2.6], '#8f7a4e', .9); for (let i = 0; i < 5; i++) line(x, [fx - 4 + i * 2, ay + 1], [fx - 3 + i * 2, ay + 9], '#8f7a4e', .7); }
        if (look.boots === 'boots' || look.boots === 'shoes') { rect(x, fx - 6, fy - 2.6, 21, 2.6, '#21140a'); line(x, [fx - 5, ay + 3], [fx + 5, ay + 3], 'rgba(0,0,0,.35)', 1); }
        if (look.boots === 'iron') { line(x, [fx - 5, ay + 6], [fx + 5, ay + 6], '#e8edf2', 1); for (const yy of [-bp.h + 3, -bp.h + 9]) ell(x, fx + 4, fy + yy, .9, .9, '#fff'); }
      };
      leg(-2, -3 - swing * 1.3, lift === 1 ? -5 : 0, true);
      // задня рука (під щитом)
      const free2 = look.off || look.twoH || rg, SHX = 3 + lean, SHYb = SHY + bob;
      if (!free2) { limb(x, [[SHX - 5, SHYb + 1], [SHX - 10, SHYb + 21], [SHX - 5, SHYb + 41]], shade(mainC, -34), 8); ell(x, SHX - 5, SHYb + 42, 3.1, 3.4, shade(sk, -26)); }
      x.save(); smPath(x, [[-11 + lean * .5, -92 + bob], [-7 + lean, -101 + bob], [3 + lean, -103 + bob], [11 + lean, -98 + bob], [15 + lean, -88 + bob], [13, -74], [11, -62], [14, -56], [-12, -56], [-10, -64], [-10, -78]]); x.clip();
      x.translate(-.5, -13.1); x.scale(1.3, 1.3); torso(x, look.body || 'shirt', look.bodyMain, lean, bob, acc.body); x.restore();
      x.save(); smPath(x, [[-11 + lean * .5, -92 + bob], [-7 + lean, -101 + bob], [3 + lean, -103 + bob], [11 + lean, -98 + bob], [15 + lean, -88 + bob], [13, -74], [11, -62], [14, -56], [-12, -56], [-10, -64], [-10, -78]]); x.clip(); x.fillStyle = lg(x, -12, 0, 15, 0, 'rgba(0,0,0,.28)', 'rgba(255,240,210,.10)'); x.fillRect(-20, -110 + bob, 40, 60); x.restore();
      if (look.amulet) { const col = ['', '#c9b58a', '#f0e6c8', '#c98a43', '#d6dde4', '#f6d96a'][look.amulet]; line(x, [-2 + lean, SHYb - 2], [6 + lean, SHYb + 18], 'rgba(60,40,20,.8)', .9); ell(x, 6 + lean, SHYb + 20, 2.6, 3, lg(x, 3, SHYb + 17, 8, SHYb + 23, col, shade(col, -50))); if (acc.amulet) ell(x, 6 + lean, SHYb + 20, 1.2, 1.2, acc.amulet); }
      leg(5, 7 + swing * 1.3, lift === -1 ? -5 : 0, false);
      { // поділ сорочки / каптана / кольчуги до середини стегон
        const st = look.body || 'shirt', hem = { shirt: -33, rags: -44, leather: -36, chain: -28, lamellar: -30, royal: -22 }[st] || -36, sw = swing * .35, a = mainC, b = look.bodyMain ? shade(look.bodyMain, -55) : B.b;
        const top = -62 + bob * .5; x.save(); path(x, [[-9.5, top], [13, top], [15.5 + sw, hem], [-12 + sw * .6, hem + 1.5]], lg(x, -10, top, 15, hem, a, b)); x.clip();
        if (st === 'chain') { x.strokeStyle = 'rgba(255,255,255,.38)'; x.lineWidth = .8; for (let yy = top; yy < hem + 2; yy += 3) for (let xx = -13 + ((yy | 0) % 2) * 1.6; xx < 17; xx += 3.2) { x.beginPath(); x.arc(xx + sw * (yy - top) / 30, yy, 1.25, Math.PI, 0); x.stroke(); } }
        else if (st === 'lamellar') { for (let yy = top; yy < hem + 2; yy += 4.2) rect(x, -13, yy, 32, 1.1, 'rgba(0,0,0,.33)'); }
        else { for (let i = 0; i < 5; i++) line(x, [-6 + i * 5, top + 6], [-7 + i * 5 + sw * .5, hem], 'rgba(0,0,0,.10)', 1.1); }
        x.restore(); rect(x, -12 + sw * .6, hem - 1.4, 27.5, 2.6, st === 'shirt' || st === 'rags' ? shade(a, -22) : B.trim);
      }
      // шия та голова (масштаб ≈0,76 від «ігрового» ескізу)
      const hx = 0, hy = 0;
      path(x, [[SHX - 5, SHYb - 6], [SHX + 3, SHYb - 6], [SHX + 4, SHYb + 4], [SHX - 5, SHYb + 4]], skd);
      x.save(); x.translate(2 + lean, -113 + bob); x.scale(.78, .78);
      path(x, [[hx - 11, hy - 6], [hx - 13, hy + 6], [hx - 6, hy + 14], [hx - 4, hy + 4]], hair); // волосся ззаду
      ell(x, hx, hy, 11, 11.5, lg(x, hx - 9, hy - 10, hx + 9, hy + 11, shade(sk, 14), shade(sk, -32)));
      path(x, [[hx - 2, hy + 4], [hx + 9, hy + 3], [hx + 8, hy + 12], [hx + 2, hy + 14]], 'rgba(0,0,0,.10)');   // щелепа
      ell(x, hx - 9, hy + 1, 2.2, 3.2, skd); // вухо
      poly(x, [[hx + 9, hy], [hx + 12.5, hy + 4.5], [hx + 8.6, hy + 5.4]], shade(sk, -12)); // ніс
      path(x, [[hx + 2.6, hy - 2.6], [hx + 6, hy - 3.2], [hx + 8, hy - 1.8], [hx + 6, hy - .8], [hx + 3, hy - 1]], '#f3ece0'); ell(x, hx + 6.1, hy - 2, 1.3, 1.3, '#2a1c14'); ell(x, hx + 6.5, hy - 2.4, .45, .45, '#fff');
      line(x, [hx + 2, hy - 5.8], [hx + 8.4, hy - 5], shade(hair, -22), 1.4); line(x, [hx + 4.2, hy + 6.8], [hx + 8, hy + 7], '#8a4a40', 1);
      ell(x, hx + 4, hy + 3, 3.6, 2.4, 'rgba(210,120,100,.13)');
      if (look.beard) path(x, [[hx - 9, hy + 2], [hx - 5, hy + 12], [hx + 4, hy + 18], [hx + 10, hy + 9], [hx + 8, hy + 4], [hx + 4, hy + 8], [hx - 4, hy + 6]], lg(x, hx - 9, hy, hx + 10, hy + 18, shade(hair, 12), shade(hair, -30)));
      if (look.helm) helm(x, look.helm, hx, hy + 1, hair, acc.helm);
      else path(x, [[hx - 12, hy + 2], [hx - 12, hy - 8], [hx - 4, hy - 14], [hx + 6, hy - 13], [hx + 11, hy - 6], [hx + 6, hy - 8], [hx - 2, hy - 8]], lg(x, hx - 12, hy - 14, hx + 11, hy, shade(hair, 18), shade(hair, -25)));
      x.restore();
      // щит
      if (look.shield) { x.save(); x.translate(-3 + lean, SHYb + 24); x.scale(1.18, 1.18); shield(x, look.shield, 0, 0, acc.shield); x.restore(); }
      const bsx = SHX - 5, bsy = SHYb, backArm = (tx, ty, col) => { const mx = (bsx + tx) / 2 - 3, my = (bsy + ty) / 2 + 5; limb(x, [[bsx, bsy], [mx, my], [tx, ty]], col || shade(mainC, -30), 8); };
      const AL = 42;
      if (look.off) {
        const t0 = atkT == null ? 0 : Math.min(1, Math.max(0, (atkT - .15) / .85));
        const KO = [[0, 150, -25], [.3, 62, -50], [.55, 105, 100], [.8, 125, 60], [1, 150, -25]]; let oa = 150, ow = -25;
        for (let i = 0; i < KO.length - 1; i++) if (t0 >= KO[i][0] && t0 <= KO[i + 1][0]) { const u = (t0 - KO[i][0]) / (KO[i + 1][0] - KO[i][0]); oa = KO[i][1] + (KO[i + 1][1] - KO[i][1]) * u; ow = KO[i][2] + (KO[i + 1][2] - KO[i][2]) * u; break; }
        const oar = oa * Math.PI / 180, ohx = bsx + Math.sin(oar) * AL, ohy = bsy - Math.cos(oar) * AL;
        backArm(ohx, ohy); x.save(); x.translate(ohx, ohy); x.rotate(ow * Math.PI / 180); x.scale(1.2, 1.2); weapon(x, look.off.type, look.off.tier || 1, acc.off); x.restore(); ell(x, ohx, ohy, 3.3, 3.3, shade(sk, -10));
      }
      // передня рука та зброя
      const sx = SHX + 2, sy = SHYb, ar = armA * Math.PI / 180, L = AL;
      const hxp = sx + Math.sin(ar) * L, hyp = sy - Math.cos(ar) * L, ex = sx + Math.sin(ar) * L * .5 - Math.cos(ar) * 4.5, ey = sy - Math.cos(ar) * L * .5 - Math.sin(ar) * 4.5;
      const sl = shade(mainC, -12);
      ell(x, sx, sy + 1, 6, 6.4, lg(x, sx - 5, sy - 5, sx + 5, sy + 6, shade(sl, 12), shade(sl, -14))); limb(x, [[sx, sy], [ex, ey]], sl, 9.4); limb(x, [[ex, ey], [hxp, hyp]], shade(sl, -8), 7.2); ell(x, ex, ey, 3.6, 3.6, shade(sl, -6));
      if (look.body === 'chain' || look.body === 'lamellar') { const mc = look.body === 'chain' ? '#8f99a5' : '#7d8794'; limb(x, [[sx, sy], [ex, ey]], mc, 9.8); limb(x, [[ex, ey], [(ex + hxp) / 2, (ey + hyp) / 2]], shade(mc, -14), 7.6); x.save(); x.strokeStyle = 'rgba(255,255,255,.3)'; x.lineWidth = .7; for (let k = 0; k < 6; k++) { const u = k / 5, px = sx + (ex - sx) * u, py = sy + (ey - sy) * u; x.beginPath(); x.arc(px, py, 1.6, Math.PI, 0); x.stroke(); } x.restore(); }
      if (look.wType) { x.save(); x.translate(hxp, hyp); x.rotate(wpA * Math.PI / 180); x.scale(1.2, 1.2); weapon(x, look.wType, look.wTier || 1, acc.weapon); x.restore(); }
      const pullV = BOWP; BOWP = 0;
      if (rg || look.twoH) {
        const w = wpA * Math.PI / 180; let tx, ty;
        if (rg && atkT == null) { tx = SHX - 2; ty = SHYb + 40; }
        else if (look.wType === 'bow') { tx = hxp + 2.4 - 21.6 * Math.max(0, pullV); ty = hyp - 12; }
        else if (look.wType === 'crossbow') { tx = hxp + 21 * Math.sin(w); ty = hyp - 21 * Math.cos(w); }
        else { tx = hxp - 11 * Math.sin(w); ty = hyp + 11 * Math.cos(w); }
        backArm(tx, ty); ell(x, tx, ty, 3.3, 3.3, shade(sk, -12));
      }
      ell(x, hxp, hyp, 3.5, 3.5, lg(x, hxp - 3, hyp - 3, hxp + 3, hyp + 3, shade(sk, 10), shade(sk, -26)));
      if (look.claws) for (let i = -1; i <= 1; i++) line(x, [hxp + i * 2, hyp], [hxp + i * 2.4 + Math.sin(ar) * 7, hyp - Math.cos(ar) * 7], '#e8f0ea', 1.4);
      return { c: post(k, 9, OLC), ax: OX * U * HU / SC, ay: OY * U * HU / SC, sc: SC };
    });
  }

  /* ================= ЗВІРІ ================= */
  const PAL = {
    dog: { fur: '#b8824c', dark: '#6e4626', belly: '#f0dcb8', eye: '#3a2414' },
    wolf: { fur: '#9aa0aa', dark: '#4d5260', belly: '#d6dae0', eye: '#f2c14e' },
    darkwolf: { fur: '#5e626e', dark: '#262830', belly: '#8c909a', eye: '#ff5a3a' },
    werewolf: { fur: '#8a4a3c', dark: '#3a1d18', belly: '#c08070', eye: '#ffdd44' },
    boar: { fur: '#7a5538', dark: '#3e2616', belly: '#a8805e', snout: '#d89a98', eye: '#ffffff' },
    bear: { fur: '#7a5638', dark: '#3a271a', belly: '#9a7a58', snout: '#b08a68', eye: '#f5d76e' },
    werebear: { fur: '#4d4856', dark: '#1e1a24', belly: '#6a6472', snout: '#7a7080', eye: '#ff4a4a' },
    lynx: { fur: '#c9a36a', dark: '#4a3322', belly: '#efe0c4', eye: '#9be04a' },
    direboar: { fur: '#4a3a34', dark: '#1e1612', belly: '#7a6258', snout: '#c08080', eye: '#ff5a3a' },
    whitewolf: { fur: '#eef2f6', dark: '#9aa6b6', belly: '#ffffff', eye: '#5ac8ff' },
    ashwolf: { fur: '#a8a49c', dark: '#58544e', belly: '#dcd8d0', eye: '#e8c24e' },
    bloodwolf: { fur: '#7a3030', dark: '#341414', belly: '#b07068', eye: '#ffdd44' },
    blackbear: { fur: '#2e2a2c', dark: '#121012', belly: '#4a4448', snout: '#6a5a5a', eye: '#e8c24e' },
    ironboar: { fur: '#6a6a72', dark: '#2a2a30', belly: '#8a8a92', snout: '#b89a98', eye: '#ffb04a' },
    deepbog: { fur: '#3a5a6a', dark: '#1a2f3a', belly: '#6a9aa0', eye: '#ff9a4a' },
    bog: { fur: '#5f9058', dark: '#2f4f32', belly: '#8cb86a', eye: '#ffe14a' }
  };
  function legsSwing(f) { return [[5, -5], [0, 0], [-5, 5], [0, 0]][f.leg | 0]; }
  /* ---- органічні форми та хутро ---- */
  const smPath = (x, pts) => { const n = pts.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], s = m(pts[n - 1], pts[0]); x.beginPath(); x.moveTo(s[0], s[1]); for (let i = 0; i < n; i++) { const c = pts[i], e = m(pts[i], pts[(i + 1) % n]); x.quadraticCurveTo(c[0], c[1], e[0], e[1]); } x.closePath(); };
  const sm = (x, pts, fill) => { smPath(x, pts); x.fillStyle = fill; x.fill(); };
  function furTex(x, pts, c1, c2, n, seed, dx, dy, len) {
    x.save(); smPath(x, pts); x.clip();
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    x.lineCap = 'round';
    for (let i = 0; i < n; i++) { const px = x0 + hs(i, seed) * (x1 - x0), py = y0 + hs(i, seed + 1) * (y1 - y0), l = len * (.6 + hs(i, seed + 2) * .8); x.strokeStyle = hs(i, seed + 3) > .45 ? c1 : c2; x.lineWidth = .5 + hs(i, seed + 4) * .5; x.beginPath(); x.moveTo(px, py); x.lineTo(px + dx * l, py + dy * l); x.stroke(); }
    x.restore();
  }
  function legV(x, pts, w0, w1, c, cd) {   // нога з двома суглобами: стегно → гомілка → лапа
    limb(x, [pts[0], pts[1]], lg(x, pts[0][0], pts[0][1], pts[1][0], pts[1][1], c, cd), w0);
    limb(x, [pts[1], pts[2]], lg(x, pts[1][0], pts[1][1], pts[2][0], pts[2][1], cd, shade(cd, -12)), w1);
    if (pts[3]) limb(x, [pts[2], pts[3]], shade(cd, -18), w1 * .85);
  }
  function drawWolf(x, p, f) {
    const [a, b] = legsSwing(f), L = (f.lunge | 0) * 4, sw = a * .9, sw2 = b * .9;
    // хвіст
    sm(x, [[-30, -46], [-44, -46], [-58, -38], [-62, -27], [-54, -30], [-42, -36], [-30, -38]], lg(x, -60, -45, -30, -36, shade(p.fur, -30), p.fur)); furTex(x, [[-30, -46], [-44, -46], [-58, -38], [-62, -27], [-54, -30], [-42, -36], [-30, -38]], p.dark, p.belly, 26, 3, -1, .35, 6);
    // дальні ноги
    legV(x, [[-22, -36], [-14, -24], [-22 + sw2, -12], [-21 + sw2, -2]], 9, 4.6, shade(p.fur, -40), shade(p.dark, -6));
    legV(x, [[22, -34], [22 + sw2 * .4, -18], [22 + sw2, -2]], 8, 4.4, shade(p.fur, -40), shade(p.dark, -6));
    // тулуб
    const body = [[-32, -43], [-24, -53], [-6, -55], [12, -55], [26, -52], [34, -42], [31, -31], [20, -26], [0, -27], [-17, -29], [-29, -33]];
    sm(x, body, lg(x, 0, -56, 0, -26, shade(p.fur, -14), p.fur)); furTex(x, body, p.belly, p.dark, 150, 5, -1, .45, 6);
    sm(x, [[-26, -33], [-8, -29], [14, -28], [26, -31], [18, -26], [-2, -25], [-18, -27]], p.belly);     // світліше черево
    sm(x, [[-30, -45], [-18, -54], [4, -57], [22, -55], [10, -51], [-14, -49]], 'rgba(20,16,12,.38)');   // темна «сідлова» смуга
    // шия й загривок
    const neck = [[18, -56], [30, -60], [44, -54], [46, -40], [36, -30], [24, -31]];
    sm(x, neck, lg(x, 20, -60, 46, -34, p.fur, shade(p.fur, -26))); furTex(x, neck, p.belly, p.dark, 50, 9, 1, .5, 5);
    // голова
    const head = [[42, -58], [53, -60], [61, -53], [75, -43], [77, -38], [72, -34], [60, -33], [49, -33], [42, -41]];
    sm(x, head.map(q => [q[0] + L, q[1]]), lg(x, 42, -60, 77, -33, p.fur, shade(p.fur, -28)));
    sm(x, [[58 + L, -40], [74 + L, -41], [74 + L, -34], [62 + L, -33], [52 + L, -35]], p.belly);              // морда світліша
    // вуха
    poly(x, [[44 + L, -57], [46 + L, -74], [55 + L, -59]], p.dark); poly(x, [[47 + L, -59], [48 + L, -68], [52 + L, -59]], '#b78a86');
    poly(x, [[54 + L, -59], [60 + L, -72], [62 + L, -55]], shade(p.dark, -18));
    // око, ніс, пащека
    ell(x, 58 + L, -47, 2.3, 1.7, p.eye, -.25); ell(x, 58.6 + L, -47, .8, 1.4, '#0c0c0c'); line(x, [54 + L, -50.5], [62 + L, -48.6], shade(p.dark, -30), 1.3);
    ell(x, 76.5 + L, -39.5, 2.6, 2.1, '#101014'); ell(x, 75.8 + L, -40.4, .7, .5, 'rgba(255,255,255,.5)');
    if (f.lunge) { sm(x, [[60 + L, -33], [74 + L, -33], [72 + L, -26], [60 + L, -26]], '#6a2a2a'); poly(x, [[64 + L, -33], [66 + L, -33], [65 + L, -28.5]], '#fff'); poly(x, [[70 + L, -33], [72 + L, -33], [71 + L, -28.5]], '#fff'); poly(x, [[62 + L, -26], [64 + L, -26], [63 + L, -30]], '#f4f0e6'); }
    else line(x, [58 + L, -35.4], [74 + L, -37.4], '#1c1212', .9);
    // ближні ноги
    legV(x, [[-20, -36], [-10, -24], [-20 + sw, -12], [-19 + sw, -2]], 10, 5, p.fur, shade(p.fur, -22));
    legV(x, [[26, -34], [27 + sw * .4, -18], [27 + sw, -2]], 9, 5, p.fur, shade(p.fur, -22));
    for (const lx of [-19 + sw, 27 + sw]) { ell(x, lx + 3, -1.6, 5.4, 2.4, shade(p.belly, -28)); for (const c of [0, 2.4, 4.8]) line(x, [lx + 4 + c, -.4], [lx + 4.6 + c, .8], '#1a1410', .7); }
  }
  function drawBoar(x, p, f) {
    const [a, b] = legsSwing(f), L = (f.lunge | 0) * 4, sw = a * .7, sw2 = b * .7;
    legV(x, [[-22, -26], [-20 + sw2 * .4, -13], [-22 + sw2, -3]], 10, 6.4, shade(p.fur, -45), shade(p.dark, -8));
    legV(x, [[22, -26], [24 + sw2 * .4, -13], [24 + sw2, -3]], 10, 6.4, shade(p.fur, -45), shade(p.dark, -8));
    const body = [[-36, -36], [-32, -52], [-16, -63], [6, -65], [26, -58], [38, -46], [38, -30], [26, -20], [4, -17], [-20, -19], [-34, -26]];
    sm(x, body, lg(x, 0, -66, 0, -17, shade(p.fur, 8), shade(p.fur, -40))); furTex(x, body, shade(p.fur, 26), p.dark, 190, 21, -1, .5, 6);
    sm(x, [[-30, -54], [-12, -68], [8, -70], [26, -62], [34, -54], [14, -58], [-10, -58]], p.dark);           // горб і щетина
    for (let i = 0; i < 14; i++) { const px = -28 + i * 4.6, py = -60 - Math.sin(i / 13 * 3.14) * 9; line(x, [px, py + 2], [px - 2.5, py - 5 - (i % 3)], shade(p.dark, -10), 1); }
    sm(x, [[-28, -26], [0, -20], [28, -24], [14, -18], [-10, -18]], 'rgba(230,200,170,.22)');
    const head = [[30, -56], [44, -60], [56, -50], [66, -41], [66, -31], [56, -26], [42, -24], [32, -32]];
    sm(x, head.map(q => [q[0] + L, q[1]]), lg(x, 30, -60, 66, -24, p.fur, shade(p.fur, -40))); furTex(x, head.map(q => [q[0] + L, q[1]]), p.belly, p.dark, 40, 33, 1, .3, 4);
    sm(x, [[56 + L, -40], [69 + L, -38], [70 + L, -28], [58 + L, -25]], lg(x, 56, -40, 70, -25, p.snout, shade(p.snout, -55)));
    ell(x, 66.5 + L, -33, 1.4, 2.3, '#241414'); ell(x, 69 + L, -30, 1.1, 1.8, '#241414');
    poly(x, [[56 + L, -28], [60 + L, -27], [63 + L, -40 + (f.lunge ? -6 : 0)], [60 + L, -37]], '#efe8cc');   // ікло
    poly(x, [[36 + L, -56], [40 + L, -69], [47 + L, -57]], p.dark);
    ell(x, 48 + L, -46, 1.9, 1.7, '#f0e8d8'); ell(x, 48.6 + L, -46, 1.1, 1.1, '#0a0a0a');
    sm(x, [[-36, -40], [-48, -42], [-46, -34], [-36, -33]], shade(p.fur, -34));
    legV(x, [[-18, -24], [-16 + sw * .4, -12], [-18 + sw, -3]], 11, 7, p.fur, shade(p.fur, -26)); legV(x, [[26, -24], [28 + sw * .4, -12], [28 + sw, -3]], 11, 7, p.fur, shade(p.fur, -26));
    for (const lx of [-18 + sw, 28 + sw]) { sm(x, [[lx - 4, -4], [lx + 4, -4], [lx + 5, 0], [lx - 5, 0]], '#1a120c'); }
  }
  function drawBear(x, p, f) {
    const [a, b] = legsSwing(f), L = (f.lunge | 0) * 5, sw = a * .8, sw2 = b * .8;
    legV(x, [[-26, -40], [-24 + sw2 * .4, -20], [-26 + sw2, -3]], 17, 11, shade(p.fur, -44), shade(p.dark, -4));
    legV(x, [[26, -40], [28 + sw2 * .4, -20], [28 + sw2, -3]], 17, 11, shade(p.fur, -44), shade(p.dark, -4));
    const body = [[-46, -36], [-42, -62], [-26, -82], [0, -90], [26, -84], [42, -66], [46, -42], [36, -26], [8, -20], [-22, -22], [-40, -26]];
    sm(x, body, lg(x, 0, -92, 0, -20, shade(p.fur, 6), shade(p.fur, -50))); furTex(x, body, shade(p.fur, 30), p.dark, 260, 41, -1, .5, 8);
    sm(x, [[-40, -74], [-22, -92], [4, -96], [24, -86], [6, -84], [-20, -80]], 'rgba(255,240,210,.14)');      // світло на горбі
    const neck = [[22, -86], [38, -90], [54, -78], [52, -58], [38, -52]];
    sm(x, neck, lg(x, 22, -90, 54, -52, p.fur, shade(p.fur, -34))); furTex(x, neck, shade(p.fur, 26), p.dark, 60, 47, 1, .5, 5);
    const head = [[40, -92], [52, -97], [62, -88], [76, -74], [76, -66], [68, -60], [54, -58], [44, -64]];
    sm(x, head.map(q => [q[0] + L, q[1]]), lg(x, 40, -96, 76, -58, p.fur, shade(p.fur, -36)));
    sm(x, [[60 + L, -76], [78 + L, -72], [78 + L, -63], [66 + L, -60], [58 + L, -66]], lg(x, 60, -76, 78, -60, p.snout, shade(p.snout, -50)));
    ell(x, 77.4 + L, -71, 3.2, 2.5, '#0e0e10'); ell(x, 44 + L, -96, 4.2, 4.2, p.dark); ell(x, 44 + L, -96, 2, 2, shade(p.fur, 6)); ell(x, 53 + L, -97, 4, 4, shade(p.dark, -20));
    ell(x, 58 + L, -80, 1.8, 1.5, p.eye); ell(x, 58 + L, -80, .8, .8, '#080808'); line(x, [54 + L, -83], [61 + L, -81.4], shade(p.dark, -30), 1.2);
    if (f.lunge) { sm(x, [[62 + L, -64], [78 + L, -63], [74 + L, -55], [62 + L, -56]], '#5a2424'); for (const tx of [65, 70, 75]) poly(x, [[tx + L, -63.4], [tx + 2 + L, -63.4], [tx + 1 + L, -59]], '#f8f4e8'); }
    legV(x, [[-24, -40], [-20 + sw * .4, -20], [-24 + sw, -3]], 18, 12, p.fur, shade(p.fur, -26)); legV(x, [[30, -40], [32 + sw * .4, -20], [30 + sw, -3]], 18, 12, p.fur, shade(p.fur, -26));
    for (const lx of [-24 + sw, 30 + sw]) { ell(x, lx + 3, -2.2, 9, 3.4, shade(p.fur, -40)); for (const c of [-3, 1, 5, 9]) line(x, [lx + 4 + c, -1], [lx + 7 + c, 1.4], '#ece6d6', 1.1); }
  }
  const scaleTex = (x, pts, col, hi, r, seed, x0, x1, y0, y1) => {   // луска: ряди дуг усередині контуру
    x.save(); smPath(x, pts); x.clip(); let k = 0;
    for (let yy = y0; yy < y1; yy += r * .8, k++) for (let xx = x0 - (k % 2) * r; xx < x1; xx += r * 1.7) { const j = hs(k * 31 + xx, seed); x.beginPath(); x.arc(xx + j * 2, yy, r, .1, Math.PI - .1); x.strokeStyle = col; x.lineWidth = .7; x.stroke(); x.beginPath(); x.arc(xx + j * 2, yy - .9, r * .8, 3.5, 5.9); x.strokeStyle = hi; x.lineWidth = .5; x.stroke(); }
    x.restore();
  };
  function drawBog(x, p, f) {
    const b = [0, -2, 0, 2][f.leg | 0], L = (f.lunge | 0) * 4;
    ell(x, 0, 1, 26, 4, 'rgba(10,20,10,.5)');
    // очерет і водорості, що звисають
    for (const [rx, h] of [[-18, 34], [-10, 42], [14, 38], [22, 28]]) { line(x, [rx, -30], [rx + (rx > 0 ? 2 : -2), -30 - h * .5 + b * .3], '#4a6a22', 1.4); poly(x, [[rx - 1.6, -30 - h * .45], [rx + 2, -30 - h * .45], [rx + .5, -30 - h * .8]], '#7a9a34'); }
    const body = [[-22, 0], [-28, -16], [-22, -34], [-6, -44], [14, -42], [28, -28], [28, -10], [20, 0], [0, 3]];
    sm(x, body, lg(x, -10, -46, 14, 2, shade(p.fur, 8), shade(p.fur, -58)));
    scaleTex(x, body, 'rgba(10,30,14,.35)', 'rgba(210,250,190,.18)', 3.4, 77, -28, 28, -44, 2);
    furTex(x, body, 'rgba(160,200,120,.5)', 'rgba(20,40,20,.5)', 60, 81, 0, .5, 4);
    sm(x, [[-16, -6], [-22, -18], [0, -28], [20, -20], [14, -6]], 'rgba(200,240,170,.22)');          // слизьке черево
    for (const [dx, dy, r] of [[-14, -22, 5], [10, -32, 4.4], [8, -12, 3.6], [-6, -36, 3]]) { ell(x, dx, dy, r, r * .8, 'rgba(25,45,28,.6)'); ell(x, dx - r * .3, dy - r * .3, r * .35, r * .25, 'rgba(255,255,255,.35)'); }
    // мох на спині
    for (let i = 0; i < 14; i++) ell(x, -20 + hs(i, 91) * 40, -40 + hs(i, 92) * 14, 2.4 + hs(i, 93) * 2, 1.4, hs(i, 94) > .5 ? '#5c7a2a' : '#3e5a20');
    limb(x, [[-16, -30], [-32 + L, -22], [-36 + L, -8]], shade(p.fur, -6), 8); limb(x, [[18, -32], [32 + L, -26 + b], [38 + L, -12 + b]], p.fur, 8);
    for (const [hx, hy] of [[-36 + L, -8], [38 + L, -12 + b]]) for (const c of [-3, 0, 3]) { poly(x, [[hx + c - 1, hy], [hx + c * 1.5 + 1, hy], [hx + c * 1.7, hy + 8]], '#cfd6b0'); }
    const head = [[-8 + L, -62 + b], [-12 + L, -50 + b], [-2 + L, -40 + b], [14 + L, -42 + b], [20 + L, -54 + b], [12 + L, -66 + b], [2 + L, -68 + b]];
    sm(x, head, lg(x, -10, -68, 20, -40, shade(p.fur, 24), shade(p.dark, -6)));
    scaleTex(x, head, 'rgba(10,30,14,.4)', 'rgba(210,250,190,.2)', 2.2, 55, -14 + L, 22 + L, -68 + b, -40 + b);
    for (const ex of [-2, 11]) { ell(x, ex + L, -57 + b, 4, 3.6, '#121a10'); ell(x, ex + L, -57 + b, 3, 2.8, p.eye); ell(x, ex + .6 + L, -57 + b, .9, 2.3, '#000'); ell(x, ex - .8 + L, -58.4 + b, .8, .7, 'rgba(255,255,255,.8)'); }
    sm(x, [[-4 + L, -47 + b], [12 + L, -47 + b], [10 + L, -42 + b], [-2 + L, -42 + b]], '#15210f');
    for (const tx of [0, 3.5, 7, 10]) poly(x, [[tx + L, -45.4 + b], [tx + 1.6 + L, -45.4 + b], [tx + .8 + L, -42.6 + b]], '#e8e8c8');
    for (const c of [-10, 8]) { sm(x, [[c - 4, -6], [c + 4, -6], [c + 4, 1], [c - 4, 1]], p.dark); }
  }
  function drawDragon(x, p, f) {
    const b = [0, -2, 0, 2][f.leg | 0], L = (f.lunge | 0) * 6, G = ['#4a8a52', '#17382a'], G2 = '#2a5a36';
    ell(x, -10, 1, 64, 6, 'rgba(0,0,0,.45)');
    // хвіст
    const tail = [[-44, -34], [-76, -24], [-112, -30], [-122, -38], [-96, -42], [-70, -38], [-44, -50]];
    sm(x, tail, lg(x, -120, -44, -44, -24, G[0], G[1])); scaleTex(x, tail, 'rgba(0,15,5,.35)', 'rgba(190,240,170,.18)', 3, 5, -122, -44, -50, -22);
    poly(x, [[-116, -34], [-130, -32], [-122, -40]], '#2a1a12');
    // крило
    sm(x, [[-30, -62], [-64, -112 + b], [-40, -98 + b], [-30, -118 + b], [-12, -94 + b], [6, -108 + b], [6, -62]], lg(x, -64, -118, 8, -60, '#3d6a46', '#12301e'));
    for (const [ex, ey] of [[-64, -112], [-30, -118], [6, -108]]) line(x, [-14, -64], [ex, ey + b], '#0e2616', 1.1);
    // задні лапи
    for (const lx of [-34, 24]) { limb(x, [[lx, -30], [lx - 4, -15], [lx + 3, -3]], G[1], 15); for (const c of [-5, 0, 5]) poly(x, [[lx + 3 + c - 1, -3], [lx + 4 + c + 1, -3], [lx + 6 + c, 4]], '#e8e0c8'); }
    const body = [[-50, -40], [-42, -66], [-12, -80], [24, -76], [50, -58], [52, -36], [26, -22], [-10, -16], [-44, -22]];
    sm(x, body, lg(x, 0, -80, 0, -16, G[0], G[1]));
    scaleTex(x, body, 'rgba(0,15,5,.4)', 'rgba(200,250,180,.2)', 3.8, 9, -52, 54, -80, -16);
    sm(x, [[-42, -28], [0, -21], [44, -30], [30, -19], [-14, -17]], lg(x, 0, -30, 0, -17, '#e3d9a0', '#9a8d58'));
    for (let i = 0; i < 6; i++) line(x, [-34 + i * 13, -27 + (i % 2)], [-32 + i * 13, -20], 'rgba(90,70,30,.35)', .6);
    sm(x, [[-40, -74], [-10, -84], [24, -80], [4, -72]], 'rgba(220,255,200,.15)');
    for (let i = 0; i < 7; i++) poly(x, [[-40 + i * 12, -72 + (i % 2) * -2], [-35 + i * 12, -84 - (i % 2) * 2], [-30 + i * 12, -72]], G2);
    const heads = [[34, -86, 0], [48, -108, -1], [58, -80, 1]];
    heads.forEach(([hx, hy, d], i) => {
      const nx = hx + L, ny = hy + b;
      limb(x, [[22, -64], [(22 + nx) / 2 - 6, (-64 + ny) / 2 - 8], [nx - 8, ny + 2]], lg(x, 22, -64, nx, ny, G[0], G[1]), 12);
      const hd = [[nx - 11, ny - 7], [nx + 6, ny - 12], [nx + 22, ny - 5], [nx + 27, ny + 2], [nx + 10, ny + 8], [nx - 8, ny + 6]];
      sm(x, hd, lg(x, nx - 10, ny - 12, nx + 26, ny + 8, '#5f9a62', G[1])); scaleTex(x, hd, 'rgba(0,15,5,.4)', 'rgba(200,250,180,.2)', 2, 3 + i, nx - 12, nx + 28, ny - 12, ny + 8);
      poly(x, [[nx - 6, ny - 8], [nx - 16, ny - 19], [nx - 2, ny - 11]], '#d8d0a0'); poly(x, [[nx + 2, ny - 10], [nx - 3, ny - 22], [nx + 8, ny - 11]], '#cfc79a');
      ell(x, nx + 6, ny - 3, 2.6, 2.1, '#2a0a04'); ell(x, nx + 6, ny - 3, 1.8, 1.5, '#ff5a22'); rect(x, nx + 5.8, ny - 4.2, .9, 2.4, '#100');
      path(x, [[nx + 10, ny + 3.4], [nx + 26, ny + 2.6]], null); line(x, [nx + 10, ny + 3.6], [nx + 26, ny + 2.8], '#1a0606', 1.3);
      ell(x, nx + 25, ny - .5, .7, .5, '#0a0404');
      if (f.lunge) { path(x, [[nx + 26, ny], [nx + 42, ny - 5], [nx + 52, ny + 2], [nx + 40, ny + 7]], lg(x, nx + 26, ny, nx + 52, ny, '#ffe26a', '#ff5a2a')); for (const tx of [nx + 12, nx + 17, nx + 22]) poly(x, [[tx, ny + 3.2], [tx + 1.4, ny + 3.2], [tx + .7, ny + 6.6]], '#f4eed8'); }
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
  function foliage(x, cx, cy, rx, ry, leaf, seed, n) {   // крона з багатьох шарів листя: темна основа → світлі верхи
    for (let L = 0; L < 4; L++) {
      const m = Math.round(n * (1 - L * .12));
      for (let i = 0; i < m; i++) {
        let a = hs(i + L * 31, seed + 3) * 6.283, d = Math.sqrt(hs(i + L * 17, seed + 5)) * (1 - L * .1);
        const px = cx + Math.cos(a) * rx * d - L * 1.1, py = cy + Math.sin(a) * ry * d - L * 1.6 + (L === 0 ? 1.4 : 0), r = 2.6 + hs(i, seed + 7 + L) * 2.4 - L * .25;
        const c = shade(leaf, -52 + L * 25 + Math.round((hs(i + L, seed + 9) - .5) * 16));
        const g = x.createRadialGradient(px - r * .35, py - r * .4, .2, px, py, r); g.addColorStop(0, shade(c, 16)); g.addColorStop(1, c);
        x.beginPath(); x.ellipse(px, py, r, r * .86, 0, 0, 7); x.fillStyle = g; x.fill();
      }
    }
    for (let i = 0; i < n * .6; i++) { const a = hs(i, seed + 21) * 6.283, d = Math.sqrt(hs(i, seed + 22)) * .8, px = cx + Math.cos(a) * rx * d - 2, py = cy + Math.sin(a) * ry * d - 3; ell(x, px, py, .7 + hs(i, seed + 23) * .8, .5, 'rgba(255,250,190,.28)'); }
  }
  function trunk(x, cx, by, h, w, c) {
    path(x, [[cx - w * 1.5, by + 1], [cx - w * .55, by - h * .3], [cx - w * .5, by - h], [cx + w * .5, by - h], [cx + w * .65, by - h * .3], [cx + w * 1.5, by + 1]], lg(x, cx - w * 1.5, 0, cx + w * 1.5, 0, shade(c, 16), shade(c, -34)));
    for (let i = 0; i < 6; i++) { const px = cx - w * .8 + hs(i, cx) * w * 1.6; line(x, [px, by - 1], [px + (hs(i, 4) - .5) * 1.5, by - h * (.35 + hs(i, 5) * .6)], 'rgba(20,12,6,.35)', .5); }
  }
  function pineV(x, cx, by, h, c1) {
    trunk(x, cx, by, 9, 1.2, '#4a3322');
    const T = 7;
    for (let t = 0; t < T; t++) {
      const w = (19 - t * 2.3) * (.9 + hs(t, cx) * .2), y1 = by - 5 - h * t / (T + .6), y0 = y1 - h * .34, pts = [[cx, y0]];
      for (let k = 0; k <= 6; k++) { const u = k / 6; pts.push([cx + w / 2 - w * u, y1 + (k % 2 ? 2.2 : -.6) + (hs(k, t + cx) - .5)]); }
      path(x, pts, lg(x, cx - w / 2, 0, cx + w / 2, 0, shade(c1, 26), shade(c1, -38)));
      for (let k = 0; k < 6; k++) { const bx = cx - w / 2 + hs(k, t) * w; line(x, [bx, y1 - hs(k, t + 5) * 5], [bx - 1, y1 + 1.6], shade(c1, 36 - (t % 2) * 10), .6); }
      path(x, [[cx - w / 2, y1 + 1], [cx + w / 2, y1 + 1], [cx + w / 2 - 2, y1 + 3], [cx - w / 2 + 2, y1 + 3]], 'rgba(0,0,0,.22)');
    }
  }
  function birchV(x, cx, by, h, leaf) {
    limb(x, [[cx, by], [cx + .6, by - h]], lg(x, cx - 1.4, 0, cx + 1.4, 0, '#f4f0e4', '#bdb8a8'), 2.6);
    for (let i = 3; i < h; i += 4) rect(x, cx - 1.1, by - i, 1.5 + hs(i, cx), .8, '#1e1c1a');
    limb(x, [[cx + .5, by - h * .55], [cx + 6, by - h * .8]], '#d8d2c0', 1.1); limb(x, [[cx + .4, by - h * .45], [cx - 6, by - h * .75]], '#d8d2c0', 1);
    foliage(x, cx, by - h + 2, 9, 9, leaf, Math.round(cx), 22);
  }
  function oakV(x, cx, by, h, leaf) {
    trunk(x, cx, by, h, 2.1, '#6a4a2a');
    limb(x, [[cx, by - h * .55], [cx - 7, by - h - 2]], '#4a3320', 1.8); limb(x, [[cx, by - h * .6], [cx + 7, by - h - 1]], '#4a3320', 1.8);
    foliage(x, cx, by - h - 3, 15, 11.5, leaf, Math.round(cx * 3), 34);
  }
  function deadV(x, cx, by, h) {
    limb(x, [[cx, by], [cx + 1, by - h * .5], [cx - 1, by - h]], '#2a2218', 3.4);
    limb(x, [[cx + 1, by - h * .5], [cx + 7, by - h * .6], [cx + 10, by - h * .8]], '#2a2218', 2); limb(x, [[cx, by - h * .65], [cx - 6, by - h * .75], [cx - 8, by - h * .95]], '#2a2218', 1.8);
    limb(x, [[cx - 1, by - h * .9], [cx + 3, by - h * 1.05]], '#2a2218', 1.4);
  }
  function reedsV(x, cx, by) { for (let i = 0; i < 7; i++) { const hh = 9 + hs(i, cx) * 8; limb(x, [[cx + i * 1.6, by + 4], [cx + i * 1.6 + (i % 2 ? 1.2 : -1.2), by - hh]], '#5a7a3a', 1.1); ell(x, cx + i * 1.6 + (i % 2 ? 1.2 : -1.2), by - hh - 1.6, .9, 2.4, '#7a5a2a'); } }
  function kurganV(x, cx, by, r) {   // курган, порослий ковилою
    smPath(x, [[cx - r * 1.9, by], [cx - r * 1.2, by - r * .7], [cx, by - r * 1.1], [cx + r * 1.2, by - r * .7], [cx + r * 1.9, by]]); x.fillStyle = lg(x, cx, by - r * 1.1, cx, by, '#c9b46a', '#8a7a44'); x.fill();
    x.save(); smPath(x, [[cx - r * 1.9, by], [cx - r * 1.2, by - r * .7], [cx, by - r * 1.1], [cx + r * 1.2, by - r * .7], [cx + r * 1.9, by]]); x.clip();
    for (let i = 0; i < 46; i++) { const px = cx + (hs(i, cx) - .5) * r * 3.6, py = by - hs(i, 5) * r * 1.0; line(x, [px, py], [px + (hs(i, 7) - .5) * 2.4, py - 2.4 - hs(i, 8) * 2.4], hs(i, 9) > .5 ? '#e8dca0' : '#7f8f3c', .55); }
    x.restore();
    for (let i = 0; i < 9; i++) { const px = cx - r * 2.2 + i * r * .55 + hs(i, 3) * 3; for (let k = 0; k < 5; k++) line(x, [px, by + 1], [px + (k - 2) * 1.1, by - 5 - hs(k, i) * 3], '#efe4b4', .5); }
  }
  function logWallV(x, a, b, w, h, c) {   // зруб: колоди з виступами по кутах
    rect(x, a, b, w, h, lg(x, 0, b, 0, b + h, shade(c, 10), shade(c, -30)));
    const n = Math.round(h / 3.1);
    for (let i = 0; i < n; i++) {
      const y = b + i * h / n, hh = h / n; const col = shade(c, Math.round((hs(i, a) - .5) * 22));
      path(x, [[a - 1.2, y + .3], [a + w + 1.2, y + .3], [a + w + 1.2, y + hh - .3], [a - 1.2, y + hh - .3]], lg(x, 0, y, 0, y + hh, shade(col, 16), shade(col, -22)));
      ell(x, a - 1.2, y + hh / 2, .9, hh / 2 - .2, shade(col, 30)); ell(x, a + w + 1.2, y + hh / 2, .9, hh / 2 - .2, shade(col, 24));
      for (let k = 0; k < 3; k++) line(x, [a + hs(k, i) * w, y + hh * .5], [a + hs(k, i) * w + 3 + hs(k, 4) * 5, y + hh * .5 + .2], 'rgba(30,18,8,.4)', .35);
    }
  }
  function thatch(x, cx, y0, w, h, c) {
    const lw = w / 2;
    path(x, [[cx - lw, y0 + h], [cx - lw * .08, y0], [cx + lw * .08, y0], [cx + lw, y0 + h], [cx + lw - 1, y0 + h + 3], [cx - lw + 1, y0 + h + 3]], lg(x, cx, y0, cx, y0 + h, shade(c, 18), shade(c, -22)));
    x.save(); path(x, [[cx - lw, y0 + h], [cx, y0], [cx + lw, y0 + h]], null); x.clip();
    for (let i = 0; i < 70; i++) { const px = cx - lw + hs(i, 2) * w, py = y0 + hs(i, 3) * (h + 3); line(x, [px, py], [px + (px < cx ? -2.4 : 2.4) * .8, py + 4 + hs(i, 4) * 3], shade(c, (hs(i, 5) > .5 ? 24 : -36)), .45); }
    x.restore(); for (let k = 0; k < 8; k++) line(x, [cx - lw + 1 + k * w / 8, y0 + h + 2.4], [cx - lw + 1.6 + k * w / 8, y0 + h + 3.6], shade(c, -44), .6);
    line(x, [cx - lw * .08, y0], [cx + lw * .08, y0], shade(c, -50), 1.4);
  }
  function hutV(x, cx, by) {
    const w = 26, h = 14; logWallV(x, cx - w / 2, by - h, w, h, '#8a6a42');
    thatch(x, cx, by - h - 14, w + 10, 14, '#c6a560');
    path(x, [[cx - 7.5, by], [cx - 7.5, by - 8.4], [cx - 5, by - 10], [cx - 2.5, by - 8.4], [cx - 2.5, by]], '#2a1c10'); line(x, [cx - 5, by - 10], [cx - 5, by], 'rgba(255,255,255,.08)', .5);
    rect(x, cx + 3, by - 10.5, 6.6, 5.6, '#3a2a18'); rect(x, cx + 3.7, by - 9.8, 5.2, 4.2, lg(x, 0, by - 10, 0, by - 5, '#f2d488', '#c4964a')); rect(x, cx + 6.1, by - 9.8, .6, 4.2, '#3a2a18');
    rect(x, cx - w / 2 - 1, by - 1.4, w + 2, 1.6, 'rgba(0,0,0,.28)');
  }
  function wallV(x, cx, by, h) {   // дерев'яний частокіл і сторожова вежа
    const w = 40, n = 16;
    for (let i = 0; i < n; i++) { const px = cx - w / 2 + i * w / n, hh = h * (.88 + hs(i, cx) * .2); path(x, [[px, by], [px, by - hh + 3], [px + w / n / 2, by - hh - 1.5], [px + w / n, by - hh + 3], [px + w / n, by]], lg(x, px, 0, px + w / n, 0, shade('#8a6a42', Math.round(hs(i, 3) * 18)), shade('#8a6a42', -34))); line(x, [px + w / n * .55, by], [px + w / n * .55, by - hh + 4], 'rgba(20,10,4,.35)', .4); }
    rect(x, cx - w / 2, by - h * .62, w, 2, '#4a3220'); rect(x, cx - w / 2, by - h * .25, w, 2, '#4a3220');
    if (hs(Math.round(cx), 41) < .45) return;
    const tx = cx + w * .28; logWallV(x, tx - 6, by - h - 10, 12, h + 10, '#7a5a38'); path(x, [[tx - 9, by - h - 9], [tx, by - h - 20], [tx + 9, by - h - 9], [tx + 7, by - h - 6], [tx - 7, by - h - 6]], lg(x, tx, by - h - 20, tx, by - h - 6, '#6a4a2c', '#33200e')); rect(x, tx - 2, by - h - 4, 4, 5, '#1c1208');
  }
  function churchV(x, cx, by) {   // білокам'яна церква з банями та аркатурою
    const wall = lg(x, cx - 12, 0, cx + 12, 0, '#f6efe0', '#c9bda2');
    rect(x, cx - 12, by - 14, 24, 14, wall); rect(x, cx - 7, by - 27, 14, 14, wall);
    for (const dx of [-8, -3, 2, 7]) { path(x, [[cx + dx - 1.4, by], [cx + dx - 1.4, by - 7], [cx + dx, by - 8.6], [cx + dx + 1.4, by - 7], [cx + dx + 1.4, by]], '#4a5c74'); }
    path(x, [[cx - 2, by - 17], [cx - 2, by - 22], [cx, by - 24], [cx + 2, by - 22], [cx + 2, by - 17]], '#566a86');
    const dome = (px, py, r) => { path(x, [[px - r, py], [px - r * 1.05, py - r * .6], [px - r * .45, py - r * 1.5], [px, py - r * 2.1], [px + r * .45, py - r * 1.5], [px + r * 1.05, py - r * .6], [px + r, py]], lg(x, px - r, 0, px + r, 0, '#f6df80', '#8a6a1c')); line(x, [px - r * .3, py - r * .4], [px - r * .1, py - r * 1.6], 'rgba(255,255,255,.55)', .6); rect(x, px - .35, py - r * 2.1 - 4.5, .7, 4.5, '#e9c24a'); rect(x, px - 1.5, py - r * 2.1 - 3.2, 3, .6, '#e9c24a'); };
    rect(x, cx - 2.6, by - 33, 5.2, 6.5, wall); dome(cx, by - 33, 4.4); rect(x, cx - 11, by - 17, 5, 4, wall); dome(cx - 8.5, by - 17, 2.6); rect(x, cx + 6, by - 17, 5, 4, wall); dome(cx + 8.5, by - 17, 2.6);
  }
  function burntV(x, cx, by, h) {   // згарище хати: обвуглені зруби, кістяк крокв, глиняна піч-димар
    const w = 22 + hs(Math.round(cx), 7) * 8, ch = '#241a16', ch2 = '#3a2a22';
    ell(x, cx, by, w * .7, 2.4, 'rgba(0,0,0,.4)');
    for (let r = 0; r < 5; r++) { const rw = w * (r < 2 ? 1 : .55 + hs(r, Math.round(cx)) * .3); rect(x, cx - w / 2, by - 3.2 * (r + 1), rw, 3, lg(x, 0, by - 3.2 * (r + 1), 0, by - 3.2 * r, shade(ch2, r * 3), ch)); for (let k = 0; k < 6; k++) line(x, [cx - w / 2 + hs(k, r) * rw, by - 3.2 * (r + 1) + .3], [cx - w / 2 + hs(k, r + 3) * rw, by - 3.2 * r - .3], 'rgba(255,90,20,.22)', .4); ell(x, cx - w / 2, by - 3.2 * r - 1.6, 1.5, 1.5, '#2e211b'); }
    for (const [dx, a_] of [[-.28, -.5], [-.05, .2], [.2, .6]]) { x.save(); x.translate(cx + dx * w, by - 14); x.rotate(a_); rect(x, -1, -14 - hs(dx * 9, 3) * 6, 2, 16, lg(x, -1, 0, 1, 0, '#4a3628', '#1a100c')); x.restore(); }
    const sx = cx + w * .34; path(x, [[sx - 4.4, by], [sx - 4, by - h * .8], [sx + 4, by - h * .8], [sx + 4.4, by]], lg(x, sx - 4, 0, sx + 4, 0, '#b79a7c', '#6e5a48')); for (let i = 0; i < 5; i++) line(x, [sx - 4, by - i * h * .16], [sx + 4, by - i * h * .16 - .4], 'rgba(60,40,30,.35)', .4); rect(x, sx - 3.2, by - h * .84, 6.4, 2, '#5a4a3c'); ell(x, sx, by - 2.6, 1.8, 2.2, '#140c08');
    for (let i = 0; i < 7; i++) ell(x, cx - w / 2 + hs(i, 11) * w, by - 1 - hs(i, 12) * 2, 2 + hs(i, 13) * 2.4, 1, '#1c1512');
    for (let i = 0; i < 3; i++) ell(x, cx - w * .25 + i * w * .25, by - 3, 1, 1, 'rgba(255,130,30,.7)');
  }
  function fgFor(B) { return B.obj; }
  function ruinChurchV(x, cx, by) {   // розбита обпалена церква: зубчасті стіни, закіптявлений барабан без бані, дим
    const wall = lg(x, cx - 12, by - 30, cx + 12, by, '#8a8070', '#3e362e');
    path(x, [[cx - 12, by], [cx - 12, by - 12], [cx - 9, by - 15], [cx - 6, by - 11], [cx - 1, by - 14], [cx + 3, by - 9], [cx + 8, by - 13], [cx + 12, by - 9], [cx + 12, by]], wall);
    path(x, [[cx - 7, by - 11], [cx - 7, by - 24], [cx - 4, by - 27], [cx - 2, by - 23], [cx + 2, by - 26], [cx + 5, by - 21], [cx + 7, by - 22], [cx + 7, by - 11]], wall);
    for (const dx of [-8, -2.5, 3, 8]) path(x, [[cx + dx - 1.3, by], [cx + dx - 1.3, by - 6], [cx + dx, by - 7.6], [cx + dx + 1.3, by - 6], [cx + dx + 1.3, by]], '#150f0c');
    path(x, [[cx - 3, by - 14], [cx - 3, by - 20], [cx, by - 22], [cx + 3, by - 20], [cx + 3, by - 14]], '#1a120e');
    path(x, [[cx - 12, by - 3], [cx - 12, by - 12], [cx - 6, by - 6], [cx, by - 8], [cx + 6, by - 5], [cx + 12, by - 10], [cx + 12, by - 3]], 'rgba(0,0,0,.35)');
    line(x, [cx + 1, by - 27], [cx + 4, by - 33], '#2a1a12', 1.1); line(x, [cx + 2, by - 31], [cx + 5, by - 31.6], '#2a1a12', .9);
    for (let i = 0; i < 6; i++) ell(x, cx + 2 + Math.sin(i) * 2 + i * .6, by - 28 - i * 5, 2.4 + i * .9, 2 + i * .5, 'rgba(70,60,60,' + (.34 - i * .04) + ')');
    for (let i = 0; i < 7; i++) ell(x, cx - 11 + hs(i, 3) * 22, by - 1 - hs(i, 4) * 2, 1.4 + hs(i, 5) * 1.6, 1, '#2a231e');
  }
  function drawObj(x, B, kind, cx, by, a, b) {
    if (kind === 'pine') pineV(x, cx, by, 24 + a * 16, '#2f5a3f');
    else if (kind === 'birch') birchV(x, cx, by, 18 + a * 9, '#c8a43c');
    else if (kind === 'oak') { if (b > .72 && B.tree === 'oak' && !B.river) hutV(x, cx, by + 2); else oakV(x, cx, by, 11 + a * 7, B.leaf || '#4d8a3f'); }
    else if (kind === 'dead') { if (b > .6) reedsV(x, cx, by); else deadV(x, cx, by + 2, 24 + a * 12); }
    else if (kind === 'kurgan') kurganV(x, cx, by + 4, 8 + a * 8);
    else if (kind === 'stalag') {   // сталагміти й колони печери
      const h = 16 + a * 22, w = 4 + a * 4; path(x, [[cx - w, by + 4], [cx - w * .35, by + 4 - h * .6], [cx, by + 4 - h], [cx + w * .4, by + 4 - h * .55], [cx + w, by + 4]], lg(x, cx - w, 0, cx + w, 0, '#6a5a52', '#2a201e'));
      path(x, [[cx - w * .2, by + 4], [cx, by + 4 - h], [cx + w * .4, by + 4 - h * .55], [cx + w, by + 4]], 'rgba(0,0,0,.28)'); line(x, [cx - w * .3, by + 4 - h * .55], [cx - w * .1, by + 4 - h * .9], 'rgba(255,230,190,.18)', .6);
      if (b > .6) { rect(x, cx + w + 3, by - 8, 1.2, 12, '#4a3220'); ell(x, cx + w + 3.6, by - 10, 1.8, 2.8, '#ff9a2a'); ell(x, cx + w + 3.6, by - 10.4, .9, 1.6, '#ffe27a'); }
    }
    else if (kind === 'hut') { if (b > .55) hutV(x, cx, by + 2); else oakV(x, cx, by, 12 + a * 7, '#4d8a3f'); }
    else if (kind === 'wall') { if (B.fog) { if (b > .3) burntV(x, cx, by + 3, 22 + a * 9); else { for (let i = 0; i < 7; i++) { const px = cx - 12 + i * 4, hh = 5 + hs(i, Math.round(cx)) * 12; path(x, [[px, by + 4], [px, by + 4 - hh], [px + 1.2, by + 4 - hh - 2], [px + 2.4, by + 4 - hh], [px + 2.4, by + 4]], lg(x, px, 0, px + 2.4, 0, '#3a2a22', '#120a08')); } } } else if (b > .5) burntV(x, cx, by + 3, 22 + a * 9); else wallV(x, cx, by + 4, 22 + a * 9); }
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
        if (B.obj === 'wall') for (let i = 0; i < 6; i++) { if (B.fog) { if (i % 2 === 0) ruinChurchV(x, i * 107 + 40 + hs(i, 8) * 30, H - 10); } else churchV(x, i * 107 + 40 + hs(i, 8) * 30, H - 10); }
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
  function bands(g, x0, y0, w, h, c0, c1, n) { if (REAL) { const q = g.createLinearGradient(0, y0, 0, y0 + h); q.addColorStop(0, c0); q.addColorStop(.55, mix(c0, c1, .6)); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(x0, y0, w, h + .3); return; } for (let i = 0; i < n; i++) { g.fillStyle = mix(c0, c1, i / (n - 1)); const ya = y0 + h * i / n, yb = y0 + h * (i + 1) / n; g.fillRect(x0, ya, w, yb - ya + .3); } }
  function cloudSpr(i) { return cached('cloud' + i, () => { const k = mk(70 * SC, 26 * SC), x = k.getContext('2d'); x.scale(SC, SC); const P = [[[12, 17, 8, 6], [26, 12, 9, 9], [41, 14, 9, 8], [54, 18, 7, 5], [34, 18, 12, 6]], [[10, 18, 7, 5], [22, 13, 8, 8], [38, 11, 10, 10], [52, 16, 8, 7], [30, 19, 13, 5]], [[14, 16, 9, 7], [30, 14, 8, 8], [44, 17, 9, 6], [24, 19, 12, 5]]][i % 3]; for (const [cx, cy, rx, ry] of P) ell(x, cx, cy, rx, ry, '#ffffff'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = lg(x, 0, 6, 0, 24, 'rgba(255,255,255,0)', 'rgba(150,170,200,.75)'); x.fillRect(0, 0, 70, 26); x.globalCompositeOperation = 'destination-out'; x.fillRect(0, 22.5, 70, 8); return post(k, 8, null); }); }
  function sunSpr(day) { return cached('sun' + day, () => { const k = mk(44 * SC, 44 * SC), x = k.getContext('2d'); x.scale(SC, SC); ell(x, 22, 22, 20, 20, day ? 'rgba(255,248,200,.35)' : 'rgba(220,240,230,.18)'); ell(x, 22, 22, 11, 11, day ? lg(x, 12, 12, 32, 32, '#fffbe0', '#ffd96a') : lg(x, 12, 12, 32, 32, '#f4f8f4', '#b8c8c0')); return post(k, 8, null); }); }
  function drawBg(g, B, cam, t) {
    const id = B.sky[0] + B.far, S = bgStrips(B, id), q = v => v / SC;
    const blit = (c, x, y, a) => { if (a != null) g.globalAlpha = a; g.drawImage(c, x, y, q(c.width), q(c.height)); if (a != null) g.globalAlpha = 1; };
    const tile = (c, par, y, ext) => { const lw = q(c.width), off = ((cam * par) % lw + lw) % lw; for (let x = -off; x < 330; x += lw) blit(c, x, y); };
    bands(g, 0, 0, 320, 140, B.sky[0], B.sky[1], 18);
    const sx = 236 - Math.round(cam * .01) % 400; if (!B.cave) blit(sunSpr(!B.dark), sx - 22, 2, .9);
    if (!B.cave) for (let i = 0; i < 4; i++) { const c = cloudSpr(i % 3), lw = 420, px = (((i * 110 - (cam * .03 + t * 6) * (1 + i % 2 * .4)) % lw) + lw) % lw - 60; blit(c, px, 8 + (i * 17) % 34, .62); }
    tile(S.far, B.peaks ? .06 : .08, 144 - q(S.far.height) + 0);
    if (B.cave) { g.fillStyle = '#0a0608'; g.beginPath(); g.moveTo(0, 0); for (let xx = 0; xx <= 330; xx += 11) { const wx = xx + ((cam * .15) % 11); g.lineTo(xx, 14 + hs(Math.floor((xx + cam * .15) / 11), 5) * 30); g.lineTo(xx + 5.5, 6); } g.lineTo(330, 0); g.closePath(); g.fill(); for (let i = 0; i < 4; i++) { const tx = (((i * 97 - cam * .3) % 340) + 340) % 340; const gr = g.createRadialGradient(tx, 100, 2, tx, 100, 60); gr.addColorStop(0, 'rgba(255,150,50,.35)'); gr.addColorStop(1, 'rgba(255,150,50,0)'); g.fillStyle = gr; g.fillRect(tx - 60, 40, 120, 120); } }
    if (B.river) { bands(g, 0, 110, 320, B.coast ? 26 : 18, '#7fb0d8', '#2f6aa0', 9); const sx_ = 236 - Math.round(cam * .01) % 400; for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(255,248,210,' + (.5 - i * .04) + ')'; g.fillRect(sx_ - 12 + (hs(i, 5) - .5) * 14 - i, 111 + i * 2, 10 - i * .6 + hs(i, 6) * 6, 1); } g.fillStyle = 'rgba(255,255,255,.45)'; for (let i = 0; i < 18; i++) { const wx = (((i * 37 - cam * .12 - t * 8) % 340) + 340) % 340; g.fillRect(wx, 111 + (i * 5) % 16, 4 + hs(i, 2) * 5, .7); } g.fillStyle = 'rgba(10,40,80,.18)'; for (let i = 0; i < 8; i++) { const wx = (((i * 61 - cam * .1 - t * 5) % 340) + 340) % 340; g.fillRect(wx, 113 + (i * 7) % 14, 10 + hs(i, 9) * 8, .8); } }
    g.fillStyle = B.mid; g.fillRect(0, 124, 320, 20);
    tile(S.mid, .35, 134 - 50);
    if (B.fog) { const fa = B.cave ? .16 : .26; const fg = g.createLinearGradient(0, 104, 0, 152); fg.addColorStop(0, 'rgba(200,225,210,0)'); fg.addColorStop(.55, 'rgba(200,225,210,' + fa + ')'); fg.addColorStop(1, 'rgba(200,225,210,0)'); g.fillStyle = fg; g.fillRect(0, 104, 320, 48);
      for (let i = 0; i < 5; i++) { const fx_ = (((i * 82 - (cam * .2 + t * 5)) % 410) + 410) % 410 - 70, fy_ = 126 + i * 4; const rg = g.createRadialGradient(fx_ + 40, fy_, 2, fx_ + 40, fy_, 46); rg.addColorStop(0, 'rgba(215,232,218,' + (fa * .9) + ')'); rg.addColorStop(1, 'rgba(215,232,218,0)'); g.save(); g.translate(0, fy_); g.scale(1, .22); g.translate(0, -fy_); g.fillStyle = rg; g.fillRect(fx_ - 10, fy_ - 46, 100, 92); g.restore(); } }
    tile(S.ground, 1, 138);
    tile(S.grass, 1.15, 166);
    if (B.dark) { g.fillStyle = 'rgba(8,14,20,' + B.dark + ')'; g.fillRect(0, 0, 320, 180); }
  }
  const logical = (key, W, H, OX, OY, q, fn) => cached(key, () => { const k = mk(W * SC, H * SC), x = k.getContext('2d'); x.scale(SC, SC); x.translate(OX, OY); fn(x); return { c: post(k, q, OLC), ax: OX, ay: OY, sc: SC }; });
  function chestSprite(tier, open) {
    return logical('C' + tier + open, 30, 30, 15, 27, 16, x => {
      const wood = ['#7d5028', '#6b5b4a', '#8a6a2a'][tier], iron = ['#3a3a42', '#9aa3ae', '#e8c456'][tier], ironD = ['#1e1e24', '#4f5762', '#8a6a1c'][tier];
      // корпус із дощок із волокнами
      path(x, [[-9, 0], [-9.3, -11], [9.3, -11], [9, 0]], lg(x, -9, -11, 9, 0, shade(wood, 22), shade(wood, -36)));
      x.save(); path(x, [[-9, 0], [-9.3, -11], [9.3, -11], [9, 0]], null); x.clip();
      for (let i = 0; i < 6; i++) line(x, [-9 + i * 3.6, 0], [-9 + i * 3.6, -11], 'rgba(15,8,2,.55)', .5);
      for (let i = 0; i < 26; i++) { const px = -9 + hs(i, 4) * 18, py = -hs(i, 6) * 11; line(x, [px, py], [px + 2 + hs(i, 8) * 3, py + (hs(i, 9) - .5) * .8], hs(i, 3) > .5 ? 'rgba(255,220,160,.16)' : 'rgba(10,5,0,.3)', .35); }
      x.restore();
      rect(x, -9, -1.6, 18, 1.6, 'rgba(0,0,0,.35)');
      if (open) {
        ell(x, 0, -11.4, 8, 2.8, '#1a0f06'); ell(x, 0, -12, 7, 2.6, lg(x, 0, -15, 0, -9, '#fff4c0', '#e0a830'));
        for (let i = 0; i < 9; i++) ell(x, -5.5 + i * 1.4, -12.2 - hs(i, 2) * 1.6, 1.1, .8, hs(i, 5) > .4 ? '#ffd24a' : '#c9962a');
        path(x, [[-9.5, -11], [-10, -19], [-7, -24], [7, -24], [10, -19], [9.5, -11], [7, -13], [-7, -13]], lg(x, 0, -24, 0, -11, shade(wood, 30), shade(wood, -30)));
        for (let i = 0; i < 4; i++) line(x, [-6 + i * 4, -13.5], [-5 + i * 3.4, -23], 'rgba(15,8,2,.45)', .5);
      } else {
        path(x, [[-9.6, -11], [-9.6, -16], [-5, -21.4], [5, -21.4], [9.6, -16], [9.6, -11]], lg(x, 0, -21.4, 0, -11, shade(wood, 34), shade(wood, -24)));
        x.save(); path(x, [[-9.6, -11], [-9.6, -16], [-5, -21.4], [5, -21.4], [9.6, -16], [9.6, -11]], null); x.clip();
        for (let i = 0; i < 5; i++) line(x, [-9 + i * 4.5, -11], [-8 + i * 4.2, -22], 'rgba(15,8,2,.5)', .5);
        for (let i = 0; i < 18; i++) { const px = -9 + hs(i, 14) * 18, py = -11 - hs(i, 16) * 10; line(x, [px, py], [px + .4, py - 2.4 - hs(i, 18) * 2], 'rgba(255,220,160,.15)', .35); }
        x.restore(); path(x, [[-8, -20], [-4, -21.2], [4, -21.2], [8, -20], [4, -19.4], [-4, -19.4]], 'rgba(255,240,200,.22)');
      }
      for (const px of [-8.6, 6.4]) { rect(x, px, -11, 2.2, 11, lg(x, px, 0, px + 2.2, 0, iron, ironD)); if (!open) rect(x, px - .3, -16.4, 2.8, 5.8, lg(x, px, 0, px + 2.2, 0, iron, ironD)); for (const ry of [-2.4, -6, -9.6]) { ell(x, px + 1.1, ry, .55, .55, shade(iron, 40)); } if (!open) ell(x, px + 1.1, -14, .55, .55, shade(iron, 40)); }
      rect(x, -9.2, -9.2, 18.4, 1.3, lg(x, 0, -9.2, 0, -7.9, iron, ironD)); rect(x, -9.1, -2.2, 18.2, 1.1, lg(x, 0, -2.2, 0, -1.1, iron, ironD));
      path(x, [[-2.4, -10], [2.4, -10], [2.4, -5.2], [0, -3.4], [-2.4, -5.2]], lg(x, -2, -10, 2, -3, shade(iron, 36), ironD)); ell(x, 0, -7.2, .75, .75, '#0e0e12'); rect(x, -.3, -7, .6, 2, '#0e0e12');
    });
  }
  function propSprite(kind) {
    return logical('P' + kind, 44, 50, 22, 46, 14, x => {
      const grain = (x, pts, n, seed, al) => { x.save(); path(x, pts, null); x.clip(); for (let i = 0; i < n; i++) { const px = pts[0][0] + hs(i, seed) * 14 - 2, py = -hs(i, seed + 2) * 40; line(x, [px, py], [px + (hs(i, seed + 4) - .5) * .8, py - 2 - hs(i, seed + 6) * 5], hs(i, seed + 8) > .5 ? 'rgba(255,225,170,' + al + ')' : 'rgba(15,8,2,' + (al * 2) + ')', .35); } x.restore(); };
      if (kind === 'idol') {
        const body = [[-5, 0], [-4.4, -22], [-5.6, -28], [-4.2, -34], [4.2, -34], [5.6, -28], [4.4, -22], [5, 0]];
        ell(x, 0, 0, 10, 2, 'rgba(0,0,0,.35)');
        path(x, body, lg(x, -6, 0, 6, 0, '#8e6c44', '#4a3219'));
        grain(x, body, 40, 3, .16);
        path(x, [[-5.2, -34], [-6.4, -40], [0, -44.5], [6.4, -40], [5.2, -34]], lg(x, -7, -44, 7, -34, '#a98150', '#5a3d1e'));
        path(x, [[-4.6, -33.4], [-3.4, -28], [3.4, -28], [4.6, -33.4]], 'rgba(20,10,2,.22)');
        ell(x, -2.2, -31, 1.1, .7, '#120a04'); ell(x, 2.2, -31, 1.1, .7, '#120a04'); ell(x, -2.2, -31, .35, .3, '#d8c890'); ell(x, 2.2, -31, .35, .3, '#d8c890');
        path(x, [[0, -30.6], [-.9, -27.8], [.9, -27.8]], 'rgba(20,10,2,.45)'); line(x, [-2.6, -25.6], [2.6, -25.6], 'rgba(20,10,2,.8)', .8);
        line(x, [-4, -23], [4, -23], '#8a2a1a', 1.3); line(x, [-4.1, -15], [4.1, -15], '#8a2a1a', 1.3);
        for (let i = 0; i < 5; i++) path(x, [[-3 + i * 1.5, -22], [-2.5 + i * 1.5, -17], [-3.5 + i * 1.5, -17]], 'rgba(20,10,2,.35)');
        for (let i = 0; i < 9; i++) { const rx = -9 + hs(i, 21) * 18, ry = -1 - hs(i, 22) * 2.4; ell(x, rx, ry, 1.6 + hs(i, 23) * 1.8, 1.1, lg(x, rx, ry - 1, rx, ry + 1, '#8c8982', '#4c4a46')); }
        ell(x, -7.6, -2.6, 1.6, 1.3, '#c9873a'); ell(x, 7.6, -2.6, 1.6, 1.3, '#c9873a'); ell(x, -7.6, -3.4, .8, 1.1, '#ffcf70'); ell(x, 7.6, -3.4, .8, 1.1, '#ffcf70');
      } else if (kind === 'campfire') {
        x.save(); x.scale(.58, .58); ell(x, 0, 1, 18, 4, 'rgba(0,0,0,.4)');
        ell(x, 0, -4, 16, 5, 'rgba(255,140,40,.18)');
        for (const sd of [-1, 1]) { x.save(); x.translate(0, -2.5); x.rotate(sd * .42); rect(x, -13, -2.6, 26, 5.2, lg(x, 0, -3, 0, 3, '#6e4a2a', '#2a180a')); ell(x, sd * 12.5, 0, 1.4, 2.4, '#b08a58'); for (let g = 0; g < 4; g++) line(x, [-12, -1.8 + g * 1.3], [12, -1.6 + g * 1.3], 'rgba(0,0,0,.35)', .35); x.restore(); }
        for (const [r_, c_] of [[9, '#c9380f'], [6.6, '#ff7a1f'], [4.2, '#ffd23a'], [2, '#fff6c0']]) path(x, [[-r_, -3], [-r_ * 1.05, -r_ * .9 - 3], [-r_ * .55, -r_ * 1.4 - 4], [-r_ * .5, -r_ * 1.9 - 5], [0, -r_ * 2.4 - 6], [r_ * .35, -r_ * 1.7 - 5], [r_ * .6, -r_ * 1.4 - 4], [r_ * 1.05, -r_ * .9 - 3], [r_, -3]], lg(x, 0, -3, 0, -r_ * 2.4 - 6, c_, shade(c_, 34)));
        for (let i = 0; i < 9; i++) { const a_ = i / 9 * Math.PI * 2, px_ = Math.cos(a_) * 14, py_ = Math.sin(a_) * 3.6 + 1; ell(x, px_, py_, 3 + hs(i, 31) * 1.4, 2.2, lg(x, px_, py_ - 2, px_, py_ + 2, '#8e8b84', '#46443f')); }
        x.restore();
      } else if (kind === 'cart') {
        path(x, [[-17, -8], [-18, -17], [18, -17], [17, -8]], lg(x, 0, -17, 0, -8, '#a8733a', '#6b4526'));
        for (let i = 0; i < 4; i++) line(x, [-16, -15 + i * 2], [16, -15 + i * 2], 'rgba(0,0,0,.2)', .5);
        path(x, [[-14, -17], [-12, -27], [0, -30], [12, -27], [14, -17]], lg(x, 0, -30, 0, -17, '#efe2b8', '#bba878')); for (let i = -2; i <= 2; i++) line(x, [i * 5, -29], [i * 5 + 1, -17], 'rgba(120,90,50,.5)', .6);
        rect(x, -14, -20, 28, 2.4, '#b8321f'); line(x, [17, -10], [28, -6], '#5e3a1a', 2);
        for (const wx of [-10, 10]) { ell(x, wx, -5, 6, 6, lg(x, wx - 6, -11, wx + 6, 1, '#6a4a2a', '#2e2010')); ell(x, wx, -5, 4, 4, '#4a3320'); ell(x, wx, -5, 1.4, 1.4, '#d4b27a'); for (let a = 0; a < 4; a++) line(x, [wx, -5], [wx + Math.cos(a * .785) * 4.5, -5 + Math.sin(a * .785) * 4.5], '#c9a06a', .7), line(x, [wx, -5], [wx - Math.cos(a * .785) * 4.5, -5 - Math.sin(a * .785) * 4.5], '#c9a06a', .7); }
      } else if (kind === 'well') {
        ell(x, 0, 0, 15, 2.4, 'rgba(0,0,0,.35)');
        path(x, [[-11, 0], [-11.4, -10], [11.4, -10], [11, 0]], lg(x, -11, -10, 11, 0, '#aaa69e', '#5e5b54'));
        for (let r = 0; r < 3; r++) { let xx = -11 - (r % 2) * 3; while (xx < 11) { const bw = 4.6 + hs(r * 9 + xx, 3) * 3; const x1 = Math.max(-11, xx), x2 = Math.min(11, xx + bw); if (x2 > x1) { rect(x, x1 + .3, -10 + r * 3.3 + .3, x2 - x1 - .6, 2.7, shade('#a09c92', Math.round((hs(r * 5 + xx, 7) - .5) * 30))); rect(x, x1 + .3, -10 + r * 3.3 + .3, x2 - x1 - .6, .5, 'rgba(255,255,255,.2)'); } xx += bw; } }
        ell(x, 0, -10, 11.4, 3.1, '#2c2a26'); ell(x, 0, -9.7, 9.6, 2.4, lg(x, 0, -12, 0, -8, '#1c3a56', '#2f6a98')); ell(x, -2.5, -10.2, 3.6, .7, 'rgba(190,225,250,.55)');
        for (const px of [-10.6, 8.4]) { rect(x, px, -29, 2.4, 19, lg(x, px, 0, px + 2.4, 0, '#7a5632', '#3c2610')); for (let g = 0; g < 5; g++) line(x, [px + .5 + g * .35, -10], [px + .7 + g * .3, -29], 'rgba(0,0,0,.35)', .3); }
        path(x, [[-14, -28], [0, -35], [14, -28], [12.6, -26.2], [0, -31], [-12.6, -26.2]], lg(x, 0, -35, 0, -26, '#8c6236', '#4e2f14'));
        for (let i = 0; i < 9; i++) line(x, [-12 + i * 3, -27 - (6 - Math.abs(i - 4) * 1.4)], [-11 + i * 3, -26.2 - (4 - Math.abs(i - 4) * 1)], 'rgba(0,0,0,.3)', .4);
        line(x, [0, -30], [0, -17.6], '#6a665e', .6); rect(x, -3, -18, 6, 5.4, lg(x, -3, -18, 3, -12.6, '#7a542c', '#3a2410')); for (const hy of [-17, -13.6]) rect(x, -3.1, hy, 6.2, .9, '#3a3a40'); ell(x, 0, -18, 3, .9, '#1c1208');
      } else if (kind === 'sign') {
        ell(x, 0, 0, 7, 1.8, 'rgba(0,0,0,.35)');
        path(x, [[-2.2, 0], [-1.8, -38], [-.6, -39.5], [1.8, -38.5], [2.3, 0]], lg(x, -2.2, 0, 2.3, 0, '#7e5a34', '#3c2610'));
        for (let g = 0; g < 7; g++) line(x, [-1.4 + g * .5, -1], [-1.2 + g * .45 + hs(g, 4) * .4, -37], 'rgba(0,0,0,.3)', .3);
        line(x, [-2, -2], [2, -6], 'rgba(90,120,50,.5)', 1.2); line(x, [-1.8, -9], [-.5, -12], 'rgba(90,120,50,.4)', 1);
        const board = (sx, y, len, tilt) => {
          x.save(); x.translate(0, y); x.rotate(tilt);
          path(x, [[sx * 1.5, -3.6], [sx * len, -3.6], [sx * (len + 3.5), 0], [sx * len, 3.6], [sx * 1.5, 3.6]], lg(x, 0, -3.6, 0, 3.6, '#b58044', '#6e4420'));
          for (let g = 0; g < 4; g++) line(x, [sx * 3, -2.6 + g * 1.7], [sx * (len + 1 - hs(g, 8) * 3), -2.6 + g * 1.7 + (hs(g, 2) - .5) * .4], 'rgba(60,34,14,.4)', .4);
          line(x, [sx * 1.5, -3.6], [sx * len, -3.6], 'rgba(255,225,170,.35)', .4);
          line(x, [sx * 5.5, 0], [sx * (len - 3), 0], '#2e1c0e', .9); line(x, [sx * (len - 3), -1.6], [sx * (len - 1.2), 0], '#2e1c0e', .7); line(x, [sx * (len - 3), 1.6], [sx * (len - 1.2), 0], '#2e1c0e', .7);
          ell(x, sx * 3, -1.6, .55, .55, '#2a2a2e'); ell(x, sx * 3, 1.6, .55, .55, '#2a2a2e');
          x.restore();
        };
        board(1, -31, 14, -.04); board(-1, -21, 13, .05);
        line(x, [-1.8, -26], [1.8, -26], '#8a7a58', .9);
      }
    });
  }

  /* ================= ІКОНКИ (координати 0..100) ================= */
  const ICOL = [28, 20, 16];
  const icon = (key, S, fn, q) => cached(key, () => { const k = mk(S, S), x = k.getContext('2d'); x.scale(S / 100, S / 100); fn(x); return post(k, q || 14, ICOL); });
  const RAR_COL = ['#b9b9b9', '#5fd35f', '#4aa3ff', '#b25cff', '#ffa526'];
  const star5 = (x, cx, cy, R, r, fill) => { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } poly(x, p, fill); };
  function iconCanvas(kind) {
    return icon('ic' + kind, 64, x => {
      if (kind === 'heart') { x.beginPath(); x.moveTo(50, 88); x.bezierCurveTo(8, 56, 8, 18, 30, 16); x.bezierCurveTo(42, 15, 48, 24, 50, 30); x.bezierCurveTo(52, 24, 58, 15, 70, 16); x.bezierCurveTo(92, 18, 92, 56, 50, 88); x.fillStyle = lg(x, 20, 15, 80, 88, '#ff7a7a', '#a81c2c'); x.fill(); ell(x, 31, 33, 7, 5, 'rgba(255,255,255,.7)', -.6); }
      else if (kind === 'bolt') { poly(x, [[58, 6], [22, 54], [44, 54], [34, 94], [80, 40], [54, 40]], lg(x, 30, 6, 70, 94, '#fff29a', '#e8a21a')); }
      else if (kind === 'drop') { x.beginPath(); x.moveTo(50, 8); x.bezierCurveTo(50, 8, 20, 46, 20, 64); x.bezierCurveTo(20, 82, 34, 92, 50, 92); x.bezierCurveTo(66, 92, 80, 82, 80, 64); x.bezierCurveTo(80, 46, 50, 8, 50, 8); x.fillStyle = lg(x, 30, 20, 76, 90, '#8fe0ff', '#1f78c0'); x.fill(); ell(x, 38, 62, 6, 10, 'rgba(255,255,255,.65)', .3); }
      else if (kind === 'star') { star5(x, 50, 54, 42, 18, lg(x, 20, 10, 80, 96, '#fff29a', '#d99a1a')); ell(x, 42, 40, 5, 3, 'rgba(255,255,255,.7)', -.5); }
      else if (kind === 'cup') { path(x, [[22, 18], [78, 18], [74, 50], [60, 64], [40, 64], [26, 50]], lg(x, 20, 18, 80, 64, '#fff29a', '#b8841c')); ell(x, 50, 20, 28, 6, '#e8a03a'); rect(x, 46, 62, 8, 18, '#c9962a'); path(x, [[28, 90], [34, 78], [66, 78], [72, 90]], lg(x, 28, 78, 72, 90, '#f0cc55', '#9a7018')); ell(x, 34, 34, 4, 10, 'rgba(255,255,255,.45)', .2); }
      else if (kind === 'coin') { ell(x, 50, 50, 40, 40, lg(x, 15, 15, 85, 85, '#fff29a', '#b8841c')); ell(x, 50, 50, 30, 30, lg(x, 25, 25, 75, 75, '#f6d96a', '#d9a42a')); rect(x, 46, 28, 8, 44, '#a9822a'); rect(x, 36, 34, 28, 6, '#a9822a'); rect(x, 36, 60, 28, 6, '#a9822a'); }
      else if (kind === 'clover') { for (const [cx, cy] of [[34, 34], [66, 34], [34, 66], [66, 66]]) ell(x, cx, cy, 20, 20, lg(x, cx - 20, cy - 20, cx + 20, cy + 20, '#7fe070', '#2f8a34')); line(x, [50, 50], [62, 94], '#2f8a34', 6); ell(x, 50, 50, 6, 6, '#a9f098'); }
      else if (kind === 'sword') { x.save(); x.translate(50, 54); x.rotate(Math.PI / 4); x.scale(2.1, 2.1); x.translate(0, 18); weapon(x, 'sword', 3); x.restore(); }
      else if (kind === 'shield') { x.save(); x.translate(50, 46); x.scale(2.7, 2.7); shield(x, 'kite', 0, 0); x.restore(); }
      else if (kind === 'boot') { path(x, [[34, 10], [60, 10], [60, 52], [88, 66], [88, 90], [24, 90], [28, 56]], lg(x, 24, 10, 88, 90, '#c08a54', '#5a3418')); rect(x, 34, 10, 26, 10, '#d9b078'); rect(x, 24, 82, 66, 8, '#2a1a10'); line(x, [38, 32], [58, 32], 'rgba(0,0,0,.25)', 2); }
    });
  }
  function itemIcon(it, BM) {
    const b = BM[it.base], r = it.rar, acc = r >= 2 ? RAR_COL[r] : null;
    return icon('it' + it.base + '_' + r, 96, x => {
      x.scale(1, 1);
      if (b.slot === 'weapon' || b.off) { x.save(); x.translate(50, 52); x.rotate(Math.PI / 4); x.scale(b.hands === 2 ? 1.0 : b.off ? 2.0 : 1.45, b.hands === 2 ? 1.0 : b.off ? 2.0 : 1.45); x.translate(0, b.hands === 2 ? 30 : b.off ? 12 : 22); weapon(x, b.look.type, b.tier, acc); x.restore(); }
      else if (b.slot === 'shield') { x.save(); x.translate(50, 48); x.scale(2.0, 2.0); shield(x, b.look.style, 0, 0, acc); x.restore(); }
      else if (b.slot === 'helm') { x.save(); x.translate(50, 56); x.scale(2.7, 2.7); helm(x, b.look.style, 0, 0, '#6b4423', acc); x.restore(); }
      else if (b.slot === 'body') { x.save(); x.translate(44, 100); x.scale(1.9, 1.9); torso(x, b.look.style, null, 0, 0, acc); const B = BODYP[b.look.style]; rect(x, -9, -33, 9, 14, B.pants); rect(x, 2, -33, 9, 14, B.pants); x.restore(); }
      else if (b.slot === 'boots') { const bp = BOOTP[b.look.style]; x.save(); x.translate(44, 92); x.scale(2.6, 2.6); const hh = bp.h; path(x, [[-6, -hh], [5.5, -hh], [5.5, -7], [14, -5], [14, 0], [-7, 0]], lg(x, -6, -hh, 8, 0, bp.a, bp.b)); if (bp.gold) rect(x, -6, -hh, 11.5, 2.6, GOLD[0]); rect(x, -7, -2.6, 21, 2.6, '#21140a'); if (acc) ell(x, 0, -hh / 2, 1.6, 1.6, acc); x.restore(); }
      else { const col = ['', '#c9b58a', '#f0e6c8', '#c98a43', '#d6dde4', '#f6d96a'][b.tier]; x.save(); x.translate(50, 50); path(x, [[-34, -34], [-20, 4], [0, 14], [20, 4], [34, -34]], null, false); x.strokeStyle = '#6b4526'; x.lineWidth = 3.4; x.stroke(); x.restore(); ell(x, 50, 66, 20, 22, lg(x, 36, 46, 66, 88, shade(col, 30), shade(col, -60))); ell(x, 44, 58, 5, 7, 'rgba(255,255,255,.55)', .4); if (acc) { ell(x, 50, 68, 7, 7, acc); } }
    }, 14);
  }
  function dropIcon(it, BM) { return itemIcon(it, BM); }

  /* ================= ТАБІР / ПОСЕЛЕННЯ ================= */
  const TW = 320, TH = 112, TGY = 88;
  function bld(key, w, h, fn) { return cached('T' + key, () => { const k = mk(w * SC, h * SC), x = k.getContext('2d'); x.scale(SC, SC); x.translate(w / 2, h); const meta = { smoke: [], flags: [], fire: [] }; fn(x, meta); return Object.assign({ c: post(k, 14, [30, 20, 18]), w, h }, meta); }); }
  const logWall = (x, a, b, w, h, c) => logWallV(x, a, b, w, h, c);
  const stoneWall = (x, a, b, w, h, c) => {   // тесаний камінь: нерівні блоки зі зміщеними швами
    rect(x, a, b, w, h, lg(x, 0, b, 0, b + h, shade(c, 12), shade(c, -30)));
    let k = 0; for (let yy = b; yy < b + h - .5; yy += 3.2, k++) { const hh = Math.min(3.2, b + h - yy); for (let xx = a - (k % 2) * 3; xx < a + w; xx += 6.4) { const bw = 6.4 - hs(k + xx, 3) * 1.4, x1 = Math.max(a, xx), x2 = Math.min(a + w, xx + bw); if (x2 <= x1) continue; rect(x, x1 + .3, yy + .3, x2 - x1 - .6, hh - .6, shade(c, Math.round((hs(k * 7 + xx, 5) - .5) * 26))); rect(x, x1 + .3, yy + .3, x2 - x1 - .6, .6, 'rgba(255,255,255,.14)'); } }
    rect(x, a, b, 1.1, h, 'rgba(255,255,255,.12)'); rect(x, a + w - 1.2, b, 1.2, h, 'rgba(0,0,0,.18)');
  };
  const roofV = (x, cx, y, w, h, c) => {   // дах із ґонту / соломи: ряди, тіні під стріхою
    poly(x, [[cx - w / 2, y + h], [cx, y], [cx + w / 2, y + h]], lg(x, cx, y, cx, y + h, shade(c, 26), shade(c, -30)));
    x.save(); path(x, [[cx - w / 2, y + h], [cx, y], [cx + w / 2, y + h]], null); x.clip();
    for (let r = 1; r < 7; r++) { const yy = y + h * r / 7; line(x, [cx - w, yy], [cx + w, yy], 'rgba(0,0,0,.22)', .55); for (let xx = cx - w; xx < cx + w; xx += 2.6) { const o = (r % 2) * 1.3; line(x, [xx + o, yy - h / 7], [xx + o, yy], 'rgba(0,0,0,.12)', .35); } line(x, [cx - w, yy + .5], [cx + w, yy + .5], 'rgba(255,255,255,.1)', .4); }
    x.restore(); line(x, [cx - w / 2, y + h], [cx + w / 2, y + h], 'rgba(0,0,0,.45)', 1.2);
  };
  const winV = (x, a, b) => { rect(x, a - .5, b - .5, 4.4, 4.6, '#4a3220'); rect(x, a + .3, b + .3, 2.8, 3.0, lg(x, 0, b, 0, b + 3.4, '#f6dc94', '#c68e44')); rect(x, a + 1.55, b + .3, .5, 3, '#4a3220'); rect(x, a - 1.4, b - .3, 1.2, 4.2, '#6a4528'); rect(x, a + 3.7, b - .3, 1.2, 4.2, '#6a4528'); };
  const doorV = (x, a, b, h) => { path(x, [[a, b + h], [a, b + 1.5], [a + 1.6, b], [a + 3.4, b + 1.5], [a + 3.4, b + h]], lg(x, a, 0, a + 3.4, 0, '#4a3220', '#1e1208')); for (let k = 1; k < 3; k++) line(x, [a + k * 1.1, b + 1], [a + k * 1.1, b + h], 'rgba(0,0,0,.45)', .3); rect(x, a, b + h * .3, 3.4, .5, '#2a2a30'); rect(x, a, b + h * .7, 3.4, .5, '#2a2a30'); ell(x, a + 2.7, b + h * .55, .45, .45, '#c9a043'); };
  const domeV = (x, cx, y, r, c, gold) => {   // цибулясті бані з відблиском
    path(x, [[cx - r, y + r * 1.3], [cx - r * 1.1, y + r * .5], [cx - r * .5, y - r * .5], [cx, y - r * 1.5], [cx + r * .5, y - r * .5], [cx + r * 1.1, y + r * .5], [cx + r, y + r * 1.3]], lg(x, cx - r, y - r, cx + r, y + r, shade(c, 56), shade(c, -42)));
    ell(x, cx - r * .35, y, r * .16, r * .5, 'rgba(255,255,255,.5)'); line(x, [cx, y - r * 1.5], [cx, y - r * 2.7], gold, .9); line(x, [cx - 1.4, y - r * 2.2], [cx + 1.4, y - r * 2.2], gold, .9);
  };
  function building(name, l) {
    if (!l) return bld(name + 0, 30, 10, (x) => { rect(x, -12, -4, 24, 1.2, '#b99a68'); for (const dx of [-12, 11]) rect(x, dx, -7, 1.2, 7, '#8a6238'); rect(x, -12, -2.5, 24, 2.5, '#5a4630'); });
    if (name === 'mill') return bld(name + l, 70, 56, (x, m) => {   // вітряк-«козел» на опорах
      const bw = 14 + Math.min(l, 6) * 1.2, bh = 12 + Math.min(l, 6) * 1.5, by = -9 - Math.min(l, 6) * .6;
      poly(x, [[-bw / 2 - 2, 0], [-1.5, by], [1.5, by], [bw / 2 + 2, 0]], '#5a3c20'); line(x, [-bw / 2, -2], [bw / 2, -2], '#4a3018', 1.2); line(x, [-bw / 2 + 3, -1], [3, by + 2], '#4a3018', .8);
      logWall(x, -bw / 2, by - bh, bw, bh, l >= 4 ? '#8a6a44' : '#7a5632');
      roofV(x, 0, by - bh - 7, bw + 4, 7, l >= 5 ? '#8a3a2a' : '#a8843a'); winV(x, -2, by - bh + 4); if (l >= 3) rect(x, bw / 2 - 1, by - 5, 3, 5, '#3a2a1a');
      const sl = 10 + l * .9, cxm = -bw / 2 - 1, cym = by - bh / 2;
      for (let a = 0; a < 4; a++) { const an = a * Math.PI / 2 + .42, ex = cxm + Math.cos(an) * sl, ey = cym + Math.sin(an) * sl; line(x, [cxm, cym], [ex, ey], '#4a3018', 1.1); const nx = -Math.sin(an) * 3.2, ny = Math.cos(an) * 3.2; poly(x, [[cxm + Math.cos(an) * 4, cym + Math.sin(an) * 4], [ex, ey], [ex + nx, ey + ny], [cxm + Math.cos(an) * 4 + nx, cym + Math.sin(an) * 4 + ny]], 'rgba(235,225,195,.9)'); }
      ell(x, cxm, cym, 1.6, 1.6, '#2a1c10');
      if (l >= 2) for (let i = 0; i < Math.min(5, l); i++) rect(x, bw / 2 + 3 + (i % 2) * 2.4, -3 - Math.floor(i / 2) * 3, 3.2, 3, '#d8c690');
      if (l >= 8) m.flags.push([0, by - bh - 16, '#e0b93b']);
    });
    if (name === 'watch') return bld(name + l, 56, 70, (x, m) => {   // сторожова вежа
      const st = l >= 5, w = 12 + Math.min(l, 6) * .8, h = 22 + l * 2.2;
      if (!st) { for (const d of [-1, 1]) line(x, [d * (w / 2 + 2), 0], [d * w / 2.6, -h], '#5a3c20', 2.2); line(x, [-w / 2 - 1, -h * .4], [w / 2 + 1, -h * .4], '#4a3018', 1); line(x, [-w / 2 - 1, -h * .4], [w / 2 / 1.2, -h * .75], '#4a3018', .8);
        logWall(x, -w / 2 - 2, -h - 8, w + 4, 8, '#7a5632'); roofV(x, 0, -h - 16, w + 8, 8, '#6a4a2a'); rect(x, -1, -h - 6, 2, 3.4, '#140c08'); line(x, [3, 0], [w / 2 - 1, -h * .4], '#8a6238', .8); }
      else { stoneWall(x, -w / 2, -h, w, h, '#8d8a96'); rect(x, -w / 2 - 1.5, -h - 2.5, w + 3, 3, '#a5a2ae'); for (let k = 0; k < w + 3; k += 4.2) rect(x, -w / 2 - 1.5 + k, -h - 5.5, 2.4, 3.4, '#a5a2ae'); rect(x, -1, -h * .7, 2, 4.4, '#140c08'); rect(x, -1, -h * .35, 2, 4.4, '#140c08'); doorV(x, -2, -7, 7);
        if (l >= 7) roofV(x, 0, -h - 15, w + 2, 9, '#b0392b'); }
      m.flags.push([0, -h - (st ? 24 : 26) + (l >= 7 && st ? -2 : 6), '#c0392b']); if (l >= 6) m.fire.push([w / 2 + 3, -4, 1.4]);
      if (l >= 8) rect(x, -w / 2 - 1.5, -h - 3, w + 3, 1, '#c9a043');
    });
    if (name === 'hunt') return bld(name + l, 60, 36, (x, m) => {
      const w = 14 + l * 1.5, h = 9 + Math.min(l, 6), up = Math.floor(l / 3);
      logWall(x, -w / 2, -h, w, h, '#6a4a2c'); roofV(x, 0, -h - 7 - up, w + 7, 7 + up, l >= 5 ? '#4a6a3a' : '#a8843a'); doorV(x, -2, -7, 7); if (l >= 2) winV(x, w / 2 - 6, -h + 3);
      if (l >= 4) for (const dx of [-6, 5]) { line(x, [dx, -h - 8 - up], [dx + 1, -h - 11 - up], '#e8dcc0', .8); }
      const rx = w / 2 + 3; rect(x, rx, -11, 1, 11, '#5a3a1a'); rect(x, rx + 12, -11, 1, 11, '#5a3a1a'); rect(x, rx, -11, 13, 1, '#5a3a1a');
      for (let i = 0; i < Math.min(5, l); i++) path(x, [[rx + 1 + i * 2.4, -10], [rx + 3 + i * 2.4, -10], [rx + 3.4 + i * 2.4, -5 - (i % 2) * 2], [rx + 1.4 + i * 2.4, -5 - (i % 2) * 2]], ['#9a6a3a', '#7a7a80', '#b08a5a', '#6a4a2a', '#c0b090'][i]);
      if (l >= 3) for (const dx of [-w / 2 - 6, -w / 2 - 3]) rect(x, dx, -5, 1, 5, '#8a6238');
      if (l >= 7) m.smoke.push([-w / 2 + 3, -h - 8 - up]); if (l >= 8) { rect(x, -5, -h - 16 - up, 10, 1.4, '#c9a043'); }
    });
    if (name === 'forge') return bld(name + l, 64, 50, (x, m) => {
      const w = 16 + l * 2, h = 10 + Math.min(l * 1.2, 9);
      if (l >= 3) { stoneWall(x, -w / 2, -h, w, h, '#77737f'); logWall(x, -w / 2, -h, w, Math.floor(h / 2), '#6a4a2c'); } else logWall(x, -w / 2, -h, w, h, '#6a4a2c');
      roofV(x, 0, -h - 7, w + 5, 7, l >= 5 ? '#4c4a58' : '#6a4a2c');
      const chx = w / 2 - 6, chh = 8 + Math.min(l, 6); stoneWall(x, chx, -h - chh + 2, 5, chh, '#5a5662'); m.smoke.push([chx + 2.5, -h - chh]);
      rect(x, -w / 2 + 3, -8, 6, 8, '#1a1018'); m.fire.push([-w / 2 + 6, -4, 3.4]);
      rect(x, 2, -6, 5, 2, '#3a3a44'); rect(x, 3, -4, 3, 4, '#2a2a34'); rect(x, 1, -7, 2, 1, '#3a3a44');
      if (l >= 4) { rect(x, w / 2 + 2, -8, 1, 8, '#5a3a1a'); rect(x, w / 2 + 2, -8, 6, 1, '#5a3a1a'); for (let i = 0; i < 3; i++) rect(x, w / 2 + 3 + i * 2, -7, .9, 5, '#d0d4e0'); }
      if (l >= 6) { rect(x, -w / 2 - 6, -5, 5, 5, '#6a4a2c'); rect(x, -w / 2 - 5, -8, 3, 3, '#d0d4e0'); }
      if (l >= 8) m.flags.push([-w / 2 + 1, -h - 16, '#c0392b']);
    });
    if (name === 'market') return bld(name + l, 90, 36, (x, m) => {
      const n = Math.max(1, Math.min(4, Math.ceil(l / 2))), cols = ['#c0392b', '#2f6bb0', '#2f8a4a', '#c9a043'];
      for (let i = 0; i < n; i++) { const sx = -(n * 15) / 2 + i * 15, c = cols[i % 4];
        rect(x, sx, -12, 1.1, 12, '#5a3a1a'); rect(x, sx + 12, -12, 1.1, 12, '#5a3a1a'); rect(x, sx, -6, 13, 3, lg(x, 0, -6, 0, -3, '#a58850', '#6a4a2c'));
        for (let k = 0; k < 13; k += 2) poly(x, [[sx + k, -16], [sx + k + 2, -16], [sx + k + 2.4, -11.5], [sx + k - .4, -11.5]], (k / 2) % 2 ? '#f0e8d8' : c);
        for (let k = 0; k < 3; k++) ell(x, sx + 3 + k * 3.5, -7.6, 1.3, 1.3, ['#e0a030', '#c05030', '#a0c040'][(i + k) % 3]); }
      if (l >= 3) { rect(x, -29, -7, 5, 7, lg(x, -29, 0, -24, 0, '#8a6a3c', '#4a3220')); rect(x, -29, -4, 5, .8, '#3a2a1a'); }
      if (l >= 4) { rect(x, 25, -5, 5, 5, '#8a6238'); rect(x, 26, -8, 3, 3, '#a58850'); }
      if (l >= 5) { rect(x, -.5, -30, 1, 15, '#3a2a1a'); m.flags.push([0, -30, '#e0b93b']); }
      if (l >= 7) for (let i = 0; i < 4; i++) ell(x, -22 + i * 15, -1, 2.2, 1, '#e0c040');
      if (l >= 8) rect(x, -30, -2, 60, 2, '#a5894a');
    });
    if (name === 'barracks') return bld(name + l, 90, 66, (x, m) => {
      if (l < 2) { roofV(x, 0, -10, 20, 10, '#b8ad92'); rect(x, -2, -5, 4, 5, '#3a2e22'); rect(x, -9.5, -10, 1, 10, '#5a3a1a'); m.flags.push([0, -14, '#c0392b']); return; }
      const w = 18 + l * 2, h = 11 + Math.min(l * 1.5, 11), sb = l >= 5, wl = sb ? stoneWall : logWall;
      wl(x, -w / 2, -h, w, h, sb ? '#8a8794' : '#6e4e2e'); doorV(x, -2, -8, 8); winV(x, -w / 2 + 3, -h + 3); winV(x, w / 2 - 6, -h + 3);
      roofV(x, 0, -h - 7, w + 5, 7, sb ? '#5a4a68' : '#6a4a2a');
      if (l >= 4) { const tx = -w / 2 - 8, th = 18 + l; wl(x, tx, -th, 8, th, sb ? '#7e7b88' : '#6e4e2e'); roofV(x, tx + 4, -th - 7, 13, 7, '#5a3a22'); rect(x, tx + 3, -th + 4, 2, 3, '#1a1018'); }
      if (l >= 6) { const tx = w / 2, th = 20 + l; wl(x, tx, -th, 8, th, '#7e7b88'); roofV(x, tx + 4, -th - 7, 13, 7, '#5a4a68'); rect(x, tx + 3, -th + 4, 2, 3, '#1a1018'); m.flags.push([tx + 4, -th - 17, '#c0392b']); }
      if (l >= 3) m.flags.push([0, -h - 16, '#c0392b']);
      if (l >= 7) { rect(x, w / 2 + 10, -9, 1.6, 9, '#5a3a1a'); rect(x, w / 2 + 8, -8, 6, 2, '#8a6238'); rect(x, w / 2 + 9, -12, 4, 3, '#c9a043'); }
      if (l >= 8) rect(x, -w / 2, -h - 8, w, 1, '#c9a043');
    });
    if (name === 'terem') return bld(name + l, 110, 78, (x, m) => {
      const w = 20 + l * 3, h = 12 + Math.min(l, 6) * 2, rc = l >= 5 ? '#b0392b' : '#8a4a2a';
      logWall(x, -w / 2, -h, w, h, '#7a5632'); rect(x, -w / 2 - 2, -3, w + 4, 3, '#5a4a40');
      for (let xx = -w / 2 + 3; xx < w / 2 - 4; xx += 7) { winV(x, xx, -h + 4); if (h > 20) winV(x, xx, -h + 12); }
      doorV(x, -2, -9, 9); rect(x, -5, -2, 10, 2, '#8a8070'); roofV(x, 0, -h - 9, w + 7, 9, rc);
      if (l >= 2) for (let xx = -w / 2 - 2; xx < w / 2 + 3; xx += 3) rect(x, xx, -h - 1, 1.6, 1, '#c9a043');
      if (l >= 3) { const tw = 12, th = 10 + l; logWall(x, -tw / 2, -h - th, tw, th, '#82603a'); winV(x, -2, -h - th + 4); roofV(x, 0, -h - th - 9, tw + 5, 9, rc); }
      if (l >= 5) for (const sd of [-1, 1]) { const tx = sd < 0 ? -w / 2 - 9 : w / 2; logWall(x, tx, -h + 2, 9, h - 2, '#82603a'); roofV(x, tx + 4.5, -h - 6, 13, 8, '#b0392b'); winV(x, tx + 3, -h + 8); }
      if (l >= 7) { m.flags.push([-w / 2 - 6, -h - 18, '#e0b93b']); m.flags.push([w / 2 + 6, -h - 18, '#e0b93b']); }
      if (l >= 8) { rect(x, -w / 2 - 3, -1, w + 6, 1, '#e0b93b'); for (let i = 0; i < 4; i++) rect(x, -12 + i * 8, -3, 2, 3, '#e0b93b'); }
    });
    if (name === 'church') return bld(name + l, 80, 70, (x, m) => {
      const w = 14 + Math.min(l, 6) * 2, h = 12 + Math.min(l, 6) * 2, st = l >= 5;
      (st ? stoneWall : logWall)(x, -w / 2, -h, w, h, st ? '#ebe5d5' : '#7a5632'); if (st) rect(x, -w / 2, -2, w, 2, '#b8b2a2');
      doorV(x, -2, -9, 9); winV(x, -w / 2 + 2, -h + 5); winV(x, w / 2 - 5, -h + 5);
      const gold = l >= 7, dc = gold ? '#e8c040' : l >= 5 ? '#2f6ab0' : '#7a5a34', gc = '#f0d060';
      if (l < 3) { roofV(x, 0, -h - 8, w + 5, 8, '#6a4a2a'); line(x, [0, -h - 8], [0, -h - 14], gc, .9); line(x, [-2, -h - 12], [2, -h - 12], gc, .9); }
      else { roofV(x, 0, -h - 3, w + 3, 3, st ? '#d0c8b8' : '#6a4a2a'); const r1 = l >= 6 ? 7 : 6; domeV(x, 0, -h - r1 - 2, r1, dc, gc); if (l >= 6) for (const d of [-1, 1]) domeV(x, d * (w / 2 + 1), -h - 4, 3, dc, gc); if (l >= 8) for (const d of [-1, 1]) domeV(x, d * (w / 2 - 5), -h - 12, 3, dc, gc); }
      if (l >= 4) { const bx = w / 2 + 4; rect(x, bx, -h - 2, 5, h + 2, st ? '#d8d2c2' : '#6a4a2c'); rect(x, bx + 1, -h + 1, 3, 4, '#1a1018'); roofV(x, bx + 2.5, -h - 8, 8, 6, '#5a3a22'); }
    });
  }
  /* --- Табір: квадратне городище, вид ~45°: княжий двір у центрі, будівлі навколо, усе за частоколом --- */
  const SQW = 240, SQH = 250, FX0 = 18, FX1 = 222, FT = 48, FB = 232;
  function fortTier(T) { return T >= 32 ? 3 : T >= 20 ? 2 : T >= 8 ? 1 : 0; }
  const wallH = tier => [5, 13, 17, 19][tier];
  function wallStrip(tier, len, horiz) {   // кешований відрізок муру
    return cached('Tw' + tier + horiz + len, () => {
      const wh = wallH(tier), w = horiz ? len : 8, h = horiz ? wh + 3 : len + wh, k = mk(w * SC, h * SC), x = k.getContext('2d'); x.scale(SC, SC);
      const post1 = (px, py) => {   // одна колода: низ у py, висота wh
        if (tier === 0) { rect(x, px - 1, py - wh, 2, wh, '#6a4a2a'); rect(x, px - 1, py - wh, .7, wh, '#8a6a3a'); return; }
        if (tier >= 3) return;
        const cw = tier === 1 ? 3.6 : 4.2; rect(x, px - cw / 2, py - wh, cw, wh, lg(x, px - cw / 2, 0, px + cw / 2, 0, '#9a7040', '#5a3a1c')); poly(x, [[px - cw / 2, py - wh], [px, py - wh - 3], [px + cw / 2, py - wh]], '#7a5428'); rect(x, px - cw / 2, py - wh, .6, wh, 'rgba(255,230,170,.25)'); rect(x, px + cw / 2 - .7, py - wh, .7, wh, 'rgba(0,0,0,.3)');
      };
      if (tier === 3) {
        if (horiz) { stoneWall(x, 0, 3, len, wh, '#8d8a96'); rect(x, 0, 1.5, len, 2, '#a9a6b2'); for (let xx = 0; xx < len; xx += 6) rect(x, xx, 0, 3.4, 2, '#b5b2be'); rect(x, 0, wh + 1, len, 2, 'rgba(0,0,0,.35)'); }
        else { rect(x, 0, 0, 8, h, lg(x, 0, 0, 8, 0, '#a9a6b2', '#6f6c7a')); for (let yy = wh; yy < h; yy += 6) rect(x, 0, yy, 8, .8, 'rgba(0,0,0,.25)'); for (let yy = wh; yy < h; yy += 6) rect(x, 1, yy - 2, 3, 2, '#b8b5c2'); }
      } else if (horiz) { for (let xx = 2; xx < len; xx += tier === 0 ? 8 : 3.4) post1(xx, wh + 3); if (tier === 0) { rect(x, 0, 3, len, 1.1, '#5a3a1c'); rect(x, 0, 6, len, 1.1, '#5a3a1c'); } else rect(x, 0, wh - 3, len, 1.6, '#4a2e14'); }
      else { for (let yy = wh; yy < h + 1; yy += tier === 0 ? 8 : 3.6) post1(4, yy); }
      return k;
    });
  }
  function fortTower(g, cx, by, tier, t, big) {
    const s = big ? 1.12 : 1, w = (tier >= 3 ? 17 : 14) * s, h = (tier >= 3 ? 36 : 30) * s;
    ell(g, cx, by + 1, w * .75, 2.6, 'rgba(0,0,0,.3)');
    if (tier >= 3) { stoneWall(g, cx - w / 2, by - h, w, h, '#8d8a96'); rect(g, cx - w / 2 - 1.5, by - h - 2, w + 3, 3, '#b0adba'); for (let k = 0; k < w + 3; k += 4.4) rect(g, cx - w / 2 - 1.5 + k, by - h - 5, 2.8, 3, '#b0adba'); rect(g, cx - 1.2, by - h * .6, 2.4, 6, '#1a1018'); poly(g, [[cx - w / 2 - 1, by - h - 5], [cx, by - h - 17 * s], [cx + w / 2 + 1, by - h - 5]], '#8e2a1c'); }
    else { logWallV(g, cx - w / 2, by - h, w, h, '#7a5430'); rect(g, cx - w / 2 - 1.5, by - h - 2, w + 3, 2.6, '#4a2e14'); poly(g, [[cx - w / 2 - 2, by - h - 1], [cx, by - h - 14 * s], [cx + w / 2 + 2, by - h - 1]], '#6a3a1c'); rect(g, cx - 1.2, by - h * .6, 2.4, 5, '#1a1018'); }
    const fy = by - h - (tier >= 3 ? 17 : 14) * s; rect(g, cx, fy - 8, 1, 9, '#3a2a1a'); const wv = Math.sin(t * 5 + cx) * 1.2; poly(g, [[cx + 1, fy - 8], [cx + 7, fy - 6.5 + wv * .3], [cx + 1, fy - 3.8]], tier >= 3 ? '#e0b93b' : '#b83a2a');
  }
  function drawTown(g, L, t, T) {
    g.setTransform(SC, 0, 0, SC, 0, 0); g.imageSmoothingEnabled = REAL;
    const W = SQW, H = SQH, tier = fortTier(T), wh = wallH(tier);
    const back = cached('Tsq' + tier, () => {
      const k = mk(W * SC, H * SC), x = k.getContext('2d'); x.scale(SC, SC);
      rect(x, 0, 0, W, H, lg(x, 0, 0, 0, H, '#4f7a3c', '#3a5e2c'));   // трава
      for (let i = 0; i < 160; i++) { const px = (i * 61) % W, py = (i * 37) % H; rect(x, px, py, 1.4, 2.4, i % 3 ? '#5c8a44' : '#33552a'); }
      ell(x, 120, 14, 150, 40, 'rgba(255,255,255,.05)');
      if (tier >= 3) { rect(x, FX0 - 10, FT - 12, FX1 - FX0 + 20, FB - FT + 24, lg(x, 0, FT, 0, FB, '#3a6a9a', '#2a5078')); for (let i = 0; i < 40; i++) rect(x, FX0 - 8 + (i * 29) % (FX1 - FX0 + 16), FT - 10 + (i * 47) % (FB - FT + 20), 5, .8, 'rgba(210,235,255,.25)'); }
      // двір: утоптана земля
      rect(x, FX0, FT, FX1 - FX0, FB - FT, lg(x, 0, FT, 0, FB, '#9c7e54', '#86683f'));
      for (let i = 0; i < 90; i++) ell(x, FX0 + 6 + (i * 53) % (FX1 - FX0 - 12), FT + 6 + (i * 31) % (FB - FT - 12), 1.6, .8, i % 2 ? '#7a5e38' : '#b09068');
      // хрестоподібні дороги: ворота → терем, усі будівлі
      const pth = '#c2a678';
      rect(x, 112, 130, 16, FB - 130, pth); rect(x, FX0 + 4, 150, FX1 - FX0 - 8, 12, pth); rect(x, 112, FT + 6, 16, 90, pth);
      for (let i = 0; i < 70; i++) rect(x, 112 + (i * 7) % 14, FT + 8 + (i * 17) % (FB - FT - 10), 2.2, 1.4, i % 2 ? '#a8895a' : '#d4b98a');
      ell(x, 120, 146, 42, 20, '#bda070'); ell(x, 120, 146, 38, 17, '#a88c5e');   // майдан перед теремом
      if (T >= 14) for (const [px, py] of [[78, 140], [162, 140], [76, 184], [166, 184]]) { ell(x, px, py + 2, 5, 2, 'rgba(0,0,0,.25)'); rect(x, px - 3, py - 4, 6, 5, '#7a5a34'); poly(x, [[px - 4, py - 4], [px, py - 8], [px + 4, py - 4]], '#a9965a'); }
      // дерева за межами
      for (const [px, py, r] of [[10, 40, 12], [228, 34, 13], [8, 120, 10], [232, 130, 11], [12, 215, 12], [230, 222, 12], [120, 22, 9], [60, 18, 8], [180, 20, 8]]) { ell(x, px, py + r * .9, r * .9, r * .3, 'rgba(0,0,0,.25)'); rect(x, px - 1.5, py + r * .3, 3, r * .8, '#5a3a1c'); ell(x, px, py, r, r * .95, '#2e6a38'); ell(x, px - r * .3, py - r * .25, r * .55, r * .5, '#3f8a48'); }
      return post(k, 12, null);
    });
    g.drawImage(back, 0, 0, W, H);
    const wallC = tier >= 3 ? '#8d8a96' : '#7a5a34';
    // задній мур і бічні стіни (далі від глядача)
    g.drawImage(wallStrip(tier, FX1 - FX0 + 8, true), FX0 - 4, FT - wh - 0, FX1 - FX0 + 8, wh + 3);
    g.drawImage(wallStrip(tier, FB - FT, false), FX0 - 4, FT - wh + 1 - (tier ? 0 : 0), 8, FB - FT + wh);
    g.drawImage(wallStrip(tier, FB - FT, false), FX1 - 4, FT - wh + 1, 8, FB - FT + wh);
    if (tier >= 2) { fortTower(g, FX0, FT + 3, tier, t, true); fortTower(g, FX1, FT + 3, tier, t, true); }
    // будівлі: сортуємо за глибиною
    const SITES = [['hunt', 56, 98, 70], ['mill', 188, 96, 62], ['forge', 46, 168, 72], ['church', 196, 168, 66], ['terem', 120, 148, 88], ['market', 60, 212, 62], ['barracks', 180, 212, 72]];
    if (T === 0) { roofV(g, 120, 140, 26, 13, '#b8ad92'); rect(g, 118, 147, 4, 6, '#3a2e22'); ell(g, 140, 150, 2.4 + Math.sin(t * 9) * .5, 2.6, '#ff9a2a'); }
    SITES.sort((p, q2) => p[2] - q2[2]);
    for (const [name, cx, by, tw] of SITES) {
      const l = L[name] | 0; if (name === 'terem' && T === 0) continue;
      const b = building(name, l), s2 = tw / b.w, bw2 = b.w * s2, bh2 = b.h * s2;
      ell(g, cx, by + 1, bw2 * .5, 3, 'rgba(0,0,0,.28)'); g.drawImage(b.c, cx - bw2 / 2, by - bh2, bw2, bh2);
      for (const [sx, sy] of b.smoke) for (let i = 0; i < 3; i++) { const k = (t * .7 + i / 3) % 1, r = 1.6 - k * .6; ell(g, cx + sx * s2 + Math.sin(k * 6 + i) * 2, by + sy * s2 - k * 18, r + 1, r + 1, 'rgba(225,220,230,' + (.6 - k * .55).toFixed(2) + ')'); }
      for (const [fx, fy, r] of b.fire) { const fl = 1 + Math.sin(t * 17 + cx) * .15, rr = r * s2; ell(g, cx + fx * s2, by + fy * s2, rr * fl, rr * fl * 1.1, '#e0561e'); ell(g, cx + fx * s2, by + fy * s2 + .6, rr * .62 * fl, rr * .7 * fl, '#ffb040'); ell(g, cx + fx * s2, by + fy * s2 + 1, rr * .3, rr * .35, '#fff0b0'); }
      for (const [fx, fy, col] of b.flags) { rect(g, cx + fx * s2, by + fy * s2, 1, 9, '#3a2a1a'); const w = Math.sin(t * 5 + cx) * 1.2; poly(g, [[cx + fx * s2 + 1, by + fy * s2], [cx + fx * s2 + 6, by + fy * s2 + 1.5 + w * .3], [cx + fx * s2 + 1, by + fy * s2 + 3.6]], col); }
    }
    // містяни ходять двором
    const folk = Math.min(9, Math.floor(T / 3));
    for (let i = 0; i < folk; i++) {
      const sp = 3 + (i % 3), dir = i % 2 ? 1 : -1, px = ((i * 47 + t * sp * dir) % 170 + 170) % 170 + FX0 + 12, py = 154 + (i % 3) * 5 + (i % 2) * 30, c = ['#c0392b', '#2f6bb0', '#6a8a3a', '#a07040', '#8a5a9a'][i % 5], bob = Math.abs(Math.sin(t * 6 + i)) * 1.1;
      rect(g, px, py - bob, 3.2, 3.6, c); ell(g, px + 1.6, py - 1.6 - bob, 1.6, 1.7, '#e3b48e'); rect(g, px + .2, py + 3.6 - bob, 1, 1.4, '#2a1c10'); rect(g, px + 2, py + 3.6 - bob, 1, 1.4, '#2a1c10');
    }
    // передній мур з брамою
    const gw = 34, gx0 = 120 - gw / 2;
    g.drawImage(wallStrip(tier, gx0 - FX0 + 4, true), FX0 - 4, FB - wh + 1 - 2, gx0 - FX0 + 4, wh + 3);
    g.drawImage(wallStrip(tier, FX1 - gx0 - gw + 4, true), gx0 + gw, FB - wh + 1 - 2, FX1 - gx0 - gw + 4, wh + 3);
    if (tier >= 1) { for (const gx of [gx0 - 3, gx0 + gw + 3]) { if (tier >= 2) fortTower(g, gx, FB + 1, tier, t, false); else { rect(g, gx - 3, FB - wh - 5, 6, wh + 6, '#6a4a2a'); poly(g, [[gx - 4, FB - wh - 5], [gx, FB - wh - 12], [gx + 4, FB - wh - 5]], '#7a3a1c'); } }
      rect(g, gx0, FB - wh - 6, gw, 3, tier >= 3 ? '#8d8a96' : '#5a3a1c'); rect(g, gx0 + 2, FB - wh - 12, gw - 4, 6, 'rgba(40,24,10,.85)'); }
    if (tier >= 2) { fortTower(g, FX0, FB + 1, tier, t, true); fortTower(g, FX1, FB + 1, tier, t, true); }
    if (tier >= 3) for (const bx of [58, 182]) { rect(g, bx, FB - wh - 18, 1, 14, '#3a2a1a'); const wv = Math.sin(t * 4 + bx) * 1.4; poly(g, [[bx + 1, FB - wh - 18], [bx + 11, FB - wh - 15 + wv], [bx + 1, FB - wh - 9]], '#a42a1c'); }
    if (tier >= 3) { rect(g, gx0 + 3, FB, gw - 6, 11, '#8a6a3c'); for (let yy = FB + 1; yy < FB + 11; yy += 2.4) rect(g, gx0 + 3, yy, gw - 6, .6, '#5a3a1c'); }
    // факели біля брами
    if (tier >= 1) for (const tx of [gx0 - 8, gx0 + gw + 8]) { rect(g, tx, FB - 8, 1.2, 8, '#3a2a1a'); const fl = 1 + Math.sin(t * 17 + tx) * .2; ell(g, tx + .6, FB - 10, 2 * fl, 2.6 * fl, '#e0561e'); ell(g, tx + .6, FB - 9.6, 1.2 * fl, 1.6 * fl, '#ffd070'); }
    return g;
  }
  return { townSize: { w: SQW, h: SQH }, drawTown, iconCanvas, itemIcon, dropIcon, setScale, bands, cloudSpr, drawBg, chestSprite, propSprite, mk, post, shade, lg, path, poly, ell, line, limb, rect, cache: cached, flashOf, humanoid, beast, PAL, REAL, on: false };
})();
