import assert from 'node:assert/strict'
import {inspectWorld} from './tools/level-world.mjs'
import {gallery,ground,bodyBlocked,nodes,v} from './js/terrain.js'
import {moveRunner,routeDistance} from './js/runner-motion.js'
import {advanceTown,windows,screens} from './js/town.js'
import {resolveGateMove} from './js/exit-wall.js'
import {create,dist,start,tick,warp} from './js/match.js'
import {beginSeal} from './js/rescue.js'

await inspectWorld()
const dt=.05
const at=(x,z,y=0)=>nodes.town.p.clone().add(v(x,y,z))
const near=(a,dx,dz)=>v(a.x+dx,a.y,a.z+dz)
let cases=0
function travel(origin,goal,{h=false,screen,windowCd,direct=false}={}){
 const p={...origin,g:2,h,ai:true,warp:0,windowCd},brain={}
 const state={arena:true,phase:'常规',doors:[],ps:[p]}
 if(screen)state.boards=[{id:screen.id,left:6,cool:30}]
 const actions=[]
 const limit=routeDistance(p,goal,null,true)/12+5
 for(let elapsed=0;elapsed<=limit;elapsed+=dt){
  const prev=v().copy(p),was=p.townAction
  advanceTown(state,dt)
  moveRunner(p,brain,goal,dt,{state,direct})
  if(!was&&p.townAction)actions.push(p.townAction.kind)
  if(!was&&!p.townAction){
   assert(dist(prev,p)<=dt*16+1e-5,'exceeded movement budget')
   assert(!bodyBlocked(prev,p),'crossed a solid')
   assert.equal(resolveGateMove(state,prev,p,true),p,'crossed a closed screen')
   assert(Math.abs(ground(p).y-p.y)<.26,'left floor')
  }
  if(!p.townAction&&dist(p,goal)<.05){
   cases++
   return {elapsed,actions,p}
  }
 }
 assert.fail('stalled '+JSON.stringify({origin,goal,x:p.x,y:p.y,z:p.z}))
}

// Approach at an angle, use a real timed vault, and respect its cooldown.
for(const w of windows)for(const side of [-1,1])for(const h of [false,true]){
 const from=near(w,1.8,side*2.96),to=near(w,0,side*-3)
 assert(bodyBlocked(from,to))
 const trip=travel(from,to,{h,direct:h})
 assert.deepEqual(trip.actions,['vault'])
 assert(trip.p.windowCd>0&&trip.elapsed>=(h?.78:.42))
 const back=travel(to,from,{h,windowCd:trip.p.windowCd})
 assert.deepEqual(back.actions,[])
}

// There are no extraction gates in this test. A lowered screen alone must
// still block a lane, including for the team which dropped the screen.
for(const w of screens)for(const side of [-1,1])for(const h of [false,true]){
 const trip=travel(near(w,0,6*side),near(w,0,-6*side),{h,screen:w})
 assert.deepEqual(trip.actions,h?['break']:[])
 if(h)assert(trip.elapsed>=.85)
 assert(trip.elapsed<6,'waited for the screen to disappear')
}

// Route via both staircases, including targets on a step and the exposed lip.
for(const stair of gallery.slice(1)){
 const step=stair.a.clone().lerp(stair.b,.6)
 const approach=stair.a.clone().add(v(-3*stair.ux,0,-3*stair.uz))
 const top=at(6.76,26.45,3.2)
 travel(approach,step,{h:true,direct:true})
 travel(step,top,{h:true})
 travel(top,approach)
}
for(const neighbour of nodes.town.links){
 const top=at(6,28.4,3.2)
 travel(neighbour.p,top,{h:true})
 travel(top,neighbour.p)
}

// In a real chase the hunter directly underneath cannot hit through the
// floor. A radar sighting should lead them up the stairs to a legal capture.
{
 const s=create([{id:'runner'}],1,false,227)
 s.arena=true;start(s)
 const [runner,hunter]=s.ps
 warp(runner,at(10,28,3.2));warp(hunter,at(10,28))
 hunter.g=2;hunter.skillCd=90;runner.immune=0;s.loot=[];s.refills=[]
 tick(s,dt)
 assert(!runner.seal)
 for(let i=0;i<100&&!runner.seal;i++)tick(s,dt)
 assert(runner.seal&&hunter.hunts===1&&hunter.y>nodes.town.p.y+2.5)
}

// Rescue reach alone is insufficient. The AI must leave the ground floor
// before it can start to lift a seal on the deck above.
{
 const s=create([{id:'h',h:true},{id:'r',ai:true},{id:'b',ai:true}],0,false,227)
 s.arena=true;start(s)
 const [h,r,b]=s.ps
 warp(h,nodes.star.p);warp(r,at(10,28,3.2));warp(b,at(10,28))
 r.hits=1;b.g=3;b.skillCd=90;r.immune=b.immune=0;s.loot=[];s.refills=[]
 beginSeal(s,r,()=>2)
 tick(s,dt)
 assert(!b.use&&!r.rescue)
 for(let i=0;i<100&&!b.use;i++)tick(s,dt)
 assert(b.use&&b.useTarget===r.id&&r.rescue>0&&b.y>nodes.town.p.y+2.5)
}
console.log('Town AI passed '+cases+' navigation cases, upstairs pursuit and rescue.')
