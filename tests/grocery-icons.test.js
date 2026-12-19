const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
const {pantry,groceryIcon} = vm.runInNewContext(
 read('ingredients.js') + '\n' + read('grocery-icons.js') + '\n;({pantry,groceryIcon})'
)

test('each pantry item has a distinct decorative tile in the grocery sheet', () => {
 const tiles = new Set()
 for (const {ingredient_id:id} of pantry.ingredients) {
  const icon = groceryIcon(id)
  assert.match(icon,/aria-hidden="true"/)
  const cell = icon.match(/viewBox="(\d+) (\d+) 1 1"/)
  assert.ok(cell && +cell[1] < 12 && +cell[2] < 16, id)
  assert.ok(!tiles.has(cell[0]),id)
  tiles.add(cell[0])
 }
 assert.match(groceryIcon('ing_carrots'),/viewBox="0 0 1 1"/)
 assert.match(groceryIcon('ing_new'),/🛒/)
})

test('the offline app includes the grocery artwork and its lookup', () => {
 const worker = read('sw.js')
 for (const file of ['grocery-icons.js','photos/groceries.webp']) {
  assert.ok(fs.existsSync(path.join(__dirname,'..',file)))
  assert.ok(worker.includes("'./"+file+"'"),file)
 }
})
