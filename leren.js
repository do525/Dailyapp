'use strict'
const leren=(()=>{
  const knop=coach.knop
  const intervallen=[0,1,3,7,14,30,60]
  const hoortBij=r=>r.id.startsWith('w-')?r.id.split('-')[1]===talen.actief():r.id.startsWith('eigen-')?talen.eigen().some(x=>x.id===r.id):talen.actief()==='eng'
  const vragen=()=>[...(talen.actief()==='eng'?engelseVragen:[]),...talen.kaarten(),...talen.eigen().map(x=>({...x,topic:'eigen:'+x.set}))]
  const groep=x=>x.set?persoonlijk(x.set):x.k?talen.thema[x.topic]:engelseLessen.find(([k])=>k===x.topic)[1]
  const antwoord=s=>s.trim().normalize('NFC').toLowerCase().replace(/^¿|[。？！؟;]+$/gu,'').replace(/\s+([?!])/g,'$1').replace(/[\u064b-\u0652]/g,'').replace(/[’‘]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ')
    .replace(/\bmustn't\b/g,'must not').replace(/\bdon't\b/g,'do not')
  const juist=(x,s)=>[x.a,...(x.id==='travel-9'?['out']:[]),...(x.id==='daily-0'?['get','order']:[])].some(a=>antwoord(s)===antwoord(a))
  const schud=arr=>{
    const a=arr.slice()
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
    return a
  }
  // Online logistische regressie. Speel de eerdere pogingen chronologisch
  // terug met alleen de informatie die vóór elk antwoord bekend was.
  function stand(){
    const c=data.coach,nu=today(),lijst=vragen(),perId=new Map(lijst.map(x=>[x.id,x]))
    const stat=new Map(),onderwerpen=new Map(),gezien=new Set()
    const w=[-.65,.85,.85,.65,.3,-.25]
    const score=f=>1/(1+Math.exp(-sum(f.map((v,i)=>v*w[i]))))
    const init=()=>({n:0,fout:0,historie:[]})
    for(const x of lijst){
      if(!onderwerpen.has(x.topic))onderwerpen.set(x.topic,{...init(),x})
      stat.set(x.id,init())
    }
    function kenmerk(x,d){
      const a=stat.get(x.id),b=onderwerpen.get(x.topic)
      const dagen=a.laatst?Math.max(0,(asDate(d)-asDate(a.laatst.d))/86400000):0
      return [1,(a.fout+1)/(a.n+3),(b.fout+1)/(b.n+3),a.laatst&&!a.laatst.goed?1:0,Math.min(1,dagen/Math.max(1,intervallen[a.laatst?.niveau||1])),Math.min(1,a.n/6)]
    }
    for(const r of c.pogingen){
      const x=perId.get(r.id)
      if(!x)continue
      const a=stat.get(x.id),b=onderwerpen.get(x.topic)
      if(r.d===nu)gezien.add(r.id)
      if(r.vorm!=='herhaling'){
        const f=kenmerk(x,r.d),delta=Number(!r.goed)-score(f)
        f.forEach((v,i)=>w[i]=w[i]*.999+.08*delta*v)
        for(const m of [a,b]){m.n++;if(!r.goed)m.fout++}
      }
      a.laatst=r;a.historie.push(r)
      if(!r.goed)a.mis=r
    }
    const rang=x=>{
      const r=stat.get(x.id).laatst
      const laat=r&&r.volgende<=nu?Math.min(2,(asDate(nu)-asDate(r.volgende))/86400000/5):0
      return (r?r.volgende<=nu?4:-2:0)+laat+score(kenmerk(x,nu))
    }
    const selectie=lijst.filter(x=>!stat.get(x.id).laatst||stat.get(x.id).laatst.volgende<=nu)
    const open=selectie.filter(x=>stat.get(x.id).laatst).length
    const moeilijk=[...onderwerpen.values()].filter(x=>x.fout).sort((a,b)=>b.fout/(b.n+3)-a.fout/(a.n+3))[0]
    return {stat,onderwerpen,lijst,open,rang,moeilijk,selectie,vandaag:gezien.size}
  }
  function tip(s){
    if(!s.lijst.length)return 'Voeg woorden toe om je eerste les te starten.'
    if(s.moeilijk)return `<span>Extra oefenen</span> · <b>${groep(s.moeilijk.x)}</b><br>${s.moeilijk.fout} / ${s.moeilijk.n} <span>eerste pogingen fout</span>`
    return s.vandaag>=data.coach.doel?'Je dagdoel is gehaald.':'Begin met een korte oefenronde. Je fouten komen later terug.'
  }
  function examenPlan(c,s){
    if(!c.examen)return knop('Examendatum instellen','coach.profiel()','plain')
    const dagen=Math.round((asDate(c.examen)-asDate(today()))/86400000)
    const over=engelseVragen.filter(x=>!s.stat.get(x.id).laatst).length
    return `<div class="coachPlan"><div class="coachBoven"><b><span>Examendatum</span> · ${fmt(c.examen,true)} ${c.examen.slice(0,4)}</b>${knop('Wijzig','coach.profiel()','plain')}</div>
      ${dagen>0?`<span>Nog</span> ${dagen} <span>dagen</span> · ${over} <span>nieuwe Engelse vragen</span>
        ${over?`<p><b>${Math.ceil(over/dagen)}</b> <span>nieuwe vragen per dag om alles vóór je examen te zien, plus herhalingen.</span></p>`:''}`:
      `<span>${dagen===0?'Je examen is vandaag.':'Deze examendatum is voorbij.'}</span>`}</div>`
  }
  function registreer(x,invoer,vorm){
    const c=data.coach,d=today(),goed=juist(x,invoer)
    const oud=c.pogingen.findLast(p=>p.id===x.id)
    const vroeg=goed&&oud?.goed&&oud.volgende>d
    const niveau=vroeg?oud.niveau:goed?Math.min(6,(oud?.niveau||0)+(oud?.d===d&&oud.goed?0:1)):0
    const volgende=vroeg||goed&&oud?.d===d&&oud.goed?oud.volgende:offset(d,intervallen[niveau])
    const r={id:x.id,d,volgende,niveau,invoer,goed,vorm}
    c.pogingen.push(r)
    return r
  }
  function pagina(){
    const s=stand(),c=data.coach,k=talen.actief()
    const fouten=[...s.stat.values()].filter(a=>a.mis).sort((a,b)=>Number(a.laatst.goed)-Number(b.laatst.goed)||b.mis.d.localeCompare(a.mis.d))
    const sets=[...new Set(talen.eigen().map(q=>q.set))]
    const nu=today()
    return `<div class="coachKolommen"><div class="stack"><section class="panel coachBlok">
      <div class="coachBoven"><div><small>Taal van vandaag</small><h2 class="mijnLes">${persoonlijk(talen.naam(k))}</h2></div>${knop('Taal kiezen','talen.kies()')}</div>
      ${c.recenteTalen?.length>1?`<div class="taalRecent">${c.recenteTalen.filter(v=>v!==k).slice(0,4).map(v=>`<button translate="no" onclick="talen.wissel('${v}')">${esc(talen.naam(v))}</button>`).join('')}</div>`:''}
      ${!s.lijst.length?`<p>Voor deze taal zijn nog geen woorden ingebouwd. Voeg je eigen woorden toe en de coach plant de herhalingen.</p><div class="buttons">${knop('Woordenlijst toevoegen','talen.invoer()','primary')}${knop('Inplannen','leren.plannen()')}</div>`:`
      <div class="coachBoven">${knop('Dagdoel','coach.profiel()','plain')}<small>${s.lijst.length} <span>oefenkaarten</span></small></div>
      <p class="coachStand">${s.vandaag} <span>/ ${c.doel}</span></p><span>vragen vandaag</span>
      ${progress(s.vandaag,c.doel)}<p class="coachSub">${s.open} <span>te herhalen</span> · ${s.selectie.length-s.open} <span>nieuw</span></p>
      <div class="coachInvoer">${select('Onderwerp','onderwerp',[['','Alle onderwerpen'],...[...s.onderwerpen.values()].filter(o=>!o.x.set).map(o=>[o.x.topic,groep(o.x)]),...sets.map((x,i)=>['set'+i,x])])}
      ${select('Oefenvorm','vorm',[['keuze','Meerkeuze'],['typen','Zelf typen']])}</div>
      ${s.lijst.some(x=>x.bron===3||x.bron===4)?'<p class="coachSub">Let op de klanknotatie. Die kan afwijken van de gewone spelling.</p>':''}
      <div class="buttons">${knop('Oefenen','leren.start()','primary')}${knop('Inplannen','leren.plannen()')}${fouten.length?knop('Fouten oefenen','leren.start(true)'):''}</div>
      <details class="section"><summary>Hoe kiest de leercoach?</summary>
        <p>Een lokaal leermodel gebruikt je eerdere antwoorden, fouten per onderwerp en tijd sinds de vorige poging. Het schat welke vragen je waarschijnlijk vergeet.</p>
        <p>Na een fout oefen je opnieuw. Bij goede antwoorden komt de vraag na 1, 3, 7, 14, 30 en 60 dagen terug. Extra oefenen op dezelfde dag versnelt dit niet.</p>
      </details>${talen.bronInfo()}`}</section>
      ${k==='eng'?`<section class="panel"><div class="coachBoven"><h2>Oefenexamen</h2>${knop(c.toets?'Hervat examen':'Start examen','leren.examen()')}</div>
      <p class="coachSub">20 <span>vragen</span> · 15 min · <span>Uitleg na afloop</span></p>
      ${examenPlan(c,s)}
      ${c.toetsen.slice(-5).reverse().map(x=>`<div class="line">${fmt(x.d)} <b>${x.score} / 20</b> ${clockText(x.tijd)}</div>`).join('')}</section>`:''}
      <section class="panel"><div class="coachBoven"><h2>Eigen vragen</h2>${knop('Vraag toevoegen','leren.eigen()')}</div>
      <p class="coachSub">${persoonlijk(talen.naam(k))}</p>${s.lijst.length?knop('Woordenlijst toevoegen','talen.invoer()','plain'):''}
      ${talen.eigen().map(x=>`<div class="line"><div><small>${persoonlijk(x.set)}</small><br>${persoonlijk(x.q)}</div>${knop('Wijzig','leren.eigen('+c.eigen.indexOf(x)+')','plain')}</div>`).join('')}</section>
      </div><aside class="stack">${talen.dagtaak()}
      <div class="panel"><h2>Wat vraagt aandacht?</h2><p class="coachSub">${tip(s)}</p>
      ${[...s.onderwerpen.values()].map(({x,n,fout})=>`<div class="coachRegel"><span>${groep(x)}</span><b>${n?Math.round((n-fout)/n*100)+'%':'–'}</b>${progress(n-fout,n)}</div>`).join('')}
      <small>Percentage goed bij de eerste poging per ronde.</small></div>
      <div class="panel"><h3>Mijn fouten</h3>${fouten.map(a=>{
        const x=s.lijst.find(q=>q.id===a.mis.id)
        return `<details class="coachFout"><summary>${persoonlijk(x.q)}</summary>${uitleg(x,a.mis)}<p>${a.laatst.goed?'Daarna goed beantwoord':'Nog te oefenen'}</p>
        <details><summary>${a.historie.length} <span>pogingen</span></summary>${a.historie.slice().reverse().map(p=>`<div class="line"><small>${fmt(p.d)} ${p.d.slice(0,4)}</small>${persoonlijk(p.invoer||'–')}<b>${p.goed?'✓':'×'}</b></div>`).join('')}</details></details>`
      }).join('')||'<p class="coachSub">Nog geen fouten.</p>'}</div>
      <section class="panel"><h3>Volgende herhalingen</h3>${coach.reeks(offset(nu,6),7).map(d=>`<div class="line">${fmt(d,true)}<b>${[...s.stat.values()].filter(a=>a.laatst&&(d===nu?a.laatst.volgende<=d:a.laatst.volgende===d)).length}</b></div>`).join('')}</section></aside></div>`
  }
  function plannen(){editTask(-1,{study:true,studyLang:talen.actief(),name:talen.naam(talen.actief()).slice(0,70)+' · '+taal.tekst('Oefenen'),date:today(),repeat:'Dagelijks'})}
  function eigen(i=-1){
    const c=data.coach,x=c.eigen[i]||{}
    const schoon=()=>{c.pogingen=c.pogingen.filter(r=>r.id!==x.id)}
    form(i<0?'Vraag toevoegen':'Vraag wijzigen',
      field('Naam van de set','set',x.set,'text','required maxlength="55"')+
      textarea('Vraag','q',x.q,'required maxlength="450"')+field('Antwoord','a',x.a,'text','required maxlength="200"')+
      textarea('Uitleg','why',x.why,'maxlength="500"')+
      (i>=0?'<small>Een andere vraag of ander antwoord wist de voortgang van deze kaart.</small>':''),y=>{
        for(const k in y)y[k]=y[k].trim()
        if(!y.set||!y.q||!y.a)return alert('Vul de set, vraag en het antwoord in.')
        if(i>=0&&(y.q!==x.q||y.a!==x.a))schoon()
        c.eigen[i<0?c.eigen.length:i]={...y,taal:talen.actief(),id:x.id||'eigen-'+uid()};save()
      },i<0?null:()=>{c.eigen.splice(i,1);schoon();save()})
  }
  function uitleg(x,r){
    return `<p><span>Jouw antwoord</span> · ${persoonlijk(r.invoer||'–')}</p><p><span>Juiste antwoord</span> · <b dir="auto">${persoonlijk(x.a)}</b>${talen.luisteren(x)}</p>${x.why?`<p translate="no" ${x.set?'':'lang="en"'}>${esc(x.why)}</p>`:''}`
  }
  function vraag(x,nummer,aantal,typen,actie,toets=false){
    const optie=typen||!x.other?`<form id="coachAntwoord"><input autocomplete="off" autocapitalize="off" spellcheck="false" name="woord" dir="auto" aria-label="Antwoord" placeholder="Antwoord" maxlength="220" required><button class="primary">Controleer</button></form>`:
      `<div id="coachOpties">${schud([x.a,...x.other]).map(v=>`<button type="button" dir="auto" translate="no" lang="${x.k?talen.code(x.k):'en'}">${esc(v)}</button>`).join('')}</div>`
    modal(toets?'Oefenexamen':'Oefenen',`<div class="vraagKaart"><div class="coachBoven"><b>${groep(x)}</b><span>${nummer} / ${aantal}</span></div>
      ${progress(nummer-1,aantal)}${toets?'<div id="toetsTijd" role="timer"></div>':''}
      ${x.k?`<p class="coachSub">${persoonlijk(talen.naam(x.k))} · <span>Vertaal</span></p>`:''}
      <h3 dir="auto" translate="no" ${x.set?'':`lang="${x.k?talen.bron():'en'}"`}>${esc(x.q)}</h3>
      ${optie}<div class="buttons"><button id="geenAntwoord" class="plain">Ik weet het niet</button>${toets?'<button id="leverIn">Inleveren</button>':''}</div></div>`)
    let klaar=false
    const stuur=s=>{if(klaar)return;klaar=true;actie(s)}
    if($('#coachAntwoord')){
      $('#coachAntwoord').onsubmit=e=>{e.preventDefault();const s=e.target.elements.woord.value.trim();if(s)stuur(s)}
      $('#coachAntwoord input').focus()
    }else for(const b of document.querySelectorAll('#coachOpties button'))b.onclick=()=>stuur(b.textContent)
    $('#geenAntwoord').onclick=()=>stuur('')
  }
  function start(fouten=false){
    const c=data.coach,s=stand(),sets=[...new Set(talen.eigen().map(q=>q.set))],opt=$('[name=onderwerp]')?.value||'',typen=$('[name=vorm]')?.value==='typen'
    const match=x=>!opt||x.topic===opt||opt.startsWith('set')&&x.set===sets[+opt.slice(3)]
    let pool=(fouten?s.lijst.filter(x=>s.stat.get(x.id).mis):s.selectie).filter(match)
    if(!pool.length&&!fouten)pool=s.lijst.filter(match)
    if(!pool.length)return modal('Oefenen','<p>Geen vragen klaar voor deze selectie. Kies een ander onderwerp of bekijk je herhalingen.</p>')
    const limiet=Math.min(pool.length,s.vandaag<c.doel?c.doel-s.vandaag:Math.min(c.doel,10))
    const rij=schud(pool).sort((a,b)=>s.rang(b)-s.rang(a)).slice(0,limiet).map(x=>({x,herhaal:false}))
    const resultaten=[]
    function volgende(){
      if(!rij.length){
        const goed=resultaten.filter(p=>p.goed&&p.vorm!=='herhaling').length
        modal('Ronde afgerond',`<div class="vraagKaart"><h3>${goed} / ${limiet} <span>meteen goed</span></h3><p>${tip(stand())}</p>${knop('Klaar','closeBox()','primary')}</div>`)
        return
      }
      const item=rij.shift(),herhaal=item.herhaal,x=talen.opties(item.x)
      const type=typen&&x.topic!=='reading'||!x.other
      vraag(x,resultaten.length+1,resultaten.length+1+rij.length,type,invoer=>{
        const r=registreer(x,invoer,herhaal?'herhaling':type?'typen':'keuze')
        resultaten.push(r)
        if(!r.goed&&!herhaal)rij.splice(Math.min(2,rij.length),0,{x,herhaal:true})
        persist();render()
        modal(r.goed?'Goed gedaan':'Nog een keer',`<div class="vraagKaart"><h3>${persoonlijk(x.q)}</h3>${uitleg(x,r)}
          <div class="notice">${r.goed?`<span>Volgende herhaling</span> · ${fmt(r.volgende,true)}`:herhaal?'Deze vraag blijft op je herhaallijst.':'Je krijgt deze vraag straks opnieuw.'}</div>
          <button class="primary" id="coachVerder">${rij.length?'Volgende':'Resultaat'}</button></div>`)
        $('#coachVerder').onclick=volgende
        $('#coachVerder').focus()
      })
    }
    volgende()
  }
  let timerId
  function examen(){
    const c=data.coach
    if(!c.toets){
      modal('Oefenexamen',`<div class="vraagKaart"><h3>20 <span>vragen</span> · 15 min</h3>
        <p>Je krijgt twee vragen per onderwerp. De tijd loopt door als je het venster sluit. Na afloop zie je je antwoorden en uitleg.</p>
        <p>Dit is een oefentoets, geen officieel examen.</p>${knop('Start toets','leren.begin()','primary')}</div>`)
    }else toetsVraag()
  }
  function begin(){
    const ids=schud(engelseLessen.flatMap(([k])=>schud(engelseVragen.filter(x=>x.topic===k)).slice(0,2).map(x=>x.id)))
    data.coach.toets={ids,start:Date.now(),woorden:[]}
    persist();render();toetsVraag()
  }
  function toetsVraag(){
    clearInterval(timerId)
    const t=data.coach.toets
    if(!t)return
    const sec=()=>Math.min(900,Math.max(0,Math.floor((Date.now()-t.start)/1000)))
    const index=t.woorden.length
    if(sec()>=900||index===20)return afronden(t,sec())
    const x=engelseVragen.find(q=>q.id===t.ids[index])
    vraag(x,index+1,20,false,s=>{
      if(sec()<900)t.woorden.push(s)
      persist();toetsVraag()
    },true)
    const klok=$('#toetsTijd')
    function tel(){
      if(!box.open||!klok.isConnected||data?.coach.toets!==t)return clearInterval(timerId)
      klok.textContent=clockText(900-sec())
      if(sec()>=900)afronden(t,900)
    }
    $('#leverIn').onclick=()=>{if(confirm('Nu inleveren? Open vragen tellen als fout.'))afronden(t,sec())}
    timerId=setInterval(tel,500);tel()
  }
  function afronden(t,tijd){
    clearInterval(timerId)
    if(data.coach.toets!==t)return
    const antwoorden=t.ids.map((id,i)=>{
      const x=engelseVragen.find(q=>q.id===id)
      return [x,registreer(x,t.woorden[i]||'','toets')]
    })
    const score=antwoorden.filter(([,a])=>a.goed).length
    data.coach.toetsen.push({score,d:today(),tijd});data.coach.toets=null;persist();render()
    modal('Resultaat',`<h3>${score} / 20 · ${clockText(tijd)}</h3>${antwoorden.map(([x,r])=>`<details class="coachFout" ${r.goed?'':'open'}><summary>${r.goed?'✓':'×'} ${persoonlijk(x.q)}</summary>${uitleg(x,r)}</details>`).join('')}${knop('Klaar','closeBox()','primary')}`)
  }
  return {stand,tip,pagina,start,plannen,eigen,examen,begin,hoortBij}
})()
