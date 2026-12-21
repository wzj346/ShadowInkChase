// Local runner pilots. Keep plans off the replicated actor, especially aim/jump.
import {bodyBlocked,clamp,crossings,decks,ground,nearest,nodes,obstacles,nearbyObstacles,pushOut,v,sweepMove} from './terrain.js'
import {intersectsBody,intersectsObstacle,separate} from './collision.js'
import {townTurn,townBlockers,windows} from './town.js'
import {galleryWaypoints} from './town-gallery.js'
import {landY,limitX,limitZ,sea} from './frontier.js'
import {speedFor,isNight} from './speed.js'
import {blinkPoint,recover} from './space.js'
import {gateWaypoint,resolveGateMove} from './exit-wall.js'

const dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)
const vec=p=>v(p.x,p.y,p.z)
const flight=p=>p.g===1
const span=s=>s?.from&&s?.to
const town=decks.find(d=>d.id==='town')
// At the foot of a stair ground() can already see the first tread. Ground
// routes must keep using the full island until the pilot explicitly ascends.
function surface(p){
 const s=ground(p)?.s
 return s?.gallery&&Math.abs(p.y-town.p.y)<1e-6?town:s
}

// Cache only the static reverse shortest-path tree for each destination.
// Counting bridges favours long detours. Cost in metres includes both ramps.
const trees=new Map()
function routesTo(end,block){
 const key=end.id+'|'+(block?.id||'')
 if(trees.has(key))return trees.get(key)
 const best=new Map([[end,{cost:0}]]),todo=new Set([end])
 while(todo.size){
  let next
  for(const n of todo)if(!next||best.get(n).cost<best.get(next).cost)next=n
  todo.delete(next)
  for(const n of next.links){
   const via=crossings(n,next).map(x=>x.p)
   // Entering a guarded intermediate island is expensive, but never
   // disconnect a route when a single bridge is the only way through.
   let cost=best.get(next).cost+(next===block&&next!==end?900:0),last=n.p
   for(const point of via){cost+=dist(last,point);last=point}
   if(cost>=(best.get(n)?.cost??Infinity))continue
   best.set(n,{cost,via,next})
   todo.add(n)
  }
 }
 if(trees.size>=128)trees.delete(trees.keys().next().value)
 trees.set(key,best)
 return best
}
function ends(p,s){
 if(!span(s))return [{n:nearest(vec(p))}]
 // A rescue can start or end on a bridge. Check both ends, even on a
 // replanned route, so runners do not U-turn at the bridge midpoint.
 return [{n:s.from,lip:s.a},{n:s.to,lip:s.b}]
}
const leg=(p,{lip,n})=>lip?dist(p,lip)+dist(lip,n.p):dist(p,n.p)
function plan(p,goal,points,avoid,arena){
 const direct=dist(p,goal)
 if(!arena&&flight(p))return direct
 const here=surface(p),there=surface(goal)
 if(arena&&here?.id==='town'&&there?.id==='town'&&(here.gallery||there.gallery)){
  // Re-evaluate the next landing locally as a chase turns. No detour to
  // the island centre just because the destination is on another storey.
  const via=galleryWaypoints(p,goal)
  if(!via)return direct
  return via.reduce((cost,q,i)=>cost+dist(i?via[i-1]:p,q),0)
 }
 if(here&&here===there&&!here.wild)return direct
 let best=Infinity,a,b,tree
 const near=avoid&&nearest(vec(avoid))
 const block=near&&dist(near.p,avoid)<=30?near:null
 const starts=ends(p,here)
 for(const end of ends(goal,there)){
  const routes=routesTo(end.n,block)
  for(const start of starts){
   const path=routes.get(start.n)
   if(!path)continue
   const cost=leg(p,start)+path.cost+leg(goal,end)
   if(cost<best){a=start;b=end;tree=routes;best=cost}
  }
 }
 if(!a)return direct
 if(points){
  if(a.lip)points.push(a.lip)
  points.push(a.n.p)
  for(let n=a.n;n!==b.n;){
   const edge=tree.get(n)
   points.push(...edge.via)
   n=edge.next
  }
  if(b.lip)points.push(b.lip)
 }
 return best
}

