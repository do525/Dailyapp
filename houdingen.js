'use strict'
// Schouders, heup, knie, enkel, elleboog en hand, en de verste ledematen.
const poses=[
  [168,74,134,116,188,121,178,164,201,76,233,74,175,115,163,162,196,68,226,66],
  [165,67,156,117,208,116,207,164,192,87,211,65,136,157,91,150,131,89,116,109],
  [161,45,158,92,159,124,159,154,191,49,222,48,150,124,150,154,188,42,222,42],
  [91,155,149,127,204,101,228,160,119,163,159,164,192,100,213,160,118,150,154,151],
  [120,60,117,112,175,115,175,164,151,72,177,94,164,110,162,163,146,68,173,88],
  [189,64,158,105,135,134,113,164,192,98,218,61,126,133,104,161,188,89,218,52],
  [160,65,160,107,180,136,183,165,196,85,200,119,141,136,138,165,124,85,120,119],
  [160,65,160,107,180,136,183,165,207,67,240,64,141,136,138,165,113,67,80,64],
  [160,65,160,107,180,136,183,165,189,99,199,70,141,136,138,165,131,99,121,70],
  [160,65,160,107,180,136,183,165,201,62,204,32,141,136,138,165,119,62,116,32],
  [211,120,154,139,92,161,52,157,213,161,259,162,100,157,55,151,207,154,248,153],
  [185,97,128,100,84,95,44,93,185,129,186,164,128,160,81,161,221,94,259,93],
  [106,151,162,153,206,132,250,126,76,130,44,115,164,104,213,103,109,119,109,81],
  [112,106,164,130,217,158,257,156,111,160,72,161,222,152,261,149,150,104,166,128],
  [91,151,147,154,195,157,245,159,124,162,158,163,186,112,215,154,120,144,157,145],
  [161,62,155,106,181,134,197,164,131,85,115,109,142,140,110,154,185,83,207,65],
  [160,60,162,106,161,135,159,164,186,86,203,62,202,105,207,144,132,81,119,105],
  [160,65,160,107,194,135,215,165,199,84,219,65,145,137,139,165,121,84,101,65],
  [157,68,143,112,179,128,193,164,193,63,233,59,126,140,99,162,145,93,167,61],
  [160,65,160,107,197,135,219,165,199,47,215,21,145,137,139,165,121,47,105,21]
]
// Elk lokaal WebP-bestand bevat drie kolommen en vier rijen. De beeldnummers
// staan los van de opgeslagen schema’s en de zelf toegevoegde toestellen.
function sportFoto(n,naam,id=null){
  const blad=Math.floor(n/12),vak=n%12
  const extra=id===null?'aria-hidden="true"':`role="img" aria-label="${esc(naam)}"`
  const bijFout=id===null?'this.parentElement.remove()':`this.parentElement.outerHTML=sportSchets(${id})`
  return `<span class="sportFoto${id===null?'':' pose'}" ${extra}><img alt="" loading="lazy" decoding="async" src="sportfoto-${blad}.webp" style="left:${-100*(vak%3)}%;top:${-100*Math.floor(vak/3)}%" onerror="${bijFout}"></span>`
}
function pose(i){
  const m=moves[i]
  if(i>=eigenStart)return sportFoto(228+soortenToestel.indexOf(m.material),m.material,i)
  // De laatste twee vakken van blad 19 hebben een duidelijkere uitsnede.
  const beeld=i===74?238:i===109?239:i
  return i<204?sportFoto(beeld,m.name,i):sportSchets(i)
}
let illustratieNummer=0
function sportSchets(i){
  if(i>=eigenStart)return eigenBeeld(i)
  const [x,y,h,k,a,b,c,d,e,f,g,j,l,m,n,o,p,q,r,s]=poses[i]
  const art=moves[i].art||{}
  const front=art.front||[6,7,8,9,17,19,20,21,24,25,27,29,43].includes(i),floor=art.floor||i>=10&&i<=14||[3,22,26,30,32,33,34,35,36,37,40,41,42].includes(i)
  const head=art.head||extraHeads[i]||({3:[65,150],10:[235,114],11:[210,92],12:[80,150],13:[92,88],14:[65,150]})[i]||[x+(front?0:i===5?13:i===0?10:4),y-23]
  const [X,Y]=head
  const [skin,schaduw]=[['#e79b68','#a94e37'],['#ffbd91','#c97856'],['#b9694c','#783834'],['#95533f','#60302c']][i%4]
  const ink='#19213f',uid='sport'+(++illustratieNummer)
  const [licht,donker,muur,zon]=[['#9a77ff','#5832b4','#b9acfc','#fff0e3'],['#0dccbe','#047780','#8dd3ec','#fff6cb'],['#ff8065','#c33561','#f7a9ac','#ffedb9'],['#529cff','#2745b2','#8aaaf2','#ffe9cc'],['#ffad38','#cb4a2d','#c5a9ee','#ffe2ab']][i%5]
  const top='url(#'+uid+'shirt)'
  const line=(color,w,...v)=>`<polyline points="${v.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  const dot=(cx,cy,r,fill)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
  const leg=(u,v,U,V,back)=>{
    const side=front&&back?-1:1,hip=h+(front?(back?-7:7):0)
    const color=back?'#303453':'#202641'
    const slope=i===2||art.toes?38:V<130&&!front?-48:0
    return line(color,14,hip,k,u,v)+line(color,11,u,v,U,V)+
      line(back?'#424b72':'#333f6a',18,hip,k,hip+(u-hip)*.6,k+(v-k)*.6)+
      line(licht,2,hip,k-5,hip+(u-hip)*.6,k+(v-k)*.6-5)+
      line('#ffffff26',3,u-2,v+2,(u+U)/2-2,(v+V)/2)+
      `<g transform="translate(${U} ${V}) scale(${side} 1) rotate(${slope})"><path d="M-5-4 5-4 8 0 16 3Q19 4 17 8H-6Z" fill="#fff"/><path d="M-6 7H17" stroke="${ink}" stroke-width="2.7"/><path d="M-3 1 4 4 10 2" stroke="${donker}" fill="none" stroke-width="2.3"/></g>`
  }
  const arm=(u,v,U,V,back)=>{
    let sx=x+(front?(back?-14:14):0)
    const tone=back?schaduw:skin
    return line(tone,12,sx,y,u,v)+line(tone,9,u,v,U,V)+line(tone,11,u,v,u+(U-u)*.45,v+(V-v)*.45)+
      line(donker,16,sx,y,(sx+u)/2,(y+v)/2)+line(licht,2,sx,y-4,(sx+u)/2,(y+v)/2-4)+
      (!back?line(ink,10,U*.83+u*.17,V*.83+v*.17,U*.79+u*.21,V*.79+v*.21):'')+dot(U,V,5.7,tone)
  }
  const wall=art.wall||i===2||i===5?line('#9194b7',5,226,23,226,171):i===4?line('#9194b7',5,98,16,98,171):''
  const chair=art.chair?line('#a3745c',8,h-25,front?120:63,h-25,168)+line('#a3745c',8,h-25,120,h+35,120,h+35,168):
    i===0?line('#9c664f',8,78,75,78,168)+line('#9c664f',8,78,128,149,128,149,168):''
  const props=({6:line('#fff',3,147,68,155,66,150,62)+line('#fff',3,173,68,165,66,170,62),
    7:'<path d="M75 41a22 22 0 1 0 20 8l-1 10m1-10 10 1 M236 41a22 22 0 1 0 20 8l-1 10m1-10 10 1" stroke="#6750ac" fill="none" stroke-width="3"/>',
    8:[121,199].map(t=>line('#53bbbf',11,t,63,t,78)+line('#163f63',6,t,58,t,60)+line('#d2f3ff',5,t-3,67,t+3,67)).join(''),
    17:line('#7361ac',4,64,137,108,137)+line('#7361ac',4,98,127,108,137,98,147),
    2:line('#7361ac',4,104,151,104,119)+line('#7361ac',4,96,128,104,119,112,128)})[i]||''
  const backView=i===6
  const machine=art.beeld?nieuwToestel(i,line,dot):moves[i].machine?tekenToestel(i,line,dot):null
  const angle=Math.atan2(X-x,y-Y)*180/Math.PI
  const torso=Math.atan2(x-h,k-y)*180/Math.PI,L=Math.hypot(x-h,k-y)
  return `<svg class="pose" role="img" aria-label="${esc(moves[i].name)}" viewBox="0 0 320 190">
    <defs>
    <linearGradient id="${uid}sky" x2=".28" y2="1"><stop stop-color="${muur}"/><stop offset="1" stop-color="${zon}"/></linearGradient>
    <linearGradient id="${uid}shirt" x2=".85" y2=".6"><stop stop-color="${licht}"/><stop offset="1" stop-color="${donker}"/></linearGradient>
    </defs>
    <rect width="320" height="190" fill="url(#${uid}sky)"/>
    <circle cx="81" cy="55" r="31" fill="#fff" opacity=".65"/>
    <path d="M0 94 40 77 91 103 162 62 199 79 247 45 320 78V154H0Z" fill="${muur}" opacity=".55"/>
    <path d="M0 75 82 117 117 109 209 121 320 75V151H0Z" fill="#54619d" opacity=".19"/>
    <path d="M0 0H320V151H0ZM27 0V139H290V0Z" fill="#ffffff" fill-rule="evenodd" opacity=".26"/>
    <path d="M83 0V140M233 0V140M28 0V140H291V0" fill="none" stroke="white" opacity=".56" stroke-width="4"/>
    <path d="M0 149H320V190H0Z" fill="#edf1ff" opacity=".68"/>
    <path d="M0 178 79 149M320 178 241 149M0 160H320" fill="none" stroke="#fff" opacity=".75"/>
    <ellipse cx="160" cy="173" rx="120" ry="6" fill="#192645" opacity=".19"/>
    ${floor?line('#8e85bc',7,36,172,278,172):''}${wall}${chair}${machine?.achter||''}
    ${i===23?'<rect x="163" y="140" width="90" height="32" rx="5" fill="#7588ad"/>':i===24?line('#9194b7',5,79,24,79,171):''}
    ${leg(l,m,n,o,true)}${arm(p,q,r,s,true)}
    ${line(schaduw,12,x,y,X,Y)}
    <g transform="translate(${x} ${y}) rotate(${torso}) scale(${front?1.26:1} ${L/46})">
    <path d="M-14-4Q-9-8-6-7Q0-1 6-7Q17-6 17 6Q14 25 14 43Q0 47-15 43Q-11 24-16 13Z" fill="${top}"/>
    <path d="M-14 3Q-6 19-9 37L10 34-1 43H-15Z" fill="${donker}" opacity=".7"/>
    <path d="M4 5H12L10 8H3Z" fill="white" opacity=".9"/></g>
    ${line(ink,20,h-4,k,h+4,k)}${leg(a,b,c,d,false)}${arm(e,f,g,j,false)}
    <g transform="translate(${X} ${Y}) rotate(${front?0:angle})">
    ${i%2===0?dot(-9,-10,7,ink):''}
    ${dot(0,-2,13,ink)}
    ${backView?'':`<path fill="${skin}" d="M-9-5Q-4-12 9-7L11 1${front?'':' 14 4 11 5'}Q10 14 3 13Q-7 12-10 4Z"/>
    <path d="M-12 3Q-14-14-2-15Q10-17 13-7Q6-3-3-6L-7 3Z" fill="${ink}"/>
    ${dot(-8,3,3,skin)}${dot(7,1,1.25,ink)}${front?dot(-3,1,1.25,ink):''}
    <path d="M5-2 8-2M4 8Q6 9 8 7" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linecap="round"/>`}
    <path d="M-11-6Q-5-15 5-12" stroke="#ffffff47" stroke-width="2" fill="none"/></g>
    ${props}${gear(i,[g,j],[r,s],line)}${art.band?line('#dd4671',art.band.length===4?7:4,...art.band):''}${machine?.voor||''}</svg>`
}
