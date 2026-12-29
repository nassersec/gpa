/* النت أولاً عشان توصل التحديثات، والنسخة المحفوظة إذا ما فيه نت */
const CACHE="gpa-v1";
const FILES=["./","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("gpa-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=="GET"||(u.origin!==location.origin&&!font))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok||r.type==="opaque"){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("./"):Response.error()))));
});
