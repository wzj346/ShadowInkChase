import * as T from 'three'

// The original model, its anchors, and all game state belong to flock.
// ?art=legacy rolls back scenery and actors. ?ink=sample affects the player only.
const params=new URLSearchParams(globalThis.location?.search||'')
export const legacyArt=params.get('art')==='legacy'
export const inkStyle=legacyArt?'legacy':params.get('ink')||'inkGel'
const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
let minimalMotion=false
export function setInkMotionDisabled(value){minimalMotion=!!value}
const motionAllowed=()=>!minimalMotion&&params.get('motion')!=='off'&&!reduced?.matches
const tones={'普通':0x8dabae,'御金':0xd0a974,'御风':0x7bc0ad,'御水':0x7da9d4,'遁影':0x998cb3,'空间':0xc48c72}
const clamp=T.MathUtils.clamp

// Optical thickness is approximated by the chord through a unit sphere.
// The surface remains depth-writing and opaque: no sorting or scene refraction,
// even with a bubble, the instanced eyes, and a crowd in the same pixel.
function pigment(gift,low,clock,base){
 const tint={value:new T.Color(tones[gift]||tones['普通'])}
 const baseCompile=base?.onBeforeCompile,baseKey=base?.customProgramCacheKey()||''
 const mat=base?base.clone():new T.MeshStandardMaterial({color:0x18212a,roughness:.41,metalness:0})
 mat.name=(base?.name?base.name+' · ':'')+'凝墨 · '+gift+(low?' · 简':'')
 mat.userData.inkGel=true
 mat.customProgramCacheKey=()=>baseKey+'|'+(low?'inkGel:flat':'inkGel:wash')
 mat.onBeforeCompile=shader=>{
  baseCompile?.call(mat,shader)
  shader.uniforms.inkTime=clock;shader.uniforms.inkHue=tint
  shader.vertexShader='varying vec3 inkPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\ninkPoint = normalize(position);')
  shader.fragmentShader=`
   varying vec3 inkPoint;
   uniform float inkTime;
   uniform vec3 inkHue;
   `+shader.fragmentShader.replace('#include <opaque_fragment>',`
   float chord = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   float inkRim = (1. - chord) * (1. - chord);
   vec3 inkTop = normalize(vec3(-.43,.73,.53));
   float inkSky = clamp(.56 + .44 * normal.y,0.,1.);
   float highlight = max(0.,dot(normal,inkTop));
   float inkDensity = .5;
   ${low?'':`
    // Two slow, warped bands of varying density. Object coordinates keep
    // the wash attached to the actor during jumps, teleports and camera turns.
    vec3 q = inkPoint * vec3(3.2,5.5,4.1);
    vec3 tide = sin(q.yzx*.79 + sin(q.zxy*.97 + inkTime*.32) + inkTime*.41);
    float wash = q.y + dot(tide,vec3(.78,1.8,1.02)) + .64*sin(q.x*1.31-inkTime*.49);
    float fine = sin(wash*2.6 + tide.z*1.8);
    inkDensity = smoothstep(-.87,.84,.63*sin(wash) + .33*tide.y + .16*fine);
    float thread = smoothstep(.82,1.,fine) * inkDensity * smoothstep(.24,.8,abs(tide.x));
    outgoingLight += inkHue * thread * .062;
   `}
   float inkDepth = exp(-chord * mix(4.6,2.5,inkDensity));
   vec3 pigment = mix(vec3(.054,.078,.102), inkHue, .5);
   outgoingLight *= mix(.69,1.28,inkDensity);
   outgoingLight += pigment * inkDepth * (.18 + .42*inkDensity) * (.64 + .36*inkSky);
   outgoingLight += inkRim * (.02 + .16*inkSky) * vec3(.92,.98,1.);
   outgoingLight += vec3(1.,.96,.85)*(.093*pow(highlight,14.)+.31*pow(highlight,115.));
   #include <opaque_fragment>`)
 }
 return mat
}

// A pick uses the exact old transform, even while the visual shell deforms.
// The same proxy is reused synchronously by all pointer rays in this flock.
function pickInk(ray,hits){
 const b=this.userData.blob,pose=b?.inkPose
 if(!pose?.active)return T.Mesh.prototype.raycast.call(this,ray,hits)
 const mesh=pose.proxy,start=hits.length
 mesh.geometry=pose.shell;mesh.material=this.material
 mesh.matrixWorld.multiplyMatrices(b.root.matrixWorld,pose.pick)
 mesh.raycast(ray,hits)
 for(let i=start;i<hits.length;i++)hits[i].object=this
}

