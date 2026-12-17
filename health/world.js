// One serving per recipe. These are our adaptations, with a link to the dish
// that inspired each one. Weights and nutrition refer to the version here.
(() => {
 const byFood = Object.fromEntries(Object.entries(pantryFoods).map(([id,key])=>[key,id]))
 Object.assign(byFood,{water:'ing_water',turmeric:'ing_turmeric_powder',chili:'ing_chili_powder',
  oregano:'ing_oregano',curry:'ing_curry_powder',rosemary:'ing_rosemary'})
 // Approximate kitchen equivalents for weighed portions, not shopping conversions.
 const cup = {yogurt:245,edamame:155,peas:160,blackBeans:172,whiteBeans:179,beans:177,blackEyed:170,
  chickpeas:164,lentils:198,redLentils:192,quinoa:185,bulgur:182,brownRice:195,oats:80,besan:92,
  corn:165,blueberries:148,strawberry:152,raspberry:123,blackberry:144,mango:165,peach:154,
  watermelon:152,cherry:154,pineapple:165,spinach:30,kale:25,cabbage:90,lettuce:47,popcorn:8}
 const tsp = {flax:2.4,chia:4,oliveOil:4.5,paprika:2.3,cumin:2.1,cardamom:2,cinnamon:2.6,
  chili:2.7,curry:2,turmeric:3,oregano:1,rosemary:1,cocoa:1.8,sesame:3,soy:5,ginger:2}
 const approx = n => Math.max(.25,Math.round(n*4)/4)
 function measure(key,g) {
  if (key==='egg') return g===50 ? '1 hard-boiled egg' : g/50+' hard-boiled eggs'
  if (key==='garlic') return 'about '+approx(g/3)+' cloves'
  if (['lemon','lime'].includes(key)) return 'about '+approx(g/5)+' tsp juice'
  if (['water','coconutWater','coconut'].includes(key)) return 'about '+g+' ml'
  if (cup[key]) return 'about '+approx(g/cup[key])+(approx(g/cup[key])>1?' cups':' cup')
  if (tsp[key]) return 'about '+approx(g/tsp[key])+' tsp'
  return 'about '+(g/28.35).toFixed(1)+' oz'
 }
 function ingredient(token) {
  const [,key,amount] = token.match(/^([a-zA-Z]+)(\d+)$/)
  const id = byFood[key], g = Number(amount)
  return {id,g,state:recordStates[key] || 'raw',measure:measure(key,g)}
 }
 function smoothieSteps(ingredients) {
  const has = key=>ingredients.some(i=>i.id===byFood[key])
  const base = has('tofu')?'ready-to-eat tofu':has('yogurt')?'plain Greek yogurt':'ground pumpkin seeds'
  const liquid = has('coconutWater')?'coconut water':has('oats')?'remaining water':'water'
  return [
   'Wash and chop the produce, removing any cores, stones and inedible peel.'+
    (has('oats')?' Soak the oats in half of the measured liquid for 10 minutes.':'')+
    (has('flax')?' Grind the flax finely.':'')+
    (has('pumpkin')?' Grind the pumpkin seeds finely.':'')+
    (has('carrot')?' Grate the carrot.':''),
   'Blend the '+base+' with the '+liquid+' until smooth. Add the remaining ingredients and blend on high for 45–60 seconds.'+
    (has('chia')?' Let the chia hydrate for 10 minutes, then blend again.':'')+' Serve chilled.'
  ]
 }
 function add(id,collection,style,title,source,weights,cook=0,...method) {
  const meal = collection==='takeaway' ? 'main' : collection
  const ingredients = weights.split(' ').map(ingredient)
  const smoothie = meal==='smoothie'
  const batch = meal==='main' && cook>0 && !ingredients.some(i=>['brownRice','lettuce','pita','tortilla','cucumber','avocado','salmon','prawns'].includes(pantryFoods[i.id]))
  healthRecipes.push({id,title,meal,style,source,collection,inspiration:source,targets:['healthy'],
   ingredients,steps:smoothie?smoothieSteps(ingredients):method,
   time:{prep:smoothie?5:meal==='snack'?7:10,cook},
   storage:batch ? {fridgeDays:3,freezeMonths:0,reheat:'Chill within two hours. Reheat once to 74 °C, stirring to heat evenly.',addFresh:'Keep cold garnishes separate.'}
    : {fridgeDays:0,freezeMonths:0,reheat:'Prepare for serving. Follow any chilling or freezing step in the method.',addFresh:''},
   note:'Use plain, unsweetened products. Prep times exclude cooking ingredients marked cooked and any resting or chilling.'+
    (ingredients.some(i=>i.id==='ing_salmon')?' Use fully cooked salmon, flaked and checked for bones.':'')+
    (ingredients.some(i=>i.id==='ing_tofu')?' Use ready-to-eat tofu or cook according to the pack first.':'')+
    (cook && ingredients.some(i=>['chicken','prawns','salmon'].includes(pantryFoods[i.id]))?' When reheating cooked meat or seafood, check the centre reaches 74 °C.':'')})
 }

 // smoothie
 add("h200", "smoothie", "Indian", "Cardamom mango lassi",
  "https://www.bbcgoodfood.com/recipes/mango-lassi",
  "mango180 yogurt180 flax12 cardamom1 water80")
 add("h201", "smoothie", "American", "Strawberry avocado cream",
  "https://www.bbcgoodfood.com/recipes/avocado-strawberry-smoothie",
  "strawberry170 avocado45 yogurt160 lime10 water90")
 add("h202", "smoothie", "Mediterranean", "Orange carrot ginger crush",
  "https://www.bbcgoodfood.com/recipes/carrot-and-orange-smoothie",
  "orange150 carrot80 yogurt160 ginger4 flax10 water130")
 add("h203", "smoothie", "American", "Cherry cocoa shake",
  "https://www.bbcgoodfood.com/recipes/cherry-smoothie",
  "cherry160 cocoa8 banana50 yogurt170 water90")
 add("h204", "smoothie", "British", "Blackberry oat frost",
  "https://www.bbcgoodfood.com/recipes/frozen-blackberry-smoothie",
  "blackberry140 oats25 yogurt170 cinnamon1 water110")
 add("h205", "smoothie", "American", "Kale, pear & lime smoothie",
  "https://www.bbcgoodfood.com/recipes/kale-smoothie",
  "kale40 pear150 pumpkin35 flax15 lime15 banana50 water150")
 add("h206", "smoothie", "French", "Peach Melba smoothie",
  "https://www.bbcgoodfood.com/recipes/peach-melba-smoothie",
  "peach140 raspberry80 yogurt170 almonds12 water80")
 add("h207", "smoothie", "British", "Raspberry apple breakfast shake",
  "https://www.bbcgoodfood.com/recipes/raspberry-and-apple-smoothie",
  "raspberry100 apple120 oats25 tofu80 water140")
 add("h208", "smoothie", "American", "Strawberry almond banana shake",
  "https://www.bbcgoodfood.com/recipes/strawberry-banana-almond-smoothie",
  "strawberry120 banana90 almonds28 yogurt150 oats30 water140")
 add("h209", "smoothie", "Mediterranean", "Watermelon lime & mint cooler",
  "https://www.bbcgoodfood.com/recipes/watermelon-smoothie",
  "watermelon200 raspberry80 mint4 yogurt160 lime10 water40")
 add("h210", "smoothie", "Indian", "Mango peach ginger shake",
  "https://www.skinnytaste.com/mango-peach-smoothie/",
  "mango100 peach120 ginger4 tofu100 flax10 water120")
 add("h211", "smoothie", "American", "Blueberry kale smoothie",
  "https://www.skinnytaste.com/blueberry-kale-smoothie/",
  "blueberries120 kale50 banana70 tofu90 water140")
 add("h212", "smoothie", "American", "Green apple cucumber shake",
  "https://www.skinnytaste.com/green-apple-lemon-cucumber-ginger-smoothie/",
  "apple130 cucumber100 lemon15 ginger4 spinach45 yogurt170 flax10 water70")
 add("h213", "smoothie", "American", "Peanut & raspberry jam shake",
  "https://www.skinnytaste.com/peanut-butter-jelly-smoothie/",
  "peanuts28 raspberry110 banana90 yogurt150 oats35 water120")
 add("h214", "smoothie", "American", "Triple berry chia shake",
  "https://www.skinnytaste.com/triple-berry-smoothie/",
  "raspberry60 strawberry80 blueberries80 chia10 yogurt160 water110")
 add("h215", "smoothie", "Caribbean", "Papaya pineapple breakfast blend",
  "https://www.bbcgoodfood.com/recipes/tropical-breakfast-smoothie",
  "papaya140 pineapple90 pumpkin34 oats35 lime10 water150")
 add("h216", "smoothie", "Mediterranean", "Orange mango banana sunrise",
  "https://www.bbcgoodfood.com/recipes/banana-clementine-mango-smoothie",
  "orange100 mango100 banana70 carrot35 yogurt170 flax10 water90")
 add("h217", "smoothie", "American", "Peach & spinach green smoothie",
  "https://www.skinnytaste.com/just-peachy-green-smoothie/",
  "peach170 spinach50 almonds16 tofu90 banana50 water150")
 add("h218", "smoothie", "Caribbean", "Pineapple banana coconut cooler",
  "https://www.skinnytaste.com/pina-banana-colada-smoothie/",
  "pineapple150 banana80 coconutWater100 yogurt170 flax10")
 add("h219", "smoothie", "Indian", "Mango plum summer shake",
  "https://www.skinnytaste.com/summer-mango-stone-fruit-smoothie/",
  "plum130 mango100 tofu90 chia12 water140")

 // breakfast
 add("h220", "breakfast", "Swiss", "Blueberry apple bircher",
  "https://www.bbcgoodfood.com/recipes/apple-blueberry-bircher",
  "apple100 blueberries80 oats45 yogurt170 flax10 water65", 0,
  "Grate the apple and stir it into the oats with yogurt, water and ground flax. Chill overnight.",
  "Fold in half the blueberries and crush the rest on top.")
 add("h221", "breakfast", "Swiss", "Black Forest cherry bircher",
  "https://www.bbcgoodfood.com/recipes/black-forest-bircher",
  "cherry130 cocoa7 oats45 yogurt170 walnuts15 water60", 0,
  "Chop half the cherries. Mix with cocoa, oats, yogurt and water and refrigerate overnight.",
  "Top with halved cherries and chopped walnuts.")
 add("h222", "breakfast", "American", "Carrot cake oats with orange",
  "https://www.bbcgoodfood.com/recipes/carrot-cake-overnight-oats",
  "carrot80 orange120 oats45 yogurt160 cinnamon1 walnuts15 water60", 0,
  "Finely grate the carrot. Stir into the oats with cinnamon, yogurt and water. Refrigerate overnight.",
  "Fold in orange segments and scatter sliced almonds on top.")
 add("h223", "breakfast", "Swiss", "Ginger peach quinoa bircher",
  "https://www.bbcgoodfood.com/recipes/quinoa-peach-ginger-bircher",
  "peach150 ginger3 quinoa130 yogurt160 chia12 water50", 0,
  "Whisk finely grated ginger, yogurt, chia and water. Fold in cooked quinoa and refrigerate overnight.",
  "Slice the peach onto the thickened bowl.")
 add("h224", "breakfast", "American", "Peanut & blackberry overnight oats",
  "https://www.bbcgoodfood.com/recipes/pbj-overnight-oats",
  "oats45 peanuts18 blackberry110 yogurt160 water70", 0,
  "Mash the berries and finely grind the peanuts. Mix half of each with oats, yogurt and water.",
  "Refrigerate overnight and swirl in the remaining berries and nuts.")
 add("h225", "breakfast", "Swiss", "Apricot almond overnight oats",
  "https://www.bbcgoodfood.com/recipes/overnight-oats-with-apricots-yogurt",
  "apricot140 almonds15 oats50 flax10 yogurt160 water80", 0,
  "Dice the apricots and mix half with oats, ground flax, yogurt and water. Refrigerate overnight.",
  "Serve with the remaining fruit and chopped almonds.")
 add("h226", "breakfast", "American", "Chocolate raspberry chia pudding",
  "https://www.bbcgoodfood.com/recipes/chocolate-chia-pudding",
  "cocoa8 raspberry110 chia22 yogurt180 banana70 water100", 0,
  "Mash the banana with cocoa. Whisk in yogurt, water and chia. Stir again after 10 minutes.",
  "Chill for at least 3 hours and spoon crushed raspberries over the pudding.")
 add("h227", "breakfast", "British", "Warm pear walnut porridge",
  "https://www.bbcgoodfood.com/recipes/creamy-yogurt-porridge-pear-walnut-cinnamon-topping",
  "pear160 walnuts15 oats45 cinnamon1 yogurt140 water180", 8,
  "Simmer the oats, diced pear, cinnamon and water for 6–8 minutes, stirring until creamy.",
  "Take off the heat and finish with yogurt and broken walnuts.")
 add("h228", "breakfast", "American", "Berry quinoa breakfast bowl",
  "https://www.skinnytaste.com/berry-quinoa-breakfast-bowls/",
  "quinoa130 strawberry120 blueberries60 almonds15 yogurt160", 0,
  "Slice the strawberries and stir half the berries through cold cooked quinoa.",
  "Layer with yogurt and finish with the remaining berries and sliced almonds.")
 add("h229", "breakfast", "American", "Banana oat pancakes with berries",
  "https://www.bbcgoodfood.com/recipes/banana-oat-pancakes",
  "banana100 oats55 yogurt140 strawberry120 carrot40 flax10 water65 oliveOil4", 10,
  "Blend the oats, banana, grated carrot, water and ground flax with a spoonful of yogurt. Rest for 5 minutes.",
  "Oil a nonstick pan over medium heat. Cook small rounds for 3–4 minutes per side until set through. Top with berries and the remaining yogurt.")
 add("h230", "breakfast", "British", "Raspberry almond oat cookies with yogurt",
  "https://www.bbcgoodfood.com/recipes/raspberry-almond-oat-breakfast-cookies",
  "raspberry90 almonds15 oats50 banana90 yogurt150 cinnamon1", 20,
  "Mash banana with oats, cinnamon and chopped almonds. Fold in half the raspberries and press into four rounds on baking paper.",
  "Bake at 180 °C for 18–20 minutes until set. Cool and serve with yogurt and the rest of the berries.")
 add("h231", "breakfast", "American", "Breakfast banana split with toasted seeds",
  "https://www.bbcgoodfood.com/recipes/classic-banana-split",
  "banana120 strawberry100 yogurt180 pumpkin15 flax10 cocoa5", 3,
  "Toast the pumpkin seeds in a dry pan until they pop. Mix the yogurt with cocoa and ground flax.",
  "Halve the banana lengthwise and spoon the yogurt between the halves. Finish with sliced strawberries and seeds.")
 add("h232", "breakfast", "British", "Toasted apricot almond granola",
  "https://www.bbcgoodfood.com/recipes/honey-crunch-granola-almonds-apricots",
  "oats40 almonds15 apricot130 yogurt160 pumpkin12 cinnamon1", 7,
  "Dry-toast oats, chopped almonds and pumpkin seeds over medium-low heat for 6 minutes, stirring until golden.",
  "Cool, dust with cinnamon and layer over yogurt with sliced apricots.")
 add("h233", "breakfast", "American", "Sweet potato breakfast quinoa with walnuts",
  "https://www.skinnytaste.com/sweet-potato-quinoa-breakfast-bowl/",
  "sweetPotato150 quinoa100 yogurt150 walnuts15 cinnamon1", 22,
  "Cube sweet potato and roast on parchment at 210 °C for 20–22 minutes, turning once until tender.",
  "Toss with hot quinoa and cinnamon. Serve with yogurt and walnuts.")
 add("h234", "breakfast", "Indian", "Spinach pepper chilla with mint yogurt",
  "https://www.bbcgoodfood.com/recipes/besan-chilla",
  "besan70 spinach50 pepper80 mint5 yogurt100 cumin1 water110 oliveOil4", 12,
  "Whisk gram flour, cumin and water smooth. Fold in finely chopped spinach and pepper.",
  "Oil a skillet and spread two thin pancakes. Cook over medium heat for 3 minutes per side until fully set. Mix mint into yogurt for dipping.")
 add("h235", "breakfast", "Mexican", "Turmeric tofu breakfast scramble",
  "https://www.bbcgoodfood.com/recipes/tofu-scramble",
  "tofu130 pepper100 onion45 spinach60 blackBeans60 oliveOil4 turmeric1 lime10", 10,
  "Soften diced onion and pepper in oil in a skillet for 5 minutes.",
  "Crumble in tofu and stir in turmeric and beans. Heat through, wilt spinach and squeeze over lime.")
 add("h236", "breakfast", "Indian", "Sweet potato toasts with curried chickpeas",
  "https://www.bbcgoodfood.com/recipes/sweet-potato-toasts-with-curried-chickpeas",
  "sweetPotato170 chickpeas120 spinach60 curry2 yogurt90 lemon10", 26,
  "Cut the sweet potato lengthwise into 1 cm slabs. Bake on parchment at 210 °C for 25 minutes until tender.",
  "Heat chickpeas and spinach with curry powder in a covered pan until steaming. Mash with lemon and pile onto the slices with yogurt.")
 add("h237", "breakfast", "Mexican", "Avocado toast with smoky black beans",
  "https://www.bbcgoodfood.com/recipes/mexican-beans-avocado-toast",
  "avocado55 blackBeans130 tomato100 bread55 lime15 paprika1", 5,
  "Warm beans with paprika and mash roughly with lime juice.",
  "Toast the bread and spread with avocado. Spoon on the beans and chopped tomato.")
 add("h238", "breakfast", "British", "Paprika breakfast beans on toast",
  "https://www.bbcgoodfood.com/recipes/slow-cooker-breakfast-beans",
  "whiteBeans160 tomato150 onion45 paste12 paprika2 bread55 water60", 16,
  "Simmer onion, tomatoes, paprika, tomato paste and water for 10 minutes, crushing the tomatoes.",
  "Stir in the beans and simmer until thick. Ladle over toasted bread.")
 add("h239", "breakfast", "American", "Sweet potato, kale & egg hash",
  "https://www.bbcgoodfood.com/recipes/breakfast-hash",
  "sweetPotato160 kale80 onion40 egg100 oliveOil5 paprika1 water50", 16,
  "Brown finely diced sweet potato and onion in oil. Add water and cover for 10 minutes until tender.",
  "Stir through chopped kale and paprika. Cook uncovered until crisp at the edges. Top with two quartered hard-boiled eggs.")
 add("h240", "breakfast", "Mexican", "Huevos rancheros with avocado salsa",
  "https://www.bbcgoodfood.com/recipes/easy-huevos-rancheros",
  "tortilla50 egg100 blackBeans90 tomato120 avocado40 jalapeno8 lime10", 8,
  "Crush the tomatoes with jalapeño and simmer with the beans until hot and saucy.",
  "Warm the tortillas in a dry pan. Top with beans, sliced hard-boiled eggs and lime-dressed avocado.")
 add("h241", "breakfast", "Turkish", "Garlic yogurt eggs with dill & chickpeas",
  "https://www.bbcgoodfood.com/recipes/turkish-eggs",
  "yogurt150 egg100 chickpeas80 cucumber100 dill5 garlic3 paprika1 oliveOil4", 5,
  "Mix yogurt with minced garlic and dill. Spread on a plate with chopped cucumber.",
  "Warm chickpeas in oil with paprika. Spoon over the yogurt with halved hard-boiled eggs.")
 add("h242", "breakfast", "Middle Eastern", "Green shakshuka with peas & spinach",
  "https://www.bbcgoodfood.com/recipes/green-shakshuka",
  "egg100 peas130 spinach100 onion50 cumin1 yogurt60 water50", 12,
  "Simmer sliced onion and peas with water and cumin until tender. Wilt in spinach and mash half the peas.",
  "Nestle halved hard-boiled eggs into the greens. Cover until hot and finish with yogurt.")
 add("h243", "breakfast", "Mexican", "Breakfast pita with eggs & beans",
  "https://www.bbcgoodfood.com/recipes/breakfast-burrito",
  "pita60 egg100 blackBeans80 pepper80 spinach50 lime10", 7,
  "Dry-sear strips of pepper until lightly charred. Add beans and spinach and heat through.",
  "Chop the hard-boiled eggs. Toss with the beans and lime juice and stuff into warm pita.")
 add("h244", "breakfast", "Italian", "Spinach breakfast pita pizza",
  "https://www.skinnytaste.com/breakfast-pizza/",
  "pita65 tomato100 spinach80 mushrooms80 parmesan12 egg50", 12,
  "Top the pita with finely diced tomato, wilted spinach and sliced cooked mushrooms.",
  "Add sliced hard-boiled egg and grated parmesan. Bake at 200 °C for 10–12 minutes until crisp.")
 add("h245", "breakfast", "Nordic", "Salmon & avocado toast with radish",
  "https://www.skinnytaste.com/smoked-salmon-toast/",
  "salmon90 bread55 avocado60 radish80 cucumber70 dill4 lemon12", 4,
  "Toast bread. Mash avocado with lemon juice and spread over the toast.",
  "Flake cooked salmon on top and serve with sliced cucumber, radish and dill.")
 add("h246", "breakfast", "American", "Breakfast salad with crunchy toast & eggs",
  "https://www.skinnytaste.com/breakfast-blt-salad/",
  "lettuce90 tomato120 bread45 avocado45 egg100 yogurt60 lemon10", 4,
  "Toast bread and tear into croutons. Whisk yogurt with lemon and mashed avocado.",
  "Dress chopped lettuce and tomato. Top with quartered hard-boiled eggs and croutons.")
 add("h247", "breakfast", "Mexican", "Black bean & pepper breakfast quesadillas",
  "https://www.skinnytaste.com/breakfast-quesadilla/",
  "tortilla60 blackBeans125 pepper100 corn60 parmesan12 yogurt60 cumin1", 10,
  "Soften finely diced pepper in a dry skillet. Mash beans with cumin, corn and pepper.",
  "Sandwich the filling and grated parmesan between tortillas. Toast on both sides until hot and crisp. Serve with yogurt.")
 add("h248", "breakfast", "Indian", "Vegan spinach omelette with tofu",
  "https://www.bbcgoodfood.com/recipes/vegan-spinach-omelette",
  "besan55 tofu80 spinach90 tomato90 turmeric1 water100 oliveOil4", 12,
  "Whisk gram flour, turmeric and water. Crumble tofu and wilt spinach with tomato in half the oil, then set aside.",
  "Use remaining oil to cook two thin pancakes, 3 minutes per side until fully cooked. Fold around the tofu mixture.")
 add("h249", "breakfast", "Swiss", "Orange blueberry muesli with pumpkin seeds",
  "https://www.bbcgoodfood.com/recipes/orange-blueberry-bircher",
  "orange140 blueberries80 oats40 pumpkin18 yogurt150", 0,
  "Squeeze half the orange over the oats and fold in yogurt. Chill for 30 minutes.",
  "Segment the rest of the orange and scatter over the bowl with blueberries and pumpkin seeds.")

 // main
 add("h250", "main", "Moroccan", "Apricot chickpea tagine with bulgur",
  "https://www.bbcgoodfood.com/recipes/chickpea-tagine-couscous",
  "chickpeas150 bulgur130 apricot70 tomato150 carrot80 onion50 cumin2 cinnamon1 water100 almonds15", 20,
  "Simmer diced onion, carrot and tomato with cumin, cinnamon and water for 12 minutes.",
  "Add chickpeas and quartered apricots and simmer until thick. Serve over bulgur with almonds.")
 add("h251", "main", "Moroccan", "Lemon lentil harira with chickpeas",
  "https://www.bbcgoodfood.com/recipes/harira",
  "lentils150 chickpeas90 celery65 tomato180 onion50 ginger5 cumin2 paprika1 parsley8 lemon20 water280", 22,
  "Simmer chopped celery, onion and tomato in water with grated ginger, cumin and paprika for 15 minutes.",
  "Add lentils and chickpeas. Crush a ladleful to thicken, simmer 7 minutes and finish with lemon and parsley.")
 add("h252", "main", "Greek", "Greek chickpea salad with lemon chicken",
  "https://www.bbcgoodfood.com/recipes/greek-salad",
  "chicken90 chickpeas100 cucumber120 tomato130 onion30 lemon20 oliveOil6 oregano1", 0,
  "Dice cucumber, tomatoes and onion. Whisk lemon juice with oil and oregano.",
  "Toss with drained chickpeas and sliced chilled chicken and let stand for 5 minutes.")
 add("h253", "main", "Lebanese", "Parsley bulgur tabbouleh with white beans",
  "https://www.bbcgoodfood.com/recipes/tabbouleh",
  "bulgur120 whiteBeans160 parsley45 mint10 tomato150 cucumber100 lemon25 oliveOil6 pumpkin15", 0,
  "Finely chop the herbs and dice tomato and cucumber. Toss with cold bulgur and lemon.",
  "Fold in beans and olive oil and sprinkle with pumpkin seeds just before eating.")
 add("h254", "main", "Italian", "Cannellini minestrone with whole-wheat pasta",
  "https://www.skinnytaste.com/minestrone-soup/",
  "whiteBeans140 noodles110 celery60 carrot70 zucchini100 tomato130 basil7 garlic5 water300", 18,
  "Simmer chopped celery, carrots, garlic and tomatoes in water for 10 minutes.",
  "Add diced zucchini and beans. When tender, stir in the pasta, heat thoroughly and tear basil over the soup.")
 add("h255", "main", "French", "Provençal ratatouille & lentils",
  "https://www.bbcgoodfood.com/recipes/ratatouille",
  "eggplant130 zucchini110 tomato160 pepper80 lentils180 garlic5 oliveOil6 basil8 quinoa80", 30,
  "Roast diced aubergine, zucchini and pepper with oil at 210 °C for 20 minutes.",
  "Add chopped tomato, garlic and lentils. Roast until bubbling, about 10 minutes. Spoon onto quinoa and add basil.")
 add("h256", "main", "Spanish", "Smoky prawn & pea brown rice paella",
  "https://www.bbcgoodfood.com/recipes/easy-paella",
  "prawns60 brownRice135 peas140 pepper110 tomato120 garlic5 paprika2 oliveOil5 lemon12", 15,
  "Fry pepper strips and minced garlic in oil. Add paprika and diced tomatoes and reduce for 7 minutes.",
  "Spread rice and peas in the pan and press down to form a crust. Fold in cooked prawns, heat to 74 °C and finish with lemon.")
 add("h257", "main", "Cajun", "Prawn jambalaya with kidney beans",
  "https://www.bbcgoodfood.com/recipes/prawn-jambalaya",
  "prawns55 beans135 brownRice110 celery60 pepper100 tomato150 onion45 paprika2 chili1 water80", 18,
  "Chop celery, pepper and onion. Simmer with tomato, paprika, chili and water for 12 minutes.",
  "Stir in beans and rice and cook until thick. Add cooked prawns and heat through to 74 °C.")
 add("h258", "main", "Lebanese", "Mujadara with browned onions & cucumber yogurt",
  "https://www.bbcgoodfood.com/recipes/lebanese-style-meatballs-mujadara",
  "lentils160 brownRice120 onion130 cumin2 oliveOil6 yogurt90 cucumber100 mint4", 24,
  "Slowly brown thinly sliced onions in oil over medium-low heat for 20 minutes. Set half aside.",
  "Heat rice and lentils with cumin and remaining onions. Top with browned onions and serve with cucumber, mint and yogurt.")
 add("h259", "main", "Egyptian", "Ful-style lemon white beans with tomato relish",
  "https://www.bbcgoodfood.com/recipes/ful-medames",
  "whiteBeans180 tomato120 cucumber90 parsley10 garlic4 cumin2 lemon20 pita55 oliveOil4 water50", 8,
  "Warm beans with water, cumin and minced garlic, crushing until creamy but still chunky.",
  "Season with lemon and olive oil. Spoon on chopped tomatoes, cucumber and parsley and serve with warm pita.")
 add("h260", "main", "Indian", "Chana masala with spinach & brown rice",
  "https://www.bbcgoodfood.com/recipes/chana-masala-spinach",
  "chickpeas160 spinach120 tomato150 onion50 brownRice100 ginger5 garlic4 cumin2 turmeric1 chili1 water90", 20,
  "Simmer chopped onion, garlic, ginger and tomato with the spices and water for 12 minutes, mashing into a paste.",
  "Stir in chickpeas and cook for 6 minutes. Wilt in spinach and serve with brown rice.")
 add("h261", "main", "Indian", "Garlic saag tofu with peas",
  "https://www.bbcgoodfood.com/recipes/saag-paneer",
  "tofu140 spinach150 peas90 onion50 garlic6 ginger4 cumin2 oliveOil4 water50", 15,
  "Soften onion, garlic, ginger and cumin in oil. Wilt spinach with water and blend to a coarse sauce.",
  "Return to the pan with cubed tofu and peas. Simmer gently until hot.")
 add("h262", "main", "Indian", "Vegetable biryani with mint & chickpeas",
  "https://www.bbcgoodfood.com/recipes/vegan-biryani",
  "brownRice140 chickpeas130 cauliflower120 carrot70 peas80 mint8 cumin2 cardamom1 turmeric1 yogurt90 water60", 18,
  "Simmer cauliflower florets, diced carrot and spices in water for 10 minutes until almost tender.",
  "Layer chickpeas, peas and rice over the vegetables. Cover and steam until hot. Fluff with mint and serve with yogurt.")
 add("h263", "main", "Indian", "Tomato spinach lentil khichdi",
  "https://www.bbcgoodfood.com/recipes/tomato-spinach-kitchari",
  "redLentils65 brownRice100 spinach100 tomato130 ginger6 turmeric1 cumin2 water340", 25,
  "Rinse dry split red lentils and simmer with water, chopped tomatoes, ginger and spices until very soft, about 20 minutes.",
  "Fold through cooked rice and chopped spinach. Cook for 5 minutes, stirring to a soft porridge.")
 add("h264", "main", "Thai", "Chicken larb lettuce cups with lime",
  "https://www.skinnytaste.com/chicken-and-shrimp-laap-larb/",
  "chicken100 lettuce100 cabbage100 carrot60 lime25 mint10 chili1 peanuts18 brownRice90", 5,
  "Finely shred cooked chicken and toast in a dry skillet until piping hot. Toss with lime, chili and chopped mint.",
  "Fill lettuce leaves with rice, shredded cabbage and carrot. Add the chicken and crushed peanuts.")
 add("h265", "main", "Vietnamese", "Ginger tofu noodle soup with mushrooms",
  "https://www.bbcgoodfood.com/recipes/easy-vegan-pho",
  "noodles130 tofu125 mushrooms100 carrot60 spinach70 ginger10 onion60 cinnamon1 soy6 lime15 basil6 water380", 20,
  "Char halved onion and ginger in a dry pot. Add water and cinnamon, simmer 12 minutes and remove the aromatics.",
  "Add carrot ribbons, cubed tofu, mushrooms, noodles and spinach. Simmer until hot and finish with soy, basil and lime.")
 add("h266", "main", "Korean", "Sesame tofu bibimbap with red cabbage",
  "https://www.bbcgoodfood.com/recipes/korean-bibimbap",
  "tofu120 brownRice120 carrot70 spinach80 cabbage90 sesame10 soy7 chili2 garlic4 lime10", 12,
  "Sear tofu strips in a nonstick pan. Wilt spinach with minced garlic, then warm shredded cabbage and carrot separately.",
  "Arrange over hot rice. Mix soy with chili and lime, drizzle over the bowl and sprinkle with sesame.")
 add("h267", "main", "Japanese", "Ginger salmon bowl with edamame",
  "https://www.bbcgoodfood.com/recipes/teriyaki-salmon-bowl",
  "salmon110 brownRice110 edamame80 broccoli120 carrot60 soy6 ginger6 orange80", 12,
  "Steam broccolini and carrot ribbons until tender. Reduce squeezed orange, soy and grated ginger in a skillet for 3 minutes.",
  "Turn cooked salmon in the glaze and heat through. Serve with rice, vegetables and shelled edamame.")
 add("h268", "main", "Cuban", "Cumin black bean soup with avocado",
  "https://www.skinnytaste.com/black-bean-soup/",
  "blackBeans200 pepper100 onion60 tomato130 avocado45 garlic5 cumin2 lime15 water250", 18,
  "Simmer diced vegetables, garlic and cumin in water until tender. Add half the beans and mash into the broth.",
  "Add remaining beans and simmer until thick. Finish with lime and diced avocado.")
 add("h269", "main", "Brazilian", "Smoky black bean & mushroom feijoada",
  "https://www.bbcgoodfood.com/recipes/feijoada",
  "blackBeans180 mushrooms130 kale80 orange100 brownRice100 onion60 paprika2 garlic4 water130", 16,
  "Simmer chopped onion, garlic, paprika, mushrooms and beans in water for 12 minutes, crushing some beans.",
  "Fold in shredded kale and simmer until tender. Serve with rice and orange slices.")
 add("h270", "main", "Brazilian", "Bahia prawn stew with coconut & lime",
  "https://www.bbcgoodfood.com/recipes/bahia-style-moqueca-prawn-stew",
  "prawns55 tomato160 pepper110 onion50 coconut12 lime15 garlic4 whiteBeans140 water100", 15,
  "Simmer strips of pepper, onion, garlic and diced tomato with water until soft.",
  "Stir in coconut milk and beans. Add cooked prawns, bring to 74 °C and finish with lime.")
 add("h271", "main", "Peruvian", "Chicken quinoa salad with creamy green dressing",
  "https://www.bbcgoodfood.com/recipes/peruvian-chicken-avocado-quinoa-salad",
  "chicken100 quinoa125 avocado55 lettuce90 tomato100 corn65 lime18 jalapeno8 mint5", 0,
  "Mash avocado with lime, minced jalapeño and mint, keeping a few chunks.",
  "Toss shredded chilled chicken, quinoa, chopped lettuce, tomatoes and corn with the dressing.")
 add("h272", "main", "Nigerian", "Jollof-style tomato rice with black-eyed peas",
  "https://www.bbcgoodfood.com/recipes/jollof-rice",
  "brownRice120 blackEyed180 pepper120 tomato150 onion60 paste15 oregano1 curry2 oliveOil4", 20,
  "Blend tomatoes, pepper and onion. Fry the paste in oil with curry powder and oregano, then add the blended vegetables.",
  "Simmer until thick and deep red. Stir in rice and black-eyed peas, then steam covered until hot.")
 add("h273", "main", "West African", "Sweet potato peanut stew with kale",
  "https://www.bbcgoodfood.com/recipes/chard-sweet-potato-peanut-stew",
  "sweetPotato150 kale100 tomato140 peanuts30 ginger8 garlic4 lentils125 water260", 25,
  "Simmer cubed sweet potato, tomatoes, ginger and garlic in water until tender, about 18 minutes.",
  "Grind peanuts and stir into the broth with lentils and chopped kale. Simmer until creamy.")
 add("h274", "main", "Jamaican", "Coconut rice & kidney beans with pineapple slaw",
  "https://www.skinnytaste.com/jamaican-red-beans-and-rice/",
  "beans170 brownRice100 coconut12 cabbage100 carrot70 pineapple80 lime20 pumpkin12 water45", 10,
  "Steam cooked rice and kidney beans in coconut milk and water over low heat until hot and fluffy.",
  "Dress shredded cabbage, carrot and diced pineapple with lime and pumpkin seeds. Serve alongside.")
 add("h275", "main", "Greek", "Lemon chicken soup with orzo-style pasta",
  "https://www.bbcgoodfood.com/recipes/lemon-chicken-soup",
  "chicken85 noodles95 carrot80 celery60 spinach80 whiteBeans75 dill6 lemon22 water300", 15,
  "Chop celery and carrot and simmer in water until soft. Mash the beans into the broth.",
  "Add chopped cooked pasta, shredded chicken and spinach. Heat thoroughly and stir in dill and lemon off the heat.")
 add("h276", "main", "Peruvian", "Chili tuna quinoa bowl with avocado",
  "https://www.bbcgoodfood.com/recipes/spicy-tuna-quinoa-salad",
  "tuna90 quinoa140 avocado45 corn60 tomato100 cucumber100 jalapeno8 lime20", 0,
  "Fold lime and minced chili through cold quinoa. Drain and flake the tuna.",
  "Toss with corn, diced tomato and cucumber. Fan avocado over the tuna and grains.")
 add("h277", "main", "Thai", "Red salmon curry with green beans",
  "https://www.bbcgoodfood.com/recipes/red-thai-salmon-curry",
  "salmon100 greenBeans130 pepper90 tomato100 coconut12 ginger6 chili2 garlic4 lime15 brownRice100 water100", 14,
  "Blend pepper, tomato, ginger, chili and garlic. Simmer with water and coconut milk until thickened.",
  "Add green beans and cooked salmon pieces. Heat to 74 °C and serve with lime over rice.")
 add("h278", "main", "Korean", "Egg bibimbap with garlic mushrooms",
  "https://www.bbcgoodfood.com/recipes/bibimbap",
  "egg100 edamame85 brownRice110 mushrooms110 spinach80 carrot70 garlic4 sesame6 soy5 chili1", 10,
  "Heat mushrooms with garlic, then toss in carrot matchsticks and spinach until wilted.",
  "Arrange vegetables and edamame over hot rice. Top with sliced hard-boiled eggs, soy, chili and sesame.")
 add("h279", "main", "Italian", "Basil tomato quinoa salad with cannellini",
  "https://www.bbcgoodfood.com/recipes/caprese-salad-quinoa",
  "quinoa125 whiteBeans150 tomato170 basil12 cucumber80 parmesan12 oliveOil4 lemon15", 0,
  "Tear basil and toss with chopped tomatoes, lemon juice and oil. Leave to infuse for 10 minutes.",
  "Fold in cold quinoa, cannellini and sliced cucumber. Shave parmesan over the top.")

 // takeaway
 add("h280", "takeaway", "Chinese", "Pineapple sweet & sour chicken",
  "https://www.bbcgoodfood.com/recipes/sweet-sour-chicken-veg",
  "chicken105 pineapple100 pepper120 onion50 brownRice100 broccoli100 paste15 lime15 soy5", 12,
  "Crush half the pineapple with lime, tomato paste and soy. Sear sliced onion, pepper and broccolini in a hot nonstick pan.",
  "Toss in the sauce, diced chicken and remaining pineapple. Cook until glazed and piping hot. Serve over rice.")
 add("h281", "takeaway", "Chinese", "Lemon chicken with edamame rice",
  "https://www.bbcgoodfood.com/recipes/easy-lemon-chicken",
  "chicken100 lemon25 ginger6 garlic4 carrot80 broccoli130 edamame70 brownRice90 water50", 12,
  "Steam chopped broccolini and carrot in the water until just tender. Uncover and add grated ginger and garlic.",
  "Toss in shredded chicken and lemon juice and cook until hot. Fold edamame into the warm rice and serve alongside.")
 add("h282", "takeaway", "Chinese", "Orange ginger chicken with sesame slaw",
  "https://www.skinnytaste.com/orange-chicken-makeover/",
  "chicken110 orange150 ginger6 soy6 cabbage110 carrot80 sesame10 brownRice110", 10,
  "Squeeze half the orange into a skillet. Reduce with ginger and soy and toss in chicken strips until steaming and glossy.",
  "Shred cabbage and carrots with remaining orange segments and sesame. Serve beside the chicken and rice.")
 add("h283", "takeaway", "Chinese", "Sticky sesame chicken & broccoli",
  "https://www.skinnytaste.com/sesame-chicken/",
  "chicken100 sesame12 broccoli150 carrot80 soy6 garlic4 dates14 brownRice110 water50", 12,
  "Blend pitted dates with water, garlic and soy. Steam broccolini and carrot matchsticks until tender.",
  "Reduce sauce in a skillet with chicken and vegetables until hot and sticky. Sprinkle sesame over the rice bowl.")
 add("h284", "takeaway", "Chinese", "Kung pao tofu with peanuts",
  "https://www.skinnytaste.com/kung-pao-tofu/",
  "tofu140 peanuts18 pepper110 zucchini120 onion40 soy6 chili1 ginger6 lime15 brownRice90", 13,
  "Pat tofu dry and brown cubes in a nonstick pan. Add diced peppers, zucchini, onion, ginger and chili and stir-fry until crisp-tender.",
  "Toss with soy, lime and toasted peanuts and serve over the rice.")
 add("h285", "takeaway", "Chinese", "Chicken chow mein with crunchy cabbage",
  "https://www.bbcgoodfood.com/recipes/chicken-chow-mein-0",
  "chicken90 noodles135 cabbage120 carrot70 onion40 soy7 garlic5 sesame8", 10,
  "Shred vegetables into thin ribbons. Stir-fry them with garlic over high heat for 4 minutes.",
  "Toss in shredded chicken, whole-wheat noodles and soy. Cook until hot and finish with toasted sesame.")
 add("h286", "takeaway", "Chinese", "Prawn chow mein with garlic greens",
  "https://www.bbcgoodfood.com/recipes/prawn-chow-mein",
  "prawns50 edamame70 noodles135 broccoli120 mushrooms80 pepper80 lime15 ginger5 garlic4 oliveOil4", 10,
  "Sizzle ginger and garlic in oil. Add thinly sliced broccolini, peppers and mushrooms, stir-frying until tender.",
  "Add cooked prawns, edamame, noodles and lime. Toss until hot throughout.")
 add("h287", "takeaway", "Chinese", "Egg fried brown rice with peas",
  "https://www.bbcgoodfood.com/recipes/egg-fried-rice",
  "egg100 brownRice130 peas110 carrot90 cabbage80 onion40 soy5 oliveOil4 ginger4", 12,
  "Stir-fry diced onion, ginger, shredded cabbage and carrots in oil. Add peas and hot rice, pressing it against the pan to crisp.",
  "Stir in chopped hard-boiled eggs and soy. Heat thoroughly, breaking the yolks into the rice.")
 add("h288", "takeaway", "Chinese", "General Tso’s chili chicken with orange",
  "https://www.bbcgoodfood.com/recipes/general-tsos-chicken",
  "chicken110 orange90 chili2 garlic5 ginger5 broccoli140 edamame65 brownRice95 soy6 lime12", 12,
  "Simmer squeezed orange, soy, garlic, ginger, lime and chili to a sharp glaze. Steam small broccolini florets.",
  "Toss chicken, broccolini and edamame in the hot glaze until steaming. Spoon over warm rice.")
 add("h289", "takeaway", "Singaporean", "Curry noodles with seared tofu",
  "https://www.bbcgoodfood.com/recipes/singapore-noodles-tofu",
  "noodles125 tofu125 carrot70 pepper90 cabbage90 curry3 turmeric1 garlic5 soy5 oliveOil4", 14,
  "Cut tofu into batons and brown in oil. Stir in minced garlic, curry and turmeric for 30 seconds.",
  "Add finely shredded vegetables and stir-fry until just tender. Toss through noodles and soy and heat well.")
 add("h290", "takeaway", "Thai", "Chili basil chicken with green beans",
  "https://www.skinnytaste.com/thai-basil-chicken/",
  "chicken110 basil15 greenBeans140 pepper100 onion50 garlic5 chili2 soy6 brownRice120", 10,
  "Chop chicken finely and stir-fry with garlic, chili, diced onion and pepper until hot.",
  "Toss in short lengths of bean and soy. Stir in torn basil off the heat and serve with rice.")
 add("h291", "takeaway", "Thai", "Thai red curry noodle soup",
  "https://www.bbcgoodfood.com/recipes/thai-red-curry",
  "noodles130 tofu120 pepper140 ginger8 chili2 garlic4 lime18 coconut12 mushrooms80 spinach70 water260 basil8", 15,
  "Blend chopped red pepper with ginger, chili, garlic and water. Simmer with coconut milk and mushrooms for 10 minutes.",
  "Add cubed tofu, noodles and spinach. Simmer until hot, then add basil and lime.")
 add("h292", "takeaway", "Thai", "Chicken satay slaw with peanut lime sauce",
  "https://www.bbcgoodfood.com/recipes/chicken-satay-salad",
  "chicken100 peanuts24 cabbage110 cucumber95 carrot120 lime20 ginger5 soy5 water25", 0,
  "Grind peanuts and whisk with lime, grated ginger, soy and water until creamy.",
  "Shred chilled chicken and vegetables into matchsticks and toss with the sauce just before serving.")
 add("h293", "takeaway", "Thai", "Tofu satay skewers with sesame greens",
  "https://www.bbcgoodfood.com/recipes/satay-tofu-skewers-garlic-ginger-pak-choi",
  "tofu130 peanuts20 spinach100 cabbage100 garlic4 lime15 ginger6 sesame6 brownRice95 water30", 18,
  "Blend peanuts with lime, ginger, garlic and water. Brush half onto tofu cubes, thread onto metal skewers and bake at 210 °C for 16 minutes, turning once.",
  "Wilt shredded cabbage and spinach in a hot pan with sesame. Serve over rice with skewers and reserved sauce.")
 add("h294", "takeaway", "Thai", "Lime & peanut prawn pad Thai",
  "https://www.bbcgoodfood.com/recipes/pad-thai-prawns",
  "prawns50 peas75 noodles120 peanuts20 lime25 carrot80 cabbage120 chili1 garlic5 dates10", 10,
  "Mash dates with lime. Stir-fry shredded cabbage and carrot with garlic and chili in a nonstick wok.",
  "Add prawns, peas, cooked noodles and sauce. Toss until hot and finish with crushed peanuts.")
 add("h295", "takeaway", "Japanese", "Oat-crusted chicken katsu with carrot curry",
  "https://www.bbcgoodfood.com/recipes/chicken-katsu",
  "chicken110 oats25 yogurt35 carrot120 onion70 curry3 apple80 brownRice90 water100", 22,
  "Press thick slices of cooked chicken into yogurt and crushed oats. Bake on parchment at 210 °C for 15 minutes until crisp and 74 °C inside.",
  "Simmer diced carrot, onion and apple in water with curry until soft, then blend. Spoon sauce around the chicken and rice.")
 add("h296", "takeaway", "Japanese", "Garlic chicken ramen with mushrooms",
  "https://www.bbcgoodfood.com/recipes/classic-chicken-ramen",
  "chicken90 noodles130 mushrooms100 spinach90 corn65 carrot55 ginger6 soy7 garlic5 water330", 14,
  "Simmer garlic, ginger, thinly sliced carrots and mushrooms in water and soy for 10 minutes.",
  "Add shredded chicken, noodles, corn and spinach. Heat thoroughly and serve in a deep bowl.")
 add("h297", "takeaway", "Japanese", "Pineapple teriyaki chicken rice box",
  "https://www.bbcgoodfood.com/recipes/easy-teriyaki-chicken",
  "chicken105 pineapple110 soy7 ginger6 edamame80 broccoli130 brownRice110", 12,
  "Purée pineapple with grated ginger and soy. Bubble in a pan until reduced by half.",
  "Toss chicken and steamed broccolini in the glaze until hot. Serve with edamame and brown rice.")
 add("h298", "takeaway", "Japanese", "Cooked salmon sushi bowl",
  "https://www.bbcgoodfood.com/recipes/quick-sushi-bowl",
  "salmon90 brownRice130 avocado45 cucumber100 carrot65 edamame70 sesame5 lime15", 0,
  "Mix lime juice through freshly cooked warm rice. Cut cucumber and carrot into matchsticks.",
  "Arrange vegetables, avocado and edamame over the rice. Flake cooked salmon on top and add sesame.")
 add("h299", "takeaway", "Hawaiian", "Mango tofu poke with cucumber",
  "https://www.skinnytaste.com/tofu-poke-bowl/",
  "tofu120 mango100 cucumber100 cabbage70 brownRice100 edamame60 soy5 lime12 ginger4", 0,
  "Whisk soy, lime and ginger. Toss cubed ready-to-eat tofu in the dressing and chill 10 minutes.",
  "Top warm rice with mango cubes, tofu, cucumber, shredded red cabbage and edamame.")
 add("h300", "takeaway", "Korean", "Chili pear chicken lettuce wraps",
  "https://www.skinnytaste.com/korean-grilled-chicken-breast/",
  "chicken105 pear90 soy6 garlic5 chili2 lettuce110 carrot70 edamame75 sesame6", 10,
  "Grate pear into a skillet with garlic, soy and chili. Simmer until syrupy and toss in shredded chicken until steaming.",
  "Fill lettuce leaves with the hot chicken, edamame, grated carrot and sesame.")
 add("h301", "takeaway", "Vietnamese", "Chicken bánh mì pita with quick pickles",
  "https://www.bbcgoodfood.com/recipes/banh-mi",
  "pita60 chicken100 carrot85 radish80 cucumber70 lime20 jalapeno10 yogurt45 mint5", 4,
  "Cut vegetables into matchsticks, add lime and sliced chili and let pickle for 10 minutes.",
  "Warm pita in a skillet. Stir mint into yogurt and spread inside. Stuff with shredded cooked chicken and drained pickles.")
 add("h302", "takeaway", "Vietnamese", "Salmon spring roll lettuce cups",
  "https://www.skinnytaste.com/salmon-spring-rolls/",
  "salmon95 lettuce110 cabbage90 cucumber90 carrot65 peanuts18 lime20 ginger4 mint6 water25", 0,
  "Grind peanuts with lime, water and ginger for a dipping sauce.",
  "Layer shredded cabbage, cucumber, carrots, mint and flaked cooked salmon on large lettuce leaves. Roll tightly and dip.")
 add("h303", "takeaway", "Indian", "Chicken tikka masala with cauliflower",
  "https://www.skinnytaste.com/skinny-chicken-tikka-masala/",
  "chicken110 cauliflower160 tomato160 onion60 yogurt75 ginger6 garlic5 cumin2 paprika2 brownRice90", 20,
  "Roast cauliflower at 220 °C for 18 minutes. Meanwhile simmer chopped tomato, onion, garlic, ginger and spices until thick.",
  "Blend sauce and return to pan. Heat chicken and cauliflower in sauce. Stir in yogurt off heat and serve with rice.")
 add("h304", "takeaway", "Indian", "Butter chicken-style tomato & almond curry",
  "https://www.bbcgoodfood.com/recipes/butter-chicken",
  "chicken110 tomato180 almonds16 yogurt65 garlic5 ginger6 spinach90 paprika2 cinnamon1 lentils80 water60", 18,
  "Simmer tomato, almonds, garlic, ginger and spices with water for 12 minutes. Blend to a silky sauce.",
  "Add chicken and lentils. Heat thoroughly and wilt in spinach. Swirl yogurt through off the heat.")
 add("h305", "takeaway", "Indian", "Tandoori cauliflower wedges with chickpea raita",
  "https://www.bbcgoodfood.com/recipes/tandoori-cauli-wedges",
  "cauliflower230 chickpeas145 yogurt120 cucumber90 paprika2 cumin2 ginger5 lemon15", 28,
  "Whisk half the yogurt with paprika, cumin and ginger. Coat cauliflower wedges and bake at 220 °C for 25–28 minutes until browned and tender.",
  "Toss chickpeas with diced cucumber, lemon and the remaining yogurt. Serve with the hot wedges.")
 add("h306", "takeaway", "Indian", "Chicken jalfrezi with quinoa & spinach",
  "https://www.bbcgoodfood.com/recipes/chicken-jalfrezi-with-spinach-brown-rice-quinoa",
  "chicken100 quinoa125 pepper130 spinach90 onion60 tomato110 ginger5 chili2 cumin2 oliveOil4", 15,
  "Char strips of pepper and onion in oil. Stir in cumin, chili, grated ginger and chopped tomatoes and simmer 7 minutes.",
  "Add chicken strips and heat through. Fold in spinach and serve with quinoa.")
 add("h307", "takeaway", "Indian", "Prawn & pea almond korma",
  "https://www.bbcgoodfood.com/recipes/prawn-pea-korma",
  "prawns55 peas150 cauliflower100 onion60 almonds18 yogurt65 cardamom1 ginger5 water90", 18,
  "Simmer diced onion with almonds, ginger, cardamom and water for 8 minutes. Blend to a smooth sauce.",
  "Simmer small cauliflower florets in the sauce until tender. Add peas and cooked prawns, heat to 74 °C and finish with yogurt.")
 add("h308", "takeaway", "Indian", "Tangy chicken vindaloo with sweet potato",
  "https://www.bbcgoodfood.com/recipes/chicken-vindaloo",
  "chicken105 sweetPotato180 tomato140 onion60 garlic6 ginger5 cumin2 chili2 lime20 water120", 25,
  "Simmer cumin, chili, crushed garlic, ginger, diced onion and tomato in water until fragrant.",
  "Add small cubes of sweet potato. Cover and simmer until tender, then add chicken and heat through. Finish with lime.")
 add("h309", "takeaway", "Indian", "Roasted aloo gobi with lentil chutney",
  "https://www.bbcgoodfood.com/recipes/roasted-aloo-gobi",
  "cauliflower180 potato120 lentils155 cumin2 turmeric1 oliveOil5 mint8 lemon20 yogurt70", 25,
  "Toss cauliflower florets and chunks of cooked potato with oil and spices. Roast at 215 °C for 25 minutes, turning halfway.",
  "Blend half the lentils with yogurt, mint and lemon. Fold in the rest and spoon beside the vegetables.")
 add("h310", "takeaway", "Indian", "Tikka chicken kebab salad",
  "https://www.skinnytaste.com/chicken-tikka-kebab/",
  "chicken105 yogurt90 pepper120 onion60 paprika2 cumin2 lemon15 cucumber100 chickpeas85", 12,
  "Thread cooked chicken, pepper and onion onto metal skewers. Brush with half the yogurt mixed with paprika and cumin.",
  "Grill under high heat, turning until charred and hot to the centre. Serve with chickpeas and cucumber dressed with lemon and remaining yogurt.")
 add("h311", "takeaway", "Lebanese", "Chicken shawarma salad with garlic yogurt",
  "https://www.bbcgoodfood.com/recipes/chicken-shawarma-salad",
  "chicken110 chickpeas95 lettuce100 tomato100 cucumber80 garlic4 yogurt75 lemon15 cumin2 paprika1", 8,
  "Warm shredded chicken and chickpeas with cumin and paprika in a nonstick pan until crisp at the edges.",
  "Pile onto lettuce, cucumber and tomato. Spoon over yogurt mixed with garlic and lemon.")
 add("h312", "takeaway", "Lebanese", "Oven falafel pita with mint sauce",
  "https://www.bbcgoodfood.com/recipes/baked-falafel",
  "chickpeas150 parsley20 garlic4 cumin2 besan15 oliveOil4 pita55 tomato90 lettuce70 mint5 yogurt70", 25,
  "Pulse chickpeas, parsley, garlic, cumin and gram flour to a rough paste. Shape into four patties, brush with oil and bake at 210 °C for 24 minutes, turning halfway.",
  "Fill warm pita with the patties, chopped tomato and lettuce. Spoon in mint yogurt.")
 add("h313", "takeaway", "Greek", "Chicken gyros with cucumber tzatziki",
  "https://www.bbcgoodfood.com/recipes/chicken-gyros",
  "chicken105 pita60 cucumber120 chickpeas55 yogurt80 garlic4 dill5 tomato110 onion40 oregano1 lemon15", 8,
  "Grate and squeeze cucumber and mix with yogurt, dill and garlic. Crisp chicken strips with oregano in a dry skillet and finish with lemon.",
  "Warm pita and stuff with chicken, chickpeas, sliced onion, tomato and tzatziki.")
 add("h314", "takeaway", "Greek", "Lemon souvlaki skewers over crunchy bulgur slaw",
  "https://www.bbcgoodfood.com/recipes/chicken-souvlaki",
  "chicken105 bulgur135 pepper100 onion60 cabbage100 lemon20 garlic4 oregano1 oliveOil5", 15,
  "Toss cooked chicken cubes, pepper and onion with oil, garlic and oregano. Thread onto metal skewers and grill until charred and heated through.",
  "Toss shredded red cabbage with cooked bulgur and lemon juice. Serve the skewers on the crunchy slaw.")
 add("h315", "takeaway", "Mexican", "Smoky chili chicken tacos with lime slaw",
  "https://www.bbcgoodfood.com/recipes/chipotle-chicken-slaw",
  "chicken100 tortilla55 cabbage120 carrot70 yogurt55 lime20 paprika2 chili1 avocado45", 8,
  "Dress shredded cabbage and carrot with lime and yogurt. Heat shredded chicken with smoked paprika and chili in a skillet.",
  "Toast tortillas briefly, then fill with chicken, avocado and the slaw.")
 add("h316", "takeaway", "Mexican", "Sizzling prawn fajita bowl",
  "https://www.skinnytaste.com/shrimp-fajitas/",
  "prawns60 pepper150 onion65 blackBeans95 brownRice90 lime20 cumin2 paprika2 oliveOil4", 12,
  "Sear sliced peppers and onion in a very hot pan with oil, cumin and paprika.",
  "Add beans and cooked prawns and heat through. Squeeze over lime and serve with rice.")
 add("h317", "takeaway", "Mexican", "Salmon taco bowl with mango salsa",
  "https://www.skinnytaste.com/fish-taco-bowls/",
  "salmon100 mango80 cabbage100 tomato90 blackBeans90 avocado40 lime20 chili1", 0,
  "Finely dice mango, avocado and tomato. Toss with lime and chili.",
  "Pile black beans and flaked chilled salmon onto thinly shaved cabbage and spoon over salsa.")
 add("h318", "takeaway", "Mexican", "Toasted shrimp & bean quesadillas",
  "https://www.skinnytaste.com/shrimp-quesadilla/",
  "prawns45 tortilla60 blackBeans100 pepper100 tomato90 parmesan12 cumin1 lime15", 12,
  "Soften diced pepper in a skillet. Mash beans with cumin. Spread onto tortillas and top with pepper, chopped cooked prawns and grated cheese.",
  "Fold and toast on both sides until hot through. Serve with lime-dressed chopped tomatoes.")
 add("h319", "takeaway", "Mexican", "Roasted sweet potato burrito bowl",
  "https://www.bbcgoodfood.com/recipes/vegan-burrito-bowl",
  "sweetPotato140 blackBeans165 brownRice85 corn65 lettuce80 tomato85 lime20 cumin2 pumpkin15", 25,
  "Roast diced sweet potato with cumin on parchment at 215 °C until browned and tender.",
  "Build a bowl of rice, black beans, lettuce, corn and tomatoes. Top with potato, pumpkin seeds and lime.")
 add("h320", "takeaway", "Mexican", "Baked bean enchiladas with red pepper sauce",
  "https://www.bbcgoodfood.com/recipes/bean-enchiladas",
  "tortilla65 beans155 pepper130 tomato150 onion45 paprika2 yogurt80 parmesan10", 25,
  "Simmer chopped pepper, onion, tomato and paprika for 10 minutes then blend. Mix a spoonful with mashed beans.",
  "Roll beans inside warm tortillas, cover with sauce and parmesan and bake at 200 °C for 15 minutes. Top with yogurt.")
 add("h321", "takeaway", "Mexican", "Crispy corn nachos with black bean salsa",
  "https://www.bbcgoodfood.com/recipes/speedy-nachos",
  "tortilla60 blackBeans150 tomato120 pepper80 avocado45 yogurt80 jalapeno12 lime18", 12,
  "Cut tortillas into triangles. Bake at 190 °C for 10–12 minutes until crisp.",
  "Toss beans with chopped tomato, pepper, avocado, jalapeño and lime. Spoon over chips with yogurt just before eating.")
 add("h322", "takeaway", "American", "Barbecue chicken pita pizza",
  "https://www.bbcgoodfood.com/recipes/bbq-chicken-pizza",
  "pita60 chicken85 paste20 tomato100 onion50 pepper100 paprika2 pineapple65 parmesan12", 14,
  "Crush pineapple with tomato paste and smoked paprika. Spread on pita and top with shredded chicken, sliced vegetables and parmesan.",
  "Bake at 210 °C for 12–14 minutes until the edges are crisp and chicken is hot.")
 add("h323", "takeaway", "Italian", "Broccoli pesto pizza with white beans",
  "https://www.bbcgoodfood.com/recipes/broccoli-pesto-pizza",
  "pita60 broccoli130 basil14 garlic4 walnuts12 whiteBeans90 tomato100 parmesan10 lemon12", 16,
  "Steam broccolini for 4 minutes. Pulse with basil, walnuts, garlic, lemon juice and a spoonful of the beans.",
  "Spread on pita and top with sliced tomato, remaining beans and parmesan. Bake at 210 °C for 12 minutes.")
 add("h324", "takeaway", "Italian", "Chicken Alfredo with cauliflower cream",
  "https://www.bbcgoodfood.com/recipes/chicken-alfredo",
  "chicken85 noodles130 cauliflower160 garlic5 yogurt60 parmesan12 spinach75 water70", 16,
  "Steam cauliflower until tender. Blend with garlic, water and parmesan until completely smooth.",
  "Warm the sauce with sliced chicken and pasta until hot. Wilt in spinach, then stir in yogurt off the heat.")
 add("h325", "takeaway", "American", "Smoky black bean burger with crunchy slaw",
  "https://www.bbcgoodfood.com/recipes/black-bean-burger",
  "blackBeans155 oats25 cumin2 paprika2 pita55 cabbage110 carrot70 yogurt70 lime15 oliveOil4", 14,
  "Mash beans with oats and spices. Divide into two thin patties and pan-sear in oil for 5–6 minutes per side until firm and browned.",
  "Dress shredded cabbage and carrot with lime yogurt. Stuff each half pita with a patty and slaw.")
 add("h326", "takeaway", "American", "Buffalo-style chicken salad with celery crunch",
  "https://www.skinnytaste.com/buffalo-chicken-salad/",
  "chicken100 paprika2 chili1 lime18 celery85 lettuce100 carrot80 whiteBeans85 yogurt70 dill5", 7,
  "Toss shredded chicken with paprika, chili and half the lime juice in a hot skillet until steaming.",
  "Layer the chicken over chopped lettuce, celery, carrot and beans. Dress with yogurt, dill and remaining lime.")
 add("h327", "takeaway", "American", "Crispy cauliflower wings with lemon lentils",
  "https://www.bbcgoodfood.com/recipes/cauliflower-wings-zesty-lentil-salad",
  "cauliflower210 besan35 paprika2 chili1 water55 lentils135 tomato100 parsley10 lemon20 yogurt55", 30,
  "Whisk gram flour, water and spices into batter. Dip cauliflower florets, spread on parchment and bake at 220 °C for 28 minutes, turning once until cooked and crisp.",
  "Toss lentils with diced tomato, parsley and lemon. Serve with the wings and yogurt dip.")
 add("h328", "takeaway", "American", "Oat-crusted chicken nuggets with carrot fries",
  "https://www.skinnytaste.com/chicken-nuggets/",
  "chicken105 oats30 yogurt90 carrot180 paprika2 oliveOil5 cucumber100 garlic3", 26,
  "Cut carrots into thin batons, toss with oil and paprika and bake at 210 °C for 10 minutes. Dip cooked chicken chunks in half the yogurt and crushed oats.",
  "Add chicken to the tray and bake for another 16 minutes until crisp and 74 °C inside. Grate cucumber and garlic into the reserved yogurt for dipping.")
 add("h329", "takeaway", "Greek", "Loaded Greek sweet potato fries",
  "https://www.bbcgoodfood.com/recipes/greek-loaded-fries",
  "sweetPotato170 chickpeas120 cucumber100 tomato100 yogurt120 oregano1 garlic4 oliveOil5 lemon12", 30,
  "Slice sweet potato into thin wedges and toss with chickpeas, oil and oregano. Roast at 220 °C for 30 minutes, turning halfway.",
  "Pile on chopped cucumber and tomato and drizzle with yogurt mixed with garlic and lemon.")

 // snack
 add("h330", "snack", "Mediterranean", "Paprika chickpea crunch with cucumber",
  "https://www.bbcgoodfood.com/recipes/roasted-chickpeas",
  "chickpeas90 oliveOil3 paprika1 cucumber85", 32,
  "Pat chickpeas very dry and roll in oil. Roast at 205 °C for 30–32 minutes, shaking twice until crisp.",
  "Dust with paprika and cool uncovered. Serve with chilled cucumber spears.")
 add("h331", "snack", "Italian", "Rosemary butter bean crisps with tomato",
  "https://www.skinnytaste.com/crispy-butter-beans/",
  "butterBeans100 oliveOil3 rosemary1 tomato95", 32,
  "Dry the cooked beans gently and separate on a parchment-lined tray. Toss with oil and crushed rosemary.",
  "Roast at 205 °C for 25–32 minutes until crunchy, shaking twice. Serve alongside tomato wedges.")
 add("h332", "snack", "American", "Cumin kale crisps with lemon yogurt",
  "https://www.bbcgoodfood.com/recipes/spiced-kale-crisps",
  "kale100 oliveOil4 cumin1 yogurt75 lemon10", 16,
  "Strip kale from thick stems, dry thoroughly and massage with oil and cumin. Spread in a single layer.",
  "Bake at 145 °C for 12–16 minutes until brittle. Cool and dip in lemon yogurt.")
 add("h333", "snack", "Italian", "Parmesan kale chips with radish",
  "https://www.skinnytaste.com/baked-parmesan-kale-chips/",
  "kale90 parmesan10 oliveOil3 radish80", 15,
  "Dry bite-size kale leaves, massage with oil and dust with finely grated parmesan.",
  "Bake in a single layer at 150 °C for 12–15 minutes until crisp. Serve with radish slices.")
 add("h334", "snack", "British", "Apple rings with cinnamon yogurt",
  "https://www.bbcgoodfood.com/recipes/apple-crisps",
  "apple160 cinnamon1 yogurt100 walnuts8", 100,
  "Core and thinly slice the apple. Dust with cinnamon and bake at 110 °C on parchment for 90–100 minutes, turning halfway.",
  "Cool until crisp. Dip in yogurt and chopped walnuts.")
 add("h335", "snack", "American", "Apple & pumpkin seed trail mix",
  "https://www.bbcgoodfood.com/recipes/picnic-trail-mix",
  "apple110 pumpkin15 almonds12 popcorn12", 4,
  "Dry-toast almonds and pumpkin seeds over medium-low heat until fragrant, then cool.",
  "Toss with air-popped popcorn. Serve the apple in crisp wedges alongside to keep the mix dry.")
 add("h336", "snack", "Mediterranean", "Cinnamon apricot crunch cups",
  "https://www.bbcgoodfood.com/recipes/cinnamon-apricot-trail-mix",
  "apricot120 almonds15 oats18 cinnamon1 yogurt60", 6,
  "Toast oats and chopped almonds in a dry pan until golden. Cool and stir in cinnamon.",
  "Spoon yogurt into halved pitted apricots and coat the tops with the crunch.")
 add("h337", "snack", "American", "Dill popcorn with crunchy celery",
  "https://www.skinnytaste.com/ranch-popcorn/",
  "popcorn25 oliveOil3 dill4 garlic2 celery90 yogurt60", 0,
  "Toss freshly air-popped popcorn with oil and finely chopped dill.",
  "Stir grated garlic into yogurt. Serve with celery sticks alongside the popcorn.")
 add("h338", "snack", "American", "Cocoa popcorn trail mix with berries",
  "https://www.bbcgoodfood.com/recipes/christmas-popcorn-trail-mix",
  "popcorn18 cocoa3 walnuts12 raspberry75 pumpkin8", 0,
  "Chop walnuts and shake them with popcorn, cocoa and pumpkin seeds in a covered bowl.",
  "Serve with raspberries in a separate cup to preserve the crunch.")
 add("h339", "snack", "Japanese", "Garlic chili edamame with sesame cucumber",
  "https://www.skinnytaste.com/spicy-garlic-edamame/",
  "edamame100 cucumber90 sesame6 garlic3 chili1 oliveOil3", 8,
  "Pat shelled edamame dry and pan-roast in oil, stirring until the edges blister. Add garlic and chili for the final minute.",
  "Toss with toasted sesame and serve with thick crunchy cucumber slices.")
 add("h340", "snack", "Japanese", "Edamame hummus & carrot sticks",
  "https://www.skinnytaste.com/edamame-hummus/",
  "edamame90 carrot110 lime15 garlic2 sesame6 water25", 0,
  "Blend chilled cooked edamame with garlic, lime juice, sesame and water until thick.",
  "Cut carrots into long crunchy sticks and use them to scoop the dip.")
 add("h341", "snack", "Mexican", "Guacamole with chili corn chips",
  "https://www.bbcgoodfood.com/recipes/great-guacamole",
  "avocado55 tortilla40 tomato70 lime12 jalapeno5 blackBeans45", 12,
  "Cut tortillas into wedges and bake at 190 °C until golden and crisp, 10–12 minutes.",
  "Mash avocado with lime, minced chili and beans. Fold in diced tomato and serve with chips.")
 add("h342", "snack", "Nordic", "Salmon cucumber rounds with crunchy radish",
  "https://www.skinnytaste.com/smoked-salmon-cucumber-bites/",
  "salmon55 cucumber130 radish85 dill4 yogurt35 flax6", 0,
  "Flake chilled cooked salmon with yogurt, dill and ground flax. Slice cucumber into thick discs.",
  "Spoon the salmon onto each disc and top with paper-thin radish slices.")
 add("h343", "snack", "American", "Frozen strawberry almond yogurt bark",
  "https://www.skinnytaste.com/strawberry-yogurt-bark/",
  "strawberry90 yogurt135 almonds14 flax6", 0,
  "Spread yogurt 5 mm thick on parchment. Press in sliced strawberries, chopped almonds and ground flax.",
  "Freeze for at least 3 hours. Snap into shards and eat straight from the freezer.")
 add("h344", "snack", "British", "Cinnamon berry granola shards",
  "https://www.bbcgoodfood.com/recipes/cinnamon-berry-granola-bars",
  "oats28 raspberry65 banana60 almonds12 cinnamon1", 28,
  "Mash banana with cinnamon. Fold in oats and chopped almonds. Press into a very thin layer on baking paper.",
  "Bake at 170 °C for 25–28 minutes until golden. Cool completely, snap apart and serve with berries.")
 add("h345", "snack", "Nordic", "Pumpkin flax crackers with cucumber",
  "https://www.bbcgoodfood.com/recipes/rye-pumpkin-seed-crackers",
  "pumpkin15 flax12 sesame6 cucumber100 yogurt45 water50", 38,
  "Mix ground flax with water and rest for 10 minutes. Stir in seeds and spread very thinly on parchment.",
  "Bake at 160 °C for 35–38 minutes until dry and crisp. Cool and break into crackers for cucumber and yogurt.")
 add("h346", "snack", "Italian", "Sesame parmesan crisps with pear",
  "https://www.skinnytaste.com/everything-parmesan-crisps/",
  "parmesan15 sesame6 pear130", 8,
  "Make three small, thin piles of grated parmesan and sesame on parchment.",
  "Bake at 190 °C for 6–8 minutes until golden. Let firm up completely and serve with pear slices.")
 add("h347", "snack", "Indian", "Crumbed carrot fries with cumin yogurt",
  "https://www.bbcgoodfood.com/recipes/air-fryer-spiced-carrot-fries",
  "carrot160 oats15 oliveOil4 cumin1 yogurt85", 24,
  "Cut carrots into thin fries. Roll in oil and finely crushed oats and spread out on a tray.",
  "Bake at 215 °C for 22–24 minutes, turning once until crisp-edged. Dip in yogurt mixed with toasted cumin.")
 add("h348", "snack", "Mexican", "Chili lime pepitas with radish coins",
  "https://www.bbcgoodfood.com/recipes/roasted-pumpkin-seeds",
  "pumpkin25 radish110 lime10 chili1 carrot60", 6,
  "Toast pumpkin seeds in a dry skillet until they start popping. Sprinkle with chili and cool.",
  "Slice radish and carrot into coins, squeeze over lime and scatter with the seeds.")
 add("h349", "snack", "American", "Sweet potato chips with dill yogurt",
  "https://www.bbcgoodfood.com/recipes/sweet-potato-chips",
  "sweetPotato130 oliveOil4 dill5 yogurt90 garlic2", 26,
  "Slice sweet potato into thin even rounds, toss in oil and arrange without overlaps.",
  "Bake at 190 °C for 18–26 minutes, turning and removing browned chips as ready. Cool and dip in garlic dill yogurt.")
 add("h350", "snack", "Mexican", "Corn scoops with warm bean dip",
  "https://www.bbcgoodfood.com/recipes/warm-mexican-bean-dip-tortilla-chips",
  "tortilla35 blackBeans80 pepper85 cumin1 lime12", 12,
  "Cut tortilla into triangles and bake at 190 °C for 10–12 minutes until rigid and golden.",
  "Mash hot beans with cumin and lime. Top with finely chopped raw pepper for extra crunch.")
 add("h351", "snack", "Lebanese", "Pomegranate hummus with toasted pita",
  "https://www.bbcgoodfood.com/recipes/spicy-tortilla-chips-with-pomegranate-hummus",
  "chickpeas65 pita30 pomegranate55 lemon12 cumin1 water20", 8,
  "Split pita into thin layers and toast at 180 °C for 7–8 minutes until brittle.",
  "Blend chickpeas, lemon, water and cumin. Press pomegranate seeds into the dip and scoop with pita shards.")
 add("h352", "snack", "Lebanese", "Beet hummus with crisp pita triangles",
  "https://www.bbcgoodfood.com/recipes/beetroot-hummus-crisp-pittas",
  "beet85 chickpeas60 pita30 garlic2 lemon15 water20", 8,
  "Cut pita into triangles and toast at 190 °C for 6–8 minutes until crisp.",
  "Blend the cooked beet with chickpeas, garlic, water and lemon and serve as a bright dip.")
 add("h353", "snack", "Mediterranean", "Fruit skewers with almond crunch dip",
  "https://www.bbcgoodfood.com/recipes/fruity-skewers-with-yogurt-dip",
  "kiwi70 strawberry80 yogurt90 almonds12", 4,
  "Toast chopped almonds for 3–4 minutes in a dry pan. Cool and sprinkle onto yogurt.",
  "Thread kiwi chunks and halved strawberries onto skewers. Dip each bite into the crunchy topping.")
 add("h354", "snack", "Asian", "Crunchy red cabbage & peanut slaw",
  "https://www.bbcgoodfood.com/recipes/crunchy-red-cabbage-slaw",
  "cabbage110 carrot60 peanuts18 lime15 ginger4 mint5", 0,
  "Shave red cabbage thinly and cut carrots into matchsticks. Whisk lime and ginger together.",
  "Toss with torn mint and dress just before serving. Crush roasted peanuts over the top.")
 add("h355", "snack", "British", "Cucumber pea boats with toasted seeds",
  "https://www.bbcgoodfood.com/recipes/cucumber-pea-salad",
  "cucumber150 peas75 mint4 yogurt40 sunflower12", 4,
  "Dry-toast sunflower seeds until golden. Halve cucumber lengthwise and scoop out its watery core.",
  "Roughly crush peas with yogurt and mint, spoon into the cucumber boats and top with seeds.")
 add("h356", "snack", "Indian", "Crunchy chickpea chaat with apple",
  "https://www.bbcgoodfood.com/recipes/crunchy-chickpea-salad",
  "chickpeas70 apple80 onion20 cucumber65 cumin1 lemon15 pumpkin8", 4,
  "Toast cumin and pumpkin seeds in a dry skillet until fragrant, then let cool.",
  "Chop apple, onion and cucumber finely. Toss with chickpeas, lemon and toasted seeds just before eating.")
 add("h357", "snack", "Middle Eastern", "Sesame cauliflower crunch bites",
  "https://www.bbcgoodfood.com/recipes/roasted-cauliflower",
  "cauliflower160 sesame10 besan18 water30 paprika1 oliveOil3", 26,
  "Whisk gram flour, water and paprika into batter. Dip cauliflower florets and roll in sesame.",
  "Drizzle with oil and bake at 215 °C for 25–26 minutes until the coating is thoroughly cooked and crunchy.")
 add("h358", "snack", "Indian", "Crispy kale chaat with pomegranate",
  "https://www.bbcgoodfood.com/recipes/crispy-kale-leaf-chaat-with-stalk-pakoras-herby-chutney",
  "kale75 oliveOil3 pomegranate60 yogurt85 cumin1 chickpeas45", 16,
  "Dry kale thoroughly, toss with oil and bake at 150 °C for 12–16 minutes until crisp.",
  "Spread cumin yogurt over a plate and add chickpeas and pomegranate. Pile kale on top at the last minute.")
 add("h359", "snack", "British", "Apple, carrot & walnut crunch pots",
  "https://www.bbcgoodfood.com/recipes/crunchy-root-apple-slaw",
  "apple90 carrot80 walnuts14 yogurt75 lemon10", 0,
  "Cut carrot and apple into fine matchsticks and toss with lemon juice.",
  "Layer with yogurt and coarsely broken walnuts so each spoonful has crunch.")
})()
