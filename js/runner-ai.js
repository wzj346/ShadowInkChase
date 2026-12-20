// Decisions live outside of players and snapshots. Only the offline hunter
// mode calls this module. All interactions go through the normal match rules.
import {moveRunner,routeDistance} from './runner-motion.js'

const squads=new WeakMap()
const free=p=>!p.seal&&!p.out&&!p.frozen
const position=p=>({x:p.x,y:p.y,z:p.z})
const runeDelay=s=>s.hard?1.1:1.55
const focusKey=goal=>goal?.uid??goal?.id
function stop(p,b){
 p.fast=p.fly=p.shade=p.windRush=p.dashing=p.lotus=false
 if(b.motion)b.motion.burst=null
}
function perception(s,p,b,hunters,{dist,clearLine}){
 const seen=hunters.find(q=>dist(p,q)<(s.hard?64:48)&&clearLine(p,q))
 if(b.avoid?.until<s.t)b.avoid=null
 if(seen){
  b.threat={...position(seen),until:s.t+(s.hard?2.4:1.5)}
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
 if(d<(s.hard?35:26)&&!b.avoid)b.fleeUntil=s.t+1.1
 // Remember a guarded site so that, after breaking contact, a runner
 // doesn't immediately make a U-turn into the same hunter.
 const goals=s.phase==='撤离'?s.doors:s.jobs
 for(const site of goals)if(dist(site,h)<(b.avoid?17:28))b.blocked.set(focusKey(site),s.t+14)
}

// Keep carriers and a single rescuer committed, then reserve entire groups
// for multi-person work. Never book part of a team that cannot start a job.
function planWork(s,team,brains,{dist}){
 const available=new Set(team.filter(free))
 const goals=new Map()
 function book(p,g){available.delete(p);goals.set(p,g)}
 for(const p of available){
  const cargo=s.jobs.find(j=>j.owner===p.id)
  if(cargo)book(p,cargo)
 }
 for(const q of team){
  if(q.out||!q.seal)continue
  const left=Math.min(q.seal,((q.hits===1?12:20)-q.runes)*runeDelay(s))
  let best=Infinity,helper
  for(const p of available){
   const b=brains.get(p)
   if(b.threat&&dist(b.threat,q)<28)continue
   const seconds=routeDistance(p,q,b.avoid)/16+(q.hits===1?10:15)*(1-q.rescue)
   if(seconds<left-1&&seconds<best){best=seconds;helper=p}
  }
  if(helper)book(helper,q)
 }
 const jobs=s.jobs.filter(j=>!j.owner)
 while(available.size&&jobs.length){
  let choice,crew,best=Infinity
  for(const j of jobs){
   if(j.need>available.size||!j.need)continue
   const group=Array.from(available,p=>{
    const b=brains.get(p)
    const risk=b.blocked.get(j.uid)>s.t?3000:0
    const stay=b.goal===j?Math.min(100,36+64*j.progress):0
    return {p,cost:Math.max(0,routeDistance(p,j,b.avoid)-stay)+risk}
   }).sort((a,b)=>a.cost-b.cost).slice(0,j.need)
   const tail=j.to?routeDistance(j,j.to):0
   const price=(group.at(-1).cost+tail+16*(j.seconds+(j.route?.length||0)*1.5))*j.need/j.points
   if(price<best){choice=j;crew=group;best=price}
  }
  if(!choice)break
  for(const {p} of crew)book(p,choice)
  jobs.splice(jobs.indexOf(choice),1)
 }
 for(const p of team)brains.get(p).goal=goals.get(p)
}

function planExits(s,team,brains,{guided,dist}){
 const taken=new Map()
 for(const p of team){
  if(!free(p)||guided(p))continue
  const b=brains.get(p)
  let goal,best=Infinity
  for(const door of s.doors){
   const guarded=b.blocked.get(door.id)>s.t
   const stay=p.exitDoor===door.id?250:b.goal===door?65:0
   const cost=routeDistance(p,door,b.avoid)+(guarded?3000:0)+(taken.get(door.id)||0)*(s.hard?160:85)-stay
   if(cost<best){goal=door;best=cost}
  }
  // Stay for the end of the channel if the hunter cannot get there in time.
  if(p.exitDoor&&p.exit>2&&(!b.threat||dist(p,b.threat)>6+(3-p.exit)*24))
   goal=s.doors.find(d=>d.id===p.exitDoor)||goal
  b.goal=goal
  if(goal)taken.set(goal.id,(taken.get(goal.id)||0)+1)
 }
}

function escapeTarget(s,p,b,{dist,guided}){
 const h=b.threat
 if(!h||p.immune>1.3)return
 const d=dist(p,h)
 // A stationary guard is a blocked route, not a chase. Re-plan around the
 // guard instead of oscillating at the exact edge of the detection radius.
 if(b.avoid&&!guided(p)||d>(s.hard?35:26)&&!(b.fleeUntil>s.t))return
 if(p.exitDoor&&!guided(p)&&b.goal?.id===p.exitDoor&&d>6+(3-p.exit)*24)return
 if(b.goal?.uid&&b.goal.people?.includes(p.id)&&d>8+24*(1-b.goal.progress)*b.goal.seconds)return
 const dx=p.x-h.x,dz=p.z-h.z,n=Math.hypot(dx,dz)
 const x=n?dx/n:1,z=n?dz/n:0
 // Mix a lateral cut with running away. Stick to one side long enough
 // to round an obstacle rather than changing direction on every tick.
 const side=(Math.floor(s.t/(s.hard?1.45:2.4))+b.index)%2?1:-1
 const bend=d<12?(s.hard?.82:.52):.24
 return {x:p.x+22*(x-side*bend*z),y:p.y,z:p.z+22*(z+side*bend*x)}
}

function drive(s,p,b,dt,rules){
 const {act,interactionTarget,dist,guided}=rules
 const done=guided(p),goal=b.goal
 const evade=escapeTarget(s,p,b,rules)
 if(p.use&&(evade||!goal||p.useTarget!==focusKey(goal)||interactionTarget(s,p)!==goal))act(s,p,'use',false)
 if(evade){
  moveRunner(p,b,evade,dt,{hard:s.hard,evade:true})
  return
 }
 if(!goal||done){stop(p,b);return}
 const door=s.phase==='撤离'
 const near=door?Math.hypot(goal.x-p.x,goal.z-p.z)<s.radius-.3&&Math.abs(p.y-goal.y)<2:
  dist(p,goal)<(goal.seal?3.8:4.7)
 if(!near||p.fly&&Math.abs(p.y-goal.y)>.45){
  moveRunner(p,b,goal,dt,{hard:s.hard})
  return
 }
 stop(p,b)
 if(door)return
 if(goal.uid&&p.tracked!==goal.uid)act(s,p,'track',goal.uid)
 const actual=interactionTarget(s,p)
 if(actual!==goal&&!actual?.seal)return
 const range=dist(p,actual)
 if(range>.001)p.dir={x:(actual.x-p.x)/range,y:(actual.y-p.y)/range,z:(actual.z-p.z)/range}
 if(actual.code){
  if(b.glyph!==actual.uid){b.glyph=actual.uid;b.nextKey=s.t+(s.hard?.36:.58)}
  if(s.t>=b.nextKey){
   const key=actual.code[Math.round(actual.progress*actual.code.length)]
   if(key)act(s,p,'glyph',Number(key))
   b.nextKey=s.t+(s.hard?.36:.58)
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
   b={index,warp:p.warp,blocked:new Map(),answer:0}
   brains.set(p,b);state.plan=state.sense=0
  }
  if(!free(p)){
   stop(p,b)
   if(p.seal&&!p.out){
    b.answer+=dt
    if(b.answer>=runeDelay(s)){
     b.answer-=runeDelay(s)
     rules.act(s,p,'rune',p.rune)
    }
   }
  }
 }
 const roster=team.map(p=>free(p)?p.warp:'-').join('/')+'|'+s.jobs.map(j=>j.uid+'-'+j.id+'-'+j.owner+'-'+j.need).join('/')
 if(state.roster!==roster){state.roster=roster;state.plan=state.sense=0}
 if(s.t>=state.sense){
  const hunters=s.ps.filter(p=>p.h&&!p.out)
  for(const p of team)if(free(p))perception(s,p,brains.get(p),hunters,rules)
  state.sense=s.t+(s.hard?.15:.32)
 }
 if(s.t>=state.plan){
  if(s.phase==='常规')planWork(s,team,brains,rules)
  else planExits(s,team,brains,rules)
  state.plan=s.t+(s.hard?.65:1)
 }
 for(const p of team)if(free(p)&&brains.get(p).warp===p.warp)drive(s,p,brains.get(p),dt,rules)
}
