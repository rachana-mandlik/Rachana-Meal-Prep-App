const $=id=>document.getElementById(id)
let saved=new Set(),onlySaved=false
try{saved=new Set(JSON.parse(localStorage.rachanaMealPrepSaved ?? localStorage.sprigPantry ?? '[]'))}catch{}
const choices=(arr,name,kind)=>arr.map((x,i)=>`<label><input type="${kind}" name="${name}" value="${i}" ${kind==='radio'&&!i?'checked':''}>${x}</label>`).join('')
$('filters').innerHTML=`<fieldset><h3>Diet</h3>${choices(diets,'diet','radio')}<label><input type="checkbox" name="noEgg">Exclude eggs</label></fieldset>
<fieldset><h3>Meal type</h3>${choices(types,'meal','checkbox')}</fieldset>
<fieldset><h3>Nutrition</h3><small>Minimum per serving</small>${nutrients.slice(0,6).map((n,i)=>`<label>${n} (${units[i]})<input type="number" step="any" min="0" placeholder="0" name="n${i}"></label>`).join('')}</fieldset>`
nutrients.forEach(n=>$('sort').add(new Option('Highest '+n.toLowerCase())))
function stats(r,indices){
 return '<div class="stats">'+indices.map(i=>`<div><small>${nutrients[i]}</small><b>${r.values[i]} ${units[i]}</b></div>`).join('')+'</div>'
}
function show(r){
 $('detail').innerHTML=`<button id="close" aria-label="Close">×</button><small>${types[r.type]} · ${diets[r.diet]}</small><h2>${r.title}</h2>${r.person?mealPhoto(r):""}
 <b>${r.person?r.person+" · ":""}1 serving · ${r.time} min active prep</b><p>Times assume pre-cooked ingredients where listed. ${r.person?"Added oil 0 ml. Weights below are for one person.":""}</p>
 ${stats(r,[0,5,6,7,8,3,4,1,2,9,10])}<h3>Ingredients</h3><ul>${Object.entries(r.items).map(([k,g])=>`<li>${g} g ${names[k]||k}</li>`).join('')}</ul>
 <h3>Method</h3><ol>${(r.method||steps(r)).map(s=>'<li>'+s+'</li>').join('')}</ol>
 <small>Estimated per serving using <a href="https://fdc.nal.usda.gov/download-datasets/" target="_blank" rel="noopener">USDA FoodData Central, SR Legacy</a>. Values vary by brand and preparation. ${r.items.chunks?"Dry defatted soy flour is used as a proxy for soya chunks. Check your packet.":""}</small>`
 $('close').onclick=()=>$('detail').close()
 $('detail').showModal()
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){illustrate(e.target,recipes[e.target.dataset.id]);observer.unobserve(e.target)}
}),{rootMargin:'300px'})
function badge(){
 $('saved').querySelector('b').textContent=saved.size
 $('saved').classList.toggle('active',onlySaved)
 $('saved').setAttribute('aria-pressed',onlySaved)
}
function render(){
 badge()
 const form=new FormData($('filters')),diet=+form.get('diet'),typesSelected=form.getAll('meal').map(Number)
 const mins=nutrients.map((_,i)=>+form.get('n'+i))
 const words=$('query').value.toLowerCase().trim().split(/\s+/)
 const sort=$('sort').selectedIndex
 const list=recipes.filter(r=>(!form.get("noEgg")||!r.items.egg)&&(!onlySaved||saved.has(r.id))&&(!diet||diet===r.diet)&&(!typesSelected.length||typesSelected.includes(r.type))&&mins.every((v,i)=>r.values[i]>=v)&&words.every(w=>r.search.includes(w)))
 if(sort===0)list.sort((a,b)=>Math.floor(a.id%25/3)-Math.floor(b.id%25/3))
 else list.sort((a,b)=>sort===1?a.time-b.time:b.values[sort-2]-a.values[sort-2])
 const indices=[...new Set([sort-2,...mins.map((m,i)=>m?i:-1),0,5,3].filter(i=>i>=0))].slice(0,3)
 $('count').textContent=list.length+(onlySaved?' saved':'')+' recipe'+(list.length===1?'':'s')
 observer.disconnect()
 $('grid').innerHTML=list.length?'':'<p>No matches. Try resetting filters or switching off Saved.</p>'
 for(const r of list){
 const el=document.createElement('article')
 el.innerHTML=`<canvas width="600" height="390" data-id="${r.id}" aria-hidden="true"></canvas><button class="heart" aria-label="Save ${r.title}"></button>
 <div class="info"><div class="meta"><span class="tag ${r.diet===2?'meat':''}">${diets[r.diet]}</span><span>◷ ${r.time} min</span></div>
 <button class="title">${r.title}</button>${stats(r,indices)}</div>`
 const heart=el.querySelector('.heart')
 function update(){const on=saved.has(r.id);heart.textContent=on?'♥':'♡';heart.classList.toggle('on',on);heart.setAttribute('aria-pressed',on)}
 update()
 heart.onclick=e=>{
 e.stopPropagation()
 if(saved.has(r.id))saved.delete(r.id);else saved.add(r.id)
 try{localStorage.rachanaMealPrepSaved=JSON.stringify([...saved])}catch{}
 update();badge();if(onlySaved)render()
 }
 el.onclick=()=>show(r)
 $('grid').append(el)
 observer.observe(el.querySelector('canvas'))
 }
}
$('filters').oninput=$('query').oninput=$('sort').onchange=render
$('saved').onclick=()=>{onlySaved=!onlySaved;render()}
$('reset').onclick=()=>{$('filters').reset();$('query').value='';$('sort').selectedIndex=0;onlySaved=false;render()}
document.querySelector('aside h2').onclick=()=>$('filters').classList.toggle('show')
render()
