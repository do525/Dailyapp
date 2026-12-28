'use strict'
const dagboek=(()=>{
  const vragen=['Wat wil je onthouden?','Waar moest je om lachen?','Wat gaf je vandaag energie?','Met wie had je een fijn gesprek?','Wat heb je vandaag geleerd?','Wat wil je morgen anders doen?','Welk klein moment maakte je dag beter?','Waar ben je trots op?','Wat hield je vandaag bezig?','Wat wil je vaker doen?']
  const vraagNr=d=>Math.abs(Math.floor(Date.parse(d)/86400000))%vragen.length
  const heeft=d=>!!(logDay(d).notes?.trim()||logDay(d).concept)
  const open=d=>go(page===5?5:4,page===5?5:3,d)
  const datum=d=>fmt(d,true)+' '+d.slice(0,4)
  const dagen=()=>Object.keys(data.journal).filter(heeft).sort().reverse()
  const knop=(...a)=>coach.knop(...a)
  function pagina(d){
    const j=logDay(d),geschreven=j.notes?.trim()
    return (page===5?coach.datumBalk():'')+`<div class="schrift">
    <div class="stack"><article class="panel blad">
      <div class="row"><small>${datum(d)}</small>
        ${geschreven?`<button class="bewaar plain" aria-pressed="${!!j.favoriet}" onclick="dagboek.markeer('${d}')">${icon('heart')}<span>Favoriet</span></button>`:''}</div>
      ${geschreven?`<h2 dir="auto">${j.kop?persoonlijk(j.kop):'Mijn dag'}</h2><p class="pre leesTekst" dir="auto">${persoonlijk(j.notes)}</p>`:
        `<h2>${vragen[vraagNr(d)]}</h2><div class="schrijfVoorbeeld" aria-hidden="true"></div>`}
      <div class="buttons">${knop(j.concept?'Verder schrijven':geschreven?'Bewerken':'Schrijven',"dagboek.schrijven('"+d+"')",'primary')}
      ${j.concept?knop('Concept verwijderen',"dagboek.wis('"+d+"',true)",'plain'):geschreven?knop('Verwijderen',"dagboek.wis('"+d+"')",'plain'):''}</div>
      ${!account.gast?'':'<small>Als gast bewaar je alleen tekst tijdens deze sessie.</small>'}
    </article>
    <div class="panel"><div class="row"><h2>Hoe gaat het?</h2>${knop('Invullen',"journalForm('"+d+"')")}</div>
      ${waterRow(j,d)}<div class="line">Stemming<b>${esc(j.mood||'–')}</b></div><div class="line">Slaap<b>${j.sleep!=null?esc(j.sleep)+' uur':'–'}</b></div>
      ${knop('Kalender',"go(4,1,'"+d+"')",'plain')}</div></div>
    <aside class="panel"><div class="row"><h2>Teruglezen</h2><small>${dagen().length}</small></div>
      <label class="leesZoek">Zoek in je dagboek<input id="leesZoek" type="search" autocomplete="off" oninput="dagboek.filter()"></label>
      <label class="check"><input id="leesSter" type="checkbox" onchange="dagboek.filter()">Alleen favorieten</label>
      <div id="leesLijst">${lijst('',false)}</div></aside></div>`
  }
  function lijst(term,ster,max=20){
    const alle=dagen().filter(d=>{
      const j=logDay(d)
      return (!ster||j.favoriet)&&(!term||plainSearch([datum(d),d,j.kop,j.notes,j.mood,j.concept?.kop,j.concept?.notes].join(' ')).includes(term))
    })
    if(!alle.length)return `<p>${term||ster?'Niets gevonden.':'Hier vind je straks je verhalen terug.'}</p>`
    return alle.slice(0,max).map(d=>{
      const j=logDay(d),x=j.concept||j
      return `<button type="button" class="line leesDag" onclick="dagboek.open('${d}')"><span><small>${datum(d)}${j.concept?' · <span>Concept</span>':''}</small>
        <b dir="auto">${persoonlijk((x.kop||x.notes||'').trim().slice(0,90))}</b></span>${icon(j.favoriet?'heart':'next')}</button>`
    }).join('')+(alle.length>max?knop('Meer tonen','dagboek.filter('+(max+20)+')','plain'):'')
  }
  function filter(max){$('#leesLijst').innerHTML=lijst(plainSearch($('#leesZoek').value),$('#leesSter').checked,max)}
  function markeer(d){
    const j=logDay(d);j.favoriet=!j.favoriet;save()
  }
  function wis(d,concept=false){
    if(!confirm(concept?'Dit concept verwijderen?':'Deze dagboektekst en titel verwijderen?'))return
    const j=logDay(d)
    if(concept)delete j.concept
    else{delete j.notes;delete j.kop;delete j.favoriet}
    save()
  }
  function schrijven(d=today()){
    const j=logDay(d),x=j.concept||j
    let nr=vraagNr(d),timer,klaar=false,gewijzigd=false
    form('Dagboek · '+datum(d),`<div class="schrijfVraag"><span id="schrijfTip">${vragen[nr]}</span>${knop('Andere vraag','','plain nieuweVraag')}</div>`+
      field('Titel (optioneel)','kop',x.kop,'text','maxlength="120" dir="auto" autocomplete="off"')+
      textarea('Mijn verhaal','notes',x.notes,'class="schrijfruimte" dir="auto" required rows="10"')+
      '<small id="tekstStand" aria-live="polite"></small>',y=>{
        if(!y.notes.trim())return
        klaar=true;clearTimeout(timer)
        data.journal[d]={...logDay(d),kop:y.kop.trim(),notes:y.notes}
        delete data.journal[d].concept
        save()
      })
    const f=$('#form'),txt=f.elements.notes
    function concept(){
      if(klaar||!gewijzigd)return
      gewijzigd=false
      const entry={...logDay(d)},kop=f.elements.kop.value,notes=txt.value
      if((!kop.trim()&&!notes.trim())||(kop===(entry.kop||'')&&notes===(entry.notes||'')))delete entry.concept
      else entry.concept={kop,notes}
      data.journal[d]=entry
      persist()
    }
    const tel=()=>{
      $('#tekstStand').textContent=String(txt.value.match(/\S+/gu)?.length||0)+' '+taal.tekst('woorden')
      txt.setCustomValidity(txt.value.trim()?'':taal.tekst('Schrijf eerst iets op.'))
    }
    tel()
    f.oninput=()=>{gewijzigd=true;tel();clearTimeout(timer);timer=setTimeout(concept,600)}
    f.querySelector('.nieuweVraag').onclick=()=>{$('#schrijfTip').textContent=vragen[++nr%vragen.length]}
    box.addEventListener('close',()=>{clearTimeout(timer);if(!klaar){concept();render()}},{once:true})
    txt.focus()
  }
  return {pagina,heeft,open,filter,markeer,wis,schrijven}
})()
