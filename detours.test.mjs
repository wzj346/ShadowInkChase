import assert from 'node:assert/strict'
import {bodyBlocked,crossings,decks,nodes,obstacle,obstacles,pushOut,townRooms,v,wall} from './js/terrain.js'
import {moveRunner} from './js/runner-motion.js'
import {resolveGateMove} from './js/exit-wall.js'
import {exitGate} from './js/exit-gate.js'
import {sea} from './js/frontier.js'
import {spots} from './js/match.js'
import {inspectWorld,seeded} from './tools/level-world.mjs'

const state={arena:true,doors:[]}
let count=0
function walk(deck,a,b,{guard,dt=.05,evade=false,direct=false}={}){
 const brain={guard},p={...a,g:2,h:!guard&&!evade}
 const speed=a.y<sea?32:16
 const limit=3.2+a.distanceTo(b)*2/16
 const route=deck.id+' '+JSON.stringify({a,b,guard,dt,direct,evade})
 for(let t=0;t<limit;t+=dt){
  const prev=v().copy(p)
  moveRunner(p,brain,b,dt,{state,evade,direct})
  assert(prev.distanceTo(p)<=dt*speed+1e-5,'speed exceeded '+route)
  assert(!bodyBlocked(prev,p),'crossed solid '+route)
  assert(resolveGateMove(state,prev,p,true)===p,'crossed gate '+route)
  assert(deck.p.distanceTo(p)<=deck.r+.05,'left deck '+route)
  if(guard)assert(guard.distanceTo(p)>=8,'entered guard reach '+route)
  if(b.distanceTo(p)<.15){count++;return}
 }
 assert.fail('stalled '+route)
}

// Thin walls, a passable gap and an uninterrupted row of round obstacles.
const town=decks.find(d=>d.id==='town'),{x,y,z}=town.p
const point=(i,j)=>v(x+i,y,z+j)
const base=obstacles.length
for(let i=0;i<3;i++){
 try{
  if(i===0){
   wall(x,z,.1,5,y,y+5)
   const predicted=point(.05,0),p={...point(8,0),g:2,h:true},brain={}
   for(let k=0;k<30;k++)moveRunner(p,brain,predicted,.025,{state,direct:true})
   assert(!bodyBlocked(p,p)&&predicted.distanceTo(p)<.5,'stop just outside a blocked prediction')
   assert(predicted.equals(point(.05,0)),'preserve pursuit target')
  }
  if(i===1)for(const side of [-1,1])wall(x,z+3.2*side,.1,2,y,y+5)
  if(i===2)for(let k=-4;k<=4;k++)obstacle(x,z+k,.78,y,y+5)
  for(const k of [-5,-2,0,2,5]){
   walk(town,point(-14,k),point(14,k),{evade:k===-2,direct:k===2,dt:k===0?.1:.025})
  }
 }finally{obstacles.length=base}
}
// A pillar occupies the runner's preferred arc around a guarding hunter.
obstacle(x,z+9.5,1.6,y,y+5)
try{walk(town,point(16,0),point(-16,0),{guard:town.p})}
finally{obstacles.length=base}

// Use the actual garden geometry for bridge mouths, jobs, houses and exits.
await inspectWorld()
const islands=decks.filter(d=>nodes[d.id].remote)
// The guard and two shore rocks leave just a sliver of walkable shore.
walk(islands.find(d=>d.id==='islet'),v(-105.091523,-11.8,575.727622),v(-56.577042,-11.8,595.479204),
 {guard:v(-67.670487,-11.8,599.864668)})
for(const d of islands){
 const lips=d.links.map(n=>crossings(nodes[d.id],n)[0].p)
 const tasks=[d.p,v().copy(spots.find(a=>a.id===d.id))]
 for(const a of lips){
  for(const b of tasks){walk(d,a,b);walk(d,b,a)}
  for(const b of lips)if(a!==b)walk(d,a,b)
 }
 if(d===town){
  const rooms=townRooms.map(([i,j])=>point(i,j))
  for(const a of [...lips,...rooms,...tasks])for(const b of rooms)if(a!==b)walk(d,a,b)
 }
 if(d.p.y>=sea){
  const gate=exitGate({id:d.id})
  state.doors=[gate]
  for(const a of lips)for(const b of gate.pads)walk(d,a,v().copy(b))
  state.doors=[]
 }
}
// Optional deterministic stress test with staggered host frame durations.
function free(d){
 for(let i=0;i<20;i++){
  const a=Math.random()*2*Math.PI,r=(d.r-.75)*Math.sqrt(Math.random())
  const p=d.p.clone().add(v(r*Math.cos(a),0,r*Math.sin(a)))
  const q=p.clone()
  pushOut(q)
  if(p.distanceTo(q)<1e-7)return p
 }
 return d.p
}
if(process.argv.includes('--stress'))for(const guarded of [false,true])seeded(968,()=>{
 for(const d of islands){
  const samples=['town','bamboo','ruin'].includes(d.id)?500:90
  for(let i=0;i<samples;i++){
   const a=free(d),b=free(d),guard=guarded?free(d):null
   if(guard&&(a.distanceTo(guard)<9||b.distanceTo(guard)<9))continue
   walk(d,a,b,{dt:[.025,.05,.08,.13][i%4],guard,direct:!guarded&&i%2===1})
  }
 }
})
console.log('Arena obstacle navigation passed on '+count+' routes.')
