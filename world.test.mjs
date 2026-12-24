import {endShadow,shadowStep,shadowTarget,shadowLeap,attachShadow} from "./js/shadow.js";
import assert from 'node:assert/strict';
import {Scene} from 'three';
import {bearing} from './js/navigation.js';
for(const hz of [24,40,60]){
  const direction=bearing(),view={yaw:0};
  // One press from either a keyboard or stick should cause one half turn.
  for(let i=0;i<hz*2;i++){
    const speed=direction.step(view,0,-1,1/hz);
    if(i>hz)assert.equal(speed,1);
  }
  assert.ok(Math.abs(view.yaw-Math.PI)<1e-8);
  direction.step(view,0,0,1/hz);
  direction.reverse();
  for(let i=0;i<hz;i++)direction.step(view,0,0,1/hz);
  assert.ok(Math.abs(view.yaw-Math.PI*2)<1e-8);
  assert.equal(direction.step(view,-1,0,1/hz),0);
  assert.ok(view.yaw>Math.PI*2);
  direction.clear();
  assert.equal(direction.step(view,1,1,1/hz),1);
  assert.ok(Math.abs(view.yaw-Math.PI*2)<1e-8);
}
console.log('航向跟随在 24 / 40 / 60 帧下的转弯、点按和长按掉头通过');
import {landY,sea,worldRatio} from './js/frontier.js';
import {decks,regions,nodes,ground,v,bridges,route,spring} from './js/terrain.js';
let seed=3810;
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let writes=0;
globalThis.window={};
globalThis.localStorage={getItem:()=>JSON.stringify({
  settings:{},tasks:[],blobs:[{id:'existing',name:'饭团',accessory:'竹叶',friendId:'x'}]
}),setItem:()=>writes++};
const {createFlock,travelSpeed}=await import('./js/flock.js');
const {state,commit}=await import('./js/store.js');
const scene=new Scene();
const flock=createFlock(scene,null),b=flock.blobs[0];
assert.equal(flock.family,24);
assert.equal(b.d.name,'饭团');
assert.equal(b.d.accessory,'竹叶');
const savedSeed=seed,skinScene=new Scene(),skinFlock=createFlock(skinScene,null);
const skinHero=skinFlock.blobs[2],skinNpc=skinFlock.blobs[3],skinNames={plain:'原生哑光',pine:'松烟',jade:'墨玉'};
skinHero.mode='player';
const skinWrites=writes;
commit(s=>s.settings.skin='pine',{silent:true});
assert.equal(writes,skinWrites+1);
for(const [i,id] of ['plain','pine','jade','invalid'].entries()){
  state.settings.skin=id;
  skinFlock.update(.025,(i+1)*.025,skinHero,1,skinHero.p);
  const name=skinNames[id]||skinNames.plain;
  assert.ok(skinHero.ball.material.name.startsWith(name),id+' should use the selected skin');
  assert.ok(skinHero.bodyParts.every(part=>part.material===skinHero.ball.material));
  assert.ok(skinNpc.bodyParts.every(part=>part.material===skinNpc.ball.material));
  assert.ok(!skinNpc.ball.material.name.startsWith(name),'NPC must not inherit the player skin');
}
skinFlock.dispose();delete state.settings.skin;seed=savedSeed;
assert.equal(ground(v(0,1,0)).y,0);
assert.equal(ground(v(0,-4,0)).y,-5.8);
assert.equal(ground(nodes.under.p,-1).y,2.1);
assert.equal(ground(nodes.gate.p).y,6);
assert.ok(route(nodes.cave,nodes.west).length>=5);
assert.ok(route(nodes.cave,nodes.gate).length>=5);
for(const bridge of bridges){
  for(const reverse of [false,true]){
    const [a,z]=reverse?[bridge.b,bridge.a]:[bridge.a,bridge.b];
    flock.stop(b);b.mode='player';b.p.copy(a);b.floor=true;
    const n=Math.ceil(bridge.len/.185);
    b.vel.copy(z).sub(a).setY(0).multiplyScalar(40/n);
    for(let i=1;i<=n;i++){
      flock.update(.025,i*.025,b,1);
      const target=a.clone().lerp(z,i/n);
      assert.ok(landY(target.x,target.z)<target.y,bridge.id+' hidden in hillside');
      assert.ok(b.floor&&b.p.distanceTo(target)<.16,bridge.id+' '+i+' '+b.p.toArray()+' -> '+target.toArray());
    }
  }
}
console.log('共 '+bridges.length+' 座桥双向通行，四层支撑面及旧存档通过');
flock.stop(b);b.mode='player';b.p.set(133*worldRatio,sea+1,12*worldRatio);b.floor=false;
for(let i=0;i<35;i++)flock.update(.025,i*.025,b,1);
assert.ok(b.swim&&b.p.y<sea);
b.dive=-1;
for(let i=0;i<24;i++)flock.update(.025,i*.025,b,1);
assert.ok(b.p.y<sea-3);
b.dive=1;
for(let i=0;i<28;i++)flock.update(.025,i*.025,b,1);
b.dive=0;b.boat=true;b.vel.x=travelSpeed(b,false);
for(let i=0;i<25;i++)flock.update(.025,i*.025,b,1);
assert.ok(b.boat&&b.p.y>sea&&b.p.x>133*worldRatio+3);
console.log('海面入水、下潜、浮出和行舟通过');
flock.stop(b);b.mode='player';b.p.copy(spring);b.floor=true;b.springTime=0;
flock.update(.025,0,b,1);
assert.ok(b.vel.y>12);
b.sign=-1;b.p.copy(nodes.under.p);b.vel.set(0,0,0);b.floor=true;
flock.jump(b);flock.update(.025,1,b,1);assert.ok(b.p.y<2);
for(let i=0;i<50;i++)flock.update(.025,2,b,1);
assert.equal(b.p.y,2.1);
flock.cast(b,v(),true);assert.ok(!b.fly&&b.vel.y<0);
flock.cast(b,v(),true);assert.ok(!b.fly);
flock.release(b);
for(const n of [24,12,60]){
  flock.population(n);assert.equal(flock.family,n);
  for(const [id] of regions){
    assert.ok(route(nodes.tea,nodes[id]).length,id+' is reachable');
    const town=flock.towns.find(t=>t.group.id===id);
    flock.update(.025,4,null,1,nodes[id].p);
    assert.equal(town.members.length,n);
    assert.equal(town.members.filter(b=>!b.distant).length,n);
    for(let i=0;i<n;i+=6){
      const group=town.members.slice(i,i+6);
      assert.ok(group.some(b=>b.mode==='pair'&&group.includes(b.pair)),id+' lacks games in group '+i/6);
    }
    assert.equal(flock.towns.filter(t=>t.active&&t.remote).length,1);
    flock.syncEyes();
  }
}
console.log('全部 '+regions.length+' 处外景的 12 / 24 / 60 只独立群体及同时互动通过');
const initial=writes;
const seen=new Set();
let stranded=0;
for(let i=0;i<4800;i++){
  flock.update(.025,6+i*.025,null,1,nodes[regions[Math.floor(i*regions.length/4800)][0]].p);
  for(const b of flock.blobs){
    assert.ok(Number.isFinite(b.p.lengthSq()));
    if(b.mode==='idle'&&!b.hop){
      const g=ground(b.p,b.sign);
      if(!g||Math.abs(g.y-b.p.y)>.32){if(stranded%400===0)console.log(b.local?.id,b.task,b.p.toArray(),g?.s.id,b.path[0]?.id);stranded++;}
    }
    seen.add(b.task);
  }
}
console.log('满员模拟 120 秒，共',seen.size,'种行为，悬空停留',stranded,'次');
assert.equal(stranded,0);
assert.equal(writes,initial,'模拟时不应写存档');
assert.ok(seen.has('叠罗汉')&&seen.has('挤着睡'));
flock.population(12);flock.syncEyes();
assert.equal(flock.family,12);
flock.population(24);
const saved=writes;
let clock=130;
for(const [id] of regions){
  const town=flock.towns.find(t=>t.group.id===id);
  let playing=0;
  for(let i=0;i<60*40;i++){
    flock.update(.025,clock+=.025,null,1,nodes[id].p);
    if(i<15*40||i%40)continue;
    playing+=town.members.filter(b=>['pair','base','wave'].includes(b.mode)||b.task==='追绣球').length;
  }
  assert.ok(playing/45>=8,id+' lacks sustained group play');
}
assert.equal(writes,saved);
console.log('逐处观察 60 秒，全部外景持续有团子结伴玩耍');
flock.dispose();assert.equal(scene.children.length,0);

