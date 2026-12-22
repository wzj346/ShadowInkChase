import {charmDetour} from './charms.js'
import {screens,townOption,useTown} from './town.js'
// The host rebuilds decisions from the current team after a handover.
// All interactions go through the same match rules as human inputs.
import {moveRunner,routeDistance} from './runner-motion.js'
import {helpSeconds,runeOpen} from './rescue.js'
import {FAST_SPEED,PURSUIT_RATE} from './speed.js'
import {PAD_RADIUS,blockedByGate} from './exit-wall.js'
import {arenaVision,knownEnemies,sees} from './vision.js'
import {ground,nodes,crossings} from './terrain.js'
import {visibleJobs,searchBearing,JOB_REACH} from './balance-intel.js'
import {lotusTarget,validProp,nearbyPath,nearbyTrap} from './talents.js'

const squads=new WeakMap()
const free=p=>!p.seal&&!p.out&&!p.frozen
const committed=p=>p.burst||p.cast||p.pull||p.jump||p.cutting||p.townAction
const position=p=>({x:p.x,y:p.y,z:p.z})
const keyDelay=s=>s.hard?.36:.58
const rescueReach=3.8
const focusKey=goal=>goal?.uid??goal?.id
function stop(p,b){
 p.fast=p.fly=p.shade=p.windRush=p.dashing=p.lotus=false
 if(b.motion)b.motion.burst=null
}
function perception(s,p,b,hunters,jobs,{dist,clearLine}){
 const shared=arenaVision(s)
 const seen=shared?knownEnemies(s,p).sort((a,b)=>dist(a,p)-dist(b,p))[0]:
  hunters.find(q=>dist(p,q)<(s.hard?64:48)&&clearLine(p,q))
 b.inSight=!!(shared&&seen&&sees(s,p,seen))
 if(b.avoid?.until<s.t)b.avoid=null
 if(seen){
  // Keep only a stationary last sighting; never a reference to a hidden rival.
  b.threat={...position(seen),until:s.t+(shared?(s.hard?3:2):s.hard?2.4:1.5)}
  if(!b.post||dist(seen,b.post)>3||s.t-b.post.last>3){
   b.post={...position(seen),since:s.t}
   if(b.avoid&&dist(b.avoid,seen)>6)b.avoid=null
  }
  b.post.last=s.t
  if(s.t-b.post.since>=1.3)b.avoid={...position(seen),until:s.t+24}
 }
 if(!b.threat||b.threat.until<s.t){b.threat=null;return}
 const h=b.threat,d=dist(p,h)
 if(p.immune>1.3)return
 if(d<(s.hard?39:26)&&(!b.avoid||d<15)){
  b.fleeUntil=s.t+(s.hard?1.8:1.1)
  if(s.hard&&seen)b.danger={...position(h),until:s.t+6}
 }
 // Remember a guarded site so that, after breaking contact, a runner
 // doesn't immediately make a U-turn into the same hunter.
 const goals=s.phase==='撤离'?s.doors:jobs
 for(const site of goals){
  if(s.arena&&site.pads){
   // A hunter at one seal cannot cover the other through the screen.
   for(const pad of site.pads)if(dist(pad,h)<11)b.blocked.set(pad,s.t+14)
  }else if(dist(site,h)<(b.avoid?17:28))b.blocked.set(focusKey(site),s.t+14)
 }
}

// Scout public landmarks, never the coordinates of unseen jobs. Keep a
// destination along a winding bridge, even when the compass sector changes.
const landmarks=Object.values(nodes).filter(n=>n.remote).map(n=>n.p)
const horizontal=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
function scout(s,p,b,reserved){
 const seen=b.visited??=new Map()
 for(const point of landmarks)if(horizontal(p,point)<JOB_REACH-8)seen.set(point,s.t+45)
 if(b.scout&&(seen.get(b.scout)||0)<=s.t&&!reserved.has(b.scout))return b.scout
 const bearing=searchBearing(s,p)
 let target,best=Infinity
 for(const point of landmarks){
  if(reserved.has(point)||seen.get(point)>s.t)continue
  const dx=point.x-p.x,dz=point.z-p.z,d=Math.hypot(dx,dz)
  const alignment=bearing?(dx*bearing.x+dz*bearing.z)/d:0
  const cost=d+(1-alignment)*4*JOB_REACH
  if(cost<best){best=cost;target=point}
 }
 return b.scout=target
}

