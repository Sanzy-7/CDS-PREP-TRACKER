const C="cds-v6",F=["./","index.html","extra.js","ui.js","quiz.js","final.js","manifest.json","icon.svg","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
// network first so updates arrive, cache when offline
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(location.origin))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
