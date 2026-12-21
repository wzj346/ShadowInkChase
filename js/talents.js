// Authoritative competitive skills. Timers, casts and world objects live in the
// match snapshot so a pause or a change of host cannot restart an ability.
import {active,dist,gates,guided,warp} from './match.js'
import {ground,v,pushOut,bodyBlocked} from './terrain.js'
import {sea,limitX,limitZ} from './frontier.js'
import {visibleAt,blockedFloor} from './vision.js'
import {resolveGateMove,blockedByGate} from './exit-wall.js'
import {cancelTown} from './town.js'
import {disguiseAt} from './prop-sites.js'
import {isNight,shadowSpeed,pursuitRate} from './speed.js'
import {foldRange} from './space.js'
import {runeCount} from './rescue.js'

const xyz=a=>({x:a.x,y:a.y,z:a.z})
const later=(t,dt)=>t>dt+1e-8?t-dt:0
const add=(p,d,n)=>({x:p.x+n*d.x,y:p.y,z:p.z+n*d.z})
function facing(p){
 const {x,z}=p.dir,l=Math.hypot(x,z)
 return l>.001?{x:x/l,z:z/l}:{x:0,z:1}
}
const mix=(a,b,t)=>xyz(v().lerpVectors(a,b,t))
const close=(p,a,b)=>{
 const u=v().subVectors(b,a)
 return mix(a,b,Math.max(0,Math.min(1,u.dot(v().subVectors(p,a))/(u.lengthSq()||1))))
}
const hint=(p,msg)=>{p.skillHint=msg;p.hintTime=2}
const carrying=(s,p)=>s.jobs.some(j=>j.owner===p.id)
function stopUse(p){
 p.use=false;p.useTarget=null;p.disarm=0;p.cutting=null
}
export function effect(s,kind,from,to,life,h){
 const fx={kind,from:xyz(from),to:xyz(to),id:++s.uid,life,duration:life,h}
 if(s.phase==='练习')fx.practiceOwner=from.owner??from.id
 s.effects.push(fx)
}
function noise(s,p,at=p){
 if(!p.h)s.sounds.push({...xyz(at),life:3,source:p.id})
}
function ping(s,kind,a){
 const q={x:Math.round(a.x/10)*10,y:a.y,z:Math.round(a.z/10)*10}
 effect(s,kind,q,q,2,true)
}
export function pulse(s,p){
 for(const q of s.ps)if(!q.h&&active(q)&&!q.immune)
  for(const a of [q,q.body])if(a&&dist(p,a)<=35&&!blockedFloor(p,a))ping(s,'照影',a)
}
function nearProtected(s,a,pad,seal){
 return s.doors.some(d=>d.pads?.some(b=>dist(a,b)<pad))||s.ps.some(p=>p.seal&&dist(a,p)<seal)
}
export function validProp(s,p){
 if(nearProtected(s,p,10,4)||gates.some(g=>dist(p,g)<6)||s.jobs.some(a=>dist(a,p)<5))return null
 return disguiseAt(s,p)
}
function supported(a,tolerance=.45){
 const f=ground(a,1,tolerance)
 return !!f&&Math.abs(f.y-a.y)<=tolerance&&f.y>=sea
}
function solid(s,a){
 const b=v().copy(a)
 pushOut(b,1)
 return dist(a,b)>.01||blockedByGate(s,a,a)||Math.abs(a.x)>limitX||Math.abs(a.z)>limitZ
}
function landing(s,p,d,n,road=false){
 const a=add(p,d,n),f=ground(a,1,1.1)
 if(!f||f.y<sea||Math.abs(f.y-p.y)>2)return
 a.y=f.y
 if(!visibleAt(s,p,a)||bodyBlocked(p,a)||solid(s,a)||resolveGateMove(s,p,a,true)!==a||blockedFloor(p,a))return
 if(road&&(nearProtected(s,a,12,12)||s.ps.some(q=>!q.out&&dist(a,q)<1.2)))return
 return a
}
export function relayAllowed(s,a){
 return !!a&&(s.phase!=='撤离'||s.left>60)&&!nearProtected(s,a,32,20)&&supported(a)&&!solid(s,a)
}
function trapSafe(s,t){
 for(const a of [...gates,...s.paths.map(r=>r.to),...s.ps.map(p=>p.birth).filter(Boolean)])
  if(dist(a,close(a,t.from,t.to))<10)return false
 for(const p of s.ps)if(p.seal&&dist(p,close(p,t.from,t.to))<10)return false
 for(const d of s.doors)for(const a of d.pads||[])if(dist(a,close(a,t.from,t.to))<12)return false
 return true
}
function trapSite(s,p,d){
 const a=add(p,d,3),side={x:-d.z,z:d.x}
 const t={...a,from:add(a,side,-3),to:add(a,side,3)}
 if(!trapSafe(s,t)||s.traps.some(b=>dist(a,b)<10))return
 for(let i=-3;i<=3;i+=.5){
  const q=add(a,side,i)
  if(!supported(q)||solid(s,q)||!visibleAt(s,p,q))return
 }
 return t
}
export const nearbyTrap=(s,p)=>s.traps?.find(t=>[t.from,t.to].some(a=>dist(p,a)<=2.5&&visibleAt(s,p,a)))
export const nearbyPath=(s,p)=>s.paths?.find(t=>t.uses>0&&!t.used?.includes(p.id)&&dist(p,t.from)<=2.5&&visibleAt(s,p,t.from))
export function interactSkill(s,p){
 if(!p.h){
  const t=nearbyTrap(s,p)
  if(t){stopUse(p);p.cutting=t.id;return true}
 }
 const r=nearbyPath(s,p)
 if(!r)return false
 const cost=carrying(s,p)?2:1
 if(cost>r.uses)hint(p,'携宝需要两个通行名额')
 else if(nearProtected(s,r.to,12,12)||nearProtected(s,r.from,12,12)||!supported(r.to)||solid(s,r.to))hint(p,'折径暂不可用')
 else{
  r.uses-=cost;r.used.push(p.id)
  stopUse(p);warp(p,r.to)
  if(p.h)p.lock=Math.max(p.lock,.5)
  effect(s,'折径',r.from,r.to,.45)
 }
 return true
}

