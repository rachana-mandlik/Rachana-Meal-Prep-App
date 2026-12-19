// A recipe can qualify as a course. Only a combination can pass the day check.
// Daily values are adult estimates, not evidence that fasting is appropriate.
function windowActive(p) {
 const policy=planPolicy(p)
 return !!(policy.omad || policy.fastHours)
}
const windowMicros=['iron','calcium','magnesium','potassium','folate','b6','b12','vitC']
const windowKeys=['kcal','protein','carbs','fat','satFat','fiber',...windowMicros,'sodium','addedSugar']
const proteinSources=new Set('chicken tofu edamame chunks salmon sardines prawns egg yogurt cottage milkLow milk'.split(' '))
const pulseSources=new Set('lentils redLentils moong toor beans whiteBeans butterBeans blackBeans blackEyed chickpeas besan'.split(' '))
const grainSources=new Set('brownRice rice buckwheat quinoa bulgur oats jowar bajra ragi wheatFlour barley couscous pasta bread pita tortilla noodles'.split(' '))
const complexSources=new Set([...grainSources,...pulseSources,'edamame','peas','corn','potato','sweetPotato','plantain','taro','suran','squash','apple','banana','berries'])
function windowCourse(r,v) {
 if (windowKeys.some(k=>!Number.isFinite(v[k]))) return false
 const amount=set=>r.ingredients.reduce((s,i)=>s+(set.has(nutrientLinks[i.id])?i.g:0),0)
 const complete=amount(proteinSources)>=50 || (amount(pulseSources)>=65 && amount(grainSources)>=30)
 const small=r.meal==='smoothie'||r.meal==='snack'
 const t=portionRules[r.meal]
 return complete && amount(fatFoods)>=4 && amount(complexSources)>=25 && gramsIn(r,'produce')>=(small?40:80)
  && v.protein>=t.protein*.8 && v.fiber>=t.fiber*.8 && v.fat-v.satFat>=(small?2:4)
  && v.satFat*9<=v.kcal*.12 && v.sodium<=750
  && windowMicros.filter(k=>v[k]>=dailyReference.female[k]*.15).length>=4
}
// Compare with a supplied maintenance figure. No estimate from BMI alone.
// A small deficit is capped, and is never applied to a prenatal or recovery plan.
function windowTargets(p) {
 if (!windowActive(p) || !(p.maintenanceKcal>=1600)) return null
 const ref=nutritionReference(p)
 const loss=planPolicy(p).track==='weightLoss'
 const recovering=p.focus.includes('postpartum')
 const deficit=loss && !recovering && (!bmi(p)||Number(bmi(p))>=18.5) ?
  Math.min(250,Math.max(0,p.maintenanceKcal-1600),Math.round(p.maintenanceKcal*.08)) : 0
 const kcal=p.maintenanceKcal-deficit
 const protein=Math.max(ref.protein,Math.ceil(kcal*(loss?.20:.15)/4),Math.ceil((p.weightKg||0)*(loss?1.2:1)))
 const minimum={kcal:Math.max(1600,Math.ceil(kcal*(deficit?.98:.95))),protein,carbs:planPolicy(p).nursing?210:130,
  fat:Math.ceil(kcal*.20/9),fiber:ref.fiber,...Object.fromEntries(windowMicros.map(k=>[k,ref[k]]))}
 const maximum={kcal:deficit?Math.min(p.maintenanceKcal-1,Math.floor(kcal*1.02)):Math.floor(kcal*1.05),sodium:ref.sodiumMax,addedSugar:ref.addedSugarMax}
 return {minimum,maximum,kcal,deficit}
}
function windowTotals(ids) {
 return Object.fromEntries(windowKeys.map(k=>[k,ids.reduce((sum,id)=>sum+evaluated(recipeById[id]).nutrition.value[k],0)]))
}
function windowPasses(v,targets) {
 return !!targets && windowKeys.every(k=>Number.isFinite(v[k]) && v[k]>=(targets.minimum[k]??0) && v[k]<=(targets.maximum[k]??Infinity))
  && v.fat*9>=v.kcal*.20 && v.fat*9<=v.kcal*.35 && v.satFat*9<v.kcal*.10
  && v.protein*4<=v.kcal*.35 && v.carbs*4<=v.kcal*.65
}


