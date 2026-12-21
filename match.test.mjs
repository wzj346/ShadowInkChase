import assert from 'node:assert/strict'
import {newPractice,tick,act,radius,verdict,final,dist,openGate,gates} from './js/match.js'
const user=i=>({id:'u'+i,name:'u'+i,h:false})
function launch(n=1){
 const s=newPractice(Array.from({length:n},(_,i)=>user(i)),3,false)
 for(const p of s.ps)act(s,p,'ready')
 tick(s,.01);tick(s,3)
 for(const p of s.ps)act(s,p,'choose',1)
 tick(s,.01);if(s.retry)tick(s,10);tick(s,3);tick(s,3)
 assert.equal(s.phase,'常规')
 assert.equal(s.ps.length,n+3)
 assert.equal(s.jobs.length,n+2)
 assert.equal(new Set(s.ps.slice(0,n).map(x=>x.g)).size,Math.min(5,n))
 assert(s.ps.every(p=>p.spawned))
 assert.doesNotThrow(()=>JSON.stringify(s))
 return s
}
for(let n=1;n<=9;n++)for(let i=0;i<20;i++)launch(n)
assert.equal(radius({x:0,y:0,z:0}),4)
const s=launch(2),[p,q,a]=s.ps
Object.assign(p,{x:0,y:0,z:1,immune:0})
Object.assign(a,{x:0,y:0,z:0})
tick(s,.01)
assert.equal(p.seal,60);assert.equal(s.red,20)
Object.assign(q,{x:1,y:0,z:1,use:true})
tick(s,.5);q.use=false;tick(s,.1)
assert(Math.abs(p.rescue-.035)<1e-6)
p.seal=.01;tick(s,.05);assert.equal(p.immune,5)
s.green=s.target;tick(s,.1);assert.equal(s.phase,'撤离')
assert.equal(s.doors.length,3);assert.equal(verdict(s,1),'逃跑方')
s.left=59;assert(!gates.some(g=>openGate(s,g)))
Object.assign(p,s.doors[0],{id:p.id});p.exit=4.99;tick(s,.05)
assert.equal(p.out,'撤离');assert(s.left<=30)
tick(s,31);assert.equal(s.win,'逃跑方')
for(let i=0;i<12;i++){
 const s=launch(9)
 for(let j=0;j<1800&&s.phase!=='结算';j++)tick(s,.1)
 assert(s.ps.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)))
}
console.log('PASS 1–9 runners + 3 AI, 180 lobbies, rescue, final, gates, 12-seat simulation')
import {result} from './js/score.js'
for(let trial=0;trial<1000;trial++){
 const game=launch(1),a=game.ps[0];game.loot=[];game.refills=[]
 game.ps.slice(1).forEach(b=>{b.ai=false;b.x=-300;b.y=320})
 for(let i=0;i<100&&game.phase==='常规';i++){
  const j=game.jobs.find(j=>j.owner===a.id)||game.jobs[0]
  a.x=j.x;a.y=j.y;a.z=j.z
  if(j.code)for(const ch of j.code.slice(Math.round(j.progress*j.code.length)))act(game,a,'glyph',Number(ch))
  act(game,a,'use',true)
  for(let t=0;t<65&&game.phase==='常规'&&dist(j,a)<1&&game.jobs.includes(j);t++)tick(game,.1)
 }
 assert.equal(game.phase,'撤离')
 const d=game.doors[0].pads[trial%2]
 a.x=d.x;a.y=d.y;a.z=d.z
 for(let t=0;t<51;t++)tick(game,.1)
 assert.equal(game.win,'逃跑方')
 assert(result(game).every(a=>a.total>=0&&a.total<=100))
}
console.log('PASS 1000 complete solo objective → exit → scores')

