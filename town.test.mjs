import assert from 'node:assert/strict'
import {PerspectiveCamera} from 'three'
import {newPractice,act,tick,warp,interactionTarget,canCatch,clearLine} from './js/match.js'
import {screens,windows,townOption,townBlockers} from './js/town.js'
import {bodyBlocked,nodes,v} from './js/terrain.js'
import {visibleAt} from './js/vision.js'
import {resolveGateMove} from './js/exit-wall.js'
import {createOrbitProbe} from './js/feel.js'
import {validCommand,projectState,recoveryCopy,restoreStandby,validSnapshot} from './js/network.js'
import {inspectWorld} from './tools/level-world.mjs'

await inspectWorld()
const practice=()=>newPractice([{id:'r'},{id:'h',h:true}],0,false)
const at=(w,z,x=0)=>v(w.x+x,w.y,w.z+z)
const use=(s,p)=>{act(s,p,'use',true);act(s,p,'use',false)}
const run=(s,n)=>{for(let i=0;i<n;i++)tick(s,.025)}
const clone=x=>JSON.parse(JSON.stringify(x))

assert(validCommand('alleyPractice'))
assert(!validCommand('alleyPractice',1))
for(const w of windows)for(const side of [-1,1])for(const hunter of [false,true]){
 const s=practice(),p=s.ps[0]
 p.h=hunter
 warp(p,at(w,.61*side,1.1))
 const dest=at(w,-1.65*side)
 assert(bodyBlocked(p,dest))
 assert(!visibleAt(s,p,dest))
 use(s,p)
 assert.equal(p.townAction?.duration,hunter?.78:.42)
 assert(!canCatch(p))
 act(s,p,'dash');assert(!p.burst)
 let elapsed=0
 while(p.townAction&&elapsed<1){
  run(s,1);elapsed+=.025
  assert(!bodyBlocked(p,p),'inside sill')
 }
 assert(!p.townAction&&dest.distanceTo(p)<1e-6)
 assert(Math.abs(elapsed-(hunter?.78:.42))<.025)
 use(s,p);assert(!p.townAction,'cannot loop the same window')
 run(s,160)
 assert.equal(townOption(s,p).wait,0)
}
{
 const s=practice(),[p,h]=s.ps
 const w=windows[0]
 warp(p,at(w,1.55))
 use(s,p);run(s,4)
 s.pause=true
 const left=p.townAction.left
 run(s,4);assert.equal(p.townAction.left,left)
 delete s.pause
 const copy=clone(recoveryCopy(s,5))
 restoreStandby(copy,8)
 run(copy,18);assert(copy.ps[0].z<w.z&&!copy.ps[0].townAction)
 p.frozen=1;run(s,1)
 assert(!p.townAction&&p.z>w.z&&!bodyBlocked(p,p))
 p.frozen=p.windowCd=0
 h.h=true;warp(h,at(w,2.2))
 use(s,p);run(s,1)
 assert(s.practiceHit&&!p.townAction,'not invulnerable during vault')
 assert(!bodyBlocked(p,p))
}
for(const w of screens){
 const s=practice(),[p,h]=s.ps
 h.h=true
 const a=at(w,1.5),b=at(w,-1.5)
 warp(p,a);warp(h,w)
 use(s,p)
 assert.equal(townBlockers(s).length,0,'screen cannot drop onto an actor')
 warp(h,b)
 assert(clearLine(a,b)&&visibleAt(s,p,h))
 use(s,p)
 assert.deepEqual(townBlockers(s),[w])
 assert(!visibleAt(s,p,h))
 assert.equal(resolveGateMove(s,a,b,true).z,a.z)
 assert(resolveGateMove(s,b,a).z<w.z)
 run(s,4);assert(!s.practiceHit,'screen must block capture')
 const camera=new PerspectiveCamera(39,16/9,.06,1350)
 const anchor=a.clone().add(v(0,.6,0))
 camera.position.copy(b).add(v(0,.6,0));camera.lookAt(anchor)
 const clip=createOrbitProbe([]).place(camera,anchor,.05,0,false,.06,[],townBlockers(s))
 assert.equal(clip.hit,'屏风')
 assert(clip.actual<1.5&&clip.actual>1)
 const payload=clone(projectState(s,'h'))
 assert(validSnapshot(payload)&&townBlockers(payload).length===1)
 assert(payload.ps[0].hidden&&!payload.vision.contacts.length)
 payload.boards[0].id=500
 assert(!validSnapshot(payload))
 use(s,h);assert(!canCatch(h))
 run(s,33);assert(!s.practiceHit&&h.townAction)
 run(s,1);assert(s.practiceHit&&!h.townAction)
 assert.equal(townBlockers(s).length,0)
 assert(townOption(s,p).wait>28)
}
{
 const s=practice(),[p,q]=s.ps
 const w=screens[1]
 warp(p,at(w,1.3));warp(q,at(w,-1.3));use(s,p)
 const copy=clone(recoveryCopy(s,50))
 restoreStandby(copy,90)
 run(copy,239);assert.equal(townBlockers(copy).length,1)
 run(copy,1);assert.equal(townBlockers(copy).length,0)
 run(copy,960);assert.equal(townOption(copy,copy.ps[0]).wait,0)
 assert.equal(townBlockers(s).length,1,'independent match snapshots')
 const expiring=clone(recoveryCopy(s,51))
 restoreStandby(expiring,91)
 const hunter=expiring.ps[1]
 hunter.h=true
 run(expiring,236);use(expiring,hunter)
 assert.equal(hunter.townAction?.kind,'break')
 run(expiring,4)
 assert(!hunter.townAction&&hunter.skillHint!=='屏风已破','release hunter on natural retraction')
 s.phase='常规';q.seal=5
 assert.equal(interactionTarget(s,p),undefined)
 s.boards=[]
 assert.equal(interactionTarget(s,p),q)
 act(s,p,'use',true)
 assert(p.use&&!townBlockers(s).length,'rescue precedes screen interaction')
 const before=clone(p)
 act(s,p,'alleyPractice')
 assert.deepEqual(p,before,'no practice travel in a live round')
}
{
 const s=practice(),p=s.ps[0]
 for(let i=0;i<3;i++){
  act(s,p,'alleyPractice')
  assert.equal(p.alley,i)
  assert(!bodyBlocked(p,p)&&nodes.town.p.distanceTo(p)<40)
  if(i===1)use(s,p)
 }
 for(const q of s.ps)act(s,q,'ready')
 run(s,1)
 assert(!s.boards?.length&&p.alley==null,'practice objects must reset before draft')
}
console.log('PASS town vaults, timed screens, pause, interruptions, visibility, camera, network and practice reset')
