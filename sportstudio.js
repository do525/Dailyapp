'use strict'
// Basishoudingen delen alleen de gewrichtspunten. Een variant kan bijvoorbeeld beide grepen verplaatsen.
function fitnessHouding(key){
  function poseVan(i,armen,view={}){
    const coords=(Array.isArray(i)?i:poses[i]).slice()
    if(armen){coords.splice(8,4,...armen.slice(0,4));coords.splice(16,4,...armen.slice(4))}
    return {coords,view:{head:extraHeads[i],...moves[i]?.art,...view}}
  }
  if(typeof key==='number')return poseVan(key)
  const front={front:true}
  const opties={
    hang:[ [160,65,160,103,179,128,175,155,204,52,208,19,141,128,145,155,116,52,112,19],null,front],
    dip:[[160,53,160,96,179,124,170,152,196,81,197,107,141,124,150,152,124,81,123,107],null,front],
    prone:[[200,103,147,98,98,105,73,62,220,127,245,114,106,100,81,54,213,122,238,109],null,{head:[223,96]}],
    curl:[48,null,{wall:false}],kick:[[185,72,148,106,118,123,84,135,205,94,228,72,150,137,149,164,203,85,224,65],null,{head:[199,51]}],
    knee:[[157,60,158,105,201,107,202,149,187,78,217,72,150,137,150,164,182,72,212,67]],
    side:[24,[190,67,228,72,129,83,139,112],front],
    calf:[2,[188,65,173,51,183,61,169,46],{toes:true}],
    lateral:[90,[209,66,210,97,111,66,110,97]],over:[81,[137,32,165,21,121,33,153,16]],
    lat:[91,[198,73,184,43,122,73,136,43]],
    incline:[[124,73,148,116,198,122,201,164,156,56,180,35,187,118,189,160,144,50,166,30],null,{head:[112,53]}],
    ext:[92,[165,90,197,105,158,86,188,98]],seat:[81,[143,95,170,111,139,92,165,105]],
    twist:[93,[196,82,179,61,128,87,159,68]],
    high:[88,[119,96,144,70,114,89,137,63]],down:[81,[163,86,191,104,161,79,189,96]],
    sled:[[85,96,128,126,150,73,197,60,83,128,117,138,143,69,190,52,98,118,124,131],null,{head:[66,82]}],
    hack:[[127,65,157,111,204,118,200,163,159,83,145,57,195,112,189,161,150,75,137,53],null,{head:[116,46]}],
    squat:[45,[149,97,166,63,140,96,156,60]],front:[45,[207,72,176,66,202,65,170,61]],
    bridge:[[89,101,145,113,196,123,196,165,81,132,113,131,187,117,185,162,100,130,133,126],null,{head:[67,91]}],
    hinge:[44,[181,111,174,142,171,108,165,138]],
    tbar:[[171,81,127,114,128,143,101,164,134,85,164,110,118,141,91,161,130,79,154,103],null,{head:[189,63]}],
    fly:[7,[209,81,176,91,111,81,144,91],front],lowfly:[7,[199,97,169,79,121,97,151,79],front],
    punch:[1,[201,78,232,72,135,88,157,103]],row:[95,[121,88,156,90,171,90,149,108]],
    straight:[44,[185,112,176,142,176,109,168,137]],
    kneel:[1,[177,101,201,79,155,103,190,114]],clat:[27,[189,90,202,117,116,68,85,66],front],
    turn:[6,[191,92,178,116,131,93,106,89],front],spread:[27,null,front],
    overtri:[95,[168,38,195,21,160,34,185,16]],rope:[96],
    chop:[20,[185,111,150,120,125,110,143,123],front],
    crunch:[[160,95,119,123,155,160,104,164,192,109,185,81,148,155,97,157,187,104,179,76],null,{head:[179,78]}],
    pull:[44,[174,104,151,128,172,99,145,124]],split:[46,[138,93,156,61,131,88,149,58]],
    bench:[[115,105,173,108,210,117,215,164,119,73,120,39,202,111,201,161,133,75,135,41],null,{head:[91,101]}],
    bent:[28],dead:[[181,95,133,116,182,131,162,164,179,122,175,149,172,127,151,162,169,119,164,146],null,{head:[201,80]}],
    ohp:[29,[193,46,192,17,127,46,128,17],front],
    dbrow:[28,[146,74,164,105,207,96,227,115]],
    clatboth:[27,null,front],alternate:[50,[193,92,196,122,130,94,127,62]],
    bulgarian:[[161,63,156,111,205,118,204,164,163,93,164,125,126,143,87,118,147,95,147,121]],
    carry:[53,[188,94,191,125,132,94,129,125]],dbsquat:[20,[198,104,221,125,122,104,99,125],front],
    knees:[[137,60,136,107,183,109,177,150,138,90,173,83,174,105,164,146,130,86,165,78]],
    roman:[[176,80,139,112,114,137,88,160,199,99,175,87,105,134,79,154,195,94,170,80],null,{head:[193,63]}],
    push:[[202,79,151,107,104,133,61,163,214,106,228,135,100,129,58,158,205,104,217,131],null,{head:[223,67]}],
    inv:[[107,100,155,121,198,141,240,163,108,68,128,42,193,137,236,159,119,70,138,44],null,{head:[85,90]}],
    step:[23],recumbent:[[82,68,104,115,157,97,196,119,81,100,114,123,155,107,174,151,95,92,122,118],null,{head:[73,47]}],
    ski:[44,[161,108,131,126,155,103,126,120]],arm:[81,[162,81,196,95,152,51,181,35]],
    climb:[23,[169,80,196,60,145,18,173,14]],climbrope:[95,[180,78,205,59,162,32,205,26]],
    pushsled:[[176,78,139,115,157,147,132,165,207,81,239,77,105,136,66,161,208,73,237,70],null,{head:[193,59]}],
    drag:[[117,67,144,109,186,128,182,164,153,83,187,86,155,136,139,164,149,77,182,80],null,{head:[108,45]}],
    lean:[[111,65,138,108,159,136,181,164,107,97,142,86,151,134,174,161,99,90,136,79],null,{head:[101,43]}],
    supported:[0],waves:[45,[202,92,233,83,195,98,223,119]]
  }
  return poseVan(...opties[key])
}

