// World units are metres. The host grants the multiplier only during pursuit.
export const NORMAL_SPEED=6
export const FAST_SPEED=25
export const SKILL_SPEED=35
export const PURSUIT_MULTIPLIER=1.2
export const speedFactor=actor=>actor.pursuing?PURSUIT_MULTIPLIER:1
export function tierSpeed(actor,fast,skill=false){
  return (fast?(skill?SKILL_SPEED:FAST_SPEED):NORMAL_SPEED)*speedFactor(actor)
}
