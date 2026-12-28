'use strict'
const sportsList=['Zwemmen','Voetbal','Hardlopen','Tennis','Wandelen','Fietsen','Padel','Hockey','Basketbal','Volleybal','Badminton','Mountainbiken','Wielrennen','Schaatsen','Roeien','Krachttraining','Fitness','Yoga','Pilates','Dansen','Boksen','Klimmen','Handbal','Squash']
const sportAliassen={voetballen:'Voetbal',tennissen:'Tennis',rennen:'Hardlopen',joggen:'Hardlopen',hardloppen:'Hardlopen',running:'Hardlopen',zwemsport:'Zwemmen'}
const metScore=['Voetbal','Tennis','Padel','Hockey','Basketbal','Volleybal','Badminton','Handbal','Squash']
const kmText=km=>km.toLocaleString(taal.locale,{maximumFractionDigits:4})+' km'
let sportFilter=''
function sportNaam(s=''){
  const key=plainSearch(s)
  return sportsList.find(name=>plainSearch(name)===key||plainSearch(taal.tekst(name))===key)||(Object.hasOwn(sportAliassen,key)?sportAliassen[key]:s.trim())
}
function soortVan(x){
  const kind=sportNaam(x.kind)
  return !kind||kind==='Overig'?sportNaam(x.name):kind
}
function sportCijfers(x){
  const list=[]
  if(x.laps)list.push(x.laps+' × '+x.pool.toLocaleString(taal.locale)+' m')
  if(x.km){
    const type=soortVan(x)
    list.push(type==='Zwemmen'?(x.km*1000).toLocaleString(taal.locale)+' m':kmText(x.km))
    if(x.min>0){
      if(type==='Hardlopen')list.push(clockText(Math.round(x.min*60/x.km))+' min/km')
      if(type==='Zwemmen')list.push(clockText(Math.round(x.min*6/x.km))+' min/100 m')
      if(['Fietsen','Wielrennen','Mountainbiken'].includes(type))list.push((x.km*60/x.min).toLocaleString(taal.locale,{maximumFractionDigits:1})+' km/u')
    }
  }
  if(x.score)list.push('Uitslag '+x.score)
  if(x.activeKcal!=null)list.push((x.estimated?'± ':'')+kcalTekst(x.activeKcal)+' actief')
  return list.join(' · ')
}
function sportSamenvatting(list){
  const km=sum(list.map(x=>x.km||0)),banen=sum(list.map(x=>x.laps||0))
  const n=list.length
  return [n+' '+(n===1?'training':'trainingen'),sum(list.map(x=>x.min))+' min',km?kmText(km):'',banen?banen+' banen':''].filter(Boolean).join(' · ')
}
function sportOpDag(d){
  return data.sport.map((x,i)=>x.date===d?`<button class="line" onclick="logSport(${i})">
    ${icon('Sport')}<span>${esc(x.name)} · ${x.min} min<br><small>${esc([x.place,sportCijfers(x)].filter(Boolean).join(' · '))}</small></span>${icon('arrow')}</button>`:'').join('')
}
function sportenKiezen(){
  const lijst=sportsList.map((naam,i)=>{
    const logs=data.sport.filter(x=>soortVan(x)===naam)
    const stats=logs.length?sportSamenvatting(logs):'Training toevoegen'
    return `<button class="sportPick" onclick="logSport(-1,null,null,${i})" aria-label="${naam}">
      ${sportFoto(204+i,naam)}
      <span><b>${naam}</b><small>${stats}</small></span>${icon('plus')}</button>`
  })
  return `<div class="row section"><h2>Kies je sport</h2>${pencil('logSport()','Andere sport')}</div>
    <div class="quickSports">${lijst.slice(0,4).join('')}</div>
    <h3 class="section">Meer sporten</h3><div class="moreSports">${lijst.slice(4).join('')}</div>`
}
function logSport(i=-1,move=null,work=null,choice=null){
  const x=data.sport[i]||(
    work?{name:work.name,min:Math.max(1,Math.round(elapsed()/60000)),kind:'Schema',place:trainingLocatie(work.ids),details:work.ids.map((id,j)=>work.series[j].sets.length&&work.log[j]===moves[id].reps?'':moves[id].name+' '+work.log[j]).filter(Boolean).join(' · ')}:
    move!==null?{name:moves[move].name,kind:moves[move].group,place:trainingLocatie([move]),details:moves[move].reps}:
    choice!==null?{name:sportsList[choice],kind:sportsList[choice]}:{})
  const activity=x.kind||''
  const series=structuredClone(x.series||work?.series||(move!==null?[{id:move,sets:[]}]:[]))
  form(choice===null?'Training loggen':activity+' bijhouden',
    (choice!==null?foto.sport(choice):'')+
    field('Soort sport','kind',taal.tekst(activity),'text','list="sportsList" maxlength="70" placeholder="Kies een sport of typ zelf"')+
    `<datalist id="sportsList">${sportsList.map(s=>`<option value="${esc(taal.tekst(s))}"></option>`).join('')}</datalist>`+
    field('Activiteit','name',taal.tekst(x.name),'text','maxlength="95" placeholder="Bijvoorbeeld avondtraining"')+
    select('Trainingslocatie (optioneel)','place',[['','Geen locatie'],'Thuis','Sportschool'],x.place||'')+
    '<div class="sportFields">'+numberField('Minuten','min',x.min)+dateField(x.date||(page===4?day:today()))+'</div>'+
    `<div id="swimFields" hidden><div class="sportFields">
      ${field('Banen (optioneel)','laps',x.laps,'number','min="1" max="9999" step="1" placeholder="Bijv. 20"')}
      ${select('Badlengte','pool',[[25,'25 meter'],[50,'50 meter'],[20,'20 meter'],[33.33,'33,33 meter']],x.pool||25)}
      </div><small>Eén baan is één keer naar de overkant. Vul banen in of geef zelf de afstand op.</small></div>`+
    field('Afstand in km (optioneel)','km',x.laps?'':x.km?.toString().replace('.',','),'text','inputmode="decimal" placeholder="Bijvoorbeeld 5,2"')+
    '<div id="matchFields" hidden>'+field('Uitslag (optioneel)','score',x.score,'text','maxlength="60" placeholder="Bijvoorbeeld 2–1 of 6–4, 6–3"')+'</div>'+
    '<output id="sportPreview" class="notice" hidden></output>'+
    sportEnergieVelden(x)+
    series.map((r,j)=>setVelden(r,j,moves[r.id].name)).join('')+
    textarea('Sets, herhalingen, gewicht of notities','details',x.details),y=>{
      const saved=bewaarSets(series)
      if(!saved.every(r=>geldigeSerie(r)))return alert('Controleer de sets en gewichten.')
      if(saved.length)y.series=saved
      if(move!==null&&saved.length&&y.details===moves[move].reps)y.details=''
      if(y.name===taal.tekst(x.name)&&x.name)y.name=x.name
      if(y.kind===taal.tekst(activity))y.kind=activity
      y.name=y.name.trim()||sportNaam(y.kind)
      if(!y.name)return alert('Kies een sport of vul een activiteit in.')
      y.kind=sportNaam(y.kind)||(sportsList.includes(sportNaam(y.name))?sportNaam(y.name):'Overig')
      if(!y.place)delete y.place
      y.min=+y.min
      const energie=sportEnergie(y,x)
      delete y.activeKcal;delete y.kg
      Object.assign(y,energie)
      if(y.kind==='Zwemmen'&&y.laps){
        y.pool=+y.pool;y.laps=+y.laps
        y.km=y.laps*y.pool/1000
      }else{
        delete y.pool;delete y.laps
        if(y.km?.trim()){
          if(!/^\d{1,5}([,.]\d{1,4})?$/.test(y.km.trim())||!+y.km.replace(',','.'))return alert('Vul een positieve afstand in met maximaal vier decimalen.')
          y.km=+y.km.replace(',','.')
        }else delete y.km
      }
      if(!metScore.includes(y.kind)||!y.score.trim())delete y.score
      data.sport[i<0?data.sport.length:i]=y;sportDay=y.date
      if(page===4)day=y.date
      if(work){
        if(work.task&&data.tasks.includes(work.task.x)&&!work.task.x.done.includes(work.task.d))work.task.x.done.push(work.task.d)
        session=null;delete data.trainingConcept
      }
      sportFilter=''
      if(page===2&&tab===2)tab=3
      save('Training geregistreerd')
    },i<0?null:()=>{data.sport.splice(i,1);sportFilter='';save()})
  verbindSets(series)
  const f=$('#form').elements
  let proposed=activity
  function update(){
    const kind=sportNaam(f.kind.value||f.name.value),swim=kind==='Zwemmen'
    $('#swimFields').hidden=!swim
    $('#matchFields').hidden=!metScore.includes(kind)
    f.laps.disabled=!swim
    const laps=swim?+f.laps.value:0,pool=+f.pool.value
    f.km.disabled=!!laps
    f.km.closest('label').hidden=!!laps
    const km=laps?laps*pool/1000:+f.km.value.replace(',','.')
    const preview=$('#sportPreview')
    preview.hidden=!(km>0&&Number.isFinite(km))
    preview.textContent=preview.hidden?'':sportCijfers({name:f.name.value,kind,km,min:+f.min.value,laps,pool})
    sportEnergiePreview(f,x)
  }
  $('#form').oninput=update
  f.kind.onchange=()=>{
    if(!f.name.value.trim()||f.name.value===proposed)f.name.value=sportNaam(f.kind.value)
    proposed=sportNaam(f.kind.value)
    update()
  }
  update()
}
function voortgangSport(){
  const all=data.sport
  const types=[...new Set(all.map(soortVan))].sort((a,b)=>a.localeCompare(b,'nl'))
  const places=['Thuis','Sportschool'].filter(p=>all.some(x=>x.place===p))
  const options=[['','Alle sporten'],...places.map(p=>['plek/'+p,p]),...types.map(t=>['sport/'+t,t])]
  if(!options.some(([k])=>k===sportFilter))sportFilter=''
  const selected=options.find(([k])=>k===sportFilter)[1]
  const records=all.filter(x=>!sportFilter||'plek/'+x.place===sportFilter||'sport/'+soortVan(x)===sportFilter)
  const w=week(sportDay),logs=records.filter(x=>w.includes(x.date))
  const values=w.map(d=>sum(logs.filter(x=>x.date===d).map(x=>x.min))),total=sum(values)
  const km=sum(logs.map(x=>x.km||0)),laps=sum(logs.map(x=>x.laps||0))
  const rows=records.sort((a,b)=>b.date.localeCompare(a.date)).map(x=>{
    const parts=[fmt(x.date)+' '+x.date.slice(0,4),x.place,x.kind!==x.name?x.kind:'',sportCijfers(x)].filter(Boolean)
    return `<div class="line"><div><b>${esc(x.name)}</b><br><small>${esc(parts.join(' · '))}</small>${(x.series||[]).map(r=>`<br><small>${esc(moves[r.id].name)} · ${setsTekst(r.sets)}</small>`).join('')}${x.details?`<br><small>${esc(x.details)}</small>`:''}</div><b>${x.min} min</b>${pencil('logSport('+all.indexOf(x)+')')}</div>`
  }).join('')
  return `<div class="row section"><h2>Weekoverzicht</h2>${weekNav(sportDay,'sportDay')}</div>
    <select aria-label="Voortgang per sport" id="sportFilter" onchange="sportFilter=this.value;render()">${options.map(([k,label])=>`<option value="${esc(k)}" ${k===sportFilter?'selected':''}>${esc(label)}</option>`).join('')}</select>
    <div class="grid two"><div class="panel">${sportFilter?
      `<h3>${esc(selected)}</h3><strong>${total} min</strong>`:
      `<h3>Weekdoel</h3><strong>${total} / ${data.minutes} min</strong>${progress(total,data.minutes)}`}
    <p id="sportStats">${logs.length} ${logs.length===1?'training':'trainingen'} · ${values.filter(Boolean).length} van 7 dagen actief${km?' · '+kmText(km):''}${laps?' · '+laps+' banen':''}</p>
    ${sportFilter?'':pencil('settings()','Doel aanpassen')}</div><div class="panel">${weekChart(values)}</div></div>
    <h2 class="section">Trainingslogboek</h2><p class="meta">Alle datums · ${sportSamenvatting(records)}</p>
    <div class="panel sportHistory">${rows||empty('Je eerste training komt hier te staan.')}</div>`
}
