const fs=require('node:fs'),assert=require('node:assert/strict')
function element(){return {querySelector(){return element()},querySelectorAll(){return []},classList:{add(){}},setAttribute(){},style:{},children:[],set innerHTML(v){this.html=v;this.children=[]},get innerHTML(){return this.html||''},append(x){this.children.push(x)},scrollIntoView(){},close(){},showModal(){}}}
for(const [,id] of fs.readFileSync('index.html','utf8').matchAll(/ id=(\w+)/g))global[id]=element()
const elems={}
global.document={createElement:element,querySelector:s=>global[s.slice(1)]|| (elems[s]??=element())}
global.location={hash:''};global.scrollTo=()=>{}
eval(['lessons.js','atlas.js','artwork.js','decks.js','photos.js','skills.js','practice.js','academy.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n')+`
let tests=0
for(const q of poleBank()){
 assert(q.art.includes('<img')&&!q.art.includes('<svg'))
 assert(q.diagram.includes('<svg')&&poleCredit(q.r.s).includes('commons.wikimedia.org'))
 assert.equal(fs.readFileSync(q.art.split('src="')[1].split('"')[0]).readUInt16BE(),0xffd8)
}
function exercise(q){
 for(const ok of [true,false]){
  start([q])
  if(q.clues){
   assert(options.hidden)
   const reveal=traffic.children[0]
   reveal.onclick();assert(options.hidden)
   reveal.onclick();assert(!options.hidden)
  }
  const buttons=options.children
  assert.equal(buttons.length,q.opts?.length||4)
  assert.equal(buttons.filter(b=>answers.includes(b.value)).length,1)
  assert.equal(new Set(buttons.map(b=>b.innerHTML.split('<div>')[1].split('<')[0])).size,buttons.length)
  if(!game&&!q.skill)for(const b of buttons)if(!answers.includes(b.value))assert(!data.some(d=>d.s===q.r.s&&d.c.includes(b.innerHTML.split('<div>')[1].split('<')[0])))
  const b=buttons.find(b=>answers.includes(b.value)===ok)
  b.onclick();b.onclick()
  assert.deepEqual(results,[ok])
  if(q.diagram)assert(feedback.innerHTML.includes(q.diagram)&&feedback.innerHTML.includes(poleCredit(q.r.s)))
  assert(!feedback.hidden&&!next.hidden&&feedback.innerHTML.includes(q.r.t)&&q.r.t.length>20)
  next.onclick()
  if(!ok&&game!==11){options.children[0].onclick();assert(!locked)}
  tests++
 }
}
for(const hash of ['#home','#resources','#scripts','#scripts/play/0','#scripts/play/1','#scripts/play/2','#languages/play','#driving/play']){
 location.hash=hash;route()
 if(hash==="#resources"){assert.equal((hub.innerHTML.match(/class="reference"/g)||[]).length,7);const shots=[...hub.innerHTML.matchAll(/src="(previews[^"]+)"/g)];assert.equal(shots.length,6);for(const [,path] of shots)assert(fs.statSync(path).size>10000)}
 if(!play.hidden){assert.equal(rounds.length,10);openGuide(game);assert(pages.innerHTML.length>200)}
}
game=0
for(let i=0;i<5;i++)for(const r of data)for(const sign of r.w)for(const geo of [true,false])exercise({r,sign,geo})
game=1
for(const r of languages)for(const sign of r.w)exercise({...languageRound(r),sign})
game=2
for(const c of unique(regions.flat())){
 assert([...boundaries,...islands].some(([name])=>name===c),c)
 for(let k=0;k<3;k++)exercise(drivingRound(c,k))
}
for(game of practiceIds.filter(i=>i>=3)){
 const bank=practiceBank(game)
 assert.equal(new Set(bank.map(q=>q.key)).size,bank.length)
 for(const q of bank){
  if(q.points)for(const [c] of q.points)assert(boundaries.some(b=>b[0]===c),c)
  exercise(q)
 }
 openGuide(game)
 console.log(games[game][1],bank.length)
}
game=11
const hiddenSet=examBank()
assert(!hiddenSet.some(q=>allPractice().some(p=>p.key===q.key)))
for(const q of hiddenSet)exercise(q)
assert.equal(examBank().length,0)
console.log('Unseen',hiddenSet.length)
for(const hash of ['#progress','#domains/play','#roads/play/2','#geography/play/3','#field/play','#duels/play','#coverage/play','#daily/play']){
 location.hash=hash;route()
 if(hash==="#resources"){assert.equal((hub.innerHTML.match(/class="reference"/g)||[]).length,7);const shots=[...hub.innerHTML.matchAll(/src="(previews[^"]+)"/g)];assert.equal(shots.length,6);for(const [,path] of shots)assert(fs.statSync(path).size>10000)}
 if(!play.hidden){
  const initial=current
  const n=rounds.length
  if(initial.clues){const reveal=traffic.children[0];reveal.onclick();reveal.onclick()}
  options.children.find(b=>!answers.includes(b.value)).onclick()
  assert.equal(rounds.length,n+1)
  assert.equal(rounds[3].key,initial.key)
  assert(due(initial))
  if(game===9){deadline=now()-1;next.onclick();assert(ended)}
 }
}
location.hash='#review/play';route();assert(rounds.every(due))
if(current.clues){const reveal=traffic.children[0];reveal.onclick();reveal.onclick()}
options.children.find(b=>answers.includes(b.value)).onclick()
assert(!due(current))
console.log(tests,'answer checks passed')
`)
