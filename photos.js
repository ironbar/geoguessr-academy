const photos=[
["Lisbon_calcada.jpg", "c/c6", "Lusitana", "by-sa/3.0"],
["Panots_de_Barcelona.jpg", "3/33", "Francesc.bonnin", "zero"],
["Uluru_Australia.jpg", "d/d9", "Kate Branch", "by-sa/4.0"],
["Milford_Sound_Mitre_Peak.JPG", "d/d9", "MurielBendel", "by-sa/4.0"],
["MiyajimaTorii.jpg", "2/21", "Fg2", "pd"],
["Bukchon_Hanok_Village.jpg", "3/37", "Penmerahpenbiru", "by-sa/3.0"],
["KinderdijkWindmills.jpg", "f/f6", "Willard84", "by/3.0"],
["Colours_and_Gables_of_Bruges.jpg", "e/e1", "Simo.Albo80", "by-sa/4.0"],
["Peru_Machu_Picchu.jpg", "3/3a", "Entropy1963", "pd"],
["Salar_de_Uyuni-Bolivia.jpg", "3/32", "Yanela12", "by-sa/4.0"],
["I_trulli_di_Alberobello.jpg", "1/1e", "Vasilios Vlachopoulos", "by-sa/4.0"],
["Blue-dome-Santorini.JPG", "0/0a", "Hhss8228", "by/3.0"],
["ThaiBangkokWatArun.jpg", "d/dc", "Ziegler175", "by-sa/3.0"],
["Angkor_Wat_.jpg", "9/9a", "Köksalkarul", "by-sa/3.0"],
]
const duels=rows(`
Portugal|Mosaic paving|Look at the pavement in Lisbon. Small contrasting pieces of stone form a pattern, unlike the larger cast tiles common in Barcelona.|A pavement made of small contrasting stone blocks
Spain|Cast paving tiles|These Barcelona panots are repeated square paving tiles. Compare their regular seams with the much smaller blocks in Lisbon.|Square patterned pavement tiles from the Eixample
Australia|Red sandstone|Uluru rises abruptly above the arid plain in central Australia. Focus on the rounded rock and the dry surroundings.|A huge rounded sandstone outcrop in an arid red plain
New Zealand|Steep fjord|Mitre Peak rises sharply out of Milford Sound. The steep glacial valley and wet slopes fit the southwest of the South Island.|A steep glacial inlet under Mitre Peak
Japan|Shrine gate|The projecting crossbar of the torii at Itsukushima Shrine is a strong Japanese clue. A red structure alone would be weak evidence.|A freestanding torii standing in tidal water
South Korea|Hanok rooftops|Look for the tiled roofs and curved eaves of Bukchon in Seoul. Roofs overlap across East Asia, so check for Hangul too.|A traditional hanok district with tiled roofs
Netherlands|Drainage mills|The mills at Kinderdijk lifted water out of polders. Look for the cluster of mills and low, flat surroundings.|A line of drainage windmills in low-lying polders
Belgium|Market façades|These colourful gabled houses are in Bruges. Similar gables occur in Dutch towns, so treat the façade alone as a weak clue.|A row of colourful historic market façades in West Flanders
Peru|Inca terraces|Look for stone ruins and terraces high in the steep, green Andes. This is Machu Picchu in Peru.|A green Andean ridge with Inca ruins
Bolivia|Salt flat|The open white surface belongs to Salar de Uyuni in southwest Bolivia. Salt flats also exist across the border in Chile.|A huge white salt flat in the Altiplano
Italy|Stone cones|The trulli of Alberobello have distinctive conical roofs made of stacked limestone, a strong clue for Puglia.|Whitewashed houses capped by stacked limestone cones
Greece|Blue dome|The rounded blue church dome against whitewashed architecture is characteristic of Oia on Santorini.|A Cycladic church with a blue dome
Thailand|Temple spire|Wat Arun in Bangkok has a tall decorated central prang. Its Khmer influence makes the comparison with Cambodia useful.|An ornate riverside prang with a single dominant spire
Cambodia|Temple towers|Angkor Wat near Siem Reap has a cluster of lotus-bud towers. Compare its broad temple complex with Wat Arun’s dominant spire.|A broad Khmer complex with lotus-bud towers
`)
function photoCredit(i){
 const [name,,who,l]=photos[i]
 const license=l==='pd'?'Public domain':l==='zero'?'<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>':'<a href="https://creativecommons.org/licenses/'+l+'/">CC '+l.replace('/',' ').toUpperCase()+'</a>'
 return '<small><a href="https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name)+'" target="_blank" rel="noopener">'+name.replaceAll('_',' ')+'</a> · '+who+' · '+license+'</small>'
}
function duelCard(row,i){
 const [s,tag,t,alt]=row
 const [name,path]=photos[i]
 const suffix=path+'/'+encodeURIComponent(name)
 const base='https://upload.wikimedia.org/wikipedia/commons/'
 const pic='<div class="photo"><img referrerpolicy="no-referrer" src="'+base+'thumb/'+suffix+'/960px-'+encodeURIComponent(name)+'" data-backup="'+base+suffix+'" alt="Location for comparison"><div hidden>'+alt+'</div><b hidden>'+tag+'</b></div>'
 return card(8,i,'Photo duel','Where was this photo taken?',s,t,[s,duels[i^1][0]],pic,{photo:i,country:s,group:'Photography'})
}
function watchPhoto(root){
 const img=root.querySelector('img')
 if(!img)return
 const fail=()=>{
  if(img.dataset.backup){const url=img.dataset.backup;delete img.dataset.backup;img.src=url;return}
  img.hidden=true;img.nextElementSibling.hidden=false
 }
 img.onerror=fail
 if(img.complete&&!img.naturalWidth)fail()
}
