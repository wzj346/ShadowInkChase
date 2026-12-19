// Metres per second. Apply pursuit once, after selecting the movement mode.
export const NORMAL_SPEED=6, FAST_SPEED=16, FLIGHT_SPEED=24, SHADE_SPEED=28
export const PURSUIT_RATE=1.2
export const pursuitRate=b=>b.pursuing?PURSUIT_RATE:1
export function tierSpeed(b,fast,skill=false){
  return (fast?(skill?22:FAST_SPEED):NORMAL_SPEED)*pursuitRate(b)
}
export function speedFor(b,fast,sea){
  const k=pursuitRate(b)
  if(b.fly)return (fast?FLIGHT_SPEED:12)*k
  if(b.swim&&!b.boat){
    if(b.d.gift!=='御水')return (fast?10:6)*k
    return (fast?(b.p.y<sea-.85?32:28):18)*k
  }
  if(b.shading)return (fast?SHADE_SPEED:20)*k
  return tierSpeed(b,fast||b.flowing,b.waterJumps||b.metalJump||b.flowing)
}
