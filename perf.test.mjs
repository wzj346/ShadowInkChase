import assert from 'node:assert/strict'
import * as T from 'three'
import {createMonitor,cacheScenery,summarize,gpuClock,performanceRows,performanceSnapshot,frameCount} from './js/performance.js'

assert.equal(summarize([null,undefined,NaN]).n,0)
assert.equal(summarize([1,2,3,4]).p50,2)
assert.equal(summarize([1,2,3,4]).p95,4)
assert.equal(summarize([10,50,50.1,100]).long50,.5)

const scene=new T.Scene()
const fixed=new T.Mesh(),animated=new T.Mesh(),falls=new T.Mesh()
animated.userData.dynamic=true
falls.name='瀑布'
scene.add(fixed,animated,falls)
fixed.position.set(5,7,11)
assert.equal(cacheScenery(scene,[fixed,animated,falls]),1)
const before=fixed.matrixWorld.clone()
animated.position.x+=7;falls.position.y+=1
scene.updateMatrixWorld()
assert.ok(before.equals(fixed.matrixWorld))
assert.equal(fixed.matrixWorld.elements[12],5)
assert.equal(animated.matrixWorld.elements[12],7)
assert.equal(falls.matrixWorld.elements[13],1)

const doc=new EventTarget(),canvas=new EventTarget()
let tick=0
const stats=()=>({
  autoReset:true,programs:[{}],memory:{textures:3,geometries:8},
  render:{calls:0,frame:0,triangles:0,points:0},
  reset(){Object.assign(this.render,{calls:0,triangles:0,points:0})}
})
const renderer={domElement:canvas,info:stats(),getPixelRatio:()=>1}
const monitor=createMonitor(renderer,{capacity:4,clock:()=>tick,document:doc})
function frame(ms){
  monitor.begin(ms,'auto')
  tick+=1;monitor.section('simMs')
  tick+=2;monitor.section('cameraMs')
  tick+=3;monitor.section('environmentMs')
  tick+=4;monitor.submit()
  if(!monitor.lost&&!doc.hidden)assert.equal(renderer.info.autoReset,false)
  for(let i=0;i<3;i++){
    tick+=2;renderer.info.render.calls+=5;renderer.info.render.frame++
    renderer.info.render.triangles+=225
  }
  monitor.end()
  assert.equal(renderer.info.autoReset,true)
}
frame(1);frame(21)
monitor.warp();frame(87);frame(108);frame(130)
const rows=performanceRows()
assert.deepEqual(rows.map(r=>r.frame),[2,3,4,5])
assert.deepEqual(rows.map(r=>r.intervalMs),[20,66,21,22])
assert.equal(rows[1].warp,1)
assert.equal(rows[1].cpuMs,16)
assert.equal(rows[2].passes,3)
assert.equal(rows[2].calls,15)
assert.equal(rows[2].triangles,675)
assert.equal(frameCount(),5)
assert.equal(performanceSnapshot().summary.intervalMs.long50,.25)
rows[0].intervalMs=1
assert.equal(performanceRows()[0].intervalMs,20)
doc.hidden=true;doc.dispatchEvent(new Event('visibilitychange'));frame(1000)
doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));frame(2100)
assert.equal(performanceRows().at(-1).intervalMs,null)
assert.equal(performanceSnapshot().gpu,'NA')
canvas.dispatchEvent(new Event('webglcontextlost',{cancelable:true}))
assert.ok(monitor.lost)
frame(2500)
renderer.info=stats();renderer.info.memory.textures=7
canvas.dispatchEvent(new Event('webglcontextrestored'));frame(4000)
assert.equal(performanceSnapshot().losses,1)
assert.equal(performanceSnapshot().restores,1)
assert.equal(performanceRows().at(-1).textures,7)
monitor.dispose()
assert.equal(performanceSnapshot().frames,0)

const ext={TIME_ELAPSED_EXT:1,GPU_DISJOINT_EXT:2}
let available=false,disjoint=false,created=0,deleted=0
const gl={
  QUERY_RESULT_AVAILABLE:11,QUERY_RESULT:12,getExtension:()=>ext,
  createQuery:()=>++created,deleteQuery(){deleted++},
  beginQuery(){},endQuery(){},getQuery:()=>null,getParameter:()=>disjoint,
  getQueryParameter(_,which){
    if(which===11)return available
    assert.ok(available)
    return 7250000
  }
}
const timer=gpuClock(gl),results=[]
for(let i=0;i<8;i++){timer.begin();timer.end(ms=>results.push(ms))}
assert.equal(timer.info().pending,4)
timer.poll();assert.equal(results.length,0)
available=true;timer.poll()
assert.deepEqual(results,[7.25,7.25,7.25,7.25])
timer.begin();timer.end(ms=>results.push(ms))
disjoint=true;timer.poll()
assert.equal(timer.info().disjoint,1)
assert.equal(created,deleted)
assert.equal(results.length,4)
assert.equal(gpuClock(null).info().available,false)
console.log('性能采样通过，覆盖环形缓冲、多通道计数、静态矩阵、长帧、后台、GPU 异步查询与上下文恢复。')
