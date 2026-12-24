import {charmStatus,hastePercent,BIND_SECONDS} from './charms.js'
import {createFeedback} from './feedback.js'
import {season} from './season.js'
import {visibleJobs,visibleDoors,searchBearing,JOB_REACH} from './balance-intel.js'
import {balanceSession} from './balance-session.js'
import {newHunt} from './match.js'
import {arenaVision as arena,dangerNear,skillView,HUNTER_RADAR} from './vision.js'
import {resolveGateMove,nearestPad} from './exit-gate.js'
import {sweepMove} from './terrain.js'
import {townBlockers,townHint} from './town.js'
import {talentHud,talentGuide,talentCards} from './talent-hud.js'
import {relayAllowed} from './talents.js'
import {helpSeconds,rescueFraction,runeCount,runeOpen} from './rescue.js'
import {result as rankings,radar as chart} from './score.js'
import * as T from 'three'
import {NORMAL_SPEED,PURSUIT_RATE,PURSUIT_RANGE,pursuitRate,isNight} from './speed.js'
import {guided,OPEN_SECONDS,EXIT_SECONDS,gifts,colors,spots,gates,openGate,active,playing,newPractice,exploring,exploreRoom,instantTravel,markLabels,interactionTarget,act,tick,dist,radius,canCatch,GROUND_RADIUS,AIR_RADIUS,verdict} from './match.js'
import {limitX,limitZ} from './frontier.js'
import {giftGuide,skinOptions} from './flock.js'
import {createKeyEdges} from './feel.js'
import {motionBudget,projectState,recoveryCopy,restoreStandby,validCommand,validSnapshot} from './network.js'
import {performanceSnapshot} from './performance.js'
import {legacyArt,setInkMotionDisabled} from './ink-gel.js'
import {state as profile,commit} from './store.js'
import {connect} from './link.js'
import {teamError} from './room.js'
import * as audio from './audio.js'
import {createRadarZoom} from './radar.js'
import {paintWorld,mapDots} from './match-view.js'
import {mapJobAt,mapGoal} from './map-jobs.js'
import {createLessons} from './tutorial-ui.js'
const $=id=>document.getElementById(id)
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const btn=(id,label,on=false)=>`<button data-do="${id}" class="${on?'chosen':''}">${label}</button>`
const opts=(a,i)=>a.map(x=>`<option ${x===i?'selected':''}>${esc(x)}</option>`).join('')
const clock=t=>Math.floor(Math.ceil(t)/60)+':'+String(Math.ceil(t)%60).padStart(2,'0')
const team=p=>p.h?'抓捕者':'逃跑者'
const point=p=>({x:p.x,y:p.y,z:p.z})
const compass=d=>(d.x>0?'东':d.x<0?'西':'')+(d.z>0?'南':d.z<0?'北':'')
const sealPercent=p=>Math.floor(rescueFraction(p)*100+1e-8)
// Keep existing assistance, but don't assume a teammate will stay and help.
const soloTime=(s,p)=>helpSeconds(s,p,Infinity)
function sealPanel(s,p,mark){
 const waiting=p.runeDelay>0,wrong=p.runeAnswer&&p.runeAnswer!==p.rune
 const auto=Math.ceil(p.seal-1e-8),solo=soloTime(s,p),total=sealPercent(p)
 const time=waiting?p.runeDelay:p.runeLeft
 const ring=Math.round(time/(waiting?2:p.runeSpan)*100)
 const symbol=waiting?'停':wrong?'×':p.runeAnswer?'✓':+p.rune
 const prompt=waiting?'按错了 · 封印 +2 秒':wrong?(p.runePenalty>=6?'按错了 · 加时已满':'按错了 · 本拍未解'):
  p.runeAnswer?'答对了 · 等下一拍':'按 '+(+p.rune)+' 解墨 · 每拍一次'
 const hint=solo>=p.seal-1e-8?'即将自动解封':'自救最快 '+Math.ceil(solo-1e-8)+' 秒'
 const help=p.helping?'队友施救中':p.lotusHelp?'牵莲已补 '+Math.round(p.lotusHelp*runeCount(p))+' 键':s.ps.some(a=>a!==p&&!a.h&&!a.out)?esc(mark.toUpperCase())+' 求救':'独自解封'
 return `<div id="sealBeat" class="${waiting||wrong?'miss':p.runeAnswer?'hit':''}" data-rune-id="${+p.runeId}">
  <div class="runeRing" aria-hidden="true" style="--arc:${ring}%"><b>${symbol}</b></div>
  <div class="runeMain">
   <div><strong>${prompt}</strong><span>${(Math.ceil(time*10-1e-8)/10).toFixed(1)} 秒${waiting?'后继续':''}</span></div>
   <div><span>已解 ${+p.runes}/${runeCount(p)} · 合计 ${total}%</span><span>${help}</span></div>
   <div class="runeProgress"><i style="width:${total}%"></i></div>
  </div>
  <div class="runeInfo"><span>${auto} 秒后自动解封</span><span>${hint}</span><span>进入撤离也会解封</span></div>
 </div>`
}
function jobHint(j,p){
 if(j.owner===p.id)return '携宝中 · 到达终点后按住 E 交付'
 if(j.owner)return j.need>1?'在终点按住 E 协助交付':'队友运送中'
 if(j.cargo)return '按 E 取宝后显示交付地点'
 if(j.code)return '按数字复现墨纹'
 if(j.kind===4)return '面向光圈中心按住 E'
 if(j.stage!=null)return '第 '+(j.stage+1)+' 处 · 按住 E'
 return '靠近后按住 E'
}
function direction(p,target){
 const angle=Math.atan2(target.x-p.x,target.z-p.z)-Math.atan2(p.dir.x,p.dir.z)
 return `<span class="bearing" style="transform:rotate(${-angle}rad)">↑</span> ${Math.round(dist(p,target))} m`
}
const levels={musicVolume:'音乐',effectsVolume:'动作与界面',ambienceVolume:'环境',alertVolume:'警示'}
const looks={lookX:'水平灵敏度',lookY:'垂直灵敏度'}
const initial={fps:60,q:'auto',safe:true,volume:true,bindings:{},hud:{},
 musicVolume:1,effectsVolume:1,ambienceVolume:1,alertVolume:1,lookX:1,lookY:1,invertY:false,reduceMotion:false}
