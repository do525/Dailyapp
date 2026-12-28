'use strict'
const eetEenheden=['Porties','Gram','Milliliter']
const perEenheid=['portie','100 g','100 ml']
const kcalTekst=n=>n==null?'—':n.toLocaleString(taal.locale)+' kcal'
const eetKcal=x=>Math.round(x.amount*x.rate/(x.unit==='Porties'?1:100))
function hoeveelTekst(x){
  const suffix=x.unit==='Porties'?(x.amount===1?'portie':'porties'):x.unit==='Gram'?'g':'ml'
  return x.amount.toLocaleString(taal.locale)+' '+suffix
}
function energieTotaal(dagen){
  const eten=data.consumed.filter(x=>dagen.includes(x.date))
  const sport=data.sport.filter(x=>dagen.includes(x.date))
  const bekend=sport.filter(x=>x.activeKcal!=null)
  return {
    gegeten:eten.length?sum(eten.map(eetKcal)):null,
    actief:bekend.length?sum(bekend.map(x=>x.activeKcal)):null,
    ontbreekt:sport.length-bekend.length,
    etenGeschat:eten.some(x=>x.estimated),sportGeschat:bekend.some(x=>x.estimated)
  }
}
function energieLink(d){
  const t=energieTotaal([d])
  return `<button class="panel kcalLink" onclick="go(4,5,'${d}')">
    <span>Calorieënteller</span><span class="kcalEat">${icon('Koken')} Gegeten <b>${kcalTekst(t.gegeten)}</b></span>
    <span class="kcalMove">${icon('Sport')} Actief verbrand <b>${kcalTekst(t.actief)}</b></span>${icon('arrow')}</button>`
}
function energieWeek(w){
  const totaal=energieTotaal(w)
  function rij(naam,t){
    return `<span>${naam}</span><b>${kcalTekst(t.gegeten)}</b><b>${kcalTekst(t.actief)}${t.ontbreekt?' *':''}</b>`
  }
  return `<section class="panel section"><h2>Calorieën per dag</h2>
    <div class="kcalWeek meta"><span>Dag</span><span>Gegeten</span><span>Actief verbrand</span></div>
    ${w.map((d,i)=>`<button class="kcalWeek" onclick="go(4,5,'${d}')">${rij(shortDays[i]+' '+(+d.slice(8)),energieTotaal([d]))}</button>`).join('')}
    <div class="kcalWeek">${rij('Totaal',totaal)}</div>
    <small>Alleen geregistreerde kcal, inclusief eventuele schattingen. ${totaal.ontbreekt?'* Bij een of meer trainingen ontbreken kcal.':''}</small></section>`
}
function energieRecept(i,d,slot){
  const x=data.recipes[i],e=receptEnergie(x)
  const s=slot??slots.findIndex((_,j)=>planned(d,j)?.id===i)
  const group=slots[s]||(slots.includes(groupOf(x))?groupOf(x):'Snack')
  const al=data.consumed.findIndex(y=>y.date===d&&y.group===group&&y.name===x.name)
  const actie=al>=0?pencil('eetForm('+al+')','Gegeten · wijzig'):`<button onclick="eetForm(-1,${i},'${d}',${s})">Gegeten</button>`
  return `<div class="notice kcalRecipe"><div class="row"><b>${e?(e.schatting?'± ':'')+kcalTekst(e.waarde)+' per persoon':'Vul zelf de kcal in'}</b>${actie}</div>
    ${e?.regels?`<details><summary>Hoe is dit geschat?</summary><p>Per persoon rekenen we met de helft van het recept voor twee. Merken, portiegrootte en bereiding beïnvloeden de uitkomst.</p>
    ${e.regels.map(([naam,kcal])=>`<div class="line"><span>${esc(naam)}</span><b>${kcalTekst(kcal)}</b></div>`).join('')}</details>`:''}</div>`
}
function energiePagina(d){
  const t=energieTotaal([d])
  const rijen=slots.map((g,s)=>{
    const plan=planned(d,s),recept=plan&&data.recipes[plan.id]
    const logs=data.consumed.filter(x=>x.date===d&&x.group===g)
    const open=recept&&!logs.some(x=>x.name===recept.name)
    if(!logs.length&&!open)return ''
    return `<h3>${g}</h3>`+logs.map(x=>`<button class="line kcalRow" onclick="eetForm(${data.consumed.indexOf(x)})">
      <span>${esc(x.name)}<small>${hoeveelTekst(x)}${x.estimated?' · schatting':''}</small></span><b>${kcalTekst(eetKcal(x))}</b>${icon('next')}</button>`).join('')+
      (open?`<div class="line"><div>${esc(recept.name)}<br><small>Gepland · telt nog niet mee</small></div>
        <button onclick="eetForm(-1,${plan.id},day,${s})">Gegeten</button></div>`:'')
  }).join('')
  const logs=data.sport.map((x,i)=>x.date===d?`<button class="line kcalRow" onclick="logSport(${i})">
    <span>${esc(x.name)}<small>${x.min} min${x.estimated?' · schatting':''}</small></span><b>${x.activeKcal==null?'Kcal invullen':kcalTekst(x.activeKcal)}</b>${icon('next')}</button>`:'').join('')
  return `<div class="row section"><h2>Calorieënteller</h2>${pencil('gewichtForm()',data.bodyKg?'Gewicht wijzigen':'Gewicht instellen')}</div>
    <div class="kcalTotals">
      <section class="kcalEat"><h3>${icon('Koken')} Gegeten</h3><strong id="kcalIn">${kcalTekst(t.gegeten)}</strong>
        <small>${t.gegeten==null?'Nog niets ingevuld':t.etenGeschat?'Inclusief schatting':'Zelf ingevuld'}</small>
        ${add('Eten of drinken','eetForm()')}</section>
      <section class="kcalMove"><h3>${icon('Sport')} Actief verbrand</h3><strong id="kcalOut">${kcalTekst(t.actief)}</strong>
        <small>${t.ontbreekt?t.ontbreekt+(t.ontbreekt===1?' training':' trainingen')+' zonder kcal':t.actief==null?'Nog geen training':t.sportGeschat?'Inclusief schatting':'Zelf ingevuld'}</small>
        ${add('Training','logSport()')}</section>
    </div>
    <div class="grid two kcalLogs"><section class="panel"><h2>Eten en drinken</h2>${rijen||empty('Voeg iets toe of kies een maaltijd uit je weekmenu.')}
      ${pencil('go(3,1,day)','Naar weekmenu '+icon('arrow'))}</section>
    <section class="panel"><h2>Beweging</h2><p class="meta">Alleen actieve kcal van je trainingen, zonder rustverbruik.</p>
      ${logs||empty('Trainingen uit je sportlogboek komen hier automatisch bij.')}
      ${pencil('sportDay=day;go(2,3)','Naar sportlogboek '+icon('arrow'))}</section></div>`
}
function eetForm(i=-1,id=-1,d=day,s=-1){
  const old=data.consumed[i]
  const x=data.recipes[id]
  if(x&&blocked(x))return
  const e=x&&receptEnergie(x)
  const start=old||{name:x?.name||'',group:slots[s]||(x&&slots.includes(groupOf(x))?groupOf(x):'Snack'),date:d,
    amount:1,rate:e?.waarde,unit:'Porties',estimated:!!e?.schatting}
  const opties=i<0&&id<0?data.recipes.map((r,j)=>[j,r.name]).filter(([j])=>!blocked(data.recipes[j])).sort((a,b)=>a[1].localeCompare(b[1],'nl')):[]
  let geschat=start.estimated
  form(old?'Invoer wijzigen':'Eten of drinken toevoegen',
    (opties.length?select('Uit mijn recepten','recipe',[['','Zelf invullen'],...opties],''):'')+
    nameField('Wat heb je gegeten of gedronken?',start.name)+
    '<div class="sportFields">'+select('Maaltijd','group',slots,start.group)+dateField(start.date)+'</div>'+
    '<div class="sportFields">'+select('Eenheid','unit',eetEenheden,start.unit)+
    field('Hoeveelheid','amount',start.amount,'number','min="0.001" max="100000" required step="0.001"')+'</div>'+
    field('Kcal per portie','rate',start.rate,'number','min="0" max="100000" required step="any" placeholder="Bijv. van de verpakking"')+
    '<output class="notice kcalPreview" id="eetPreview" aria-live="polite"></output>',y=>{
      const invoer={name:y.name.trim(),group:y.group,date:y.date,unit:y.unit,rate:+y.rate,amount:+y.amount,estimated:geschat}
      data.consumed[i<0?data.consumed.length:i]=invoer
      if(page===4)day=y.date
      save(kcalTekst(eetKcal(invoer))+' opgeslagen op '+fmt(y.date))
    },old?()=>{data.consumed.splice(i,1);save('Invoer verwijderd')}:null)
  const f=$('#form').elements
  function update(){
    f.rate.closest('label').firstChild.textContent='Kcal per '+perEenheid[f.unit.selectedIndex]
    const klaar=f.rate.value!==''&&f.rate.validity.valid&&f.amount.validity.valid
    const kcal=klaar?eetKcal({unit:f.unit.value,amount:+f.amount.value,rate:+f.rate.value}):null
    $('#eetPreview').textContent=klaar?(geschat?'Schatting voor jouw portie · ':'Totaal · ')+kcalTekst(kcal):'Vul de hoeveelheid en kcal in.'
  }
  if(f.recipe)f.recipe.onchange=()=>{
    const r=data.recipes[f.recipe.value],energie=r&&receptEnergie(r)
    f.name.value=r?.name||''
    f.group.value=r&&slots.includes(groupOf(r))?groupOf(r):'Snack'
    f.unit.value='Porties';f.amount.value=1;f.rate.value=energie?.waarde??''
    geschat=!!energie?.schatting
    update()
  }
  f.unit.onchange=()=>{f.rate.value='';f.amount.value=f.unit.value==='Porties'?1:100;geschat=false;update()}
  f.rate.oninput=()=>{geschat=false}
  $('#form').oninput=update
  update()
}

