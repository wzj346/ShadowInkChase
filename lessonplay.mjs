// Run with node lessonplay.mjs after npm run build. No skips or preloaded saves.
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
const viewport={width:1100,height:720}
const button=id=>'[data-do="'+id+'"]'
const step=(chapter,index)=>'#lessonHUD[data-mode="drill"][data-chapter="'+chapter+'"][data-step="'+index+'"]'
let page,current
const visible=selector=>page.waitForSelector(selector,{visible:true})
const click=id=>page.locator(button(id)).click()
const tap=key=>page.keyboard.press(key)

// Scene physics advances at most 100 ms in a frame, even when SwiftShader is slow.
function frames(ms){
 return page.evaluate(ms=>new Promise(resolve=>{
  let last
  function tick(t){
   if(last!=null)ms-=Math.min(100,t-last)
   last=t
   if(ms<=0)resolve()
   else requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
 }),ms)
}
async function hold(keys,until){
 const pressed=[]
 try{
  for(const key of keys){await page.keyboard.down(key);pressed.push(key)}
  await until()
 }finally{
  for(const key of pressed.reverse())await page.keyboard.up(key)
 }
}
const info=text=>page.waitForFunction(text=>document.querySelector('#lessonInfo')?.innerText.includes(text),{},text)
const move=()=>tap('q')
const skill=()=>tap('r')
async function conceal(){
 await skill()
 await info('藏身')
 // Pause the active ability through the real menu. Reopening the course
 // should preserve the remaining duration instead of starting a fresh cast.
 await tap('Escape')
 await visible(button('lessonResume'))
 const time=()=>page.$eval('#lessonInfo',el=>Number(el.textContent.match(/([\d.]+)\s*秒/)[1]))
 const before=await time()
 await frames(1350)
 await tap('Escape')
 await frames(100)
 assert.ok(Math.abs(before-await time())<.7,'暂停期间藏器时间应冻结')
 await skill()
}
async function scout(){
 await skill()
 await info('纸替探路')
 await hold(['w'],()=>info('探路完成'))
 await skill()
}
async function veil(){
 await skill()
 await info('假墨迹已延伸')
 await skill()
}
async function fold(){
 await skill()
 await info('通行')
 await tap('e')
}
async function relocate(){
 await skill()
 await visible(button('lessonRelay:0'))
 await page.$eval('[data-do="lessonRelay:0"]',el=>el.click())
}

const courses=[
 ['御金',move,conceal,skill],
 ['御风',move,skill,skill],
 ['御水',move,skill,skill],
 ['遁影',move,scout,veil],
 ['空间',move,fold,relocate]
]

try{
 const context=await browser.createBrowserContext()
 page=await context.newPage()
 await page.setViewport(viewport)
 page.setDefaultTimeout(35000)
 const record=err=>{console.error(err);errors.push(err.message)}
 page.on('pageerror',record)
 page.on('error',record)
 await page.setRequestInterception(true)
 page.on('request',r=>/^https?:/.test(r.url())?r.abort():r.continue())
 await page.goto(new URL('./index.html',import.meta.url).href)
 for(const [chapter,[name,...exercises]] of courses.entries()){
  current=name
  await click('drills')
  await click('drill:'+chapter)
  await visible(step(chapter,0))
  for(const [index,exercise] of exercises.entries()){
   current=name+' '+(index+1)+'/3'
   const after=index===2?button('lessonHome'):step(chapter,index+1)
   await frames(100)
   const instructions=await page.$eval('#lessonText',el=>el.innerText)
   assert.ok(instructions.includes(index?'R':'Q'),instructions)
   await exercise()
   await visible(after)
   if(index===2)assert.match(await page.$eval('#screen',el=>el.innerText),/已掌握/)
   console.log('PASS',current)
  }
  await click('lessonHome')
  await visible(button('drills'))
 }
 assert.deepEqual(errors,[])
 console.log('PASS all 15 talent exercises')
}catch(err){
 console.error('FAIL',current)
 if(page&&!page.isClosed()){
  console.error(await page.$eval('#inkGame',el=>el.innerText.slice(0,800)).catch(()=>page.url()))
  const path=join(mkdtempSync(join(tmpdir(),'huimo-drills-')),'failure.png')
  await page.screenshot({path}).then(()=>console.error('Screenshot',path)).catch(()=>{})
 }
 throw err
}finally{
 await browser.close()
}
