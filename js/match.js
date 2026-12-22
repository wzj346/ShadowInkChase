import {regions,sweepMove,v,pushOut,ground,nodes,route,nearest as nearNode} from './terrain.js'
import {speedFor,isNight,PURSUIT_RANGE} from './speed.js'
import {charms,owns,duplicate,scatterCharms,retireCharm,refillCharms,expireCharms,BIND_SECONDS} from './charms.js'
export {charms} from './charms.js'
import {stepRunners} from './runner-ai.js'
import {patrolStart} from './opening.js'
import {patrol,walkPatrol,huntTarget,huntPlan,followHunt,assignHunters} from './hunter-ai.js'
import {beginSeal,clearSeal,answerRune,advanceSeal,rescueFraction} from './rescue.js'
import {visibleJobs,visibleDoors} from './balance-intel.js'
import {advanceTown,alleySpot,townOption,useTown} from './town.js'
import {arenaVision as arena,sees,knownEnemies,updateVision,skillView,clearTerrain} from './vision.js'
import {chooseExitGates,exitGate,gatePoint,exitPad,PAD_RADIUS,nearestPad,blockedByGate,resolveGateMove,gateWaypoint} from './exit-gate.js'
import {setupTalents,resetTalents,advanceTalents,checkTraps,talent,endTalent,interrupt,interactSkill,effect,pulse,hunterChoice} from './talents.js'
import {landY,sea,limitX,limitZ,worldRatio} from './frontier.js'
export const gifts=['御金','御风','御水','遁影','空间']
export const colors=['#e7b346','#6adcb3','#56bef6','#bd87ee','#d88753']
export const spots=regions.map(([id,x,y,z,r,name])=>{
  const a=v(x+3,y,z+3);pushOut(a,1)
  return {id,name,x:a.x,y,z:a.z}
})
const land=spots.filter(a=>a.y>=sea)
export const gates=land.filter(a=>'teaHill cloud port rain'.split(' ').includes(a.id))
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
// Only hunter practice owns a stream. Rendering, audio and other matches
// cannot consume its draws. Existing online and solo games keep their RNG.
function random(s){
 if(!s?.practiceSeed)return Math.random()
 let x=s.randomState=(s.randomState+0x6d2b79f5)>>>0
 x=Math.imul(x^(x>>>15),x|1)
 x^=x+Math.imul(x^(x>>>7),x|61)
 return ((x^(x>>>14))>>>0)/4294967296
}
const pick=(s,a)=>a[Math.floor(random(s)*a.length)]
const drawRune=s=>pick(s,[1,2,3])
const shuffle=(s,a)=>a.map(x=>[random(s),x]).sort((a,b)=>a[0]-b[0]).map(t=>t[1])
const pos=a=>({x:a.x,y:a.y,z:a.z})
// Some starting sites admit a pair but no triple. Sample whole sets instead of
// weakening the separation rule when a greedy first pick leads to a dead end.
const EXIT_SPACING=245
const exitPairs=[],exitTriples=[]
for(let i=0;i<land.length;i++)for(let j=i+1;j<land.length;j++){
 const a=land[i],b=land[j]
 if(dist(a,b)<=EXIT_SPACING)continue
 exitPairs.push([a,b])
 for(let k=j+1;k<land.length;k++){
  const c=land[k]
  if(dist(a,c)>EXIT_SPACING&&dist(b,c)>EXIT_SPACING)exitTriples.push([a,b,c])
 }
}
export const names='寻墨归源 海底寻珠 雪山问道 灵兽寻踪 山河留影 遗迹寻宝 山河补卷 星辰归位 五行归阵 古钟回响 墨迹复原 八卦玄机 飞鸿传书 灵珠归海 古卷归藏 天灯引路 仙酿远送 镇山之宝 双生共鸣 阴阳相合 隔岸传音 同心引墨 双钥开门 风水相济 三才归位 千灯祈愿 古阵重启 镇守灵泉 山河共绘 万灵归宗 极光之约 龙宫秘宝 天外陨星 墨海封印 登天之路 山河大典'.split(' ')
export const active=p=>!p.out&&!p.seal
export const exploring=s=>s?.phase==='探索'
export const playing=s=>exploring(s)||['练习','常规','撤离'].includes(s.phase)
export const instantTravel=s=>exploring(s)||s.phase==='练习'
export const enemies=(s,p)=>s.ps.filter(q=>p.h!==q.h&&active(q))
export function warp(p,a){Object.assign(p,pos(a));p.warp++;p.jump=null;p.fold=null;p.focused=false;p.fly=p.lotus=p.dashing=p.shade=p.windRush=p.attached=false;p.sample=null;p.aim=null}
export function create(users,ai=1,hard=false,practiceSeed=0){
 const s=practiceSeed?{practiceSeed,randomState:practiceSeed}:{}
 const ps=[...users,...Array.from({length:ai},(_,i)=>({id:'@ai'+i,name:'墨卫'+(i+1),ai:true,h:true}))].map((u,i)=>({...u,...pos(land.find(a=>a.id==='town')),h:!!u.h,x:nodes.town.p.x+3+i*.55,g:i%5,warp:1,hits:0,cd:0,immune:0,lock:0,seal:0,exit:0,score:0,saves:0,assist:0,hunts:0,blocks:0,guard:0,chase:0,finalHits:0,temper:pick(s,['巡逻','追猎','拦截','侦察','伏击']),dir:{x:0,y:0,z:1}}))
 const n=ps.filter(p=>!p.h).length
 return {seed:practiceSeed||Math.floor(Math.random()*10000),ps,n,hard,phase:'练习',left:120,t:0,clock:random(s)*1200,...s,limit:n===1?35:n*30,target:n*60,red:0,green:0,jobs:[],doors:[],marks:[],pause:0,bank:300,events:[],uid:0,loot:[],refills:[],pulse:0,noticeTime:0}
}
// Prefer a clear landing beside a friend on the same level, even on stacked islands.
function beside(friend,others){
 const angle=Math.atan2(friend.dir.x,friend.dir.z)+Math.PI/2
 for(const r of [2.2,3.6])for(const step of [0,4,2,6,1,3,5,7]){
  const a=angle+step*Math.PI/4
  const dest=v(friend.x+Math.sin(a)*r,friend.y,friend.z+Math.cos(a)*r)
  pushOut(dest)
  const floor=ground(dest,1,.6)
  if(!floor||Math.abs(floor.y-friend.y)>.6)continue
  dest.y=floor.y
  if(dist(dest,friend)>4||!clearLine(friend,dest)||others.some(q=>dist(q,dest)<1.7))continue
  return dest
 }
 return friend
}
// Adding a visitor must not reset other travellers' positions or the sky.
export function exploreRoom(ids,previous){
 const world=create(ids.map(id=>({id,name:id})),0)
 const existing=exploring(previous)?previous.ps.filter(q=>ids.includes(q.id)):[]
 const s=exploring(previous)?previous:world
 s.phase='探索';s.left=0;s.n=ids.length
 const town=spots.find(a=>a.id==='town')
 s.ps=world.ps.map(p=>{
  const old=existing.find(q=>q.id===p.id)
  if(old)return old
  const origin={...town,dir:p.dir}
  Object.assign(p,pos(existing.some(q=>dist(q,town)<1.7)?beside(origin,existing):town))
  existing.push(p)
  return p
 })
 s.marks=s.marks.filter(m=>ids.includes(m.id))
 return s
}
function phase(s,key,left){s.phase=key;s.left=left;s.t=0}
function resolveConflicts(s){
 let conflict=false
 for(const h of [false,true]){
  const group=shuffle(s,s.ps.filter(p=>!p.ai&&p.h===h&&!p.away))
  const claimed=new Set(),waiting=[]
  for(const p of group){
   if(claimed.has(p.g))waiting.push(p)
   else claimed.add(p.g)
  }
  const missing=[0,1,2,3,4].filter(g=>!claimed.has(g))
  for(const p of waiting.slice(0,missing.length)){
   p.ready=false;p.g=missing.pop();conflict=true
  }
 }
 if(conflict){s.retry=true;s.left=10}
 return conflict
}
function assign(s){
 for(const h of [false,true]){
  // The runner draft is final before the automatic hunters are assigned.
  if(h&&s.arena&&s.ps.some(p=>p.ai&&p.h)){
   assignHunters(s,()=>random(s))
   continue
  }
  const team=shuffle(s,s.ps.filter(p=>p.h===h)).sort((a,b)=>Number(!!a.ai)-Number(!!b.ai)),used=new Set(team.filter(p=>!p.ai).map(p=>p.g))
  const passed=new Set()
  for(const p of team){
   if(used.size<5&&(passed.has(p.g)||p.ai&&used.has(p.g)))p.g=pick(s,[0,1,2,3,4].filter(g=>!used.has(g)))
   passed.add(p.g);used.add(p.g)
  }
 }
}
// Keep a match's objectives near each other, without restricting travel.
export function activityZone(count,s){
 const size=worldRatio*(count<=3?500:count<=5?900:count<=8?1400:Infinity)
 const candidates=shuffle(s,land).map(c=>land.filter(a=>Math.max(Math.abs(a.x-c.x),Math.abs(a.z-c.z))<=size/2))
 const pool=candidates.find(list=>list.length>=count+3)||candidates.sort((a,b)=>b.length-a.length)[0]
 return pool.map(a=>a.id)
}
const zone=s=>s.zone?land.filter(a=>s.zone.includes(a.id)):land
function spawnRules(s,p,again=false){
 const count=s.ps.length,k=count<=3?0:count<=5?1:count<=8?2:3
 const opp=s.ps.filter(q=>q.h!==p.h&&!q.out&&(again||q.spawned))
 const mates=s.ps.filter(q=>q!==p&&q.h===p.h&&q.spawned&&!q.out)
 const valid=a=>opp.every(q=>dist(a,q)>=(again?100:[200,150,120,100][k]))&&(again?dist(p,a)>=80:mates.every(q=>dist(a,q)>=[50,40,30,20][k]))
 return {valid,mates}
}
export function spawn(s,p,again=false){
 const {valid,mates}=spawnRules(s,p,again)
 const local=shuffle(s,zone(s)).filter(valid)
 const options=local.length?local:shuffle(s,land).filter(valid)
 const near=options.filter(a=>[...mates,...s.jobs].some(q=>dist(a,q)<80))
 const a=pick(s,again&&near.length?near:options)
 clearSeal(p)
 if(!a){p.seal=.5;return false}
 if(s.arena){p.birth=pos(a);p.exitPad=null}
 warp(p,a);p.exit=0;p.exitDoor=null;p.spawned=true;p.frozen=p.reveal=0;p.immune=p.h?0:again?5:10;p.dest=null;p.seek=null;release(p)
 if(s.bind?.[+p.h])p.frozen=s.bind[+p.h]
 return true
}
const jobKinds=[
 [30,31,32,33,34,35], // special
 Array.from({length:18},(_,i)=>i),[18,19,20,21,22,23],[24,25,26,27,28],[29]
]
const fixedSites={1:'coral',2:'snow',30:'aurora',31:'palace'}
const ascent=['snow','temple','sword'].map(id=>land.find(a=>a.id===id))
const delivery=i=>i>=12&&i<=17||i===31
function job(s,at,slot=s.jobs.length+1){
 const live=s.ps.filter(p=>!p.h&&!p.out).length,r=random(s)
 const size=r<.6?1:r<.85?2:r<.95?3:4
 const kind=size>live||!s.jobs.some(j=>j.need===1)?1:size
 const special=!at&&random(s)<(s.red/s.limit>s.green/s.target ? .15 : .06)
 const need=kind===4?live:kind,d=Math.floor(random(s)*3)
 // Reserve delivery points, remaining waypoints and the pickup where a lost
 // package can return. Never relocate a named landmark to resolve a conflict.
 const taken=new Set(s.jobs.flatMap(j=>[j.id,j.origin?.id,j.to?.id,...(j.route||[]).map(a=>a.id)]))
 // Reserve one distinct site per outstanding job before allocating routes.
 const local=zone(s).filter(a=>!taken.has(a.id))
 const free=local.length?local:land.filter(a=>!taken.has(a.id))
 const spare=free.length-Math.max(1,s.n+2-s.jobs.length)
 const base=at?free.sort((a,b)=>dist(a,at)-dist(b,at))[0]:pick(s,free)
 const destinations=free.filter(b=>gates.every(g=>dist(g,b)>=[80,150,250][d]))
 const i=pick(s,jobKinds[special?0:kind].filter(k=>{
  if(fixedSites[k]&&(taken.has(fixedSites[k])||s.zone&&s.ps.length<9&&!s.zone.includes(fixedSites[k])))return false
  if(delivery(k)&&spare<1)return false
  if((k===33||k===34)&&spare<3)return false
  if(k===34&&ascent.some(a=>!free.includes(a)||a===base))return false
  return !delivery(k)||destinations.some(b=>b.id!==(fixedSites[k]||base.id))
 }))
 const a=fixedSites[i]?spots.find(x=>x.id===fixedSites[i]):base
 const puzzle=i>=6&&i<12
 const j={...a,kind:i,uid:++s.uid,title:names[i],need,points:special?40+10*d:[[5,10,15],[15,20,30],[25,35,45],[35,50,65]][kind-1][d],cargo:delivery(i),progress:0,origin:a,born:s.t,idle:0,special,seconds:2+d*2,code:puzzle?Array.from({length:d+3},()=>pick(s,['1','2','3'])).join(''):null}
 if(j.cargo)j.to=pick(s,destinations.filter(b=>b.id!==a.id))
 if(i===34)j.route=ascent.slice()
 else if(i===33)j.route=shuffle(s,free.filter(b=>b!==a)).slice(0,3)
 else if([0,1,3,5,19,22,24,25,26,28].includes(i))j.route=[6,-6].map(dx=>({...a,x:a.x+dx,z:a.z-2}))
 if(j.route){j.stage=0;j.seconds=1.4}
 // Keep map numbers stable when another objective is replaced. Commands
 // still use the unique uid, so a stale click cannot select its successor.
 j.slot=slot
 s.jobs.push(j)
}
const duration=count=>(count<=3?10:count<=5?15:count<=8?20:25)*60
export function start(s){
 const count=s.ps.length
 s.zone=activityZone(count,s)
 phase(s,'常规',duration(count))
 s.events=[.43,...(random(s)<.5?[.74]:[])].map((f,i)=>({t:s.left*f,title:i?'万墨归寂':pick(s,['灵阵共鸣','墨潮涌动'])}))
 for(const p of s.ps)Object.assign(p,{spawned:false,cd:0,lock:0,jump:null,ready:false,markCd:0,frozen:0,reveal:0})
 for(let i=0;i<32;i++){
  s.ps.forEach(p=>p.spawned=false)
  if(shuffle(s,s.ps).every(p=>spawn(s,p)))break
 }
 const runners=s.ps.filter(p=>!p.h)
 for(const p of runners)job(s,p)
 job(s,runners[0]);job(s,runners[0])
 if(s.arena&&count-runners.length===1){
  const h=s.ps.find(p=>p.h)
  const eligible=zone(s).filter(spawnRules(s,h).valid)
  const site=patrolStart(h,eligible,s.jobs,runners)
  Object.assign(h,pos(site))
  h.birth=pos(site)
 }
 scatter(s)
 if(s.arena)setupTalents(s)
}
export const clearLine=clearTerrain
// Coordinates are feet. Compare centres at identical vertical offsets.
export function airborne(p){
 if(p.y<=sea+.25)return false
 const support=ground(p,1,.2)
 return p.y-Math.max(sea,landY(p.x,p.z),support?.y??-Infinity)>(p.fly?.3:2.5)
}
export const GROUND_RADIUS=4,AIR_RADIUS=6
export function radius(p){
 if(p.shade||p.dashing)return 3
 if(p.windRush)return 4
 if(p.g===2&&p.y<sea-.85)return 5
 return airborne(p)?AIR_RADIUS:GROUND_RADIUS
}
export const canCatch=p=>p.h&&active(p)&&!p.cd&&!p.lock&&!p.frozen&&!p.attached&&!p.jump&&!p.veil&&!p.cast&&!p.townAction
// During a fast fly-by, check closest relative approach between samples.
// Warp, immunity, cooldown and disabled states explicitly break the sweep.
function contact(s,p,q,r){
 if(dist(p,q)<=r&&clearLine(p,q)&&!blockedByGate(s,p,q))return true
 const a=p.sample,b=q.sample
 if(!a?.can||!b?.valid||a.warp!==p.warp||b.warp!==q.warp)return false
 const start=v().subVectors(a,b),delta=v().subVectors(p,q).sub(start)
 const t=-start.dot(delta)/delta.lengthSq()
 if(!(t>0&&t<1))return false
 const h=v().lerpVectors(a,p,t),u=v().lerpVectors(b,q,t)
 return dist(h,u)<=Math.min(r,a.radius)&&clearLine(h,u)&&!blockedByGate(s,h,u)
}
// The roster is fixed during play. Mirror each charge on the existing
// teammate fields so HUD, AI and standby agree. Clear all copies before
// evaluating the next actor, including simultaneous contacts in one tick.
function setTeamCharm(s,p,slot,value){
 for(const q of s.ps)if(q.h===p.h)q[slot]=value
}
function strike(s,p){
 if(!canCatch(p))return
 const r=radius(p)
 const targets=enemies(s,p).filter(q=>!q.immune&&!q.practiceDone)
 const real=q=>q.body||q
 const q=targets.filter(q=>contact(s,p,real(q),r)).sort((a,b)=>dist(real(a),p)-dist(real(b),p))[0]
 if(!q&&arena(s)){
  const decoy=targets.find(a=>a.body&&contact(s,p,a,r))
  if(decoy){endTalent(s,decoy);p.lock=.4}
 }
 if(!q)return
 if(q.body)endTalent(s,q)
 const shield=q.shield,renew=p.renew
 p.cd=p.free||renew&&!shield?0:5
 if(renew)setTeamCharm(s,p,'renew',false)
 if(shield){
  setTeamCharm(s,q,'shield',false)
  if(!renew){
   q.immune=q.shieldTime=2
   announce(s,q.name+' 的护身符挡下抓捕 · 保护 2 秒')
   return
  }
  announce(s,p.name+' 的回元符抵消护身符 · 正常冷却')
 }else if(renew)announce(s,p.name+' 的回元符生效 · 抓捕已就绪')
 if(s.phase==='练习'){
  if(arena(s)){
   interrupt(s,q)
   resetPracticeExit(q)
  }
  q.immune=2;s.practiceHit={t:s.t,who:p.name,target:q.name};return
 }
 const interaction=interactionTarget(s,q)
 p.hunts++;if(s.phase==='撤离')p.finalHits++
 if(q.use||q.exitDoor)p.guard++
 for(const a of s.ps)if(a.h&&a!==p&&dist(a,q)<20)a.assist++
 if(q.fast||q.exitDoor)p.blocks++
 if(arena(s))interrupt(s,q)
 q.hits++;q.exit=0;q.exitDoor=null;q.jump=null;q.aim=null
 if(s.phase==='常规')s.red+=[20,15,10][q.hits-1]||0
 if(s.phase==='撤离'||q.hits>=3)q.out='淘汰'
 else {
  if(airborne(q)){
   const floor=ground(q,1,.1)
   q.y=Math.max(landY(q.x,q.z),floor?.y??sea,sea);q.warp++
  }
  beginSeal(s,q,drawRune)
 }
 for(const j of s.jobs){
  const participating=interaction===j&&(q.use||j.code)&&j.people?.includes(q.id)
  if(j.owner!==q.id&&!participating)continue
  j.progress=j.need>1?j.progress/2:0
  if(j.owner===q.id){j.owner=null;Object.assign(j,j.origin)}
 }
 release(q)
}
export function openGate(s,g){
 if(s.phase!=='撤离'||s.left>120)return true
 return s.left>60&&s.kept.includes(g.id)
}
export const markLabels=s=>exploring(s)?['集合','等一等','看这里','一起拍照','跟随我']:['集合','危险','协作','发现敌人','跟随我']
// Jobs have numeric uids, players have string ids. Only this key is stored in
// a snapshot, never a reference to another player or a mutable job object.
const targetKey=a=>a?.uid??a?.id
function release(p){p.use=false;p.useTarget=null;if(p.cutting){p.disarm=0;p.cutting=null}}
export function interactionTarget(s,p){
 if(s.phase!=='常规'||!p||p.h||!active(p)||p.away||p.frozen||p.body||p.burst||p.cast||p.pull||p.cutting||p.disguise||p.townAction)return
 const carried=s.jobs.find(j=>j.owner===p.id)
 const reachable=q=>!arena(s)||clearLine(p,q)&&!blockedByGate(s,p,q)
 const jobs=(carried?[carried]:s.jobs).filter(j=>
  (!j.owner||j.owner===p.id||j.need>1)&&dist(p,j)<5&&reachable(j))
 const rescues=s.ps.filter(q=>!q.h&&q.seal&&dist(p,q)<4&&reachable(q))
 const nearest=(a,b)=>dist(p,a)-dist(p,b)
 if(p.use&&p.useTarget!=null){
  const held=rescues.find(q=>q.id===p.useTarget)||jobs.find(j=>j.uid===p.useTarget)
  if(held)return held
 }
 const tracked=p.tracked!=null&&jobs.find(j=>j.uid===p.tracked)
 return rescues.sort(nearest)[0]||tracked||jobs.sort(nearest)[0]
}
function facing(p,j){
 const d=dist(p,j)
 return j.kind!==4||d<=1||((j.x-p.x)*p.dir.x+(j.z-p.z)*p.dir.z)/d>=.6
}
export function act(s,p,cmd,arg){
 // Key-up and window blur can arrive while paused.
 if(p&&cmd==='foldCancel'){p.fold=null;return}
 if(p&&cmd==='focus'&&!arg){p.focused=false;return}
 if(p&&cmd==='use'&&!arg){release(p);return}
 if(!p||p.out||s.pause||p.townAction)return
 if(s.phase==='选角'&&cmd==='choose'&&gifts[arg]&&!p.ready){p.g=arg;p.ready=true;return}
 if(!playing(s))return
 if(s.phase==='练习'&&arena(s)){
  if(p.away)return
  if(cmd==='ready'){p.ready=true;return}
  if(cmd==='choose'||cmd==='switch'){
   if(cmd==='switch')changePractice(s,p,!p.h,p.g)
   else if(Number.isInteger(arg)&&gifts[arg]&&arg!==p.g)changePractice(s,p,p.h,arg)
   return
  }
  if(cmd==='free'){p.free=!p.free;practiceCooldowns(p);return}
  if(cmd==='jump'||cmd==='gatePractice'||cmd==='alleyPractice'){
   const gate=cmd==='gatePractice',door=s.doors[0]
   const alley=cmd==='alleyPractice'
   if(p.seal||p.frozen||p.burst||p.pull||p.cast)return
   if(p.body){p.skillHint='请先收回纸替';p.hintTime=2;return}
   const a=alley?alleySpot(s,p):gate?door&&gatePoint(door,-8,12):Number.isInteger(arg)&&spots[arg]
   if(!a)return
   if(!alley)delete p.alley
   interrupt(s,p);resetPracticeExit(p);practiceCooldowns(p)
   warp(p,a.id==='town'?practiceSpot(s.ps.indexOf(p)):a)
   if(alley){p.dir={x:0,y:0,z:p.alley===2?1:-1};p.alleyView=p.warp}
   else if(gate){p.dir={x:-door.nx,y:0,z:-door.nz};p.gateView=p.warp}
   else delete p.gateView
   return
  }
 }else if(instantTravel(s)){
  if(cmd==='choose'&&Number.isInteger(arg)&&gifts[arg])p.g=arg
  if(cmd==='jump'&&Number.isInteger(arg)&&spots[arg])warp(p,spots[arg])
 }
 if(exploring(s)){
  if(cmd==='visit'){
   const friend=s.ps.find(q=>q.id===arg&&q!==p)
   if(friend)warp(p,beside(friend,s.ps.filter(q=>q!==p)))
  }
  if(cmd!=='mark')return
 }
 if(s.phase==='练习'&&!arena(s)){
  if(cmd==='ready')p.ready=true
  if(cmd==='switch'){p.h=!p.h;p.cd=0}
  if(cmd==='free'){p.free=!p.free;p.cd=0}
 }
 if(cmd==='rune'&&p.seal){
  if(!p.away)answerRune(p,arg)
  return
 }
 if(p.seal&&cmd!=='mark')return
 if(p.away||p.frozen)return
 if(arena(s)){
  if(cmd==='blink'||cmd==='skill')return
  if(['dash','talent','foldStart','foldRelease','foldCancel','focus','anchor'].includes(cmd)){
   talent(s,p,cmd,arg)
   if(s.phase==='练习')practiceCooldowns(p)
   return
  }
  if(p.body||p.cast||p.burst||p.pull||p.fold)return
  if(p.disguise&&['use','glyph','jump'].includes(cmd))endTalent(s,p)
  if(cmd==='use'&&!p.jump&&interactSkill(s,p))return
  if(cmd==='use'&&!p.use&&!interactionTarget(s,p)){
   const option=townOption(s,p)
   if(option){useTown(s,p,option);return}
  }
 }
 if(cmd==='track'&&!p.h&&Number.isInteger(arg)&&visibleJobs(s,p).some(j=>j.uid===arg))p.tracked=arg
 if(cmd==='use'&&!p.use){
  p.useTarget=targetKey(interactionTarget(s,p))
  p.use=true
 }
 if(cmd==='glyph'){
  const j=interactionTarget(s,p)
  if(!j?.code||j.progress>=.99999)return
  j.progress=arg==j.code[Math.round(j.progress*j.code.length)]?j.progress+1/j.code.length:0
  j.people=j.progress?[p.id]:[]
 }
 if(cmd==='skill')p.power=1
 // Break the motion sweep on every teleport. Only auto-capture is delayed.
 if(cmd==='blink'){p.sample=null;p.lock=Math.max(p.lock,.5)}
 if(cmd==='jump'&&!instantTravel(s)&&!p.gateCd&&!p.jump){
  const from=gates.find(g=>dist(g,p)<6&&openGate(s,g)),to=gates[arg]
  if(from&&to&&from!==to&&openGate(s,to))p.jump={from,to,time:s.jobs.some(j=>j.owner===p.id)?5:3}
 }
 if(cmd==='mark'&&!p.markCd){
  const a=Number.isInteger(arg?.spot)?spots[arg.spot]:null
  const target=(arena(s)?knownEnemies(s,p).filter(q=>sees(s,p,q)):enemies(s,p)).find(q=>dist(p,q)<90&&clearLine(p,q)&&((q.x-p.x)*p.dir.x+(q.y-p.y)*p.dir.y+(q.z-p.z)*p.dir.z)/dist(p,q)>.972)
  const label=p.seal?'求救':markLabels(s)[arg?.kind]||'集合'
  const enemy=!a&&target&&['集合','发现敌人'].includes(label)?target:null
  if(enemy)enemy.alert=2
  const existing=s.marks.filter(m=>m.id===p.id)
  if(existing.length>=3)s.marks.splice(s.marks.indexOf(existing[0]),1)
  s.marks.push({...pos(p.seal?p:a||enemy||p),h:p.h,id:p.id,label:enemy?'发现敌人':label,track:arena(s)?undefined:enemy?.id,life:arena(s)&&(enemy||label==='发现敌人')?3:enemy?5:label==='危险'?10:label==='发现敌人'?5:label==='求救'?15:30})
  p.markTimes=(p.markTimes||[]).filter(t=>t>s.t-5)
  p.markTimes.push(s.t);p.markCd=p.seal?10:p.markTimes.length>=3?5:1
 }
}