export function resetTalents(s,p){
 cancelTown(p)
 delete p.alley
 delete p.alleyView
 delete p.windowCd
 const practice=s.phase==='练习'
 // Sparring has no protected respawn pads or opening relay delay.
 Object.assign(p,{moveSerial:0,skillSerial:0,skillCd:!practice&&p.h&&p.g===4?25:0,chain:0,chainTime:0,fold:null,anchor:null,focused:false,
  resist:0,skillTime:0,veil:0,birth:practice?null:xyz(p),free:practice&&!!p.free,power:0,blinkSerial:0,
  cast:null,burst:null,pull:null,disguise:null,body:null,hiding:null,fake:null,noTrail:false,
  stepNoise:0,skillHint:'',hintTime:0,cutting:null,disarm:0})
}
export function setupTalents(s){
 delete s.boards
 Object.assign(s,{effects:[],sounds:[],paths:[],traps:[]})
 for(const p of s.ps)resetTalents(s,p)
}
export function endTalent(s,p){
 if(p.body){
  effect(s,'纸散',p,p,.5)
  const a=p.body
  warp(p,a);p.dir=a.dir;p.body=null
 }else if(p.disguise){p.disguise=null}
 else if(p.veil){
  p.fake=null;p.veil=0;p.lock=Math.max(p.lock,.6)
  effect(s,'藏锋',p,p,.6)
 }
 p.skillTime=0;p.noTrail=false
}
function endBurst(p){
 if(!p.burst)return
 p.burst=null;p.dashing=p.windRush=p.fly=p.shade=false
 p.moveSerial++
 p.warp++
 if(p.sample)p.sample.warp=p.warp
}
function fail(s,p){
 if(p.cast?.signal)s.effects=s.effects.filter(e=>e.id!==p.cast.signal)
 p.skillCd=p.cast?.kind==='移阵'?2:0;p.cast=null;hint(p,'施法中断')
}
export function interrupt(s,p){
 cancelTown(p)
 p.fold=null;p.focused=false;p.chain=p.chainTime=0
 endTalent(s,p)
 endBurst(p)
 if(p.cast)fail(s,p)
 if(p.pull){p.pull=null;p.warp++}
 stopUse(p);p.jump=null
}
// These endpoints are computed on the match host. Only an announced landing
// is sent to opponents, never the traveller's origin or an uncommitted aim.
const blinkReach=p=>[15,12,9,6,3][Math.min(4,p.chain||0)]
function foldSite(s,p,d,range){
 for(let n=range;n>=16;n-=2){
  const q=add(p,d,n)
  if(Math.abs(q.x)>limitX-2||Math.abs(q.z)>limitZ-2)continue
  const floor=ground(q,1,Infinity)
  q.y=Math.max(sea,floor?.y??sea)
  if(dist(p,q)>400||solid(s,q)||nearProtected(s,q,6,4))continue
  if(resolveGateMove(s,p,q,true)!==q)return null
  return q
 }
 return null
}
function warnFold(s,p,q){
 if(!q||solid(s,q)||nearProtected(s,q,6,4)||resolveGateMove(s,p,q,true)!==q)
  return hint(p,'落点受阻，换个方向')
 stopUse(p)
 effect(s,'缩地预警',q,q,.35)
 cast(p,'缩地',.35,q,{signal:s.uid,returning:q===p.anchor})
}
function foldAction(s,p,cmd){
 if(p.g!==4||p.body)return
 if(p.exitDoor||carrying(s,p)){p.fold=null;return hint(p,'请先离开印台并放下宝物')}
 if(cmd==='anchor'){
  if(p.fold)return
  if(!p.anchor){
   if(!supported(p)||nearProtected(s,p,6,4))return hint(p,'在门阵外落地设锚')
   p.anchor={...xyz(p),life:30};hint(p,'已设锚 · 再按返回')
  }else if(dist(p,p.anchor)>400)hint(p,'锚点超出 400 米')
  else warnFold(s,p,p.anchor)
  return
 }
 if(cmd==='foldStart'){
  if(!p.fold){stopUse(p);p.fold={time:0};p.focused=false}
  return
 }
 if(!p.fold)return
 const t=p.fold.time
 p.fold=null
 if(t<.18)return burst(s,p,facing(p))
 warnFold(s,p,foldSite(s,p,facing(p),foldRange(t)))
}
function burst(s,p,d){
 if(p.veil||p.body)return
 if(p.disguise)endTalent(s,p)
 if(p.g===4){
  const a=landing(s,p,d,blinkReach(p))
  if(!a)return hint(p,'前方没有安全落点')
  stopUse(p);effect(s,'短闪',p,a,.35);warp(p,a);p.moveSerial++;p.chain=Math.min(4,p.chain+1);p.chainTime=.85
  if(p.h)p.lock=Math.max(p.lock,.5)
 }else{
  stopUse(p)
  const duration=[.4,1.2,.48,.75][p.g]
  const speed=[ [26,32,38,42][Math.min(p.chain,3)],20,22,shadowSpeed(isNight(s.clock),true) ][p.g]
  if(p.g===0){p.chain=Math.min(3,p.chain+1);p.chainTime=1.2}
  p.burst={speed,kind:['短冲','越障','穿流','疾影'][p.g],left:duration,duration,dir:d,from:xyz(p)}
  p.dashing=p.g===0;p.fly=p.windRush=p.g===1;p.shade=p.g===3;p.warp++
  if(p.sample)p.sample.warp=p.warp
 }
 noise(s,p)
}
function moveBurst(s,p,dt){
 const b=p.burst
 while(dt>1e-8&&b.left){
  const step=Math.min(b.left,dt,.025)
  dt-=step;b.left=later(b.left,step)
  const a=add(p,b.dir,b.speed*pursuitRate(p)*step)
  const floor=ground(a,1,1)
  if(p.g===1){
   const t=b.left/b.duration
   a.y=Math.max(floor?.y??sea,b.from.y+24*t*(1-t))
   if(blockedFloor(p,a))break
  }else if(p.g===2&&p.y<sea+.2)a.y=p.y
  else if(!floor||Math.abs(floor.y-p.y)>1.1)break
  else a.y=floor.y
  if(bodyBlocked(p,a)||solid(s,a)||resolveGateMove(s,p,a,true)!==a)break
  Object.assign(p,a)
  if(dt<=1e-8&&b.left)return
 }
 endBurst(p);noise(s,p)
}
function lotusAmount(q){
 // Only the greater of close help and remote help counts. Leave one key.
 return Math.max(0,Math.min(q.hits===1?4:6,runeCount(q)-q.runes-1))
}
export function lotusTarget(s,p){
 const target=s.ps.filter(q=>!q.h&&q.seal&&!q.out&&dist(p,q)<=18&&visibleAt(s,p,q)).sort((a,b)=>dist(p,a)-dist(p,b))[0]
 if(!target)return null
 const amount=target.lotusHelp?0:Math.max(0,lotusAmount(target)-Math.floor(target.rescue*runeCount(target)))
 return {target,amount}
}
function cast(p,kind,duration,to,extra={}){
 p.cast={kind,duration,left:duration,from:xyz(p),to:xyz(to),...extra}
}
export function talent(s,p,cmd,index){
 if(p.townAction||p.pull||p.burst||p.jump||p.cast||p.seal||p.frozen||guided(p)||p.away)return
 if(cmd==='focus'){
  if(!p.body&&!p.skillTime&&!p.fold)p.focused=true
  return
 }
 if(cmd==='foldStart'||cmd==='foldRelease'||cmd==='anchor')return foldAction(s,p,cmd)
 p.focused=false
 if(p.fold)return
 const d=facing(p)
 if(cmd==='dash')return burst(s,p,d)
 if(p.skillTime)return endTalent(s,p)
 if(p.skillCd)return
 if(p.g===0){
  if(!p.h){
   if(!validProp(s,p)||carrying(s,p))return hint(p,'在平坦空处藏器，避开任务和门阵')
   cast(p,'藏器',.7,p)
  }else{
   if(s.traps.filter(t=>t.owner===p.id).length>=2)return hint(p,'场上已有两条铃索')
   const t=trapSite(s,p,d)
   if(!t)return hint(p,'前方需有 6 米空地，远离印台和重生点')
   cast(p,'铃索',1.2,t,{dir:d})
  }
 }else if(p.g===1){
  if(p.h)cast(p,'听岚',.6,add(p,d,60),{dir:d})
  else cast(p,'破阵',.35,add(p,d,14),{dir:d})
 }else if(p.g===2){
  if(p.h)cast(p,'回潮',.45,add(p,d,16),{dir:d})
  else{
   const a=lotusTarget(s,p)
   if(a){
    if(!a.amount)return hint(p,'这次牵莲无法缩短封印时间')
    cast(p,'牵莲',1.5,a.target,{target:a.target.id,seal:a.target.hits})
   }else{
    const to=add(p,d,12)
    if(!visibleAt(s,p,to))return hint(p,'水路被遮挡')
    s.effects=s.effects.filter(e=>e.kind!=='水路'||e.owner!==p.id)
    effect(s,'水路',p,to,4);s.effects.at(-1).owner=p.id
   }
  }
 }else if(p.g===3){
  if(p.h)cast(p,'藏锋',.6,p,{dir:d})
  else{
   if(carrying(s,p)||!supported(p)||p.exitDoor)return hint(p,'放下宝物，在印台外落地放出纸替')
   p.body={...xyz(p),dir:xyz(p.dir)};p.skillTime=8;p.warp++;p.sample=null
  }
 }else if(p.h){
  const a=Number.isInteger(index)&&gates[index]
  if(!relayAllowed(s,a))return hint(p,'该驿点暂不可用')
  effect(s,'移阵预警',a,a,2.2)
  cast(p,'移阵',2.2,a,{signal:s.uid})
 }else{
  if(!supported(p)||nearProtected(s,p,12,12)||s.ps.some(q=>q!==p&&!q.out&&dist(p,q)<1.2))return hint(p,'在印台、封印和人群外落地开路')
  let to
  for(let i=28;i>=8&&!to;i--)to=landing(s,p,d,i,true)
  if(!to)return hint(p,'前方 8 至 28 米内没有安全出口')
  s.paths=s.paths.filter(r=>r.owner!==p.id)
  s.paths.push({id:++s.uid,owner:p.id,from:xyz(p),to,used:[],uses:2,life:8})
 }
 if(!p.cast)p.skillSerial++
 stopUse(p);noise(s,p)
}

