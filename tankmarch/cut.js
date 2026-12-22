'use strict';
/* Розріз командирського танка: маленька окрема 3D-сцена у вікні #cutBox. Перед машини праворуч, як у 2D-версії. */
const cut = (() => {
  const sc = new T3.Scene(), cam2 = new T3.PerspectiveCamera(27, 1.7, .5, 60), h = new T3.HemisphereLight(0xfff3dc, 0x6c6f52, .95), s = new T3.DirectionalLight(0xffe2b4, .75); s.position.set(4, 7, 8); sc.add(h, s);
  const mat = (o = {}) => new T3.MeshLambertMaterial(Object.assign({ vertexColors: true, flatShading: true }, o));
  const add = (parts, x = 0, y = 0, z = 0, m = mat()) => { const o = new T3.Mesh(model(parts), m); o.position.set(x, y, z); sc.add(o); return o; };
  add([[Box(60, 30, .1), 0x2b3323, TR(0, 5, -6), 0], [Box(60, .1, 14), 0x4a452f, TR(0, 0, 0), 0]]);
  // ходова
  const wh = [-2.55, -1.55, -.55, .45, 1.45, 2.45].map(x => add([[Cyl(.44, .44, .5, 14), 0x4a4f3a, TR(0, 0, 0, PI / 2)], [Cyl(.3, .3, .54, 10), 0x737b52, TR(0, 0, 0, PI / 2)], [Box(.56, .1, .56), 0x565d3e]], x, .5, 1.5));
  add([[Box(6.4, .1, .6), 0x2d2f27, TR(0, .06, 0)], [Box(6.7, .1, .6), 0x2d2f27, TR(0, 1.02, 0)], [Box(.1, .75, .6), 0x2d2f27, TR(3.52, .62, 0, 0, 0, -.5)], [Box(.1, .75, .6), 0x2d2f27, TR(-3.5, .62, 0, 0, 0, .5)]], 0, 0, 1.45);
  // броня: дальній борт і контури перетину
  const sh = 0x46522f, ed = 0x83914f, W = {};
  add([[Box(6.6, 1.35, .15), sh, TR(-.2, 1.75, -1.3)], [Box(3.2, .95, .15), sh, TR(-.1, 2.95, -1.15)], [Box(6.9, .14, 2.6), 0x4d5736, TR(-.1, 1.06, 0)]]);
  W.f = add([[Box(.34, 1.35, 1.5), ed, TR(3.35, 1.78, -.5, 0, 0, .82)], [Box(.4, .95, 1.4), ed, TR(1.65, 2.92, -.5, 0, 0, .3)]]); W.r = add([[Box(.2, 1.4, 1.5), ed, TR(-3.5, 1.75, -.5)], [Box(.2, .9, 1.4), ed, TR(-1.75, 2.92, -.5, 0, 0, -.12)]]);
  W.t = add([[Box(1.75, .13, 1.5), ed, TR(-2.62, 2.45, -.5)], [Box(1.1, .13, 1.5), ed, TR(2.3, 2.45, -.5)], [Box(3.2, .14, 1.4), ed, TR(-.1, 3.42, -.5)], [Cyl(.34, .36, .16, 9), 0x59633a, TR(-.55, 3.55, -.4)]]); W.s = add([[Box(6.6, .16, .16), ed, TR(-.1, 1.06, .85)]]);
  // модулі: світлі моделі, стан фарбує множником
  const L = 0xdadccf, mod = {}, mk = (k, parts, x, y, z) => { const m = add(parts, x, y, z, mat()); mod[k] = { m, x, y, z, c: [1, 1, 1] }; };
  mk('engine', [[Box(1.5, .95, 1.3), L], ...[0, 1, 2, 3].map(i => [Box(.16, .2, 1.36), 0xaaa996, TR(-.55 + i * .37, .55, 0)]), [Cyl(.34, .34, .1, 12), 0x9a9a88, TR(.2, .05, .7, PI / 2)], [Cyl(.09, .09, 1.5, 7), 0x8c8c7a, TR(0, -.3, .7, 0, 0, PI / 2)]], -2.55, 1.72, 0);
  mk('fuel', [[Cyl(.4, .4, 1, 12), L], [Cyl(.42, .42, .1, 12), 0xa8a793, TR(0, .25, 0)], [Cyl(.42, .42, .1, 12), 0xa8a793, TR(0, -.25, 0)]], -1.3, 1.68, .2);
  mk('ammo', [[Cyl(.95, .95, .14, 18), L, TR(0, -.42, 0)], [Cyl(.14, .14, .7, 8), 0xa8a793, TR(0, -.1, 0)]], .15, 1.62, 0);
  const shells = [...Array(10)].map((_, i) => { const a = i / 10 * TAU; return add([[Cyl(.1, .1, .5, 7), 0xe9c04a], [Cone(.1, .24, 7), 0xb9572e, TR(0, .37, 0)]], .15 + Math.cos(a) * .72, 1.55, Math.sin(a) * .72); });
  mk('gun', [[Box(.85, .46, .5), L], [Cyl(.15, .17, 3.6, 9), 0xc4c6b4, TR(2.2, .03, 0, 0, 0, PI / 2)], [Cyl(.24, .24, .5, 9), 0xc4c6b4, TR(2.4, .03, 0, 0, 0, PI / 2)], [Cyl(.2, .2, .2, 9), 0x8c8c7a, TR(3.95, .03, 0, 0, 0, PI / 2)]], 1.3, 2.86, 0);
  mk('auto', [[Box(.3, 1.35, .4), L], [Box(.6, .22, .4), 0xa8a793, TR(.2, .55, 0)]], -1.05, 2.5, .2);
  const man = () => add([[Stack([[-.35, ell(.2, .17, 0, 8)], [.15, ell(.27, .2, 0, 8)], [.32, ell(.16, .13, 0, 8)]]), 0xe4e6cf], [Box(.55, .16, .3), 0xc9ccb4, TR(.24, -.32, .05)], [Box(.16, .4, .22), 0xc9ccb4, TR(.5, -.5, .05)], [Box(.42, .12, .12), 0xe4e6cf, TR(.26, .05, .2, 0, 0, -.2)], [Ball(.18, 1), 0xffdcb8, TR(.02, .5, 0)], [Stack([[.52, ell(.21, .21, 0, 8)], [.7, ell(.16, .16, 0, 8)]]), 0x9aa07c]], 0, 0, 0, mat());
  const crewM = {}; for (const [k, x, y] of [['driver', 2.15, 1.72], ['gunner', .55, 2.55], ['commander', -.35, 2.72], ['loader', -1.05, 2.55]]) { const m = man(); m.position.set(x, y, .55); m.scale.setScalar(.95); crewM[k] = { m, x, y, z: .55 }; }
  const flames = [...Array(5)].map((_, i) => { const m = new T3.Mesh(Cone(.24, .9, 6), new T3.MeshBasicMaterial({ color: i % 2 ? 0xffb52e : 0xff6a1c })); m.position.set(-3 + i * .32, 2.6, .5); sc.add(m); return m; });
  const arrows = [...Array(4)].map(() => { const m = new T3.Mesh(model([[Cone(.26, .7, 7), 0xffffff, TR(0, .35, 0, PI)], [Cyl(.09, .09, 1.1, 6), 0xffffff, TR(0, 1.2, 0)]]), new T3.MeshBasicMaterial({ transparent: true })); m.visible = false; sc.add(m); return m; });
  const eraB = [...Array(6)].map((_, i) => add([[Box(.16, .3, 1), 0xd9a045]], 3.05 + i * .13, 2.38 - i * .17, -.2)); eraB.forEach(b => b.rotation.z = .82);
  const col = hp => hp <= 0 ? [.2, .19, .18] : hp > 66 ? [.93, .97, .8] : hp > 33 ? [1, .74, .24] : [1, .32, .2], tmp = new T3.Color();
  const paint = (o, hp, fl, t) => { const c = col(hp), f = fl > 0 && Math.floor(t * 12) % 2 === 0 ? .75 : 0; o.material.color.lerp(tmp.setRGB(...c), .25); o.material.emissive.setRGB(f, f * .85, f * .6); };
  const DIR = { f: [4.5, 1.9, .4, -PI / 2], r: [-4.3, 1.9, .4, PI / 2], t: [.1, 3.6, .4, 0], b: [0, .2, 1.8, PI], s: [.2, 1.7, 1.9, -.4] };
  let spin = 0;
  return {
    mod, crewM, cam2,
    pos(k) { const o = mod[k] || crewM[k]; return v1.set(o.x, o.y + (crewM[k] ? .85 : .1), o.z + .5); },
    draw(box, big, t, dt) {
      const T = G.T; if (!T || box.width < 40) return; const loader = !!TANKS[T.kind].loader;
      for (const k in mod) { const q = T.mod[k]; mod[k].m.visible = !!q; if (q) paint(mod[k].m, q.hp, q.fl, t); }
      for (const k in crewM) { const c = crewOf(k); crewM[k].m.visible = !!c; if (c) { paint(crewM[k].m, c.alive ? c.hp : 0, c.fl, t); crewM[k].m.rotation.z = damp(crewM[k].m.rotation.z, c.alive ? Math.sin(t * 2 + crewM[k].x) * .02 : -.5, 5, dt); } }
      const wear = w => w > .85 ? [1, 1, 1] : w > .7 ? [1.3, .95, .5] : [1.3, .5, .35]; for (const k in W) W[k].material.color.setRGB(...wear(T.wear[k]));
      const tot = T.ammo[0] + T.ammo[1], ns = Math.ceil(tot / (T.cap.ammo[0] + T.cap.ammo[1]) * 10); shells.forEach((m, i) => m.visible = i < ns);
      eraB.forEach((m, i) => m.visible = i < T.era.f); flames.forEach((m, i) => { m.visible = T.fire > 0; m.scale.set(1, .7 + .6 * Math.abs(Math.sin(t * 9 + i * 2)), 1); });
      spin -= T.v * K * dt / .5; wh.forEach(m => m.rotation.z = spin); mod.gun.m.position.x = 1.3 - T.recoil * .5;
      let i = 0; for (const f of T.fl) if (f.age < 1.3 && i < 4) { const a = arrows[i++], d = DIR[f.sec], k = Math.min(1, f.age * 5), o = 1 - k; a.visible = true; a.position.set(d[0] + Math.sin(-d[3]) * -o * 2.4, d[1] + Math.cos(d[3]) * o * 2.4, d[2]); a.rotation.z = d[3]; a.material.color.set(f.res === 'pen' ? 0xff4a30 : f.res === 'era' ? 0xffa030 : f.res === 'net' ? 0x66ddff : 0xffffff); a.material.opacity = 1 - f.age / 1.3; } for (; i < 4; i++) arrows[i].visible = false;
      const as = box.width / box.height; cam2.aspect = as; cam2.fov = as > 1.65 ? 25 : 25 * 1.65 / as; cam2.position.set(.5 + Math.sin(t * .3) * .35, 3.1, 11.4); cam2.lookAt(.45, 1.95, 0); cam2.updateProjectionMatrix();
      const y = ren.domElement.clientHeight - box.bottom; ren.setViewport(box.left, y, box.width, box.height); ren.setScissor(box.left, y, box.width, box.height); ren.setScissorTest(true); ren.clearDepth(); const sh0 = ren.shadowMap.autoUpdate; ren.shadowMap.autoUpdate = false; ren.render(sc, cam2); ren.shadowMap.autoUpdate = sh0; ren.setScissorTest(false);
    }
  };
})();
