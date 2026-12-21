import {CLOSE,NORMAL,WIDE} from './radar.js'
import {landY,sea,limitX,limitZ,outer,worldRatio} from './frontier.js'
import {decks,bridges,docks,obstacles,rooftops,nodes,gallery} from './terrain.js'

// One padded tile per zoom level. Interpolate the crop, never resample the height field per frame.
const tiles=new Map()
let atlas
const margin=100,span=360+2*margin
const roads=[...bridges,...docks]
const ink='#344d50',paper='#fff1cd'

// Only change layers where floors overlap. A jump elsewhere should not
// repaint the coast merely because it crosses one of these elevations.
function mapLevel(p){
 const {home,cave,falls,pool}=nodes
 const near=n=>Math.hypot(p.x-n.p.x,p.z-n.p.z)
 if(near(home)<115*worldRatio&&p.y<(home.p.y+cave.p.y)/2)return cave.p.y
 if(near(falls)<160*worldRatio&&p.y>(falls.p.y+pool.p.y)/2)return falls.p.y
 return home.p.y
}

// landY is the triangulated coast and seabed, not the elevated platforms.
// Sample at pixel centres, coalescing long runs of the same depth/elevation.
function relief(g,w,h,cx,cz,sx,sz,mini){
 const water=mini?'#6196aa':'#a6c8cd'
 function wash(x,z){
  if(Math.abs(x)>limitX||Math.abs(z)>limitZ)return mini?'#385f70':'#e8debf'
  const y=landY(x,z)
  if(y<sea-56)return water
  if(y<sea-18)return mini?'#77acb7':'#b2d2d2'
  if(y<sea)return '#9cd0cb'
  if(y<sea+2)return '#f5db9c'
  if(y<0)return '#e4dbb5'
  if(y<13)return '#c5cea3'
  if(y<30)return '#a9c2a1'
  if(y<50)return '#90ad99'
  return '#e2eadf'
 }
 for(let j=0;j<h;j++){
  const z=cz+(j+.5-h/2)/sz
  let start=0,color
  for(let i=0;i<=w;i++){
   const next=i===w?null:wash(cx+(i+.5-w/2)/sx,z)
   if(color===next)continue
   if(i){g.fillStyle=color;g.fillRect(start,j,i-start,1)}
   color=next;start=i
  }
 }
}

