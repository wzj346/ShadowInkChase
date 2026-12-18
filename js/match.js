import {regions,obstacles,v,pushOut,ground,nodes,route,nearest as nearNode} from './terrain.js'
import {landY,sea} from './frontier.js'
export const gifts=['御金','御风','御水','遁影','缩地']
export const colors=['#e7b346','#6adcb3','#56bef6','#bd87ee','#d88753']
export const spots=regions.map(([id,x,y,z,r,name])=>{
  const a=v(x+3,y,z+3);pushOut(a,1)
  return {id,name,x:a.x,y,z:a.z}
})
const land=spots.filter(a=>a.y>=sea)
export const gates=land.filter(a=>'teaHill cloud port rain'.split(' ').includes(a.id))
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
const pick=a=>a[Math.floor(Math.random()*a.length)]
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(t=>t[1])
const pos=a=>({x:a.x,y:a.y,z:a.z})
export const names='寻墨归源 海底寻珠 雪山问道 灵兽寻踪 山河留影 遗迹寻宝 山河补卷 星辰归位 五行归阵 古钟回响 墨迹复原 八卦玄机 飞鸿传书 灵珠归海 古卷归藏 天灯引路 仙酿远送 镇山之宝 双生共鸣 阴阳相合 隔岸传音 同心引墨 双钥开门 风水相济 三才归位 千灯祈愿 古阵重启 镇守灵泉 山河共绘 万灵归宗 极光之约 龙宫秘宝 天外陨星 墨海封印 登天之路 山河大典'.split(' ')
export const active=p=>!p.out&&!p.seal
export const playing=s=>['练习','常规','撤离'].includes(s.phase)
export const enemies=(s,p)=>s.ps.filter(q=>p.h!==q.h&&active(q))
export function warp(p,a){Object.assign(p,pos(a));p.warp++;p.exit=0;p.jump=null;p.charge=null}
export function create(users,ai=1,hard=false){
 const ps=[...users,...Array.from({length:ai},(_,i)=>({id:'@ai'+i,name:'墨卫'+(i+1),ai:true,h:true}))].map((u,i)=>({...u,...pos(land.find(a=>a.id==='town')),h:!!u.h,x:-74+i*.55,g:i%5,warp:1,hits:0,cd:0,blink:0,immune:0,lock:0,seal:0,exit:0,score:0,saves:0,assist:0,hunts:0,blocks:0,guard:0,chase:0,finalHits:0,temper:pick(['巡逻','追猎','拦截','侦察','伏击']),dir:{x:0,y:0,z:1}}))
 const n=ps.filter(p=>!p.h).length
 return {seed:Math.floor(Math.random()*10000),ps,n,hard,phase:'练习',left:120,t:0,clock:Math.random()*1200,limit:n===1?35:n*30,target:n*60,red:0,green:0,jobs:[],doors:[],marks:[],pause:0,bank:300,events:[],uid:0}
}
function phase(s,key,left){s.phase=key;s.left=left;s.t=0}
function resolveConflicts(s){
 let conflict=false
 for(const h of [false,true]){
  const group=shuffle(s.ps.filter(p=>!p.ai&&p.h===h&&!p.away))
  const claimed=new Set(),waiting=[]
  for(const p of group){
   if(claimed.has(p.g))waiting.push(p)
   else claimed.add(p.g)
  }
  const missing=[0,1,2,3,4].filter(g=>!claimed.has(g))
  for(const p of waiting.slice(0,missing.length)){
   p.ready=false;p.g=missing.pop();conflict=true
  }
 }
 if(conflict){s.retry=true;s.left=10}
 return conflict
}
function assign(s){
 for(const h of [true,false]){
  const team=shuffle(s.ps.filter(p=>p.h===h)).sort((a,b)=>Number(!!a.ai)-Number(!!b.ai)),used=new Set(team.filter(p=>!p.ai).map(p=>p.g))
  const passed=new Set()
  for(const p of team){
   if(used.size<5&&(passed.has(p.g)||p.ai&&used.has(p.g)))p.g=pick([0,1,2,3,4].filter(g=>!used.has(g)))
   passed.add(p.g);used.add(p.g)
  }
 }
}
export function spawn(s,p,again=false){
 const count=s.ps.length,k=count<=3?0:count<=5?1:count<=8?2:3
 const opp=s.ps.filter(q=>q.h!==p.h&&!q.out&&(again||q.spawned))
 const mates=s.ps.filter(q=>q!==p&&q.h===p.h&&q.spawned&&!q.out)
 const options=shuffle(land).filter(a=>opp.every(q=>dist(a,q)>=(again?100:[200,150,120,100][k]))&&(again?dist(p,a)>=80:mates.every(q=>dist(a,q)>=[50,40,30,20][k])))
 const near=options.filter(a=>[...mates,...s.jobs].some(q=>dist(a,q)<80))
 const a=pick(again&&near.length?near:options)
 if(!a){p.seal=.5;return false}
 warp(p,a);p.spawned=true;p.seal=p.rescue=p.runes=0;p.immune=p.h?0:again?5:10;p.dest=null;p.seek=null;p.mask=null;p.use=false
 return true
}
function job(s,at){
 const live=s.ps.filter(p=>!p.h&&!p.out).length,r=Math.random()
 const size=r<.6?1:r<.85?2:r<.95?3:4
 const kind=size>live||!s.jobs.some(j=>j.need===1)?1:size
 const special=!at&&Math.random()<(s.red/s.limit>s.green/s.target?.15:.06)
 const i=special?30+Math.floor(Math.random()*6):kind===1?Math.floor(Math.random()*18):kind===2?18+Math.floor(Math.random()*6):kind===3?24+Math.floor(Math.random()*5):29
 const need=kind===4?live:kind,d=Math.floor(Math.random()*3)
 const cargo=i>=12&&i<=17||i===31
 let a=at||pick(land)
 if([1,2,30,31].includes(i))a=spots.find(x=>x.id===({1:'coral',2:'snow',30:'aurora',31:'palace'})[i])
 const eligible=land.filter(b=>b.id!==a.id&&gates.every(g=>dist(g,b)>=[80,150,250][d]))
 const puzzle=i>=6&&i<12
 const j={...a,kind:i,uid:++s.uid,title:names[i],need,points:special?40+10*d:[[5,10,15],[15,20,30],[25,35,45],[35,50,65]][kind-1][d],cargo:cargo&&eligible.length>0,progress:0,origin:a,born:s.t,idle:0,special,seconds:2+d*2,code:puzzle?Array.from({length:d+3},()=>pick(['1','2','3'])).join(''):null}
 if(cargo&&!eligible.length)return job(s)
 if(j.cargo)j.to=pick(eligible)
 if([0,1,3,5,19,22,24,25,26,28,33,34].includes(i)){
  const count=i===33||i===34?3:2
  j.route=Array.from({length:count},(_,k)=>i===34?land.find(a=>a.id===['snow','temple','sword'][k]):i===33?pick(land):{...a,x:a.x+Math.cos(k*3.14)*6,z:a.z-2})
  j.stage=0;j.seconds=1.4
 }
 s.jobs.push(j)
}
export function start(s){
 const count=s.ps.length
 phase(s,'常规',(count<=3?10:count<=5?15:count<=8?20:25)*60)
 s.shock=null;s.events=[.43,...(Math.random()<.5?[.74]:[])].map((f,i)=>({t:s.left*f,title:i?'万墨归寂':pick(['灵阵共鸣','墨潮涌动'])}))
 for(const p of s.ps)Object.assign(p,{spawned:false,blink:0,cd:0,lock:0,charge:null,mask:null,jump:null,ready:false,markCd:0,chargeTime:0})
 for(let i=0;i<32;i++){
  s.ps.forEach(p=>p.spawned=false)
  if(shuffle(s.ps).every(p=>spawn(s,p)))break
 }
 const runners=s.ps.filter(p=>!p.h)
 for(const p of runners)job(s,land.slice().sort((a,b)=>dist(a,p)-dist(b,p))[0])
 const spare=shuffle(land.filter(a=>!s.jobs.some(j=>j.id===a.id))).sort((a,b)=>dist(a,runners[0])-dist(b,runners[0]))
 job(s,spare[0]);job(s,spare[1])
}
export function clearLine(a,b){
 for(let i=1;i<12;i++){
  const t=i/12,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t+.55,z=a.z+(b.z-a.z)*t
  if(landY(x,z)>y||obstacles.some(o=>y>o.base&&y<o.top&&Math.hypot(o.x-x,o.z-z)<o.r))return false
 }
 return true
}
export function sector(t){
 const steps=[[0,2,150,1],[.3,3,100,.9],[.6,4,70,.8],[1,6,35,.7]]
 const i=t<.3?0:t<.6?1:2,a=steps[i],b=steps[i+1],f=(Math.min(1,t)-a[0])/(b[0]-a[0])
 return a.slice(1).map((x,k)=>x+(b[k+1]-x)*f)
}
function strike(s,p){
 if(p.charge==null||p.cd>0||p.lock>0||p.shade)return
 const [r,angle]=sector(p.charge),d=p.dir
 p.charge=null
 const dot=q=>((q.x-p.x)*d.x+(q.y-p.y)*d.y+(q.z-p.z)*d.z)/Math.max(.001,dist(p,q))
 const q=enemies(s,p).filter(q=>!q.immune&&dist(p,q)<=r&&(dist(p,q)<.35||dot(q)>=Math.cos(angle*Math.PI/360))&&clearLine(p,q)).sort((a,b)=>dot(b)-dot(a)||dist(a,p)-dist(b,p))[0]
 p.cd=p.free?0:q?5:3
 if(!q){p.expose=3;s.shock={...pos(p),t:s.t};return}
 if(s.phase==='练习'){q.immune=1;q.mask=null;return}
 p.hunts++;if(s.phase==='撤离')p.finalHits++
 if(q.use||q.exit)p.guard++
 for(const a of s.ps)if(a.h&&a!==p&&dist(a,q)<20)a.assist++
 if(q.fast||q.exit)p.blocks++
 q.hits++;q.exit=0;q.jump=null;q.mask=null;q.aim=null;q.use=false
 if(s.phase==='常规')s.red+=[20,15,10][q.hits-1]||0
 if(s.phase==='撤离'||q.hits>=3)q.out='淘汰'
 else {q.seal=q.hits*60;q.rune=pick([1,2,3]);q.runes=0;q.rescue=0}
 for(const j of s.jobs)if(j.owner===q.id||j.people?.includes(q.id)){
  j.progress=j.need>1?j.progress/2:0
  if(j.cargo){j.owner=null;Object.assign(j,j.origin)}
 }
}
export function openGate(s,g){
 if(s.phase!=='撤离'||s.left>120)return true
 return s.left>60&&s.kept.includes(g.id)
}
export function act(s,p,cmd,arg){
 if(!p||p.out||s.pause)return
 if(s.phase==='选角'&&cmd==='choose'&&gifts[arg]&&!p.ready){p.g=arg;p.ready=true;return}
 if(!playing(s))return
 if(s.phase==='练习'){
  if(cmd==='ready')p.ready=true
  if(cmd==='choose'&&gifts[arg])p.g=arg
  if(cmd==='switch'){p.h=!p.h;p.mask=null;p.charge=null}
  if(cmd==='free'){p.free=!p.free;p.cd=p.blink=0}
  if(cmd==='jump'&&spots[arg])warp(p,spots[arg])
 }
 if(cmd==='rune'&&p.seal){
  if(p.rune===arg)p.runes++
  p.rune=pick([1,2,3])
  if(p.runes>=(p.hits===1?12:20))spawn(s,p,true)
  return
 }
 if(p.seal&&cmd!=='mark')return
 if(p.away)return
 if(cmd==='use')p.use=!!arg
 if(cmd==='glyph'&&!s.jobs.some(j=>j.owner===p.id))for(const j of s.jobs){
  if(!p.h&&j.code&&j.progress<.99999&&dist(p,j)<5){act(s,p,'unmask');j.progress=arg==j.code[Math.round(j.progress*j.code.length)]?j.progress+1/j.code.length:0}
 }
 if(cmd==='unmask'&&p.mask!=null){p.mask=null;p.cd=p.free?0:10}
 if(cmd==='mask'&&!p.h&&!p.cd&&Number.isInteger(arg))p.mask=arg
 if(cmd==='down'&&p.h&&!p.cd&&!p.lock&&!p.shade)p.charge=0
 if(cmd==='up'&&p.h)strike(s,p)
 if(cmd==='skill'){p.use=false;act(s,p,'unmask');p.power=1;if(p.charge!=null){p.charge=null;p.cd=1}}
 if(cmd==='blink'&&!p.blink){p.blink=p.free?0:arg?10:.5;if(arg)p.lock=.5}
 if(cmd==='jump'&&s.phase!=='练习'&&!p.gateCd&&!p.jump){
  const from=gates.find(g=>dist(g,p)<6&&openGate(s,g)),to=gates[arg]
  if(from&&to&&from!==to&&openGate(s,to))p.jump={from,to,time:s.jobs.some(j=>j.owner===p.id)?5:3}
 }
 if(cmd==='mark'&&!p.markCd){
  const a=Number.isInteger(arg?.spot)?spots[arg.spot]:null
  const target=enemies(s,p).find(q=>q.mask==null&&dist(p,q)<90&&clearLine(p,q)&&((q.x-p.x)*p.dir.x+(q.y-p.y)*p.dir.y+(q.z-p.z)*p.dir.z)/dist(p,q)>.972)
  const label=p.seal?'求救':['集合','危险','协作','发现敌人','跟随我'][arg?.kind]||'集合'
  const enemy=!a&&target&&['集合','发现敌人'].includes(label)?target:null
  if(enemy)enemy.alert=2
  const existing=s.marks.filter(m=>m.id===p.id)
  if(existing.length>=3)s.marks.splice(s.marks.indexOf(existing[0]),1)
  s.marks.push({...pos(p.seal?p:a||enemy||p),h:p.h,id:p.id,label:enemy?'发现敌人':label,track:enemy?.id,life:enemy?5:label==='危险'?10:label==='发现敌人'?5:label==='求救'?15:30})
  p.markTimes=(p.markTimes||[]).filter(t=>t>s.t-5)
  p.markTimes.push(s.t);p.markCd=p.seal?10:p.markTimes.length>=3?5:1
 }
}

