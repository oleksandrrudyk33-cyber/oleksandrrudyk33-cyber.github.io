'use strict';
/* «Вище»: небо, планета, острів, хмари, усе, що трапляється в польоті. Моделі й шейдери зроблені кодом. */
(() => {
const T = window.THREE, V = window.VY; if (!T) return;
const { clamp, lerp, sst } = V, PI = Math.PI, TAU = PI * 2;
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = (x, y = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function noise(x, y = 0) { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); }
const V3 = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);

/* ---------- спільні уніформи ---------- */
const U = { uT: { value: 0 }, uN: { value: null }, uSun: { value: V3(0, .13, -1) }, uH: { value: .02 }, uK: { value: 0 }, uDip: { value: 0 }, uRot: { value: new T.Vector2(1, 0) }, uFog: { value: .006 }, uLow: { value: 1 },
  uAur: { value: 0 }, uFlash: { value: 0 }, uFlame: { value: V3() }, uFlameP: { value: V3() }, uInv: { value: new T.Matrix4() }, uPx: { value: 800 }, uMist: { value: 0 } };
/* безшовна текстура шуму: rg — нахил, b — хмарний шум, a — комірки */
{
  const N = 256, h = new Float32Array(N * N), d = new Uint8Array(N * N * 4);
  const pn = (x, y, f, sd) => { const X = x / N * f, Y = y / N * f, i = Math.floor(X), j = Math.floor(Y); let u = X - i, v = Y - j; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10); const g = (a, b) => hash((a % f) + sd * 91, (b % f) + sd * 17); return lerp(lerp(g(i, j), g(i + 1, j), u), lerp(g(i, j + 1), g(i + 1, j + 1), u), v); };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] = pn(x, y, 5, 1) * .46 + pn(x, y, 11, 2) * .27 + pn(x, y, 23, 3) * .16 + pn(x, y, 53, 4) * .11;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = (y * N + x) * 4, gx = h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N], gy = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x];
    d[k] = clamp(.5 + gx * 6) * 255; d[k + 1] = clamp(.5 + gy * 6) * 255; d[k + 2] = clamp((h[y * N + x] - .22) * 1.8) * 255; d[k + 3] = hash(x, y + 999) * 255;
  }
  const t = new T.DataTexture(d, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.uN.value = t;
}

/* ---------- колір неба: захід сонця внизу, тонка смужка повітря згори ---------- */
const SKY = `
uniform vec3 uSun; uniform float uK,uDip,uFlash;
vec3 ramp(float t,float s){ vec3 c=mix(mix(vec3(.86,.60,.66),vec3(1.,.74,.36),s),mix(vec3(.74,.58,.72),vec3(1.,.52,.36),s),smoothstep(0.,.10,t));
 c=mix(c,mix(vec3(.55,.62,.76),vec3(.95,.62,.56),s),smoothstep(.07,.24,t)); c=mix(c,vec3(.29,.60,.66),smoothstep(.17,.50,t)); return mix(c,vec3(.075,.28,.44),smoothstep(.38,1.05,t)); }
vec3 skyc(vec3 d){ float e=asin(clamp(d.y,-1.,1.))+uDip; float t=max(e,0.)/mix(1.05,.10,uK); float s=.5+.5*dot(normalize(d.xz+vec2(1e-4)),normalize(uSun.xz)); s*=s;
 vec3 c=ramp(t,s); c=mix(c,vec3(.010,.015,.042),uK*smoothstep(.12,1.15,t)); c+=vec3(.16,.42,.75)*uK*.55*exp(-t*2.6)*(1.-s*.7);
 float a=max(dot(d,uSun),0.); c+=vec3(1.,.62,.30)*(pow(a,9.)*.20*(1.-.6*uK)+pow(a,90.)*.45); return c+uFlash*vec3(.7,.75,.9); }`;
