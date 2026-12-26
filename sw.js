// Primero la red (para recibir actualizaciones); sin conexión, la copia guardada
const C='rebelion-2',A=['./','manifest.webmanifest','icono-192.png','icono-512.png','privacidad.html','img-rodrigo.webp','img-esteban.webp','img-consejero.webp','img-espia.webp','img-leonor.webp','img-gael.webp','img-mesam.webp','img-mesaw.webp','img-tronom.webp','img-tronow.webp','img-carga.webp','img-mapa.webp','img-sello.webp','audio-menu.mp3','audio-juego.mp3','audio-guerra.mp3','audio-bien.mp3','audio-mal.mp3','audio-clic.mp3','audio-decidir.mp3','audio-pagina.mp3','audio-agente.mp3','audio-aplazar.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('rebelion-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
