// Browse all sources without changing planner candidates or favorite IDs.
const catalogSorts = ['protein','fiber','calcium','vitC','folate','iron','vitA','b6','b12']
const catalogLinks = Object.fromEntries(Object.entries(nutrientLinks).map(([id,k])=>[k,id]))
function catalogCuisine(r) {
 if (r.collection || r.bank) return r.style
 const style = r.style || ''
 for (const [pattern,name] of [
  [/Indian|Punjabi|South Asian/,'Indian'],[/Greek|Mediterranean/,'Mediterranean'],
  [/Tuscan|Italian/,'Italian'],[/Mexican/,'Mexican'],[/American|Southwestern|Tex-Mex/,'American'],
  [/British|European|Nordic/,'European'],[/Middle Eastern/,'Middle Eastern'],[/Asian/,'Asian']
 ]) if (pattern.test(style)) return name
 if (style && !/breakfast|smoothie|cooler|cafe|fusion/i.test(style)) return style.replace(/-inspired$/,'')
 if (/lassi|chilla|dalia|raita|palak/i.test(r.title)) return 'Indian'
 if (/Niçoise/i.test(r.title)) return 'French'
 if (/Tabbouleh|Mezze/i.test(r.title)) return 'Middle Eastern'
 return 'Other'
}
function catalogLegacy(r) {
 const ingredients=Object.entries(r.items).map(([key,g])=>({id:catalogLinks[key],g,state:recordStates[key]||'raw'}))
 return {id:'l'+r.id,title:r.title,meal:['main','smoothie','breakfast','main'][r.type],
  ingredients,original:r,steps:r.method||steps(r)}
}
const catalog = [...healthRecipes,...recipes.map(catalogLegacy),...portions.flat().map(catalogLegacy)]
const catalogById = Object.fromEntries(catalog.map(r=>[r.id,r]))
const cuisines = [...new Set(catalog.map(catalogCuisine))].sort()
const categories = {soup:'Soups',smoothie:'Smoothies',breakfast:'Breakfast',lunch:'Lunch',dinner:'Dinner',main:'Lunch / Dinner',takeaway:'Takeaway style',snack:'Crunchy snacks'}
function matchesCategory(r,category) {
 if (category==='lunch'||category==='dinner'||category==='soup') return servesSlot(r,category)
 if (category==='main' && !r.collection && soupIds.has(r.id)) return false
 return !category || (r.collection || r.meal)===category
}
function matchesGoal(r,goal) {
 if (!goal) return true
 if (goal==='omega3') return gramsIn(r,'omega3')>0
 if (Object.hasOwn(planningGoals,goal)) return focusKeys(r).includes(goal)
 return evaluated(r).tags[goal]?.status==='earned'
}
const catalogCollections={
 bank:{label:'Cuisine collection',includes:r=>r.bank},
 lean:{label:'High-protein vegetarian recipes',includes:r=>r.edition==='lean'},
 prenatal:{label:'Prenatal vegetarian recipes',includes:r=>r.edition==='prenatal'},
 vegetarian:{label:'New vegetarian recipes',includes:r=>r.edition==='vegetarian'},
 new:{label:'Online adaptations',includes:r=>r.collection}
}
function catalogRows(cuisine,key,category='',goal='',filters={}) {
 const {collection,profile,focus,diet}=filters
 const value = r=>evaluated(r).nutrition.value[key] ?? -Infinity
 const matches=profile ? matchingRecipeIds(profile,category) : null
 return catalog.filter(r=>!matches||matches.has(r.id))
  .filter(r=>!collection || catalogCollections[collection].includes(r))
  .filter(r=>!diet || evaluated(r).diets.includes(diet))
  // Takeaway dishes are planner mains, but have their own collection when browsing.
  .filter(r=>matchesCategory(r,category))
  .filter(r=>!cuisine || catalogCuisine(r)===cuisine)
  .filter(r=>!focus || (conditions[focus]?evaluated(r).tags[focus]?.status==='earned':focusKeys(r).includes(focus)))
  .filter(r=>matchesGoal(r,goal))
  .sort((a,b)=>(key && value(b)-value(a)) || a.title.localeCompare(b.title))
}

// Use the planner's candidate pools, including each meal's diet, allergies,
// health focuses, goals and cuisine. Only the week view limits the rotation.
function matchingRecipeIds(profile,category='') {
 const ids=new Set()
 for (const track of trackList(profile)) {
  for (const slot of track.meals) {
   if (category && category!==slot && !(['main','takeaway'].includes(category)&&['lunch','dinner'].includes(slot))) continue
   for (const {r} of candidates(slot,track)) ids.add(r.id)
  }
 }
 return ids
}
