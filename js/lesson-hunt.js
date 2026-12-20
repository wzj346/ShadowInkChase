import {create,act,dist,warp,tick,canCatch,radius,clearLine} from './match.js'
import {exitGate,gatePoint,gateWaypoint,blockedByGate} from './exit-gate.js'
import {setupTalents} from './talents.js'
import {sees,updateVision,HUNTER_RADAR} from './vision.js'
import {walkTo} from './lesson-run.js'

const gate=()=>exitGate({id:'town',name:'枕河镇'})
const frame=gate()
const at=(w,u=-8)=>gatePoint(frame,u,w)
const mark=p=>({x:p.x,y:p.y,z:p.z,kind:'danger',radius:3.4})
const seconds=t=>(Math.ceil(t*10-1e-8)/10).toFixed(1)
const post=i=>mark(at(10.2,i?8:-8))
function point(c,stage,target){
 c.stage=stage;c.target=target;c.aim=true
}
function guidePost(c){
 const goal=post(c.stage==='gate'?0:1)
 if(!c.turn&&!blockedByGate(c.s,c.p,goal))return
 const next=gateWaypoint(c.s.doors[0],c.p,goal)
 c.turn=next!==goal
 if(dist(next,c.target)>.01)point(c,c.stage,mark(next))
}
function task(uid,point,title){
 return {...point,uid,title,kind:0,seconds:24,need:1,points:10,progress:0,idle:0,born:0,people:[]}
}

export function createHuntLesson(){
 const s=create([
  {id:'旅人',name:'旅人',h:true},{id:'east',name:'青砚'},
  {id:'west',name:'舟客'},{id:'third',name:'白鹭'}
 ],0)
 const [p,east,west,third]=s.ps
 const step={spawn:at(57),face:at(36)}
 Object.assign(s,{tutorial:true,scrimmage:true,arena:true,phase:'常规',target:10,limit:40,left:90,clock:320,uid:2,
  jobs:[task(1,step.face,'北街'),task(2,at(21),'南街')]})
 warp(p,step.spawn);p.dir={x:-1,y:0,z:0};p.g=2
 warp(east,step.face);warp(west,at(21));warp(third,at(16,8))
 setupTalents(s)
 act(s,east,'use',true);act(s,west,'use',true)
 updateVision(s)
 return {s,p,step,east,west,third,target:mark(step.face),stage:'first',started:false,map:true,radar:true,outcome:'playing'}
}
function defend(c){
 const {s,east,west,third}=c
 // The phase change really releases the sealed runners. Start their local
 // respawns on separate approach lanes, keeping the hunter and cooldown.
 s.doors=[gate()];s.loot=[];s.refills=[];s.left=40
 for(const [q,a] of [[east,at(38)],[west,at(38,8)],[third,at(8,8)]])warp(q,a)
 updateVision(s)
 point(c,'gate',post(0))
}
function rush(c,dt){
 const {s,east,west,third}=c
 const [right,left]=s.doors[0].pads
 walkTo(s,third,left,dt)
 if(s.t>=2)walkTo(s,east,right,dt)
 if(s.t>=8)walkTo(s,west,left,dt)
}
function regular(c){
 const {s,p,east,west}=c
 if(s.phase==='撤离'){
  if(s.red<s.limit){c.failure='任务已经完成。先追眼前的人，第一抓后利用冷却赶到下一个任务点。';return 'lost'}
  defend(c)
 }else if(c.stage==='first'&&p.hunts){
  c.second=east.seal?west:east
  p.tracked=c.second===west?2:1
  point(c,'second',mark(c.second))
 }else if(c.stage==='second'&&sees(s,p,c.second)){
  // 回潮 can pull a runner off the original task point.
  c.target=mark(c.second)
  if(c.second.pull)c.pulled=true
 }
 return 'playing'
}
export function huntFrame(c,dt){
 const {s,p,east}=c
 if(c.outcome!=='playing'||dt<=0||s.pause)return c.outcome
 if(!c.started){
  if(dist(p,c.step.spawn)<.25&&!p.burst&&!p.cast)return 'playing'
  c.started=true
 }
 while(dt>1e-8&&c.outcome==='playing'){
  const d=Math.min(.025,dt),chase=s.phase==='常规'
  dt-=d
  if(!chase)rush(c,d)
  tick(s,d)
  if(chase)c.outcome=regular(c)
  else if(s.phase==='结算')c.outcome=s.win==='抓捕方'?'won':'lost'
  else if(c.stage==='gate'&&east.out)point(c,'switch',post(1))
  if(s.phase==='撤离'&&c.outcome==='playing')guidePost(c)
 }
 return c.outcome
}

