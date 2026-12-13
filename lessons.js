// Each row has a language, example countries, three signs, and a recognition tip.
const languages = `Spanish|Spain · Mexico|Calle del Niño;Desvío a la derecha;Estación de tren|Look for ñ, the article la and endings like -ción. Compare estación with Portuguese estação.
Portuguese|Portugal · Brazil|Estação de comboios;Atenção às obras;Saída de emergência|Look for ã, õ and the ending -ção. Saída means exit, like Spanish salida.
French|France · Belgium|Rue de l’Église;Chaussée rétrécie;Sortie de secours|Rue means street. Compare French sortie with Italian uscita and Spanish salida.
Italian|Italy · Switzerland|Uscita di sicurezza;Piazza della Libertà;Strada chiusa|Look for strada, piazza and articles like della. Final à is common in words like libertà.
Romanian|Romania · Moldova|Ieșire de urgență;Piața Centrală;Stație de autobuz|Look for the comma under ș or ț, often with ă. Compare Romanian piața and Italian piazza.
German|Germany · Austria|Hauptstraße;Ausfahrt freihalten;Fußgängerzone|The letter ß is distinctive. Ausfahrt means vehicle exit. Compare Dutch uitrit.
Dutch|Netherlands · Belgium|Rijksweg;Fietsers oversteken;Uitrit vrijhouden|Look for ij, fiets and uit. Dutch straat has a double a where German Straße has ß.
Polish|Poland|Przejście dla pieszych;Łódź;Dworzec główny|Look for ł, ś and ź or clusters such as prz. Compare Polish główny with Czech hlavní.
Czech|Czechia|Přechod pro chodce;Železniční nádraží;Příjezd zakázán|Ř is a strong Czech clue. Look for ř in pře or pří. Nádraží means railway station.
Slovak|Slovakia|Železničná stanica;Vstup pre peších;Poľná cesta|Look for ľ or the words pre and stanica. Compare Slovak železničná stanica with Czech železniční stanice.
Hungarian|Hungary|Repülőtér;Főút;Gyűjtőhely|Look for two long slashes on ő or ű. Compare these with the two dots on ö and ü.
Turkish|Turkey|Çıkış;Şehir merkezi;Sağa dönülmez|Look for dotless ı, ğ and ş. These letters also occur in Azerbaijani, so use the full phrase.
Vietnamese|Vietnam|Đường một chiều;Bến xe buýt;Cấm rẽ trái|Look for vowels with stacked accents like ế or ấ and a bar across Đ.
Swedish|Sweden · Finland|Järnvägsstation;Vägen avstängd;Övergångsställe|Look for ä and ö with å. Compare Swedish väg with Norwegian vei and Danish vej.
Danish|Denmark|Ensrettet vej;Gågade;Vejen er lukket|Look for vej and gade. Compare Danish vej with Norwegian vei. Both languages use æ, ø and å.
Norwegian|Norway|Veien er stengt;Kjøpesenter;Gågate|Look for vei and gate. Compare Norwegian gågate with Danish gågade.
Finnish|Finland|Rautatieasema;Kävelykatu;Pysäköinti kielletty|Look for doubled vowels and endings such as -katu for street. Pysäköinti means parking.
Icelandic|Iceland|Þjóðvegur;Þingvellir;Gangbraut|Þ and ð together are especially useful. The word braut is common in road names.
Indonesian|Indonesia|Kantor polisi;Rumah sakit;Kantor pos|Compare polisi with Malay polis, rumah sakit with hospital and kantor pos with pejabat pos. Jalan alone fits both.
Malay|Malaysia · Brunei|Balai polis;Lebuh raya;Tempat letak kereta|Look for polis, lebuh raya or kereta for car. Indonesian commonly uses polisi, jalan tol and mobil.`.split('\n').map((line,i)=>{
 const [s,places,examples,t]=line.split('|')
 return {s,c:places.split(' · '),w:examples.split(';'),t,i}
})
const related=[[0,1,2,3,4],[5,6,13,14,15],[7,8,9,10,4],[10,11,12,4],[13,14,15,16,17],[18,19,12,1]]
const left=new Set('Fiji|Tanzania|Papua New Guinea|Indonesia|Kenya|Bahamas|Falkland Is.|Timor-Leste|South Africa|Lesotho|Guyana|Suriname|Jamaica|Zimbabwe|Botswana|Namibia|Zambia|Malawi|Mozambique|eSwatini|Thailand|India|Bangladesh|Bhutan|Nepal|Pakistan|Ireland|Solomon Is.|New Zealand|Australia|Sri Lanka|United Kingdom|Malaysia|Brunei|Japan|N. Cyprus|Cyprus|Uganda|Trinidad and Tobago|Singapore|Malta|Mauritius|Hong Kong|Macau|Maldives|Barbados|Seychelles|Samoa|Tonga'.split('|'))
const side=c=>left.has(c)?'Left':'Right'
const regions=[
 ['United Kingdom','Ireland','Cyprus','Malta','Spain','France','Iceland','Portugal','Italy','Greece','Germany','Sweden','Netherlands'],
 ['Japan','South Korea','Taiwan','China','Hong Kong','Macau','Mongolia'],
 ['Indonesia','Malaysia','Singapore','Thailand','Brunei','Timor-Leste','Cambodia','Vietnam','Laos','Philippines','Myanmar'],
 ['India','Nepal','Bangladesh','Pakistan','Sri Lanka','Bhutan','Afghanistan','Iran','Myanmar','China'],
 ['South Africa','Namibia','Botswana','Kenya','Uganda','Tanzania','Zambia','Zimbabwe','Mozambique','Lesotho','eSwatini','Malawi','Rwanda','Angola','Ethiopia','Madagascar','Ghana','Nigeria','Senegal'],
 ['Guyana','Suriname','Brazil','Colombia','Venezuela','Argentina','Uruguay','Chile','Peru','Ecuador','Bolivia'],
 ['Jamaica','Bahamas','Trinidad and Tobago','Barbados','United States of America','Canada','Mexico','Puerto Rico','Cuba','Dominican Rep.','Belize','Guatemala','Costa Rica'],
 ['Australia','New Zealand','Fiji','Papua New Guinea','Solomon Is.','New Caledonia','Vanuatu']
]
const patterns=[
 'In Europe, remember the four left-driving island countries together — the UK, Ireland, Cyprus and Malta. Mainland Europe generally keeps right.',
 'Japan, Hong Kong and Macau keep left. Mainland China, Taiwan and South Korea keep right.',
 'Thailand keeps left while Myanmar, Laos, Cambodia and Vietnam keep right. Indonesia and Malaysia keep left, unlike the Philippines.',
 'India, Pakistan, Bangladesh, Nepal, Bhutan and Sri Lanka keep left. Myanmar and mainland China keep right.',
 'Much of southern and eastern Africa keeps left. Watch the switch from Kenya to Ethiopia or Uganda to Rwanda. Ghana and Nigeria keep right.',
 'Guyana and Suriname are the two left-driving countries on mainland South America. Brazil and Venezuela keep right.',
 'The US mainland, Canada and Mexico keep right. Jamaica and the Bahamas keep left, while Cuba and Puerto Rico keep right.',
 'Australia, New Zealand, Fiji and Papua New Guinea keep left. Vanuatu and New Caledonia keep right.'
]
const label=c=>({'United States of America':'United States','eSwatini':'Eswatini','Solomon Is.':'Solomon Islands','Dominican Rep.':'Dominican Republic','China':'Mainland China'}[c]||c)
function languageRound(r){
 const close=unique(related.filter(g=>g.includes(r.i)).flat()).filter(i=>i!==r.i)
 const twin=[[0,1],[2,3],[5,6],[8,9],[14,15],[18,19]].find(pair=>pair.includes(r.i))||[]
 const order=unique([...twin,...shuffle(close),...shuffle(languages.map(x=>x.i))])
 const opts=[r]
 for(const i of order){
  if(opts.some(x=>x.c.some(c=>languages[i].c.includes(c))))continue
  opts.push(languages[i])
  if(opts.length===4)break
 }
 return {r,sign:shuffle(r.w)[0],prompt:'Which language is this?',opts:opts.map(x=>[x.s,x.c[0],x.s,x.t])}
}
function drivingRound(country,type){
 const n=regions.findIndex(g=>g.includes(country)),answer=side(country)
 const rule=label(country)+' drives on the '+answer.toLowerCase()+'. '+patterns[n]
 const find=type===1,traffic=type===2
 const others=shuffle(regions[n].filter(c=>side(c)!==answer))
 const alternatives=unique([...others,...shuffle(regions.flat().filter(c=>side(c)!==answer))]).slice(0,3)
 const s=find?label(country):answer
 const sign=find?'Keep '+answer.toLowerCase():label(country)
 const t=traffic?'Follow the car with red tail lights. It is moving away in the '+answer.toLowerCase()+' lane. The white headlights face you in the opposite lane. For example, '+rule:rule
 return {r:{s,t,c:[traffic?'Two-way traffic':find?sign:label(country)]},sign:traffic?'Read the traffic':sign,traffic:traffic?answer:null,
 prompt:find?'Which country fits this rule?':traffic?'Which side does traffic keep to?':'Which side do people drive on?',
 opts:find?[country,...alternatives].map(c=>[label(c),label(c),'',label(c)+' drives on the '+side(c).toLowerCase()+'.']):['Left','Right'].map(v=>[v,v,''])}
}
function driveSet(){
 const ids=shuffle([0,0,0,0,1,1,1,2,2,2])
 const all=unique(regions.flat())
 const a=shuffle(all.filter(c=>left.has(c))),b=shuffle(all.filter(c=>!left.has(c)))
 return shuffle([...a.slice(0,5),...b.slice(0,5)]).map((c,i)=>drivingRound(c,ids[i]))
}
