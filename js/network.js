import {nearbyLoot} from './charms.js'
import {visibleJobs,visibleDoors,searchBearing} from './balance-intel.js'
import {limitX,limitZ} from './frontier.js'
import {canCatch,guided} from './match.js'
import {arenaVision,skillView,visionPacket} from './vision.js'
import {PROTOCOL} from './room.js'
import {validAnswer} from './rescue.js'
import {screens,windows} from './town.js'

const integer=n=>Number.isSafeInteger(n)&&n>=0
const bounded=p=>p&&[p.x,p.y,p.z].every(Number.isFinite)&&Math.abs(p.x)<=limitX&&Math.abs(p.z)<=limitZ&&Math.abs(p.y)<=500
const commands=['ready','switch','free','skill','gatePractice','alleyPractice']
export function validCommand(cmd,arg){
 if(cmd==='focus')return typeof arg==='boolean'
 if(['dash','foldStart','foldRelease','foldCancel','anchor'].includes(cmd))return arg===undefined
 if(cmd==='talent')return arg===undefined||integer(arg)&&arg<4
 if(commands.includes(cmd))return arg===undefined
 if(cmd==='choose')return integer(arg)&&arg<=4
 if(cmd==='jump'||cmd==='track')return integer(arg)
 if(cmd==='use')return typeof arg==='boolean'
 if(cmd==='visit')return typeof arg==='string'&&arg.length<=24
 if(cmd==='rune')return validAnswer(arg)
 if(cmd==='glyph')return integer(arg)&&arg>=1&&arg<=3
 if(cmd==='mark')return arg===undefined||!!arg&&integer(arg.kind)&&arg.kind<10&&(arg.spot===undefined||integer(arg.spot))
 return false
}
export function validMove(d){
 return bounded(d)&&integer(d.warp)&&integer(d.blinkSerial)&&bounded(d.dir)&&Math.abs(Math.hypot(d.dir.x,d.dir.y,d.dir.z)-1)<.02&&
  (d.aim==null||bounded(d.aim))&&['fly','lotus','dashing','windRush','attached','shade','fast'].every(k=>typeof d[k]==='boolean')
}
// A generous burst allowance accommodates coalesced samples, knockback, cliffs
// and fixed launches. This is a sanity check, not a server physics simulation.
export function motionBudget(){
 const history=new WeakMap()
 return (p,d,now)=>{
  if(!validMove(d)||d.warp!==p.warp)return false
  const old=history.get(p)
  const same=old?.warp===p.warp
  const dt=same?Math.max(0,(now-old.time)/1000):0
  const step=Math.hypot(d.x-p.x,d.z-p.z)
  const blink=d.blinkSerial>(p.blinkSerial??0)
  const allowance=blink?(p.g===4||p.attached?405:p.g===3?48:0):0
  if(d.blinkSerial<(p.blinkSerial??0)||blink&&!allowance)return false
  const credit=Math.min(110,(same?old.credit:36)+dt*72)-Math.max(0,step-allowance)
  if(credit<0||Math.abs(d.y-p.y)>Math.max(140,allowance+40))return false
  history.set(p,{time:now,warp:p.warp,credit})
  return true
 }
}
// Keep the public roster separate from anonymous sightings. A teammate's
// observation may contribute a map dot but never a remote 3D player or aim.
export function projectState(s,id){
 if(s.phase==='探索')return s
 const viewer=s.ps.find(q=>q.id===id)
 if(!viewer)return null
 const {zone,refills,lootBlocks,bots,visionMemory,sounds,...world}=s
 const limited=arenaVision(s)
 world.marks=s.marks.filter(m=>m.h===viewer.h)
 world.jobs=visibleJobs(s,viewer).map(j=>{
  if(!viewer.h){
   const {route,to,origin,...current}=j
   return current
  }
  if(s.arena)return j
  return j.area?{...j,born:0}:{x:j.x,y:j.y,z:j.z,uid:j.uid,title:j.title,special:true}
 })
 world.doors=visibleDoors(s,viewer)
 world.events=s.events.filter(e=>e.t-s.t<=5)
 if(limited){
  world.loot=nearbyLoot(s,viewer)
  world.doors=world.doors.map(({ring,...door})=>door)
  world.vision=visionPacket(s,viewer,canCatch)
  world.vision.search=searchBearing(s,viewer)
  world.vision.beams=s.ps.filter(p=>!p.out&&p.h!==viewer.h&&guided(p)&&world.doors.some(d=>d.id===p.exitDoor))
   .map(({x,y,z,exitDoor})=>({x,y,z,exitDoor}))
  const {traps,effects}=skillView(s,viewer,true)
  world.traps=traps.map(({owner,...t})=>viewer.h?{owner,...t}:t)
  world.paths=(s.paths||[]).map(({id,from,to,uses,life,used})=>({id,from,to,uses,life,used:used?.filter(q=>q===viewer.id)}))
  world.effects=s.phase==='练习'?effects.map(({practiceOwner,...e})=>e):effects
  world.marks=world.marks.map(({track,...m})=>m)
 }
 world.ps=s.ps.map(p=>{
  if(limited&&p.h!==viewer.h){
   const {id,name,h,g,ai,out,away}=p
   return {id,name,h,g,ai:!!ai,out,away:!!away,hidden:true}
  }
  const {sample,seek,dest,path,last,planAt,until,seenDoors,markTimes,temper,useTarget,tracked,rune,runeId,runeAnswer,alert,attached,...row}=p
  if(p===viewer)Object.assign(row,{useTarget,tracked,rune,runeId,runeAnswer,alert,attached})
  else if(p.h===viewer.h){
   row.attached=attached
   delete row.skillHint;delete row.hintTime
  }
  else {
   row.catchEnabled=canCatch(p)
   if(s.phase==='选角')row.g=0
   delete row.use
   if(!world.doors.length){delete row.exitDoor;row.exit=0}
   row.seal=p.seal?1:0
   delete row.runes;delete row.helping;delete row.rescue
   delete row.runeDelay;delete row.runeLeft;delete row.runeSpan;delete row.runePenalty
  }
  row.away=!!row.away
  return row
 })
 return world
}
// Only the explicitly appointed peer holds this in-memory recovery copy.
// Away times travel as durations, not a timestamp from another machine.
export function recoveryCopy(s,now){
 // After practice all bots are already present in ps. Omit the duplicate
 // roster so a large match has room for the standby's full recovery state.
 const copy={...s,ps:s.ps.map(p=>({...p,away:p.away?Math.max(1,now-p.away):0}))}
 if(s.phase!=='练习')delete copy.bots
 return copy
}
export function restoreStandby(s,now){
 for(const p of s.ps){
  if(p.away)p.away=now-p.away
  p.sample=null;p.use=false;p.useTarget=null;p.focused=false;p.fold=null
  if(p.cutting){p.cutting=null;p.disarm=0}
 }
}
export function validSnapshot(s){
 if(s?.boards!==undefined&&(!Array.isArray(s.boards)||s.boards.length>screens.length||
   !s.boards.every(b=>b&&integer(b.id)&&screens[b.id]&&Number.isFinite(b.left)&&b.left>=0&&
    Number.isFinite(b.cool)&&b.cool>=b.left)||
   new Set(s.boards.map(b=>b.id)).size!==s.boards.length))return false
 if(s?.vision){
  const v=s.vision
  if(!arenaVision(s)||typeof v.h!=='boolean'||!Array.isArray(s.ps)||
     !s.ps.some(p=>p?.id===v.viewer&&!p.hidden&&p.h===v.h)||
     !Array.isArray(v.map)||!v.map.every(bounded)||!Array.isArray(v.contacts)||
     !v.contacts.every(q=>bounded(q)&&bounded(q.dir)&&integer(q.g)&&q.g<=4&&typeof q.id==='string')||
     !Array.isArray(v.enemies)||!v.enemies.every(bounded)||
     !Array.isArray(v.beams)||!v.beams.every(bounded)||!Array.isArray(v.warnings)||
     !Array.isArray(v.ink)||!v.ink.every(d=>Array.isArray(d)&&d.length===7&&d.every(Number.isFinite)))return false
 }
 return s&&Array.isArray(s.ps)&&s.ps.length>0&&s.ps.length<=12&&
  ['练习','探索','阵容','倒数','常规','撤离','身份','选角','结算'].includes(s.phase)&&
  s.ps.every(p=>p&&integer(p.g)&&p.g<=4&&typeof p.id==='string'&&validTownAction(p.townAction)&&
   (s.vision&&p.h!==s.vision.h?p.hidden===true&&p.x===undefined&&p.y===undefined&&p.z===undefined&&p.dir===undefined:
    !p.hidden&&bounded(p)&&bounded(p.dir)))&&
  new Set(s.ps.map(p=>p.id)).size===s.ps.length&&Number.isFinite(s.t)&&Number.isFinite(s.left)&&
  ['marks','jobs','loot','events','doors'].every(k=>Array.isArray(s[k]))
}
function validTownAction(a){
 if(a==null)return true
 if(!integer(a.key)||!bounded(a.from)||!Number.isFinite(a.duration)||!Number.isFinite(a.left)||a.left<0||a.duration<a.left)return false
 return a.kind==='vault'?!!windows[a.key]&&bounded(a.to):a.kind==='break'&&!!screens[a.key]
}
export function windowStats(){
 const samples=[]
 return {add(x){if(Number.isFinite(x)){if(samples.length===240)samples.shift();samples.push(Math.round(x*100)/100)}},
  report(){const a=[...samples].sort((x,y)=>x-y),at=q=>a[Math.ceil(a.length*q)-1]??null
   return {count:a.length,p50:at(.5),p95:at(.95),max:at(1)}}}
}
// Leave room for reliable inputs while coalescing snapshots and movement early.
const sampleHigh=32*1024,high=128*1024
const encoder=new TextEncoder()
// Single reliable ordered channel. Separate monotonic counters keep a
// coalesced state from suppressing an earlier, still pending control message.
export function transport(ch,fail,now=()=>performance.now()){
 const control=[],latest=new Map(),delay=windowStats(),buffered=windowStats()
 const counters={sent:0,received:0,outBytes:0,inBytes:0,replaced:0,skippedProbes:0,rejected:0}
 let epoch=0,round=0,seq=0,dead=false
 const accepted=new Map()
 const bucket=m=>m?.state?'state':m?.move?'move':'control'
 function change(room){
  if(epoch===room.epoch)return
  epoch=room.epoch;round=room.round;seq=0;accepted.clear();control.length=0;latest.clear()
 }
 function stop(){dead=true;fail('直连队列超时，请退出重连')}
 function flush(){
  if(dead||ch.readyState!=='open')return
  const first=control[0]
  if(first&&now()-first.time>5000)return stop()
  while(control.length||latest.size){
   buffered.add(ch.bufferedAmount)
   if(ch.bufferedAmount>=(control.length?high:sampleHigh))break
   let next=control.shift()
   if(!next){const [key,row]=latest.entries().next().value;latest.delete(key);next=row}
   try{ch.send(next.data)}catch{return stop()}
   counters.sent++;counters.outBytes+=next.size;delay.add(now()-next.time)
  }
 }
 ch.bufferedAmountLowThreshold=8*1024
 ch.onbufferedamountlow=flush
 function send(m){
  if(dead||ch.readyState!=='open')return false
  // A late ping/pong has no gameplay value. Never let a probe start the
  // five-second reliable command deadline during a temporary uplink stall.
  if((Number.isFinite(m.ping)||Number.isFinite(m.pong))&&
     (control.length||ch.bufferedAmount>=sampleHigh)){
   counters.skippedProbes++
   return false
  }
  const key=bucket(m),data=JSON.stringify({v:PROTOCOL,epoch,round,seq:++seq,m})
  const row={data,time:now(),size:encoder.encode(data).length}
  if(row.size>65536||control.length>=64){stop();return false}
  if(key==='control')control.push(row)
  else{if(latest.has(key))counters.replaced++;latest.set(key,row)}
  flush();return !dead
 }
 function read(data){
  let msg
  if(typeof data==='string'&&data.length<=65536)try{msg=JSON.parse(data)}catch{}
  const key=bucket(msg?.m)
  if(!msg?.m||typeof msg.m!=='object'||msg.v!==PROTOCOL||msg.epoch!==epoch||msg.round!==round||
   !integer(msg.seq)||msg.seq<=(accepted.get(key)||0)){counters.rejected++;return null}
  accepted.set(key,msg.seq)
  counters.received++;counters.inBytes+=encoder.encode(data).length
  return msg
 }
 return {change,flush,send,read,stats:()=>({...counters,bufferBytes:buffered.report(),queueMs:delay.report(),pending:control.length+latest.size})}
}
