// One square WebP per built-in catalog ID. Photos for personal recipes live
// separately in IndexedDB and never pass through this renderer.
function picture(recipe, cls) {
 const detail = cls === 'hero'
 const description = detail ? 'AI-generated serving suggestion for '+recipe.title : ''
 const alt = description.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
 return `<img class="${cls} dish-image" src="photos/dishes/${recipe.id}.webp?v=${recipe.meal==='smoothie'?3:2}" width="300" height="300" decoding="async" loading="${detail?'eager':'lazy'}" alt="${alt}">`
}

// An unseen recipe may not have an offline image yet. Keep the recipe usable
// and retry the original URL when connectivity returns.
document.addEventListener('error', event => {
 const img = event.target
 if (!img.matches?.('img.dish-image') || img.dataset.retry) return
 img.dataset.retry = img.src
 img.dataset.originalAlt = img.alt
 img.src = 'photos/dish-unavailable.svg'
 if (img.alt) img.alt = 'Recipe image unavailable'
}, true)
window.addEventListener('online', () => {
 for (const img of document.querySelectorAll('img.dish-image[data-retry]')) {
  img.src = img.dataset.retry
  delete img.dataset.retry
  img.alt = img.dataset.originalAlt
  delete img.dataset.originalAlt
 }
})

// On a first visit the visible cards can finish loading before the service
// worker takes control. Send those same URLs through its cache once.
if ('serviceWorker' in navigator && !navigator.serviceWorker.controller) {
 navigator.serviceWorker.addEventListener('controllerchange', () => {
  const urls = new Set([...document.querySelectorAll('img.dish-image')]
   .filter(img => img.naturalWidth && !img.dataset.retry).map(img => img.src))
  for (const url of urls) fetch(url, {cache:'force-cache'}).catch(()=>{})
 }, {once:true})
}
