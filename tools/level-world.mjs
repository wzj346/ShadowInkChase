// Offline only. Import match before buildGarden, as in the app's module graph.
import {Scene} from 'three'
import {buildGarden} from '../js/garden.js'
import {v,ground,nodes,bridges,paths,portals,docks,decks,obstacles,rooftops} from '../js/terrain.js'
import {heights,unit,cols,rows,limitX,limitZ,sea,landY} from '../js/frontier.js'
import {gifts,spots,gates,radius,clearLine,interactionTarget,canCatch} from '../js/match.js'

export function seeded(seed,run){
  let state=seed>>>0
  const random=Math.random
  Math.random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  try{return run()}finally{Math.random=random}
}
const round=n=>+n.toFixed(3)
const xyz=p=>[p.x,p.y,p.z].map(round)
const vector=p=>v(p.x,p.y,p.z)
const site=id=>vector(spots.find(s=>s.id===id)||nodes[id].p)
const flatDist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const signOf=id=>decks.find(d=>d.id===id)?.sign??1
const dt=.025
let initialized=false

// The texture canvas is unused by physics. Keep the real mesh construction
// (which registers colliders), and discard only its 2D painting operations.
export async function inspectWorld(){
  if(initialized)throw new Error('Use a fresh Node process for each garden')
  initialized=true
  const grad=()=>({addColorStop(){}}),noop=()=>{}
  const ctx={createRadialGradient:grad,createLinearGradient:grad,fillRect:noop,
    beginPath:noop,moveTo:noop,lineTo:noop,fill:noop,ellipse:noop,quadraticCurveTo:noop,stroke:noop}
  const mocks={window:{},document:{createElement:()=>({getContext:()=>ctx})},
    localStorage:{getItem:()=>JSON.stringify({settings:{},tasks:[],blobs:[]}),setItem:noop}}
  const descriptors=Object.getOwnPropertyDescriptors(globalThis)
  try{
    for(const [key,value] of Object.entries(mocks))Object.defineProperty(globalThis,key,{value,configurable:true})
    const {createFlock,travelSpeed}=await import('../js/flock.js')
    return seeded(37471,()=>{
      const before=obstacles.length
      const {parts}=buildGarden(new Scene())
      const render=parts.map(m=>{
        m.updateWorldMatrix(true,false)
        const box=m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)
        return {name:m.name,min:xyz(box.min),max:xyz(box.max)}
      })
      const flock=createFlock(new Scene(),null)
      const actors=gifts.map(g=>flock.blobs.find(b=>!b.local&&b.d.gift===g))
      if(actors.some(b=>!b))throw new Error('Missing talent in flock')
      flock.towns.length=0
      flock.blobs.length=1
      const drive=pilot(flock,actors,travelSpeed)
      const move=(...args)=>{
        const descriptor=Object.getOwnPropertyDescriptor(globalThis,'window')
        Object.defineProperty(globalThis,'window',{value:{},configurable:true})
        try{return drive(...args)}
        finally{
          if(descriptor)Object.defineProperty(globalThis,'window',descriptor)
          else delete globalThis.window
        }
      }
      return {world:geometry(before,render),move,parts}
    })
  }finally{
    for(const key of Object.keys(mocks)){
      if(descriptors[key])Object.defineProperty(globalThis,key,descriptors[key])
      else delete globalThis[key]
    }
  }
}

