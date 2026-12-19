const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
for (const name of ['foods','ingredients','health/rules','health/engine','health/recipes','health/world',
 'health/kitchen','health/india','health/global','health/pairings','health/variety','health/vegetarian','health/prenatal','health/lean','health/smoothies','health/window','health/matching','health/profile','health/plan-engine','health/cooking']) {
 const file = path.join(__dirname,'..',name+'.js')
 vm.runInThisContext(fs.readFileSync(file,'utf8'),{filename:file})
}

const profile = overrides=>cleanProfile({sex:'female',heightCm:168,meals:['breakfast','lunch','dinner','soup'],
 cuisines:['Indian','Mediterranean','Asian'],...overrides})
const track = p=>trackList(p)[0]
const dishes = (p,slot='main')=>candidates(slot,track(p)).map(c=>c.r)
const allSlots=['breakfast','main','soup','snack','smoothie']
test('metrics, units, optional weights and step validation',()=>{
 const imperial=profile({heightCm:66*2.54,heightUnit:'ft',weightKg:154*kgPerPound,weightUnit:'lb'})
 assert.equal(bmi(imperial),'24.9')
 assert.equal(Object.fromEntries(summaryRows(imperial)).Height,'5 ft 6 in')
 assert.equal(Object.fromEntries(summaryRows(imperial))['Current weight'],'154 lb')
 assert.equal(bmi(profile({})),'')
 assert.equal(bmi(profile({heightCm:170,weightKg:68})),'23.5')
 for (const fields of [{},{weightKg:70},{targetKg:80},{weightKg:90,targetKg:90}]) {
  const p=profile(fields)
  assert.ok(profileComplete(p))
  assert.equal(planPolicy(p).track,'balanced')
 }
 for (const fields of [{sex:''},{heightCm:0},{heightCm:Infinity},{cuisines:[]},{meals:[]},
  {focus:['pregnancy']},{focus:['fasting'],fastHours:10},{cuisines:['Other']},
  {goals:['weightGain','weightLoss']},{goals:['weightGain'],weightKg:78,targetKg:70}]) {
  assert.ok(!profileComplete(profile(fields)))
 }
 assert.ok(profileComplete(cleanProfile({step:4,meals:['lunch'],diets:{lunch:['vegan']}})))
 assert.deepEqual(cleanProfile(profile({})),profile({}))
})

