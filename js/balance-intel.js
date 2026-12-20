import {landY,sea} from './frontier.js'
import {observer} from './vision.js'

export const JOB_DELAY=10,AREA_SIZE=50,DOOR_DELAY=5
// Task beacons are a map signal, separate from optical contact with an enemy.
export const JOB_REACH=120
const inRange=(p,j)=>(p.x-j.x)**2+(p.z-j.z)**2<=JOB_REACH**2
export function taskScouts(s){
 return s.ps.filter(q=>!q.h&&observer(q))
}
const discovered=(team,j)=>!!j.owner||j.stage>0||team.some(q=>inRange(q,j))

// A runner without any workable goals can still explore. Only one of eight
// compass directions is sent, with no distance, id, or precise waypoint.
export function searchBearing(s,p){
 if(!s.arena||s.phase!=='常规'||p.h||!observer(p))return null
 if(s.vision)return s.vision.search??null
 const team=taskScouts(s)
 let goal,nearest=Infinity
 for(const j of s.jobs){
  if(discovered(team,j)){
   if(j.owner===p.id||(!j.owner||j.need>1)&&(j.need||1)<=team.length)return null
   continue
  }
  const d=(j.x-p.x)**2+(j.z-p.z)**2
  if(d<nearest){nearest=d;goal=j}
 }
 if(!goal)return null
 const step=Math.PI/4,a=Math.round(Math.atan2(goal.z-p.z,goal.x-p.x)/step)*step
 return {x:Math.round(Math.cos(a)*1000)/1000||0,z:Math.round(Math.sin(a)*1000)/1000||0}
}

// The public objective is the current interaction site, never the courier.
// Use a whitelist even on the host so bots see exactly the guest's map.
function publicSite(j,i){
 const {uid,x,y,z}=j
 return {uid,x,y,z,slot:j.slot??i+1,name:j.name||'',title:j.special?j.title:'任务点',special:!!j.special}
}
// Pre-arena simulation baselines use the old delayed, quantised hints.
const center=value=>Math.round(value/AREA_SIZE)*AREA_SIZE||0
export function visibleJobs(s,p){
 if(!p.h){
  if(!s.arena||s.vision)return s.jobs
  const team=taskScouts(s)
  return s.jobs.filter(j=>discovered(team,j))
 }
 if(s.arena)return s.jobs.map(publicSite)
 const known=[]
 for(const j of s.jobs){
  if(j.special){known.push(j);continue}
  if(!(s.t-j.born>=JOB_DELAY))continue
  const x=center(j.x),z=center(j.z)
  known.push({uid:j.uid,x,z,y:Math.max(sea,landY(x,z)),title:'任务区域',area:true})
 }
 return known
}

export function visibleDoors(s,p){
 return p.h&&s.lead==='逃跑方'&&s.t<DOOR_DELAY?[]:s.doors
}
