import {bodyBlocked,gallery,heightAt,nodes,v,wall} from './terrain.js'

const [deck,west,east]=gallery
const spanAt=p=>{
 if(p.y<=nodes.town.p.y+1e-6)return null
 let best=null,d=.35
 for(const s of gallery){
  const y=heightAt(s,p.x,p.z,.05)
  if(y!==null&&Math.abs(y-p.y)<d){best=s;d=Math.abs(y-p.y)}
 }
 return best
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)

// Railings split the ledge into several bays. Once on the landing, a
// direct turn can still clip a post. Route around it via the open aisle.
function crossDeck(from,to){
 if(!bodyBlocked(from,to))return []
 const centre=q=>v(q.x,deck.a.y,deck.a.z)
 const a=centre(from),b=centre(to)
 if(!bodyBlocked(a,to))return [a]
 if(!bodyBlocked(from,b))return [b]
 return [a,b]
}
function climb(from,to,dest){
 if(dest!==deck)return [dest.a,to]
 const cost=s=>distance(from,s.a)+distance(s.b,to)
 const s=cost(west)<=cost(east)?west:east
 return [s.a,s.b,...crossDeck(s.b,to),to]
}
export function galleryWaypoints(from,to){
 const a=spanAt(from),b=spanAt(to)
 if(!a&&!b)return null
 let route
 if(!a)route=climb(from,to,b)
 else if(!b)route=[...climb(to,from,a).slice(0,-1).reverse(),to]
 else if(a===b&&a!==deck)route=[to]
 else {
  route=crossDeck(a===deck?from:a.b,b===deck?to:b.b)
  if(a!==deck)route.unshift(a.b)
  if(b!==deck)route.push(b.b)
  route.push(to)
 }
 while(route.length>1&&distance(route[0],from)<.01)route.shift()
 return route
}

// A pair of timber stairs on stone plinths. A continuous walking plane
// smooths each 20 cm rise, while the stepped solids seal the lower alley.
const wood=0x874529,red=0xbc4733,slate=0x334849,ink=0x263a3c,brass=0xf3bb54
function stairs({block,pole},s){
 const {a,b,w,len,ux,uz}=s
 const count=16,run=len/count,rise=(b.y-a.y)/count
 const at=(i,lateral=0,h=0)=>v(a.x+i*run*ux-lateral*uz,a.y+i*rise+h,a.z+i*run*uz+lateral*ux)
 const widths=(d,l)=>ux?[d,l]:[l,d]
 for(let i=0;i<count;i++){
  const p=at(i+.5),[dx,dz]=widths(run,w)
  block(p.x,(p.y+a.y)/2,p.z,dx,p.y-a.y,dz,i%2?0x667777:0x758681)
  block(p.x,p.y,p.z,dx,.062,dz,i%4===0?brass:0xd1ba88)
  // Inset the blocking face by the uphill component of the body
  // radius. The next tread must not catch a player walking uphill.
  const top=p.y-rise*.5-.23
  if(top>a.y)wall(p.x,p.z,dx/2,dz/2,a.y,top,'stair')
 }
 for(const sign of [-1,1]){
  const side=sign*(w/2+.09)
  for(const i of [0,4,8,12,16]){
   const foot=at(i,side)
   block(foot.x,foot.y+.36,foot.z,.165,.82,.165,red)
   block(foot.x,foot.y+.78,foot.z,.22,.09,.22,brass)
  }
  for(const h of [.2,.67])pole(at(0,side,h),at(count,side,h),.06,wood)
  // An unbroken side panel gives both AI and players a clean entry.
  const [dx,dz]=widths(run,.17)
  for(let i=0;i<count;i++){
   const p=at(i+.5,side)
   wall(p.x,p.z,dx/2,dz/2,a.y,p.y+.7,'stair-rail')
   block(p.x,(p.y+a.y)/2,p.z,dx,p.y-a.y,dz,slate)
  }
 }
}

export function buildGallery(api,x,y,z){
 const {block,lantern,pole,chunk}=api
 const h=deck.a.y,n=deck.a.z-deck.w/2,s=deck.a.z+deck.w/2
 stairs(api,west)
 stairs(api,east)
 // Split boards and gilded nosings pick out the path from the lower street.
 const length=deck.len,cx=(deck.a.x+deck.b.x)/2
 block(cx,h-.14,deck.a.z,length,.25,deck.w,wood)
 for(let i=0;i<52;i++){
  const step=length/52
  block(deck.a.x+step*(i+.5),h-.016,deck.a.z,step-.012,.038,deck.w,i%4?0xbd8755:0xd09962)
 }
 for(const edge of [n,s]){
  block(cx,h-.245,edge,length,.27,.17,red)
  block(cx,h-.04,edge,length,.064,.17,brass)
 }
 // Low rail sections deliberately leave a broad, unguarded drop in the
 // middle, marked in gold. Behind them, four stone-shod trusses frame
 // a clear street underneath. Nothing overhangs either stair landing.
 function rail(a,b,edge){
  const len=b-a,count=Math.ceil(len/.42)
  for(let i=0;i<=count;i++)block(a+len*i/count,h+.32,edge,.065,.64,.07,wood)
  for(const k of [.12,.62]){
   block((a+b)/2,h+k,edge,len,.09,.095,red)
   block((a+b)/2,h+k+.05,edge,len,.025,.1,brass)
  }
  wall((a+b)/2,edge,len/2,.055,h,h+.69,'gallery-rail')
 }
 rail(x-3.38,x-1.22,n)
 rail(x+2.42,x+5.4,n)
 rail(x+10.2,x+18.7,n)
 rail(x-3.38,x+18.7,s)
 for(const u of [-3.38,5.4,10.2,18.7]){
  const a=x+u
  for(const edge of [n,s]){
   block(a,y+.18,edge,.46,.36,.46,slate)
   block(a,y+.41,edge,.36,.13,.36,brass)
   block(a,h-1.29,edge,.246,3.62,.246,red)
   block(a,h+.59,edge,.26,.23,.26,slate)
   block(a,h+.75,edge,.31,.1,.31,brass)
   wall(a,edge,.19,.19,y,h+.8,'gallery-post')
   for(const side of [-1,1]){
    if(side===-1&&u<0||side===1&&u>18)continue
    pole(v(a,h-1.1,edge),v(a+.72*side,h-.29,edge),.084,wood)
   }
  }
  block(a,h-.32,deck.a.z,.32,.32,deck.w+.34,slate)
  lantern(a,h-.28,n-.32,.75)
 }
 // Dark tile drip course and a vermilion lintel along the rear facade.
 for(const u of [0,13]){
  const a=x+u
  block(a,h+1.06,s,.16,2.12,.16,red)
  wall(a,s,.1,.1,h,h+2.21,'gallery-post')
  block(a,h+2.12,s,5.6,.18,.22,wood)
  block(a,h+2.32,s,5.75,.24,.68,slate)
  for(let i=-10;i<=10;i++){
   const k=a+i*.267
   pole(v(k,h+2.44,s+.39),v(k,h+2.35,s-.4),.057,ink)
  }
  for(const i of [-2.2,2.2])lantern(a+i,h+2.12,s-.14,.83)
 }
 for(const u of [6.6,7.8,9]){
  const a=x+u
  block(a,h+.011,n+.45,.44,.014,.44,brass,Math.PI/4)
  block(a,h+.021,n+.45,.24,.014,.24,red,Math.PI/4)
 }
 chunk('枕河镇 · 灯廊')
}
