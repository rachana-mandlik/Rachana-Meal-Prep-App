const test = require('node:test')
const assert = require('node:assert/strict')
const {link, caption, website} = require('../recipe-import.js')

test('a caption keeps amounts, notes and source while stripping list markers', () => {
 const recipe = caption('Spiced tea\nFamily recipe\n📝 Ingredients:\n• 1 cup milk\n- 2 tsp tea\nSteps:\n1. Simmer\n2. Strain\nNotes: Serve hot\nhttps://example.org/post')
 assert.deepEqual(recipe,{
  title:'Spiced tea', ingredients:'1 cup milk\n2 tsp tea', method:'Simmer\nStrain',
  notes:'Family recipe\nServe hot', source:'https://example.org/post'
 })
})
test('unstructured posts and bare links are retained', () => {
 assert.equal(caption('Soup\nUse leftover carrots.').notes,'Use leftover carrots.')
 assert.equal(caption('https://example.org/reel').source,'https://example.org/reel')
 assert.equal(caption('Ingredients\n2 tomatoes').ingredients,'2 tomatoes')
})
test('only web links without embedded credentials are accepted', () => {
 for (const value of ['javascript:alert(1)','file:///tmp','https://user:pass@example.com','invalid']) assert.equal(link(value),undefined)
 assert.equal(link('https://example.org').hostname,'example.org')
})
test('finds a recipe inside a graph and handles nested steps and yield arrays', () => {
 const data = {'@graph':[
  {'@type':'Article'},
  {'@type':['Thing','Recipe'],name:'Peas &amp; rice',recipeIngredient:['1 cup peas','2 cups rice'],
   recipeYield:['2','2 servings'],totalTime:'PT1H20M',
   recipeInstructions:[{itemListElement:[{text:'<b>Cook</b> rice.'},{text:'Add peas.'}]},'Serve.']}
 ]}
 const html = `<script type="application/ld+json">broken</script>
 <script type='application/ld+json'>${JSON.stringify(data)}</script>`
 assert.deepEqual(website(html),{title:'Peas & rice',ingredients:'1 cup peas\n2 cups rice',yield:'2',time:'1 hr 20 min',method:'Cook rice.\nAdd peas.\nServe.'})
 assert.equal(website('<script>window.recipe = {}</script>'),undefined)
})
