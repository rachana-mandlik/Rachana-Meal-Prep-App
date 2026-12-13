// Each recipe has its own ingredients, method, active minutes and photo tile.
const eggToast=['Avocado, chickpea & egg toast','bread60 egg50 chickpeas75 avocado45 yogurt160 pepper70 lemon10 parsley6',10,18,
 'Toast sourdough. Roughly mash the chickpeas and avocado with lemon juice and half the parsley.',
 'Spread on toast and layer sliced hard-boiled egg on top. Stir remaining parsley into yogurt and serve alongside with pepper strips.']
const bananaBowl=['Banana & peanut buckwheat porridge','buckwheat95 banana45 peanuts25 yogurt255 flax9 kiwi85',10,19,
 'Mash half the banana. Simmer it with cooked buckwheat and 70 ml water for 4 minutes, stirring until thick.',
 'Cool slightly and swirl in yogurt and flax. Add sliced kiwi, remaining banana and crushed peanuts.']
const waffles=['Savory zucchini waffles','besan65 zucchini110 yogurt190 mint6 pepper80 flax10 pumpkin12',20,20,
 'Grate and squeeze zucchini. Mix with besan, flax and 80 ml water to form a thick batter. Add a little water if needed.',
 'Cook two waffles in a preheated nonstick waffle maker until golden and cooked through, about 5–7 minutes each. Blend mint with yogurt. Serve with raw pepper strips and pumpkin seeds.']
