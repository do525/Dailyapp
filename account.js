'use strict'
const account=(()=>{
  let user=null,queue=Promise.resolve(),pending=0,dirty=false,leaving=false,guestChanges=false
  const fout=opslag.fout
  const explain=(e,fallback)=>e instanceof opslag.Melding?e.message:fallback
  function legacy(){
    try{return localStorage.getItem(key)}
    catch{return undefined}
  }
  function show(mode='login'){
    const create=mode==='create',recover=mode==='recover',fromGuest=!!data
    const old=create&&!fromGuest&&legacy()!=null
    const title=create?'Account maken':recover?'Back-up openen':'Inloggen'
    const content=`<form id="accountForm" method="post">
      <fieldset>
      ${recover?'<p>Maak in deze browser een account met de gegevens en het wachtwoord van je versleutelde back-up. Kies een vrije gebruikersnaam.</p><label>Back-upbestand<input required type="file" id="accountFile" accept=".json"></label>':''}
      ${old?'<div class="notice"><b>Er staan al gegevens in deze browser.</b><label class="check"><input type="checkbox" id="migrate">Zet mijn gegevens over naar dit account.</label>Na controle wordt de oude, onbeveiligde kopie verwijderd. Laat dit vakje leeg om met een leeg account te beginnen.</div>':''}
      ${fromGuest?'<p>Je neemt de gegevens uit deze gastsessie mee naar een nieuw lokaal account.</p>':''}
      ${field('Gebruikersnaam','username','','text','autocomplete="username" maxlength="60" required')}
      ${field(recover?'Wachtwoord van de back-up':'Wachtwoord','password','','password','required autocomplete="'+(create?'new-password':'current-password')+'"'+(create?' minlength="12" placeholder="Minimaal 12 tekens"':''))}
      ${create?field('Herhaal je wachtwoord','repeat','','password','autocomplete="new-password" required')+'<small>Bewaar je wachtwoord goed. Zonder dit wachtwoord kun je je gegevens en back-ups niet meer openen.</small>':''}
      <p class="danger" id="accountError" role="alert"></p>
      <button class="primary" type="submit">${title} ${icon('arrow')}</button>
      </fieldset>
    </form>`
    if(fromGuest)modal(title,content)
    else{
      $('main').innerHTML=`<div class="entry">
        <section class="intro">
          <div class="overline">Jouw Dagritme</div>
          <h1>Alles voor je dag<br>op één plek.</h1>
          <div class="dock">${dockItems(false)}</div>
        </section>
        <section class="panel access">
          <h2>${create?'Maak je account':recover?'Terugzetten uit back-up':'Welkom terug'}</h2>
          <p>Je gegevens blijven versleuteld in deze browser op dit apparaat.</p>
          ${mode==='login'&&legacy()!=null?'<button class="notice" id="oldData">Eerder zonder account gewerkt? Maak een account en neem je gegevens mee.</button>':''}
          ${content}
          <div class="accessLinks">
            ${mode!=='login'?'<button class="plain" data-mode="login">Inloggen</button>':''}
            ${!create?'<button class="plain" data-mode="create">Account maken</button>':''}
            ${!recover?'<button class="plain" data-mode="recover">Back-up openen</button>':''}
          </div>
          <div class="guestLink"><button id="guest">Doorgaan als gast</button><small>Je wijzigingen zijn dan tijdelijk.</small></div>
        </section></div>`
      document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>show(b.dataset.mode))
      if($('#oldData'))$('#oldData').onclick=()=>show('create')
      $('#guest').onclick=()=>enter(null)
    }
    const form=$('#accountForm'),error=$('#accountError')
    form.onsubmit=async e=>{
      e.preventDefault()
      const fields=form.elements,name=fields.username.value.trim(),password=fields.password.value
      if(fields[0].disabled)return
      if(!name){error.textContent='Vul een gebruikersnaam in.';return}
      if(create&&fields.repeat.value!==password){error.textContent='De wachtwoorden komen niet overeen.';return}
      if(!crypto.subtle||!window.isSecureContext){error.textContent='Open de app via HTTPS of als lokaal bestand om je gegevens te beveiligen.';return}
      const takeOld=$('#migrate')?.checked
      fields[0].disabled=true
      if(fromGuest)box.querySelector('.modalHead button').disabled=true
      else document.querySelectorAll('main button').forEach(b=>b.disabled=true)
      error.textContent=''
      let result,warning
      try{
        if(create||recover){
          let value=fromGuest?structuredClone(data):normalize(),source
          if(takeOld){
            source=legacy()
            try{value=opslag.parse(JSON.parse(source))}
            catch{fout('De oude gegevens zijn niet leesbaar. Er is niets verwijderd. Probeer je eerdere back-up via Instellingen.')}
          }
          if(recover){
            let record
            try{record=JSON.parse(await $('#accountFile').files[0].text())}
            catch{fout('Kies een geldige versleutelde Dagritme-back-up.')}
            value=(await opslag.load(record,password,true)).value
          }
          result=await opslag.create(name,password,value)
          if(takeOld){
            try{
              if(legacy()!==source)throw Error()
              localStorage.removeItem(key)
            }catch{warning='Account gemaakt. De oude gegevens zijn intussen gewijzigd of niet toegankelijk. De oude kopie is blijven staan.'}
          }
        }else result=await opslag.login(name,password)
      }catch(err){
        error.textContent=explain(err,'Opslaan of lezen is niet gelukt. Controleer of deze browser opslag toestaat en voldoende ruimte heeft.')
        return
      }finally{
        fields[0].disabled=false
        if(fromGuest)box.querySelector('.modalHead button').disabled=false
        else document.querySelectorAll('main button').forEach(b=>b.disabled=false)
      }
      form.reset()
      enter(result)
      if(warning)alert(warning)
      else if(takeOld||recover)notify('Je gegevens zijn overgezet.')
    }
  }
  function enter(result){
    const first=!data
    user=result
    data=user?user.value:normalize()
    laadEigenOefeningen()
    herstelTraining()
    if(user)delete user.value
    guestChanges=false
    closeBox()
    $('#body').replaceChildren()
    $('.brand').disabled=false
    $('nav').hidden=false
    $('#backup').hidden=false
    if(first)init()
    else render()
    status()
    if(user)navigator.storage?.persist?.().catch(()=>{})
  }
  function status(){
    const text=!user?'Gast · tijdelijk':pending?'Opslaan…':dirty?'Niet opgeslagen':'Opgeslagen'
    const initial=Array.from(user?.name?.trim()||'G')[0].toLocaleUpperCase('nl-NL')
    $('#backup').innerHTML=icon('settings')+'<span>Instellingen<small id="saveState" role="status">'+text+'</small></span><b class="profile" aria-hidden="true">'+esc(initial)+'</b>'
    $('#backup').classList.toggle('danger',dirty)
    $('#backup').title='Instellingen en back-up · '+text
  }
  function persist(){
    if(!user){if(data)guestChanges=true;return Promise.resolve(false)}
    if(leaving)return Promise.resolve(false)
    const snapshot=JSON.stringify(data)
    pending++
    status()
    queue=queue.then(async()=>{
      try{
        await opslag.save(user,snapshot)
        dirty=false
        return true
      }catch(e){
        const first=!dirty
        dirty=true
        if(first)alert(explain(e,'Opslaan is mislukt. Maak via Instellingen meteen een back-up voordat je afsluit.'))
        return false
      }finally{pending--;status()}
    })
    return queue
  }
  async function logout(){
    if(leaving)return
    leaving=true
    document.body.inert=true
    await queue
    if((dirty||guestChanges)&&!confirm('Je verliest de wijzigingen die niet zijn opgeslagen. Toch afsluiten?')){
      leaving=false
      document.body.inert=false
      return
    }
    user=null;data=null;guestChanges=dirty=false
    document.body.replaceChildren()
    location.reload()
  }
  function panel(){
    if(!user)return `<h3>Gast · tijdelijke sessie</h3>
      <p>Maak een account om wat je nu hebt ingevuld te bewaren. Als je afsluit, vervallen je wijzigingen.</p>
      <div class="buttons section"><button class="primary" onclick="account.show('create')">Account maken</button><button onclick="account.logout()">Terug naar inloggen</button></div>`
    return `<div class="row"><div><small>Lokaal account</small><h3>${persoonlijk(user.name)}</h3></div><button onclick="account.logout()">Uitloggen</button></div>
      <p class="notice">Je gegevens staan alleen in deze browser. Download regelmatig een versleutelde back-up, zeker voordat je browsergegevens wist of van apparaat wisselt. Bewaar ook je wachtwoord.</p>
      <div class="buttons"><button class="primary" onclick="account.download()">Back-up downloaden</button></div>
      <label>Back-up terugzetten<input type="file" accept=".json" id="restore"></label>
      <small>Hier kun je ook een oude Dagritme-back-up zonder wachtwoord terugzetten.</small>`
  }
  async function download(){
    if(!user)return
    try{
      const record=await opslag.encrypt(user,JSON.stringify(data))
      const a=document.createElement('a')
      a.href=URL.createObjectURL(new Blob([JSON.stringify(record)],{type:'application/json'}))
      a.download='Dagritme-beveiligd-'+today()+'.json'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),5000)
    }catch{alert('De back-up kon niet worden gemaakt. Houd de app open en probeer opnieuw.')}
  }
  async function restore(e){
    const input=e.target,file=input.files[0]
    if(!file||!user)return
    input.value=''
    try{
      const raw=JSON.parse(await file.text())
      if(!box.open||!input.isConnected)return
      if(raw?.format===opslag.format){
        modal('Back-up terugzetten',`<form id="unlockFile">${field('Wachtwoord van de back-up','password','','password','required autocomplete="off"')}<button class="primary">Back-up controleren</button></form>`)
        $('#unlockFile').onsubmit=async event=>{
          event.preventDefault()
          const form=event.target
          try{
            const value=(await opslag.load(raw,form.elements.password.value,true)).value
            if(box.open&&form.isConnected)replace(value)
          }catch(err){alert(explain(err,'De back-up is ongeldig.'))}
        }
      }else replace(opslag.parse(raw))
    }catch(err){alert(explain(err,'Ongeldige back-up. Controleer het bestand.'))}
  }
  function replace(value){
    value.allergies=combineAllergies(data.allergies,value.allergies)
    if(!confirm('De back-up vervangt je gegevens. Je huidige allergiefilters blijven actief en die van de back-up worden toegevoegd. Doorgaan?'))return
    data=value;session=null
    laadEigenOefeningen()
    herstelTraining()
    persist().then(ok=>{if(ok)notify('Je back-up is teruggezet.')})
    go(0)
  }
  function start(){
    addEventListener('beforeunload',event=>{
      if(pending||dirty||guestChanges){event.preventDefault();event.returnValue=true}
    })
    addEventListener('pageshow',event=>{if(event.persisted&&user)location.reload()})
    box.addEventListener('cancel',e=>{if($('#accountForm fieldset:disabled'))e.preventDefault()})
    show()
  }
  return {start,show,persist,panel,logout,download,restore,get gast(){return !user}}
})()
