// A badge is displaced only for readability. Its leader stays at the
// actual site, or the exact bearing on the rim for out-of-range sites.
const hitAreas=new WeakMap()
const tau=Math.PI*2
const at=(x,y,r,a)=>({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r})
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)

export function mapGoal(jobs,p,tracked=p.tracked){
 const d=j=>Math.hypot(j.x-p.x,j.y-p.y,j.z-p.z)
 return jobs.find(j=>j.owner===p.id)||jobs.find(j=>j.uid===tracked)||
  jobs.reduce((a,b)=>!a||d(b)<d(a)?b:a,null)
}
export function jobPins(jobs,selected,x,y,mini,avoid=[]){
 const pins=[],radius=mini?16:11
 const clear=a=>!pins.some(b=>distance(a,b)<2*radius+5)&&
  !avoid.some(b=>distance(a,b)<radius+b.r)
 const order=jobs.map((j,i)=>({j,number:j.slot??i+1,active:j===selected}))
 order.sort((a,b)=>b.active-a.active||a.number-b.number)
 for(const {j,number,active} of order){
  const dx=x(j)-180,dy=y(j)-180,angle=Math.atan2(dy,dx)
  const edge=mini&&Math.hypot(dx,dy)>180
  const anchor=edge?at(180,180,148,angle):{x:x(j),y:y(j)}
  let pos=mini&&!edge&&Math.hypot(dx,dy)>147?at(180,180,147,angle):anchor
  if(!clear(pos)){
   // Try both sides of the bearing before moving a near marker inland.
   if(edge){
    for(let i=1;i<=23;i++){
     const a=angle+Math.ceil(i/2)*.26*(i%2?1:-1)
     const option=at(180,180,148,a)
     if(clear(option)){pos=option;break}
    }
   }else{
    outer:for(let r=radius+9;r<=120;r+=radius){
     for(let i=0;i<16;i++){
      const option=at(anchor.x,anchor.y,r,angle+i*tau/16)
      if(mini?Math.hypot(option.x-180,option.y-180)>147:
       option.x<14||option.x>886||option.y<14||option.y>666)continue
      if(clear(option)){pos=option;break outer}
     }
    }
   }
  }
  pins.push({...pos,anchor,angle,edge,active,number,uid:j.uid,r:radius})
 }
 return pins
}
export function drawJobPins(ctx,jobs,selected,x,y,mini,avoid){
 const pins=jobPins(jobs,selected,x,y,mini,avoid)
 hitAreas.set(ctx.canvas,pins)
 ctx.save()
 ctx.lineJoin='round';ctx.lineCap='round'
 for(const pin of pins){
  if(distance(pin,pin.anchor)<1)continue
  ctx.beginPath();ctx.moveTo(pin.x,pin.y);ctx.lineTo(pin.anchor.x,pin.anchor.y)
  ctx.strokeStyle='#fff7dd';ctx.lineWidth=mini?6:4;ctx.stroke()
  ctx.strokeStyle='#18453f';ctx.lineWidth=mini?3:2;ctx.stroke()
 }
 ctx.textAlign='center';ctx.textBaseline='middle'
 for(const {x:u,y:v,r,angle,edge,active,number} of pins){
  ctx.save();ctx.translate(u,v)
  ctx.fillStyle=active?'#ffd36a':'#07594f'
  ctx.strokeStyle=active?'#543914':'#fffce8'
  ctx.lineWidth=mini?3.2:2
  ctx.beginPath()
  if(edge){
   ctx.arc(0,0,r,angle+.49,angle+tau-.49)
   ctx.lineTo(Math.cos(angle)*26,Math.sin(angle)*26)
   ctx.closePath()
  }else ctx.arc(0,0,r,0,tau)
  if(active){
   ctx.save();ctx.strokeStyle='#fff9dc';ctx.lineWidth=mini?7:4;ctx.stroke();ctx.restore()
  }
  ctx.fill();ctx.stroke()
  ctx.fillStyle=active?'#39290e':'#ffffff'
  ctx.font='bold '+(mini?(number>9?18:23):(number>9?13:16))+'px sans-serif'
  ctx.fillText(String(number),0,1)
  ctx.restore()
 }
 ctx.restore()
}
export function mapJobAt(canvas,event){
 const point={x:event.offsetX*canvas.width/canvas.clientWidth,y:event.offsetY*canvas.height/canvas.clientHeight}
 return hitAreas.get(canvas)?.find(a=>distance(a,point)<=a.r+5)?.uid
}
export function drawSearch(ctx,direction){
 if(!direction)return
 ctx.save()
 ctx.translate(180,180);ctx.rotate(Math.atan2(direction.z,direction.x))
 // A broad sector rather than a point: the search hint carries no range.
 ctx.beginPath();ctx.arc(0,0,164,-Math.PI/8,Math.PI/8)
 ctx.strokeStyle='#17423a';ctx.lineWidth=12;ctx.stroke()
 ctx.strokeStyle='#ffe198';ctx.lineWidth=7;ctx.stroke()
 ctx.beginPath();ctx.moveTo(150,-11);ctx.lineTo(161,0);ctx.lineTo(150,11)
 ctx.strokeStyle='#17423a';ctx.lineWidth=9;ctx.stroke()
 ctx.strokeStyle='#ffe198';ctx.lineWidth=4;ctx.stroke()
 ctx.restore()
}
