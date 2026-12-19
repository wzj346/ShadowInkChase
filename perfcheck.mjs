// Development-only route. Build into build/perf; never touch the publishable files.
import esbuild from 'esbuild'
import puppeteer from 'puppeteer'
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {parseArgs} from 'node:util'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {summarize} from './js/performance.js'
import assert from 'node:assert/strict'

const {values:args}=parseArgs({options:{quick:{type:'boolean'},current:{type:'boolean'},quality:{type:'string',default:'auto'},
  width:{type:'string',default:'1920'},height:{type:'string',default:'1080'}}})
const quick=!!args.quick,quality=args.quality
assert.ok(['low','auto','high'].includes(quality))
const config={width:Number(args.width),height:Number(args.height),quality,
  warmup:quick?1:20,seconds:quick?6:60,rounds:3,seed:37471,candidate:args.current?'current':'matrix'}
const out=resolve('build','perf-'+quality+(args.current?'-current':'')+(quick?'-quick':''))
mkdirSync(out,{recursive:true})
const save=(name,data)=>writeFileSync(join(out,name),data)
const route=['town','bamboo','temple','lotusLake','aurora']
const hook=String.raw`
 globalThis.__lab={
   snapshot:readSnapshot,rows:readRows,count:readCount,stats:audio.audioStatus,
   start(q){
     if(s)reset()
     conf.safe=false;conf.fps=60;conf.q=q;b.quality(q);audio.unlock()
     newGame();s.seed=2;s.clock=725
   },
   move(site,d=8){
     command('jump',spots.findIndex(a=>a.id===site))
     b.view.dist=d;b.view.yaw=.6;b.view.angle=.35
   },
   home(){if(s)reset()},
   quality(q){conf.q=q;b.quality(q)},
   inspect(){
     const geo=new Set(),mat=new Set(),textures=new Set()
     let objects=0,instances=0,meshes=0,cached=0
     b.scene.traverse(o=>{
       objects++
       if(o.isMesh)meshes++
       if(o.isInstancedMesh)instances++
       if(!o.matrixAutoUpdate&&!o.matrixWorldAutoUpdate)cached++
       if(o.geometry)geo.add(o.geometry)
       if(o.material)for(const m of [o.material].flat()){
         mat.add(m)
         for(const t of Object.values(m))if(t?.isTexture)textures.add(t)
       }
     })
     return {objects,meshes,instances,cached,geometry:geo.size,materials:mat.size,textureRefs:textures.size}
   }
 }
`
const build=await esbuild.build({
  entryPoints:['js/app.js'],write:false,bundle:true,format:'iife',target:'es2020',minify:true,legalComments:'none',
  alias:{three:resolve('vendor/three.module.js')},
  plugins:[{name:'route-only',setup(build){
    build.onLoad({filter:/[\\/]js[\\/]game\.js$/},({path})=>{
      const source=readFileSync(path,'utf8')
      const point=' const tutor=createLessons('
      assert.ok(source.includes(point))
      return {contents:"import {performanceSnapshot as readSnapshot,performanceRows as readRows,frameCount as readCount} from './performance.js'\n"+
        source.replace(point,()=>hook+'\n'+point)}
    })
  }}]
})
const html=readFileSync('index.template.html','utf8')
  .replace('<!--INLINE_CSS-->',()=>'<style>'+readFileSync('css/main.css','utf8')+'</style>')
  .replace('<!--INLINE_JS-->',()=>'<script>{let n=37471;Math.random=()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)}\n'+build.outputFiles[0].text+'</script>')
