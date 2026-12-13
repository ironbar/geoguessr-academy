// Practice content. Each item has a stable key for local review.
const topics = [
 ['domains','Internet domains','Match the last letters of a web address to a country.'],
 ['roads','Road clues','Compare plates, roadside posts, painted lines and signs.'],
 ['geography','Map skills','Locate countries, borders and cities on a regional map.'],
 ['coverage','Street View coverage','Separate broad road imagery from isolated panoramas.'],
 ['field','Streets & landscapes','Study buildings, vegetation and terrain.'],
 ['duels','Country duels','Compare two countries using photographs and reveal the clue.'],
 ['daily','Daily practice','Five minutes of mixed practice.'],
 ['review','Review','Revisit missed and due clues.'],
 ['exam','Unseen challenge','Use what you know on fresh examples.']
]
const rows=s=>s.trim().split('\n').map(line=>line.split('|'))
function card(skill,key,title,prompt,s,t,choices,art='',more={}){
 return {skill,key:skill+'-'+key,sign:title,prompt,r:{s,t,c:[title]},opts:choices.map(v=>[v,v,'']),art,...more}
}
const domainGroups=[
 'es Spain|pt Portugal|fr France|it Italy|gr Greece|hr Croatia|si Slovenia|sk Slovakia|rs Serbia|ro Romania|hu Hungary|cz Czechia|pl Poland|at Austria|ch Switzerland|de Germany|be Belgium|nl Netherlands|ie Ireland|uk United Kingdom|is Iceland|no Norway|se Sweden|fi Finland|dk Denmark|ee Estonia|lv Latvia|lt Lithuania|ua Ukraine|bg Bulgaria',
 'jp Japan|kr South Korea|tw Taiwan|cn China|hk Hong Kong|in India|id Indonesia|my Malaysia|sg Singapore|ph Philippines|th Thailand|vn Vietnam|kh Cambodia|la Laos|lk Sri Lanka|bd Bangladesh|np Nepal|mn Mongolia|tr Turkey|il Israel|jo Jordan|ae United Arab Emirates',
 'mx Mexico|br Brazil|ar Argentina|cl Chile|co Colombia|pe Peru|uy Uruguay|ec Ecuador|ca Canada|us United States|cr Costa Rica|pa Panama|bo Bolivia|do Dominican Republic|gt Guatemala',
 'au Australia|nz New Zealand|za South Africa|ke Kenya|ug Uganda|tz Tanzania|bw Botswana|ng Nigeria|gh Ghana|dz Algeria|ma Morocco|tn Tunisia|eg Egypt|na Namibia|sn Senegal'
].map(g=>g.split('|').map(v=>[v.slice(0,2),v.slice(3)]))
const memoryHints={ch:'CH comes from Confoederatio Helvetica.',de:'Think Deutschland.',hr:'The local name is Hrvatska.',za:'Think Zuid-Afrika.',es:'Think España.',is:'Think Ísland.',se:'Think Sverige.',fi:'Do not confuse .fi with .fj for Fiji.',si:'Slovenia ends in -ia. Slovakia has the k in .sk.',sk:'Slovakia has a k, unlike Slovenia (.si).',kh:'Think Khmer.',lk:'Think Lanka.',co:'Also popular internationally, so check the language.',at:'Think Austria, not Australia (.au).',au:'Compare Austria (.at).',be:'Compare Belarus (.by).',ma:'Think Maroc.',dz:'Think Dzayer.'}
function domainCard(group,[code,name],example='info'){
 const near=shuffle(group.filter(([k])=>k!==code)).sort(([a],[b])=>Number(b[0]===code[0])-Number(a[0]===code[0])).slice(0,3)
 const [other,place]=near[0]
 return card(3,code,'.'+code,'Which place is this domain assigned to?',name,
  '.'+code+' is assigned to '+name+'. '+(memoryHints[code]||'Compare .'+other+' for '+place+'.')+' A domain alone cannot prove where a sign stands.',
  [name,...near.map(x=>x[1])],'<div class="webcard"><small>WEB ADDRESS</small>'+example+'.<b>'+code+'</b></div>',{country:name})
}
const roadData=rows(`
Plate|Netherlands|Belgium,France,Germany|yellowEU|Long yellow plates with a blue EU band are common on both ends in the Netherlands. Luxembourg also uses yellow.
Plate|United Kingdom|Ireland,Germany,Spain|two|A white front and a yellow rear are typical on standard UK cars. Check for left-hand traffic.
Plate|Colombia|Peru,Chile,Argentina|compact|The compact yellow private-car plate is a useful Colombian clue. Taxis and other public vehicles can differ.
Plate|France|Germany,Spain,Netherlands|bands|Modern French plates have blue strips at both ends, with a regional identifier on the right. Italy can look similar.
Plate|Japan|South Korea,Taiwan,Vietnam|kei|A small yellow plate with dark green characters on a compact kei car is characteristic of Japan. Standard cars often have white plates.
Plate|Germany|Portugal,Italy,France|seals|A blue band and round seals between the district letters and the remaining characters suggest Germany.
Bollard|New Zealand|Australia,Japan,South Africa|wrap|Look for a broad red strip wrapping around the upper part of a white post. Compare the isolated reflector in Australia.
Bollard|Australia|New Zealand,United Kingdom,France|patch|A simple white guidepost with a small red reflector is common on the Australian left verge. Check the road and vegetation too.
Bollard|Germany|France,Poland,New Zealand|black|A slanted black field with a white vertical reflector is typical on the right in Germany. Similar designs occur elsewhere in Europe.
Bollard|Poland|Germany,Austria,France|numbers|A red band around a white post with black distance numerals below is a useful Polish combination.
Bollard|France|Poland,Germany,Australia|cap|A white cylindrical bend marker with a grey reflective band fits the French J1 design. Check other signs to confirm.
Bollard|United Kingdom|Poland,New Zealand,Australia|ukpost|Black upper panels and red reflectors facing traffic on the left occur on British marker posts. The opposite side can show white.
Markings|South Africa|Australia,Japan,United Kingdom|outer|Solid yellow edges around a white centre line are common in southern Africa. Check for left-hand traffic.
Markings|United States|France,Spain,Germany|double|Double yellow separates opposing traffic, with white edges. Canada and parts of Latin America also use this pattern.
Markings|Norway|Sweden,Denmark,Germany|nord|Norway often combines a warm yellow centre with dashed white edge lines. Sweden generally has a white centre.
Markings|Sweden|United States,Canada,South Africa|short|Short broken white edge lines and a white centre are common on smaller Swedish roads. Other Nordic countries can share these features.
Markings|Ireland|United Kingdom,France,Germany|dashed|Broken yellow shoulder lines are common on Irish national roads. Compare the white edges more typical of Britain.
Markings|United Kingdom|Norway,United States,South Africa|zig|White zigzags on the approach to a zebra crossing are common in Britain and also occur in other left-driving countries.
Traffic sign|Japan|South Korea,Taiwan,Thailand|止まれ|Look for the red inverted triangle with Japanese lettering. Many other countries use a red octagon for STOP.
Traffic sign|Turkey|Greece,Italy,Bulgaria|DUR|DUR means stop in Turkish. The short three-letter command stands out on an octagon.
Traffic sign|Canada|United States,France,Belgium|ARRÊT|Québec commonly uses ARRÊT. In France the equivalent sign typically reads STOP.
Traffic sign|Brazil|Mexico,Guatemala,Spain|PARE|PARE is used in Brazil and much of South America. Mexico commonly uses ALTO. Check for Portuguese elsewhere.
Traffic sign|Mexico|Brazil,Argentina,Chile|ALTO|ALTO is frequent in Mexico and parts of Central America. Many South American countries use PARE.
Traffic sign|Thailand|Cambodia,Vietnam,Malaysia|หยุด|The Thai command on this octagon has small loops and marks below the main line. Confirm with left-hand traffic.
`)
const fieldData=rows(`
Utility pole|Hungary|France,Japan,Canada|holes|Tall narrow openings extending almost to the ground are common in Hungary. Romania and Poland also use perforated concrete poles.
Utility pole|Taiwan|Japan,France,Australia|stripes|Diagonal black and yellow bands often reach the ground in Taiwan. South Korea also uses warning bands, so check their height and nearby writing.
Utility pole|France|Japan,Brazil,Hungary|tag|Look at the pointed black cap above the cable fittings. You can see these on French wooden telecom poles. The cap alone is weak evidence. Look for a blue ID tag lower down or French text nearby.
Utility pole|Brazil|United Kingdom,New Zealand,Sweden|brace|Follow the pole between the two lamps up to the short T-shaped crossarm. The long dark groove in the concrete shaft is a useful Brazilian clue. Similar poles occur elsewhere, so check for Portuguese.
Architecture|Japan|Vietnam,Thailand,India|A Shinto gate with two upright pillars and a projecting upper crossbeam|A torii identifies a Shinto setting. Japan is a strong prior, although gates also occur abroad.
Architecture|Portugal|Sweden,Belgium,Greece|A rolling black-and-white mosaic underfoot, made from tiny limestone blocks|Calçada portuguesa is characteristic of Portuguese pavements. You can also see it in former Portuguese territories.
Architecture|Netherlands|Spain,Italy,Greece|A row of narrow brick canal houses with tall ornamental gables and hoisting beams|Canal-side plots and projecting hooks for lifting furniture are characteristic of Amsterdam. Belgium has related architecture.
Architecture|Norway|Portugal,Croatia,Spain|A dark wooden church with several tiers of steep roofs and carved dragon heads|Surviving medieval stave churches are concentrated in Norway. Look for vertical structural posts.
Vegetation|Australia|Iceland,Finland,Estonia|Open woodland with pale peeling trunks, narrow drooping leaves and dry grass|Eucalyptus is widespread in Australia. It has also been planted in Portugal and South America.
Vegetation|New Zealand|Norway,Denmark,Iceland|Tree ferns like small palms under dense temperate rainforest on steep hills|Tree ferns thrive in humid New Zealand forests. Temperate Australia also has them.
Vegetation|Morocco|Ireland,Switzerland,Austria|A belt of date palms in a dry valley of earth-coloured fortified villages|Irrigated date groves against arid slopes fit southern Morocco and other North African oases.
Vegetation|Spain|Norway,Ireland,Finland|Silver-green trees in regular grids over dry rolling hills of pale soil|Olive groves cover much of Andalusia. Italy, Portugal and Greece have similar agriculture.
Terrain|Iceland|Netherlands,Denmark,Poland|Black lava plains, moss, a broad treeless horizon and glacial rivers|The combination of young volcanic rock and glacial landforms is especially useful in Iceland.
Terrain|Chile|Brazil,Uruguay,Guyana|Coastal desert beneath a steep escarpment, with the Pacific to the west and a high cordillera inland|The Atacama lies between the Pacific and the Andes. Southern Peru can look similar.
Terrain|Argentina|Colombia,Venezuela,Ecuador|A windswept steppe east of the southern Andes, descending towards the Atlantic|Eastern Patagonia is dry in the rain shadow of the Andes. The Atlantic coast points to Argentina.
Terrain|Vietnam|Singapore,Maldives,Sri Lanka|A bay dotted with sheer limestone towers, caves and sheltered water on the Gulf of Tonkin|The drowned karst of Ha Long Bay is in northern Vietnam. Limestone towers alone also occur in Thailand and China.
`)
function visualCard(skill,row){
 const [kind,s,other,clue,t]=row
 const text=clue.length>20
 return card(skill,kind+s,kind,'Which country best fits this clue?',s,t,[s,...other.split(',')],
  text?panel(kind,clue):illustration(kind,clue),{country:s,group:kind})
}
function panel(title,body){
 return '<div class="webcard field"><small>'+title+'</small>'+body+'</div>'
}
const coverageRows=rows(`
Japan|Yes|From urban Tokyo to rural Hokkaido, ordinary public roads appear across the country.
South Korea|Yes|Official panoramas include streets in major cities like Seoul. Image availability differs across roads.
Thailand|Yes|Thai cities and rural roads both appear. Look for left-hand traffic and looped script.
India|Yes|Indian street imagery includes many urban and intercity roads, often through local partners.
Germany|Yes|Germany expanded far beyond the older limited set of cities in 2023. Older training material can be misleading.
Mongolia|Yes|Official imagery even reaches unpaved tracks in the steppe. Sparse roads do not imply no coverage.
Kenya|Yes|Kenya has substantial street coverage. Left-hand driving and English plus Swahili are useful secondary clues.
Ghana|Yes|Ghana has road coverage and drives on the right, despite English being common.
Senegal|Yes|Official roads include Dakar and routes outside the capital. Look for French writing.
Peru|Yes|Road imagery spans the desert coast and the Andes.
Mainland China|No|Do not generalize from Hong Kong and Macau. Ordinary Google road coverage is absent across most of the mainland.
North Korea|No|Isolated user panoramas do not form a road network. Korean road imagery is much more likely to come from South Korea.
Iran|No|User photos may appear on Maps, but there is no broad official driving network.
Afghanistan|No|Individual panoramas are different from a connected Google road network.
Syria|No|Do not count isolated photos as national road coverage.
Yemen|No|Ordinary official driving coverage is not widespread. A user panorama alone is insufficient.
Eritrea|No|The country lacks a broad official Google road network. Compare Kenya farther south.
Turkmenistan|No|Individual location photos do not indicate widespread Google road coverage.
`)
function coverageCard([s,answer,t]){
 return card(6,s,s,'Does '+s+' have substantial official Street View road coverage?',answer,
  s+' · '+t+' Coverage changes over time. This question excludes individual photo spheres.',
  ['Yes','No'],panel('Street View · Dec 2026',s),{country:s})
}
// Four positions per regional map. Each border prompt has one possible match within its group.
const mapGroups=[
 'Portugal|Lisbon|-9.14|38.72|Spain|On the Atlantic edge of Iberia;France|Paris|2.35|48.86|Germany|On the Seine in northern France;Italy|Rome|12.5|41.9|Slovenia|On the west side of the Italian peninsula;Greece|Athens|23.73|37.98|Turkey|On the Aegean side of the southern Balkans',
 'Norway|Oslo|10.75|59.91|Russia|At the head of a fjord in southeast Norway;Finland|Helsinki|24.94|60.17|Sweden|On the north shore of the Gulf of Finland;Poland|Warsaw|21.01|52.23|Czechia|On the Vistula in east-central Poland;Denmark|Copenhagen|12.57|55.68|Germany|On the strait opposite Malmö',
 'Morocco|Rabat|-6.84|34.02|Algeria|On the northwest Atlantic coast of Africa;Egypt|Cairo|31.24|30.04|Libya|At the southern end of the Nile Delta;Kenya|Nairobi|36.82|-1.29|Somalia|In the highlands just south of the equator;South Africa|Cape Town|18.42|-33.92|Namibia|Near the southwest tip of Africa',
 'Argentina|Buenos Aires|-58.38|-34.6|Uruguay|On the southern bank of the Río de la Plata;Peru|Lima|-77.04|-12.05|Ecuador|On the Pacific coast below the Andes;Venezuela|Caracas|-66.9|10.48|Guyana|In the mountains close to the Caribbean;Paraguay|Asunción|-57.58|-25.26|Bolivia|On the Paraguay River across from Argentina',
 'Thailand|Bangkok|100.5|13.75|Cambodia|North of the Gulf of Thailand;India|New Delhi|77.21|28.61|Nepal|In northern India on the Yamuna;South Korea|Seoul|126.98|37.57|North Korea|On the Han River in the northwest of South Korea;Mongolia|Ulaanbaatar|106.92|47.92|Russia|In the Tuul valley in north-central Mongolia',
 'Canada|Ottawa|-75.7|45.42|United States of America|On the Ontario–Quebec boundary;Guatemala|Guatemala City|-90.51|14.63|Belize|In the highlands south of Mexico;Panama|Panama City|-79.52|8.98|Colombia|On the Pacific end of the canal;Dominican Rep.|Santo Domingo|-69.93|18.48|Haiti|On the southern coast of Hispaniola'
].map(g=>g.split(';').map(s=>s.split('|')))
// Exclude borders shared by more than one dot on a map.
const ambiguousBorders=new Set(['Spain','Russia','Sweden','Germany','Bolivia'])
const heldMaps=[
 'Spain|Madrid|-3.7|40.42|Portugal|On the central plateau of Spain;Austria|Vienna|16.37|48.21|Hungary|On the Danube in eastern Austria;United Kingdom|London|-0.13|51.51|Ireland|On the Thames in southeast England;Romania|Bucharest|26.1|44.43|Bulgaria|On the low plain north of the Danube',
 'Chile|Santiago|-70.67|-33.45|Argentina|In a basin just west of the Andes;Colombia|Bogotá|-74.07|4.71|Panama|On an Andean plateau in central Colombia;Brazil|Brasília|-47.88|-15.79|Uruguay|On an inland plateau far from Rio;Bolivia|La Paz|-68.15|-16.49|Peru|In the Andes southeast of Lake Titicaca'
].map(g=>g.split(';').map(s=>s.split('|')))
function mapCard(group,row,kind){
 const [country,city,x,y,neighbor,why]=row
 const key=kind+city
 const prompt=kind===0?'Which marker is in '+label(country)+'?':kind===1?'Where is '+city+'?':'Which marked country borders '+label(neighbor)+'?'
 const t=city+', '+label(country)+'. '+why+'. '+label(country)+' shares a land border with '+label(neighbor)+'.'
 return card(5,key,kind===1?city:kind===2?'Border of '+label(neighbor):label(country),prompt,label(country),t,group.map(p=>label(p[0])),'',{group:['Countries','Cities','Neighbors'][kind],points:group,country:label(country)})
}
function geoSet(groups=mapGroups,hold=false){
 return groups.flatMap(group=>group.flatMap(row=>(hold?[1]:ambiguousBorders.has(row[4])?[0,1]:[0,1,2]).map(k=>mapCard(group,row,k))))
}
function mapArt(q,choices){
 const points=choices.map(c=>q.points.find(p=>label(p[0])===c.v))
 const xy=points.map(p=>[(180+Number(p[2]))*5,(85-Number(p[3]))*5])
 const bounds=[0,1].map(i=>xy.map(p=>p[i]))
 const [cx,cy]=bounds.map(a=>(Math.max(...a)+Math.min(...a))/2)
 const [dx,dy]=bounds.map(a=>Math.max(...a)-Math.min(...a))
 const w=Math.max(dx*1.25,dy*1.45,160),h=w*.79,rad=w*.053
 const paths=boundaries.map(([c,d])=>'<path d="'+d+'" data-land="'+label(c)+'"/>').join('')
 return '<svg class="quizmap" viewBox="'+[cx-w/2,cy-h/2,w,h].join(' ')+'"><g stroke="white" stroke-width="'+w/480+'" fill="#b4c9ad">'+paths+'</g>'+xy.map(([x,y],i)=>'<g class="pin" data-index="'+i+'" transform="translate('+x+' '+y+')"><circle r="'+rad+'" stroke="white" stroke-width="'+rad/9+'"/><text y="'+rad*.36+'" text-anchor="middle" font-size="'+rad*1.1+'">'+ 'ABCD'[i]+'</text></g>').join('')+'</svg>'
}
