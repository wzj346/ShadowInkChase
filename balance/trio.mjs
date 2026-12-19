// Run in the game directory, or point INK_GAME_DIR at a versioned playtest.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {resolve} from 'node:path'
import puppeteer from 'puppeteer'
import {groupLogs} from './stats.mjs'

const dir=resolve(process.env.INK_GAME_DIR||'.')
const server=spawn(process.execPath,['serve.mjs'],{cwd:dir,env:{...process.env,PORT:'0'}})
let browser
const tabs=[]
try{
 const url=await new Promise((resolve,reject)=>{
  server.stdout.once('data',d=>resolve(d.toString().trim()))
  server.stderr.pipe(process.stderr)
  server.once('exit',()=>reject(Error('Could not start local server')))
  server.once('error',reject)
 })
 assert.match(url,/^http:\/\/127\.0\.0\.1:\d+$/)
 browser=await puppeteer.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
 const errors=[]
 const players=await Promise.all(['alpha','bravo','charlie'].map(async name=>{
  // Separate storage, even with identical origins. Enable recording in all
  // three browsers. Only the host should hold a log when the room closes.
  const context=await browser.createBrowserContext()
  const p=await context.newPage()
  tabs.push(p)
  p.setDefaultTimeout(85000)
  p.on('pageerror',err=>{errors.push(err.message);console.error(err.message)})
  await p.setViewport({width:820,height:600,deviceScaleFactor:.35})
  await p.evaluateOnNewDocument(()=>localStorage.inkOptions=JSON.stringify({q:'low',fps:12,volume:false}))
  await p.setRequestInterception(true)
  p.on('request',r=>/^https?:/.test(r.url())&&!r.url().startsWith(url+'/')?r.abort():r.continue())
  await p.goto(url)
  const go=async action=>{
   // The HUD is replaced as new snapshots arrive. Find and click in the
   // same browser task so the button still bubbles to the delegated listener.
   await p.waitForFunction(action=>{
    const b=document.querySelector('[data-do="'+action+'"]')
    if(!b?.getClientRects().length)return false
    b.click()
    return true
   },{polling:150},action)
  }
  for(const action of ['settings','balance','balanceToggle','settings','back'])await go(action)
  await go(name==='alpha'?'create':'join')
  await p.type('#nick',name)
  return {p,go}
 }))
 const [host,...guests]=players
 await host.go('gocreate')
 await host.p.waitForSelector('#bots')
 const code=await host.p.$eval('#screen small',el=>el.innerText.match(/\d{6}/)[0])
 for(const {p,go} of guests){
  await p.type('#roomNumber',code)
  await go('gojoin')
  await p.waitForSelector('.seat')
 }
 const each=fn=>Promise.all(players.map(fn))
 await each(({p})=>p.waitForFunction(()=>document.querySelectorAll('.seat').length===3&&!document.querySelector('#screen').innerText.includes('连接中')))
 for(const {go} of guests)await go('prepare')
 await host.p.waitForFunction(()=>document.querySelector('#screen').innerText.split('已准备').length>=3)
 await host.go('start')
 console.log('Three peers ready')
 await host.p.bringToFront()
 for(const {go} of [...guests,host])await go('finish')
 console.log('All three players requested the end of practice')
 await each(async({p,go},i)=>{
  await p.waitForFunction(()=>document.querySelector('.inkCards'),{polling:150})
  await go('gift:'+i)
  await p.waitForFunction(()=>document.querySelector('#bar')?.innerText.includes('常规'))
  const panel=await p.$eval('#quests',el=>el.innerText)
  assert.match(panel,/抓\s*0\s*\/\s*90\s*逃\s*0\s*\/\s*180/)
 })
 console.log('PASS 1v3 started, three players received the correct score targets')
 await host.go('menu')
 host.p.once('dialog',d=>d.accept())
 await host.go('end')
 await each(({p})=>p.waitForSelector('.seat'))
 const [rows,...others]=await each(({p})=>p.evaluate(()=>JSON.parse(localStorage.getItem('inkBalance.v1'))))
 assert.deepEqual(others,[null,null])
 assert.equal(rows.length,1)
 const [r]=rows
 assert.deepEqual([r.status,r.hunters,r.runners,r.slots.length],['aborted',1,3,4])
 assert.doesNotMatch(JSON.stringify(rows),/alpha|bravo|charlie|@ai/)
 const stats=groupLogs(rows)
 assert.deepEqual([stats.groups[0].completed,stats.groups[0].aborted],[0,1])
 assert.deepEqual(errors,[])
 console.log('PASS host-only recording, no nickname in export, interrupted game excluded')
}catch(err){
 await Promise.allSettled(tabs.map(async p=>{
  const ui=await p.evaluate(()=>document.querySelector('#inkGame')?.innerText.slice(0,350)||'Game not ready')
  console.log(ui.replace(/\d{6}/g,'...'))
 }))
 throw err
}finally{
 server.kill()
 await browser?.close()
}