// Keep carriers and a single rescuer committed, then reserve entire groups
// for multi-person work. Never book part of a team that cannot start a job.
function planWork(s,team,brains,visible,{dist,interactionTarget}){
 const available=new Set(team.filter(p=>free(p)&&!p.body&&!p.disguise))
 const goals=new Map()
 // Reserve only work a player is actually doing. Tracking a job or
 // standing near it is not a commitment to stay for a group channel.
 const helping=new Map()
 for(const p of s.ps){
  if(p.ai||p.h||p.away||!free(p))continue
  const target=interactionTarget(s,p)
  if(target&&(p.use||target.code&&target.people?.includes(p.id)))
   helping.set(target,(helping.get(target)||0)+1)
 }
 function book(p,g){available.delete(p);goals.set(p,g)}
 for(const p of available){
  const cargo=visible.find(j=>j.owner===p.id)
  if(cargo)book(p,cargo)
 }
 const assists=[]
 for(const q of s.ps){
  if(q.h||q.out||!q.seal||helping.has(q))continue
  // Infinite arrival keeps the progress already earned, with no further help.
  const alone=Math.min(s.left,helpSeconds(s,q,Infinity))
  for(const p of available){
   const b=brains.get(p)
   if(b.threat&&dist(b.threat,q)<28)continue
   const actual=interactionTarget(s,p)
   if(actual?.seal&&actual!==q)continue
   const held=!!p.use&&p.useTarget===q.id
   const arrival=held?0:Math.max(0,routeDistance(p,q,b.avoid,s.arena)-rescueReach)/FAST_SPEED
   const saved=alone-helpSeconds(s,q,arrival)
   if(held||saved>1)assists.push({p,q,held,saved})
  }
 }
 // Keep a safe rescue through its last second. Breaking it costs 30% of
 // the helper's progress. Otherwise prefer the biggest reduction in time.
 const covered=new Set()
 assists.sort((a,b)=>Number(b.held)-Number(a.held)||b.saved-a.saved)
 for(const {p,q} of assists){
  if(!available.has(p)||covered.has(q))continue
  book(p,q);covered.add(q)
 }
 // Going around a cliff may briefly lose a beacon. Finish the leg to its
 // last known island instead of reversing direction at the visibility edge.
 for(const p of available){
  const last=brains.get(p).lastSite
  if(last&&last.until>s.t&&horizontal(p,last.point)>JOB_REACH-8&&!visible.some(j=>j.uid===last.uid))
   book(p,last.point)
 }
 const jobs=visible.filter(j=>!j.owner)
 while(available.size&&jobs.length){
  let choice,crew,best=Infinity
  for(const j of jobs){
   const need=j.need-(helping.get(j)||0)
   if(need>available.size||!(need>0))continue
   const group=Array.from(available,p=>{
    const b=brains.get(p)
    const risk=b.blocked.get(j.uid)>s.t?3000:0
    const stay=b.goal===j?Math.min(100,36+64*j.progress):0
    return {p,cost:Math.max(0,routeDistance(p,j,b.avoid,s.arena)-stay)+risk}
   }).sort((a,b)=>a.cost-b.cost).slice(0,need)
   // Budget a 15-second trip for a delivery without peeking at later stages.
   const work=j.seconds+(j.cargo?15:0)
   // Prioritize a waiting teammate while retaining the guarded-site cost.
   const price=(group.at(-1).cost+FAST_SPEED*work)*need/j.points*(helping.has(j)?.25:1)
   if(price<best){choice=j;crew=group;best=price}
  }
  if(!choice)break
  for(const {p} of crew)book(p,choice)
  jobs.splice(jobs.indexOf(choice),1)
 }
 const reserved=new Set()
 for(const p of team){
  const b=brains.get(p)
  if(s.arena&&available.has(p)){
   b.goal=scout(s,p,b,reserved)
   reserved.add(b.goal)
  }else{
   b.scout=null
   b.goal=goals.get(p)
  }
  if(s.arena&&b.goal!==b.lastSite?.point){
   b.lastSite=b.goal?.uid?{uid:b.goal.uid,point:position(b.goal),until:s.t+18}:null
  }
 }
}

