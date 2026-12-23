const key='alibi-'+self.registration.scope+'-15',files=[...Array.from({length:6},(_,i)=>'emotion'+i+'.jpg'),'./','index.html','manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png',...Array.from({length:13},(_,i)=>'f'+i+'.jpg'),...Array.from({length:48},(_,i)=>'p'+i+'.jpg'),...Array.from({length:13},(_,i)=>'r'+i+'.jpg')]
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>e.respondWith(caches.open(key).then(async c=>await c.match(e.request)||fetch(e.request))))
