// Gameplay positions are feet. Both ends of an optical ray are sampled at
// the same eye height. Camera direction and the spectator camera are irrelevant.
import {bridges,docks,decks,rooftops,heightAt,obstacles} from './terrain.js'
import {landY,limitX,limitZ,unit} from './frontier.js'
import {blockedByGate} from './exit-wall.js'

const eye=.55
const point=a=>({x:a.x,y:a.y,z:a.z})
const distance2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2
export const arenaVision=s=>s?.arena===true&&(s.phase==='练习'||s.phase==='倒数'||s.phase==='常规'||s.phase==='撤离')
export const sightRadius=p=>p.body?24:p.focused?64:40
// Long-range scouting supplies anonymous map dots only. Never use it
// for scene actors, AI targeting, ink, abilities or pursuit speed.
export const HUNTER_RADAR=72
export const mapSightRadius=p=>p.h&&!p.body?HUNTER_RADAR:sightRadius(p)
export const observer=p=>!!p&&!p.hidden&&!p.seal&&!p.out&&!p.away

// A minimap and an ink cloud cast hundreds of short rays from the same eye.
// Include a half-cell of slack on each axis for observers near an edge.
const reach=HUNTER_RADAR+12
const ground={decks,spans:[...bridges,...docks],rooftops,obstacles}
const sectors=new Map()
function nearby(a){
 const x=Math.round(a.x/24),z=Math.round(a.z/24),key=x*1024+z
 const old=sectors.get(key)
 if(old&&old.walls===obstacles.length&&old.roofs===rooftops.length)return old
 const near=(p,r)=>Math.abs(p.x-x*24)<=reach+r&&Math.abs(p.z-z*24)<=reach+r
 const zone={
  walls:obstacles.length,roofs:rooftops.length,
  obstacles:obstacles.filter(o=>near(o,o.r)),
  decks:decks.filter(d=>near(d.p,d.r)),
  rooftops:rooftops.filter(d=>near(d.p,Math.max(d.w,d.d))),
  spans:ground.spans.filter(d=>Math.min(d.a.x,d.b.x)<=x*24+reach+d.w&&Math.max(d.a.x,d.b.x)>=x*24-reach-d.w&&
    Math.min(d.a.z,d.b.z)<=z*24+reach+d.w&&Math.max(d.a.z,d.b.z)>=z*24-reach-d.w)
 }
 sectors.set(key,zone)
 return zone
}

// A bridge may lie diagonally across a ray even when neither endpoint nor
// the midpoint is above it. Intersect its sloping plane, then test its width.
export function blockedFloor(a,b,zone=distance2(a,b)<=HUNTER_RADAR**2?nearby(a):ground){
 const dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y,y=a.y+eye
 if(dy)for(const d of zone.decks){
  const t=(d.p.y-y)/dy
  if(t>0&&t<1&&(a.x+t*dx-d.p.x)**2+(a.z+t*dz-d.p.z)**2<=d.r*d.r)return true
 }
 for(const d of zone.spans){
  const slope=(d.b.y-d.a.y)/d.len
  if(!slope&&!dy)continue
  const x=a.x-d.a.x,z=a.z-d.a.z,along=x*d.ux+z*d.uz,travel=dx*d.ux+dz*d.uz
  const t=(d.a.y+slope*along-y)/(dy-slope*travel)
  if(t>0&&t<1&&along+t*travel>=0&&along+t*travel<=d.len&&
   Math.abs((x+t*dx)*d.uz-(z+t*dz)*d.ux)<=d.w/2)return true
 }
 for(const d of zone.rooftops){
  if(Math.min(a.y,b.y)+eye>d.p.y+d.h+.5||Math.max(a.y,b.y)+eye<d.p.y||
     Math.min(a.x,b.x)>d.p.x+d.w||Math.max(a.x,b.x)<d.p.x-d.w||
     Math.min(a.z,b.z)>d.p.z+d.d||Math.max(a.z,b.z)<d.p.z-d.d)continue
  const steps=Math.ceil(Math.hypot(dx,dz)*2)+1
  let above=null
  for(let i=0;i<=steps;i++){
   const t=i/steps,h=heightAt(d,a.x+t*dx,a.z+t*dz)
   if(h===null)continue
   const delta=y+t*dy-h
   if(above!==null&&above*delta<=0)return true
   above=delta
  }
 }
 return false
}

