const prefix='rachana-meal-'
const version=prefix+'32'
const files=['./','./cookbook.html','./cookbook.css','./cookbook.js','./recipe-import.js','./photos/dishes/h001.webp?v=2','./photos/dishes/h005.webp?v=2','./photos/dishes/h006.webp?v=2','./index.html','./style.css','./navigation.js','./photos/dishes/h007.webp?v=3','./photos/dishes/h039.webp?v=2','./photos/dishes/h330.webp?v=2','./photos/dishes/h167.webp?v=2','./fonts/nunito.woff2','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./foods.js','./recipes.js','./library.js','./health/catalog.js','./week.js','./setup.html','./setup.js','./ingredients.js','./health/rules.js','./health/engine.js','./health/recipes.js','./health/smoothies.js','./health/world.js','./health/kitchen.js','./health/india.js','./health/global.js','./health/pairings.js','./health/variety.js','./health/vegetarian.js','./health/prenatal.js','./health/lean.js','./health/window.js','./health/matching.js','./health/profile.js','./health/plan-engine.js','./health/cooking.js','./plan.html','./grocery-icons.js','./photos/groceries.webp','./plan.js','./health/photos.js','./photos/dish-unavailable.svg']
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
 // Cache requested dishes individually. Do not fetch the complete library at install.
 if(url.pathname.includes('/photos/dishes/')){
  e.respondWith((async()=>{
   const cache=await caches.open(version)
   const hit=await cache.match(e.request)
   if(hit)return hit
   const response=await fetch(e.request)
   if(response.ok && response.headers.get('content-type')?.startsWith('image/')){
    try{await cache.put(e.request,response.clone())}catch{ /* Storage full. Still show the image. */ }
   }
   return response
  })())
  return
 }
 e.respondWith(fetch(e.request).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('./index.html'):Response.error())))
})
