import assert from 'node:assert/strict'
import {BoxGeometry,Mesh,PerspectiveCamera,Raycaster,Triangle,Vector3} from 'three'
import {BODY_RADIUS} from './js/collision.js'
import {createOrbitProbe} from './js/feel.js'
import {paintGate} from './js/exit-art.js'
import {exitGate,gatePoint,resolveGateMove} from './js/exit-gate.js'
import {visibleDoors} from './js/balance-intel.js'

const v=p=>new Vector3().copy(p)
const camera=new PerspectiveCamera(39,16/9,.06,1350)
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' vs '+b)
const orbit=createOrbitProbe([])
const gate=paintGate((_,make)=>make(),null,exitGate({id:'town'}))
const stone=gate.children[0]
const aim=(a,b)=>{camera.position.copy(b);camera.lookAt(a)}
const ray=(a,b)=>new Raycaster(a,v(b).sub(a).normalize(),0,a.distanceTo(b))
const tri=new Triangle(),closest=new Vector3()

// Use the rendered masonry as the reference, including overhanging trim.
// The idle body has a horizontal radius of .43 and a vertical radius of .408.
function clearsStone(feet){
 const centre=v(feet);centre.y+=.39
 const pos=stone.geometry.attributes.position
 for(let i=0;i<pos.count;i+=3){
  tri.setFromAttributeAndIndices(pos,i,i+1,i+2)
  for(const p of [tri.a,tri.b,tri.c]){
   p.applyMatrix4(stone.matrixWorld)
   p.y=centre.y+(p.y-centre.y)*BODY_RADIUS/.408
  }
  tri.closestPointToPoint(centre,closest)
  assert.ok(closest.distanceTo(centre)>=BODY_RADIUS-1e-6,'body inside painted gate')
 }
}

for(const id of ['town','bamboo','ruin']){
 const d=exitGate({id}),s={arena:true,doors:[d],lead:'逃跑方',t:0}
 const at=(u,w,h=0)=>v(gatePoint(d,u,w,h))
 paintGate(()=>gate,null,d)
 gate.updateMatrixWorld(true)
 for(const side of [-1,1]){
  for(const u of [1.2,3,5.8,8,10.2]){
   const p=resolveGateMove(s,at(side*u,12),at(side*u,-8))
   clearsStone(p)
  }
  for(const w of [1.1,3,4.45,7.77]){
   const p=resolveGateMove(s,at(side*4,w),at(-side*4,w))
   clearsStone(p)
  }
 }
 clearsStone(resolveGateMove(s,d,d))
 for(const [u,w,du,dw] of [[-8,2,0,-1],[-2,3,1,0],[2,4.45,-1,0],[4,-2,0,1]]){
  const anchor=at(u,w,.64),r=5.6*Math.cos(.28)
  const target=at(u+du*r,w+dw*r,.64+5.6*Math.sin(.28))
  const [hit]=ray(anchor,target).intersectObject(stone)
  assert.ok(hit,'the original camera would pass through the wall')
  const observer={h:true}
  orbit.reset()
  s.t=0
  aim(anchor,target)
  const place=()=>orbit.place(camera,anchor,1/60,0,false,camera.near,visibleDoors(s,observer))
  close(place().actual,5.6) // no retracting towards an undisclosed door
  s.t=6
  aim(anchor,target)
  const clipped=place()
  assert.equal(clipped.hit,'灵门')
  assert.ok(clipped.actual>0&&clipped.actual+camera.near<hit.distance)
  assert.equal(ray(anchor,camera.position).intersectObject(stone).length,0)
  s.t=0
  aim(anchor,target)
  const distance=clipped.actual
  assert.ok(place().actual>distance) // release smoothly after removal
 }
 // Looking over the gate should not clip against its infinite projection.
 const anchor=at(5,2,9),target=at(5,-3,9)
 orbit.reset();aim(anchor,target)
 close(orbit.place(camera,anchor,1/60,0,false,.06,[d]).actual,5)
}

// A nearer static mesh takes priority over an active door.
const door=exitGate({id:'town'}),anchor=v(gatePoint(door,-8,4,1)),target=v(gatePoint(door,-8,-2,1))
const post=new Mesh(new BoxGeometry(.4,2,.4).translate(anchor.x-1,anchor.y,anchor.z))
post.name='柱'
aim(anchor,target)
const near=createOrbitProbe([post]).place(camera,anchor,1/60,0,false,.06,[door])
assert.equal(near.hit,post.name)
assert.ok(near.actual<.8)
console.log('PASS gate camera clearance, hidden gates, shell and screen clearance, nearest occluder')