// Isolate the player mechanics from autonomous visitors.
const skills=createFlock(scene,null);
function avatar(gift){
  const actor=skills.blobs.find(b=>b.d.gift===gift&&!b.local);
  skills.stop(actor);
  actor.mode='player';actor.floor=true;actor.sign=1;actor.cool=0;
  actor.p.set(0,0,4);
  return actor;
}
const water=avatar('御水');
const tick=(actor,n)=>{for(let i=0;i<n;i++)skills.update(.025,clock+=.025,actor,1)};
skills.cast(water,null,true);
tick(water,14);
assert.equal(water.waterJumps,1);
assert.ok(water.cool<=0&&water.p.y>2);
skills.cast(water,null,true);
tick(water,15);
const upSpeed=water.vel.y;
skills.cast(water,null,true);
assert.ok(water.vel.y>upSpeed,'repeated lotus leaps restore upward speed');
assert.equal(water.waterJumps,3);
tick(water,110);
assert.ok(water.floor&&water.cool<=0&&!water.waterJumps);
water.chainWater=true;
skills.cast(water,null,true);
let rebounds=0;
for(let i=0;i<230;i++){
  const falling=water.vel.y<0;
  tick(water,1);
  if(falling&&water.vel.y>0)rebounds++;
}
assert.equal(rebounds,3);
water.chainWater=false;tick(water,80);
assert.ok(water.floor&&water.cool<=0);
water.sign=-1;water.p.copy(nodes.under.p);
skills.cast(water,null,true);tick(water,15);
assert.ok(water.p.y<2.1&&water.vel.y<0);
tick(water,60);assert.ok(water.floor&&water.cool<=0);
const shade=avatar('遁影');
assert.equal(travelSpeed(shade,false),16);
skills.cast(shade,null,true);
assert.equal(travelSpeed(shade,false),20);
assert.equal(travelSpeed(shade,true),28);
tick(shade,100);assert.equal(travelSpeed(shade,false),20);endShadow(shade);assert.equal(travelSpeed(shade,false),16);
const flash=avatar('空间');
flash.p.set(0,30,0);
for(const range of [10,8,6,4,2,1,.5,.25,.125]){
  const prev=flash.p.clone();
  assert.equal(skills.cast(flash,v(1,0,0),true).blocked,false);
  assert.equal(flash.p.distanceTo(prev),range);assert.equal(flash.cool,0);
}
assert.ok(skills.cast(flash,v(1,0,0),true).blocked);
tick(flash,120);
assert.equal(flash.chain,0);
const wind=avatar('御风'),friend=avatar('普通');
friend.mode='idle';friend.p.x=1;
skills.toy(wind.p.clone());
const gust=skills.cast(wind,null,true);
assert.ok(gust.friends&&gust.balls&&friend.vel.y>0&&wind.vel.y>0&&skills.items.at(-1).vel.y>8);
const caller=avatar('普通');
skills.stop(shade);shade.p.copy(caller.p);shade.p.x=1.1;
assert.ok(skills.cast(caller,null,true).friends>0);
tick(caller,32);
assert.equal(shade.mode,'wave');
skills.dispose();assert.equal(scene.children.length,0);
console.log('御水连续起跳、空中补跳、倒悬起跳、长按遁影、空间连续短闪衰减与恢复、御风卷球和围圈蹦通过');