function planExits(s,team,brains,{guided,dist}){
 const taken=new Map()
 for(const p of s.ps){
  if(p.ai||p.h||p.out||!p.exitDoor)continue
  const door=s.doors.find(d=>d.id===p.exitDoor)
  const pad=door?.pads?.[p.exitPad]||door
  if(pad)taken.set(pad,(taken.get(pad)||0)+1)
 }
 for(const p of team){
  if(!free(p)||guided(p)||p.body||p.disguise)continue
  const b=brains.get(p)
  let goal,gate,best=Infinity
  for(const door of s.doors){
   const pads=s.arena&&door.pads
   for(const [i,pad] of (pads||[door]).entries()){
    const guarded=b.blocked.get(pads?pad:door.id)>s.t
    const same=p.exitDoor===door.id&&(!pads||p.exitPad===i)
    const stay=same?250:b.goal===pad?65:0
    const cost=routeDistance(p,pad,b.avoid,s.arena)+(guarded?3000:0)+(taken.get(pad)||0)*(s.hard?160:85)-stay
    if(cost<best){goal=pad;gate=door;best=cost}
   }
  }
  // Stay for the end of the channel if the hunter cannot get there in time.
  if(p.exitDoor&&p.exit>2&&(!b.threat||dist(p,b.threat)>6+(3-p.exit)*24)){
   gate=s.doors.find(d=>d.id===p.exitDoor)||gate
   goal=gate?.pads?.[p.exitPad]||gate
  }
  b.goal=goal;b.gate=gate
  if(goal)taken.set(goal,(taken.get(goal)||0)+1)
 }
}

// Evaluate bridge mouths while there is still room to turn. A pursuer
// can cut across the deck, so compare arrival times, not just headings.
function safeExit(s,p,b,h,dist){
 const deck=ground(p)?.s
 if(!deck?.r||!deck.links.length)return
 if(b.exit?.deck===deck&&b.exit.until>s.t&&dist(h,b.exit.lip)>9)return b.exit
 let best=-Infinity,exit
 for(const n of deck.links){
  const [start,end]=crossings(nodes[deck.id],n)
  if(!end)continue
  const lip=start.p,far=end.p,len=dist(p,lip)
  const margin=dist(h,lip)-len*PURSUIT_RATE
  if(margin<5||dist(h,far)<dist(p,far))continue
  const score=margin+Math.min(3,n.links.length)*3-len*.12
  if(score>best){best=score;exit={deck,lip,far,until:s.t+.7}}
 }
 return b.exit=exit
}
function escapeTarget(s,p,b,{dist,guided}){
 const h=b.threat
 if(!h||p.immune>1.3)return
 const d=dist(p,h)
 // A stationary guard is a blocked route, not a chase. Re-plan around the
 // guard instead of oscillating at the exact edge of the detection radius.
 if(b.avoid&&d>15&&!guided(p)||d>(s.hard?39:26)&&!(b.fleeUntil>s.t))return
 if(p.exitDoor&&!guided(p)&&b.gate?.id===p.exitDoor&&d>6+(3-p.exit)*24)return
 if(b.goal?.uid&&b.goal.people?.includes(p.id)&&d>8+24*(1-b.goal.progress)*b.goal.seconds)return
 if(s.hard&&s.arena){
  const way=safeExit(s,p,b,h,dist)
  if(way)return dist(p,way.lip)<.25?way.far:way.lip
 }
 const dx=p.x-h.x,dz=p.z-h.z,n=Math.hypot(dx,dz)
 const x=n?dx/n:1,z=n?dz/n:0
 // Mix a lateral cut with running away. Stick to one side long enough
 // to round an obstacle rather than changing direction on every tick.
 const side=(Math.floor(s.t/(s.hard?1.45:2.4))+b.index)%2?1:-1
 const bend=d<12?(s.hard?.82:.52):.24
 return {x:p.x+22*(x-side*bend*z),y:p.y,z:p.z+22*(z+side*bend*x)}
}

