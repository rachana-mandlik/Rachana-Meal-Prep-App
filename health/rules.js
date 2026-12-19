// Tag rules for the health recipe database. Recipes never store tags: health/engine.js earns them from
// calculated nutrition and ingredients. Thresholds are app design choices for one serving, not medical
// standards. Review them with a registered dietitian before relying on them.

// Nutrients the rules can use. col is the column in foods.js; null means no verified data yet, so any rule
// using it stays pending and its tag is only provisional. A recipe with an ingredient whose value is null
// (USDA has none) also leaves that nutrient pending. derived nutrients are computed in engine.js.
const healthNutrients = {
 protein:{label:'Protein',unit:'g',col:1}, folate:{label:'Folate',unit:'µg',col:2}, b12:{label:'Vitamin B12',unit:'µg',col:3},
 iron:{label:'Iron',unit:'mg',col:4}, vitC:{label:'Vitamin C',unit:'mg',col:5}, fiber:{label:'Fiber',unit:'g',col:6},
 kcal:{label:'Energy',unit:'kcal',col:7}, carbs:{label:'Carbohydrate',unit:'g',col:8}, satFat:{label:'Saturated fat',unit:'g',col:9},
 magnesium:{label:'Magnesium',unit:'mg',col:10}, b6:{label:'Vitamin B6',unit:'mg',col:11},
 netCarbs:{label:'Net carbs',unit:'g',derived:true}, addedSugar:{label:'Added sugar',unit:'g',derived:true},
 fat:{label:'Total fat',unit:'g',col:12}, calcium:{label:'Calcium',unit:'mg',col:13}, potassium:{label:'Potassium',unit:'mg',col:14},
 sodium:{label:'Sodium',unit:'mg',col:15}, selenium:{label:'Selenium',unit:'µg',col:16}, zinc:{label:'Zinc',unit:'mg',col:17},
 vitA:{label:'Vitamin A',unit:'µg RAE',col:18}
}

// Daily reference amounts for adults 19–50 by sex (NIH Office of Dietary Supplements; Dietary Guidelines
// for Americans 2020–2025). The app asks only sex, so it uses this age band. For the planner's day totals.
const dailyReference = {
 female:{fiber:25,iron:18,folate:400,b12:2.4,b6:1.3,vitC:75,magnesium:310,potassium:2600,calcium:1000,sodiumMax:2300,addedSugarMax:25},
 male:{fiber:38,iron:8,folate:400,b12:2.4,b6:1.3,vitC:90,magnesium:400,potassium:3400,calcium:1000,sodiumMax:2300,addedSugarMax:36}
}

