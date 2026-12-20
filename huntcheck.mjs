// End-to-end offline hunter mode. Use an isolated profile and never connect.
import assert from 'node:assert/strict'
import {mkdtemp} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import puppeteer from 'puppeteer'
const dir=await mkdtemp(join(tmpdir(),'ink-hunter-'))
console.log(dir)
const browser=await puppeteer.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling']})
try{
 const page=await browser.newPage()
 await page.setViewport({width:1180,height:780})
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 page.setDefaultTimeout(90000)
 await page.setRequestInterception(true)
 page.on('request',r=>/^https?:/.test(r.url())?r.abort():r.continue())
 // Accelerate the host interval only after checking real-time controls.
 // Leave the production build, match step, input, renderer and logs intact.
 await page.evaluateOnNewDocument(()=>{
  const interval=window.setInterval,now=performance.now.bind(performance)
  let ahead=0,inside=false
  performance.now=()=>now()+(inside?ahead:0)
  window.setInterval=(fn,ms,...args)=>ms!==25?interval(fn,ms,...args):interval(()=>{
   inside=true
   try{
    const n=window.fastHost?16:1
    for(let i=0;i<n;i++){
     if(window.fastHost)ahead+=450
     fn(...args)
    }
   }finally{inside=false}
  },ms)
 })
 await page.goto(pathToFileURL(resolve('index.html')).href)
 const sel=a=>'[data-do="'+a+'"]'
 async function go(...actions){
  for(const a of actions){
   await page.waitForSelector(sel(a),{visible:true})
   await page.$eval(sel(a),el=>el.click())
  }
 }
 const screen=()=>page.$eval('#screen',e=>e.innerText)
 const check=async(id,part)=>page.waitForFunction((id,part)=>document.getElementById(id)?.innerText.includes(part),{polling:100},id,part)
 const field=async n=>page.$eval('#huntSeed',(e,n)=>{e.value=n;e.dispatchEvent(new Event('change',{bubbles:true}))},n)
 await go('solo','side:hunt')
 assert.equal(await page.$eval('#bots',el=>el.value),'3')
 await page.select('#runner0','御风');await page.select('#runner1','御风')
 await go('start');await check('inkNotice','不能重复')
 await page.select('#runner1','空间');await page.select('#runner2','御金')
 await field(0);await go('start');await check('inkNotice','整数种子')
 await field(221);await page.select('#level','困难')
 await go('huntLogs')
 await page.screenshot({path:join(dir,'lobby.png')})
 await page.setViewport({width:390,height:790})
 assert.ok(await page.$eval('.soloLobby',el=>el.scrollWidth<=el.clientWidth))
 await page.screenshot({path:join(dir,'mobile.png')})
 await page.setViewport({width:1180,height:780})
 await go('side:run')
 assert.equal(await page.$eval('#bots',el=>el.value),'1')
 await go('side:hunt')
 await page.select('#bots','1')
 assert.equal(await page.$eval('#huntSeed',el=>el.value),'221')
 await go('start')
 await page.waitForSelector('.inkCards')
 assert.match(await screen(),/逃生 AI\s+御风\s+·\s+种子 221/)
 await go('gift:2')
 await check('bar','常规')
 await check('actionsInk','自动抓捕')
 await check('party','抓捕者 · 御水')
 await check('quests','种子 221')
 await go('menu','pause');await check('screen','对局暂停');await go('pause')
 await check('bar','常规')
 await page.screenshot({path:join(dir,'hunter.png')})
 await page.evaluate(()=>window.fastHost=true)
 await page.waitForSelector(sel('huntAgain'))
 await page.evaluate(()=>window.fastHost=false)
 const rows=await page.evaluate(()=>JSON.parse(localStorage.getItem('inkBalance.v1')))
 assert.equal(rows.length,1)
 const row=rows[0]
 assert.deepEqual([row.configId,row.practiceSeed,row.status,row.hard,row.hunters,row.runners],['runner-ai-v1',221,'complete',true,1,1])
 assert.equal(row.slots.find(p=>p.ai).talent,1)
 assert.ok(row.taskPoints>0)
 await page.screenshot({path:join(dir,'result.png')})
 await go('huntAgain')
 await page.waitForSelector('.inkCards')
 assert.match(await screen(),/逃生 AI\s+御风\s+·\s+种子 221/)
 await go('gift:0')
 await page.evaluate(()=>window.fastHost=true)
 await page.waitForSelector(sel('huntAgain'))
 await page.evaluate(()=>window.fastHost=false)
 await go('again')
 await page.select('#bots','3')
 await go('start')
 await page.waitForSelector('.inkCards')
 assert.match(await screen(),/御风\s+空间\s+御金/)
 await go('gift:3')
 await page.evaluate(()=>window.fastHost=true)
 await page.waitForSelector(sel('huntAgain'))
 const history=await page.evaluate(()=>JSON.parse(localStorage.getItem('inkBalance.v1')))
 assert.equal(history.length,3)
 assert.deepEqual(history.map(row=>row.runners),[1,1,3])
 assert.ok(history.every(r=>r.status==='complete'&&r.practiceSeed===221&&r.taskPoints>0))
 assert.deepEqual(history[2].slots.filter(p=>p.ai).map(p=>p.talent),[1,4,0])
 assert.equal(new Set(history.map(r=>r.matchId)).size,3)
 // Exercise the live pursuit path with a runner that crosses the spawn island.
 await page.evaluate(()=>window.fastHost=false)
 await go('again')
 await page.select('#level','正常')
 await field(244)
 for(const [i,name] of ['御金','御水','空间'].entries())await page.select('#runner'+i,name)
 await go('start')
 await page.waitForSelector('.inkCards')
 await go('gift:1')
 await page.evaluate(()=>window.fastHost=true)
 await page.waitForSelector(sel('huntAgain'))
 const example=await page.evaluate(()=>JSON.parse(localStorage.getItem('inkBalance.v1')).at(-1))
 console.log('First pursuit, seed 244',example.firstEncounter)
 assert.equal(example.practiceSeed,244)
 assert.ok(example.firstEncounter!=null&&example.firstEncounter<45)
 assert.deepEqual(errors,[])
 console.log('PASS offline 1v1 and 1v3, manual gifts, pause/resume, scoring, result, separate records and replay',history.map(r=>[r.win,r.taskPoints,r.escaped]))
}finally{await browser.close()}
