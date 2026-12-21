import assert from 'node:assert/strict'
import {BODY_RADIUS} from './js/collision.js'
import {Scene,Mesh,BoxGeometry,PerspectiveCamera,Raycaster} from 'three'
import {v,nodes,bridges,trunks,pillars,ground} from './js/terrain.js'
import {buildGarden} from './js/garden.js'
import {bearing,mouseLook} from './js/navigation.js'
import {bindFocusEvents,createFeelPanel,createKeyEdges,createOrbitProbe,lookDelta,flyVelocity} from './js/feel.js'

const rates=[30,60,120,144]
const close=(actual,expected,tol=1e-7)=>assert.ok(Math.abs(actual-expected)<=tol,actual+' vs '+expected)
const rows=['mode,fps,t_s,x_m,y_m,z_m,horizontal_mps,ideal_m,actual_m,obstruction']
const csv=process.argv.includes('--csv')
const previous=v()
function trace(mode,hz,frame,b,view){
  if(!csv||frame%Math.max(1,Math.round(hz/10))&&frame!==1&&frame%(hz/2)!==0)return
  const position=b?[...b.p,Math.hypot(b.p.x-previous.x,b.p.z-previous.z)*hz]:[null,null,null,null]
  rows.push([mode,hz,frame/hz,...position,view?.ideal,view?.actual,view?.hit]
    .map(x=>typeof x==='number'?Number(x.toFixed(6)):x).join(','))
}

// GF-02 / 03 / 09. Repeated presses, simultaneous modifiers, lost capture,
// remapped controls and late releases after the local actions were cancelled.
const keys=createKeyEdges()
const press=(code,key,repeat=false)=>keys.accept({type:'keydown',code,repeat},key)
const release=(code,key)=>keys.accept({type:'keyup',code},key)
assert.ok(press('KeyP','q'))
assert.ok(!press('KeyP','q')&&!press('KeyP','q',true))
assert.ok(release('KeyP','q')&&!release('KeyP','q'))
const equal={type:'keyup',key:'=',code:'Equal'}
assert.ok(press('Equal','+'))
assert.ok(keys.accept(equal,keys.action(equal,'=')))
assert.ok(press('ShiftLeft','shift')&&!press('ShiftRight','shift'))
assert.ok(!release('ShiftLeft','shift')&&release('ShiftRight','shift'))
assert.equal(keys.seq,6)
const listeners={}
globalThis.document={addEventListener(name,fn){listeners[name]=fn},exitPointerLock(){this.pointerLockElement=null}}
const canvas={requestPointerLock(){document.pointerLockElement=this;listeners.pointerlockchange()}}
let cancelled=0,dx=0
const mouse=mouseLook(canvas,()=>true,x=>dx+=x,()=>{cancelled++;keys.clear();mouse.unlock()})
for(let i=0;i<30;i++){
  assert.ok(press('KeyW','w')&&press('ShiftLeft','shift')&&press('KeyQ','q'))
  mouse.lock()
  listeners.mousemove({movementX:4})
  document.pointerLockElement=null
  listeners.pointerlockchange()
  listeners.mousemove({movementX:42,target:canvas})
  assert.ok(!release('KeyQ','q')&&!release('KeyW','w')&&!release('ShiftLeft','shift'))
}
mouse.lock();mouse.unlock();listeners.pointerlockchange()
assert.equal(cancelled,30)
assert.equal(dx,120)
delete globalThis.document
globalThis.window=new EventTarget()
globalThis.document=new EventTarget()
let resets=0
bindFocusEvents(keys.clear,()=>{resets++})
for(let i=0;i<30;i++){
  assert.ok(press('KeyW','w')&&press('ShiftLeft','shift')&&press('KeyR','r'))
  window.dispatchEvent(new Event('blur'))
  assert.ok(!release('KeyR','r')&&!press('KeyW','w',true))
  assert.ok(press('KeyQ','q')&&press('ShiftLeft','shift'))
  document.hidden=true
  document.dispatchEvent(new Event('visibilitychange'))
  document.hidden=false
  document.dispatchEvent(new Event('visibilitychange'))
  assert.ok(!release('KeyQ','q')&&!release('ShiftLeft','shift'))
}
assert.equal(resets,30)
globalThis.location={hostname:'example.org',protocol:'https:',search:'?feel=1'}
assert.equal(createFeelPanel(),undefined)
globalThis.location={hostname:'localhost',protocol:'http:',search:''}
assert.equal(createFeelPanel(),undefined)
delete globalThis.location
delete globalThis.document
assert.deepEqual(lookDelta(9,6),[9,6])
assert.deepEqual(lookDelta(9,6,{lookX:.5,lookY:2,invertY:true}),[4.5,-12])
assert.deepEqual(lookDelta(1,1,{lookX:NaN,lookY:99}),[1,3])

