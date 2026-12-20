import assert from 'node:assert/strict'
import {newHunt,start,spots,tick,warp,dist} from './js/match.js'
import {visibleJobs,searchBearing,JOB_REACH} from './js/balance-intel.js'

const dt=.05
const site=id=>spots.find(a=>a.id===id)
const job=(id,extra={})=>({...site(id),uid:1,kind:4,need:1,points:10,progress:0,seconds:2,born:0,idle:0,...extra})
function setup(...runners){
 const s=newHunt('H',runners.length,false,221,[2,0])
 start(s)
 warp(s.ps[0],{x:0,y:400,z:0})
 runners.forEach((id,i)=>warp(s.ps[i+1],site(id)))
 return s
}
function score(s){
 while(!s.green&&s.t<140)tick(s,dt)
 assert.equal(s.green,10)
}

// Two hidden targets are hundreds of metres apart. They fall within the
// same compass sector and must result in the same search, step by step.
const a=setup('rain'),b=setup('rain')
a.jobs=[job('moon')];b.jobs=[job('lagoon')]
const pa=a.ps[1],pb=b.ps[1]
for(let i=0;i<100;i++){
 assert.deepEqual(visibleJobs(a,pa),[])
 assert.deepEqual(visibleJobs(b,pb),[])
 for(const [s,p] of [[a,pa],[b,pb]]){
  const hint=searchBearing(s,p)
  assert.ok(hint.x===1&&hint.z===0)
 }
 tick(a,dt);tick(b,dt)
 assert.deepEqual(pa,pb)
}
assert.ok(dist(pa,site('rain'))>40)
score(a);score(b)

// A scout in range of a pair job should bring a distant teammate over.
const c=setup('rain','lotusLake')
c.jobs=[job('rain',{kind:18,need:2})]
assert.ok(dist(c.ps[2],c.jobs[0])>JOB_REACH)
assert.equal(visibleJobs(c,c.ps[2])[0],c.jobs[0])
score(c)
assert.equal(c.ps[2].assist,1)

// A visible pickup grants no advance knowledge of the destination.
const d=setup('rain')
const cargo=job('rain',{kind:12,cargo:true,x:site('rain').x+20})
Object.defineProperty(cargo,'to',{get(){assert.fail('read a delivery destination before pickup')}})
d.jobs=[cargo]
tick(d,dt)
assert.ok(d.ps[1].fast&&!cargo.owner)
console.log('PASS runner discovery, unknown destinations, shared objectives and bearing-only search')