save('route.html',html)
const source=pathToFileURL(join(out,'route.html')).href
const browser=await puppeteer.launch({headless:true,protocolTimeout:240000,executablePath:process.env.PUPPETEER_EXECUTABLE_PATH||
  ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync),
  args:['--disable-background-networking','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
const report={config,route,browser:await browser.version(),testBytes:Buffer.byteLength(html),
  sha256:createHash('sha256').update(html).digest('hex'),runs:[],resources:[],loss:null}
const raw={baseline:[],after:[]}
const summary=rows=>Object.fromEntries(['intervalMs','simMs','cameraMs','environmentMs','hudMs','submitMs','cpuMs','gpuMs','calls','triangles','geometries','textures','programs','passes'].map(key=>[key,summarize(rows.map(row=>row[key]))]))
function flush(){
  for(const [mode,rows] of Object.entries(raw)){
    if(!rows.length)continue
    const keys=Object.keys(rows[0])
    save('perf-'+mode+'.csv',[keys.join(','),...rows.map(row=>keys.map(k=>row[k]??'NA').join(','))].join('\n')+'\n')
  }
  save('summary.json',JSON.stringify(report,null,2))
}
async function waitFrames(page,n=3){
  await page.evaluate(async n=>{
    const start=__lab.count()
    while(__lab.count()<start+n)await new Promise(requestAnimationFrame)
  },n)
}
try{
  for(let round=1;round<=config.rounds;round++){
    for(const mode of round%2?['baseline','after']:['after','baseline']){
      const page=await browser.newPage(),errors=[]
      await page.setViewport({width:config.width,height:config.height,deviceScaleFactor:1})
      page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
      await page.setOfflineMode(true)
      const url=source+'?perfGpu=1'+(mode==='baseline'?'&perfBaseline=1':args.current?'':'&perfBaseline=0')
      await page.goto(url,{waitUntil:'load'})
      await page.waitForFunction(()=>globalThis.__lab?.count()>0)
      const cold=await page.evaluate(()=>__lab.snapshot().firstSubmitMs)
      if(!report.device)report.device=await page.evaluate(()=>{
        const gl=document.querySelector('#scene-canvas').getContext('webgl2')
        const debug=gl?.getExtension('WEBGL_debug_renderer_info')
        return {cores:navigator.hardwareConcurrency,renderer:debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):'NA'}
      })
      await page.reload({waitUntil:'load'})
      await page.waitForFunction(()=>globalThis.__lab?.count()>0)
      const warm=await page.evaluate(()=>__lab.snapshot().firstSubmitMs)
      await page.evaluate(q=>__lab.start(q),quality)
      await waitFrames(page)
      const sample=await page.evaluate(async({config,route})=>{
        const next=()=>new Promise(requestAnimationFrame)
        const prepared=performance.now()
        let zone=-1
        while(performance.now()-prepared<config.warmup*1000){
          const i=Math.min(4,Math.floor((performance.now()-prepared)/(config.warmup*200)))
          if(zone!==i){__lab.move(route[i]);zone=i}
          await next()
        }
        const start=performance.now(),first=__lab.count(),markers=[]
        zone=-1
        while(performance.now()-start<config.seconds*1000){
          const i=Math.min(4,Math.floor((performance.now()-start)/(config.seconds*200)))
          if(zone!==i){
            __lab.move(route[i],i===2?28:8)
            markers.push({zone:route[i],frame:__lab.count()+1});zone=i
          }
          await next()
        }
        const elapsed=performance.now()-start
        const rows=__lab.rows().filter(row=>row.frame>first)
        for(const row of rows)row.zone=markers.filter(m=>m.frame<=row.frame).at(-1)?.zone
        return {elapsed,rows,snapshot:__lab.snapshot(),inventory:__lab.inspect(),audio:__lab.stats()}
      },{config,route})
      const {rows,...meta}=sample
      assert.ok(rows.length>0)
      assert.equal(meta.snapshot.optimized,mode==='after'&&!args.current)
      assert.equal(meta.snapshot.reuseScratch,mode==='after')
      raw[mode].push(...rows.map(row=>({round,...row})))
      const result={mode,round,cold,warm,...meta,summary:summary(rows),
        areas:Object.fromEntries(route.map(id=>[id,summary(rows.filter(r=>r.zone===id))]))}
      report.runs.push(result);flush()
      console.log(mode,round,rows.length,'frames',result.summary.intervalMs,'cpu p50',result.summary.cpuMs.p50)
      if(round===1)await page.screenshot({path:join(out,mode+'.png')})
      if(round===config.rounds&&mode==='after'){
        const session=await page.createCDPSession()
        for(const q of ['low','auto','high']){
          await page.evaluate(q=>__lab.quality(q),q)
          await waitFrames(page)
          await page.screenshot({path:join(out,'quality-'+q+'.png')})
        }
        await page.evaluate(q=>__lab.quality(q),quality)
        for(let game=1;game<=3;game++){
          if(game>1)await page.evaluate(q=>__lab.start(q),quality)
          for(let i=0;i<20;i++){
            await page.evaluate(i=>__lab.move(i%2?'town':'bamboo',i%2?8:78),i)
            await waitFrames(page,2)
          }
          await page.evaluate(()=>__lab.home())
          await waitFrames(page,5)
          await session.send('HeapProfiler.collectGarbage')
          const {JSEventListeners,Nodes,JSHeapUsedSize}=await page.metrics()
          report.resources.push({game,JSEventListeners,Nodes,JSHeapUsedSize,...await page.evaluate(()=>({
            last:__lab.rows().at(-1),inventory:__lab.inspect(),audio:__lab.stats()
          }))})
          flush()
        }
        await session.detach()
        report.loss=await page.evaluate(async()=>{
          const gl=document.querySelector('#scene-canvas').getContext('webgl2')
          const ext=gl?.getExtension('WEBGL_lose_context')
          if(!ext)return 'NA'
          const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
          ext.loseContext();await wait(330)
          const lost=__lab.snapshot().lost
          ext.restoreContext();await wait(1800)
          const snapshot=__lab.snapshot()
          return {lost,restored:!snapshot.lost,restores:snapshot.restores}
        })
      }
      await page.close();flush()
      assert.deepEqual(errors,[])
    }
  }
}finally{await browser.close()}
console.log(out)
