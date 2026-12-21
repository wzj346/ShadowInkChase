// 竞技场可见道具、预警和小地图信号。所有动画都服从比赛时钟。
import * as T from 'three'
import {props,furnishingsAt} from './prop-sites.js'
import {scenePlayers,arenaVision,sightRadius,visibleAt} from './vision.js'
import {validProp} from './talents.js'
import {guided} from './match.js'

const tau=Math.PI*2,brass=0xe9ad51,light=0xffedb3,wood=0x64392b,ink=0x203939,red=0xb93424
const mint=0x78ffda,blue=0x64dcff,purple=0xd6afff,alarm=0xff6043,gold=0xffc851
const yaw=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
const clamp=t=>Math.max(0,Math.min(1,t))
const length=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)

// 小件用顶点色合成一个网格，真摆件和伪装者合批绘制，方向与光照都相同。
function lacquer(kind){
 const points=[],tints=[],c=new T.Color()
 function put(shape,tint,x,y,z,angle=0){
  shape.rotateY(angle).translate(x,y,z)
  const p=shape.attributes.position
  c.set(tint)
  for(let i=0;i<(shape.index?.count??p.count);i++){
   const j=shape.index?shape.index.getX(i):i
   points.push(p.getX(j),p.getY(j),p.getZ(j));tints.push(c.r,c.g,c.b)
  }
  shape.dispose()
 }
 const box=(t,w,h,d,x,y,z,a)=>put(new T.BoxGeometry(w,h,d),t,x,y,z,a)
 const pot=(t,top,base,h,y,n=12)=>put(new T.CylinderGeometry(top,base,h,n),t,0,y,0)
 if(kind==='墨匣'){
  box(ink,1,.51,.7,0,.32,0)
  box(wood,1.03,.08,.73,0,.07,0)
  box(brass,1.04,.035,.74,0,.54,0)
  box(0x24504d,1.06,.12,.76,0,.61,0)
  for(const x of [-.36,.36])box(brass,.07,.59,.77,x,.38,0)
  for(const z of [-.37,.37]){
   box(brass,.17,.19,.04,0,.48,z)
   box(ink,.041,.08,.05,0,.47,z)
  }
  box(wood,.31,.035,.31,0,.68,0,Math.PI/4)
  box(red,.22,.04,.22,0,.69,0,Math.PI/4)
 }else if(kind==='茶罐'){
  pot(0x376961,.31,.27,.1,.05)
  pot(0x78b2a0,.405,.31,.25,.21)
  pot(0xa5d2b7,.39,.405,.29,.48)
  pot(0xc0ddbf,.26,.39,.13,.69)
  pot(0x376961,.25,.25,.1,.78)
  pot(brass,.296,.296,.035,.84)
  pot(wood,.19,.29,.08,.89)
  pot(brass,.066,.06,.09,.955)
  for(const z of [-.4,.4]){
   box(0xffe0a0,.21,.29,.02,0,.48,z)
   box(red,.15,.23,.024,0,.48,z)
   box(light,.045,.13,.03,0,.48,z)
  }
 }else if(kind==='灯笼'){
  pot(ink,.29,.35,.1,.05,8)
  pot(wood,.22,.28,.14,.17,8)
  pot(brass,.34,.34,.05,.26,8)
  pot(0xffba64,.35,.3,.49,.52,8)
  for(let i=0;i<8;i++){
   const a=tau*i/8
   box(red,.045,.54,.05,.333*Math.sin(a),.52,.333*Math.cos(a),a)
  }
  pot(red,.36,.36,.06,.78,8)
  pot(ink,.13,.45,.2,.9,8)
  pot(brass,.07,.13,.075,1.035,8)
  pot(wood,.045,.045,.08,1.1,8)
 }else{ // 铃索端头，铜铃下垂红穗。
  pot(ink,.14,.23,.16,.08,8)
  pot(wood,.048,.06,1.27,.77,8)
  pot(brass,.08,.08,.06,1.29)
  pot(red,.07,.23,.32,1.05)
  pot(brass,.235,.24,.07,.9)
  pot(0x93462e,.07,.06,.12,.82)
  pot(red,.025,.055,.31,.62,6)
  put(new T.TorusGeometry(.109,.027,5,14),brass,0,1.48,0)
 }
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(points,3))
 mesh.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 mesh.computeVertexNormals()
 return mesh
}
const solid=()=>new T.MeshLambertMaterial({vertexColors:true})
const matrix=new T.Matrix4()
// Free exploration has the same colliders, with no competitive fog.
export function explorationProps(){
 const group=new T.Group()
 const all=furnishingsAt({}, {x:0,y:0,z:0},Infinity)
 for(const kind of props){
  const sites=all.filter(q=>q.disguise===kind)
  const mesh=new T.InstancedMesh(lacquer(kind),solid(),sites.length)
  sites.forEach((q,i)=>mesh.setMatrixAt(i,propMatrix(q)))
  group.add(mesh)
 }
 return group
}
const propMatrix=q=>matrix.makeRotationY(Math.round(q.x+q.z)*Math.PI/2).setPosition(q.x,q.y,q.z)
function paintProps(item,b,s,p,people){
 // 真摆件也受同一视野约束，避免从远处观察突然出现的物件来识破藏器。
 const nearby=furnishingsAt(s,p,sightRadius(p)).filter(a=>visibleAt(s,p,a))
 for(const q of people)if(q.disguise&&!(q.id===p.id&&b.eye))nearby.push(q)
 for(const kind of props){
  const mesh=item('prop:'+kind,()=>{
   const m=new T.InstancedMesh(lacquer(kind),solid(),256)
   m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage)
   return m
  },b)
  let i=0
  for(const q of nearby)if(q.disguise===kind&&i<mesh.instanceMatrix.count)
   mesh.setMatrixAt(i++,propMatrix(q))
  mesh.count=i;mesh.instanceMatrix.needsUpdate=true
 }
}