// A standard match without scenery changes from ambient events.
function fixture(){
 const s=launch(2)
 // Synthetic geometry and legacy freeze/reveal items. Arena equivalents
 // are tested on the actual island surfaces in talents.test.mjs.
 s.arena=false
 s.ps.splice(3)
 const [a,b,h]=s.ps
 for(const p of s.ps)Object.assign(p,{ai:false,x:0,y:43,z:0,immune:0,sample:null})
 b.x=50;s.loot=[];s.refills=[];s.jobs=[]
 return {s,a,b,h}
}
{
 const {s,a,b,h}=fixture()
 assert.equal(radius(h),6)
 a.x=-6.01;tick(s,.05);assert(!a.hits)
 a.x=-6;tick(s,.05);assert.equal(a.hits,1)
}
{
 const {s,a,b,h}=fixture()
 a.x=-5;b.x=5.5
 tick(s,.05);assert.equal(a.hits,1);assert(!b.hits);assert.equal(h.cd,5)
 tick(s,.05);assert(!b.hits)
}
{
 const {s,a,b,h}=fixture()
 a.y=h.y=0;a.z=-4.01
 tick(s,.05);assert(!a.hits)
 a.z=-4;tick(s,.05);assert.equal(a.hits,1)
}
{
 const {s,a,h}=fixture()
 a.x=5;a.z=5;tick(s,.05);assert(!a.hits)
 a.z=0
 for(const k of ['shade','dashing','lock','frozen']){
  h[k]=1;tick(s,.025);assert(!a.hits);h[k]=0
 }
 a.immune=1;tick(s,.05);assert(!a.hits)
 a.immune=0;tick(s,.05);assert.equal(a.hits,1)
}
{
 const {s,a,h}=fixture()
 a.x=-30;h.fly=true;tick(s,.025)
 a.x=30;tick(s,.025);assert.equal(a.hits,1)
}
for(let type=0;type<3;type++){
 const {s,a,b,h}=fixture();a.x=30
 const owner=type===1?a:h
 s.loot.push({type,x:owner.x,y:43,z:0,ttl:10})
 tick(s,.01);assert.equal(s.loot.length,0);assert.equal(s.refills.length,1)
 assert.match(s.notice,/使用了/);assert.equal(s.pulse,2.5)
 if(type===0)assert(a.reveal&&b.reveal&&!h.reveal)
 if(type===1)assert(h.frozen&&!a.frozen&&!b.frozen)
 if(type===2)assert(a.frozen&&b.frozen&&!h.frozen)
 const t=s.refills[0];s.pause=1;tick(s,.5);assert.equal(s.refills[0],t)
 s.pause=0;tick(s,6.1);assert(!a.reveal&&!a.frozen&&!h.frozen)
 tick(s,30);assert.equal(s.loot.length,1)
}
for(let type=0;type<3;type++){
 const {s,a,h}=fixture();a.x=30
 const enemy=type===1?h:a
 s.loot.push({type,x:enemy.x,y:43,z:0,ttl:10})
 tick(s,.01)
 assert.equal(s.loot.length,0);assert.equal(s.refills.length,1)
 assert.match(s.notice,/摧毁了/);assert.equal(s.pulse,0)
 assert(s.ps.every(p=>!p.frozen&&!p.reveal))
 tick(s,36);assert.equal(s.loot.length,1)
}
{
 const {s,a,h}=fixture();a.x=30
 s.loot.push({type:0,x:h.x,y:43,z:0,ttl:10},{type:2,x:a.x,y:43,z:0,ttl:10})
 tick(s,.01)
 assert.equal(s.loot.length,0);assert.equal(s.refills.length,2)
 assert(a.reveal&&!a.frozen);assert.equal(s.pulse,2.5)
 s.loot.push({type:1,x:a.x,y:43,z:0,ttl:10})
 tick(s,.01);assert.equal(s.loot.length,1);assert(!h.frozen)
 tick(s,2.5);assert.equal(s.loot.length,0);assert(h.frozen)
}
{
 const {s,a,h}=fixture()
 h.cd=2;a.x=2
 s.loot.push({type:0,x:.1,y:43,z:0,ttl:10})
 tick(s,.01);assert(a.reveal);assert.equal(s.refills.length,1)
}
console.log('PASS team-owned charms, enemy destruction, cooldown and simultaneous contact')
console.log('PASS automatic sphere, cooldown, altitude, immunity, sweeping, freeze, reveal and random replenishment')