test('pregnancy wins for every trimester, combination and saved profile',()=>{
 for (const trimester of [1,2,3]) {
  const fields={focus:['pregnancy'],trimester,weightKg:76,baseKcal:2000}
  const safe=profile(fields)
  assert.equal(prenatalConflict(safe),false)
  assert.equal(nutritionReference(safe).kcal,[0,2000,2340,2450][trimester])
  const expected=dishes(safe)
  assert.ok(expected.length>0)
  assert.ok(expected.every(r=>prenatalSuitable(r) && evaluated(r).tags.healthy?.status==='earned'))
  assert.ok(expected.every(r=>recipeMatch(r,safe,evaluated(r)).reasons.join('').includes(['','folate','iron','calcium'][trimester])))
  for (const conflict of [{targetKg:60},{goals:['weightLoss']},{focus:['pregnancy','fasting'],fastHours:16},
   {focus:['pregnancy','omad']},{focus:['omad','pregnancy','fasting'],targetKg:60,goals:['weightLoss']}]) {
   const p=cleanProfile(JSON.parse(JSON.stringify(profile({...fields,...conflict}))))
   assert.ok(prenatalConflict(p))
   assert.ok(profileComplete(p))
   assert.equal(planPolicy(p).track,'prenatal')
   assert.equal(scheduleText(p),'')
   assert.equal(servingTime(p,'breakfast'),'')
   assert.deepEqual(dishes(p),expected)
  }
 }
 assert.ok(!prenatalConflict(profile({focus:['omad','fasting'],fastHours:12})))
 assert.ok(!prenatalSuitable(recipeById.h194))
 assert.ok(!prenatalSuitable(recipeById.h183))
})
test('postpartum references separate energy, weight and micronutrients',()=>{
 const recovery = extras=>nutritionReference(profile({focus:['postpartum'],nursing:'early',weightKg:60,baseKcal:2000,...extras}))
 assert.equal(recovery().kcal,2330)
 assert.equal(recovery().protein,78)
 assert.equal(recovery({weightKg:80}).protein,104)
 assert.equal(recovery().folate,500)
 assert.equal(recovery({nursing:'later'}).kcal,2400)
 assert.equal(recovery({nursing:'none'}).kcal,2000)
 assert.equal(recovery({baseKcal:null}).kcal,undefined)
 const menopause=profile({focus:['menopause']})
 assert.ok(dishes(menopause).length)
 for (const r of dishes(menopause)) {
  const v=evaluated(r).nutrition.value
  assert.ok(v.calcium>=105 && v.magnesium>=90 && v.fiber>=7)
 }
})
test('fasting windows and OMAD schedule only eligible courses',()=>{
 for (const fastHours of [8,12,16]) {
  const p=profile({firstMeal:'09:00',focus:['fasting'],fastHours})
  assert.equal(servingTime(p,'breakfast'),'09:00')
  assert.equal(servingTime(p,'dinner'),({8:'00:30',12:'20:30',16:'16:30'})[fastHours])
  assert.ok(dishes(p).length && dishes(p).every(r=>windowCourse(r,evaluated(r).nutrition.value)))
 }
 const p=profile({focus:['omad'],firstMeal:'17:15'})
 assert.ok(p.meals.every(k=>servingTime(p,k)==='17:15'))
})
test('both metric and explicit weight goals enforce serving macros',()=>{
 for (const direction of ['weightLoss','weightGain']) {
  const p=profile({weightKg:70,targetKg:direction==='weightLoss'?65:75})
  assert.equal(planPolicy(p).track,direction)
  for (const slot of allSlots) {
   const pool=dishes(p,slot)
   assert.ok(pool.length)
   assert.deepEqual(pool,dishes(profile({goals:[direction]}),slot))
   for (const r of pool) {
    const v=evaluated(r).nutrition.value,t=portionRules[r.meal]
    assert.ok(v.protein>=t.protein)
    if (direction==='weightLoss') assert.ok(v.fat<=t.fat && v.satFat<=3 && v.netCarbs<=t.carbs)
    else assert.ok(v.kcal>=t.gain && r.ingredients.some(i=>fatFoods.has(pantryFoods[i.id])))
   }
  }
 }
})
test('all cuisine maps work independently and cannot pool sub-majorities',()=>{
 assert.equal(Object.keys(cuisineFoods).length,19)
 assert.deepEqual(Object.keys(cuisineFoods),Object.keys(cuisineFoods).sort())
 for (const name of Object.keys(cuisineFoods)) {
  const p=profile({cuisines:[name],otherFoods:['ing_chickpeas']})
  const pool=dishes(p)
  assert.ok(pool.length,name)
  for (const r of pool) {
   const result=cuisineMatch(r,p)
   assert.equal(result.name,name)
   if (name==='Other') assert.ok(r.ingredients.some(i=>i.id==='ing_chickpeas'))
   else assert.ok(result.share>.5)
  }
 }
 const p=profile({cuisines:['Indian','Japanese']})
 const bowl={ingredients:[{id:'ing_chickpeas',g:100},{id:'ing_edamame',g:100},{id:'ing_water',g:300}]}
 assert.equal(cuisineMatch(bowl,p),null)
 bowl.ingredients[0].g++
 assert.equal(cuisineMatch(bowl,p).name,'Indian')
})
test('all eight goals affect eligibility, with intersecting goal checks',()=>{
 assert.equal(Object.keys(planningGoals).length,8)
 const all=dishes(profile({}))
 for (const goal of Object.keys(planningGoals)) {
  const p=profile({goals:[goal]})
  const matched=dishes(p)
  assert.ok(matched.length,goal)
  assert.ok(matched.length<all.length || allSlots.some(s=>dishes(p,s).length<dishes(profile({}),s).length),goal)
  assert.ok(matched.every(r=>recipeMatch(r,p,evaluated(r)).reasons.length))
 }
 const p=profile({goals:['protein','bone','gut','skinHair','wellbeing']})
 assert.ok(dishes(p).length)
 for (const r of dishes(p)) {
  const v=evaluated(r).nutrition.value
  assert.ok(v.protein>=25 && v.calcium>=150 && v.fiber>=7 && v.vitC>=20 && v.magnesium>=90 && v.b6>=.25)
 }
})
test('soup planning, swaps, groceries and prep preserve strict filters',()=>{
 const p=profile({focus:['pregnancy','omad'],trimester:3,goals:['weightLoss','gut'],
  allergies:['peanuts'],avoid:['ing_chicken']})
 const t=track(p)
 const picks=choosePicks(p)
 assert.ok(picks[0].soup.length)
 swapPick(picks,0,t,'soup',0)
 const week=weekFor(picks[0],p.meals)
 assert.equal(week.flat().filter(m=>m.slot==='soup').length,7)
 for (const item of week.flat()) {
  const r=recipeById[item.id]
  assert.equal(soupIds.has(r.id),item.slot==='soup')
  assert.ok(prenatalSuitable(r))
  assert.ok(cuisineMatch(r,p))
  assert.ok(!evaluated(r).allergens.includes('peanuts'))
  assert.ok(!r.ingredients.some(i=>i.id==='ing_chicken'))
 }
 assert.ok(groceryList([week]).flatMap(g=>g.items).length)
 for (const session of sessions) sessionSteps([week],session)
 const none=profile({meals:['soup'],cuisines:['Other'],otherFoods:['ing_chicken'],avoid:['ing_chicken']})
 assert.equal(weekFor(choosePicks(none)[0],none.meals).flat().length,0)
})

