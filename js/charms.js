import {bridges,regions,nodes,townRooms,ground,pushOut,v} from './terrain.js'
import {sea} from './frontier.js'
import {LIGHT_BONUS,HUNT_BONUS} from './speed.js'

export const BIND_SECONDS=3
export const hastePercent=h=>(h?HUNT_BONUS:LIGHT_BONUS)*100+'%'

export const charms=[
 // The first three IDs are retained for the pre-match drill and legacy simulations.
 {name:'照影符',hunterOwned:true,effect:'reveal',symbol:'眼',color:'#ffc651',hint:'探查附近 35 米'},
 {name:'镇墨符',hunterOwned:false,effect:'freeze',symbol:'猎',color:'#57e6cd',hint:'定住抓捕方 2 秒'},
 {name:'凝霜符',hunterOwned:true,effect:'freeze',symbol:'逃',color:'#bd98ff',hint:'定住逃跑方 2 秒'},
 {name:'轻身符',hunterOwned:false,slot:'light',symbol:'轻',color:'#78ffbc',hint:'抓捕者进入 35 米时加速 '+hastePercent(false)+' · 5 秒'},
 {name:'疾猎符',hunterOwned:true,slot:'hunt',symbol:'疾',color:'#ffad63',hint:'目标进入 35 米时加速 '+hastePercent(true)+' · 5 秒'},
 {name:'护身符',hunterOwned:false,slot:'shield',symbol:'护',color:'#65d8ff',hint:'抵挡一次抓捕并保护 2 秒'},
 {name:'回元符',hunterOwned:true,slot:'renew',symbol:'元',color:'#ffdd77',hint:'下次抓捕免冷却或抵消护身符'},
 {name:'隐墨符',hunterOwned:null,effect:'mist',symbol:'隐',color:'#ccabff',hint:'立即隐藏全队地图标记 15 秒'},
 {name:'封灵符',hunterOwned:null,effect:'bind',symbol:'封',color:'#97faff',hint:'立即定住敌方全员 '+BIND_SECONDS+' 秒'}
]
export const owns=(p,c)=>c.hunterOwned==null||c.hunterOwned===p.h
export const duplicate=(p,c)=>!!c.slot&&!!p[c.slot]
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
export const formal=s=>s.arena&&!s.tutorial&&['常规','撤离','倒数'].includes(s.phase)
export function nearbyLoot(s,p){
 if(!formal(s))return s.loot
 const list=[]
 for(const a of s.loot){
  const d=distance(a,p)
  if(d<=40)list.push(a)
  else if(d<=100)list.push({x:a.x,y:a.y,z:a.z,uid:a.uid})
 }
 return list
}
export function charmStatus(p){
 const held=charms.filter(c=>c.slot&&p[c.slot]).map(c=>c.name)
 const lines=held.length?['全队共享 · '+held.join('、')+'待触发']:[]
 if(p.haste)lines.push((p.h?'疾猎 +':'轻身 +')+hastePercent(p.h)+' · '+Math.ceil(p.haste)+'s')
 return lines.join('　')
}

