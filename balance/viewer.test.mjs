import assert from 'node:assert/strict'
import {mkdtemp,readFile,writeFile} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {pathToFileURL} from 'node:url'
import puppeteer from 'puppeteer'
import {createRecorder} from '../js/balance-log.js'

const dir=await mkdtemp(join(tmpdir(),'ink-report-'))
console.log(dir)
const dummy={phase:'常规',green:0,t:0,ps:[{id:'testA',h:true,g:1},{id:'testB',g:0}]}
const rec=createRecorder(dummy,{matchId:'browser-1',build:'fixture'})
dummy.t=.05;rec.observe(dummy,.05)
dummy.phase='结算';dummy.win='抓捕方';rec.observe(dummy,.05)
const sample=rec.finish(dummy)
await writeFile(join(dir,'a.json'),JSON.stringify([sample,sample,{...sample,build:'<img>'}]))
const practice={...sample,matchId:'browser-2',configId:'runner-ai-v1',practiceSeed:12345,hasAI:true,
 slots:sample.slots.map(p=>({...p,ai:p.team==='runner'}))}
await writeFile(join(dir,'practice.json'),JSON.stringify([sample,practice]))
const browser=await puppeteer.launch({headless:true})
try{
 const page=await browser.newPage(),errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.setViewport({width:1280,height:870})
 const root=resolve(process.env.INK_GAME_DIR||'.')
 const {duels,build,configId}=JSON.parse(await readFile(join(root,'build','balance','summary.json'),'utf8'))
 const goldTime=gap=>{
  const r=duels.metalBonus.find(x=>x.gap===gap&&x.hunter==='御金'&&x.runner==='御金')
  assert.ok(r.caught>0)
  return (Math.round(r.caught*100)/100).toFixed(2)
 }
 await page.goto(pathToFileURL(join(root,'build','balance','追逃平衡报告.html')).href)
 await page.waitForSelector('.line')
 assert.ok((await page.$eval('#version',el=>el.innerText)).includes(build))
 assert.equal((await page.$$('.line')).length,5)
 assert.match(await page.$eval('#overview',el=>el.innerText),configId.startsWith('s2-')?/漏答符文[\s\S]*每 2 秒[\s\S]*每 3 秒/:/自救慢一倍/)
 await page.screenshot({path:join(dir,'overview.png')})
 await page.click('[data-page="duels"]')
 assert.equal((await page.$$('.matrix td')).length,25)
 await page.screenshot({path:join(dir,'grid.png')})
 const cell=()=>page.$eval('.matrix td',e=>e.innerText)
 assert.equal(await cell(),'—')
 await page.click('#condition button:last-child')
 assert.equal(await cell(),goldTime(18))
 await page.click('#distance button:first-child')
 assert.equal(await cell(),goldTime(9))
 await page.setViewport({width:390,height:844})
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.click('[data-page="logs"]')
 const input=await page.$('#upload')
 await input.uploadFile(join(dir,'a.json'))
 await page.waitForSelector('#results table')
 assert.match(await page.$eval('#message',el=>el.innerText),/1 组.*1 条重复.*1 条无效/)
 assert.match(await page.$eval('#results',el=>el.innerText),/纳入 1 局/)
 assert.match(await page.$eval('#results',el=>el.innerText),/无人撤离 1 局/)
 await input.uploadFile(join(dir,'practice.json'))
 await page.waitForSelector('#results details summary')
 assert.match(await page.$eval('#message',el=>el.innerText),/2 组/)
 assert.match(await page.$eval('#results',el=>el.innerText),/AI 逃跑者/)
 await page.click('#results details summary')
 assert.match(await page.$eval('#results details',el=>el.innerText),/12345\s+御风\s+御金\s+抓捕方/)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.deepEqual(errors,[])
 console.log('PASS offline report, 25 duels, policy toggle, responsive layout and JSON replay')
}finally{await browser.close()}
