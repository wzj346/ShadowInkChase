// Real two-player chase. Collect packet counts only, never room codes or player data.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import puppeteer from 'puppeteer'
const live=process.argv.includes('--live')
const port=18487
const url=live?'https://huimo-room.huimo-play.workers.dev':'http://127.0.0.1:'+port
const server=live?null:spawn(process.execPath,['serve.mjs'],{env:{...process.env,PORT:port}})
const all=[],errors=[]
let browser
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function page(){
 const p=await (await browser.createBrowserContext()).newPage()
 all.push(p)
 p.setDefaultTimeout(45000)
 await p.setViewport({width:800,height:600})
 p.on('pageerror',e=>{if(!errors.includes(e.message))console.error(e.message);errors.push(e.message)})
 await p.evaluateOnNewDocument(()=>{
  localStorage.inkOptions=JSON.stringify({q:'low',fps:30,volume:false})
  const stats=window.samples={moves:0,states:0,changed:[0,0],maxSize:0,closed:0,heartbeats:0}
  const send=RTCDataChannel.prototype.send,prev=[]
  const amount=Object.getOwnPropertyDescriptor(RTCDataChannel.prototype,'bufferedAmount').get
  // Locally simulate a congested host uplink without touching the signalling socket.
  window.stall=ms=>{
   const until=performance.now()+ms
   Object.defineProperty(RTCDataChannel.prototype,'bufferedAmount',{
    configurable:true,get(){return performance.now()<until?150000:amount.call(this)}
   })
  }
  RTCDataChannel.prototype.send=function(data){
   const {m}=JSON.parse(data)
   if(m.move)stats.moves++
   if(m.state){
    stats.states++
    stats.maxSize=Math.max(stats.maxSize,data.length)
    m.state.ps.slice(0,2).forEach(({x,z},i)=>{
     if(prev[i]&&Math.hypot(x-prev[i].x,z-prev[i].z)>.05)stats.changed[i]++
     prev[i]={x,z}
    })
   }
   return send.call(this,data)
  }
  window.WebSocket=class extends WebSocket{
   constructor(...args){super(...args);this.addEventListener('message',e=>{if(JSON.parse(e.data).heartbeat)stats.heartbeats++});this.addEventListener('close',e=>stats.closed=e.code)}
  }
 })
 await p.goto(url+'/?profile=1',{waitUntil:'domcontentloaded'})
 p.go=async key=>{const sel='[data-do="'+key+'"]';await p.waitForSelector(sel);await p.$eval(sel,e=>e.click())}
 return p
}
async function report(){
 return Promise.all(all.map(p=>p.evaluate(()=>{
  const {mode,network:n,rejectedMoves}=inkDiagnostics(),link=n?.links[0]
  return {mode,reason:document.querySelector('#screen h2+p')?.innerText,notice:document.querySelector('#inkNotice')?.innerText,
   protocol:n?.protocol,fault:n?.fault,received:link?.received,replaced:link?.replaced,skipped:link?.skippedProbes,buffer:link?.bufferBytes.max,rejectedMoves,...samples}
 })))
}
async function run(phase,seconds){
 await Promise.all(all.map(p=>p.waitForFunction(phase=>inkDiagnostics().mode===phase,{},phase)))
 const before=await report()
 await Promise.all(all.map(p=>p.keyboard.down('w')))
 try{
  for(let i=0;i<seconds;i+=4){
   if(!live&&phase==='常规'&&i===4)await all[0].evaluate(()=>stall(8500))
   await wait(4000)
   const stats=await report()
   if(i%12===0)console.log(phase,i+4,JSON.stringify(stats))
   assert(stats.every(row=>row.mode===phase&&!row.fault&&!row.closed))
   assert.equal(errors.length,0)
   if(i%8===0)await Promise.all(all.map(p=>p.keyboard.press('s')))
  }
 }finally{await Promise.all(all.map(p=>p.keyboard.up('w')))}
 const [host,guest]=await report()
 if(!live&&phase==='常规'){
  assert(host.replaced>0&&host.skipped>0)
  assert(host.heartbeats>0&&guest.heartbeats>0)
  const received=guest.received
  await wait(1500)
  assert((await report())[1].received>received,'snapshots should resume after congestion')
 }
 assert(host.changed.every((n,i)=>n>before[0].changed[i]+3),'both players must move on host')
 assert(guest.received>before[1].received+5&&guest.moves>before[1].moves+5)
}
try{
 if(server)await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('exit',()=>reject(Error('server failed')))})
 browser=await puppeteer.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']})
 const a=await page(),b=await page()
 await a.go('create');await a.type('#nick','testA');await a.go('gocreate');await a.waitForSelector('#machine')
 const code=await a.$eval('#screen small',el=>el.innerText.match(/\d{6}/)[0])
 await b.go('join');await b.type('#nick','testB');await b.type('#roomNumber',code);await b.go('gojoin')
 await b.waitForFunction(()=>inkDiagnostics().network?.links[0]?.channelMs!=null)
 await b.go('prepare');await a.waitForFunction(()=>document.querySelector('#screen').innerText.includes('已准备'))
 await a.go('start')
 await run('练习',12)
 await Promise.all(all.map(p=>p.go('finish')))
 await Promise.all(all.map(async(p,i)=>{await p.waitForSelector('.inkCards');await p.go('gift:'+i)}))
 await run('常规',live?60:20)
 console.log('PASS simultaneous movement')
}catch(e){console.log(await report().catch(()=>[]));throw e}
finally{await browser?.close();server?.kill()}
