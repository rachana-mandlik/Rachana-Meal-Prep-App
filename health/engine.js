// Evaluates a health recipe: nutrition per serving, diet fit, earned tags, reasons and warnings.
// Needs foods.js, ingredients.js and health/rules.js loaded first. No browser APIs, so check.cjs can run it.
ingredientGroups.produce = [...ingredientGroups.vegetables, ...ingredientGroups.fruit]
// Two ingredients used only by the original library and weekly menus.
const pantryById = {
 ...Object.fromEntries(pantry.ingredients.map(i => [i.ingredient_id, i])),
 legacyMilk:{name:'2% milk', dietary_tags:['vegetarian'], allergen_tags:['milk','dairy']},
 legacyBarley:{name:'Pearl barley', dietary_tags:['vegan','vegetarian'], allergen_tags:['gluten']}
}
const nutrientLinks = {...pantryFoods,legacyMilk:'milk',legacyBarley:'barley'}
const mealTypes = ['main', 'breakfast', 'smoothie', 'snack']

function healthNutrition(recipe) {
 const value = {}, missing = new Set()
 for (const [key, n] of Object.entries(healthNutrients)) if (!n.derived) {
  if (n.col === null) { missing.add(key); continue }
  const rows = recipe.ingredients.filter(i => nutrientLinks[i.id]).map(i => [foods[nutrientLinks[i.id]][n.col], i.g])
  if (rows.some(([v]) => v === null)) { missing.add(key); continue }
  value[key] = rows.reduce((sum, [v, g]) => sum + v * g / 100, 0)
 }
 value.netCarbs = value.carbs - value.fiber
 // USDA 169640 lists 82.12 g of sugars per 100 g of honey.
 value.addedSugar = recipe.ingredients.reduce((sum, i) => {
  if (!ingredientGroups.addedSugars.includes(i.id)) return sum
  return sum + (i.id === 'ing_honey' ? i.g * 82.12 / 100 : i.g)
 }, 0)
 for (const k in value) value[k] = +value[k].toFixed(value[k] < 10 ? 2 : value[k] < 100 ? 1 : 0)
 return {value, missing}
}

function gramsIn(recipe, group) {
 return recipe.ingredients.filter(i => ingredientGroups[group].includes(i.id)).reduce((s, i) => s + i.g, 0)
}

function threshold(t, meal) { return typeof t === 'object' ? t[meal] : t }

// Returns 'pass', 'fail' or 'pending' (needs a nutrient without data yet), with the reason text.
function checkRule(rule, recipe, nutrition) {
 const meal = recipe.meal
 let ok, v
 if (rule.n) {
  if (nutrition.missing.has(rule.n)) return {status:'pending', why:healthNutrients[rule.n].label + ' not yet calculated', rule}
  v = nutrition.value[rule.n]
  ok = (rule.min === undefined || v >= threshold(rule.min, meal)) && (rule.max === undefined || v <= threshold(rule.max, meal))
 } else if (rule.anyOf) ok = recipe.ingredients.some(i => ingredientGroups[rule.anyOf].includes(i.id))
 else if (rule.group) {
  v = gramsIn(recipe, rule.group)
  ok = (rule.minG === undefined || v >= threshold(rule.minG, meal)) && (rule.maxG === undefined || v <= threshold(rule.maxG, meal))
 } else if (rule.allTagged) ok = recipe.ingredients.every(i => pantryById[i.id].dietary_tags.includes(rule.allTagged))
 return {status: ok ? 'pass' : 'fail', why: rule.why.replace('{v}', v), rule}
}

// A tag is earned when every rule passes, provisional when the rest pass but some need missing data.
function checkTag(def, recipe, nutrition) {
 const results = def.rules.map(rule => checkRule(rule, recipe, nutrition))
 const status = results.some(r => r.status === 'fail') ? 'fail' : results.some(r => r.status === 'pending') ? 'provisional' : 'earned'
 return {status, results}
}

function recipeView(recipe, nutrition) {
 const ids = recipe.ingredients.map(i => i.id)
 return {
  has: id => ids.includes(id),
  any: group => ids.some(id => ingredientGroups[group].includes(id)),
  all: tag => ids.every(id => pantryById[id].dietary_tags.includes(tag)),
  value: n => nutrition.value[n]
 }
}

function evaluateRecipe(recipe) {
 const nutrition = healthNutrition(recipe)
 const view = recipeView(recipe, nutrition)
 const tags = {}, why = []
 // Apply portion-specific rules to snacks instead of using full-meal targets.
 const definitions = recipe.meal==='snack'
  ? [['condition',snackConditions],['goal',{healthy:healthySnack}],['style',{glutenFree:dietStyles.glutenFree}]]
  : [['condition',conditions],['goal',goals],['style',dietStyles]]
 for (const [kind, defs] of definitions) {
  for (const [key, def] of Object.entries(defs)) {
   const t = checkTag(def, recipe, nutrition)
   if (t.status === 'fail') continue
   tags[key] = {kind, status:t.status, label:def.label}
   if (kind !== 'style') why.push({tag:key, label:def.label, summary:def.summary,
    points:t.results.filter(r => r.status === 'pass').map(r => r.why),
    pending:t.results.filter(r => r.status === 'pending').map(r => r.why)})
  }
 }
 const diets = Object.keys(dietTypes).filter(k => dietTypes[k].allows(view))
 const allergens = [...new Set(recipe.ingredients.flatMap(i => pantryById[i.id].allergen_tags))].sort()
 const warnings = Object.entries(medications).filter(([, m]) => !m.planOnly && m.when(view)).map(([key, m]) => ({medication:key, label:m.label, warning:m.warning}))
 const estimated = recipe.ingredients.filter(i => ingredientGroups.negligible.includes(i.id) && i.id !== 'ing_water').map(i => pantryById[i.id].name)
 const proxies = recipe.ingredients.filter(i => pantryProxies[i.id]).map(i => pantryProxies[i.id])
 return {nutrition, tags, why, diets, allergens, warnings, estimated, proxies}
}

