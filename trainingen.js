'use strict'
// Bestaande oefeningnummers blijven gelijk voor favorieten, schema's en afspraken.
// Houding per oefening in dezelfde volgorde als in houdingen.js.
const sportUitbreiding=[
  ['Benen','Roemeense deadlift','2 × 8','Gewichten','Houd twee lichte gewichten voor je benen. Buig je knieën een beetje en schuif je heupen naar achteren. Laat de gewichten dicht langs je benen zakken tot je de achterkant van je bovenbenen voelt. Houd je rug lang en kom rustig terug.',
    [193,83,140,104,161,134,157,164,193,111,193,138,150,132,144,163,181,110,180,136],{head:[215,73]}],
  ['Benen','Goblet squat','2 × 8','Gewichten','Houd één licht gewicht met twee handen dicht tegen je borst. Zak tussen je heupen alsof je gaat zitten. Houd je hielen op de vloer en duw jezelf weer omhoog.',
    [173,68,142,116,194,122,183,164,196,98,204,72,177,116,162,162,185,94,200,69],{head:[182,46],single:true}],
  ['Benen','Split squat','2 × 6 per kant','Zonder materiaal','Ga in een ruime schredestand staan. Houd beide voeten op hun plek en laat je achterste knie naar de grond zakken. Duw met de voorste voet terug omhoog. Wissel na de serie van been.',
    [161,63,156,111,205,118,204,164,191,85,158,105,143,154,96,152,130,86,149,102]],
  ['Benen','Schelp in zijlig','2 × 10 per kant','Zonder materiaal','Lig op je zij met je knieën gebogen en je hoofd gesteund op je arm. Houd je voeten tegen elkaar en til de bovenste knie op. Houd je bekken stil. Sluit je knieën en wissel na de serie van kant.',
    [107,146,164,148,204,108,235,156,143,125,166,143,203,156,235,159,73,162,52,157],{head:[80,142],floor:true}],
  ['Benen','Staande hamstringcurl','2 × 8 per kant','Muur','Steun met je handen tegen de muur en houd beide knieën naast elkaar. Buig één knie tot je hiel naar je zitvlak beweegt. Houd de voorkant van je heup stil en laat je voet rustig zakken.',
    [164,61,155,105,158,137,123,128,196,65,227,63,153,135,150,164,192,60,225,57],{wall:true}],
  ['Benen','Heupbrug op één been','2 × 6 per kant','Zonder materiaal','Lig op je rug met gebogen knieën. Houd één knie boven de heup en zet de andere voet stevig neer. Til je heupen op zonder je bekken te draaien en laat ze langzaam zakken. Wissel van been.',
    [91,155,149,128,161,76,210,77,120,164,161,164,201,101,225,160,119,150,156,152],{head:[65,150],floor:true}],
  ['Bovenlichaam','Hammercurl','2 × 10','Gewichten','Houd twee lichte gewichten vast met je duimen naar voren. Laat je ellebogen bij je zij en breng de gewichten richting je schouders. Houd je polsen recht en laat rustig zakken.',
    [160,65,160,107,180,136,183,165,190,94,194,61,141,136,138,165,130,94,127,62],{front:true}],
  ['Bovenlichaam','Omgekeerde fly','2 × 8','Gewichten','Buig je knieën licht en kantel vanuit de heupen naar voren. Laat twee lichte gewichten onder de schouders hangen. Beweeg je armen met licht gebogen ellebogen uit elkaar. Knijp je schouderbladen zacht samen en laat zakken.',
    [160,85,160,113,186,133,187,165,206,91,238,106,134,133,133,165,114,91,82,106],{front:true}],
  ['Bovenlichaam','Pullover op de mat','2 × 8','Gewichten','Lig op je rug met je voeten op de grond en houd één licht gewicht met beide handen boven je borst. Beweeg je armen met licht gebogen ellebogen naar achteren zolang je rug ontspannen op de mat blijft. Breng je handen boven je borst terug.',
    [110,153,167,154,207,112,239,163,88,124,62,104,197,111,224,158,87,119,59,101],{head:[84,150],floor:true,single:true}],
  ['Romp','Kofferwandeling','2 × 25 sec per kant','Gewichten','Pak een licht gewicht in één hand. Wandel met korte, rustige stappen en blijf rechtop zonder naar één kant te leunen. Draai rustig om, zet het gewicht neer en wissel van hand.',
    [160,62,160,104,182,132,184,164,188,93,191,125,136,133,127,158,129,84,119,101],{front:true,single:true}],
  ['Bovenlichaam','Voorwaarts heffen','2 × 8','Gewichten','Houd in iedere hand een licht gewicht voor je bovenbenen. Til je armen rustig voor je uit tot maximaal schouderhoogte. Houd je romp stil en beweeg gecontroleerd omlaag.',
    [156,63,155,105,160,137,159,164,189,63,221,64,147,134,144,163,186,55,216,54]],
  ['Bovenlichaam','Handpalmen samen drukken','3 × 15 sec','Zonder materiaal','Sta rechtop. Plaats je handpalmen op borsthoogte tegen elkaar met je ellebogen naar buiten. Druk je handen rustig tegen elkaar en adem door. Ontspan tussen de rondes.',
    [160,64,160,107,180,135,185,165,201,91,163,79,140,135,135,165,119,91,157,79],{front:true}],
  ['Romp','Schouder aantikken in plank','2 × 6 per kant','Zonder materiaal','Begin in een hoge plank met je voeten iets uit elkaar. Verplaats je gewicht naar één hand en tik met de andere hand je tegenoverliggende schouder aan. Zet terug en wissel. Steun op je knieën voor een lichtere versie.',
    [203,99,148,117,96,139,56,163,189,132,198,103,103,135,65,158,209,131,212,164],{head:[226,100],floor:true}],
  ['Romp','Omgekeerde tafel','3 × 12 sec','Zonder materiaal','Zit met gebogen knieën. Plaats je handen achter je op de grond, vingers in een comfortabele richting. Duw via je handen en voeten en til je heupen rustig op. Houd je nek lang en zak beheerst terug.',
    [100,102,158,104,212,106,220,163,99,134,95,164,198,104,206,160,110,131,107,160],{head:[82,85],floor:true}],
  ['Romp','Berenhouding','3 × 15 sec','Zonder materiaal','Steun op handen en knieën met je handen onder je schouders. Zet je tenen op de vloer en til je knieën een paar centimeter op. Houd je rug lang en adem rustig door. Zet je knieën weer neer.',
    [197,99,140,100,141,149,91,161,202,130,202,164,129,145,78,158,189,131,186,161],{head:[219,104],floor:true}],
  ['Romp','Kruislings knie en elleboog','2 × 8 per kant','Zonder materiaal','Ga rechtop staan met je handen bij je slapen. Til één knie op en draai de tegenoverliggende schouder rustig richting de knie. Kom terug in het midden en wissel links en rechts af.',
    [150,70,160,110,177,89,202,128,186,86,164,51,141,137,139,164,109,66,133,48],{front:true}],
  ['Stoel','Knie strekken op een stoel','2 × 8 per been','Stoel','Zit rechtop op een stevige stoel zonder wielen. Strek één knie en trek je tenen naar je toe. Houd twee tellen vast en laat je voet zakken. Herhaal met het andere been.',
    [131,65,130,111,183,113,236,117,145,89,168,108,177,115,180,164,124,91,147,109],{chair:true}],
  ['Stoel','Zittend marcheren','3 × 30 sec','Stoel','Zit op een stevige stoel met beide voeten plat op de vloer. Til je knieën om de beurt op. Laat je armen tegengesteld meebewegen en houd je rug recht.',
    [131,65,130,111,178,91,191,139,149,87,171,67,179,115,181,164,113,92,98,108],{chair:true}],
  ['Stoel','Van hiel naar teen','2 × 12','Stoel','Zit op een stevige stoel met je knieën recht boven de enkels. Til beide hielen op terwijl je voorvoeten blijven staan. Zet de hielen terug en til je voorvoeten op. Wissel rustig af.',
    [131,64,130,111,182,114,185,156,145,90,170,108,172,111,173,156,128,91,151,108],{chair:true,toes:true}],
  ['Stoel','Borst openen op een stoel','3 × 15 sec','Stoel','Zit vooraan op een stevige stoel met je voeten plat op de vloer. Reik met beide armen schuin naar achteren en draai je handpalmen naar buiten. Breng je borst een beetje omhoog en adem rustig door.',
    [135,63,130,111,183,115,185,164,104,83,78,101,172,115,170,164,102,74,72,86],{chair:true}],
  ['Stoel','Zittend zijwaarts reiken','2 × 6 per kant','Stoel','Zit rechtop met je voeten uit elkaar. Reik met één arm schuin omhoog en buig een beetje opzij. Houd beide zitbotten op de stoel en keer terug naar het midden. Wissel van kant.',
    [176,65,159,110,188,127,190,164,204,93,194,119,131,127,130,164,172,31,204,18],{chair:true,front:true,head:[187,45]}],
  ['Stoel','Zittend boksen','3 × 20 sec','Stoel','Zit stevig met je voeten op de vloer. Houd je vuisten voor je borst en stoot om de beurt naar voren. Houd je ellebogen soepel en breng je hand telkens helemaal terug.',
    [138,65,130,111,183,115,185,164,173,65,206,61,172,115,170,164,156,93,171,71],{chair:true}],
  ['Benen','Zijstappen met miniband','2 × 6 stappen per kant','Elastiek','Plaats een lichte lusband boven je knieën. Buig je knieën een beetje en stap opzij. Volg met de andere voet en houd de band licht op spanning. Keer de richting om.',
    [160,72,160,114,194,134,216,163,192,94,166,78,128,135,115,165,128,94,154,78],{front:true,band:[128,129,193,129]}],
  ['Bovenlichaam','Zittend roeien met elastiek','2 × 10','Elastiek','Zit met licht gebogen knieën en leg het midden van een lange band stevig om het midden van beide schoenzolen. Houd je tenen omhoog. Trek de uiteinden richting je middel en beweeg je ellebogen langs je zij naar achteren. Laat rustig terugveren.',
    [102,93,110,148,173,129,231,154,81,124,118,126,168,132,223,150,84,116,116,119],{floor:true,band:[118,126,242,152,116,119]}],
  ['Bovenlichaam','Elastiek uit elkaar trekken','2 × 8','Elastiek','Houd een lichte band met beide handen voor je borst. Trek je handen uit elkaar met je ellebogen licht gebogen. Houd je schouders laag en laat je armen rustig weer naar voren komen.',
    [160,65,160,107,180,136,185,165,207,71,237,76,140,136,135,165,113,71,83,76],{front:true,band:[83,76,237,76]}],
  ['Benen','Heupbrug met miniband','2 × 10','Elastiek','Plaats een lusband boven je knieën en ga op je rug liggen. Zet je voeten plat en houd je knieën boven je voeten tegen de spanning van de band in. Til je heupen op, pauzeer kort en zak langzaam.',
    [94,155,150,132,211,110,237,161,121,164,155,164,184,97,208,156,119,149,150,151],{head:[68,150],floor:true,band:[174,106,202,120]}],
  ['Bovenlichaam','Bicepscurl met elastiek','2 × 10','Elastiek','Sta met beide voeten op het midden van een lange band en houd een uiteinde in elke hand. Houd je ellebogen aan je zij en buig je armen. Laat je handen langzaam zakken tot de startpositie.',
    [160,63,160,107,180,136,185,165,191,93,198,62,140,136,135,165,129,93,122,62],{front:true,band:[122,62,129,171,192,171,198,62]}],
  ['Bovenlichaam','Buitenwaarts draaien met band','2 × 8','Elastiek','Houd een lichte band voor je buik. Buig de ellebogen in een rechte hoek en houd ze bij je zij. Beweeg beide handen rustig naar buiten terwijl je polsen recht blijven. Ga langzaam terug.',
    [160,61,160,107,178,136,181,165,186,93,213,94,142,136,139,165,134,93,107,94],{front:true,band:[107,94,213,94]}],
  ['Balans','Op één lijn lopen','2 × 8 stappen','Muur','Loop langs een muur waar je zo nodig steun vindt. Zet de hiel van je voorste voet vlak voor de tenen van je achterste voet. Kijk recht vooruit en zet kleine, trage stappen.',
    [160,62,160,106,169,134,178,165,204,72,226,76,152,136,151,162,118,72,90,82],{front:true,wall:true}],
  ['Balans','Klok aantikken','2 × 3 rondes per kant','Muur','Sta naast een muur en houd je standbeen soepel. Tik met de andere tenen voor je, naast je en achter je op de grond. Keer telkens terug naar het midden. Wissel van standbeen.',
    [163,65,160,109,179,137,176,165,205,68,226,65,115,129,87,163,124,76,102,95],{front:true,wall:true}],
  ['Mobiliteit','Draad door de naald','5 per kant','Zonder materiaal','Begin op handen en knieën. Schuif je rechterarm onder je linkerarm door en draai rustig je bovenrug mee. Laat je schouder richting de mat bewegen. Duw met je linkerhand terug en wissel.',
    [187,139,136,107,136,161,86,163,159,154,122,161,126,155,79,158,212,126,240,162],{head:[209,147],floor:true}],
  ['Mobiliteit','Kuitrek tegen de muur','2 × 20 sec per been','Muur','Zet je handen tegen een muur. Stap met één voet naar achteren en houd beide voeten naar voren. Buig de voorste knie en houd de achterste hiel op de grond. Wissel van been.',
    [169,66,141,108,185,129,177,164,199,67,226,64,111,137,80,164,196,59,226,56],{wall:true,head:[182,46]}],
  ['Conditie','Snelle zijpassen','3 × 20 sec','Zonder materiaal','Buig je knieën licht. Zet twee snelle passen opzij en tik de vloer voor je aan met je voet. Ga met twee passen terug. Blijf laag en houd je voeten uit elkaar.',
    [145,81,151,122,185,140,217,164,187,96,207,79,112,134,96,164,114,106,140,87],{front:true}],
  ['Conditie','Springtouw zonder touw','3 × 15 sec','Zonder materiaal','Houd je ellebogen bij je zij en maak kleine cirkels met je polsen. Veer met beide voeten net van de vloer en land zacht met losse knieën. Je kunt ook afwisselend de hielen optillen.',
    [160,51,160,96,175,125,171,150,190,81,212,102,145,125,149,150,130,81,108,102],{front:true}],
  ['Conditie','Uitlopen op je handen','2 × 4','Zonder materiaal','Buig vanuit je heupen en buig je knieën tot je handen op de grond komen. Loop op je handen naar voren tot een hoge plank. Loop beheerst terug, buig je knieën en kom weer staan.',
    [190,104,138,77,105,118,79,164,207,132,221,164,111,121,91,161,185,138,189,164],{head:[211,109],floor:true}],
  ['Conditie','Kniehef met zijstap','3 × 30 sec','Zonder materiaal','Stap naar rechts en til je linkerknie op terwijl je beide handen richting de knie trekt. Stap vervolgens naar links en hef je rechterknie. Houd een gelijkmatig tempo en wissel door.',
    [170,66,166,109,189,136,192,165,189,92,158,106,135,110,115,147,124,89,139,102],{front:true}]
]
for(const [group,name,reps,material,steps,coords,art={}] of sportUitbreiding){
  moves.push({group,name,reps,material,steps,art})
  poses.push(coords)
}
function equipment(id){
  if(moves[id].material)return moves[id].material
  if([8,27,28,29,30,31].includes(id))return 'Gewichten'
  if([2,4,5,9,24,25].includes(id))return 'Muur'
  if(id===23)return 'Traptrede'
  if(id===0)return 'Stoel'
  return 'Zonder materiaal'
}
const gearOptions=['Zonder materiaal','Stoel','Gewichten','Elastiek','Muur','Traptrede']
let equipmentFilter=''
const newOrder=[45,61,68,58,72,76,75,47,50,59,62,66,77,46,71,64,54,57,79,67,48,53,60,56,73,44,55,65,70,49,78,63,51,74,52,69]
const oldOrder=sportOrder.splice(0)
oldOrder.forEach((id,i)=>{
  if(i<newOrder.length)sportOrder.push(newOrder[i])
  sportOrder.push(id)
})
presets.push(
  {name:'Bewegen op de stoel',ids:[61,62,60,65,63,64]},
  {name:'Miniband voor de benen',ids:[16,66,69,47,41]},
  {name:'Rug en armen met elastiek',ids:[7,68,67,71,70,43]},
  {name:'Kracht met twee dumbbells',ids:[16,44,50,28,54,51,53]},
  {name:'Kracht met één gewicht',ids:[7,45,52,53,43]},
  {name:'Evenwicht aan de muur',ids:[16,72,73,48,24,75]},
  {name:'Conditie op tempo',ids:[16,76,77,59,79,17]},
  {name:'Romp en schouders',ids:[7,55,56,58,57,74]},
  {name:'Heupen en billen',ids:[16,46,47,49,42]},
  {name:'Bovenrug losmaken',ids:[7,6,40,74,41]},
  {name:'Kracht en conditie',ids:[16,78,26,76,58,79,40]}
)
