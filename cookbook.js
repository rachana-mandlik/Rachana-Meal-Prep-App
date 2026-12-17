(() => {
const $ = id => document.getElementById(id)
const form = $('recipe'), editor = $('editor'), reader = $('reader')
const input = name => form.elements.namedItem(name)
const node = (tag, text, cls) => {
 const el = document.createElement(tag)
 if (text) el.textContent = text
 if (cls) el.className = cls
 return el
}
const database = new Promise((resolve,reject) => {
 const request = indexedDB.open('rachanaCookbook',1)
 request.onupgradeneeded = () => request.result.createObjectStore('recipes',{keyPath:'id',autoIncrement:true})
 request.onsuccess = () => resolve(request.result)
 request.onerror = () => reject(request.error)
})
async function store(action, value) {
 const db = await database
 return new Promise((resolve,reject) => {
  const tx = db.transaction('recipes',action==='getAll'?'readonly':'readwrite')
  const request = tx.objectStore('recipes')[action](value)
  tx.oncomplete = () => resolve(request.result)
  tx.onabort = () => reject(tx.error)
 })
}

let recipes = [], current, photo, controller
const summary = r => [r.yield && 'Serves '+r.yield, r.time].filter(Boolean).join(' · ')
const source = r => recipeImport.link(r.source)?.hostname.replace(/^www\./,'')
function picture(blob) {
 const img = node('img')
 img.alt = ''
 const url = URL.createObjectURL(blob)
 img.onload = img.onerror = () => URL.revokeObjectURL(url)
 img.src = url
 return img
}
function render() {
 const query = $('query').value.toLowerCase().trim()
 const collection = $('filter').value
 const results = $('results')
 results.replaceChildren()
 for (const r of recipes) {
  if (collection && collection!==r.collection) continue
  if (![r.title,r.ingredients,r.collection,r.notes,r.source].some(t=>t.toLowerCase().includes(query))) continue
  const card = node('button', '', 'catalog-card')
  if (r.photo) card.append(picture(r.photo))
  if (r.collection) card.append(node('span',r.collection,'tag'))
  card.append(node('b',r.title))
  if (summary(r)) card.append(node('small',summary(r)))
  const snippet = r.ingredients.replace(/\n/g,' · ') || r.notes || r.method
  if (snippet) card.append(node('span',snippet,'snippet'))
  card.append(node('small',(source(r) || 'My recipe')+' ›','source'))
  card.onclick = () => read(r)
  results.append(card)
 }
 $('none').hidden = !!results.childElementCount
}
async function refresh() {
 try {
  recipes = (await store('getAll')).reverse()
  const names = [...new Set(recipes.map(r=>r.collection).filter(Boolean))].sort()
  const selected = $('filter').value
  $('filter').replaceChildren(new Option('All collections',''), ...names.map(n=>new Option(n,n)))
  if (names.includes(selected)) $('filter').value = selected
  $('collections').replaceChildren(...names.map(n=>new Option(n,n)))
  $('library').hidden = !recipes.length
  $('empty').hidden = !!recipes.length
  render()
 } catch {
  $('status').textContent = 'Could not open your cookbook. Allow site storage in this browser and reload.'
 }
}
$('filter').onchange = $('query').oninput = render

function read(recipe) {
 current = recipe
 const body = $('details')
 const title = node('h2',recipe.title)
 title.id = 'dish'
 body.replaceChildren(title)
 if (recipe.photo) body.append(picture(recipe.photo))
 body.append(node('p',[recipe.collection,summary(recipe)].filter(Boolean).join(' · ')))
 if (source(recipe)) {
  const a = node('a','Open '+source(recipe)+' ↗')
  a.href = recipe.source
  a.target = '_blank'
  a.rel = 'noopener noreferrer'
  body.append(a)
 }
 if (recipe.ingredients) {
  body.append(node('h3','Ingredients'))
  for (const line of recipe.ingredients.split('\n').filter(Boolean)) {
   const label = node('label'), check = node('input')
   check.type = 'checkbox'
   label.append(check,node('span',line))
   body.append(label)
  }
 }
 if (recipe.method) {
  const list = node('ol')
  for (const line of recipe.method.split('\n').filter(Boolean)) list.append(node('li',line))
  body.append(node('h3','Method'),list)
 }
 if (recipe.notes) body.append(node('h3','Notes'),node('p',recipe.notes))
 $('delete-error').textContent = ''
 reader.showModal()
 reader.scrollTop = 0
}
$('delete').onclick = async () => {
 if (!confirm('Delete “'+current.title+'” from My recipes?')) return
 try {
  await store('delete',current.id)
  reader.close()
  $('status').textContent = 'Recipe deleted.'
  await refresh()
 } catch { $('delete-error').textContent = 'Could not delete the recipe. Please try again.' }
}

function showPhoto(blob) {
 photo = blob
 $('preview').hidden = !blob
 if (blob) $('preview').querySelector('img').replaceWith(picture(blob))
}
$('remove').onclick = () => { $('photo').value = ''; showPhoto(null) }
$('photo').onchange = async () => {
 const file = $('photo').files[0]
 if (!file) return
 $('save').disabled = true
 $('error').textContent = ''
 try {
  const image = await createImageBitmap(file)
  const canvas = node('canvas')
  const scale = Math.min(1,960/Math.max(image.width,image.height))
  canvas.width = image.width*scale
  canvas.height = image.height*scale
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height)
  image.close()
  const blob = await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.84))
  if (!blob) throw Error()
  if ($('photo').files[0]===file) showPhoto(blob)
 } catch {
  if ($('photo').files[0]===file) $('error').textContent = 'Could not add that photo. Try a JPEG or PNG.'
 } finally { $('save').disabled = false }
}

