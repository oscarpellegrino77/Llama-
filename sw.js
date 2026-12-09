const V='543-v3';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function iso(r){if(!r||r.status===0||r.type==='opaque')return r;const h=new Headers(r.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','credentialless');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    try{
      const r=await fetch(e.request);
      if(r.status===200){try{(await caches.open(V)).put(e.request,r.clone())}catch(x){}}
      return iso(r)
    }catch(err){
      const m=await caches.match(e.request,{ignoreSearch:true});
      if(m)return iso(m);
      throw err
    }
  })())
});
