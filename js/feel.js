import {Box3,Ray,Vector3,MathUtils} from 'three'
import {gateCameraFraction} from './exit-wall.js'
import {nearbyObstacles} from './terrain.js'
import {cameraContact} from './collision.js'

// Remember which action a physical key started. A second Shift can keep the
// same action down, but must not start a second charge. Ignore orphan keyups.
export function createKeyEdges(){
  const held=new Map()
  const physical=(e,key)=>e.code&&e.code!=='Unidentified'?e.code:e.key?.toLowerCase()||key
  let seq=0
  return {
    get seq(){return seq},
    action(e,key){return held.get(physical(e,key))??key},
    accept(e,key){
      const code=physical(e,key)
      if(e.type==='keydown'){
        if(e.repeat||held.has(code))return false
        const duplicate=[...held.values()].includes(key)
        held.set(code,key)
        if(duplicate)return false
      }else{
        if(!held.has(code))return false
        const original=held.get(code)
        held.delete(code)
        if(original!==key||[...held.values()].includes(key))return false
      }
      seq++;return true
    },
    clear(){held.clear()}
  }
}

export function bindFocusEvents(cancel,resume){
  window.addEventListener('blur',cancel)
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)cancel()
    else resume()
  })
}

const gain=x=>Number.isFinite(x)?Math.max(.25,Math.min(x,3)):1
export function lookDelta(dx,dy,prefs){
  return [dx*gain(prefs?.lookX),dy*gain(prefs?.lookY)*(prefs?.invertY?-1:1)]
}
export const damp=(dt,tau)=>-Math.expm1(-dt/tau)

// Extracted unchanged from scene.drive so offline replays exercise the real
// acceleration, release and dive limits rather than setting a test velocity.
export function flyVelocity(b,dir,x,z,up,speed,yaw,dt){
  const turn=Math.atan2(Math.sin(yaw+Math.PI-b.facing),Math.cos(yaw+Math.PI-b.facing))
  b.bank+=(-MathUtils.clamp(turn/dt*.14,-.44,.44)-b.bank)*(1-Math.exp(-dt*7))
  const vertical=up>0?18:b.boosting?34:24
  const cap=up<0&&b.boosting?34:speed
  dir.setY(up*b.sign*vertical/(b.boosting?24:12)).clampLength(0,1).multiplyScalar(cap)
  if(up&&!x&&!z)dir.y=up*b.sign*vertical
  b.vel.lerp(dir,1-Math.exp(-dt*(dir.lengthSq()<1?18:9)))
  b.vel.clampLength(0,up&&!x&&!z?vertical:cap)
  if(b.vel.lengthSq()<.0001)b.vel.set(0,0,0)
}

// Garden chunks contain many separate structures baked in world coordinates.
// Bound small runs of triangles lazily instead of raycasting the entire village
// five times per frame. Moving effects and sprites are not camera barriers.
function blocks(geometry){
  const blocks=[],pos=geometry.attributes.position,p=new Vector3()
  for(let start=0;start<pos.count;start+=192){
    const end=Math.min(pos.count,start+192),bounds=new Box3()
    for(let i=start;i<end;i++)bounds.expandByPoint(p.fromBufferAttribute(pos,i))
    blocks.push({start,end,bounds})
  }
  return blocks
}

export function createOrbitProbe(parts){
  const solid=parts.filter(m=>!m.userData.dynamic&&m.name!=='瀑布')
    .map(m=>{
      const geometry=m.geometry.index?m.geometry.toNonIndexed():m.geometry
      if(!geometry.boundingBox)geometry.computeBoundingBox()
      return {m,geometry,bounds:geometry.boundingBox}
    })
  const offsets=[[0,0],[1,1],[-1,1],[1,-1],[-1,-1]]
  const rays=offsets.map(()=>new Ray()),bounds=new Box3()
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),hit=new Vector3(),dir=new Vector3()
  const state={ideal:0,actual:0,hit:''}
  let fraction=1
  function reset(){fraction=1;state.ideal=state.actual=0;state.hit=''}
  // The optical axis is already set by the caller. Retract relative to the
  // actor, not the delayed follow point, without rotating the aiming ray.
  function place(camera,anchor,dt,cut=0,reduced=false,near=camera.near,doors,blinds){
    const target=camera.position
    const ideal=state.ideal=dir.subVectors(target,anchor).length()
    state.hit=''
    if(ideal<1e-6){reset();return state}
    dir.divideScalar(ideal)
    const h=near*Math.tan(camera.fov*Math.PI/360),w=h*camera.aspect
    const margin=Math.hypot(near,h,w)
    for(let i=0;i<rays.length;i++){
      const ray=rays[i],[x,y]=offsets[i]
      ray.origin.set(x*w,y*h,0).applyQuaternion(camera.quaternion).add(anchor)
      ray.direction.copy(dir)
    }
    bounds.makeEmpty().expandByPoint(anchor).expandByPoint(target).expandByScalar(margin)
    let closest=ideal+margin
    for(const section of solid){
      if(!section.bounds.intersectsBox(bounds))continue
      const geo=section.geometry,pos=geo.attributes.position
      section.blocks??=blocks(geo)
      for(const group of section.blocks){
        if(!group.bounds.intersectsBox(bounds))continue
        for(const ray of rays){
          if(!ray.intersectsBox(group.bounds))continue
          for(let i=group.start;i<group.end;i+=3){
            a.fromBufferAttribute(pos,i);b.fromBufferAttribute(pos,i+1);c.fromBufferAttribute(pos,i+2)
            if(!ray.intersectTriangle(a,b,c,false,hit)||cut&&hit.y>cut)continue
            const distance=ray.origin.distanceTo(hit)
            if(distance>=closest)continue
            closest=distance;state.hit=section.m.name
          }
        }
      }
    }
    let limit=Math.max(0,(closest-margin)/ideal)
    // Furnishings are instanced separately from the static garden mesh.
    // Use the registered solids so a low camera also clears their lids.
    for(const o of nearbyObstacles(anchor.x,anchor.z,ideal+margin)){
      if(!o.prop||cut&&o.base>cut)continue
      const t=cameraContact(anchor,target,o,margin)
      if(t<limit){limit=t;state.hit=o.prop.disguise}
    }
    const gate=gateCameraFraction(doors,anchor,target,margin)
    if(gate<1&&gate<limit){limit=gate;state.hit='灵门'}
    if(blinds)for(const o of blinds){
      const t=cameraContact(anchor,target,o,margin)
      if(t<limit){limit=t;state.hit='屏风'}
    }
    fraction=Math.min(limit,reduced?1:fraction+(1-fraction)*damp(dt,.2))
    state.actual=ideal*fraction
    target.copy(anchor).addScaledVector(dir,state.actual)
    return state
  }
  return {place,reset,state}
}

