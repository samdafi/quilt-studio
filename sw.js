// Only store the static interface and its icons, never selected photos or projects.
const prefix='quilt-studio-static-'
const version=prefix+'v1'
const paths=['./','index.html','manifest.webmanifest','favicon.png','apple-touch-icon.png','icon-192.png','icon-512.png']
const assets=new Set(paths.map(name=>new URL(name,self.registration.scope).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(paths.map(s=>new Request(new URL(s,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!assets.has(event.request.url))return
 event.respondWith((async()=>{
   const cache=await caches.open(version)
   return await cache.match(event.request)||fetch(event.request)
 })())
})
