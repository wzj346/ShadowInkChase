import assert from 'node:assert/strict'
import {create,act,tick,final,newPractice,verdict,warp} from '../js/match.js'
import {beginSeal} from '../js/rescue.js'
import {visibleJobs,visibleDoors} from '../js/balance-intel.js'

function room(n=1){
 const s=create([{id:'H',h:true},...Array.from({length:n},(_,i)=>({id:'R'+i}))],0)
 Object.assign(s,{phase:'常规',left:600,clock:0,events:[]})
 for(const [i,p] of s.ps.entries())warp(p,{x:i*100,y:43,z:0})
 return s
}
function patrol(x,y,z,now=10,special=false){
 const s=room(),[h,r]=s.ps
 h.ai=true;h.g=1
 r.x=500
 s.jobs=[{uid:7,id:'hidden',kind:0,x,y,z,need:1,progress:0,idle:0,born:0,
  seconds:2,owner:r.id,title:'任务甲',to:{x,y,z},special}]
 s.t=now
 const jobs=visibleJobs(s,h)
 assert.equal(visibleJobs(s,r)[0].title,'任务甲')
 const rng=Math.random
 try{
  Math.random=()=>.5
  tick(s,.025)
  return {jobs,dest:h.dest}
 }finally{Math.random=rng}
}
{
 const a=patrol(103,0,115),b=patrol(119,92,99)
 assert.deepEqual(a,b,'same revealed area must give the same HUD hint and AI patrol point')
 assert.equal(a.jobs[0].area,true)
 assert.deepEqual(Object.keys(a.jobs[0]).sort(),['area','title','uid','x','y','z'])
 assert.notDeepEqual(a,patrol(131,0,115))
 assert.deepEqual(patrol(103,0,115,9.9),patrol(300,35,115,9.9))
 assert.equal(patrol(103,0,115,9.9).jobs.length,0)
 const special=patrol(103,0,115,1,true)
 assert.equal(special.jobs[0].x,103)
 assert.equal(special.dest.x,103)
 const s=room(),[h,r]=s.ps
 s.green=s.target; final(s)
 assert.equal(visibleDoors(s,h).length,0)
 assert.equal(visibleDoors(s,r).length,3)
 s.t=5;assert.equal(visibleDoors(s,h).length,3)
}
console.log('PASS 任务区域、特殊点与出口公开时机')
{
 const s=newPractice([{id:'H',h:true},{id:'R'}],0)
 s.phase='倒数';s.left=.025;s.ps[1].immune=10
 tick(s,.025)
 assert.equal(s.phase,'常规')
 assert.equal(s.t,0)
 assert.equal(s.ps[1].immune,10,'countdown is outside regular time')
}
for(const hz of [20,40,60]){
 for(const reverse of [false,true]){
  const s=room(2),[h,a,b]=s.ps
  a.x=2;a.immune=10
  if(reverse)s.ps.reverse()
  for(let i=1;i<10*hz;i++)tick(s,1/hz)
  assert(!a.hits&&!h.pursuing)
  tick(s,1/hz)
  assert.equal(a.hits,1)
  assert.equal(h.pursuing,true,'seat order must not affect eligibility')
  b.x=2
  for(let i=1;i<5*hz;i++)tick(s,1/hz)
  assert(!b.hits)
  tick(s,1/hz)
  assert.equal(b.hits,1,'five-second cooldown must not drift by one host frame')
 }
}
console.log('PASS 倒数、保护、追逐和冷却边界的席位次序与帧率对照')
for(const [seal,progress,saves,runes=0] of [[.04,0,0],[.05,.995,1],[1,.995,1],[1,.495,1,6]]){
 const s=room(2),[h,a,b]=s.ps
 a.hits=1
 beginSeal(s,a,()=>1)
 Object.assign(a,{seal,rescue:progress,runes})
 b.x=a.x+1
 act(s,b,'use',true)
 tick(s,.05)
 assert.equal(b.saves,saves,'only completing the combined rescue earns credit')
 assert(!b.use&&!a.seal)
}
for(const [n,hard,defensive] of [[3,false,true],[3,true,true],[1,false,false],[1,true,true],[2,true,false]]){
 const s=room(n),[h]=s.ps
 s.hard=hard
 for(const p of s.ps.slice(1))p.z=400
 h.ai=true;h.g=1
 s.green=s.target;final(s)
 s.loot=[];s.refills=[]
 s.doors=[{id:'far',x:-500,y:43,z:0},{id:'near',x:200,y:43,z:0}]
 h.dest={x:-600,y:43,z:0};h.until=32
 s.t=4.91;tick(s,.05)
 assert.equal(h.dest.x,-600,'no private exit signal')
 tick(s,.05)
 if(defensive)assert(Math.abs(h.dest.x-200)<=7,'replan only after the five-second delay')
 else assert.equal(h.dest.x,-600,'unchanged patrol must keep its previous plan')
 assert.equal(!!h.seenDoors,defensive)
 assert.doesNotThrow(()=>tick(JSON.parse(JSON.stringify(s)),.05))
}
console.log('PASS 自然解封不算救援，单墨卫只在出口公开后换防')

