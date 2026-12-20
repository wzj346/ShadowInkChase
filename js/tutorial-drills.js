import {outer,scale} from './frontier.js'
import {dist,gates,warp} from './match.js'
import {beginSeal} from './rescue.js'

// A flat lane on the ice. The checkpoint supplies an ordinary competitive
// match and runs act/tick. Only the practice partner follows a scripted path.
const [,x,y,z]=outer.get('ice')
const at=(forward=0,right=0)=>({x:x+right,y,z:z+9*scale-forward})
const ring=(n,radius=2.4)=>({...at(n),kind:'practice',radius})
const lane={spawn:at(),face:at(20)}
const hunter={...lane,h:true,bot:'runner'}
const progress=n=>Math.max(0,Math.min(1,n))
const clock=n=>Math.max(.1,n).toFixed(1)+' 秒'
const signal=(s,kind)=>s.effects.some(e=>e.kind===kind)
function partner(c,forward,right=0){
 warp(c.q,at(forward,right))
 c.q.dir={x:0,y:0,z:1}
 c.q.birth=at(forward,right)
 c.target=c.q
}
function ready(c,msg){
 const {p}=c
 if(p.cast)return [1-p.cast.left/p.cast.duration,p.cast.kind+' · 保持静止 '+clock(p.cast.left)]
 if(p.hintTime>0&&p.skillHint)return [0,p.skillHint+'。可点「回到起点」重试']
 if(p.skillCd>0)return [0,'冷却 '+clock(p.skillCd)+' · 点「回到起点」立刻重试']
 return [0,msg]
}

// Check the end of a real movement, not the keypress or an ordinary walk
// into the ring after missing it. Short flash moves immediately on keydown.
function dash(g,title,range,description){
 const target=ring(range)
 return {
  ...lane,title,keys:['q'],target,
  text:'对准前方金圈，轻点 [q] '+title+'，落在圈内。',
  hint:description+'。起点已对准金圈，停下脚步再试。',
  demo:'点「回到起点」，不动鼠标，原地轻点一次 [q]。',
  feedback({p}){
   if(p.burst)return [1-p.burst.left/p.burst.duration,title+'中 · 距落点 '+Math.ceil(dist(p,target))+' 米']
   if(p.moveCd)return [0,'偏离金圈 · 点「回到起点」重试']
   return [0,'[q] '+title+' · '+description]
  },
  check({p,s,memory}){
   if(p.burst)memory.moving=true
   const landed=p.moveCd>0&&!memory.cooling
   memory.cooling=p.moveCd>0
   if(!landed)return false
   const used=g===4?signal(s,'短闪'):memory.moving
   memory.moving=false
   return !!used&&dist(p,target)<=target.radius
  }
 }
}

const metal=[
 dash(0,'短冲',10.4,'0.4 秒冲出约 10 米'),
 {
  ...lane,title:'逃 · 藏器',keys:['r'],
  text:'在空地按 [r] 变成摆件。看清自己的新模样，再按 [r] 现形。',
  hint:'避开门阵和任务圈。变身后移动或交互都会现形，最多藏 9 秒。',
  demo:'原地按 [r]，等出现「藏身」后再按 [r]，中途不要走动。',
  feedback(c){
   if(c.p.disguise)return [.75,'藏身'+c.p.disguise+' · 还剩 '+clock(c.p.skillTime)+' · [r] 现形']
   return ready(c,'[r] 藏器 · 站定 0.7 秒')
  },
  check({p,memory,pressed}){
   const hidden=memory.hidden
   memory.hidden=!!p.disguise
   return !!hidden&&!p.disguise&&p.skillCd>0&&pressed.has('r')
  }
 },
 {
  ...hunter,title:'抓 · 铃索',keys:['r'],
  text:'朝金圈按 [r] 横放铃索。站在原地，等墨伴跑过右端触发报警。',
  hint:'布设 1.2 秒后，还要等 1 秒才生效。正式局不能紧贴出生点或门口布索。',
  demo:'回到起点，原地按 [r]。等铃索亮红，看小地图上的「铃」。',
  setup(c){
   // This is a prepared ambush site, not a spawn. Start the runner on
   // a line crossing the right bell just outside the 4 m capture radius.
   partner(c,18,2.95)
   c.p.birth=at(-18);c.target=ring(3,1)
   c.map=c.radar=true
  },
  beforeTick({s,q},dt){
   if(s.traps.some(t=>!t.arm)&&!q.seal&&!q.frozen){
    q.fast=true;q.z=Math.min(at(2).z,q.z+dt*8)
   }
  },
  feedback(c){
   const t=c.s.traps[0]
   if(c.q.seal||c.q.z>=at(2).z)return [0,'墨伴已过去 · 点「回到起点」，对准金圈布索']
   if(t?.arm)return [.55,'铃索布好 · '+clock(t.arm)+' 后生效']
   if(t)return [.8,'铃索生效 · 等墨伴触线']
   return ready(c,'[r] 布索 · 两个铃头之间长 6 米')
  },
  check:({s})=>signal(s,'铃响')
 }
]

