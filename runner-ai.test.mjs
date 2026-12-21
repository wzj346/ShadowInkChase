import assert from 'node:assert/strict'
import {newHunt,newPractice,act,tick,spots,dist,warp} from './js/match.js'
import {nodes,crossings} from './js/terrain.js'
import {visibleJobs} from './js/balance-intel.js'
import {beginSeal} from './js/rescue.js'
import {exitGate,gatePoint} from './js/exit-gate.js'

const dt=.025,site=id=>spots.find(p=>p.id===id)
function play(s,seconds){
 for(let i=0;i<Math.round(seconds/dt)&&s.phase!=='结算';i++)tick(s,dt)
}
function round(n,hard=false,seed=221,lineup=[],hunter=1){
 const s=newHunt('H',n,hard,seed,lineup)
 assert.equal(s.n,n)
 assert.equal(s.phase,'身份')
 assert.ok(s.ps[0].h&&!s.ps[0].ai)
 assert.equal(s.ps.filter(p=>!p.h&&p.ai).length,n)
 assert.equal(new Set(s.ps.slice(1).map(p=>p.g)).size,n)
 play(s,3)
 act(s,s.ps[0],'choose',hunter)
 play(s,6+dt)
 assert.equal(s.phase,'常规')
 assert.equal(s.ps[0].g,hunter)
 assert.equal(s.left,n===3?900:600)
 assert.equal(visibleJobs(s,s.ps[0]).length,n+2)
 return s
}
for(const bad of [0,4,1.5])assert.throws(()=>newHunt('H',bad,false,1),RangeError)
for(const bad of [0,-1,1.5,1000000])assert.throws(()=>newHunt('H',2,false,bad),RangeError)
for(const bad of [[2,2],[5],[false]])assert.throws(()=>newHunt('H',2,false,1,bad),RangeError)
const solo=newPractice([{id:'H'}],1,false)
assert.equal(solo.phase,'练习')
assert(!solo.practiceSeed&&!solo.ps[0].role&&solo.bots[0].h)

// Draft, initial sites and subsequent input-free play are repeatable, even
// when unrelated random draws and another match are interleaved.
const a=round(3,false,12345,[null,2,null]),b=round(3,false,12345,[null,2,null])
assert.equal(a.ps[2].g,2)
const other=round(3,true,12345,[4,1,3],3)
assert.deepEqual(a.jobs,other.jobs)
assert.deepEqual(a.ps.map(p=>p.x),other.ps.map(p=>p.x))
for(let i=0;i<600;i++){tick(a,dt);Math.random();tick(other,dt);tick(b,dt)}
assert.deepEqual(a,b)
assert.ok(a.green>0||a.ps.some(p=>p.fast||p.use))
a.pause=2
const before=JSON.stringify(a.ps)
play(a,1)
assert.equal(JSON.stringify(a.ps),before)
assert.doesNotMatch(before,/"(motion|threat|goal|blocked|avoid)"/)