function render(mini,cx,cz,level,scale){
 const canvas=document.createElement('canvas')
 const w=canvas.width=mini?span:900,h=canvas.height=mini?span:680
 const g=canvas.getContext('2d'),sx=mini?scale:420/limitX,sz=mini?scale:320/limitZ
 relief(g,w,h,cx,cz,sx,sz,mini)
 g.translate(w/2,h/2);g.scale(sx,sz);g.translate(-cx,-cz)
 const halfW=w/(2*sx),halfH=h/(2*sz)
 const inside=(p,r=0)=>!mini||Math.abs(p.x-cx)<=halfW+r&&Math.abs(p.z-cz)<=halfH+r
 function line(a,b,width,color){
  g.beginPath();g.moveTo(a.x,a.z);g.lineTo(b.x,b.z)
  g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 // Anchor faint ripples in world space so swimming across open water
 // still shows movement when no shoreline is in range.
 if(mini){
  g.beginPath()
  for(let z=Math.floor((cz-halfH)/32)*32;z<cz+halfH;z+=32)
   for(let x=Math.floor((cx-halfW)/56)*56+28*(z/32&1);x<cx+halfW;x+=56){
    if(Math.abs(x)>limitX-8||Math.abs(z)>limitZ||landY(x,z)>sea-12)continue
    g.moveTo(x-7,z);g.quadraticCurveTo(x-3.5,z-3,x,z);g.quadraticCurveTo(x+3.5,z-3,x+7,z)
   }
  g.strokeStyle='#d1f7f044';g.lineWidth=1;g.stroke()
 }
 // In the central stacks show the cave or the falls on the viewer's level.
 // Mainland platforms already meet the walkable contour; sky islands do not.
 const islands=decks.filter(d=>inside(d.p,d.r+2))
 islands.sort((a,b)=>Math.abs(b.p.y-level)-Math.abs(a.p.y-level))
 for(const {id,p,r} of islands){
  if(p.y<sea){
   g.beginPath();g.arc(p.x,p.z,r,0,Math.PI*2)
   g.setLineDash(mini?[5,3]:[9,7]);g.strokeStyle='#396476';g.lineWidth=mini?1.4:3;g.stroke();g.setLineDash([])
   continue
  }
  if(outer.has(id)&&id!=='cloud'&&id!=='mirrorSky')continue
  g.beginPath();g.arc(p.x,p.z,r,0,Math.PI*2)
  g.fillStyle=p.y>50?'#e3eadf':p.y>0?'#cad3af':id==='town'?'#edd7ae':'#e5dfba'
  g.fill()
  g.strokeStyle=ink;g.lineWidth=mini?1.6:3;g.stroke()
  if(mini&&r>6){
   g.beginPath();g.arc(p.x,p.z,r-1.6,0,Math.PI*2)
   g.strokeStyle=paper;g.lineWidth=1.2;g.stroke()
  }
 }
 // Light tracks lead to the lips. Only the actual walking spans get a
 // dark outline and full width, so sea landings read as dead ends.
 const links=roads.filter(({a,b,len,w})=>inside(a,len+w)&&inside(b,len+w))
 const otherFloor=d=>d.id===(level>0?'pool':'falls')
 if(mini){
  for(const {from,to,a,b,deck} of links){
   if(!otherFloor(from||deck))line((from||deck).p,a,2.2,'#76552e73')
   if(to&&!otherFloor(to))line(to.p,b,2.2,'#76552e73')
  }
  const t=nodes.town.p
  line({x:t.x-35,z:t.z},{x:t.x+35,z:t.z},3.85,paper)
 }
 for(const {a,b,w,from,to,deck} of links){
  if(mini&&(otherFloor(from||deck)||to&&otherFloor(to)))g.globalAlpha=.36
  const deep=Math.min(a.y,b.y)<sea,wide=mini?Math.max(1.7/sx,w):Math.max(4,w)
  line(a,b,wide+(mini?1.7:3.5),ink)
  line(a,b,wide,deep?'#90dddc':'#ffdf98')
  if(mini&&w>3){
   g.setLineDash([1,2.8])
   line(a,b,wide-.8,'#78553377')
   g.setLineDash([])
  }
  g.globalAlpha=1
 }
 if(mini)for(const o of obstacles){
  const {x,z,r,base,top}=o
  if(o.kind?.startsWith('gallery-')||o.kind?.startsWith('stair'))continue
  if(!inside(o,r)||o.prop||o.kind==='lintel'||(top<=0&&level>=0||base>=0&&level<0)&&Math.hypot(x,z)<12)continue
  if(o.hx!=null){
   g.fillStyle=ink;g.fillRect(x-o.hx,z-o.hz,2*o.hx,2*o.hz)
   continue
  }
  g.beginPath();g.arc(x,z,Math.max(.65,r),0,Math.PI*2)
  g.fillStyle='#302e30';g.fill()
 }
 for(const {p,w,d,gable} of rooftops){
  if(!inside(p,Math.max(w,d))||level<0&&Math.hypot(p.x,p.z)<12)continue
  // A pavilion is open between pillars; houses have solid walls.
  g.fillStyle=gable?'#42595d77':'#42595d52'
  g.fillRect(p.x-w,p.z-d,2*w,2*d)
  g.strokeStyle=gable?paper:ink;g.lineWidth=.95
  g.strokeRect(p.x-w,p.z-d,2*w,2*d)
  if(gable&&mini)line({x:p.x-w+1,z:p.z},{x:p.x+w-1,z:p.z},.9,'#bcab8a')
 }
 if(mini&&inside(nodes.town.p,48)){
  for(const {a,b,w} of gallery){
   line(a,b,w+.8,'#643825')
   line(a,b,w,'#eca551')
  }
 }
 return {canvas,cx,cz,level,walls:obstacles.length,roofs:rooftops.length}
}

export function drawTerrain(ctx,p,mini,radius=NORMAL){
 if(!mini){
  if(atlas?.roofs!==rooftops.length)atlas=render(false,0,0,nodes.cloud.p.y)
  ctx.drawImage(atlas.canvas,0,0)
  return
 }
 const level=mapLevel(p)
 const size=radius<=CLOSE?CLOSE:radius<=NORMAL?NORMAL:WIDE
 const scale=180/size
 let tile=tiles.get(size)
 if(!tile||tile.level!==level||tile.walls!==obstacles.length||tile.roofs!==rooftops.length||
    Math.max(Math.abs(p.x-tile.cx),Math.abs(p.z-tile.cz))*scale>margin){
  tile=render(true,Math.round(p.x),Math.round(p.z),level,scale)
  tiles.set(size,tile)
 }
 const half=radius*scale,offset=span/2-half
 ctx.drawImage(tile.canvas,offset+(p.x-tile.cx)*scale,offset+(p.z-tile.cz)*scale,half*2,half*2,0,0,360,360)
}