test('each cuisine has a distinct pantry-majority collection and earns its focus coverage',()=>{
 const rows=healthRecipes.filter(r=>r.bank)
 assert.equal(rows.length,4834)
 for (const key of [r=>r.id,r=>r.title.toLowerCase(),r=>r.ingredients.map(i=>i.id).sort().join(',')])
  assert.equal(new Set(rows.map(key)).size,rows.length)
 for (const style of Object.keys(cuisineFoods).filter(k=>k!=='Other')) {
  const local=rows.filter(r=>r.style===style)
  const p=profile({cuisines:[style]})
  for (const r of local) {
   assert.ok(cuisineMatch(r,p)?.share>.5,r.id)
   assert.ok(!r.steps.join(' ').match(/(?:Chop|Dice) \./),r.id)
   assert.equal(cuisineMatch(r,profile({cuisines:[style==='Indian'?'American':'Indian']})),null)
   if (style==='Indian') assert.ok(['Healthy Twist','Fusion'].includes(r.twist))
   const {value,missing}=evaluated(r).nutrition
   for(const k of ['protein','carbs','fat','kcal',...windowMicros]) {
    // The USDA record for chia has no B6 measurement. A smoothie with
    // incomplete data must never be counted towards a fasting window.
    if (r.slot==='smoothie' && k==='b6' && r.ingredients.some(i=>nutrientLinks[i.id]==='chia')) {
     assert.ok(missing.has(k) && value[k]===undefined,r.id)
     assert.ok(!focusKeys(r).includes('window'),r.id)
    } else assert.ok(Number.isFinite(value[k]),r.id+' '+k)
   }
  }
  const counts=['breakfast','soup','lunch','dinner','smoothie','snack'].map(s=>local.filter(r=>r.edition!=='lean' && r.slot===s).length)
  assert.deepEqual(counts,style==='Indian'?[48,44,49,49,30,30]:[42,40,44,44,30,30],style)
  for(const key of ['t1','t2','t3','postpartum','menopause','window','weightLoss','weightGain'])
   assert.ok(local.filter(r=>focusKeys(r).includes(key)).length>=5,style+' '+key)
 }
})
test('new lunches, dinners and soups are restricted to their actual slots',()=>{
 const p=profile({})
 for(const slot of ['lunch','dinner','soup']) {
  const pool=dishes(p,slot).filter(r=>r.bank)
  assert.ok(pool.length)
  assert.ok(pool.every(r=>r.slot===slot))
 }
})
test('combined fasting courses meet daily targets including after saving and swapping',()=>{
 for (const fastHours of [8,12,16,0]) {
  const p=profile({focus:[fastHours?'fasting':'omad'],fastHours,maintenanceKcal:2000,weightKg:68,
   goals:fastHours===12?['weightLoss']:[],cuisines:['Indian','American','Mediterranean','Asian']})
  assert.ok(profileComplete(p))
  const targets=windowTargets(p)
  assert.equal(targets.deficit,fastHours===12?160:0)
  const picks=choosePicks(p)
  assert.ok(validWindowWeek(JSON.parse(JSON.stringify(picks)),p))
  const a=weekFor(picks[0],p.meals)[0][0]
  swapPick(picks,0,track(p),a.meal,a.index)
  const days=weekFor(picks[0],p.meals)
  for (const day of days) {
   assert.deepEqual(new Set(day.map(m=>m.slot)),new Set(p.meals))
   assert.ok(day.every(m=>fitsProfile(recipeById[m.id],track(p))))
   const v=windowTotals(day.map(m=>m.id))
   assert.ok(windowPasses(v,targets))
   for (const k of windowMicros) assert.ok(v[k]>=nutritionReference(p)[k])
   assert.ok(v.kcal<=targets.maximum.kcal && v.kcal>=targets.minimum.kcal)
   assert.ok(!windowPasses({...v,b12:0},targets))
   assert.ok(!windowPasses({...v,iron:NaN},targets))
  }
  assert.ok(validWindowWeek(picks,p))
  const groceries=groceryList([days]).flatMap(g=>g.items)
  for(const item of groceries) assert.equal(item.grams,days.flat().flatMap(m=>recipeById[m.id].ingredients).filter(i=>i.id===item.id).reduce((s,i)=>s+i.g,0))
  picks[0][a.meal][a.index]='invalid'
  assert.equal(validWindowWeek(picks,p),false)
 }
})
test('infeasible windows stay open and pregnancy suppresses the entire window policy',()=>{
 const p=profile({focus:['omad']})
 assert.ok(!profileComplete(p))
 const impossible=profile({focus:['omad'],maintenanceKcal:2000,meals:['dinner'],diets:{dinner:['vegan']},cuisines:['Indian']})
 assert.equal(weekFor(choosePicks(impossible)[0],impossible.meals).flat().length,0)
 const prenatal=profile({focus:['pregnancy','omad','fasting'],trimester:2,goals:['weightLoss'],maintenanceKcal:2000})
 assert.ok(profileComplete(prenatal))
 assert.equal(windowTargets(prenatal),null)
 assert.ok(prenatalConflict(prenatal))
 assert.ok(!choosePicks(prenatal)[0].window)
})
test('OMAD with one meal type counts each serving and preserves dietary exclusions',()=>{
 const p=profile({focus:['omad'],firstMeal:'18:30',maintenanceKcal:2000,meals:['dinner'],cuisines:['Indian'],allergies:['eggs','peanuts']})
 const picks=choosePicks(p)
 assert.ok(validWindowWeek(picks,p))
 const week=weekFor(picks[0],p.meals)
 for (const meals of week) {
  assert.ok(meals.length>1)
  for(const item of meals) {
   assert.equal(item.slot,'dinner')
   assert.equal(servingTime(p,item.slot),'18:30')
   assert.ok(fitsProfile(recipeById[item.id],track(p)))
  }
 }
 const menus=cookingList([week])
 assert.equal(menus.flatMap(s=>s.recipes).reduce((s,r)=>s+r.n,0),week.flat().length)
})
test('energy reductions stay bounded and do not apply in recovery',()=>{
 const p=profile({focus:['fasting'],fastHours:16,maintenanceKcal:4000,goals:['weightLoss']})
 assert.equal(windowTargets(p).deficit,250)
 assert.equal(windowTargets({...p,maintenanceKcal:1600}).minimum.kcal,1600)
 assert.equal(windowTargets({...p,weightKg:45}).deficit,0)
 assert.equal(windowTargets({...p,focus:['omad','postpartum']}).deficit,0)
 assert.ok(!profileComplete({...p,maintenanceKcal:800}))
})
