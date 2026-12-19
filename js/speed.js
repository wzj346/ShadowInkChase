// World units are metres. The host grants this multiplier only during pursuit.
export const MAX_SPEED=100
export const PURSUIT_MULTIPLIER=1.2
export const speedFactor=actor=>actor.pursuing?PURSUIT_MULTIPLIER:1
