import assert from 'node:assert/strict'
import {create,tick,act,dist,gates,spots,warp,final,newPractice,newHunt} from './js/match.js'
import {setupTalents,nearbyPath,validProp} from './js/talents.js'
import {beginSeal,rescueFraction} from './js/rescue.js'
import {sees,visibleAt,arenaVision} from './js/vision.js'
import {projectState,validCommand,validSnapshot,recoveryCopy,restoreStandby} from './js/network.js'
import {exitGate,gatePoint} from './js/exit-gate.js'

import {nodes} from './js/terrain.js'
const lane=nodes.ice.p
const at=(x=0,z=0)=>({x:lane.x-12+x,y:lane.y,z:lane.z+6+z})
const face={x:1,y:0,z:0}
const step=(s,n)=>{for(let i=0;i<Math.round(n*40);i++)tick(s,.025)}
const R=(s,p,i)=>act(s,p,'talent',i)
const Q=(s,p)=>act(s,p,'dash')
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' ≠ '+b)
function setup(g=0,hg=0){
 const s=create([{id:'a'},{id:'b'},{id:'h',h:true}],0)
 Object.assign(s,{arena:true,phase:'常规',left:300,clock:320})
 const [a,b,h]=s.ps
 for(const [p,v,t] of [[a,0,g],[b,-50,3],[h,70,hg]])Object.assign(p,at(v),{g:t,dir:face,frozen:0})
 setupTalents(s)
 return {s,a,b,h}
}
assert(newPractice([{id:'a'}],1,false).arena&&newHunt('a',1,false,11).arena)
assert(validCommand('dash')&&validCommand('talent')&&validCommand('talent',3))
assert(!validCommand('talent',4)&&!validCommand('talent',{})&&!validCommand('dash',1))
for(let i=0;i<5;i++){
 const {s,a}=setup(i)
 Q(s,a);step(s,1.25)
 near(a.x-at().x,[10.4,24,10.56,21,15][i])
 assert(a.moveSerial===1&&!a.burst)
 const x=a.x;Q(s,a);step(s,.1);assert(a.x>x,'位移结束即可再用')
 act(s,a,'blink');act(s,a,'skill');assert(!a.power&&!a.lock)
}
{
 const {s,a,h}=setup()
 assert(validProp(s,a));R(s,a);step(s,.7)
 warp(h,at(8))
 assert(a.disguise&&!sees(s,h,a))
 step(s,.1);assert(!h.pursuing)
 a.z+=1;step(s,.025);assert(!a.disguise&&!a.skillCd)
 R(s,a);step(s,.7);assert(a.disguise)
 warp(h,at(2,1));step(s,.025);assert(a.seal&&!a.disguise)
}
{
 const {s,a,h}=setup(3)
 R(s,a);a.x+=25;step(s,.025);assert(a.body)
 warp(h,at(24));act(s,a,'use',true);act(s,a,'mark');Q(s,a)
 assert(!a.use&&!s.marks.length&&!a.burst)
 step(s,.025)
 near(a.x,at().x);assert(!a.body&&!a.hits&&!h.hunts&&!h.cd&&h.lock===.4)
 R(s,a);a.z+=15;warp(h,at(1));step(s,.45)
 assert(a.seal&&a.hits===1&&!a.body&&h.hunts===1)
}
{
 const {s,a,b,h}=setup(3)
 R(s,a);a.x+=20;warp(b,at(22));warp(h,at(21));step(s,.025)
 assert(b.seal&&a.body&&h.hunts===1)
 step(s,8);assert(!a.body)
}
{
 const {s,a,h}=setup(1,3)
 warp(h,at(11));R(s,h);R(s,a);step(s,.35)
 near(h.frozen,.8);assert(!h.cast&&!h.veil&&h.resist>6)
 step(s,1);R(s,a);step(s,.35);assert(!h.frozen)
 h.skillCd=0;R(s,h);step(s,.6);assert(h.veil&&h.fake)
 warp(h,at(1));step(s,.1);assert(!a.seal)
 R(s,h);step(s,.55);assert(!a.seal);step(s,.1);assert(a.seal)
}
for(const [hits,n] of [[1,4],[2,6]]){
 const {s,a,b}=setup(2)
 warp(b,at(14));b.hits=hits;beginSeal(s,b,()=>2);R(s,a);step(s,1.5)
 near(rescueFraction(b),n/(hits===1?12:20));assert(b.seal&&!a.skillCd)
 b.rescue=.2;near(rescueFraction(b),b.lotusHelp)
 R(s,a);assert(!a.cast&&!a.skillCd)
}
{
 const {s,a,b}=setup(2)
 R(s,a);step(s,.1);assert(a.noTrail&&s.effects[0].kind==='水路')
 warp(b,at(10));b.hits=1;beginSeal(s,b,()=>2)
 R(s,a);a.z+=1;step(s,.1);assert(!a.cast&&!b.lotusHelp&&a.skillCd<2)
 b.runes=10;R(s,a);step(s,1.5);near(rescueFraction(b),11/12);assert(b.seal)
}
{
 const {s,a,h}=setup(0,2)
 warp(h,at(-14));R(s,h);step(s,.45);assert(a.pull)
 step(s,.25);near(a.x,at(-4).x);assert(a.resist&&!a.pull)
}
{
 const {s,a,h}=setup(0,1)
 warp(h,at(-15));Q(s,a);step(s,.6);R(s,h);step(s,.6)
 const clues=s.effects.filter(e=>e.kind==='听岚')
 assert.equal(clues.length,1);assert(!projectState(s,a.id).effects.length)
 const x=clues[0].to.x;a.x+=4;step(s,.1);near(clues[0].to.x,x)
}
for(const mode of ['trip','cut','clone']){
 const {s,a,h}=setup(3)
 warp(h,at(18));R(s,h);step(s,1.2)
 assert(s.traps.length===1&&s.traps[0].arm&&!h.skillCd)
 const t=s.traps[0];warp(h,at(37));step(s,1)
 if(mode==='cut'){
  warp(a,{...t.from,x:t.x-2});act(s,a,'use',true);step(s,.6);near(a.disarm,.5)
  act(s,a,'use',false);assert(!a.disarm)
  act(s,a,'use',true);step(s,1.2);assert.deepEqual(s.effects.map(e=>e.kind),['拆铃']);assert(!a.frozen)
 }else{
  if(mode==='clone')R(s,a)
  step(s,.025);a.x=t.x+1;step(s,.025)
  assert(s.effects.some(e=>e.kind==='铃响'))
  if(mode==='clone')assert(!a.body&&!a.frozen&&a.x===at().x)
  else near(a.frozen,.55)
 }
 assert(!s.traps.length)
}
{
 const {s,a,b,h}=setup(4,4)
 R(s,a);assert(nearbyPath(s,a));assert.equal(s.paths[0].uses,2)
 act(s,a,'use',true);near(a.x,at(28).x);assert(!nearbyPath(s,a))
 warp(h,at());act(s,h,'use',true);near(h.x,a.x);near(h.lock,.5)
 step(s,.1);assert(!s.paths.length&&!a.seal)
 warp(b,at(4));warp(h,at(-18));assert(h.skillCd>24)
 R(s,h,0);assert(!h.cast);h.skillCd=0;R(s,h,0);assert(h.cast)
 const restored=JSON.parse(JSON.stringify(recoveryCopy(s,10)))
 restoreStandby(restored,30)
 assert(validSnapshot(projectState(restored,'a')))
 step(restored,2.2)
 const q=restored.ps[2]
 near(dist(q,gates[0]),0);near(q.lock,1);near(q.gateCd,10);near(q.skillCd,25)
}
{
 const {s,a,h}=setup(4,4)
 s.jobs.push({owner:a.id,people:[],need:1,progress:0})
 R(s,a);act(s,a,'use',true);assert.equal(s.paths[0].uses,0)
 // 茶山本身可能被抽成灵门，印台距驿点不足 32 米。此处单独测末分钟打断。
 final(s);s.left=61;h.skillCd=0
 const i=gates.findIndex(g=>s.doors.every(d=>d.pads.every(p=>dist(p,g)>=32)))
 assert(i>=0)
 R(s,h,i);assert(h.cast);step(s,2.2)
 assert(!h.cast&&h.skillCd===2&&dist(h,gates[i])>1)
}
{
 const {s,a,h}=setup(4,2),door=exitGate({id:'bamboo',name:'竹'})
 final(s);s.doors=[door];s.loot=[]
 const pos=(u,w)=>gatePoint(door,u,w)
 warp(a,pos(-8,-1));warp(h,pos(-8,1));step(s,.1)
 assert(!a.hits&&!a.exit&&!h.pursuing)
 a.dir={x:door.nx,y:0,z:door.nz};Q(s,a);assert(!a.moveSerial)
 warp(h,at(-80));warp(a,door.pads[0]);step(s,1)
 near(a.exit,1);assert.equal(s.effects.filter(e=>e.kind==='门铃').length,1)
 a.frozen=.5;step(s,.25);near(a.exit,1)
 warp(a,door.pads[1]);step(s,.1);near(a.exit,.7)
 warp(a,pos(8,7));step(s,.5);near(a.exit,.49)
 warp(a,door.pads[1]);step(s,2.525);assert(a.exit>=3)
 warp(a,pos(8,10));step(s,2);assert.equal(a.out,'撤离')
}
console.log('PASS 五系双阵营、纸替与本体、抗性、救援、拆铃、折径、移阵接管与双印门')

