// 竞技局的选角、技能说明和战斗栏使用同一套名称与数值。
import {nearbyPath,nearbyTrap,validProp,lotusTarget} from './talents.js'
import {guided} from './match.js'
import {visibleAt} from './vision.js'

const schools=[
 // 五系印记的线条分别取自匣盖、风旋、水莲、纸燕和折门。
 ['御金','#a1611e','M5 12 20 6l15 6v7H5zM8 19v12h24V19M14 14v17m12-17v17m-8-12v5h4v-5'],
 ['御风','#27766d','M4 17h21c9 0 9-12 0-11-4 1-4 5-1 6M10 22h21c6 0 7-7 4-9M6 27h15c7 0 5 9 0 8-2 0-3-2-2-4'],
 ['御水','#2c6887','M20 5Q4 22 20 31 36 22 20 5ZM19 31Q5 31 4 16l9 4m8 11q14 0 15-15l-9 4M8 34h24'],
 ['遁影','#755278','M4 7l16 12L36 7l-5 18-9-3-2 12-2-12-9 3zM11 14l1 8m17-8-1 8'],
 ['空间','#515389','M20 4 5 12v16l15 8 15-8V12zM5 12l15 8 15-8m-15 8v16M13 9l15 7v15']
]
const moves=[
 ['短冲','连续借力从 26 加速到 42 米/秒','踏金连跳'],
 ['越障','腾空越过障碍，最高 6 米','起降，飞行中按住 Shift 加速'],
 ['穿流',bindings=>'按住 '+key(bindings,'shift')+' 持续加速，松开恢复。轻点 '+key(bindings,'q')+' 冲出约 11 米','按住连续踏莲'],
 ['疾影','日行 28、夜行 34 米/秒','切换化影，迎墙攀爬'],
 ['短闪','连闪距离递减，长按位移键蓄力 2 秒最远 400 米','设锚，30 秒内再按返回']
]
const runner=[
 ['藏器',0,'静立 0.7 秒化为摆件，最多藏 9 秒。移动或交互会现形。'],
 ['破阵',0,'蓄力 0.35 秒，向前打出 14 米风刃，命中时眩晕 0.8 秒。'],
 ['牵莲',0,'静立 1.5 秒，协救 18 米内的队友，至少留一键。无目标时向前铺水路，4 秒内隐去新墨迹。'],
 ['纸替',0,'操控纸替探路 8 秒，最远 50 米。本体留在原地，仍可被抓。'],
 ['折径',0,'按 E 通过最新的单向小径，最长 28 米，持续 8 秒。敌我共用两次，携宝者占两次。']
]
const hunter=[
 ['铃索',0,'静立 1.2 秒横放 6 米铃索，再过 1 秒生效。触线者禁足 0.55 秒并在地图报警。同时最多两条。'],
 ['听岚',0,'静听 0.6 秒，探查前方 60 米扇区的近期声响。地图标出可疑区域。'],
 ['回潮',0,'蓄力 0.45 秒，向前 16 米打出水波，把对手拉近最多 4 米。'],
 ['藏锋',0,'留下假墨迹，6 秒内靠近到 8 米才触发心跳。仍会被看见，现身后才能抓人。'],
 ['移阵',25,'点选驿点，吟唱 2.2 秒后转场。落地 1 秒内不能抓人，最后 60 秒停用。']
]
const skill=(g,h)=>(h?hunter:runner)[g]
const key=(bindings,k)=>String(bindings[k]||k).toUpperCase().replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const moveKeys=bindings=>(bindings?.shift?key(bindings,'shift'):'Shift')+'/'+key(bindings,'q')
function moveInfo(g,bindings){
 const [move,desc,extra]=moves[g]
 return [move,typeof desc==='function'?desc(bindings):desc,extra]
}
const cooldown=n=>n?'冷却 '+n+' 秒':'无冷却'
const sigil=i=>'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+schools[i][2]+'"/></svg>'
export function talentGuide(g,h,bindings={}){
 const [move,desc,extra]=moveInfo(g,bindings),[name,delay,text]=skill(g,h)
 const after=h&&g===4?'，落地 0.5 秒内禁抓':''
 const end=!h&&g===4?' 在入口按 '+key(bindings,'e')+' 通过。':
  (!h&&g===0||g===3)?' 再按 '+key(bindings,'r')+' 提前结束。':''
 return moveKeys(bindings)+' '+move+' · '+desc+after+'。'+key(bindings,'f')+' '+extra+'。'+key(bindings,'r')+' '+name+' · '+text+cooldown(delay)+'。'+end
}
export function talentCards(h,selected,bindings={}){
 const q=moveKeys(bindings),r=key(bindings,'r')
 return '<div class="inkCards talentCards">'+schools.map(([title,color],g)=>{
  const [move,desc,extra]=moveInfo(g,bindings),[name,delay,text]=skill(g,h)
  return '<button data-do="gift:'+g+'" class="'+(selected===g?'chosen':'')+'" aria-pressed="'+(selected===g)+'" style="--tone:'+color+'">'+
   '<span class="schoolSeal">'+sigil(g)+'</span><strong>'+title+'</strong>'+
   '<span class="skillHead"><kbd>'+r+'</kbd>'+name+'<small>'+cooldown(delay)+'</small></span>'+
   '<span class="skillCopy">'+text+'</span>'+
   '<span class="skillHead"><kbd>'+q+'</kbd>'+move+'<small>无冷却</small></span>'+
   '<span class="skillCopy">'+desc+'。'+key(bindings,'f')+' '+extra+'。</span></button>'
 }).join('')+'</div>'
}
const seconds=n=>(n>9?Math.ceil(n):Math.max(.1,Math.ceil(n*10)/10).toFixed(1))+'s'
function slot(key,name,value,frac,mode){
 return '<span class="castSlot '+mode+'" style="--filled:'+Math.max(0,Math.min(100,100*frac)).toFixed(1)+'%"><kbd>'+key+'</kbd><b>'+name+'</b><span>'+value+'</span></span>'
}
export function talentHud(s,p,bindings={},allowed){
 const {g,h,cast,burst,body,disguise,resist,frozen,skillTime,fold}=p
 const [move,,extra]=moves[g],[name,delay]=skill(g,h)
 const q=moveKeys(bindings),r=key(bindings,'r'),e=key(bindings,'e')
 const action=h&&g===0,locked=h&&g===4&&s.phase==='撤离'&&s.left<=60
 const wait=p.skillCd
 const paused=frozen>0||p.jump||p.away||p.pull||guided(p)
 const carrying=s.jobs.some(j=>j.owner===p.id)
 const preview=!paused&&!h&&!cast&&!skillTime&&!wait&&!burst
 const prop=preview&&g===0&&!carrying&&validProp(s,p)
 const lotus=preview&&g===2&&lotusTarget(s,p)
 const blocked=preview&&(g===0&&!prop||g===2&&lotus&&!lotus.amount||g===3&&(p.exitDoor||carrying))
 const full=action&&s.traps.filter(t=>t.owner===p.id).length>=2
 const a=allowed&&!allowed.includes('q')?slot(q,move,'本步停用',0,'dim'):
  burst?slot(q,move,seconds(burst.left),burst.left/burst.duration,'live'):
  paused||body||cast||p.veil?slot(q,move,'暂停',0,'dim'):
  fold?slot(q,'缩地',(fold.range||15)+' 米',fold.time/2,'live'):
  p.focused?slot(q,'观察','64 米',1,'live'):slot(q,move,'就绪',1,'')
 let b
 if(allowed&&!allowed.includes('r'))b=slot(r,name,'本步停用',0,'dim')
 else if(cast)b=slot(r,cast.kind,seconds(cast.left),1-cast.left/cast.duration,'live')
 else if(skillTime>0)b=slot(r,'收回',seconds(skillTime),skillTime/(body?8:disguise?9:6),'live')
 else if(locked||paused||burst||full||blocked||fold)b=slot(r,name,locked?'已关闭':full?'已布满':blocked?'受限':'暂停',0,'dim')
 else if(wait>0)b=slot(r,name,seconds(wait),1-wait/delay,'dim')
 else b=slot(r,name,action?(2-s.traps.filter(t=>t.owner===p.id).length)+' / 2':h&&g===4?'选驿点':prop||(g===2&&!h?(lotus?'协救':'水路'):'就绪'),1,'')
 const hints=[]
 if(p.pull)hints.push('被回潮牵引')
 else if(frozen>0)hints.push('受控 '+seconds(frozen))
 else if(resist>0)hints.push('控制抗性 '+seconds(resist))
 if(p.hintTime>0&&p.skillHint)hints.push(String(p.skillHint).replace(/[&<>]/g,c=>'&#'+c.charCodeAt(0)+';'))
 if(body)hints.push('纸替探路 · 离本体 '+Math.round(Math.hypot(body.x-p.x,body.y-p.y,body.z-p.z))+' / 50 米 · '+r+' 返回')
 else if(disguise)hints.push('藏身'+disguise+' · 移动或交互即现形')
 else if(p.veil>0)hints.push('藏锋中 · 对手仍看得见你')
 else if(cast)hints.push(cast.kind+' · 保持静止')
 else if(lotus)hints.push(lotus.amount?'牵莲可协救 '+lotus.amount+' 键 · 至少留一键':'附近队友已无法再接受牵莲')
 else if(blocked&&!(p.hintTime>0))hints.push(carrying?'携宝时无法使用':'请在门阵和任务圈外找一处平地')
 else if(p.noTrail&&!h)hints.push('水路内不留新墨迹')
 else if(fold)hints.push('松开位移键缩地 · 最远 400 米 · 右键取消')
 else if(p.focused)hints.push('凝神观察 · 视野 64 米 · 移速 6 米/秒')
 else if(p.anchor)hints.push(key(bindings,'f')+' 回锚 · '+Math.ceil(p.anchor.life)+' 秒')
 else if(!s.tutorial&&!hints.length){
  if(g===3&&s.clock>=700)hints.push('夜行 · 跑动 20 米/秒 · 疾影 34 米/秒')
  else if(g===0&&p.chain)hints.push('下次弹射 '+[26,32,38,42][p.chain]+' 米/秒')
  else if(g===4&&p.chain)hints.push('下次短闪 '+[15,12,9,6,3][p.chain]+' 米')
  else if(s.phase==='练习')hints.push(key(bindings,'f')+' '+extra+'　长按 '+key(bindings,'q')+' 观察')
 }
 // 靠近铃索时先提示如何拆，走近端头后才显示可以执行的操作。
 const interactable=!body&&!cast&&!burst&&!paused
 const trap=interactable&&!h&&nearbyTrap(s,p),path=interactable&&nearbyPath(s,p)
 if(!h&&!trap&&!body&&!paused&&s.traps.some(t=>!t.disabled&&Math.hypot(p.x-t.x,p.z-t.z)<=7&&
  (visibleAt(s,p,t)||visibleAt(s,p,t.from)||visibleAt(s,p,t.to))))hints.push('附近有铃索 · 靠近任一端拆除')
 if(!h&&s.effects.some(a=>a.kind==='移阵预警'&&Math.hypot(a.to.x-p.x,a.to.y-p.y,a.to.z-p.z)<16))
  hints.push('墨卫即将移阵到附近')
 const interact=trap?'按住 '+e+' 拆铃索 '+Math.floor(100*(p.disarm||0))+'%':
  path?e+' 通过折径 · 余 '+path.uses+' 次'+(carrying?' · 携宝需两次':''):e+' 交互'
 const form=['踏金',p.fly?'落地':'飞行','踏莲',p.shade?'现形':'化影',p.anchor?'回锚':'设锚'][g]
 const motion=s.tutorial?'':key(bindings,'f')+' '+form+'　'
 const controls=body?'仅可移动':motion+interact+'　'+key(bindings,'g')+' 标记'
 return '<div class="talentBar" data-moves="'+p.moveSerial+'" data-skills="'+p.skillSerial+'">'+a+b+'<span class="skillKeys'+(trap||path?' urgent':'')+'">'+controls+'　Esc 菜单</span></div>'+
  (hints.length?'<div class="talentHint">'+hints.join('　')+'</div>':'')
}
