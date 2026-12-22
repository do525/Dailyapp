'use strict'
// Afgeronde rekenwaarden voor de ingrediënten van de meegeleverde recepten.
// Droge granen/pasta tenzij "gekookt" erbij staat. Portiegewichten, merk,
// vetgehalte en achtergebleven bakolie kunnen het resultaat beïnvloeden.
const kcalWaarden=new Map()
function voegWaardenToe(eenheid,regels){
  for(const regel of regels.trim().split('\n')){
    const [waarde,...namen]=regel.split('|')
    for(const naam of namen)kcalWaarden.set(eenheid+naam,Number(waarde))
  }
}
voegWaardenToe('g ',`
77|aardappelen|krieltjes|kruimige aardappelen
32|aardbeien|bevroren aardbeien
50|ananas|ananasblokjes|verse ananas
17|andijvie
355|basmatirijst|jasmijnrijst|langkorrelrijst|paellarijst|rijst|risottorijst
89|bevroren banaanplakjes
57|blauwe bessen|bevroren blauwe bessen|verse blauwe bessen
60|bevroren mangoblokjes|mangoblokjes
39|bevroren perzikstukjes
135|biefstuk
342|bloem
25|bloemkool
38|boerenkool|gesneden boerenkool
740|boter
34|broccoli
22|champignons|kastanjechampignons
403|cheddar
18|cherrytomaten|tomaten
486|chiazaad
360|couscous
78|diepvrieserwten
69|druiven|groene druiven
355|farfalle|fusilli|lasagnebladen|macaroni|orzo|pasta|penne|spaghetti
265|feta
52|frambozen
241|gedroogde abrikozen
43|gekookte bieten
92|gekookte gepelde garnalen
116|gekookte groene linzen|gekookte linzen
127|gekookte kidneybonen
145|gekookte kikkererwten
90|gekookte mais|mais
115|gekookte witte bonen
132|gekookte zwarte bonen
365|geraspte kaas|jonge kaas
115|griekse yoghurt
20|groene asperges
375|havermout
95|huttenkase
23|jonge spinazie|spinazie|thaise basilicum
82|kabeljauwfilet
160|kipdijfilet
110|kipfilet
65|kwark
265|lamsgehakt
250|mozzarella
155|naturel aardappelgnocchi
390|naturel bladerdeeg
160|naturel kipgehakt
365|naturel paneermeel
255|naturel pizzadeeg
355|naturel ramennoedels
125|naturel tofu
495|naturel tortillachips
145|ontpitte olijven
390|oude kaas
405|parmezaanse kaas
30|passata
36|peterselie
375|pofmais
26|pompoen|pompoenblokjes
368|quinoa
85|rauwe gepelde garnalen
165|ricotta
360|rijstnoedels|rijstvermicelli
31|rode kool|sperziebonen
350|rode linzen
240|roomkaas
299|rozijnen
220|rundergehakt
360|snelkookpolenta
24|spitskool|witte kool
22|tomatenblokjes
21|veldsla
30|watermeloen
38|wortel|wortels
55|yoghurt
86|zoete aardappel
130|zure room`)
voegWaardenToe('ml ',`
0|heet water|water
47|melk
300|room
55|yoghurt`)
// kcal per lepel of per stuk, inclusief een gebruikelijke portiegrootte.
voegWaardenToe('el ',`
2|appelazijn|rijstazijn|wijnazijn|wittewijnazijn
34|bloem
74|boter
22|cacao
3|citroensap|limoensap
61|honing
7|melk
90|olie|olijfolie|zonnebloemolie
9|sojasaus
50|suiker
13|tomatenpuree
0|water
8|yoghurt`)
voegWaardenToe('tl ',`
8|cacao|komijn|kurkuma
6|chilipoeder|gedroogde oregano|gemalen koriander|gerookt paprikapoeder|kaneel|paprikapoeder
3|chilivlokken|oregano|tijm
1|citroenrasp|citroensap
21|honing
12|maizena|poedersuiker
40|olijfolie
16|suiker`)
voegWaardenToe('',`
80|appel|appels
65|aubergine|aubergines
240|avocado|avocados
120|banaan|bananen|rijpe bananen
0.3|blaadjes basilicum|blaadjes munt|blaadjes salie|sprieten bieslook
2|blaadjes sla
22|bolletjes mozzarella
6|bosui|bosuitjes
3|cherrytomaten
16|citroen
4|cm gember|cm verse gember
45|courgette|courgettes
135|dunne kipfilets
375|dunne naturel pizzabodems
72|ei|eieren
38|gele paprika|paprika|paprikas|rode paprika|rode paprikas
175|grote aardappelen
90|grote aubergine
195|grote naturel tortillas|grote tarwetortillas|grote tortillas
48|grote paprikas
225|grote pitabroodjes
50|grote ui
215|grote zoete aardappelen
123|kabeljauwfilets van 150 g
320|kippenbouten
45|kiwis
60|kleine maistortillas|maistortilla
95|kleine tortillas
20|kleine ui
40|komkommer
11|limoen
145|mango
12|mini-paprikas
170|naturel hamburgerbroodjes
150|naturel pitabroodjes|pitabroodjes
145|naturel tortillas|tortillas
35|paksoi
17|passievruchten
90|peer|peren
55|perziken
80|plakken cheddar
18|portobellos
55|prei|preien
30|pruimen
2|radijzen
32|rijstvellen
5|rode peper
35|rode ui|rode uien|ui|uien
70|sinaasappel|sinaasappels
15|sjalot
85|sneetjes brood|sneetjes volkorenbrood|sneetjes witbrood
0|snuf chilivlokken|snuf peper|snuf saffraan|snuf zout
7|stengels bleekselderij
1|takjes dille|takjes koriander|takjes peterselie|takjes rozemarijn|takjes tijm
5|teen knoflook|tenen knoflook
15|tomaat|tomaten
35|vleestomaten
34|wortel|wortels
290|zalmfilets van 140 g
155|zoete aardappelen`)
function receptEnergie(x){
  if(x.kcal!=null)return {waarde:x.kcal,schatting:false}
  let totaal=0
  const regels=[]
  for(const item of ingredients(x,1)){
    const naam=plainSearch(item.name).replace(/['’]/g,'').replace(/\s+/g,' ')
    const factor=kcalWaarden.get(naam)
    if(factor==null||item.qty==null&&factor!==0)return null
    const kcal=(item.qty||0)*factor/(/^(g|ml) /.test(naam)?100:1)
    totaal+=kcal
    regels.push([itemLabel(item),Math.round(kcal)])
  }
  if(!regels.length)return null
  return {waarde:Math.round(totaal),schatting:true,regels}
}
