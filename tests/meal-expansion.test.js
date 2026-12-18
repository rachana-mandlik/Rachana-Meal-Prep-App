const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

// Load the same classic scripts as plan.html, without the DOM.
for (const name of ['foods','ingredients','health/rules','health/engine','health/recipes','health/world',
 'health/kitchen','health/india','health/global','health/pairings','health/variety','health/window','health/matching','health/profile','health/plan-engine','health/cooking','recipes','library','week','health/catalog']) {
 const file = path.join(__dirname,'..',name+'.js')
 vm.runInThisContext(fs.readFileSync(file,'utf8'),{filename:file})
}
const additions = healthRecipes.filter(r=>r.collection)
const weekly = cleanProfile({meals:['smoothie','breakfast','lunch','snack'],diets:{
 breakfast:['vegetarian'],lunch:['vegetarian'],snack:['vegetarian']
}})

test('distinct source-linked additions, catalog coverage and healthy servings',()=>{
 const expected = {smoothie:20,breakfast:30,main:30,takeaway:50,snack:30}
 assert.equal(additions.length,160)
 assert.equal(new Set(additions.map(r=>r.source)).size,160)
 assert.equal(new Set(catalog.map(r=>r.id)).size,catalog.length)
 assert.equal(new Set(pantry.ingredients.map(p=>p.ingredient_id)).size,pantry.ingredients.length)
 for (const [collection,count] of Object.entries(expected)) {
  assert.equal(catalogRows('','protein',collection,'healthy',true).length,count)
 }
 for (const r of healthRecipes) assert.deepEqual(validateRecipe(r),[])
 for (const r of additions) {
  assert.equal(catalog.filter(x=>x.title.toLowerCase()===r.title.toLowerCase()).length,1,r.title)
  assert.match(r.source,/^https:\/\/www\.(bbcgoodfood|skinnytaste)\.com\//)
  const {nutrition,tags,diets}=evaluated(r)
  assert.equal(tags.healthy.status,'earned',r.title)
  assert.ok(diets.length)
  assert.ok(nutrition.value.sodium <= 600,r.title)
  assert.ok(r.ingredients.every(i=>pantryById[i.id].grocery_aisle))
  assert.ok(Object.values(nutrition.value).every(Number.isFinite))
 }
})

test('breakfast nutrient coverage and all six smoothie goals',()=>{
 const breakfasts = additions.filter(r=>r.meal==='breakfast')
 assert.ok(breakfasts.every(r=>evaluated(r).nutrition.value.protein>=18))
 for (const [key,min] of Object.entries({vitC:40,vitA:200,iron:4,calcium:250,folate:120,fiber:8})) {
  assert.ok(breakfasts.filter(r=>evaluated(r).nutrition.value[key]>=min).length>=5,key)
 }
 assert.ok(catalogRows('','calcium','breakfast','omega3',true).length>=10)
 for (const goal of Object.keys(goals)) assert.ok(catalogRows('','', 'smoothie',goal,true).length,goal)
})

test('smoothies never wrap, even in old, duplicate or restricted plans',()=>{
 const track=trackList(weekly)[0]
 const picks=choosePicks(weekly)
 const ids=picks[0].smoothie
 assert.equal(new Set(ids).size,7)
 assert.ok(swapPick(picks,0,track,'smoothie',0))
 assert.equal(new Set(ids).size,7)
 const old={smoothie:[ids[0],ids[0],ids[2]],main:picks[0].main}
 assert.equal(weekFor(old,['smoothie']).flat().length,2)
 completeSmoothies(old,track)
 assert.equal(new Set(old.smoothie).size,7)
 assert.deepEqual(old.smoothie.slice(0,2),[ids[0],ids[2]])
 assert.deepEqual(old.main,picks[0].main)
 const restricted=cleanProfile({meals:['smoothie'],allergies:['soy','dairy','peanuts','treeNuts','sesame'],avoid:['ing_pumpkin_seeds']})
 const fit=candidates('smoothie',trackList(restricted)[0])
 const drinks=weekFor(choosePicks(restricted)[0],restricted.meals).flat()
 assert.equal(drinks.length,Math.min(fit.length,7))
 assert.equal(new Set(drinks.map(m=>m.id)).size,drinks.length)
})

test('regeneration, grocery totals and cooking sessions include only eligible recipes',()=>{
 const profile={...weekly,allergies:['treeNuts','soy'],avoid:['ing_peanuts']}
 let picks=[]
 for(let i=0;i<8;i++) {
  picks=choosePicks(profile,picks)
  const week=weekFor(picks[0],profile.meals)
  for(const meal of ['smoothie','snack']) {
   const ids=week.flat().filter(x=>x.meal===meal).map(x=>x.id)
   assert.equal(ids.length,7)
   assert.equal(new Set(ids).size,7)
  }
  const meals=week.flat().map(m=>recipeById[m.id])
  assert.ok(meals.every(r=>fitsProfile(r,trackList(profile)[0])))
  const basket=groceryList([week]).flatMap(g=>g.items)
  assert.ok(basket.length)
  for(const item of basket) {
   assert.equal(item.grams,meals.flatMap(r=>r.ingredients).filter(i=>i.id===item.id).reduce((s,i)=>s+i.g,0))
  }
  for(const session of sessions) sessionSteps([week],session)
 }
})

test('each built-in recipe has its own WebP image',()=>{
 const {createHash} = require('node:crypto')
 const dir = path.join(__dirname,'..','photos','dishes')
 const images = new Set()
 for (const recipe of catalog) {
  const file = fs.readFileSync(path.join(dir,recipe.id+'.webp'))
  assert.equal(file.toString('ascii',0,4),'RIFF',recipe.title)
  assert.equal(file.toString('ascii',8,12),'WEBP',recipe.title)
  assert.equal(file.readUInt32LE(4)+8,file.length,recipe.title)
  const hash = createHash('sha256').update(file).digest('hex')
  assert.ok(!images.has(hash),'Repeated image for '+recipe.title)
  images.add(hash)
 }
})

test('cuisine collection combines slot, nutrient and focus filters independently',()=>{
 assert.equal(catalogRows('','protein','','',false,true).length,2000)
 for (const style of Object.keys(cuisineFoods).filter(k=>k!=='Other')) {
  for (const slot of ['lunch','dinner','soup','breakfast']) {
   const rows=catalogRows(style,'protein',slot,'',false,true)
   assert.ok(rows.length>=10)
   assert.ok(rows.every(r=>r.style===style && r.slot===slot))
  }
  for (const focus of ['t1','t2','t3','weightLoss','weightGain','postpartum','menopause','window']) {
   const choices=catalogRows(style,'calcium','','',false,true,focus)
   assert.ok(choices.length>=5,style+' '+focus)
   assert.ok(choices.every(r=>focusKeys(r).includes(focus)))
  }
 }
})

test('the main Health Focus list uses the saved condition keys and the new labels',()=>{
 const labels={
  thyroid:'Manage Hypothyroidism',anemia:'Manage Anemia',insulinResistance:'Manage insulin resistance',
  diabetes:'Manage pre-diabetes/diabetes',bloodPressure:'Manage high blood pressure',
  cholesterol:'High cholesterol',constipation:'Manage constipation'
 }
 const keys=Object.keys(labels)
 const previous=cleanProfile({conditions:keys})
 assert.deepEqual(previous.conditions,keys)
 assert.deepEqual(cleanProfile({focus:keys,conditions:['thyroid']}).conditions,keys)
 assert.equal(Object.fromEntries(summaryRows(previous))['Health Focus'],Object.values(labels).join(', '))
})

const focusEdition=healthRecipes.filter(r=>r.id.startsWith('f'))
const fiveFilters=style=>cleanProfile({sex:'female',heightCm:168,cuisines:[style],
 conditions:['anemia','insulinResistance'],goals:['bloating','skinHair','protein'],
 meals:['breakfast','lunch','dinner','soup','snack','smoothie']})

test('all 108 cuisine and meal combinations have ten new matches with all five preferences',()=>{
 assert.equal(focusEdition.length,1080)
 const original=healthRecipes.filter(r=>!r.id.startsWith('f'))
 const titles=new Set(original.map(r=>r.title.toLowerCase()))
 const signature=r=>r.ingredients.map(i=>i.id).sort().join(',')
 const ingredientSets=new Set(original.map(signature))
 for (const style of Object.keys(cuisineFoods).filter(k=>k!=='Other')) {
  const profile=fiveFilters(style)
  const track=trackList(profile)[0]
  for (const slot of profile.meals) {
   const group=style+' '+slot
   const offered=candidates(slot,track).map(c=>c.r)
   assert.ok(offered.length>=10,group)
   assert.ok(offered.every(r=>track.conditions.every(k=>evaluated(r).tags[k]?.status==='earned')), group)
   const matching=catalogRows(style,'protein',slot,'',false,false,'',profile)
   const recipes=focusEdition.filter(r=>r.style===style && r.slot===slot)
   assert.equal(recipes.length,10,group)
   for (const r of recipes) {
    assert.ok(offered.includes(r)&&matching.includes(r),r.id)
    assert.ok(profile.goals.every(goal=>focusKeys(r).includes(goal)),r.id)
    assert.ok(cuisineMatch(r,profile)?.share>.5,r.id)
    assert.ok(!titles.has(r.title.toLowerCase()),r.title)
    assert.ok(!ingredientSets.has(signature(r)),r.id)
    titles.add(r.title.toLowerCase())
    ingredientSets.add(signature(r))
    const {nutrition,tags}=evaluated(r),v=nutrition.value
    for(const k of ['anemia','insulinResistance','healthy']) assert.equal(tags[k]?.status,'earned',r.id+' '+k)
    assert.ok(v.protein>=portionRules[r.meal].protein && v.vitC>=portionRules[r.meal].vitC,r.id)
    assert.ok(!r.ingredients.some(i=>commonTriggers.has(nutrientLinks[i.id])),r.id)
    assert.ok(v.iron>=({main:4,breakfast:3,smoothie:3,snack:2})[r.meal],r.id)
    assert.equal(v.addedSugar,0,r.id)
    assert.ok(!r.steps.join(' ').match(/Chop \.|undefined/),r.id)
   }
  }
 }
})

test('the same conditions apply to display, saved answers, swaps, groceries and regeneration',()=>{
 const p=fiveFilters('Indian')
 assert.deepEqual(cleanProfile({...p,conditions:[],focus:p.conditions}),p)
 const focus=Object.fromEntries(summaryRows(p))['Health Focus']
 assert.equal(focus,'Manage Anemia, Manage insulin resistance')
 const track=trackList(p)[0]
 const mismatched=healthRecipes.find(r=>!evaluated(r).tags.anemia)
 assert.equal(recipeMatch(mismatched,{...p,goals:[],cuisines:[]},evaluated(mismatched)),null)
 const picks=choosePicks(p)
 for (const slot of p.meals) assert.ok(swapPick(picks,0,track,slot,0),slot)
 for (const selection of [picks,choosePicks(p,picks)]) {
  const week=weekFor(selection[0],p.meals)
  assert.ok(week.every(day=>day.length===6))
  assert.ok(week.flat().every(m=>fitsProfile(recipeById[m.id],track)))
  for(const slot of ['smoothie','snack']) assert.equal(new Set(week.flat().filter(m=>m.slot===slot).map(m=>m.id)).size,7)
  assert.ok(groceryList([week]).length>0)
  for(const session of sessions) sessionSteps([week],session)
 }
 for (const goal of Object.keys(planningGoals)) {
  const filtered=catalogRows('','protein','',goal)
  assert.ok(filtered.length && filtered.every(r=>focusKeys(r).includes(goal)),goal)
 }
 for(const k of Object.keys(conditions)) {
  const filtered=catalogRows('','protein','','',false,false,k)
  assert.ok(filtered.length && filtered.every(r=>evaluated(r).tags[k]?.status==='earned'),k)
 }
 const allergies={...p,allergies:['soy','eggs','dairy']}
 const eligible=matchingRecipeIds(allergies)
 for (const id of eligible) assert.ok(fitsProfile(recipeById[id],trackList(allergies)[0]))
})