const skyMat = new T.ShaderMaterial({
  uniforms: U, depthWrite: false, depthTest: true,
  vertexShader: `varying vec3 vD; uniform mat4 uInv; void main(){ vec4 a=uInv*vec4(position.xy,1.,1.); vD=a.xyz/a.w-cameraPosition; gl_Position=vec4(position.xy,.99999,1.); }`,
  fragmentShader: `precision highp float; ${SKY}
uniform sampler2D uN; uniform float uT,uH,uAur,uLow; uniform vec2 uRot; varying vec3 vD;
const float R=1500.;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 rot(vec2 p){ return vec2(p.x*uRot.x-p.y*uRot.y,p.x*uRot.y+p.y*uRot.x); }
void main(){ vec3 d=normalize(vD); vec3 c=skyc(d); float b=d.y*(R+uH), q=uH*(2.*R+uH), disc=b*b-q;
 vec2 dr=rot(d.xz);
 if(d.y<0.&&disc>0.){ float t=q/(-b+sqrt(disc)); vec2 p=dr*t; vec3 n=normalize(vec3(d.x*t,R+uH+d.y*t,d.z*t));
  float lod=1./(1.+t*.03);
  vec4 A=texture2D(uN,p*.0031+.13), B=texture2D(uN,p*.017+.4), C=texture2D(uN,p*.11), D=texture2D(uN,p*1.7+uT*.004), E=texture2D(uN,p*9.-uT*.03);
  float coast=p.x*.55+p.y*.83-17.+(A.b-.5)*150.*smoothstep(6.,90.,length(p))+(B.b-.5)*16.+(C.b-.5)*2.5; float land=smoothstep(-.25,.25,coast);
  float isl=smoothstep(.05,-.05,.62-texture2D(uN,p*.006+.7).b)*smoothstep(60.,130.,length(p)); land=max(land,isl);
  /* суходіл: лани, ліси, річка */
  vec2 f=mat2(.94,.34,-.34,.94)*p*.55; vec2 id=floor(f); float cell=h21(id); vec2 g=abs(fract(f)-.5); float fk=lod*smoothstep(.0,.25,uH);
  vec3 L=mix(vec3(.24,.40,.22),vec3(.52,.49,.27),smoothstep(.3,.75,B.b)); L=mix(L,mix(vec3(.62,.50,.24),vec3(.30,.42,.22),step(.45,cell))*(.8+.4*h21(id+9.)),fk*.75*smoothstep(.50,.46,max(g.x,g.y)));
  L=mix(L,vec3(.13,.24,.18),smoothstep(.55,.72,C.b*.55+B.b*.5)); L=mix(L,vec3(.60,.52,.44),smoothstep(.62,.9,A.b)*.5);
  float riv=abs(B.r-.5+(A.g-.5)*.8); float rv=smoothstep(.02,.006,riv)*land;
  /* море */
  vec2 w=((C.rg-.5)*.5*lod+(D.rg-.5)*.9/(1.+t*.25)+(E.rg-.5)*1.1/(1.+t*1.6)); vec3 nn=normalize(n+vec3(w.x,0.,w.y)*.55); vec3 rf=reflect(d,nn); rf.y=abs(rf.y);
  float fr=.04+.96*pow(1.-max(dot(-d,nn),0.),5.); vec3 S=mix(mix(vec3(.045,.20,.27),vec3(.015,.17,.36),uK)+.05*B.b,skyc(rf)*.92,clamp(fr,0.,.85)*(1.-uK*.55)); float sp=max(dot(rf,uSun),0.); S+=vec3(1.,.66,.36)*(pow(sp,120.)*1.5+pow(sp,14.)*.16);
  float day=dot(n,uSun); float dl=smoothstep(-.16,.16,day); vec3 Lt=mix(vec3(.10,.13,.26),mix(vec3(1.18,.80,.60),vec3(1.1,1.0,.92),uK*.6),dl);
  L*=Lt; vec3 G=mix(S*mix(.35,1.,dl),L,land*(1.-rv)); G=mix(G,mix(vec3(.10,.22,.30),vec3(.95,.62,.42),pow(sp,6.)*.6+.12),rv*.8);
  /* вогні міст на нічному боці */
  float ci=smoothstep(.60,.86,B.b*.6+C.b*.5)*land; float li=step(.80,texture2D(uN,p*.9).a)*ci; G+=vec3(1.,.72,.36)*(li*1.2+ci*.22)*(1.-dl)*smoothstep(4.,30.,uH);
  /* хмари під нами */
  float ch=smoothstep(2.,12.,uH); float cn=texture2D(uN,p*.009+vec2(uT*.0006,0.)).b*.6+texture2D(uN,p*.033+.2).b*.32+C.b*.16; cn+=(D.b-.5)*.07; float cl=smoothstep(.50,.84,cn)*ch; float c2=texture2D(uN,p*.009+uSun.xz*.006+vec2(uT*.0006,0.)).b;
  vec3 Cc=mix(vec3(.58,.50,.62),mix(vec3(1.,.82,.70),vec3(1.05),uK*.7),clamp(.62+(cn-c2)*1.1,0.,1.))*mix(.22,1.,dl); G=mix(G,Cc,cl*.88);
  /* повітря між нами й землею */
  float fg=1.-exp(-t/mix(26.,430.,clamp(uH/60.,0.,1.))); vec3 hz=skyc(normalize(vec3(d.x,-sin(uDip)*.999,d.z))); float dn=.35+.65*dl; vec3 air=mix(hz*.9,vec3(.34,.62,.86)*dn,uK*.62); float eg=disc/(b*b); if(eg<.0012) c=air; else c=mix(G,air,clamp(max(fg*mix(1.,.66,uK),1.-smoothstep(0.,.02,eg)),0.,1.));
 } else {
  float e=asin(clamp(d.y,-1.,1.))+uDip;
  /* зорі */
  float st=max(uK,.45*smoothstep(.45,.9,d.y)); if(st>.01){ vec2 sq=vec2(atan(dr.x,-dr.y)*34.,d.y*46.); for(int i=0;i<2;i++){ vec2 id=floor(sq); float r=h21(id+float(i)*31.); vec2 o=fract(sq)-.5-(vec2(h21(id+7.),h21(id+19.))-.5)*.7; float tw=.75+.25*sin(uT*1.7+r*90.); c+=mix(vec3(1.,.86,.70),vec3(.80,.90,1.),h21(id+3.))*step(.80,r)*smoothstep(.10*(.35+r*.65),0.,length(o))*tw*st*(r-.74)*4.6*smoothstep(0.,.10,e); sq=sq*2.3+11.; }
   float mw=dot(normalize(vec3(dr.x,d.y,dr.y)),normalize(vec3(.62,.35,-.70))); float mb=exp(-mw*mw*22.); vec4 mt=texture2D(uN,vec2(dr.x*.6+d.y*.4,d.y*.7-dr.y*.3)); c+=vec3(.20,.20,.34)*mb*(mt.b*mt.b)*uK*.85; }
  /* сонце */
  float a=dot(d,uSun); c+=vec3(1.,.86,.62)*smoothstep(.99885,.99935,a)*1.1+vec3(1.,.7,.42)*pow(max(a,0.),700.)*.7;
  /* пасмо далеких берегів */
  float az=atan(dr.x,-dr.y); float hl=(texture2D(uN,vec2(az*.11,.31)).b*.075+texture2D(uN,vec2(az*.35,.77)).b*.022-.022)*uLow; float hm=smoothstep(.0025,-.0025,e-hl)*step(.001,uLow); c=mix(c,mix(vec3(.17,.23,.36),skyc(normalize(vec3(d.x,.01,d.z))),.42),hm);
  /* високі перисті смуги */
  float cs=(1.-uK)*smoothstep(.10,.42,e); if(cs>.01){ vec2 u=dr/(d.y+.14); float n=texture2D(uN,u*vec2(.05,.20)+uT*.0007).b*.65+texture2D(uN,u*vec2(.17,.62)+.3).b*.35; c=mix(c,mix(vec3(1.,.72,.58),vec3(.86,.90,.90),smoothstep(.2,.7,e)),smoothstep(.56,.80,n)*cs*.5); }
  /* полярне сяйво */
  if(uAur>.01){ for(int i=0;i<3;i++){ float fi=float(i); float aa=az*1.3+fi*1.9+uT*.02; float wv=texture2D(uN,vec2(aa*.12+uT*.0035,.2+fi*.21)).b; float y0=.03+fi*.055+wv*.24; float y=(e-y0)/(.26+.1*fi); float ray=.45+.9*texture2D(uN,vec2(aa*1.35+wv*.9,.5+fi*.1+uT*.008)).b; float cu=step(0.,y)*exp(-y*3.4)*smoothstep(0.,.05,y)*ray*smoothstep(.33,.62,texture2D(uN,vec2(aa*.21+.4,.63+fi*.17)).b); c+=mix(vec3(.12,.95,.62),vec3(.62,.25,.85),smoothstep(.05,.75,y))*cu*uAur*.62; } }
 }
 c=mix(c,vec3(1.,.80,.68),uMist0()); gl_FragColor=vec4(c,1.); }`.replace('void main(){ vec3 d', 'uniform float uMist; float uMist0(){return uMist*.55;}\nvoid main(){ vec3 d')
});
const skyMesh = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), skyMat); skyMesh.frustumCulled = false; skyMesh.renderOrder = 5;

