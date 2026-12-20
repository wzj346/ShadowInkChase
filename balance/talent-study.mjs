// Offline design probes. No module in the playable game imports this file.
// Run with node balance/talent-study.mjs. Synthetic inputs do not estimate win rates.
import assert from 'node:assert/strict'
import {Ray,Scene} from 'three'
import {create,warp,tick,act,spots,radius,dist} from '../js/match.js'
import {bridges,v,ground} from '../js/terrain.js'
import {sea} from '../js/frontier.js'
import {shadowTarget,shadowLeap} from '../js/shadow.js'
import {landing,createInkSeal} from '../js/sight.js'

const lane=bridges.find(b=>b.id==='rain-lagoon')
const at=m=>lane.a.clone().lerp(lane.b,m/lane.len)
const direction=v(lane.ux,0,lane.uz)
const round=n=>Math.round(1000*n)/1000
function room(door){
 const s=create([{id:'h',h:true},{id:'r'}],0)
 Object.assign(s,{phase:'撤离',lead:'持平',t:0,left:180,doors:[door],radius:4})
 for(const p of s.ps)warp(p,door)
 return s
}

// Evaluate the shipped rule first. Only the mathematical projection below is a proposal.
function doors(){
 const sites=spots.filter(q=>q.y>=sea)
 const rows=[]
 for(const [rise,guard] of [[0,0],[2,0],[4,0],[5.9,0],[5.9,.6],[6.1,0]]){
  let caught=0,escaped=0
  for(const door of sites){
   const s=room(door),[h,r]=s.ps
   Object.assign(h,{g:guard?1:0,fly:!!guard,y:h.y+guard})
   Object.assign(r,{g:1,fly:true,y:r.y+rise})
   for(let i=0;i<100;i++)tick(s,.05)
   caught+=Number(r.out==='淘汰')
   escaped+=Number(r.out==='撤离')
  }
  rows.push({rise,guard,caught,escaped,idle:sites.length-caught-escaped})
 }
 const blocked=sites.filter(d=>Math.abs((ground(d,1,.2)?.y??-Infinity)-d.y)>2)
 return {sites:sites.length,rows,centresWithoutSupportWithin2m:blocked.map(d=>d.id)}
}
function hover(){
 return [0,.6,2.5,4,5].map(h=>{
  const p=at(7)
  Object.assign(p,{fly:true,g:1,y:p.y+h})
  const current=radius(p)
  const trial=current===6?Math.min(6,Math.hypot(4,h)):current
  const reach=r=>round(Math.sqrt(Math.max(0,r*r-h*h)))
  return {h,current,trial:round(trial),currentFloorReach:reach(current),trialFloorReach:reach(trial)}
 })
}

// Use the scene's ordered target lookup on unobstructed vertical test rays.
// No NPCs are present. A successful point is not a measured human click rate.
function shadow(){
 const actor={p:at(3),sign:1,shading:true,vel:v()}
 const steps=[]
 for(let i=1;i<=5;i++){
  const dest=at(3+35*i)
  const ray=new Ray(dest.clone().add(v(0,8,0)),v(0,-1,0))
  const surface=landing(ray,actor,0)
  const anchor=shadowTarget(actor,ray,[],0,surface?surface.distance+.45:Infinity)
  const target=anchor||(surface&&surface.p.distanceTo(actor.p)<=40?surface:null)
  const before=actor.p.clone()
  const ok=shadowLeap(actor,target,()=>{})
  steps.push({ok,anchor:!!anchor,metres:round(before.distanceTo(actor.p))})
 }
 return steps
}

function recall(frames){
 const seal=createInkSeal(new Scene(),()=>{})
 const door={...at(178),id:'trial'}
 const s=room(door),[h,r]=s.ps
 const b={p:at(3),sign:1,mode:'player',vel:v(),g:4,d:{gift:'空间'}}
 r.g=4
 try{
  warp(h,at(270))
  assert.ok(seal.set(b))
  b.p.copy(at(178))
  for(let i=0;i<frames;i++){tick(s,.025);seal.tick(b,.025)}
  const opened=round(r.exit)
  assert.ok(seal.back(b))
  act(s,r,'blink')
  Object.assign(r,{x:b.p.x,y:b.p.y,z:b.p.z})
  for(let i=0;i<80;i++)tick(s,.025)
  return {opened,distance:round(dist(r,door)),exitAfter2s:round(r.exit),out:r.out||null}
 }finally{seal.dispose()}
}

