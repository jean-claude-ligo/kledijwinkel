/* ===== KLEDING =====
   Dit bestand wordt gebruikt door de oefeningen (index.html) én de webshop (webshop.html).
   Nieuwe foto? Upload hem in de map "img" en zet de kleur hieronder bij "kleuren".

   AFBEELDINGEN: in de map "img", naam = woord-kleur, bv. img/trui-rood.jpg
   .jpg .jpeg .png .webp .avif mogen. Kleine letters, geen spaties.
   Optioneel: img/verkoper.png (persoon in de winkel) en img/ligo-logo.svg of .png (logo bovenaan).

   w       : het woord, zoals in de bestandsnaam van de foto's (img/sok-zwart.jpg).
             Gebruik de-woorden (de verkoper zegt "Past de ...?").
   zeg     : (optioneel) het woord dat de cursisten zeggen en horen, als dat anders is dan w.
   meervoud: true als "zeg" een meervoud is: "Ik zoek sokken", "Waar zijn de sokken?", "Passen de sokken?"
   mv      : meervoud (voor de knoppen in de webshop).
   kleuren : kleuren waarvan er een foto is (precies zoals in de bestandsnaam).
   prijzen : mogelijke prijzen in euro.
   maten   : de maten die je in de webshop kunt kiezen.
   alt     : woorden die de spraakherkenning soms hoort in plaats van het juiste woord. */
const MATEN_KLEDING=["34","36","38","40","42","44","46","48"];
const ITEMS=[
 {w:"sok",   mv:"sokken",  zeg:"sokken", meervoud:true, kleuren:["zwart","geel","blauw","roze"], prijzen:[3,4,5], maten:["35-38","39-42","43-46"], alt:["sokke","socken","zokken","zokke"]},
 {w:"trui",  mv:"truien",  kleuren:["rood","groen","geel","grijs"],   prijzen:[20,25,30,35], maten:MATEN_KLEDING,                   alt:["truij","truy"]},
 {w:"broek", mv:"broeken", kleuren:["blauw","groen","paars","rood"],  prijzen:[25,30,40],    maten:MATEN_KLEDING,                   alt:["broeke","broeck"]},
 {w:"jurk",  mv:"jurken",  kleuren:["blauw","groen","zwart","wit"],   prijzen:[30,40,45,50], maten:MATEN_KLEDING,                   alt:["jurrk","yurk"]},
 {w:"rok",   mv:"rokken",  kleuren:["blauw","roze","bruin","groen"],  prijzen:[20,25,30],    maten:MATEN_KLEDING,                   alt:["rock","rog","rook","roc"]},
 {w:"riem",  mv:"riemen",  kleuren:["bruin","wit","zwart","blauw"],   prijzen:[10,12,15],    maten:["80","85","90","95","100","105"], alt:["rieme","riehm"]},
 {w:"jas",   mv:"jassen",  kleuren:["grijs","zwart","groen","rood"],  prijzen:[35,40,45,50], maten:MATEN_KLEDING,                   alt:["jazz","jaz","jass"]},
 {w:"bloes", mv:"bloezen", kleuren:["wit","zwart","paars","rood"],  prijzen:[20,25,30,35], maten:MATEN_KLEDING,                   alt:["blouse","bloese","bloeze","blous"]}
];
// kleur -> vorm met -e ("een rode trui"). Nieuwe kleur? Voeg ze hier toe.
const KLEUR_E={zwart:"zwarte",geel:"gele",rood:"rode",groen:"groene",blauw:"blauwe",paars:"paarse",
 roze:"roze",bruin:"bruine",wit:"witte",grijs:"grijze",oranje:"oranje",beige:"beige",goud:"gouden",zilver:"zilveren"};
const IMG_DIR="img/";
const EXTS=["jpg","jpeg","png","webp","avif"];
