import assert from 'node:assert/strict'
import {create,act,tick,warp,spots} from './js/match.js'
import {runeOpen,rescueFraction,selfSeconds,helpSeconds} from './js/rescue.js'
import {projectState,recoveryCopy,restoreStandby,validCommand} from './js/network.js'

const site=spots.find(q=>q.id==='rain'),close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' vs '+b)
function capture(n=2,hits=1){
 const s=create([{id:'h',h:true},...Array.from({length:n},(_,i)=>({id:'r'+i,h:false}))],0)
 Object.assign(s,{phase:'常规',left:500,red:hits===2?20:0,noticeTime:0})
 const [h,p,...others]=s.ps
 for(const q of others)warp(q,{...site,x:site.x+65})
 warp(h,site);warp(p,site);p.hits=hits-1
 tick(s,.025)
 warp(h,{...site,y:400})
 return s
}
function submit(s,right=true){
 const p=s.ps[1],arg={id:p.runeId,key:right?p.rune:p.rune%3+1}
 act(s,p,'rune',arg)
 return arg
}
for(const [n,hits,span,count] of [[1,1,1,12],[2,1,1.5,12],[3,2,1.5,20]]){
 const s=capture(n,hits),p=s.ps[1]
 close(selfSeconds(s,p),count*span)
 for(let i=0;i<count;i++){
  assert.ok(runeOpen(p))
  submit(s);submit(s,false)
  assert.equal(p.runeAnswer,p.rune)
  tick(s,span-.01);assert.equal(p.runes,i)
  tick(s,.01)
 }
 assert.equal(p.seal,0);assert.equal(p.immune,5)
 assert.equal(p.runePenalty,0);assert.equal(p.hits,hits)
}
{
 const s=capture(),p=s.ps[1]
 const old=submit(s,false)
 submit(s);assert.equal(p.runeAnswer,old.key)
 close(selfSeconds(s,p),21.5)
 tick(s,1.5)
 close(p.seal,60.5);close(p.runeDelay,2)
 for(let i=0;i<2;i++){
  assert.ok(!runeOpen(p))
  act(s,p,'rune',old);tick(s,1)
 }
 assert.ok(runeOpen(p));assert.notEqual(p.runeId,old.id)
 act(s,p,'rune',old);assert.ok(runeOpen(p))
 for(let i=0;i<3;i++){
  submit(s,false);tick(s,1.5)
  if(i<2)tick(s,2)
 }
 assert.equal(p.runePenalty,6);assert.ok(runeOpen(p))
 close(p.seal,54);close(selfSeconds(s,p),18)
 tick(s,1.6);close(p.runeLeft,1.4);close(p.seal,52.4)
 const before=JSON.stringify(p)
 s.pause=2;submit(s);tick(s,1)
 assert.equal(JSON.stringify(p),before)
 s.pause=0;p.seal=17;submit(s,false);tick(s,1.4)
 close(p.seal,15.6)
}
{
 const s=capture(),p=s.ps[1]
 p.seal=16
 submit(s,false);tick(s,1.5);assert.equal(p.runePenalty,0)
 close(p.seal,14.5)
 tick(s,14.5);assert.equal(p.immune,5)
}
for(const [hits,finish] of [[1,10.5],[2,14.25]]){
 const s=capture(2,hits),[,p,q]=s.ps
 close(helpSeconds(s,p,6),finish)
 for(let i=0;i<finish*40;i++){
  if(i===240){warp(q,site);act(s,q,'use',true)}
  assert.ok(p.seal)
  if(runeOpen(p))submit(s)
  tick(s,.025)
 }
 assert.equal(q.saves,1);assert.ok(!q.use&&!p.seal)
}
{
 const s=capture(),[,p,q]=s.ps
 warp(q,site);act(s,q,'use',true);submit(s);tick(s,1.5)
 act(s,q,'use',false);tick(s,.1);tick(s,.1)
 close(rescueFraction(p),1/12+.15*.7)
 submit(s,false);tick(s,1.3);close(p.runeDelay,2)
 p.rescue=.9;act(s,q,'use',true);tick(s,.2)
 assert.equal(p.seal,0);assert.equal(q.saves,1)
}
{
 const s=capture(),p=s.ps[1],id=p.runeId
 for(const a of [1,null,{},[],{id:0,key:1},{id,key:0},{id,key:4},{id,key:'1'},{id:1.1,key:1}]){
  assert.ok(!validCommand('rune',a));act(s,p,'rune',a);assert.ok(runeOpen(p))
 }
 const arg=submit(s)
 assert.ok(validCommand('rune',arg)&&validCommand('glyph',2))
 const own=projectState(s,p.id).ps[1],ally=projectState(s,'r1').ps[1],enemy=projectState(s,'h').ps[1]
 assert.equal(own.runeAnswer,p.rune);assert.equal(own.runeId,id)
 for(const q of [ally,enemy])for(const k of ['rune','runeAnswer','runeId'])assert.ok(!(k in q))
 assert.equal(ally.runeLeft,1.5);assert.equal(enemy.runeLeft,undefined)
 assert.equal(enemy.seal,1)
 const copy=JSON.parse(JSON.stringify(recoveryCopy(s,1000)))
 restoreStandby(copy,2000);submit(copy,false);tick(copy,1.5)
 assert.equal(copy.ps[1].runes,1)
 p.seal=.05;tick(s,.05);tick(s,5)
 warp(s.ps[0],p);tick(s,.025);assert.equal(p.hits,2)
 act(s,p,'rune',arg);assert.ok(runeOpen(p))
 assert.notEqual(p.runeId,id)
}
{
 const s=capture(),p=s.ps[1]
 s.ps[2].out='淘汰'
 tick(s,1);close(p.runeLeft,.5);tick(s,.5)
 close(p.runeSpan,1);close(selfSeconds(s,p),12)
 submit(s,false);s.left=1;tick(s,1)
 assert.equal(s.phase,'撤离');assert.equal(p.seal,0);assert.equal(p.runePenalty,0)
 const solo=capture(1,2)
 assert.equal(solo.phase,'撤离');assert.equal(solo.ps[1].seal,0)
}
console.log('PASS 自救节拍、封印加时、协救、转阶段、联机题号与接管')
