var C='ac-inv-v24',F=['inventario.html','inventario.webmanifest','inventario-192.png','inventario-512.png','inventario-zxing.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put(e.request,k)})}return r}).catch(function(){return caches.match(e.request)}))});
