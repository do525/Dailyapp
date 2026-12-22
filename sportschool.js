'use strict'
// De nummers in bestaande schema’s, favorieten en geplande taken blijven gelijk.
const thuisVolgorde=sportOrder.slice(),toestelIds={}
const soortenToestel=['Krachtmachine','Kabelstation','Cardioapparaat']
function toestel(key,type,group,name,spieren,reps,setup,steps,coords,art={}){
  const id=moves.length
  toestelIds[key]=id
  sportOrder.push(id)
  moves.push({machine:key,group,name,spieren,reps,setup,steps,material:soortenToestel[type],art})
  poses.push(coords)
}
toestel('legpress',0,'Benen','Leg press','Bovenbenen en billen · beenpers','2 × 10',
  'Zet de stoel zo dat je bovenbenen en onderbenen ongeveer een rechte hoek maken. Houd je rug en bekken tegen de leuning.',
  'Plaats je voeten op schouderbreedte op de plaat. Duw met je hele voet en houd je knieën in lijn met je tenen. Stop net voordat je knieën helemaal gestrekt zijn. Kom rustig terug zonder dat je bekken loskomt.',
  [85,76,108,120,165,94,214,119,87,104,121,125,158,88,210,111,102,102,129,117],{head:[81,51]})
toestel('chest',0,'Borst','Chest press','Borst en triceps · borstdrukken','2 × 10',
  'Stel de zitting zo af dat de grepen ter hoogte van je borst zitten. Laat je voeten op de vloer rusten.',
  'Houd je rug tegen de leuning en je polsen recht. Duw de grepen rustig vooruit. Houd je ellebogen iets gebogen en laat de grepen beheerst terugkomen.',
  [130,63,131,112,182,115,184,164,162,81,197,72,172,111,173,161,158,70,194,63])
toestel('pulldown',0,'Rug','Lat pulldown','Brede rugspier en biceps · lat pulley','2 × 10',
  'Plaats de rol aansluitend boven je bovenbenen. Pak de stang iets breder dan je schouders vast en zet je voeten plat.',
  'Zit lang met je borst iets omhoog. Trek je ellebogen langs je lichaam omlaag en breng de stang voor je gezicht naar de bovenkant van je borst. Laat de stang gecontroleerd terug omhoog gaan.',
  [160,80,160,119,186,129,191,165,208,87,213,50,134,129,129,165,112,87,107,50],{front:true})
toestel('extension',0,'Benen','Leg extension','Voorkant bovenbenen · quadriceps · kniestrekking','2 × 10',
  'Lijn je knieën uit met het draaipunt. De rol raakt de voorkant van je onderbenen net boven je enkels.',
  'Houd je bovenbenen op de zitting. Strek je knieën rustig tot bijna recht. Pauzeer even en laat de rol langzaam zakken.',
  [118,65,123,111,177,113,229,125,115,97,145,116,170,109,222,119,129,94,152,112])
toestel('curl',0,'Benen','Seated leg curl','Achterkant bovenbenen · hamstrings · beenbuiging','2 × 10',
  'Zet je knieën bij het draaipunt. Plaats de onderste rol achter de onderbenen, net boven de hielen. Zet de bovenbeensteun vast.',
  'Houd je bekken op de zitting. Trek de rol naar beneden en onder de stoel door je knieën te buigen. Laat je onderbenen langzaam terugkomen.',
  [117,64,123,111,177,113,153,161,118,92,145,115,170,110,142,155,128,95,156,111])
toestel('abductor',0,'Benen','Hip abductor','Buitenkant heupen · bilspieren · heupabductie','2 × 12',
  'Zet de kussens tegen de buitenkant van je bovenbenen. Begin met je benen dicht bij elkaar en zet je voeten op de steunen.',
  'Duw je bovenbenen rustig uit elkaar zonder te veren of met je romp mee te bewegen. Breng je benen gecontroleerd bij elkaar.',
  [160,66,160,112,206,125,212,162,194,93,191,117,114,125,108,162,126,93,129,117],{front:true})
