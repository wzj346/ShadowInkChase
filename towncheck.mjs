// Browser-level regression for the three rehearsal shortcuts, with real keys.
import assert from 'node:assert/strict'
import {mkdtemp} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import puppeteer from 'puppeteer'

const dir=await mkdtemp(join(tmpdir(),'huimo-town-'))
console.log('Screenshots',dir)
const browser=await puppeteer.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
const page=await browser.newPage(),errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.setDefaultTimeout(18000)
const shot=async name=>{
 await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
 await page.screenshot({path:join(dir,name+'.png')})
}
const click=async name=>{
 const selector='[data-do="'+name+'"]'
 await page.waitForSelector(selector,{visible:true})
 await page.$eval(selector,b=>b.click())
}
const wait=part=>page.waitForFunction(part=>document.querySelector('#actionsInk')?.innerText.includes(part),{},part)
const stats=()=>page.$eval('.feelPanel pre',el=>el.textContent)
try{
 await page.setViewport({width:1120,height:730})
 await page.setRequestInterception(true)
 page.on('request',r=>/^https?:/.test(r.url())?r.abort():r.continue())
 await page.goto(pathToFileURL(resolve('index.html')).href+'?feel=1')
 await click('solo');await click('start')
 await click('alleyPractice')
 await wait('0.42 秒')
 const help=await page.$eval('#quests',el=>el.innerText)
 assert(help.includes('按 E 翻越')&&!help.includes('撤离 · '),help)
 await shot('window')
 await page.keyboard.press('e')
 await wait('翻窗恢复')
 await shot('landed')
 await click('alleyPractice');await wait('放屏封路')
 await page.keyboard.press('e');await wait('屏风挡路')
 await shot('screen')
 await click('rolePractice');await wait('击破屏风')
 await page.keyboard.press('e')
 await wait('屏风已破')
 await shot('open')
 await click('alleyPractice');await wait('0.78 秒')
 await page.keyboard.press('e');await wait('翻窗恢复')
 await click('alleyPractice');await wait('击破屏风')
 await click('alleyPractice');await wait('沿红木梯')
 await shot('stairs')
 await page.$eval('.feelPanel',el=>{el.open=true})
 await page.keyboard.down('w')
 try{
  await page.waitForFunction(()=>document.querySelector('.feelPanel pre').textContent.includes('灯廊'))
  await page.waitForFunction(()=>{
   const m=/位置 [^ ]+ ([-.\d]+)/.exec(document.querySelector('.feelPanel pre').textContent)
   return m&&Number(m[1])>-.95
  })
 }finally{await page.keyboard.up('w')}
 console.log(await stats())
 await page.$eval('.feelPanel',el=>{el.open=false})
 await shot('gallery')
 await click('town')
 await wait('练翻窗')
 assert.deepEqual(errors,[])
 console.log('PASS both vaults, deployment and break, climb, return to main street')
}catch(e){
 console.error(await page.$eval('#inkGame',el=>el.innerText.slice(0,680)).catch(()=>''),await stats().catch(()=>''),errors)
 await shot('failure')
 throw e
}finally{await browser.close()}