/* ---------- матеріал усіх предметів: м'яке світло, контрове світло й серпанок у колір неба ---------- */
function mat(opt = {}, o = {}) {
  const m = new T.MeshPhongMaterial(Object.assign({ vertexColors: true, shininess: 28, specular: 0x222222 }, opt));
  m.onBeforeCompile = sh => {
    for (const k of ['uSun', 'uK', 'uDip', 'uFlash', 'uT', 'uFog', 'uFlame', 'uFlameP']) sh.uniforms[k] = U[k];
    if (o.uni) Object.assign(sh.uniforms, o.uni);
    sh.vertexShader = 'varying vec3 vWp; varying vec3 vOp; uniform float uT;\n' + (o.vh || '') + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vOp=position;\n' + (o.v || '')).replace('#include <project_vertex>', `#include <project_vertex>
 vec4 wpp=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wpp=instanceMatrix*wpp;
 #endif
 vWp=(modelMatrix*wpp).xyz;`);
    sh.fragmentShader = 'varying vec3 vWp; varying vec3 vOp; uniform float uFog; uniform vec3 uFlame,uFlameP;\n' + (o.fh || '') + SKY + '\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + (o.f || '')).replace('#include <dithering_fragment>', `
 vec3 vv=normalize(cameraPosition-vWp); vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); float rim=pow(1.-max(dot(vv,wn),0.),3.);
 vec3 rr=reflect(-vv,wn); gl_FragColor.rgb+=rim*mix(vec3(1.,.62,.42),vec3(.35,.60,1.),uK)*${(o.rim === undefined ? .28 : o.rim).toFixed(2)}*(.35+.65*max(dot(wn,uSun),0.));
 ${o.gloss ? `gl_FragColor.rgb+=(skyc(rr)-.18)*${o.gloss.toFixed(2)}*(.25+rim);` : ''}
 vec3 fd=uFlameP-vWp; float fl=length(fd); gl_FragColor.rgb+=diffuseColor.rgb*uFlame*max(dot(wn,fd/fl)*.75+.25,0.)/(1.+fl*fl*.012);
 vec3 dv=vWp-cameraPosition; float ds=length(dv); float fq=ds*uFog; gl_FragColor.rgb=mix(gl_FragColor.rgb,skyc(normalize(vec3(dv.x,max(dv.y,-sin(uDip)*ds),dv.z))),1.-exp(-fq*fq));`);
  };
  m.customProgramCacheKey = () => JSON.stringify([o.v, o.f, o.rim, o.gloss, o.vh, o.fh]);
  return m;
}
const M = mat(), MF = mat({ flatShading: true, shininess: 6 }), MD = mat({ side: T.DoubleSide }), MG = mat({ flatShading: true, shininess: 0, specular: 0 }, { rim: 0 });

/* ---------- збирач геометрії: зливає примітиви з кольорами в одну сітку ---------- */
class Build {
  constructor() { this.p = []; this.n = []; this.c = []; }
  add(g, col, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, s = 0, m = null, f = null } = {}) {
    if (s) sx = sy = sz = s;
    g = g.index ? g.toNonIndexed() : g; const M4 = new T.Matrix4().compose(V3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V3(sx, sy, sz)); if (m) M4.premultiply(m);
    const a = g.attributes.position, b = g.attributes.normal, N = new T.Matrix3().getNormalMatrix(M4), v = V3(), w = V3(), flip = M4.determinant() < 0, C = new T.Color(col);
    for (let i = 0; i < a.count; i++) { const j = flip ? i - i % 3 + [0, 2, 1][i % 3] : i; v.fromBufferAttribute(a, j); w.fromBufferAttribute(b, j); let cc = C; if (f) { const r = f(v.x, v.y, v.z, w); if (r) cc = new T.Color(r); } v.applyMatrix4(M4); w.applyMatrix3(N).normalize(); this.p.push(v.x, v.y, v.z); this.n.push(w.x, w.y, w.z); this.c.push(cc.r, cc.g, cc.b); }
    return this;
  }
  geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); return g; }
}
const box = (x, y, z) => new T.BoxGeometry(x, y, z), cyl = (a, b, h, n = 12, open = false) => new T.CylinderGeometry(a, b, h, n, 1, open), ball = (r, a = 14, b = 10) => new T.SphereGeometry(r, a, b), ico = (r, d = 0) => new T.IcosahedronGeometry(r, d), tor = (r, t, a = 6, b = 24) => new T.TorusGeometry(r, t, a, b);
const lathe = (pts, n = 28) => new T.LatheGeometry(pts.map(q => new T.Vector2(q[0], q[1])), n);

/* ---------- острів із майданчиком ---------- */
const SEA = -2.2;
function island() {
  const g = new T.Group(), R = rng(11);
  const H = (x, z) => { const r = Math.hypot(x, z), a = Math.atan2(z, x), edge = 74 + 22 * noise(Math.cos(a) * 2.2 + 5, Math.sin(a) * 2.2 + 5) + 7 * noise(a * 5 + 40, 3); const shore = sst(edge, edge - 17, r); const hill = sst(24, 62, r) * (13 * noise(x * .035 + 9, z * .035 + 4) + 4 * noise(x * .1, z * .1 + 20) - 4.4); return lerp(-4.5, .35 + Math.max(0, hill), shore) - (r < 22 ? .35 * sst(22, 16, r) : 0); };
  const n = 76, S = 206, pos = [], idx = [], col = [], cc = new T.Color();
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = (i / n - .5) * S + (R() - .5) * 1.3, z = (j / n - .5) * S + (R() - .5) * 1.3, y = H(x, z); pos.push(x, y, z); const t = noise(x * .08, z * .08); if (y < -1.1) cc.set('#c79a72'); else if (y < .15) cc.set('#e6bd8c'); else cc.set('#5f8a58').lerp(new T.Color(t > .5 ? '#8f9c56' : '#3f7258'), Math.abs(t - .5) * 1.7).lerp(new T.Color('#a89a78'), sst(6, 11, y)); col.push(cc.r, cc.g, cc.b); if (i && j) { const a = j * (n + 1) + i, b = a - n - 1; idx.push(b - 1, a, b, b - 1, a - 1, a); } }
  let tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); tg.setAttribute('color', new T.Float32BufferAttribute(col, 3)); tg.setIndex(idx); tg = tg.toNonIndexed(); tg.computeVertexNormals();
  const land = new T.Mesh(tg, MG); land.receiveShadow = true; g.add(land);
  const b = new Build(), conc = '#b9b3ab', dk = '#3b4a5e', rd = '#d8573f', wh = '#efe9dd', st = '#7d8894';
  /* майданчик */
  b.add(cyl(9.2, 10, 1, 40), conc, { y: -.42 }).add(cyl(7.2, 7.2, .1, 40), '#a19c97', { y: .1 }).add(tor(6.2, .11, 4, 48), '#ffcf5a', { y: .15, rx: PI / 2, sz: .3 });
  for (let i = 0; i < 24; i += 2) b.add(new T.RingGeometry(8, 8.9, 3, 1, i / 24 * TAU, TAU / 24), '#f0c04c', { y: .1, rx: -PI / 2 });
  b.add(box(3, .3, 7.6), '#7b7f86', { y: .06, z: 5.4 }).add(box(2, .3, 7.2), '#3a4049', { y: .1, z: 5.3 });
  /* стартовий стіл: чотири опори */
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + PI / 4; b.add(box(.34, 1.5, .34), dk, { x: Math.cos(a) * 1.65, y: .7, z: Math.sin(a) * 1.65, rz: Math.cos(a) * -.22, rx: Math.sin(a) * .22 }).add(box(.5, .16, 1), rd, { x: Math.cos(a) * 1.35, y: 1.42, z: Math.sin(a) * 1.35, ry: -a + PI / 2 }); }
  /* башта обслуговування */
  const TX = -4.6, TH = 14.5; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.add(box(.22, TH, .22), rd, { x: TX + x * .95, y: TH / 2, z: z * .95 - .4 });
  for (let i = 0; i < 8; i++) { const y = 1 + i * 1.8, c = i % 2 ? wh : rd; for (const s of [-1, 1]) { b.add(box(1.9, .12, .12), c, { x: TX, y, z: s * .95 - .4 }).add(box(.12, .12, 1.9), c, { x: TX + s * .95, y, z: -.4 }).add(box(.09, 2.55, .09), c, { x: TX, y: y + .9, z: s * .95 - .4, rz: (i % 2 ? 1 : -1) * .8 }).add(box(.09, 2.55, .09), c, { x: TX + s * .95, y: y + .9, z: -.4, rx: (i % 2 ? 1 : -1) * .8 }); } if (i % 2 === 0) b.add(box(2, .08, 2), st, { x: TX, y, z: -.4 }); }
  b.add(cyl(.05, .1, 3.4, 5), wh, { x: TX, y: TH + 1.7, z: -.4 }).add(ball(.22, 8, 6), '#ff6a4a', { x: TX, y: TH + 3.4, z: -.4 });
  /* ангар, баки, будиночки */
  const roof = new T.CylinderGeometry(6, 6, 15, 18, 1, false, -PI / 2, PI);
  b.add(roof, '#cfd6d6', { x: 25, y: .3, z: -17, rx: PI / 2, rz: 0, ry: 0, m: new T.Matrix4() }).add(box(9.4, 4.6, .2), '#48606f', { x: 25, y: 2.4, z: -9.45 }).add(box(.25, 4.6, .3), wh, { x: 25, y: 2.4, z: -9.4 }).add(box(12, .5, 15.2), conc, { x: 25, y: .2, z: -17 });
  for (const [x, z, r, c] of [[-22, -12, 2.6, wh], [-27.5, -9, 2.6, wh], [-24, -18, 2, '#e9a05a']]) { b.add(ball(r, 18, 12), c, { x, y: r + 1.1, z }).add(tor(r * 1.01, .1, 4, 24), rd, { x, y: r + 1.1, z, rx: PI / 2 }); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; b.add(cyl(.12, .12, r + 1, 5), st, { x: x + Math.cos(a) * r * .8, y: (r + 1) / 2, z: z + Math.sin(a) * r * .8 }); } }
  b.add(cyl(.17, .17, 19, 6), st, { x: -13, y: .9, z: -6.4, rz: PI / 2, ry: .55 });
  b.add(box(7, 2.6, 4), wh, { x: 20, y: 1.5, z: 14, ry: -.5 }).add(box(7.2, .35, 4.2), rd, { x: 20, y: 2.9, z: 14, ry: -.5 }).add(box(5.4, .9, 4.06), '#294a5e', { x: 20, y: 1.9, z: 14, ry: -.5 }).add(cyl(.9, .9, 2.4, 10), wh, { x: 23, y: 4, z: 12.4 }).add(cyl(1.5, 1.1, 1, 10), '#294a5e', { x: 23, y: 5.6, z: 12.4 }).add(cyl(1.6, 1.6, .2, 10), rd, { x: 23, y: 6.2, z: 12.4 });
  /* прожектори */
  for (const [x, z] of [[11, 8], [-11, 9], [12, -9], [-13, -13]]) b.add(cyl(.12, .2, 7, 6), st, { x, y: 3.6, z }).add(box(1.4, .8, .3), '#fff0c4', { x, y: 7.3, z, ry: Math.atan2(-x, -z) });
  /* прапор */
  b.add(cyl(.07, .1, 9, 6), wh, { x: 13.6, y: 4.6, z: 2.4 });
  g.add(new T.Mesh(new Build().add(box(2.7, .85, .05), '#2a73d6', { x: 15, y: 8.5, z: 2.4 }).add(box(2.7, .85, .05), '#ffcf3a', { x: 15, y: 7.65, z: 2.4 }).geo(), new T.MeshBasicMaterial({ vertexColors: true })));
  const tower = new T.Mesh(b.geo(), MF); tower.castShadow = tower.receiveShadow = true; g.add(tower);
  /* дерева */
  const tb = new Build().add(cyl(.13, .2, 1, 5), '#6b4a3a', { y: .4 }).add(new T.ConeGeometry(1.05, 2, 7), '#35624a', { y: 1.7 }).add(new T.ConeGeometry(.78, 1.7, 7), '#417454', { y: 2.7 }).add(new T.ConeGeometry(.48, 1.3, 7), '#4f8659', { y: 3.6 });
  const bb = new Build().add(cyl(.13, .18, 1.6, 5), '#7a5a44', { y: .7 }).add(ico(1.15, 1), '#6f934c', { y: 2.3, sy: .9 }).add(ico(.8, 0), '#89a653', { x: .6, y: 2.8, z: .3 });
  const nt = 170, t1 = new T.InstancedMesh(tb.geo(), MF, nt), t2 = new T.InstancedMesh(bb.geo(), MF, nt), mt = new T.Matrix4(), qq = new T.Quaternion(); let a1 = 0, a2 = 0;
  for (let i = 0; i < 3000 && (a1 < nt || a2 < nt); i++) { const a = R() * TAU, r = 20 + R() * 66, x = Math.cos(a) * r, z = Math.sin(a) * r, y = H(x, z); if (y < .5 || noise(x * .06 + 30, z * .06) < .46 || (Math.abs(x) < 4 && z > 0) || Math.hypot(x - 25, z + 17) < 13 || Math.hypot(x - 20, z - 14) < 8 || Math.hypot(x + 24, z + 13) < 9) continue; const s = .7 + R() * .9; mt.compose(V3(x, y - .1, z), qq.setFromAxisAngle(V3(0, 1, 0), R() * TAU), V3(s, s * (.85 + R() * .4), s)); if (R() < .6) { if (a1 < nt) t1.setMatrixAt(a1++, mt); } else if (a2 < nt) t2.setMatrixAt(a2++, mt); }
  t1.count = a1; t2.count = a2; t1.castShadow = t2.castShadow = true; g.add(t1, t2);
  /* камені й чайки-човники біля берега */
  const rb = new Build(); for (let i = 0; i < 34; i++) { const a = R() * TAU, r = 82 + R() * 16; rb.add(ico(1 + R() * 1.6, 0), '#7f7a80', { x: Math.cos(a) * r, y: SEA + .1, z: Math.sin(a) * r, rx: R() * 3, ry: R() * 3, sy: .8 }); }
  for (const [x, z, a] of [[-60, 78, .4], [50, 92, 2.1], [104, 20, 1.2]]) rb.add(new T.ConeGeometry(1.2, 6, 4), wh, { x, y: SEA + .2, z, rz: PI / 2, ry: a, sy: 1, sx: .5 }).add(new T.ConeGeometry(1.6, 6, 3), '#fff4e0', { x, y: SEA + 3.4, z, ry: a, sz: .12 });
  g.add(new T.Mesh(rb.geo(), MF));
  return g;
}

/* ---------- хмари: купчасті вежі обабіч шляху ---------- */
const cloudMat = new T.ShaderMaterial({
  uniforms: Object.assign({ uFade: { value: 1 } }, U), 
  vertexShader: `attribute vec3 tint; varying vec3 vN,vW; varying float vB; varying vec3 vTi;
void main(){ vec4 p=instanceMatrix*vec4(position,1.); vec4 w=modelMatrix*p; vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); vB=position.y; vTi=tint; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `precision highp float; ${SKY}
uniform sampler2D uN; uniform float uFog,uT; uniform vec3 uFlame,uFlameP; varying vec3 vN,vW,vTi; varying float vB;
void main(){ vec3 V=vW-cameraPosition; float ds=length(V); V/=ds; vec4 a=texture2D(uN,vW.xy*.050+vW.z*.031), b=texture2D(uN,vec2(vW.x*.14-vW.z*.09,vW.y*.14)); vec3 N=normalize(vN+vec3(a.r-.5,a.g-.5,b.r-.5)*.75+vec3(b.r-.5,b.g-.5,a.g-.5)*.2);
 vec3 Ld=normalize(vec3(uSun.x*1.1+sign(uSun.x)*.35,.62,.30+uSun.z*.35)); float l=dot(N,Ld)*.5+.5; l+=(b.b-.5)*.12;
 vec3 sh=vec3(.66,.36,.50), md=vec3(1.,.50,.40), li=vec3(1.,.83,.54); vec3 c=mix(sh,md,smoothstep(.16,.50,l)); c=mix(c,vec3(1.,.66,.45),smoothstep(.46,.68,l)); c=mix(c,li,smoothstep(.64,.90,l)); c=mix(c,vec3(.56,.42,.62),smoothstep(-.1,-.9,N.y)*.5);
 float bk=max(dot(V,uSun),0.); float fr=pow(1.-max(dot(-V,normalize(vN)),0.),2.); c+=vec3(1.,.62,.30)*fr*(.06+.5*bk*bk*bk);
 c*=vTi; vec3 fd=uFlameP-vW; float fl=length(fd); c+=uFlame*.55*max(dot(N,fd/fl)*.6+.4,0.)/(1.+fl*fl*.010); c+=uFlash*.5;
 float fq=ds*uFog*1.1; c=mix(c,skyc(normalize(vec3(V.x,max(V.y,.02),V.z))),clamp(1.-exp(-fq*fq),0.,.9)); gl_FragColor=vec4(c,1.); }`
});
function puff(seed, n, wide) {
  const R = rng(seed), b = new Build(), g2 = ico(1, 2), g1 = ico(1, 1), P = [];
  for (let i = 0; i < n; i++) { const k = i / (n - 1) * 2 - 1, r = (1.65 - .85 * Math.abs(k)) * (.85 + R() * .35), top = (1 - Math.abs(k)) * (1.2 + R()); P.push([k * wide, r * .6, (R() - .5) * 1.2, r]); if (Math.abs(k) < .75) P.push([k * wide * .8 + (R() - .5) * .8, r * .8 + top, (R() - .5), r * .8]); }
  const big = P.length; for (let i = 0; i < big * 2; i++) { const q = P[i % big], a = R() * TAU, e = R() * 1.3 - .1, r = q[3]; P.push([q[0] + Math.cos(a) * Math.cos(e) * r * .82, q[1] + Math.sin(e) * r * .82, q[2] + Math.sin(a) * Math.cos(e) * r * .82, r * (.3 + R() * .25)]); }
  P.forEach(([x, y, z, r], i) => b.add(i < big ? g2 : g1, '#fff', { x, y, z, s: r, ry: R() * 3 }));
  const g = b.geo(), p = g.attributes.position, m = g.attributes.normal, v = V3(), w = V3(); g.deleteAttribute('color');
  for (let i = 0; i < p.count; i++) { let y = p.getY(i); if (y < 0) y *= .3; p.setY(i, y); v.set(p.getX(i) * .55, y - 1.1, p.getZ(i) * 1.1).normalize(); w.fromBufferAttribute(m, i).multiplyScalar(.8).add(v).normalize(); m.setXYZ(i, w.x, w.y, w.z); }
  return g;
}
const PG = [puff(3, 5, 3.2), puff(8, 6, 3.6), puff(21, 4, 2.2)];
function clouds(max) {
  const g = new T.Group(); g.sets = PG.map(q => { const gg = q.clone(), a = new T.InstancedBufferAttribute(new Float32Array(max * 3).fill(1), 3); a.setUsage(T.DynamicDrawUsage); gg.setAttribute('tint', a); const m = new T.InstancedMesh(gg, cloudMat, max); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled = false; m.count = 0; g.add(m); return m; });
  const mt = new T.Matrix4(), e = new T.Euler(), q = new T.Quaternion();
  g.begin = () => { g.sets.forEach(s => s.count = 0); };
  g.put = (v, x, y, z, s, ry, t = [1, 1, 1], sy = 1) => { const m = g.sets[v % 3]; if (m.count >= max) return; q.setFromEuler(e.set(0, ry, 0)); mt.compose(V3(x, y, z), q, V3(s, s * sy, s)); m.setMatrixAt(m.count, mt); m.geometry.attributes.tint.setXYZ(m.count, t[0], t[1], t[2]); m.count++; };
  g.end = () => g.sets.forEach(s => { s.instanceMatrix.needsUpdate = true; s.geometry.attributes.tint.needsUpdate = true; });
  return g;
}

