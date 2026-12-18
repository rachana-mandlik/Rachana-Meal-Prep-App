// Canonical units for saved profiles and matching. Display units are preferences.
const profileKey = 'rachanaMealPrepProfile'
const draftKey = profileKey+'Draft'
const planDiets = {any:{label:'Any diet'},...dietTypes}
const mealChoices = {smoothie:'Smoothies', breakfast:'Breakfast', lunch:'Lunch', dinner:'Dinner', snack:'Snacks', soup:'Soups'}
const emptyDiets = () => Object.fromEntries(Object.keys(mealChoices).map(m => [m, []]))
const kgPerPound = .45359237
const knownValue = (x,allowed,fallback='') => allowed.includes(x) ? x : fallback
const metric = (v,max) => Number.isFinite(v) && v>0 && v<=max ? v : null
const foodChoices = [...new Set(healthRecipes.flatMap(r=>r.ingredients.map(i=>i.id)))].filter(id=>id!=='ing_water')
const otherChoices = foodChoices.filter(id=>!ingredientGroups.negligible.includes(id) && !staples.has(pantryFoods[id]))
function cleanProfile(saved) {
 const from = Array.isArray(saved?.people) ? {...saved.people[0], meals:saved.meals} : saved && typeof saved==='object' ? saved : {}
 const legacy = !from.schema && Array.isArray(from.meals) && !['sex','heightCm','focus','cuisines'].some(k=>k in from)
 const list = (value, known) => Array.isArray(value) ? known.filter(k=>value.includes(k)) : []
 const focus = list(from.focus,Object.keys(focusOptions))
 const state = {
  schema:from.schema===1 || legacy ? 1 : 2,
  step:knownValue(from.step,[0,1,2,3,4],0),sex:knownValue(from.sex,['male','female']),
  heightCm:metric(from.heightCm,300),weightKg:metric(from.weightKg,700),targetKg:metric(from.targetKg,700),
  heightUnit:knownValue(from.heightUnit,['cm','ft'],'cm'),weightUnit:knownValue(from.weightUnit,['kg','lb'],'kg'),
  targetUnit:knownValue(from.targetUnit,['kg','lb'],'kg'),
  focus,trimester:focus.includes('pregnancy')?knownValue(from.trimester,[1,2,3],0):0,
  fastHours:focus.includes('fasting')?knownValue(from.fastHours,[8,12,16],0):0,
  maintenanceKcal:!focus.includes('pregnancy') && focus.some(k=>k==='omad'||k==='fasting') ? metric(from.maintenanceKcal,10000) : null,
  firstMeal:typeof from.firstMeal==='string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(from.firstMeal) ? from.firstMeal : '',
  nursing:focus.includes('postpartum')?knownValue(from.nursing,['early','later','none'],'early'):'none',
  baseKcal:focus.includes('postpartum')||focus.includes('pregnancy') ? metric(from.baseKcal,10000) : null,
  // The UI shows one list. Accept both previous saves and a unified focus payload.
  conditions:list([...(Array.isArray(from.conditions)?from.conditions:[]),...(Array.isArray(from.focus)?from.focus:[])],Object.keys(conditions)),
  goals:list(from.goals,[...new Set([...Object.keys(planningGoals),...Object.keys(goals)])]),
  meals:list(from.meals,Object.keys(mealChoices)), diets:emptyDiets(),
  allergies:list(from.allergies,Object.keys(allergyGroups)),avoid:list(from.avoid,pantry.ingredients.map(i=>i.ingredient_id)),
  cuisines:list(from.cuisines,Object.keys(cuisineFoods)),otherFoods:list(from.otherFoods,otherChoices)
 }
 for (const meal of Object.keys(mealChoices)) {
  const values = list(from.diets?.[meal],Object.keys(planDiets))
  state.diets[meal] = values.includes('any') ? ['any'] : values
  if (state.meals.includes(meal) && !from.diets?.[meal]) state.diets[meal]=['any']
 }
 if (state.meals.includes('smoothie')) {
  const veganOnly=state.diets.smoothie.includes('vegan') && !state.diets.smoothie.includes('vegetarian')
  const vegetarian=state.schema===1 || state.diets.smoothie.includes('vegetarian')
  state.diets.smoothie=[veganOnly?'vegan':vegetarian?'vegetarian':'any']
 }
 if (!state.cuisines.includes('Other')) state.otherFoods=[]
 return state
}
function findConflicts(state) {
 const chosen = [...state.conditions,...(pregnant(state)?planPolicy(state).goals:state.goals)]
 const problems = conflicts.filter(c=>c.all.every(k=>chosen.includes(k))).map(c=>({warnOnly:!!c.warnOnly,message:c.message}))
 if (!pregnant(state) && ((weightDirection(state)==='weightLoss' && chosen.includes('weightGain')) ||
  (weightDirection(state)==='weightGain' && chosen.includes('weightLoss'))))
  problems.push({message:'Your weight goal conflicts with your target weight. Change the goal or edit your metrics.'})
 return problems
}
function profileProblem(state,step) {
 if (step===0 && (!state.sex || !state.heightCm)) return 'Choose your sex and enter your height.'
 if (step===1) {
  if (windowActive(state) && !(state.maintenanceKcal>=1600)) return 'Enter your clinician-confirmed maintenance energy. This adult planner cannot assess fasting below 1,600 kcal/day.'
  if (pregnant(state) && !state.trimester) return 'Select your trimester.'
  if (state.focus.includes('fasting') && !pregnant(state) && !state.fastHours) return 'Choose your fasting duration.'
 }
 if (step===2) return findConflicts(state).filter(c=>!c.warnOnly).map(c=>c.message).join(' ')
 if (step===3) {
  if (windowActive(state) && state.meals.some(m=>state.diets[m].length>1)) return 'Choose one diet for each meal so we can check the whole eating window.'
  if (!state.meals.length) return 'Choose at least one meal.'
  if (state.meals.some(m=>!state.diets[m].length)) return 'Select a diet for each meal or choose Any diet.'
 }
 if (step===4) {
  if (!state.cuisines.length) return 'Select at least one cuisine.'
  if (state.cuisines.includes('Other') && !state.otherFoods.length) return 'Select a favorite ingredient for Other.'
 }
 return ''
}
function profileComplete(state) {
 return (state.schema===1 ? [2,3] : [0,1,2,3,4]).every(step=>!profileProblem(state,step))
}
function summaryRows(p) {
 const labels = (keys,options)=>keys.map(k=>options[k]?.label||options[k]||k).join(', ') || 'None'
 const rows=[]
 if (p.sex) rows.push(['Biological sex',p.sex==='female'?'Female':'Male'])
 if (p.heightCm) {
  const inches=+(p.heightCm/2.54).toFixed(2)
  rows.push(['Height',p.heightUnit==='cm'?+p.heightCm.toFixed(2)+' cm':Math.floor(inches/12)+' ft '+ +(inches%12).toFixed(2)+' in'])
 }
 for (const [label,kg,unit] of [['Current weight',p.weightKg,p.weightUnit],['Target weight',p.targetKg,p.targetUnit]])
  if (kg) rows.push([label,+(unit==='lb'?kg/kgPerPound:kg).toFixed(2)+' '+unit])
 if (bmi(p)) rows.push(['BMI',bmi(p)+(pregnant(p)?' (not used during pregnancy)':'')])
 rows.push(['Meal priority',trackNames[planPolicy(p).track]])
 const focus=p.focus.map(k=>focusOptions[k]+(k==='pregnancy'?' · Trimester '+p.trimester:
  k==='postpartum'?({early:' · Nursing 0–6 months',later:' · Nursing 7–12 months',none:' · Not nursing'})[p.nursing]:
  pregnant(p) && ['fasting','omad'].includes(k)?' (off during pregnancy)':k==='fasting'?' · '+p.fastHours+' hrs':''))
 rows.push(['Health Focus',[...focus,...p.conditions.map(k=>conditions[k].label)].join(', ')||'None'])
 rows.push(['Health Goals',labels(p.goals,{...goals,...planningGoals,...(pregnant(p)?{weightLoss:'Weight loss (off during pregnancy)',weightGain:'Weight gain (prenatal priority)'}:{})})])
 for (const m of p.meals) rows.push([mealChoices[m],labels(p.diets[m],planDiets)])
 if (windowActive(p) && p.maintenanceKcal) {
  const targets=windowTargets(p)
  rows.push(['Maintenance',p.maintenanceKcal+' kcal/day'],['Eating window',targets.kcal+' kcal · at least '+targets.minimum.protein+' g protein'])
 }
 rows.push(['Preferred cuisine',p.cuisines.join(', ')||'All'])
 if (p.cuisines.includes('Other')) rows.push(['Other',p.otherFoods.map(id=>pantryById[id].name).join(', ')])
 if (p.allergies.length) rows.push(['Allergies',labels(p.allergies,allergyGroups)])
 if (p.avoid.length) rows.push(['Avoid',p.avoid.map(id=>pantryById[id].name).join(', ')])
 return rows
}
