import {PROTOCOL,mismatch} from './room.js'
import {transport,windowStats} from './network.js'

// Only the LAN room service supports this channel. All logical channels share
// one socket's backpressure, but closing a peer must never close the socket.
function lanChannel(ws,send){
 let open=true,drain
 // WebSocket has no bufferedamountlow event. Wake queued peers between
 // broadcasts so the first seats cannot use up every frame's send budget.
 function checkBuffer(){
  if(!open||ws.readyState!==1)return
  if(ws.bufferedAmount>ch.bufferedAmountLowThreshold){drain=setTimeout(checkBuffer,16);return}
  drain=undefined
  ch.onbufferedamountlow?.()
 }
 const ch={
  get readyState(){return open&&ws.readyState===1?'open':'closed'},
  get bufferedAmount(){
   if(open&&!drain&&ws.bufferedAmount>this.bufferedAmountLowThreshold)drain=setTimeout(checkBuffer,16)
   return ws.bufferedAmount
  },
  send,
  close(){if(open){open=false;clearTimeout(drain);this.onclose?.()}}
 }
 return ch
}

const maxRetries=2
export function connect(id,code,create,update,receive,error,explore=false,notice=error){
 const address=location.origin.replace(/^http/,'ws')+'/room/'+code
 const peers=new Map(),start=performance.now()
 const elapsed=()=>Math.round(performance.now()-start)
 let pending,handshake=0,requestTimer,lastKeepalive=0,closeCode
 let room,ws,closed=false,attempt=0,retry,deadline,joined,opened,fault=''
 const status=()=>({protocol:PROTOCOL,lan:room?.lan===true,openedMs:opened,joinedMs:joined,attempt,fault,closeCode,
  epoch:room?.epoch,round:room?.round,host:room?.host===id,links:[...peers.values()].map(p=>({
   phase:p.phase,ice:p.ice,retries:p.retries,queueFailed:!!p.queueFailed,createdMs:p.created,iceMs:p.connected,channelMs:p.open,
   firstSnapshotMs:p.first,ackMs:p.ack,candidate:p.candidate,rttMs:p.rtt.report(),jitterMs:p.jitter.report(),...p.wire?.stats()}))})
 function dispose(p){
  clearTimeout(p.restart)
  p.stopped=true
  p.pc?.close()
  if(p.lan)p.ch?.close()
 }
 function close(){
  if(closed)return
  closed=true;clearTimeout(requestTimer);clearTimeout(deadline);clearTimeout(retry);clearInterval(timer)
  window.removeEventListener('pagehide',close)
  ws?.close()
  for(const p of peers.values())dispose(p)
 }
 function fail(message,stage='channel'){
  if(closed)return
  fault=stage;close();error(message)
 }
 function signal(data){
  if(closed||ws?.readyState!==1)return false
  try{ws.send(JSON.stringify(data));return true}catch{return false}
 }
 function notify(){if(room&&!closed)update(room.ids,room.explore,room)}
 const silent=x=>id===x||peers.get(x)?.last==null?0:Math.max(0,elapsed()-peers.get(x).last)
 const ready=x=>x===id||!peers.get(x)?.stopped&&peers.get(x)?.ch?.readyState==='open'&&silent(x)<5000
 function requestStart(spec){
  if(!signal({start:spec,epoch:room.epoch}))return notice('房间连接已中断，请重新进入')
  requestTimer=setTimeout(()=>notice('未收到开局确认，请检查房间连接后重试'),6000)
 }
 function startRoom(spec){
  if(!room||room.live||room.ids[0]!==id)return
  clearTimeout(requestTimer);pending=null
  spec={...spec,members:[...room.ids]}
  if(spec.host===id){
   if(room.ids.every(ready))requestStart(spec)
   else notice('主机连接尚未就绪，请稍后再试')
   return
  }
  pending={spec,request:++handshake,peers:room.ids.join('/')}
  requestTimer=setTimeout(()=>{pending=null;notice('未收到指定主机确认，请检查连接或换主机')},6000)
  peers.get(spec.host)?.wire?.send({verify:handshake})
 }
 // Either end may ask for a fresh connection. The room's member order still
 // picks the offerer. Generations collapse concurrent retries and reject old ICE.
 function restart(x,p,remote=false){
  if(closed||peers.get(x)!==p||p.lan||p.retries>=maxRetries)return
  if(!remote)signal({to:x,signal:{retry:true,generation:p.retries+1}})
  peer(x,p)
  notify()
 }
 function peer(x,previous){
  if(previous)dispose(previous)
  const now=elapsed()
  const p={lan:room.lan===true,until:previous?.until??now+25000,queue:[],phase:'连接中 · 协商直连',
   created:previous?.created??now,retries:previous?previous.retries+1:0,attemptAt:now,
   lost:previous?.lost??(previous?.open!=null?now:undefined),last:previous?.last,rtt:windowStats(),jitter:windowStats()}
  peers.set(x,p)
  const current=()=>!closed&&!p.stopped&&peers.get(x)===p
  p.interrupt=()=>{
   if(!current())return
   dispose(p)
   if(p.open!=null)p.lost=elapsed()
   if(!p.lan&&p.retries<maxRetries){
    p.phase='连接中 · 正在重试直连'
    p.restart=setTimeout(()=>restart(x,p),350*(1+p.retries))
   }else p.phase=p.lan?'局域网连接中断，请重新进入':'直连失败，请换网络后重进'
   notify()
  }
  const bind=ch=>{
   if(p.ch||!current()){ch.close();return}
   p.ch=ch
   p.wire=transport(ch,()=>{
    if(!current())return
    p.queueFailed=true
    p.interrupt()
   })
   p.wire.change(room)
   ch.onopen=()=>{
    if(!current())return
    p.phase='已连接';p.open=p.last=elapsed();p.lost=undefined
    if(p.lan)return // The complete roster is published once below.
    p.pc.getStats().then(report=>{
     for(const pair of report.values())if(pair.type==='candidate-pair'&&pair.nominated&&pair.state==='succeeded'){
      const kind=report.get(pair.localCandidateId)?.candidateType
      if(['host','srflx','prflx','relay'].includes(kind))p.candidate=kind
     }
    }).catch(()=>{})
    notify()
   }
   ch.onmessage=e=>{
    if(!current())return
    const now=elapsed()
    if(now-(p.since??-Infinity)>=1000){p.since=now;p.rate=0}
    if(++p.rate>160)return
    const msg=p.wire.read(e.data)
    if(!msg)return
    p.last=now
    const {m,seq}=msg
    if(Number.isFinite(m.ping))return void p.wire.send({pong:m.ping})
    if(Number.isFinite(m.pong)){
     if(p.ping!==m.pong)return
     const ms=now-m.pong
     if(p.prev!=null)p.jitter.add(Math.abs(ms-p.prev))
     p.rtt.add(ms);p.prev=ms;p.ping=null;return
    }
    if(!room.live&&x===room.ids[0]&&Number.isSafeInteger(m.verify)){
     p.wire.send({verified:m.verify,all:room.ids.every(ready),peers:room.ids.join('/')});return
    }
    if(!room.live&&pending&&x===pending.spec.host&&m.verified===pending.request){
     const check=pending;pending=null;clearTimeout(requestTimer)
     if(m.all&&check.peers===m.peers&&m.peers===room.ids.join('/'))requestStart(check.spec)
     else notice('指定主机仍有成员未连通，请稍后再试或换主机')
     return
    }
    receive(x,m,seq)
   }
   ch.onclose=p.interrupt
  }
  if(p.lan){
   bind(lanChannel(ws,frame=>{
    if(current()&&!signal({to:x,frame,epoch:room.epoch}))p.interrupt()
   }))
   p.ch.onopen()
   return
  }
  const send=payload=>{if(current())signal({to:x,signal:{...payload,generation:p.retries}})}
  p.send=send
  try{
   const pc=p.pc=new RTCPeerConnection({iceServers:['127.0.0.1','localhost','[::1]'].includes(location.hostname)?[]:[{urls:'stun:stun.cloudflare.com:3478'}]})
   pc.onicecandidate=e=>{if(e.candidate)send({ice:e.candidate})}
   pc.oniceconnectionstatechange=()=>{
    if(!current())return
    p.ice=pc.iceConnectionState
    if(['connected','completed'].includes(p.ice))p.connected??=elapsed()
    if(p.ice==='failed')p.interrupt()
   }
   pc.ondatachannel=e=>bind(e.channel)
   if(room.ids.indexOf(id)<room.ids.indexOf(x)){
    bind(pc.createDataChannel('ink'))
    pc.createOffer().then(d=>pc.setLocalDescription(d)).then(()=>send({desc:pc.localDescription})).catch(p.interrupt)
   }
  }catch{queueMicrotask(p.interrupt)}
 }
 function dial(){
  let active
  try{active=ws=new WebSocket(address)}
  catch{return queueMicrotask(()=>fail('浏览器无法连接房间服务，请检查游戏网址和网络权限','signalling'))}
  deadline=setTimeout(()=>{if(!room)active.close()},8500)
  active.onopen=()=>{if(!closed&&ws===active){opened=elapsed();signal({v:PROTOCOL,id,create,explore})}}
  active.onclose=e=>{
   if(closed||ws!==active)return
   closeCode=e.code
   clearTimeout(deadline)
   // Rejoining an active game must go through the room's seat/epoch check.
   if(!room&&attempt<3){retry=setTimeout(dial,500*2**(attempt++)+Math.random()*180);return}
   fail(room?'房间连接中断，请用原昵称重新进入':'房间服务暂未连接，请稍后再试','signalling')
  }
  active.onmessage=async e=>{
   if(closed||active!==ws)return
   let m
   try{m=JSON.parse(e.data)}catch{return}
   if(!m||m.heartbeat===true)return
   if(m.error)return fail(m.error,'room')
   if(typeof m.notice==='string'){
    clearTimeout(requestTimer);pending=null
    return notice(m.notice)
   }
   if(Array.isArray(m.ids)){
    if(m.v!==PROTOCOL||room&&(m.lan===true)!==(room.lan===true))return fail(mismatch,'version')
    if(!m.ids.includes(id)||!m.ids.includes(m.host)||!Number.isSafeInteger(m.epoch)||m.epoch<room?.epoch)return
    clearTimeout(deadline);joined??=elapsed();closeCode=undefined
    if(m.epoch!==room?.epoch){
     clearTimeout(requestTimer);pending=null
     for(const q of peers.values()){q.ack=undefined;q.first=undefined;q.until=elapsed()+(m.takeover?25000:20000)}
    }
    room=m
    for(const [x,q] of peers)if(!m.ids.includes(x)){peers.delete(x);dispose(q)}
    for(const x of m.ids)if(x!==id&&!peers.has(x))peer(x)
    for(const q of peers.values())q.wire?.change(m)
    notify()
    // These transitions are edge triggered, not replayed on channel open.
    delete m.start;delete m.takeover;delete m.reason
    return
   }
   const p=peers.get(m.from)
   if(!p)return
   if(p.lan){
    if(typeof m.frame==='string')p.ch.onmessage({data:m.frame})
    return
   }
   if(!m.signal)return
   const {pc}=p,{ice,desc,generation=0}=m.signal
   if(m.signal.retry===true&&generation===p.retries+1)return restart(m.from,p,true)
   if(p.stopped||generation!==p.retries)return
   try{
    if(ice){if(pc.remoteDescription)await pc.addIceCandidate(ice);else if(p.queue.length<128)p.queue.push(ice)}
    if(desc){
     await pc.setRemoteDescription(desc)
     for(const c of p.queue.splice(0))await pc.addIceCandidate(c)
     if(desc.type==='offer'){await pc.setLocalDescription(await pc.createAnswer());p.send({desc:pc.localDescription})}
    }
   }catch{p.interrupt()}
  }
 }
 const timer=setInterval(()=>{
  const now=elapsed()
  // Gameplay packets travel over WebRTC, so the room socket can otherwise
  // sit idle for the entire match even when both players are moving.
  if(room&&now-lastKeepalive>=20000&&ws.readyState===1&&!ws.bufferedAmount){
   signal({heartbeat:true});lastKeepalive=now
  }
  for(const [x,p] of peers){
   const required=room.live?room.host===x:room.ids[0]===x
   if(!p.stopped&&p.ch?.readyState==='open'){
    p.wire.flush()
    if(room.live&&required&&now>p.until)return fail('未收到有效主机快照，请重新进入','snapshot')
    if(room.live&&required&&now-p.last>12000)return fail('主机链路超时，请用原昵称重进','timeout')
    if((!p.ping||now-p.ping>3000)&&p.wire.send({ping:now}))p.ping=now
   }else if(now-(p.lost??p.created)>(p.lost!=null?3500:18000)){
    if(required)return p.lan?fail('局域网连接中断，请用原昵称重进','lan'):fail('直连重试失败，请尝试更换网络后重进','ice')
    if(!p.stopped){dispose(p);p.phase='连接失败，请重新进入';notify()}
   }else if(!p.lan&&!p.stopped&&p.retries<maxRetries&&now-p.attemptAt>=(p.lost!=null?1000:6000))p.interrupt()
  }
 },1000)
 window.addEventListener('pagehide',close)
 dial()
 return {send(m,to){for(const [x,p] of peers)if(!p.stopped&&(!to||x===to))p.wire?.send(m)},
  start:startRoom,silent,finish(){if(!signal({finish:true,epoch:room.epoch}))notice('房间连接已中断，请重新进入')},
  snapshot(x){const p=peers.get(x);if(p){p.first??=elapsed();p.until=elapsed()+12000}},
  ack(x){const p=peers.get(x);if(p)p.ack??=elapsed()},
  status,stage:x=>peers.get(x)?.phase||'连接中',ready,close}
}
