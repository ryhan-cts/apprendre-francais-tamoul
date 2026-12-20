const V='fr-ta-2f4b29aa';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fr-ta-')&&n!==V&&n!=='fr-ta-polices'&&n!=='fr-ta-audio').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
const police=/fonts\.(googleapis|gstatic)\.com$/.test(u.host);if(u.origin!==location.origin&&!police)return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put('index.html',c))}return res}).catch(()=>caches.match('index.html')));return}
e.respondWith(caches.match(e.request,{ignoreSearch:!police}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&police){const c=res.clone();caches.open('fr-ta-polices').then(x=>x.put(e.request,c))}return res}).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())))});
