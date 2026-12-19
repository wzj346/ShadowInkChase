import {outer,scale,sea} from './frontier.js'
import {trunks} from './terrain.js'

// Open ice for aiming, deep water without a dock, and the climbable courtyard tree.
const [,iceX,iceY,iceZ]=outer.get('ice')
const ice={x:iceX,y:iceY,z:iceZ+9*scale}, lake={...ice,z:ice.z-16}
const surf={x:137*scale,y:sea,z:13*scale}, seaLane={...surf,z:surf.z+18}
const [treeX,treeZ]=trunks[0]
const yard={x:treeX,y:0,z:treeZ+6.55}, tree={x:treeX,y:0,z:treeZ}
const snow={spawn:ice,face:lake}, water={spawn:surf,face:seaLane}, shadow={spawn:yard,face:tree}
const flightGate={...lake,y:ice.y+1.5,kind:'air',radius:3}
const launchRing={...ice,z:ice.z-13,kind:'practice',radius:3}
const buoy={...seaLane,kind:'practice',radius:2}
const speed=a=>Math.hypot(a.vel.x,a.vel.z)
const distance=(p,t)=>Math.hypot(p.x-t.x,p.y-t.y,p.z-t.z)
const inside=(p,t)=>distance(p,t)<=t.radius
const progress=n=>Math.max(0,Math.min(1,n))

function lift({b:{actor:a}}){
 if(!a.fly)return [0,'按 [f] 起飞']
 const height=Math.max(0,a.p.y-ice.y)
 return [progress(height/2),'上升 '+height.toFixed(1)+' / 2 米']
}
function approach({target,b:{actor:a},step}){
 const left=Math.max(0,distance(a.p,target)-target.radius)
 const total=distance(step.spawn,target)-target.radius
 return [progress(1-left/total),'距光圈 '+Math.ceil(left)+' 米']
}

// Steps are independent. Test the live actor after physics, so a failed cast,
// a cancelled scope or a key pressed during cooldown never counts on its own.
const metal=[
 {
  ...snow,title:'踏金起跳',keys:[' '],
  text:'轻按 [ ] 起跳，看脚下的金片托起你。',
  hint:'站稳后点一下 [ ]。弹射中按 [ ] 也能中断并跳起。',
  demo:'原地按一次 [ ]，看金片亮起后再落地。',
  feedback:({b})=>b.actor.metalJump?[.5,'金片已亮起']:[0,'按 [ ] 起跳'],
  check({b:{actor:a}}){
   return !!a.metalJump&&!a.launch&&!a.floor&&a.p.y>ice.y+.35
  }
 },
 {
  ...snow,title:'空中借力',keys:[' '],
  text:'按 [ ] 起跳，落地前再按一次 [ ]。',
  hint:'第一次跳到最高处时，松开再按 [ ]。',
  demo:'点按 [ ]，等半拍，再点一次 [ ]。',
  feedback:({b})=>b.actor.metalJump?[.5,'已腾空，再按 [ ]']:[0,'按 [ ] 起跳'],
  check({b:{actor:a},memory}){
   // A second impulse raises vertical speed again during the same flight.
   const jumping=!!a.metalJump&&!a.launch&&!a.floor
   const again=jumping&&memory.rise!=null&&a.vel.y>memory.rise+1
   memory.rise=jumping?a.vel.y:null
   return again
  }
 },
 {
  ...snow,title:'定向弹射',keys:['q'],target:launchRing,
  text:'面朝光圈，原地按住 [q] 半秒后松开，蓄力弹射穿过光圈。',
  hint:'轻点只能从 26 米/秒起步。按住至少 0.35 秒再松手，起速可达 32 米/秒。',
  demo:'点「回到起点」，不要移动。按住 [q] 数半秒，松手弹射。',
  feedback({b,down}){
   const shot=b.actor.launch
   if(shot)return [progress(1-shot.left*2),'弹射速度 '+shot.speed+' 米/秒']
   return down.has('q')?[.4,'蓄力半秒后松手']:[0,'对准光圈，按住 [q]']
  },
  check:({b:{actor:a}})=>!!a.launch&&a.launch.speed>=32&&inside(a.p,launchRing)
 }
]

