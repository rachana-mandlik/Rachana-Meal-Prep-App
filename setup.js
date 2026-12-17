// Setup screens for the household plan. Answers are saved only in this browser.
(() => {
const steps = [
 {title:'Which meals should we plan?', hint:'Choose meals for your week, then select the diets to include.'},
 {title:'Health conditions', hint:'Choose all that apply, or leave empty if none.'},
 {title:'Goals', hint:'Choose all that apply.'},
 {title:'Allergies and foods to avoid', hint:'Recipes containing these are left out.'},
 {title:'Review', hint:''}
]

let state
try { state = cleanProfile(JSON.parse(localStorage.getItem(profileKey))) } catch { state = cleanProfile() }
// Returning households start on the plan. Settings always opens the editor.
if (!location.pathname.endsWith('/setup.html') && state.step===steps.length-1 && profileComplete(state)) {
 location.replace('plan.html')
 return
}
state.step = 0
function save() { try { localStorage.setItem(profileKey, JSON.stringify(state)) } catch {} }

const $ = id => document.getElementById(id)
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const usedIds = [...new Set(healthRecipes.flatMap(r => r.ingredients.map(i => i.id)))].filter(id => id !== 'ing_water')
const evaluations = new Map()
const evaluate = r => evaluations.get(r) || evaluations.set(r, evaluateRecipe(r)).get(r)

function box(name, value, label, checked, meal = '') {
 const id = [name, meal || 'all', value].join('-')
 return `<label for="${id}"><input type="checkbox" id="${id}" data-field="${name}" data-meal="${meal}" value="${esc(value)}"${checked ? ' checked' : ''}> ${esc(label)}</label>`
}
const choices = (name, options, selected) => `<div class="choices">${Object.entries(options).map(([k, v]) =>
 box(name, k, v.label || v, selected.includes(k))).join('')}</div>`

const mealArt = {smoothie:'h007', breakfast:'h006', lunch:'h039', dinner:'h001', snack:'h330'}
const views = [
 () => Object.entries(mealChoices).map(([meal, label]) => {
  const on = state.meals.includes(meal)
  return `<fieldset class="meal-choice" aria-label="${label}">
  <label class="meal-toggle"><img src="photos/dishes/${mealArt[meal]}.webp?v=2" alt="">
  ${label}<input type="checkbox" id="meals-all-${meal}" data-field="meals" value="${meal}"${on?' checked':''}></label>
  ${on && meal !== 'smoothie' ? `<h3>Diet types</h3><div class="choices">${Object.keys(dietTypes).filter(d=>meal!=='snack' || d!=='eggetarian').map(d => box('diets', d, dietTypes[d].label, state.diets[meal].includes(d), meal)).join('')}</div>` : ''}</fieldset>`
 }).join(''),
 () => choices('conditions', conditions, state.conditions),
 () => choices('goals', goals, state.goals),
 () => {
  const aisles = {}
  for (const id of usedIds) (aisles[pantryById[id].grocery_aisle] ??= []).push(id)
  return `<h3>Allergies</h3>${choices('allergies', allergyGroups, state.allergies)}
  <details><summary>Other foods to avoid${state.avoid.length ? ` (${state.avoid.length} selected)` : ''}</summary>${Object.entries(aisles).map(([aisle, ids]) =>
   `<h3>${esc(aisle)}</h3><div class="choices">${ids.map(id => box('avoid', id, pantryById[id].name, state.avoid.includes(id))).join('')}</div>`).join('')}</details>`
 },
 review
]

// Returns what is missing on a step, or '' when it can be left.
function problem(step) {
 if (step === 0) {
  if (!state.meals.length) return 'Choose at least one meal.'
  const bare = state.meals.filter(m => !state.diets[m].length)
  if (bare.length) return `Choose a diet type for: ${bare.map(m => mealChoices[m]).join(', ')}.`
 }
 if (step === 2) return findConflicts(state).filter(c => !c.warnOnly).map(c => c.message).join(' ')
 return ''
}

function review() {
 const labels = (keys, options) => keys.map(k => options[k].label || options[k]).join(', ') || 'None'
 const rows = trackList(state).map(track => Object.entries(neededPicks(track.meals)).filter(([, need]) => need).map(([type, need]) => {
  const fit = healthRecipes.filter(r => r.meal === type && fitsProfile(r, track, evaluate(r)))
  const helpful = fit.filter(r => state.conditions.some(k => evaluate(r).tags[k]?.status === 'earned'))
  const label = type === 'main' ? ['lunch','dinner'].filter(m => track.meals.includes(m)).map(m => mealChoices[m]).join(' and ') : mealChoices[type]
  const heading = type === 'smoothie' ? label : `${dietTypes[track.diet].label} · ${label}`
  return `<li><b>${heading}:</b> ${fit.length} recipes fit${state.conditions.length && type!=='snack' ? `, ${helpful.length} support at least one chosen condition` : ''}${fit.length < need ? (['smoothie','snack'].includes(type) ? ' <span class="short">Some days will stay open to avoid repeats.</span>' : ' <span class="short">Too few for a varied week. Recipes will repeat.</span>') : ''}</li>`
 }).join('')).join('')
 const warnings = []
 if (state.allergies.includes('gluten')) warnings.push('Oats can contain traces of gluten. Buy certified gluten-free oats if needed.')
 if (state.allergies.length) warnings.push('Check every package label for allergens.')
 return `<dl>${state.meals.map(m => `<dt>${mealChoices[m]}</dt><dd>${m === 'smoothie' ? (state.diets.smoothie.includes('vegan') ? 'Included (vegan only)' : 'Included') : esc(labels(state.diets[m], dietTypes))}</dd>`).join('')}
 <dt>Conditions</dt><dd>${esc(labels(state.conditions, conditions))}</dd><dt>Goals</dt><dd>${esc(labels(state.goals, goals))}</dd>
 <dt>Allergies</dt><dd>${esc(labels(state.allergies, allergyGroups))}</dd><dt>Avoid</dt><dd>${esc(state.avoid.map(id => pantryById[id].name).join(', ') || 'None')}</dd></dl>
 <h3>Matching recipes</h3><ul>${rows}</ul>${warnings.length ? `<h3>Please note</h3><ul>${warnings.map(w => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
 ${profileComplete(state) ? '<p><a class="cta" href="plan.html">Create my weekly plan →</a></p>' : ''}`
}

function showMessage(required = '') {
 const warnings = findConflicts(state).filter(c => c.warnOnly).map(c => c.message)
 $('message').textContent = [required, ...warnings].filter(Boolean).join(' ')
}
function render(focusHeading) {
 // A saved step must not skip past an unanswered one.
 const blocked = steps.findIndex((_, i) => i < state.step && problem(i))
 if (blocked >= 0) state.step = blocked
 $('progress').textContent = `Step ${state.step + 1} of ${steps.length}`
 $('steps').value = state.step + 1
 $('heading').textContent = steps[state.step].title
 $('hint').textContent = steps[state.step].hint
 $('step').innerHTML = views[state.step]()
 $('back').disabled = state.step === 0
 $('next').hidden = state.step === steps.length - 1
 showMessage()
 if (focusHeading) { $('heading').focus(); scrollTo(0, 0) }
}

$('step').addEventListener('change', e => {
 const el = e.target, {field, meal} = el.dataset
 const toggle = list => el.checked ? [...list, el.value] : list.filter(v => v !== el.value)
 if (field === 'diets') state.diets[meal] = toggle(state.diets[meal])
 else state[field] = toggle(state[field])
 if (field === 'meals' && el.value === 'smoothie' && el.checked) {
  state.diets.smoothie = [smoothieDiet(state.diets.smoothie)]
 }
 save()
 if (field === 'meals') { render(); $('meals-all-' + el.value).focus() } else showMessage()
})
$('next').onclick = () => {
 const required = problem(state.step)
 if (required) return showMessage(required)
 state.step++; save(); render(true)
}
$('back').onclick = () => { state.step--; save(); render(true) }
$('restart').onclick = () => {
 if (!confirm('Clear all answers and start again?')) return
 state = cleanProfile(); save(); render(true)
}
render()
})()
