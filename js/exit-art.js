import * as T from 'three'
import {slabs,GATE_HEIGHT,PAD_RADIUS,gatePoint,CAP_OVERHANG,POST_DEPTH,SCREEN_FOOT} from './exit-wall.js'

// Local +x follows u. The two handprints face local -z (the island).
// Batch the paint and the masonry separately, just as the garden does.
function build(){
 const root=new T.Group(),box=new T.BoxGeometry(),orb=new T.SphereGeometry(1,10,8)
 const pose=new T.Object3D(),pt=new T.Vector3(),tint=new T.Color()
 const stone={points:[],colors:[]},light={points:[],colors:[]}
 const tile=0x203d43,paper=0xe1d6bb,cedar=0x883927,jade=0x175856,gold=0xffc155
 function add(group,shape,color,x,y,w,sx,sy,sz,roll=0,pitch=0,yaw=0){
  pose.position.set(x,y,-w);pose.scale.set(sx,sy,sz)
  pose.rotation.set(pitch,yaw,roll);pose.updateMatrix()
  const {index,attributes:{position}}=shape
  tint.set(color)
  for(let i=0;i<(index?index.count:position.count);i++){
   pt.fromBufferAttribute(position,index?index.getX(i):i).applyMatrix4(pose.matrix)
   group.points.push(pt.x,pt.y,pt.z)
   group.colors.push(tint.r,tint.g,tint.b)
  }
 }
 const wall=(...a)=>add(stone,box,...a)
 const glow=(...a)=>add(light,box,...a)
 const seal=new T.TorusGeometry(1,.046,6,48)
 for(const {u,w,width,depth} of slabs){
  wall(paper,u,GATE_HEIGHT/2,w,width,GATE_HEIGHT,depth)
  wall(tile,u,.48,w,width+.06,.96,depth+.06)
  wall(tile,u,7.8,w,width+2*CAP_OVERHANG,.4,depth+2*CAP_OVERHANG)
  wall(cedar,u,7.35,w,width+.12,.34,depth+.12)
  glow(gold,u,7.14,w,width+.12,.055,depth+.12)
 }
 // Uprights, stepped ink eaves and the two leaves of each doorway.
 for(const sign of [-1,1]){
  for(const u of [1.2,5.8,10.2]){
   wall(cedar,u*sign,3.65,0,.35,7.3,.8)
   wall(tile,u*sign,.58,0,.58,1.16,.95)
   wall(tile,u*sign,6.96,0,.84,.26,POST_DEPTH)
   glow(gold,u*sign,1.2,0,.44,.075,.86)
  }
  wall(tile,sign*9.92,7.82,0,2.3,.26,.87,sign*.09)
  const u=8*sign
  wall(jade,u,3.27,.35,3.98,6.5,.12)
  wall(cedar,u,6.4,.42,4.86,.48,.15)
  for(const k of [-1,1]){
   wall(tile,u+k*1.7,3.2,.43,.15,6.42,.085)
   glow(gold,u+k*1.49,3.22,.45,.05,5.68,.045)
   for(const h of [1.02,5.55])glow(gold,u+k*1.12,h,.45,.78,.06,.04)
  }
  // A lit palm, thumb and four fingers. The same symbol marks both pads.
  add(light,seal,gold,u,3.38,.5,1.13,1.13,1)
  add(light,orb,0xffe599,u,3.15,.5,.42,.43,.075)
  add(light,orb,0xffe599,u+.45*sign,3.24,.5,.115,.33,.072,-sign*.63)
  for(let i=0;i<4;i++){
   const h=[.26,.375,.42,.33][i]
   add(light,orb,0xffe599,u+(i-1.5)*.204*sign,3.41+h,.5,.085,h,.08)
  }
  // Low gilded rim and leading chevrons keep the plate legible at night.
  add(light,seal,gold,u,.08,2,PAD_RADIUS,PAD_RADIUS,1,0,Math.PI/2)
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6
   glow(0xffedbd,u+1.18*Math.cos(a),.07,2+1.18*Math.sin(a),.13,.03,.13)
  }
  for(const w of [4.5,5.4,6.3])for(const side of [-1,1]){
   add(light,box,gold,u+side*.24,.055,w,.64,.045,.13,0,0,side*.59)
  }
 }
 // A dark frame on the end of the screen shows where to turn.
 for(const w of [1.1,4.45,7.77]){
  wall(cedar,0,3.64,w,.69,7.28,.38)
  wall(tile,0,.52,w,SCREEN_FOOT,1.04,.57)
 }
 for(const a of [-1,1]){
  wall(tile,a*.334,4.1,2.8,.045,5.45,2.65)
  wall(tile,a*.334,4.1,6.1,.045,5.45,2.65)
 }
 for(const batch of [stone,light]){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(batch.points,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(batch.colors,3))
  const lit=batch===light
  if(!lit)geo.computeVertexNormals()
  const material=lit?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true})
  root.add(new T.Mesh(geo,material))
 }
 box.dispose();seal.dispose();orb.dispose()
 const beam=new T.Mesh(new T.CylinderGeometry(.2,.47,16,10,1,true),
  new T.MeshBasicMaterial({color:gold,transparent:true,depthWrite:false,side:T.DoubleSide}))
 beam.position.y=GATE_HEIGHT+8
 root.add(beam)
 return root
}

export function paintGate(item,b,door,time=0){
 const o=item('exitWall'+door.id,build,b)
 o.position.copy(door)
 o.rotation.y=Math.atan2(-door.nx,-door.nz)
 o.children[2].material.opacity=.29+.1*Math.sin(time*2)
 return o
}

export function drawGate(ctx,x,y,d,mini){
 // At atlas scale the two pads project only five pixels apart. Magnify
 // the symbol there. On the minimap the actual pad coordinates matter.
 const cx=x(d),cy=y(d),scale=mini?1:2.7
 const point=(u,w)=>{
  const p=gatePoint(d,u,w)
  return [cx+(x(p)-cx)*scale,cy+(y(p)-cy)*scale]
 }
 ctx.save()
 ctx.lineCap='round'
 ctx.beginPath()
 ctx.moveTo(...point(-11,0));ctx.lineTo(...point(11,0))
 ctx.moveTo(cx,cy);ctx.lineTo(...point(0,8))
 ctx.strokeStyle='#fff5d9';ctx.lineWidth=6;ctx.stroke()
 ctx.strokeStyle='#28423c';ctx.lineWidth=3.5;ctx.stroke()
 for(const sign of [-1,1]){
  const [a,b]=point(8*sign,2)
  ctx.beginPath();ctx.arc(a,b,mini?4:3.1,0,2*Math.PI)
  ctx.fillStyle='#ffd053';ctx.fill()
  ctx.strokeStyle='#8e4818';ctx.lineWidth=1.7;ctx.stroke()
 }
 if(!mini){
  ctx.font='bold 13px serif'
  ctx.fillStyle='#8a4312'
  ctx.fillText('撤离',cx+12,cy-5)
 }
 ctx.restore()
}
