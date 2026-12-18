// Egg-free vegetarian recipes for the prenatal collection. Each row has a
// cooking method and weighed ingredients for one serving. Tags are earned
// from the finished dish by the usual condition and goal checks.
;(() => {
 const {kitchens,drinkSteps,dishName}=regionalRecipes
 // Pair the first vegetables from each kitchen with a regional soup.
 const soups={
  US:['Sweet corn & tomato chowder','chowder','milkLow95 tofu80 sunflower10','Use pasteurized milk. Lightly crush the cooked corn and add it before the milk.'],
  AS:['Bok choy sesame noodle soup','soup','noodles65 tofu85 pumpkin8','Keep the leafy tops separate and add during the last two minutes. Serve over the hot noodles.'],
  CB:['Thyme & okra pepper pot','chowder','chunks28 brownRice50 sunflower10','Finish with lime just before serving.','Slice the okra into thin rounds to thicken the broth.'],
  CN:['Ginger mushroom & tofu broth','soup','tofu115 sesame6 sunflower10','Spoon the hot vegetables over the tofu.','Slice the mushrooms thinly. Reserve the bok choy leaves for the last two minutes.'],
  EU:['Spring pea & carrot cream','silky','yogurt110 sunflower10 peas45','Blend half the hot peas into the carrot purée. Fold in the rest for texture.'],
  FR:['Green bean pistou soup','soup','basil10 tofu95 pumpkin10','Pound the basil with the pumpkin seeds and a spoonful of broth. Stir in just before serving.'],
  IN:['Palak matar shorba','silky','yogurt95 besan18 sunflower10','Blend half the peas with the spinach. Finish with a swirl of yogurt and a pinch of toasted seeds.'],
  IT:['Tuscan pomodoro with basil cream','silky','ricotta35 chunks28 sunflower10','Mash the ricotta with shredded basil and spoon it over the tomato purée.'],
  JP:['Daikon & sesame miso soup','soup','edamame60 tofu100 pumpkin8','Dissolve miso in warm broth before adding. Heat gently without boiling.'],
  KR:['Spinach doenjang-style soup','soup','miso6 tofu105 sunflower9','Serve the broth piping hot.','Cut the tofu into small cubes. Dissolve the miso in warm water from the measured amount.'],
  MD:['Tomato & feta gazpacho-style soup','silky','yogurt110 sunflower12','Blend the cucumber with the cooked vegetables off the heat. Serve warm with crumbled feta.'],
  MX:['Roasted salsa roja soup','silky','corn55 chunks25 pumpkin14','Roast the pepper and tomato at 210 °C for 20 minutes before simmering.'],
  ME:['Aubergine & tahini bisque','silky','yogurt115 sunflower10','Whisk the tahini and yogurt with the lemon. Spoon into the soup off the heat.'],
  NA:['Carrot & coriander harira-style soup','chowder','chunks25 quinoa50 sunflower10','Mash some of the tender carrots into the broth. Top with torn coriander and lemon.'],
  ES:['Pisto soup with almond picada','soup','almonds12 bread30 tofu80','Crush the toasted bread with the almonds and parsley. Ladle the soup over the crumbs.'],
  TH:['Thai basil coconut soup','soup','coconut12 tofu105 pumpkin8 ginger6','Add torn basil and lime at the table.','Slice the eggplant into small half-moons.'],
  TR:['Spinach & bulgur yayla-style soup','soup','bulgur55 yogurt130 sunflower10','Temper the yogurt with a ladle of broth, then stir in off the heat.'],
  WA:['Groundnut & jollof pepper soup','silky','peanuts15 chunks30 sunflower8','Stir in the peanuts ground with a little of the hot broth.']
 }
 const dishes={
  breakfast:[
   ['Toasted seed breakfast crêpes','crepe','wheatFlour24 water65 yogurt95 oliveOil3 sunflower7','Spoon yogurt over the warm rolls and top with toasted sunflower seeds.'],
   ['Crisp rice & tofu scramble','scramble','brownRice50 tofu90 sunflower8 oliveOil3','Press the rice into the hot pan until the grains start to crisp, then fold in the scramble.'],
   ['Golden oat griddle cakes','pancake','oats24 water52 turmeric1 pumpkin9 yogurt85 oliveOil3','Spoon the yogurt onto the hot cakes and sprinkle with pumpkin seeds.'],
   ['Sesame breakfast toast','char','bread32 sesame8 tofu75 oliveOil3','Mash the seared tofu onto the toast and top with vegetables and sesame.'],
   ['Smashed edamame breakfast bowl','bowl','edamame85 yogurt85 lemon12','Mash half the warm beans with the lemon juice. Layer with the vegetables and yogurt.'],
   ['Pepita millet hash','hash','bajra22 pumpkin10 chunks20 oliveOil4','Spread the cooked millet and soya in the pan and crisp together for 3 minutes.'],
   ['Savory quinoa porridge','porridge','quinoa60 water120 yogurt110 sunflower8','Swirl the yogurt through the warm grains and scatter the toasted kernels over the top.'],
   ['Herb & chickpea flour rounds','pancake','besan24 water55 parsley8 tofu65 oliveOil3','Stack the small pancakes with the filling between layers.'],
   ['Smoked paprika breakfast pockets','skillet','pita30 paprika1 edamame70 oliveOil3','Split the warm pita and tuck the edamame mixture inside. Serve any extra alongside.'],
   ['Sesame buckwheat bake','tray','buckwheat55 sesame8 yogurt100 oliveOil3','Serve with sesame yogurt.','Reserve the cooked buckwheat for the final 5 minutes of roasting.']
  ],
  lunch:[
   ['Lemon herb tofu pilaf','pilaf','bulgur70 tofu95 lemon12 parsley8 oliveOil3','Break the crisp grains into small pieces and toss with chopped parsley.'],
   ['Soya & sunflower flatbreads','crepe','wheatFlour30 water80 chunks24 sunflower8 oliveOil3','Shred the cooked soya finely and roll up with a little filling.'],
   ['Roasted peanut noodle salad','bowl','noodles70 peanuts12 edamame75','Crush the peanuts with a spoonful of warm noodle water and toss through the salad.'],
   ['Tahini tofu pockets','char','pita30 tofu95 tahini9 oliveOil3','Whisk tahini with a little water. Spread inside the warm pita and fill with sliced tofu and vegetables.'],
   ['Green pea & millet bowl','bowl','bajra25 peas65 yogurt100 oliveOil3','Mash half the peas with a fork and mix with the yogurt to spoon over the grain bowl.'],
   ['Crispy quinoa skillet','hash','quinoa65 chunks27 sunflower10 oliveOil4','Press into a thin layer after adding quinoa and cook for a further 4 minutes to crisp.'],
   ['Ginger sesame tofu ribbons','wok','ginger4 sesame8 tofu105 noodles60 oliveOil3','Toss the ribbons through the noodles.','Slice firm tofu into thin strips.'],
   ['Savory oat pancakes','pancake','oats30 water75 edamame85 oliveOil3','Lightly mash the cooked edamame in the filling.'],
   ['Herbed pumpkin seed tartines','skillet','bread36 pumpkin12 yogurt120 parsley10','Toast the bread and spread with the yogurt. Pile the cooked vegetables on top.'],
   ['Almond & sorghum rolls','crepe','jowar26 water65 tofu95 almonds9 oliveOil3','Slice the rolls on the diagonal and scatter with toasted chopped almonds.']
  ],
  dinner:[
   ['Ginger tofu oatcakes','pancake','oats28 water55 tofu95 ginger4 oliveOil4','Break each hot cake in half and spoon over the remaining vegetables.'],
   ['Crisp sesame rice pot','pilaf','brownRice70 chunks28 sesame10 oliveOil3','Turn out onto a plate with the crisp layer facing up.'],
   ['Ginger peanut tofu traybake','tray','ginger5 tofu105 peanuts12 oliveOil4','Top with crushed toasted peanuts just before serving.'],
   ['Bulgur & soya pepper stew','stew','bulgur70 paste15 chunks28 paprika1 oliveOil4','Let the grains rest in the braising juices, covered, for 5 minutes.'],
   ['Lemon tahini noodle bowl','bowl','noodles65 edamame85 tahini10 lemon12','Whisk the lemon juice with tahini and a splash of warm noodle water to make a dressing.'],
   ['Millet & tofu skillet','skillet','bajra25 tofu100 sunflower8 oliveOil3','Roughly crush the millet and fold through the pan juices.'],
   ['Pepita quinoa crêpes','crepe','wheatFlour25 water65 quinoa40 pumpkin9 yogurt105 oliveOil4','Fill each crêpe with a little quinoa and serve the yogurt on the side.'],
   ['Roasted edamame & ricotta','tray','edamame95 ricotta30 oliveOil4','Return the tray to the oven with the ricotta and edamame for 5 minutes to brown lightly.'],
   ['Cumin tofu & pea braise','stew','tofu90 peas75 cumin2 oliveOil3','Mash a few peas into the pan juices to thicken the sauce.'],
   ['Toasted walnut noodle toss','wok','noodles75 chunks25 walnuts10 oliveOil3','Roughly chop the walnuts. Toast in a dry pan and scatter over the noodles.']
  ],
  soup:[
   null,
   ['Ginger & millet broth','soup','bajra25 ginger5 tofu95 oliveOil3','Ladle the chunky soup into a deep bowl, stirring up any millet from the bottom.'],
   ['Tahini pea bisque','silky','peas75 tahini10 chunks25 oliveOil3','Blend the peas and tahini into the soup until smooth.'],
   ['Creamy oat chowder','chowder','oats20 tofu100 sunflower8 oliveOil3','Stir well as the oats thicken and loosen with a splash of hot water if needed.'],
   ['Noodle & soya soup','soup','noodles65 chunks25 pumpkin10 oliveOil3','Serve hot with pumpkin seeds.','Cut the cooked noodles into short lengths.'],
   ['Sesame & pumpkin seed cream','silky','sesame9 pumpkin10 yogurt115 oliveOil3','Grind the seeds and whisk into the yogurt. Swirl through each bowl off the heat.'],
   ['Lemon bulgur potage','chowder','bulgur65 tofu95 lemon12 oliveOil4','Squeeze in the lemon juice and let the grains stand for 3 minutes in the broth.'],
   ['Quinoa & edamame soup','soup','quinoa65 edamame90 sunflower10 oliveOil3','Crush a few edamame against the side of the pot for a thicker stock.'],
   ['Almond tofu velouté','silky','almonds12 tofu100 oliveOil4','Blend the almonds with a little broth before adding to the purée.'],
   ['Toasted cumin & pea broth','soup','peas60 chunks27 cumin2 oliveOil3','Lightly crush the peas and simmer for 2 more minutes.']
  ],
  snack:[
   ['Mini oat fritters','pancake','oats14 water32 sunflower6 tofu45 oliveOil2','Top the warm fritters with toasted sunflower seeds.'],
   ['Peanut crunch lettuce boats','wok','lettuce20 edamame48 peanuts6','Fill washed lettuce leaves with the warm edamame mixture and crushed peanuts.'],
   ['Seeded tofu batons','tray','tofu55 sunflower6 oliveOil2','Roll the warm tofu in crushed sunflower seeds.'],
   ['Tahini toast fingers','char','bread12 tahini6','Cut crisp toast into fingers and spread with tahini. Spoon the diced vegetables on top.'],
   ['Mini soya crêpes','crepe','wheatFlour11 water28 chunks12 pumpkin5 oliveOil2','Slice the rolls into pinwheels and sprinkle with pumpkin seeds.'],
   ['Toasted seed pea dip','skillet','peas40 yogurt65 sunflower7','Mash the peas with the yogurt. Serve with the vegetables and toasted seeds.'],
   ['Walnut tofu crumble','scramble','tofu50 walnuts7','Toss crumbled tofu with toasted walnut pieces.'],
   ['Crunchy pita scoops','char','pita11 yogurt60 pumpkin6','Break the toasted pita into chips for scooping up the vegetables and pumpkin seed yogurt.'],
   ['Smoky edamame cups','hash','edamame55 paprika1 lettuce25 sunflower5','Spoon the edamame into washed lettuce cups and top with crisp seeds.'],
   ['Sesame soya bites','tray','chunks14 sesame5 oliveOil2','Toss with toasted sesame seeds while warm.']
  ]
 }
 // Choose mild herbs with measured selenium data in place of mint and dill.
 const mild=text=>text.replace(/(greenChili|jalapeno|chili)\d+/g,'paprika1')
  .replace(/(mint|dill)(\d+)/g,'parsley$2').replace('parmesan8','mozzarella8')
 const mildName=text=>text.replace(/Minted|Mint|Dill|dill|Suva/g,'Parsley')
  .replace(/Hot & sour|Harissa-style|Chili|chili|Jerk-style|Chipotle-style/g,'Paprika')
 const sweet=[
  ['Raspberry & ginger','raspberry45 ginger3'],['Strawberry & orange','strawberry45 orange28'],
  ['Kiwi & basil','kiwi45 basil5'],['Pineapple & lime','pineapple45 lime10'],['Cocoa & blackberry','cocoa4 blackberry40'],
  ['Peach & raspberry','peach32 raspberry35'],['Cinnamon & kiwi','cinnamon1 kiwi42'],
  ['Strawberry & ginger','strawberry50 ginger4'],['Orange & blueberry','orange36 blueberries30'],['Blackberry & lime','blackberry50 lime10']
 ]
 const savory=[
  ['Parsley & ginger','parsley12 ginger5'],['Lemon & basil','lemon16 basil7'],['Cucumber & cilantro','cucumber45 cilantro8'],
  ['Smoked paprika & lime','paprika1 lime15'],['Cumin & carrot','cumin1 carrot40'],
  ['Ginger & lemon','ginger5 lemon14'],['Avocado & basil','avocado24 basil6'],['Lime & cucumber','lime15 cucumber55'],
  ['Cumin & cilantro','cumin1 cilantro10'],['Basil & carrot','basil8 carrot40']
 ]
 const drinkBases={CB:['mango95 ginger6 lime25','mango70 lime25 ginger5'],IT:['spinach105 lemon20 basil8'],
  NA:['carrot135 apricot45 lemon20','carrot135 dates6 lemon25'],WA:['spinach98 ginger5 lime20','spinach90 peanuts10 ginger5 lime15']}
 // Weighed complements for each serving. Keys combine the kitchen code
 // and meal marker. The ten entries follow the dish order above.
 const prenatalPortions={
  USb:['peas70','spinach40','spinach85','yogurt70','sunflower16','','almonds14','sunflower8','yogurt110','pumpkin14'],
  USl:['sunflower16','pumpkin14','pumpkin10','sunflower8','chunks16','yogurt110 sesame10','yogurt70','chunks16 pumpkin10','peas70','spinach65 sunflower8'],
  USd:['pumpkin10','yogurt110','spinach40 sunflower12','yogurt110 sunflower16','yogurt70','greenBeans85','spinach45 almonds10','yogurt70 sunflower16','sunflower16','yogurt70'],
  USs:['peas70','sunflower16','sunflower16','peas70','spinach65','chunks16 sunflower12','yogurt70','chunks10','sunflower16','sunflower17 sesame8'],
  USx:['spinach30','tofu25 sunflower5','spinach20','chunks9 sunflower5','sesame7','chunks9','yogurt45 spinach20','chunks9','sesame7','sunflower8'],
  USm:['tofu60 milkLow95 pumpkin13 spinach25','tofu60 milkLow95 pumpkin13','tofu80 milkLow95 pumpkin9','tofu80 milkLow95 pumpkin9','tofu60 milkLow95 pumpkin13 spinach40','tofu80 water100 flax9 sunflower16','tofu80 water100 sunflower16','tofu60 water100 sesame12 sunflower16','tofu80 water100 flax9 sunflower16','tofu80 water100 pumpkin13'],
  ASb:['pumpkin14','','','sunflower12','','yogurt70','sesame10','sunflower8','yogurt70','pumpkin10'],
  ASl:['sunflower16','sesame15','yogurt70','sunflower8','pumpkin14','yogurt110','sunflower8','chunks10 pumpkin14','chunks16','sunflower8'],
  ASd:['sunflower8','yogurt110','spinach40 sunflower8','yogurt70 sunflower16','chunks10 pumpkin10','','sunflower8','tofu65 sunflower8','sunflower16','yogurt70'],
  ASs:['sunflower8','sunflower12','sunflower16','','sunflower12','peas105','sunflower16','tofu65','pumpkin14','yogurt110 sunflower16'],
  ASx:['spinach20','sunflower8','spinach20','chunks9 sunflower8','spinach20','','sunflower5','flax6','','yogurt45'],
  ASm:['milkLow95 pumpkin13 spinach55','milkLow145 sunflower12','milkLow145 sunflower12','milkLow145 sunflower12','milkLow95 pumpkin13 spinach55','kiwi30 water100 sesame12 sunflower16','water100 sesame12 sunflower12 spinach55','milkLow95 flax9 pumpkin9 spinach40','milkLow95 flax9 sunflower8 spinach25','water100 sunflower12 spinach55'],
  CBb:['pumpkin10','','chunks10','yogurt70','sunflower16','yogurt70','pumpkin14','sunflower8','yogurt70','pumpkin14'],
  CBl:['sunflower10 pumpkin8','pumpkin14','yogurt70','yogurt70','tofu65','yogurt70 sesame15','sunflower8','tofu40 sunflower8','peas70','sunflower8'],
  CBd:['pumpkin10','yogurt70 sunflower12','yogurt70','yogurt110 sunflower16','yogurt70','yogurt70','chunks16','tofu65 sunflower8','sunflower16','yogurt70'],
  CBs:['yogurt110','pumpkin14','yogurt70 sunflower16','pumpkin10','sunflower12','chunks16 sunflower16','sunflower16','tofu40 sesame15','sunflower16','yogurt110 sunflower16'],
  CBx:['','sesame7 sunflower5','spinach20','tofu40 sunflower5','','','sunflower5','spinach20','tofu25','sunflower8'],
  CBm:['tofu60 milkLow95 sunflower16','pepper30 tofu60 milkLow95 flax9 sunflower8','tofu40 milkLow145 flax9 pumpkin13','tofu60 milkLow95 flax9 sunflower12','tofu60 milkLow145 sunflower12','pepper30 tofu40 milkLow220 flax9 pumpkin9','pepper30 tofu60 milkLow95 flax9 sunflower8','pepper30 tofu60 milkLow95 flax9 pumpkin9','pepper30 tofu40 milkLow145 flax9 pumpkin13','pepper30 tofu80 milkLow145 pumpkin9'],
  CNb:['pumpkin14','spinach65','','sunflower8','sunflower12','yogurt70','','sunflower8','pumpkin14',''],
  CNl:['pumpkin10','pumpkin10','yogurt70','yogurt70','sunflower12','sesame15','sunflower8','tofu40 sunflower8','almonds14','sunflower8'],
  CNd:['sunflower8','yogurt70','spinach40 sunflower16','yogurt70 sunflower12','yogurt70','spinach65','sunflower12','yogurt70','sunflower12','yogurt110'],
  CNs:['almonds14','sunflower8','yogurt70 sunflower16','spinach65','','peas70','sunflower12','tofu65','pumpkin14','sunflower16'],
  CNx:['','sunflower5','spinach20','chunks9 sunflower8','spinach30','','sunflower5','spinach20','sesame7','spinach45 sunflower5'],
  CNm:['milkLow95 sunflower12 spinach55','milkLow95 sunflower12','milkLow145 sunflower12','milkLow145 sunflower12','milkLow95 sunflower12 spinach55','strawberry35 water100 sunflower16','kiwi30 water100 pumpkin9 spinach40','water100 sunflower16 spinach55','water100 sunflower16 spinach40','lemon25 water100 sunflower12 spinach25'],
  EUb:['peas70','','chunks10','yogurt70','sunflower16','yogurt110','sesame15','sunflower8','spinach65 pumpkin10','pumpkin14'],
  EUl:['sunflower16','yogurt70','yogurt70','sunflower8','pumpkin14','yogurt70 spinach40','yogurt70','chunks10 sunflower12','chunks16','yogurt70'],
  EUd:['pumpkin10','yogurt70','spinach40 sunflower8','yogurt110 sunflower16','chunks16 sunflower8','spinach65','chunks10','chunks16 sunflower16','sunflower16','yogurt70'],
  EUs:['pumpkin14','sunflower16','sunflower16','spinach40','yogurt70','chunks16 almonds14','sunflower16','tofu85','sunflower16','sunflower16'],
  EUx:['spinach20','yogurt45','spinach30','yogurt45 sunflower8','sesame7','','spinach20 sunflower5','spinach20','sesame7','sunflower8'],
  EUm:['tofu60 milkLow95 sunflower12 spinach25','tofu60 milkLow95 sunflower12','tofu80 milkLow95 sunflower8','tofu60 milkLow95 sunflower16','tofu60 milkLow95 sunflower12 spinach40','tofu80 water100 sunflower16','tofu80 water100 sunflower16 spinach25','tofu80 water100 sunflower12','tofu80 water100 pumpkin13 spinach25','tofu80 water100 pumpkin13 spinach25'],
  FRb:['chunks10','','chunks16','sunflower8','sunflower16','yogurt70','','sunflower8','yogurt70','sunflower16'],
  FRl:['sunflower12','pumpkin14','yogurt70','sunflower8','pumpkin14','yogurt110 sesame10','sunflower8','yogurt70','almonds14','sunflower8'],
  FRd:['pumpkin10','pumpkin10','pumpkin14','sunflower16','yogurt70','','chunks16','pumpkin14','sunflower16','pumpkin10'],
  FRs:['sesame15','pumpkin14','sunflower16','','sunflower16','sunflower12','yogurt70','tofu85','sunflower16','sunflower16'],
  FRx:['spinach20','sunflower5','spinach20','chunks9 sunflower8','','chunks9','yogurt45 spinach20','spinach30','','sunflower8'],
  FRm:['tofu80 water100 pumpkin13 spinach25','tofu80 water100 pumpkin13','tofu80 water100 pumpkin13','tofu80 water100 pumpkin13','tofu60 water100 sunflower16 spinach40','tofu80 water100 sunflower12','tofu80 water100 sunflower16','tofu80 water100 sunflower12','tofu80 water100 sunflower12','tofu80 water100 pumpkin13'],
  INb:['pumpkin10','','chunks16','yogurt70','sunflower16','','almonds14','sunflower8','pumpkin14','almonds14'],
  INl:['sunflower16','spinach40 pumpkin14','pumpkin14','sunflower8','chunks16','yogurt110','yogurt70','yogurt110','sesame15','sunflower8'],
  INd:['sunflower8','yogurt110','sunflower12','yogurt110 sunflower16','yogurt70','spinach40','chunks16','yogurt70 sunflower16','sunflower16','pumpkin10'],
  INs:['tofu85','sunflower16','yogurt70 sunflower16','sesame10','sesame15','tofu85','spinach40 sunflower16','chunks16','spinach40 sunflower12','yogurt110 sunflower12'],
  INx:['spinach20','sunflower8','spinach20','chunks9 sunflower8','spinach30','','yogurt45','chunks9','sesame7','sunflower8'],
  INm:['spinach30 milkLow145 flax9','milkLow95 flax9 sunflower16','milkLow95 flax9 sunflower16','water100 flax9 almonds10 sunflower12','spinach30 milkLow145 sunflower16','milkLow95 sunflower16 spinach55','milkLow95 sunflower16 spinach55','milkLow95 sunflower16 spinach55','milkLow95 sesame12 spinach40','milkLow95 sunflower16 spinach55'],
  ITb:['peas70','','chunks10','yogurt70','sunflower16','yogurt70','sesame15','sunflower8','pumpkin14','sunflower16'],
  ITl:['sunflower16','yogurt70','yogurt70','sunflower8','sunflower16','yogurt110','sunflower8','tofu40 sunflower12','chunks16','sunflower8'],
  ITd:['sunflower12','yogurt110','greenBeans85 pumpkin10','yogurt110 sunflower16','yogurt70','','chunks16','tofu40 sunflower12','sunflower16','yogurt70'],
  ITs:['peas70 sesame15','sunflower16','yogurt70 sunflower16','','','chunks16 sunflower12','yogurt70','chunks16','sunflower16','yogurt110 sunflower16'],
  ITx:['spinach20','yogurt45','spinach20','yogurt45 spinach30','','chunks9','sunflower5','chunks9','tofu25','sunflower8'],
  ITm:['tofu60 milkLow185 pumpkin13','tofu40 milkLow185 flax9 pumpkin9','yogurt60 milkLow185 flax9 sunflower16','tofu40 milkLow185 flax9 pumpkin9','tofu80 milkLow185 sunflower8','tofu60 water100 sesame12 sunflower16','tofu80 water100 pumpkin13','tofu80 water100 sunflower16','tofu80 water100 sunflower16','tofu80 water100 sunflower12'],
  JPb:['spinach40','spinach65','spinach40','spinach40 sunflower8','sunflower8','spinach85','','spinach40 sunflower8','yogurt70','spinach40'],
  JPl:['sunflower16','spinach40','spinach40 pumpkin10','spinach40 sunflower8','spinach40','peas70','spinach40 sunflower8','spinach40 sunflower16','chunks10','spinach40 sunflower8'],
  JPd:['spinach40 sunflower8','spinach65 sunflower8','spinach40 sunflower8','spinach40 sunflower8','yogurt70','spinach65','spinach40','chunks16 sunflower16','sunflower8','spinach40 sunflower8'],
  JPs:['','yogurt70 spinach40','yogurt70 sunflower12','spinach65','spinach40','edamame55','spinach40 sunflower8','chunks10','spinach40 sunflower8','spinach40 sunflower8'],
  JPx:['spinach20','yogurt45','spinach20','yogurt45 spinach20','spinach20','spinach20 sesame7','yogurt45 spinach20','spinach30','sesame7','spinach45 sunflower5'],
  JPm:['milkLow145 pumpkin9 spinach55','water100 flax9 sunflower16','water100 flax9 sunflower16','milkLow95 flax9 sunflower8 spinach25','kiwi30 milkLow95 sunflower16','kiwi30 water100 sunflower16','milkLow95 sunflower16','water100 sunflower16','water100 sunflower8 spinach25','water100 sunflower8 spinach55'],
  KRb:['','','chunks10','sunflower8','sunflower16','spinach65','','sunflower8','yogurt70','sunflower12'],
  KRl:['sunflower12','pumpkin14','spinach40 pumpkin10','yogurt70','pumpkin14','yogurt110','yogurt70','yogurt110','chunks16','yogurt70'],
  KRd:['sunflower8','yogurt70','sunflower8','sunflower16','pumpkin14','','chunks10','yogurt70','sunflower12','spinach65 pumpkin10'],
  KRs:['','pumpkin10','yogurt70 sunflower12','','peas70','chunks16','pumpkin10','chunks10 spinach40','sunflower12','yogurt110'],
  KRx:['spinach20','sunflower5','','tofu25 spinach45 sunflower5','','spinach20','yogurt45','spinach30','flax6','yogurt45'],
  KRm:['milkLow185 sunflower8','water100 flax9 pumpkin13','water100 flax9 pumpkin13','milkLow95 flax9 sunflower8','spinach30 milkLow145 sunflower8','milkLow95 pumpkin9 spinach40','milkLow95 sunflower12','milkLow95 sunflower12','milkLow95 sunflower12','milkLow95 pumpkin9 spinach40'],
  MDb:['pumpkin10','pumpkin10','chunks16','sunflower8','sunflower16','yogurt70','almonds14','sunflower12','yogurt70','almonds14'],
  MDl:['sunflower12','peas105','pumpkin14','sunflower12','tofu85','yogurt110','sunflower8','tofu40 sunflower8','chunks16 almonds14','pumpkin10'],
  MDd:['sunflower8','yogurt70 sunflower12','greenBeans85 sunflower8','yogurt110 sunflower16','yogurt70','peas70','chunks16','yogurt70 sunflower12','sunflower16','pumpkin10'],
  MDs:['peas140','sunflower16','yogurt70 sunflower16','sesame10','sesame15','chunks16 sunflower8','yogurt70','yogurt110','sesame10 sunflower8','yogurt110 sunflower16'],
  MDx:['spinach20','yogurt45','spinach20','chunks9 sunflower8','sesame7','sesame7','yogurt45 spinach20','flax8','tofu25','sunflower8'],
  MDm:['milkLow95 almonds12 pumpkin13 spinach55','milkLow95 flax9 sunflower16 spinach55','milkLow95 flax9 sunflower16 spinach55','water100 flax9 almonds10 sunflower16 spinach40','kiwi30 milkLow95 sunflower16 spinach40','milkLow145 flax9 pumpkin13','milkLow95 flax9 sunflower16','water100 flax9 almonds10 sunflower16','milkLow95 flax9 almonds10 sunflower8','milkLow145 flax9 sunflower16'],
  MXb:['chunks10','','chunks10','sunflower8','sunflower16','yogurt70','sesame15','sunflower8','yogurt70','peas70'],
  MXl:['sunflower16','sesame10 pumpkin10','yogurt70','sunflower12','tofu40','yogurt110 sesame10','sunflower8','tofu65','chunks16','sunflower8'],
  MXd:['sunflower12','yogurt70 sunflower12','spinach40 pumpkin14','yogurt110 sunflower16','chunks16','','chunks10','tofu65 sunflower8','sunflower16','yogurt70'],
  MXs:['yogurt110 sunflower16','pumpkin14','yogurt70 sunflower16','','sesame10','chunks16 sunflower12','yogurt70','tofu65','sesame10 sunflower12','yogurt110 sunflower16'],
  MXx:['spinach20','tofu25 sunflower5','spinach20','tofu25 spinach30 pumpkin6','sesame7','spinach20','yogurt45 spinach20','spinach45','sesame7','yogurt45'],
  MXm:['tofu80 water100 sunflower16','tofu80 water100 sunflower16','tofu80 water100 sunflower16 spinach25','tofu80 water100 pumpkin13 spinach55','tofu80 water100 sunflower12 spinach40','tofu60 water100 sesame12 sunflower16','tofu80 water100 sunflower16','tofu80 water100 sunflower16','tofu80 water100 sunflower16','tofu80 water100 pumpkin13'],
  MEb:['almonds14','spinach40','chunks16','sunflower12','sunflower12','yogurt70','sesame15','','yogurt70','sunflower16'],
  MEl:['sunflower16','yogurt70','yogurt70','sunflower8','sunflower16','yogurt110','sunflower8','tofu40 sunflower8','peas105','sunflower8'],
  MEd:['pumpkin10','spinach85 sunflower16','sunflower8','yogurt110 sunflower16','chunks10 pumpkin10','spinach40','chunks16','tofu65 sunflower8','sunflower8','yogurt70'],
  MEs:['chunks16','sunflower16','yogurt70 sunflower16','sesame10','sesame15','chunks16 sunflower16','sunflower12','tofu85','sunflower16','tofu105'],
  MEx:['spinach20','sesame7 sunflower5','','tofu40 sunflower5','sesame7','flax6','spinach20 sunflower5','sunflower8','tofu25','sunflower5'],
  MEm:['milkLow95 flax9 sunflower16 spinach55','milkLow95 flax9 almonds10 spinach55','water100 flax9 sunflower16 spinach55','milkLow95 flax9 almonds10 sunflower12 spinach55','kiwi30 milkLow95 sesame12 spinach40','kiwi30 water100 sunflower16 spinach40','milkLow145 flax9 spinach55','water100 flax9 pumpkin13 spinach55','water100 flax9 almonds10 spinach55','kiwi30 milkLow95 sesame12 spinach25'],
  NAb:['pumpkin10','','chunks10','sunflower8','sunflower12','yogurt70','pumpkin14','sunflower8','yogurt70','pumpkin14'],
  NAl:['sunflower16','yogurt70','yogurt70','sunflower8','tofu65','yogurt110 sesame10','yogurt70','yogurt110','chunks16','sunflower8'],
  NAd:['pumpkin10','yogurt70 sunflower12','sunflower12','yogurt110 sunflower16','yogurt70','spinach40','chunks10','yogurt70 sunflower16','sunflower8','yogurt70'],
  NAs:['yogurt110 sesame10','pumpkin14','yogurt70 sunflower16','spinach40','peas70','chunks16 sunflower16','sunflower12','tofu85','sunflower12','yogurt110 sunflower16'],
  NAx:['spinach20','tofu25 sunflower5','spinach20','yogurt45 sunflower8','sesame7','chunks9','yogurt45 spinach20','spinach20','tofu25','sunflower8'],
  NAm:['tofu60 milkLow95 sunflower12','tofu60 milkLow95 sunflower12','tofu80 milkLow95 sunflower8','tofu80 water100 sunflower12','tofu60 milkLow95 sunflower12 spinach25','tofu60 milkLow95 sunflower12 spinach25','tofu80 water100 sunflower12','tofu60 milkLow95 sunflower16','tofu80 milkLow95 sunflower8','tofu80 milkLow95 sunflower8'],
  ESb:['pumpkin10','','chunks10','sunflower8','sunflower16','yogurt70','pumpkin14','sunflower8','yogurt70','tofu40'],
  ESl:['sunflower12','peas70','yogurt70','sunflower8','tofu40','yogurt110 sesame10','sunflower8','yogurt110','sunflower16','sunflower8'],
  ESd:['pumpkin10','yogurt70 sunflower12','spinach40 pumpkin14','yogurt110 sunflower16','yogurt70','yogurt70','chunks10','tofu65 sunflower8','sunflower12','yogurt70'],
  ESs:['sunflower12','yogurt70','yogurt70 sunflower16','spinach40','sesame10','chunks10 sunflower8','sunflower16','tofu85','sunflower16','yogurt110 sunflower16'],
  ESx:['spinach20','yogurt45 sunflower5','spinach20','tofu25 sunflower8','sesame7','','sunflower8','spinach20','tofu25','sunflower8'],
  ESm:['tofu80 water100 pumpkin13','tofu80 water100 sunflower16','tofu80 water100 sunflower12','tofu80 water100 sunflower12','tofu80 water100 pumpkin13','tofu80 water100 pumpkin13 spinach55','tofu80 water100 sunflower8','tofu60 water100 sunflower16 spinach25','tofu60 water100 sesame8 sunflower12','tofu80 water100 sunflower12'],
  THb:['pumpkin10','','chunks10','sunflower8','sunflower16','yogurt70','sesame10','sunflower8','yogurt70','chunks10'],
  THl:['sunflower8','yogurt70','yogurt70','yogurt70','chunks16','yogurt70 sesame15','sunflower8','yogurt110','sunflower16','sunflower8'],
  THd:['pumpkin10','yogurt110','yogurt70','yogurt110 sunflower12','yogurt70','spinach40','tofu40','tofu40 sunflower12','sunflower16','yogurt70'],
  THs:['peas70','sunflower8','yogurt70 sunflower16','pumpkin10','sesame10','sunflower16','sunflower16','tofu85','sunflower12','yogurt110 sunflower12'],
  THx:['spinach20','yogurt45','spinach20','yogurt45 sunflower8','sesame7','flax6','sunflower8','chunks9','sesame7','sunflower8'],
  THm:['milkLow145 sunflower8 spinach55','water100 flax9 pumpkin13 spinach25','water100 sesame8 sunflower12 spinach55','water100 flax9 pumpkin13 spinach55','kiwi30 milkLow95 sunflower8 spinach25','kiwi30 milkLow145 sunflower16','water100 flax9 pumpkin9 spinach55','water100 flax9 sunflower12 spinach40','water100 flax9 sunflower8 spinach25','milkLow145 sunflower8 spinach55'],
  TRb:['pumpkin10','','chunks16','sunflower8','sunflower16','yogurt70','chunks16','sunflower8','pumpkin14','tofu85'],
  TRl:['sunflower12','sesame15','yogurt70','sunflower12','tofu65','yogurt70 sesame15','sunflower8','yogurt110','sesame15','sunflower12'],
  TRd:['pumpkin10','yogurt70 sunflower12','sunflower16','yogurt110 sunflower16','yogurt70','','chunks16','yogurt70 sunflower12','sunflower16','yogurt70'],
  TRs:['sesame15 pumpkin14','sunflower16','yogurt70 sunflower16','','almonds14','chunks10 sunflower8','sunflower16','tofu85','sesame10 sunflower8','yogurt110 sunflower16'],
  TRx:['spinach20','yogurt45','','chunks9 spinach20 sunflower8','spinach45','flax6','yogurt45','spinach45','tofu25','sunflower8'],
  TRm:['milkLow95 flax9 sunflower16 spinach55','milkLow95 flax9 sunflower16 spinach55','milkLow95 flax9 almonds10 sunflower8 spinach40','water100 flax9 almonds10 sunflower16 spinach40','kiwi30 milkLow95 sunflower16 spinach40','milkLow95 sunflower16 spinach55','milkLow95 sunflower16 spinach55','milkLow95 flax9 almonds10 spinach55','milkLow95 sesame12 spinach55','milkLow95 sunflower16 spinach55'],
  WAb:['pumpkin10','spinach40','chunks16','yogurt70','sunflower16','yogurt70','','pumpkin10','yogurt70','chunks10'],
  WAl:['sunflower16','almonds14','yogurt70','sunflower8','pumpkin14','yogurt70 sesame15','sunflower8','yogurt110','chunks16','sunflower8'],
  WAd:['pumpkin10','yogurt110','sunflower16','yogurt110 sunflower12','yogurt70','peas70','sunflower12','tofu40 sunflower12','sunflower16','yogurt70'],
  WAs:['yogurt110 sesame10','yogurt70','yogurt70 sunflower16','peas70','almonds14','tofu85','sunflower16','tofu65','pumpkin14','yogurt110 sunflower16'],
  WAx:['','spinach30 sunflower8','','yogurt45','','','yogurt45 spinach20','','sesame7','spinach30 sunflower8'],
  WAm:['tofu60 milkLow185 pumpkin13','milkLow220 flax9 almonds10 pumpkin13','tofu40 milkLow220 flax9 pumpkin9','tofu60 milkLow95 flax9 pumpkin9','tofu60 milkLow220 pumpkin13','tofu40 milkLow145 pumpkin9','yogurt60 milkLow220 flax9','milkLow220 flax9 pumpkin13','milkLow220 flax9 pumpkin13','yogurt60 milkLow185 almonds12']
 }
 const slots={breakfast:'b',lunch:'l',dinner:'d',soup:'s',snack:'x',smoothie:'m'}
 const offsets={breakfast:2,lunch:5,dinner:8,soup:0,snack:4}
 const scale=(list,ratio)=>list.replace(/\d+/g,n=>Math.max(1,Math.round(Number(n)*ratio)))
 for (const [code,style,season,first,second,produce] of kitchens) {
  const local=produce.trim().split('\n').map(row=>row.split('|'))
  for (const [slot,marker] of Object.entries(slots)) {
   for (let i=0;i<10;i++) {
    const id='p'+code+marker+String(i+1).padStart(2,'0')
    const options={edition:'prenatal',targets:['healthy','thyroid','anemia','insulinResistance']}
    let title,method,parts,note
    if (slot==='smoothie') {
     const base=drinkBases[code]?.[i<5?0:1] || (i<5?first:second)
     const [label,flavors]=(/^(tomato|avocado)/.test(base)?savory:sweet)[i]
     const hero=base.match(/^[a-zA-Z]+/)[0].replace('sweetPotato','sweet potato')
     title=label+' smoothie with '+hero
     method='blend'
     parts=base.replace(/mint\d+/,'basil5')+' '+flavors
     options.steps=drinkSteps
     options.time={prep:15,cook:base.includes('sweetPotato')?15:0}
     options.storage={fridgeDays:0,freezeMonths:0,reheat:'Blend just before serving.',addFresh:''}
    } else {
     const small=slot==='snack'
     const [label,vegetables]=local[(i+offsets[slot])%10]
     const [name,type,base,instructions,prep]=dishes[slot][i]||soups[code]
     title=dishes[slot][i]?dishName(name,mildName(label)):name
     method=type
     const veg=mild(vegetables).replace(/(corn|brownRice|potato|sweetPotato|plantain|bulgur|blackEyed|beet|peas|dates|mango|apricot)(\d+)/g,
      (_,food,n)=>food+Math.round(n*(small ? .45 : slot==='breakfast' ? .4 : .6)))
     parts=[scale(veg,small ? .5 : .92),scale(mild(season),small ? .5 : 1),base].join(' ')
     if (slot==='soup') parts+=' water225'
     options.preparation=prep
     if (small) {
      options.assembly=instructions
      options.storage={fridgeDays:0,freezeMonths:0,reheat:'Make fresh and serve immediately.',addFresh:''}
     } else note=instructions
    }
    const extra=prenatalPortions[code+marker][i]
    if (extra) parts+=' '+extra
    if (slot==='snack' && parts.includes('yogurt') && !options.assembly.includes('yogurt')) {
     options.assembly+=' Serve the yogurt as a dip.'
    }
    kitchenBank.add(id,style,slot,style+' · '+title,method,parts,style==='Indian'?'Fusion':'',note,options)
   }
  }
 }
})()