function recap(c){
 if(c.failure)return c.failure
 const n=c.s.ps.filter(q=>q.out==='撤离').length
 if(c.outcome==='won')return '常规两抓拿到 40 分。撤离阶段只放走 '+n+' 人，没让逃方过半。'
 if(c.east.out==='撤离')return '右印失守了。第二次常规抓捕后，趁冷却提前站到右侧红圈，等墨灵跑来。'
 return '守住右印后还要换防。沿屏风外侧跑到左印前的红圈，等 5 秒抓捕冷却结束。'
}
function inReach(c){
 const {s,p,target}=c
 return dist(p,target)<=radius(p)&&clearLine(p,target)&&!blockedByGate(s,p,target)
}
export function huntView(c){
 const {s,p,stage,started,outcome}=c
 const regular=stage==='first'||stage==='second'
 const done=s.ps.filter(q=>q.out==='撤离').length
 const pace=regular?'短局　'+s.red+' / '+s.limit+' 分':'已拦 '+p.finalHits+' 人　·　撤离 '+done+' / 3'
 const ratio=regular?s.red/s.limit:Math.min(1,p.finalHits/2)
 const line=(title,text,info,hint)=>({title,text,info,ratio,pace,hint,summary:outcome==='playing'?'':recap(c)})
 if(outcome!=='playing')return line(outcome==='won'?'守住双印':'再试一次',recap(c),pace,'')
 const state=p.cd?'抓捕冷却 '+seconds(p.cd)+' 秒':canCatch(p)?'4 米内自动抓捕':'暂不能抓'
 if(regular){
  const left=Math.min(...s.jobs.map(j=>j.seconds*(1-j.progress)))
  const info=state+'　·　'+(started?'任务剩 '+seconds(left)+' 秒':'移动后开始')
 const tip='小地图能看到 '+HUNTER_RADAR+' 米内无遮挡的红点。跟箭头按 [w] 前进，进入红圈松手。'
  if(stage==='first')return line('常规追捕，先拿 20 分',
   '短局抓满 40 分就开门。按 [w] 追上做任务的人，直道上可按 [q] 穿流。',info,tip)
  const close=inReach(c)
  return line(close?'等抓捕恢复':'追第二人',close?'松开移动键。等 5 秒冷却结束，站在抓圈内就会自动抓捕。':
   p.cast?'回潮施法中，站稳别动。':c.pulled?'回潮命中了。继续按 [w] 跟上，进红圈后松手。':
   '趁冷却赶到下个红圈。进入 16 米内停步按 [r] 回潮，把人拉近。',info,tip)
 }
 const right=stage==='gate'
 const q=right?c.east:c.west
 const visible=sees(s,p,q)
 const close=dist(p,c.target)<=c.target.radius&&!blockedByGate(s,p,c.target)
 const info=state+'　·　'+(visible?'来人距你 '+Math.ceil(dist(p,q))+' 米':'看门前动静，屏风会挡视线')
 const tip='提前站到红圈内。冷却不会妨碍移动，隔着屏风不能抓人。'
 if(c.turn)return line('绕开屏风','沿红色光点走出屏风，转向后再靠近门印。',info,tip)
 if(right)return line(close?'守住右印':'换到门前',
  close?'松开移动键，等人跑进抓圈。三人走掉两个就会输。':'40 分达标，封印解除。按 [w] 抢占右印前的红圈，撤离时抓到就淘汰。',info,tip)
 return line(close?'守住左印':'绕过屏风换防',
  close?'松开移动键，在红圈等抓捕恢复。挡下这一路就能守住多数。':'趁冷却按 [w] 赶去左印前。沿屏风外侧走，隔墙抓不到人。',info,tip)
}