const vegetarianMains=[
 ['Kidney bean & soya chili','beans65 chunks30 yogurt85 tomato150 paste20 onion35 garlic5 jalapeno6 avocado60 pepper75 pumpkin15',15,21,
 'Pulse prepared soya to a rough mince. Soften onion, garlic and jalapeño in a splash of water. Stir in tomato paste and diced tomato.',
 'Add soya, beans and 120 ml water. Simmer for 12 minutes, crushing a few beans to thicken. Spoon on yogurt, avocado slices and pumpkin seeds. Serve with raw pepper strips.'],
 ['Lentil & quinoa stuffed peppers','pepper180 lentils105 quinoa90 yogurt180 pumpkin18 parsley10 garlic3 lemon15',15,22,
 'Halve and deseed a large pepper. Mix cooked lentils, quinoa, chopped parsley and crushed garlic. Pack into both halves.',
 'Cover and bake in a dish with 2 tbsp water at 190°C for 25–30 minutes until tender. Serve with lemon yogurt and pumpkin seeds.'],
 ['Palak soya with peas & dalia','spinach115 chunks30 peas55 bulgur90 ginger6 garlic5 yogurt105 walnuts20 pepper70',20,23,
 'Wilt spinach in a covered pot. Blend with ginger, garlic and 80 ml water until smooth.',
 'Simmer prepared soya and peas in the spinach purée for 8 minutes. Remove from heat and stir in yogurt. Serve with warm dalia, chopped walnuts and raw pepper strips.'],
 ['Carrot chickpea patties & dill raita','chickpeas90 carrot60 oats18 flax8 yogurt215 cucumber100 dill6 pepper65 lemon15 pumpkin12',20,24,
 'Pulse chickpeas, grated carrot, oats and flax with 2 tbsp water. Rest 10 minutes. Shape into three flat patties.',
 'Air-fry at 190°C for 14–18 minutes, turning halfway, until firm and browned. Mix chopped cucumber, dill, yogurt and lemon. Serve with patties, pumpkin seeds and pepper strips.'],
 ['Mushroom barley soup with soya','mushrooms150 barley80 chunks35 onion35 garlic5 parsley10 pepper75 walnuts22 yogurt100',15,25,
 'Soften chopped onion and garlic with a splash of water. Add mushrooms and mash a few to deepen the broth.',
 'Add barley, prepared soya and 300 ml water. Simmer 12 minutes. Stir in parsley, then spoon yogurt and crushed walnuts over each bowl. Serve with raw pepper strips.'],
 ['Spinach mushroom besan rolls','besan70 mushrooms125 spinach80 yogurt170 garlic4 pepper75 flax10 sesame10',20,26,
 'Whisk besan and flax with 150 ml water. Cook two thin crepes in a nonstick pan over medium heat for about 3 minutes per side until cooked through.',
 'Wilt spinach with mushrooms and minced garlic until excess liquid evaporates. Fill and roll the crepes. Serve with yogurt, sesame seeds and raw pepper strips.'],
 ['Butter bean & basil ragout','butterBeans95 tomato160 paste20 chunks30 yogurt95 basil10 garlic5 onion35 pepper75 walnuts18',15,27,
 'Chop prepared soya finely. Soften onion and garlic in a splash of water. Stir in chopped tomato, tomato paste and soya.',
 'Add beans and 100 ml water. Simmer 12 minutes, mashing some beans for a creamy sauce. Serve with a swirl of yogurt, torn basil and chopped walnuts. Serve with raw pepper strips.']
]
const overnight=["Kiwi & walnut overnight oats", "oats40 yogurt260 kiwi100 walnuts18 flax10", 5, 0, "Mix the oats, flax and yogurt with 60 ml water per person. Chill overnight. Add sliced kiwi and walnuts at breakfast."]
const chilla=["Spinach chilla with mint dip", "besan65 spinach55 pepper80 mint6 yogurt180 pumpkin12 flax8", 20, 1, "Whisk besan and flax with 130 ml water per person. Fold in chopped spinach. Cook as three thin chillas per person in a nonstick pan over medium heat, about 3 minutes per side until cooked through. Blend yogurt and mint for dipping. Serve with raw pepper strips and pumpkin seeds."]
const crunch=["Apple, kiwi & pumpkin crunch", "yogurt250 apple65 kiwi80 oats30 pumpkin18 walnuts12 flax8", 5, 2, "Toast oats and pumpkin seeds in a dry skillet until fragrant. Cool. Layer yogurt with chopped fruit, flax, walnuts and the toasted mixture just before eating."]
const wifeMains=[
 ["Lemon chicken & lentil quinoa", "quinoa100 lentils60 zucchini100 garlic4 lemon18 pepper80 parsley10 pumpkin15 chicken85", 15, 3, "Soften diced zucchini and minced garlic in a splash of water. Fold in the quinoa and lentils. Toss with lemon and chopped parsley.", "Slice the cooked chicken and toss through the grains with pumpkin seeds. Serve with raw pepper strips."],
 ["Ginger prawns with chickpea barley", "barley65 chickpeas55 carrot55 ginger6 spinach45 pepper75 sesame15 prawns115", 15, 5, "Steam sliced carrots until tender. Stir grated ginger through the hot barley and chickpeas with a splash of water. Fold in carrots and spinach.", "Fold in cooked prawns and sprinkle with sesame seeds. Serve with raw pepper strips."],
 ["Sardines in tomato & dill lentils", "lentils75 barley65 tomato110 paste15 garlic4 dill6 pepper65 avocado55 sardines105", 15, 7, "Simmer diced tomato, paste and garlic with 80 ml water per serving for 5 minutes. Stir in lentils and barley. Finish with dill.", "Gently fold in drained sardines and add avocado slices. Serve with raw pepper strips."],
 ["Sesame chicken & mushroom dalia", "bulgur90 mushrooms110 peas55 ginger5 sesame16 pepper70 lemon15 chicken85", 15, 9, "Warm sliced mushrooms and grated ginger in a covered skillet with 2 tbsp water. Stir in peas and bulgur. Squeeze lemon over the mixture.", "Stir in sliced cooked chicken and sesame seeds. Serve with raw pepper strips."],
 ["Basil tuna & butter bean quinoa", "quinoa95 butterBeans65 zucchini90 tomato95 basil8 pepper70 pumpkin12 tuna125 avocado45", 15, 11, "Simmer diced tomato and zucchini in a covered pan until just tender. Fold in butter beans and quinoa. Tear basil over the top.", "Flake drained tuna into the warm quinoa and add avocado and pumpkin seeds. Serve with raw pepper strips."],
 ["Chicken, red bean & avocado bowl", "beans80 bulgur80 corn30 onion25 jalapeno5 pepper75 avocado55 lemon15 chicken85", 15, 13, "Soften chopped onion and jalape\u00f1o with 2 tbsp water. Stir in kidney beans, corn and bulgur. Add lemon juice just before serving.", "Fold in diced cooked chicken. Add avocado just before serving. Serve with raw pepper strips."],
 ["Garlic prawns & asparagus quinoa", "quinoa110 asparagus110 peas45 garlic5 spinach45 lemon15 pepper65 walnuts15 prawns110", 15, 15, "Steam the asparagus until tender. Soften minced garlic in a splash of water. Add spinach, quinoa, peas and asparagus. Finish with lemon.", "Fold in cooked prawns and chopped walnuts. Serve with raw pepper strips."],
]
// Each main appears twice in its prep window.
const week = [
 ['Monday',0,3,4],['Tuesday',1,5,3],['Wednesday',2,4,5],
 ['Thursday',1,6,7],['Friday',0,8,9],['Saturday',2,7,8],['Sunday',1,9,6]
]
function grams(line){
 return Object.fromEntries(line.trim().split(/\s+/).filter(Boolean).map(token=>{
  const [,key,n]=token.match(/^([a-zA-Z]+)(\d+)$/)
  return [key,Number(n)]
 }))
}
const household=['Wife','Husband']
const menus=[[overnight,eggToast,crunch,...wifeMains],[chilla,bananaBowl,waffles,...vegetarianMains]]
const portions=menus[0].map((_,i)=>menus.map((menu,j)=>{
 const [title,line,time,tile,...method]=menu[i]
 const items=grams(line)
 if(items.chunks)method.unshift('Weigh soya chunks dry, cook according to the packet and drain.')
 return {id:100+i*2+j,title,person:household[j],items,method,time,tile,values:calculate(items),
 type:i<3?2:3,diet:j||i===0||i===2?1:2}
}))
function mealPhoto({tile,title}){
 const sheet=Math.floor(tile/9)
 const file=tile>=18?'new-menu':['540e425e','98dbb9ac'][sheet]
 const x=(tile%3)*101+0.5
 const y=Math.floor((tile>=18?tile-18:tile%9)/3)*101+0.5
 return `<span class="meal-photo"><img src="photos/${file}.jpg" style="left:-${x}%;top:-${y}%" alt="${title}"></span>`
}
