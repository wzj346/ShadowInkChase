import assert from 'node:assert/strict'
import {Ray,Scene} from 'three'
import {drills} from './js/tutorial-drills.js'
import {gifts} from './js/match.js'
import {ground,v} from './js/terrain.js'
import {sea} from './js/frontier.js'
import {landing} from './js/sight.js'
import {aimSpace} from './js/space.js'
import {shadowLeap,shadowTarget} from './js/shadow.js'

globalThis.window={}
globalThis.localStorage={getItem:()=>null,setItem(){}}
const {createFlock,travelSpeed}=await import('./js/flock.js')
const flock=createFlock(new Scene(),null)
const dt=.025
let time=0,actor,step,ctx,dir

// As in the scene, the character starts at rest and the detector sees the
// frame after moving. Re-entering any step discards all previous progress.
function enter(g,i){
 flock.metal.reset()
 flock.water.reset()
 flock.seal.clearMark()
 if(actor)flock.stop(actor)
 actor=flock.blobs.find(a=>a.d.gift===gifts[g]&&!a.pet)
 flock.stop(actor)
 step=drills[g][i]
 actor.p.copy(step.spawn)
 dir=v().copy(step.face||step.target).sub(actor.p).setY(0).normalize()
 const wet=actor.p.y===sea
 const floor=ground(actor.p)
 if(wet)assert.ok(floor.y<sea-.38)
 else assert.equal(floor.y,actor.p.y)
 Object.assign(actor,{sign:1,mode:'player',cool:0,floor:!wet,swim:wet})
 ctx={step,target:step.target,b:{actor,flock},p:{g,...actor.p},dt,memory:{},pressed:new Set(step.keys),down:new Set(step.keys),blink:false,elapsed:0}
 assert.equal(step.check(ctx),false,step.title+' 只按键不应过关')
 ctx.pressed.clear()
}
function tick(n=1){
 let passed=false
 for(let j=0;j<n;j++){
  flock.update(dt,time+=dt,actor,1,actor.p)
  ctx.elapsed+=dt
  Object.assign(ctx.p,actor.p)
  if(step.check(ctx))passed=true
  const [fraction,message]=step.feedback(ctx)
  assert.ok(fraction>=0&&fraction<=1&&message.trim(),step.title+' 进展提示')
  ctx.blink=false
  ctx.pressed.clear()
 }
 return passed
}
function aim(){
 const origin=actor.p.clone().add(v(0,1.55,0))
 const ray=new Ray(origin,dir.clone().setY(-Math.tan(.15)).normalize())
 const spot=aimSpace(ray,actor,landing(ray,actor))
 assert.ok(spot&&actor.p.distanceTo(spot.p)>6.5)
 return spot
}
function cross(){
 const spot=aim()
 actor.aiming=true
 ctx.b.target=spot.p
 assert.ok(!tick())
 if(step===drills[4][1])assert.match(step.feedback(ctx)[1],/松开/)
 actor.aiming=false
 ctx.b.target=null
 ctx.blink=flock.seal.cross(actor,spot)
 assert.ok(ctx.blink)
 return tick()
}

assert.equal(drills.length,gifts.length)
for(const course of drills){
 assert.ok(course.length>=3)
 for(const s of course){
  for(const key of ['title','text','hint','demo'])assert.ok(s[key].trim())
  for(const key of s.keys)assert.ok(s.text.includes('['+key+']'))
 }
}

enter(0,0)
flock.metal.jump(actor)
assert.ok(tick(5))
enter(0,1)
flock.metal.jump(actor)
assert.ok(!tick(36),'一次起跳后落地不能算连跳')
flock.metal.jump(actor)
assert.ok(!tick(12))
flock.metal.jump(actor)
assert.ok(tick())
enter(0,2)
assert.ok(flock.metal.launch(actor,dir,false))
assert.ok(!tick(24),'未蓄力的首次弹射起速不足')
enter(0,2)
assert.ok(flock.metal.launch(actor,dir.clone().negate(),true))
assert.ok(!tick(24),'朝错误方向弹射不能过关')
enter(0,2)
assert.ok(flock.metal.launch(actor,dir.clone().setY(-Math.tan(.15)),true))
assert.ok(!tick(),'起步时还未到达')
assert.ok(tick(24)&&actor.floor)

