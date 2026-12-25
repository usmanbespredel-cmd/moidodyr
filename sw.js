const C='moidodyr-2',A=['./','index.html','manifest.json','icon.png','p1.jpg','p2.jpg','p3.jpg','p4.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('moidodyr-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(C),key=r.mode=='navigate'?'./':r;
  const net=fetch(r.url,{cache:'no-cache'}).then(async x=>{if(x.ok)await c.put(key,x.clone());return x});net.catch(()=>{});
  const hit=await c.match(key);if(!hit)return net;
  return Promise.race([net.then(x=>x.ok?x:hit).catch(()=>hit),new Promise(s=>setTimeout(()=>s(hit),2500))])})())});