/* ---------- частинки: дим, іскри, смуги вітру ---------- */
function particles(N) {
  const g = new T.BufferGeometry(), P = new Float32Array(N * 3), C = new Float32Array(N * 4), S = new Float32Array(N * 2), L = [];
  const ap = new T.BufferAttribute(P, 3), ac = new T.BufferAttribute(C, 4), as = new T.BufferAttribute(S, 2); for (const a of [ap, ac, as]) a.setUsage(T.DynamicDrawUsage); g.setAttribute('position', ap); g.setAttribute('col', ac); g.setAttribute('siz', as);
  const m = new T.Points(g, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation,
    vertexShader: `attribute vec4 col; attribute vec2 siz; varying vec4 vC; varying float vK,vR; uniform float uPx; void main(){ vC=col; vK=siz.y; vR=position.x*3.+position.z; vec4 p=viewMatrix*modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(siz.x*uPx/-p.z,420.); }`,
    fragmentShader: `precision highp float; varying vec4 vC; varying float vK,vR; uniform vec3 uSun; uniform sampler2D uN; void main(){ vec2 q=gl_PointCoord*2.-1.; q.y=-q.y; float d=length(q); if(d>1.)discard; if(vK>.5){ float a=pow(1.-d,1.7)*vC.a; gl_FragColor=vec4(vC.rgb*a,0.); } else { float n=texture2D(uN,q*.13+vR*.07).b; float a=smoothstep(1.,.35,d+(n-.5)*.7)*vC.a; float l=.80+.34*dot(vec3(q,sqrt(max(1.-d*d,0.))),normalize(vec3(uSun.x,.6,.4))); gl_FragColor=vec4(vC.rgb*l*a,a); } }` }));
  m.frustumCulled = false; m.renderOrder = 8; let limit = N;
  m.setLimit = k => limit = Math.floor(N * k);
  m.emit = o => { if (L.length >= limit) { if (o.k) return; L.shift(); } o.a0 = o.a; o.t = 0; L.push(o); };
  m.clearAll = () => { L.length = 0; };
  m.tick = (dt, dy) => { let n = 0; for (let i = 0; i < L.length; i++) { const o = L[i]; o.t += dt; if (o.t >= o.life) continue; const dr = Math.exp(-(o.drag || 0) * dt); o.vx *= dr; o.vy *= dr; o.vz *= dr; o.x += o.vx * dt; o.y += o.vy * dt - (o.fix ? 0 : dy); o.z += o.vz * dt; if (o.floor !== undefined && o.y < o.floor) { o.y = o.floor; o.vy = Math.abs(o.vy) * .15; } L[n++] = o; } L.length = n;
    for (let i = 0; i < n; i++) { const o = L[i], k = o.t / o.life; P[i * 3] = o.x; P[i * 3 + 1] = o.y; P[i * 3 + 2] = o.z; const cc = o.c2 ? o.c.map((v, j) => lerp(v, o.c2[j], Math.min(1, k * (o.cr || 1.6)))) : o.c; C[i * 4] = cc[0]; C[i * 4 + 1] = cc[1]; C[i * 4 + 2] = cc[2]; C[i * 4 + 3] = o.a0 * (1 - k) * Math.min(1, o.t * 14); S[i * 2] = lerp(o.s, o.s2 === undefined ? o.s : o.s2, Math.sqrt(k)); S[i * 2 + 1] = o.k ? 1 : 0; }
    ap.needsUpdate = ac.needsUpdate = as.needsUpdate = true; g.setDrawRange(0, n); };
  m.n = () => L.length;
  return m;
}

