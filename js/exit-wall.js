// Gate coordinates: u along the wall, w towards the centre of the island.
// The very same slabs drive collision, sight lines, routing and both drawings.
export const GATE_HEIGHT=8, PAD_RADIUS=1.5
export const slabs=[
 {u:0,w:0,width:22,depth:.64},
 {u:0,w:4,width:.56,depth:8}
]
export const gatePoint=(d,u,w,h=0)=>({
 x:d.x+ d.nx*w-d.nz*u,y:d.y+h,z:d.z+d.nz*w+d.nx*u
})
const local=(d,p)=>[(p.z-d.z)*d.nx-(p.x-d.x)*d.nz,
 (p.x-d.x)*d.nx+(p.z-d.z)*d.nz,p.y-d.y]
const world=(d,p)=>gatePoint(d,...p)
const nearby=(d,a,b)=>d.pads&&Math.min(a.x,b.x)<=d.x+13&&Math.max(a.x,b.x)>=d.x-13&&
 Math.min(a.z,b.z)<=d.z+13&&Math.max(a.z,b.z)>=d.z-13&&
 Math.min(a.y,b.y)<=d.y+GATE_HEIGHT&&Math.max(a.y,b.y)>=d.y-1
function boxes(margin,lo,hi){
 return slabs.map(({u,w,width,depth})=>[
  [u-width/2-margin,w-depth/2-margin,lo],[u+width/2+margin,w+depth/2+margin,hi]
 ])
}
const sight=boxes(0,-.55,GATE_HEIGHT-.55)
const solid=boxes(.31,-.76,GATE_HEIGHT)

// Slab intersection in 3D, including rapid movement between host samples.
function firstHit(a,b,walls){
 let result
 for(const [min,max] of walls){
  let start=0,end=1,axis=-1
  for(let i=0;i<3;i++){
   const delta=b[i]-a[i]
   if(Math.abs(delta)<1e-10){
    if(a[i]<min[i]||a[i]>max[i]){end=-1;break}
    continue
   }
   const t=(min[i]-a[i])/delta,v=(max[i]-a[i])/delta
   if(Math.min(t,v)>start){start=Math.min(t,v);axis=i}
   end=Math.min(end,Math.max(t,v))
   if(start>end)break
  }
  if(start<=end&&(!result||start<result.t))result={t:start,axis}
 }
 return result
}
export function blockedByGate(s,a,b){
 return !!s?.arena&&!!s.doors?.some(d=>nearby(d,a,b)&&firstHit(local(d,a),local(d,b),sight))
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
 if(!s?.arena||!s.doors?.length)return to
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
