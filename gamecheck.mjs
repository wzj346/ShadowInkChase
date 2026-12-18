import puppeteer from 'puppeteer'
import {pathToFileURL} from 'node:url'
import {spawn} from 'node:child_process'
const local=process.argv.includes('--multi')?spawn(process.execPath,['serve.mjs'],{env:{...process.env,PORT:18476}}):null
const browser=await puppeteer.launch({headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
const errors=[]
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function page(){
 const p=await browser.newPage();await p.setViewport({width:900,height:640})
 p.setDefaultTimeout(65000)
 p.on('pageerror',err=>{if(!errors.includes(err.message))console.log(err.stack);errors.push(err.message)})
 await p.setRequestInterception(true)
 p.on('request',r=>r.url().startsWith('https:')?r.abort():r.continue())
 await p.goto(process.argv.includes('--multi')?'http://127.0.0.1:18476':pathToFileURL(process.cwd()+'/index.html').href)
 p.go=async a=>{await p.waitForSelector('[data-do="'+a+'"]');await p.evaluate(a=>document.querySelector('[data-do="'+a+'"]').click(),a);console.log(a)}
 return p
}
try{
 const p=await page()
 await p.screenshot({path:'/tmp/ink-start.png'})
 if(process.argv.includes('--multi')){
  const q=await page();await q.$eval('#screen',()=>localStorage.removeItem('inkNick'))
  await p.go('create');await p.type('#nick','alpha');await p.go('gocreate')
  await p.waitForSelector('#machine')
  const code=await p.$eval('#screen small',e=>e.innerText.match(/\d{6}/)[0])
  await q.go('join');await q.type('#nick','bravo');await q.type('#roomNumber',code);await q.go('gojoin')
  await q.waitForFunction(()=>document.querySelectorAll('.seat').length===2&&!document.querySelector('#screen').innerText.includes('连接中'))
  await q.go('prepare');await p.waitForFunction(()=>document.querySelector('#screen').innerText.includes('已准备'))
  await p.go('start');await q.go('finish');await p.go('finish');await q.waitForSelector('.inkCards');await q.go('gift:1')
 }else{await p.go('solo');await p.go('start');await p.go('rolePractice');await p.go('finish')}
 await p.bringToFront();await p.waitForSelector('.inkCards');await p.go('gift:2');await wait(8500);console.log(await p.$eval('#inkGame',el=>el.innerText.slice(0,150)));await p.waitForFunction(()=>document.querySelector('#bar')?.innerText.includes('常规'))
 await wait(900);console.log(await p.$eval('#board',el=>el.innerText))
 await p.screenshot({path:'/tmp/ink-match.png'})
 await p.keyboard.press('m');await p.waitForSelector('#landMap')
 if(errors.length)throw new Error(errors[0])
 console.log('PASS')
}finally{local?.kill();await browser.close()}
