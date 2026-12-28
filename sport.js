'use strict'
const presets=[
  {name:'Een actieve start',ids:[16,7,0,5,2]},
  {name:'Sterke benen',ids:[0,1,2,3,4]},
  {name:'Schouders en armen',ids:[7,6,5,8,9]},
  {name:'Stabiele romp',ids:[14,11,10,12,13]},
  {name:'Conditie thuis',ids:[16,17,18,19]},
  {name:'Korte beweegpauze',ids:[6,7,2]},
  {name:'Hele lichaam',ids:[16,0,5,3,11,17]},
  {name:'Kracht met lichte gewichten',ids:[7,28,30,8,29,31,27]},
  {name:'Benen en balans',ids:[16,25,20,21,23,24,22]},
  {name:'Conditie zonder springen',ids:[17,39,18,37,16]},
  {name:'Romp op de mat',ids:[11,32,33,34,35,36,41]},
  {name:'Rustig losmaken',ids:[7,43,40,41,42]},
  {name:'Kracht zonder materiaal',ids:[16,20,26,21,32,3,40]}
]
let session=null,sportDay=today()
let sportLocatie='Thuis'
const sportKeuze=()=>sportLocatie==='Sportschool'?gymVolgorde:thuisVolgorde
const trainingLocatie=ids=>ids.some(i=>moves[i].machine)?'Sportschool':'Thuis'
function selectLocatie(place){
  sportLocatie=place
  filter='Alles';equipmentFilter=query='';favs=false
  render()
}
function locatieKnoppen(place,planning=false){
  return `<div class="locatieSet"><div class="locationPicker" role="group" aria-label="Trainingslocatie">${['Thuis','Sportschool'].map((loc,i)=>{
    const count=planning||tab===1?routines().filter(x=>trainingLocatie(x.ids)===loc).length+' schema’s':(i?gymVolgorde:thuisVolgorde).length+' oefeningen'
    return `<button aria-label="${loc}" aria-pressed="${loc===place}" onclick="${planning?'chooseWorkout':'selectLocatie'}('${loc}')">
      ${i?icon('Sport'):'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 11 12 3 22 11 M5 9v12h5v-7h4v7h5V9"/></svg>'}
      <span>${loc}<small>${count}</small></span></button>`
  }).join('')}</div>${planning?'':foto.locatie(0)+foto.locatie(1)}</div>`
}
const routines=()=>presets.concat(data.routines)
const sportMins=d=>sum(data.sport.filter(x=>x.date===d).map(x=>x.min))
function trainingGear(x){
  return [...new Set(x.ids.map(equipment))].filter(m=>m!=='Zonder materiaal').join(' · ')||'Zonder materiaal'
}
function moveInfo(i){
  const m=equipment(i)
  if(moves[i].machine)return `<p class="materialTag">${m}</p><p class="machineFocus">${moves[i].spieren}</p><p class="notice"><b>Instellen</b><br>${esc(moves[i].setup)||'Volg de instructies van het toestel.'}</p>`
  return `<p class="materialTag">${m}</p>${m==='Elastiek'?'<p class="notice">Gebruik een onbeschadigde band met lichte weerstand. Controleer je grip en houd de band uit de buurt van je gezicht.</p>':''}`
}
function weekChart(values){
  return `<div class="bars">${values.map((v,i)=>`<div><small>${v}</small><div class="bar"><i style="height:${100*v/Math.max(1,...values)}%"></i></div>${shortDays[i]}</div>`).join('')}</div>`
}
function sportPage(){
  const training=tab<2
  return heading('Sport',add('Training loggen','logSport()'))+tabs(['Oefeningen','Trainingsschema’s','Sport bijhouden','Voortgang'])+
    (session?`<button class="primary section" onclick="showSession()">Verder met ${esc(session.name)}</button>`:'')+
    (training?locatieKnoppen(sportLocatie):'')+
    (training&&sportLocatie==='Sportschool'?gymBalk():'')+
    (tab===0?library(true):tab===1?schemaOverzicht():tab===2?sportenKiezen():coach.herstelLink()+voortgangSport())
}
function schemaOverzicht(){
  return `<div class="row section"><h2>Mijn schema’s</h2>${add('Schema maken','editRoutine()')}</div>
    <div class="schemaFilters"><input type="search" id="schemaZoek" aria-label="Zoek een schema" placeholder="Zoek schema, oefening of materiaal" oninput="filterSchemas()"><select aria-label="Soort schema" id="schemaSoort" onchange="filterSchemas()"><option value="">Alle schema’s</option><option value="eigen">Zelf gemaakt</option><option value="kort">Maximaal 3 oefeningen</option><option value="lang">4 oefeningen of meer</option></select></div>
    <small id="schemaAantal" aria-live="polite"></small>
    <div class="grid two" id="schemaLijst">${routines().map((x,i)=>trainingLocatie(x.ids)!==sportLocatie?'':`<div class="panel" data-routine="${i}"><div class="row"><h3>${esc(x.name)}</h3>${i>=presets.length?pencil('editRoutine('+(i-presets.length)+')'):''}</div>
    <small class="materialTag">${x.ids.length} ${x.ids.length===1?'oefening':'oefeningen'} · ${trainingGear(x)}</small>
    <div class="miniPoses">${x.ids.slice(0,4).map(pose).join('')}</div><p>${x.ids.map(id=>esc(moves[id].name)).join(' · ')}</p><div class="buttons section"><button class="primary" onclick="beginRoutine(${i})">Start training</button><button onclick="schedule(${i})">${icon('Mijn dag')} Plan</button></div></div>`).join('')}</div>`
}
function exercise(i){
  const x=moves[i],last=data.sport.filter(y=>y.name===x.name).sort((a,b)=>b.date.localeCompare(a.date))[0]
  modal(x.name,`${i>=eigenStart?pencil('eigenOefening('+i+')','Toestel aanpassen'):''}${foto.oefening(i)}${moveInfo(i)}<h3 class="section">${x.group} · ${esc(x.reps)}</h3><p>${esc(x.steps)}</p>${taal.origineel(x.name,[x.setup,x.steps])}
  ${vorigeSets(i)||(last?`<p class="notice">Vorige keer · ${fmt(last.date)} · ${last.min} min ${esc(last.details)}</p>`:'')}
  <div class="buttons section"><button class="primary" onclick="logSport(-1,${i})">Training loggen</button><button onclick="startTraining({name:moves[${i}].name,ids:[${i}]})">Start training</button><button onclick="schedule(-1,${i})">Inplannen</button><button onclick="timer('Rust',45)">${icon('clock')} 45 sec rust</button></div>${alternatieven(i,false)}`)
}
function editRoutine(i=-1){
  const x=data.routines[i]||{ids:[]}
  let gekozen=x.ids.slice()
  form('Eigen schema · '+sportLocatie,nameField('Naam schema',x.name)+'<h3>Kies oefeningen</h3>'+
    '<label>Zoek op naam, spiergroep of materiaal<input type="search" id="routineSearch"></label><div id="volgorde"></div><small id="routineCount" aria-live="polite"></small>'+
    moves.map((m,id)=>trainingLocatie([id])!==sportLocatie&&!x.ids.includes(id)?'':`<label class="check routineChoice"><input type="checkbox" name="moves" value="${id}" ${x.ids.includes(id)?'checked':''}>${pose(id)}<div>${esc(m.name)}<br><small>${m.group} · ${equipment(id)} · ${esc(m.reps)}</small></div></label>`).join(''),(y,f)=>{
    const ids=gekozen.slice()
    if(!ids.length)return alert('Kies minstens één oefening.')
    data.routines[i<0?data.routines.length:i]={name:y.name,ids};save()
  },i<0?null:()=>{data.routines.splice(i,1);save()})
  const refresh=()=>{
    const term=plainSearch($('#routineSearch').value)
    let count=0,checked=0
    for(const row of document.querySelectorAll('.routineChoice')){
      const input=row.querySelector('input')
      row.hidden=(!input.checked&&!beschikbaar(+input.value))||!plainSearch(row.textContent+' '+zoekSpieren(moves[input.value])).includes(term)
      if(!row.hidden)count++
      if(input.checked)checked++
    }
    $('#routineCount').textContent=count+' gevonden · '+checked+' geselecteerd'
    $('#volgorde').innerHTML=gekozen.map((id,j)=>`<div class="line"><small>${j+1}. ${esc(moves[id].name)}</small><div class="reorder"><button type="button" aria-label="${esc(moves[id].name)} omhoog" data-up="${j}" ${j?'':'disabled'}>↑</button><button type="button" aria-label="${esc(moves[id].name)} omlaag" data-down="${j}" ${j<gekozen.length-1?'':'disabled'}>↓</button></div></div>`).join('')
  }
  $('#volgorde').onclick=e=>{
    const b=e.target.closest('button')
    if(!b)return
    const idx=+(b.dataset.up??b.dataset.down)
    gekozen.splice(idx+(b.dataset.up===undefined?1:-1),0,gekozen.splice(idx,1)[0])
    refresh()
  }
  $('#form').oninput=e=>{
    const t=e.target
    if(t.name==='moves')gekozen=t.checked?[...gekozen,+t.value]:gekozen.filter(id=>id!==+t.value)
    refresh()
  }
  refresh()
}
function schedule(i,id){
  const x=i===-1?{name:moves[id].name,ids:[id]}:routines()[i]
  editTask(-1,{...x,date:today()})
}
function beginRoutine(i){startTraining(routines()[i])}
function startTraining(x,task=null){
  if(session&&!confirm('Huidige training stoppen en opnieuw beginnen?'))return
  session={name:x.name,ids:x.ids.slice(),series:x.ids.map(id=>({id,sets:[]})),task,k:0,at:Date.now(),elapsed:0,rest:0,restSeconds:45,log:[]}
  showSession()
}
function elapsed(){return session.elapsed+(session.at?Date.now()-session.at:0)}
function showSession(){
  const {name,ids,k,at}=session,x=moves[ids[k]]
  modal(name,`<div class="row"><b>Oefening ${k+1} van ${ids.length}</b><button onclick="pauseTraining()"><span id="elapsed"></span> ${at?'Pauze':'Hervat'}</button></div>
    ${progress(k+1,ids.length)}${foto.oefening(ids[k])}${moveInfo(ids[k])}<h3 class="section">${esc(x.name)} · ${esc(x.reps)}</h3><p>${esc(x.steps)}</p>${taal.origineel(x.name,[x.setup,x.steps])}
    ${vorigeSets(ids[k])}${alternatieven(ids[k],true)}${setVelden(session.series[k],k)}
    <label>Uitgevoerd<input id="actual" maxlength="70" value="${esc(session.log[k]??x.reps)}" oninput="session.log[session.k]=this.value"></label>
    <div class="buttons restRow"><button onclick="session.rest=session.rest?0:elapsed()+session.restSeconds*1000;updateSession()" id="rest"></button>
    <select aria-label="Rusttijd" onchange="session.restSeconds=+this.value;session.rest=0;updateSession()">${[15,30,45,60,90,120].map(s=>`<option value="${s}" ${s===session.restSeconds?'selected':''}>${s} sec</option>`).join('')}</select></div>
    <div class="buttons">
    ${k?'<button onclick="session.k--;showSession()">Vorige</button>':''}
    <button class="primary" onclick="nextExercise()">${k+1===ids.length?'Afronden':'Volgende'} ${icon('arrow')}</button>
    <button class="danger" onclick="if(confirm('Training stoppen?')){session=null;delete data.trainingConcept;save()}">Stop</button></div>`)
  updateSession()
  verbindSets(session.series)
  onthoudTraining()
}
function updateSession(){
  if(!session)return
  $('#elapsed').textContent=clockText(Math.floor(elapsed()/1000))
  const s=Math.ceil((session.rest-elapsed())/1000)
  $('#rest').textContent=s>0?'Rust · '+s+' s ×':session.restSeconds+' sec rust'
  if(s<=0)session.rest=0
}
function pauseTraining(){
  if(session.at){session.elapsed=elapsed();session.at=null}else session.at=Date.now()
  showSession()
}
function nextExercise(){
  if(!controleerSets())return
  session.log[session.k]=$('#actual').value
  if(session.k+1<session.ids.length){session.k++;session.rest=0;showSession()}
  else{
    session.elapsed=elapsed();session.at=null
    onthoudTraining()
    logSport(-1,null,session)
  }
}
box.addEventListener('cancel',()=>{if($('#elapsed')&&session?.at){session.elapsed=elapsed();session.at=null}})
box.addEventListener('close',()=>{
  if(session&&!box.open){
    if(session.at){session.elapsed=elapsed();session.at=null}
    onthoudTraining()
    if(page===2)render()
  }
})
