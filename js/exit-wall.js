import {BODY_RADIUS} from './collision.js'
import {screenMove,screenSight} from './town.js'
// Inward normal in 1/32 turns. Picked against the fully built islands,
// checking approach routes and clearance near bridge mouths and portals.
// Keep the same layout in headless matches where roofs are not registered.
export const bearings={
 bamboo:25,ruin:6,town:0,maple:20,ferry:16,snow:29,temple:20,steps:26,star:24,ridge:10,
 east:22,teaHill:4,falls:25,elbow:16,bend:0,pool:8,reef:21,reed:0,lotusLake:20,mirror:28,
 canal:29,mill:29,grove:3,hollow:3,desert:30,oasis:13,bell:13,clay:24,spa:31,ice:3,
 aurora:6,cloud:16,mirrorSky:9,sword:20,crater:11,port:15,cape:9,spine:17,sail:7,
 lagoon:6,marsh:8,fire:3,islet:31,rain:30,moon:20
}

// Gate coordinates: u along the wall, w towards the centre of the island.
// The very same slabs drive collision, sight lines, routing and both drawings.
export const GATE_HEIGHT=8, PAD_RADIUS=1.5
export const CAP_OVERHANG=.09, POST_DEPTH=1.1, SCREEN_FOOT=.84
export const slabs=[
 {u:0,w:0,width:22,depth:.64},
 {u:0,w:4,width:.56,depth:8}
]
// Keep the collision faces flush from post to post so a sprint along the
// wall cannot snag on every upright. Include the raised ends of the eaves.
const shell=[
 {...slabs[0],width:slabs[0].width+2*CAP_OVERHANG,depth:POST_DEPTH},
 {...slabs[1],width:SCREEN_FOOT,depth:slabs[1].depth+2*CAP_OVERHANG}
]
const top=GATE_HEIGHT+.06
export const gatePoint=(d,u,w,h=0)=>({
 x:d.x+ d.nx*w-d.nz*u,y:d.y+h,z:d.z+d.nz*w+d.nx*u
})
const local=(d,p)=>[(p.z-d.z)*d.nx-(p.x-d.x)*d.nz,
 (p.x-d.x)*d.nx+(p.z-d.z)*d.nz,p.y-d.y]
const world=(d,p)=>gatePoint(d,...p)
const nearby=(d,a,b,pad=0)=>d.pads&&Math.min(a.x,b.x)<=d.x+13+pad&&Math.max(a.x,b.x)>=d.x-13-pad&&
 Math.min(a.z,b.z)<=d.z+13+pad&&Math.max(a.z,b.z)>=d.z-13-pad&&
 Math.min(a.y,b.y)<=d.y+top+pad&&Math.max(a.y,b.y)>=d.y-1-pad
function boxes(margin,lo,hi){
 return shell.map(({u,w,width,depth})=>[
  [u-width/2-margin,w-depth/2-margin,lo],[u+width/2+margin,w+depth/2+margin,hi]
 ])
}
const sight=boxes(0,-.55,top-.55)
const solid=boxes(BODY_RADIUS,-.8,top)
const camera=boxes(0,0,top)

// Slab intersection in 3D, including rapid movement between host samples.
function firstHit(a,b,walls,pad=0){
 let result
 for(const [min,max] of walls){
  let start=0,end=1,axis=-1
  for(let i=0;i<3;i++){
   const delta=b[i]-a[i]
   if(Math.abs(delta)<1e-10){
    if(a[i]<min[i]-pad||a[i]>max[i]+pad){end=-1;break}
    continue
   }
   const t=(min[i]-pad-a[i])/delta,v=(max[i]+pad-a[i])/delta
   if(Math.min(t,v)>start){start=Math.min(t,v);axis=i}
   end=Math.min(end,Math.max(t,v))
   if(start>end)break
  }
  if(start<=end&&(!result||start<result.t))result={t:start,axis}
 }
 return result
}
export function blockedByGate(s,a,b){
 return !!s?.arena&&(screenSight(s,a,b)||!!s.doors?.some(d=>nearby(d,a,b)&&firstHit(local(d,a),local(d,b),sight)))
}

// Doors appear and disappear independently of the baked garden. Clip a
// swept near-plane bounding sphere against only the viewer's public doors.
export function gateCameraFraction(doors,anchor,eye,margin){
 let fraction=1
 if(doors)for(const d of doors){
  if(!nearby(d,anchor,eye,margin))continue
  const hit=firstHit(local(d,anchor),local(d,eye),camera,margin)
  if(hit)fraction=Math.min(fraction,hit.t)
 }
 return fraction
}

// A gate may appear around a stationary player at the phase transition.
// Resolve that overlap against BOTH walls, including their shared corner.
function eject(a){
 const inside=p=>solid.some(([lo,hi])=>p.every((x,i)=>x>=lo[i]&&x<=hi[i]))
 if(!inside(a))return a
 let best,delta=Infinity
 for(const [lo,hi] of solid)for(let i=0;i<2;i++)for(const edge of [lo[i]-.001,hi[i]+.001]){
  const p=a.slice()
  p[i]=edge
  if(!inside(p)&&Math.abs(edge-a[i])<delta){best=p;delta=Math.abs(edge-a[i])}
 }
 return best
}
export function resolveGateMove(s,from,to,blink=false){
 if(!s?.arena)return to
 if(s.boards?.length)to=screenMove(s,from,to,blink)
 if(!s.doors?.length)return to
 for(const d of s.doors){
  if(!nearby(d,from,to))continue
  const start=local(d,from)
  let a=eject(start)
  if(a!==start)return world(d,a)
  const b=local(d,to)
  for(let pass=0;pass<3;pass++){
   const hit=firstHit(a,b,solid)
   if(!hit)break
   if(blink)return {x:from.x,y:from.y,z:from.z}
   // Keep the tangent component so a diagonal walk slides along the wall.
   const k=hit.axis
   if(k<0)return world(d,a)
   const t=Math.max(0,hit.t-.0001/Math.abs(b[k]-a[k]))
   a=a.map((x,i)=>x+t*(b[i]-x))
   b[k]=a[k]
   to=world(d,b)
  }
 }
 return to
}

// When a straight approach is obstructed, find the first visible corner
// on a short route around the back wall or the central screen.
const corners=[[-12,-1.2,0],[12,-1.2,0],[-12,1.2,0],[12,1.2,0],[-1.3,9.5,0],[1.3,9.5,0]]
export function gateWaypoint(d,from,target){
 if(!nearby(d,from,target)||Math.hypot(from.x-d.x,from.z-d.z)>32)return target
 const a=local(d,from),b=local(d,target)
 if(!firstHit(a,b,solid))return target
 const nodes=[a,...corners,b],last=nodes.length-1
 const costs=nodes.map(()=>Infinity),first=[],done=new Set()
 costs[0]=0
 while(done.size<nodes.length){
  let j
  for(let i=0;i<nodes.length;i++)if(!done.has(i)&&costs[i]<(costs[j]??Infinity))j=i
  if(j===undefined)break
  if(j===last)return world(d,nodes[first[j]])
  done.add(j)
  const u=nodes[j]
  for(let i=1;i<=last;i++){
   const v=nodes[i]
   if(done.has(i)||firstHit(u,v,solid))continue
   const length=Math.hypot(u[0]-v[0],u[1]-v[1],u[2]-v[2])
   if(j===0&&length<.02)continue
   const t=costs[j]+length
   if(t<costs[i]){costs[i]=t;first[i]=first[j]??i}
  }
 }
 return target
}