function control(s,q,kind,source){
 if(q.immune||q.resist||q.frozen||q.pull)return
 if(q.body){endTalent(s,q);return}
 if(kind==='回潮'){
  const dx=source.x-q.x,dz=source.z-q.z,d=Math.hypot(dx,dz)
  if(d<=6||!supported(q))return
  let to=q
  for(let n=.25;n<=Math.min(4,d-6);n+=.25){
   const a=add(q,{x:dx/d,z:dz/d},n),floor=ground(a,1,.45)
   if(!floor||Math.abs(floor.y-to.y)>.45)break
   a.y=floor.y
   if(bodyBlocked(to,a)||solid(s,a)||resolveGateMove(s,q,a,true)!==a)break
   to=a
  }
  if(to===q)return
  interrupt(s,q);q.pull={from:xyz(q),to,left:.25}
 }else{
  interrupt(s,q);q.frozen=kind==='破阵'?.8:.55
 }
 q.warp++;q.resist=6+(q.frozen||q.pull.left)
}
function shoot(s,p,c){
 const width=p.h?1:1.2
 const hits=[]
 for(const q of s.ps)if(active(q)&&q.h!==p.h&&!q.immune){
  for(const a of [q.body,q])if(a&&visibleAt(s,p,a)){
   const along=(a.x-p.x)*c.dir.x+(a.z-p.z)*c.dir.z
   if(along>=0&&along<=(p.h?16:14)&&dist(a,add(p,c.dir,along))<=width)hits.push({q,a,along})
  }
 }
 const hit=hits.sort((a,b)=>a.along-b.along)[0]
 effect(s,c.kind,p,hit?.a||c.to,.35)
 if(hit){
  if(hit.a===hit.q.body)endTalent(s,hit.q)
  control(s,hit.q,c.kind,p)
 }
}
function complete(s,p,c){
 switch(c.kind){
  case '藏器':{
   const prop=validProp(s,p)
   if(!prop)return fail(s,p)
   p.disguise=prop;p.hiding=xyz(p);p.skillTime=9
   break
  }
  case '铃索':{
   const site=trapSite(s,p,c.dir)
   if(!site)return fail(s,p)
   s.traps.push({...site,id:++s.uid,arm:1,life:45,owner:p.id})
   break
  }
  case '听岚':{
   const found=[]
   for(let i=s.sounds.length-1;i>=0&&found.length<2;i--){
    const a=s.sounds[i],d=dist(p,a)
    if(d>60||found.includes(a.source)||blockedFloor(p,a))continue
    if((a.x-p.x)*c.dir.x+(a.z-p.z)*c.dir.z>=.642788*d){
     ping(s,'听岚',a);found.push(a.source)
    }
   }
   if(!found.length)hint(p,'前方没有近期声响')
   break
  }
  case '回潮':case '破阵':shoot(s,p,c);break
  case '牵莲':{
   const q=s.ps.find(q=>q.id===c.target)
   if(!q?.seal||q.lotusHelp||lotusAmount(q)<=q.rescue*runeCount(q)){
    p.cast=null;return hint(p,'队友已获救援，未消耗牵莲')
   }
   q.lotusHelp=lotusAmount(q)/runeCount(q)
   effect(s,'牵莲',p,q,.65);break
  }
  case '藏锋':
   p.veil=p.skillTime=6;p.fake={...xyz(p),dir:c.dir};break
  case '缩地':
   if(nearProtected(s,c.to,6,4)||resolveGateMove(s,p,c.to,true)!==c.to)return fail(s,p)
   if(c.returning)p.anchor=null
   effect(s,'短闪',p,p,.35)
   warp(p,c.to);p.moveSerial++
   if(p.h)p.lock=Math.max(.5,p.lock)
   break
  case '移阵':
   if(!relayAllowed(s,c.to))return fail(s,p)
   warp(p,c.to);p.lock=Math.max(1,p.lock);p.gateCd=Math.max(p.gateCd||0,10);p.skillCd=25;break
 }
 if(c.kind!=='缩地')p.skillSerial++
 p.cast=null
}
function advanceCast(s,p,dt){
 const c=p.cast
 if(dist(p,c.from)>.32||p.away||p.frozen)return fail(s,p)
 if(c.kind==='牵莲'){
  const q=s.ps.find(q=>q.id===c.target)
  if(!q?.seal||q.hits!==c.seal){p.cast=null;return}
  if(dist(p,q)>18||!visibleAt(s,p,q))return fail(s,p)
 }
 if(!(c.left=later(c.left,dt)))complete(s,p,c)
}
function crosses(t,p){
 const a=p.sample?.warp===p.warp?p.sample:p
 const dx=(t.to.x-t.from.x)/6,dz=(t.to.z-t.from.z)/6
 const side=b=>(b.x-t.x)*dz-(b.z-t.z)*dx
 const first=side(a),last=side(p)
 const f=first*last<=0&&first!==last?first/(first-last):Math.abs(first)<Math.abs(last)?0:1
 const q=mix(a,p,f)
 return Math.abs(side(q))<=.3&&Math.abs((q.x-t.x)*dx+(q.z-t.z)*dz)<=3.25&&q.y>=t.y-.5&&q.y<=t.y+1.5
}
export function checkTraps(s){
 for(const t of s.traps){
  t.disabled=!trapSafe(s,t)
  if(t.arm||t.disabled||!t.life)continue
  const p=s.ps.find(q=>!q.h&&active(q)&&!q.immune&&crosses(t,q))
  if(!p)continue
  t.life=0;effect(s,'铃响',t,t,2,true)
  if(p.body)endTalent(s,p)
  else control(s,p,'铃索',t)
 }
 s.traps=s.traps.filter(t=>t.life)
}
export function advanceTalents(s,dt){
 for(const items of ['effects','paths','traps','sounds'])s[items]=s[items].filter(a=>(a.life=later(a.life,dt))>0&&a.uses!==0)
 for(const t of s.traps)t.arm=later(t.arm,dt)
 for(const p of s.ps){
  for(const k of ['resist','skillCd','hintTime','stepNoise','chainTime'])p[k]=later(p[k],dt)
  if(!p.chainTime)p.chain=0
  if(p.anchor&&(p.anchor.life-=dt)<=0)p.anchor=null
  if(p.away||p.frozen||!active(p)){p.fold=null;p.focused=false}
  if(p.fold&&(p.exitDoor||guided(p)))p.fold=null
  if(p.fold){
   p.fold.time=Math.min(2,p.fold.time+dt)
   p.fold.range=foldRange(p.fold.time)
  }
  if(!active(p))continue
  if(p.pull){
   const a=p.pull
   a.left=later(a.left,dt);Object.assign(p,mix(a.from,a.to,1-a.left/.25))
   if(!a.left){p.pull=null;p.warp++}
  }
  if(p.skillTime){
   p.skillTime=later(p.skillTime,dt)
   if(!p.skillTime||p.away||p.body&&dist(p,p.body)>50||p.disguise&&dist(p,p.hiding)>.15)endTalent(s,p)
   else if(p.veil){
    p.veil=p.skillTime
    const a=add(p.fake,p.fake.dir,dt*10)
    if(!solid(s,a)&&supported(a)&&!blockedByGate(s,p.fake,a))Object.assign(p.fake,a)
   }
  }
  if(p.burst&&p.frozen)endBurst(p)
  if(p.burst)moveBurst(s,p,dt)
  if(p.cast)advanceCast(s,p,dt)
  if(p.cutting){
   const t=nearbyTrap(s,p)
   if(t?.id!==p.cutting||p.frozen||p.away)stopUse(p)
   else if((p.disarm+=dt/1.2)>=1-1e-8){
    t.life=0;stopUse(p);hint(p,'铃索已拆除');effect(s,'拆铃',t,t,.4)
   }
  }
  if(!p.h&&!p.stepNoise&&p.sample?.warp===p.warp){
   const landed=p.sample.y>p.y+.1&&supported(p,.12)
   if(landed||p.fast&&dist(p,p.sample)>.02){noise(s,p);p.stepNoise=.35}
  }
  p.noTrail=!!(p.disguise||p.veil||!p.h&&s.effects.some(e=>e.kind==='水路'&&dist(p,close(p,e.from,e.to))<=1.5))
 }
}
export function hunterChoice(s,p,target,aim){
 if(p.cast||p.burst||p.pull||p.frozen||p.jump)return
 const gap=target?dist(p,target):Infinity
 if(p.veil){if(target)endTalent(s,p);return}
 // Keep swimming at full speed. Horizontal bursts miss high targets,
 // and casting a scan or hiding mid-pursuit needlessly stops the chase.
 if(p.g===2&&p.y<sea||target&&Math.abs(target.y-p.y)>4||p.fly)return
 if(!p.skillCd&&!(p.nextTactic>s.t)){
  p.nextTactic=s.t+(p.g===2?.4:4)
  if(p.g===0&&gap>12)talent(s,p,'talent')
  if(p.g===1&&!target&&!aim&&s.t>5)talent(s,p,'talent')
  if(p.g===2&&gap>7&&gap<16&&supported(target)&&visibleAt(s,p,target))talent(s,p,'talent')
  if(p.g===3&&!target&&p.seek&&!aim&&dist(p,p.seek)<8)talent(s,p,'talent')
  if(p.g===4&&p.dest&&gap>40){
   const i=gates.findIndex(a=>relayAllowed(s,a)&&dist(a,p.dest)+75<dist(p,p.dest))
   if(i>=0)talent(s,p,'talent',i)
  }
 }
 if(!p.cast&&!p.shade&&target&&gap>10&&gap<36&&visibleAt(s,p,target)&&!(p.nextRush>s.t)){
  talent(s,p,'dash');p.nextRush=s.t+1.5
 }
}
