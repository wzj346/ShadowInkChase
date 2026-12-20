import {mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {parseArgs} from 'node:util'
import {fileURLToPath} from 'node:url'
import {availableParallelism} from 'node:os'
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads'
import {runMatch} from './simulate.mjs'
import {runDuels} from './duels.mjs'
import {summarize} from './stats.mjs'
import {guardsNearestExit} from '../js/match.js'

const {values}=parseArgs({options:{
 count:{type:'string',default:'250'},seed:{type:'string',default:'20261219'},step:{type:'string',default:'.05'}
}})
const count=Number(values.count),seed=Number(values.seed),step=Number(values.step)
if(!Number.isInteger(count)||count<1||count>10000)throw Error('Use 1–10000 games per lineup')
if(!Number.isInteger(seed)||seed<0||seed+40000+count-1>0xffffffff)throw Error('Invalid seed range')
const teams=[[1,1],[1,2],[1,3],[2,4],[3,3]]
function compare(h,r,first,n,batch,options={}){
 const label=h+'v'+r,rows=[],samples=[]
 const defensive=guardsNearestExit(h,r,!!options.hard)
 const check={label,batch,first,n,oldWins:0,nearWins:0,oldDraws:0,nearDraws:0,toRunner:0,toHunter:0,oldWipes:0,nearWipes:0,options}
 for(let i=0;i<n;i++){
  const run=patrol=>runMatch(first+i,h,r,{step,...options,patrol})
  const record=run('auto')
  const near=defensive?record:run('nearest')
  const old=defensive?run('random'):record
  for(const key of ['regular','lead','red','green'])assert.equal(old[key],near[key],'regular phase changed: '+key)
  for(const row of [old,near]){
   if(row.status!=='complete'||row.disconnected)throw Error('Incomplete script run '+row.matchId)
   const {events,chases,chaseDurations,slots,...sample}=row
   samples.push(JSON.stringify({batch,...sample}))
  }
  if(old.win==='逃跑方')check.oldWins++
  if(near.win==='逃跑方')check.nearWins++
  if(old.win==='平局')check.oldDraws++
  if(near.win==='平局')check.nearDraws++
  if(old.win==='逃跑方'&&near.win==='抓捕方')check.toHunter++
  if(near.win==='逃跑方'&&old.win==='抓捕方')check.toRunner++
  if(!old.escaped)check.oldWipes++
  if(!near.escaped)check.nearWipes++
  if(batch==='initial')rows.push(record)
 }
 if(batch!=='initial')return {check,samples}
 const summary=summarize(rows)
 const teamWins=(team)=>rows.filter(x=>x.lead===team&&x.win===team).length
 const leads=(team)=>rows.filter(x=>x.lead===team).length
 const group={label,...summary,hunterLeads:leads('抓捕方'),runnerLeads:leads('逃跑方'),
  hunterHolds:teamWins('抓捕方'),runnerHolds:teamWins('逃跑方')}
 return {check,samples,group}
}
if(!isMainThread){
 parentPort.postMessage(compare(...workerData))
}else{
 const jobs=[
  ...teams.map(([h,r])=>[h,r,seed,count,'initial']),
  ...[1,3].map(r=>[1,r,seed+10000,2*count,'holdout']),
  [1,1,seed+40000,count,'hard',{hard:true}],
  [1,3,seed+40000,Math.ceil(count/2),'hard',{hard:true}],
  // Skip every other opening beat. The old 1.5 s cadence no longer misses
  // any questions in a multi-runner game. Keep the same seeds as above.
  ...[[1,1],[1,3],[3,3]].map(([h,r])=>[h,r,seed,count,'slow',{runeSeconds:r===1?2:3}]),
  [1,1,seed+40000,count,'hardSlow',{hard:true,runeSeconds:2}]
 ]
 // Isolate each seeded RNG, bound CPU use and preserve the file order.
 const results=[]
 let next=0
 async function collect(){
  while(next<jobs.length){
   const i=next++
   results[i]=await new Promise((resolve,reject)=>{
    const w=new Worker(new URL(import.meta.url),{workerData:jobs[i]})
    w.once('message',resolve)
    w.once('error',reject)
    w.once('exit',code=>reject(Error('Worker exited before returning results: '+code)))
   })
   const c=results[i].check
   console.log(c.batch,c.label,'随机巡逻与近门防守的逃跑胜局',c.oldWins,c.nearWins,'/',c.n)
  }
 }
 await Promise.all(Array.from({length:Math.min(4,availableParallelism())},collect))
 const samples=results.flatMap(r=>r.samples),checks=results.map(r=>r.check)
 const groups=results.map(r=>r.group).filter(Boolean)
 const {build,configId}=JSON.parse(samples[0])
 const duels=await runDuels()
 const snapshot={build,configId,count,seed,step,duels,groups,checks}
 const root=new URL('../build/balance/',import.meta.url)
 mkdirSync(root,{recursive:true})
 writeFileSync(new URL('matches.jsonl',root),samples.join('\n')+'\n')
 writeFileSync(new URL('summary.json',root),JSON.stringify(snapshot,null,2)+'\n')
 console.log(fileURLToPath(root),build,configId)
}
