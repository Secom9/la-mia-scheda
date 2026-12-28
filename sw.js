// Prima la rete, per avere sempre l'ultima versione; senza internet usa la copia salvata
const C='palestra-1',F=['./','index.html','mosse.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('palestra-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;const mio=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mio&&!font)return;
  e.respondWith((async()=>{const c=await caches.open(C),q=await c.match(e.request,{ignoreSearch:mio});if(font&&q)return q;
    try{const r=await Promise.race([fetch(e.request),new Promise((_,n)=>q&&setTimeout(()=>n(0),3000))]);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}catch{return q||(e.request.mode==='navigate'?c.match('./'):Response.error())}})())});
