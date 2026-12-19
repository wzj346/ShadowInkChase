import assert from 'node:assert/strict'
import {mkdtemp,readFile,readdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {setTimeout as wait} from 'node:timers/promises'
import {pathToFileURL} from 'node:url'
import puppeteer from 'puppeteer'

// Use a fresh browser profile, including for the delete-history confirmation.
const dir=await mkdtemp(join(tmpdir(),'huimo-balance-'))
const url=pathToFileURL(resolve(process.env.INK_GAME_DIR||'.','index.html')).href
const browser=await puppeteer.launch({
 headless:true,downloadBehavior:{policy:'allow',downloadPath:dir},
 args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']
})
console.log('Temporary balance downloads and screenshots:',dir)
try{
 const page=await browser.newPage()
 await page.setViewport({width:1180,height:760})
 page.setDefaultTimeout(90000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.setRequestInterception(true)
 page.on('request',r=>/^https?:/.test(r.url())?r.abort():r.continue())
 const select=action=>'[data-do="'+action+'"]'
 const go=async(...actions)=>{
  for(const action of actions){
   await page.waitForFunction(selector=>{
    const button=document.querySelector(selector)
    if(!button?.getClientRects().length)return false
    button.click()
    return true
   },{polling:120},select(action))
  }
 }
 const history=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('inkBalance.v1')))
 const label=()=>page.$eval(select('balanceToggle'),e=>e.innerText)
 async function playAndExit(){
  await go('settings','back','solo','start','finish')
  await page.waitForSelector('.inkCards')
  await go('gift:1')
  await page.waitForFunction(()=>document.querySelector('#bar')?.innerText.includes('常规'))
  await go('menu')
  // A polling predicate can restart on the new document after navigation.
  // Click the stable menu button exactly once in the outgoing document.
  await page.waitForSelector(select('quit'),{visible:true})
  await Promise.all([page.waitForNavigation({waitUntil:'load'}),page.$eval(select('quit'),el=>el.click())])
  await page.waitForSelector(select('solo'),{visible:true})
 }
 await page.goto(url)
 assert.equal(await history(),null)
 await go('settings','balance')
 assert.match(await label(),/开启记录/)
 await go('balanceToggle')
 assert.match(await label(),/记录中/)
 await playAndExit()
 const rows=await history()
 assert.equal(rows?.length,1)
 const [row]=rows
 assert.deepEqual([row.status,row.win,row.hunters,row.runners,row.hasAI],['aborted',null,1,1,true])
 assert.equal(row.slots.find(p=>p.team==='runner').talent,1)
 assert.equal(row.events.at(-1).type,'finish')
 assert.doesNotMatch(JSON.stringify(rows),/旅人|墨卫|@ai|"(name|room|code|x|y|z|userId|playerId)"/)
 await go('settings','balance')
 assert.match(await label(),/开启记录/)
 assert.match(await page.$eval('#screen',e=>e.innerText),/已记录\s*1\s*局/)
 await page.screenshot({path:join(dir,'records.png')})
 await go('balanceSave')
 let filename
 for(let i=0;i<100&&!filename;i++){
  filename=(await readdir(dir)).find(name=>/^ink-balance-.*\.json$/.test(name))
  if(!filename)await wait(100)
 }
 assert.ok(filename,'expected a downloaded ink-balance JSON file')
 assert.deepEqual(JSON.parse(await readFile(join(dir,filename),'utf8')),rows)
 console.log('PASS opt-in, solo abort, anonymous JSON persistence and download')
 for(const remove of [false,true]){
  let confirmed=false
  page.once('dialog',async dialog=>{
   confirmed=dialog.type()==='confirm'&&dialog.message().includes('清空')
   if(confirmed&&remove)await dialog.accept()
   else await dialog.dismiss()
  })
  await go('balanceClear')
  assert.ok(confirmed)
  assert.deepEqual(await history(),remove?null:rows)
 }
 assert.equal(await page.$(select('balanceSave')),null)
 assert.equal(await page.$(select('balanceClear')),null)
 await go('balanceToggle','balanceToggle')
 assert.match(await label(),/开启记录/)
 await playAndExit()
 assert.equal(await history(),null)
 assert.deepEqual(errors,[])
 console.log('PASS cancel/confirm clear, page-local toggle and no record when disabled')
}finally{
 await browser.close()
}