toestel('adductor',0,'Benen','Hip adductor','Binnenkant bovenbenen · heupadductie','2 × 12',
  'Plaats de kussens aan de binnenkant van je bovenbenen. Kies een comfortabele beginstand zonder je benen ver uit elkaar te forceren.',
  'Houd je rug tegen de steun. Beweeg je bovenbenen gelijkmatig naar elkaar toe en laat ze langzaam weer uit elkaar komen.',
  [160,66,160,112,190,126,194,163,197,94,198,115,130,126,126,163,123,94,122,115],{front:true})
toestel('calf',0,'Benen','Seated calf raise','Kuiten · zittend kuitheffen','2 × 12',
  'Zet de bal van beide voeten op de rand van de voetsteun. Stel de kussens in op je bovenbenen vlak boven je knieën.',
  'Duw je hielen omhoog en houd even vast. Laat je hielen rustig zakken tot je lichte rek in je kuiten voelt. Houd je voeten recht.',
  [123,65,125,109,179,111,180,144,143,89,177,89,170,109,169,143,147,81,174,84],{toes:true})
toestel('row',0,'Rug','Seated row','Middenrug en biceps · roeimachine met borststeun','2 × 10',
  'Stel de zitting en borststeun in zodat je de grepen net met gestrekte armen bereikt. Steun met beide voeten.',
  'Houd je borst tegen het kussen. Trek je ellebogen naar achteren langs je zij. Laat je armen gecontroleerd weer strekken zonder je schouders op te halen.',
  [137,64,129,112,182,115,193,162,113,96,152,91,173,114,184,160,110,87,150,82])
toestel('fly',0,'Borst','Pec deck','Borstspieren · chest fly · vlindermachine','2 × 10',
  'Stel de stoel zo af dat de grepen op borsthoogte staan. Kies een beginstand waarin je ellebogen niet ver achter je romp komen.',
  'Houd je rug gesteund en ellebogen licht gebogen. Beweeg beide armen in een boog naar elkaar toe. Open langzaam tot de beginstand.',
  [132,65,133,112,183,115,183,164,164,82,199,71,172,113,172,162,160,59,196,64])
toestel('reverse',0,'Schouders','Reverse pec deck','Achterkant schouders en bovenrug · reverse fly','2 × 10',
  'Zet de grepen in de stand voor de omgekeerde fly. Ga met je borst tegen de steun zitten, grepen ongeveer op schouderhoogte.',
  'Breng je armen met licht gebogen ellebogen uit elkaar. Stop wanneer je bovenarmen ongeveer naast je romp zijn. Beweeg langzaam terug.',
  [160,65,160,112,183,126,184,165,207,69,240,74,137,126,136,165,113,69,80,74],{front:true})
toestel('shoulder',0,'Schouders','Shoulder press','Schouders en triceps · schouderdrukken','2 × 8',
  'Stel de stoel in zodat de handgrepen ter hoogte van je schouders beginnen. Houd je onderarmen zo veel mogelijk rechtop.',
  'Duw de handgrepen omhoog zonder je rug hol te trekken. Houd je ellebogen soepel. Laat de grepen beheerst tot de beginstand zakken.',
  [160,76,160,117,184,129,185,165,200,63,200,29,136,129,135,165,120,63,120,29],{front:true})
toestel('biceps',0,'Armen','Biceps curl machine','Biceps · armbuiging','2 × 10',
  'Steun met je bovenarmen op het kussen en lijn je ellebogen uit met het draaipunt. Houd de handgrepen losjes vast.',
  'Buig je ellebogen en breng de grepen naar je schouders. Houd je polsen recht en laat je onderarmen rustig terugzakken.',
  [130,62,123,111,178,115,179,164,165,90,189,62,168,113,169,161,159,85,180,56])
toestel('dip',0,'Armen','Triceps press','Triceps en borst · seated dip','2 × 10',
  'Stel de zitting zo in dat je de grepen naast je lichaam kunt vasthouden met gebogen ellebogen. Houd je schouders laag.',
  'Duw de grepen langs je heupen naar beneden. Strek je armen bijna helemaal en laat de hendels beheerst omhoogkomen.',
  [160,63,160,110,182,128,186,165,196,92,199,121,138,128,134,165,124,92,121,121],{front:true})
