import assert from 'node:assert/strict'
import {newPractice,newHunt,act,tick,warp,spots,dist,final,verdict} from './js/match.js'
import {beginSeal} from './js/rescue.js'
import {projectState,recoveryCopy,restoreStandby,validSnapshot} from './js/network.js'
import {huntTarget,patrol} from './js/hunter-ai.js'

const dt=.05,site=id=>spots.find(a=>a.id===id)
const runner={id:'r',name:'R'},hunter={id:'h',name:'H',h:true}
function play(s,seconds){
 for(let i=0;i<Math.round(seconds/dt);i++)tick(s,dt)
}
function draft(s){
 const humans=()=>s.ps.filter(p=>!p.ai)
 if(s.phase==='练习'){
  for(const p of humans()){act(s,p,'switch');act(s,p,'ready')}
  tick(s,dt)
  assert.equal(s.phase,'身份')
  for(const p of humans())assert.equal(p.h,p.role)
 }
 tick(s,3)
 for(const [i,p] of humans().entries())act(s,p,'choose',i===0?4:i%4)
 tick(s,dt);tick(s,3);tick(s,3)
 assert.equal(s.phase,'常规')
 assert.equal(s.ps[0].g,4)
 assert.equal(new Set(s.ps.map(p=>p.id)).size,s.ps.length)
 assert.equal(s.jobs.length,s.n+2)
 assert(s.ps.every(p=>p.spawned&&p.immune===(p.h?0:10)))
 return s
}
function handover(s){
 const restored=JSON.parse(JSON.stringify(recoveryCopy(s,Date.now())))
 assert(validSnapshot(restored))
 restoreStandby(restored,Date.now())
 return restored
}
for(const bad of [-1,.5,3,'1'])assert.throws(()=>newHunt('H',1,false,1,[],bad),RangeError)
for(const bad of [-1,.5,4,'1'])assert.throws(()=>newPractice([runner],1,false,bad),RangeError)
assert.deepEqual(newHunt('H',2,false,123),newHunt('H',2,false,123,[],0))

// A real hunter keeps the chosen gift. Both AI teams use one reproducible
// seed even when unrelated games and random draws are interleaved.
for(const n of [1,2]){
 const launch=()=>draft(newHunt('H',3,true,1234,[4,2,0],n))
 const a=launch(),b=launch()
 assert.equal(a.ps.filter(p=>p.h&&p.ai).length,n)
 assert.deepEqual(a.ps.filter(p=>!p.h).map(p=>p.g),[4,2,0])
 assert.equal(a.n,3)
 assert.equal(a.left,n===1?900:1200)
 const before=a.ps.map(p=>({...p}))
 for(let i=0;i<240;i++){tick(a,dt);Math.random();tick(b,dt)}
 assert.deepEqual(a,b)
 assert.equal(dist(a.ps[0],before[0]),0)
 assert(a.ps.filter(p=>p.h&&p.ai).every(p=>dist(p,before.find(q=>q.id===p.id))>1))
}

// Practice seats are all human, even across a host switch. Team size,
// timers, job targets and the required majority include the returning bots.
for(let n=0;n<=3;n++){
 const lobby=newPractice([runner],1,false,n)
 assert.equal(lobby.ps.length,1)
 assert.equal(lobby.bots.length,n+1)
 assert.equal(lobby.n,n+1)
 const s=draft(handover(lobby))
 assert.equal(s.ps.length,n+2)
 const copy=handover(s)
 assert(!copy.bots&&copy.ps.filter(p=>p.ai).length===n+1)
 assert.equal(s.limit,n?(n+1)*30:35)
 assert.equal(s.target,(n+1)*60)
 assert.equal(s.left,n<2?600:900)
 assert.equal(new Set(s.ps.filter(p=>!p.h).map(p=>p.g)).size,n+1)
 assert(!s.practiceSeed)
 final(s)
 const needed=Math.floor(s.n/2)+1
 assert.equal(verdict(s,needed),'逃跑方')
 assert.notEqual(verdict(s,needed-1),'逃跑方')
 for(const [i,p] of s.ps.filter(p=>!p.h).entries())p.out=i<needed?'撤离':'淘汰'
 tick(s,dt)
 assert.equal(s.win,'逃跑方')
}

function mixed(){
 const s=draft(newPractice([runner,hunter],0,false,1))
 for(const p of s.ps)warp(p,site(p.h?'star':'rain'))
 s.jobs=[];s.loot=[];s.refills=[]
 return s
}
function job(s,need){
 const j={...site('rain'),kind:need>1?18:4,uid:++s.uid,progress:0,need,points:10,seconds:2,idle:0,born:0}
 s.jobs.push(j)
 return j
}
{
 const s=mixed(),[human,h,bot]=s.ps
 const solo=job(s,1),pair=job(s,2)
 act(s,human,'use',true)
 tick(s,dt)
 assert.deepEqual(solo.people,[human.id])
 act(s,human,'use',false)
 act(s,human,'track',pair.uid)
 act(s,human,'use',true)
 play(s,.5)
 assert.deepEqual(pair.people,[human.id,bot.id])
 assert.equal(human.tracked,pair.uid)
 assert(validSnapshot(projectState(s,h.id)))
 assert(validSnapshot(projectState(s,human.id)))
 assert(projectState(s,h.id).ps.find(p=>p.id===bot.id).hidden)
 const restored=handover(s),[r,,b]=restored.ps
 assert(!r.use&&!b.use)
 act(restored,r,'use',true)
 play(restored,1.5)
 assert.equal(restored.green,10)
 assert.equal(r.assist,1)
 assert.equal(b.assist,1)
 assert.equal(dist(r,site('rain')),0)
}
{
 const s=mixed(),[human,,bot]=s.ps
 human.hits=1;beginSeal(s,human,()=>1)
 play(s,2)
 assert(bot.use&&human.helping===1&&human.rescue>0)
 assert.equal(human.runes,0)
 assert.equal(human.runeAnswer,0)
 play(s,8)
 assert.equal(bot.saves,1)
 assert.equal(human.seal,0)
 assert.equal(human.immune,5)
}
{
 const s=mixed(),[human,h,bot]=s.ps
 warp(h,bot)
 tick(s,dt)
 assert.equal(s.red,0)
 warp(h,site('star'))
 bot.hits=1;beginSeal(s,bot,()=>1)
 play(s,3)
 assert.equal(bot.runes,2)
 assert(!human.use&&!bot.helping)
 act(s,human,'use',true)
 play(s,6)
 assert.equal(human.saves,1)
 assert(bot.immune>0&&!bot.seal)
}
{
 // The human patrol covers one task. With two visible targets, an AI
 // teammate can leave the short pursuit and intercept the other runner.
 const s=draft(newHunt('H',2,true,89,[3,4],1))
 const [h,,,bot]=s.ps
 warp(h,site('maple'));warp(bot,site('town'))
 s.jobs=[{...site('maple'),uid:1},{...site('ruin'),uid:2}]
 patrol(s,bot)
 assert.equal(bot.dest.uid,2)
 h.pursuing=true
 warp(h,{...bot,x:bot.x+15})
 const near={...bot,x:bot.x+16},far={...bot,x:bot.x-26}
 assert.equal(huntTarget(s,bot,[near,far]),far)
}
console.log('PASS mixed AI seats, seed replay, draft, handover, rescue, cooperation and extraction')