import {exploreRoom,exploring,spots} from './js/match.js'
import {Room,PROTOCOL} from './js/room.js'
{
 const s=exploreRoom(['山'])
 const p=s.ps[0]
 act(s,p,'choose',4)
 act(s,p,'jump',spots.findIndex(a=>a.id==='snow'))
 act(s,p,'switch');act(s,p,'ready')
 tick(s,7200)
 assert(exploring(s)&&!p.h&&!p.ready&&p.g===4)
 assert(!s.jobs.length&&!s.loot.length&&!s.events.length&&!s.doors.length)
 const positions=[p.x,p.y,p.z],clock=s.clock
 const together=exploreRoom(['山','海'],JSON.parse(JSON.stringify(s)))
 assert.equal(together.clock,clock)
 const [a,b]=together.ps
 assert.equal(a.g,4)
 assert.deepEqual([a.x,a.y,a.z],positions)
 act(together,b,'visit',a.id)
 assert(dist(a,b)>=1.7&&dist(a,b)<=4)
 act(together,b,'mark',{kind:2})
 assert.equal(together.marks[0].label,'看这里')
 tick(together,31)
 assert.equal(together.marks.length,0)
 assert.equal(exploreRoom(['海'],together).ps[0].id,'海')
 const room=new Room()
 let message
 const outdated=room.connect({},m=>message=JSON.parse(m))
 outdated.message(JSON.stringify({v:PROTOCOL-1,id:'旧版',create:true,explore:true}))
 assert(message.error&&room.peers.size===0)
 for(let i=0;i<10;i++){
  const client=room.connect({},m=>message=JSON.parse(m))
  client.message(JSON.stringify({v:PROTOCOL,id:'旅人'+i,create:i===0,explore:i===0}))
  if(i<9)assert(message.explore&&message.ids.length===i+1)
  else assert(message.error)
 }
 assert.equal(room.peers.size,9)
}
console.log('PASS free exploration, 9 seats, mid-session join and shared travel')
{
 const {s,a,h}=fixture()
 a.x=-20;a.lotus=true;tick(s,.02)
 a.x=20;tick(s,.02)
 assert.equal(a.hits,1,'lotus movement must not pass through a hunter')
}
for(const g of [0,4]){
 const {s,a,h}=fixture()
 a.x=-30;h.fly=true;a.g=g
 for(let i=0;i<4;i++){
  tick(s,.025)
  act(s,a,'blink')
  assert.equal(a.sample,null)
  assert(!a.blink)
  a.x=-a.x
 }
 tick(s,.025)
 assert(!a.hits,'teleports must not be captured along the path')
}
console.log('PASS lotus sweep and consecutive metal/earth teleports')

for(const g of [0,1,2,3,4]){
 const {s,a,b}=fixture()
 a.g=g;a.x=b.x=30
 const job={kind:18,need:2,x:30,y:43,z:0,progress:0,idle:0,seconds:1,points:10}
 s.jobs.push(job)
 act(s,a,'use',true);act(s,b,'use',true);tick(s,.25)
 act(s,a,'skill');tick(s,.25)
 assert.equal(job.progress,.5)
 assert(a.use&&a.power)
 a.x=40;tick(s,.1)
 assert.equal(job.progress,0,'synchronized tasks still require both players in range')
}
{
 const {s,a}=fixture()
 a.x=30
 const job={kind:12,need:1,cargo:true,x:30,y:43,z:0,to:{x:80,y:43,z:0},progress:0,idle:0,seconds:1,points:10}
 s.jobs.push(job)
 act(s,a,'use',true);tick(s,.05);act(s,a,'use',false)
 assert.equal(job.owner,a.id)
 act(s,a,'skill');act(s,a,'blink');a.x=80;tick(s,.05)
 assert.equal(job.owner,a.id);assert.equal(job.progress,0)
 act(s,a,'use',true);tick(s,.5);act(s,a,'skill');tick(s,.5)
 assert.equal(s.green,10);assert(!s.jobs.includes(job))
}
{
 const {s,a}=fixture()
 a.x=30
 s.jobs.push({kind:6,need:1,x:30,y:43,z:0,progress:0,idle:0,code:'12',points:5})
 act(s,a,'glyph',1);act(s,a,'skill');act(s,a,'glyph',2);tick(s,.05)
 assert.equal(s.green,5)
}
console.log('PASS talents during cooperative tasks, treasure transport, delivery and puzzles')