const {landing}=await import('./js/sight.js');
const {Ray}=await import('three');
const tour=createFlock(scene,null),pilot=tour.blobs[0],rig=tour.metal;
tour.stop(pilot);pilot.mode='player';pilot.floor=true;pilot.p.copy(nodes.tea.p);
function advance(count){
  for(let i=0;i<count;i++)tour.update(.025,clock+=.025,pilot,1,pilot.p);
}
for(const bridge of bridges){
  for(const [a,z] of [[bridge.a,bridge.b],[bridge.b,bridge.a]]){
    pilot.p.copy(a);pilot.floor=true;
    const direction=z.clone().sub(a).setY(0).normalize();
    const step=travelSpeed(pilot,true)*.025;
    for(let d=0;d<bridge.len;d+=step){
      pilot.vel.copy(direction).multiplyScalar(step/.025);
      advance(1);
      assert.ok(pilot.floor,bridge.id+' lost the sprinting rider');
      const expected=a.clone().lerp(z,Math.min(1,(d+step)/bridge.len));
      // At 临渊台 the two flights overlap briefly, so either supporting
      // surface may be higher by one climbable step.
      const support=ground(pilot.p);
      assert.ok(support&&Math.abs(pilot.p.y-support.y)<.01&&
        Math.abs(pilot.p.y-expected.y)<=.31,bridge.id+' missed a stair');
    }
  }
}
pilot.vel.set(0,0,0);pilot.p.copy(nodes.tea.p);
rig.jump(pilot);advance(6);
assert.ok(pilot.p.y>.6);
rig.jump(pilot);assert.equal(pilot.vel.y,11);
advance(10);rig.jump(pilot);assert.equal(pilot.vel.y,11);
assert.equal(travelSpeed(pilot,true),22);
tour.cast(pilot,v(),true);
assert.equal(travelSpeed(pilot,true),22);
assert.ok(!pilot.fly&&pilot.vel.y===11);
advance(3);
assert.ok(pilot.magic.children.every(m=>m.position.y<.08&&Math.abs(m.rotation.x)<.01));
advance(57);assert.ok(pilot.floor&&!pilot.fly);assert.equal(travelSpeed(pilot,true),16);
assert.ok(pilot.magic.children.some(m=>m.position.y>.33));
pilot.p.copy(nodes.bamboo.p).add(v(0,1,0));advance(3);
const bamboo=tour.towns.find(x=>x.group.id==='bamboo');
const buddy=bamboo.members[0];
assert.ok(rig.board(pilot,buddy));
assert.equal(rig.board(pilot,buddy),false);
assert.equal(rig.gather(pilot),6);
advance(12);
assert.ok(buddy.p.distanceTo(pilot.p)<3);
const rayTo=(p)=>new Ray(pilot.p.clone(),p.clone().sub(pilot.p).normalize());
pilot.p.copy(nodes.steps.p).add(v(0,1,0));
const far=nodes.temple.p.clone().add(v(15,0,3));
const spot=landing(rayTo(far),pilot);
assert.equal(spot.name,'云上天宫');
assert.ok(spot.p.distanceTo(far)<.01);
assert.equal(landing(new Ray(pilot.p.clone(),v(0,1,0)),pilot),null);
assert.ok(rig.dash(pilot,spot));assert.ok(!rig.dash(pilot,spot));
for(let i=0;i<320&&rig.moving;i++){
  const prev=pilot.p.clone()
  advance(1)
  assert(Math.hypot(pilot.p.x-prev.x,pilot.p.z-prev.z)<=35*.025+1e-6)
}
assert.ok(!rig.moving&&pilot.p.distanceTo(far)<.65);
assert.equal(rig.count,6);assert.ok(buddy.riding&&buddy.p.distanceTo(pilot.p)<3);
rig.unload();advance(40);
assert.equal(rig.count,0);assert.ok(!buddy.riding&&buddy.p.distanceTo(far)<6);
assert.equal(ground(buddy.p).s.id,'temple');
tour.toy(pilot.p.clone());const ball=tour.items.at(-1);
assert.ok(rig.board(pilot,ball));advance(15);rig.unload(ball,v(1,0,0));
assert.ok(!ball.riding&&ball.vel.x>10);
pilot.sign=-1;pilot.p.copy(nodes.under.p).add(v(0,-2,0));
assert.equal(landing(rayTo(nodes.under.p),pilot).name,'倒悬庭');
assert.equal(landing(rayTo(nodes.gate.p),pilot).name,'倒悬庭');
rig.reset();tour.dispose();assert.equal(scene.children.length,0);
console.log('御金踏空、加速、瞄准、定点跃进、跨区接送六只伙伴和御球通过');