function fill(fields) {
 for (const [name,value] of Object.entries(fields)) {
  if (value && input(name)?.name) input(name).value = value
 }
}
function edit(recipe, draft={}) {
 current = recipe
 form.reset()
 $('heading').textContent = recipe ? 'Edit recipe' : 'Add recipe'
 $('paste').open = $('upload').open = false
 $('error').textContent = $('feedback').textContent = ''
 fill(recipe || draft)
 showPhoto(recipe?.photo)
 editor.showModal()
 editor.scrollTop = 0
}
$('add').onclick = $('first').onclick = () => edit(null)
$('edit').onclick = () => { reader.close(); edit(current) }
for (const cancel of document.querySelectorAll('.cancel')) cancel.onclick = () => cancel.closest('dialog').close()
editor.onclose = () => controller?.abort()

function applyImport(fields) {
 const changes = Object.entries(fields).filter(([key,value])=>value && input(key).value && input(key).value!==value)
 if (changes.length && !confirm('Replace these fields with imported text? '+changes.map(([key])=>key).join(', '))) return
 fill(fields)
 $('feedback').textContent = 'Check the title, ingredients and steps below before saving.'
 return true
}
$('parse').onclick = () => {
 if (!$('raw').value.trim()) {
  $('feedback').textContent = 'Paste a recipe first.'
  return
 }
 if (applyImport(recipeImport.caption($('raw').value))) {
  $('raw').value = ''
  $('paste').open = false
 }
}
function importPage(html) {
 const fields = recipeImport.website(html)
 if (!fields || !(fields.ingredients || fields.method)) throw Error()
 if (!applyImport(fields)) $('feedback').textContent = 'Import canceled.'
}
$('html-file').onchange = async () => {
 const file = $('html-file').files[0]
 if (!file) return
 try {
  if (file.size>5000000) throw Error()
  const html = await file.text()
  if ($('html-file').files[0]===file) importPage(html)
 } catch {
  $('feedback').textContent = 'Choose an HTML page under 5 MB with recipe data, or paste the recipe text.'
 }
}
$('fetch').onclick = async () => {
 const url = recipeImport.link(input('source').value.trim())
 if (url?.protocol!=='https:') {
  $('feedback').textContent = 'Enter an https:// link to import a recipe.'
  return
 }
 const request = new AbortController()
 controller = request
 const timer = setTimeout(()=>request.abort(),10000)
 $('fetch').disabled = true
 $('feedback').textContent = 'Looking for a recipe…'
 try {
  const response = await fetch(url,{credentials:'omit',signal:request.signal})
  if (!response.ok || +response.headers.get('content-length')>5000000) throw Error()
  const html = await response.text()
  if (recipeImport.link(input('source').value)?.href!==url.href) {
   $('feedback').textContent = 'Link changed. Try importing again.'
  } else importPage(html)
 } catch {
  if (!editor.open) return
  $('feedback').textContent = 'Couldn’t read this page. Paste its recipe text below or add a title to save the link.'
  $('paste').open = true
 } finally {
  clearTimeout(timer)
  $('fetch').disabled = false
  controller = null
 }
}

form.onsubmit = async event => {
 event.preventDefault()
 const recipe = Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,value.trim()]))
 if (!recipe.title) return void ($('error').textContent = 'Enter a recipe title.')
 if (recipe.source && !recipeImport.link(recipe.source)) return void ($('error').textContent = 'Use an HTTP or HTTPS source link without credentials.')
 if ($('raw').value.trim()) {
  $('paste').open = true
  $('raw').focus()
  $('feedback').textContent = 'Organize your pasted text or clear it before saving.'
  return
 }
 if (current) recipe.id = current.id
 if (recipe.source && recipes.some(r=>r.id!==recipe.id && r.source===recipe.source) && !confirm('This link is already saved. Save another copy?')) return
 $('save').disabled = true
 try {
  await store('put',{...recipe,photo})
  editor.close()
  $('status').textContent = 'Saved “'+recipe.title+'”.'
  $('query').value = $('filter').value = ''
  await refresh()
 } catch { $('error').textContent = 'Could not save. Check browser storage or remove the photo and try again.' }
 finally { $('save').disabled = false }
}

refresh()
window.addEventListener('pageshow',event=>{ if (event.persisted) refresh() })
const shared = new URLSearchParams(location.search)
if (shared.has('url') || shared.has('text') || shared.has('title')) {
 const fields = recipeImport.caption(shared.get('text') || '')
 const url = recipeImport.link(shared.get('url'))
 if (url) fields.source = url.href
 if (shared.get('title')) {
  if (fields.title && fields.title!==shared.get('title')) fields.notes = [fields.title,fields.notes].filter(Boolean).join('\n')
  fields.title = shared.get('title')
 }
 edit(null,fields)
} else if (location.hash==='#add') edit(null)
if (location.search || location.hash) history.replaceState(null,'',location.href.split(/[?#]/)[0])
if (location.protocol==='https:' && 'serviceWorker' in navigator) {
 navigator.serviceWorker.register('./sw.js').catch(console.warn)
}
})()
