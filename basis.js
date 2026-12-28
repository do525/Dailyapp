'use strict'
const $=s=>document.querySelector(s), box=$('dialog'), key='dagritme1'
const names=['Start','Geldzaken','Sport','Koken','Mijn dag','Coaches']
const icons={
  Coaches:'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 3v18m4-13h4m-4 4h3',
  Start:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  Geldzaken:'M21 8H5a2 2 0 010-4h13v4M3 6v12q0 2 2 2h16V8M21 12h-6v4h6',
  Sport:'M2 10v4m3-8v12m3-10v8m0-4h8m0-4v8m3-10v12m3-8v4',
  Koken:'M5 15a5 5 0 012-10q5-7 10 0a5 5 0 012 10v6H5z M5 17h14',
  Calorieën:'M12 2c1 4-5 5-3 10-2-1-3-3-3-4-7 10 1 15 6 14 8 0 12-10 0-20ZM12 14c-4 4-2 7 0 8 3-1 5-4 0-8Z',
  run:'M14 4a1.8 1.8 0 1 0 3.6 0A1.8 1.8 0 1 0 14 4M6 10l3-3 5 1-3 6 4 2v6m-4-8-3 4H3m11-10 3 4h4',
  open:'M6 18 18 6m-12 0h12v12',
  'Mijn dag':'M3 5h18v16H3z M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4',
  plus:'M5 12h14M12 5v14', arrow:'M4 12h16m-6-6 6 6-6 6',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
  settings:'M3 6h4m4 0h10M7 4h4v4H7zM3 17h10m4 0h4m-8-2h4v4h-4z',
  heart:'M12 21S2 14 2 8a5.5 5.5 0 0110-3A5.5 5.5 0 0122 8c0 6-10 13-10 13Z',
  clock:'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M12 6v6l4 2',
  search:'M10 3a7 7 0 1 1 0 14 7 7 0 1 1 0-14M15 15l6 6',
  check:'M4 12l5 5 11-11',basket:'M2 9h20l-3 11H5zM7 9l4-6m6 6-4-6m-3 10v3m4-3v3'
}
const icon=(i,fill=false)=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[i]}"/></svg>`
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const persoonlijk=s=>`<span translate="no">${esc(s)}</span>`
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const today=()=>iso(new Date()), asDate=d=>new Date(d+'T12:00')
const offset=(d,n)=>{let a=asDate(d);a.setDate(a.getDate()+n);return iso(a)}
const fmt=(d,long=false)=>asDate(d).toLocaleDateString(taal.locale,long?{weekday:'long',day:'numeric',month:'long'}:{day:'numeric',month:'short'})
const week=d=>Array.from({length:7},(_,i)=>offset(d,i-(asDate(d).getDay()+6)%7))
const shortDays=['Ma','Di','Wo','Do','Vr','Za','Zo']
const euro=n=>(n/100).toLocaleString(taal.locale,{style:'currency',currency:'EUR'}),sum=arr=>arr.reduce((a,b)=>a+b,0)
const uid=()=>crypto.randomUUID(),dateOK=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&iso(asDate(d))===d
let page=0,tab=0,day=today(),menuDay=today(),month=day.slice(0,7),data,toastId
let filter='Alles',query='',favs=false,fast=false
function normalize(v){
  const fresh={version:2,library:1,money:[],sport:[],recipes:structuredClone(standaard),plan:{},shop:[],tasks:[],journal:{},habits:[],limits:{},goals:[],fixed:[],routines:[],minutes:120,people:2,stars:[],clocks:[]}
  fresh.recipeEdition=3
  fresh.consumed=[]
  fresh.gym=[]
  fresh.eigenOefeningen=[]
  fresh.eigenGym=false
  fresh.bodyKg=null
  fresh.allergies=allergieKeuze(!!v)
  fresh.coach=coach.nieuw()
  if(!v)return fresh
  if(v.version===2){
    if((v.recipeEdition||1)<fresh.recipeEdition){
      const known=new Set(v.recipes.map(x=>x.name))
      const additions=v.recipeEdition===2?wereldkeuken:[...kookboek,...wereldkeuken]
      v.recipes.push(...structuredClone(additions.filter(x=>!known.has(x.name))))
      v.recipeEdition=fresh.recipeEdition
    }
    return {...fresh,...v}
  }
  if(!v.library)for(const x of dishes)if(!v.recipes.some(y=>y.name===x.name))v.recipes.push(x)
  for(const x of standaard.slice(24))if(!v.recipes.some(y=>y.name===x.name))v.recipes.push(x)
  let plan={}
  for(const [d,id] of Object.entries(v.plan))plan[d+'|2']={id,n:2}
  return {...fresh,recipes:v.recipes,money:v.money,sport:v.sport,plan}
}
function verify(v){
  const ensure=b=>{if(!b)throw Error('Ongeldige back-up')}
  if(v.budget)ensure(validBudget(v.budget))
  ensure(validAllergies(v.allergies))
  ensure(coach.geldig(v.coach))
  const str=s=>typeof s==='string',num=n=>Number.isSafeInteger(n)&&n>=0,ids=a=>Array.isArray(a)&&a.length&&a.every(i=>num(i)&&geldigeOefening(i,v))
  ensure(Array.isArray(v.eigenOefeningen)&&v.eigenOefeningen.every(geldigeEigenOefening))
  if(v.trainingConcept!=null)ensure(geldigConcept(v.trainingConcept,v))
  for(const k of ['money','sport','recipes','shop','tasks','habits','goals','fixed','routines'])ensure(Array.isArray(v[k])&&v[k].every(x=>x&&str(x.name)))
  for(const k of ['journal','limits','plan'])ensure(v[k]&&typeof v[k]==='object'&&!Array.isArray(v[k]))
  for(const x of v.recipes)ensure(str(x.items)&&str(x.steps)&&num(x.min)&&(!x.photo||/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x.photo)))
  for(const x of [...v.money,...v.sport])ensure(dateOK(x.date)&&str(x.kind))
  for(const x of v.money.concat(v.fixed))ensure(num(x.amount))
  ensure(v.bodyKg==null||Number.isFinite(v.bodyKg)&&v.bodyKg>0&&v.bodyKg<=700)
  ensure(Array.isArray(v.consumed))
  ensure(Array.isArray(v.gym)&&v.gym.every(s=>str(s)&&gymStations.includes(s))&&typeof v.eigenGym==='boolean')
  for(const x of v.consumed){
    ensure(x&&str(x.name)&&dateOK(x.date)&&slots.includes(x.group)&&eetEenheden.includes(x.unit))
    ensure(Number.isFinite(x.rate)&&x.rate>=0&&x.rate<=100000&&Number.isFinite(x.amount)&&x.amount>0&&x.amount<=100000)
    ensure(typeof x.estimated==='boolean')
  }
  for(const x of v.recipes)ensure(x.kcal==null||num(x.kcal)&&x.kcal<=100000)
  for(const x of v.fixed)ensure(num(x.day)&&x.day>=1&&x.day<=31&&str(x.id))
  for(const x of v.tasks)ensure((!x.time||str(x.time))&&(x.studyLang===undefined||talen.bekend(v.coach,x.studyLang)))
  for(const x of v.shop)ensure(x.qty==null||Number.isFinite(x.qty))
  for(const limit of Object.values(v.limits))ensure(num(limit))
  for(const x of v.sport){
    ensure(x.activeKcal==null||num(x.activeKcal))
    ensure(x.estimated==null||typeof x.estimated==='boolean')
    ensure(num(x.min)&&(x.km==null||Number.isFinite(x.km)&&x.km>0))
    ensure(x.place==null||['Thuis','Sportschool'].includes(x.place))
    ensure(x.laps==null||(num(x.laps)&&x.laps>0&&Number.isFinite(x.pool)&&x.pool>0))
    ensure(x.score==null||str(x.score))
    if(x.series!=null)ensure(Array.isArray(x.series)&&x.series.every(r=>geldigeSerie(r,v)))
  }
  for(const [k,x] of Object.entries(v.plan))ensure(dateOK(k.slice(0,10))&&/^\|[0-3]$/.test(k.slice(10))&&num(x.id)&&v.recipes[x.id]&&num(x.n)&&x.n>=1&&x.n<=20)
  for(const x of v.habits.concat(v.tasks))ensure(Array.isArray(x.done)&&x.done.every(dateOK)&&dateOK(x.date)&&(!x.ids||ids(x.ids)))
  for(const x of v.routines)ensure(ids(x.ids))
  for(const x of v.goals)ensure(num(x.target)&&num(x.saved))
  ensure(Array.isArray(v.stars)&&v.stars.every(str)&&num(v.minutes)&&num(v.people)&&v.people>0&&v.people<=20)
  ensure(Array.isArray(v.clocks)&&v.clocks.every(c=>str(c.name)&&num(c.end)))
  for(const [k,val] of Object.entries(v.journal))ensure(dateOK(k)&&val&&typeof val==='object'&&(!val.water||num(val.water))&&(val.notes==null||str(val.notes))&&(val.kop==null||str(val.kop))&&(val.concept==null||str(val.concept.kop)&&str(val.concept.notes))&&(val.sleep==null||Number.isFinite(val.sleep)))
  return v
}
function init(){
  let date=today()
  render();tick();setInterval(()=>{
    if(!data)return
    if(today()!==date&&!box.open){
      if(day===date)day=today()
      if(menuDay===date)menuDay=today()
      if(sportDay===date)sportDay=today()
      if(coach.datum===date)coach.datum=today()
      if(month===date.slice(0,7))month=today().slice(0,7)
      date=today();render()
    }
    tick()
  },500)
}
function persist(){return account.persist()}
function notify(text){
  const el=$('#toast');el.textContent=text;el.hidden=false;clearTimeout(toastId);toastId=setTimeout(()=>el.hidden=true,3200)
}
function save(msg){closeBox();persist().then(ok=>{if(msg&&ok)notify(msg)});render()}
function closeBox(){if(box.open)box.close()}
function modal(title,content){
  $('#title').textContent=title;$('#body').innerHTML=content
  if(!box.open)box.showModal()
  box.scrollTop=0
}
function go(i,t=0,d){
  closeBox();page=i;tab=t;filter='Alles';query='';fast=favs=false;equipmentFilter=''
  if(i===2)sportFilter=''
  if(i===4)day=d||today()
  if(i===5)coach.datum=d&&dateOK(d)&&d<=today()?d:today()
  if(i===3)menuDay=d||today()
  render();scrollTo(0,0)
}
function render(){
  if(!data)return
  document.body.dataset.page=page;document.title=document.querySelector('meta[name=application-name]').content+' · '+taal.tekst(names[page])
  const nav=$('nav'),main=$('main')
  // Eén navigatiebalk, ook wanneer hij onder de klok staat.
  nav.className=page===0?'dock':''
  nav.innerHTML=page===0?dockItems(true):[0,4,3,2,1,5].map(i=>`<button ${page===i?'class="active" aria-current="page"':''} onclick="go(${i})">${icon(names[i])}${names[i]}</button>`).join('')
  main.innerHTML=[start,moneyPage,sportPage,kitchenPage,dayPage,coach.pagina][page]()
  if(page===0)main.append(nav)
  else $('#backup').before(nav)
  if($('#results'))browse()
  if($('#schemaLijst'))filterSchemas()
  tick()
}
function heading(title,btn='',subtitle=fmt(today(),true)){
  return `<div class="row heading"><div><div class="overline">${esc(subtitle)}</div><h1>${esc(title)}</h1></div>${btn}</div>`
}
const tabs=list=>`<div class="tabs">${list.map((n,i)=>`<button class="${tab===i?'selected':''}" onclick="tab=${i};render()">${esc(n)}</button>`).join('')}</div>`
const field=(label,key,value='',type='text',extra='')=>`<label>${esc(label)}<input name="${key}" type="${type}" value="${esc(value)}" ${extra} ></label>`
const select=(label,key,options,value)=>`<label>${esc(label)}<select name="${key}">${options.map(o=>{let [v,n]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${String(v)===String(value)?'selected':''}>${esc(n)}</option>`}).join('')}</select></label>`
const textarea=(label,k,v='',extra='')=>`<label>${label}<textarea name="${k}" ${extra}>${esc(v)}</textarea></label>`
const nameField=(label,value)=>field(label,'name',value,'text','required maxlength="95" pattern=".*\\S.*"')
const dateField=d=>field('Datum','date',d,'date','required min="1900-01-01" max="9999-12-31"')
const numberField=(label,k,v,min=1,max=1440)=>field(label,k,v,'number',`required min="${min}" max="${max}"`)
const progress=(n,total)=>`<progress value="${Math.max(n,0)}" max="${Math.max(total,1)}"></progress>`
const add=(label,action)=>`<button class="primary" onclick="${action}">${icon('plus')}${label}</button>`
const empty=text=>`<div class="empty">${text}</div>`
const pencil=(action,label='Wijzig')=>`<button class="plain" onclick="${action}">${label}</button>`
function form(title,content,submit,remove,btn='Opslaan'){
  modal(title,`<form id="form">${content}<div class="row actions"><button class="primary">${btn}</button>${remove?'<button type="button" class="danger" id="remove">Verwijderen</button>':''}</div></form>`)
  $('#form').onsubmit=e=>{e.preventDefault();submit(Object.fromEntries(new FormData(e.target)),e.target)}
  if(remove)$('#remove').onclick=()=>{if(confirm('Wil je dit verwijderen?'))remove()}
}
function dockItems(interactive){
  return [4,3,2,1,6,5].map(i=>{
    const name=names[i]||'Calorieën'
    const label=`<span class="dockIcon d${i===5?6:i===6?5:i}">${icon(name)}</span>${name}`
    return interactive?`<button onclick="go(${i===6?'4,5':i})">${label}</button>`:`<span>${label}</span>`
  }).join('')
}
const plainSearch=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim()
function browse(){
  const sport=page===2,items=sport?moves:data.recipes
  let n=0
  const order=sport?sportKeuze():variedOrder(items)
  $('#results').innerHTML=order.map(i=>{
    const x=items[i]
    const g=sport?x.group:groupOf(x),star=data.stars.includes(page+'-'+i)
    if(sport&&equipmentFilter&&equipment(i)!==equipmentFilter)return ''
    if(sport&&!beschikbaar(i))return ''
    const tags=sport?[equipment(i),x.spieren||'',x.station||'',x.alias||'']:foodTags(x)
    if((!sport&&blocked(x))||(filter!=='Alles'&&g!==filter&&!tags.includes(filter))||(favs&&!star)||(fast&&x.min>20)||(query&&!taal.zoek([x.name,x.items,g,...tags]).includes(plainSearch(query))))return ''
    n++
    return `<article class="card"><button class="openCard" onclick="${sport?'exercise':'readRecipe'}(${i})">
      ${sport?pose(i):foodPic(x)}
      <div class="caption"><div class="meta">${esc(g)} <span>·</span> ${sport?esc(x.reps):x.min+' min'}</div><h3>${esc(x.name)}</h3>${sport?`<small class="materialTag">${equipment(i)}</small>`:''}</div></button>
      <button class="fav ${star?'liked':''}" aria-label="Favoriet ${esc(x.name)}" aria-pressed="${star}" onclick="starItem(${i})">${icon('heart',star)}</button></article>`
  }).join('')||empty('Geen resultaten. Kies een ander filter of wis je zoekterm.')
  $('#count').textContent=n+(sport?n===1?' oefening':' oefeningen':n===1?' recept':' recepten')
}
function starItem(i){
  let k=page+'-'+i
  data.stars=data.stars.includes(k)?data.stars.filter(a=>a!==k):[...data.stars,k]
  persist();browse()
}
function library(sport){
  const groups=sport?[...new Set(sportKeuze().map(i=>moves[i].group))]:['Mexicaans','Kip','Vis','Vlees',...slots,'Eigen']
  const gearList=sportLocatie==='Sportschool'?soortenToestel:gearOptions
  return `<div class="search"><div>${icon('search')}<input type="search" placeholder="${sport?'Zoek op oefening of spiergroep':'Zoek op gerecht of ingrediënt'}" value="${esc(query)}" oninput="query=this.value;browse()"></div>
  <button class="${favs?'active':''}" onclick="favs=!favs;render()">${icon('heart',favs)} Favorieten</button>
  ${sport?`<select aria-label="Materiaal" id="equipmentFilter" onchange="equipmentFilter=this.value;browse()"><option value="">${sportLocatie==='Sportschool'?'Alle apparaten':'Alle materialen'}</option>${gearList.map(m=>`<option ${m===equipmentFilter?'selected':''}>${m}</option>`).join('')}</select>`:`<button class="${fast?'active':''}" onclick="fast=!fast;render()">${icon('clock')} Tot 20 min</button>`}</div>
  <div class="row filters"><div class="buttons">${['Alles',...groups].map(g=>`<button class="${filter===g?'active':''}" data-filter="${esc(g)}" onclick="filter=this.dataset.filter;render()">${esc(g)}</button>`).join('')}</div><small id="count"></small></div>
  <div id="results" class="grid"></div>`
}
function timer(name,secs){
  data.clocks.push({name,end:Date.now()+1000*secs});persist();tick()
}
function timerDialog(name='Focus',min=25){
  form('Timer starten',nameField('Naam',name)+numberField('Minuten','min',min),x=>{timer(x.name,+x.min*60);closeBox()},null,'Start')
}
const clockText=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
function tick(){
  if(page===0)updateHomeClock()
  const area=box.open?box:document.body
  const el=$('#clocks')
  if(!area.contains(el)||(!box.open&&el.parentElement!==document.body))area.append(el)
  data.clocks.forEach((c,i)=>{
    const s=Math.max(0,Math.ceil((c.end-Date.now())/1000))
    let b=el.children[i]
    if(!b){b=document.createElement('button');el.append(b)}
    b.textContent=c.name+' · '+(s?clockText(s):'Klaar!')+'  ×'
    b.className=s?'':'ready'
    b.onclick=()=>{if(s&& !confirm('Timer stoppen?'))return;data.clocks.splice(i,1);persist();tick()}
  })
  while(el.children.length>data.clocks.length)el.lastChild.remove()
  if($('#elapsed'))updateSession()
}
function settings(){
  modal('Instellingen',`${taal.kiezer()}<hr>${account.panel()}
  <hr><div class="row"><div><h3>Voeding</h3><small>${allergySummary()}</small></div>
  <button onclick="editAllergies()">${icon('Koken')} Allergieën</button></div>
  <hr><h3>Voorkeuren</h3><form id="prefs">${numberField('Standaard aantal personen','people',data.people,1,20)}${numberField('Eigen sportdoel per week (minuten)','minutes',data.minutes,1,10080)}<button class="primary">Opslaan</button></form>
  <hr><small>Timers geven een melding in de geopende app. LifeVizo verstuurt geen meldingen op de achtergrond.</small>`)
  $('#prefs').onsubmit=e=>{e.preventDefault();data.people=+e.target.elements.people.value;data.minutes=+e.target.elements.minutes.value;save()}
  if($('#restore'))$('#restore').onchange=account.restore
}
