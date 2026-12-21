import assert from 'node:assert/strict'
import {act,clearLine,create,interactionTarget,tick,warp} from './js/match.js'
import {visibleAt} from './js/vision.js'
import {setupTalents} from './js/talents.js'
import {v,bodyBlocked,obstacles,rooftops,nodes,townRooms,sweepMove,wall} from './js/terrain.js'
import {BODY_RADIUS,intersectsBody,overlapsObstacle} from './js/collision.js'
import {furnishingsAt} from './js/prop-sites.js'
import {inspectWorld} from './tools/level-world.mjs'
import {PerspectiveCamera} from 'three'
import {createOrbitProbe} from './js/feel.js'
import {exitGate} from './js/exit-gate.js'
import {bearings} from './js/exit-wall.js'

const {parts,move}=await inspectWorld()
const match={arena:true,phase:'常规',doors:[]}
const modes=['步行','冲刺']
function checkLine(a,b,pass=false){
 assert.equal(visibleAt(match,a,b),pass,'scene sight')
 assert.equal(clearLine(a,b),pass,'capture line')
 assert.equal(bodyBlocked(a,b),!pass,'body path')
}

// Sample the old corner-cut route from the actual roof, independently
// of the wall dimensions. The two doorways must work in both directions.
const town=nodes.town.p
const houses=rooftops.filter(d=>d.gable&&Math.hypot(d.p.x-town.x,d.p.z-town.z)<61)
assert.equal(houses.length,10)
let open=0
for(const {p,w} of houses){
 const s=w/2.44,at=(i,j)=>v(p.x+i,town.y,p.z+j)
 const a=at(-2*s-.93,1.34*s),b=at(2*s+.93,1.34*s)
 checkLine(a,b)
 for(const mode of modes)assert(!move([a,b],{mode}).ok,'cut through a house')
 if(!townRooms.some(([x,z])=>x===Math.round(p.x-town.x)&&z===Math.round(p.z-town.z)))continue
 open++
 const front=at(0,1.6*s+1),back=at(0,-1.6*s-1)
 checkLine(front,back,true)
 for(const mode of modes)for(const path of [[front,back],[back,front]])
  assert(move(path,{mode}).ok,'blocked open doorway')
 assert(bodyBlocked(front.clone().setY(town.y+2.06*s),back.clone().setY(town.y+2.06*s)),'missing lintel')
}
assert.equal(open,6)

// A round stone can be circled even by the direct steering controller.
// Check each frame against the mesh centre, not just arrival at the goal.
const vertices=parts.find(p=>p.name==='石隐林林').geometry.getAttribute('position')
const ruin=nodes.ruin.p
assert.equal(vertices.count,26*60)
for(let i=0;i<vertices.count;i+=60){
 const centre=v()
 for(let j=0;j<60;j++)centre.add(v().fromBufferAttribute(vertices,i+j))
 centre.multiplyScalar(1/60).setY(ruin.y)
 const site=obstacles.find(o=>o.kind==='rock'&&Math.hypot(o.x-centre.x,o.z-centre.z)<1e-4)
 assert(site,'rock missing a matching solid')
 const [a,b]=[0,Math.PI/2,Math.PI/4,-Math.PI/4].map(t=>[-1.9,1.9].map(k=>
  centre.clone().add(v(k*Math.cos(t),0,k*Math.sin(t))))).find(pair=>pair.every(p=>!bodyBlocked(p,p)))
 checkLine(a,b)
 for(const mode of modes){
  let closest=Infinity
  move([a,b],{mode,frame(p){closest=Math.min(closest,Math.hypot(p.x-centre.x,p.z-centre.z))}})
  assert(closest<1.9&&closest>=1.24+BODY_RADIUS-1e-4,'stone penetration')
 }
}

