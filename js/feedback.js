import * as audio from './audio.js'
import {decks} from './terrain.js'
import {sea} from './frontier.js'
import {OPEN_SECONDS} from './match.js'
import {createBrush} from './feedback-brush.js'
export {inkMaterial} from './feedback-brush.js'

const areas={
  home:'court',town:'court',bamboo:'bamboo',maple:'stone',ruin:'stone',
  snow:'frost',aurora:'frost',temple:'sky',steps:'sky',star:'sky',
  mirror:'mirror',under:'mirror',pool:'water',reef:'water',lotusLake:'water'
}
const activePhases=new Set(['练习','探索','常规','撤离'])
const skills=new Set(['wind','water','metal','shade','space','gate'])
const important=new Set(['seal','catch','free','rescue','task','guide','exit','out'])

export function regionFor(p,sign=1){
  if(!p)return 'court'
  if(p.y<sea-.85&&sign===1)return 'deep'
  let nearest=null,best=Infinity
  for(const d of decks){
    if(sign!==d.sign)continue
    const x=d.p.x-p.x,z=d.p.z-p.z,y=d.p.y-p.y
    const score=x*x+z*z+3*y*y
    if(score<best){nearest=d;best=score}
  }
  return areas[nearest?.id]??(p.y>54?'sky':p.y<sea+3?'water':'court')
}

// A compact snapshot of the local actor only. Never scan other players,
// unfiltered jobs, marks or exits to infer events. World feedback is private
// to this renderer. Authoritative outcomes use confirmed owner counters.
function capture(s,p,b,meta){
  const a=b.actor,local=meta.local!==false,self=meta.self??(local?p:null)
  const pos=local&&a?.p||p
  return {
    id:self?.id,seed:s.seed,t:s.t,phase:s.phase,local,view:p.id,g:self?.g,
    x:pos.x,y:pos.y,z:pos.z,warp:self?.warp??0,
    hits:self?.hits??0,hunts:self?.hunts??0,score:self?.score??0,saves:self?.saves??0,
    out:self?.out,seal:!!self?.seal,frozen:!!self?.frozen,exit:self?.exit??0,
    jump:!!self?.jump,gateCd:self?.gateCd??0,
    blink:meta.blinkSerial??self?.blinkSerial??0,
    fly:!!a?.fly,launch:a?.launch,rush:a?.windRush,metal:!!(a?.metalJump||b.flock?.metal?.moving),
    water:a?.waterJumps??0,flow:!!(a?.flowing||a?.climbing),shade:!!a?.shading,
    floor:!!a?.floor,swim:!!a?.swim,cast:a?.cast??0,aim:!!(a?.aiming||b.target)
  }
}

export function createFeedback(b){
  const brush=createBrush(b.scene)
  const seen=new Set()
  let previous=null,serial=0,events=0,air=0,region='court',regionAge=0,paused=false
  const last=[]
  function clear(){
    previous=null;serial=events=air=regionAge=0;region='court';paused=false
    seen.clear();last.length=0
    brush.clear()
    audio.clearSound()
  }
  function frame(s,p,dt,options={},meta={}){
    if(!s||!p){if(previous||paused)clear();return}
    const stop=!!(s.pause||meta.paused||globalThis.document?.hidden)
    if(stop){
      if(!paused){paused=true;previous=null;brush.clear();audio.pauseSound(true)}
      return
    }
    if(paused){paused=false;audio.pauseSound(false)}
    audio.configure(options)
    const now=capture(s,p,b,meta),old=previous
    const playing=activePhases.has(s.phase)
    const fresh=old&&old.seed===now.seed&&old.id===now.id&&dt<=.3&&
      (old.phase!==now.phase||now.t>=old.t&&now.t-old.t<=1)
    const switchView=!old||old.local!==now.local||old.view!==now.view||old.g!==now.g
    const muted=!now.local||!!now.out||!playing
    if(!fresh||switchView||old?.phase!==now.phase){
      brush.clear();air=0
      if(old&&!fresh)audio.clearSound()
      if(!old||old.seed!==now.seed||old.id!==now.id)seen.clear()
    }
    let skill=false
    function emit(kind,identity,position=now){
      const id=kind+'|'+identity
      if(seen.has(id))return
      if(seen.size>=96)seen.delete(seen.values().next().value)
      seen.add(id)
      if(last.length===12)last.shift()
      last.push(kind);events++
      if(skills.has(kind))skill=true
      audio.feedbackSound(kind,events)
      if(!now.local||options.feedbackEffects===false)return
      if(kind==='space'||kind==='gate')brush.stamp(kind,old)
      brush.stamp(kind,position,important.has(kind)?1:0)
    }
    if(fresh){
      if(now.out&&!old.out&&old.local){
        if(now.out==='撤离')emit('exit',now.warp)
        if(now.out==='淘汰')emit('out',now.hits)
      }
      if(!muted&&!switchView){
        if(now.hunts>old.hunts)emit('catch',now.hunts)
        if(now.seal&&!old.seal)emit('seal',now.hits)
        if(!now.seal&&old.seal&&now.warp>old.warp)emit('free',now.warp)
        if(now.saves>old.saves)emit('rescue',now.saves)
        if(now.score>old.score&&old.phase==='常规')emit('task',now.score)
        if(now.exit>=OPEN_SECONDS&&old.exit<OPEN_SECONDS)emit('guide',now.warp)
        if(now.warp>old.warp&&old.jump&&!now.jump&&now.gateCd>0)emit('gate',now.warp)
        if(!now.seal&&!now.frozen&&now.warp===old.warp&&old.phase===now.phase){
          const blink=now.blink>old.blink
          if(blink&&now.g===4)emit('space',now.blink)
          else if(now.g===0&&(now.launch&&now.launch!==old.launch||now.metal&&!old.metal))emit('metal',++serial)
          else if(now.g===1&&(now.rush&&now.rush!==old.rush||now.fly&&!old.fly||now.cast>old.cast+.12))emit('wind',++serial)
          else if(now.g===2&&(now.water>old.water||now.flow&&!old.flow))emit('water',++serial)
          else if(now.g===3&&(now.shade&&!old.shade||blink))emit('shade',++serial)
          if(!skill&&(old.aim&&!now.aim||old.jump&&!now.jump))emit('cancel',++serial)
          if(!now.floor&&!now.swim&&!now.fly)air+=dt
          else {
            if(now.floor&&!old.floor&&air>.29&&!skill&&!blink)emit('step',++serial)
            air=0
          }
        }else air=0
      }
    }
    const ongoing=muted||options.feedbackEffects===false?null:
      now.seal?'seal':now.jump||now.aim?'charge':null
    brush.draw(dt,{camera:b.camera,eye:b.eye,low:options.q==='low',reduce:!!options.reduceMotion,
      anchor:now,ongoing})
    if(!fresh||switchView||regionAge>=.3){
      region=regionFor(now,now.local?b.actor?.sign:1)
      regionAge=0
    }
    regionAge+=dt
    if(playing)audio.soundscape(region,s.phase,s.left,!muted&&now.fly,!muted)
    else if(old&&activePhases.has(old.phase))audio.endScene()
    previous=now
  }
  function dispose(){clear();brush.dispose()}
  return {frame,clear,dispose,stats:()=>({events,last:[...last],region,...brush.stats()})}
}
