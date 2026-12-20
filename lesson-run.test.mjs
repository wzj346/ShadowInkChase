import assert from 'node:assert/strict'
import {inspectWorld} from './tools/level-world.mjs'
import {createRunLesson,runFrame,runView,selectRoute,recoverRun} from './js/lesson-run.js'
import {act,dist,guided} from './js/match.js'
import {runeOpen} from './js/rescue.js'
import {NORMAL_SPEED} from './js/speed.js'
import {resolveGateMove,exitGate} from './js/exit-gate.js'
import {arenaVision,sees,teamSees} from './js/vision.js'

await inspectWorld()
function session(hz){
 const c=createRunLesson(),dt=1/hz,{s,p}=c
 function face(){
  const d=dist(p,c.target)
  if(d>.01)p.dir={x:(c.target.x-p.x)/d,y:0,z:(c.target.z-p.z)/d}
  c.aim=false
 }
 face()
 function until(test,seconds=12,move=false){
  for(let i=0;i<hz*seconds&&!test()&&c.outcome==='playing';i++){
   if(c.aim)face()
   if(move&&!p.cast&&!p.burst){
    const q={x:p.x+p.dir.x*NORMAL_SPEED*dt,y:p.y,z:p.z+p.dir.z*NORMAL_SPEED*dt}
    Object.assign(p,resolveGateMove(s,p,q))
   }
   runFrame(c,dt)
   const v=runView(c)
   assert.ok(v.title&&v.text&&v.pace&&v.info&&v.ratio>=0&&v.ratio<=1.000001)
  }
  assert.ok(test(),JSON.stringify([c.stage,c.outcome,runView(c)]))
 }
 function approach(r=2.8){until(()=>dist(p,c.target)<r,7,true)}
 function use(stage){
  act(s,p,'use',true)
  until(()=>c.stage===stage)
  act(s,p,'use',false)
 }
 function job(){
  selectRoute(c,2)
  assert.equal(p.tracked,c.safe.uid)
  approach();use('chase')
  assert.equal(s.green,10)
  assert.ok(!c.q.seal&&teamSees(s,p,c.h))
 }
 function rescue(){
  until(()=>c.stage==='help',4,true)
  assert.equal(s.red,20*(1+p.hits))
  assert.equal(c.q.runeSpan,1.5)
  approach();use('pair')
  assert.equal(p.saves,1)
 }
 function pair(){
  assert.ok(c.helped)
  assert.equal(s.jobs[0].need,2)
  approach();use('gate')
  assert.equal(s.phase,'撤离')
  assert.equal(s.green,20)
  assert.deepEqual(s.doors[0].pads,exitGate({id:'town'}).pads)
 }
 function escape(){
  selectRoute(c,2)
  approach(1.2)
  assert.ok(!sees(s,p,c.h)&&teamSees(s,p,c.h),'scout shares a guard hidden by the screen')
  until(()=>guided(p))
  assert.equal(p.exitPad,0)
  assert.match(runView(c).text,/接引/)
  until(()=>c.outcome==='won')
  assert.equal(s.ps.filter(p=>p.out==='撤离').length,2)
  assert.equal(p.out,'撤离')
  assert.equal(s.phase,'结算')
  assert.equal(s.win,'逃跑方')
 }
 return {c,until,approach,use,face,job,rescue,pair,escape}
}
for(const hz of [20,40,60,120]){
 const t=session(hz),{s,p,near}=t.c
 assert.ok(s.tutorial&&s.scrimmage&&s.arena&&arenaVision(s))
 assert.deepEqual([s.green,s.red,s.target],[0,0,20])
 assert.equal(p.tracked,near.uid)
 runFrame(t.c,45)
 assert.equal(s.t,0)
 t.job();t.rescue();t.pair();t.escape()
}
{
 const t=session(40),{c}=t,{s,p,q}=c
 t.job();t.face()
 act(s,p,'dash')
 assert.equal(p.burst.kind,'穿流')
 t.until(()=>c.stage==='help')
 assert.ok(p.moveSerial===1&&dist(q,p)<=18)
 act(s,p,'talent')
 assert.equal(p.cast.kind,'牵莲')
 t.until(()=>q.lotusHelp>0)
 assert.equal(q.lotusHelp,4/12)
 t.until(()=>c.stage==='pair',14)
 assert.ok(c.lotus&&!p.saves)
 t.pair();t.escape()
}
{
 const t=session(40),{c}=t
 t.until(()=>c.outcome==='lost',3,true)
 assert.match(runView(c).summary,/西市/)
 assert.ok(recoverRun(c))
 assert.equal(c.stage,'self')
 const answer=wrong=>act(c.s,c.p,'rune',{id:c.p.runeId,key:wrong?c.p.rune%3+1:c.p.rune})
 answer(true)
 t.until(()=>c.p.runeDelay>0)
 assert.equal(c.p.runePenalty,2)
 for(let i=0;i<12;i++){
  t.until(()=>runeOpen(c.p))
  answer(false)
  t.until(()=>c.p.runes>i||c.stage==='job')
 }
 assert.equal(c.stage,'job');assert.equal(c.p.hits,1);assert.equal(c.chosen,2)
 assert.equal(c.s.green,0);assert.equal(c.p.immune,5)
 assert.ok(!recoverRun(c))
 t.job();t.rescue();t.pair();t.escape()
}
{
 const t=session(40),{c}=t
 t.job();t.rescue();t.pair()
 selectRoute(c,1)
 t.until(()=>c.outcome==='lost',6,true)
 assert.equal(c.p.out,'淘汰')
 assert.match(runView(c).summary,/淘汰/)
}
console.log('PASS 零分逃方实战、观察与选任务、穿流、牵莲与近救、自救再战、双人得分、墙边选印与真实结算')
