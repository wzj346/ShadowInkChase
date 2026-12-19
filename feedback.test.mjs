import assert from 'node:assert/strict'
import * as T from 'three'
import {createMixer} from './js/audio-engine.js'
import * as audio from './js/audio.js'
import {createFeedback,inkMaterial,regionFor} from './js/feedback.js'
import {season} from './js/season.js'
import {nodes} from './js/terrain.js'

function fakeContext(){
  let connected=0
  const sources=[]
  const param=()=>({value:0,setValueAtTime(){},cancelScheduledValues(){},setTargetAtTime(){},
    linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}})
  function node(){
    let active=false
    return {frequency:param(),gain:param(),Q:param(),
      connect(){assert.ok(!active);active=true;connected++},
      disconnect(){assert.ok(active);connected--;active=false},
      start(){sources.push(this)},stop(){this.stopped=true}}
  }
  return {state:'running',currentTime:0,sampleRate:8000,destination:{},createGain:node,
    createBuffer:(_,n)=>({getChannelData:()=>new Float32Array(n)}),
    createOscillator:node,createBufferSource:node,createBiquadFilter:node,
    count:()=>connected,finish(){for(const s of sources.splice(0))if(s.stopped)s.onended?.()}}
}

// A blocked browser or an unsupported context cannot prevent play.
globalThis.window={AudioContext:class{constructor(){throw Error('blocked')}}}
audio.unlock();audio.pop()
assert.equal(audio.audioStatus().state,'locked')
delete globalThis.window
const areas='home town bamboo maple ruin snow aurora temple steps star mirror under pool reef lotusLake'.split(' ')
assert.equal(new Set(areas.map(id=>regionFor(nodes[id].p,id==='under'?-1:1))).size,7)
for(const [q,limit] of [['low',18],['high',28]]){
  const ctx=fakeContext(),mix=createMixer(ctx)
  const base=ctx.count()
  mix.configure({q})
  for(let game=0;game<3;game++){
    for(const id of areas){
      ctx.currentTime+=.42
      mix.scene({region:regionFor(nodes[id].p),near:true})
      ctx.finish()
      assert.equal(mix.stats().loops,2)
      assert.equal(mix.stats().live,2)
    }
    for(let i=0;i<6;i++){
      for(const k of ['metal','wind','shade','water','space','step'])mix.play(k)
      ctx.currentTime+=.2
    }
    assert.equal(mix.stats().live,limit-6)
    mix.play('catch');mix.play('task')
    assert.equal(mix.stats().live,limit)
    assert.ok(mix.stats().dropped>0)
    mix.pause(true)
    assert.equal(ctx.count(),base)
    assert.equal(mix.play('catch'),false)
    mix.pause(false)
    mix.reset()
  }
  mix.configure({volume:false})
  assert.equal(mix.play('wind'),false)
  mix.configure({volume:true,effectsVolume:0,musicVolume:0,ambienceVolume:0,alertVolume:0})
  mix.scene({region:'sky',near:true})
  mix.play('metal')
  assert.equal(mix.stats().live,0)
  mix.dispose();mix.dispose()
  assert.equal(ctx.count(),0)
}

const bridge={scene:new T.Scene(),camera:new T.PerspectiveCamera(),actor:{p:new T.Vector3(),floor:true},night(){}}
bridge.camera.position.set(2,3,5)
const cycle=season(bridge,()=>{},()=>({q:'low',reduceMotion:true}))
const s={phase:'常规',seed:314,t:0,clock:13,ps:[]}
const p={id:'self',g:0,x:0,y:0,z:0,warp:1,hunts:0,score:0,hits:0}
const privateActor=new Proxy({},{get(){throw new Error('accessed remote player')}})
cycle(s,p)
s.ps=[privateActor]
const f=createFeedback(bridge)
const frame=(meta={},options={})=>{s.t+=.025;f.frame(s,p,.025,options,meta)}
const event=(kind,action)=>{
  const before=f.stats().events
  action()
  frame()
  assert.equal(f.stats().last.at(-1),kind)
  frame()
  assert.equal(f.stats().events,before+1)
}
frame()
event('metal',()=>{bridge.actor.launch={}})
event('catch',()=>{p.hunts++})
event('seal',()=>{p.seal=60;p.hits++})
event('free',()=>{p.seal=0;p.warp++})
event('rescue',()=>{p.saves=.5})
event('task',()=>{p.score+=5})
event('guide',()=>{s.phase='撤离';p.exit=3})
for(const [i,kind] of ['metal','wind','water','shade','space'].entries()){
  p.g=i;bridge.actor={p:new T.Vector3(),floor:true}
  frame()
  event(kind,()=>{
    if(i===0)bridge.actor.launch={}
    if(i===1)bridge.actor.fly=true
    if(i===2)bridge.actor.waterJumps=1
    if(i===3)bridge.actor.shading=true
    if(i===4){p.blinkSerial=1;bridge.actor.p.x=175}
  })
}
const strokes=bridge.scene.getObjectByName('本机笔触')
const {anchor}=strokes.geometry.attributes
const xs=Array.from({length:strokes.geometry.instanceCount},(_,i)=>anchor.getX(i))
assert.deepEqual(new Set(xs),new Set([0,175]))
assert.equal(strokes.material.depthTest,true)
assert.equal(strokes.material.depthWrite,false)
bridge.actor.aiming=true;frame()
event('cancel',()=>{bridge.actor.aiming=false})
p.jump={};frame()
event('gate',()=>{p.jump=null;p.gateCd=30;p.warp++})
const before=f.stats().events
s.pause=1;frame()
assert.equal(strokes.visible,false)
s.pause=0;p.hunts++;frame()
s.t+=2;p.hunts++;frame()
assert.equal(f.stats().events,before)
const self={...p}
p.id='observed';p.hunts+=20
frame({local:false,self});p.score+=50;frame({local:false,self})
assert.equal(f.stats().events,before)
assert.equal(strokes.visible,false)
f.clear()
frame();assert.equal(f.stats().events,0)
for(let i=0;i<100;i++){
  p.blinkSerial++
  frame({}, {q:'low',reduceMotion:true})
  assert.ok(f.stats().strokes<=96&&f.stats().slots<=12)
}
bridge.eye=true;frame();assert.equal(strokes.visible,false)
bridge.eye=false
for(let i=0;i<32;i++)frame()
assert.equal(f.stats().strokes,0)
const ink=inkMaterial()
assert.equal(ink.depthTest,true);assert.equal(ink.depthWrite,false)
ink.dispose()
f.dispose()
assert.equal(bridge.scene.getObjectByName('本机笔触'),undefined)
cycle(null)
console.log('音画回归通过，15 区、五天赋、两档并发、去重、观战隔离、离散端点与清理。')