export function routeDistance(p,goal,avoid,arena=false){return plan(p,goal,null,avoid,arena)}

// A shortest route normally crosses the centre of each island. If a known
// stationary hunter guards it, connect the lips directly and go around their
// reach. The alternate arc is useful beside a cliff. Never leave the deck.
function detour(path,p,goal,guard){
 const deck=ground(guard)?.s
 if(!deck?.r||deck.r<12||Math.abs(guard.y-deck.p.y)>7)return path
 const inside=q=>Math.abs(q.y-deck.p.y)<.25&&dist(q,deck.p)<=deck.r+.01
 const points=[]
 let a=p
 for(const b of [...path,goal]){
  if(b===deck.p&&b!==goal)continue
  if(inside(a)&&inside(b)&&dist(a,b)>.1){
   const u=vec(b).sub(a),v0=vec(guard).sub(a)
   const t=clamp(u.dot(v0)/u.lengthSq(),0,1)
   if(v0.addScaledVector(u,-t).length()<8){
    const start=Math.atan2(a.z-guard.z,a.x-guard.x)
    const angle=Math.atan2(b.z-guard.z,b.x-guard.x)-start
    const short=Math.atan2(Math.sin(angle),Math.cos(angle))
    for(const turn of [short,short-(Math.sign(short)||1)*2*Math.PI]){
     const steps=Math.max(1,Math.ceil(Math.abs(turn)/(Math.PI/4))),arc=[]
     for(let i=0;i<=steps;i++){
      const theta=start+turn*i/steps
      arc.push(v(guard.x+9.5*Math.cos(theta),deck.p.y,guard.z+9.5*Math.sin(theta)))
     }
     if(arc.every(inside)){
      // Some points along the guard's arc may be inside a wall or tree.
      points.push(...arc.filter(q=>!bodyBlocked(q,q)))
      break
     }
    }
   }
  }
  if(b!==goal)points.push(b)
  a=b
 }
 return points
}

function waypoint(p,m,goal){
 // Delivery and multi-step jobs move in place, sometimes keeping their ID.
 // A moving dot on the same island must not keep sending the hunter
 // back to the centre while they are already walking to a bridge.
 const pursuit=p.h&&m.arena
 const surface=pursuit&&ground(goal)?.s
 const sameLeg=surface&&!surface.wild&&m.path?.length&&m.goal&&surface===ground(m.goal)?.s
 if(!sameLeg&&(!m.goal||dist(m.goal,goal)>.25)){
  m.goal=vec(goal)
  m.path=[]
  plan(p,goal,m.path,m.guard,m.arena)
  // A new route may share an exit with the old one. On a flat deck
  // go to that lip directly instead of retracing the path to its centre.
  if(pursuit){
   const deck=ground(p)?.s
   if(deck?.r&&m.path[0]===deck.p&&m.path[1]?.y===deck.p.y&&
      dist(m.path[1],deck.p)<=deck.r+.1&&dist(p,m.path[1])<dist(deck.p,m.path[1]))m.path.shift()
  }
  if(m.guard)m.path=detour(m.path,p,goal,m.guard)
 }
 while(m.path.length&&dist(p,m.path[0])<.01)m.path.shift()
 return m.path[0]||goal
}

// Flee along a bridge, never blindly away from a pursuer into open air.
// On a platform choose an outgoing road in the requested direction.
function escape(p,goal){
 const floor=surface(p)
 if(floor?.gallery)return vec(goal).setY(town.p.y)
 const u=vec(goal).sub(p).setY(0).normalize()
 if(span(floor)){
  const dot=u.x*floor.ux+u.z*floor.uz
  const edge=dot>=0?floor.b:floor.a
  if(dist(p,edge)<.5)return dot>=0?floor.to.p:floor.from.p
  return edge
 }
 if(floor?.r){
  const toward=vec(goal).setY(floor.p.y)
  if(toward.distanceTo(floor.p)<floor.r-.6)return toward
  let best=-Infinity,point
  for(const n of floor.links){
   const [lip,far]=crossings(nodes[floor.id],n)
   const aim=far&&dist(p,lip.p)<.24?far.p:lip.p
   const dot=vec(aim).sub(p).setY(0).normalize().dot(u)
   if(dot>best){point=aim;best=dot}
  }
  if(point&&best>.35)return point
  // Stay just inside the rim and slide sideways instead of stepping off.
  const radial=vec(p).sub(floor.p).setY(0)
  if(radial.length()>floor.r-1){
   const tangent=v(-radial.z,0,radial.x).normalize()
   u.copy(tangent.multiplyScalar(tangent.dot(u)<0?-1:1))
  }
  return radial.addScaledVector(u,6).clampLength(0,floor.r-.4).add(floor.p)
 }
 return goal
}