const wind=[
 dash(1,'越障',24,'腾空 1.2 秒，最高 6 米'),
 {
  ...lane,bot:'hunter',title:'逃 · 破阵',keys:['r'],
  text:'瞄准前方墨卫，站稳按 [r] 打出风刃，令他眩晕。',
  hint:'风刃沿正前方飞出，最远 14 米。命中后有 0.8 秒可以拉开距离。',
  demo:'点击「回到起点」，对准红圈里的墨卫，按 [r] 后别走动。',
  setup(c){partner(c,10);c.q.kind='danger';c.q.radius=1.5},
  feedback:c=>ready(c,'[r] 破阵 · 墨卫距你 '+Math.round(dist(c.p,c.q))+' 米'),
  check:({s,q})=>q.frozen>0&&signal(s,'破阵')
 },
 {
  ...hunter,title:'抓 · 听岚',keys:['r'],
  text:'墨伴在视野外奔跑。面朝冰湖按 [r] 听风，看小地图标出的声源。',
  hint:'听岚只查前方 60 米扇区内最近 3 秒的动静。标记停在声音传来的位置。',
  demo:'回到起点，原地按 [r]，等 0.6 秒，小地图会出现「听」。',
  setup(c){
   partner(c,46)
   c.target=null;c.map=c.radar=true
  },
  beforeTick({q,s}){
   // The ordinary match step emits footfalls for a moving, sprinting actor.
   q.fast=true;q.x=x+6*Math.sin(s.t*1.75)
  },
  feedback:c=>ready(c,'[r] 听岚 · 朝向冰湖，静听 0.6 秒'),
  check:({s})=>signal(s,'听岚')
 }
]

const tide=[
 dash(2,'穿流',10.56,'贴地疾冲约 11 米'),
 {
  ...lane,bot:'ally',title:'逃 · 牵莲',keys:['r'],
  text:'不用跑近。按 [r] 连上被封印的墨伴，站定 1.5 秒，替他补上 4 键。',
  hint:'牵莲能协救 18 米内可见的队友，至少留最后一键。附近没人被封时会铺出水路。',
  demo:'原地按 [r]，看莲花在墨伴脚下展开。持续到进度条填满。',
  setup(c){
   partner(c,14)
   c.q.hits=1;beginSeal(c.s,c.q,()=>2)
  },
  beforeTick({q}){q.seal=60},
  feedback:c=>ready(c,'[r] 牵莲 · 距墨伴 '+Math.round(dist(c.p,c.q))+' 米'),
  check:({q})=>q.lotusHelp>=4/12
 },
 {
  ...hunter,title:'抓 · 回潮',keys:['r'],
  text:'正对墨伴按 [r]，把他从远处拉近 4 米。',
  hint:'射程 16 米。被拉的人会停在距你至少 6 米的地方，仍要追上才能抓。',
  demo:'回到起点，镜头对准墨伴。原地按 [r]，等他被拉近。',
  setup(c){partner(c,13)},
  feedback(c){
   if(c.q.pull)return [.8,'回潮命中 · 正在拉近墨伴']
   return ready(c,'[r] 回潮 · 墨伴距你 '+Math.round(dist(c.p,c.q))+' 米')
  },
  check:({q})=>q.resist>0&&!q.pull&&dist(q,at(13))>3.5
 }
]

