// IDs 9–11 belong to mixed sessions. Keep old IDs stable for saved progress.
topics.push(
 ['poles','Utility poles','Read reflector bands, metal rails, openings and concrete shafts.'],
 ['flags','Flag pairs','Separate look-alike flags by stripe order and colour.'],
 ['phone','Calling codes','Recognize international prefixes on advertisements.'],
 ['outlines','Country outlines','Identify countries by coastlines and borders.'],
 ['sun','Sun & shadows','Turn a shadow and a compass into a hemisphere clue.'],
 ['regions','Region guessing','Narrow a country down to a state or region.'],
 ['combine','Clue combiner','Reveal clues in stages and narrow down four candidates.']
)
const practiceIds=[0,1,2,3,4,5,6,7,8,12,13,14,15,16,17,18]
const poleRows=fieldData.filter(r=>r[0]==='Utility pole').concat([
 ['Utility pole','Australia','France,Hungary,Japan','stobie','South Australia is known for Stobie poles. Look for two steel beams bolted around a concrete core, wider at the base. This is a regional clue, not typical of all Australia.'],
 ['Utility pole','Japan','Taiwan,Brazil,France','vertical','Straight vertical yellow and black warning bars on a sleeve suggest Japan. Compare the diagonal bands often reaching the ground in Taiwan. Confirm with left-hand traffic or kana.']
])
const poleNames={stobie:'Steel rails',vertical:'Vertical sleeve',tag:'Pointed cap',brace:'Concrete shaft',holes:'Open concrete',stripes:'Diagonal bands'}
const polePhotos={
 "Hungary": [
  0,
  "88% 65%",
  "Nagykőrös.Kassai utca. - panoramio.jpg",
  "https://commons.wikimedia.org/wiki/File:Nagyk%C5%91r%C3%B6s.Kassai_utca._-_panoramio.jpg",
  "Bocskai László",
  "CC BY 3.0",
  "https://creativecommons.org/licenses/by/3.0"
 ],
 "Taiwan": [
  1,
  "23% 78%",
  "洲美街.jpg",
  "https://commons.wikimedia.org/wiki/File:%E6%B4%B2%E7%BE%8E%E8%A1%97.jpg",
  "Kiyoteru Awaji",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 "France": [
  2,
  "46% 16%",
  "Servian - Téléphonie 02.jpg",
  "https://commons.wikimedia.org/wiki/File:Servian_-_T%C3%A9l%C3%A9phonie_02.jpg",
  "Tylwyth Eldar",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 "Brazil": [
  3,
  "41% 6%",
  "Arapoticidade.jpg",
  "https://commons.wikimedia.org/wiki/File:Arapoticidade.jpg",
  "Salomons",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0/"
 ],
 "Australia": [
  4,
  "50% 50%",
  "Stobie pole 1938.jpg",
  "https://commons.wikimedia.org/wiki/File:Stobie_pole_1938.jpg",
  "Doug butler",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 "Japan": [
  5,
  "25% 65%",
  "佐多岬 (24004018100).jpg",
  "https://commons.wikimedia.org/wiki/File:%E4%BD%90%E5%A4%9A%E5%B2%AC_(24004018100).jpg",
  "k n",
  "CC BY-SA 2.0",
  "https://creativecommons.org/licenses/by-sa/2.0"
 ]
}
function poleCredit(country){
 const [,,title,url,artist,license,terms]=polePhotos[country]
 return '<small class="polecredit"><a target="_blank" rel="noopener" href="'+url+'">'+title+'</a> · '+artist+' · <a target="_blank" rel="noopener" href="'+terms+'">'+license+'</a></small>'
}
function poleBank(){
 return poleRows.map(row=>{
  const q=visualCard(12,row)
  // Preserve review history for the original four cards.
  q.key='7-Utility pole'+q.r.s
  q.feature=poleNames[row[3]]
  const [id,focus]=polePhotos[q.r.s]
  q.diagram=q.art
  q.art='<button class="polephoto" aria-pressed="false" onclick="this.setAttribute(&quot;aria-pressed&quot;,this.getAttribute(&quot;aria-pressed&quot;)!==&quot;true&quot;)"><img src="poles/'+id+'.jpg" alt="Utility pole" style="object-position:'+focus+';transform-origin:'+focus+'"><span>Zoom in</span><span>Full photo</span></button>'
  q.prompt='Where was this pole photographed?' 
  return q
 })
}
const flagRows=rows(`
Netherlands|h|ae1c28 ffffff 21468b|Red above white, with deep blue below. Luxembourg uses a much lighter blue.
Luxembourg|h|ef3340 ffffff 00a3e0|Look for the sky-blue lower stripe. Compare the darker Dutch blue. Photos can distort colour.
Russia|h|ffffff 0039a6 d52b1e|White on top, then blue and red. The Netherlands puts red first.
Bulgaria|h|ffffff 00966e d62612|The middle stripe is green, where Russia uses blue.
Ireland|v|169b62 ffffff ff883e|Green touches the flagpole. Côte d’Ivoire reverses that order.
Côte d’Ivoire|v|f77f00 ffffff 009e60|Orange touches the flagpole. Ireland starts with green.
Italy|v|009246 ffffff ce2b37|Green, white and red. Ireland ends in orange.
France|v|002654 ffffff ed2939|Blue at the hoist, then white and red. Rotate the Dutch stripes mentally to compare.
Germany|h|111111 dd0000 ffce00|Black on top, red in the middle and gold below. Belgium uses vertical stripes.
Belgium|v|111111 fdda24 ef3340|Black at the hoist, then yellow and red. Germany uses horizontal stripes.
Poland|h|ffffff dc143c|White over red. Indonesia puts red above white.
Indonesia|h|ff0000 ffffff|Red over white. Poland reverses it. Monaco has similar colours, so check the proportions and setting.
`)
function flagBank(){
 return flagRows.map(([s,dir,colors,t],i)=>{
  const stripes=colors.split(' '),w=300/stripes.length
  const art='<svg viewBox="0 0 480 245" aria-label="Flag with pole on the left"><rect width="480" height="245" fill="#bde1e0"/><path stroke="#37524c" stroke-width="6" d="M88 22V245"/><g transform="translate(91 29) scale(1 .61)">'+stripes.map((c,j)=>'<rect fill="#'+c+'" x="'+(dir==='v'?j*w:0)+'" y="'+(dir==='h'?j*w:0)+'" width="'+(dir==='v'?w:300)+'" height="'+(dir==='h'?w:300)+'"/>').join('')+'</g></svg>'
  return card(13,s,'Flag','Which country flies these stripes?',s,t,flagRows.slice(i-i%4,i-i%4+4).map(r=>r[0]),art)
 })
}
const phones=[
 '34 Spain|33 France|39 Italy|351 Portugal',
 '44 United Kingdom|353 Ireland|31 Netherlands|32 Belgium',
 '49 Germany|43 Austria|41 Switzerland|48 Poland',
 '46 Sweden|47 Norway|45 Denmark|358 Finland',
 '81 Japan|82 South Korea|86 China|886 Taiwan',
 '60 Malaysia|62 Indonesia|63 Philippines|66 Thailand',
 '54 Argentina|55 Brazil|56 Chile|57 Colombia',
 '61 Australia|64 New Zealand|65 Singapore|84 Vietnam',
 '254 Kenya|255 Tanzania|256 Uganda|250 Rwanda'
].map(g=>g.split('|').map(v=>[v.split(' ')[0],v.slice(v.indexOf(' ')+1)]))
function phoneBank(){
 return phones.flatMap(g=>g.map(([code,c],i)=>{
  const [other,name]=g[(i+1)%4]
  return card(14,code,'+'+code,'Which country uses this calling code?',c,'+'+code+' is the international prefix for '+c+'. Compare +'+other+' for '+name+'. A foreign contact number can appear abroad.',g.map(r=>r[1]),panel('Call us','+'+code+' ••• ••• •••'))
 }))
}
const shapeRows=rows(`
Italy|Look for a boot pointing towards Sicily, with the heel on the Adriatic.
Greece|A deeply cut southern mainland, the Peloponnese and a scatter of Aegean islands.
Croatia|Look for a long Adriatic arm curving around Bosnia and Herzegovina.
Portugal|A tall rectangle with a long Atlantic coast and its only land border to the east and north.
Chile|The Pacific coast runs parallel to the Andes in an exceptionally thin north–south strip.
Argentina|Broad in the north, it narrows towards Patagonia with a long Atlantic coastline.
Peru|The Pacific coast slopes down to the southeast. The upper half bulges into the Amazon basin.
Brazil|A huge east-facing Atlantic bulge and a smaller southern tip are distinctive.
Vietnam|An S-shaped coastline with broad deltas at both ends and a narrow central waist.
Thailand|A broad northern area leads to a narrow southern peninsula curving towards Malaysia.
Japan|Look for an arc of islands with a large angular island, Hokkaido, in the north.
Philippines|Three major groups form a scattered archipelago with a long island stretching southwest.
Norway|A deeply indented coast curls over Sweden and Finland in the far north.
Sweden|A long north–south shape with a smoother Baltic flank and a broad southern end.
Finland|The narrow arm towards Norway is in the northwest. The south faces the Gulf of Finland.
Iceland|An isolated island with a deeply cut northwest peninsula and a smoother south coast.
`)
function shapeBank(){
 return shapeRows.map(([c,t],i)=>{
  const d=boundaries.find(b=>b[0]===c)[1]
  const pts=Array.from(d.matchAll(/(\d+) (\d+)/g))
  const ranges=[1,2].map(k=>pts.map(m=>Number(m[k])))
  const [x,y]=ranges.map(v=>Math.min(...v))
  const [w,h]=ranges.map(v=>Math.max(...v)-Math.min(...v))
  const a='<svg class="outline" viewBox="'+[x-8,y-8,w+16,h+16].join(' ')+'"><path fill="#145f50" d="'+d+'"/></svg>'
  return card(15,c,'Outline','Which country is outlined?',c,t,shapeRows.slice(i-i%4,i-i%4+4).map(r=>r[0]),a)
 })
}
function sunBank(){
 const compass=['N','E','S','W']
 return compass.flatMap((top,i)=>[0,2].map(shadow=>{
  const angle=(shadow-i)*90
  const art='<svg viewBox="0 0 480 245"><rect width="480" height="245" fill="#f0deb5"/><circle cx="240" cy="122" r="88" fill="none" stroke="#748974" stroke-dasharray="5 5"/>'+compass.map((_,j)=>'<text x="'+[240,352,240,128][j]+'" y="'+[24,130,237,130][j]+'" font-size="21" font-weight="bold" fill="#173d35" text-anchor="middle">'+compass[(i+j)%4]+'</text>').join('')+'<g transform="rotate('+angle+' 240 122)"><path d="M228 122L234 45H246L252 122Z" fill="#72664d"/></g><circle cx="240" cy="122" r="12" fill="#fff" stroke="#314a43" stroke-width="5"/></svg>'
  const answer=shadow?'Southern':'Northern'
  const info=shadow?'south':'north'
  return card(16,top+shadow,'Compass · '+top+' up','Outside the tropics at solar noon, which hemisphere is this?',answer,'The dark shadow points '+info+', so the sun is to the '+(shadow?'north':'south')+'. At solar noon outside the tropics, the sun is towards the equator. At other times or in the tropics this shortcut can fail.',['Northern','Southern'],art)
 }))
}
const regionRows=rows(`
Australia|South Australia|A concrete core sandwiched between two dark steel rails|Stobie poles are strongly associated with South Australia. Look for this profile around Adelaide.
Australia|Western Australia|Red earth, dry scrub and a sign for the Pilbara|The Pilbara is in the northwest of Western Australia. Red soil alone also fits the interior.
Australia|Queensland|Tropical sugarcane fields with a road towards Cairns|Cairns sits on Queensland’s northeast coast. The humid strip between mountains and sea supports sugarcane.
Australia|Tasmania|Cool wooded hills and a turnoff towards Launceston|Launceston is in northern Tasmania. Cool vegetation alone also occurs on the mainland.
Spain|Galicia|A sign reads Concello and an arrow points towards Lugo|Concello is Galician for a municipal council. Lugo is in Galicia, in the northwest.
Spain|Catalonia|A street sign reads Carrer Major and the road goes to Girona|Carrer is Catalan. Girona places you in northeastern Catalonia. Catalan alone also fits other regions.
Spain|Andalusia|Olive groves and a turnoff for Jaén|Jaén is in inland Andalusia. Regular olive grids are common there but also elsewhere in Spain.
Spain|Basque Country|A sign reads Udala near a road to Bilbao|Udala is Basque for the local council. Bilbao is in the Basque Country. Basque is also used in parts of Navarre.
Canada|Quebec|French-only road directions, an ARRÊT sign and a route to Trois-Rivières|Trois-Rivières sits on the St Lawrence in Quebec. French alone also occurs elsewhere in Canada.
Canada|British Columbia|A mountainous Pacific inlet with a ferry to Nanaimo|Nanaimo is on Vancouver Island. British Columbia is Canada’s Pacific province.
Canada|Alberta|Prairie giving way to the Rockies west of Calgary|Calgary is in Alberta on the eastern side of the Rockies.
Canada|Ontario|A highway shield with a crown and a sign for Toronto|Ontario’s King’s Highway shields carry crowns. Toronto is on Lake Ontario.
`)
function regionBank(){
 return regionRows.map(([c,s,clue,t])=>card(17,s,c,'Which part of '+c+' fits?',s,t,regionRows.filter(r=>r[0]===c).map(r=>r[1]),panel(c,clue)))
}
// Evidence accumulates in three steps. Show the final clue before scoring.
const combinations=rows(`
New Zealand|Australia,Japan,Canada|Traffic keeps left.|Most signs are in English and distances are in kilometres.|White posts carry a broad red band around the top.|Canada keeps right. English narrows the field, then the wraparound strip favours New Zealand over Australia.
Taiwan|Japan,South Korea,Thailand|Vehicles keep right.|A shop sign is written entirely in traditional Han characters.|Diagonal black and yellow pole stripes reach the ground. A website ends in .tw.|Japan and Thailand keep left. The writing and pole stripes support Taiwan over South Korea, and .tw confirms the code.
Portugal|Spain,Brazil,France|Traffic keeps right.|A sign reads Atenção and the pavement is a black-and-white stone mosaic.|A delivery van has a long EU plate and a +351 phone number.|The language suggests Portugal or Brazil. The European plate and Portuguese calling code break the tie.
Uruguay|Argentina,Brazil,Chile|The language is Spanish.|You see the Atlantic coast and grassy, rolling plains.|A business lists a +598 contact number.|Spanish points away from Brazil. The Atlantic coast points away from Chile. +598 is Uruguay and +54 is Argentina.
South Africa|Australia,Botswana,Argentina|Traffic keeps left.|Yellow outer lines flank a white centre line.|A bilingual notice includes Afrikaans and a .za address.|The road pattern suggests southern Africa. The .za code is South African. Botswana uses .bw.
Ireland|United Kingdom,France,Australia|Traffic keeps left.|The shoulder line is broken yellow and a town sign uses two languages.|The speed limit is in km/h and a business address ends in .ie.|Yellow shoulder lines and bilingual signs fit Ireland. The UK uses mph, and .ie is the Irish domain.
Thailand|Laos,Cambodia,Malaysia|The road uses left-hand traffic.|Letters on a direction sign have tiny loops and floating marks.|A local contact number begins with +66.|Laos and Cambodia keep right. Thai script plus the +66 code separates Thailand from Malaysia.
Romania|Moldova,Hungary,Bulgaria|Concrete utility poles have ladder-like openings.|A sign reads Stație de autobuz.|A local website ends in .ro.|The pole is a weak regional clue. Romanian is shared with Moldova, but Moldova uses .md.
`)
function comboBank(){
 return combinations.map(([s,c,a,b,d,t])=>{
  const clues=[a,b,d]
  return card(18,s,'Clue trail','Which country fits all three clues?',s,t,[s,...c.split(',')],cluePanel(clues,3),{clues})
 })
}
function cluePanel(clues,n){
 return '<div class="trail">'+clues.slice(0,n).map((v,i)=>'<div><b>'+(i+1)+'</b>'+v+'</div>').join('')+'</div>'
}
function revealClues(q){
 const shortlist=Array.from(options.children,b=>b.value).join(" · ")
 let n=1
 const reveal=document.createElement('button')
 reveal.className='secondary'
 options.hidden=true
 function update(){
  traffic.innerHTML=(n<3?'<p class="shortlist">'+shortlist+'</p>':'')+cluePanel(q.clues,n)
  if(n<3){
   reveal.textContent='Reveal clue '+(n+1)+' of 3 →'
   traffic.append(reveal)
  }else options.hidden=false
 }
 reveal.onclick=()=>{n++;update()}
 update()
}
const newBanks=[poleBank,flagBank,phoneBank,shapeBank,sunBank,regionBank,comboBank]