function drop(s,site){
 const bases=shuffle(s,land.filter(a=>!s.loot.some(x=>x.site===a.id)))
 for(const a of site?[site]:bases){
  const spec=regions.find(r=>r[0]===a.id)
  for(let k=0;k<10;k++){
   const f=random(s)*Math.PI*2,r=spec[4]*(.53+.23*random(s))
   const p=v(spec[1]+Math.cos(f)*r,a.y,spec[3]+Math.sin(f)*r)
   pushOut(p,1)
   if(!ground(p,1,.4)||dist(p,a)<5||s.ps.some(q=>!q.out&&dist(q,p)<4))continue
   s.loot.push({...pos(p),site:a.id,uid:++s.uid,type:s.arena?0:Math.floor(random(s)*3),ttl:75+random(s)*45})
   return
  }
 }
 s.refills.push(2)
}
function scatter(s){
 if(s.arena)return scatterCharms(s,()=>random(s))
 // Stratify across the world so a single valley cannot contain every charm.
 for(const a of shuffle(s,land).slice(0,16))drop(s,a)
}
function announce(s,text){
 s.notice=text;s.noticeTime=2.5
}
function playCharms(s,dt){
 const rng=()=>random(s)
 refillCharms(s,dt,rng)
 s.noticeTime=remaining(s.noticeTime,dt)
 for(const team of [0,1]){
  s.bind[team]=remaining(s.bind[team],dt)
  s.mist[team]=remaining(s.mist[team],dt)
 }
 for(const a of [...s.loot]){
  const c=charms[a.type]
  const taker=s.ps.filter(p=>active(p)&&!p.away&&!p.body&&!p.disguise&&!p.frozen&&!duplicate(p,c)&&
   dist(p,a)<2.6&&clearLine(p,a)&&!blockedByGate(s,p,a))
   .sort((p,q)=>dist(p,a)-dist(q,a))[0]
  if(!taker)continue
  const side=+taker.h
  if(c.effect==='bind'&&s.bind[1-side])continue
  retireCharm(s,a,rng)
  if(!owns(taker,c)){
   announce(s,taker.name+' 摧毁了'+c.name)
  }else if(c.slot){
   setTeamCharm(s,taker,c.slot,true)
   announce(s,taker.name+' 为全队拾取了'+c.name+' · 共用一次')
  }else if(c.effect==='mist'){
   s.mist[side]=15
   announce(s,taker.name+' 使用隐墨符 · 全队隐去地图标记 15 秒')
  }else{
   s.bind[1-side]=BIND_SECONDS
   for(const p of s.ps)if(active(p)&&p.h!==taker.h){
    interrupt(s,p);release(p)
    p.frozen=Math.max(BIND_SECONDS,p.frozen||0);p.aim=null;p.fast=false
    p.warp++;p.sample=null
   }
   announce(s,taker.name+' 使用封灵符 · 敌方定身 '+BIND_SECONDS+' 秒')
  }
 }
 expireCharms(s,dt,rng)
}
function updateLoot(s,dt){
 if(s.arena&&s.lootBlocks)return playCharms(s,dt)
 s.refills=s.refills.map(t=>t-dt)
 const due=s.refills.filter(t=>t<=0).length
 s.refills=s.refills.filter(t=>t>0)
 for(let i=0;i<due;i++)s.phase==='练习'?practiceCharm(s):drop(s)
 s.pulse=Math.max(0,s.pulse-dt)
 s.noticeTime=Math.max(0,s.noticeTime-dt)
 for(const a of [...s.loot]){
  const charm=charms[a.type]
  const expired=(a.ttl-=dt)<=0
  const player=!expired&&s.ps.filter(p=>active(p)&&!p.body&&!p.disguise&&!p.frozen&&(!s.pulse||p.h!==charm.hunterOwned)&&dist(a,p)<2.6&&clearLine(a,p)&&!blockedByGate(s,a,p))
   .sort((p,q)=>dist(p,a)-dist(q,a))[0]
  const use=player&&player.h===charm.hunterOwned
  if(!expired&&!player)continue
  s.loot.splice(s.loot.indexOf(a),1)
  s.refills.push(s.phase==='练习'?5:15+random(s)*20)
  if(!player)continue
  s.noticeTime=2.5
  if(!use){
   s.notice=player.name+' 摧毁了'+(charm.hunterOwned?'抓捕方':'逃跑方')+'的'+charm.name
   continue
  }
  s.pulse=2.5
  if(arena(s)){s.notice='照影符 · 探查附近 35 米';pulse(s,player);continue}
  s.notice=player.name+' 使用了'+charm.name+' · '+charm.hint
  for(const q of s.ps){
   if(!active(q)||q.immune||q.h===player.h)continue
   if(charm.effect==='reveal')q.reveal=6
   else{
    q.frozen=2;q.jump=null;q.aim=null;release(q);q.dashing=false
   }
  }
 }
}