const wind=[
 {
  ...snow,title:'乘风升空',keys:['f',' '],
  text:'按 [f] 乘风，再按住 [ ] 升高两米。',
  hint:'飞起来后松开 [ ] 就能悬停。',
  demo:'轻点 [f]，再按住 [ ] 半秒。',
  feedback:lift,
  check({b:{actor:a}}){
   return !!a.fly&&a.p.y>=ice.y+2
  }
 },
 {
  ...snow,title:'加速穿环',keys:['f','w','shift'],target:flightGate,
  text:'按 [f] 起飞，按住 [w] 和 [shift] 加速穿过光环。',
  hint:'不用升高。对准光环，飞过后松开 [shift]。',
  demo:'先按 [f]，再同时按住 [w] 和 [shift] 向前飞。',
  feedback(c){
   const a=c.b.actor
   if(!a.fly)return [0,'按 [f] 起飞']
   if(inside(a.p,flightGate)&&!a.boosting)return [.8,'按住 [shift] 和 [w] 加速']
   return approach(c)
  },
  check({b:{actor:a}}){
   return !!a.fly&&!!a.boosting&&speed(a)>12&&inside(a.p,flightGate)
  }
 },
 {
  ...snow,title:'收风落地',keys:['f',' ','c'],
  text:'按 [f] 起飞，[ ] 升高两米，[c] 下降，再按 [f] 落地。',
  hint:'先松开 [ ]，按住 [c] 降一段，再收风。',
  demo:'[f] 起飞 → [ ] 升半秒 → [c] 降半秒 → [f] 落地。',
  feedback(c){
   if(c.memory.down)return [.8,c.b.actor.fly?'按 [f] 收风':'等待落地']
   if(c.b.actor.fly&&c.memory.high>=ice.y+2)return [.55,'松开 [ ]，按 [c] 下降']
   const [ratio,label]=lift(c)
   return [ratio*.5,label]
  },
  check({b:{actor:a},memory}){
   if(a.fly){
    memory.high=Math.max(memory.high??ice.y,a.p.y)
    if(memory.high>=ice.y+2&&a.vel.y<0&&memory.high-a.p.y>.4)memory.down=true
    return false
   }
   if(!a.floor)return false
   const landed=!!memory.down
   memory.high=ice.y
   memory.down=false
   return landed
  }
 }
]

const tide=[
 {
  ...water,title:'踏水而行',keys:['w'],target:buoy,
  text:'按住 [w]，踩着水面走进前方光圈。',
  hint:'不需要船。若潜到水下，按住 [ ] 浮上来。',
  demo:'朝光圈按住 [w]，到达后松开。',
  feedback(c){
   if(c.b.actor.boat)return [0,'点「回到起点」重新踏水']
   if(c.b.actor.p.y<sea-.38)return [0,'按住 [ ] 回到水面']
   return approach(c)
  },
  check({b:{actor:a}}){
   return !!a.swim&&!a.boat&&a.p.y>=sea-.38&&inside(a.p,buoy)
  }
 },
 {
  ...water,title:'踏莲连跳',keys:['q'],
  text:'按 [q] 踏莲起跳，在空中再按一次 [q]。',
  hint:'两次按键间隔半秒。也可以一直按住 [q] 自动连跳。',
  demo:'点按 [q] 离开水面，升到一半再点 [q]。',
  feedback({b:{actor:a}}){
   if(!a.waterJumps)return [0,'按 [q] 唤出第一朵莲花']
   return [.5,a.cool>0?'稍等半拍':'再点 [q] 接第二跳']
  },
  check({b:{actor:a}}){
   return a.waterJumps>=2&&!a.floor&&!a.swim
  }
 },
 {
  ...water,title:'空中穿流',keys:['q','w','shift'],
  text:'按 [q] 踏莲，离开水面后按 [w] 和 [shift] 向前穿流。',
  hint:'已经按着 [shift] 时，先松开，起跳后再按。',
  demo:'先按 [q]，脚下出现莲花后，按住 [w] 再点 [shift]。',
  feedback({b:{actor:a}}){
   if(a.flowHeld)return [0,'先松开 [shift]']
   return a.waterJumps?[.5,'按 [w] 和 [shift] 穿流']:[0,'按 [q] 离开水面']
  },
  check({b:{actor:a}}){
   return a.waterJumps>0&&a.jet>0&&!!a.flowing&&!a.swim&&speed(a)>8
  }
 }
]

