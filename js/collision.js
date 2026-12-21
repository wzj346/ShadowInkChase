// Feet are world positions. A wall has horizontal half-extents hx,hz and
// uses r only for broad-phase queries. The other solids are cylinders.
export const BODY_RADIUS=.43
const EPS=1e-7
export function overlapsObstacle(p,o,pad=0){
 const x=p.x-o.x,z=p.z-o.z
 return o.hx!=null?Math.abs(x)<o.hx+pad&&Math.abs(z)<o.hz+pad:x*x+z*z<(o.r+pad)**2
}

// Clip the segment to its vertical overlap first. A steep ray can hit
// the top of a wall before it reaches the closest horizontal point.
function entry(a,b,o,pad,lo,hi){
 const x=a.x-o.x,z=a.z-o.z,dx=b.x-a.x,dz=b.z-a.z
 if(Math.min(a.y,b.y)+lo>=o.top||Math.max(a.y,b.y)+hi<=o.base)return Infinity
 const r=o.r+pad
 if(Math.min(x,x+dx)>=r||Math.max(x,x+dx)<=-r||Math.min(z,z+dz)>=r||Math.max(z,z+dz)<=-r)return Infinity
 let first=0,last=1
 const dy=b.y-a.y
 if(dy){
  const start=(o.base-a.y-hi)/dy,end=(o.top-a.y-lo)/dy
  first=Math.max(0,Math.min(start,end));last=Math.min(1,Math.max(start,end))
 }
 if(o.hx!=null){
  const w=o.hx+pad,d=o.hz+pad
  if(!dx&&Math.abs(x)>=w||!dz&&Math.abs(z)>=d)return Infinity
  if(dx){
   const t1=(-w-x)/dx,t2=(w-x)/dx
   first=Math.max(first,Math.min(t1,t2));last=Math.min(last,Math.max(t1,t2))
  }
  if(dz){
   const t1=(-d-z)/dz,t2=(d-z)/dz
   first=Math.max(first,Math.min(t1,t2));last=Math.min(last,Math.max(t1,t2))
  }
 }else{
  const len=dx*dx+dz*dz,k=x*dx+z*dz,c=x*x+z*z-r*r
  if(!len)return c<0&&first<last?first:Infinity
  const delta=k*k-len*c
  if(delta<=0)return Infinity
  const root=Math.sqrt(delta)
  first=Math.max(first,(-k-root)/len);last=Math.min(last,(-k+root)/len)
 }
 return first<last?first:Infinity
}
export function intersectsObstacle(a,b,o,pad=0,eye=.55){
 return entry(a,b,o,pad,eye,eye)<Infinity
}
export function cameraContact(a,b,o,margin){
 return entry(a,b,o,margin,-margin,margin)
}
export function intersectsBody(a,b,o,sign=1){
 return entry(a,b,o,BODY_RADIUS,sign>0?.02:-.76,sign>0?.76:-.02)<Infinity
}
function normal(x,z,o){
 if(o.hx!=null){
  return Math.abs(x)-o.hx>Math.abs(z)-o.hz?
   {x:Math.sign(x)||1,z:0}:{x:0,z:Math.sign(z)||1}
 }
 const d=Math.hypot(x,z)
 return d?{x:x/d,z:z/d}:{x:1,z:0}
}
export function separate(p,o,sign){
 const x=p.x-o.x,z=p.z-o.z
 if(p.y+(sign>0?.02:-.76)>=o.top||p.y+(sign>0?.76:-.02)<=o.base||
    !overlapsObstacle(p,o,BODY_RADIUS))return false
 const n=normal(x,z,o)
 if(n.x)p.x=o.x+n.x*((o.hx??o.r)+BODY_RADIUS+EPS)
 if(n.z)p.z=o.z+n.z*((o.hz??o.r)+BODY_RADIUS+EPS)
 return true
}

// Resolve the earliest contact, then spend the remaining motion along
// its tangent. Re-test the slide so a second wall can stop a corner cut.
export function slide(from,to,solids,sign=1){
 let a=from
 for(let pass=0;pass<4;pass++){
  const dx=to.x-a.x,dz=to.z-a.z
  if(Math.abs(dx)+Math.abs(dz)<EPS)break
  let first=Infinity,n,amount
  for(const o of solids){
   const t=entry(a,to,o,BODY_RADIUS,sign>0?.02:-.76,sign>0?.76:-.02)
   if(t>=first)continue
   const axis=normal(a.x+t*dx-o.x,a.z+t*dz-o.z,o)
   const projection=axis.x*dx+axis.z*dz
   if(projection>=-EPS)continue
   first=t;n=axis;amount=projection
  }
  if(!n)return to
  a={x:a.x+first*dx+n.x*EPS,y:a.y+first*(to.y-a.y),z:a.z+first*dz+n.z*EPS}
  to.x=a.x+(1-first)*(dx-n.x*amount)
  to.z=a.z+(1-first)*(dz-n.z*amount)
  if(pass===3){to.x=a.x;to.z=a.z}
 }
 return to
}