const play=createFlock(scene,null);
const runner=play.blobs.find(x=>x.d.gift==='遁影');
function start(b,p,sign=1){
  play.stop(b);b.p.copy(p);b.floor=true;b.sign=sign;b.cool=0;b.mode='player';
}
function run(b,n){
  for(let i=0;i<n;i++)play.update(.025,clock+=.025,b,1,b.p);
}
for(const bridge of bridges){
  for(const [a,z] of [[bridge.a,bridge.b],[bridge.b,bridge.a]]){
    for(const sprint of [false,true]){
      start(runner,a);play.cast(runner,v(),true);
      const dir=z.clone().sub(a).setY(0).normalize();
      const pace=travelSpeed(runner,sprint);
      for(let d=0;d<bridge.len;d+=pace*.025){
        // Stop at the bridge end. A full fast frame can overshoot
        // and deliberately climb a nearby tree on the far bank.
        const distance=Math.min(pace*.025,bridge.len-d);
        runner.vel.copy(dir).multiplyScalar(distance/.025);run(runner,1);
        assert.ok(runner.floor&&!runner.cling,bridge.id+' missed a step');
        const along=a.clone().lerp(z,Math.min(1,(d+pace*.025)/bridge.len));
        assert.ok(Math.abs(runner.p.y-along.y)<=.31,bridge.id+' went beneath stairs');
      }
    }
  }
}
start(runner,v(1.35,0,-2.55));play.cast(runner,v(),true);runner.vel.set(0,0,-8.5);run(runner,20);
assert.ok(runner.cling&&runner.p.y>2);
endShadow(runner,true);assert.ok(!runner.cling&&runner.vel.y>0&&runner.vel.z>0);
start(runner,v(-5,0,-6.1));play.cast(runner,v(),true);runner.vel.set(0,0,-8.5);run(runner,10);
assert.ok(runner.cling&&runner.p.y>1);
endShadow(runner);assert.equal(runner.cast,0);run(runner,40);assert.ok(runner.floor);
start(runner,nodes.gate.p);play.cast(runner,v(),true);runner.vel.set(0,0,32);
run(runner,6);
assert.equal(runner.glide.kind,'rim');
const hold=runner.p.clone();runner.vel.set(0,0,0);run(runner,6);
assert.ok(hold.equals(runner.p));runner.vel.set(0,0,32);
for(let j=0;j<25&&runner.glide?.kind!=='bridge';j++)run(runner,1);
assert.equal(runner.glide.kind,'bridge');
assert.equal(runner.sign,1);assert.ok(runner.floor&&!runner.cling);
endShadow(runner);assert.ok(!runner.glide&&!runner.shadowDir);
// Sample every island, both tangents and a head-on approach. Ignore the input
// bearing after contact, as if a player held a single key around the whole rim.
for(const deck of decks)for(const speed of [14,32])for(const drift of [-.65,0,.65]){
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,n=v(Math.cos(a),0,Math.sin(a));
    const b={sign:deck.sign,floor:true,p:deck.p.clone().addScaledVector(n,deck.r-.3),
      vel:n.clone().add(v(-n.z,0,n.x).multiplyScalar(drift)).normalize().multiplyScalar(speed)};
    const dt=1/Math.ceil(speed/.17);
    let crossed=false;
    for(let d=0;d<2*Math.PI*deck.r+4;d+=dt*speed){
      assert.ok(shadowStep(b,dt),deck.id+' lost contact');
      assert.equal(b.sign,deck.sign);assert.ok(b.floor&&!b.cling,deck.id+' climbed a cliff');
      if(b.glide?.kind==='bridge'){crossed=true;break}
      assert.ok(b.p.distanceTo(deck.p)<=deck.r+.001,deck.id+' left surface');
    }
    assert.equal(crossed,deck.id!=='under',deck.id+' missed bridge');
  }
}
console.log('遁影通过 '+bridges.length+' 座栈道双向上下坡、贴树蹬跳、松手离墙和全岛沿边接桥测试');
// From the east lip of the court, reach the higher gate without a bridge.
start(runner,v(8.2,0,-1.1));play.cast(runner,v(),true);
runner.surge=true;runner.vel.set(32,0,-8);run(runner,1);
assert.equal(runner.crossing?.deck.id,'gate');assert.ok(!runner.floor);
runner.vel.set(0,0,0);run(runner,15);
assert.ok(runner.shading&&runner.floor&&ground(runner.p).s.id==='gate');
start(runner,v(8.2,0,-1.1));play.cast(runner,v(),true);
runner.surge=true;runner.vel.set(32,0,-8);run(runner,1);endShadow(runner);run(runner,15);
assert.ok(!runner.shading&&runner.floor&&ground(runner.p).s.id==='gate');
start(runner,v(0,0,3));play.cast(runner,v(),true);
const treeRay=new Ray(v(1.35,3,1),v(0,0,-1));
const spotTree=shadowTarget(runner,treeRay,[]);
assert.ok(spotTree&&spotTree.p.z< -2);
assert.ok(shadowLeap(runner,spotTree,play.burst)&&runner.shading&&runner.floor);
const host=play.blobs[0];play.stop(host);host.p.set(3,0,4);host.sign=1;host.floor=true;
const hostRay=new Ray(v(3,1,6),v(0,-.3,-1).normalize());
const hostSpot=shadowTarget(runner,hostRay,[host]);
assert.ok(hostSpot?.host===host);
assert.ok(shadowLeap(runner,hostSpot,play.burst)&&runner.p.distanceTo(host.p)<1);
assert.ok(attachShadow(runner,play.blobs));assert.ok(runner.host);
play.release(runner.host);runner.host.vel.set(2,6,1);
run(runner,7);assert.ok(runner.p.equals(runner.host.p)&&runner.p.y>.4);
endShadow(runner,true);assert.ok(!runner.host&&!runner.shading&&runner.vel.y>8);
console.log('遁影跨岛、途中松手、树干与伙伴连续影跃、附影随跳和脱离通过');
const traveller=play.blobs.find(x=>x.d.gift==='空间');
start(traveller,nodes.tea.p);
const near=nodes.ferry.p;
assert.ok(play.seal.set(traveller));
assert.ok(!play.seal.cross(traveller,{p:traveller.p.clone().add(v(401,0,0))}));
assert.ok(play.seal.cross(traveller,{p:near}));assert.ok(traveller.p.equals(near));
run(traveller,5);assert.ok(play.seal.back(traveller)&&traveller.p.equals(nodes.tea.p));
assert.ok(play.seal.set(traveller));run(traveller,1201);
assert.ok(!play.seal.back(traveller));
const caster=play.blobs.find(x=>x.d.gift==='御风');
start(caster,nodes.tea.p);play.wind.flight(caster);assert.ok(caster.fly);
const airY=caster.p.y,heights=[];
for(let i=0;i<80;i++){run(caster,1);heights.push(caster.body.position.y)}
assert.ok(Math.max(...heights)-Math.min(...heights)>.22&&caster.p.y===airY);
caster.facing=0;caster.vel.set(7,0,9);run(caster,10);play.wind.draw();
assert.ok(caster.body.rotation.x>.1&&caster.body.rotation.z<-.1);
play.wind.flight(caster);
start(caster,nodes.tea.p);
play.toy(v(0,.8,5));const toy=play.items.at(-1);
play.wind.direct(caster,'push',v(0,0,1));run(caster,10);assert.ok(toy.vel.z>8);
play.wind.direct(caster,'pull',v(0,0,1));run(caster,12);assert.ok(toy.vel.z<0);
play.wind.direct(caster,'push',v(0,-1,0));run(caster,4);assert.ok(caster.vel.y>4);
play.wind.direct(null,null);
// Keep the storm's eight slots from filling with bystanders before the ball.
const base=v(6,0,-3.5);
const bystander=play.blobs.find(x=>x!==caster&&!x.distant&&x.mode==='idle');
play.stop(bystander);bystander.sign=1;bystander.p.copy(base);
assert.ok(play.wind.summon(base,1));toy.obj.position.copy(base);toy.vel.set(0,0,0);
run(caster,40);play.wind.draw();
assert.ok(toy.obj.position.y>1);
assert.ok(play.blobs.some(x=>x.task==='乘旋风'&&x.p.y>1));
run(caster,450);assert.equal(play.wind.storm,null);
play.dispose();assert.equal(scene.children.length,0);
console.log('空间眼远距落脚、回墨、过期，以及御风起降、吹吸、反冲和龙卷风通过');

