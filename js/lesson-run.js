// A short match on the actual town street. The host resolves inputs, skills,
// sight, captures, jobs, seals, wall collisions and the final majority vote.
import {create,act,tick,warp,dist,guided,OPEN_SECONDS,EXIT_SECONDS,interactionTarget} from './match.js'
import {rescueFraction,runeOpen} from './rescue.js'
import {setupTalents} from './talents.js'
import {exitGate,gatePoint,gateWaypoint,resolveGateMove,blockedByGate,PAD_RADIUS} from './exit-gate.js'
import {teamSees,updateVision} from './vision.js'
import {nodes} from './terrain.js'

const town=nodes.town.p
const door=()=>exitGate({id:'town',name:'枕河镇'})
const frame=door()
const at=(w,u=0)=>gatePoint(frame,u,w)
const job=(uid,point,title,need=1)=>({...point,uid,title,need,seconds:3,kind:0,points:10,progress:0,idle:0,born:0,people:[]})
const aim=(q,kind,radius)=>({x:q.x,y:q.y,z:q.z,kind,radius})
const pct=x=>Math.floor(x*100+1e-7)+'%'
const allyStart=at(25,-10),pairSite=at(17,-3)
function stage(c,name,point){
 act(c.s,c.p,'use',false)
 c.stage=name
 c.target=point
 c.aim=true
}

// The two lessons use a clear, level lane. Only the sparring partners'
// destinations are scripted, never the traveller's movement or progress.
export function walkTo(s,p,to,dt,speed=6){
 if(p.out||p.seal||p.frozen||p.cast||p.burst||p.pull)return
 const next=s.doors.length?gateWaypoint(s.doors[0],p,to):to
 const n=dist(p,next)
 p.fast=n>.01&&speed>6
 if(n<.01)return
 p.dir={x:(next.x-p.x)/n,y:0,z:(next.z-p.z)/n}
 const d=Math.min(speed*dt,n)
 const a={x:p.x+d*p.dir.x,y:p.y,z:p.z+d*p.dir.z}
 Object.assign(p,resolveGateMove(s,p,a))
}
export function createRunLesson(){
 const s=create([{id:'旅人',name:'旅人'},{id:'ally',name:'青砚'},{id:'scout',name:'舟客'},{id:'guard',name:'墨卫',h:true}],0)
 Object.assign(s,{tutorial:true,scrimmage:true,arena:true,phase:'常规',target:20,left:150,uid:2,clock:320})
 const [p,q,scout,h]=s.ps
 const near=job(1,at(68),'西市'),safe=job(2,at(43),'长街')
 s.jobs=[near,safe]
 const step={spawn:at(56),face:near}
 warp(p,step.spawn);warp(q,allyStart);warp(scout,at(35,10));warp(h,near)
 p.g=2;q.g=1;scout.g=3;h.g=0
 setupTalents(s);updateVision(s)
 act(s,p,'track',near.uid)
 return {s,p,q,scout,h,step,stage:'job',target:aim(near,'ink',4.8),near,safe,
  chosen:1,helped:false,started:false,outcome:'playing'}
}

