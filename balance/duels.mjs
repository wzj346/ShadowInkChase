// Offline, fixed-input pursuit benchmark. Two local actors use the same
// movement/skill code as the browser. The host alone decides when a catch occurs.
import {pathToFileURL} from 'node:url'
import {Scene} from 'three'
import {bridges,v} from '../js/terrain.js'
import {act,create,dist,gifts,radius,tick,warp} from '../js/match.js'
import {pursuitRate} from '../js/speed.js'

const lane = bridges.find(a => a.id === 'rain-lagoon')
const forward = v(lane.ux,0,lane.uz)
const at = metres => lane.a.clone().lerp(lane.b,metres/lane.len)
// Include the flat approach on each island for a full 7.5 s sprint.
const offset = -40
const hidden = v(0,400,0) // disable scenery NPCs via regular distance culling
const round = x => Math.round(1000*x)/1000
const duration = 7.5

// No browser, persisted player profiles, or real sound in this process.
export async function runDuels({hz=40,gaps=[9,18,27]}={}) {
  if(![20,40,60].includes(hz) || !gaps.length || gaps.some(x => !Number.isFinite(x) || x<=6 || x>30))
    throw new RangeError('Use 20, 40 or 60 Hz and initial gaps in (6, 30] metres')
  const savedWindow = Object.getOwnPropertyDescriptor(globalThis,'window')
  const savedStorage = Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  const fleets = []
  try {
    Object.defineProperty(globalThis,'window',{configurable:true,value:{}})
    Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
      getItem:()=>JSON.stringify({tasks:[],settings:{population:24},blobs:[]}), setItem:()=>{}
    }})
    const {createFlock,travelSpeed} = await import('../js/flock.js')
    for(let k=0;k<2;k++) fleets.push(createFlock(new Scene(),null))

    function spawn(side,gift,metres) {
      const fleet=fleets[side]
      const a=fleet.blobs.find(b => !b.local && !b.pet && b.d.gift===gift)
      for(const b of fleet.blobs) if(!b.local) b.distant=b!==a
      fleet.stop(a)
      Object.assign(a,{mode:'player',floor:true,sign:1,cool:0,boosting:true,pursuing:false})
      a.p.copy(at(metres))
      return a
    }

    // A straight W + Shift script without camera steering. Retain the flight
    // acceleration from scene.drive and the same movement flags as game.draw.
    function drive(s,p,a,fleet,otherGap,i,skills,metalDelay,boostLaunch) {
      const dt=1/hz
      a.pursuing=p.pursuing
      const dir=forward.clone()
      if(skills) {
        switch(a.d.gift) {
          case '御金':
            if(i%Math.round((.5+metalDelay)*hz)===0) fleet.metal.launch(a,dir,false)
            break
          case '御风':
            if(!i) fleet.wind.flight(a)
            if(!a.windRush && !a.windCd) fleet.wind.rush(a,dir)
            break
          case '御水': fleet.water.flow(a,dir,true,dt); break
          case '遁影':
            if(!i) fleet.cast(a,dir,true)
            a.surge=true
            break
          case '空间':
            // Wait for recovery. A hunter avoids jumping right over the target.
            if(!a.chain && (!p.h || otherGap>=10) && !fleet.cast(a,dir,true)?.blocked)
              act(s,p,'blink')
            break
        }
      }
      if(!a.windRush && !a.launch) {
        const speed=travelSpeed(a,true)
        if(a.fly) a.vel.lerp(dir.multiplyScalar(speed),1-Math.exp(-9*dt)).clampLength(0,speed)
        else { a.vel.x=dir.x*speed; a.vel.z=dir.z*speed }
      }
      // Experiment only. Apply the host's pursuit multiplier to the hunter's
      // current launch, then restore its base speed before the next step.
      const impulse=boostLaunch && p.h && a.d.gift==='御金' && a.launch
      const baseSpeed=impulse?.speed
      if(impulse) impulse.speed=baseSpeed*pursuitRate(a)
      try { fleet.update(dt,(i+1)*dt,a,1,hidden,true) }
      finally { if(impulse) impulse.speed=baseSpeed }
      Object.assign(p,{x:a.p.x,y:a.p.y,z:a.p.z,fly:!!a.fly,lotus:!!a.waterJumps,
        shade:!!a.shading,dashing:!!a.launch,windRush:!!a.windRush,fast:true})
      const along=a.p.clone().sub(lane.a).dot(forward)
      if(!(along>=offset-.01 && along<lane.len+44) || Math.abs(a.p.y-at(along).y)>1.5)
        throw new Error('Actor left the benchmark lane')
    }

    function chase(hunter,runner,gap,{skills=true,delay=[0,0],boostLaunch=false}={}) {
      const s=create([{id:'h',h:true},{id:'r',h:false}],0)
      Object.assign(s,{phase:'常规',left:600,clock:0,events:[]})
      const [h,r]=s.ps
      const actors=[spawn(0,hunter,offset),spawn(1,runner,offset+gap)]
      s.ps.forEach((p,k)=>{
        p.g=gifts.indexOf(actors[k].d.gift)
        warp(p,actors[k].p)
      })
      let caught=null,closest=dist(h,r)
      for(let i=0;i<duration*hz;i++) {
        const before=actors[1].p.clone().sub(actors[0].p).dot(forward)
        s.ps.forEach((p,k)=>drive(s,p,actors[k],fleets[k],before,i,skills,delay[k],boostLaunch))
        closest=Math.min(closest,dist(h,r))
        tick(s,1/hz)
        if(r.hits) {caught=round((i+1)/hz);break}
      }
      return {hunter,runner,gap,caught,closest:round(closest),endRadius:radius(h),
        hunterMetres:round(actors[0].p.clone().sub(at(offset)).dot(forward)),
        runnerMetres:round(actors[1].p.clone().sub(at(offset+gap)).dot(forward))}
    }

    const pairs=gaps.flatMap(gap=>gifts.flatMap(h=>gifts.map(r=>chase(h,r,gap))))
    const controls=gaps.map(gap=>({
      gap,runOnly:chase('御金','御金',gap,{skills:false}),
      slowerInputs:chase('御金','御金',gap,{delay:[.05,.05]})
    }))
    // Change only the runner's key cadence; compare against the 御金 column.
    const laterLaunch=gaps.flatMap(gap=>gifts.map(h=>chase(h,'御金',gap,{delay:[0,.05]})))
    const metalBonus=gaps.flatMap(gap=>gifts.map(r=>chase('御金',r,gap,{boostLaunch:true})))
    const metalBonusControls=gaps.map(gap=>({
      gap,laterRunner:chase('御金','御金',gap,{delay:[0,.05],boostLaunch:true}),
      slowerInputs:chase('御金','御金',gap,{delay:[.05,.05],boostLaunch:true})
    }))
    return {lane:lane.id,hz,duration,gaps,gifts,controls,pairs,laterLaunch,metalBonus,metalBonusControls}
  } finally {
    for(const fleet of fleets) fleet.dispose()
    for(const [key,descriptor] of [['window',savedWindow],['localStorage',savedStorage]]) {
      if(descriptor) Object.defineProperty(globalThis,key,descriptor)
      else delete globalThis[key]
    }
  }
}

