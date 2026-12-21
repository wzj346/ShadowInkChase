// Town positions live in the shared world frame. Only timers and action
// endpoints belong to a match. No doors or global terrain are mutated.
import {nodes,ground,bodyBlocked} from './terrain.js'
import {BODY_RADIUS,intersectsBody,intersectsObstacle,separate,slide} from './collision.js'

const centre=nodes.town.p
const site=(x,z,id)=>({x:centre.x+x,y:centre.y,z:centre.z+z,id})
export const windows=[site(13,-24.7,0),site(-13,-24.7,1),site(-23,17.8,2)]
export const screens=[1,-1].map((side,id)=>{
 const w=site(19.5*side,-16,id)
 return {...w,hx:2.65,hz:.15,r:2.66,base:w.y,top:w.y+2.45,kind:'screen'}
})
const screenTime=6,rearm=30,breakTime=.85
const flat=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const spot=p=>({x:p.x,y:p.y,z:p.z})
const phases=['常规','撤离','练习']
const here=(s,p)=>s?.arena&&phases.includes(s.phase)&&!s.tutorial&&Math.abs(p.x-centre.x)<45&&Math.abs(p.z-centre.z)<46
const ready=(s,p)=>here(s,p)&&Math.abs(p.y-centre.y)<.16&&!p.out&&!p.seal&&!p.frozen&&!p.away&&
 !p.townAction&&!p.jump&&!p.body&&!p.disguise&&!p.veil&&!p.cast&&!p.pull&&!p.burst&&!p.fold&&!p.cutting&&!p.use&&!p.exitDoor
const none=[]
export function townBlockers(s){
 if(!s?.boards?.length)return none
 return s.boards.filter(b=>b.left>0).map(b=>screens[b.id])
}
export function screenSight(s,a,b){
 return s.boards?.some(q=>q.left>0&&intersectsObstacle(a,b,screens[q.id]))||false
}
export function screenMove(s,from,to,blink){
 if(!s.boards?.length)return to
 const list=townBlockers(s)
 if(!list.some(o=>intersectsBody(from,to,o)))return to
 if(blink)return spot(from)
 // Preserve identity on an unobstructed move. Callers use this to check
 // candidate displacements without writing to a player or a waypoint.
 const dest=slide(from,spot(to),list)
 for(const o of list)separate(dest,o,1)
 return dest
}

export function townOption(s,p){
 if(!ready(s,p))return
 for(const w of windows){
  const d=Math.abs(p.z-w.z)
  if(Math.abs(p.x-w.x)>1.15||d<.59||d>2.1)continue
  return {kind:'vault',key:w.id,wait:p.windowCd||0}
 }
 for(const w of screens){
  if(Math.abs(p.x-w.x)>1.47||Math.abs(p.z-w.z)>2.45)continue
  const q=s.boards?.find(a=>a.id===w.id)
  if(q?.left>0)return {kind:'break',key:w.id,wait:p.h?0:q.left}
  if(!p.h)return {kind:'drop',key:w.id,wait:q?.cool||0}
 }
}
function occupied(s,w){
 const blocked=p=>Math.abs(p.x-w.x)<w.hx+BODY_RADIUS&&Math.abs(p.z-w.z)<w.hz+BODY_RADIUS+.03&&p.y<w.top&&p.y+.8>w.base
 return s.ps.some(q=>!q.out&&(blocked(q)||q.body&&blocked(q.body)))
}
function drop(s,w){
 s.boards=(s.boards||[]).filter(q=>q.id!==w.id)
 s.boards.push({id:w.id,left:screenTime,cool:rearm})
}
function hint(p,message){p.skillHint=message;p.hintTime=1.3}
function setAction(p,fields,duration){
 p.townAction={...fields,from:spot(p),duration,left:duration}
 p.fast=false;p.focused=false;p.sample=null;p.warp++
}
export function useTown(s,p,option=townOption(s,p)){
 if(!option||option.wait)return false
 const {kind,key}=option
 if(kind==='drop'){
  const w=screens[key]
  if(occupied(s,w)){hint(p,'屏风下有人 · 先穿过再放');return false}
  drop(s,w);hint(p,'屏风落下 · 封路 6 秒')
 }else if(kind==='break'){
  setAction(p,{kind,key},breakTime)
 }else{
  const w=windows[key],side=Math.sign(p.z-w.z)
  const to={x:w.x,y:w.y,z:w.z-side*1.65}
  const floor=ground(to,1,.15)
  if(!floor||Math.abs(floor.y-w.y)>.1||bodyBlocked(to,to))return false
  setAction(p,{kind,key,to},p.h?.78:.42)
  p.windowCd=4
 }
 return true
}

