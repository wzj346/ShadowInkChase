import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {Room,PROTOCOL,mismatch} from './js/room.js'
import {motionBudget,recoveryCopy,restoreStandby,transport,windowStats,projectState,validSnapshot,validCommand} from './js/network.js'
import {newPractice,act,tick} from './js/match.js'
import {limitX,limitZ} from './js/frontier.js'
import {visibleJobs} from './js/balance-intel.js'

const server=new Room()
function enter(id,create=false,v=PROTOCOL){
 const inbox=[],c=server.connect({},data=>inbox.push(JSON.parse(data)))
 const send=m=>c.message(JSON.stringify(m))
 send({id,v,create})
 return {c,send,get last(){return inbox.at(-1)}}
}
const a=enter('A',true),b=enter('B'),c=enter('C')
assert.equal(enter('Old',false,21).last.error,mismatch)
assert(enter('A').last.error)
assert(enter('__proto__').last.error)
const start={host:'B',backup:'C',roles:{A:true},ai:0,hard:false,members:['A','B','C']}
const epoch=a.last.epoch
b.send({start,epoch});assert.equal(a.last.live,false)
a.send({start:{...start,backup:'B'},epoch});assert(a.last.notice&&!server.live)
a.send({start,epoch});assert.equal(b.last.live,true)
assert.equal(c.last.round,1)
const game=b.last
a.send({heartbeat:true})
assert.deepEqual(a.last,{heartbeat:true})
assert.equal(b.last,game)
assert.equal(server.live,true)
b.c.close();b.c.close()
assert.equal(a.last.host,'C');assert.equal(c.last.takeover,true)
assert.equal(c.last.epoch,game.epoch+1)
const again=enter('B')
assert.equal(again.last.host,'C')
b.send({finish:true,epoch:c.last.epoch})
again.send({finish:true,epoch:c.last.epoch})
c.send({finish:true,epoch:game.epoch})
assert(c.last.live)
c.c.close();assert.equal(a.last.live,false);assert(a.last.reason)
console.log('PASS membership, version, host migration, stale owner, absent backup')

// Offline substitutes can steer directly away from an opponent at the shore.
const border=newPractice([{id:'H',h:true},{id:'R',h:false}],0)
const [pursuer,sub]=border.ps
Object.assign(sub,{x:limitX-.01,y:1,z:limitZ-.01,away:Date.now()-5100})
Object.assign(pursuer,{x:sub.x-9,y:1,z:sub.z-9,h:true})
for(let i=0;i<40;i++)tick(border,.05)
assert(validSnapshot(border));assert(sub.x<=limitX&&sub.z<=limitZ)

const state=newPractice([{id:'A',name:'A',h:true},{id:'B',name:'B',h:false}],1)
state.ps.forEach(p=>act(state,p,'ready'))
for(let i=0;i<850;i++)tick(state,.05)
assert.equal(state.phase,'常规')
assert(validSnapshot(state))
const [hunter,runner]=state.ps
runner.path=['private'];runner.seek={private:true};runner.tracked=100;runner.rune=1
state.bots[0].dest={private:true}
Object.assign(runner,{x:11,y:74,z:28})
state.marks=[{h:false,id:'B',label:'private'}]
state.jobs=[{uid:3,x:11,z:28,y:74,born:0,title:'private',to:{private:true}},
 {uid:4,special:true,x:312,z:100,y:70,title:'公开',code:'private'}]
state.t=0
const hidden=projectState(state,'A')
assert.equal(hidden.jobs.length,2)
assert.deepEqual(hidden.jobs.map(j=>[j.x,j.y,j.z]),[[11,74,28],[312,70,100]])
assert(!JSON.stringify(hidden).includes('private'))
assert.equal(hidden.ps[1].rune,undefined)
const localJobs=projectState(state,'B').jobs
assert.equal(localJobs.length,1)
assert.equal(localJobs[0].title,'private')
assert(!('to' in localJobs[0]))
assert.equal(projectState(state,'observer'),null)
state.t=10
const opened=projectState(state,'A')
assert.deepEqual(opened.jobs,hidden.jobs)
assert.deepEqual(visibleJobs(state,hunter)[0],visibleJobs(opened,hunter)[0])
assert.equal(opened.jobs[1].code,undefined)
state.lead='逃跑方';state.t=4;state.doors=[{id:'exit'}]
assert.equal(projectState(state,'A').doors.length,0)
state.t=5;assert.equal(projectState(state,'A').doors.length,1)
runner.away=1000;runner.use=true
const checkpoint=recoveryCopy(state,5990)
restoreStandby(checkpoint,200000)
assert.equal(200000-checkpoint.ps[1].away,4990)
assert(!checkpoint.ps[1].use);assert.equal(runner.away,1000)
assert(!validCommand('blink'));assert(!validCommand('mark',{kind:'constructor'}))
assert(!validCommand('use','false'));assert(validCommand('use',false))
const check=motionBudget()
const p={x:0,y:0,z:0,g:4,warp:0}
const d={...p,dir:{x:0,y:0,z:1},fly:false,lotus:false,dashing:false,windRush:false,attached:false,shade:false,fast:false,blinkSerial:0}
assert(check(p,d,1));assert(!check(p,{...d,dir:null},3));assert(!check(p,{...d,x:500},6))
assert(check(p,{...d,x:200,blinkSerial:1},18))
assert(!check(p,{...d,aim:{x:Infinity,z:0,y:2}},19))
console.log('PASS shared job discovery, public sites, private progress, command types, motion and aim checks')

