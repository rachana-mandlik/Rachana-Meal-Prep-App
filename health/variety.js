// Each kitchen supplies ten local produce combinations, two foundations for
// blended drinks and a signature finish. Weights are edible grams. Row order
// is part of the stored recipe ID, so new combinations should be appended.
const regionalRecipes = (() => {
 const kitchens = [
 ['US','American','paprika2','carrot160 celery50','tomato165 pepper60',`
Sweet corn & tomato|corn60 tomato125 pepper95
Smoky garden pepper|pepper150 carrot75 celery55
Mushroom & greens|mushrooms120 tomato110 lettuce65
Golden potato|potato65 pepper120 tomato90
Market carrot|carrot130 celery85 mushrooms80
Southwestern corn|pepper135 corn70 tomato100 cumin1
Herb garden tomato|tomato160 celery75 carrot65 parsley12
Cheddar & bell pepper|cheddar12 pepper135 mushrooms135
Ranch-style greens|lettuce95 tomato125 carrot95 dill5
Three-color vegetables|potato55 carrot65 pepper100 mushrooms75`],
 ['AS','Asian','ginger6','carrot135 tofu70 lime12','tofu90 ginger5 lime15',`
Sesame bok choy|bok150 carrot100 sesame9
Lime & broccolini|broccoli145 pepper90 carrot65 lime12
Scallion greens|bok120 mushrooms120 scallion12 pepper50
Sweet pepper & sesame|pepper145 carrot105 sesame8
Garden wok vegetables|broccoli105 mushrooms105 carrot75
Lime-scented greens|bok170 broccoli90 lime15
Soy-glazed mushrooms|mushrooms140 pepper130 soy4
Ginger rice|brownRice60 pepper115 bok110
Carrot & scallion|carrot130 mushrooms100 scallion15 bok60
Chili-lime pepper|pepper160 broccoli110 lime15 chili1`],
 ['CB','Caribbean','thyme1 lime15','mango125 ginger6 lime15','sweetPotato70 mango65 lime18',`
Island okra|okra135 tomato110 pepper60
Scallion sweet potato|sweetPotato65 pepper135 tomato85 scallion10
Jerk-style peppers|pepper175 tomato105 ginger6 chili1
Ginger mango|mango45 pepper135 tomato110 cilantro7
Coconut okra|okra155 tomato130 coconut8
Golden plantain|plantain45 pepper140 tomato100
Ginger tomato|tomato160 okra100 scallion20 ginger5
Mango & sweet potato|sweetPotato45 mango45 pepper170 cilantro10
Charred island greens|okra115 pepper135 scallion20 ginger5
Pepper pot|tomato145 pepper95 okra65 greenChili3`],
 ['CN','Chinese','soy4 ginger5','carrot155 tofu65 ginger4','tofu110 ginger6 sesame7',`
Scallion bok choy|bok155 mushrooms115 scallion15
Sesame broccolini|broccoli155 carrot135 sesame6
Peppery greens|bok155 carrot100 greenChili3
Cinnamon carrot|carrot155 mushrooms120 cinnamon1
Jade broccoli|broccoli145 bok120 scallion20
Sesame mushroom|mushrooms145 bok115 sesame9
Ginger rice|brownRice55 broccoli140 carrot100
Chili scallion|carrot100 bok140 scallion20 chili1
Golden wok vegetables|mushrooms100 broccoli100 carrot85
Sesame scallion rice|brownRice55 mushrooms115 bok130 sesame6 scallion10`],
 ['EU','European','dill5','carrot165 celery50','tomato155 carrot75',`
Spring peas|peas75 carrot115 mushrooms90
Paprika vegetables|pepper140 tomato100 carrot55 paprika2
Woodland mushrooms|mushrooms145 celery75 tomato75
Country potato|potato65 carrot85 pepper115 celery45
Mustard garden peas|peas85 pepper115 carrot70 mustard3
Tomato & thyme|tomato175 mushrooms105 thyme2
Harvest greens|peas70 celery90 pepper125
Sweet pepper & potato|pepper165 potato60 tomato85
Rustic roots|carrot135 celery80 tomato95
Cheese & mushroom|mushrooms125 pepper125 peas50 cheddar10`],
 ['FR','French','thyme1 parsley10','carrot175 celery50','tomato165 carrot65 parsley8',`
Haricots verts|greenBeans135 tomato145
Provençal mushrooms|mushrooms145 tomato145 basil5
Carrot à la moutarde|carrot135 celery75 greenBeans75 mustard3
Potato persillade|potato60 mushrooms100 greenBeans115
Garden mirepoix|celery110 carrot90 tomato90
Mustard mushrooms|mushrooms120 greenBeans105 carrot80 mustard4
Tomate du jardin|tomato175 carrot85 celery55
Bistro vegetables|potato55 tomato140 greenBeans90
Country herbs|greenBeans125 mushrooms100 celery60 dill6
Golden carrot & thyme|carrot135 mushrooms120 tomato55`],
 ['IN','Indian','cumin2 ginger5','yogurt155 spinach55 cinnamon1','carrot120 yogurt115 ginger4',`
Palak matar|spinach95 peas80 tomato120
Bhindi masala|okra145 tomato120 cilantro10 turmeric2
Methi gajar|methi55 carrot125 tomato105
Lauki & curry leaf|lauki155 pepper90 tomato70 curryLeaf4
Aloo shimla mirch|potato60 pepper130 tomato95
Suva mooli|radish120 carrot95 spinach85 dill10
Baingan bharta|eggplant155 tomato125 greenChili3
Chaulai bhaji|amaranth105 tomato110 pepper70
Kaddu masala|squash120 peas70 tomato110 curryLeaf3
Beetroot poriyal|beet95 carrot65 greenBeans100 pepper35 curryLeaf4`],
 ['IT','Italian','basil9','spinach80 lemon15 basil6','tomato170 pepper65 basil5',`
Tuscan spinach|spinach115 tomato145 parmesan8
Rustic peperonata|pepper155 zucchini90 tomato60
Sicilian aubergine|eggplant145 tomato130 oregano1
Lemon funghi|mushrooms125 spinach105 zucchini70 lemon14
Pomodoro & ricotta|tomato185 pepper100 ricotta25
Courgette primavera|zucchini140 spinach90 pepper75
Smoky caponata|eggplant135 pepper110 tomato65 paprika1
Mushroom marinara|mushrooms135 tomato160 oregano2
Lemon garden greens|spinach120 zucchini120 mushrooms65 lemon15
Mozzarella & tomato|mozzarella15 tomato140 zucchini145`],
 ['JP','Japanese','miso5 ginger5','cucumber120 tofu85 ginger4','sweetPotato100 tofu90 sesame6',`
Sesame daikon|radish140 mushrooms125 sesame8
Scallion edamame|edamame100 mushrooms130 scallion18
Sweet potato & greens|sweetPotato75 edamame90 radish110
Ginger cucumber|cucumber95 mushrooms110 edamame85
Sesame rice|brownRice65 radish120 mushrooms100 sesame9
Miso mushrooms|mushrooms155 radish110 scallion18
Edamame & cucumber|edamame105 cucumber100 radish80
Scallion sweet potato|sweetPotato85 mushrooms135 radish80 scallion14
Daikon & young soybeans|radish150 edamame95 sesame8
Garden rice|brownRice55 edamame100 mushrooms110 scallion14`],
 ['KR','Korean','sesame6 ginger5','tofu95 spinach65 ginger4','carrot155 tofu80',`
Sesame sigeumchi|spinach130 carrot115 scallion20
Chili courgette|zucchini155 mushrooms115 chili1
Carrot namul|carrot125 spinach115 zucchini60
Scallion rice|brownRice55 spinach125 mushrooms110 scallion15
Soy-glazed squash|zucchini165 carrot95 soy4
Peppery mushrooms|mushrooms135 carrot100 spinach65 chili1
Jade vegetables|spinach125 zucchini130 scallion18
Carrot & mushroom rice|carrot100 mushrooms135 brownRice55
Warm scallion greens|spinach145 mushrooms125 scallion20
Ginger carrots|carrot145 zucchini100 mushrooms55`],
 ['MD','Mediterranean','lemon16 mint6','yogurt120 cucumber95 mint5','spinach65 yogurt125 lemon12',`
Feta & tomato|tomato155 cucumber95 pepper65 feta12
Lemon courgette|zucchini160 spinach100 parsley12
Aubergine & olive|eggplant155 tomato110 olives16
Cucumber & dill|cucumber110 spinach95 tomato100 dill10
Oregano pepper|pepper155 zucchini120 oregano2
Spinach & almond|spinach125 pepper115 almonds12
Herb garden tomato|tomato165 eggplant105 parsley14
Warm olive greens|spinach130 zucchini145 olives20
Greek garden pepper|pepper130 tomato115 cucumber65 feta10
Sunlit courgette|zucchini140 eggplant130 basil8`],
 ['MX','Mexican','lime15 cilantro8','avocado45 tomato115 lime15','tomato145 pepper80 lime15',`
Salsa roja|tomato160 pepper130 jalapeno6
Calabacitas|zucchini145 corn65 pepper85
Pepita & radish|radish120 tomato120 pepper75 pumpkin8
Avocado & chili|avocado45 tomato140 zucchini115 chili1
Chipotle-style corn|corn65 pepper140 tomato95 paprika2
Sweet potato adobo|sweetPotato70 zucchini130 pepper95 greenChili3
Pico de gallo|tomato145 radish95 pepper70 jalapeno8
Garden rice|brownRice55 zucchini110 tomato125
Smoky squash|zucchini140 pepper135 cumin1
Street corn & avocado|corn55 avocado40 pepper145 tomato70`],
 ['ME','Middle Eastern','parsley10 lemon15','yogurt125 cucumber100 mint6','yogurt135 dates12 tahini7',`
Tahini eggplant|eggplant145 tomato125 tahini10
Minted zucchini|zucchini160 pepper115 mint7
Parsley tomato|tomato155 cucumber115 pepper60
Sesame garden greens|zucchini140 tomato130 tahini10
Spiced eggplant|eggplant145 pepper115 cumin2
Mint & bulgur|bulgur60 tomato140 cucumber105 mint10
Date & walnut pepper|pepper155 zucchini110 dates14 walnuts8
Garden fattoush|tomato145 cucumber95 pepper85 mint6
Lemon bulgur|bulgur65 eggplant135 zucchini105
Labneh-style tomato|tomato175 pepper105 yogurt30`],
 ['NA','North African','cumin2 lemon16','carrot165 apricot70 lemon10','carrot175 dates12 lemon15',`
Chermoula carrot|carrot135 tomato135 cilantro12
Harissa-style pepper|pepper145 eggplant125 chili1 paprika2
Atlas zucchini|zucchini145 carrot115 tomato65
Olive & tomato|tomato160 eggplant130 olives15
Apricot & carrot|apricot60 carrot115 pepper120
Spiced squash|zucchini145 pepper125 parsley10
Almond aubergine|eggplant150 tomato130 almonds10
Golden sweet potato|sweetPotato75 pepper125 zucchini110 turmeric2
Pepper & date|pepper150 tomato110 dates15 cilantro10
Cinnamon carrot|carrot115 eggplant100 tomato90 cinnamon1`],
 ['ES','Spanish','paprika2 parsley10','tomato160 pepper95','tomato150 lemon20 almonds12',`
Pisto manchego|zucchini110 pepper95 tomato105
Almond green bean|greenBeans135 tomato135 almonds12
Patatas bravas style|potato70 tomato150 pepper80
Escalivada|eggplant145 pepper140
Valencia rice|brownRice60 greenBeans100 tomato120
Romesco vegetables|pepper160 tomato120 almonds12
Olive & courgette|zucchini155 tomato120 olives18
Lemon aubergine|eggplant135 zucchini135 lemon15
Catalan green beans|greenBeans110 pepper120 tomato75
Garden potato|potato65 pepper120 zucchini100`],
 ['TH','Thai','lime15 basil8','tofu100 lime16 ginger5','tofu100 coconut8 lime15',`
Sweet basil eggplant|eggplant155 pepper130
Ginger peanut|pepper165 eggplant105 ginger8 peanuts10
Coconut curry|eggplant145 pepper115 coconut8 curry2
Hot & sour pepper|pepper175 eggplant105 greenChili3 ginger7
Cilantro rice|brownRice60 pepper120 eggplant110 cilantro12
Peanut satay|eggplant140 pepper130 peanuts14
Golden curry rice|brownRice65 eggplant110 pepper115 turmeric2
Basil pepper|pepper165 eggplant105 cilantro10
Coconut ginger|pepper135 eggplant145 coconut8 ginger6
Chili rice|brownRice55 pepper135 eggplant105 greenChili4`],
 ['TR','Turkish','mint7 lemon16','yogurt120 cucumber100','yogurt120 pomegranate70 mint5',`
Anatolian spinach|spinach110 pepper110 tomato85
Shepherd’s vegetables|tomato135 cucumber110 pepper80
Pomegranate eggplant|eggplant140 tomato115 pomegranate40
Bulgur & herb|bulgur60 spinach115 pepper105 parsley10
Aegean zucchini|zucchini150 tomato125 feta12
Walnut pepper|pepper145 spinach120 walnuts10
Dill cucumber|cucumber105 tomato110 spinach100 dill10
Izmir tomato|tomato155 eggplant130 cumin2
Garden bulgur|bulgur65 zucchini135 tomato110
Smoky aubergine|eggplant145 pepper125 paprika2`],
 ['WA','West African','ginger6 thyme1','spinach95 ginger5 lime15','sweetPotato80 spinach60 peanuts10 ginger5',`
Jollof-style pepper|pepper155 tomato120 paste15
Groundnut greens|spinach125 tomato130 peanuts12
Okra stew|okra145 pepper120 tomato65
Garden eggplant|eggplant145 tomato135 greenChili3
Plantain & spinach|plantain50 spinach115 pepper110
Black-eyed peas|blackEyed80 tomato130 pepper90
Ginger sweet potato|sweetPotato75 spinach105 tomato110
Groundnut pepper|pepper140 okra120 peanuts12
Lime okra|okra135 spinach95 tomato75 lime15
Tomato rice|brownRice60 tomato145 spinach85`]
 ]

 // Rotate the cooking method and protein separately from each produce mix.
 // The last column gives the main protein and complementary ingredients.
 const dishes={
  breakfast:[
   ['chicken breakfast hash','hash','chicken65 peas65 oliveOil4'],
   ['tofu scramble','scramble','tofu95 edamame40 oliveOil3'],
   ['egg & quinoa skillet','skillet','egg50 quinoa50 edamame70 oliveOil3'],
   ['savory oat pancakes','pancake','oats21 water45 yogurt135 oliveOil4'],
   ['sesame chicken bowl','bowl','chicken65 sesame7 brownRice40 oliveOil3'],
   ['spinach breakfast crêpes','crepe','wheatFlour23 water55 spinach45 yogurt115 oliveOil4'],
   ['tofu & pea sauté','wok','tofu90 peas75 oliveOil3'],
   ['pepita breakfast bowl','bowl','quinoa30 pumpkin10 yogurt120 oliveOil3'],
   ['egg & greens skillet','skillet','egg50 spinach50 yogurt95 oliveOil3'],
   ['crisp millet cakes','pancake','jowar21 water50 yogurt130 oliveOil4']
  ],
  lunch:[
   ['chicken & quinoa salad','bowl','chicken75 quinoa65 oliveOil4'],
   ['tofu & sesame skillet','skillet','tofu120 sesame6 peas45 oliveOil3'],
   ['herbed chicken pilaf','pilaf','chicken80 brownRice70 parsley8 oliveOil4'],
   ['bulgur & yogurt bowl','bowl','bulgur80 yogurt160 pumpkin12 oliveOil4'],
   ['lemon salmon plate','tray','salmon85 lemon14 peas65 oliveOil3'],
   ['ginger tofu & rice','wok','tofu120 brownRice45 ginger4 oliveOil3'],
   ['pepita chicken sauté','char','chicken75 pumpkin12 oliveOil4'],
   ['stuffed whole-wheat rolls','crepe','wheatFlour32 water95 tofu80 oliveOil4'],
   ['egg & edamame bowl','bowl','edamame110 egg50 quinoa40 oliveOil3'],
   ['crisp chicken cakes','pancake','chicken70 oats25 water60 oliveOil4']
  ],
  dinner:[
   ['sesame tofu roast','tray','tofu110 edamame55 sesame6 oliveOil3'],
   ['braised chicken & greens','stew','chicken80 spinach55 peas55 oliveOil4'],
   ['lemon quinoa pilaf','pilaf','quinoa65 edamame95 lemon12 pumpkin10 oliveOil4'],
   ['ginger chicken stir-fry','wok','chicken80 ginger6 brownRice55 oliveOil4'],
   ['tofu & bulgur pilaf','pilaf','tofu115 bulgur70 oliveOil4'],
   ['herb chicken roast','tray','chicken80 basil7 greenBeans70 oliveOil4'],
   ['salmon rice skillet','skillet','salmon90 brownRice50 oliveOil3'],
   ['stuffed millet crêpes','crepe','jowar30 water85 chicken70 oliveOil4'],
   ['warm quinoa & yogurt plate','bowl','quinoa60 yogurt155 sesame10 oliveOil4'],
   ['pepita tofu braise','stew','tofu110 pumpkin10 peas55 oliveOil3']
  ],
  soup:[
   ['chicken & quinoa broth','soup','chicken75 quinoa65 oliveOil4'],
   ['silky sesame tofu soup','silky','tofu120 sesame8 peas45 oliveOil3'],
   ['golden chicken chowder','chowder','chicken75 turmeric1 corn40 oliveOil4'],
   ['herbed yogurt velouté','silky','yogurt155 edamame60 dill6 oliveOil4'],
   ['ginger chicken rice soup','soup','chicken75 ginger6 brownRice50 oliveOil4'],
   ['edamame & tofu broth','soup','edamame85 tofu85 oliveOil3'],
   ['chicken & green pea soup','silky','chicken70 peas75 oliveOil4'],
   ['rustic salmon chowder','chowder','salmon90 milkLow65 oliveOil3'],
   ['quinoa & egg broth','soup','egg50 quinoa45 edamame105 oliveOil3'],
   ['pepita chicken bisque','silky','chicken75 pumpkin12 oliveOil4']
  ],
  snack:[
   ['toasted seed yogurt dip','char','yogurt80 pumpkin9'],
   ['crisp tofu bites','char','tofu60 sesame5'],
   ['chicken crunch cups','skillet','chicken35 lettuce30 sunflower7'],
   ['pepita & edamame toss','wok','edamame65 pumpkin8'],
   ['mini egg salad','skillet','egg50 yogurt35 sesame5'],
   ['crispy chicken morsels','char','chicken40 almonds8'],
   ['tofu & peanut crunch','wok','tofu60 peanuts8'],
   ['sesame yogurt boats','char','yogurt85 sesame8 lettuce25'],
   ['crunchy pea smash','hash','peas25 yogurt65 pumpkin6'],
   ['toasted almond chicken','char','chicken40 almonds9 parsley5']
  ]
 }
 // The assembly follows the same order as the snack recipes above.
 const assembly=[
  'Chop a spoonful of the cooked vegetables very finely and mix with the yogurt. Scatter the toasted seeds on top and scoop up the dip with the remaining vegetables.',
  'Roll the warm tofu bites in toasted sesame and serve with the vegetables.',
  'Shred the chicken. Spoon the chicken and vegetables into the lettuce leaves and sprinkle with toasted sunflower seeds.',
  'Toss the edamame and vegetables with freshly toasted pumpkin seeds just before serving.',
  'Dice the firm egg and fold it into the yogurt. Spoon over the vegetables and sprinkle with sesame.',
  'Tear the chicken into bite-size pieces and return to the hot pan until the edges are crisp. Finish with crushed toasted almonds.',
  'Crush the toasted peanuts and press them onto the warm tofu pieces.',
  'Spoon the vegetables into whole lettuce leaves. Top each boat with yogurt and toasted sesame.',
  'Mash the peas with the back of a fork. Swirl in the yogurt, spoon onto the vegetables and finish with toasted pumpkin seeds.',
  'Slice the chicken thinly. Toss with the vegetables and scatter crushed toasted almonds over the top.'
 ]
 const bright=[
  ['Raspberry','raspberry55'],['Kiwi mint','kiwi50 mint4'],['Strawberry','strawberry55'],
  ['Citrus ginger','orange50 ginger4'],['Pineapple','pineapple45 basil4']
 ]
 const orchard=[
  ['Berry cinnamon','raspberry45 cinnamon1'],['Cocoa strawberry','cocoa5 strawberry45'],
  ['Spiced orange','cinnamon1 orange45'],['Kiwi lime','kiwi45 lime10'],
  ['Golden papaya','papaya45 turmeric1']
 ]
 const garden=[
  ['Basil','basil8'],['Lemon parsley','lemon12 parsley10'],['Cucumber mint','cucumber45 mint6'],
  ['Dill','dill7'],['Smoky','paprika2 cumin1']
 ]
 const sweetSecond=['AS','CB','CN','IN','JP','KR','ME','NA','TH','TR','WA']
 const offsets={breakfast:0,lunch:3,dinner:6,soup:1,snack:4}
 const slots={breakfast:'b',lunch:'l',dinner:'d',soup:'s',snack:'x',smoothie:'m'}
 const format=(text,scale)=>text.replace(/\d+/g,n=>Math.max(1,Math.round(Number(n)*scale)))
 // Name the dish first, then its local accompaniments.
 function dishName(dish,produce) {
  const local=/^(Southwestern|Provençal|Tuscan|Sicilian|Greek|Atlas|Valencia|Catalan|Anatolian|Aegean|Izmir) /.test(produce)
   ? produce : produce[0].toLowerCase()+produce.slice(1)
  if (local.includes('greens')) dish=dish.replace('egg & greens','egg').replace('chicken & greens','chicken')
  if (local.includes('rice')) dish=dish.replace('chicken rice soup','chicken soup')
  if (local.includes('bulgur')) dish=dish.replace('tofu & bulgur','tofu')
  if (local.includes('sesame')) dish=dish.replace('sesame ','')
  if (local.includes('ginger')) dish=dish.replace('ginger ','')
  if (local.includes('spinach')) dish=dish.replace('spinach ','')
  if (local.includes('lemon')) dish=dish.replace('lemon ','')
  if (local.includes('almond')) dish=dish.replace('toasted almond chicken','pan-seared chicken')
  return dish[0].toUpperCase()+dish.slice(1)+' with '+local
 }
 function blend(code,first,second,index) {
  const foundation=index<5?first:second
  const flavor=index<5?bright:sweetSecond.includes(code)?orchard:garden
  const [name,fruit]=flavor[index%5]
  const food=foundation.split(' ')[0].replace(/\d+/g,'').replace('sweetPotato','sweet potato')
  return [name+' & '+food+' smoothie',foundation+' '+fruit]
 }
 function drinkSteps(parts,ingredientName) {
  const steps=['Rinse the produce well. Peel and chop as needed. Remove any stems, pits or tough seeds.']
  if (parts.includes('sweetPotato')) steps.push('Weigh the peeled sweet potato, cut into cubes and steam until completely soft, 12–15 minutes. Chill promptly before blending.')
  if (parts.includes('tofu')) steps.push('Use pasteurized tofu suitable for serving cold or cook it according to the package and cool it promptly.')
  const liquids=parts.filter(k=>['water','milkLow','coconut'].includes(k))
  const base=parts.filter(k=>['yogurt','tofu','tahini','peanuts','almonds','sesame'].includes(k))
  if (parts.includes('chia')) steps.push('Stir the chia into the measured '+liquids.map(ingredientName).join(' and ')+'. Add a splash of cold water to loosen and leave to gel for 10 minutes.')
  const liquid=parts.includes('chia')?'the soaked chia and its liquid':liquids.map(ingredientName).join(' and ')
  const seeds=parts.includes('flax')?' and ground flax':''
  steps.push('Blend '+(base.length?base.map(ingredientName).join(', ')+' with ':'')+liquid+seeds+' until creamy.')
  steps.push('Add the remaining ingredients in batches and blend on high until smooth. Thin with cold water as needed and serve immediately.')
  return steps
 }
 for (const [code,style,season,first,second,produce] of kitchens) {
  const mixes=produce.trim().split('\n').map(row=>row.split('|'))
  for (const [slot,marker] of Object.entries(slots)) {
   for (let i=0;i<mixes.length;i++) {
    const id='f'+code+marker+String(i+1).padStart(2,'0')
    const options={targets:['healthy','anemia','insulinResistance']}
    const [label,vegetables]=mixes[i]
    let name,type,parts
    if (slot==='smoothie') {
     ;[name,parts]=blend(code,first,second,i)
     type='blend'
    } else {
     const small=slot==='snack'
     const position=(i+offsets[slot])%dishes[slot].length
     const [suffix,method,core]=dishes[slot][position]
     name=dishName(suffix,label)
     type=method
     const base=slot==='breakfast'?vegetables.replace(/(corn|brownRice|potato|sweetPotato|plantain|bulgur|blackEyed|beet|peas)(\d+)/g,
      (_,food,n)=>food+Math.round(n*.38)):vegetables
     parts=[format(base,small ? .52 : 1),format(season,small ? .5 : 1),core].join(' ')
     if (slot==='soup') parts+=' water250'
     if (small) {
      options.storage={fridgeDays:0,freezeMonths:0,reheat:'Make fresh and serve immediately.',addFresh:''}
      options.assembly=assembly[position]
     }
    }
    const finish=focusPairings[code+marker][i]
    if (finish) parts+=' '+finish
    if (slot==='smoothie') {
     options.steps=drinkSteps
     options.time={prep:15,cook:parts.includes('sweetPotato')?15:0}
     options.storage={fridgeDays:0,freezeMonths:0,reheat:'Blend just before serving.',addFresh:''}
    }
    kitchenBank.add(id,style,slot,style+' · '+name,type,parts,style==='Indian'?'Fusion':'',null,options)
   }
  }
 }
 return {kitchens,drinkSteps,dishName}
})()
