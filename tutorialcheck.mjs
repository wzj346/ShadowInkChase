// Run after npm run build. Use only the shipped page, visible controls and real keyboard input.
import assert from 'node:assert/strict'
import {existsSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import puppeteer from 'puppeteer'

const entry=new URL('./index.html',import.meta.url)
const dir=mkdtempSync(join(tmpdir(),'huimo-tutorial-'))
console.log('Screenshots',dir)
const chrome=process.platform==='win32'&&process.env.ProgramFiles&&join(process.env.ProgramFiles,'Google','Chrome','Application','chrome.exe')
const browser=await puppeteer.launch({
 headless:true,
 executablePath:process.env.PUPPETEER_EXECUTABLE_PATH||(chrome&&existsSync(chrome)?chrome:undefined),
 args:[...(process.getuid?.()===0?['--no-sandbox']:[]),'--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']
})
const errors=[]
const button=id=>'[data-do="'+id+'"]'
const step=(chapter,index,mode='story')=>'#lessonHUD[data-mode="'+mode+'"][data-chapter="'+chapter+'"][data-step="'+index+'"]'
let page
const visible=selector=>page.waitForSelector(selector,{visible:true})
const hidden=selector=>page.waitForSelector(selector,{hidden:true})
const shot=name=>page.screenshot({path:join(dir,name+'.png')})
async function openProfile(){
 const context=await browser.createBrowserContext()
 page=await context.newPage()
 await page.setViewport({width:1100,height:720})
 page.setDefaultTimeout(35000)
 const record=err=>{console.error(err);errors.push(err.message)}
 page.on('pageerror',record)
 page.on('error',record)
 await page.setRequestInterception(true)
 page.on('request',r=>/^https?:/.test(r.url())?r.abort():r.continue())
 return context
}
async function click(id){
 const selector=button(id)
 await visible(selector)
 // A HUD can refresh while the pointer moves. Re-query it at activation time.
 await page.$eval(selector,b=>b.click())
}
async function home(){
 for(const id of ['tutorial','drills','solo'])await visible(button(id))
 await hidden('#lessonHUD')
}
async function move(key){
 await visible(step(0,0))
 await page.waitForFunction(key=>document.querySelector('#lessonHUD')?.innerText.toLowerCase().includes(key),{},key)
 // Let the camera take control of the player before sending keydown.
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
 await page.keyboard.down(key)
 try{await visible(step(0,1))}finally{await page.keyboard.up(key)}
 console.log('PASS forward movement and prompt',key.toUpperCase())
}
async function leave(){
 await click('lessonMenu')
 await click('lessonQuit')
 await home()
}
async function advance(chapter,index,wholeChapter=false){
 if(wholeChapter){await click('lessonMenu');await click('lessonNextChapter')}
 else await click('lessonSkip')
 // A chapter can have a summary card before the next chapter begins.
 const read=async()=>page.waitForFunction((c,i)=>{
  const shown=el=>el&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden'
  if(shown(document.querySelector('#lessonEnd')))return 'end'
  if(shown(document.querySelector('[data-do="lessonNext"]')))return 'next'
  const hud=document.querySelector('#lessonHUD[data-mode="story"]')
  if(shown(hud)&&(+hud.dataset.chapter!==c||+hud.dataset.step!==i))return 'changed'
 },{},chapter,index)
 if(await (await read()).jsonValue()==='next'){
  await click('lessonNext')
  await hidden(button('lessonNext'))
  await read()
 }
}

async function playStory(){
 await openProfile()
 // Keep old bindings intact while exercising digit priority in both puzzle types.
 await page.evaluateOnNewDocument(()=>{localStorage.inkOptions=JSON.stringify({bindings:{b:'2'}})})
 await page.goto(entry.href)
 await click('tutorial')
 const waitForStep=async(c,i)=>{
  await visible(step(c,i))
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  console.log('PLAY',c+1,i+1,await page.$eval('.lessonTitle b',el=>el.textContent))
 }
 const hold=async(keys,until)=>{
  for(const k of keys)await page.keyboard.down(k)
  try{await until()}finally{for(const k of keys.toReversed())await page.keyboard.up(k)}
 }
 const walk=(...keys)=>hold(keys,()=>visible('#lessonToast:not(:empty)'))
 const approach=(range=3)=>hold(['w'],()=>page.waitForFunction(range=>{
  const text=document.getElementById('lessonTarget').innerText
  return parseInt(text.match(/\d+/)?.[0])<=range
 },{},range))
 const tap=k=>page.keyboard.press(k)
 const next=async n=>{await click('lessonNext');await waitForStep(n,0)}
 const collect=async()=>{await approach();await walk('e')}
 await waitForStep(0,0)
 await shot('street')
 await walk('w')
 await waitForStep(0,1)
 await walk('a')
 await waitForStep(0,2)
 await tap('Space')
 await waitForStep(0,3)
 await shot('bridge')
 await walk('Shift','w')
 await next(1)
 await tap('t');await visible(button('lessonResume'));await tap('t')
 await tap('q')
 await waitForStep(1,1)
 await shot('burst')
 await tap('r')
 await next(2)
 await tap('n')
 await waitForStep(2,1)
 await tap('m');await visible('#lessonMap');await tap('m')
 await shot('ink')
 await collect()
 await waitForStep(2,2)
 await approach()
 for(const k of ['1','3','2'])await tap(k)
 await next(3)
 await shot('escape')
 await walk('Shift','w')
 await next(4)
 await shot('rune')
 for(let i=0;i<12;i++){
  await visible('#lessonInfo .lit')
  await tap(await page.$eval('#lessonInfo .lit',n=>n.innerText))
  await hidden('#lessonInfo .lit')
 }
 await waitForStep(4,1)
 await collect()
 await next(5)
 await shot('hunt')
 await walk('Shift','w')
 await next(6)
 await collect()
 await waitForStep(6,1)
 await approach(1)
 await shot('gate')
 await visible('#lessonEnd')
 assert.match(await page.$eval('#lessonEnd',el=>el.innerText),/已完成 7 \/ 7 章/)
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.inkOptions).bindings.b),'2')
 await page.waitForFunction(()=>document.querySelector('#lessonEnd').getAnimations().length===0)
 await shot('graduation')
 await click('fieldStart:run')
 await visible('#lessonHUD[data-mode="field"][data-side="run"]')
 await click('lessonMenu');await click('fieldHome')
 await click('solo');await visible(button('start'))
 await hidden('#lessonHUD')
 assert.deepEqual(errors,[])
 console.log('PASS all 15 story steps without skips and transition to the full practice round')
}
async function checkMenus(){
 const profile=await openProfile()
 // Start with an empty save, so a first-launch recommendation cannot hide an invitation.
 await page.goto(entry.href+'?room=123456')
 await visible(button('gojoin'))
 assert.equal(await page.$eval('#roomNumber',el=>el.value),'123456')
 await hidden('#lessonHUD')
 await page.goto(entry.href+'?explore=1&room=123456')
 await visible(button('original')) // file:// offers the offline exploration entry
 await hidden('#lessonHUD')
 console.log('PASS invitation routing on first launch')

 await page.goto(entry.href)
 await home()
 await shot('home')
 await click('tutorial')
 await visible(step(0,0))
 await shot('first-lesson')
 await page.waitForFunction(()=>document.querySelector('#lessonHint')?.innerText.startsWith('提示'))
 await page.waitForFunction(()=>document.querySelector('#lessonHint.demo kbd.flash'))
 await shot('demo')
 console.log('PASS idle hint and animated key demonstration')
 await move('w')
 await click('lessonRetry')
 await visible(step(0,1))
 await page.keyboard.press('Escape')
 await visible(button('lessonResume'))
 await shot('contents')
 await page.keyboard.press('Enter')
 await hidden(button('lessonResume'))
 await visible(step(0,1))
 await page.reload()
 await home()
 await click('tutorial')
 await visible(step(0,1))
 console.log('PASS retry, pause, resume and saved step after reload')

 // Use step skips up to the first chapter boundary, then visit all six other chapters.
 for(let i=1;i<=12;i++){
  await advance(0,i)
  const chapter=await page.$eval('#lessonHUD',el=>Number(el.dataset.chapter))
  if(chapter!==0)break
  await visible(step(0,i+1))
 }
 for(let c=1;c<7;c++){
  await visible(step(c,0))
  await advance(c,0,true)
 }
 await visible('#lessonEnd')
 await visible(button('lessonHome'))
 assert.match(await page.$eval('#lessonEnd',el=>el.innerText),/已完成 0 \/ 7 章/)
 await shot('ending')
 await click('lessonHome')
 await home()
 console.log('PASS seven chapter entries, skipping steps and chapters, ending')

 for(let i=0;i<5;i++){
  await click('drills')
  await click('drill:'+i)
  await visible(step(i,0,'drill'))
  if(i===0)await shot('training')
  await leave()
 }
 await click('solo')
 await click('start')
 await visible(button('finish'))
 assert.match(await page.$eval('#bar',el=>el.innerText),/练习/)
 await hidden('#lessonHUD')
 await hidden('#lessonEnd')
 console.log('PASS five drill entries, return home, ordinary practice')
 await profile.close()

 // Rebind through the settings menu. This profile must begin at the first lesson again.
 await openProfile()
 await page.goto(entry.href)
 await home()
 await click('settings')
 await click('bind:w')
 await page.keyboard.press('2')
 await page.waitForFunction(()=>document.querySelector('#inkNotice').innerText.includes('数字'))
 await page.keyboard.press('u')
 await page.waitForFunction(()=>JSON.parse(localStorage.inkOptions||'{}').bindings?.w==='u')
 await click('back')
 await click('tutorial')
 await move('u')
 assert.deepEqual(errors,[])
 console.log('PASS tutorial browser checks')
}
try{
 if(process.argv.includes('--story'))await playStory()
 else await checkMenus()
}catch(err){
 if(page&&!page.isClosed()){
  console.error(await page.$eval('#inkGame',el=>el.innerText.slice(0,800)).catch(()=>page.url()))
  await shot('failure').catch(()=>{})
 }
 throw err
}finally{
 await browser.close()
}