toestel('crunch',0,'Romp','Abdominal crunch','Buikspieren · buikspiermachine','2 × 10',
  'Zet beide voeten op de steunen. Stel het kussen of de schoudersteunen zo in dat je comfortabel rechtop kunt beginnen.',
  'Adem uit en breng je ribben een klein stukje naar je bekken. Houd je nek ontspannen en trek niet met je handen. Kom langzaam weer rechtop.',
  [150,76,123,113,179,116,180,161,176,101,179,67,170,113,170,157,166,96,173,60],{head:[167,56]})
toestel('pushdown',1,'Armen','Triceps pushdown','Triceps · kabel omlaag drukken','2 × 10',
  'Bevestig het touw aan de hoge katrol. Pak de uiteinden vast en plaats je ellebogen naast je romp.',
  'Houd je bovenarmen stil. Strek je ellebogen en druk het touw naar je bovenbenen. Laat de kabel rustig terugkomen tot je onderarmen ongeveer horizontaal zijn.',
  [150,63,136,109,151,135,151,164,161,94,173,124,125,136,120,164,153,92,166,121])
toestel('cablecurl',1,'Armen','Cable curl','Biceps · kabelcurl','2 × 10',
  'Bevestig de korte stang aan de lage katrol. Pak de stang met de handpalmen omhoog en ga stabiel staan.',
  'Buig je ellebogen terwijl je bovenarmen naast je romp blijven. Breng de stang omhoog zonder te zwaaien en laat langzaam zakken.',
  [141,62,141,108,153,136,154,164,155,94,185,72,130,137,127,164,148,90,180,67])
toestel('facepull',1,'Schouders','Face pull','Achterkant schouders en bovenrug · touw','2 × 10',
  'Bevestig het touw aan een katrol op gezichtshoogte. Houd beide uiteinden vast en stap een stukje achteruit.',
  'Trek het touw rustig naar je gezicht en beweeg je handen naast je oren. Houd je nek lang, je romp stil en de spanning licht. Strek je armen weer uit.',
  [126,66,136,111,167,133,181,164,114,80,150,51,121,137,111,163,112,68,146,43])
toestel('cablerow',1,'Rug','Kabelroeien','Middenrug en biceps · low pulley · cable row','2 × 10',
  'Zit op het bankje bij de lage katrol. Zet je voeten op de steunen, buig je knieën iets en pak de greep vast.',
  'Houd je romp lang. Trek de greep naar je buik met je ellebogen langs je lichaam. Laat de kabel rustig naar voren gaan zonder met je rug mee te zwaaien.',
  [94,75,97,122,155,104,210,131,75,106,119,105,149,100,203,127,76,99,117,99])
toestel('pallof',1,'Romp','Pallof press','Buikspieren · rompstabiliteit · antirotatie','2 × 8 per kant',
  'Zet de katrol op borsthoogte. Ga met je zij naar de kabel staan en houd de greep met beide handen voor je borst.',
  'Duw je handen recht naar voren. Houd je heupen en schouders naar voren zodat de kabel je niet draait. Breng je handen terug en wissel na de serie van kant.',
  [145,63,145,108,173,134,191,165,173,80,150,86,117,134,99,165,117,80,140,86],{front:true})
toestel('treadmill',2,'Conditie','Loopband','Wandelen of hardlopen · treadmill','5 min',
  'Ga op de zijranden staan, bevestig de veiligheidsclip en start op lage snelheid. Stap rustig op de bewegende band.',
  'Loop met korte natuurlijke passen en kijk vooruit. Verhoog het tempo alleen als je stabiel loopt. Bouw af en laat de band stoppen voor je afstapt.',
  [153,51,142,96,173,121,191,151,139,82,109,94,115,126,78,142,181,75,208,55])
toestel('bike',2,'Conditie','Hometrainer','Fietsen · cardiofiets · bike','5 min',
  'Zet het zadel zo hoog dat je knie onderaan de trapbeweging nog licht gebogen is. Stel het stuur op een comfortabele afstand in.',
  'Begin met weinig weerstand. Trap in een gelijkmatig ritme met ontspannen schouders. Houd je heupen stil op het zadel en bouw het tempo rustig af.',
  [153,60,117,91,166,110,152,151,181,80,209,59,165,86,184,112,181,68,207,54],{head:[166,39]})
