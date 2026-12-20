import {decks,ground} from './terrain.js'
import {FAST_SPEED} from './speed.js'
import {routeDistance} from './runner-motion.js'
import {PAD_RADIUS,gatePoint,blockedByGate} from './exit-wall.js'
export {blockedByGate,resolveGateMove,gateWaypoint,gatePoint,PAD_RADIUS} from './exit-wall.js'

// Inward normal in 1/32 turns. Picked against the fully built islands,
// checking approach routes and clearance near bridge mouths and portals.
// Keep the same layout in headless matches where roofs are not registered.
const bearings={
 bamboo:25,ruin:6,town:0,maple:20,ferry:16,snow:29,temple:20,steps:26,star:24,ridge:10,
 east:22,teaHill:4,falls:25,elbow:16,bend:0,pool:8,reef:21,reed:0,lotusLake:20,mirror:28,
 canal:29,mill:29,grove:3,hollow:3,desert:30,oasis:13,bell:13,clay:24,spa:31,ice:3,
 aurora:6,cloud:16,mirrorSky:9,sword:20,crater:11,port:15,cape:9,spine:17,sail:7,
 lagoon:6,marsh:8,fire:3,islet:31,rain:30,moon:20
}
export function exitGate({id,name}){
 const deck=decks.find(q=>q.id===id),angle=bearings[id]*Math.PI/16
 if(!deck||!Number.isFinite(angle))throw new Error('未核对的门位 '+id)
 const nx=Math.cos(angle),nz=Math.sin(angle),r=deck.r-5
 const d={id,name,x:deck.p.x-nx*r,y:deck.p.y,z:deck.p.z-nz*r,nx,nz}
 d.pads=[gatePoint(d,-8,2),gatePoint(d,8,2)]
 return d
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
const tables=new WeakMap()
function combinations(land){
 if(tables.has(land))return tables.get(land)
 const sites=land.map(exitGate),pairs=[],triples=[]
 for(let i=0;i<sites.length;i++)for(let j=i+1;j<sites.length;j++){
  if(distance(sites[i],sites[j])<=245)continue
  pairs.push([i,j])
  for(let k=j+1;k<sites.length;k++){
   if(distance(sites[i],sites[k])>245&&distance(sites[j],sites[k])>245)triples.push([i,j,k])
  }
 }
 const table={sites,pairs,triples}
 tables.set(land,table)
 return table
}
export function chooseExitGates(land,count,random,runners=[]){
 const {sites,pairs,triples}=combinations(land)
 const sets=count===2?pairs:triples
 // Use route lengths, not chords over water. Prefer two reachable options
 // for each live runner. Relax only the travel budget on spread-out maps.
 const times=runners.map(p=>sites.map(d=>Math.min(...d.pads.map(a=>routeDistance(p,a,null,true)))/FAST_SPEED))
 let best=Infinity,choices=[]
 for(const set of sets){
  let excess=0
  for(const row of times){
   let first=Infinity,second=Infinity
   for(const i of set){
    if(row[i]<first){second=first;first=row[i]}
    else second=Math.min(second,row[i])
   }
   excess=Math.max(excess,first-75,second-105)
  }
  if(excess<best){best=excess;choices.length=0}
  if(excess===best)choices.push(set)
 }
 if(!choices.length)throw new Error('没有满足间距的灵门组合')
 return choices[Math.floor(random()*choices.length)].map(i=>exitGate(sites[i]))
}

export function nearestPad(door,p){
 if(!door.pads)return door
 const [a,b]=door.pads
 return distance(a,p)<=distance(b,p)?a:b
}
export function exitPad(s,p){
 for(const door of s.doors){
  if(!s.arena||!door.pads){
   if(Math.abs(door.y-p.y)<=6&&Math.hypot(door.x-p.x,door.z-p.z)<=s.radius)
    return {door,pad:door,index:0}
   continue
  }
  if(p.fly||p.jump||p.dashing||p.shade||p.windRush||p.attached||p.lock||
     p.burst||p.cast||p.disguise||p.body)continue
  if(p.y<door.y-.05||p.y>door.y+1)continue
  if((p.x-door.x)*door.nx+(p.z-door.z)*door.nz<=0)continue
  const index=door.pads.findIndex(a=>Math.hypot(p.x-a.x,p.z-a.z)<=PAD_RADIUS+1e-8)
  if(index<0||ground(p,1,.1)?.s.id!==door.id)continue
  const pad=door.pads[index]
  if(!blockedByGate(s,p,pad))return {door,pad,index}
 }
 return null
}