/* ---------- мешканці неба ---------- */
const glow = (c, a = 1) => new T.ShaderMaterial({ uniforms: { c: { value: new T.Color(c) }, a: { value: a }, uT: U.uT }, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 vU; uniform vec3 c; uniform float a; void main(){ float d=length(vU-.5)*2.; gl_FragColor=vec4(c*pow(max(1.-d,0.),2.2)*a,1.); }' });
const plane = new T.PlaneGeometry(1, 1), halo = (c, s, a) => { const m = new T.Mesh(plane, glow(c, a)); m.scale.setScalar(s); m.renderOrder = 7; m.isHalo = true; return m; };
const crystalGeo = new Build().add(new T.OctahedronGeometry(.62), '#ffd45e', { sy: 1.35 }).geo();
const gem = mat({ flatShading: true, shininess: 90, specular: 0xffffff, emissive: 0x9a5a10 }, { rim: .9 });
const MODEL = {
  fuel: () => new Build().add(cyl(.62, .62, 1.3, 18), '#7feede').add(ball(.62, 18, 10), '#eafff9', { y: .65, sy: .6 }).add(ball(.62, 18, 10), '#eafff9', { y: -.65, sy: .6 }).add(cyl(.66, .66, .22, 18), '#16414a', { y: .3 }).add(cyl(.66, .66, .22, 18), '#16414a', { y: -.3 }).add(cyl(.16, .16, .3, 8), '#16414a', { y: 1.1 }),
  ice: () => new Build().add(ico(.72, 0), '#bfeaff').add(new T.OctahedronGeometry(.95), '#6fc6ff', { sx: .35, sz: .35 }).add(new T.OctahedronGeometry(.95), '#6fc6ff', { sy: .35, sz: .35 }).add(new T.OctahedronGeometry(.95), '#6fc6ff', { sx: .35, sy: .35 }),
  probe: () => new Build().add(ball(1.5, 22, 16), '#f3efe6', { y: 1.5, sy: 1.12 }).add(new T.ConeGeometry(.34, .5, 10), '#d9d2c4', { y: -.35, rx: PI }).add(cyl(.03, .03, 2.3, 4), '#333', { y: -1.6 }).add(box(.7, .55, .7), '#e2694f', { y: -2.9 }).add(box(.72, .12, .72), '#fff', { y: -2.8 }),
  balloon: () => { const b = new Build(), C = ['#e2694f', '#fff0d8', '#2fa39a', '#fff0d8']; b.add(ball(3.1, 24, 18), '#fff', { y: 3, sy: 1.1, f: (x, y, z) => C[Math.floor((Math.atan2(z, x) / TAU + .5 + .001) * 12) % 4] }).add(cyl(1.35, .62, 1.5, 24, true), '#e2694f', { y: -.55 }).add(box(1.2, .85, 1.2), '#9a6b43', { y: -2.9 }).add(box(1.32, .14, 1.32), '#5f3f28', { y: -2.45 }); for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.add(cyl(.03, .03, 1.7, 4), '#333', { x: x * .55, y: -1.75, z: z * .55 }); b.add(ball(.2, 8, 6), '#f0c8a0', { y: -2.1 }).add(cyl(.16, .2, .4, 8), '#2f74c9', { y: -2.4 }); return b; },
  plane: () => { const b = new Build(), w = '#f5f2ea'; b.add(cyl(.62, .62, 6, 16), w, { rz: PI / 2 }).add(ball(.62, 16, 12), w, { x: 3, sx: 1.5 }).add(new T.ConeGeometry(.62, 2.2, 16), w, { x: -4.05, y: .16, rz: PI / 2 + .13 }).add(box(5, .13, .02), '#2fa39a', { x: 0, z: .63 }).add(box(4.8, .15, .04), '#22384c', { x: .2, y: .18, z: .6 }).add(box(.5, .22, .7), '#22384c', { x: 3.5, y: .28 }); const wing = (s) => { const sh = new T.Shape(); sh.moveTo(1.2, 0); sh.lineTo(-.5, 0); sh.lineTo(-2.3, 5); sh.lineTo(-1.6, 5); return new T.ExtrudeGeometry(sh, { depth: .1, bevelEnabled: false }); }; b.add(wing(), '#dfe4e4', { y: -.15, z: .3, rx: PI / 2 }).add(wing(), '#dfe4e4', { y: -.15, z: -.3, rx: PI / 2, sy: -1 }).add(wing(), '#e2694f', { x: -3.7, y: .4, sx: .55, sy: .38 }).add(wing(), '#dfe4e4', { x: -3.9, y: .25, z: .1, rx: PI / 2, sx: .5, sy: .35 }).add(wing(), '#dfe4e4', { x: -3.9, y: .25, z: -.1, rx: PI / 2, sx: .5, sy: -.35 }); for (const s of [-1, 1]) b.add(cyl(.33, .27, 1.2, 12), '#8b98a2', { x: .1, y: -.52, z: s * 1.9, rz: PI / 2 }); return b; },
  sat: () => { const b = new Build().add(box(1.3, 1.5, 1.1), '#d9b45a').add(box(1.34, .2, 1.14), '#efe9dd', { y: .3 }).add(lathe([[0, 0], [.4, .06], [.75, .3]], 18), '#f4f1ea', { y: .85 }).add(cyl(.03, .03, .8, 4), '#888', { y: 1.2 }).add(ball(.09, 6, 5), '#e2694f', { y: 1.6 }); for (const s of [-1, 1]) { b.add(cyl(.06, .06, .8, 5), '#99a', { x: s * 1, rz: PI / 2 }); for (let i = 0; i < 3; i++) b.add(box(.95, 1.4, .06), '#21498c', { x: s * (1.85 + i * 1.02) }).add(box(.95, .04, .08), '#9fc0ea', { x: s * (1.85 + i * 1.02), y: .22 }).add(box(.95, .04, .08), '#9fc0ea', { x: s * (1.85 + i * 1.02), y: -.24 }); } return b; },
  junk: () => new Build().add(cyl(.8, .8, 1.5, 10, true), '#a9adb4', { rz: .4 }).add(box(1.9, .07, 1), '#21498c', { x: .8, y: .6, rz: -.6, ry: .5 }).add(box(.5, .6, .4), '#c9874a', { x: -.6, y: -.7, rx: .6 }).add(cyl(.05, .05, 2.4, 5), '#ddd', { x: .3, y: -.6, rz: 1.1, rx: .5 }),
  rock: () => { const g = ico(1.05, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = .78 + .4 * noise(x * 2.2 + 7, y * 2.2 + z * 1.7 + 9); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return new Build().add(g, '#6b5148', { f: (x, y) => y < -.35 ? '#ff9a4a' : null }); },
  bolt: () => new Build().add(ico(1.1, 1), '#4a4660')
};
const cache = {}; const geoOf = k => cache[k] || (cache[k] = MODEL[k]().geo());
const birdGeo = (() => { const b = new Build(); b.add(ball(.24, 8, 6), '#f4f1ea', { sz: 2.4 }).add(new T.ConeGeometry(.07, .5, 5), '#e2694f', { z: .8, rx: PI / 2 }); const w = new T.BufferGeometry(); w.setAttribute('position', new T.Float32BufferAttribute([0, 0, -.25, 0, 0, .35, 1.7, 0, -.1, 0, 0, -.25, 0, 0, .35, -1.7, 0, -.1, 1.1, 0, .02, 1.7, 0, -.1, .9, 0, .16, -1.1, 0, .02, -1.7, 0, -.1, -.9, 0, .16], 3)); w.computeVertexNormals(); b.add(w, '#fff', { f: x => Math.abs(x) > 1.2 ? '#30343c' : null }); return b.geo(); })();
const birdMat = mat({ side: T.DoubleSide, flatShading: true }, { v: 'transformed.y+=abs(position.x)*sin(uT*9.+modelMatrix[3].x*2.+modelMatrix[3].z)*.55;' });
const trailMat = new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying vec2 vU; varying float vF; void main(){ vU=uv; vF=abs(normalize(normalMatrix*normal).z); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 vU; varying float vF; uniform float uT; uniform sampler2D uN; void main(){ float n=texture2D(uN,vec2(vU.x*.6,vU.y*.5-uT*1.6)).b; float a=pow(1.-vU.y,1.6)*(.45+.9*n); gl_FragColor=vec4(mix(vec3(1.,.30,.08),vec3(1.,.86,.50),pow(1.-vU.y,3.))*a*smoothstep(.05,.8,vF)*1.5,1.); }' });
const updraftMat = new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying vec2 vU; varying float vF; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vF=abs(normalize(normalMatrix*normal).z); gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec2 vU; varying float vF; uniform float uT; uniform sampler2D uN; void main(){ float n=texture2D(uN,vec2(vU.x*2.+vU.y*.8,vU.y*.7-uT*.55)).b; float a=smoothstep(.48,.78,n)*smoothstep(0.,.2,vU.y)*smoothstep(1.,.8,vU.y)*(1.15-vF); gl_FragColor=vec4(vec3(.45,1.,.88)*a*.55,1.); }' });
function entity(k) {
  let o;
  if (k === 'gem') o = new T.Mesh(crystalGeo, gem);
  else if (k === 'bird') o = new T.Mesh(birdGeo, birdMat);
  else if (k === 'updraft') { o = new T.Group(); for (const [r, s] of [[3, 1], [2.1, -1]]) { const m = new T.Mesh(new T.CylinderGeometry(r, r * .8, 26, 26, 1, true), updraftMat); m.renderOrder = 7; m.scale.x = s; o.add(m); } }
  else { o = new T.Group(); const mm = new T.Mesh(geoOf(k), k === 'balloon' || k === 'plane' || k === 'probe' ? M : MF); o.add(mm); o.body = mm;
    if (k === 'fuel') o.add(halo('#3fe0c8', 5, .55)); if (k === 'ice') o.add(halo('#5fb4ff', 5, .55));
    if (k === 'rock') { const t = new T.Mesh(new T.CylinderGeometry(.12, 1.15, 10, 18, 1, true), trailMat); t.position.y = 4.6; t.renderOrder = 7; t.scale.set(1, 1, 1); o.add(t, halo('#ff8a3c', 6, .8)); o.trail = t; } }
  return o;
}

window.VW = { T, U, SKY, rng, hash, noise, V3, mat, M, MF, MD, Build, box, cyl, ball, ico, tor, lathe, skyMesh, island, clouds, particles, entity, halo, glow, SEA, cloudMat, PI, TAU };
})();
