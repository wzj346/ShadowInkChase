import * as T from 'three';
import {v,ground,clamp,pushOut} from './terrain.js';

const tau=Math.PI*2,up=v(0,1,0);

// Each breeze is one mesh of tapered brush strokes plus a single batch of leaves.
function brush(scene,count,leafCount){
  const group=new T.Group(),geo=new T.BufferGeometry(),steps=48;
  const positions=new T.BufferAttribute(new Float32Array(count*(steps+1)*6),3);
  positions.setUsage(T.DynamicDrawUsage);
  const indices=[];
  for(let j=0;j<count;j++)for(let i=0;i<steps;i++){
    const a=2*(j*(steps+1)+i);
    indices.push(a,a+1,a+2,a+2,a+1,a+3);
  }
  geo.setIndex(indices);geo.setAttribute('position',positions);
  const paint=new T.MeshBasicMaterial({color:0xf0fff9,transparent:true,opacity:.72,side:T.DoubleSide,depthWrite:false});
  const lines=new T.Mesh(geo,paint);lines.frustumCulled=false;
  const leaves=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial(),leafCount);
  leaves.frustumCulled=false;leaves.instanceMatrix.setUsage(T.DynamicDrawUsage);
  for(let i=0;i<leafCount;i++)leaves.setColorAt(i,new T.Color([0x59796a,0xa7ba87,0xc48655,0xffeac3][i%4]));
  const leaf=new T.Object3D();
  group.add(lines,leaves);group.visible=false;scene.add(group);
  function draw(center,axis,t,kind,strength=1){
    group.visible=true;group.position.copy(center);group.quaternion.setFromUnitVectors(up,axis);
    group.scale.setScalar(strength);
    const ride=kind==='ride',vortex=kind==='vortex',blast=kind==='blast',pull=kind==='pull';
    for(let j=0;j<count;j++)for(let i=0;i<=steps;i++){
      if(ride){
        // Three tapered currents opening out from beneath the rider.
        const k=i/steps,a=j*tau/count+t*4.7-k*4.35;
        const r=.25+.56*k+.06*Math.sin(5*t+j),y=.58-k*.94;
        const w=.044*Math.sin(k*Math.PI),p=2*(j*(steps+1)+i);
        positions.setXYZ(p,r*Math.cos(a),y-w,r*Math.sin(a));
        positions.setXYZ(p+1,(r+w)*Math.cos(a),y+w,(r+w)*Math.sin(a));
        continue;
      }
      const k=i/steps,progress=(j/count+t*(vortex?.31:pull?-.82:.82)+1)%1;
      const h=blast?j/count:clamp(progress*1.45-.45+k*.45,0,1);
      const a=j*2.4+(k-.5)*(vortex?4.5:blast?3.2:1.7)+t*(vortex?3.5:2);
      const r=blast?.93+j*.023:vortex?.55+h*1.65+.17*Math.sin(j*2.3+t):.24+1.55*h;
      const y=blast?.05+.118*h:h*(vortex?5.2:10);
      const w=Math.sin(k*Math.PI)*(blast?.019:vortex?.083:.066)*(blast?1:Math.sin(Math.PI*h));
      const p=2*(j*(steps+1)+i);
      positions.setXYZ(p,r*Math.cos(a),y-w,r*Math.sin(a));
      positions.setXYZ(p+1,(r+w)*Math.cos(a),y+w,(r+w)*Math.sin(a));
    }
    positions.needsUpdate=true;
    for(let i=0;i<leafCount;i++){
      const h=(i*.618+t*(vortex?.37:.92)+i*.002)%1;
      const k=pull?1-h:h,a=i*2.4+t*3.75,r=(vortex?1:0)+k*1.6;
      leaf.position.set(r*Math.cos(a),k*(vortex?5:10),r*Math.sin(a));
      if(ride){
        const angle=i*2.4+t*5,r=.41+.55*h;
        leaf.position.set(r*Math.cos(angle),.48-h*.98,r*Math.sin(angle));
      }
      leaf.rotation.set(a,t*4+i,t*6);
      leaf.scale.set(.123,.027,.056).multiplyScalar(Math.sin(h*Math.PI));
      leaf.updateMatrix();leaves.setMatrixAt(i,leaf.matrix);
    }
    leaves.instanceMatrix.needsUpdate=true;
  }
  return {draw,hide(){group.visible=false},dispose(){
    scene.remove(group);geo.dispose();paint.dispose();leaves.geometry.dispose();leaves.material.dispose();leaves.dispose();
  }};
}

