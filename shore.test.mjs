import assert from 'node:assert/strict';
import {Scene} from 'three';
import {sea,landY,worldRatio} from './js/frontier.js';
import {ground,docks,nearest,nodes,v} from './js/terrain.js';
import {azimuth,headingText,nearestDock} from './js/compass.js';

globalThis.window={};
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
const {createFlock,travelSpeed}=await import('./js/flock.js');
const {atlasPosition}=await import('./js/atlas.js');
const flock=createFlock(new Scene(),null);
const swimmer=flock.blobs.find(b=>b.d.gift==='普通');
assert.deepEqual([[0,-1],[1,0],[0,1],[-1,0],[-1,-1]].map(p=>headingText(azimuth(...p))),
  ['北 0°','东 90°','南 180°','西 270°','西北 315°']);
assert.ok(docks.length>=40);
for(const d of docks){
  const {a,b,deck,ux,uz,len}=d;
  const forward=v(-ux,0,-uz);
  const label=deck.name+' '+b.toArray();
  assert.ok(nearestDock(b).dock===d);
  assert.ok(nearest(b)===nodes[deck.id]);
  assert.ok(atlasPosition(b).every(Number.isFinite));
  // Both the water approach and the entire walking surface must be exposed.
  for(const side of [-1.6,0,1.6]){
    const offset=v(-uz*side,0,ux*side);
    for(let i=0;i<=30;i++){
      const p=a.clone().lerp(b,i/30).add(offset);
      assert.ok(landY(p.x,p.z)<p.y,label+' buried ramp');
      assert.ok(ground(p).s===d||ground(p).s===deck,label+' blocked ramp');
    }
    flock.stop(swimmer);
    swimmer.mode='player';swimmer.floor=false;swimmer.swim=true;
    swimmer.boat=side!==0;
    swimmer.p.copy(b).add(offset).addScaledVector(forward,-3).setY(sea+(swimmer.boat?.27:-.26));
    let wet=false;
    for(let i=0;i<300;i++){
      swimmer.vel.copy(forward).multiplyScalar(travelSpeed(swimmer,side>0));
      flock.update(.025,i*.025,swimmer,1);
      if(i===0)wet=swimmer.swim;
      if(swimmer.p.clone().sub(b).dot(forward)>len+.6)break;
    }
    assert.ok(wet,label+' approach must start in open water');
    assert.ok(swimmer.floor&&!swimmer.swim&&!swimmer.boat,label+' failed to disembark');
    assert.ok(ground(swimmer.p).s===deck,label+' did not reach land');
  }
}
console.log(docks.length+' 处灯渡，游泳、两侧乘舟及加速上岸通过');
// This strip of beach was rendered inside the original inner-sea cutoff.
const bank=v(-380,landY(-380,-60),-60);
assert.equal(ground(bank).y,bank.y);
flock.stop(swimmer);
swimmer.mode='player';swimmer.floor=false;swimmer.swim=true;
swimmer.p.copy(bank).setY(sea-.26);
for(let i=0;i<20;i++){
  swimmer.vel.set(-7.6,0,0);
  flock.update(.025,i*.025,swimmer,1);
  assert.ok(swimmer.floor&&!swimmer.swim,'lost support on the beach');
}
console.log('内海岸线连续行走通过');

// On the northeast approach to 极光原 the slope rises by .33 in one
// sprint frame at 60 Hz. The old .31 step cutoff let the rider fall through.
const peak=nodes.aurora.p,yaw=55*Math.PI/180;
const uphill=v(-Math.sin(yaw),0,Math.cos(yaw));
function approach(r,y=sea-.26){
  flock.stop(swimmer);
  swimmer.mode='player';swimmer.sign=1;swimmer.swim=true;swimmer.floor=false;
  swimmer.p.copy(peak).addScaledVector(uphill,-r).setY(y);
}
function stepHill(dt,direction,speed){
  swimmer.vel.x=direction.x*speed;swimmer.vel.z=direction.z*speed;
  flock.update(dt,0,swimmer,1);
  assert.ok(swimmer.p.y>=landY(swimmer.p.x,swimmer.p.z)-1e-6,'entered mountain at '+swimmer.p.toArray());
}
for(const dt of [1/60,1/40,1/48]){
  for(const mode of ['泳','舟','跳','飞']){
    approach(205*worldRatio);
    swimmer.boat=mode==='舟';swimmer.fly=mode==='飞';
    let jumped=false;
    // Stop at the summit so faster riders do not leave via the far shore.
    for(let i=0;i<Math.ceil(205*worldRatio/travelSpeed(swimmer,true)/dt);i++){
      if(mode==='跳'&&swimmer.floor&&!jumped){flock.jump(swimmer);jumped=true}
      stepHill(dt,uphill,travelSpeed(swimmer,true));
    }
    assert.ok(swimmer.p.y>5&&!swimmer.swim&&!swimmer.boat,mode+' failed to climb');
    if(mode==='跳')assert.ok(jumped);
  }
}
// Recover right where the earlier simulation got stuck, then walk back to sea.
approach(165*worldRatio);
const stuck=swimmer.p.clone();
stepHill(.025,uphill,0);
assert.ok(swimmer.floor&&!swimmer.swim&&swimmer.p.y>3);
assert.equal(swimmer.p.x,stuck.x);assert.equal(swimmer.p.z,stuck.z);
for(let i=0;i<240;i++)stepHill(.025,uphill,-6);
assert.ok(swimmer.swim&&swimmer.p.y<sea);
swimmer.dive=-1;
for(let i=0;i<20;i++)stepHill(.025,uphill,0);
assert.ok(swimmer.p.y<sea-3);
swimmer.dive=1;
for(let i=0;i<25;i++)stepHill(.025,uphill,0);
assert.ok(swimmer.swim&&swimmer.p.y>sea-.5);
console.log('极光原陡岸游泳、乘舟、跳跃、飞行、原地脱困和返回海面通过');