// Ingredient groups by ingredient_id from ingredients.js.
const ingredientGroups = {
 addedSugars:['ing_sugar','ing_honey_mustard','ing_honey'],
 // Wheat flour is left out because its nutrient record is whole-wheat atta.
 refinedStarch:['ing_rice','ing_rice_flour','ing_rawa','ing_penne_pasta','ing_spaghetti','ing_corn_flour','ing_poha','ing_couscous'],
 salt:['ing_salt'],
 salty:['ing_soy_sauce','ing_teriyaki_sauce','ing_schezwan_sauce','ing_chili_sauce','ing_indian_curry_sauce','ing_mexican_sauce','ing_thai_green_sauce','ing_thai_tom_yum','ing_pickled_cucumber','ing_cheese_spread'],
 solubleFiber:['ing_psyllium_husk','ing_oats','ing_chickpeas','ing_lentils','ing_red_lentils','ing_kidney_beans','ing_red_beans','ing_white_beans','ing_white_butter_beans','ing_black_eyed_beans','ing_flax_seeds','ing_chia_seeds','ing_apples','ing_avocado','ing_dalia_bulgur'],
 omega3:['ing_salmon','ing_walnuts','ing_flax_seeds','ing_chia_seeds','ing_canned_sardines','ing_canned_tuna'],
 thyroidNutrients:['ing_cottage_cheese','ing_eggs','ing_canned_tuna','ing_canned_sardines','ing_shrimps_prawns','ing_chicken','ing_greek_yogurt','ing_paneer','ing_sunflower_seeds','ing_pumpkin_seeds'],
 soy:['ing_soy_protein','ing_tofu','ing_soya_chunks','ing_edamame'],
 calciumRich:['ing_cottage_cheese','ing_almond_milk','ing_tofu','ing_greek_yogurt','ing_paneer','ing_cheese_spread','ing_parmesan_flakes','ing_cream'],
 vitaminK:['ing_kale','ing_cabbage','ing_lettuce','ing_spinach','ing_parsley','ing_broccolini','ing_dill','ing_basil','ing_moringa_drumstick'],
 highPotassium:['ing_medjool','ing_dates','ing_potatoes','ing_banana','ing_spinach','ing_avocado','ing_coconut_water','ing_white_beans','ing_white_butter_beans','ing_kidney_beans','ing_beetroot','ing_tomato_paste'],
 vegetables:['ing_methi','ing_ashGourd','ing_lauki','ing_gavar','ing_tindora','ing_turai','ing_suran','ing_okra','ing_amaranth','ing_taro','ing_squash','ing_bok','ing_shiitake','ing_cauliflower','ing_eggplant','ing_cabbage','ing_celery','ing_kale','ing_radish','ing_sweetPotato','ing_lettuce','ing_asparagus','ing_beetroot','ing_bell_peppers','ing_bitter_gourd','ing_broccolini','ing_carrots','ing_cucumber','ing_french_beans','ing_green_peas','ing_moringa_drumstick','ing_mushrooms','ing_onion','ing_spinach','ing_sweet_corn','ing_tomatoes','ing_zucchini','ing_jalapeno','ing_green_chilies'],
 fruit:['ing_medjool','ing_mango','ing_peach','ing_pear','ing_strawberry','ing_raspberry','ing_blackberry','ing_cherry','ing_orange','ing_watermelon','ing_papaya','ing_pomegranate','ing_apricot','ing_plum','ing_dates','ing_apples','ing_avocado','ing_banana','ing_blueberries','ing_kiwi','ing_pineapple','ing_unripe_mango_kairi','ing_lemon','ing_lime'],
 // Seasonings too small to change the tracked nutrients. Counted as zero only up to negligibleMaxG per recipe,
 // and disclosed on the recipe card. Their sodium is not counted, so keep them small.
 negligible:['ing_water','ing_black_pepper','ing_chili_flakes','ing_chili_powder','ing_cloves','ing_curry_powder','ing_turmeric_powder','ing_star_anise','ing_biryani_masala','ing_butter_chicken_masala','ing_tandoori_masala','ing_oregano','ing_rosemary','ing_vinegar']
}
const negligibleMaxG = 6 // per recipe, water excluded

// State of the food each foods.js record describes. A recipe ingredient must be weighed in the same state.
const recordStates = {
 soyProtein:'dry',medjool:'dry',jowar:'dry',bajra:'dry',ragi:'dry',moong:'cooked',toor:'cooked',taro:'cooked',
 salmon:'cooked',brownRice:'cooked',blackBeans:'cooked',noodles:'cooked',psyllium:'dry',
 lentils:'cooked',chickpeas:'cooked',quinoa:'cooked',bulgur:'cooked',buckwheat:'cooked',couscous:'cooked',barley:'cooked',
 peas:'cooked',corn:'cooked',asparagus:'cooked',mushrooms:'cooked',beans:'cooked',butterBeans:'cooked',greenBeans:'cooked',
 beet:'cooked',potato:'cooked',chicken:'cooked',prawns:'cooked',egg:'cooked',
 tuna:'drained',sardines:'drained',chunks:'dry',oats:'dry',besan:'dry',
 rice:'cooked',edamame:'cooked',blackEyed:'cooked',whiteBeans:'cooked',bitterGourd:'cooked',drumstick:'cooked',pasta:'cooked',
 redLentils:'dry',wheatFlour:'dry',semolina:'dry'
}

