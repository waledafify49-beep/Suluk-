// غيّر الرقم مع كل تحديث
const C='suluk-1',F=['./','index.html','capacitor.js','img.js','voice.js','app.js','fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2','fonts/baloo-bhaijaan-2-latin-wght-normal.woff2','fonts/cairo-arabic-wght-normal.woff2','fonts/cairo-latin-wght-normal.woff2','icons/icon-180.png','icons/icon-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('suluk-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
