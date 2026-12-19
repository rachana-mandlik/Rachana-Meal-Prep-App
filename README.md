# Rachana's Meal Prep

A weekly meal-prep planner that runs in the browser with no build step and no account. Open [index.html](index.html), or install it to your phone's home screen. Answers, plans and favorites are saved only in your browser.

## Getting around

Use the bottom bar to switch between **Plan**, **Recipes**, **Groceries**, **Cook** and **Settings**. After completing setup, the home page opens the weekly plan with today selected. To update your answers, open Settings. Under Recipes, choose All recipes, My recipes or Favorites. Tap **+** to add a personal recipe.

## How it works

1. **Setup.** Complete the five steps under Settings. The last step shows your profile and matching dish counts before you save.
2. **Week plan.** Get a Monday to Sunday menu, including multiple courses when needed for an eating window. Swap any recipe or regenerate the week.
3. **Grocery list.** Ingredients for the week, grouped by aisle, with tick boxes and a copy button.
4. **Cooking plan.** Recipes grouped by prep session, with serving counts and an order for the cooking steps.
5. **All recipes and Favorites.** Browse every recipe, filter by cuisine, sort by nutrients, and save favorites.

Each recipe lists ingredients in grams and household measures, the method, times, nutrition per serving from USDA FoodData Central and Indian Food Composition Tables, and fridge, freezer and reheating instructions. Health tags are calculated from each recipe's nutrition.

## Personalized meal planning

1. **Basic Profile & Metrics** accepts cm or ft/in and optional weights in kg or lbs. BMI uses current weight in kg divided by height in meters squared. Comparing current and target weight sets a loss, gain or maintenance preference.
2. **Health Focus** covers pregnancy by trimester, postpartum and breastfeeding, menopause, fasting duration and one meal a day. Pregnancy overrides fasting and weight goals on every planning path. If pregnancy is selected during an edit, the old plan pauses in that tab. The same list includes hypothyroidism, anemia, insulin resistance, pre-diabetes/diabetes, high blood pressure, high cholesterol and constipation. Saved choices keep their original keys. All selected condition filters must pass on the same recipe.
3. **Health Goals** combines all selected goals. Weight loss applies per-serving protein minimums and limits for fat, saturated fat and net carbohydrates. Weight gain requires protein, an unsaturated fat source and a minimum energy contribution. The cutoffs in [matching.js](health/matching.js) are planner heuristics. The bloating screen excludes several common triggers and is not a clinical elimination diet.
4. **Which Meal Should We Plan?** includes smoothies, breakfast, lunch, dinner, snacks and a dedicated rotation of 560 soups. Select diets by meal, allergies and foods to avoid. Meal timing suggestions use the chosen fast length or group dishes into one sitting without reducing portions.
5. **Preferred Cuisine** accepts multiple choices. Over half the non-staple ingredient weight must match one selected cuisine’s pantry list. The scoring favors matching recipe styles and varies cuisines where possible. Other matches at least one favorite ingredient. The weekly planner uses the 5,192 recipes with structured nutrition, storage and prep data. Empty slots remain open when the filters cannot be satisfied.

The app keeps drafts in session storage and replaces the local profile when you create a plan. The weekly plan shows the profile, timing, recipe-specific reasons and daily totals for the servings selected. Daily totals can cover a partial day. Swaps and regeneration apply the same filters.

### Adult nutrition references

