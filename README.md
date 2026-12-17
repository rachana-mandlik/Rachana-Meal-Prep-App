# Rachana's Meal Prep

A weekly meal-prep planner that runs in the browser with no build step and no account. Open [index.html](index.html), or install it to your phone's home screen. Answers, plans and favorites are saved only in your browser.

## Getting around

Use the bottom bar to switch between **Plan**, **Recipes**, **Groceries**, **Cook** and **Settings**. After completing setup, the home page opens the weekly plan with today selected. To update your answers, open Settings. Under Recipes, choose All recipes, My recipes or Favorites. Tap **+** to add a personal recipe.

## How it works

1. **Setup.** Choose your meals and the diet types for each: vegan, vegetarian, eggetarian or non-vegetarian. Then choose any health conditions, goals, allergies and foods to avoid. The review step shows how many recipes fit.
2. **Week plan.** Get one suggestion per diet type for each meal, Monday to Sunday. Swap any recipe or regenerate the week.
3. **Grocery list.** Ingredients for the week, grouped by aisle, with tick boxes and a copy button.
4. **Cooking plan.** Recipes grouped by prep session, with serving counts and an order for the cooking steps.
5. **All recipes and Favorites.** Browse every recipe, filter by cuisine, sort by nutrients, and save favorites.

Each recipe lists ingredients in grams and household measures, the method, times, nutrition per serving from USDA FoodData Central, and fridge, freezer and reheating instructions. Health tags are calculated from each recipe's nutrition.

## New recipe collections

[Browse the 160 additions](plan.html?new#recipes) or select **New recipes only** under Recipes. The Meal filter separates the 20 smoothies, 30 breakfasts, 30 lunch and dinner recipes, 50 takeaway-style dishes and 30 crunchy snacks. Takeaway dishes are also eligible for planned lunches and dinners. Add snacks under **Settings → Crunchy snacks**. Select **Goal → Omega-3 sources** to find ingredients such as flax, walnuts, chia and salmon. This filter identifies sources without estimating the amount of omega-3.

Each [new recipe](health/world.js) links to its inspiration on Good Food or Skinnytaste. Portions, ingredients and methods are adapted for the app. Nutrition and allergy calculations use these versions. The 35 new ingredient records use [USDA FoodData Central SR Legacy](https://fdc.nal.usda.gov/download-datasets/) per 100 g, with FDC IDs in foods.js. Nutrition is estimated and varies by brand and preparation.

Smoothies use seven distinct picks. When fewer match, remaining days stay open. Old three-pick plans keep their eligible smoothies and gain additional picks without resetting other meals. Snack portions use separate criteria in health/rules.js, including at least 3 g fiber, 4 g protein and 50 g produce, with limits of 300 kcal, 3 g saturated fat and 300 mg sodium and no added sugar. They are excluded from condition scoring.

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
