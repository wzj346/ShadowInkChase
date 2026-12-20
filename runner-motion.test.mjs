import assert from 'node:assert/strict'
import {moveRunner,routeDistance} from './js/runner-motion.js'
import {dist,spots} from './js/match.js'
import {sea} from './js/frontier.js'
import {bridges,ground,nodes,obstacle,obstacles,pushOut,v} from './js/terrain.js'

const land=spots.filter(p=>p.y>=sea)
const site=id=>spots.find(x=>x.id===id)
const dt=.05
function go(start,goal,g,brain={},hard=true,step=dt){
 const p={...start,g}
 const limit=routeDistance(p,goal,brain.avoid)/10+35
 for(let t=0;t<limit&&dist(p,goal)>.4;t+=step){
  const before={...p}
  moveRunner(p,brain,goal,step,{hard})
  const blink=p.blinkSerial!==before.blinkSerial
  if(blink){
   assert.equal(g,4)
   assert.equal(p.sample,null)
   assert.equal(p.lock,.5)
  }
  assert(dist(p,before)<=(blink?10:0)+[26,36,32,28,16][g]*step+.0001)
  const q=v().copy(p)
  pushOut(q)
  assert(dist(p,q)<.0001)
  if(brain.avoid)assert(dist(p,brain.avoid)>=8)
 }
 assert(dist(p,goal)<.41,'stalled from '+start.id+' to '+goal.id+' gift '+g)
 return p
}

// Every land site used as both origin and destination by every gift.
for(const [i,a] of land.entries())for(let g=0;g<5;g++)go(a,land[(i+13)%land.length],g)

// This pavilion pillar is normally added only when building the rendered
// garden. A near head-on dash must slide past it rather than oscillating.
obstacle(333,87,.21,-6,0)
try{go(site('lotusLake'),site('port'),0)}finally{obstacles.pop()}

// The off-centre approaches to Bell and Lagoon intersect sloping triangles.
for(const hard of [false,true]){
 go(site('teaHill'),site('desert'),0,{},hard,.025)
 go(site('coral'),site('maple'),0,{},hard,.025)
}

// Changing the job in the middle of a long bridge must choose the correct
// end, without going into open air, reversing first or changing position.
const lane=bridges.find(b=>b.id==='rain-lagoon')
const start=lane.a.clone().lerp(lane.b,.3)
for(const g of [0,2,3,4]){
 const brain={},p={...start,g}
 moveRunner(p,brain,site('lagoon'),dt)
 assert(dist(p,lane.b)<dist(start,lane.b))
 const x=dist(p,lane.a)
 moveRunner(p,brain,site('rain'),dt)
 assert(dist(p,lane.a)<x)
 assert.equal(ground(p).s,lane)
}

// A mobile target may change position without changing its ID.
const cargo={...site('marsh')},carrier={...site('rain'),g:2},brain={}
moveRunner(carrier,brain,cargo,dt)
Object.assign(cargo,site('lagoon'))
go(carrier,cargo,2,brain)

// Distinct cache entries for guarded and open routes. Test same-island
// detours on the actual off-centre spawn, including diagonal approaches.
const [a,b,guard]=['town','bamboo','ruin'].map(site)
const open=routeDistance(a,b)
assert(routeDistance(a,b,guard)>open)
assert.equal(routeDistance(a,b),open)
go(a,b,3,{avoid:guard})
for(const avoid of land){
 const p=nodes[avoid.id].p
 for(const angle of [0,Math.PI/2,Math.PI/4,-Math.PI/4]){
  const u=v(Math.cos(angle),0,Math.sin(angle))
  go(p.clone().addScaledVector(u,16),p.clone().addScaledVector(u,-16),0,{avoid})
 }
}

// Continuous evasion should not stack extra altitude each tick. Casts are
// restricted to real fire/recovery rates, with no diagonal steering in flight.
const wind={...site('town'),g:1},pilot={}
let next=0
for(let i=0;i<160;i++){
 const was=wind.windRush
 moveRunner(wind,pilot,{x:wind.x+22,y:wind.y,z:wind.z},dt,{evade:true})
 if(!was&&wind.windRush){
  assert(i>=next)
  next=i+59
 }
 assert(wind.y<=site('town').y+5.01)
}
assert(next>120)
console.log('Runner navigation passed: '+land.length+' sites × 5 gifts, bridge rerouting, guards, flight and cooldowns.')
