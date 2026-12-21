import {bridges,docks,decks,townRooms,obstacles} from './terrain.js'
import {overlapsObstacle} from './collision.js'
import {bearings} from './exit-wall.js'
import {windows,screens} from './town.js'

// A solid prop must also be drawable at this location. Reserve the
// station, both entry paths to a bridge, and every possible gate apron.
const sites=new Map()
function site(id){
 if(sites.has(id))return sites.get(id)
 const d=decks.find(q=>q.id===id),angle=(bearings[id]??0)*Math.PI/16
 const lips=bridges.filter(b=>b.from.id===id||b.to.id===id)
  .map(b=>b.from.id===id?b.a:b.b).concat(docks.filter(b=>b.deck.id===id).map(b=>b.a))
 const lines=lips.flatMap(p=>[0,3].map(k=>{
  const x=p.x-d.p.x-k,z=p.z-d.p.z-k,len=Math.hypot(x,z)
  return {k,x:x/len,z:z/len}
 }))
 const info={d,lines,nx:Math.cos(angle),nz:Math.sin(angle)}
 sites.set(id,info)
 return info
}
export function sceneryFits(id,px,pz,r){
 const {d,lines,nx,nz}=site(id),x=px-d.p.x,z=pz-d.p.z
 if(Math.hypot(x,z)<r+6||Math.hypot(x-9,z-1)<r+1)return false
 if(id==='town'&&(Math.abs(z)<11+r||Math.abs(x)<3+r||
   townRooms.some(([u,w])=>Math.abs(x-u)<r+1.4&&Math.abs(z-w)<r+6.2)))return false
 if(id==='ice'&&Math.abs(x)<8+r)return false
 if(id==='town'&&(windows.some(w=>Math.abs(px-w.x)<7+r&&Math.abs(pz-w.z)<6+r)||
   screens.some(w=>Math.abs(px-w.x)<2+r&&Math.abs(pz-w.z)<5+r)))return false
 if(id==='town'&&x> -5-r&&x<28+r&&z>17-r&&z<31+r)return false
 if(bearings[id]!=null){
  const forward=x*nx+z*nz+d.r-5,across=x*nz-z*nx
  if(forward<14+r&&Math.abs(across)<13+r||Math.hypot(forward,across)<14+r)return false
 }
 for(const a of lines)if((x-a.k)*a.x+(z-a.k)*a.z>0&&Math.abs((x-a.k)*a.z-(z-a.k)*a.x)<r+1.35)return false
 return true
}
// Rotate scenery out of a reserved lane without consuming additional
// random draws. Both the visual and its collider use the same coordinates.
export function sceneryPoint(id,px,pz,r){
 const {d}=site(id),x=px-d.p.x,z=pz-d.p.z
 const a=Math.atan2(z,x),len=Math.hypot(x,z)
 // Never rotate one stone into another or onto a wall. Try nearby
 // rings as well when an approach and a gate take up the same shore.
 for(const offset of [0,-2*r,2*r,-4*r,4*r]){
  const distance=len+offset
  if(distance<r||distance>d.r)continue
  for(let i=0;i<72;i++){
   const theta=a+Math.ceil(i/2)*(i%2?1:-1)*Math.PI/36
   const u=i||offset?d.p.x+distance*Math.cos(theta):px
   const w=i||offset?d.p.z+distance*Math.sin(theta):pz
   if(!sceneryFits(id,u,w,r))continue
   if(!obstacles.some(o=>o.base<=d.p.y+.75&&o.top>d.p.y&&overlapsObstacle({x:u,z:w},o,r+.08)))return [u,w]
  }
 }
 return null
}