// Clip the horizontal chord of every cylinder to the vertical interval of
// the wall. Testing only a handful of samples lets thin columns leak sight.
function walls(a,b,zone){
 const dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y,y=a.y+eye,len=dx*dx+dz*dz
 for(const o of zone.obstacles){
  if(Math.min(y,y+dy)>=o.top||Math.max(y,y+dy)<=o.base)continue
  const x=o.x-a.x,z=o.z-a.z
  if(x<Math.min(0,dx)-o.r||x>Math.max(0,dx)+o.r||z<Math.min(0,dz)-o.r||z>Math.max(0,dz)+o.r)continue
  let t=len?(x*dx+z*dz)/len:0
  if(dy){
   const lo=(o.base-y)/dy,hi=(o.top-y)/dy
   t=Math.max(Math.min(lo,hi),Math.min(Math.max(lo,hi),t))
  }
  t=Math.max(0,Math.min(1,t))
  if((x-t*dx)**2+(z-t*dz)**2<o.r*o.r)return true
 }
 // landY is planar on each half of a grid square. Extremes along a
 // segment occur at its endpoints or an x, z or diagonal grid crossing.
 if(landY(a.x,a.z)>y||landY(b.x,b.z)>y+dy)return true
 const x=a.x+limitX,z=a.z+limitZ
 for(let axis=0;axis<3;axis++){
  const speed=axis===0?dx:axis===1?dz:dx+dz
  if(!speed)continue
  const start=(axis===0?x:axis===1?z:x+z)/unit
  const edge=speed>0?Math.floor(start)+1:Math.ceil(start)-1
  const step=unit/Math.abs(speed)
  for(let t=(edge-start)*unit/speed;t<1;t+=step){
   if(landY(a.x+t*dx,a.z+t*dz)>y+t*dy)return true
  }
 }
 return false
}
function direct(s,a,b){
 const zone=distance2(a,b)<=1600?nearby(a):ground
 return !blockedByGate(s,a,b)&&!walls(a,b,zone)&&!blockedFloor(a,b,zone)
}
function inSight(s,p,pos,radius){
 return !!pos&&!pos.hidden&&(!arenaVision(s)||observer(p)&&distance2(p,pos)<=radius**2&&direct(s,p,pos))
}
export const visibleAt=(s,p,pos)=>inSight(s,p,pos,sightRadius(p))
export const mapVisibleAt=(s,p,pos)=>inSight(s,p,pos,mapSightRadius(p))
export function teamSeeAt(s,p,pos){
 return s.ps.some(a=>a.h===p.h&&visibleAt(s,a,pos))
}
export const sees=(s,p,q)=>!!q&&!q.out&&!q.disguise&&visibleAt(s,p,q)
export const teamSees=(s,p,q)=>!!q&&!q.out&&!q.disguise&&teamSeeAt(s,p,q)
export function dangerNear(s,p){
 if(!arenaVision(s))return s.ps.some(q=>q.h!==p.h&&!q.out&&Math.hypot(p.x-q.x,p.z-q.z)<35)
 if(p.h||!observer(p))return false
 if(s.vision)return s.vision.warnings.includes(p.id)
 return s.ps.some(q=>q.h&&!q.out&&distance2(p,q)<(q.veil>0?8:30)**2&&!blockedFloor(p,q))
}

// The abandoned body is a normal, still target. It never supplies vision
// or inherits animations, power-ups or actions of the controlled decoy.
function bodies(s,side){
 const result=[]
 for(const p of s.ps){
  if(p.h!==side||p.out||p.hidden)continue
  result.push(p)
  if(p.body)result.push({...point(p.body),dir:p.body.dir||p.dir,g:p.g,h:p.h,id:'body/'+p.id,
   ai:p.ai,still:1,name:p.name+' · 本体',hits:p.hits})
 }
 return result
}
export function knownEnemies(s,p){
 if(s.vision)return s.vision.contacts.filter(q=>!q.seal&&!q.disguise)
 const targets=[]
 for(const q of bodies(s,!p.h)){
  if(q.seal||q.disguise)continue
  if(visibleAt(s,p,q))targets.push(q)
  else if(teamSeeAt(s,p,q))targets.push({...point(q),h:q.h})
 }
 return targets
}
export function scenePlayers(s,p,canCatch){
 if(!arenaVision(s))return s.ps
 const visible=q=>visibleAt(s,p,q)
 const opponents=s.vision?.contacts||bodies(s,!p.h)
 const handle=s.vision?q=>q.id:anonymousIds(s,p)
 const people=bodies(s,p.h)
 for(const q of opponents)if(visible(q)){
  const actor=publicActor(q,handle(q),visible,canCatch)
  if(s.practiceSeed)actor.ai=q.ai
  people.push(actor)
 }
 return people
}

