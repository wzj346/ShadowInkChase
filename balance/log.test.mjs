import test from 'node:test'
import assert from 'node:assert/strict'
import {createRecorder} from '../js/balance-log.js'

const match=()=>({
 phase:'常规',t:0,seed:73,hard:true,green:0,room:'secret-room',
 ps:[0,1,2,3].map(i=>({
  id:'secret-id-'+i,name:'private-'+i,x:123456.78,g:i,h:i===0,
  ai:i===0,hits:0,hunts:0,saves:0,score:0
 }))
})
const observe=(s,rec,dt=.05)=>{s.t+=dt;rec.observe(s,dt)}

test('practice, lessons, exploration and cancelled countdown produce no records',()=>{
 const s=match()
 for(const phase of ['练习','探索','身份','结算'])assert.equal(createRecorder({...s,phase}),null)
 assert.equal(createRecorder({...s,tutorial:true}),null)
 s.phase='倒数'
 const r=createRecorder(s)
 observe(s,r)
 assert.equal(r.finish(s),null)
})

test('phase resets, pause, duplicate observation, disconnect, shared rescue and extraction',()=>{
 const s=match()
 s.phase='倒数'
 const r=createRecorder(s,{build:'C-1',configId:'base',matchId:'log-1'})
 const [h,a,b,c]=s.ps
 observe(s,r,3)
 s.phase='常规';s.t=0
 r.observe(s,.05)
 h.pursuing=true
 observe(s,r)
 h.hunts++;a.hits++;a.seal=60
 observe(s,r)
 r.observe(s,.05)
 s.pause=9;r.observe(s,0);s.pause=0
 c.away=987654321
 h.pursuing=false
 observe(s,r)
 c.away=0
 a.seal=0;b.saves=c.saves=.5
 observe(s,r)
 s.ps.reverse()
 a.score=s.green=15
 s.phase='撤离';s.lead='逃跑方';s.t=0
 r.observe(s,.05)
 observe(s,r)
 a.out=b.out='撤离';a.score+=15;b.score+=15
 h.pursuing=true;h.hunts++;c.out='淘汰';c.hits++
 s.phase='结算';s.win='逃跑方';s.t=0
 const snapshot=structuredClone(s)
 r.observe(s,.05)
 const log=r.finish(s)
 assert.deepEqual(s,snapshot)
 assert.equal(log.status,'complete')
 assert.equal(log.win,log.lead)
 assert.deepEqual([log.duration,log.firstEncounter,log.firstCapture],[.35,.05,.1])
 assert.deepEqual([log.hunters,log.runners,log.hasAI,log.hard],[1,3,true,true])
 assert.equal(log.disconnected,true)
 assert.deepEqual([log.captures,log.rescues,log.taskPoints,log.escaped],[2,1,15,2])
 assert.deepEqual(log.slots.map(p=>p.taskPoints),[0,15,0,0])
 assert.deepEqual(log.slots.map(p=>p.rescueCredit),[0,0,.5,.5])
 assert.equal(log.slots[1].sealedSeconds,.1)
 assert.equal(log.chaseCount,2)
 assert.equal(log.convertedChases,2)
 assert.deepEqual(log.chases.map(x=>x.duration),[.1,.05])
 assert.equal(log.events.filter(x=>x.type==='rescue').length,1)
 assert.equal(log.events.at(-1).type,'finish')
 assert.equal(new Set(log.events.map(e=>e.id)).size,log.events.length)
 assert.doesNotMatch(JSON.stringify(log),/secret|private|123456\.78|987654321/)
 assert.strictEqual(r.finish(null),log)
})

test('swept captures without pursuit never inflate conversion, no invented encounter',()=>{
 const s=match(),r=createRecorder(s)
 s.ps[0].hunts++
 observe(s,r,.1)
 const log=r.finish(null)
 assert.equal(log.status,'aborted')
 assert.equal(log.firstEncounter,null)
 assert.equal(log.firstCapture,.1)
 assert.equal(log.convertedChases,0)
 assert.equal(log.captures,1)
 assert.ok(log.matchId)
})

test('a missing tick or a late host cannot masquerade as a complete game',()=>{
 for(const reason of ['gap','takeover','late','final']){
  const s=match()
  if(reason==='late')s.t=1
  if(reason==='final')s.phase='撤离'
  const r=createRecorder(s,{takeover:reason==='takeover'})
  if(reason==='gap')s.t+=1
  observe(s,r)
  Object.assign(s,{phase:'结算',win:'平局',t:0})
  r.observe(s,.05)
  const log=r.finish(s)
  assert.equal(log.status,'partial')
  assert.equal(log.firstEncounter,null)
  assert.equal(log.firstCapture,null)
 }
})

test('record limits do not truncate counters, elapsed time excludes lost pursuit frames',()=>{
 const s=match(),r=createRecorder(s)
 for(let n=0;n<300;n++){
  s.ps[0].pursuing=true;observe(s,r)
  s.ps[0].pursuing=false;observe(s,r)
 }
 Object.assign(s,{phase:'结算',win:'提前结束',abort:true})
 r.observe(s,.05)
 const log=r.finish(s)
 assert.equal(log.status,'aborted')
 assert.equal(log.win,null)
 assert.equal(log.truncated,true)
 assert.equal(log.chaseCount,300)
 assert.equal(log.events.length,512)
 assert.equal(log.chases.length,256)
 assert.ok(log.chases.every(chase=>chase.duration===.05&&!chase.caught))
})
