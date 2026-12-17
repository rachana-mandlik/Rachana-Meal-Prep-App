const prefix='rachana-meal-'
const version=prefix+'22'
const files=['./','./cookbook.html','./cookbook.css','./cookbook.js','./recipe-import.js','./photos/dishes/h001.webp','./photos/dishes/h005.webp','./photos/dishes/h006.webp','./index.html','./style.css','./navigation.js','./photos/dishes/h007.webp','./photos/dishes/h039.webp','./photos/dishes/h043.webp','./fonts/nunito.woff2','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./foods.js','./recipes.js','./art.js','./app.js','./library.js','./health/catalog.js','./week.js','./planner.js','./setup.html','./setup.js','./ingredients.js','./health/rules.js','./health/engine.js','./health/recipes.js','./health/world.js','./health/profile.js','./health/plan-engine.js','./health/cooking.js','./plan.html','./plan.js','./health/photos.js','./photos/new-menu.jpg','./photos/540e425e.jpg','./photos/98dbb9ac.jpg']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 const url=new URL(e.request.url)
 // Keep shared captions out of network requests when the installed app handles a share.
 if(e.request.mode==='navigate' && url.pathname.endsWith('/cookbook.html') && url.search){
  url.search=''
  e.respondWith(caches.match(url.href).then(page=>page||fetch(url.href)))
  return
 }
 const photo=url.pathname.includes('/photos/')
 e.respondWith(fetch(e.request).then(r=>{if(photo&&r.ok){const copy=r.clone();caches.open(version).then(c=>c.put(e.request,copy))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('./index.html'):Response.error())))
})