// 特效均保留深度检测。地面预警按施法方向和真实距离伸缩，面向本地 +Z。
function glow(parent,geometry,color,alpha=1,y=0){
 const o=new T.Mesh(geometry,new T.MeshBasicMaterial({color,transparent:true,opacity:alpha,side:T.DoubleSide,depthWrite:false}))
 o.material.forceSinglePass=true;o.position.y=y;parent.add(o);return o
}
function ring(parent,r,w,col,y=.07,angle=tau){
 return glow(parent,new T.RingGeometry(r-w,r,48,1,0,angle),col,.93,y).rotateX(-Math.PI/2)
}
function strip(parent,x,y,w,h,col,opacity){
 const o=glow(parent,new T.BoxGeometry(w,h,1),col,opacity,y)
 o.position.set(x,y,.5);return o
}
function align(group,a,z){
 group.position.copy(a)
 group.rotation.set(-Math.atan2(z.y-a.y,Math.hypot(z.x-a.x,z.z-a.z)),yaw(a,z),0,'YXZ')
 group.scale.z=Math.max(.01,length(a,z))
}
function bellTrap(ghost){
 const o=new T.Group(),line=new T.Group(),bells=[],bell=lacquer('铃索'),mat=solid()
 o.add(line)
 for(let i=0;i<2;i++){
  const stake=new T.Mesh(bell,mat)
  bells.push(stake);o.add(stake)
  ring(stake,.51,.07,gold)
 }
 const cord=strip(line,0,.94,.055,.055,gold,1)
 strip(line,0,.94,.114,.117,red,.38)
 const aura=strip(line,0,.74,.04,1.46,alarm,.14)
 const knot=glow(line,new T.OctahedronGeometry(.105),light,1,.94)
 const floor=strip(line,0,.04,.14,.026,alarm,.85)
 o.userData.tick=(trap,t)=>{
  let {from,to}=trap
  const off=ghost||trap.arm>0||trap.disabled
  if(ghost){
   // 布设时 to 是铃索中点，生成后的 from 和 to 才是两端。
   const a=yaw(from,to),dx=3*Math.cos(a),dz=-3*Math.sin(a)
   from={x:to.x+dx,y:to.y,z:to.z+dz};to={x:to.x-dx,y:to.y,z:to.z-dz}
  }
  align(line,from,to)
  bells[0].position.copy(from);bells[1].position.copy(to)
  mat.transparent=!!off;mat.opacity=off?.52:1
  aura.visible=knot.visible=!off
  cord.material.opacity=off?.45:1
  floor.material.color.set(off?gold:alarm)
  floor.material.opacity=off?.38+.25*Math.sin(t*12):.8
  knot.position.z=(t%1.4)/1.4;knot.scale.z=1/line.scale.z
 }
 return o
}
function portal(exit){
 const o=new T.Group(),dial=new T.Group(),tint=exit?purple:mint,pips=[]
 o.add(dial);dial.position.y=1.14
 ring(o,1.22,.09,tint)
 ring(o,.93,.019,light)
 glow(dial,new T.TorusGeometry(1,.075,6,44),tint,.96)
 glow(dial,new T.CircleGeometry(1,36),tint,.14)
 for(let i=0;i<4;i++){
  glow(dial,new T.TorusGeometry(1.15,.025,5,12,1.12),light).rotation.z=i*Math.PI/2
  const marker=glow(dial,new T.OctahedronGeometry(.11),gold)
  marker.position.set(Math.sin(i*tau/4)*1.15,Math.cos(i*tau/4)*1.15,0)
 }
 for(const x of [-.17,.17]){
  const pip=glow(o,new T.OctahedronGeometry(.135),gold,1,2.6)
  pip.position.x=x;pips.push(pip)
 }
 const arrow=glow(o,new T.ConeGeometry(.34,.54,4),light,.97,.11)
 arrow.rotation.x=Math.PI/2;arrow.position.z=1.4
 o.userData.tick=({from,to,uses,life},t)=>{
  o.position.copy(exit?to:from);o.rotation.y=yaw(from,to)
  dial.rotation.z=t*(exit?-1:1)
  arrow.position.z=1.42+.28*Math.sin(5*t)
  pips.forEach((pip,i)=>{pip.visible=i<uses;pip.rotation.y=t*2})
  dial.children[1].material.opacity=life>2?.14:.27+.2*Math.sin(t*12)
 }
 return o
}