// GF-06. Real garden chunks bake static triangles in world coordinates.
function box(name,x,y,z,w=4,h=4,d=.2){
  const mesh=new Mesh(new BoxGeometry(w,h,d).toNonIndexed().translate(x,y,z))
  mesh.name=name
  return mesh
}
const camera=new PerspectiveCamera(39,16/9,.06,1350)
const wall=box('wall',0,0,2),moving=box('dynamic',0,0,1)
moving.userData.dynamic=true
const orbit=createOrbitProbe([wall,moving,box('瀑布',0,0,.5)])
function place(x,dt,cut=0,reduced=false){
  const anchor=v(x,0,0)
  camera.position.set(x,0,6)
  camera.lookAt(anchor)
  const result=orbit.place(camera,anchor,dt,cut,reduced)
  close(camera.getWorldDirection(v()).z,-1)
  assert.equal(wall.visible,true)
  assert.equal(camera.fov,39)
  return result
}
for(const hz of rates){
  const dt=1/hz
  orbit.reset()
  const start=place(0,dt)
  assert.equal(start.hit,'wall')
  const initial=start.actual
  assert.ok(initial>1.7&&initial<1.9)
  trace('wall',hz,0,null,start)
  for(let frame=1;frame<=hz;frame++){
    const out=place(4,dt)
    close(out.actual,6-(6-initial)*Math.exp(-frame*dt/.2))
    trace('wall',hz,frame,null,out)
  }
  close(place(0,dt).actual,initial) // re-entry immediately retracts
  close(place(4,dt,0,true).actual,6)
  place(0,dt);orbit.reset();close(place(4,dt).actual,6)
  close(place(0,dt,-1).actual,6)
  assert.equal(place(2.02,dt).hit,'wall','corner lens sample')
  const steering=bearing(),view={yaw:Math.PI-.001}
  steering.reverse()
  for(let frame=0;frame<hz;frame++)steering.step(view,0,-1,dt)
  close(view.yaw,2*Math.PI-.001)
  steering.clear()
  close(steering.step(view,0,1,dt),1)
}