function exitFixture(){
 const {s,a,b,h}=fixture()
 final(s)
 s.doors=[{id:'north',x:40,y:43,z:0},{id:'south',x:100,y:43,z:0}]
 s.loot=[];s.refills=[]
 a.x=40;b.x=-75;h.x=-150
 return {s,a,b,h}
}
{
 const {s,a}=exitFixture()
 tick(s,2);a.x=55;tick(s,.1);assert.equal(a.exit,1.4)
 tick(s,1);assert.equal(a.exit,1.4)
 a.x=100;tick(s,1.6);assert.equal(a.exit,3);assert.equal(a.exitDoor,'south')
 a.x=180;tick(s,1.9);assert(!a.out)
 s.pause=1;tick(s,1);assert(!a.out)
 tick(s,.1);assert.equal(a.out,'撤离')
}
{
 const {s,a,h}=exitFixture()
 tick(s,3);a.x=75;h.x=76;tick(s,.1)
 assert.equal(a.out,'淘汰')
}
{
 const {s,a,h}=exitFixture()
 tick(s,4.95);h.sample=null;h.x=40;tick(s,.05)
 assert.equal(a.out,'撤离');assert.equal(h.hunts,0)
}
{
 const {s,a,h}=fixture()
 a.x=35.01;tick(s,.05);assert(!h.pursuing)
 a.x=25;tick(s,.05);assert(h.pursuing)
 a.x=15;tick(s,.05);assert(h.pursuing&&!a.pursuing)
 a.immune=1;tick(s,.05);assert(!h.pursuing)
 a.immune=0;h.frozen=1;tick(s,.05);assert(!h.pursuing)
 h.frozen=0;h.ai=true;h.g=0;tick(s,.05)
 assert(h.pursuing&&Math.abs(h.x-.05*20.8)<1e-6)
 a.x=40;tick(s,.05);assert(!h.pursuing)
}
console.log('PASS 3+2 extraction, 70% retention, capture and last-tick escape, pursuit bonus')

const {activityZone,canCatch}=await import('./js/match.js')
const {limitX,limitZ,sea}=await import('./js/frontier.js')
assert.deepEqual([limitX*2,limitZ*2,spots.length],[1713.6,1377.6,50])
for(const [count,width] of [[2,350],[3,350],[4,630],[5,630],[6,980],[8,980]]){
 const ids=activityZone(count)
 const pool=spots.filter(a=>ids.includes(a.id))
 assert(pool.length>=count+2)
 for(const a of pool)for(const b of pool)assert(Math.max(Math.abs(a.x-b.x),Math.abs(a.z-b.z))<=width)
}
for(const [state,r] of [[{shade:true},3],[{dashing:true},3],[{windRush:true},4],[{g:2,y:sea-2},5]]){
 const {s,a,b,h}=fixture()
 Object.assign(h,state);a.y=h.y;a.x=r+.1
 assert(canCatch(h));assert.equal(radius(h),r)
 tick(s,.05);assert.equal(a.hits,0)
 a.x=r;tick(s,.05);assert.equal(a.hits,1)
}
for(let hunter=0;hunter<5;hunter++)for(let runner=0;runner<5;runner++){
 const {s,a,h}=fixture()
 h.g=hunter;a.g=runner;h.shade=hunter===3
 for(const [d,pursuing] of [[35.01,false],[35,true],[30,true],[20,true],[10,true],[9,true]]){
  a.x=d;tick(s,.025);assert.equal(h.pursuing,pursuing)
 }
 a.x=2;tick(s,.025);assert.equal(a.hits,1)
}
console.log('PASS world dimensions, activity zones, special radii and all 25 talent pairs at pursuit boundaries')
