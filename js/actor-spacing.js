import {BODY_RADIUS} from './collision.js'
import {bodyBlocked,ground,v} from './terrain.js'
import {resolveGateMove} from './exit-wall.js'

// These offsets belong only to the meshes on this client. Never move a
// network position, AI target, body, seal, interaction point or capture ring.
const gap=2*BODY_RADIUS+.07
const offsets=new WeakMap()
const dist2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2

export function clearDisplayPath(s,from,to){
 return !bodyBlocked(from,to)&&resolveGateMove(s,from,to,true)===to
}

function safe(s,from,to){
 const floor=ground(from,1,.15)
 if(floor&&Math.abs(floor.y-from.y)<.15){
  const next=ground(to,1,.2)
  if(!next||Math.abs(next.y-floor.y)>.18)return false
  to.y+=next.y-floor.y
 }
 return clearDisplayPath(s,from,to)
}

// Slide around the nearest actor. Prefer the side already taken when a
// player runs straight through another player. Try the other side if the
// first would put the artwork through a wall or off the edge of a bridge.
function place(s,key,from,people,dt,crowd,lead){
 const last=offsets.get(key)
 let nearest,d2=gap*gap
 for(const q of people){
  const d=dist2(from,q)
  if(d<d2){nearest=q;d2=d}
 }
 // Let a bystander sidestep a little at a time as the player approaches.
 // Use the actual local velocity, never a hidden remote actor's direction.
 let preview
 if(lead){
  const x=from.x-people[0].x,z=from.z-people[0].z
  const along=x*lead.x+z*lead.z,side=z*lead.x-x*lead.z
  if(along>0&&along<lead.len&&Math.abs(side)<gap&&Math.abs(from.y-people[0].y)<gap){
   const weight=Math.min(1,(lead.len-along)/(lead.len-gap))
   const left=(last?side+last.z*lead.x-last.x*lead.z:side)<0
   const move=((left?-gap:gap)-side)*weight
   preview=v(from.x-lead.z*move,from.y,from.z+lead.x*move)
  }
 }
 if(!nearest&&!last&&!preview)return from
 const decay=Math.exp(-dt*16)
 const dx=(last?.x||0)*decay,dz=(last?.z||0)*decay
 const free=q=>(!crowd||!last||Math.hypot(q.x-from.x-last.x,q.z-from.z-last.z)<.05+dt*20)&&
  people.every(p=>dist2(p,q)>=gap*gap-1e-7)&&
  (!crowd||crowd.every(p=>!p||p===from||dist2(p,q)>=(2*BODY_RADIUS)**2))
 if(preview&&dist2(preview,from)<=1.4**2&&safe(s,from,preview)&&free(preview)){
  offsets.set(key,{x:preview.x-from.x,z:preview.z-from.z})
  return preview
 }
 if(last&&Math.abs(dx)+Math.abs(dz)>.005){
  const q=v(from.x+dx,from.y,from.z+dz)
  if(safe(s,from,q)&&free(q)){
   offsets.set(key,{x:dx,z:dz})
   return q
  }
 }
 offsets.delete(key)
 if(!nearest)return from
 const x=from.x-nearest.x,z=from.z-nearest.z
 // A tangent avoids snapping from in front of the player to behind them
 // at the instant the two foot positions coincide.
 const turn=Math.acos(Math.min(1,Math.hypot(x,z)/gap))
 const angle=x||z?Math.atan2(z,x)+(x*dz<z*dx?-turn:turn):Math.atan2(dz,dx)
 const limit=crowd?1.4:gap+.04
 for(let i=0;i<16;i++){
  const a=angle+Math.ceil(i/2)*(i%2?1:-1)*Math.PI/8
  const q=v(nearest.x+gap*Math.cos(a),from.y,nearest.z+gap*Math.sin(a))
  if(dist2(q,from)>limit*limit||!safe(s,from,q)||!free(q))continue
  offsets.set(key,{x:q.x-from.x,z:q.z-from.z})
  return q
 }
 // Never hide a visible opponent or move a model across solid scenery.
 // A resident can briefly get out of the way in a congested doorway.
 return crowd?null:from
}

// Keep the interpolation anchor separate: feeding the visual sidestep
// into next frame's lerp would cause drift, false motion and stuck poses.
export function spaceActors(b,s,p,travellers,dt){
 const viewer=b.actor?.p||p
 const people=[viewer]
 for(const o of travellers){
  const anchor=o.userData.anchor
  o.position.copy(place(s,anchor,anchor,people,dt))
  people.push(o.position)
 }
 // Residents start moving to the side before a sprint reaches them.
 // A lead sample is only for ambient actors, never for another player.
 const a=b.actor,speed=a?.vel?Math.hypot(a.vel.x,a.vel.z):0
 const lead=speed>2?{x:a.vel.x/speed,z:a.vel.z/speed,len:Math.min(4,1+speed*.16)}:null
 const residents=b.flock.blobs.filter(q=>q!==a&&q.root?.visible&&!q.pet&&q.sign===1&&!q.host&&!q.cling)
 const crowd=residents.map(q=>q.p)
 for(const [i,actor] of residents.entries()){
  const pos=crowd[i]=place(s,actor,actor.p,people,dt,crowd,lead)
  if(!pos||resolveGateMove(s,pos,pos,true)!==pos){
   crowd[i]=null
   actor.root.visible=actor.shadow.visible=false
   continue
  }
  if(pos!==actor.p){
   const dx=pos.x-actor.p.x,dz=pos.z-actor.p.z
   const dy=pos.y-actor.p.y
   actor.body.position.x=actor.magic.position.x=dx
   actor.body.position.z=actor.magic.position.z=dz
   actor.body.position.y+=dy;actor.magic.position.y+=dy
   actor.shadow.position.x=pos.x;actor.shadow.position.z=pos.z
   actor.shadow.position.y+=dy
  }
 }
}
