// Health recipe database. One serving per recipe; the planner scales servings.
// Format (checked by validateRecipe in health/engine.js):
//  id           'h001' style, permanent. Saved plans and favorites use it, so never renumber.
//  title, meal  meal is 'main' (lunch/dinner), 'breakfast' or 'smoothie'
//  style        cuisine or cooking style shown on the card
//  inspiration  the kind of recipe it is modeled on. Recipes are original, not copies of a creator's recipe.
//  targets      tags it is written for; the check fails if the calculated nutrition does not earn them
//  time         active prep and cook minutes
//  ingredients  id from ingredients.js, whole grams g, state matching the foods.js record, household measure
//  steps        method, using only the listed ingredients
//  storage      fridgeDays, freezeMonths (0 = do not freeze), reheat, addFresh (parts to add on the day)
//  note         optional cooking tip
// Tags, nutrition, diets, allergens, reasons and warnings are calculated, never typed in.
const healthRecipes = [
 {id:'h001', title:'Spinach chickpea masala with quinoa', meal:'main', style:'Indian home-style',
  inspiration:'High-protein Indian vegetarian curry', targets:['anemia','cholesterol','constipation'],
  time:{prep:10, cook:20},
  ingredients:[
   {id:'ing_chickpeas', g:170, state:'cooked', measure:'1 cup'},
   {id:'ing_spinach', g:120, state:'raw', measure:'4 packed cups'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_onion', g:60, state:'raw', measure:'½ medium'},
   {id:'ing_garlic', g:6, state:'raw', measure:'2 cloves'},
   {id:'ing_ginger', g:5, state:'raw', measure:'1 tsp grated'},
   {id:'ing_quinoa', g:120, state:'cooked', measure:'⅔ cup'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:80, measure:'⅓ cup'}
  ],
  steps:[
   'Cook the chopped onion, garlic and ginger in 2 tbsp of the water in a covered nonstick pan for 5 minutes, until soft.',
   'Add the chopped tomatoes, turmeric, chili powder and salt. Cook for 6 minutes, mashing, until thick.',
   'Stir in the chickpeas and remaining water. Simmer for 5 minutes, then fold in the spinach until wilted.',
   'Squeeze over the lemon juice and serve with the quinoa.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat covered until steaming hot (74 °C / 165 °F).', addFresh:'Lemon juice after reheating.'}},

 {id:'h002', title:'Lemon herb chicken & lentil prep bowl', meal:'main', style:'Mediterranean meal prep',
  inspiration:'Batch-cooked chicken bowl for the week', targets:['thyroid','insulinResistance','diabetes','weightLoss'],
  time:{prep:15, cook:20},
  ingredients:[
   {id:'ing_chicken', g:110, state:'cooked', measure:'1 small breast, cooked and sliced'},
   {id:'ing_lentils', g:120, state:'cooked', measure:'⅔ cup'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_cucumber', g:80, state:'raw', measure:'⅓ cucumber'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_parsley', g:10, state:'raw', measure:'3 tbsp chopped'},
   {id:'ing_lemon', g:20, state:'raw', measure:'1½ tbsp juice'},
   {id:'ing_greek_yogurt', g:60, state:'raw', measure:'¼ cup'},
   {id:'ing_garlic', g:3, state:'raw', measure:'1 small clove'},
   {id:'ing_oregano', g:1, measure:'½ tsp dried'},
   {id:'ing_black_pepper', g:1, measure:'¼ tsp'}
  ],
  steps:[
   'Rub about 150 g raw chicken breast with half the lemon juice, oregano and black pepper. Bake at 200 °C for 18–22 minutes, until the center reaches 74 °C. Cool and slice.',
   'Stir the crushed garlic and remaining lemon juice into the yogurt.',
   'Toss the lentils with the diced pepper, cucumber, tomato and parsley. Top with the chicken and serve the yogurt on the side.'
  ],
  storage:{fridgeDays:4, freezeMonths:0, reheat:'Serve cold, or warm the chicken and lentils to 74 °C / 165 °F.', addFresh:'Cucumber and yogurt sauce, kept in a separate container.'}},

 {id:'h003', title:'Soya keema with peas & dalia', meal:'main', style:'Indian home-style',
  inspiration:'High-protein vegetarian keema', targets:['insulinResistance','diabetes','energy','calm','highProtein'],
  time:{prep:15, cook:20},
  ingredients:[
   {id:'ing_soya_chunks', g:40, state:'dry', measure:'½ cup dry'},
   {id:'ing_green_peas', g:80, state:'cooked', measure:'½ cup'},
   {id:'ing_tomatoes', g:120, state:'raw', measure:'1 medium'},
   {id:'ing_onion', g:60, state:'raw', measure:'½ medium'},
   {id:'ing_ginger', g:5, state:'raw', measure:'1 tsp grated'},
   {id:'ing_garlic', g:5, state:'raw', measure:'2 small cloves'},
   {id:'ing_dalia_bulgur', g:100, state:'cooked', measure:'½ cup'},
   {id:'ing_greek_yogurt', g:80, state:'raw', measure:'⅓ cup'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:100, measure:'scant ½ cup'}
  ],
  steps:[
   'Soak the soya chunks in hot water for 10 minutes, squeeze dry and pulse to a coarse mince. This soaking water is extra to the water listed.',
   'Cook the chopped onion, ginger and garlic in 2 tbsp of the listed water in a covered pan for 5 minutes.',
   'Add the tomato, turmeric, chili powder and salt and cook until thick. Stir in the soya mince, peas and remaining water and simmer for 8 minutes.',
   'Serve over the warm dalia with yogurt and raw pepper strips.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat the keema and dalia until steaming (74 °C / 165 °F).', addFresh:'Yogurt and pepper strips.'}},

 {id:'h004', title:'Sardine, butter bean & tomato skillet', meal:'main', style:'Mediterranean',
  inspiration:'Pantry fish and bean skillet', targets:['thyroid','anemia','skin','energy'],
  time:{prep:10, cook:15},
  ingredients:[
   {id:'ing_canned_sardines', g:90, state:'drained', measure:'1 can, drained'},
   {id:'ing_white_butter_beans', g:130, state:'cooked', measure:'¾ cup'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_onion', g:40, state:'raw', measure:'⅓ medium'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_garlic', g:3, state:'raw', measure:'1 small clove'},
   {id:'ing_chili_flakes', g:1, measure:'pinch'},
   {id:'ing_water', g:60, measure:'¼ cup'}
  ],
  steps:[
   'Cook the sliced onion, diced pepper and garlic with 2 tbsp of the water in a covered skillet for 5 minutes.',
   'Add the chopped tomatoes, chili flakes and butter beans with the remaining water. Simmer for 6 minutes.',
   'Fold in the spinach, then lay the sardines on top. Cover for 3 minutes to warm through.',
   'Finish with lemon juice and parsley.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Reheat gently until steaming (74 °C / 165 °F).', addFresh:'Lemon juice and parsley.'}},

 {id:'h005', title:'Gram flour spinach chilla with mint yogurt', meal:'breakfast', style:'Indian home-style',
  inspiration:'Savory chickpea-flour pancake', targets:['anemia','diabetes','weightLoss','calm'],
  time:{prep:10, cook:12},
  ingredients:[
   {id:'ing_gram_flour', g:55, state:'dry', measure:'½ cup'},
   {id:'ing_spinach', g:50, state:'raw', measure:'1½ packed cups, chopped'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ medium'},
   {id:'ing_tomatoes', g:50, state:'raw', measure:'½ small'},
   {id:'ing_bell_peppers', g:70, state:'raw', measure:'½ pepper'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 tbsp ground'},
   {id:'ing_greek_yogurt', g:150, state:'raw', measure:'⅔ cup'},
   {id:'ing_mint', g:5, state:'raw', measure:'small handful'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:90, measure:'6 tbsp'}
  ],
  steps:[
   'Whisk the gram flour, ground flax, turmeric, salt and water into a smooth batter. Stir in the chopped spinach, onion and tomato.',
   'Pour half onto a hot nonstick pan and spread thin. Cook for 3 minutes a side until set. Repeat.',
   'Stir the chopped mint into the yogurt and serve with the chillas and raw pepper strips.'
  ],
  storage:{fridgeDays:3, freezeMonths:2, reheat:'Warm in a dry pan until hot (74 °C / 165 °F).', addFresh:'Mint yogurt and pepper strips.'}},

 {id:'h006', title:'Kiwi walnut overnight oats', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'Make-ahead high-protein oats jar', targets:['cholesterol','constipation','calm','thyroid'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_oats', g:45, state:'dry', measure:'½ cup'},
   {id:'ing_greek_yogurt', g:200, state:'raw', measure:'¾ cup + 2 tbsp'},
   {id:'ing_kiwi', g:120, state:'raw', measure:'1½ kiwis'},
   {id:'ing_walnuts', g:12, state:'raw', measure:'1½ tbsp chopped'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 tbsp ground'},
   {id:'ing_water', g:70, measure:'5 tbsp'}
  ],
  steps:[
   'Stir the oats, ground flax, yogurt and water together in a jar. Cover and refrigerate overnight.',
   'In the morning, top with the diced kiwi and walnuts.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Kiwi and walnuts on the day.'}},

 {id:'h007', title:'Green kiwi spinach smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Green protein smoothie', targets:['anemia','skin','weightLoss','calm'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_kiwi', g:120, state:'raw', measure:'1½ kiwis'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_banana', g:60, state:'raw', measure:'½ small'},
   {id:'ing_greek_yogurt', g:170, state:'raw', measure:'¾ cup'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1 heaped tbsp ground'},
   {id:'ing_mint', g:3, state:'raw', measure:'6 leaves'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Put the water and yogurt in the blender first, then the spinach, kiwi, banana, flax and mint.',
   'Blend until smooth and drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. You can freeze the fruit, spinach and mint as smoothie packs.'}},

 {id:'h008', title:'Peanut banana oat smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Peanut butter banana protein shake', targets:['weightGain','energy','calm'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_banana', g:110, state:'raw', measure:'1 medium'},
   {id:'ing_peanuts', g:30, state:'raw', measure:'3 tbsp'},
   {id:'ing_oats', g:35, state:'dry', measure:'⅓ cup'},
   {id:'ing_greek_yogurt', g:200, state:'raw', measure:'¾ cup + 2 tbsp'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 tbsp ground'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Blend the peanuts and oats with the water until fine.',
   'Add the yogurt, banana and flax and blend until smooth. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. You can freeze sliced banana ahead.'}},

 // Batch 1: lunch/dinner mains for hypothyroidism and anemia
 {id:'h009', title:'Goan prawn & black-eyed bean curry', meal:'main', style:'Indian coastal',
  inspiration:'Light coconut prawn curry', targets:['thyroid','anemia'],
  time:{prep:10, cook:20},
  ingredients:[
   {id:'ing_shrimps_prawns', g:100, state:'cooked', measure:'about 12 medium, cooked and peeled'},
   {id:'ing_black_eyed_beans', g:120, state:'cooked', measure:'¾ cup'},
   {id:'ing_coconut_milk', g:30, state:'raw', measure:'2 tbsp'},
   {id:'ing_tomatoes', g:120, state:'raw', measure:'1 medium'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_rice', g:90, state:'cooked', measure:'½ cup'},
   {id:'ing_lime', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:100, measure:'scant ½ cup'}
  ],
  steps:[
   'Cook the chopped onion, garlic and ginger with 2 tbsp of the water in a covered pan for 5 minutes, until soft.',
   'Add the chopped tomato, turmeric, chili powder and salt. Cook for 5 minutes until thick, then stir in the black-eyed beans, coconut milk and remaining water. Simmer for 5 minutes.',
   'Add the prawns and spinach and cook for 2–3 minutes, just until the prawns are hot and the spinach wilts.',
   'Finish with lime juice and serve with the rice.'
  ],
  storage:{fridgeDays:3, freezeMonths:2, reheat:'Reheat the curry and rice until steaming (74 °C / 165 °F). Do not reheat more than once.', addFresh:'Lime juice.'}},

 {id:'h010', title:'Egg & white bean shakshuka', meal:'main', style:'Middle Eastern',
  inspiration:'One-pan eggs in spiced tomato sauce', targets:['thyroid','anemia'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_eggs', g:100, state:'cooked', measure:'2 eggs'},
   {id:'ing_white_beans', g:120, state:'cooked', measure:'¾ cup'},
   {id:'ing_tomatoes', g:200, state:'raw', measure:'2 small'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_spinach', g:50, state:'raw', measure:'1½ packed cups'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_wheat_flour', g:30, state:'dry', measure:'¼ cup, for 1 small flatbread'},
   {id:'ing_chili_flakes', g:1, measure:'pinch'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:80, measure:'⅓ cup'}
  ],
  steps:[
   'Mix the flour with about 2 tbsp of the water into a soft dough. Roll thin and cook in a dry pan for 1 minute a side.',
   'Cook the sliced onion, pepper and garlic with the remaining water in a covered skillet for 6 minutes. Add the chopped tomatoes, chili flakes and salt and simmer for 10 minutes until thick.',
   'Stir in the white beans and spinach. Make two wells, crack in the eggs, cover and cook for 6–8 minutes until the whites are set and the yolks are firm.',
   'Scatter with parsley and serve with the flatbread.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Batch-cook the sauce. Reheat it until bubbling and cook the eggs fresh.', addFresh:'Eggs, parsley and flatbread.'}},

 {id:'h011', title:'Tandoori yogurt chicken with chickpea spinach', meal:'main', style:'Indian home-style',
  inspiration:'High-protein tandoori chicken meal prep', targets:['thyroid','anemia'],
  time:{prep:15, cook:25},
  ingredients:[
   {id:'ing_chicken', g:110, state:'cooked', measure:'1 small breast, cooked'},
   {id:'ing_greek_yogurt', g:60, state:'raw', measure:'¼ cup'},
   {id:'ing_chickpeas', g:120, state:'cooked', measure:'¾ cup'},
   {id:'ing_spinach', g:80, state:'raw', measure:'2½ packed cups'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:40, state:'raw', measure:'⅓ small'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_tandoori_masala', g:3, measure:'1 tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Mix the yogurt, tandoori masala, half the garlic and ginger, half the lemon juice and the salt. Coat about 150 g raw chicken breast and marinate for at least 30 minutes.',
   'Bake on a lined tray at 220 °C for 18–22 minutes, until the center reaches 74 °C.',
   'Meanwhile cook the onion with the remaining garlic and ginger in a splash of water for 4 minutes. Add the tomato and chickpeas and cook for 5 minutes, then fold in the spinach until wilted.',
   'Slice the chicken over the chickpea spinach and squeeze over the remaining lemon juice.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat covered until steaming (74 °C / 165 °F).', addFresh:'Lemon juice.'}},

 {id:'h012', title:'Sardine spaghetti with broccolini', meal:'main', style:'Italian',
  inspiration:'Pantry pasta with tinned fish', targets:['thyroid','anemia'],
  time:{prep:5, cook:15},
  ingredients:[
   {id:'ing_canned_sardines', g:85, state:'drained', measure:'1 small can, drained'},
   {id:'ing_spaghetti', g:140, state:'cooked', measure:'1 cup cooked (about 55 g dry)'},
   {id:'ing_broccolini', g:120, state:'raw', measure:'6–8 stems'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'8 cherry tomatoes'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_chili_flakes', g:1, measure:'pinch'}
  ],
  steps:[
   'Cook the spaghetti in unsalted water, adding the broccolini for the last 3 minutes. Reserve 3 tbsp of the cooking water and drain.',
   'Warm the sliced garlic, chili flakes and halved tomatoes with the reserved water in the pan for 3 minutes.',
   'Add the spaghetti and broccolini, then flake in the sardines and toss gently until hot.',
   'Finish with lemon juice and parsley.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Reheat with a splash of water until steaming (74 °C / 165 °F).', addFresh:'Lemon juice and parsley.'}},

 {id:'h013', title:'Rajma with sunflower raita & rice', meal:'main', style:'Punjabi home-style',
  inspiration:'Classic rajma chawal, lighter', targets:['thyroid','anemia'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_kidney_beans', g:170, state:'cooked', measure:'1 cup'},
   {id:'ing_rice', g:100, state:'cooked', measure:'⅔ cup'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_greek_yogurt', g:100, state:'raw', measure:'⅓ cup + 1 tbsp'},
   {id:'ing_sunflower_seeds', g:15, state:'raw', measure:'1½ tbsp'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Cook the chopped onion, garlic and ginger with 2 tbsp of the water in a covered pan for 6 minutes.',
   'Add the chopped tomato, chili powder and salt and cook for 8 minutes until it breaks down.',
   'Add the kidney beans and remaining water. Simmer for 10 minutes, mashing a few beans to thicken.',
   'Stir the toasted sunflower seeds into the yogurt. Serve the rajma over the rice with the raita and raw pepper strips.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat the rajma and rice until steaming (74 °C / 165 °F).', addFresh:'Sunflower raita and pepper strips.'}},

 {id:'h014', title:'Drumstick & red lentil sambar with rice', meal:'main', style:'South Indian',
  inspiration:'Everyday vegetable sambar', targets:['anemia'],
  time:{prep:10, cook:30},
  ingredients:[
   {id:'ing_red_lentils', g:60, state:'dry', measure:'⅓ cup dry'},
   {id:'ing_moringa_drumstick', g:80, state:'cooked', measure:'1 drumstick, cut in 5 cm pieces'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:40, state:'raw', measure:'⅓ small'},
   {id:'ing_spinach', g:40, state:'raw', measure:'1⅓ packed cups'},
   {id:'ing_rice', g:100, state:'cooked', measure:'⅔ cup'},
   {id:'ing_greek_yogurt', g:80, state:'raw', measure:'⅓ cup'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:400, measure:'1⅔ cups'}
  ],
  steps:[
   'Rinse the red lentils and simmer with the turmeric and 300 ml of the water for 15 minutes, until soft. Whisk smooth.',
   'Simmer the drumstick pieces, onion and tomato in the remaining water for 10 minutes until tender.',
   'Combine with the lentils, add the chili powder, salt and spinach, and simmer for 3 minutes.',
   'Finish with lemon juice. Serve with the rice and yogurt.'
  ],
  note:'Scrape the soft flesh from the drumstick pieces with your teeth and leave the fibrous skin.',
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F), adding water if thick.', addFresh:'Lemon juice and yogurt.'}},

 {id:'h015', title:'Bitter gourd chickpea stir-fry with roti', meal:'main', style:'Indian home-style',
  inspiration:'Karela sabzi with whole-wheat roti', targets:['thyroid','anemia'],
  time:{prep:15, cook:20},
  ingredients:[
   {id:'ing_bitter_gourd', g:120, state:'cooked', measure:'1 medium, sliced'},
   {id:'ing_chickpeas', g:150, state:'cooked', measure:'¾ cup + 2 tbsp'},
   {id:'ing_wheat_flour', g:45, state:'dry', measure:'6 tbsp, for 2 small rotis'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_greek_yogurt', g:100, state:'raw', measure:'⅓ cup + 1 tbsp'},
   {id:'ing_bell_peppers', g:70, state:'raw', measure:'½ pepper'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:100, measure:'scant ½ cup'}
  ],
  steps:[
   'Knead the flour with about 3 tbsp of the water into a soft dough. Rest for 10 minutes, roll two thin rotis and cook on a hot dry pan for 1 minute a side.',
   'Simmer the sliced bitter gourd in the remaining water for 6 minutes, then drain.',
   'Cook the sliced onion in a dry nonstick pan with a splash of water for 4 minutes. Add the bitter gourd, chickpeas, tomato, turmeric, chili powder and salt. Stir-fry for 8 minutes until the gourd browns at the edges.',
   'Serve with the rotis, yogurt and raw pepper strips.'
  ],
  note:'Rubbing the sliced gourd with a pinch of the salt and squeezing after 10 minutes reduces bitterness.',
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat the stir-fry until hot (74 °C / 165 °F). Warm rotis in a dry pan.', addFresh:'Yogurt and pepper strips.'}},

 {id:'h016', title:'Sesame chicken & broccolini buckwheat bowl', meal:'main', style:'Asian-inspired meal prep',
  inspiration:'Ginger sesame chicken bowl', targets:['thyroid','anemia'],
  time:{prep:10, cook:20},
  ingredients:[
   {id:'ing_chicken', g:110, state:'cooked', measure:'1 small breast, cooked'},
   {id:'ing_buckwheat', g:120, state:'cooked', measure:'⅔ cup'},
   {id:'ing_broccolini', g:120, state:'raw', measure:'6–8 stems'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_sesame_seeds', g:10, state:'raw', measure:'1 tbsp'},
   {id:'ing_ginger', g:5, state:'raw', measure:'1 tsp grated'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_lime', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_soy_sauce', g:5, state:'raw', measure:'1 tsp'}
  ],
  steps:[
   'Bake about 150 g raw chicken breast at 200 °C for 18–22 minutes, until the center reaches 74 °C. Rest and slice.',
   'Steam the broccolini for 4 minutes. Toast the sesame seeds in a dry pan.',
   'Mix the grated ginger, crushed garlic, soy sauce and lime juice.',
   'Layer the buckwheat, broccolini, sliced pepper and chicken. Spoon over the dressing and scatter with sesame seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:0, reheat:'Eat cold, or warm the chicken, buckwheat and broccolini to 74 °C / 165 °F.', addFresh:'Dressing and sesame seeds, kept separate.'}},

 {id:'h017', title:'Egg bhurji with peas & roti', meal:'main', style:'Indian home-style',
  inspiration:'Masala scrambled eggs', targets:['thyroid','anemia'],
  time:{prep:10, cook:15},
  ingredients:[
   {id:'ing_eggs', g:100, state:'cooked', measure:'2 eggs'},
   {id:'ing_green_peas', g:100, state:'cooked', measure:'⅔ cup'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_wheat_flour', g:45, state:'dry', measure:'6 tbsp, for 2 small rotis'},
   {id:'ing_spinach', g:40, state:'raw', measure:'1⅓ packed cups'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:60, measure:'¼ cup'}
  ],
  steps:[
   'Knead the flour with about 3 tbsp of the water. Rest, roll two thin rotis and cook on a hot dry pan for 1 minute a side.',
   'Cook the onion and diced pepper with the remaining water in a covered nonstick pan for 5 minutes. Add the tomato, turmeric, chili powder, salt, peas and chopped spinach and cook for 4 minutes.',
   'Pour in the beaten eggs and stir over low heat until fully set, about 3 minutes.',
   'Serve with the rotis.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Best fresh. Reheat leftovers until steaming (74 °C / 165 °F).', addFresh:'Cook the eggs on the day; the pea masala can be made ahead.'}},

 {id:'h018', title:'Chicken souvlaki white bean bowl', meal:'main', style:'Greek meal prep',
  inspiration:'Lemon oregano chicken with tzatziki', targets:['thyroid','anemia'],
  time:{prep:15, cook:20},
  ingredients:[
   {id:'ing_chicken', g:110, state:'cooked', measure:'1 small breast, cooked'},
   {id:'ing_white_beans', g:110, state:'cooked', measure:'⅔ cup'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_cucumber', g:80, state:'raw', measure:'⅓ cucumber'},
   {id:'ing_bell_peppers', g:60, state:'raw', measure:'⅓ pepper'},
   {id:'ing_greek_yogurt', g:70, state:'raw', measure:'¼ cup + 1 tbsp'},
   {id:'ing_lemon', g:20, state:'raw', measure:'1½ tbsp juice'},
   {id:'ing_parsley', g:10, state:'raw', measure:'3 tbsp chopped'},
   {id:'ing_garlic', g:3, state:'raw', measure:'1 small clove'},
   {id:'ing_oregano', g:1, measure:'½ tsp dried'}
  ],
  steps:[
   'Toss about 150 g raw chicken breast, cut in chunks, with half the lemon juice and the oregano. Thread on skewers or spread on a tray and bake at 220 °C for 15–18 minutes, until the center reaches 74 °C.',
   'Grate a third of the cucumber and squeeze dry. Stir into the yogurt with the crushed garlic.',
   'Toss the white beans with the diced tomato, remaining cucumber, pepper, parsley and remaining lemon juice.',
   'Top the beans with the chicken and serve with the tzatziki.'
  ],
  storage:{fridgeDays:4, freezeMonths:0, reheat:'Eat cold, or warm the chicken to 74 °C / 165 °F.', addFresh:'Tzatziki, kept separate.'}},

 {id:'h019', title:'Lemon prawn & asparagus pasta', meal:'main', style:'Italian',
  inspiration:'Quick lemon garlic prawn pasta', targets:['thyroid','anemia'],
  time:{prep:10, cook:15},
  ingredients:[
   {id:'ing_shrimps_prawns', g:110, state:'cooked', measure:'about 14 medium, cooked and peeled'},
   {id:'ing_penne_pasta', g:130, state:'cooked', measure:'1 cup cooked (about 50 g dry)'},
   {id:'ing_asparagus', g:120, state:'cooked', measure:'8 spears'},
   {id:'ing_green_peas', g:70, state:'cooked', measure:'½ cup'},
   {id:'ing_spinach', g:50, state:'raw', measure:'1½ packed cups'},
   {id:'ing_lemon', g:20, state:'raw', measure:'1½ tbsp juice'},
   {id:'ing_parmesan_flakes', g:8, state:'raw', measure:'1 tbsp flakes'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_chili_flakes', g:1, measure:'pinch'}
  ],
  steps:[
   'Cook the penne in unsalted water, adding the asparagus pieces and peas for the last 3 minutes. Reserve 3 tbsp of the cooking water and drain.',
   'Warm the sliced garlic and chili flakes in the reserved water, then add the prawns and spinach for 2 minutes until hot.',
   'Toss in the pasta, asparagus and peas with the lemon juice.',
   'Finish with parmesan and parsley.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Reheat with a splash of water until steaming (74 °C / 165 °F).', addFresh:'Parmesan, parsley and lemon juice.'}},

 {id:'h020', title:'Lentil spinach soup with yogurt & sunflower seeds', meal:'main', style:'Mediterranean',
  inspiration:'Hearty lentil and greens soup', targets:['thyroid','anemia'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_lentils', g:200, state:'cooked', measure:'1 cup + 3 tbsp'},
   {id:'ing_spinach', g:80, state:'raw', measure:'2½ packed cups'},
   {id:'ing_carrots', g:80, state:'raw', measure:'1 medium'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_greek_yogurt', g:100, state:'raw', measure:'⅓ cup + 1 tbsp'},
   {id:'ing_sunflower_seeds', g:15, state:'raw', measure:'1½ tbsp'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:300, measure:'1¼ cups'}
  ],
  steps:[
   'Simmer the diced onion, carrot and garlic in 100 ml of the water, covered, for 8 minutes.',
   'Add the chopped tomato, lentils, salt and remaining water. Simmer for 10 minutes, then blend half the soup for a creamy texture.',
   'Stir in the spinach until wilted and add the lemon juice.',
   'Serve topped with yogurt and toasted sunflower seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Yogurt, sunflower seeds and lemon juice.'}},

 {id:'h021', title:'Lobia spinach curry with rice & raita', meal:'main', style:'North Indian',
  inspiration:'Black-eyed bean curry', targets:['thyroid','anemia'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_black_eyed_beans', g:170, state:'cooked', measure:'1 cup'},
   {id:'ing_spinach', g:80, state:'raw', measure:'2½ packed cups'},
   {id:'ing_tomatoes', g:120, state:'raw', measure:'1 medium'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_rice', g:90, state:'cooked', measure:'½ cup'},
   {id:'ing_greek_yogurt', g:100, state:'raw', measure:'⅓ cup + 1 tbsp'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Cook the chopped onion, garlic and ginger with 2 tbsp of the water in a covered pan for 6 minutes.',
   'Add the tomato, chili powder and salt and cook for 6 minutes. Add the black-eyed beans and remaining water and simmer for 8 minutes.',
   'Stir in the chopped spinach until wilted and finish with lemon juice.',
   'Serve with the rice and yogurt.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat the curry and rice until steaming (74 °C / 165 °F).', addFresh:'Yogurt and lemon juice.'}},

 {id:'h022', title:'Chicken masoor dal with spinach', meal:'main', style:'Indian home-style',
  inspiration:'Chicken and lentil one-pot', targets:['thyroid','anemia'],
  time:{prep:10, cook:30},
  ingredients:[
   {id:'ing_chicken', g:90, state:'cooked', measure:'¾ cup diced, cooked'},
   {id:'ing_red_lentils', g:45, state:'dry', measure:'¼ cup dry'},
   {id:'ing_spinach', g:80, state:'raw', measure:'2½ packed cups'},
   {id:'ing_tomatoes', g:120, state:'raw', measure:'1 medium'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_bell_peppers', g:60, state:'raw', measure:'⅓ pepper'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:300, measure:'1¼ cups'}
  ],
  steps:[
   'Cook about 120 g diced raw chicken breast with the onion, garlic and ginger and 3 tbsp of the water in a covered pan for 8 minutes.',
   'Add the rinsed lentils, tomato, turmeric, salt and remaining water. Simmer for 15 minutes, until the lentils collapse and the chicken reaches 74 °C.',
   'Stir in the spinach until wilted and add the lemon juice.',
   'Serve with raw pepper strips.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F), adding water if thick.', addFresh:'Lemon juice and pepper strips.'}},

 {id:'h023', title:'Tuna & quinoa stuffed peppers', meal:'main', style:'Mediterranean',
  inspiration:'Oven-baked stuffed peppers', targets:['thyroid','anemia'],
  time:{prep:15, cook:25},
  ingredients:[
   {id:'ing_canned_tuna', g:90, state:'drained', measure:'1 small can, drained'},
   {id:'ing_quinoa', g:120, state:'cooked', measure:'⅔ cup'},
   {id:'ing_bell_peppers', g:200, state:'raw', measure:'1 large pepper'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_greek_yogurt', g:60, state:'raw', measure:'¼ cup'},
   {id:'ing_spinach', g:40, state:'raw', measure:'1⅓ packed cups'}
  ],
  steps:[
   'Halve and deseed the pepper.',
   'Mix the tuna, quinoa, diced tomato, finely chopped onion, chopped spinach, parsley and lemon juice.',
   'Pack into the pepper halves, cover and bake with 2 tbsp water in the dish at 190 °C for 25 minutes, until the pepper is tender.',
   'Serve with the yogurt.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Reheat covered until steaming (74 °C / 165 °F).', addFresh:'Yogurt.'}},

 {id:'h024', title:'Edamame mushroom buckwheat stir-fry', meal:'main', style:'Asian-inspired',
  inspiration:'Vegan protein stir-fry', targets:['anemia'],
  time:{prep:10, cook:15},
  ingredients:[
   {id:'ing_edamame', g:120, state:'cooked', measure:'¾ cup shelled'},
   {id:'ing_mushrooms', g:120, state:'cooked', measure:'1½ cups sliced'},
   {id:'ing_buckwheat', g:120, state:'cooked', measure:'⅔ cup'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_broccolini', g:80, state:'raw', measure:'4–5 stems'},
   {id:'ing_pumpkin_seeds', g:12, state:'raw', measure:'1 tbsp'},
   {id:'ing_ginger', g:5, state:'raw', measure:'1 tsp grated'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_lime', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_soy_sauce', g:5, state:'raw', measure:'1 tsp'},
   {id:'ing_water', g:40, measure:'3 tbsp'}
  ],
  steps:[
   'Cook the sliced mushrooms in a dry nonstick pan over high heat for 5 minutes, until browned.',
   'Add the broccolini, sliced pepper, ginger, garlic and water. Cover and steam for 3 minutes.',
   'Add the edamame and buckwheat and stir-fry for 3 minutes until hot.',
   'Toss with the soy sauce and lime juice and top with pumpkin seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat in a pan until steaming (74 °C / 165 °F).', addFresh:'Lime juice and pumpkin seeds.'}},

 {id:'h025', title:'Black-eyed bean burrito bowl', meal:'main', style:'Mexican-inspired',
  inspiration:'Vegetarian burrito bowl meal prep', targets:['thyroid','anemia'],
  time:{prep:15, cook:10},
  ingredients:[
   {id:'ing_black_eyed_beans', g:150, state:'cooked', measure:'¾ cup + 2 tbsp'},
   {id:'ing_rice', g:80, state:'cooked', measure:'½ cup'},
   {id:'ing_sweet_corn', g:60, state:'cooked', measure:'⅓ cup'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_avocado', g:40, state:'raw', measure:'¼ avocado'},
   {id:'ing_greek_yogurt', g:80, state:'raw', measure:'⅓ cup'},
   {id:'ing_sunflower_seeds', g:12, state:'raw', measure:'1 tbsp'},
   {id:'ing_lime', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_jalapeno', g:6, state:'raw', measure:'½ small'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Warm the black-eyed beans and corn with a splash of water and the salt.',
   'Make a salsa with the diced tomato, onion, jalapeño and half the lime juice.',
   'Stir the remaining lime juice into the yogurt.',
   'Layer the rice, beans and corn, sliced pepper, salsa and sliced avocado. Top with lime yogurt and sunflower seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:0, reheat:'Warm the rice and beans until steaming (74 °C / 165 °F); keep the rest cold.', addFresh:'Avocado, salsa and lime yogurt.'}},

 {id:'h026', title:'Prawn chickpea saag', meal:'main', style:'North Indian',
  inspiration:'Spinach curry with prawns', targets:['thyroid','anemia'],
  time:{prep:10, cook:20},
  ingredients:[
   {id:'ing_shrimps_prawns', g:100, state:'cooked', measure:'about 12 medium, cooked and peeled'},
   {id:'ing_chickpeas', g:120, state:'cooked', measure:'¾ cup'},
   {id:'ing_spinach', g:120, state:'raw', measure:'4 packed cups'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_greek_yogurt', g:50, state:'raw', measure:'3 tbsp'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:80, measure:'⅓ cup'}
  ],
  steps:[
   'Wilt the spinach with 2 tbsp of the water in a covered pan, then blend to a purée.',
   'Cook the onion, garlic and ginger with the remaining water for 5 minutes. Add the tomato, turmeric, chili powder and salt and cook for 5 minutes.',
   'Stir in the spinach purée and chickpeas and simmer for 5 minutes. Add the prawns for the last 2 minutes, just to heat through.',
   'Off the heat, swirl in the yogurt and add lemon juice.'
  ],
  storage:{fridgeDays:3, freezeMonths:2, reheat:'Reheat gently until steaming (74 °C / 165 °F). Do not boil after adding yogurt.', addFresh:'Yogurt and lemon juice.'}},

 {id:'h027', title:'Egg & potato spinach curry', meal:'main', style:'Indian home-style',
  inspiration:'Anda aloo palak', targets:['thyroid','anemia'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_eggs', g:100, state:'cooked', measure:'2 hard-boiled eggs'},
   {id:'ing_potatoes', g:150, state:'cooked', measure:'1 medium, boiled'},
   {id:'ing_spinach', g:100, state:'raw', measure:'3⅓ packed cups'},
   {id:'ing_tomatoes', g:120, state:'raw', measure:'1 medium'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_green_peas', g:60, state:'cooked', measure:'⅓ cup'},
   {id:'ing_greek_yogurt', g:80, state:'raw', measure:'⅓ cup'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_curry_powder', g:2, measure:'¾ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:100, measure:'scant ½ cup'}
  ],
  steps:[
   'Cook the onion, garlic and ginger with 2 tbsp of the water in a covered pan for 5 minutes. Add the tomato, curry powder and salt and cook for 5 minutes.',
   'Add the cubed potato, peas and remaining water and simmer for 6 minutes.',
   'Stir in the spinach until wilted, then add the halved eggs and warm for 2 minutes.',
   'Finish with lemon juice and serve with the yogurt.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Yogurt and lemon juice.'}},

 {id:'h028', title:'Tuna, white bean & pepper salad', meal:'main', style:'Mediterranean',
  inspiration:'No-cook pantry salad', targets:['thyroid','anemia'],
  time:{prep:10, cook:0},
  ingredients:[
   {id:'ing_canned_tuna', g:90, state:'drained', measure:'1 small can, drained'},
   {id:'ing_white_beans', g:120, state:'cooked', measure:'¾ cup'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'8 cherry tomatoes'},
   {id:'ing_cucumber', g:70, state:'raw', measure:'¼ cucumber'},
   {id:'ing_spinach', g:50, state:'raw', measure:'1½ packed cups'},
   {id:'ing_parsley', g:10, state:'raw', measure:'3 tbsp chopped'},
   {id:'ing_lemon', g:20, state:'raw', measure:'1½ tbsp juice'},
   {id:'ing_sunflower_seeds', g:10, state:'raw', measure:'1 tbsp'}
  ],
  steps:[
   'Toss the white beans with the diced pepper, halved tomatoes, cucumber and parsley.',
   'Add the spinach and flake the tuna over the top.',
   'Dress with lemon juice and scatter with sunflower seeds.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Spinach, lemon juice and seeds, kept separate until serving.'}},

 // Batch 2: lunch/dinner mains for insulin resistance and pre-diabetes/diabetes
 {id:'h029', title:'Chicken fajita bean bowl', meal:'main', style:'Mexican-inspired meal prep',
  inspiration:'Sheet-pan chicken fajitas without the tortilla', targets:['insulinResistance','diabetes','bloodPressure','thyroid'],
  time:{prep:15, cook:20},
  ingredients:[
   {id:'ing_chicken', g:100, state:'cooked', measure:'1 small breast, cooked'},
   {id:'ing_kidney_beans', g:130, state:'cooked', measure:'¾ cup'},
   {id:'ing_bell_peppers', g:150, state:'raw', measure:'1 pepper'},
   {id:'ing_onion', g:60, state:'raw', measure:'½ medium'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_avocado', g:40, state:'raw', measure:'¼ avocado'},
   {id:'ing_greek_yogurt', g:60, state:'raw', measure:'¼ cup'},
   {id:'ing_lime', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_jalapeno', g:5, state:'raw', measure:'½ small'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Slice about 135 g raw chicken breast, the pepper and the onion into strips. Toss with half the lime juice and the salt and roast on a lined tray at 220 °C for 18–20 minutes, until the chicken reaches 74 °C.',
   'Warm the kidney beans with a splash of water.',
   'Make a quick salsa with the diced tomato, chopped jalapeño and remaining lime juice.',
   'Serve the chicken and vegetables over the beans with salsa, sliced avocado and yogurt.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat the chicken, vegetables and beans until steaming (74 °C / 165 °F).', addFresh:'Salsa, avocado and yogurt.'}},

 {id:'h030', title:'Moroccan-spiced chicken & chickpea tray bake', meal:'main', style:'North African-inspired',
  inspiration:'One-tray chicken and vegetable bake', targets:['insulinResistance','diabetes','bloodPressure','thyroid'],
  time:{prep:15, cook:30},
  ingredients:[
   {id:'ing_chicken', g:100, state:'cooked', measure:'1 small breast, cooked'},
   {id:'ing_chickpeas', g:130, state:'cooked', measure:'¾ cup'},
   {id:'ing_zucchini', g:150, state:'raw', measure:'1 small'},
   {id:'ing_carrots', g:100, state:'raw', measure:'1 large'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_greek_yogurt', g:60, state:'raw', measure:'¼ cup'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_curry_powder', g:2, measure:'¾ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Cut about 135 g raw chicken breast into chunks. Mix with the crushed garlic, curry powder, salt and half the lemon juice.',
   'Spread the chicken, chickpeas, sliced carrot, zucchini chunks and onion wedges on a lined tray.',
   'Roast at 210 °C for 25–30 minutes, turning once, until the vegetables are browned and the chicken reaches 74 °C.',
   'Stir the remaining lemon juice into the yogurt and spoon over to serve.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lemon yogurt.'}},

 {id:'h031', title:'Sardine, lentil & beetroot salad', meal:'main', style:'Nordic-inspired',
  inspiration:'Tinned fish salad bowl', targets:['insulinResistance','diabetes','thyroid','anemia'],
  time:{prep:10, cook:0},
  ingredients:[
   {id:'ing_canned_sardines', g:85, state:'drained', measure:'1 small can, drained'},
   {id:'ing_lentils', g:150, state:'cooked', measure:'¾ cup + 2 tbsp'},
   {id:'ing_beetroot', g:120, state:'cooked', measure:'1 medium, cooked'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_cucumber', g:80, state:'raw', measure:'⅓ cucumber'},
   {id:'ing_onion', g:20, state:'raw', measure:'2 tbsp finely chopped'},
   {id:'ing_lemon', g:20, state:'raw', measure:'1½ tbsp juice'},
   {id:'ing_walnuts', g:10, state:'raw', measure:'1 tbsp chopped'}
  ],
  steps:[
   'Toss the lentils with the finely chopped onion and half the lemon juice.',
   'Add the diced beetroot, pepper and cucumber.',
   'Flake the sardines over the top, drizzle with the remaining lemon juice and scatter with walnuts.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Sardines and walnuts on the day.'}},

 {id:'h032', title:'Egg & lentil curry', meal:'main', style:'Indian home-style',
  inspiration:'Anda dal', targets:['insulinResistance','diabetes','bloodPressure','thyroid'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_eggs', g:100, state:'cooked', measure:'2 hard-boiled eggs'},
   {id:'ing_lentils', g:180, state:'cooked', measure:'1 cup'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_onion', g:60, state:'raw', measure:'½ medium'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Cook the onion, garlic and ginger with 2 tbsp of the water in a covered pan for 6 minutes.',
   'Add the tomato, turmeric, chili powder and salt and cook for 6 minutes. Add the lentils and remaining water and simmer for 8 minutes.',
   'Add the halved eggs and warm through for 2 minutes. Finish with lemon juice.',
   'Serve with raw pepper strips.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lemon juice and pepper strips.'}},

 {id:'h033', title:'Soya tikka skewers with mint raita', meal:'main', style:'Indian',
  inspiration:'High-protein vegetarian tikka', targets:['insulinResistance','diabetes','bloodPressure'],
  time:{prep:20, cook:15},
  ingredients:[
   {id:'ing_soya_chunks', g:45, state:'dry', measure:'½ cup + 1 tbsp dry'},
   {id:'ing_bell_peppers', g:150, state:'raw', measure:'1 pepper'},
   {id:'ing_onion', g:60, state:'raw', measure:'½ medium'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'6 cherry tomatoes'},
   {id:'ing_greek_yogurt', g:120, state:'raw', measure:'½ cup'},
   {id:'ing_mint', g:5, state:'raw', measure:'small handful'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_cucumber', g:80, state:'raw', measure:'⅓ cucumber'},
   {id:'ing_tandoori_masala', g:3, measure:'1 tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Soak the soya chunks in hot water for 10 minutes, then squeeze dry. This water is extra to the listed ingredients.',
   'Mix half the yogurt with the tandoori masala, lemon juice and salt. Coat the soya, pepper and onion chunks and the tomatoes, and rest for 15 minutes.',
   'Thread onto skewers and grill or bake at 230 °C for 12–15 minutes, turning once, until charred at the edges.',
   'Blend the mint into the remaining yogurt with the grated cucumber. Serve with the skewers.'
  ],
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat in a hot pan or oven until steaming (74 °C / 165 °F).', addFresh:'Mint raita.'}},

 {id:'h034', title:'Masoor dalia khichdi with vegetables', meal:'main', style:'Indian comfort food',
  inspiration:'One-pot vegetable khichdi with broken wheat', targets:['bloodPressure','anemia'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_red_lentils', g:45, state:'dry', measure:'¼ cup dry'},
   {id:'ing_dalia_bulgur', g:70, state:'cooked', measure:'⅓ cup'},
   {id:'ing_carrots', g:80, state:'raw', measure:'1 medium'},
   {id:'ing_green_peas', g:60, state:'cooked', measure:'⅓ cup'},
   {id:'ing_french_beans', g:100, state:'cooked', measure:'1 cup cut'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_greek_yogurt', g:170, state:'raw', measure:'¾ cup'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:350, measure:'1½ cups'}
  ],
  steps:[
   'Rinse the red lentils. Simmer with the diced carrot, ginger, turmeric and water for 15 minutes.',
   'Add the cooked dalia, French beans, peas, chopped tomato and salt. Simmer for 8 minutes, stirring, until thick and porridge-like.',
   'Serve with the yogurt.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat with a splash of water until steaming (74 °C / 165 °F).', addFresh:'Yogurt.'}},

 {id:'h035', title:'Chicken & butter bean zucchini stew', meal:'main', style:'Mediterranean',
  inspiration:'Rustic chicken and bean stew', targets:['insulinResistance','diabetes','bloodPressure','thyroid'],
  time:{prep:10, cook:30},
  ingredients:[
   {id:'ing_chicken', g:90, state:'cooked', measure:'¾ cup diced, cooked'},
   {id:'ing_white_butter_beans', g:150, state:'cooked', measure:'¾ cup + 2 tbsp'},
   {id:'ing_zucchini', g:150, state:'raw', measure:'1 small'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_rosemary', g:1, measure:'½ tsp dried'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Cook about 120 g diced raw chicken breast with the onion, pepper, garlic and 3 tbsp of the water in a covered pot for 8 minutes.',
   'Add the chopped tomato, rosemary, salt and remaining water. Simmer for 10 minutes.',
   'Add the butter beans and zucchini chunks and simmer for 8 minutes, until the zucchini is tender and the chicken reaches 74 °C.',
   'Finish with lemon juice.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lemon juice.'}},

 {id:'h036', title:'Mushroom lentil walnut bolognese with zucchini noodles', meal:'main', style:'Italian-inspired',
  inspiration:'Plant-based lentil bolognese', targets:['insulinResistance','diabetes','bloodPressure'],
  time:{prep:15, cook:25},
  ingredients:[
   {id:'ing_lentils', g:185, state:'cooked', measure:'1 cup'},
   {id:'ing_mushrooms', g:150, state:'cooked', measure:'2 cups chopped'},
   {id:'ing_zucchini', g:200, state:'raw', measure:'1 medium, spiralized'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_tomato_paste', g:10, state:'raw', measure:'2 tsp'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_walnuts', g:15, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_oregano', g:1, measure:'½ tsp dried'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:100, measure:'scant ½ cup'}
  ],
  steps:[
   'Cook the finely chopped mushrooms in a dry pan over high heat for 6 minutes, until browned.',
   'Add the onion, garlic and 2 tbsp of the water and cook for 4 minutes. Stir in the tomato paste, chopped tomato, oregano and salt.',
   'Add the lentils and remaining water and simmer for 10 minutes until thick. Stir in half the chopped walnuts.',
   'Warm the zucchini noodles in a hot pan for 2 minutes. Top with the sauce and the remaining walnuts.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat the sauce until steaming (74 °C / 165 °F).', addFresh:'Spiralize and warm the zucchini on the day.'}},

 {id:'h037', title:'Sesame edamame quinoa salad', meal:'main', style:'Asian-inspired',
  inspiration:'Crunchy vegan protein salad', targets:['insulinResistance','diabetes','bloodPressure'],
  time:{prep:15, cook:0},
  ingredients:[
   {id:'ing_edamame', g:150, state:'cooked', measure:'1 cup shelled'},
   {id:'ing_quinoa', g:90, state:'cooked', measure:'½ cup'},
   {id:'ing_bell_peppers', g:120, state:'raw', measure:'¾ pepper'},
   {id:'ing_carrots', g:80, state:'raw', measure:'1 medium'},
   {id:'ing_cucumber', g:80, state:'raw', measure:'⅓ cucumber'},
   {id:'ing_sesame_seeds', g:10, state:'raw', measure:'1 tbsp'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_lime', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_soy_sauce', g:5, state:'raw', measure:'1 tsp'}
  ],
  steps:[
   'Whisk the grated ginger, lime juice and soy sauce together.',
   'Toss the edamame and quinoa with the sliced pepper, grated carrot and diced cucumber.',
   'Dress and scatter with toasted sesame seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:0, reheat:'Eat cold.', addFresh:'Dressing and sesame seeds, kept separate.'}},

 {id:'h038', title:'Ginger prawn & green bean buckwheat stir-fry', meal:'main', style:'Asian-inspired',
  inspiration:'Quick prawn stir-fry', targets:['insulinResistance','diabetes','thyroid'],
  time:{prep:10, cook:12},
  ingredients:[
   {id:'ing_shrimps_prawns', g:100, state:'cooked', measure:'about 12 medium, cooked and peeled'},
   {id:'ing_buckwheat', g:100, state:'cooked', measure:'½ cup'},
   {id:'ing_french_beans', g:150, state:'cooked', measure:'1½ cups cut'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_onion', g:40, state:'raw', measure:'⅓ small'},
   {id:'ing_ginger', g:6, state:'raw', measure:'2 tsp grated'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_lime', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_sesame_seeds', g:8, state:'raw', measure:'2 tsp'},
   {id:'ing_water', g:40, measure:'3 tbsp'}
  ],
  steps:[
   'Stir-fry the sliced onion, pepper, ginger and garlic with the water in a hot nonstick pan for 4 minutes.',
   'Add the French beans and buckwheat and stir-fry for 3 minutes.',
   'Add the prawns for 2 minutes, just to heat through.',
   'Finish with lime juice and sesame seeds.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Reheat in a hot pan until steaming (74 °C / 165 °F).', addFresh:'Lime juice and sesame seeds.'}},

 {id:'h039', title:'Sardine, chickpea & roasted pepper salad', meal:'main', style:'Spanish-inspired',
  inspiration:'Pantry fish and pepper salad', targets:['insulinResistance','diabetes','bloodPressure','thyroid'],
  time:{prep:10, cook:20},
  ingredients:[
   {id:'ing_canned_sardines', g:85, state:'drained', measure:'1 small can, drained'},
   {id:'ing_chickpeas', g:130, state:'cooked', measure:'¾ cup'},
   {id:'ing_bell_peppers', g:150, state:'raw', measure:'1 pepper'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'8 cherry tomatoes'},
   {id:'ing_cucumber', g:80, state:'raw', measure:'⅓ cucumber'},
   {id:'ing_onion', g:20, state:'raw', measure:'2 tbsp finely chopped'},
   {id:'ing_lemon', g:20, state:'raw', measure:'1½ tbsp juice'}
  ],
  steps:[
   'Roast the pepper strips on a lined tray at 220 °C for 18–20 minutes, until soft and charred at the edges. Cool.',
   'Toss the chickpeas with the roasted pepper, halved tomatoes, diced cucumber, onion and lemon juice.',
   'Top with the sardines.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold or at room temperature.', addFresh:'Sardines on the day.'}},

 {id:'h040', title:'Kidney bean & mushroom chili', meal:'main', style:'Tex-Mex',
  inspiration:'Vegetarian bean chili meal prep', targets:['insulinResistance','diabetes','bloodPressure'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_kidney_beans', g:150, state:'cooked', measure:'¾ cup + 2 tbsp'},
   {id:'ing_mushrooms', g:120, state:'cooked', measure:'1½ cups chopped'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_greek_yogurt', g:120, state:'raw', measure:'½ cup'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_chili_powder', g:2, measure:'¾ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Brown the chopped mushrooms in a dry pot over high heat for 6 minutes.',
   'Add the onion, diced pepper, garlic and 2 tbsp of the water and cook for 5 minutes. Stir in the chili powder and salt.',
   'Add the chopped tomato, kidney beans and remaining water. Simmer for 12 minutes, crushing a few beans to thicken.',
   'Serve topped with the yogurt.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Yogurt.'}},

 {id:'h041', title:'Chicken, red lentil & carrot soup', meal:'main', style:'Middle Eastern-inspired',
  inspiration:'Lemony chicken lentil soup', targets:['insulinResistance','diabetes','bloodPressure','thyroid'],
  time:{prep:10, cook:30},
  ingredients:[
   {id:'ing_chicken', g:90, state:'cooked', measure:'¾ cup diced, cooked'},
   {id:'ing_red_lentils', g:42, state:'dry', measure:'¼ cup dry'},
   {id:'ing_carrots', g:110, state:'raw', measure:'1 large'},
   {id:'ing_zucchini', g:120, state:'raw', measure:'¾ small'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:400, measure:'1⅔ cups'}
  ],
  steps:[
   'Simmer about 120 g diced raw chicken breast with the onion, garlic, diced carrot, turmeric and water for 10 minutes.',
   'Add the rinsed lentils, chopped tomato and salt and simmer for 12 minutes.',
   'Add the diced zucchini and cook for 5 minutes, until the chicken reaches 74 °C and the lentils collapse.',
   'Finish with lemon juice.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lemon juice.'}},

 {id:'h042', title:'Chickpea chaat yogurt bowl', meal:'main', style:'Indian street-food style',
  inspiration:'No-cook chickpea chaat', targets:['insulinResistance','diabetes','bloodPressure','thyroid'],
  time:{prep:10, cook:0},
  ingredients:[
   {id:'ing_chickpeas', g:140, state:'cooked', measure:'¾ cup + 1 tbsp'},
   {id:'ing_greek_yogurt', g:170, state:'raw', measure:'¾ cup'},
   {id:'ing_cucumber', g:100, state:'raw', measure:'⅓ cucumber'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_sunflower_seeds', g:12, state:'raw', measure:'1 tbsp'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'}
  ],
  steps:[
   'Toss the chickpeas with the diced cucumber, tomato and onion, the lemon juice and the chili powder.',
   'Spread the yogurt in a bowl and spoon the chaat on top.',
   'Scatter with toasted sunflower seeds.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Assemble on the day; keep the chopped vegetables and seeds separate.'}},

 {id:'h043', title:'Tuna & black-eyed bean salad with peppers', meal:'main', style:'Caribbean-inspired',
  inspiration:'Zesty bean and tuna salad', targets:['insulinResistance','diabetes','bloodPressure','thyroid','anemia'],
  time:{prep:10, cook:0},
  ingredients:[
   {id:'ing_canned_tuna', g:90, state:'drained', measure:'1 small can, drained'},
   {id:'ing_black_eyed_beans', g:150, state:'cooked', measure:'¾ cup + 2 tbsp'},
   {id:'ing_bell_peppers', g:150, state:'raw', measure:'1 pepper'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:20, state:'raw', measure:'2 tbsp finely chopped'},
   {id:'ing_lime', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_cucumber', g:70, state:'raw', measure:'¼ cucumber'}
  ],
  steps:[
   'Toss the black-eyed beans with the diced pepper, tomato, cucumber and onion.',
   'Flake in the tuna and dress with lime juice.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Lime juice on the day.'}},

 {id:'h044', title:'Lemon-pepper chicken with smashed white beans', meal:'main', style:'Mediterranean meal prep',
  inspiration:'Simple chicken, beans and greens plate', targets:['insulinResistance','diabetes','bloodPressure','thyroid'],
  time:{prep:10, cook:20},
  ingredients:[
   {id:'ing_chicken', g:100, state:'cooked', measure:'1 small breast, cooked'},
   {id:'ing_white_beans', g:130, state:'cooked', measure:'¾ cup'},
   {id:'ing_french_beans', g:150, state:'cooked', measure:'1½ cups'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'8 cherry tomatoes'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_greek_yogurt', g:50, state:'raw', measure:'3 tbsp'},
   {id:'ing_black_pepper', g:1, measure:'½ tsp cracked'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Rub about 135 g raw chicken breast with the black pepper, salt and half the lemon juice. Bake at 200 °C for 18–22 minutes, until the center reaches 74 °C.',
   'Steam the French beans for 5 minutes and roast the tomatoes on the same tray for the last 10 minutes.',
   'Warm the white beans with the crushed garlic and a splash of water, then roughly smash with the yogurt and remaining lemon juice.',
   'Serve the sliced chicken over the smashed beans with the French beans and tomatoes.'
  ],
  storage:{fridgeDays:4, freezeMonths:0, reheat:'Reheat the chicken and beans until steaming (74 °C / 165 °F).', addFresh:'A squeeze of lemon.'}},

 // Batch 3: breakfasts, many also written for skin glow
 {id:'h045', title:'Red pepper & spinach egg muffins', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'Make-ahead veggie egg cups', targets:['skin','diabetes','anemia'],
  time:{prep:10, cook:20},
  ingredients:[
   {id:'ing_eggs', g:100, state:'cooked', measure:'2 eggs'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_spinach', g:50, state:'raw', measure:'1⅔ packed cups'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_green_peas', g:60, state:'cooked', measure:'⅓ cup'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_walnuts', g:10, state:'raw', measure:'1 tbsp chopped'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Heat the oven to 180 °C and use a silicone muffin tray.',
   'Divide the diced pepper, chopped spinach, onion, peas and parsley between 3 cups.',
   'Beat the eggs with the salt and pour over the vegetables.',
   'Bake for 18–20 minutes until set in the center (71 °C). Serve with the walnuts.'
  ],
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Walnuts.'}},

 {id:'h046', title:'Carrot walnut overnight oats with kiwi', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'Carrot cake style overnight oats', targets:['skin','cholesterol','constipation'],
  time:{prep:10, cook:0},
  ingredients:[
   {id:'ing_oats', g:45, state:'dry', measure:'½ cup'},
   {id:'ing_carrots', g:60, state:'raw', measure:'1 small, grated'},
   {id:'ing_greek_yogurt', g:150, state:'raw', measure:'⅔ cup'},
   {id:'ing_walnuts', g:12, state:'raw', measure:'1½ tbsp chopped'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 tbsp ground'},
   {id:'ing_kiwi', g:100, state:'raw', measure:'1¼ kiwis'},
   {id:'ing_water', g:70, measure:'5 tbsp'}
  ],
  steps:[
   'Stir the oats, grated carrot, yogurt, ground flax and water together in a jar.',
   'Cover and refrigerate overnight.',
   'Top with diced kiwi and chopped walnuts before eating.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Kiwi and walnuts.'}},

 {id:'h047', title:'Gram flour capsicum chilla with flax yogurt', meal:'breakfast', style:'Indian home-style',
  inspiration:'Vegetable chickpea-flour pancake', targets:['skin','diabetes','anemia'],
  time:{prep:10, cook:12},
  ingredients:[
   {id:'ing_gram_flour', g:55, state:'dry', measure:'½ cup'},
   {id:'ing_bell_peppers', g:90, state:'raw', measure:'⅔ pepper'},
   {id:'ing_carrots', g:40, state:'raw', measure:'½ small'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_greek_yogurt', g:130, state:'raw', measure:'½ cup'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 tbsp ground'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_water', g:90, measure:'6 tbsp'}
  ],
  steps:[
   'Whisk the gram flour, water, salt and turmeric into a smooth batter.',
   'Stir in the finely chopped pepper, grated carrot, onion and parsley.',
   'Cook two thin chillas in a hot nonstick pan, about 3 minutes a side, until set and golden.',
   'Stir the ground flax into the yogurt and serve alongside.'
  ],
  storage:{fridgeDays:3, freezeMonths:2, reheat:'Warm in a dry pan until hot (74 °C / 165 °F).', addFresh:'Flax yogurt.'}},

 {id:'h048', title:'Smashed avocado egg toast with pepper salsa', meal:'breakfast', style:'Cafe-style',
  inspiration:'Avocado toast with a fresh salsa', targets:['skin','energy'],
  time:{prep:10, cook:10},
  ingredients:[
   {id:'ing_sourdough_bread', g:60, state:'raw', measure:'1 large slice'},
   {id:'ing_eggs', g:100, state:'cooked', measure:'2 hard-boiled eggs'},
   {id:'ing_avocado', g:50, state:'raw', measure:'⅓ avocado'},
   {id:'ing_bell_peppers', g:90, state:'raw', measure:'⅔ pepper'},
   {id:'ing_tomatoes', g:60, state:'raw', measure:'½ small'},
   {id:'ing_parsley', g:6, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_flax_seeds', g:6, state:'raw', measure:'2 tsp ground'}
  ],
  steps:[
   'Boil the eggs for 10 minutes, cool in cold water and peel.',
   'Toast the sourdough. Mash the avocado with half the lemon juice and spread it on the toast.',
   'Mix the diced pepper, tomato, parsley and remaining lemon juice into a salsa.',
   'Top the toast with sliced egg, salsa and ground flax.'
  ],
  storage:{fridgeDays:2, freezeMonths:0, reheat:'Do not reheat.', addFresh:'Toast, avocado and salsa. Boiled eggs can be made ahead.'}},

 {id:'h049', title:'Vegetable peanut dalia upma', meal:'breakfast', style:'South Indian',
  inspiration:'Broken wheat upma with vegetables', targets:['anemia','cholesterol','constipation','skin'],
  time:{prep:10, cook:15},
  ingredients:[
   {id:'ing_dalia_bulgur', g:140, state:'cooked', measure:'¾ cup cooked'},
   {id:'ing_green_peas', g:70, state:'cooked', measure:'½ cup'},
   {id:'ing_carrots', g:60, state:'raw', measure:'1 small'},
   {id:'ing_bell_peppers', g:60, state:'raw', measure:'⅓ pepper'},
   {id:'ing_onion', g:40, state:'raw', measure:'⅓ small'},
   {id:'ing_peanuts', g:15, state:'raw', measure:'1½ tbsp'},
   {id:'ing_flax_seeds', g:6, state:'raw', measure:'2 tsp ground'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:60, measure:'¼ cup'}
  ],
  steps:[
   'Toast the peanuts in a dry pan and set aside.',
   'Cook the onion, carrot and pepper with the water and salt in a covered pan for 6 minutes.',
   'Stir in the cooked dalia and peas and heat through for 4 minutes.',
   'Finish with lemon juice, ground flax and peanuts.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat with a splash of water until steaming (74 °C / 165 °F).', addFresh:'Lemon juice, flax and peanuts.'}},

 {id:'h050', title:'Kiwi pineapple chia yogurt pudding', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'Layered fruit chia pudding', targets:['cholesterol','constipation','diabetes'],
  time:{prep:10, cook:0},
  ingredients:[
   {id:'ing_greek_yogurt', g:200, state:'raw', measure:'¾ cup + 1 tbsp'},
   {id:'ing_chia_seeds', g:20, state:'raw', measure:'1½ tbsp'},
   {id:'ing_kiwi', g:90, state:'raw', measure:'1 large kiwi'},
   {id:'ing_pineapple', g:80, state:'raw', measure:'½ cup chunks'},
   {id:'ing_pumpkin_seeds', g:10, state:'raw', measure:'1 tbsp'},
   {id:'ing_water', g:80, measure:'⅓ cup'}
  ],
  steps:[
   'Stir the chia, yogurt and water together. Stir again after 10 minutes to stop clumps.',
   'Cover and refrigerate for at least 4 hours or overnight.',
   'Top with diced kiwi, pineapple and pumpkin seeds.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Fruit and pumpkin seeds.'}},

 {id:'h051', title:'Blueberry flax protein oats', meal:'breakfast', style:'Comfort breakfast',
  inspiration:'Warm berry protein oatmeal', targets:['cholesterol','constipation','calm'],
  time:{prep:5, cook:8},
  ingredients:[
   {id:'ing_oats', g:45, state:'dry', measure:'½ cup'},
   {id:'ing_greek_yogurt', g:200, state:'raw', measure:'¾ cup + 1 tbsp'},
   {id:'ing_blueberries', g:80, state:'raw', measure:'½ cup'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1 heaped tbsp ground'},
   {id:'ing_walnuts', g:12, state:'raw', measure:'1½ tbsp chopped'},
   {id:'ing_water', g:180, measure:'¾ cup'}
  ],
  steps:[
   'Simmer the oats in the water for 5 minutes, stirring, until thick.',
   'Cool for 2 minutes, then stir in the yogurt and ground flax.',
   'Top with blueberries and chopped walnuts.'
  ],
  storage:{fridgeDays:3, freezeMonths:2, reheat:'Reheat the oats gently with a splash of water; add the yogurt after heating.', addFresh:'Yogurt, blueberries and walnuts.'}},

 {id:'h052', title:'Sardine tomato toast with greens', meal:'breakfast', style:'Spanish-inspired',
  inspiration:'Tinned fish on toast', targets:['skin','thyroid','anemia'],
  time:{prep:8, cook:5},
  ingredients:[
   {id:'ing_sourdough_bread', g:60, state:'raw', measure:'1 large slice'},
   {id:'ing_canned_sardines', g:60, state:'drained', measure:'½ to ⅔ can, drained'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_spinach', g:30, state:'raw', measure:'1 packed cup'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'}
  ],
  steps:[
   'Toast the sourdough.',
   'Toss the spinach with half the lemon juice and spread it over the toast.',
   'Top with mashed sardines, sliced tomato and parsley, then squeeze over the remaining lemon juice.',
   'Serve with pepper strips.'
  ],
  storage:{fridgeDays:1, freezeMonths:0, reheat:'Do not reheat.', addFresh:'Toast and assemble on the day.'}},

 {id:'h053', title:'Soya pepper bhurji toast', meal:'breakfast', style:'Indian home-style',
  inspiration:'Spiced soya scramble on toast', targets:['skin','anemia','diabetes'],
  time:{prep:12, cook:12},
  ingredients:[
   {id:'ing_soya_chunks', g:25, state:'dry', measure:'¼ cup dry'},
   {id:'ing_bell_peppers', g:90, state:'raw', measure:'⅔ pepper'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_spinach', g:40, state:'raw', measure:'1⅓ packed cups'},
   {id:'ing_sourdough_bread', g:45, state:'raw', measure:'1 slice'},
   {id:'ing_flax_seeds', g:6, state:'raw', measure:'2 tsp ground'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:60, measure:'¼ cup'}
  ],
  steps:[
   'Soak the soya chunks in hot water for 10 minutes, squeeze dry and pulse to a mince. This soaking water is extra.',
   'Cook the onion and pepper with the water for 4 minutes, then add the tomato, turmeric and salt.',
   'Add the soya mince and spinach and cook until the spinach wilts and the pan is dry.',
   'Serve on toasted sourdough with the flax scattered over.'
  ],
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat the bhurji until steaming (74 °C / 165 °F).', addFresh:'Toast and flax.'}},

 {id:'h054', title:'Savory oat carrot pancakes with yogurt', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'Savory oat pancakes', targets:['skin','cholesterol'],
  time:{prep:12, cook:12},
  ingredients:[
   {id:'ing_oats', g:45, state:'dry', measure:'½ cup'},
   {id:'ing_carrots', g:70, state:'raw', measure:'1 small, grated'},
   {id:'ing_bell_peppers', g:70, state:'raw', measure:'½ pepper'},
   {id:'ing_spinach', g:30, state:'raw', measure:'1 packed cup'},
   {id:'ing_greek_yogurt', g:120, state:'raw', measure:'½ cup'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 tbsp ground'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:100, measure:'scant ½ cup'}
  ],
  steps:[
   'Blend the oats to a coarse flour. Mix with the ground flax, water and salt and rest for 5 minutes.',
   'Stir in the grated carrot and chopped spinach.',
   'Cook small pancakes in a nonstick pan, 3 minutes a side, until cooked through.',
   'Serve with yogurt and pepper strips.'
  ],
  storage:{fridgeDays:3, freezeMonths:2, reheat:'Warm in a dry pan until hot (74 °C / 165 °F).', addFresh:'Yogurt and pepper strips.'}},

 {id:'h055', title:'Chickpea spinach breakfast hash with egg', meal:'breakfast', style:'Mediterranean',
  inspiration:'One-pan chickpea hash', targets:['skin','anemia','diabetes'],
  time:{prep:10, cook:15},
  ingredients:[
   {id:'ing_chickpeas', g:100, state:'cooked', measure:'½ cup + 2 tbsp'},
   {id:'ing_eggs', g:50, state:'cooked', measure:'1 hard-boiled egg'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_carrots', g:40, state:'raw', measure:'½ small'},
   {id:'ing_walnuts', g:8, state:'raw', measure:'2 tsp chopped'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:40, measure:'3 tbsp'}
  ],
  steps:[
   'Boil the egg for 10 minutes, cool and peel.',
   'Cook the onion, diced carrot and pepper with the water and salt for 8 minutes.',
   'Add the chickpeas and crisp for 4 minutes, then fold in the spinach until wilted.',
   'Top with the sliced egg and walnuts.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Reheat the hash until steaming (74 °C / 165 °F).', addFresh:'Egg and walnuts.'}},

 {id:'h056', title:'Banana peanut flax oats', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'High-energy peanut butter banana oats', targets:['weightGain','energy','calm'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_oats', g:60, state:'dry', measure:'⅔ cup'},
   {id:'ing_banana', g:100, state:'raw', measure:'1 medium'},
   {id:'ing_peanuts', g:25, state:'raw', measure:'2½ tbsp'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1 heaped tbsp ground'},
   {id:'ing_greek_yogurt', g:200, state:'raw', measure:'¾ cup + 1 tbsp'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Mix the oats, ground flax, yogurt and water in a jar. Refrigerate overnight.',
   'Top with sliced banana and chopped peanuts.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Banana and peanuts.'}},

 {id:'h057', title:'Apple walnut quinoa porridge', meal:'breakfast', style:'Comfort breakfast',
  inspiration:'Warm apple quinoa bowl', targets:['cholesterol','thyroid'],
  time:{prep:5, cook:10},
  ingredients:[
   {id:'ing_quinoa', g:150, state:'cooked', measure:'¾ cup + 1 tbsp'},
   {id:'ing_greek_yogurt', g:150, state:'raw', measure:'⅔ cup'},
   {id:'ing_apples', g:100, state:'raw', measure:'½ large apple'},
   {id:'ing_walnuts', g:15, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 tbsp ground'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Simmer the diced apple and cooked quinoa in the water for 6 minutes, until soft and thick.',
   'Cool for 2 minutes, then stir in the yogurt and ground flax.',
   'Top with chopped walnuts.'
  ],
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat the quinoa and apple with a splash of water; add the yogurt after heating.', addFresh:'Yogurt and walnuts.'}},

 {id:'h058', title:'Edamame mint dip on toast', meal:'breakfast', style:'Fusion',
  inspiration:'Green edamame spread with crudites', targets:['anemia','constipation','skin'],
  time:{prep:12, cook:0},
  ingredients:[
   {id:'ing_edamame', g:100, state:'cooked', measure:'⅔ cup shelled'},
   {id:'ing_sourdough_bread', g:50, state:'raw', measure:'1 slice'},
   {id:'ing_mint', g:6, state:'raw', measure:'small handful'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_carrots', g:60, state:'raw', measure:'1 small'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_walnuts', g:8, state:'raw', measure:'2 tsp chopped'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:40, measure:'3 tbsp'}
  ],
  steps:[
   'Blend the edamame, mint, lemon juice, salt and water into a thick dip.',
   'Toast the sourdough and spread with half the dip. Top with chopped walnuts.',
   'Serve the rest of the dip with carrot and pepper sticks.'
  ],
  storage:{fridgeDays:3, freezeMonths:2, reheat:'Do not heat.', addFresh:'Toast, carrot and pepper. The dip can be frozen on its own.'}},

 {id:'h059', title:'Tuna chickpea open sandwich', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'Protein-packed tuna mash', targets:['thyroid','diabetes','weightLoss','skin'],
  time:{prep:10, cook:0},
  ingredients:[
   {id:'ing_sourdough_bread', g:45, state:'raw', measure:'1 slice'},
   {id:'ing_canned_tuna', g:60, state:'drained', measure:'⅔ small can, drained'},
   {id:'ing_chickpeas', g:33, state:'cooked', measure:'3 tbsp'},
   {id:'ing_greek_yogurt', g:60, state:'raw', measure:'¼ cup'},
   {id:'ing_cucumber', g:70, state:'raw', measure:'¼ cucumber'},
   {id:'ing_bell_peppers', g:90, state:'raw', measure:'⅔ pepper'},
   {id:'ing_carrots', g:30, state:'raw', measure:'⅓ small'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'}
  ],
  steps:[
   'Roughly mash the chickpeas, then fold in the tuna, yogurt, grated carrot, parsley and lemon juice.',
   'Toast the sourdough and pile on the mix.',
   'Serve with cucumber and pepper slices.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Do not reheat.', addFresh:'Toast and sliced vegetables.'}},

 // Batch 4: smoothies
 {id:'h060', title:'Carrot kiwi glow smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Bright carrot and kiwi blend', targets:['skin','healthy'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_carrots', g:90, state:'raw', measure:'1 medium'},
   {id:'ing_kiwi', g:100, state:'raw', measure:'1¼ kiwis'},
   {id:'ing_greek_yogurt', g:150, state:'raw', measure:'⅔ cup'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_ginger', g:3, state:'raw', measure:'¾ tsp grated'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the chopped carrot, kiwi, ground flax and ginger.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h061', title:'Spinach pineapple glow smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Tropical green smoothie', targets:['skin','anemia'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_spinach', g:70, state:'raw', measure:'2¼ packed cups'},
   {id:'ing_pineapple', g:110, state:'raw', measure:'¾ cup chunks'},
   {id:'ing_kiwi', g:60, state:'raw', measure:'¾ kiwi'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_pumpkin_seeds', g:8, state:'raw', measure:'1 tbsp'},
   {id:'ing_greek_yogurt', g:120, state:'raw', measure:'½ cup'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the spinach, pineapple, kiwi, ground flax and pumpkin seeds.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h062', title:'Carrot pineapple walnut smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Carrot cake style smoothie', targets:['skin','cholesterol'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_carrots', g:90, state:'raw', measure:'1 medium'},
   {id:'ing_pineapple', g:120, state:'raw', measure:'¾ cup chunks'},
   {id:'ing_walnuts', g:12, state:'raw', measure:'1½ tbsp chopped'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1¼ tbsp ground'},
   {id:'ing_greek_yogurt', g:120, state:'raw', measure:'½ cup'},
   {id:'ing_lime', g:10, state:'raw', measure:'¾ tbsp juice'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the chopped carrot, pineapple, walnuts, ground flax and lime juice.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h063', title:'Kiwi parsley green smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Fresh green smoothie', targets:['skin','anemia'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_kiwi', g:150, state:'raw', measure:'2 kiwis'},
   {id:'ing_parsley', g:20, state:'raw', measure:'large handful'},
   {id:'ing_spinach', g:30, state:'raw', measure:'1 packed cups'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_pumpkin_seeds', g:10, state:'raw', measure:'1 tbsp'},
   {id:'ing_greek_yogurt', g:100, state:'raw', measure:'½ cup'},
   {id:'ing_water', g:130, measure:'½ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the kiwi, parsley, spinach, ground flax and pumpkin seeds.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h064', title:'Spinach blueberry flax smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Berry green smoothie', targets:['skin','cholesterol'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_blueberries', g:80, state:'raw', measure:'½ cup'},
   {id:'ing_kiwi', g:80, state:'raw', measure:'1 kiwi'},
   {id:'ing_flax_seeds', g:12, state:'raw', measure:'1¾ tbsp ground'},
   {id:'ing_greek_yogurt', g:150, state:'raw', measure:'⅔ cup'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the spinach, blueberries, kiwi and ground flax.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h065', title:'Carrot apple ginger smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Juice bar classic, blended whole', targets:['skin','cholesterol'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_carrots', g:90, state:'raw', measure:'1 medium'},
   {id:'ing_apples', g:100, state:'raw', measure:'½ large'},
   {id:'ing_lemon', g:20, state:'raw', measure:'1¼ tbsp juice'},
   {id:'ing_kiwi', g:60, state:'raw', measure:'¾ kiwi'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_greek_yogurt', g:130, state:'raw', measure:'½ cup'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the chopped carrot, apple, lemon juice, kiwi, ground flax and ginger.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h066', title:'Ruby beet kiwi smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Beet and fruit smoothie', targets:['skin','anemia'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_beetroot', g:80, state:'cooked', measure:'¾ medium, cooked'},
   {id:'ing_kiwi', g:100, state:'raw', measure:'1¼ kiwis'},
   {id:'ing_carrots', g:60, state:'raw', measure:'¾ medium'},
   {id:'ing_spinach', g:30, state:'raw', measure:'1 packed cups'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_pumpkin_seeds', g:12, state:'raw', measure:'1¼ tbsp'},
   {id:'ing_greek_yogurt', g:130, state:'raw', measure:'½ cup'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the cooked beetroot, kiwi, chopped carrot, spinach, ground flax and pumpkin seeds.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h067', title:'Spinach avocado lime smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Creamy green smoothie', targets:['skin','bloodPressure'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_avocado', g:60, state:'raw', measure:'½ avocado'},
   {id:'ing_kiwi', g:80, state:'raw', measure:'1 kiwi'},
   {id:'ing_lime', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1¼ tbsp ground'},
   {id:'ing_greek_yogurt', g:100, state:'raw', measure:'½ cup'},
   {id:'ing_water', g:180, measure:'¾ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the spinach, avocado, kiwi, lime juice and ground flax.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h068', title:'Pineapple cucumber mint cooler', meal:'smoothie', style:'Cooler',
  inspiration:'Summer cooler', targets:['weightLoss','bloodPressure'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_pineapple', g:100, state:'raw', measure:'½ cup chunks'},
   {id:'ing_cucumber', g:130, state:'raw', measure:'½ cucumber'},
   {id:'ing_kiwi', g:60, state:'raw', measure:'¾ kiwi'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_mint', g:6, state:'raw', measure:'small handful'},
   {id:'ing_greek_yogurt', g:180, state:'raw', measure:'¾ cup'},
   {id:'ing_lime', g:10, state:'raw', measure:'¾ tbsp juice'},
   {id:'ing_water', g:100, measure:'½ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the pineapple, cucumber, kiwi, ground flax, mint and lime juice.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h069', title:'Blueberry oat breakfast smoothie', meal:'smoothie', style:'Meal smoothie',
  inspiration:'Oat and berry meal shake', targets:['weightGain','energy','calm'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_blueberries', g:100, state:'raw', measure:'¾ cup'},
   {id:'ing_oats', g:40, state:'dry', measure:'½ cup'},
   {id:'ing_banana', g:80, state:'raw', measure:'¾ medium'},
   {id:'ing_greek_yogurt', g:200, state:'raw', measure:'¾ cup'},
   {id:'ing_peanuts', g:20, state:'raw', measure:'2 tbsp'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the blueberries, oats, banana and peanuts.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h070', title:'Banana pumpkin seed power shake', meal:'smoothie', style:'Meal smoothie',
  inspiration:'High-protein banana shake', targets:['weightGain','energy','calm'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_banana', g:120, state:'raw', measure:'1 medium'},
   {id:'ing_pumpkin_seeds', g:20, state:'raw', measure:'2¼ tbsp'},
   {id:'ing_peanuts', g:20, state:'raw', measure:'2 tbsp'},
   {id:'ing_oats', g:30, state:'dry', measure:'½ cup'},
   {id:'ing_greek_yogurt', g:200, state:'raw', measure:'¾ cup'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the banana, pumpkin seeds, peanuts and oats.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h071', title:'Apple walnut oat smoothie', meal:'smoothie', style:'Meal smoothie',
  inspiration:'Apple pie style smoothie', targets:['cholesterol','constipation'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_apples', g:150, state:'raw', measure:'¾ large'},
   {id:'ing_walnuts', g:15, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_oats', g:30, state:'dry', measure:'½ cup'},
   {id:'ing_greek_yogurt', g:150, state:'raw', measure:'⅔ cup'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1¼ tbsp ground'},
   {id:'ing_water', g:180, measure:'¾ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the apple, walnuts, oats and ground flax.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h072', title:'Kiwi pumpkin seed green smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Green seed smoothie', targets:['anemia','calm'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_kiwi', g:130, state:'raw', measure:'1¾ kiwis'},
   {id:'ing_spinach', g:70, state:'raw', measure:'2¼ packed cups'},
   {id:'ing_pumpkin_seeds', g:20, state:'raw', measure:'2¼ tbsp'},
   {id:'ing_greek_yogurt', g:100, state:'raw', measure:'½ cup'},
   {id:'ing_banana', g:50, state:'raw', measure:'½ medium'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the kiwi, spinach, pumpkin seeds and banana.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h073', title:'Avocado banana calm smoothie', meal:'smoothie', style:'Meal smoothie',
  inspiration:'Creamy avocado banana shake', targets:['calm','weightGain'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_avocado', g:80, state:'raw', measure:'½ avocado'},
   {id:'ing_banana', g:100, state:'raw', measure:'¾ medium'},
   {id:'ing_walnuts', g:15, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_greek_yogurt', g:180, state:'raw', measure:'¾ cup'},
   {id:'ing_oats', g:25, state:'dry', measure:'¼ cup'},
   {id:'ing_water', g:170, measure:'¾ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the avocado, banana, walnuts and oats.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h074', title:'Ginger lemon beet smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Zingy beet smoothie', targets:['bloodPressure','anemia'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_beetroot', g:100, state:'cooked', measure:'1 medium, cooked'},
   {id:'ing_apples', g:80, state:'raw', measure:'½ large'},
   {id:'ing_kiwi', g:60, state:'raw', measure:'¾ kiwi'},
   {id:'ing_lemon', g:20, state:'raw', measure:'1¼ tbsp juice'},
   {id:'ing_ginger', g:5, state:'raw', measure:'1¼ tsp grated'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_pumpkin_seeds', g:10, state:'raw', measure:'1 tbsp'},
   {id:'ing_greek_yogurt', g:130, state:'raw', measure:'½ cup'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_water', g:130, measure:'½ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the cooked beetroot, apple, kiwi, lemon juice, ginger, spinach, pumpkin seeds and ground flax.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h075', title:'Cucumber spinach mint smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Light green smoothie', targets:['diabetes','weightLoss'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_cucumber', g:150, state:'raw', measure:'½ cucumber'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_kiwi', g:60, state:'raw', measure:'¾ kiwi'},
   {id:'ing_greek_yogurt', g:180, state:'raw', measure:'¾ cup'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_mint', g:5, state:'raw', measure:'small handful'},
   {id:'ing_water', g:100, measure:'½ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the cucumber, spinach, kiwi, ground flax and mint.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h076', title:'Blueberry chia protein smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Berry protein shake', targets:['diabetes','cholesterol','weightLoss'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_blueberries', g:100, state:'raw', measure:'¾ cup'},
   {id:'ing_chia_seeds', g:12, state:'raw', measure:'1¼ tbsp'},
   {id:'ing_greek_yogurt', g:220, state:'raw', measure:'1 cup'},
   {id:'ing_spinach', g:30, state:'raw', measure:'1 packed cups'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the blueberries, chia seeds and spinach.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h077', title:'Flax blueberry cucumber shake', meal:'smoothie', style:'Smoothie',
  inspiration:'Light berry shake', targets:['diabetes','weightLoss','constipation'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_blueberries', g:80, state:'raw', measure:'½ cup'},
   {id:'ing_flax_seeds', g:18, state:'raw', measure:'2½ tbsp ground'},
   {id:'ing_greek_yogurt', g:220, state:'raw', measure:'1 cup'},
   {id:'ing_cucumber', g:80, state:'raw', measure:'¼ cucumber'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the blueberries, ground flax and cucumber.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h078', title:'Peanut yogurt power smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Peanut protein shake', targets:['diabetes','thyroid'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_peanuts', g:20, state:'raw', measure:'2 tbsp'},
   {id:'ing_greek_yogurt', g:220, state:'raw', measure:'1 cup'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_spinach', g:40, state:'raw', measure:'1¼ packed cups'},
   {id:'ing_kiwi', g:60, state:'raw', measure:'¾ kiwi'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the peanuts, ground flax, spinach and kiwi.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h079', title:'Sesame banana smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Tahini style banana shake', targets:['energy','calm'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_banana', g:110, state:'raw', measure:'1 medium'},
   {id:'ing_sesame_seeds', g:20, state:'raw', measure:'2¼ tbsp'},
   {id:'ing_oats', g:25, state:'dry', measure:'¼ cup'},
   {id:'ing_greek_yogurt', g:180, state:'raw', measure:'¾ cup'},
   {id:'ing_water', g:160, measure:'⅔ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the banana, sesame seeds and oats.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h080', title:'Sunflower pineapple energy smoothie', meal:'smoothie', style:'Meal smoothie',
  inspiration:'Tropical energy shake', targets:['energy','weightGain'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_pineapple', g:150, state:'raw', measure:'1 cup chunks'},
   {id:'ing_sunflower_seeds', g:25, state:'raw', measure:'2¾ tbsp'},
   {id:'ing_oats', g:30, state:'dry', measure:'½ cup'},
   {id:'ing_greek_yogurt', g:200, state:'raw', measure:'¾ cup'},
   {id:'ing_banana', g:60, state:'raw', measure:'½ medium'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the pineapple, sunflower seeds, oats and banana.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h081', title:'Coconut kiwi spinach refresher', meal:'smoothie', style:'Cooler',
  inspiration:'Coconut water refresher', targets:['bloodPressure','weightLoss'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_coconut_water', g:100, state:'raw', measure:'½ cup'},
   {id:'ing_kiwi', g:140, state:'raw', measure:'1¾ kiwis'},
   {id:'ing_spinach', g:40, state:'raw', measure:'1¼ packed cups'},
   {id:'ing_greek_yogurt', g:150, state:'raw', measure:'⅔ cup'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1¼ tbsp ground'},
   {id:'ing_water', g:80, measure:'⅓ cup'}
  ],
  steps:[
   'Put the coconut water, yogurt and water in the blender first, then add the kiwi, spinach and ground flax.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h082', title:'Turmeric pineapple carrot smoothie', meal:'smoothie', style:'Smoothie',
  inspiration:'Golden tropical smoothie', targets:['skin','bloodPressure'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_pineapple', g:120, state:'raw', measure:'¾ cup chunks'},
   {id:'ing_carrots', g:70, state:'raw', measure:'1 medium'},
   {id:'ing_kiwi', g:60, state:'raw', measure:'¾ kiwi'},
   {id:'ing_greek_yogurt', g:120, state:'raw', measure:'½ cup'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_ginger', g:3, state:'raw', measure:'¾ tsp grated'},
   {id:'ing_water', g:130, measure:'½ cup'}
  ],
  steps:[
   'Put the yogurt and water in the blender first, then add the pineapple, chopped carrot, kiwi, ground flax, turmeric and ginger.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 // Batch 5: remaining breakfasts and vegan smoothies
 {id:'h083', title:'Red lentil vegetable chilla', meal:'breakfast', style:'Indian home-style',
  inspiration:'Soaked lentil pancake', targets:['anemia','cholesterol','constipation'],
  time:{prep:15, cook:12},
  ingredients:[
   {id:'ing_red_lentils', g:50, state:'dry', measure:'¼ cup dry'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_carrots', g:60, state:'raw', measure:'½ small'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_spinach', g:40, state:'raw', measure:'1⅓ packed cups'},
   {id:'ing_flax_seeds', g:6, state:'raw', measure:'2 tsp ground'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:110, measure:'7½ tbsp'}
  ],
  steps:[
   'Soak the red lentils in hot water for 30 minutes and drain.',
   'Blend them with the water, turmeric, salt and flax into a smooth batter.',
   'Stir in the finely chopped pepper, carrot, onion and spinach.',
   'Cook two thin chillas in a hot nonstick pan, 3–4 minutes a side. Squeeze lemon over to serve.'
  ],
  note:'The soaking water is extra to the listed water.',
  storage:{fridgeDays:3, freezeMonths:2, reheat:'Warm in a dry pan until hot (74 °C / 165 °F).', addFresh:'Lemon juice.'}},

 {id:'h084', title:'Chickpea avocado toast with tomato', meal:'breakfast', style:'Cafe-style',
  inspiration:'Smashed chickpea toast', targets:['skin','cholesterol','constipation'],
  time:{prep:10, cook:5},
  ingredients:[
   {id:'ing_sourdough_bread', g:50, state:'raw', measure:'1 slice'},
   {id:'ing_chickpeas', g:90, state:'cooked', measure:'½ cup'},
   {id:'ing_avocado', g:50, state:'raw', measure:'⅓ avocado'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_bell_peppers', g:60, state:'raw', measure:'⅓ pepper'},
   {id:'ing_parsley', g:12, state:'raw', measure:'3 tbsp chopped'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_flax_seeds', g:6, state:'raw', measure:'2 tsp ground'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Mash the chickpeas with the avocado, lemon juice and salt.',
   'Toast the sourdough and spread the mash on top.',
   'Top with sliced tomato, diced pepper, parsley and ground flax.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Do not reheat.', addFresh:'Toast and tomato. Keep the mash covered with a squeeze of lemon.'}},

 {id:'h085', title:'Black-eyed bean breakfast salsa bowl', meal:'breakfast', style:'Mexican-inspired',
  inspiration:'Savory bean breakfast bowl', targets:['skin','anemia','cholesterol'],
  time:{prep:10, cook:3},
  ingredients:[
   {id:'ing_black_eyed_beans', g:130, state:'cooked', measure:'¾ cup'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_tomatoes', g:100, state:'raw', measure:'1 small'},
   {id:'ing_sweet_corn', g:50, state:'cooked', measure:'⅓ cup'},
   {id:'ing_onion', g:20, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_lime', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_parsley', g:12, state:'raw', measure:'3 tbsp chopped'},
   {id:'ing_walnuts', g:10, state:'raw', measure:'1½ tbsp chopped'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Warm the black-eyed beans and corn with a splash of water.',
   'Toss the diced pepper, tomato and onion with the lime juice, parsley and salt.',
   'Spoon the salsa over the beans and corn and top with walnuts.'
  ],
  storage:{fridgeDays:4, freezeMonths:0, reheat:'Warm only the beans and corn until steaming (74 °C / 165 °F).', addFresh:'Salsa and walnuts.'}},

 {id:'h086', title:'Carrot peanut buckwheat bowl', meal:'breakfast', style:'South Indian-inspired',
  inspiration:'Poha-style savory grain bowl', targets:['skin','constipation'],
  time:{prep:10, cook:10},
  ingredients:[
   {id:'ing_buckwheat', g:140, state:'cooked', measure:'¾ cup cooked'},
   {id:'ing_carrots', g:80, state:'raw', measure:'1 small'},
   {id:'ing_bell_peppers', g:70, state:'raw', measure:'½ pepper'},
   {id:'ing_green_peas', g:60, state:'cooked', measure:'½ cup'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_peanuts', g:18, state:'raw', measure:'2 tbsp'},
   {id:'ing_flax_seeds', g:6, state:'raw', measure:'2 tsp ground'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:60, measure:'¼ cup'}
  ],
  steps:[
   'Toast the peanuts in a dry pan and set aside.',
   'Cook the grated carrot, diced pepper and onion with the water and salt for 5 minutes.',
   'Stir in the buckwheat and peas and heat through for 4 minutes.',
   'Finish with lemon juice, ground flax and peanuts.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat with a splash of water until steaming (74 °C / 165 °F).', addFresh:'Lemon juice, flax and peanuts.'}},

 {id:'h087', title:'Kiwi apple quinoa bowl', meal:'breakfast', style:'Fruit breakfast',
  inspiration:'Cold quinoa fruit bowl', targets:['cholesterol'],
  time:{prep:10, cook:0},
  ingredients:[
   {id:'ing_quinoa', g:150, state:'cooked', measure:'¾ cup + 1 tbsp'},
   {id:'ing_kiwi', g:120, state:'raw', measure:'1½ kiwis'},
   {id:'ing_apples', g:80, state:'raw', measure:'½ small apple'},
   {id:'ing_walnuts', g:15, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 tbsp ground'},
   {id:'ing_water', g:60, measure:'¼ cup'}
  ],
  steps:[
   'Loosen the cooked quinoa with the water and stir in the ground flax.',
   'Top with diced kiwi, apple and walnuts.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Fruit and walnuts.'}},

 {id:'h088', title:'Soya keema roti wrap', meal:'breakfast', style:'Indian home-style',
  inspiration:'Keema wrap for breakfast', targets:['anemia','diabetes'],
  time:{prep:15, cook:15},
  ingredients:[
   {id:'ing_soya_chunks', g:25, state:'dry', measure:'¼ cup dry'},
   {id:'ing_wheat_flour', g:40, state:'dry', measure:'⅓ cup'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_bell_peppers', g:70, state:'raw', measure:'½ pepper'},
   {id:'ing_spinach', g:40, state:'raw', measure:'1⅓ packed cups'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Soak the soya chunks in hot water for 10 minutes, squeeze dry and pulse to a mince. This soaking water is extra.',
   'Knead the wheat flour with about 2 tbsp of the water. Rest, roll one roti and cook on a hot dry pan for 1 minute a side.',
   'Cook the onion and pepper with the remaining water for 4 minutes. Add the tomato, turmeric, salt, soya mince and spinach and cook until dry.',
   'Fill the roti with the keema and roll it up.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat the keema until steaming (74 °C / 165 °F) and warm the roti in a dry pan.', addFresh:'Roti, cooked on the day.'}},

 {id:'h089', title:'Gram flour omelette with mushrooms', meal:'breakfast', style:'Vegan breakfast',
  inspiration:'Egg-free chickpea omelette', targets:['diabetes','anemia'],
  time:{prep:10, cook:12},
  ingredients:[
   {id:'ing_gram_flour', g:55, state:'dry', measure:'½ cup'},
   {id:'ing_mushrooms', g:100, state:'cooked', measure:'1¼ cups sliced'},
   {id:'ing_spinach', g:50, state:'raw', measure:'1⅔ packed cups'},
   {id:'ing_tomatoes', g:60, state:'raw', measure:'½ small'},
   {id:'ing_onion', g:30, state:'raw', measure:'¼ small'},
   {id:'ing_pumpkin_seeds', g:8, state:'raw', measure:'1 tbsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:90, measure:'6 tbsp'}
  ],
  steps:[
   'Whisk the gram flour, water and salt into a smooth batter and rest for 5 minutes.',
   'Cook the chopped onion, mushrooms, tomato and spinach in a dry nonstick pan until wilted.',
   'Pour the batter over, cover and cook for 4 minutes, then flip and cook for 3 minutes, until set.',
   'Scatter with pumpkin seeds.'
  ],
  storage:{fridgeDays:3, freezeMonths:2, reheat:'Warm in a dry pan until hot (74 °C / 165 °F).', addFresh:'Pumpkin seeds.'}},

 {id:'h090', title:'Spinach mushroom scrambled eggs on toast', meal:'breakfast', style:'Classic breakfast',
  inspiration:'Greens and mushroom scramble', targets:['thyroid','anemia'],
  time:{prep:8, cook:10},
  ingredients:[
   {id:'ing_eggs', g:100, state:'cooked', measure:'2 eggs'},
   {id:'ing_mushrooms', g:80, state:'cooked', measure:'1 cup sliced'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_sourdough_bread', g:45, state:'raw', measure:'1 slice'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Cook the mushrooms in a dry nonstick pan until browned, then add the spinach and tomato until wilted.',
   'Beat the eggs with the salt and stir in over low heat until fully set.',
   'Serve on toasted sourdough with parsley.'
  ],
  storage:{fridgeDays:2, freezeMonths:0, reheat:'Best fresh. Reheat leftovers until steaming (74 °C / 165 °F).', addFresh:'Cook eggs and toast on the day.'}},

 {id:'h091', title:'Egg chickpea breakfast salad', meal:'breakfast', style:'Mediterranean',
  inspiration:'Breakfast protein salad', targets:['skin','diabetes','anemia'],
  time:{prep:10, cook:10},
  ingredients:[
   {id:'ing_eggs', g:100, state:'cooked', measure:'2 hard-boiled eggs'},
   {id:'ing_chickpeas', g:80, state:'cooked', measure:'½ cup'},
   {id:'ing_bell_peppers', g:90, state:'raw', measure:'⅔ pepper'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_cucumber', g:60, state:'raw', measure:'¼ cucumber'},
   {id:'ing_parsley', g:12, state:'raw', measure:'3 tbsp chopped'},
   {id:'ing_walnuts', g:8, state:'raw', measure:'1 tbsp chopped'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'}
  ],
  steps:[
   'Boil the eggs for 10 minutes, cool in cold water and peel.',
   'Toss the chickpeas with the diced pepper, tomato, cucumber, parsley and lemon juice.',
   'Top with quartered eggs and walnuts.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Walnuts.'}},

 {id:'h092', title:'Quinoa egg bowl with greens', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'Warm grain and egg bowl', targets:['thyroid','anemia'],
  time:{prep:8, cook:10},
  ingredients:[
   {id:'ing_quinoa', g:100, state:'cooked', measure:'½ cup cooked'},
   {id:'ing_eggs', g:100, state:'cooked', measure:'2 eggs'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_sunflower_seeds', g:10, state:'raw', measure:'1 tbsp'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Boil the eggs for 10 minutes, cool and peel.',
   'Warm the quinoa with the spinach and diced pepper with a splash of water until the spinach wilts.',
   'Season with lemon juice and salt. Top with halved eggs and sunflower seeds.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Reheat the quinoa until steaming (74 °C / 165 °F).', addFresh:'Eggs and sunflower seeds.'}},

 {id:'h093', title:'Blueberry walnut quinoa yogurt bowl', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'Layered quinoa yogurt jar', targets:['cholesterol','calm'],
  time:{prep:8, cook:0},
  ingredients:[
   {id:'ing_quinoa', g:90, state:'cooked', measure:'½ cup cooked'},
   {id:'ing_greek_yogurt', g:180, state:'raw', measure:'¾ cup'},
   {id:'ing_blueberries', g:80, state:'raw', measure:'½ cup'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_walnuts', g:10, state:'raw', measure:'1½ tbsp chopped'},
   {id:'ing_water', g:30, measure:'2 tbsp'}
  ],
  steps:[
   'Stir the quinoa, yogurt, ground flax and water together in a jar.',
   'Top with blueberries and walnuts.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Blueberries and walnuts.'}},

 {id:'h094', title:'Pineapple peanut yogurt parfait', meal:'breakfast', style:'Meal prep breakfast',
  inspiration:'Peanut fruit parfait', targets:['weightGain'],
  time:{prep:8, cook:0},
  ingredients:[
   {id:'ing_greek_yogurt', g:220, state:'raw', measure:'1 cup'},
   {id:'ing_oats', g:45, state:'dry', measure:'½ cup'},
   {id:'ing_pineapple', g:120, state:'raw', measure:'¾ cup chunks'},
   {id:'ing_peanuts', g:25, state:'raw', measure:'2½ tbsp'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 heaped tbsp ground'},
   {id:'ing_water', g:30, measure:'2 tbsp'}
  ],
  steps:[
   'Mix the oats and ground flax with the water and half the yogurt. Leave for 10 minutes.',
   'Layer with the remaining yogurt, pineapple and chopped peanuts.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Eat cold.', addFresh:'Pineapple and peanuts.'}},

 {id:'h095', title:'Cucumber yogurt chickpea toast', meal:'breakfast', style:'Fresh breakfast',
  inspiration:'Herbed yogurt toast', targets:['thyroid','diabetes'],
  time:{prep:10, cook:5},
  ingredients:[
   {id:'ing_sourdough_bread', g:40, state:'raw', measure:'1 small slice'},
   {id:'ing_greek_yogurt', g:150, state:'raw', measure:'⅔ cup'},
   {id:'ing_chickpeas', g:40, state:'cooked', measure:'¼ cup'},
   {id:'ing_cucumber', g:100, state:'raw', measure:'⅓ cucumber'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_parsley', g:8, state:'raw', measure:'2 tbsp chopped'},
   {id:'ing_sunflower_seeds', g:10, state:'raw', measure:'1 tbsp'},
   {id:'ing_flax_seeds', g:6, state:'raw', measure:'2 tsp ground'}
  ],
  steps:[
   'Stir the grated cucumber, parsley and ground flax into the yogurt.',
   'Toast the sourdough, spread with some of the yogurt and top with chickpeas and sliced tomato.',
   'Scatter with sunflower seeds and serve with the remaining yogurt.'
  ],
  storage:{fridgeDays:2, freezeMonths:0, reheat:'Do not reheat.', addFresh:'Toast, cucumber yogurt and tomato.'}},

 {id:'h096', title:'Edamame kiwi green smoothie', meal:'smoothie', style:'Vegan smoothie',
  inspiration:'Edamame protein green smoothie', targets:['anemia','skin'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_edamame', g:100, state:'cooked', measure:'⅔ cup shelled'},
   {id:'ing_kiwi', g:100, state:'raw', measure:'1¼ kiwis'},
   {id:'ing_spinach', g:50, state:'raw', measure:'1⅔ packed cups'},
   {id:'ing_carrots', g:40, state:'raw', measure:'½ small'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_banana', g:50, state:'raw', measure:'½ medium'},
   {id:'ing_water', g:250, measure:'1 cup'}
  ],
  steps:[
   'Put the water in the blender first, then add the edamame, kiwi, spinach, carrot, ground flax and banana.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h097', title:'Pumpkin seed berry vegan smoothie', meal:'smoothie', style:'Vegan smoothie',
  inspiration:'Seed and oat berry shake', targets:['cholesterol','constipation','calm'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_blueberries', g:100, state:'raw', measure:'⅔ cup'},
   {id:'ing_pumpkin_seeds', g:25, state:'raw', measure:'3 tbsp'},
   {id:'ing_banana', g:80, state:'raw', measure:'⅔ medium'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_oats', g:25, state:'dry', measure:'¼ cup'},
   {id:'ing_water', g:250, measure:'1 cup'}
  ],
  steps:[
   'Put the water in the blender first, then add the blueberries, pumpkin seeds, banana, flax and oats.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h098', title:'Carrot peanut vegan shake', meal:'smoothie', style:'Vegan smoothie',
  inspiration:'Carrot cake style peanut shake', targets:['weightGain','energy'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_carrots', g:60, state:'raw', measure:'1 small'},
   {id:'ing_banana', g:120, state:'raw', measure:'1 medium'},
   {id:'ing_peanuts', g:30, state:'raw', measure:'3 tbsp'},
   {id:'ing_oats', g:40, state:'dry', measure:'½ cup'},
   {id:'ing_pumpkin_seeds', g:15, state:'raw', measure:'1½ tbsp'},
   {id:'ing_flax_seeds', g:8, state:'raw', measure:'1 heaped tbsp ground'},
   {id:'ing_water', g:250, measure:'1 cup'}
  ],
  steps:[
   'Put the water in the blender first, then add the carrot, banana, peanuts, oats, pumpkin seeds and flax.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h099', title:'Coconut water edamame refresher', meal:'smoothie', style:'Vegan smoothie',
  inspiration:'Light green refresher', targets:['bloodPressure','anemia'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_coconut_water', g:120, state:'raw', measure:'½ cup'},
   {id:'ing_edamame', g:80, state:'cooked', measure:'½ cup shelled'},
   {id:'ing_pineapple', g:100, state:'raw', measure:'½ cup chunks'},
   {id:'ing_spinach', g:40, state:'raw', measure:'1⅓ packed cups'},
   {id:'ing_lime', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_water', g:80, measure:'⅓ cup'}
  ],
  steps:[
   'Put the coconut water and water in the blender first, then add the edamame, pineapple, spinach and lime juice.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 {id:'h100', title:'Pineapple sunflower glow smoothie', meal:'smoothie', style:'Vegan smoothie',
  inspiration:'Tropical seed smoothie', targets:['skin','anemia'],
  time:{prep:5, cook:0},
  ingredients:[
   {id:'ing_sunflower_seeds', g:18, state:'raw', measure:'2 tbsp'},
   {id:'ing_pineapple', g:100, state:'raw', measure:'½ cup chunks'},
   {id:'ing_kiwi', g:80, state:'raw', measure:'1 kiwi'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_parsley', g:10, state:'raw', measure:'small handful'},
   {id:'ing_flax_seeds', g:10, state:'raw', measure:'1½ tbsp ground'},
   {id:'ing_water', g:220, measure:'scant 1 cup'}
  ],
  steps:[
   'Put the water in the blender first, then add the sunflower seeds, pineapple, kiwi, spinach, parsley and flax.',
   'Blend for 60–90 seconds until smooth, adding a splash of cold water if thick. Drink right away.'
  ],
  storage:{fridgeDays:1, freezeMonths:3, reheat:'Do not heat.', addFresh:'Blend on the day. Measured fruit and vegetables can be frozen ahead as smoothie packs.'}},

 // Batch 6: vegan lunch/dinner mains
 {id:'h101', title:'Chickpea masala with quinoa pilaf', meal:'main', style:'Indian home-style',
  inspiration:'Classic chickpea curry', targets:['anemia','bloodPressure','cholesterol'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_chickpeas', g:180, state:'cooked', measure:'1 cup'},
   {id:'ing_quinoa', g:110, state:'cooked', measure:'⅔ cup'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_onion', g:60, state:'raw', measure:'½ medium'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_lemon', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_curry_powder', g:2, measure:'¾ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Cook the onion, garlic and ginger with 2 tbsp of the water in a covered pan for 6 minutes.',
   'Add the tomato, diced pepper, curry powder and salt and cook for 8 minutes.',
   'Add the chickpeas and remaining water and simmer for 10 minutes. Finish with lemon juice.',
   'Serve with the warm quinoa.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lemon juice.'}},

 {id:'h102', title:'Red lentil coconut tomato dal', meal:'main', style:'South Asian',
  inspiration:'Creamy coconut lentil dal', targets:['anemia','bloodPressure'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_red_lentils', g:65, state:'dry', measure:'⅓ cup dry'},
   {id:'ing_coconut_milk', g:15, state:'raw', measure:'1 tbsp'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_carrots', g:80, state:'raw', measure:'1 medium'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_lime', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:350, measure:'1½ cups'}
  ],
  steps:[
   'Simmer the rinsed red lentils with the turmeric, diced carrot and water for 12 minutes.',
   'Add the tomato, onion, garlic, ginger and salt and simmer for 10 minutes.',
   'Stir in the coconut milk and spinach until wilted.',
   'Finish with lime juice.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lime juice.'}},

 {id:'h103', title:'Soya chunk vegetable curry', meal:'main', style:'Indian home-style',
  inspiration:'High-protein vegan curry', targets:['insulinResistance','diabetes','anemia'],
  time:{prep:15, cook:20},
  ingredients:[
   {id:'ing_soya_chunks', g:45, state:'dry', measure:'½ cup + 1 tbsp dry'},
   {id:'ing_tomatoes', g:150, state:'raw', measure:'1 large'},
   {id:'ing_onion', g:60, state:'raw', measure:'½ medium'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_french_beans', g:100, state:'cooked', measure:'1 cup cut'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_quinoa', g:60, state:'cooked', measure:'⅓ cup'},
   {id:'ing_curry_powder', g:2, measure:'¾ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Soak the soya chunks in hot water for 10 minutes and squeeze dry. This water is extra.',
   'Cook the onion, garlic and ginger with 2 tbsp of the water for 5 minutes, then add the tomato, curry powder and salt.',
   'Add the soya chunks, diced pepper, French beans and remaining water. Simmer for 12 minutes.',
   'Serve with the warm quinoa.'
  ],
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Nothing needed.'}},

 {id:'h104', title:'Edamame vegetable fried buckwheat', meal:'main', style:'Asian-inspired',
  inspiration:'Vegetable fried grain bowl', targets:['anemia','diabetes'],
  time:{prep:10, cook:12},
  ingredients:[
   {id:'ing_edamame', g:120, state:'cooked', measure:'¾ cup shelled'},
   {id:'ing_buckwheat', g:120, state:'cooked', measure:'⅔ cup cooked'},
   {id:'ing_carrots', g:80, state:'raw', measure:'1 medium'},
   {id:'ing_green_peas', g:50, state:'cooked', measure:'⅓ cup'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_onion', g:40, state:'raw', measure:'⅓ small'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_soy_sauce', g:5, state:'raw', measure:'1 tsp'},
   {id:'ing_lime', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_sesame_seeds', g:6, state:'raw', measure:'2 tsp'},
   {id:'ing_water', g:30, measure:'2 tbsp'}
  ],
  steps:[
   'Cook the onion, grated carrot, diced pepper and garlic with the water in a hot nonstick pan for 5 minutes.',
   'Add the edamame, peas and buckwheat and stir-fry for 5 minutes until hot.',
   'Toss with soy sauce and lime juice and scatter with sesame seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lime juice and sesame seeds.'}},

 {id:'h105', title:'White bean tomato stew with zucchini', meal:'main', style:'Mediterranean',
  inspiration:'Tuscan-style bean stew', targets:['insulinResistance','diabetes','bloodPressure','anemia'],
  time:{prep:10, cook:25},
  ingredients:[
   {id:'ing_white_beans', g:130, state:'cooked', measure:'¾ cup'},
   {id:'ing_edamame', g:60, state:'cooked', measure:'⅓ cup shelled'},
   {id:'ing_zucchini', g:150, state:'raw', measure:'1 small'},
   {id:'ing_tomatoes', g:200, state:'raw', measure:'1⅓ large'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_bell_peppers', g:80, state:'raw', measure:'½ pepper'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_pumpkin_seeds', g:15, state:'raw', measure:'1½ tbsp'},
   {id:'ing_rosemary', g:1, measure:'½ tsp dried'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:150, measure:'⅔ cup'}
  ],
  steps:[
   'Cook the onion, pepper and garlic with 2 tbsp of the water for 6 minutes.',
   'Add the chopped tomato, rosemary, salt and remaining water and simmer for 10 minutes.',
   'Add the white beans, edamame and zucchini and simmer for 8 minutes.',
   'Serve topped with pumpkin seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Pumpkin seeds.'}},

 {id:'h106', title:'Lentil walnut taco salad', meal:'main', style:'Mexican-inspired',
  inspiration:'Walnut lentil taco bowl', targets:['insulinResistance','diabetes','bloodPressure'],
  time:{prep:15, cook:5},
  ingredients:[
   {id:'ing_lentils', g:180, state:'cooked', measure:'1 cup'},
   {id:'ing_walnuts', g:12, state:'raw', measure:'1½ tbsp chopped'},
   {id:'ing_edamame', g:40, state:'cooked', measure:'¼ cup shelled'},
   {id:'ing_bell_peppers', g:120, state:'raw', measure:'¾ pepper'},
   {id:'ing_tomatoes', g:120, state:'raw', measure:'1 medium'},
   {id:'ing_cucumber', g:80, state:'raw', measure:'⅓ cucumber'},
   {id:'ing_avocado', g:50, state:'raw', measure:'⅓ avocado'},
   {id:'ing_sweet_corn', g:30, state:'cooked', measure:'3 tbsp'},
   {id:'ing_lime', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_chili_powder', g:2, measure:'¾ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_sunflower_seeds', g:8, state:'raw', measure:'1 tbsp'},
   {id:'ing_water', g:30, measure:'2 tbsp'}
  ],
  steps:[
   'Warm the lentils with the chopped walnuts, chili powder, salt and water for 5 minutes.',
   'Toss the edamame, diced pepper, tomato, cucumber and corn with the lime juice.',
   'Pile the lentil mix on the vegetables and top with sliced avocado and sunflower seeds.'
  ],
  storage:{fridgeDays:3, freezeMonths:0, reheat:'Warm only the lentil mix until steaming (74 °C / 165 °F).', addFresh:'Avocado and vegetables.'}},

 {id:'h107', title:'Black-eyed bean coconut pepper curry', meal:'main', style:'West African-inspired',
  inspiration:'Coconut bean and pepper curry', targets:['anemia','bloodPressure'],
  time:{prep:10, cook:20},
  ingredients:[
   {id:'ing_black_eyed_beans', g:170, state:'cooked', measure:'1 cup'},
   {id:'ing_coconut_milk', g:15, state:'raw', measure:'1 tbsp'},
   {id:'ing_tomatoes', g:120, state:'raw', measure:'1 medium'},
   {id:'ing_bell_peppers', g:100, state:'raw', measure:'¾ pepper'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_spinach', g:60, state:'raw', measure:'2 packed cups'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_ginger', g:4, state:'raw', measure:'1 tsp grated'},
   {id:'ing_turmeric_powder', g:1, measure:'¼ tsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_rice', g:80, state:'cooked', measure:'½ cup'},
   {id:'ing_water', g:120, measure:'½ cup'}
  ],
  steps:[
   'Cook the onion, pepper, garlic and ginger with 2 tbsp of the water for 6 minutes.',
   'Add the tomato, turmeric and salt and cook for 5 minutes. Add the black-eyed beans and remaining water and simmer for 8 minutes.',
   'Stir in the coconut milk and spinach until wilted.',
   'Serve over the rice.'
  ],
  storage:{fridgeDays:4, freezeMonths:3, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Nothing needed.'}},

 {id:'h108', title:'Chickpea roasted vegetable tray bake', meal:'main', style:'Mediterranean',
  inspiration:'One-tray chickpea roast', targets:['diabetes','bloodPressure','anemia'],
  time:{prep:10, cook:30},
  ingredients:[
   {id:'ing_chickpeas', g:170, state:'cooked', measure:'1 cup'},
   {id:'ing_bell_peppers', g:120, state:'raw', measure:'¾ pepper'},
   {id:'ing_zucchini', g:120, state:'raw', measure:'¾ small'},
   {id:'ing_carrots', g:80, state:'raw', measure:'1 medium'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_pumpkin_seeds', g:15, state:'raw', measure:'1½ tbsp'},
   {id:'ing_oregano', g:1, measure:'½ tsp dried'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'}
  ],
  steps:[
   'Spread the chickpeas, pepper chunks, zucchini, sliced carrot and onion wedges on a lined tray with the oregano and salt.',
   'Roast at 210 °C for 25–30 minutes, turning once, until browned.',
   'Toss with lemon juice and scatter with pumpkin seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:0, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lemon juice and pumpkin seeds.'}},

 {id:'h109', title:'Kidney bean stuffed peppers', meal:'main', style:'Tex-Mex',
  inspiration:'Oven-baked bean and edamame peppers', targets:['insulinResistance','diabetes','bloodPressure'],
  time:{prep:15, cook:30},
  ingredients:[
   {id:'ing_kidney_beans', g:110, state:'cooked', measure:'⅔ cup'},
   {id:'ing_edamame', g:70, state:'cooked', measure:'½ cup shelled'},
   {id:'ing_bell_peppers', g:200, state:'raw', measure:'1 large pepper'},
   {id:'ing_tomatoes', g:80, state:'raw', measure:'1 small'},
   {id:'ing_onion', g:40, state:'raw', measure:'⅓ small'},
   {id:'ing_sweet_corn', g:30, state:'cooked', measure:'3 tbsp'},
   {id:'ing_chili_powder', g:1, measure:'¼ tsp'},
   {id:'ing_lime', g:10, state:'raw', measure:'2 tsp juice'},
   {id:'ing_pumpkin_seeds', g:12, state:'raw', measure:'1 tbsp'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:30, measure:'2 tbsp'}
  ],
  steps:[
   'Halve and deseed the pepper.',
   'Mix the kidney beans, edamame, chopped tomato, onion, corn, chili powder and salt, crushing a few beans.',
   'Fill the pepper halves, add the water to the dish, cover and bake at 190 °C for 30 minutes.',
   'Finish with lime juice and pumpkin seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lime juice and pumpkin seeds.'}},

 {id:'h110', title:'Butter bean and mushroom lemon skillet', meal:'main', style:'Mediterranean',
  inspiration:'Garlicky bean and mushroom pan', targets:['insulinResistance','diabetes','bloodPressure'],
  time:{prep:10, cook:18},
  ingredients:[
   {id:'ing_white_butter_beans', g:170, state:'cooked', measure:'1 cup'},
   {id:'ing_mushrooms', g:150, state:'cooked', measure:'2 cups sliced'},
   {id:'ing_french_beans', g:120, state:'cooked', measure:'1 cup cut'},
   {id:'ing_onion', g:50, state:'raw', measure:'½ small'},
   {id:'ing_garlic', g:4, state:'raw', measure:'1 large clove'},
   {id:'ing_lemon', g:15, state:'raw', measure:'1 tbsp juice'},
   {id:'ing_pumpkin_seeds', g:20, state:'raw', measure:'2 tbsp'},
   {id:'ing_oregano', g:1, measure:'½ tsp dried'},
   {id:'ing_salt', g:1, state:'raw', measure:'¼ tsp'},
   {id:'ing_water', g:80, measure:'⅓ cup'}
  ],
  steps:[
   'Brown the mushrooms in a dry pan over high heat for 6 minutes.',
   'Add the onion, garlic, oregano, salt and 2 tbsp of the water and cook for 4 minutes.',
   'Add the butter beans, French beans and remaining water and simmer for 6 minutes.',
   'Finish with lemon juice and pumpkin seeds.'
  ],
  storage:{fridgeDays:4, freezeMonths:2, reheat:'Reheat until steaming (74 °C / 165 °F).', addFresh:'Lemon juice and pumpkin seeds.'}},
 {id:'h111',title:'Lemon lentils with jammy tomatoes & egg',meal:'breakfast',style:'Mediterranean',inspiration:'lentil salad boiled egg',targets:['bloodPressure','insulinResistance'],time:{prep:12,cook:10},
  ingredients:[
   {id:'ing_lentils',g:160,state:'cooked',measure:'¾ cup'},
   {id:'ing_tomatoes',g:180,state:'raw',measure:'1 cup'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1⅓ cloves'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_parsley',g:8,state:'raw',measure:'2 tbsp'},
   {id:'ing_greek_yogurt',g:120,state:'raw',measure:'½ cup'},
   {id:'ing_water',g:30,measure:'2 tbsp'},
   {id:'ing_eggs',g:50,state:'cooked',measure:'1 hard-boiled egg'}
  ],
  steps:[
   'Halve the tomatoes and sear cut side down in a nonstick pan for 5 minutes. Add minced garlic and water and crush the softened tomatoes.',
   'Fold in lentils and simmer for 5 minutes. Spoon over Greek yogurt and finish with lemon juice, chopped parsley and a quartered hard-boiled egg.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Yogurt, lemon, parsley and egg.'}},
 {id:'h112',title:'Green pea chaat with mint yogurt & egg',meal:'breakfast',style:'Indian street food',inspiration:'green peas chaat',targets:['bloodPressure','insulinResistance'],time:{prep:12,cook:0},
  ingredients:[
   {id:'ing_green_peas',g:150,state:'cooked',measure:'⅞ cup'},
   {id:'ing_chickpeas',g:35,state:'cooked',measure:'¼ cup'},
   {id:'ing_greek_yogurt',g:170,state:'raw',measure:'¾ cup'},
   {id:'ing_mint',g:5,state:'raw',measure:'1⅔ tbsp'},
   {id:'ing_lime',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_cucumber',g:100,state:'raw',measure:'1 cup'},
   {id:'ing_chili_powder',g:1,measure:'⅓ tsp'},
   {id:'ing_eggs',g:50,state:'cooked',measure:'1 hard-boiled egg'}
  ],
  steps:[
   'Mash half the peas with lime juice and chili powder. Fold in the remaining peas and chickpeas.',
   'Whisk chopped mint into Greek yogurt. Spread on a plate and pile on the pea mixture, diced cucumber and chopped hard-boiled egg.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Cucumber, mint yogurt and egg.'}},
 {id:'h113',title:'Ginger mushroom oats with edamame & egg',meal:'breakfast',style:'Asian-inspired',inspiration:'savory oatmeal egg',targets:['bloodPressure','insulinResistance'],time:{prep:12,cook:12},
  ingredients:[
   {id:'ing_oats',g:30,state:'dry',measure:'⅓ cup'},
   {id:'ing_edamame',g:175,state:'cooked',measure:'1⅛ cups'},
   {id:'ing_mushrooms',g:120,state:'cooked',measure:'¾ cup'},
   {id:'ing_ginger',g:6,state:'raw',measure:'3 tsp'},
   {id:'ing_spinach',g:60,state:'raw',measure:'2 cups'},
   {id:'ing_water',g:200,measure:'⅞ cup'},
   {id:'ing_eggs',g:50,state:'cooked',measure:'1 hard-boiled egg'}
  ],
  steps:[
   'Toast the sliced mushrooms and grated ginger in a dry saucepan for 3 minutes.',
   'Pour in water and stir in oats. Simmer for 6 minutes, stirring often. Fold in edamame and spinach for another 3 minutes and top with a halved hard-boiled egg.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Egg.'}},
 {id:'h114',title:'Pepper boats with herby white bean egg salad',meal:'breakfast',style:'Cafe-style',inspiration:'stuffed peppers egg salad',targets:['bloodPressure','insulinResistance'],time:{prep:12,cook:0},
  ingredients:[
   {id:'ing_white_beans',g:100,state:'cooked',measure:'½ cup'},
   {id:'ing_bell_peppers',g:160,state:'raw',measure:'1⅛ cups'},
   {id:'ing_greek_yogurt',g:180,state:'raw',measure:'¾ cup'},
   {id:'ing_parsley',g:10,state:'raw',measure:'2½ tbsp'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_black_pepper',g:1,measure:'½ tsp'},
   {id:'ing_eggs',g:50,state:'cooked',measure:'1 hard-boiled egg'}
  ],
  steps:[
   'Halve and seed the bell pepper. Mash half the white beans with Greek yogurt, lemon juice and black pepper.',
   'Fold in chopped parsley, diced hard-boiled egg and the remaining beans. Scoop into the pepper halves just before serving.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Pepper, parsley and egg.'}},
 {id:'h115',title:'Golden zucchini & egg chilla rolls',meal:'breakfast',style:'Indian home-style',inspiration:'chickpea pancakes',targets:['bloodPressure','insulinResistance'],time:{prep:12,cook:12},
  ingredients:[
   {id:'ing_gram_flour',g:45,state:'dry',measure:'½ cup'},
   {id:'ing_zucchini',g:120,state:'raw',measure:'1 cup'},
   {id:'ing_turmeric_powder',g:1,measure:'⅓ tsp'},
   {id:'ing_greek_yogurt',g:180,state:'raw',measure:'¾ cup'},
   {id:'ing_spinach',g:60,state:'raw',measure:'2 cups'},
   {id:'ing_water',g:80,measure:'5⅓ tbsp'},
   {id:'ing_flax_seeds',g:10,state:'raw',measure:'1 tbsp'},
   {id:'ing_eggs',g:50,state:'cooked',measure:'1 hard-boiled egg'}
  ],
  steps:[
   'Whisk gram flour, ground flax seeds, turmeric and water. Stir in finely grated zucchini.',
   'Divide between two thin pancakes in a nonstick skillet. Cook each for 3 minutes per side until cooked through.',
   'Fill with sliced hard-boiled egg and shredded spinach. Roll up and dip in Greek yogurt.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Egg, spinach and yogurt.'}},
 {id:'h116',title:'Beetroot, egg & cucumber yogurt bowl',meal:'breakfast',style:'Middle Eastern-inspired',inspiration:'beetroot yogurt bowl',targets:['bloodPressure','insulinResistance'],time:{prep:12,cook:0},
  ingredients:[
   {id:'ing_beetroot',g:80,state:'cooked',measure:'½ cup'},
   {id:'ing_lentils',g:130,state:'cooked',measure:'⅔ cup'},
   {id:'ing_greek_yogurt',g:170,state:'raw',measure:'¾ cup'},
   {id:'ing_cucumber',g:100,state:'raw',measure:'1 cup'},
   {id:'ing_mint',g:6,state:'raw',measure:'2 tbsp'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_walnuts',g:10,state:'raw',measure:'1¼ tbsp'},
   {id:'ing_eggs',g:50,state:'cooked',measure:'1 hard-boiled egg'}
  ],
  steps:[
   'Grate the beetroot and stir into thick Greek yogurt with lemon juice. Spread in a shallow bowl.',
   'Scatter lentils and diced cucumber over the pink yogurt. Add sliced hard-boiled egg, torn mint and crushed walnuts.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Cucumber, egg, mint and walnuts.'}},
 {id:'h117',title:'Peanut lime noodles with egg & edamame',meal:'main',style:'Asian-inspired',inspiration:'peanut noodles egg',targets:['weightGain'],time:{prep:12,cook:6},
  ingredients:[
   {id:'ing_spaghetti',g:150,state:'cooked',measure:'1⅛ cups'},
   {id:'ing_edamame',g:130,state:'cooked',measure:'⅞ cup'},
   {id:'ing_carrots',g:80,state:'raw',measure:'¾ cup'},
   {id:'ing_peanuts',g:30,state:'raw',measure:'3⅓ tbsp'},
   {id:'ing_lime',g:30,state:'raw',measure:'2 tbsp'},
   {id:'ing_ginger',g:6,state:'raw',measure:'3 tsp'},
   {id:'ing_water',g:45,measure:'3 tbsp'},
   {id:'ing_eggs',g:50,state:'cooked',measure:'1 hard-boiled egg'}
  ],
  steps:[
   'Grind the peanuts, reserving a spoonful for garnish. Stir the rest with lime juice, grated ginger and warm water.',
   'Shave carrots into ribbons. Toss with cooked spaghetti, edamame and the peanut sauce in a skillet for 6 minutes over medium heat. Top with sliced hard-boiled egg and reserved peanuts.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Egg and crushed peanuts.'}},
 {id:'h118',title:'Rajma rice with avocado & masala eggs',meal:'main',style:'Indian-inspired',inspiration:'kidney beans rice avocado',targets:['weightGain'],time:{prep:12,cook:16},
  ingredients:[
   {id:'ing_kidney_beans',g:160,state:'cooked',measure:'⅞ cup'},
   {id:'ing_rice',g:150,state:'cooked',measure:'⅞ cup'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'⅞ cup'},
   {id:'ing_onion',g:50,state:'raw',measure:'⅓ cup'},
   {id:'ing_curry_powder',g:3,measure:'1 tsp'},
   {id:'ing_avocado',g:60,state:'raw',measure:'⅓ cup'},
   {id:'ing_pumpkin_seeds',g:10,state:'raw',measure:'1 tbsp'},
   {id:'ing_water',g:80,measure:'5⅓ tbsp'},
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 hard-boiled eggs'}
  ],
  steps:[
   'Soften diced onion with half the water in a covered pot for 5 minutes. Add curry powder and chopped tomatoes and cook for 5 minutes.',
   'Crush a spoonful of kidney beans to thicken the sauce. Add all the beans and remaining water and simmer for 6 minutes. Spoon over hot cooked rice and top with two quartered hard-boiled eggs and diced avocado. Scatter with pumpkin seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Rice, avocado and eggs.'}},
 {id:'h119',title:'Roasted pepper quinoa with walnut eggs',meal:'main',style:'Mediterranean',inspiration:'quinoa roasted peppers eggs',targets:['weightGain'],time:{prep:12,cook:22},
  ingredients:[
   {id:'ing_quinoa',g:160,state:'cooked',measure:'⅞ cup'},
   {id:'ing_bell_peppers',g:180,state:'raw',measure:'1¼ cups'},
   {id:'ing_chickpeas',g:120,state:'cooked',measure:'¾ cup'},
   {id:'ing_walnuts',g:30,state:'raw',measure:'3¾ tbsp'},
   {id:'ing_parsley',g:10,state:'raw',measure:'2½ tbsp'},
   {id:'ing_lemon',g:30,state:'raw',measure:'2 tbsp'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1⅓ cloves'},
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 hard-boiled eggs'}
  ],
  steps:[
   'Roast pepper strips and the unpeeled garlic clove on parchment at 210 °C for 20 minutes, turning once.',
   'Squeeze the garlic from its skin and mash with lemon juice, crushed walnuts and chopped parsley. Toss half with warm quinoa, chickpeas and peppers. Spoon the rest over two halved hard-boiled eggs on top.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Walnut dressing and eggs.'}},
 {id:'h120',title:'Sesame potato & green bean egg salad',meal:'main',style:'French-inspired',inspiration:'potato green bean egg salad',targets:['weightGain'],time:{prep:12,cook:0},
  ingredients:[
   {id:'ing_potatoes',g:180,state:'cooked',measure:'1⅛ cups'},
   {id:'ing_french_beans',g:150,state:'cooked',measure:'1¼ cups'},
   {id:'ing_white_beans',g:150,state:'cooked',measure:'⅞ cup'},
   {id:'ing_sesame_seeds',g:25,state:'raw',measure:'2¾ tbsp'},
   {id:'ing_lemon',g:30,state:'raw',measure:'2 tbsp'},
   {id:'ing_greek_yogurt',g:100,state:'raw',measure:'½ cup'},
   {id:'ing_black_pepper',g:1,measure:'½ tsp'},
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 hard-boiled eggs'}
  ],
  steps:[
   'Crush sesame seeds and mix with Greek yogurt, lemon juice and black pepper.',
   'Cut cooked potatoes into chunks and slice the French beans. Fold both through the dressing with white beans. Finish with two quartered hard-boiled eggs.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Dressing and eggs.'}},
 {id:'h121',title:'Spinach dal with ginger, eggs & rice',meal:'main',style:'Indian home-style',inspiration:'spinach dal rice boiled eggs',targets:['weightGain'],time:{prep:12,cook:25},
  ingredients:[
   {id:'ing_red_lentils',g:65,state:'dry',measure:'⅓ cup'},
   {id:'ing_spinach',g:120,state:'raw',measure:'4 cups'},
   {id:'ing_rice',g:180,state:'cooked',measure:'1⅛ cups'},
   {id:'ing_ginger',g:8,state:'raw',measure:'4 tsp'},
   {id:'ing_garlic',g:5,state:'raw',measure:'1⅔ cloves'},
   {id:'ing_turmeric_powder',g:1,measure:'⅓ tsp'},
   {id:'ing_pumpkin_seeds',g:20,state:'raw',measure:'2 tbsp'},
   {id:'ing_water',g:300,measure:'1¼ cups'},
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 hard-boiled eggs'}
  ],
  steps:[
   'Dry-toast pumpkin seeds for 2 minutes and set aside. Simmer grated ginger, minced garlic and turmeric in water for 4 minutes.',
   'Stir in rinsed dry red lentils and simmer covered for 16 minutes until tender, crushing some against the pan. Wilt in spinach for 3 minutes. Serve over hot cooked rice with two sliced hard-boiled eggs and toasted seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Rice, eggs and toasted seeds.'}},
 {id:'h122',title:'Smoky skillet corn with black-eyed beans & eggs',meal:'main',style:'Southwestern-inspired',inspiration:'corn avocado bean salad',targets:['weightGain'],time:{prep:12,cook:10},
  ingredients:[
   {id:'ing_black_eyed_beans',g:150,state:'cooked',measure:'⅞ cup'},
   {id:'ing_sweet_corn',g:120,state:'cooked',measure:'¾ cup'},
   {id:'ing_avocado',g:60,state:'raw',measure:'⅓ cup'},
   {id:'ing_lime',g:30,state:'raw',measure:'2 tbsp'},
   {id:'ing_jalapeno',g:15,state:'raw',measure:'1 pepper'},
   {id:'ing_pumpkin_seeds',g:20,state:'raw',measure:'2 tbsp'},
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 hard-boiled eggs'}
  ],
  steps:[
   'Char the sweet corn in a hot dry skillet for 6 minutes. Stir in finely chopped jalapeño and black-eyed beans for 4 minutes.',
   'Mash avocado with lime juice. Spread it beneath the warm beans and finish with two halved hard-boiled eggs and pumpkin seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Avocado, lime, eggs and seeds.'}},
 {id:'h123',title:'Lemony asparagus penne with pea cream & egg',meal:'main',style:'Italian-inspired',inspiration:'asparagus pea pasta',targets:['weightGain'],time:{prep:12,cook:8},
  ingredients:[
   {id:'ing_penne_pasta',g:180,state:'cooked',measure:'1⅓ cups'},
   {id:'ing_green_peas',g:150,state:'cooked',measure:'⅞ cup'},
   {id:'ing_asparagus',g:120,state:'cooked',measure:'8 spears'},
   {id:'ing_greek_yogurt',g:120,state:'raw',measure:'½ cup'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_walnuts',g:25,state:'raw',measure:'3⅛ tbsp'},
   {id:'ing_water',g:60,measure:'4 tbsp'},
   {id:'ing_eggs',g:50,state:'cooked',measure:'1 hard-boiled egg'}
  ],
  steps:[
   'Reserve a splash of water. Blend half the peas with Greek yogurt, lemon juice and remaining water until smooth.',
   'Cut asparagus into short lengths and heat with cooked penne and remaining peas in a covered nonstick skillet with a splash of the measured water for 8 minutes over low heat. Off the heat, fold in remaining sauce and top with chopped hard-boiled egg and walnuts.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Pea cream, egg and walnuts.'}},
 {id:'h124',title:'Crisp buckwheat with mushrooms & sesame eggs',meal:'main',style:'Asian-inspired',inspiration:'buckwheat mushroom bowl',targets:['weightGain'],time:{prep:12,cook:12},
  ingredients:[
   {id:'ing_buckwheat',g:200,state:'cooked',measure:'1⅛ cups'},
   {id:'ing_mushrooms',g:150,state:'cooked',measure:'1 cup'},
   {id:'ing_edamame',g:150,state:'cooked',measure:'1 cup'},
   {id:'ing_sesame_seeds',g:25,state:'raw',measure:'2¾ tbsp'},
   {id:'ing_ginger',g:8,state:'raw',measure:'4 tsp'},
   {id:'ing_lime',g:20,state:'raw',measure:'1⅓ tbsp'},
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 hard-boiled eggs'}
  ],
  steps:[
   'Toast sesame seeds for 2 minutes and remove. Brown sliced mushrooms and grated ginger in a dry nonstick pan for 4 minutes.',
   'Press cooked buckwheat into the pan and leave undisturbed for 4 minutes to crisp. Stir in edamame for 2 minutes. Roll two peeled hard-boiled eggs in sesame seeds, halve and serve over the grains with lime juice.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Sesame eggs and lime.'}},
 {id:'h125',title:'Butter bean stew with rosemary eggs & toast',meal:'main',style:'Tuscan-inspired',inspiration:'white bean stew toast',targets:['weightGain'],time:{prep:12,cook:18},
  ingredients:[
   {id:'ing_white_butter_beans',g:200,state:'cooked',measure:'1⅛ cups'},
   {id:'ing_tomatoes',g:200,state:'raw',measure:'1⅛ cups'},
   {id:'ing_rosemary',g:1,measure:'½ tsp'},
   {id:'ing_garlic',g:5,state:'raw',measure:'1⅔ cloves'},
   {id:'ing_sourdough_bread',g:90,state:'raw',measure:'2 slices'},
   {id:'ing_walnuts',g:20,state:'raw',measure:'2½ tbsp'},
   {id:'ing_water',g:120,measure:'½ cup'},
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 hard-boiled eggs'}
  ],
  steps:[
   'Simmer diced tomatoes, chopped garlic, rosemary and water for 10 minutes. Add butter beans and simmer for 8 minutes, mashing a few to thicken.',
   'Toast the sourdough and cut into fingers. Nestle two halved hard-boiled eggs in the rosemary stew, scatter with chopped walnuts and serve with the toast.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Eggs, walnuts and toast.'}},
 {id:'h126',title:'Carrot bulgur pilaf with mint, chickpeas & eggs',meal:'main',style:'Middle Eastern-inspired',inspiration:'bulgur chickpea pilaf',targets:['weightGain'],time:{prep:12,cook:12},
  ingredients:[
   {id:'ing_dalia_bulgur',g:130,state:'cooked',measure:'¾ cup'},
   {id:'ing_chickpeas',g:120,state:'cooked',measure:'¾ cup'},
   {id:'ing_carrots',g:80,state:'raw',measure:'¾ cup'},
   {id:'ing_onion',g:60,state:'raw',measure:'⅓ cup'},
   {id:'ing_mint',g:6,state:'raw',measure:'2 tbsp'},
   {id:'ing_lemon',g:20,state:'raw',measure:'1⅓ tbsp'},
   {id:'ing_sunflower_seeds',g:30,state:'raw',measure:'3⅓ tbsp'},
   {id:'ing_water',g:60,measure:'4 tbsp'},
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 hard-boiled eggs'}
  ],
  steps:[
   'Toast sunflower seeds for 2 minutes and set aside. Cover and soften grated carrots and sliced onion in the water for 6 minutes.',
   'Fold in cooked bulgur and chickpeas and heat for 4 minutes. Fluff with lemon juice and torn mint. Top with two quartered hard-boiled eggs and the toasted seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Lemon, mint, eggs and seeds.'}},
 {id:'h127',title:'Corn & kidney bean stuffed peppers',meal:'main',style:'Mexican-inspired',inspiration:'stuffed peppers beans corn',targets:['constipation','bloodPressure'],time:{prep:12,cook:30},note:'Nutrition estimates use defatted soy flour as a proxy for dry soya chunks.',
  ingredients:[
   {id:'ing_bell_peppers',g:180,state:'raw',measure:'1 large pepper'},
   {id:'ing_kidney_beans',g:80,state:'cooked',measure:'½ cup'},
   {id:'ing_sweet_corn',g:70,state:'cooked',measure:'½ cup'},
   {id:'ing_soya_chunks',g:45,state:'dry',measure:'½ cup'},
   {id:'ing_tomatoes',g:100,state:'raw',measure:'½ cup'},
   {id:'ing_jalapeno',g:10,state:'raw',measure:'⅔ pepper'},
   {id:'ing_lime',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_water',g:400,measure:'1⅔ cups'}
  ],
  steps:[
   'Halve and seed the bell pepper. Roast cut side down at 210 °C for 15 minutes. Meanwhile cook the dry soya chunks in the water according to the packet, drain, squeeze and mince.',
   'Crush half the kidney beans. Stir in the remaining beans, soya, corn, diced tomatoes and minced jalapeño. Mound the filling in and around the peppers and bake for 15 minutes. Squeeze lime over the top.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Lime.'}},
 {id:'h128',title:'Crisp flatbreads with chicken, charred tomatoes & avocado',meal:'main',style:'Mexican-inspired',inspiration:'chicken avocado flatbread',targets:['constipation','bloodPressure'],time:{prep:12,cook:16},
  ingredients:[
   {id:'ing_wheat_flour',g:50,state:'dry',measure:'⅓ cup + 1 tbsp'},
   {id:'ing_water',g:35,measure:'2⅓ tbsp'},
   {id:'ing_chicken',g:90,state:'cooked',measure:'¾ cup'},
   {id:'ing_black_eyed_beans',g:100,state:'cooked',measure:'⅔ cup'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'⅞ cup'},
   {id:'ing_avocado',g:50,state:'raw',measure:'⅓ cup'},
   {id:'ing_lime',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_chili_powder',g:1,measure:'⅓ tsp'}
  ],
  steps:[
   'Knead whole wheat flour with warm water. Rest for 5 minutes, divide in two and roll thin. Toast in a dry skillet for 2 minutes per side until cooked and crisp.',
   'Char halved tomatoes in the skillet for 5 minutes. Crush with chili powder, add shredded cooked chicken and heat through for 3 minutes.',
   'Mash black-eyed beans with lime juice. Spread over the flatbreads and layer on the chicken and sliced avocado.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Crisp flatbreads, lime and avocado.'}},
 {id:'h129',title:'Carrot & red lentil pancakes with mint yogurt',meal:'breakfast',style:'Indian home-style',inspiration:'red lentil pancakes',targets:['constipation','bloodPressure'],time:{prep:12,cook:14},note:'Allow 3 hours for soaking before prep.',
  ingredients:[
   {id:'ing_red_lentils',g:70,state:'dry',measure:'⅓ cup'},
   {id:'ing_carrots',g:80,state:'raw',measure:'¾ cup'},
   {id:'ing_ginger',g:5,state:'raw',measure:'2½ tsp'},
   {id:'ing_greek_yogurt',g:180,state:'raw',measure:'¾ cup'},
   {id:'ing_mint',g:6,state:'raw',measure:'2 tbsp'},
   {id:'ing_flax_seeds',g:10,state:'raw',measure:'1 tbsp'},
   {id:'ing_water',g:350,measure:'1½ cups'}
  ],
  steps:[
   'Reserve 60 ml of water. Soak the dry red lentils in the rest for 3 hours in the fridge, then drain and rinse.',
   'Blend lentils with ginger and the reserved water. Fold in finely grated carrot and ground flax seeds. Spread into two thin pancakes in a hot nonstick pan and cook each for 4 minutes then 3 minutes on the other side until cooked through.',
   'Stir chopped mint into Greek yogurt and serve alongside.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Mint yogurt.'}},
 {id:'h130',title:'Minced soya chunks with green peas, ginger & lemon',meal:'main',style:'Indian home-style',inspiration:'minced soy and peas curry',targets:['constipation','bloodPressure'],time:{prep:12,cook:22},note:'Nutrition estimates use defatted soy flour as a proxy for dry soya chunks.',
  ingredients:[
   {id:'ing_soya_chunks',g:50,state:'dry',measure:'⅔ cup'},
   {id:'ing_green_peas',g:120,state:'cooked',measure:'¾ cup'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'⅔ cup'},
   {id:'ing_onion',g:60,state:'raw',measure:'⅓ cup'},
   {id:'ing_tomatoes',g:120,state:'raw',measure:'⅔ cup'},
   {id:'ing_curry_powder',g:3,measure:'1 tsp'},
   {id:'ing_ginger',g:6,state:'raw',measure:'3 tsp'},
   {id:'ing_water',g:500,measure:'2⅛ cups'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp'}
  ],
  steps:[
   'Reserve 60 ml water. Cook the dry soya chunks in the remaining water as directed on the packet. Drain, squeeze and pulse to coarse crumbs.',
   'Soften diced onion and grated ginger in the reserved water for 4 minutes. Add curry powder, diced bell pepper and chopped tomatoes. Simmer for 6 minutes.',
   'Fold in peas and soya crumbs. Cook uncovered for 5 minutes until the mixture clings together. Finish with lemon juice.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Lemon.'}},
 {id:'h131',title:'Sesame rice bowl with tuna, edamame & cucumber',meal:'main',style:'Japanese-inspired',inspiration:'tuna edamame rice bowl',targets:['constipation','bloodPressure'],time:{prep:12,cook:3},
  ingredients:[
   {id:'ing_rice',g:170,state:'cooked',measure:'1 cup'},
   {id:'ing_canned_tuna',g:90,state:'drained',measure:'1 small can'},
   {id:'ing_edamame',g:120,state:'cooked',measure:'¾ cup'},
   {id:'ing_sesame_seeds',g:10,state:'raw',measure:'1 heaped tbsp'},
   {id:'ing_cucumber',g:100,state:'raw',measure:'1 cup'},
   {id:'ing_carrots',g:80,state:'raw',measure:'¾ cup'},
   {id:'ing_soy_sauce',g:5,state:'raw',measure:'1 tsp'}
  ],
  steps:[
   'Toast sesame seeds for 3 minutes. Mash half the edamame with drained tuna and soy sauce.',
   'Spoon the cooked rice into a bowl. Cut the cucumber and carrot into thin ribbons with a peeler.',
   'Arrange the tuna mixture, remaining edamame and vegetable ribbons over the rice. Scatter the toasted sesame seeds on top.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Cucumber, carrot and toasted sesame seeds.'}},
 {id:'h132',title:'Ginger rice porridge with mushrooms & edamame',meal:'breakfast',style:'Japanese-inspired',inspiration:'rice porridge mushrooms',targets:['constipation','bloodPressure'],time:{prep:12,cook:22},
  ingredients:[
   {id:'ing_rice',g:100,state:'cooked',measure:'⅔ cup'},
   {id:'ing_mushrooms',g:150,state:'cooked',measure:'1 cup'},
   {id:'ing_edamame',g:200,state:'cooked',measure:'1¼ cups'},
   {id:'ing_spinach',g:80,state:'raw',measure:'2⅔ cups'},
   {id:'ing_ginger',g:8,state:'raw',measure:'4 tsp'},
   {id:'ing_water',g:300,measure:'1¼ cups'},
   {id:'ing_sesame_seeds',g:15,state:'raw',measure:'1⅔ tbsp'},
   {id:'ing_soy_sauce',g:5,state:'raw',measure:'1 tsp'}
  ],
  steps:[
   'Simmer cooked rice, grated ginger and water for 18 minutes, stirring often until creamy.',
   'Meanwhile brown sliced mushrooms in a dry pan. Crush the edamame roughly. Fold it into the porridge with spinach and simmer for 4 more minutes.',
   'Top with mushrooms, soy sauce and sesame seeds.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Soy sauce and sesame seeds.'}},
 {id:'h133',title:'Crispy rice with chili chicken & vegetables',meal:'main',style:'Korean-inspired',inspiration:'chili chicken rice vegetables',targets:['constipation','bloodPressure'],time:{prep:12,cook:14},
  ingredients:[
   {id:'ing_rice',g:120,state:'cooked',measure:'¾ cup'},
   {id:'ing_chicken',g:85,state:'cooked',measure:'¾ cup'},
   {id:'ing_spinach',g:100,state:'raw',measure:'3⅓ cups'},
   {id:'ing_carrots',g:100,state:'raw',measure:'⅞ cup'},
   {id:'ing_zucchini',g:120,state:'raw',measure:'1 cup'},
   {id:'ing_edamame',g:80,state:'cooked',measure:'½ cup'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_soy_sauce',g:5,state:'raw',measure:'1 tsp'},
   {id:'ing_chili_flakes',g:1,measure:'½ tsp'},
   {id:'ing_sesame_seeds',g:10,state:'raw',measure:'1 heaped tbsp'},
   {id:'ing_water',g:45,measure:'3 tbsp'}
  ],
  steps:[
   'Cut carrot and zucchini into matchsticks. Steam in a covered skillet with water for 4 minutes. Wilt spinach alongside, then transfer each vegetable to a separate pile.',
   'Warm shredded cooked chicken and edamame with crushed garlic, soy sauce and chili flakes for 4 minutes. Remove and press cooked rice into the hot nonstick pan for 5 minutes to crisp.',
   'Arrange the vegetables and chicken over the rice and scatter with sesame seeds.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Sesame seeds.'}},
 {id:'h134',title:'Crispy breakfast potatoes with sesame greens',meal:'breakfast',style:'Korean-inspired',inspiration:'crispy potatoes spinach',targets:['constipation','bloodPressure'],time:{prep:12,cook:16},
  ingredients:[
   {id:'ing_potatoes',g:160,state:'cooked',measure:'1 cup diced'},
   {id:'ing_edamame',g:220,state:'cooked',measure:'1⅓ cups shelled'},
   {id:'ing_spinach',g:100,state:'raw',measure:'3 packed cups'},
   {id:'ing_sesame_seeds',g:15,state:'raw',measure:'1½ tbsp'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_soy_sauce',g:5,state:'raw',measure:'1 tsp'},
   {id:'ing_chili_flakes',g:1,measure:'½ tsp'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Toast the sesame seeds in a dry skillet for 2 minutes. Crush half with the chili flakes and set the rest aside.',
   'Press diced cooked potatoes into a hot nonstick skillet. Leave for 5 minutes to form a crust, turn and cook for another 5 minutes. Transfer to a plate.',
   'Add minced garlic, edamame and water to the pan. Cover for 2 minutes, then add spinach and stir for 2 minutes until wilted. Toss with soy sauce and the crushed sesame mixture.',
   'Spoon the greens beside the potatoes to keep the edges crisp. Finish with the reserved sesame seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the potatoes separately in a dry pan and heat both portions to 74 °C.',addFresh:'Toasted sesame seeds.'}},
 {id:'h135',title:'Blueberry apple oat crumble with walnut yogurt',meal:'breakfast',style:'American-inspired',inspiration:'blueberry apple crumble yogurt',targets:['constipation','weightGain'],time:{prep:12,cook:22},
  ingredients:[
   {id:'ing_blueberries',g:100,state:'raw',measure:'⅔ cup'},
   {id:'ing_apples',g:120,state:'raw',measure:'1 cup'},
   {id:'ing_oats',g:45,state:'dry',measure:'½ cup'},
   {id:'ing_greek_yogurt',g:270,state:'raw',measure:'1⅛ cups'},
   {id:'ing_walnuts',g:15,state:'raw',measure:'2 tbsp'},
   {id:'ing_chia_seeds',g:12,state:'raw',measure:'1 tbsp'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Dice the apple and toss with blueberries and chia seeds in a small baking dish.',
   'Rub oats with half the chopped walnuts and water to make damp clusters. Scatter over the fruit. Bake at 190 °C for 22 minutes until bubbling.',
   'Fold the rest of the walnuts into Greek yogurt and spoon alongside.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Walnut yogurt.'}},
 {id:'h136',title:'Loaded baked potato with chicken & corn relish',meal:'main',style:'American-inspired',inspiration:'loaded baked potato chicken',targets:['constipation','bloodPressure'],time:{prep:12,cook:18},
  ingredients:[
   {id:'ing_potatoes',g:220,state:'cooked',measure:'1 large potato'},
   {id:'ing_chicken',g:85,state:'cooked',measure:'¾ cup'},
   {id:'ing_sweet_corn',g:90,state:'cooked',measure:'½ cup'},
   {id:'ing_white_beans',g:80,state:'cooked',measure:'½ cup'},
   {id:'ing_greek_yogurt',g:60,state:'raw',measure:'¼ cup'},
   {id:'ing_jalapeno',g:10,state:'raw',measure:'⅔ pepper'},
   {id:'ing_tomatoes',g:100,state:'raw',measure:'½ cup'},
   {id:'ing_lime',g:15,state:'raw',measure:'1 tbsp'}
  ],
  steps:[
   'Split a cooked potato and scoop out most of the middle. Mash with white beans and half the Greek yogurt. Fold in diced cooked chicken.',
   'Pile into the skins and bake at 210 °C for 18 minutes until hot throughout.',
   'Mix corn with diced tomato, minced jalapeño and lime juice. Spoon over the potato with the remaining yogurt.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Corn relish and yogurt.'}},
 {id:'h137',title:'Lentil & mint salad with roasted edamame',meal:'main',style:'Mediterranean-inspired',inspiration:'lentil cucumber parsley salad',targets:['constipation','bloodPressure'],time:{prep:12,cook:12},
  ingredients:[
   {id:'ing_lentils',g:100,state:'cooked',measure:'½ cup'},
   {id:'ing_edamame',g:150,state:'cooked',measure:'1 cup'},
   {id:'ing_parsley',g:30,state:'raw',measure:'½ cup chopped'},
   {id:'ing_mint',g:10,state:'raw',measure:'3 tbsp chopped'},
   {id:'ing_cucumber',g:120,state:'raw',measure:'1¼ cups'},
   {id:'ing_tomatoes',g:120,state:'raw',measure:'⅔ cup'},
   {id:'ing_lemon',g:30,state:'raw',measure:'2 tbsp'},
   {id:'ing_pumpkin_seeds',g:20,state:'raw',measure:'2 tbsp'}
  ],
  steps:[
   'Pat the cooked edamame dry. Roast on parchment at 210 °C for 12 minutes, adding pumpkin seeds for the last 4 minutes.',
   'Chop parsley and mint finely. Toss with lentils, diced cucumber and tomatoes and lemon juice. Scatter the roasted edamame and seeds on top.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Herbs, vegetables and crunchy topping.'}},
 {id:'h138',title:'Garlicky prawn & butter bean skillet',meal:'main',style:'Mediterranean-inspired',inspiration:'shrimp white beans tomatoes',targets:['constipation','insulinResistance'],time:{prep:12,cook:14},
  ingredients:[
   {id:'ing_shrimps_prawns',g:85,state:'cooked',measure:'about 10 medium prawns'},
   {id:'ing_white_butter_beans',g:160,state:'cooked',measure:'⅞ cup'},
   {id:'ing_spinach',g:100,state:'raw',measure:'3⅓ cups'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'⅞ cup'},
   {id:'ing_garlic',g:6,state:'raw',measure:'2 cloves'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_parsley',g:10,state:'raw',measure:'2½ tbsp'},
   {id:'ing_water',g:60,measure:'4 tbsp'}
  ],
  steps:[
   'Simmer chopped tomatoes, sliced garlic and water for 8 minutes. Mash a few butter beans into the sauce and add the rest whole.',
   'Stir in spinach and cooked peeled prawns and heat through for 6 minutes. Finish with chopped parsley and lemon juice.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Parsley and lemon.'}},
 {id:'h139',title:'Apple beet breakfast with toasted buckwheat',meal:'breakfast',style:'Central European-inspired',inspiration:'buckwheat yogurt apple bowl',targets:['constipation','bloodPressure'],time:{prep:12,cook:8},
  ingredients:[
   {id:'ing_buckwheat',g:140,state:'cooked',measure:'⅞ cup'},
   {id:'ing_apples',g:120,state:'raw',measure:'1 cup'},
   {id:'ing_beetroot',g:80,state:'cooked',measure:'½ cup'},
   {id:'ing_greek_yogurt',g:250,state:'raw',measure:'1 cup'},
   {id:'ing_flax_seeds',g:15,state:'raw',measure:'1½ tbsp'},
   {id:'ing_walnuts',g:15,state:'raw',measure:'2 tbsp'}
  ],
  steps:[
   'Pat cooked buckwheat dry and toast in a wide dry skillet for 8 minutes, stirring often. Cool.',
   'Grate apple and cooked beetroot. Swirl through Greek yogurt with ground flax seeds. Top with buckwheat and chopped walnuts.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Apple, yogurt and walnuts.'}},
 {id:'h140',title:'Mushroom & lentil cottage pie',meal:'main',style:'British-inspired',inspiration:'vegan lentil cottage pie',targets:['constipation','bloodPressure'],time:{prep:12,cook:32},note:'Nutrition estimates use defatted soy flour as a proxy for dry soya chunks.',
  ingredients:[
   {id:'ing_mushrooms',g:150,state:'cooked',measure:'1 cup'},
   {id:'ing_lentils',g:70,state:'cooked',measure:'⅓ cup'},
   {id:'ing_soya_chunks',g:45,state:'dry',measure:'½ cup'},
   {id:'ing_potatoes',g:150,state:'cooked',measure:'⅞ cup'},
   {id:'ing_carrots',g:80,state:'raw',measure:'¾ cup'},
   {id:'ing_onion',g:50,state:'raw',measure:'⅓ cup'},
   {id:'ing_rosemary',g:1,measure:'½ tsp'},
   {id:'ing_tomato_paste',g:20,state:'raw',measure:'1¼ tbsp'},
   {id:'ing_water',g:500,measure:'2⅛ cups'}
  ],
  steps:[
   'Reserve 150 ml water. Cook dry soya chunks in the rest according to the packet, drain, squeeze and chop.',
   'Soften diced onion, carrots and mushrooms with rosemary and 100 ml reserved water for 8 minutes. Stir in tomato paste, lentils and soya and transfer to a small baking dish.',
   'Mash cooked potatoes with the last 50 ml hot water. Spread over the filling, ridge with a fork and bake at 210 °C for 18 minutes until browned.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat to 74 °C.',addFresh:''}},
 {id:'h141',title:'Tuna, potato & French bean salad with lemon',meal:'main',style:'French-inspired',inspiration:'tuna potato green bean salad',targets:['constipation','bloodPressure'],time:{prep:12,cook:0},
  ingredients:[
   {id:'ing_canned_tuna',g:90,state:'drained',measure:'1 small can'},
   {id:'ing_french_beans',g:150,state:'cooked',measure:'1¼ cups'},
   {id:'ing_white_beans',g:120,state:'cooked',measure:'⅔ cup'},
   {id:'ing_potatoes',g:120,state:'cooked',measure:'¾ cup'},
   {id:'ing_tomatoes',g:120,state:'raw',measure:'⅔ cup'},
   {id:'ing_lemon',g:25,state:'raw',measure:'1⅔ tbsp'},
   {id:'ing_parsley',g:8,state:'raw',measure:'2 tbsp'},
   {id:'ing_black_pepper',g:1,measure:'½ tsp'}
  ],
  steps:[
   'Mash two spoonfuls of white beans with lemon juice, black pepper and finely chopped parsley to make a dressing.',
   'Slice the cooked potatoes and toss with French beans, remaining white beans and half the dressing. Arrange tomato wedges and drained tuna over the top and spoon on the rest.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Tomatoes and dressing.'}},
 {id:'h142',title:'Rosemary roasted vegetables with white bean purée',meal:'main',style:'French-inspired',inspiration:'roasted vegetables white bean puree',targets:['constipation','bloodPressure'],time:{prep:12,cook:28},note:'Nutrition estimates use defatted soy flour as a proxy for dry soya chunks.',
  ingredients:[
   {id:'ing_zucchini',g:150,state:'raw',measure:'1¼ cups'},
   {id:'ing_bell_peppers',g:120,state:'raw',measure:'¾ cup'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'⅞ cup'},
   {id:'ing_onion',g:50,state:'raw',measure:'⅓ cup'},
   {id:'ing_garlic',g:6,state:'raw',measure:'2 cloves'},
   {id:'ing_rosemary',g:1,measure:'½ tsp'},
   {id:'ing_white_beans',g:110,state:'cooked',measure:'⅔ cup'},
   {id:'ing_soya_chunks',g:40,state:'dry',measure:'½ cup'},
   {id:'ing_water',g:500,measure:'2⅛ cups'}
  ],
  steps:[
   'Reserve 60 ml water. Cook dry soya chunks in the rest following the packet directions. Drain, squeeze and slice.',
   'Roast diced zucchini, bell pepper, tomatoes and onion with rosemary and peeled garlic at 210 °C for 20 minutes. Fold in soya for the last 5 minutes.',
   'Blend the roasted garlic with warm white beans and reserved hot water until smooth. Spoon the vegetables and pan juices over the purée.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat to 74 °C.',addFresh:''}},
 {id:'h143',title:'Tuscan bread soup with spinach & white beans',meal:'main',style:'Italian-inspired',inspiration:'white bean spinach bread soup',targets:['constipation','bloodPressure'],time:{prep:12,cook:20},
  ingredients:[
   {id:'ing_white_beans',g:110,state:'cooked',measure:'⅔ cup'},
   {id:'ing_spinach',g:100,state:'raw',measure:'3⅓ cups'},
   {id:'ing_carrots',g:80,state:'raw',measure:'¾ cup'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'⅞ cup'},
   {id:'ing_garlic',g:5,state:'raw',measure:'2 small cloves'},
   {id:'ing_sourdough_bread',g:60,state:'raw',measure:'1 thick slice'},
   {id:'ing_edamame',g:110,state:'cooked',measure:'¾ cup'},
   {id:'ing_water',g:300,measure:'1¼ cups'}
  ],
  steps:[
   'Simmer finely diced carrots, tomatoes and minced garlic in water for 12 minutes.',
   'Mash half the white beans into the broth. Add remaining beans, edamame and spinach and simmer for 5 minutes.',
   'Tear toasted sourdough into chunks and simmer in the soup for 3 minutes to thicken.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Sourdough toast.'}},
 {id:'h144',title:'Chicken penne with walnut & broccolini sauce',meal:'main',style:'Italian-inspired',inspiration:'chicken broccoli penne',targets:['constipation','bloodPressure'],time:{prep:12,cook:10},
  ingredients:[
   {id:'ing_penne_pasta',g:140,state:'cooked',measure:'1⅛ cups'},
   {id:'ing_broccolini',g:180,state:'raw',measure:'10 stems'},
   {id:'ing_chicken',g:80,state:'cooked',measure:'⅔ cup'},
   {id:'ing_walnuts',g:20,state:'raw',measure:'2½ tbsp'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_green_peas',g:80,state:'cooked',measure:'½ cup'},
   {id:'ing_water',g:100,measure:'½ cup'}
  ],
  steps:[
   'Slice broccolini stems thinly. Cover and steam stems and florets with garlic in the water for 5 minutes.',
   'Blend half the broccolini with the garlic, cooking liquid, walnuts and lemon juice.',
   'Toss cooked penne, sliced cooked chicken, peas and remaining broccolini in the blended sauce over low heat for 5 minutes.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat to 74 °C.',addFresh:''}},
 {id:'h145',title:'Pineapple prawn rice with chili peanuts',meal:'main',style:'Thai-inspired',inspiration:'pineapple shrimp fried rice',targets:['constipation','weightGain'],time:{prep:12,cook:12},
  ingredients:[
   {id:'ing_rice',g:150,state:'cooked',measure:'⅞ cup'},
   {id:'ing_shrimps_prawns',g:85,state:'cooked',measure:'about 10 medium prawns'},
   {id:'ing_pineapple',g:100,state:'raw',measure:'⅔ cup'},
   {id:'ing_green_peas',g:120,state:'cooked',measure:'¾ cup'},
   {id:'ing_carrots',g:80,state:'raw',measure:'¾ cup'},
   {id:'ing_peanuts',g:20,state:'raw',measure:'2¼ tbsp'},
   {id:'ing_chili_flakes',g:1,measure:'½ tsp'},
   {id:'ing_lime',g:20,state:'raw',measure:'1⅓ tbsp'},
   {id:'ing_ginger',g:6,state:'raw',measure:'1 tbsp grated'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Sear pineapple cubes in a dry skillet for 3 minutes and set aside. Steam finely diced carrots with water for 4 minutes.',
   'Add cooked rice, peas, cooked prawns, chili flakes and grated ginger. Stir over high heat for 5 minutes until hot. Return pineapple to the pan.',
   'Finish with crushed peanuts and lime juice.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Reheat the cooked base to 74 °C before adding toppings.',addFresh:'Peanuts and lime.'}},
 {id:'h146',title:'Ginger-lime red lentil soup with crushed peanuts',meal:'main',style:'Thai-inspired',inspiration:'red lentil soup peanuts',targets:['constipation','bloodPressure'],time:{prep:10,cook:24},
  ingredients:[
   {id:'ing_red_lentils',g:65,state:'dry',measure:'⅓ cup dry'},
   {id:'ing_edamame',g:120,state:'cooked',measure:'¾ cup shelled'},
   {id:'ing_carrots',g:150,state:'raw',measure:'2 medium carrots'},
   {id:'ing_ginger',g:8,state:'raw',measure:'4 tsp grated'},
   {id:'ing_lime',g:20,state:'raw',measure:'1 tbsp + 1 tsp juice'},
   {id:'ing_chili_flakes',g:1,measure:'½ tsp'},
   {id:'ing_peanuts',g:20,state:'raw',measure:'2 tbsp'},
   {id:'ing_water',g:350,measure:'1½ cups'}
  ],
  steps:[
   'Toast the peanuts in a dry saucepan for 3 minutes, stirring until golden. Crush coarsely and set aside.',
   'Add the water, rinsed red lentils, grated carrot, ginger and chili flakes to the pan. Bring to a boil, then cover and simmer for 18 minutes until the lentils fall apart.',
   'Mash some of the lentils against the side of the pan to thicken the soup. Stir in the edamame and simmer for 3 minutes.',
   'Take off the heat, squeeze in the lime juice and scatter the toasted peanuts over each bowl.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat to 74 °C, stirring often.',addFresh:'Lime juice and toasted peanuts.'}},

 {id:'h147',title:'Banana, date & sesame shake',meal:'smoothie',style:'Vegan smoothie',
  inspiration:'A creamy date shake with a nutty finish',targets:['healthy','cholesterol'],
  time:{prep:8,cook:0},
  ingredients:[
   {id:'ing_dates',g:22,state:'raw',measure:'3 small dates, pitted'},
   {id:'ing_banana',g:90,state:'raw',measure:'¾ medium, peeled'},
   {id:'ing_sesame_seeds',g:12,state:'raw',measure:'1 tbsp + 1 tsp'},
   {id:'ing_white_beans',g:95,state:'cooked',measure:'heaped ½ cup, drained'},
   {id:'ing_oats',g:20,state:'dry',measure:'¼ cup dry'},
   {id:'ing_water',g:240,measure:'1 cup'}
  ],
  steps:[
   'Chop the pitted dates and soak with the oats in half the water for 5 minutes. Grind the sesame seeds to a fine meal.',
   'Rinse the cooked white beans and blend with the dates, oats and soaking water until silky. Add sliced banana, sesame and the remaining cold water. Blend again until frothy.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Serve cold. Blend just before drinking.',addFresh:'Slice the banana just before blending.'}},

 {id:'h148',title:'Blueberry, beet & ginger smoothie',meal:'smoothie',style:'Vegan smoothie',
  inspiration:'A deep purple berry smoothie with fresh ginger',targets:['healthy','bloodPressure'],
  time:{prep:6,cook:0},
  ingredients:[
   {id:'ing_blueberries',g:110,state:'raw',measure:'¾ cup'},
   {id:'ing_beetroot',g:50,state:'cooked',measure:'⅓ cup diced'},
   {id:'ing_ginger',g:3,state:'raw',measure:'1½ tsp grated'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_pumpkin_seeds',g:25,state:'raw',measure:'3 tbsp'},
   {id:'ing_edamame',g:80,state:'cooked',measure:'½ cup shelled'},
   {id:'ing_water',g:210,measure:'⅞ cup'}
  ],
  steps:[
   'Grind the pumpkin seeds finely. Blend with chilled cooked edamame and half the water until creamy.',
   'Add diced cooked beetroot, blueberries, grated ginger, lemon juice and the rest of the cold water. Blend for another minute, until the color is even.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Serve cold. Blend just before drinking.',addFresh:'Grate the ginger and squeeze the lemon at serving time.'}},

 {id:'h149',title:'Apple, cucumber & mint smoothie',meal:'smoothie',style:'Vegan smoothie',
  inspiration:'A crisp green apple cooler',targets:['healthy','insulinResistance'],
  time:{prep:6,cook:0},
  ingredients:[
   {id:'ing_apples',g:100,state:'raw',measure:'1 small, cored'},
   {id:'ing_cucumber',g:100,state:'raw',measure:'1 cup chopped'},
   {id:'ing_mint',g:5,state:'raw',measure:'small handful'},
   {id:'ing_lime',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_edamame',g:130,state:'cooked',measure:'generous ¾ cup shelled'},
   {id:'ing_flax_seeds',g:12,state:'raw',measure:'1½ tbsp ground'},
   {id:'ing_water',g:180,measure:'¾ cup'}
  ],
  steps:[
   'Blend chopped cucumber, mint leaves, lime juice and water. Add chilled cooked edamame and blend until no pieces remain.',
   'Quarter the cored apple, leaving the skin on. Blend it into the cucumber mixture with ground flax seeds. Pour immediately, before the flax thickens.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Serve cold. Blend just before drinking.',addFresh:'Cut the apple and pick the mint leaves just before blending.'}},

 {id:'h150',title:'Pineapple, ginger & coconut smoothie',meal:'smoothie',style:'Vegan smoothie',
  inspiration:'A frosty pineapple drink with a little coconut creaminess',targets:['healthy','anemia'],
  time:{prep:6,cook:0},
  ingredients:[
   {id:'ing_pineapple',g:140,state:'raw',measure:'generous ¾ cup frozen chunks'},
   {id:'ing_ginger',g:3,state:'raw',measure:'1½ tsp grated'},
   {id:'ing_coconut_milk',g:12,state:'raw',measure:'2½ tsp'},
   {id:'ing_pumpkin_seeds',g:20,state:'raw',measure:'2 tbsp'},
   {id:'ing_white_beans',g:90,state:'cooked',measure:'½ cup, drained'},
   {id:'ing_lime',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_water',g:180,measure:'¾ cup'}
  ],
  steps:[
   'Grind the pumpkin seeds. Rinse the cooked white beans and blend with the ground seeds, water and coconut milk until silky.',
   'Add the frozen pineapple a few chunks at a time with the grated ginger. Blend until frosty, then pulse in the lime juice.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Serve cold. Blend just before drinking.',addFresh:'Keep the pineapple frozen until blending.'}},

 {id:'h151',title:'Peanut, apple & date oat shake',meal:'smoothie',style:'Vegan smoothie',
  inspiration:'An apple and peanut snack in a glass',targets:['weightGain','healthy'],
  time:{prep:8,cook:0},
  ingredients:[
   {id:'ing_apples',g:120,state:'raw',measure:'1 small, cored'},
   {id:'ing_dates',g:15,state:'raw',measure:'2 small dates, pitted'},
   {id:'ing_peanuts',g:25,state:'raw',measure:'2½ tbsp dry-roasted'},
   {id:'ing_oats',g:45,state:'dry',measure:'heaped ½ cup dry'},
   {id:'ing_pumpkin_seeds',g:25,state:'raw',measure:'3 tbsp'},
   {id:'ing_water',g:300,measure:'1¼ cups'}
  ],
  steps:[
   'Finely chop the pitted dates. Soften them with the oats in half the water for 5 minutes.',
   'Grind the peanuts and pumpkin seeds. Blend with the soaked oats, dates and soaking liquid, then add diced apple and the rest of the water. Blend until the peel is finely broken down.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Serve cold. Blend just before drinking.',addFresh:'Core and dice the apple on the day.'}},

 {id:'h152',title:'Avocado, kiwi & basil smoothie',meal:'smoothie',style:'Vegan smoothie',
  inspiration:'A citrusy green smoothie with fresh basil',targets:['healthy','insulinResistance'],
  time:{prep:5,cook:0},
  ingredients:[
   {id:'ing_avocado',g:45,state:'raw',measure:'⅓ small, flesh only'},
   {id:'ing_kiwi',g:90,state:'raw',measure:'1 large, peeled'},
   {id:'ing_basil',g:5,state:'raw',measure:'10 large leaves'},
   {id:'ing_spinach',g:35,state:'raw',measure:'1 packed cup'},
   {id:'ing_edamame',g:130,state:'cooked',measure:'generous ¾ cup shelled'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_water',g:210,measure:'⅞ cup'}
  ],
  steps:[
   'Blend spinach, basil leaves, chilled cooked edamame and water until smooth.',
   'Scoop in the avocado. Add chopped kiwi and lemon juice and blend briefly until the drink turns creamy.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Serve cold. Blend just before drinking.',addFresh:'Cut the avocado and peel the kiwi just before blending.'}},

 {id:'h153',title:'Tomato, red pepper & lemon smoothie',meal:'smoothie',style:'Vegan smoothie',
  inspiration:'A chilled savory drink inspired by Spanish vegetable soups',targets:['healthy','skin'],
  time:{prep:7,cook:0},
  ingredients:[
   {id:'ing_tomatoes',g:150,state:'raw',measure:'1 large, ripe'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'1 small red pepper'},
   {id:'ing_carrots',g:40,state:'raw',measure:'½ medium'},
   {id:'ing_cucumber',g:70,state:'raw',measure:'⅔ cup chopped'},
   {id:'ing_white_beans',g:100,state:'cooked',measure:'heaped ½ cup, drained'},
   {id:'ing_flax_seeds',g:10,state:'raw',measure:'1 tbsp ground'},
   {id:'ing_pumpkin_seeds',g:15,state:'raw',measure:'1½ tbsp'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_water',g:100,measure:'6 tbsp + 2 tsp'}
  ],
  steps:[
   'Core the tomato, seed the red bell pepper and grate the carrot. Blend with cucumber and cold water until liquid.',
   'Rinse the cooked white beans and blend them in with ground flax seeds, finely ground pumpkin seeds and lemon juice. Serve in a chilled glass.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Serve cold. Blend just before drinking.',addFresh:'Chop the fresh vegetables just before blending.'}},

 {id:'h154',title:'Honeyed kiwi yogurt with toasted oat clusters',meal:'breakfast',style:'Cafe-style',
  inspiration:'A crunchy breakfast parfait',targets:['weightGain','constipation'],
  time:{prep:7,cook:8},
  ingredients:[
   {id:'ing_greek_yogurt',g:270,state:'raw',measure:'1 cup + 2 tbsp'},
   {id:'ing_kiwi',g:100,state:'raw',measure:'1 large, peeled'},
   {id:'ing_oats',g:35,state:'dry',measure:'scant ½ cup dry'},
   {id:'ing_walnuts',g:15,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_flax_seeds',g:10,state:'raw',measure:'1 tbsp ground'},
   {id:'ing_honey',g:7,state:'raw',measure:'1 tsp'},
   {id:'ing_water',g:15,measure:'1 tbsp'}
  ],
  steps:[
   'Mix the ground flax seeds with the water and honey. Stir in oats and chopped walnuts, pinching the mixture into small clusters.',
   'Spread the clusters in a nonstick skillet. Toast over medium-low heat for 8 minutes, turning gently until golden. Cool completely to crisp.',
   'Layer Greek yogurt with diced kiwi and scatter the clusters on top just before eating.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve cold.',addFresh:'Kiwi and oat clusters. Store the clusters separately.'}},

 {id:'h155',title:'Zucchini & white bean breakfast cakes with dill yogurt',meal:'breakfast',style:'Mediterranean-inspired',
  inspiration:'Pan-browned vegetable cakes with a cool herb dip',targets:['insulinResistance','bloodPressure'],
  time:{prep:12,cook:12},
  ingredients:[
   {id:'ing_zucchini',g:140,state:'raw',measure:'1 small'},
   {id:'ing_white_beans',g:60,state:'cooked',measure:'⅓ cup, drained'},
   {id:'ing_gram_flour',g:25,state:'dry',measure:'¼ cup dry'},
   {id:'ing_flax_seeds',g:10,state:'raw',measure:'1 tbsp ground'},
   {id:'ing_greek_yogurt',g:200,state:'raw',measure:'generous ¾ cup'},
   {id:'ing_dill',g:6,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_black_pepper',g:1,measure:'½ tsp'}
  ],
  steps:[
   'Grate the zucchini and press gently, reserving the juice. Mash the cooked white beans with black pepper. Fold in the zucchini, gram flour and ground flax. Add just enough reserved juice to make a soft mixture that holds together.',
   'Shape four thin cakes. Cook in a wide nonstick skillet over medium-low heat for 6 minutes on each side until golden with firm, cooked centers.',
   'Stir chopped dill and lemon juice into Greek yogurt. Serve the cool dip alongside the cakes.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked portion to 74 °C before assembling.',addFresh:'Lemon and dill yogurt.'}},

 {id:'h156',title:'Warm lentils with blistered tomatoes & garlic yogurt',meal:'breakfast',style:'Eastern Mediterranean-inspired',
  inspiration:'A warm breakfast spooned over garlicky yogurt',targets:['bloodPressure','insulinResistance'],
  time:{prep:8,cook:10},
  ingredients:[
   {id:'ing_lentils',g:135,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'1 large'},
   {id:'ing_spinach',g:60,state:'raw',measure:'2 packed cups'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_greek_yogurt',g:190,state:'raw',measure:'¾ cup'},
   {id:'ing_pumpkin_seeds',g:12,state:'raw',measure:'1 heaped tbsp'},
   {id:'ing_mint',g:4,state:'raw',measure:'1 tbsp chopped'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Dry-toast the pumpkin seeds for 2 minutes and set aside. Cut the tomato into thick wedges and sear in the same hot pan for 4 minutes until blistered.',
   'Move the tomato to one side. Add cooked lentils, water and spinach. Cover and heat for 4 minutes, then gently fold the wedges through.',
   'Grate the garlic into Greek yogurt and spread over a plate. Spoon the warm lentils on top and finish with torn mint and toasted seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked portion to 74 °C before assembling.',addFresh:'Garlic yogurt, mint and pumpkin seeds.'}},

 {id:'h157',title:'Crispy buckwheat, edamame & pepper breakfast skillet',meal:'breakfast',style:'Savory vegan breakfast',
  inspiration:'A breakfast hash with toasted grains',targets:['healthy','bloodPressure'],
  time:{prep:9,cook:14},
  ingredients:[
   {id:'ing_buckwheat',g:100,state:'cooked',measure:'generous ½ cup cooked'},
   {id:'ing_edamame',g:190,state:'cooked',measure:'1¼ cups shelled'},
   {id:'ing_bell_peppers',g:120,state:'raw',measure:'1 medium red pepper'},
   {id:'ing_onion',g:40,state:'raw',measure:'⅓ small'},
   {id:'ing_pumpkin_seeds',g:25,state:'raw',measure:'3 tbsp'},
   {id:'ing_parsley',g:8,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_lemon',g:20,state:'raw',measure:'1 tbsp + 1 tsp juice'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Toast the pumpkin seeds in a dry skillet for 2 minutes. Crush half with parsley, lemon juice and half the water to make a coarse green dressing.',
   'Soften diced onion and red bell pepper in the remaining water for 5 minutes. Add cooked edamame and heat for 2 minutes, then transfer to a bowl.',
   'Press drained cooked buckwheat into the hot nonstick pan. Leave undisturbed for 5 minutes to crisp. Fold through the vegetables and finish with the green dressing and remaining seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked portion to 74 °C before assembling.',addFresh:'Parsley dressing and reserved pumpkin seeds.'}},

 {id:'h158',title:'Mushroom & spinach breakfast wraps with ginger peas',meal:'breakfast',style:'Indian-inspired vegan breakfast',
  inspiration:'Thin gram flour wraps with a savory filling',targets:['healthy','anemia'],
  time:{prep:12,cook:18},
  ingredients:[
   {id:'ing_gram_flour',g:55,state:'dry',measure:'heaped ½ cup dry'},
   {id:'ing_spinach',g:80,state:'raw',measure:'2½ packed cups'},
   {id:'ing_mushrooms',g:100,state:'cooked',measure:'⅔ cup sliced, cooked'},
   {id:'ing_green_peas',g:60,state:'cooked',measure:'⅓ cup cooked'},
   {id:'ing_edamame',g:130,state:'cooked',measure:'generous ¾ cup shelled'},
   {id:'ing_ginger',g:5,state:'raw',measure:'2½ tsp grated'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_water',g:150,measure:'½ cup + 2 tbsp'}
  ],
  steps:[
   'Whisk gram flour with 120 ml water. Let the batter rest while you make the filling.',
   'Brown the sliced mushrooms for 3 minutes in a dry nonstick pan. Add grated ginger, peas, cooked edamame and the remaining water. Mash roughly, fold in spinach and cook for 3 minutes until wilted. Stir in lemon juice and transfer to a bowl.',
   'Pour half the batter into the hot pan and swirl thinly. Cook for 4 minutes, flip and cook for 2 minutes more until set throughout. Repeat with the remaining batter. Divide the filling between the wraps, roll them up and serve any extra filling alongside.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked portion to 74 °C before assembling.',addFresh:'Lemon juice. Keep the wraps and filling separate until serving.'}},

 {id:'h159',title:'Pink beet & chickpea bowl with lemon quinoa',meal:'main',style:'Mediterranean-inspired',
  inspiration:'Beetroot spread with a lemony grain salad',targets:['anemia','healthy'],
  time:{prep:14,cook:4},
  ingredients:[
   {id:'ing_beetroot',g:90,state:'cooked',measure:'½ cup diced, cooked'},
   {id:'ing_chickpeas',g:100,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_lemon',g:30,state:'raw',measure:'2 tbsp juice'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_water',g:45,measure:'3 tbsp'},
   {id:'ing_quinoa',g:100,state:'cooked',measure:'generous ½ cup cooked'},
   {id:'ing_edamame',g:120,state:'cooked',measure:'¾ cup shelled'},
   {id:'ing_cucumber',g:80,state:'raw',measure:'¾ cup diced'},
   {id:'ing_parsley',g:12,state:'raw',measure:'3 tbsp chopped'},
   {id:'ing_pumpkin_seeds',g:20,state:'raw',measure:'2 tbsp'}
  ],
  steps:[
   'Toast the pumpkin seeds for 4 minutes in a dry skillet. Set aside to cool.',
   'Blend cooked beetroot, chickpeas, garlic, half the lemon juice and the water into a bright pink spread. Sweep it around one side of a wide bowl.',
   'Toss the quinoa and cooked edamame with diced cucumber, parsley and remaining lemon juice. Spoon beside the spread and top with toasted seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled. Pack the spread separately to keep the quinoa bright.',addFresh:'Cucumber, parsley and pumpkin seeds.'}},

 {id:'h160',title:'Golden carrot ribbons with lentil & walnut patties',meal:'main',style:'Mediterranean-inspired',
  inspiration:'Baked herb patties with a white bean dressing',targets:['skin','anemia'],
  time:{prep:15,cook:24},
  ingredients:[
   {id:'ing_lentils',g:80,state:'cooked',measure:'scant ½ cup cooked'},
   {id:'ing_gram_flour',g:30,state:'dry',measure:'¼ cup + 1 tbsp dry'},
   {id:'ing_walnuts',g:12,state:'raw',measure:'1½ tbsp chopped'},
   {id:'ing_pumpkin_seeds',g:30,state:'raw',measure:'3 tbsp'},
   {id:'ing_parsley',g:10,state:'raw',measure:'¼ cup loosely chopped'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_white_beans',g:85,state:'cooked',measure:'½ cup cooked'},
   {id:'ing_lemon',g:30,state:'raw',measure:'2 tbsp juice'},
   {id:'ing_carrots',g:90,state:'raw',measure:'1 medium'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'1 small red pepper'},
   {id:'ing_water',g:70,measure:'¼ cup + 2 tsp'}
  ],
  steps:[
   'Grind the pumpkin seeds finely. Mash drained lentils with ground pumpkin seeds, gram flour, finely chopped walnuts, half the parsley, half the crushed garlic and 25 ml water. Press into four small patties about 1 cm thick.',
   'Bake on parchment at 210 °C for 24 minutes, turning after 12 minutes. The centers should be firm and cooked through.',
   'Blend the white beans with the remaining garlic, 45 ml water and half the lemon juice. Peel the carrot into ribbons and toss with red bell pepper strips, remaining parsley and lemon juice.',
   'Spoon the bean dressing into a bowl. Set the warm patties on one side and coil the carrot and pepper salad beside them.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the patties to 74 °C in the oven to crisp the edges.',addFresh:'Carrot ribbons, pepper salad and white bean dressing.'}},

 {id:'h161',title:'Charred zucchini & basil bowl with red pepper sauce',meal:'main',style:'Mediterranean-inspired',
  inspiration:'Grilled vegetables over herbed bulgur',targets:['healthy','bloodPressure'],
  time:{prep:12,cook:22},
  ingredients:[
   {id:'ing_zucchini',g:160,state:'raw',measure:'1 small'},
   {id:'ing_bell_peppers',g:150,state:'raw',measure:'1 large red pepper'},
   {id:'ing_tomatoes',g:100,state:'raw',measure:'1 medium'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_basil',g:10,state:'raw',measure:'½ cup fresh leaves'},
   {id:'ing_dalia_bulgur',g:120,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_soya_chunks',g:45,state:'dry',measure:'½ cup + 1 tbsp dry'},
   {id:'ing_sunflower_seeds',g:20,state:'raw',measure:'2 tbsp'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_water',g:400,measure:'1⅔ cups'}
  ],
  steps:[
   'Halve and seed the red pepper. Roast cut side down with the halved tomato and unpeeled garlic at 220 °C for 22 minutes until the edges blister.',
   'Meanwhile cook dry soya chunks in the water according to the packet. Drain, squeeze and slice. Sear long zucchini slices in a hot dry skillet for 3 minutes per side, then brown the soya in the same pan for 4 minutes.',
   'Squeeze the roasted garlic from its skin. Blend with the red pepper, tomato, lemon juice and half the sunflower seeds.',
   'Fold torn basil leaves into the bulgur. Layer on the zucchini and soya, spoon on the red sauce and finish with the remaining seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked portion to 74 °C before assembling.',addFresh:'Basil and reserved sunflower seeds.'}},

 {id:'h162',title:'Green pea & asparagus bowl with lemony potato wedges',meal:'main',style:'Mediterranean-inspired',
  inspiration:'Crisp potatoes with a green pea spread and fresh dill',targets:['healthy','bloodPressure'],
  time:{prep:12,cook:25},
  ingredients:[
   {id:'ing_potatoes',g:160,state:'cooked',measure:'1 medium cooked potato'},
   {id:'ing_green_peas',g:120,state:'cooked',measure:'¾ cup cooked'},
   {id:'ing_edamame',g:150,state:'cooked',measure:'1 cup shelled'},
   {id:'ing_asparagus',g:120,state:'cooked',measure:'8 cooked spears'},
   {id:'ing_dill',g:6,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_lemon',g:30,state:'raw',measure:'2 tbsp juice'},
   {id:'ing_pumpkin_seeds',g:20,state:'raw',measure:'2 tbsp'},
   {id:'ing_rosemary',g:1,measure:'½ tsp dried'},
   {id:'ing_water',g:45,measure:'3 tbsp'}
  ],
  steps:[
   'Cut the cooked potato into wedges and press rosemary onto the cut sides. Roast on parchment at 220 °C for 25 minutes, turning halfway. Lay the asparagus alongside for the last 5 minutes.',
   'Blend the peas, half the cooked edamame, half the dill, water and half the lemon juice into a thick green spread.',
   'Spoon the spread into a bowl and top with the wedges and asparagus. Toss remaining edamame with the rest of the dill and lemon juice. Spoon over the top with the pumpkin seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the wedges and asparagus to 74 °C. Serve the pea spread cold.',addFresh:'Dill, lemon and pumpkin seeds.'}},

 {id:'h163',title:'Tomato & black-eyed bean bowl with walnut herb crumbs',meal:'main',style:'Mediterranean-inspired',
  inspiration:'Warm garlicky beans with a crunchy bread topping',targets:['skin','anemia'],
  time:{prep:12,cook:18},
  ingredients:[
   {id:'ing_black_eyed_beans',g:150,state:'cooked',measure:'scant 1 cup cooked'},
   {id:'ing_tomatoes',g:180,state:'raw',measure:'1 large'},
   {id:'ing_spinach',g:80,state:'raw',measure:'2½ packed cups'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'1 small red pepper'},
   {id:'ing_soya_chunks',g:30,state:'dry',measure:'⅓ cup dry'},
   {id:'ing_walnuts',g:15,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_sourdough_bread',g:35,state:'raw',measure:'1 small slice'},
   {id:'ing_oregano',g:1,measure:'½ tsp dried'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_water',g:350,measure:'1½ cups'}
  ],
  steps:[
   'Reserve 45 ml water and cook the dry soya chunks in the rest according to the packet. Drain, squeeze and chop.',
   'Meanwhile tear the sourdough into coarse crumbs. Toast in a dry pan with chopped walnuts and oregano for 4 minutes, stirring until golden. Transfer to a plate.',
   'In the same pan soften diced red bell pepper and minced garlic in the reserved water for 4 minutes. Add diced tomato, black-eyed beans and chopped soya. Simmer for 8 minutes, then fold in spinach for 2 minutes until wilted.',
   'Fill a bowl with the warm beans, squeeze lemon juice over them and scatter the walnut crumbs on top.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the cooked portion to 74 °C before assembling.',addFresh:'Lemon juice and walnut crumbs. Keep the crumbs dry until serving.'}},

 {id:'h164',title:'Charred corn & avocado Buddha bowl',meal:'main',style:'Mexican-inspired',
  inspiration:'Layered bowl with charred corn & avocado',targets:['anemia','healthy'],
  time:{prep:12,cook:8},
  ingredients:[
   {id:'ing_quinoa',g:100,state:'cooked',measure:'generous ½ cup cooked'},
   {id:'ing_kidney_beans',g:100,state:'cooked',measure:'heaped ½ cup cooked'},
   {id:'ing_sweet_corn',g:80,state:'cooked',measure:'½ cup cooked'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'1 small red pepper'},
   {id:'ing_avocado',g:50,state:'raw',measure:'⅓ medium'},
   {id:'ing_jalapeno',g:8,state:'raw',measure:'½ pepper'},
   {id:'ing_lime',g:25,state:'raw',measure:'1 tbsp + 2 tsp juice'},
   {id:'ing_greek_yogurt',g:150,state:'raw',measure:'⅔ cup'},
   {id:'ing_pumpkin_seeds',g:15,state:'raw',measure:'1½ tbsp'}
  ],
  steps:[
   'Pat the corn dry. Char it with strips of red bell pepper in a hot dry skillet for 8 minutes, turning only when the edges brown.',
   'Mash the avocado with minced jalapeño and lime juice. Swirl into the Greek yogurt, leaving green streaks.',
   'Spread quinoa across a bowl. Arrange the kidney beans, charred corn and peppers in sections. Spoon the avocado cream into the center and sprinkle with pumpkin seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Avocado cream and pumpkin seeds.'}},

 {id:'h165',title:'One-pot chicken, lime & black-eyed bean soup',meal:'main',style:'Mexican-inspired',
  inspiration:'Single-pot cooking with chicken, lime & black-eyed bean soup',targets:['healthy','anemia'],
  time:{prep:10,cook:21},
  ingredients:[
   {id:'ing_chicken',g:90,state:'cooked',measure:'¾ cup cooked, shredded'},
   {id:'ing_black_eyed_beans',g:120,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_tomatoes',g:180,state:'raw',measure:'1 large'},
   {id:'ing_onion',g:50,state:'raw',measure:'½ small'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_jalapeno',g:10,state:'raw',measure:'1 small'},
   {id:'ing_oregano',g:1,measure:'½ tsp dried'},
   {id:'ing_lime',g:20,state:'raw',measure:'1 tbsp + 1 tsp juice'},
   {id:'ing_water',g:280,measure:'1 cup + 3 tbsp'}
  ],
  steps:[
   'In a deep pot blister the halved tomato and jalapeño cut side down for 5 minutes. Crush the tomato with a spoon and snip the jalapeño into small pieces with kitchen scissors.',
   'Stir in chopped onion, grated garlic, oregano and water. Simmer covered for 10 minutes.',
   'Add the black-eyed beans, mash a few against the pot and stir in shredded cooked chicken. Simmer for 6 minutes until hot throughout. Finish with lime juice.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the soup to a rolling boil, stirring often.',addFresh:'Lime juice.'}},

 {id:'h166',title:'Ginger chickpea & beet Buddha bowl',meal:'main',style:'Indian-inspired',
  inspiration:'Layered bowl with ginger chickpea & beet',targets:['anemia','healthy'],
  time:{prep:12,cook:9},
  ingredients:[
   {id:'ing_chickpeas',g:120,state:'cooked',measure:'¾ cup cooked'},
   {id:'ing_buckwheat',g:90,state:'cooked',measure:'½ cup cooked'},
   {id:'ing_beetroot',g:90,state:'cooked',measure:'½ cup diced, cooked'},
   {id:'ing_cucumber',g:100,state:'raw',measure:'1 cup diced'},
   {id:'ing_bell_peppers',g:50,state:'raw',measure:'⅓ red pepper'},
   {id:'ing_ginger',g:5,state:'raw',measure:'2½ tsp grated'},
   {id:'ing_curry_powder',g:2,measure:'⅔ tsp'},
   {id:'ing_mint',g:6,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_greek_yogurt',g:190,state:'raw',measure:'¾ cup'},
   {id:'ing_lemon',g:20,state:'raw',measure:'1 tbsp + 1 tsp juice'},
   {id:'ing_water',g:30,measure:'2 tbsp'},
   {id:'ing_sunflower_seeds',g:12,state:'raw',measure:'1 heaped tbsp'}
  ],
  steps:[
   'Toast the sunflower seeds in a dry skillet for 2 minutes and set aside. Add the chickpeas, grated ginger, curry powder and water. Cook for 7 minutes, tossing until the spice mixture coats each chickpea.',
   'Grate half the cooked beetroot and stir into Greek yogurt with mint and lemon juice. Dice the rest.',
   'Fill a bowl with buckwheat, spiced chickpeas, cucumber, diced red bell pepper and beetroot. Add a spoonful of the pink yogurt and serve the rest alongside with the sunflower seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Mint yogurt, cucumber and seeds.'}},

 {id:'h167',title:'One-pot golden spinach & red lentil soup',meal:'main',style:'Indian-inspired',
  inspiration:'Single-pot cooking with golden spinach & red lentil soup',targets:['constipation'],
  time:{prep:8,cook:26},
  ingredients:[
   {id:'ing_red_lentils',g:70,state:'dry',measure:'generous ⅓ cup dry'},
   {id:'ing_spinach',g:90,state:'raw',measure:'3 packed cups'},
   {id:'ing_tomatoes',g:100,state:'raw',measure:'1 small'},
   {id:'ing_ginger',g:6,state:'raw',measure:'1 tbsp grated'},
   {id:'ing_turmeric_powder',g:1,measure:'⅓ tsp'},
   {id:'ing_greek_yogurt',g:170,state:'raw',measure:'¾ cup'},
   {id:'ing_psyllium_husk',g:2,state:'dry',measure:'about 1¼ tsp whole husks'},
   {id:'ing_lemon',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_water',g:450,measure:'scant 2 cups'}
  ],
  steps:[
   'Put the rinsed dry red lentils, ginger, turmeric and water in a saucepan. Bring to a boil, then cover and simmer gently for 18 minutes until soft.',
   'Stir in diced tomato and spinach. Simmer for 5 minutes until the leaves collapse. Keep the soup pourable. For meal prep, store this base before adding the husk or yogurt.',
   'Just before eating, remove from the heat. Whisk the whole psyllium husk gradually into the hot soup until evenly dispersed. Swirl in the Greek yogurt and lemon juice and serve promptly.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Bring the soup base to a rolling boil. Stir in the husk only when ready to serve.',addFresh:'Whole psyllium husk, Greek yogurt and lemon.'},
  note:'Use whole husks. Never swallow them dry. Follow the package instructions and drink at least 240 ml of water with the meal. Avoid psyllium if you have trouble swallowing. If you take oral medicines, check timing with a pharmacist.'},

 {id:'h168',title:'Sesame mushroom & cucumber Buddha bowl',meal:'main',style:'Japanese-inspired',
  inspiration:'Layered bowl with sesame mushroom & cucumber',targets:['healthy','bloodPressure'],
  time:{prep:10,cook:10},
  ingredients:[
   {id:'ing_rice',g:110,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_edamame',g:200,state:'cooked',measure:'1¼ cups shelled, cooked'},
   {id:'ing_mushrooms',g:150,state:'cooked',measure:'1 cup sliced, cooked'},
   {id:'ing_cucumber',g:100,state:'raw',measure:'1 cup sliced'},
   {id:'ing_carrots',g:60,state:'raw',measure:'1 small'},
   {id:'ing_sesame_seeds',g:20,state:'raw',measure:'2 tbsp'},
   {id:'ing_soy_sauce',g:5,state:'raw',measure:'1 tsp'},
   {id:'ing_ginger',g:4,state:'raw',measure:'2 tsp grated'},
   {id:'ing_lemon',g:20,state:'raw',measure:'1 tbsp + 1 tsp juice'},
   {id:'ing_water',g:15,measure:'1 tbsp'}
  ],
  steps:[
   'Toast the sesame seeds for 3 minutes in a dry skillet. Crush half with lemon juice, water and grated ginger.',
   'Brown the mushrooms for 6 minutes in the hot pan. Add soy sauce and toss for a final minute until glossy.',
   'Spread rice in a bowl. Arrange edamame, mushrooms, sliced cucumber and peeled carrot ribbons on top. Drizzle with the crushed sesame dressing and finish with the remaining seeds.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Cucumber, carrot ribbons and sesame dressing.'}},

 {id:'h169',title:'One-pot ginger chicken & buckwheat broth',meal:'main',style:'Japanese-inspired',
  inspiration:'Single-pot cooking with ginger chicken & buckwheat broth',targets:['healthy','bloodPressure'],
  time:{prep:8,cook:16},
  ingredients:[
   {id:'ing_chicken',g:80,state:'cooked',measure:'⅔ cup cooked, sliced'},
   {id:'ing_buckwheat',g:120,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_edamame',g:70,state:'cooked',measure:'½ cup shelled, cooked'},
   {id:'ing_broccolini',g:120,state:'raw',measure:'6 stems'},
   {id:'ing_mushrooms',g:90,state:'cooked',measure:'⅔ cup sliced, cooked'},
   {id:'ing_ginger',g:8,state:'raw',measure:'4 tsp grated'},
   {id:'ing_soy_sauce',g:5,state:'raw',measure:'1 tsp'},
   {id:'ing_water',g:320,measure:'1⅓ cups'}
  ],
  steps:[
   'Slice the broccolini stems thinly and keep the tips whole. Sear the mushrooms in a deep saucepan for 4 minutes.',
   'Add grated ginger, water, soy sauce and the sliced stems. Cover and simmer for 6 minutes.',
   'Add buckwheat, edamame, sliced cooked chicken and the broccolini tips. Simmer for 6 minutes until the chicken is hot and the tips are tender.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the soup to a rolling boil, stirring often.',addFresh:''}},

 {id:'h170',title:'Chili garlic carrots & crisp soya Buddha bowl',meal:'main',style:'Korean-inspired',
  inspiration:'Layered bowl with chili garlic carrots & crisp soya',targets:['healthy','anemia'],
  time:{prep:12,cook:16},
  ingredients:[
   {id:'ing_soya_chunks',g:50,state:'dry',measure:'⅔ cup dry'},
   {id:'ing_rice',g:100,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_spinach',g:100,state:'raw',measure:'3 packed cups'},
   {id:'ing_carrots',g:100,state:'raw',measure:'1 large'},
   {id:'ing_cucumber',g:80,state:'raw',measure:'¾ cup sliced'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_chili_flakes',g:1,measure:'½ tsp'},
   {id:'ing_soy_sauce',g:5,state:'raw',measure:'1 tsp'},
   {id:'ing_sesame_seeds',g:15,state:'raw',measure:'1½ tbsp'},
   {id:'ing_lime',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_water',g:400,measure:'1⅔ cups'}
  ],
  steps:[
   'Cook the dry soya chunks in the water following the packet directions. Drain well, squeeze dry and tear into bite-size pieces.',
   'Stir grated garlic, chili flakes and soy sauce together. Toss half with carrot matchsticks and the rest with soya. Brown the soya in a nonstick skillet for 6 minutes. Push aside and wilt the spinach for 2 minutes.',
   'Arrange rice, soya, spinach, carrots and sliced cucumber in separate sections. Add lime juice and sesame seeds. Mix at the table.'
  ],
  storage:{fridgeDays:1,freezeMonths:0,reheat:'Reheat rice, spinach and soya to 74 °C before adding the cold vegetables.',addFresh:'Carrots, cucumber, lime juice and sesame seeds.'}},

 {id:'h171',title:'One-pot chili, zucchini & tuna stew',meal:'main',style:'Korean-inspired',
  inspiration:'Single-pot cooking with chili, zucchini & tuna stew',targets:['healthy','constipation'],
  time:{prep:8,cook:19},
  ingredients:[
   {id:'ing_canned_tuna',g:90,state:'drained',measure:'1 small can, drained'},
   {id:'ing_potatoes',g:130,state:'cooked',measure:'1 small cooked potato'},
   {id:'ing_zucchini',g:150,state:'raw',measure:'1 small'},
   {id:'ing_onion',g:50,state:'raw',measure:'½ small'},
   {id:'ing_edamame',g:105,state:'cooked',measure:'⅔ cup cooked, shelled'},
   {id:'ing_tomato_paste',g:18,state:'raw',measure:'1 heaped tbsp'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_chili_flakes',g:1,measure:'½ tsp'},
   {id:'ing_water',g:250,measure:'1 cup'}
  ],
  steps:[
   'Soften thinly sliced onion with 2 tbsp of the water in a covered pot for 4 minutes. Stir in the tomato paste, crushed garlic and chili flakes for 1 minute.',
   'Add thick zucchini half-moons, chunks of cooked potato and the rest of the water. Cover and simmer for 8 minutes.',
   'Nestle large flakes of drained tuna among the vegetables. Add edamame and simmer gently for 6 minutes without breaking up the fish.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the soup to a rolling boil, stirring often.',addFresh:''}},

 {id:'h172',title:'Apple, walnut & roasted carrot Buddha bowl',meal:'main',style:'American-inspired',
  inspiration:'Layered bowl with apple, walnut & roasted carrot',targets:['healthy','skin'],
  time:{prep:12,cook:22},
  ingredients:[
   {id:'ing_quinoa',g:110,state:'cooked',measure:'generous ½ cup cooked'},
   {id:'ing_carrots',g:100,state:'raw',measure:'1 large'},
   {id:'ing_apples',g:90,state:'raw',measure:'½ large'},
   {id:'ing_spinach',g:80,state:'raw',measure:'2½ packed cups'},
   {id:'ing_white_beans',g:100,state:'cooked',measure:'heaped ½ cup cooked'},
   {id:'ing_walnuts',g:18,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_greek_yogurt',g:160,state:'raw',measure:'⅔ cup'},
   {id:'ing_lemon',g:25,state:'raw',measure:'1 tbsp + 2 tsp juice'},
   {id:'ing_black_pepper',g:1,measure:'½ tsp'}
  ],
  steps:[
   'Roast thin diagonal carrot slices on parchment at 210 °C for 22 minutes. Add the walnuts to one corner for the final 4 minutes.',
   'Slice the apple just before serving and coat with half the lemon juice. Whisk Greek yogurt with black pepper and remaining lemon juice.',
   'Nestle quinoa, white beans, roasted carrots and apple over a bed of spinach. Top with peppery yogurt and chopped toasted walnuts.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Apple slices, spinach, yogurt and walnuts.'}},

 {id:'h173',title:'One-pot chicken & sweet corn chowder',meal:'main',style:'American-inspired',
  inspiration:'Single-pot cooking with chicken & sweet corn chowder',targets:['constipation'],
  time:{prep:10,cook:20},
  ingredients:[
   {id:'ing_chicken',g:85,state:'cooked',measure:'¾ cup cooked, diced'},
   {id:'ing_sweet_corn',g:120,state:'cooked',measure:'¾ cup cooked'},
   {id:'ing_potatoes',g:120,state:'cooked',measure:'1 small cooked potato'},
   {id:'ing_white_beans',g:70,state:'cooked',measure:'⅓ cup cooked'},
   {id:'ing_onion',g:50,state:'raw',measure:'½ small'},
   {id:'ing_carrots',g:60,state:'raw',measure:'1 small'},
   {id:'ing_parsley',g:8,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_black_pepper',g:1,measure:'½ tsp'},
   {id:'ing_psyllium_husk',g:2,state:'dry',measure:'about 1¼ tsp whole husks'},
   {id:'ing_water',g:380,measure:'generous 1½ cups'}
  ],
  steps:[
   'Soften finely diced carrot and onion in a covered pot with 60 ml of the water for 6 minutes.',
   'Add half the corn, diced cooked potato, white beans and remaining water. Simmer for 8 minutes. Use a potato masher in the pot to lightly crush the vegetables.',
   'Stir in diced cooked chicken, remaining corn and black pepper. Simmer for 6 minutes until hot. For meal prep, stop here and store the base.',
   'Just before eating, take the pot off the heat. Slowly whisk the whole psyllium husk into the liquid so it disperses evenly. Finish with chopped parsley and serve promptly while the chowder is still pourable.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Bring the soup base to a rolling boil. Stir in the husk only when ready to serve.',addFresh:'Whole psyllium husk and parsley.'},
  note:'Use whole husks. Never swallow them dry. Follow the package instructions and drink at least 240 ml of water with the meal. Avoid psyllium if you have trouble swallowing. If you take oral medicines, check timing with a pharmacist.'},

 {id:'h174',title:'Dill, beet & crispy potato Buddha bowl',meal:'main',style:'Central European-inspired',
  inspiration:'Layered bowl with dill, beet & crispy potato',targets:['bloodPressure','healthy'],
  time:{prep:12,cook:24},
  ingredients:[
   {id:'ing_potatoes',g:140,state:'cooked',measure:'1 medium cooked potato'},
   {id:'ing_beetroot',g:100,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_lentils',g:120,state:'cooked',measure:'generous ½ cup cooked'},
   {id:'ing_cucumber',g:100,state:'raw',measure:'1 cup diced'},
   {id:'ing_dill',g:8,state:'raw',measure:'3 tbsp chopped'},
   {id:'ing_greek_yogurt',g:185,state:'raw',measure:'¾ cup'},
   {id:'ing_lemon',g:20,state:'raw',measure:'1 tbsp + 1 tsp juice'},
   {id:'ing_sunflower_seeds',g:15,state:'raw',measure:'1½ tbsp'},
   {id:'ing_black_pepper',g:1,measure:'½ tsp'}
  ],
  steps:[
   'Break the cooked potato into rough chunks. Bake on parchment at 220 °C for 24 minutes, turning once. Toast the sunflower seeds beside the potatoes for the final 3 minutes.',
   'Grate half the cucumber and squeeze gently. Mix into Greek yogurt with dill, black pepper and half the lemon juice.',
   'Dice the beetroot and toss with remaining lemon juice. Arrange it beside the lentils, crispy potatoes and remaining sliced cucumber. Spoon on the dill yogurt and seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the potato pieces in the oven to 74 °C. Leave the other components cold.',addFresh:'Dill yogurt, cucumber and sunflower seeds.'}},

 {id:'h175',title:'One-pot rosemary mushroom & white bean oats',meal:'main',style:'Central European-inspired',
  inspiration:'Single-pot cooking with rosemary mushroom & white bean oats',targets:['healthy','bloodPressure'],
  time:{prep:8,cook:18},
  ingredients:[
   {id:'ing_mushrooms',g:160,state:'cooked',measure:'1 heaped cup sliced, cooked'},
   {id:'ing_white_beans',g:140,state:'cooked',measure:'¾ cup cooked'},
   {id:'ing_oats',g:40,state:'dry',measure:'½ cup dry'},
   {id:'ing_onion',g:60,state:'raw',measure:'½ medium'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_rosemary',g:1,measure:'½ tsp dried'},
   {id:'ing_greek_yogurt',g:130,state:'raw',measure:'generous ½ cup'},
   {id:'ing_black_pepper',g:1,measure:'½ tsp'},
   {id:'ing_water',g:270,measure:'1 cup + 2 tbsp'}
  ],
  steps:[
   'Brown sliced mushrooms in a dry saucepan for 5 minutes. Lift half onto a plate for the topping.',
   'Add diced onion, crushed garlic, rosemary and 2 tbsp water. Cover and soften for 4 minutes.',
   'Stir in the oats, white beans and remaining water. Simmer for 9 minutes, stirring until thick and creamy. Remove from the heat, fold in Greek yogurt and top with black pepper and the reserved mushrooms.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat to 74 °C, stirring to heat evenly.',addFresh:'Greek yogurt and black pepper.'}},

 {id:'h176',title:'Roasted garlic & lemon chickpea Buddha bowl',meal:'main',style:'Mediterranean-inspired',
  inspiration:'Layered bowl with roasted garlic & lemon chickpea',targets:['healthy','anemia'],
  time:{prep:13,cook:24},
  ingredients:[
   {id:'ing_chickpeas',g:75,state:'cooked',measure:'scant ½ cup cooked'},
   {id:'ing_edamame',g:170,state:'cooked',measure:'generous 1 cup shelled, cooked'},
   {id:'ing_quinoa',g:90,state:'cooked',measure:'½ cup cooked'},
   {id:'ing_bell_peppers',g:150,state:'raw',measure:'1 large red pepper'},
   {id:'ing_garlic',g:6,state:'raw',measure:'2 cloves'},
   {id:'ing_parsley',g:12,state:'raw',measure:'3 tbsp chopped'},
   {id:'ing_sesame_seeds',g:20,state:'raw',measure:'2 tbsp'},
   {id:'ing_lemon',g:30,state:'raw',measure:'2 tbsp juice'},
   {id:'ing_water',g:30,measure:'2 tbsp'},
   {id:'ing_oregano',g:1,measure:'½ tsp dried'}
  ],
  steps:[
   'Toss damp chickpeas with oregano. Spread on parchment alongside halved, seeded red bell pepper and unpeeled garlic cloves. Roast at 210 °C for 24 minutes, shaking the tray halfway through.',
   'Grind the sesame seeds and squeeze the soft garlic out of its skin. Whisk both with water and lemon juice to make a dressing.',
   'Fold chopped parsley into cooked quinoa. Arrange it in a bowl with sliced roasted pepper, chickpeas and edamame. Drizzle with the roasted garlic dressing.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Parsley and garlic dressing.'}},

 {id:'h177',title:'One-pot lemon chicken with asparagus & peas',meal:'main',style:'Mediterranean-inspired',
  inspiration:'Single-pot cooking with lemon chicken with asparagus & peas',targets:['healthy','bloodPressure'],
  time:{prep:10,cook:15},
  ingredients:[
   {id:'ing_chicken',g:85,state:'cooked',measure:'¾ cup cooked, sliced'},
   {id:'ing_asparagus',g:120,state:'cooked',measure:'8 cooked spears'},
   {id:'ing_green_peas',g:100,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_quinoa',g:120,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_lemon',g:25,state:'raw',measure:'1 tbsp + 2 tsp juice'},
   {id:'ing_mint',g:5,state:'raw',measure:'small handful'},
   {id:'ing_water',g:120,measure:'½ cup'},
   {id:'ing_black_pepper',g:1,measure:'½ tsp'}
  ],
  steps:[
   'Simmer crushed garlic, black pepper, half the peas and water in a wide saucepan for 5 minutes. Mash the peas against the pan to form a light sauce.',
   'Fold in cooked quinoa, sliced cooked chicken and remaining peas. Cover and simmer gently for 6 minutes.',
   'Cut the asparagus into short lengths and nestle on top. Cover for 4 more minutes until hot. Remove from the heat and add lemon juice and torn mint.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat to 74 °C, stirring to heat evenly.',addFresh:'Lemon juice and mint.'}},

 {id:'h178',title:'Green bean & walnut lentil Buddha bowl',meal:'main',style:'French-inspired',
  inspiration:'Layered bowl with green bean & walnut lentil',targets:['healthy','skin'],
  time:{prep:12,cook:7},
  ingredients:[
   {id:'ing_french_beans',g:110,state:'cooked',measure:'1 cup cooked, cut'},
   {id:'ing_lentils',g:130,state:'cooked',measure:'⅔ cup cooked'},
   {id:'ing_carrots',g:80,state:'raw',measure:'1 medium'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'1 large'},
   {id:'ing_walnuts',g:15,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_lemon',g:25,state:'raw',measure:'1 tbsp + 2 tsp juice'},
   {id:'ing_dill',g:5,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_greek_yogurt',g:180,state:'raw',measure:'¾ cup'},
   {id:'ing_sourdough_bread',g:35,state:'raw',measure:'1 small slice'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'}
  ],
  steps:[
   'Rub the bread with the cut side of the garlic clove and cube it. Toast in a dry skillet for 7 minutes, adding walnuts for the final 3 minutes.',
   'Grate the remaining garlic into Greek yogurt. Stir in chopped dill and half the lemon juice.',
   'Toss lentils with remaining lemon juice. Arrange alongside French beans, grated carrot and tomato wedges. Add a ribbon of dill yogurt and top with crunchy garlic bread cubes and walnuts.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Tomato, dressing, bread cubes and walnuts.'}},

 {id:'h179',title:'One-pot herbed butter beans with tomatoes & soya',meal:'main',style:'French-inspired',
  inspiration:'Single-pot cooking with herbed butter beans with tomatoes & soya',targets:['healthy','anemia'],
  time:{prep:10,cook:30},
  ingredients:[
   {id:'ing_white_butter_beans',g:120,state:'cooked',measure:'¾ cup cooked'},
   {id:'ing_soya_chunks',g:40,state:'dry',measure:'½ cup dry'},
   {id:'ing_tomatoes',g:180,state:'raw',measure:'1 large'},
   {id:'ing_carrots',g:70,state:'raw',measure:'1 small'},
   {id:'ing_onion',g:50,state:'raw',measure:'½ small'},
   {id:'ing_garlic',g:5,state:'raw',measure:'2 small cloves'},
   {id:'ing_rosemary',g:1,measure:'½ tsp dried'},
   {id:'ing_tomato_paste',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_sourdough_bread',g:30,state:'raw',measure:'1 thin slice'},
   {id:'ing_water',g:550,measure:'2¼ cups'}
  ],
  steps:[
   'Reserve 180 ml of the water. Cook the dry soya chunks in the rest in an ovenproof pot according to the package. Drain and squeeze the soya, then return it to the pot.',
   'Add finely diced onion and carrot, minced garlic, rosemary and 60 ml reserved water. Cover and cook for 6 minutes.',
   'Stir in tomato paste, diced tomato, butter beans and remaining water. Simmer for 10 minutes, mashing a few beans to thicken the juices.',
   'Tear sourdough over the beans. Bake uncovered at 220 °C for 8 minutes until the bread is toasted.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the beans to 74 °C and crisp the bread in the oven.',addFresh:'Sourdough crumbs just before baking.'}},

 {id:'h180',title:'Basil, tomato & white bean Buddha bowl',meal:'main',style:'Italian-inspired',
  inspiration:'Layered bowl with basil, tomato & white bean',targets:['healthy','anemia'],
  time:{prep:12,cook:12},
  ingredients:[
   {id:'ing_white_beans',g:130,state:'cooked',measure:'¾ cup cooked'},
   {id:'ing_edamame',g:110,state:'cooked',measure:'¾ cup shelled, cooked'},
   {id:'ing_penne_pasta',g:110,state:'cooked',measure:'¾ cup cooked'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'1 large'},
   {id:'ing_zucchini',g:100,state:'raw',measure:'½ medium'},
   {id:'ing_basil',g:12,state:'raw',measure:'½ cup fresh leaves'},
   {id:'ing_walnuts',g:18,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_lemon',g:20,state:'raw',measure:'1 tbsp + 1 tsp juice'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Sear thick zucchini rounds in a dry skillet for 4 minutes per side. Add tomato wedges and cook for 4 minutes, letting a little juice collect.',
   'Crush walnuts, garlic and half the basil together. Stir in lemon juice, water and the warm tomato juices.',
   'Toss the cooked penne with half the basil dressing. Arrange the pasta, white beans, edamame, zucchini and tomatoes in arcs. Finish with remaining dressing and torn basil leaves.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Basil leaves and dressing.'}},

 {id:'h181',title:'One-pot red lentil & spinach pasta soup',meal:'main',style:'Italian-inspired',
  inspiration:'Single-pot cooking with red lentil & spinach pasta soup',targets:['healthy','anemia'],
  time:{prep:9,cook:27},
  ingredients:[
   {id:'ing_red_lentils',g:65,state:'dry',measure:'⅓ cup dry'},
   {id:'ing_penne_pasta',g:100,state:'cooked',measure:'¾ cup cooked'},
   {id:'ing_spinach',g:80,state:'raw',measure:'2½ packed cups'},
   {id:'ing_tomatoes',g:160,state:'raw',measure:'1 large'},
   {id:'ing_onion',g:40,state:'raw',measure:'⅓ medium'},
   {id:'ing_garlic',g:4,state:'raw',measure:'1 large clove'},
   {id:'ing_chicken',g:55,state:'cooked',measure:'½ cup cooked, shredded'},
   {id:'ing_basil',g:6,state:'raw',measure:'12 fresh leaves'},
   {id:'ing_water',g:400,measure:'1⅔ cups'}
  ],
  steps:[
   'Soften finely diced onion and minced garlic in a soup pot with 3 tbsp of the water for 4 minutes.',
   'Add rinsed dry red lentils and remaining water. Bring to a boil and simmer covered for 16 minutes until tender.',
   'Stir in chopped tomato, cooked penne and shredded cooked chicken. Simmer for 5 minutes, then wilt spinach for 2 minutes. Tear basil over the soup.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the soup to a rolling boil, stirring often.',addFresh:'Basil.'}},

 {id:'h182',title:'Pineapple, peanut & mint Buddha bowl',meal:'main',style:'Thai-inspired',
  inspiration:'Layered bowl with pineapple, peanut & mint',targets:['healthy','anemia'],
  time:{prep:12,cook:6},
  ingredients:[
   {id:'ing_pineapple',g:100,state:'raw',measure:'⅔ cup diced'},
   {id:'ing_quinoa',g:110,state:'cooked',measure:'generous ½ cup cooked'},
   {id:'ing_edamame',g:180,state:'cooked',measure:'1 heaped cup shelled, cooked'},
   {id:'ing_carrots',g:70,state:'raw',measure:'1 small'},
   {id:'ing_cucumber',g:80,state:'raw',measure:'¾ cup sliced'},
   {id:'ing_peanuts',g:30,state:'raw',measure:'3 tbsp unsalted'},
   {id:'ing_mint',g:6,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_lime',g:25,state:'raw',measure:'1 tbsp + 2 tsp juice'},
   {id:'ing_ginger',g:5,state:'raw',measure:'2½ tsp grated'},
   {id:'ing_chili_flakes',g:1,measure:'½ tsp'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Sear chunks of pineapple in a hot dry pan for 3 minutes per side. Cool before packing.',
   'Crush the peanuts, keeping a spoonful for garnish. Stir the rest with lime juice, grated ginger, chili flakes and water to make a chunky dressing.',
   'Make a bed of quinoa and torn mint. Add sections of edamame, cucumber slices, shaved carrot and caramelized pineapple. Spoon over the dressing and scatter the reserved peanuts.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve chilled.',addFresh:'Mint, cucumber, dressing and peanuts.'}},

 {id:'h183',title:'One-pot coconut, ginger & prawn soup',meal:'main',style:'Thai-inspired',
  inspiration:'Single-pot cooking with coconut, ginger & prawn soup',targets:['anemia','constipation'],
  time:{prep:10,cook:18},
  ingredients:[
   {id:'ing_shrimps_prawns',g:80,state:'cooked',measure:'about 10 medium, cooked and peeled'},
   {id:'ing_edamame',g:105,state:'cooked',measure:'⅔ cup shelled, cooked'},
   {id:'ing_mushrooms',g:100,state:'cooked',measure:'⅔ cup sliced, cooked'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'1 small red pepper'},
   {id:'ing_spinach',g:60,state:'raw',measure:'2 packed cups'},
   {id:'ing_ginger',g:8,state:'raw',measure:'4 tsp grated'},
   {id:'ing_coconut_milk',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_lime',g:25,state:'raw',measure:'1 tbsp + 2 tsp juice'},
   {id:'ing_chili_flakes',g:1,measure:'½ tsp'},
   {id:'ing_water',g:280,measure:'1 cup + 3 tbsp'}
  ],
  steps:[
   'Brown sliced mushrooms in a deep saucepan for 4 minutes. Add ginger, chili flakes, thin red bell pepper strips and water. Cover and simmer for 7 minutes.',
   'Stir in coconut milk and edamame. Simmer gently for 4 minutes, then add spinach and the cooked prawns for 3 minutes or until hot throughout.',
   'Remove from the heat before squeezing in the lime juice.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the soup to a rolling boil, stirring often.',addFresh:'Lime juice.'}},

 {id:'h184',title:'Carrot & red lentil soup with walnut gremolata',meal:'main',style:'European soup',inspiration:'carrot lentil soup with herb topping',targets:['skin','anemia','bloodPressure'],time:{prep:12,cook:25},
  ingredients:[
   {id:'ing_red_lentils',g:70,state:'dry',measure:'⅓ cup'},
   {id:'ing_carrots',g:150,state:'raw',measure:'2 medium'},
   {id:'ing_bell_peppers',g:80,state:'raw',measure:'½ large red pepper'},
   {id:'ing_onion',g:60,state:'raw',measure:'½ medium'},
   {id:'ing_garlic',g:6,state:'raw',measure:'2 cloves'},
   {id:'ing_ginger',g:5,state:'raw',measure:'1 tsp grated'},
   {id:'ing_tomatoes',g:100,state:'raw',measure:'1 medium'},
   {id:'ing_turmeric_powder',g:1,measure:'¼ tsp'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:500,measure:'2 cups'},
   {id:'ing_walnuts',g:15,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_parsley',g:10,state:'raw',measure:'3 tbsp chopped'},
   {id:'ing_lemon',g:10,state:'raw',measure:'2 tsp juice and a little zest'}
  ],
  steps:[
   'Put the rinsed red lentils, chopped carrots, red pepper, onion, half the garlic, the ginger, tomatoes, turmeric, salt and water in a pot.',
   'Simmer covered for 20–25 minutes, until the lentils and carrots are soft, then blend until smooth.',
   'For the gremolata, chop the walnuts, parsley and remaining garlic together and mix with the lemon zest and juice. Spoon over the soup.'
  ],
  storage:{fridgeDays:4,freezeMonths:3,reheat:'Reheat covered until steaming hot (74 °C / 165 °F), adding a splash of water if thick.',addFresh:'Walnut gremolata.'}},

 {id:'h185',title:'Roasted pepper & chickpea quinoa bowl with flax lemon dressing',meal:'main',style:'Mediterranean',inspiration:'roasted vegetable grain bowl',targets:['skin','anemia','bloodPressure'],time:{prep:15,cook:25},
  ingredients:[
   {id:'ing_chickpeas',g:150,state:'cooked',measure:'¾ cup'},
   {id:'ing_quinoa',g:140,state:'cooked',measure:'¾ cup'},
   {id:'ing_bell_peppers',g:120,state:'raw',measure:'1 medium'},
   {id:'ing_zucchini',g:100,state:'raw',measure:'½ medium'},
   {id:'ing_carrots',g:60,state:'raw',measure:'1 small'},
   {id:'ing_spinach',g:40,state:'raw',measure:'1½ cups'},
   {id:'ing_flax_seeds',g:10,state:'raw',measure:'1 tbsp ground'},
   {id:'ing_lemon',g:20,state:'raw',measure:'4 tsp juice'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_oregano',g:1,measure:'½ tsp dried'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:20,measure:'4 tsp'}
  ],
  steps:[
   'Roast the chopped peppers and zucchini with the oregano on a lined tray in the oven at 220 °C for 20–25 minutes, until charred at the edges.',
   'Whisk the ground flax seeds, lemon juice, grated garlic, salt and water into a dressing.',
   'Fill a bowl with the spinach, quinoa, chickpeas and grated carrots. Add the roasted vegetables and spoon over the dressing.'
  ],
  storage:{fridgeDays:4,freezeMonths:0,reheat:'Serve cold, or warm the quinoa, chickpeas and vegetables until steaming hot.',addFresh:'Spinach and flax dressing.'}},

 {id:'h186',title:'Edamame, carrot & pepper buckwheat stir-fry with walnut crunch',meal:'main',style:'Asian-inspired',inspiration:'vegetable stir-fry with soba-style buckwheat',targets:['skin','anemia','bloodPressure'],time:{prep:12,cook:12},
  ingredients:[
   {id:'ing_buckwheat',g:150,state:'cooked',measure:'¾ cup'},
   {id:'ing_edamame',g:100,state:'cooked',measure:'⅔ cup shelled'},
   {id:'ing_carrots',g:70,state:'raw',measure:'1 small'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'¾ medium'},
   {id:'ing_broccolini',g:80,state:'raw',measure:'4 stems'},
   {id:'ing_garlic',g:6,state:'raw',measure:'2 cloves'},
   {id:'ing_ginger',g:8,state:'raw',measure:'2 tsp grated'},
   {id:'ing_soy_sauce',g:8,state:'raw',measure:'1½ tsp'},
   {id:'ing_lime',g:15,state:'raw',measure:'1 tbsp juice'},
   {id:'ing_walnuts',g:15,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_chili_flakes',g:1,measure:'pinch'},
   {id:'ing_water',g:40,measure:'3 tbsp'}
  ],
  steps:[
   'Toast the chopped walnuts in a dry nonstick pan for 3 minutes, then set aside.',
   'Add the garlic, ginger, sliced broccolini, carrot matchsticks, sliced peppers and water to the pan. Stir-fry for 5 minutes, until just tender.',
   'Add the buckwheat, edamame, soy sauce and chili flakes and toss for 3 minutes, until hot. Finish with the lime juice and walnut crunch.'
  ],
  storage:{fridgeDays:4,freezeMonths:0,reheat:'Reheat in a pan until steaming hot (74 °C / 165 °F).',addFresh:'Lime juice and walnuts.'}},

 {id:'h187',title:'Black-eyed bean & pepper chili with walnut crumble',meal:'main',style:'Mexican-inspired',inspiration:'bean chili with nut crumble',targets:['skin','anemia','bloodPressure'],time:{prep:12,cook:25},
  ingredients:[
   {id:'ing_black_eyed_beans',g:170,state:'cooked',measure:'1 cup'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'¾ medium'},
   {id:'ing_carrots',g:60,state:'raw',measure:'1 small'},
   {id:'ing_onion',g:60,state:'raw',measure:'½ medium'},
   {id:'ing_garlic',g:6,state:'raw',measure:'2 cloves'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'1 large'},
   {id:'ing_tomato_paste',g:15,state:'raw',measure:'1 tbsp'},
   {id:'ing_jalapeno',g:10,state:'raw',measure:'½ small'},
   {id:'ing_chili_powder',g:2,measure:'½ tsp'},
   {id:'ing_oregano',g:1,measure:'½ tsp dried'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:120,measure:'½ cup'},
   {id:'ing_walnuts',g:20,state:'raw',measure:'3 tbsp'},
   {id:'ing_lime',g:10,state:'raw',measure:'2 tsp juice'}
  ],
  steps:[
   'Soften the chopped onion, garlic, diced carrots, peppers and jalapeño in 3 tbsp of the water in a covered pot for 6 minutes.',
   'Stir in the tomato paste, chili powder, oregano and salt, then the chopped tomatoes, black-eyed beans and remaining water. Simmer for 15 minutes, until thick.',
   'Pulse or finely chop the walnuts into a crumble and toast in a dry pan for 2 minutes. Squeeze the lime juice into the chili and top with the walnut crumble.'
  ],
  storage:{fridgeDays:4,freezeMonths:3,reheat:'Reheat covered until steaming hot (74 °C / 165 °F).',addFresh:'Lime juice and walnut crumble.'}},

 {id:'h188',title:'Spinach dal with flax roti & carrot kachumber',meal:'main',style:'Indian home-style',inspiration:'palak dal with salad and roti',targets:['skin','anemia','bloodPressure'],time:{prep:15,cook:25},
  ingredients:[
   {id:'ing_lentils',g:150,state:'cooked',measure:'¾ cup'},
   {id:'ing_spinach',g:80,state:'raw',measure:'3 packed cups'},
   {id:'ing_tomatoes',g:100,state:'raw',measure:'1 medium'},
   {id:'ing_onion',g:40,state:'raw',measure:'⅓ medium'},
   {id:'ing_garlic',g:6,state:'raw',measure:'2 cloves'},
   {id:'ing_green_chilies',g:5,state:'raw',measure:'1 small'},
   {id:'ing_turmeric_powder',g:1,measure:'¼ tsp'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:135,measure:'9 tbsp'},
   {id:'ing_wheat_flour',g:40,state:'dry',measure:'⅓ cup'},
   {id:'ing_flax_seeds',g:8,state:'raw',measure:'1 tbsp ground'},
   {id:'ing_carrots',g:60,state:'raw',measure:'1 small'},
   {id:'ing_bell_peppers',g:50,state:'raw',measure:'⅓ medium'},
   {id:'ing_lemon',g:10,state:'raw',measure:'2 tsp juice'}
  ],
  steps:[
   'Cook the chopped onion, garlic, green chilies and turmeric in 3 tbsp of the water in a covered pan for 4 minutes. Add half the tomatoes, chopped, and cook for 4 minutes.',
   'Add the lentils, salt and 4 tbsp of the water. Simmer for 8 minutes, then stir in the chopped spinach until wilted.',
   'Knead the wheat flour and ground flax seeds with the remaining 2 tbsp water into a soft dough. Roll into two thin roti and cook on a hot dry pan for 1 minute a side.',
   'For the kachumber, toss the grated carrots, diced peppers and remaining tomato with the lemon juice. Serve with the dal and roti.'
  ],
  storage:{fridgeDays:4,freezeMonths:3,reheat:'Reheat the dal covered until steaming hot (74 °C / 165 °F). Warm the roti in a dry pan.',addFresh:'Kachumber.'}},

 {id:'h189',title:'Spinach & red pepper frittata with walnut basil pesto',meal:'main',style:'Italian',inspiration:'vegetable frittata with pesto',targets:['skin','anemia'],time:{prep:12,cook:20},
  ingredients:[
   {id:'ing_eggs',g:150,state:'cooked',measure:'3 eggs'},
   {id:'ing_greek_yogurt',g:60,state:'raw',measure:'¼ cup'},
   {id:'ing_spinach',g:60,state:'raw',measure:'2 packed cups'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'¾ medium'},
   {id:'ing_onion',g:40,state:'raw',measure:'⅓ medium'},
   {id:'ing_potatoes',g:100,state:'cooked',measure:'1 small, boiled'},
   {id:'ing_basil',g:10,state:'raw',measure:'½ cup leaves'},
   {id:'ing_walnuts',g:12,state:'raw',measure:'1½ tbsp'},
   {id:'ing_lemon',g:10,state:'raw',measure:'2 tsp juice'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_black_pepper',g:1,measure:'¼ tsp'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Cook the sliced onion and peppers with 1 tbsp of the water in an ovenproof nonstick pan for 5 minutes. Add the spinach and the sliced boiled potatoes and cook until the spinach wilts.',
   'Whisk the eggs with 2 tbsp of the Greek yogurt, the salt and black pepper. Pour into the pan and cook gently for 3 minutes, then bake in the oven at 190 °C for 10–12 minutes, until set.',
   'Blend or pound the basil, walnuts, garlic, lemon juice, remaining yogurt and remaining water into a pesto. Serve the frittata in wedges with the pesto.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Serve cold, or reheat until steaming hot (74 °C / 165 °F).',addFresh:'Walnut basil pesto.'}},

 {id:'h190',title:'Walnut chicken stir-fry with peppers, carrots & broccolini',meal:'main',style:'Chinese-inspired',inspiration:'walnut chicken stir-fry',targets:['skin','thyroid'],time:{prep:15,cook:12},
  ingredients:[
   {id:'ing_chicken',g:120,state:'cooked',measure:'1 cup diced'},
   {id:'ing_rice',g:120,state:'cooked',measure:'⅔ cup'},
   {id:'ing_bell_peppers',g:100,state:'raw',measure:'¾ medium'},
   {id:'ing_carrots',g:60,state:'raw',measure:'1 small'},
   {id:'ing_broccolini',g:80,state:'raw',measure:'4 stems'},
   {id:'ing_walnuts',g:15,state:'raw',measure:'2 tbsp halves'},
   {id:'ing_garlic',g:6,state:'raw',measure:'2 cloves'},
   {id:'ing_ginger',g:8,state:'raw',measure:'2 tsp grated'},
   {id:'ing_soy_sauce',g:8,state:'raw',measure:'1½ tsp'},
   {id:'ing_chili_flakes',g:1,measure:'pinch'},
   {id:'ing_water',g:40,measure:'3 tbsp'}
  ],
  steps:[
   'Toast the walnuts in a dry nonstick pan for 3 minutes and set aside.',
   'Stir-fry the garlic, ginger, sliced carrots, broccolini and peppers with the water for 5 minutes.',
   'Add the cooked chicken, soy sauce and chili flakes and toss for 3 minutes, until the chicken is hot. Add the walnuts and serve with the rice.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat in a pan until steaming hot (74 °C / 165 °F).',addFresh:'Toasted walnuts.'}},

 {id:'h191',title:'Kerala-style sardine & spinach masala with roti',meal:'main',style:'South Indian',inspiration:'Kerala fish masala',targets:['skin','anemia','bloodPressure'],time:{prep:12,cook:18},
  ingredients:[
   {id:'ing_canned_sardines',g:100,state:'drained',measure:'1 can, drained'},
   {id:'ing_spinach',g:80,state:'raw',measure:'3 packed cups'},
   {id:'ing_tomatoes',g:150,state:'raw',measure:'1 large'},
   {id:'ing_bell_peppers',g:60,state:'raw',measure:'½ medium'},
   {id:'ing_onion',g:60,state:'raw',measure:'½ medium'},
   {id:'ing_garlic',g:6,state:'raw',measure:'2 cloves'},
   {id:'ing_ginger',g:5,state:'raw',measure:'1 tsp grated'},
   {id:'ing_green_chilies',g:5,state:'raw',measure:'1 small'},
   {id:'ing_curry_powder',g:2,measure:'1 tsp'},
   {id:'ing_turmeric_powder',g:1,measure:'¼ tsp'},
   {id:'ing_lime',g:10,state:'raw',measure:'2 tsp juice'},
   {id:'ing_water',g:75,measure:'5 tbsp'},
   {id:'ing_wheat_flour',g:40,state:'dry',measure:'⅓ cup'}
  ],
  steps:[
   'Cook the sliced onion, garlic, ginger, green chilies and peppers in 3 tbsp of the water in a covered pan for 6 minutes.',
   'Add the curry powder, turmeric and chopped tomatoes and cook for 5 minutes, until saucy. Stir in the spinach until wilted.',
   'Lay the drained sardines in the sauce, cover and warm through for 4 minutes without stirring. Finish with the lime juice.',
   'Knead the wheat flour with the remaining 2 tbsp water into a soft dough, roll into two roti and cook on a hot dry pan for 1 minute a side. Serve with the masala.'
  ],
  storage:{fridgeDays:2,freezeMonths:0,reheat:'Reheat covered until steaming hot (74 °C / 165 °F).',addFresh:'Lime juice.'}},

 {id:'h192',title:'Spinach egg bhurji wraps in flax roti',meal:'breakfast',style:'Indian home-style',inspiration:'egg bhurji roll',targets:['insulinResistance','anemia','diabetes'],time:{prep:10,cook:12},
  ingredients:[
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 eggs'},
   {id:'ing_greek_yogurt',g:60,state:'raw',measure:'¼ cup'},
   {id:'ing_spinach',g:100,state:'raw',measure:'3½ packed cups'},
   {id:'ing_onion',g:40,state:'raw',measure:'⅓ medium'},
   {id:'ing_tomatoes',g:60,state:'raw',measure:'½ medium'},
   {id:'ing_green_chilies',g:3,state:'raw',measure:'½ small'},
   {id:'ing_turmeric_powder',g:1,measure:'¼ tsp'},
   {id:'ing_wheat_flour',g:35,state:'dry',measure:'¼ cup + 1 tbsp'},
   {id:'ing_flax_seeds',g:8,state:'raw',measure:'1 tbsp ground'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:45,measure:'3 tbsp'}
  ],
  steps:[
   'Knead the wheat flour and ground flax seeds with 2 tbsp of the water into a soft dough. Roll into two thin roti and cook on a hot dry pan for 1 minute a side.',
   'In the same nonstick pan, cook the chopped onion, green chilies and turmeric with the remaining water for 3 minutes. Add the chopped tomatoes and spinach and cook until wilted.',
   'Beat the eggs with the salt, pour into the pan and stir gently for 2–3 minutes, until set. Spread the roti with the Greek yogurt, fill with the bhurji and roll up.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat the bhurji until steaming hot (74 °C / 165 °F); warm the roti in a dry pan.',addFresh:'Greek yogurt.'}},

 {id:'h193',title:'Savory gram flour & egg waffles with pepper yogurt',meal:'breakfast',style:'Fusion',inspiration:'savory chilla batter cooked as waffles',targets:['insulinResistance','anemia','diabetes'],time:{prep:10,cook:10},
  ingredients:[
   {id:'ing_gram_flour',g:40,state:'dry',measure:'⅓ cup'},
   {id:'ing_eggs',g:50,state:'cooked',measure:'1 egg'},
   {id:'ing_flax_seeds',g:8,state:'raw',measure:'1 tbsp ground'},
   {id:'ing_spinach',g:40,state:'raw',measure:'1½ cups'},
   {id:'ing_onion',g:20,state:'raw',measure:'2 tbsp chopped'},
   {id:'ing_turmeric_powder',g:1,measure:'¼ tsp'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:50,measure:'3½ tbsp'},
   {id:'ing_greek_yogurt',g:100,state:'raw',measure:'⅖ cup'},
   {id:'ing_bell_peppers',g:50,state:'raw',measure:'⅓ medium'},
   {id:'ing_mint',g:3,state:'raw',measure:'1 tbsp chopped'}
  ],
  steps:[
   'Whisk the gram flour, egg, ground flax seeds, turmeric, salt and water into a thick batter. Fold in the finely chopped spinach and onion.',
   'Cook in a preheated waffle maker for 4–5 minutes, until golden and crisp.',
   'Stir the finely diced peppers and chopped mint into the Greek yogurt and serve with the waffles.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Re-crisp the waffles in the waffle maker or a dry pan until hot.',addFresh:'Pepper yogurt.'}},

 {id:'h194',title:'Poached eggs on garlic yogurt with chickpeas & spinach',meal:'breakfast',style:'Turkish-inspired',inspiration:'Turkish eggs on yogurt',targets:['insulinResistance','anemia','diabetes'],time:{prep:8,cook:10},
  ingredients:[
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 eggs'},
   {id:'ing_greek_yogurt',g:120,state:'raw',measure:'½ cup'},
   {id:'ing_chickpeas',g:100,state:'cooked',measure:'½ cup'},
   {id:'ing_spinach',g:80,state:'raw',measure:'3 packed cups'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_lemon',g:10,state:'raw',measure:'2 tsp juice'},
   {id:'ing_dill',g:3,state:'raw',measure:'1 tbsp chopped'},
   {id:'ing_chili_flakes',g:1,measure:'pinch'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Stir the grated garlic and a pinch of the salt into the Greek yogurt and spread it in a shallow bowl.',
   'Warm the chickpeas with the water in a pan for 3 minutes, then add the spinach and lemon juice and stir until wilted. Season with the remaining salt and spoon over the yogurt.',
   'Poach the eggs in a pan of barely simmering water for 3–4 minutes. Set them on top and finish with the dill and chili flakes.'
  ],
  storage:{fridgeDays:0,freezeMonths:0,reheat:'',addFresh:'Make fresh; the chickpeas and spinach can be cooked up to 3 days ahead.'}},

 {id:'h195',title:'Kidney bean huevos rancheros skillet',meal:'breakfast',style:'Mexican-inspired',inspiration:'huevos rancheros',targets:['insulinResistance','anemia','diabetes'],time:{prep:10,cook:15},
  ingredients:[
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 eggs'},
   {id:'ing_kidney_beans',g:110,state:'cooked',measure:'⅔ cup'},
   {id:'ing_tomatoes',g:120,state:'raw',measure:'1 medium'},
   {id:'ing_bell_peppers',g:60,state:'raw',measure:'½ medium'},
   {id:'ing_onion',g:30,state:'raw',measure:'¼ medium'},
   {id:'ing_jalapeno',g:10,state:'raw',measure:'½ small'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_chili_powder',g:1,measure:'¼ tsp'},
   {id:'ing_spinach',g:40,state:'raw',measure:'1½ cups'},
   {id:'ing_lime',g:10,state:'raw',measure:'2 tsp juice'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:40,measure:'3 tbsp'}
  ],
  steps:[
   'Cook the chopped onion, garlic, peppers and jalapeño with the water in a small covered skillet for 5 minutes.',
   'Add the chopped tomatoes, chili powder, salt and kidney beans and simmer for 5 minutes, then stir in the spinach.',
   'Make two hollows, crack in the eggs, cover and cook for 5–6 minutes, until the whites are set. Finish with the lime juice.'
  ],
  storage:{fridgeDays:0,freezeMonths:0,reheat:'',addFresh:'Make fresh; the bean sauce keeps 4 days in the fridge, then cook the eggs in it.'}},

 {id:'h196',title:'Sesame broccolini, edamame & egg breakfast stir-fry',meal:'breakfast',style:'Asian-inspired',inspiration:'vegetable egg stir-fry',targets:['insulinResistance','anemia','diabetes'],time:{prep:8,cook:10},
  ingredients:[
   {id:'ing_eggs',g:100,state:'cooked',measure:'2 eggs'},
   {id:'ing_edamame',g:80,state:'cooked',measure:'½ cup shelled'},
   {id:'ing_broccolini',g:100,state:'raw',measure:'5 stems'},
   {id:'ing_spinach',g:50,state:'raw',measure:'2 cups'},
   {id:'ing_garlic',g:3,state:'raw',measure:'1 clove'},
   {id:'ing_ginger',g:5,state:'raw',measure:'1 tsp grated'},
   {id:'ing_soy_sauce',g:5,state:'raw',measure:'1 tsp'},
   {id:'ing_sesame_seeds',g:5,state:'raw',measure:'1½ tsp'},
   {id:'ing_water',g:30,measure:'2 tbsp'}
  ],
  steps:[
   'Stir-fry the garlic, ginger and sliced broccolini with the water in a nonstick pan for 4 minutes.',
   'Add the edamame and spinach and toss until the spinach wilts. Push to one side.',
   'Scramble the beaten eggs in the empty side of the pan for 2 minutes, then toss everything with the soy sauce and sesame seeds.'
  ],
  storage:{fridgeDays:0,freezeMonths:0,reheat:'',addFresh:'Make fresh.'}},

 {id:'h197',title:'Baked gram flour & edamame vegetable squares',meal:'breakfast',style:'Indian-inspired',inspiration:'baked savory chickpea flour cake',targets:['insulinResistance','anemia','diabetes'],time:{prep:12,cook:25},
  ingredients:[
   {id:'ing_gram_flour',g:50,state:'dry',measure:'½ cup'},
   {id:'ing_edamame',g:60,state:'cooked',measure:'⅖ cup shelled'},
   {id:'ing_spinach',g:60,state:'raw',measure:'2 packed cups'},
   {id:'ing_bell_peppers',g:60,state:'raw',measure:'½ medium'},
   {id:'ing_onion',g:30,state:'raw',measure:'¼ medium'},
   {id:'ing_ginger',g:5,state:'raw',measure:'1 tsp grated'},
   {id:'ing_green_chilies',g:3,state:'raw',measure:'½ small'},
   {id:'ing_turmeric_powder',g:1,measure:'¼ tsp'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_lemon',g:10,state:'raw',measure:'2 tsp juice'},
   {id:'ing_water',g:90,measure:'6 tbsp'}
  ],
  steps:[
   'Whisk the gram flour, turmeric, salt, lemon juice and water into a smooth batter and rest for 5 minutes.',
   'Fold in the edamame, chopped spinach, diced peppers, onion, grated ginger and green chilies.',
   'Spread in a small lined tin and bake in the oven at 200 °C for 22–25 minutes, until firm and golden. Cut into squares.'
  ],
  storage:{fridgeDays:4,freezeMonths:3,reheat:'Warm in the oven or a dry pan until hot through.',addFresh:''}},

 {id:'h198',title:'Masala soya oats with peas & pumpkin seeds',meal:'breakfast',style:'Indian home-style',inspiration:'masala oats',targets:['insulinResistance','bloodPressure','diabetes'],time:{prep:8,cook:12},
  ingredients:[
   {id:'ing_oats',g:30,state:'dry',measure:'⅓ cup'},
   {id:'ing_soya_chunks',g:20,state:'dry',measure:'⅓ cup'},
   {id:'ing_green_peas',g:50,state:'cooked',measure:'⅓ cup'},
   {id:'ing_carrots',g:40,state:'raw',measure:'½ small'},
   {id:'ing_tomatoes',g:60,state:'raw',measure:'½ medium'},
   {id:'ing_onion',g:30,state:'raw',measure:'¼ medium'},
   {id:'ing_ginger',g:5,state:'raw',measure:'1 tsp grated'},
   {id:'ing_turmeric_powder',g:1,measure:'¼ tsp'},
   {id:'ing_curry_powder',g:1,measure:'½ tsp'},
   {id:'ing_salt',g:1,state:'raw',measure:'¼ tsp'},
   {id:'ing_water',g:300,measure:'1¼ cups'},
   {id:'ing_pumpkin_seeds',g:10,state:'raw',measure:'1 tbsp'},
   {id:'ing_lemon',g:10,state:'raw',measure:'2 tsp juice'}
  ],
  steps:[
   'Cover the soya chunks with boiling water for 10 minutes, then drain, squeeze dry and chop finely.',
   'Cook the chopped onion, ginger, diced carrots and tomatoes with 3 tbsp of the listed water in a saucepan for 4 minutes. Add the turmeric, curry powder and chopped soya and cook for 2 minutes.',
   'Add the oats, peas, salt and remaining water and simmer, stirring, for 5 minutes, until creamy. Finish with the lemon juice and pumpkin seeds.'
  ],
  storage:{fridgeDays:3,freezeMonths:0,reheat:'Reheat with a splash of water until steaming hot (74 °C / 165 °F).',addFresh:'Lemon juice and pumpkin seeds.'}}
]
