// Weekly plan and grocery list screens. The plan and ticked groceries are saved only in this browser.
(() => {
const planKey = 'rachanaMealPrepPlan'
const slotLabels = {smoothie:'Smoothie', breakfast:'Breakfast', lunch:'Lunch', dinner:'Dinner', snack:'Snack', soup:'Soup'}
const $ = id => document.getElementById(id)
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const read = key => { try { return JSON.parse(localStorage.getItem(key)) } catch { return null } }
const savedProfile = cleanProfile(read(profileKey))
// Never show the previous restrictive schedule while a prenatal edit is in progress.
let pendingPrenatal = null
try {
 const draft=cleanProfile(JSON.parse(sessionStorage.getItem(draftKey)))
 if (pregnant(draft)) pendingPrenatal=draft
} catch { /* No draft in this tab. */ }
const profile = pendingPrenatal || savedProfile
window.addEventListener('pageshow',e=>{ if (e.persisted) location.reload() })
window.addEventListener('storage',e=>{ if (e.key===profileKey) location.reload() })

let tab = 'week', day = (new Date().getDay()+6)%7, plan = null
const tracks = trackList(profile)
const signature = JSON.stringify([2, {...profile, step:0}])
function save() { try { localStorage.setItem(planKey, JSON.stringify(plan)) } catch {} }
// A saved plan is reused until the answers change or a recipe no longer exists.
function loadPlan() {
 const saved = read(planKey)
 // Normalize earlier saves, then check every slot against the current rules.
 if (saved && saved.signature !== signature) {
  try {
   const [version,answers] = JSON.parse(saved.signature)
   saved.signature = JSON.stringify([version,{...cleanProfile(answers),step:0}])
  } catch { /* Invalid signatures fall back to a fresh plan. */ }
 }
 if (Array.isArray(saved?.picks)) for (const pick of saved.picks) {
  if (pick && typeof pick==='object' && !pick.window) {
   pick.snack ??= []
   pick.soup ??= []
   if (pick.main?.length===0) {
    pick.lunch ??= []
    pick.dinner ??= []
   }
  }
 }
 const usable = saved && saved.signature===signature && Array.isArray(saved.picks) && saved.picks.length===tracks.length
  && (windowActive(profile)?validWindowWeek(saved.picks,profile):
  saved.picks.every((p,n)=>p && !p.window && Object.entries(neededPicks(tracks[n].meals, !!(p.lunch || p.dinner))).every(([meal,need])=>{
   const ids=p[meal]
   if (!Array.isArray(ids) || (!need && ids.length)) return false
   const valid=new Set(need?candidates(meal,tracks[n]).map(c=>c.r.id):[])
   return ids.every(id=>valid.has(id))
  })))
 plan = usable ? {...saved, bought:Array.isArray(saved.bought) ? saved.bought : []} : {signature, picks:choosePicks(profile), bought:[]}
 if (usable) plan.picks.forEach((p,n)=>completeDailyPicks(p,tracks[n]))
 refreshWeek()
}
let weekData
function refreshWeek() {
 const days = plan.picks.map((picks,n) => weekFor(picks,tracks[n].meals))
 weekData = {days, groceries:groceryList(days), cooking:sessions.map(s=>sessionSteps(days,s))}
 save()
}

function coverageView(meals) {
 const targets=windowTargets(profile)
 const v=windowTotals(meals.map(m=>m.id))
 if (!windowPasses(v,targets)) return '<div class="short">No combination found for this day within your energy, nutrient and food preferences. Try adding a meal type or cuisine. Keep your allergy restrictions and check your needs with a dietitian. <a href="setup.html">Edit preferences</a></div>'
 const {minimum,maximum}=targets
 const values=windowKeys.map(k=>{
  const n=healthNutrients[k]
  const max={fat:v.kcal*.35/9,carbs:v.kcal*.65/4,satFat:v.kcal*.1/9,protein:v.kcal*.35/4,...maximum}[k]
  const low=minimum[k]
  const range=low && max?Math.ceil(low)+'–'+Math.floor(max):low?'≥ '+low:'≤ '+Math.floor(max)
  return `<tr><th scope="row">${n.label}</th><td>${+v[k].toFixed(2)} ${n.unit}</td><td>${range} ${n.unit}</td></tr>`
 }).join('')
 return `<details class="coverage"><summary>Eating window · ${Math.round(v.kcal)} kcal · ${Math.round(v.protein)} g protein</summary>
 <p>${meals.length} servings ${planPolicy(profile).omad?'at one sitting':'in your eating window'} meet the targets below together.</p>
 <table><thead><tr><th>Nutrient</th><th>Estimated</th><th>Daily target</th></tr></thead><tbody>${values}</tbody></table>
 <p><small>These adult estimates cover the nutrients shown. They cannot establish personal adequacy or whether fasting is safe for you. Check portions with your clinician.</small></p></details>`
}
function dayTotals(meals, diet) {
 const sum = key => meals.reduce((s, m) => s + (evaluated(recipeById[m.id]).nutrition.value[key] || 0), 0)
 const ref=profile.sex?nutritionReference(profile):{}
 const summary=(key,unit,decimal=0)=>meals.some(m=>evaluated(recipeById[m.id]).nutrition.missing.has(key))
  ? 'Incomplete '+healthNutrients[key].label.toLowerCase()+' data'
  : sum(key).toFixed(decimal)+(ref[key]?' / '+(key==='protein'?proteinReference(ref):ref[key]):'')+' '+unit
 const totals=[summary('kcal','kcal'),summary('protein','g protein'),summary('fiber','g fiber'),summary('iron','mg iron',1),
  summary('calcium','mg calcium'),summary('folate','µg folate'),summary('sodium','mg sodium')]
 return `<p class="totals"><b>${diet?planDiets[diet].label+' · ':''}Planned servings today</b><br>${totals.join(' · ')}
 <br><small>Values after / are daily references. Your chosen servings may cover only part of the day.</small>
 ${sum('sodium')>(ref.sodiumMax||2300)?'<span class="short">Sodium is over the daily limit. Try swapping a meal.</span>':''}</p>`
}
function profileSummary() {
 if (profile.schema===1) return '<p>Try the new <a href="setup.html">health and cuisine preferences</a>.</p>'
 return `<details class="profile-summary"><summary>${trackNames[planPolicy(profile).track]} · Your profile</summary>
 <dl>${summaryRows(profile).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
 ${focusText(profile).map(t=>`<p>${esc(t)}</p>`).join('')}${nutritionSources(profile)}
 <p><a href="setup.html">Change preferences</a></p></details>`
}
// Pick the largest known contributor so the explanation is specific to the dish.
function highlights(r,e) {
 const match=recipeMatch(r,profile,e)
 if (!match) return ''
 const {cuisine,reasons}=match
 const policy=planPolicy(profile)
 const key=policy.prenatal?['','folate','iron','calcium'][profile.trimester]:
  profile.goals.includes('bone')||profile.focus.includes('menopause')||profile.focus.includes('postpartum')?'calcium':
  profile.goals.includes('gut')?'fiber':profile.goals.includes('skinHair')?'vitC':profile.goals.includes('wellbeing')?'magnesium':'protein'
 const contribution=i=>(foods[nutrientLinks[i.id]]?.[healthNutrients[key].col]||0)*i.g
 const top=r.ingredients.reduce((a,b)=>contribution(a)>contribution(b)?a:b)
 const lines=[]
 if (cuisine) {
  const names=cuisine.match.slice().sort((a,b)=>b.g-a.g).slice(0,3).map(i=>pantryById[i.id].name.toLowerCase())
  lines.push((cuisine.name==='Other'?'Favorite':cuisine.name)+' ingredients · '+names.join(', '))
 }
 if (contribution(top)>0) lines.push('Main source of '+healthNutrients[key].label.replace(/^./,c=>c.toLowerCase())+' · '+pantryById[top.id].name)
 return `<div class="meal-reason">${[...lines,...reasons].map(esc).join('<br>')}</div>`
}
const visibleTag=t=>!pregnant(profile) || !['Weight loss','Weight gain','Low fat'].includes(t.label)
const favoriteKey = 'rachanaMealPrepFavorites'
const storedHearts = read(favoriteKey) ?? read('rachanaMealPrepSaved') ?? read('sprigPantry')
const favorites = new Set((Array.isArray(storedHearts)?storedHearts:[])
 .map(id=>/^\d+$/.test(id)?'l'+id:id).filter(id=>Object.hasOwn(catalogById,id)))
function heart(r) {
 const on=favorites.has(r.id)
 return `<button type="button" class="favorite-btn" data-heart="${r.id}" aria-pressed="${on}" aria-label="Favorite ${esc(r.title)}">${on?'♥':'♡'}</button>`
}
function dishTitle(r) {
 const prefix=catalogCuisine(r)+' · '
 return esc(r.title.startsWith(prefix)?r.title.slice(prefix.length):r.title)
}
function mealCard(meal, track, portions=1) {
 const r = recipeById[meal.id], e = evaluated(r), v = e.nutrition.value
 const matched = [...profile.conditions, ...planPolicy(profile).goals].filter(k => e.tags[k])
 return `<article class="meal">
 <button type="button" class="dish-link" data-recipe="${r.id}" aria-label="Open ${esc(r.title)}">${picture(r, 'thumb')}</button>
 <div class="meal-info">
 <div class="meal-meta"><span class="tag">${planDiets[tracks[track].diet].label}</span>
 </div>
 <button type="button" class="open" data-recipe="${r.id}">${dishTitle(r)}</button>
 <small>${esc(catalogCuisine(r))} · ${slotLabels[meal.slot]}${r.twist?' · '+r.twist:''}</small>
 ${portions>1?'<strong>2 servings · nutrition below per serving</strong>':''}
 <small>${r.time.prep + r.time.cook} min · ${Math.round(v.kcal)} kcal · ${Math.round(v.protein)} g protein · ${Math.round(v.carbs)} g carbs · ${Math.round(v.fat)} g fat</small>
 <small class="storage">${storageAdvice(r, day)} · ${Math.round(v.fiber)} g fiber</small>
 ${profile.schema===2?'<details class="meal-match"><summary>Why this matches</summary>'+highlights(r,e)+'</details>':''}
 ${profile.schema===1 && matched.length ? `<small>Supports: ${esc(matched.map(k => e.tags[k].label).join(', '))}</small>` : ''}
 </div>
 <div class="meal-actions">${heart(r)}
 <button type="button" class="swap" data-meal="${meal.meal}" data-index="${meal.index}" data-track="${track}" aria-label="Swap ${esc(r.title)}">Swap recipe</button></div></article>`
}
function weekView() {
 const all = weekData.days
 const missing = []
 const timed=scheduleText(profile)
 const order=timed?['breakfast','smoothie','lunch','snack','soup','dinner'].filter(m=>profile.meals.includes(m)):profile.meals
 const slots = order.map(slot => {
  const cards = all.map((days, n) => {
   const meals = days[day].filter(m => m.slot === slot)
   if (!meals.length && tracks[n].meals.includes(slot)) missing.push(`${planDiets[tracks[n].diet].label} ${slotLabels[slot].toLowerCase()}`)
   return meals.filter((m,i)=>meals.findIndex(a=>a.id===m.id)===i)
    .map(meal=>mealCard(meal,n,meals.filter(m=>m.id===meal.id).length)).join('')
  }).join('')
  const time=servingTime(profile,slot)
  return cards ? `<h3>${slotLabels[slot]}${time?` <span class="tag">${time}</span>`:''}</h3><div class="meals">${cards}</div>` : ''
 }).join('')
 // A single menu can use different diets for different meals. Only
 // separate the daily totals when a slot actually has alternatives.
 const separate=profile.meals.some(m=>profile.diets[m].length>1)
 const today=all.flatMap(days=>days[day])
 const totals=windowActive(profile)?'':separate ? all.map((days,n)=>days[day].length?dayTotals(days[day],tracks[n].diet):'').join('') :
  today.length?dayTotals(today):''
 const total = all.flat(2).length
 const shopping = weekData.groceries.flatMap(g=>g.items)
 return `${profileSummary()}
 ${timed?`<p class="totals">${esc(timed)}</p>`:''}
 ${pregnant(profile)?`<p><small>${prenatalPrep}</small></p>`:''}
 <div class="overview">
 <a href="#cooking"><small>Cooking plan →</small><b>${count(total,windowActive(profile)?'serving':'meal')}</b></a>
 <a href="#grocery"><small>Grocery list →</small><b>${shopping.filter(i=>plan.bought.includes(i.id)).length} / ${shopping.length} items</b></a>
 </div>
 <a class="browse-matches" href="plan.html?matches#recipes">Browse all recipes that match my plan →</a>
 <div class="chips days">${weekDays.map((name, d) => `<button type="button" data-day="${d}" aria-pressed="${d === day}" aria-label="${name}">${name.slice(0, 3)}</button>`).join('')}</div>
 <h2 class="day-heading">${weekDays[day]}</h2>
 ${windowActive(profile)?coverageView(today):''}
 ${!windowActive(profile) && missing.length ? `<p class="short">No matching recipe available for ${missing.join(', ')}. Smoothies and snacks stay unique across the week. <a href="setup.html">Change your answers</a>.</p>` : ''}
 ${slots}
 ${totals}
 <p><small>${windowActive(profile)?'Swaps must meet the same daily targets.':'Swapping a recipe changes every day it appears. Check the storage note after swapping.'}</small></p>`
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
 return (body ? `<p>Jobs in each step can run together. Start the next job when its equipment and ingredients are ready. Skip bases you already have cooked. Split large batches to fit your equipment.</p>${body}` : '<p>No batch cooking needed.</p>') +
 (profile.meals.includes('smoothie')?'<p>Blend smoothies fresh each day.</p>':'')
}
function groceryText() {
 return "Rachana's Meal Prep · grocery list\n" + weekData.groceries.map(g => `\n${g.aisle}\n` + g.items.map(i =>
  `- ${i.name}: ${i.amount}${i.staple ? ' (pantry staple, check first)' : ''}`).join('\n')).join('\n')
}
function checkedCount(items) {
 return items.filter(i=>plan.bought.includes(i.id)).length+' / '+items.length+' done'
}
function groceryView() {
 const list = weekData.groceries
 if (!list.length) return '<p>No groceries yet. <a href="setup.html">Change your answers</a> so that some recipes fit.</p>'
 const items = list.flatMap(g=>g.items)
 return `<div class="chips shopping"><strong id="checked" role="status">${checkedCount(items)}</strong>
 <button type="button" id="copy">Copy list</button><button type="button" id="clear">Untick all</button></div><span id="copied" role="status"></span>
 <details><summary>About this list</summary><p>Monday to Sunday, for one serving of each suggested recipe${tracks.length > 1 ? ', across all your diet types' : ''}. Amounts are approximate. Buy a little extra produce to allow for trimming. Canned beans can replace dry ones: use the cooked weight, rinsed.</p></details>
 ${list.map(g => `<fieldset><legend>${esc(g.aisle)}</legend><ul class="shop">${g.items.map(i =>
  `<li><label for="buy-${i.id}"><input type="checkbox" id="buy-${i.id}" data-buy="${i.id}"${plan.bought.includes(i.id) ? ' checked' : ''}>
  <span>${esc(i.name)}${i.staple ? ' <small>check you have</small>' : ''}</span><b>${esc(i.amount)}</b></label></li>`).join('')}</ul></fieldset>`).join('')}`
}

function courseName(r) {
 return slotLabels[r.slot] || (soupIds.has(r.id)?'Soup':slotLabels[r.meal] || 'Lunch / Dinner')
}
function allowedFocus(key) {
 return !pregnant(profile) || !['weightLoss','weightGain','window'].includes(key)
}
function focusBadges(r,matched=false) {
 const keys=focusKeys(r).filter(allowedFocus)
 const tags=labels=>labels.map(label=>`<span class="tag">${esc(label)}</span>`).join(' ')
 if (matched) {
  const chosen=profile.conditions.map(key=>conditions[key].label)
  for (const key of keys) {
   if (profile.goals.includes(key) || profile.focus.includes(key) ||
    (pregnant(profile) && key==='t'+profile.trimester) || (key==='window' && windowActive(profile)) ||
    key===planPolicy(profile).track) chosen.push(planningGoals[key] || focusFilters[key])
  }
  if (chosen.length) return tags(chosen)
 }
 const trimester=keys.filter(k=>k.startsWith('t')).map(k=>k[1])
 const labels=keys.filter(k=>!k.startsWith('t')).map(k=>focusFilters[k])
 if (trimester.length) labels.unshift('Pregnancy · Trimester '+trimester.join(', '))
 return tags(labels)
}
function recipeReason(r,e,matches) {
 const policy=planPolicy(profile)
 const choices=[]
 const add=(k,purpose)=>choices.push([k,purpose])
 if (matches) {
  if (policy.prenatal) {
   const nutrient=['','folate','iron','calcium'][profile.trimester]
   add(nutrient,'help meet trimester '+profile.trimester+' needs')
  } else if (profile.focus.includes('postpartum')) add('iron','support red blood cell production after birth')
  else if (profile.focus.includes('menopause')) add('calcium','support bone health during menopause')
  else if (windowActive(profile)) add('protein','help meet your daily target within the eating window')
  else if (policy.track==='weightLoss') add('protein','help preserve muscle while reducing energy intake')
  else if (policy.track==='weightGain') add('protein','support muscle growth')
  if (profile.conditions.includes('anemia')) add('iron','support red blood cell formation')
  if (profile.conditions.includes('insulinResistance')) add('fiber','slow carbohydrate digestion')
  if (profile.goals.includes('bone')) add('calcium','support bone strength')
  if (profile.goals.includes('gut')) add('fiber','support regular digestion')
  if (profile.goals.includes('skinHair')) add('vitC','support collagen formation')
  if (profile.goals.includes('wellbeing')) add('magnesium','support normal nerve function')
 }
 add('protein','support muscle maintenance')
 add('fiber','support digestion')
 add('vitC','support normal immune function')
 const lines=[],used=new Set()
 let previousIngredient
 for (const [k,purpose] of choices) {
  if (used.has(k)||!(e.nutrition.value[k]>0)) continue
  const amount=i=>(foods[nutrientLinks[i.id]]?.[healthNutrients[k].col]||0)*i.g
  const top=r.ingredients.reduce((a,b)=>amount(a)>amount(b)?a:b)
  if (amount(top)<=0) continue
  const n=healthNutrients[k]
  const label=k==='vitC'?'vitamin C':n.label.toLowerCase()
  if (previousIngredient===top.id) lines[0]=lines[0].slice(0,-1)+', and its '+label+' can '+purpose+'.'
  else {
   const source=esc(pantryById[top.id].name.replace(/^./,c=>c.toLowerCase()))
   lines.push('The '+label+' in '+source+' can '+purpose+'.')
  }
  previousIngredient=top.id
  used.add(k)
  if (used.size===2) break
 }
 return lines.join(' ')
}
function recipeDetail(r) {
 const e = evaluated(r)
 const planned=!!plan?.picks.some(p=>Object.values(p).flat().includes(r.id))
 const matches=planned || (tab==='recipes' && matchOnly)
 const approved=cuisineSets[catalogCuisine(r)]
 const thyroidNote=profile.conditions.includes('thyroid') && e.warnings.find(w=>w.medication==='levothyroxine')
 const excluded=profile.avoid.some(id=>r.ingredients.some(i=>i.id===id)) || profile.allergies.some(a=>allergyGroups[a].tags.some(t=>e.allergens.includes(t)))
 const eligible=!excluded && (!pregnant(profile)||prenatalSuitable(r))
 const row = (k, label) => { const n = healthNutrients[k]; return `<div><small>${label || n.label}</small>${e.nutrition.missing.has(k) ? 'No data' : `${e.nutrition.value[k]} ${n.unit}`}</div>` }
 const chosen = [...profile.conditions, ...planPolicy(profile).goals]
 const why = e.why.filter(visibleTag).sort((a, b) => chosen.includes(b.tag) - chosen.includes(a.tag))
 const fridge = !r.storage ? '' : r.storage.fridgeDays ? `Fridge: up to ${r.storage.fridgeDays} day${r.storage.fridgeDays > 1 ? 's' : ''} at 4 °C or colder.` : r.collection ? 'Serve as soon as the recipe is ready.' : 'Do not refrigerate for later.'
 return `<button type="button" id="close" aria-label="Close">×</button>
 ${picture(r, 'hero')}
 <h2>${dishTitle(r)}</h2><p>${esc(catalogCuisine(r))} · ${courseName(r)}${r.twist?' · '+r.twist:''} · ${r.original?r.original.time+' min active prep':r.time.prep+' min prep, '+r.time.cook+' min cooking'} · 1 serving</p>
 ${pregnant(profile)?`<p class="short">${prenatalSuitable(r)?prenatalPrep:'Outside the prenatal plan. Check with your care team before using this recipe.'}</p>`:''}
 ${excluded?'<p class="short" role="alert">Contains an allergen or ingredient you avoid.</p>':''}
 ${thyroidNote?`<p><small>${esc(thyroidNote.warning)}</small></p>`:''}
 <h3>${eligible?'Why This Works For You':'Ingredient highlights'}</h3>
 <p>${recipeReason(r,e,matches)}</p>
 ${matches && profile.schema===2 && (profile.conditions.length || profile.goals.length>1)?highlights(r,e):''}
 ${windowActive(profile) && matches?'<p>This dish can be one course in your eating window. See the combined daily estimates in Plan.</p>':''}
 <h3>Health Focus &amp; goals</h3>
 <p>${focusBadges(r,matches)}</p>
 ${!matches && !pregnant(profile) && focusKeys(r).includes('window')?'<p><small>IF / OMAD refers to one course. The planner checks the daily targets for all courses together.</small></p>':''}
 <h3>Estimated macros</h3>
 <div class="macros">${['kcal','protein','carbs','fat'].map(k=>row(k,k==='carbs'?'Carbs':null)).join('')}</div>
 <p>${Object.values(e.tags).filter(visibleTag).map(t => `<span class="tag">${esc(t.label)}${t.status === 'earned' ? '' : ' (provisional)'}</span>`).join(' ')}</p>
 ${r.source ? `<p><small>Our adaptation · <a href="${esc(r.source)}" target="_blank" rel="noopener noreferrer">Original on ${r.source.includes('skinnytaste.com/')?'Skinnytaste':'Good Food'}</a></small></p>` : ''}
 ${gramsIn(r,'omega3') ? `<p><b>Omega-3 sources</b> · ${r.ingredients.filter(i=>ingredientGroups.omega3.includes(i.id)).map(i=>esc(pantryById[i.id].name)).join(', ')}</p>` : ''}
 <p class="picture-note"><small>AI-generated serving suggestion. Check the ingredients below for portions and allergens.</small></p>
 <h3>Key ingredients</h3>${approved?.size?'<small>Bold ingredients belong to this cuisine’s pantry.</small>':''}<ul>${r.ingredients.map(i => `<li>${approved?.has(nutrientLinks[i.id])?'<b>'+esc(pantryById[i.id].name)+'</b>':esc(pantryById[i.id].name)}: ${i.g} g${i.state && i.state !== 'raw' ? ' ' + i.state : ''}${i.measure?' ('+esc(i.measure)+')':''}</li>`).join('')}</ul>
 <h3>Preparation</h3><ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${r.note ? `<p>${esc(r.note)}</p>` : ''}
 ${r.storage?`<h3>Storage</h3><ul><li>${fridge}</li><li>${r.storage.freezeMonths ? `Freezer: up to ${r.storage.freezeMonths} months.` : 'Do not freeze.'}</li><li>${esc(r.storage.reheat)}</li>${r.storage.addFresh ? `<li>Add fresh: ${esc(r.storage.addFresh)}</li>` : ''}</ul>` : ''}
 <h3>Estimated nutrition per serving</h3><div class="stats">${['kcal','protein','fiber','carbs','fat','satFat','iron','folate','vitA','vitC','b6','b12','magnesium','calcium','potassium','sodium','selenium','zinc'].map(k=>row(k)).join('')}</div>
 <h3>Why it helps</h3>${why.map(w => `<p><b>${esc(w.label)}.</b> ${esc(w.summary)} ${esc(w.points.join('. '))}.</p>`).join('') || '<p>No condition or goal rules are met.</p>'}
 ${e.allergens.length ? `<p><b>Contains:</b> ${esc(e.allergens.join(', ').replace(/_/g, ' '))}. Check package labels.</p>` : ''}
 ${[...e.proxies, ...(e.estimated.length ? ['Not counted in nutrition: ' + e.estimated.join(', ') + '.'] : [])].map(t => `<p><small>${esc(t)}</small></p>`).join('')}`
}

const query=new URLSearchParams(location.search)
let matchOnly=false, focusFilter=''
let collection=Object.keys(catalogCollections).find(k=>query.has(k))||''
let dietFilter=Object.hasOwn(dietTypes,query.get('diet'))?query.get('diet'):''
let cuisine='', category='', goal='', sortKey='protein', shown=12
function tagGroup(e,kind,label) {
 const tags=Object.values(e.tags).filter(visibleTag).filter(t=>t.kind===kind)
 return `<div class="catalog-tags ${kind}"><strong>${label}</strong>
 ${tags.map(t=>`<span class="tag">${esc(t.label)}${t.status==='provisional'?' (provisional)':''}</span>`).join('') || '<small>No matching tags</small>'}</div>`
}
function catalogResults() {
 const savedOnly=tab==='favorites'
 const rows=savedOnly?catalogRows('','').filter(r=>favorites.has(r.id)):catalogRows(cuisine,sortKey,category,goal,{
  collection,diet:dietFilter,focus:focusFilter,profile:matchOnly?profile:null
 })
 if (!savedOnly && !rows.length) return '<p role="status">No matches. Try another collection, diet or meal.</p>'
 const limit=savedOnly?rows.length:shown
 if(savedOnly&&!rows.length) return '<p>Tap the ♡ on a recipe in Plan or All recipes to save it here.</p>'
 return `<p role="status">Showing ${Math.min(limit,rows.length)} of ${rows.length} recipes · per serving</p>
 <div class="catalog-grid">${rows.slice(0,limit).map(r=>{
  const e=evaluated(r), v=e.nutrition.value
  const metrics=[...new Set([sortKey,'protein','fiber'])].filter(Boolean)
  const excluded=profile.avoid.some(id=>r.ingredients.some(i=>i.id===id)) || profile.allergies.some(a=>allergyGroups[a].tags.some(t=>e.allergens.includes(t)))
  return `<div class="catalog-card">${heart(r)}
  <button type="button" class="catalog-title" data-recipe="${r.id}">${picture(r,'catalog-photo')}
  <small>${esc(catalogCuisine(r))} · ${r.collection==='takeaway'?'Takeaway style':courseName(r)}${r.twist?' · '+r.twist:''}</small><span>${dishTitle(r)}</span></button>
  ${excluded?'<strong class="short">Matches an allergy or food you avoid</strong>':''}
  <div class="catalog-values">${metrics.map(k=>`<span>${healthNutrients[k].label} <b>${v[k]===undefined?'No data':v[k]+' '+healthNutrients[k].unit}</b></span>`).join('')}</div>
  <details><summary>Health tags</summary>${focusBadges(r)}${tagGroup(e,'condition','Health Focus')}${tagGroup(e,'goal','Goals')}</details></div>`
 }).join('')}</div>
 ${rows.length>limit?'<button type="button" class="cta" id="more-recipes">Show more recipes</button>':''}`
}
const catalogFocuses=Object.entries(focusFilters).filter(([k])=>!Object.hasOwn(planningGoals,k))
 .concat(Object.entries(conditions).map(([k,v])=>[k,v.label]))
const catalogGoals={...planningGoals,...Object.fromEntries(Object.entries(goals).map(([k,v])=>[k,v.label])),omega3:'Omega-3 sources'}
function catalogView() {
 return `
 ${plan?`<label class="new-only match-only"><input type="checkbox" id="match-only"${matchOnly?' checked':''}> Match my Health Focus, goals and meal preferences</label>`:''}
 <div class="catalog-filters">
 <label class="collection-filter">Collection<select id="collection"><option value="">All collections</option>
 ${Object.entries(catalogCollections).map(([id,group])=>`<option value="${id}"${collection===id?' selected':''}>${group.label} · ${healthRecipes.filter(group.includes).length}</option>`).join('')}</select></label>
 <label>Diet<select id="diet-filter"><option value="">All diets</option>
 ${Object.entries(dietTypes).map(([id,d])=>`<option value="${id}"${dietFilter===id?' selected':''}>${esc(d.label)}</option>`).join('')}</select></label>
 <label>Meal<select id="category"><option value="">All meals</option>
 ${Object.entries(categories).map(([id,label])=>`<option value="${id}"${category===id?' selected':''}>${label}</option>`).join('')}</select></label>
 <label>Health Focus<select id="focus-filter"><option value="">All focuses</option>
 ${catalogFocuses.filter(([k])=>allowedFocus(k)).map(([k,label])=>`<option value="${k}"${focusFilter===k?' selected':''}>${esc(label)}</option>`).join('')}</select></label>
 <label>Goal<select id="goal"><option value="">All goals</option>
 ${Object.entries(catalogGoals).filter(([k])=>allowedFocus(k)).map(([id,label])=>`<option value="${id}"${goal===id?' selected':''}>${esc(label)}</option>`).join('')}</select></label>
 <label>Cuisine<select id="cuisine"><option value="">All cuisines</option>
 ${cuisines.map(c=>`<option${c===cuisine?' selected':''}>${esc(c)}</option>`).join('')}</select></label>
 <label>Sort by<select id="nutrient"><option value="">Name A–Z</option>
 ${catalogSorts.map(k=>`<option value="${k}"${k===sortKey?' selected':''}>${healthNutrients[k].label} ↓</option>`).join('')}</select></label></div>
 <div id="catalog-results">${catalogResults()}</div>
 <p><small>Health tags reflect the app’s nutrient criteria for one serving. Provisional tags have incomplete data.</small></p>`
}

const tabViews = {week:weekView, grocery:groceryView, cooking:cookingView, recipes:catalogView, favorites:catalogResults}
const titles = {week:'Weekly plan', grocery:'Grocery list', cooking:'Cooking plan', recipes:'Recipes', favorites:'Favorites'}
function navigate() {
 const key = location.hash.slice(1)
 tab = Object.hasOwn(tabViews,key) ? key : 'week'
 const library = tab==='recipes' || tab==='favorites'
 $('title').textContent = titles[tab]
 document.title = titles[tab] + ' · Rachana’s Meal Prep'
 $('regenerate').hidden = !plan || tab!=='week'
 $('new-recipe').hidden = !library
 $('week-update').hidden = library && !!$('undo-week')
 if (pendingPrenatal && !library) {
  $('content').innerHTML = (prenatalConflict(profile)?`<div role="alert" class="health-notice">${prenatalNotice}</div>`:'')+
   '<div class="welcome"><h2>Finish your prenatal preferences</h2><p>Your previous plan is paused until you finish setup.</p><a class="cta" href="setup.html">Continue setup →</a></div>'
 } else if (!plan && !library) {
  $('content').innerHTML = `<div class="welcome"><img src="photos/dishes/h039.webp?v=2" alt="">
   <h2>Let’s plan your week</h2><p>Choose your meals and dietary preferences to get a weekly plan, grocery list and cooking steps.</p>
   <a class="cta" href="setup.html">Choose meals →</a></div>`
 } else render()
}
function render() {
 const notice=prenatalConflict(profile)?`<div role="alert" class="health-notice">${prenatalNotice}</div>`:''
 const prep=tab==='cooking' && pregnant(profile)?`<p>${prenatalPrep}</p>`:''
 $('content').innerHTML = notice+prep+tabViews[tab]()
}
window.addEventListener('hashchange', () => {
 navigate()
 scrollTo(0,0)
 $('title').focus({preventScroll:true})
})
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
 if (d.day !== undefined) {
  day = +d.day
  render()
  $('content').querySelector(`[data-day="${day}"]`).focus({preventScroll:true})
  return
 }
 else if (e.target.id==='more-recipes') {
  const offset=shown
  shown+=12
  $('catalog-results').innerHTML=catalogResults()
  $('catalog-results').querySelectorAll('.catalog-title')[offset]?.focus()
  return
 }
 else if (d.recipe) { $('detail').innerHTML = recipeDetail(catalogById[d.recipe]); $('detail').showModal(); return }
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
 if (['cuisine','nutrient','category','goal','collection','diet-filter','focus-filter','match-only'].includes(e.target.id)) {
  category=$('category').value
  goal=$('goal').value
  collection=$('collection').value
  dietFilter=$('diet-filter').value
  matchOnly=!!$('match-only')?.checked
  focusFilter=$('focus-filter').value
  cuisine=$('cuisine').value
  sortKey=$('nutrient').value
  shown=12
  $('catalog-results').innerHTML=catalogResults()
  return
 }
 const id = e.target.dataset.buy
 if (!id) return
 plan.bought = e.target.checked ? [...plan.bought, id] : plan.bought.filter(x => x !== id)
 $('checked').textContent = checkedCount(weekData.groceries.flatMap(g=>g.items))
 save()
})
$('detail').addEventListener('click', e => { if (e.target.id === 'close' || e.target === $('detail')) $('detail').close() })
if (!pendingPrenatal && profileComplete(profile)) {
 loadPlan()
 matchOnly=query.has('matches')
 const button = $('regenerate')
 button.onclick = () => {
  const previous = plan
  const current = new Set(plan.picks.flatMap(p=>Object.values(p).flat()))
  const history = [...(plan.history||[]).filter(id=>!current.has(id)),...current]
  const picks = choosePicks(profile, plan.picks, history)
  if ((windowActive(profile) && picks.map((p,n)=>windowWeek(p,tracks[n].meals)).flat().filter(a=>a.length).length<weekData.days.flat().filter(a=>a.length).length) || picks.every(p=>Object.values(p).flat().every(id=>current.has(id))) || picks.some((p,i)=>Object.keys(p).some(m=>p[m].filter(Boolean).length<(plan.picks[i][m]||[]).filter(Boolean).length && !windowActive(profile)))) {
   $('week-update').textContent = 'There are too few new recipes for a full week with these preferences. Your plan is unchanged.'
   return
  }
  plan = {signature, picks, history, bought:[]}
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
navigate()
})()