function airTarget(p,m,goal,evade){
 if(evade){
  m.escapeY??=Math.min(420,(ground(p)?.y??sea)+5)
  return vec(goal).setY(Math.max(p.y,m.escapeY))
 }
 m.escapeY=null
 // Rise above the intervening slopes, clear the roofs and descend. Check
 // obstacles registered by buildGarden as well as the static height field.
 if(!m.goal||dist(m.goal,goal)>.25){
  m.goal=vec(goal);m.path=[]
  const dx=goal.x-p.x,dz=goal.z-p.z,d=Math.hypot(dx,dz)
  if(d>8){
   let y=Math.max(p.y,goal.y+7)
   for(let i=0;i<d;i+=6)y=Math.max(y,landY(p.x+dx*i/d,p.z+dz*i/d)+7)
   for(const o of obstacles){
    const t=clamp(((o.x-p.x)*dx+(o.z-p.z)*dz)/(d*d),0,1)
    if(Math.hypot(o.x-p.x-dx*t,o.z-p.z-dz*t)<o.r+1)y=Math.max(y,o.top+2)
   }
   m.path.push(v(p.x,y,p.z),v(goal.x,y,goal.z))
  }
 }
 return waypoint(p,m,goal)
}

function ability(p,m,target,u,dt,hard,evade){
 m.cool=Math.max(0,m.cool-dt)
 if(p.g===4)recover(m,dt)
 if(m.burst)return
 if(m.cool>0||p.y<sea||!evade&&!hard)return
 const d=dist(p,target)
 if(p.g===4&&!m.chain&&d>12){
  const to=blinkPoint({p:vec(p),sign:1,floor:true,chain:m.chain},u)
  const g=to&&ground(to)
  if(!g||Math.abs(g.y-to.y)>.18)return
  p.x=to.x;p.y=to.y;p.z=to.z
  p.sample=null;p.lock=Math.max(p.lock||0,.5)
  p.blinkSerial=(p.blinkSerial||0)+1
  m.chain=1;m.chainTime=.65;m.cool=hard?1.8:3
 }
 if(p.g!==0&&p.g!==1)return
 // Only the first uncharged metal tier. Wind keeps its full 3 s cooldown.
 const wind=flight(p),speed=wind?36:26,left=wind?.4:.5
 if(d<left*speed+5)return
 m.burst={direction:u.clone(),speed,left}
 m.cool=wind?3:hard?1:1.8
}

// Substeps follow the height field. Sweep the full body on each substep,
// including committed dashes and any sideways slide along a corner.
function stride(p,u,step,state){
 if(step<=0)return
 const n=Math.ceil(step/.18)
 const q=vec(p),next=v(),delta=step/n
 let sliding=false
 const dynamic=state?.arena&&(state.doors?.length||state.boards?.length)
 if(dynamic)q.copy(resolveGateMove(state,q,q))
 strideLoop:for(let i=0;i<n;i++){
  let side=1
  for(let attempt=0;attempt<3;attempt++){
   next.copy(q)
   if(attempt)next.addScaledVector(v(-u.z,0,u.x),(attempt===1?side:-side)*delta)
   else next.addScaledVector(u,delta)
   next.x=clamp(next.x,2-limitX,limitX-2)
   next.z=clamp(next.z,2-limitZ,limitZ-2)
   next.y=clamp(next.y,landY(next.x,next.z),420)
   if(next.distanceTo(q)>delta+1e-6){
    // A rising terrain triangle can consume the stride before its end.
    // Spend this substep climbing rather than sidestepping forever.
    next.copy(q)
    next.y=Math.min(420,q.y+delta)
   }
   if(dynamic)next.copy(resolveGateMove(state,q,next))
   const {x,z}=next
   sweepMove(q,next)
   if(x!==next.x||z!==next.z){
    sliding=true
    if(!attempt)side=Math.sign((next.z-z)*u.x-(next.x-x)*u.z)||1
    if(dynamic&&resolveGateMove(state,q,next,true)!==next)continue
   }
   const moved=next.distanceTo(q)
   if(moved>delta+1e-6||moved<delta*.15)continue
   // Interpolation between network samples must not cut the inside
   // of a curve, even if each individual slide cleared the obstacle.
   if(i&&sliding&&bodyBlocked(p,next))break strideLoop
   q.copy(next)
   break
  }
 }
 p.x=q.x;p.y=q.y;p.z=q.z
}

