// Each round reserves physical equipment. A pressure cooker uses a hob, an
// electric steamer does not. No assumed cooking times for unknown batch sizes.
const kitchen = {
 burner:4, pan:4, pot:4, pressure:2, oven:1, fryer:1, microwave:1,
 blender:1, eggs:1, steamer:1, waffle:1, chopper:1, counter:1
}
const equipmentNames = {
 burner:'Burner', pan:'Pan', pot:'Big pot', pressure:'Pressure cooker', oven:'Oven',
 fryer:'Air fryer', microwave:'Microwave', blender:'Blender', eggs:'Egg boiler',
 steamer:'Steamer', waffle:'Waffle maker', chopper:'Chopper', counter:'Counter'
}
function cookingRounds(tasks) {
 const pending = tasks.slice().sort((a,b) => b.priority - a.priority)
 const rounds = [], done = new Set()
 while (pending.length) {
  const used = {}, round = []
  for (const task of pending) {
   if (task.after.some(key => !done.has(key)) || task.tools.some(k => (used[k] || 0) >= kitchen[k])) continue
   const stations = task.tools.map(k => {
    used[k] = (used[k] || 0) + 1
    return equipmentNames[k] + (kitchen[k] > 1 ? ' ' + used[k] : '')
   })
   round.push({...task,stations})
  }
  if (!round.length) throw Error('Unresolved cooking dependency')
  for (const task of round) {
   done.add(task.key)
   pending.splice(pending.findIndex(t => t.key === task.key),1)
  }
  rounds.push(round)
 }
 return rounds
}

// Only consolidate components that the recipe expects to be cooked on entry.
// In particular, keep raw chicken marinades and eggs cooked in a dish separate.
function batchComponent(i, r) {
 if (i.state !== 'cooked') return
 const food = pantryFoods[i.id]
 if (food === 'chicken') {
  if (r.steps.some(s => /raw chicken/i.test(s))) return
  return [['fryer'], 'Air-fry chicken in uncrowded batches following the appliance guide. Check the thickest part reaches 74 °C, then weigh and divide.',90]
 }
 if (food === 'egg') {
  if (!/hard-boiled|boil the eggs?/i.test(i.measure+' '+r.steps.join(' '))) return
  return [['eggs'],'Hard-boil in batches to fit the egg boiler. Cool and peel. Skip the boiling step in each recipe.',65]
 }
 if (food === 'prawns' || food === 'salmon') return
 if (['blackBeans','beans','chickpeas','blackEyed','whiteBeans','butterBeans','lentils','moong','toor'].includes(food))
  return [['burner','pressure'],'Cook separately following the pressure cooker guide for this pulse, including soaking, fill limits and release. Skip if using fully cooked beans or lentils.',95]
 if (['peas','greenBeans','corn','edamame','asparagus','drumstick','bitterGourd'].includes(food))
  return [['steamer'],'Steam until cooked through, following the pack instructions. Drain and weigh.',70]
 if (food === 'mushrooms') return [['burner','pan'],'Dry-sauté sliced mushrooms until cooked. Weigh before finishing in each dish.',60]
 if (food==='taro') return [['burner','pot'],'Peel with gloves and boil until cooked through and soft. Discard the water. Never eat raw taro.',85]
 if (['potato','beet'].includes(food)) return [['burner','pot'],'Boil until tender. Keep whole for stuffed potatoes or wedges. Drain and weigh.',85]
 return [['burner','pot'],'Cook in a separate pot according to the package. Drain as needed, then weigh.',food==='pasta'?50:75]
}
function recipeTools(r) {
 const method = r.steps.join(' ')
 const tools = []
 if (/\b(bake|oven|roast)\b/i.test(method)) tools.push('oven')
 if (/\bwaffle maker\b/i.test(method)) tools.push('waffle')
 if (/\b(blend|blender|pulse)\b/i.test(method)) tools.push('blender')
 if (r.time.cook && (!tools.includes('oven') || ['h002','h011','h016','h044'].includes(r.id) || /\b(pan|pot|skillet|simmer|saucepan|steam|sauté|boil|cook dry soya)\b/i.test(method))) {
  tools.push('burner',/\b(pot|saucepan|simmer|soup|broth)\b/i.test(method)?'pot':'pan')
 }
 return tools.length ? tools : ['counter']
}
function sessionSteps(all, session) {
 const batches = new Map(), later = [], produce = new Set(), tasks = [], bases = new Map()
 for (const d of session.days) for (const week of all) for (const meal of week[d]) {
  const r = recipeById[meal.id]
  if (r.meal === 'smoothie') continue
  const advice = storageAdvice(r,d)
  const day = weekDays[d]
  if (advice === 'Cook fresh that day' || advice === 'Make fresh' || /overnight/i.test(r.steps.join(' '))) {
   later.push({day,r,action:/overnight/i.test(r.steps.join(' '))?'Mix the evening before':'Make fresh'})
   continue
  }
  if (!batches.has(r.id)) batches.set(r.id,{r,days:[],freeze:[]})
  const batch = batches.get(r.id)
  batch.days.push(day)
  if (advice.startsWith('Freeze')) batch.freeze.push(day)
 }
 const advance = []
 for (const {r,days,freeze} of batches.values()) {
  const after = [], n = days.length
  for (const i of r.ingredients) {
   const p = pantryById[i.id]
   if (p.grocery_aisle === 'Produce' && i.id !== 'ing_coconut_water') produce.add(p.name)
   const job = batchComponent(i,r)
   if (!job) continue
   const [tools,text,priority] = job
   if (!bases.has(i.id)) bases.set(i.id,{key:i.id,tools,text,priority,after:[],g:0,portions:[]})
   const base = bases.get(i.id)
   base.g += i.g*n
   base.portions.push({title:r.title,g:i.g*n})
   after.push(i.id)
  }
  const method = r.steps.join(' ')
  if (/marinate|soak the (dry )?red lentils/i.test(method)) advance.push({r,n})
  const tools = recipeTools(r)
  const temp = method.match(/1[89]0\s*°C|2[0-5]0\s*°C/)?.[0]
  const vegetarian = evaluated(r).diets.includes('vegetarian')
  tasks.push({key:r.id,r,n,days,freeze,tools,after,temp,
   priority:(tools.includes('oven')?80:0)+(vegetarian?30:0)+r.time.cook})
 }
 for (const base of bases.values()) {
  base.title = pantryById[base.key].name + ' · ' + (base.key==='ing_eggs'?count(base.g/50,'egg'):base.g+' g cooked')
  if (cookedPerDry[base.key] || base.key==='ing_chicken') base.amount = shoppingAmount(base.key,base.g)
 }
 return {produce:[...produce].sort(),advance,later,rounds:cookingRounds([...bases.values(),...tasks])}
}