// Rule shapes, each with a reason shown on the recipe card ({v} = the recipe's value):
//  {n:'fiber', min:8}          nutrient at least this much; a number or {main, breakfast, smoothie}
//  {n:'satFat', max:4}         nutrient at most this much
//  {anyOf:'omega3'}            contains at least one ingredient from the group
//  {group:'salty', maxG:10}    total grams from the group at most this much
//  {group:'vegetables', minG:150}
const conditions = {
 thyroid:{label:'Manage Hypothyroidism', summary:'Provides protein and foods that supply selenium, iodine or zinc, which the thyroid uses.',
  rules:[
   {anyOf:'thyroidNutrients', why:'Includes eggs, fish, dairy, poultry or seeds, which supply selenium, iodine or zinc'},
   {n:'protein', min:{main:25,breakfast:18,smoothie:15}, why:'{v} g protein helps keep you full'},
   {n:'fiber', min:{main:7,breakfast:5,smoothie:5}, why:'{v} g fiber supports regular digestion, which hypothyroidism can slow'},
   {n:'selenium', min:{main:20,breakfast:15,smoothie:10}, why:'{v} µg selenium'}
  ]},
 anemia:{label:'Manage Anemia', summary:'Pairs iron with vitamin C to aid plant iron absorption and provides folate. This filter addresses iron intake. Anemia can have other causes.',
  rules:[
   {n:'iron', min:{main:4,breakfast:3,smoothie:3}, why:'{v} mg iron'},
   {n:'vitC', min:{main:25,breakfast:25,smoothie:30}, why:'{v} mg vitamin C in the same meal helps absorb plant iron'},
   {n:'folate', min:{main:100,breakfast:80,smoothie:60}, why:'{v} µg folate, needed to make red blood cells'}
  ]},
 insulinResistance:{label:'Manage insulin resistance', summary:'High fiber and protein with moderate carbohydrate, so the meal digests steadily.',
  rules:[
   {n:'fiber', min:{main:10,breakfast:8,smoothie:7}, why:'{v} g fiber slows how quickly the carbohydrate is absorbed'},
   {n:'protein', min:{main:25,breakfast:20,smoothie:18}, why:'{v} g protein'},
   {n:'netCarbs', max:{main:45,breakfast:35,smoothie:30}, why:'{v} g net carbs, a moderate amount'},
   {n:'addedSugar', max:0, why:'No added sugar'},
   {group:'refinedStarch', maxG:0, why:'No refined grains'},
   {n:'satFat', max:5, why:'{v} g saturated fat'}
  ]},
 diabetes:{label:'Manage pre-diabetes/diabetes', summary:'Moderate, steady carbohydrate from whole foods, with fiber and protein.',
  rules:[
   {n:'fiber', min:{main:8,breakfast:6,smoothie:6}, why:'{v} g fiber'},
   {n:'protein', min:{main:20,breakfast:15,smoothie:15}, why:'{v} g protein'},
   {n:'netCarbs', max:{main:55,breakfast:40,smoothie:35}, why:'{v} g net carbs, a consistent amount to plan around'},
   {n:'addedSugar', max:0, why:'No added sugar'},
   {group:'refinedStarch', maxG:60, why:'Little or no refined grain'}
  ]},
 bloodPressure:{label:'Manage high blood pressure', summary:'Lower in sodium and saturated fat, rich in vegetables and potassium, in the style of the DASH diet.',
  rules:[
   {n:'sodium', max:{main:600,breakfast:450,smoothie:200}, why:'{v} mg sodium'},
   {n:'potassium', min:{main:700,breakfast:500,smoothie:500}, why:'{v} mg potassium'},
   {n:'satFat', max:4, why:'{v} g saturated fat'},
   {group:'salty', maxG:10, why:'Uses little or no salty sauce'},
   {group:'salt', maxG:1, why:'1 g salt or less'},
   {group:'vegetables', minG:{main:150,breakfast:75,smoothie:0}, why:'Generous vegetables'}
  ]},
 cholesterol:{label:'High cholesterol', summary:'Low in saturated fat with soluble fiber from oats, legumes or seeds.',
  rules:[
   {n:'satFat', max:{main:4,breakfast:3,smoothie:3}, why:'{v} g saturated fat'},
   {anyOf:'solubleFiber', why:'Includes oats, legumes, flax, chia, apple or avocado for soluble fiber'},
   {n:'fiber', min:{main:8,breakfast:6,smoothie:6}, why:'{v} g fiber'}
  ]},
 constipation:{label:'Manage constipation', summary:'High in fiber. Drink water through the day and increase fiber gradually.',
  rules:[
   {n:'fiber', min:{main:10,breakfast:8,smoothie:7}, why:'{v} g fiber'},
   {group:'vegetables', minG:{main:100,breakfast:0,smoothie:0}, why:'Includes vegetables'}
  ]}
}

