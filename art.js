// Seeded overhead illustrations of the ingredients in each bowl
function illustrate(canvas,r){
 const c=canvas.getContext('2d')
 let seed=r.id+17
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const palette={barley:'bc9859',beet:'9d1745',prawns:'ff9a74',sardines:'998e85',buckwheat:'ba8545',bulgur:'eac275',besan:'e6ad47',butterBeans:'efdcb9',peas:'7fb434',asparagus:'709437',greenBeans:'5b962e',potato:'f4d284',couscous:'ebc87a',walnuts:'ac6937',peanuts:'c7914c',pumpkin:'657c42',zucchini:'9abc48',mushrooms:'bc976f',chickpeas:'efb852',tomato:'ef4324',pepper:'ef542a',spinach:'34743c',parsley:'387532',basil:'449435',chicken:'edbf81',salmon:'f98253',turkey:'eec096',tuna:'cb8860',egg:'fffcdd',feta:'fffdeb',tofu:'f8db96',avocado:'adcd49',cucumber:'c6df83',corn:'ffce28',carrot:'ff8523',sweetPotato:'ef762a',onion:'de83ac',beans:'542f39',lentils:'a87c39',rice:'edd4a1',quinoa:'e9bb75',pasta:'f4c161',blueberry:'374676',banana:'ffe892',raspberry:'c82345',strawberry:'f23343',kiwi:'95c742',mango:'ffb916',pineapple:'ffdc54',orange:'ff9821',apple:'ffecac',almonds:'a85c26',broccoli:'428031',bread:'bc7636',chia:'393331',oats:'dbc183',peanutButter:'b8732c',cocoa:'653721',milk:'fffdf3',yogurt:'fffdf3'}
 function oval(x,y,w,h,color,a=0){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fill()
 }
 c.fillStyle=['#e6d9bb','#d6dec9','#f1ceb1','#d8dfdf','#eacbc5'][r.id%5];c.fillRect(0,0,600,390)
 c.translate(300,195)
 c.shadowColor='#492c1b65';c.shadowBlur=22;c.shadowOffsetY=14
 let radius=r.type===1?150:184
 oval(0,0,radius,radius,'#fffdf4')
 c.shadowColor='transparent'
 oval(0,0,radius-10,radius-10,'#dedace')
 radius-=18
 oval(0,0,radius,radius,'#faf4df')
 c.clip()
 const parts=Object.keys(r.items).filter(k=>palette[k])
 if(r.type===1){
 oval(0,0,radius,radius,'#'+palette[parts.includes('spinach')?'spinach':parts[0]])
 oval(0,0,radius,radius,'#fff6dc55')
 for(let i=0;i<320;i++)oval(rand()*300-150,rand()*300-150,rand()*4,2,'#ffffff50')
 c.rotate(.55);c.fillStyle='#fffcde';c.fillRect(-10,-200,20,180);oval(0,-20,10,9,'#744135')
 }else{
 const draw=(k,x,y,s)=>{
 c.save();c.translate(x,y);c.rotate(rand()*6.28);c.scale(s,s)
 let color='#'+palette[k]
 oval(2,4,19,15,'#39200c44')
 if(['feta','tofu','mango','pepper','chicken','salmon','turkey','tuna','sweetPotato','pineapple','bread'].includes(k)){
 c.fillStyle=color;c.fillRect(-20,-14,40,31);c.fillStyle='#fff5';c.fillRect(-20,-14,40,5)
 c.fillStyle='#77381944';c.fillRect(-20,11,40,6)
 if(['chicken','turkey','salmon'].includes(k))for(let j=-12;j<16;j+=10)c.fillRect(j,-12,3,23)
 }else if(['spinach','basil','parsley','avocado'].includes(k)){
 oval(0,0,32,14,color);oval(0,-5,25,6,'#ffffff22');oval(0,0,29,1,'#e1ed9788')
 }else{
 let round=['tomato','cucumber','egg','kiwi','banana','blueberry'].includes(k)
 oval(0,0,18,round?18:13,k==='cucumber'?'#296038':color)
 oval(-2,-2,15,round?15:10,color)
 if(k==='egg')oval(0,0,10,10,'#ffb913')
 if(['tomato','cucumber','kiwi','banana'].includes(k)){
 oval(0,0,13,13,'#fff3')
 for(let j=0;j<9;j++){c.rotate(.698);oval(8,0,3,1.4,k==='kiwi'?'#333':'#fff3b4')}
 }
 oval(-6,-6,6,2,'#fff7',-.45)
 }
 c.restore()
 }
 for(let i=0;i<220;i++)draw(r.type===2?'oats':'spinach',rand()*360-180,rand()*360-180,1)
 parts.forEach((k,j)=>{
 let a=j*6.283/parts.length-.7
 let size=['quinoa','rice','couscous','bulgur','buckwheat','lentils','oats','chia'].includes(k)?.38:['corn','beans','peas','peanuts','pumpkin','chickpeas','almonds','feta'].includes(k)?.69:1.23
 for(let i=0;i<Math.min(290,50/size**2);i++){
 let t=a+(rand()-.5)*6.5/parts.length,d=Math.sqrt(rand())*radius
 draw(k,Math.cos(t)*d,Math.sin(t)*d,size*(.7+rand()*.5))
 }
 })
 for(let i=0;i<65;i++)draw(r.type===2?'almonds':'parsley',rand()*330-165,rand()*330-165,rand()*.28)
 }
 let pixels=c.getImageData(0,0,600,390)
 for(let i=0;i<pixels.data.length;i+=4){let n=rand()*15-7;for(let j=0;j<3;j++)pixels.data[i+j]+=n}
 c.putImageData(pixels,0,0)
}
