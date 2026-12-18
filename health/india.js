// Title | cooking method | edible grams | finishing detail.
// Stable IDs follow row order in each section. Append new dishes at the end.
;(() => {
 const sections = {
 breakfast:`Jowar & spinach cheela|pancake|jowar35 besan30 water125 spinach90 onion35 ginger5 yogurt140 oliveOil5|Serve the curd as a cool dip.
Ragi dosa with masoor and chana|crepe|ragi40 besan20 water155 lentils75 chickpeas55 tomato90 garlic4 cumin2 oliveOil6 yogurt70|Mash the pulses lightly before filling the dosas.
Methi moong pudla|pancake|besan55 water110 methi55 moong90 tomato80 greenChili2 cumin2 oliveOil5 yogurt70
Curry leaf bajra upma|pilaf|bajra40 peas75 carrot65 moong110 ginger5 curryLeaf3 oliveOil5 yogurt100
Beetroot jowar thalipeeth|pancake|jowar40 besan25 water105 beet90 onion40 cumin2 chili1 oliveOil6 yogurt140|Press the batter into thick rounds with a damp spoon.
Dill & lauki besan rolls|crepe|besan55 water120 lauki140 dill10 onion35 cumin2 oliveOil5 tofu85
Masala tofu bhurji on atta toast|scramble|tofu115 tomato95 pepper75 onion25 turmeric1 ginger5 bread50 oliveOil4 cilantro6
Ragi amaranth adai|pancake|ragi30 besan40 water130 amaranth90 ginger6 curryLeaf3 oliveOil5 yogurt130
Mooli paratha-style wraps|crepe|wheatFlour45 besan15 water130 radish130 moong75 ginger4 cumin2 oliveOil5 yogurt100
Bajra matar daliya|porridge|bajra40 water170 peas95 carrot60 toor100 turmeric1 ginger5 oliveOil4 yogurt95
Palak kala chana toast|skillet|chickpeas120 spinach95 tomato85 garlic5 bread55 oliveOil4 yogurt90|Use cooked kala chana. Crush the chickpeas slightly to hold the topping together.
Carrot & coriander ragi uttapam|pancake|ragi40 besan30 water125 carrot75 pepper65 cilantro10 ginger4 oliveOil5 yogurt125
Moong chaat with sweet potato|char|moong145 sweetPotato110 tomato80 onion30 cumin2 lemon15 yogurt100 oliveOil5
Jowar paneer-style tofu kathi rolls|crepe|jowar40 besan20 water135 tofu100 pepper90 onion40 cumin2 chili1 oliveOil5 mint6
Cauliflower poha-style brown rice|pilaf|brownRice95 cauliflower160 peanuts12 curryLeaf4 moong115 ginger4 oliveOil4 yogurt75|Grate the cauliflower to the size of rice grains.
Cabbage & chana dal dhirde|pancake|besan55 water110 cabbage95 chickpeas70 ginger4 turmeric1 oliveOil5 yogurt90|Use cooked split Bengal gram for the filling.
Masoor & tomato breakfast rasam rice|porridge|rice80 lentils140 tomato125 garlic5 curryLeaf3 water150 oliveOil4 egg50
Kanda batata breakfast hash with curd|hash|potato115 onion60 pepper75 moong100 cumin1 turmeric1 yogurt140 oliveOil4`,
 soup:`Dill, garlic & ginger mooli dal soup|soup|radish125 lentils165 tomato90 dill10 garlic5 ginger6 yogurt90 oliveOil5 water300|Swirl the fragrant tempering through the dal just before serving.
Drumstick & toor sambar broth|soup|drumstick110 toor160 tomato105 curryLeaf3 cumin2 ginger5 tofu80 oliveOil4 water320
Ragi palak shorba|silky|spinach150 lentils130 onion40 ginger6 cumin2 yogurt100 oliveOil5 water340 ragi18
Bajra, lauki & moong stew soup|chowder|bajra32 lauki130 moong160 ginger5 garlic4 oliveOil6 yogurt110 water300
Kadhi-style pumpkin soup|silky|squash160 chickpeas130 turmeric1 ginger5 curryLeaf3 yogurt155 oliveOil4 water260
Charred tomato & masoor saar|silky|tomato210 lentils155 carrot70 cumin2 garlic4 oliveOil6 yogurt110 water250|For a smoky edge, blister the tomatoes in a dry pan before dicing.
Gavar & kala chana broth|soup|gavar115 chickpeas145 carrot65 ginger6 cumin2 tofu80 oliveOil4 water320|Use cooked black chickpeas.
Curry leaf arbi chowder|chowder|taro85 cauliflower140 moong135 curryLeaf4 garlic5 yogurt140 oliveOil4 water310
Winter melon & ginger rasam|soup|ashGourd175 tomato110 toor145 ginger8 cumin2 tofu85 oliveOil4 water250
Shepu pea & lentil velouté|silky|peas105 spinach90 lentils120 dill12 garlic5 yogurt105 oliveOil5 water300
Kovakkai & chana dal soup|soup|tindora130 tomato100 chickpeas130 onion35 turmeric1 cumin2 tofu75 oliveOil5 water310|Choose cooked split chana dal.
Keerai black-eyed pea broth|soup|amaranth130 blackEyed135 tomato120 ginger6 curryLeaf3 tofu75 oliveOil4 water320
Methi & roasted carrot dal soup|silky|methi55 carrot145 lentils150 garlic5 cumin1 yogurt125 oliveOil6 water300|Roast the carrot at 200 °C for 20 minutes before blending.
Turai moong pepper soup|chowder|turai155 pepper95 moong155 ginger6 garlic4 oliveOil5 yogurt130 water300`,
 lunch:`Bajra drumstick khichdi with curry leaves|stew|bajra50 drumstick115 moong150 carrot70 curryLeaf4 ginger6 turmeric1 oliveOil6 yogurt100|Mash a third of the moong for a creamy khichdi.
Palak tofu with jowar bhakri rolls|crepe|jowar45 besan20 water150 spinach160 tofu125 garlic5 ginger5 oliveOil5
Baingan bharta & chana rice|char|eggplant185 tomato105 chickpeas145 brownRice85 onion40 cumin2 oliveOil6 yogurt100|Mash the smoky eggplant into the tomatoes before adding the rice.
Lauki chana dal with jeera rice|stew|lauki175 chickpeas145 rice85 tomato100 cumin2 garlic5 ginger4 oliveOil5 yogurt105|Use cooked split Bengal gram.
Ragi roti-style rajma wraps|crepe|ragi40 wheatFlour25 water145 beans135 tomato100 pepper65 ginger5 cumin2 oliveOil5 yogurt75
Tindora peanut masala pulao|pilaf|tindora140 brownRice100 moong145 peanuts16 curryLeaf4 turmeric1 oliveOil5 yogurt80
Chaulai dal with lemon rice|bowl|amaranth145 lentils165 brownRice110 curryLeaf4 garlic4 lemon18 oliveOil6 yogurt75
Matar mushroom tofu keema|scramble|peas115 mushrooms90 tofu110 tomato130 garlic6 ginger5 chili1 oliveOil5 cilantro8
Gavar bhaji & kabuli chana|skillet|gavar135 chickpeas150 potato75 tomato85 garlic4 cumin2 oliveOil5 yogurt115
Karela, onion & masoor fry|hash|bitterGourd95 onion60 lentils170 pepper90 cumin2 turmeric1 oliveOil6 yogurt140
Mooli moong koshimbir bowl|bowl|radish120 moong165 cucumber95 brownRice80 cilantro8 peanuts15 cumin2 oliveOil4 yogurt110
Gobi matar ragi pockets|crepe|ragi45 besan25 water150 cauliflower140 peas100 ginger6 cumin2 oliveOil6 yogurt135
Palak masoor & beet pulao|pilaf|spinach130 lentils135 brownRice90 beet95 garlic5 ginger4 oliveOil5 yogurt110
Kachcha kela podimas with toor|hash|plantain125 toor155 cabbage105 curryLeaf4 turmeric1 ginger5 oliveOil6 yogurt120|Crush the tender plantain into coarse crumbs.
Methi bajra teheri|pilaf|bajra50 methi70 carrot110 tofu120 onion40 cumin2 oliveOil5
Turai masala with kala chana|stew|turai170 chickpeas155 tomato130 garlic5 ginger6 oliveOil5 yogurt130|Use black chickpeas cooked until tender.
Chicken tikka millet bowl|bowl|bajra42 chicken105 pepper125 onion40 tomato70 paprika2 cumin2 garlic5 oliveOil5 yogurt90|Coat hot chicken with a spoonful of the spiced vegetables.
Jowar avocado chana frankie|crepe|jowar40 besan25 water150 chickpeas105 pepper90 onion40 cumin2 avocado45 oliveOil5 yogurt100
Shepu dal with French beans|skillet|lentils170 greenBeans130 tomato105 dill12 garlic6 onion30 oliveOil5 yogurt100`,
 dinner:`Masoor-stuffed ragi masala dosa|crepe|ragi45 besan20 water155 lentils120 potato80 tomato75 onion40 ginger5 curryLeaf3 oliveOil5 yogurt90
Suran & chickpea sukka|hash|suran120 chickpeas155 tomato115 onion45 curryLeaf4 turmeric1 oliveOil6 yogurt110
Bajra kaddu pongal|porridge|bajra48 moong155 squash145 ginger6 cumin2 curryLeaf3 water180 oliveOil6 yogurt90
Bhindi do pyaza with dal|char|okra170 onion85 lentils155 tomato85 cumin2 turmeric1 oliveOil6 yogurt120|Add half the onions near the end so they stay crisp.
Cabbage & carrot thoran with chana|wok|cabbage145 carrot85 chickpeas155 coconut18 curryLeaf4 ginger5 oliveOil4 yogurt125
Tandoori gobhi & mint curd|tray|cauliflower210 pepper100 chickpeas135 cumin2 paprika2 garlic6 mint7 oliveOil6 yogurt160
Toor dal & ridge gourd khichdi|stew|turai145 toor165 brownRice90 tomato85 curryLeaf3 ginger5 oliveOil5 yogurt100
Palak chicken saag with brown rice|stew|spinach175 chicken100 tomato110 brownRice95 garlic6 ginger5 cumin2 oliveOil6 yogurt55
Masala egg & moong curry|skillet|egg100 moong135 tomato155 onion50 ginger6 cumin2 oliveOil5 cilantro8
Bajra biryani with beans & dill|pilaf|bajra52 greenBeans120 carrot85 tofu120 dill10 ginger5 cumin2 oliveOil5
Lauki kofta-style besan cakes|pancake|besan60 water90 lauki125 tomato125 garlic5 ginger5 cumin2 oliveOil6 yogurt145|Grate and squeeze the gourd well before folding it into the batter.
Chaulai & tofu poriyal|wok|amaranth165 tofu135 peas85 curryLeaf3 garlic5 coconut12 oliveOil4
Taro & chickpea chaat with ginger|char|taro90 chickpeas130 pepper85 onion40 cumin2 ginger5 lemon15 oliveOil6 yogurt125
Sweet potato rajma masala|stew|sweetPotato115 beans130 tomato165 onion55 ginger6 garlic4 cumin2 oliveOil5 yogurt115
Jowar methi masala crepes|crepe|jowar45 besan25 water155 methi80 tofu110 pepper90 garlic5 oliveOil6
Kovakkai & lentil usal|skillet|tindora155 lentils155 tomato105 onion35 ginger5 cumin2 oliveOil5 yogurt120
Drumstick, pumpkin & dal kootu|stew|drumstick105 squash135 moong160 coconut15 curryLeaf3 cumin2 oliveOil4 tofu75
Beetroot chana tikki with suva raita|pancake|besan50 water85 chickpeas80 beet95 ginger5 cumin2 oliveOil5 dill10 yogurt120|Crush the chickpeas and grate the beet before combining.
Aloo shimla mirch tofu skillet|hash|potato130 pepper155 tofu125 onion45 cumin2 turmeric1 oliveOil5 cilantro8`
 }
 for (const [slot,rows] of Object.entries(sections)) rows.split('\n').forEach((row,i)=>{
  const [title,type,parts,note]=row.split('|')
  const id='wIN'+slot[0]+String(i+1).padStart(2,'0')
  kitchenBank.add(id,'Indian',slot,title,type,parts,/tofu|avocado|velouté|toast/i.test(title)?'Fusion':'Healthy Twist',note)
 })
})()
