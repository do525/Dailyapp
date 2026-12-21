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
const routines=()=>presets.concat(data.routines)
const sportMins=d=>sum(data.sport.filter(x=>x.date===d).map(x=>x.min))
const sportsList=['Wandelen','Hardlopen','Fietsen','Mountainbiken','Wielrennen','Zwemmen','Krachttraining','Fitness','Yoga','Pilates','Dansen','Boksen','Voetbal','Hockey','Tennis','Padel','Badminton','Basketbal','Volleybal','Schaatsen','Roeien','Klimmen']
const kmText=km=>km.toLocaleString('nl-NL',{maximumFractionDigits:2})+' km'
function trainingGear(x){
  return [...new Set(x.ids.map(equipment))].filter(m=>m!=='Zonder materiaal').join(' · ')||'Zonder materiaal'
}
function moveInfo(i){
  const m=equipment(i)
  return `<p class="materialTag">${m}</p>${m==='Elastiek'?'<p class="notice">Gebruik een onbeschadigde band met lichte weerstand. Controleer je grip en houd de band uit de buurt van je gezicht.</p>':''}`
}
function weekChart(values){
  return `<div class="bars">${values.map((v,i)=>`<div><small>${v}</small><div class="bar"><i style="height:${100*v/Math.max(1,...values)}%"></i></div>${shortDays[i]}</div>`).join('')}</div>`
}
function sportPage(){
  const w=week(sportDay),values=w.map(sportMins),total=sum(values)
  const thisWeek=data.sport.filter(x=>w.includes(x.date)),km=sum(thisWeek.map(x=>x.km||0))
  const rows=data.sport.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(x=>`<div class="line"><div><b>${esc(x.name)}</b><br><small>${fmt(x.date)} ${x.date.slice(0,4)} · ${esc(x.kind)}${x.km?' · '+kmText(x.km):''} ${esc(x.details)}</small></div><b>${x.min} min</b>${pencil('logSport('+data.sport.indexOf(x)+')')}</div>`).join('')
  return heading('Sport',add('Training loggen','logSport()'))+tabs(['Oefeningen','Trainingsschema’s','Voortgang'])+
    (session?`<button class="primary section" onclick="showSession()">Verder met ${esc(session.name)}</button>`:'')+
    (tab===0?library(true):tab===1?`<div class="row section"><h2>Mijn schema’s</h2>${add('Schema maken','editRoutine()')}</div>
    <div class="grid two">${routines().map((x,i)=>`<div class="panel"><div class="row"><h3>${esc(x.name)}</h3>${i>=presets.length?pencil('editRoutine('+(i-presets.length)+')'):''}</div>
    <small class="materialTag">${x.ids.length} ${x.ids.length===1?'oefening':'oefeningen'} · ${trainingGear(x)}</small>
    <div class="miniPoses">${x.ids.slice(0,4).map(pose).join('')}</div><p>${x.ids.map(id=>moves[id].name).join(' · ')}</p><div class="buttons section"><button class="primary" onclick="beginRoutine(${i})">Start training</button><button onclick="schedule(${i})">${icon('Mijn dag')} Plan</button></div></div>`).join('')}</div>`:
    `<div class="row section"><h2>Weekoverzicht</h2>${weekNav(sportDay,'sportDay')}</div>
    <div class="grid two"><div class="panel"><h3>Weekdoel</h3><strong>${total} / ${data.minutes} min</strong>${progress(total,data.minutes)}
    <p id="sportStats">${thisWeek.length} ${thisWeek.length===1?'training':'trainingen'} · ${values.filter(Boolean).length} van 7 dagen actief · ${kmText(km)}</p>
    ${pencil('settings()','Doel aanpassen')}</div><div class="panel">${weekChart(values)}</div></div>
    <h2 class="section">Trainingslogboek</h2><div class="panel">${rows||empty('Je eerste training komt hier te staan.')}</div>`)
}
function exercise(i){
  const x=moves[i],last=data.sport.filter(y=>y.name===x.name).sort((a,b)=>b.date.localeCompare(a.date))[0]
  modal(x.name,`${pose(i)}${moveInfo(i)}<h3 class="section">${x.group} · ${x.reps}</h3><p>${x.steps}</p>
  ${last?`<p class="notice">Vorige keer · ${fmt(last.date)} · ${last.min} min ${esc(last.details)}</p>`:''}
  <div class="buttons section"><button class="primary" onclick="logSport(-1,${i})">Training loggen</button><button onclick="schedule(-1,${i})">Inplannen</button><button onclick="timer('Rust',45)">${icon('clock')} 45 sec rust</button></div>`)
}
function editRoutine(i=-1){
  const x=data.routines[i]||{ids:[]}
  form('Eigen schema',nameField('Naam schema',x.name)+'<h3>Kies oefeningen</h3>'+
    '<label>Zoek op naam, spiergroep of materiaal<input type="search" id="routineSearch"></label><small id="routineCount" aria-live="polite"></small>'+
    moves.map((m,id)=>`<label class="check routineChoice"><input type="checkbox" name="moves" value="${id}" ${x.ids.includes(id)?'checked':''}>${pose(id)}<div>${m.name}<br><small>${m.group} · ${equipment(id)} · ${m.reps}</small></div></label>`).join(''),(y,f)=>{
    let ids=new FormData(f).getAll('moves').map(Number)
    if(!ids.length)return alert('Kies minstens één oefening.')
    data.routines[i<0?data.routines.length:i]={name:y.name,ids};save()
  },i<0?null:()=>{data.routines.splice(i,1);save()})
  const refresh=()=>{
    const term=plainSearch($('#routineSearch').value)
    let count=0,checked=0
    for(const row of document.querySelectorAll('.routineChoice')){
      row.hidden=!plainSearch(row.textContent).includes(term)
      if(!row.hidden)count++
      if(row.querySelector('input').checked)checked++
    }
    $('#routineCount').textContent=count+' gevonden · '+checked+' geselecteerd'
  }
  $('#form').oninput=refresh
  refresh()
}
function schedule(i,id){
  const x=i===-1?{name:moves[id].name,ids:[id]}:routines()[i]
  editTask(-1,{...x,date:today()})
}
function beginRoutine(i){startTraining(routines()[i])}
function startTraining(x,task=null){
  if(session&&!confirm('Huidige training stoppen en opnieuw beginnen?'))return
  session={name:x.name,ids:x.ids,task,k:0,at:Date.now(),elapsed:0,rest:0,restSeconds:45,log:[]}
  showSession()
}
function elapsed(){return session.elapsed+(session.at?Date.now()-session.at:0)}
function showSession(){
  const {name,ids,k,at}=session,x=moves[ids[k]]
  modal(name,`<div class="row"><b>Oefening ${k+1} van ${ids.length}</b><button onclick="pauseTraining()"><span id="elapsed"></span> ${at?'Pauze':'Hervat'}</button></div>
    ${progress(k+1,ids.length)}${pose(ids[k])}${moveInfo(ids[k])}<h3 class="section">${x.name} · ${x.reps}</h3><p>${x.steps}</p>
    <label>Uitgevoerd<input id="actual" maxlength="70" value="${esc(session.log[k]??x.reps)}" oninput="session.log[session.k]=this.value"></label>
    <div class="buttons restRow"><button onclick="session.rest=session.rest?0:elapsed()+session.restSeconds*1000;updateSession()" id="rest"></button>
    <select aria-label="Rusttijd" onchange="session.restSeconds=+this.value;session.rest=0;updateSession()">${[15,30,45,60,90,120].map(s=>`<option value="${s}" ${s===session.restSeconds?'selected':''}>${s} sec</option>`).join('')}</select></div>
    <div class="buttons">
    ${k?'<button onclick="session.k--;showSession()">Vorige</button>':''}
    <button class="primary" onclick="nextExercise()">${k+1===ids.length?'Afronden':'Volgende'} ${icon('arrow')}</button>
    <button class="danger" onclick="if(confirm('Training stoppen?')){session=null;closeBox();render()}">Stop</button></div>`)
  updateSession()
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
  session.log[session.k]=$('#actual').value
  if(session.k+1<session.ids.length){session.k++;session.rest=0;showSession()}
  else{
    session.elapsed=elapsed();session.at=null
    logSport(-1,null,session)
  }
}
function logSport(i=-1,move=null,work=null){
  const x=data.sport[i]||(work?{name:work.name,min:Math.max(1,Math.round(elapsed()/60000)),kind:'Schema',details:work.ids.map((id,j)=>moves[id].name+' '+work.log[j]).join(' · ')}:move!==null?{name:moves[move].name,kind:moves[move].group,details:moves[move].reps}:{})
  form('Training loggen',nameField('Activiteit',x.name)+field('Soort sport','kind',x.kind||'','text','list="sportsList" placeholder="Kies een sport of typ zelf"')+
    `<datalist id="sportsList">${sportsList.map(s=>`<option value="${s}"></option>`).join('')}</datalist>`+
    numberField('Minuten','min',x.min)+field('Afstand in km (optioneel)','km',x.km?.toString().replace('.',','),'text','inputmode="decimal" placeholder="Bijvoorbeeld 5,2"')+
    dateField(x.date||today())+textarea('Sets, herhalingen, gewicht of notities','details',x.details),y=>{
    if(y.km.trim()){
      if(!/^\d{1,5}([,.]\d{1,2})?$/.test(y.km.trim())||!+y.km.replace(',','.'))return alert('Vul een positieve afstand in met maximaal twee decimalen.')
      y.km=+y.km.replace(',','.')
    }else delete y.km
    y.kind=y.kind.trim()||'Overig'
    y.min=+y.min;data.sport[i<0?data.sport.length:i]=y;sportDay=y.date
    if(work){
      if(work.task&&data.tasks.includes(work.task.x)&&!work.task.x.done.includes(work.task.d))work.task.x.done.push(work.task.d)
      session=null
    }
    save('Training geregistreerd')
  },i<0?null:()=>{data.sport.splice(i,1);save()})
  const fields=$('#form').elements
  fields.kind.onchange=()=>{if(!fields.name.value.trim())fields.name.value=fields.kind.value}
}
box.addEventListener('cancel',()=>{if($('#elapsed')&&session?.at){session.elapsed=elapsed();session.at=null}})
box.addEventListener('close',()=>{
  if(session&&!box.open){
    if(session.at){session.elapsed=elapsed();session.at=null}
    if(page===2)render()
  }
})