function geometry(before,render){
  const span=({a,b,w})=>({a:xyz(a),b:xyz(b),width:w})
  return {
    sea,grid:{unit,cols,rows,x0:-limitX,z0:-limitZ,heights:Array.from(heights,round)},
    nodes:Object.values(nodes).map(n=>{
      const d=decks.find(d=>d.id===n.id),p=site(n.id),sign=signOf(n.id)
      const support=ground(p,sign)
      return {id:n.id,name:d?.name,center:xyz(n.p),anchor:xyz(p),sign,r:d?.r,belowSea:p.y<sea,
        landY:round(landY(p.x,p.z)),support:support?{id:support.s.id??support.s.name,y:support.y}:null,
        links:n.links.map(l=>l.id),spot:spots.some(s=>s.id===n.id),gate:gates.some(s=>s.id===n.id)}
    }),
    paths:paths.map(s=>({id:s.id,from:s.from.id,to:s.to.id,lift:s.lift,...span(s)})),
    docks:docks.map(d=>({id:d.deck.id,...span(d)})),
    portals:portals.map(({from,to,sign})=>({from,to,sign})),
    obstacles,staticObstacles:before,rooftops,render
  }
}

// Closed-loop position steering at game movement speeds. Only the initial
// position is assigned. Corners, collisions, overshoot, jumps and landing are
// resolved by createFlock.update, including the last centimetres on each leg.
function pilot(flock,actors,speed){
  let clock=0
  return (points,{mode='冲刺',sign=1,low=false,trace=false,frame}={})=>{
    const talent=gifts.indexOf(mode)
    const b=actors[Math.max(0,talent)]
    flock.blobs[0]=b
    flock.stop(b)
    Object.assign(b,{mode:'player',floor:true,sign,cool:0,distant:false,springTime:0,paused:false,
      safe:points[0].clone(),boosting:mode!=='步行',chainTime:0,bonus:0,flowHeld:false})
    b.p.copy(points[0])
    const start=b.p.clone(),before=v(),dir=v()
    let elapsed=0,length=0,air=0,swim=0,warp=0,used=false,reason=null,leg=0
    const history=[]
    function save(){
      if(trace)history.push([round(elapsed),...xyz(b.p),b.fly?'fly':b.swim?'swim':b.floor?'ground':'air'])
    }
    function finish(fail){
      save()
      const roles=gifts.map((gift,g)=>{
        const p={...b.p,g,shade:g===3&&b.shading,fly:g===1&&b.fly}
        const s={phase:'常规',jobs:[{uid:1,...points.at(-1)}],ps:[p]}
        return {gift,runnerUse:!!interactionTarget(s,p),hunterUse:!!interactionTarget(s,{...p,h:true}),
          hunterCanCatch:canCatch({...p,h:true}),hunterRadius:radius(p)}
      })
      return {mode,ok:!fail,fail,leg,seconds:round(elapsed),metres:round(length),air:round(air),swim:round(swim),
        used,blink:round(warp),end:xyz(b.p),miss:round(b.p.distanceTo(points.at(-1))),
        ...(trace?{trace:history,roles}:{})}
    }
    save()
    const first=points.slice(1).find(p=>flatDist(p,start)>.1)
    if(first&&talent>=0){
      dir.copy(first).sub(start).setY(0).normalize()
      if(mode==='御金')used=flock.metal.launch(b,dir,false)
      else if(mode==='御风')used=flock.wind.flight(b)
      else {
        const result=flock.cast(b,dir,true)
        used=!result?.blocked
        if(mode==='空间')warp=b.p.distanceTo(start)
      }
      save()
    }
    const flying=b.fly
    const altitude=Math.max(...points.map(p=>p.y))+7
    const waypoints=flying?[v(start.x,altitude,start.z),
      v(points.at(-1).x,altitude,points.at(-1).z),points.at(-1)]:points.slice(1)
    for(const target of waypoints){
      leg++
      let best=Infinity,last=elapsed
      const final=leg===waypoints.length
      const budget=elapsed+6+b.p.distanceTo(target)/4
      while(true){
        dir.copy(target).sub(b.p)
        const range=dir.length(),vertical=dir.y
        dir.y=0
        const d=dir.length()
        if(d<.11&&Math.abs(vertical)<.19&&(!final||b.floor)&&!b.launch)break
        if(range<best-.05){last=elapsed;best=range}
        if(elapsed-last>3||elapsed>budget){reason='stalled';break}
        if(b.fly&&final&&vertical>-.65)flock.wind.flight(b)
        b.surge=b.shading&&b.boosting
        b.dive=b.swim&&Math.abs(vertical)>.3?Math.sign(vertical):0
        // Retain the original 6 m/s walk as a reference for historical route comparisons.
        const pace=mode==='步行'?6:speed(b,b.boosting)
        dir.normalize().multiplyScalar(Math.min(pace,d/dt))
        if(b.fly){
          dir.multiplyScalar(Math.min(1,d/3))
          dir.y=Math.min(18,Math.max(-34,vertical*5))
          b.vel.lerp(dir,1-Math.exp(-dt*9))
        }else if(!b.launch&&!(b.kick>0)){
          b.vel.x=dir.x;b.vel.z=dir.z
        }
        before.copy(b.p)
        flock.update(dt,clock+=dt,b,1,b.p,low)
        elapsed+=dt
        frame?.(b.p,dt)
        const step=before.distanceTo(b.p)
        length+=step
        if(!b.floor)air+=dt
        if(b.swim)swim+=dt
        if(Math.round(elapsed/dt)%10===0)save()
        if(!Number.isFinite(step)||step>2||b.sign!==sign){reason='discontinuity';break}
      }
      if(reason)break
    }
    return finish(reason)
  }
}