const goals = {
 weightLoss:{label:'Weight loss', summary:'Filling protein and fiber for moderate energy.',
  rules:[
   {n:'kcal', max:{main:550,breakfast:400,smoothie:350}, why:'{v} kcal'},
   {n:'protein', min:{main:25,breakfast:20,smoothie:20}, why:'{v} g protein'},
   {n:'fiber', min:{main:8,breakfast:6,smoothie:6}, why:'{v} g fiber'}
  ]},
 weightGain:{label:'Weight gain', summary:'More energy and protein in one serving.',
  rules:[
   {n:'kcal', min:{main:600,breakfast:450,smoothie:450}, why:'{v} kcal'},
   {n:'protein', min:{main:25,breakfast:20,smoothie:20}, why:'{v} g protein'}
  ]},
 energy:{label:'Feel energetic', summary:'Iron and B vitamins, which the body uses to release energy from food, with slow-digesting fiber.',
  rules:[
   {n:'iron', min:{main:3,breakfast:2.5,smoothie:2}, why:'{v} mg iron'},
   {n:'b6', min:{main:0.4,breakfast:0.3,smoothie:0.3}, why:'{v} mg vitamin B6'},
   {n:'fiber', min:{main:7,breakfast:6,smoothie:5}, why:'{v} g fiber'},
   {n:'protein', min:{main:20,breakfast:15,smoothie:15}, why:'{v} g protein'}
  ]},
 skin:{label:'Glowing skin', summary:'Vitamin C, which the body needs to make collagen, plus omega-3 fats.',
  rules:[
   {n:'vitC', min:{main:40,breakfast:40,smoothie:50}, why:'{v} mg vitamin C'},
   {anyOf:'omega3', why:'Includes walnuts, flax, chia or oily fish for omega-3 fats'},
   {n:'vitA', min:{main:150,breakfast:150,smoothie:150}, why:'{v} µg vitamin A'}
  ]},
 healthy:{label:'Be healthy', summary:'A balanced plate: vegetables or fruit, fiber, protein and little saturated fat or added sugar.',
  rules:[
   {n:'fiber', min:{main:8,breakfast:6,smoothie:5}, why:'{v} g fiber'},
   {n:'protein', min:{main:20,breakfast:15,smoothie:15}, why:'{v} g protein'},
   {n:'satFat', max:5, why:'{v} g saturated fat'},
   {n:'addedSugar', max:0, why:'No added sugar'},
   {group:'produce', minG:{main:150,breakfast:80,smoothie:100}, why:'Plenty of vegetables or fruit'}
  ]},
 calm:{label:'Calm and relaxed', summary:'Magnesium and vitamin B6, which support normal nerve function, without added sugar.',
  rules:[
   {n:'magnesium', min:{main:100,breakfast:80,smoothie:80}, why:'{v} mg magnesium'},
   {n:'b6', min:{main:0.4,breakfast:0.3,smoothie:0.3}, why:'{v} mg vitamin B6'},
   {n:'addedSugar', max:0, why:'No added sugar'}
  ]}
}

// Diet types, chosen per meal. Each one suggests its own recipes: eggetarian dishes contain eggs, and
// non-vegetarian dishes contain chicken, fish, prawns or eggs.
const dietTypes = {
 vegan:{label:'Vegan', allows:r=>r.all('vegan')},
 vegetarian:{label:'Vegetarian', allows:r=>r.all('vegetarian') && !r.has('ing_eggs')},
 eggetarian:{label:'Eggetarian', allows:r=>r.all('vegetarian') && r.has('ing_eggs')},
 nonVegetarian:{label:'Non-vegetarian', allows:r=>!r.all('vegetarian') || r.has('ing_eggs')}
}
// Diet styles are tags shown on recipes. Each is checked like a goal.
const dietStyles = {
 lowFat:{label:'Low fat', summary:'Little total and saturated fat.', rules:[{n:'fat', max:{main:15,breakfast:12,smoothie:10}, why:'{v} g fat'},{n:'satFat', max:3, why:'{v} g saturated fat'}]},
 highProtein:{label:'High protein', summary:'Protein-forward serving.', rules:[{n:'protein', min:{main:35,breakfast:25,smoothie:25}, why:'{v} g protein'}]},
 glutenFree:{label:'Gluten free', summary:'Every ingredient is tagged gluten free. Check labels for cross-contact, especially oats.', rules:[{allTagged:'gluten_free', why:'All ingredients tagged gluten free'}]},
 lowSodium:{label:'Low sodium', summary:'Lower in sodium.', rules:[{n:'sodium', max:{main:500,breakfast:400,smoothie:150}, why:'{v} mg sodium'}]}
}

