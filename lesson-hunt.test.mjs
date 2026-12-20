import assert from 'node:assert/strict'
import {inspectWorld} from './tools/level-world.mjs'
import {createHuntLesson,huntFrame,huntView} from './js/lesson-hunt.js'
import {act,canCatch,dist,clearLine,radius} from './js/match.js'
import {bearing} from './js/navigation.js'
import {tierSpeed} from './js/speed.js'
import {resolveGateMove,exitGate} from './js/exit-gate.js'
import {arenaVision} from './js/vision.js'

await inspectWorld()
// Match the tutorial's heading controls, automatic turns and real walls.
// Neither player nor opponents are teleported from the test harness.
function play(hz=40,reduced=false){
 const c=createHuntLesson(),{p,step,s}=c
 const controls=bearing(),dt=1/hz
 const view={yaw:Math.atan2(p.x-step.face.x,p.z-step.face.z)}
 function frame(key='',fast=false){
  if(c.aim){view.yaw=Math.atan2(p.x-c.target.x,p.z-c.target.z);c.aim=false}
  const thrust=controls.step(view,0,key==='w'?1:key==='s'?-1:0,dt,reduced)
  const length=thrust*tierSpeed(p,fast)*dt
  if(!p.cast&&!p.burst){
   p.dir={x:-Math.sin(view.yaw),y:0,z:-Math.cos(view.yaw)}
   const a={x:p.x+length*p.dir.x,y:p.y,z:p.z+length*p.dir.z}
   Object.assign(p,resolveGateMove(s,p,a))
  }
  return huntFrame(c,dt)
 }
 function hold(key,seconds){
  for(let i=0;i<Math.round(seconds*hz)&&c.outcome==='playing';i++)frame(key)
 }
 function until(key,check,fast=false){
  for(let i=0;i<20*hz&&!check()&&c.outcome==='playing';i++)frame(key,fast)
  assert.ok(check(),JSON.stringify(huntView(c)))
 }
 function regular(){
  until('w',()=>p.hunts===1)
  assert.ok(c.east.seal&&s.red===20&&p.cd>4.9)
  assert.equal(huntView(c).ratio,.5)
  until('w',()=>huntView(c).title==='等抓捕恢复')
  hold('w',.15)
  assert.ok(dist(p,c.west)<=radius(p)&&clearLine(p,c.west))
  assert.ok(!canCatch(p)&&p.cd>0&&!c.west.out)
  until('',()=>c.stage==='gate')
  assert.ok(p.hunts===2&&p.cd>4.9&&!c.east.seal)
  assert.equal(s.phase,'撤离')
  assert.equal(s.red,40)
  assert.deepEqual(s.doors[0].pads,exitGate({id:'town'}).pads)
 }
 function right(){
  until('w',()=>huntView(c).title==='守住右印')
  hold('w',.15)
  until('',()=>c.stage==='switch')
  assert.equal(c.east.out,'淘汰')
  assert.equal(p.finalHits,1)
  assert.ok(p.cd>4.9)
 }
 function left(){
  until('w',()=>huntView(c).title==='守住左印')
  hold('w',.15)
  until('',()=>c.outcome==='won')
  assert.equal(s.win,'抓捕方')
  assert.equal(s.phase,'结算')
  assert.equal(c.third.out,'撤离')
  assert.equal(c.west.out,'淘汰')
  assert.equal(p.finalHits,2)
  assert.equal(huntView(c).ratio,1)
  assert.ok(huntView(c).summary)
  assert.equal(huntFrame(c,1),'won')
 }
 return {c,hold,until,frame,regular,right,left}
}

{
 const {c,hold}=play()
 const {s,p}=c
 assert.ok(s.tutorial&&s.scrimmage&&arenaVision(s)&&p.h&&p.id==='旅人')
 assert.equal(s.n,3)
 assert.ok(s.ps.every(q=>!q.out&&!q.seal))
 assert.equal(s.red,0)
 assert.ok(clearLine(p,c.target))
 hold('',45)
 assert.ok(!c.started&&!s.t&&!s.win&&!s.locked&&!p.hunts)
 assert.match(huntView(c).text,/短局/)
 hold('w',.2)
 s.pause=2
 const before=JSON.stringify(s)
 hold('',3)
 assert.equal(JSON.stringify(s),before)
 s.pause=0
 hold('',27)
 assert.equal(c.outcome,'lost')
 assert.match(huntView(c).summary,/任务/)
}
for(const hz of [20,40,60,120])for(const reduced of [false,true]){
 const t=play(hz,reduced)
 t.regular();t.right();t.left()
}
{
 const {c,until,right,left}=play()
 const {s,p,west}=c
 act(s,p,'dash')
 assert.equal(p.burst.kind,'穿流')
 until('w',()=>p.hunts===1)
 until('w',()=>dist(west,p)<14)
 act(s,p,'talent')
 assert.equal(p.cast.kind,'回潮')
 until('',()=>west.pull)
 until('',()=>!west.pull)
 assert.ok(!p.skillCd&&west.resist>0)
 until('w',()=>huntView(c).title==='等抓捕恢复')
 until('',()=>c.stage==='gate')
 right();left()
}
{
 const t=play()
 t.regular();t.right()
 t.hold('',20)
 assert.equal(t.c.outcome,'lost')
 assert.equal(t.c.s.win,'逃跑方')
 assert.match(huntView(t.c).summary,/换防/)
}
console.log('PASS 追方零分开局、真实追捕和冷却、穿流与回潮、双印换防、任务与守门失败和过半结算')
