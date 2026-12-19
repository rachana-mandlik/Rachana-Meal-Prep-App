// One serving per row, in grams. Retain the IDs of compatible blends.
// New regional blends use z instead of reusing retired m IDs in saved plans.
;(() => {
 const kitchens = new Map(regionalRecipes.kitchens.map(([code,style])=>[code,style]))
 const editions = {v:'vegetarian',g:'lean',p:'prenatal'}
 const rows = `
h400|Frozen banana & peanut butter oat shake|banana110 peanutButter30 oats35 yogurt200 flax8 water100
h401|Kiwi & strawberry cloud|kiwi90 strawberry90 cauliflower45 yogurt150 almondMilk100
h402|Pineapple & mango oat milk smoothie|pineapple100 mango85 oats25 water180 ginger3
h403|Kiwi & kale lemonade|kiwi90 kale30 banana65 lemon10 coconutWater150
h404|Apple & ginger breakfast smoothie|apple130 ginger4 yogurt140 oats20 milkLow90
h405|Ruby beet & raspberry smoothie|beet55 raspberry90 banana55 yogurt150 water100
h406|Blueberry almond oat smoothie|blueberries100 oats25 almondButter15 almondMilk200
h407|Banana & cocoa protein shake|banana90 soyProtein20 almondMilk200 cocoa7
h408|Apple & almond butter shake|apple100 almondButter20 oats20 milkLow180
h409|Kiwi & avocado green smoothie|kiwi95 avocado40 spinach30 coconutWater170
h410|Banana & avocado oat cream|banana100 avocado45 oats15 yogurt120 water120
h411|Ginger & beetroot berry cooler|ginger3 beet60 strawberry100 lemon10 water130
h412|Peanut butter cocoa shake|peanutButter25 cocoa8 yogurt150 banana60 milkLow120
h413|Banana & cottage cheese smoothie|banana110 cottage100 milkLow100 oats15
h414|Pineapple & strawberry sunrise|pineapple100 strawberry90 coconutWater150 lime10
h415|Pineapple & ginger green smoothie|pineapple120 ginger3 spinach45 almondMilk160
h416|Kiwi & blueberry protein shake|kiwi90 blueberries70 soyProtein18 coconutWater150
h417|Raspberry & chia oat milk smoothie|raspberry95 chia10 oats20 water180 banana65
h418|Peanut butter & berry shake|peanutButter20 raspberry75 banana55 almondMilk180
h419|Coconut water & mango refresher|coconutWater150 mango110 mint4 lime10
h420|Pineapple kale & peach smoothie|pineapple90 kale30 peach90 coconutWater150
h421|Banana & Medjool date shake|banana75 medjool20 almondMilk200 peanutButter15
h422|Blueberry beet & ginger cooler|blueberries100 beet55 ginger3 lemon10 water160
h423|Apple cucumber & mint smoothie|apple100 cucumber80 mint4 lemon10 coconutWater100
h424|Pineapple ginger & coconut water cooler|pineapple120 ginger4 coconutWater150 lime10
h425|Peanut butter apple & date shake|peanutButter20 apple85 medjool18 oats15 water180
h426|Avocado kiwi & basil smoothie|avocado45 kiwi80 basil3 coconutWater160
h427|Frozen mango & zucchini smoothie|mango125 zucchini55 lime10 banana55 coconutWater120
h428|Chilled cherry & almond oat milk shake|cherry110 almondButter15 oats25 water190
gUSz01|Strawberry & cherry yogurt smoothie with oats|strawberry75 cherry45 spinach55 yogurt165 almondMilk90 flax15 oats15
gUSz02|Raspberry & peach yogurt smoothie with oats|raspberry85 peach55 spinach75 yogurt135 water110 flax16 oats15
gUSz03|Banana & raspberry yogurt smoothie with oats|banana55 raspberry45 spinach65 yogurt165 water90 flax16 oats15
gUSz04|Blueberry & peach yogurt smoothie with basil|blueberries75 peach45 spinach75 basil4 yogurt150 almondMilk125 flax12
gUSz05|Banana & cherry yogurt smoothie with lemon|banana55 cherry55 spinach65 lemon10 yogurt165 water90 flax12 avocado25
gUSz06|Strawberry & blueberry yogurt smoothie with spinach|strawberry85 blueberries45 spinach55 yogurt180 water125 flax18
gUSz07|Strawberry & raspberry yogurt smoothie with oats|strawberry105 raspberry45 spinach45 yogurt180 water90 flax15 oats15
gUSz08|Banana & pineapple yogurt smoothie with lime|banana55 pineapple45 spinach65 lime10 yogurt150 milkLow110 flax16
gUSz09|Peach & kiwi yogurt smoothie with zucchini|peach105 kiwi55 spinach65 yogurt135 milkLow90 flax16 zucchini35
gUSz10|Blueberry & raspberry yogurt smoothie with cocoa|blueberries75 raspberry55 spinach45 cocoa8 yogurt135 water125 flax10 oats15
pUSz01|Blueberry & banana yogurt smoothie with peanut butter|blueberries85 banana40 spinach65 yogurt150 water110 flax15 peanutButter12
pUSz02|Cherry & raspberry yogurt smoothie with almond butter|cherry105 raspberry45 spinach65 yogurt135 milkLow90 flax15 almondButter10
pUSz03|Peach & pineapple yogurt smoothie with ginger|peach85 pineapple65 spinach55 ginger3 yogurt165 milkLow90 flax18 almondButter10
pUSz04|Strawberry & mango yogurt smoothie with lime|strawberry75 mango45 spinach45 lime10 yogurt180 almondMilk90 flax18
pUSz05|Cherry & blueberry yogurt smoothie with beetroot|cherry75 blueberries45 spinach75 beet35 yogurt180 water90 flax12
pUSz06|Strawberry & peach yogurt smoothie with avocado|strawberry85 peach55 spinach65 yogurt135 milkLow125 flax10 avocado25
pUSz07|Banana & kiwi yogurt smoothie with spinach|banana55 kiwi45 spinach65 yogurt180 water110 flax18
pUSz08|Raspberry & mango yogurt smoothie with zucchini|raspberry85 mango65 spinach65 yogurt135 milkLow90 flax10 zucchini35
pUSz09|Strawberry & pineapple yogurt smoothie with oats|strawberry105 pineapple55 kale40 yogurt165 almondMilk90 flax18 oats15
pUSz10|Blueberry & kiwi yogurt smoothie with avocado|blueberries85 kiwi45 spinach75 yogurt165 water90 flax12 avocado25
vUSz01|Strawberry & banana yogurt smoothie with peanut butter|strawberry85 banana40 spinach55 yogurt180 milkLow125 chia10 peanutButter12
vUSz02|Peach & cherry yogurt smoothie with lemon|peach95 cherry45 spinach65 lemon10 yogurt150 water90 flax12 oats15
vUSz03|Raspberry & pineapple yogurt smoothie with ginger|raspberry75 pineapple65 spinach55 ginger3 yogurt165 almondMilk110 chia10 oats15
vUSz04|Banana & mango yogurt smoothie with lime|banana55 mango55 spinach75 lime10 yogurt165 water125 chia16
vUSz05|Strawberry & kiwi yogurt smoothie with almond butter|strawberry105 kiwi45 spinach65 yogurt150 milkLow125 flax15 almondButter10
vUSz06|Peach & mango yogurt smoothie with spinach|peach95 mango45 spinach65 yogurt165 milkLow90 flax15
vUSz07|Raspberry & kiwi yogurt smoothie with avocado|raspberry95 kiwi65 spinach55 yogurt165 water90 chia12 avocado25
vUSz08|Peach & banana yogurt smoothie with peanut butter|peach95 banana40 spinach75 yogurt165 almondMilk90 flax12 peanutButter12
vUSz09|Cherry & blueberry yogurt smoothie with lemon|cherry75 blueberries65 spinach65 lemon10 yogurt150 almondMilk90 chia16
vUSz10|Cherry & strawberry yogurt smoothie with cocoa|cherry85 strawberry55 spinach35 cocoa8 yogurt180 water90 flax10
fUSz01|Raspberry & mango protein shake with kale|raspberry75 mango45 kale40 soyProtein18 water200 chia18
fUSz02|Blueberry & peach protein shake with kale|blueberries75 peach45 kale40 soyProtein18 water200 chia12
fUSz03|Banana & cherry protein shake with kale|banana55 cherry55 kale30 soyProtein22 water200 chia16
fUSz04|Raspberry & pineapple protein shake with kale|raspberry95 pineapple65 kale40 soyProtein18 water160 flax18
fUSz05|Blueberry & kiwi protein shake with ground flax|blueberries105 kiwi55 soyProtein18 water160 flax18
fUSz06|Strawberry & mango protein shake with chia|strawberry105 mango65 soyProtein20 water200 chia15
fUSz07|Banana & peach protein shake with peanut butter|banana55 peach65 kale40 soyProtein22 water200 chia10 peanutButter12
fUSz08|Raspberry & cherry protein shake with chia|raspberry105 cherry55 soyProtein22 water200 chia15
fUSz09|Strawberry & pineapple protein shake with oats|strawberry85 pineapple65 soyProtein22 water160 flax12 oats15
fUSz10|Peach & mango protein shake with kale|peach105 mango55 kale30 soyProtein20 water200 chia10
gASz01|Banana & mango yogurt smoothie with lime|banana55 mango45 spinach75 lime10 yogurt165 water125 flax12
gASz02|Pineapple & peach yogurt smoothie with cucumber|pineapple75 peach55 spinach45 cucumber45 yogurt150 water90 flax10 oats15
gASz03|Banana & kiwi yogurt smoothie with ginger|banana55 kiwi65 spinach75 ginger3 yogurt180 water125 flax12
gASz04|Pineapple & mango yogurt smoothie with ginger|pineapple95 mango45 spinach55 ginger3 yogurt135 coconutWater90 flax16
gASz05|Kiwi & peach yogurt smoothie with lime|kiwi105 peach55 spinach65 lime10 yogurt135 almondMilk90 flax18 zucchini35
gASz06|Mango & raspberry yogurt smoothie with cucumber|mango85 raspberry55 spinach35 cucumber45 yogurt150 coconutWater125 flax18
gASz07|Banana & pineapple yogurt smoothie with cucumber|banana55 pineapple45 spinach75 cucumber45 yogurt135 water110 flax15 zucchini35
gASz08|Kiwi & blueberry yogurt smoothie with lime|kiwi95 blueberries65 spinach75 lime10 yogurt165 water90 flax10
gASz09|Peach & strawberry yogurt smoothie with ginger|peach85 strawberry65 spinach75 ginger3 yogurt165 milkLow90 flax16
gASz10|Banana & strawberry yogurt smoothie with spinach|banana55 strawberry45 spinach75 yogurt135 milkLow110 flax12
pASz01|Mango & peach yogurt smoothie with ginger|mango95 peach45 spinach55 ginger3 yogurt135 almondMilk110 flax18
pASz02|Pineapple & raspberry yogurt smoothie with lime|pineapple95 raspberry55 spinach75 lime10 yogurt135 water90 flax15
pASz03|Kiwi & strawberry yogurt smoothie with zucchini|kiwi105 strawberry45 spinach65 yogurt150 coconutWater90 flax18 zucchini35
pASz04|Peach & cherry yogurt smoothie with avocado|peach105 cherry55 spinach65 yogurt135 milkLow90 flax10 avocado25
pASz05|Banana & blueberry yogurt smoothie with cocoa|banana55 blueberries65 spinach75 cocoa8 yogurt135 water90 flax18
pASz06|Kiwi & raspberry yogurt smoothie with oats|kiwi85 raspberry55 spinach45 yogurt165 almondMilk90 flax16 oats15
pASz07|Pineapple & strawberry yogurt smoothie with cucumber|pineapple75 strawberry45 spinach55 cucumber45 yogurt165 water90 flax15 oats15
pASz08|Banana & cherry yogurt smoothie with ginger|banana55 cherry65 spinach75 ginger3 yogurt150 water90 flax15
pASz09|Peach & raspberry yogurt smoothie with almond butter|peach85 raspberry55 spinach45 yogurt165 milkLow110 flax15 almondButter10
pASz10|Mango & kiwi yogurt smoothie with cucumber|mango75 kiwi45 spinach65 cucumber45 yogurt165 milkLow90 flax15 almondButter10
vASz01|Peach & blueberry yogurt smoothie with beetroot|peach75 blueberries45 spinach75 beet35 yogurt165 water90 chia12
vASz02|Banana & raspberry yogurt smoothie with basil|banana55 raspberry55 spinach75 basil4 yogurt150 milkLow110 flax15 avocado25
vASz03|Pineapple & kiwi yogurt smoothie with avocado|pineapple75 kiwi45 spinach75 yogurt180 almondMilk90 chia18 avocado25
vASz04|Mango & strawberry yogurt smoothie with avocado|mango105 strawberry55 spinach65 yogurt135 water110 chia18 avocado25
vASz05|Banana & peach yogurt smoothie with lemon|banana55 peach65 spinach75 lemon10 yogurt150 water90 flax18 avocado25
vASz06|Mango & pineapple yogurt smoothie with zucchini|mango75 pineapple45 spinach55 yogurt180 water90 chia18 zucchini35
vASz07|Peach & cherry yogurt smoothie with spinach|peach85 cherry65 spinach75 yogurt135 milkLow90 chia16
vASz08|Kiwi & raspberry yogurt smoothie with lime|kiwi85 raspberry65 spinach55 lime10 yogurt150 milkLow125 chia18
vASz09|Mango & raspberry yogurt smoothie with almond butter|mango75 raspberry55 spinach65 yogurt180 milkLow90 chia12 almondButter10
vASz10|Banana & blueberry yogurt smoothie with lemon|banana55 blueberries65 spinach55 lemon10 yogurt165 water110 chia18 peanutButter12
fASz01|Pineapple & kiwi protein shake with chia|pineapple75 kiwi45 soyProtein22 water200 chia18
fASz02|Mango & strawberry protein shake with cucumber|mango105 strawberry65 cucumber45 soyProtein22 water160 flax16 oats15
fASz03|Kiwi & blueberry protein shake with lime|kiwi105 blueberries65 lime10 soyProtein18 water180 chia15
fASz04|Pineapple & banana protein shake with chia|pineapple95 banana40 soyProtein20 water200 chia18
fASz05|Peach & pineapple protein shake with oats|peach95 pineapple65 soyProtein22 water180 chia16 oats15
fASz06|Kiwi & mango protein shake with ground flax|kiwi85 mango65 soyProtein18 water200 flax16
fASz07|Banana & peach protein shake with kale|banana55 peach65 kale40 soyProtein20 water180 chia10
fASz08|Pineapple & raspberry protein shake with ginger|pineapple105 raspberry55 ginger3 soyProtein20 water160 chia15
fASz09|Mango & peach protein shake with almond butter|mango105 peach55 soyProtein22 water160 chia15 almondButter10
fASz10|Pineapple & strawberry protein shake with lime|pineapple105 strawberry65 lime10 soyProtein22 water180 chia10 oats15
gCBz01|Pineapple & mango yogurt smoothie with lime|pineapple75 mango45 spinach75 lime10 yogurt165 almondMilk90 flax16 zucchini35
gCBz02|Banana & mango yogurt smoothie with ginger|banana55 mango65 spinach65 ginger3 yogurt180 water125 flax18
gCBz03|Banana & pineapple yogurt smoothie with avocado|banana55 pineapple55 spinach75 yogurt165 water125 flax10 avocado25
gCBz04|Mango & raspberry yogurt smoothie with ginger|mango85 raspberry55 spinach65 ginger3 yogurt135 water125 flax16
gCBz05|Pineapple & peach yogurt smoothie with lime|pineapple75 peach55 spinach55 lime10 yogurt150 water90 flax15 oats15
gCBz06|Banana & kiwi yogurt smoothie with lime|banana55 kiwi55 spinach65 lime10 yogurt135 coconutWater90 flax15 zucchini35
gCBz07|Pineapple & strawberry yogurt smoothie with avocado|pineapple85 strawberry45 spinach75 yogurt135 water125 flax10 avocado25
gCBz08|Mango & kiwi yogurt smoothie with ginger|mango95 kiwi55 spinach75 ginger3 yogurt135 water110 flax10 avocado25
gCBz09|Banana & blueberry yogurt smoothie with spinach|banana55 blueberries55 spinach75 yogurt150 milkLow90 flax15
gCBz10|Mango & strawberry yogurt smoothie with oats|mango75 strawberry45 spinach65 yogurt135 water125 flax12 oats15
pCBz01|Banana & raspberry yogurt smoothie with avocado|banana55 raspberry55 spinach65 yogurt180 almondMilk110 flax12 avocado25
pCBz02|Pineapple & kiwi yogurt smoothie with almond butter|pineapple105 kiwi45 spinach75 yogurt165 almondMilk90 flax16 almondButter10
pCBz03|Mango & peach yogurt smoothie with lime|mango75 peach65 spinach65 lime10 yogurt165 water110 flax18
pCBz04|Banana & cherry yogurt smoothie with cocoa|banana55 cherry65 spinach75 cocoa8 yogurt150 water110 flax12
pCBz05|Pineapple & raspberry yogurt smoothie with ginger|pineapple75 raspberry45 spinach45 ginger3 yogurt165 almondMilk90 flax18
pCBz06|Banana & strawberry yogurt smoothie with avocado|banana55 strawberry45 spinach55 yogurt165 almondMilk125 flax12 avocado25
pCBz07|Banana & peach yogurt smoothie with lime|banana55 peach45 spinach75 lime10 yogurt180 water125 flax18
pCBz08|Pineapple & strawberry yogurt smoothie with zucchini|pineapple75 strawberry65 spinach45 yogurt150 coconutWater110 flax18 zucchini35
pCBz09|Mango & raspberry yogurt smoothie with cucumber|mango85 raspberry45 spinach65 cucumber45 yogurt135 water90 flax15 almondButter10
pCBz10|Banana & blueberry yogurt smoothie with basil|banana55 blueberries45 spinach75 basil4 yogurt165 water90 flax18
vCBz01|Pineapple & peach yogurt smoothie with spinach|pineapple105 peach45 spinach55 yogurt150 water90 chia16
vCBz02|Mango & peach yogurt smoothie with avocado|mango105 peach55 spinach65 yogurt150 almondMilk90 chia18 avocado25
vCBz03|Pineapple & kiwi yogurt smoothie with ginger|pineapple75 kiwi55 spinach45 ginger3 yogurt150 coconutWater125 chia18
vCBz04|Banana & peach yogurt smoothie with lemon|banana55 peach65 spinach75 lemon10 yogurt135 water90 chia16 peanutButter12
vCBz05|Mango & kiwi yogurt smoothie with spinach|mango105 kiwi55 spinach75 yogurt135 water110 chia10
vCBz06|Pineapple & raspberry yogurt smoothie with avocado|pineapple85 raspberry55 spinach35 yogurt180 water110 chia15 avocado25
vCBz07|Mango & strawberry yogurt smoothie with ginger|mango105 strawberry45 spinach75 ginger3 yogurt165 milkLow90 chia10
vCBz08|Banana & strawberry yogurt smoothie with cocoa|banana55 strawberry55 spinach65 cocoa8 yogurt165 milkLow90 flax16 avocado25
vCBz09|Banana & raspberry yogurt smoothie with almond butter|banana55 raspberry65 kale40 yogurt165 milkLow125 chia18 almondButter10
vCBz10|Mango & pineapple yogurt smoothie with zucchini|mango85 pineapple45 spinach65 yogurt150 almondMilk110 chia15 zucchini35
fCBz01|Banana & kiwi protein shake with peanut butter|banana55 kiwi55 kale40 soyProtein22 coconutWater160 chia10 peanutButter12
fCBz02|Mango & banana protein shake with chia|mango105 banana40 soyProtein22 coconutWater200 chia18
fCBz03|Pineapple & banana protein shake with ground flax|pineapple85 banana40 soyProtein18 coconutWater200 flax15
fCBz04|Mango & peach protein shake with kale|mango105 peach65 kale30 soyProtein18 coconutWater160 flax18
fCBz05|Pineapple & raspberry protein shake with chia|pineapple95 raspberry45 soyProtein18 coconutWater180 chia18
fCBz06|Mango & strawberry protein shake with ground flax|mango85 strawberry45 soyProtein18 coconutWater160 flax12
fCBz07|Pineapple & kiwi protein shake with cucumber|pineapple75 kiwi55 cucumber45 soyProtein20 coconutWater160 flax16
fCBz08|Mango & raspberry protein shake with oats|mango95 raspberry45 soyProtein22 coconutWater160 flax16 oats15
fCBz09|Pineapple & strawberry protein shake with lime|pineapple105 strawberry55 kale30 lime10 soyProtein22 coconutWater180 flax12
fCBz10|Mango & kiwi protein shake with cucumber|mango85 kiwi45 cucumber45 soyProtein20 coconutWater200 flax16 zucchini35
gCNz01|Kiwi & peach yogurt smoothie with ginger|kiwi75 peach65 spinach65 ginger3 yogurt135 water90 flax16 oats15
gCNz02|Mango & strawberry yogurt smoothie with cucumber|mango75 strawberry45 spinach35 cucumber45 yogurt135 water90 flax16 oats15
gCNz03|Strawberry & peach yogurt smoothie with ginger|strawberry75 peach45 spinach45 ginger3 yogurt165 water125 flax16 oats15
gCNz04|Mango & raspberry yogurt smoothie with cucumber|mango85 raspberry45 spinach75 cucumber45 yogurt150 milkLow90 flax12
gCNz05|Kiwi & pineapple yogurt smoothie with ginger|kiwi105 pineapple45 spinach55 ginger3 yogurt150 milkLow90 flax18
gCNz06|Strawberry & pineapple yogurt smoothie with cucumber|strawberry75 pineapple45 spinach55 cucumber45 yogurt135 coconutWater110 flax18 oats15
gCNz07|Peach & blueberry yogurt smoothie with ginger|peach95 blueberries65 spinach75 ginger3 yogurt165 water90 flax12
gCNz08|Mango & kiwi yogurt smoothie with spinach|mango85 kiwi55 spinach65 yogurt150 almondMilk90 flax18
gCNz09|Peach & cherry yogurt smoothie with lemon|peach85 cherry45 spinach65 lemon10 yogurt165 milkLow125 flax18
gCNz10|Strawberry & banana yogurt smoothie with oats|strawberry75 banana40 spinach75 yogurt150 water110 flax15 oats15
pCNz01|Kiwi & banana yogurt smoothie with zucchini|kiwi75 banana40 spinach65 yogurt135 water90 flax12 zucchini35
pCNz02|Mango & banana yogurt smoothie with cucumber|mango85 banana40 spinach55 cucumber45 yogurt150 water90 flax16 almondButter10
pCNz03|Strawberry & cherry yogurt smoothie with cocoa|strawberry105 cherry55 spinach75 cocoa8 yogurt135 milkLow110 flax18
pCNz04|Peach & raspberry yogurt smoothie with avocado|peach85 raspberry65 spinach55 yogurt165 milkLow90 flax15 avocado25
pCNz05|Kiwi & blueberry yogurt smoothie with ginger|kiwi75 blueberries45 spinach65 ginger3 yogurt135 milkLow125 flax10 almondButter10
pCNz06|Mango & pineapple yogurt smoothie with almond butter|mango85 pineapple45 spinach55 yogurt165 water110 flax15 almondButter10
pCNz07|Strawberry & blueberry yogurt smoothie with basil|strawberry85 blueberries55 spinach65 basil4 yogurt135 water125 flax16 almondButter10
pCNz08|Peach & banana yogurt smoothie with beetroot|peach105 banana40 spinach65 beet35 yogurt150 almondMilk90 flax16
pCNz09|Kiwi & raspberry yogurt smoothie with spinach|kiwi75 raspberry65 spinach65 yogurt180 almondMilk90 flax16
pCNz10|Strawberry & raspberry yogurt smoothie with oats|strawberry95 raspberry55 spinach35 yogurt150 milkLow110 flax10 oats15
vCNz01|Mango & peach yogurt smoothie with zucchini|mango85 peach45 spinach55 yogurt135 coconutWater125 flax15 zucchini35
vCNz02|Kiwi & strawberry yogurt smoothie with avocado|kiwi85 strawberry45 spinach55 yogurt135 coconutWater125 chia16 avocado25
vCNz03|Peach & pineapple yogurt smoothie with ginger|peach85 pineapple45 spinach45 ginger3 yogurt180 coconutWater125 flax18
vCNz04|Mango & banana yogurt smoothie with peanut butter|mango75 banana40 spinach65 yogurt180 almondMilk125 chia12 peanutButter12
vCNz05|Kiwi & raspberry yogurt smoothie with lime|kiwi95 raspberry55 spinach75 lime10 yogurt165 almondMilk90 flax12
vCNz06|Strawberry & blueberry yogurt smoothie with cocoa|strawberry85 blueberries55 spinach75 cocoa8 yogurt135 milkLow110 flax16
vCNz07|Mango & raspberry yogurt smoothie with almond butter|mango95 raspberry45 spinach45 yogurt180 almondMilk110 chia12 almondButter10
vCNz08|Peach & blueberry yogurt smoothie with basil|peach75 blueberries55 spinach75 basil4 yogurt150 water110 chia10 oats15
vCNz09|Kiwi & banana yogurt smoothie with lime|kiwi85 banana40 spinach55 lime10 yogurt135 almondMilk90 chia10 peanutButter12
vCNz10|Strawberry & cherry yogurt smoothie with lemon|strawberry95 cherry65 spinach65 lemon10 yogurt135 milkLow90 flax16 avocado25
fCNz01|Mango & pineapple protein shake with almond butter|mango105 pineapple45 soyProtein22 water180 flax18 almondButter10
fCNz02|Peach & kiwi protein shake with kale|peach75 kiwi55 kale30 soyProtein18 water180 chia10
fCNz03|Mango & kiwi protein shake with chia|mango95 kiwi65 soyProtein22 water160 chia15
fCNz04|Strawberry & pineapple protein shake with cucumber|strawberry105 pineapple55 spinach45 cucumber45 soyProtein18 water200 flax16 almondButter10
fCNz05|Strawberry & banana protein shake with peanut butter|strawberry95 banana40 soyProtein18 water200 flax16 peanutButter12
fCNz06|Mango & peach protein shake with chia|mango95 peach55 soyProtein22 water180 chia18
fCNz07|Kiwi & blueberry protein shake with cucumber|kiwi85 blueberries55 cucumber45 soyProtein18 water200 chia12
fCNz08|Peach & strawberry protein shake with ground flax|peach75 strawberry55 soyProtein20 water160 flax18
fCNz09|Kiwi & pineapple protein shake with ginger|kiwi95 pineapple55 ginger3 soyProtein20 water200 chia16
fCNz10|Strawberry & raspberry protein shake with cocoa|strawberry105 raspberry55 cocoa8 soyProtein20 water200 chia18
gEUz01|Peach & strawberry yogurt smoothie with oats|peach75 strawberry65 spinach55 yogurt150 water125 flax15 oats15
gEUz02|Raspberry & cherry yogurt smoothie with beetroot|raspberry105 cherry45 spinach35 beet35 yogurt165 water90 flax16
gEUz03|Blueberry & raspberry yogurt smoothie with oats|blueberries95 raspberry55 spinach55 yogurt135 water125 flax15 oats15
gEUz04|Cherry & peach yogurt smoothie with beetroot|cherry75 peach45 spinach75 beet35 yogurt135 milkLow125 flax18
gEUz05|Strawberry & blueberry yogurt smoothie with oats|strawberry105 blueberries45 spinach45 yogurt135 almondMilk110 flax15 oats15
gEUz06|Raspberry & peach yogurt smoothie with beetroot|raspberry85 peach55 spinach55 beet35 yogurt135 water110 flax12 oats15
gEUz07|Strawberry & kiwi yogurt smoothie with lime|strawberry75 kiwi55 spinach35 lime10 yogurt180 coconutWater90 flax15 oats15
gEUz08|Blueberry & cherry yogurt smoothie with cocoa|blueberries85 cherry65 spinach75 cocoa8 yogurt135 water90 flax15
gEUz09|Peach & pineapple yogurt smoothie with ginger|peach95 pineapple65 spinach75 ginger3 yogurt165 milkLow90 flax12
gEUz10|Blueberry & banana yogurt smoothie with spinach|blueberries105 banana40 spinach75 yogurt150 almondMilk125 flax10
pEUz01|Strawberry & mango yogurt smoothie with zucchini|strawberry85 mango55 spinach55 yogurt135 water125 flax15 zucchini35
pEUz02|Raspberry & pineapple yogurt smoothie with oats|raspberry75 pineapple45 spinach75 yogurt150 milkLow90 flax18 oats15
pEUz03|Cherry & strawberry yogurt smoothie with avocado|cherry75 strawberry45 spinach55 yogurt135 water90 flax15 avocado25
pEUz04|Raspberry & banana yogurt smoothie with peanut butter|raspberry95 banana40 spinach45 yogurt135 milkLow90 flax18 peanutButter12
pEUz05|Blueberry & kiwi yogurt smoothie with cucumber|blueberries75 kiwi45 spinach55 cucumber45 yogurt135 milkLow90 flax18
pEUz06|Peach & mango yogurt smoothie with almond butter|peach85 mango55 spinach55 yogurt135 milkLow110 flax18 almondButter10
pEUz07|Cherry & banana yogurt smoothie with lemon|cherry95 banana40 spinach65 lemon10 yogurt135 water90 flax16 almondButter10
pEUz08|Blueberry & peach yogurt smoothie with beetroot|blueberries85 peach55 spinach65 beet35 yogurt135 water110 flax10
pEUz09|Raspberry & mango yogurt smoothie with lime|raspberry75 mango55 spinach45 lime10 yogurt180 milkLow110 flax18
pEUz10|Strawberry & pineapple yogurt smoothie with ginger|strawberry95 pineapple55 spinach75 ginger3 yogurt180 water90 flax16
vEUz01|Raspberry & kiwi yogurt smoothie with avocado|raspberry95 kiwi55 kale40 yogurt165 milkLow110 chia18 avocado25
vEUz02|Strawberry & banana yogurt smoothie with cocoa|strawberry85 banana40 cocoa8 yogurt150 almondMilk110 chia16 avocado25
vEUz03|Peach & kiwi yogurt smoothie with oats|peach75 kiwi45 spinach35 yogurt165 water110 flax18 oats15
vEUz04|Raspberry & strawberry yogurt smoothie with basil|raspberry75 strawberry55 spinach65 basil4 yogurt150 milkLow110 flax18
vEUz05|Peach & banana yogurt smoothie with basil|peach75 banana40 spinach75 basil4 yogurt180 water90 flax12 peanutButter12
vEUz06|Cherry & blueberry yogurt smoothie with spinach|cherry75 blueberries55 spinach75 yogurt165 water125 chia15
vEUz07|Cherry & raspberry yogurt smoothie with beetroot|cherry95 raspberry55 spinach55 beet35 yogurt135 water90 chia16
vEUz08|Strawberry & mango yogurt smoothie with cucumber|strawberry95 mango45 spinach55 cucumber45 yogurt135 milkLow110 chia16
vEUz09|Blueberry & kiwi yogurt smoothie with spinach|blueberries105 kiwi45 spinach75 yogurt135 milkLow110 flax15
vEUz10|Peach & pineapple yogurt smoothie with almond butter|peach85 pineapple45 spinach55 yogurt135 coconutWater90 flax12 almondButter10
fEUz01|Cherry & strawberry protein shake with chia|cherry105 strawberry65 soyProtein18 water160 chia18
fEUz02|Peach & kiwi protein shake with ground flax|peach95 kiwi55 soyProtein20 water200 flax15
fEUz03|Raspberry & pineapple protein shake with chia|raspberry95 pineapple55 soyProtein20 water180 chia16
fEUz04|Blueberry & banana protein shake with beetroot|blueberries105 banana40 kale40 beet35 soyProtein18 water200 flax15 avocado25
fEUz05|Cherry & peach protein shake with lemon|cherry85 peach45 spinach75 lemon10 soyProtein18 water180 flax15 oats15
fEUz06|Strawberry & banana protein shake with cocoa|strawberry95 banana40 cocoa8 soyProtein18 water180 flax10 peanutButter12
fEUz07|Raspberry & blueberry protein shake with ground flax|raspberry95 blueberries65 soyProtein20 water180 flax12
fEUz08|Strawberry & kiwi protein shake with almond butter|strawberry105 kiwi55 soyProtein22 water160 chia15 almondButter10
fEUz09|Raspberry & mango protein shake with ginger|raspberry95 mango45 ginger3 soyProtein22 water160 flax12 oats15
fEUz10|Peach & blueberry protein shake with avocado|peach85 blueberries45 kale40 soyProtein18 water180 flax15 avocado25
gFRz01|Raspberry & cherry yogurt smoothie with lemon|raspberry105 cherry55 spinach35 lemon10 yogurt135 almondMilk90 flax15
gFRz02|Blueberry & strawberry yogurt smoothie with basil|blueberries85 strawberry55 spinach75 basil4 yogurt135 water90 flax16
gFRz03|Peach & cherry yogurt smoothie with basil|peach85 cherry55 spinach75 basil4 yogurt165 milkLow110 flax12
gFRz04|Strawberry & raspberry yogurt smoothie with lemon|strawberry95 raspberry45 spinach65 lemon10 yogurt135 water90 flax12 oats15
gFRz05|Blueberry & peach yogurt smoothie with lemon|blueberries75 peach45 spinach75 lemon10 yogurt165 water90 flax18 oats15
gFRz06|Cherry & strawberry yogurt smoothie with basil|cherry85 strawberry55 spinach65 basil4 yogurt135 almondMilk90 flax18
gFRz07|Peach & mango yogurt smoothie with ginger|peach75 mango45 spinach75 ginger3 yogurt180 almondMilk90 flax12 oats15
gFRz08|Raspberry & pineapple yogurt smoothie with oats|raspberry75 pineapple55 spinach65 yogurt150 water110 flax16 oats15
gFRz09|Blueberry & banana yogurt smoothie with avocado|blueberries85 banana40 spinach75 yogurt135 milkLow90 flax10 avocado25
gFRz10|Strawberry & kiwi yogurt smoothie with spinach|strawberry95 kiwi65 spinach75 yogurt135 water125 flax15
pFRz01|Cherry & blueberry yogurt smoothie with basil|cherry75 blueberries45 spinach75 basil4 yogurt150 milkLow90 flax16 almondButter10
pFRz02|Raspberry & peach yogurt smoothie with almond butter|raspberry75 peach65 spinach75 yogurt165 almondMilk90 flax12 almondButter10
pFRz03|Strawberry & pineapple yogurt smoothie with lemon|strawberry85 pineapple55 spinach65 lemon10 yogurt135 milkLow125 flax10 avocado25
pFRz04|Raspberry & banana yogurt smoothie with cocoa|raspberry95 banana40 spinach65 cocoa8 yogurt180 milkLow110 flax12
pFRz05|Peach & kiwi yogurt smoothie with lime|peach85 kiwi55 spinach75 lime10 yogurt180 almondMilk90 flax10
pFRz06|Blueberry & kiwi yogurt smoothie with ginger|blueberries75 kiwi65 spinach75 ginger3 yogurt135 milkLow110 flax12
pFRz07|Raspberry & mango yogurt smoothie with almond butter|raspberry75 mango65 spinach55 yogurt150 water90 flax10 almondButter10
pFRz08|Peach & pineapple yogurt smoothie with basil|peach105 pineapple65 spinach65 basil4 yogurt165 milkLow90 flax10 almondButter10
pFRz09|Strawberry & banana yogurt smoothie with cocoa|strawberry85 banana40 spinach55 cocoa8 yogurt180 milkLow125 flax10
pFRz10|Blueberry & raspberry yogurt smoothie with beetroot|blueberries75 raspberry45 spinach55 beet35 yogurt135 milkLow125 flax12 avocado25
vFRz01|Cherry & banana yogurt smoothie with lemon|cherry95 banana40 spinach75 lemon10 yogurt135 water110 chia18 avocado25
vFRz02|Strawberry & mango yogurt smoothie with almond butter|strawberry75 mango45 spinach55 yogurt150 water90 flax18 almondButter10
vFRz03|Raspberry & kiwi yogurt smoothie with spinach|raspberry75 kiwi65 spinach75 yogurt150 water125 flax18
vFRz04|Peach & strawberry yogurt smoothie with oats|peach75 strawberry45 spinach55 yogurt150 almondMilk90 chia12 oats15
vFRz05|Peach & banana yogurt smoothie with spinach|peach95 banana40 spinach75 yogurt180 almondMilk110 flax12
vFRz06|Blueberry & kiwi yogurt smoothie with lime|blueberries95 kiwi65 spinach65 lime10 yogurt165 almondMilk90 flax12
vFRz07|Cherry & raspberry yogurt smoothie with avocado|cherry85 raspberry65 spinach35 yogurt150 milkLow110 chia18 avocado25
vFRz08|Cherry & strawberry yogurt smoothie with beetroot|cherry105 strawberry45 spinach55 beet35 yogurt135 water110 chia18
vFRz09|Peach & pineapple yogurt smoothie with cucumber|peach105 pineapple45 spinach65 cucumber45 yogurt150 milkLow90 chia15
vFRz10|Blueberry & cherry yogurt smoothie with cocoa|blueberries95 cherry45 spinach65 cocoa8 yogurt165 water110 flax16 almondButter10
fFRz01|Raspberry & mango protein shake with oats|raspberry105 mango45 soyProtein20 water180 flax18 oats15
fFRz02|Blueberry & strawberry protein shake with chia|blueberries95 strawberry65 soyProtein20 water200 chia16
fFRz03|Cherry & peach protein shake with lemon|cherry75 peach45 spinach75 lemon10 soyProtein20 water200 chia15 oats15
fFRz04|Strawberry & kiwi protein shake with ground flax|strawberry95 kiwi45 soyProtein20 water180 flax18
fFRz05|Raspberry & pineapple protein shake with ginger|raspberry105 pineapple55 ginger3 soyProtein22 water200 flax12
fFRz06|Peach & strawberry protein shake with kale|peach85 strawberry65 kale30 soyProtein22 water180 chia18
fFRz07|Blueberry & raspberry protein shake with avocado|blueberries85 raspberry45 kale40 soyProtein22 water180 chia15 avocado25
fFRz08|Strawberry & banana protein shake with basil|strawberry105 banana40 basil4 soyProtein22 water160 flax16 peanutButter12
fFRz09|Raspberry & kiwi protein shake with ground flax|raspberry95 kiwi55 soyProtein18 water160 flax10
fFRz10|Blueberry & peach protein shake with lemon|blueberries85 peach55 kale40 lemon10 soyProtein22 water180 flax12
gINm01|Kiwi raspberry & yogurt smoothie|yogurt145 spinach60 ginger4 kiwi32 raspberry35 milkLow90 flax14 strawberry42
gINm03|Strawberry cocoa & yogurt smoothie|yogurt145 spinach60 ginger4 strawberry55 cocoa5 milkLow180 flax10
gINm04|Pineapple raspberry & yogurt smoothie|yogurt145 spinach60 ginger4 pineapple32 raspberry38 milkLow90 flax14 strawberry42
gINz02|Mango & pineapple yogurt smoothie with spinach|mango95 pineapple55 spinach65 yogurt135 milkLow90 flax15
gINz05|Banana & pineapple yogurt smoothie with ginger|banana55 pineapple55 spinach55 ginger3 yogurt165 almondMilk110 flax16
gINz06|Mango & kiwi yogurt smoothie with lime|mango85 kiwi55 spinach65 lime10 yogurt165 almondMilk110 flax16
gINz07|Banana & raspberry yogurt smoothie with lime|banana55 raspberry55 spinach75 lime10 yogurt135 water125 flax18
gINz08|Pineapple & peach yogurt smoothie with spinach|pineapple105 peach45 spinach45 yogurt165 almondMilk125 flax18
gINz09|Mango & banana yogurt smoothie with ginger|mango85 banana40 spinach65 ginger3 yogurt180 almondMilk110 flax15
gINz10|Pineapple & strawberry yogurt smoothie with spinach|pineapple85 strawberry45 spinach75 yogurt150 milkLow125 flax12
pINz01|Banana & peach yogurt smoothie with lime|banana55 peach65 spinach65 lime10 yogurt135 milkLow90 flax15
pINz02|Mango & raspberry yogurt smoothie with ginger|mango95 raspberry45 spinach35 ginger3 yogurt135 water90 flax15 oats15
pINz03|Banana & blueberry yogurt smoothie with spinach|banana55 blueberries55 spinach75 yogurt180 water90 flax15
pINz04|Pineapple & kiwi yogurt smoothie with zucchini|pineapple75 kiwi55 spinach65 yogurt165 almondMilk90 flax15 zucchini35
pINz05|Mango & strawberry yogurt smoothie with cucumber|mango75 strawberry65 spinach45 cucumber45 yogurt165 coconutWater90 flax18
pINz06|Banana & strawberry yogurt smoothie with cocoa|banana55 strawberry55 spinach45 cocoa8 yogurt135 water110 flax16 peanutButter12
pINz07|Mango & peach yogurt smoothie with lime|mango75 peach45 spinach75 lime10 yogurt135 milkLow110 flax10 avocado25
pINz08|Pineapple & raspberry yogurt smoothie with almond butter|pineapple95 raspberry45 spinach65 yogurt150 milkLow90 flax10 almondButter10
pINz09|Banana & cherry yogurt smoothie with spinach|banana55 cherry65 spinach75 yogurt165 water125 flax16
pINz10|Banana & kiwi yogurt smoothie with ginger|banana55 kiwi55 spinach65 ginger3 yogurt165 milkLow90 flax16
vINz01|Pineapple & kiwi yogurt smoothie with mint|pineapple105 kiwi55 spinach55 mint4 yogurt150 water125 flax16
vINz02|Mango & peach yogurt smoothie with mint|mango95 peach45 spinach75 mint4 yogurt135 coconutWater125 chia18
vINz03|Pineapple & raspberry yogurt smoothie with mint|pineapple105 raspberry45 spinach35 mint4 yogurt150 coconutWater110 chia18
vINz04|Mango & strawberry yogurt smoothie with avocado|mango105 strawberry45 spinach65 yogurt135 milkLow90 flax15 avocado25
vINz05|Banana & cherry yogurt smoothie with lime|banana55 cherry45 spinach75 lime10 yogurt165 water125 chia18 peanutButter12
vINz06|Pineapple & strawberry yogurt smoothie with oats|pineapple85 strawberry55 spinach45 yogurt135 water110 flax16 oats15
vINz07|Banana & blueberry yogurt smoothie with mint|banana55 blueberries55 spinach75 mint4 yogurt150 water90 chia10 almondButter10
vINz08|Mango & kiwi yogurt smoothie with ginger|mango75 kiwi65 spinach45 ginger3 yogurt165 almondMilk90 chia15
vINz09|Mango & raspberry yogurt smoothie with zucchini|mango75 raspberry45 spinach35 yogurt150 water125 chia18 zucchini35
vINz10|Pineapple & peach yogurt smoothie with ginger|pineapple95 peach55 spinach75 ginger3 yogurt150 water90 flax15 avocado25
fINz01|Banana & raspberry protein shake with basil|banana55 raspberry65 spinach75 basil4 soyProtein20 water180 chia15
fINz02|Banana & kiwi protein shake with oats|banana55 kiwi45 spinach65 soyProtein18 water160 flax18 oats15
fINz03|Mango & pineapple protein shake with avocado|mango95 pineapple45 soyProtein18 water160 flax12 avocado25
fINz04|Banana & strawberry protein shake with almond butter|banana55 strawberry65 spinach55 soyProtein22 water180 chia12 almondButter10
fINz05|Banana & peach protein shake with beetroot|banana55 peach45 spinach75 beet35 soyProtein22 water160 chia12
fINz06|Mango & banana protein shake with peanut butter|mango105 banana40 soyProtein18 water200 chia18 peanutButter12
fINz07|Pineapple & strawberry protein shake with chia|pineapple105 strawberry55 soyProtein20 water160 chia16
fINz08|Pineapple & kiwi protein shake with mint|pineapple105 kiwi45 spinach35 mint4 soyProtein18 water160 flax16 almondButter10
fINz09|Mango & peach protein shake with ground flax|mango95 peach55 soyProtein20 water180 flax18
fINz10|Banana & blueberry protein shake with basil|banana55 blueberries65 spinach65 basil4 soyProtein20 water180 chia10 almondButter10
gITm01|Kiwi raspberry & spinach smoothie|spinach96 lemon18 basil7 kiwi32 raspberry35 yogurt45 milkLow265 flax6
gITm03|Strawberry cocoa & spinach smoothie|spinach96 lemon18 basil7 strawberry55 cocoa5 yogurt45 milkLow220 flax14
gITz02|Kiwi & strawberry yogurt smoothie with spinach|kiwi75 strawberry65 spinach65 yogurt150 milkLow90 flax12
gITz04|Peach & cherry yogurt smoothie with lemon|peach75 cherry55 spinach75 lemon10 yogurt135 almondMilk90 flax15
gITz05|Strawberry & peach yogurt smoothie with basil|strawberry85 peach45 spinach75 basil4 yogurt165 milkLow125 flax15
gITz06|Cherry & raspberry yogurt smoothie with cocoa|cherry75 raspberry65 spinach35 cocoa8 yogurt150 almondMilk90 flax12
gITz07|Kiwi & pineapple yogurt smoothie with lemon|kiwi75 pineapple65 spinach65 lemon10 yogurt135 coconutWater90 flax18
gITz08|Strawberry & banana yogurt smoothie with cocoa|strawberry75 banana40 spinach35 cocoa8 yogurt150 water90 flax10
gITz09|Kiwi & blueberry yogurt smoothie with spinach|kiwi85 blueberries55 spinach55 yogurt135 coconutWater125 flax15
gITz10|Peach & mango yogurt smoothie with basil|peach105 mango45 spinach45 basil4 yogurt165 water90 flax16 oats15
pITz01|Cherry & strawberry yogurt smoothie with spinach|cherry85 strawberry65 spinach55 yogurt165 milkLow110 flax16
pITz02|Kiwi & mango yogurt smoothie with basil|kiwi75 mango45 spinach45 basil4 yogurt150 water110 flax15 oats15
pITz03|Cherry & banana yogurt smoothie with lemon|cherry75 banana40 spinach65 lemon10 yogurt165 almondMilk125 flax16
pITz04|Peach & raspberry yogurt smoothie with spinach|peach95 raspberry45 spinach75 yogurt135 water90 flax12
pITz05|Strawberry & blueberry yogurt smoothie with cocoa|strawberry95 blueberries55 spinach65 cocoa8 yogurt135 water90 flax10 almondButter10
pITz06|Peach & pineapple yogurt smoothie with lemon|peach75 pineapple65 spinach55 lemon10 yogurt135 water125 flax18 avocado25
pITz07|Cherry & blueberry yogurt smoothie with almond butter|cherry85 blueberries65 spinach65 yogurt150 water110 flax15 almondButter10
pITz08|Kiwi & raspberry yogurt smoothie with basil|kiwi95 raspberry55 spinach55 basil4 yogurt135 milkLow125 flax12 avocado25
pITz09|Peach & banana yogurt smoothie with peanut butter|peach105 banana40 spinach75 yogurt135 water125 flax16 peanutButter12
pITz10|Strawberry & pineapple yogurt smoothie with ginger|strawberry105 pineapple65 spinach55 ginger3 yogurt135 milkLow125 flax15
vITz01|Kiwi & banana yogurt smoothie with lime|kiwi75 banana40 spinach65 lime10 yogurt165 water110 chia12 avocado25
vITz02|Strawberry & mango yogurt smoothie with spinach|strawberry105 mango65 spinach65 yogurt150 milkLow90 flax16
vITz03|Peach & blueberry yogurt smoothie with basil|peach95 blueberries55 spinach75 basil4 yogurt135 water110 chia18
vITz04|Strawberry & raspberry yogurt smoothie with oats|strawberry85 raspberry55 spinach65 yogurt135 milkLow110 chia18 oats15
vITz05|Kiwi & peach cottage cheese shake with zucchini|kiwi85 peach55 spinach55 cottage135 water90 chia18 zucchini35
vITz06|Cherry & blueberry yogurt smoothie with cocoa|cherry85 blueberries55 spinach75 cocoa8 yogurt165 almondMilk90 flax12
vITz07|Kiwi & pineapple yogurt smoothie with lime|kiwi105 pineapple65 spinach75 lime10 yogurt135 water90 flax12 almondButter10
vITz08|Cherry & strawberry cottage cheese shake with avocado|cherry105 strawberry45 spinach35 cottage125 milkLow125 chia15 avocado25
vITz09|Peach & mango yogurt smoothie with almond butter|peach85 mango55 spinach75 yogurt165 almondMilk90 flax18 almondButter10
vITz10|Cherry & raspberry yogurt smoothie with lemon|cherry95 raspberry65 spinach55 lemon10 yogurt150 milkLow110 chia10
fITz01|Kiwi & banana protein shake with chia|kiwi105 banana40 soyProtein20 water200 chia10
fITz02|Strawberry & pineapple protein shake with ground flax|strawberry95 pineapple55 soyProtein18 water160 flax16
fITz03|Cherry & peach protein shake with beetroot|cherry95 peach45 kale30 beet35 soyProtein20 water180 chia12 oats15
fITz04|Kiwi & mango protein shake with lime|kiwi75 mango65 spinach55 lime10 soyProtein18 water160 chia10 almondButter10
fITz05|Strawberry & banana protein shake with cocoa|strawberry105 banana40 cocoa8 soyProtein22 water160 chia15 almondButter10
fITz06|Kiwi & blueberry protein shake with ginger|kiwi75 blueberries65 spinach55 ginger3 soyProtein20 water200 chia18 oats15
fITz07|Cherry & banana protein shake with avocado|cherry85 banana40 spinach75 soyProtein22 water200 chia16 avocado25
fITz08|Peach & pineapple protein shake with oats|peach85 pineapple55 spinach65 soyProtein18 water180 chia12 oats15
fITz09|Kiwi & raspberry protein shake with lemon|kiwi105 raspberry45 lemon10 soyProtein18 water200 flax15 oats15
fITz10|Strawberry & mango protein shake with basil|strawberry75 mango55 spinach35 basil4 soyProtein18 water200 flax16
gJPz01|Kiwi & strawberry yogurt smoothie with ginger|kiwi75 strawberry55 spinach45 ginger3 yogurt135 water90 flax10 oats15
gJPz02|Banana & kiwi yogurt smoothie with cucumber|banana55 kiwi45 spinach75 cucumber45 yogurt165 almondMilk90 flax18
gJPz03|Peach & strawberry yogurt smoothie with ginger|peach75 strawberry45 spinach75 ginger3 yogurt135 almondMilk90 flax12 oats15
gJPz04|Blueberry & peach yogurt smoothie with cucumber|blueberries75 peach55 spinach65 cucumber45 yogurt135 water110 flax12 oats15
gJPz05|Kiwi & blueberry yogurt smoothie with ginger|kiwi85 blueberries45 spinach55 ginger3 yogurt150 coconutWater125 flax12
gJPz06|Banana & raspberry yogurt smoothie with spinach|banana55 raspberry65 spinach65 yogurt165 milkLow110 flax10
gJPz07|Peach & mango yogurt smoothie with cucumber|peach85 mango45 spinach55 cucumber45 yogurt135 milkLow125 flax18
gJPz08|Strawberry & pineapple yogurt smoothie with ginger|strawberry105 pineapple45 spinach45 ginger3 yogurt165 coconutWater110 flax16
gJPz09|Blueberry & raspberry yogurt smoothie with lemon|blueberries75 raspberry55 spinach65 lemon10 yogurt180 water110 flax15
gJPz10|Banana & strawberry yogurt smoothie with avocado|banana55 strawberry55 spinach75 yogurt150 milkLow90 flax10 avocado25
gJPz11|Banana & mango yogurt smoothie with zucchini|banana55 mango45 spinach75 yogurt150 milkLow90 flax16 zucchini35
pJPz01|Kiwi & pineapple yogurt smoothie with cucumber|kiwi85 pineapple55 spinach45 cucumber45 yogurt150 almondMilk110 flax18
pJPz02|Peach & cherry yogurt smoothie with avocado|peach75 cherry65 spinach65 yogurt135 water125 flax18 avocado25
pJPz03|Blueberry & strawberry yogurt smoothie with cocoa|blueberries75 strawberry55 spinach75 cocoa8 yogurt135 milkLow90 flax12 almondButter10
pJPz04|Kiwi & raspberry yogurt smoothie with almond butter|kiwi105 raspberry45 spinach45 yogurt165 coconutWater90 flax18 almondButter10
pJPz05|Banana & pineapple yogurt smoothie with peanut butter|banana55 pineapple45 spinach65 yogurt135 water110 flax16 peanutButter12
pJPz06|Strawberry & cherry yogurt smoothie with beetroot|strawberry75 cherry65 spinach55 beet35 yogurt180 milkLow90 flax10
pJPz07|Blueberry & banana yogurt smoothie with basil|blueberries85 banana40 spinach65 basil4 yogurt150 almondMilk90 flax16
pJPz08|Peach & raspberry yogurt smoothie with oats|peach85 raspberry45 spinach55 yogurt165 almondMilk110 flax15 oats15
pJPz09|Kiwi & mango yogurt smoothie with lime|kiwi85 mango65 spinach55 lime10 yogurt135 water125 flax12 almondButter10
pJPz10|Peach & pineapple yogurt smoothie with almond butter|peach85 pineapple55 spinach55 yogurt165 milkLow90 flax16 almondButter10
vJPz01|Banana & cherry yogurt smoothie with lemon|banana55 cherry55 spinach65 lemon10 yogurt135 water110 chia15
vJPz02|Strawberry & mango yogurt smoothie with cucumber|strawberry75 mango45 spinach45 cucumber45 yogurt135 milkLow125 chia18 avocado25
vJPz03|Blueberry & cherry yogurt smoothie with cocoa|blueberries85 cherry65 spinach65 cocoa8 yogurt135 water110 chia12 peanutButter12
vJPz04|Peach & kiwi yogurt smoothie with lime|peach95 kiwi45 spinach45 lime10 yogurt150 water125 chia15 almondButter10
vJPz05|Strawberry & raspberry yogurt smoothie with spinach|strawberry95 raspberry45 spinach75 yogurt150 water90 flax10
vJPz06|Peach & banana yogurt smoothie with beetroot|peach85 banana40 spinach75 beet35 yogurt165 milkLow90 chia10
vJPz07|Blueberry & raspberry yogurt smoothie with spinach|blueberries95 raspberry55 spinach75 yogurt150 water90 chia18
vJPz08|Kiwi & pineapple yogurt smoothie with ginger|kiwi105 pineapple65 spinach35 ginger3 yogurt165 almondMilk90 chia15
vJPz09|Strawberry & cherry yogurt smoothie with basil|strawberry95 cherry55 spinach35 basil4 yogurt135 water110 chia16 oats15
vJPz10|Banana & mango yogurt smoothie with ginger|banana55 mango65 spinach55 ginger3 yogurt135 water110 flax18 zucchini35
fJPz01|Kiwi & blueberry protein shake with chia|kiwi105 blueberries45 soyProtein22 water160 chia15
fJPz02|Peach & strawberry protein shake with kale|peach105 strawberry65 kale30 soyProtein20 water160 flax15
fJPz03|Banana & blueberry protein shake with oats|banana55 blueberries55 kale40 soyProtein18 water200 chia10 oats15
fJPz04|Kiwi & mango protein shake with cucumber|kiwi75 mango65 cucumber45 soyProtein20 water200 chia18 almondButter10
fJPz05|Blueberry & strawberry protein shake with kale|blueberries75 strawberry45 kale40 soyProtein22 water160 flax12
fJPz06|Peach & kiwi protein shake with chia|peach85 kiwi55 soyProtein22 water200 chia16
fJPz07|Peach & mango protein shake with cucumber|peach85 mango65 cucumber45 soyProtein20 water200 chia10 avocado25
fJPz08|Kiwi & banana protein shake with peanut butter|kiwi95 banana40 soyProtein22 water180 chia12 peanutButter12
fJPz09|Blueberry & peach protein shake with almond butter|blueberries85 peach55 spinach65 soyProtein20 water180 chia16 almondButter10
fJPz10|Strawberry & pineapple protein shake with cucumber|strawberry85 pineapple65 cucumber45 soyProtein18 water180 chia18
gKRz01|Strawberry & mango yogurt smoothie with spinach|strawberry95 mango45 spinach45 yogurt180 coconutWater125 flax16
gKRz02|Kiwi & peach yogurt smoothie with ginger|kiwi75 peach45 spinach55 ginger3 yogurt135 almondMilk90 flax16 oats15
gKRz03|Banana & mango yogurt smoothie with ginger|banana55 mango55 spinach65 ginger3 yogurt135 almondMilk110 flax15 zucchini35
gKRz04|Kiwi & strawberry yogurt smoothie with spinach|kiwi75 strawberry45 spinach75 yogurt135 coconutWater125 flax18
gKRz05|Peach & banana yogurt smoothie with spinach|peach105 banana40 spinach75 yogurt180 water90 flax15
gKRz06|Kiwi & raspberry yogurt smoothie with ginger|kiwi85 raspberry65 spinach65 ginger3 yogurt165 almondMilk90 flax10
gKRz07|Mango & pineapple yogurt smoothie with spinach|mango105 pineapple45 spinach65 yogurt135 water90 flax18
gKRz08|Strawberry & cherry yogurt smoothie with oats|strawberry75 cherry45 spinach45 yogurt180 water110 flax10 oats15
gKRz09|Peach & strawberry yogurt smoothie with beetroot|peach75 strawberry45 spinach55 beet35 yogurt165 almondMilk110 flax12
gKRz10|Banana & raspberry yogurt smoothie with cocoa|banana55 raspberry65 spinach65 cocoa8 yogurt165 almondMilk125 flax10
pKRz01|Kiwi & blueberry yogurt smoothie with almond butter|kiwi95 blueberries45 spinach55 yogurt135 water110 flax12 almondButter10
pKRz02|Banana & pineapple yogurt smoothie with lime|banana55 pineapple45 spinach65 lime10 yogurt135 milkLow90 flax15 zucchini35
pKRz03|Mango & peach yogurt smoothie with ginger|mango75 peach55 spinach75 ginger3 yogurt135 water110 flax15 avocado25
pKRz04|Strawberry & blueberry yogurt smoothie with basil|strawberry95 blueberries55 spinach65 basil4 yogurt150 water90 flax18 avocado25
pKRz05|Banana & kiwi yogurt smoothie with peanut butter|banana55 kiwi45 spinach75 yogurt165 water110 flax16 peanutButter12
pKRz06|Peach & pineapple yogurt smoothie with zucchini|peach95 pineapple55 spinach75 yogurt135 water90 flax15 zucchini35
pKRz07|Mango & raspberry yogurt smoothie with avocado|mango105 raspberry55 spinach65 yogurt135 milkLow90 flax16 avocado25
pKRz08|Peach & cherry yogurt smoothie with spinach|peach75 cherry55 spinach75 yogurt180 milkLow110 flax16
pKRz09|Banana & strawberry yogurt smoothie with lemon|banana55 strawberry65 spinach75 lemon10 yogurt150 milkLow90 flax18
pKRz10|Mango & kiwi yogurt smoothie with ginger|mango75 kiwi65 spinach45 ginger3 yogurt180 almondMilk125 flax18
vKRz01|Banana & blueberry yogurt smoothie with avocado|banana55 blueberries65 spinach65 yogurt165 almondMilk125 flax15 avocado25
vKRz02|Strawberry & raspberry yogurt smoothie with cocoa|strawberry75 raspberry65 spinach65 cocoa8 yogurt150 water110 chia12 avocado25
vKRz03|Kiwi & pineapple yogurt smoothie with zucchini|kiwi75 pineapple65 spinach45 yogurt150 coconutWater90 chia18 zucchini35
vKRz04|Peach & raspberry yogurt smoothie with oats|peach105 raspberry65 spinach35 yogurt150 almondMilk125 chia16 oats15
vKRz05|Banana & cherry yogurt smoothie with cocoa|banana55 cherry65 spinach75 cocoa8 yogurt135 water90 flax12 avocado25
vKRz06|Peach & blueberry yogurt smoothie with avocado|peach95 blueberries45 spinach75 yogurt150 almondMilk90 chia12 avocado25
vKRz07|Strawberry & pineapple yogurt smoothie with cucumber|strawberry75 pineapple45 spinach55 cucumber45 yogurt165 milkLow90 chia15
vKRz08|Mango & kiwi cottage cheese shake with cucumber|mango95 kiwi65 spinach55 cucumber45 cottage135 water90 chia12
vKRz09|Mango & pineapple yogurt smoothie with almond butter|mango95 pineapple45 spinach55 yogurt150 coconutWater90 flax16 almondButter10
vKRz10|Strawberry & cherry yogurt smoothie with lemon|strawberry75 cherry45 spinach45 lemon10 yogurt165 water125 flax12 oats15
fKRz01|Peach & cherry protein shake with beetroot|peach105 cherry45 spinach75 beet35 soyProtein22 water180 chia15 oats15
fKRz02|Mango & banana protein shake with chia|mango95 banana40 soyProtein18 water180 chia18
fKRz03|Kiwi & blueberry protein shake with zucchini|kiwi85 blueberries45 spinach65 soyProtein22 water160 chia16 zucchini35
fKRz04|Strawberry & raspberry protein shake with chia|strawberry105 raspberry45 soyProtein22 water200 chia16
fKRz05|Peach & banana protein shake with kale|peach105 banana40 kale30 soyProtein18 water180 flax12
fKRz06|Mango & raspberry protein shake with lime|mango105 raspberry55 spinach75 lime10 soyProtein18 water200 chia15 avocado25
fKRz07|Kiwi & raspberry protein shake with spinach|kiwi95 raspberry45 spinach35 soyProtein18 water200 flax16
fKRz08|Peach & blueberry protein shake with lemon|peach95 blueberries55 spinach75 lemon10 soyProtein18 water160 chia10 almondButter10
fKRz09|Banana & pineapple protein shake with ginger|banana55 pineapple65 spinach75 ginger3 soyProtein20 water160 chia10
fKRz10|Strawberry & mango protein shake with ground flax|strawberry105 mango65 soyProtein20 water200 flax15
fMDm01|Raspberry & yogurt smoothie|yogurt120 cucumber95 mint5 raspberry55 water85 chia20 spinach50
fMDm05|Pineapple & yogurt smoothie|yogurt120 cucumber95 mint5 pineapple45 basil4 water85 chia20 spinach50
fMDm06|Basil & spinach smoothie|spinach95 yogurt125 lemon12 basil8 water85 chia20
fMDm08|Cucumber mint & spinach smoothie|spinach95 yogurt125 lemon12 cucumber45 mint6 water85 chia20
vMDm02|Peach & ginger smoothie with yogurt|yogurt120 cucumber95 mint5 peach55 ginger5 kiwi35 water85 chia20 spinach50
vMDm04|Cherry cocoa smoothie with yogurt|yogurt120 cucumber95 mint5 cherry45 cocoa4 kiwi35 water85 chia20 spinach50
vMDm06|Minted lime smoothie with spinach|spinach95 yogurt125 lemon12 mint7 lime12 water85 chia20
vMDm08|Avocado lemon smoothie with spinach|spinach95 yogurt125 lemon22 avocado24 water85 chia18
gMDm01|Kiwi raspberry & yogurt smoothie|yogurt135 cucumber90 kiwi32 raspberry35 milkLow90 flax14 spinach55
gMDm03|Strawberry cocoa & yogurt smoothie|yogurt135 cucumber90 strawberry55 cocoa5 milkLow90 flax14 spinach55
gMDm04|Pineapple raspberry & yogurt smoothie|yogurt135 cucumber90 pineapple32 raspberry38 milkLow90 flax14 spinach55
gMDm06|Blueberry lemon & spinach smoothie|spinach75 yogurt135 lemon28 blueberries46 milkLow90 flax14 raspberry35
gMDm07|Kiwi strawberry & spinach smoothie|spinach75 yogurt135 lemon16 kiwi33 strawberry40 milkLow135 flax14
gMDm10|Cherry berry & spinach smoothie|spinach75 yogurt135 lemon16 cherry27 raspberry40 milkLow90 flax14
gMDz02|Strawberry & peach yogurt smoothie with cucumber|strawberry95 peach45 spinach65 cucumber45 yogurt135 water90 flax15
gMDz05|Raspberry & strawberry yogurt smoothie with lemon|raspberry85 strawberry45 spinach75 lemon10 yogurt165 water110 flax10
gMDz08|Raspberry & peach yogurt smoothie with spinach|raspberry95 peach55 spinach65 yogurt180 milkLow90 flax10
gMDz09|Raspberry & banana yogurt smoothie with lemon|raspberry75 banana40 spinach75 lemon10 yogurt135 water125 flax12 oats15
pMDz01|Strawberry & blueberry yogurt smoothie with cucumber|strawberry85 blueberries65 spinach65 cucumber45 yogurt150 almondMilk90 flax15
pMDz02|Raspberry & pineapple yogurt smoothie with spinach|raspberry105 pineapple45 spinach45 yogurt135 coconutWater90 flax16
pMDz03|Peach & cherry yogurt smoothie with lemon|peach75 cherry65 spinach75 lemon10 yogurt135 water110 flax18 almondButter10
pMDz04|Strawberry & mango yogurt smoothie with spinach|strawberry75 mango55 spinach75 yogurt165 almondMilk110 flax12
pMDz05|Peach & kiwi yogurt smoothie with cucumber|peach75 kiwi65 spinach65 cucumber45 yogurt150 coconutWater90 flax16
pMDz06|Strawberry & pineapple yogurt smoothie with lime|strawberry95 pineapple55 spinach65 lime10 yogurt180 milkLow90 flax16
pMDz07|Raspberry & cherry yogurt smoothie with basil|raspberry85 cherry65 spinach45 basil4 yogurt150 water110 flax18
pMDz08|Peach & mango yogurt smoothie with ginger|peach75 mango65 spinach65 ginger3 yogurt165 coconutWater90 flax12 avocado25
pMDz09|Strawberry & banana yogurt smoothie with cocoa|strawberry95 banana40 spinach45 cocoa8 yogurt135 milkLow90 flax18 almondButter10
pMDz10|Raspberry & blueberry yogurt smoothie with spinach|raspberry95 blueberries55 spinach65 yogurt135 almondMilk90 flax15
vMDz01|Peach & pineapple yogurt smoothie with mint|peach75 pineapple45 spinach45 mint4 yogurt135 water125 flax15 zucchini35
vMDz03|Strawberry & kiwi yogurt smoothie with mint|strawberry85 kiwi55 spinach35 mint4 yogurt180 coconutWater90 chia16 zucchini35
vMDz05|Raspberry & mango yogurt smoothie with mint|raspberry75 mango55 kale30 mint4 yogurt165 water110 flax18 oats15
vMDz07|Peach & banana yogurt smoothie with lemon|peach85 banana40 spinach65 lemon10 yogurt135 water90 chia16
vMDz09|Raspberry & kiwi yogurt smoothie with almond butter|raspberry105 kiwi65 spinach35 yogurt135 water90 flax16 almondButter10
vMDz10|Strawberry & cherry yogurt smoothie with mint|strawberry95 cherry55 spinach55 mint4 yogurt135 milkLow125 chia10 almondButter10
fMDz02|Peach & blueberry protein shake with avocado|peach85 blueberries45 spinach75 soyProtein20 water200 chia16 avocado25
fMDz03|Peach & pineapple protein shake with cucumber|peach105 pineapple55 cucumber45 soyProtein20 water180 chia15 oats15
fMDz04|Raspberry & kiwi protein shake with oats|raspberry105 kiwi45 spinach75 soyProtein18 water200 chia12 oats15
fMDz07|Strawberry & banana protein shake with chia|strawberry105 banana40 soyProtein20 water200 chia16
fMDz09|Peach & cherry protein shake with beetroot|peach85 cherry55 spinach75 beet35 soyProtein22 water160 flax15 oats15
fMDz10|Raspberry & mango protein shake with ground flax|raspberry105 mango55 soyProtein22 water180 flax15
gMXz01|Pineapple & strawberry yogurt smoothie with lime|pineapple105 strawberry65 spinach45 lime10 yogurt135 almondMilk90 flax15
gMXz02|Banana & strawberry yogurt smoothie with avocado|banana55 strawberry65 spinach65 yogurt165 water90 flax10 avocado25
gMXz03|Mango & pineapple yogurt smoothie with lime|mango75 pineapple45 spinach65 lime10 yogurt135 water90 flax16
gMXz04|Banana & raspberry yogurt smoothie with cocoa|banana55 raspberry65 spinach55 cocoa8 yogurt150 water90 flax15
gMXz05|Mango & strawberry yogurt smoothie with lime|mango75 strawberry45 spinach55 lime10 yogurt180 water110 flax16 oats15
gMXz06|Strawberry & blueberry yogurt smoothie with cocoa|strawberry75 blueberries55 spinach35 cocoa8 yogurt150 water90 flax15 oats15
gMXz07|Pineapple & banana yogurt smoothie with spinach|pineapple85 banana40 spinach65 yogurt135 almondMilk125 flax16
gMXz08|Mango & peach yogurt smoothie with lime|mango95 peach45 spinach65 lime10 yogurt150 milkLow110 flax18
gMXz09|Pineapple & kiwi yogurt smoothie with zucchini|pineapple95 kiwi45 spinach55 yogurt180 coconutWater90 flax10 zucchini35
gMXz10|Strawberry & cherry yogurt smoothie with cocoa|strawberry105 cherry65 spinach55 cocoa8 yogurt150 almondMilk110 flax12
pMXz01|Banana & kiwi yogurt smoothie with avocado|banana55 kiwi65 spinach65 yogurt180 water90 flax16 avocado25
pMXz02|Mango & kiwi yogurt smoothie with avocado|mango95 kiwi45 spinach75 yogurt150 almondMilk90 flax12 avocado25
pMXz03|Pineapple & peach yogurt smoothie with ginger|pineapple75 peach65 spinach55 ginger3 yogurt150 water90 flax18 almondButter10
pMXz04|Banana & cherry yogurt smoothie with beetroot|banana55 cherry55 spinach75 beet35 yogurt165 water90 flax15
pMXz05|Mango & raspberry yogurt smoothie with lime|mango85 raspberry55 spinach75 lime10 yogurt135 water110 flax18 avocado25
pMXz06|Strawberry & raspberry yogurt smoothie with cocoa|strawberry85 raspberry45 spinach45 cocoa8 yogurt150 milkLow90 flax12 oats15
pMXz07|Banana & blueberry yogurt smoothie with almond butter|banana55 blueberries65 spinach75 yogurt135 water125 flax16 almondButter10
pMXz08|Pineapple & raspberry yogurt smoothie with avocado|pineapple75 raspberry65 spinach75 yogurt135 milkLow125 flax10 avocado25
pMXz09|Strawberry & peach yogurt smoothie with basil|strawberry105 peach65 spinach35 basil4 yogurt165 almondMilk110 flax16 almondButter10
pMXz10|Mango & banana yogurt smoothie with avocado|mango75 banana40 spinach75 yogurt150 water125 flax16 avocado25
vMXz01|Strawberry & kiwi yogurt smoothie with ginger|strawberry95 kiwi55 spinach35 ginger3 yogurt165 water110 chia18 oats15
vMXz02|Banana & peach yogurt smoothie with basil|banana55 peach55 spinach65 basil4 yogurt180 milkLow90 chia12 avocado25
vMXz03|Pineapple & peach yogurt smoothie with cucumber|pineapple85 peach45 spinach65 cucumber45 yogurt135 water110 chia10 almondButter10
vMXz04|Pineapple & raspberry yogurt smoothie with oats|pineapple75 raspberry65 spinach45 yogurt150 water90 chia12 oats15
vMXz05|Mango & peach yogurt smoothie with spinach|mango85 peach55 spinach75 yogurt150 milkLow125 chia12
vMXz06|Strawberry & blueberry yogurt smoothie with almond butter|strawberry95 blueberries65 spinach35 yogurt135 milkLow90 chia15 almondButter10
vMXz07|Banana & kiwi yogurt smoothie with peanut butter|banana55 kiwi55 spinach65 yogurt180 water90 chia10 peanutButter12
vMXz08|Strawberry & cherry yogurt smoothie with basil|strawberry85 cherry55 spinach65 basil4 yogurt165 milkLow110 chia12
vMXz09|Mango & raspberry yogurt smoothie with cucumber|mango75 raspberry45 spinach65 cucumber45 yogurt135 water110 chia16
vMXz10|Pineapple & kiwi yogurt smoothie with spinach|pineapple75 kiwi45 spinach65 yogurt150 milkLow110 flax18
fMXz01|Mango & pineapple protein shake with kale|mango85 pineapple65 kale40 soyProtein18 water160 chia18
fMXz02|Strawberry & raspberry protein shake with ground flax|strawberry95 raspberry45 soyProtein20 water160 flax15
fMXz03|Mango & kiwi protein shake with ginger|mango105 kiwi65 ginger3 soyProtein18 water180 chia16 avocado25
fMXz04|Banana & strawberry protein shake with lemon|banana55 strawberry65 spinach55 lemon10 soyProtein20 water180 flax16 avocado25
fMXz05|Banana & pineapple protein shake with oats|banana55 pineapple55 soyProtein22 water180 chia16 oats15
fMXz06|Strawberry & peach protein shake with chia|strawberry105 peach55 soyProtein22 water200 chia16
fMXz07|Mango & banana protein shake with peanut butter|mango75 banana40 soyProtein18 water160 flax16 peanutButter12
fMXz08|Strawberry & kiwi protein shake with chia|strawberry95 kiwi55 soyProtein18 water200 chia12
fMXz09|Mango & strawberry protein shake with cucumber|mango105 strawberry45 spinach65 cucumber45 soyProtein22 water180 chia12
fMXz10|Pineapple & strawberry protein shake with lime|pineapple75 strawberry65 spinach55 lime10 soyProtein18 water180 flax15 almondButter10
fMEm01|Raspberry & yogurt smoothie|yogurt125 cucumber100 mint6 raspberry55 milkLow100 chia20 spinach50
fMEm05|Pineapple & yogurt smoothie|yogurt125 cucumber100 mint6 pineapple45 basil4 milkLow100 chia20 spinach50
vMEm02|Peach & ginger smoothie with yogurt|yogurt125 cucumber100 mint6 peach55 ginger5 kiwi35 milkLow100 chia20 spinach25
vMEm04|Cherry cocoa smoothie with yogurt|yogurt125 cucumber100 mint6 cherry45 cocoa4 kiwi35 milkLow100 chia20 spinach40
gMEm01|Kiwi raspberry & yogurt smoothie|yogurt135 cucumber85 kiwi32 raspberry35 milkLow90 cocoa6 spinach55
gMEm03|Strawberry cocoa & yogurt smoothie|yogurt135 cucumber85 strawberry55 cocoa5 water90 flax14 spinach55
gMEz02|Peach & raspberry yogurt smoothie with lemon|peach95 raspberry55 spinach45 lemon10 yogurt135 almondMilk90 flax16 oats15
gMEz04|Raspberry & banana yogurt smoothie with cucumber|raspberry75 banana40 spinach35 cucumber45 yogurt150 water125 flax18 oats15
gMEz05|Peach & strawberry yogurt smoothie with cucumber|peach75 strawberry45 spinach75 cucumber45 yogurt150 milkLow90 flax15 oats15
gMEz06|Banana & peach yogurt smoothie with lemon|banana55 peach65 spinach65 lemon10 yogurt165 milkLow90 flax18
gMEz07|Raspberry & pineapple yogurt smoothie with cucumber|raspberry85 pineapple45 spinach45 cucumber45 yogurt150 coconutWater110 flax10
gMEz08|Banana & mango yogurt smoothie with spinach|banana55 mango65 spinach75 yogurt135 water90 flax18
gMEz09|Raspberry & cherry yogurt smoothie with cocoa|raspberry95 cherry55 spinach45 cocoa8 yogurt165 water110 flax12 oats15
gMEz10|Banana & kiwi yogurt smoothie with lime|banana55 kiwi55 spinach65 lime10 yogurt135 milkLow90 flax16
pMEz01|Peach & pineapple yogurt smoothie with lemon|peach105 pineapple45 spinach45 lemon10 yogurt165 almondMilk90 flax16 zucchini35
pMEz02|Raspberry & blueberry yogurt smoothie with almond butter|raspberry95 blueberries45 spinach65 yogurt150 water110 flax12 almondButter10
pMEz03|Banana & blueberry yogurt smoothie with cucumber|banana55 blueberries45 spinach75 cucumber45 yogurt165 almondMilk90 flax12 almondButter10
pMEz04|Peach & kiwi yogurt smoothie with lemon|peach95 kiwi65 spinach75 lemon10 yogurt150 coconutWater90 flax10 almondButter10
pMEz05|Raspberry & strawberry yogurt smoothie with beetroot|raspberry105 strawberry45 spinach55 beet35 yogurt135 water90 flax12 oats15
pMEz06|Peach & mango yogurt smoothie with ginger|peach105 mango45 spinach55 ginger3 yogurt165 almondMilk90 flax18 avocado25
pMEz07|Peach & cherry yogurt smoothie with oats|peach95 cherry45 spinach75 yogurt150 water110 flax10 oats15
pMEz08|Banana & strawberry yogurt smoothie with cocoa|banana55 strawberry65 spinach35 cocoa8 yogurt180 water110 flax18 avocado25
pMEz09|Raspberry & mango yogurt smoothie with avocado|raspberry75 mango55 spinach45 yogurt165 coconutWater90 flax18 avocado25
pMEz10|Banana & pineapple yogurt smoothie with lemon|banana55 pineapple65 spinach75 lemon10 yogurt165 water90 flax18 almondButter10
vMEz01|Banana & cherry yogurt smoothie with mint|banana55 cherry45 spinach75 mint4 yogurt135 milkLow90 chia12 avocado25
vMEz03|Peach & blueberry yogurt smoothie with basil|peach85 blueberries45 spinach65 basil4 yogurt135 milkLow90 flax16 avocado25
vMEz05|Raspberry & kiwi yogurt smoothie with mint|raspberry105 kiwi65 kale40 mint4 yogurt135 water125 chia15
vMEz06|Raspberry & mango yogurt smoothie with mint|raspberry75 mango45 spinach55 mint4 yogurt165 water90 chia12
vMEz07|Peach & strawberry yogurt smoothie with mint|peach75 strawberry45 spinach65 mint4 yogurt150 milkLow90 chia12 almondButter10
vMEz08|Banana & pineapple yogurt smoothie with cucumber|banana55 pineapple45 spinach75 cucumber45 yogurt150 water90 chia15 almondButter10
vMEz09|Peach & mango yogurt smoothie with zucchini|peach95 mango65 spinach75 yogurt135 water90 chia15 zucchini35
vMEz10|Banana & kiwi yogurt smoothie with almond butter|banana55 kiwi45 spinach75 yogurt165 water90 chia18 almondButter10
fMEz02|Raspberry & cherry protein shake with ground flax|raspberry105 cherry55 soyProtein20 water200 flax16
fMEz03|Raspberry & blueberry protein shake with chia|raspberry105 blueberries55 soyProtein18 water200 chia18
fMEz04|Peach & kiwi protein shake with oats|peach105 kiwi55 soyProtein18 water160 flax10 oats15
fMEz06|Raspberry & pineapple protein shake with ground flax|raspberry105 pineapple45 soyProtein22 water200 flax10
fMEz07|Raspberry & kiwi protein shake with mint|raspberry105 kiwi45 mint4 soyProtein22 water200 chia10
fMEz08|Peach & pineapple protein shake with cucumber|peach85 pineapple65 cucumber45 soyProtein22 water160 flax18 oats15
fMEz09|Raspberry & strawberry protein shake with lemon|raspberry105 strawberry45 lemon10 soyProtein22 water160 chia12 avocado25
fMEz10|Banana & peach protein shake with beetroot|banana55 peach55 kale30 beet35 soyProtein18 water200 flax15
gNAz01|Banana & peach yogurt smoothie with lemon|banana55 peach45 spinach75 lemon10 yogurt180 water110 flax16
gNAz02|Strawberry & pineapple yogurt smoothie with lemon|strawberry85 pineapple45 spinach65 lemon10 yogurt165 water110 flax16
gNAz03|Banana & raspberry yogurt smoothie with lemon|banana55 raspberry55 spinach75 lemon10 yogurt150 water125 flax10
gNAz04|Peach & strawberry yogurt smoothie with spinach|peach75 strawberry45 spinach65 yogurt180 water125 flax18
gNAz05|Strawberry & banana yogurt smoothie with basil|strawberry85 banana40 spinach55 basil4 yogurt180 water125 flax16
gNAz06|Peach & mango yogurt smoothie with oats|peach85 mango55 spinach45 yogurt135 almondMilk90 flax10 oats15
gNAz07|Strawberry & blueberry yogurt smoothie with cocoa|strawberry75 blueberries55 spinach45 cocoa8 yogurt180 water125 flax18
gNAz08|Banana & kiwi yogurt smoothie with ginger|banana55 kiwi45 spinach75 ginger3 yogurt150 milkLow110 flax15 zucchini35
gNAz09|Peach & blueberry yogurt smoothie with spinach|peach85 blueberries45 spinach75 yogurt150 milkLow125 flax16
gNAz10|Strawberry & kiwi yogurt smoothie with lime|strawberry75 kiwi55 spinach55 lime10 yogurt165 water90 flax15 zucchini35
pNAz01|Banana & pineapple yogurt smoothie with avocado|banana55 pineapple65 spinach65 yogurt135 milkLow90 flax18 avocado25
pNAz02|Strawberry & mango yogurt smoothie with avocado|strawberry105 mango45 spinach65 yogurt150 water110 flax15 avocado25
pNAz03|Peach & raspberry yogurt smoothie with almond butter|peach75 raspberry45 spinach55 yogurt180 water125 flax15 almondButter10
pNAz04|Banana & blueberry yogurt smoothie with avocado|banana55 blueberries55 spinach65 yogurt165 water110 flax12 avocado25
pNAz05|Strawberry & cherry yogurt smoothie with lemon|strawberry85 cherry65 spinach55 lemon10 yogurt135 almondMilk90 flax18
pNAz06|Peach & pineapple yogurt smoothie with cucumber|peach75 pineapple65 spinach55 cucumber45 yogurt150 water90 flax18 almondButter10
pNAz07|Peach & kiwi yogurt smoothie with lemon|peach75 kiwi65 spinach55 lemon10 yogurt165 milkLow90 flax18
pNAz08|Strawberry & raspberry yogurt smoothie with beetroot|strawberry85 raspberry55 spinach45 beet35 yogurt165 water90 flax16
pNAz09|Banana & mango yogurt smoothie with zucchini|banana55 mango45 spinach65 yogurt135 water125 flax15 zucchini35
pNAz10|Peach & cherry yogurt smoothie with spinach|peach95 cherry45 spinach75 yogurt150 water90 flax12
vNAz01|Strawberry & cherry yogurt smoothie with mint|strawberry105 cherry55 spinach45 mint4 yogurt135 milkLow90 flax12 avocado25
vNAz02|Peach & raspberry yogurt smoothie with mint|peach75 raspberry55 spinach45 mint4 yogurt135 milkLow90 flax16
vNAz03|Banana & mango yogurt smoothie with mint|banana55 mango65 spinach35 mint4 yogurt180 almondMilk110 flax10 almondButter10
vNAz04|Peach & kiwi yogurt smoothie with mint|peach105 kiwi45 spinach45 mint4 yogurt135 coconutWater125 flax18 avocado25
vNAz05|Banana & raspberry yogurt smoothie with cocoa|banana55 raspberry65 spinach55 cocoa8 yogurt180 water110 chia16 peanutButter12
vNAz06|Strawberry & kiwi yogurt smoothie with avocado|strawberry75 kiwi65 spinach65 yogurt180 milkLow90 chia10 avocado25
vNAz07|Strawberry & blueberry yogurt smoothie with basil|strawberry85 blueberries45 spinach55 basil4 yogurt180 almondMilk110 flax10
vNAz08|Banana & pineapple yogurt smoothie with almond butter|banana55 pineapple45 spinach65 yogurt165 water90 flax10 almondButter10
vNAz09|Peach & mango yogurt smoothie with mint|peach105 mango45 kale40 mint4 yogurt165 coconutWater125 chia18
vNAz10|Strawberry & pineapple yogurt smoothie with ginger|strawberry85 pineapple45 spinach55 ginger3 yogurt135 water110 chia18
fNAz01|Peach & pineapple protein shake with avocado|peach95 pineapple65 soyProtein18 water180 flax16 avocado25
fNAz02|Banana & kiwi protein shake with lemon|banana55 kiwi55 lemon10 soyProtein20 water180 flax12 avocado25
fNAz03|Strawberry & mango protein shake with oats|strawberry105 mango45 soyProtein22 water160 flax18 oats15
fNAz04|Peach & blueberry protein shake with lemon|peach95 blueberries45 kale40 lemon10 soyProtein22 water180 chia16 avocado25
fNAz05|Strawberry & raspberry protein shake with cocoa|strawberry95 raspberry45 cocoa8 soyProtein22 water180 chia16 avocado25
fNAz06|Banana & peach protein shake with basil|banana55 peach45 kale40 basil4 soyProtein22 water180 flax16
fNAz07|Banana & strawberry protein shake with oats|banana55 strawberry55 spinach35 soyProtein20 water200 flax10 oats15
fNAz08|Peach & strawberry protein shake with mint|peach75 strawberry45 mint4 soyProtein20 water160 chia16 oats15
fNAz09|Strawberry & cherry protein shake with cocoa|strawberry105 cherry55 cocoa8 soyProtein22 water200 flax18
fNAz10|Peach & kiwi protein shake with avocado|peach85 kiwi65 soyProtein20 water200 flax12 avocado25
gESz01|Strawberry & cherry yogurt smoothie with lemon|strawberry85 cherry55 spinach75 lemon10 yogurt135 water90 flax12
gESz02|Peach & raspberry yogurt smoothie with lemon|peach75 raspberry65 spinach45 lemon10 yogurt150 water110 flax18 oats15
gESz03|Strawberry & peach yogurt smoothie with lemon|strawberry95 peach65 spinach75 lemon10 yogurt135 milkLow90 flax10
gESz04|Raspberry & cherry yogurt smoothie with basil|raspberry105 cherry45 spinach65 basil4 yogurt135 milkLow110 flax10
gESz05|Raspberry & mango yogurt smoothie with lime|raspberry105 mango55 spinach65 lime10 yogurt135 milkLow90 flax15 zucchini35
gESz06|Strawberry & blueberry yogurt smoothie with oats|strawberry75 blueberries55 spinach45 yogurt165 water125 flax12 oats15
gESz07|Peach & kiwi yogurt smoothie with spinach|peach95 kiwi65 spinach45 yogurt150 coconutWater110 flax16
gESz08|Strawberry & banana yogurt smoothie with lemon|strawberry95 banana40 spinach35 lemon10 yogurt165 water125 flax16 oats15
gESz09|Cherry & peach yogurt smoothie with beetroot|cherry75 peach55 spinach65 beet35 yogurt135 water110 flax12 avocado25
gESz10|Raspberry & pineapple yogurt smoothie with ginger|raspberry75 pineapple55 spinach75 ginger3 yogurt150 water110 flax18 oats15
pESz01|Raspberry & banana yogurt smoothie with almond butter|raspberry105 banana40 spinach35 yogurt165 water110 flax18 almondButter10
pESz02|Strawberry & kiwi yogurt smoothie with almond butter|strawberry85 kiwi55 spinach75 yogurt165 almondMilk90 flax18 almondButter10
pESz03|Cherry & blueberry yogurt smoothie with avocado|cherry95 blueberries65 spinach55 yogurt135 water110 flax16 avocado25
pESz04|Peach & banana yogurt smoothie with almond butter|peach105 banana40 spinach75 yogurt150 milkLow110 flax12 almondButter10
pESz05|Strawberry & pineapple yogurt smoothie with cucumber|strawberry75 pineapple45 spinach55 cucumber45 yogurt165 milkLow90 flax15
pESz06|Raspberry & blueberry yogurt smoothie with cocoa|raspberry85 blueberries65 spinach65 cocoa8 yogurt135 water110 flax18
pESz07|Peach & mango yogurt smoothie with ginger|peach85 mango55 spinach65 ginger3 yogurt180 water90 flax16
pESz08|Cherry & banana yogurt smoothie with basil|cherry75 banana40 spinach75 basil4 yogurt150 water110 flax16 avocado25
pESz09|Raspberry & kiwi yogurt smoothie with lemon|raspberry85 kiwi65 spinach35 lemon10 yogurt150 coconutWater125 flax15 almondButter10
pESz10|Peach & pineapple yogurt smoothie with lime|peach75 pineapple45 spinach75 lime10 yogurt165 milkLow110 flax18
vESz01|Strawberry & mango yogurt smoothie with almond butter|strawberry95 mango45 spinach75 yogurt135 milkLow125 chia10 almondButter10
vESz02|Raspberry & strawberry yogurt smoothie with oats|raspberry95 strawberry45 kale40 yogurt150 milkLow110 chia18 oats15
vESz03|Peach & blueberry yogurt smoothie with avocado|peach105 blueberries65 spinach55 yogurt135 milkLow110 chia12 avocado25
vESz04|Cherry & blueberry yogurt smoothie with beetroot|cherry85 blueberries65 spinach65 beet35 yogurt135 water90 chia16
vESz05|Cherry & raspberry yogurt smoothie with spinach|cherry85 raspberry45 spinach75 yogurt150 almondMilk90 chia10
vESz06|Peach & kiwi yogurt smoothie with cucumber|peach85 kiwi45 spinach55 cucumber45 yogurt150 water90 chia18
vESz07|Strawberry & banana yogurt smoothie with peanut butter|strawberry75 banana40 spinach45 yogurt180 water90 chia15 peanutButter12
vESz08|Raspberry & pineapple yogurt smoothie with almond butter|raspberry95 pineapple65 spinach75 yogurt135 milkLow90 chia16 almondButter10
vESz09|Cherry & strawberry yogurt smoothie with cocoa|cherry85 strawberry65 spinach75 cocoa8 yogurt135 milkLow110 chia12 avocado25
vESz10|Peach & mango yogurt smoothie with almond butter|peach95 mango45 spinach55 yogurt135 milkLow125 chia16 almondButter10
fESz01|Cherry & peach protein shake with kale|cherry85 peach55 kale40 soyProtein18 water160 flax18
fESz02|Raspberry & kiwi protein shake with chia|raspberry85 kiwi45 soyProtein20 water180 chia16
fESz03|Strawberry & pineapple protein shake with lemon|strawberry105 pineapple65 lemon10 soyProtein22 water200 flax12 oats15
fESz04|Cherry & banana protein shake with lemon|cherry105 banana40 kale30 lemon10 soyProtein20 water160 chia15 almondButter10
fESz05|Raspberry & mango protein shake with ginger|raspberry95 mango45 ginger3 soyProtein18 water160 chia15
fESz06|Strawberry & blueberry protein shake with cocoa|strawberry85 blueberries45 cocoa8 soyProtein18 water200 flax16 almondButter10
fESz07|Raspberry & banana protein shake with oats|raspberry105 banana40 soyProtein22 water160 flax12 oats15
fESz08|Strawberry & mango protein shake with lime|strawberry105 mango45 lime10 soyProtein22 water180 chia15 almondButter10
fESz09|Peach & pineapple protein shake with lemon|peach105 pineapple55 lemon10 soyProtein22 water180 chia15 oats15
fESz10|Raspberry & blueberry protein shake with cocoa|raspberry105 blueberries45 cocoa8 soyProtein22 water160 chia10
gTHz01|Banana & pineapple yogurt smoothie with ginger|banana55 pineapple55 spinach65 ginger3 yogurt135 water125 flax15
gTHz02|Mango & pineapple yogurt smoothie with lime|mango85 pineapple55 spinach75 lime10 yogurt135 almondMilk110 flax15
gTHz03|Banana & mango yogurt smoothie with basil|banana55 mango65 spinach75 basil4 yogurt135 water90 flax12 zucchini35
gTHz04|Pineapple & kiwi yogurt smoothie with basil|pineapple75 kiwi45 spinach75 basil4 yogurt135 water110 flax12
gTHz05|Mango & peach yogurt smoothie with lime|mango105 peach45 spinach65 lime10 yogurt180 almondMilk90 flax18
gTHz06|Pineapple & raspberry yogurt smoothie with ginger|pineapple95 raspberry65 spinach55 ginger3 yogurt150 coconutWater125 flax18
gTHz07|Mango & strawberry yogurt smoothie with basil|mango75 strawberry45 spinach75 basil4 yogurt165 coconutWater125 flax18
gTHz08|Banana & peach yogurt smoothie with ginger|banana55 peach65 spinach75 ginger3 yogurt150 milkLow90 flax12
gTHz09|Banana & kiwi yogurt smoothie with spinach|banana55 kiwi55 spinach75 yogurt180 milkLow90 flax10
gTHz10|Mango & raspberry yogurt smoothie with lime|mango75 raspberry45 spinach65 lime10 yogurt150 water90 flax18 oats15
pTHz01|Banana & blueberry yogurt smoothie with lemon|banana55 blueberries45 spinach75 lemon10 yogurt180 milkLow90 flax15
pTHz02|Pineapple & strawberry yogurt smoothie with lime|pineapple75 strawberry45 spinach75 lime10 yogurt135 water110 flax10 almondButter10
pTHz03|Banana & raspberry yogurt smoothie with cocoa|banana55 raspberry65 spinach75 cocoa8 yogurt165 water90 flax18 peanutButter12
pTHz04|Pineapple & peach yogurt smoothie with basil|pineapple75 peach45 spinach65 basil4 yogurt135 milkLow90 flax18 avocado25
pTHz05|Mango & kiwi yogurt smoothie with ginger|mango75 kiwi55 spinach65 ginger3 yogurt135 coconutWater90 flax12
pTHz06|Banana & strawberry yogurt smoothie with peanut butter|banana55 strawberry45 spinach75 yogurt180 water90 flax15 peanutButter12
pTHz07|Banana & cherry yogurt smoothie with avocado|banana55 cherry65 spinach75 yogurt165 water110 flax15 avocado25
pTHz08|Mango & peach yogurt smoothie with almond butter|mango105 peach65 spinach45 yogurt135 coconutWater90 flax16 almondButter10
pTHz09|Pineapple & kiwi yogurt smoothie with cucumber|pineapple105 kiwi45 spinach65 cucumber45 yogurt135 coconutWater90 flax16 almondButter10
pTHz10|Mango & raspberry yogurt smoothie with oats|mango85 raspberry45 spinach45 yogurt150 water110 flax16 oats15
vTHz01|Pineapple & raspberry yogurt smoothie with zucchini|pineapple95 raspberry45 spinach65 yogurt135 coconutWater110 flax15 zucchini35
vTHz02|Banana & blueberry yogurt smoothie with cocoa|banana55 blueberries45 spinach75 cocoa8 yogurt165 water110 chia12
vTHz03|Mango & strawberry yogurt smoothie with spinach|mango95 strawberry55 spinach75 yogurt135 coconutWater125 chia12
vTHz04|Pineapple & peach yogurt smoothie with oats|pineapple75 peach55 spinach55 yogurt165 water90 flax18 oats15
vTHz05|Pineapple & strawberry yogurt smoothie with ginger|pineapple85 strawberry65 spinach45 ginger3 yogurt180 water90 chia10 almondButter10
vTHz06|Mango & kiwi yogurt smoothie with lime|mango75 kiwi45 spinach55 lime10 yogurt165 almondMilk90 chia15
vTHz07|Banana & raspberry yogurt smoothie with basil|banana55 raspberry45 spinach75 basil4 yogurt165 milkLow90 chia10 peanutButter12
vTHz08|Banana & strawberry yogurt smoothie with beetroot|banana55 strawberry65 spinach35 beet35 yogurt165 water90 chia16 avocado25
vTHz09|Banana & peach yogurt smoothie with lime|banana55 peach65 spinach75 lime10 yogurt150 water90 chia18
vTHz10|Mango & pineapple yogurt smoothie with avocado|mango75 pineapple55 spinach65 yogurt150 milkLow90 chia10 avocado25
fTHz01|Banana & kiwi protein shake with ground flax|banana55 kiwi65 soyProtein20 coconutWater180 flax12
fTHz02|Pineapple & banana protein shake with kale|pineapple105 banana40 kale40 soyProtein22 coconutWater180 flax12
fTHz03|Mango & banana protein shake with cucumber|mango85 banana40 cucumber45 soyProtein22 water180 chia15 avocado25
fTHz04|Mango & kiwi protein shake with chia|mango95 kiwi55 soyProtein18 coconutWater180 chia16
fTHz05|Pineapple & peach protein shake with chia|pineapple85 peach55 soyProtein18 coconutWater180 chia16
fTHz06|Pineapple & strawberry protein shake with zucchini|pineapple75 strawberry45 kale30 soyProtein20 coconutWater200 chia15 zucchini35
fTHz07|Mango & raspberry protein shake with ground flax|mango75 raspberry45 soyProtein20 coconutWater180 flax16
fTHz08|Mango & peach protein shake with almond butter|mango85 peach55 spinach55 soyProtein22 coconutWater200 flax15 almondButter10
fTHz09|Pineapple & kiwi protein shake with kale|pineapple95 kiwi45 kale30 soyProtein18 coconutWater200 flax16
fTHz10|Pineapple & raspberry protein shake with ginger|pineapple85 raspberry45 ginger3 soyProtein18 coconutWater200 chia12 oats15
fTRm01|Raspberry & yogurt smoothie|yogurt120 cucumber100 raspberry55 milkLow100 chia20 spinach50
fTRm02|Kiwi mint & yogurt smoothie|yogurt120 cucumber100 kiwi50 mint4 milkLow160 chia20 spinach25
fTRm03|Strawberry & yogurt smoothie|yogurt120 cucumber100 strawberry55 milkLow100 chia20 spinach50
fTRm05|Pineapple & yogurt smoothie|yogurt120 cucumber100 pineapple45 basil4 milkLow100 chia20 spinach50
vTRm02|Peach & ginger smoothie with yogurt|yogurt120 cucumber100 peach55 ginger5 kiwi35 milkLow100 chia20 spinach40
vTRm04|Cherry cocoa smoothie with yogurt|yogurt120 cucumber100 cherry45 cocoa4 kiwi35 milkLow100 chia20 spinach50
gTRm01|Kiwi raspberry & yogurt smoothie|yogurt135 cucumber90 lemon12 kiwi32 raspberry35 milkLow90 flax14 spinach55
gTRm03|Strawberry cocoa & yogurt smoothie|yogurt135 cucumber90 lemon12 strawberry55 cocoa5 milkLow90 flax14 spinach55
gTRm04|Pineapple raspberry & yogurt smoothie|yogurt135 cucumber90 lemon12 pineapple32 raspberry38 milkLow90 flax14 spinach55
gTRz02|Raspberry & cherry yogurt smoothie with lemon|raspberry95 cherry45 spinach45 lemon10 yogurt150 water90 flax16 oats15
gTRz05|Strawberry & peach yogurt smoothie with cucumber|strawberry85 peach45 spinach55 cucumber45 yogurt135 almondMilk110 flax15
gTRz06|Peach & raspberry yogurt smoothie with cucumber|peach85 raspberry55 spinach55 cucumber45 yogurt135 almondMilk90 flax12 oats15
gTRz07|Cherry & strawberry yogurt smoothie with lemon|cherry75 strawberry55 spinach65 lemon10 yogurt165 milkLow90 flax18
gTRz08|Raspberry & kiwi yogurt smoothie with lemon|raspberry85 kiwi45 spinach35 lemon10 yogurt135 almondMilk90 flax18
gTRz09|Strawberry & kiwi yogurt smoothie with cucumber|strawberry105 kiwi55 spinach35 cucumber45 yogurt150 almondMilk90 flax16 oats15
gTRz10|Peach & mango yogurt smoothie with lemon|peach95 mango45 spinach75 lemon10 yogurt135 milkLow110 flax16
pTRz01|Cherry & blueberry yogurt smoothie with cocoa|cherry75 blueberries45 spinach75 cocoa8 yogurt135 water125 flax12 peanutButter12
pTRz02|Strawberry & pineapple yogurt smoothie with lime|strawberry105 pineapple55 spinach35 lime10 yogurt150 milkLow110 flax18 almondButter10
pTRz03|Raspberry & banana yogurt smoothie with basil|raspberry95 banana40 spinach65 basil4 yogurt135 water90 flax16 avocado25
pTRz04|Peach & banana yogurt smoothie with almond butter|peach105 banana40 spinach75 yogurt150 water125 flax10 almondButter10
pTRz05|Raspberry & mango yogurt smoothie with cucumber|raspberry75 mango45 spinach45 cucumber45 yogurt135 water90 flax15 avocado25
pTRz06|Cherry & peach yogurt smoothie with lemon|cherry85 peach45 spinach55 lemon10 yogurt150 water110 flax15 avocado25
pTRz07|Strawberry & blueberry yogurt smoothie with cocoa|strawberry75 blueberries45 spinach55 cocoa8 yogurt165 almondMilk110 flax10
pTRz08|Raspberry & blueberry yogurt smoothie with spinach|raspberry85 blueberries65 spinach75 yogurt165 milkLow110 flax15
pTRz09|Peach & kiwi yogurt smoothie with ginger|peach95 kiwi55 spinach65 ginger3 yogurt135 milkLow110 flax16 avocado25
pTRz10|Strawberry & banana yogurt smoothie with basil|strawberry95 banana40 spinach45 basil4 yogurt180 almondMilk110 flax15 avocado25
vTRz01|Raspberry & pineapple yogurt smoothie with mint|raspberry105 pineapple65 mint4 yogurt135 almondMilk90 flax12 oats15
vTRz03|Strawberry & mango yogurt smoothie with mint|strawberry105 mango45 spinach55 mint4 yogurt135 water90 flax16 almondButter10
vTRz05|Peach & pineapple yogurt smoothie with almond butter|peach105 pineapple55 spinach35 yogurt180 almondMilk110 chia12 almondButter10
vTRz06|Raspberry & strawberry yogurt smoothie with mint|raspberry95 strawberry65 spinach35 mint4 yogurt165 milkLow110 flax12 avocado25
vTRz07|Peach & blueberry yogurt smoothie with lemon|peach95 blueberries45 spinach75 lemon10 yogurt135 water110 chia15
vTRz08|Cherry & strawberry yogurt smoothie with mint|cherry75 strawberry65 spinach35 mint4 yogurt180 almondMilk110 flax12 avocado25
vTRz09|Cherry & raspberry yogurt smoothie with spinach|cherry75 raspberry45 spinach75 yogurt150 milkLow90 chia16
vTRz10|Peach & banana yogurt smoothie with avocado|peach95 banana40 spinach65 yogurt180 milkLow90 chia16 avocado25
fTRz04|Cherry & peach protein shake with oats|cherry105 peach55 kale40 soyProtein22 water200 chia16 oats15
fTRz06|Strawberry & pineapple protein shake with cucumber|strawberry85 pineapple45 cucumber45 soyProtein22 water200 flax18 oats15
fTRz07|Raspberry & banana protein shake with chia|raspberry105 banana40 soyProtein18 water160 chia10
fTRz08|Peach & kiwi protein shake with lime|peach105 kiwi55 lime10 soyProtein20 water160 chia18
fTRz09|Raspberry & mango protein shake with cucumber|raspberry105 mango45 cucumber45 soyProtein22 water200 flax18 zucchini35
fTRz10|Strawberry & banana protein shake with mint|strawberry105 banana40 mint4 soyProtein22 water180 flax18
gWAm03|Strawberry cocoa & spinach smoothie|spinach105 lime20 ginger4 strawberry55 cocoa5 yogurt45 milkLow220 flax14
gWAm04|Pineapple raspberry & spinach smoothie|spinach105 lime20 ginger4 pineapple32 raspberry38 yogurt45 milkLow265 flax10
gWAm06|Blueberry lemon & spinach smoothie|spinach95 ginger5 lime18 blueberries46 lemon12 yogurt45 milkLow265 flax14
gWAm07|Kiwi strawberry & spinach smoothie|spinach130 ginger5 lime18 kiwi33 strawberry40 yogurt45 milkLow220 flax14
gWAz01|Banana & pineapple yogurt smoothie with lime|banana55 pineapple55 spinach75 lime10 yogurt180 coconutWater110 flax16
gWAz02|Pineapple & mango yogurt smoothie with spinach|pineapple95 mango45 spinach75 yogurt165 coconutWater90 flax16
gWAz05|Banana & kiwi yogurt smoothie with ginger|banana55 kiwi45 spinach75 ginger3 yogurt135 almondMilk125 flax16
gWAz08|Mango & strawberry yogurt smoothie with lime|mango75 strawberry55 spinach65 lime10 yogurt135 coconutWater90 flax10 avocado25
gWAz09|Pineapple & raspberry yogurt smoothie with spinach|pineapple105 raspberry45 spinach45 yogurt135 almondMilk125 flax16
gWAz10|Mango & peach yogurt smoothie with ginger|mango75 peach45 spinach75 ginger3 yogurt150 milkLow110 flax16
pWAz01|Banana & mango yogurt smoothie with peanut butter|banana55 mango55 spinach65 yogurt135 almondMilk90 flax10 peanutButter12
pWAz02|Banana & cherry yogurt smoothie with spinach|banana55 cherry65 spinach75 yogurt180 almondMilk125 flax12
pWAz03|Pineapple & strawberry yogurt smoothie with lime|pineapple95 strawberry55 spinach45 lime10 yogurt150 water90 flax10 oats15
pWAz04|Banana & blueberry yogurt smoothie with ginger|banana55 blueberries45 spinach75 ginger3 yogurt150 milkLow110 flax16
pWAz05|Pineapple & kiwi yogurt smoothie with lime|pineapple75 kiwi65 spinach65 lime10 yogurt135 milkLow110 flax18
pWAz06|Mango & raspberry yogurt smoothie with spinach|mango105 raspberry55 spinach45 yogurt165 coconutWater90 flax15
pWAz07|Pineapple & peach yogurt smoothie with almond butter|pineapple95 peach55 spinach65 yogurt135 water125 flax18 almondButter10
pWAz08|Banana & raspberry yogurt smoothie with beetroot|banana55 raspberry65 spinach65 beet35 yogurt165 almondMilk90 flax18 almondButter10
pWAz09|Mango & kiwi yogurt smoothie with ginger|mango85 kiwi45 spinach75 ginger3 yogurt150 milkLow90 flax15
pWAz10|Banana & strawberry yogurt smoothie with cocoa|banana55 strawberry55 spinach55 cocoa8 yogurt150 almondMilk125 flax16
vWAz01|Banana & peach yogurt smoothie with beetroot|banana55 peach45 spinach75 beet35 yogurt180 water90 chia12
vWAz02|Pineapple & peach yogurt smoothie with cucumber|pineapple75 peach45 spinach75 cucumber45 yogurt135 milkLow90 chia12 almondButter10
vWAz03|Mango & strawberry yogurt smoothie with oats|mango75 strawberry55 spinach45 yogurt135 water110 chia10 oats15
vWAz04|Pineapple & raspberry yogurt smoothie with zucchini|pineapple75 raspberry45 spinach55 yogurt180 water90 flax18 zucchini35
vWAz05|Mango & kiwi yogurt smoothie with cucumber|mango95 kiwi65 spinach35 cucumber45 yogurt150 water90 chia15 almondButter10
vWAz06|Banana & blueberry yogurt smoothie with cocoa|banana55 blueberries65 spinach75 cocoa8 yogurt135 almondMilk125 flax16 almondButter10
vWAz07|Mango & peach yogurt smoothie with lime|mango85 peach45 spinach75 lime10 yogurt180 water90 chia15
vWAz08|Pineapple & kiwi yogurt smoothie with ginger|pineapple75 kiwi45 spinach55 ginger3 yogurt165 milkLow110 chia15
vWAz09|Banana & strawberry yogurt smoothie with basil|banana55 strawberry55 spinach65 basil4 yogurt180 water125 chia12 peanutButter12
vWAz10|Mango & raspberry yogurt smoothie with avocado|mango95 raspberry45 spinach65 yogurt150 almondMilk90 chia12 avocado25
fWAz01|Banana & cherry protein shake with ginger|banana55 cherry65 spinach75 ginger3 soyProtein22 water180 flax15
fWAz02|Pineapple & strawberry protein shake with spinach|pineapple105 strawberry55 spinach75 soyProtein18 water200 chia10
fWAz03|Mango & banana protein shake with peanut butter|mango85 banana40 spinach55 soyProtein18 water200 flax18 peanutButter12
fWAz04|Pineapple & mango protein shake with chia|pineapple85 mango55 soyProtein22 water200 chia18
fWAz05|Banana & kiwi protein shake with oats|banana55 kiwi45 spinach65 soyProtein20 water160 chia15 oats15
fWAz06|Banana & pineapple protein shake with peanut butter|banana55 pineapple55 soyProtein20 water180 chia16 peanutButter12
fWAz07|Banana & raspberry protein shake with ginger|banana55 raspberry55 spinach55 ginger3 soyProtein22 water180 flax15 peanutButter12
fWAz08|Mango & peach protein shake with zucchini|mango85 peach65 spinach75 soyProtein18 water160 chia16 zucchini35
fWAz09|Pineapple & peach protein shake with chia|pineapple95 peach45 soyProtein20 water160 chia16
fWAz10|Mango & kiwi protein shake with avocado|mango95 kiwi65 spinach65 soyProtein22 water180 chia16 avocado25
`.trim().split('\n')
 for (const row of rows) {
  const [id,label,weights] = row.split('|')
  const style = kitchens.get(id.slice(1,3))
  const edition = editions[id[0]]
  const title = style ? style+' · '+label : label
  const targets = style ? ['healthy','anemia','insulinResistance'] : []
  if (edition==='prenatal') targets.push('thyroid')
  kitchenBank.add(id,style||'Smoothie','smoothie',title,'blend',weights,style==='Indian'?'Fusion':'',null,{
   edition,targets,steps:()=>blendSteps(weights),bank:!!style,
   time:{prep:/chia|medjool/.test(weights)?15:5,cook:0},
   storage:{fridgeDays:0,freezeMonths:0,reheat:'Blend just before serving and drink cold.',addFresh:''}
  })
 }
})()
