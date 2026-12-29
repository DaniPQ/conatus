const name='conatus-garden-v3'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./index.html','./flor.png','./manifest.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(()=>caches.open(name).then(c=>c.match(e.request))))}
self.onpush=e=>{
const lines=['¿Qué te dio alegría hoy? Tu flor te espera en la bitácora.','Hoy también se crece bajo tierra. ¿Cómo estuvo tu día?','Es hora de tu bitácora. Hay una lectura entre los pétalos.','Dale un minuto a tu jardín. ¿Qué quieres recordar de hoy?','Una flor y una lectura para cerrar el día. Abre tu bitácora.']
e.waitUntil(self.registration.showNotification('Conatus 🌸',{body:lines[Math.floor(Date.now()/86400000)%lines.length],icon:'./flor.png',tag:'conatus'}))}
self.onnotificationclick=e=>{e.notification.close();e.waitUntil(clients.openWindow(self.registration.scope))}
