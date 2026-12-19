// Only keys with nutrition records in pantryFoods can occur in a planned dish.
// Match each cuisine separately, by weight of the non-staple ingredients.
const cuisineFoods = {
 American:'cheddar potato onion garlic tomato paste egg chicken wheatFlour corn popcorn pepper celery carrot lettuce mushrooms apple bread',
 Asian:'scallion bok shiitake rice brownRice soy garlic ginger sesame tofu cabbage carrot noodles chicken mushrooms broccoli pepper egg honey lime',
 Caribbean:'plantain thyme okra cilantro scallion rice brownRice beans blackBeans coconut greenChili jalapeno garlic onion lime sweetPotato chicken tomato paste pepper mango ginger',
 Chinese:'scallion bok shiitake rice brownRice soy garlic ginger cabbage tofu noodles egg mushrooms chicken carrot broccoli sesame',
 European:'cheddar ricotta mozzarella potato onion garlic carrot celery wheatFlour egg cabbage mushrooms parmesan chicken tomato paste bread pepper apple peas',
 French:'thyme mustard cheddar garlic onion carrot celery mushrooms wheatFlour egg parmesan potato tomato paste greenBeans parsley chicken bread',
 Indian:'jowar bajra ragi methi ashGourd lauki gavar tindora turai suran curryLeaf moong toor okra amaranth taro squash plantain cilantro cabbage pepper carrot drumstick greenBeans bitterGourd radish beet rice brownRice lentils redLentils chickpeas besan onion tomato paste garlic ginger yogurt potato spinach cauliflower wheatFlour greenChili peas eggplant lemon lime ghee',
 Italian:'ricotta mozzarella tomato paste garlic onion pasta rice brownRice basil parmesan pepper eggplant zucchini mushrooms spinach lemon whiteBeans bread',
 Japanese:'miso scallion radish shiitake rice brownRice soy tofu ginger egg cabbage mushrooms edamame noodles sesame sweetPotato cucumber chicken',
 Korean:'scallion shiitake rice brownRice soy garlic ginger tofu cabbage mushrooms zucchini carrot spinach egg sesame noodles',
 Mediterranean:'feta olives chickpeas besan lentils redLentils tomato paste cucumber eggplant zucchini garlic onion lemon yogurt parsley mint basil dill pepper spinach pita bread almonds',
 Mexican:'cheddar cilantro corn popcorn tortilla blackBeans rice brownRice tomato paste onion garlic lime avocado jalapeno greenChili chicken pepper zucchini sweetPotato radish',
 'Middle Eastern':'tahini feta chickpeas besan lentils redLentils rice brownRice bulgur couscous tomato paste cucumber eggplant yogurt lemon garlic parsley mint onion pepper dates walnuts pita zucchini',
 'North African':'olives cilantro couscous chickpeas lentils redLentils tomato paste onion garlic carrot lemon dates apricot parsley chicken sweetPotato eggplant zucchini pepper almonds pita',
 Other:'',
 Spanish:'olives rice brownRice tomato paste garlic onion pepper potato chickpeas lemon parsley egg prawns salmon tuna sardines chicken eggplant zucchini greenBeans almonds bread',
 Thai:'cilantro rice brownRice coconut lime ginger garlic greenChili basil noodles tofu chicken prawns pepper eggplant peanuts',
 Turkish:'feta tomato paste eggplant zucchini pepper onion garlic yogurt bulgur lentils redLentils lemon parsley mint rice brownRice chickpeas cucumber pita walnuts pomegranate spinach chicken',
 'West African':'plantain okra cilantro thyme rice brownRice sweetPotato tomato paste onion garlic ginger greenChili peanuts spinach blackEyed pepper eggplant cabbage lime chicken tuna salmon sardines'
}
const cuisineSets = Object.fromEntries(Object.entries(cuisineFoods).map(([k,v])=>[k,new Set(v.split(' '))]))
const staples = new Set(['salt','oliveOil','ghee','cumin','paprika','cinnamon','cardamom','milk','milkLow'])
// Match drinks against fruit and herb pairings instead of savory cooking bases.
// A kitchen blend still needs a majority match and the selected style.
const smoothieFoods = {
 American:'blueberries strawberry raspberry banana apple cherry peach oats peanutButter kale',
 Asian:'kiwi mango pineapple cucumber lime ginger banana peach',
 Caribbean:'mango banana pineapple coconutWater lime avocado ginger',
 Chinese:'peach kiwi strawberry ginger cucumber mango apple',
 European:'blueberries raspberry strawberry apple cherry oats beet peach',
 French:'raspberry strawberry peach blueberries cherry basil lemon',
 Indian:'mango banana pineapple ginger mint spinach lime',
 Italian:'peach cherry strawberry basil lemon kiwi cocoa spinach',
 Japanese:'strawberry banana peach kiwi cucumber ginger blueberries',
 Korean:'strawberry peach banana kiwi mango ginger spinach',
 Mediterranean:'peach strawberry raspberry cucumber lemon mint spinach',
 Mexican:'pineapple mango avocado banana strawberry lime cocoa',
 'Middle Eastern':'banana peach raspberry cucumber lemon mint medjool',
 'North African':'peach strawberry banana avocado mint lemon medjool',
 Spanish:'peach strawberry cherry raspberry lemon almondButter',
 Thai:'pineapple mango banana coconutWater basil lime ginger',
 Turkish:'cherry peach strawberry raspberry cucumber mint lemon',
 'West African':'mango pineapple banana ginger lime spinach peanutButter'
}
const smoothieSets = Object.fromEntries(Object.entries(smoothieFoods).map(([name,keys])=>
 [name,new Set((keys+' yogurt').split(' '))]))
