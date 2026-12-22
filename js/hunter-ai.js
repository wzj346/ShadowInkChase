import {nodes,ground,crossings,v,docks} from './terrain.js'
import {mapEnemies,sees,blockedFloor} from './vision.js'
import {WIDE} from './radar.js'
import {charmDetour} from './charms.js'
// Patrol uses public interaction points only. Never consult an opponent's
// position, task choice, progress or cargo while deciding which site to visit.
import {routeDistance,moveRunner} from './runner-motion.js'
import {visibleJobs} from './balance-intel.js'
import {sea,landY} from './frontier.js'
import {speedFor} from './speed.js'

// Only AI seats are filled here. Human draft conflicts are resolved separately.
export function assignHunters(s,rng){
 const bots=s.ps.filter(p=>p.h&&p.ai)
 const runners=s.ps.filter(p=>!p.h)
 const air=runners.filter(p=>p.g===0||p.g===1).length
 const water=runners.some(p=>p.g===2)
 const crew=s.ps.filter(p=>p.h&&!p.ai).map(p=>p.g)
 const wantWind=air&&air*2>=runners.length?2:1
 const support=water||rng()<.5?[2,3]:[3,2]
 const team=[]
 // Leave a support seat when there are three hunters. Multiple wind
 // hunters can cover a high-jumping runner without changing human picks.
 for(let i=crew.filter(g=>g===1).length;i<wantWind;i++)team.push(1)
 if(!air&&water&&!crew.includes(2))team.unshift(2)
 for(const g of [...support,0,4])if(!team.includes(g)&&!crew.includes(g))team.push(g)
 for(const g of [1,...support])if(team.length<bots.length)team.push(g)
 for(const p of bots)p.g=team.shift()
}

const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)
// The host snapshot retains the visited sites. Graph vectors and temporary
// references to friendly pings can be rebuilt locally after a host change.
const plans=new WeakMap()
const reach=8

export function patrol(s,p){
 if(p.seek){
  // A visible opponent or a short-lived signal supersedes the patrol route.
  plans.delete(p)
  p.dest=null
  return
 }
 let plan=plans.get(p)
 if(!plan){plan={visitedMarks:new WeakSet()};plans.set(p,plan)}
 p.path=null
 const jobs=visibleJobs(s,p)
 const mark=s.marks.find(m=>m.h&&!plan.visitedMarks.has(m))
 if(mark&&distance(p,mark)<=reach)plan.visitedMarks.add(mark)
 const points=mark&&!plan.visitedMarks.has(mark)?[mark]:jobs
 const dest=p.dest
 const current=points.find(j=>dest&&j.uid===dest.uid&&distance(j,dest)<.25)
 if(current&&distance(p,current)>reach&&s.t<p.until)return
 const others=s.ps.filter(q=>q!==p&&q.h&&!q.away&&!q.out&&(q.ai?q.dest:!q.frozen))
 let best=Infinity,next,length
 const checked={}
 for(const j of jobs)if(dest?.checked?.[j.uid]!=null)checked[j.uid]=dest.checked[j.uid]
 for(const j of points){
  // Passing an empty site is enough. Don't turn back to it just because
  // the next task is far away, and don't get stuck retrying a failed leg.
  if(distance(p,j)<=reach){checked[j.uid]=s.t;continue}
  if(j===current&&j.uid)checked[j.uid]=s.t
  const travel=routeDistance(p,j,null,true)
  // A recent visit adds up to 40 seconds of declining cost, expressed in
  // route metres. A teammate's current reservation is a soft penalty too.
  const recent=Math.max(0,(checked[j.uid]??-Infinity)+40-s.t)
  const busy=others.some(q=>distance(q.ai?q.dest:q,j)<10)
  const cost=travel+recent*24+(busy?800:0)
  if(cost<best){best=cost;next=j;length=travel}
 }
 if(!next){p.dest=null;p.fast=false;return}
 p.dest={x:next.x,y:next.y,z:next.z,uid:next.uid,checked}
 p.until=s.t+8+length/10
}

export function walkPatrol(s,p,dt){
 // Reuse the same bridge-lip pathfinder and collision steps on both teams.
 // Concealment still caps the hunter's travel budget at 6 metres per second.
 if(p.veil)dt*=6/speedFor({p,inkState:p,pursuing:p.pursuing,d:{gift:''},swim:p.y<sea-.1},true,sea)
 moveRunner(p,plans.get(p),p.dest,dt,{state:s})
}

