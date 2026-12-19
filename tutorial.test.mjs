import assert from 'node:assert/strict'
import {test} from 'node:test'
import {sea} from './js/frontier.js'
import {act,dist,guided} from './js/match.js'
import {advance,answer,chapters,checkpoint,feedback,recaps,story} from './js/tutorial.js'
import {readProgress} from './js/tutorial-ui.js'

test('损坏、重复及过期的存档条目不会覆盖有效的教学进度',()=>{
 const empty={story:null,drills:[],done:[]}
 for(const raw of ['null','truncated','{}','{"story":[1,-1],"done":42}'])assert.deepEqual(readProgress(raw),empty)
 const mixed=JSON.stringify({story:[5,0],drills:[[0,1],[3,2],[2,10]],done:['story/0/0','story/0/0','drill/4/2','drill/99/0']})
 assert.deepEqual(readProgress(mixed),{story:[5,0],drills:[[0,1]],done:['story/0/0','drill/4/2']})
})

test('定向弹射途中和空间锚点有效期内允许超过 55 米，墨印过期后恢复迷路保护',()=>{
 for(const chapter of [0,4]){
  const c=checkpoint('drill',chapter,2)
  c.b={actor:{floor:false,launch:chapter===0?{speed:32}:null,p:{x:0,y:0,z:0}},flock:{seal:{remaining:chapter===4?30:0}}}
  c.p.x+=81
  assert.equal(advance(c,.05),'playing')
  c.b.flock.seal.remaining=0;c.b.actor.launch=null
  c.b.actor.floor=true
  assert.equal(advance(c,.05),'lost')
 }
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

test('七章 17 步均可独立进入，走动、转向与跳跃由实际状态判定',()=>{
 assert.deepEqual(story.map(ch=>ch.length),[4,3,4,1,2,1,2])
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

test('御风需升够高度、在空中穿环、最后实际落地',()=>{
 const up=start(1)
 up.p.fly=up.b.actor.fly=true
 up.p.y=7.9
 assert.equal(run(up),'playing')
 up.p.y=8
 assert.equal(run(up),'done')
 const gate=start(1,1)
 move(gate)
 gate.p.fly=gate.b.actor.fly=false
 assert.equal(run(gate),'playing')
 gate.p.fly=gate.b.actor.fly=true
 assert.equal(run(gate),'done')
 const land=start(1,2)
 land.p.fly=land.b.actor.fly=false
 assert.equal(run(land),'playing')
 land.p.y=-4
 land.b.actor.floor=true
 assert.equal(run(land),'done')
})

test('切换小地图后拾墨，等待十分钟不换任务，远处按键与松手均不计时',()=>{
 const map=start(2)
 assert.equal(map.radar,false)
 map.radar=true
 assert.equal(run(map),'done')
 for(const index of [1,2]){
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

test('墨纹必须靠近，输错清零，按 1、3、2 得到第三份积分',()=>{
 const c=start(2,3)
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
 assert.equal(c.s.green,30)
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

test('自救等待不会自动脱身，答错不扣次数，答对 12 次回到练习地点',()=>{
 const c=start(4)
 assert.equal(run(c,65),'playing')
 for(let i=0;i<11;i++){
  assert.equal(answer(c,c.p.rune),true)
  assert.equal(run(c),'playing')
 }
 assert.equal(answer(c,c.p.rune%3+1),false)
 assert.equal(feedback(c)[0],11/12)
 assert.equal(answer(c,c.p.rune),true)
 assert.equal(run(c),'done')
 assert.equal(c.p.seal,0)
 assert.equal(dist(c.p,c.step.spawn),0)
})

test('同伴不会自行解封，救援松手损失三成进度，补足后计一次救人',()=>{
 const c=start(4,1)
 assert.equal(run(c,65),'playing')
 assert.ok(c.q.seal)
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
 assert.equal(run(c),'done')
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
