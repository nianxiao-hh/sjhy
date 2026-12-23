const cacheName='sjhy-shared-'+ '697b14a37f2c';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(cacheName);const r=await fetch('./index.html?build=697b14a37f2c',{cache:'no-store'});
 if(!r.ok||!(await r.clone().text()).includes('v5.0.1</footer>'))throw Error('version mismatch');
 await c.put('./',r);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('sjhy-shared-')&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)||req.url.slice(self.registration.scope.length).split('?')[0].includes('/'))return;
 const leaf=new URL(req.url).pathname.split('/').pop();
 if(req.mode==='navigate'&&(!leaf||leaf==='index.html'||leaf==='open.html')){
  e.respondWith(caches.open(cacheName).then(async c=>await c.match('./')||fetch(req)));return;
 }
 if(!/^(face[0-4]\.png|arena-[0-9a-f]+\.js)$/.test(leaf))return;
 e.respondWith(caches.open(cacheName).then(async c=>{
  const hit=await c.match(req);if(hit)return hit;
  const r=await fetch(req);if(r.ok)await c.put(req,r.clone());return r;
 }));
});