// Read-only local diagnostics. The match bridge never sends this state.
export function createFeelPanel(parent){
  if(!['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&location.protocol!=='file:')return
  if(new URLSearchParams(location.search).get('feel')!=='1')return
  const panel=document.createElement('details')
  panel.className='feelPanel'
  panel.hidden=true
  panel.style.cssText='position:absolute;left:10px;bottom:12%;z-index:120;max-width:90vw;background:#132529ed;color:#f8edcf;border-radius:6px;font:12px/1.5 monospace;padding:6px 10px;pointer-events:auto'
  panel.innerHTML='<summary>本地手感诊断</summary><pre></pre><button type="button">导出快照</button> <button type="button">重置统计</button>'
  parent.append(panel)
  const [save,clear]=panel.querySelectorAll('button'),output=panel.querySelector('pre')
  let frame=0,overruns=0,prev=0,next=0,snapshot=null
  clear.onclick=()=>{frame=overruns=prev=next=0;snapshot=null;output.textContent=''}
  save.onclick=()=>{
    if(!snapshot)return
    const link=document.createElement('a')
    link.download='feel-snapshot.json'
    link.href=URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}))
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  }
  const round=n=>Number(n.toFixed(3))
  return function sample(ms,dt,player,match,view,orbit,edges,keys,ground,speedFor){
    const visible=player&&(!match||match.lesson()||match.local?.())
    if(!visible){
      if(!panel.hidden){panel.hidden=true;clear.onclick()}
      return
    }
    panel.hidden=false
    const frameMs=prev?ms-prev:0
    prev=ms;frame++
    if(frameMs>100)overruns++
    if(!panel.open||ms<next)return
    next=ms+120
    const {p,vel,sign,root,boosting,fly,swim,shading}=player
    const floor=ground(p,sign,.2)
    const {lookX=1,lookY=1,invertY=false,reduceMotion=false}=match?.look?.()||{}
    const impulse=player.launch||player.windRush
    const role=player.launch?'弹射':player.windRush?'风冲':fly?'飞行':swim?'游泳':shading?'遁影':player.floor?'地面':'空中'
    const support=floor?.s?.name||floor?.s?.id||'—'
    const tier=impulse?.speed??speedFor(player,boosting)
    const horizontal=round(impulse?Math.hypot(impulse.dir.x,impulse.dir.z)*tier:Math.hypot(vel.x,vel.z))
    const vertical=round(impulse?impulse.dir.y*tier:vel.y)
    const position=p.toArray().map(round),visual=root.position.toArray().map(round)
    const ideal=round(orbit.ideal),actual=round(orbit.actual)
    snapshot={frame,frameMs,dt,overruns,seq:edges.seq,keys:[...keys],role,tier,horizontal,vertical,
      position,visual,support,height:floor?round((p.y-floor.y)*sign):null,
      camera:{ideal,actual,hit:orbit.hit,lag:round(view.center.distanceTo(view.target))},
      preferences:{lookX,lookY,invertY,reduceMotion}}
    output.textContent=[
      '帧 '+frame+' · '+round(frameMs)+' ms / 模拟 '+round(dt*1000)+' ms · 超 100ms '+overruns,
      '输入 #'+edges.seq+' '+snapshot.keys.join(' '),
      role+' '+tier+' m/s · 水平 '+horizontal+' / 垂直 '+vertical,
      '位置 '+position.join(' ')+'\n模型 '+visual.join(' '),
      '支撑 '+support+' · 高 '+(snapshot.height??'—'),
      '镜头 '+actual+' / '+ideal+' m · '+(orbit.hit||'—')+' · 跟随差 '+snapshot.camera.lag
    ].join('\n')
  }
}