// Use a window only if it lies on this route. Approach from the current
// side, then let the same timed interaction as a human take over. A failed
// interaction (e.g. a blocked landing) falls back to the ordinary path.
function crossing(p,target,m,state,screens){
 if(p.veil||p.body||p.use||p.exitDoor||p.disguise)return
 const use=w=>{
  const dz=p.z-w.z,other=target.z-w.z
  if(dz*other>=0||Math.abs(dz)>13||Math.abs(p.x-w.x)>6)return
  const x=p.x+(target.x-p.x)*dz/(dz-other)
  if(Math.abs(x-w.x)>(w.hx??3.5))return
  const entry=v(w.x,w.y,w.z+Math.sign(dz)*1.4)
  if(m.guard&&dist(entry,m.guard)<11.1||bodyBlocked(p,entry))return
  if(townTurn(state,p,target))return p
  if(dist(p,entry)>.1)return entry
 }
 if(p.h)for(const w of screens){
  const approach=use(w)
  if(approach)return approach
 }
 if(!p.windowCd)for(const w of windows){
  const approach=use(w)
  if(approach)return approach
 }
}

// The island graph gets us from bridge to bridge. Only search on a blocked
// local leg. A metre grid fits the shop doorways after allowing for the body.
// Keep the next visible bend, so a moving opponent doesn't make us zigzag.
const searchRadius=22,refreshDistance=5
function localTurn(p,target,m,state){
 const screens=townBlockers(state)
 if(Math.abs(p.x-town.p.x)<town.r&&Math.abs(p.z-town.p.z)<town.r){
  const route=galleryWaypoints(p,target)
  if(route)target=route[0]
  else if(p.ai&&!state.tutorial&&['常规','撤离','练习'].includes(state.phase)&&
          Math.abs(p.y-town.p.y)<.16&&Math.abs(target.y-town.p.y)<.16){
   target=crossing(p,target,m,state,screens)||target
  }
 }
 if(!m.origin||m.count!==obstacles.length||dist(p,m.origin)>refreshDistance){
  m.origin=vec(p);m.count=obstacles.length
  m.solids=nearbyObstacles(p.x,p.z,searchRadius+refreshDistance+1)
 }
 const guard=m.guard&&dist(m.guard,p)>8&&dist(m.guard,target)>8?
  {...m.guard,r:8,base:m.guard.y-1,top:m.guard.y+1}:null
 const obstructed=(a,b)=>m.solids.some(o=>intersectsBody(a,b,o))||
  screens.some(o=>intersectsBody(a,b,o))||guard&&intersectsObstacle(a,b,guard)
 if(!obstructed(p,target)){m.turn=null;return target}
 const floor=surface(p)
 // Stay on this deck. The inter-island planner owns lips and ramps.
 if(!floor?.r||Math.abs(p.y-floor.p.y)>.25||dist(target,floor.p)>floor.r+.25)return target
 // Prediction and evasion can aim inside a wall. Route to its surface
 // without writing the adjusted position back to the actual objective.
 if(bodyBlocked(target,target)||screens.some(o=>intersectsBody(target,target,o))){
  target=vec(target)
  for(const o of screens)separate(target,o,1)
  pushOut(target)
  if(dist(target,floor.p)>floor.r)return p
  if(!obstructed(p,target)){m.turn=null;return target}
 }
 const blocked=(a,b)=>obstructed(a,b)||state?.doors?.length&&resolveGateMove(state,a,b,true)!==b
 if(m.turn&&dist(p,m.turn)>.01&&dist(m.turnGoal,target)<3&&!blocked(p,m.turn))return m.turn
 m.turn=null
 const first={point:p,dx:0,dz:0,cost:0,score:dist(p,target)}
 const frontier=[first],costs=new Map([[0,0]])
 let best=first
 const limit=guard?640:320
 for(let step=0;step<limit&&frontier.length;step++){
  let index=0
  for(let j=1;j<frontier.length;j++)if(frontier[j].score<frontier[index].score)index=j
  const current=frontier.splice(index,1)[0],a=current.point
  if(!blocked(a,target)){best=current;break}
  if(dist(a,target)<dist(best.point,target))best=current
  for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){
   const dx=current.dx+x,dz=current.dz+z
   if(dx*dx+dz*dz>searchRadius**2)continue
   const key=dx*64+dz,known=costs.get(key)??Infinity
   if(current.cost>=known)continue
   const b=v(p.x+dx,floor.p.y,p.z+dz)
   // A metre grid can miss the walkable strip between a shore rock and
   // the cliff. Project its outer row onto the rim and sweep each chord.
   const radius=dist(b,floor.p)
   if(radius>floor.r+1)continue
   if(radius>floor.r-.08)b.sub(floor.p).setLength(floor.r-.08).add(floor.p)
   const cost=current.cost+dist(a,b)
   if(cost>=known-1e-6||blocked(a,b))continue
   costs.set(key,cost)
   frontier.push({point:b,dx,dz,cost,score:cost+dist(b,target),prev:current})
  }
 }
 if(best===first)return target
 while(best.prev!==first&&blocked(p,best.point))best=best.prev
 m.turnGoal=vec(target)
 return m.turn=best.point
}

