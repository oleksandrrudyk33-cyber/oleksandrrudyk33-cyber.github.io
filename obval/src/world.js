// Краєвиди: рельєф, небо, вода, рослини, погода й світло для кожної з локацій.
import * as T from 'three';
import { U, Builder, rng, modelMaterial, TAU } from './geo.js';
const C = h => new T.Color(h), clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
const sst = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const hash = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const fbm = (x, y) => noise(x, y) * .5 + noise(x * 2.1 + 9, y * 2.1) * .3 + noise(x * 4.3, y * 4.3 + 5) * .2;

/* sun: напрям світла; glow: де на небі сяйво; hill: висота пагорбів; deep: глибина яру; wy: рівень води */
export const LOOK = [
  { top: 0x3f78b8, hor: 0xffdcae, glow: 0xffb060, gd: [-.3, .2, -1], sun: [-.72, .62, .62], sc: 0xffdcaa, si: 2.7, sky: 0xaecdf2, gr: 0x8a7a50, hi: 1.25, fog: 0xe8d6b8, fd: .0115, g1: 0x86a848, g2: 0xb7b655, r1: 0x8b7a68, r2: 0xa8957c, dirt: 0xb79a6a, hill: 2.6, deep: 3.4, wy: -2.7, water: 0x3d8f9a, mt: [0x6f8f8a, 0x8aa0a4, 0xb0b0ae], cloud: .5, flora: { fir: 44, tree: 14, tuft: 260, flower: 90, rock: 26 }, fl: [0xf4e04c, 0xf6f2ea, 0xe0574e], fly: 'mote' },
  { top: 0x3b8fd0, hor: 0xffe6b8, glow: 0xffd68a, gd: [.5, .3, -1], sun: [.7, .8, .55], sc: 0xffeac0, si: 2.9, sky: 0xbcdcf4, gr: 0xa07850, hi: 1.25, fog: 0xf2dcb4, fd: .011, g1: 0xa9b04c, g2: 0xd2bb5c, r1: 0xb06a48, r2: 0xcf8d5e, dirt: 0xd3a271, hill: 1.6, deep: 2.6, wy: -9, water: 0, mt: [0xb09468, 0xc4aa80, 0xdcc8a4], cloud: .35, flora: { poplar: 16, tree: 18, sun: 80, tuft: 240, flower: 40, rock: 20 }, fl: [0xf6a83c, 0xf6f2ea], fly: 'mote' },
  { top: 0x4a7f8f, hor: 0xcfe6d8, glow: 0xf4f2cc, gd: [-.25, .35, -1], sun: [-.6, .85, .5], sc: 0xeaf6da, si: 2.3, sky: 0xb4d6cc, gr: 0x55684a, hi: 1.35, fog: 0xb8d8cc, fd: .02, g1: 0x5f8a4c, g2: 0x86a85a, r1: 0x5f6c68, r2: 0x87948a, dirt: 0x8f9478, hill: 6.5, deep: 4.2, wy: -3.4, water: 0x3f8a7a, mt: [0x5f8078, 0x84a09a, 0xa8c2ba], cloud: .6, flora: { fir: 30, tree: 16, fern: 60, tuft: 220, rock: 46 }, fly: 'mote' },
  { top: 0x5f8fb4, hor: 0xe2eef2, glow: 0xfff2e0, gd: [.35, .16, -1], sun: [.66, .6, .6], sc: 0xf6ecdc, si: 2.2, sky: 0xc4dcf0, gr: 0x70828a, hi: 1.45, fog: 0xd0e2ea, fd: .03, g1: 0xdfeaee, g2: 0xf6fafb, r1: 0x66788a, r2: 0x8a9cac, dirt: 0xc2ccd0, hill: 3.6, deep: 3.2, wy: -1.9, water: 0x4f93ae, mt: [0x8fa8b8, 0xb0c4d0, 0xd0dee6], cloud: .7, flora: { fir: 62, snowy: 1, rock: 34 }, fly: 'snow' },
  { top: 0x2f86c8, hor: 0xffe2b0, glow: 0xffe6a0, gd: [-.3, .5, -1], sun: [-.62, .9, .5], sc: 0xfff0c8, si: 3.1, sky: 0xc4dcf0, gr: 0xc08a4c, hi: 1.2, fog: 0xf6deb4, fd: .0105, g1: 0xe6b768, g2: 0xf2cc84, r1: 0xc07e46, r2: 0xdca062, dirt: 0xecc583, hill: 2.2, dune: 1, deep: 2.8, wy: -9, water: 0, mt: [0xd29a5e, 0xe0b27c, 0xf0cfa0], cloud: .12, flora: { palm: 12, cactus: 14, tuft: 60, rock: 26 }, fly: 'mote' },
  { top: 0x1c2f68, hor: 0xf08a6a, glow: 0xff7a4a, gd: [.3, .05, -1], sun: [.55, .5, .7], sc: 0xffb48c, si: 2.3, sky: 0x8488c8, gr: 0x5a4660, hi: 1.5, fog: 0xa8708c, fd: .0135, g1: 0x5f8068, g2: 0x7f9a6c, r1: 0x66566c, r2: 0x86708a, dirt: 0xb2937e, hill: -4, deep: 4, wy: -1.1, water: 0x2f5a90, sea: 1, mt: [0x5f4f80, 0x86648e, 0xb07a90], cloud: .55, star: .5, flora: { palm: 9, tree: 6, tuft: 110, flower: 50, rock: 26 }, fl: [0xf2a0c0, 0xfff0d0], fly: 'spark', night: .8 },
  { top: 0x2a345c, hor: 0x9ba2bc, glow: 0xaab0d8, gd: [-.4, .25, -1], sun: [-.55, .8, .6], sc: 0xe6e2f4, si: 2.7, sky: 0xa4acd0, gr: 0x5c5a66, hi: 1.9, fog: 0x7f88a6, fd: .019, g1: 0x567263, g2: 0x7c9474, r1: 0x5c627e, r2: 0x7e849c, dirt: 0x928f98, hill: 5.5, deep: 4.6, wy: -2.6, water: 0x34507c, mt: [0x3f4668, 0x565e84, 0x7078a0], cloud: 1.1, flora: { fir: 26, tuft: 190, rock: 50 }, fly: 'rain', storm: 1, night: .5 },
  { top: 0x1b1f58, hor: 0x9a78d0, glow: 0x7fe0e0, gd: [.2, .4, -1], sun: [.5, .8, .6], sc: 0xffe6e0, si: 2.4, sky: 0xa09cf0, gr: 0x6a5490, hi: 1.7, fog: 0x7c70bc, fd: .0165, g1: 0x4f9088, g2: 0x86b89c, r1: 0x65548c, r2: 0x8e7cb4, dirt: 0xa294bc, hill: 3.4, deep: 4, wy: -2.4, water: 0x3f62b0, mt: [0x4c4488, 0x675aa6, 0x8c78c4], cloud: .3, star: 1, aurora: 1, flora: { crys: 46, tree: 12, tuft: 190, flower: 70, rock: 24 }, leaf: 0xa27ad0, fl: [0x90f0f0, 0xe0b0ff], fly: 'spark', night: .9 },
  { top: 0x3c7fa0, hor: 0xffd0a0, glow: 0xffbc7c, gd: [-.5, .2, -1], sun: [-.7, .7, .55], sc: 0xffd6a6, si: 2.6, sky: 0xb4d4e0, gr: 0x8a5a40, hi: 1.3, fog: 0xe8b894, fd: .0165, g1: 0x8a9a50, g2: 0xb0aa5c, r1: 0x9a5a40, r2: 0xc27e58, dirt: 0xc08c66, hill: 8, canyon: 1, deep: 4, wy: -2.5, water: 0x3f9c98, mt: [0xa8705a, 0xc08c72, 0xdcb094], cloud: .4, fall: 1, flora: { tree: 16, palm: 0, fern: 40, tuft: 190, rock: 40 }, fly: 'mote' },
  { top: 0x3f62c0, hor: 0xffc8b4, glow: 0xffe0a0, gd: [0, .16, -1], sun: [.6, .62, .65], sc: 0xffe4c0, si: 2.6, sky: 0xc8c8f4, gr: 0xb0909c, hi: 1.4, fog: 0xf0c4cc, fd: .0095, g1: 0x8fb08c, g2: 0xc0c89a, r1: 0x9a8eae, r2: 0xc0b4cc, dirt: 0xd8ccd4, hill: -7, deep: 7, wy: -9, water: 0, clouds: 1, mt: [0xa894c0, 0xc6a8c4, 0xe4c0c4], cloud: .5, star: .15, flora: { poplar: 6, tree: 8, tuft: 170, flower: 90, rock: 18 }, fl: [0xffffff, 0xffd670, 0xc8a8f4], fly: 'spark', fc: 0xfff0c0 },
  // осінь на узвозі
  { top: 0x4f8ab8, hor: 0xffd9a8, glow: 0xffb46a, gd: [.35, .18, -1], sun: [.74, .6, .58], sc: 0xffd29a, si: 2.8, sky: 0xbcd0e8, gr: 0x96683c, hi: 1.25, fog: 0xf0cfa4, fd: .0115, g1: 0xb09a3e, g2: 0xd0a848, r1: 0x8a6a54, r2: 0xac8a6a, dirt: 0xc49a66, hill: 3, deep: 3, wy: -2.3, water: 0x4a8494, mt: [0xa8805c, 0xc49c78, 0xd8bea0], cloud: .65, leaf: 0xd8782c, flora: { tree: 34, poplar: 10, fir: 8, tuft: 250, flower: 30, rock: 22 }, fl: [0xe8a030, 0xf6f2ea], fly: 'petal', fc: 0xe08a30 },
  // шторм на морі
  { top: 0x28405a, hor: 0xc0b8a8, glow: 0xffd8a0, gd: [-.45, .1, -1], sun: [-.6, .62, .66], sc: 0xffe6c4, si: 2.6, sky: 0x9ab0c8, gr: 0x4e5a60, hi: 1.7, fog: 0x8496a4, fd: .0155, g1: 0x5f7a5c, g2: 0x869a6a, r1: 0x4e5a68, r2: 0x74808c, dirt: 0x8a8c86, hill: -4, deep: 4, wy: -1, water: 0x2f5f74, sea: 1, mt: [0x54687c, 0x70849a, 0x92a4b4], cloud: 1.1, flora: { fir: 12, tuft: 170, fern: 20, rock: 60 }, fly: 'rain', storm: 1, night: .45 },
  // печера вулкана
  { top: 0x1c1420, hor: 0x8a3a24, glow: 0xff7a2c, gd: [.1, .02, -1], sun: [-.5, .75, .75], sc: 0xffdcc0, si: 2.9, sky: 0xa09cc0, gr: 0xc06a3c, hi: 2, fog: 0x6a3a3c, fd: .0145, g1: 0x5a5468, g2: 0x746c80, r1: 0x4a4458, r2: 0x6c6274, dirt: 0x8c8288, hill: 7.5, deep: 4, wy: -2.1, water: 0xff6a1c, lava: 1, mt: [0x4a3a50, 0x624458, 0x80505a], cloud: .8, flora: { rock: 74, tuft: 30, crys: 0 }, fly: 'spark', fc: 0xff8a30, night: .8 },
  // вишневий сад
  { top: 0x5a9ad0, hor: 0xffe0e4, glow: 0xfff0dc, gd: [-.3, .3, -1], sun: [-.68, .8, .6], sc: 0xfff0dc, si: 2.7, sky: 0xd0dcf4, gr: 0x8a8068, hi: 1.35, fog: 0xf0d4dc, fd: .0125, g1: 0x7fa85a, g2: 0xa4c070, r1: 0x7a7480, r2: 0xa09aa4, dirt: 0xd0c0a8, hill: 3.6, deep: 3, wy: -1.9, water: 0x4f9aa0, mt: [0x8ca0b4, 0xb0b8cc, 0xd8d4e0], cloud: .45, leaf: 0xf4a8c4, flora: { tree: 40, fir: 8, tuft: 220, flower: 90, fern: 20, rock: 26 }, fl: [0xffffff, 0xf8b0cc], fly: 'petal', fc: 0xffc4d8 },
  // зоряна ніч над годинником
  { top: 0x10183c, hor: 0x5c6cb0, glow: 0xffd890, gd: [.25, .22, -1], sun: [.52, .78, .66], sc: 0xffecc8, si: 2.6, sky: 0x8c9ce0, gr: 0x4a4a70, hi: 1.75, fog: 0x4e5c98, fd: .0145, g1: 0xc4d0e6, g2: 0xe2eaf6, r1: 0x4c5680, r2: 0x707ca6, dirt: 0xa8b0cc, hill: 4.4, deep: 4.4, wy: -2.4, water: 0x3c64a8, mt: [0x38447c, 0x56649c, 0x8090c0], cloud: .25, star: 1, aurora: 1, flora: { fir: 54, snowy: 1, rock: 30 }, fly: 'snow', night: .7 },
  // льодовий ранок
  { top: 0x4a90d8, hor: 0xffd4dc, glow: 0xffc8a8, gd: [.3, .14, -1], sun: [.64, .62, .62], sc: 0xffe8dc, si: 2.6, sky: 0xbcdcfa, gr: 0x7890b0, hi: 1.45, fog: 0xd8dcf0, fd: .015, g1: 0xcfe6f2, g2: 0xf4fbff, r1: 0x5a90b8, r2: 0x86bcd8, dirt: 0xbcd4e4, hill: 4.2, deep: 4, wy: -1.9, water: 0x3f9cc8, mt: [0x90b4d4, 0xb4cce4, 0xe0e4f0], cloud: .35, flora: { crys: 30, fir: 30, snowy: 1, rock: 20 }, fly: 'spark', fc: 0xffffff },
  // ярмарок у сутінках
  { top: 0x2c2466, hor: 0xf09870, glow: 0xff8a5a, gd: [-.35, .06, -1], sun: [-.58, .6, .68], sc: 0xffc8a0, si: 2.6, sky: 0x9488d0, gr: 0x6a5048, hi: 1.55, fog: 0xa87890, fd: .0125, g1: 0x5f8a4a, g2: 0x86a858, r1: 0x6a5060, r2: 0x8c6c78, dirt: 0xc09a74, hill: 2.2, deep: 3, wy: -2.2, water: 0x3a5a9c, mt: [0x5c4880, 0x7e5c90, 0xa8748c], cloud: .4, star: .7, flora: { poplar: 18, tree: 14, tuft: 210, flower: 80, rock: 14 }, fl: [0xffe070, 0xff8a9c, 0xffffff], fly: 'spark', fc: 0xffd070, night: .8 },
  // болото
  { top: 0x2c4a44, hor: 0xc0d078, glow: 0xe0f090, gd: [.25, .12, -1], sun: [.56, .74, .6], sc: 0xeaf4b8, si: 2.4, sky: 0x98b890, gr: 0x4a5434, hi: 1.55, fog: 0x8aa068, fd: .0235, g1: 0x56703c, g2: 0x7c9048, r1: 0x4a4c3c, r2: 0x68684e, dirt: 0x7c7650, hill: 2.4, deep: 2.4, wy: -.9, water: 0x4f7a34, mt: [0x54704c, 0x708a5a, 0x94a86c], cloud: .8, leaf: 0x6a7c34, flora: { tree: 30, fern: 90, tuft: 260, flower: 30, rock: 24 }, fl: [0xc8a0f0, 0xe8f0a0], fly: 'spark', fc: 0xb8ff70, night: .6 },
  // небесна гавань
  { top: 0x2a78c0, hor: 0xfff0d0, glow: 0xffe8b0, gd: [-.25, .28, -1], sun: [-.66, .78, .58], sc: 0xfff0d4, si: 2.9, sky: 0xbcdcf8, gr: 0xa09888, hi: 1.35, fog: 0xe4eaf0, fd: .009, g1: 0x8cb45a, g2: 0xb4cc70, r1: 0xb08a68, r2: 0xd0ac84, dirt: 0xdcc8a4, hill: -7, deep: 7, wy: -9, water: 0, clouds: 1, mt: [0xa4bcd4, 0xc4d4e4, 0xe8ecf0], cloud: .65, flora: { tree: 12, poplar: 6, tuft: 190, flower: 70, rock: 18 }, fl: [0xffffff, 0xf4a03c, 0xe85a4c], fly: 'mote' },
  // Місяць
  { top: 0x05060e, hor: 0x1c2238, glow: 0x243256, gd: [-.3, .3, -1], sun: [.68, .66, .6], sc: 0xfff6ea, si: 3.3, sky: 0x8c98b8, gr: 0x5a5c68, hi: 1.15, fog: 0x2a3048, fd: .0085, g1: 0x8a8c98, g2: 0xaeb0ba, r1: 0x5c5e6c, r2: 0x82848f, dirt: 0xb8b8be, hill: 3.4, crater: 1, deep: 4.4, wy: -9, water: 0, mt: [0x5c5e6e, 0x777988, 0x9294a0], cloud: 0, star: 1, earth: 1, flora: { rock: 60 }, fly: 'mote', fc: 0x8090c0, night: .5 }
];

