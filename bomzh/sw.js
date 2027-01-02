/* «Від бомжа до мільярдера»: файли з ?v= беруться з кешу, сторінка спершу з мережі, без неї теж із кешу */
const V='19',CACHE='bomzh-'+V,Q='?v='+V;
const SHELL=['./','manifest.webmanifest','icon-192.png','style.css'+Q].concat(['core','data','art','yard','events','events3','comics','album','season','sound','view','recipe','rush','trip','puzzle','skins','news','talks','ui'].map(f=>f+'.js'+Q));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^bomzh-\d/.test(n)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!font&&(u.origin!==location.origin||u.pathname.includes('/old/')))return;
  const name=font?'bomzh-fonts':CACHE,put=s=>{if(s&&(s.ok||s.type==='opaque')){const c=s.clone();caches.open(name).then(k=>k.put(r,c));}return s;};
  if(font||u.search===Q){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));return;}
  e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./'):Response.error()))));
});