let time=0
const out=[]
function channel(send){return {readyState:'open',bufferedAmount:0,send}}
const ch=channel(data=>out.push(data)),wire=transport(ch,assert.fail,()=>time)
wire.change(game)
ch.bufferedAmount=140000
for(let i=0;i<1000;i++){wire.send({state:i+1});wire.send({move:i+1})}
wire.send({cmd:'ready'})
assert.equal(out.length,0);assert.equal(wire.stats().pending,3)
time=100;ch.bufferedAmount=0;ch.onbufferedamountlow()
assert.equal(wire.read(out[0]).m.cmd,'ready')
assert.equal(wire.read(out[1]).m.state,1000)
assert.equal(wire.read(out[2]).m.move,1000)
assert(!wire.read(out[2]))
wire.change({...game,epoch:game.epoch+1})
assert(!wire.read(out[0]));assert(!wire.read('['));assert(!wire.read(' '.repeat(70000)))
assert.equal(wire.stats().replaced,1998)
// Simultaneous movement and probes during a brief uplink stall must not
// close the host or flush a backlog of obsolete positions on recovery.
{
 const packets=[]
 const congested=channel(data=>packets.push(JSON.parse(data).m))
 const flow=transport(congested,assert.fail,()=>time)
 flow.change(game)
 congested.bufferedAmount=150000
 for(let i=0;i<=85;i++){
  time+=100
  flow.send({move:i+1});flow.send({state:i+1})
  if(i%30===0){flow.send({ping:time});flow.send({pong:time})}
 }
 assert.equal(flow.stats().skippedProbes,6)
 assert.equal(flow.stats().pending,2)
 congested.bufferedAmount=48000
 flow.send({cmd:'dash'})
 assert.deepEqual(packets,[{cmd:'dash'}])
 congested.bufferedAmount=0
 congested.onbufferedamountlow()
 assert.deepEqual(packets,[{cmd:'dash'},{move:86},{state:86}])
 assert(flow.send({ping:time}))
}
let failed=false
const timeout=transport(ch,()=>failed=true,()=>time)
ch.bufferedAmount=150000;timeout.send({cmd:'ready'});time+=5001;timeout.flush()
assert(failed)
console.log('PASS high water, latest samples, reliable controls, timeout, duplicate and epoch rejection')

// Deterministic virtual application layer. Drop replaceable samples only.
// Reliable commands may be duplicated but cannot disappear or change order.
function run(rtt,jitter,loss){
 let seed=1973,latest=0,events=0,dropped=0
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const q=[],delays=windowStats(),fluctuation=windowStats()
 const lag=()=>Math.max(1,rtt/2+(random()-.5)*jitter)
 const sender=transport(channel(data=>{
  const {m}=JSON.parse(data)
  if(m.state&&m.state.i<600&&random()<loss/100){dropped++;return}
  q.push({data,at:time+lag(),sent:time})
  if(m.cmd||random()<.03)q.push({data,at:time+lag()+70,sent:time})
 }),assert.fail,()=>time)
 const receiver=transport(channel(()=>{}),assert.fail,()=>time)
 sender.change(game);receiver.change(game)
 for(let i=1;i<=600;i++){
  time=i*50;sender.send({state:{i}})
  if(i%30===0)sender.send({cmd:'skill'})
 }
 let prev
 for(const row of q.sort((a,b)=>a.at-b.at)){
  const rec=receiver.read(row.data)
  if(!rec)continue
  if(rec.m.cmd){events++;continue}
  assert(rec.m.state.i>latest);latest=rec.m.state.i
  const ms=row.at-row.sent+lag()
  delays.add(ms);if(prev)fluctuation.add(Math.abs(prev-ms));prev=ms
 }
 assert.equal(events,20);assert.equal(latest,600)
 return [rtt,jitter,loss,dropped,events,latest,delays.report().p50,delays.report().p95,fluctuation.report().p95,sender.stats().outBytes,receiver.stats().rejected]
}
const rows=['targetRttMs,jitterMs,lossPct,droppedOf600,uniqueActions,finalTick,virtualRttP50,virtualRttP95,jitterP95,sentBytes,staleOrDuplicate']
for(const rtt of [50,100,200])for(const jitter of [20,50])for(const loss of [1,3,5])rows.push(run(rtt,jitter,loss).join(','))
if(process.argv.includes('--write'))writeFileSync('reports/network-matrix.csv',rows.join('\n')+'\n')
console.log('PASS 18 virtual conditions, 600 samples and 20 duplicated actions each')
