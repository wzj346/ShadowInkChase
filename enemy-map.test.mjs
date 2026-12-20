import assert from 'node:assert/strict'
import {create} from './js/match.js'
import {projectState,validSnapshot} from './js/network.js'
import {mapDots} from './js/match-view.js'
import {CLOSE,NORMAL,WIDE} from './js/radar.js'

const at=(x,y=-4,z=76)=>({x:-308+x,y,z})
const wire=o=>JSON.parse(JSON.stringify(o))
const point=a=>({x:a.x,y:a.y,z:a.z})

function arena(){
 const s=create([{id:'runner',name:'甲'},{id:'mate',name:'乙'},{id:'hunter',name:'丙',h:true}],0)
 Object.assign(s,{arena:true,phase:'常规',left:220})
 const [r,m,h]=s.ps
 Object.assign(r,at(0));Object.assign(m,at(-80));Object.assign(h,at(300))
 return {s,r,m,h}
}
function sent(s,p){
 const data=wire(projectState(s,p.id))
 assert.ok(validSnapshot(data))
 return data
}

// Both sides receive every opposing player actor, even far outside sight.
{
 const {s,r,m,h}=arena()
 const runner=sent(s,r)
 assert.deepEqual(runner.vision.enemies,[point(h)])
 assert.equal(runner.ps.find(q=>q.id==='hunter').hidden,true)
 assert.equal(runner.ps.find(q=>q.id==='hunter').x,undefined)
 const hunter=sent(s,h)
 assert.deepEqual(hunter.vision.enemies,[point(r),point(m)])
 // AI opponents are opponents too.
 h.ai=true
 assert.deepEqual(sent(s,r).vision.enemies,[point(h)])
 h.ai=false
 // A new client rejects snapshots without the enemy list or with bad points.
 const broken=wire(runner)
 delete broken.vision.enemies
 assert.equal(validSnapshot(broken),false)
 broken.vision.enemies=[{x:NaN,y:0,z:0}]
 assert.equal(validSnapshot(broken),false)
 // Departed, eliminated and disguised players leave the minimap list.
 m.away=1000
 assert.deepEqual(sent(s,h).vision.enemies,[point(r)])
 m.away=0;m.out='撤离'
 assert.deepEqual(sent(s,h).vision.enemies,[point(r)])
 r.disguise='茶罐'
 assert.deepEqual(sent(s,h).vision.enemies,[])
}

// A small recording 2D context separates position dots from edge arrows.
const fills=[]
let path=[]
const ctx=new Proxy({
 fillStyle:'',strokeStyle:'',lineWidth:0,font:'',textAlign:'',globalAlpha:1,lineJoin:'',
 measureText(){return {width:8}},
 beginPath(){path=[]},
 moveTo(x,y){path.push(['m',x,y])},
 lineTo(x,y){path.push(['l',x,y])},
 arc(x,y,r){path.push(['a',x,y,r])},
 fill(){fills.push({color:String(this.fillStyle),path:[...path]})},
 getAttribute(){return null}
},{get:(o,k)=>o[k]??(()=>{})})
const terrainCtx=new Proxy({measureText(){return {width:8}}},{get:(o,k)=>o[k]??(()=>{})})
const canvas={width:360,height:360,getContext:()=>ctx,getAttribute:()=>null,setAttribute(){}}
globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>terrainCtx}),getElementById:()=>null}

function marks(state,viewer,range=NORMAL){
 fills.length=0
 mapDots(canvas,state,viewer,true,undefined,range)
 return fills.filter(f=>f.color==='#c3362a')
}
const isDot=m=>m.path.some(o=>o[0]==='a'&&o[3]===12)
const isArrow=m=>m.path.some(o=>o[0]==='m'&&o[1]===0&&o[2]===-15)

try{
 assert.deepEqual([CLOSE,NORMAL,WIDE],[90,200,400])
 // Offline host and remote client both use the same minimap rule.
 for(const remote of [false,true]){
  const {s,r,h}=arena()
  Object.assign(h,at(50))
  const state=remote?sent(s,r):s
  const viewer=state.ps.find(q=>q.id==='runner')
  assert.equal(marks(state,viewer,NORMAL).length,1)
  assert(isDot(marks(state,viewer,NORMAL)[0]))
  if(remote)continue
  Object.assign(h,at(250))
  const far=marks(state,viewer,NORMAL)
  assert.equal(far.length,1)
  assert(isArrow(far[0]))
  // Holding Y widens the view without changing the rule.
  assert(isDot(marks(state,viewer,WIDE)[0]))
  // Close pursuit shrinks the radius; the arrow follows the current edge.
  Object.assign(h,at(70))
  assert(isDot(marks(state,viewer,CLOSE)[0]))
  Object.assign(h,at(110))
  assert(isArrow(marks(state,viewer,CLOSE)[0]))
  // Disguises and tutorials keep their original stealth behaviour.
  h.disguise='茶罐'
  assert.equal(marks(state,viewer,NORMAL).length,0)
  delete h.disguise
  s.tutorial=true
  assert.equal(marks(state,viewer,NORMAL).length,0)
  s.tutorial=false
  assert.equal(marks(state,viewer,NORMAL).length,1)
 }
 // The other side sees the runner without any shared sight either.
 const {s,h,r,m}=arena()
 Object.assign(h,at(0));Object.assign(r,at(50));m.away=1000
 const remote=sent(s,h)
 const hunter=remote.ps.find(q=>q.id==='hunter')
 const seen=marks(remote,hunter,NORMAL)
 assert.equal(seen.length,1)
 assert(isDot(seen[0]))
}finally{
 delete globalThis.document
}
console.log('小地图双方常显对手、内外标记与协议投影通过')
