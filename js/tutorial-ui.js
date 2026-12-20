import {act,dist,gifts,gates} from './match.js'
import {chapters,recaps,story,checkpoint,advance,answer,feedback} from './tutorial.js'
import {drills} from './tutorial-drills.js'
import {createGuide} from './tutorial-guide.js'
import {createRunLesson,runView,runFrame,selectRoute,recoverRun} from './lesson-run.js'
import {runeOpen} from './rescue.js'
import {talentGuide,talentHud} from './talent-hud.js'
import {relayAllowed} from './talents.js'
import {mapDots} from './match-view.js'
import {mapJobAt} from './map-jobs.js'
import {createHuntLesson,huntView,huntFrame} from './lesson-hunt.js'
import * as audio from './audio.js'

const $=id=>document.getElementById(id)
const numbers='一二三四五六七'
const topics=['移动与过桥','越障与破阵','小地图与任务','躲避追捕','自救与救援','自动抓捕','积分与撤离']
const school='inkLessons.v2'
const courses=(mode)=>mode==='story'?story:drills
const keyName=k=>({' ':'空格',shift:'Shift',escape:'Esc'}[k]||k.toUpperCase())
const mascot=`<svg class="inkFriend" viewBox="0 0 70 74" aria-hidden="true">
 <path fill="#729e79" d="M35 25Q34 5 57 5Q53 20 35 25"/><path fill="#d79f43" d="M35 25Q20 23 17 10Q32 9 35 25"/>
 <path d="M7 47Q9 31 30 20Q35 17 35 12Q55 28 61 41C74 75 2 77 7 47Z" fill="#173c3c" stroke="#f9d59e" stroke-width="2"/>
 <g fill="#fff8dc"><ellipse cx="27" cy="43" rx="3.4" ry="5"/><ellipse cx="45" cy="43" rx="3.4" ry="5"/></g>
 <path d="M31 52Q36 57 41 52" stroke="#ffebba" fill="none" stroke-width="2" stroke-linecap="round"/>
 <path d="M16 49h6m27 0h6" stroke="#db7861" stroke-width="3" stroke-linecap="round"/></svg>`

