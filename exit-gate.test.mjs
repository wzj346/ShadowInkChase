import assert from 'node:assert/strict'
import {inspectWorld} from './tools/level-world.mjs'
import {spots,gates,dist,create,tick,warp} from './js/match.js'
import {decks,ground,obstacles,heightAt,rooftops,docks,bridges} from './js/terrain.js'
import {sea,landY} from './js/frontier.js'
import {exitGate,exitPad,chooseExitGates,gatePoint,gateWaypoint,resolveGateMove,blockedByGate,nearestPad} from './js/exit-gate.js'
import {paintGate,drawGate} from './js/exit-art.js'
import {POST_DEPTH} from './js/exit-wall.js'
import {BODY_RADIUS} from './js/collision.js'
import {moveRunner} from './js/runner-motion.js'
import {visibleDoors} from './js/balance-intel.js'
import {setupTalents} from './js/talents.js'

const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-6,x+' vs '+y)
const land=spots.filter(q=>q.y>=sea)
const before=land.map(exitGate)
await inspectWorld()
const doors=land.map(exitGate)
let routes=0
assert.equal(doors.length,45)
assert.deepEqual(doors,before)
for(const d of doors){
 const s={arena:true,doors:[d]}
 const at=(...a)=>gatePoint(d,...a)
 const island=decks.find(q=>q.id===d.id)
 close(dist(d,island.p),island.r-5)
 close(dist(d.pads[0],d.pads[1]),16)
 for(const b of bridges){
  if(b.from.id===d.id)assert.ok(dist(d,b.a)>17)
  if(b.to.id===d.id)assert.ok(dist(d,b.b)>17)
 }
 for(const a of docks)if(a.deck.id===d.id)assert.ok(dist(d,a.a)>17)
 for(const g of gates)for(const a of d.pads)assert.ok(dist(a,g)>12)
 // Verify the actual island and model registrations, not just the atlas.
 for(let u=-11;u<=11;u++)for(let w=0;w<=12;w++){
  const p=at(u,w)
  assert.equal(ground(p)?.s.id,d.id)
  assert.ok(landY(p.x,p.z)<=d.y+.05)
  for(const o of obstacles)if(o.base<d.y+9&&o.top>d.y+.05)
   assert.ok(Math.hypot(o.x-p.x,o.z-p.z)>o.r+.31,d.id)
  for(const roof of rooftops){
   const y=heightAt(roof,p.x,p.z)
   assert.ok(y===null||y<=d.y||y>d.y+9,d.id)
  }
 }
 for(const [i,p] of d.pads.entries()){
  assert.equal(nearestPad(d,p),p)
  assert.equal(exitPad(s,p).index,i)
  assert.equal(exitPad(s,{...p,y:d.y+1}).index,i)
  for(const h of [-1,1.1,8])assert.equal(exitPad(s,{...p,y:d.y+h}),null)
  for(const key of ['fly','dashing','shade','windRush','jump','cast','body','burst','disguise'])
   assert.equal(exitPad(s,{...p,[key]:true}),null)
  assert.equal(exitPad(s,at(i?8:-8,-2)),null)
 }
 assert.equal(exitPad(s,d),null)
 assert.ok(blockedByGate(s,at(1,2),at(-1,2)))
 assert.ok(blockedByGate(s,at(8,2),at(8,-2)))
 assert.ok(!blockedByGate(s,at(1,9),at(-1,9)))
 assert.ok(!blockedByGate(s,at(1,2,9),at(-1,2,9)))
 const a=at(8,9),b=at(8,-3)
 assert.equal(resolveGateMove({doors:[d]},a,b),b)
 assert.deepEqual(resolveGateMove(s,a,b,true),a)
 const clipped=resolveGateMove(s,a,b)
 assert.ok(!blockedByGate(s,a,clipped)&&dist(clipped,b)>3)
 assert.ok(dist(resolveGateMove(s,a,at(3,-3)),at(3,POST_DEPTH/2+BODY_RADIUS))<.002)
 const turn=gateWaypoint(d,d.pads[0],d.pads[1])
 assert.ok(!blockedByGate(s,d.pads[0],turn)&&dist(turn,d.pads[1])>5)

 function approach(from,pad,g){
  const p={...from,g},brain={}
  for(let i=0;i<650&&dist(p,pad)>1;i++){
   const prev={...p}
   moveRunner(p,brain,pad,.025,{state:s,hard:true})
   assert.ok(!blockedByGate(s,prev,p))
  }
  assert.equal(exitPad(s,p)?.pad,pad,d.id+' school '+g)
  routes++
 }
 // A gate can have a clear forecourt and still sit behind an impassable
 // building. Check approaches from every bridge mouth and both spawn points.
 const entry=[island.p,land.find(q=>q.id===d.id)]
 for(const b of bridges){
  if(b.from.id===d.id)entry.push(b.a)
  if(b.to.id===d.id)entry.push(b.b)
 }
 for(const from of entry)for(const pad of d.pads)approach(from,pad,0)
 for(let g=0;g<5;g++)for(const from of [at(0,-2),d.pads[1]])approach(from,d.pads[0],g)
}

