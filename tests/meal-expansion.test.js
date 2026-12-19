const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

// Load the same classic scripts as plan.html, without the DOM.
for (const name of ['foods','ingredients','health/rules','health/engine','health/recipes','health/world',
 'health/kitchen','health/india','health/global','health/pairings','health/variety','health/vegetarian','health/prenatal','health/lean','health/smoothies','health/window','health/matching','health/profile','health/plan-engine','health/cooking','recipes','library','week','health/catalog']) {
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
  assert.equal(catalogRows('','protein',collection,'healthy',{collection:'new'}).length,count)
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
 assert.ok(catalogRows('','calcium','breakfast','omega3',{collection:'new'}).length>=10)
 for (const goal of Object.keys(goals)) assert.ok(catalogRows('','', 'smoothie',goal,{collection:'new'}).length,goal)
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
 completeDailyPicks(old,track)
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
 assert.equal(catalogRows('','protein','','',{collection:'bank'}).length,4834)
 for (const style of Object.keys(cuisineFoods).filter(k=>k!=='Other')) {
  for (const slot of ['lunch','dinner','soup','breakfast']) {
   const rows=catalogRows(style,'protein',slot,'',{collection:'bank'})
   assert.ok(rows.length>=10)
   assert.ok(rows.every(r=>r.style===style && r.slot===slot))
  }
  for (const focus of ['t1','t2','t3','weightLoss','weightGain','postpartum','menopause','window']) {
   const choices=catalogRows(style,'calcium','','',{collection:'bank',focus})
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

const fiveFilters=style=>cleanProfile({sex:'female',heightCm:168,cuisines:[style],
 conditions:['anemia','insulinResistance'],goals:['bloating','skinHair','protein'],
 meals:['breakfast','lunch','dinner','soup','snack','smoothie']})

const allVegetarian=style=>cleanProfile({...fiveFilters(style),
 diets:Object.fromEntries(Object.keys(mealChoices).map(meal=>[meal,['vegetarian']]))})

for (const [prefix,diet,profileFor] of [['f','any',fiveFilters],['v','vegetarian',allVegetarian]]) {
 test('ten distinct additions per meal and cuisine with all five filters and diet '+diet,()=>{
  const focusEdition=healthRecipes.filter(r=>r.id.startsWith(prefix))
  assert.equal(focusEdition.length,1080)
  const original=healthRecipes.filter(r=>!r.id.startsWith(prefix))
  const titles=new Set(original.map(r=>r.title.toLowerCase()))
  const signature=r=>r.ingredients.map(i=>i.id).sort().join(',')
  const ingredientSets=new Set(original.map(signature))
  for (const style of Object.keys(cuisineFoods).filter(k=>k!=='Other')) {
   const profile=profileFor(style)
   assert.ok(profileComplete(profile))
   const tracks=trackList(profile)
   assert.equal(tracks.length,1)
   const [track]=tracks
   assert.equal(track.diet,diet)
   assert.deepEqual(track.meals,profile.meals)
   for (const slot of profile.meals) {
    const group=style+' '+slot
    const offered=candidates(slot,track).map(c=>c.r)
    assert.ok(offered.length>=10,group)
    if (diet==='vegetarian') {
     for (const r of offered) {
      assert.ok(r.ingredients.every(i=>i.id!=='ing_eggs' && pantryById[i.id].dietary_tags.includes('vegetarian')),r.id)
     }
    }
    assert.ok(offered.every(r=>track.conditions.every(k=>evaluated(r).tags[k]?.status==='earned')), group)
    const matching=catalogRows(style,'protein',slot,'',{profile})
    const recipes=focusEdition.filter(r=>r.style===style && r.slot===slot)
    assert.equal(recipes.length,10,group)
    for (const r of recipes) {
     assert.ok(offered.includes(r)&&matching.includes(r),r.id)
     if (r.ingredients.some(i=>i.id==='ing_soya_chunks') && prefix==='v')
      assert.match(r.steps.join(' '),/rehydrate/i,r.id)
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
}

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
  const filtered=catalogRows('','protein','','',{focus:k})
  assert.ok(filtered.length && filtered.every(r=>evaluated(r).tags[k]?.status==='earned'),k)
 }
 const allergies={...p,allergies:['soy','eggs','dairy']}
 const eligible=matchingRecipeIds(allergies)
 for (const id of eligible) assert.ok(fitsProfile(recipeById[id],trackList(allergies)[0]))
})

test('vegetarian recipes stay discoverable without a plan and with saved meal preferences',()=>{
 const rows=catalogRows('','protein','','',{collection:'vegetarian'})
 assert.equal(rows.length,1080)
 const vegetarian=catalogRows('','protein','','',{diet:'vegetarian'})
 assert.ok(vegetarian.length>rows.length)
 assert.ok(vegetarian.every(r=>evaluated(r).diets.includes('vegetarian')))
 for (const style of Object.keys(cuisineFoods).filter(k=>k!=='Other')) {
  const profile=allVegetarian(style)
  assert.deepEqual(cleanProfile(JSON.parse(JSON.stringify(profile))).diets,profile.diets)
  for (const slot of profile.meals) {
   const dishes=catalogRows(style,'protein',slot,'skinHair',{
    profile,diet:'vegetarian',collection:'vegetarian',focus:'insulinResistance'
   })
   assert.equal(dishes.length,10,style+' '+slot)
   assert.ok(dishes.every(r=>r.style===style && r.slot===slot && r.id.startsWith('v')))
  }
 }
})

test('vegetarian plans fill earlier snack gaps, keep choices and honor additional exclusions',()=>{
 const p=allVegetarian('Indian')
 const track=trackList(p)[0]
 const picks=choosePicks(p)
 const saved=picks[0]
 const prefix=saved.snack.slice(0,4)
 saved.snack=prefix.slice()
 const before=JSON.parse(JSON.stringify(saved))
 completeDailyPicks(saved,track)
 assert.deepEqual(saved.snack.slice(0,4),prefix)
 assert.equal(new Set(saved.snack).size,7)
 assert.deepEqual({...saved,snack:prefix},before)
 for (const slot of p.meals) assert.ok(swapPick(picks,0,track,slot,0))
 for (const weekPicks of [picks,choosePicks(p,picks)]) {
  const days=weekFor(weekPicks[0],p.meals)
  assert.ok(days.every(day=>day.length===6))
  for (const dish of days.flat()) assert.ok(fitsProfile(recipeById[dish.id],track))
  for (const slot of ['snack','smoothie']) assert.equal(new Set(weekPicks[0][slot]).size,7)
  const groceries=groceryList([days]).flatMap(g=>g.items)
  assert.ok(groceries.length>0)
  assert.ok(groceries.every(i=>i.id!=='ing_eggs' && pantryById[i.id].dietary_tags.includes('vegetarian')))
  for(const session of sessions) sessionSteps([days],session)
 }
 for(const allergy of ['soy','dairy','gluten','treeNuts','sesame']) {
  const filtered=catalogRows('Indian','protein','','',{profile:{...p,allergies:[allergy]},collection:'vegetarian'})
  assert.ok(filtered.length>0 && filtered.length<60,allergy)
  assert.ok(filtered.every(r=>!evaluated(r).allergens.some(t=>allergyGroups[allergy].tags.includes(t))))
 }
})

const prenatalProfile=style=>cleanProfile({...allVegetarian(style),
 weightKg:70,targetKg:62,focus:['pregnancy'],trimester:2,
 conditions:['thyroid','anemia','insulinResistance'],
 goals:['bloating','gut','skinHair','bone']})

test('ten new egg-free dishes per slot and cuisine pass the combined prenatal filters',()=>{
 const rows=catalogRows('','protein','','',{collection:'prenatal'})
 assert.equal(rows.length,1080)
 for (const style of Object.keys(cuisineFoods).filter(k=>k!=='Other')) {
  const profile=prenatalProfile(style)
  assert.ok(profileComplete(profile) && prenatalConflict(profile))
  assert.equal(planPolicy(profile).track,'prenatal')
  const track=trackList(profile)[0]
  for (const slot of profile.meals) {
   const group=style+' '+slot
   const offered=new Set(candidates(slot,track).map(c=>c.r.id))
   const matches=catalogRows(style,'iron',slot,'bone',{profile,focus:'t2',diet:'vegetarian',collection:'prenatal'})
   assert.equal(matches.length,10,group)
   for (const r of matches) {
    assert.ok(offered.has(r.id) && r.slot===slot && r.style===style,r.id)
    assert.ok(prenatalSuitable(r) && cuisineMatch(r,track)?.share>.5,r.id)
    assert.match(r.steps.join(' '),/wash|rinse/i,r.id)
    if (r.ingredients.some(i=>['yogurt','milkLow','cheddar','ricotta','mozzarella','feta'].includes(pantryFoods[i.id]))) {
     assert.match(r.steps.join(' '),/pasteurized/i,r.id)
    }
    assert.deepEqual(validateRecipe(r),[])
    const e=evaluated(r)
    assert.ok(e.diets.includes('vegetarian') && !r.ingredients.some(i=>i.id==='ing_eggs'),r.id)
    if (gramsIn(r,'soy')) assert.ok(e.warnings.some(w=>w.medication==='levothyroxine'),r.id)
    for (const key of [...track.conditions,'healthy']) assert.equal(e.tags[key]?.status,'earned',r.id+' '+key)
    for (const trimester of [1,2,3]) {
     const match=recipeMatch(r,{...track,trimester,goals:[...track.goals,'protein','wellbeing']},e)
     assert.ok(match,r.id)
     assert.match(match.reasons.join(' '),/selenium/)
    }
    if (r.ingredients.some(i=>i.id==='ing_soya_chunks')) assert.match(r.steps.join(' '),/rehydrate/i)
   }
  }
 }
})

test('mixed diets get complete prenatal weeks and saved sparse slots refill without losing choices',()=>{
 for (const style of ['Thai','Turkish','European','Mediterranean','Indian']) {
  const base=prenatalProfile(style)
  const p=cleanProfile({...base,diets:{...base.diets,smoothie:['any']}})
  const tracks=trackList(p)
  assert.equal(tracks.length,2)
  const picks=choosePicks(p)
  const weeks=tracks.map((track,n)=>{
   const saved=picks[n]
   const kept={}
   for (const slot of track.meals) {
    kept[slot]=saved[slot].slice(0,['lunch','soup','smoothie'].includes(slot)?0:1)
    saved[slot]=kept[slot]
   }
   completeDailyPicks(saved,track)
   for (const slot of track.meals) {
    assert.deepEqual(saved[slot].slice(0,kept[slot].length),kept[slot])
    assert.equal(new Set(saved[slot]).size,neededPicks(track.meals)[slot])
    assert.ok(swapPick(picks,n,track,slot,0))
   }
   const week=weekFor(saved,track.meals)
   assert.ok(week.every(day=>day.length===track.meals.length))
   assert.ok(week.flat().every(m=>fitsProfile(recipeById[m.id],track)))
   return week
  })
  for(const slot of ['snack','smoothie']) assert.equal(new Set(weeks.flat(2).filter(m=>m.slot===slot).map(m=>m.id)).size,7)
  const items=weeks.flat(2).flatMap(m=>recipeById[m.id].ingredients)
  for(const item of groceryList(weeks).flatMap(g=>g.items)) {
   assert.equal(item.grams,items.filter(i=>i.id===item.id).reduce((sum,i)=>sum+i.g,0))
  }
  for(const session of sessions) sessionSteps(weeks,session)
  for(const allergy of ['soy','dairy','gluten','treeNuts','sesame']) {
   const filtered=catalogRows(style,'protein','','',{profile:{...p,allergies:[allergy]},collection:'prenatal'})
   assert.ok(filtered.every(r=>!evaluated(r).allergens.some(t=>allergyGroups[allergy].tags.includes(t))))
  }
 }
})

const sevenGoals=style=>cleanProfile({...allVegetarian(style),
 goals:['weightLoss','bloating','gut','skinHair','bone','protein','wellbeing']})

test('vegetarian weight loss with all six complementary goals offers ten choices per cuisine and slot',()=>{
 const expected={breakfast:3,lunch:4,dinner:5,soup:6,snack:4,smoothie:10}
 const additions=catalogRows('','protein','','',{collection:'lean'})
 assert.equal(additions.length,674)
 for (const style of Object.keys(cuisineFoods).filter(k=>k!=='Other')) {
  const profile=sevenGoals(style)
  assert.ok(profileComplete(profile))
  const [track]=trackList(profile)
  assert.equal(planPolicy(track).track,'weightLoss')
  for (const [slot,count] of Object.entries(expected)) {
   const group=style+' '+slot
   const offered=candidates(slot,track).map(c=>c.r)
   assert.ok(offered.length>=10,group)
   const combined={...track,conditions:['thyroid','anemia','insulinResistance']}
   assert.ok(candidates(slot,combined).length>=10,group+' with three additional conditions')
   const matching=catalogRows(style,'protein',slot,'weightLoss',{profile,collection:'lean',diet:'vegetarian'})
   assert.ok(matching.length>=count,group)
   assert.equal(matching.length,additions.filter(r=>r.style===style && r.slot===slot).length,group)
   for (const r of matching) {
    assert.ok(offered.includes(r) && r.slot===slot,r.id)
    assert.deepEqual(validateRecipe(r),[])
    const e=evaluated(r),v=e.nutrition.value,t=portionRules[r.meal]
    assert.ok(cuisineMatch(r,track)?.share>.5,r.id)
    assert.ok(e.diets.includes('vegetarian') && !r.ingredients.some(i=>i.id==='ing_eggs'),r.id)
    assert.ok(profile.goals.every(g=>focusKeys(r).includes(g)),r.id)
    assert.ok(v.protein>=t.protein && v.fat<=t.fat && v.satFat<=3 && v.netCarbs<=t.carbs,r.id)
    assert.ok(v.fiber>=t.fiber && v.calcium>=t.calcium && v.magnesium>=t.magnesium,r.id)
    assert.ok(v.b6>=(slot==='snack'?.1:.25) && v.vitC>=t.vitC,r.id)
    assert.ok(!r.ingredients.some(i=>commonTriggers.has(nutrientLinks[i.id])),r.id)
    assert.ok(!r.steps.join(' ').match(/Chop \.|undefined/),r.id)
   }
  }
  const picks=choosePicks(profile)
  const days=weekFor(picks[0],track.meals)
  assert.ok(days.every(day=>day.length===6),style)
  for(const slot of ['snack','smoothie']) assert.equal(new Set(picks[0][slot]).size,7,style)
  for(const slot of track.meals) assert.ok(swapPick(picks,0,track,slot,0),style+' '+slot)
  assert.ok(weekFor(picks[0],track.meals).flat().every(m=>fitsProfile(recipeById[m.id],track)),style)
 }
})

test('high-protein vegetarian recipes respect individual food exclusions and swaps',()=>{
 const p={...sevenGoals('Indian'),cuisines:Object.keys(cuisineFoods).filter(k=>k!=='Other')}
 const rows=catalogRows('','protein','','',{profile:p,collection:'lean'})
 assert.equal(rows.length,674)
 for (const allergy of ['soy','dairy','gluten','sesame']) {
  const filtered=catalogRows('','protein','','',{profile:{...p,allergies:[allergy]},collection:'lean'})
  assert.ok(filtered.length>0 && filtered.length<rows.length,allergy)
  assert.ok(filtered.every(r=>!evaluated(r).allergens.some(t=>allergyGroups[allergy].tags.includes(t))))
 }
 const noYogurt={...p,avoid:['ing_greek_yogurt']}
 const picks=choosePicks(noYogurt)
 const track=trackList(noYogurt)[0]
 for (const slot of track.meals) {
  if (picks[0][slot].length) swapPick(picks,0,track,slot,0)
 }
 const days=weekFor(picks[0],track.meals)
 assert.ok(days.flat().length>0)
 const groceries=groceryList([days]).flatMap(g=>g.items)
 assert.ok(groceries.every(i=>i.id!=='ing_greek_yogurt' && i.id!=='ing_eggs' && pantryById[i.id].dietary_tags.includes('vegetarian')))
})

test('all built-in smoothies use only the fruit blend pantry, including original library drinks',()=>{
 const allowed=new Set(('banana strawberry blueberries mango pineapple raspberry apple kiwi peach cherry '+
  'spinach kale avocado cucumber beet cauliflower zucchini yogurt soyProtein cottage peanutButter almondButter '+
  'almondMilk milkLow milk coconutWater chia flax oats ginger mint basil cocoa lime lemon medjool').split(' '))
 const rows=catalogRows('','','smoothie')
 assert.equal(rows.length,803)
 // A different serving size or cuisine label alone is not a new smoothie.
 const combinations=rows.map(r=>r.ingredients.map(i=>i.id).sort().join(','))
 assert.equal(new Set(combinations).size,rows.length)
 assert.equal(rows.filter(r=>r.original).length,25)
 const seen=new Set()
 for (const r of rows) {
  assert.doesNotMatch([r.title,...r.steps,r.note,r.inspiration].join(' '),/tomato|pepper|paprika|tofu|carrot|edamame|cumin/i,r.id)
  for(const i of r.ingredients) {
   if (i.id==='ing_water') continue
   const key=nutrientLinks[i.id]
   assert.ok(allowed.has(key),r.id+' '+i.id)
   seen.add(key)
  }
 }
 assert.deepEqual(seen,allowed)
 assert.ok(!catalogById.h153 && !catalogById.fUSm01)
 assert.ok(catalogById.h007 && catalogById.fMDm01)
 assert.ok(catalogRows('','','soup').some(r=>r.ingredients.some(i=>i.id==='ing_tomatoes')))
})

test('fruit smoothies preserve weekly variety and screen new bases for exclusions',()=>{
 for (const style of Object.keys(smoothieFoods)) {
  const profile=cleanProfile({...allVegetarian(style),meals:['smoothie'],goals:[],conditions:[],diets:{smoothie:['vegan']}})
  const picks=choosePicks(profile)
  assert.equal(new Set(picks[0].smoothie).size,7,style)
  assert.ok(picks[0].smoothie.every(id=>evaluated(recipeById[id]).diets.includes('vegan')))
 }
 const profile=cleanProfile({meals:['smoothie'],avoid:['ing_almonds','ing_peanuts','ing_dates'],allergies:['soy','dairy']})
 const pool=candidates('smoothie',trackList(profile)[0])
 assert.ok(pool.length>=7)
 for (const {r} of pool) {
  assert.ok(!r.ingredients.some(i=>['ing_almond_milk','ing_almond_butter','ing_peanut_butter','ing_medjool','ing_cottage_cheese','ing_soy_protein'].includes(i.id)))
 }
 for(const [id,key] of [['ing_almond_milk','treeNuts'],['ing_almond_butter','treeNuts'],['ing_peanut_butter','peanuts'],['ing_soy_protein','soy'],['ing_cottage_cheese','dairy']]) {
  const r=healthRecipes.find(r=>r.meal==='smoothie'&&r.ingredients.some(i=>i.id===id))
  assert.ok(hasExclusion(r,{avoid:[],allergies:[key]},evaluated(r)))
 }
 assert.ok(!prenatalSuitable(recipeById.h407))
 assert.ok(evaluated(recipeById.h407).warnings.some(w=>w.medication==='levothyroxine'))
})