// Use the same actions and cooldowns as a human. The abandoned body never
// starts a task, opens a door, or reports a hunter's position.
function tactic(s,p,b,dt,jobs,{act,dist,guided}){
 if(p.body){
  if(!b.lure||p.skillTime<3||dist(p,p.body)>41||dist(p,b.lure)<2)act(s,p,'talent')
  else moveRunner(p,b,b.lure,dt,{state:s,hard:s.hard})
  return true
 }
 const gap=b.threat?dist(p,b.threat):Infinity
 // Drop a screen only after crossing it, with an observed pursuer on
 // the far side. Keep helping teammates and use only public observations.
 if(b.inSight&&gap<18&&!p.immune){
  const option=townOption(s,p)
  if(option?.kind==='drop'&&!option.wait){
   const w=screens[option.key]
   if((p.z-w.z)*(b.threat.z-w.z)<0)useTown(s,p,option)
  }
 }
 if(p.disguise){
  if(p.skillTime<5||gap<8)act(s,p,'talent')
  return true
 }
 if(p.use||p.exitDoor||guided(p)||p.skillCd||p.skillTime||b.think>s.t)return
 b.think=s.t+(s.hard?.18:.32)
 if(p.g===1&&gap<15){
  const q=knownEnemies(s,p).find(q=>sees(s,p,q)&&!q.frozen&&!q.resist&&!q.immune&&
   Math.abs(q.y-p.y)<1&&dist(p,q)>8&&dist(p,q)<=14)
  if(!q)return
  const n=dist(p,q)
  p.dir={x:(q.x-p.x)/n,y:0,z:(q.z-p.z)/n}
 }else if(p.g===2&&b.goal?.seal&&gap>24){
  const aid=lotusTarget(s,p)
  if(!aid?.amount||aid.target!==b.goal||dist(p,b.goal)<rescueReach)return
 }else if((p.g===0||p.g===3)&&!b.inSight&&gap>12&&gap<41&&!jobs.some(j=>j.owner===p.id)){
  if(p.g===0&&!validProp(s,p))return
  if(p.g===3)b.lure=position(b.threat)
 }else return
 act(s,p,'talent')
 if(p.cast||p.body){b.think=s.t+3;stop(p,b);return true}
}

// Leave at least three metres for braking before the next corner, bridge
// lip or seal. A clear endpoint on its own is no guarantee of footing.
function accelerate(s,p,b,{act,dist,clearLine,guided}){
 if(!p.fast||p.use||p.exitDoor||guided(p)||p.body||committed(p)||b.accel>s.t)return
 b.accel=s.t+.2
 const next=b.motion?.next
 if(!next||Math.abs(p.dir.y)>.08)return
 const length=dist(p,next)
 function safe(n){
  if(length<n+3||!b.evading&&b.goal&&dist(p,b.goal)<n+3)return false
  const ahead=t=>({x:p.x+p.dir.x*t,y:p.y,z:p.z+p.dir.z*t})
  const end=ahead(n)
  if(blockedByGate(s,p,end)||!clearLine(p,end))return false
  for(let i=0;i<=Math.ceil(n);i+=1){
   const floor=ground(ahead(Math.min(i,n)),1,.35)
   if(!floor||Math.abs(floor.y-p.y)>.35)return false
  }
  return true
 }
 if(!p.skillCd&&!p.skillTime){
  if(p.g===4&&safe(28)&&!nearbyPath(s,p)&&!nearbyTrap(s,p)){
   act(s,p,'talent')
   if(nearbyPath(s,p)?.owner===p.id){act(s,p,'use',true);return}
  }
  if(p.g===2&&b.threat&&dist(p,b.threat)<28&&length>12&&!lotusTarget(s,p))
   act(s,p,'talent')
 }
 if(safe([16.8,24,10.56,25.5,15][p.g])){act(s,p,'dash');b.accel=s.t+1.3}
}

