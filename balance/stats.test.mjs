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

// A legacy importer could put 1v1 hunter AI and 1v1 runner AI in the same
// group. Verify side separation even with the same build and configuration.
const oneBot=(id,team,extra={})=>sample(id,{hasAI:true,runners:1,escaped:1,
 slots:a.slots.slice(0,2).map(p=>({...p,ai:p.team===team})),...extra})
const runnerAI=oneBot('escape','runner',{practiceSeed:1})
const mixed=groupLogs([oneBot('guard','hunter'),runnerAI,runnerAI,
 {...runnerAI,matchId:'replay',status:'aborted'},
 {...runnerAI,matchId:'hard',hard:true}])
assert.equal(mixed.groups.length,3)
assert.equal(mixed.duplicates,1)
assert.match(mixed.groups[0].label,/AI 抓捕者/)
assert.match(mixed.groups[1].label,/AI 逃跑者.*正常/)
assert.match(mixed.groups[2].label,/AI 逃跑者.*困难/)
assert.equal(mixed.groups[1].completed,1)
assert.deepEqual(mixed.groups[1].attempts.map(a=>[a.seed,a.result]),[[1,'逃跑方'],[1,'提前结束']])
assert.equal(groupLogs([runnerAI,{...runnerAI,practiceSeed:17}]).conflicts,1)
for(const bad of ['<script>',0,1000000])assert.equal(normalize({...runnerAI,practiceSeed:bad}),null)
assert.equal(normalize({...ai,practiceSeed:123}),null)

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
 for(const n of [1,2,3]){
  const ps=[{id:'privateHunter',h:true,g:2},...Array.from({length:n},(_,g)=>({id:'@runner'+g,g,ai:true,h:false}))]
  const s={phase:'倒数',t:0,seed:123,practiceSeed:987654,ps,hard:true,green:0}
  logs.observe(s,0)
  s.phase='常规';logs.observe(s,0)
  s.phase='结算';s.win='抓捕方';logs.observe(s,.05)
 }
 const records=JSON.parse(db.get('inkBalance.v1'))
 assert.equal(records.length,3)
 assert.doesNotMatch(JSON.stringify(records),/privateHunter|@runner/)
 assert(records.every(r=>r.configId==='runner-ai-v1'&&r.practiceSeed===987654&&r.seed===123&&r.hard))
 const analysis=groupLogs(records)
 assert.equal(analysis.groups.length,3)
 assert.deepEqual(analysis.groups[2].attempts[0].runners,[0,1,2])
 assert.deepEqual(analysis.groups[2].attempts[0].hunters,[2])
 assert(logs.clear())
}finally{
 if(saved)Object.defineProperty(globalThis,'localStorage',saved)
 else delete globalThis.localStorage
}
console.log('PASS 匿名统计、平局与异常隔离、日志去重、分组、存储上限与清空')
