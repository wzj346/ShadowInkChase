import {PROTOCOL,mismatch} from './room.js'
import {transport,windowStats} from './network.js'

export function connect(id,code,create,update,receive,error,explore=false,notice=error){
 const address=location.origin.replace(/^http/,'ws')+'/room/'+code
 const peers=new Map(),start=performance.now()
 const elapsed=()=>Math.round(performance.now()-start)
 let pending,handshake=0,requestTimer,lastKeepalive=0,closeCode
 let room,ws,closed=false,attempt=0,retry,deadline,joined,opened,fault=''
 const status=()=>({protocol:PROTOCOL,openedMs:opened,joinedMs:joined,attempt,fault,closeCode,
  epoch:room?.epoch,round:room?.round,host:room?.host===id,links:[...peers.values()].map(p=>({
   phase:p.phase,ice:p.ice,queueFailed:!!p.queueFailed,createdMs:p.created,iceMs:p.connected,channelMs:p.open,
   firstSnapshotMs:p.first,ackMs:p.ack,candidate:p.candidate,rttMs:p.rtt.report(),jitterMs:p.jitter.report(),...p.wire?.stats()}))})
 function close(){
  if(closed)return
  closed=true;clearTimeout(requestTimer);clearTimeout(deadline);clearTimeout(retry);clearInterval(timer)
  window.removeEventListener('pagehide',close)
  ws?.close()
  for(const p of peers.values())p.pc.close()
 }
 function fail(message,stage='channel'){
  if(closed)return
  fault=stage;close();error(message)
 }
 function signal(data){
  if(!closed&&ws.readyState===1)ws.send(JSON.stringify(data))
 }
 function notify(){if(room&&!closed)update(room.ids,room.explore,room)}
 const silent=x=>id===x||!peers.get(x)?.last?0:Math.max(0,elapsed()-peers.get(x).last)
 const ready=x=>x===id||peers.get(x)?.ch?.readyState==='open'&&silent(x)<5000
 function startRoom(spec){
  if(!room||room.live||room.ids[0]!==id)return
  if(spec.host===id){
   if(room.ids.every(ready))signal({start:spec,epoch:room.epoch})
   else notice('主机直连尚未就绪，请稍后再试')
   return
  }
  pending={spec,request:++handshake,peers:room.ids.join('/')}
  clearTimeout(requestTimer)
  requestTimer=setTimeout(()=>{pending=null;notice('未收到指定主机确认，请检查直连或换主机')},6000)
  peers.get(spec.host)?.wire?.send({verify:handshake})
 }
 function peer(x){
  const pc=new RTCPeerConnection({iceServers:['127.0.0.1','localhost'].includes(location.hostname)?[]:[{urls:'stun:stun.cloudflare.com:3478'}]})
  const p={pc,until:elapsed()+25000,queue:[],phase:'连接中 · 协商直连',created:elapsed(),rtt:windowStats(),jitter:windowStats()}
  peers.set(x,p)
  const current=()=>!closed&&peers.get(x)===p
  const send=payload=>{if(current())signal({to:x,signal:payload})}
  p.send=send
  pc.onicecandidate=e=>{if(e.candidate)send({ice:e.candidate})}
  pc.oniceconnectionstatechange=()=>{
   if(!current())return
   p.ice=pc.iceConnectionState
   if(['connected','completed'].includes(p.ice))p.connected??=elapsed()
   if(p.ice==='failed'){p.phase='直连失败';notify()}
  }
  const bind=ch=>{
   if(p.ch||!current()){ch.close();return}
   p.ch=ch
   p.wire=transport(ch,message=>{
    if(!current())return
    // Only the affected connection should close. Dropping the host's
    // signalling socket here would send everyone back to the lobby.
    if(room.live&&x!==room.host){
     p.queueFailed=true
     ch.close()
     return
    }
    fail(message,'queue')
   })
   p.wire.change(room)
   ch.onopen=()=>{
    if(!current())return
    p.phase='已连接';p.open=p.last=elapsed()
    pc.getStats().then(report=>{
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
     if(m.all&&check.peers===m.peers&&m.peers===room.ids.join('/'))signal({start:check.spec,epoch:room.epoch})
     else notice('指定主机仍有成员未连通，请稍后再试或换主机')
     return
    }
    receive(x,m,seq)
   }
   ch.onclose=()=>{if(current()){p.phase='直连中断';p.lost=elapsed();notify()}}
  }
  pc.ondatachannel=e=>bind(e.channel)
  if(room.ids.indexOf(id)<room.ids.indexOf(x)){
   bind(pc.createDataChannel('ink'))
   pc.createOffer().then(d=>pc.setLocalDescription(d)).then(()=>send({desc:pc.localDescription}))
    .catch(()=>{if(current())fail('无法建立直连，可尝试更换网络后重进','ice')})
  }
 }
 function dial(){
  const active=ws=new WebSocket(address)
  deadline=setTimeout(()=>{if(!room)active.close()},8500)
  active.onopen=()=>{opened=elapsed();signal({v:PROTOCOL,id,create,explore})}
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
   let p
   try{
    const m=JSON.parse(e.data)
    if(m.heartbeat===true)return
    if(m.error)return fail(m.error,'room')
    if(m.ids){
     if(m.v!==PROTOCOL)return fail(mismatch,'version')
     if(!m.ids.includes(id)||!m.ids.includes(m.host)||!Number.isSafeInteger(m.epoch)||m.epoch<room?.epoch)return
     clearTimeout(deadline);joined??=elapsed();closeCode=undefined
     if(m.epoch!==room?.epoch){
      clearTimeout(requestTimer);pending=null
      for(const q of peers.values()){q.ack=undefined;q.first=undefined;q.until=elapsed()+(m.takeover?25000:20000)}
     }
     room=m
     for(const [x,q] of peers)if(!m.ids.includes(x)){peers.delete(x);q.pc.close()}
     for(const x of m.ids)if(x!==id&&!peers.has(x))peer(x)
     for(const q of peers.values())q.wire?.change(m)
     notify()
     // These transitions are edge triggered, not replayed on channel open.
     delete m.start;delete m.takeover;delete m.reason
    }else{
     p=peers.get(m.from)
     if(!p)return
     const {pc}=p,{ice,desc}=m.signal
     if(ice){if(pc.remoteDescription)await pc.addIceCandidate(ice);else if(p.queue.length<128)p.queue.push(ice)}
     if(desc){
      await pc.setRemoteDescription(desc)
      for(const c of p.queue.splice(0))await pc.addIceCandidate(c)
      if(desc.type==='offer'){await pc.setLocalDescription(await pc.createAnswer());p.send({desc:pc.localDescription})}
     }
    }
   }catch{if(!p||p.pc.signalingState!=='closed')fail('玩家间直连失败，可尝试更换网络后重进','ice')}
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
   const required=room.live&&(room.host===id||room.host===x)
   if(p.ch?.readyState==='open'){
    p.wire.flush()
    if(required&&room.host===x&&now>p.until)return fail('未收到有效主机快照，请重新进入','snapshot')
    if(now-p.last>12000&&required&&room.host===x)return fail('主机链路超时，请用原昵称重进','timeout')
    if((!p.ping||now-p.ping>3000)&&p.wire.send({ping:now}))p.ping=now
   }else if(now-(p.lost??p.created)>(p.lost?3500:18000)){
    if((required&&room.host===x)||(!room.live&&room.ids[0]===x))return fail('直连失败，可尝试更换网络后重进','ice')
    if(p.phase!=='直连失败'){p.phase='直连失败';notify()}
   }
  }
 },1000)
 window.addEventListener('pagehide',close)
 dial()
 return {send(m,to){for(const [x,p] of peers)if(!to||x===to)p.wire?.send(m)},
  start:startRoom,silent,finish:()=>signal({finish:true,epoch:room.epoch}),
  snapshot(x){const p=peers.get(x);if(p){p.first??=elapsed();p.until=elapsed()+12000}},
  ack(x){const p=peers.get(x);if(p)p.ack??=elapsed()},
  status,stage:x=>peers.get(x)?.phase||'连接中',ready,close}
}
