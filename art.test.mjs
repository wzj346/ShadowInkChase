import assert from 'node:assert/strict'
import * as T from 'three'
import {inkKit,animateTraveller,beginInkPose,clearInkPose,keyframes,squash,setInkMotionDisabled} from './js/ink-gel.js'
import {scrollArt} from './js/scroll-art.js'

globalThis.window={}
globalThis.localStorage={getItem:()=>null,setItem:()=>{}}
const {model}=await import('./js/flock.js')
const scene=new T.Scene()
const actor=(gift='普通')=>{
 const b=model(scene,null,{gift,accessory:'竹叶'},0)
 b.mode='player';b.inkState={id:'pilot',hunts:0,warp:0}
 b.p.set(0,0,0);b.phase=b.facing=0
 return b
}
const near=(a,b,eps=1e-6)=>assert.ok(Math.abs(a-b)<eps,`${a} ≠ ${b}`)
function draw(kit,b,dt=1/60,low=false){
 beginInkPose(b)
 const root=b.p.clone(),v=b.vel.clone(),state={...b.inkState}
 kit.paint(b,1,dt,low,b.shading)
 assert.deepEqual(b.p,root);assert.deepEqual(b.vel,v);assert.deepEqual(b.inkState,state)
 const {x,y,z}=b.body.scale
 near(x*y*z,1)
 assert.ok(y>=.899999&&y<=1.100001)
 assert.ok(b.body.matrix.elements.every(Number.isFinite))
 assert.equal(b.eyes.length,2)
 assert.equal(b.ears.length,2)
 assert.equal(b.bodyParts.length,3)
 assert.ok(b.eyes.every(eye=>eye.children.length===2))
 assert.ok(b.bodyParts.every(part=>part.material===b.ball.material))
 near(b.root.scale.y,.95)
 return y
}

assert.equal(inkKit('legacy'),null)
for(const [action,keys] of Object.entries(keyframes)){
 for(let i=0;i<keys.length;i+=2)near(squash(action,keys[i]),keys[i+1])
}
for(const rate of [30,60,120]){
 const kit=inkKit(),b=actor(),dt=1/rate
 draw(kit,b,dt)
 for(let rep=0;rep<100;rep++){
  b.floor=false;b.vel.y=9
  near(draw(kit,b,dt),.96)
  let peak=0
  for(let i=0;i<rate*.5;i++){
   b.vel.y-=18/(rate*.5);peak=Math.max(peak,draw(kit,b,dt))
  }
  assert.ok(peak>1.07)
  b.floor=true;b.vel.y=0
  near(draw(kit,b,dt),1)
  assert.equal(b.inkPose.action,'land')
  let min=1
  for(let i=0;i<rate*.32;i++)min=Math.min(min,draw(kit,b,dt))
  assert.ok(min<.92)
  assert.equal(b.inkPose.action,'')
  assert.ok(Math.abs(draw(kit,b,dt)-1)<.02)
 }
 b.floor=false;b.vel.y=-1.9;draw(kit,b,dt)
 b.floor=true;b.vel.y=0;draw(kit,b,dt)
 assert.equal(b.inkPose.action,'')
 b.vel.x=16
 for(let i=0;i<rate;i++)draw(kit,b,dt)
 assert.ok(b.body.rotation.x>.11)
 b.vel.x=0
 for(let i=0;i<rate;i++)draw(kit,b,dt)
 near(b.body.rotation.x,0)
 clearInkPose(b);near(b.cap.rotation.z,.55)
 assert.equal(b.inkPose.started,false)
 kit.dispose()
}

