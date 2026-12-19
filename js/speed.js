// Metres per second. Apply pursuit once, after selecting the movement mode.
export const NORMAL_SPEED=6, FAST_SPEED=16, FLIGHT_SPEED=24, SHADE_SPEED=28
export const pursuitBonus=distance=>distance<10?3:distance<20?2:distance<30?1:0
export const bonus=b=>b.pursuing ? b.bonus||0 : 0
export function tierSpeed(b,fast,skill=false){
  return (fast?(skill?22:FAST_SPEED):NORMAL_SPEED)+bonus(b)
}
export function speedFor(b,fast,sea){
  const extra=bonus(b)
  if(b.fly)return (fast?FLIGHT_SPEED:12)+extra
  if(b.swim&&!b.boat){
    if(b.d.gift!=='御水')return (fast?10:6)+extra
    return (fast?(b.p.y<sea-.85?32:28):18)+extra
  }
  if(b.shading)return (fast?SHADE_SPEED:20)+extra
  return tierSpeed(b,fast||b.flowing,b.waterJumps||b.metalJump||b.flowing)
}