function stream(kind,charging){
 const o=new T.Group(),lane=new T.Group(),water=kind==='水路',pull=kind==='回潮'
 const tint=water?blue:pull?alarm:mint,w=water?1.5:pull?1:1.2
 o.add(lane)
 const fill=strip(lane,0,.06,w*2,.035,tint,.2)
 for(const x of [-w,w])strip(lane,x,.09,.065,.03,tint,.9)
 // 流带随施法推进，打击时有第二道立起的弯月，颜色与控制方向相配。
 const wave=new T.Group();o.add(wave)
 for(let i=0;i<3;i++){
  const arc=glow(wave,new T.TorusGeometry(w-.1*i,.063-.012*i,5,22,Math.PI),i?light:tint,.92-i*.2)
  arc.rotation.x=(pull?1:-1)*Math.PI/2
  arc.position.set(0,.14+.19*i,-.24*i)
 }
 o.userData.tick=({from,to},t,v)=>{
  align(lane,from,to)
  wave.rotation.y=yaw(from,to)
  wave.position.copy(from).lerp(to,water?(t*.61)%1:charging?v:pull?1-v:v)
  wave.scale.y=charging?.33:1
  fill.material.opacity=water?.3+.12*Math.sin(t*5):charging?.15+.32*v:.28*(1-v)
 }
 return o
}
function listen(){
 const o=new T.Group(),angle=100*Math.PI/180
 const fan=glow(o,new T.CircleGeometry(60,36,-Math.PI/2-angle/2,angle),gold,.115,.08)
 fan.rotation.x=-Math.PI/2
 const pulse=glow(o,new T.RingGeometry(59.5,60,36,1,-Math.PI/2-angle/2,angle),light,.8,.1)
 pulse.rotation.x=-Math.PI/2
 o.userData.tick=({from,to},t,v)=>{
  o.position.copy(from);o.rotation.y=yaw(from,to)
  pulse.scale.setScalar(v)
 }
 return o
}
function lotus(){
 const o=new T.Group(),petals=[],seeds=[]
 for(let i=0;i<8;i++){
  const petal=glow(o,new T.SphereGeometry(1,6,4),i%2?0xffb9ba:light,.87)
  petal.scale.set(.2,.12,.55);petal.rotation.order='YXZ'
  petals.push(petal)
 }
 for(let i=0;i<11;i++)seeds.push(glow(o,new T.OctahedronGeometry(i%3?.065:.13),mint))
 o.userData.tick=({from,to},t,v)=>{
  petals.forEach((petal,i)=>{
   const a=tau*i/8+t*.8
   petal.rotation.set(-.9+.74*v,a,0)
   petal.position.set(to.x+.53*Math.sin(a),to.y+.32,to.z+.53*Math.cos(a))
  })
  seeds.forEach((seed,i)=>{
   const f=(t*1.4+i/seeds.length)%1
   seed.position.copy(from).lerp(to,f);seed.position.y+=.62+Math.sin(Math.PI*f)*1.52
  })
 }
 return o
}
const clues=['铃响','听岚','照影','门铃']
function ripple(kind,charging){
 const o=new T.Group(),warp=kind==='移阵'||kind==='移阵预警'||kind==='缩地预警'
 const tint=warp?alarm:kind==='藏锋'||kind==='短闪'?purple:kind==='折径'?mint:gold
 const radius=warp?2.6:clues.includes(kind)?2:1.25
 const halo=ring(o,radius,.1,tint),dial=ring(o,radius*.85,.055,light,.14,tau*.82)
 const sparks=[]
 for(let i=0;i<8;i++){
  const piece=kind==='纸散'?new T.BoxGeometry(.2,.32,.01):warp?new T.BoxGeometry(.052,2,.052):new T.OctahedronGeometry(.09)
  sparks.push(glow(o,piece,kind==='纸散'?light:i%2?light:tint,.89))
 }
 o.userData.tick=({from,to},t,v)=>{
  const fraction=charging?1-v:v
  o.position.copy(to||from)
  halo.scale.setScalar(.38+.62*fraction)
  halo.material.opacity=charging?1:1-v
  dial.rotation.z=t*3
  dial.position.y=.12+(warp?2.3*fraction:.35*Math.sin(Math.PI*v))
  sparks.forEach((spark,i)=>{
   const a=i*tau/8+t*(warp?.66:1.4),r=radius*(.36+.69*fraction)
   spark.position.set(Math.sin(a)*r,warp?1.1:.5+.8*Math.sin(Math.PI*v)+.34*Math.sin(i+t*4),Math.cos(a)*r)
   spark.material.opacity=charging?.4+.6*v:1-v
   if(!warp)spark.rotation.set(t*6,a,a)
  })
 }
 return o
}
function effect(kind,charging){
 if(['水路','破阵','回潮'].includes(kind))return stream(kind,charging)
 if(charging&&kind==='铃索')return bellTrap(true)
 if(charging&&kind==='听岚')return listen()
 if(kind==='牵莲')return lotus()
 return ripple(kind,charging)
}
function wake(){
 const o=new T.Group()
 for(let i=0;i<5;i++){
  const trail=glow(o,new T.ConeGeometry(.048,1.45+i*.15,5),i%2?light:mint,.68)
  trail.rotation.x=-Math.PI/2
  trail.position.set(Math.sin(i*tau/5)*.44,.56+Math.cos(i*tau/5)*.44,-1.06)
 }
 return o
}
function status(){
 const o=new T.Group()
 for(let i=0;i<3;i++){
  const gem=glow(o,new T.OctahedronGeometry(.11),light)
  gem.position.set(.49*Math.sin(i*tau/3),0,.49*Math.cos(i*tau/3))
 }
 ring(o,.58,.033,light,0)
 return o
}

