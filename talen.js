'use strict'
const talen=(()=>{
  // [naam, korte code, PanLex, ASJP, telwoorden, ASJP-variant, telvariant, kalender, zinnen, eigen naam]
  const sleutel={nl:'nld',en:'eng',de:'deu',fr:'fra',es:'spa'}
  const begrippen={
    nl:'mens|vis|hond|boom|blad|huid|bloed|bot|oor|oog|neus|tand|tong|knie|hand|drinken|zien|horen|komen|zon|ster|water|steen|vuur|pad|berg|nacht|vol|nieuw|naam|ik|jij|wij|één|twee',
    en:'person|fish|dog|tree|leaf|skin|blood|bone|ear|eye|nose|tooth|tongue|knee|hand|drink|see|hear|come|sun|star|water|stone|fire|path|mountain|night|full|new|name|I|you|we|one|two',
    de:'Mensch|Fisch|Hund|Baum|Blatt|Haut|Blut|Knochen|Ohr|Auge|Nase|Zahn|Zunge|Knie|Hand|trinken|sehen|hören|kommen|Sonne|Stern|Wasser|Stein|Feuer|Weg|Berg|Nacht|voll|neu|Name|ich|du|wir|eins|zwei',
    fr:'personne|poisson|chien|arbre|feuille|peau|sang|os|oreille|œil|nez|dent|langue|genou|main|boire|voir|entendre|venir|soleil|étoile|eau|pierre|feu|chemin|montagne|nuit|plein|nouveau|nom|je|tu|nous|un|deux',
    es:'persona|pez|perro|árbol|hoja|piel|sangre|hueso|oreja|ojo|nariz|diente|lengua|rodilla|mano|beber|ver|oír|venir|sol|estrella|agua|piedra|fuego|camino|montaña|noche|lleno|nuevo|nombre|yo|tú|nosotros|uno|dos'
  }
  const thema={p:'Kennismaken',r:'Onderweg',m:'Eten en drinken',d:'Om je heen',g:'Getallen',w:'Weekdagen',j:'Maanden',b:'Basiswoorden',u:'Klanknotatie',n:'Telwoorden uit de bron'}
  const actief=()=>data.coach.leertaal||'eng'
  const opdrachten=[
    'Stel jezelf voor en vertel waar je woont.',
    'Bestel iets te drinken en vraag wat het kost.',
    'Beschrijf drie dingen die je nu ziet.',
    'Vraag de weg naar het station en bedank de ander.',
    'Vertel wat je vanmiddag gaat doen.',
    'Vraag een vriend om morgen samen te sporten.',
    'Leg uit hoe je je lievelingsgerecht maakt.',
    'Beschrijf het weer en kies er kleding bij.',
    'Vertel wat je gisteren hebt gedaan.',
    'Vraag hoe laat de winkel sluit.',
    'Vertel hoe je je voelt en waarom.',
    'Geef iemand een compliment en reageer erop.',
    'Vertel over een plek die je graag bezoekt.',
    'Beschrijf een dier zonder de naam te noemen.',
    'Maak een afspraak en stel een ander tijdstip voor.',
    'Noem vijf dingen uit je keuken.',
    'Vraag iemand om iets langzamer te herhalen.',
    'Beschrijf je ochtend in drie stappen.',
    'Stel drie vragen aan iemand die je net ontmoet.',
    'Vraag naar de ingrediënten van een gerecht.',
    'Vertel welk moment van de week je wilt onthouden.'
  ]
  const opdrachtNr=(d,k)=>(Math.floor(Date.parse(d)/86400000)+k.charCodeAt(0)+k.charCodeAt(1)+k.charCodeAt(2))%opdrachten.length
  function dagtaak(){
    const k=actief(),d=today(),log=(data.coach.taalLog||[]).filter(v=>v.k===k).sort((a,b)=>b.d.localeCompare(a.d))
    const nu=log.find(x=>x.d===d),eerder=log.filter(x=>x.d!==d)
    return `<section class="panel lesVraag"><div class="coachBoven"><h3>Dagopdracht</h3><small>${persoonlijk(naam(k))}</small></div>
      <p>${opdrachten[opdrachtNr(d,k)]}</p>
      ${nu?.tekst?`<blockquote class="pre" dir="auto">${persoonlijk(nu.tekst)}</blockquote>`:''}
      <div class="buttons">${coach.knop(nu?'Bewerken':'Aan de slag','talen.oefendag()')}${nu?'<span>Afgerond</span>':''}</div>
      ${eerder.length?`<details class="section"><summary>Eerdere opdrachten</summary>${eerder.map(x=>`<button class="line leesDag" onclick="talen.oefendag('${x.d}')"><span><small>${fmt(x.d)} ${x.d.slice(0,4)}</small><span>${opdrachten[opdrachtNr(x.d,k)]}</span></span>${icon('next')}</button>`).join('')}</details>`:''}</section>`
  }
  function oefendag(d=today()){
    const c=data.coach,k=actief(),log=c.taalLog||[],x=log.find(x=>x.d===d&&x.k===k)
    form('Dagopdracht',`<small>${persoonlijk(naam(k))} · ${fmt(d,true)}</small><h3>${opdrachten[opdrachtNr(d,k)]}</h3>
      <p>Oefen hardop, met gebaren of op papier. Je beoordeelt je antwoord zelf.</p>`+
      textarea('Mijn antwoord (optioneel)','tekst',x?.tekst,'rows="5" dir="auto" maxlength="2000"'),v=>{
        if(x)x.tekst=v.tekst.trim()
        else (c.taalLog??=[]).push({d,k,tekst:v.tekst.trim()})
        save()
      },x?()=>{log.splice(log.indexOf(x),1);save()}:null,x?'Opslaan':'Afronden')
  }
  const bekend=(c,k)=>typeof k==='string'&&(Object.hasOwn(taalsets,k)||/^x[a-f0-9]{8}$/.test(k)&&Object.hasOwn(c.eigenTalen||{},k))
  const goedId=id=>{
    const m=/^w-([a-z]{3})-([23478])-(\d{1,2})$/.exec(id)
    return !!(m&&taalsets[m[1]]?.[m[2]]?.split('|')[+m[3]])
  }
  const eigen=()=>data.coach.eigen.filter(x=>(x.taal||'eng')===actief())
  const code=k=>taalsets[k]?.[1]||k
  const metLes=k=>[8,7,2,3,4].some(i=>taalsets[k]?.[i])
  const bron=()=>sleutel[taal.code]===actief()?taal.code==='en'?'nl':'en':taal.code
  const dic=new Map()
  function naam(k){
    if(!taalsets[k])return data.coach.eigenTalen?.[k]||''
    if(!dic.has(taal.code))dic.set(taal.code,new Intl.DisplayNames(taal.code,{type:'language',fallback:'none'}))
    return dic.get(taal.code).of(code(k))||taalsets[k][0]
  }
  function kaarten(k=actief()){
    const rij=taalsets[k],lijst=[]
    if(!rij)return lijst
    const basis=taalsets[sleutel[bron()]]
    for(const i of [8,2,7,3,4]){
      if(!rij[i])continue
      const vragen=i===4?[]:(i===2||i===3?begrippen[bron()]:basis[i]).split('|')
      rij[i].split('|').forEach((a,n)=>{
        if(!a)return
        const topic=i===8?['p','r','m','d','g'][Math.floor(n/10)]:i===7?n<7?'w':'j':i===2?'b':i===3?'u':'n'
        const q=i===4?String(n+1):vragen[n]
        lijst.push({id:'w-'+k+'-'+i+'-'+n,q,a,topic,k,bron:i})
      })
    }
    for(const x of lijst){
      const pool=lijst.filter(y=>y.topic===x.topic&&y.q!==x.q&&y.a!==x.a)
      const afleiders=[...new Set(pool.map(y=>y.a))]
      if(afleiders.length>=2)x.keuzes=afleiders
    }
    return lijst
  }
  function opties(x){
    if(!x.keuzes)return x
    const a=x.keuzes.slice(),random=()=>a.splice(Math.floor(Math.random()*a.length),1)[0]
    return {...x,other:[random(),random()]}
  }
  const populaire=['eng','spa','fra','deu','ita','por','nld','tur','jpn','zho','kor','ara','pol','fry','ell','rus','hin','swa','ukr','ind','swe','afr','heb','vie','ron','ces','nor','dan','fin']
  let catalogus,laatste
  function kies(){
    modal('Kies een taal',`<label class="taalZoek">Zoek op taal of code<input id="zoekLestaal" type="search" autocomplete="off" placeholder="Spaans, Español, spa…" oninput="talen.zoek()"></label>
      <label class="check"><input id="metLes" type="checkbox" onchange="talen.zoek()">Alleen met oefeningen</label>
      <div id="taalLijst"></div><button onclick="talen.voegToe()">Eigen taal of dialect toevoegen</button>`)
    $('#zoekLestaal').focus()
    zoek()
  }
  function zoek(max=35){
    const c=data.coach,q=plainSearch($('#zoekLestaal').value),enkel=$('#metLes').checked
    if(laatste!==taal.code){
      laatste=taal.code
      catalogus=Object.keys(taalsets).map(k=>[k,naam(k),plainSearch([k,code(k),naam(k),taalsets[k][0],taalsets[k][9],k==='fry'?'fries frysk':k==='cmn'?'mandarijn mandarin':k==='ase'?'amerikaanse gebarentaal':k==='dse'?'nederlandse gebarentaal ngt':''].join(' '))])
      const cmp=new Intl.Collator(taal.locale)
      catalogus.sort((a,b)=>cmp.compare(a[1],b[1]))
    }
    const volgorde=[actief(),...(c.recenteTalen||[]),...Object.keys(c.eigenTalen||{}),...populaire]
    const eigenTaal=Object.entries(c.eigenTalen||{}).map(([k,t])=>[k,t,plainSearch(t)])
    const eigenLes=new Set(c.eigen.map(x=>x.taal||'eng'))
    const rang=([k,t])=>q&&(plainSearch(t)===q||k===q||code(k)===q)?-2:q&&plainSearch(t).startsWith(q)?-1:volgorde.includes(k)?volgorde.indexOf(k):1000
    const lijst=[...eigenTaal,...catalogus].filter(([k,,s])=>(!q||s.includes(q))&&(!enkel||metLes(k)||eigenLes.has(k))).sort((a,b)=>rang(a)-rang(b))
    $('#taalLijst').innerHTML=`<small aria-live="polite">${lijst.length} <span>talen</span></small>`+lijst.slice(0,max).map(([k,t])=>{
      const v=taalsets[k]||[],soort=v[8]?'Zinnen en woorden':v[2]?'Basiswoorden':v[7]?'Kalender':v[3]?'Klanknotatie':v[4]?'Telwoorden uit de bron':eigenLes.has(k)?'Eigen vragen':'Zelf vullen'
      return `<button type="button" class="line taalKeus" data-code="${k}" onclick="talen.wissel('${k}')" aria-pressed="${actief()===k}"><span><b translate="no" dir="auto">${esc(t)}</b><small translate="no">${taalsets[k]?k.toUpperCase():''} ${v[9]&&v[9]!==t?' · '+esc(v[9]):''}</small></span><small>${soort}</small>${icon(k===actief()?'check':'next')}</button>`
    }).join('')+(lijst.length>max?coach.knop('Meer tonen','talen.zoek('+(max+60)+')','plain'):'')
  }
  function wissel(k){
    const c=data.coach
    if(!bekend(c,k))return
    c.leertaal=k
    c.recenteTalen=[...new Set([k,...c.recenteTalen||[]])].slice(0,8)
    closeBox();persist();go(5,1)
  }
  function voegToe(){
    const c=data.coach
    form('Eigen taal of dialect toevoegen',field('Taal','naam',$('#zoekLestaal').value.slice(0,60),'text','required maxlength="60"'),x=>{
      if(!x.naam.trim())return
      const k='x'+uid().slice(0,8)
      ;(c.eigenTalen??={})[k]=x.naam.trim()
      wissel(k)
    })
  }
  function invoer(){
    const c=data.coach,k=actief()
    form('Woordenlijst toevoegen',field('Naam van de set','set',naam(k).slice(0,55),'text','required maxlength="55"')+
      '<small>Schrijf op elke regel een vraag en een antwoord met een = ertussen.</small>'+textarea('Mijn woorden','tekst','','required rows="9" maxlength="50000" placeholder="hallo = hola&#10;water = agua"'),x=>{
      const rows=x.tekst.split(/\r?\n/).filter(s=>s.trim()).map(s=>s.split('=').map(v=>v.trim()))
      if(!x.set.trim()||!rows.length||rows.some(a=>a.length!==2||!a[0]||!a[1]||a[0].length>450||a[1].length>200))return alert('Controleer de regels en de lengte van de woorden.')
      const seen=new Set(eigen().map(o=>JSON.stringify([o.q,o.a])))
      for(const [q,a] of rows){
        const id=JSON.stringify([q,a])
        if(!seen.has(id))c.eigen.push({id:'eigen-'+uid(),set:x.set.trim(),taal:k,q,a,why:''})
        seen.add(id)
      }
      save()
    })
  }
  function bronInfo(){
    const k=actief(),v=taalsets[k]||[]
    return `<details class="section"><summary>Woorden en bronnen</summary><p>Bij typen telt de getoonde spelling. Ook andere vertalingen kunnen kloppen.</p>
      ${v[2]||v[3]||v[4]?'<p>Een woordenlijst kan streektaal of een klanknotatie bevatten. Controleer de schrijfwijze bij een spreker.</p>':''}
      <small translate="no">${[v[2]&&'PanLex '+k+'-000',v[3]&&'ASJP '+v[5],v[4]&&'Numeralbank '+v[6],v[7]&&'CLDR'].filter(Boolean).map(esc).join(' · ')}</small>
      <p><a href="taalbronnen.txt" target="_blank" rel="noopener">Bronnen en licenties</a></p></details>`
  }
  function luisteren(x){
    if(!x.k||![7,8].includes(x.bron)||!window.speechSynthesis)return ''
    const v=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===code(x.k))
    if(!v)return ''
    return `<button class="plain" onclick="talen.zeg('${x.id}')">Beluister uitspraak</button>`
  }
  function zeg(id){
    const x=kaarten().find(o=>o.id===id)
    if(!x||!luisteren(x))return
    const u=new SpeechSynthesisUtterance(x.a)
    u.voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().split(/[-_]/)[0]===code(x.k))
    u.lang=u.voice.lang;u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)
  }
  function vandaag(){
    const k=actief(),s=leren.stand()
    return `<div class="panel"><div class="row"><h2>Taal van vandaag</h2>${coach.knop('Taal kiezen','talen.kies()','plain')}</div>
    <div class="line"><div>${persoonlijk(naam(k))}<small>${s.vandaag} / ${data.coach.doel} <span>vragen vandaag</span></small></div>${coach.knop(s.lijst.length?'Oefenen':'Zelf vullen','go(5,1);'+(s.lijst.length?'leren.start()':''))}</div></div>`
  }
  return {actief,naam,code,bron,bekend,goedId,eigen,kaarten,opties,thema,kies,zoek,wissel,voegToe,invoer,bronInfo,luisteren,zeg,vandaag,dagtaak,oefendag}
})()
