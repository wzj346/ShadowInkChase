import * as T from 'three'
import {v, ground, crossings, route, nodes} from './terrain.js'

const gold=0xffd374, jade=0x59ffce, coral=0xff7954
const colors={lantern:gold,air:0x8affef,ink:jade,danger:coral,ally:0x91f8bc,exit:gold,practice:gold}
const TAU=2*Math.PI

// Keep the dots on the bridge ramps instead of cutting through the water
// between islands. A flight target is already a point in three dimensions.
function waypoints(p,goal){
 const points=[v().copy(p)]
 const a=ground(p),b=ground(goal)
 if(!p.fly&&goal.kind!=='air'&&a&&b&&a.s!==b.s&&Math.abs(a.y-p.y)<1.6&&Math.abs(b.y-goal.y)<1.6){
  const start=nodes[a.s.id],end=nodes[b.s.id]
  if(start&&end){
   let from=start
   for(const to of route(start,end)){
    const via=crossings(from,to)
    if(to===end)via.pop()
    for(const n of via)points.push(n.p)
    from=to
   }
  }else{
   for(const [bridge,node] of [[a.s,end],[b.s,start]]){
    if(node&&bridge.from===node)points.push(bridge.a)
    if(node&&bridge.to===node)points.push(bridge.b)
   }
  }
 }
 points.push(goal)
 return points
}