// The only experimental change is selecting the launch tier before a real
// metal.launch. Travel, floor contact, acceleration and expiry use createFlock.
async function gold(){
 const old=Object.getOwnPropertyDescriptors(globalThis)
 let fleet
 try{
  Object.defineProperty(globalThis,'window',{configurable:true,value:{}})
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
   getItem:()=>JSON.stringify({tasks:[],settings:{population:24},blobs:[]}),setItem:()=>{}
  }})
  const {createFlock,travelSpeed}=await import('../js/flock.js')
  fleet=createFlock(new Scene(),null)
  const a=fleet.blobs.find(b=>!b.local&&!b.pet&&b.d.gift==='御金')
  const hidden=v(0,400,0)
  const run=(hz,gap,charged,policy)=>{
   const dt=1/hz,period=Math.round(gap*hz),speeds=[]
   fleet.stop(a)
   for(const b of fleet.blobs)if(!b.local)b.distant=b!==a
   Object.assign(a,{mode:'player',floor:true,sign:1,cool:0,boosting:true,pursuing:false})
   a.p.copy(at(3))
   let tier=0,casts=0,spent=false,idle=Infinity,next=0,m4=0
   for(let i=0;i<hz*7.5;i++){
    if(i===next){
     if(idle>=.8-1e-8){spent=false;casts=0}
     const limited=policy!=='live'&&policy!=='grace'&&spent
     if(limited)a.metalChain=0
     else if(policy!=='live'&&policy!=='cap')a.metalChain=idle>.1+1e-8?0:tier
     assert.ok(fleet.metal.launch(a,direction,charged&&!limited))
     tier=a.metalChain
     // A mistimed fourth launch cannot restart the chain for free.
     if(++casts>=4||a.launch.speed===42)spent=true
     speeds.push(a.launch.speed)
     next=i+period
     if(policy==='rest'&&spent)next=i+Math.round(1.3*hz)
     if(policy==='skip'&&speeds.length%3===0)next=i+Math.round(.65*hz)
    }
    if(a.launch)idle=0
    else{
     idle+=dt
     const speed=travelSpeed(a,true)
     a.vel.x=direction.x*speed;a.vel.z=direction.z*speed
    }
    fleet.update(dt,(i+1)*dt,a,1,hidden,true)
    if(i===4*hz-1)m4=round(a.p.clone().sub(at(3)).dot(direction))
   }
   const metres=round(a.p.clone().sub(at(3)).dot(direction))
   assert(metres<lane.len-3&&Math.abs(a.p.y-at(3+metres).y)<1)
   return {hz,gap,charged,policy,first8:speeds.slice(0,8),m4,m7_5:metres}
  }
  const rows=[]
  for(const hz of [20,40,60])for(const charged of [false,true])for(const gap of [.5,.55])
   for(const policy of ['live','grace','cap','both','rest'])rows.push(run(hz,gap,charged,policy))
  for(const hz of [20,40,60])rows.push(run(hz,.5,false,'skip'))
  return rows
 }finally{
  fleet?.dispose()
  for(const key of ['window','localStorage']){
   if(old[key])Object.defineProperty(globalThis,key,old[key])
   else delete globalThis[key]
  }
 }
}
const result={doors:doors(),hover:hover(),shadow:shadow(),recall:[recall(119),recall(120)],gold:await gold()}
assert(result.doors.rows[3].escaped===result.doors.sites)
assert(result.doors.rows[4].caught===result.doors.sites)
assert(result.shadow.every(x=>x.ok&&!x.anchor&&x.metres===35))
assert.deepEqual(result.recall.map(x=>x.out),[null,'撤离'])
for(const row of result.gold){
 if(row.policy==='live'&&row.gap===.5)assert.equal(row.m4,row.charged?148:138)
 if(row.policy==='both')assert(row.first8.slice(row.charged?2:4).every(x=>x===26))
 if(row.policy==='skip')assert.deepEqual(row.first8,[26,32,38,26,26,26,26,26])
 if(row.policy==='grace'&&row.gap===.55)assert(row.first8.includes(42))
}
console.log(JSON.stringify(result,null,2))
