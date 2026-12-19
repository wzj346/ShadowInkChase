import {act,create,dist,tick,warp,EXIT_SECONDS,OPEN_SECONDS} from './match.js'
import {bridges,nodes} from './terrain.js'
import {sea} from './frontier.js'
import {drills} from './tutorial-drills.js'

const town=nodes.town.p
const lane=(x,z=19,y=-4)=>({x:town.x+(x+77),y:town.y+(y+4),z:town.z+(z-19)})
const lantern=(...args)=>({...lane(...args),kind:'lantern',radius:2})
const east=lane(-65)
const bridge=bridges.find(a=>a.from.id==='town'&&a.to.id==='maple')
const along=(a,d)=>({x:a.x+d*bridge.ux,z:a.z+d*bridge.uz,y:a.y})
const reached=({p,target})=>dist(p,target)<=target.radius

export const chapters=['初入山河','御墨而行','寻墨归源','危机四伏','同舟共济','攻守易形','天门将启']
export const recaps=[
 '过桥了！天门需要墨灵的力量才能开启。先借一阵风，飞上屋顶看看墨灵躲在哪里。',
 '看到长街上的青光了吗？那里藏着墨灵。御风能带你越过屋脊，另四种天赋也能在训练场体验。',
 '青色光柱标出任务。有些要长按交互，有些要按顺序输入数字。小心，墨卫也听到了动静！',
 '心跳提醒你敌人就在附近。小地图上的红点或红箭头指向抓捕者，别跑进他的红圈。',
 '常规阶段前两次被抓会进入封印，第三次淘汰。队友能救你，自救也能提早脱身。',
 '进入范围自动抓捕，地面半径 4 米，空中 6 米。成功后有 5 秒冷却，障碍物会挡住抓捕。',
 '逃跑者过半撤离就赢，恰好一半看常规阶段哪方领先。撤离阶段被抓会直接淘汰。'
]
function ink(i,from,to){
 const glyph=i===2
 return {
  spawn:lane(from),target:{...lane(to),kind:'ink',radius:2},task:true,glyph,
  title:['长街拾墨','回头寻墨','复现墨纹'][i],keys:glyph?['w','1','2','3']:['w','e'],
  text:['蓝箭头是你。沿青光找到第一只墨灵，靠近后按住 [e]。','第二只在另一头。跟着小墨团，到青光里按住 [e]。','最后一只藏着墨纹。靠近后依次按 [1] [3] [2]。'][i],
  hint:glyph?'进入青圈后再按数字，按错了从头再来。':'距墨灵不到 5 米就可以停下，按住 [e] 等进度条填满。',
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
  {title:'唤起御风',spawn:lane(-77),face:lane(-77,3),keys:['f',' '],
   text:'这次借你御风天赋。按 [f] 起飞，再按住 [ ] 升到屋檐上方。',
   hint:'飞起后松开 [ ] 就能悬停，按 [c] 可以下降。',demo:'点一下 [f]，再按住 [ ] 升高 12 米。',
   check:({p})=>p.fly&&p.y>=town.y+12},
  {title:'穿过屋脊',spawn:lane(-77,19,8),flying:true,target:{...lane(-77,3,8),kind:'air',radius:2.6},keys:['w',' ','c'],
   text:'屋顶上有个青环。保持悬停，按 [w] 从环里飞过去。',
   hint:'低了按 [ ] 上升，高了按 [c] 下降。收风后可按 [f] 再起飞。',demo:'朝青环按住 [w]，别升降。飞到白墙上方后松开。',
   check:c=>c.p.fly&&reached(c)},
  {title:'收风归巷',spawn:lane(-77,19,2),flying:true,face:east,keys:['c','f'],
   text:'回到长街上空了。按住 [c] 降低高度，再按 [f] 收风落地。',
   hint:'按 [f] 就会落下，落地后等一瞬。',demo:'按住 [c] 约半秒，松开，点一下 [f]。',
   check:({p,b})=>!p.fly&&!!b.actor.floor}
 ],
 [
  {title:'辨认方向',spawn:lane(-87),face:east,keys:['n'],
   text:'三只墨灵散在镇里。按 [n] 把左上角的司南切换成小地图。',
   hint:'点击司南也可以切换。蓝色箭头指向你正看的方向。',demo:'点一次 [n]，看看左上角的变化。',check:c=>c.radar},
  ink(0,-87,-75),ink(1,-75,-87),ink(2,-87,-69)
 ],
 [
  {title:'听见心跳',spawn:lane(-79),target:lantern(-66),keys:['w','shift'],bot:'hunter',
   text:'小地图的红点是身后的墨卫。按住 [w] 和 [shift] 跑到灯下！',
   hint:'听到心跳说明敌人就在附近。沿墨迹冲出红圈，被抓也能重来。',demo:'朝灯笼持续按住 [w] 和 [shift]，别回头。',
   check:c=>!c.p.seal&&reached(c)}
 ],
 [
  {title:'破开封印',spawn:lane(-80),face:east,sealed:true,keys:['1','2','3'],
   text:'试试被抓后的自救。每次按下亮起的数字，答对 12 次就能脱身。',
   hint:'每次只按一个数字。数字可能重复，按错不会扣除已答对的次数。',demo:'看金色数字，亮几就点几。松手，等下一枚亮起。',
   check:({p})=>!p.seal},
  {title:'救出同伴',spawn:lane(-86),bot:'ally',keys:['w','e'],
   text:'墨伴还困在封印里。走到他身边，按住 [e] 救他。',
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
  {title:'踏入天门',spawn:lane(-85),target:{...lane(-69),kind:'exit',radius:4},door:true,keys:['w'],
   text:'天门就在前方。走进金圈停留 3 秒开门，再等 2 秒完成撤离。',
   hint:'无需按交互键。开门前离开金圈会损失进度，撤离时被抓将直接淘汰。',
   demo:'按 [w] 走进金圈，松手站定，等两段进度走完。',check:({p})=>p.out==='撤离'}
 ]
]

// Each checkpoint owns a private match. Only indices and completed steps are saved.
export function checkpoint(mode,chapter,index){
 const practice=mode==='drill',step=(practice?drills:story)[chapter][index]
 const users=[{id:'旅人',name:'旅人',h:step.bot==='runner'}]
 if(step.bot)users.push({id:'陪练',name:step.bot==='hunter'?'墨卫':'墨伴',h:step.bot==='hunter'})
 const s=create(users,0),[p,q]=s.ps
 Object.assign(s,{tutorial:true,phase:'常规',clock:320,left:600,green:step.initial||0})
 warp(p,step.spawn);p.g=practice?chapter:1;p.fly=!!step.flying
 let target=step.target
 if(q){
  q.g=q.h?0:2
  warp(q,lane(q.h?-90:-76))
  if(!q.h){target=q;q.kind=step.bot==='ally'?'ally':'danger';q.radius=2}
 }
 if(step.sealed||step.bot==='ally')Object.assign(step.sealed?p:q,{hits:1,seal:60,runes:0,rune:2,rescue:0})
 if(step.task){
  s.jobs.push({...target,uid:++s.uid,id:'town',name:'枕河镇',kind:step.glyph?6:0,title:step.title,progress:0,need:1,
   points:10,seconds:2,code:step.glyph?'132':null,born:0,idle:0})
 }
 if(step.door)Object.assign(s,{phase:'撤离',lead:'逃跑方',green:60,doors:[{...target,id:'town',name:'枕河镇'}],radius:4,kept:[]})
 return {mode,chapter,index,step,s,p,q,target,elapsed:0,memory:{},down:new Set(),pressed:new Set(),blink:false,
  map:!practice&&chapter>=2,radar:!practice&&chapter>=2&&!(chapter===2&&index===0)}
}
export function answer(c,n){
 const {p,s}=c
 if(p.seal){
  const right=p.rune===n
  act(s,p,'rune',n)
  // Match respawn chooses a remote island. Keep this celebration in town.
  if(!p.seal)warp(p,c.step.spawn)
  return right
 }
 const job=s.jobs[0],before=job?.progress
 act(s,p,'glyph',n)
 return job?.progress>before
}
export function advance(c,dt){
 const {s,p,q,step}=c
 c.dt=dt;c.elapsed+=dt
 if(step.task||step.door||step.bot){
  s.left=600;s.clock=320
  if(s.jobs[0])s.jobs[0].idle=0
  if(step.bot==='ally')q.seal=60
  // Keep the chase on the walkable street. Both teams use the real strike test.
  if(step.bot==='hunter'&&dist(step.spawn,p)>.25)c.memory.chased=true
  if(step.bot==='hunter'&&c.memory.chased){
   const dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz)||1
   q.dir={x:dx/d,y:0,z:dz/d};q.x+=q.dir.x*dt*1.7;q.z+=q.dir.z*dt*1.7
  }
  if(step.bot==='runner'){q.dir.x=1;q.dir.z=0;q.x=Math.min(east.x,q.x+dt*1.9)}
  for(let d=dt;d>0;d-=.05)tick(s,Math.min(.05,d))
  if(p.seal)return 'caught'
 }
 const ok=step.check(c)
 c.pressed.clear();c.blink=false
 if(ok)return 'done'
 if(step.target?.kind==='air'&&step.flying&&c.b.actor.floor&&!p.fly)return 'lost'
 // A legitimate long jump or recall can cross the edge of the practice area.
 const travelling=c.mode==='drill'&&(c.b.actor.launch||c.b.flock.seal.remaining>0)
 if(!travelling&&((c.mode==='story'&&p.y<=sea)||p.y<step.spawn.y-9||dist(p,step.spawn)>55))return 'lost'
 return 'playing'
}
export function feedback(c){
 const {s,p,q,step,target}=c
 if(step.feedback&&c.b?.actor)return step.feedback(c)
 if(step.sealed)return [p.runes/12,'封印　'+p.runes+' / 12　·　按 '+p.rune]
 if(step.bot==='ally')return [q.rescue,dist(p,q)<4?'按住 [e] 救援　'+Math.floor(q.rescue*100)+'%':'靠近被封印的墨伴']
 if(step.bot==='hunter')return [1-dist(p,target)/dist(step.spawn,target),'墨卫距你 '+Math.round(dist(p,q))+' 米']
 if(step.bot==='runner')return [1-(dist(p,q)-4)/8,'抓捕范围　'+(p.fly?'空中 6 米':'地面 4 米')]
 if(step.door)return [p.exit/EXIT_SECONDS,p.exit>=OPEN_SECONDS?'接引中　'+(EXIT_SECONDS-p.exit).toFixed(1)+' 秒后撤离':p.exitDoor?'正在开门　'+p.exit.toFixed(1)+' / 3 秒':'进入金圈']
 if(step.task){
  const job=s.jobs[0],near=dist(p,target)<5
  if(s.green>step.initial)return [1,'收集完成']
  const tip=step.glyph?'墨纹　'+job.code.split('').map((d,i)=>i<Math.round(job.progress*3)?'✓':d).join('　'):'按住 [e] 收集'
  return [job.progress,(c.chapter===6?'积分 '+s.green+' / '+s.target:'第 '+c.index+' 只墨灵')+'　·　'+(near?tip:'前往青光')]
 }
 if(step.flying)return [target?1-dist(p,target)/dist(step.spawn,target):1-(p.y+4)/6,'距地面 '+Math.max(0,p.y+4).toFixed(1)+' 米']
 if(c.mode==='story'&&c.chapter===1)return [(p.y+4)/12,'上升 '+Math.max(0,p.y+4).toFixed(1)+' / 12 米']
 return [0,'']
}