function display(report) {
  const {hz,duration,gaps,gifts,controls,pairs,laterLaunch,metalBonus,metalBonusControls}=report
  console.log(`实景直线追逐 · ${report.lane} · ${hz} Hz · 单位为秒，— 表示 ${duration} 秒内未抓到`)
  console.log('双方同向跑，御金每 0.5 秒弹射，御风低飞并风冲，御水桥面穿流，遁影疾影，空间恢复后短闪，抓捕者距对手不足 10 米不闪。')
  console.log('无转向、拦截、升降操作、远距折跃、道具、网络延迟或出生保护。结果仅适用于指定操作，不代表胜率。')
  console.log('仅离线实验让抓捕方的御金弹射速度乘当帧追逐倍率，正式规则中的弹射保持固定速度。')
  for(const gap of gaps) {
    const show=row=>row.caught?.toString()??'—'
    const c=controls.find(row=>row.gap===gap)
    console.log(`\n相距 ${gap} 米，双方只跑步 ${show(c.runOnly)}，御金双方弹射改为每 0.55 秒一次 ${show(c.slowerInputs)}`)
    console.log('| 抓捕 ↓ 逃跑 → | '+gifts.join(' | ')+' | 对照 · 仅逃方御金 0.55 秒 |')
    console.log('|---|'+'---:|'.repeat(gifts.length+1))
    for(const h of gifts) {
      const row=[...pairs,...laterLaunch].filter(r=>r.gap===gap && r.hunter===h)
      console.log('| '+h+' | '+row.map(show).join(' | ')+' |')
    }
    const exp=metalBonusControls.find(c=>c.gap===gap)
    const boosted=[...metalBonus.filter(r=>r.gap===gap),exp.laterRunner]
    console.log('| 御金实验 | '+boosted.map(show).join(' | ')+' |')
    console.log(`\n御金实验下双方弹射均改为每 0.55 秒一次，命中时间 ${show(exp.slowerInputs)}。`)
  }
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const result=await runDuels()
  if(process.argv.includes('--json')) console.log(JSON.stringify(result))
  else display(result)
}
