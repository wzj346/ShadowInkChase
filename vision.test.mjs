import assert from 'node:assert/strict'
import * as T from 'three'
import {create,canCatch,gifts} from './js/match.js'
import {paintWorld,mapDots} from './js/match-view.js'
import {obstacles,bridges} from './js/terrain.js'
import {projectState,recoveryCopy,validSnapshot} from './js/network.js'
import {arenaVision,visibleAt,observer,sees,blockedFloor,dangerNear,teamSees,
 knownEnemies,scenePlayers,visionMap,updateVision,visibleInk,inkPoint,skillView} from './js/vision.js'

const at=(x,y=-4,z=76)=>({x:-308+x,y,z})
function match(){
 const s=create([{id:'me',name:'甲'},{id:'mate',name:'乙'},{id:'enemy',name:'丙',h:true}],0)
 Object.assign(s,{arena:true,phase:'常规',left:220})
 const [p,m,q]=s.ps
 Object.assign(p,at(0));Object.assign(m,at(-55));Object.assign(q,at(10))
 return {s,p,m,q}
}
const wire=o=>JSON.parse(JSON.stringify(o))
const project=(s,p)=>{
 const data=wire(projectState(s,p.id))
 assert.ok(validSnapshot(data))
 return data
}
const scene=(s,p)=>scenePlayers(s,p,canCatch).filter(q=>q.h!==p.h)
const step=(s,t)=>{s.t=t;updateVision(s)}

{
 const {s,p,q}=match()
 assert.equal(arenaVision({...s,arena:false}),false)
 assert.equal(arenaVision({...s,phase:'探索'}),false)
 assert.equal(visibleAt(s,p,at(40)),true)
 assert.equal(visibleAt(s,p,at(40.01)),false)
 assert.equal(visibleAt(s,p,at(40,-3)),false)
 assert.equal(sees(s,p,q),true)
 // A narrow column blocks vision without cancelling the personal heartbeat.
 obstacles.push({...at(3.27),r:.04,base:-4,top:0})
 try{
  assert.equal(sees(s,p,q),false)
  assert.deepEqual(scene(s,p),[])
  assert.equal(dangerNear(s,p),true)
  assert.equal(dangerNear(s,q),false)
  const data=project(s,p)
  assert.deepEqual(data.vision.contacts,[])
  assert.deepEqual(data.vision.map,[])
  assert.equal(dangerNear(data,data.ps[0]),true)
  q.veil=1
  assert.equal(dangerNear(s,p),false)
  Object.assign(q,at(7))
  assert.equal(dangerNear(s,p),true)
 }finally{obstacles.pop()}
 Object.assign(p,{x:-4,y:0,z:-3})
 Object.assign(q,{x:-4,y:3.4,z:-3})
 assert.equal(blockedFloor(p,q),true)
 assert.equal(dangerNear(s,p),false)
 assert.equal(sees(s,p,q),false)
 const bridge=bridges.find(d=>d.len>4&&d.a.y!==d.b.y)
 const cross=bridge.a.clone().lerp(bridge.b,.5)
 assert.equal(blockedFloor({...cross,y:cross.y-2},{...cross,y:cross.y+2}),true)
 s.phase='撤离'
 s.doors=[{...at(0),nx:0,nz:1,pads:[at(-8,-4,78),at(8,-4,78)]}]
 Object.assign(p,at(-2,-4,79));Object.assign(q,at(2,-4,79))
 assert.equal(sees(s,p,q),false)
 assert.equal(dangerNear(s,p),true)
}

// Only personal vision can draw the actor. The shared dot is anonymous.
// On losing sight the old position persists, regardless of subsequent turns.
{
 const {s,p,m,q}=match()
 Object.assign(p,at(-30));Object.assign(m,at(20));Object.assign(q,at(0))
 step(s,0)
 assert.deepEqual(visionMap(s,p),[at(0)])
 Object.assign(q,at(20),{aim:at(11),skillHint:'秘密',cast:{kind:'回潮',from:at(20),to:at(22)}})
 step(s,1)
 assert.equal(sees(s,p,q),false)
 assert.equal(teamSees(s,p,q),true)
 assert.deepEqual(knownEnemies(s,p),[{...at(20),h:true}])
 assert.deepEqual(scene(s,p),[])
 assert.deepEqual(visionMap(s,p),[at(20)])
 s.sounds=[{...at(27),source:q.id}]
 const world=project(s,p)
 assert.equal(world.visionMemory,undefined)
 assert.equal(world.sounds,undefined)
 assert.deepEqual(world.vision.map,[at(20)])
 assert.deepEqual(world.vision.contacts,[])
 const enemy=world.ps.find(a=>a.id===q.id)
 assert.equal(enemy.hidden,true)
 for(const k of ['x','y','z','aim','dir','skillHint','cast','body'])assert.equal(enemy[k],undefined)
 enemy.x=q.x
 assert.equal(validSnapshot(world),false)
 const copy=wire(recoveryCopy(s,1000))
 assert.ok(validSnapshot(copy))
 assert.deepEqual(scene(copy,copy.ps[0]),[])
 const mate=project(s,m)
 assert.equal(mate.vision.contacts.length,1)
 assert.equal(mate.vision.contacts[0].cast.kind,'回潮')
 assert.equal(mate.vision.contacts[0].name,undefined)
 assert.notEqual(mate.vision.contacts[0].id,q.id)
 q.cast.to=at(70)
 assert.equal(scene(s,m)[0].cast,undefined)
 assert.equal(project(s,m).vision.contacts[0].cast,undefined)
 Object.assign(q,at(65))
 step(s,2)
 assert.deepEqual(visionMap(s,p),[{...at(20),life:2}])
 Object.assign(q,at(80))
 step(s,3.9)
 const [ghost]=visionMap(s,p)
 assert.equal(ghost.x,at(20).x)
 assert.ok(Math.abs(ghost.life-.1)<1e-6)
 step(s,4)
 assert.deepEqual(visionMap(s,p),[])
 Object.assign(q,at(20))
 assert.notEqual(project(s,m).vision.contacts[0].id,mate.vision.contacts[0].id)
}

