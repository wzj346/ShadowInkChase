// Shared by serve.mjs and the Durable Object. The room arbitrates roles only.
// It never receives a world snapshot, a player position or a gameplay command.
export const PROTOCOL=31
export const mismatch='联机版本不一致，请结束旧局后刷新游戏'
const valid=id=>typeof id==='string'&&!(id in Object.prototype)&&/^[\p{L}\p{N}_-]{1,12}$/u.test(id)
export class Room {
 constructor(){this.peers=new Map();this.epoch=0;this.round=0}
 connect(socket,send){
  const peers=this.peers
  let closed=false
  const message=data=>{
   if(closed||typeof data!=='string'||data.length>24000)return
   let msg
   try{msg=JSON.parse(data)}catch{return}
   if(!msg||typeof msg!=='object')return
   if(!peers.has(socket)){
    const {id}=msg
    const reject=error=>send(JSON.stringify({error}))
    if(msg.v!==PROTOCOL)return reject(mismatch)
    if(!valid(id)||[...peers.values()].some(p=>p.id===id)||peers.size>=(this.explore?9:18))return reject('昵称已用、格式错误或房间已满')
    if(Boolean(msg.create)!==!peers.size)return reject(peers.size?'房间号已存在':'未找到房间')
    if(!peers.size){
     this.explore=msg.explore===true;this.host=id;this.backup='';this.live=this.explore;this.epoch++
    }
    if(msg.explore&&!this.explore)return reject('这是追逐房间，请从首页加入')
    peers.set(socket,{id,send});this.list()
    return
   }
   if(msg.heartbeat===true)return send('{"heartbeat":true}')
   const from=peers.get(socket).id
   if(msg.signal&&msg.to!==from){
    for(const peer of peers.values())if(peer.id===msg.to)peer.send(JSON.stringify({from,signal:msg.signal}))
    return
   }
   if(this.explore||msg.epoch!==this.epoch)return
   const ids=this.ids()
   if(msg.start&&from===ids[0]&&!this.live){
    const {host,backup,ai,hard,roles}=msg.start
    if(!ids.includes(host)||ids.length>9||typeof backup!=='string'||backup&&(!ids.includes(backup)||host===backup)||
      !Number.isInteger(ai)||ai<0||ai>3||typeof hard!=='boolean'||!roles||typeof roles!=='object')return
    const hunters=ids.filter(x=>roles[x]===true)
    if(hunters.length===ids.length||!ai&&!hunters.length)return
    this.host=host;this.backup=backup;this.round++;this.epoch++;this.live=true
    this.list({start:{ai,hard,hunters}})
   }else if(msg.finish&&this.live&&from===this.host)this.finish()
  }
  return {message,close:()=>{
   closed=true
   if(!peers.delete(socket)||!peers.size)return
   const ids=this.ids()
   if(!ids.includes(this.host)){
    if(this.live&&!this.explore){
     if(!ids.includes(this.backup))return this.finish('主机离线，未找到指定备用，已安全返回大厅')
     this.host=this.backup;this.backup='';this.epoch++;this.list({takeover:true});return
    }
    this.host=ids[0];this.epoch++
   }
   if(!ids.includes(this.backup))this.backup=''
   this.list()
  }}
 }
 ids(){return [...this.peers.values()].map(p=>p.id)}
 finish(reason=''){
  this.live=false;this.epoch++;this.host=this.ids()[0];this.backup='';this.list({reason})
 }
 list(extra={}){
  const {explore,host,backup,epoch,round,live}=this
  const data=JSON.stringify({v:PROTOCOL,ids:this.ids(),explore,host,backup,epoch,round,live,...extra})
  for(const p of this.peers.values())p.send(data)
 }
}
