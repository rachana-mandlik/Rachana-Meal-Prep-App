const prefix='rachana-meal-'
const version=prefix+'18'
const files=['./','./index.html','./style.css','./photos/fruit-blush.jpg','./fonts/fraunces.woff2','./fonts/fredoka.woff2','./fonts/nunito.woff2','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./foods.js','./recipes.js','./art.js','./app.js','./library.js','./health/catalog.js','./week.js','./planner.js','./setup.html','./setup.js','./ingredients.js','./health/rules.js','./health/engine.js','./health/recipes.js','./health/profile.js','./health/plan-engine.js','./health/cooking.js','./plan.html','./plan.js','./health/photos.js','./photos/new-menu.jpg','./photos/540e425e.jpg','./photos/98dbb9ac.jpg']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 const photo=new URL(e.request.url).pathname.includes('/photos/')
 e.respondWith(fetch(e.request).then(r=>{if(photo&&r.ok){const copy=r.clone();caches.open(version).then(c=>c.put(e.request,copy))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('./index.html'):Response.error())))
})
