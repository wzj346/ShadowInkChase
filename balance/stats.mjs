// Pure aggregations shared by the local report and the command line.
const runner='逃跑方', hunter='抓捕方'
const ratio=(n,d)=>d>0?n/d:null
const seconds=x=>Number.isFinite(x)&&x>=0
const integer=x=>Number.isInteger(x)&&x>=0

export function median(values) {
 const a=values.filter(seconds).sort((x,y)=>x-y)
 return a.length?(a[(a.length-1)>>1]+a[a.length>>1])/2:null
}

export function wilson(wins,n) {
 if(!integer(n)||!n||!integer(wins)||wins>n)return null
 const z=1.96,p=wins/n,d=1+z*z/n,c=(p+z*z/(2*n))/d
 const h=z*Math.sqrt((p*(1-p)+z*z/(4*n))/n)/d
 return [Math.max(0,c-h),Math.min(1,c+h)]
}

export function summarize(rows) {
 const completed=rows.filter(r=>r.status==='complete'&&!r.disconnected)
 const decisive=completed.filter(r=>r.win===runner||r.win===hunter)
 const wins=decisive.filter(r=>r.win===runner).length
 const leading=decisive.filter(r=>r.lead===runner||r.lead===hunter)
 const sum=k=>completed.reduce((n,r)=>n+r[k],0)
 const chases=sum('chaseCount')
 const durations=completed.filter(r=>!r.truncated).flatMap(r=>r.chaseDurations)
 const half=completed.filter(r=>r.escaped*2===r.runners)
 const talents=[]
 for(const team of ['hunter','runner']){
  for(let talent=0;talent<5;talent++){
   // At most one observation per team per match, even with duplicates.
   const games=decisive.filter(r=>r.slots.some(p=>p.team===team&&p.talent===talent))
   const count=games.filter(r=>r.win===(team==='runner'?runner:hunter)).length
   talents.push({team,talent,n:games.length,wins:count,rate:ratio(count,games.length)})
  }
 }
 return {
  total:rows.length,aborted:rows.filter(r=>r.status==='aborted').length,
  partial:rows.filter(r=>r.status==='partial').length,
  disconnected:rows.filter(r=>r.disconnected&&r.status==='complete').length,
  completed:completed.length,draws:completed.length-decisive.length,decisive:decisive.length,
  wins,winRate:ratio(wins,decisive.length),interval:wilson(wins,decisive.length),
  half:half.length,escapeRate:ratio(sum('escaped'),sum('runners')),
  noEscape:completed.filter(r=>r.escaped===0).length,
  allEscape:completed.filter(r=>r.escaped===r.runners).length,
  comebacks:leading.filter(r=>r.win!==r.lead).length,leadGames:leading.length,
  duration:median(completed.map(r=>r.duration)),
  firstEncounter:median(completed.map(r=>r.firstEncounter)),
  noEncounter:completed.filter(r=>r.firstEncounter==null).length,
  firstCapture:median(completed.map(r=>r.firstCapture)),
  noCapture:completed.filter(r=>r.firstCapture==null).length,
  chases,converted:sum('convertedChases'),chaseDuration:median(durations),
  truncated:completed.filter(r=>r.truncated).length,taskPoints:median(completed.map(r=>r.taskPoints)),
  talents
 }
}

