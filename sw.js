const prefix='rachana-meal-'
const version=prefix+'1'
const files=['./','./index.html','./style.css','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./foods.js','./recipes.js','./art.js','./app.js','./week.js','./planner.js','./photos/new-menu.jpg','./photos/540e425e.jpg','./photos/98dbb9ac.jpg']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(fetch(e.request).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('./index.html'):Response.error())))
})
