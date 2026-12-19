// One mono mix for a single browser tab. No listener coordinates or remote actors.
const pentatonic=[261.63,293.66,329.63,392,440,523.25,587.33,659.25]
const notes=[0,2,3,1,0,4,3,2,1,3,5,4]
const busKeys=['music','ambience','effects','ui','alert']
const limits={music:.20,ambience:.15,effects:.28,ui:.22,alert:.40}
const volume=(x,fallback=1)=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):fallback
// Centre of the air band, low resonant pitch, sparse detail and musical offset.
const beds={
  court:[640,130.81,'bell',0],bamboo:[1670,196,'leaf',1],stone:[485,110,'wood',2],
  frost:[2240,164.81,'ice',4],sky:[850,196,'bell',3],mirror:[390,146.83,'echo',1],
  water:[1170,130.81,'droplet',2],deep:[230,98,'echo',0]
}

export function createMixer(ctx){
  const master=ctx.createGain(),duck=ctx.createGain(),bus={},live=new Set(),last=new Map()
  const limiter=ctx.createDynamicsCompressor?.()
  if(limiter){
    limiter.threshold.value=-8;limiter.knee.value=4;limiter.ratio.value=10
    limiter.attack.value=.004;limiter.release.value=.25
    master.connect(limiter);limiter.connect(ctx.destination)
  }else master.connect(ctx.destination)
  duck.connect(master)
  for(const key of busKeys){
    bus[key]=ctx.createGain()
    bus[key].connect(key==='music'?duck:master)
  }
  const levels={}
  master.gain.value=.75
  for(const key of busKeys)bus[key].gain.value=limits[key]
  let peak=0,dropped=0,started=0,replaced=0,limit=28,muted=false,paused=false,disposed=false
  let noise=null,zone='',bed=null,nextBeat=0,nextNote=0,nextDetail=0,beat=0,detail=0
  const time=()=>ctx.currentTime
  const ready=()=>!disposed&&!paused&&!muted&&ctx.state==='running'
  function glide(param,value,seconds=.024){
    const t=time()
    param.cancelScheduledValues(t)
    param.setTargetAtTime(value,t,seconds)
  }
  function configure(o={}){
    const nextLimit=o.q==='low'?18:28
    if(nextLimit<limit&&live.size>nextLimit)reset()
    limit=nextLimit
    const amount=typeof o.volume==='boolean'?Number(o.volume):volume(o.volume)
    muted=amount===0
    const gain=amount*.75
    if(levels.master!==gain){levels.master=gain;glide(master.gain,gain)}
    for(const name of busKeys){
      const value=volume(o[name+'Volume'],name==='ui'?volume(o.effectsVolume):1)*limits[name]
      if(value!==levels[name]){levels[name]=value;glide(bus[name].gain,value)}
    }
    if(muted||!levels.ambience)stopBed()
    if(muted)for(const entry of [...live])release(entry,true)
  }

  // Dedicated reproducible noise buffer. Audio must never advance the match RNG.
  function noiseBuffer(){
    if(noise)return noise
    noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*2.5),ctx.sampleRate)
    const data=noise.getChannelData(0)
    let x=23421
    for(let i=0;i<data.length;i++){
      x=(Math.imul(x,1664525)+1013904223)>>>0
      data[i]=x/2147483648-1
    }
    return noise
  }
  function release(entry,stop=false){
    if(!live.delete(entry))return
    const {src,filter,gain}=entry
    src.onended=null
    if(stop)try{src.stop()}catch{}
    src.disconnect();filter?.disconnect();gain.disconnect()
  }
  function voice(key,kind,hz,level,delay=0,duration=.2,end=0,attack=.008,loop=false){
    if(!ready()||!levels[key])return null
    const cap=key==='alert'?limit:limit-6
    if(live.size>=cap){
      // A crowded frame can replace an unplayed decorative layer. Never
      // shorten a tone already sounding or sacrifice a confirmed outcome.
      const spare=key==='alert'&&[...live].find(v=>v.key!=='alert'&&!v.loop&&v.start>=time())
      if(!spare){dropped++;return null}
      release(spare,true);replaced++
    }
    const t=time()+delay,gain=ctx.createGain()
    let src,filter
    if(kind==='air'||kind==='paper'){
      src=ctx.createBufferSource();src.buffer=noiseBuffer();src.loop=loop
      filter=ctx.createBiquadFilter()
      filter.type=kind==='air'?'bandpass':'highpass'
      filter.Q.value=.72
      src.connect(filter);filter.connect(gain)
    }else{
      src=ctx.createOscillator();src.type=kind;src.connect(gain)
    }
    const pitch=(filter||src).frequency
    pitch.setValueAtTime(hz,t)
    if(end>0)pitch.exponentialRampToValueAtTime(end,t+duration*.8)
    gain.gain.setValueAtTime(.00001,t)
    if(loop)gain.gain.setTargetAtTime(level,t,.52)
    else {
      gain.gain.linearRampToValueAtTime(level,t+attack)
      gain.gain.exponentialRampToValueAtTime(.00001,t+attack+duration)
    }
    gain.connect(bus[key])
    const entry={src,gain,filter,pitch,key,loop,start:t}
    live.add(entry);peak=Math.max(peak,live.size);started++
    src.onended=()=>release(entry)
    src.start(t)
    if(!loop)src.stop(t+attack+duration+.016)
    return entry
  }
  function stopBed(){
    if(bed)for(const layer of bed)if(layer)release(layer,true)
    bed=null;zone=''
  }
  function reset(){
    stopBed()
    for(const entry of [...live])release(entry,true)
    last.clear()
    nextBeat=nextNote=nextDetail=beat=detail=0
    glide(duck.gain,1)
  }
  function pause(value){
    if(paused===value)return
    paused=value
    if(paused)reset()
  }
  function lowerMusic(){
    const t=time()
    glide(duck.gain,.56,.025)
    duck.gain.setTargetAtTime(1,t+.12,.16)
  }
  function play(kind,n=0){
    if(!ready())return false
    const t=time(),threshold=kind==='water'?.17:kind==='step'?.19:kind==='beat'?.5:.065
    if(t-(last.get(kind)??-Infinity)<threshold)return false
    const key=['catch','seal','free','rescue','task','exit','out','beat','guide'].includes(kind)?'alert':
      ['paper','squeak','chime','bell','plink','cancel','meow'].includes(kind)?'ui':'effects'
    if(!levels[key])return false
    if(last.size>=48)last.delete(last.keys().next().value)
    last.set(kind,t)
    if(key==='alert'&&kind!=='beat')lowerMusic()
    const tone=(f,level,d,delay=0,end=0,type='sine',attack=.007)=>voice(key,type,f,level,delay,d,end,attack)
    const air=(f,level,d,delay=0,end=0)=>tone(f,level,d,delay,end,'air')
    const f=2*pentatonic[Math.abs(Math.floor(n))%pentatonic.length]
    switch(kind){
      case 'metal':tone(205,.37,.13,0,84,'triangle');tone(880,.22,.18);tone(1318.5,.09,.14,.016);break
      case 'wind':air(510,.3,.33,0,2600);air(1780,.13,.2,.065,600);tone(392,.07,.27,.03,587);break
      case 'water':tone(476+38*(n%3),.27,.14,0,958);tone(787,.13,.16,.036,1190);air(1680,.08,.12);break
      case 'shade':air(1140,.19,.21,0,230);tone(220,.2,.21,.006,98,'sine',.046);break
      case 'space':tone(420,.14,.092,0,225);air(2860,.21,.076);tone(784,.2,.15,.071);break
      case 'gate':tone(330,.15,.26,0,660);tone(988,.13,.37,.09);break
      case 'catch':tone(172,.33,.17,0,74);tone(346,.12,.1,0,147,'triangle');air(1510,.2,.086);break
      case 'seal':tone(391,.19,.23,0,196);tone(147,.24,.4,.065,110);break
      case 'out':tone(294,.22,.29,0,196);tone(130,.19,.31,.11);break
      case 'guide':tone(392,.16,.35);tone(523,.13,.2,.065);break
      case 'free':tone(392,.17,.32);tone(659,.14,.44,.083);break
      case 'rescue':tone(523,.17,.28);tone(784,.15,.38,.07);tone(1046,.08,.24,.14);break
      case 'task':tone(659,.18,.28);tone(880,.14,.31,.062);tone(1319,.055,.19,.08);break
      case 'exit':tone(392,.19,.4);tone(659,.16,.46,.1);tone(880,.15,.45,.18);break
      case 'beat':tone(100,.14,.12,0,74);tone(121,.072,.09,.135,78);break
      case 'cancel':tone(380,.075,.08,0,235);break
      case 'step':tone(159,.12,.086,0,81);air(1030,.062,.065);break
      case 'paper':tone(2250,.115,.087,0,0,'paper');break
      case 'plink':tone(f,.24,.61);tone(f*2.01,.078,.32);break
      case 'chime':for(let i=0;i<4;i++)tone([523,659,880,1046][i],.16,.48,.145*i);break
      case 'bell':tone(660,.2,1.04);tone(932,.087,.8);tone(1318,.055,.61);break
      case 'squeak':tone(610+Math.min(6,n)*74,.19,.14,0,1260);break
      case 'pop':tone(300,.26,.12,0,90);air(900,.1,.07);break
      case 'thud':tone(180,.22,.09,0,70);air(500,.08,.04);break
      case 'splash':air(1400,.22,.35,0,540);tone(500,.1,.25,0,120);break
      case 'whoosh':air(700,.15,.4,0,290);break
      case 'meow':tone(440,.18,.22,0,700,'triangle');tone(880,.07,.15,.05,1200);break
      default:return false
    }
    return true
  }

  // The two continuous layers morph in place at boundaries. Attack/release and
  // pitch smoothing avoid overlapping loops when a player crosses back quickly.
  function scene({region='court',near=false,phase,left,fly=false}){
    if(!ready())return
    const t=time(),[band,root,effect,offset]=beds[region]||beds.court
    if(levels.ambience&&!bed){
      const air=voice('ambience','air',band,.064,0,0,0,0,true)
      const pad=voice('ambience','sine',root,.036,0,0,0,0,true)
      if(air&&pad){bed=[air,pad];nextDetail=t+3}
      else {if(air)release(air,true);if(pad)release(pad,true)}
    }
    const id=region+(fly?'*':'')
    if(bed&&id!==zone){
      zone=id
      glide(bed[0].pitch,fly?1250:band,.6)
      glide(bed[1].pitch,root,.6)
      glide(bed[0].gain.gain,fly?.125:.064,.48)
    }
    if(bed&&t>=nextDetail){
      const high=limit>18
      if(effect==='droplet')voice('ambience','sine',510,.10,0,.24,1046)
      if(effect==='ice')voice('ambience','sine',1568,.065,0,.78)
      if(effect==='wood')voice('ambience','triangle',196,.12,0,.25,147)
      if(effect==='leaf')voice('ambience','air',2890,.13,0,.52,1620,.096)
      if(effect==='echo')voice('ambience','sine',392,.082,0,.25,0,.44)
      if(effect==='bell')voice('ambience','sine',784,.09,0,1.15)
      if(high&&detail%3===0)voice('ambience','sine',root*4,.059,.22,.86)
      nextDetail=t+[9,14,11,17][detail++%4]
    }
    if(near&&t>=nextBeat){play('beat');nextBeat=t+.58}
    if(levels.music&&t>=nextNote){
      const ending=phase==='撤离'
      const note=notes[(beat+offset)%notes.length]
      const f=pentatonic[note]
      voice('music','sine',f,.18,0,1.15,0,.022)
      if(limit>18)voice('music','triangle',f*2.003,.047,.012,.48)
      const rest=++beat%4===0?1.7:1
      nextNote=t+rest*(ending?(left<30?.48:.72):near?.93:1.98)
    }
  }
  function dispose(){
    if(disposed)return
    reset();disposed=true
    for(const node of [master,duck,limiter,...Object.values(bus)])node?.disconnect()
    noise=null
  }
  configure({})
  return {configure,scene,pause,play,reset,stopBed,dispose,stats:()=>({live:live.size,peak,dropped,started,replaced,
    limit,loops:bed?.length??0,levels:{...levels},state:ctx.state,paused})}
}