// At the silhouette a pick of the squashed visual mesh would hit differently.
// Compare actual old/new rays across the rim and after a parent transform.
{
 const kit=inkKit(),b=actor()
 const original=b.ball.geometry
 b.root.position.set(-.52,1,4)
 b.root.rotation.z=Math.PI
 b.body.scale.set(1.06,.85,1.06);b.body.position.y=.09
 b.root.updateMatrixWorld(true)
 const rays=Array.from({length:50},(_,i)=>new T.Raycaster(new T.Vector3(-1+i*.02,.58,6),new T.Vector3(0,0,-1)))
 const sample=()=>rays.map(r=>r.intersectObject(b.ball,false)[0])
 const old=sample()
 kit.paint(b,1,.01,false,false)
 assert.notEqual(b.ball.geometry,original)
 beginInkPose(b)
 b.body.scale.set(1.06,.85,1.06);b.body.position.y=.09
 b.floor=false;b.vel.y=8;kit.paint(b,1,.01,false,false)
 b.root.updateMatrixWorld(true)
 const painted=sample()
 assert.ok(old.some(Boolean)&&old.some(hit=>!hit))
 for(let i=0;i<rays.length;i++){
  assert.equal(!!old[i],!!painted[i])
  if(old[i]){near(old[i].distance,painted[i].distance);assert.equal(painted[i].object,b.ball)}
 }
 kit.dispose()
}
{
 const kit=inkKit('sample'),a=actor(),b=actor()
 b.mode='idle'
 const original=b.ball.material,earGeometry=a.ears.map(ear=>ear.geometry)
 kit.paint(b,1,.1,false,false)
 assert.ok(b.bodyParts.every(part=>part.material===original))
 draw(kit,a)
 const full=a.ball.material,shared=a.inkPose.original
 assert.equal(full.transparent,false);assert.equal(full.depthWrite,true)
 draw(kit,a,.01,true)
 assert.notEqual(full,a.ball.material)
 assert.deepEqual(a.ears.map(ear=>ear.geometry),earGeometry)
 draw(kit,a,.01)
 assert.equal(full,a.ball.material)
 b.mode='player';draw(kit,b)
 assert.equal(b.ball.material,full)
 let calls=0,sharedCalls=0
 full.addEventListener('dispose',()=>calls++)
 shared.addEventListener('dispose',()=>sharedCalls++)
 kit.dispose();kit.dispose();assert.equal(calls,1);assert.equal(sharedCalls,0)
}
{
 const kit=inkKit(),b=actor('御水')
 draw(kit,b)
 b.waterJumps=1;draw(kit,b);assert.equal(b.inkPose.action,'jump')
 b.swim=true;draw(kit,b);assert.equal(b.inkPose.action,'splash')
 b.inkState.hunts=1;draw(kit,b);assert.equal(b.inkPose.action,'capture')
 for(let i=0;i<15;i++)draw(kit,b)
 assert.equal(b.inkPose.action,'')
 b.inkState.seal=2;draw(kit,b)
 for(let i=0;i<20;i++)draw(kit,b)
 near(b.body.scale.y,.965)
 b.inkState.seal=0;draw(kit,b);assert.equal(b.inkPose.action,'release')
 b.inkState.warp++;draw(kit,b);assert.equal(b.inkPose.action,'')
 b.d.gift='空间';b.cast=.25;b.p.x=18
 draw(kit,b);assert.equal(b.inkPose.action,'fold')
 b.d.gift='御风';b.fly=true;draw(kit,b)
 assert.equal(b.inkPose.action,'')
 b.fly=false;b.d.gift='御金';b.launch={};near(draw(kit,b),.945)
 b.launch=null;b.d.gift='遁影';b.shading=true
 const shade=new T.MeshBasicMaterial()
 b.ball.material=shade
 draw(kit,b)
 assert.equal(b.ball.material,shade)
 kit.dispose()
}
{
 const body=new T.Group(),pos=body.position.clone(),q={x:.7,y:0,z:0,warp:0}
 for(let i=0;i<30;i++)animateTraveller(body,q,1/60)
 assert.ok(body.rotation.x>.1)
 q.x=100;q.warp++
 animateTraveller(body,q,1/60)
 near(body.rotation.x,0)
 assert.deepEqual(body.position,pos)
 near(body.scale.x*body.scale.y*body.scale.z,1)
 const kit=inkKit(),b=actor()
 b.vel.x=10
 draw(kit,b);assert.notEqual(b.body.rotation.x,0)
 setInkMotionDisabled(true)
 body.userData.baseY=.95
 animateTraveller(body,q,1/60)
 near(body.scale.y,.95)
 delete body.userData.baseY
 animateTraveller(body,q,1/60)
 near(body.scale.y,1)
 near(draw(kit,b),1);near(b.body.rotation.x,0)
 setInkMotionDisabled(false)
 kit.dispose()
}
assert.equal(scrollArt(new URLSearchParams('art=legacy')),null)
assert.equal(scrollArt(new URLSearchParams('landscape=legacy')),null)
const brush=scrollArt()
const owner=new T.Mesh()
const geo=owner.geometry
brush.house(14,7,12,2);brush.lantern(2,1,2,1)
brush.attach(owner)
assert.equal(geo,owner.geometry)
assert.equal(owner.children.length,1)
const m=owner.children[0]
assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
const camera=new T.PerspectiveCamera()
brush.update(camera,false);assert.ok(m.visible)
brush.update(camera,true);assert.ok(!m.visible)
camera.position.setScalar(300)
brush.update(camera,false);assert.ok(!m.visible)
console.log('墨团子 30 / 60 / 120 帧各百次跳跃、五天赋、状态抢占、远端姿态、拾取代理、环境分级与原版回退通过')
