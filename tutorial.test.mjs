import assert from 'node:assert/strict'
import {test} from 'node:test'
import {sea} from './js/frontier.js'
import {act,dist,guided} from './js/match.js'
import {advance,answer,chapters,checkpoint,feedback,recaps,story} from './js/tutorial.js'
import {knownEnemies,sees} from './js/vision.js'
import {readProgress} from './js/tutorial-ui.js'

test('损坏、重复及过期的存档条目不会覆盖有效的教学进度',()=>{
 const empty={story:null,drills:[],done:[]}
 for(const raw of ['null','truncated','{}','{"story":[1,-1],"done":42}'])assert.deepEqual(readProgress(raw),empty)
 const mixed=JSON.stringify({story:[5,0],drills:[[0,1],[3,2],[2,10]],done:['story/0/0','story/0/0','drill/4/2','drill/99/0']})
 assert.deepEqual(readProgress(mixed),{story:[5,0],drills:[[0,1]],done:['story/0/0','drill/4/2']})
 const old={story:[2,3],done:['story/0/2','story/1/1','story/2/3','drill/4/1','story/4/0']}
 assert.deepEqual(readProgress(null,JSON.stringify(old)),{story:[2,2],drills:[],done:['story/0/2','story/2/2']})
})

// Supply only the movement and camera samples normally read from the scene.
// Scoring, rescue, capture and extraction all run through advance → match.tick.
const dt=.05
function start(chapter,index=0){
 const c=checkpoint('story',chapter,index)
 c.b={actor:{fly:c.p.fly,floor:!c.p.fly},view:{yaw:0}}
 c.memory.yaw=c.b.view.yaw
 assert.equal(advance(c,dt),'playing',c.step.title)
 const [progress,text]=feedback(c)
 assert.ok(Number.isFinite(progress))
 assert.equal(typeof text,'string')
 return c
}
function move(c,{x,y,z}=c.target){
 Object.assign(c.p,{x,y,z})
}
function run(c,seconds=dt){
 let result='playing'
 for(let i=0;i<Math.round(seconds/dt)&&result==='playing';i++)result=advance(c,dt)
 return result
}
function hold(c,down){
 act(c.s,c.p,'use',down)
}

test('七章 15 步均可独立进入，走动、转向与跳跃由实际状态判定',()=>{
 assert.deepEqual(story.map(ch=>ch.length),[4,2,3,1,2,1,2])
 assert.equal(chapters.length,story.length)
 assert.equal(recaps.length,story.length)
 const walk=start(0)
 walk.down.add('w')
 assert.equal(run(walk),'playing')
 move(walk)
 assert.equal(run(walk),'done')
 for(const sign of [-1,1]){
  const turn=start(0,1)
  turn.b.view.yaw=sign*.2
  assert.equal(run(turn),'playing')
  turn.b.view.yaw=sign*.55
  assert.equal(run(turn),'done')
 }
 const jump=start(0,2)
 jump.b.actor.floor=false
 assert.equal(run(jump),'playing')
 jump.p.y+=.8
 assert.equal(run(jump),'done')
})

test('过桥落水与迷路会触发重试，重开不保留上次冲刺',()=>{
 const wet=start(0,3)
 wet.down.add('shift')
 wet.p.fast=true
 assert.equal(run(wet),'playing')
 wet.p.y=sea-.26 // Ordinary swimming level in flock.js
 wet.b.actor.swim=true
 assert.equal(run(wet),'lost')
 const far=start(0,3)
 far.p.x+=60
 assert.equal(run(far),'lost')
 const bridge=start(0,3)
 assert.equal(dist(bridge.p,bridge.step.spawn),0)
 move(bridge)
 assert.equal(run(bridge),'playing')
 bridge.down.add('shift')
 bridge.p.fast=true
 assert.equal(run(bridge),'done')
})

test('御风必须实际落圈，破阵必须命中墨卫',()=>{
 const up=start(1)
 move(up);assert.equal(run(up),'playing')
 move(up,up.step.spawn)
 act(up.s,up.p,'dash');assert.equal(run(up,.6),'playing')
 assert(up.p.burst&&up.p.fly)
 assert.equal(run(up,.65),'done')
 const attack=start(1,1)
 act(attack.s,attack.p,'talent')
 assert.equal(run(attack,.3),'playing')
 assert.equal(run(attack,.1),'done');assert.ok(attack.q.frozen)
})

test('切换小地图后拾墨，等待十分钟不换任务，远处按键与松手均不计时',()=>{
 const map=start(2)
 assert.equal(map.radar,false)
 map.radar=true
 assert.equal(sees(map.s,map.p,map.s.ps[2]),false)
 assert.equal(knownEnemies(map.s,map.p).length,1)
 assert.equal(run(map,1.5),'done')
 const index=1
 {
  const c=start(2,index),job=c.s.jobs[0]
  if(index===1){
   assert.equal(run(c,601),'playing')
   assert.equal(c.s.jobs[0],job)
   assert.equal(c.s.phase,'常规')
  }
  hold(c,true)
  assert.equal(run(c,1),'playing')
  assert.equal(job.progress,0)
  hold(c,false)
  move(c)
  hold(c,true)
  assert.equal(run(c,1),'playing')
  const half=job.progress
  assert.ok(Math.abs(half-.5)<1e-6)
  hold(c,false)
  assert.equal(run(c,1),'playing')
  assert.equal(job.progress,half)
  hold(c,true)
  assert.equal(run(c,1),'done')
  assert.equal(c.s.green,10*index)
  assert.equal(c.p.score,10)
  assert.equal(feedback(c)[0],1)
 }
})

