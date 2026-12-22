// No external bind, discovery, WebRTC or browser required.
import assert from 'node:assert/strict'
import test from 'node:test'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {readFileSync} from 'node:fs'
import {WebSocket} from 'ws'
import {PROTOCOL} from './js/room.js'
import {allowedRequest,listenAddress,privateIPv4} from './js/lan.js'

test('LAN only binds an assigned private IPv4 and accepts private, same-origin room traffic',()=>{
 const interfaces={
  loop:[{address:'127.0.0.1',internal:true}],
  public:[{address:'203.0.113.4'}],
  'vEthernet (WSL)':[ {address:'172.23.0.1'} ],
  WLAN:[{address:'fe80::1'},{address:'192.168.0.5'}],
  Ethernet:[{address:'10.2.3.4'}]
 }
 assert.equal(listenAddress({},interfaces),'127.0.0.1')
 assert.equal(listenAddress({lan:true,loopback:true},interfaces),'127.0.0.1')
 assert.equal(listenAddress({lan:true},interfaces),'192.168.0.5')
 assert.equal(listenAddress({lan:true,host:'10.2.3.4'},interfaces),'10.2.3.4')
 for(const host of ['10.1.0.1','0.0.0.0','::','127.0.0.1','203.0.113.4'])
  assert.throws(()=>listenAddress({lan:true,host},interfaces))
 assert.throws(()=>listenAddress({host:'10.2.3.4'},interfaces))
 assert.throws(()=>listenAddress({lan:true},{public:interfaces.public}))
 for(const ip of ['172.15.255.255','172.32.0.1','192.169.0.1','10.999.0.1','169.254.1.1'])assert(!privateIPv4(ip))
 assert(privateIPv4('172.16.0.1')&&privateIPv4('172.31.255.254'))

 const req={socket:{localAddress:'10.2.3.4',localPort:18475,remoteAddress:'10.2.3.5'},
  headers:{host:'10.2.3.4:18475',origin:'http://10.2.3.4:18475'}}
 assert(allowedRequest(req,true,true))
 assert(!allowedRequest(req,false,true))
 req.headers={host:'example.org:18475',origin:'http://example.org:18475'}
 assert(!allowedRequest(req,true,true))
 req.headers={host:'10.2.3.4:18475','x-forwarded-for':'10.2.3.5'}
 req.socket.remoteAddress='203.0.113.10'
 assert(!allowedRequest(req,true))
})

const read=async ws=>JSON.parse((await once(ws,'message'))[0])
const send=(ws,m)=>ws.send(JSON.stringify(m))
for(const lan of [false,true])test(lan?'LAN on loopback, same-origin relay and isolation':'default loopback lobby and signalling',{timeout:20000},async t=>{
 const args=lan?['--lan','--loopback']:[]
 const server=spawn(process.execPath,['serve.mjs',...args],{env:{...process.env,PORT:'0'},windowsHide:true})
 const clients=[]
 t.after(()=>{
  for(const c of clients)if(c.readyState===WebSocket.OPEN)c.terminate()
  server.kill()
 })
 const url=await new Promise((resolve,reject)=>{
  server.stdout.once('data',buf=>resolve(buf.toString().trim()))
  server.stderr.pipe(process.stderr)
  server.once('exit',code=>reject(Error('server exited '+code)))
  server.once('error',reject)
 })
 assert.match(url,/^http:\/\/127\.0\.0\.1:\d+$/)
 const home=await fetch(url+'/?room=123456')
 assert.equal(home.status,200)
 assert.equal(await home.text(),readFileSync('index.html','utf8'))
 for(const path of ['/.env','/js/room.js','/index.html','/room/123456','/package.json'])assert.equal((await fetch(url+path)).status,404)
 assert.equal((await fetch(url,{method:'POST'})).status,405)
 const connect=(origin,path='/room/123456')=>{
  const c=new WebSocket(url.replace('http:','ws:')+path,{origin})
  clients.push(c)
  return c
 }
 for(const other of [url+'.invalid','null',...(lan?[undefined]:[])])
  await assert.rejects(once(connect(other),'open'),/403/)
 await assert.rejects(once(connect(url,'/room/123'),'open'),/403/)

 const host=connect(lan?url:undefined)
 await once(host,'open')
 send(host,{id:'A',v:PROTOCOL,create:true})
 const hello=await read(host)
 assert.equal(!!hello.lan,lan)
 assert.deepEqual(hello.ids,['A'])
 const guest=connect(url)
 await once(guest,'open')
 send(guest,{id:'B',v:PROTOCOL})
 const [one,two]=await Promise.all([read(host),read(guest)])
 assert.deepEqual(one,two)
 assert.deepEqual(one.ids,['A','B'])
 const target={epoch:one.epoch,to:'B'}
 const signal={desc:'ice'}
 const frame='"'.repeat(60000)
 if(lan){
  send(host,{...target,signal})
  send(host,{...target,frame:'old',epoch:one.epoch-1})
  send(host,{...target,from:'fake',frame})
  assert.deepEqual(await read(guest),{from:'A',frame})
 }else{
  send(host,{...target,frame:'ignored'})
  send(host,{...target,signal})
  assert.deepEqual(await read(guest),{from:'A',signal})
 }
 const removed=read(host)
 const closed=once(guest,'close')
 guest.send('x'.repeat((lan?140:24)*1024+1))
 assert.equal((await closed)[0],1009)
 assert.deepEqual((await removed).ids,['A'])
 send(host,{heartbeat:true})
 assert.deepEqual(await read(host),{heartbeat:true})
})
