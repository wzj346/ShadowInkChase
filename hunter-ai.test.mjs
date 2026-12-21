import assert from 'node:assert/strict'
import {create,dist,spots,start,tick,warp} from './js/match.js'
import {nodes} from './js/terrain.js'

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
console.log('PASS public patrol, split coverage, moving tasks, stacked routes, pursuit and sight expiry')
