'use strict'
// De vertalingen staan lokaal. Bewaar formulierwaarden, filters, recepten,
// trainingsgegevens en back-ups in hun oorspronkelijke vorm.
const taal=(()=>{
  const talen={nl:'Nederlands',en:'English',de:'Deutsch',fr:'Français',es:'Español'}
  const locales={nl:'nl-NL',en:'en-GB',de:'de-DE',fr:'fr-FR',es:'es-ES'}
  const voorkeur='dagritme.taal',bronnen=new WeakMap()
  let code='nl',index=-1
  const woord=s=>Object.hasOwn(vertalingen,s)?vertalingen[s][index]:undefined
  function deel(s){
    if(!s||!/\p{L}/u.test(s))return s
    const exact=woord(s)
    if(exact)return exact
    // Samengestelde regels, bijvoorbeeld "3 oefeningen · Gewichten".
    if(s.includes(' · ')||s.includes('\n'))return s.split(/( · |\n)/).map(tekst).join('')
    const rij=s.match(/^(.+?) \((\d+)\)$/)
    if(rij)return deel(rij[1])+' ('+rij[2]+')'
    const aantal=s.match(/^((?:[±+−–~]\s*)?[\d.,:/%–×\s]+)([^\d].*)$/)
    if(aantal&&aantal[1].trim())return aantal[1]+deel(aantal[2])
    if(s.endsWith(' bijhouden'))return woord('Sport bijhouden')+' · '+deel(s.slice(0,-10))
    for(const prefix of ['Illustratie van','Favoriet','Overzicht van','Verder met','Stap','Training','Uitslag','Van','Nu','Nog','Controleer','Ingepland op','Gepland op','Kies een recept','Kcal per']){
      if(s.startsWith(prefix+' '))return (woord(prefix)||prefix)+' '+deel(s.slice(prefix.length+1))
    }
    const parts=s.split(/(\b\d+(?:[.,]\d+)?\b| → | – | · | • |\s+\+\s+|:\s+|, )/)
    if(parts.length>1)return parts.map(x=>x.replace(/\S(?:.*\S)?/u,v=>woord(v)||v)).join('')
    return s.replace(/^([^\p{L}]*)(.*?)([!:.…✓\s]*)$/u,(_,a,b,c)=>a+(woord(b)||b)+c)
  }
  function tekst(s){
    if(index<0||typeof s!=='string'||!s.trim())return s
    return s.replace(/\S(?:[\s\S]*\S)?/u,v=>deel(v))
  }
  function zoek(waarden){
    const velden=waarden.filter(Boolean)
    return plainSearch(velden.join(' ')+(index<0?'':' '+velden.map(tekst).join(' ')))
  }
  function origineel(naam,regels){
    if(index<0)return ''
    return "<details class=\"originalText\"><summary>Automatische vertaling · Nederlands origineel</summary><div translate=\"no\" lang=\"nl\" class=\"pre\"><strong>"+esc(naam)+'</strong>'+esc(regels.filter(Boolean).join('\n\n'))+'</div></details>'
  }
  function kiezer(){
    return `<label class="languagePicker"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>Taal</span>
      <select aria-label="Taal" class="language" onchange="taal.kies(this.value)">${Object.entries(talen).map(([id,naam])=>`<option translate="no" lang="${id}" value="${id}" ${code===id?'selected':''}>${naam}</option>`).join('')}</select></label>`
  }
  const attrs=['title','aria-label','placeholder','alt']
  const skip='[translate="no"],textarea,script,style,svg,[contenteditable]'
  function pasAan(node,attr=''){
    const value=attr?node.getAttribute(attr):node.nodeValue
    if(!value||!value.trim())return
    const oud=bronnen.get(node)?.[attr],bron=oud?.uitkomst===value?oud.bron:value
    const uitkomst=bron==='Start'&&node.parentElement?.matches('button.primary')&&index>=0?woord('Starten'):tekst(bron)
    if(value===uitkomst)return
    if(!bronnen.has(node))bronnen.set(node,{})
    bronnen.get(node)[attr]={bron,uitkomst}
    if(attr)node.setAttribute(attr,uitkomst)
    else{
      const opt=node.parentElement
      if(opt?.tagName==='OPTION'&&!opt.hasAttribute('value'))opt.value=opt.text
      node.nodeValue=uitkomst
    }
  }
  function vertaal(root){
    if(root.nodeType===3){
      if(!root.parentElement?.closest(skip))pasAan(root)
      return
    }
    if(root.nodeType!==1||root.closest(skip))return
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
      acceptNode:n=>n.nodeType===1&&n.matches(skip)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT
    })
    for(let n=root;n;n=walker.nextNode()){
      if(n.nodeType===3)pasAan(n)
      else for(const a of attrs)if(n.hasAttribute(a))pasAan(n,a)
    }
  }
  let observer
  function kies(k,onthoud=true){
    if(!Object.hasOwn(talen,k))k='nl'
    code=k;index=Object.keys(talen).indexOf(k)-1
    document.documentElement.lang=k
    if(onthoud)try{localStorage.setItem(voorkeur,k)}catch{}
    document.querySelectorAll('select.language').forEach(el=>el.value=k)
    if(data&&onthoud)render()
    vertaal(document.body)
    observer?.takeRecords()
  }
  if(typeof window!=='undefined'&&typeof MutationObserver!=='undefined'){
    let k
    try{k=localStorage.getItem(voorkeur)}catch{}
    $('#entryLanguage').innerHTML=kiezer()
    kies(k,false)
    observer=new MutationObserver(changes=>{
      if(index<0)return
      for(const change of changes){
        if(!change.target.isConnected)continue
        if(change.type==='attributes'){
          if(!change.target.closest(skip))pasAan(change.target,change.attributeName)
        }else if(change.type==='characterData')vertaal(change.target)
        else for(const n of change.addedNodes)if(n.isConnected)vertaal(n)
      }
      observer.takeRecords()
    })
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs})
    for(const name of ['alert','confirm','prompt']){
      const original=window[name].bind(window)
      window[name]=(msg,...rest)=>original(tekst(msg),...rest)
    }
  }
  return {tekst,kies,kiezer,zoek,origineel,get locale(){return locales[code]},get code(){return code}}
})()