function evac(times,lead,early=false,hz=40){
 const s=room(times.length),[h,...team]=s.ps
 if(lead==='抓捕方')s.red=s.limit
 else if(lead==='逃跑方')s.green=s.target
 final(s)
 s.loot=[];s.refills=[]
 const at=x=>({x,y:43,z:0})
 s.doors=[{...at(0),id:'door'}]
 if(early){warp(h,at(11));warp(team[0],at(10))}
 for(let k=early?-hz:0;k<10*hz&&s.phase!=='结算';k++){
  if(k===0)warp(h,at(0))
  team.forEach((p,i)=>{if(k===times[i]*hz&&!p.out)warp(p,at(i+1))})
  tick(s,1/hz)
 }
 return [team.filter(p=>p.out==='撤离').length,s.win]
}
for(const hz of [20,40,60]){
 for(const lead of ['抓捕方','逃跑方','持平']){
  assert.deepEqual(evac([0,0,0],lead,false,hz),[2,'逃跑方'])
  assert.deepEqual(evac([0,1,2],lead,false,hz),[1,'抓捕方'])
  assert.deepEqual(evac([0,0,0],lead,true,hz),[1,'抓捕方'])
  assert.deepEqual(evac([0,0],lead,false,hz),[1,lead==='持平'?'平局':lead])
 }
}
for(let n=1;n<=9;n++)for(const lead of ['抓捕方','逃跑方','持平']){
 for(let k=0;k<=n;k++){
  const expected=k*2===n?(lead==='持平'?'平局':lead):k*2>n?'逃跑方':'抓捕方'
  assert.equal(verdict({n,lead},k),expected)
 }
}
for(const remaining of [.025,.05]){
 const s=room(),[h,r]=s.ps
 final(s)
 s.left=remaining;s.loot=[];s.refills=[]
 r.exit=4.95
 tick(s,.05)
 assert.equal(s.win,remaining<.05?'抓捕方':'逃跑方','no extraction beyond the deadline')
}
{
 const s=room(),[h,r]=s.ps
 s.red=s.limit-20;s.green=s.target-5
 r.x=2
 // A separate team member finishes the last job in the tick of the catch.
 const b={...r,id:'other',x:50}
 s.ps.push(b);s.n=2;s.red=40;s.limit=60;s.green=115;s.target=120
 s.jobs=[{x:b.x,y:b.y,z:b.z,uid:1,kind:0,need:1,progress:0,idle:0,seconds:.05,points:5}]
 act(s,b,'use',true);tick(s,.05)
 assert.equal(s.lead,'持平')
 assert.equal(s.doors.length,3)
}
console.log('PASS 同步冲门、分批进门、提前拦截、半数判定、同时达标与截止帧')
