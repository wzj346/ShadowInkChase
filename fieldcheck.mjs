// Run after npm run build. Drive the shipped field lessons through the HUD and keyboard only.
import assert from 'node:assert/strict'
import {existsSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import puppeteer from 'puppeteer'

const chrome=process.platform==='win32'&&process.env.ProgramFiles&&join(process.env.ProgramFiles,'Google','Chrome','Application','chrome.exe')
const browser=await puppeteer.launch({
 headless:true,
 executablePath:process.env.PUPPETEER_EXECUTABLE_PATH||(chrome&&existsSync(chrome)?chrome:undefined),
 args:[...(process.getuid?.()===0?['--no-sandbox']:[]),'--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']
})
const errors=[]
const hud='#lessonHUD[data-mode="field"]'
const button=id=>(id==='fieldRetry'?'#screen ':'')+'[data-do="'+id+'"]'
const dir=mkdtempSync(join(tmpdir(),'huimo-field-'))
console.log('Screenshots',dir)
const story=i=>'#lessonHUD[data-mode="story"][data-chapter="0"][data-step="'+i+'"]'
let page
const visible=selector=>page.waitForSelector(selector,{visible:true})
const hidden=selector=>page.waitForSelector(selector,{hidden:true})
const read=selector=>page.$eval(selector,el=>el.textContent.trim())
const tap=k=>page.keyboard.press(k)
const saved=()=>page.evaluate(()=>localStorage.getItem('inkLessons.v2'))
const shot=name=>page.screenshot({path:join(dir,name+'.png')})
const settle=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
const onHUD=(text,id='lessonTitle')=>page.waitForFunction((part,id)=>{
 if(document.getElementById('fieldResult'))throw Error('Field ended waiting for '+part)
 return document.getElementById(id)?.textContent.includes(part)
},{},text,id)
async function click(id){
 await visible(button(id))
 // Keep the camera still between keyboard moves.
 await page.$eval(button(id),el=>el.click())
}
async function hold(key,until){
 await page.keyboard.down(key)
 try{await until()}finally{await page.keyboard.up(key)}
}
async function home(){
 for(const key of ['tutorial','field','solo'])await visible(button(key))
 await hidden('#lessonHUD')
 await hidden('#fieldResult')
}
async function start(side){
 for(const key of ['fieldStart:run','fieldStart:hunt'])await visible(button(key))
 await click('fieldStart:'+side)
 await ready()
 assert.equal(await page.$eval(hud,el=>el.dataset.side),side)
 await visible('#lessonSkills')
 await tap('t')
 await visible(button('lessonResume'))
 assert.match(await read('#screen'),side==='run'?/牵莲/:/回潮/)
 await tap('t')
 await ready()
}
async function ready(){
 await visible(hud)
 await hidden('#fieldResult')
 await settle()
 for(const id of ['lessonTitle','lessonText','lessonInfo','lessonTarget'])assert.ok(await read('#'+id),id+' missing')
}
async function result(won){
 await visible('#fieldResult')
 const actual=await page.$eval('#fieldResult',el=>el.dataset.won)
 assert.equal(actual,won?'yes':'no',await read('#fieldResult'))
 for(const key of ['fieldRetry','fieldMenu','fieldHome','lessonSolo'])await visible(button(key))
}
async function pause(){
 await tap('Escape')
 for(const key of ['fieldResume','fieldRetry','fieldMenu','fieldHome'])await visible(button(key))
 await hidden(hud)
}
async function switchTask(selector,n){
 const pos=await page.$eval(selector,c=>{
  const {width:w,height:h}=c,box=c.getBoundingClientRect()
  const d=c.getContext('2d').getImageData(0,0,w,h).data
  for(let i=0;i<d.length;i+=4)if(d[i]===7&&d[i+1]===89&&d[i+2]===79){
   return [box.left+c.clientLeft+(i/4%w+.5)*c.clientWidth/w,
    box.top+c.clientTop+(Math.floor(i/4/w)+.5)*c.clientHeight/h]
  }
 })
 assert.ok(pos)
 await page.mouse.click(...pos)
 await visible(button('fieldRoute:'+n)+'.chosen')
}
async function approach(stop){
 await hold('w',()=>page.waitForFunction(stop=>{
  if(document.getElementById('fieldResult'))throw Error('Field ended while approaching')
  const distance=document.getElementById('lessonTarget')?.textContent.match(/([0-9.]+)\s*(?:米|m)/i)
  return distance&&Number(distance[1])<=stop
 },{},stop))
}
async function playRun(){
 // First try the guarded route. Retry via the safer task, teammate, group task and gate.
 assert.match(await read('#fieldPace'),/0\s*\/\s*20/)
 await hold('w',()=>visible('#fieldResult'))
 await result(false)
 await shot('run-lost')
 await click('fieldRetry')
 await ready()
 await hold('w',()=>visible('#fieldResult'))
 await click('fieldRecover')
 await ready()
 const currentKey=()=>read('#lessonText kbd')
 await tap(String(Number(await currentKey())%3+1))
 await page.waitForFunction(()=>document.querySelector('#lessonTarget')?.textContent.includes('加时 2 秒'))
 await shot('self-delay')
 for(let i=0;i<12;i++){
  await visible('#lessonText kbd')
  await tap(await currentKey())
  await hidden('#lessonText kbd')
 }
 await onHUD('选任务')
 console.log('PASS wrong answer delay, self-rescue and return to the same field lesson')
 await tap('2')
 await settle()
 await approach(3)
 await shot('run-task')
 await hold('e',()=>onHUD('接应'))
 await settle()
 assert.match(await read('#fieldPace'),/10\s*\/\s*20/)
 await tap('q')
 await onHUD('穿流中','lessonInfo')
 await onHUD('救出')
 await approach(3)
 await tap('r')
 await onHUD('牵莲已补','lessonText')
 await shot('run-lotus')
 await hold('e',()=>onHUD('补齐'))
 await settle()
 await approach(3)
 await shot('run-pair')
 await hold('e',()=>onHUD('门印'))
 assert.match(await read('#fieldRoutes'),/左印.*右印/)
 await tap('m')
 await visible('#lessonMap')
 await shot('run-map')
 await tap('m')
 await ready()
 await shot('run-gates')
 await tap('2')
 await settle()
 await approach(1)
 await onHUD('接引','lessonInfo')
 await result(true)
 await shot('run-won')
 console.log('PASS zero-score runner, task, dash, remote and close rescue, group task and right seal')
}
async function playHunt(){
 const initial=await read('#lessonTitle')
 assert.match(await read('#fieldPace'),/0\s*\/\s*40/)
 await hold('w',()=>onHUD('追第二人'))
 await pause()
 const before=await read('#lessonInfo')
 await shot('hunt-pause')
 await new Promise(resolve=>setTimeout(resolve,600))
 assert.equal(await read('#lessonInfo'),before,'paused countdown changed')
 await click('fieldResume')
 await ready()
 await pause()
 await click('fieldRetry')
 await ready()
 assert.equal(await read('#lessonTitle'),initial)
 await tap('q')
 await hold('w',()=>onHUD('追第二人'))
 assert.match(await read('#fieldPace'),/20\s*\/\s*40/)
 await approach(13)
 await tap('r')
 await onHUD('回潮命中','lessonText')
 await hold('w',()=>onHUD('等抓捕恢复'))
 await shot('hunt-cooldown')
 await onHUD('换到门前')
 await hold('w',()=>onHUD('守住右印'))
 await shot('hunt-right')
 await onHUD('绕过屏风')
 await hold('w',()=>onHUD('守住左印'))
 await result(true)
 await shot('hunt-won')
 console.log('PASS pause, resume, retry, regular captures and rotating around the screen')
}
try{
 page=await browser.newPage()
 await page.setViewport({width:1000,height:660})
 page.setDefaultTimeout(90000)
 const record=err=>{console.error(err);errors.push(err.message)}
 page.on('pageerror',record)
 page.on('error',record)
 await page.setRequestInterception(true)
 page.on('request',req=>/^https?:/.test(req.url())?req.abort():req.continue())
 await page.goto(new URL('./index.html',import.meta.url).href)
 await home()
 await click('tutorial')
 await visible(story(0))
 await settle()
 await hold('w',()=>visible(story(1)))
 await click('lessonMenu')
 await click('lessonQuit')
 await home()
 const bookmark=await saved()
 assert.deepEqual(JSON.parse(bookmark).story,[0,1])

 await click('field')
 await shot('chooser')
 await start('run')
 await shot('run')
 await switchTask('#inkRadar',2)
 await tap('m')
 await visible('#lessonMap')
 await switchTask('#lessonMap',1)
 await ready()
 console.log('PASS selecting lesson tasks on radar and atlas')
 await pause()
 await click('fieldHome')
 await home()
 await click('field')
 await start('run')
 await playRun()
 await click('fieldMenu')
 await start('hunt')
 await shot('hunt')
 // Complete the regular phase, guard only the right seal, then miss the rotation.
 await hold('w',()=>onHUD('等抓捕恢复'))
 await onHUD('换到门前')
 await hold('w',()=>onHUD('守住右印'))
 await onHUD('绕过屏风')
 await result(false)
 await shot('hunt-lost')
 await click('fieldHome')
 await home()
 assert.equal(await saved(),bookmark)
 await page.reload()
 await home()
 await click('tutorial')
 await visible(story(1))
 await click('lessonMenu')
 await click('lessonQuit')
 await home()
 console.log('PASS switch sides, hunt loss, home, original tutorial bookmark after reload')

 await click('field')
 await start('hunt')
 await playHunt()
 assert.equal(await saved(),bookmark)
 await click('lessonSolo')
 await visible(button('start'))
 await hidden('#lessonHUD')
 await hidden('#fieldResult')
 assert.ok(await page.$('[data-do="side:hunt"].chosen'))
 await click('side:run')
 await click('start')
 await visible(button('finish'))
 assert.match(await read('#bar'),/练习/)
 assert.deepEqual(errors,[])
 console.log('PASS normal solo lobby and free practice after field lessons')
}catch(err){
 if(page&&!page.isClosed()){
  console.error(await page.$eval('#inkGame',el=>el.innerText.slice(0,900)).catch(()=>page.url()))
  await shot('failure').catch(()=>{})
 }
 throw err
}finally{await browser.close()}
