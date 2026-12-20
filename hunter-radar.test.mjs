import assert from 'node:assert/strict'
import {create} from './js/match.js'
import {obstacles,rooftops} from './js/terrain.js'
import {projectState,validSnapshot} from './js/network.js'
import {dangerNear,knownEnemies,mapSightRadius,mapVisibleAt,scenePlayers,
 sightRadius,skillView,updateVision,visionMap,visibleAt,visibleInk} from './js/vision.js'

// A straight line down the high street. The hunter is 11 m east of the
// centre of the visibility cache cell, almost the maximum possible offset.
const at=(d,y=-4)=>({x:-325+d,y,z:76})
function match(d=72){
 const s=create([{id:'hunter',h:true},{id:'runner'}],0)
 Object.assign(s,{arena:true,phase:'常规'})
 const [h,r]=s.ps
 Object.assign(h,at(0),{noTrail:true})
 Object.assign(r,at(d))
 return {s,h,r}
}
function packet(s,p){
 const world=JSON.parse(JSON.stringify(projectState(s,p.id)))
 assert.ok(validSnapshot(world))
 return world.vision
}

{
 const {s,h,r}=match()
 assert.equal(mapSightRadius(h),72)
 assert.equal(mapSightRadius(r),40)
 assert.equal(mapSightRadius({...r,body:at(0)}),24)
 assert.equal(sightRadius(h),40)
 assert.equal(mapVisibleAt(s,h,at(72)),true)
 assert.equal(mapVisibleAt(s,h,at(72.01)),false)
 assert.equal(mapVisibleAt(s,h,at(72,-3)),false)
 assert.equal(mapVisibleAt(s,r,h),false)
 assert.equal(visibleAt(s,h,at(40)),true)
 assert.equal(visibleAt(s,h,at(40.01)),false)
 assert.equal(dangerNear(s,r),false)
 // Distant position only. Do not make 3D models, AI targets, trails or
 // ordinary cast effects visible by expanding the map.
 s.effects=[{kind:'短闪',from:at(68),to:at(72)}]
 r.aim=at(66)
 updateVision(s)
 assert.deepEqual(visionMap(s,h),[at(72)])
 assert.deepEqual(visionMap(s,r),[])
 assert.deepEqual(scenePlayers(s,h),[h])
 assert.deepEqual(knownEnemies(s,h),[])
 assert.deepEqual(skillView(s,h,true).effects,[])
 assert.ok(s.visionMemory.ink.length)
 assert.deepEqual(visibleInk(s,h),[])
 const radar=packet(s,h)
 assert.deepEqual(radar.map,[at(72)])
 assert.deepEqual(radar.contacts,[])
 assert.deepEqual(radar.ink,[])
 assert.deepEqual(packet(s,r).map,[])
 Object.assign(r,at(72.01))
 s.t=1
 assert.deepEqual(packet(s,h).map,[{...at(72),life:2}])
 Object.assign(r,at(76))
 s.t=3
 assert.deepEqual(packet(s,h).map,[])
}

{
 const {s,h,r}=match(65)
 const mate={...h,...at(-42),id:'mate'}
 s.ps.push(mate)
 r.disguise='茶罐'
 assert.deepEqual(packet(s,h).map,[])
 delete r.disguise
 assert.equal(mapVisibleAt(s,mate,r),false)
 assert.deepEqual(packet(s,mate).map,[at(65)])
 assert.deepEqual(packet(s,mate).contacts,[])
 h.away=1
 assert.deepEqual(packet(s,mate).map,[{...at(65),life:2}])
 s.t=2
 assert.deepEqual(packet(s,mate).map,[])
}

{
 const {s,h,r}=match()
 // Both blockers are beyond the old 52 m cell margin. The roof crosses
 // the ray where its sloping face rises from the eaves to the ridge.
 obstacles.push({...at(69),base:-4,top:0,r:.05})
 try{
  assert.equal(mapVisibleAt(s,h,r),false)
  assert.deepEqual(packet(s,h).map,[])
 }finally{obstacles.pop()}
 rooftops.push({roof:true,p:at(68),w:2,d:2,h:1})
 try{
  assert.deepEqual(packet(s,h).map,[])
 }finally{rooftops.pop()}
 r.y=-5
 assert.deepEqual(packet(s,h).map,[]) // Under the street deck
 r.y=-4
 s.phase='撤离'
 s.doors=[{...at(62),nx:1,nz:0,pads:[]}]
 assert.deepEqual(packet(s,h).map,[])
 s.doors=[]
 assert.deepEqual(packet(s,h).map,[at(72)])
}
console.log('追方远距地图、联机共享、匿名位置、视线遮挡与实战距离通过')
