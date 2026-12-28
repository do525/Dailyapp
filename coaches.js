'use strict'
const coach=(()=>{
  let datum=today()
  const nieuw=()=>({naam:'',focus:'',kleur:'iris',doel:10,examen:'',profiel:'vrij',leertaal:'eng',eigen:[],pogingen:[],toetsen:[],toets:null,herstel:{},eten:[]})
  const kleuren=[['iris','Lila'],['zee','Zeegroen'],['zon','Perzik'],['lucht','Hemelsblauw']]
  const profielen=[['vrij','Vrij logboek'],['fodmap','FODMAP'],['keto','Keto']]
  const fase=['Geen fase','Eliminatie','Herintroductie','Personalisatie']
  const groepen=['Onbekend','Fructanen','Lactose','Fructose','GOS','Sorbitol','Mannitol','Anders']
  const symptomen=['Geen klachten','Buikpijn','Opgeblazen gevoel','Misselijkheid','Darmklachten','Anders','Niet gemeten']
  const metingen=['energie','moe','spier','stress','kwaliteit']
  function geldig(c){
    const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)
    const tekst=(s,n=2000)=>typeof s==='string'&&s.length<=n
    const tijd=s=>s===''||typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s)
    const getal=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b
    const id=s=>typeof s==='string'&&/^[a-z0-9-]{1,60}$/.test(s)
    const lijst=(x,fn)=>Array.isArray(x)&&x.every(y=>obj(y)&&fn(y))
    if(!obj(c)||!tekst(c.naam,40)||!tekst(c.focus,150)||!kleuren.some(k=>k[0]===c.kleur)||!profielen.some(k=>k[0]===c.profiel)||!getal(c.doel,1,50)||c.examen!==''&&!dateOK(c.examen))return false
    if(c.eigenTalen!==undefined&&(!obj(c.eigenTalen)||!Object.entries(c.eigenTalen).every(([k,n])=>/^x[a-f0-9]{8}$/.test(k)&&tekst(n,60)&&n.trim())))return false
    if(c.leertaal!==undefined&&!talen.bekend(c,c.leertaal))return false
    if(c.taalLog!==undefined&&!lijst(c.taalLog,x=>dateOK(x.d)&&talen.bekend(c,x.k)&&tekst(x.tekst,2000)))return false
    if(c.recenteTalen!==undefined&&(!Array.isArray(c.recenteTalen)||!c.recenteTalen.every(k=>talen.bekend(c,k))))return false
    if(!lijst(c.eigen,x=>(x.taal===undefined||talen.bekend(c,x.taal))&&id(x.id)&&x.id.startsWith('eigen-')&&tekst(x.q,450)&&x.q.trim()&&tekst(x.a,200)&&x.a.trim()&&tekst(x.why,500)&&tekst(x.set,55)&&x.set.trim()))return false
    const ids=new Set([...engelseVragen,...c.eigen].map(x=>x.id))
    if(ids.size!==engelseVragen.length+c.eigen.length)return false
    if(!lijst(c.pogingen,x=>(ids.has(x.id)||tekst(x.id,20)&&talen.goedId(x.id))&&dateOK(x.d)&&dateOK(x.volgende)&&tekst(x.invoer,220)&&typeof x.goed==='boolean'&&getal(x.niveau,0,6)&&['keuze','typen','toets','herhaling'].includes(x.vorm)))return false
    if(!lijst(c.toetsen,x=>dateOK(x.d)&&getal(x.score,0,20)&&getal(x.tijd,0,900)))return false
    if(c.toets!==null){
      const x=c.toets
      if(!obj(x)||!Number.isSafeInteger(x.start)||x.start<0||!Array.isArray(x.ids)||x.ids.length!==20||new Set(x.ids).size!==20||!x.ids.every(k=>engelseVragen.some(q=>q.id===k))||!Array.isArray(x.woorden)||x.woorden.length>20||!x.woorden.every(s=>tekst(s,220)))return false
    }
    if(!obj(c.herstel)||!Object.entries(c.herstel).every(([d,x])=>dateOK(d)&&obj(x)&&metingen.every(m=>getal(x[m],1,5))&&(x.zwaar==null||getal(x.zwaar,0,10))&&tekst(x.noot)))return false
    return lijst(c.eten,x=>dateOK(x.d)&&tijd(x.tijd)&&tijd(x.later)&&tekst(x.naam,150)&&x.naam.trim()&&tekst(x.portie,100)&&tekst(x.noot)&&profielen.some(k=>k[0]===x.profiel)&&fase.includes(x.fase)&&groepen.includes(x.groep)&&symptomen.includes(x.klacht)&&getal(x.ernst,0,10)&&['kh','eiwit','vet'].every(k=>x[k]===null||Number.isFinite(x[k])&&x[k]>=0&&x[k]<=10000))
  }
  const reeks=(d,n)=>Array.from({length:n},(_,i)=>offset(d,i-n+1))
  const getal=n=>n.toLocaleString(taal.locale,{maximumFractionDigits:1})
  const knop=(t,actie,cls='')=>`<button type="button" class="${cls}" onclick="${esc(actie)}">${esc(t)}</button>`
  function profiel(){
    const c=data.coach
    form('Mijn voorkeuren',field('Voornaam','naam',c.naam,'text','maxlength="40" autocomplete="given-name"')+
      field('Hier werk ik aan','focus',c.focus,'text','maxlength="150"')+
      select('Accentkleur','kleur',kleuren,c.kleur)+
      numberField('Vragen per dag','doel',c.doel,1,50)+field('Examendatum Engels (optioneel)','examen',c.examen,'date','min="1900-01-01" max="9999-12-31"')+
      select('Mijn voedingslog','profiel',profielen,c.profiel)+
      '<small>Je eerdere metingen blijven bewaard als je wisselt.</small>',x=>{
        Object.assign(c,{...x,naam:x.naam.trim(),focus:x.focus.trim(),doel:+x.doel})
        save()
      })
  }
  function datumBalk(){
    return `<div class="coachDatum"><button aria-label="Vorige dag" ${datum<='1900-01-01'?'disabled':''} onclick="coach.dag(-1)">${icon('prev')}</button><input type="date" aria-label="Kies dag" min="1900-01-01" max="${today()}" value="${datum}" onchange="if(this.value&&this.checkValidity())coach.dag(this.value)"><button aria-label="Volgende dag" ${datum>=today()?'disabled':''} onclick="coach.dag(1)">${icon('next')}</button>${knop('Vandaag','coach.dag(today())','plain')}</div>`
  }
  function dag(k){
    datum=typeof k==='number'?offset(datum,k):k
    if(!dateOK(datum)||datum>today()||datum<'1900-01-01')datum=today()
    render()
  }
  function dagLink(d){
    if(d>today())return ''
    return `<button class="panel dagCoach" onclick="go(5,2,'${d}')">${icon('Coaches')}<span>Herstel en voeding<small>${data.coach.herstel[d]?'Herstel ingevuld':'Hoe voel je je vandaag?'}</small></span>${icon('next')}</button>`
  }
  function herstelLink(){
    return `<div class="row verbindCoach">${icon('Coaches')}<span>Training en herstel</span>${knop('Bekijk herstel','go(5,2)')}</div>`
  }
  const voedingLink=()=>`<div class="row verbindCoach">${icon('Coaches')}<span>${profielen.find(p=>p[0]===data.coach.profiel)[1]}</span>${knop('Voedingslog','go(5,3,menuDay)')}</div>`
  function start(){
    const c=data.coach,d=today(),s=leren.stand(),x=c.herstel[d],maaltijden=c.eten.filter(x=>x.d===d),train=logboek.gepland(d)
    const actie=(nr,titel,info,btn,code,done)=>`<li class="coachPunt"><em class="${done?'af':''}">${done?icon('check'):nr}</em><div><h3>${titel}</h3><div class="coachSub">${info}</div></div>${knop(btn,code)}</li>`
    return `<div class="coachKolommen"><section class="panel agendaCoach">
      <div class="coachBoven"><h2>${c.naam?`<span>${new Date().getHours()<12?'Goedemorgen':new Date().getHours()<18?'Goedemiddag':'Goedenavond'}</span>, ${persoonlijk(c.naam)}`:'Mijn dag'}</h2>
      ${knop(c.naam||c.focus?'Wijzig':'Maak persoonlijk','coach.profiel()','plain')}</div>
      ${c.focus?`<p class="coachCitaat">${persoonlijk(c.focus)}</p>`:''}
      <ol>${actie('01','Herstel',x?`<span>Energie</span> ${x.energie}/5 · <span>Vermoeidheid</span> ${x.moe}/5`:'Hoe voel je je vandaag?',x?'Bekijk herstel':'Invullen',x?'go(5,2)':'logboek.check()',!!x)}
      ${actie('02',persoonlijk(talen.naam(talen.actief())),`${s.vandaag} / ${c.doel} <span>vragen vandaag</span> · ${s.open} <span>te herhalen</span>`,c.toets&&talen.actief()==='eng'?'Hervat examen':s.lijst.length?'Oefenen':'Zelf vullen',c.toets&&talen.actief()==='eng'?'leren.examen()':s.lijst.length?'leren.start()':'go(5,1)',s.vandaag>=c.doel)}
      ${actie('03','Voedingslog',`${maaltijden.length} <span>genoteerd</span> · <span>${profielen.find(p=>p[0]===c.profiel)[1]}</span>`,'Openen','go(5,3)',maaltijden.length>0)}
      ${actie('04','Dagboek',dagboek.heeft(d)?'Vandaag geschreven':'Wat wil je onthouden?',dagboek.heeft(d)?'Openen':'Schrijven',dagboek.heeft(d)?'go(5,5)':'dagboek.schrijven()',dagboek.heeft(d))}</ol>
      <div class="coachBoven">${knop('Taal kiezen','talen.kies()','plain')}<small>${train.length?'Geplande training':'Dagplanning'}</small>${knop('Mijn dag','go(4)','plain')}</div>
      ${train.map(t=>`<div class="line"><b>${t.time||'—'}</b>${persoonlijk(t.name)}</div>`).join('')}</section>
      <aside class="stack"><div class="panel coachBlok"><h2>Mijn week</h2>${grafiek(reeks(d,7),'leren')}
      <p class="coachSub">${leren.tip(s)}</p>${knop('Mijn voortgang','go(5,4)')}</div>
      <div class="panel"><h3>Voor vandaag</h3><p class="coachSub">${logboek.advies(d)}</p>${knop('Training en herstel','go(5,2)','plain')}</div></aside></div>`
  }
  function grafiek(dagen,soort){
    const c=data.coach
    const waarden=dagen.map(d=>soort==='leren'?new Set(c.pogingen.filter(r=>r.d===d&&(tab===4||leren.hoortBij(r))).map(r=>r.id)).size:soort==='sport'?sportMins(d):soort==='eten'?c.eten.filter(x=>x.d===d).length:c.herstel[d]?.[soort]??null)
    const max=Math.max(1,...waarden,...(soort==='leren'?[c.doel]:soort==='sport'||soort==='eten'?[]:[5]))
    const label={leren:'Vragen per dag',sport:'Sport in minuten',eten:'Voedingsnotities',moe:'Vermoeidheid',energie:'Energie'}[soort]
    return `<figure class="coachGrafiek"><figcaption>${label}</figcaption><div>${dagen.map((d,i)=>`<button type="button" title="${esc(fmt(d,true))}" onclick="go(5,${soort==='leren'?4:soort==='eten'?3:2},'${d}')"><b>${waarden[i]??'–'}</b><span><i style="height:${100*(waarden[i]||0)/max}%"></i></span><small>${shortDays[(asDate(d).getDay()+6)%7]}</small></button>`).join('')}</div></figure>`
  }
  function overzicht(){
    const dagen=reeks(datum,7),c=data.coach,p=c.pogingen.filter(x=>dagen.includes(x.d)),goed=p.filter(x=>x.goed).length
    return `${datumBalk()}<div class="coachBoven"><h2>${fmt(dagen[0])} – ${fmt(datum)}</h2>${knop('CSV downloaden','logboek.exporteer()')}</div>
      <div class="grid two"><div class="panel"><h3>Talen</h3>${grafiek(dagen,'leren')}<small>${goed} / ${p.length} <span>goede antwoorden</span></small></div>
      <div class="panel"><h3>Herstel</h3>${grafiek(dagen,'moe')}<small>${dagen.filter(d=>c.herstel[d]).length} / 7 <span>dagen ingevuld</span></small></div>
      <div class="panel"><h3>Sport</h3>${grafiek(dagen,'sport')}<small>${sum(dagen.map(sportMins))} min</small></div>
      <div class="panel"><h3>Voeding</h3>${grafiek(dagen,'eten')}<small>${c.eten.filter(x=>dagen.includes(x.d)).length} <span>genoteerd</span></small></div></div>
      <details class="panel"><summary>Hoe werkt dit?</summary><p>De grafieken tonen de zeven dagen tot en met de gekozen datum. Een streepje betekent dat je geen meting hebt ingevuld.</p>
      <div class="coachBronnen">${bronnen()}</div></details>`
  }
  const bronnen=()=>[['Leren','https://ies.ed.gov/ncee/WWC/Docs/PracticeGuide/20072004.pdf'],['Herstel','https://pubmed.ncbi.nlm.nih.gov/32991706/'],['FODMAP','https://www.monashfodmap.com/blog/practical-tips-fodmap-reintroduction/'],['Keto','https://www.voedingscentrum.nl/encyclopedie/dieet.aspx']].map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon('open')}</a>`).join('')
  function pagina(){
    if(tab<2||datum>today())datum=today()
    return `<div class="coachPagina kleur-${data.coach.kleur}">${heading('Coaches',knop('Mijn voorkeuren','coach.profiel()'),fmt(datum,true))}
      ${tabs(['Vandaag','Talen','Herstel','Voedingslog','Mijn voortgang','Dagboek'])}
      ${[start,leren.pagina,logboek.herstel,logboek.voeding,overzicht,()=>dagboek.pagina(datum)][tab]()}</div>`
  }
  return {nieuw,geldig,profielen,fase,groepen,symptomen,metingen,pagina,profiel,dagLink,herstelLink,voedingLink,reeks,getal,knop,grafiek,datumBalk,dag,
    get datum(){return datum},set datum(d){datum=d}}
})()
