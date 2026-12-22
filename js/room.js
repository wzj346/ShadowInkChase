// Public rooms only arbitrate roles and negotiate direct connections.
// Only the explicitly started LAN server can carry targeted gameplay frames.
export const PROTOCOL=34
export const mismatch='联机版本不一致，请结束旧局后刷新游戏'
const valid=id=>typeof id==='string'&&!(id in Object.prototype)&&/^[\p{L}\p{N}_-]{1,12}$/u.test(id)
export function teamError(players,hunters,ai,runnerBots){
 if(![ai,runnerBots].every(n=>Number.isInteger(n)&&n>=0&&n<=3))return '每边可设置 0 到 3 名 AI'
 if(players>9||players+ai+runnerBots>12)return '最多 9 名真人，含 AI 共 12 人，请减少 AI'
 if(players-hunters+runnerBots>9)return '逃生方最多 9 人，请减少逃生 AI 或换边'
 if(!hunters&&!ai)return '缺少追捕方，请换边或增加追捕 AI'
 if(players===hunters&&!runnerBots)return '缺少逃生方，请换边或增加逃生 AI'
 return ''
}
const bytes=new TextEncoder()
export class Room {
 constructor({lan=false}={}){this.peers=new Map();this.epoch=0;this.round=0;this.lan=lan===true}
 connect(socket,send){
  const peers=this.peers
  let closed=false,begin=0,frames=0
  const message=data=>{
   if(closed||typeof data!=='string'||data.length>(this.lan?140*1024:24000))return
   let msg
   try{msg=JSON.parse(data)}catch{return}
   if(!msg||typeof msg!=='object')return
   if(!peers.has(socket)){
    const {id}=msg
    const reject=error=>send(JSON.stringify({error}))
    if(msg.v!==PROTOCOL)return reject(mismatch)
    if(!valid(id))return reject('昵称请用 1 到 12 个文字、数字、下划线或短横线')
    if([...peers.values()].some(p=>p.id===id))return reject('昵称已用，请换一个昵称。重连时请先关闭原页面')
    if(peers.size>=9)return reject('房间已满，最多 9 名真人')
    if(peers.size&&this.live&&!this.explore&&!this.members?.includes(id))return reject('本局已开始，只有原昵称可以重进')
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
   if(msg.frame!==undefined){
    // Route only within this room. The sender comes from the socket, never
    // from a caller-supplied identity. transport() checks round and sequence.
    if(!this.lan||msg.epoch!==this.epoch||msg.to===from||typeof msg.frame!=='string'||msg.frame.length>65536)return
    const now=Date.now()
    if(now-begin>=1000){begin=now;frames=0}
    if(++frames>360||bytes.encode(msg.frame).length>65536)return
    for(const peer of peers.values())if(peer.id===msg.to)peer.send(JSON.stringify({from,frame:msg.frame}))
    return
   }
   if(data.length>24000)return
   if(!this.lan&&msg.signal&&msg.to!==from){
    for(const peer of peers.values())if(peer.id===msg.to)peer.send(JSON.stringify({from,signal:msg.signal}))
    return
   }
   if(this.explore||msg.epoch!==this.epoch)return
   const ids=this.ids()
   if(msg.start&&from===ids[0]&&!this.live){
    const {host,backup,ai,runnerBots=0,hard,roles,members}=msg.start
    const warn=notice=>send(JSON.stringify({notice}))
    if(!Array.isArray(members)||members.length!==ids.length||ids.some((x,i)=>members[i]!==x))return warn('房间成员已变化，请确认准备状态后重新开始')
    if(!ids.includes(host)||ids.length>9||typeof backup!=='string'||backup&&(!ids.includes(backup)||host===backup)||
      typeof hard!=='boolean'||!roles||typeof roles!=='object'||Array.isArray(roles))return warn('主机或房间设置有误，请重新选择')
    const hunters=ids.filter(x=>roles[x]===true)
    const issue=teamError(ids.length,hunters.length,ai,runnerBots)
    if(issue)return warn(issue)
    this.members=ids
    this.host=host;this.backup=backup;this.round++;this.epoch++;this.live=true
    this.list({start:{ai,runnerBots,hard,hunters}})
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
  this.members=null;this.live=false;this.epoch++;this.host=this.ids()[0];this.backup='';this.list({reason})
 }
 list(extra={}){
  const {explore,host,backup,epoch,round,live}=this
  const data=JSON.stringify({v:PROTOCOL,lan:this.lan,ids:this.ids(),explore,host,backup,epoch,round,live,...extra})
  for(const p of this.peers.values())p.send(data)
 }
}
