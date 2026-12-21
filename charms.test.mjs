import assert from 'node:assert/strict'
import {create,start,tick,act,dist,warp,final} from './js/match.js'
import {nodes,ground,townRooms,pushOut,v} from './js/terrain.js'
import {expireCharms,refillCharms,retireCharm} from './js/charms.js'
import {sea} from './js/frontier.js'
import {speedFor} from './js/speed.js'
import {projectState,validSnapshot} from './js/network.js'
import {mapEnemies,visionMap} from './js/vision.js'
import {inspectWorld} from './tools/level-world.mjs'

const at=(x,z=0)=>nodes.ice.p.clone().add(v(x,0,z))
function round(){
 const s=create([{id:'r',name:'逃'},{id:'mate'},{id:'h',h:true,name:'抓'}],0,false,31)
 s.arena=true;start(s)
 const [r,m,h]=s.ps
 for(const [i,p] of s.ps.entries()){warp(p,at([-20,-45,25][i]));p.immune=0}
 s.loot=[];s.jobs=[]
 return {s,r,m,h}
}
function drop(s,p,type){
 const {x,y,z}=p
 s.loot.push({x,y,z,site:'test'+s.uid,kind:'road',uid:++s.uid,type,ttl:90})
}
const snapshot=(s,p)=>JSON.parse(JSON.stringify(projectState(s,p.id)))
{
 const {s,r,h}=round()
 drop(s,r,3);drop(s,h,4);tick(s,.05)
 assert(r.light&&h.hunt&&!r.haste&&!h.haste)
 drop(s,r,3);tick(s,.05)
 assert.equal(s.loot.length,1)
 s.loot=[]
 warp(h,at(15));tick(s,.05)
 assert(!r.light&&!h.hunt&&h.pursuing)
 assert.equal(r.haste,5);assert.equal(h.haste,5)
 assert.equal(speedFor({inkState:r},false),22.4)
 assert.ok(Math.abs(speedFor({inkState:h,pursuing:true},false)-24.8)<1e-7)
 tick(s,5);assert(!r.haste&&!h.haste)
}
// The collector can be far away. The first eligible teammate spends
// the charge once, even if both teams trigger on the very same tick.
{
 const {s,r,m,h}=round()
 const partner={...h,id:'second',name:'抓二'}
 s.ps.push(partner)
 warp(partner,at(43))
 drop(s,m,3);drop(s,partner,4);drop(s,m,5);drop(s,partner,6)
 tick(s,.05)
 assert(r.light&&m.light&&r.shield&&m.shield)
 assert(h.hunt&&partner.hunt&&h.renew&&partner.renew)
 const view=snapshot(s,r)
 assert(view.ps.find(p=>p.id===r.id).shield)
 assert.equal(view.ps.find(p=>p.id===h.id).renew,undefined)
 drop(s,r,5);drop(s,h,6);tick(s,.05)
 assert.equal(s.loot.length,2,'duplicates stay on the ground for all teammates')
 s.loot=[]
 warp(h,at(-18));warp(partner,at(-43));tick(s,.05)
 assert.equal(s.ps.filter(p=>p.haste).length,2)
 assert.equal(r.haste,5);assert.equal(h.haste,5)
 assert(s.ps.every(p=>!p.hunt&&!p.light&&!p.renew&&!p.shield))
 assert.equal(r.hits,1);assert.equal(m.hits,1)
 assert.equal(h.cd,5);assert.equal(partner.cd,5)
}
{
 const {s,r,m,h}=round()
 drop(s,m,5);tick(s,.05)
 warp(h,at(-19));tick(s,.05)
 assert.equal(r.immune,2)
 assert(!r.shield&&!m.shield&&!m.immune&&!r.hits)
}
for(const shield of [true,false])for(const renew of [true,false]){
 const {s,r,h}=round()
 if(shield)drop(s,r,5)
 if(renew)drop(s,h,6)
 h.cd=1;tick(s,.05)
 assert.equal(h.cd,.95);assert.equal(h.renew,renew);assert.equal(r.shield,shield)
 warp(h,at(-18));tick(s,.05)
 assert.equal(r.hits,0);assert.equal(h.renew,renew)
 tick(s,.9)
 assert(!r.shield&&!h.renew)
 const blocked=shield&&!renew
 assert.equal(r.hits,blocked?0:1);assert.equal(h.hunts,r.hits)
 assert.equal(s.red,blocked?0:20);assert.equal(!!r.seal,!blocked)
 assert.equal(h.cd,renew&&!shield?0:5)
 if(blocked)assert.equal(r.immune,2)
}
for(const side of [true,false]){
 const {s,r,m,h}=round()
 warp(h,at(-5))
 const [user,enemy]=side?[h,r]:[r,h]
 assert(visionMap(s,enemy).length)
 drop(s,user,7);tick(s,.05)
 assert.equal(s.mist[+side],15)
 assert.deepEqual(visionMap(s,enemy),[])
 assert.deepEqual(mapEnemies(s,enemy),[])
 const packet=snapshot(s,enemy)
 assert(validSnapshot(packet)&&packet.vision.contacts.length)
 assert.deepEqual(packet.vision.enemies,[]);assert.deepEqual(packet.vision.map,[])
 assert(mapEnemies(s,user).length)
 tick(s,15);assert(mapEnemies(s,enemy).length)
 enemy.use=true;enemy.shield=true
 drop(s,user,8);tick(s,.05)
 assert.equal(enemy.frozen,3);assert(!enemy.use&&enemy.shield)
 assert.equal(m.frozen,side?3:0)
 act(s,enemy,'dash');assert(!enemy.burst)
 tick(s,2.9);assert(enemy.frozen)
 tick(s,.1);assert(!enemy.frozen&&!s.bind[+enemy.h])
}
{
 const {s,r,h}=round()
 for(const x of [40,41,100,101])drop(s,at(r.x-nodes.ice.p.x+x),6)
 const data=snapshot(s,r)
 assert.deepEqual(data.loot.map(a=>a.type),[6,undefined,undefined])
 assert(!data.lootBlocks&&!data.refills)
 s.loot=[];drop(s,r,6);tick(s,.05)
 assert(!s.loot.length&&!h.renew&&!r.renew)
 assert(s.refills[0].left>=20&&s.refills[0].left<=40)
 tick(s,40);assert(s.loot.length===1&&s.loot[0].type===6&&s.lootBlocks.length)
 r.shield=true;h.haste=3
 final(s);assert(!r.shield&&!h.haste&&s.loot.length===28)
}
await inspectWorld()
for(const [x,z] of townRooms)for(let i=-6;i<=6;i+=.25){
 const a=nodes.town.p.clone().add(v(x,0,z+i)),b=a.clone()
 pushOut(b);assert(dist(a,b)<.01)
}
{
 const s=create([{id:'r'}],1,false,8)
 s.arena=true;start(s)
 assert.deepEqual([3,4,5,6,7,8].map(i=>s.loot.filter(a=>a.type===i).length),[8,8,4,4,3,1])
 const distribution=[['room',7],['secret',5],['fork',4],['road',8],['dive',2],['field',2]]
 const checkBag=()=>{
  const bag=[...s.loot,...s.refills]
  assert(s.loot.every(a=>a.kind!=='dive'||a.y<sea-3))
  assert.deepEqual([3,4,5,6,7,8].map(i=>bag.filter(a=>a.type===i).length),[8,8,4,4,3,1])
  for(const [kind,count] of distribution)assert.equal(bag.filter(a=>a.kind===kind).length,count)
 }
 checkBag()
 assert(s.loot.some(a=>a.site.startsWith('town/')))
 for(const a of s.loot){
  assert(Math.abs(ground(a).y-a.y)<.25)
  for(const b of s.loot)if(a!==b){
   assert.notEqual(a.site,b.site)
   assert(dist(a,b)>=(a.type>=5&&b.type>=5?120:45))
  }
 }
 // No pickups for ten minutes, then several rapid removals. Room slots
 // must never become road slots, even while the original sites are blocked.
 let seed=73,roomSeconds=0
 const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 for(let t=1;t<=600;t++){
  refillCharms(s,1,rng);expireCharms(s,1,rng)
  checkBag()
  if(t>=30)assert(s.loot.length>=22)
  if(t===120)assert(s.loot.length<=26)
  roomSeconds+=s.loot.filter(a=>a.kind==='room').length
 }
 assert(roomSeconds/600>=5)
 const taken=s.loot.filter(a=>a.kind==='room').slice(0,4)
 for(const a of taken)retireCharm(s,a,rng)
 const left=s.loot.length
 expireCharms(s,130,rng)
 assert(s.loot.length>=left-1)
 refillCharms(s,41,rng);checkBag()
 assert(!s.loot.some(a=>taken.some(b=>a.site===b.site)))
 const [r,h]=s.ps
 s.loot=[];s.refills=[];r.immune=0;h.skillCd=90
 warp(r,nodes.town.p.clone().add(v(26,0,-16)))
 warp(h,nodes.town.p.clone().add(v(-25,0,0)))
 tick(s,.05);assert(!h.pursuing&&!h.seek&&dist(h.dest,r)<.1)
 for(let i=0;i<160&&!h.hunts;i++)tick(s,.05)
 assert(h.hunts,'navigate around a house and through its doorway')
}
console.log('PASS 六符、反制、地图过滤、阶段刷新、室内通行和墨卫绕行')
