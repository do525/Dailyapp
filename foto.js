'use strict'
// De catalogus gebruikt kleine voorbeeldbladen. Alleen de geopende foto
// krijgt een eigen 4K-bestand. De oorspronkelijke volgorde blijft leidend.
const foto=(()=>{
  const vergroot='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg>'
  const labels={
    nl:['Foto vergroten','Inzoomen','Uitzoomen','Downloaden','Sluiten','Opgeschaald','Foto niet beschikbaar','Foto laden…'],
    en:['Enlarge photo','Zoom in','Zoom out','Download','Close','Upscaled','Photo unavailable','Loading photo…'],
    de:['Foto vergrößern','Vergrößern','Verkleinern','Herunterladen','Schließen','Hochskaliert','Foto nicht verfügbar','Foto wird geladen…'],
    fr:['Agrandir la photo','Zoom avant','Zoom arrière','Télécharger','Fermer','Agrandie','Photo indisponible','Chargement de la photo…'],
    es:['Ampliar foto','Acercar','Alejar','Descargar','Cerrar','Ampliada','Foto no disponible','Cargando foto…']
  }
  const taalTekst=()=>labels[taal.code]
  const pad=(soort,n)=>'foto-4k/'+soort+'-'+n+'.webp'
  function knop(naam,voorbeeld,bron){
    const t=taalTekst(),titel=taal.tekst(naam)
    return `<button type="button" class="fotoDetail" data-titel="${esc(titel)}" aria-label="${esc(t[0]+' · '+titel)}" aria-haspopup="dialog" onclick="foto.open(this)">
      ${voorbeeld}${bron?`<img class="fotoBron" alt="" decoding="async" src="${bron}" onload="this.classList.add('geladen')" onerror="this.remove()">`:''}
      <span class="fotoBadge" translate="no">4K ${vergroot}</span>
    </button>`
  }
  function recept(x){
    const n=recipeIds.get(x.name),voorbeeld=foodPic(x)
    if(x.photo)return knop(x.name,voorbeeld)
    return n==null?voorbeeld:knop(x.name,voorbeeld,pad('recept',n))
  }
  function nummer(i){
    if(i>=eigenStart)return 228+soortenToestel.indexOf(moves[i].material)
    // Blad 19 heeft twee verbeterde varianten.
    return i===74?238:i===109?239:i
  }
  const oefening=i=>knop(moves[i].name,pose(i),pad('sport',nummer(i)))
  const sport=i=>knop(sportsList[i],sportFoto(204+i,sportsList[i]),pad('sport',204+i))
  function locatie(i){
    const titel=taal.tekst(i?'Sportschool':'Thuis')
    return `<button type="button" class="fotoBadge locatieZoom" translate="no" data-titel="${esc(titel)}" data-bron="sport-${i?'gym':'thuis'}-4k.webp" aria-label="${esc(taalTekst()[0]+' · '+titel)}" aria-haspopup="dialog" onclick="foto.open(this)">4K ${vergroot}</button>`
  }
  // Privéfoto's blijven uitsluitend in het lokale account. Schaal oudere
  // kleine foto's alleen voor de geopende weergave en eventuele download.
  function teken(bron,maat){
    const ratio=maat/Math.max(bron.width,bron.height),canvas=document.createElement('canvas')
    canvas.width=Math.max(1,Math.round(bron.width*ratio))
    canvas.height=Math.max(1,Math.round(bron.height*ratio))
    const ctx=canvas.getContext('2d')
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'
    ctx.drawImage(bron,0,0,canvas.width,canvas.height)
    return canvas
  }
  function upload(bitmap){
    const canvas=teken(bitmap,Math.min(3840,Math.max(bitmap.width,bitmap.height)))
    const jpeg=canvas.toDataURL('image/jpeg',.9)
    canvas.width=canvas.height=1
    if(!jpeg.startsWith('data:image/jpeg;base64,'))throw Error()
    return jpeg
  }
  async function open(button){
    const eigen=button.querySelector('img.uploaded')
    const src=button.dataset.bron||eigen?.src||button.querySelector('img.fotoBron')?.src
    const t=taalTekst(),titel=button.dataset.titel
    if(!src){notify(t[6]);return}
    const dlg=document.createElement('dialog')
    dlg.className='fotoVenster'
    dlg.setAttribute('translate','no')
    dlg.setAttribute('aria-label',titel)
    dlg.innerHTML=`<div class="fotoBalk">
        <div><h2>${esc(titel)}</h2><small role="status">${t[7]}</small></div>
        <button type="button" data-zoom hidden aria-label="${t[1]}" title="${t[1]}">+</button>
        <a hidden aria-label="${t[3]}" title="${t[3]}"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg></a>
        <button type="button" data-sluit autofocus aria-label="${t[4]}" title="${t[4]}">×</button>
      </div><div class="fotoVlak" tabindex="0"></div>`
    const vlak=dlg.querySelector('.fotoVlak'),status=dlg.querySelector('small'),link=dlg.querySelector('a'),zoom=dlg.querySelector('[data-zoom]')
    let objectURL
    dlg.querySelector('[data-sluit]').onclick=()=>dlg.close()
    dlg.onclose=()=>{
      if(objectURL)URL.revokeObjectURL(objectURL)
      dlg.remove()
    }
    document.body.append(dlg)
    dlg.showModal()
    try{
      const beeld=new Image()
      beeld.alt=titel;beeld.src=src;beeld.draggable=false
      await beeld.decode()
      if(!dlg.open)return
      const groot=Math.max(beeld.naturalWidth,beeld.naturalHeight)
      if(eigen&&groot<3840){
        const canvas=teken(beeld,3840)
        const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.92))
        canvas.width=canvas.height=1
        if(!dlg.open)return
        if(!blob)throw Error()
        objectURL=URL.createObjectURL(blob)
        beeld.src=objectURL
        await beeld.decode()
        if(!dlg.open)return
      }
      const geschaald=!button.dataset.bron&&(!eigen||groot<3840)
      status.textContent=beeld.naturalWidth+' × '+beeld.naturalHeight+(geschaald?' · '+t[5]:'')
      link.href=beeld.src
      link.download=eigen?'Dagritme-4K.jpg':src.split('/').pop().replace(/(-4k)?\.webp$/,'-4k.webp')
      // Lokale file:-URL's negeren in sommige browsers het downloadattribuut.
      // Houd de lopende training of gastsessie dan open in het huidige tabblad.
      if(link.protocol==='file:'){
        link.removeAttribute('download')
        link.target='_blank';link.rel='noopener'
        link.title={nl:'Foto in nieuw tabblad openen',en:'Open photo in new tab',de:'Foto in neuem Tab öffnen',fr:'Ouvrir la photo dans un nouvel onglet',es:'Abrir foto en otra pestaña'}[taal.code]
        link.setAttribute('aria-label',link.title)
        link.innerHTML=icon('open')
      }
      link.hidden=zoom.hidden=false
      vlak.append(beeld)
      function vergrootBeeld(x=.5,y=.5){
        const groot=vlak.classList.toggle('ingezoomd')
        zoom.textContent=groot?'−':'+'
        zoom.ariaLabel=zoom.title=t[groot?2:1]
        if(groot){
          vlak.scrollLeft=beeld.offsetWidth*x-vlak.clientWidth/2
          vlak.scrollTop=beeld.offsetHeight*y-vlak.clientHeight/2
        }
      }
      zoom.onclick=()=>vergrootBeeld()
      beeld.onclick=e=>vergrootBeeld(e.offsetX/beeld.offsetWidth,e.offsetY/beeld.offsetHeight)
    }catch{if(dlg.open)status.textContent=t[6]}
  }
  return {recept,oefening,sport,nummer,locatie,upload,open}
})()
