const base=new URL(self.registration.scope);
const prefix='mtg-b1000-alarm-'+base.pathname+'@';
const cacheName=prefix+'0.1.21';
const urls=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(f=>new URL(f,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const store=await caches.open(cacheName);
 await store.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys()){
  if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
  if(key==='casio-b1000-calc-v020-ruler-controls'){
   const old=await caches.open(key);
   if(await old.match(base.href))await caches.delete(key);
  }
 }
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==base.origin)return;
 url.search='';url.hash='';
 if(!urls.includes(url.href))return;
 e.respondWith((async()=>{
  const store=await caches.open(cacheName);
  return (await store.match(url.href))||fetch(req);
 })());
});
