import assert from 'node:assert/strict'
import {act,create,dist,newPractice,spots,start,tick,warp} from './js/match.js'
import {huntPlan,huntTarget} from './js/hunter-ai.js'
import {sea} from './js/frontier.js'
import {nodes,docks} from './js/terrain.js'

const dt=.05
const site=id=>spots.find(a=>a.id===id)
const job=(id,uid)=>({...site(id),uid,need:1,progress:0,idle:0,born:0})
function round(n=1,hard=false){
 const s=create([{id:'runner'}],n,hard,321)
 s.arena=true
 start(s)
 const [r,...hunters]=s.ps
 warp(r,site('star'));r.immune=0
 for(const h of hunters){
  warp(h,nodes.town.p)
  h.skillCd=90
 }
 s.loot=[];s.refills=[];s.mist[0]=90
 s.jobs=[job('maple',51),job('ruin',52)]
 return [s,r,...hunters]
}

// With no sighting, neither a hidden player's position nor private job
// information may influence the patrol. Nearby bots split public sites.
{
 const [s,r,a,b]=round(2)
 const [other,q,c]=round(2)
 warp(q,site('oasis'))
 q.tracked=52
 other.jobs[1].progress=.9
 other.jobs[1].people=[q.id]
 tick(s,dt);tick(other,dt)
 assert.ok(dist(a,r)>40&&!a.seek)
 assert.deepEqual(a.dest,c.dest)
 assert.equal(a.dest.uid,51)
 assert.equal(b.dest.uid,52)
 s.jobs.shift()
 tick(s,dt)
 assert.equal(a.dest.uid,52,'do not finish patrolling a removed task')
 Object.assign(s.jobs[0],site('mill'))
 tick(s,dt)
 assert.equal(dist(a.dest,site('mill')),0,'follow a changed public waypoint')
}

// Nearby friendly pings are acknowledged once. An unexpired pair of
// markers must not keep the patrol bouncing back and forth between them.
{
 const [s,,h]=round()
 const {x,y,z}=h
 s.marks=[{x:x+16,y,z,h:true,life:20},{x:x-16,y,z,h:true,life:20}]
 tick(s,dt)
 assert.equal(h.dest.x,x+16)
 for(let i=0;i<80;i++)tick(s,dt)
 assert.ok(h.dest.uid,'return to task coverage after answering both pings')
}

// Visits rotate. A distant island directly below another island must
// follow its connecting ramps even when straight-line distance is small.
for(const [from,to] of [['town','maple'],['falls','pool']]){
 const [s,,h]=round()
 warp(h,nodes[from].p)
 s.jobs=[job(to,81),job(from,82)]
 tick(s,dt)
 assert.equal(h.dest.uid,81)
 for(let i=0;i<1200&&h.dest?.uid===81;i++)tick(s,dt)
 assert.ok(dist(h,site(to))<9,'must reach '+to)
 assert.equal(h.dest.uid,82)
}

// A visible target 25 metres away used to send the bot towards an old
// node for up to five seconds. Give normal players time to dodge a dash.
for(const hard of [false,true]){
 const [s,r,h]=round(1,hard)
 h.path=['ruin'];h.planAt=5
 const x=h.x
 warp(r,{x:x+25,y:h.y,z:h.z})
 tick(s,dt)
 assert.equal(h.seek.x,x+25)
 assert.equal(!!h.burst,hard)
 if(hard)continue
 assert.ok(h.pursuing&&h.x>x&&h.path===null&&!h.dest)
 warp(r,site('star'))
 tick(s,dt)
 assert.equal(h.seek.x,x+25,'remember only the last observed position')
 for(let i=0;i<100;i++)tick(s,dt)
 assert.ok(h.seek)
 for(let i=0;i<21;i++)tick(s,dt)
 assert.ok(!h.seek&&h.dest?.uid,'resume patrol after the six-second memory')
}
// Only the bots adapt to the completed player draft.
for(const g of [0,1,2,3,4]){
 const s=newPractice([{id:'r'}],3,true)
 s.ps[0].ready=true
 tick(s,dt);tick(s,3)
 act(s,s.ps[0],'choose',g);tick(s,dt)
 assert.equal(s.phase,'阵容')
 assert.equal(s.ps[0].g,g)
 const team=s.ps.slice(1).map(p=>p.g)
 assert.equal(team.filter(g=>g===1).length,g<2?2:1)
 assert(team.some(g=>g===2||g===3))
 if(g>=2)assert.deepEqual(team.sort(),[1,2,3])
}

