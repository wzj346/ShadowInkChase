import {nodes,ground,crossings,v} from './terrain.js'
import {mapEnemies,sees} from './vision.js'
import {WIDE} from './radar.js'
import {charmDetour} from './charms.js'
// Patrol uses public interaction points only. Never consult an opponent's
// position, task choice, progress or cargo while deciding which site to visit.
import {routeDistance,moveRunner} from './runner-motion.js'
import {visibleJobs} from './balance-intel.js'
import {sea} from './frontier.js'
import {speedFor} from './speed.js'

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
 const others=s.ps.filter(q=>q!==p&&q.h&&q.ai&&q.dest)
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
  const busy=others.some(q=>distance(q.dest,j)<10)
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
function bearingGoal(p,q){
 const length=horizontal(p,q)
 if(length<=WIDE)return xyz(q)
 const x=(q.x-p.x)/length,z=(q.z-p.z)/length
 let best=Infinity,goal
 for(const n of Object.values(nodes)){
  if(!n.remote)continue
  const d=Math.hypot(n.p.x-p.x-x*280,n.p.z-p.z-z*280)
  if(d<best){best=d;goal=n.p}
 }
 return xyz(goal)
}
function predict(s,p,b,point,cooperate){
 const prev=b.sample,dt=s.t-(prev?.time??s.t)
 b.sample={...xyz(point),time:s.t}
 if(dt<=0||dt>1.5||!prev||distance(prev,point)>dt*55||distance(p,point)<7)return point
 const lead=Math.min(s.hard?1.2:.5,distance(p,point)/22)
 const dx=(point.x-prev.x)/dt,dz=(point.z-prev.z)/dt
 const speed=Math.hypot(dx,dz)
 if(speed<1)return point
 // Seek an exit ahead of the runner when a partner already follows them.
 const intercept=cooperate&&(s.hard||p.temper==='拦截')
 const deck=ground(point)?.s
 if(!deck?.r)return point
 const aim=v(point.x+dx*lead,point.y,point.z+dz*lead)
 if(intercept){
  let best=.55
  for(const n of deck.links){
   const [lip]=crossings(nodes[deck.id],n)
   const d=horizontal(point,lip.p)
   if(d<5||d>55)continue
   const dot=((lip.p.x-point.x)*dx+(lip.p.z-point.z)*dz)/(speed*d)
   if(dot>best){best=dot;aim.copy(lip.p)}
  }
 }
 return ground(aim)?.s===deck?xyz(aim):point
}
export function huntPlan(s,p,target,dt){
 let b=navigation.get(p)
 if(!b||b.phase!==s.phase||b.warp!==p.warp){
  b={phase:s.phase,warp:p.warp,next:0}
  navigation.set(p,b)
 }
 const mates=s.ps.filter(q=>q!==p&&q.ai&&q.h&&!q.out&&!q.frozen)
 const covered=point=>mates.some(q=>{
  const goal=q.seek||q.dest
  return goal&&horizontal(goal,point)<35&&distance(q,point)<distance(p,point)
 })
 if(target){
  if(!b.direct&&!s.hard)p.think=.65
  b.direct=true;b.next=0;b.radar=b.search=null
  p.seek={...xyz(target),life:s.hard?10:6}
  p.path=p.dest=null
  const aim=predict(s,p,b,target,covered(target))
  p.dir=xyz(v().subVectors(aim,p).normalize())
  return aim
 }
 b.direct=false
 if(p.seek&&(p.seek.life-=dt)<=0)p.seek=null
 if(s.mist?.[0]){b.radar=null;b.sample=null}
 if(s.t>=b.next&&!s.mist?.[0]){
  b.next=s.t+(s.hard?.32:.65)
  // A visible seal can be recognised in the scene. A distant dot
  // carries no seal, immunity, facing or task information.
  const sealed=s.ps.filter(q=>!q.h&&q.seal&&sees(s,p,q))
  const points=mapEnemies(s,p).filter(q=>!sealed.some(r=>distance(q,r)<.1)).map(q=>bearingGoal(p,q))
  const cost=q=>horizontal(p,q)+(covered(q)?(s.hard?180:90):0)
  const dot=points.sort((a,c)=>cost(a)-cost(c))[0]
  b.radar=dot&&predict(s,p,b,dot,covered(dot))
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
  const loot=charmDetour(s,p,aim)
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
 moveRunner(p,brain,goal,dt,{state:s,direct})
}
