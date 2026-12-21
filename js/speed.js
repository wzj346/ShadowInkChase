// Metres per second. Apply pursuit once, after selecting the movement mode.
export const NORMAL_SPEED=16, FAST_SPEED=NORMAL_SPEED, FLIGHT_SPEED=24, SHADE_SPEED=28
export const PURSUIT_RATE=1.3, PURSUIT_RANGE=35
export const LIGHT_BONUS=.4,HUNT_BONUS=.25
export function pursuitRate(b){
 const actor=b.inkState||b
 return (b.pursuing?PURSUIT_RATE:1)+(actor.haste?(actor.h?HUNT_BONUS:LIGHT_BONUS):0)
}
export const isNight=clock=>clock>=700
export const shadowSpeed=(night,surge)=>night?(surge?34:26):(surge?SHADE_SPEED:20)
export function tierSpeed(b,fast,skill=false){
  return (skill?(fast?22:6):NORMAL_SPEED)*pursuitRate(b)
}
export function speedFor(b,fast,sea){
  const k=pursuitRate(b)
  if(b.focused)return 6
  if(b.fly)return (fast?FLIGHT_SPEED:12)*k
  if(b.swim&&b.boat)return (fast?FAST_SPEED:6)*k
  if(b.swim){
    if(b.d.gift!=='御水')return (fast?10:6)*k
    return (fast?(b.p.y<sea-.85?32:28):18)*k
  }
  if(b.shading)return shadowSpeed(b.night,fast)*k
  if(b.night&&b.d?.gift==='遁影')return 20*k
  if(b.inkState&&!fast&&!b.flowing&&(b.waterJumps||b.metalJump))return NORMAL_SPEED*k
  return tierSpeed(b,fast||b.flowing,b.waterJumps||b.metalJump||b.flowing)
}