function cuisinePantry(r,name) {
 return r.meal==='smoothie' ? smoothieSets[name] : cuisineSets[name]
}
function cuisineMatch(r,p) {
 if (!p.cuisines.length) return null
 const items = r.ingredients.filter(i=>!ingredientGroups.negligible.includes(i.id) && !staples.has(nutrientLinks[i.id]))
 const grams = list=>list.reduce((sum,i)=>sum+i.g,0)
 const total = grams(items)
 let best = null
 for (const name of p.cuisines) {
  if (r.bank && name!=='Other' && name!==r.style) continue
  const match = items.filter(i=>name==='Other' ? p.otherFoods.includes(i.id) : cuisinePantry(r,name).has(nutrientLinks[i.id]))
  const share = grams(match)/total
  if (!(name==='Other' ? match.length : share>.5)) continue
  const style = name!=='Other' && (r.style||'').includes(name)
  const score = (style ? 6 : 0) + share*4
  if (!best || score>best.score) best = {name,score,share,match}
 }
 return best
}
const focusOptions = {pregnancy:'Pregnancy',postpartum:'Postpartum & Breastfeeding',menopause:'Menopause',fasting:'Intermittent Fasting',omad:'One Meal a Day (OMAD)'}
const planningGoals = {weightLoss:'Weight loss',weightGain:'Weight gain',bloating:'Reduce bloating',gut:'Maintain gut health',skinHair:'Skin and hair health',bone:'Bone health',protein:'Increase protein intake',wellbeing:'Manage mental health and wellbeing'}
const prenatalNotice = '⚠️ Health Notice: Weight loss diets, intermittent fasting, and one-meal-a-day plans are not recommended during pregnancy. Please consult your healthcare provider. Your meal recommendations will prioritize safe, nourishing prenatal meals instead.'
const prenatalPrep = 'Use pasteurized dairy and juices. Wash produce well. Cook eggs until firm and poultry and reheated leftovers to 74 °C. Refrigerate promptly. Follow your prenatal care team’s advice.'
const pregnant = p=>p.focus.includes('pregnancy')
function weightDirection(p) {
 const change = p.targetKg - p.weightKg
 if (!p.weightKg || !p.targetKg || Math.abs(change)<.001) return 'balanced'
 return change<0 ? 'weightLoss' : 'weightGain'
}
function prenatalConflict(p) {
 return pregnant(p) && (weightDirection(p)==='weightLoss' || p.goals.includes('weightLoss') || p.focus.includes('fasting') || p.focus.includes('omad'))
}
function bmi(p) {
 return p.heightCm && p.weightKg ? (p.weightKg / (p.heightCm/100)**2).toFixed(1) : ''
}
// A single policy for setup, saved profiles, ranking, swaps and the plan UI.
function planPolicy(p) {
 const prenatal = pregnant(p)
 const nursing = p.focus.includes('postpartum') && p.nursing!=='none'
 const selected = p.goals.find(k=>k==='weightLoss'||k==='weightGain')
 const track = prenatal ? 'prenatal' : selected || weightDirection(p)
 const fasting = !prenatal && p.focus.includes('fasting')
 const omad = !prenatal && p.focus.includes('omad')
 return {prenatal,nursing,track,fastHours:fasting?p.fastHours:0,omad,
  goals:p.goals.filter(k=>!['weightLoss','weightGain'].includes(k))}
}
const trackNames = {balanced:'Balanced maintenance',weightLoss:'Weight loss',weightGain:'Weight gain',prenatal:'Prenatal nourishment'}
// Daily adult reference values, not intake limits. Energy needs an individual
// baseline. Micronutrient references vary by life stage, not by weight.
function nutritionReference(p) {
 const {prenatal,nursing} = planPolicy(p)
 const ref = {...dailyReference[p.sex || 'female']}
 const increment = prenatal ? [0,0,340,450][p.trimester] : nursing ? (p.nursing==='later'?400:330) : 0
 if (prenatal) Object.assign(ref,{iron:27,folate:600,fiber:28,vitC:85,b12:2.6})
 else if (nursing) Object.assign(ref,{iron:9,folate:500,fiber:29,vitC:120,b12:2.8})
 // The DRI protein adjustment applies in the second half of pregnancy.
 // Trimester 2 spans both halves, so display both reference values.
 const adult = p.weightKg ? Math.round(p.weightKg*.8) : p.sex==='male' && !prenatal ? 56 : 46
 ref.protein = adult
 if (prenatal && p.trimester>1) {
  ref.protein = p.weightKg ? Math.round(p.weightKg*1.1) : 71
  if (p.trimester===2) ref.earlyProtein=adult
 } else if (!prenatal && nursing) ref.protein=p.weightKg?Math.round(p.weightKg*1.3):71
 if (p.baseKcal && (prenatal || p.focus.includes('postpartum'))) ref.kcal = p.baseKcal + increment
 return {...ref,increment}
}
function proteinReference(ref) {
 return ref.earlyProtein ? ref.earlyProtein+'–'+ref.protein : ref.protein
}
function nutritionSources(p) {
 if (!pregnant(p) && !p.focus.includes('postpartum')) return ''
 const url=pregnant(p)?'https://www.cdc.gov/maternal-infant-health/pregnancy-weight/index.html':
 'https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/maternal-diet.html'
 return `<p><small>References · <a href="${url}" rel="noopener noreferrer" target="_blank">CDC energy guidance</a> · <a href="https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-macronutrients.html" rel="noopener noreferrer" target="_blank">Dietary Reference Intakes</a></small></p>`
}
function firstMealTime(p) { return p.firstMeal || (p.focus.includes('omad')?'18:00':'08:00') }
// Distribute meal reminders within the chosen window. One sitting means all
// requested items are courses of the same meal. No automatic portion cuts.
function servingTime(p,slot) {
 const {omad,fastHours} = planPolicy(p)
 if (!omad && !fastHours) return ''
 if (omad) return firstMealTime(p)
 const order=['breakfast','smoothie','lunch','snack','soup','dinner'].filter(m=>p.meals.includes(m))
 const [hour,minute]=firstMealTime(p).split(':').map(Number)
 const windowMinutes=(24-fastHours)*60
 const offset=order.length<2?0:Math.round((windowMinutes-30)*order.indexOf(slot)/(order.length-1))
 const time=(hour*60+minute+offset)%1440
 return [Math.floor(time/60),time%60].map(n=>String(n).padStart(2,'0')).join(':')
}
function scheduleText(p) {
 const {omad,fastHours} = planPolicy(p)
 if (!omad && !fastHours) return ''
 return [omad?`One sitting at ${firstMealTime(p)}. Your selected dishes are courses. A single recipe may not meet a full day’s needs.`:'',
  fastHours?`Suggested ${24-fastHours}-hour eating window from ${firstMealTime(p)} (${fastHours} hrs fasting).`:'',
  'Discuss fasting with your clinician, especially when nursing or taking medication.'].filter(Boolean).join(' ')
}
function focusText(p) {
 const ref=nutritionReference(p)
 const lines=[]
 if (pregnant(p) || p.focus.includes('postpartum')) {
  if (pregnant(p)) lines.push(prenatalPrep)
  const energy=ref.kcal ? 'About '+ref.kcal+' kcal/day including the adjustment.' :
   ref.increment ? 'Typical extra energy above pre-pregnancy needs is about '+ref.increment+' kcal/day.' :
   pregnant(p) ? 'Usually no extra energy is needed in the first trimester.' : ''
  lines.push(energy,'Adult daily references · '+[proteinReference(ref)+' g protein',ref.iron+' mg iron',ref.folate+' µg folate',ref.calcium+' mg calcium'].filter(Boolean).join(' · ')+'.',
   ref.earlyProtein?'The two protein figures apply before and after the midpoint of pregnancy.':'',
   'Needs vary with activity, recovery and feeding. Confirm your needs with your clinician.')
 }
 if (p.focus.includes('menopause')) lines.push('Prioritize calcium, magnesium and fiber, with soy, seeds or unsaturated fats where available.')
 if (p.conditions.includes('anemia')) lines.push('The anemia filter pairs iron with vitamin C and checks folate. Ask your clinician about the cause of anemia and any treatment you need.')
 if (p.goals.includes('bloating')) lines.push('Bloating triggers vary. Add your own triggers to foods to avoid.')
 const targets=windowTargets(p)
 if (targets) {
  lines.push('We check the combined courses against your daily energy, protein, fat, carbohydrate, fiber and micronutrient targets.')
  if (targets.deficit) lines.push('Weight loss uses an estimated '+targets.deficit+' kcal reduction from maintenance. Confirm this target with your clinician.')
  else if (planPolicy(p).track==='weightLoss') lines.push('No energy reduction applied. Discuss an appropriate target with your clinician.')
 }
 if (p.focus.includes('postpartum')) lines.push('Include fluids with each meal. No single food reliably increases milk production.')
 return [...lines,scheduleText(p)].filter(Boolean)
}

