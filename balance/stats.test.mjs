import assert from 'node:assert/strict'
import {groupLogs,median,normalize,summarize,wilson} from './stats.mjs'
import {balanceSession} from '../js/balance-session.js'
const sample=(id,overrides={})=>({
 schemaVersion:1,matchId:String(id),build:'C-1',configId:'standard',
 status:'complete',disconnected:false,win:'逃跑方',lead:'抓捕方',
 hunters:1,runners:2,hard:false,hasAI:false,duration:61,escaped:2,
 firstEncounter:10,firstCapture:null,taskPoints:120,
 chaseCount:1,convertedChases:0,chases:[{duration:3}],truncated:false,
 slots:['hunter','runner','runner'].map((team,talent)=>({team,talent,ai:false})),
 ...overrides
})

const a=sample(1)
const b=sample(2,{win:'抓捕方',escaped:1,firstCapture:60,convertedChases:1})
const draw=sample(3,{win:'平局',lead:'持平',escaped:1,firstEncounter:null,chases:[],chaseCount:0})
const ai=sample(4,{hasAI:true,slots:a.slots.map(p=>({...p,ai:p.team==='hunter'}))})
const r=groupLogs([a,b,draw,a,null,sample(5,{status:'partial'}),sample(6,{status:'aborted'}),
 sample(7,{disconnected:true}),ai,sample(8,{build:'C-2'}),sample(9,{configId:'candidate'}),
 sample(10),sample(10,{win:'抓捕方'})])
assert.deepEqual([r.invalid,r.duplicates,r.conflicts,r.groups.length],[1,1,1,4])
const g=r.groups[0]
assert.deepEqual([g.completed,g.draws,g.decisive,g.winRate,g.leadGames,g.comebacks,g.half],[3,1,2,.5,2,1,2])
assert.deepEqual([g.noCapture,g.noEncounter,g.firstEncounter,g.firstCapture,g.chases,g.converted],[2,1,10,60,2,1])
assert.equal(g.escapeRate,4/6)
assert.deepEqual([g.noEscape,g.allEscape],[0,1])
assert.equal(summarize([normalize(sample(11,{escaped:0,win:'抓捕方'}))]).noEscape,1)
assert.equal(g.talents[0].rate,.5)
assert.equal(g.talents[4].rate,null)
assert.equal(summarize([]).duration,null)
assert.equal(summarize([normalize(draw)]).winRate,null)
assert.equal(median([1,4,null,NaN,2,9]),3)
assert.equal(wilson(1,0),null)
const [low,high]=wilson(50,100)
assert(Math.abs(low-.40383)<.0001&&Math.abs(high-.59617)<.0001)
for(const bad of [{firstCapture:-1},{build:'<svg>'},{mode:'script-v1'},{chases:[]},{slots:[]},{win:undefined},{escaped:3}]){
 assert.equal(normalize(sample(1,bad)),null)
}

const saved=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
try{
 const db=new Map()
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
  getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)
 }})
 const logs=balanceSession()
 function match(){
  const s={phase:'常规',t:0,ps:[{id:'secret',h:true,g:0},{id:'other',g:1}],green:0}
  logs.observe(s,0)
  s.phase='结算';s.win='抓捕方';logs.observe(s,.05);logs.finish(s)
 }
 match()
 assert.equal(db.size,0)
 logs.toggle();for(let i=0;i<42;i++)match()
 assert.equal(logs.count,40)
 const batch=JSON.parse(db.get('inkBalance.v1'))
 assert.equal(groupLogs(batch).groups[0].completed,40)
 assert(!JSON.stringify(batch).includes('secret'))
 assert.equal(balanceSession().enabled,false)
 assert.equal(balanceSession().clear(),true)
 assert.equal(db.size,0)
 assert.equal(logs.count,0)
 match()
 assert.equal(logs.count,1,'a stale page must not restore a cleared history')
 assert(logs.clear())
 // The room acknowledgement can arrive several ticks after "End game".
 const stopping={phase:'常规',t:0,ps:[{id:'h',h:true,g:2},{id:'r',g:3}],green:0}
 logs.observe(stopping,0)
 stopping.t=.05;logs.observe(stopping,.05)
 logs.finish(stopping)
 stopping.t=.1;logs.observe(stopping,.05)
 stopping.t=.15;logs.observe(stopping,.05)
 logs.finish(null)
 assert.equal(logs.count,1,'late ticks must not reopen a closed match')
 assert.equal(JSON.parse(db.get('inkBalance.v1'))[0].status,'aborted')
 match()
 assert.equal(logs.count,2,'the next match is a different state object')
 assert(logs.clear())
}finally{
 if(saved)Object.defineProperty(globalThis,'localStorage',saved)
 else delete globalThis.localStorage
}
console.log('PASS 匿名统计、平局与异常隔离、日志去重、分组、存储上限与清空')