export const keyframes={
 jump:[0,.96,.045,1.10,.13,1.03,.20,1],
 land:[0,1,.065,.90,.10,.92,.18,1.025,.24,1],
 splash:[0,1,.07,.953,.14,1.035,.22,1],
 seal:[0,1,.25,.965],
 fold:[0,.91,.075,1.045,.18,1],
 release:[0,.94,.10,1.03,.22,1],
 capture:[0,1,.07,.94,.18,1]
}
export function squash(action,t){
 const keys=keyframes[action]
 if(!keys)return 1
 for(let i=2;i<keys.length;i+=2)if(t<keys[i]){
  const u=clamp((t-keys[i-2])/(keys[i]-keys[i-2]),0,1)
  return keys[i-1]+(keys[i+1]-keys[i-1])*u*u*(3-2*u)
 }
 return keys[keys.length-1]
}

function impulse(p,kind,strength=1){p.action=kind;p.elapsed=0;p.strength=strength}
function fresh(proxy){
 return {proxy,pick:new T.Matrix4(),pos:new T.Vector3(),active:false,lean:0,roll:0,elapsed:0,strength:1,action:''}
}
export function clearInkPose(b){
 b.inkState=null
 const p=b.inkPose
 if(!p)return
 p.started=p.active=false;p.action='';p.lean=p.roll=0
 b.ball.geometry=p.shell
 b.body.scale.setScalar(1)
 if(b.cap&&p.cap===b.cap)b.cap.rotation.z=p.capAngle
}

// Roll back the previous *visual* tilt before the old wind/water pose runs.
// Never stack a visual adjustment or feed it into control or hit testing.
export function beginInkPose(b){
 const p=b.inkPose
 if(p?.active){
  if(b.mode==='player'&&b.body.rotation.x===p.postX&&b.body.rotation.z===p.postZ){
   b.body.rotation.x=p.baseX;b.body.rotation.z=p.baseZ
  }
  if(b.cap&&p.cap===b.cap)b.cap.rotation.z=p.capAngle
  p.active=false
 }
}
function playerPose(b,p,t,dt,motion){
 const {body,vel,inkState:s}=b
 const vy=vel.y*b.sign,speed=Math.hypot(vel.x,vel.z)
 const landed=b.floor&&!p.floor,warp=s?.warp!==p.warp
 const seal=!!s?.seal,controlled=b.fly||b.cling||b.shading||b.launch||b.windRush||b.climbing
 const changed=b.p.distanceToSquared(p.pos)>Math.max(1.8,dt*56)**2
 p.elapsed+=dt
 // Persistent states restore directly. Pulses require a real state edge.
 if(!p.started||s?.id!==p.id||s?.out)p.action=''
 else if(seal){
  if(!p.seal)impulse(p,'seal')
  else if(p.action!=='seal')p.action=''
 }
 else if(p.seal)impulse(p,'release')
 else if(warp)p.action=''
 else if(s?.hunts>p.hunts)impulse(p,'capture')
 else if(changed&&b.d.gift==='空间'&&b.cast>0)impulse(p,'fold')
 else if(controlled)p.action=''
 else if(!!b.swim!==p.swim&&b.d.gift==='御水')impulse(p,'splash')
 else if(b.waterJumps>p.waterJumps)impulse(p,'jump')
 else if(!b.swim){
  if(landed&&p.vy< -2.8)impulse(p,'land',clamp(-p.vy/9,.34,1))
  else if(!b.floor&&vy>3&&vy-p.vy>2.5)impulse(p,'jump')
 }
 p.pos.copy(b.p);p.started=true;p.id=s?.id;p.warp=s?.warp;p.hunts=s?.hunts
 p.seal=seal;p.floor=b.floor;p.vy=vy;p.swim=!!b.swim;p.waterJumps=b.waterJumps
 const keys=keyframes[p.action]
 if(keys&&p.elapsed>=keys[keys.length-2])p.action=''
 const walk=b.floor&&speed>.05,phase=t*1.965+b.phase
 let sy=1,lean=0,roll=0,lift=0
 if(seal)sy=p.action==='seal'?squash('seal',p.elapsed):.965
 else if(b.launch||b.windRush){sy=.945;lean=.14}
 else if(b.cling||b.shading){sy=.968}
 else if(b.fly){
  sy=1+.018*Math.sin(phase)
  lean=clamp(p.baseX,-.18,.18)
  roll=clamp(p.baseZ,-.17,.17)
  // Reuse flock's flight bob. The slope offset is added back below.
  lift=body.position.y-(b.lift||0)
 }else if(b.flowing||b.climbing){sy=b.climbing?1.1:.926;lean=.11}
 else if(p.action)sy=1+(squash(p.action,p.elapsed)-1)*p.strength
 else if(!b.floor&&!b.swim)sy+=clamp(vy/10,-1,1)*.048
 else if(walk){
  sy+=.032*Math.sin(phase*7)
  lean=clamp(speed*.011,0,.153)
  const side=vel.x*b.sign*Math.cos(b.facing)-vel.z*Math.sin(b.facing)
  roll=clamp(.029*Math.sin(phase*3.5)-side*.008,-.12,.12)
 }else sy+=Math.sin(phase)*.018
 if(!motion){sy=1;lean=roll=0;lift=0}
 // Flight banking has already been damped in flock.
 const settle=motion&&!b.fly?1-Math.exp(-dt*20):1
 p.lean+=(lean-p.lean)*settle;p.roll+=(roll-p.roll)*settle
 body.rotation.x=p.lean;body.rotation.z=p.roll
 const span=1/Math.sqrt(sy)
 body.scale.set(span,sy,span)
 body.position.y=(b.lift||0)+lift+(b.floor?0:.39*(1-sy))
 if(b.cap){
  if(b.cap!==p.cap){p.cap=b.cap;p.capAngle=b.cap.rotation.z}
  if(motion)b.cap.rotation.z=p.capAngle+clamp(p.roll*.38+(1-sy)*.45,-.082,.082)
 }
}