const levelText=(id,value)=>Object.hasOwn(levels,id)?Math.round(value*100)+'%':value.toFixed(2)+'×'
export function launch(scene){
 const logs=balanceSession()
 let stored
 try{stored=JSON.parse(localStorage.inkOptions||'{}')}catch{stored={}}
 let conf={...initial,...stored}
 for(const key of ['bindings','hud'])if(!conf[key]||typeof conf[key]!=='object')conf[key]={}
 for(const key of [...Object.keys(levels),...Object.keys(looks)]){
  const [min,max]=Object.hasOwn(levels,key)?[0,1]:[.25,3]
  conf[key]=Number.isFinite(conf[key])?Math.max(min,Math.min(max,conf[key])):1
 }
 const save=()=>localStorage.inkOptions=JSON.stringify(conf)
 if(Object.hasOwn(conf.bindings,'v')){delete conf.bindings.v;save()}
 // A legacy digit shortcut still works away from puzzles. At a rune or
 // glyph the physical digit takes priority, without deleting the old binding.
 function answering(e){
  const p=me()
  return p&&['1','2','3'].includes(e.key)&&(p.seal||tutor.field||interactionTarget(s,p)?.code)
 }
 document.body.insertAdjacentHTML('beforeend',`<div id="inkGame"><div id="inkLabels"></div><div id="board"></div><div id="screen"></div><div id="inkNotice"></div><canvas id="inkRadar" width="360" height="360" hidden></canvas></div>`)
 const root=$('inkGame'),screen=$('screen'),board=$('board')
 let s=null,id='旅人',ids=[id],owner=id,host=id,backup='',code='',link=null,ai=1,hard=false,roles={},ready={},viewTrack=0,dialog='',last='',mini=true,showAll=false,help=false,watch=0,bind='',mapped={},editing=false
 let blinkSerial=0,warp=-1,gift=-1,notice,stamp=0,frame=0,fps=0,low=0,migration=0,viewKey='',held=false
 let authority=null,disconnected=null,standby=0,rejectedMoves=0,hostSteps=0
 let hunting=false,runnerCount=3,huntSeed=0,huntTime=0
 let hunterMates=0,runnerMates=0,soloOpponents=1,runnerBots=0,lastJoin
 const localOnly=['127.0.0.1','localhost','[::1]'].includes(location.hostname)
 const lineup=[null,null,null]
 const freshSeed=()=>1+Math.floor(Math.random()*999999)
 const corrections=new Set(),rejectedSeats=new Set(),allowMovement=motionBudget()
 const me=()=>s?.ps.find(p=>p.id===id)
 function subject(){const p=me();if(tutor.active)return p;const list=s?.ps.filter(a=>!a.out&&(!p||p.h===a.h))||[];return p&&!p.out?p:list[watch%list.length]}
 const movable=()=>s&&!tutor.paused&&playing(s)&&me()&&active(me())&&!me().frozen&&!me().burst&&!me().pull&&!me().townAction&&!s.pause&&!migration
 function tell(t){$('inkNotice').textContent=t;clearTimeout(notice);notice=setTimeout(()=>$('inkNotice').textContent='',2700)}
 const key=e=>mapped[e.key.toLowerCase()]||(conf.bindings[e.key.toLowerCase()]?'unbound':e.key.toLowerCase())
 function keys(){mapped={};for(const [old,k] of Object.entries(conf.bindings))mapped[k]=old}
 keys()
 const commandKeys=createKeyEdges(),radarZoom=createRadarZoom()
 let wideMap=false
 let scanTimer=0,scanning=false,foldHeld=false
 function releaseTravel(){
  clearTimeout(scanTimer);scanTimer=0
  if(scanning)command('focus',false)
  if(foldHeld)command('foldCancel')
  scanning=foldHeld=false
 }
 let markTimer=0,clickTimer=0,using=false,lastBell=0
 function cancelCommands(){
  releaseTravel()
  wideMap=false
  commandKeys.clear()
  clearTimeout(markTimer);clearTimeout(clickTimer);markTimer=clickTimer=0
  if(using){using=false;command('use',false)}
 }
 const b=scene.gameBridge({
  look:()=>conf,
  local:()=>!link,
  inputLost(){cancelCommands();tutor.blur()},
  lesson:()=>tutor.active,
  lessonPanel:()=>tutor.panel,
  hz:()=>!s||s.phase==='结算'?30:conf.fps,
  pin:a=>{const p=subject();if(p){a.p.copy(p);a.vel.set(0,0,0)}},
  frozen:()=>!movable()||!!dialog,
  key:e=>({z:'v',x:'c',c:'x',b:'g'}[key(e)]||key(e)),

  competitive:()=>!!s&&!exploring(s),
  arena:()=>arena(s),
  blinds:()=>townBlockers(s),
  beforeCamera(){
   if(!arena(s))return
   const p=subject(),a=b.actor
   if(!p||!a)return
   // Correct this frame's movement before using it as the camera anchor.
   if(p===me()&&movable()&&!dialog&&p.warp===warp){
    if(p.fold||p.cast?.kind==='缩地')a.p.copy(p)
    else a.p.copy(resolveGateMove(s,p,a.p))
   }
   return visibleDoors(s,p)
  },
  // Send a discontinuity with the first post-blink position. A separate command
  // could arrive a host tick early and leave a sweep across the whole jump.
  blink:()=>{tutor.blink();blinkSerial++;stamp=-Infinity},
  shadowLeap(){if(movable()&&!dialog)command('dash')},
  blockPointer(e){
   if(e.button===2&&foldHeld){releaseTravel();return true}
   if(!s||!movable()||dialog||editing)return true
   if(e.button===0&&!arena(s))command('skill')
   return false
  },
  before(dt){
   const p=subject()
   if(!p)return
   const select=!b.actor||p.g!==gift||viewKey!==p.id
   const faceAlley=(select||p.warp!==warp)&&s.phase==='练习'&&p.alleyView===p.warp
   const faceGate=(select||p.warp!==warp)&&s.phase==='练习'&&p.gateView===p.warp
   if(select){
    b.select(gifts[p.g],p);gift=p.g;warp=p.warp;viewKey=p.id
   }
   if(!b.actor)return
   if(p.warp!==warp){
    // Skills own the position during a dash. Keep held directions and
    // pointer lock so the player can run straight out of it.
    b.warp(p,arena(s)&&playing(s)&&!p.seal&&!p.frozen&&!p.out)
    warp=p.warp
   }
   // A practice jump can arrive before the very first actor selection.
   if(faceAlley){
    b.view.yaw=p.alley===2?Math.PI:0
    b.actor.facing=b.view.yaw+Math.PI
   }
   if(faceGate&&s.doors[0]){
    const pad=nearestPad(s.doors[0],p)
    b.view.yaw=Math.atan2(p.x-pad.x,p.z-pad.z)
    b.actor.facing=b.view.yaw+Math.PI
   }
   const a=b.actor
   a.inkState=p;a.night=isNight(s.clock);a.focused=!!p.focused
   a.pursuing=!!p.pursuing;a.paused=!!s.pause;a.free=p.free
   if(!movable())a.p.copy(p)
   if(p.free)a.cool=0
   if((p.frozen||p.seal)&&!held){cancelCommands();b.stop();b.flock.metal.reset();held=true}
   if(!p.frozen&&!p.seal)held=false
  },
  draw(dt){
   frame++
   const p=subject()
   if(!s||!p||!b.actor)return
   if(s.phase==='倒数')b.view.dist=5.6+s.left*8
   if(!movable())b.actor.p.copy(p)
   if(p===me()&&movable()&&!dialog&&p.warp===warp){
    const a=b.actor,dir=b.camera.getWorldDirection(new T.Vector3())
    const running=arena(s)&&!a.swim&&Math.hypot(a.vel.x,a.vel.z)>6
    const data={...point(a.p),blinkSerial,dir:point(dir),fly:!!a.fly,lotus:!!a.waterJumps,dashing:!!(a.launch||b.flock.metal.moving),windRush:!!a.windRush,attached:b.attached,shade:!!a.shading,aim:b.target?point(b.target):null,fast:!!(running||a.flowing||b.flock.metal.moving||a.crossing||b.keys.has('shift')),warp}
    if(host===id)move(p,data)
    else if(performance.now()-stamp>42){link?.send({move:data},host);stamp=performance.now()}

   }
   if(tutor.active){
    feedback.frame(s,p,dt,conf,{local:p===me(),self:me(),blinkSerial,paused:tutor.paused})
    if(!tutor.paused){
     cycle(s,p)
     if(tutor.map)paintWorld(b,s,p,tutor.radar?$('inkRadar'):null,dt)
    }
    tutor.frame(dt);return
   }
   cycle(s,p)
   feedback.frame(s,p,dt,conf,{local:p===me(),self:me(),blinkSerial,paused:!!migration})
   const close=arena(s)&&(p.h?p.pursuing:dangerNear(s,p))
   const range=radarZoom(dt,wideMap,close,conf.reduceMotion)
   paintWorld(b,s,p,mini?$('inkRadar'):null,dt,p===me()&&!p.h?p.tracked:viewTrack,range)
  }
 })
 const cycle=season(b,tell,()=>conf),feedback=createFeedback(b)
 const tutor=createLessons({b,board,bindings:()=>conf.bindings,show,btn,esc,direction,tell,
  enter(world){
   feedback.clear()
   s=world;id=host=owner='旅人';ids=[id];dialog=last='';held=false;blinkSerial=0
   gift=me().g;warp=me().warp;viewKey=id
   paintWorld(b,null)
  },
  leave(){
   paintWorld(b,null);cycle(null)
   s=null;gift=warp=-1;viewKey=dialog=last='';held=false
   home()
  }
 })
 b.home();b.quality(conf.q)
 function move(p,d){
  if(p?.townAction||p?.burst||p?.pull)return
  if(!p||!active(p)||p.frozen||s.pause||!playing(s)||d.warp!==p.warp||![d.x,d.y,d.z,d.dir?.x,d.dir?.y,d.dir?.z].every(Number.isFinite)||Math.abs(d.x)>limitX||Math.abs(d.z)>limitZ||Math.abs(d.y)>500)return
  if(arena(s)){
   if(d.blinkSerial!==0)return
   p.blinkSerial=0
   if(p.fold||p.cast?.kind==='缩地'){p.dir=point(d.dir);p.fast=false;return}
   const destination=sweepMove(p,point(d))
   Object.assign(p,point(resolveGateMove(s,p,destination)),{dir:point(d.dir),fast:!!d.fast&&!p.veil&&!p.focused,
    fly:p.g===1&&!!d.fly,shade:p.g===3&&!!d.shade,lotus:p.g===2&&!!d.lotus})
   return
  }
  if(Number.isSafeInteger(d.blinkSerial)&&p.blinkSerial!==d.blinkSerial){
   if(p.blinkSerial!==undefined||d.blinkSerial>0)act(s,p,'blink')
   p.blinkSerial=d.blinkSerial
  }
  Object.assign(p,point(d),{dir:point(d.dir),fly:!!d.fly,lotus:!!d.lotus,dashing:!!d.dashing,windRush:!!d.windRush,attached:!!d.attached,shade:!!d.shade,aim:d.aim&&point(d.aim),fast:!!d.fast})
 }
 function show(html,type='paper'){
  if(html)cancelCommands()
  screen.innerHTML=html?`<section class="${type}">${html}</section>`:''
  screen.className=html?'shown':''
  if(html)b.unlock()
 }
 function home(){
  feedback.clear()
  b.home();document.body.classList.remove('inkLive');board.innerHTML='';$('inkRadar').hidden=true
  show(`<i class="stamp">遊</i><small>山 海 同 遊　·　壹</small><h1>徽墨计划</h1><p>一墨入山河　与友逐云间</p>
  ${tutor.homeButton()+btn('solo','单人游玩')}
  <div class="inkPairs">${btn('create','创建房间')+btn('join','加入房间')}</div>
  ${btn('explore','联机自由探索')}
  <div class="inkPairs">${btn('field','实战教学')+btn('drills','天赋训练场')}</div>
  <div class="inkPairs">${btn('settings','游戏设置')+btn('guide','操作指南')}</div>`,'scroll')
 }
 function offlineRooms(tour=false){
  const params=new URLSearchParams()
  if(tour)params.set('explore','1')
  const room=new URLSearchParams(location.search).get('room')
  if(/^\d{6}$/.test(room))params.set('room',room)
  const query=params.size?'?'+params:''
  show(`<small>联机游玩　/　本地文件</small><h2>先打开同一个大厅</h2>
   <p>直接打开的游戏文件只能单人游玩。和朋友一起玩，请让所有人打开同一台电脑提供的地址，或使用同一个公网大厅。</p>
   <p><b>同一局域网</b>　房主双击游戏目录里的「启动局域网.cmd」，把窗口显示的网址发给朋友。所有人从这个网址进入，游戏期间保持窗口开启。</p>
   <a href="https://huimo-room.huimo-play.workers.dev/${query}" target="_blank" rel="noopener noreferrer">打开公网大厅 ↗</a>
   <small>公网版可能与本地进度不同，房号不能跨大厅使用。</small>
   <footer>${(tour?btn('original','单人自由探索'):btn('solo','单人游玩'))+btn('back','返回首页')}</footer>`)
 }
 function exploreMenu(){
  if(location.protocol==='file:')return offlineRooms(true)
  const room=new URLSearchParams(location.search).get('room')||''

  show(`<small>山 海 同 遊　/　1～9 人</small><h2>联机自由探索</h2>
   <p>在枕河镇相会，随时换天赋、传送到朋友身边。没有抓捕和倒计时，途中也能加入。</p>

   <label>昵称 <input id="nick" maxlength="12" value="${esc(localStorage.inkNick||'')}" placeholder="给自己取个名字"></label>
   <label>房间号 <input id="roomNumber" maxlength="6" inputmode="numeric" value="${esc(room)}" placeholder="加入时填六位数字"></label>
   <footer>${btn('tourCreate','创建探索房间',!room)+btn('tourJoin','加入探索房间',!!room)}</footer>
   <footer>${btn('original','单人自由探索')+btn('back','返回首页')}</footer>`)
 }
 function enter(type){
  if(location.protocol==='file:')return offlineRooms()
  show(`<small>徽墨计划　/　联机</small><h2>${type==='create'?'创建':'加入'}房间</h2>
  <label>昵称 <input id="nick" maxlength="12" value="${esc(localStorage.inkNick||'')}"></label>
  ${type==='join'?'<label>房间号 <input id="roomNumber" maxlength="6" value="'+esc(new URLSearchParams(location.search).get('room')||'')+'"></label>':''}
  <p>仅与熟人分享 · 同名可恢复离线席位</p>${btn('go'+type,'进入大厅',true)+btn('back','返回')}`)
 }
 function teamPreview(solo){
  const hunterHumans=solo?Number(hunting):ids.filter(x=>roles[x]).length
  const runnerHumans=(solo?1:ids.length)-hunterHumans
  const h=solo?(hunting?hunterMates:soloOpponents):ai,r=solo?(hunting?runnerCount:runnerMates):runnerBots
  const showTeam=(label,n,bots)=>`<span><b>${label} ${n+bots}</b>${n?solo?'我':'真人 '+n:''}${n&&bots?' + ':''}${bots?'AI '+bots:n?'':'空缺'}</span>`
  return showTeam('追捕',hunterHumans,h)+'<strong>对</strong>'+showTeam('逃生',runnerHumans,r)
 }
 function soloLobby(){
  clearTimeout(notice);$('inkNotice').textContent=''
  if(!huntSeed)huntSeed=freshSeed()
  const count=hunting?runnerCount:soloOpponents
  const seats=lineup.slice(0,runnerCount).map((g,i)=>
   `<label>墨灵${i+1} <select id="runner${i}">${opts(['随机',...gifts],gifts[g]||'随机')}</select></label>`).join('')
  show(`<small>单 人 游 玩　/　本地离线</small><h2>选择你的阵营</h2>
   <div class="soloRoles">${btn('side:run','我来逃跑',!hunting)+btn('side:hunt','我来抓捕',hunting)}</div>
   <div class="teamPreview" aria-live="polite">${teamPreview(true)}</div>
   <div class="soloRow"><label>队友 AI <select id="allies">${hunting?opts([0,1,2],hunterMates):opts([0,1,2,3],runnerMates)}</select></label>
   <label>对手 AI <select id="bots">${opts([1,2,3],count)}</select></label>
   <label>难度 <select id="level">${opts(['正常','困难'],hard?'困难':'正常')}</select></label></div>
   ${hunting?`<p>沿任务点分头巡逻，靠近逃跑者会自动抓捕。下方可选对手天赋。</p>
   <div class="soloRow runnerSeats">${seats}</div>
   <div class="seedRow"><label>开局种子 <input id="huntSeed" type="number" inputmode="numeric" min="1" max="999999" step="1" value="${huntSeed}"></label>${btn('newSeed','换一组')}</div>
   <small>相同阵容和种子可复现初始任务与出生点。困难模式下，逃生 AI 反应更快。</small>
   <div class="huntLogs">${btn('huntLogs',logs.enabled?'对局记录 · 开':'对局记录 · 关')}<span>仅保存在本机</span></div>`:
   '<p>点「练习完毕」后，AI 会加入正式阵容。和队友一起做任务、救人，最后从灵门撤离。</p>'}
   <footer>${btn('start',hunting?'开始抓捕':'进入练习',true)+btn('quit','离开')}</footer>`,'paper soloLobby')
 }
 function lobby(){
  if(s)return
  if(!code&&!link)return soloLobby()
  const manage=id===owner
  const issue=teamError(ids.length,ids.filter(x=>roles[x]).length,ai,runnerBots)
  show(`<small>等 待 大 厅　/　房间 ${code}　·　${localOnly?'仅本机':authority?.lan?'局域网':'联机'}</small><h2>山河相会</h2>
   ${localOnly?'<p class="roomTip">此链接只在本机有效。和朋友同网游玩，请双击「启动局域网.cmd」并打开显示的局域网地址。</p>':''}
   ${ids.map(x=>`<div class="seat"><b>${esc(x)}</b> ${x===owner?'房主 ':''}${host===x?'主机 ':''}${x===backup?'备用 ':''}${x!==id&&!link?.ready(x)?link?.stage(x):ready[x]?'已准备':'待准备'} <span>${roles[x]?'抓捕':'逃跑'}</span></div>`).join('')}
   <div class="teamPreview" aria-live="polite">${teamPreview(false)}</div>
   ${manage?`<div class="soloRow"><label>追捕 AI <select id="bots">${opts([0,1,2,3],ai)}</select></label>
   <label>逃生 AI <select id="runnerBots">${opts([0,1,2,3],runnerBots)}</select></label>
   <label>难度 <select id="level">${opts(['正常','困难'],hard?'困难':'正常')}</select></label></div>
   <div class="soloRow"><label>游戏主机 <select id="machine">${opts(ids,host)}</select></label>
   <label>备用主机 <select id="spare">${opts(['无',...ids.filter(x=>x!==host)],backup||'无')}</select></label></div>
   <small>仅指定可信同伴担任备用，备用将接收完整对局。</small>`:'<small>AI 难度 · '+(hard?'困难':'正常')+'　由房主设置阵容</small>'}
   ${issue?'<p class="teamIssue">'+issue+'</p>':''}
   <footer>${btn('invite',localOnly?'复制本机链接':'复制邀请')+btn('role','切换阵营')+btn('prepare',ready[id]?'取消准备':'准备')+(manage?btn('start','进入练习',true):'')+btn('quit','离开')}</footer>`,'paper soloLobby roomLobby')
 }
 function sync(){link?.send({lobby:{host,backup,ai,runnerBots,hard,roles,ready}})}
 function newGame(){
  const hunt=!link&&!code&&hunting
  help=false
  s=hunt?newHunt(id,runnerCount,hard,huntSeed,lineup,hunterMates):newPractice(ids.map(x=>({name:x,id:x,h:!!roles[x]})),link?ai:soloOpponents,hard,link?runnerBots:runnerMates)
  huntTime=0;showAll=false;viewTrack=0
  blinkSerial=0;warp=gift=-1;dialog='';last='';viewKey='';refresh()
 }
 function command(cmd,arg){
  if(!s||migration)return
  if(host===id)act(s,me(),cmd,arg)
  else link?.send({cmd,arg},host)
 }
 function manage(cmd){
  if(cmd==='start'&&!s)newGame()
  if(cmd==='pause'&&s)s.pause=s.pause?0:s.bank
  if(cmd==='end'){
   logs.finish(s)
   if(s&&s.phase!=='结算'&&(s.phase==='撤离'||s.phase==='常规'&&s.t>=180)){
    s.phase='结算';s.win='提前结束';s.abort=true;dialog='';return
   }
   if(link)link.finish();else reset()
  }
 }
 function reset(){
  cancelCommands();migration=standby=0;rejectedSeats.clear();corrections.clear()
  logs.finish(null)
  s=null;ready={};dialog='';last='';warp=gift=-1;viewKey='';b.stop()
  cycle(null);paintWorld(b,null);home();lobby()
 }
 function join(create,tour=false,retry=null){
  if(location.protocol==='file:')return offlineRooms(tour)
  const nick=retry?.id??$('nick').value.trim(),number=retry?.code??(create?String(Math.floor(100000+Math.random()*900000)):$('roomNumber').value.trim())
  if(nick in Object.prototype||!/^[\p{L}\p{N}_-]{1,12}$/u.test(nick))return tell('昵称请用 1 到 12 个文字、数字、下划线或短横线')
  if(!/^\d{6}$/.test(number))return tell('请输入六位房间号')
  id=nick;code=number;lastJoin={id,code,create,tour}
  localStorage.inkNick=id
  host=owner=id;ids=[id];link?.close();ready={};roles={};backup=''
  show('<h2>正在连接房间服务</h2>'+btn('quit','取消'))
  link=connect(id,code,create,(list,isTour,room)=>{
   lastJoin.create=false;lastJoin.tour=isTour
   const oldRoom=authority
   authority=room;ids=list;owner=ids[0]
   if(isTour){
    host=room.host
    if(host===id){
     s=exploreRoom(ids,s);s.epoch=room.epoch
     refresh()
    }else if(!s)show(`<h2>正在前往枕河镇</h2><p>探索房间 ${code} · 正在连接 ${esc(host)}</p>${btn('quit','退出房间')}`)
    return
   }
   if(room.live){
    host=room.host;backup=room.backup
    for(const x of rejectedSeats)if(!ids.includes(x))rejectedSeats.delete(x)
    if(room.start){
     hostSteps=0
     ai=room.start.ai;runnerBots=room.start.runnerBots;hard=room.start.hard;roles=Object.fromEntries(ids.map(x=>[x,room.start.hunters.includes(x)]))
     if(id===host)newGame()
    }
    if(room.takeover){
     if(id===host&&(!s||!standby||performance.now()-standby>5000||s.epoch!==oldRoom?.epoch)){
      link.finish();tell('备用快照不可用，已返回大厅');return
     }
     cancelCommands();b.stop();migration=performance.now()+15000
     if(s&&id===host)hostSteps=s.tick||0
     tell('主机离线，房间已确认备用主机，15 秒后恢复')
    }
    if(!s)show('<h2>正在同步对局</h2><p>使用本局原昵称可恢复席位</p>'+btn('quit','退出房间'))
    return
   }
   if(oldRoom?.live){host=room.host;backup='';reset();if(room.reason)tell(room.reason)}
   if(!ids.includes(host))host=owner
   if(!ids.includes(backup)||host===backup)backup=''
   for(const x in ready)if(!ids.includes(x))delete ready[x]
   if(id===owner)sync()
   lobby()
  },(x,m,seq)=>{
   if(!authority.live){
    if(x===owner&&m.lobby&&ids.includes(m.lobby.host)){
     const spec=m.lobby
     if(![spec.ai,spec.runnerBots].every(n=>Number.isInteger(n)&&n>=0&&n<=3)||
        !spec.roles||!spec.ready||typeof spec.hard!=='boolean'||typeof spec.backup!=='string')return
     ;({host,backup,ai,runnerBots,hard,roles,ready}=m.lobby)
     lobby()
    }
    if(id===owner&&['role','prepare'].includes(m.action)){
     if(typeof m.value!=='boolean')return
     if(m.action==='role'){roles[x]=m.value;ready[x]=false}
     else ready[x]=m.value
     sync();lobby()
    }
    return
   }
   if(x===host&&m.refused){lost('这局已开始，请使用原昵称恢复席位');return}
   if(x===host&&m.state&&validSnapshot(m.state)&&m.state.epoch===authority.epoch){
    const first=!s
    link.snapshot(x)
    if(id===backup&&m.recovery)standby=performance.now()
    s=m.state;migration=0
    if(first){link.send({ackState:s.tick},host);blinkSerial=me()?.blinkSerial??0;stamp=-Infinity;last='';warp=gift=-1;viewKey=''}
    if(m.correct&&me()&&b.actor){b.warp(me());blinkSerial=me().blinkSerial??0}
    refresh();return
   }
   if(id!==host||!s||migration)return
   if(Number.isSafeInteger(m.ackState)&&m.ackState<=hostSteps)link.ack(x)
   if(x===owner&&['pause','end'].includes(m.admin)&&!exploring(s)){manage(m.admin);return}
   const p=s.ps.find(p=>p.id===x&&!p.ai)
   if(!p||p.away)return
   if(m.move){
    if(allowMovement(p,m.move,performance.now())){
     move(p,m.move);p.ack=seq
    }else if(p.warp===m.move.warp){rejectedMoves++;corrections.add(x)}
   }else if(validCommand(m.cmd,m.arg))act(s,p,m.cmd,m.arg)
  },lost,tour,tell)
 }
 function lost(message){
  disconnected=link?.status();link?.close();link=null;authority=null
  reset();code='';host=owner=id;ids=[id];backup=''
  show(`<h2>暂时无法联机</h2><p>${esc(message)}</p>
   <p>房间 ${esc(lastJoin.code)} · ${esc(lastJoin.id)}</p>
   <small>请确认大家打开的是同一个大厅。重进时使用原昵称，若房间已关闭，请重新建房。</small>
   <footer>${btn('rejoin',lastJoin.create?'重试建房':'重新加入',true)+btn('editJoin','修改信息')+btn('diagnostics','导出诊断')+btn('back','返回首页')}</footer>`)
 }
 function broadcast(){
  s.epoch=authority.epoch;s.tick=hostSteps
  for(const x of ids){
   if(x===id||!link.ready(x))continue
   const recovery=x===backup
   const state=recovery?recoveryCopy(s,Date.now()):projectState(s,x)
   if(state)link.send({state,recovery,correct:corrections.delete(x)},x)
   else if(!rejectedSeats.has(x)){link.send({refused:true},x);rejectedSeats.add(x)}
  }
 }
 function diagnostics(){
  return {version:'2.2',mode:s?.phase??'大厅',fps,quality:conf.q,
   network:link?.status()??disconnected,recovering:!!migration,hostSteps,rejectedMoves,performance:performanceSnapshot(),
   audio:audio.audioStatus(),effects:feedback.stats()}
 }
 if(new URLSearchParams(location.search).has('profile'))window.inkDiagnostics=diagnostics
 function downloadDiagnostics(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(diagnostics(),null,2)],{type:'application/json'}))
  a.download='huimo-diagnostics.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 function settings(){
  dialog='settings'
  const scrollTop=screen.querySelector('.inkSettings')?.scrollTop||0
  const labels={w:'前进',a:'左转',s:'后退',d:'右转',q:'轻点位移 / 按住观察',r:'阵营技能',f:'天赋身法',b:'附影技能',e:'交互',g:'标记',z:'视角',x:'俯瞰',c:'下潜',m:'开关地图',n:'导航',y:'按住看 400 米',t:'说明',' ':'跳跃',shift:'位移 / 按住加速'}
  const sliders=group=>Object.entries(group).map(([id,label])=>
   `<label class="inkLevel">${label}<input id="${id}" type="range" ${group===looks?'min=".25" max="3" step=".05"':'min="0" max="1" step=".01"'} value="${conf[id]}"><output for="${id}">${levelText(id,conf[id])}</output></label>`).join('')
  const keyLabel=k=>k===' '?'空格':esc(String(k).toUpperCase())
  const currentSkin=skinOptions.find(s=>s.id===profile.settings.skin)||skinOptions[0]
  const skinControl=legacyArt?'':`<p><b>化身皮肤</b>　仅本地化身生效</p>
   <div class="skin-list">${skinOptions.map(s=>`<button data-do="skin:${s.id}" class="skin-choice${s.id===currentSkin.id?' on':''}" aria-pressed="${s.id===currentSkin.id}" style="--skin-a:${s.color};--skin-b:${s.accent}"><i aria-hidden="true"></i><span>${s.name}</span></button>`).join('')}</div>
   <p class="skin-note">${currentSkin.note}</p>`
  show(`<header><h2>游戏设置</h2>
   <label>画质 <select id="q">${opts(['极简','流畅','均衡','精美'],conf.q==='low'?'流畅':conf.q==='high'?'精美':'均衡')}</select></label>
   <label>帧率 <select id="fps">${opts([30,45,60,90,120,240],conf.fps)}</select></label>
   ${btn('safe',conf.safe?'性能保护 · 开':'性能保护 · 关')}</header>
   ${skinControl}
   <div class="inkAdjust">
    <fieldset><legend>镜头</legend>${sliders(looks)}
     <label><input id="invertY" type="checkbox" ${conf.invertY?'checked':''}>反转鼠标纵向</label>
     <label><input id="reduceMotion" type="checkbox" ${conf.reduceMotion?'checked':''}>减少动态效果</label>
    </fieldset>
    <fieldset><legend>音量　${btn('sound',conf.volume?'声音 · 开':'声音 · 关')}</legend>${sliders(levels)}</fieldset>
   </div>
   <p><b>键位</b>　${bind?'请为「'+labels[bind]+'」按下新键，Esc 取消。':'点击操作后按新键。数字 1、2、3 用于墨纹和自救。'}</p>
   <div class="keyGrid">${Object.entries(labels).map(([k,l])=>btn('bind:'+k,l+' <kbd>'+keyLabel(conf.bindings[k]||k)+'</kbd>',bind===k)).join('')}</div>
   <footer>${btn('reset','重置')+(!s?btn('balance','对局记录'+(logs.enabled?' · 开':'')):'')+btn('diagnostics','导出诊断')+btn('back','完成',true)}</footer>`,'paper inkSettings')
  screen.firstElementChild.scrollTop=scrollTop
 }
 function records(){
  show(`<small>试玩工具　/　本机</small><h2>对局记录</h2>
   <p>本页担任主机时，可记录正式局的阵容、天赋、追逐、救援和胜负。单人抓捕另存开局种子，与墨卫对局分开分析。请在开局前告知同伴。训练和自由探索不计入。</p>
   ${btn('balanceToggle',logs.enabled?'本页记录中 · 点击关闭':'在本页开启记录',!logs.enabled)}
   <p>不记录昵称、房号和坐标，不上传。刷新后停止记录。浏览器最多保留最近 40 局，可导出到本地平衡报告中分析。</p>
   <small>${logs.volatile?'浏览器存储不足，请先导出。':''}已记录 ${logs.count} 局</small>
   <footer>${(logs.count?btn('balanceSave','导出 JSON')+btn('balanceClear','清空记录'):'')+btn('settings','返回设置',true)}</footer>`)
 }
 function guide(){
  dialog='guide'
  const speedHelp=`地面默认每秒 ${NORMAL_SPEED} 米，按住 Shift 可在游泳、飞行或使用特定天赋时加速。御风高速飞行每秒 24 米，踏金和踏莲每秒 22 米，疾影每秒 28 米`
  if(exploring(s))return show(`<h2>同游指南</h2><p>W 前进，A / D 转向，S 掉头，空格上升，C 下降或下潜。${speedHelp}。Z 切换视角，X 俯瞰，Alt 释放鼠标。</p>
  <p>按 M 打开山海图，点击地点直接前往。点同伴旁的「会合」可传送到对方身边。按 G 报点，长按选择标记。N 切换司南，Esc 打开菜单。</p>
  ${gifts.map(x=>'<p><b>'+x+'</b>　'+giftGuide[x]+'</p>').join('')}${btn('back','返回')}`)
  const formal=!s||s.arena
  const moveHelp=`地面默认每秒 ${NORMAL_SPEED} 米，御水按住 ${esc(conf.bindings.shift?.toUpperCase()||'Shift')} 持续加速，松开恢复。其他天赋轻按位移，水中按住加速游泳。轻点 ${esc(conf.bindings.q?.toUpperCase()||'Q')} 也可位移，按住则减速观察，视野从 40 米扩大到 64 米，墙壁依然遮挡视线`
  show(`<h2>山海行旅指南</h2><p>W 前进，A / D 转向，S 掉头，Tab 切换操控方式。空格上升，C 下降或下潜。${formal?moveHelp+'。F 天赋身法，R 阵营技能，T 查看天赋和用法':speedHelp}。Z 切换视角，X 俯瞰。Alt 释放鼠标。</p>
 <p>常规局的任务数是逃方人数加 2，完成一项就补一项。追方能看到全部当前任务点。逃方共享在场队友周围 ${JOB_REACH} 米的任务，分头探路能发现更多。接货或跑完路线第一站后，下一站会持续显示。没有可做任务时，沿小地图金色弧线指示的方向探索。</p>
 <p>点地图上的数字或右侧「列表」追踪任务，金色数字是导航目标。逃跑者靠近青色任务光圈，按住 E，符文题按 1～3。多个光圈重叠时优先做圈内已追踪的任务，松开 E 再按可切换。靠近被封印的队友时，重新按住 E 优先救援。施法会中断交互。</p>
 <p><b>解封</b>　首封 60 秒、二封 120 秒，到时自动重生。进入撤离也会解封。按 G 求救，队友救援和自救共用进度。按住 E 的最后一名队友松手时，协救部分保留七成。</p>
 <p><b>自救</b>　看墨环，每拍按一次 1、2 或 3，首封答对 12 次、二封 20 次即可独自脱困。每拍 1.5 秒，只剩一名逃跑者时每拍 1 秒。漏按只损失这一拍。按错会让封印和下一题都延后 2 秒，每次封印最多加 6 秒。自动解封更快或一样快时免加时。</p>
 <p>小地图通常显示对手角色的位置，当前半径内为红点，超出后在边缘用红箭头指方向，AI 对手同样显示。纸替本体、藏器伪装和隐墨中的对手不显示。M 图受视野限制，追方能发现 ${HUNTER_RADAR} 米内的目标，逃方为 40 米，观察时 64 米，纸替为 24 米。墙体和楼层会挡住视线。实心红点表示当前发现，丢失目标后，空心环在原地停留 2 秒。双方场景视野为 40 米，观察时 64 米，纸替为 24 米。</p>
 <p>抓捕者自动抓取球内最近一人，地面半径 ${GROUND_RADIUS} 米，腾空后 ${AIR_RADIUS} 米。成功后冷却 5 秒。三次被捕即淘汰。</p>
 <p>长廊、桥头、民居、楼阁和水下古道都有符。小地图 100 米内亮点，40 米内显示符字。绿边可收，红边「毁」碰触摧毁，金边双方可用。每种待触发符全队共用一张，重复不捡。谁先满足条件谁使用，触发后全队扣除。撤离阶段重新收集。</p>
 <p>轻身符和疾猎符在 35 米内遇敌自动加速 5 秒，分别加 ${hastePercent(false)} 和 ${hastePercent(true)}。护身符挡一次抓捕并保护 2 秒。回元符让下次抓捕免冷却，遇到护身符则两符抵消，照常抓获并冷却 5 秒。</p>
 <p>隐墨符拾取即隐去全队在敌方地图上的标记 15 秒，近处仍能看见角色。封灵符拾取即定住敌方全员 ${BIND_SECONDS} 秒。赛前练习保留照影符。</p><p>M 开关世界图，N 切换小地图和司南。小地图平时显示半径 200 米，近身追逃时缩到 90 米，按住 ${esc((conf.bindings.y||"y").toUpperCase())} 查看 400 米，松开恢复，G 标记，T 技能说明，Esc 菜单。抓捕者在 ${PURSUIT_RANGE} 米内追逐无遮挡、无保护的目标时，移速乘 ${PURSUIT_RATE}。化影与弹射抓捕半径 3 米，风冲 4 米，御水深潜 5 米。最终阶段到门墙正面任一印台站满 3 秒，提前离开或换印保留 70% 进度。金光接引后可离开，躲过追捕 2 秒即可撤离。</p>
 ${gifts.map((x,i)=>'<p><b>'+x+'</b>　'+(formal?'逃 · '+talentGuide(i,false,conf.bindings)+'<br>抓 · '+talentGuide(i,true,conf.bindings):giftGuide[x])+'</p>').join('')}${btn('back','返回')}`)}
 function close(){dialog=bind='';if(!s)home();else{show('');last='';refresh()}}
 function menu(){
  dialog='menu';b.stop()
  if(exploring(s))return show(`<small>房间 ${code} · ${s.ps.length} / 9 人</small><h2>联机自由探索</h2>
  ${btn('back','继续同游',true)+btn('invite','复制邀请')+btn('settings','设置')+btn('guide','指南')+btn('quit','退出房间')}`)
  show(`<h2>对局菜单</h2>${btn('back','继续',true)+btn('settings','设置')+btn('guide','指南')+btn('layout','移动面板')+(owner===id?btn('pause',s.pause?'恢复':'暂停')+btn('end','结束本局'):'')+btn('quit','退出房间')}`)}
 function admin(cmd){if(id!==owner)return;if(host===id)manage(cmd);else link.send({admin:cmd},host)}
 function map(relay=false){
  dialog=relay?'relay':'map';b.stop()
  if(relay){
   show(`<h2>移阵　<small>选择驿点 · 站定 2.2 秒，落地 1 秒后可抓</small></h2>
   <div class="worldMap"><canvas width="900" height="680" id="landMap"></canvas></div>
   ${gates.map((a,i)=>relayAllowed(s,a)?btn('relay:'+i,a.name+'　'+Math.round(dist(me(),a))+' 米'):'').join('')}${btn('back','取消')}`,'paper atlasInk')
   drawMap();return
  }
  const hint=instantTravel(s)?'点击地点瞬移':s.phase==='常规'?'点编号追踪 · '+(subject()?.h?'全图任务点':'虚线圈内共享任务'):'点击地点标记 · 站在阵内可传送'
  show(`<h2>山海图　<small>${hint} · ${esc((conf.bindings.m||'m').toUpperCase())} 关闭</small></h2>
  <div class="worldMap"><canvas width="900" height="680" id="landMap"></canvas></div>
  ${gates.map((g,i)=>openGate(s,g)?btn('gate:'+i,g.name):'').join('')}${btn('back','返回')}`,'paper atlasInk')
  drawMap()
 }
 function drawMap(){
  const c=$('landMap'),p=subject();if(!c||!p)return
  mapDots(c,s,p,false,p===me()&&!p.h?p.tracked:viewTrack)
  c.onclick=e=>{
   const a={x:(e.offsetX/c.clientWidth*900-450)*limitX/420,z:(e.offsetY/c.clientHeight*680-340)*limitZ/320}
   if(dialog==='relay'){
    const i=gates.findIndex(g=>Math.hypot(a.x-g.x,a.z-g.z)<24&&relayAllowed(s,g))
    if(i>=0)action('relay:'+i)
    return
   }
   const uid=mapJobAt(c,e)
   if(uid!=null){action('track:'+uid);close();return}
   const i=spots.map((x,i)=>({i,d:Math.hypot(a.x-x.x,a.z-x.z)})).sort((x,y)=>x.d-y.d)[0].i
   if(p.body)return tell('请先收回纸替')
   if(instantTravel(s))command('jump',i);else command('mark',{spot:i,kind:0})
   close()
  }
 }
 function tourBoard(p){
  const friends=s.ps.filter(a=>a.id!==id)
  const mark=s.marks.at(-1)
  return `<div id="bar" class="hudbox">自由探索　${code} · ${s.ps.length}/9　${btn('invite','复制邀请')}</div>
   <div id="party" class="hudbox">${esc(p.name)} · ${gifts[p.g]}　${btn('menu','☰')}<br>
   ${btn('map','M 山海图')+btn('nav',mini?'N 司南':'N 小地图')+btn('town','回村')}
   ${friends.map(a=>`<div class="travelMate">${esc(a.name)} · ${gifts[a.g]}<br>${Math.round(dist(a,p))} 米　${btn('visit:'+a.id,'会合')}</div>`).join('')}</div>
   <div id="callout">${mark?esc(mark.id)+' · '+esc(mark.label)+'　'+Math.round(dist(p,mark))+' 米':''}</div>
   <div id="actionsInk" class="hudbox">
   ${help?`<div class="tourTip">${giftGuide[gifts[p.g]]}</div>`:''}
   ${gifts.map((g,i)=>btn('gift:'+i,g,i===p.g)).join('')+btn('help','T 说明')}<br>
   Q 天赋　E 交互　G 标记　Esc 菜单</div>`
 }
 function refresh(){
  if(!s||tutor.active)return
  const p=me(),q=subject(),key=s.phase+'-'+(p?.out||'')+'-'+!!s.pause+'-'+(owner===id&&(s.pause||s.phase==='结算'))
  const changed=last!==key
  if(changed){
   last=key;dialog='';cancelCommands();b.stop();show('');board.innerHTML=''
   if(s.phase==='练习')viewTrack=0
   if(!instantTravel(s))audio.bell()
   if(s.phase==='常规')b.view.dist=5.6
   if(arena(s))blinkSerial=0
   lastBell=0
  }
  if(dialog){if(dialog==='map'||dialog==='relay')drawMap();return}
  document.body.classList.toggle('inkLive',playing(s))
  $('inkRadar').hidden=!mini||!playing(s);$('sinan').style.visibility=mini?'hidden':''
  if(s.pause){
   if(changed)show('<h2>对局暂停</h2><p id="time"></p>'+(owner===id?btn('pause','继续游戏'):''),'paper')
  }else if(s.phase==='结算'){
   if(changed){
    const result=rankings(s),personal=result.find(a=>a.id===id)
    show(`<small>山 河 录　 /　${s.red} · ${s.green}</small><h2>${s.win}${s.abort||s.win==='平局'?'':'胜'}</h2>
    ${s.practiceSeed?`<p>种子 ${s.practiceSeed}　·　${s.hard?'困难':'正常'}　·　抓获 ${p.hunts} 次　·　撤离 ${s.ps.filter(a=>a.out==='撤离').length} / ${s.n} 人</p>`:''}
    ${personal?chart(personal):''}
    ${result.map(a=>`<div class="seat">${esc(a.name)} ${a.ai?'AI':''} · ${team(a)} · ${gifts[a.g]}　${a.style}型 ${a.out||''}<span>${!s.abort&&result.find(x=>x.h===a.h)===a?'MVP　':''}${a.total} 分 · ${a.total>=85?'S':a.total>=70?'A':a.total>=55?'B':a.total>=40?'C':'D'}</span></div>`).join('')}
    ${logs.enabled&&host===id&&logs.count?btn('balanceSave','导出对局记录 · '+logs.count):''}
    ${s.practiceSeed?btn('huntAgain','同种子再战',true):''}${owner===id?btn('again','返回大厅',!s.practiceSeed):'等待房主返回大厅'}${btn('quit','退出')}`)
   }
  }else if(s.phase==='身份'&&changed)show('<small>本 局 身 份</small><h1>'+(p?team(p):'观战')+'</h1><p>'+(p?.h?'循墨追踪，封印逃跑者':'共赴山河，完成任务并撤离')+'</p>','reveal '+(p?.h?'red':''))
  else if(s.phase==='阵容'&&changed)show('<h2>山河对阵</h2>'+s.ps.map(a=>'<div class="seat">'+esc(a.name)+(a.ai?' · AI':'')+'<span>'+team(a)+' · '+gifts[a.g]+'</span></div>').join(''))
  else if(s.phase==='倒数')show('<h1>'+Math.ceil(s.left)+'</h1>','countdown')
  else if(s.phase==='选角'){
   const hash=s.ps.map(a=>a.ready+':'+a.g).join()
   if(changed||screen.dataset.hash!==hash){
    screen.dataset.hash=hash
    show(`<small>选择天赋　·　<span id="time"></span></small><h2>${p?.ready?'天赋已选 · 等待队友':s.retry?'天赋冲突 · 请重选':'选择你的天赋'}</h2>
    ${talentCards(!!p?.h,p?.g,conf.bindings)}
    ${s.practiceSeed?'逃生 AI　'+s.ps.filter(a=>!a.h).map(a=>gifts[a.g]).join('　')+'　·　种子 '+s.practiceSeed:s.ps.filter(a=>a.h===p?.h).map(a=>esc(a.name)+' · '+(a.ai?'AI 自动搭配':a.ready?gifts[a.g]:'待选')).join('　')}`,'paper wideInk')
   }
  }else if(playing(s)&&q){
   if(arena(s)&&!s.pause){
    for(const e of skillView(s,q).effects)if(e.id>lastBell&&['门铃','铃响','拆铃'].includes(e.kind)){
     lastBell=e.id
     if(e.kind==='拆铃')audio.paper()
     else audio.bell()
    }
   }
   const jobs=visibleJobs(s,q).slice().sort((a,b)=>a.slot-b.slot),tracked=q===p&&!q.h?p.tracked:viewTrack
   const search=searchBearing(s,q)
   const selected=jobs.find(a=>a.uid===tracked)
   const focus=q===p?interactionTarget(s,p):null
   const useKey=(conf.bindings.e||'e').toUpperCase()
   const alley=q===p&&!focus?townHint(s,p,useKey):''
   const practiceHelp=['青窗 · 按 '+esc(useKey)+' 翻越<br>逃方 0.42 秒，追方 0.78 秒',q.h?'绛帘 · 靠近后按 '+esc(useKey)+' 击破':'绛帘 · 穿过后按 '+esc(useKey)+' 封路 6 秒','灯廊 · 两端木梯可上楼<br>金色缺口可跳下']
   const rescue=focus?.seal?focus:null
   const j=rescue?null:focus||mapGoal(jobs,q,tracked)
   const d=guided(q)?null:visibleDoors(s,q).slice().sort((a,b)=>dist(a,q)-dist(b,q))[0]
   const target=d?nearestPad(d,q):rescue||j||s.ps.find(a=>a.h===q.h&&a.seal)
   const prep=s.phase==='练习',run=s.phase==='撤离'
   const escaped=run?s.ps.filter(a=>a.out==='撤离').length:0
   let required=0
   if(run)while(required<s.n&&verdict(s,required)!=='逃跑方')required++
   const danger=arena(s)?dangerNear(s,q)?15:Infinity:Math.min(...s.ps.filter(a=>a.h&&!a.out).map(a=>dist(q,a)))
   board.style.boxShadow=!q.h&&danger<30?'inset 0 0 '+(80-danger*2)+'px #75241caa':''
   const event=s.events.find(e=>s.t<e.t&&e.t-s.t<=5)
   const warning=run?([120,60].find(v=>s.left>v&&s.left-v<=5)):null
   const pauseHint=q.frozen?'定身 '+q.frozen.toFixed(1)+' 秒':s.noticeTime?s.notice:prep&&s.practiceHit&&s.t-s.practiceHit.t<1.8?s.practiceHit.who+' 抓到 '+s.practiceHit.target:q.reveal?'已被照影 '+Math.ceil(q.reveal)+' 秒':q.alert?'你已被标记':warning?'传送阵即将关闭':s.locked?s.locked+'胜局已定':s.effect||(event&&s.phase==='常规'?event.title+' 即将发生':'')
   const status=charmStatus(q)
   const effects=[+q.h,+!q.h].flatMap(i=>{
    const side=i===+q.h?'我方':'敌方'
    return [s.mist?.[i]?side+'隐墨 '+Math.ceil(s.mist[i])+'s':'',s.bind?.[i]&&i!==+q.h?side+'定身 '+Math.ceil(s.bind[i])+'s':'']
   }).filter(Boolean).join('　')
   const remaining=t=>(Math.ceil((t-q.exit)*10-1e-8)/10).toFixed(1)
   const exitHint=!(run||prep)||q.h?'':guided(q)?'金光接引 · 可离开　'+remaining(EXIT_SECONDS)+' 秒':q.exitDoor?'开启灵门　'+remaining(OPEN_SECONDS)+' 秒':''
   const exitInfo=q.h?'守住正面双印 · 屏风挡抓取':guided(q)?'已开门 · 自由移动躲避追捕':q.exitDoor?'离印或换边保留 70% 进度':q.exit?'已保留 '+q.exit.toFixed(1)+' 秒 · 回到任一印台继续':'到墙前任一印台站 3 秒 · 接引 2 秒'

   const markup=exploring(s)?tourBoard(q):`<div id="bar" class="hudbox"><meter min="0" max="${s.limit}" value="${s.red}"></meter>　${s.phase}　${clock(s.left)}　<meter min="0" max="${s.target}" value="${s.green}"></meter></div>
    <div id="callout">${effects?effects+'　':''}${esc(pauseHint)}${q.immune?'　保护 '+Math.ceil(q.immune)+'s':''}${q.jump?'　传送 '+Math.ceil(q.jump.time):''}${exitHint?'　'+exitHint:''}</div>
    <div id="party" class="hudbox">${team(q)} · ${gifts[q.g]}　${btn('guide','?')}${btn('menu','☰')}<br>${s.ps.filter(a=>a.h===q.h).map(a=>esc(a.name)+(a.ai?' · AI':'')+'　'+(a.out|| (a.seal?'解封 '+sealPercent(a)+'% · 最快 '+Math.ceil(soloTime(s,a)-1e-8)+' 秒':a.away?'离线':gifts[a.g]))).join('<br>')}<br>${btn('map','M 山海图')}${btn('nav','N')}<br><small>${fps} FPS　${migration?'恢复中 '+Math.ceil(Math.max(0,migration-performance.now())/1000)+'s':link?'联机':'本地'}</small></div>
    <div id="quests" class="hudbox">${prep?q.alley!=null?practiceHelp[q.alley]:q.gateView===q.warp?(q.h?'守住手印 · 屏风挡抓取':'向前走进印台 · 站满 3 秒<br>金光接引后可离开，再等 2 秒'):'赛前练习 · 可换阵营<br>点「练开门」前往双印门<br>准备后选角，AI 加入正式阵容':run?'已撤离 '+escaped+' / '+s.n+' 人<br>逃跑方需 '+required+' 人撤离获胜<p>'+exitInfo+'</p>':(q.h?'情报':'任务')+'　'+btn('more',showAll?'收起':'列表')+'<br>抓 '+s.red+' / '+s.limit+'　逃 '+s.green+' / '+s.target}
    ${s.phase==='常规'?'<div class="jobIntel">'+(q.h?'全图任务':'团队共享 · '+JOB_REACH+' 米')+'　'+jobs.length+' 处</div>':''}
    ${target&&!(prep&&q.alley!=null)?`<h3>${d?'撤离 · '+d.name:(j?.slot?'<b class="jobNumber">'+j.slot+'</b> ':'')+esc(target.title||'救援')}</h3>${direction(q,target)}　${esc(target.name||'')}`:''}
    ${search?'<p>向'+compass(search)+'探索，留意小地图金弧</p>':''}
    ${s.practiceSeed?'<p>抓获 '+q.hunts+' 次　·　种子 '+s.practiceSeed+'</p>'+(run&&!d?'灵门位置即将公开':''):''}
    ${rescue?'<p>按住 '+esc(useKey)+' 救援 · 合计 '+sealPercent(rescue)+'%</p>':''}
    ${j&&!q.h?'<p>'+j.need+' 人 · '+j.points+' 分 · '+Math.floor(j.progress*100)+'%<br>'+jobHint(j,q)+'</p>':''}
    ${focus&&selected&&selected!==focus?'<p>追踪 · '+esc(selected.title)+'　'+direction(q,selected)+'</p>':''}
    ${showAll?'<div class="jobList">'+jobs.map(a=>btn('track:'+a.uid,'<b>'+a.slot+'</b> '+esc(q.h?a.name||a.title:a.title)+' <span>'+Math.round(dist(q,a))+'m</span>',a.uid===tracked)).join('')+'</div>':''}
    ${help?'<p>'+(arena(s)?talentGuide(q.g,q.h,conf.bindings):giftGuide[gifts[q.g]])+'</p>':''}${btn('help','T 技能说明')}</div>
    <div id="actionsInk" class="hudbox">
    ${p?.seal?sealPanel(s,p,conf.bindings.g||'g'):
    p?.out||!p?'观战 · '+esc(q.name)+' '+btn('watch','下一位'):`
    ${prep?'<div>'+gifts.map((g,i)=>btn('gift:'+i,g,i===p.g)).join('')+btn('rolePractice',team(p)+' ⇄')+btn('free','冷却 '+(p.free?'关':'开'))+btn('town','回村')+btn('gatePractice','练开门')+btn('alleyPractice',['练翻窗','练屏风','练外廊'][((p.alley??-1)+1)%3])+btn('finish',p.ready?'已准备':'练习完毕',true)+'</div>':''}
    ${alley?'<div class="alleyHint">'+esc(alley)+'</div>':''}
    ${focus?.code?'依次按 '+focus.code.split('').join(' · ')+'　已完成 '+Math.round(focus.code.length*focus.progress)+' / '+focus.code.length+'<br>':''}
    ${status?'<div class="charmStatus">'+status+'</div>':''}
    ${p.pursuing?'追逐 ×'+pursuitRate(p).toFixed(p.haste?2:1)+'　':''}${p.h?'自动抓捕 · '+radius(p)+' m　'+(p.cd?Math.ceil(p.cd)+'s':canCatch(p)?'就绪':'暂停'):''}
    ${arena(s)?talentHud(s,p,conf.bindings):'Q '+gifts[q.g]+' '+b.status()+'　E 交互　G 标记　Esc 菜单'}
    ${!p.body&&gates.some(g=>dist(p,g)<6)?btn('map',p.gateCd?'传送冷却 '+Math.ceil(p.gateCd):'传送阵'):''}`}</div>`
   const t=document.createElement('template');t.innerHTML=markup
   for(const el of t.content.children){
    const old=$(el.id)
    if(!old)board.append(el.cloneNode(true))
    else if(old.innerHTML!==el.innerHTML&&!old.matches(':active'))old.innerHTML=el.innerHTML
    if(conf.hud[el.id])Object.assign($(el.id).style,conf.hud[el.id])
   }
  }
  if($('time'))$('time').textContent=clock(s.pause||s.left)
 }
 function action(a){
  if(a==='lessonSolo'&&tutor.field)hunting=me().h
  if(tutor.action(a))return
  if(a==='lessonSolo')a='solo'
  const [k,x]=a.split(':'),n=+x
  if(k==='explore')exploreMenu()
  if(k==='tourCreate'||k==='tourJoin')join(k==='tourCreate',true)
  if(k==='visit')command('visit',x)
  if(k==='original'){location.hash='original';location.reload()}
  if(k==='solo'){id=host=owner='旅人';ids=[id];code='';roles={};ready={};lobby()}
  if(!s&&!code&&!link){
   if(k==='side'){hunting=x==='hunt';lobby()}
   if(k==='newSeed'){huntSeed=freshSeed();lobby()}
   if(k==='huntLogs'){logs.toggle();lobby()}
  }
  if(k==='huntAgain'&&s?.practiceSeed&&s.phase==='结算'&&!link){reset();newGame()}
  if(k==='create'||k==='join')enter(k)
  if(k==='gojoin'||k==='gocreate')join(k==='gocreate')
  if(k==='rejoin'&&lastJoin&&!link)join(lastJoin.create,lastJoin.tour,lastJoin)
  if(k==='editJoin'&&lastJoin&&!link){
   if(lastJoin.tour)exploreMenu();else enter(lastJoin.create?'create':'join')
   if($('roomNumber'))$('roomNumber').value=lastJoin.code
  }
  if(k==='guide')guide()
  if(k==='diagnostics')downloadDiagnostics()
  if(k==='settings')settings()
  if(k==='skin'&&!legacyArt&&skinOptions.some(s=>s.id===x)){
   commit(s=>{s.settings.skin=x},{silent:true})
   settings()
  }
  if(k==='balance'&&!s)records()
  if(k==='balanceToggle'&&!s){logs.toggle();records()}
  if(k==='balanceSave')logs.download()
  if(k==='balanceClear'&&!s&&confirm('清空这台设备的全部对局记录？')){
   if(!logs.clear())tell('浏览器无法清空记录')
   records()
  }
  if(k==='safe'){conf.safe=!conf.safe;save();settings()}
  if(k==='sound'){
   conf.volume=!conf.volume;audio.configure(conf);setInkMotionDisabled(conf.reduceMotion);audio.setEnabled(conf.volume)
   if(conf.volume)audio.unlock()
   save();settings()
  }
  if(k==='bind'){bind=x;settings()}
  if(k==='reset'){
   bind='';conf={...initial,bindings:{},hud:{}};save();keys();b.quality(conf.q)
   audio.configure(conf);setInkMotionDisabled(conf.reduceMotion);audio.setEnabled(conf.volume);audio.unlock();settings()
  }
  if(k==='layout'){close();editing=true;tell('拖动面板 · 滚轮调整大小 · Shift 滚轮调整透明度 · Esc 完成')}
  if(k==='back')close()
  if(k==='menu')menu()
  if(k==='quit'){logs.finish(null);link?.close();location.replace(location.href.split('?')[0]);location.reload();return}
  if(k==='invite'){
   const url=location.origin+location.pathname+'?room='+code+(exploring(s)?'&explore=1':'')
   const message=localOnly?'已复制本机链接，仅限这台电脑使用':authority?.lan?'已复制局域网邀请，请让朋友连接同一网络':'邀请链接已复制'
   const label=localOnly?'仅本机可用，不可发给其他设备':authority?.lan?'局域网邀请链接，复制后发给同一网络的朋友':'邀请链接'
   if(!navigator.clipboard)prompt(label,url)
   else navigator.clipboard.writeText(url).then(()=>tell(message)).catch(()=>prompt(label,url))
  }
  if(k==='role'||k==='prepare'){
   if(!link.ready(owner))return tell('正在连接房主，请稍后准备')
   const value=k==='role'?!roles[id]:!ready[id]
   if(id!==owner)link.send({action:k,value},owner)
   else {if(k==='role'){roles[id]=value;ready[id]=false}else ready[id]=value;sync();lobby()}
  }
  if(k==='start'){
   if(!link&&!code&&hunting){
    if(s)return
    const field=$('huntSeed')
    if(!Number.isInteger(field.valueAsNumber)||!field.validity.valid)return tell('请输入 1 至 999999 的整数种子')
    huntSeed=field.valueAsNumber
    const picked=lineup.slice(0,runnerCount).filter(g=>g!=null)
    if(picked.length!==new Set(picked).size)return tell('墨灵天赋不能重复，也可以选择随机')
    admin('start');return
   }
   const issue=teamError(ids.length,ids.filter(x=>roles[x]).length,link?ai:soloOpponents,link?runnerBots:runnerMates)
   if(issue)return tell(issue)
   if(ids.some(x=>x!==id&&(!link.ready(x)||!ready[x])))return tell('等待队友连接并准备')
   if(link)link.start({ai,runnerBots,hard,roles,host,backup});else admin('start')
  }
  if(k==='end'&&confirm('确定提前结束本局？'))admin('end')
  if(k==='again')admin('end')
  if(k==='pause'){dialog='';admin(k);last=''}
  if(k==='finish')command('ready')
  if(k==='gift')command('choose',n)
  if(k==='free')command('free')
  if(k==='rolePractice')command('switch')
  if(k==='town'||k==='gatePractice'||k==='alleyPractice'){
   if(me()?.body)return tell('请先收回纸替，再切换练习地点')
   if(k==='town')command('jump',spots.findIndex(a=>a.id==='town'))
   else command(k)
  }
  if(k==='map')map()
  if(k==='gate'){if(me()?.body)return tell('请先收回纸替');command('jump',instantTravel(s)?spots.indexOf(gates[n]):n);close()}
  if(k==='relay'&&dialog==='relay'){command('talent',n);close()}
  if(k==='track'){
   const p=me()
   if(p&&!p.out&&!p.h)command('track',n)
   else viewTrack=n
   refresh()
  }
  if(k==='more')showAll=!showAll
  if(k==='help')help=!help
  if(k==='watch')watch++
  if(k==='nav'){mini=!mini;refresh()}
  if(k==='mark'){command('mark',{kind:n});close()}
 }
 root.onclick=e=>{const a=e.target.closest('[data-do]');if(a&&!editing)action(a.dataset.do)}
 $('sinan').onclick=()=>action('nav')
 $('inkRadar').onclick=e=>{
  const uid=mapJobAt($('inkRadar'),e)
  if(uid!=null&&s?.phase==='常规')action('track:'+uid)
  else action('nav')
 }
 function adjust(a){
  const id=a.id
  if(!Object.hasOwn(looks,id)&&!Object.hasOwn(levels,id))return false
  conf[id]=a.valueAsNumber
  a.nextElementSibling.value=levelText(id,conf[id])
  if(Object.hasOwn(levels,id))audio.configure(conf)
  return true
 }
 root.oninput=e=>{adjust(e.target)}
 root.onchange=e=>{
  const a=e.target,x=a.value
  if(adjust(a)){save();return}
  if(a.id==='invertY'||a.id==='reduceMotion'){conf[a.id]=a.checked;setInkMotionDisabled(conf.reduceMotion);save();return}
  if(a.id==='q'){conf.q=['low','low','auto','high'][a.selectedIndex];b.quality(conf.q);audio.configure(conf);save();return}
  if(a.id==='fps'){conf.fps=+x;save();return}
  if(!code&&!link&&!s&&(a.id==='allies'||a.id==='bots'&&!hunting)){
   if(a.id==='bots')soloOpponents=+x
   else if(hunting)hunterMates=+x
   else runnerMates=+x
   screen.querySelector('.teamPreview').innerHTML=teamPreview(true)
   return
  }
  if(!code&&!link&&!s&&hunting){
   if(a.id==='bots'){runnerCount=+x;soloLobby();return}
   if(/^runner[0-2]$/.test(a.id)){lineup[+a.id.at(-1)]=gifts.includes(x)?gifts.indexOf(x):null;return}
   if(a.id==='huntSeed'){if(a.validity.valid&&Number.isInteger(a.valueAsNumber))huntSeed=a.valueAsNumber;return}
  }
  if(a.id==='bots')ai=+x
  if(a.id==='runnerBots')runnerBots=+x
  if(a.id==='level')hard=x==='困难'
  if(code&&id===owner&&['bots','runnerBots'].includes(a.id))lobby()
  if(a.id==='machine'){host=x;if(backup===host)backup='';lobby()}
  if(a.id==='spare')backup=x==='无'?'':x
  save();if(code&&id===owner&&!exploring(s))sync()
 }
 let drag=null
 board.onpointerdown=e=>{
  const el=e.target.closest('.hudbox');if(!editing||!el)return
  const r=el.getBoundingClientRect();drag={el,x:e.clientX-r.left,y:e.clientY-r.top};board.setPointerCapture(e.pointerId)
 }
 board.onpointermove=e=>{
  if(!drag)return
  const el=drag.el;Object.assign(el.style,{left:e.clientX-drag.x+'px',top:e.clientY-drag.y+'px',bottom:'auto',right:'auto',transform:'none'})
 }
 board.onpointerup=()=>{if(drag){const el=drag.el;conf.hud[el.id]=Object.fromEntries(['left','top','right','bottom','transform','scale','opacity'].map(k=>[k,el.style[k]]));save();drag=null}}
 board.onwheel=e=>{const el=e.target.closest('.hudbox');if(!editing||!el)return;const k=e.shiftKey?'opacity':'scale';el.style[k]=Math.max(.4,Math.min(e.shiftKey?1:1.6,(+el.style[k]||1)-Math.sign(e.deltaY)*.1));(conf.hud[el.id]??={})[k]=el.style[k];save()}
 function input(e){
  const down=e.type==='keydown',k=commandKeys.action(e,down&&answering(e)?e.key:key(e))
  const stop=()=>{e.stopImmediatePropagation();e.preventDefault()}
  if(tutor.active){
   if(tutor.panel&&e.key!=='Escape'&&!(tutor.sheet&&(['t','m','1','2','3','4'].includes(k)))){e.stopImmediatePropagation();return}
   if(tutor.key(k==='shift'&&me()?.g!==2&&!b.actor?.swim?'q':k,down,e.repeat))stop()
   return
  }
  if(bind&&down){
   stop();if(e.repeat||e.isComposing)return
   const x=e.key.toLowerCase()
   if(k!=='escape'){
    if(['1','2','3'].includes(x))return tell('数字 1、2、3 用于墨纹和自救，请换一个键')
    if(('w a s d q r f b e g z x c m n y t shift tab alt j h p o'.split(' ').includes(k)||k===' ')&&k!==bind||mapped[x]&&mapped[x]!==bind)return tell('按键冲突')
    conf.bindings[bind]=x;save();keys()
   }
   bind='';settings();return
  }
  if(down&&k==='escape'&&(s||dialog)){
   if(b.target)return
   stop();if(e.repeat)return
   if(editing){editing=false;return}
   if(dialog)close();else if(playing(s)&&!s.pause)menu()
   return
  }
  // The map is modal, so handle its own shortcut before blocking gameplay.
  if(dialog==='map'&&k==='m'){
   stop()
   if(down&&!e.repeat&&!e.isComposing)close()
   return
  }
  if(!s||dialog||!playing(s)||s.pause||editing){e.stopImmediatePropagation();return}
  // Movement stays with scene.js. Consume a command once and discard orphan
  // releases after a menu, a lost pointer lock or a background transition.
  if(['e','g','m','n','y','t','1','2','3','q','f','b','r'].includes(k)&&!commandKeys.accept(e,k)){
   if(arena(s)&&k==='f'&&me()?.g!==4)return
   // Skills can be rebound to a modifier with two physical keys. Forward
   // both edges so the scene pairs the last keyup with the right keydown.
   if(arena(s)||!['e','q','f','b','r'].includes(k))stop()
   return
  }
  if(k==='y'){stop();wideMap=down;return}
  if(!down&&k==='e'&&using){using=false;command('use',false)}
  if(!down&&k==='g'){
   if(!markTimer){stop();return}
   clearTimeout(markTimer);markTimer=0
  }
  const p=me()
  if(down&&!e.repeat&&['m','n','t'].includes(k)){stop();action(({m:'map',n:'nav',t:'help'})[k]);return}
  if(!p||p.out){stop();if(down&&k==='tab'&&!e.repeat)watch++;return}
  if(p.seal){
   stop()
   if(!down||e.repeat)return
   if(k==='g')command('mark')
   // Never apply a key meant for the visible digit to a newer host beat.
   if(['1','2','3'].includes(k)&&runeOpen(p)&&Number($('sealBeat')?.dataset.runeId)===p.runeId){
    command('rune',{id:p.runeId,key:+k})
    if(host===id)refresh()
   }
   return
  }
  if(['h','p','o','j','m','n','t'].includes(k)){stop();return}
  if(k==='v'||p.frozen||migration){stop();return}
  if(arena(s)&&k==='q'){
   stop()
   if(down){
    scanTimer=setTimeout(()=>{scanTimer=0;scanning=true;command('focus',true)},220)
   }else if(scanTimer){
    clearTimeout(scanTimer);scanTimer=0;command('dash')
   }else if(scanning){
    scanning=false;command('focus',false)
   }
   return
  }
  // Water uses held movement across land, air and water. Q still issues a discrete dash.
  if(arena(s)&&k==='shift'){
   if(p.g===2||!commandKeys.accept(e,k))return
   if(!down&&foldHeld){foldHeld=false;command('foldRelease')}
   else if(down&&!b.actor?.swim&&!b.actor?.fly&&!b.actor?.shading){
    if(p.g===4){foldHeld=true;command('foldStart')}
    else command('dash')
   }
   return
  }
  if(arena(s)&&k==='f'&&p.g!==4){
   if(p.body||p.cast||p.burst||p.pull||p.disguise||guided(p))stop()
   return
  }
  if(arena(s)&&['r','f','b','e'].includes(k)){
   stop()
   if(!down||e.repeat)return
   if(k==='e'){using=true;command('use',true)}
   if(k==='f')command('anchor')
   if(k==='r'){
    if(p.h&&p.g===4&&!p.skillCd&&!p.cast&&!p.jump&&!p.burst&&!(s.phase==='撤离'&&s.left<=60))map(true)
    else command('talent')
   }
   return
  }
  if(k==='g'){
   stop()
   if(down)markTimer=setTimeout(()=>{
    markTimer=0
    if(!movable()||dialog||me()?.seal)return
    dialog='mark';b.stop()
    show(markLabels(s).map((x,i)=>btn('mark:'+i,x)).join('')+btn('back','返回'))
   },350)
   else if(clickTimer){clearTimeout(clickTimer);clickTimer=0;command('mark',{kind:1})}
   else clickTimer=setTimeout(()=>{clickTimer=0;if(movable()&&!dialog)command('mark',{kind:0})},230)
   return
  }
  if(!down||e.repeat)return
  if(k==='e'){using=true;command('use',true);if(interactionTarget(s,p))stop()}
  if('123'.includes(k))command('glyph',+k)
  if(['q','f','b','r'].includes(k))command('skill')
 }
 for(const e of ['keydown','keyup'])window.addEventListener(e,input,true)
 let prev=performance.now(),sent=0,ui=0
 setInterval(()=>{
  const now=performance.now(),dt=Math.min(.5,(now-prev)/1000);prev=now
  if(!s||tutor.active)return
  if(now<migration){if(now-ui>250){ui=now;refresh()}return}
  if(migration&&host!==id){
   if(now>migration+8000)lost('备用主机同步超时，请重新进入房间')
   return
  }
  if(migration&&host===id)restoreStandby(s,Date.now())
  migration=0
  if(host===id){
   for(const p of s.ps)if(!p.ai){
    if(!ids.includes(p.id)||link&&!link.ready(p.id)){
     if(!p.away){
      p.away=Date.now()-(link?.silent(p.id)||0)
      p.use=false;p.useTarget=null;p.aim=p.sample=null
      p.attached=p.dashing=p.windRush=p.lotus=false
     }
    }else if(p.away){
     p.away=0;p.dest=p.seek=p.path=p.sample=null
     corrections.add(p.id)
    }
   }
   // Carry the fractional remainder for a fixed 40 Hz hunter practice.
   let budget=dt
   if(s.practiceSeed){
    huntTime+=dt
    budget=Math.floor((huntTime+1e-9)*40)/40
    huntTime-=budget
   }
   const maxStep=s.practiceSeed ? .025 : .05
   for(let d=budget;d>1e-9;d-=maxStep){
    const step=Math.min(maxStep,d),played=s.pause?0:Math.min(step,s.left)
    tick(s,step);hostSteps++
    if(logs.enabled)logs.observe(s,played)
   }
   if(link&&now-sent>54){sent=now;broadcast()}
  }
  if(now-ui>100){ui=now;refresh()}
 },25)
 setInterval(()=>{
  fps=frame;frame=0
  if(s&&playing(s)&&conf.safe&&!document.hidden){
   low=fps<20?low+1:0
   if(low===4)b.quality('low')
  }
 },1000)
 audio.configure(conf);setInkMotionDisabled(conf.reduceMotion);audio.setEnabled(conf.volume)
 home()
 const params=new URLSearchParams(location.search)
 if(params.has('explore'))exploreMenu()
 else if(params.has('room'))enter('join')
}