// Validate every saved index before it can select content. Skipping updates the
// bookmark only. Earned steps survive replay, quitting and course switching.
export function readProgress(raw,legacy){
 const state={done:[],story:null,drills:[]}
 if(raw==null&&legacy){
  // Preserve unchanged checkpoints without awarding any of the new skills.
  let old
  try{old=JSON.parse(legacy)}catch{return state}
  const migrate=([chapter,index])=>{
   if(chapter===2)return [2,[0,1,1,2][index]]
   return [chapter,[1,4,6].includes(chapter)?0:index]
  }
  const done=[]
  for(const token of Array.isArray(old?.done)?old.done:[]){
   if(typeof token!=='string'||!/^story\/(0\/[0-3]|2\/[13]|[35]\/0)$/.test(token))continue
   done.push('story/'+migrate(token.slice(6).split('/').map(Number)).join('/'))
  }
  const pos=Array.isArray(old?.story)&&old.story.every(Number.isInteger)?migrate(old.story):null
  raw=JSON.stringify({done,story:pos})
 }
 let saved
 try{saved=JSON.parse(raw)}catch{return state}
 if(!saved||typeof saved!=='object')return state
 for(const mode of ['story','drill'])courses(mode).forEach((course,i)=>{
  const pos=mode==='story'?saved.story:saved.drills?.[i]
  if(Array.isArray(pos)&&pos[0]===i&&Number.isInteger(pos[1])&&course[pos[1]]){
   if(mode==='story')state.story=pos
   else state.drills[i]=pos
  }
  course.forEach((_,j)=>{
   const name=[mode,i,j].join('/')
   if(Array.isArray(saved.done)&&saved.done.includes(name))state.done.push(name)
  })
 })
 return state
}
export function createLessons({b,board,bindings,show,btn,esc,direction,enter,leave,tell}){
 const progress=readProgress(localStorage.getItem(school),localStorage.getItem('inkLessons.v1'))
 let c=null,guide,steering,panel='',transition='',delay=0,saveWarn=false
 const completed=(mode,i,j)=>progress.done.includes([mode,i,j].join('/'))
 const count=(mode,i)=>courses(mode)[i].filter((_,j)=>completed(mode,i,j)).length
 const full=(mode,i)=>count(mode,i)===courses(mode)[i].length
 const finished=()=>story.every((_,i)=>full('story',i))
 const bind=k=>esc(keyName(bindings()[k]||k))
 const format=str=>str.replace(/\[([^\]]+)\]/g,(_,k)=>`<kbd data-key="${k}">${bind(k)}</kbd>`)
 function bookmark(pos){
  if(c.mode==='story')progress.story=pos
  else progress.drills[c.chapter]=pos
  try{localStorage.setItem(school,JSON.stringify(progress))}
  catch{if(!saveWarn){tell('浏览器无法保存进度，本次仍能继续练习');saveWarn=true}}
 }
 function homeButton(){
  const label=progress.story?'续学 · 第'+numbers[progress.story[0]]+'章':finished()?'重温七章':'初次推荐'
  return btn('tutorial',`新手教程 <em>${label}</em>`,!finished())
 }
 function training(){
  show(`<small>竞技天赋　/　随时重练</small><h2>天赋训练场</h2><p>每系三步。先练 Q 位移，再分别用逃方和抓方的 R。按 Esc 可直接选招。</p>
   <div class="talentList">${drills.map((course,i)=>btn('drill:'+i,
    `<b>${gifts[i]}</b><span>${course.map(x=>x.title).join(' · ')}</span><em>${full('drill',i)?'已掌握':count('drill',i)+' / '+course.length}</em>`)).join('')}</div>
   <footer>${btn('back','返回首页')}</footer>`)
 }
 function fieldMenu(){
  if(c)quit()
  const course=(id,role,name,setup,steps)=>btn('fieldStart:'+id,
   '<span class="fieldRole">'+role+'</span><span><b>'+name+'</b><small>'+setup+'</small><span>'+steps+'</span></span><i aria-hidden="true">→</i>')
  show(`<small>新手教程　/　枕河镇</small><h2>实战教学</h2>
   <p>从零分打到结算。选一方，跟着地面光点和按键提示走完一局。</p>
   <div class="fieldList">
    ${course('run','逃','带队过门','御水逃方 · 和队友凑齐 20 分','选任务　·　避追捕　·　救搭档　·　选印撤离')}
    ${course('hunt','追','双印换防','御水抓方 · 追捕两人拿到 40 分','追击　·　回潮　·　等抓捕恢复　·　绕屏风守印')}
   </div>
   <p class="fieldNote">教学局缩短路线和积分目标，陪练按固定路线行动。技能和开门计时与正式局相同。</p>
   <footer>${btn('tutorial','基础教程')+btn('fieldHome','返回首页')}</footer>`,'paper lessonPaper fieldPaper')
 }
 function lessonMap(relay=false){
  const buttons=relay?gates.map((a,i)=>relayAllowed(c.s,a)?btn('lessonRelay:'+i,(i+1)+'　'+a.name,i===c.step.relay):'').join(''):''
  overlay(relay?'relay':'atlas',`<small>已暂停　/　${relay?'移阵':'山海图'}</small>
    <h2>${relay?'选一处驿点':'队伍共享视野'}</h2>
    <div class="worldMap"><canvas width="900" height="680" id="lessonMap"></canvas></div>
    <footer>${buttons+btn('lessonResume',relay?'取消':'继续练习',!relay)}</footer>`)
  const canvas=$('lessonMap')
  mapDots(canvas,c.s,c.p,false)
  if(!relay&&c.stage==='job')canvas.onclick=e=>{
   const uid=mapJobAt(canvas,e)
   if(uid!=null){resume();action('track:'+uid)}
  }
 }
 function relayTo(i){
  if(panel!=='relay'||!relayAllowed(c.s,gates[i]))return
  resume()
  act(c.s,c.p,'talent',i)
 }
 function cast(k){
  const {p,s}=c
  if(k==='r'&&p.h&&p.g===4&&!p.skillCd&&!p.cast&&!p.burst&&!p.frozen)return lessonMap(true)
  act(s,p,k==='q'?'dash':'talent')
 }
 function skills(){
  const el=$('lessonSkills')
  if(!el)return
  const {p,s}=c
  el.hidden=!!(p.seal||p.out)
  if(!el.hidden){
   const html=talentHud(s,p,bindings(),c.mode==='field'?null:c.step.keys)
   if(c.kit!==html){el.innerHTML=html;c.kit=html}
  }
 }
 function faceTarget(point){
  if(!point)return
  const {p}=c
  b.view.yaw=Math.atan2(p.x-point.x,p.z-point.z)
  b.actor.facing=b.view.yaw+Math.PI
  p.dir={x:-Math.sin(b.view.yaw),y:0,z:-Math.cos(b.view.yaw)}
 }
 function fieldHUD(){
  const v=c.hunt?huntView(c):runView(c)
  const d=dist(c.p,c.target)
  if(c.aim){faceTarget(c.target);c.aim=false}
  if(c.fieldTitle!==v.title||d<c.best-.5||v.ratio>c.peak+.02){
   c.best=d;c.peak=v.ratio;c.idle=0
  }
  c.fieldTitle=v.title
  const set=(key,html)=>{const el=$(key);if(el.innerHTML!==html)el.innerHTML=html}
  set('lessonTitle',v.title)
  set('fieldPace',v.pace)
  set('lessonText',format(v.text))
  set('lessonTarget',c.stage==='self'?'累计加时 '+c.p.runePenalty+' 秒':direction(c.p,c.target))
  if(c.stage==='self')c.displayed=c.p.runeId
  skills()
  set('lessonHint',c.idle>=8?format(v.hint):'')
  set('lessonInfo',format(v.info))
  $('lessonFill').style.transform='scaleX('+Math.min(1,v.ratio)+')'
  const choices=!c.hunt&&(c.stage==='job'?['西市','长街']:c.stage==='gate'&&c.p.exit<3?['左印','右印']:null)
  const route=choices?choices.map((name,i)=>btn('fieldRoute:'+(i+1),(i+1)+'　'+name,c.chosen===i+1)).join(''):''
  if(c.route!==route){$('fieldRoutes').innerHTML=route;c.route=route}
  return v
 }
 function fieldFrame(dt){
  const result=c.hunt?huntFrame(c,dt):runFrame(c,dt)
  if(result==='playing'){
   c.idle+=dt
   guide.draw(c.p,c.stage==='self'?null:c.target,dt,c.idle>=8)
   fieldHUD()
   return
  }
  const v=c.hunt?huntView(c):runView(c)
  const won=result==='won'
  if(won)audio.chime()
  else audio.thud()
  const score=c.hunt?v.pace:'本方 '+c.s.green+' 分　·　已撤离 '+c.s.ps.filter(p=>p.out==='撤离').length+' / 3 人'
  overlay('fieldResult',`<div id="fieldResult" class="lessonSummary" data-won="${won?'yes':'no'}">
    ${mascot}<small>实战复盘　/　${score}</small>
    <h2>${won?(c.hunt?'守住双印':'成功撤离'):c.p.seal?'被封印了':'再试一次'}</h2>
    <p>${v.summary}</p>
    <p class="fieldNote">${c.hunt?'正式局先靠抓人得分。进入撤离后，过半逃出就会输。':'正式局可在任务栏切换追踪。倒计时结束或任一方达标就进入撤离，过半撤离才稳胜。'}</p>
    <footer>${c.p.seal&&c.stage==='job'&&c.p.hits===1?btn('fieldRecover','自救后继续',true):''}
     ${btn('fieldRetry','重试本局',!won&&!c.p.seal)+btn('fieldMenu','换阵营',won)+btn('lessonSolo','进入单人大厅')+btn('fieldHome','返回首页')}</footer>
   </div>`)
 }
 function navigation(){
  const visible=c.map&&!panel
  $('inkRadar').hidden=!visible||!c.radar
  $('sinan').style.visibility=visible&&!c.radar?'':'hidden'
 }
 function start(mode,chapter,index){
  if(!c){steering=b.steering;b.steering='heading';guide=createGuide(b)}
  const field=mode==='field',hunt=field&&chapter===1
  c=field?{...(hunt?createHuntLesson():createRunLesson()),mode,hunt,chapter,index,down:new Set(),pressed:new Set(),memory:{},map:true,radar:true}:checkpoint(mode,chapter,index)
  c.b=b
  const {step,p,target}=c
  panel=transition=''
  show('');enter(c.s)
  b.home();b.flock.seal.clearMark();b.flock.water.reset()
  b.select(gifts[p.g],p);b.warp(p)
  const face=step.face||target
  b.view.yaw=Math.atan2(p.x-face.x,p.z-face.z)
  const crossing=mode==='story'&&chapter===0&&index===3
  b.view.angle=mode==='drill'?.15:crossing?-.055:chapter===1?.09:.19
  b.view.r=b.view.dist=crossing?10:6.4
  b.actor.facing=b.view.yaw+Math.PI
  b.actor.fly=b.actor.swim=false
  c.memory.yaw=b.view.yaw;c.idle=0;c.best=target?dist(p,target):Infinity;c.peak=0;c.lastFrame=performance.now()
  if(!field)bookmark([chapter,index])
  document.body.classList.add('inkLive')
  navigation()
  if(field){
   board.innerHTML=`<div id="lessonHUD" data-mode="field" data-side="${hunt?'hunt':'run'}">
    <div class="lessonHead"><small>实战　·　${hunt?'抓方':'逃方'}</small><strong id="fieldPace"></strong></div>
    <div id="lessonSkills"></div>
    <div class="lessonTools">${btn('lessonFace','对准目标')+btn('lessonSkill','技能 · T')+btn('fieldRetry','重试')+btn('lessonMenu','暂停 · Esc')}</div>
    <div class="lessonCoach">${mascot}<div class="lessonSpeech">
     <div class="lessonTitle"><b id="lessonTitle"></b><span id="lessonTarget"></span></div>
     <div id="lessonText" aria-live="polite"></div><div id="fieldRoutes"></div><div id="lessonHint"></div>
     <div id="lessonInfo"></div><div class="lessonMeter"><i id="lessonFill"></i></div>
    </div></div>
   </div>`
   audio.paper();fieldHUD()
   return
  }
  const chapterTitle=mode==='drill'?gifts[chapter]+' · 训练场':'第'+numbers[chapter]+'章 · '+chapters[chapter]
  board.innerHTML=`<div id="lessonHUD" data-mode="${mode}" data-chapter="${chapter}" data-step="${index}">
   <div class="lessonHead"><small>${mode==='drill'?(index===0?'共 通 位 移':p.h?'抓 方 技 能':'逃 方 技 能'):'初 入 墨 境'}</small><strong>${chapterTitle}</strong>
    <div class="lessonSteps">${courses(mode)[chapter].map((_,j)=>`<i class="${j===index?'current':completed(mode,chapter,j)?'cleared':''}"></i>`).join('')}</div>
   </div>
   ${mode==='drill'||chapter===1?'<div id="lessonSkills"></div>':''}
   <div class="lessonTools">${mode==='drill'||chapter===1?btn('lessonSkill','技能 · T'):''}${btn('lessonRetry','回到起点')+btn('lessonSkip','跳过此步')+btn('lessonMenu','目录 · Esc')}</div>
   <div class="lessonCoach">${mascot}<div class="lessonSpeech" aria-live="polite">
    <div class="lessonTitle"><b>${step.title}</b><span id="lessonTarget"></span></div>
    <div id="lessonText">${format(step.text)}</div><div id="lessonHint"></div>
    <div id="lessonInfo"></div><div class="lessonMeter"><i id="lessonFill"></i></div>
   </div></div><div id="lessonToast" role="status"></div>
  </div>`
  audio.paper()
  updateHUD()
 }
 function stop(){
  b.stop();act(c.s,c.p,'use',false)
  c.down.clear();c.pressed.clear();c.blink=false
 }
 function quit(next){
  stop();guide.dispose();guide=null;b.flock.seal.clearMark();b.flock.water.reset()
  b.steering=steering;c=null;panel=transition=''
  $('sinan').style.visibility='';$('inkRadar').hidden=true;board.innerHTML=''
  document.body.classList.remove('inkLive')
  leave()
  if(next==='drills')training()
 }
 function overlay(id,html){
  stop();panel=id;navigation();$('lessonHUD').hidden=true
  show(html,'paper lessonPaper')
  $('screen').querySelector('footer .chosen')?.focus({preventScroll:true})
 }
 function pause(){
  if(c.mode==='field'){
   const v=c.hunt?huntView(c):runView(c)
   return overlay('pause',`<small>实战教学 · 已暂停</small><h2>${v.title}</h2>
    <p>${format(v.text)}</p><p class="fieldNote">${format(v.hint)}</p>
    <footer>${btn('fieldResume','继续实战',true)+btn('fieldRetry','重试本局')+btn('fieldMenu','换阵营')+btn('fieldHome','返回首页')}</footer>`)
  }
  const {mode,chapter,index}=c,drill=mode==='drill'
  const entries=(drill?drills[chapter]:story).map((step,i)=>{
   const title=drill?step.title:chapters[i]+'<small>'+topics[i]+'</small>'
   const done=drill?completed(mode,chapter,i):full(mode,i)
   return btn('lessonVisit:'+i,(done?'✓ ':numbers[i]+'　')+title,i===(drill?index:chapter))
  }).join('')
  overlay('pause',`<small>${drill?'天赋训练场':'初入墨境'}　/　${saveWarn?'本次会话有效':'进度已记录'}</small>
   <h2>${drill?gifts[chapter]:chapters[chapter]}</h2><div class="lessonList">${entries}</div>
   <footer>${btn('lessonResume','继续练习',true)+btn('lessonRestart','从头学习')+
    (drill?btn('lessonDrills','换天赋'):btn('lessonNextChapter','跳过本章'))+(drill?'':btn('field','实战教学'))+btn('lessonQuit','返回首页')}</footer>`)
 }
 function resume(){
  show('');panel='';c.lastFrame=performance.now();$('lessonHUD').hidden=false;navigation()
 }
 function chapterEnd(){
  const {mode,chapter}=c,drill=mode==='drill',last=drill||chapter===story.length-1
  const all=drill?full(mode,chapter):finished()
  const earned=count(mode,chapter)
  const summary=drill?'本次天赋已完成 '+earned+' / '+drills[chapter].length+' 项练习。可再次进入，单独重练任一招式。':recaps[chapter]
  const title=drill?gifts[chapter]+(all?' · 已掌握':' · 练习结束'):last?'下一步，打一局':chapters[chapter]+(full(mode,chapter)?' · 已习得':' · 小结')
  const cleared=story.filter((_,i)=>full('story',i)).length
  if(last){
   const i=drill?chapter:story.findIndex((_,i)=>!full(mode,i))
   bookmark(all?null:[i,courses(mode)[i].findIndex((_,j)=>!completed(mode,i,j))])
  }else bookmark([chapter+1,0])
  if(all||!last&&full(mode,chapter))audio.chime()
  overlay('summary',`<div class="lessonSummary" ${last?'id="lessonEnd"':''}>
   ${mascot}<small>${drill?'天赋训练场':'初入墨境　·　已完成 '+cleared+' / 7 章'}</small>
   <h2>${title}</h2><p>${summary}</p>
   ${last&&!all?'<p>跳过的内容已留在目录里，随时可以补练。</p>':''}
   ${last&&!drill?'<p>从零分开始，跟着光点一路打到胜负结算。</p>':''}
   <footer>${last?drill?btn('lessonDrills','换个天赋',true):btn('fieldStart:run','带队逃生 · 打一局',true)+btn('fieldStart:hunt','追捕守门 · 打一局')+btn('lessonSolo','进入单人大厅'):
    btn('lessonNext','下一章 · '+chapters[chapter+1],true)}
   ${btn('lessonRepeat',drill?'再练一次':'重练本章')+btn('lessonHome','返回首页')}</footer></div>`)
 }
 function next(whole=false){
  const {mode,chapter,index}=c
  if(!whole&&index+1<courses(mode)[chapter].length)start(mode,chapter,index+1)
  else if(whole&&chapter+1<story.length)start(mode,chapter+1,0)
  else chapterEnd()
 }
 function action(a){
  const [k,n]=a.split(':')
  if(k==='field'||k==='fieldMenu'){fieldMenu();return true}
  if(k==='fieldHome'){if(c)quit();else leave();return true}
  if(k==='fieldStart'){start('field',n==='hunt'?1:0,0);return true}
  if(c&&k==='lessonSkill'&&!panel&&!transition){
   overlay('skill',`<small>已暂停 · ${c.p.h?'抓捕方':'逃跑方'}</small><h2>${gifts[c.p.g]}</h2>
    <p>${talentGuide(c.p.g,c.p.h,bindings())}</p><footer>${btn('lessonResume','继续练习',true)}</footer>`)
   return true
  }
  if(c&&k==='lessonRelay'){relayTo(+n);return true}
  if(c&&k==='lessonResume'&&panel){resume();return true}
  if(c?.mode==='field'){
   if(k==='lessonFace'&&!panel)faceTarget(c.target)
   if(k==='fieldResume')resume()
   if(k==='fieldRecover'&&recoverRun(c)){resume();fieldHUD()}
   if(k==='lessonMenu')pause()
   if(k==='fieldRetry'){stop();start('field',c.chapter,0)}
   if(k==='track'&&!panel&&!c.hunt&&c.stage==='job'){
    const index=[c.near,c.safe].findIndex(j=>j.uid===+n)
    if(index>=0)action('fieldRoute:'+(index+1))
   }
   if(k==='fieldRoute'&&!panel&&!c.hunt){
    selectRoute(c,+n);c.idle=0;fieldHUD()
   }
   if(k==='nav'&&!panel){c.radar=!c.radar;navigation()}
   if(k==='lessonSolo'){quit();return false}
   return true
  }
  if(!c){
   if(k==='tutorial')start('story',...(progress.story||[0,0]))
   else if(k==='drills')training()
   else if(k==='drill')start('drill',...(progress.drills[+n]||[+n,0]))
   else return false
   return true
  }
  const {mode,chapter,index}=c
  if(k==='lessonQuit'||k==='lessonHome'||k==='lessonSolo'||k==='lessonDrills'){
   quit(k==='lessonDrills'?'drills':'')
   return k!=='lessonSolo'
  }
  if(transition)return true
  if(k==='lessonMenu')pause()
  if(k==='lessonResume')resume()
  if(k==='lessonNext'||k==='lessonNextChapter')next(true)
  if(k==='lessonRetry')start(mode,chapter,index)
  if(k==='lessonSkip')next()
  if(k==='lessonRestart')start(mode,mode==='drill'?chapter:0,0)
  if(k==='lessonRepeat')start(mode,chapter,0)
  if(k==='lessonVisit')mode==='drill'?start(mode,chapter,+n):start(mode,+n,0)
  if(k==='nav'&&!panel&&c.map){c.radar=!c.radar;navigation()}
  return true
 }
 function key(k,down,repeat){
  if(panel==='relay'&&down&&!repeat&&/^[1-4]$/.test(k)){relayTo(+k-1);return true}
  if(down&&!repeat&&(panel==='atlas'&&k==='m'||panel==='skill'&&k==='t')){resume();return true}
  if(k==='escape'&&down&&!repeat&&!transition){
   if(['pause','atlas','relay','skill'].includes(panel))resume()
   else if(!panel)pause()
   return true
  }
  if(panel||transition)return true
  const field=c.mode==='field'
  if(!down)c.down.delete(k)
  else if(!repeat){c.pressed.add(k);c.down.add(k)}
  if(k==='t'){if(down&&!repeat)action('lessonSkill');return true}
  if(k==='m'){if(down&&!repeat&&c.map)lessonMap();return true}
  if(['q','r','f','b'].includes(k)){
   if(down&&!repeat&&!c.p.seal&&(field||c.step.keys.includes(k))&&(k==='q'||k==='r'))cast(k)
   return true
  }
  if(field){
   if(down&&!repeat&&k==='n')action('nav')
   if(c.stage==='self'){
    if(down&&!repeat&&['1','2','3'].includes(k)&&runeOpen(c.p)&&c.displayed===c.p.runeId){
     act(c.s,c.p,'rune',{id:c.displayed,key:+k})
     fieldHUD()
    }
    return true
   }
   if(!c.hunt&&down&&!repeat&&(k==='1'||k==='2'))action('fieldRoute:'+k)
   if(k==='e')act(c.s,c.p,'use',down)
   return !['w','a','s','d','shift',' '].includes(k)
  }
  if(k==='n'&&down&&!repeat)action('nav')
  if(k==='e')act(c.s,c.p,'use',down)
  if(down&&!repeat&&['1','2','3'].includes(k)&&(c.p.seal||c.step.glyph)){
   const right=answer(c,+k)
   if(right){audio.plink(3);c.idle=0}
   else if(right===false)audio.thud()
   if(c.p.seal)updateHUD()
  }
  return !!c.p.seal||['e','n','tab','g','j','m','t','h','p','o','v','1','2','3'].includes(k)
 }
 function updateHUD(){
  const {p,step,target,down}=c
  const [ratio,msg]=feedback(c)
  skills()
  const d=target?dist(p,target):Infinity
  if(d<c.best-.6||ratio>c.peak+.02){c.idle=0;c.best=d;c.peak=ratio}
  const stage=c.idle>=20?2:c.idle>=10?1:0
  if(c.stage!==stage){
   c.stage=stage
   $('lessonHint').innerHTML=stage?format((stage===2?'示范　'+step.demo:'提示　'+step.hint)):''
   $('lessonHint').classList.toggle('demo',stage===2)
  }
  if(target){
   const meter=direction(p,target)
   if(c.meter!==meter){$('lessonTarget').innerHTML=meter;c.meter=meter}
  }
  if(step.sealed){
   c.displayed=p.runeId
   const state=p.runeDelay?'错按 · 封印 +2 秒':p.runeAnswer?p.runeAnswer===p.rune?'答对 · 等下一拍':p.runePenalty<6?'按错 · 本拍结束加时':'本拍未解':'本拍'
   const choices=[1,2,3].map(n=>`<kbd class="${runeOpen(p)&&p.rune===n?'lit':''}">${n}</kbd>`).join('')
   const html=`<span data-rune-id="${p.runeId}">${choices}</span>　${state}　${p.runes} / 12　·　${Math.ceil(p.seal-1e-8)} 秒后自动解封`
   if(c.msg!==html){$('lessonInfo').innerHTML=html;c.msg=html}
   $('lessonTarget').textContent=(p.runeDelay?'暂停 ':'本拍 ')+(Math.ceil((p.runeDelay||p.runeLeft)*10)/10).toFixed(1)+' 秒'
  }else if(c.msg!==msg){
   $('lessonInfo').innerHTML=format(msg)
   c.msg=msg
  }
  $('lessonFill').style.transform='scaleX('+Math.max(0,Math.min(1,ratio))+')'
  for(const el of board.querySelectorAll('kbd[data-key]'))el.classList.toggle('lit',down.has(el.dataset.key))
  const demo=$('lessonHint').querySelectorAll('kbd')
  for(let i=0;i<demo.length;i++)demo[i].classList.toggle('flash',stage===2&&Math.floor(c.idle*1.3)%demo.length===i)
 }
 function frame(dt){
  if(panel)return
  if(c.mode==='field'){fieldFrame(dt);c.pressed.clear();return}
  if(transition){
   guide.draw(c.p,null,dt,false)
   delay-=dt
   if(delay<=0){
    const passed=transition==='done'
    transition=''
    if(passed)next()
    else start(c.mode,c.chapter,c.index)
   }
   return
  }
  const outcome=advance(c,dt)
  const now=performance.now()
  if(!document.hidden)c.idle+=Math.min(1,(now-c.lastFrame)/1000)
  c.lastFrame=now
  if(outcome==='playing'){
   guide.draw(c.p,c.target,dt,c.idle>=10);updateHUD()
   return
  }
  transition=outcome;delay=outcome==='done'?.7:1.25
  stop()
  if(outcome==='done'){
   const token=[c.mode,c.chapter,c.index].join('/')
   if(!progress.done.includes(token))progress.done.push(token)
   bookmark([c.chapter,c.index])
   guide.celebrate(c.p);audio.bell()
  }else audio.pop()
  $('lessonToast').textContent=outcome==='done'?'✓  '+c.step.title+'　完成':outcome==='expired'?'倒计时结束，自动解封。再练一次主动救援':(outcome==='caught'?'被墨卫追上了':'偏离了路线')+'，回到本步再试'
 }
 return {homeButton,action,key,frame,blur(){if(c)stop()},
  blink(){
   if(!c)return
   c.blink=true
  },
  get panel(){return !!panel},get sheet(){return ['atlas','relay','skill'].includes(panel)},
  get field(){return c?.mode==='field'},
  get active(){return !!c},get paused(){return !!(panel||transition)},get map(){return c.map},get radar(){return c.radar}}
}
