import assert from 'node:assert/strict'
import {setImmediate as settle,setTimeout as wait} from 'node:timers/promises'
import {connect} from './js/link.js'
import {Room,PROTOCOL} from './js/room.js'

// Exercise the real Room, connect and transport code without opening sockets.
globalThis.location=new URL('http://127.0.0.1:18475')
globalThis.window=new EventTarget()
let service,lastSocket
globalThis.WebSocket=class {
 constructor(){
  lastSocket=this
  this.readyState=0;this.bufferedAmount=0;this.out=[]
  this.endpoint=service.connect(this,data=>queueMicrotask(()=>this.onmessage({data})))
  queueMicrotask(()=>{this.readyState=1;this.onopen()})
 }
 send(data){this.out.push(JSON.parse(data));this.endpoint.message(data)}
 close(){
  if(this.readyState===3)return
  this.readyState=3;this.endpoint.close();this.onclose({code:1000})
 }
}
const pcs=[]
globalThis.RTCPeerConnection=class {
 constructor(){pcs.push(this)}
 createDataChannel(){
  return this.ch={readyState:'connecting',bufferedAmount:0,send(){},open(){this.readyState='open';this.onopen()}}
 }
 async createOffer(){return {type:'offer'}}
 async setLocalDescription(d){this.localDescription=d}
 async setRemoteDescription(){throw Error('simulated negotiation failure')}
 async getStats(){return new Map()}
 close(){this.closed=true;this.ch.readyState='closed';this.ch.onclose()}
}
const clients=[]
async function join(id,create=false){
 const entry={messages:[],issues:[],notes:[],updates:[]}
 entry.link=connect(id,'654321',create,(_,__,room)=>entry.updates.push({...room}),
  (from,m,seq)=>entry.messages.push({from,m,seq}),msg=>entry.issues.push(msg),false,msg=>entry.notes.push(msg))
 entry.ws=lastSocket
 clients.push(entry.link)
 await settle()
 return entry
}
const spec={host:'B',backup:'C',ai:0,runnerBots:1,roles:{A:true},hard:false}
try{
 service=new Room({lan:true})
 const a=await join('A',true),b=await join('B'),c=await join('C')
 assert.equal(pcs.length,0)
 assert(a.link.status().lan&&a.link.ready('B')&&b.link.ready('C'))
 b.link.send({action:'prepare'},'A')
 await settle()
 assert.deepEqual(a.messages,[{from:'B',m:{action:'prepare'},seq:1}])
 assert.equal(c.messages.length,0)
 a.link.start({...spec,host:'A',backup:'A'})
 await settle()
 assert.match(a.notes.pop(),/主机/)
 assert(a.link.ready('B'))
 a.link.start(spec)
 await settle()
 assert.deepEqual(a.ws.out.findLast(m=>m.start).start.members,['A','B','C'])
 assert.equal(a.updates.at(-1).host,'B')
 assert.equal(a.updates.at(-1).start.runnerBots,1)
 b.link.send({state:{tick:1,data:'墨'.repeat(15000)}},'A')
 await settle()
 const frame=b.ws.out.findLast(m=>m.frame)
 assert.equal(frame.epoch,2)
 assert.equal(a.messages.at(-1).m.state.data.length,15000)
 assert.equal(c.messages.length,0)
 b.ws.send(JSON.stringify(frame))
 await settle()
 assert.equal(a.messages.length,2,'ignore duplicate sequence')
 b.ws.bufferedAmount=40*1024
 b.link.send({state:{tick:3}},'C')
 b.link.send({state:{tick:4}},'C')
 assert.equal(c.messages.length,0)
 b.ws.bufferedAmount=0
 await wait(50)
 assert.deepEqual(c.messages.map(v=>v.m.state.tick),[4],'drain coalesced state before the next broadcast')
 c.link.send({cmd:'skill'},'A')
 await settle()
 const old=c.ws.out.findLast(m=>m.frame)
 b.link.close()
 await settle()
 assert(a.updates.at(-1).takeover&&a.link.ready('C')&&!a.link.ready('B'))
 c.ws.send(JSON.stringify({...old,epoch:3}))
 c.link.send({state:{tick:2}},'A')
 await settle()
 assert.equal(a.messages.length,4,'ignore stale inner epoch')
 assert.deepEqual(a.messages.at(-1),{from:'C',m:{state:{tick:2}},seq:1})
 const rejoin=await join('B')
 assert(rejoin.link.ready('C')&&rejoin.updates.at(-1).live)
 c.link.finish()
 await settle()
 assert(!a.updates.at(-1).live)
 assert.deepEqual([...a.issues,...b.issues,...c.issues,...rejoin.issues],[])
 for(const link of clients)link.close()
 console.log('PASS LAN targeted frames, notices, selected host, stale frames, takeover and rejoin without WebRTC')

 service=new Room()
 const owner=await join('A',true)
 function guest(id){
  const g=service.connect({},()=>{})
  g.message(JSON.stringify({v:PROTOCOL,id}))
  return signal=>g.message(JSON.stringify({to:'A',signal}))
 }
 const signal=guest('B')
 guest('C')
 await settle()
 assert.equal(pcs.length,2)
 assert.equal(owner.link.status().lan,false)
 pcs[0].ch.open();pcs[1].ch.open()
 signal({desc:{type:'answer'}})
 await settle()
 assert(pcs[0].closed&&owner.link.ready('C')&&!owner.link.ready('B'))
 await wait(400)
 assert.equal(pcs.length,3)
 assert.equal(owner.link.status().links[0].retries,1)
 signal({retry:true,generation:1})
 signal({desc:{type:'answer'},generation:0})
 await settle()
 assert.equal(pcs.length,3)
 assert(!pcs[2].closed)
 pcs[2].ch.open()
 assert(owner.link.ready('B'))
 signal({retry:true,generation:2})
 await settle()
 signal({desc:{type:'answer'},generation:2})
 signal({retry:true,generation:3})
 await settle()
 assert.equal(pcs.length,4)
 assert(!owner.link.ready('B')&&owner.link.ready('C'))
 assert.deepEqual(owner.issues,[])
 assert.equal(owner.ws.readyState,1)
 assert(!owner.ws.out.some(m=>m.frame))
 console.log('PASS direct peer negotiation errors isolated, retries bounded, obsolete signals ignored')
}finally{
 for(const link of clients)link.close()
}
