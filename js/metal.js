import * as T from 'three';
import {landY} from './frontier.js';
const SKILL_SPEED=32;
import {v,ground,pushOut,bodyBlocked} from './terrain.js';
function clear(p,sign){
  const test=p.clone();pushOut(test,sign);
  return test.distanceToSquared(p)<.0001;
}
export const MAX_AIM=270;
// Keep forward speed constant throughout the arc, including long leaps.
export const leapDuration=distance=>Math.max(.32,distance/SKILL_SPEED);
export function createMetal(scene,blobs,items,stop,release,burst){
  const passengers=[],parts=new T.Group();
  scene.add(parts);
  const steel=new T.MeshStandardMaterial({color:0x40505a,metalness:.32,roughness:.31});
  const gold=new T.MeshBasicMaterial({color:0xffcf74});
  // Three orbiting shards per companion. Position and orientation are
  // shared by the steel cores and the thin gold edges.
  const shard=new T.OctahedronGeometry(.5),sparkGeo=new T.SphereGeometry(1,6,4);
  const rings=[steel,gold].map(m=>{
    const batch=new T.InstancedMesh(shard,m,18);
    batch.frustumCulled=false;batch.count=0;parts.add(batch);return batch;
  });
  const pose=new T.Object3D();
  function orbit(p,sign,t,i,ball){
    for(let j=0;j<3;j++){
      const a=t*3+i*1.9+j*Math.PI*2/3,r=ball?.48:.64;
      pose.position.set(p.x+r*Math.cos(a),p.y+sign*((ball?0:.38)+.21*Math.sin(a+i)),p.z+r*Math.sin(a));
      pose.rotation.set(.34*Math.cos(a+i),-a,.23,'YXZ');
      for(const [k,batch] of rings.entries()){
        pose.scale.set(k?.071:.085,k?.173:.13,k?.39:.33);
        pose.updateMatrix();batch.setMatrixAt(batch.count++,pose.matrix);
      }
    }
  }
  const trail=new T.InstancedMesh(sparkGeo,gold,36);
  trail.count=0;trail.frustumCulled=false;parts.add(trail);
  const sparks=[],matrix=new T.Matrix4();
  let owner=null,leap=null,lastSafe=null;
  // A stationary impact mark keeps the point of leverage visible as the feet rise.
  const marks=[],rim=new T.RingGeometry(.83,1,8);
  for(let i=0;i<3;i++){
    const group=new T.Group();
    const shine=new T.MeshBasicMaterial({color:0xffdf93,transparent:true,depthWrite:false,side:T.DoubleSide});
    const halo=new T.Mesh(rim,shine);
    halo.rotation.x=-Math.PI/2;group.add(halo);
    const chips=new T.InstancedMesh(shard,shine,12);
    chips.frustumCulled=false;group.add(chips);
    parts.add(group);group.visible=false;
    marks.push({group,shine,halo,chips,age:1});
  }
  function brace(b){
    b.brace=.52;
    const m=marks.shift();marks.push(m);
    m.age=0;m.group.visible=true;
    m.group.position.copy(b.p);m.group.position.y+=.065*b.sign;
    m.group.rotation.z=b.sign<0?Math.PI:0;
  }
  function impacts(dt){
    for(const m of marks){
      if(!m.group.visible)continue;
      const k=(m.age+=dt)/.46;
      if(k>=1){m.group.visible=false;continue}
      m.shine.opacity=(1-k)**1.4;
      m.halo.scale.setScalar(.34+.85*(1-(1-k)**3));
      m.halo.rotation.z=k*.45;
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6,r=.29+k*(j%2?1.14:.78);
        pose.position.set(r*Math.sin(a),k*(j%3*.42+.49)-k*k*.98,r*Math.cos(a));
        pose.rotation.set(-.6+k,a,k*5,'YXZ');
        pose.scale.set(.09,.08,.44*(1-k));pose.updateMatrix();
        m.chips.setMatrixAt(j,pose.matrix);
      }
      m.chips.instanceMatrix.needsUpdate=true;
    }
  }
  function spark(p){
    if(sparks.length>=36)sparks.shift();
    sparks.push({p:p.clone(),ttl:.31});
  }
  function launch(b,dir,charged){
    if(b.launch&&b.launch.left>.32)return false;
    const stage=b.chainLeft>0?b.metalChain:0;
    const index=Math.min(3,stage+(charged?1:0));
    b.launch={dir:dir.clone().normalize(),speed:[26,32,38,42][index],left:.5};
    b.metalChain=index===3?0:index+1;
    b.chainLeft=1;b.floor=b.swim=b.boat=false;b.metalJump=true;
    b.vel.set(0,0,0);brace(b);return true;
  }
  function jump(b){
    b.launch=null;
    const airborne=!b.floor;
    brace(b);b.cast=.52;b.metalJump=true;
    b.floor=false;b.vel.y=(airborne?11:7.8)*b.sign;b.squish=-.19;
  }
  function dash(b,target){
    if(!target||leap)return false;
    const to=target.p.clone();to.y+=b.sign*.035;
    brace(b);
    b.metalJump=false;
    leap={actor:b,from:b.p.clone(),to,t:0,duration:leapDuration(b.p.distanceTo(to))};
    b.vel.set(0,0,0);b.floor=false;burst(b.p,0xffce70,15);
    return true;
  }
  function move(b,dt){
    const f=leap;
    if(!f||f.actor!==b)return false;
    const prev=b.p.clone();
    f.t=Math.min(1,f.t+dt/f.duration);
    const k=f.t;
    b.p.lerpVectors(f.from,f.to,k);b.p.y+=4*k*(1-k)*b.sign*(1.3+Math.min(f.duration,.86)*2);
    if(b.sign>0)b.p.y=Math.max(b.p.y,landY(b.p.x,b.p.z));
    if(bodyBlocked(prev,b.p,b.sign)){
      b.p.copy(prev);leap=null;b.vel.set(0,0,0);return true;
    }
    for(let j=0;j<3;j++)spark(prev.clone().lerp(b.p,j/3));
    b.vel.set(0,0,0);
    if(f.t===1){
      leap=null;b.safe=f.to.clone();burst(b.p,0xffce70,13);
    }
    return true;
  }
  function board(b,target){
    if(!target||target===b||target.sign!==b.sign||passengers.length>=6||target.worry)return false;
    const ball=!!target.obj,p=ball?target.obj.position:target.p;
    if(p.distanceTo(b.p)>26||target.distant||target.pet||target.riding||target.mode==='held'||target.mode==='player')return false;
    if(!passengers.length){owner=b;lastSafe=null}
    if(!ball){
      if(target.pair?.pair===target)release(target.pair);
      stop(target);target.mode='carried';target.task='随金片跃进';target.floor=false;
    }
    target.riding=true;
    passengers.push({target,ball,p,origin:p.clone()});return true;
  }
  function gather(b){
    const near=blobs.filter(x=>x!==b&&!x.distant&&!x.pet&&x.sign===b.sign&&!x.riding&&x.p.distanceTo(b.p)<=9)
      .sort((x,y)=>x.p.distanceToSquared(b.p)-y.p.distanceToSquared(b.p));
    for(const x of near)if(!board(b,x)&&passengers.length===6)break;
    return passengers.length;
  }
  function dropSpot(b,entry,i){
    const sign=b.sign;
    // Prefer the floor under the formation, then the last island reached.
    for(const anchor of [b.p,lastSafe,entry.origin]){
      if(!anchor)continue;
      for(let j=0;j<13;j++){
        const a=i*Math.PI/3+j*2.4,r=j===12?0:j<6?1.65:.85;
        const p=anchor.clone().add(v(Math.cos(a)*r,0,Math.sin(a)*r));
        const g=ground(p,sign,.28);
        if(!g)continue;
        p.y=g.y;
        if(!clear(p,sign))continue;
        p.y+=sign*(entry.ball?.47:.18);
        return p;
      }
    }
    return entry.origin;
  }
  function unload(target=null,dir=null){
    for(let i=passengers.length-1;i>=0;i--){
      const e=passengers[i],x=e.target;
      if(target&&x!==target)continue;
      passengers.splice(i,1);x.riding=false;
      if(e.ball&&dir){
        x.vel.copy(dir).multiplyScalar(11);x.vel.y+=3*owner.sign;x.cool=.55;
      }else{
        e.p.copy(dropSpot(owner,e,i));x.sign=owner.sign;
        if(!e.ball){
          release(x);
          x.visitPoint=x.local&&x.p.distanceTo(x.local.center)>x.local.r?x.p.clone():null;
        }else x.vel.set(0,0,0);
      }
      burst(e.p,0xffc876,4);
    }
    if(!passengers.length)owner=null;
  }
  function reset(){
    for(const m of marks)m.group.visible=false;
    unload();leap=null;for(const ring of rings)ring.count=0;sparks.length=0;trail.count=0;
  }
  function update(b,t,dt){
    if(owner&&owner!==b)reset();
    impacts(dt);
    for(const ring of rings)ring.count=0;
    if(b&&b.d.gift==='御金'&&b.mode==='player'){
      if(b.vel.lengthSq()>95)spark(b.p);
      if(passengers.length){
        const g=ground(b.p,b.sign,.26);
        if(g&&g.s.r)lastSafe=v(b.p.x,g.y,b.p.z);
        passengers.forEach(({target:x,ball,p},i)=>{
          const side=i%2?1:-1,row=i>>1;
          const right=side*(1.23+row*.59),back=row*1.1-.62;
          const a=b.facing,sign=b.sign;
          const spot=b.p.clone().add(v((right*Math.cos(a)-back*Math.sin(a))*sign,
            sign*(.87+.12*Math.sin(t*3+i)-row*.24),-right*Math.sin(a)-back*Math.cos(a)));
          p.lerp(spot,1-Math.exp(-dt*(leap?45:12)));
          if(!b.aiming)orbit(p,sign,t,i,ball);
          x.sign=sign;
          if(!ball){
            // The front pair glance back at the pilot while the others
            // turn between their neighbour and the view ahead.
            const glance=.5+.5*Math.sin(t*.85+i*2);
            x.facing=a-side*(row===0?2.52+.35*glance:row===1?1.25+1.1*glance:.35+glance);
          }
        });
      }
    }
    for(const ring of rings)if(ring.count)ring.instanceMatrix.needsUpdate=true;
    let count=0;
    for(let i=sparks.length-1;i>=0;i--){
      const s=sparks[i];s.ttl-=dt;
      if(s.ttl<=0){sparks.splice(i,1);continue}
      const size=s.ttl*.57;
      matrix.makeScale(size,size*.47,size);matrix.setPosition(s.p);
      trail.setMatrixAt(count++,matrix);
    }
    trail.count=count;if(count)trail.instanceMatrix.needsUpdate=true;
  }
  function dispose(){
    scene.remove(parts);trail.dispose();rim.dispose();
    for(const m of marks){m.shine.dispose();m.chips.dispose()}
    for(const ring of rings)ring.dispose();
    for(const x of [steel,gold,shard,sparkGeo])x.dispose();
  }
  return {launch,jump,dash,move,board,gather,unload,reset,update,dispose,
    get count(){return passengers.length},get moving(){return !!leap},leaping:b=>leap?.actor===b};
}
