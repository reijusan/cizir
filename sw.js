/* internetsiz açılış: önce telefondaki kopya açılır, yenisi arkada indirilir ve bir sonraki açılışta gelir */
const AD='cizir-1',ILK=['./','muzik.js','cizir.webmanifest','simge-180.png','simge-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.add(ILK[0]).then(()=>Promise.all(ILK.slice(1).map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cizir-')&&x!==AD).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const iz=r=>(r.headers.get('etag')||r.headers.get('last-modified')||'').replace(/^W\//,'').replace(/-gzip"$/,'"');
/* dosya değişmediyse yeniden indirmez */
async function tazele(c,u,eski){try{const h=await fetch(u,{method:'HEAD',cache:'no-store'});if(!h.ok||iz(h)&&iz(h)===iz(eski))return;const r=await fetch(u,{cache:'no-cache'});if(r.ok&&r.type==='basic')await c.put(u,r)}catch(_){}}
self.addEventListener('fetch',e=>{const q=e.request,a=new URL(q.url),k=new URL(self.registration.scope);if(q.method!=='GET'||a.origin!==k.origin||!a.pathname.startsWith(k.pathname))return;const u=q.mode==='navigate'?k.href:a.origin+a.pathname;
  e.respondWith((async()=>{const c=await caches.open(AD),v=await c.match(u);if(v){e.waitUntil(tazele(c,u,v.clone()));return v}const r=await fetch(q);if(r.ok&&r.type==='basic')e.waitUntil(c.put(u,r.clone()));return r})())});
