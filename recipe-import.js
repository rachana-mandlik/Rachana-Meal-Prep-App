// Treat everything from a post or website as plain text, never live HTML.
const recipeImport = (() => {
 function link(value) {
  try {
   const url = new URL(value)
   if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url
  } catch {}
 }

 function caption(text) {
  const fields = {title:'', ingredients:'', method:'', notes:''}
  const source = text.match(/https?:\/\/[^\s<>]+/i)?.[0]
  if (link(source)) {
   fields.source = source
   text = text.replace(source,'')
  }
  let section = 'notes'
  for (let line of text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)) {
   const heading = line.match(/^[^\p{L}\p{N}]*(ingredients?|instructions?|method|steps?|directions?|preparation|how to make|notes?)\s*(?:[:：-]\s*(.*)|[^\p{L}\p{N}]*)$/iu)
   if (heading) {
    section = /^ingredient/i.test(heading[1]) ? 'ingredients' : /^note/i.test(heading[1]) ? 'notes' : 'method'
    line = heading[2] || ''
    if (!line) continue
   } else if (section==='notes' && !fields.title && !fields.ingredients && !fields.method && line.length<=120) {
    fields.title = line
    continue
   }
   if (section==='ingredients') line = line.replace(/^[-*•]\s*/, '')
   if (section==='method') line = line.replace(/^(?:step\s*)?\d+[.):]\s+/i,'')
   fields[section] += (fields[section] ? '\n' : '') + line
  }
  return fields
 }

 function clean(s) {
  return String(s ?? '').replace(/<[^>]*>/g,'').replace(/&(amp|quot|apos|nbsp|lt|gt|#\d+|#x[\da-f]+);/gi,(entity,key)=>{
   if (key.startsWith('#')) {
    const n = Number(key.slice(1).replace(/^x/i,'0x'))
    return n <= 0x10ffff ? String.fromCodePoint(n) : entity
   }
   return {amp:'&',quot:'"',apos:"'",nbsp:' ',lt:'<',gt:'>'}[key.toLowerCase()]
  }).trim()
 }
 function lines(value) {
  if (Array.isArray(value)) return value.map(lines).filter(Boolean).join('\n')
  if (typeof value==='object' && value) return lines(value.itemListElement || value.text || value.name)
  return clean(value)
 }
 function duration(value) {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:\d+S)?$/i.exec(value)
  if (!match) return clean(value)
  return [match[1] && +match[1]+' hr', match[2] && +match[2]+' min'].filter(Boolean).join(' ')
 }
 function website(html) {
  for (const script of html.matchAll(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi)) {
   let data
   try { data = JSON.parse(script[1]) } catch { continue }
   const pending = [data]
   while (pending.length) {
    const item = pending.pop()
    if (!item || typeof item!=='object') continue
    if ([].concat(item['@type']).some(t=>/(^|\/)Recipe$/i.test(t))) {
     return {title:clean(item.name), ingredients:lines(item.recipeIngredient),
      method:lines(item.recipeInstructions), yield:clean([].concat(item.recipeYield)[0]),
      time:duration(item.totalTime)}
    }
    for (const child of Object.values(item)) pending.push(child)
   }
  }
 }
 return {link, caption, website}
})()
if (typeof module!=='undefined') module.exports = recipeImport
