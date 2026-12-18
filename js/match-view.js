import * as T from 'three'
import {colors,spots,gates,openGate,dist,sector,gifts} from './match.js'
import {nodes} from './terrain.js'
const items=new Map(),dots=[],up=new T.Vector3(0,1,0)
let time=0,shock=-1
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
function clean(){
 for(const [k,o] of items)if(!o.userData.used){
  o.removeFromParent()
  if(!o.userData.clone)o.traverse(c=>{c.geometry?.dispose();c.material?.dispose()})
  items.delete(k)
 }
}
export function paintWorld(b,s,p,radar,dt){
 for(const o of items.values())o.userData.used=false
 if(!s){clean();dots.length=0;document.getElementById('inkLabels')?.replaceChildren();return}
 if(!s.pause)time+=dt
 if(s.shock&&s.shock.t!==shock){
  shock=s.shock.t
  for(const a of b.flock.blobs)if(a!==b.actor&&a.d.gift==='普通'&&dist(a.p,s.shock)<10){
   const dir=new T.Vector3().subVectors(a.p,s.shock).setY(0).normalize()
   a.vel.copy(dir).multiplyScalar(5);a.vel.y=3;a.floor=false;a.kick=.65
  }
 }
 const tags=[]
 function label(a,text,color){
  const v=new T.Vector3(a.x,a.y+1.6,a.z).project(b.camera)
  if(v.z>1||v.z<0||Math.abs(v.x)>1||Math.abs(v.y)>1)return
  tags.push([text,(v.x+1)*50,(1-v.y)*50,color])
 }
 for(const g of gates)if(openGate(s,g))pillar(b,'gate'+g.id,g,5,'#eda949',.45)
 for(const j of s.jobs)if(!p.h||j.special)pillar(b,'job'+j.uid,j,4,'#2be1ca',4)
 if(!p.h||s.lead!=='逃跑方'||s.t>=5)for(const a of s.doors)pillar(b,'exit'+a.id,a,s.radius,'#ffd165',12)
 for(const [i,m] of s.marks.entries())if(m.h===p.h)pillar(b,'mark'+i,m,1,'#ff8256',10)
 for(const q of s.ps){
  if(q.out)continue
  if(p!==q&&(p.h===q.h||q.expose&&dist(q,p)<50))label(q,q.name+' · '+Math.round(dist(q,p))+'m',q.h===p.h?'#fff7c9':'#ff9588')
  if(q.jump&&q.jump.time>0)label(q.jump.to,'传送将至','#ffe290')
  if(q.aim&&q.h!==p.h)label(q.aim,'瞬移落点','#ffc98f')
  const mask=q.mask!=null
  const color=mask&&q.still<5?'#777671':colors[q.g]
  const a=mask?(b.flock.blobs.find(a=>a.i===q.mask&&a.d.gift==='普通')||b.flock.blobs.find(a=>a.d.gift==='普通')):b.flock.blobs.find(a=>a.d.gift===gifts[q.g]&&!a.pet)
  if(a&&(p!==q||mask)){
   if(p===q)b.actor.root.visible=false
   const o=item('p'+q.id+q.g+'-'+q.mask,()=>{const o=copyModel(a.root);o.userData.clone=true;return o},b)
   if(!o.userData.init||dist(q,o.position)>6){o.position.copy(q);o.userData.init=true}
   o.position.lerp(q,1-Math.exp(-dt*22));o.rotation.y=Math.atan2(q.dir.x,q.dir.z)
   o.visible=p!==q||!b.eye
  }
  if(q.exit&&p.h===q.h){
   const arc=pillar(b,'timer'+q.id,q,.8,'#ffeab7',.08)
   arc.children[0].geometry.setDrawRange(0,Math.ceil(64*6*q.exit/5)*6)
  }
  if(q.seal)pillar(b,'seal'+q.id,q,1.25,'#452649',2.4)
  if(q.jump)for(const a of [q.jump.to,q.jump.from])pillar(b,'cast'+q.id+a.id,a,5,'#ffde9a',6)
  if(q.aim&&p.h!==q.h)pillar(b,'aim'+q.id,q.aim,2,color,3)
  if(q.charge!=null){
   const [d,theta]=sector(q.charge)
   const o=item('cone'+q.id,()=>new T.Mesh(new T.ConeGeometry(1,1,32),material('#803842',.25)),b)
   const dir=new T.Vector3().copy(q.dir).normalize(),r=d*Math.sin(theta*Math.PI/360)
   o.position.copy(q).addScaledVector(dir,d*.5);o.position.y+=.6
   o.quaternion.setFromUnitVectors(up,dir.negate());o.scale.set(r,d,r)
  }
  if(!s.pause&&!q.immune&&s.effect!=='万墨归寂'&&(!dots.length||!dots.some(d=>d.id===q.id&&time-d.t<.13))){
   dots.push({id:q.id,x:q.x,y:q.y+.23,z:q.z,color,t:time,life:q.power?8:q.fast?6:q.still?5:4,w:q.power?1:q.fast?.6:Math.min(1,.18+(q.still||0)/32)})
  }
 }
 while(dots.length>1100)dots.shift()
 const cloud=item('dots',()=>{
  const mesh=new T.InstancedMesh(new T.SphereGeometry(1,6,4),material('#ffffff',.42),1100)
  mesh.frustumCulled=false;return mesh
 },b)
 let n=0
 const m=new T.Matrix4(),c=new T.Color()
 for(const d of dots){
  const a=1-(time-d.t)/d.life
  if(a<=0)continue
  const w=d.w*a*(1-Math.min(.4,dist(p,d)/500))*(s.effect==='墨潮涌动'?1.8:1)
  cloud.setMatrixAt(n,m.makeScale(w,w*.68,w).setPosition(d.x,d.y,d.z));cloud.setColorAt(n++,c.set(d.color))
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
 if(radar)mapDots(radar,s,p,true)
}
export function mapDots(c,s,p,mini){
 const ctx=c.getContext('2d')
 ctx.clearRect(0,0,c.width,c.height)
 const x=a=>mini?180+(a.x-p.x)*2:450+a.x*1.46,y=a=>mini?180+(a.z-p.z)*2:340+a.z*1.44
 const dot=(a,color,text='',r=6)=>{
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x(a),y(a),r,0,Math.PI*2);ctx.fill()
  ctx.font='15px serif';ctx.fillText(text,x(a)+7,y(a)-6)
 }
 ctx.beginPath();ctx.strokeStyle='#688f8344'
 for(const a of Object.values(nodes))for(const b of a.links){ctx.moveTo(x(a.p),y(a.p));ctx.lineTo(x(b.p),y(b.p))}
 ctx.stroke()
 for(const a of spots)dot(a,'#647d72',mini?'':a.name,4)
 for(const d of dots)if(time-d.t<d.life){
  const far=dist(d,p)>150,mid=dist(d,p)>50
  dot(far?{x:Math.round(d.x/60)*60,z:Math.round(d.z/60)*60}:d,d.color+(far?'04':mid?'12':'70'),'',far?30:mid?10:2)
 }
 for(const g of gates)if(openGate(s,g))dot(g,'#af5728','阵',9)
 for(const j of s.jobs)if(!p.h||j.special||s.t-j.born>=10){
  const fog=p.h&&!j.special;dot(fog?{x:Math.round(j.x/50)*50,z:Math.round(j.z/50)*50}:j,fog?'#00736344':'#007363',fog?'任务区':j.title,fog?32:9)
 }
 if(!p.h||s.lead!=='逃跑方'||s.t>=5)for(const d of s.doors)dot(d,'#bf780f','撤离',13)
 for(const q of s.ps){
  if(q.h===p.h&&!q.out||q.expose>0&&dist(p,q)<50)dot(q,q===p?'#b03924':'#193b55',q.name,7)
  if(q.h!==p.h&&q.aim)dot(q.aim,'#bd2e24','瞬移')
 }
 for(const m of s.marks)if(m.h===p.h)dot(m,'#782078',m.label)
}
function copyModel(root){
 const data=[]
 root.traverse(obj=>{data.push([obj,obj.userData]);obj.userData={}})
 try{return root.clone()}finally{for(const [o,u] of data)o.userData=u}
}
