// Native links keep browser history, deep links and offline navigation working.
(() => {
 const pages = [
  ['week','Plan','plan.html#week','M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5'],
  ['recipes','Recipes','plan.html#recipes','M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14M5.5 9l3 .3m7 0 3-.3M5.5 13l3 .3m7 0 3-.3'],
  ['grocery','Groceries','plan.html#grocery','M2 9h20l-2.6 10a2 2 0 0 1-2 1.5H6.6a2 2 0 0 1-2-1.5L2 9Zm4 0 4-6m8 6-4-6m-2 10v4m-4-4 .5 4M16 13l-.5 4'],
  ['cooking','Cook','plan.html#cooking','M6 17v-3a5 5 0 1 1 2-9 5 5 0 0 1 8 0 5 5 0 1 1 2 9v3Zm0 0v4h12v-4m-8 0-1-5m5 5 1-5'],
  ['settings','Settings','setup.html','M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0']
 ]
 const bar = document.createElement('nav')
 bar.className = 'dock'
 bar.setAttribute('aria-label','Main')
 bar.innerHTML = pages.map(([id,label,url,path]) =>
  `<a href="${url}" data-page="${id}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>${label}</a>`).join('')
 document.body.append(bar)

 const groups = document.getElementById('groups')
 const collections = [
  ['recipes','All recipes','plan.html#recipes'],
  ['personal','My recipes','cookbook.html'],
  ['favorites','Favorites','plan.html#favorites']
 ]
 if (groups) groups.innerHTML = collections.map(([id,label,url]) =>
  `<a data-page="${id}" href="${url}">${label}</a>`).join('')

 function highlight() {
  const page = document.body.dataset.page || location.hash.slice(1)
  const collection = collections.some(([id])=>id===page)
  const active = collection ? 'recipes' : pages.some(([id])=>id===page) ? page : 'week'
  for (const link of bar.children) {
   if (link.dataset.page===active) link.setAttribute('aria-current','page')
   else link.removeAttribute('aria-current')
  }
  if (!groups) return
  groups.hidden = !collection
  for (const link of groups.children) {
   if (link.dataset.page===page) link.setAttribute('aria-current','page')
   else link.removeAttribute('aria-current')
  }
 }
 highlight()
 window.addEventListener('hashchange',highlight)
 if (location.protocol==='https:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.warn)
 }
})()