test('墨纹必须靠近，输错清零，按 1、3、2 得到第二份积分',()=>{
 const c=start(2,2)
 assert.equal(answer(c,1),false)
 move(c)
 assert.equal(answer(c,1),true)
 assert.equal(answer(c,2),false)
 assert.equal(feedback(c)[0],0)
 for(const digit of [1,3]){
  assert.equal(answer(c,digit),true)
  assert.equal(run(c),'playing')
 }
 assert.equal(answer(c,2),true)
 assert.equal(run(c),'done')
 assert.equal(c.s.green,20)
 assert.equal(feedback(c)[0],1)
})

test('墨卫会沿街追上落单者，重试后可以跑到灯下逃脱',()=>{
 const slow=start(3)
 assert.equal(run(slow,25),'playing')
 slow.p.x+=.5
 assert.equal(run(slow,10),'caught')
 assert.ok(slow.p.seal)
 assert.equal(slow.q.hunts,1)
 const fast=start(3)
 assert.equal(fast.p.seal,0)
 for(let i=0;i<20;i++){
  fast.p.x+=.5
  assert.equal(run(fast),'playing')
 }
 move(fast)
 assert.equal(run(fast),'done')
})

test('多人局真实自救节拍、加时、重按、自动解封和协救速度',()=>{
 assert.equal(run(start(4),60),'expired')
 const wrong=start(4)
 assert.equal(answer(wrong,1),false)
 assert.equal(answer(wrong,2),undefined)
 assert.equal(run(wrong,1.45),'playing')
 assert.equal(wrong.p.runePenalty,2)
 assert.equal(wrong.p.runes,0)
 assert.equal(answer(wrong,1),undefined)
 assert.equal(run(wrong,2),'playing')
 assert.equal(wrong.p.runeLeft,1.5)
 const c=start(4)
 for(let i=0;i<12;i++){
  assert.equal(answer(c,c.p.rune),true)
  assert.equal(answer(c,c.p.rune),undefined)
  assert.equal(run(c,i===0?1.45:1.5),i===11?'done':'playing')
 }
 assert(Math.abs(c.elapsed-18)<1e-6)
 assert.equal(c.p.seal,0)
 assert.equal(dist(c.p,c.step.spawn),0)
 const helper=start(4,1)
 move(helper);hold(helper,true)
 assert.equal(run(helper,10),'done')
 assert(helper.elapsed<c.elapsed)
})

test('协救松手损失三成进度，补足后计一次救人',()=>{
 const c=start(4,1)
 assert.equal(run(start(4,1),61),'expired')
 move(c)
 hold(c,true)
 assert.equal(run(c,5),'playing')
 assert.ok(Math.abs(feedback(c)[0]-.5)<1e-6)
 hold(c,false)
 assert.equal(run(c,1),'playing')
 assert.ok(Math.abs(feedback(c)[0]-.35)<1e-6)
 hold(c,true)
 assert.equal(run(c,6.45),'playing')
 assert.equal(run(c,.1),'done')
 assert.equal(c.p.saves,1)
 assert.equal(c.q.seal,0)
})

test('换边后在四米外不能抓捕，追近时自动封印对方并进入冷却',()=>{
 const c=start(5)
 assert.ok(c.p.h&&!c.q.h)
 c.p.x=c.q.x-4.1
 assert.equal(run(c),'playing')
 c.p.x=c.q.x-3.7
 assert.equal(advance(c,.025),'done')
 assert.deepEqual([c.p.hunts,c.p.cd,c.q.hits,c.s.red],[1,5,1,20])
 assert.ok(c.q.seal)
})

test('补齐十分触发撤离，等待不超时，离开门区只扣一次三成进度，开门后还需两秒',()=>{
 const last=start(6)
 assert.equal(last.s.green,50)
 move(last)
 hold(last,true)
 assert.equal(run(last,2),'done')
 assert.equal(last.s.green,last.s.target)
 assert.equal(last.s.phase,'撤离')
 assert.equal(feedback(last)[0],1)
 const c=start(6,1)
 assert.equal(c.s.doors[0].pads.length,2)
 const d=c.s.doors[0]
 move(c,{...d.pads[0],x:d.x-1})
 run(c,1);assert.equal(c.p.exit,0)
 move(c,c.step.spawn)
 assert.equal(run(c,601),'playing')
 move(c)
 assert.equal(run(c,2),'playing')
 move(c,c.step.spawn)
 assert.equal(run(c,1),'playing')
 assert.ok(Math.abs(c.p.exit-1.4)<1e-6)
 move(c)
 assert.equal(run(c,1.6),'playing')
 assert.ok(guided(c.p))
 move(c,c.step.spawn)
 assert.equal(run(c,1.95),'playing')
 assert.equal(run(c),'done')
 assert.equal(c.p.out,'撤离')
 assert.equal(c.s.win,'逃跑方')
})
