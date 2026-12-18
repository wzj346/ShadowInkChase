import {v,ground,clamp,nodes,pushOut} from './terrain.js';
import {sea,limitX,limitZ,landY} from './frontier.js';
import {waterArt} from './water-art.js';

const pools=['pool','lotusLake','mirror','spa','oasis','mirrorSky'];
export const capacity=12;
const falls=[
  {x:62,z:10,width:3.8,base:-11.8,top:6,exit:8.2},
  {x:67.2,z:8.98,width:1.45,base:-11.8,top:6,exit:7.2},
  {x:15.1,z:.52,width:1.1,base:-9.7,top:6,exit:-.9},
  {x:2.9,z:.2,width:1,base:-5.9,top:0,exit:-.38}
];
export function cascadeAt(b){
  if(b.sign<0)return;
  const {x,y,z}=b.p;
  return falls.find(f=>Math.abs(x-f.x)<f.width&&Math.abs(z-f.z)<1.9&&y>=f.base-1.2&&y<f.top-.38);
}
function recharge(b,rain){
  if(b.swim&&!b.boat)return b.p.y<sea-2?4:2;
  if(b.climbing||cascadeAt(b))return 1;
  const {x,y,z}=b.p;
  for(const id of pools){
    const p=nodes[id].p;
    if(Math.abs(y-p.y)<1.5&&Math.hypot(x-p.x,z-p.z)<(id==='spa'||id==='oasis'?6:15))return 1;
  }
  return rain?.25:0;
}
export function createWater(scene,blobs,items,release,burst){
  const art=waterArt(scene),bubbles=new Map(),reservoir=new WeakMap();
  let tide=null,owner=null;
  const count=b=>Math.floor((reservoir.get(b.d)||0)+1e-7);
  function spend(b,n){
    if(count(b)<n)return false;
    reservoir.set(b.d,Math.max(0,reservoir.get(b.d)-n));return true;
  }
  function leap(b){
    if(b.climbing||b.boat||b.swim&&b.p.y<sea-.85)return false;
    if(b.waterJumps>=capacity+2||b.waterJumps>=2&&!spend(b,1))return false;
    if(tide)tide.riding=false;
    b.swim=false;b.jet=0;b.flowing=false;
    art.lotus(b);return true;
  }
  function climb(b){
    const f=cascadeAt(b);
    if(!f||b.climbing||b.boat)return false;
    if(tide)tide.riding=false;
    b.climbing=f;b.swim=b.floor=false;b.jet=0;b.waterJumps=0;
    b.vel.set(0,0,0);b.cast=0;return true;
  }
  function flow(b,dir,held,dt){
    const start=held&&!b.flowHeld;
    b.flowHeld=held;
    if(b.boat||b.climbing||tide?.riding){b.flowing=false;return}
    if(b.swim){
      b.flowing=held;
      if(held&&!dir.lengthSq())dir.set(Math.sin(b.facing),0,Math.cos(b.facing));
      return;
    }
    if(b.floor){
      b.jet=0;
      if(held&&dir.lengthSq()&&b.rushLeft<=0&&spend(b,1))b.rushLeft=1.2;
      b.flowing=held&&dir.lengthSq()>0&&b.rushLeft>0;
      if(b.flowing)b.rushLeft=Math.max(0,b.rushLeft-dt);
    }else{
      if(start&&!b.jet&&spend(b,1)){
        b.jet=.48;b.jetDir=dir.lengthSq()?dir.clone().normalize():v(Math.sin(b.facing)*b.sign,0,Math.cos(b.facing));
        b.vel.y=4.55*b.sign;b.cast=0;burst(b.p,0x87e7ea,6);
      }
      b.flowing=b.jet>0;
      if(b.jet>0){dir.copy(b.jetDir);b.jet=Math.max(0,b.jet-dt)}
    }
  }
  function wave(b,dir){
    if(tide||b.boat||b.climbing||!spend(b,6))return false;
    const marine=!!b.swim;
    tide={b,dir:dir.clone().normalize(),p:b.p.clone(),marine,age:0,duration:marine?3:2.2,
      width:marine?6.4:4.1,height:marine?2.6:1.56,riding:true,wet:0};
    b.floor=b.swim=b.flowing=false;b.jet=0;b.vel.set(0,0,0);b.cast=0;
    return true;
  }
  function pop(x,splash=true){
    if(!bubbles.has(x))return;
    bubbles.delete(x);art.free(x);
    if(x.mode!=='bubble')return;
    if(splash)burst(x.p,0x80ddec,9);
    x.body.rotation.z=0;release(x);x.vel.y=x.sign*2.9;
  }
  function bubble(b,x){
    if(bubbles.has(x)){pop(x);return 'pop'}
    if(!x||b===x||x.sign!==b.sign||x.distant||x.riding||x.host||x.mode==='player'||x.mode==='held'||x.p.distanceTo(b.p)>21)return;
    if(bubbles.size>=12)pop(bubbles.keys().next().value);
    if(x.pair?.pair===x)release(x.pair);
    release(x);x.mode='bubble';x.task='水泡里打滚';
    bubbles.set(x,{base:x.p.y,age:0});
    art.wrap(x);return 'wrap';
  }
  function drift(b,dt,t){
    for(const [x,s] of bubbles){
      if(x.mode!=='bubble'||x.p.distanceTo(b.p)>36||(s.age+=dt)>36){pop(x);continue}
      const dir=x.p.clone().sub(b.p),d=dir.length();
      if(d<2.25){
        dir.y=0;
        x.vel.addScaledVector(dir.normalize(),dt*8*(2.25-d));
        x.vel.x+=b.vel.x*dt*2;x.vel.z+=b.vel.z*dt*2;
      }
      for(const y of bubbles.keys()){
        if(y===x)continue;
        dir.copy(x.p).sub(y.p);const r=dir.length();
        if(r<1.55)x.vel.addScaledVector(r?dir.normalize():v(Math.cos(x.phase),0,Math.sin(x.phase)),dt*(1.55-r)*17);
      }
      const g=ground(x.p,x.sign,1);
      if(g&&Math.abs(g.y-s.base)<3)s.base=g.y;
      const target=s.base+x.sign*(1.25+.43*Math.sin(t*1.75+x.phase));
      x.vel.y+=(target-x.p.y)*dt*6;
      x.vel.multiplyScalar(Math.exp(-dt*1.35)).clampLength(0,9);
      x.p.addScaledVector(x.vel,dt);
      x.body.rotation.z=Math.sin(t*1.75+x.phase)*.87+s.age*.84;
      x.facing+=dt*.92;
    }
  }
  function advance(dt){
    const w=tide,{b,p,dir}=w;
    w.age+=dt;
    p.addScaledVector(dir,dt*(w.marine?13:9));
    p.x=clamp(p.x,2-limitX,limitX-2);p.z=clamp(p.z,2-limitZ,limitZ-2);
    const g=ground(p,b.sign,1.1);
    const level=b.sign>0?Math.max(sea,g?.y??landY(p.x,p.z)):g?.y??p.y;
    p.y+=clamp(level-p.y,-dt*11,dt*14);
    if(b.sign>0)p.y=Math.max(p.y,landY(p.x,p.z));
    const lift=w.height*Math.min(1,w.age*5,(w.duration-w.age)*3);
    if(w.riding){
      b.p.copy(p);b.p.y+=b.sign*lift;
      pushOut(b.p,b.sign);b.waterJumps=0;
    }
    for(const list of [blobs,items])for(const x of list){
      if(x===b||x.distant||x.host||x.worry||x.riding||x.sign!==b.sign||['player','held'].includes(x.mode))continue;
      const ball=list===items,q=ball?x.obj.position:x.p;
      const dx=q.x-p.x,dz=q.z-p.z;
      if(Math.abs(dx*dir.z-dz*dir.x)>w.width||Math.abs(dx*dir.x+dz*dir.z)>1.7||Math.abs(q.y-p.y)>w.height+1.7)continue;
      if(!ball&&x.mode!=='air'&&x.mode!=='bubble'){
        if(x.pair?.pair===x)release(x.pair);
        release(x);x.task='乘浪';
      }
      if(ball)x.cool=.8;
      x.vel.copy(dir).multiplyScalar(w.marine?14:10);
      x.vel.y=clamp((p.y+b.sign*(lift+.64)-q.y)*5,-5,9);
    }
    if((w.wet-=dt)<=0){
      if(!w.marine&&g&&Math.abs(p.y-g.y)<.42)art.puddle(p,dir,b.sign);
      w.wet=.24;
    }
    if(w.age>=w.duration){
      burst(p,0x87e7ea,22);tide=null;
    }
  }
  function move(b,dt){
    if(b.climbing){
      const f=b.climbing;
      b.p.x+=(f.x-b.p.x)*(1-Math.exp(-dt*5));
      b.p.z+=(f.z+.42-b.p.z)*(1-Math.exp(-dt*6));
      b.p.y+=dt*8.4;
      if(b.p.y>=f.top){
        b.p.set(f.x,f.top,f.exit);b.floor=true;b.climbing=null;
        b.squish=.35;burst(b.p,0x72dded,14);
      }
      return true;
    }
    if(tide?.b===b&&tide.riding){b.vel.set(0,0,0);return true}
    return false;
  }
  function reset(){
    tide=null;
    for(const x of bubbles.keys())pop(x,false);
    owner=null;
  }
  function update(dt,t,b,rain){
    const current=b?.mode==='player'&&b.d.gift==='御水'?b:null;
    if(owner&&owner!==current)reset();
    owner=current;
    if(owner){
      const rate=recharge(b,rain);
      if(rate)reservoir.set(b.d,Math.min(capacity,(reservoir.get(b.d)||0)+dt*rate));
      b.fillRate=rate;
      if(tide)advance(dt);
      drift(b,dt,t);
    }
    art.draw(dt,t,owner,owner?count(owner):0,tide);
  }
  return {count,leap,flow,climb,wave,move,bubble,pop,reset,update,art,get tide(){return tide},
    dispose(){reset();art.dispose()}};
}
