import {routeDistance} from './runner-motion.js'
import {FAST_SPEED} from './speed.js'

// Score the opening patrol by travel time along the bridges, including
// climbs. Once two jobs are reachable, getting even closer earns nothing.
// A site right on the objective, or too near the protected runners, costs
// more than a small detour. The hard spawn clearances are applied first.
const seconds=(from,to)=>routeDistance(from,to,null,true)/FAST_SPEED
function patrolCost(site,jobs,runners){
 const [first,second]=jobs.map(j=>seconds(site,j)).sort((a,b)=>a-b)
 const approach=Math.min(...runners.map(p=>seconds(site,p)))
 // Penalise starts that send both teams straight into each other. A
 // neutral objective at least a full work cycle (6s) ahead of the nearest
 // runner gives the hunter an alternative. Very short approaches still
 // get the extra penalty even with that alternative.
 const neutral=first+6<=approach
 return Math.max(0,first-15)+Math.max(0,second-18)+5*Math.max(0,5-first)+
        (neutral?.2:3)*Math.max(0,21-approach)+2*Math.max(0,13-approach)
}

// A solo hunter cannot split patrols. Keep the original random start on
// ties and consume no extra randomness for the rest of the round.
export function patrolStart(hunter,sites,jobs,runners){
 // In a duel, a runner cannot leave another teammate to work on a job.
 // Allow 14 seconds of travel per side if both run towards each other.
 // Keep a safe original start when even one patrol is within easy reach.
 if(runners.length===1){
  const clear=a=>seconds(a,runners[0])>=2*14
  if(clear(hunter)&&jobs.some(j=>seconds(hunter,j)<=18))return hunter
  sites=sites.filter(clear)
 }
 let best=hunter,cost=patrolCost(best,jobs,runners)
 for(const a of sites){
  if(cost===0)break
  const next=patrolCost(a,jobs,runners)
  if(next<cost){best=a;cost=next}
 }
 return best
}
