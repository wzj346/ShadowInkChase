import assert from 'node:assert/strict'
import {Room,PROTOCOL,teamError} from './js/room.js'

const join=(room,id,create=false)=>{
 const inbox=[]
 const peer=room.connect({},data=>inbox.push(JSON.parse(data)))
 const send=msg=>peer.message(JSON.stringify(msg))
 send({v:PROTOCOL,id,create})
 return {send,leave:peer.close,get last(){return inbox.at(-1)}}
}
assert(!teamError(1,0,1,3))
assert(!teamError(1,1,0,3))
assert(!teamError(9,3,0,3))
assert(!teamError(9,0,3,0))
for(const tuple of [[1,1,1,0],[1,0,0,1],[6,1,2,4],[8,0,1,2],[9,5,2,2],[2,1,0,-1],[2,1,0,.5],[2,1,1,'0']])
 assert(teamError(...tuple))
const room=new Room()
const a=join(room,'甲',true),b=join(room,'乙')
const start={members:['甲','乙'],host:'乙',backup:'甲',ai:0,runnerBots:2,hard:false,roles:{甲:true,乙:true}}
const attempt=patch=>a.send({start:{...start,...patch},epoch:room.epoch})
for(const runnerBots of [0,-1,4,null,'2']){attempt({runnerBots});assert(!room.live&&a.last.notice)}
const guest=join(room,'丙')
attempt({});assert(!room.live&&a.last.notice.includes('变化'))
guest.leave()
attempt({})
assert(room.live)
assert.equal(b.last.start.runnerBots,2)
assert.deepEqual(b.last.start.hunters,['甲','乙'])
assert(!a.last.lan)
assert(join(room,'临时').last.error.includes('已开始'))
a.leave()
const back=join(room,'甲')
assert(back.last.live&&back.last.ids.includes('甲'))
b.send({finish:true,epoch:room.epoch})
assert(!room.live&&join(room,'临时').last.ids.includes('临时'))
const cap=new Room()
for(let i=0;i<9;i++)assert.equal(join(cap,'人'+i,i===0).last.ids.length,i+1)
assert(join(cap,'溢出').last.error.includes('已满'))
console.log('PASS team capacity, AI-only opponents, frozen roster, guest return and lobby limits')