for(const key of ['away','seal','out']){
 const {s,p,m,q}=match()
 Object.assign(m,at(29));Object.assign(q,at(58))
 step(s,0)
 assert.deepEqual(visionMap(s,p),[at(58)])
 m[key]=1
 step(s,.1)
 assert.equal(observer(m),false)
 assert.deepEqual(knownEnemies(s,p),[])
 assert.deepEqual(visionMap(s,p),[{...at(58),life:2}])
 Object.assign(q,at(78))
 m[key]=0
 step(s,.2)
 assert.deepEqual(visionMap(s,p),[])
 p.out='淘汰'
 Object.assign(p,at(78))
 const viewer=project(s,p)
 assert.deepEqual(viewer.vision.contacts,[])
 assert.deepEqual(viewer.vision.map,[])
 Object.assign(q,at(57))
 const watching=project(s,p)
 assert.equal(scene(watching,watching.ps[1]).length,1)
 assert.equal(scene(watching,watching.ps[0]).length,0)
}

// Disguises are props only. A controlled decoy and its vulnerable body are
// two ordinary-looking targets, and only one (shorter) sight source.
{
 const {s,p,m,q}=match()
 Object.assign(m,at(-70)) // Keep the other runner outside the hunter's map.
 p.disguise='茶罐'
 assert.equal(sees(s,q,p),false)
 assert.equal(sees(s,p,q),true)
 assert.deepEqual(knownEnemies(s,q),[])
 const prop=project(s,q)
 assert.deepEqual(prop.vision.map,[])
 assert.equal(prop.vision.contacts[0].disguise,'茶罐')
 assert.equal(prop.vision.contacts[0].name,undefined)
 delete p.disguise
 Object.assign(p,{body:{...at(15),dir:{x:1,y:0,z:0}},skillTime:6,g:3})
 Object.assign(q,at(25));m.away=10
 assert.equal(sees(s,p,q),false)
 assert.equal(teamSees(s,p,q),false)
 assert.equal(visibleAt(s,p,at(24)),true)
 const data=project(s,q)
 assert.equal(data.vision.contacts.length,2)
 assert.deepEqual(data.vision.map,[at(0),at(15)])
 for(const a of [...scene(s,q),...data.vision.contacts]){
  assert.equal(a.g,3)
  assert.equal(a.body,undefined)
  assert.equal(a.name,undefined)
  assert.equal(a.skillTime,undefined)
  assert.match(a.id,/^seen\//)
 }
 Object.assign(p.body,at(-50))
 const hidden=project(s,q)
 assert.equal(hidden.vision.contacts.length,1)
 assert.deepEqual(hidden.vision.map,[at(0),{...at(15),life:2}])
 assert.ok(!JSON.stringify(hidden).includes(String(at(-50).x)))
}

{
 const {s,p,m,q}=match()
 Object.assign(m,at(65));Object.assign(q,at(57))
 s.traps=[{...at(58),owner:q.id,from:at(55),to:at(61),disabled:true}]
 s.paths=[{owner:q.id,used:[m.id,p.id],from:at(64),to:at(69),uses:1}]
 s.effects=['短闪','折径','铃响','移阵预警','听岚','照影'].map(kind=>({
  kind,from:at(74),to:at(76),h:['铃响','听岚','照影'].includes(kind)?true:undefined
 }))
 assert.deepEqual(skillView(s,p).traps,[])
 assert.equal(skillView(s,p,true).traps.length,1)
 const world=project(s,p)
 assert.equal(world.traps[0].owner,undefined)
 assert.equal(world.traps[0].disabled,true)
 assert.deepEqual(world.paths[0].used,[p.id])
 assert.equal(world.paths[0].owner,undefined)
 assert.deepEqual(world.effects.map(a=>a.kind),['短闪','折径','移阵预警'])
 assert.deepEqual(skillView(s,p).effects.map(a=>a.kind),['折径','移阵预警'])
 assert.equal(project(s,q).effects.length,6)
 s.phase='撤离'
 s.effects=[{kind:'门铃',from:at(0),to:at(0),h:true}]
 s.doors=[{...at(0),id:'门',ring:3}]
 m.h=true;Object.assign(m,at(5))
 assert.equal(project(s,m).effects.length,1)
 assert.equal(project(s,q).effects.length,0)
 assert.equal(project(s,p).effects.length,0)
 assert.equal(project(s,q).doors[0].ring,undefined)
 Object.assign(q,at(30));assert.equal(project(s,q).effects.length,1)
 Object.assign(q,at(30,-3));assert.equal(project(s,q).effects.length,0)
 p.exitDoor='门';p.exit=3.4
 assert.equal(project(s,q).vision.beams.length,1)
}

{
 const {s,p,m,q}=match()
 m.noTrail=p.noTrail=true
 Object.assign(q,at(68))
 step(s,0)
 assert.deepEqual(project(s,p).vision.ink,[])
 Object.assign(p,at(35))
 Object.assign(q,at(90),{veil:1,noTrail:true,fake:at(50)})
 step(s,.2)
 assert.deepEqual(visibleInk(s,p).map(inkPoint),[at(68),at(50)])
 assert.deepEqual(project(s,p).vision.ink.map(inkPoint),[at(68),at(50)])
 q.veil=0
 step(s,7)
 assert.deepEqual(visibleInk(s,p),[])
 q.noTrail=false
 step(s,7.3)
 assert.equal(s.visionMemory.ink.length,1)
 s.effect='万墨归寂'
 step(s,7.4)
 assert.deepEqual(s.visionMemory.ink,[])
}

// Exercise the actual scene graph and both map branches, without WebGL.
// The minimap keeps opposing players on both sides; the atlas keeps the
// sight-based contacts and their short-lived memory rings.
{
 const {s,p,m,q}=match()
 const painted=[],ctx=new Proxy({
  measureText(text){return {width:text.length*14}},
  fill(){painted.push(this.fillStyle)},stroke(){painted.push(this.strokeStyle)}
 },{get:(o,k)=>o[k]??(()=>{})})
 const canvas={width:360,height:360,getContext:()=>ctx}
 ctx.canvas=canvas
 globalThis.document={createElement:()=>canvas,getElementById:()=>null}
 const b={scene:new T.Scene(),camera:new T.PerspectiveCamera(),
  flock:{blobs:[{d:{gift:gifts[q.g]},body:new T.Group(),root:new T.Group(),eyes:[]}]}}
 function draw(state,mini,range=90){
  painted.length=0
  const viewer=state.ps[0]
  paintWorld(b,state,viewer,null,.016)
  mapDots(canvas,state,viewer,mini,undefined,range)
  assert.equal(painted.includes('#c53825'),false)
  assert.equal(painted.includes('#bd2e24'),false)
  return b.scene.children.filter(o=>o.userData.clone).length
 }
 q.aim=at(1)
 try{
  assert.equal(draw(s,true),1)
  assert.equal(painted.includes('#c3362a'),true)
  Object.assign(q,at(100));Object.assign(m,at(85))
  step(s,.25)
  assert.equal(draw(s,true),0)
  assert.equal(painted.includes('#c3362a'),true)
  for(const range of [200,400]){
   assert.equal(draw(project(s,p),true,range),0)
   assert.equal(painted.includes('#c3362a'),true)
  }
  assert.equal(draw(project(s,p),false),0)
  assert.equal(painted.includes('#c3362a'),true)
  Object.assign(q,at(60))
  step(s,.5)
  assert.equal(draw(s,true),0)
  assert.equal(painted.includes('#c3362a'),true)
  m.seal=1
  step(s,1)
  assert.equal(draw(project(s,p),true),0)
  assert.equal(painted.includes('#ffce69'),false)
  assert.equal(painted.includes('#c3362a'),true)
  assert.equal(draw(project(s,p),false),0)
  assert.equal(painted.includes('#ffce69'),true)
  step(s,3)
  assert.equal(draw(s,true),0)
  assert.equal(painted.includes('#ffce69'),false)
  assert.equal(painted.includes('#c3362a'),true)
  // At 2 pixels/metre the 72 m hunter contact must fit inside the
  // circular HUD and appear on the atlas without rendering an actor.
  const hunt=match()
  Object.assign(hunt.p,{h:true},at(-20))
  Object.assign(hunt.q,{h:false},at(52))
  hunt.m.out='淘汰'
  const remote=project(hunt.s,hunt.p)
  for(const mini of [true,false]){
   assert.equal(draw(remote,mini),0)
   assert.equal(painted.includes('#c3362a'),true)
  }
 }finally{
  paintWorld(b,null)
  delete globalThis.document
 }
}

console.log('竞技视野、队友接力、纸替、声源、墨迹、场景和联机投影通过')
