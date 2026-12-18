const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

// Load the same classic scripts as plan.html, without the DOM.
for (const name of ['foods','ingredients','health/rules','health/engine','health/recipes','health/world',
 'health/kitchen','health/india','health/global','health/window','health/matching','health/profile','health/plan-engine','health/cooking','recipes','library','week','health/catalog']) {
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
 assert.equal(catalogRows('','protein','','',false,true).length,920)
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