globalThis.window={}
globalThis.localStorage={getItem:()=>null,setItem(){}}
const {createFlock,travelSpeed}=await import('./js/flock.js')
const flock=createFlock(new Scene(),null)
const actor=flock.blobs.find(b=>!b.pet&&b.d.gift==='御风')
let time=0
function spawn(p,fly=false,boosting=false){
  flock.stop(actor)
  Object.assign(actor,{sign:1,mode:'player',fly,boosting,swim:false,floor:!fly,cool:0,bank:0})
  actor.p.copy(p)
}
function move(dt,dir){
  previous.copy(actor.p)
  const speed=travelSpeed(actor,actor.boosting)
  if(actor.fly)flyVelocity(actor,dir,dir.x,-dir.z,0,speed,0,dt)
  else{actor.vel.x=dir.x*speed;actor.vel.z=dir.z*speed}
  const n=Math.ceil(dt/.025)
  for(let i=0;i<n;i++)flock.update(dt/n,time+=dt/n,actor,1,actor.p,true)
  assert.ok(Number.isFinite(actor.p.lengthSq()))
}
const distances={}
for(const hz of rates){
  const dt=1/hz
  for(const [mode,fly,fast,speed] of [['walk',false,false,16],['run',false,true,16],['fly',true,false,12],['boost',true,true,24]]){
    const start=nodes.ice.p.clone().add(v(0,fly?30:0,60))
    spawn(start,fly,fast)
    assert.equal(travelSpeed(actor,fast),speed)
    for(let i=1;i<=hz*5;i++){
      move(dt,v(0,0,-1));trace(mode,hz,i,actor)
    }
    const distance=start.z-actor.p.z
    close(actor.p.x,start.x);close(actor.p.y,start.y)
    close(-actor.vel.z,speed)
    if(!fly)close(distance,speed*5)
    distances[mode]??=[]
    distances[mode].push(distance)
  }
  spawn(nodes.ice.p)
  for(let i=1;i<=hz*3;i++){
    move(dt,i<=hz*2?v(0,0,-1):v())
    trace('release',hz,i,actor)
    close(nodes.ice.p.z-actor.p.z,Math.min(2,i*dt)*16)
  }
  spawn(nodes.ice.p)
  for(let i=1;i<=hz;i++)move(dt,v(1,0,-1).normalize())
  close(actor.p.distanceTo(nodes.ice.p),16)

  // GF-04. A collision with the yard trunk and a run along a sloping bridge.
  const [x,z,r]=trunks[0]
  spawn(v(x,0,z+5),false,true)
  for(let i=1;i<=hz;i++){
    move(dt,v(0,0,-1))
    assert.ok(actor.p.z>=z+r+BODY_RADIUS-1e-7)
    trace('trunk',hz,i,actor)
  }
  close(actor.p.z,z+r+BODY_RADIUS,1e-6)
  const bridge=bridges.find(b=>b.from.id==='west'&&b.to.id==='bamboo')
  const along=v(bridge.ux,0,bridge.uz)
  const p=bridge.a.clone().lerp(bridge.b,.43).addScaledVector(v(along.z,0,-along.x),bridge.w/2-.25)
  assert.equal(ground(p).s,bridge)
  spawn(p,false,true)
  for(let i=1;i<=hz;i++){
    move(dt,along)
    assert.ok(actor.floor)
    assert.equal(ground(actor.p).s,bridge)
    trace('bridge',hz,i,actor)
  }
  const metal=flock.blobs.find(b=>!b.pet&&b.d.gift==='御金')
  for(const [label,ox,oy,oz,radius,bias] of [
    ['launch',x,0,z,r,0],['pillar',pillars[0][0],-5.8,pillars[0][1],pillars[0][2],.65]
  ]){
    flock.stop(metal)
    Object.assign(metal,{mode:'player',sign:1,chainLeft:.8,metalChain:2})
    metal.p.set(ox+bias,oy,oz+5)
    assert.ok(flock.metal.launch(metal,v(0,0,-1),true))
    assert.equal(metal.launch.speed,42)
    let passed=false
    for(let i=1;i<=hz/2;i++){
      previous.copy(metal.p)
      const n=Math.ceil(dt/.025)
      for(let j=0;j<n;j++){
        flock.update(dt/n,time+=dt/n,metal,1,metal.p,true)
        assert.ok(Math.hypot(metal.p.x-ox,metal.p.z-oz)>=radius+BODY_RADIUS-1e-7,label)
        if(metal.p.x>ox+radius&&metal.p.z<oz)passed=true
      }
      trace(label,hz,i,metal)
    }
    assert.ok(!metal.launch)
    if(bias)assert.ok(passed,'slide along column before meeting the next one')
    else close(metal.p.z,oz+radius+BODY_RADIUS,1e-6)
  }
}
for(const list of Object.values(distances))assert.ok(Math.max(...list)/Math.min(...list)<=1.01)

// Replay the actual static meshes. Stub texture drawing only, then compare
// our accelerated queries with a Three ray through each desired camera point.
const gradient={addColorStop(){}},noop=()=>{}
const ctx={createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,fillRect:noop,
  ellipse:noop,fill:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,quadraticCurveTo:noop}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const {parts}=buildGarden(new Scene())
delete globalThis.document
const staticMeshes=parts.filter(m=>!m.userData.dynamic&&m.name!=='瀑布')
const probe=createOrbitProbe(parts)
const bridge=bridges.find(b=>b.from.id==='west'&&b.to.id==='bamboo')
for(const anchor of [nodes.home.p.clone().add(v(0,.64,0)),bridge.a.clone().lerp(bridge.b,.5).add(v(0,-1,0))]){
  probe.reset()
  let hits=0
  for(let i=0;i<36;i++){
    const yaw=i*Math.PI/18
    const dir=v(Math.sin(yaw),.42,Math.cos(yaw)).normalize()
    const ray=new Raycaster(anchor,dir,0,6)
    const [hit]=ray.intersectObjects(staticMeshes.filter(m=>ray.ray.intersectsBox(m.geometry.boundingBox)),false)
    camera.position.copy(anchor).addScaledVector(dir,6)
    camera.lookAt(anchor)
    const view=probe.place(camera,anchor,1/60)
    if(hit){hits++;assert.ok(view.actual<hit.distance)}
    assert.ok(Number.isFinite(view.actual)&&view.actual>=0&&view.actual<=6.000001)
  }
  assert.ok(hits>0)
}
if(csv)console.log(rows.join('\n'))
else console.log('Input, camera and movement replays passed. 5s distances at '+rates.join('/')+' Hz (m):',distances)
