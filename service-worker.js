const cacheName='jlv-musubi-8-act-06',base=new URL(self.registration.scope),index=new URL('index.html',base)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const res=await fetch(index,{cache:'no-store'})
 if(!res.ok||!(await res.clone().text()).includes('MUSUBI_V8_ACT_06'))throw Error('Versión incompleta')
 await (await caches.open(cacheName)).put(index,res)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('jlv-musubi-')&&k!==cacheName)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url)
 if(event.request.method!=='GET'||event.request.mode!=='navigate'||u.origin!==base.origin||![base.pathname,index.pathname].includes(u.pathname))return
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 try{const r=await fetch(event.request,{signal:AbortSignal.timeout(4500)});if(r.ok)return r}catch{}
 return await cache.match(index)||Response.error()
 })())
})