const jobsInProgress=(s,p)=>s.jobs.some(j=>j.owner===p.id||j.people?.includes(p.id))
function drive(s,p,b,dt,rules){
 const {act,interactionTarget,dist,guided}=rules
 const done=guided(p),goal=b.goal
 const evade=escapeTarget(s,p,b,rules)
 b.evading=!!evade
 // Keep the last dangerous crossing out of the return path after losing sight.
 b.guard=b.avoid||(!evade&&b.danger?.until>s.t?b.danger:null)
 if(p.use&&(evade||!goal||p.useTarget!==focusKey(goal)||interactionTarget(s,p)!==goal))act(s,p,'use',false)
 if(evade){
  moveRunner(p,b,evade,dt,{hard:s.hard,evade:true,state:s})
  return
 }
 if(!done&&!goal?.seal&&s.phase==='常规'&&!jobsInProgress(s,p)&&(!b.threat||dist(p,b.threat)>40)){
  const loot=charmDetour(s,p,goal)
  if(loot){moveRunner(p,b,loot,dt,{state:s});return}
 }
 if(!goal||done){stop(p,b);return}
 const door=s.phase==='撤离'
 const near=door?b.gate?.pads?Math.hypot(goal.x-p.x,goal.z-p.z)<PAD_RADIUS-.2&&Math.abs(p.y-goal.y)<.3:
  Math.hypot(goal.x-p.x,goal.z-p.z)<s.radius-.3&&Math.abs(p.y-goal.y)<2:
  dist(p,goal)<(goal.seal?rescueReach:4.7)
 // An ally may be just above our head on the gallery, or across a screen.
 // Keep routing until the interaction is reachable from this side.
 if(!near||p.fly&&Math.abs(p.y-goal.y)>.45||!door&&s.arena&&
    (!rules.clearLine(p,goal)||blockedByGate(s,p,goal))){
  moveRunner(p,b,goal,dt,{hard:s.hard,state:s})
  return
 }
 stop(p,b)
 if(door||p.body||!goal.uid&&!goal.seal)return
 if(goal.uid&&p.tracked!==goal.uid)act(s,p,'track',goal.uid)
 const actual=interactionTarget(s,p)
 // A rescue takes precedence over a nearby job in the interaction picker.
 // Don't join a rescue already assigned to another runner.
 if(actual!==goal)return
 const range=dist(p,actual)
 if(range>.001)p.dir={x:(actual.x-p.x)/range,y:(actual.y-p.y)/range,z:(actual.z-p.z)/range}
 if(actual.code){
  if(b.glyph!==actual.uid){b.glyph=actual.uid;b.nextKey=s.t+keyDelay(s)}
  if(s.t>=b.nextKey){
   const key=actual.code[Math.round(actual.progress*actual.code.length)]
   if(key)act(s,p,'glyph',Number(key))
   b.nextKey=s.t+keyDelay(s)
  }
 }else if(!p.use)act(s,p,'use',true)
}

export function stepRunners(s,dt,rules){
 if(s.phase!=='常规'&&s.phase!=='撤离')return
 let state=squads.get(s)
 if(!state||state.phase!==s.phase){
  const team=s.ps.filter(p=>p.ai&&!p.h)
  state={phase:s.phase,team,brains:new Map(),sense:0,plan:0}
  squads.set(s,state)
 }
 const {team,brains}=state
 for(const [index,p] of team.entries()){
  let b=brains.get(p)
  if(!b||b.warp!==p.warp){
   // A straight dash advances along the current leg. Rebuilding from
   // scratch here would send the runner back to the centre of its island.
   if(b&&s.arena&&!p.seal&&(p.body||p.burst||b.moveSerial!==p.moveSerial||b.pathWarp===p.warp)){
    b.warp=p.warp
    if(b.motion)b.motion.warp=p.warp
   }else b={index,warp:p.warp,blocked:new Map()}
   b.moveSerial=p.moveSerial;brains.set(p,b);state.plan=state.sense=0
  }
  if(!free(p)){
   stop(p,b)
   // The same host-owned beat gates both difficulties, including penalties.
   if(runeOpen(p)&&p.runeSpan-p.runeLeft+dt>=keyDelay(s))
    rules.act(s,p,'rune',{id:p.runeId,key:p.rune})
  }
 }
 const jobs=team.length?visibleJobs(s,team[0]):[]
 const players=s.ps.filter(p=>!p.ai&&!p.h).map(p=>free(p)?p.useTarget??'': '-').join('/')
 const roster=team.map(p=>free(p)?p.warp:'-').join('/')+'|'+players+'|'+jobs.map(j=>j.uid+'-'+j.id+'-'+j.owner+'-'+j.need).join('/')
 if(state.roster!==roster){state.roster=roster;state.plan=state.sense=0}
 if(s.t>=state.sense){
  const hunters=arenaVision(s)?[]:s.ps.filter(p=>p.h&&!p.out)
  for(const p of team)if(free(p))perception(s,p,brains.get(p),hunters,jobs,rules)
  state.sense=s.t+(s.hard?.15:.32)
 }
 if(s.t>=state.plan){
  if(s.phase==='常规')planWork(s,team,brains,jobs,rules)
  else planExits(s,team,brains,rules)
  state.plan=s.t+(s.hard?.65:1)
 }
 for(const p of team){
  const b=brains.get(p)
  if(!free(p)||committed(p)||b.warp!==p.warp)continue
  if(s.arena&&tactic(s,p,b,dt,jobs,rules))continue
  drive(s,p,b,dt,rules)
  if(s.arena){
   accelerate(s,p,b,rules)
   if(b.warp!==p.warp)b.pathWarp=p.warp
  }
 }
}