// Serving-level screening criteria for this planner, not clinical thresholds.
// Missing data never qualifies a dish for a required threshold.
const portionRules = {
 main:      {protein:25,fat:15,carbs:45,gain:450,healthyFat:5,fiber:7,calcium:150,magnesium:90,vitC:20},
 breakfast: {protein:20,fat:12,carbs:35,gain:360,healthyFat:5,fiber:5,calcium:150,magnesium:70,vitC:15},
 smoothie:  {protein:17,fat:10,carbs:30,gain:290,healthyFat:4,fiber:5,calcium:120,magnesium:50,vitC:15},
 snack:     {protein:9,fat:8,carbs:18,gain:180,healthyFat:3,fiber:3,calcium:75,magnesium:35,vitC:8}
}
const fatFoods = new Set('oliveOil avocado salmon sardines walnuts peanuts almonds peanutButter almondButter flax sesame pumpkin chia sunflower tofu edamame'.split(' '))
const commonTriggers = new Set('onion garlic cabbage cauliflower beans blackBeans whiteBeans butterBeans chickpeas redLentils lentils moong toor apple pear'.split(' '))
function prenatalSuitable(r) {
 // Conservative menu for a repeating rotation. Avoid counting fish portions
 // across multiple diet tracks, and exclude dishes needing special handling.
 return !r.ingredients.some(i=>['tuna','salmon','sardines','prawns','bitterGourd','drumstick','soyProtein'].includes(pantryFoods[i.id]))
  && !/unpasteuri[sz]ed|raw eggs?|runny|soft.boiled|poached egg|sprouts|alcohol|\bwine\b/i.test([r.title,...r.steps].join(' '))
}
function recipeMatch(r,p,e) {
 const cuisine = cuisineMatch(r,p)
 if (p.cuisines.length && !cuisine) return null
 // Only earned tags qualify. Incomplete nutrient data cannot satisfy a focus.
 if (p.conditions?.some(key=>e.tags[key]?.status!=='earned')) return null
 const {track,prenatal,goals:requested,nursing} = planPolicy(p)
 const v = e.nutrition.value, t = portionRules[r.meal]
 const food = i=>nutrientLinks[i.id]
 const fats = r.ingredients.filter(i=>fatFoods.has(food(i)))
 const reasons = []
 if (p.conditions?.includes('thyroid')) reasons.push(v.selenium+' µg selenium for normal thyroid function')
 if (p.conditions?.includes('anemia')) reasons.push(v.iron+' mg iron with '+v.vitC+' mg vitamin C for plant iron absorption')
 if (p.conditions?.includes('insulinResistance')) reasons.push(v.fiber+' g fiber with '+v.netCarbs+' g net carbs and no added sugar')
 let score = cuisine?.score || 0
 if (windowActive(p)) {
  if (!windowCourse(r,v)) return null
  reasons.push('Protein, unsaturated fat and slow-digesting carbohydrates for the eating window')
  score+=Math.min(3,v.fiber/5+v.protein/35)
 }
 if (track==='weightLoss') {
  if (!(v.protein>=t.protein && v.netCarbs<=t.carbs && v.fat<=t.fat && v.satFat<=3)) return null
  score += v.protein/t.protein - v.netCarbs/t.carbs - v.fat/t.fat
  reasons.push(`Lean protein focus · ${v.protein} g protein, ${v.fat} g fat and ${v.netCarbs} g net carbs`)
 }
 if (track==='weightGain') {
  if (!(v.protein>=t.protein && v.kcal>=t.gain && fats.length && v.fat-v.satFat>=t.healthyFat)) return null
  score += v.kcal/t.gain + v.protein/t.protein
  reasons.push(`Unsaturated fats from ${pantryById[fats[0].id].name.toLowerCase()} and ${v.protein} g protein per serving`)
 }
 if (prenatal || p.focus.includes('postpartum')) {
  if (prenatal && (!prenatalSuitable(r) || !p.trimester)) return null
  if (nursing && r.ingredients.some(i=>food(i)==='tuna')) return null
  if (e.tags.healthy?.status!=='earned') return null
  if (!prenatal && r.bank && !recoveryCourse(r,v)) return null
  const ref = nutritionReference(p)
  const nutrient = prenatal ? ['','folate','iron','calcium'][p.trimester] : 'calcium'
  const min = r.meal==='snack' ? .025 : .05
  if (![v.iron,v.folate,v.calcium].every(Number.isFinite)) return null
  if (!(v[nutrient]>=ref[nutrient]*min && v.protein>=t.protein*.7)) return null
  if (prenatal && r.bank && (v.folate<90 || v.iron<2 || v.calcium<100 || v.sodium>650 || r.ingredients.some(i=>['ing_chili_flakes','ing_jalapeno','ing_green_chilies'].includes(i.id)))) return null
  const protein = ref.protein || 50
  score += 6*Math.min(1,v[nutrient]/ref[nutrient]) + 6*Math.min(.5,v.protein/protein)
    + Math.min(1,v.iron/ref.iron) + Math.min(1,v.folate/ref.folate) + Math.min(1,v.calcium/ref.calcium)
    + (ref.kcal ? 3*Math.min(.4,v.kcal/ref.kcal) : 0)
  const benefit = prenatal ? ['','for neural tube development','for red blood cells','for developing bones'][p.trimester] : 'for bone health during recovery'
  reasons.push(`${prenatal?'Trimester '+p.trimester:'Recovery'} · ${v[nutrient]} ${healthNutrients[nutrient].unit} ${nutrient} ${benefit} and ${v.protein} g protein`)
 }
 if (p.focus.includes('menopause')) {
  if (!(v.calcium>=t.calcium*.7 && v.magnesium>=t.magnesium && v.fiber>=t.fiber)) return null
  if (r.bank && !plantFat(r)) return null
  score += (gramsIn(r,'soy') || gramsIn(r,'omega3') ? 3 : 0) + (fats.length?1:0) + v.calcium/t.calcium
  reasons.push(`Menopause · ${v.calcium} mg calcium, ${v.magnesium} mg magnesium and ${v.fiber} g fiber`)
 }
 for (const goal of requested) {
  switch (goal) {
   case 'bloating':
    if (r.ingredients.some(i=>commonTriggers.has(food(i)))) return null
    reasons.push('Omits onion, garlic and cauliflower. Bloating triggers vary.')
    break
   case 'gut':
    if (!(v.fiber>=t.fiber)) return null
    reasons.push(v.fiber+' g fiber for regular digestion')
    break
   case 'skinHair':
    if (!(v.vitC>=t.vitC && v.protein>=t.protein*.75)) return null
    reasons.push(v.vitC+' mg vitamin C for collagen and protein for hair structure')
    break
   case 'bone':
    if (!(v.calcium>=t.calcium)) return null
    reasons.push(v.calcium+' mg calcium for bones')
    break
   case 'protein':
    if (!(v.protein>=t.protein)) return null
    score+=v.protein/t.protein
    reasons.push(v.protein+' g protein for muscle maintenance')
    break
   case 'wellbeing':
    if (!(v.magnesium>=t.magnesium && v.b6>=(r.meal==='snack'?.1:.25))) return null
    reasons.push('Magnesium and vitamin B6 support normal nerve function')
    break
  }
 }
 return {cuisine,reasons,score}
}
