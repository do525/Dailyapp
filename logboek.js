'use strict'
const logboek=(()=>{
  const {knop,getal,reeks}=coach
  const get=()=>data.coach
  const labels={energie:'Energie',moe:'Vermoeidheid',spier:'Spierpijn',stress:'Stress',kwaliteit:'Slaapkwaliteit',kh:'Koolhydraten',eiwit:'Eiwitten',vet:'Vetten'}
  const macro=['kh','eiwit','vet']
  const gemiddeld=a=>a.length?sum(a)/a.length:null
  const dageten=d=>get().eten.filter(x=>x.d===d).sort((a,b)=>a.tijd.localeCompare(b.tijd))
  const gepland=d=>tasksOn(d).filter(x=>x.ids||sportsList.includes(sportNaam(x.name)))
  const nietGemeten='Niet gemeten'
  const dagenTerug=d=>reeks(offset(d,-1),7)
  const uurlabel=d=>logDay(d).sleep!=null?getal(logDay(d).sleep)+' h':'–'
  const cijfers=(d,k)=>dagenTerug(d).map(t=>get().herstel[t]?.[k]).filter(Number.isFinite)
  function advies(d){
    const x=get().herstel[d],plan=gepland(d).find(t=>!t.done.includes(d))
    if(!x)return plan?'Er staat een training gepland. Vul eerst in hoe je je voelt.':'Vul je herstel in om het met eerdere dagen te vergelijken.'
    const waarden=keys=>keys.filter(k=>['energie','kwaliteit'].includes(k)?x[k]<=2:x[k]>=4)
      .map(k=>`<span>${labels[k]}</span> ${x[k]}/5`).join(' · ')
    const basis=gemiddeld(cijfers(d,'moe'))
    const lichaam=waarden(['energie','moe','spier']),rust=waarden(['kwaliteit','stress'])
    if(lichaam)return `${lichaam}<br>${plan?`<b>${persoonlijk(plan.name)}</b> · <span>Bekijk of je je training wilt verplaatsen of rustiger wilt doen.</span>`:'<span>Noteer morgen opnieuw hoe je je voelt.</span>'}`
    if(basis!==null&&cijfers(d,'moe').length>=3&&x.moe>=basis+1)return 'Je vermoeidheid ligt boven je eigen gemiddelde. Kijk terug naar je slaap en je trainingen van de afgelopen week.'
    if(rust)return `${rust}<br><span>Schrijf op wat er anders was dan normaal.</span>`
    if(sportMins(d)&&x.zwaar==null)return 'Je training staat in het sportlogboek. Vul ook in hoe zwaar die voelde.'
    if(plan)return 'Bekijk je planning en noteer na de training hoe zwaar die voelde.'
    return 'Je meting is ingevuld. Morgen kun je je energie en vermoeidheid vergelijken.'
  }
  function check(d=coach.datum){
    const r=get().herstel,x=r[d]||{},j=logDay(d)
    const schalen=coach.metingen.map(k=>`<fieldset class="scoreVeld"><legend>${labels[k]}</legend><div>${[1,2,3,4,5].map(n=>`<label><input type="radio" name="${k}" required value="${n}" ${x[k]===n?'checked':''}><span>${n}</span></label>`).join('')}</div></fieldset>`).join('')
    form('Herstel invullen',`<p>${fmt(d,true)}</p><small>1 = heel laag · 5 = heel hoog</small>${schalen}
      <div class="coachInvoer">${field('Uren slaap','slaap',j.sleep,'number','min="0" max="24" step="0.25"')}
      ${field('Inspanning (0–10)','zwaar',x.zwaar,'number','min="0" max="10"')}</div>
      <small>Slaap wordt gedeeld met je dagboek. Laat inspanning leeg op een rustdag.</small>
      ${textarea('Wat viel je op?','noot',x.noot,'maxlength="2000"')}`,y=>{
        const z={noot:y.noot.trim(),zwaar:y.zwaar===''?null:+y.zwaar}
        for(const k of coach.metingen)z[k]=+y[k]
        r[d]=z
        data.journal[d]={...j,sleep:y.slaap===''?null:+y.slaap}
        save()
      },r[d]?()=>{delete r[d];save()}:null)
  }
  function herstel(){
    const d=coach.datum,x=get().herstel[d],week=reeks(d,7),daags=data.sport.filter(v=>v.date===d)
    const schema=Array.from({length:7},(_,i)=>offset(d,i)).flatMap(d=>gepland(d).map(x=>[d,x]))
    const recent=reeks(d,28).reverse().filter(k=>get().herstel[k])
    const naSport=[],naRust=[]
    for(const k of recent){
      const g=offset(k,-1)
      if(!get().herstel[g])continue
      ;(sportMins(g)?naSport:naRust).push(get().herstel[k].moe)
    }
    return `${coach.datumBalk()}<div class="coachKolommen"><div class="stack">
      <section class="panel coachBlok"><div class="coachBoven"><h2>Mijn herstel</h2>${knop(x?'Wijzig':'Invullen','logboek.check()','primary')}</div>
      <p class="coachSub">${advies(d)}</p>
      ${x?`<div class="coachVergelijk"><div><small>Vandaag</small><small>Vorige 7 dagen</small></div>
        ${coach.metingen.map(k=>{
          const waarden=cijfers(d,k),gem=gemiddeld(waarden)
          return `<div><span>${labels[k]}</span><b>${x[k]}/5</b><span>${gem==null?'–':getal(gem)+'/5'}</span></div>`
        }).join('')}</div><small>${cijfers(d,'moe').length} / 7 <span>dagen ingevuld</span></small>
        ${x.noot?`<p class="coachCitaat pre">${persoonlijk(x.noot)}</p>`:''}`:''}
      <div class="coachStrips"><span><small>Slaap</small><b>${uurlabel(d)}</b></span><span><small>Sport</small><b>${sportMins(d)} min</b></span><span><small>Inspanning</small><b>${x?.zwaar!=null?x.zwaar+'/10':'–'}</b></span></div>
      <small>Dit zijn je eigen ervaringen. Bij pijn of aanhoudende klachten kun je het beste een arts raadplegen.</small></section>
      <section class="panel"><div class="coachBoven"><h2>Training en herstel</h2>${knop('Sport bijhouden','go(2,2)')}</div>
      ${daags.length?sportOpDag(d):'<p class="coachSub">Nog geen training op deze dag.</p>'}
      <h3 class="section">Planning voor zeven dagen</h3>
      ${schema.map(([k,t])=>`<button class="line coachRij" onclick="go(4,0,'${k}')"><span><small>${fmt(k)} ${esc(t.time)}</small>${persoonlijk(t.name)}</span>${icon(t.done.includes(k)?'check':'next')}</button>`).join('')||'<p class="coachSub">Geen trainingen ingepland.</p>'}
      ${knop('Training plannen',`go(4,0,'${d}');chooseWorkout()`,'plain')}</section>
      </div><aside class="stack"><section class="panel"><h2>Mijn week</h2>${coach.grafiek(week,'energie')}${coach.grafiek(week,'moe')}${coach.grafiek(week,'sport')}</section>
      <section class="panel"><h3>De dag erna</h3>
      ${naSport.length>=3&&naRust.length>=3?`<p class="coachSub">Gemiddelde vermoeidheid op de volgende dag</p>
        <div class="line"><span>Na een dag met sport</span><b>${getal(gemiddeld(naSport))}/5 (n=${naSport.length})</b></div>
        <div class="line"><span>Na een dag zonder sportlog</span><b>${getal(gemiddeld(naRust))}/5 (n=${naRust.length})</b></div>
        <small>Dit is een vergelijking, geen bewijs voor een oorzaak.</small>`:
        '<p class="coachSub">Vul je herstel op opeenvolgende dagen in. De vergelijking verschijnt na drie metingen per groep, met en zonder sportlog op de vorige dag.</p>'}
      <details><summary>Laatste 28 dagen</summary>${recent.map(k=>`<button class="line coachRij" onclick="coach.dag('${k}')"><b>${fmt(k)}</b>${get().herstel[k].moe}/5 · ${sportMins(k)} min ${icon('next')}</button>`).join('')}</details></section></aside></div>`
  }
  function maaltijd(i=-1,bron=-1){
    const c=get(),d=coach.datum,oud=c.eten[i],e=data.consumed[bron]
    const x=oud||{naam:e?.name,portie:e?hoeveelTekst(e):'',profiel:c.profiel,fase:coach.fase[0],groep:coach.groepen[0],klacht:nietGemeten}
    const tijd=new Date().toTimeString().slice(0,5)
    form('Voedingsnotitie',`<p>${fmt(d,true)}</p>
      ${select('Mijn voedingslog','profiel',coach.profielen,x.profiel)}
      ${field('Eten of drinken','naam',x.naam,'text','required maxlength="150" pattern=".*\\S.*"')}
      <div class="coachInvoer">${field('Portie','portie',x.portie,'text','maxlength="100"') }${field('Tijd','tijd',x.tijd??(d===today()?tijd:''),'time')}</div>
      <div id="coachFase">${select('Fase','fase',coach.fase,x.fase)}${select('FODMAP-groep','groep',coach.groepen,x.groep)}</div>
      <div id="coachMacro"><small>Vul de grammen voor de hele gegeten portie in. Laat onbekende waarden leeg.</small>
        ${macro.map(k=>field(labels[k]+' (g)',k,x[k],'number','min="0" max="10000" step="any"')).join('')}</div>
      ${select('Klacht','klacht',coach.symptomen,x.klacht)}
      <div id="coachKlacht" class="coachInvoer">${field('Ernst (1–10)','ernst',x.ernst||'','number','min="1" max="10"')}${field('Tijd van klacht','later',x.later,'time')}</div>
      ${textarea('Notities','noot',x.noot,'maxlength="2000"')}
      <small>Deze notitie telt geen extra calorieën mee.</small>`,y=>{
        const klacht=y.klacht!==nietGemeten&&y.klacht!==coach.symptomen[0]
        const item={d,naam:y.naam.trim(),portie:y.portie.trim(),tijd:y.tijd,profiel:y.profiel,
          fase:y.profiel==='fodmap'?y.fase:coach.fase[0],groep:y.profiel==='fodmap'?y.groep:coach.groepen[0],
          klacht:y.klacht,ernst:klacht?+y.ernst:0,later:klacht?y.later:'',noot:y.noot.trim()}
        for(const k of macro)item[k]=y.profiel==='keto'&&y[k]!==''?+y[k]:null
        if(oud&&oud.profiel!==item.profiel&&!confirm('Bij wisselen vervallen de profielvelden van deze notitie. Doorgaan?'))return
        c.eten[i<0?c.eten.length:i]=item
        save()
      },oud?()=>{c.eten.splice(i,1);save()}:null)
    const f=$('#form').elements
    function toon(){
      $('#coachFase').hidden=f.profiel.value!=='fodmap'
      $('#coachMacro').hidden=f.profiel.value!=='keto'
      $('#coachKlacht').hidden=[nietGemeten,coach.symptomen[0]].includes(f.klacht.value)
      f.ernst.required=!$('#coachKlacht').hidden
      for(const veld of document.querySelectorAll('#coachKlacht input,#coachMacro input'))veld.disabled=veld.closest('div').hidden
    }
    f.profiel.onchange=f.klacht.onchange=toon;toon()
  }
  function rij(x){
    return `<button type="button" class="line coachRij" onclick="logboek.open(${get().eten.indexOf(x)})">
      <div><small>${fmt(x.d)} ${esc(x.tijd)} · <span>${coach.profielen.find(p=>p[0]===x.profiel)[1]}</span></small><b>${persoonlijk(x.naam)}</b> ${persoonlijk(x.portie)}
      ${x.profiel==='fodmap'?`<small><span>${x.fase}</span> · <span>${x.groep}</span></small>`:''}
      ${x.profiel==='keto'?`<small>${macro.map(k=>`<span>${labels[k]}</span> ${x[k]===null?'–':getal(x[k])+' g'}`).join(' · ')}</small>`:''}
      <small><span>${x.klacht}</span> ${x.ernst?x.ernst+'/10':''} ${esc(x.later)}</small>
      ${x.noot?`<small class="pre">${persoonlijk(x.noot)}</small>`:''}</div>${icon('next')}</button>`
  }
  function open(i){coach.datum=get().eten[i].d;render();maaltijd(i)}
  function trends(items){
    const bekend=items.filter(x=>x.klacht!==nietGemeten)
    const groepen=[...new Set(bekend.map(x=>x.profiel==='fodmap'&&x.groep!=='Onbekend'?x.groep:x.naam.trim().toLowerCase()))]
    const rijen=groepen.map(g=>{
      const a=bekend.filter(x=>(x.profiel==='fodmap'&&x.groep!=='Onbekend'?x.groep:x.naam.trim().toLowerCase())===g)
      if(a.length<2)return ''
      return `<div class="line"><span>${coach.groepen.includes(g)?esc(g):persoonlijk(g)}</span><b>${a.filter(x=>x.ernst>0).length} / ${a.length}</b></div>`
    }).filter(Boolean)
    return `<h3>Patronen over 28 dagen</h3>${rijen.length?'<p class="coachSub">Notities met klachten per product of FODMAP-groep</p>'+rijen.join('')+'<small>Dit is een vergelijking, geen bewijs voor een oorzaak.</small>':'<p class="coachSub">Noteer minstens twee keer hetzelfde product of dezelfde groep, ook op dagen zonder klachten.</p>'}`
  }
  function voeding(){
    const d=coach.datum,c=get(),items=dageten(d),week=reeks(d,7),periode=reeks(d,28)
    const recent=c.eten.filter(x=>periode.includes(x.d)).sort((a,b)=>(b.d+b.tijd).localeCompare(a.d+a.tijd))
    const keto=items.filter(x=>x.profiel==='keto')
    const logs=data.consumed.filter(x=>x.date===d)
    return `${coach.datumBalk()}<div class="coachKolommen"><div class="stack">
      <section class="panel coachBlok"><div class="coachBoven"><h2>Voedingslog</h2>${knop('Notitie toevoegen','logboek.maaltijd()','primary')}</div>
      <div class="coachKeuze">${coach.profielen.map(([k,t])=>`<button aria-pressed="${c.profiel===k}" onclick="logboek.kies('${k}')">${t}</button>`).join('')}</div>
      <p class="coachSub">${c.profiel==='fodmap'?'Noteer de fase, groep, portie en eventuele klachten volgens het plan van je diëtist.':c.profiel==='keto'?'Gebruik de waarden op het etiket voor je eigen portie. De app bepaalt geen ketose.':'Schrijf op wat je at en hoe je je daarna voelde.'}</p>
      ${c.profiel==='keto'||keto.length?`<h3>Keto</h3><div class="coachStrips">${macro.map(k=>{
        const bekend=keto.filter(x=>x[k]!=null)
        return `<span><small>${labels[k]}</small><b>${bekend.length?getal(sum(bekend.map(x=>x[k])))+' g':'–'}</b><small>${bekend.length} / ${keto.length}</small></span>`
      }).join('')}</div><small>Alleen ingevulde waarden van keto-notities tellen mee.</small>`:''}
      ${items.map(rij).join('')||'<p class="coachSub">Nog geen voedingsnotities voor deze dag.</p>'}</section>
      <section class="panel"><div class="coachBoven"><h3>Uit de calorieteller</h3>${knop('Calorieën',`go(4,5,'${d}')`,'plain')}</div>
      ${logs.map(x=>`<div class="line"><div>${persoonlijk(x.name)}<small> · ${esc(hoeveelTekst(x))}</small></div>${knop('Notitie toevoegen','logboek.maaltijd(-1,'+data.consumed.indexOf(x)+')')}</div>`).join('')||'<p class="coachSub">Nog niets ingevuld</p>'}
      <small>Een notitie neemt de naam en portie over. Je calorieën blijven gelijk.</small></section></div>
      <aside class="stack"><section class="panel">${trends(recent)}${coach.grafiek(week,'eten')}
      <details><summary>Laatste 28 dagen</summary>${recent.map(rij).join('')}</details></section>
      <section class="panel"><h3>Je eigen behandelplan</h3><p class="coachSub">Bespreek een medisch dieet met een arts of diëtist. Het logboek controleert geen geschiktheid voor een dieet en vervangt je allergiefilters niet.</p>
      <div class="buttons">${knop('Allergieën','editAllergies()')}${knop('Weekmenu',`go(3,1,'${d}')`)}</div></section></aside></div>`
  }
  function kies(k){if(coach.profielen.some(([v])=>v===k)){get().profiel=k;save()}}
  function exporteer(){
    const d=coach.datum,c=get(),dagen=reeks(d,7)
    if(!confirm('Dit CSV-bestand bevat persoonlijke notities en metingen en is niet versleuteld. Downloaden?'))return
    const regels=[['Datum','Uren slaap','Sport in minuten',...coach.metingen.map(k=>labels[k]),'Inspanning','Herstel','Engels','Goede antwoorden','Mijn voedingslog','Tijd','Eten of drinken','Portie','Fase','FODMAP-groep','Koolhydraten (g)','Eiwitten (g)','Vetten (g)','Klacht','Ernst','Tijd van klacht','Notities'].map(taal.tekst)]
    for(const v of dagen){
      const r=c.herstel[v],p=c.pogingen.filter(x=>x.d===v),maaltijden=dageten(v)
      const velden=[logDay(v).sleep,sportMins(v),...coach.metingen.map(k=>r?.[k]),r?.zwaar,r?.noot,p.length,p.filter(x=>x.goed).length]
      for(const [i,x] of (maaltijden.length?maaltijden:[null]).entries()){
        regels.push([v,...(i?velden.map(()=>''):velden),...(x?[taal.tekst(coach.profielen.find(p=>p[0]===x.profiel)[1]),x.tijd,x.naam,x.portie,taal.tekst(x.fase),taal.tekst(x.groep),...macro.map(k=>x[k]),taal.tekst(x.klacht),x.klacht===nietGemeten?'':x.ernst,x.later,x.noot]:Array(12).fill(''))])
      }
    }
    const cel=s=>'"'+String(s??'').replace(/^\s*[=+@-]/,m=>"'"+m).replaceAll('"','""')+'"'
    const a=document.createElement('a')
    a.download='Dagritme-'+dagen[0]+'-'+d+'.csv'
    a.href=URL.createObjectURL(new Blob(['\ufeff'+regels.map(r=>r.map(cel).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  }
  return {herstel,voeding,check,maaltijd,gepland,open,kies,advies,exporteer}
})()
