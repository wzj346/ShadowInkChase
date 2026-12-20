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
 if(p.veil)dt*=6/speedFor({p,d:{gift:''},swim:p.y<sea-.1},true,sea)
 moveRunner(p,plans.get(p),p.dest,dt,{state:s})
}