function gateTarget(c){
 const d=c.s.doors[0],pad=d.pads[2-c.chosen]
 const point=gateWaypoint(d,c.p,pad)
 // Do not guide the player through the screen after a late switch.
 if(c.turn&&dist(c.target,point)<.1)return
 c.turn=point!==pad
 c.target=aim(point,'exit',c.turn?1:PAD_RADIUS)
 c.aim=true
}
export function selectRoute(c,n){
 if(n!==1&&n!==2)return
 if(c.stage==='job'){
  const dest=n===1?c.near:c.safe
  act(c.s,c.p,'track',dest.uid)
  c.target=aim(dest,'ink',4.8)
 }else if(c.stage==='gate'&&!guided(c.p)){
  c.chosen=n
  gateTarget(c)
 }else return
 c.chosen=n
 c.aim=true
}
export function recoverRun(c){
 if(c.stage!=='job'||!c.p.seal||c.p.hits!==1||c.s.phase!=='常规')return false
 c.failure='';c.outcome='playing'
 stage(c,'self',aim(c.p,'ally',1))
 c.aim=false
 return true
}
function joinAlly(c){
 const {s,q}=c
 c.helped=!!(c.p.saves||c.lotus)
 // The host has just respawned the teammate. Keep the reunion local.
 warp(q,allyStart)
 const pair=job(++s.uid,pairSite,'同心印',2)
 s.jobs=[pair]
 act(s,c.p,'track',pair.uid)
 stage(c,'pair',aim(pair,'ink',4.8))
}
function evacuate(c){
 const {s}=c
 // Narrow the normal map draw to one real, two-seal gate on this island.
 s.loot=[];s.refills=[];s.doors=[door()]
 stage(c,'gate',null)
 selectRoute(c,1)
 updateVision(s)
}
function actors(c,dt){
 const {s,p,q,h,scout,stage:name}=c
 if(name==='chase'){
  const bend=at(56,-10)
  if(dist(h,bend)<.05)c.rounded=true
  walkTo(s,h,c.rounded?q:bend,dt,16)
 }else if(name==='help'||name==='pair'){
  walkTo(s,h,at(3,8),dt)
  walkTo(s,scout,at(18,10),dt)
  if(name==='help'){
   // The ally starts answering only once the traveller gives help.
   if(q.lotusHelp)c.lotus=Math.round(q.lotusHelp*12)
   if(c.lotus||p.use&&interactionTarget(s,p)===q)c.assisting=true
   if(c.assisting&&runeOpen(q)&&q.runeSpan-q.runeLeft+dt>=.5)act(s,q,'rune',{id:q.runeId,key:q.rune})
  }else{
   walkTo(s,q,pairSite,dt)
   if(!q.use&&dist(q,pairSite)<4)act(s,q,'use',true)
  }
 }else if(name==='gate'){
  const [safe,guarded]=s.doors[0].pads
  walkTo(s,q,safe,dt)
  walkTo(s,h,guarded,dt)
  if(s.t>5)walkTo(s,scout,guarded,dt)
 }
}
function fail(c,text){c.failure=text;return 'lost'}
function advance(c,dt){
 const {p,q,s,stage:name}=c
 actors(c,dt)
 tick(s,dt)
 if(name==='self'){
  if(s.phase!=='常规')return fail(c,'时间到了。下次先选长街，给队友留足合力做任务的时间。')
  if(!p.seal){
   warp(p,c.step.spawn)
   stage(c,'job',c.target)
   selectRoute(c,2)
  }
  return 'playing'
 }
 if(p.seal||p.out==='淘汰')return fail(c,name==='job'?
  '西市有人守。前两次被抓会封印你。这次可以自救后继续，或重试改走长街。':name==='gate'?
  '撤离阶段被抓会直接淘汰。看共享红点，绕到屏风另一侧，跟青砚一起走。':
  '墨卫就在身边。沿长街赶到接应点，等他离开青砚再上前救人。')
 if(s.phase==='结算')return s.win==='逃跑方'?'won':fail(c,'没能让两人撤离。跟青砚走同一枚手印，留足开门和接引的 5 秒。')
 if(name==='gate'){
  if(c.turn||blockedByGate(s,p,c.target))gateTarget(c)
  return 'playing'
 }
 if(s.phase==='撤离'){
  if(name!=='pair'||s.green<s.target)return fail(c,'时间到了。先做长街，再和青砚合力完成同心印。')
  evacuate(c)
 }else if(name==='job'&&s.green>=10){
  s.jobs=[]
  stage(c,'chase',aim(at(25),'ally',2))
 }else if(name==='chase'&&q.seal)stage(c,'help',aim(q,'ally',3.8))
 else if(name==='help'&&!q.seal)joinAlly(c)
 return 'playing'
}
export function runFrame(c,dt){
 if(c.outcome!=='playing'||dt<=0||c.s.pause)return c.outcome
 if(!c.started){
  if(dist(c.p,c.step.spawn)<.25&&!c.p.burst&&!c.p.skillCd)return 'playing'
  c.started=true
 }
 if(dist(c.p,town)>61||c.p.y<town.y-6)return c.outcome=fail(c,'你离开了演练街区。看方向箭头，跟着地上的墨迹走。')
 for(let left=dt;left>1e-9;left-=.025){
  c.outcome=advance(c,Math.min(left,.025))
  if(c.outcome!=='playing')break
 }
 return c.outcome
}
export function runView(c){
 const {s,p,q,h,stage:name,chosen}=c
 const score='短局　'+s.green+' / '+s.target+' 分'
 const threat=teamSees(s,p,h)?'墨卫距你 '+Math.round(dist(h,p))+' 米':'墨卫已离开共享视野'
 const tip='按 [w] 靠近光点，停稳后按住 [e]。'
 const summary=c.failure||('你和青砚拿到 20 分，又有 2 人成功撤离，超过全队一半。'+(c.helped?'你的救援让青砚提前归队。':'青砚等到自然解封，下次靠近按住 [e] 能更快归队。'))
 if(name==='self'){
  const text=p.runeDelay?'封印 +2 秒。累计最多加 6 秒，稍等再按。':p.runeAnswer?
   (p.runeAnswer===p.rune?'答对了':'本拍按错')+'，等下一拍再按。':'按 ['+p.rune+'] 解墨。每拍只认第一次，漏按不加时。'
  return {title:'自救后继续本局',pace:Math.ceil(p.seal)+' 秒后自动解封',text,
   info:'答对 '+p.runes+' / 12　·　'+(p.runeDelay?'暂停出题 ':'本拍剩余 ')+(p.runeDelay||p.runeLeft).toFixed(1)+' 秒',
   ratio:rescueFraction(p),hint:'答对 12 次提前脱身，进入撤离也会解封。',summary}
 }
 if(name==='job'){
  const focus=interactionTarget(s,p),progress=(chosen===1?c.near:c.safe).progress
  return {title:'看共享视野，选任务',pace:score,ratio:progress,summary,
   text:focus===c.safe?'到长街了。站住，按住 [e] 拿下 10 分。':chosen===1?
    '红点在西市。点小地图上的 2 号，或按 [2] 追踪长街。':'按 [w] 走向长街，进青圈松开移动，按住 [e]。',
   info:'追踪 '+(chosen===1?'西市':'长街')+'　·　'+(progress?'拾墨 '+pct(progress):threat),hint:chosen===1?'按 [2] 转向长街，别冲进抓圈。':tip}
 }
 if(name==='chase')return {title:'赶去接应青砚',pace:score,ratio:.5,summary,
  text:'墨卫沿街追了过来。朝前按 [q] 穿流赶路，接近绿圈后停下。',info:threat+'　·　'+(p.burst?'穿流中':p.moveCd?'穿流冷却中':'穿流可用'),hint:'沿长街前进，等青砚的救援信号。'}
 if(name==='help'){
  const close=dist(p,q)<4
  return {title:'救出双人任务的搭档',pace:score,ratio:rescueFraction(q),summary,
   text:p.cast?'牵莲需要 1.5 秒，站稳等它生效。':c.lotus?'牵莲已补上 '+c.lotus+' 拍，青砚正在自救。近救与牵莲只取较高进度。':close?
    '按住 [e]，与青砚的自救进度合并。松手会损失部分救援进度。':
    '走近青砚，按住 [e] 协救。也可在 18 米内按 [r] 牵莲，帮他补上 4 拍。',
   info:'解封 '+pct(rescueFraction(q))+'　·　'+threat,hint:tip}
 }
 if(name==='pair'){
  const task=s.jobs[0]
  return {title:'一起补齐最后 10 分',pace:score,ratio:task?.progress||0,summary,
   text:'青砚归队了。进入青圈按住 [e]，两人一起做同心印。积分达标就进入撤离。',info:'同心印　'+(task?.people?.length||0)+' / 2 人　·　'+pct(task?.progress||0),hint:tip}
 }
 const done=s.ps.filter(r=>r.out==='撤离').length
 const pace='撤离　'+done+' / 3 人'
 let text=chosen===1?'一座门有两枚手印。看红点守哪边，按 [2] 跟青砚走右印。':'按 [w] 走到右印。站入金圈自动开门，3 秒后开始接引。'
 if(c.turn)text='先绕到屏风尽头，沿金色光点转向另一枚手印。'
 if(p.exitDoor)text='松开移动，站满 3 秒。提前离开或换印只保留七成进度。'
 if(guided(p))text='接引 2 秒内可以移动，避开抓圈。被抓仍会淘汰！'
 if(p.out==='撤离')text='你已撤离，等待同伴。三人至少走掉两人就能稳胜。'
 const clock=guided(p)?'接引 '+Math.max(0,EXIT_SECONDS-p.exit).toFixed(1)+' 秒':p.exit?'开门 '+p.exit.toFixed(1)+' / '+OPEN_SECONDS+' 秒':threat
 return {title:'看守方位置，选门印',text,pace,ratio:p.exit/EXIT_SECONDS,info:clock,summary,
  hint:'按 [2] 转向右印，走到金色手印前的圆圈内，不用按交互键。'}
}
