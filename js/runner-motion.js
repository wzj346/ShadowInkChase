// Local runner pilots. Keep plans off the replicated actor, especially aim/jump.
import {clamp,crossings,rooftops,townRooms,ground,nearest,nodes,obstacles,v,pushOut} from './terrain.js'
import {landY,limitX,limitZ,sea} from './frontier.js'
import {speedFor,isNight} from './speed.js'
import {blinkPoint,recover} from './space.js'
import {gateWaypoint,resolveGateMove} from './exit-wall.js'

const dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)
const vec=p=>v(p.x,p.y,p.z)
const flight=p=>p.g===1
const span=s=>s?.from&&s?.to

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
 const here=ground(p)?.s,there=ground(goal)?.s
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
     if(arc.every(inside)){points.push(...arc);break}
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
 const floor=ground(p)?.s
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

// Small collision steps prevent tunnelling even on a delayed host frame.
// Nudge along the obstacle tangent when pushOut cancels all forward motion.
function stride(p,u,step,state){
 if(step<=0)return
 const n=Math.ceil(step/.18)
 const q=vec(p),next=v(),delta=step/n
 if(state?.arena&&state.doors?.length)q.copy(resolveGateMove(state,q,q))
 for(let i=0;i<n;i++){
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
   if(state?.arena)next.copy(resolveGateMove(state,q,next))
   const {x,z}=next
   pushOut(next)
   if(x!==next.x||z!==next.z){
    if(!attempt)side=Math.sign((next.z-z)*u.x-(next.x-x)*u.z)||1
    // Two touching house pillars can push through each other in one pass.
    const check=next.clone()
    pushOut(check)
    if(check.distanceTo(next)>1e-6)continue
   }
   const moved=next.distanceTo(q)
   if(moved>delta+1e-6||moved<delta*.15)continue
   q.copy(next)
   break
  }
 }
 p.x=q.x;p.y=q.y;p.z=q.z
}

// The island graph ends at street level. Build a tiny visibility graph
// around the town houses, including both mouths of the open shops.
let streets
function streetTurn(p,target,m){
 const town=nodes.town.p
 if(Math.abs(p.y-town.y)>.3||Math.abs(target.y-town.y)>.3||
    dist(p,town)>49||dist(target,town)>49||!rooftops.length)return target
 if(streets?.length!==obstacles.length){
  const points=[],walls=obstacles.filter(o=>o.base<=town.y&&o.top>town.y+.38&&Math.hypot(o.x-town.x,o.z-town.z)<54)
  const free=(a,b)=>{
   const x=b.x-a.x,z=b.z-a.z,d=x*x+z*z||1
   for(const o of walls){
    const t=clamp(((o.x-a.x)*x+(o.z-a.z)*z)/d,0,1)
    if((a.x+t*x-o.x)**2+(a.z+t*z-o.z)**2<(o.r+.309)**2)return false
   }
   return true
  }
  for(const roof of rooftops){
   if(!roof.gable||Math.hypot(roof.p.x-town.x,roof.p.z-town.z)>48)continue
   const open=townRooms.some(([x,z])=>town.x+x===roof.p.x&&town.z+z===roof.p.z)
   for(const side of [-1,1])for(const dx of open?[-1,0,1]:[-1,1]){
    const point=v(roof.p.x+dx*(roof.w+.5),town.y,roof.p.z+side*(roof.d+.9))
    if(dist(point,town)<47&&free(point,point))points.push(point)
   }
  }
  const links=points.map(a=>points.filter(b=>a!==b&&free(a,b)))
  streets={length:obstacles.length,points,links,free}
 }
 const {free,points,links}=streets
 if(free(p,target)){m.turn=null;return target}
 if(m.turn&&dist(m.turn,p)>.35&&dist(m.turnGoal,target)<3&&free(p,m.turn))return m.turn
 const cost=points.map(a=>free(p,a)?dist(p,a):Infinity),start=points.slice()
 const done=new Set()
 while(true){
  let best=Infinity,i
  for(const [j,a] of points.entries())if(!done.has(j)&&cost[j]+dist(a,target)<best){
   i=j;best=cost[j]+dist(a,target)
  }
  if(i===undefined)return target
  if(free(points[i],target)){
   m.turnGoal=vec(target)
   return m.turn=start[i]
  }
  done.add(i)
  for(const a of links[i]){
   const j=points.indexOf(a),d=cost[i]+dist(points[i],a)
   if(d<cost[j]){cost[j]=d;start[j]=start[i]}
  }
 }
}

export function moveRunner(p,brain,goal,dt,{evade=false,hard=false,state,direct=false,flight:takeoff=false}={}){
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
 if(m.arena&&!evade)target=streetTurn(p,target,m)
 if(walls&&!m.burst)for(const door of state.doors)target=gateWaypoint(door,p,target)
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
