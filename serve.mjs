import http from 'node:http'
import fs from 'node:fs'
import {WebSocketServer} from 'ws'
import {Room} from './js/room.js'
const server=http.createServer((req,res)=>{
 if(req.url.split('?')[0]!=='/'){res.writeHead(404);return res.end()}
 res.setHeader('content-type','text/html;charset=utf-8')
 fs.createReadStream(new URL('./index.html',import.meta.url)).pipe(res)
})
const rooms=new Map()
new WebSocketServer({server,maxPayload:24576}).on('connection',(ws,req)=>{
 const id=req.url.match(/^\/room\/(\d{6})$/)?.[1]
 if(!id)return ws.close()
 if(!rooms.has(id))rooms.set(id,new Room())
 const room=rooms.get(id),c=room.connect(ws,x=>ws.send(x))
 ws.on('message',x=>c.message(x.toString()))
 ws.on('error',()=>ws.close())
 ws.on('close',()=>{c.close();if(!room.peers.size&&rooms.get(id)===room)rooms.delete(id)})
})
server.listen(Number(process.env.PORT||18475),'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port))
