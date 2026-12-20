// Headless 1v1 diagnostic. The same seeded runner pilot makes legal inputs
// against the real match bot. Contacts count once per chase, not per frame.
import {create,start,tick,dist} from '../js/match.js'
import {sees,mapVisibleAt,HUNTER_RADAR} from '../js/vision.js'

const dt=.05,hard=process.argv.includes('--hard')
function trial(seed){
 const s=create([{id:'runner',ai:true,h:false}],1,hard,seed)
 s.arena=true
 const [r,h]=s.ps
 r.g=(seed-1)%5
 start(s)
 let elapsed=0,first=null,contacts=0,last=-Infinity,stall=0
 let firstMap=null,firstScene=null
 let origin={...h},at=0
 while(s.phase==='常规'){
  const d=dist(r,h)
  const visible=!r.seal&&!r.immune&&sees(s,h,r)
  // Compare first live dots on exactly the same paths. The pilot never
  // acts on the extended radar, and a decoy body is not a second runner.
  if(!r.seal&&!r.out&&!r.disguise){
   if(firstMap===null&&mapVisibleAt(s,h,r))firstMap=elapsed
   if(firstScene===null&&sees(s,h,r))firstScene=elapsed
  }
  const before=h.hunts
  tick(s,dt)
  if(visible&&d<30||h.hunts>before){
   first??=elapsed
   if(elapsed-last>=5)contacts++
   last=elapsed
  }
  if(dist(h,origin)>=5){origin={...h};at=elapsed}
  else if(elapsed-at>=5&&!h.frozen&&!h.cast)stall+=dt
  elapsed+=dt
 }
 return {seed,contacts,first,firstMap,firstScene,elapsed,stall,hits:h.hunts,green:s.green,met:s.green>=s.target}
}
const count=Number(process.argv.slice(2).find(a=>!a.startsWith('--'))||24)
if(!Number.isSafeInteger(count)||count<1)throw new Error('Expected a positive number of matches')
const rows=Array.from({length:count},(_,i)=>trial(i+1))
const mean=(field,list=rows)=>list.length?+(list.reduce((t,v)=>t+v[field],0)/list.length).toFixed(2):null
const seen=rows.filter(r=>r.contacts)
const both=rows.filter(r=>r.firstScene!==null&&r.firstMap!==null)
console.log({mapRadius:HUNTER_RADAR,seenAt40:rows.filter(r=>r.firstScene!==null).length,
 seenOnMap:rows.filter(r=>r.firstMap!==null).length,paired:both.length,
 meanLeadSeconds:mean('lead',both.map(r=>({lead:r.firstScene-r.firstMap})))})
console.log({count,hard,none:count-seen.length,one:rows.filter(r=>r.contacts===1).length,
 contacts:mean('contacts'),firstIfSeen:mean('first',seen),duration:mean('elapsed'),
 stalledSeconds:mean('stall'),hits:mean('hits'),green:mean('green'),
 noScore:rows.filter(r=>!r.green).length,goalReached:rows.filter(r=>r.met).length})
if(process.argv.includes('--detail'))console.table(rows.map(row=>Object.fromEntries(
 Object.entries(row).map(([k,n])=>[k,typeof n==='number'?+n.toFixed(1):n]))))
