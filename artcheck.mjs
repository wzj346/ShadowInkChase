// Offline comparison of the source renderers. No release bundle is written.
// node artcheck.mjs [--quick] [--video] [--game]   PUPPETEER_EXECUTABLE_PATH is optional.
import puppeteer from 'puppeteer'
import {build} from 'esbuild'
import {existsSync,mkdtempSync,writeFileSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {keyframes} from './js/ink-gel.js'

const root=fileURLToPath(new URL('.',import.meta.url))
const dir=mkdtempSync(join(tmpdir(),'shadowink-art-'))
const quick=process.argv.includes('--quick')
const video=process.argv.includes('--video')
const game=process.argv.includes('--game')
console.log('Art comparison:',dir)

// Use the actual model, the same seeded garden, Three build, palette, and
// painting pass. Leave HUD, network, match state and moving NPCs out of this
// fixed-camera comparison. This measures a rendering sample, not match FPS.
function studio(T,buildGarden,model,inkKit,beginInkPose,painting,nodes,obstacles){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,innerWidth/innerHeight,.06,1350)
 const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
 renderer.setSize(innerWidth,innerHeight)
 renderer.info.autoReset=false
 document.body.append(renderer.domElement)
 const garden=buildGarden(scene),kit=inkKit(),paint=painting(renderer,scene,camera)
 // Check gameplay buffers bit for bit, including sections which have no art.
 let hash=0,details=0
 for(const m of garden.parts){
  for(const n of new Int32Array(m.geometry.attributes.position.array.buffer))hash=Math.imul(hash^n,16777619)
  for(const child of m.children)details+=child.geometry.attributes.position.count/3
 }
 globalThis.topology={hash,sections:garden.parts.length,obstacles:obstacles.length,details}
 const shade=new T.MeshBasicMaterial({map:garden.lampMap,color:0x171a19,transparent:true,opacity:.73,depthWrite:false})
 const dolls=['普通','御金','御风','御水','遁影','空间'].map((gift,index)=>{
  const b=model(scene,shade,{gift,accessory:[null,'竹叶','朱砂点','黛青纹'][index]},index)
  b.phase=.4+index*.61;b.mode=index?'idle':'player';return b
 })
 const target=new T.Vector3(),world=nodes.town.p
 const v=(...xyz)=>new T.Vector3(...xyz)
 function shoot(label,time=2,height=0,dt=1/60){
  const night=label.endsWith('-night'),low=label.endsWith('-low'),close=label.startsWith('ink')
  const six=label.startsWith('six')
  const name=label.split('-')[0]
  const [id,offset,aim]=({
   ink:['town',[0, .58,1.77],[0,.49,0]],
   profile:['town',[1.9,.59,.24],[0,.49,0]],
   back:['town',[-.22,1.53,-4.4],[0,.6,0]],
   six:['town',[0,1,6.55],[0,.53,0]],
   street:['town',[4,2.6,2],[0,2.62,-14]],
   shop:['town',[7,2.3,-2],[13,3.3,-16]],
   town:['town',[4,14,10],[0,1,-11]],
   home:['home',[7,4.6,11],[0,4.3,-1.7]],
   bamboo:['bamboo',[1,3.4,3],[-14,4.48,-16]],
   star:['star',[9,7,11],[0,4.8,0]],
   port:['port',[8,6,-53],[1,1,-74]]
  })[name]
  camera.position.copy(nodes[id].p).add(v(...offset))
  target.copy(nodes[id].p).add(v(...aim));camera.lookAt(target);camera.updateMatrixWorld()
  const style=night?'night':'mist'
  garden.palette(style,.5);garden.update(time,camera,0,low,target,camera.position.distanceTo(target))
  for(const m of garden.parts){
   const {center,radius}=m.geometry.boundingSphere
   m.visible=m.userData.dynamic||!m.userData.outer||center.distanceTo(target)<radius+(low?160:245)
  }
  for(const [i,b] of dolls.entries()){
   b.root.visible=b.shadow.visible=(close||six||name==='profile'||name==='back')&&(!i||six)
   if(!b.root.visible)continue
   beginInkPose(b)
   b.p.copy(world);b.p.y+=.08+(i?0:height)
   if(six)b.p.x+=(i-2.5)*1.03
   b.body.scale.setScalar(1);b.body.position.set(0,0,0)
   b.shadow.rotation.x=-Math.PI/2;b.shadow.position.copy(b.p);b.shadow.position.y+=.012
   if(!i)b.shadow.position.y-=height
   kit?.paint(b,time,dt,low,false)
  }
  renderer.info.reset()
  const start=performance.now()
  paint(time,{universe:style},low?'low':'high')
  const gl=renderer.getContext()
  // This synchronous readback forces submission/completion under SwiftShader.
  gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
  const {calls,triangles}=renderer.info.render
  return {calls,triangles,...renderer.info.memory,ms:Math.round((performance.now()-start)*10)/10}
 }
 globalThis.shoot=shoot
 globalThis.record=(label,fps)=>{
  const frames=[]
  const b=dolls[0]
  for(let i=0;i<fps*2.5;i++){
   // Fixed arc for animation review only. No test events enter a game.
   const f=i/fps-.5,h=Math.max(0,f-f*f)*1.12
   b.floor=!h;b.vel.y=h?(1-2*f)*6:0
   shoot(label,i/fps,h,1/fps)
   frames.push(renderer.domElement.toDataURL('image/webp',.91).split(',')[1])
  }
  return {frames,width:innerWidth,height:innerHeight,fps}
 }
}