// Navigation may use anonymous minimap dots. Only direct sight authorises skills.
export function mapEnemies(s,p){
 if(s.mist?.[+!p.h])return []
 if(s.vision)return s.vision.enemies||[]
 return s.ps.filter(q=>q.h!==p.h&&!q.out&&!q.away&&!q.hidden&&!q.disguise).map(point)
}
const life=2
function remember(s,h,previous){
 if(s.mist?.[+!h])return []
 const old=new Map(previous.map(a=>[a.key,a])),next=[]
 const lit=pos=>s.ps.some(p=>p.h===h&&mapVisibleAt(s,p,pos))
 for(const q of bodies(s,!h)){
  if(q.disguise||!lit(q))continue
  const key=q.id
  old.delete(key)
  next.push({...point(q),key})
 }
 for(const q of old.values()){
  const until=q.until??s.t+life
  if(until<=s.t)continue
  const checked=lit(q)
  if(q.dark&&checked)continue
  next.push({...q,until,dark:!checked})
 }
 return next
}
function memory(s){
 if(s.visionMemory?.phase!==s.phase||s.visionMemory?.t>s.t)
  s.visionMemory={phase:s.phase,sides:[[],[]],ink:[],next:0}
 return s.visionMemory
}

// Save anonymous ground samples. Integer payloads bound migration snapshots
// for a full room; the observer receives only the ink they can inspect now.
function leaveInk(s,m){
 if(s.effect==='万墨归寂'){m.ink=[];return}
 if(s.t+1e-8<m.next)return
 m.next=s.t+.17
 const now=Math.round(s.t*100)
 m.ink=m.ink.filter(d=>d[3]>now)
 for(const p of s.ps){
  if(p.out||p.seal||p.immune||p.disguise)continue
  const fake=p.veil>0&&p.fake
  if(!fake&&(p.noTrail||p.veil>0))continue
  const a=fake||p,fast=fake||p.fast
  const age=p.power?800:fast?600:p.still?500:400
  m.ink.push([Math.round(a.x*10),Math.round(a.y*10),Math.round(a.z*10),now+age,
   age,p.g,p.power?100:fast?60:Math.min(100,Math.round(18+(p.still||0)*3))])
 }
 if(m.ink.length>400)m.ink.splice(0,m.ink.length-400)
}
export function updateVision(s){
 if(!arenaVision(s)||s.vision)return
 const m=memory(s)
 m.sides=[remember(s,false,m.sides[0]),remember(s,true,m.sides[1])]
 expireHandles(s)
 m.t=s.t
 lastView.set(m,signature(s))
 leaveInk(s,m)
}
// A move or a command may arrive between two snapshots on the same tick.
// Reuse the shared visibility calculation until any sight source changes.
const lastView=new WeakMap()
const signature=s=>[s.effect,s.mist,s.doors.length,obstacles.length,rooftops.length,
 ...s.ps.map(q=>[q.id,q.h,q.x,q.y,q.z,q.seal,q.out,q.away,q.focused,q.disguise,q.body?.x,q.body?.y,q.body?.z])].join('|')
export function visionMap(s,p){
 if(!arenaVision(s))return []
 if(s.vision)return s.vision.map
 const m=memory(s)
 if(m.t!==s.t||lastView.get(m)!==signature(s))updateVision(s)
 return m.sides[+p.h].map(q=>q.until===undefined?point(q):{...point(q),life:q.until-s.t})
}
export const inkPoint=d=>({x:d[0]/10,y:d[1]/10,z:d[2]/10})
export function visibleInk(s,p){
 if(s.vision&&s.vision.viewer===p.id)return s.vision.ink
 return (s.vision?.ink||s.visionMemory?.ink||[]).filter(d=>d[3]>s.t*100&&visibleAt(s,p,inkPoint(d)))
}

