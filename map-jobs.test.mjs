import assert from 'node:assert/strict'
import {create,act,start,tick,warp} from './js/match.js'
import {visibleJobs,searchBearing,JOB_REACH} from './js/balance-intel.js'
import {projectState} from './js/network.js'
import {createRadarZoom} from './js/radar.js'
import {jobPins,mapGoal} from './js/map-jobs.js'

// A held overview takes priority over chase zoom, including while releasing it.
const zoom=createRadarZoom()
assert.equal(zoom(.1,false,false),200)
const transition=zoom(.05,false,true)
assert(transition>90&&transition<200)
assert.equal(zoom(.5,false,true),90)
assert.equal(zoom(.1,false,false),90)
assert.equal(zoom(.5,true,true),400)
assert.equal(zoom(.5,false,false),90)
assert.equal(zoom(.5,false,false),200)
assert.equal(zoom(.016,true,false,true),400)
assert.equal(zoom(.016,false,false,true),200)
for(const radius of [90,200,400]){
 const project=a=>180+a.x*180/radius
 const [inside,outside]=jobPins([{x:radius},{x:radius+.1}],null,project,()=>180,true)
 assert.equal(inside.edge,false)
 assert.equal(inside.anchor.x,360)
 assert.equal(outside.edge,true)
 assert(Math.hypot(inside.x-180,inside.y-180)+inside.r<180)
}

const point=(x,z=0)=>({x,y:0,z})
const s=create([{id:'h',h:true},{id:'a'},{id:'b'}],0)
Object.assign(s,{arena:true,phase:'常规',left:600})
const [h,a,b]=s.ps
warp(h,point(-480));warp(a,point(0));warp(b,point(600))
const site=(uid,x)=>({...point(x),uid,slot:uid,title:'任务'+uid,progress:.4,need:1})
s.jobs=[site(1,JOB_REACH),site(2,400),site(3,650),site(4,1000)]
Object.assign(s.jobs[1],{special:true,code:'秘密',route:[point(800)]})
const ids=p=>visibleJobs(s,p).map(j=>j.uid)
assert.deepEqual(ids(a),[1,3])
assert.deepEqual(ids(b),ids(a))
assert.deepEqual(ids(h),[1,2,3,4])
const packet=p=>JSON.parse(JSON.stringify(projectState(s,p.id)))
assert.deepEqual(packet(a).jobs.map(j=>j.uid),[1,3])
assert(!JSON.stringify(packet(a)).includes('秘密'))
const report=packet(h)
assert.deepEqual(report.jobs.map(j=>j.x),[JOB_REACH,400,650,1000])
assert(report.ps[1].hidden&&!('x' in report.ps[1]))
assert(report.jobs.every(j=>!['code','route','to','owner','people','progress'].some(k=>k in j)))
act(s,a,'track',2);assert.equal(a.tracked,undefined)
act(s,a,'track',3);assert.equal(a.tracked,3)
for(const k of ['seal','away','out']){
 b[k]=1;assert.deepEqual(ids(a),[1]);b[k]=0
}
b.body=point(400)
assert.deepEqual(ids(a),[1,3])
delete b.body
warp(a,point(-1));warp(b,point(-2))
assert.deepEqual(ids(a),[])
assert.deepEqual(searchBearing(s,a),{x:1,z:0})
assert.deepEqual(packet(a).vision.search,searchBearing(s,a))
assert.deepEqual(packet(a).jobs,[])
assert.equal(searchBearing(s,h),null)
s.jobs[2].owner='a'
s.jobs[3].stage=1
assert.deepEqual(ids(a),[3,4])
assert.equal(searchBearing(s,a),null)
assert.equal(mapGoal(visibleJobs(s,a),a,4).uid,3)
for(const n of [1,2,3,8]){
 const t=create(Array.from({length:n},(_,i)=>({id:'r'+i})),1,false,11)
 t.arena=true;start(t)
 const labels=()=>t.jobs.map(j=>j.slot).sort((a,b)=>a-b)
 const before=labels(),old=t.jobs[0]
 assert.deepEqual(before,Array.from({length:n+2},(_,i)=>i+1))
 old.idle=181
 tick(t,.025)
 assert.deepEqual(labels(),before)
 assert(!t.jobs.some(j=>j.uid===old.uid))
 assert.equal(t.jobs.at(-1).slot,old.slot)
}
// Nearby pins must not cover the player. Far sites at the same bearing
// remain separately clickable, even when there are eleven on one side.
const jobs=Array.from({length:11},(_,i)=>site(i+1,400+i))
for(const mini of [true,false]){
 const pins=jobPins(jobs,jobs[7],j=>j.x,()=>180,mini,[{x:180,y:180,r:28}])
 assert.equal(pins.length,jobs.length)
 assert.equal(pins.find(p=>p.active).number,8)
 for(const p of pins){
  if(mini)assert(Math.hypot(p.x-180,p.y-180)+p.r<180)
  for(const q of pins)if(q!==p)assert(Math.hypot(p.x-q.x,p.y-q.y)>p.r+q.r)
 }
}
const [pin]=jobPins([jobs[0]],jobs[0],()=>180,()=>180,true,[{x:180,y:180,r:28}])
assert(Math.hypot(pin.x-180,pin.y-180)>40)
console.log('PASS public sites, shared radius, search bearing, route continuity, stable map numbers and crowded pins')
