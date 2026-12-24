import assert from 'node:assert/strict'
import puppeteer from 'puppeteer'
import {pathToFileURL} from 'node:url'
import {spawn} from 'node:child_process'
import {existsSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const dir=mkdtempSync(join(tmpdir(),'huimo-game-'))
console.log(dir)
const tour=process.argv.includes('--tour')
const port=tour?18477:18476
const local=tour||process.argv.includes('--multi')?spawn(process.execPath,['serve.mjs'],{env:{...process.env,PORT:port}}):null
if(local)await new Promise((resolve,reject)=>{local.stdout.once("data",resolve);local.once("exit",()=>reject(new Error("Room server failed to start")));local.stderr.pipe(process.stderr)})
const chrome=process.platform==='win32'&&process.env.ProgramFiles&&join(process.env.ProgramFiles,'Google','Chrome','Application','chrome.exe')
const browser=await puppeteer.launch({headless:true,executablePath:process.env.PUPPETEER_EXECUTABLE_PATH||(chrome&&existsSync(chrome)?chrome:undefined),
 args:[...(process.getuid?.()===0?['--no-sandbox']:[]),'--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding']}).catch(err=>{local?.kill();throw err})
const errors=[]
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const slot=(page,index,pattern)=>page.waitForFunction((i,pattern)=>{
 const text=document.querySelectorAll('#actionsInk .castSlot')[i-1]?.innerText||''
 return new RegExp(pattern).test(text.replace(/\s+/g,''))
},{polling:80},index,pattern.source)
async function page(){
 const p=await browser.newPage();await p.setViewport({width:900,height:640})
 p.setDefaultTimeout(65000)
 p.on('pageerror',err=>{if(!errors.includes(err.message))console.log(err.stack);errors.push(err.message)})
 await p.setRequestInterception(true)
 p.on('request',r=>r.url().startsWith('https:')?r.abort():r.continue())
 await p.goto(local?'http://127.0.0.1:'+port:pathToFileURL(process.cwd()+'/index.html').href)
 p.go=async a=>{await p.waitForSelector('[data-do="'+a+'"]');await p.evaluate(a=>document.querySelector('[data-do="'+a+'"]').click(),a);console.log(a)}
 return p
}
try{
 const p=await page()
 await p.screenshot({path:join(dir,'ink-start.png')})
 if(tour){
  await p.go('explore');await p.type('#nick','alpha');await p.go('tourCreate')
  await p.waitForSelector('#bar')
  const code=await p.$eval('#bar',el=>el.innerText.match(/\d{6}/)[0])
  assert(!await p.$('#quests'))
  await p.go('gift:1')
  await p.waitForFunction(()=>document.querySelector('#party')?.innerText.includes('御风'))
  const q=await page()
  await q.go('explore');await q.$eval('#nick',el=>el.value='');await q.type('#nick','bravo')
  await q.type('#roomNumber',code);await q.go('tourJoin')
  await q.waitForSelector('[data-do="visit:alpha"]')
  await p.waitForSelector('[data-do="visit:bravo"]')
  assert(!await q.$('[data-do="rolePractice"]'))
  await q.go('gift:2')
  await p.waitForFunction(()=>document.querySelector('.travelMate')?.innerText.includes('御水'),{polling:200})
  await q.go('map');await q.waitForSelector('#landMap')
  await q.$eval('#landMap',el=>el.dispatchEvent(new MouseEvent('click',{clientX:el.getBoundingClientRect().left+10,clientY:el.getBoundingClientRect().top+10})))
  await p.waitForFunction(()=>parseInt(document.querySelector('.travelMate')?.innerText.split('\n')[1])>60,{polling:200})
  await q.go('visit:alpha')
  await p.waitForFunction(()=>parseInt(document.querySelector('.travelMate')?.innerText.split('\n')[1])<5,{polling:200})
  await q.keyboard.press('g')
  await p.waitForFunction(()=>document.querySelector('#callout')?.innerText.includes('bravo'),{polling:200})
  await q.screenshot({path:join(dir,'ink-tour.png')})
  await p.close()
  await q.waitForFunction(()=>document.querySelector('#bar')?.innerText.includes('1/9'))
  await q.go('gift:4')
  await q.waitForFunction(()=>document.querySelector('#party')?.innerText.includes('空间'))
  await q.go('menu');await q.go('guide');await q.go('back')
  assert(!/抓捕|逃跑|任务|练习/.test(await q.$eval('#board',el=>el.innerText)))
  console.log('free exploration join, gifts, map, visit, mark and host departure PASS')
 }else{
 let runner=p
 if(process.argv.includes('--multi')){
  const q=await page();await q.$eval('#screen',()=>localStorage.removeItem('inkNick'))
  runner=q
  await p.go('create');await p.type('#nick','alpha');await p.go('gocreate')
  await p.waitForSelector('#machine')
  const code=await p.$eval('#screen small',e=>e.innerText.match(/\d{6}/)[0])
  await q.go('join');await q.$eval('#nick',el=>el.value='');await q.type('#nick','bravo');await q.type('#roomNumber',code);await q.go('gojoin')
  await q.waitForFunction(()=>document.querySelectorAll('.seat').length===2&&!document.querySelector('#screen').innerText.includes('连接中'))
  await q.go('prepare');await p.waitForFunction(()=>document.querySelector('#screen').innerText.includes('已准备'))
  await p.go('start')
  await q.waitForSelector('[data-do="rolePractice"]')
  await q.go('rolePractice')
  await q.waitForFunction(()=>document.querySelector('#actionsInk')?.innerText.includes('自动抓捕'))
  await q.waitForFunction(()=>document.querySelector('#callout')?.innerText.includes('抓到'),{polling:100})
  await slot(q,2,/听岚/)
  await q.keyboard.press('r');await slot(q,2,/听岚[0-9.]+s/);await slot(q,2,/听岚就绪/)
  await q.go('free');await slot(q,2,/听岚就绪/)
  console.log('multiplayer practice capture, R and cooldown toggle PASS')
  const townText=(tab,text)=>tab.waitForFunction(t=>document.querySelector('#actionsInk')?.innerText.includes(t),{polling:80},text)
  await q.go('alleyPractice');await townText(q,'0.78 秒')
  await q.keyboard.press('e');await townText(q,'翻窗恢复')
  await p.go('alleyPractice');await townText(p,'0.42 秒')
  await p.go('alleyPractice');await townText(p,'放屏封路')
  await q.go('alleyPractice');await townText(q,'击破屏风')
  await townText(p,'屏风挡路')
  await q.keyboard.press('e')
  await townText(p,'放屏封路恢复')
  console.log('remote vault, shared blind and break PASS')
  await q.go('finish');await p.go('finish');await q.waitForSelector('.inkCards');await q.go('gift:1')
 }else{
 await p.evaluate(()=>localStorage.inkOptions=JSON.stringify({bindings:{v:'y',b:'l'}}))
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.inkOptions).bindings),{b:'l'})
 await p.go('settings')
 assert(!await p.$('[data-do="bind:v"]'))
 await p.go('skin:pine')
 assert.equal(await p.$eval('[data-do="skin:pine"]',el=>el.getAttribute('aria-pressed')),'true')
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('mojing-v1')).settings.skin),'pine')
 await p.go('skin:plain')
 await p.go('bind:b');await p.keyboard.press('v')
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.inkOptions).bindings.b),'v')
 await p.go('back')
 await p.go('solo');await p.go('start')
 await slot(p,1,/短冲就绪/);await slot(p,2,/藏器/)
 await p.go('gatePractice');await wait(450)
 await p.screenshot({path:join(dir,'practice-gate.png')})
 const callout=text=>p.waitForFunction(text=>document.querySelector('#callout')?.innerText.includes(text),{polling:40,timeout:15000},text)
 await p.keyboard.down('w')
 try{await callout('开启灵门')}catch(error){
  console.log(await p.$eval('#board',el=>el.innerText))
  await p.screenshot({path:join(dir,'practice-failure.png')})
  throw error
 }finally{await p.keyboard.up('w')}
 await callout('金光接引')
 await p.waitForFunction(()=>document.querySelector('#board')?.innerText.includes('撤离练习完成'))
 assert.match(await p.$eval('#bar',el=>el.innerText),/练习/)
 await p.go('town')
 await slot(p,2,/藏器(茶罐|墨匣|灯笼)/)
 await p.keyboard.press('r');await slot(p,2,/收回/)
 await p.keyboard.press('r');await slot(p,2,/藏器(茶罐|墨匣|灯笼)/)
 await p.go('rolePractice');await slot(p,2,/铃索/)
 await p.go('gift:4');await slot(p,2,/移阵选驿点/)
 await p.keyboard.press('q');await p.waitForFunction(()=>document.querySelector(".talentHint")?.innerText.includes("下次短闪"))
 await p.keyboard.press('r');await p.go('relay:0')
 await slot(p,2,/移阵2\ds/)
 await p.go('free');await slot(p,2,/移阵选驿点/)
 await p.go('free');await p.go('rolePractice')
 await slot(p,2,/折径/)
 await p.go('town');await p.go('gift:3');await slot(p,2,/纸替就绪/)
 await p.keyboard.press('r');await slot(p,1,/疾影暂停/)
 await p.keyboard.press('r');await slot(p,2,/纸替就绪/)
 await p.go('gift:1');await slot(p,1,/越障就绪/)
 await p.keyboard.press('Shift');await slot(p,1,/越障[0-9.]+s/)
 await p.screenshot({path:join(dir,'ink-practice.png')})
 console.log('gate, disguise, relay, free cooldown, decoy and vault PASS')
 await p.go('finish')}
 await p.bringToFront();await p.waitForSelector('.inkCards');await p.go('gift:2');await wait(8500);console.log(await p.$eval('#inkGame',el=>el.innerText.slice(0,150)));await p.waitForFunction(()=>document.querySelector('#bar')?.innerText.includes('常规'))
 // On a guest this highlight can only appear after the host returns its state.
 await runner.go('more')
 const track='#quests [data-do^="track:"]'
 await runner.waitForSelector(track)
 const choice=await runner.$eval(track,el=>el.dataset.do)
 await runner.go(choice)
 await runner.waitForSelector('[data-do="'+choice+'"].chosen')
 await runner.go('more')
 console.log(runner===p?'solo tracking PASS':'remote tracking round trip PASS')
 if(runner!==p){
  await runner.bringToFront()
  for(const [key,field] of [['r','skills'],['Shift','moves']]){
   const before=await runner.$eval('.talentBar',(el,f)=>Number(el.dataset[f]),field)
   await runner.keyboard.press(key)
   await runner.waitForFunction((f,n)=>Number(document.querySelector('.talentBar')?.dataset[f])>n,
    {timeout:12000},field,before)
   console.log('host completed',key)
  }
  await runner.keyboard.down('q')
  await slot(runner,1,/观察64米/)
  await runner.keyboard.up('q')
  await slot(runner,1,/越障就绪/)
  await p.bringToFront()
  console.log('remote talent and dash acknowledged by host PASS')
 }
 // The player arrow is permanent. The old unconditional enemy arrow must be gone.
 await p.waitForFunction(()=>{
  const c=document.querySelector('#inkRadar'),data=c.getContext('2d').getImageData(0,0,360,360).data
  const contains=(r,g,b)=>data.some((a,i,d)=>i%4===0&&a===r&&d[i+1]===g&&d[i+2]===b)
  return !c.hidden&&contains(16,79,131)&&!contains(197,56,37)
 },{polling:300})
 await p.keyboard.press('n');await p.waitForFunction(()=>document.querySelector('#inkRadar').hidden)
 await p.keyboard.press('n');await p.waitForFunction(()=>!document.querySelector('#inkRadar').hidden)
 assert(!(await p.$eval('#board',el=>el.innerText)).includes('伪装'))
 await p.screenshot({path:join(dir,'ink-match.png')})
 await p.keyboard.down('y')
 await p.waitForSelector('#inkRadar[aria-label="小地图半径 400 m"]')
 await p.screenshot({path:join(dir,'ink-wide.png')})
 await p.keyboard.up('y')
 await p.waitForSelector('#inkRadar:not([aria-label="小地图半径 400 m"])')
 await p.keyboard.down('m');await p.waitForSelector('#landMap')
 await p.keyboard.down('m');await p.keyboard.up('m')
 assert(await p.$('#landMap'),'holding M must keep the map open')
 await p.keyboard.press('m');await p.waitForSelector('#landMap',{hidden:true})
 await p.go('map');await p.waitForSelector('#landMap')
 await p.keyboard.press('m');await p.waitForSelector('#landMap',{hidden:true})
 await p.keyboard.press('m');await p.waitForSelector('#landMap')
 await p.keyboard.press('Escape');await p.waitForSelector('#landMap',{hidden:true})
 console.log('wide radar, M toggle, repeat, button and Escape PASS')
 }
 if(errors.length)throw new Error(errors[0])
 console.log('PASS')
}finally{local?.kill();await browser.close()}