// A bounded search combines whole servings. Keep a mix of energy levels
// in the beam so inexpensive courses and substantial entrées both survive.
function windowOptions(profile) {
 return trackList(profile).flatMap((t,track)=>t.meals.map(slot=>({
  track,slot,once:slot==='snack'||slot==='smoothie',
  pool:candidates(slot,t).map(({r,score})=>({id:r.id,score,v:evaluated(r).nutrition.value,slot,track}))
 })))
}
function windowDay(options,targets,usage,allowSecond=false) {
 if (!targets || !options.length || options.some(o=>!o.pool.length)) return []
 const {minimum,maximum,kcal}=targets
 // A short list of dishes benefits from keeping more combinations.
 const narrow=allowSecond && options.reduce((n,o)=>n+o.pool.length,0)<=25
 const keys=Object.keys(minimum).filter(k=>k!=='kcal')
 const required=options.slice().sort((a,b)=>a.pool.length-b.pool.length)
 const extras=options.filter(o=>!o.once).flatMap(o=>o.pool)
 const initial=Object.fromEntries(windowKeys.map(k=>[k,0]))
 let beam=[{courses:[],v:initial,penalty:0}]
 for (let i=0;i<6;i++) {
  const pool=required[i]?.pool||extras
  if (!pool.length) break
  const next=[], passed=[]
  const seen=new Set()
  const fraction=Math.min(1,(i+1)/Math.max(required.length,kcal/500))
  for (const partial of beam) {
   for (const c of pool) {
    if (partial.v.kcal+c.v.kcal>maximum.kcal || partial.v.sodium+c.v.sodium>maximum.sodium ||
     partial.courses.filter(a=>a.id===c.id).length>=(allowSecond?2:1)) continue
    const courses=partial.courses.concat(c)
    const signature=courses.map(x=>x.id).sort().join(',')
    if (seen.has(signature)) continue
    seen.add(signature)
    const v={}
    for (const k of windowKeys) v[k]=partial.v[k]+c.v[k]
    const weight=recipeById[c.id].ingredients.reduce((s,i)=>s+i.g,0)
    const second=partial.courses.some(a=>a.id===c.id)
    const penalty=partial.penalty+(second?.20:0)+(usage.get(c.id)||0)*.045-Math.min(15,c.score)*.001+weight/10000
    if (courses.length>=required.length && windowPasses(v,targets)) {
     // Prefer manageable portions and avoid loading all the fiber into one sitting.
     passed.push({courses,score:penalty+Math.abs(v.kcal/kcal-1)+Math.max(0,v.fiber/minimum.fiber-1.6)*.12})
     continue
    }
    if (!extras.length && courses.length>=required.length || v.kcal>=maximum.kcal-80 ||
     v.fat*9>maximum.kcal*.35 || v.protein*4>maximum.kcal*.35 || v.satFat*9>=maximum.kcal*.10) continue
    const ratio=v.kcal/kcal
    let score=penalty+Math.abs(fraction-ratio)*1.1 + Math.max(0,.22-v.fat*9/v.kcal,v.fat*9/v.kcal-.33)
    for (const k of keys) score+=Math.max(0,ratio*1.08-v[k]/minimum[k])**2*3
    next.push({courses,v,penalty,score})
   }
  }
  if (passed.length) return passed.sort((a,b)=>a.score-b.score)[0].courses
  if (!next.length) break
  next.sort((a,b)=>a.score-b.score)
  const buckets=new Map()
  beam=[]
  for (const row of next) {
   const key=Math.floor(row.v.kcal/100)
   const n=buckets.get(key)||0
   if (n>=(narrow?120:16)) continue
   buckets.set(key,n+1)
   beam.push(row)
   if (beam.length>=(narrow?450:64)) break
  }
 }
 return []
}
// Seven positions per course, indexed by weekday. Keep each diet's grocery
// quantities separate even when the day spans different diets.
function windowPicks(profile,recent) {
 const targets=windowTargets(profile)
 const options=windowOptions(profile)
 const result=trackList(profile).map(t=>Object.fromEntries(['window',...Object.keys(neededPicks(t.meals))].map(k=>[k,[]])))
 const usage=new Map([...recent].map(id=>[id,3]))
 const once=new Set()
 let fallback=null
 for (let d=0;d<7;d++) {
  const choices=options.map(o=>{
   const pool=o.pool.filter(c=>!once.has(c.id)).map(c=>({...c,priority:(usage.get(c.id)||0)-Math.random()}))
   pool.sort((a,b)=>a.priority-b.priority)
   // Include the nutrient leaders even when the cuisine selection is broad.
   const leaders=windowMicros.concat('kcal','fat').map(k=>pool.reduce((a,b)=>!a||a.v[k]<b.v[k]?b:a,null)).filter(Boolean)
   return {...o,pool:[...new Set([...pool.slice(0,28),...leaders])]}
  })
  let courses=windowDay(choices,targets,usage)
  // Reusing a checked day is preferable to a blank one when a narrow search
  // misses a solution. Snacks and smoothies can only appear once a week.
  if (!courses.length && !options.some(o=>o.once)) {
   if (!fallback && d===0) courses=windowDay(options.map(o=>({...o,pool:o.pool.slice(0,50)})),targets,new Map())
   if (!courses.length && fallback) courses=fallback
   if (!courses.length) courses=windowDay(choices,targets,usage,true)
  }
  if (!courses.length) continue
  fallback=courses
  for (const {id,track,slot} of courses) {
   if (slot==='smoothie'||slot==='snack') once.add(id)
   usage.set(id,(usage.get(id)||0)+1)
   const list=result[track][slot]
   let index=d
   while (list[index]) index+=7
   while (list.length<=index) list.push(null)
   list[index]=id
  }
 }
 return result
}
function windowWeek(picks,meals) {
 return weekDays.map((_,d)=>meals.flatMap(slot=>picks[slot].flatMap((id,index)=>
  id && index%7===d?[{slot,meal:slot,index,id}]:[])))
}
function validWindowWeek(picks,profile) {
 const options=windowOptions(profile), targets=windowTargets(profile)
 const days=weekDays.map(()=>[])
 if (!targets || picks.some((track,n)=>!track || Object.keys(track).some(k=>
  !Array.isArray(track[k]) || (track[k].length && !options.some(o=>o.track===n && o.slot===k))))) return false
 const once=new Set()
 for (const {track,slot,pool} of options) {
  const list=picks[track]?.[slot]
  if (!Array.isArray(list)||list.length>42||!Array.isArray(picks[track].window)) return false
  const allowed=new Set(pool.map(c=>c.id))
  for (const [i,id] of list.entries()) {
   if (id===null) continue
   if (!allowed.has(id)||once.has(id)) return false
   if (slot==='snack'||slot==='smoothie') once.add(id)
   days[i%7].push({slot,id})
  }
 }
 return days.every(day=>{
  if (!day.length) return true
  const ids=day.map(c=>c.id)
  return options.every(o=>day.some(c=>c.slot===o.slot)) && ids.every(id=>ids.filter(x=>x===id).length<=2) &&
   windowPasses(windowTotals(ids),targets)
 })
}