// Build a short, fixed-frame-rate WebM from Chrome's VP8 WebP keyframes.
// Real-time MediaRecorder may emit no frames under load in headless WebGL.
// One video track, one cluster, 1 ms timecodes. Avoid an ffmpeg dependency.
function encode({frames,width,height,fps}){
 function number(n,len=4){
  const b=Buffer.alloc(len);b.writeUIntBE(n,0,len);return b
 }
 function tag(id,...children){
  const data=Buffer.concat(children)
  return Buffer.concat([Buffer.from(id,'hex'),number(0x10000000+data.length),data])
 }
 const duration=Buffer.alloc(8)
 duration.writeDoubleBE(frames.length*1000/fps)
 const header=tag('1a45dfa3',tag('4286',number(1,1)),tag('42f7',number(1,1)),
  tag('4282',Buffer.from('webm')),tag('4287',number(2,1)),tag('4285',number(2,1)))
 const info=tag('1549a966',tag('2ad7b1',number(1000000)),tag('4489',duration),
  tag('4d80',Buffer.from('artcheck')),tag('5741',Buffer.from('Chrome')))
 const track=tag('1654ae6b',tag('ae',tag('d7',number(1,1)),tag('73c5',number(1,1)),
  tag('83',number(1,1)),tag('86',Buffer.from('V_VP8')),
  tag('e0',tag('b0',number(width,2)),tag('ba',number(height,2)))))
 const blocks=frames.map((s,i)=>{
  const buf=Buffer.from(s,'base64')
  let start=12
  while(start+8<=buf.length&&buf.toString('ascii',start,start+4)!=='VP8 '){
   const size=buf.readUInt32LE(start+4)
   start+=8+size+(size%2)
  }
  assert.equal(buf.toString('ascii',start,start+4),'VP8 ')
  return tag('a3',number(0x81,1),number(Math.round(i*1000/fps),2),number(0x80,1),
   buf.subarray(start+8,start+8+buf.readUInt32LE(start+4)))
 })
 const cluster=tag('1f43b675',tag('e7',number(0,1)),...blocks)
 return Buffer.concat([header,tag('18538067',info,track,cluster)])
}

