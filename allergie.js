'use strict'
// Teksthulp bij het kiezen van recepten. Ook samengestelde producten kunnen
// een ingrediënt bevatten dat alleen op het etiket vermeld staat.
const allergenen=[
  ['gluten','Glutenbevattende granen','Tarwe, rogge, gerst, haver, spelt',/gluten|tarwe|wheat|spelt|kamut|khorasan|rogge|gerst|haver|barley|\brye\b|\boats?\b|zemelen|bulgur|couscous|griesmeel|semolina|mout(extract)?\b|seitan|brood|baguette|pistolet|beschuit|crouton|paneer|panko|cracker|toast|tosti|boterham|wrap|tortilla|pita\b|\bnaan\b|pizza|bladerdeeg|filodeeg|quiche|biscuit|koek|wafel|muesli|granola|croissant|bier\b|sojasaus|ketjap|(?:^| )bloem\b|\bmeel\b|(?<!rijst)noedel|(?<!rijst)vermicelli|(?<!rijst)noodle|(?<!tomaten|pinda|chocolade|cashew|amandel|hazelnoot)pasta|lasagn|penne\b|orzo\b|gnocchi|fusilli|farfalle|macaroni|spaghetti|tagliatelle|ravioli|linguine|tortellini|\bramen\b|udon\b/],
  ['ei','Ei','Ook eipoeder en mayonaise',/\bei\b|\beieren?|\beitje|\beigeel|\beiwit(?!rijk)|eipoeder|eidooier|kippe?nei|kippenei|kwartelei|roerei|spiegelei|gebakken ei|omelet|frittata|meringue|mayon|\bmayo\b|aioli|remoulade|hollandaise|custard|\beier|eiersalade|eierkoek|quiche|pannenkoek|wentelteef|albumine|ovoalbum|\beggs?\b/],
  ['melk','Melk','Ook lactose, kaas, boter en wei',/(?<!kokos|soja|amandel|rijst|haver|cashew|planten|hazelnoot)melk|lactose|casein|wei(?:poeder|eiwit)?\b|whey|(?<!pinda)kaas|kase|cheddar|parmezaan|parmesan|ricotta|mozzarella|mascarpone|gouda|brie\b|camembert|feta\b|halloumi|burrata|pecorino|gorgonzola|yogh?urt|kwark|kefir|skyr|vla\b|zuivel|(?<!pinda|cacao|noten|amandel|cashew)boter(?!ham)|(?<!champignon|paddenstoel|mush|st|d|kokos|soja|haver)room\b|creme fraiche|slagroom|ghee|cottage cheese|\bmilk\b|butter\b|cheese|cream\b/],
  ['noten','Noten','O.a. amandel, cashew en walnoot',/amandel|almond|hazel|walno|walnut|cashew|kaju|pecan|pekan|parano|brazil nut|pistach|macadamia|queenslandno|(?<!kokos|aard|muskaat|peper|kruid)(?:noten|noot)|nutella|pesto|marsepein|marzipan|pralin|nougat|nuss|\bnuts?\b/],
  ['pinda','Pinda','Ook aardnoten en arachideolie',/pinda|arachid|arachis|aardnoot|aardnoten|peanut|groundnut|apenno|sate\b|satesaus|satay/],
  ['mosterd','Mosterd','Ook mosterdzaad en dijon',/mosterd|mustard|moutarde|senf|dijon|mayon|\bmayo\b|remoulade|raapzaadeiwit/],
  ['vis','Vis','O.a. zalm, tonijn en ansjovis',/vis(?!ite)|zalm|forel|tonijn|kabeljauw|koolvis|schelvis|heek\b|haring|sardien|sardine|makreel|ansjov|surimi|tilapia|pangasius|zeebaars|scholfilet|heilbot|dorade|paling|worcester|salmon|fish|tuna\b|anchov/],
  ['schaaldieren','Schaaldieren','Garnaal, krab en kreeft',/garnaa?l|gamba|scampi|kreeft|schaaldier|krab|langoest|shrimp|prawn|crab|lobster|trassi|krill/],
  ['weekdieren','Weekdieren','Mossel, oester en inktvis',/weekdier|mossel|oester(?!zwam)|inktvis|octopus|calamar|coquille|sint jakob|kokkel|wulk|slakken|escargot|mussel|oyster|squid|scallop|clam\b/],
  ['soja','Soja','Ook tofu, ketjap en tempeh',/soja|soy|tofu|tahoe|tempeh?\b|edamame|ketjap|miso\b|tamari\b|hoisin/],
  ['selderij','Selderij','Ook knolselderij en selderijzout',/selder|celery|celeriac|bouillon|soepgroent/],
  ['sesam','Sesamzaad','Ook tahin en sesamolie',/sesam|tahin|houmous|hoemoes|hummus|halva|gomasio|za atar/],
  ['sulfiet','Sulfiet','Ook zwaveldioxide en E220–E228',/sulfiet|sulfite|sulphite|zwaveldioxide|sulfur dioxide|sulphur dioxide|\be ?22[0-8]\b|wijn|wines?\b|rozijn|krent|gedroogd\w* (?:fruit|vrucht|abriko|pruim|vijg|mango)/],
  ['lupine','Lupine','Ook lupinemeel en lupine-eiwit',/lupin/]
]
function allergieKeuze(oud=false){
  return {ids:oud?['noten','pinda','mosterd']:[],extra:[]}
}
function validAllergies(a){
  return a&&Array.isArray(a.ids)&&a.ids.every(id=>allergenen.some(row=>row[0]===id))&&
    Array.isArray(a.extra)&&a.extra.every(s=>typeof s==='string'&&foodWords(s).length>0)
}
const foodWords=s=>plainSearch(s).replace(/[^\p{L}\p{N}]+/gu,' ').trim()
// Sommige Nederlandse meervouden hebben een andere stam.
const eigenVarianten=[
  ['ui','uien','uitje','uitjes'],['tomaat','tomaten'],['banaan','bananen'],
  ['aardbei','aardbeien'],['peer','peren'],['druif','druiven'],['noot','noten'],
  ['perzik','perziken'],['aardappel','aardappelen'],['ei','eieren'],
  ['knoflook','lookteentje'],['kip','kippenvlees'],['limoen','limoenen']
]
function zoekEigenTekst(text,name){
  const term=foodWords(name)
  const woorden=eigenVarianten.find(row=>row.includes(term))||[term]
  return woorden.find(s=>s.length<=2?(' '+text+' ').includes(' '+s+' '):text.includes(s))
}
const allergyNames=a=>[...allergenen.filter(([id])=>a.ids.includes(id)).map(row=>row[1]),...a.extra]
function combineAllergies(a,b){
  function unique(list){
    const seen=new Set()
    return list.filter(s=>{
      const key=foodWords(s)
      if(seen.has(key))return false
      seen.add(key)
      return true
    })
  }
  return {ids:unique([...a.ids,...b.ids]),extra:unique([...a.extra,...b.extra])}
}
function allergyMatches(x,a=data.allergies){
  if(!a.ids.length&&!a.extra.length)return []
  const text=foodWords([x.name,x.items,x.steps].join(' '))
  const hits=[]
  for(const [id,name,,pattern] of allergenen){
    if(!a.ids.includes(id))continue
    // Laat inktvis onder weekdieren vallen. Een aparte vis in hetzelfde
    // gerecht blijft wel een reden om het te filteren.
    const source=id==='vis'?text.replaceAll('inktvis',''):text
    const match=pattern.exec(source)
    if(match){
      const start=source.lastIndexOf(' ',match.index)+1
      const end=source.indexOf(' ',match.index+match[0].length)
      hits.push({name,term:source.slice(start,end<0?undefined:end).trim()})
    }
  }
  for(const name of a.extra){
    const term=zoekEigenTekst(text,name)
    if(term)hits.push({name,term})
  }
  return hits
}
function blocked(x){return allergyMatches(x).length>0}
const hitText=hits=>hits.map(({name,term})=>plainSearch(name)===term?name:name+' ('+term+')').join(', ')
function allergySummary(){
  const names=allergyNames(data.allergies)
  return names.length?esc(names.join(' · ')):'Geen filters ingesteld'
}
const allergyCaution='De tekstcontrole kan allergenen missen. Controleer altijd de ingrediënten, het etiket, mogelijke sporen en kruisbesmetting.'
function allergyNotice(showButton=false,count=0){
  return `<div class="notice allergyNotice"><div class="row"><div><b>${allergySummary()}</b>
    ${count?`<div>${count} ${count===1?'recept verborgen':'recepten verborgen'}</div>`:''}</div>
    ${showButton?`<button onclick="editAllergies()">${icon('settings')} Allergieën</button>`:''}</div>
    <p>${allergyCaution}</p></div>`
}
function editAllergies(){
  const a=data.allergies
  modal('Allergieën',`<form id="allergyForm">
    <div class="allergyFields">
    <p>Kies wat je wilt vermijden. Dagritme verbergt recepten die mogelijk deze ingrediënten bevatten en markeert bestaande boodschappen.</p>
    <label>Eigen ingrediënten<textarea name="extra" rows="2" placeholder="Bijvoorbeeld kiwi, koriander, kokos">${esc(a.extra.join(', '))}</textarea></label>
    <small>Scheid ingrediënten met een komma of een nieuwe regel. Voeg ook andere schrijfwijzen toe.</small>
    <div class="allergyGrid">${allergenen.map(([id,name,hint])=>`<label class="check">
      <input type="checkbox" name="avoid" value="${id}" ${a.ids.includes(id)?'checked':''}>
      <div><b>${name}</b><small>${hint}</small></div></label>`).join('')}</div>
    <p class="notice">${allergyCaution}</p></div>
    <div class="allergyActions"><div id="allergyPreview" aria-live="polite"></div>
    <div class="row"><button id="clearAllergies" type="button" class="plain">Alles uitzetten</button>
    <button class="primary">Opslaan</button></div></div></form>`)
  const form=$('#allergyForm')
  function selection(){
    const extra=form.elements.extra.value.split(/[,;\n]/).map(s=>s.trim()).filter(Boolean)
    return combineAllergies(allergieKeuze(),{ids:new FormData(form).getAll('avoid'),extra})
  }
  function preview(){
    const chosen=selection()
    const matches=data.recipes.map(r=>allergyMatches(r,chosen).length>0)
    const hidden=matches.filter(Boolean).length
    const meals=Object.values(data.plan).filter(r=>matches[r.id]).length
    const shopping=data.shop.filter(x=>!x.done&&allergyMatches(x,chosen).length).length
    $('#allergyPreview').textContent=`${data.recipes.length-hidden} van ${matches.length} recepten zichtbaar`+
      (meals?` · ${meals} gepland met een waarschuwing`:'')+(shopping?` · ${shopping} op je lijst controleren`:'')
  }
  form.oninput=preview
  $('#clearAllergies').onclick=()=>{
    for(const input of form.querySelectorAll('input'))input.checked=false
    form.elements.extra.value=''
    preview()
  }
  form.onsubmit=e=>{
    e.preventDefault()
    const chosen=selection()
    if(!validAllergies(chosen))return alert('Vul per ingrediënt minstens één letter of cijfer in.')
    data.allergies=chosen
    save('Allergieën opgeslagen')
  }
  preview()
}