// Reference warnings for recipe evaluation. Setup does not collect medications.
const medications = {
 levothyroxine:{label:'Thyroid medicine (levothyroxine)', when:r=>r.any('soy'),
  warning:'If you take levothyroxine, ask your pharmacist about timing. The soy in this dish can affect how much medicine you absorb.'},
 levothyroxineTiming:{label:'Thyroid medicine (levothyroxine)', when:()=>true, planOnly:true,
  warning:'Calcium-rich, high-fiber and soy foods, and iron supplements, can reduce absorption. Take it as prescribed, usually on an empty stomach, and ask about spacing it from meals.'},
 warfarin:{label:'Warfarin', when:r=>r.any('vitaminK'),
  warning:'Contains leafy greens or herbs rich in vitamin K. Keep vitamin K intake consistent from week to week.'},
 potassium:{label:'ACE inhibitor, ARB, potassium-sparing diuretic, or kidney disease', when:r=>r.any('highPotassium'),
  warning:'Contains higher-potassium foods. Ask your clinician whether you need to limit potassium.'},
 glucoseLowering:{label:'Insulin or other glucose-lowering medicine', when:r=>r.value('netCarbs')<20,
  warning:'Very low in carbohydrate. Ask your clinician before cutting carbohydrate, to avoid low blood sugar.'},
 metformin:{label:'Metformin', when:()=>true, planOnly:true,
  warning:'Long-term metformin can lower vitamin B12. Ask whether your B12 should be checked.'}
}

// Choices that conflict in the setup flow.
const conflicts = [
 {all:['weightLoss','weightGain'], message:'Choose either weight loss or weight gain.'}
]

// Maximum storage by recipe kind (FoodSafety.gov cold storage chart: cooked leftovers 3–4 days).
const healthySnack = {
 label:'Balanced snack', summary:'A small serving with produce, fiber and protein and no added sugar.',
 rules:[
  {n:'kcal',max:300,why:'{v} kcal per snack'},
  {n:'fiber',min:3,why:'{v} g fiber'},
  {n:'protein',min:4,why:'{v} g protein'},
  {n:'addedSugar',max:0,why:'No added sugar'},
  {n:'satFat',max:3,why:'{v} g saturated fat'},
  {n:'sodium',max:300,why:'{v} mg sodium'},
  {group:'produce',minG:50,why:'At least 50 g of fruit or vegetables'}
 ]
}
const storageLimits = {snack:{fridgeDays:1,freezeMonths:0},main:{fridgeDays:4,freezeMonths:3}, breakfast:{fridgeDays:4,freezeMonths:3}, smoothie:{fridgeDays:1,freezeMonths:3}}

// Per-snack criteria for the same condition screens. A smaller portion has
// its own nutrient thresholds, while exclusions such as added sugar stay fixed.
const snackThresholds = {
 thyroid:{protein:10,fiber:4,selenium:6},
 anemia:{iron:2,vitC:15,folate:50},
 insulinResistance:{fiber:4,protein:10,netCarbs:18,satFat:3},
 diabetes:{fiber:4,protein:9,netCarbs:20},
 bloodPressure:{sodium:300,potassium:300,satFat:3,vegetables:50},
 cholesterol:{satFat:3,fiber:4},
 constipation:{fiber:4,vegetables:40}
}
const snackConditions=Object.fromEntries(Object.entries(conditions).map(([key,def])=>{
 const limits=snackThresholds[key]
 const rules=def.rules.map(rule=>{
  const limit=limits[rule.n||rule.group]
  if (limit===undefined) return rule
  const field=rule.group?'minG':rule.min===undefined?'max':'min'
  return {...rule,[field]:limit}
 })
 return [key,{...def,rules}]
}))

// Minimum recipes per tag for the library. meals limits which meal types count.
const libraryTargets = [
 {tag:'thyroid', meals:['main'], min:25}, {tag:'anemia', meals:['main'], min:25},
 {tag:'insulinResistance', meals:['main'], min:25}, {tag:'diabetes', meals:['main'], min:25},
 {tag:'bloodPressure', meals:['main'], min:25},
 {meal:'smoothie', min:25}, {tag:'skin', meals:['main','breakfast','smoothie'], min:25}, {meal:'breakfast', min:30}
]
