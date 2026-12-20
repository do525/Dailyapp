'use strict'
// Eén versleuteld document per lokaal account. De sleutel blijft alleen in het geheugen.
const opslag=(()=>{
  const format='dagritme-account-v1', store='accounts'
  const encoder=new TextEncoder()
  const encode=bytes=>{
    let s=''
    for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384))
    return btoa(s)
  }
  const decode=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
  const random=n=>crypto.getRandomValues(new Uint8Array(n))
  const id=name=>name.trim().normalize('NFC').toLowerCase()
  class Melding extends Error {}
  const fout=msg=>{throw new Melding(msg)}
  let database
  function open(){
    if(database)return Promise.resolve(database)
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open('dagritme-accounts',1)
      req.onupgradeneeded=()=>req.result.createObjectStore(store)
      req.onerror=()=>reject(req.error)
      req.onblocked=()=>reject(new Melding('Sluit andere tabbladen van Dagritme en probeer het opnieuw.'))
      req.onsuccess=()=>{
        database=req.result
        database.onversionchange=()=>{database.close();database=null}
        resolve(database)
      }
    })
  }
  async function read(name){
    const db=await open()
    return new Promise((resolve,reject)=>{
      const req=db.transaction(store).objectStore(store).get(id(name))
      req.onsuccess=()=>resolve(req.result)
      req.onerror=()=>reject(req.error)
    })
  }
  async function write(name,record,previous){
    const db=await open()
    return new Promise((resolve,reject)=>{
      // Controle en wijziging gebeuren in dezelfde transactie, ook bij meerdere tabbladen.
      const tx=db.transaction(store,'readwrite'),list=tx.objectStore(store)
      const req=list.get(id(name))
      let conflict
      req.onsuccess=()=>{
        if(previous ? req.result?.revision!==previous : req.result!==undefined){
          conflict=new Melding(previous
            ?'Je account is in een ander tabblad gewijzigd. Maak een back-up van dit tabblad en log opnieuw in.'
            :'Deze gebruikersnaam bestaat al in deze browser. Log in of kies een andere naam.')
          tx.abort()
        }else list.put(record,id(name))
      }
      tx.oncomplete=()=>resolve()
      tx.onabort=()=>reject(conflict||tx.error)
    })
  }
  async function unlock(password,salt){
    const raw=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveKey'])
    const secret=await crypto.subtle.deriveKey({name:'PBKDF2',salt:decode(salt),iterations:600000,hash:'SHA-256'},raw,
      {name:'AES-GCM',length:256},false,['encrypt','decrypt'])
    return {salt,secret}
  }
  const params=iv=>({name:'AES-GCM',iv,additionalData:encoder.encode(format)})
  async function encrypt(user,json){
    const iv=random(12)
    const bytes=await crypto.subtle.encrypt(params(iv),user.secret,encoder.encode(json))
    return {format,salt:user.salt,iv:encode(iv),encrypted:encode(new Uint8Array(bytes)),revision:uid()}
  }
  async function decrypt(user,record){
    const bytes=await crypto.subtle.decrypt(params(decode(record.iv)),user.secret,decode(record.encrypted))
    return new TextDecoder().decode(bytes)
  }
  function parse(raw){
    if(!raw?.recipes||!raw.money||!raw.sport||!raw.plan||raw.version&&raw.version!==2)throw Error()
    return verify(normalize(raw))
  }
  async function load(record,password,backup=false){
    try{
      if(record?.format!==format||decode(record.salt).length!==16||decode(record.iv).length!==12||!record.revision)throw Error()
      const credentials=await unlock(password,record.salt)
      return {...credentials,revision:record.revision,value:parse(JSON.parse(await decrypt(credentials,record)))}
    }catch{
      fout(backup?'Controleer het wachtwoord en kies een versleutelde Dagritme-back-up.':
        'Inloggen lukt niet. Controleer je gebruikersnaam, wachtwoord en of je dezelfde browser en hetzelfde webadres gebruikt.')
    }
  }
  async function login(name,password){
    return {...await load(await read(name),password),name}
  }
  async function create(name,password,value){
    const user={name,...await unlock(password,encode(random(16)))}
    const json=JSON.stringify(verify(value))
    const record=await encrypt(user,json)
    await write(name,record)
    const saved=await read(name)
    if(saved.revision!==record.revision||await decrypt(user,saved)!==json)fout('De controle van je account is mislukt. Je oude gegevens zijn behouden.')
    return {...user,revision:record.revision,value}
  }
  async function save(user,json){
    const record=await encrypt(user,json)
    await write(user.name,record,user.revision)
    user.revision=record.revision
  }
  return {create,login,save,encrypt,load,parse,Melding,fout,format}
})()
