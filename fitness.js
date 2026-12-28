'use strict'
// Alleen achteraan uitbreiden. Nummers zijn onderdeel van back-ups, taken en favorieten.
soortenToestel.push('Schijvenmachine','Smithmachine','Halterrek','Dumbbells','Kettlebell','Bank en rek','Functioneel')
const stations=['Krachtmachine','Verstelbare kabel','Cardioapparaat','Schijvenmachine','Smithmachine','Halterrek met stang','Dumbbells','Kettlebell','Bank en rek','Functioneel']
const synoniemen={
  legpress:'leg press horizontaal quadriceps',chest:'borstdruk',pulldown:'lat pull down brede rugspier',
  extension:'knie strekken quadriceps',curl:'hamstrings zittend',abductor:'buitenkant benen',adductor:'binnenkant benen',
  calf:'kuiten',row:'roeien',fly:'butterfly chest fly',reverse:'rear delt omgekeerde fly',
  shoulder:'schouderdruk',biceps:'preacher curl',dip:'seated dip triceps',crunch:'buikspieren',
  treadmill:'treadmill hardlopen wandelen',bike:'fiets upright bike',cross:'elliptical',erg:'rowerg roeier concept2'
}
for(const i of gymVolgorde){
  const m=moves[i]
  m.station=m.material==='Kabelstation'&&m.machine!=='cablerow'?stations[1]:m.name
  m.alias=synoniemen[m.machine]||''
}
{
  // De laatste twee velden verwijzen naar een houding en het bijbehorende toestel in de illustratie.
  function reeks(type,items){
    for(const [key,group,name,spieren,houding,beeld,setup,steps,reps='2 × 10',station,alias=''] of items){
      const art=fitnessHouding(houding)
      toestel(key,type,group,name,spieren,reps,setup,steps,art.coords,{...art.view,beeld})
      const id=toestelIds[key]
      gymVolgorde.push(id)
      Object.assign(moves[id],{station:station||([0,2,3,8,9].includes(type)?name:stations[type]),alias})
    }
  }
  reeks(0,[
    ['assist','Rug','Optrekken met hulp','Brede rugspier en biceps','hang','assist','Kies voldoende tegengewicht. Meer gewicht geeft hier meer hulp. Gebruik de opstaptreden.','Pak de grepen, steun volgens het toestel en trek je ellebogen naar je zij. Zak rustig terug. Stap af terwijl je de steun beheerst.','2 × 6','Assisted dip & chin','assisted pull up chin up gravitron'],
    ['assistdip','Armen','Dips met ondersteuning','Triceps en borst','dip','assist','Stel de ondersteuning in vóór je opstapt. Houd de handgrepen vast als je op het kussen stapt.','Laat je schouders laag en buig de ellebogen binnen een prettige hoek. Druk jezelf weer op en stap gecontroleerd af.','2 × 6','Assisted dip & chin','assisted dips gravitron'],
    ['prone','Benen','Liggende leg curl','Hamstrings','prone','curl','Lijn de draaipunten uit met je knieën en zet de rol net boven de hielen.','Houd je heupen op het kussen. Buig beide knieën, pauzeer kort en laat de rol rustig dalen.','2 × 10',null,'lying prone leg curl'],
    ['standcurl','Benen','Standing leg curl','Hamstrings per been','curl','ankle','Stel de steun zo af dat je knie bij de draai-as staat en de rol achter je onderbeen ligt.','Houd de handvatten vast. Buig één knie zonder de heup naar voren te duwen. Laat rustig terugkomen en wissel.','2 × 8 per kant'],
    ['glute','Benen','Glute kickback machine','Billen en hamstrings','kick','kick','Stel de borststeun in. Zet één voet tegen de plaat en houd je standknie los.','Duw de plaat met je hiel schuin naar achter. Houd je bekken recht en stop voordat je rug hol trekt. Wissel van been.','2 × 8 per kant',null,'gluteus achterwaartse beenstrekking'],
    ['multihip','Benen','Multi-hip • knieheffen','Heupbuigers en romp','knee','hip','Zet de draai-as op heuphoogte en de rol vóór het bovenbeen. Houd de stang vast.','Breng je knie rustig omhoog tegen de rol zonder achterover te leunen. Laat zakken en wissel.','2 × 8 per kant','Multi-hip','heupflexie'],
    ['hipout','Benen','Multi-hip • zijwaarts heffen','Zijkant billen','side','hip','Draai de rol naar de buitenkant van je bovenbeen. Stel de as af op je heup.','Sta recht en beweeg één been naar buiten zonder je romp mee te kantelen. Breng terug en wissel.','2 × 10 per kant','Multi-hip','heupabductie'],
    ['standcalf','Benen','Standing calf raise','Kuiten','calf','calf','Plaats de schouderkussens op gelijke hoogte. Zet je voorvoeten stevig op de rand van de trede.','Kom rustig op de bal van je voeten. Zak zonder veren en houd de knieën ontspannen.','2 × 12',null,'staande kuitheffing'],
    ['lateral','Schouders','Lateral raise machine','Zijkant schouders','lateral','raise','Stel de zitting zo af dat de as bij je schouders ligt en je bovenarmen tegen de rollen rusten.','Hef je ellebogen tot maximaal schouderhoogte. Houd je nek ontspannen en laat de rollen langzaam dalen.','2 × 10',null,'zijwaarts heffen'],
    ['pullover','Rug','Pullover machine','Brede rugspier','over','pullover','Stel de startpositie binnen je comfortabele schouderbereik in. Steun je bovenarmen op de kussens.','Breng je ellebogen in een boog naar je romp en ga beheerst terug. Houd je ribben laag.'],
    ['lowlat','Rug','Lat pulldown met neutrale greep','Rug en biceps','lat','lat','Kies parallelle handgrepen. Laat de beensteun aansluiten en houd beide voeten stevig op de vloer.','Trek de grepen vóór je omlaag met je ellebogen dicht langs je lichaam. Laat je armen geleidelijk strekken.','2 × 10','Lat pulldown','close grip smalle greep'],
    ['upper','Borst','Incline chest press','Bovenkant borst en triceps','incline','press','Stel het zitje zo af dat de handgrepen bij de bovenkant van je borst beginnen.','Duw schuin omhoog terwijl je schouderbladen contact houden met de rugsteun. Breng de grepen rustig terug.'],
    ['triext','Armen','Triceps extension machine','Achterkant bovenarmen','ext','ext','Laat je bovenarmen op de steun rusten met je ellebogen bij het draaipunt.','Strek je onderarmen beheerst en laat de grepen terugkomen zonder je schouders op te trekken.'],
    ['lower','Romp','Back extension machine','Rugstrekkers','seat','back','Zet je voeten vast en plaats de rol op je bovenrug. Kies een kleine bewegingsuitslag.','Druk het kussen naar achter tot je romp rechtop staat. Ga langzaam terug zonder je rug te overstrekken.','2 × 8',null,'onderrug rugstrekken'],
    ['rotate','Romp','Rotary torso','Schuine buikspieren','twist','twist','Stel links en rechts een kleine draaihoek in. Fixeer je knieën volgens de afbeelding op het toestel.','Draai langzaam tegen de weerstand binnen het ingestelde bereik. Beweeg terug zonder te veren en wissel van kant.','2 × 8 per kant',null,'romprotatie'],
    ['seatedleg','Benen','Seated squat machine','Bovenbenen en billen',80,'leg','Stel de slee af zodat je bekken op de zitting blijft en je voeten volledig op de plaat passen.','Duw de stoel achteruit zonder je knieën op slot te zetten. Laat je gecontroleerd terugzakken met je knieën in lijn met je tenen.'],
    ['rowhigh','Rug','High row machine','Bovenrug en brede rugspier','high','high','Zet de borststeun op borstbeenhoogte en pak de hoge grepen met ontspannen schouders.','Trek de ellebogen schuin omlaag. Laat je armen terugkomen terwijl je borst op het kussen blijft.'],
    ['pecpad','Borst','Butterfly met armsteun','Borstspieren','lat','butterfly','Zet je ellebogen net onder schouderhoogte en stel de armen in op een comfortabele beginstand.','Breng de kussens vóór je borst naar elkaar toe. Laat langzaam openen zonder je schouders naar voren te duwen.']
  ])
  reeks(3,[
    ['sled','Benen','45° leg press','Quadriceps en billen','sled','sled','Laad beide zijden gelijk en stel de veiligheidsstops af. Houd hoofd, rug en bekken op het kussen.','Ontgrendel volgens het toestel. Buig je knieën zolang je bekken blijft liggen. Duw met je hele voet, houd de knieën los en vergrendel na afloop.','2 × 8',null,'schuine beenpers plate loaded'],
    ['hack','Benen','Hack squat','Quadriceps en billen','hack','hack','Stel de veiligheidsstops in. Steun met je rug tegen de slee en plaats beide voeten volledig op het platform.','Ontgrendel de slee. Zak beheerst met je knieën richting tenen en duw jezelf weer op. Vergrendel voor je uitstapt.','2 × 8'],
    ['pendulum','Benen','Pendulum squat','Bovenbenen en billen','squat','pendulum','Leer eerst de vergrendeling en eindstop kennen. Test de beweging zonder extra schijven.','Laat de arm in zijn boog zakken met je hielen op de plaat. Druk beheerst omhoog, zonder te veren. Zet het toestel vast.','2 × 8',null,'pendelsquat'],
    ['belt','Benen','Belt squat','Benen en billen','squat','belt','Bevestig de heupgordel volgens het toestel. Controleer de haak en steun met beide handen.','Neem de spanning over en ontgrendel. Zak tussen je heupen en duw de vloer weg. Vergrendel vóór je de gordel losmaakt.','2 × 8',null,'gordel squat'],
    ['vsquat','Benen','V-squat','Billen en bovenbenen','hack','pendulum','Zet de schouders onder de kussens en controleer de eindstop. Test eerst de lege arm.','Houd je rug tegen het kussen, buig beide knieën rustig en kom via je hele voet omhoog. Zet de arm veilig vast.','2 × 8'],
    ['thrust','Benen','Hip thrust machine','Billen en hamstrings','bridge','bridge','Plaats de band of het kussen over je heupplooi. Zet beide voeten plat en test de ontgrendeling.','Hef je heupen tot je romp en bovenbenen één lijn vormen. Span je billen aan en zak zonder je onderrug hol te maken.','2 × 10',null,'glute drive booty builder hip bridge'],
    ['leverage','Benen','Lever deadlift','Billen en hamstrings','hinge','lever','Plaats dezelfde schijven links en rechts. Kies een starthoogte waarbij je rug neutraal kan blijven.','Breng je heupen naar achter, pak de grepen en kom rechtop door je voeten in de vloer te duwen. Laat beheerst zakken.','2 × 8'],
    ['calfpress','Benen','Calf press op de slee','Kuiten','sled','sled','Gebruik de 45° pers alleen als de voetplaat voor kuitdruk bedoeld is. Stel de stops in en voorkom wegglijden.','Houd je knieën licht gebogen en beweeg alleen vanuit je enkels. Duw de plaat met je voorvoeten weg en kom langzaam terug.','2 × 12','45° leg press','kuitdruk'],
    ['isopress','Borst','Iso-lateral chest press','Borst en triceps',81,'press','Hang links en rechts evenveel gewicht. Stel de grepen in ter hoogte van je borst.','Duw de twee onafhankelijke armen gelijkmatig vooruit. Houd je rug tegen het kussen en kom langzaam terug.'],
    ['decline','Borst','Decline press','Borst en triceps','down','press','Stel de zitting af met de grepen bij je onderste borstrand en de voeten op de vloer.','Druk beide armen schuin naar voren en omlaag. Volg het pad van de machine zonder je schouders op te trekken.'],
    ['isoover','Schouders','Schouderpers met schijven','Schouders en triceps',91,'raise','Stel de zitting in zodat je op een prettige hoogte naast je schouders begint. Laad beide kanten gelijk.','Druk de grepen gelijkmatig omhoog. Houd je rug gesteund en rem de beweging terug naar de start.','2 × 8',null,'plate loaded shoulder press'],
    ['isohigh','Rug','Iso-lateral high row','Brede rugspier en bovenrug','high','high','Stel de borststeun en de zitting af. Gebruik gelijke schijven en houd je voeten plat.','Trek de losse armen van boven naar je zij. Pauzeer wanneer je ellebogen naast je romp zijn en strek rustig.'],
    ['isolow','Rug','Low row met schijven','Middenrug en biceps',88,'low','Plaats je borst tegen de steun zodat je de lage grepen bereikt zonder te draaien.','Trek vanaf de lage positie naar je middel. Houd je polsen recht en laat je armen rustig langer worden.'],
    ['tbar','Rug','T-bar row met borststeun','Bovenrug en biceps','tbar','tbar','Zet je voeten op de steunen en laat het kussen je borst dragen. Controleer de vergrendeling van de schijven.','Pak de grepen, trek je ellebogen naar achter en laat de stang beheerst terugkomen zonder van het kussen te komen.','2 × 8',null,'t bar roeien'],
    ['preacher','Armen','Preacher curl met schijven','Biceps',92,'ext','Stel de stoel in met je bovenarmen op het kussen en je ellebogen bij de as.','Buig je ellebogen en breng de grepen omhoog. Laat de hefboom langzaam terugkomen zonder je ellebogen te overstrekken.','2 × 10',null,'scott curl'],
    ['levercrunch','Romp','Buikpers met schijven','Rechte buikspieren',94,'crunch','Stel de zitting en schouderkussens in en begin met de lege arm.','Breng je ribben rustig richting bekken. Adem uit en keer gecontroleerd terug zonder met je handen te trekken.','2 × 10',null,'ab crunch']
  ])
  reeks(1,[
    ['flyc','Borst','Cable crossover','Borstspieren','fly','double','Zet beide katrollen iets boven schouderhoogte, kies hetzelfde gewicht en stap iets naar voren.','Breng je handen in een boog vóór je borst. Houd een kleine buiging in je ellebogen en open rustig.','2 × 10','Dubbele kabel','cable fly kabelvlinder'],
    ['lowfly','Borst','Kabelvlucht van laag naar hoog','Bovenkant borst','lowfly','lowpair','Plaats twee handgrepen aan de laagste katrollen en zet één voet vooruit.','Breng je handen schuin omhoog naar het midden van je borst. Laat gecontroleerd zakken en houd je romp stil.','2 × 10','Dubbele kabel','low to high cable fly'],
    ['cpress','Borst','Eénarmige kabeldruk','Borst en romp','punch','behind','Bevestig een handgreep op borsthoogte. Ga met je rug naar het station in een kleine schredestand staan.','Druk één hand vooruit zonder je bovenlichaam te laten draaien. Laat de greep langzaam terugkomen en wissel.','2 × 8 per kant',null,'single arm cable chest press'],
    ['crow','Rug','Eénarmig kabelroeien','Middenrug en biceps','row','middle','Zet de katrol op borsthoogte. Pak met één hand vast en stap achteruit tot de kabel strak staat.','Trek je elleboog langs je ribben naar achter zonder je romp mee te draaien. Strek langzaam en wissel.','2 × 8 per kant',null,'single arm row'],
    ['straight','Rug','Straight-arm pulldown','Brede rugspier','straight','top','Gebruik een korte stang aan de hoge katrol. Stap iets terug en kantel vanuit de heupen.','Trek met bijna gestrekte armen naar je bovenbenen. Laat de stang terugkeren zonder je rug hol te maken.'],
    ['halfkneel','Rug','Knielende lat pull','Brede rugspier en biceps','kneel','top','Plaats een losse handgreep hoog en steun één knie op een mat voor de kabel.','Trek de elleboog van boven naar je zij en houd je romp rechtop. Strek rustig en wissel van kant.','2 × 8 per kant',null,'kneeling lat pulldown'],
    ['clateral','Schouders','Zijwaarts heffen aan kabel','Zijkant schouders','clat','bottom','Ga zijwaarts bij de lage katrol staan. Neem de greep in de hand die het verst van het station is.','Hef je arm zijwaarts tot maximaal schouderhoogte en laat beheerst zakken. Draai om voor de andere arm.','2 × 10 per kant',null,'cable lateral raise'],
    ['rotation','Schouders','Buitenwaartse kabelrotatie','Rotator cuff','turn','middle','Zet de katrol op ellebooghoogte. Houd de verste elleboog gebogen tegen je zij en kies zeer lichte weerstand.','Draai je onderarm naar buiten terwijl je bovenarm stil blijft. Laat rustig terugkomen en wissel.','2 × 8 per kant',null,'external rotation'],
    ['rear','Schouders','Omgekeerde cable fly','Achterkant schouders','spread','crossed','Zet de katrollen op schouderhoogte. Neem de tegenoverliggende grepen vast en stap iets terug.','Open je armen tot naast je romp met ontspannen nek. Breng je handen langzaam weer voor je.','2 × 10','Dubbele kabel','rear delt reverse fly'],
    ['overtri','Armen','Triceps boven het hoofd','Triceps','overtri','behindtop','Bevestig een touw hoog. Draai met de rug naar het station en zet een voet vooruit.','Houd de ellebogen naast je hoofd en strek je onderarmen schuin naar voren. Buig langzaam zonder je rug te overstrekken.','2 × 10',null,'overhead cable extension'],
    ['rope','Armen','Hammer curl met touw','Biceps en onderarmen','rope','bottom','Zet een touw aan de lage katrol en houd de uiteinden met de duimen omhoog.','Buig je ellebogen met je bovenarmen naast je romp. Laat het touw rustig dalen zonder mee te zwaaien.'],
    ['chop','Romp','Woodchop van hoog naar laag','Schuine buikspieren','chop','top','Ga schuin naast een hoge katrol staan. Neem de greep met twee handen vast.','Beweeg naar de tegenoverliggende heup. Draai voeten en heupen mee, keer rustig terug en wissel van richting.','2 × 8 per kant',null,'houthakker'],
    ['abrope','Romp','Cable crunch op de knieën','Buikspieren','crunch','top','Bevestig een touw hoog. Kniel op een mat en houd het touw naast je slapen.','Breng je ribben richting bekken zonder met je armen te trekken. Houd je heupen stil en kom beheerst terug.'],
    ['ckick','Benen','Kabelkickback','Billen','kick','anklec','Maak de enkelband vast aan de lage kabel en pak het vaste frame voor steun.','Strek je been beheerst naar achter tot net voor je onderrug beweegt. Kom langzaam terug en wissel.','2 × 10 per kant',null,'glute kickback'],
    ['cabduct','Benen','Been zijwaarts aan kabel','Heupen en billen','side','anklec','Ga met je zij naar de lage katrol staan en bevestig de band aan je verste enkel. Houd de steun vast.','Hef je been zijwaarts met je bekken recht. Laat het rustig terugkomen en draai om voor het andere been.','2 × 10 per kant',null,'cable hip abduction'],
    ['pullthrough','Benen','Cable pull-through','Billen en hamstrings','pull','behindlow','Pak het lage touw tussen je benen door en loop een paar passen van het station af.','Duw je heupen achteruit met zachte knieën. Strek je heupen tot je rechtop staat zonder achterover te leunen.','2 × 10',null,'heupscharnier']
  ])
  reeks(4,[
    ['smithsquat','Benen','Smith squat','Bovenbenen en billen','squat','smith','Stel de stops in en test het vergrendelen met de lege stang. Laat de stang op je bovenrug rusten, vrij van je nek.','Buig heupen en knieën met je voeten plat. Duw gecontroleerd omhoog en draai de stang terug in de haken.','2 × 8'],
    ['smithsplit','Benen','Smith split squat','Benen en billen','split','smith','Zet de beveiliging net onder je bereik en test de schredestand met de lege stang op je bovenrug.','Zak recht omlaag en duw jezelf via de voorste voet terug. Vergrendel om van stand te wisselen.','2 × 8 per kant'],
    ['smithcalf','Benen','Smith kuitheffen','Kuiten','calf','smith','Stel de veiligheidsstops af en leg de stang op je bovenrug. Begin op de vlakke vloer.','Hef je hielen, pauzeer op je voorvoeten en zak langzaam terug. Houd je knieën los.','2 × 12'],
    ['smithrdl','Benen','Smith Romanian deadlift','Hamstrings en billen','hinge','smithlow','Zet de begrenzers op een passende hoogte en blijf met de stang dicht bij je bovenbenen.','Duw je heupen naar achter met zachte knieën. Stop zodra je rug wil ronden en breng de heupen weer naar voren.','2 × 8'],
    ['smithbench','Borst','Smith bankdrukken','Borst en triceps','bench','smithbench','Zet de bank zo dat de stang boven het midden van je borst beweegt. Stel de stops boven de borst in en vraag een spotter.','Laat de stang langzaam dalen met je polsen recht. Druk omhoog en controleer of beide haken vastzitten.','2 × 8','Smithmachine','bench press'],
    ['smithrow','Rug','Smith bent-over row','Bovenrug en biceps','bent','smithlow','Stel de begrenzers af. Kantel met neutrale rug vanuit je heupen en houd de stang onder de schouders.','Trek naar je onderste ribben. Laat de armen rustig strekken terwijl je rug en heupen stil blijven.','2 × 8']
  ])
  reeks(5,[
    ['backsquat','Benen','Barbell back squat','Bovenbenen en billen','squat','bar','Zet de veiligheidssteunen in het rek net onder je diepte. Leer met een trainer hoe je de stang op de bovenrug uitneemt.','Zet je voeten stabiel en zak tussen je heupen. Duw met beide voeten omhoog en plaats de stang in beide haken.','2 × 6'],
    ['frontsquat','Benen','Front squat','Quadriceps en romp','front','bar','Stel de veiligheidssteunen in. Laat een trainer de positie op de voorkant van je schouders voordoen.','Houd je ellebogen hoog en zak met je hielen op de vloer. Kom recht omhoog met je borst op en leg de stang veilig terug.','2 × 6'],
    ['dead','Benen','Deadlift met halterstang','Billen, hamstrings en rug','dead','barlow','Gebruik een vrij hefplatform en lichte schijven van gelijke hoogte met sluitingen. Stang boven het midden van je voeten.','Buig heupen en knieën, pak de stang en houd je rug neutraal. Duw de vloer weg met de stang dicht langs je lichaam. Zet beheerst neer.','2 × 6','Halterstang en platform','barbell conventioneel'],
    ['trap','Benen','Trap bar deadlift','Billen en bovenbenen','dead','trap','Ga midden in de zeskantige stang staan. Kies de hoge grepen en zet gelijke schijven vast.','Buig knieën en heupen. Duw jezelf via beide voeten rechtop met lange armen en zet de stang gelijkmatig terug.','2 × 6','Trap bar','hex bar'],
    ['flat','Borst','Bankdrukken met halterstang','Borst en triceps','bench','rackbench','Zet een vlakke bank in het rek, gebruik veiligheidssteunen en vraag een spotter. Houd voeten op de vloer en duimen rond de stang.','Laat de stang gecontroleerd richting borstbeen zakken. Druk omhoog zonder stuiteren en leg de stang in beide haken.','2 × 6','Halterrek met stang','bench press barbell'],
    ['ohp','Schouders','Overhead press met stang','Schouders en triceps','ohp','bar','Zet de haken op schouderhoogte en test met een lichte stang. Controleer of boven je voldoende ruimte is.','Druk de stang voor je gezicht langs omhoog zonder achterover te leunen. Laat beheerst naar de bovenborst zakken.','2 × 6',null,'military press'],
    ['landmine','Rug','Landmine row','Middenrug en biceps','bent','landmine','Veranker de stang in een landminevoet. Gebruik een geschikte handgreep, zet de schijven vast en ga schrijlings staan.','Kantel vanuit je heupen met neutrale rug. Trek de greep richting je romp en laat deze rustig zakken.','2 × 8','Landmine'],
    ['ez','Armen','EZ-bar curl','Biceps en onderarmen','rope','ez','Kies een lichte gebogen stang, plaats de sluitingen en pak de schuine delen vast.','Buig de ellebogen zonder je bovenarmen naar voren te zwaaien. Laat de stang beheerst terugzakken.','2 × 10','EZ-stang','ez bar biceps']
  ])
  reeks(6,[
    ['dbbench','Borst','Dumbbell bench press','Borst en triceps','bench','dbbench','Zet de bank vlak en kies gewichten die je zelfstandig veilig kunt neerzetten. Houd je voeten stevig op de vloer.','Druk de gewichten boven je borst en laat ze gecontroleerd naar de zijkant van je borst zakken. Houd je polsen recht.','2 × 8','Dumbbells met bank','bankdrukken'],
    ['dbincline','Borst','Incline dumbbell press','Bovenkant borst','incline','dbincline','Zet de rugsteun licht schuin en controleer de vergrendeling. Laat je schouderbladen op het kussen rusten.','Duw de gewichten omhoog boven je borst. Laat ze langzaam aan weerszijden zakken tot een prettige diepte.','2 × 8','Dumbbells met bank'],
    ['dbrow','Rug','Dumbbell row met steun','Rug en biceps','dbrow','dbrow','Zet een vlakke bank vast en steun er met één hand op. Houd je rug neutraal en je voeten uit elkaar.','Trek het gewicht naar je heup zonder je romp te draaien. Laat je arm rustig strekken en wissel van kant.','2 × 8 per kant','Dumbbells met bank','éénarmig roeien'],
    ['dbraise','Schouders','Dumbbell lateral raise','Zijkant schouders','clatboth','db','Kies twee lichte halters en sta stevig met ontspannen knieën.','Hef beide armen licht gebogen zijwaarts tot maximaal schouderhoogte. Laat ze zonder zwaaien terugzakken.','2 × 10',null,'zijwaarts heffen'],
    ['dbpress','Schouders','Zittende dumbbell press','Schouders en triceps',91,'dbseat','Zet de rugleuning bijna rechtop en controleer de pin. Begin met de gewichten naast je schouders.','Druk de halters recht omhoog terwijl je rug op de steun blijft. Laat beide armen beheerst zakken.','2 × 8','Dumbbells met bank'],
    ['dbhammer','Armen','Afwisselende hammercurl','Biceps en onderarmen','alternate','db','Houd in elke hand een halter met de handpalm naar binnen. Laat je schouders zakken.','Buig één elleboog met je duim omhoog en laat rustig zakken. Wissel na iedere herhaling van arm.','2 × 8 per kant'],
    ['dbsplit','Benen','Bulgaarse split squat','Bovenbenen en billen','bulgarian','dbsplit','Gebruik een lage stabiele bank als steun voor je achterste voet. Oefen eerst zonder gewicht.','Houd de gewichten naast je en zak langzaam recht omlaag. Duw via je voorste voet terug en wissel na de serie.','2 × 6 per kant','Dumbbells met bank','bulgarian split squat'],
    ['dbrdl','Benen','Romanian deadlift met dumbbells','Hamstrings en billen','hinge','db','Houd de halters vóór je benen met beide knieën licht gebogen.','Kantel vanuit je heupen met een neutrale rug en houd de halters dicht bij je benen. Strek je heupen als je rek voelt.','2 × 8',null,'rdl'],
    ['dbwalk','Romp','Farmer’s walk','Grip en romp','carry','db','Maak een rechte loopstrook vrij en pak twee gelijke gewichten met gebogen knieën op.','Loop rustig met korte passen en je romp rechtop. Zet de gewichten met gebogen knieën gecontroleerd neer.','2 × 30 sec',null,'farmers carry'],
    ['dbsquat','Benen','Squat met twee dumbbells','Bovenbenen en billen','dbsquat','db','Houd een halter in elke hand naast je heupen. Kies een stand waarin de halters je knieën niet raken.','Zak tussen je heupen terwijl je knieën de tenen volgen. Duw gecontroleerd omhoog met je hele voet.','2 × 8']
  ])
  reeks(7,[
    ['kbsquat','Benen','Kettlebell goblet squat','Bovenbenen en billen',45,'kb','Houd de zijkanten van het handvat met twee handen dicht bij je borst.','Zak recht tussen je heupen terwijl je hielen contact houden met de vloer. Kom rustig weer omhoog.','2 × 8'],
    ['kbdead','Benen','Kettlebell deadlift','Billen en hamstrings','dead','kb','Zet de kettlebell tussen je voeten. Gebruik een stabiele verhoging als je het handvat anders niet goed bereikt.','Buig heupen en knieën. Pak de greep met twee handen en kom met gestrekte armen rechtop. Zet rustig terug.','2 × 8'],
    ['kbcarry','Romp','Kettlebell suitcase carry','Schuine buikspieren en grip',53,'kb','Maak ruimte om te lopen. Pak een licht gewicht aan één kant vast.','Loop rechtop zonder naar het gewicht te hellen. Zet het neer met gebogen knieën en wissel van kant.','2 × 20 sec per kant',null,'kofferwandeling'],
    ['kbrow','Rug','Kettlebell row','Rug en biceps','bent','kb','Zet één voet voor en steun met je vrije onderarm op je bovenbeen. Houd je rug neutraal.','Trek de kettlebell langs je zij naar je heup en rem de beweging terug. Wissel van kant.','2 × 8 per kant']
  ])
  reeks(8,[
    ['pullup','Rug','Pull-up','Brede rugspier en biceps','hang','barup','Gebruik een vaste optrekstang en een veilige opstap. Kies de machine met ondersteuning als je nog niet beheerst kunt zakken.','Pak de stang bovenhands. Trek je ellebogen naar je zij zonder te zwaaien en laat jezelf rustig zakken.','2 × 4','Optrekstang','optrekken pull up'],
    ['raise','Romp','Knieheffen in de captain’s chair','Buik en heupbuigers','knees','tower','Plaats je onderarmen op de steunen en je rug tegen het kussen. Pak beide handgrepen vast.','Til je knieën zonder zwaaien op richting je buik. Laat beide benen langzaam zakken en stap via de steunen af.','2 × 8','Power tower','vertical knee raise buikspierrek'],
    ['parallel','Armen','Dips op brug','Triceps en borst','dip','bars','Kies stabiele parallelle stangen met een opstap. Gebruik ondersteuning als je jezelf nog niet rustig kunt dragen.','Buig de ellebogen binnen een comfortabele hoek zonder diep weg te zakken. Duw rustig terug met je schouders laag.','2 × 5','Diprek','parallel bars'],
    ['roman','Romp','45° rugbank','Rugstrekkers en billen','roman','roman','Plaats de steun onder je heupplooi en zet je voeten vast. Begin zonder extra gewicht.','Kantel vanuit de heupen naar voren met een neutrale rug. Kom terug tot je romp in lijn staat met je benen.','2 × 8',null,'roman chair hyperextension back extension'],
    ['benchpush','Borst','Schuin opdrukken op bank','Borst en triceps','push','benchpush','Controleer of de bank niet kan schuiven of kantelen. Zet je handen iets breder dan je schouders.','Houd je lichaam in één lijn en breng je borst naar de bank. Duw jezelf terug zonder je heupen te laten zakken.','2 × 8','Vlakke bank','incline push up'],
    ['inverted','Rug','Omgekeerd roeien','Bovenrug en biceps','inv','inv','Gebruik een vaste lage stang die niet kan rollen of loskomen. Zet je voeten stevig neer.','Houd je romp aangespannen en trek je borst richting stang. Laat jezelf beheerst zakken. Maak het lichter door je knieën te buigen.','2 × 8','Lage rekstang','inverted row australian pull up']
  ])
  reeks(2,[
    ['stairs','Conditie','Trapmachine','Bovenbenen en billen','step','stairs','Zoek de stopknop, stap via de vaste treden op en start op de laagste snelheid.','Plaats steeds een hele voet op de volgende trede. Houd de leuning licht vast en laat de trap stoppen voor je afstapt.','5 min',null,'stairmaster stair climber climbmill traploper stepmill'],
    ['recumbent','Conditie','Ligfiets','Benen en conditie','recumbent','recumbent','Verschuif de zitting tot je knie nog iets gebogen is bij het verste pedaal. Controleer de voetbanden.','Houd je rug tegen de leuning en trap gelijkmatig. Bouw de weerstand rustig op en fiets ontspannen uit.','8 min',null,'recumbent bike'],
    ['spin','Conditie','Spinningfiets','Benen en conditie',101,'spin','Stel zadel, stuur en voetbanden af. Test de rem en het doortrappende vliegwiel voor je begint.','Blijf eerst zitten en trap met lichte weerstand in een gelijk ritme. Rem het vliegwiel volledig af voor je afstapt.','8 min',null,'indoor cycling spin bike'],
    ['air','Conditie','Airbike','Armen en benen',101,'air','Stel het zadel zo af dat je knie onderaan licht gebogen blijft. Pak de bewegende handgrepen vast.','Duw en trek rustig mee terwijl je fietst. Vertraag geleidelijk en wacht tot pedalen en grepen stilstaan.','4 min',null,'assault bike fan bike luchtfiets'],
    ['ski','Conditie','SkiErg','Rug, armen en romp','ski','ski','Ga voor de ski-ergometer staan met je voeten op heupbreedte en kies een lichte weerstand.','Start met de handen hoog. Buig licht in knieën en heupen en trek de grepen langs je bovenbenen. Kom terug en laat de koorden rustig oprollen.','4 min',null,'skitrainer concept2 ski erg langlaufen'],
    ['curve','Conditie','Gebogen loopband','Benen en loopritme',100,'curve','Houd de leuningen vast bij het opstappen. Vraag uitleg over het vertragen op deze zelf aangedreven band.','Begin wandelend op het midden. Beweeg iets naar voren om tempo te maken en terug richting midden om af te remmen.','5 min',null,'curved treadmill skillmill'],
    ['armbike','Conditie','Armfiets','Schouders en armen','arm','armbike','Stel de krukas rond schouderhoogte in en zorg dat je elleboog bij de verste greep licht gebogen blijft.','Draai de grepen rond met lage weerstand en ontspannen schouders. Houd je romp tegen de steun.','4 min',null,'handbike upper body ergometer arm ergometer'],
    ['climber','Conditie','Vertical climber','Armen, benen en romp','climb','climb','Stel het bereik af en stap via de vaste steun op. Pak de grepen voordat je begint.','Klim met korte beheerste passen en laat de grepen om en om meebewegen. Vertraag voor het afstappen.','3 min',null,'versaclimber klimtoestel'],
    ['arc','Conditie','Arc trainer','Benen en conditie',102,'arc','Kies een lage helling en houd de vaste grepen vast bij het opstappen.','Beweeg je voeten in de gebogen baan met je voetzolen op de pedalen. Houd de romp rechtop en rem geleidelijk af.','6 min',null,'arctrainer'],
    ['ropemill','Conditie','Eindeloze touwtrainer','Rug, armen en grip','climbrope','rope','Kies lichte weerstand en controleer of het touw vrij loopt. Houd afstand tot de rollen.','Trek hand over hand rustig naar beneden. Wikkel het touw niet rond je handen en laat het gecontroleerd stilvallen.','3 × 20 sec',null,'endless rope ropeflex']
  ])
  reeks(9,[
    ['prowler','Benen','Sled push','Benen en billen','pushsled','prowler','Kies een vrije sleebaan en begin met de lege slee. Pak beide hoge handvatten vast.','Leun vanuit je enkels wat naar voren. Duw de slee met korte gelijkmatige passen en stop ruim voor het einde.','3 × 10 m','Gewichtsslee','prowler slee duwen'],
    ['drag','Benen','Achteruit sleetrekken','Bovenbenen','drag','drag','Controleer de baan achter je en bevestig twee geschikte trekbanden aan de slee.','Houd de banden strak en stap rustig achteruit met kleine passen. Houd je romp recht en controleer de baan tussendoor.','3 × 10 m','Gewichtsslee','sled drag'],
    ['trx','Rug','Roeien aan suspension trainer','Middenrug en armen','lean','trx','Controleer het anker en zet beide banden even lang. Begin bijna rechtop met je voeten op een stroeve vloer.','Leun als één geheel naar achter en trek de grepen naar je ribben. Laat je armen langzaam weer strekken.','2 × 8','Suspension trainer','trx row ringen'],
    ['trxleg','Benen','Squat met ophangbanden','Benen en balans','supported','trx','Test het vaste anker en stel de twee banden op gelijke lengte in. Houd lichte spanning op de banden.','Ga naar achter zitten met je hielen op de vloer. Duw jezelf met je benen omhoog en gebruik de banden alleen als steun.','2 × 10','Suspension trainer','trx squat'],
    ['battle','Conditie','Battle ropes','Schouders en conditie','waves','waves','Controleer het anker en maak de ruimte rond beide touwen vrij. Pak de uiteinden met losse polsen vast.','Buig je knieën een beetje en maak afwisselend kleine golven met beide armen. Houd je romp rustig.','3 × 15 sec',null,'battleropes touwen'],
    ['box','Benen','Step-up op plyobox','Bovenbenen en billen','step','box','Gebruik een lage, stabiele box met antislip en genoeg ruimte om af te stappen.','Plaats je hele voet op de box. Duw jezelf via het bovenste been omhoog en stap rustig terug. Wissel van startbeen.','2 × 8 per kant',null,'step up opstappen']
  ])
  // Een schema verwijst naar sleutels zodat wijzigingen in het aanbod meteen opvallen.
  for(const [naam,sleutels] of [
    ['Start op de toestellen','recumbent legpress chest pulldown'],
    ['Korte beenronde','extension curl calf'],
    ['Duwen en trekken','chest row shoulder lowlat'],
    ['Bovenlichaam met steun','upper rowhigh lateral triext biceps'],
    ['Billen en heupen','glute abductor adductor thrust'],
    ['Achterkant benen','prone thrust roman standcalf'],
    ['Voorzijde benen','bike hack extension standcalf'],
    ['Romp met machines','crunch rotate lower'],
    ['Optrekken en dippen met hulp','assist assistdip row'],
    ['Schijven • bovenlichaam','isopress isohigh isoover isolow'],
    ['Schijven • onderlichaam','sled thrust standcurl calfpress'],
    ['Schijven • rug en armen','tbar isohigh preacher'],
    ['Eén kabel • bovenlichaam','cpress crow facepull pushdown rope'],
    ['Eén kabel • benen','pullthrough ckick cabduct'],
    ['Eén kabel • romp','pallof chop abrope'],
    ['Eén kabel • rug en armen','halfkneel straight cablecurl overtri'],
    ['Dubbele kabel • borst en schouders','flyc rear lowfly'],
    ['Smithmachine • hele lichaam','smithsquat smithbench smithrow smithcalf'],
    ['Smithmachine • benen','smithsplit smithrdl smithcalf'],
    ['In het halterrek','backsquat flat ohp'],
    ['Haltertraining met accessoires','dead landmine ez'],
    ['Dumbbells zonder bank','dbsquat dbrdl dbraise dbhammer dbwalk'],
    ['Dumbbells met bank','dbsplit dbbench dbrow dbpress'],
    ['Kettlebell • hele lichaam','kbsquat kbrow kbdead kbcarry'],
    ['Rekken en banken','pullup benchpush roman raise'],
    ['Buiten de machines','inverted parallel box kbcarry'],
    ['Functionele ronde','trxleg trx prowler battle'],
    ['Op de sleebaan','prowler drag dbwalk'],
    ['Roeien en skiën','erg ski'],
    ['Cardio op de fiets','recumbent air spin'],
    ['Klimmen en stappen','treadmill stairs climber'],
    ['Zittende cardio','recumbent armbike'],
    ['Rustig op gang','bike cross treadmill'],
    ['Conditie met touwen','ski ropemill battle'],
    ['Korte krachtpauze','dbsquat dbhammer dbwalk'],
    ['Rondje met één bank','benchpush dbrow dbsplit']
  ])gymSchema(naam,...sleutels.split(' '))
  for(const [name,ids] of [
    ['Starten zonder springen',[16,0,5,17,6]],['Rustig op de mat',[40,11,49,12,13,47,41]],
    ['Staand met één gewicht',[45,53,46]],['Pauze aan je bureau',[61,63,60,64]],
    ['Balans en coördinatie',[16,72,73,25,79]],['Band en mat',[68,67,69,71,40]]
  ])presets.push({name,ids})
}