// match-view 在调用前已按视野投影当前阵营可见的陷阱和特效。
export function paintSkills(item,b,s,p,time,people=scenePlayers(s,p)){
 if(!arenaVision(s))return
 paintProps(item,b,s,p,people)
 if(!p.h&&p.g===0&&!p.disguise&&!p.skillCd&&!p.frozen&&!p.seal&&!p.out&&!p.jump&&!p.burst&&!guided(p)&&
    !s.jobs.some(j=>j.owner===p.id)&&validProp(s,p)){
  const mark=item('prop-site',()=>{
   const o=new T.Group()
   for(let i=0;i<4;i++)ring(o,.72,.05,mint,.05,.74).rotation.z=tau*i/4
   return o
  },b)
  mark.position.copy(p);mark.rotation.y=time*.5
 }
 const paint=(e,key,charging)=>{
  const {kind,from,to}=e
  if(!to&&!from)return
  const v=clamp(1-(e.left??e.life)/e.duration)
  const name='fx:'+key+':'+kind
  item(name,()=>effect(kind,charging),b).userData.tick(e,time,v)
  if(!charging&&from&&['移阵','短闪'].includes(kind)&&to&&length(from,to)>1)
   item(name+':from',()=>ripple(kind,false),b).userData.tick({to:from},time,v)
 }
 for(const q of people){
  if(q.out||q.seal||q.disguise)continue
  if(q.cast){
   // 移阵的目的地由公共预警绘制，此处只画施法者脚下。
   const c=q.cast
   paint(c.kind==='移阵'?{...c,to:c.from}:c,'pre:'+q.id,true)
  }
  if(q.burst){
   const o=item('wake:'+q.id,wake,b),dir=q.burst.dir||q.dir
   o.position.copy(q);o.rotation.y=Math.atan2(dir.x,dir.z)
   o.scale.z=.4+.72*Math.sin(Math.PI*q.burst.left/q.burst.duration)
  }
  if(q.frozen>0||q.resist>0||q.veil>0){
   const o=item('status:'+q.id,status,b)
   o.position.copy(q);o.position.y+=q.frozen>0?1.48:.11
   o.rotation.y=time*(q.frozen>0?7:2)
   for(const piece of o.children)piece.material.color.set(q.frozen>0?gold:q.veil>0?purple:mint)
  }
 }
 for(const trap of s.traps||[])
  item('trap:'+trap.id,()=>bellTrap(false),b).userData.tick(trap,time)
 for(const path of s.paths||[])for(const exit of [false,true])
  item('fold:'+path.id+exit,()=>portal(exit),b).userData.tick(path,time)
 for(const e of s.effects||[])if(e.h==null||e.h===p.h)paint(e,'hit:'+e.id,e.kind==='移阵预警'||e.kind==='缩地预警')
}

