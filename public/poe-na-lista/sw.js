const prefix='poenalista-shell-',key=prefix+'0.1.0'
const files=['index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'].map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url)
 url.search=''
 const target=url.href===self.registration.scope?files[0]:url.href
 if(!files.includes(target))return
 event.respondWith(caches.open(key).then(async c=>{
  try{
   const res=await fetch(target,{cache:'no-cache'})
   if(res.ok&&!res.redirected){await c.put(target,res.clone());return res}
   return (await c.match(target))||res
  }catch{return (await c.match(target))||Response.error()}
 }))
})
