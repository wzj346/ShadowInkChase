import assert from 'node:assert/strict'
import {Group,Scene,PerspectiveCamera} from 'three'
import {spaceActors} from './js/actor-spacing.js'
import {BODY_RADIUS} from './js/collision.js'
import {buildGarden} from './js/garden.js'
import {gatePoint,resolveGateMove} from './js/exit-wall.js'
import {newPractice,gifts} from './js/match.js'
import {paintWorld} from './js/match-view.js'
import {ground,nodes,obstacles,pushOut,v} from './js/terrain.js'
import {seeded} from './tools/level-world.mjs'

const step=.025
const here=nodes.town.p
const s=newPractice([{id:'one'},{id:'two'}],0,false)
const remote=p=>{
 const body=new Group()
 body.userData.anchor=v().copy(p)
 return body
}
const empty={flock:{blobs:[]}}
const diameter=2*BODY_RADIUS

// Two players can still pass through the same network position on a
// narrow lane. Their pictures separate, then return to the same anchor.
{
 const r=remote(here),snapshot=JSON.stringify(s)
 for(let i=-10;i<=10;i++){
  const p=here.clone().add(v(i/10))
  spaceActors(empty,s,p,[r],step)
  assert.ok(p.distanceTo(r.position)>=diameter)
  assert.ok(r.position.distanceTo(here)<=1)
  assert.deepEqual(r.userData.anchor,here)
 }
 for(let i=0;i<32;i++)spaceActors(empty,s,here.clone().add(v(4)),[r],step)
 assert.deepEqual(r.position,here)
 assert.equal(JSON.stringify(s),snapshot)
 const above=remote(here.clone().add(v(0,4)))
 spaceActors(empty,s,here,[above],step)
 assert.deepEqual(above.position,above.userData.anchor)
}

// An offset may not place the model in a closed screen or a solid obstacle.
{
 const before=v().copy(gatePoint(s.doors[0],-1,3)),o=remote(before)
 spaceActors(empty,s,before,[o],step)
 assert.ok(o.position.distanceTo(before)>=diameter)
 assert.equal(resolveGateMove(s,before,o.position,true),o.position)
 obstacles.push({x:here.x+1,z:here.z,r:.35,base:here.y,top:here.y+2})
 try{
  const m=remote(here)
  spaceActors(empty,s,here,[m],step)
  const check=m.position.clone()
  pushOut(check)
  assert.deepEqual(check,m.position)
  assert.ok(m.position.distanceTo(here)>=diameter)
  assert.equal(ground(check).y,here.y)
 }finally{obstacles.pop()}
}

// Real player and ambient animation, with the same mesh construction and
// substeps used by the game. Mock only the 2D texture canvas and storage.
const noop=()=>{},gradient=()=>({addColorStop:noop})
const ctx=new Proxy({createRadialGradient:gradient,createLinearGradient:gradient},
 {get:(object,key)=>object[key]??noop})
globalThis.document={createElement:()=>({getContext:()=>ctx}),getElementById:()=>null}
globalThis.window={}
Object.defineProperty(globalThis,'localStorage',{value:{getItem:()=>null,setItem:noop},configurable:true})
const {createFlock}=await import('./js/flock.js')
// A teammate rounds a solid wall between two snapshots. The usual lerp
// would draw their body in the middle of the wall, even on subsequent frames.
{
 const b={scene:new Scene(),camera:new PerspectiveCamera(),
  flock:{blobs:[{d:{gift:'御风'},body:new Group(),root:new Group(),eyes:[]}]}}
 const state=newPractice([{id:'one'},{id:'two'}],0,false)
 state.loot=[]
 const [p,q]=state.ps
 p.z+=4
 obstacles.push({x:here.x,z:here.z,r:1.1,hx:.08,hz:1,base:here.y,top:here.y+2})
 try{
  paintWorld(b,state,p,null,step)
  const model=b.scene.children.find(o=>o.userData.clone)
  assert.equal(model.position.x,q.x)
  q.x=here.x-2
  paintWorld(b,state,p,null,step)
  assert.equal(model.position.x,q.x)
  // On the same side of the wall updates should still be smoothed.
  q.x-=1
  paintWorld(b,state,p,null,step)
  assert.ok(model.position.x>q.x&&model.position.x<q.x+1)
 }finally{paintWorld(b,null);obstacles.pop()}
}
seeded(37471,()=>buildGarden(new Scene()))
const f=createFlock(new Scene(),null),actor=f.blobs[0]
{
 const b={scene:new Scene(),camera:new PerspectiveCamera(),flock:f}
 const state=newPractice([{id:'one'},{id:'two'}],0,false),[p,q]=state.ps
 state.loot=[]
 try{
  paintWorld(b,state,p,null,step)
  const model=b.scene.children.find(o=>o.userData.clone)
  const template=f.blobs.find(a=>a.d.gift===gifts[q.g]&&!a.pet&&a.mode!=='player')
  assert.ok(model&&template)
  assert.equal(model.userData.baseY,template.root.scale.y)
  assert.ok(Math.abs(model.scale.y-template.root.scale.y)<.01)
  const ears=template.ears.map(source=>model.children[template.body.children.indexOf(source)])
  assert.equal(ears.length,2)
  assert.ok(ears.every(ear=>ear?.isMesh))
  for(const source of template.eyes){
   const eye=model.children[template.body.children.indexOf(source)]
   assert.ok(eye.children.every(piece=>piece.visible))
  }
 }finally{paintWorld(b,null)}
}
const residents=f.towns.find(t=>t.group.id==='town').members
const bridge={actor,flock:f}
f.stop(actor)
Object.assign(actor,{mode:'player',floor:true,sign:1,distant:false,safe:here})
actor.p.copy(here)
let steps=0,hidden=0
for(let frame=0;frame<24;frame++){
 actor.vel.set(0,0,-16)
 f.update(step,(frame+1)*step,actor,1,actor.p)
 for(const b of f.blobs)b.root.visible=!b.distant
 const positions=residents.map(b=>b.p.clone())
 spaceActors(bridge,s,s.ps[0],[],step)
 f.syncEyes()
 const player=actor.ball.getWorldPosition(v())
 for(const [i,b] of residents.entries()){
  assert.deepEqual(b.p,positions[i])
  if(!b.root.visible){hidden++;assert.equal(b.shadow.visible,false);continue}
  const center=b.ball.getWorldPosition(v())
  const minRadius=q=>Math.min(...q.ball.getWorldScale(v()).toArray())
  assert.ok(center.distanceTo(player)>minRadius(actor)+minRadius(b))
  if(b.body.position.x||b.body.position.z)steps++
 }
}
assert.equal(residents.length,24)
assert.ok(steps>0)
assert.ok(hidden<24) // a crowded escape must not clear the entire neighbourhood
assert.ok(Math.abs(actor.p.z-here.z+9.6)<1e-5)
console.log('PASS soft actor spacing, walls, gates, town residents and unchanged movement')
