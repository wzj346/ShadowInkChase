import * as T from 'three'
import {nodes,v,wall} from './terrain.js'
import {screens,windows,townBlockers} from './town.js'

const jade=0x157871,red=0xa63c24,cream=0xf1dfb3,wood=0x663327,slate=0x354951,gold=0xf3b341
// Paired whitewashed walls wrap a lower turquoise sill. The corner tiles,
// cap flashing and inlaid chevrons remain visible in either travel direction.
export function buildAlleys({block,pole,lantern,chunk}){
 for(const {x,y,z} of windows){
  const sx=Math.sign(x-nodes.town.p.x),sz=Math.sign(z-nodes.town.p.z)
  function panel(u,w,dx,dz){
   wall(u,w,dx/2,dz/2,y,y+3.48,'lane')
   block(u,y+1.62,w,dx,3.24,dz,cream)
   for(const [h,t,c,d] of [[.23,.46,slate,.08],[.5,.07,wood,.05],[3.18,.12,wood,.05],[3.32,.19,slate,.25],[3.47,.1,0x577073,.04]])
    block(u,y+h,w,dx+d,t,dz+d,c)
  }
  for(const side of [-1,1]){
   panel(x+side*3.65,z,3.8,.36)
   const u=x+side*1.81
   block(u,y+1.65,z,.21,3.3,.51,red)
   for(const h of [.25,1.75,3.05])block(u,y+h,z,.25,.09,.54,gold)
   lantern(u+side*.5,y+3.08,z-sz*.4,.86)
   for(const end of [-1,1]){
    const w=z+end*.2
    for(let i=0;i<8;i++)block(x+side*(2.95+i*.25),y+1.86,w,.12,1.46,.065,wood)
    for(const h of [1.15,1.86,2.57])block(x+side*3.83,y+h,w,2.05,.09,.1,red)
   }
  }
  panel(x+sx*5.37,z+sz*2.44,.36,4.68)
  wall(x,z,1.75,.17,y,y+1.88,'sill')
  block(x,y+.9,z,3.5,1.8,.33,jade)
  for(const h of [.13,1.69,1.84])block(x,y+h,z,3.53,.09,.39,h===1.84?gold:wood)
  for(const side of [-1,1]){
   const w=z+side*.19
   for(const h of [.78,1.11])for(const i of [-1,1])
    pole(v(x+i*.45,y+h-.19,w),v(x,y+h+.14,w),.07,0xffda76)
   for(const i of [-1,1])for(const u of [.9,1.1,1.3,1.5])
    block(x+i*u,y+.91,w,.055,1.32,.04,0x49aea0)
   // Glazed stones in the alley lead to both sides of the window.
   for(const i of [-1,0,1])block(x+i*.63,y+.026,z+1.32*side,.48,.045,.48,jade,Math.PI/4)
  }
 }
 for(const {x,y,z} of screens){
  block(x,y+3.45,z,5.4,.32,.44,wood)
  wall(x,z,2.7,.22,y+3.29,y+3.61,'lintel')
  for(const side of [-1,1]){
   block(x,y+3.6,z+side*.2,5.35,.047,.054,gold)
   block(x,y+3.07,z+side*.14,4.9,.51,.12,red)
   for(let i=-5;i<=5;i++)block(x+i*.42,y+3.05,z+side*.22,.19,.19,.065,gold,Math.PI/4)
   for(const u of [-.6,.6])block(x+u,y+.02,z+side*1.55,.63,.04,.63,red,Math.PI/4)
  }
 }
 chunk('枕河镇 · 青窗与绛帘')
}

// The blind retracts after a break or timeout. Batch the slats as a single
// mesh so the two lanes cost one draw each, including both faces.
function blind(){
 const pieces=[],colour=new T.Color()
 function add(x,y,z,w,h,d,c,angle=0){
  const mesh=new T.BoxGeometry(w,h,d).rotateZ(angle).translate(x,y,z)
  const rgb=[]
  colour.set(c)
  for(let i=0;i<mesh.attributes.position.count;i++)rgb.push(colour.r,colour.g,colour.b)
  mesh.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  pieces.push(mesh)
 }
 for(let i=-5;i<=5;i++)add(i*.48,1.25,0,.472,2.5,.16,i%2?0xa33920:0xb4462c)
 for(const h of [.12,.3,2.18,2.38])add(0,h,0,5.31,.083,.22,h<.2||h>2.3?wood:gold)
 for(const end of [-1,1]){
  add(0,1.26,end*.097,1.25,1.25,.04,gold,Math.PI/4)
  add(0,1.26,end*.122,1.1,1.1,.04,red,Math.PI/4)
  for(const t of [-1,1])add(0,1.26,end*.144,.11,1.15,.04,cream,t*Math.PI/4)
 }
 const g=new T.BufferGeometry()
 const pos=[],rgb=[]
 for(const part of pieces){
  for(const i of part.index.array){
   const a=part.attributes
   pos.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i))
   rgb.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i))
  }
  part.dispose()
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true}))
}
export function paintBlinds(item,b,s){
 for(const o of townBlockers(s)){
  const m=item('townBlind'+o.id,blind,b)
  m.position.set(o.x,o.base,o.z)
 }
}
