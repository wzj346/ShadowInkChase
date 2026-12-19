// Local-only measurements. No actor names, identifiers, locations or packet data.
// Frame cadence is measured before dt clamping, after the game's FPS limiter.
const names=['frame','intervalMs','simMs','cameraMs','environmentMs','hudMs','submitMs','cpuMs',
  'gpuMs','calls','triangles','points','geometries','textures','programs','passes','warp']
let active=null
export function performanceSnapshot(){return active?.snapshot()??{frames:0,gpu:'NA'}}
export function performanceRows(){return active?.rows()??[]}
export function frameCount(){return active?.count()??0}

export function summarize(values){
  const a=values.filter(Number.isFinite).sort((a,b)=>a-b)
  const q=p=>a.length?+a[Math.ceil(a.length*p)-1].toFixed(3):null
  return {n:a.length,p50:q(.5),p95:q(.95),p99:q(.99),max:q(1),
    long50:a.length?a.filter(x=>x>50).length/a.length:null}
}

export function gpuClock(gl){
  let ext=null,current=null,disabled=false,disjoint=0
  const pending=[]
  function init(){
    try{ext=gl?.createQuery&&gl.getExtension('EXT_disjoint_timer_query_webgl2')||null}
    catch{ext=null}
  }
  init()
  function clear(lost=false){
    if(!lost){
      if(current){gl.endQuery(ext.TIME_ELAPSED_EXT);gl.deleteQuery(current)}
      for(const item of pending)gl.deleteQuery(item.query)
    }
    current=null;pending.length=0
  }
  function poll(){
    if(!ext||disabled||!pending.length)return
    try{
      if(gl.getParameter(ext.GPU_DISJOINT_EXT)){disjoint++;clear();return}
      while(pending.length&&gl.getQueryParameter(pending[0].query,gl.QUERY_RESULT_AVAILABLE)){
        const {query,receive}=pending.shift()
        const ns=gl.getQueryParameter(query,gl.QUERY_RESULT)
        gl.deleteQuery(query)
        if(Number.isFinite(ns)&&ns>=0)receive(ns/1e6)
      }
    }catch{disabled=true;clear(true)}
  }
  function begin(){
    if(!ext||disabled||current||pending.length>=4)return
    try{
      if(gl.getQuery(ext.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))return
      current=gl.createQuery()
      if(current)gl.beginQuery(ext.TIME_ELAPSED_EXT,current)
    }catch{disabled=true;clear(true)}
  }
  function end(receive){
    if(!current)return
    try{
      gl.endQuery(ext.TIME_ELAPSED_EXT)
      pending.push({query:current,receive});current=null
    }catch{disabled=true;clear(true)}
  }
  return {poll,begin,end,clear,info:()=>({available:!!ext&&!disabled,disjoint,pending:pending.length})}
}

export function createMonitor(renderer,{clock=()=>performance.now(),capacity=10000,query=false,
  document:doc=globalThis.document,notice=()=>{},optimized=false,reuseScratch=true}={}){
  const canvas=renderer.domElement
  let info=renderer.info
  const data=Object.fromEntries(names.map(n=>[n,new Float64Array(capacity)]))
  let id=0,index=0,previous=null,start=0,mark=0,frame0=0,quality='',first=null,warp=false
  let lost=false,losses=0,restores=0,automatic=info.autoReset,running=false,missed=0
  const makeGpu=()=>gpuClock(query?renderer.getContext?.():null)
  let gpu=makeGpu()
  function interrupt(){previous=null}
  function onLost(event){
    event.preventDefault();lost=true;losses++;gpu.clear(true);interrupt()
    notice('画面暂时中断，正在恢复。对局时间继续。')
  }
  function onRestore(){
    lost=false;restores++;info=renderer.info;gpu=makeGpu();interrupt()
    notice('画面已恢复')
  }
  doc?.addEventListener('visibilitychange',interrupt)
  canvas?.addEventListener('webglcontextlost',onLost)
  canvas?.addEventListener('webglcontextrestored',onRestore)

  function begin(ms,q){
    if(lost||doc?.hidden){missed++;interrupt();return}
    start=mark=clock()
    running=true;quality=q
    index=id%capacity
    data.frame[index]=++id
    data.intervalMs[index]=previous===null?NaN:ms-previous
    previous=ms
    data.gpuMs[index]=NaN
    data.warp[index]=Number(warp);warp=false
    automatic=info.autoReset;info.autoReset=false
    info.reset()
    frame0=info.render.frame
  }
  function section(key){
    if(!running)return
    const t=clock()
    data[key][index]=t-mark;mark=t
  }
  function submit(){
    if(!running)return
    section('hudMs')
    if(query){
      gpu.poll()
      if(id%8===0)gpu.begin()
    }
  }
  function end(){
    if(!running)return
    const i=index,frame=id
    if(query&&frame%8===0)gpu.end(ms=>{if(data.frame[i]===frame)data.gpuMs[i]=ms})
    section('submitMs')
    data.cpuMs[i]=mark-start
    data.calls[i]=info.render.calls;data.triangles[i]=info.render.triangles
    data.points[i]=info.render.points
    data.passes[i]=info.render.frame-frame0
    data.geometries[i]=info.memory.geometries;data.textures[i]=info.memory.textures
    data.programs[i]=info.programs?.length??NaN
    info.autoReset=automatic;running=false
    first??=mark
  }
  function rows(){
    const result=[]
    for(let j=Math.max(0,id-capacity);j<id;j++){
      const row={},i=j%capacity
      for(const name of names)row[name]=Number.isFinite(data[name][i])?data[name][i]:null
      result.push(row)
    }
    return result
  }
  function snapshot(){
    const frames=Math.min(capacity,id)
    const summary={}
    for(const k of names.slice(1,-1))summary[k]=summarize(Array.from(data[k].subarray(0,frames)))
    return {schema:1,frames,total:id,capacity,firstSubmitMs:first,quality,optimized,reuseScratch,
      buffer:[canvas?.width,canvas?.height],dpr:renderer.getPixelRatio?.(),lost,losses,restores,missed,
      gpu:query&&gpu.info().available?'timer_query':'NA',gpuInfo:gpu.info(),summary,
      warps:frames?data.warp.subarray(0,frames).reduce((n,v)=>n+v,0):0}
  }
  function dispose(){
    if(running)end()
    gpu.clear(lost)
    doc?.removeEventListener('visibilitychange',interrupt)
    canvas?.removeEventListener('webglcontextlost',onLost)
    canvas?.removeEventListener('webglcontextrestored',onRestore)
    if(active===api)active=null
  }
  const api={begin,section,submit,end,interrupt,warp(){warp=true},count:()=>id,snapshot,rows,dispose,get lost(){return lost}}
  active=api
  return api
}

// The fixed sections are already merged in garden.js. Bake only transforms
// which are declared static. Animated foliage, orbital pieces, waterfalls,
// and all mobile actors keep their own local updates.
export function cacheScenery(scene,parts){
  scene.updateMatrixWorld(true)
  scene.matrixAutoUpdate=false
  let count=0
  for(const m of parts){
    if(m.userData.dynamic||m.name==='瀑布'||m.parent!==scene||m.children.length)continue
    m.matrixAutoUpdate=false
    m.matrixWorldAutoUpdate=false
    count++
  }
  return count
}
