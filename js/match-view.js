import {nearbyLoot,owns,duplicate,formal} from './charms.js'
import {PURSUIT_RANGE} from './speed.js'
import * as T from 'three'
import {inkMaterial} from './feedback.js'
import {animateTraveller} from './ink-gel.js'
import {visibleJobs,visibleDoors,JOB_REACH,taskScouts,searchBearing} from './balance-intel.js'
import {guided,OPEN_SECONDS,GUIDE_SECONDS,colors,spots,gates,openGate,dist,radius,canCatch,clearLine,charms,gifts} from './match.js'
import {limitX,limitZ} from './frontier.js'
import {NORMAL} from './radar.js'
import {drawTerrain} from './map-terrain.js'
import {mapGoal,drawJobPins,drawSearch} from './map-jobs.js'
import {arenaVision,mapEnemies,visibleAt,observer,mapVisibleAt,mapSightRadius,scenePlayers,visionMap,
 visibleInk,inkPoint,skillView} from './vision.js'
import {paintGate,drawGate} from './exit-art.js'
import {paintBlinds} from './town-art.js'
import {townBlockers,windows} from './town.js'
import {paintSkills,drawSkills} from './talent-art.js'
import {spaceActors,clearDisplayPath} from './actor-spacing.js'
const items=new Map(),dots=[]
let time=0
function item(key,make,b){
 if(!items.has(key)){
  const o=make();b.scene.add(o);items.set(key,o)
 }
 const o=items.get(key);o.visible=true;o.userData.used=true;return o
}
const material=(color,opacity)=>new T.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide})
function pillar(b,key,a,r,col,h=1.5){
 const o=item(key,()=>{
  const group=new T.Group()
  const ring=new T.Mesh(new T.TorusGeometry(1,.025,6,64),material(col,.95));ring.rotation.x=Math.PI/2;group.add(ring)
  const body=new T.Mesh(new T.CylinderGeometry(1,1,1,48,1,h!==12),material(col,h===12?.12:.052));group.add(body)
  if(key.startsWith('gate')||h===12){
   for(let i=0;i<8;i++){
    const a=Math.PI*i/4
    for(let j=0;j<3;j++){
     const r=.6+j*.085
     const mark=new T.Mesh(new T.BoxGeometry(.26,.02,.025),material(col,.84))
     mark.rotation.y=a;mark.position.set(Math.sin(a)*r,-.48,Math.cos(a)*r);group.add(mark)
    }
   }
  }
  return group
 },b)
 o.position.copy(a);o.position.y+=.15+(h===12?0:h/2)
 o.scale.set(r,h,r);o.children[0].position.y=h===12?0:-.5
 o.children.forEach(c=>c.material.color.set(col));o.rotation.y=time*.18
 return o
}
function guideBeam(b,q,door){
 const beam=item('guide'+q.id,()=>{
  const group=new T.Group()
  for(const [r,opacity] of [[.045,.94],[.16,.22]]){
   group.add(new T.Mesh(new T.CylinderGeometry(r,r,1,10,1,true),material('#ffe185',opacity)))
  }
  return group
 },b)
 const start=new T.Vector3(door.x,door.y+5.8,door.z)
 const end=new T.Vector3(q.x,q.y+1.1,q.z)
 beam.position.copy(start).lerp(end,.5)
 beam.scale.y=start.distanceTo(end)
 beam.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize())
}
// In the local hunter drill, distinguish a runner from ambient ink blobs only
// during a real chase. Keep depth testing so scenery can hide the chevron.
function pursuitCue(b,p,q,body){
 const cue=item('chase'+q.id,()=>{
  const group=new T.Group(),shape=new T.Shape()
  shape.moveTo(-.5,.26);shape.lineTo(0,.06);shape.lineTo(.5,.26);shape.lineTo(0,-.3)
  shape.closePath()
  for(const [color,size] of [['#073e3b',1],['#85ffe0',.68]]){
   const face=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color}))
   face.scale.setScalar(size);face.position.z=(1-size)*.04;group.add(face)
  }
  return group
 },b)
 const d=dist(p,q)
 cue.visible=!!p.pursuing&&!q.seal&&!q.immune&&!q.reveal&&d<=PURSUIT_RANGE&&clearLine(p,q)
 if(!cue.visible)return
 const size=Math.max(.58,d*.038)
 cue.scale.setScalar(size);cue.quaternion.copy(b.camera.quaternion)
 cue.position.copy(body.position);cue.position.y+=.42;cue.translateY(.64+.31*size)
}
function clean(){
 for(const [k,o] of items)if(!o.userData.used){
  o.removeFromParent();if(o.isInstancedMesh)o.dispose()
  if(!o.userData.clone)o.traverse(c=>{c.geometry?.dispose();c.material?.dispose()})
  items.delete(k)
 }
}
export function paintWorld(b,s,p,radar,dt,tracked,range){
 for(const o of items.values())o.userData.used=false
 if(!s){clean();dots.length=0;document.getElementById('inkLabels')?.replaceChildren();return}
 if(!s.pause)time+=dt
 const tags=[],limited=arenaVision(s)
 if(limited)dots.length=0
 function label(a,text,color){
  const v=new T.Vector3(a.x,a.y+1.6,a.z).project(b.camera)
  if(v.z>1||v.z<0||Math.abs(v.x)>1||Math.abs(v.y)>1)return
  tags.push([text,(v.x+1)*50,(1-v.y)*50,color])
 }
 for(const a of nearbyLoot(s,p)){
  const ch=charms[a.type]
  if(!ch||formal(s)&&!visibleAt(s,p,a))continue
  const own=owns(p,ch),neutral=ch.hunterOwned===null
  const pickup=item('loot'+a.uid+'-'+a.type,()=>{
   const g=new T.Group()
   const paper=document.createElement('canvas')
   paper.width=128;paper.height=224
   const ctx=paper.getContext('2d')
   ctx.fillStyle=ch.color;ctx.fillRect(0,0,128,224)
   ctx.lineWidth=5;ctx.strokeStyle='#573022';ctx.strokeRect(8,8,112,208)
   ctx.textAlign='center';ctx.fillStyle='#41231f';ctx.font='bold 83px serif'
   ctx.fillText(ch.symbol,64,139)
   for(const y of [34,188])for(const x of [42,64,86])ctx.fillRect(x-6,y-6,12,12)
   const mat=material('#ffffff',1)
   mat.map=new T.CanvasTexture(paper);mat.map.colorSpace=T.SRGBColorSpace
   mat.addEventListener('dispose',()=>mat.map.dispose())
   const slip=new T.Mesh(new T.PlaneGeometry(.86,1.5),mat)
   const halo=new T.Mesh(new T.TorusGeometry(.94,.046,6,36),material(ch.color,.86))
   halo.rotation.x=.6;g.add(slip,halo)
   const base=new T.Mesh(new T.TorusGeometry(1.1,.04,6,36),material(ch.color,.9))
   base.rotation.x=Math.PI/2;g.add(base)
   return g
  },b)
  pickup.position.copy(a)
  pickup.children[0].quaternion.copy(b.camera.quaternion)
  pickup.children[1].rotation.y=time*1.8
  pickup.children[0].position.y=pickup.children[1].position.y=1.2+.18*Math.sin(time*3)
  pickup.children[2].position.y=.12
  pickup.children[2].material.color.set(neutral?'#ffdc84':own?'#52e5bb':'#ff7465')
  const d=dist(p,a)
  if(d<=40){
   const title=(neutral?'双方 · ':own?'己方 · ':'敌方 · ')+ch.name
   const info=!own?'碰触摧毁':duplicate(p,ch)?'全队已持有':ch.hint
   label({...a,y:a.y+1.1},d<15?title+' · '+info:title,neutral?'#ffe096':own?'#a6ffdf':'#ffad9f')
  }
 }
 if(!s.tutorial)for(const g of gates)if(openGate(s,g))pillar(b,'gate'+g.id,g,5,'#eda949',.45)
 for(const j of visibleJobs(s,p))pillar(b,'job'+j.uid,j,4,'#2be1ca',4)
 const doors=visibleDoors(s,p)
 for(const a of doors){
  if(a.pads)paintGate(item,b,a,time)
  else pillar(b,'exit'+a.id,a,s.radius,'#ffd165',12)
 }
 if(limited)paintBlinds(item,b,s)
 const visiblePlayers=scenePlayers(s,p,canCatch)
 const travellers=[]
 if(limited)paintSkills(item,b,skillView(s,p),p,time,visiblePlayers)
 for(const [i,m] of s.marks.entries())if(m.h===p.h)pillar(b,'mark'+i,m,1,'#ff8256',10)
 for(const q of visiblePlayers){
  if(q.out||limited&&q.disguise)continue
  if(p!==q&&(p.h===q.h||!limited&&p.h&&q.reveal))label(q,q.name+(q.body?' · 纸替':'')+' · '+Math.round(dist(q,p))+'m',q.h===p.h?'#fff7c9':'#ff9588')
  if(q.jump&&q.jump.time>0)label(q.jump.to,'传送将至','#ffe290')
  if(!limited&&q.aim&&q.h!==p.h)label(q.aim,'瞬移落点','#ffc98f')
  const color=colors[q.g]
  const a=b.flock.blobs.find(a=>a.d.gift===gifts[q.g]&&!a.pet&&a.mode!=='player'&&!(a.d.gift==='遁影'&&a.cast>0))
  if(a&&p!==q){
   const o=item('p'+q.id+'-'+q.g,()=>travellerModel(a),b)
   const serial=[q.warp,q.blinkSerial,!!q.seal,!!q.frozen,s.epoch].join('/')
   if(o.userData.serial!==serial||dist(q,o.userData.anchor)>6){
    o.userData.anchor=new T.Vector3().copy(q);o.userData.serial=serial
   }
   const anchor=o.userData.anchor
   o.position.copy(anchor)
   animateTraveller(o,q,s.pause?0:dt)
   o.position.lerp(q,1-Math.exp(-dt*22));o.rotation.y=Math.atan2(q.dir.x,q.dir.z)
   // A delayed snapshot can skip a corner. Do not interpolate through
   // masonry or across a gate to catch up with the authoritative position.
   if(limited&&!clearDisplayPath(s,q,o.position))o.position.copy(q)
   anchor.copy(o.position)
   travellers.push(o)
   o.visible=p!==q||!b.eye
   if(s.practiceSeed&&p.h&&q.ai&&!q.h)pursuitCue(b,p,q,o)
  }
  if(q.exitDoor&&p.h===q.h){
   const arc=pillar(b,'timer'+q.id,q,.8,'#ffeab7',.08)
   const ratio=guided(q)?(q.exit-OPEN_SECONDS)/GUIDE_SECONDS:q.exit/OPEN_SECONDS
   arc.children[0].geometry.setDrawRange(0,Math.ceil(64*6*ratio)*6)
  }
  if(q.seal)pillar(b,'seal'+q.id,q,1.25,'#452649',2.4)
  if(q.jump)for(const a of [q.jump.to,q.jump.from])pillar(b,'cast'+q.id+a.id,a,5,'#ffde9a',6)
  if(!limited&&q.aim&&p.h!==q.h)pillar(b,'aim'+q.id,q.aim,2,color,3)
  if(q.frozen)pillar(b,'ice'+q.id,q,1,'#88deff',2.1)
  if(q.h&&dist(q,p)<65){
   const sphere=item('sphere'+q.id,()=>{
    const g=new T.Group()
    const surface=new T.Mesh(new T.SphereGeometry(1,36,20),material('#bd4534',.055))
    g.add(surface)
    for(const tilt of [0,Math.PI/2]){
     const circle=new T.Mesh(new T.TorusGeometry(1,.005,5,84),material('#c34332',.7))
     circle.rotation.x=tilt;g.add(circle)
    }
    return g
   },b)
   sphere.visible=q.catchEnabled??canCatch(q);sphere.position.copy(q);sphere.position.y+=.42
   sphere.scale.setScalar(radius(q));sphere.rotation.y=time*.38
  }
  if(!limited&&!s.pause&&!q.immune&&s.effect!=='万墨归寂'&&(!dots.length||!dots.some(d=>d.id===q.id&&time-d.t<.13))){
   dots.push({id:q.id,x:q.x,y:q.y+.23,z:q.z,color,t:time,life:q.power?8:q.fast?6:q.still?5:4,w:q.power?1:q.fast?.6:Math.min(1,.18+(q.still||0)/32)})
  }
 }
 if(limited)spaceActors(b,s,p,travellers,s.pause?0:dt)
 // Extraction beams are an explicit public warning. Keep them independent
 // of the hidden player's label, model, direction and individual timer.
 for(const q of s.ps)if(!q.out&&guided(q)){
  const door=doors.find(d=>d.id===q.exitDoor)
  if(door)guideBeam(b,q,door)
 }
 if(s.vision)for(const [i,q] of s.vision.beams.entries()){
  const door=doors.find(d=>d.id===q.exitDoor)
  if(door)guideBeam(b,{...q,id:'beam/'+i},door)
 }
 while(dots.length>1100)dots.shift()
 const cloud=item('dots',()=>{
  const mesh=new T.InstancedMesh(new T.SphereGeometry(1,6,4),inkMaterial(),1100)
  mesh.frustumCulled=false;return mesh
 },b)
 let n=0
 const m=new T.Matrix4(),c=new T.Color()
 for(const sample of limited?visibleInk(s,p):dots){
  const d=limited?{...inkPoint(sample),w:sample[6]/100,color:colors[sample[5]]}:sample
  const a=limited?(sample[3]-s.t*100)/sample[4]:1-(time-d.t)/d.life
  if(a<=0)continue
  const w=d.w*a*(1-Math.min(.4,dist(p,d)/500))*(s.effect==='墨潮涌动'?1.8:1)
  cloud.setMatrixAt(n,m.makeScale(w,w*.68,w).setPosition(d.x,d.y+(limited?.23:0),d.z));cloud.setColorAt(n++,c.set(d.color))
 }
 cloud.count=s.effect==='万墨归寂'?0:n;cloud.instanceMatrix.needsUpdate=true;if(n)cloud.instanceColor.needsUpdate=true
 clean()
 const labels=document.getElementById('inkLabels')
 if(labels){
  while(labels.childElementCount>tags.length)labels.lastChild.remove()
  tags.forEach(([str,x,y,color],i)=>{
   const tag=labels.children[i]||labels.appendChild(document.createElement('span'))
   tag.textContent=str;Object.assign(tag.style,{left:x+'%',top:y+'%',color})
  })
 }
 if(radar)mapDots(radar,s,p,true,tracked,range)
}
// The map shows the horizontal slice at each observer's eye height. Enemy
// dots always use the exact 3D sight test; sampled rays are for shading only.
const fields=new Map()
function field(s,p){
 const r=mapSightRadius(p),last=fields.get(p.id)
 const key=[s.phase,s.seed,s.doors.length,r].join('/')
 if(last?.key===key&&s.t>=last.t&&s.t-last.t<.1&&Math.hypot(p.x-last.x,p.y-last.y,p.z-last.z)<2)return last.points
 const points=[]
 for(let i=0;i<64;i++){
  const a=i*Math.PI/32,dx=Math.cos(a),dz=Math.sin(a)
  const at=d=>({x:p.x+d*dx,y:p.y,z:p.z+d*dz})
  let near=0,far=r
  if(mapVisibleAt(s,p,at(r-1e-6)))near=r
  else for(let j=0;j<7;j++){
   const m=(near+far)/2
   if(mapVisibleAt(s,p,at(m)))near=m
   else far=m
  }
  points.push(at(near))
 }
 if(fields.size>16)fields.clear()
 fields.set(p.id,{x:p.x,y:p.y,z:p.z,t:s.t,key,points})
 return points
}
function mapSight(ctx,s,p,x,y,mini,range){
 const trace=q=>{
  const a=field(s,q)
  ctx.moveTo(x(a[0]),y(a[0]))
  for(let i=1;i<a.length;i++)ctx.lineTo(x(a[i]),y(a[i]))
  ctx.closePath()
 }
 const crew=s.ps.filter(q=>q.h===p.h&&q!==p&&observer(q)&&
  (!mini||Math.hypot(p.x-q.x,p.z-q.z)<range+mapSightRadius(q)))
 ctx.save()
 const w=mini?360:900,h=mini?360:680
 ctx.fillStyle=mini?'#122f3435':'#122f3415';ctx.fillRect(0,0,w,h)
 if(!mini&&!p.h&&s.phase==='常规'){
  ctx.beginPath()
  const rx=JOB_REACH*420/limitX,ry=JOB_REACH*320/limitZ
  for(const a of taskScouts(s)){
   ctx.moveTo(x(a)+rx,y(a))
   ctx.ellipse(x(a),y(a),rx,ry,0,0,Math.PI*2)
  }
  ctx.fillStyle='#fff2bd44';ctx.fill()
  ctx.setLineDash([4,3]);ctx.strokeStyle='#725427';ctx.lineWidth=1.5;ctx.stroke()
 }
 ctx.lineWidth=mini?1.9:1.2
 ctx.setLineDash(mini?[6,4]:[3,2])
 if(crew.length){
  // Fill the union once, clipping away the owner's field to avoid stacking.
  ctx.save()
  if(observer(p)){
   ctx.beginPath();ctx.rect(0,0,w,h);trace(p);ctx.clip('evenodd')
  }
  ctx.beginPath();crew.forEach(trace)
  ctx.fillStyle='#70c9ff46';ctx.strokeStyle='#1f628b';ctx.fill();ctx.stroke();ctx.restore()
 }
 if(observer(p)){
  ctx.beginPath();trace(p)
  ctx.fillStyle='#81f2bb47';ctx.strokeStyle='#13614c';ctx.fill();ctx.stroke()
 }
 ctx.restore()
}
function contacts(ctx,s,p,x,y,mini,avoid){
 for(const a of visionMap(s,p)){
  const u=x(a),v=y(a)
  if(mini&&Math.hypot(u-180,v-180)>180)continue
  avoid.push({x:u,y:v,r:mini?14:9})
  const memory=a.life!==undefined
  ctx.save();ctx.translate(u,v)
  ctx.lineWidth=mini?3:2
  ctx.beginPath();ctx.arc(0,0,mini?10:6,0,Math.PI*2)
  if(memory){
   ctx.globalAlpha=Math.max(0,Math.min(1,a.life/2))
   ctx.strokeStyle='#673f15';ctx.lineWidth+=2;ctx.stroke()
   ctx.lineWidth-=2;ctx.strokeStyle='#ffce69';ctx.stroke()
  }else{
   ctx.fillStyle='#c3362a';ctx.fill();ctx.strokeStyle='#fff9ed';ctx.stroke()
   if(Math.abs(a.y-p.y)>2.5){
    ctx.scale(1,a.y>p.y?-1:1)
    const d=mini?14:9
    ctx.beginPath();ctx.moveTo(-5,d);ctx.lineTo(5,d);ctx.lineTo(0,d+6);ctx.closePath()
    ctx.stroke();ctx.fill()
   }
  }
  ctx.restore()
 }
}
export function mapDots(c,s,p,mini,tracked,range=NORMAL){
 const limited=arenaVision(s)
 const ctx=c.getContext('2d')
 ctx.clearRect(0,0,c.width,c.height)
 const scale=180/range
 const x=a=>mini?180+(a.x-p.x)*scale:450+a.x*420/limitX,y=a=>mini?180+(a.z-p.z)*scale:340+a.z*320/limitZ
 drawTerrain(ctx,p,mini,range)
 const jobs=visibleJobs(s,p),selected=mapGoal(jobs,p,tracked)
 const avoid=[{x:x(p),y:y(p),r:mini?28:10}]
 if(mini)avoid.push({x:180,y:20,r:16},{x:180,y:337,r:34})
 if(limited)mapSight(ctx,s,p,x,y,mini,range)
 const targets=mini&&limited&&!s.tutorial?mapEnemies(s,p):[]
 const dot=(a,color,text='',r=6)=>{
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x(a),y(a),r,0,Math.PI*2);ctx.fill()
  ctx.font='15px serif';if(!mini)ctx.fillText(text,x(a)+7,y(a)-6)
 }
 if(!mini){
  const labels=[]
  ctx.save();ctx.font='600 14px serif';ctx.lineJoin='round'
  for(const a of spots){
   const u=x(a),v=y(a),w=ctx.measureText(a.name).width
   if(labels.some(t=>u<t.right&&u+w>t.left&&Math.abs(v-t.y)<17))continue
   labels.push({left:u-4,right:u+w+4,y:v})
   ctx.beginPath();ctx.arc(u,v,3,0,Math.PI*2)
   ctx.fillStyle='#345953';ctx.fill()
   const left=u+w+6>900?u-w-6:u+6
   ctx.strokeStyle='#fcf2dc';ctx.lineWidth=3;ctx.strokeText(a.name,left,v-5)
   ctx.fillStyle='#254b45';ctx.fillText(a.name,left,v-5)
  }
  ctx.restore()
 }
 if(!limited)for(const d of dots)if(s.effect!=='万墨归寂'&&time-d.t<d.life){
  const far=dist(d,p)>150,mid=dist(d,p)>50
  dot(far?{x:Math.round(d.x/60)*60,z:Math.round(d.z/60)*60}:d,d.color+(far?'04':mid?'12':'70'),'',far?30:mid?10:2)
 }
 if(!s.tutorial)for(const g of gates)if(openGate(s,g))dot(g,'#af5728','阵',9)
 for(const d of visibleDoors(s,p)){
  if(d.pads)drawGate(ctx,x,y,d,mini)
  else dot(d,'#bf780f','撤离',13)
 }
 if(limited&&mini&&range<=200){
  ctx.save()
  for(const w of [...windows,...townBlockers(s)]){
   if(Math.hypot(w.x-p.x,w.z-p.z)>range-4)continue
   const width=Math.max(6,(w.hx||1.75)*scale*2)
   ctx.fillStyle='#172f2f'
   ctx.fillRect(x(w)-width/2-1,y(w)-2.5,width+2,5)
   ctx.fillStyle=w.kind==='screen'?'#ff7450':'#50f2cd'
   ctx.fillRect(x(w)-width/2,y(w)-1.5,width,3)
  }
  ctx.restore()
 }
 if(limited)drawSkills(ctx,x,y,skillView(s,p,true),p,mini)
 for(const a of nearbyLoot(s,p)){
  if(mini&&Math.hypot(x(a)-180,y(a)-180)>176)continue
  if(a.type===undefined){
   if(mini){dot(a,'#684d29','',7);dot(a,'#ffecad','',4)}
   continue
  }
  avoid.push({x:x(a),y:y(a),r:mini?16:12})
  const ch=charms[a.type],own=owns(p,ch)
  dot(a,ch.hunterOwned===null?'#b37913':own?'#056952':'#a93325','',mini?15:11)
  dot(a,ch.color,'',mini?11:7)
  ctx.fillStyle='#152c2b';ctx.font=mini?'bold 18px sans-serif':'bold 12px sans-serif'
  ctx.fillText(own?ch.symbol:'毁',x(a)-(mini?9:6),y(a)+(mini?6:4))
 }
 if(mini){
  ctx.lineWidth=2
  ctx.strokeStyle='#36595688'
  for(const r of [90,179]){ctx.beginPath();ctx.arc(180,180,r,0,Math.PI*2);ctx.stroke()}
  drawSearch(ctx,searchBearing(s,p))
  ctx.font='bold 22px serif';ctx.strokeStyle='#fff9dc';ctx.lineWidth=4;ctx.strokeText('北',169,27)
  ctx.fillStyle='#163f39';ctx.fillText('北',169,27);ctx.lineWidth=2
  ctx.save();ctx.translate(180,180)
  ctx.rotate(Math.atan2(p.dir.x,-p.dir.z))
  ctx.beginPath();ctx.moveTo(0,-30);ctx.lineTo(10,9);ctx.lineTo(0,3);ctx.lineTo(-10,9);ctx.closePath()
  ctx.fillStyle='#104f83';ctx.strokeStyle='#ffffff';ctx.fill();ctx.stroke();ctx.restore()
 }else dot(p,'#285d9e',p.name,8)
 for(const q of s.ps){
  if(limited&&q.h!==p.h)continue
  if(limited&&q.body&&!q.out)dot(q.body,'#584776','本体',6)
  if(q.out||q===p)continue
  const hunter=!p.h&&q.h,seen=p.h&&!q.h&&q.reveal
  if(q.h===p.h||seen||hunter&&mini){
   const color=hunter?'#c53825':seen?'#d77806':'#076755'
   if(!mini){dot(q,color,q.name,7);avoid.push({x:x(q),y:y(q),r:9})}
   else{
    const dx=x(q)-180,dy=y(q)-180,d=Math.hypot(dx,dy)
    const fraction=158/Math.max(158,d)
    avoid.push({x:180+dx*fraction,y:180+dy*fraction,r:14})
    ctx.save()
    ctx.translate(180,180);ctx.rotate(Math.atan2(dx,-dy))
    ctx.translate(0,-Math.min(d,158))
    ctx.fillStyle=color;ctx.strokeStyle='#fff9ed';ctx.lineWidth=3
    ctx.beginPath()
    if(d>180){
     ctx.moveTo(0,-15);ctx.lineTo(13,10);ctx.lineTo(-13,10);ctx.closePath()
    }else ctx.arc(0,0,hunter?12:9,0,Math.PI*2)
    ctx.fill();ctx.stroke();ctx.restore()
   }
  }
  if(q.h!==p.h&&q.aim)dot(q.aim,'#bd2e24','瞬移')
 }
 if(targets.length){
  for(const a of targets){
   const dx=x(a)-180,dy=y(a)-180,d=Math.hypot(dx,dy)
   const fraction=158/Math.max(158,d)
   avoid.push({x:180+dx*fraction,y:180+dy*fraction,r:14})
   ctx.save()
   ctx.translate(180,180);ctx.rotate(Math.atan2(dx,-dy))
   ctx.translate(0,-Math.min(d,158))
   ctx.fillStyle='#c3362a';ctx.strokeStyle='#fff9ed';ctx.lineWidth=3
   ctx.beginPath()
   if(d>180){
    ctx.moveTo(0,-15);ctx.lineTo(13,10);ctx.lineTo(-13,10);ctx.closePath()
   }else ctx.arc(0,0,12,0,Math.PI*2)
   ctx.fill();ctx.stroke();ctx.restore()
  }
 }
 if(limited&&(!mini||s.tutorial))contacts(ctx,s,p,x,y,mini,avoid)
 for(const m of s.marks)if(m.h===p.h)dot(m,'#782078',m.label)
 drawJobPins(ctx,jobs,selected,x,y,mini,avoid)
 if(mini){
  ctx.save()
  ctx.font='bold 20px sans-serif';ctx.textAlign='center'
  ctx.fillStyle='#143836e6';ctx.fillRect(146,323,68,26)
  const label=Math.round(range)+' m'
  if(c.getAttribute&&c.getAttribute('aria-label')!=='小地图半径 '+label)c.setAttribute('aria-label','小地图半径 '+label)
  ctx.fillStyle='#fff5d6';ctx.fillText(label,180,343)
  ctx.restore()
 }
}
function travellerModel(actor){
 // Remote players are outside the local flock's instanced eye renderer.
 const body=copyModel(actor.body),baseY=actor.root.scale.y
 body.userData.clone=true
 body.userData.baseY=baseY
 body.rotation.set(0,0,0);body.scale.set(1,baseY,1)
 for(const source of actor.eyes){
  const eye=body.children[actor.body.children.indexOf(source)]
  eye.scale.y=1
  for(const piece of eye.children)piece.visible=true
 }
 return body
}
function copyModel(root){
 const data=[]
 root.traverse(obj=>{data.push([obj,obj.userData]);obj.userData={}})
 try{return root.clone()}finally{for(const [o,u] of data)o.userData=u}
}