// One bag per phase. Shuffle inside each tier so that neither side owns
// a particular road. Keep each replacement in the same category as its original.
const sites=[]
function site(kind,id,a,dx=0,dz=0){
 sites.push({kind,site:id,x:a.x+dx,y:a.y,z:a.z+dz})
}
for(const b of bridges){
 if(b.len<28)continue
 for(const t of [.3,.4,.5,.6,.7]){
  const a=b.a.clone().lerp(b.b,t)
  if(a.y<sea-3)site('dive',b.id,a)
  else if(Math.min(b.a.y,b.b.y)>=sea)site('road',b.id,a)
 }
}
for(const [x,z] of townRooms)site('room','town/'+x+'/'+z,nodes.town.p,x,z)
for(const id of ['hall','tower'])site('room',id,nodes[id].p,2,1)
const remote=new Set(['bone','pool','grove','palace','islet','aurora','mirrorSky','moon','ruins','coral','hollow','crater','sword','desert','forget','ice','spine'])
for(const [id,x,y,z,r,,,,kind] of regions){
 const a=nodes[id].p
 if(['ferry','elbow','bend'].includes(id))site('room',id,a,-2,2)
 if(['temple','east'].includes(id))site('room',id,a,5,-r*.49+3)
 if(['market','rain','bell','palace','spirit','mill'].includes(kind))site('room',id,a,-2.6,-r*.5+1.5)
 if(remote.has(id)){
  for(const sign of [-1,1])site('secret',id,a,sign*4,id==='pool'?r-5:7)
 }
 if(y<sea)continue
 if(nodes[id].links.length>=3)for(const n of nodes[id].links){
  const dir=n.p.clone().sub(a).setY(0).normalize()
  site('fork',id,a,dir.x*(r-5),dir.z*(r-5))
 }
 if(id!=='town')for(let i=0;i<6;i++)site('field',id,a,Math.cos(i)*r*.56,Math.sin(i)*r*.56)
}
const groups={}
for(const a of sites)(groups[a.kind]??=[]).push(a)
function eligible(s,a,type){
 if(s.lootBlocks.some(b=>b.site===a.site||distance(a,b)<5))return false
 if(s.loot.some(b=>b.site===a.site||distance(a,b)<(type>=5&&b.type>=5?120:45)))return false
 if(s.ps.some(q=>!q.out&&(distance(q,a)<6||q.birth&&distance(q.birth,a)<12)))return false
 if(s.jobs.some(j=>[j,j.origin,j.to,...(j.route||[])].some(b=>b&&distance(b,a)<10))||s.doors.some(d=>distance(d,a)<20))return false
 const floor=ground(a,1,.25)
 if(!floor||Math.abs(floor.y-a.y)>.23)return false
 const point=v().copy(a)
 pushOut(point)
 return distance(a,point)<.01
}
function place(s,type,kind,rng,town=false){
 const options=groups[kind].filter(a=>!town||a.site.startsWith('town/'))
 while(options.length){
  const i=Math.floor(rng()*options.length),a=options[i]
  options[i]=options.at(-1);options.pop()
  if(!eligible(s,a,type))continue
  s.loot.push({...a,type,uid:++s.uid,ttl:75+rng()*45})
  return true
 }
 return false
}
export function scatterCharms(s,rng){
 s.loot=[];s.refills=[];s.lootBlocks=[];s.noticeTime=0;s.mist=[0,0];s.bind=[0,0]
 for(const p of s.ps){
  p.shield=p.renew=p.hunt=p.light=false
  if(p.shieldTime)p.immune=0
  p.shieldTime=p.haste=0
 }
 const shuffle=arr=>arr.map(x=>[rng(),x]).sort((a,b)=>a[0]-b[0]).map(t=>t[1])
 const speed=shuffle(Array(8).fill(3).concat(Array(8).fill(4)))
 const rare=shuffle([5,5,5,5,6,6,6,6,7,7,7,8])
 for(const [kind,count,advanced] of [['room',7,3],['secret',5,5],['fork',4,2],['road',8,1],['dive',2,0],['field',2,1]]){
  for(let i=0;i<count;i++){
   const type=i<advanced?rare.pop():speed.pop()
   if(kind==='room'&&!i&&place(s,type,kind,rng,true))continue
   if(!place(s,type,kind,rng))s.refills.push({type,kind,left:2})
  }
 }
 // Treat the opening batch as already in rotation. Shuffle separately
 // from placement so neither faction nor a building always expires first.
 shuffle(s.loot).forEach((a,i)=>{a.ttl=12+4*i})
}
export function refillCharms(s,dt,rng){
 s.lootBlocks=s.lootBlocks.filter(b=>(b.left-=dt)>0)
 s.refills=s.refills.filter(r=>{
  if((r.left-=dt)>0)return true
  if(place(s,r.type,r.kind,rng))return false
  r.left=2
  return true
 })
}
export function expireCharms(s,dt,rng){
 // Keep one spare pickup above the 22-item target. Expired items stay
 // playable until a slot opens. Process the oldest deadline first.
 let due
 for(const a of s.loot){
  a.ttl-=dt
  if(a.ttl<=0&&(!due||a.ttl<due.ttl))due=a
 }
 if(due&&s.refills.length<5)retireCharm(s,due,rng,true)
}
export function retireCharm(s,a,rng,expired=false){
 s.loot.splice(s.loot.indexOf(a),1)
 const {x,y,z,site,kind,type}=a
 s.lootBlocks.push({x,y,z,site,left:90})
 s.refills.push({type,kind,left:20+rng()*(expired?4:20)})
}

// Shadow scouts can investigate a map dot, but learn its type only at 40 m.
// Remember rejected dots until they disappear to avoid bouncing at the rim.
export function charmDetour(s,p,goal,scout){
 if(!formal(s)||p.body||p.disguise||p.use||p.exitDoor)return
 let best=Infinity,result
 const dots=nearbyLoot(s,p)
 if(scout){
  scout.ignored??=new Set()
  if(scout.detour&&s.t>=scout.detour.until){
   scout.skip=scout.detour.uid
   scout.detour=null
  }
  for(const id of scout.ignored)if(!dots.some(a=>a.uid===id))scout.ignored.delete(id)
 }
 for(const a of dots){
  const d=distance(p,a)
  if(Math.abs(p.y-a.y)>6||scout?.skip===a.uid)continue
  const c=charms[a.type]
  if(!c&&(!scout||scout.ignored.has(a.uid)))continue
  if(c&&(!owns(p,c)||duplicate(p,c)||c.effect==='mist'&&s.mist?.[+p.h]||c.effect==='bind'&&s.bind?.[+!p.h])){
   scout?.ignored.add(a.uid)
   continue
  }
  const extra=goal?d+distance(a,goal)-distance(p,goal):0
  if(extra>(scout?(c?60:32):(c.slot?16:24)))continue
  const cost=d+(scout?(c?.effect?-12:c?0:20):0)
  if(cost<best){best=cost;result=a}
 }
 if(scout&&scout.detour?.uid!==result?.uid)
  scout.detour=result?{uid:result.uid,until:s.t+6}:null
 return result
}
