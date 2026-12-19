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
async function doubleJump(key,delay){
 await tap(key)
 await frames(delay)
 await tap(key)
}
async function aim(){
 await hold(['q'],()=>visible('#scope.valid'))
 await page.waitForSelector('#scope',{hidden:true})
}
async function descend(){
 await tap('f')
 await hold(['Space'],()=>frames(650))
 await hold(['c'],()=>frames(400))
 await tap('f')
}
async function shadowLeap(){
 await hold(['q'],async()=>{
  // Let the camera settle, then click the trunk in the upper centre of the yard.
  await frames(500)
  await page.mouse.click(viewport.width/2,Math.round(viewport.height*.18))
 })
}

const courses=[
 ['御金',()=>tap('Space'),()=>doubleJump('Space',180),()=>hold(['q'],()=>frames(450))],
 ['御风',
  async next=>{await tap('f');await hold(['Space'],next)},
  async next=>{await tap('f');await hold(['w','Shift'],next)},
  descend],
 ['御水',
  next=>hold(['w'],next),
  ()=>doubleJump('q',500),
  async next=>{await tap('q');await frames(150);await hold(['w','Shift'],next)}],
 ['遁影',next=>hold(['q','w'],next),next=>hold(['q','w'],next),shadowLeap],
 ['空间',()=>tap('q'),aim,async()=>{
   await tap('r')
   await page.waitForFunction(()=>document.querySelector('#lessonInfo')?.textContent.includes('锚点剩'))
   await tap('q')
   await page.waitForFunction(()=>document.querySelector('#lessonInfo')?.textContent.includes('返回'))
   await tap('Escape')
   await visible(button('lessonResume'))
   const before=await page.$eval('#lessonInfo',el=>el.textContent)
   assert.match(before,/锚点剩/)
   await frames(2400)
   await tap('Escape')
   await frames(120)
   const after=await page.$eval('#lessonInfo',el=>el.textContent)
   assert.match(after,/锚点剩/)
   assert.ok(Number(before.match(/\d+/)[0])-Number(after.match(/\d+/)[0])<=1,'暂停期间锚点倒计时应冻结')
   await tap('r')
  }]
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
   const next=()=>visible(after)
   await frames(100)
   await exercise(next)
   await next()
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
