// Host-side only. No storage, timers, game RNG, or writes into the state shared
// with peers. The caller opts in and supplies build/config identifiers.
const tag=(value,fallback)=>typeof value==='string'&&/^[A-Za-z0-9._-]{1,80}$/.test(value)?value:fallback
const round=n=>Math.round(n*1000)/1000
const value=n=>Number.isFinite(n)?n:0
const playing=phase=>phase==='常规'||phase==='撤离'
const teams=['抓捕方','逃跑方']

export function createRecorder(initial,{build,configId,matchId,takeover=false}={}){
 if(!initial||initial.tutorial||!(playing(initial.phase)||initial.phase==='倒数'))return null
 const slots=initial.ps.map((p,i)=>({
  slot:i+1,team:p.h?'hunter':'runner',talent:Number.isInteger(p.g)&&p.g>=0&&p.g<5?p.g:null,
  ai:!!p.ai,captures:0,hits:0,taskPoints:0,rescueCredit:0,sealedSeconds:0,out:null
 }))
 // Player IDs never leave this private lookup. Snapshot order need not be stable.
 const previous=new Map(initial.ps.map((p,i)=>[p.id,{
  row:slots[i],hunts:value(p.hunts),hits:value(p.hits),score:value(p.score),
  saves:value(p.saves),away:!!p.away,sealed:!!p.seal,chase:null
 }]))
 const hunters=slots.filter(row=>row.team==='hunter').length
 const seed=Number.isSafeInteger(initial.seed)?initial.seed:null,hard=!!initial.hard
 // Only a hunter practice opening can be replayed from its displayed seed.
 const practiceSeed=slots.some(p=>p.team==='runner'&&p.ai)&&Number.isInteger(initial.practiceSeed)
  &&initial.practiceSeed>=1&&initial.practiceSeed<=999999?initial.practiceSeed:null
 let phase=initial.phase,lastTime=value(initial.t),started=playing(phase)
 let partial=takeover||phase==='撤离'||(started&&lastTime>0),done=false
 let disconnected=initial.ps.some(p=>!!p.away),elapsed=0,firstEncounter=null,firstCapture=null
 let captures=0,rescues=0,chaseCount=0,convertedChases=0,truncated=false
 let points=value(initial.green),lead=null,summary=null
 const events=[],chases=[]
 function emit(type,t,fields){
  if(events.length>=512){truncated=true;return}
  events.push({id:events.length+1,t:round(t),type,...fields})
 }
 function endChase(entry,caught,end=elapsed){
  const start=entry.chase
  if(start===null)return
  entry.chase=null
  chaseCount++
  if(caught)convertedChases++
  const detail={slot:entry.row.slot,duration:round(end-start),caught}
  if(chases.length<256)chases.push({...detail,start:round(start)})
  else truncated=true
  emit('chaseEnd',elapsed,detail)
 }
 function observe(s,dt){
  if(done||!s||s.tutorial||s.abort||phase==='结算')return
  if(!playing(s.phase)&&s.phase!=='结算')return
  if(!started){
   if(s.phase!=='常规')return
   started=true
   phase='常规'
   lastTime=0
  }
  // s.t stops during pauses and resets on a phase transition, including the
  // very tick that decides the result. Do not charge a countdown or paused tick.
  const changed=s.phase!==phase
  const delta=changed?value(dt):value(s.t)-lastTime
  if(delta<0||delta>value(dt)+1e-6)partial=true
  if(!changed&&delta<=0)return
  const before=elapsed
  elapsed+=Math.max(0,delta)
  let saved=0
  if(s.ps.length!==slots.length)partial=true
  for(const p of s.ps){
   const entry=previous.get(p.id)
   if(!entry){partial=true;continue}
   const {row}=entry,{slot}=row
   if(entry.away!==!!p.away){
    entry.away=!!p.away
    disconnected=true
    emit(entry.away?'disconnect':'reconnect',elapsed,{slot})
   }
   if(row.team==='hunter'){
    // One segment per hunter, even if their nearest target changes. A swept
    // hit without the pursuit flag is a capture, not a converted chase.
    const hits=value(p.hunts)-entry.hunts
    if(p.pursuing&&entry.chase===null){
     entry.chase=before
     firstEncounter??=elapsed
     emit('chaseStart',elapsed,{slot,start:round(before)})
    }
    if(hits>0){
     row.captures+=hits
     captures+=hits
     firstCapture??=elapsed
     emit('capture',elapsed,{slot,count:hits})
    }
    if(!p.pursuing||hits>0||changed)endChase(entry,!!p.pursuing&&hits>0,p.pursuing?elapsed:before)
    entry.hunts=value(p.hunts)
   }else{
    if(entry.sealed)row.sealedSeconds+=elapsed-before
    if(entry.sealed!==!!p.seal){
     entry.sealed=!!p.seal
     emit(entry.sealed?'seal':'release',elapsed,{slot})
    }
    if(value(p.hits)>entry.hits)row.hits+=p.hits-entry.hits
    entry.hits=value(p.hits)
    if(!row.out&&(p.out==='撤离'||p.out==='淘汰')){
     row.out=p.out
     emit(row.out==='撤离'?'escape':'elimination',elapsed,{slot})
    }
    // The runner score also includes exit bonuses, awarded only in 撤离.
    if(phase==='常规')row.taskPoints+=Math.max(0,value(p.score)-entry.score)
    entry.score=value(p.score)
    const share=Math.max(0,value(p.saves)-entry.saves)
    row.rescueCredit+=share
    saved+=share
    entry.saves=value(p.saves)
   }
  }
  // Helpers split one rescue credit. Count the team event only once.
  if(saved>0){
   rescues+=Math.round(saved)
   emit('rescue',elapsed,{count:Math.round(saved)})
  }
  if(value(s.green)>points)emit('taskPoints',elapsed,{points:s.green-points})
  points=value(s.green)
  if(changed&&s.phase==='撤离')emit('evacuation',elapsed)
  if(teams.includes(s.lead)||s.lead==='持平')lead=s.lead
  lastTime=value(s.t)
  phase=s.phase
 }
 function finish(s){
  if(done)return summary
  done=true
  if(!started)return null
  for(const entry of previous.values())endChase(entry,false)
  const win=s?.phase==='结算'&&!s.abort&&(teams.includes(s.win)||s.win==='平局')?s.win:null
  if(win&&phase!=='结算')partial=true
  const status=partial?'partial':win?'complete':'aborted'
  emit('finish',elapsed,{status,win})
  for(const row of slots){
   row.taskPoints=round(row.taskPoints)
   row.sealedSeconds=round(row.sealedSeconds)
   row.rescueCredit=round(row.rescueCredit)
  }
  summary={
   schemaVersion:1,build:tag(build,'dev'),configId:tag(configId,'base'),
   matchId:tag(matchId,null)??(globalThis.crypto.randomUUID?.()||globalThis.crypto.getRandomValues(new Uint32Array(4)).join('-')),
   seed,hunters,runners:slots.length-hunters,hasAI:slots.some(p=>p.ai),hard,
   ...(practiceSeed===null?{}:{practiceSeed}),
   slots,status,disconnected,duration:round(elapsed),
   firstEncounter:firstEncounter===null?null:round(firstEncounter),
   firstCapture:firstCapture===null?null:round(firstCapture),
   chaseCount,convertedChases,chases,captures,taskPoints:points,rescues,
   escaped:slots.filter(p=>p.out==='撤离').length,lead,win,events,truncated
  }
  return summary
 }
 return {observe,finish}
}