const shade=[
 dash(3,'疾影',21,'沿地面疾行 21 米'),
 {
  ...lane,title:'逃 · 纸替',keys:['r','w'],target:ring(7,3),
  text:'按 [r] 留下本体，用 [w] 操控纸替跑入金圈。松手，再按 [r] 回到本体。',
  hint:'纸替只能探路。本体仍能被抓，分身离开 50 米或超过 8 秒就会消失。',
  demo:'原地按 [r]，按住 [w] 向前跑。看到「探路完成」时松开，再按 [r]。',
  feedback(c){
   if(c.p.body)return c.memory.explored?[.8,'探路完成 · [r] 返回本体 · 剩 '+clock(c.p.skillTime)]:
    [.35,'纸替探路 · [w] 跑入金圈 · 还剩 '+clock(c.p.skillTime)]
   return ready(c,'[r] 纸替 · 先把本体留在起点')
  },
  check({p,memory,target,pressed}){
   if(p.body&&dist(p,target)<=target.radius&&dist(p,p.body)>=3)memory.explored=p.body
   const origin=memory.explored
   if(!p.body)memory.explored=null
   return !!origin&&!p.body&&pressed.has('r')&&p.skillCd>0&&dist(p,origin)<.5
  }
 },
 {
  ...hunter,title:'抓 · 藏锋',keys:['r'],
  text:'按 [r] 放出假墨迹，观察脚下。等墨迹向前延伸，再按 [r] 现身。',
  hint:'藏锋最多 6 秒，靠近到 8 米才触发心跳。对手仍能看见你，现身后还有 0.6 秒不能抓。',
  demo:'点按 [r]，等待「假墨迹已延伸」，再点一次 [r]。',
  setup(c){partner(c,16);c.target=null},
  feedback(c){
   if(c.p.veil)return c.memory.trace?[.8,'假墨迹已延伸 · [r] 现身 · 还剩 '+clock(c.p.veil)]:[.6,'稍等片刻，观察前方的假墨迹']
   return ready(c,'[r] 藏锋 · 站稳 0.6 秒')
  },
  check({p,memory,pressed}){
   if(p.veil&&p.fake&&dist(p,p.fake)>=3)memory.trace=true
   const trace=memory.trace
   if(!p.veil)memory.trace=false
   return !!trace&&!p.veil&&pressed.has('r')&&p.lock>0
  }
 }
]

const space=[
 dash(4,'短闪',8,'沿视线向前闪现 8 米'),
 {
  ...lane,title:'逃 · 折径',keys:['r','e'],target:ring(28),
  text:'朝远处金圈按 [r] 打开折径，留在入口按 [e] 确认通过。',
  hint:'入口和出口都要有落脚点。折径只开 8 秒，敌我共用两个名额，携宝者占两个。',
  demo:'回到起点，按 [r]，等青色圆环出现，再按 [e]。',
  feedback(c){
   const path=c.s.paths[0]
   if(path)return [.6,'折径剩 '+clock(path.life)+' · 回入口按 [e] 通行']
   return ready(c,'[r] 折径 · 在前方开一条单向小径')
  },
  check:({p,s,target})=>s.paths.some(t=>t.used.includes(p.id)&&dist(t.to,target)<=target.radius&&dist(p,t.to)<1)
 },
 {
  ...hunter,title:'抓 · 移阵',keys:['r'],relay:0,maxDistance:Infinity,
  text:'按 [r] 打开驿点列表，选茶山或任一可用驿点，站定读条后完成换防。',
  hint:'训练免去开局 25 秒等待。双方都能看到落点预告，落地后 1 秒禁抓，撤离最后 60 秒停用。',
  demo:'点按 [r]，点击「茶山」，不要移动，等 2.2 秒。',
  setup(c){
   partner(c,23);c.target=null;c.p.skillCd=0;c.map=c.radar=true
  },
  feedback:c=>ready(c,'[r] 选择驿点 · 起步后保持静止 2.2 秒'),
  check:({p})=>p.skillCd>0&&p.gateCd>0&&p.lock>0&&gates.some(a=>dist(a,p)<.5)
 }
]

export const drills=[metal,wind,tide,shade,space]