// Returns a list of problems with the recipe's format and data. Empty means valid.
function validateRecipe(r) {
 const e = [], say = m => e.push(`${r.id || '?'} ${r.title || ''}: ${m}`)
 if (!/^(?:h\d{3}|w[A-Z]{2}[bsld]?\d{2}|[fvpg][A-Z]{2}[bsldxmz]\d{2})$/.test(r.id)) say('invalid permanent recipe id')
 for (const f of ['title', 'style', 'inspiration']) if (typeof r[f] !== 'string' || !r[f]) say('missing ' + f)
 if (!mealTypes.includes(r.meal)) say('meal must be ' + mealTypes.join(', '))
 const t = r.time || {}
 if (![t.prep, t.cook].every(Number.isInteger) || t.prep < 0 || t.cook < 0) say('time needs prep and cook minutes')
 if (!Array.isArray(r.ingredients) || !r.ingredients.length) return say('no ingredients'), e
 let negligible = 0
 for (const i of r.ingredients) {
  const p = pantryById[i.id]
  if (!p) { say('unknown ingredient ' + i.id); continue }
  if (!Number.isInteger(i.g) || i.g <= 0) say(i.id + ' needs whole grams in g')
  if (typeof i.measure !== 'string' || !i.measure) say(i.id + ' needs a household measure')
  const food = nutrientLinks[i.id]
  if (ingredientGroups.negligible.includes(i.id)) { if (i.id !== 'ing_water') negligible += i.g }
  else if (!food) say(i.id + ' has no nutrient record in foods.js yet')
  else if ((recordStates[food] || 'raw') !== i.state) say(`${i.id} must be weighed ${recordStates[food] || 'raw'} (state: '${recordStates[food] || 'raw'}')`)
 }
 if (negligible > negligibleMaxG) say(`seasonings total ${negligible} g; at most ${negligibleMaxG} g can be treated as negligible`)
 if (new Set(r.ingredients.map(i => i.id)).size !== r.ingredients.length) say('ingredient listed twice')
 if (!Array.isArray(r.steps) || r.steps.length < 2) say('needs at least two steps')
 const s = r.storage || {}, lim = storageLimits[r.meal] || {}
 if (!Number.isInteger(s.fridgeDays) || s.fridgeDays < 0 || s.fridgeDays > lim.fridgeDays) say(`storage.fridgeDays must be 0–${lim.fridgeDays}`)
 if (s.freezeMonths !== 0 && !(Number.isInteger(s.freezeMonths) && s.freezeMonths <= lim.freezeMonths)) say(`storage.freezeMonths must be 0–${lim.freezeMonths}`)
 if (typeof s.reheat !== 'string' || typeof s.addFresh !== 'string') say('storage needs reheat and addFresh text ("" if none)')
 if (!Array.isArray(r.targets)) say('targets must list the tags this recipe is written for')
 else {
  const {tags} = evaluateRecipe(r)
  for (const tag of r.targets) if (!tags[tag]) say(`written for ${tag} but does not meet its rules`)
 }
 return e
}

// Counts earned and provisional recipes against each library target.
function libraryProgress(list) {
 return libraryTargets.map(target => {
  const eligible = list.filter(r => target.meal ? r.meal === target.meal : target.meals.includes(r.meal))
  const counts = {earned:0, provisional:0}
  for (const r of eligible) {
   if (!target.tag) { counts.earned++; continue }
   const t = evaluateRecipe(r).tags[target.tag]
   if (t) counts[t.status]++
  }
  return {...target, ...counts}
 })
}

// Check the food restrictions before evaluating nutritional and cuisine rules.
const allergyGroups = {
 dairy:{label:'Dairy', tags:['dairy','milk']}, gluten:{label:'Gluten / wheat', tags:['gluten','wheat']},
 eggs:{label:'Eggs', tags:['eggs']}, fish:{label:'Fish', tags:['fish']}, shellfish:{label:'Shellfish', tags:['shellfish','crustaceans']},
 soy:{label:'Soy', tags:['soy']}, peanuts:{label:'Peanuts', tags:['peanuts']}, treeNuts:{label:'Tree nuts', tags:['tree_nuts','walnuts']},
 sesame:{label:'Sesame', tags:['sesame']}, mustard:{label:'Mustard', tags:['mustard']}
}
// An existing avoidance also applies when that ingredient is blended or ground.
const derivedFrom = {ing_almond_butter:'ing_almonds',ing_almond_milk:'ing_almonds',ing_peanut_butter:'ing_peanuts',ing_medjool:'ing_dates'}
function hasExclusion(recipe,person,evaluation) {
 const blocked = person.allergies.flatMap(key => allergyGroups[key].tags)
 return evaluation.allergens.some(tag=>blocked.includes(tag))
  || recipe.ingredients.some(i=>person.avoid.includes(i.id) || person.avoid.includes(derivedFrom[i.id]))
}
function fitsDiet(recipe, person, evaluation) {
 return (person.diet==='any' || evaluation.diets.includes(person.diet))
  && !hasExclusion(recipe,person,evaluation)
}
function fitsProfile(recipe, person, evaluation = evaluateRecipe(recipe)) {
 return fitsDiet(recipe, person, evaluation) && (!person.focus || !!recipeMatch(recipe,person,evaluation))
}
