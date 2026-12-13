const fs=require('node:fs'),assert=require('node:assert/strict')
function element(){return {style:{},children:[],set innerHTML(v){this.html=v;this.children=[]},get innerHTML(){return this.html||''},append(x){this.children.push(x)},scrollIntoView(){},close(){},showModal(){}}}
for(const [,id] of fs.readFileSync('index.html','utf8').matchAll(/ id=(\w+)/g))global[id]=element()
const elems={}
global.document={createElement:element,querySelector:s=>global[s.slice(1)]|| (elems[s]??=element())}
global.location={hash:''};global.scrollTo=()=>{}
eval(['lessons.js','atlas.js','academy.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n;\n')+`
let tests=0
function exercise(q){
 for(const ok of [true,false]){
  start([q])
  const buttons=options.children
  assert.equal(buttons.length,q.opts?.length||4)
  assert.equal(buttons.filter(b=>answers.includes(b.value)).length,1)
  assert.equal(new Set(buttons.map(b=>b.innerHTML.split('<div>')[1].split('<')[0])).size,buttons.length)
  if(!game)for(const b of buttons)if(!answers.includes(b.value))assert(!data.some(d=>d.s===q.r.s&&d.c.includes(b.innerHTML.split('<div>')[1].split('<')[0])))
  const b=buttons.find(b=>answers.includes(b.value)===ok)
  b.onclick();b.onclick()
  assert.deepEqual(results,[ok])
  assert(!feedback.hidden&&!next.hidden&&feedback.innerHTML.includes(q.r.t)&&q.r.t.length>20)
  next.onclick()
  if(!ok){options.children[0].onclick();assert(!locked)}
  tests++
 }
}
for(const hash of ['#home','#resources','#scripts','#scripts/play/0','#scripts/play/1','#scripts/play/2','#languages/play','#driving/play']){
 location.hash=hash;route()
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
console.log(tests,'answer checks passed')
`)