// The same action and cooldown checks apply to players and AI.
export function townTurn(s,p,target){
 const o=townOption(s,p)
 if(!o||o.wait||o.kind==='drop')return false
 const w=(o.kind==='break'?screens:windows)[o.key]
 return (target.z-w.z)*(p.z-w.z)<0&&useTown(s,p,o)
}
export function cancelTown(p){
 const a=p.townAction
 if(!a)return
 if(a.kind==='vault'){
  // A seal must never be left on top of the sill after an interruption.
  Object.assign(p,a.left>a.duration/2?a.from:a.to)
 }
 p.townAction=null;p.sample=null;p.warp++
}
export function advanceTown(s,dt){
 if(s.boards?.length){
  for(const q of s.boards){
   q.left=q.left>dt+1e-8?q.left-dt:0
   q.cool=Math.max(0,q.cool-dt)
  }
  s.boards=s.boards.filter(q=>q.cool>1e-8)
 }
 for(const p of s.ps){
  if(p.windowCd)p.windowCd=p.windowCd>dt+1e-8?p.windowCd-dt:0
  const a=p.townAction
  if(!a)continue
  if(p.away||p.frozen||p.seal||p.out){cancelTown(p);continue}
  // Release the hunter if the screen rose naturally or a teammate broke it.
  if(a.kind==='break'&&!s.boards?.some(q=>q.id===a.key&&q.left>0)){cancelTown(p);continue}
  a.left=Math.max(0,a.left-dt)
  if(a.kind==='vault'){
   const t=1-a.left/a.duration
   // Stay clear of the solid sill even if the player began flush against it.
   const travel=Math.max(0,Math.min(1,(t-.23)/.54))
   p.x=a.from.x+(a.to.x-a.from.x)*travel
   p.z=a.from.z+(a.to.z-a.from.z)*travel
   p.y=a.from.y+2.26*Math.min(1,t/.23,(1-t)/.23)
  }
  if(a.left>1e-8)continue
  if(a.kind==='break'){
   const board=s.boards?.find(q=>q.id===a.key)
   if(board)board.left=0
   hint(p,'屏风已破')
  }
  cancelTown(p)
 }
}

// Dedicated practice landings do not move anyone else in a shared room.
export function alleySpot(s,p){
 const index=((p.alley??-1)+1)%3
 const w=index===0?windows[0]:index===1?screens[0]:null
 const at=index===2?site(.6,16.8):{x:w.x,y:w.y,z:w.z+1.55}
 if(index===1&&p.h&&!occupied(s,w)&&!s.boards?.some(q=>q.id===w.id&&q.left>0))drop(s,w)
 p.alley=index;p.windowCd=0
 return at
}
export function townHint(s,p,key){
 const a=p.townAction
 if(a)return (a.kind==='vault'?'翻窗':'破屏')+' · '+a.left.toFixed(1)+' 秒'
 const o=townOption(s,p)
 if(o){
  const label={vault:'翻窗',drop:'放屏封路',break:'击破屏风'}[o.kind]
  if(o.wait)return (o.kind==='break'?'屏风挡路':label+'恢复')+' · '+Math.ceil(o.wait)+' 秒'
  return key+'  '+label+(o.kind==='vault'?(p.h?' · 0.78 秒':' · 0.42 秒'):o.kind==='break'?' · 0.85 秒':' · 持续 6 秒')
 }
 if(s.phase==='练习'&&p.alley===2&&flat(p,centre)<43)return '沿红木梯上楼 · 从廊边跳下可抄近路'
 return ''
}
