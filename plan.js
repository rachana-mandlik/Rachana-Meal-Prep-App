// Weekly plan and grocery list screens. The plan and ticked groceries are saved only in this browser.
(() => {
const planKey = 'rachanaMealPrepPlan'
const slotLabels = {smoothie:'Smoothie', breakfast:'Breakfast', lunch:'Lunch', dinner:'Dinner'}
const $ = id => document.getElementById(id)
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const read = key => { try { return JSON.parse(localStorage.getItem(key)) } catch { return null } }
const profile = cleanProfile(read(profileKey))

let tab = 'week', day = 0, plan = null
const tracks = trackList(profile)
const signature = JSON.stringify([2, {...profile, step:0}])
function save() { try { localStorage.setItem(planKey, JSON.stringify(plan)) } catch {} }
// A saved plan is reused until the answers change or a recipe no longer exists.
function loadPlan() {
 const saved = read(planKey)
 // The retired medicines field never affected recipe selection or groceries.
 if (saved && saved.signature !== signature) {
  try {
   const [version, answers] = JSON.parse(saved.signature)
   delete answers.medications
   saved.signature = JSON.stringify([version, answers])
  } catch { /* Invalid signatures fall back to a fresh plan. */ }
 }
 const usable = saved && saved.signature === signature && Array.isArray(saved.picks) && saved.picks.length === tracks.length
  && saved.picks.every((p, n) => p && Object.keys(neededPicks(tracks[n].meals)).every(meal => Array.isArray(p[meal]) && p[meal].every(id => recipeById[id]?.meal === meal)))
 plan = usable ? {...saved, bought:Array.isArray(saved.bought) ? saved.bought : []} : {signature, picks:choosePicks(profile), bought:[]}
 refreshWeek()
}
// Illustrations reuse the library's bowl drawing (art.js). Foods it has no colour for borrow a similar one.
const artAlias = {blueberries:'blueberry', redLentils:'lentils', blackEyed:'beans', whiteBeans:'butterBeans', edamame:'peas', chunks:'tofu',
 bitterGourd:'zucchini', drumstick:'greenBeans', greenChili:'greenBeans', besan:'besan', semolina:'couscous', wheatFlour:'bread', flax:'walnuts', sesame:'oats', sunflower:'pumpkin'}
function artFor(r) {
 const items = {}
 for (const {id, g} of r.ingredients) { const key = pantryFoods[id]; if (key) items[artAlias[key] || key] = (items[artAlias[key] || key] || 0) + g }
 return {id:200 + parseInt(r.id.slice(1)), type:{smoothie:1, breakfast:2, main:3}[r.meal], items}
}
function picture(r, cls) {
 const hero = cls === 'hero'
 const title = esc(r.title)
 const photo = recipePhotos[r.id]
 if (photo) return `<img src="${esc(photo.file)}" class="${cls}" width="480" height="320" loading="lazy" alt="${hero ? esc(photo.alt) : ''}">`
 if (r.original?.tile !== undefined) return `<span class="${cls} weekly-image">${mealPhoto(r.original)}</span>`
 if (illustratedDishes.has(r.id)) {
  return `<img class="${cls} dish-image" src="photos/dishes/${r.id}.webp" width="300" height="300" decoding="async" loading="${hero?'eager':'lazy'}" alt="${hero?'Illustration of '+title:''}">`
 }
 return `<canvas width="600" height="390" class="${cls}" data-art="${r.id}" aria-hidden="true"></canvas>`
}
function pictureNote(r) {
 const photo=recipePhotos[r.id]
 if (photo) return `<p><small>A similar dish. Photo by <a href="${esc(photo.link)}" target="_blank" rel="noopener">${esc(photo.by)} on Pexels</a>.</small></p>`
 if (illustratedDishes.has(r.id)) return '<p class="picture-note"><small>AI-generated illustration. Follow the ingredient list for this recipe.</small></p>'
 return '<p class="picture-note"><small>Illustrative serving suggestion. Ingredients and presentation may vary.</small></p>'
}
function drawPictures(root) {
 for (const canvas of root.querySelectorAll('canvas[data-art]')) { illustrate(canvas, artFor(catalogById[canvas.dataset.art])); canvas.removeAttribute('data-art') }
}
let weekData
function refreshWeek() {
 const days = plan.picks.map((picks,n) => weekFor(picks,tracks[n].meals))
 weekData = {days, groceries:groceryList(days), cooking:sessions.map(s=>sessionSteps(days,s))}
 save()
}

function dayTotals(meals, diet) {
 const sum = key => meals.reduce((s, m) => s + (evaluated(recipeById[m.id]).nutrition.value[key] || 0), 0)
 const {female, male} = dailyReference, sodium = Math.round(sum('sodium'))
 return `<p class="totals"><b>${dietTypes[diet].label}, planned meals today:</b> ${Math.round(sum('kcal'))} kcal · ${Math.round(sum('protein'))} g protein ·
 ${Math.round(sum('fiber'))} g fiber (daily reference: women ${female.fiber} g, men ${male.fiber} g) · ${sum('iron').toFixed(1)} mg iron (women ${female.iron} mg, men ${male.iron} mg) · ${sodium} mg sodium (limit ${female.sodiumMax} mg)
 ${sodium > female.sodiumMax ? '<span class="short">Sodium is over the daily limit. Try swapping a meal.</span>' : ''}</p>`
}
const favoriteKey = 'rachanaMealPrepFavorites'
const storedHearts = read(favoriteKey) ?? read('rachanaMealPrepSaved') ?? read('sprigPantry')
const favorites = new Set((Array.isArray(storedHearts)?storedHearts:[])
 .map(id=>/^\d+$/.test(id)?'l'+id:id).filter(id=>Object.hasOwn(catalogById,id)))
function heart(r) {
 const on=favorites.has(r.id)
 return `<button type="button" class="favorite-btn" data-heart="${r.id}" aria-pressed="${on}" aria-label="Favorite ${esc(r.title)}">${on?'♥':'♡'}</button>`
}
function mealCard(meal, track) {
 const r = recipeById[meal.id], e = evaluated(r), v = e.nutrition.value
 const matched = [...profile.conditions, ...profile.goals].filter(k => e.tags[k])
 return `<article class="meal">
 ${picture(r, 'thumb')}
 <div class="meal-info">
 <div class="meal-meta"><span class="tag">${dietTypes[tracks[track].diet].label}</span>
 <small class="storage">${storageAdvice(r, day)}</small></div>
 <button type="button" class="open" data-recipe="${r.id}">${esc(r.title)} ›</button>
 <small>${r.time.prep + r.time.cook} min · ${Math.round(v.kcal)} kcal · ${Math.round(v.protein)} g protein · ${Math.round(v.fiber)} g fiber</small>
 ${matched.length ? `<small>Supports: ${esc(matched.map(k => e.tags[k].label).join(', '))}</small>` : ''}
 </div>
 <div class="meal-actions">${heart(r)}
 <button type="button" class="swap" data-meal="${meal.meal}" data-index="${meal.index}" data-track="${track}" aria-label="Swap ${esc(r.title)}">Swap recipe</button></div></article>`
}
function weekView() {
 const all = weekData.days
 const missing = []
 const slots = profile.meals.map(slot => {
  const cards = all.map((days, n) => {
   const meal = days[day].find(m => m.slot === slot)
   if (!meal && tracks[n].meals.includes(slot)) missing.push(`${dietTypes[tracks[n].diet].label} ${slotLabels[slot].toLowerCase()}`)
   return meal ? mealCard(meal, n) : ''
  }).join('')
  return cards ? `<h3>${slotLabels[slot]}</h3><div class="meals">${cards}</div>` : ''
 }).join('')
 return `<div class="chips days">${weekDays.map((name, d) => `<button type="button" data-day="${d}" aria-pressed="${d === day}" aria-label="${name}">${name.slice(0, 3)}</button>`).join('')}</div>
 <h2>${weekDays[day]}</h2>
 ${missing.length ? `<p class="short">No recipe fits: ${missing.join(', ')}. <a href="index.html">Change your answers</a>.</p>` : ''}
 ${slots}
 ${all.map((days, n) => days[day].length ? dayTotals(days[day], tracks[n].diet) : '').join('')}
 <p><small>Swapping a recipe changes every day it appears. A swap is not re-ordered for storage, so check the storage note.</small></p>`
}
function cookLink(r) {
 return `<button type="button" class="open" data-recipe="${r.id}">${esc(r.title)}</button>`
}
function cookTask(t) {
 const station = t.stations.join(' · ') + (t.temp?' · '+t.temp:'')
 const head = `<div class="station">${esc(station)}</div>`
 if (!t.r) return `<div class="job">${head}<strong>${esc(t.title)}</strong>
  ${t.amount ? `<div>${esc(t.amount)}</div>` : ''}
  <p>${esc(t.text)}</p><small>${t.portions.map(p=>esc(p.title)+' · '+p.g+' g').join('<br>')}</small></div>`
 const {r,n,days,freeze} = t
 const first = r.steps.find(step=>!/marinate|soak the (dry )?red lentils/i.test(step) && !/^Boil the eggs? for/i.test(step)) || r.steps[0]
 const grams = r.ingredients.map(i => `${esc(pantryById[i.id].name)} ${i.g*n} g${i.state && i.state!=='raw'?' '+i.state:''}`)
 return `<div class="job">${head}${cookLink(r)}
 <div>${count(n,'serving')} · ${days.join(', ')}</div>
 <p>${n>1?'<b>Per serving · </b>':''}${esc(first)}</p>
 ${t.after.length?`<small>Use prepared batches · ${t.after.map(id=>esc(pantryById[id].name)).join(', ')}</small>`:''}
 ${r.id==='h010'?'<p>Batch the sauce only. Cook eggs and flatbread fresh.</p>':''}
 <details><summary>Batch weights &amp; full method</summary>
 <p>${grams.join(' · ')}</p>
 ${n>1?`<small>Weights above cover all ${n} servings. Multiply ingredient amounts in the original instructions below by ${n}. Keep temperatures unchanged.</small>`:''}
 <ol>${r.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>
 ${r.note?`<p>${esc(r.note)}</p>`:''}</details>
 ${r.storage.addFresh?`<small>Finish fresh · ${esc(r.storage.addFresh)}</small>`:''}
 ${freeze.length?`<p class="short">Freeze on prep day for ${freeze.join(', ')}. Thaw overnight in the fridge.</p>`:''}</div>`
}
function cookingSession({produce,advance,later,rounds},s) {
 const jobs = rounds.flat()
 const meat = jobs.some(t=>t.r && !evaluated(t.r).diets.includes('vegetarian'))
 const oven = jobs.find(t=>t.temp)
 const parts = []
 if (rounds.length) {
  parts.push(['Wash & prepare', `${jobs.some(t=>t.tools.includes('pressure'))?'<p>Before starting, check which dried pulses need soaking. Use fully cooked beans if short on time.</p>':''}<p>${produce.length?'Rinse the produce you need today. '+esc(produce.join(', '))+'.':''}
  Use the chopper for ingredients that need the same cut. Keep portions separate by recipe and set aside fresh toppings.</p>
  ${meat?'<p>Prep vegetarian food first. Use separate boards, pans and utensils for eggs, meat and fish. Do not wash raw chicken. Wash hands and clean surfaces after handling it.</p>':''}
  ${jobs.some(t=>t.r?.ingredients.some(i=>i.id==='ing_shrimps_prawns'))?'<p>Use fully cooked, peeled prawns.</p>':''}
  ${advance.map(({r,n})=>`<p>Start ahead · ${cookLink(r)} · ${count(n,'serving')}. Per serving — ${esc(r.steps.find(step=>/marinate|soak the (dry )?red lentils/i.test(step)))} ${r.id==='h011'?'Marinate in the fridge.':''}</p>`).join('')}
  ${oven?`<p>Preheat the oven to ${oven.temp} before starting ${cookLink(oven.r)}.</p>`:''}`])
  rounds.forEach((round,i)=>parts.push([i?'As equipment frees up':'Start the first batches',
   `<div class="jobgrid">${round.map(cookTask).join('')}</div>`]))
  parts.push(['Portion & store as dishes finish',`<p>Label shallow containers by dish and day. Refrigerate at 4 °C or colder within two hours, or one hour above 32 °C. Follow the freezer notes on each dish. Keep fresh toppings separate.</p>
  <p>For hot leftovers, use the microwave one portion at a time or follow the recipe. Stir and check for 74 °C throughout.</p>`])
 }
 if (later.length) parts.push(['Prepare closer to serving',`<ul>${later.map(x=>`<li>${x.day} · ${cookLink(x.r)} — ${x.action}</li>`).join('')}</ul>`])
 if (!parts.length) return ''
 return `<details class="prep"><summary>${s.label}</summary>
 ${parts.map(([title,body],i)=>`<section><h3>Step ${i+1} · ${title}</h3>${body}</section>`).join('')}</details>`
}
function cookingView() {
 const body = sessions.map((s,i)=>cookingSession(weekData.cooking[i],s)).join('')
 return '<h2>Cooking plan</h2>' + (body ? `<p>Jobs in each step can run together. Start the next job when its equipment and ingredients are ready. Skip bases you already have cooked. Split large batches to fit your equipment.</p>${body}` : '<p>No batch cooking needed.</p>') +
 (profile.meals.includes('smoothie')?'<p>Blend smoothies fresh each day.</p>':'')
}
function groceryText() {
 return "Rachana's Meal Prep · grocery list\n" + weekData.groceries.map(g => `\n${g.aisle}\n` + g.items.map(i =>
  `- ${i.name}: ${i.amount}${i.staple ? ' (pantry staple, check first)' : ''}`).join('\n')).join('\n')
}
function groceryView() {
 const list = weekData.groceries
 if (!list.length) return '<p>No groceries yet. <a href="index.html">Change your answers</a> so that some recipes fit.</p>'
 return `<p>Monday to Sunday, for one serving of each suggested recipe${tracks.length > 1 ? ', across all your diet types' : ''}. Amounts are approximate. Buy a little extra produce to allow for trimming. Canned beans can replace dry ones: use the cooked weight, rinsed.</p>
 <div class="chips"><button type="button" id="copy">Copy list</button><button type="button" id="clear">Untick all</button><span id="copied" role="status"></span></div>
 ${list.map(g => `<fieldset><legend>${esc(g.aisle)}</legend><ul class="shop">${g.items.map(i =>
  `<li><label for="buy-${i.id}"><input type="checkbox" id="buy-${i.id}" data-buy="${i.id}"${plan.bought.includes(i.id) ? ' checked' : ''}>
  <span>${esc(i.name)}${i.staple ? ' <small>check you have</small>' : ''}</span><b>${esc(i.amount)}</b></label></li>`).join('')}</ul></fieldset>`).join('')}`
}

function recipeDetail(r) {
 const e = evaluated(r)
 const row = k => { const n = healthNutrients[k]; return `<div><small>${n.label}</small>${e.nutrition.missing.has(k) ? 'No data' : `${e.nutrition.value[k]} ${n.unit}`}</div>` }
 const chosen = [...profile.conditions, ...profile.goals]
 const why = [...e.why].sort((a, b) => chosen.includes(b.tag) - chosen.includes(a.tag))
 const fridge = !r.storage ? '' : r.storage.fridgeDays ? `Fridge: up to ${r.storage.fridgeDays} day${r.storage.fridgeDays > 1 ? 's' : ''} at 4 °C or colder.` : 'Do not refrigerate for later.'
 return `<button type="button" id="close" aria-label="Close">×</button>
 ${picture(r, 'hero')}${pictureNote(r)}
 <h2>${esc(r.title)}</h2><p>${r.original?types[r.original.type]+' · '+r.original.time+' min active prep':esc(r.style)+' · '+r.time.prep+' min prep, '+r.time.cook+' min cooking'} · 1 serving</p>
 <p>${Object.values(e.tags).map(t => `<span class="tag">${esc(t.label)}${t.status === 'earned' ? '' : ' (provisional)'}</span>`).join(' ')}</p>
 <h3>Ingredients</h3><ul>${r.ingredients.map(i => `<li>${esc(pantryById[i.id].name)}: ${i.g} g${i.state && i.state !== 'raw' ? ' ' + i.state : ''}${i.measure?' ('+esc(i.measure)+')':''}</li>`).join('')}</ul>
 <h3>Method</h3><ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${r.note ? `<p>${esc(r.note)}</p>` : ''}
 ${r.storage?`<h3>Storage</h3><ul><li>${fridge}</li><li>${r.storage.freezeMonths ? `Freezer: up to ${r.storage.freezeMonths} months.` : 'Do not freeze.'}</li><li>${esc(r.storage.reheat)}</li>${r.storage.addFresh ? `<li>Add fresh: ${esc(r.storage.addFresh)}</li>` : ''}</ul>` : ''}
 <h3>Nutrition per serving</h3><div class="stats">${['kcal','protein','fiber','carbs','fat','satFat','iron','folate','vitA','vitC','b6','b12','magnesium','calcium','potassium','sodium','selenium','zinc'].map(row).join('')}</div>
 <h3>Why it helps</h3>${why.map(w => `<p><b>${esc(w.label)}.</b> ${esc(w.summary)} ${esc(w.points.join('. '))}.</p>`).join('') || '<p>No condition or goal rules are met.</p>'}
 ${e.allergens.length ? `<p><b>Contains:</b> ${esc(e.allergens.join(', ').replace(/_/g, ' '))}. Check package labels.</p>` : ''}
 ${[...e.proxies, ...(e.estimated.length ? ['Not counted in nutrition: ' + e.estimated.join(', ') + '.'] : [])].map(t => `<p><small>${esc(t)}</small></p>`).join('')}`
}

let cuisine='', sortKey='protein', shown=12
function tagGroup(e,kind,label) {
 const tags=Object.values(e.tags).filter(t=>t.kind===kind)
 return `<div class="catalog-tags ${kind}"><strong>${label}</strong>
 ${tags.map(t=>`<span class="tag">${esc(t.label)}${t.status==='provisional'?' (provisional)':''}</span>`).join('') || '<small>No matching tags</small>'}</div>`
}
function catalogResults() {
 const savedOnly=tab==='favorites'
 const rows=savedOnly?catalogRows('','').filter(r=>favorites.has(r.id)):catalogRows(cuisine,sortKey)
 const limit=savedOnly?rows.length:shown
 if(savedOnly&&!rows.length) return '<p>Tap the ♡ on a recipe in Week plan or All recipes to save it here.</p>'
 return `<p role="status">Showing ${Math.min(limit,rows.length)} of ${rows.length} recipes · per serving</p>
 <div class="catalog-grid">${rows.slice(0,limit).map(r=>{
  const e=evaluated(r), v=e.nutrition.value
  const metrics=[...new Set([sortKey,'protein','fiber'])].filter(Boolean)
  const excluded=profile.avoid.some(id=>r.ingredients.some(i=>i.id===id)) || profile.allergies.some(a=>allergyGroups[a].tags.some(t=>e.allergens.includes(t)))
  return `<div class="catalog-card"><div class="heart-row"><small>${esc(catalogCuisine(r))} · ${r.original?types[r.original.type]:r.meal==='main'?'Lunch / Dinner':mealChoices[r.meal]}</small>${heart(r)}</div>
  <button type="button" class="open catalog-title" data-recipe="${r.id}">${picture(r,'catalog-photo')}<span>${esc(r.title)} ›</span></button>
  ${excluded?'<strong class="short">Matches an allergy or food you avoid</strong>':''}
  <div class="catalog-values">${metrics.map(k=>`<span>${healthNutrients[k].label} <b>${v[k]===undefined?'No data':v[k]+' '+healthNutrients[k].unit}</b></span>`).join('')}</div>
  ${tagGroup(e,'condition','Health conditions')}${tagGroup(e,'goal','Goals')}</div>`
 }).join('')}</div>
 ${rows.length>limit?'<button type="button" class="cta" id="more-recipes">Show more recipes</button>':''}`
}
function catalogView() {
 return `<h2>All recipes</h2><a class="setup-link" href="cookbook.html#add">+ Save a recipe from a link or text</a><p>Browse the full collection across all diets. Tags reflect recipe nutrition rules. Provisional tags have incomplete data.</p>
 <div class="catalog-filters"><label>Cuisine<select id="cuisine"><option value="">All cuisines</option>
 ${cuisines.map(c=>`<option${c===cuisine?' selected':''}>${esc(c)}</option>`).join('')}</select></label>
 <label>Sort by<select id="nutrient"><option value="">Name · A–Z</option>
 ${catalogSorts.map(k=>`<option value="${k}"${k===sortKey?' selected':''}>${healthNutrients[k].label} · High to low</option>`).join('')}</select></label></div>
 <div id="catalog-results">${catalogResults()}</div>`
}

const tabViews = {week:weekView, grocery:groceryView, cooking:cookingView, recipes:catalogView, favorites:()=>'<h2>Favorites</h2><a class="setup-link" href="cookbook.html">Open my personal recipes →</a>'+catalogResults()}
function render() {
 $('content').setAttribute('aria-labelledby', 'tab-' + tab)
 for (const name of Object.keys(tabViews)) $('tab-' + name).setAttribute('aria-selected', String(name === tab))
 if (!profileComplete(profile) && tab !== 'recipes' && tab !== 'favorites') {
  $('content').innerHTML = '<p>Answer a few questions first, then your week appears here.</p><p><a class="cta" href="index.html">Start setup →</a></p>'
  return
 }
 $('content').innerHTML = tabViews[tab]()
 drawPictures($('content'))
}
$('tabs').addEventListener('click', e => { if (e.target.dataset.tab) { tab = e.target.dataset.tab; render() } })
$('content').addEventListener('click', e => {
 const d = e.target.closest?.('[data-recipe]')?.dataset || e.target.dataset
 if (d.heart) {
  const id=d.heart
  if (favorites.has(id)) favorites.delete(id)
  else favorites.add(id)
  try { localStorage.setItem(favoriteKey,JSON.stringify([...favorites])) }
  catch { $('week-update').textContent='Favorites are only available until this page closes.' }
  if (tab==='favorites') render()
  else for (const b of $('content').querySelectorAll(`[data-heart="${id}"]`)) {
   b.setAttribute('aria-pressed',String(favorites.has(id)))
   b.textContent=favorites.has(id)?'♥':'♡'
  }
  return
 }
 if (d.day !== undefined) day = +d.day
 else if (e.target.id==='more-recipes') {
  const offset=shown
  shown+=12
  $('catalog-results').innerHTML=catalogResults()
  drawPictures($('catalog-results'))
  $('catalog-results').querySelectorAll('.open')[offset]?.focus()
  return
 }
 else if (d.recipe) { $('detail').innerHTML = recipeDetail(catalogById[d.recipe]); drawPictures($('detail')); $('detail').showModal(); return }
 else if (d.meal) {
  if (!swapPick(plan.picks, +d.track, tracks[+d.track], d.meal, +d.index)) return alert('No other recipe fits these answers.')
  refreshWeek()
 } else if (e.target.id === 'clear') { plan.bought = []; save() }
 else if (e.target.id === 'copy') {
  const done = text => $('copied').textContent = text
  return void Promise.resolve().then(() => navigator.clipboard.writeText(groceryText())).then(() => done('Copied.'), () => done('Copying is not available in this browser.'))
 } else return
 render()
})
$('content').addEventListener('change', e => {
 if (e.target.id==='cuisine' || e.target.id==='nutrient') {
  cuisine=$('cuisine').value
  sortKey=$('nutrient').value
  shown=12
  $('catalog-results').innerHTML=catalogResults()
  drawPictures($('catalog-results'))
  return
 }
 const id = e.target.dataset.buy
 if (!id) return
 plan.bought = e.target.checked ? [...plan.bought, id] : plan.bought.filter(x => x !== id)
 save()
})
$('detail').addEventListener('click', e => { if (e.target.id === 'close' || e.target === $('detail')) $('detail').close() })
if (profileComplete(profile)) {
 loadPlan()
 const button = $('regenerate')
 button.hidden = false
 button.onclick = () => {
  const previous = plan
  const current = new Set(plan.picks.flatMap(p=>Object.values(p).flat()))
  const history = [...(plan.history||[]).filter(id=>!current.has(id)),...current]
  const picks = choosePicks(profile, plan.picks, history)
  if (!current.size || picks.some((p,i)=>Object.keys(p).some(m=>p[m].length<plan.picks[i][m].length))) {
   $('week-update').textContent = 'There are too few new recipes for a full week with these preferences. Your plan is unchanged.'
   return
  }
  plan = {signature, picks, history, bought:[]}
  if (tab !== 'grocery' && tab !== 'cooking') tab = 'week'
  day = 0
  refreshWeek()
  render()
  $('week-update').innerHTML = 'Week, grocery list and cooking plan updated. Grocery checks reset. <button type="button" class="open" id="undo-week">Undo</button>'
  $('undo-week').onclick = () => {
   plan = previous
   refreshWeek()
   $('week-update').textContent = 'Previous week and grocery checks restored.'
   render()
   button.focus()
  }
 }
}
render()
})()