const props=furnishingsAt(match,town,Infinity)
assert(props.length>100)
assert.equal(obstacles.filter(o=>o.prop).length,props.length)
// Every potential gate apron must be clear, even before doors spawn.
for(const id of Object.keys(bearings)){
 const doors=[exitGate({id})]
 assert.equal(furnishingsAt({doors},town,Infinity).length,props.length,'hidden collider at '+id)
}
const camera=new PerspectiveCamera(39,16/9,.06,1350)
const orbit=createOrbitProbe([])
const sampled=new Set()
let tries=0
for(const p of props){
 assert(bodyBlocked(p,p),'non-solid prop')
 const a=v(p.x-1.2,p.y,p.z),b=v(p.x+1.2,p.y,p.z)
 if(tries>=10||bodyBlocked(a,a)||bodyBlocked(b,b))continue
 assert(visibleAt(match,a,p),'prop hiding itself')
 checkLine(a,b)
 for(const mode of modes)assert(!move([a,b],{mode}).ok,'passed through '+p.disguise)
 const aim=a.clone().add(v(0,.55,0))
 camera.position.copy(b).add(v(0,.55,0));camera.lookAt(aim)
 orbit.reset()
 const clip=orbit.place(camera,aim,1/60)
 assert(clip.hit===p.disguise&&clip.actual>0&&clip.actual<.85,'low camera inside prop')
 camera.position.copy(b).add(v(0,2,0));aim.y=p.y+2;camera.lookAt(aim)
 orbit.reset()
 assert.equal(orbit.place(camera,aim,1/60).hit,'','blocked camera above prop')
 sampled.add(p.disguise)
 tries++
}
assert.equal(tries,10)
assert.equal(sampled.size,3)
for(const kind of ['tree','bamboo','boulder','shore','ice','stall','pillar','sword','kiln','tower','meteor']){
 const solids=obstacles.filter(o=>o.kind===kind)
 assert(solids.length>0)
 for(const o of solids){
  const p=v(o.x,o.base,o.z)
  assert(intersectsBody(p,p,o)&&bodyBlocked(p,p),kind)
 }
}

// Sweep across cell boundaries at high speed. Preserve tangential movement,
// stop on a second wall, and allow flight above the same narrow obstacle.
const origin=nodes.ice.p
const at=(dx,dz=0,dy=0)=>origin.clone().add(v(dx,dy,dz))
const count=obstacles.length
try{
 wall(origin.x,origin.z,.01,6,origin.y,origin.y+4)
 const o=obstacles.at(-1)
 const end=sweepMove(at(-4),at(4,2))
 assert(Math.abs(end.x-origin.x+BODY_RADIUS+.01)<1e-5&&end.z===origin.z+2)
 assert(!overlapsObstacle(end,o,BODY_RADIUS))
 assert.equal(sweepMove(at(-4,0,5),at(4,0,5)).x,origin.x+4)
 wall(origin.x-2,origin.z+3,2,.01,origin.y,origin.y+4)
 const stop=sweepMove(at(-4),at(4,4))
 assert(stop.x<origin.x-.43&&stop.z<origin.z+2.57&&stop.z>origin.z+2.55)
 const s=create([{id:'a'},{id:'b'},{id:'h',h:true}],0)
 Object.assign(s,{...match,left:300,clock:320})
 const [a,b,h]=s.ps
 for(const [p,x] of [[a,-1.58],[b,25],[h,30]])Object.assign(p,at(x),{g:0,dir:v(1,0,0),frozen:0})
 setupTalents(s)
 a.chain=3;a.chainTime=1
 act(s,a,'dash')
 assert.equal(a.burst.speed,42)
 for(let i=0;i<5;i++)tick(s,.1)
 assert(a.x>at(-1.58).x&&a.x<origin.x-.43&&!a.burst,'dash crossed wall')
 warp(a,at(-.8))
 warp(h,at(.8))
 tick(s,.025)
 assert(!a.seal&&!h.cd,'caught through wall')
 warp(h,at(-1.9))
 tick(s,.025)
 assert(a.seal&&h.cd,'same-side capture failed')
 warp(b,at(.8))
 s.jobs=[{...at(-1),uid:1}]
 assert.equal(interactionTarget(s,b),undefined,'through-wall job or rescue')
 warp(b,at(-2.1))
 assert.equal(interactionTarget(s,b),a,'missing rescue')
 a.seal=0
 assert.equal(interactionTarget(s,b),s.jobs[0],'missing job')
}finally{obstacles.length=count}
console.log('碰撞通过 · 10 间房屋 / 6 条双向门道 / 26 块岩石 / '+props.length+' 个摆件 / 滑墙、短冲和隔墙交互')