toestel('cross',2,'Conditie','Crosstrainer','Benen en armen · elliptical','5 min',
  'Pak de vaste grepen vast en stap eerst op het laagste pedaal. Begin rustig met een lage weerstand.',
  'Blijf rechtop en houd beide voeten op de pedalen. Laat je armen met de bewegende grepen meegaan. Kom tot stilstand voordat je afstapt.',
  [150,53,145,98,183,114,192,144,183,65,212,46,129,130,100,154,162,84,177,54])
toestel('erg',2,'Conditie','Roeimachine','Roeien · ergometer · rowing','5 min',
  'Zet de voetbanden over het breedste deel van je voeten. Begin rustig met rechte armen en je schenen ongeveer verticaal.',
  'Duw eerst met je benen, kantel dan vanuit je heupen iets achterover en trek de greep naar je onderste ribben. Strek op de terugweg eerst je armen, kantel naar voren en buig daarna je knieën.',
  [90,82,105,132,161,123,214,141,73,114,120,108,158,118,211,137,78,107,119,102],{head:[86,57]})

const gymVolgorde=Object.values(toestelIds)
function gymSchema(name,...keys){presets.push({name,ids:keys.map(key=>toestelIds[key])})}
gymSchema('Eerste rondje sportschool','bike','legpress','chest','row','treadmill')
gymSchema('Benen en billen','bike','legpress','curl','abductor','calf')
gymSchema('Borst en triceps','cross','chest','fly','dip','pushdown')
gymSchema('Rug en biceps','erg','pulldown','row','biceps')
gymSchema('Schouders en bovenrug','cross','shoulder','reverse','facepull')
gymSchema('Aan het kabelstation','cablerow','pushdown','cablecurl','pallof')
gymSchema('Onderlichaam en romp','bike','extension','curl','adductor','crunch')
gymSchema('Cardioronde','treadmill','bike','cross','erg')

