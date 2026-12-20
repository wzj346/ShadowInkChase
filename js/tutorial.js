import {act,create,dist,tick,warp,EXIT_SECONDS,OPEN_SECONDS} from './match.js'
import {bridges,nodes} from './terrain.js'
import {sea} from './frontier.js'
import {drills} from './tutorial-drills.js'
import {JOB_REACH} from './balance-intel.js'

const town=nodes.town.p
const lane=(x,z=19,y=-4)=>({x:town.x+(x+77),y:town.y+(y+4),z:town.z+(z-19)})
const lantern=(...args)=>({...lane(...args),kind:'lantern',radius:2})
const east=lane(-65)
const bridge=bridges.find(a=>a.from.id==='town'&&a.to.id==='maple')
const along=(a,d)=>({x:a.x+d*bridge.ux,z:a.z+d*bridge.uz,y:a.y})
const reached=({p,target})=>dist(p,target)<=target.radius

import {setupTalents} from './talents.js'
import {exitGate,gatePoint} from './exit-gate.js'
import {beginSeal,runeOpen,rescueFraction} from './rescue.js'
import {sees} from './vision.js'

const door=exitGate({id:'town',name:'枕河镇'})
export const chapters=['初入山河','御风突围','寻墨归源','危机四伏','同舟共济','攻守易形','天门将启']
export const recaps=[
 '过桥了！接下来用御风越过障碍，再试试拦住墨卫。',
 'Q 管位移，R 看阵营。同样选御风，逃方能打断追击，抓方能听辨脚步。',
 '正式局点地图编号追踪任务。逃方共享每人周围 '+JOB_REACH+' 米的任务，金弧提示探索方向。',
 '红点消失后，空心环只代表上次看见的位置。听见心跳时先找掩护。',
 '多人局首封自救最快 18 秒，一位队友贴身施救只需 10 秒。封印倒计时归零也会解封。',
 '抓方能看全图任务点。抓完有 5 秒冷却，趁机去下一个点拦人。',
 '常规阶段任一方达标或时间到，就去门前选一枚印。过半逃出就赢，恰好一半看常规领先方。'
]
function ink(i,from,to){
 const glyph=i===1
 return {
  spawn:lane(from),target:{...lane(to),kind:'ink',radius:4.8},task:true,glyph,
  title:glyph?'复现墨纹':'长街拾墨',keys:glyph?['w','1','2','3']:['w','e'],
  text:glyph?'下一个任务藏着墨纹。靠近青圈后依次按 [1] [3] [2]。':'按 [w] 走进青圈，松开移动，按住 [e] 完成任务。',
  hint:glyph?'进入青圈后再按数字，按错了从头再来。':'距墨灵不到 5 米就能停下，按住 [e] 等进度条填满。',
  demo:glyph?'按 [w] 靠近，松开后依次点 [1] → [3] → [2]。':'按 [w] 走进青圈，松开后按住 [e] 两秒。',
  check:({s})=>s.green>i*10,initial:i*10
 }
}
export const story=[
 [
  {title:'跟上小墨团',spawn:lane(-87),target:lantern(-80),keys:['w'],
   text:'我是小墨团，带你逛逛枕河镇。按住 [w]，跟我走到灯笼下。',
   hint:'脚下的墨点通向灯笼。走偏了可点「回到起点」。',demo:'按住 [w] 向前走，进入金圈就松开。',check:reached},
  {title:'转身看长街',spawn:lane(-80),face:east,keys:['a','d'],
   text:'按住 [a] 向左转，或按住 [d] 向右转。走动时也能用鼠标看四周。',
   hint:'选一边转一小段，看看两旁的白墙。',demo:'原地按住 [a] 或 [d] 半秒，等镜头转过去。',
   check:({b,memory})=>Math.abs(b.view.yaw-memory.yaw)>.42},
  {title:'轻跃试身',spawn:lane(-80),face:east,keys:[' '],
   text:'轻点 [ ] 跳起来。脚下腾空后，看看远处的桥。',
   hint:'站稳再起跳，轻点就好。',demo:'轻点一次 [ ]，立刻松手，等自然落下。',
   check:({p,b})=>!b.actor.fly&&!b.actor.floor&&p.y>-3.45},
  {title:'飞奔过桥',spawn:bridge.a.clone().lerp(bridge.b,.14),target:{...along(bridge.b,1.5),kind:'lantern',radius:2},keys:['w','shift'],
   text:'站稳了。按住 [w] 和 [shift]，加速跑到对岸。',
   hint:'瞄准桥中央，保持直行。落水会回到桥头。',demo:'先按住 [w]，再一起按住 [shift]，跑到金圈。',
   check:c=>{if(c.down.has('shift')&&c.p.fast)c.memory.ran=true;return !!c.memory.ran&&reached(c)}}
 ],
 [
  {...drills[1][0],title:'御风 · 越障',text:'你是御风逃跑者。对准前方金圈，轻点 [q]，越过冰面落进圈里。'},
  {...drills[1][1],title:'御风 · 破阵',text:'墨卫就在前面。瞄准他，停下按 [r]。风刃命中会让他眩晕。'}
 ],
 [
  {title:'共享视野',spawn:lane(-100),face:east,keys:['n'],bot:'ally',
   text:'按 [n] 切到小地图。蓝箭头是你，队友看见的墨卫也会出现在图上。',
   hint:'你的视野是 40 米。看右边队友的浅蓝区域，实心红点是他发现的墨卫。',
   demo:'点一次 [n]，看小地图上的红点。',
   setup(c){
    warp(c.q,lane(-72))
    const h={...c.q,id:'墨卫',name:'墨卫',g:0,h:true}
    warp(h,lane(-55));c.s.ps.push(h)
    c.target=null
   },
   check(c){
    if(!c.radar){c.memory.view=0;return false}
    c.memory.view=(c.memory.view||0)+c.dt
    return c.memory.view>=1.5
   }},
  ink(0,-87,-75),ink(1,-75,-87)
 ],
 [
  {title:'听见心跳',spawn:lane(-79),target:lantern(-66),keys:['w','shift'],bot:'hunter',chase:true,
   text:'小地图的红点是身后的墨卫。按住 [w] 和 [shift] 跑到灯下！',
   hint:'听到心跳说明敌人就在附近。沿墨迹冲出红圈，被抓也能重来。',demo:'朝灯笼持续按住 [w] 和 [shift]，别回头。',
   check:c=>!c.p.seal&&reached(c)}
 ],
 [
  {title:'破开封印',spawn:lane(-80),face:east,sealed:true,bot:'ally',keys:['1','2','3'],
   text:'看数字，每拍按一次 [1] [2] [3] 中亮起的键。答对 12 拍就能脱身。',
   hint:'每拍 1.5 秒。错按会延后 2 秒，最多加 6 秒。等下一拍再按。',
   demo:'按亮起的数字，等墨环走完。队友也能帮你，倒计时归零会自动解封。',
   setup(c){warp(c.q,lane(-51));c.target=null},
   check:({p})=>!p.seal},
  {title:'救出同伴',spawn:lane(-86),bot:'ally',rescuing:true,keys:['w','e'],
   text:'走到墨伴身边，按住 [e] 救他。一个人扶满只需 10 秒，队友同时自救还能更快。',
   hint:'距离小于 4 米时停下，持续按住 [e]。中途松手会损失部分进度。',demo:'按 [w] 靠近，松开后按住 [e] 约 10 秒。',
   check:({p})=>p.saves>0}
 ],
 [
  {title:'换你来追',spawn:lane(-87),bot:'runner',keys:['w','shift'],
   text:'换你当抓捕者！按住 [w] 和 [shift] 追上墨伴，进入红圈自动抓捕。',
   hint:'不用点击。地面范围 4 米，空中范围 6 米。隔墙无法抓捕。',demo:'面朝墨伴按住 [w] 和 [shift]，直到红圈碰到他。',
   check:({p})=>p.hunts>0}
 ],
 [
  {...ink(0,-86,-75),title:'补齐最后十分',initial:50,
   text:'回到逃跑方。还差 10 分，走到青光里按住 [e]，让本方率先达标。',
   check:({s})=>s.phase==='撤离'},
  {title:'选择一枚手印',spawn:gatePoint(door,-8,14),target:{...door.pads[0],kind:'exit',radius:1.5},door:true,keys:['w'],
   text:'按 [w] 到墙前任一手印。松手站满 3 秒开门，再躲过 2 秒接引。',
   hint:'屏风会挡住抓捕。提前离印或换边只保留七成进度，接引时可以跑开。',
   demo:'沿光点直走，看到「正在开门」就松开 [w]。等到接引结束。',check:({p})=>p.out==='撤离'}
 ]
]

