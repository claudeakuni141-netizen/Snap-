const V='snap-v1.0.0',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// cache dulu supaya langsung terbuka tanpa delay, lalu diperbarui di belakang layar
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||u.endsWith('.apk'))return;
e.respondWith(caches.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>hit||caches.match('index.html'));return hit||net}))});
