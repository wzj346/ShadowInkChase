export function connect(id,code,create,update,receive,error,explore=false){
 const ws=new WebSocket(location.origin.replace(/^http/,'ws')+'/room/'+code)
 const peers=new Map()
 let ids=[],closed=false
 ws.onopen=()=>ws.send(JSON.stringify({id,create,explore}))
 ws.onclose=()=>{if(!closed)error('房间连接中断，请重新进入')}
 ws.onmessage=async e=>{
  if(closed)return
  const m=JSON.parse(e.data)
  if(m.error)return error(m.error)
  try{
   if(m.ids){
    ids=m.ids;explore=!!m.explore
    for(const [x,p] of peers)if(!ids.includes(x)){peers.delete(x);p.pc.close()}
    for(const x of ids)if(x!==id&&!peers.has(x)){
     const pc=new RTCPeerConnection({iceServers:location.hostname==='127.0.0.1'?[]:[{urls:'stun:stun.cloudflare.com:3478'}]})
     const send=signal=>{if(ws.readyState===1)ws.send(JSON.stringify({to:x,signal}))}
     const p={pc,send,queue:[]};peers.set(x,p)
     pc.onicecandidate=e=>{if(e.candidate)send({ice:e.candidate})}
     const bind=ch=>{
      p.ch=ch
      ch.onopen=()=>!closed&&update(ids,explore)
      ch.onmessage=e=>{try{receive(x,JSON.parse(e.data))}catch(err){console.warn(err)}}
      ch.onclose=()=>!closed&&update(ids,explore)
     }
     pc.ondatachannel=e=>bind(e.channel)
     if(ids.indexOf(id)<ids.indexOf(x)){
      bind(pc.createDataChannel('ink'))
      pc.createOffer().then(d=>pc.setLocalDescription(d)).then(()=>send({desc:pc.localDescription})).catch(console.warn)
     }
    }
    !closed&&update(ids,explore)
   }else{
    const p=peers.get(m.from)
    if(!p)return
    const {pc}=p,{ice,desc}=m.signal
    if(ice){if(pc.remoteDescription)await pc.addIceCandidate(ice);else p.queue.push(ice)}
    if(desc){
     await pc.setRemoteDescription(desc)
     for(const c of p.queue.splice(0))await pc.addIceCandidate(c)
     if(desc.type==='offer'){await pc.setLocalDescription(await pc.createAnswer());p.send({desc:pc.localDescription})}
    }
   }
  }catch(err){console.warn(err);error('无法直连，请检查网络或更换主机')}
 }
 return {send(m,to){const s=JSON.stringify(m);for(const [x,{ch}] of peers)if((!to||x===to)&&ch?.readyState==='open'&&ch.bufferedAmount<120000)ch.send(s)},
 ready:x=>x===id||peers.get(x)?.ch?.readyState==='open',close(){closed=true;ws.close();for(const p of peers.values())p.pc.close()}}
}