// A single local scene branch. Nothing here participates in collisions,
// changes the match RNG, or takes ownership of a flock member.
export function createGuide(b){
 const root=new T.Group(),spirit=new T.Group(),beacon=new T.Group()
 root.name='小墨团'
 root.add(spirit,beacon)
 b.scene.add(root)
 const pose=new T.Object3D(),tint=new T.Color(),sphere=new T.SphereGeometry(1,14,10)
 function mesh(parent,geo,color,alpha=1){
  const mat=new T.MeshBasicMaterial({color,opacity:alpha,transparent:alpha<1,depthWrite:alpha===1,fog:false})
  const o=new T.Mesh(geo,mat)
  parent.add(o)
  return o
 }
 function batch(parent,geometry,count,material=new T.MeshBasicMaterial({fog:false})){
  const o=new T.InstancedMesh(geometry,material,count)
  o.frustumCulled=false
  o.instanceMatrix.setUsage(T.DynamicDrawUsage)
  o.count=0
  parent.add(o)
  return o
 }
 function place(o,color,x,y,z,w,h,d,roll=0,yaw=0,pitch=0){
  pose.position.set(x,y,z)
  pose.scale.set(w,h,d)
  pose.rotation.set(pitch,yaw,roll,'YXZ')
  pose.updateMatrix()
  o.setMatrixAt(o.count,pose.matrix)
  o.setColorAt(o.count++,tint.set(color))
 }
 function flush(o){
  o.instanceMatrix.needsUpdate=true
  if(o.instanceColor)o.instanceColor.needsUpdate=true
 }

 // Floating ink seed with a double leaf sprout and a cinnabar scarf.
 const body=batch(spirit,sphere,12,new T.MeshLambertMaterial())
 place(body,0x153637,0,0,0,.36,.34,.35)
 place(body,0xc5432c,0,-.216,0,.309,.082,.304)
 place(body,0xf06133,-.32,-.23,0,.205,.058,.058,.22)
 place(body,0xffb44c,0,-.23,.29,.051,.054,.045)
 place(body,0xffb755,0,.321,0,.062,.068,.064)
 place(body,0x48c89c,-.087,.404,0,.127,.057,.066,-.57)
 place(body,0xb6e467,.104,.436,0,.147,.061,.077,.81)
 const face=batch(spirit,sphere,12)
 function expression(blink){
  face.count=0
  for(const side of [-1,1]){
   place(face,0xfff7d7,side*.122,.03,.322,.079,.095*blink,.032,0,side*.34)
   place(face,0x08272b,side*.119,.025,.346,.042,.061*blink,.021)
   place(face,0xfffde9,side*.119-.01,.025+.025*blink,.367,.013,.014*blink,.009)
   place(face,0xff9b77,side*.207,-.06,.28,.048,.019,.014,0,side*.6)
   place(face,0xfff7d7,side*.031,-.082,.341,.024,.009,.008,side*.61)
  }
  place(face,0xfff7d7,0,-.092,.34,.024,.009,.008)
  place(face,gold,0,.155,.315,.032,.046,.014)
  flush(face)
 }

 // The beacon is deliberately hollow. A perimeter and eight brush dashes
 // leave the player and the real quest object visible through its centre.
 const ring=new T.Group()
 beacon.add(ring)
 const rim=mesh(ring,new T.RingGeometry(.961,1,64),gold,.94)
 rim.rotation.x=-Math.PI/2
 rim.material.side=T.DoubleSide
 const ticks=batch(ring,sphere,8)
 const lamp=new T.Group()
 beacon.add(lamp)
 const paper=batch(lamp,sphere,16)
 place(paper,0xf45122,0,0,0,.33,.41,.33)
 for(let i=0;i<8;i++){
  const a=i*TAU/8
  place(paper,0xffac47,.275*Math.sin(a),0,.275*Math.cos(a),.065,.348,.065)
 }
 for(const s of [-1,1])place(paper,0x6e3025,0,s*.365,0,.229,.065,.229)
 place(paper,0xffec91,0,.46,0,.06,.08,.06)
 place(paper,0xffcd60,0,-.48,0,.067,.082,.067)
 place(paper,0xe33b20,0,-.65,0,.049,.16,.049)
 const gem=mesh(beacon,new T.OctahedronGeometry(.24),gold)
 const halo=mesh(beacon,new T.TorusGeometry(.41,.022,6,32),gold,.89)
 const trail=batch(root,new T.SphereGeometry(1,8,6),64)
 const petals=batch(root,sphere,30)
 const origin=v(),aim=v(),right=v(),step=v(),delta=v()
 let time=0,age=2,side=1,placed=false,disposed=false

 function celebrate(p){
  if(disposed||!p)return
  origin.copy(p)
  age=0
 }
 function bloom(dt){
  petals.count=0
  age+=dt
  if(age>=1)return
  const fade=1-age*age,spread=1-Math.pow(1-age,3)
  for(let i=0;i<30;i++){
   const a=i*TAU/10+age*.62+Math.floor(i/10)*.31
   const r=spread*(i<10?.93:1.15+Math.sin(i*1.64)*.53)
   const y=i<10?.12+age*.4:.32+age*(4.3+Math.cos(i*2))-3.55*age*age
   if(y<=0)continue
   const size=fade*(i<10?.105:.052)
   place(petals,i<10?jade:i%2?gold:0xfff5ca,origin.x+Math.sin(a)*r,origin.y+y,
    origin.z+Math.cos(a)*r,size,size*.62,size*(i<10?3.3:1.75),age*5,a,-.24-age*2)
  }
  flush(petals)
 }

 function draw(p,target,dt=1/60,boost=false){
  if(disposed||!p)return
  dt=T.MathUtils.clamp(dt,0,.12)
  time+=dt
  bloom(dt)
  const bob=Math.sin(time*3.4)
  const cheer=age<1?Math.sin(age*Math.PI):0
  const color=colors[target?.kind]||gold
  beacon.visible=!!target
  trail.count=0
  right.set(1,0,0).applyQuaternion(b.camera.quaternion).setY(0).normalize()
  aim.copy(p)
  if(target){
   const d=aim.distanceTo(target),radius=target.radius||1.55
   const pulse=.5+.5*Math.sin(time*(boost?5:2.7))
   const air=target.kind==='air'
   beacon.position.copy(target)
   if(!air)beacon.position.y+=.09
   // Aerial gates stand upright across the flight path.
   ring.rotation.set(air?Math.PI/2:0,air?Math.atan2(p.x-target.x,p.z-target.z):0,0,'YXZ')
   rim.material.color.set(color)
   rim.material.opacity=.7+.3*pulse
   rim.scale.setScalar(radius)
   ticks.count=0
   for(let i=0;i<8;i++){
    const a=i*TAU/8+time*.28,r=radius*(1.045+pulse*.055)
    place(ticks,color,Math.sin(a)*r,.03,Math.cos(a)*r,.108,.04,i%2?.065:.135,0,a)
   }
   flush(ticks)
   const float=(target.kind==='lantern'?1.28:1.63)+.12*bob
   // Walking backwards can bring the camera right up to a beacon.
   step.copy(beacon.position).setY(beacon.position.y+float).applyMatrix4(b.camera.matrixWorldInverse)
   const size=Math.min(T.MathUtils.clamp(d/16,.9,2.5)*(boost?1.15:1),Math.max(0,-step.z/4))
   const show=!air&&d>.95&&size>.2&&!b.target
   lamp.visible=show&&target.kind==='lantern'
   lamp.position.y=float
   lamp.rotation.set(0,time*.53,.13*bob)
   lamp.scale.setScalar(size)
   gem.visible=halo.visible=show&&!lamp.visible
   gem.position.y=halo.position.y=float
   gem.material.color.set(color)
   halo.material.color.set(color)
   gem.scale.set(size,size*1.55,size)
   gem.rotation.y=time*1.8
   halo.scale.setScalar(size*(.94+.09*pulse))
   halo.quaternion.copy(b.camera.quaternion)

   const path=waypoints(p,target)
   let lead=Math.min(3.25,Math.max(0,d-Math.min(radius,2))),next=.84,total=0
   for(let i=1;i<path.length;i++){
    const from=path[i-1]
    delta.subVectors(path[i],from)
    const length=delta.length()
    if(length<.001)continue
    delta.divideScalar(length)
    if(lead>0){
     aim.copy(from).addScaledVector(delta,Math.min(lead,length))
     lead-=length
    }
    const yaw=Math.atan2(delta.x,delta.z),pitch=-Math.asin(T.MathUtils.clamp(delta.y,-1,1))
    while(next<total+length&&trail.count<64){
     step.copy(from).addScaledVector(delta,next-total)
     if(step.distanceTo(target)>Math.min(radius,2)){
      const wave=Math.pow(.5+.5*Math.cos(next*2-time*5),3)
      const w=(boost?.105:.071)+wave*.044
      // Paired teardrops form a chevron pointing in the direction of travel.
      for(const s of [-1,1])place(trail,wave>.63?0xfff6c7:color,
       step.x+s*w*Math.cos(yaw),step.y+.19+wave*.047,step.z-s*w*Math.sin(yaw),
       w*.55,w*.55,w*1.88,0,yaw-s*.58,pitch)
     }
     next+=boost?.83:1.11
    }
    total+=length
   }
   flush(trail)
  }
  // Wait a few paces ahead. Keep clear of the player's line of sight when
  // stopping or turning back. A teleport snaps the companion to the new area.
  const lateral=delta.subVectors(aim,p).dot(right)
  if(lateral<-.58)side=-1
  else if(lateral>.58||!target)side=1
  if(Math.abs(lateral)<1.12)aim.addScaledVector(right,1.12*side-lateral)
  aim.y+=1.05+.105*bob+.34*cheer
  if(!placed||aim.distanceTo(spirit.position)>7)spirit.position.copy(aim)
  else spirit.position.lerp(aim,1-Math.exp(-dt*9))
  placed=true
  const eye=b.camera.position
  // Shrink through the sight line when the guide changes shoulders.
  step.copy(spirit.position).applyMatrix4(b.camera.matrixWorldInverse)
  const scale=T.MathUtils.smoothstep(Math.hypot(step.x,step.y),.28,.96)*T.MathUtils.clamp(-step.z/4,0,1)
  spirit.visible=scale>.12&&!b.target
  spirit.rotation.set(-.16+.045*bob,Math.atan2(eye.x-spirit.position.x,eye.z-spirit.position.z),.09*Math.sin(time*2)+.3*cheer*Math.sin(age*TAU),'YXZ')
  spirit.scale.set(1-.035*bob,1+.05*bob,1-.035*bob).multiplyScalar(scale)
  expression(1-.93*Math.max(0,1-Math.abs(time%3.8-3.55)/.09))
 }
 function dispose(){
  if(disposed)return
  disposed=true
  root.removeFromParent()
  const resources=new Set()
  root.traverse(o=>{
   if(!o.isMesh)return
   if(o.isInstancedMesh)o.dispose()
   resources.add(o.geometry)
   resources.add(o.material)
  })
  for(const resource of resources)resource.dispose()
 }
 return {draw,celebrate,dispose}
}
