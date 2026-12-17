const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
for (const name of ['foods','ingredients','health/rules','health/engine','health/recipes','health/world',
 'health/matching','health/profile','health/plan-engine','health/cooking']) {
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
test('fasting windows and OMAD change timing without cutting servings',()=>{
 for (const fastHours of [8,12,16]) {
  const p=profile({firstMeal:'09:00',focus:['fasting'],fastHours})
  assert.equal(servingTime(p,'breakfast'),'09:00')
  assert.equal(servingTime(p,'dinner'),({8:'00:30',12:'20:30',16:'16:30'})[fastHours])
  assert.deepEqual(dishes(p),dishes(profile({})))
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
