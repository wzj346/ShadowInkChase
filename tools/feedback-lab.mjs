// Browser lab for isolated Web Audio and WebGL checks. Every page request is
// fulfilled from the project or denied. No game build or live rooms needed.
import puppeteer from 'puppeteer'
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {resolve,join} from 'node:path'
import assert from 'node:assert/strict'
const out=resolve(process.argv[2]||'build/feedback-lab')
mkdirSync(out,{recursive:true})
const browser=await puppeteer.launch({headless:true,executablePath:process.env.PUPPETEER_EXECUTABLE_PATH||
  ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync),
  args:['--disable-background-networking','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.setRequestInterception(true)
  page.on('request',request=>{
    const {origin,pathname}=new URL(request.url())
    if(origin!=='https://ink.test')return request.abort()
    if(pathname==='/')return request.respond({contentType:'text/html',body:
      '<meta charset="utf-8"><link rel="icon" href="data:,"><script type="importmap">{"imports":{"three":"/three.js"}}</script>'})
    const file=pathname==='/three.js'?'node_modules/three/build/three.module.js':
      /^\/js\/[a-z0-9-]+\.js$/.test(pathname)?pathname.slice(1):null
    if(!file||!existsSync(file))return request.abort()
    return request.respond({contentType:'text/javascript',body:readFileSync(file)})
  })
  await page.goto('https://ink.test/')
  const sound=await page.evaluate(async()=>{
    const {createMixer}=await import('./js/audio-engine.js')
    const render=async stress=>{
      const rate=44100,ctx=new OfflineAudioContext(1,rate*(stress?2:12),rate)
      // OfflineAudioContext is suspended while scheduling. Adapt only the
      // playback gate; all signal nodes and automation use the real context.
      const io=new Proxy(ctx,{get(target,key){
        if(key==='state')return 'running'
        const value=target[key]
        return typeof value==='function'?value.bind(target):value
      }})
      const mix=createMixer(io)
      const list=['metal','wind','water','shade','space','catch','seal','free','rescue','task','guide','exit']
      if(stress){
        mix.scene({region:'water',near:true,phase:'撤离',left:18,fly:true})
        for(const kind of ['metal','wind','water','shade','space','gate','task','catch','seal','exit'])mix.play(kind)
      }else {
        mix.play(list[0])
        for(let i=1;i<list.length;i++)ctx.suspend(i).then(()=>{mix.play(list[i]);return ctx.resume()})
      }
      const result=await ctx.startRendering()
      const data=result.getChannelData(0)
      let peak=0,energy=0
      const bytes=new Uint8Array(data.length*2)
      const view=new DataView(bytes.buffer)
      const levels=Array.from({length:data.length/rate},()=>0)
      for(let i=0;i<data.length;i++){
        const a=Math.abs(data[i])
        levels[Math.floor(i/rate)]=Math.max(levels[Math.floor(i/rate)],a)
        peak=Math.max(peak,a);energy+=a*a
        view.setInt16(2*i,Math.round(Math.max(-1,Math.min(1,data[i]))*32767),true)
      }
      let raw=''
      for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192))
      const stats=mix.stats()
      mix.dispose()
      return {raw:btoa(raw),rate,peak,dBFS:20*Math.log10(peak),rms:Math.sqrt(energy/data.length),levels,stats}
    }
    return [await render(false),await render(true)]
  })
  for(const [i,r] of sound.entries()){
    assert.ok(r.peak>0&&r.peak<=.5&&r.levels.slice(0,i?1:12).every(v=>v>0))
    const data=Buffer.from(r.raw,'base64'),header=Buffer.alloc(44)
    header.write('RIFF');header.writeUInt32LE(data.length+36,4);header.write('WAVEfmt ',8)
    header.writeUInt32LE(16,16);header.writeUInt16LE(1,20);header.writeUInt16LE(1,22)
    header.writeUInt32LE(r.rate,24);header.writeUInt32LE(r.rate*2,28)
    header.writeUInt16LE(2,32);header.writeUInt16LE(16,34)
    header.write('data',36);header.writeUInt32LE(data.length,40)
    writeFileSync(join(out,i?'并发.wav':'试听.wav'),Buffer.concat([header,data]))
    delete r.raw
  }
  const visual=await page.evaluate(async()=>{
    const [T,{inkMaterial,createBrush},{buildGarden},{model},{nodes},{season}]=await Promise.all([
      import('three'),import('./js/feedback-brush.js'),import('./js/garden.js'),
      import('./js/flock.js'),import('./js/terrain.js'),import('./js/season.js')])
    const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
    renderer.setSize(640,280)
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,640/280,.04,520)
    const garden=buildGarden(scene),brush=createBrush(scene)
    const actors=['御金','御风','御水','遁影','空间'].map((gift,i)=>{
      const b=model(scene,new T.MeshBasicMaterial(),{gift,id:'test'+i},i)
      b.shadow.visible=false
      return b.root
    })
    const colors=[0xe6ad42,0x5eb596,0x508fd6,0x8a6fac,0xc57949]
    const prior=new T.MeshBasicMaterial({transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide})
    const ink=inkMaterial(),dots=new T.InstancedMesh(new T.SphereGeometry(1,6,4),ink,5)
    dots.frustumCulled=false;scene.add(dots)
    const kinds=['metal','wind','water','shade','space']
    const screens=[],rows=['snow','bamboo','town','lotusLake']
    const board=document.createElement('canvas')
    board.width=1300;board.height=1260
    const ctx=board.getContext('2d')
    const cameraModes=['第三人称','俯视','第一人称']
    for(const [angle,title] of cameraModes.entries()){
      ctx.fillStyle='#f3efe3';ctx.fillRect(0,0,1300,1260)
      ctx.fillStyle='#27483f';ctx.font='bold 21px sans-serif'
      ctx.fillText(title+'   ·   原墨点',8,28)
      ctx.fillText('墨核与笔触   ·   御金   御风   御水   遁影   空间',656,28)
      for(const [i,id] of rows.entries()){
        const c=nodes[id].p.clone().add(new T.Vector3(3,0,3))
        garden.palette(i===2?'night':'mist',.5)
        camera.position.copy(c).add(new T.Vector3(0,[2.3,6,1.1][angle],[5.3,.25,5][angle]))
        camera.lookAt(c.clone().add(new T.Vector3(0,.85,0)))
        camera.updateMatrixWorld()
        garden.update(1,camera,0,false,c,6)
        brush.clear()
        actors.forEach((a,j)=>{
          a.position.copy(c);a.position.x+=(j-2)*1.48
          const m=new T.Matrix4().makeScale(.45,.25,.45)
          m.setPosition(a.position.x,a.position.y+.15,a.position.z+.5)
          dots.setMatrixAt(j,m);dots.setColorAt(j,new T.Color(colors[j]))
          brush.stamp(kinds[j],a.position)
        })
        dots.instanceMatrix.needsUpdate=dots.instanceColor.needsUpdate=true
        const y=58+i*302
        ctx.font='16px sans-serif';ctx.fillText(id,8,y-6)
        dots.material=prior;renderer.render(scene,camera)
        ctx.drawImage(renderer.domElement,8,y)
        dots.material=ink
        brush.draw(.07,{camera,eye:angle===2})
        brush.draw(.015,{camera,eye:angle===2})
        renderer.render(scene,camera);ctx.drawImage(renderer.domElement,656,y)
      }
      screens.push({title,data:board.toDataURL('image/png').split(',')[1]})
    }
    const measurements=[]
    const fxScene=new T.Scene(),effects=createBrush(fxScene)
    for(const low of [false,true]){
      const sky=season({scene:fxScene,camera,night(){}},()=>{},()=>({q:low?'low':'high'}))
      // This test uses fixed celestial weather and six simultaneous glyphs.
      const s={clock:725,seed:2,ps:[]}
      const start=performance.now()
      for(let i=0;i<120;i++){
        sky(s,{})
        for(let j=0;j<6;j++)effects.stamp(kinds[j%5],actors[j%5].position)
        effects.draw(.016,{camera,low})
      }
      const cpuMs=(performance.now()-start)/120
      renderer.render(fxScene,camera)
      measurements.push({low,cpuMs,drawCalls:renderer.info.render.calls,
        triangles:renderer.info.render.triangles,strokes:effects.stats().strokes})
      sky(null)
    }
    brush.dispose();effects.dispose();renderer.dispose()
    return {screens,measurements}
  })
  assert.deepEqual(errors,[])
  for(const {title,data} of visual.screens)writeFileSync(join(out,title+'.png'),Buffer.from(data,'base64'))
  const summary={sound,visual:visual.measurements,browser:await browser.version()}
  writeFileSync(join(out,'报告.json'),JSON.stringify(summary,null,2))
  console.log(summary)
}finally{await browser.close()}
