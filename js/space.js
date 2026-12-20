import {ground,pushOut,v} from './terrain.js'
import {landY,limitX,limitZ,sea} from './frontier.js'

// The tail is summable, so mashing Q cannot give unlimited distance.
export function shortRange(b){
 const n=b.chain||0
 return n<4?10-2*n:2**(5-n)
}
export const MAX_FOLD=400
export const longRange=()=>MAX_FOLD
// A quick tap blinks. Longer holds give fine control at short range.
const steps=[[.18,15],[.25,35],[.5,75],[.75,120],[1,175],[1.5,280],[2,MAX_FOLD]]
export function foldRange(t){
 if(t<=steps[0][0])return 15
 for(let i=1;i<steps.length;i++){
  const [a,x]=steps[i-1],[b,y]=steps[i]
  if(t<=b)return Math.floor(x+(y-x)*(t-a)/(b-a)+1e-7)
 }
 return MAX_FOLD
}
export function chargeTime(d){
 for(let i=1;i<steps.length;i++){
  const [a,x]=steps[i-1],[b,y]=steps[i]
  if(d<=y)return a+(b-a)*Math.max(0,d-x)/(y-x)
 }
 return 2
}
export function recover(b,dt){
 if(!b.chain)return
 b.chainTime-=dt
 while(b.chainTime<=0&&b.chain){b.chain--;b.chainTime+=.25}
}
export function validPoint(p,sign){
 if(!Number.isFinite(p.x+p.y+p.z)||Math.abs(p.x)>limitX-2||Math.abs(p.z)>limitZ-2||
    p.y>420||p.y<landY(p.x,p.z)||sign<0&&p.y>7)return false
 const test=p.clone()
 pushOut(test,sign)
 return test.distanceToSquared(p)<.0001
}
export function blinkPoint(b,dir){
 const range=shortRange(b)
 if(range<.1||!dir.lengthSq())return null
 const d=dir.clone().normalize()
 for(let r=range;r>.09;r-=.25){
  const p=b.p.clone().addScaledVector(d,r)
  if(b.floor&&!d.y){
   const g=ground(p,b.sign,1)
   if(g&&Math.abs(p.y-g.y)<1.5)p.y=g.y
  }
  if(validPoint(p,b.sign))return p
 }
 return null
}
export function relocate(b,p){
 b.p.copy(p);b.vel.set(0,0,0)
 const g=ground(p,b.sign,.1)
 b.floor=!!g&&Math.abs(p.y-g.y)<.12
 b.swim=b.sign===1&&!b.floor&&p.y<sea
 b.boat=false;b.cool=0;b.cast=.32;b.squish=.28
 if(b.floor)b.safe=p.clone()
}
export function aimSpace(ray,b,surface,manual){
 const range=Math.min(longRange(b),manual??MAX_FOLD)
 if(range<1.2)return null
 if(!manual&&surface&&surface.p.distanceTo(b.p)<=range&&validPoint(surface.p,b.sign))return surface
 const delta=ray.origin.clone().sub(b.p)
 const along=delta.dot(ray.direction)
 const end=Math.sqrt(Math.max(0,range**2-delta.lengthSq()+along**2))-along
 for(let d=end;d>1;d-=1){
  const p=ray.at(d,v())
  if(validPoint(p,b.sign)&&p.distanceTo(b.p)<=range+.001)return {p,distance:d,name:p.y<sea?'水下':'空中'}
 }
 return null
}