const chosen=chooseExitGates(land,3,()=>.651,land.slice(3,5))
assert.deepEqual(chooseExitGates(land,3,()=>.651,land.slice(3,5)),chosen)
for(const count of [2,3])for(const seed of [0,.15,.75,.9999]){
 const set=chooseExitGates(land,count,()=>seed)
 assert.equal(set.length,count)
 for(const a of set)for(const b of set)if(a!==b)assert.ok(dist(a,b)>245)
}
const d=chosen[0]
const model=paintGate((_,build)=>build(),null,d,1)
model.updateMatrixWorld()
for(const mesh of model.children){
 assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
 mesh.geometry.dispose();mesh.material.dispose()
}
const arcs=[]
const context=new Proxy({arc:(x,y)=>arcs.push({x,y:d.y,z:y})},{get:(o,k)=>o[k]??(()=>{})})
drawGate(context,p=>p.x,p=>p.z,d,true)
for(const [i,p] of d.pads.entries())close(dist(arcs[i],p),0)
drawGate(context,p=>p.x,p=>p.z,d,false)
assert.equal(arcs.length,4)

const s=create([{id:'h',h:true},{id:'p'}],0)
const [h,p]=s.ps
Object.assign(s,{arena:true,doors:[d],phase:'撤离',left:180,radius:6,lead:'逃跑方'})
setupTalents(s)
assert.equal(visibleDoors(s,h).length,0)
assert.equal(visibleDoors(s,p)[0],d)
assert.equal(exitPad({...s,doors:[land[0]]},land[0]).index,0)
warp(h,gatePoint(d,-1,3));warp(p,gatePoint(d,1,3))
tick(s,.025)
assert.ok(!p.out&&!p.exit&&!h.hunts)
warp(h,gatePoint(d,0,30));warp(p,d.pads[0])
p.immune=5
for(let i=0;i<19;i++)tick(s,.025)
assert.equal(p.immune,0)
assert.ok(!s.effects.some(e=>e.kind==='门铃'))
tick(s,.025)
const bell=s.effects.find(e=>e.kind==='门铃')
assert.ok(bell&&dist(bell.from,d)<1e-8&&bell.h)
for(let i=0;i<20;i++)tick(s,.025)
assert.equal(p.exitDoor,d.id)
assert.equal(p.exitPad,0)
close(p.exit,1)
p.frozen=.04;tick(s,.025)
close(p.exit,1)
p.pull={from:d.pads[0],to:d.pads[0],left:.05};tick(s,.025)
close(p.exit,1)
p.pull=null
Object.assign(p,d.pads[1]);tick(s,.025)
assert.equal(p.exitPad,1)
close(p.exit,.725)
for(let i=0;i<91;i++)tick(s,.025)
close(p.exit,3)
Object.assign(p,gatePoint(d,0,12))
for(let i=0;i<80;i++)tick(s,.025)
assert.equal(p.out,'撤离')
assert.equal(s.win,'逃跑方')
console.log('PASS 45 wall gates, 90 seals, '+routes+' routing trials, physical barriers, map and real match timing')
