'use strict'
const slots=['Ontbijt','Lunch','Avondeten','Snack']
const groupOf=x=>x.group||standaard.find(r=>r.name===x.name)?.group||'Eigen'
function foodPic(x){
  if(x.photo)return `<img class="food uploaded" alt="${esc(x.name)}" src="${esc(x.photo)}">`
  const id=recipeIds.get(x.name)??-1
  if(id>=27){
    const tile=id-27
    return `<div class="food" role="img" aria-label="Illustratie van ${esc(x.name)}" style="--image:url(recepten-${Math.floor(tile/16)}.webp);--size:400%;--x:${tile%4*100/3}%;--y:${Math.floor(tile%16/4)*100/3}%"></div>`
  }
  if(id<0)return `<svg class="food custom" viewBox="0 0 360 260">${drawings[2]}</svg>`
  return `<div class="food" role="img" aria-label="Illustratie van ${esc(x.name)}" style="--image:url(gerechten-${Math.floor(id/9)}.webp);--x:${id%3*50}%;--y:${Math.floor(id%9/3)*50}%"></div>`
}
function kitchenPage(){
  const blockedCount=data.recipes.filter(blocked).length
  return heading('Koken',add('Recept','editRecipe()'))+tabs(['Recepten','Weekmenu','Boodschappen ('+data.shop.filter(x=>!x.done).length+')'])+allergyNotice(true,blockedCount)+
    (tab===0?library(false):tab===1?planner():shopping())
}
function editRecipe(i=-1){
  const x=data.recipes[i]||{}
  form(i<0?'Eigen recept':'Recept aanpassen',allergyNotice()+nameField('Naam',x.name)+select('Maaltijd','group',[...slots,'Eigen'],groupOf(x))+numberField('Bereidingstijd in minuten','min',x.min)+
    field('Kcal per persoon (optioneel)','kcal',x.kcal,'number','min="0" max="100000" placeholder="Leeg laten voor een schatting indien mogelijk"')+
    textarea('Ingrediënten voor 2 personen, één per regel','items',x.items,'required placeholder="200 g rijst"')+textarea('Bereiding','steps',x.steps,'required')+
    '<small>De tekstcontrole herkent bekende termen, maar kan allergenen missen.</small>'+
    '<label>Eigen foto (optioneel)<input id="photo" type="file" accept="image/jpeg,image/png,image/webp"></label>'+
    (x.photo?'<label class="check"><input type="checkbox" name="clear">Eigen foto verwijderen</label>':''),async y=>{
      if(blocked(y))return alert('Recept niet opgeslagen. Mogelijke match met je allergieën: '+hitText(allergyMatches(y))+'. Controleer de ingrediënten en bereiding.')
      if(!y.items.trim()||!y.steps.trim())return alert('Vul de ingrediënten en bereiding in.')
      if(x.photo&&!y.clear)y.photo=x.photo
      delete y.clear
      const file=$('#photo').files[0]
      if(file){
        const current=$('#form')
        try{
          if(!['image/jpeg','image/webp','image/png'].includes(file.type))throw Error()
          current.querySelector('.primary').disabled=true
          const bitmap=await createImageBitmap(file)
          if(!box.open||current!==$('#form')){bitmap.close();return}
          const canvas=document.createElement('canvas'),ratio=Math.min(1,600/Math.max(bitmap.width,bitmap.height))
          canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio))
          canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close()
          y.photo=canvas.toDataURL('image/jpeg',.78)
        }catch{current.querySelector('.primary').disabled=false;return alert('Kies een leesbare JPG, PNG of WebP.')}
      }
      if(y.kcal==='')delete y.kcal
      else y.kcal=+y.kcal
      y.min=+y.min;data.recipes[i<0?data.recipes.length:i]=y
      filter='Alles';query='';fast=favs=false;save('Recept opgeslagen')
    },i<0?null:()=>{
      data.recipes.splice(i,1)
      for(const [k,r] of Object.entries(data.plan)){if(r.id===i)delete data.plan[k];else if(r.id>i)r.id--}
      data.stars=data.stars.filter(a=>a!=='3-'+i).map(a=>a.startsWith('3-')&&+a.slice(2)>i?'3-'+(+a.slice(2)-1):a)
      save()
    })
}
function ingredient(line,n){
  const found=line.trim().match(/^(\d+(?:[,.]\d+)?|½|¼|¾)\s*(.*)$/)
  if(!found)return {name:line.trim(),qty:null}
  const amount=({'½':.5,'¼':.25,'¾':.75}[found[1]]??Number(found[1].replace(',','.')))*n/2
  return {name:found[2],qty:amount}
}
const ingredients=(x,n)=>x.items.split('\n').filter(a=>a.trim()).map(a=>ingredient(a,n))
const itemLabel=x=>(x.qty!=null?Number(x.qty).toLocaleString(taal.locale,{maximumFractionDigits:3})+' ':'')+x.name
function ingredientList(i,n){
  return ingredients(data.recipes[i],n).map(x=>`<label class="check"><input type="checkbox"><span>${esc(itemLabel(x))}</span></label>`).join('')
}
function origineleBereiding(x,n){
  return taal.origineel(x.name,[ingredients(x,n).map(itemLabel).join('\n'),...cookSteps(x)])
}
function pasPortiesAan(i,n){
  $('#ingredients').innerHTML=ingredientList(i,n)
  const origineel=$('#body .originalText')
  if(origineel)origineel.outerHTML=origineleBereiding(data.recipes[i],n)
}
function readRecipe(i,n=data.people,d=today(),slot){
  const x=data.recipes[i]
  if(blocked(x))return alert('Recept verborgen door je allergiefilter: '+hitText(allergyMatches(x)))
  const steps=cookSteps(x)
  modal(x.name,`${foodPic(x)}<div class="row section"><b>${esc(groupOf(x))} · ${x.min} min</b>
    <button onclick="cookTimer()">${icon('clock')} Kooktimer</button></div>
    <div class="buttons"><button class="primary" onclick="plan('${d}',${i},undefined,+$('#portion').value)">${icon('Mijn dag')} Inplannen</button>
    <button onclick="addFood(${i},+$('#portion').value)">${icon('basket')} Naar lijst</button>${pencil('editRecipe('+i+')')}</div>
    ${origineleBereiding(x,n)}${energieRecept(i,d,slot)}${allergyNotice()}${safePrep(x)}<div class="row"><h3>Ingrediënten</h3><select aria-label="Porties" id="portion" onchange="pasPortiesAan(${i},+this.value)">${Array.from({length:20},(_,k)=>`<option value="${k+1}" ${k+1===n?'selected':''}>${k+1} ${k?'personen':'persoon'}</option>`).join('')}</select></div>
    <div id="ingredients">${ingredientList(i,n)}</div>
    <div class="row section"><h3>Bereiding</h3><button onclick="cookMode(${i},+$('#portion').value,'${d}',0)">Stap voor stap ${icon('arrow')}</button></div>${steps.map((s,k)=>`<label class="check step"><input type="checkbox"><span><b>${k+1}.</b> ${esc(s)}</span></label>`).join('')}`)
  tick()
}
const cookSteps=x=>x.steps.trim().replace('Verdeel alles over twee kommen','Verdeel alles over de porties').split(/(?:\n+|(?<=[.!?])\s+(?=[A-Z]))/).filter(Boolean)
function cookMode(i,n,d,k){
  const x=data.recipes[i],steps=cookSteps(x),args=`${i},${n},'${d}'`
  modal(x.name,`<div class="row"><b>Stap ${k+1} van ${steps.length}</b><button onclick="cookTimer()">${icon('clock')} Kooktimer</button></div>
    ${progress(k+1,steps.length)}
    <p class="cookStep">${esc(steps[k])}</p>${taal.origineel(x.name,[steps[k]])}
    <div class="row section">${pencil(k?`cookMode(${args},${k-1})`:`readRecipe(${args})`,k?'Vorige':'Recept')}
      <button class="primary" onclick="${k===steps.length-1?'closeBox()':`cookMode(${args},${k+1})`}">${k===steps.length-1?'Klaar':'Volgende'} ${icon('arrow')}</button></div>
    <details><summary>Ingrediënten · ${n} pers.</summary>${ingredientList(i,n)}</details>${safePrep(x)}${allergyNotice()}`)
}
function cookTimer(){
  const val=prompt('Hoeveel minuten moet de kooktimer lopen?','10')
  if(val===null)return
  if(!Number.isInteger(+val)||+val<1||+val>1440)return alert('Vul 1 tot 1440 hele minuten in.')
  timer('Kooktimer',+val*60)
}
function plan(d,id,slot,n=data.people){
  if(slot===undefined)slot=Math.max(0,slots.indexOf(groupOf(data.recipes[id])))
  let old=data.plan[d+'|'+slot],fixed=id===undefined
  if(fixed){id=old?.id??'';n=old?.n??data.people}
  const choices=data.recipes.map((x,i)=>[i,x.name]).filter(([i])=>!blocked(data.recipes[i])).sort(([a],[b])=>Number(groupOf(data.recipes[b])===slots[slot])-Number(groupOf(data.recipes[a])===slots[slot]))
  form('Maaltijd plannen',dateField(d)+select('Maaltijd','slot',slots.map((g,i)=>[i,g]),slot)+field('Zoeken','zoek','','search','placeholder="Gerecht of ingrediënt"')+select('Recept','id',[['','Kies een recept'],...choices],id)+numberField('Personen','n',n,1,20),x=>{
    if(x.id===''||blocked(data.recipes[x.id]))return alert('Kies een recept dat past bij je filters.')
    const k=x.date+'|'+x.slot
    if(data.plan[k]&&(!fixed||k!==d+'|'+slot)&&!confirm('De bestaande maaltijd vervangen?'))return
    if(fixed&&old)delete data.plan[d+'|'+slot]
    data.plan[k]={id:+x.id,n:+x.n};menuDay=x.date
    save('Ingepland op '+fmt(x.date))
  },fixed&&old?()=>{delete data.plan[d+'|'+slot];save()}:null)
  const fields=$('#form').elements
  function filterOptions(){
    const term=plainSearch(fields.zoek.value),chosen=fields.id.value
    const list=choices.filter(([i])=>taal.zoek([data.recipes[i].name,data.recipes[i].items]).includes(term))
    const score=i=>Number(groupOf(data.recipes[i])===slots[+fields.slot.value])*2+Number(data.stars.includes('3-'+i))
    list.sort(([a],[b])=>score(b)-score(a)||data.recipes[a].name.localeCompare(data.recipes[b].name,'nl'))
    const selectEl=fields.id
    selectEl.replaceChildren(new Option(list.length?'Kies een recept ('+list.length+')':'Geen recepten gevonden',''))
    for(const [i,name] of list)selectEl.add(new Option(name,i))
    if(list.length===1)selectEl.selectedIndex=1
    else if(list.some(([i])=>String(i)===chosen))selectEl.value=chosen
  }
  fields.zoek.oninput=fields.slot.onchange=filterOptions
  filterOptions()
}
function weekNav(d,variable){
  const w=week(d)
  return `<div class="row weekNav"><button aria-label="Vorige week" onclick="${variable}=offset(${variable},-7);render()">${icon('prev')}</button><button onclick="${variable}=today();render()">${fmt(w[0])} – ${fmt(w[6])} ${w[6].slice(0,4)}</button><button aria-label="Volgende week" onclick="${variable}=offset(${variable},7);render()">${icon('next')}</button></div>`
}
function planned(d,s){
  const r=data.plan[d+'|'+s]
  return r&&!blocked(data.recipes[r.id])?r:null
}
function mealRow(d,s){
  const r=planned(d,s),x=r&&data.recipes[r.id]
  const saved=data.plan[d+'|'+s]
  if(!r&&saved)return `<div class="line mealRow"><div class="danger"><b>${slots[s]} · recept verborgen</b><br>${esc(hitText(allergyMatches(data.recipes[saved.id])))}</div>${pencil(`plan('${d}',undefined,${s})`,'Vervangen')}</div>`
  return `<div class="line mealRow">${x?`<button class="plain mealBtn" onclick="readRecipe(${r.id},${r.n},'${d}',${s})">${foodPic(x)}<div><small>${slots[s]} · ${r.n} pers.</small><br>${esc(x.name)}</div></button>${pencil(`plan('${d}',undefined,${s})`)}`:`<button class="plain" onclick="plan('${d}',undefined,${s})">${icon('plus')} ${slots[s]}</button>`}</div>`
}
function planner(){
  return `<div class="row section">${weekNav(menuDay,'menuDay')}<div class="buttons"><button onclick="fillWeek()">Lege plekken vullen</button><button class="primary" onclick="weekToList()">${icon('basket')} Week naar lijst</button></div></div>
  <div class="grid two">${week(menuDay).map(d=>`<div class="panel"><div class="row"><h3>${fmt(d,true)}</h3>${pencil(`go(4,0,'${d}')`,icon('arrow'))}</div>${slots.map((_,s)=>mealRow(d,s)).join('')}</div>`).join('')}</div>`
}
function fillWeek(){
  form('Weekmenu aanvullen',`<p>Vul alleen de lege plekken in deze week met verschillende recepten. Bestaande keuzes blijven staan.</p>${slots.map((g,s)=>`<label class="check"><input type="checkbox" name="s${s}" checked> ${g}</label>`).join('')}`+numberField('Personen','n',data.people,1,20),x=>{
    let count=0
    slots.forEach((g,s)=>{
      if(!x['s'+s])return
      const pool=data.recipes.map((r,i)=>i).filter(i=>groupOf(data.recipes[i])===g&&!blocked(data.recipes[i]))
      if(!pool.length)return
      count+=mixMeals(pool,s,+x.n)
    })
    save(count+' maaltijden toegevoegd')
  },null,'Week vullen')
}
function addItems(list){
  for(const a of list){
    const same=data.shop.find(x=>!x.done&&x.name.toLowerCase()===a.name.toLowerCase()&&x.qty!=null&&a.qty!=null)
    if(same)same.qty+=a.qty
    else data.shop.push({...a,done:false})
  }
}
function addFood(id,n){
  if(blocked(data.recipes[id]))return alert('Dit recept past niet bij je allergiefilters.')
  addItems(ingredients(data.recipes[id],n));save('Ingrediënten op je boodschappenlijst gezet')
}
function weekToList(){
  const list=[]
  for(const d of week(menuDay))for(let s=0;s<4;s++){const r=planned(d,s);if(r)list.push(...ingredients(data.recipes[r.id],r.n))}
  if(!list.length)return notify('Plan eerst een maaltijd.')
  const skipped=week(menuDay).some(d=>slots.some((_,s)=>data.plan[d+'|'+s]&&!planned(d,s)))
  if(!confirm((skipped?'Verborgen recepten worden overgeslagen. ':'')+'Ingrediënten van deze week toevoegen? Hoeveelheden worden bij je bestaande lijst opgeteld.'))return
  addItems(list);tab=2;save()
}
function aisle(x){
  const v=x.name.toLowerCase()
  if(/kip|biefstuk|gehakt|zalm|kabeljauw|garnalen/.test(v))return 'Vlees en vis'
  if(/melk|ei\b|eieren|yoghurt|kaas|room|mozzarella|kwark|feta|boter/.test(v))return 'Zuivel en eieren'
  if(/olie|honing|zout|kaneel|paprikapoeder|komijn|saus|rijst|pasta|linzen|spaghetti|fusilli|havermout|bonen|kikkererwten/.test(v))return 'Voorraadkast'
  if(/appel|peer|aardbei|tomaat|tomaten|ui\b|avocado|banaan|bananen|komkommer|courgette|spinazie|bieslook|citroen|bessen|pompoen|meloen|wortel|erwten|limoen|paprika|knoflook|munt|basilicum|dille|mango|broccoli|peterselie|gember/.test(v))return 'Groente en fruit'
  return 'Overig'
}
function shopping(){
  const done=data.shop.filter(x=>x.done).length
  const sorted=Object.groupBy(data.shop,x=>x.done?'Afgevinkt':aisle(x))
  return `<div class="row section"><h2>${done} van ${data.shop.length} afgevinkt</h2><div class="buttons">${done?pencil('clearShop()','Afgevinkte wissen'):''}${pencil("editMoney(-1,true)","Uitgave boeken")}${add('Product','newProduct()')}</div></div>
    <div class="grid two">${['Groente en fruit','Vlees en vis','Zuivel en eieren','Voorraadkast','Overig','Afgevinkt'].map(g=>sorted[g]?`<div class="panel"><h3>${g}</h3>${sorted[g].map(x=>{
      const i=data.shop.indexOf(x)
      if(blocked(x))return `<div class="line"><div class="danger"><b>Controleer · ${esc(hitText(allergyMatches(x)))}</b><br>${esc(itemLabel(x))}</div><button class="plain" aria-label="Product verwijderen" onclick="data.shop.splice(${i},1);save()">×</button></div>`
      return `<div class="line"><label class="check"><input type="checkbox" ${x.done?'checked':''} onchange="data.shop[${i}].done=this.checked;save()"><span>${esc(itemLabel(x))}</span></label><button class="plain" aria-label="Product verwijderen" onclick="data.shop.splice(${i},1);save()">×</button></div>`
    }).join('')}</div>`:'').join('')||empty('Voeg een product toe of zet je weekmenu op de lijst.')}</div>`
}
function newProduct(){
  form('Product toevoegen',nameField('Product met hoeveelheid',''),x=>{
    if(blocked(x))return alert('Product niet toegevoegd. Controleer je allergieën: '+hitText(allergyMatches(x)))
    addItems([ingredient(x.name,2)]);save()
  })
}
function clearShop(){if(confirm('Alle afgevinkte boodschappen wissen?')){data.shop=data.shop.filter(x=>!x.done);save()}}