function nieuwToestel(id,line,dot){
  const {art:{beeld:b},material}=moves[id]
  const [x,y,h,k,a,d,c,v,e,f,g,j,,,,,,,r,s]=poses[id]
  const staal=(...p)=>line('#526783',7,...p)+line('#a1b6ca',2,...p)
  const pad=(...p)=>line('#202943',13,...p)+line('#455177',8,...p)
  const grip=(...p)=>line('#232741',8,...p)
  const kabel=(...p)=>line('#38405f',2.4,...p)
  const schijf=(u,t,z=17)=>dot(u,t,z,'#17243e')+dot(u,t,z-3,'#415272')+dot(u,t,z-6,'#23304c')+dot(u,t,5,'#ffb949')+dot(u,t,2,'#303953')
  let achter='',voor=''
  function pilaar(u){
    achter+=staal(u-12,166,u-12,26,u+12,26,u+12,166)+kabel(u,26,u,164)+schijf(u,27,9)
    for(let n=0;n<7;n++)achter+=line(n===4?'#ef9741':'#25334d',5,u-9,157-n*7,u+9,157-n*7)
  }
  function bank(u,t,w){
    achter+=staal(u+7,t,u+7,168,u+w-7,168,u+w-7,t)+pad(u,t,u+w,t)
  }
  function zit(rug=true){
    achter+=staal(h,169,h,k+12)+pad(h-18,k+11,h+30,k+11)
    if(rug)achter+=pad(h-18,k+7,x-18,y-5)
  }
  const db=(u,t)=>line('#9aa8ca',5,u-10,t,u+10,t)+[-10,10].map(dx=>grip(u+dx,t-7,u+dx,t+7)+line('#83acf5',2,u+dx,t-3,u+dx,t+3)).join('')
  if([0,1,2,3,4,5,8].includes(soortenToestel.indexOf(material)))achter+=staal(51,169,268,169)
  if(material==='Krachtmachine')pilaar(52)
  if(material==='Kabelstation'){
    const left=b.startsWith('behind'),duo=['double','lowpair','crossed'].includes(b)
    const py={double:54,lowpair:157,crossed:65,behind:74,middle:88,top:25,bottom:157,behindtop:29,anklec:155,behindlow:161}[b]
    const tx=left?50:270
    pilaar(tx)
    achter+=kabel(tx,py,b==='anklec'?c:g,b==='anklec'?v:j)+schijf(tx,py,9)
    voor=b==='anklec'?grip(c,v-4,c+2,v+2):grip(g-3,j+4,g+3,j-4)
    if(duo){
      pilaar(50)
      achter+=staal(50,22,270,22)+kabel(50,py,r,s)+schijf(50,py,9)
      voor+=grip(r-3,s+4,r+3,s-4)
    }
    if(b==='crossed')achter+=kabel(50,py,g,j)+kabel(270,py,r,s)
    if(b==='anklec')achter+=grip(227,60,227,83)+staal(230,70,260,70)
  }
  if(b.startsWith('db')){
    if(b==='dbbench')bank(78,119,108)
    if(b==='dbseat'||b==='dbincline')zit()
    if(b==='dbsplit')bank(42,128,65)
    if(b==='dbrow')bank(201,124,77)
    voor=db(g,j)+(b==='dbrow'?'':db(r,s))
  }
  if(b==='kb')voor=line('#1d2b46',4,g-9,j+13,g-9,j,g+9,j,g+9,j+13)+dot(g,j+15,12,'#273655')+dot(g,j+15,6,'#607aa5')
  if(['bar','barlow','smith','smithlow','smithbench','rackbench','bench','ez','trap'].includes(b)){
    if(!['ez','trap','barlow'].includes(b)){
      for(const u of [74,246]){
        achter+=staal(u,166,u,16)+grip(u-7,113,u+7,113)
        for(let l=23;l<108;l+=13)achter+=dot(u,l,2,'#18273a')
      }
      achter+=staal(74,14,246,14)
    }
    if(b.endsWith('bench'))bank(78,119,108)
    const yy=b==='bar'||b==='smith'?(moves[id].machine==='ohp'?j:y):j
    if(b==='trap')voor=staal(g-49,j,g-24,j+10,g+24,j+10,g+49,j)+schijf(g-49,j)+schijf(g+49,j)
    else if(b==='ez')voor=staal(g-45,j,g-20,j,g-10,j+5,g,j,g+16,j+3,g+44,j)+schijf(g-43,j,13)+schijf(g+43,j,13)
    else if(moves[id].art.front)voor=staal(68,yy,252,yy)+schijf(79,yy,14)+schijf(241,yy,14)
    else{
      const px=b==='bar'||b==='smith'?x:g
      achter+=staal(74,yy,246,yy)
      voor=schijf(px,yy,15)
    }
  }
  if(['press','raise','pullover','lat','butterfly','ext','back','twist','high','low','crunch','leg','armbike'].includes(b))zit(!['high','low','crunch','ext','back'].includes(b))
  switch(b){
    case 'assist':case 'barup':case 'bars':
      achter+=staal(94,167,94,18,226,18,226,167)+grip(104,18,216,18)
      if(b==='assist')achter+=staal(160,168,160,140)+pad(133,138,187,138)
      if(moves[id].machine!=='assist'&&b!=='barup')voor=grip(113,108,132,108)+grip(188,108,207,108)
      break
    case 'curl':bank(90,115,126);voor=staal(a,d,c,v)+schijf(a,d,9)+pad(c-7,v,c+7,v);break
    case 'hip':case 'ankle':case 'kick':
      achter+=staal(227,168,227,52)+grip(227,61,227,80)
      voor=staal(h,k,b==='hip'?a:c,b==='hip'?d:v)+schijf(h,k,9)+(b==='hip'?pad(a,d-6,a,d+5):pad(c,v-6,c,v+5));break
    case 'calf':achter+=staal(99,167,99,33,164,33)+pad(140,36,176,36)+grip(140,168,200,168);break
    case 'raise':case 'lat':case 'butterfly':
      achter+=staal(r,s,87,28,234,28,g,j)
      voor=grip(g-6,j,g+6,j)+grip(r-6,s,r+6,s)
      if(b!=='lat')voor+=pad(e,f-5,e,f+6)+pad(320-e,f-5,320-e,f+6)
      break
    case 'pullover':case 'press':case 'high':case 'low':case 'crunch':
      achter+=staal(239,166,239,35,194,35,g,j)+schijf(194,35,10)
      if(['high','low'].includes(b))achter+=staal(171,168,159,94)+pad(159,75,159,94)
      voor=grip(g,j-6,g,j+6);break
    case 'ext':achter+=staal(e,166,e,f)+pad(e-25,f-8,e,f+8);voor=staal(e,f,g,j)+schijf(e,f,10)+grip(g-4,j,g+4,j);break
    case 'back':achter+=staal(h,146,x-23,y)+pad(x-19,y-4,x-19,y+18);break
    case 'twist':achter+=staal(90,168,90,67,230,67,230,168);voor=grip(136,66,182,66)+pad(120,126,200,126);break
    case 'leg':achter+=staal(224,167,224,121)+pad(214,97,228,140);break
    case 'sled':achter+=staal(86,168,253,17)+pad(54,91,117,139)+staal(188,35,223,85);voor=schijf(222,50,21);break
    case 'pendulum':case 'hack':case 'belt':
      if(b==='belt')voor=grip(h-12,k,h+12,k)+kabel(h,k,h,169)+schijf(86,149)
      else{
        achter+=staal(75,166,75,26,x,61)+pad(x-21,y,h-17,k)+grip(x-9,y-7,x+12,y-7)+schijf(78,40)
        if(b==='hack')achter+=staal(76,15,180,167)
      }
      break
    case 'bridge':bank(44,118,65);voor=staal(h,k,231,141)+schijf(h,k)+schijf(231,141,10);break
    case 'lever':case 'landmine':achter+=staal(74,167,g,j);voor=schijf(g,j,18);break
    case 'tbar':achter+=staal(125,168,174,99)+pad(138,124,184,94)+staal(70,167,g,j);voor=schijf(g,j);break
    case 'tower':achter+=staal(102,168,102,39)+pad(117,51,117,114)+pad(133,100,174,100)+grip(175,76,175,103);break
    case 'roman':achter+=staal(100,166,152,112)+pad(125,142,153,116)+grip(73,154,89,156);break
    case 'benchpush':bank(197,144,74);break
    case 'inv':achter+=staal(76,166,76,43,161,43,161,168)+grip(103,43,145,43);break
    case 'stairs':case 'box':
      achter+='<path d="M159 170V142H235V170Z" fill="#435982"/>'+line('#9caed7',5,158,142,235,142)
      if(b==='stairs')achter+=staal(248,168,248,39,227,39)+grip(203,109,245,109,245,78,213,78)+grip(171,76,248,59)
      break
    case 'recumbent':zit();achter+=schijf(185,136,28)+staal(214,162,229,66)+pad(221,66,238,66);voor=staal(c,v,185,136,174,151);break
    case 'air':case 'spin':
      achter+=staal(109,166,118,103,166,139,220,68,222,168)+grip(100,101,135,101)+schijf(219,133,b==='air'?34:27)+grip(g,j,219,72)
      voor=staal(c,v,168,132,184,112)+grip(c-7,v+5,c+11,v+5);break
    case 'ski':case 'rope':achter+=staal(251,168,251,20,209,20)+schijf(209,20,11)+kabel(209,20,g,j)+(b==='ski'?kabel(219,20,r,s):line('#a67145',6,207,23,207,160));break
    case 'curve':achter+='<path d="M45 134 Q145 193 270 129" fill="none" stroke="#293655" stroke-width="14"/>'+staal(252,143,246,61,203,75);break
    case 'armbike':achter+=staal(226,168,226,65,191,65)+schijf(191,65,20);voor=staal(g,j,191,65,r,s);break
    case 'climb':achter+=staal(180,168,180,14,203,14,203,168)+grip(174,142,205,142)+grip(122,163,168,163);break
    case 'arc':return tekenToestel(102,line,dot)
    case 'prowler':achter+=staal(197,168,280,168,290,156,278,168,238,168,238,55)+schijf(264,149);break
    case 'drag':achter+=staal(216,168,283,168,295,156)+schijf(260,146)+kabel(235,163,g,j);break
    case 'trx':achter+=staal(264,167,264,16,243,16)+line('#f2ad3b',4,g,j,245,17,r,s);voor=grip(g-4,j,g+6,j);break
    case 'waves':voor='<path d="M233 83 Q248 178 262 103 T297 166 M223 119 Q240 81 258 142 T294 155" fill="none" stroke="#344264" stroke-width="6"/>';break
  }
  if(material==='Schijvenmachine'&&['press','raise','low','high','crunch','ext'].includes(b))achter+=staal(232,166,232,69)+schijf(232,74,19)
  return {achter,voor}
}
