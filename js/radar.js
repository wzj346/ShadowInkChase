// Horizontal metres from the viewer to the rim of the 360 px canvas.
// Zoom only changes projection. Visibility stays with the host.
export const CLOSE=90,NORMAL=200,WIDE=400
export function createRadarZoom(){
 let radius=NORMAL,linger=0
 return (dt,wide,close,instant=false)=>{
  // Avoid rapid switching when a player passes behind a pillar.
  linger=close?.8:Math.max(0,linger-dt)
  const target=wide?WIDE:linger?CLOSE:NORMAL
  radius=instant?target:radius+(target-radius)*(1-Math.exp(-14*dt))
  if(Math.abs(radius-target)<.5)radius=target
  return radius
 }
}
