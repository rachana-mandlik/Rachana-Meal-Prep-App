// Each kitchen pairs ten local vegetable preparations with distinct mains,
// breakfasts and soups. Weights are edible grams. Row order is part of the id.
;(() => {
 const kitchens = [
 ['US','American','potato','whiteBeans','sunflower','cheddar3',`
Sweet corn & pepper|corn75 pepper180 paprika2
Garden tomato & celery|tomato160 celery75 onion30
Garlic mushrooms|mushrooms125 pepper100 garlic5
Carrot & apple|carrot135 apple85 thyme2
Cajun pepper|pepper120 celery65 onion45 chili1 paprika2
Mushroom & sweet corn|mushrooms145 corn85 onion60
Thyme carrots|carrot110 tomato120 thyme3
Smoky tomato|tomato145 pepper95 paprika2
Apple & onion|apple90 onion70 carrot70 mustard4
Green market celery|celery100 carrot85 tomato65 garlic4`],
 ['AS','Asian','brownRice','edamame','sesame','soy4',`
Ginger bok choy|bok160 carrot70 ginger8
Lime broccoli|broccoli145 pepper90 lime15
Scallion mushrooms|mushrooms140 cabbage90 scallion15
Sesame cabbage|cabbage145 carrot85 sesame5 ginger6
Garlic pepper|pepper145 bok80 garlic6 chili1
Ginger carrots|carrot120 broccoli95 ginger7 lime12
Chili-lime mushrooms|mushrooms115 pepper115 lime14 chili2
Scallion greens|bok160 broccoli90 scallion18
Rainbow slaw|cabbage115 pepper95 carrot55 lime15
Broccoli & mushroom|broccoli145 mushrooms95 garlic5`],
 ['CB','Caribbean','brownRice','blackBeans','pumpkin','lime15',`
Thyme & plantain|plantain65 tomato145 scallion20 thyme2
Island pepper|pepper165 tomato95 greenChili3 ginger7
Ginger sweet potato|sweetPotato85 pepper120 onion40 ginger8
Coconut okra|okra155 tomato100 coconut25
Mango & chili|mango90 pepper135 scallion20 greenChili3
Scallion tomato|tomato170 onion45 scallion18 thyme2
Pepper & okra|okra130 pepper105 garlic5 cumin1
Plantain & ginger|plantain70 pepper150 ginger7 cilantro8
Sweet potato & thyme|sweetPotato80 tomato150 garlic5 thyme3
Mango & tomato|mango75 tomato155 onion35 cilantro9`],
 ['CN','Chinese','brownRice','edamame','sesame','soy4',`
Ginger scallion|bok145 mushrooms105 scallion18 ginger8
Garlic broccoli|broccoli165 carrot80 garlic6
Red chili cabbage|cabbage150 pepper85 chili2 garlic5
Bok choy & mushroom|bok155 mushrooms115 garlic4
Five-color vegetables|broccoli115 cabbage80 carrot65 pepper45 scallion8
Ginger pepper|pepper55 mushrooms175 ginger8 scallion12
Carrot & cabbage|carrot135 cabbage120 garlic5 scallion15
Sesame greens|bok145 broccoli85 sesame6 ginger5
Scallion broccoli|broccoli135 mushrooms105 scallion20
Chili garlic carrots|carrot135 bok105 chili1 garlic6`],
 ['EU','European','potato','whiteBeans','walnuts','parsley8',`
Cumin cabbage|cabbage170 carrot80 cumin2
Spring pea & carrot|peas105 carrot130 onion60
Woodland mushrooms|mushrooms165 celery100 thyme2
Sweet onion & apple|onion75 apple95 cabbage90
Bell pepper & pea|pepper145 peas85 garlic4
Tomato & dill|tomato185 cabbage90 dill9
Rustic root vegetables|carrot130 celery105 onion35
Paprika mushrooms|mushrooms145 tomato100 paprika2
Cider-style cabbage|cabbage145 apple85 mustard6
Garden vegetable|tomato120 pepper90 peas45 oregano2`],
 ['FR','French','potato','lentils','walnuts','mustard6',`
Provençal tomato|tomato170 onion65 garlic4 thyme2
Haricots verts|greenBeans150 carrot85 garlic4
Paris mushrooms|mushrooms140 onion65 celery40
Thyme mirepoix|carrot115 celery85 onion50 thyme2
Garlic green beans|greenBeans145 tomato110 garlic6
Persillade mushrooms|mushrooms150 carrot85 parsley12 garlic5
Braised celery|celery110 tomato115 onion40 thyme2
Lyon-style onions|onion95 mushrooms115 garlic4 parsley9
Carrot & thyme|carrot145 tomato95 thyme3
Country green beans|greenBeans120 mushrooms115 onion40`],
 ['IT','Italian','pasta','whiteBeans','almonds','parmesan3',`
Pomodoro & basil|tomato180 onion55 basil10
Tuscan spinach|spinach120 tomato130 garlic5
Sicilian eggplant|eggplant155 pepper90 oregano2
Lemon zucchini|zucchini170 mushrooms80 lemon15
Garlic funghi|mushrooms160 spinach95 garlic6
Puttanesca-style tomato|tomato175 pepper55 olives18 chili1
Spring zucchini|zucchini150 spinach85 basil12
Peperonata|pepper145 tomato95 onion40
Eggplant alla norma style|eggplant150 tomato120 basil8
Chili & garlic greens|spinach145 zucchini110 garlic6 chili1`],
 ['JP','Japanese','brownRice','edamame','sesame','miso5',`
Ginger daikon|radish155 carrot45 cabbage95 ginger7
Mushroom & scallion|mushrooms145 cabbage85 scallion18 soy4
Sweet potato & ginger|sweetPotato85 cabbage145 ginger7
Sesame cucumber|cucumber100 mushrooms145 sesame5
Scallion cabbage|cabbage160 radish85 scallion16
Garlic mushrooms|mushrooms150 sweetPotato75 garlic4
Ginger cabbage|cabbage155 carrot80 ginger6 soy5
Daikon & mushroom|radish135 mushrooms105 scallion14
Scallion sweet potato|sweetPotato90 radish145 scallion18
Ginger cucumber|cucumber85 cabbage145 ginger7 scallion15`],
 ['KR','Korean','brownRice','edamame','sesame','soy4',`
Sesame spinach|spinach140 carrot90 sesame5 garlic4
Ginger zucchini|zucchini150 mushrooms95 ginger8
Chili cabbage|cabbage165 carrot85 chili2 scallion15
Scallion mushrooms|mushrooms135 spinach100 scallion16
Garlic squash|zucchini140 carrot95 garlic6 chili1
Spinach & ginger|spinach120 cabbage105 ginger7 scallion14
Chili mushrooms|mushrooms155 carrot85 garlic4 chili2
Sesame zucchini|zucchini135 cabbage115 sesame5
Garlic scallion greens|spinach125 zucchini105 scallion15 garlic4
Warm cabbage & mushroom|cabbage120 mushrooms105 ginger6 garlic4`],
 ['MD','Mediterranean','pita','chickpeas','almonds','lemon16',`
Oregano eggplant|eggplant145 tomato100 oregano2
Mint zucchini|zucchini160 pepper85 mint10
Dill spinach|spinach130 onion55 tomato70 dill10
Olive & tomato|tomato165 pepper75 olives25
Garlic garden greens|spinach125 zucchini115 garlic6
Parsley cucumber|cucumber90 tomato160 parsley14
Smoky pepper|pepper135 eggplant115 paprika2
Basil tomato|tomato170 zucchini85 basil9
Mint & spinach|spinach135 cucumber80 onion35 mint8
Olive grove zucchini|zucchini150 eggplant85 olives20 oregano1`],
 ['MX','Mexican','brownRice','blackBeans','pumpkin','lime16',`
Jalapeño corn|corn85 pepper145 jalapeno10
Ranchero tomato|tomato165 onion65 greenChili5 cumin2
Cilantro squash|zucchini155 corn70 cilantro12
Chipotle-style pepper|pepper155 tomato100 paprika2 chili1
Sweet potato & chili|sweetPotato85 zucchini140 greenChili4
Avocado salsa|avocado55 tomato150 onion45 cilantro9
Street corn|corn75 tomato130 onion35 jalapeno8
Garlic calabacitas|zucchini150 pepper85 garlic6
Radish & chili|radish105 tomato135 jalapeno10 cilantro9
Adobo sweet potato|sweetPotato85 pepper115 onion40 garlic5 paprika2`],
 ['ME','Middle Eastern','bulgur','lentils','walnuts','lemon15',`
Minted eggplant|eggplant150 tomato105 mint9
Parsley & cucumber|tomato145 cucumber95 parsley15 mint5
Lemony zucchini|zucchini155 pepper80 parsley10
Tahini greens|spinach55 onion65 tomato145 tahini12
Spiced tomato|tomato170 onion65 cumin2 chili1
Garlic eggplant|eggplant160 pepper80 garlic6 parsley8
Date & pepper|pepper145 onion75 dates20 cumin2
Mint zucchini|zucchini150 tomato100 mint12 garlic4
Sesame eggplant|eggplant130 zucchini95 tahini14
Cucumber & dill|cucumber95 tomato140 dill10 garlic5`],
 ['NA','North African','couscous','chickpeas','almonds','lemon15',`
Chermoula carrot|carrot145 tomato95 cilantro10 garlic4 cumin2
Harissa-style pepper|pepper150 zucchini95 chili2 paprika2
Date & eggplant|eggplant145 onion65 dates22
Sweet potato & cilantro|sweetPotato85 tomato145 cilantro12
Apricot carrot|carrot120 onion65 apricot65 cinnamon1
Garlic olive|tomato145 zucchini100 olives20 garlic4
Spiced eggplant|eggplant135 pepper110 cumin2 chili1
Atlas zucchini|zucchini155 carrot85 parsley10 cumin2
Golden sweet potato|sweetPotato85 pepper135 turmeric2 garlic5
Tomato & paprika|tomato145 onion60 carrot60 paprika2`],
 ['ES','Spanish','brownRice','chickpeas','almonds','parsley10',`
Smoky sofrito|tomato140 onion65 pepper55 paprika2
Garlic green bean|greenBeans155 pepper95 garlic6
Pisto vegetables|zucchini90 eggplant90 tomato105 garlic4
Lemon & pepper|pepper155 zucchini90 lemon16
Paprika potato|potato85 tomato135 onion40 paprika2
Olive & eggplant|eggplant155 tomato80 olives25
Tomate al ajillo|tomato160 greenBeans85 garlic6 chili1
Garlic zucchini|zucchini155 onion65 garlic5 paprika2
Potato & pepper|potato85 pepper140 onion40
Andalusian vegetables|eggplant125 pepper100 onion45 olives18`],
 ['TH','Thai','brownRice','edamame','peanuts','lime16',`
Basil eggplant|eggplant160 pepper85 basil10 greenChili4
Cilantro ginger pepper|pepper160 carrot75 ginger9 cilantro8
Coconut curry|eggplant155 pepper85 coconut10 curry2
Chili & basil|pepper175 eggplant65 garlic5 greenChili5 basil12
Garlic greens|bok45 pepper155 eggplant105 garlic5 ginger6
Peanut eggplant|eggplant190 carrot40 pepper65 peanuts10 cilantro12
Coconut ginger|pepper175 eggplant100 mushrooms35 coconut12 ginger8
Sweet basil mushrooms|mushrooms80 eggplant155 garlic6 basil12
Hot & sour vegetables|pepper190 tomato60 eggplant85 ginger7 greenChili5
Scallion eggplant|eggplant160 pepper85 scallion18 cilantro9`],
 ['TR','Turkish','bulgur','lentils','walnuts','mint8',`
Anatolian pepper|pepper145 tomato95 onion45 chili1
Garlic spinach|spinach160 tomato85 garlic5
Lemony onion|onion90 zucchini145 parsley14 lemon14
Pomegranate eggplant|eggplant155 tomato85 pomegranate35
Dill zucchini|zucchini155 pepper85 dill12
Izmir tomato|tomato155 eggplant105 garlic5 cumin2
Cucumber & herbs|cucumber85 tomato155 parsley12 garlic4
Spinach & lemon|spinach135 onion55 pepper65 lemon15
Charred pepper|pepper130 eggplant115 paprika2
Parsley zucchini|zucchini155 spinach90 parsley14 garlic4`],
 ['WA','West African','brownRice','blackEyed','peanuts','lime14',`
Jollof-style tomato|tomato155 pepper85 paste18 onion40
Ginger plantain|plantain75 spinach140 ginger8
Okra & tomato|okra145 tomato105 onion35
Groundnut greens|spinach150 tomato85 peanuts12 ginger5
Pepper cabbage|cabbage135 pepper105 greenChili4
Ginger sweet potato & spinach|sweetPotato85 spinach135 ginger7 garlic5
Garden eggplant|eggplant160 tomato95 onion45 greenChili3
Okra & pepper|okra130 pepper110 garlic6
Chili plantain|plantain80 tomato125 onion45 greenChili4
Thyme & ginger cabbage|cabbage135 tomato115 ginger8 thyme2`]
 ]

 // Finishing techniques use only the ingredients already counted above.
 const finish={
  US:'Grate the cheddar finely over the hot vegetables so the small amount melts evenly.',
  AS:'Toast the sesame seeds in a dry pan and crush them lightly just before serving.',
  CB:'Grate a little zest from the washed lime over the dish before squeezing in the juice.',
  CN:'Drizzle soy sauce around the hot edge of the pan, then stir it through the vegetables.',
  EU:'Chop the parsley stems finely for cooking. Keep the leaves for the finish.',
  FR:'Mix the mustard powder with a spoonful of cool water before stirring it into the pan.',
  IT:'Use a fine grater for the Parmesan and scatter it over the dish just before serving.',
  JP:'Loosen the miso with a tablespoon of warm water and stir it through off the heat.',
  KR:'Rub the toasted sesame between your palms to release its aroma before sprinkling it on top.',
  MD:'Toast the flaked almonds gently until fragrant. Finish with lemon juice just before serving.',
  MX:'Toast the pumpkin seeds until they start to pop. Roughly crush and scatter them on top.',
  ME:'Finely grate a little washed lemon zest into the hot dish. Squeeze the juice over it off the heat.',
  NA:'Dry-toast the almonds until golden and chop coarsely for a crunchy finish.',
  ES:'Finely chop the parsley, saving half to scatter over the finished dish.',
  TH:'Lightly crush the roasted peanuts. Add them just before serving so they stay crisp.',
  TR:'Tear the mint leaves by hand at the last minute to keep their fragrance.',
  WA:'Grind half the peanuts and stir them through to thicken the dish. Keep the rest for crunch.'
 }
 const names={potato:'potato',brownRice:'brown rice',pita:'pita',pasta:'pasta',bulgur:'bulgur',couscous:'couscous',
  whiteBeans:'white bean',blackBeans:'black bean',edamame:'edamame',lentils:'lentil',chickpeas:'chickpea',blackEyed:'black-eyed pea'}
 for (const [code,style,grain,pulse,seed,accent,rows] of kitchens) {
  let index=0
  const g=names[grain], b=names[pulse], east=pulse==='edamame'
  const starch=amount=>grain+Math.round(grain==='pita'?amount*.45:grain==='potato'?amount*1.25:amount)
  for (const [i,row] of rows.trim().split('\n').entries()) {
   const [label,vegetables]=row.split('|')
   const dish=(slot,suffix,method,parts,note)=>{
    const id='w'+code+String(++index).padStart(2,'0')
    const ingredients=[vegetables,accent,parts].join(' ')
    const tip=['AS','KR','MD','MX','NA','TH','WA'].includes(code) && !ingredients.includes(seed) ? '' : finish[code]
    kitchenBank.add(id,style,slot,label+' '+suffix,method,ingredients,'',[note,tip].filter(Boolean).join(' '))
   }
   const beans=pulse+'115', garnish=seed+'14'
   const protein=east?'tofu115':'yogurt170'
   const base=starch(135)
   const rich=[beans,base,garnish,'oliveOil6'].join(' ')
   switch (i%4) {
    case 0: dish('breakfast',b+' & egg hash','hash',beans+' egg100 oliveOil5 '+seed+'8','Quarter the eggs and nestle them in the hash.');break
    case 1: dish('breakfast','tofu scramble','scramble','tofu125 '+starch(95)+' oliveOil5 '+seed+'8 egg50');break
    case 2: dish('breakfast','chicken breakfast skillet','skillet','chicken45 '+pulse+'60 oliveOil4 milkLow140');break
    case 3: dish('breakfast',g+' brunch bowl','bowl',base+' '+protein+' '+pulse+'80 oliveOil4 flax10');break
   }
   if (i<2) dish('breakfast',i?'egg & '+g+' stack':b+' pancakes',i?'char':'pancake',
    i?starch(60)+' egg50 '+pulse+'65 '+seed+'7 oliveOil3':'besan35 water75 yogurt155 oliveOil5')
   switch (i%4) {
    case 0:dish('soup',b+' chowder','chowder',beans+' milkLow210 water130 '+seed+'8 oliveOil3');break
    case 1:dish('soup','chicken broth','soup',code==='FR' && i===1?
     'chicken45 lentils85 oliveOil5 milkLow55 water155':'chicken55 '+pulse+'85 oliveOil5 water210');break
    case 2:dish('soup','silky '+b+' soup','silky',beans+' tofu85 oliveOil3 water250 '+seed+'6');break
    case 3:dish('soup',g+' & egg soup','soup',base+' egg50 '+pulse+'110 water220 oliveOil4 '+garnish);break
   }
   switch (i%3) {
    case 0:dish('lunch','chicken & '+g+' skillet','skillet','chicken65 '+starch(85)+' oliveOil6'+(east && i===9?' milkLow130':code==='FR' && i===3?' spinach50':''));break
    case 1: {
     let small=pulse+'75 '+starch(60)+' '+seed+'7 oliveOil4 yogurt140'
     if (code==='TH') small='edamame60 brownRice50 peanuts7 oliveOil4 yogurt140 spinach70 tofu20'
     if (code==='FR') small='lentils85 potato70 walnuts9 oliveOil5 yogurt110 spinach25'
     dish('lunch',b+' power bowl','bowl',i===4?small:rich+' '+protein)
     break
    }
    case 2: {
     const portion=i===2?'tofu85 '+starch(75)+' oliveOil4 milkLow145':'tofu140 '+base+' '+seed+'16 oliveOil6'
     dish('lunch','crispy tofu & '+g,'char',portion,'Use a clean towel to press moisture out of the tofu before searing it.')
     break
    }
   }
   if (i>=2 && i<6) {
    if (i%2) dish('lunch','roasted '+b+' plate','tray',beans+' egg50 '+garnish+' spinach65 oliveOil5')
    else dish('lunch','chicken & '+b+' sauté','wok','chicken55 '+pulse+'95 '+seed+'10 oliveOil3')
   }
   switch (i%4) {
    case 0: {
     const lean=pulse+'80 chicken50 oliveOil5 milkLow130'
     dish('dinner','braised chicken with '+(b==='edamame'?b:b+'s'),'stew',i===4?lean:rich+' chicken115')
     break
    }
    case 1:dish('dinner',b+' & tofu roast','tray',i===1?
     pulse+'70 tofu70 oliveOil4 milkLow150':beans+' tofu115 '+garnish+' oliveOil5');break
    case 2: {
     const dressing=east?'ginger8 edamame85':'yogurt150'
     const lean=starch(80)+' chicken45 yogurt105 oliveOil6 '+seed+'6'
     dish('dinner',g+' with '+(east && i!==2?'ginger chicken':'yogurt chicken'),'bowl',
      i===2?lean:base+' chicken90 '+dressing+' oliveOil7 '+garnish)
     break
    }
    case 3:dish('dinner',b+' & '+g+' supper','pilaf',rich+' egg100');break
   }
   if (i>=6) {
    if (i%2) dish('dinner','chicken & tofu stir-fry','wok','tofu70 chicken40 '+starch(code==='TH'?65:90)+' oliveOil3')
    else {
     const greens=code==='CN'?' spinach40':''
     const ragout=code==='FR'?'lentils95 potato60 walnuts8 oliveOil5 yogurt120':
      pulse+'80 '+starch(55)+' '+seed+'7 oliveOil3 yogurt130'+greens
     dish('dinner',b+' ragout','stew',ragout)
    }
   }
  }
 }
})()