function bot(s,p,dt){
 const nearest=enemies(s,p).sort((a,b)=>dist(a,p)-dist(b,p))
 if(!p.h){
  const a=nearest[0]
  if(a&&dist(a,p)<35)p.dest={x:p.x*2-a.x,y:p.y,z:p.z*2-a.z}
 }else{
  const target=nearest.filter(a=>!a.immune&&(a.mask==null||a.still>10||a.power)&&dist(a,p)<(s.hard?135:85)&&clearLine(p,a)).sort((a,b)=>s.hard?b.hits-a.hits:0)[0]
  if(target){
   const lead=p.temper==='拦截'&&target.fast?2:0
   p.seek={...pos(target),x:target.x+lead*target.dir.x,z:target.z+lead*target.dir.z,life:s.hard?15:5}
   if(dist(p,target)<5.3){
    const u=v().subVectors(target,p).normalize()
    p.dir=pos(u)
    if(!p.cd&&p.charge==null)p.charge=0
    if(p.charge>=(s.hard?.44:.78)&&sector(p.charge)[0]>=dist(p,target))strike(s,p)
   }
  }else if(p.charge!=null&&p.charge>1)strike(s,p)
  if(p.seek&&(p.seek.life-=dt)<=0)p.seek=null
  if(!p.dest||dist(p,p.dest)<5||p.until<s.t){
   const goals=s.phase==='撤离'&&(s.lead!=='逃跑方'||s.t>=5)?s.doors:s.jobs.filter(j=>s.t-j.born>=10)
   const post=s.hard&&p.temper==='伏击'&&s.ps.find(x=>x.seal)
   const mark=s.marks.find(m=>m.h)
   const a=post||mark||pick(goals)||pick(land)
   p.dest={...pos(a),x:a.x+Math.random()*14-7};p.until=s.t+32
  }
 }
 if(p.h&&p.charge!=null&&p.seek&&dist(p,p.seek)<2.2)return
 let a=p.seek||p.dest
 if(!a)return
 if(p.ai&&p.g!==1&&dist(a,p)>18){
  if(!p.path||!p.path.length||p.planAt<s.t){
   const from=nearNode(v().copy(p)),to=nearNode(v().copy(a))
   p.path=route(from,to).map(n=>n.id);p.planAt=s.t+5
  }
  if(p.path.length&&dist(p,nodes[p.path[0]].p)<3)p.path.shift()
  if(p.path.length)a=nodes[p.path[0]].p
 }
 const u=v().subVectors(a,p),d=u.length()
 if(d<1)return
 const b=v().copy(p).addScaledVector(u.normalize(),Math.min(d,dt*(s.hard?10:7)*(p.charge!=null?.72:1)))
 const floor=ground(b,1,1.2)
 if(p.g!==1&&floor&&Math.abs(floor.y-p.y)<1.5)b.y=floor.y
 b.y=Math.max(landY(b.x,b.z),b.y,a.y<sea? -26:sea)
 pushOut(b,1)
 Object.assign(p,pos(b))
}
export function final(s){
 s.lead=s.red>=s.limit&&s.green>=s.target?'持平':s.red*s.target>s.green*s.limit?'抓捕方':s.red*s.target<s.green*s.limit?'逃跑方':'持平'
 phase(s,'撤离',180)
 s.jobs=[];s.effect=null;s.events=[]
 s.doors=[]
 for(const a of shuffle(land))if(s.doors.every(b=>dist(a,b)>245)&&s.doors.length<(s.lead==='抓捕方'?2:3))s.doors.push(a)
 for(const a of shuffle(land))if(s.doors.length<(s.lead==='抓捕方'?2:3)&&!s.doors.includes(a))s.doors.push(a)
 s.kept=shuffle(gates).sort((a,b)=>Number(s.doors.some(d=>dist(a,d)<150))-Number(s.doors.some(d=>dist(b,d)<150))).slice(0,2).map(g=>g.id)
 for(const p of s.ps){if(p.seal)spawn(s,p,true);p.dest=p.seek=null}
 s.radius=s.n<=2?4:s.n<=4?6:s.n<=6?8:10
}
export const verdict=(s,n)=>2*n===s.n?s.lead==='持平'?'平局':s.lead:2*n>s.n?'逃跑方':'抓捕方'
function finish(s,w){phase(s,'结算',0);s.win=w}
export function tick(s,dt){
 if(s.phase==='结算')return
 if(s.pause){const d=Math.min(s.pause,dt);s.pause-=d;s.bank-=d;return}
 s.t+=dt;s.left=Math.max(0,s.left-dt);s.clock=(s.clock+dt)%1200
 const humans=s.ps.filter(p=>!p.ai)
 if(s.phase==='练习'&&(!s.left||humans.every(p=>p.ready))){
  s.ps=s.ps.filter(p=>!p.ai)
  for(const p of s.ps){p.h=p.role;p.ready=p.free=false;p.mask=null;p.charge=null;p.use=false}
  for(const p of s.bots||[])s.ps.push(p)
  s.marks=[];s.shock=null;phase(s,'身份',3);return
 }
 if(s.phase==='身份'&&!s.left)phase(s,'选角',30)
 if(s.phase==='选角'&&(!s.left||humans.every(p=>p.ready))){
  if(!s.retry&&resolveConflicts(s))return
  assign(s);phase(s,'阵容',3)
 }
 if(s.phase==='阵容'&&!s.left){start(s);phase(s,'倒数',3)}
 if(s.phase==='倒数'&&!s.left)phase(s,'常规',s.duration)
 if(!playing(s))return
 s.marks=s.marks.filter(m=>(m.life-=dt)>0)
 for(const m of s.marks)if(m.track&&m.life>3){const t=s.ps.find(q=>q.id===m.track);if(t&&!t.out)Object.assign(m,pos(t))}
 const runners=s.ps.filter(p=>!p.h&&!p.out)
 for(const p of s.ps){
  for(const k of ['alert','cd','immune','blink','lock','expose','gateCd','power','markCd'])if(p[k])p[k]=Math.max(0,p[k]-dt)
  if(p.out)continue
  if(p.seal){
   const helpers=runners.filter(q=>active(q)&&q.use&&dist(p,q)<4)
   if(helpers.length)p.rescue+=dt*[0,1,1.5,1.8,2][Math.min(4,helpers.length)]/(p.hits===1?10:15)
   else if(p.helping)p.rescue*=.7
   p.helping=helpers.length
   p.seal-=dt
   if(p.seal<=0||p.rescue>=1){helpers.forEach(q=>q.saves+=1/helpers.length);spawn(s,p,true)}
   continue
  }
  if(p.jump){
   if(dist(p,p.jump.from)>6)p.jump=null
   else if((p.jump.time-=dt)<=0){warp(p,p.jump.to);p.gateCd=s.effect==='灵阵共鸣'?10:30;p.immune=p.lock=1}
  }
  if(p.charge!=null&&(p.charge+=dt)>=3){p.charge=null;p.cd=1}
  if(p.h&&s.phase!=='练习'){
   const near=enemies(s,p).find(q=>!q.immune&&dist(q,p)<20&&clearLine(p,q))
   if(near){p.chase+=dt;near.chase+=dt}
  }
  if(p.ai||p.away&&Date.now()-p.away>5000)bot(s,p,dt)
  if(!p.last||dist(p,p.last)>.25){p.last=pos(p);p.still=0}else p.still+=dt
 }
 if(s.phase==='练习')return
 if(s.phase==='常规'){
  if(!runners.length){finish(s,'抓捕方');return}
  s.effect=s.events.find(e=>s.t>=e.t&&s.t<e.t+22)?.title
  for(const j of [...s.jobs]){
   j.need=Math.min(j.need,runners.length)
   const group=runners.filter(p=>active(p)&&p.use&&dist(p,j)<5&&!s.jobs.some(x=>x!==j&&x.owner===p.id))
   j.people=group.map(p=>p.id)
   if(group.length)j.idle=0;else j.idle+=dt
   if(j.kind===4)for(const p of group){
    const d=dist(p,j)
    if(d>1&&((j.x-p.x)*p.dir.x+(j.z-p.z)*p.dir.z)/d<.6)group.splice(group.indexOf(p),1)
   }
   if(group.length<j.need){
    if([18,20,21,23,30,35].includes(j.kind))j.progress=0
    if([26,27,28].includes(j.kind)&&j.idle>5)j.progress=Math.max(0,j.progress-dt*.05)
   }
   if(j.cargo&&!j.owner&&group.length){j.owner=group[0].id;Object.assign(j,j.to);j.idle=0;continue}
   if(!j.code&&group.length>=j.need&&(!j.owner||j.people.includes(j.owner)))j.progress+=dt/j.seconds
   const done=j.progress>=.99999
   if(done&&j.route?.length){
    Object.assign(j,j.route.shift());j.stage++;j.progress=0;continue
   }
   if(done||!j.owner&&!j.progress&&j.idle>=180){
    if(done){
     s.green+=j.points
     const earn=j.code?runners.filter(p=>dist(p,j)<5):group
     earn.forEach(p=>{p.score+=j.points/earn.length;if(j.need>1)p.assist++})
    }
    s.jobs.splice(s.jobs.indexOf(j),1);job(s)
   }
  }
  if(!s.ps.some(p=>!p.h&&!p.out))finish(s,'抓捕方')
  else if(!s.left||s.red>=s.limit||s.green>=s.target)final(s)
 }else{
  for(const p of runners){
   const a=s.doors.find(d=>Math.abs(d.y-p.y)<=6&&Math.hypot(d.x-p.x,d.z-p.z)<=s.radius)
   p.exit=a?p.exit+dt:0
   if(p.exit>=4.99999){p.out='撤离';p.score+=15}
  }
  const n=s.ps.filter(p=>p.out==='撤离').length,r=runners.filter(active).length
  const w=verdict(s,n)
  if(!s.left||!r)finish(s,s.locked||w)
  else if(w===verdict(s,n+r)){s.locked=w;s.left=Math.min(30,s.left)}
 }
}
export function newPractice(users,ai,hard){
 const s=create(users,ai,hard)
 s.duration=(s.ps.length<=3?10:s.ps.length<=5?15:s.ps.length<=8?20:25)*60
 s.bots=s.ps.filter(p=>p.ai);s.ps=s.ps.filter(p=>!p.ai)
 s.ps.forEach(p=>{p.role=p.h;p.h=false})
 return s
}
