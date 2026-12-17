// The saved household answers, shared by the setup and plan pages.
const profileKey = 'rachanaMealPrepProfile'
const mealChoices = {smoothie:'Smoothies', breakfast:'Breakfast', lunch:'Lunch', dinner:'Dinner', snack:'Crunchy snacks'}
// The vegetarian pool includes vegan smoothies. Respect existing vegan-only saves.
function smoothieDiet(previous) {
 return previous.includes('vegan') && !previous.includes('vegetarian') ? 'vegan' : 'vegetarian'
}
const emptyDiets = () => Object.fromEntries(Object.keys(mealChoices).map(m => [m, []]))

// Keep only known values, so an old or edited save cannot break a page.
function cleanProfile(saved) {
 const state = {step:0, meals:[], diets:emptyDiets(), conditions:[], goals:[], allergies:[], avoid:[]}
 if (!saved || typeof saved !== 'object') return state
 // Answers saved by the earlier per-person setup: keep the first person's choices.
 const from = Array.isArray(saved.people) ? {...saved.people[0], meals:saved.meals} : saved
 const list = (value, known) => Array.isArray(value) ? known.filter(k => value.includes(k)) : []
 state.meals = list(from.meals, Object.keys(mealChoices))
 for (const meal of Object.keys(mealChoices)) state.diets[meal] = list(from.diets?.[meal], Object.keys(dietTypes))
 if (state.meals.includes('smoothie')) state.diets.smoothie = [smoothieDiet(state.diets.smoothie)]
 state.conditions = list(from.conditions, Object.keys(conditions))
 state.goals = list(from.goals, Object.keys(goals))
 state.allergies = list(from.allergies, Object.keys(allergyGroups))
 state.avoid = list(from.avoid, pantry.ingredients.map(i => i.ingredient_id))
 if (Number.isInteger(saved.step) && saved.step >= 0 && !saved.people) state.step = saved.step
 return state
}
function findConflicts(state) {
 const chosen = [...state.conditions, ...state.goals]
 return conflicts.filter(c => c.all.every(k => chosen.includes(k))).map(c => ({warnOnly:!!c.warnOnly, message:c.message}))
}
function profileComplete(state) {
 return state.meals.length > 0 && state.meals.every(m => state.diets[m].length) && findConflicts(state).every(c => c.warnOnly)
}