export function drawSkills(ctx,x,y,s,p,mini){
 if(!arenaVision(s))return
 ctx.save()
 const warn='#be3822',cyan='#087568',key='#faeabf'
 function circle(a,r,c,fill=false){
  ctx.beginPath();ctx.arc(x(a),y(a),r,0,tau)
  if(fill){ctx.fillStyle=c;ctx.fill()}
  else{ctx.strokeStyle=c;ctx.stroke()}
 }
 function line({from,to},color){
  ctx.strokeStyle=color;ctx.beginPath()
  ctx.moveTo(x(from),y(from));ctx.lineTo(x(to),y(to));ctx.stroke()
 }
 function label(pos,text,color){
  ctx.font=mini?'bold 19px sans-serif':'bold 13px sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeStyle=key;ctx.lineWidth=3
  ctx.strokeText(text,x(pos),y(pos));ctx.fillStyle=color;ctx.fillText(text,x(pos),y(pos))
 }
 for(const trap of s.traps||[]){
  const c=trap.arm>0||trap.disabled?'#a88349':warn
  ctx.lineWidth=mini?4:2;line(trap,c)
  for(const a of [trap.from,trap.to])circle(a,mini?4:3,c,true)
 }
 for(const path of s.paths||[]){
  ctx.lineWidth=2;ctx.setLineDash([5,4]);line(path,cyan);ctx.setLineDash([])
  circle(path.to,mini?8:5,'#755598')
  label(path.from,'径'+path.uses,cyan)
 }
 for(const fx of s.effects||[]){
  if(fx.h!=null&&fx.h!==p.h||!fx.to)continue
  if(fx.kind==='缩地预警'){label(fx.to,'闪',warn);continue}
  if(fx.kind==='移阵预警'){label(fx.to,'移',warn);continue}
  if(!clues.includes(fx.kind))continue
  const pos=fx.to,r=mini?16:11
  circle(pos,r,warn+'26',true)
  ctx.lineWidth=2;circle(pos,r,warn)
  label(pos,fx.kind==='铃响'?'铃':fx.kind[0],warn)
 }
 ctx.restore()
}
