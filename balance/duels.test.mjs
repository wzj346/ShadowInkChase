import assert from 'node:assert/strict'
import {runDuels} from './duels.mjs'
import {FAST_SPEED,FLIGHT_SPEED,SHADE_SPEED,PURSUIT_RATE} from '../js/speed.js'

const base=await runDuels()
assert.deepEqual(await runDuels(),base,'Results should not depend on the randomly generated NPCs')
assert.equal(base.pairs.length,75)
assert.equal(base.laterLaunch.length,15)
const keys=new Set(base.pairs.map(r=>[r.gap,r.hunter,r.runner].join('/')))
for(const gap of [9,18,27]) for(const h of base.gifts) for(const r of base.gifts)
  assert.ok(keys.has([gap,h,r].join('/')))
for(const r of [...base.pairs,...base.laterLaunch,...base.metalBonus]) {
  assert.ok(r.caught===null || (r.caught>0 && r.caught<=base.duration))
  assert.ok(r.closest>=0 && r.closest<=r.gap+.001)
}
assert.equal(PURSUIT_RATE,1.3)
for(const report of [base,await runDuels({hz:20}),await runDuels({hz:60})]) {
  const {hz,controls,pairs,laterLaunch,duration,metalBonus,metalBonusControls}=report
  const {runOnly,slowerInputs}=controls.find(c=>c.gap===18)
  const same=name=>pairs.find(r=>r.gap===18 && r.hunter===name && r.runner===name)
  const boostedTravel=(r,firstSpeed)=>r.runnerMetres*PURSUIT_RATE-firstSpeed*(PURSUIT_RATE-1)/hz
  // The host grants pursuit after the first movement step. The same
  // multiplier closes every subsequent metre, including across 20 and 10 m.
  for(const {gap,runOnly:run} of controls){
    const expected=(gap-run.endRadius)/(FAST_SPEED*(PURSUIT_RATE-1))
    assert.ok(run.caught>expected && run.caught<=expected+2/hz+.001)
    assert.ok(Math.abs(run.hunterMetres-boostedTravel(run,FAST_SPEED))<.003)
  }
  assert.ok(Math.abs(runOnly.runnerMetres-FAST_SPEED*runOnly.caught)<.02)
  const wind=same('御风'), water=same('御水'), shade=same('遁影'), space=same('空间')
  assert.equal(wind.endRadius,6)
  assert.ok(wind.runnerMetres>FLIGHT_SPEED*wind.caught)
  assert.equal(water.endRadius,4)
  assert.ok(Math.abs(water.runnerMetres-22*water.caught)<.02)
  assert.equal(shade.endRadius,3)
  assert.ok(Math.abs(shade.runnerMetres-SHADE_SPEED*shade.caught)<.02)
  // Five recovered 10 m blinks before the earlier capture, allowing for
  // the report's millisecond rounding.
  assert.ok(space.caught>0 && Math.abs(space.runnerMetres-FAST_SPEED*space.caught-50)<.02)
  // Fixed impulses carry no pursuit bonus. Keep the 50 ms cadence sensitivity
  // visible if the chain rules or the bridge geometry change.
  const gold=same('御金')
  assert.equal(gold.caught,null)
  assert.equal(gold.hunterMetres,gold.runnerMetres)
  assert.ok(gold.runnerMetres>33*duration)
  assert.ok(slowerInputs.runnerMetres<gold.runnerMetres-50)
  const delayed=laterLaunch.find(r=>r.gap===18 && r.hunter==='御金')
  assert.ok(delayed.caught>0 && delayed.caught<2)
  // Same launch cadence for both actors. Only the first movement step is
  // unboosted. Restoring each step's impulse prevents compounding.
  const key=({gap,hunter,runner})=>[gap,hunter,runner]
  assert.deepEqual(metalBonus.map(key),pairs.filter(r=>r.hunter==='御金').map(key))
  const mirrors=metalBonus.filter(r=>r.runner==='御金')
  assert.ok(Math.abs(mirrors[0].caught-.72)<2/hz)
  assert.ok(Math.abs(mirrors[1].caught-1.5)<1.5/hz)
  assert.ok(Math.abs(mirrors[2].caught-2.44)<1.6/hz)
  for(const r of mirrors){
    assert.ok(r.caught>0&&r.caught<duration)
    assert.ok(Math.abs(r.hunterMetres-boostedTravel(r,26))<.003)
    assert.ok(r.closest<=r.endRadius+.001)
  }
  const control=metalBonusControls.find(c=>c.gap===18)
  assert.ok(control.laterRunner.caught>1.1 && control.laterRunner.caught<1.2 && control.laterRunner.caught<delayed.caught)
  assert.ok(Math.abs(control.slowerInputs.caught-2)<1.1/hz)
}
console.log('PASS 五天赋实景直线追逐、按键间隔对照、御金追逐加速离线实验、20/40/60 Hz 复测')
