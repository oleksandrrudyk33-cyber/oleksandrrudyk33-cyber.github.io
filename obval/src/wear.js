// Вигляд за монети: слід снаряда й фарба метальника. На силу не впливає.
import * as T from 'three';
import { U } from './geo.js';
const rnd = (a, b) => a + Math.random() * (b - a), v = new T.Vector3(), c = new T.Color(), pick = a => a[Math.random() * a.length | 0];
const hue = (h, l = .6) => c.setHSL(((h % 1) + 1) % 1, .95, l).getHex(), RAIN = t => hue(t * .8);
// add(точка, швидкість, розмір, приріст, життя, колір, непрозорість, твердість, тяжіння)
export const TRAILS = [
  { n: 'Звичайний', p: 0, f: (P, p, t, era) => { if (era > 1) P.add(p, v.set(0, .1, 0), .06, .14, .5, era === 5 ? 0xa8eef4 : 0xe8e2d8, .28); } },
  { n: 'Іскри', p: 150, f: (P, p) => { for (let i = 0; i < 2; i++) P.add(p, v.set(rnd(-.5, .5), rnd(-.3, .6), rnd(-.3, .5)), rnd(.018, .036), 0, rnd(.3, .6), pick([0xffd060, 0xffa030, 0xfff0b0]), 1, 1, 2.5); } },
  { n: 'Листя', p: 300, f: (P, p) => P.add(p, v.set(rnd(-.5, .5), rnd(-.1, .5), rnd(-.3, .4)), rnd(.035, .06), 0, rnd(.7, 1.1), pick([0x8fc04a, 0xe09030, 0xd8582c, 0xf0c040]), .7, 1, 1.4) },
  { n: 'Бульки', p: 450, f: (P, p) => { if (Math.random() < .7) P.add(p, v.set(rnd(-.3, .3), rnd(.1, .6), rnd(-.2, .3)), rnd(.03, .09), .03, rnd(.6, 1.1), pick([0xa8f0ff, 0xd8c8ff, 0xc8ffe8]), .35, 1, -.5); } },
  { n: 'Хуртовина', p: 600, f: (P, p) => { P.add(p, v.set(rnd(-.2, .2), .05, rnd(-.1, .2)), .08, .2, .6, 0xdff4ff, .4); for (let i = 0; i < 2; i++) P.add(p, v.set(rnd(-.7, .7), rnd(-.5, .5), rnd(-.5, .5)), rnd(.014, .03), 0, rnd(.5, .9), 0xffffff, .9, 1, .7); } },
  { n: 'Полум’я', p: 900, f: (P, p) => { P.add(p, v.set(rnd(-.2, .2), rnd(.1, .5), rnd(-.1, .2)), .13, -.1, .34, pick([0xff8a20, 0xffb030, 0xff5a18]), .8, 1); P.add(p, v.set(0, .3, 0), .08, .22, .7, 0x5a4440, .3); } },
  { n: 'Веселка', p: 1300, burst: 16, f: (P, p, t) => { for (let i = 0; i < 2; i++) P.add(p, v.set(0, .02, 0), .085, -.05, .75, RAIN(t + i * .03), .65, 1); } },
  { n: 'Феєрверк', p: 2000, burst: 42, f: (P, p, t) => { for (let i = 0; i < 2; i++) P.add(p, v.set(rnd(-.9, .9), rnd(-.6, .9), rnd(-.6, .6)), rnd(.018, .034), 0, rnd(.35, .7), hue(Math.random()), 1, 1, 1.6); } }
];
export function burst(P, p, k) { const n = TRAILS[k].burst || 0, h = Math.random(); for (let i = 0; i < n; i++) { const f = Math.random() * 6.283, y = rnd(-1, 1), s = Math.sqrt(1 - y * y), w = k === 7 ? 3.6 : 2.4; P.add(p, v.set(Math.cos(f) * s * w, y * w + 1, Math.sin(f) * s * w), rnd(.022, .036), 0, rnd(.5, .95), k === 7 ? hue(h + (i % 3) * .12, .62) : hue(i / n), 1, 1, 3); } }
export const PAINTS = [
  { n: 'Рідна', p: 0 }, { n: 'Вишня', p: 200, c: 0x9c2038 }, { n: 'Смарагд', p: 300, c: 0x12805a }, { n: 'Ніч', p: 400, c: 0x24306e },
  { n: 'Перлина', p: 700, c: 0xe8e0f0, g: .35 }, { n: 'Рожева', p: 900, c: 0xe86a9c }, { n: 'Золото', p: 1800, c: 0xf0a820, g: 1 }, { n: 'Мінлива', p: 3000, c: 0xffffff, g: 2 }
];
export function paint(k, person) { const q = PAINTS[k]; c.set(q.c || 0); U.uPaint.value.set(c.r, c.g, c.b, q.c === undefined || person ? 0 : .86); U.uGilt.value = person ? 0 : q.g || 0; }
