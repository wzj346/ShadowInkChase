import assert from 'node:assert/strict'
import {act,create,dist,newHunt,spots,start,tick} from './js/match.js'
import {routeDistance} from './js/runner-motion.js'
import {FAST_SPEED} from './js/speed.js'
import {inspectWorld} from './tools/level-world.mjs'

const dt=.025
const xyz=({x,y,z})=>({x,y,z})
const travel=(from,to)=>routeDistance(from,to,null,true)/FAST_SPEED
const firstLeg=s=>Math.min(...s.jobs.map(j=>travel(s.ps[0],j)))
const mean=(n,total)=>+(total/n).toFixed(2)

// Optional reproducible field check. Only the human seat is driven by
// a bot after the draft. Count non-encounters as the full minute, and
// count captures early in the round to catch excessive spawn pressure.
function sample(n,firstSeed){
 const count=120
 let missed=0,wait=0,caught=0
 for(let seed=firstSeed;seed<firstSeed+count;seed++){
  const s=newHunt('guard',n,false,seed,[0,2,4].slice(0,n))
  const [h]=s.ps
  while(s.phase==='身份')tick(s,dt)
  act(s,h,'choose',1)
  while(s.phase!=='常规')tick(s,dt)
  h.ai=true
  let first
  for(let i=1;i<=60/dt&&s.phase==='常规';i++){
   tick(s,dt)
   if(h.pursuing)first??=i*dt
   if(i===14/dt&&h.hunts)caught++
   if(first&&i>=14/dt)break
  }
  if(!first)missed++
  wait+=first??60
 }
 console.log({firstSeed,runners:n,count,missed,meanSeconds:mean(count,wait),capturedBy14s:caught})
}

if(process.argv.includes('--sample')){
 await inspectWorld()
 const firstSeed=Number(process.argv.find(a=>a.startsWith('--first='))?.slice(8)??1)
 assert(Number.isInteger(firstSeed)&&firstSeed>=1&&firstSeed<=999880)
 for(const n of [1,2,3])sample(n,firstSeed)
}else{
 let baseline=0,current=0,oldClose=0,newClose=0
 for(const [n,hunters] of [[1,1],[2,1],[3,1],[6,1],[3,2],[6,2],[9,3]]){
  const count=n+hunters
  const users=Array.from({length:count},(_,i)=>({id:'p'+i,h:i<hunters}))
  const gap=count<=3?200:count<=5?150:count<=8?120:100
  const friendly=count<=3?50:count<=5?40:count<=8?30:20
  for(let seed=1;seed<=60;seed++){
   // Non-arena simulations retain plain random spawns. Replay the same
   // layout and jobs through the live rules with and without AI hunters.
   const original=create(users,0,false,seed),s=create(users,0,false,seed)
   s.arena=true
   s.ps[0].ai=seed%2===0
   start(original);start(s)
   assert.deepEqual(s.zone,original.zone)
   assert.deepEqual(s.jobs,original.jobs)
   for(const [i,p] of s.ps.entries()){
    assert(p.spawned)
    assert.deepEqual(p.birth,xyz(p))
    assert.equal(p.immune,p.h?0:10)
    for(const q of s.ps.slice(0,i))assert(dist(p,q)>=(p.h===q.h?friendly:gap))
    if(!p.h||hunters>1)assert.equal(dist(p,original.ps[i]),0)
    else if(dist(p,original.ps[i]))assert(spots.some(a=>s.zone.includes(a.id)&&dist(a,p)===0))
   }
   if(hunters===1){
    const before=firstLeg(original),after=firstLeg(s)
    if(n===1&&dist(s.ps[0],original.ps[0])){
     assert(travel(s.ps[0],s.ps[1])>=28,'duel replacement allows an immediate head-on rush')
     assert(before>18||travel(original.ps[0],original.ps[1])<28,'changed a safe, useful duel start')
    }
    baseline+=before;current+=after
    oldClose+=Number(before<5);newClose+=Number(after<5)
   }
  }
 }
 assert(current<baseline,'longer opening trip')
 assert(newClose<oldClose,'too many starts at objectives')
 console.log('PASS same zones, runner spawns, jobs, protection, team spacing and shorter opening patrols')
}