function setup(n=1,hard=false){
 const s=round(n,hard,7,[2,3,0])
 const [h,...r]=s.ps
 warp(h,{x:0,y:400,z:0})
 for(const p of r){warp(p,site('rain'));p.immune=0}
 s.jobs=[];s.loot=[]
 return [s,h,...r]
}
function job(s,extra){
 const j={...site('rain'),kind:4,uid:++s.uid,progress:0,need:1,points:10,seconds:2,idle:0,born:0,...extra}
 s.jobs.push(j)
 return j
}
{
 const [s,h,p,q]=setup(2)
 const j=job(s,{need:2,kind:18})
 play(s,.5)
 assert.equal(j.people.length,2)
 assert.ok(Math.abs(j.progress-.25)<1e-8)
 play(s,1.5)
 assert.equal(s.green,10)
 assert.equal(p.assist+q.assist,2)
}
{
 const [s,h,p]=setup()
 const j=job(s,{code:'123'})
 play(s,.4);assert.equal(j.progress,0)
 play(s,.3);assert.ok(j.progress>0&&j.progress<1)
 play(s,1.5);assert.equal(p.score,10)
}
{
 const [s,h,p]=setup()
 const j=job(s,{kind:12,cargo:true,to:{...site('rain'),x:p.x+11}})
 play(s,dt)
 assert.equal(j.owner,p.id)
 play(s,4);assert.equal(s.green,10)
}
{
 // Overlapping job and seal. Only one helper should interact, and that
 // helper must stay until their progress and the runner's four correct
 // answers reach 100% together.
 const [s,h,p,q,r]=setup(3)
 job(s,{seconds:30})
 p.hits=1;beginSeal(s,p,()=>1)
 play(s,1)
 assert.ok(q.use&&!r.use&&p.rescue>0&&p.seal)
 assert.equal(p.helping,1)
 play(s,5.65)
 assert.ok(p.seal&&p.runes===4&&q.use)
 play(s,dt)
 assert.deepEqual([q.saves,r.saves,p.seal,p.immune],[1,0,0,5])
}
{
 // The second runner becomes free after four completed beats. Their
 // assistance now finishes the rescue at 10.5s, instead of 16s.
 const [s,h,p,q]=setup(2)
 p.hits=1;beginSeal(s,p,()=>1)
 q.frozen=6+dt
 play(s,6)
 assert.equal(p.runes,4)
 assert.equal(p.rescue,0)
 play(s,4.5-dt)
 assert.ok(q.use&&p.seal)
 play(s,dt)
 assert.deepEqual([q.saves,p.seal,p.immune],[1,0,5])
}
{
 // Don't abandon other work for an imminent automatic release.
 const [s,h,p,q]=setup(2)
 p.hits=1;beginSeal(s,p,()=>1)
 p.seal=.5
 play(s,.25)
 assert.ok(!q.use&&!p.rescue)
 play(s,.25)
 assert.ok(!p.seal&&!q.saves)
}
for(const hard of [false,true]){
 const [s,h,p]=setup(1,hard)
 warp(h,p)
 play(s,dt)
 assert.ok(p.seal&&p.hits===1&&h.hunts===1&&s.red===20)
 warp(h,{x:0,y:400,z:0})
 play(s,.4)
 assert.equal(p.runeAnswer,hard?p.rune:0)
 play(s,.6-dt)
 assert.equal(p.runeAnswer,p.rune)
 assert.equal(p.runes,0)
 play(s,11)
 assert.equal(p.runes,11)
 play(s,dt)
 assert.ok(!p.seal&&p.immune===5&&dist(h,p)>100)
}
{
 // Inject an early wrong answer. The AI cannot overwrite it, queue a
 // second choice during the penalty, or gain progress before the next beat.
 const [s,h,p]=setup()
 p.hits=1;beginSeal(s,p,()=>1)
 act(s,p,'rune',{id:p.runeId,key:2})
 play(s,1)
 assert.ok(Math.abs(p.runeDelay-2)<1e-8)
 assert.deepEqual([p.runes,p.runePenalty],[0,2])
 play(s,2)
 assert.deepEqual([p.runes,p.runeAnswer,p.runeDelay],[0,0,0])
 play(s,1)
 assert.equal(p.runes,1)
}
{
 const [s,h,p]=setup()
 const j=job(s,{seconds:5})
 play(s,1)
 assert.ok(p.use&&j.progress>0)
 const point={x:p.x+16,y:p.y,z:p.z}
 warp(h,point)
 const d=dist(h,p)
 play(s,.75)
 assert.ok(!p.use&&dist(h,p)>d)
 p.frozen=1
 const frozen={...p}
 play(s,.5)
 assert.equal(dist(p,frozen),0)
}
{
 const [s,h,p]=setup()
 Object.assign(s,{phase:'撤离',doors:[site('rain')],radius:4,lead:'持平',left:180})
 play(s,3)
 assert.equal(p.exit,3)
 assert(!p.out)
 play(s,2)
 assert.equal(p.out,'撤离')
 assert.equal(s.win,'逃跑方')
}
{
 const [s,h,p]=setup()
 Object.assign(s,{phase:'撤离',doors:[site('rain')],radius:4,lead:'持平',left:180})
 warp(h,p);play(s,dt)
 assert.equal(p.out,'淘汰')
 assert.equal(s.win,'抓捕方')
}

