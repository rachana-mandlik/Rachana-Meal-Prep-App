// Egg-free dishes with measured portions. Use the same regional produce
// and aromatics as the rest of the kitchen, with separate recipes and IDs.
;(() => {
 const {kitchens,drinkSteps,dishName}=regionalRecipes

 // Each kitchen also has a signature lunch paired with its first produce mix.
 // Dish rows contain a name, cooking method, ingredients, serving note and optional prep tip.
 const specials={
  US:['Sweet corn & tomato picnic pitas','char','pita42 tofu105 paprika1','Split the warm pita into two pockets and fill with the diced vegetables and smoky tofu. Serve any extra filling alongside.'],
  AS:['Bok choy & peanut noodle toss','wok','noodles75 tofu100 peanuts12',null,'Reserve a spoonful of noodle water and mix with the ground peanuts. Toss the sauce with the vegetables and noodles to serve.'],
  CB:['Thyme and okra rice pot','stew','brownRice65 chunks32 coconut8','Let the rice absorb the tomato juices for 3 minutes, then squeeze the lime over the top.'],
  CN:['Scallion tofu with bok choy','wok','tofu130 carrot45 sesame8',null,'Sear the tofu and mushrooms in batches until browned. Return to the wok with the bok choy for the final 2 minutes.'],
  EU:['Dill, spring pea & potato skillet','hash','potato60 yogurt135 pumpkin12','Lightly crush the hot potatoes with a fork, then spoon the dill yogurt over the skillet.'],
  FR:['Haricots verts with mustard cream','bowl','mustard6 yogurt150 walnuts12 quinoa45','Toss the mustard-seasoned vegetables in the yogurt and parsley off the heat. Add crushed walnuts.'],
  IN:['Palak matar ragi uttapam','pancake','ragi26 water60 yogurt130 sesame8','Spoon the remaining spinach and peas over the uttapam and serve with yogurt.'],
  IT:['Tuscan spinach & ricotta crespelle','crepe','wheatFlour32 water85 ricotta45 tofu70',null,'Put a little ricotta inside each crêpe before rolling. Garnish with the mozzarella and fresh basil.'],
  JP:['Miso daikon rice bowl','bowl','brownRice70 edamame100 tofu55',null,'Cut the daikon into thin matchsticks. Loosen the miso with a little warm water before stirring it into the cooked vegetables.'],
  KR:['Spinach namul bibimbap','bowl','brownRice65 tofu115 soy4',null,'Cut carrots into fine matchsticks. Keep vegetables separate while cooking, then arrange around the rice and toss to eat.'],
  MD:['Feta, mint & tomato pockets','char','pita40 tofu95 tahini9','Open each pita half and spread with tahini diluted with lemon juice. Pack in the vegetables and crumbled feta.'],
  MX:['Salsa roja tofu tacos','scramble','tortilla45 tofu115 avocado25','Mash a spoonful of the cooked tomato mixture into salsa. Divide the filling and salsa between the warm tortillas.'],
  ME:['Roasted aubergine fatteh','tray','pita30 yogurt150 tahini8','Toast the pita until crisp and break into shards. Layer with the roast aubergine and lemon tahini yogurt.'],
  NA:['Chermoula carrot quinoa salad','bowl','quinoa60 chunks28 almonds12','Stir the chopped cilantro, cumin and lemon into the warm grains. Scatter over chopped almonds.'],
  ES:['Pisto con arroz integral','stew','brownRice65 chunks33 olives12',null,'Reduce the tomato, pepper and zucchini until jammy. Fold through the rice and finish with sliced olives.'],
  TH:['Basil aubergine & peanut rice','wok','brownRice65 tofu115 peanuts9',null,'Sear the eggplant until soft inside and browned at the edges. Toss with torn basil, lime juice and crushed peanuts.'],
  TR:['Anatolian spinach gözleme rolls','crepe','wheatFlour35 water80 feta18 tofu85',null,'Crumble the feta into the spinach filling. Enclose in the cooked flatbreads and crisp the seams in a hot pan.'],
  WA:['Jollof-style groundnut rice','pilaf','brownRice65 chunks30 peanuts10',null,'Let the tomato paste deepen in color before adding the rice. Finish with crushed groundnuts.']
 }
 const dishes={
  breakfast:[
   ['Toasted buckwheat skillet','hash','buckwheat65 edamame100 oliveOil3'],
   ['Savory yogurt parfait','bowl','yogurt145 pumpkin12 flax8','Cool the vegetables briefly, then layer with yogurt and the toasted seed mixture.'],
   ['Golden tofu fingers','char','tofu100 turmeric1 sesame8 oliveOil3',null,'Cut the tofu into fingers and sear each side until golden. Serve over the vegetables.'],
   ['Mini millet uttapam','pancake','ragi18 water40 yogurt125 oliveOil3'],
   ['Warm pea & mint mash','skillet','peas75 yogurt110 mint6 pumpkin8','Mash the warm peas lightly and swirl the mint through the yogurt before serving.'],
   ['Breakfast tortilla','scramble','tortilla32 tofu90 oliveOil3','Crumble the tofu finely and pack the scramble into the warm tortilla.'],
   ['Quinoa breakfast tabbouleh','bowl','quinoa55 edamame85 parsley12 lemon10'],
   ['Herbed soya mince','wok','chunks26 brownRice32 oliveOil3 cilantro6'],
   ['Crispy pita wedges','char','pita23 yogurt130 sesame10','Toast the pita and cut into wedges. Serve with the vegetables and sesame yogurt for dipping.'],
   ['Almond tofu breakfast bake','tray','tofu95 almonds10 oliveOil3',null,'Tear the tofu into rough bite-size nuggets before roasting. Scatter sliced almonds over the tray for the last 2 minutes.']
  ],
  lunch:[
   null, // Regional special
   ['Crisp tofu lettuce wraps','wok','lettuce45 tofu115 peanuts9 oliveOil3','Keep the leaves whole and dry. Spoon in the filling and scatter with crushed nuts.'],
   ['Minted edamame pilaf','pilaf','edamame110 quinoa60 mint8 pumpkin10 oliveOil3'],
   ['Warm buckwheat salad','bowl','buckwheat75 yogurt150 sunflower12 oliveOil3'],
   ['Smoky soya tacos','char','chunks32 tortilla40 paprika1 oliveOil3','Chop the hydrated soya into small pieces and divide between warmed tortillas with the vegetables.'],
   ['Toasted seed tofu steaks','tray','tofu125 sesame10 oliveOil3',null,'Press the sesame into tofu slices before roasting. Turn gently with a spatula.'],
   ['Crisp sorghum flatbread','crepe','jowar26 water66 chunks27 oliveOil4'],
   ['Walnut grain bowl','bowl','bulgur70 edamame115 walnuts10 lemon12'],
   ['Pea & tofu hash','hash','tofu105 peas65 mustard4 oliveOil3',null,'Pat the tofu dry and cut into small cubes. Leave them undisturbed until the base is golden.'],
   ['Herbed quinoa yogurt salad','bowl','yogurt150 quinoa55 parsley10 sesame12 oliveOil3']
  ],
  dinner:[
   ['Crispy tofu & peanut stir-fry','wok','tofu130 peanuts10 ginger4 oliveOil3'],
   ['Slow-simmered soya ragout','stew','chunks32 paste10 bulgur55 oliveOil4','Simmer until the tomato paste coats the soya, then spoon over hot bulgur.'],
   ['Golden finger millet crêpes','crepe','ragi32 water90 tofu105 oliveOil4'],
   ['Roast vegetables in tahini yogurt','tray','yogurt155 tahini14 pumpkin10 oliveOil3','Whisk tahini into the yogurt with a splash of cold water. Drizzle over the roasted vegetables.'],
   ['Crispy edamame pilaf','pilaf','edamame125 brownRice55 sesame12 oliveOil4'],
   ['Tofu & quinoa braise','stew','quinoa60 tofu110 turmeric1 oliveOil4'],
   ['Soya keema skillet','skillet','chunks35 peas55 cumin1 oliveOil4',null,'Finely mince the hydrated soya and cook until it picks up the color of the spices.'],
   ['Walnut-crusted baked tofu','tray','tofu120 walnuts10 flax8 oliveOil3',null,'Crush the walnuts with the ground flax. Sprinkle over the tofu for the last 3 minutes of roasting.'],
   ['Herb & buckwheat pilaf','pilaf','buckwheat70 edamame120 pumpkin12 parsley10 oliveOil3'],
   ['Toasted pita & yogurt platter','char','pita32 yogurt130 edamame65 oliveOil3','Spoon the yogurt onto a plate, top with warm vegetables and edamame, and serve with crisp pita triangles.']
  ],
  soup:[
   ['Velvety edamame bisque','silky','edamame120 sesame10 yogurt50 oliveOil3'],
   ['Herbed soya & buckwheat soup','soup','chunks32 buckwheat65 parsley10 oliveOil3'],
   ['Creamy tofu & walnut soup','silky','tofu120 walnuts10 oliveOil3'],
   ['Curried corn potage','chowder','corn55 chunks32 curry2 oliveOil3'],
   ['Green pea & mint velouté','silky','peas75 yogurt145 mint8 pumpkin10 oliveOil3'],
   ['Ginger tofu noodle soup','soup','noodles65 tofu115 ginger5 oliveOil3'],
   ['Roasted peanut chowder','chowder','peanuts15 chunks30 oliveOil3'],
   ['Turmeric quinoa & tofu soup','soup','quinoa60 tofu115 turmeric1 oliveOil3'],
   ['Soya & grain soup','soup','bulgur65 chunks30 lemon12 oliveOil4'],
   ['Almond & edamame cream soup','silky','almonds14 edamame105 yogurt70 oliveOil3']
  ],
  snack:[
   ['Pepita tofu lettuce cups','wok','lettuce28 tofu55 pumpkin6','Spoon the warm tofu mixture into crisp lettuce leaves and scatter over the pumpkin seeds.'],
   ['Toasted almond yogurt','skillet','yogurt85 almonds10','Cool the vegetables slightly. Spoon over the yogurt and finish with chopped toasted almonds.'],
   ['Crisped soya nuggets','char','chunks16 sesame5 oliveOil2','Roll the golden soya bites in toasted sesame while still warm.'],
   ['Walnut edamame smash','hash','edamame65 walnuts8','Mash the edamame roughly. Pile onto the vegetables and top with toasted walnut pieces.'],
   ['Seeded tofu tortilla crisps','char','tortilla16 tofu55 sesame5','Cut the toasted tortilla into triangles. Top with crumbled tofu and sprinkle with sesame.'],
   ['Sunflower yogurt dip','char','yogurt85 sunflower10','Stir half the toasted seeds into the yogurt. Scatter the rest over the vegetables and dip.'],
   ['Crispy peanut soya toss','wok','chunks15 peanuts8','Crush the toasted peanuts and toss with the cooked soya just before serving.'],
   ['Pita chips & edamame','skillet','pita12 edamame60 pumpkin6','Break the crisp pita into chips. Scoop up the edamame and vegetables with a pinch of toasted seeds.'],
   ['Almond tofu skewers','char','tofu55 almonds9','Thread the seared tofu cubes onto small picks and serve with the vegetables and a crushed almond coating.'],
   ['Pea & yogurt lettuce cups','hash','lettuce25 peas40 yogurt65 sesame7','Mix the cooled smashed peas with yogurt, divide between the lettuce leaves and top with sesame.']
  ]
 }
 const salsa=[
  ['Basil & lime','basil8 lime10'],['Ginger & cucumber','ginger5 cucumber45'],['Lemon & dill','lemon12 dill6'],
  ['Cumin & mint','cumin1 mint6'],['Pepper & cilantro','pepper40 cilantro8']
 ]
 const fruit=[
  ['Blackberry','blackberry60 mint4'],['Peach & ginger','peach55 ginger5'],['Blueberry','blueberries55 cinnamon1'],
  ['Cherry cocoa','cherry45 cocoa4'],['Melon & lime','watermelon70 lime12']
 ]
 const tropical=[
  ['Mango ginger','mango40 ginger3'],['Pineapple mint','pineapple55 mint6'],['Papaya lime','papaya55 lime12'],
  ['Orange mint','orange45 mint5'],['Banana cacao','banana30 cocoa4']
 ]
 const savory=[
  ['Minted lime','mint7 lime12'],['Coriander','cilantro12 cumin1'],['Avocado lemon','avocado24 lemon10'],
  ['Carrot ginger','carrot45 ginger5'],['Pepper & parsley','parsley12 paprika1']
 ]
 const fresh=['US','EU','FR','IT','ES','MX','MD']
 // Extra ingredient portions, one per recipe in the same order as the
 // regional produce. For example INs represents the ten Indian soups.
 const vegetarianPortions={
  USb:['chunks15','','peas60','tofu65','','','chunks15','','',''],
  USl:['','','chunks10','pepper30 chunks15','peas90','chunks10','tofu40','','','chunks10'],
  USd:['chunks10','pumpkin15','spinach45','flax14','peas60','','pumpkin15','','chunks10',''],
  USs:['chunks10','pumpkin15','spinach45','pumpkin15','','','peas90','','pumpkin15',''],
  USx:['','spinach45','spinach20','','spinach30','spinach20','','','',''],
  USm:['tofu75 water85 chia20 spinach25','kiwi35 tofu75 water85 flax16','tofu65 water85 chia20 spinach50','kiwi35 tofu75 water85 chia16','tofu65 water85 chia20 spinach40','tofu85 water85 chia20','yogurt135 water85 chia20','tofu85 water85 chia20','tofu85 water85 chia20','yogurt110 milkLow100 chia20'],
  ASb:['chunks10','','','chunks10','','flax8','pumpkin9','pumpkin15','',''],
  ASl:['','','chunks10','chunks10','sesame8','flax8','pumpkin15','chunks10','','chunks10'],
  ASd:['chunks10','sesame12','','chunks10','chunks10','flax8','','chunks10','',''],
  ASs:['','sesame12','chunks10','pumpkin9','','chunks10','peas90','chunks10','pumpkin15',''],
  ASx:['','spinach30','','','','spinach45','','','',''],
  ASm:['milkLow100 flax16 spinach25','milkLow65 chia20 spinach50','milkLow65 chia18 spinach50','kiwi35 milkLow100 chia12','milkLow100 flax16 spinach40','milkLow160 chia16 spinach50','milkLow100 chia12 sesame7 spinach40','milkLow160 chia16 spinach50','milkLow205 flax12 spinach40','kiwi35 milkLow160 chia12 spinach25'],
  CBb:['chunks10','','','pumpkin12','','','chunks15','pumpkin15','',''],
  CBl:['pumpkin15','','chunks10','chunks10','pumpkin9','chunks10','tofu40','chunks10','','chunks10'],
  CBd:['','pumpkin15','chunks10','flax14','chunks10','chunks10','','','chunks10',''],
  CBs:['','pumpkin15','chunks10','pumpkin15','','','tofu40','chunks10','pumpkin15',''],
  CBx:['','','','','','spinach20','','','',''],
  CBm:['tofu55 milkLow160 flax12','tofu75 milkLow65 chia16','tofu75 milkLow65 flax12','tofu75 milkLow65 flax12','tofu65 milkLow65 chia18','tofu65 milkLow100 flax16','pepper30 tofu65 milkLow100 flax12','lime18 tofu65 milkLow100 chia16','lime18 tofu55 milkLow100 chia20','lime18 tofu55 milkLow100 flax16'],
  CNb:['chunks15','','flax8','spinach65','','','chunks10','pumpkin15','',''],
  CNl:['pumpkin9','','chunks10','spinach45','','chunks10','pumpkin9','chunks10','','chunks10'],
  CNd:['chunks10','','chunks10','spinach45','','chunks10','','','',''],
  CNs:['','','flax8','peas90','','','','chunks10','flax14',''],
  CNx:['','spinach20','','spinach20','','flax5','','','',''],
  CNm:['milkLow100 chia16 spinach50','kiwi35 milkLow65 flax16','kiwi35 milkLow65 chia16','kiwi35 milkLow100 chia12','milkLow65 chia20 spinach50','kiwi35 water85 flax12 spinach25','orange45 water85 flax12','milkLow65 chia12 spinach40','kiwi35 water85 flax12 spinach25','kiwi35 water85 chia12 spinach40'],
  EUb:['chunks10','','peas60','pumpkin12','','','chunks15','pumpkin15','',''],
  EUl:['sesame12','','chunks10','chunks15','flax8','flax8','pumpkin15','chunks10','',''],
  EUd:['spinach45','pumpkin15','spinach45','flax8','chunks10','chunks10','','','chunks10',''],
  EUs:['','pumpkin15','peas60','pumpkin15','','','tofu40','chunks10','tofu65',''],
  EUx:['spinach20','spinach30','spinach20','','','spinach20','','','',''],
  EUm:['tofu75 water85 flax16 spinach25','kiwi35 tofu75 water85 chia18','tofu75 water85 flax16 spinach50','kiwi35 tofu75 water85 flax16','tofu75 water85 flax16 spinach40','tofu85 water85 chia20','tofu85 water85 chia20 spinach40','tofu85 water85 chia20','tofu75 water85 chia20 spinach25','yogurt110 milkLow100 chia20'],
  FRb:['chunks15','','','flax14','','','chunks15','pumpkin15','',''],
  FRl:['chunks10','','chunks10','','pumpkin12','','tofu40','chunks10','','chunks10'],
  FRd:['','pumpkin15','chunks10','chunks10','chunks10','','pumpkin15','','',''],
  FRs:['','pumpkin15','','pumpkin15','sesame8','','peas90','','pumpkin15',''],
  FRx:['','spinach20','','','','','','','',''],
  FRm:['tofu45 water85 chia15 pumpkin15 spinach25','tofu65 water85 chia20 spinach50','tofu55 water85 flax12 pumpkin9 spinach50','kiwi35 yogurt110 water85 chia20','tofu45 water85 chia15 pumpkin15 spinach40','tofu85 water85 chia20','tofu85 water85 chia20','tofu85 water85 chia20','tofu85 water85 chia20','yogurt135 milkLow65 flax16'],
  INb:['','','','pumpkin12','','','chunks15','flax14','flax8',''],
  INl:['pumpkin12','','chunks10','chunks15','pumpkin12','','tofu65','chunks10','','chunks10'],
  INd:['','pumpkin15','','flax8','chunks10','','pumpkin15','','',''],
  INs:['','pumpkin15','','pumpkin15','','','peas90','','pumpkin15',''],
  INx:['','flax5','','','','','','','spinach20',''],
  INm:['spinach30 milkLow100 chia20','kiwi35 milkLow100 chia20','spinach30 tofu85 milkLow65 chia15 pumpkin15','kiwi35 milkLow160 chia18','spinach30 milkLow100 chia20','milkLow100 chia20 spinach50','tofu30 milkLow100 chia18','milkLow100 chia20 spinach50','tofu30 milkLow100 chia18','kiwi35 milkLow100 flax16 spinach50'],
  ITb:['','chunks15','peas60','flax14','','','chunks15','flax14','','chunks10'],
  ITl:['chunks10','sesame8','chunks10','flax8','pumpkin9','flax8','tofu40','chunks10','','flax14'],
  ITd:['chunks10','pumpkin15','spinach65','flax8','chunks10','flax8','pumpkin15','','','chunks10'],
  ITs:['','pumpkin15','peas60','','flax8','','peas90','chunks10','pumpkin15',''],
  ITx:['','spinach30','spinach20','','','sesame6','','','',''],
  ITm:['spinach30 tofu65 water85 chia20','spinach30 tofu75 water85 flax16','spinach30 tofu75 water85 chia20','spinach30 tofu85 water85 chia18','lemon25 spinach22 tofu65 water85 chia20','tofu85 water85 chia20','tofu85 water85 chia20','tofu85 water85 chia20','tofu85 water85 chia20','yogurt135 milkLow65 chia20'],
  JPb:['chunks10','spinach45','spinach45','spinach45','','','','edamame50','','spinach45'],
  JPl:['','spinach45','','spinach45','spinach45','','spinach45','chunks10','','spinach45'],
  JPd:['','spinach45','spinach45','spinach45','chunks10','','','spinach45','','spinach45'],
  JPs:['','spinach45','spinach45','spinach45','','','spinach45','spinach45','','spinach45'],
  JPx:['','spinach30','spinach20','spinach20','spinach20','edamame25','spinach20','','','pepper18 tofu20 flax6'],
  JPm:['milkLow100 chia20 spinach50','kiwi35 milkLow100 flax16','kiwi35 milkLow100 flax16','kiwi35 milkLow65 flax16','kiwi35 milkLow100 flax16','water85 chia12 spinach50','water85 chia20','water85 chia12','water85 chia12 spinach25','kiwi35 water85 flax12'],
  KRb:['','chunks10','','','','','chunks15','spinach45','',''],
  KRl:['','chunks10','','chunks10','pumpkin9','','pumpkin12','spinach65','',''],
  KRd:['','flax14','','chunks10','chunks10','','','spinach65','',''],
  KRs:['','flax14','','','','','','spinach65','',''],
  KRx:['','spinach20','','','','','','spinach20','',''],
  KRm:['milkLow100 chia20','spinach30 milkLow160 flax12','spinach30 milkLow65 chia20','spinach30 milkLow100 chia16','spinach30 milkLow160 flax12','milkLow100 flax12 spinach40','milkLow65 flax16','milkLow65 chia18','milkLow100 chia16','kiwi35 water85 flax16'],
  MDb:['chunks10','chunks15','','flax14','','','chunks15','','chunks10',''],
  MDl:['chunks10','chunks15','chunks10','chunks15','pumpkin15','','tofu65','chunks10','','chunks15'],
  MDd:['flax8','pumpkin15','chunks10','flax14','chunks10','','pumpkin15','','',''],
  MDs:['','pumpkin15','','pumpkin15','','','tofu40','chunks10','pumpkin15',''],
  MDx:['','flax9','spinach20','','','','','','',''],
  MDm:['water85 chia20 spinach50','kiwi35 water85 chia20 spinach50','kiwi35 water85 chia20 spinach50','kiwi35 water85 chia20 spinach50','kiwi35 water85 chia20 spinach40','spinach30 water85 chia20','spinach30 water85 chia20','spinach30 water85 chia18','spinach30 water85 chia20','spinach30 milkLow205 chia20'],
  MXb:['chunks15','chunks15','','chunks15','','','chunks15','pumpkin15','chunks15',''],
  MXl:['','chunks10','chunks10','spinach65','pumpkin9','chunks10','tofu65','chunks10','','chunks10'],
  MXd:['chunks10','pumpkin15','','chunks15','chunks10','chunks10','pumpkin15','chunks10','chunks10','chunks10'],
  MXs:['flax8','pumpkin15','chunks10','tofu40','','','tofu40','chunks15','pumpkin15',''],
  MXx:['','spinach45','','','','spinach45','','','',''],
  MXm:['tofu85 water85 flax16 spinach50','tofu75 water85 chia20 spinach25','tofu85 water85 chia20','tofu85 water85 flax16 spinach40','tofu85 water85 chia18','tofu85 water85 flax16','tofu85 water85 chia20','tofu85 water85 chia20','tofu85 water85 chia20','yogurt135 milkLow65 chia20'],
  MEb:['chunks10','chunks15','flax8','chunks15','','','pumpkin9','pumpkin15','',''],
  MEl:['chunks10','sesame8','chunks10','flax14','pumpkin12','chunks10','tofu40','chunks10','','flax8'],
  MEd:['','pumpkin15','chunks10','peas90','chunks10','chunks10','','','chunks10',''],
  MEs:['','pumpkin15','chunks15','pumpkin9','','','spinach45','chunks10','pumpkin15',''],
  MEx:['','flax5','','','','flax5','','','',''],
  MEm:['milkLow100 chia20 spinach50','kiwi35 milkLow100 chia20 spinach25','kiwi35 milkLow100 chia20 spinach25','kiwi35 milkLow100 chia20 spinach40','kiwi35 milkLow65 chia20 spinach40','kiwi35 milkLow65 chia12 spinach50','milkLow160 chia12 spinach40','milkLow160 chia12 spinach50','milkLow160 chia12 spinach50','kiwi35 milkLow65 chia12 spinach50'],
  NAb:['chunks10','','','chunks15','','','chunks10','flax14','',''],
  NAl:['pumpkin9','','chunks10','chunks10','pumpkin12','chunks10','tofu40','chunks10','','chunks10'],
  NAd:['chunks10','pumpkin15','chunks10','chunks15','chunks10','chunks10','','','chunks10',''],
  NAs:['chunks10','pumpkin15','chunks10','pumpkin15','','chunks10','flax8','chunks10','pumpkin15',''],
  NAx:['','spinach20','','','','spinach30','spinach20','','',''],
  NAm:['tofu55 milkLow65 flax16','tofu65 milkLow65 flax12 spinach25','tofu55 milkLow65 flax12 spinach40','tofu55 milkLow65 flax12 spinach40','tofu65 milkLow65 chia16','tofu85 water85 flax12','tofu85 water85 chia12','tofu85 water85 flax12','tofu85 water85 flax12','tofu75 water85 chia12 spinach40'],
  ESb:['chunks15','','','pumpkin12','','','chunks15','flax14','',''],
  ESl:['pumpkin15','','chunks10','chunks10','pumpkin9','','tofu40','chunks10','','chunks10'],
  ESd:['chunks10','','chunks10','chunks10','chunks10','','flax14','','',''],
  ESs:['flax8','','chunks10','pumpkin15','','','peas90','','pumpkin15',''],
  ESx:['','spinach20','','','','spinach20','','','','pepper18'],
  ESm:['tofu85 water85 flax16','tofu75 water85 chia20','tofu85 water85 chia20','tofu85 water85 chia20','tofu75 water85 chia20','tofu85 water85 chia18','tofu85 water85 chia18','tofu65 water85 flax16','tofu75 water85 chia18','tofu65 milkLow100 chia16'],
  THb:['chunks15','','','pumpkin12','','','chunks15','pumpkin15','',''],
  THl:['','','chunks10','chunks15','pumpkin9','','tofu40','chunks10','','chunks10'],
  THd:['','flax8','chunks10','chunks10','chunks10','','pumpkin12','','chunks10','chunks10'],
  THs:['chunks10','flax8','','pumpkin15','','','peas60','','pumpkin15',''],
  THx:['','sesame6','','','','spinach30','','','',''],
  THm:['kiwi35 milkLow100 chia16','kiwi35 milkLow100 flax16','kiwi35 milkLow65 flax16','strawberry40 milkLow65 flax16','kiwi35 milkLow100 flax16','milkLow65 chia18 spinach50','milkLow65 chia18 spinach40','milkLow100 chia16 spinach25','milkLow100 chia16 spinach40','kiwi35 milkLow65 flax12 spinach25'],
  TRb:['chunks15','chunks15','','flax14','','','pumpkin9','flax14','chunks15',''],
  TRl:['','chunks15','chunks10','','pumpkin12','','pumpkin15','chunks10','','chunks10'],
  TRd:['','pumpkin15','chunks10','chunks10','chunks10','','','','chunks10',''],
  TRs:['','pumpkin15','','pumpkin15','chunks15','','peas90','','pumpkin15',''],
  TRx:['','spinach20','','','','','','','',''],
  TRm:['milkLow100 flax16 spinach50','kiwi35 milkLow100 chia20 spinach40','kiwi35 milkLow100 chia20 spinach40','kiwi35 milkLow100 chia20 spinach50','kiwi35 milkLow65 chia20 spinach50','milkLow160 flax16 spinach40','milkLow100 chia20','tofu30 milkLow100 chia16','milkLow160 chia20','kiwi35 water85 chia20'],
  WAb:['chunks10','','','tofu65','','','pumpkin9','','','chunks10'],
  WAl:['pumpkin9','','chunks10','chunks15','pumpkin12','','pumpkin15','chunks10','','chunks15'],
  WAd:['chunks10','','','chunks15','chunks10','','','','','chunks10'],
  WAs:['chunks10','','','pumpkin15','','','flax8','','pumpkin15',''],
  WAx:['','','','','','','','','',''],
  WAm:['tofu30 milkLow205 chia20','tofu45 milkLow160 chia12','tofu45 milkLow160 chia12','tofu30 milkLow205 chia12','tofu30 milkLow205 chia20','yogurt75 milkLow65 chia16','tofu65 water85 chia12','yogurt75 milkLow65 chia16','tofu65 water85 chia12','spinach30 yogurt75 water85 chia18']
 }
 // Alternate bases leave room for the fruit and protein in these blends.
 const blendBases={CB:[null,'sweetPotato50 mango42 lime18'],IT:['spinach98 lemon18 basil7']}
 const slots={breakfast:'b',lunch:'l',dinner:'d',soup:'s',snack:'x',smoothie:'m'}
 const scale=(list,ratio)=>list.replace(/\d+/g,n=>Math.max(1,Math.round(Number(n)*ratio)))
 for (const [code,style,season,first,second,produce] of kitchens) {
  const local=produce.trim().split('\n').map(row=>row.split('|'))
  for (const [slot,marker] of Object.entries(slots)) {
   for (let i=0;i<10;i++) {
    const id='v'+code+marker+String(i+1).padStart(2,'0')
    const options={edition:'vegetarian',targets:['healthy','anemia','insulinResistance']}
    let title,method,parts,note
    if (slot==='smoothie') {
     const group=i<5?(['MX','ES'].includes(code)?salsa:fruit):fresh.includes(code)?savory:tropical
     const [label,flavors]=group[i%5]
     const base=blendBases[code]?.[i<5?0:1] || (i<5?first:second)
     const hero=base.match(/^[a-zA-Z]+/)[0].replace('sweetPotato','sweet potato')
     title=label+' smoothie with '+hero
     method='blend'
     parts=base+' '+flavors
     options.steps=drinkSteps
     options.time={prep:15,cook:base.includes('sweetPotato')?15:0}
     options.storage={fridgeDays:0,freezeMonths:0,reheat:'Blend just before serving.',addFresh:''}
    } else {
     const small=slot==='snack'
     const [label,vegetables]=local[i]
     const [name,type,base,instructions,preparation]=dishes[slot][i]||specials[code]
     const localName=label==='Almond green bean' && slot==='snack'?'Green beans':label
     title=dishes[slot][i]?dishName(name,localName):name
     method=type
     const veg=vegetables.replace('dates15','dates9').replace('mango45','mango35').replace('apricot60','apricot45').replace('parmesan8','mozzarella8').replace(/(corn|brownRice|potato|sweetPotato|plantain|bulgur|blackEyed|beet|peas)(\d+)/g,
      (_,food,n)=>food+Math.round(n*(small ? .3 : slot==='breakfast' ? .4 : .58)))
     parts=[scale(veg,small ? .54 : 1),scale(season,small ? .5 : 1),base].join(' ')
     if (slot==='soup') parts+=' water225'
     if (small) {
      options.assembly=instructions
      options.storage={fridgeDays:0,freezeMonths:0,reheat:'Make fresh and serve immediately.',addFresh:''}
     } else {
      options.preparation=preparation
      note=instructions
     }
    }
    const extra=vegetarianPortions[code+marker][i]
    if (extra) parts+=' '+extra
    kitchenBank.add(id,style,slot,style+' · '+title,method,parts,style==='Indian'?'Fusion':'',note,options)
   }
  }
 }
})()