/* ---------- рельєф ---------- */
export const PLATE = { x: 3.35, z0: -3.75, z1: 1.35 }, LZ = 6.35; // майданчик споруди й місце метальника
export function heightFn(L, seed) {
  return (x, z) => {
    const n = fbm(x * .22 + seed, z * .22) - .5, n2 = noise(x * .9 + seed * 3, z * .9) - .5;
    // майданчик під спорудою
    const ex = Math.max(0, Math.abs(x) - PLATE.x + n2 * .3), ez = Math.max(0, z < 0 ? PLATE.z0 - z : 0), plate = 1 - sst(0, 2.6, Math.hypot(ex, ez));
    let h = n * 1.1 + n2 * .25;
    const far = sst(3.6, 13, Math.hypot(x * 1.1, Math.min(0, z + 3) * .8));
    if (L.hill > 0) { h += far * L.hill * (.35 + fbm(x * .11 + seed, z * .11) * 1.3) - sst(4, 14, -z) * (L.canyon ? 0 : 1.6); if (L.crater) { const cx = Math.floor(x / 5), cz = Math.floor(z / 5), px = (cx + .3 + hash(cx, cz) * .4) * 5, pz = (cz + .3 + hash(cz, cx + 7) * .4) * 5, rr = 1 + hash(cx + 3, cz + 5) * 1.3, d = Math.hypot(x - px, z - pz) / rr; h += far * (d < 1 ? -.9 * (1 - d * d) + .45 * d * d : .45 * Math.max(0, 1 - (d - 1) * 2.2)) * rr * .8; } if (L.dune) h += Math.sin(x * .55 + z * .32 + n * 4) * .5 * far; if (L.canyon) h = lerp(h, Math.floor(h / 1.5) * 1.5 + sst(.72, 1, h / 1.5 - Math.floor(h / 1.5)) * 1.5, .8); }
    else h += far * L.hill * (.7 + n);
    h *= 1 - plate; 
    // яр між майданчиком і метальником
    const mid = 3.45 + Math.sin(x * .42 + seed) * .25 + n2 * .5, w = 1.55, g = 1 - sst(w * .62, w * 1.3, Math.abs(z - mid)); h = lerp(h, -L.deep + n2 * .5, g);
    // ближній берег
    const near = sst(4.6, 5.3, z + n2 * .25) * (1 - sst(1.7, 4.2, Math.abs(x))); h = lerp(h, 0, near);
    if (z > 5) h = lerp(h, Math.min(h, .1 + Math.abs(x) * .12), .8);
    return h;
  };
}
function terrain(L, H, seed) {
  const xs = [], zs = []; for (let i = -46; i <= 46; i++) xs.push(Math.sign(i) * (Math.abs(i) * .2 + Math.pow(Math.abs(i) / 46, 3) * 26)); for (let i = 0; i <= 84; i++) { const k = i - 58; zs.push(k >= 0 ? k * .25 + 5 - 1 : 4 + k * .2 - Math.pow(-k / 58, 3) * 26); }
  const nx = xs.length, nz = zs.length, P = new Float32Array(nx * nz * 3), R = rng(seed + 5);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = xs[i] + (R() - .5) * .09, z = zs[j] + (R() - .5) * .09, o = (j * nx + i) * 3; P[o] = x; P[o + 1] = H(x, z); P[o + 2] = z; }
  const N = (nx - 1) * (nz - 1) * 6, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), aM = new Float32Array(N * 3), g1 = C(L.g1), g2 = C(L.g2), r1 = C(L.r1), r2 = C(L.r2), dirt = C(L.dirt), q = new T.Color(), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), u = new T.Vector3(), v = new T.Vector3(); let k = 0;
  const face = (A, B, D) => {
    a.fromArray(P, A * 3); b.fromArray(P, B * 3); c.fromArray(P, D * 3); u.subVectors(b, a); v.subVectors(c, a); u.cross(v).normalize();
    const mx = (a.x + b.x + c.x) / 3, my = (a.y + b.y + c.y) / 3, mz = (a.z + b.z + c.z) / 3, n = noise(mx * .8 + 3, mz * .8), f = hash(k, 7);
    if (u.y > .8) { q.copy(g1).lerp(g2, clamp(n * 1.2 - .1 + (f - .5) * .3)); const pl = 1 - sst(.2, 1.1, Math.max(Math.abs(mx) - PLATE.x + .5, mz < 0 ? PLATE.z0 + .5 - mz : 0)); const nr = mz > 4.7 ? 1 - sst(.7, 1.7, Math.hypot(mx, mz - LZ - .1)) : 0; q.lerp(dirt, Math.max(pl * (.62 + n * .35), nr * .8) * (my < .4 && my > -.4 ? 1 : 0)); }
    else { const st = .5 + .5 * Math.sin(my * 4.2 + n * 2.2); q.copy(r1).lerp(r2, clamp(st * .8 + (f - .5) * .4)); if (u.y > .55) q.lerp(g1, .35); }
    q.multiplyScalar(.94 + f * .12); if (my < -.5) q.multiplyScalar(lerp(1, .62, sst(-.5, -L.deep, my)));
    for (const w of [a, b, c]) { pos.set([w.x, w.y, w.z], k * 3); col.set([q.r, q.g, q.b], k * 3); k++; }
  };
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const A = j * nx + i, B = A + 1, D = A + nx, E = D + 1; if ((i + j) % 2) { face(A, D, B); face(B, D, E); } else { face(A, D, E); face(A, E, B); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setAttribute('aM', new T.BufferAttribute(aM, 3)); g.computeVertexNormals(); return g;
}
/* ---------- далекі гори ---------- */
function mountains(L, seed) {
  const b = [], cl = [], q = new T.Color();
  L.mt.forEach((m, l) => {
    const z = -44 - l * 15, W = 60 + l * 22, n = 34, top = [], mid = [], bot = [];
    for (let i = 0; i <= n; i++) { const x = (i / n - .5) * W * 2; let h = (1.6 + l * 2.9) * (.35 + fbm(x * .035 + seed + l * 7, l * 3) * 1.35) + (i % 2 ? 1.1 : 0) * (L.dune ? .2 : 1); if (L.canyon) h = Math.round(h / 2.4) * 2.4 + 1; if (L.sea) h = h * .7 - 1; top.push([x, h, z]); mid.push([x + (hash(i, l) - .5) * 3, h * .45, z + 5 + hash(i, l + 9) * 2]); bot.push([x, -16, z + 13]); }
    const f = (a, c, d) => { q.set(m).multiplyScalar(.92 + hash(b.length, l) * .16); if (L === LOOK[3] || (l === 2 && L === LOOK[0])) if ((a[1] + c[1] + d[1]) / 3 > 6) q.lerp(C(0xffffff), .35); for (const p of [a, c, d]) { b.push(...p); cl.push(q.r, q.g, q.b); } };
    for (let i = 0; i < n; i++) for (const [A, B] of [[top, mid], [mid, bot]]) { f(A[i], B[i], B[i + 1]); f(A[i], B[i + 1], A[i + 1]); }
  });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(b, 3)); g.setAttribute('color', new T.Float32BufferAttribute(cl, 3)); g.setAttribute('aM', new T.Float32BufferAttribute(new Float32Array(b.length), 3)); g.computeVertexNormals(); return g;
}
/* ---------- небо ---------- */
// шум беремо з готової картинки: на телефоні одна вибірка дешевша за чотири обчислення
const NZ = { value: null };
function noiseTex() {
  const N = 16, S = 128, R = rng(41), g = Float32Array.from({ length: N * N }, () => R()), px = new Uint8Array(S * S * 4), s = v => v * v * (3 - 2 * v);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = x / S * N, v = y / S * N, i = Math.floor(u), j = Math.floor(v), a = s(u - i), b = s(v - j), q = (m, n) => g[(n % N) * N + m % N]; px.fill(Math.round(lerp(lerp(q(i, j), q(i + 1, j), a), lerp(q(i, j + 1), q(i + 1, j + 1), a), b) * 255), (y * S + x) * 4, (y * S + x) * 4 + 4); }
  const t = new T.DataTexture(px, S, S, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
const NOISE_GLSL = `uniform sampler2D uNz; float h21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float vn(vec2 p){ return texture2D(uNz, p * .0625).r; }`;
function sky(L) {
  return new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false, uniforms: { uNz: NZ, uTime: U.uTime, a: { value: C(L.top) }, b: { value: C(L.hor) }, g: { value: C(L.glow) }, d: { value: new T.Vector3(...L.gd).normalize() }, cl: { value: L.cloud }, st: { value: L.star || 0 }, au: { value: L.aurora || 0 }, fl: U.uFlash, lit: { value: C(L.sc) }, dk: { value: L.storm ? .45 : 1 } },
    vertexShader: 'varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .99999; }',
    fragmentShader: `varying vec3 v; uniform vec3 a, b, g, d, lit; uniform float cl, st, au, uTime, fl, dk; ${NOISE_GLSL}
void main(){ vec3 r = normalize(v); float y = max(r.y, 0.); vec3 c = mix(b, a, pow(smoothstep(-.02, .25, y), .8));
 float s = max(dot(r, d), 0.); c += g * (pow(s, 5.) * .34 + pow(s, 42.) * .5); c += vec3(1.1, .95, .7) * smoothstep(.9975, .9991, s) * step(st, .4) * step(.9, dk);
 vec2 p = r.xz / (y + .16) * 1.15 + uTime * .006; float n = vn(p) * .5 + vn(p * 2.1 + 4.) * .3 + vn(p * 4.4) * .2;
 float k = smoothstep(.62 - cl * .28, .86 - cl * .2, n) * smoothstep(.02, .16, y) * min(1., cl + .35); vec3 cc = mix(mix(b, a, .55) * .82, mix(vec3(1.), lit, .55), smoothstep(.45, .85, vn(p * 2.1 + d.xz * .22 + 4.)) * dk); c = mix(c, cc, k * .78);
 vec2 q = r.xz / (y + .35) * 46.; float t = h21(floor(q)); vec2 o = fract(q) - .5; c += st * (1. - k) * step(.93, t) * smoothstep(.2, .02, length(o)) * (.55 + .45 * sin(uTime * 2. + t * 90.)) * smoothstep(.05, .3, y);
 if (au > 0.) { float x = r.x * 3.2 + .6 * sin(r.x * 4. + uTime * .16); float e = .32 + .08 * sin(x * 1.6 + uTime * .11); float w = smoothstep(e - .02, e + .03, y) * smoothstep(e + .42, e + .06, y); w *= .5 + .5 * vn(vec2(x * 5.5, uTime * .3)); c += w * mix(vec3(.12, .95, .72), vec3(.62, .25, .95), smoothstep(e, e + .34, y)) * .62; }
 c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1.18) * 1.16; c += fl * vec3(.55, .58, .8) * (.4 + k); gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
  });
}
/* ---------- вода ---------- */
function water(L) {
  return new T.ShaderMaterial({
    fog: true, uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, { w: { value: C(L.water) }, a: { value: C(L.top) }, b: { value: C(L.hor) }, s: { value: new T.Vector3(...L.gd).normalize() }, g: { value: C(L.glow) }, sea: { value: L.sea || 0 }, lava: { value: L.lava || 0 } }]),
    vertexShader: `varying vec3 p; #include <fog_pars_vertex>
void main(){ p = (modelMatrix * vec4(position, 1.)).xyz; vec4 mvPosition = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mvPosition; #include <fog_vertex>
}`.replace(/ #include/g, '\n#include').replace(/> *\n?void/, '>\nvoid'),
    fragmentShader: `varying vec3 p; uniform vec3 w, a, b, s, g; uniform float uTime, sea, lava; ${NOISE_GLSL}
#include <common>
#include <fog_pars_fragment>
void main(){ vec2 q = p.xz * vec2(1., 1.5); float t = uTime; float n1 = vn(q * 1.3 + vec2(t * .5, t * .2)), n2 = vn(q * 2.7 - vec2(t * .35, -t * .3)), n3 = vn(q * 6. + t * .6);
 float fr = 1. / (1. + distance(cameraPosition, p) * .06); vec3 n = normalize(vec3((n1 - .5) * .5 + (n2 - .5) * .35, 1. / fr * .55, (n2 - .5) * .5 + (n3 - .5) * .25)); vec3 v = normalize(cameraPosition - p); float f = pow(1. - max(dot(n, v), 0.), 3.); vec3 r = reflect(-v, n);
 vec3 c = mix(w * (.62 + .5 * n1), mix(b, a, smoothstep(0., .5, abs(r.y))), f * .75 + .08); c += g * pow(max(dot(r, s), 0.), 60.) * 1.6;
 c = mix(c, vec3(.93, .97, 1.), smoothstep(.8, .94, n2 * .6 + n3 * .5) * mix(.4, .16, sea) * smoothstep(40., 8., distance(cameraPosition, p)));
 if (lava > .5) { float k = vn(q * .8 + vec2(t * .05, t * .03)) * .6 + vn(q * 2.2 - t * .06) * .4; c = mix(w * 1.5 + vec3(.5, .22, .02) * n1, vec3(.16, .05, .04), smoothstep(.46, .6, k)); c += w * .9 * smoothstep(.07, 0., abs(k - .5)); }
 gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <fog_fragment>
 }`
  });
}
/* ---------- рослини ---------- */
const GEOS = {
  fir(o) { const b = new Builder(o.seed), sn = o.snowy, w = v => Math.max(0, v.y) * .5; b.rod([0, 0, 0], [0, .5, 0], .07, 0x6b4a34, { n: 6 }); for (let j = 0; j < 4; j++) b.put(new T.ConeGeometry(.46 - j * .09, .62, 7, 1), b.at([0, .5 + j * .33, 0], [1, 1, 1], [.05 * (j % 2), j * 1.3, 0]), sn ? [0xd6e6ea, 0xe4eff2, 0xeef6f8, 0xffffff][j] : [0x3c6a40, 0x47794a, 0x568a52, 0x6b9c5c][j], { flat: true, vary: .12, wind: w, tint: y => sn ? (y < -.25 ? .5 : 1) : 1 }); return b.geo(); },
  tree(o) { const b = new Builder(o.seed), l = o.leaf || 0x6f9a48, w = v => Math.max(0, v.y - .3) * .5, c = C(l); b.rod([0, 0, 0], [.04, .75, 0], .075, 0x7a5638, { n: 6, top: .05 }); [[0, 1.12, 0, .95], [.32, .88, .1, .6], [-.3, .95, -.12, .62], [.05, 1.42, .05, .58]].forEach((q, j) => b.rock(q.slice(0, 3), [q[3], q[3] * .82, q[3]], c.clone().multiplyScalar(.86 + j * .1).getHex(), { wind: w, vary: .13 })); return b.geo(); },
  poplar(o) { const b = new Builder(o.seed), w = v => Math.max(0, v.y - .3) * .45; b.rod([0, 0, 0], [0, .5, 0], .06, 0x7a5638, { n: 6 }); b.rock([0, 1.25, 0], [.55, 1.9, .55], 0x6e8e3e, { wind: w, d: 1, vary: .14 }); b.rock([.03, 1.75, 0], [.36, 1.4, .36], 0x86a44a, { wind: w, vary: .12 }); return b.geo(); },
  palm(o) { const b = new Builder(o.seed), w = v => v.y * .5; let p = [0, 0, 0]; for (let j = 0; j < 5; j++) { const q = [j * j * .014 + .02, (j + 1) * .32, 0]; b.rod(p, q, .075 - j * .006, 0x9a7148, { n: 7, wind: w, vary: .12 }); p = q; } for (let j = 0; j < 8; j++) { const f = j / 8 * TAU, d = [Math.sin(f), Math.cos(f)]; b.beam(p, [p[0] + d[0] * .42, p[1] + .13, d[1] * .42], .13, 0x5d8f44, { d: .025, wind: w }); b.beam([p[0] + d[0] * .4, p[1] + .13, d[1] * .4], [p[0] + d[0] * .82, p[1] - .2, d[1] * .82], .1, 0x77a852, { d: .02, wind: w }); } for (let j = 0; j < 3; j++) b.ball([p[0] + Math.sin(j * 2.1) * .09, p[1] - .06, Math.cos(j * 2.1) * .09], .1, 0x7a4c28, { n: 7, k: 5 }); return b.geo(); },
  cactus(o) { const b = new Builder(o.seed), c = 0x5f8f56; b.rod([0, 0, 0], [0, .9, 0], .11, c, { n: 8, top: .1 }); b.ball([0, .9, 0], .2, c, { n: 8, k: 5 }); b.rod([.08, .4, 0], [.28, .46, 0], .06, c, { n: 7 }); b.rod([.28, .44, 0], [.28, .74, 0], .06, c, { n: 7 }); b.rod([-.08, .55, 0], [-.25, .6, 0], .05, c, { n: 7 }); b.rod([-.25, .58, 0], [-.25, .82, 0], .05, c, { n: 7 }); b.ball([0, 1.01, 0], .09, 0xe85a7a, { n: 6, k: 4 }); return b.geo(); },
  tuft(o) { const b = new Builder(o.seed); for (let j = 0; j < 5; j++) { const f = j * 1.26 + .3, x = Math.sin(f) * .06, z = Math.cos(f) * .06; b.put(new T.ConeGeometry(.026, .3, 3, 1), b.at([x * 1.5, .13, z * 1.5], [1, .8 + j % 3 * .2, 1], [z * 3.4, f, -x * 3.4]), o.tuft, { flat: true, vary: .14, wind: v => v.y * 2.2, tint: y => y > 0 ? 1.25 : .75 }); } return b.geo(); },
  fern(o) { const b = new Builder(o.seed); for (let j = 0; j < 6; j++) { const f = j / 6 * TAU; b.beam([0, .04, 0], [Math.sin(f) * .24, .2, Math.cos(f) * .24], .07, 0x558a48, { d: .015, wind: v => v.y }); b.beam([Math.sin(f) * .23, .2, Math.cos(f) * .23], [Math.sin(f) * .42, .1, Math.cos(f) * .42], .05, 0x6fa35a, { d: .012, wind: v => v.y }); } return b.geo(); },
  sun(o) { const b = new Builder(o.seed), w = v => v.y * .7; b.rod([0, 0, 0], [0, .72, 0], .018, 0x6d8c3a, { n: 5, wind: w }); b.box([.08, .36, 0], [.15, .015, .08], 0x7a9a42, { wind: w }); b.put(new T.CylinderGeometry(.15, .15, .025, 10), b.at([0, .76, .03], [1, 1, 1], [1.25, 0, 0]), 0xf6b820, { flat: true, wind: w }); b.put(new T.CylinderGeometry(.075, .08, .045, 8), b.at([0, .765, .045], [1, 1, 1], [1.25, 0, 0]), 0x5a3820, { flat: true, wind: w }); return b.geo(); },
  flower(o) { const b = new Builder(o.seed); for (let j = 0; j < 3; j++) { const x = Math.sin(j * 2.1) * .09, z = Math.cos(j * 2.1) * .09, h = .13 + j * .04, w = v => v.y * 2; b.rod([x, 0, z], [x, h, z], .007, 0x5f8a40, { n: 4, wind: w }); b.rock([x, h, z], [.07, .045, .07], 0xffffff, { d: 0, wind: w }); } return b.geo(); },
  rock(o) { const b = new Builder(o.seed); b.rock([0, .12, 0], [.6, .42, .5], o.rock); b.rock([.3, .06, .16], [.28, .22, .26], o.rock); return b.geo(); },
  crys(o) { const b = new Builder(o.seed); for (let j = 0; j < 4; j++) { const f = j * 1.7, s = [.9, .6, .5, .42][j], x = j ? Math.sin(f) * .16 : 0, z = j ? Math.cos(f) * .16 : 0; b.put(new T.CylinderGeometry(0, .1 * s + .04, .5 * s, 5), b.at([x, s * .72, z], [1, 1, 1], [z * 1.6, 0, -x * 1.6]), [0x9fd8ff, 0xc09cff, 0x8ff0e0, 0xe0a8ff][j], { flat: true, metal: .35, glow: .35, vary: .1 }); b.put(new T.CylinderGeometry(.1 * s + .04, .06 * s, .5 * s, 5), b.at([x * .7, s * .24, z * .7], [1, 1, 1], [z * 1.6, 0, -x * 1.6]), [0x7fb0f0, 0xa07ae0, 0x6fd0c8, 0xc088e8][j], { flat: true, metal: .35, glow: .25, vary: .1 }); } return b.geo(); },
  puff(o) { const b = new Builder(o.seed); [[0, 0, 0, 2], [1.1, -.1, .2, 1.4], [-1.1, -.15, -.1, 1.5], [.4, .4, -.3, 1.2], [-.5, .3, .4, 1.1]].forEach(q => b.rock(q.slice(0, 3), [q[3], q[3] * .62, q[3]], 0xfff4f0, { vary: .03, d: 2 })); return b.geo(); }
};
const SIZE = { fir: [1, 2.1], tree: [.9, 1.6], poplar: [1, 1.7], palm: [1, 1.6], cactus: [.7, 1.3], tuft: [.7, 1.5], fern: [.7, 1.3], sun: [.8, 1.3], flower: [.8, 1.4], rock: [.4, 1.5], crys: [.5, 1.9] };
const BIG = { fir: 1, tree: 1, poplar: 1, palm: 1, crys: 1, rock: 1, cactus: 1, sun: 1 };

/* ---------- частинки погоди ---------- */
function weather(L) {
  const kind = L.fly, n = { mote: 70, snow: 320, rain: 420, spark: 90, petal: 150 }[kind], g = new T.InstancedBufferGeometry(), R = rng(3), rain = kind === 'rain';
  g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = n;
  g.setAttribute('o', new T.InstancedBufferAttribute(Float32Array.from({ length: n * 4 }, R), 4));
  const col = L.fc || { mote: L.sc, snow: 0xffffff, rain: 0xb4c0e4, spark: L === LOOK[5] ? 0xffc860 : 0xa8f4ff }[kind];
  const m = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: kind === 'spark' || kind === 'mote' ? T.AdditiveBlending : T.NormalBlending, uniforms: { uTime: U.uTime, c: { value: C(col) } },
    vertexShader: `attribute vec4 o; varying vec2 u; varying float a; uniform float uTime; void main(){ u = position.xy; vec3 p = vec3(o.x * 14. - 7., o.y * 8., o.z * 15. - 7.); float t = uTime;` +
      { rain: 'p.y = mod(p.y - t * (9. + o.w * 3.), 8.) - 1.5; p.x -= p.y * .12;', snow: 'p.y = mod(p.y - t * (.5 + o.w * .4), 8.) - 1.; p.x += sin(t * .8 + o.w * 40.) * .4;', petal: 'p.y = mod(p.y - t * (.35 + o.w * .3), 7.) - .6; p.x = mod(p.x + 7. + t * .5 + sin(t * .9 + o.w * 40.) * .5, 14.) - 7.; p.z += cos(t * .7 + o.w * 30.) * .4;', spark: 'p.y = .2 + mod(p.y * .6 + t * .12 * (.4 + o.w), 4.2); p.x += sin(t * .6 + o.w * 40.) * .6; p.z += cos(t * .5 + o.w * 30.) * .5;', mote: 'p.y = .2 + mod(p.y + t * .1, 5.); p.x = mod(p.x + 7. + t * .25, 14.) - 7.;' }[kind] +
      `vec4 v = viewMatrix * vec4(p, 1.); a = ${kind === 'spark' ? '.45 + .55 * sin(t * 2.4 + o.w * 60.)' : kind === 'mote' ? '.28 * (.5 + .5 * sin(t + o.w * 60.))' : kind === 'rain' ? '.34' : '.85'}; a *= smoothstep(1., 3., -v.z); ${kind === 'petal' ? 'float w = t * (1.5 + o.w * 2.) + o.w * 60.; vec2 e = position.xy * vec2(.055, .034 * (.35 + .65 * abs(sin(w)))); v.xy += mat2(cos(w), sin(w), -sin(w), cos(w)) * e;' : ''} v.xy += position.xy * ${kind === 'petal' ? '0.' : rain ? 'vec2(.011, .22)' : kind === 'snow' ? '(.022 + .026 * o.w)' : '(.03 + .035 * o.w)'}; ${rain ? 'v.x += position.y * .026;' : ''} gl_Position = projectionMatrix * v; }`,
    fragmentShader: `varying vec2 u; varying float a; uniform vec3 c; void main(){ float d = ${rain ? '1. - abs(u.x)' : kind === 'petal' ? 'smoothstep(1., .8, length(u))' : 'smoothstep(1., .15, length(u))'}; gl_FragColor = vec4(c, d * a);\n#include <colorspace_fragment>\n}`
  });
  const q = new T.Mesh(g, m); q.frustumCulled = false; q.renderOrder = 5; return q;
}
function waterfall(L) {
  const g = new T.PlaneGeometry(1.7, 8, 1, 12), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i); P.setZ(i, y > 3 ? -(y - 3) * 1.2 : 0); }
  const m = new T.ShaderMaterial({ transparent: true, side: T.DoubleSide, uniforms: { uNz: NZ, uTime: U.uTime, w: { value: C(0x8fd4d0) } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec2 u; uniform float uTime; uniform vec3 w; ${NOISE_GLSL} void main(){ float n = vn(vec2(u.x * 9., u.y * 5. + uTime * 2.6)) * .6 + vn(vec2(u.x * 22., u.y * 9. + uTime * 4.)) * .4; vec3 c = mix(w, vec3(1.), smoothstep(.42, .72, n) + smoothstep(.16, 0., u.y)); float a = smoothstep(0., .1, u.x + (n - .5) * .1) * smoothstep(1., .9, u.x + (n - .5) * .1); gl_FragColor = vec4(c, a * .94);\n#include <colorspace_fragment>\n}` });
  return new T.Mesh(g, m);
}

U.uFlash = { value: 0 };
export class World {
  constructor(scene, density = 1) { this.scene = scene; this.density = density; NZ.value ||= noiseTex(); this.wm = modelMaterial(true); this.tm = modelMaterial(false); this.fm = modelMaterial(true, 0, true); this.gm = modelMaterial(false, 0, true); this.root = null; this.flash = 0; this.next = 4; }
  dispose() { if (!this.root) return; this.scene.remove(this.root); this.root.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && ![this.wm, this.tm, this.fm, this.gm].includes(o.material)) o.material.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.isLight && o.shadow) o.shadow.dispose(); }); this.root = null; }
  build(i) {
    if (this.root && this.i === i) return; // той самий краєвид не перебудовуємо
    this.dispose(); const L = this.L = LOOK[i], seed = i * 13.7 + 2, H = this.H = heightFn(L, seed), R = rng(i * 97 + 11), root = this.root = new T.Group(); this.scene.add(root); this.i = i;
    this.scene.fog = new T.FogExp2(L.fog, L.fd);
    const sun = this.sun = new T.DirectionalLight(L.sc, L.si); sun.position.set(...L.sun).multiplyScalar(16); sun.target.position.set(0, 0, 0); sun.castShadow = true;
    const s = sun.shadow; s.camera.left = -7.5; s.camera.right = 7.5; s.camera.top = 8.5; s.camera.bottom = -8.5; s.camera.near = 1; s.camera.far = 34; s.bias = -.0006; s.normalBias = .035; s.radius = 2.5; s.intensity = .88; root.add(sun, sun.target);
    this.hemi = new T.HemisphereLight(L.sky, L.gr, L.hi); root.add(this.hemi); this.si = L.si; this.hiI = L.hi;
    U.uSkyT.value.set(L.top); U.uSkyH.value.set(L.hor); U.uGrd.value.set(L.gr); U.uSunC.value.set(L.sc).multiplyScalar(L.si * .5); U.uGlow.value = L.night ? .7 : .25; U.uWind.value = L.storm ? 2.4 : 1; U.uFlash.value = 0;
    const add = (g, m, sh = 1, cast = 0) => { const q = new T.Mesh(g, m); q.receiveShadow = !!sh; q.castShadow = !!cast; root.add(q); return q; };
    const sk = add(new T.SphereGeometry(140, 24, 16), sky(L), 0); sk.renderOrder = 2; // небо малюємо останнім: лише там, де його видно
     sk.frustumCulled = false; this.sky = sk;
    add(terrain(L, H, i + 1), this.gm); add(mountains(L, seed), this.gm, 0).renderOrder = 1;
    if (L.water) { const w = water(L); w.uniforms.uTime = U.uTime; w.uniforms.uNz = NZ; const q = add(new T.PlaneGeometry(130, 90).rotateX(-Math.PI / 2), w, 0); q.position.set(0, L.wy, -26); q.renderOrder = 1; }
    if (L.earth) { const m = new T.ShaderMaterial({ fog: false, uniforms: { uNz: NZ, uTime: U.uTime }, vertexShader: 'varying vec3 n, p; void main(){ n = normalize(normalMatrix * normal); p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 n, p; uniform float uTime; ${NOISE_GLSL} void main(){ vec3 q = normalize(p); vec2 u = vec2(atan(q.x, q.z) * 2.4 + uTime * .01, q.y * 3.); float l = vn(u) * .6 + vn(u * 2.3 + 3.) * .4, c = vn(u * 1.7 + vec2(uTime * .02, 9.)) * .55 + vn(u * 4.2) * .45; vec3 k = mix(vec3(.05, .2, .55), vec3(.18, .42, .16), smoothstep(.5, .56, l)); k = mix(k, vec3(.95), smoothstep(.54, .7, c)); float d = smoothstep(-.15, .6, dot(n, normalize(vec3(.7, .45, .55)))); gl_FragColor = vec4(k * (.04 + d) + vec3(.25, .5, 1.) * pow(1. - max(n.z, 0.), 2.5) * (.2 + d * .8), 1.);\n#include <colorspace_fragment>\n}` }); const e = add(new T.SphereGeometry(7.5, 28, 20), m, 0); e.position.set(-15, 23, -92); e.rotation.set(.3, 0, .35); e.renderOrder = 1; }
    if (L.fall) { const w = waterfall(L), hx = 2.35; w.position.set(3.1, 1.6, -7.4); w.scale.set(1.15, .92, 1); root.add(w); }
    // рослини
    const D = new T.Object3D(), col = new T.Color(), o = { seed: i + 3, snowy: L.flora.snowy, leaf: L.leaf, tuft: C(L.g2).multiplyScalar(.95).getHex(), rock: L.r2 };
    for (const [k, n0] of Object.entries(L.flora)) {
      if (!GEOS[k] || !n0) continue; const big = BIG[k], n = Math.round(n0 * (big ? 1 : this.density)); const m = new T.InstancedMesh(GEOS[k](o), k === 'crys' ? this.wm : this.fm, n); let c = 0, tries = 0; const [s0, s1] = SIZE[k];
      while (c < n && tries++ < n * 40) {
        const near = !big && R() < .5, x = near ? (R() - .5) * 9 : (R() - .5) * (big ? 30 : 16), z = near ? (R() < .3 ? 5.2 + R() * 2.6 : -6 + R() * 8) : (big ? -26 + R() * 27.5 : -11 + R() * 13);
        const y = H(x, z), sl = Math.abs(H(x + .25, z) - H(x - .25, z)) + Math.abs(H(x, z + .25) - H(x, z - .25)); if (sl > (k === 'rock' ? .9 : .42) || y < L.wy + .15 || y < -1.6) continue;
        const inPlate = Math.abs(x) < PLATE.x + (big ? .5 : -.2) && z > PLATE.z0 - (big ? .9 : .1) && z < 1.6; if (inPlate) continue; if (z > 4.6 && (Math.hypot(x, z - LZ) < 1.15 || big)) continue; if (big && k !== 'rock' && Math.abs(x) < 5.2 && z > .6) continue;
        const sc = (s0 + R() * (s1 - s0)) * (big && k !== 'rock' && z < -12 ? 1.35 : 1); D.position.set(x, y - .03, z); D.rotation.set(0, R() * TAU, 0); D.scale.set(sc, sc * (.9 + R() * .25), sc); D.updateMatrix(); m.setMatrixAt(c, D.matrix);
        if (k === 'flower') col.set(L.fl[R() * L.fl.length | 0]); else col.setScalar(.86 + R() * .28); m.setColorAt(c, col); c++;
      }
      m.count = c; m.userData.n = big ? 0 : c; m.castShadow = !!big; m.receiveShadow = true; m.frustumCulled = false; root.add(m);
    }
    // передній план: каміння й кущі обабіч метальника
    const b = new Builder(i + 70); for (let j = 0; j < 7; j++) { const s = j % 2 ? 1 : -1, x = s * (1.35 + (j >> 1) * .28 + R() * .2), z = LZ - .9 + (j >> 1) * .5; b.rock([x, H(x, z) + .08, z], [.4 + R() * .3, .3 + R() * .3, .4 + R() * .3], L.r2, { r: [0, R() * 6, 0] }); } add(b.geo(), this.tm, 1, 1);
    if (L.clouds) { const m = new T.InstancedMesh(GEOS.puff(o), this.wm, 90); for (let j = 0; j < 90; j++) { const f = j / 90, z = 3.4 - f * 44, w = 5 + f * 34; D.position.set((R() - .5) * 2 * w, -4.2 - R() * 1.2 + (j < 14 ? .8 : 0), j < 14 ? 3.4 + (R() - .5) : z); const s = 1 + f * 2.4 + R() * .6; D.scale.set(s * 1.3, s, s); D.rotation.set(0, R() * 6, 0); D.updateMatrix(); m.setMatrixAt(j, D.matrix); } m.frustumCulled = false; root.add(m); }
    this.fly = weather(L); root.add(this.fly); this.fly.userData.n = this.fly.geometry.instanceCount; this.detail(this.lod);
    this.next = 3;
  }
  // k: скільки дрібної трави й снігу лишати на слабкому пристрої
  detail(k = 1) { this.lod = k; if (!this.root) return; for (const m of this.root.children) if (m.isInstancedMesh && m.userData.n) m.count = Math.round(m.userData.n * k); this.fly.geometry.instanceCount = Math.round(this.fly.userData.n * k); }
  // висота, на якій лежать уламки
  ground(x, z) { return Math.abs(x) < PLATE.x - .1 && z > PLATE.z0 && z < 1.3 ? Math.max(0, this.H(x, z)) : this.H(x, z); }
  update(dt) {
    if (this.L.storm) { this.next -= dt; if (this.next < 0) { this.next = 5 + Math.random() * 7; this.flash = 1; this.onFlash && this.onFlash(); } this.flash = Math.max(0, this.flash - dt * 2.6); const f = this.flash > 0 ? this.flash * (Math.sin(this.flash * 26) * .35 + .65) : 0; U.uFlash.value = f; this.hemi.intensity = this.hiI + f * 2.6; }
  }
}