// Build the actual town last: its rooftops and columns stay registered.
const {inspectWorld}=await import('./tools/level-world.mjs')
await inspectWorld()
const practice=(n=1)=>newPractice(Array.from({length:n},(_,i)=>({id:'p'+i,name:'练习'+i,h:i===1})),1,false)
const pick=(s,p,g)=>act(s,p,'choose',g)
const toggle=(s,p)=>act(s,p,'switch')
const travel=(s,p)=>act(s,p,'gatePractice')
const town=spots.findIndex(a=>a.id==='town')
assert(validCommand('gatePractice')&&!validCommand('gatePractice',0))
assert(!arenaVision(create([{id:'legacy'}],0)))
{
 const s=practice(9)
 assert(arenaVision(s))
 assert(s.ps.every(p=>!p.h&&validProp(s,p)))
 for(const p of s.ps){
  pick(s,p,4)
  R(s,p)
  assert(s.paths.some(r=>r.owner===p.id))
  pick(s,p,0)
  assert(!s.paths.length)
 }
 assert.equal(s.loot.length,1);assert.equal(s.loot[0].type,0)
 const [a,b]=s.ps
 toggle(s,b);warp(b,s.loot[0]);step(s,.05)
 assert(!s.loot.length&&s.effects.some(e=>e.kind==='照影'))
 assert.equal(projectState(s,a.id).effects.length,0)
 act(s,b,'jump',town);step(s,5)
 assert.equal(s.loot.length,1)
}
for(let g=0;g<5;g++){
 const s=practice(),[p]=s.ps
 pick(s,p,g);p.dir=face
 const before={...p}
 Q(s,p);step(s,1.3)
 assert(dist(before,p)>=8&&p.moveSerial===1)
 act(s,p,'free')
 assert(p.free&&!p.skillCd)
 Q(s,p);step(s,1.3)
 assert(p.moveSerial===2&&!p.burst)
 act(s,p,'free')
 assert(!p.free)
 act(s,p,'jump',town)
 R(s,p);step(s,.7)
 if(g===0)assert(p.disguise)
 if(g===1)assert(!p.skillCd&&!p.cast)
 if(g===2)assert(s.effects.some(e=>e.kind==='水路'))
 if(g===3){
  assert(p.body)
  const serial=p.warp
  Q(s,p);travel(s,p);act(s,p,'jump',0)
  assert.equal(p.warp,serial)
  assert(p.body&&!p.burst)
 }
 if(g===4)assert.equal(s.paths.length,1)
 toggle(s,p)
 assert(p.h&&!p.disguise&&!p.body&&!p.skillCd&&!p.cast&&!s.paths.length)
 assert(!s.effects.some(e=>e.kind==='水路'))
 R(s,p,0)
 assert.equal(p.cast?.kind,['铃索','听岚','回潮','藏锋','移阵'][g])
 step(s,p.cast.duration)
 if(g===0)assert(s.traps.length===1&&!p.skillCd)
 if(g===1||g===2)assert(!p.skillCd&&!p.cast)
 if(g===3)assert(p.veil>0&&p.fake)
 if(g===4){near(dist(p,gates[0]),0);assert(p.lock>0&&p.skillCd===25)}
 act(s,p,'free')
 assert(!p.skillCd)
 if(g===4)assert(p.lock>0)
 toggle(s,p)
 assert(!s.traps.length&&!p.veil&&!p.fake&&!p.lock&&!p.h)
}
{
 const s=practice(2),[a,b]=s.ps,door=s.doors[0]
 travel(s,a)
 assert.equal(a.gateView,a.warp)
 assert.equal(a.dir.x,-1)
 near(dist(a,door.pads[0]),10)
 assert(visibleAt(s,a,door.pads[0]))
 // The smaller town puts its centre within 40 m of the practice gate.
 warp(b,gatePoint(door,-8,60))
 toggle(s,b);step(s,.025)
 const hidden=projectState(s,b.id)
 assert(validSnapshot(hidden)&&hidden.ps[0].hidden&&!hidden.vision.contacts.length)
 assert.equal(hidden.doors.length,1)
 warp(a,door.pads[0]);step(s,1)
 near(a.exit,1)
 warp(a,gatePoint(door,-8,7));step(s,.25)
 near(a.exit,.7);assert.equal(a.exitDoor,null)
 warp(a,door.pads[1]);step(s,2.3)
 near(a.exit,3)
 assert.equal(projectState(s,b.id).vision.beams.length,1)
 warp(b,door.pads[1]);step(s,.025)
 assert(s.practiceHit&&!a.out&&!a.exit&&!a.exitDoor&&!a.seal&&!s.red)
 act(s,b,'jump',town)
 step(s,7)
 assert(a.practiceDone&&!a.out&&!a.exit&&!a.exitDoor)
 assert.equal(a.skillHint,'撤离练习完成')
 step(s,1)
 assert(!a.exit&&a.practiceDone)
 travel(s,a)
 warp(a,door.pads[0]);step(s,1)
 near(a.exit,1)
 pick(s,a,3);assert(!a.exit&&!a.exitDoor)
}
{
 const s=practice(2),[a,b]=s.ps
 act(s,a,'free');pick(s,a,3);R(s,a)
 toggle(s,b);pick(s,b,4);R(s,b,1)
 step(s,.1)
 assert(a.body&&b.cast&&s.effects.length&&s.visionMemory)
 for(const p of s.ps)act(s,p,'ready')
 tick(s,.025)
 assert.equal(s.phase,'身份')
 assert(!a.h&&b.h&&!a.body&&!b.cast&&!a.free&&!a.use&&!b.exitDoor)
 assert(!s.loot.length&&!s.doors.length&&!s.effects.length&&!s.visionMemory)
 tick(s,3);pick(s,a,3);pick(s,b,4);tick(s,.025);tick(s,3);tick(s,3)
 assert.equal(s.phase,'常规')
 assert.equal(b.skillCd,25)
 assert(!a.skillCd&&!a.free&&a.immune===10&&!s.doors.length)
 assert.equal(s.loot.length+s.refills.length,28)
 const serial=a.warp
 travel(s,a);act(s,a,'free');toggle(s,a);pick(s,a,1)
 assert(!a.free&&!a.h&&a.g===3&&a.warp===serial)
}
console.log('PASS 枕河镇练习的实景落点、五系双阵营、冷却开关、双印门与正式开局重置')