export function inkKit(mode=inkStyle){
 if(mode==='legacy')return null
 let proxy=null,smooth=null
 const clock={value:0},cache=new Map()
 function paint(b,t,dt,low,shade){
  if(b.pet)return
  const hero=b.mode==='player',parts=b.bodyParts||[b.ball]
  if(!hero&&b.inkPose){
   b.inkPose.started=false
   b.ball.geometry=b.inkPose.shell
  }
  if(mode==='sample'&&!hero)return
  let base=b.ball.material
  if(base.userData.inkGel)base=b.inkPose?.original||base
  const motion=motionAllowed()
  const gift=b.d.gift,cheap=low||!hero
  const key=gift+(cheap?'/simple':'/full')+(hero?'/'+(base.name||base.uuid):'')
  if(!shade){
   if(!cache.has(key))cache.set(key,pigment(gift,cheap,clock,hero?base:null))
   for(const part of parts)part.material=cache.get(key)
  }else for(const part of parts)part.material=base
  if(!hero)return
  if(!b.inkPose){
   proxy??=new T.Mesh(b.ball.geometry,b.ball.material)
   const p=b.inkPose=fresh(proxy)
   p.original=base;p.shell=b.ball.geometry
   b.ball.raycast=pickInk
   b.ball.updateMatrix()
  }
  const p=b.inkPose
  if(!shade)p.original=base
  if(!low&&!shade)smooth??=new T.SphereGeometry(1,40,28)
  b.ball.geometry=low||shade?p.shell:smooth
  if(!b.paused)clock.value=motion?clock.value+dt:0
  // Keep the old body transform for scene.lift(), castBubble() and selection.
  b.body.updateMatrix()
  p.pick.multiplyMatrices(b.body.matrix,b.ball.matrix)
  p.active=true;p.baseX=b.body.rotation.x;p.baseZ=b.body.rotation.z
  playerPose(b,p,clock.value,b.paused?0:dt,motion)
  p.postX=b.body.rotation.x;p.postZ=b.body.rotation.z
 }
 function dispose(){
  for(const mat of cache.values())mat.dispose()
  smooth?.dispose();smooth=proxy=null;cache.clear()
 }
 return {paint,dispose}
}

// Remote avatars already interpolate their position in match-view. Derive
// a soft follow-through from that visible motion only. Do not synthesize
// landing / capture events from network corrections or extrapolate a target.
const travellers=new WeakMap()
export function animateTraveller(body,q,dt){
 if(inkStyle==='legacy'||inkStyle==='sample')return
 let p=travellers.get(body)
 const jump=body.position.distanceToSquared(q)>36
 if(!p||p.warp!==q.warp||jump||dt>.25){
  p={warp:q.warp,t:0,sy:1,lean:0}
  travellers.set(body,p)
 }
 const still=q.seal||q.frozen||q.away||jump
 const amount=still?0:clamp(Math.hypot(q.x-body.position.x,q.z-body.position.z)*1.42,0,1)
 const motion=motionAllowed(),settle=motion?1-Math.exp(-dt*14):1
 p.t+=dt
 const sy=still?(q.seal?.965:1):q.dashing||q.windRush?.952:q.shade?.966:
  1+.013*Math.sin(1.965*p.t)+amount*.034*Math.sin(13.75*p.t)
 p.sy+=((motion?sy:1)-p.sy)*settle
 p.lean+=((motion?.115*amount:0)-p.lean)*settle
 const span=1/Math.sqrt(p.sy),baseY=body.userData.baseY??1
 body.scale.set(span,p.sy*baseY,span)
 body.rotation.order='YXZ'
 body.rotation.x=p.lean
 body.rotation.z=0
}
