const BUILD=50600, DIGEST="c6b28d9d949f9e6200808d14098a40f2fbfa443432f0992534d47aa767faacb1";
const cacheName="sjhy-shared-v2-"+DIGEST.slice(0,16);
const scope=self.registration.scope;
const main=new URL("./",scope).href;
function entry(url){
  const u=new URL(url);
  return [main,main+"index.html",main+"open.html",main+"start.html"].includes(u.origin+u.pathname);
}
async function installApp(){
  // Only commit the exact HTML paired with this worker, even during a Pages rollout.
  async function matches(r){
    if(!r?.ok)return false;
    const hash=await crypto.subtle.digest("SHA-256",await r.clone().arrayBuffer());
    return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,"0")).join("")===DIGEST;
  }
  let r=await fetch(main,{mode:"same-origin",cache:"only-if-cached"}).catch(()=>null);
  if(!await matches(r)){
    r=await fetch(main+"index.html?release="+DIGEST.slice(0,16),{cache:"no-store",redirect:"error"});
    if(!await matches(r))throw Error("incomplete release");
  }
  const c=await caches.open(cacheName);
  await c.put(main,r);
  await self.skipWaiting();
}
self.addEventListener("install",e=>e.waitUntil(installApp()));
const notice={type:"sjhy-ready",build:BUILD};
self.addEventListener("message",e=>{
  if(e.data?.type==="sjhy-version"&&e.source?.url&&entry(e.source.url))e.source.postMessage(notice);
});
async function notify(client,legacy){
  const channel=new MessageChannel();
  const ready=new Promise(resolve=>{
    const timer=setTimeout(()=>resolve(false),1200);
    channel.port1.onmessage=()=>{clearTimeout(timer);resolve(true)};
  });
  client.postMessage(notice,[channel.port2]);
  const handlesUpdates=await ready;
  channel.port1.close();
  // Releases through 5.0.1 did not have an update listener. Migrate the foreground page once.
  if(!handlesUpdates&&legacy){
    const current=await self.clients.get(client.id);
    if(current&&current.focused&&current.visibilityState==="visible"&&entry(current.url))current.navigate(main).catch(()=>{});
  }
}
async function activateApp(){
  const previous=(await caches.keys()).filter(k=>k.startsWith("sjhy-shared-")&&k!==cacheName);
  const legacy=previous.some(k=>/^sjhy-shared-[0-9a-f]+$/.test(k))&&!previous.some(k=>k.startsWith("sjhy-shared-v2-"));
  await self.clients.claim();
  const windows=await self.clients.matchAll({type:"window"});
  await Promise.allSettled(windows.filter(c=>entry(c.url)).map(c=>notify(c,legacy)));
  await Promise.all(previous.map(k=>caches.delete(k)));
}
self.addEventListener("activate",e=>e.waitUntil(activateApp()));
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET"||!req.url.startsWith(scope))return;
  if(req.mode==="navigate"&&entry(req.url)){
    e.respondWith(caches.open(cacheName).then(async c=>(await c.match(main))||fetch(req,{cache:"no-store"})));
    return;
  }
  if(!/^(face[0-4]\.png|sjhy-07-192\.png|(?:arena|guide)-[0-9a-f]+\.js)$/.test(req.url.slice(scope.length)))return;
  e.respondWith(caches.open("sjhy-static-v1").then(async c=>{
    const hit=await c.match(req);
    if(hit)return hit;
    const r=await fetch(req);
    if(r.ok)try{await c.put(req,r.clone())}catch{}
    return r;
  }));
});