// Preserve the easier first solo game. A group of hunters must not all
// converge on the same door. The simulation override never enters a snapshot.
export const guardsNearestExit=(hunters,runners,hard)=>hunters===1&&(runners===3||runners===1&&hard)
const localDefence=(s,p)=>p.ai&&guardsNearestExit(s.ps.length-s.n,s.n,s.hard)
function bot(s,p,dt,guard){
 if(p.townAction||p.burst||p.pull||p.cast||p.disguise)return
 const smart=arena(s)&&p.ai&&p.h&&!s.tutorial&&s.phase!=='练习'
 let aim
 const patrolJobs=s.arena&&p.ai&&p.h&&s.phase==='常规'
 const nearest=(arena(s)?knownEnemies(s,p):enemies(s,p)).sort((a,b)=>dist(a,p)-dist(b,p))
 if(!p.h){
  const a=nearest[0]
  if(a&&dist(a,p)<35)p.dest={x:p.x*2-a.x,y:p.y,z:p.z*2-a.z}
 }else{
  const candidates=nearest.filter(a=>!a.immune&&(arena(s)||a.reveal||dist(a,p)<(s.hard?135:85)&&clearLine(p,a)))
  const target=smart?huntTarget(s,p,candidates):candidates.sort((a,b)=>s.hard?b.hits-a.hits:0)[0]
  if(smart)aim=huntPlan(s,p,target,dt)
  else{
   if(target){
    const lead=p.temper==='拦截'&&target.fast&&target.dir?2:0
    p.seek={...pos(target),life:arena(s)?2:s.hard?15:5}
    if(lead){p.seek.x+=lead*target.dir.x;p.seek.z+=lead*target.dir.z}
    p.dir=pos(v().subVectors(target,p).normalize())
   }
   if(p.seek&&(p.seek.life-=dt)<=0)p.seek=null
  }
  if(arena(s)&&!target&&!p.seek&&!aim){
   const signal=skillView(s,p).effects.find(e=>['铃响','听岚','照影','门铃'].includes(e.kind)&&e.id!==(p.signal||0))
   if(signal){
    p.signal=signal.id
    p.seek={...pos(signal.to),life:Math.min(8,1+dist(signal.to,p)/16)}
   }
  }
  const doors=s.phase==='撤离'?visibleDoors(s,p):null
  const defend=doors?.length&&guard(s,p)
  if(defend&&!p.seenDoors){
   // Replan only once the signal is public. A live chase still takes priority.
   p.dest=null;p.path=null;p.seenDoors=true
  }
  if(smart&&aim){
   p.dest=target?null:pos(aim);p.until=s.t
  }else if(patrolJobs)patrol(s,p)
  else if(!p.dest||dist(p,p.dest)<5||p.until<s.t){
   const goals=doors||visibleJobs(s,p)
   const post=s.hard&&p.temper==='伏击'&&s.ps.find(x=>x.seal&&(!arena(s)||sees(s,p,x)))
   const mark=s.marks.find(m=>m.h)
   const power=!smart&&s.loot.find(x=>charms[x.type].hunterOwned===p.h&&dist(p,x)<45)
   const gate=defend?doors.reduce((a,b)=>dist(a,p)<dist(b,p)?a:b):null
   const a=post||mark||power||gate||pick(s,goals)||pick(s,zone(s))
   p.dest=a.pads?pos(nearestPad(a,p)):{...pos(a),x:a.x+random(s)*14-7};p.until=s.t+32
  }
  if(arena(s)&&!(p.think=remaining(p.think||0,dt))){
   p.think=smart&&s.hard?.18:.4;hunterChoice(s,p,target,smart&&aim)
   if(p.cast||p.burst)return
  }
 }
 if(smart&&(aim||p.seek))return followHunt(s,p,aim||p.seek,dt,!!aim&&sees(s,p,aim))
 if(patrolJobs&&!p.seek&&p.dest)return walkPatrol(s,p,dt)
 if(smart&&p.dest)return followHunt(s,p,p.dest,dt,false)
 p.fly=!arena(s)&&p.g===1;p.shade=!arena(s)&&p.g===3&&!!p.seek
 p.fast=!!p.seek||!!(p.ai&&p.dest&&dist(p,p.dest)>50)||(!p.h&&!!nearest.length&&dist(nearest[0],p)<35)
 let a=p.seek||p.dest
 if(!a)return
 // A nearby sighting replaces any cached route on the very first step.
 if(p.ai&&arena(s)&&p.seek&&dist(a,p)<=40)p.path=null
 else if(p.ai&&(arena(s)||p.g!==1)&&dist(a,p)>18){
  if(!p.path||!p.path.length||p.planAt<s.t){
   const from=nearNode(v().copy(p)),to=nearNode(v().copy(a))
   p.path=route(from,to).map(n=>n.id);p.planAt=s.t+5
  }
  if(p.path.length&&dist(p,nodes[p.path[0]].p)<3)p.path.shift()
  if(p.path.length)a=nodes[p.path[0]].p
 }
 if(arena(s))for(const door of visibleDoors(s,p))a=gateWaypoint(door,p,a)
 const u=v().subVectors(a,p),d=u.length()
 if(d<1)return
 const mode={p,inkState:p,d:{gift:gifts[p.g]},swim:p.y<sea-.1,shading:p.shade,fly:p.fly,pursuing:p.pursuing,night:isNight(s.clock)}
 const b=v().copy(p).addScaledVector(u.normalize(),Math.min(d,dt*(p.veil?6:speedFor(mode,p.fast,sea))))
 if(arena(s)&&!p.seek)p.dir=pos(u)
 const floor=ground(b,1,1.2)
 if(p.g!==1&&floor&&Math.abs(floor.y-p.y)<1.5)b.y=floor.y
 b.y=Math.max(landY(b.x,b.z),b.y,a.y<sea? -205:sea)
 sweepMove(p,b)
 b.x=Math.max(-limitX,Math.min(limitX,b.x));b.z=Math.max(-limitZ,Math.min(limitZ,b.z))
 Object.assign(p,pos(resolveGateMove(s,p,b)))
}
export const OPEN_SECONDS=3,GUIDE_SECONDS=2
export const EXIT_SECONDS=OPEN_SECONDS+GUIDE_SECONDS
export const guided=p=>p.exit>=OPEN_SECONDS
function advanceExit(s,p,dt){
 if(!active(p)||p.frozen&&guided(p))return
 if(s.phase==='练习'){
  if(p.practiceDone){
   if(s.doors.some(d=>d.pads.some(a=>Math.hypot(p.x-a.x,p.z-a.z)<=PAD_RADIUS+1e-8)))return
   p.practiceDone=false
  }
  if(p.immune)return
 }
 if(!guided(p)){
  const {door,index}=exitPad(s,p)||{}
  // Only charge the penalty once, including a direct jump to another door.
  if(p.exitDoor&&(p.exitDoor!==door?.id||s.arena&&p.exitPad!==index))p.exit*=.7
  p.exitDoor=door?.id??null
  if(s.arena)p.exitPad=index??null
  if(!door)return
  if(s.arena){
   p.immune=p.shieldTime||0
   if(p.frozen||p.pull)return
   if(p.exit<.5&&p.exit+dt>=.5-1e-8&&!(door.ring>s.t)){
    door.ring=s.t+3;effect(s,'门铃',door,door,1.5,true)
   }
  }
 }
 p.exit+=dt
 if(Math.abs(p.exit-OPEN_SECONDS)<1e-8)p.exit=OPEN_SECONDS
 if(p.exit>=EXIT_SECONDS-1e-8){
  if(s.phase==='练习'){
   resetPracticeExit(p)
   p.practiceDone=true;p.skillHint='撤离练习完成';p.hintTime=3
   return
  }
  p.exit=EXIT_SECONDS;p.out='撤离';p.score+=15;p.jump=null
 }
}
export function final(s){
 s.lead=s.red>=s.limit&&s.green>=s.target?'持平':s.red*s.target>s.green*s.limit?'抓捕方':s.red*s.target<s.green*s.limit?'逃跑方':'持平'
 phase(s,'撤离',180)
 s.jobs=[];s.effect=null;s.events=[];s.refills=[];s.loot=[];if(!s.arena)scatter(s)
 if(s.arena){
  for(const p of s.ps)interrupt(s,p)
  s.sounds=[];s.effects=[];s.paths=[]
  s.doors=chooseExitGates(land,s.lead==='抓捕方'?2:3,()=>random(s),s.ps.filter(p=>!p.h&&!p.out))
  for(const p of s.ps){
   const a=resolveGateMove(s,p,p)
   if(a!==p)warp(p,a)
  }
 }else s.doors=pick(s,s.lead==='抓捕方'?exitPairs:exitTriples).slice()
 s.kept=shuffle(s,gates).sort((a,b)=>Number(s.doors.some(d=>dist(a,d)<150))-Number(s.doors.some(d=>dist(b,d)<150))).slice(0,2).map(g=>g.id)
 for(const p of s.ps){if(p.seal)spawn(s,p,true);release(p);p.dest=p.seek=null;p.exit=0;p.exitDoor=null}
 if(s.arena){
  for(const p of s.ps)if(s.bind?.[+p.h])p.frozen=0
  scatter(s)
 }
 s.radius=s.n<=2?4:s.n<=4?6:s.n<=6?8:10
 updateVision(s)
}
export const verdict=(s,n)=>2*n===s.n?s.lead==='持平'?'平局':s.lead:2*n>s.n?'逃跑方':'抓捕方'
function finish(s,w){phase(s,'结算',0);s.win=w}
// A timer hitting zero on a frame boundary should not gain another frame
// just because a fixed decimal step is not exactly representable in binary.
const remaining=(time,dt)=>time-dt>1e-8?time-dt:0
export function tick(s,dt,guard=localDefence){
 if(s.phase==='结算')return
 if(s.pause){const d=Math.min(s.pause,dt);s.pause-=d;s.bank-=d;return}
 if(s.phase==='常规'||s.phase==='撤离')dt=Math.min(dt,s.left)
 s.t+=dt;s.left=remaining(s.left,dt);s.clock=(s.clock+dt)%1200
 if(exploring(s)){
  s.marks=s.marks.filter(m=>(m.life-=dt)>0)
  for(const p of s.ps)p.markCd=Math.max(0,(p.markCd||0)-dt)
  return
 }
 const humans=s.ps.filter(p=>!p.ai)
 if(s.phase==='练习'&&(!s.left||humans.every(p=>p.ready))){
  if(arena(s))finishPractice(s)
  s.ps=s.ps.filter(p=>!p.ai)
  for(const p of s.ps){p.h=p.role;p.ready=p.free=false;release(p)}
  for(const p of s.bots||[])s.ps.push(p)
  s.marks=[];phase(s,'身份',3);return
 }
 if(s.phase==='身份'&&!s.left)phase(s,'选角',30)
 if(s.phase==='选角'&&(!s.left||humans.every(p=>p.ready))){
  if(!s.retry&&resolveConflicts(s))return
  assign(s);phase(s,'阵容',3)
 }
 if(s.phase==='阵容'&&!s.left){start(s);phase(s,'倒数',3)}
 if(s.phase==='倒数'&&!s.left){phase(s,'常规',s.duration);updateVision(s);return}
 if(!playing(s))return
 s.marks=s.marks.filter(m=>(m.life-=dt)>0)
 for(const p of s.ps){
  // Expire all protection before any player chooses a pursuit target.
  for(const k of ['shieldTime','haste','frozen','reveal','alert','cd','immune','lock','gateCd','power','markCd']){
   if(p[k])p[k]=remaining(p[k],dt)
  }
 }
 if(arena(s)){
  advanceTown(s,dt)
  advanceTalents(s,dt)
 }
 if(s.phase!=='练习'||arena(s))updateLoot(s,dt)
 for(const m of s.marks)if(m.track&&m.life>3){const t=s.ps.find(q=>q.id===m.track);if(t&&!t.out)Object.assign(m,pos(t))}
 const runners=s.ps.filter(p=>!p.h&&!p.out)
 // Only permanent AI seats join the runner squad. Disconnected players
 // keep the existing grace period and can reclaim control on reconnect.
 const squad=(s.practiceSeed||s.arena&&!s.tutorial)&&runners.some(p=>p.ai)
 if(squad)stepRunners(s,dt,runnerRules)
 // Resolve once before any rescue, pickup or completion can change the list.
 const holding=new Map()
 for(const p of runners)if(p.use){
  if(p.away||p.frozen||p.seal){release(p);continue}
  const target=interactionTarget(s,p)
  p.useTarget=targetKey(target)
  if(target)holding.set(p,target)
 }
 for(const p of s.ps){
  if(p.out)continue
  if(p.seal){
   const helpers=runners.filter(q=>holding.get(q)===p)
   advanceSeal(s,p,dt,helpers.length,drawRune)
   const rescued=rescueFraction(p)>=1-1e-8
   if(!p.seal||rescued){
    for(const q of helpers){
     if(rescued)q.saves+=1/helpers.length
     release(q)
    }
    spawn(s,p,true)
   }
   continue
  }
  if(p.jump){
   if(dist(p,p.jump.from)>6)p.jump=null
   else if((p.jump.time=remaining(p.jump.time,dt))===0){
    warp(p,p.jump.to);p.gateCd=s.effect==='灵阵共鸣'?10:30;p.immune=p.lock=1
    if(arena(s)&&p.h&&p.g===4)p.skillCd=Math.max(10,p.skillCd)
   }
  }
 }
 // All transfers and releases are resolved before either side moves.
 for(const p of s.ps){
  p.pursuing=false
  if(!active(p)||p.frozen)continue
  if(p.light&&!p.haste&&!p.body&&!p.disguise&&s.ps.some(q=>q.h&&active(q)&&!q.away&&
    dist(p,q)<=PURSUIT_RANGE&&sees(s,p,q)&&clearLine(p,q))){
   setTeamCharm(s,p,'light',false);p.haste=5
  }
  if(p.h&&(s.phase!=='练习'||arena(s))){
   const near=(arena(s)?knownEnemies(s,p).filter(q=>sees(s,p,q)):enemies(s,p)).filter(q=>!q.immune&&dist(q,p)<=PURSUIT_RANGE&&clearLine(p,q)).sort((a,b)=>dist(a,p)-dist(b,p))[0]
   if(near){
    p.pursuing=true
    if(p.hunt&&!p.haste){setTeamCharm(s,p,'hunt',false);p.haste=5}
    if(s.phase!=='练习'&&!near.body){p.chase+=dt;const owner=s.ps.find(q=>q===near||q.body&&'body/'+q.id===near.id);if(owner)owner.chase+=dt}
   }
  }
 }
 for(const p of s.ps){
  if(!active(p)||p.frozen)continue
  const piloted=squad&&p.ai&&!p.h
  if(!piloted&&(p.ai||p.away&&Date.now()-p.away>5000))bot(s,p,dt,guard)
  if(!p.last||dist(p,p.last)>.25){p.last=pos(p);p.still=0}else p.still+=dt
 }
 // A completed extraction wins a tie with capture on the same tick.
 if(arena(s))checkTraps(s)
 if(s.phase==='撤离'||s.phase==='练习'&&arena(s))for(const p of runners)advanceExit(s,p,dt)
 for(const hunter of s.ps)if(hunter.h)strike(s,hunter)
 if(s.phase==='练习'&&arena(s))for(const p of s.ps)practiceCooldowns(p)
 updateVision(s)
 for(const p of s.ps)p.sample={...pos(p),warp:p.warp,radius:p.h?radius(p):0,can:canCatch(p),valid:active(p)&&!p.immune}
 if(s.phase==='练习')return
 if(s.phase==='常规'){
  if(!runners.length){finish(s,'抓捕方');return}
  s.effect=s.events.find(e=>s.t>=e.t&&s.t<e.t+22)?.title
  for(const j of [...s.jobs]){
   j.need=Math.min(j.need,runners.length)
   const group=j.code
    ?runners.filter(p=>j.people?.includes(p.id)&&active(p)&&!p.frozen&&(j.progress>=.99999||interactionTarget(s,p)===j))
    :runners.filter(p=>active(p)&&holding.get(p)===j&&dist(p,j)<5&&facing(p,j))
   j.people=group.map(p=>p.id)
   if(group.length)j.idle=0;else j.idle+=dt
   if(group.length<j.need){
    if([18,20,21,23,30,35].includes(j.kind))j.progress=0
    if([26,27,28].includes(j.kind)&&j.idle>5)j.progress=Math.max(0,j.progress-dt*.05)
   }
   if(j.cargo&&!j.owner&&group.length){j.owner=group[0].id;Object.assign(j,j.to);j.idle=0;continue}
   if(!j.code&&group.length>=j.need&&(!j.owner||j.people.includes(j.owner)))j.progress+=dt/j.seconds
   const done=j.progress>=.99999
   if(done&&j.route?.length){
    Object.assign(j,j.route.shift());j.stage++;j.progress=0;continue
   }
   if(done||!j.owner&&!j.progress&&j.idle>=180){
    if(done){
     s.green+=j.points
     group.forEach(p=>{p.score+=j.points/group.length;if(j.need>1)p.assist++;release(p)})
    }
    s.jobs.splice(s.jobs.indexOf(j),1);job(s,undefined,j.slot)
   }
  }
  if(!s.ps.some(p=>!p.h&&!p.out))finish(s,'抓捕方')
  else if(!s.left||s.red>=s.limit||s.green>=s.target)final(s)
 }else{
  const n=s.ps.filter(p=>p.out==='撤离').length,r=runners.filter(p=>!p.out).length
  const w=verdict(s,n)
  if(!s.left||!r)finish(s,s.locked||w)
  else if(w===verdict(s,n+r)){s.locked=w;s.left=Math.min(30,s.left)}
 }
}
const runnerRules={act,interactionTarget,clearLine,dist,guided}