// Alarm pulses and publicly announced routes are exceptions. A normal cast
// cannot expose the remote end of a line beyond the viewer's sight.
function seenLine(e,lit){
 return (!e.from||lit(e.from))&&(!e.to||lit(e.to))&&(e.from||e.to||lit(e))
}
export function skillView(s,p,shared=false){
 const lit=a=>shared?teamSeeAt(s,p,a):visibleAt(s,p,a)
 const traps=(s.traps||[]).filter(t=>p.h||lit(t)||lit(t.from)||lit(t.to))
 const effects=(s.effects||[]).filter(e=>{
  if(typeof e.h==='boolean'&&e.h!==p.h)return false
  if(e.kind==='门铃'){
   const hears=q=>observer(q)&&distance2(q,e.to)<=30**2
   return p.out?s.ps.some(q=>q.h===p.h&&hears(q)):hears(p)
  }
  return ['移阵','移阵预警','缩地预警','折径','听岚','铃响','照影'].includes(e.kind)||seenLine(e,lit)
 })
 return {...s,traps,effects:effects.map(({owner,...e})=>e)}
}

const handles=new WeakMap()
const handleKey=q=>(q.disguise?'prop/':'actor/')+q.id
function expireHandles(s){
 const peers=handles.get(s)
 if(!peers?.size)return
 const targets=new Map([...bodies(s,true),...bodies(s,false)].map(q=>[handleKey(q),q]))
 for(const [id,{active}] of peers){
  const p=s.ps.find(q=>q.id===id)
  if(!p){peers.delete(id);continue}
  for(const key of active.keys()){
   const q=targets.get(key)
   if(!q||!(p.out?teamSeeAt(s,p,q):visibleAt(s,p,q)))active.delete(key)
  }
 }
}
function anonymousIds(s,p){
 if(!handles.has(s))handles.set(s,new Map())
 const peers=handles.get(s),prior=peers.get(p.id),active=new Map()
 const state={active,serial:prior?.serial||0}
 peers.set(p.id,state)
 return q=>{
  const key=handleKey(q)
  const id=prior?.active.get(key)||'seen/'+(++state.serial)
  active.set(key,id)
  return id
 }
}
function publicActor(q,id,visible,canCatch){
 if(q.disguise)return {...point(q),h:q.h,id,g:0,dir:{x:0,y:0,z:1},disguise:q.disguise}
 const actor={...point(q),id,h:q.h,g:q.g,dir:point(q.dir),seal:!!q.seal,
  frozen:!!q.frozen,immune:!!q.immune,catchEnabled:q.catchEnabled??canCatch?.(q),veil:q.veil||0,
  resist:q.resist||0,shade:!!q.shade,fly:!!q.fly,dashing:!!q.dashing,
  windRush:!!q.windRush,fast:!!q.fast}
 const c=q.cast
 if(c&&(c.kind==='移阵'||seenLine(c,visible))){
  actor.cast={kind:c.kind,left:c.left,duration:c.duration,
   from:c.from&&point(c.from),to:c.to&&point(c.to)}
 }
 if(q.burst)actor.burst={left:q.burst.left,duration:q.burst.duration}
 return actor
}
export function visionPacket(s,p,canCatch){
 const map=visionMap(s,p)
 // Spectators can switch between teammates but have no camera of their own.
 const observers=p.out?s.ps.filter(q=>q.h===p.h&&observer(q)):[p]
 const visible=a=>observers.some(q=>visibleAt(s,q,a))
 const handle=anonymousIds(s,p)
 const contacts=bodies(s,!p.h).filter(visible).map(q=>publicActor(q,handle(q),visible,canCatch))
 const ink=(s.visionMemory?.ink||[]).filter(d=>d[3]>s.t*100&&visible(inkPoint(d)))
 const enemies=mapEnemies(s,p)
 return {viewer:p.id,h:p.h,map,ink,contacts,enemies,warnings:observers.filter(q=>dangerNear(s,q)).map(q=>q.id)}
}