- [CDC pregnancy energy guidance](https://www.cdc.gov/maternal-infant-health/pregnancy-weight/index.html) gives typical daily increments of 0, 340 and 450 kcal across trimesters. [CDC breastfeeding guidance](https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/maternal-diet.html) gives a range of 330–400 kcal above pre-pregnancy needs. The app uses the lower and upper estimates for the first and second six months respectively. It shows a daily energy estimate only if the user enters a maintenance baseline.
- Health Canada’s [macronutrient](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-macronutrients.html), [vitamin](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-vitamins.html) and [mineral](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-elements.html) tables inform the adult references. Weight scales the protein comparison. Micronutrient references vary by life stage. Food folate is an estimate, especially for fortified foods.
- Prenatal matching emphasizes folate, iron and calcium in successive trimesters, while considering all three throughout. As a conservative rotation rule the planner leaves out seafood during pregnancy, since it cannot track servings eaten elsewhere. This is not a recommendation to avoid all fish. Food handling and individual medical needs still require care.

## Eating windows

Intermittent fasting (8, 12 or 16 hours fasted) and OMAD require an adult maintenance estimate from a clinician. Use one diet per meal type so that all courses make up one daily total. Each OMAD course is served at the same time. Multiple servings count individually in cooking instructions, groceries and nutrient estimates. The planner verifies saved menus and only offers swaps that preserve daily targets. Pregnancy disables this path, including any calorie reduction.

The [window planner](health/window.js) screens courses for a complete protein source or a pulse and grain combination, an unsaturated fat source, complex carbohydrates, fiber and micronutrients. It searches combinations of up to six servings, with at most two of a dish and one of a smoothie or snack. Each populated day checks protein, carbohydrate, fat, saturated fat, fiber, iron, calcium, magnesium, potassium, folate, vitamins B6, B12 and C, sodium, added sugar and energy. Vitamin C and produce are indicators of antioxidant-rich foods. The database does not quantify all antioxidants or essential fatty acids. Cooking losses, bioavailability, brands and unmeasured seasonings introduce uncertainty.

The app uses an adult planning range of ±5% around maintenance. The weight-loss example uses an 8% reduction capped at 250 kcal, a narrower ±2% tolerance and a 1,600 kcal floor. It skips the reduction during postpartum recovery and when a known current BMI is below 18.5. Protein uses the highest of the life-stage reference, 15% of energy and 1 g/kg if known, raised to 20% and 1.2 g/kg for loss. These are product assumptions requiring professional review. They do not establish that fasting, OMAD or a particular deficit is appropriate. Large portions, recovery, nursing, medications, age and individual requirements need clinical assessment. Whole-day matches can be unavailable, especially with very narrow filters or no dietary source of B12. The search is bounded. An open day means the planner found no combination passing every check.

## Cuisine collection

[Browse the 4,834 kitchen recipes](plan.html?bank#recipes). The original 920 are organized as follows. The [Indian collection](health/india.js) includes 18 breakfasts, 14 soups, 19 lunches and 19 dinners. The [17 other kitchens](health/global.js) each pair ten local vegetable preparations with distinct mains, grains, pulses and techniques to create 12 breakfasts, 10 soups, 14 lunches and 14 dinners. These are original recipe variations. They have not been individually kitchen-tested. Health filters and goal tags are calculated from the ingredients and portions. Each recipe in this collection must also pass its own cuisine’s ingredient majority when planning. The earlier collections remain available.

The [expanded collection](health/variety.js) adds 1,080 dishes using regional produce, preparation methods and [measured ingredient pairings](health/pairings.js). Each of the 18 named cuisines has ten additional breakfasts, lunches, dinners, soups, smoothies and crunchy snacks. With **Any diet**, a balanced maintenance profile and no additional exclusions, all ten pass **Manage Anemia**, **Manage insulin resistance**, **Reduce bloating**, **Skin and hair health** and **Increase protein intake** together. Choose **Browse all recipes that match my plan** on the weekly plan to see all eligible dishes. **Other** remains a custom ingredient search. Extra filters, including a diet or weight track, may reduce the number of matches.

[Browse the 1,080 new vegetarian recipes](plan.html?vegetarian#recipes). The [vegetarian collection](health/vegetarian.js) adds ten more dishes per meal type in each of the 18 cuisines. Each passes the same five filters together with the **Vegetarian** diet. This diet excludes meat, fish, shellfish and eggs. It allows dairy. Choose vegetarian rennet for cheese and check packaged ingredients for animal products.

[Browse the 674 high-protein vegetarian recipes](plan.html?lean#recipes). This [collection](health/lean.js) adds at least three breakfasts, four lunches, five dinners, six soups, four crunchy snacks and ten smoothies per cuisine. Each recipe passes the seven goals together for an adult profile with **Weight loss**, **Reduce bloating**, **Maintain gut health**, **Skin and hair health**, **Bone health**, **Increase protein intake** and **Manage mental health and wellbeing**. With Vegetarian selected for every meal, the full library offers at least ten options in each named cuisine and meal category for this profile, including when **Manage Hypothyroidism**, **Manage Anemia** and **Manage insulin resistance** are also selected. Additional exclusions may reduce these counts. Pregnancy still overrides the weight-loss goal.

[Browse the 1,080 prenatal vegetarian recipes](plan.html?prenatal#recipes). The [collection](health/prenatal.js) adds ten breakfasts, lunches, dinners, soups, snacks and smoothies in each named cuisine. All ten per group pass the app’s checks for **Pregnancy** in each trimester with **Manage Hypothyroidism**, **Manage Anemia** and **Manage insulin resistance** together. They also match **Reduce bloating**, **Maintain gut health**, **Skin and hair health**, **Bone health**, **Increase protein intake** and **Manage mental health and wellbeing** together. The recipes use regional ingredients, mild seasonings and nutrient data that include selenium. For example, the Turkish spinach and bulgur soup pairs leafy greens with bell peppers, yogurt and seeds.

These are estimated nutrient matches for individual servings. They do not establish clinical suitability, treat a condition or guarantee that a day meets pregnancy needs. Use pasteurized dairy, wash fresh produce and follow the preparation notes. Review individual dietary needs and medication timing with your prenatal care team.

You can choose **Vegetarian** for every meal in Step 4, including smoothies. To search the entire library, use **Diet → Vegetarian** in Recipes. Select **Collection → Prenatal vegetarian recipes** for this set or **Collection → New vegetarian recipes** for the earlier vegetarian set. Turn on **Match my Health Focus, goals and meal preferences** to apply your saved allergies and other choices. Extra exclusions or a different weight track can reduce the number of matches. Bloating triggers vary, including tolerance for soy and dairy.

Snacks have [portion-specific checks](health/rules.js). For example, the anemia filter checks for at least 2 mg of iron, 15 mg of vitamin C and 50 µg of folate. The insulin resistance filter checks for protein, fiber and limits on net carbohydrate, saturated fat and added sugar. These are recipe estimates for meal planning. They do not predict individual blood glucose or digestive responses, diagnose the cause of anemia or replace medical care.

[Indian Food Composition Tables 2017](https://www.nin.res.in/ebooks.html) records use the identifiers in foods.js via @ifct2017/compositions 2.0.9 ([license](health/IFCT-LICENSE.txt)). We convert kilojoules to kilocalories and add fiber to available carbohydrate for compatibility. Flour and pulse substitutions are estimates. Cooked moringa pods have a different nutrient profile from leaves. The existing conservative pregnancy screen retains its exclusions for moringa and bitter gourd. Lactation suggestions emphasize nutrient intake and hydration without assuming any particular food increases milk supply.

## Online recipe adaptations

[Browse the 160 additions](plan.html?new#recipes) or select **Online adaptations** under Recipes. The Meal filter separates the 20 smoothies, 30 breakfasts, 30 lunch and dinner recipes, 50 takeaway-style dishes and 30 crunchy snacks. Takeaway dishes are also eligible for planned lunches and dinners. Add snacks under **Settings → Step 4 → Snacks**. Select **Goal → Omega-3 sources** to find ingredients such as flax, walnuts, chia and salmon. This filter identifies sources without estimating the amount of omega-3.

Each [new recipe](health/world.js) links to its inspiration on Good Food or Skinnytaste. Portions, ingredients and methods are adapted for the app. Nutrition and allergy calculations use these versions. The 35 new ingredient records use [USDA FoodData Central SR Legacy](https://fdc.nal.usda.gov/download-datasets/) per 100 g, with FDC IDs in foods.js. Nutrition is estimated and varies by brand and preparation.

## Smoothies

[Browse all 803 smoothies](plan.html?smoothies#recipes). The planner draws from 778 recipes. Another 25 are available only in the library. The [smoothie collection](health/smoothies.js) uses fruit, mild greens and vegetables, dairy or plant bases, nuts, seeds, oats and optional flavorings such as ginger, mint, cocoa, citrus and Medjool dates. Recipes can use plain water for blending. Oat milk blends use rolled oats and water, left unstrained. Protein powder recipes use plain soy protein isolate and are excluded from prenatal plans.

The [cuisine filter](health/matching.js) uses fruit and herb pairings for smoothies so savory cooking ingredients stay out of drinks. The [catalog tests](tests/meal-expansion.test.js) check the permitted ingredients across all collections, including original library drinks.

Smoothies use seven distinct picks. When fewer match, remaining days stay open. Saved plans retain eligible choices in order and fill gaps up to the normal rotation size when more matching dishes become available. Fasting and OMAD plans still require full-day checks. Snack portions use separate criteria in health/rules.js, including at least 3 g fiber, 4 g protein and 50 g produce, with limits of 300 kcal, 3 g saturated fat and 300 mg sodium and no added sugar. Each snack must also pass the snack thresholds for every selected condition.

Run `node --test tests/*.test.js` to check recipe data, nutrition, weekly rotation, grocery totals and imports.

## Pictures

Every built-in recipe has its own AI-generated serving suggestion in [photos/dishes](photos/dishes). The WebP filename matches the stable catalog ID, including the `l` prefix on older recipes. Cards, weekly plans and recipe details use the same square image. Use the written recipe for ingredients, allergens and portions.

The app caches dish images as you view them. Offline, a plate icon marks dishes whose images are unavailable. Photos added to My recipes stay in your browser.

## Fonts

Fraunces, Fredoka and Nunito are included under the SIL Open Font License. See the license files in [fonts](fonts).

## Note

Recipes are checked against nutrition rules only. They have not been reviewed by a dietitian, and the app is not medical advice. Review individual nutrition needs with a qualified dietitian.

## My recipes

Open **Recipes → My recipes**. Save a link with a title, write your own recipe or paste a caption and choose **Organize text**. English headings such as “Ingredients” and “Directions” separate the lists. Review the fields before saving. Add a collection name, servings, time, notes or a dish photo. Search your cookbook and open a recipe to check off ingredients while cooking.

**Import from link** requests the HTTPS page directly without cookies. It works when the site allows cross-origin requests and publishes Recipe JSON-LD. If the site blocks access, import a saved HTML page (up to 5 MB), paste the text or keep the link as a bookmark. The app does not download videos or extract their audio. Installed web apps on devices supporting Web Share Target can also receive links and text as editable drafts.

Saved recipes and photos use IndexedDB in the current browser. Clearing site data removes them. They have no verified ingredient IDs or nutrition, so they stay outside automatic meal planning, grocery lists and allergy checks.

Run parser checks with `node --test tests/recipe-import.test.js`.