// Each checkpoint owns a private match. Only progress and a bookmark persist.
export function checkpoint(mode,chapter,index){
 const practice=mode==='drill',step=(practice?drills:story)[chapter][index]
 const users=[{id:'旅人',name:'旅人',h:step.h??(step.bot==='runner')}]
 if(step.bot)users.push({id:'陪练',name:step.bot==='hunter'?'墨卫':'墨伴',h:step.bot==='hunter'})
 const s=create(users,0),[p,q]=s.ps
 Object.assign(s,{tutorial:true,arena:true,phase:'常规',clock:320,left:600,green:step.initial||0})
 warp(p,step.spawn);p.g=practice?chapter:1
 let target=step.target
 if(q){
  q.g=q.h?0:2
  warp(q,lane(q.h?-90:-76))
  if(!q.h){target=q;q.kind=step.bot==='ally'?'ally':'danger';q.radius=2}
 }
 if(step.sealed||step.rescuing){
  const who=step.sealed?p:q
  who.hits=1
  beginSeal(s,who,()=>2)
 }
 if(step.task){
  s.jobs.push({...target,uid:++s.uid,id:'town',name:'枕河镇',kind:step.glyph?6:0,title:step.title,progress:0,need:1,
   points:10,seconds:2,code:step.glyph?'132':null,born:0,idle:0})
 }
 if(step.door)Object.assign(s,{phase:'撤离',lead:'逃跑方',green:60,doors:[{...door}],kept:[]})
 setupTalents(s)
 const c={mode,chapter,index,step,s,p,q,target,elapsed:0,memory:{},down:new Set(),pressed:new Set(),
  map:practice||chapter>=1,radar:practice||chapter>=1&&!(chapter===2&&index===0)}
 step.setup?.(c)
 const face=step.face||c.target
 if(face){
  const n=Math.hypot(face.x-p.x,face.z-p.z)||1
  p.dir={x:(face.x-p.x)/n,y:0,z:(face.z-p.z)/n}
 }
 return c
}
export function answer(c,n){
 const {p,s}=c
 if(p.seal){
  if(!runeOpen(p)||c.displayed!=null&&c.displayed!==p.runeId)return
  act(s,p,'rune',{id:p.runeId,key:n})
  return p.runeAnswer===p.rune
 }
 const job=s.jobs[0],before=job?.progress
 act(s,p,'glyph',n)
 return job?.progress>before
}
export function advance(c,dt){
 const {s,p,q,step}=c
 c.dt=dt;c.elapsed+=dt
 s.left=600;s.clock=320
 if(s.jobs[0])s.jobs[0].idle=0
 if(step.chase&&dist(step.spawn,p)>.25)c.memory.chased=true
 if(step.chase&&c.memory.chased){
  const dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz)||1
  q.dir={x:dx/d,y:0,z:dz/d};q.x+=q.dir.x*dt*1.7;q.z+=q.dir.z*dt*1.7
 }
 if(c.mode==='story'&&step.bot==='runner'){q.dir.x=1;q.dir.z=0;q.x=Math.min(east.x,q.x+dt*1.9)}
 for(let d=dt;d>1e-8;d-=.025){
  const slice=Math.min(.025,d)
  step.beforeTick?.(c,slice)
  const natural=(step.sealed?p:step.rescuing?q:null)?.seal
  tick(s,slice)
  if(step.sealed&&!p.seal||step.rescuing&&!q.seal){
   if(natural<=slice+1e-8&&!p.saves)return 'expired'
   if(step.sealed)warp(p,step.spawn)
   break
  }
 }
 if(p.seal&&!step.sealed)return 'caught'
 const ok=step.check(c)
 c.pressed.clear()
 if(ok)return 'done'
 if(c.mode==='story'&&p.y<=sea||p.y<step.spawn.y-9||dist(p,step.spawn)>(step.maxDistance??55))return 'lost'
 return 'playing'
}
export function feedback(c){
 const {s,p,q,step,target}=c
 if(step.feedback)return step.feedback(c)
 if(step.sealed){
  const n=Math.ceil(p.seal-1e-8),wait=p.runeDelay||p.runeLeft
  const prompt=p.runeDelay?'暂停答题':p.runeAnswer?p.runeAnswer===p.rune?'已答对':'本拍答错':'按 '+p.rune
  return [rescueFraction(p),prompt+' · '+wait.toFixed(1)+' 秒 · '+n+' 秒后自动解封']
 }
 if(step.rescuing)return [rescueFraction(q),dist(p,q)<4?'按住 [e] 救援　'+Math.floor(rescueFraction(q)*100)+'%':'靠近被封印的墨伴']
 if(step.chase)return [1-dist(p,target)/dist(step.spawn,target),sees(s,p,q)?'墨卫距你 '+Math.round(dist(p,q))+' 米':'已离开墨卫视野']
 if(step.bot==='runner')return [1-(dist(p,q)-4)/8,'抓捕范围　地面 4 米']
 if(step.door)return [p.exit/EXIT_SECONDS,p.exit>=OPEN_SECONDS?'接引中　'+(EXIT_SECONDS-p.exit).toFixed(1)+' 秒后撤离':p.exitDoor?'正在开门　'+p.exit.toFixed(1)+' / 3 秒':'到门墙正面的金色印台']
 if(step.task){
  const job=s.jobs[0],near=dist(p,target)<5
  if(s.green>step.initial)return [1,'收集完成']
  const tip=step.glyph?'墨纹　'+job.code.split('').map((d,i)=>i<Math.round(job.progress*3)?'✓':d).join('　'):'按住 [e] 收集'
  return [job.progress,(c.chapter===6?'积分 '+s.green+' / '+s.target:'已得 '+s.green+' 分')+'　·　'+(near?tip:'前往青光')]
 }
 return [0,'']
}
