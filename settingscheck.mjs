// Run after npm run build. Reuse Chrome's initial tab and isolated profile.
// Screenshots and the diagnostics export stay in the OS temp directory.
import assert from 'node:assert/strict'
import {mkdtemp,readFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {setTimeout as wait} from 'node:timers/promises'
import puppeteer from 'puppeteer'

const dir=await mkdtemp(join(tmpdir(),'huimo-settings-'))
const url=pathToFileURL(resolve(process.env.INK_GAME_DIR||'.','index.html')).href
console.log('Screenshots and offline diagnostics:',dir)
const browser=await puppeteer.launch({headless:true,downloadBehavior:{policy:'allow',downloadPath:dir},
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
try{
  const page=(await browser.pages())[0]||await browser.newPage()
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.setDefaultTimeout(45000)
  await page.setRequestInterception(true)
  page.on('request',r=>/^https?:/.test(r.url())?r.abort():r.continue())
  const button=action=>'#screen [data-do="'+action+'"]'
  const click=action=>page.click(button(action))
  const prefs=()=>page.evaluate(()=>JSON.parse(localStorage.inkOptions||'{}'))
  async function capture(name){
    const layout=await page.$eval('#screen section',el=>{
      const r=el.getBoundingClientRect()
      const overflow=[...el.querySelectorAll('button,label,output')].filter(item=>item.scrollWidth>item.clientWidth+1)
      return {inside:r.x>=0&&r.y>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1,
        clipped:el.scrollWidth>el.clientWidth+1,scroll:el.scrollHeight-el.clientHeight,
        overflow:overflow.map(item=>item.textContent.trim())}
    })
    console.log(name,layout)
    await page.screenshot({path:join(dir,name+'.jpg'),type:'jpeg',quality:86})
    assert.ok(layout.inside&&!layout.clipped,name+' should fit the viewport')
    assert.deepEqual(layout.overflow,[],name+' clipped labels')
  }
  await page.setViewport({width:1024,height:720})
  await page.goto(url+'?profile=1',{waitUntil:'networkidle2'})
  await page.waitForSelector(button('settings'),{visible:true})
  await capture('desktop-home')
  await click('settings')
  await page.waitForSelector('#lookX',{visible:true})
  await capture('desktop-settings')
  for(const [id,step] of [['lookX','Home'],['lookY','End'],['musicVolume','Home'],['ambienceVolume','Home'],['effectsVolume','Home'],['alertVolume','Home']]){
    await page.click('#'+id)
    await page.keyboard.press(step)
    assert.equal((await prefs())[id],id==='lookX'?.25:id==='lookY'?3:0)
  }
  await page.click('#invertY')
  await page.click('#reduceMotion')
  await click('bind:b')
  await page.keyboard.press('v')
  const options=await prefs()
  assert.ok(options.invertY&&options.reduceMotion)
  assert.equal(options.bindings.b,'v')
  await click('sound')
  assert.equal((await prefs()).volume,false)
  const info=await page.evaluate(()=>window.inkDiagnostics())
  assert.equal(info.mode,'大厅')
  assert.ok(info.performance.frames>0)
  for(const bus of ['master','ui','music','effects','ambience','alert'])assert.equal(info.audio.levels[bus],0,bus)
  await click('diagnostics')
  let saved
  for(let i=0;i<60;i++){
    try{saved=JSON.parse(await readFile(join(dir,'huimo-diagnostics.json'),'utf8'));break}
    catch(err){if(err.code!=='ENOENT')throw err;await wait(100)}
  }
  assert.ok(saved,'diagnostics download missing')
  assert.equal(saved.mode,info.mode)
  assert.deepEqual(saved.audio.levels,info.audio.levels)
  assert.ok(saved.performance.frames>=info.performance.frames)
  assert.equal(saved.network,null)
  assert.doesNotMatch(JSON.stringify(saved),/"(nick|room|ps|position|coords|bindings|password|token|ip)":/)
  console.log('Diagnostics:',saved.version,saved.mode,saved.performance.frames,'frames, audio buses muted')
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}])
  await page.setViewport({width:390,height:660})
  await page.goto(url,{waitUntil:'networkidle2'})
  await page.waitForSelector(button('settings'),{visible:true})
  assert.equal(await page.evaluate(()=>typeof window.inkDiagnostics),'undefined')
  assert.ok(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches))
  await capture('small-home')
  await click('settings')
  assert.ok(await page.$eval('#reduceMotion',el=>el.checked))
  assert.equal(await page.$eval('#lookX',el=>el.valueAsNumber),.25)
  assert.equal(await page.$eval('#alertVolume',el=>el.valueAsNumber),0)
  await capture('small-settings')
  await page.hover('.inkSettings')
  await page.mouse.wheel({deltaY:1300})
  await page.waitForFunction(()=>document.querySelector('.inkSettings').scrollTop>0)
  await capture('small-keys')
  await click('reset')
  const defaults=await prefs()
  assert.ok(defaults.volume&&!defaults.reduceMotion&&!defaults.invertY)
  for(const key of ['musicVolume','ambienceVolume','effectsVolume','alertVolume','lookX','lookY'])assert.equal(defaults[key],1)
  assert.deepEqual(defaults.bindings,{})
  await click('back')
  await page.waitForSelector(button('solo'),{visible:true})
  assert.deepEqual(errors,[])
  console.log('PASS desktop and reduced motion, mouse, keyboard, rebinding, persisted settings, reset and diagnostics')
}finally{await browser.close()}