const {brushwork}=await import('./js/painting.js');
const inkScene=new Scene(),ink=brushwork(inkScene),stamps=inkScene.children[0];
const artist={p:v(),floor:true,sign:1,d:{gift:'御金'},phase:0};
const stepInk=(hero,retain)=>ink.update(.05,{blobs:[artist]},hero,v(),{fade:.5,others:false},retain,false);
stepInk(artist,true);
for(let i=0;i<12;i++){artist.p.x+=.19;stepInk(artist,true)}
const retained=stamps.count;
assert.ok(retained>=12);
for(let i=0;i<60;i++){artist.p.z+=.21;stepInk(null,false)}
assert.equal(stamps.count,retained);
ink.clear();assert.equal(stamps.count,0);
stepInk(artist,false);artist.p.z+=.25;stepInk(artist,false);
assert.ok(stamps.count>0);
for(let i=0;i<15;i++)stepInk(null,false);
assert.equal(stamps.count,0);
console.log('留墨、关闭伙伴拖尾、清墨和短笔迹消散通过');

// Water stays full on land, underwater and across repeated skill use.
const waters=createFlock(scene,null),aqua=waters.blobs.find(b=>b.d.gift==='御水');
const wave=waters.water,drops=()=>wave.count(aqua);
function setWater(p){
  waters.stop(aqua);aqua.mode='player';aqua.sign=1;aqua.cool=0;aqua.p.copy(p);
  aqua.floor=p.y>sea;aqua.swim=!aqua.floor;
}
function wetFrames(n){for(let i=0;i<n;i++)waters.update(.025,clock+=.025,aqua,1,aqua.p)}
setWater(v(137*worldRatio,sea,13*worldRatio));wetFrames(40);
assert.equal(drops(),12);assert.ok(aqua.p.y>sea&&aqua.swim);
setWater(v(137*worldRatio,sea-4,13*worldRatio));wetFrames(40);assert.equal(drops(),12);
wetFrames(80);assert.equal(drops(),12);
setWater(nodes.tea.p);
for(let i=1;i<=32;i++){
  waters.cast(aqua,null,true);
  assert.equal(aqua.waterJumps,i);
  assert.equal(drops(),12);
  wetFrames(14);
}
assert.equal(drops(),12);
setWater(nodes.lotusLake.p.clone().add(v(4,0,0)));wetFrames(80);assert.equal(drops(),12);
wave.flow(aqua,v(1,0,0),true,.025);assert.equal(drops(),12);assert.ok(aqua.flowing);
wave.flow(aqua,v(),false,.025);
waters.cast(aqua,null,true);wetFrames(4);
wave.flow(aqua,v(0,0,1),true,.025);assert.equal(drops(),12);assert.ok(aqua.jet>0);
// One held key crosses the old .48s burst boundary, a lotus jump and
// the shoreline. Releasing it and pressing again never requires a timer.
setWater(nodes.town.p);
aqua.inkState={};
for(const [floor,swim,y,speed] of [[true,false,0,22],[false,false,4,22],[false,true,sea,28],[false,true,sea-2,32],[true,false,0,22]]){
  Object.assign(aqua,{floor,swim});aqua.p.y=y;
  for(let i=0;i<50;i++){
    const dir=i<25?v(1,0,0):v(0,0,1);
    wave.flow(aqua,dir,true,.025,true);
    assert(aqua.flowing&&!aqua.jet);
    assert.equal(dir.z,i<25?0:1);
    assert.equal(travelSpeed(aqua,true),speed);
  }
}
wave.flow(aqua,v(0,0,1),false,.025,true);
assert(!aqua.flowing);assert.equal(travelSpeed(aqua,false),16);
wave.flow(aqua,v(0,0,1),true,.025,true);
assert.equal(travelSpeed(aqua,true),22);
delete aqua.inkState;
setWater(v(nodes.falls.p.x,-11,nodes.falls.p.z+decks.find(d=>d.id==='falls').r));assert.ok(wave.climb(aqua));wetFrames(100);
assert.equal(aqua.p.y,24);assert.ok(aqua.floor&&!aqua.climbing);
setWater(v(137*worldRatio,sea-3,13*worldRatio));wetFrames(120);assert.equal(drops(),12);
wave.flow(aqua,v(0,0,1),true,.025);aqua.dive=1;wetFrames(11);
assert.ok(!aqua.swim&&aqua.p.y>sea&&aqua.vel.y>0);assert.equal(drops(),12);
setWater(nodes.tea.p);
const pal=waters.blobs.find(b=>!b.local&&b!==aqua);
waters.stop(pal);pal.p.copy(aqua.p).add(v(.6,0,0));
assert.equal(wave.bubble(aqua,pal),'wrap');wetFrames(25);
assert.ok(pal.p.y>.5&&pal.mode==='bubble');assert.equal(wave.bubble(aqua,pal),'pop');
assert.equal(pal.mode,'air');pal.p.set(.51,0,3.7);
waters.toy(v(.45,.4,4.5));const orb=waters.items.at(-1);
assert.ok(wave.wave(aqua,v(0,0,1)));assert.equal(drops(),12);
assert.ok(!wave.wave(aqua,v(0,0,1)));wetFrames(6);
assert.ok(pal.vel.z>7&&orb.vel.z>7&&aqua.p.z>4);
wetFrames(88);assert.equal(wave.tide,null);
setWater(v(137*worldRatio,sea,13*worldRatio));assert.ok(wave.wave(aqua,v(0,0,1)));assert.ok(wave.tide.marine);
wetFrames(15);waters.cast(aqua,null,true);assert.ok(!wave.tide.riding);
waters.dispose();assert.equal(scene.children.length,0);
console.log('水珠恒满，踏莲连续 32 跳，穿流、出水、逆瀑、水泡和海陆唤潮通过');

