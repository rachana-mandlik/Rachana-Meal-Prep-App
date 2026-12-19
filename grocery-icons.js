// Each line corresponds to one row of photos/groceries.webp, left to right.
// Look up by pantry ID so sorting or renaming an ingredient keeps its icon.
const groceryIcons = new Map(`
carrots tomatoes cucumber lettuce garlic ginger bell_peppers onion potatoes eggplant broccolini sweet_corn
spinach cauliflower cabbage zucchini mushrooms green_peas scallion celery radish kale sweetPotato asparagus
beetroot green_chilies french_beans bok okra squash bitter_gourd lauki turai taro tindora moringa_drumstick
apples banana avocado mango lemon lime blueberries strawberry peach pear raspberry blackberry
cherry orange watermelon papaya pomegranate apricot plum kiwi pineapple dates coconut_water plantain
basil dill mint parsley rosemary thyme cilantro curryLeaf amaranth methi ashGourd suran
quinoa rice brownRice oats buckwheat couscous sourdough_bread pita tortilla penne_pasta spaghetti noodles
blackBeans chickpeas kidney_beans white_beans black_eyed_beans red_lentils lentils toor moong edamame chia_seeds pumpkin_seeds
flax_seeds sesame_seeds sunflower_seeds walnuts almonds peanuts rice_flour wheat_flour gram_flour ragi_flour popcorn soya_chunks
milkLow greek_yogurt cheddar mozzarella feta parmesan_flakes tofu salmon canned_sardines canned_tuna chicken eggs
shrimps_prawns olive_oil soy_sauce honey coconut_milk tomato_paste tahini miso mustard olives cinnamon cardamom
cumin paprika cocoa black_pepper chili_flakes salt curry_powder turmeric_powder chili_sauce thai_green_sauce ghee ricotta
jowar bajra gavar shiitake black_rice corn_flour dalia_bulgur poha rawa paneer red_beans white_butter_beans
cheese_spread cream jalapeno pickled_cucumber unripe_mango_kairi water psyllium_husk oregano biryani_masala butter_chicken_masala chili_powder cloves
star_anise sugar tandoori_masala cooking_oil honey_mustard indian_curry_sauce mexican_sauce schezwan_sauce sesame_oil teriyaki_sauce thai_tom_yum vinegar
peanut_butter almond_butter cottage_cheese almond_milk soy_protein medjool
`.trim().split(/\s+/).map((key,i)=>['ing_'+key,i]))

function groceryIcon(id) {
 const i = groceryIcons.get(id)
 if (i === undefined) return '<span class="grocery-icon" aria-hidden="true">🛒</span>'
 const x = i % 12, y = Math.floor(i / 12)
 return `<svg class="grocery-icon" aria-hidden="true" focusable="false" viewBox="${x} ${y} 1 1"><image href="photos/groceries.webp" width="12" height="16"/></svg>`
}