const bundle=await build({
 stdin:{contents:`
 import * as T from 'three'
 import {buildGarden} from './js/garden.js'
 import {model} from './js/flock.js'
 import {inkKit,beginInkPose} from './js/ink-gel.js'
 import {painting} from './js/painting.js'
 import {nodes,obstacles} from './js/terrain.js'
 (${studio.toString()})(T,buildGarden,model,inkKit,beginInkPose,painting,nodes,obstacles)
 `,resolveDir:root},bundle:true,format:'iife',target:'es2020',write:false,
 alias:{three:join(root,'vendor/three.module.js')},minify:true,legalComments:'none'
})
writeFileSync(join(dir,'studio.js'),bundle.outputFiles[0].contents)
writeFileSync(join(dir,'studio.html'),'<!doctype html><meta charset=utf-8><body style="margin:0"><script src="./studio.js"></script>')
if(game){
 const app=await build({entryPoints:[join(root,'js/app.js')],bundle:true,write:false,format:'iife',
  alias:{three:join(root,'vendor/three.module.js')},minify:true,target:'es2020',legalComments:'none'})
 const css=readFileSync(join(root,'css/main.css'),'utf8')
 const html=readFileSync(join(root,'index.template.html'),'utf8')
  .replace('<!--INLINE_CSS-->',()=>'<style>'+css+'</style>')
  .replace('<!--INLINE_JS-->',()=>'<script>'+app.outputFiles[0].text+'</script>')
 writeFileSync(join(dir,'preview.html'),html)
}
const chrome=process.env.ProgramFiles&&join(process.env.ProgramFiles,'Google','Chrome','Application','chrome.exe')
const executablePath=process.env.PUPPETEER_EXECUTABLE_PATH||(existsSync(chrome)?chrome:undefined)
const browser=await puppeteer.launch({headless:true,executablePath,args:[
 ...(process.getuid?.()===0?['--no-sandbox']:[]),'--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'
]})
const evidence={},errors=[]
try{
 for(const edition of ['legacy','new']){
  const page=await browser.newPage()
  await page.setViewport({width:quick?832:1088,height:quick?520:680})
  page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
  page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text().slice(0,1500))}})
  await page.goto(pathToFileURL(join(dir,'studio.html')).href+'?art='+edition,{timeout:90000})
  const topology=await page.evaluate(()=>globalThis.topology)
  assert.ok(topology,'scene did not load')
  const result=evidence[edition]={topology}
  console.log(edition,topology)
  for(const label of quick?['ink','six-low','street']:['ink','profile','back','six','six-low','street','shop','town','street-night','home','bamboo','star','port']){
   await page.evaluate(label=>shoot(label),label)
   result[label]=await page.evaluate(label=>shoot(label),label)
   await page.screenshot({path:join(dir,edition+'-'+label+'.png')})
   console.log(edition,label,result[label])
  }
  if(video&&edition==='new')for(const label of ['ink','profile','six']){
   const bytes=encode(await page.evaluate(label=>record(label,24),label))
   const filename=label+'.webm'
   writeFileSync(join(dir,filename),bytes)
   const duration=await page.evaluate(async filename=>{
    const v=document.createElement('video')
    return new Promise((resolve,reject)=>{
     v.onerror=()=>reject(new Error(v.error.message))
     v.onloadedmetadata=()=>{v.currentTime=1.8}
     v.onseeked=()=>resolve(v.duration)
     v.src=filename
    })
   },filename)
   assert.equal(duration,2.5)
   console.log(filename,duration,'s',bytes.length,'bytes')
  }
  if(game){
   await page.setRequestInterception(true)
   page.on('request',r=>/^https?:/.test(r.url())?r.respond({status:200,contentType:'text/css',body:''}):r.continue())
   await page.goto(pathToFileURL(join(dir,'preview.html')).href+'?art='+edition,{timeout:90000})
   const play='[data-do="tutorial"]'
   await page.waitForSelector(play,{visible:true,timeout:60000})
   await page.$eval(play,b=>b.click())
   await page.waitForSelector('#lessonHUD',{visible:true,timeout:60000})
   await page.evaluate(async()=>{for(let i=0;i<6;i++)await new Promise(requestAnimationFrame)})
   await page.screenshot({path:join(dir,edition+'-tutorial.png')})
   console.log('tutorial',edition)
  }
  await page.close()
 }
 for(const key of ['hash','sections','obstacles'])assert.equal(evidence.new.topology[key],evidence.legacy.topology[key])
 assert.ok(evidence.new.topology.details>0)
 assert.deepEqual(errors,[])
}finally{
 writeFileSync(join(dir,'art.json'),JSON.stringify({evidence,keyframes,errors},null,2))
 await browser.close()
}