function wallExit(s){
 const d=exitGate(site('rain'))
 Object.assign(s,{phase:'撤离',doors:[d],radius:6,lead:'持平',left:180})
 return d
}
{
 // A hidden guard on the other side cannot scare a runner off the seal.
 const [s,h,p]=setup(),d=wallExit(s)
 warp(h,d.pads[0]);warp(p,d.pads[1])
 play(s,.5)
 assert.equal(p.exitPad,1)
 assert.ok(p.exit>=.5)
 play(s,4.5)
 assert.equal(p.out,'撤离')
}
{
 // Split when the choice is open. A short final leg should not spend Q.
 const [s,h,p,q]=setup(2),d=wallExit(s)
 p.g=1
 warp(p,gatePoint(d,0,10));warp(q,p)
 play(s,1)
 assert.ok(p.exit>0&&q.exit>0&&p.exitPad!==q.exitPad)
 assert.ok(!p.fly&&!p.moveSerial&&!q.shade&&!q.moveSerial)
}
for(let g=0;g<5;g++){
 const [s,h,p]=setup()
 p.g=g
 wallExit(s)
 play(s,dt)
 if(g===4){
  assert.equal(s.paths[0].owner,p.id)
  assert.deepEqual(s.paths[0].used,[p.id])
 }else assert.equal(p.burst.kind,['短冲','越障','穿流','疾影'][g])
 play(s,9)
 assert.equal(p.out,'撤离')
}
{
 const [s,h,p]=setup()
 p.g=1
 warp(h,{...p,x:p.x+11})
 play(s,dt)
 assert.equal(p.cast.kind,'破阵')
 play(s,.35)
 assert.ok(h.frozen>0&&!p.skillCd)
}
{
 const [s,h,p,q]=setup(2)
 warp(q,{...p,x:p.x+16})
 q.hits=1;beginSeal(s,q,()=>1)
 play(s,dt)
 assert.equal(p.cast.kind,'牵莲')
 play(s,1.5)
 assert.ok(q.lotusHelp>0&&!p.skillCd)
}
for(const g of [0,3]){
 const [s,h,p]=setup()
 p.g=g
 warp(h,{...p,x:p.x+20})
 play(s,dt)
 assert.ok(!p.cast&&!p.body)
 // Lose sight. A paper scout heads for the last sighting, while a metal
 // runner stays hidden. Neither may interact until the ability ends.
 warp(h,{x:0,y:400,z:0})
 play(s,1.25)
 assert.ok(g===0?p.disguise:p.body&&dist(p,p.body)>5)
 assert.ok(!p.use&&!p.exitDoor)
 play(s,5)
 assert.ok(!p.body&&!p.disguise&&!p.skillCd)
}
// At a fork a hard runner takes an exit it can reach before the hunter.
// Approaching a stationary guard still interrupts work at close range.
{
 const [s,h,p]=setup(1,true)
 const deck=nodes.town
 warp(p,deck.p)
 const [lip]=crossings(deck,deck.links[0])
 warp(h,deck.p.clone().lerp(lip.p,.6))
 const initial=dist(p,h)
 play(s,.5)
 assert(dist(p,h)>initial+5)
}
{
 const [s,h,p]=setup(1,true)
 job(s,{seconds:12})
 p.immune=2.9
 warp(h,{...p,x:p.x+12})
 play(s,1.5)
 assert(p.use)
 play(s,.5)
 assert(!p.use&&dist(h,p)>15)
}
// End-to-end objective play with no interference, then a stationary guard.
// Completing these cases must not rely on the 10/15 minute timeout.
for(const n of [1,2,3]){
 const s=round(n,n===2,221)
 warp(s.ps[0],{x:0,y:400,z:0})
 play(s,420)
 assert.equal(s.phase,'结算')
 assert.ok(s.green>=s.target&&s.win==='逃跑方')
 assert.ok(s.ps.slice(1).every(p=>p.out==='撤离'))
}
const guarded=round(3,false,12345)
play(guarded,450)
assert.equal(guarded.phase,'结算')
assert.ok(guarded.green>=guarded.target)
console.log('PASS hunter draft, replay, tasks, cargo, rescue, evasion, skills, captures, dual seals and complete 1v1–1v3 games')
