import {act,dist,gifts} from './match.js'
import {chapters,recaps,story,checkpoint,advance,answer,feedback} from './tutorial.js'
import {drills} from './tutorial-drills.js'
import {createGuide} from './tutorial-guide.js'
import * as audio from './audio.js'

const $=id=>document.getElementById(id)
const numbers='一二三四五六七'
const topics=['移动与过桥','御风飞行','小地图与任务','躲避追捕','自救与救援','自动抓捕','积分与撤离']
const school='inkLessons.v1'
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
export function readProgress(raw){
 const state={done:[],story:null,drills:[]}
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
 const progress=readProgress(localStorage.getItem(school))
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
  show(`<small>初入墨境　/　随时重练</small><h2>天赋训练场</h2>
   <div class="talentList">${drills.map((course,i)=>btn('drill:'+i,
    `<b>${gifts[i]}</b><span>${course.map(x=>x.title).join(' · ')}</span><em>${full('drill',i)?'已掌握':count('drill',i)+' / '+course.length}</em>`)).join('')}</div>
   <footer>${btn('back','返回首页')}</footer>`)
 }
 function navigation(){
  const visible=c.map&&!panel
  $('inkRadar').hidden=!visible||!c.radar
  $('sinan').style.visibility=visible&&!c.radar?'':'hidden'
 }
 function start(mode,chapter,index){
  if(!c){steering=b.steering;b.steering='heading';guide=createGuide(b)}
  c=checkpoint(mode,chapter,index);c.b=b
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
  b.actor.fly=p.fly;b.actor.swim=mode==='drill'&&chapter===2
  c.memory.yaw=b.view.yaw;c.idle=0;c.best=target?dist(p,target):Infinity;c.peak=0;c.lastFrame=performance.now()
  bookmark([chapter,index])
  document.body.classList.add('inkLive')
  navigation()
  const chapterTitle=mode==='drill'?gifts[chapter]+' · 训练场':'第'+numbers[chapter]+'章 · '+chapters[chapter]
  board.innerHTML=`<div id="lessonHUD" data-mode="${mode}" data-chapter="${chapter}" data-step="${index}">
   <div class="lessonHead"><small>${mode==='drill'?'天 赋 研 习':'初 入 墨 境'}</small><strong>${chapterTitle}</strong>
    <div class="lessonSteps">${courses(mode)[chapter].map((_,j)=>`<i class="${j===index?'current':completed(mode,chapter,j)?'cleared':''}"></i>`).join('')}</div>
   </div>
   <div class="lessonTools">${btn('lessonRetry','回到起点')+btn('lessonSkip','跳过此步')+btn('lessonMenu','目录 · Esc')}</div>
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
  const {mode,chapter,index}=c,drill=mode==='drill'
  const entries=(drill?drills[chapter]:story).map((step,i)=>{
   const title=drill?step.title:chapters[i]+'<small>'+topics[i]+'</small>'
   const done=drill?completed(mode,chapter,i):full(mode,i)
   return btn('lessonVisit:'+i,(done?'✓ ':numbers[i]+'　')+title,i===(drill?index:chapter))
  }).join('')
  overlay('pause',`<small>${drill?'天赋训练场':'初入墨境'}　/　${saveWarn?'本次会话有效':'进度已记录'}</small>
   <h2>${drill?gifts[chapter]:chapters[chapter]}</h2><div class="lessonList">${entries}</div>
   <footer>${btn('lessonResume','继续练习',true)+btn('lessonRestart','从头学习')+
    (drill?btn('lessonDrills','换天赋'):btn('lessonNextChapter','跳过本章'))+btn('lessonQuit','返回首页')}</footer>`)
 }
 function resume(){
  show('');panel='';c.lastFrame=performance.now();$('lessonHUD').hidden=false;navigation()
 }
 function chapterEnd(){
  const {mode,chapter}=c,drill=mode==='drill',last=drill||chapter===story.length-1
  const all=drill?full(mode,chapter):finished()
  const earned=count(mode,chapter)
  const summary=drill?'本次天赋已完成 '+earned+' / '+drills[chapter].length+' 项练习。可再次进入，单独重练任一招式。':recaps[chapter]
  const title=drill?gifts[chapter]+(all?' · 已掌握':' · 练习结束'):last?(all?'墨境出师':'七章游历结束'):chapters[chapter]+(full(mode,chapter)?' · 已习得':' · 小结')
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
   ${last&&!drill?'<p>下一站推荐单人游玩。正式开局前还有 120 秒自由练习。</p>':''}
   <footer>${last?drill?btn('lessonDrills','换个天赋',true):btn('lessonSolo','进入单人大厅',true):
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
  if(k==='escape'&&down&&!repeat&&!transition){
   if(panel==='pause')resume()
   else if(!panel)pause()
   return true
  }
  if(panel||transition)return true
  if(k==='r'&&c.p.g!==4||k==='b'||k==='q'&&c.p.g===1)return true
  if(c.mode==='story'&&c.chapter===0&&k==='f')return true
  if(!down)c.down.delete(k)
  else if(!repeat){c.pressed.add(k);c.down.add(k)}
  if(k==='n'&&down&&!repeat)action('nav')
  if(k==='e')act(c.s,c.p,'use',down)
  if(down&&!repeat&&['1','2','3'].includes(k)&&(c.p.seal||c.step.glyph)){
   const right=answer(c,+k)
   if(right){audio.plink(3);c.idle=0}
   else audio.thud()
   if(c.p.seal)updateHUD()
  }
  return !!c.p.seal||['e','n','tab','g','j','m','t','h','p','o','v','1','2','3'].includes(k)
 }
 function updateHUD(){
  const {p,step,target,down}=c
  const [ratio,msg]=feedback(c)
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
  if(c.msg!==msg){
   $('lessonInfo').innerHTML=step.sealed?`自救　${p.runes} / 12　${[1,2,3].map(n=>`<kbd class="${p.rune===n?'lit':''}">${n}</kbd>`).join('')}`:format(msg)
   c.msg=msg
  }
  $('lessonFill').style.transform='scaleX('+Math.max(0,Math.min(1,ratio))+')'
  for(const el of board.querySelectorAll('kbd[data-key]'))el.classList.toggle('lit',down.has(el.dataset.key))
  const demo=$('lessonHint').querySelectorAll('kbd')
  for(let i=0;i<demo.length;i++)demo[i].classList.toggle('flash',stage===2&&Math.floor(c.idle*1.3)%demo.length===i)
 }
 function frame(dt){
  if(panel)return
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
  $('lessonToast').textContent=outcome==='done'?'✓  '+c.step.title+'　完成':(outcome==='caught'?'被墨卫追上了':'偏离了路线')+'，回到本步再试'
 }
 return {homeButton,action,key,frame,blur(){if(c)stop()},
  blink(){
   if(!c)return
   c.blink=true
   if(b.flock.seal.remaining)c.memory.marked=true
  },
  get panel(){return !!panel},
  get active(){return !!c},get paused(){return !!(panel||transition)},get map(){return c.map},get radar(){return c.radar}}
}
