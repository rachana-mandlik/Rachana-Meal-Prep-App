// Builds the week's menus and the grocery list. No browser APIs, so check.cjs can run it.
// Needs foods.js, ingredients.js, health/rules.js, health/engine.js and health/recipes.js.
const weekDays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
const sessions = [{label:'Sunday prep · Mon–Wed', days:[0,1,2]}, {label:'Wednesday evening prep · Thu–Sun', days:[3,4,5,6]}]
const rotationSize = {breakfast:3, smoothie:7, snack:7, soup:3}
// Soups use main-course nutrition and storage rules. Reserve them for their
// own slot when it is requested, avoiding duplicate lunches and dinners.
const soupIds = new Set(['h020','h041','h143','h146','h165','h167','h169','h173','h181','h183','h184','h265','h268','h275','h291','h296'])
for (const r of healthRecipes) if (r.slot==='soup') soupIds.add(r.id)
function servesSlot(r,meal,track) {
 if (meal==='lunch'||meal==='dinner') return r.slot ? r.slot===meal : r.meal==='main' && !soupIds.has(r.id)
 if (meal==='soup') return soupIds.has(r.id)
 return r.meal===meal && !(meal==='main' && track.meals.includes('soup') && soupIds.has(r.id))
}
const recipeById = Object.fromEntries(healthRecipes.map(r => [r.id, r]))
const evaluations = new Map()
function evaluated(recipe) {
 if (!evaluations.has(recipe.id)) evaluations.set(recipe.id, evaluateRecipe(recipe))
 return evaluations.get(recipe.id)
}
const proteins = ['ing_moong','ing_toor','ing_salmon','ing_blackBeans','ing_tofu','ing_chicken','ing_shrimps_prawns','ing_canned_sardines','ing_canned_tuna','ing_eggs','ing_chickpeas','ing_lentils','ing_red_lentils',
 'ing_kidney_beans','ing_white_beans','ing_white_butter_beans','ing_black_eyed_beans','ing_soya_chunks','ing_edamame']
const mainProtein = r => r.ingredients.filter(i => proteins.includes(i.id)).sort((a, b) => b.g - a.g)[0]?.id