// Richtwaarden voor volwassenen (2024 Adult Compendium, pacompendium.com).
// Padel benaderen we met tennisdubbel. We tellen alleen het deel boven 1 MET.
const sportMet=new Map(Object.entries({
  Zwemmen:5.8,Voetbal:7,Hardlopen:7.5,Tennis:6.8,Wandelen:3.8,Fietsen:5.8,Padel:4.5,
  Hockey:7.8,Basketbal:7.5,Volleybal:3,Badminton:5.5,Mountainbiken:8.5,Wielrennen:8,
  Schaatsen:7,Roeien:5,Krachttraining:3.5,Fitness:5.5,Yoga:2.3,Pilates:2.8,
  Dansen:4.8,Boksen:5.8,Klimmen:5.8,Handbal:8,Squash:7.3,
  Benen:3.5,Bovenlichaam:3.5,Romp:2.8,Conditie:5.5,Balans:2.5,Mobiliteit:2.3,
  Stoel:2.5,Borst:3.5,Rug:3.5,Schouders:3.5,Armen:3.5,Schema:3.8
}))
function sportSchatting(x,kg){
  const met=sportMet.get(soortVan(x))
  if(!met||!(kg>0)||!(x.min>0))return null
  return Math.round((met-1)*kg*x.min/60)
}
function gewichtVeld(kg){
  return field('Lichaamsgewicht in kg (optioneel)','kg',kg??'','number','min="0.1" max="700" step="0.1" placeholder="Voor een schatting"')
}
function gewichtForm(){
  const open=data.sport.filter(x=>x.date===day&&x.activeKcal==null&&sportMet.has(soortVan(x)))
  form('Gewicht voor sportschattingen',
    '<p>Met je gewicht en de trainingsduur schat Dagritme de actieve kcal voor bekende sporten. Je kunt altijd de waarde van je horloge invullen.</p>'+
    gewichtVeld(data.bodyKg)+
    '<small>Laat het veld leeg om je gewicht te verwijderen. Eerder opgeslagen kcal blijven staan.</small>'+
    (open.length?`<label class="check"><input type="checkbox" name="apply">Ontbrekende kcal schatten voor ${open.length} ${open.length===1?'training':'trainingen'} op ${fmt(day)}</label>`:'')+
    '<p class="notice">Globale schatting voor volwassenen met een vaste intensiteit per sport. We trekken het rustverbruik af (1 MET). Tempo en pauzes kunnen verschil maken.</p>',y=>{
      if(y.apply&&!y.kg)return alert('Vul je gewicht in voor een schatting.')
      data.bodyKg=y.kg?+y.kg:null
      if(y.apply)for(const x of open){
        x.activeKcal=sportSchatting(x,data.bodyKg)
        x.estimated=true
      }
      save('Voorkeur opgeslagen')
    })
}
function sportEnergieVelden(x){
  return field('Actieve kcal (optioneel)','activeKcal',x.estimated?'':x.activeKcal,'number','min="0" max="1000000" placeholder="Bijv. van je sporthorloge"')+
    (!data.bodyKg?gewichtVeld()+'<small>Dit gewicht geldt alleen voor deze training. Via Mijn dag → Calorieën kun je een gewicht bewaren.</small>':'')+
    '<output id="burnPreview" class="notice kcalPreview" aria-live="polite"></output>'
}
function sportEnergie(x,oud){
  if(x.activeKcal!=='')return {activeKcal:+x.activeKcal}
  // Bewaar een eerdere schatting als alleen de datum of notities veranderen.
  if(oud.estimated&&!x.kg&&oud.min===+x.min&&soortVan(oud)===soortVan(x))return {activeKcal:oud.activeKcal,estimated:true}
  const kcal=sportSchatting(x,+x.kg||data.bodyKg)
  return kcal==null?{}:{activeKcal:kcal,estimated:true}
}
function sportEnergiePreview(f,oud){
  const x={name:f.name.value,kind:f.kind.value,min:+f.min.value,kg:f.kg?.value,activeKcal:f.activeKcal.value}
  const e=sportEnergie(x,oud)
  const soort=soortVan(x)
  $('#burnPreview').textContent=e.activeKcal!=null?
    (e.estimated?'Geschat voor volwassenen':'Zelf ingevuld')+' · '+kcalTekst(e.activeKcal)+' actief'+(e.estimated&&soort==='Padel'?' (zoals tennisdubbel)':''):
    soort&&!sportMet.has(soort)?'Voor deze sport kun je de actieve kcal zelf invullen.':
    'Voor een schatting voor volwassenen zijn sport, minuten en gewicht nodig.'
}