// Following the distant bearing must get the hunter out of the mill.
{
 const [s,r,h]=round(1,true)
 s.mist[0]=0
 warp(h,nodes.mill.p);warp(r,nodes.sail.p)
 for(let i=0;i<200;i++)tick(s,dt)
 assert(dist(h,nodes.mill.p)>70)
}

// Wind climbs to make a real contact. Ground specialists cover the landing.
for(const g of [1,2,3]){
 const [s,r,h]=round(1,true)
 h.g=g
 const {x,y,z}=nodes.ice.p
 warp(h,{x,y,z});warp(r,{x:x+16,y:y+12,z})
 tick(s,dt)
 assert(!h.burst&&!h.hunts)
 assert.equal(h.fly,g===1)
 for(let i=0;i<25&&!h.hunts;i++)tick(s,dt)
 assert.equal(h.hunts,g===1?1:0)
 if(g!==1)assert.equal(h.y,y)
}

// Two wind hunters observe the same moving jumper. The second cuts
// farther ahead, or splits off if another runner is within reach.
{
 const [s,r,a,b]=round(2,true)
 const {x,y,z}=nodes.ice.p
 a.g=b.g=1
 warp(r,{x,y:y+10,z});warp(a,{x:x-12,y,z});warp(b,{x:x-22,y,z})
 for(const h of [a,b])huntPlan(s,h,r,dt)
 s.t+=dt;r.z+=.6
 const near=huntPlan(s,a,r,dt),cut=huntPlan(s,b,r,dt)
 assert(cut.z>near.z&&near.z>r.z)
 const other={x:b.x,y,z:z+18}
 assert.equal(huntTarget(s,b,[r,other]),other)
}
// Swim across open water, aim ahead of a crossing runner and avoid
// committing to a slower horizontal dash. Check the shore route both ways.
{
 const [s,r,h]=round(1,true)
 h.g=2;h.skillCd=0
 warp(h,{x:360,y:sea-2,z:350});warp(r,{x:389,y:sea-2,z:350})
 tick(s,dt);r.z+=.7;tick(s,dt)
 assert(h.x>363&&!h.burst&&!h.cast)
 assert(h.dir.z>.1)
}
for(const wet of [true,false]){
 const [s,r,h]=round(1,true)
 s.mist[0]=0;h.g=2
 const d=docks.find(a=>a.deck.id==='sail')
 const beach={x:d.b.x+15*d.ux,y:sea-2,z:d.b.z+15*d.uz}
 warp(h,wet?beach:d.deck.p);warp(r,wet?d.deck.p:beach)
 for(let i=0;i<120&&!h.hunts;i++)tick(s,dt)
 assert(h.hunts)
}

// A shadow can investigate anonymous loot, reject an unusable charm at
// identification range and take a different one without losing a close chase.
{
 const [s,r,h]=round(1,true)
 h.g=3
 const {x,y,z}=nodes.ice.p
 warp(h,{x:x-25,y,z})
 s.loot=[{x:x+22,y,z,type:5,kind:'road',uid:91,ttl:70}]
 tick(s,dt)
 assert(h.shade&&h.dest.x===x+22)
 for(let i=0;i<6;i++)tick(s,dt)
 assert.notEqual(h.dest.x,x+22)
 s.loot.push({x:h.x+16,y:h.y,z:h.z,type:6,kind:'road',uid:92,ttl:70})
 for(let i=0;i<20&&!h.renew;i++)tick(s,dt)
 assert(h.renew)
 warp(r,{x:h.x-8,y:h.y,z:h.z})
 tick(s,dt)
 assert(h.dir.x<0)
}
console.log('PASS hunter draft, patrol, bearing, pursuit, flight, swimming and shadow scouting')
