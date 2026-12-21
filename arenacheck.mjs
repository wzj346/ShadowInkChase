// Run after npm run build. Exercise the actual offline game through its DOM and keyboard.
import assert from 'node:assert/strict'
import {existsSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import puppeteer from 'puppeteer'

const dir=mkdtempSync(join(tmpdir(),'huimo-arena-'))
console.log('Screenshots',dir)
const chrome=process.platform==='win32'&&process.env.ProgramFiles&&join(process.env.ProgramFiles,'Google','Chrome','Application','chrome.exe')
const browser=await puppeteer.launch({
 headless:true,executablePath:process.env.PUPPETEER_EXECUTABLE_PATH||(chrome&&existsSync(chrome)?chrome:undefined),
 args:[...(process.getuid?.()===0?['--no-sandbox']:[]),'--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']
})
const page=await browser.newPage(),errors=[]
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
const visible=selector=>page.waitForSelector(selector,{visible:true})
async function click(action){
 const selector='[data-do="'+action+'"]'
 await visible(selector)
 // The live HUD can replace buttons between lookup and dispatch.
 await page.evaluate(sel=>document.querySelector(sel).click(),selector)
}
const read=selector=>page.$eval(selector,el=>el.innerText.trim())
const contains=(sel,part)=>page.waitForFunction((sel,part)=>document.querySelector(sel)?.innerText.includes(part),{},sel,part)
const key=k=>page.keyboard.press(k)
const shot=name=>page.screenshot({path:join(dir,name+'.png')})
const slot=i=>'.talentBar .castSlot:nth-child('+i+')'
const ready=i=>contains(slot(i),'就绪')
async function selectPin(selector){
 const before=await read('#quests .jobNumber')
 const point=await page.$eval(selector,c=>{
  const {width:w,height:h}=c,box=c.getBoundingClientRect()
  const data=c.getContext('2d').getImageData(0,0,w,h).data
  // Click an unselected teal badge, using CSS pixels at the actual HUD scale.
  for(let i=0;i<data.length;i+=4)if(data[i]===7&&data[i+1]===89&&data[i+2]===79){
   return {x:box.left+c.clientLeft+(i/4%w+.5)*c.clientWidth/w,
    y:box.top+c.clientTop+(Math.floor(i/4/w)+.5)*c.clientHeight/h}
  }
 })
 assert.ok(point,'missing numbered task markers')
 await page.mouse.click(point.x,point.y)
 await page.waitForFunction(n=>document.querySelector('#quests .jobNumber')?.innerText!==n,{},before)
 assert.equal(await read('#quests .jobNumber'),await read('#quests .jobList .chosen b'))
}
async function choose(hunt,g){
 await page.goto(pathToFileURL(resolve('index.html')).href)
 await click('solo')
 await click(hunt?'side:hunt':'side:run')
 await page.select('#bots','1')
 if(hunt){
  await page.$eval('#huntSeed',el=>{el.value='221';el.dispatchEvent(new Event('change',{bubbles:true}))})
  await page.select('#runner0','御风')
 }
 await click('start')
 if(!hunt)await click('finish')
 await visible('.talentCards')
 const names=hunt?['铃索','听岚','回潮','藏锋','移阵']:['藏器','破阵','牵莲','纸替','折径']
 const cards=await page.$$eval('.talentCards button',buttons=>buttons.map(b=>b.innerText))
 assert.equal(cards.length,5)
 for(const [i,card] of cards.entries()){
  assert.ok(card.includes(names[i])&&card.includes('Q')&&card.includes('R'),card)
 }
 assert.equal(await page.$eval('.talentCards',el=>el.scrollWidth<=el.clientWidth),true)
 await shot(hunt?'hunt-cards':'run-cards')
 await click('gift:'+g)
 await contains('#bar','常规')
 await visible('.talentBar')
 await contains(slot(2),names[g])
 await ready(1);await ready(2)
 assert.deepEqual(await page.$$eval('.talentBar kbd',els=>els.map(el=>el.textContent)),['Shift/Q','R'])
}
try{
 page.setDefaultTimeout(45000)
 await page.setViewport({width:1100,height:690})
 await page.setRequestInterception(true)
 page.on('request',r=>/^https?:/.test(r.url())?r.abort():r.continue())
 await choose(true,2)
 await contains('#quests','全图任务')
 await click('more')
 await visible('#quests .jobList b')
 assert.equal(await page.$$eval('#quests .jobList b',a=>a.length),3)
 await selectPin('#inkRadar')
 await shot('hunt-map')
 await key('m')
 await visible('#landMap')
 await shot('hunt-atlas')
 await selectPin('#landMap')
 await click('more')
 console.log('PASS hunter all objectives from start, radar and world map click tracking')
 await contains('#actionsInk','自动抓捕')
 await contains(slot(1),'穿流')
 await key('t');await contains('#quests','回潮');await key('t')
 await key('r');await visible(slot(2)+'.live');await ready(2)
 await ready(1)
 // Water holds Shift for continuous movement. Q starts the timed burst.
 await key('q');await visible(slot(1)+'.live')
 await shot('hunt-rush')
 await ready(1)
 await ready(2)
 await choose(false,3)
 await contains('#quests','团队共享')
 await contains(slot(1),'疾影')
 await key('r')
 await contains('.talentHint','本体')
 await contains(slot(1),'暂停')
 await contains(slot(2),'收回')
 await page.keyboard.down('w')
 try{
  await page.waitForFunction(()=>/离本体 [1-9]\d* \/ 50 米/.test(document.querySelector('.talentHint')?.innerText),{timeout:6000})
 }finally{await page.keyboard.up('w')}
 await shot('run-decoy')
 await key('r')
 await ready(2)
 await ready(1)
 await key('Shift');await visible(slot(1)+'.live')
 await shot('run-return')
 assert.deepEqual(errors,[])
 console.log('PASS competitive role cards, hunter Q/R, independent cooldowns, skill help, decoy control, return and runner Q')
}catch(error){
 console.error('Screen',await page.$eval('#inkGame',el=>el.innerText.slice(0,900)).catch(()=>''),errors.slice(0,4))
 await shot('failure')
 throw error
}finally{await browser.close()}