// Het frame staat achter de sporter, de rollen en kabels lopen voor de ledematen.
function tekenToestel(id,line,dot){
  const {machine,material}=moves[id]
  const [x,y,h,k,a,b,c,d,,,g,j]=poses[id]
  const staal=(...v)=>line('#637792',7,...v),grip=(...v)=>line('#293955',9,...v)
  const pad=(...v)=>line('#34476d',13,...v),draad=(...v)=>line('#455370',2.5,...v)
  const as=(x,y)=>dot(x,y,7,'#253453')+dot(x,y,3,'#ffc460')
  const wiel=(x,y,r)=>dot(x,y,r,'#334764')+dot(x,y,r-5,'#8ba3bb')+dot(x,y,r-9,'#516887')+as(x,y)
  const consolePaneel=()=>staal(240,166,229,55)+grip(198,60,232,60,245,41)+line('#6189aa',13,226,40,247,40)+line('#d1f6fc',6,227,39,246,39)
  let achter=staal(50,170,269,170),voor=''
  const stoel=(rug=true)=>{
    achter+=staal(h,169,h,k+12)+pad(h-18,k+11,h+34,k+11)
    if(rug)achter+=pad(h-18,k+9,x-20,y-5)
  }
  if(material!=='Cardioapparaat'){
    const tx=material==='Kabelstation'||['row','biceps','crunch'].includes(machine)?264:54
    achter+=staal(tx-13,167,tx-13,36,tx+13,36,tx+13,167)+draad(tx,37,tx,150)
    for(let n=0;n<6;n++)achter+=line(n===1?'#e49545':'#3e506d',6,tx-10,155-n*8,tx+10,155-n*8)
    achter+=as(tx,37)
    if(material==='Krachtmachine')stoel(!['row','reverse','biceps','crunch'].includes(machine))
  }
  switch(machine){
    case 'legpress':
      achter+=staal(207,168,233,126)+pad(220,92,235,140)+staal(124,155,242,155)
      voor=grip(111,126,133,126)
      break
    case 'chest':
      achter+=staal(55,37,148,34,197,72)+as(148,34)
      voor=grip(197,63,197,80)
      break
    case 'pulldown':
      achter+=staal(54,39,54,13,160,13)+as(160,13)+draad(160,13,160,38)
      voor=staal(95,55,132,38,188,38,225,55)+grip(95,55,117,45)+grip(203,45,225,55)+pad(133,114,186,114)
      break
    case 'extension':case 'curl':
      voor=staal(145,135,a,b,c,d-7)+as(a,b)+pad(c-7,d-7,c+7,d-7)
      if(machine==='curl')voor+=pad(150,101,171,101)
      break
    case 'abductor':case 'adductor':{
      const out=machine==='abductor',left=out?103:143,right=320-left
      voor=staal(left,128,160,153,right,128)+as(160,153)
      for(const u of [left,right])voor+=pad(u,119,u,138)
      for(const u of [88,232]){
        const v=(out?1:-1)*(u<160?-1:1)
        voor+=line('#ce6651',3,u-9*v,92,u+9*v,92)+line('#ce6651',3,u+3*v,86,u+9*v,92,u+3*v,98)
      }
      break
    }
    case 'calf':
      voor=staal(180,97,217,97,225,167)+pad(159,101,183,101)+grip(168,166,207,166)+as(216,97)
      break
    case 'row':
      achter+=staal(253,68,186,166,156,79)+pad(157,72,157,99)+staal(244,155,153,90)
      voor=grip(151,80,151,98)
      break
    case 'fly':
      achter+=staal(57,37,151,16,197,32,197,81)+as(151,16)
      voor=grip(198,58,198,79)
      break
    case 'reverse':
      achter+=staal(54,37,54,17,160,17,80,37,80,74)+staal(160,17,240,37,240,74)+as(160,17)
      voor=grip(80,65,80,82)+grip(240,65,240,82)+pad(160,77,160,106)
      break
    case 'shoulder':
      achter+=staal(120,29,85,29,85,118,233,118,233,29,200,29)+as(85,118)+as(233,118)
      voor=grip(110,29,128,29)+grip(192,29,210,29)
      break
    case 'biceps':
      achter+=staal(153,168,154,90)+pad(140,83,166,101)
      voor=staal(164,93,193,63)+as(164,93)+grip(185,58,195,66)
      break
    case 'dip':
      achter+=staal(121,121,90,116,90,167)+staal(199,121,230,116,230,167)
      voor=grip(111,121,127,121)+grip(193,121,209,121)
      break
    case 'crunch':
      achter+=staal(258,85,214,65,178,65)+as(214,65)
      voor=pad(162,86,180,91)+grip(179,62,179,73)
      break
    case 'pushdown':case 'cablecurl':case 'facepull':case 'cablerow':case 'pallof':{
      const py={pushdown:32,cablecurl:163,facepull:47,cablerow:98,pallof:86}[machine]
      achter+=staal(265,py,246,py)+as(246,py)+draad(246,py,g,j)
      voor=grip(g-5,j-3,g+5,j+3)
      if(machine==='cablerow'){stoel(false);achter+=grip(219,113,225,145)}
      break
    }
    case 'treadmill':
      achter+=pad(44,162,253,162)+as(51,162)+as(246,162)+consolePaneel()+staal(182,86,234,86)
      break
    case 'bike':
      achter+=staal(116,91,104,168,223,168,229,55)+staal(118,102,168,131,227,89)+grip(102,102,131,102)+wiel(182,132,32)+consolePaneel()
      voor=staal(192,118,168,132,158,158)+as(168,132)+grip(144,159,168,159)
      break
    case 'cross':
      achter+=wiel(71,139,31)+consolePaneel()+staal(177,38,179,102,110,162,71,140)+staal(213,32,201,152,71,127)+grip(177,39,177,67)+grip(213,33,212,59)
      voor=grip(90,163,126,163)+grip(181,153,217,153)
      break
    case 'erg':
      achter+=staal(56,167,60,151,240,151)+wiel(249,125,32)+grip(96,143,118,143)+grip(214,129,223,150)+staal(245,105,234,75)+grip(224,74,241,74)+draad(247,114,120,108)
      voor=grip(119,103,121,113)
      break
  }
  return {achter,voor}
}