function plantFat(r) {
 return r.ingredients.some(i=>['flax','sesame','tofu','edamame','walnuts','almonds','almondButter','peanutButter','sunflower','pumpkin','peanuts','chia','tahini'].includes(nutrientLinks[i.id]) && i.g>=5)
}
function recoveryCourse(r,v) {
 return v.kcal>=400 && v.iron>=3 && v.calcium>=100 && gramsIn(r,'produce')>=150 &&
  (plantFat(r)||r.ingredients.some(i=>pulseSources.has(nutrientLinks[i.id])))
}
const focusFilters={
 t1:'Pregnancy · Trimester 1',t2:'Pregnancy · Trimester 2',t3:'Pregnancy · Trimester 3',
 postpartum:'Postpartum & Breastfeeding',menopause:'Menopause',window:'IF / OMAD course',
 weightLoss:'Weight loss',weightGain:'Weight gain',protein:'High protein',gut:'Gut health',bone:'Bone health',
 skinHair:'Skin & hair',wellbeing:'Wellbeing',bloating:'Fewer common triggers'
}
// Use the same screens as recommendations, including trimester and macro rules.
const focusCache=new Map()
function focusKeys(r) {
 if (focusCache.has(r.id)) return focusCache.get(r.id)
 const keys=Object.keys(focusFilters).filter(k=>{
  const trimester=Number(k[1])||0
  const p={cuisines:[],sex:'female',trimester,fastHours:0,focus:[],goals:[]}
  if (trimester) p.focus=['pregnancy']
  else if (k==='window') p.focus=['omad']
  else if (focusOptions[k]) p.focus=[k]
  else p.goals=[k]
  return !!recipeMatch(r,p,evaluated(r))
 })
 focusCache.set(r.id,keys)
 return keys
}
