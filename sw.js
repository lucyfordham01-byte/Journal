/* lets the app open without internet */
const CDN=['cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('v1').then(c=>c.addAll(['./','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'])))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),own=u.origin===location.origin;
 if(e.request.method!=='GET'||!(own||CDN.includes(u.hostname)))return;
 const keep=async r=>{if((r.ok||r.type==='opaque')&&!u.search.includes('code='))(await caches.open('v1')).put(e.request,r.clone());return r};
 e.respondWith(own?fetch(e.request).then(keep).catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request).then(h=>h||fetch(e.request).then(keep)))});
