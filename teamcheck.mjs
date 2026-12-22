// A real client on both sides of the room. Loopback exercises the LAN route
// without opening a listener on the machine's physical network.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {mkdtemp} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import puppeteer from 'puppeteer'

const dir=await mkdtemp(join(tmpdir(),'huimo-teams-'))
console.log('Screenshots',dir)
const browser=await puppeteer.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']})
const errors=[],pages=[]
let server
const button=name=>'[data-do="'+name+'"]'
async function client(url){
 const page=await (await browser.createBrowserContext()).newPage()
 pages.push(page)
 page.on('pageerror',err=>errors.push(err.message))
 page.setDefaultTimeout(25000)
 await page.setViewport({width:1024,height:720})
 await page.setRequestInterception(true)
 page.on('request',r=>/^https?:/.test(r.url())&&!r.url().startsWith('http://127.0.0.1:')?r.abort():r.continue())
 await page.evaluateOnNewDocument(()=>{
  localStorage.inkOptions=JSON.stringify({q:'low',fps:30,volume:false})
  // Prove that neither room creation nor cross-browser play requires RTC here.
  window.RTCPeerConnection=undefined
  const Native=window.WebSocket
  window.WebSocket=class extends Native{
   constructor(...args){super(...args);window.testDisconnect=()=>this.close()}
  }
 })
 page.go=async name=>{
  if(name.startsWith('gift:'))await page.waitForSelector('.talentCards',{visible:true})
  const sel=button(name)
  await page.waitForSelector(sel,{visible:true})
  await page.evaluate(s=>document.querySelector(s).click(),sel)
 }
 page.has=(sel,part)=>page.waitForFunction((sel,part)=>document.querySelector(sel)?.innerText.includes(part),{},sel,part)
 page.shot=name=>page.screenshot({path:join(dir,name+'.png')})
 await page.goto(url)
 return page
}
try{
 const offline=pathToFileURL(resolve('index.html')).href
 const p=await client(offline)
 await p.go('create');await p.has('#screen','启动局域网.cmd')
 await p.go('solo')
 await p.select('#allies','2');await p.select('#bots','1')
 await p.has('.teamPreview','逃生 3')
 await p.shot('run')
 await p.go('side:hunt');assert.equal(await p.$eval('#allies',el=>el.value),'0')
 await p.select('#allies','1');await p.select('#bots','3')
 await p.has('.teamPreview','追捕 2')
 await p.shot('hunt')
 await p.setViewport({width:390,height:770})
 assert(await p.$eval('.soloLobby',el=>el.scrollWidth<=el.clientWidth))
 await p.shot('compact')
 await p.setViewport({width:1024,height:720})
 await p.go('side:run');assert.equal(await p.$eval('#allies',el=>el.value),'2')
 await p.go('start');await p.go('finish');await p.go('gift:0')
 await p.has('#bar','常规');await p.has('#party','墨灵2')
 await p.has('#quests','逃 0 / 180')
 await p.shot('run-live')
 console.log('PASS offline entry, per-side settings and two runner teammates')
 await p.goto(offline);await p.go('solo');await p.go('side:hunt')
 await p.select('#allies','2');await p.select('#bots','3')
 await p.go('start');await p.go('gift:1')
 await p.has('#bar','常规');await p.has('#party','墨卫2')
 await p.shot('hunt-live')
 await p.close()
 console.log('PASS hunter teammates in a 3v3')
 server=spawn(process.execPath,['serve.mjs','--lan','--loopback'],{env:{...process.env,PORT:'0'}})
 const url=await new Promise((ok,fail)=>{
  server.stdout.once('data',d=>ok(String(d).trim()))
  server.stderr.on('data',d=>fail(Error(String(d))))
  server.once('exit',()=>fail(Error('LAN server stopped')))
 })
 const a=await client(url+'/?profile=1')
 await a.go('create');await a.type('#nick','主队');await a.go('gocreate')
 await a.waitForSelector('#machine')
 const number=await a.$eval('#screen small',el=>el.innerText.match(/\d{6}/)[0])
 const b=await client(url+'/?room='+number+'&profile=1')
 await b.type('#nick','同伴');await b.go('gojoin')
 await a.has('#screen','同伴')
 await a.go('role');await b.go('role')
 await a.has('.teamIssue','缺少逃生方')
 await a.select('#bots','0')
 await a.select('#runnerBots','3')
 await b.has('.teamPreview','逃生 3')
 await a.shot('room')
 await b.go('prepare');await a.has('#screen','已准备')
 await a.go('start')
 for(const page of [a,b]){await page.has('#bar','练习');await page.go('finish')}
 await a.go('gift:1');await b.go('gift:2')
 for(const page of [a,b]){
  await page.has('#bar','常规');await page.has('#party','抓捕者')
  assert.equal(await page.evaluate(()=>window.inkDiagnostics().network.lan),true)
 }
 await b.has('#quests','/ 180')
 console.log('PASS LAN invitation, two human hunters vs three AI runners without WebRTC')
 await b.evaluate(()=>window.testDisconnect())
 await b.has('#screen','重新加入')
 await b.go('rejoin')
 await b.has('#bar','常规');await b.has('#party','同伴')
 await b.has('#party','抓捕者 · 御水')
 await b.keyboard.press('r');await b.has('.talentBar','回潮')
 await b.shot('restored')
 assert.deepEqual(errors,[])
 console.log('PASS live game reconnect with the original seat and talent')
}catch(e){
 console.error(errors)
 for(const [i,p] of pages.entries())if(!p.isClosed()){
  console.error(await p.$eval('#inkGame',el=>el.innerText.slice(0,700)).catch(()=>''))
  await p.shot('error-'+i).catch(()=>{})
 }
 throw e
}finally{await browser.close();server?.kill()}