// Rank only dishes that passed every required filter.
function scoreRecipe(recipe, person, match) {
 const {tags} = evaluated(recipe)
 const worth = (keys, points) => keys.reduce((s, k) => s + (tags[k] ? (tags[k].status === 'earned' ? points : points / 4) : 0), 0)
 return match.score + worth(planPolicy(person).goals, 2) + (tags.healthy ? .5 : 0)
}
function candidates(meal, person) {
 const rows=[]
 for (const r of healthRecipes) {
  if (!servesSlot(r,meal,person) || !fitsDiet(r,person,evaluated(r))) continue
  const match=recipeMatch(r,person,evaluated(r))
  if (match) rows.push({r,score:scoreRecipe(r,person,match),cuisine:match.cuisine?.name})
 }
 return rows.sort((a,b)=>b.score-a.score || a.r.id.localeCompare(b.r.id))
}
// How many different mains each prep session needs when every main is eaten twice.
function mainCounts(meals) {
 const perDay = ['lunch','dinner'].filter(m => meals.includes(m)).length
 return sessions.map(s => Math.ceil(s.days.length * perDay / 2))
}
function neededPicks(meals,split=true) {
 const mains = mainCounts(meals).reduce((a, b) => a + b, 0)
 return {...(split?{main:0,lunch:meals.includes('lunch')?4:0,dinner:meals.includes('dinner')?4:0}:{main:mains}), soup:meals.includes('soup') ? rotationSize.soup : 0, breakfast:meals.includes('breakfast') ? rotationSize.breakfast : 0, smoothie:meals.includes('smoothie') ? rotationSize.smoothie : 0, snack:meals.includes('snack') ? rotationSize.snack : 0}
}
// One track per chosen diet type, covering the meals where it was chosen.
function trackList(profile) {
 return Object.keys(planDiets).map(diet => ({...profile, diet, meals:profile.meals.filter(m => profile.diets[m].includes(diet))}))
  .filter(t => t.meals.length)
}
// Pick only from recipes that fit each diet track.
function choosePicks(profile, previous = [], history = []) {
 const recent = new Set(previous.flatMap(p => Object.values(p).flat()))
 if (windowActive(profile)) return windowPicks(profile,recent)
 const taken = new Set()
 return trackList(profile).map(track => {
  const picks = {}
  for (const [meal, count] of Object.entries(neededPicks(track.meals))) {
   if (!count) { picks[meal] = []; continue }
   const eligible = candidates(meal, track)
   const pool = eligible.filter(c=>!recent.has(c.r.id)), chosen = [], used = {}, cuisineCounts = {}
   // For small pools allow last week's choices only after exhausting new ones.
   if ((meal==='smoothie' || meal==='snack') && pool.length<count) {
    for (const c of eligible) if (recent.has(c.r.id)) pool.push({...c,score:c.score-1000-history.length*50})
   }
   // Prefer unused recipes, and vary ties without changing the saved profile.
   for (const candidate of pool) {
    candidate.score += Math.random() * .1 - (history.indexOf(candidate.r.id)+1)*50
   }
   while (chosen.length < count && pool.length) {
    let best = 0, bestScore = -Infinity
    pool.forEach(({r, score, cuisine}, i) => {
     const value = score - (taken.has(r.id) ? 100 + history.length * 50 : 0) - 2.5 * (used[mainProtein(r)] || 0)
      - 4 * (cuisineCounts[cuisine] || 0)
     if (value > bestScore) { best = i; bestScore = value }
    })
    const [{r,cuisine}] = pool.splice(best, 1)
    if (cuisine) cuisineCounts[cuisine]=(cuisineCounts[cuisine] || 0)+1
    chosen.push(r.id); taken.add(r.id)
    if (mainProtein(r)) used[mainProtein(r)] = (used[mainProtein(r)] || 0) + 1
   }
   // Shortest-keeping mains go first, into the Sunday session.
   if (['main','lunch','dinner'].includes(meal)) chosen.sort((a, b) => recipeById[a].storage.fridgeDays - recipeById[b].storage.fridgeDays)
   picks[meal] = chosen
  }
  return picks
 })
}
// When the library grows, keep eligible saved choices in their original
// order and fill previously empty days with distinct dishes.
function completeDailyPicks(picks,track) {
 if (picks.window) return
 // Older plans share one main rotation. Keep those IDs together until
 // the next regeneration, when lunch and dinner get separate rotations.
 for (const [meal,count] of Object.entries(neededPicks(track.meals))) {
  if (!count || !Array.isArray(picks[meal])) continue
  const pool=new Set(candidates(meal,track).map(c=>c.r.id))
  const kept=picks[meal].filter(id=>pool.has(id))
  picks[meal]=[...new Set([...kept,...pool])].slice(0,count)
 }
}
// The next candidate after the current pick that is not already on the plan.
function swapPick(allPicks, trackIndex, track, meal, index) {
 const pool = candidates(meal, track).map(c => c.r.id), list = allPicks[trackIndex][meal]
 if (allPicks[trackIndex].window) {
  const d=index%7
  const ids=allPicks.flatMap(p=>Object.values(p).flatMap(rows=>rows.filter((id,i)=>id && i%7===d)))
  const targets=windowTargets(track)
  const taken=new Set(allPicks.flatMap(p=>p[meal]||[]))
  for (const id of pool) {
   if (ids.includes(id) || (['snack','smoothie'].includes(meal) && taken.has(id))) continue
   const next=ids.slice()
   next[next.indexOf(list[index])]=id
   if (windowPasses(windowTotals(next),targets)) { list[index]=id; return true }
  }
  return false
 }
 const planned = new Set(allPicks.flatMap(p => p[meal] || []))
 const start = pool.indexOf(list[index])
 for (let step = 1; step <= pool.length; step++) {
  const id = pool[(start + step) % pool.length]
  if (!planned.has(id)) { list[index] = id; return true }
 }
 return false
}
// days[d] = [{slot, meal, index, id}] for one diet track. index points into picks[meal].
function weekFor(picks, meals) {
 if (picks.window) return windowWeek(picks,meals)
 const days = weekDays.map(() => [])
 const rotate = (slot, meal) => {
  if (!meals.includes(slot) || !picks[meal]?.length) return
  days.forEach((day, d) => { const index = d % picks[meal].length; day.push({slot, meal, index, id:picks[meal][index]}) })
 }
 rotate('breakfast', 'breakfast')
 rotate('soup', 'soup')
 // Never wrap a short list or reuse a duplicate from an old saved week.
 for (const slot of ['smoothie','snack']) if (meals.includes(slot)) {
  const seen = new Set()
  for (const [index,id] of (picks[slot] || []).entries()) {
   if (seen.has(id) || seen.size===days.length) continue
   days[seen.size].push({slot,meal:slot,index,id})
   seen.add(id)
  }
 }
 if (picks.lunch || picks.dinner) {
  rotate('lunch','lunch')
  rotate('dinner','dinner')
  return days
 }
 const counts = mainCounts(meals), total = picks.main?.length || 0
 let start = 0
 sessions.forEach((session, s) => {
  if (!counts[s] || !total) return
  // With too few matching recipes, sessions reuse the list from the start.
  const indexes = Array.from({length:Math.min(counts[s], total)}, (_, i) => (start + i) % total)
  start += counts[s]
  session.days.forEach((d, i) => {
   for (const [offset, slot] of ['lunch','dinner'].filter(m => meals.includes(m)).entries()) {
    const index = indexes[(i + offset) % indexes.length]
    days[d].push({slot, meal:'main', index, id:picks.main[index]})
   }
  })
 })
 return days
}
// Whether a portion keeps from its prep session until the day it is eaten.
function storageAdvice(recipe, day) {
 if (recipe.meal === 'smoothie') return 'Blend fresh'
 if (recipe.time.cook === 0 && recipe.storage.fridgeDays <= 1) return 'Make fresh'
 const age = day < 3 ? day + 1 : day - 2
 if (age <= recipe.storage.fridgeDays) return 'From fridge'
 return recipe.storage.freezeMonths ? 'Freeze on prep day, thaw overnight' : 'Cook fresh that day'
}

