const nutrients=['Protein','Folate','Vitamin B12','Iron','Vitamin C','Fiber','Energy','Carbs','Sat. fat','Magnesium','Vitamin B6']
const units=['g','µg','µg','mg','mg','g','kcal','g','g','mg','mg']
const types=['Salads','Smoothies','Breakfast','Lunch / Dinner']
const diets=['All recipes','Vegetarian','Non-vegetarian']
const names={
 almondButter:'unsweetened almond butter',peanutButter:'unsweetened peanut butter',coconutWater:'coconut water',
 barley:'cooked pearl barley',chunks:'dry soya chunks',
 lemon:'lemon juice',pepper:'red bell pepper',egg:'hard-boiled egg (50 g each)',chicken:'cooked chicken breast',
 tuna:'canned tuna in water, drained',prawns:'cooked peeled prawns (shrimp)',sardines:'canned sardines, drained',
 oats:'rolled oats',milk:'2% milk',yogurt:'plain nonfat Greek yogurt',bread:'sourdough bread',
 beet:'cooked beetroot',beans:'cooked red kidney beans',butterBeans:'cooked white butter beans',
 greenBeans:'cooked French beans',bulgur:'cooked bulgur (dalia)',potato:'boiled potato',besan:'gram flour',
 pumpkin:'pumpkin seeds',sunflower:'sunflower seeds',sesame:'sesame seeds',flax:'ground flax seeds',
 peanuts:'roasted peanuts',coconut:'coconut milk',paste:'tomato paste',soy:'soy sauce'
}
for(const k of ['quinoa','lentils','chickpeas','asparagus','peas','corn','mushrooms','buckwheat','couscous'])names[k]='cooked '+k
function calculate(items){return nutrients.map((_,j)=>+Object.entries(items).reduce((sum,[k,g])=>sum+foods[k][j+1]*g/100,0).toFixed([1,0,2,2,1,1,0,1,1,0,2][j]))}
const recipes=menu.flatMap((block,type)=>block.split('\n').map((line,i)=>{
 const [title,list]=line.split('|')
 const items=Object.fromEntries(list.split(' ').map(str=>{
 const [,key,g]=str.match(/^([a-zA-Z]+)(\d+)$/)
 return [key,+g]
 }))
 const diet=['chicken','prawns','tuna','sardines'].some(k=>items[k])?2:1
 const values=calculate(items)
 const time=[10,5,items.besan?20:items.bread?10:items.apple||items.banana||items.kiwi?5:15,15][type]
 const search=[title,types[type],...Object.keys(items).map(k=>names[k]||k)].join(' ').toLowerCase()
 return {id:type*25+i,title,items,diet,type,values,time,search}
}))
function steps({items:m,type,title}){
 const group=keys=>keys.split(' ').filter(k=>m[k]).map(k=>names[k]||k).join(', ')
 const nuts=group('walnuts pumpkin flax peanuts sesame sunflower')
 const herbs=group('basil mint parsley dill')
 const egg=m.egg?' Top with sliced hard-boiled egg.':''
 if(type===1)return [
  'Chop the produce, removing any cores and tough peels.'+(m.beet?' Use cooked, chilled beetroot.':'')+(nuts?' Grind the '+nuts+' finely.':''),
  'Put '+(m.milk?'the milk':m.coconutWater?'the coconut water':'80 ml cold water')+' and yogurt in the blender. Add the remaining ingredients and blend until smooth.',
  'Thin with water to taste. For meal prep, portion the produce separately and blend just before serving.'
 ]
 if(type===0){
  const sauce=group('yogurt lemon soy ginger garlic mint parsley dill basil')
  return ['Dice the vegetables and any fruit. Finely chop herbs and grate any garlic or ginger.'+(m.chicken?' Slice the chicken.':m.sardines||m.tuna?' Flake the fish.':''),
   sauce.includes(',')?'For the dressing, combine '+sauce+'. Thin with water if needed.':'Set aside the '+sauce+' for dressing.',
   'Combine the salad ingredients, reserving any eggs, nuts and seeds for topping. Toss with the dressing before serving.'+egg+(nuts?' Finish with '+nuts+'.':'')]
 }
 if(m.besan)return [
  'Whisk gram flour with 90 ml water until smooth. Grate or finely chop the vegetables. Reserve yogurt'+(herbs?' and '+herbs:'')+' for dipping.',
  'Stir the remaining ingredients into the batter. Divide between two thin pancakes in a nonstick skillet over medium heat.',
  'Cook for about 3 minutes per side until golden and cooked through. Serve with the yogurt dip.'
 ]
 if(type===2&&m.bread)return [
  'Toast the sourdough. Slice any vegetables for topping.',
  m.peas?'Mash peas with avocado, mint and lemon.':m.chickpeas?'Mash chickpeas with yogurt, dill and lemon.':m.butterBeans?'Mash butter beans with lemon and chopped parsley.':m.chicken?'Mix yogurt with chopped basil and slice the chicken.':'Flake the fish and mix with '+(m.tuna?'yogurt and dill.':'mashed avocado and lemon.'),
  'Spread the mixture on toast and layer on the remaining toppings.'+egg+' Assemble just before eating.'
 ]
 if(type===2&&(m.apple||m.banana||m.kiwi))return [
  'Combine '+group('oats quinoa buckwheat')+' with '+group('yogurt milk coconut')+'.'+(m.oats&&!m.milk?' Stir in 60 ml water.':''),
  m.oats&&!title.includes('Parfait')?'Cover and refrigerate overnight.':'Spoon into a serving jar.',
  'Chop the fruit and layer on top. Finish with '+nuts+'.'
 ]
 const aromatics=group('onion ginger garlic jalapeno')
 const veg=group('carrot pepper zucchini tomato mushrooms greenBeans potato beet asparagus corn')
 const main=group('chicken prawns tuna sardines chickpeas beans lentils butterBeans quinoa couscous buckwheat bulgur peas spinach')
 const sauce=group('paste coconut soy')
 const finish=group('lemon yogurt basil parsley dill mint avocado walnuts pumpkin sunflower sesame peanuts')
 const stew=title.includes('Stew')||title.includes('Pot')&&!m.potato||title.includes('Chili')
 return [
  'Dice the vegetables and mince any aromatics.'+(m.chicken?' Slice the chicken.':m.sardines||m.tuna?' Flake the fish.':'')+(aromatics?' Soften '+aromatics+' with a splash of water in a nonstick pan for 2 minutes.':''),
  'Cook '+veg+' over medium heat with 2 tbsp water until tender, about 5 minutes.'+(sauce?' Stir in '+sauce+'.':''),
  'Add '+main+(stew?' and 150 ml water. Simmer for 8 minutes.':'. Stir until hot throughout, adding a splash of water if dry.')+(finish?' Remove from heat and finish with '+finish+'.':'')+egg+(m.bread?' Serve with toasted sourdough.':'')
 ]
}
