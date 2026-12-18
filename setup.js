// Edit a draft. Only a completed fifth step can replace a household's plan.
(() => {
const steps = [
 ['Basic Profile & Metrics','Choose the units you normally use.'],
 ['Health Focus','Select all that apply, or continue without a focus. Recipes must meet the nutrition criteria for each selected condition.'],
 ['Health Goals','Choose as many as you like. Each dish must match all selected goals.'],
 ['Which Meal Should We Plan?','Choose one or more. Select multiple diets for separate menus.'],
 ['Preferred Cuisine','Choose one or more. Most of the food in each dish, by weight, will match one selected cuisine’s ingredients. Staples don’t count.']
]
const $ = id=>document.getElementById(id)
const esc = s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
function read(key,store) { try {return JSON.parse(window[store].getItem(key))} catch {return null} }
const saved=cleanProfile(read(profileKey,'localStorage'))
const draft=read(draftKey,'sessionStorage')
if (!location.pathname.endsWith('/setup.html') && !draft && saved.step===4 && profileComplete(saved)) {
 location.replace('plan.html')
 return
}
let state=draft ? cleanProfile(draft) : {...saved,step:0}
state.schema=2
if (state.diets.smoothie.includes('vegetarian')) state.diets.smoothie=['any']
function saveDraft() { try {sessionStorage.setItem(draftKey,JSON.stringify(state))} catch {} }
function box(name,value,label,meal='') {
 const id=[name,meal||'all',value.replaceAll(' ','-')].join('-')
 const selected=meal ? state.diets[meal] : state[name]
 return `<label for="${id}"><input type="checkbox" id="${id}" data-field="${name}" data-meal="${meal}" value="${esc(value)}"${selected.includes(value)?' checked':''}> ${esc(label)}</label>`
}
function choices(name,options) {
 return `<div class="choices">${Object.entries(options).map(([k,v])=>box(name,k,v.label||v)).join('')}</div>`
}
function radios(key,options,label) {
 return `<div class="segments" role="group" aria-label="${label}">${Object.entries(options).map(([v,text])=>
  `<label><input type="radio" name="${key}" value="${v}"${String(state[key])===v?' checked':''}>${text}</label>`).join('')}</div>`
}
function units(key,options) {
 return `<select id="${key}" data-unit="${key}" aria-label="${key==='heightUnit'?'Height':key==='weightUnit'?'Current weight':'Target weight'} unit">${Object.entries(options).map(([v,text])=>
  `<option value="${v}"${state[key]===v?' selected':''}>${text}</option>`).join('')}</select>`
}
function number(id,label,amount,example,step='any') {
 return `<input type="number" id="${id}" inputmode="${step==='1'?'numeric':'decimal'}" step="${step}" min="0" aria-label="${label}" placeholder="${example}" value="${amount==null?'':+amount.toFixed(3)}">`
}
function heightFields() {
 const inches=state.heightCm ? +(state.heightCm/2.54).toFixed(3) : null
 return state.heightUnit==='cm'?number('height','Height in centimeters',state.heightCm,'cm'):
  number('feet','Height in feet',inches?Math.floor(inches/12):null,'ft','1')+number('inches','Extra inches',inches?inches%12:null,'in')
}
function weightField(id,key,label,unit) {
 const value=state[key] && state[key]/(state[unit]==='lb'?kgPerPound:1)
 return `<div class="metric"><label for="${id}">${label} <small>Optional</small></label><div class="measure">${number(id,label,value,'—')}${units(unit,{kg:'kg',lb:'lbs'})}</div></div>`
}
function metrics() {
 return `<div class="metrics">
 <div class="metric"><strong>Biological Sex</strong>${radios('sex',{male:'Male',female:'Female'},'Biological Sex')}</div>
 <div class="metric"><strong>Height</strong><div class="measure">${heightFields()}${units('heightUnit',{cm:'cm',ft:'ft/in'})}</div></div>
 ${weightField('weight','weightKg','Current Weight','weightUnit')}
 ${weightField('target','targetKg','Target Weight','targetUnit')}</div>
 <p class="metric-note">Weight inputs are optional; however, providing them will help us curate your meals more effectively.</p>
 <div id="metrics-result" role="status"></div>`
}
function focusView() {
 const extra = {
  pregnancy:`<h3>Trimester</h3>${radios('trimester',{1:'Trimester 1',2:'Trimester 2',3:'Trimester 3'},'Trimester')}`,
  postpartum:`<h3>Breastfeeding</h3>${radios('nursing',{early:'0–6 months',later:'7–12 months',none:'Not nursing'},'Breastfeeding')}`,
  fasting:pregnant(state)?'<p>Fasting is off during pregnancy.</p>':`<h3>Fasting duration</h3>${radios('fastHours',{8:'8 hrs',12:'12 hrs',16:'16 hrs'},'Fasting duration')}`
 }
 const preferences=Object.entries(conditions).map(([k,v])=>
  `<div class="focus-choice"><div class="choices">${box('conditions',k,v.label)}</div></div>`).join('')
 return Object.entries(focusOptions).map(([k,v])=>
  `<div class="focus-choice"><div class="choices">${box('focus',k,v)}</div>${state.focus.includes(k)&&extra[k]?`<div class="subchoices">${extra[k]}</div>`:''}</div>`).join('')+preferences+
  (!pregnant(state) && (state.focus.includes('fasting') || state.focus.includes('omad'))?`<div class="metric baseline"><label for="firstMeal">First meal time</label>
   <input type="time" id="firstMeal" value="${firstMealTime(state)}"><small>Example timing for the plan. Choose a time that suits your day.</small></div>
   <div class="metric baseline"><label for="maintenanceKcal">Daily maintenance energy (kcal)</label>
   <div class="measure">${number('maintenanceKcal','Daily maintenance energy in kcal',state.maintenanceKcal,'Required','1')}</div>
   <small>Enter at least 1,600 kcal using an adult maintenance estimate confirmed with your clinician, including any nursing needs. We check the whole window against this figure. Only fast with clinical guidance, especially while nursing or taking medication.</small></div>`:'')+
  (pregnant(state)||state.focus.includes('postpartum')?`<div class="metric baseline"><label for="baseKcal">Pre-pregnancy maintenance kcal/day <small>Optional</small></label>
   <div class="measure">${number('baseKcal','Pre-pregnancy maintenance kcal per day',state.baseKcal,'If known','1')}</div>
   <small>Use an estimate from your clinician. Weight alone cannot tell us your energy needs.</small></div>`:'')
}
function goalView() {
 const legacy=Object.fromEntries(state.goals.filter(k=>!planningGoals[k]).map(k=>[k,goals[k]]))
 return choices('goals',planningGoals)+(Object.keys(legacy).length?'<h3>Previous preferences</h3>'+choices('goals',legacy):'')+
  '<p><small>These food preferences support general nutrition. For digestive symptoms or mental health concerns, seek professional care.</small></p>'
}
function foods(field,ids) {
 const aisles={}
 for (const id of ids) (aisles[pantryById[id].grocery_aisle]??=[]).push(id)
 return Object.keys(aisles).sort().map(key=>`<h3>${esc(key)}</h3><div class="choices">${aisles[key].sort((a,b)=>pantryById[a].name.localeCompare(pantryById[b].name)).map(id=>box(field,id,pantryById[id].name)).join('')}</div>`).join('')
}
const mealArt={smoothie:'h007',breakfast:'h006',lunch:'h039',dinner:'h001',snack:'h330',soup:'h167'}
function mealsView() {
 return (windowActive(state)?'<p>Choose one diet per meal. We can combine several courses to meet the daily targets.</p>':'')+Object.entries(mealChoices).map(([m,label])=>{
  const selected=state.meals.includes(m)
  const diets=m==='smoothie'?['any','vegan']:Object.keys(planDiets).filter(d=>!(m==='snack'&&d==='eggetarian'))
  return `<fieldset class="meal-choice" aria-label="${label}">
  <label class="meal-toggle"><img src="photos/dishes/${mealArt[m]}.webp?v=2" alt="">
  ${label}<input type="checkbox" id="meals-all-${m}" data-field="meals" value="${m}"${selected?' checked':''}></label>
  ${selected?`<div class="choices">${diets.map(d=>box('diets',d,m==='smoothie' && d==='any'?'All smoothies':planDiets[d].label,m)).join('')}</div>`:''}</fieldset>`
 }).join('')+`<h3>Allergies</h3>${choices('allergies',allergyGroups)}
 <details><summary>Foods to avoid</summary>${foods('avoid',foodChoices)}</details>`
}
function cuisineView() {
 return `<div class="cuisine-list">${choices('cuisines',Object.fromEntries(Object.keys(cuisineFoods).map(k=>[k,k])))}</div>
 <details id="other" ${state.cuisines.includes('Other')?'open':'hidden'}><summary>Other · favorite ingredients</summary>
 <p>Select ingredients for your own style. A dish must contain at least one of them to match Other.</p>${foods('otherFoods',otherChoices)}</details>
 <div id="review"></div>`
}
const views=[metrics,focusView,goalView,mealsView,cuisineView]
function review() {
 const p=cleanProfile(state)
 const problem=profileProblem(p,4)
 if (problem) { $('review').innerHTML=''; return }
 const rows=trackList(p).flatMap(track=>Object.entries(neededPicks(track.meals)).filter(([,n])=>n).map(([type,n])=>{
  const count=candidates(type,track).length
  const label=type==='main'?['lunch','dinner'].filter(m=>track.meals.includes(m)).map(m=>mealChoices[m]).join(' & '):mealChoices[type]
  const note=!count?'No match. This slot will stay open.':count>=n?'':['smoothie','snack'].includes(type)?'Some days stay open to avoid repeats.':'Dishes will repeat.'
  return `<li><b>${label} · ${planDiets[track.diet].label}</b> · ${count} match${count===1?'':'es'}${note?` <span class="short">${note}</span>`:''}</li>`
 }))
 $('review').innerHTML=`<h3>Matching recipes</h3><ul aria-live="polite">${rows.join('')}</ul>
 ${windowActive(p)?'<p>These are eligible courses. We check complete days when building your week. A day stays open if no combination passes.</p>':''}
 <h3>Your profile</h3><dl>${summaryRows(p).map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
 ${focusText(p).map(t=>`<p>${esc(t)}</p>`).join('')}${nutritionSources(p)}
 ${p.allergies.length?'<p>Check package labels for allergens and cross-contact. Use certified gluten-free oats if avoiding gluten.</p>':''}`
}
function update() {
 const notice=$('health-notice')
 const warning=prenatalConflict(state)?prenatalNotice:''
 if (notice.textContent!==warning) {
  notice.textContent=warning
  if (warning && notice.getBoundingClientRect().top<0) notice.scrollIntoView({block:'start'})
 }
 if (state.step===0) {
  const value=bmi(state)
  $('metrics-result').innerHTML=`<strong>${trackNames[planPolicy(state).track]}</strong>${value?`<b>BMI ${value}</b>`:''}`
 }
 if (state.step===4) review()
 $('message').textContent=''
}
function render(focusHeading=false) {
 const blocked=steps.findIndex((_,i)=>i<state.step && profileProblem(state,i))
 if (blocked>=0) state.step=blocked
 $('progress').textContent='Step '+(state.step+1)+' of 5'
 $('steps').value=state.step+1
 $('heading').textContent=steps[state.step][0]
 $('hint').textContent=state.step===3 && windowActive(state)?'Choose the dishes you want in your eating window.':steps[state.step][1]
 $('step').innerHTML=views[state.step]()
 $('back').disabled=state.step===0
 $('next').textContent=state.step===4?'Create plan →':'Continue →'
 update()
 if (focusHeading) { $('heading').focus(); scrollTo(0,0) }
}
function numberValue(id) { return $(id).valueAsNumber }
function readNumber(id) {
 const value=numberValue(id)
 if (id==='height') state.heightCm=metric(value,300)
 if (id==='feet'||id==='inches') {
  const inches=numberValue('inches')||0, feet=numberValue('feet')
  state.heightCm=inches>=0 && inches<12 && Number.isInteger(feet) && feet>=0 ? metric((feet*12+inches)*2.54,300) : null
 }
 if (id==='weight') state.weightKg=metric(value*(state.weightUnit==='lb'?kgPerPound:1),700)
 if (id==='target') state.targetKg=metric(value*(state.targetUnit==='lb'?kgPerPound:1),700)
 if (id==='maintenanceKcal') state.maintenanceKcal=metric(value,10000)
 if (id==='baseKcal') state.baseKcal=metric(value,10000)
}
function invalidNumber() {
 const fields={maintenanceKcal:'maintenanceKcal',weight:'weightKg',target:'targetKg',baseKcal:'baseKcal'}
 return [...$('step').querySelectorAll('input[type=number]')].find(el=>
  !el.validity.valid || (el.value!=='' && fields[el.id] && !state[fields[el.id]]) || (el.id==='inches' && numberValue(el.id)>=12))
}
$('step').addEventListener('input',e=>{
 if (e.target.type!=='number') return
 readNumber(e.target.id)
 update()
 saveDraft()
})
$('step').addEventListener('change',e=>{
 const el=e.target,{field,meal,unit}=el.dataset
 if (el.type==='number') return
 let redraw=false
 if (el.id==='firstMeal') state.firstMeal=el.value
 else if (unit) {state[unit]=el.value;redraw=true}
 else if (el.type==='radio') state[el.name]=['trimester','fastHours'].includes(el.name)?Number(el.value):el.value
 else if (field) {
  const toggle=list=>el.checked?[...list,el.value]:list.filter(v=>v!==el.value)
  if (field==='diets') {
   const single=windowActive(state)||meal==='smoothie'||el.value==='any'
   state.diets[meal]=single?[el.checked?el.value:'any']:toggle(state.diets[meal]).filter(k=>k!=='any')
   if (!state.diets[meal].length) state.diets[meal]=['any']
   for (const node of $('step').querySelectorAll(`input[data-meal="${meal}"]`)) node.checked=state.diets[meal].includes(node.value)
  } else state[field]=toggle(state[field])
  if (field==='focus') {
   if (el.value==='postpartum') state.nursing=el.checked?'early':'none'
   if (el.value==='pregnancy' && !el.checked) state.trimester=0
   if (el.value==='fasting' && !el.checked) state.fastHours=0
   redraw=true
  }
  if (field==='meals') {
   if (!state.diets[el.value].length) state.diets[el.value]=['any']
   redraw=true
  }
  if (field==='cuisines' && el.value==='Other') {
   $('other').hidden=!el.checked
   $('other').open=el.checked
  }
 }
 if (redraw) {render();$(el.id)?.focus({preventScroll:true})} else update()
 saveDraft()
})
function error(text) {
 $('message').textContent=text
 $('message').scrollIntoView({block:'center'})
}
$('next').onclick=()=>{
 const invalid=invalidNumber()
 if (invalid) {
  invalid.focus()
  return error(invalid.id==='inches'?'Enter inches from 0 to less than 12.':'Enter a valid positive number or clear the optional field.')
 }
 const problem=profileProblem(state,state.step)
 if (problem) return error(problem)
 if (state.step<4) {state.step++;saveDraft();render(true);return}
 const p=cleanProfile(state)
 if (!profileComplete(p)) return render(true)
 if (!trackList(p).some(t=>Object.entries(neededPicks(t.meals)).some(([m,n])=>n && candidates(m,t).length)))
  return error('No recipes match all your selections. Try adding a cuisine or adjusting your goals. Keep your allergy restrictions.')
 try {localStorage.setItem(profileKey,JSON.stringify(p));sessionStorage.removeItem(draftKey)}
 catch {return error('This browser blocked storage. Allow site storage to save your profile.')}
 location.assign('plan.html')
}
$('back').onclick=()=>{state.step--;saveDraft();render(true)}
$('restart').onclick=()=>{
 if (!confirm('Clear your answers and weekly plan? Your favorite and personal recipes will stay saved.')) return
 try {localStorage.removeItem(profileKey);localStorage.removeItem('rachanaMealPrepPlan');sessionStorage.removeItem(draftKey)} catch {}
 state=cleanProfile()
 render(true)
}
// Restore the actual saved answers when returning through the browser cache.
window.addEventListener('pageshow',e=>{ if (e.persisted) location.reload() })
render()
})()