const runnerSeats=count=>Array.from({length:count},(_,i)=>({id:'@run'+i,name:'墨灵'+(i+1),ai:true,h:false}))

// Seeded hunter practice skips free practice and keeps the normal draft.
export function newHunt(id,count,hard,seed,lineup=[],hunterBots=0){
 if(!Number.isInteger(hunterBots)||hunterBots<0||hunterBots>2)
  throw new RangeError('Invalid hunter teammate count')
 if(!Number.isInteger(count)||count<1||count>3||!Number.isInteger(seed)||seed<1||seed>999999)
  throw new RangeError('Invalid hunter practice size or seed')
 const chosen=lineup.slice(0,count).filter(g=>g!=null)
 if(chosen.some(g=>!Number.isInteger(g)||!gifts[g])||new Set(chosen).size!==chosen.length)
  throw new RangeError('Invalid runner lineup')
 const users=[{id,name:id,h:true},...runnerSeats(count)]
 const s=create(users,hunterBots,hard,seed)
 s.arena=true
 const pool=shuffle(s,[0,1,2,3,4]).filter(g=>!chosen.includes(g))
 for(let i=0;i<count;i++)s.ps[i+1].g=lineup[i]??pool.pop()
 s.duration=duration(s.ps.length)
 phase(s,'身份',3)
 return s
}
// Leave room for a path entrance, even with all nine human seats occupied.
function practiceSpot(i){
 const {x,y,z}=nodes.town.p
 return {x:x+[0,2,-2][i%3],y,z:z+[0,2,-2][Math.floor(i/3)]}
}
function practiceCharm(s){
 const {x,y,z}=nodes.town.p
 s.loot.push({x:x+12,y,z,site:'town',uid:++s.uid,type:0,ttl:120})
}
function practiceCooldowns(p){
 if(!p.free)return
 p.cd=p.gateCd=p.skillCd=0
}
function resetPracticeExit(p){
 p.exit=0;p.exitDoor=p.exitPad=null;p.practiceDone=false
}
function changePractice(s,p,h,g){
 // Interrupt using the original school. An airborne change returns to the
 // launch position, and a paper decoy is recalled before the switch.
 const start=p.burst?.from||p.pull?.from
 interrupt(s,p)
 warp(p,start||p)
 Object.assign(p,{h,g,fast:false,pursuing:false,immune:0,frozen:0,cd:0,lock:0,
  gateCd:0,markCd:0,markTimes:[],reveal:0,alert:0,still:0,last:null,seek:null,dest:null,path:null})
 delete p.gateView
 resetPracticeExit(p);resetTalents(s,p);practiceCooldowns(p)
 s.effects=s.effects.filter(a=>a.practiceOwner!==p.id)
 s.paths=s.paths.filter(a=>a.owner!==p.id)
 s.traps=s.traps.filter(a=>a.owner!==p.id)
 s.sounds=s.sounds.filter(a=>a.source!==p.id)
 s.marks=s.marks.filter(a=>a.id!==p.id)
 if(s.visionMemory)s.visionMemory.sides=s.visionMemory.sides.map(side=>
  side.filter(a=>a.key!==p.id&&a.key!=='body/'+p.id))
 if(s.practiceHit&&(s.practiceHit.who===p.name||s.practiceHit.target===p.name))delete s.practiceHit
}
function finishPractice(s){
 for(const [i,p] of s.ps.entries()){
  p.free=false
  changePractice(s,p,p.role,p.g)
  Object.assign(p,practiceSpot(i),{dir:{x:0,y:0,z:1}})
  delete p.practiceDone
 }
 for(const k of ['doors','traps','paths','effects','sounds','loot','refills'])s[k]=[]
 delete s.boards
 s.pulse=s.uid=s.noticeTime=0
 delete s.notice;delete s.practiceHit;delete s.visionMemory
}
export function newPractice(users,ai,hard,runnerBots=0){
 if(!Number.isInteger(runnerBots)||runnerBots<0||runnerBots>3)
  throw new RangeError('Invalid runner teammate count')
 const s=create([...users,...runnerSeats(runnerBots)],ai,hard)
 s.arena=true
 s.duration=duration(s.ps.length)
 s.bots=s.ps.filter(p=>p.ai);s.ps=s.ps.filter(p=>!p.ai)
 s.ps.forEach((p,i)=>Object.assign(p,practiceSpot(i),{role:p.h,h:false}))
 setupTalents(s)
 s.doors=[exitGate(spots.find(a=>a.id==='town'))]
 practiceCharm(s)
 return s
}
