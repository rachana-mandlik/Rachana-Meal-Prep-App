const slots=['Breakfast','Lunch','Dinner']
const dayMeals=d=>week[d].slice(1).map(i=>portions[i])
function totals(start,end){
 const all={}
 for(let d=start;d<end;d++)for(const r of dayMeals(d).flat()){
  for(const [k,g] of Object.entries(r.items))all[k]=(all[k]||0)+g
 }
 return Object.entries(all).sort(([a],[b])=>a.localeCompare(b)).map(([k,g])=>`<li>${names[k]||k} <b>${g} g</b></li>`).join('')
}
function renderDay(d){
 const meals=dayMeals(d)
 $('days').innerHTML=week.map(([name],i)=>`<button aria-pressed="${d===i}" data-day="${i}">${name.slice(0,3)}</button>`).join('')
 $('daily').innerHTML=meals.map((pair,i)=>`<article>
 <h3 class="slot">${slots[i]}</h3>
 ${pair.map(r=>`<button class="dish" data-id="${r.id}">
 ${mealPhoto(r)}<span class="dish-copy"><span class="meta"><span class="tag">${r.person}</span>${r.time} min active</span>
 <strong>${r.title} ›</strong><small>${r.values[0]} g protein · ${r.values[5]} g fiber</small></span></button>`).join('')}</article>`).join('')
 $('summary').innerHTML='<b>'+week[d][0]+' · three meals</b>'+household.map((name,j)=>{
  const sum=i=>Math.round(meals.reduce((n,row)=>n+row[j].values[i],0))
  return `<div>${name} · ${sum(6)} kcal · ${sum(0)} g protein · ${sum(5)} g fiber · ${sum(7)} g carbs</div>`
 }).join('')
}
$('days').onclick=e=>{if(e.target.dataset.day!==undefined)renderDay(+e.target.dataset.day)}
$('daily').onclick=e=>{
 const b=e.target.closest('button')
 if(b)show(portions.flat().find(r=>r.id===+b.dataset.id))
}
function cookList(a,b){
 const counts=new Map()
 for(let day=a;day<b;day++)for(const r of dayMeals(day).flat())counts.set(r,(counts.get(r)||0)+1)
 return household.map(person=>`<h3>${person} · servings to prepare</h3><ul>${[...counts].filter(([r])=>r.person===person).map(([r,n])=>`<li>${r.title} <b>× ${n}</b></li>`).join('')}</ul>`).join('')
}
$('batch').innerHTML=[['Sunday prep · Mon–Wed',0,3],['Wednesday evening · Thu–Sun',3,7],['Whole week · both people',0,7]].map(([label,a,b])=>
 `<details><summary>${label}</summary>${cookList(a,b)}<h3>Ingredients for two</h3><p>Combined serving weights, including fresh toppings. Weigh cooked grains, beans, chicken and prawns after cooking. Weigh soya chunks dry, canned fish drained and produce trimmed.</p><ul>${totals(a,b)}</ul></details>`).join('')
$('saved').addEventListener('click',()=>$('library').scrollIntoView())
renderDay(0)

if (typeof location !== "undefined" && location.protocol === "https:" && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(console.warn)
}
