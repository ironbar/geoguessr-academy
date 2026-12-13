const storageKey='academy-v1',day=86400000
const transient=location.search==='?preview=1'
let saved={cards:{},totals:{},confusions:{},seen:{},daily:{}},local=true
try{const old=!transient&&localStorage.getItem(storageKey);if(old)saved=JSON.parse(old)}catch{local=false}
const today=()=>new Date().toDateString()
function persist(){
 if(transient)return
 try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch{local=false}
}
let timer,deadline=0,started=0,ended=false,focusGroup='',reviewing=false
const now=()=>Date.now()
// The clock includes reading feedback. Once time elapses, finish the current question.
function recorded(q){return saved.cards[q.key]}
function due(q){return recorded(q)?.due<=now()}
function weight(q){
 const p=recorded(q)
 return (due(q)?9:!p?4:p.lastMiss?3:1)*(0.25+Math.random())
}
function practiceBank(i){
 switch(i){
 case 0:return data.filter(r=>game!==0||!deck||simple.includes(r.i)===(deck===1)).map(r=>({skill:0,key:'script-'+r.i,r,sign:shuffle(r.w)[0],geo:Math.random()<.5||r.s==='Latin'}))
 case 1:return languages.map(r=>({...languageRound(r),skill:1,key:'language-'+r.s}))
 case 2:return unique(regions.flat()).map((c,i)=>({...drivingRound(c,Math.random()<.5?1:0),skill:2,key:'drive-'+c,country:label(c)})).concat(['Japan','Spain'].map(c=>({...drivingRound(c,2),skill:2,key:'traffic-'+side(c)})))
 case 3:return domainGroups.flatMap(g=>g.map(row=>domainCard(g,row)))
 case 4:return roadData.map(r=>visualCard(4,r))
 case 5:return geoSet()
 case 6:return coverageRows.map(coverageCard)
 case 7:return fieldData.filter(r=>r[0]!=='Utility pole').map(r=>visualCard(7,r))
 case 8:return duels.map(duelCard)
 default:return newBanks[i-12]()
 }
}
function allPractice(){return practiceIds.flatMap(practiceBank)}
function examBank(){
 const extra=[
 ['Spain','Spanish','Avenida de la Constitución'],['Estação','Portuguese','Praça do Comércio'],['France','French','Rue de la République'],['Italia','Italian','Piazza del Duomo'],
 ['Germany','German','Bahnhofstraße'],['Poland','Polish','Przejazd kolejowy'],['Czechia','Czech','Říční ulice'],['Turkey','Turkish','Bağdat Caddesi'],['Sweden','Swedish','Vägen till sjön'],['Denmark','Danish','Nørrebrogade'],['Finland','Finnish','Rautatiekatu'],['Iceland','Icelandic','Þórsgata']
 ]
 const lang=extra.map(([,s,sign])=>{
  const r=languages.find(v=>v.s===s)
  return {...languageRound(r),sign,r:{...r,t:sign+' · '+r.t},key:'exam-'+s,skill:1}
 })
 const domains=['lu Luxembourg','mt Malta','ge Georgia','am Armenia','uz Uzbekistan','np Nepal','ve Venezuela','py Paraguay','ao Angola','et Ethiopia','zm Zambia','zw Zimbabwe','rw Rwanda','cm Cameroon','mu Mauritius'].filter(v=>!v.startsWith('np')).map((v,i)=>{
  const x=[v.slice(0,2),v.slice(3)]
  return domainCard([...domainGroups[i<2?0:i<5?1:i<7?2:3],x],x,'local')
 })
 return [...geoSet(heldMaps,true),...lang,...domains].filter(q=>!saved.seen[q.key])
}
function pick(bank,n){
 return bank.map(q=>[q,weight(q)]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(a=>a[0])
}
function build(){
 if(game===11)return shuffle(examBank()).slice(0,10)
 if(game===10)return pick(allPractice().filter(q=>due(q)||recorded(q)?.lastMiss),10)
 if(game===9){
  const groups=practiceIds.map(i=>pick(practiceBank(i),12))
  const queue=[]
  while(groups.some(g=>g.length)){
   const batch=groups.filter(g=>g.length).map(g=>g.shift())
   queue.push(...shuffle(batch).sort((a,b)=>Number(due(b))-Number(due(a))))
  }
  return queue
 }
 const pool=practiceBank(game).filter(q=>!focusGroup||q.group===focusGroup)
 if(game===2)return shuffle([...pick(pool.filter(q=>q.traffic),2),...pick(pool.filter(q=>!q.traffic),8)])
 if(game===5&&!focusGroup)return shuffle(['Countries','Cities','Neighbors'].flatMap((g,i)=>pick(pool.filter(q=>q.group===g),i===0?4:3)))
 return pick(pool,10)
}
function stopClock(){
 clearInterval(timer);deadline=0
 document.querySelector('#clock').hidden=true
}
function runClock(){
 deadline=now()+300000
 const clock=document.querySelector('#clock')
 clock.hidden=false
 function tick(){
  const s=Math.max(0,Math.ceil((deadline-now())/1000))
  clock.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' remaining'
  if(!s){clearInterval(timer);clock.textContent=locked?'Time is up':'Time is up · Finish this question';if(locked)next.textContent='See results →'}
 }
 tick();timer=setInterval(tick,500)
}
function record(q,ok,value){
 if(!q.key)return
 const ms=Math.max(0,now()-started)
 const topic=game===11?'exam':q.skill
 const t=saved.totals[topic]??={n:0,right:0,ms:0}
 t.n++;t.right+=Number(ok);t.ms+=ms
 if(game===9&&!reviewing)saved.daily[today()]=(saved.daily[today()]||0)+1
 if(game===11){saved.seen[q.key]=true;persist();return}
 const p=saved.cards[q.key]??={streak:0}
 p.streak=ok?Math.min(6,p.streak+1):0
 p.due=now()+[0,1,3,7,14,30,60][p.streak]*day
 p.lastMiss=!ok
 if(!ok){
  const target=q.geo?q.r.c.join(' / '):q.r.s
  const pair=target+' → '+value
  if(!['Left','Right','Yes','No'].includes(value))saved.confusions[pair]=(saved.confusions[pair]||0)+1
  if(!reviewing&&index+3<rounds.length&&!q.repeat){
   const fresh=practiceBank(q.skill).find(x=>x.key===q.key)
   rounds.splice(index+3,0,{...(fresh||q),repeat:true})
  }
 }
 persist()
}
function progress(){
 const entries=Object.entries(saved.totals),all=entries.reduce((s,[,t])=>s+t.n,0)
 const dueCount=allPractice().filter(q=>due(q)).length
 const conf=Object.entries(saved.confusions).sort((a,b)=>b[1]-a[1]).slice(0,10)
 return '<a href="#home">← Academy</a><h1>Your progress</h1><p>'+all+' answers · '+dueCount+' due for review · '+(saved.daily[today()]||0)+' daily answers today</p>'+
 (dueCount?'<a class="cta" href="#review/play">Review due clues →</a>':'')+
 '<h2>Accuracy and response time</h2>'+(entries.length?entries.map(([i,t])=>{
 const pct=Math.round(t.right/t.n*100)
 return '<section class="deck"><div class="row"><strong>'+games[i==='exam'?11:i][1]+'</strong><b>'+pct+'%</b></div><progress value="'+t.right+'" max="'+t.n+'"></progress><small>'+t.right+' / '+t.n+' correct · '+(t.ms/t.n/1000).toFixed(1)+' seconds per answer</small></section>'
 }).join(''):'<p>Complete a question to start tracking your practice.</p>')+
 '<h2>Frequent mix-ups</h2><p>Correct answer → your choice</p>'+
 (conf.map(([pair,n])=>'<article class="row">'+pair+'<b>× '+n+'</b></article>').join('')||'<small>No country or script mix-ups yet.</small>')+
 '<h2>How review works</h2><p>A missed clue is due immediately. When enough questions remain it returns after two other questions. Correct answers schedule the next review in 1, 3, 7, 14, 30 or 60 days. The daily mix gives priority to due and unfamiliar clues.</p><small>'+
 (local?'Stored only in this browser. Clearing site data removes your history.':'Storage is unavailable. Your results last only for this session.')+' Response time includes time spent reading a guide before answering.</small>'
}
