// Six real WebRTC clients in one browser context, plus a full two-page game.
// No addresses, player payloads, ICE strings or room tokens in the report.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {writeFileSync} from 'node:fs'
import {build} from 'esbuild'
import puppeteer from 'puppeteer'

const port=18479
const server=spawn(process.execPath,['serve.mjs'],{env:{...process.env,PORT:port}})
const origin='http://127.0.0.1:'+port
let browser
try{
 await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('exit',()=>reject(Error('room service failed')))})
 browser=await puppeteer.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader',
   '--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']})
 const report={environment:'loopback, one machine',browser:await browser.version()}
 const page=await browser.newPage()
 server.stderr.pipe(process.stderr)
 page.on('pageerror',e=>console.error(e.message))
 page.on('console',msg=>{if(msg.type()==='error')console.log(msg.text().slice(0,100))})
 await page.setJavaScriptEnabled(false)
 await page.goto(origin)
 await page.setJavaScriptEnabled(true)
 assert.equal(await page.evaluate(()=>location.origin),origin)
 const source=await build({stdin:{contents:"import {connect} from './js/link.js'; import {newPractice,tick,act} from './js/match.js'; import {projectState,validSnapshot,recoveryCopy} from './js/network.js'; window.lab={connect,newPractice,tick,act,projectState,validSnapshot,recoveryCopy}",resolveDir:process.cwd()},bundle:true,write:false})
 await page.addScriptTag({content:source.outputFiles[0].text})
 report.mesh=await page.evaluate(async()=>{
  const {connect,newPractice,tick,act,projectState,validSnapshot,recoveryCopy}=window.lab
  const clients=[],rooms=[],issues=[],stateCounts=[0,0,0,0,0,0],friends=['AA','BB','CC','DD','EE','FF']
  const wait=ms=>new Promise(r=>setTimeout(r,ms))
  const until=async label=>{
   const deadline=performance.now()+20000
   while(!label()){
    if(issues.length||performance.now()>deadline)throw Error(issues.join(',')||'mesh timeout '+String(label))
    await wait(40)
   }
  }
  let commands=0
  try{
   for(const [i,name] of friends.entries()){
    clients.push(connect(name,'457280',i===0,(ids,explore,room)=>rooms[i]=room,
     (x,m)=>{if(m.state&&validSnapshot(m.state)&&m.state.epoch===rooms[i].epoch&&m.state.tick===stateCounts[i]+1&&m.recovery===(i===1))stateCounts[i]++;if(i===0&&m.cmd==='skill')commands++},err=>issues.push(err)))
    await until(()=>rooms[i]?.ids.length===i+1)
   }
   await until(()=>clients.every(c=>friends.every(x=>c.ready(x))))
   clients[0].start({host:friends[0],backup:friends[1],ai:0,roles:{AA:true,BB:true,CC:true},hard:false})
   await until(()=>rooms.every(r=>r.live))
   const state=newPractice(friends.map((id,i)=>({name:id,id,h:i<3})),0)
   for(const p of state.ps)act(state,p,'ready')
   for(let i=0;i<880;i++)tick(state,.05)
   if(state.phase!=='常规')throw Error('phase not running')
   for(let n=0;n<80;n++){
    for(const p of state.ps)act(state,p,'skill')
    tick(state,.05);state.epoch=rooms[0].epoch;state.tick=n+1
    for(let i=1;i<6;i++){
     clients[0].send({state:i===1?recoveryCopy(state,Date.now()):projectState(state,friends[i]),recovery:i===1},friends[i])
     clients[i].send({cmd:'skill'},friends[0])
    }
    await wait(50)
   }
   await until(()=>stateCounts.slice(1).every(n=>n===80)&&commands===400)
   const status=clients.map(c=>c.status())
   clients[0].close()
   await until(()=>rooms.slice(1).every(r=>r.host==='BB'&&r.epoch===3))
   clients[1].close()
   await until(()=>rooms.slice(2).every(r=>!r.live))
   return {status,stateCounts,commands,authorityTransitions:['active','designated standby','safe lobby']}
  }finally{for(const c of clients)c.close()}
 })
 console.log('PASS 6 local clients, 15 RTC links, 400 snapshots, 400 commands, two host exits')
 await page.close()
 const errors=[]
 async function open(){
  const p=await browser.newPage()
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(90000)
  await p.setViewport({width:800,height:600})
  await p.evaluateOnNewDocument(()=>{localStorage.inkOptions=JSON.stringify({q:'low',fps:30,volume:false})})
  await p.goto(origin+'/?profile=1')
  p.go=async key=>{const selector='[data-do="'+key+'"]';await p.waitForSelector(selector);await p.evaluate(sel=>document.querySelector(sel).click(),selector)}
  return p
 }
 const a=await open(),b=await open()
 await a.go('create');await a.$eval('#nick',n=>n.value='roomA');await a.go('gocreate')
 await a.waitForSelector('#machine')
 const room=await a.$eval('#screen small',el=>el.innerText.match(/\d{6}/)[0])
 await b.go('join');await b.$eval('#nick',n=>n.value='roomB')
 await b.type('#roomNumber',room);await b.go('gojoin')
 await b.waitForFunction(()=>window.inkDiagnostics().network?.links[0]?.channelMs!=null)
 await b.go('prepare')
 await a.waitForFunction(()=>document.querySelector('#screen').innerText.includes('已准备'),{polling:150})
 await a.select('#spare','roomB')
 await a.go('start')
 await b.waitForSelector('[data-do="rolePractice"]')
 await b.go('gift:2')
 await b.waitForFunction(()=>document.querySelector('#party')?.innerText.includes('御水'))
 await b.keyboard.down('w');await new Promise(r=>setTimeout(r,1250));await b.keyboard.up('w')
 report.host=await a.evaluate(()=>window.inkDiagnostics().network)
 report.guest=await b.evaluate(()=>window.inkDiagnostics().network)
 const t=Date.now()
 await a.close()
 await b.waitForFunction(()=>window.inkDiagnostics().recovering)
 const frozenTick=await b.evaluate(()=>window.inkDiagnostics().hostSteps)
 await b.waitForFunction(tick=>{const d=window.inkDiagnostics();return d.network.host&&!d.recovering&&d.hostSteps>tick},{polling:200},frozenTick)
 report.recoveryMs=Date.now()-t
 assert(report.recoveryMs>=14900)
 assert.equal(await b.evaluate(()=>window.inkDiagnostics().mode),'练习')
 await b.go('gift:1')
 await b.waitForFunction(()=>document.querySelector('#party')?.innerText.includes('御风'))
 await b.waitForFunction(()=>document.querySelector('#party')?.innerText.includes('离线'))
 await new Promise(resolve=>setTimeout(resolve,5300))
 const restored=await open()
 await restored.go('join');await restored.$eval('#nick',n=>n.value='roomA')
 await restored.type('#roomNumber',room);await restored.go('gojoin')
 await restored.waitForSelector('[data-do="rolePractice"]')
 assert.equal(await restored.evaluate(()=>window.inkDiagnostics().network.host),false)
 await restored.go('gift:3')
 // Chrome can suspend requestAnimationFrame on the background host page.
 // The room's timer and data channel continue independently.
 await b.waitForFunction(()=>document.querySelector('#party')?.innerText.includes('遁影'),{polling:200,timeout:20000})
 report.rejoin=await restored.evaluate(()=>window.inkDiagnostics().network)
 await b.close()
 await restored.waitForSelector('#machine')
 assert.equal(await restored.evaluate(()=>window.inkDiagnostics().mode),'大厅')
 console.log('PASS disconnected seat >5s, former host resumed as guest, no standby returned to lobby')
 assert.deepEqual(errors,[])
 console.log('PASS actual host tab closed, trusted standby resumed practice in',report.recoveryMs,'ms')
 if(process.argv.includes('--write'))writeFileSync('reports/network-local.json',JSON.stringify(report,null,2)+'\n')
}finally{await browser?.close();server.kill()}
