import assert from 'node:assert/strict'
import puppeteer from 'puppeteer'
import {spawn} from 'node:child_process'
const port=18481
const local=spawn(process.execPath,['serve.mjs'],{env:{...process.env,PORT:port}})
await new Promise((resolve,reject)=>{local.stdout.once("data",resolve);local.once("exit",()=>reject(new Error("Room server failed to start")));local.stderr.pipe(process.stderr)})
const browser=await puppeteer.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding' ,'--disable-backgrounding-occluded-windows']}).catch(err=>{local.kill();throw err})
const errors=[]
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function page(){
 const p=await (await browser.createBrowserContext()).newPage();await p.setViewport({width:900,height:640})
 p.setDefaultTimeout(65000)
 p.on('pageerror',err=>{if(!errors.includes(err.message))console.log(err.stack);errors.push(err.message)})
 await p.setRequestInterception(true)
 p.on('request',r=>r.url().startsWith('https:')?r.abort():r.continue())
 await p.evaluateOnNewDocument(()=>{localStorage.inkOptions=JSON.stringify({q:'low',fps:30,volume:false})})
 await p.goto('http://127.0.0.1:'+port+'/?profile=1')
 p.go=async a=>{await p.waitForSelector('[data-do="'+a+'"]');await p.evaluate(a=>document.querySelector('[data-do="'+a+'"]').click(),a);console.log(a)}
 return p
}
let all=[]
async function loadGuest(nick,code){
 const p=await page()
 all.push(p)
 await p.go('join')
 await p.$eval('#nick',el=>el.value='')
 await p.type('#nick',nick)
 await p.type('#roomNumber',code)
 await p.go('gojoin')
 return p
}
async function untilLobby(p,n){
 await p.waitForFunction(n=>document.querySelectorAll('.seat').length===n&&!document.querySelector('#screen').innerText.includes('连接中'),{},n)
}
async function isPhase(p,phase){
 await p.waitForFunction(phase=>document.querySelector('#bar')?.innerText.includes(phase),{},phase)
}
async function hud(p){
 return p.evaluate(()=>['bar','party','inkNotice','screen'].map(x=>document.getElementById(x)?.innerText).join(' ').trim().replace(/\s+/g,' ').slice(0,220))
}
try{
 const a=await page(); all.push(a)
 await a.go('create');await a.type('#nick','alpha');await a.go('gocreate')
 await a.waitForSelector('#machine')
 const code=await a.$eval('#screen small',el=>el.innerText.match(/\d{6}/)[0])
 const b=await loadGuest('bravo',code)
 await untilLobby(b,2)
 const c=await loadGuest('charlie',code)
 await Promise.all([a,b,c].map(p=>untilLobby(p,3)))
 await a.select('#machine','bravo')
 await a.select('#spare','charlie')
 await c.waitForFunction(()=>document.querySelector('#screen')?.innerText.includes('备用'))
 await b.go('prepare')
 await c.go('prepare')
 await a.waitForFunction(()=>document.querySelectorAll('.seat').length===3&&Array.from(document.querySelectorAll('.seat')).filter(x=>x.innerText.includes('已准备')).length===2)
 console.log('PASS distinct room, host and backup roles')
 await a.go('start')
 await Promise.all([a,b,c].map(p=>isPhase(p,'练习')))
 for(const p of [a,b,c])await p.go('finish')
 for(const [i,p] of [a,b,c].entries()){await p.waitForSelector('.inkCards');await p.go('gift:'+i)}
 await Promise.all([a,b,c].map(p=>isPhase(p,'常规')))
 // A route can reserve another player's spawn. Pick actual shared sites
 // instead of assuming the first two generated jobs are in range.
 const list=async p=>{
  await p.go('more')
  await p.waitForSelector('#quests [data-do^="track:"]')
  return p.$$eval('#quests [data-do^="track:"]',buttons=>buttons.map(el=>el.dataset.do))
 }
 const [choices,hostChoices]=await Promise.all([list(a),list(b)])
 assert.deepEqual(choices,hostChoices)
 const first=choices[0],second=choices[1]??first
 const mark=id=>'[data-do="'+id+'"].chosen'
 await Promise.all([a.go(first),b.go(second)])
 await Promise.all([a.waitForSelector(mark(first)),b.waitForSelector(mark(second))])
 await wait(2000)
 console.log('Pre loss',await hud(a),await hud(c))
 const time=Date.now()
 await c.keyboard.down('w')
 await b.close()
 await c.waitForFunction(()=>window.inkDiagnostics().recovering)
 await c.keyboard.up('w')
 console.log('After loss',await hud(a),await hud(c))
 await Promise.all([a,c].map(p=>p.waitForFunction(()=>document.querySelector('#party')?.innerText.includes('离线'),{timeout:32000})))
 console.log('Lost host marked away in ms',Date.now()-time,await hud(a),await hud(c))
 const bar=()=>a.$eval('#bar',el=>el.innerText)
 const before=await bar()
 await a.waitForFunction(old=>document.querySelector('#bar')?.innerText!==old,{timeout:7000},before)
 console.log('Clock resumed',await bar())
 const d=await loadGuest('bravo',code)
 await isPhase(d,'常规')
 await Promise.all([a,c].map(p=>p.waitForFunction(()=>!document.querySelector('#party')?.innerText.includes('离线'),{timeout:12000})))
 console.log('Rejoined',await hud(d),await hud(a),await hud(c))
 await a.waitForSelector(mark(first),{timeout:5000})
 await d.go('more')
 await d.waitForSelector(mark(second),{timeout:6000})
 console.log('PASS selected jobs survived host migration and same-name rejoin')
 const info=await d.$eval('#actionsInk',el=>el.innerText)
 assert(!info.includes('观战'))
 assert((await hud(d)).includes('御风'))
 await a.go('menu');await a.go('pause')
 await Promise.all([a,c,d].map(p=>p.waitForFunction(()=>document.querySelector('#screen')?.innerText.includes('对局暂停'),{timeout:7500})))
 await a.go('pause')
 await Promise.all([a,c,d].map(p=>p.waitForFunction(()=>!document.querySelector('#screen')?.innerText.includes('对局暂停'),{timeout:7500})))
 await a.go('menu');await a.go('pause')
 await c.waitForSelector('#screen h2')
 await a.close()
 await c.waitForSelector('[data-do="pause"]')
 await c.go('pause')
 await Promise.all([c,d].map(p=>p.waitForFunction(()=>!document.querySelector('#screen')?.innerText.includes('对局暂停'),{timeout:9000})))
 assert.equal(errors.length,0)
 console.log('PASS host departure with separate room owner and backup, reconnect by name, pause/resume')
}catch(e){
 for(let p of all)if(!p.isClosed())console.log('diagnosis',await hud(p))
 throw e
}finally{local?.kill();await browser.close()}