// Browser imports are untrusted. Project onto a short allowlist and refuse
// unsupported files, rather than treating a missing score as a lost game.
export function normalize(r) {
 const label=x=>typeof x==='string'&&/^[a-zA-Z0-9._-]{1,96}$/.test(x)
 if(!r||r.mode!=null||r.schemaVersion!==1||!label(r.matchId)||!label(r.build)||!label(r.configId)||
    !['complete','aborted','partial'].includes(r.status)||
    typeof r.disconnected!=='boolean'||typeof r.hard!=='boolean'||typeof r.hasAI!=='boolean'||
    !integer(r.hunters)||!integer(r.runners)||!r.hunters||!r.runners||r.hunters+r.runners>12||
    !Array.isArray(r.slots)||r.slots.length!==r.hunters+r.runners||
    r.slots.some(p=>!p||!['hunter','runner'].includes(p.team)||!integer(p.talent)||p.talent>4||typeof p.ai!=='boolean')||
    r.slots.filter(p=>p.team==='hunter').length!==r.hunters||r.slots.some(p=>p.ai)!==r.hasAI||
    (r.practiceSeed!=null&&(!integer(r.practiceSeed)||!r.practiceSeed||r.practiceSeed>999999||!r.slots.some(p=>p.team==='runner'&&p.ai)))||
    !seconds(r.duration)||![r.firstEncounter,r.firstCapture].every(x=>x===null||seconds(x))||
    !integer(r.escaped)||r.escaped>r.runners||!integer(r.taskPoints)||
    !integer(r.chaseCount)||!integer(r.convertedChases)||r.convertedChases>r.chaseCount||
    typeof r.truncated!=='boolean'||!Array.isArray(r.chases)||r.chases.some(c=>!seconds(c?.duration))||
    (!r.truncated&&r.chaseCount!==r.chases.length)||
    (r.status==='complete'&&(![hunter,runner,'平局'].includes(r.win)||![hunter,runner,'持平',null].includes(r.lead))))return null
 const {matchId,build,configId,status,disconnected,hunters,runners,hasAI,hard,duration,firstEncounter,firstCapture,
        escaped,chaseCount,convertedChases,taskPoints}=r
 const slots=r.slots.map(({team,talent,ai})=>({team,talent,ai}))
 return {matchId,build,configId,status,disconnected,hunters,runners,hasAI,hard,duration,firstEncounter,firstCapture,
         practiceSeed:r.practiceSeed??null,
         escaped,chaseCount,convertedChases,taskPoints,slots,win:r.status==='complete'?r.win:null,
         lead:r.status==='complete'?r.lead:null,truncated:!!r.truncated,chaseDurations:r.chases.map(c=>c.duration)}
}

export function groupLogs(records) {
 const seen=new Map(), groups=new Map()
 let invalid=0,duplicates=0,conflicts=0
 for(const raw of records){
  const r=normalize(raw)
  if(!r){invalid++;continue}
  if(!seen.has(r.matchId)){seen.set(r.matchId,r);continue}
  const old=seen.get(r.matchId)
  if(!old||JSON.stringify(old)===JSON.stringify(r)){duplicates++;continue}
  seen.set(r.matchId,null);conflicts++
 }
 for(const r of seen.values()){
  if(!r)continue
  const bots=['hunter','runner'].map(team=>r.slots.filter(p=>p.ai&&p.team===team).length)
  const sides=[bots[0]&&bots[0]+' 名 AI 抓捕者',bots[1]&&bots[1]+' 名 AI 逃跑者'].filter(Boolean).join(' + ')
  const key=[r.build,r.configId,r.hunters+'v'+r.runners,sides?sides+' · '+(r.hard?'困难':'正常'):'全真人'].join(' · ')
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(r)
 }
 return {invalid,duplicates,conflicts,groups:[...groups].map(([label,rows])=>{
  // Keep seed comparisons outside the aggregate. Replaying an opening is a
  // distinct attempt, while duplicate imports of the same match count once.
  const attempts=rows.filter(r=>r.practiceSeed!=null).map(r=>({
   seed:r.practiceSeed,hunters:r.slots.filter(p=>p.team==='hunter').map(p=>p.talent),
   runners:r.slots.filter(p=>p.team==='runner').map(p=>p.talent),
   result:r.status==='partial'?'不完整':r.status==='aborted'?'提前结束':r.disconnected?'断线':r.win,
   firstCapture:r.firstCapture,taskPoints:r.taskPoints,escaped:r.escaped,duration:r.duration
  }))
  return {label,...summarize(rows),attempts}
 })}
}
