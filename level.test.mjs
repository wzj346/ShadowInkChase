// Run separately with: node level.test.mjs
import assert from 'node:assert/strict'
import {audit} from './tools/level-audit.mjs'
import {humanReport,schedule} from './tools/level-playtest.mjs'
import {page} from './tools/level-report.mjs'
import {routes,samples,scrimmage} from './tools/level-routes.mjs'
import {seeded} from './tools/level-world.mjs'
import {gifts} from './js/match.js'

const original=Math.random
assert.throws(()=>seeded(37,()=>{throw new Error('fixture')}),/fixture/)
assert.equal(Math.random,original)

// No shortcut through a failed edge. A reverse direction must have its own evidence.
const edge=(from,to,seconds,ok=true)=>({id:from+'-'+to,from,to,sprint:{seconds,ok}})
const demo=routes([edge('A','B',2),edge('B','C',3),edge('A','C',1,false),edge('C','A',8)])
assert.equal(demo.shortest('A','C').seconds,5)
assert.equal(demo.shortest('C','A').seconds,8)
assert.equal(demo.shortest('A','C','sprint','A-B'),null)
assert.equal(demo.alternate(demo.shortest('A','C')),null)

const report=await audit(2200,12)
const {world,edges,probes,docks,exits,cases,gates,script,rounds,summary:s}=report
assert.equal(Math.random,original)
assert.equal(world.grid.heights.length,world.grid.rows*world.grid.cols)
assert.ok(world.obstacles.length>world.staticObstacles&&world.rooftops.length&&world.render.length)
assert.ok(world.nodes.every(n=>n.support&&n.center.every(Number.isFinite)))
assert.equal(world.nodes.find(n=>n.id==='under').sign,-1)
assert.notEqual(world.nodes.find(n=>n.id==='under').center[1],world.nodes.find(n=>n.id==='gate').center[1])
assert.equal(edges.length,2*world.paths.filter(p=>!p.lift).length)
assert.ok(edges.length>=182)
assert.equal(docks.length,world.docks.length*2)
assert.equal(s.dockFailures,0)
for(const e of edges){
  assert.ok(e.span.ok&&e.sprint.ok&&e.walk.ok,e.from+' → '+e.to)
  assert.ok(e.sprint.seconds<e.walk.seconds&&e.sprint.blink===0)
  assert.ok(e.rays.every(ray=>typeof ray==='boolean'))
}
assert.equal(probes.length,s.decks*(gifts.length+1)*2)
assert.equal(s.qualityDivergence,0)
for(const p of probes){
  assert.ok(p.ok||p.fail&&p.trace.length)
  assert.ok(p.roles.every(r=>!r.hunterUse))
  if(p.ok)assert.ok(p.roles.every(r=>r.runnerUse))
  if(p.blink)assert.equal(p.mode,'空间')
}
for(const mode of gifts)assert.ok(probes.some(p=>p.ok&&p.mode===mode&&p.used))
assert.equal(s.spawnFailures+s.finalFailures+s.cargoFailures+s.missingRoutes,0)
assert.equal(s.unknown,0)
assert.equal(s.gateFailures,0)
assert.ok(gates.some(g=>g.cargo&&g.completed&&g.charge===5))
assert.ok(gates.filter(g=>g.left===60).every(g=>!g.completed))
assert.ok(exits.every(e=>e.distance>245&&e.path[0]===e.from&&e.path.at(-1)===e.to))
const short=exits.find(e=>e.replay>0&&e.replay<30&&e.walk>30&&e.alternate>e.seconds)
assert.ok(short?.replay>0&&short.replay<30&&short.walk>30)
assert.ok(short.alternate>short.seconds)
for(const kind of ['hold','cargo','glyph','route','exit','rescue'])
  assert.ok(cases.some(c=>c.ok&&c.kind===kind),kind)
assert.ok(script.every(r=>r.source==='script'&&r.complete))
assert.deepEqual(scrimmage(s.first),script[0])
assert.deepEqual(samples(routes(edges),s.first,1),rounds.filter(r=>r.seed===s.first))
assert.ok(page(report).includes('山海路径核验'))

const scheduleRows=schedule(2200)
assert.deepEqual(scheduleRows,schedule(2200))
assert.equal(new Set(scheduleRows.map(r=>r.host)).size,6)
assert.equal(scheduleRows.filter(r=>r.slots.find(s=>s.code===r.host).team==='hunter').length,3)
for(const slot of scheduleRows[0].slots){
  const team=scheduleRows.map(r=>r.slots.find(s=>s.code===slot.code))
  assert.equal(team.filter(t=>t.team==='hunter').length,3)
  assert.equal(new Set(team.map(t=>t.talent)).size,5)
}
assert.equal(humanReport(scheduleRows).accepted,0)
assert.equal(humanReport([]).status,'未测')
const fixture={...scheduleRows[0],reviewed:true,build:'fixture',configId:'base',matchId:'case-1',
  duration:120,win:'平局',status:'complete',observations:[
    {area:'town',code:'A',kind:'enter',at:2},{area:'town',code:'A',kind:'leave',at:7},
    {area:'maple',code:'A',kind:'enter',at:20}
  ]}
const host={...fixture,schemaVersion:1,hunters:3,runners:3,slots:fixture.slots.map(p=>(
  {team:p.team,ai:false,talent:gifts.indexOf(p.talent)}
))}
const checked=humanReport([fixture],[host])
assert.equal(checked.accepted,1)
assert.equal(checked.groups[0].wilson95,null)
assert.equal(Object.values(checked.groups[0].areas)[0].observedSeconds,5)
assert.ok(!JSON.stringify(checked).includes(fixture.matchId))
assert.equal(humanReport([fixture],[{...host,win:'抓捕方'}]).accepted,0)
assert.equal(humanReport([fixture,fixture]).rejected.duplicate,2)
assert.equal(humanReport([{...fixture,hasAI:true}]).accepted,0)
assert.equal(humanReport([{...fixture,observations:[{kind:'bad'}]}]).accepted,0)
assert.equal(humanReport([{...fixture,firstCapture:130}]).accepted,0)
const two=humanReport([fixture,{...fixture,matchId:'case-2',win:'逃跑方'}])
assert.equal(two.groups[0].runnerShare,1)
assert.equal(two.groups[0].decisive,1)
console.log('关卡审计通过，'+edges.length+' 条有向桥路，'+probes.length+' 组技能及步行探测，'+s.under30+' 条出口短路线。未读入真人数据。')