// Sample only public dots. Beyond the widest radar an arrow conveys a
// bearing, so choose a landmark in that direction without using its range.
const navigation=new WeakMap()
const xyz=({x,y,z})=>({x,y,z})
const horizontal=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
function bearingGoal(p,q,prior){
 const length=horizontal(p,q)
 if(length<=WIDE)return xyz(q)
 const x=(q.x-p.x)/length,z=(q.z-p.z)/length
 // Hold the current approach while the arrow still points the same way.
 // Moving the 280 m sampling circle every frame used to reverse the route.
 if(prior?.bearing){
  const d=horizontal(p,prior)
  if(d>65&&((prior.x-p.x)*x+(prior.z-p.z)*z)>.84*d)return prior
 }
 let best=Infinity,goal
 for(const n of Object.values(nodes)){
  if(!n.remote)continue
  const d=Math.hypot(n.p.x-p.x-x*280,n.p.z-p.z-z*280)
  if(d<best){best=d;goal=n.p}
 }
 return {...xyz(goal),bearing:true}
}
const submerged=q=>q.y<sea-.1
const surface=q=>Math.max(sea,landY(q.x,q.z),ground(q)?.y??sea)
const high=q=>q.y>surface(q)+3
function predict(s,p,b,point,cooperate){
 const prev=b.sample,dt=s.t-(prev?.time??s.t)
 b.sample={...xyz(point),time:s.t}
 const gap=distance(p,point)
 if(dt<=0||dt>1.5||!prev||distance(prev,point)>dt*55||gap<7)return point
 const dx=(point.x-prev.x)/dt,dz=(point.z-prev.z)/dt
 const speed=Math.hypot(dx,dz)
 if(speed<1)return point
 const intercept=cooperate&&(s.hard||p.temper==='拦截')
 const swim=p.g===2&&submerged(point),air=high(point)
 // A pursuer closes the gap. A second hunter cuts farther ahead, but
 // abandons the intercept near contact or as soon as the runner turns.
 const lead=Math.min(s.hard?(swim?1.6:intercept?1.4:.85):.5,gap/(intercept?18:30),gap*.85/speed)
 const aim=v(point.x+dx*lead,point.y,point.z+dz*lead)
 if(submerged(point)){
  if(!swim)return point
  // Head for a landing only if the swimmer is approaching that ramp.
  for(const d of docks){
   const len=horizontal(point,d.b)
   if(len>30||len<4||Math.abs(point.y-sea)>7)continue
   if(((d.b.x-point.x)*dx+(d.b.z-point.z)*dz)>.94*speed*len&&len<speed*lead+6)return xyz(d.b)
  }
  return landY(aim.x,aim.z)<=aim.y&&!blockedFloor(point,aim)?xyz(aim):point
 }
 if(air&&p.g===1){
  const rise=(point.y-prev.y)/dt
  aim.y=Math.max(surface(point),point.y+Math.max(-6,Math.min(6,rise*lead)))
  return surface(aim)<=aim.y&&!blockedFloor(point,aim)?xyz(aim):point
 }
 const deck=ground(point)?.s
 if(!deck?.r)return point
 if(intercept&&gap>14){
  let best=.65
  for(const n of deck.links){
   const [lip]=crossings(nodes[deck.id],n)
   const d=horizontal(point,lip.p)
   if(d<5||d>Math.min(50,speed*2.2))continue
   const dot=((lip.p.x-point.x)*dx+(lip.p.z-point.z)*dz)/(speed*d)
   if(dot>best){best=dot;aim.copy(lip.p)}
  }
 }
 return ground(aim)?.s===deck?xyz(aim):point
}