export function moveRunner(p,brain,goal,dt,{evade=false,hard=false,state,direct=false,flight:takeoff=false}={}){
 if(p.townAction)return
 if(!brain.motion||brain.motion.warp!==p.warp||brain.motion.g!==p.g){
  brain.motion={warp:p.warp,g:p.g,cool:0,chain:0}
 }
 const m=brain.motion
 m.arena=!!state?.arena
 const flying=!m.arena&&flight(p)
 const guard=brain.guard||brain.avoid
 if(!flying&&(m.guard?(!guard||dist(m.guard,guard)>1):guard)){
  m.guard=guard&&vec(guard)
  m.goal=null
 }
 if(evade||direct||!p.fast)m.goal=null
 if(!p.fast)m.burst=null
 // Do not compute a new path halfway through a committed dash. Replanning
 // from the old position could cut diagonally off the next bridge.
 const walls=state?.arena&&state.doors?.length
 let target=m.burst||direct?goal:flying?airTarget(p,m,goal,evade):evade?escape(p,goal):waypoint(p,m,goal)
 if(walls&&!m.burst)for(const door of state.doors)target=gateWaypoint(door,p,target)
 if(m.arena)target=localTurn(p,target,m,state)
 if(p.townAction)return
 const u=vec(target).sub(p).normalize()
 p.fly=flying||takeoff
 p.shade=p.g===3&&(!m.arena||p.h&&p.ai&&!p.veil&&p.y>=sea&&dist(p,goal)>8)
 p.fast=true
 // Competitive abilities are scheduled by the authoritative match.
 if(!m.arena)ability(p,m,target,u,dt,hard,evade)
 const burst=m.burst
 p.dashing=!!burst&&p.g===0
 p.windRush=!!burst&&p.fly
 const mode={p,inkState:p,pursuing:p.pursuing,d:{gift:p.g===2?'御水':p.g===3?'遁影':''},swim:p.y<sea-.1,night:isNight(state?.clock),flowing:!m.arena&&p.g===2,fly:p.fly,shading:p.shade}
 const speed=speedFor(mode,true,sea)
 if(burst){
  u.copy(burst.direction)
  const t=Math.min(dt,burst.left)
  stride(p,u,burst.speed*t,state)
  burst.left-=t
  if(burst.left<1e-8)m.burst=null
 }else{
  const travel=Math.min(dist(p,target),dt*speed,p.fly&&u.y>.75?18*dt/u.y:Infinity)
  stride(p,u,travel,state)
 }
 p.dir={x:u.x,y:u.y,z:u.z}
 if(m.arena)m.next=target
}
