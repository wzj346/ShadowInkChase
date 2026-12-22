import http from 'node:http'
import fs from 'node:fs'
import {networkInterfaces} from 'node:os'
import {parseArgs} from 'node:util'
import {WebSocket,WebSocketServer} from 'ws'
import {Room} from './js/room.js'
import {allowedRequest,listenAddress} from './js/lan.js'

const port=Number(process.env.PORT||18475)
let address,lan
try{
 const {values}=parseArgs({options:{lan:{type:'boolean'},loopback:{type:'boolean'},host:{type:'string'}}})
 lan=!!values.lan
 if(!Number.isInteger(port)||port<0||port>65535)throw Error('PORT 应为 0 到 65535 的整数。')
 address=listenAddress(values,lan&&!values.loopback?networkInterfaces():{})
}catch(e){
 console.error(e.message)
 process.exit(1)
}
const server=http.createServer((req,res)=>{
 if(!allowedRequest(req,lan)){res.writeHead(403);return res.end()}
 if(req.url.split('?')[0]!=='/'){res.writeHead(404);return res.end()}
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{Allow:'GET, HEAD'});return res.end()}
 res.setHeader('cache-control','no-store')
 res.setHeader('content-type','text/html;charset=utf-8')
 fs.createReadStream(new URL('./index.html',import.meta.url)).on('error',()=>{
  if(!res.headersSent)res.writeHead(500)
  res.end('无法读取游戏页面，请检查 index.html。')
 }).pipe(res)
})
const rooms=new Map()
const sockets=new WebSocketServer({noServer:true,maxPayload:lan?140*1024:24576})
server.on('upgrade',(req,socket,head)=>{
 const id=req.url.match(/^\/room\/(\d{6})$/)?.[1]
 if(!id||!allowedRequest(req,lan,true))return socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n')
 sockets.handleUpgrade(req,socket,head,ws=>{
  if(!rooms.has(id))rooms.set(id,lan?new Room({lan:true}):new Room())
  const room=rooms.get(id),c=room.connect(ws,x=>{
   if(ws.readyState!==WebSocket.OPEN)return
   if(lan&&ws.bufferedAmount>512*1024)return ws.terminate()
   ws.send(x)
  })
  ws.on('message',(x,binary)=>{if(!binary)c.message(x.toString())})
  // ws has already queued a close frame for protocol and size errors.
  // Do not terminate that socket before the browser receives its code.
  ws.on('error',()=>ws.close())
  ws.on('close',()=>{c.close();if(!room.peers.size&&rooms.get(id)===room)rooms.delete(id)})
 })
})
server.on('error',e=>{
 console.error(e.code==='EADDRINUSE'?'端口 '+port+' 已被占用。请先关闭原来的游戏服务，或设置其他 PORT。':
  '无法启动游戏服务，请检查网卡和端口。'+e.message)
 process.exitCode=1
})
server.listen(port,address,()=>{
 const url='http://'+address+':'+server.address().port
 console.log(url)
 if(lan&&address!=='127.0.0.1'){
  console.log('房主和朋友请用浏览器打开上面同一个地址。只与同一可信局域网的朋友分享。')
  console.log('保留这个窗口，按 Ctrl+C 结束。若有多个网卡，可用 npm run lan -- --host=本机内网地址 指定。')
 }
})
