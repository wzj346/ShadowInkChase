import assert from 'node:assert/strict'
import {runMatch} from './simulate.mjs'
import {normalize,summarize} from './stats.mjs'
import {verdict} from '../js/match.js'

const rng=Math.random
const rows=[]
for(const [hunters,runners] of [[1,1],[1,2],[1,3],[2,4],[3,3]]){
 const r=runMatch(20261219,hunters,runners)
 rows.push(r)
 assert.equal(Math.random,rng)
 assert.equal(r.status,'complete')
 assert.equal(normalize(r),null,'do not pool simulated games with playtest logs')
 assert.equal(r.hunterTalents.length,hunters)
 assert.equal(new Set(r.runnerTalents).size,runners)
 assert.equal(r.taskPoints,r.green)
 assert.equal(r.captures,r.slots.reduce((n,p)=>n+p.hits,0))
 const regularHits=r.events.filter(e=>e.type==='capture'&&e.t<=r.regular).reduce((n,e)=>n+e.count,0)
 assert(r.red>=regularHits*10&&r.red<=regularHits*20&&r.red<=45*runners)
 assert(r.escaped+r.eliminated<=runners)
 assert.equal(r.win,verdict({n:runners,lead:r.lead},r.escaped))
 assert.equal(r.firstEncounter===null,r.chaseCount===0)
 assert.equal(r.firstCapture===null,r.captures===0)
 assert(r.regular>0&&r.duration>=r.regular&&r.duration-r.regular<=180.25)
 assert(r.convertedChases<=r.captures&&r.convertedChases<=r.chaseCount)
 assert.deepEqual(r.chaseDurations,r.chases.map(c=>c.duration))
 assert(!r.slots.some(p=>'name' in p||'id' in p))
}
assert.equal(summarize(rows).completed,rows.length)
// These seeds leave time to finish the first seal before the phase changes.
// Polling faster than the beat cannot accelerate it. Missing every other
// question should double the solo or multi-runner time, without a wrong key.
function firstSealDuration(row){
 const first=row.events.find(e=>e.type==='seal')
 assert(first,'fixture needs a sealed runner')
 const release=row.events.find(e=>e.type==='release'&&e.slot===first.slot)
 assert(release&&release.t<row.regular,'fixture needs a release before evacuation')
 return release.t-first.t
}
for(const [baseline,beat] of [[runMatch(20261220,1,1),1],[rows[2],1.5]]){
 const {seed,runners,step}=baseline
 assert.match(baseline.configId,/^s2-/)
 assert.equal(firstSealDuration(baseline),12*beat)
 assert.equal(firstSealDuration(runMatch(seed,1,runners,{runeSeconds:step})),12*beat)
 assert.equal(firstSealDuration(runMatch(seed,1,runners,{runeSeconds:2*beat})),24*beat)
}
for(const [i,row] of rows.entries()){
 const policy=i===2?'nearest':'random'
 const same=runMatch(row.seed,row.hunters,row.runners,{patrol:policy})
 assert.deepEqual(same.events,row.events,'at normal difficulty the default should affect only the 1v3 hunter')
 assert.equal(same.win,row.win)
}
for(const [h,r,patrol] of [[1,1,'nearest'],[1,2,'random'],[1,3,'nearest'],[3,3,'random']]){
 const baseline=runMatch(20261219,h,r,{hard:true})
 assert.deepEqual(baseline.events,runMatch(20261219,h,r,{hard:true,patrol}).events)
}
assert.throws(()=>runMatch(1,1,3,{patrol:'missing'}),RangeError)
// A finer time step, different difficulty and different rune cadence are
// separate experiments. None can change a repeated baseline, even with caches.
const alternate=runMatch(20261219,1,3,{hard:true,step:.1,runeSeconds:1.25})
assert.equal(alternate.status,'complete')
assert.notEqual(alternate.configId,rows[2].configId)
assert.deepEqual(runMatch(20261219,1,3),rows[2])
assert.notEqual(runMatch(20261220,1,3).matchId,rows[2].matchId)
for(const args of [[0,0,3],[1,1,10],[-1,1,1],[1,4,1],[1,1,1,{step:1}],[1,1,1,{runeSeconds:0}]]){
 assert.throws(()=>runMatch(...args),RangeError)
}
assert.equal(Math.random,rng)
console.log('PASS seeded complete matches, both teams, event consistency, repeatability and isolation')
