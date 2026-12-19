// Same protocol for the local signalling server and a deployed single-room Durable Object.
export class Room {
 constructor(){this.peers=new Map()}
 connect(socket,send){
  const peers=this.peers
  const message=data=>{
   if(data.length>24000)return
   let msg
   try{msg=JSON.parse(data)}catch{return}
   if(!peers.has(socket)){
    const id=String(msg.id||'')
    if(!/^[\p{L}\p{N}_-]{1,12}$/u.test(id)||[...peers.values()].some(p=>p.id===id)||peers.size>=(this.explore?9:18)){send(JSON.stringify({error:'昵称已用、格式错误或房间已满'}));return}
    if(Boolean(msg.create)!==!peers.size){send(JSON.stringify({error:peers.size?'房间号已存在':'未找到房间'}));return}
    if(!peers.size)this.explore=msg.explore===true
    if(msg.explore&&!this.explore){send(JSON.stringify({error:'这是追逐房间，请从首页加入'}));return}
    peers.set(socket,{id,send})
    this.list()
   }else{
    const from=peers.get(socket).id
    for(const peer of peers.values())if(peer.id===msg.to)peer.send(JSON.stringify({from,signal:msg.signal}))
   }
  }
  return {message,close:()=>{if(peers.delete(socket))this.list()}}
 }
 list(){const ids=[...this.peers.values()].map(p=>p.id);for(const p of this.peers.values())p.send(JSON.stringify({ids,explore:this.explore}))}
}
