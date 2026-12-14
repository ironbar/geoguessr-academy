const data=`
Hangul|South Korea|부산역/Busan Station;도서관;시청/City Hall|Look for circles like ㅇ and ㅎ packed into square syllable blocks with straight strokes. Think Korea.
Hiragana|Japan|ひろしま;さいたま/Saitama;おおさか|The flowing curves of hiragana like ま and さ stand out against angular kanji. Kana are a strong clue for Japan.
Greek|Greece,Cyprus|Έξοδος/Exit;Λιμάνι;Κέντρο/Center|Look for λ, δ and the final ς. Greek with English also occurs in Cyprus.
Georgian|Georgia|გასასვლელი/Exit;ცენტრი/Center;სადგური|Look for repeated rounded loops like ს and little tails below the line. Modern Georgian has a very even, curly rhythm.
Armenian|Armenia|Ելք/Exit;Կենտրոն;Մուտք/Entrance|Look for rows of upright stems with U-shaped bottoms like տ and ա. Compare the rounder loops of Georgian.
Thai|Thailand|ทางออก/Exit;เชียงใหม่/Chiang Mai;สนามบิน|Look for tiny circular heads on tall narrow letters and marks floating above. Compare ทาง with the more sweeping Lao ທາງ.
Lao|Laos|ທາງອອກ/Exit;ຕະຫຼາດ;ສະໜາມບິນ|Compare ທາງ with Thai ทาง. Lao often has wider bowls and sweeping curves. Tiny loops alone fit both.
Khmer|Cambodia|ច្រកចេញ/Exit;ផ្សារ;ភ្នំពេញ/Phnom Penh|Look for ornate little crowns and consonants tucked below the main row. Khmer often looks densely stacked.
Burmese|Myanmar|ထွက်ပေါက်/Exit;ရန်ကုန်/Yangon;ဈေး|Repeated nearly complete circles, often with smaller circles attached, are a good clue for Myanmar.
Sinhala|Sri Lanka|කොළඹ/கொழும்பு/Colombo;මහනුවර/கண்டி/Kandy;ගාල්ල/காலி/Galle|Look for rounded, curling shapes on top. Sinhala with the more angular Tamil below and English last strongly suggests Sri Lanka.
Tamil|India,Sri Lanka|வெளியேறு;சந்தை;பேருந்து நிலையம்|Look for boxy loops mixed with curves and dots above letters. Tamil is common in southern India and Sri Lanka.
Devanagari|India,Nepal|बजार;विद्यालय;अस्पताल/Hospital|A horizontal roof joins letters within words. Look for straight stems like the ones in प and ल. Hindi and Nepali both use it.
Bengali|Bangladesh,India|বাজার;বিদ্যালয়;হাসপাতাল/Hospital|Like Devanagari it has a roof. Look below it for pointed triangular shapes like ব and র. Think Bangladesh or eastern India.
Gujarati|India|બજાર;બહાર/Exit;શાળા|Compare Gujarati બ with Devanagari ब. Similar forms, but Gujarati usually lacks the continuous roof. Think western India.
Kannada|India|ಬೆಂಗಳೂರು/Bengaluru;ಮಾರುಕಟ್ಟೆ;ನಿಲ್ದಾಣ|Look for round bowls with short flat caps like ಕ. Compare Telugu క with its check-shaped top. Think Karnataka.
Malayalam|India|കൊച്ചി/Kochi;വിപണി;പാലം/Bridge|Wide curling letters like മ and യ often look like several linked loops. Think Kerala in southwestern India.
Hebrew|Israel|חיפה/حيفا/Haifa;יציאה/خروج/Exit;נצרת/الناصرة/Nazareth|Hebrew letters are separate and square with heavy top strokes. Hebrew above connected Arabic and Latin lettering strongly suggests Israel.
Arabic|Jordan,United Arab Emirates,Qatar,Oman,Saudi Arabia,Egypt,Kuwait,Bahrain|مخرج/Exit;المطار/Airport;وسط المدينة/City Center|Look for connected strokes running right to left, tall spikes and dots above and below. English underneath still leaves many countries possible.
Arabic|Morocco,Tunisia,Algeria|المطار/Aéroport;وسط المدينة/Centre ville;خروج/Sortie|Connected letters and grouped dots identify Arabic. French underneath points toward North Africa.
Cyrillic|Ukraine|Київ/Kyiv;Миколаїв;Ізмаїл/Izmail|The two dots on Ї are a strong Ukrainian clue among Cyrillic signs. Check for Cyrillic letters around it.
Cyrillic|Serbia|Крагујевац/Kragujevac;Чачак/Čačak;Ниш/Niš|Matching Cyrillic and Latin names with pairs like Ч and Č or Ш and Š are common in Serbia. Nearby countries also use both scripts.
Cyrillic|Russia,Bulgaria|Парк;Музей;Аптека|Look for П, И, Я or Ц. Several countries share Cyrillic, so short words rarely settle the country.
Latin|Vietnam|Đà Nẵng;Bến xe;Cầu vượt|Look for tone marks stacked on accented vowels like ế or ượ. Đ together with these marks is a strong Vietnamese clue.
Latin|Poland|Łódź;Gdańsk;Przejście|Look for Ł, ń or ś and clusters like prz. Several together strongly suggest Polish.
Latin|Turkey|Çıkış;Eskişehir;Iğdır|Dotless ı, curved ğ and ş suggest Turkish. Similar letters occur in Azerbaijani too.
Latin|Romania,Moldova|Ieșire;Piață;Stație|Look for commas beneath ș and ț, often with ă. Romanian is used in both Romania and Moldova.
Han characters|Taiwan,Japan|出口;入口;公園|Dense square characters with many crossing strokes are shared by Chinese and Japanese. Look elsewhere for kana to support Japan. Traditional 園 also appears in Taiwan.
Cyrillic|Mongolia|Өндөрхаан;Мөрөн;Өлгий|Ө looks like an O with a bar. Mongolian uses it, as does Kazakh. These town names are Mongolian.
Cyrillic|Bulgaria|Велико Търново;Кърджали;Търговище|The hard sign ъ appears frequently inside Bulgarian words. In Russian it is much less common.
Latin|Iceland|Þingvellir;Höfn í Hornafirði;Suðurland|Look for thorn Þ and eth ð. Thorn is especially helpful for spotting Icelandic.
Latin|Czechia|Říčany;Přerov;Třeboň|An r with a small wedge, ř, is an excellent clue for Czech.
Latin|Hungary|Győr;Főtér;Repülőtér|Double acute accents like ő and ű look like two parallel slashes. Think Hungary.
`.trim().split('\n').map((r,i)=>{let [s,c,w,t]=r.split('|');return {s,c:c.split(','),w:w.split(';'),t,i}})
land.innerHTML='<circle cx="590" cy="75" r="42" fill="#fff2bf"/><path fill="#fff8dc" opacity=".8" d="M20 73q18-12 36-9q28-41 60-5q26-6 49 14ZM420 39q22-11 34-9q20-24 44-2q25-1 36 11Z"/><path fill="#819fa0" d="M0 150L102 87 153 126 200 110 364 210 518 130 557 146 660 78 720 125V320H0"/><path fill="#fff1d7" d="M64 111L102 87 145 120 102 103 95 111 90 104ZM617 107L660 78 700 111 661 95 649 105 646 98Z"/><path fill="#4e8881" d="M0 117L176 198 385 246 558 192 720 137V320H0"/><path fill="#29675e" d="M0 197Q400 340 720 181V320H0"/>'
for(let j=0;j<2;j++)for(let x=0;x<740;x+=9){let y=306- Math.abs(x-360)*.21+j*49,h=20+Math.random()*Math.abs(x-360)*.32;land.innerHTML+='<path fill="'+['#20574e','#123e38'][j]+'" transform="translate('+x+' '+y+') scale('+h/100+')" d="M0 -100L-16 -61H-9L-23 -32H-14L-30 0H30L14 -32H23L9 -61H16Z M-3 0h6v20h-6Z"/>'}
land.innerHTML+='<path fill="#123e38" d="M0 260Q360 347 720 253V320H0"/>'
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let k=Math.floor(Math.random()*(i+1));[a[k],a[i]]=[a[i],a[k]]}return a},unique=a=>[...new Set(a)],scripts=unique(data.map(r=>r.s)),countries=unique(data.flatMap(r=>r.c))
const simple=[0,1,2,3,4,5,8,9,11,16,17,21,22]
function fit(){if(scene.hidden)return;let size=Math.min(58,scene.clientWidth*.11);words.style.fontSize=size+'px';while(size>13&&(board.offsetWidth>scene.clientWidth*.88||board.offsetHeight>scene.clientHeight*.79))words.style.fontSize=--size+'px'}
onresize=fit
const games=[
 ['scripts','Signspotter','Recognize scripts from road signs, including bilingual and trilingual examples.','Writing systems'],
 ['languages','Language detective','Tell related languages apart using distinctive letters, words and endings.','Languages'],
 ['driving','Driving side','Read the traffic, recall local rules and spot regional exceptions.','Driving side']
]
const decks=[
 ['Worldwide','96 signs · 21 scripts','Mix every example, from Hangul and Greek to regional variants of Cyrillic and Latin.'],
 ['Starter','39 signs · 13 scripts','Learn distinctive shapes first. Look for Korean circles, Greek letters and the horizontal line in Devanagari.'],
 ['Advanced','57 signs · 19 clue groups','Compare similar shapes and country-specific spellings, including Lao, Khmer, Ukrainian ї and Czech ř.']
]
const resources=[
 ['Study a country',[
  ['Plonk It','https://www.plonkit.net/guide','Country guides','Missed a round in Brazil? Pick it on the map to learn what gives the country away, then compare clues that narrow it down to a region.','plonkit','World map and country search'],
  ['GeoHints','https://geohints.com/countries/us/licensePlates','US plates','Compare plate colors and designs by state. Check which states require front plates when the lettering is too blurry to read.',null]
 ]],
 ['Practice spotting clues',[
  ['GeoTrainer','https://www.geotrainer.net/','Quick drills','Pick one skill, such as languages or bollards, and repeat it. Start untimed to learn the differences, then try a 60-second sprint.','geotrainer','Regional filters and timed practice options'],
  ['Learnable Meta','https://learnablemeta.com/docs','Street View practice','Learn where to look in a full street scene. A browser userscript adds explanations at selected locations in GeoGuessr. This link opens the setup guide.','learnable','Installation and map guides']
 ]],
 ['Check a detail',[
  ['World Standards','https://www.worldstandards.eu/cars/list-of-left-driving-countries/','Driving side','Use the color-coded map to spot neighboring countries that drive on opposite sides. The list also covers small islands and territories.','driving','Driving-side guide and world map'],
  ['IANA','https://www.iana.org/domains/root/db','Domain registry','Spotted a website ending in .sk on a van? Search the suffix in the official registry and open its entry to see the territory it belongs to.','iana','Searchable top-level domain table'],
  ['Natural Earth','https://www.naturalearthdata.com/','Downloadable maps','Make your own study map with public-domain borders, roads and terrain. These are the source data for the Academy’s driving map.','earth','Map layers and download options']
 ]]
]
function resourcePage(){
 const groups=resources.map(([title,items])=>'<h2>'+title+'</h2>'+items.map(([name,url,tag,summary,id,alt])=>
  '<article class="reference">'+(id?'<button class="preview" aria-label="Enlarge '+name+' screenshot" onclick="showPreview(this)"><img loading="lazy" src="previews/'+id+'.jpg" alt="'+alt+'"><span aria-hidden="true">⤢</span></button>':'')+
  '<div><div class="kicker">'+tag+'</div><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+' ↗</a><p>'+summary+'</p></div></article>'
 ).join('')).join('')
 return '<a href="#home">← Academy</a><h1>Additional resources</h1><p>Tap a screenshot to enlarge it or a site name to open it in a new tab.</p>'+groups+
 '<small>Site previews show the linked websites. Each screenshot belongs to its respective publisher.</small><details class="credits"><summary>Academy photo credits</summary><p>Photographs from Wikimedia Commons. Source and license links also appear after answering.</p>'+photos.map((_,i)=>photoCredit(i)).join('')+'<h2>Utility poles</h2>'+Object.keys(polePhotos).map(poleCredit).join('')+'</details>'
}
function showPreview(button){
 const shot=button.querySelector('img')
 previewImage.src=shot.src
 previewImage.alt=shot.alt
 previewTitle.textContent=button.closest('article').querySelector('a').textContent.replace(' ↗','')
 previewDialog.showModal()
}
games.push(...topics)
function road(keep){
 const away=keep==='Left'?200:400
 const car=(x,rear)=>'<g transform="translate('+x+' 171)"><rect x="-47" y="-4" width="94" height="30" rx="8" fill="#172d35"/><path d="M-55 14V-22L-44-28 -32-54H32L44-28 55-22V14Z" fill="'+(rear?'#f2b53c':'#719eaf')+'" stroke="#19343a" stroke-width="3"/><path d="M-36-29L-27-48H27L36-29Z" fill="#29424b"/><rect x="-16" y="-4" width="32" height="11" fill="#edeada"/><path stroke="'+(rear?'#d7291f':'#fffde0')+'" stroke-width="12" d="M-50-12h24M26-12h24"/>'+(rear?'':'<path d="M-25-11H25" stroke="#223339" stroke-width="7"/>')+'</g>'
 return '<svg viewBox="0 0 600 265" aria-label="Two cars on a two-way road"><rect width="600" height="265" fill="#ade0e9"/><path d="M0 95Q90 15 268 87T600 52V265H0" fill="#80a375"/><path d="M0 265L275 83H325L600 265Z" fill="#5b676b"/><path d="M24 265L277 84M576 265L323 84" stroke="white" stroke-width="4"/><path d="M300 265V85" stroke="white" stroke-width="5" stroke-dasharray="32 17"/>'+car(away,true)+car(600-away,false)+'</svg>'
}
let game=0,deck=0,rounds=[],index,results,current,answers,locked=true
const back=document.querySelector("#back"),hub=document.querySelector('#hub'),play=document.querySelector('#play')
function home(){
 const dueCount=Object.values(saved.cards).filter(p=>p.due<=now()).length
 const remaining=examBank().length
 const tile=i=>{
  const [id,title,desc]=games[i]
  const symbol=['가','ã','⇅','.ch','↱','◎','◉','⌂','⇄','','','','╥','⚑','+34','◒','☀','⌖','1·3'][i]
  return '<section class="subject"><a class="title" href="#'+id+'"><span class="badge tone'+i%4+'">'+symbol+'</span><b>'+title+'</b></a><p>'+desc+'</p><div class="actions"><a class="cta" href="#'+id+([0,4,5,7].includes(i)?'':'/play')+'">'+(i===0?'Choose deck':[4,5,7].includes(i)?'Choose topic':'Practice')+' →</a><button class="secondary" onclick="openGuide('+i+')">'+(i===2?'Map & guide':'Guide')+'</button></div></section>'
 }
 return '<div class="dailyhero"><div class="kicker">5 minutes · Mixed practice</div><h1>Daily training</h1><p>Mix all 16 skills, with extra attention to clues you missed.</p><a class="cta" href="#daily/play">Start daily session →</a><small>'+(saved.daily[today()]||0)+' questions today</small></div>'+
 '<div class="tools"><a href="#progress">My progress ↗</a><a href="#review/play">Review · '+dueCount+'</a></div>'+
 '<nav class="shortcuts"><a href="#poles">Utility poles</a><a href="#combine">Clue combiner</a><a href="#regions">Regions</a><a href="#flags">Flags</a></nav>'+
 '<h2>On the road</h2><div class="subjects">'+[12,4,2].map(tile).join('')+'</div>'+
 '<h2>Words & signs</h2><div class="subjects">'+[0,1,3].map(tile).join('')+'</div>'+
 '<h2>Local identifiers</h2><div class="subjects">'+[13,14,18].map(tile).join('')+'</div>'+
 '<h2>Landscape & direction</h2><div class="subjects">'+[7,16,17].map(tile).join('')+'</div>'+
 '<h2>Places & maps</h2><div class="subjects">'+[5,15,6,8].map(tile).join('')+'</div>'+
 '<a class="deck" href="#exam"><strong>Unseen challenge →</strong><small>'+remaining+' fresh examples left. Try new signs, domains and cities without the guide.</small></a>'+
 '<a class="deck" href="#resources">Additional resources ↗<small>Country guides, imagery credits and more practice.</small></a>'
}
function menu(i){
 const [id,title,desc]=games[i]
 const session=(i>=9&&i<=11)
 const groups=[4,5,7].includes(i)?unique(practiceBank(i).map(x=>x.group)):[]
 const notes=['','Identify the language on 60 signs across 20 languages.','Read traffic direction and match countries to driving rules.','A web suffix identifies a registry. Confirm your location with other clues.','These are simplified examples. Look for combinations of markings, colours and shapes.','Choose a letter on the map. The circles mark locations inside candidate countries. North is up.','December 2026 practice set. Ordinary official road imagery only. Coverage changes over time.','Read written field observations. Landscapes often cross borders.','Compare two options. Photos load from Wikimedia Commons. If a photo is unavailable, you get a written clue.','The clock allows five minutes, plus time to finish your last question.','Missed and scheduled clues from all topics.','These examples are kept out of ordinary practice and guides. A question retires from this assessment once answered. Results are tracked separately on this device.']
 return '<a href="#home">← Academy</a><h1>'+title+'</h1><p>'+desc+' '+(notes[i]||'')+'</p>'+
 (session?'':'<button class="secondary" onclick="openGuide('+i+')">'+(i===2?'Explore the driving map':'Open guide')+'</button>')+
 '<h2>'+(i===0?'Choose a deck':groups.length?'Choose a topic':'Practice')+'</h2>'+
 (i===0?decks.map(([name,size,detail],j)=>'<a class="deck" href="#scripts/play/'+j+'"><strong>'+name+' →</strong><small>'+size+'</small><small>'+detail+'</small></a>').join(''):
 '<a class="deck" href="#'+id+'/play"><strong>'+(groups.length?'Mix topics':i===9?'Start session':i===10?'Start review':i===11?'Start assessment':'Start practice')+' →</strong></a>'+
 groups.map((g,j)=>'<a class="deck" href="#'+id+'/play/'+(j+(i===7?2:1))+'">'+g+' →</a>').join(''))+
 (i===11?'<small>Read the explanation after each choice. You can review mistakes in the summary, but each assessment item is scored only once.</small>':'<small>Read the explanation after each choice. Retry your misses at the end.</small>')
}
function moreGuide(i){
 const bank=practiceBank(i)
 if(i===12)return '<p>Compare the shaft first, then the markings near the ground. Tap a photo to magnify the clue. Look for supporting clues before choosing a country.</p><div class="polegrid">'+bank.map(q=>'<article><b>'+q.r.s+'</b>'+q.art+'<strong>'+q.feature+'</strong><p>'+q.r.t+'</p>'+poleCredit(q.r.s)+'</article>').join('')+'</div>'
 if(i===3)return '<p>Read the final part of the address. Country codes can be used outside their home region.</p>'+domainGroups.map((g,j)=>'<h3>'+['Europe','Asia','Americas','Africa & Oceania'][j]+'</h3><div class="pairs">'+g.map(([code,c])=>'<div class="pair"><b>.'+code+'</b> · '+c+'</div>').join('')+'</div>').join('')
 if(i===5)return '<p>Each dot sits in a country. Use coastlines and borders to orient yourself. In city mode, the correct marker is the city’s location.</p>'+mapGroups.map(group=>'<article>'+mapArt({points:group},group.map(p=>({v:label(p[0])})))+group.map((p,j)=>'<p><b>'+ 'ABCD'[j]+' · '+p[1]+', '+label(p[0])+'</b><br>'+p[5]+'. Borders '+label(p[4])+'.</p>').join('')+'</article>').join('')
 if(i===6)return '<p>Substantial official road coverage, December 2026. Availability varies by road. <a href="https://www.plonkit.net/guide" target="_blank" rel="noopener">Check the current guide</a>.</p>'+coverageRows.map(([c,a,t])=>'<article><b>'+c+' · '+a+'</b><p>'+t+'</p></article>').join('')
 return '<p>These examples narrow the possibilities. Check other clues before committing to a country.</p>'+bank.map(q=>'<article><b>'+q.sign+' · '+q.r.s+'</b><div class="example">'+q.art+'</div><p>'+q.r.t+'</p>'+(i===8?photoCredit(q.photo):'')+'</article>').join('')
}
function route(){
 guide.close();previewDialog.close();stopClock()
 let [where,arg,variant]=location.hash.slice(1).split('/')
 if(where==='field'&&arg==='play'&&variant==='1'){where='poles';variant=''}
 game=games.findIndex(g=>g[0]===where)
 const playing=game>=0&&arg==='play'
 hub.hidden=playing;play.hidden=!playing;locked=true
 if(playing){
  deck=game===0?Number(variant)||0:0
  if(!decks[deck])deck=0
  focusGroup=[4,5,7].includes(game)?unique(practiceBank(game).map(q=>q.group))[Number(variant)-(game===7?2:1)]||'':''
  back.href='#'+((game>=9&&game<=11)?'home':where)
  back.textContent='← '+((game>=9&&game<=11)?'Academy':games[game][1])
  mode.textContent=game===0?decks[deck][0]:focusGroup||games[game][1]
  help.hidden=game===11
  start()
 }else if(where==='resources'){
  hub.innerHTML=resourcePage()
 }else hub.innerHTML=where==='progress'?progress():game>=0?menu(game):home()
 scrollTo(0,0)
}
function openGuide(g){
 guideTitle.textContent=games[g][3]||games[g][1]
 if(g>=3){
  pages.innerHTML=moreGuide(g)
  if(g===8)pages.querySelectorAll('article').forEach(watchPhoto)
  guide.showModal();guide.scrollTop=0;return
 }
 if(g===2){
  pages.innerHTML='<p>On a two-way road, find the car moving away from you. Red tail lights show its rear. The other car faces you.</p>'+road('Left')+'<small>Left-hand traffic. The yellow car is moving away on the left.</small><h3>Driving around the world</h3>'+atlas()+'<h3>Regional patterns</h3>'+patterns.map(t=>'<article>'+t+'</article>').join('')
  connectAtlas()
 }else{
  const rows=g?languages:data
  const sets=g?[[0,1],[2,3],[4,11],[5,6],[7,10],[8,9],[12,17],[14,15],[13,16],[18,19]]:[[0,1,26],[3,4],[5,6,7,8],[9,10,14,15],[11,12,13],[16,17,18],[2,21],[19,20,27,28],[22,23,24,25,29,30,31]]
  pages.innerHTML='<p>'+(g?'Compare common words and accents. A country can use several languages.':'Compare the top lines. Use the other lines to narrow down the country. Country lists show examples.')+'</p><select id="filter" aria-label="Filter guide"><option value="">All comparisons</option>'+unique(rows.map(r=>r.s)).sort().map(s=>'<option>'+s+'</option>').join('')+'</select><div id="entries"></div>'
  const picker=document.querySelector('#filter')
  picker.onchange=()=>{document.querySelector('#entries').innerHTML=sets.filter(a=>!picker.value||a.some(i=>rows[i].s===picker.value)).map(a=>'<article><div class="pairs">'+a.map(i=>{const r=rows[i];return '<div class="pair"><b>'+r.s+'</b><span dir="auto" class="sample">'+r.w[0].split('/')[0]+'</span><small>'+r.c.join(' · ')+'</small></div>'}).join('')+'</div>'+a.map(i=>'<p><b>'+rows[i].s+'</b> · '+rows[i].t+'</p>').join('')+'</article>').join('')}
  picker.onchange()
 }
 guide.showModal();guide.scrollTop=0
}
help.onclick=()=>openGuide(current?.skill??game)
function start(misses){
 stopClock();reviewing=!!misses;ended=false
 rounds=misses||build()
 index=0;results=[]
 if(!rounds.length){
  play.hidden=true;hub.hidden=false
  hub.innerHTML='<a href="#home">← Academy</a><h1>'+(game===11?'Challenge complete':'All caught up')+'</h1><p>'+(game===11?'You have answered every reserved example on this device.':'You have no missed or scheduled clues due now. New mistakes will appear here.')+'</p><a class="cta" href="#progress">See progress →</a>'
  return
 }
 if(game===9&&!misses)runClock()
 show()
}
function stats(){
 const daily=game===9&&!reviewing
 count.textContent=daily?'Question '+(index+1):'Round '+Math.min(index+1,rounds.length)+' / '+rounds.length
 score.textContent='✓ '+results.filter(Boolean).length+' correct'
 bar.innerHTML=(daily?results:rounds).map((_,i)=>'<i style="background:'+(i<results.length?results[i]?'#319669':'#d6704e':index===i?'#ffb42c':'')+'"></i>').join('')
}
function show(){
 options.hidden=false;locked=false;feedback.hidden=next.hidden=true;stats()
 current=rounds[index];started=now()
 const {r,sign,geo,opts,traffic:flow,art,points}=current
 const skill=current.skill??game
 if(game===9||game===10)mode.textContent=games[skill][1]
 help.hidden=game===11
 traffic.hidden=!(art||flow||points);scene.hidden=!traffic.hidden
 traffic.innerHTML=flow?road(flow):art||''
 if(current.photo!=null)watchPhoto(traffic)
 words.innerHTML=sign.split('/').map(w=>'<div dir=auto>'+w+'</div>').join('');fit()
 options.innerHTML=''
 if(opts){
  question.textContent=current.prompt
  note.textContent=points?'Tap a marker or the matching letter.':skill===1?'Choose the language. Countries are examples.':skill===2?'Assume a normal two-way road.':current.repeat?'One more look at an earlier clue.':''
  answers=[r.s]
  draw(opts.map(([v,country,script,tip])=>({v,country,script,tip})))
  if(current.clues)revealClues(current)
  return
 }
question.textContent=geo?'Where could you see this sign?':'Which script is on the top line?'
note.textContent=geo?'Choose the country that fits the top line.':'Focus on the letter shapes in the first line.'
answers=geo?r.c:[r.s]
// Exclude shared scripts across the whole deck, including local uses
// beyond the example signs. Ignore romanized translations on secondary lines.
const extraUses={
 Latin:['Serbia','Cyprus','India','Sri Lanka','Morocco','Tunisia','Algeria','Israel','United Arab Emirates','Qatar','Bahrain','Kuwait','Oman','Jordan','Egypt','Saudi Arabia','Armenia','Georgia','Nepal','Bangladesh','Myanmar','Ukraine','Russia','Mongolia'],
 Arabic:['Israel','India','Bangladesh','Turkey','Thailand','Sri Lanka','Cyprus','Russia'],
 Cyrillic:['Moldova','Romania','Poland','Greece','Cyprus','Israel','Armenia','Georgia'],
 Bengali:['Nepal','Myanmar'],
 Devanagari:['Bangladesh','Sri Lanka'],
 Thai:['Laos','Cambodia'],
 Lao:['Thailand'],
 Khmer:['Thailand','Vietnam','Laos'],
 Burmese:['Thailand'],
 'Han characters':['South Korea','Vietnam','Thailand','Myanmar','Cambodia','Laos'],
 Hangul:['Japan'],
 Greek:['Turkey','Egypt','Armenia','Ukraine','Russia','Georgia'],
 Armenian:['Georgia','Russia','Turkey','Israel','Cyprus','Jordan','Ukraine'],
 Georgian:['Armenia','Turkey','Russia']
}
const excluded=new Set([...data.filter(d=>d.s===r.s).flatMap(d=>d.c),...(extraUses[r.s]||[])])
const target=shuffle(r.c)[0]
const choices=[{country:target,script:r.s,v:geo?target:r.s}]
// Approximate regional centers. Give country questions a stronger distance bias.
const centers={
 'South Korea':[36,128],Japan:[36,138],Taiwan:[24,121],Greece:[39,22],Cyprus:[35,33],Georgia:[42,44],Armenia:[40,45],Thailand:[15,101],Laos:[18,103],Cambodia:[12,105],Myanmar:[21,96],'Sri Lanka':[7,81],India:[21,79],Nepal:[28,84],Bangladesh:[24,90],Israel:[32,35],Jordan:[31,36],'United Arab Emirates':[24,54],Qatar:[25,51],Oman:[21,57],'Saudi Arabia':[24,45],Egypt:[27,30],Kuwait:[29,48],Bahrain:[26,50],Morocco:[32,-6],Tunisia:[34,9],Algeria:[32,3],Ukraine:[49,32],Serbia:[44,21],Russia:[56,40],Bulgaria:[43,25],Vietnam:[16,107],Poland:[52,19],Turkey:[39,35],Romania:[46,25],Moldova:[47,29],Mongolia:[47,104],Iceland:[65,-19],Czechia:[50,15],Hungary:[47,19]
}
const families=[
 ['Latin','Cyrillic','Greek','Armenian'],
 ['Georgian','Armenian','Greek','Hebrew'],
 ['Hangul','Hiragana','Han characters'],
 ['Thai','Lao','Khmer','Burmese'],
 ['Burmese','Sinhala','Kannada','Malayalam','Georgian'],
 ['Tamil','Malayalam','Kannada','Sinhala'],
 ['Bengali','Devanagari','Gujarati'],
 ['Hebrew','Arabic','Armenian'],
 ['Khmer','Bengali','Devanagari','Thai']
]
const twins=[['Thai','Lao'],['Devanagari','Bengali'],['Greek','Cyrillic'],['Sinhala','Burmese'],['Georgian','Armenian'],['Kannada','Malayalam'],['Hangul','Han characters']]
const [lat,lon]=centers[target]
const pool=[]
const regionalLatin=['Slovenia','Austria','Albania']
Object.assign(centers,{Slovenia:[46,15],Austria:[47,14],Albania:[41,20]})
for(const script of scripts){
 if(script===r.s)continue
 const matches=g=>g.includes(r.s)&&g.includes(script)
 const visual=twins.some(matches)?1.4:families.some(matches)?1:0
 const locations=unique(data.filter(d=>d.s===script).flatMap(d=>d.c))
 if(script==='Latin'&&r.s==='Cyrillic')locations.push(...regionalLatin)
 for(const country of locations){
  if(excluded.has(country))continue
  const [y,x]=centers[country]
  const distance=Math.hypot(y-lat,(x-lon)*Math.cos((y+lat)*Math.PI/360))
  const regional=['Serbia','Bulgaria','Ukraine','Russia'].includes(target)&&['Hungary','Czechia','Turkey','Slovenia','Austria','Albania'].includes(country) ? .65 : 0
  const score=regional+(geo?2.5:1.55)/(1+distance/15)+visual*(geo ? .75:1.25)+Math.random()*.48
  pool.push({country,script,v:geo?country:script,score})
 }
}
while(choices.length<4){
 const rank=p=>p.score-(geo ? .42 : 0)*(choices.some(c=>c.script===p.script)?1:0)
 const available=pool.filter(p=>!choices.some(c=>c.country===p.country||(!geo&&c.script===p.script)))
 available.sort((a,b)=>rank(b)-rank(a))
 choices.push(available[0])
}
options.innerHTML=''
 draw(choices)
}
function draw(choices){
 const list=shuffle(choices)
 if(current.points){
  traffic.innerHTML=mapArt(current,list)
  traffic.onclick=e=>{
   const pin=e.target.closest('.pin')
   if(pin&&!locked)options.children[Number(pin.dataset.index)].click()
  }
 }else traffic.onclick=null
 list.forEach(({v,country,script,tip},i)=>{
  const b=document.createElement('button')
  b.innerHTML='<span>'+'ABCD'[i]+'</span><div>'+(current.points?'Marker '+ 'ABCD'[i]:country)+(script?'<small>'+script+'</small>':'')+'</div>'
  b.value=v;b.onclick=()=>guess(b,tip);options.append(b)
 })
}
function guess(b,tip){
 if(locked||options.hidden)return
 locked=true
 const ok=answers.includes(b.value)
 results.push(ok);stats()
 record(current,ok,b.value)
 const {r,points,photo}=current
 let marker=''
 Array.from(options.children).forEach((a,i)=>{
  a.disabled=true
  if(answers.includes(a.value))a.className='good'
  else if(a===b)a.className='bad'
  if(points){
   a.innerHTML='<span>'+'ABCD'[i]+'</span><div>'+a.value+'</div>'
   const pin=traffic.querySelector('[data-index="'+i+'"]')
   if(pin)pin.classList.add(a.className||'other')
   if(a.className==='good'){
    marker='Marker '+'ABCD'[i]+' · '
    traffic.querySelector('[data-land="'+a.value+'"]')?.setAttribute('fill','#62b28a')
   }
  }
 })
 if(photo!=null)traffic.querySelector('.photo b').hidden=false
 const answer=(current.skill??game)===0?r.s+' · '+r.c.join(', '):r.s
 feedback.className=ok?'good':'bad'
 feedback.innerHTML='<b>'+(ok?'Correct!':'Look again')+' · '+marker+answer+'</b><p>'+r.t+'</p>'+(!ok&&tip?'<small><b>Your choice · '+b.value+'</b> '+tip+'</small>':'')+(photo!=null?photoCredit(photo):'')+(current.diagram?'<div class="poletip">'+current.diagram+'<strong>'+current.feature+'</strong></div>'+poleCredit(r.s):'')
 feedback.hidden=next.hidden=false;note.textContent=''
 next.textContent=index+1===rounds.length||(deadline&&now()>=deadline)?'See results →':'Next question →'
 next.onclick=()=>{
  if((deadline&&now()>=deadline)||index+1>=rounds.length)finish()
  else {index++;show()}
  scrollTo(0,0)
 }
 next.scrollIntoView({block:'nearest'})
}
function finish(){
 stopClock();ended=true;stats();scene.hidden=traffic.hidden=help.hidden=true;locked=true;options.innerHTML=''
 const missed=rounds.slice(0,results.length).filter((_,i)=>!results[i])
 question.textContent=results.filter(Boolean).length+' / '+results.length+' correct'
 feedback.className='good'
 feedback.innerHTML=missed.length?'<b>Worth another look</b>'+missed.map(({r,sign})=>'<article><b>'+sign.split('/')[0]+' · '+r.s+'</b><p>'+r.t+'</p></article>').join(''):'Perfect round! Try another set.'
 if(missed.length&&game!==11){
  const b=document.createElement('button')
  b.textContent='Retry misses';b.onclick=()=>{start(shuffle(missed));scrollTo(0,0)};options.append(b)
 }
 next.textContent=game===11?'Next unseen set →':'New round →';next.onclick=()=>{start();scrollTo(0,0)}
}
onhashchange=route
onkeydown=e=>{
 if(guide.open||play.hidden||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 if(!locked&&!options.hidden&&/^[abcd]$/i.test(e.key))options.children['abcd'.indexOf(e.key.toLowerCase())]?.click()
 else if(locked&&e.key==='Enter'&&(!e.target.closest('button,a')||e.target===next)){e.preventDefault();next.click()}
}
route()