export function links(move){
  const rows=[]
  for(const b of bridges)for(const reverse of [false,true]){
    const [from,to,a,z]=reverse?[b.to.id,b.from.id,b.b,b.a]:[b.from.id,b.to.id,b.a,b.b]
    const points=[site(from),a,z,site(to)]
    const span=move([a,z])
    const sprint=move(points)
    const walk=move(points,{mode:'步行'})
    const rays=[0,.25,.5,.75].map(t=>clearLine(a.clone().lerp(z,t),a.clone().lerp(z,t+.25)))
    rows.push({id:b.id,from,to,points:points.map(p=>p.toArray()),span,sprint,walk,rays,
      width:b.w,rise:round(z.y-a.y),slope:round((z.y-a.y)/b.len)})
  }
  return rows
}

export function shoreline(move){
  return docks.flatMap((d,i)=>[false,true].map(reverse=>{
    const pts=[d.a,d.b]
    if(reverse)pts.reverse()
    const trial=move(pts,{trace:true})
    const section=Array.from({length:9},(_,i)=>{
      const p=d.a.clone().lerp(d.b,i/8)
      return {xyz:xyz(p),landY:round(landY(p.x,p.z)),support:ground(p)?.s?.name??null}
    })
    return {dock:i+1,id:d.deck.id,direction:reverse?'in':'out',section,...trial}
  }))
}

export function probes(move){
  const rows=[]
  for(const d of decks){
    const id=d.id,from=site(id)
    const b=bridges.find(b=>b.from.id===id||b.to.id===id)
    const local=nodes[id].links.find(n=>n.p.y===d.p.y)?.p
    const rim=b?(b.from.id===id?b.a:b.b):(local??d.p.clone().add(v(.76*d.r,0,0)))
    const dst=b?rim.clone().lerp(b.from.id===id?b.b:b.a,Math.min(1,15/b.len)):rim
    for(const reverse of [false,true])for(const mode of ['步行',...gifts]){
      const points=b?[from,rim,dst]:[from,rim]
      if(reverse)points.reverse()
      const options={mode,sign:d.sign,trace:true}
      const row=move(points,options)
      const low=move(points,{...options,low:true})
      const sameQuality=JSON.stringify(row)===JSON.stringify(low)
      rows.push({id,bridge:b?.id??null,scope:b?'bridge':local?'same-level':'interior',
        direction:reverse?'in':'out',start:xyz(points[0]),
        target:xyz(points.at(-1)),...row,sameQuality})
    }
  }
  return rows
}
