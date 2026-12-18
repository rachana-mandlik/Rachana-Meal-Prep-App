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
function catalogRows(cuisine,key,category='',goal='',newOnly=false,bankOnly=false,focus='') {
 const value = r=>evaluated(r).nutrition.value[key] ?? -Infinity
 return catalog.filter(r=>(!newOnly || r.collection) && (!bankOnly || r.bank))
  // Takeaway dishes are planner mains, but have their own collection when browsing.
  .filter(r=>!category || (['lunch','dinner'].includes(category)?r.slot===category: (category==='soup'?soupIds.has(r.id):(r.collection || r.meal)===category)))
  .filter(r=>!cuisine || catalogCuisine(r)===cuisine)
  .filter(r=>!focus || focusKeys(r).includes(focus))
  .filter(r=>!goal || (goal==='omega3' ? gramsIn(r,'omega3')>0 : evaluated(r).tags[goal]?.status==='earned'))
  .sort((a,b)=>(key && value(b)-value(a)) || a.title.localeCompare(b.title))
}
