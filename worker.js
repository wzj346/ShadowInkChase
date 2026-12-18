import {Room} from './js/room.js'
export class Lobby {
 constructor(){this.room=new Room()}
 fetch(req){
  const [client,server]=Object.values(new WebSocketPair())
  server.accept()
  const c=this.room.connect(server,s=>server.send(s))
  server.addEventListener('message',e=>c.message(e.data))
  server.addEventListener('close',c.close)
  server.addEventListener('error',c.close)
  return new Response(null,{status:101,webSocket:client})
 }
}
export default {fetch(req,env){
 const id=new URL(req.url).pathname.match(/^\/room\/(\d{6})$/)?.[1]
 if(!id||req.headers.get('upgrade')?.toLowerCase()!=='websocket')return new Response('Invalid room',{status:400})
 return env.ROOM.get(env.ROOM.idFromName(id)).fetch(req)
}}
