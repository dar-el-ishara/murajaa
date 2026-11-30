const V="murajaa-v4",P="murajaa-";
const FILES=["./","./index.html","./data.js","./content.js","./app.js","./style.css","./manifest.webmanifest","./fonts/Cairo.ttf","./fonts/Tajawal-Regular.ttf","./fonts/Tajawal-Medium.ttf","./fonts/Tajawal-Bold.ttf","./icons/icon-192.png","./icons/icon-512.png","./icons/logo.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(e.request,c));return res}).catch(()=>caches.match("./index.html"))))});