export function createWind(scene,blobs,items,release){
  const column=brush(scene,13,42),stream=brush(scene,8,20),shock=brush(scene,6,0);
  const wake=brush(scene,3,8);
  let rider=null,storm=null,pulse=null,active=null,time=0;
  const axis=v(),delta=v(),goal=v(),right=v();
  function rush(b,dir){
    if((b.windCd>0&&!b.free)||b.windRush)return false;
    b.windRush={dir:dir.clone().normalize(),speed:36,left:.4};
    b.windCd=3;b.boat=false;blast(b);return true;
  }
  function flight(b){
    b.fly=!b.fly;b.vel.y=0;
    b.bank=0;
    if(b.fly){b.floor=false;b.p.y+=.6*b.sign;blast(b)}
    return b.fly;
  }
  function direct(b,kind,dir){
    if(!kind){active=null;return}
    if(!active||active.b!==b||active.kind!==kind)active={b,kind,dir:v(),kicked:false};
    active.dir.copy(dir).normalize();
  }
  function blast(b){
    pulse={p:b.p.clone(),sign:b.sign,age:0};
  }
  function summon(p,sign,borrower=null){
    const floor=ground(p,sign,.55);
    if(!floor||Math.abs(p.y-floor.y)>.65)return false;
    const center=p.clone().setY(floor.y);pushOut(center,sign);
    if(!ground(center,sign,.3))return false;
    storm={center,sign,borrower,life:12,turns:new WeakMap(),invite:0};
    return true;
  }
  function lift(x,ball,task){
    if(ball){x.cool=.55;return}
    if(x.mode!=='air'){
      if(x.pair?.pair===x)release(x.pair);
      release(x);
    }
    x.task=task;
  }
  function blow(x,ball,p,dt){
    const {b,kind,dir}=active;
    if(b.sign!==x.sign)return false;
    delta.copy(p).sub(b.p);
    const along=delta.dot(dir),d2=delta.lengthSq(),pull=kind==='pull';
    if(d2>11**2||Math.abs(delta.y)>4&&Math.abs(dir.y)<.42)return false;
    if(!pull&&(along<-.45||d2-along*along>(1.5+along*.3)**2))return false;
    // Don't vacuum the floors above or below the caster through the ceiling.
    if(pull&&Math.abs(delta.y)>3.1&&Math.hypot(delta.x,delta.z)<3)return false;
    lift(x,ball,pull?'被风吸住':'顺风翻滚');
    if(pull){
      const a=time*2.8+(ball?0:x.phase);
      goal.set(.98*Math.cos(a),(.86+.18*Math.sin(a*2))*b.sign,.98*Math.sin(a));
      goal.sub(delta).multiplyScalar(5).clampLength(0,11);
      goal.y+=1.8*b.sign;
    }else{
      goal.copy(dir).multiplyScalar(ball?15:10);
      goal.y=b.sign*clamp(3.7+dir.y*b.sign*10,2.7,11);
    }
    x.vel.lerp(goal,1-Math.exp(-dt*12));return true;
  }
  function whirl(x,ball,p,dt,slots){
    const {center,sign,turns}=storm;
    if(x.sign!==sign)return;
    delta.copy(p).sub(center);
    const height=delta.y*sign,r=Math.hypot(delta.x,delta.z);
    let turn=turns.get(x);
    if(turn&&turn.wait>time)return;
    if(!turn||turn.wait){
      if(slots<=0||height<-.45||height>2.4||r>3.2||storm.life<.7)return;
      turn={start:time,angle:Math.atan2(delta.z,delta.x),duration:2.3+(ball?.6:x.phase*.17)};
      turns.set(x,turn);
    }
    if(height<-.65||r>5||height>6.5){turns.delete(x);return}
    const age=time-turn.start,a=turn.angle+age*3.4;
    if(age>turn.duration||storm.life<.28){
      turn.wait=time+2;
      x.vel.set(-Math.sin(a)*1.7,1.7*sign,Math.cos(a)*1.7);
      return;
    }
    lift(x,ball,'乘旋风');
    const h=.65+Math.min(age*2,3.6)+.26*Math.sin(a),radius=.76+h*.34;
    goal.set(Math.cos(a)*radius,h*sign,Math.sin(a)*radius);
    goal.sub(delta).multiplyScalar(9).clampLength(0,12);
    goal.y+=1.4*sign;
    x.vel.lerp(goal,1-Math.exp(-dt*16));
    if(!ball)x.facing=Math.atan2(-delta.x*sign,-delta.z);
    return true;
  }
  function update(dt,current){
    time+=dt;
    rider=current?.fly&&current.mode==='player'&&current.d.gift==='御风'?current:null;
    if(active&&active.b!==current)active=null;
    if(pulse&&(pulse.age+=dt)>.45)pulse=null;
    if(storm&&(storm.life-=dt)<=0)storm=null;
    if(!storm&&!active)return;
    if(active){
      const {b,dir}=active;
      if(!active.kicked&&dir.y*b.sign<-.71&&b.floor&&!b.fly){
        b.vel.y=12*b.sign;b.floor=false;active.kicked=true;
      }
    }
    let slots=8;
    for(const list of [blobs,items]){
      const ball=list===items;
      for(const x of list){
        if(x.riding||x.worry||x.distant||x.fly||x.mode==='held'||x.mode==='player')continue;
        const p=ball?x.obj.position:x.p;
        if(active&&blow(x,ball,p,dt))continue;
        if(storm&&whirl(x,ball,p,dt,slots))slots--;
      }
    }
    // Invite one idle onlooker at a time. They hop into the wind themselves.
    if(storm&&storm.life>1.4&&(storm.invite-=dt)<=0){
      const {center,sign}=storm;
      storm.invite=1.15;
      const friend=blobs.find(b=>!b.distant&&b.mode==='idle'&&!b.hop&&!b.goal&&b.sign===sign&&
        Math.abs(b.p.y-center.y)<.45&&b.p.distanceTo(center)>3.2&&b.p.distanceTo(center)<7.5);
      if(friend){
        friend.path=[];friend.goal=center.clone();friend.delay=.05;friend.task='去追风';
      }
    }
  }
  function draw(hideRider=false){
    if(rider&&!hideRider){
      const {p,vel,sign,body}=rider;
      const speed=Math.hypot(vel.x,vel.z);
      axis.set(vel.x*.039,sign,vel.z*.039).normalize();
      goal.copy(p).addScaledVector(up,sign*(body.position.y+.18)).addScaledVector(axis,-.52);
      wake.draw(goal,axis,time,'ride',1+speed*.014);
    }else wake.hide();
    if(storm)column.draw(storm.center,axis.set(0,storm.sign,0),time,'vortex',Math.min(1,storm.life*2,(12-storm.life)*4));
    else column.hide();
    if(active){
      const {b,kind,dir}=active;
      stream.draw(goal.copy(b.p).addScaledVector(up,.4*b.sign),kind==='pull'?axis.set(0,b.sign,0):dir,time,kind);
    }else stream.hide();
    if(pulse)shock.draw(pulse.p,axis.set(0,pulse.sign,0),time,'blast',pulse.age*11);
    else shock.hide();
  }
  function endLoan(b){
    if(storm?.borrower===b)storm=null;
  }
  return {rush,flight,direct,blast,summon,endLoan,update,draw,get storm(){return storm},get kind(){return active?.kind},
    dispose(){wake.dispose();column.dispose();stream.dispose();shock.dispose()}};
}
