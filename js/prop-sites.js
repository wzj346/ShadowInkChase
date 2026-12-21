import {decks,ground,obstacles,wall,obstacle} from './terrain.js'
import {overlapsObstacle} from './collision.js'
import {sceneryFits} from './scenery.js'
import {sea} from './frontier.js'
import {blockedByGate} from './exit-wall.js'

export const props=['墨匣','茶罐','灯笼']
const areaPerProp=440,tau=Math.PI*2
const near=(a,b,r)=>(a.x-b.x)**2+(a.z-b.z)**2+(a.y-b.y)**2<=r*r
const rim=Array.from({length:8},(_,i)=>[Math.cos(i*tau/8)*.65,Math.sin(i*tau/8)*.65])

// 尺寸覆盖最大摆件的四角、底座和灯顶。脚下既不能悬空，也不能伸进上一层。
function clear(p){
 if(p.y<sea-.05||obstacles.some(o=>o.base<p.y+1.17&&o.top>p.y&&
   overlapsObstacle(p,o,.68)))return false
 if(Math.abs((ground(p,1,1.17)?.y??Infinity)-p.y)>.23)return false
 return rim.every(([dx,dz])=>{
  const floor=ground({x:p.x+dx,y:p.y,z:p.z+dz},1,1.17)
  return floor&&Math.abs(floor.y-p.y)<.23
 })
}
let furnishings
function furnish(){
 // 固定种子，不消耗对局随机数。只在有实体支撑的平地布置，避开树柱和桥口。
 let seed=1301
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const list=[]
 for(const d of decks){
  if(d.sign<0||d.p.y<sea||d.r<10)continue
  const n=Math.max(1,Math.round(Math.PI*d.r*d.r/areaPerProp)),start=list.length
  for(let i=0;i<n*3&&list.length<start+n;i++){
   const a=tau*random(),r=(d.r-1)*Math.sqrt(.08+.74*random())
   const pos={x:d.p.x+r*Math.sin(a),y:d.p.y,z:d.p.z+r*Math.cos(a),disguise:props[list.length%3]}
   if(!sceneryFits(d.id,pos.x,pos.z,.7)||!clear(pos))continue
   let overlap=false
   for(let j=start;j<list.length;j++)if(near(list[j],pos,2.35)){overlap=true;break}
   if(!overlap)list.push(pos)
  }
 }
 return list
}
// Register once, after the houses and trees. Keys are the exact same
// object references used by paintProps, including the quarter-turn of a box.
export function registerFurnishings(){
 if(obstacles.some(o=>o.prop))return
 furnishings=furnish()
 for(const p of furnishings){
  const {x,y,z,disguise}=p
  if(disguise==='墨匣'){
   const swap=Math.round(x+z)%2!==0
   wall(x,z,swap?.4:.53,swap?.53:.4,y,y+.71,'prop')
  }else{
   const pot=disguise==='茶罐'
   obstacle(x,z,pot?.42:.4,y,y+(pot?1:1.14),'prop')
  }
  obstacles.at(-1).prop=p
 }
}

// 门仅在撤离阶段出现。渲染与碰撞使用完全相同的摆设表，门墙生成时让出前场。
export function furnishingsAt(s,p,r){
 furnishings??=furnish()
 return furnishings.filter(a=>near(a,p,r)&&!s.doors?.some(d=>near(a,d,13)))
}
export function disguiseAt(s,p){
 if(!decks.includes(ground(p,1,.25)?.s)||!clear(p)||furnishingsAt(s,p,1.38).length)return null
 if(s.doors?.length&&rim.some(([dx,dz])=>blockedByGate(s,p,{x:p.x+dx,y:p.y,z:p.z+dz})))return null
 // 每片区域固定一种外形，稍微挪动就能找到同类摆件旁的站位。
 return props[Math.abs(Math.floor(p.x/7)*31+Math.floor(p.z/7))%3]
}