enter(1,0)
flock.wind.flight(actor)
assert.ok(!tick())
actor.vel.y=travelSpeed(actor,false)
assert.ok(tick(15))
enter(1,1)
flock.wind.flight(actor)
actor.vel.copy(dir).multiplyScalar(travelSpeed(actor,false))
assert.ok(!tick(50),'慢飞到光环不能过关')
actor.boosting=true
actor.vel.copy(dir).multiplyScalar(travelSpeed(actor,true))
assert.ok(tick(4))
enter(1,2)
flock.wind.flight(actor)
actor.vel.y=6
assert.ok(!tick(20))
flock.wind.flight(actor)
assert.ok(!tick(40),'未主动下降不能过关')
flock.wind.flight(actor)
actor.vel.y=6
assert.ok(!tick(20))
actor.vel.y=-6
assert.ok(!tick(10))
flock.wind.flight(actor)
assert.ok(tick(40)&&actor.floor)

enter(2,0)
actor.vel.copy(dir).multiplyScalar(travelSpeed(actor,false))
assert.ok(tick(54))
enter(2,1)
flock.cast(actor,dir,true)
assert.ok(!tick(3))
flock.cast(actor,dir,true)
assert.ok(!tick(15),'冷却中的第二下不能算连跳')
flock.cast(actor,dir,true)
assert.ok(tick())
enter(2,2)
flock.water.flow(actor,dir,true,dt)
actor.vel.copy(dir).multiplyScalar(travelSpeed(actor,true))
assert.ok(!tick(),'水面加速不能算空中穿流')
flock.water.flow(actor,dir,false,dt)
flock.cast(actor,dir,true)
assert.ok(!tick(6))
flock.water.flow(actor,dir,true,dt)
const fast=travelSpeed(actor,true)
actor.vel.set(dir.x*fast,actor.vel.y,dir.z*fast)
assert.ok(tick())

enter(3,0)
flock.cast(actor,dir,true)
assert.ok(!tick(15))
actor.vel.copy(dir).multiplyScalar(travelSpeed(actor,false))
assert.ok(tick(15))
enter(3,1)
flock.cast(actor,dir,true)
actor.vel.copy(dir).multiplyScalar(travelSpeed(actor,false))
assert.ok(!tick(6))
assert.ok(tick(12)&&actor.cling)
enter(3,2)
flock.cast(actor,dir,true)
const tree=shadowTarget(actor,new Ray(actor.p.clone().setY(2),dir),[])
assert.ok(tree&&!tree.host)
assert.ok(!shadowLeap(actor,null,flock.burst)&&!tick())
ctx.blink=shadowLeap(actor,tree,flock.burst)
assert.ok(tick())

enter(4,0)
assert.ok(!cross(),'远距瞬移不能算短闪')
ctx.blink=!flock.cast(actor,dir,true).blocked
assert.ok(tick(),'跨越距离未恢复时仍可短闪')
enter(4,0)
ctx.blink=!flock.cast(actor,dir,true).blocked
assert.ok(tick())
enter(4,1)
ctx.blink=!flock.cast(actor,dir,true).blocked
assert.ok(!tick(),'短闪不能算开镜瞬移')
assert.ok(cross())
enter(4,2)
assert.ok(!cross()&&!flock.seal.remaining,'跨越不会自动设锚')
assert.ok(flock.seal.set(actor)&&!tick())
assert.match(step.feedback(ctx)[1],/30 秒/)
assert.ok(!cross())
assert.ok(!tick(1201),'过期不能算回锚')
assert.ok(!flock.seal.back(actor))
assert.ok(flock.seal.set(actor)&&!tick())
ctx.blink=flock.seal.back(actor)
assert.ok(!tick(),'原地设锚再回锚不算成功')
assert.ok(flock.seal.set(actor)&&!tick())
ctx.blink=!flock.cast(actor,dir,true).blocked
assert.ok(ctx.blink&&!tick())
assert.match(step.feedback(ctx)[1],/返回/)
ctx.pressed.add('r')
assert.ok(!tick(4),'按下但未松开不能算回锚')
ctx.blink=flock.seal.back(actor)
assert.ok(tick())
flock.dispose()
console.log('五种天赋的 15 个独立练习通过实景选址、动作与误触检查')