const shade=[
 {
  ...shadow,title:'潜入影中',keys:['q','w'],
  text:'按住 [q] 化影，再按 [w] 贴地前行。',
  hint:'保持 [q] 按下，影子会沿地面滑行。',
  demo:'先按住 [q]，看身体变成影子，再按住 [w]。',
  feedback:({b})=>b.actor.shading?[.5,'保持化影，按 [w] 前行']:[0,'按住 [q] 化影'],
  check({b:{actor:a},memory,blink}){
   if(!a.shading||a.host||blink)memory.start=null
   if(!a.shading||a.host||!a.floor)return false
   memory.start??={x:a.p.x,z:a.p.z}
   return Math.hypot(a.p.x-memory.start.x,a.p.z-memory.start.z)>=1.2
  }
 },
 {
  ...shadow,title:'沿树攀行',keys:['q','w'],
  text:'按住 [q]，持续按 [w]，贴着前方树干往上爬。',
  hint:'正对粗树干，贴上去后继续按住 [w]。',
  demo:'按住 [q] 和 [w]，从地面一路滑上树干。',
  feedback({b:{actor:a}}){
   if(!a.shading)return [0,'按住 [q] 化影']
   return a.cling?[.8,'已贴上树干，继续按 [w]']:[.35,'朝树干走，别松开 [q]']
  },
  check({b:{actor:a}}){
   return !!a.shading&&!!a.cling&&a.p.y>tree.y+1
  }
 },
 {
  ...shadow,title:'影跃',keys:['q'],
  text:'原地按住 [q]，瞄准前方树干，左键点击影跃。',
  hint:'把鼠标移到树干上，看到紫环再点左键。',
  demo:'按住 [q] 不走动，左键点亮起紫环的树干。',
  feedback:({b})=>b.actor.shading?[.5,'左键点有紫环的目标']:[0,'按住 [q] 化影'],
  check({b:{actor:a},blink,memory}){
   // Releasing the shadow key just after clicking can happen in one frame.
   const leapt=!!blink&&!a.host&&!!(a.shading||memory.shading)
   memory.shading=a.shading
   return leapt
  }
 }
]

const ink=[
 {
  ...snow,title:'向前短闪',keys:['q'],
  text:'朝向冰面，轻点 [q] 向前短闪。',
  hint:'第一闪可走 10 米，连闪距离递减。出现瞄准镜时，右键取消再试。',
  demo:'轻点一次 [q]，看脚下落点瞬间前移。',
  feedback:({b})=>[0,b.actor.aiming?'按太久了，右键取消':'轻点 [q]，立刻松开'],
  check({b,blink,memory}){
   // Only short blinks increment the decaying short-range chain.
   const chain=b.actor.chain||0
   const short=!!blink&&chain>(memory.chain||0)
   memory.chain=chain
   return short
  }
 },
 {
  ...snow,title:'蓄力跨越',keys:['q'],
  text:'长按 [q] 瞄准远处冰面。等准星变红，松手跨越。',
  hint:'滚轮可调距离，最远 200 米。越远蓄力越久，跨越距离每秒恢复 20 米。',
  demo:'原地按住 [q] 开镜，等提示「松开跨越」再松手。',
  feedback({b}){
   if(!b.actor.aiming)return [0,'按住 [q] 等准星出现']
   return b.target?[.65,'等准星变红再松开 [q]']:[.3,'把准星移到冰面上']
  },
  check({b,blink,memory}){
   const crossed=!!blink&&!!memory.aiming&&!b.actor.aiming&&b.actor.foldDebt>0
   memory.aiming=b.actor.aiming
   return crossed
  }
 },
 {
  ...snow,title:'设锚返回',keys:['r','q'],
  text:'轻点 [r] 设锚，再轻点 [q] 短闪，30 秒内轻点 [r] 回到锚点。',
  hint:'距锚点 300 米内可返回。长按 [r] 会清除锚点，请轻点。',
  demo:'轻点 [r]，看到锚点计时后点 [q] 离开，再轻点 [r] 返回。',
  feedback({b,memory}){
   const left=b.flock.seal.remaining
   return left>0?[left/30,'锚点剩 '+Math.ceil(left)+' 秒，'+(memory.away?'轻点 [r] 返回':'轻点 [q] 短闪')]:[0,'轻点 [r] 设锚']
  },
  check({b,p,blink,memory}){
   const short=!!blink&&b.actor.chain>(memory.chain||0)
   memory.chain=b.actor.chain||0
   if(b.flock.seal.remaining>0){
    // A quick R followed by Q may land in one frame.
    memory.anchor??=short?memory.last:{x:p.x,y:p.y,z:p.z}
    if(short&&memory.anchor&&distance(p,memory.anchor)>1)memory.away=true
    return false
   }
   // R fires on release. Requiring the keydown in this frame rejects
   // deliberate taps that span multiple frames.
   const returned=!!memory.away&&!!blink&&!short&&distance(p,memory.anchor)<1
   memory.last={x:p.x,y:p.y,z:p.z}
   memory.anchor=null;memory.away=false
   return returned
  }
 }
]

export const drills=[metal,wind,tide,shade,ink]