// Approximate shopping conversions. Recipe weights are edible, trimmed weights.
const cookedPerDry = {ing_moong:2.5, ing_toor:2.5, ing_blackBeans:2.4, ing_noodles:2.3, ing_brownRice:2.8, ing_lentils:2.5, ing_chickpeas:2.2, ing_kidney_beans:2.3, ing_white_beans:2.3, ing_white_butter_beans:2.3,
 ing_black_eyed_beans:2.3, ing_quinoa:2.8, ing_dalia_bulgur:2.8, ing_buckwheat:2.7, ing_couscous:2.7, ing_rice:2.8, ing_penne_pasta:2.4, ing_spaghetti:2.4}
const pieceGrams = {ing_onion:[110,'onion'], ing_tomatoes:[120,'tomato','tomatoes'], ing_bell_peppers:[150,'pepper'], ing_cucumber:[300,'cucumber'],
 ing_zucchini:[180,'zucchini','zucchini'], ing_carrots:[80,'carrot'], ing_potatoes:[150,'potato','potatoes'], ing_kiwi:[75,'kiwi'], ing_banana:[120,'banana'],
 ing_apples:[180,'apple'], ing_avocado:[150,'avocado'], ing_lemon:[30,'lemon'], ing_lime:[20,'lime'], ing_garlic:[3,'clove'], ing_jalapeno:[14,'jalapeño']}
const roundUp = (n, to) => Math.ceil(n / to) * to
const count = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`
function shoppingAmount(id, g) {
 if (cookedPerDry[id]) return `${roundUp(g / cookedPerDry[id], 10)} g dry (makes ${g} g cooked)`
 if (id === 'ing_salmon') return g+' g cooked salmon'
 if (id === 'ing_chicken') return `${roundUp(g * 1.35, 10)} g raw breast`
 if (id === 'ing_eggs') return count(Math.ceil(g / 50), 'egg')
 if (id === 'ing_canned_tuna' || id === 'ing_canned_sardines') return `${g} g drained (about ${count(Math.ceil(g / 90), 'can')})`
 if (id === 'ing_lemon' || id === 'ing_lime') { const [per, one] = pieceGrams[id]; return `${count(Math.ceil(g / per), one)} (${g} g juice)` }
 if (id === 'ing_shrimps_prawns') return `${roundUp(g, 10)} g cooked, peeled`
 if (pieceGrams[id]) { const [per, one, many] = pieceGrams[id]; return `about ${count(Math.ceil(g / per), one, many)} (${g} g)` }
 return `${g} g`
}
// Totals one serving of every planned recipe. Returns [{aisle, items:[{id, name, grams, amount, staple}]}].
function groceryList(weeks) {
 const grams = {}
 for (const days of weeks) for (const day of days) for (const meal of day)
  for (const {id, g} of recipeById[meal.id].ingredients) if (id !== 'ing_water') grams[id] = (grams[id] || 0) + g
 const aisles = {}
 for (const [id, g] of Object.entries(grams)) {
  const p = pantryById[id]
  ;(aisles[p.grocery_aisle] ??= []).push({id, name:p.name, grams:g, amount:shoppingAmount(id, g), staple:p.is_pantry_staple})
 }
 return Object.keys(aisles).sort().map(aisle => ({aisle, items:aisles[aisle].sort((a, b) => a.name.localeCompare(b.name))}))
}
// Servings to make in each prep session, across all diet types. Smoothies are blended fresh, so they are left out.
function cookingList(weeks) {
 return sessions.map(s => {
  const servings = {}
  for (const days of weeks) for (const d of s.days) for (const meal of days[d]) if (meal.meal !== 'smoothie') servings[meal.id] = (servings[meal.id] || 0) + 1
  return {label:s.label, recipes:Object.entries(servings).map(([id, n]) => ({id, n, title:recipeById[id].title}))}
 })
}
