// Original dishes. Each row describes a local combination, with weights
// for one serving. Build explicit ingredient and instruction lists just once.
const kitchenBank = (() => {
 const byFood = Object.fromEntries(Object.entries(pantryFoods).map(([id,k])=>[k,id]))
 Object.assign(byFood,{water:'ing_water',turmeric:'ing_turmeric_powder',chili:'ing_chili_flakes',oregano:'ing_oregano',curry:'ing_curry_powder'})
 const parse = text=>text.trim().split(/\s+/).map(token=>{
  const [,key,g] = token.match(/^([a-zA-Z]+)(\d+)$/)
  if (!byFood[key]) throw Error('Unknown ingredient '+key)
  return [key,+g]
 })
 function portion(key,g) {
  const approx = n=>Math.max(.25,Math.round(n*4)/4)
  if (key==='egg') return g/50+' hard-boiled egg'+(g===50?'':'s')
  if (['water','milkLow','coconut'].includes(key)) return 'about '+g+' ml'
  const tsp={cumin:2,paprika:2,chili:2,garlic:3,ginger:2,turmeric:3,thyme:1,oliveOil:4.5,lemon:5,lime:5,soy:5}
  if (tsp[key]) return 'about '+approx(g/tsp[key])+' tsp'
  return 'about '+(g/28.35).toFixed(1)+' oz'
 }
 const finish = 'chia yogurt mint parsley basil cilantro dill lemon lime feta parmesan cheddar ricotta mozzarella olives cucumber avocado almonds peanuts walnuts pumpkin sunflower sesame flax tahini egg lettuce radishCold'.split(' ')
 const bases='chicken salmon lentils moong toor beans whiteBeans butterBeans chickpeas blackBeans blackEyed edamame rice brownRice buckwheat bulgur quinoa couscous noodles pasta peas corn potato taro drumstick bitterGourd greenBeans'.split(' ')
 const grains='brownRice rice buckwheat bulgur quinoa couscous noodles pasta bajra'.split(' ')
 const aromatics='ginger garlic scallion cumin paprika chili turmeric curry curryLeaf thyme onion mustard oregano greenChili jalapeno'.split(' ')
 const flour='besan jowar ragi wheatFlour oats'.split(' ')
 const names={buckwheat:'buckwheat',chunks:'cooked soya pieces',yogurt:'Greek yogurt',miso:'miso',oats:'finely ground oats',curryLeaf:'curry leaves',bajra:'pearl millet',methi:'fenugreek leaves',jowar:'sorghum flour',ragi:'ragi flour',egg:'hard-boiled egg',tofu:'tofu',mushrooms:'cooked mushrooms',beet:'grated beetroot',chicken:'chicken',salmon:'salmon',soy:'soy sauce',milkLow:'milk',coconut:'coconut milk',tahini:'tahini',moong:'mung beans',drumstick:'tender drumstick pulp',flax:'ground flax',pumpkin:'pumpkin seeds',sesame:'toasted sesame',basil:'basil',mint:'mint',tomato:'tomatoes',squash:'pumpkin',greenChili:'green chili',scallion:'scallions'}
 const name=k=>names[k]||pantryById[byFood[k]].name.toLowerCase().split(' · ')[0]
 function stepsFor(type,keys,custom,options) {
  const {assembly,preparation}=options
  const has=k=>keys.includes(k)
  const list=a=>a.map(name).join(', ')
  const topping=keys.filter(k=>finish.includes(k))
  const starch=keys.filter(k=>grains.includes(k))
  const spices=keys.filter(k=>aromatics.includes(k))
  const batch=keys.filter(k=>bases.includes(k))
  const bread=keys.filter(k=>['pita','bread','tortilla'].includes(k))
  const batter=keys.filter(k=>flour.includes(k))
  const rest=keys.filter(k=>![...batch,...topping,...spices,...bread,...batter,'water','oliveOil','bajra','soy','miso','coconut','milkLow'].includes(k))
  const s=[]
  if (has('chunks')) s.push('Weigh the soya chunks dry. Rehydrate and cook them according to the package directions. Drain, squeeze out excess water and cut into small pieces.')
  if (has('miso')) s.push('Use plain miso without fish stock or bonito.')
  if (keys.some(k=>['feta','cheddar','mozzarella','ricotta'].includes(k))) s.push('Choose pasteurized cheese made with vegetarian rennet.')
  if (has('bajra')) s.push('Soak the weighed pearl millet overnight in the fridge. Drain and simmer in fresh water for 30–40 minutes until tender, then drain.')
  if (has('beet')) s.push('Use cooked beetroot. Weigh once tender, then peel and grate.')
  if (has('suran')) s.push('Wear gloves to peel the yam. Cube and boil in plenty of water until fully tender, at least 25 minutes. Drain and discard the water. Never eat it raw.')
  if (has('lauki')) s.push('Discard the entire bottle gourd if it tastes bitter. Peel and remove the seeds.')
  if (has('drumstick')) s.push('Simmer young drumstick pods until tender. Scrape out the soft pulp and discard the fibrous skins.')
  if (has('mushrooms')) s.push('Slice and dry-sauté the mushrooms until tender, then weigh the cooked portion.')
  if (has('taro')) s.push('Wear gloves to peel taro. Boil until soft throughout and discard the water. Never eat it raw.')
  if (batch.length) s.push('Start with fully cooked '+list(batch)+'. Weigh after cooking.'+(has('chicken')?' Cook chicken to 74 °C.':'')+(has('salmon')?' Cook fish to 63 °C and remove bones.':''))
  if (preparation) s.push(preparation)
  const oil=has('oliveOil')?'olive oil':'a splash of water'
  const isSoup=['soup','silky','chowder'].includes(type)
  const cook=has('plantain')||has('sweetPotato')||has('gavar')||has('squash')?'15–20':has('eggplant')||has('tindora')||has('lauki')||has('turai')||has('ashGourd')?'10–14':'6–9'
  if (assembly && has('tofu')) s.push('Pat the tofu dry and cut into bite-size pieces.')
  if (has('plantain')) s.push('Peel the green plantain and dice finely. Cook until soft all the way through.')
  if (spices.length) s.push('Mince any fresh aromatics. Warm '+list(spices)+' in '+(has('oliveOil')?(batter.length?'half the ':'the '):'')+oil+' in a '+(isSoup?'pot':'pan')+' over medium heat for 2 minutes, stirring.')
  const veg=rest.length?'Chop '+list(rest)+'. ':''
  const toppingNote=has('egg')?' Use fully set eggs. Slice or quarter before serving.':''
  const start=spices.length?'':' in '+(batter.length && has('oliveOil')?'half the ':'')+oil
  const sauces=keys.filter(k=>['miso','soy','coconut'].includes(k)||(k==='milkLow' && isSoup))
  const flavor=sauces.length?' Stir in '+list(sauces)+' and warm gently.':''
  const hot=batch.concat(has('bajra')?['bajra']:[])
  const mix=list(hot)
  const stir=hot.length?' Fold in '+mix+' and heat through.':''
  if (isSoup) {
   const liquid=batter.length?'Whisk '+list(batter)+' with a little of the measured water. Add this mixture and the remaining water to the pot.':'Pour in the measured water.'
   s.push(veg+'Soften the chopped ingredients'+start+' for 3 minutes. '+liquid+' Cover and simmer for '+(batter.length?'10–12':cook)+' minutes, until tender.')
   s.push((type==='silky'?'Purée the vegetables in the pot with a stick blender.':type==='chowder'?'Mash half the vegetables against the side of the pot to thicken the broth.':'Keep the broth chunky.')+stir+flavor)
  } else if (batter.length) {
   s.push('Whisk '+list(batter)+' with the measured water until smooth. Rest for 10 minutes. '+veg+'Cook the chopped filling'+start+' for '+cook+' minutes until tender.'+stir+flavor+' Set aside.')
   const pan=has('oliveOil')?'Brush a hot nonstick pan with the remaining oil. ':'Heat a clean nonstick pan over medium heat. '
   s.push(pan+(type==='pancake'?'Finely dice a spoonful of the filling and fold it into the batter. Cook small rounds for 3–4 minutes per side until set throughout. Spoon the rest on top.':'Spread a ladle of batter thinly and cook until crisp, about 3 minutes. Flip and cook through. Repeat, then roll up with a little filling. Serve the rest alongside.'))
  } else if (type==='parcel') {
   s.push(veg+'Toss with the seasoned oil. Fold into a loose parcel of baking parchment, crimping the edges shut. Bake on a tray at 200 °C for 20–25 minutes until tender.')
   s.push('Open the parcel away from your face to release steam. Tip the contents and juices into a pan.'+stir+flavor)
  } else if (type==='tray') {
   const coat=has('oliveOil')?'Toss with the '+(spices.length?'seasoned ':'')+'oil':'Spread on a lined baking tray and brush with the warmed aromatics'
   s.push(veg+coat+' and roast at 210 °C for 20–25 minutes, turning halfway, until tender. Add delicate leaves during the last 2 minutes.'+stir+flavor)
  } else {
   const method={hash:'Brown in a wide pan, turning only twice',wok:'Stir-fry in small batches',stew:'Cover with a splash of water and braise',char:'Sear in a single layer',pilaf:'Sauté over medium heat',scramble:'Crumble the tofu and sauté',skillet:'Cook in a covered skillet',bowl:'Sauté over medium heat',porridge:'Soften over medium heat'}[type]||'Sauté'
   s.push(veg+method+start+' for '+cook+' minutes until tender. Add leafy greens in the final 2 minutes.')
   if (type==='porridge') s.push('Add '+mix+' and the measured water. Simmer for 10 minutes, mashing occasionally for a soft porridge.'+flavor)
   else if (type==='pilaf' && starch.length) s.push('Fold in '+mix+'. Press into a thin layer and cook for 4 minutes to crisp the bottom.'+flavor)
   else if (type==='bowl' && starch.length) s.push('Spoon warm '+list(starch)+' into a bowl. Arrange the vegetables on top.'+ (hot.some(k=>!starch.includes(k))?' Heat and add '+list(hot.filter(k=>!starch.includes(k)))+'.':'')+flavor)
   else if (stir || flavor) s.push((stir+flavor).trim())
  }
  if (!isSoup && has('milkLow')) s.push('Serve with the measured portion of pasteurized milk alongside.')
  if (bread.length) s.push((assembly?'Toast the ':'Warm the ')+list(bread)+(isSoup?' until crisp and serve alongside.':assembly?' until crisp.':custom?' and keep covered until serving.':' and spoon the hot mixture on top.'))
  if (assembly) {
   const crunch=keys.some(k=>['almonds','peanuts','walnuts','pumpkin','sunflower','sesame'].includes(k))
   const toast=crunch?'Toast the nuts or seeds in a dry pan over medium heat for 1–2 minutes. Set aside. ':''
   s.unshift(toast+'Keep fresh toppings separate.'+(has('egg')?' Use a fully set egg.':'')+(has('yogurt')?' Use pasteurized yogurt.':''))
   s.push(assembly)
   const extra=topping.filter(k=>!['egg','yogurt','lettuce'].includes(k) && !assembly.includes(k))
   if (extra.length) s.push('Finish with '+list(extra)+'.')
  } else if (topping.length) s.push('Finish with '+list(topping)+'.'+toppingNote+(has('yogurt')?' Use plain pasteurized yogurt off the heat.':''))
  if (custom) {
   if (/^(Use|Choose|Roast|Grate|For a smoky|Mix|Chop|Drizzle|Loosen|Grind)/.test(custom)) s.unshift(custom)
   else s.push(custom)
  }
  return s
 }
 function add(id,style,slot,title,type,text,twist,custom,options={}) {
  const amounts={}
  for (const [k,g] of parse(text)) amounts[k]=(amounts[k]||0)+g
  const keys=Object.keys(amounts)
  const ingredients=keys.map(key=>({id:byFood[key],g:amounts[key],state:recordStates[key]||'raw',measure:portion(key,amounts[key])}))
  const soup=slot==='soup'
  const steps=options.steps ? options.steps(keys,name) : stepsFor(type,keys,custom,options)
  if (options.edition==='prenatal') {
   if (slot!=='smoothie') steps.unshift('Wash the produce well under running water.')
   else if (keys.includes('milkLow') || keys.includes('yogurt')) steps.unshift('Use pasteurized dairy.')
  }
  const cook=(keys.includes('chunks')?10:0)+(custom?.startsWith('Roast')?20:0)+(keys.includes('bajra')?40:0)+(keys.includes('suran')?30:0)+(type==='tray'||type==='parcel'||keys.some(k=>flour.includes(k))?28:soup||keys.some(k=>['sweetPotato','plantain','squash','gavar'].includes(k))?24:16)
  healthRecipes.push({id,title,style,slot,bank:true,edition:options.edition,twist,meal:['breakfast','smoothie','snack'].includes(slot)?slot:'main',ingredients,steps,
   time:options.time||{prep:12,cook},targets:options.targets||[],inspiration:'Original kitchen collection',storage:options.storage||{
   fridgeDays:keys.some(k=>['rice','brownRice'].includes(k))?1:2,freezeMonths:0,
   reheat:'Cool promptly in shallow portions. Refrigerate rice within an hour. Reheat once to 74 °C throughout.',
   addFresh:keys.filter(k=>finish.includes(k)).map(name).join(', ')}})
 }
 return {add}
})()