// The travelling companion shares her leader's moves instead of lagging behind.
const {createCompanion}=await import('./js/companion.js');
const {blush}=await import('./js/shadow.js');
const company=createFlock(scene,null);
const flyer=company.blobs.find(b=>b.d.gift==='御风'&&!b.local),shadowGuide=company.blobs.find(b=>b.d.gift==='遁影'&&!b.local);
const peach=createCompanion(scene,null);
peach.bind(company);
assert.equal(company.family,24);assert.equal(peach.pet.mode,'follow');
assert.equal(peach.pet.bodyParts.length,3);
assert.ok(Math.abs(peach.root.scale.y-.95*.94)<1e-8);
assert.ok(peach.pet.bodyParts.every(part=>part.material===peach.pet.ball.material));
peach.follow(null);peach.update(clock);assert.ok(peach.pet.distant);
function leadStep(leader,n){
  peach.follow(leader);
  for(let i=0;i<n;i++){company.update(.025,clock+=.025,leader,1);peach.update(clock)}
}
function startLeader(leader){
  company.stop(leader);leader.mode='player';leader.floor=true;leader.sign=1;leader.cool=0;leader.p.set(0,0,4);
  leadStep(leader,40);
}
const aside=()=>Math.hypot(peach.pet.p.x-flyer.p.x,peach.pet.p.z-flyer.p.z);
startLeader(flyer);
assert.ok(!peach.pet.distant&&peach.pet.floor&&aside()<2.5,'she stands at her leader\'s side');
for(let i=0;i<40;i++){flyer.vel.set(4,0,0);leadStep(flyer,1)}
assert.ok(aside()<3,'she keeps pace with a running leader');
flyer.vel.set(0,0,0);leadStep(flyer,40);
flyer.vel.set(0,8,0);flyer.floor=false;leadStep(flyer,1);
assert.ok(peach.pet.vel.y>0&&!peach.pet.floor,'she jumps when her leader jumps');
leadStep(flyer,80);
assert.ok(peach.pet.floor,'she lands again');
flyer.p.x+=10;leadStep(flyer,1);
assert.ok(aside()<2.5,'teleporting the leader brings her along at once');
for(let i=0;i<20;i++){flyer.fly=true;flyer.floor=false;flyer.p.y=3;leadStep(flyer,1)}
assert.ok(peach.pet.fly&&peach.pet.p.y>1,'she flies beside a flying leader');
flyer.fly=false;flyer.vel.set(0,0,0);flyer.p.set(0,0,4);flyer.floor=true;
startLeader(shadowGuide);
company.cast(shadowGuide,null,true);leadStep(shadowGuide,10);
assert.ok(shadowGuide.shading&&peach.pet.shading&&peach.pet.bodyParts.every(part=>part.material===blush),'she becomes a pink shadow');
endShadow(shadowGuide);leadStep(shadowGuide,2);
assert.ok(!peach.pet.shading&&peach.pet.bodyParts.every(part=>part.material===peach.pet.ball.material&&part.material!==blush),'she returns to ink with her leader');
leadStep(shadowGuide,40);
assert.ok(company.call(shadowGuide.p,shadowGuide,'围圈蹦')>=1&&peach.pet.circle,'she joins the circle dance');
let leaps=0,wasDown=peach.pet.floor;
for(let i=0;i<140;i++){
  leadStep(shadowGuide,1);
  if(!wasDown&&peach.pet.floor)leaps++;
  wasDown=peach.pet.floor;
}
assert.ok(leaps>=1&&!peach.pet.circle,'she bounces in the circle, then carries on');
const pausedAt=peach.pet.p.clone();
peach.follow(null);
shadowGuide.p.x+=5;
for(let i=0;i<10;i++)company.update(.025,clock+=.025,shadowGuide,1);
assert.ok(!peach.pet.leader&&peach.pet.distant&&!peach.root.visible&&!peach.shadow.visible);
assert.ok(peach.pet.p.equals(pausedAt));
leadStep(shadowGuide,1);
assert.ok(!peach.pet.distant&&peach.pet.p.distanceTo(shadowGuide.p)<2.5);
company.dispose();assert.equal(scene.children.length,0);
console.log('桃花伴侣跟随行走、同步跳跃、飞行、瞬移、化影和围圈蹦通过');
const {MAX_AIM,leapDuration}=await import('./js/metal.js')
for(const gift of ['御金','御风','御水','遁影','空间']){
  const actor={d:{gift},floor:true,p:v(0,sea-2,0)};
  assert.equal(travelSpeed(actor,false),16);
  assert.equal(travelSpeed({...actor,pursuing:true},false),20.8);
  assert.equal(travelSpeed(actor,true),16);
  assert.equal(travelSpeed({...actor,swim:true},true),gift==='御水'?32:10);
  assert.equal(travelSpeed({...actor,swim:true,boat:true},true),16);
  assert.equal(travelSpeed({...actor,pursuing:true},true),20.8);
}
for(const [actor,normal,fast] of [[{fly:true},12,24],[{metalJump:true},6,22],[{waterJumps:1},6,22],[{shading:true},20,28]]){
  assert.equal(travelSpeed(actor,false),normal);
  assert.equal(travelSpeed(actor,true),fast);
  assert.equal(travelSpeed({...actor,pursuing:true},true),fast*1.3);
}
assert.equal(travelSpeed({flowing:true,floor:true},true),22);
assert.equal(MAX_AIM/leapDuration(MAX_AIM),32);
console.log('五种天赋独立速度与追逐加成通过');

const {flipSurface}=await import('./js/shadow.js');
const {shortRange,longRange,recover,chargeTime}=await import('./js/space.js');
const bridge=bridges.find(b=>b.id==='town-maple');
const under={p:bridge.a.clone().lerp(bridge.b,.5),shading:true,sign:1,vel:v(),floor:true};
const top=under.p.clone();
assert(flipSurface(under));assert(Math.abs(under.p.y-top.y+1.25)<1e-8);
assert(flipSurface(under));assert(under.p.distanceTo(top)<1e-8);
const charged={chain:4,chainTime:.65,foldDebt:120};
assert.equal(shortRange(charged),2);assert.equal(longRange(charged),400);
recover(charged,.66);assert.equal(shortRange(charged),4);
recover(charged,6);assert.equal(shortRange(charged),10);assert.equal(longRange(charged),400);
assert.deepEqual([35,75,120,175,280,400].map(chargeTime),[.25,.5,.75,1,1.5,2]);
console.log('桥底翻面、短闪恢复、远距衰减与分段蓄力通过');