// A clear swim beats a bridge detour. Use the two ends of a landing
// in order and leave obstructed crossings to the normal island graph.
function waterLeg(p,goal){
 const wet=submerged(p),dive=submerged(goal)
 if(distance(p,goal)>140)return
 const here=ground(p)?.s
 if(!wet&&!dive){
  if(here?.dock&&here.deck===ground(goal)?.s&&distance(p,here.a)>.5)return here.a
  return
 }
 const clear=(a,b)=>{
  if(blockedFloor(a,b))return false
  const steps=Math.ceil(horizontal(a,b)/4)
  for(let i=1;i<steps;i++){
   const t=i/steps
   if(landY(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t)>a.y+(b.y-a.y)*t)return false
  }
  return true
 }
 if(wet&&dive)return clear(p,goal)?goal:null
 const dry=wet?goal:p,water=wet?p:goal
 const floor=ground(dry)?.s
 if(floor?.dock){
  if(wet)return floor.b
  return distance(p,floor.b)<.5?goal:floor.b
 }
 let best=Infinity,leg
 for(const ramp of docks){
  if(ramp.deck!==floor)continue
  const cost=distance(dry,ramp.a)+ramp.len+distance(water,ramp.b)
  if(cost>=best||!clear(ramp.b,water))continue
  best=cost
  leg=wet?ramp.b:distance(p,ramp.a)<.5?ramp.b:ramp.a
 }
 return leg
}
// A human has no AI waypoint. Count only a nearby active pursuit as
// coverage, without inferring a destination from private controls.
const engaged=(p,q)=>p.pursuing&&!p.away&&distance(p,q)<16
export function huntTarget(s,p,candidates){
 if(!s.hard||candidates.length<2)return candidates[0]
 const score=q=>{
  const gap=distance(p,q)
  if(gap<9)return gap-1000
  const busy=s.ps.some(m=>m!==p&&m.h&&!m.frozen&&!m.out&&
   (m.ai?m.seek&&distance(m.seek,q)<8:engaged(m,q))&&distance(m,q)<gap)
  const match=p.g===2&&submerged(q)||p.g===1&&high(q)
  return gap+(busy?24:0)-(match?16:0)-8*(q.hits||0)
 }
 return candidates.sort((a,b)=>score(a)-score(b))[0]
}
export function huntPlan(s,p,target,dt){
 let b=navigation.get(p)
 if(!b||b.phase!==s.phase||b.warp!==p.warp){
  b={phase:s.phase,warp:p.warp,next:0}
  navigation.set(p,b)
 }
 const mates=s.ps.filter(q=>q!==p&&q.h&&!q.out&&!q.frozen)
 const covered=point=>mates.some(q=>{
  if(!q.ai)return engaged(q,point)&&distance(q,point)<distance(p,point)
  const goal=q.seek||q.dest
  const gap=distance(q,point)-distance(p,point)
  return goal&&horizontal(goal,point)<35&&(gap<0||gap===0&&q.id<p.id)
 })
 if(target){
  if(!b.direct&&!s.hard)p.think=.65
  b.direct=true;b.next=0;b.radar=b.search=null
  p.seek={...xyz(target),life:s.hard?10:6}
  p.path=p.dest=null
  if(p.g===3&&(distance(p,target)>45||high(target)&&target.y-p.y>6)){
   const loot=charmDetour(s,p,target,b)
   if(loot)return loot
  }
  const aim=predict(s,p,b,target,covered(target))
  p.dir=xyz(v().subVectors(aim,p).normalize())
  return aim
 }
 b.direct=false
 if(p.seek&&(p.seek.life-=dt)<=0)p.seek=null
 if(s.mist?.[0]){b.radar=null;b.sample=null}
 if(s.t>=b.next&&!s.mist?.[0]){
  b.next=s.t+(s.hard?.2:.65)
  // A visible seal can be recognised in the scene. A distant dot
  // carries no seal, immunity, facing or task information.
  const sealed=s.ps.filter(q=>!q.h&&q.seal&&sees(s,p,q))
  const points=mapEnemies(s,p).filter(q=>!sealed.some(r=>distance(q,r)<.1)).map(q=>bearingGoal(p,q,b.radar))
  const cost=q=>horizontal(p,q)+(covered(q)?(s.hard?180:90):0)-
   (!q.bearing&&p.g===2&&submerged(q)?70:0)
  const dot=points.sort((a,c)=>cost(a)-cost(c))[0]
  b.radar=dot&&!dot.bearing?predict(s,p,b,dot,covered(dot)):dot
 }
 // A recent sighting wins over a distant replacement, even if a decoy
 // vanishes or a runner activates mist just after turning a corner.
 if(p.seek&&b.radar&&distance(p.seek,b.radar)>90&&distance(p,p.seek)>2)return p.seek
 if(!b.radar&&p.seek&&!b.search&&distance(p,p.seek)<=3){
  const deck=ground(p.seek)?.s
  if(deck?.r&&deck.links.length){
   const exits=deck.links.map(n=>crossings(nodes[deck.id],n)[0].p)
   const exit=exits.sort((a,c)=>distance(a,p)-distance(c,p))[0]
   b.search=xyz(exit)
  }
 }
 const aim=b.radar||(p.seek&&(b.search||p.seek))
 if(!aim||distance(p,aim)>30){
  const loot=charmDetour(s,p,aim,p.g===3?b:null)
  if(loot)return loot
 }
 if(aim&&distance(p,aim)>2)return aim
 if(b.search)b.search=null
 return null
}

export function followHunt(s,p,goal,dt,direct){
 const brain=navigation.get(p)
 p.path=null
 if(!direct){p.dest=xyz(goal);p.until=s.t}
 if(p.veil)dt*=6/speedFor({p,inkState:p,pursuing:p.pursuing,d:{gift:''},swim:p.y<sea-.1},true,sea)
 const flight=p.g===1&&!submerged(p)&&!submerged(goal)&&direct&&
  (high(goal)||p.fly&&p.y>surface(p)+.3||s.hard&&brain.direct&&distance(p,goal)>10)
 if(p.g===2){
  const leg=waterLeg(p,goal)
  if(leg){goal=leg;direct=true}
 }
 // Ground specialists cover the landing without climbing into thin air.
 if(p.g!==1&&high(goal))goal={...xyz(goal),y:surface(goal)}
 moveRunner(p,brain,goal,dt,{state:s,direct,flight})
}
