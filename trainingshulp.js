'use strict'
const gymStations=[...new Set(gymVolgorde.map(i=>moves[i].station))].sort((a,b)=>a.localeCompare(b,'nl'))
// Gereserveerde nummers houden eigen oefeningen gescheiden van latere catalogusuitbreidingen.
const eigenStart=10000,standaardAantal=moves.length,standaardGymAantal=gymVolgorde.length
const eigenGroepen=[...new Set(gymVolgorde.map(i=>moves[i].group))]
function geldigeOefening(i,v){
  return i>=eigenStart?!!v.eigenOefeningen?.[i-eigenStart]:i>=0&&i<standaardAantal
}
function geldigeEigenOefening(m){
  return m===null||!!m&&typeof m.name==='string'&&!!m.name.trim()&&eigenGroepen.includes(m.group)&&
    soortenToestel.includes(m.material)&&['setup','steps','reps'].every(k=>typeof m[k]==='string')
}
function laadEigenOefeningen(){
  moves.length=standaardAantal
  gymVolgorde.length=standaardGymAantal
  data.eigenOefeningen.forEach((m,j)=>{
    if(!m)return
    const id=eigenStart+j
    moves[id]={name:m.name,group:m.group,material:m.material,reps:m.reps,setup:m.setup,steps:m.steps,spieren:'Eigen toestel',machine:'eigen',station:m.name}
    gymVolgorde.push(id)
  })
}
function eigenOefening(id=-1){
  const j=id-eigenStart,m=data.eigenOefeningen[j]||{}
  form(id<0?'Eigen toestel toevoegen':'Eigen toestel aanpassen',
    nameField('Naam van je oefening of toestel',m.name)+select('Spiergroep','group',eigenGroepen,m.group)+
    select('Materiaal','material',soortenToestel,m.material)+field('Sets of duur','reps',m.reps,'text','maxlength="45" placeholder="Bijv. 2 × 8"')+
    field('Mijn afstelling','setup',m.setup,'text','maxlength="240" placeholder="Bijv. zitting 4, greep 2"')+
    textarea('Uitvoering en aandachtspunten','steps',m.steps,'maxlength="1400"'),y=>{
      y.name=y.name.trim()
      if(!y.name||gymVolgorde.some(i=>i!==id&&plainSearch(moves[i].name)===plainSearch(y.name)))return alert('Gebruik een unieke naam voor deze oefening.')
      data.eigenOefeningen[id<0?data.eigenOefeningen.length:j]=y
      laadEigenOefeningen()
      tab=0;filter='Alles';query=y.name;equipmentFilter='';favs=false
      save('Toestel opgeslagen')
    },id<0?null:()=>{
      if([...data.tasks,...data.routines].some(x=>x.ids?.includes(id))||data.sport.some(x=>x.series?.some(r=>r.id===id))||session?.ids.includes(id))
        return alert('Dit toestel hoort nog bij een schema, planning of training. Je kunt het wel aanpassen.')
      data.stars=data.stars.filter(k=>k!=='2-'+id)
      data.eigenOefeningen[j]=null
      laadEigenOefeningen();query='';save('Toestel verwijderd')
    })
}
function eigenBeeld(i){
  return `<svg class="pose" role="img" aria-label="${esc(moves[i].name)}" viewBox="0 0 320 190"><rect width="320" height="190" fill="#53469d"/><circle cx="160" cy="95" r="79" fill="#7364bf"/><g transform="rotate(-32 160 95)" stroke="#eff4ff" stroke-width="14" stroke-linecap="round"><path d="M75 95H245M93 70V120M113 53V137M207 53V137M227 70V120"/></g></svg>`
}
const beschikbaar=i=>i>=eigenStart||!moves[i].machine||!data.eigenGym||!data.gym.length||data.gym.includes(moves[i].station)
const zoekSpieren=m=>[m.spieren,m.station,m.alias].join(' ')
function gymBalk(){
  return `<div class="gymBar"><div class="buttons"><button onclick="stelGymIn()">${icon('Sport')} Mijn apparaten${data.gym.length?' · '+data.gym.length:''}</button>
    ${data.gym.length?`<button aria-pressed="${data.eigenGym}" class="${data.eigenGym?'active':''}" onclick="data.eigenGym=!data.eigenGym;persist();render()">${data.eigenGym?'✓ ':''}Alleen mijn gym</button>`:''}
    <button onclick="eigenOefening()">+ Eigen toestel</button></div><details><summary>Veilig beginnen</summary><p>Warm eerst rustig op. Begin met weinig weerstand en volg de aanwijzingen op het toestel. Vraag een trainer om hulp bij een nieuwe beweging of vrije stang. Blijf doorademen en stop bij pijn. De aantallen zijn voorbeelden.</p></details></div>`
}
function stelGymIn(){
  form('Mijn apparaten',`<p>Vink aan wat er in jouw sportschool staat. Met ‘Alleen mijn gym’ zie je passende oefeningen en volledige schema’s. Sommige oefeningen vragen om een combinatie, zoals dumbbells met een bank.</p>
    <input type="search" id="zoekGym" aria-label="Zoek een apparaat" placeholder="Zoek een toestel of oefening">
    <div class="buttons"><button type="button" id="gymAlles">Alle zichtbare</button><button type="button" id="gymWis">Selectie wissen</button><small id="gymTeller" aria-live="polite"></small></div>
    <div class="gymKeuzes">${gymStations.map((s,i)=>`<label class="check"><input type="checkbox" name="station" value="${i}" ${data.gym.includes(s)?'checked':''}><div>${esc(s)}</div></label>`).join('')}</div>`,
    (_,f)=>{
      data.gym=new FormData(f).getAll('station').map(i=>gymStations[i])
      data.eigenGym=data.gym.length>0
      equipmentFilter=query='';filter='Alles';favs=false
      save(data.eigenGym?'Mijn gym ingesteld':'Alle apparaten zichtbaar')
    })
  const inputs=[...document.querySelectorAll('.gymKeuzes input')]
  const names=gymStations.map(s=>plainSearch(s+' '+gymVolgorde.map(i=>moves[i]).filter(m=>m.station===s).map(m=>[m.name,m.material,zoekSpieren(m)].join(' ')).join(' ')))
  const refresh=()=>{
    inputs.forEach((c,i)=>c.parentElement.hidden=!names[i].includes(plainSearch($('#zoekGym').value)))
    $('#gymTeller').textContent=inputs.filter(c=>c.checked).length+' gekozen'
  }
  $('#gymAlles').onclick=()=>{inputs.forEach(c=>{if(!c.parentElement.hidden)c.checked=true});refresh()}
  $('#gymWis').onclick=()=>{inputs.forEach(c=>c.checked=false);refresh()}
  $('#form').oninput=refresh
  refresh()
}
function filterSchemas(){
  const lijst=routines(),q=plainSearch($('#schemaZoek').value),opt=$('#schemaSoort').value
  let n=0
  for(const el of document.querySelectorAll('#schemaLijst [data-routine]')){
    const i=+el.dataset.routine,x=lijst[i]
    el.hidden=!x.ids.every(beschikbaar)||(opt==='eigen'&&i<presets.length)||(opt==='kort'&&x.ids.length>3)||(opt==='lang'&&x.ids.length<=3)||
      !plainSearch([x.name,trainingGear(x),...x.ids.map(id=>[moves[id].name,moves[id].group,zoekSpieren(moves[id])].join(' '))].join(' ')).includes(q)
    if(!el.hidden)n++
  }
  $('#schemaAantal').textContent=n?n+(n===1?' schema':' schema’s'):'Geen passend schema. Wijzig je filters of maak een eigen schema.'
}
function alternatieven(id,live){
  const m=moves[id],lijst=m.machine?gymVolgorde:thuisVolgorde
  const score=i=>{
    const spieren=plainSearch(moves[i].spieren||'').split(/\s+/)
    return Number(m.station!==moves[i].station)+spieren.filter(s=>s.length>3&&plainSearch(m.spieren||'').includes(s)).length*2
  }
  const opties=lijst.filter(i=>i!==id&&moves[i].group===m.group&&beschikbaar(i)&&(!live||!session.ids.includes(i))).sort((a,b)=>score(b)-score(a))
  if(!opties.length)return ''
  return `<details class="wissel"><summary>${live?'Oefening wisselen':'Andere oefeningen'} · ${m.group}</summary>
    <small>${live?'Alleen voor deze training. ':''}Controleer welke beweging en spieren bij je doel passen.</small>
    <div>${opties.map(i=>`<button class="line" onclick="${live?'wisselOefening':'exercise'}(${i})">${esc(moves[i].name)} <small>${equipment(i)}</small></button>`).join('')}</div></details>`
}
function wisselOefening(id){
  const k=session.k
  if((session.series[k].sets.length||session.log[k]!=null)&&!confirm('De invoer voor deze oefening gaat verloren. Toch wisselen?'))return
  session.ids[k]=id
  session.series[k]={id,sets:[]}
  session.log[k]=undefined
  session.rest=0
  showSession()
}
function geldigeSerie(r,v=data){
  return !!r&&Number.isInteger(r.id)&&geldigeOefening(r.id,v)&&Array.isArray(r.sets)&&r.sets.length<=50&&
    r.sets.every(t=>Array.isArray(t)&&t.length===2&&Number.isInteger(t[0])&&t[0]>0&&t[0]<=9999&&
      (t[1]===null||Number.isFinite(t[1])&&t[1]>=0&&t[1]<=5000))
}
function setsTekst(sets){
  return sets.map(([n,kg])=>n+(kg==null?' herh.':' × '+String(kg).replace('.',',')+' kg')).join(' · ')
}
function vorigeSets(id){
  const lijst=data.sport.filter(x=>x.series?.some(r=>r.id===id&&r.sets.length)).reverse().sort((a,b)=>b.date.localeCompare(a.date))
  if(!lijst.length)return ''
  return `<div class="notice"><b>Vorige sets</b>${lijst.slice(0,3).map(x=>`<p>${fmt(x.date)} · ${setsTekst(x.series.find(r=>r.id===id&&r.sets.length).sets)}</p>`).join('')}</div>`
}
function setVelden(r,index,titel='Sets bijhouden'){
  if(!r.sets.length&&moves[r.id].group==='Conditie')return ''
  return `<div class="setEditor" data-index="${index}"><b>${esc(titel)}</b><div class="setRows"></div>
    <button type="button" class="nieuweSet">+ Set toevoegen</button></div>`
}
function verbindSets(series){
  for(const el of document.querySelectorAll('#body .setEditor')){
    const r=series[el.dataset.index],rows=el.querySelector('.setRows'),add=el.querySelector('.nieuweSet')
    const update=()=>{
      rows.innerHTML=r.sets.map(([n,kg],i)=>`<div class="setRow"><b>${i+1}</b>
        <label>Herhalingen<input type="number" step="1" min="1" max="9999" required value="${esc(n)}" inputmode="numeric"></label>
        <label>Kg (optioneel)<input type="text" inputmode="decimal" maxlength="9" value="${esc(kg)}" placeholder="0"></label>
        <button type="button" data-remove="${i}" aria-label="Set ${i+1} wissen">×</button></div>`).join('')
      add.disabled=r.sets.length>=50
      rows.querySelectorAll('.setRow').forEach((row,i)=>{
        const [n,kg]=row.querySelectorAll('input')
        n.oninput=()=>r.sets[i][0]=n.value
        kg.oninput=()=>{
          r.sets[i][1]=kg.value
          kg.setCustomValidity(!kg.value||/^\d+([.,]\d+)?$/.test(kg.value)&&Number(kg.value.replace(',','.'))<=5000?'':'Vul een gewicht tussen 0 en 5000 kg in.')
        }
        kg.oninput()
        row.querySelector('button').onclick=()=>{r.sets.splice(i,1);update()}
      })
    }
    add.onclick=()=>{
      r.sets.push(r.sets.length?r.sets.at(-1).slice():['',''])
      update()
      rows.lastElementChild.querySelector('input').focus()
    }
    update()
  }
}
function controleerSets(){
  return [...document.querySelectorAll('#body .setRow input')].every(el=>el.reportValidity())
}
function bewaarSets(series){
  return series.filter(r=>r.sets.length).map(r=>({id:r.id,sets:r.sets.map(([n,kg])=>[Number(n),kg==null||kg===''?null:Number(String(kg).replace(',','.'))])}))
}
// Een onderbroken training wordt gepauzeerd hersteld. Sla nooit het doorlopende starttijdstip op.
function geldigConcept(c,v){
  return typeof c.name==='string'&&Number.isSafeInteger(c.elapsed)&&c.elapsed>=0&&Number.isSafeInteger(c.rest)&&
    [15,30,45,60,90,120].includes(c.restSeconds)&&Array.isArray(c.ids)&&c.ids.length>0&&
    c.ids.every(i=>Number.isSafeInteger(i)&&geldigeOefening(i,v))&&Number.isInteger(c.k)&&c.k>=0&&c.k<c.ids.length&&
    Array.isArray(c.log)&&c.log.every(s=>s==null||typeof s==='string')&&
    Array.isArray(c.series)&&c.series.length===c.ids.length&&c.series.every((r,i)=>r&&r.id===c.ids[i]&&
      Array.isArray(r.sets)&&r.sets.length<=50&&r.sets.every(t=>Array.isArray(t)&&t.length===2&&t.every(s=>typeof s==='string')))&&
    (!c.planning||dateOK(c.planning.d)&&Number.isInteger(c.planning.index)&&typeof c.planning.naam==='string')
}
function onthoudTraining(){
  if(!session||!data)return
  const {name,ids,k,rest,restSeconds,log,series,task}=session
  const planning=task?{index:data.tasks.indexOf(task.x),d:task.d,naam:task.x.name}:null
  data.trainingConcept=structuredClone({name,ids,k,elapsed:Math.max(0,elapsed()),rest,restSeconds,log,series,planning})
  persist()
}
function herstelTraining(){
  const c=data.trainingConcept
  if(!c){session=null;return}
  const p=c.planning,x=p&&data.tasks[p.index]
  const task=x?.ids&&x.name===p.naam?{x,d:p.d}:null
  session={...structuredClone(c),at:null,task}
}
