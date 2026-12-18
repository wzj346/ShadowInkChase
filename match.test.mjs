import assert from 'node:assert/strict'
import {newPractice,tick,act,sector,verdict,final,dist,openGate,gates} from './js/match.js'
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
assert.deepEqual(sector(1),[6,35,.7])
const s=launch(2),[p,q,a]=s.ps
Object.assign(p,{x:0,y:0,z:1,immune:0})
Object.assign(a,{x:0,y:0,z:0})
act(s,a,'down');act(s,a,'up')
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
 const game=launch(1),a=game.ps[0]
 game.ps.slice(1).forEach(b=>{b.ai=false;b.x=-210;b.y=30})
 for(let i=0;i<100&&game.phase==='常规';i++){
  const j=game.jobs.find(j=>j.owner===a.id)||game.jobs[0]
  a.x=j.x;a.y=j.y;a.z=j.z
  if(j.code)for(const ch of j.code.slice(Math.round(j.progress*j.code.length)))act(game,a,'glyph',Number(ch))
  act(game,a,'use',true)
  for(let t=0;t<65&&game.phase==='常规'&&dist(j,a)<1&&game.jobs.includes(j);t++)tick(game,.1)
 }
 assert.equal(game.phase,'撤离')
 const d=game.doors[0]
 a.x=d.x;a.y=d.y;a.z=d.z
 for(let t=0;t<51;t++)tick(game,.1)
 assert.equal(game.win,'逃跑方')
 assert(result(game).every(a=>a.total>=0&&a.total<=100))
}
console.log('PASS 1000 complete solo objective → exit → scores')
