import assert from 'node:assert/strict'
import {drills} from './js/tutorial-drills.js'
import {checkpoint,advance} from './js/tutorial.js'
import {act,dist,gates,gifts} from './js/match.js'
import {ground} from './js/terrain.js'
import {visibleAt} from './js/vision.js'

const dt=.025
function enter(g,i){
 const c=checkpoint('drill',g,i),{p,step}=c
 assert.equal(c.s.arena,true)
 assert.equal(p.g,g)
 assert.equal(p.h,i===2)
 assert.equal(ground(p)?.y,p.y)
 assert.ok(p.dir.z<-.99,step.title+' 训练场初始朝向')
 assert.equal(c.s.phase,'常规')
 for(const field of ['title','text','hint','demo'])assert.ok(step[field].trim())
 for(const key of step.keys)assert.ok(step.text.includes('['+key+']'))
 assert.equal(step.check(c),false,step.title+' 不能自动完成')
 assert.equal(run(c,.1),false,step.title+' 静止不能完成')
 return c
}
function run(c,seconds){
 for(let n=0;n<Math.round(seconds/dt);n++){
  const result=advance(c,dt)
  const [ratio,label]=c.step.feedback(c)
  assert.ok(ratio>=0&&ratio<=1&&label.trim(),c.step.title+' 进度越界 '+ratio)
  if(result==='done')return true
  assert.equal(result,'playing',c.step.title)
 }
 return false
}
function press(c,key,relay){
 c.pressed.add(key)
 act(c.s,c.p,{q:'dash',r:'talent',e:'use'}[key],key==='e'?true:relay)
}
const pass=(c,time)=>assert.ok(run(c,time),c.step.title+' 未完成，'+c.step.feedback(c)[1])

assert.equal(drills.length,gifts.length)
for(const [g,course] of drills.entries()){
 assert.equal(course.length,3)
 let c=enter(g,0)
 Object.assign(c.p,{x:c.target.x,z:c.target.z})
 assert.ok(!run(c,.1),'走进圈内不能替代位移')
 c=enter(g,0)
 c.p.dir.z=1
 press(c,'q')
 assert.ok(!run(c,1.4),'背向目标位移不应完成')
 assert.ok(c.p.moveSerial===1)
 Object.assign(c.p,{x:c.target.x,z:c.target.z})
 assert.ok(!run(c,.1),'位移落空后再走到目标不应完成')
 c=enter(g,0)
 press(c,'q')
 pass(c,1.4)
 assert.ok(c.p.moveSerial===1&&dist(c.p,c.target)<.1)
}

let c=enter(0,1)
press(c,'r');assert.ok(!run(c,1)&&c.p.disguise)
c.p.x+=.4
assert.ok(!run(c,.2)&&!c.p.disguise,'自行现形不能算主动收回')
press(c,'r');assert.ok(!run(c,.2),'再施放时不能补记主动收回')
c=enter(0,1)
press(c,'r');assert.ok(!run(c,1)&&c.p.disguise)
press(c,'r');pass(c,.1)
c=enter(0,2)
press(c,'r');assert.ok(!run(c,1.3)&&c.s.traps[0].arm>0)
assert.ok(!run(c,.8)&&!c.q.frozen)
pass(c,3)
assert.ok(c.q.frozen&&c.s.traps.length===0,'应由真正触线完成')

c=enter(1,1)
c.p.dir.z=1
press(c,'r');assert.ok(!run(c,.6)&&!c.q.frozen,'未命中不能过关')
c=enter(1,1)
press(c,'r');pass(c,.5)
assert.ok(c.q.frozen&&c.q.resist)
c=enter(1,2)
assert.ok(!visibleAt(c.s,c.p,c.q)&&!c.target,'听岚不应直接显示目标')
press(c,'r');pass(c,.8)
assert.ok(c.s.effects.some(e=>e.kind==='听岚'&&e.h))

c=enter(2,1)
press(c,'r');assert.ok(!run(c,.5))
c.p.x+=.6
assert.ok(!run(c,1.5)&&!c.q.lotusHelp,'移动打断不能过关')
c=enter(2,1)
press(c,'r');pass(c,2)
assert.equal(c.q.lotusHelp,4/12)
assert.ok(c.q.seal>0)
c=enter(2,2)
const distance=dist(c.p,c.q)
press(c,'r');pass(c,1)
assert.equal(distance-dist(c.p,c.q),4)

c=enter(3,1)
press(c,'r');assert.ok(!run(c,.2))
press(c,'r');assert.ok(!run(c,.2),'原地收回不算探路')
c=enter(3,1)
press(c,'r');c.p.z-=6
assert.ok(!run(c,8.1)&&!c.p.body,'超时回归不算主动收回')
press(c,'r');assert.ok(!run(c,.1))
c=enter(3,1)
press(c,'r')
for(let i=0;i<20;i++){c.p.z-=.32;assert.ok(!run(c,dt))}
assert.ok(c.memory.explored&&c.p.body)
press(c,'r');pass(c,.1)
assert.ok(!c.p.body&&dist(c.p,c.step.spawn)<.01)
c=enter(3,2)
press(c,'r');assert.ok(!run(c,1.2)&&c.p.veil>0)
assert.ok(c.memory.trace&&c.p.fake)
press(c,'r');pass(c,.1)
assert.ok(!c.p.veil&&c.p.lock>0)

c=enter(4,1)
press(c,'r');assert.ok(!run(c,.2))
assert.equal(c.s.paths[0].uses,2)
press(c,'e');pass(c,.1)
assert.equal(c.s.paths[0].uses,1)
c=enter(4,2)
press(c,'r',-1);assert.ok(!run(c,.1)&&!c.p.cast)
press(c,'r',c.step.relay)
assert.ok(!run(c,2)&&c.s.effects.some(e=>e.kind==='移阵预警'))
pass(c,.4)
assert.ok(dist(c.p,gates[c.step.relay])<.01&&c.p.lock>0)
console.log('通过五系 15 项竞技练习，含真实施法、命中、位移、交互与误触检查')
