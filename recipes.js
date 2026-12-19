// Grams per serving. Ingredient preparation and USDA matches are in library.js and foods.js.
const menu = [
`Mint Chickpea & Quinoa|chickpeas120 quinoa80 cucumber80 tomato80 mint5 lemon15 pumpkin12
Chicken Avocado Crunch|chicken100 avocado65 pepper85 spinach50 corn60 lemon15 sunflower10
Beetroot Lentil & Walnut|beet100 lentils150 spinach50 walnuts18 yogurt60 dill5 lemon10
Tuna & Butter Bean|tuna85 butterBeans120 tomato90 parsley10 onion20 lemon15
Bulgur Tabbouleh with Peas|bulgur120 peas100 chickpeas70 parsley30 cucumber70 tomato80 lemon20
Sesame Prawn Slaw|prawns110 carrot90 cucumber90 quinoa90 sesame12 ginger4 soy6 lemon10
Red Bean & Corn Salsa|beans145 corn80 avocado50 jalapeno6 pepper75 onion20 lemon20
Apple Dill Chicken|chicken100 apple95 cucumber70 walnuts15 yogurt65 dill6 lemon10 spinach60
Sardine & Potato Greens|sardines85 potato150 spinach80 onion15 parsley10 lemon20
Asparagus Buckwheat Bowl|asparagus110 buckwheat130 lentils90 pumpkin15 basil6 tomato80 lemon15
Carrot Peanut Chickpeas|carrot90 chickpeas150 peanuts18 mint5 ginger3 lemon15
Lemon Chicken Couscous|chicken95 couscous110 tomato80 cucumber75 parsley12 lemon20 sesame10 peas30
Dill Butter Bean & Beet|butterBeans155 beet90 cucumber75 yogurt70 dill6 sunflower15 lemon10
Tuna & Green Bean Niçoise Style|egg50 tuna90 greenBeans110 potato120 tomato85 basil6 lemon15
Kiwi Spinach & Quinoa|kiwi90 spinach55 quinoa125 chickpeas85 walnuts15 mint5 lemon10
Prawn Avocado & Corn|prawns110 avocado70 corn80 tomato80 jalapeno5 lemon20
Two Bean Garden Salad|beans95 butterBeans95 pepper85 onion20 cucumber75 parsley10 lemon18
Ginger Chicken & Buckwheat|chicken95 buckwheat120 carrot75 spinach45 ginger4 soy6 sesame12 lemon10
Herbed Lentil Couscous|lentils130 couscous95 tomato80 pepper75 basil8 pumpkin12 lemon15
Sardine & Chickpea Mezze|sardines80 chickpeas110 cucumber80 tomato80 mint6 lemon20
Egg & Pea Raita|egg50 peas115 potato130 cucumber85 yogurt110 mint6 garlic2 lemon10
Beetroot & Red Bean Quinoa|quinoa110 beet80 carrot60 beans100 sunflower15 parsley8 lemon15
Tuna Apple & Walnut|tuna90 apple115 spinach45 walnuts15 yogurt70 dill5 cucumber65
Mushroom & Green Bean Bulgur|mushrooms100 greenBeans100 bulgur110 chickpeas95 sesame15 parsley8 lemon15
Prawn & Lentil Garden Salad|prawns95 lentils115 asparagus100 tomato80 basil6 lemon15`,
`Kiwi Mint Lassi|kiwi110 yogurt165 mint5 flax10 banana55
Banana Peanut Butter Oat Shake|banana100 peanutButter20 oats25 milk190 yogurt70
Ruby Beet & Apple|beet80 apple120 ginger4 yogurt155 flax10
Green Apple Spinach|apple120 spinach45 cucumber70 yogurt160 flax15
Mango Ginger Banana|mango65 ginger4 banana95 yogurt160 oats12
Avocado Kiwi Cream|avocado50 kiwi95 yogurt160 mint4 oats12
Pineapple & Cucumber Lassi|cucumber95 pineapple85 mint5 yogurt180 lemon10 flax11
Apple Almond Oat Shake|apple120 oats25 almondButter15 milk180 yogurt75
Pink Banana Flax|beet65 banana95 yogurt160 flax12 lemon8
Kiwi Cucumber Cooler|kiwi95 cucumber90 apple70 yogurt140 mint5
Banana Spinach Shake|spinach50 banana90 peanutButter20 yogurt155
Golden Mango & Apple|mango80 apple100 lemon10 yogurt150 oats15
Banana Coconut Water Lassi|banana95 coconutWater130 yogurt120 oats20 flax8
Beetroot Mint & Strawberry|beet60 strawberry95 mint6 lemon10 yogurt170 flax7
Kiwi Ginger Green Shake|kiwi100 spinach40 ginger3 banana60 yogurt160 oats10
Apple Avocado & Lemon|apple110 avocado55 lemon12 yogurt145 flax10
Banana Cherry Oat Shake|banana70 cherry65 oats20 milk160 yogurt70
Cocoa & Raspberry Lassi|raspberry120 banana45 cocoa6 yogurt160 flax9
Strawberry Beet & Ginger|beet70 strawberry60 apple75 ginger4 yogurt150
Minty Mango & Cucumber|mango95 cucumber95 mint6 yogurt160 lemon12
Kiwi Apple Oat Shake|kiwi90 apple80 oats25 yogurt155 flax12
Green Avocado Lassi|avocado60 spinach45 cucumber75 mint5 lemon12 yogurt160
Banana & Blueberry Oat Shake|banana95 blueberries65 oats15 milk160 yogurt75
Apple Peanut Butter & Ginger|apple115 peanutButter18 ginger3 milk180 yogurt75 oats15
Beetroot Kiwi Swirl|kiwi95 beet65 banana55 flax10 yogurt155`,
`Apple Walnut Overnight Oats|oats45 milk90 yogurt100 apple110 walnuts15 flax8
Spinach Gram Flour Chilla|besan65 spinach50 onion25 yogurt90 mint5
Sardine Avocado Toast|bread70 sardines75 avocado55 lemon12 tomato70
Kiwi Pumpkin Seed Parfait|yogurt200 kiwi110 pumpkin18 oats30
Pea & Carrot Dalia|bulgur150 peas100 carrot65 ginger4 peanuts15 yogurt80
Chickpea Dill Toast|bread70 chickpeas105 yogurt55 dill5 cucumber60 lemon10
Banana Peanut Overnight Oats|oats45 milk90 yogurt100 banana95 peanuts18
Tuna Cucumber Toast|bread70 tuna85 yogurt45 cucumber65 dill5 avocado50
Beet & Sesame Chilla|besan65 beet65 ginger4 sesame10 yogurt85
Apple Quinoa Breakfast Bowl|quinoa130 apple110 yogurt150 pumpkin16
Mushroom & Egg Dalia|egg50 bulgur155 mushrooms110 spinach50 garlic3 sunflower15 yogurt95
Chicken & Basil Toast|bread75 chicken85 tomato70 basil5 yogurt45 avocado45
Banana Flax Buckwheat|buckwheat135 banana90 yogurt150 flax12 walnuts12
Corn & Pepper Chilla|besan65 corn55 pepper50 jalapeno5 yogurt80
Egg & Pea Smash|egg50 bread75 avocado50 peas100 mint5 lemon12 pumpkin12
Kiwi Banana Overnight Oats|oats45 yogurt160 banana60 kiwi85 sesame12
Sardine & White Bean Toast|bread70 sardines65 butterBeans80 parsley6 lemon12
Red Bean & Egg Hash|egg50 beans110 potato110 pepper75 onion30 yogurt65 jalapeno5
Carrot Apple Bircher|oats45 carrot50 apple85 yogurt165 sunflower15
Tomato Basil Chilla|besan65 tomato55 onion20 basil6 yogurt90
Lentil Quinoa Breakfast Pan|quinoa100 lentils100 spinach50 tomato75 garlic3 sesame12
Chicken & Pea Hash|chicken80 peas80 potato105 onion25 ginger4 spinach45
Banana Coconut Quinoa Pot|quinoa125 banana85 yogurt145 coconut25 pumpkin15
Zucchini Gram Flour Chilla|besan65 zucchini85 garlic3 dill5 yogurt90
Apple Kiwi Buckwheat Pot|buckwheat130 yogurt160 apple75 kiwi75 walnuts15`,
`Ginger Chicken Quinoa|chicken110 quinoa135 pepper90 zucchini95 ginger6 soy7 sesame12
Spinach & Lentil Dalia|lentils145 bulgur125 spinach80 tomato100 garlic4 pumpkin15
Garlic Prawn Couscous|prawns125 couscous145 asparagus110 tomato95 garlic5 lemon18 parsley10
Red Bean & Corn Skillet|beans160 quinoa110 pepper90 corn65 paste20 jalapeno6 avocado45
Chicken Mushroom Buckwheat|chicken110 mushrooms120 buckwheat155 spinach60 garlic5 yogurt60
Butter Bean Tomato Stew|butterBeans180 tomato140 carrot75 paste20 garlic5 basil8 bread60
Sardine Pepper Bulgur|sardines90 bulgur155 pepper100 spinach55 onion30 lemon15
Peanut Chickpea & Green Beans|chickpeas150 greenBeans120 carrot70 peanuts22 soy6 ginger5 lemon15
Ginger Coconut Prawns|prawns120 quinoa130 zucchini100 peas70 coconut45 ginger5
Tuna & Lentil Tomato Pot|tuna85 lentils135 tomato120 onion30 garlic4 paste20 parsley8
Chickpea Spinach Couscous|chickpeas150 couscous125 spinach65 pepper80 garlic4 lemon15 sesame12
Chicken & Asparagus Dalia|chicken110 asparagus125 bulgur145 peas75 dill6 yogurt65
Beetroot Butter Bean Buckwheat|butterBeans145 buckwheat145 beet95 spinach55 walnuts15 lemon15
Prawn & Peanut Quinoa|prawns115 quinoa125 carrot85 greenBeans105 peanuts20 soy7 garlic4
Lentil Potato Coconut Stew|lentils160 potato130 tomato90 spinach60 coconut40 ginger5
Chicken Red Bean Chili|chicken90 beans120 corn60 tomato110 paste20 jalapeno7 onion30
Basil Mushroom Quinoa|quinoa145 mushrooms120 peas115 basil8 garlic4 pumpkin18
Sardine & Zucchini Couscous|sardines95 couscous135 zucchini120 tomato90 garlic4 parsley8 peas40
Ginger Sesame Two Bean Bowl|beans100 butterBeans100 carrot80 spinach65 sesame18 ginger5 soy6
Chicken Peanut Sweetcorn|chicken105 corn100 buckwheat120 pepper90 peanuts18 ginger5 lemon12
Lentil & Asparagus Pilaf|lentils135 quinoa130 asparagus115 onion30 mint6 yogurt75
Tuna Potato & Pea Hash|tuna100 potato160 peas95 tomato85 garlic4 dill6
Coconut Chickpea Dalia|chickpeas135 bulgur125 zucchini100 spinach65 coconut40 ginger5
Prawn Tomato Butter Beans|prawns110 butterBeans130 tomato125 paste20 basil7 garlic4 bread55
Garlic Red Bean Buckwheat|beans145 buckwheat140 mushrooms105 pepper85 garlic5 sunflower18`
]
