import assert from 'node:assert/strict'
import {bodyBlocked, gallery, ground, heightAt, nearest, nodes, overheadAt, sweepMove, v} from './js/terrain.js'
import {galleryWaypoints} from './js/town-gallery.js'
import {clearLine} from './js/match.js'
import {visibleAt} from './js/vision.js'
import {inspectWorld} from './tools/level-world.mjs'

const {parts,move}=await inspectWorld()
assert(parts.some(q=>q.name==='枕河镇 · 灯廊'))
const at=(x,z,h=0)=>nodes.town.p.clone().add(v(x,h,z))
const [deck,west,east]=gallery
const top=at(7.8,28.4,3.2),under=at(7.8,28.4)
const state={arena:true,phase:'常规',doors:[]}
assert.equal(ground(top).s,deck)
assert.equal(ground(under).s.id,'town')
assert.equal(nearest(top),nodes.town)
assert(top.distanceTo(under)<4)
for(const [a,b] of [[under,top],[top,under]]){
 assert(!visibleAt(state,a,b)&&!clearLine(a,b),'caught through a floor')
 assert(bodyBlocked(a,b))
}
const ceiling=sweepMove(under,at(7.8,28.4,7))
assert(ceiling.y>under.y&&ceiling.y+.76<top.y-.45)
assert.equal(ceiling.x,under.x)
assert.equal(ceiling.z,under.z)
assert.deepEqual(sweepMove(at(7.8,28.4,7),under.clone()),top)

for(const stair of [west,east]){
 assert(!bodyBlocked(stair.a,stair.b))
 assert(clearLine(stair.a,stair.b))
 const mid=stair.a.clone().lerp(stair.b,.5)
 assert.equal(ground(mid).s,stair)
 assert(!overheadAt(mid),'cannot shade into a solid staircase')
 assert(bodyBlocked(mid.clone().setY(under.y),mid.clone().setY(under.y)),'hollow stair')
 const steps=galleryWaypoints(stair.a,top)
 assert.equal(steps[0],stair.b)
 const path=[stair.a,...steps]
 for(const mode of ['步行','冲刺'])for(const points of [path,path.slice().reverse()]){
  const trial=move(points,{mode,frame(p){
   const level=Math.max(...gallery.map(s=>heightAt(s,p.x,p.z,.05)??-Infinity))
   assert(Math.abs(p.y-level)<.04,'left the staircase')
  }})
  assert(trial.ok&&!trial.air,'stuck or airborne on stair')
 }
}
for(const mode of ['步行','冲刺']){
 const lower=move([at(-8,28.4),at(16,28.4)],{mode,frame:p=>assert.equal(p.y,under.y)})
 assert(lower.ok&&!lower.air,'underpass obstructed')
 const drop=move([top,at(7.8,21)],{mode})
 assert(drop.ok&&drop.air>.4,'missing jump-off')
}
// Retarget on every frame, including turns from a stair landing to a
// narrow bay between posts. The first straight leg must always be clear.
for(const [a,b] of [[west.a,at(6.76,26.45,3.2)],[at(-2.49,29.6,3.2),at(-.19,26.32,3.16444)],
                    [at(.116,19.831,.281),at(20.858,28.183,2.374)]]){
 const p=a.clone()
 for(let i=0;i<95&&p.distanceTo(b)>.01;i++){
  const [next]=galleryWaypoints(p,b)
  assert(!bodyBlocked(p,next),'turn clips a railing')
  p.lerp(next,Math.min(1,.4/p.distanceTo(next)))
 }
 assert(p.distanceTo(b)<.01,'landing loop')
}
console.log('灯廊通过 · 双向梯道、上下两层、楼板遮挡、跃下和追击转角')
