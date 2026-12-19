import {landY,sea} from './frontier.js'

export const JOB_DELAY=10,AREA_SIZE=50,DOOR_DELAY=5

// Always project from public coordinates. Even the height in a distance hint
// must not depend on the private destination, floor or delivery stage.
const center=value=>Math.round(value/AREA_SIZE)*AREA_SIZE||0
export function visibleJobs(s,p){
 if(!p.h)return s.jobs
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
