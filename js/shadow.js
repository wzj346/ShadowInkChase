import * as T from 'three';
import {shadowSpeed,pursuitRate} from './speed.js';
import {v,clamp,ground,heightAt,overheadAt,pushOut,bridges,trunks,pillars,decks} from './terrain.js';

const up=v(0,1,0);
const climbs=[];
export function trunk(x,z,r,base,top,profile=null){
  const old=climbs.find(s=>s.x===x&&s.z===z&&s.base===base);
  if(old)Object.assign(old,{r,top,profile});
  else climbs.push({x,z,r,base,top,profile});
}
export function facade(x,z,w,d,base,top){
  climbs.push({x,z,w,d,base,top});
}
for(const [x,z,r] of pillars)trunk(x,z,r,-5.8,0);
for(const [x,z,r] of trunks)trunk(x,z,r,x<0?4:x>10?6:0,x>10?10.35:x<0?9.2:9.6);
for(let i=0;i<3;i++){
  const r=4.5-i*.25;
  facade(-5,-2.5-r,r,.17,3.4*i,3.4*i+2.76);
}

// Shape the collision surface to follow the tree's actual tapered, bent trunk.
function profile(s,y){
  if(!s.profile)return s;
  const list=s.profile;
  let i=1;
  while(i<list.length-1&&list[i].y<y)i++;
  const a=list[i-1],b=list[i],k=clamp((y-a.y)/(b.y-a.y),0,1);
  return {x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k,r:a.r+(b.r-a.r)*k};
}
function wallAt(b,next){
  if(b.sign<0)return null;
  for(const s of climbs){
    if(b.p.y<s.base-.08||b.p.y>=s.top-.02)continue;
    const {x,z,r}=profile(s,b.p.y);
    const dx=next.x-x,dz=next.z-z;
    let n;
    if(r){
      if(dx*dx+dz*dz>(r+.34)**2)continue;
      n=v(dx,0,dz).normalize();
    }else{
      if(Math.abs(dx)>s.w+.32||Math.abs(dz)>s.d+.32)continue;
      n=Math.abs(dx)-s.w>Math.abs(dz)-s.d?v(Math.sign(dx),0,0):v(0,0,Math.sign(dz));
    }
    if(b.vel.dot(n)<-.4*Math.hypot(b.vel.x,b.vel.z))return {s,n};
  }
  return null;
}
function climb(b,dt){
  const {s,n}=b.cling;
  const cap=shadowSpeed(b.night,true)*pursuitRate(b);
  const along=clamp(-b.vel.dot(n)*b.sign,-cap,cap);
  const side=clamp(-n.z*b.vel.x+n.x*b.vel.z,-cap,cap);
  b.p.y=clamp(b.p.y+along*dt,s.base,s.top);
  const {x,z,r}=profile(s,b.p.y);
  if(r){
    n.applyAxisAngle(up,-side*dt/(r+.14));
    b.p.x=x+n.x*(r+.14);b.p.z=z+n.z*(r+.14);
  }else if(n.z){
    b.p.z=z+n.z*(s.d+.13);b.p.x=clamp(b.p.x+n.z*side*dt,x-s.w,x+s.w);
  }else{
    b.p.x=x+n.x*(s.w+.13);b.p.z=clamp(b.p.z-n.x*side*dt,z-s.d,z+s.d);
  }
  const top=b.p.y>=s.top&&along>0,bottom=b.p.y<=s.base&&along<0;
  if(top&&!r){
    const roof=ground(b.p,b.sign,1.2);
    if(roof?.s.roof){b.p.y=roof.y;b.cling=null;b.floor=true;return}
  }
  if(bottom||top&&s.top===0){
    b.p.addScaledVector(n,.26);b.cling=null;b.floor=true;
  }
  b.vel.y=0;
}
// Both ends of a sloping bridge belong to the deck at their own elevation.
// Several approaches (step, out, in) start inside a deck, off its centre.
const exits=new Map(decks.map(s=>[s,[]]));
const ends=new Map();
for(const bridge of bridges){
  const pair=[1,-1].map(sign=>{
    const p=sign>0?bridge.a:bridge.b;
    const deck=decks.find(s=>s.sign===bridge.sign&&s.p.distanceTo(p)<=s.r&&s.p.y===p.y);
    const angle=Math.atan2(p.z-deck.p.z,p.x-deck.p.x);
    const exit={deck,bridge,p,angle,dir:v(sign*bridge.ux,0,sign*bridge.uz)};
    exits.get(deck).push(exit);
    return exit;
  });
  pair[0].other=pair[1];pair[1].other=pair[0];ends.set(bridge,pair);
}
const tau=2*Math.PI;
function rim(deck,p,velocity){
  const x=p.x-deck.p.x,z=p.z-deck.p.z,a=Math.atan2(z,x);
  const tangent=(x*velocity.z-z*velocity.x)/(Math.hypot(x,z)*velocity.length());
  // A glancing impact keeps its direction. A head-on impact takes the shorter arc.
  const drift=tangent<0?-1:1;
  const route={kind:'rim',deck,a,turn:drift,arc:Infinity};
  for(const exit of exits.get(deck)){
    const delta=exit.angle-a,short=Math.atan2(Math.sin(delta),Math.cos(delta));
    const turn=Math.abs(tangent)<.24||Math.abs(short)*deck.r<exit.bridge.w*.5?Math.sign(short)||1:drift;
    const arc=(delta*turn+tau)%tau;
    if(arc<route.arc)Object.assign(route,{exit,turn,arc});
  }
  return route;
}
function enter(exit,d=0){return {kind:'bridge',exit,d}}
function approach(b,goal,dist){
  const delta=goal.clone().sub(b.p),gap=delta.length();
  if(gap>1e-6){
    delta.divideScalar(gap);b.p.addScaledVector(delta,Math.min(dist,gap));
    b.shadowDir=delta;
  }
  return Math.max(0,dist-gap);
}
// Carry unused distance across each join. Never ask a height query to choose
// between overlapping floors while rounding a lip or riding a staircase.
function follow(b,dist){
  while(dist>1e-7&&b.glide){
    const g=b.glide,{exit}=g;
    if(g.kind==='rim'){
      const radius=g.deck.r-.28,arc=Math.min(g.arc,dist/radius);
      g.arc-=arc;g.a+=arc*g.turn;dist-=arc*radius;
      const x=Math.cos(g.a),z=Math.sin(g.a);
      b.p.copy(g.deck.p).addScaledVector(v(x,0,z),radius);
      b.shadowDir=v(-z*g.turn,0,x*g.turn);
      if(g.arc<1e-6)g.kind='mouth';
    }else if(g.kind==='mouth'){
      dist=approach(b,exit.p,dist);
      if(b.p.distanceToSquared(exit.p)<1e-9)b.glide=enter(exit);
    }else if(g.kind==='bridge'){
      const step=Math.min(dist,exit.bridge.len-g.d);
      g.d+=step;dist-=step;
      b.p.lerpVectors(exit.p,exit.other.p,g.d/exit.bridge.len);
      if(g.offset){
        g.offset.multiplyScalar(Math.exp(-step*2.8));
        b.p.add(g.offset);
      }
      b.shadowDir=exit.dir;
      if(g.d>=exit.bridge.len-1e-7){
        const deck=exit.other.deck;
        b.glide={kind:'land',deck,goal:exit.other.p.clone().addScaledVector(exit.dir,.72)};
        if(b.sign>0)b.safe=deck.p;
      }
    }else{
      dist=approach(b,g.goal,dist);
      if(b.p.distanceToSquared(g.goal)<1e-9)b.glide=null;
    }
  }
  b.vel.y=0;
  return true;
}
// Only commit to an island in front of the runner. A miss keeps the rim assist.
function crossing(b,source){
  const dir=b.vel.clone().setY(0).normalize();
  let best=null,score=Infinity;
  for(const deck of decks){
    if(deck===source||deck.sign!==b.sign)continue;
    const delta=deck.p.clone().sub(b.p),height=delta.y;
    const forward=delta.dot(dir),side=Math.abs(delta.x*dir.z-delta.z*dir.x);
    if(forward<=.8||forward-deck.r>36||Math.abs(height)>18||
      side>deck.r+forward*.12||side>forward*.8)continue;
    // Avoid diving into a buried room on the way to an open island.
    if((deck.id==='cave'||deck.id==='pool')&&source.p.y>deck.p.y+3)continue;
    const cost=Math.max(0,forward-deck.r)+side*1.6+Math.abs(height)*.65;
    if(cost>=score)continue;
    const to=b.p.clone().addScaledVector(dir,forward).setY(deck.p.y);
    to.addScaledVector(dir,-deck.r*.63).sub(deck.p).clampLength(0,deck.r-.68).add(deck.p);
    pushOut(to,b.sign);
    if(to.distanceTo(deck.p)>deck.r-.4)continue;
    score=cost;
    const length=b.p.distanceTo(to);
    best={deck,to,from:b.p.clone(),t:0,duration:Math.max(.25,length/shadowSpeed(b.night,true))};
  }
  return best;
}
function traceCrossing(p,c,t){
  // Gain height before crossing a cliff lip, clear the edge before diving.
  const rise=c.to.y-c.from.y,bend=clamp(Math.abs(rise)/5,0,1);
  const lift=rise>0?1-(1-t)**3:t**3;
  p.lerpVectors(c.from,c.to,t);
  p.y=c.from.y+rise*(t+(lift-t)*bend)+Math.sin(Math.PI*t)*c.duration*3.4*c.deck.sign;
  return p;
}
export function crossStep(b,dt){
  const c=b.crossing;
  c.t=Math.min(1,c.t+dt*pursuitRate(b)/c.duration);
  traceCrossing(b.p,c,c.t);
  b.floor=false;b.vel.y=0;
  if(c.t>=1){
    b.crossing=null;b.floor=true;
    if(b.sign>0)b.safe=c.deck.p;
  }
  return true;
}

function companion(b,x){
  return x!==b&&!x.distant&&!x.pet&&x.sign===b.sign&&x.mode!=='player'&&b.p.distanceToSquared(x.p)<=40**2;
}
export function shadowTarget(b,ray,blobs,cut=0,limit=Infinity){
  let best=null;
  const p=v(),hit=v(),box=new T.Box3();
  for(const x of blobs){
    if(!companion(b,x)||cut&&x.p.y>cut)continue;
    p.copy(x.p);p.y+=x.sign*.37;
    const d=p.distanceTo(ray.origin);
    if(d>=limit||ray.distanceSqToPoint(p)>(.51+d*.009)**2)continue;
    best={host:x,p:x.p.clone(),name:x.d.name||'伙伴'};limit=d;
  }
  if(b.sign<0)return best;
  for(const s of climbs){
    if(cut&&s.base>cut||Math.hypot(s.x-b.p.x,s.z-b.p.z)>43)continue;
    const top=profile(s,s.top);
    if(s.r){
      const low=v(s.x,s.base,s.z),high=v(top.x,cut?Math.min(cut,s.top):s.top,top.z);
      if(ray.distanceSqToSegment(low,high,hit,p)>(s.r+.24)**2)continue;
    }else{
      box.min.set(s.x-s.w,s.base,s.z-s.d);box.max.set(s.x+s.w,s.top,s.z+s.d);
      if(!ray.intersectBox(box,hit)||cut&&hit.y>cut)continue;
    }
    const d=hit.distanceTo(ray.origin);
    if(d>=limit||d<.25)continue;
    const dest=v(s.x,s.base,s.z);
    if(s.r){
      const n=ray.origin.clone().sub(dest).setY(0).normalize();
      if(!n.lengthSq())n.z=1;
      dest.addScaledVector(n,s.r+.52);
    }else{
      dest.x=clamp(hit.x,s.x-s.w,s.x+s.w);
      dest.z=clamp(hit.z,s.z-s.d,s.z+s.d);
      if(Math.abs(dest.x-s.x)-s.w>Math.abs(dest.z-s.z)-s.d)dest.x+=Math.sign(dest.x-s.x)*.55;
      else dest.z+=Math.sign(dest.z-s.z||1)*.55;
    }
    pushOut(dest,b.sign);
    const floor=ground(dest,b.sign,.32);
    if(!floor||Math.abs(floor.y-dest.y)>.4||dest.distanceTo(b.p)>40||dest.distanceTo(b.p)<.65)continue;
    dest.y=floor.y;
    best={p:dest,name:s.r?(s.base<0?'石柱旁':'树下'):'墙边'};limit=d;
  }
  return best;
}
export function shadowLeap(b,spot,burst){
  if(!b.shading||!spot||b.host)return false;
  const p=spot.p.clone();
  if(spot.host){
    const n=b.p.clone().sub(p).setY(0).normalize();
    if(!n.lengthSq())n.z=1;
    const side=p.clone().addScaledVector(n,.84);
    const floor=ground(side,b.sign,.32);
    if(floor&&Math.abs(floor.y-side.y)<.4)p.copy(side).setY(floor.y);
  }
  pushOut(p,b.sign);
  const floor=ground(p,b.sign,.16);
  b.floor=!!floor&&Math.abs(floor.y-p.y)<.18;
  if(b.floor){p.y=floor.y;if(b.sign>0)b.safe=p.clone()}
  b.ceiling=b.cling=b.glide=b.shadowDir=b.crossing=null;b.vel.set(0,0,0);
  burst(b.p,0x482771,9);
  for(let i=1;i<10;i++)burst(b.p.clone().lerp(p,i/10),0x7648ae,2);
  b.p.copy(p);burst(p,0xc695ff,10);
  return true;
}
export function attachShadow(b,blobs,host){
  if(!host){
    let distance=9;
    for(const x of blobs){
      if(!companion(b,x))continue;
      const d=b.p.distanceTo(x.p);
      if(d<distance){distance=d;host=x}
    }
  }
  if(!host||!companion(b,host))return false;
  b.host=host;b.attachedTime=0;b.shading=true;b.cast=Infinity;b.cool=b.kick=0;
  b.cling=b.glide=b.crossing=b.shadowDir=null;
  b.vel.set(0,0,0);b.p.copy(host.p);b.floor=false;
  return true;
}
export function followShadow(b,blobs,dt){
  const host=b.host;
  if(!blobs.includes(host)||host.distant||host.sign!==b.sign){endShadow(b);return}
  b.p.copy(host.p);b.attachedTime+=dt;
  // Look over a shoulder without changing the host's steering or task.
  const glance=(b.attachedTime+.7)%5;
  if(host.mode!=='player'&&glance>1&&glance<2.5){
    const look=Math.sin((glance-1)*Math.PI/1.5);
    host.body.rotation.y+=(host.facing+2.38*look-host.body.rotation.y)*(1-Math.exp(-dt*19));
  }
  if(host.floor&&b.sign>0){
    const floor=ground(b.p,b.sign);
    if(floor?.s.r)b.safe=floor.s.p;
  }
}

// Cross to the underside of a bridge or eave without changing world gravity.
export function flipSurface(b){
  if(!b.shading||b.sign!==1||b.host||b.crossing)return false;
  const surface=b.ceiling||overheadAt(b.p);
  if(!surface||surface.gable&&!b.ceiling)return false;
  b.ceiling=b.ceiling?null:surface;
  b.p.y=heightAt(surface,b.p.x,b.p.z)-(b.ceiling?1.25:0);
  b.glide=b.shadowDir=b.cling=null;b.floor=true;b.vel.y=0;
  return true;
}
export function shadowStep(b,dt,walls=true){
  if(b.ceiling){
    const next=b.p.clone().addScaledVector(b.vel,dt);
    const y=heightAt(b.ceiling,next.x,next.z);
    if(y===null){b.ceiling=null;b.floor=false;return false}
    b.p.copy(next);b.p.y=y-1.25;b.vel.y=0;return true;
  }
  if(b.crossing)return crossStep(b,dt);
  if(b.cling){climb(b,dt);return true}
  if(!b.floor)return false;
  const speed=Math.hypot(b.vel.x,b.vel.z);
  if(!speed)return true;
  const dist=speed*dt;
  if(b.glide)return follow(b,dist);
  b.shadowDir=null;
  const support=ground(b.p,b.sign,.12),deck=support?.s;
  if(deck?.roof){
    const next=b.p.clone().addScaledVector(b.vel,dt);
    const y=heightAt(deck,next.x,next.z);
    if(y===null){b.floor=false;return false}
    b.p.copy(next);b.p.y=y;return true;
  }
  if(deck?.wild&&walls){
    const next=b.p.clone().addScaledVector(b.vel,dt);
    b.cling=wallAt(b,next);
    if(b.cling){b.floor=false;climb(b,dt);return true}
  }
  if(!deck||deck.wild||deck.dock||Math.abs(support.y-b.p.y)>.32)return false;
  if(!deck.r){
    const [a,z]=ends.get(deck);
    const exit=b.vel.dot(a.dir)>=0?a:z;
    const d=clamp(b.p.clone().sub(exit.p).dot(exit.dir),0,deck.len);
    // Ease in from a side lane if Q was pressed partway across a wide bridge.
    const offset=b.p.clone().sub(exit.p).addScaledVector(exit.dir,-d).setY(0);
    b.glide={...enter(exit,d),offset};
    return follow(b,dist);
  }
  const next=b.p.clone().addScaledVector(b.vel,dt);
  const radius=deck.r-.28;
  const leaving=next.distanceToSquared(deck.p)>=radius*radius&&next.distanceToSquared(deck.p)>=b.p.distanceToSquared(deck.p);
  if(leaving&&b.surge){
    b.crossing=crossing(b,deck);
    if(b.crossing)return crossStep(b,dt);
  }
  // Catch a direct approach, including the recessed stairs by the tea table.
  let best=.65*speed;
  for(const exit of exits.get(deck)){
    const delta=exit.p.clone().sub(b.p);
    if(delta.lengthSq()<.54**2&&b.vel.dot(exit.dir)>best&&delta.dot(exit.dir)>-.08){
      best=b.vel.dot(exit.dir);b.glide={kind:'mouth',exit};
    }
  }
  if(b.glide)return follow(b,dist);
  if(leaving){
    b.glide=rim(deck,b.p,b.vel);
    return follow(b,dist);
  }
  b.cling=walls?wallAt(b,next):null;
  if(b.cling){b.floor=false;climb(b,dt);return true}
  b.p.copy(next);b.p.y=deck.p.y;b.vel.y=0;
  if(b.sign>0)b.safe=deck.p;
  return true;
}
export function endShadow(b,kick=false){
  if(!b?.shading)return;
  if(b.host){
    const host=b.host;b.host=null;
    if(kick){
      b.vel.y=8.6*b.sign;b.floor=false;host.squish=.45;host.blink=-.08;
      b.p.x+=.59*Math.cos(host.facing)*b.sign;b.p.z-=.59*Math.sin(host.facing);
    }
  }
  if(b.ceiling){b.ceiling=null;b.floor=false}
  b.surge=false;b.shading=false;b.glide=b.shadowDir=null;b.cast=b.cool=0;
  b.vel.x=b.vel.z=0;
  if(b.cling){
    const {n}=b.cling;
    b.p.addScaledVector(n,.33);b.cling=null;b.floor=false;
    if(kick){b.vel.copy(n).multiplyScalar(8);b.vel.y=8.2*b.sign;b.kick=.24}
  }else if(kick&&b.floor){b.vel.y=8*b.sign;b.floor=false}
}
// A dark centre and a broken band of reflected colour stay legible against
// both the paper-white sky and the shaded undersides of the trees.
function shadePaint(core,band,glow){
  return new T.ShaderMaterial({
    uniforms:{time:{value:0}},
    vertexShader:`
    varying vec3 n,eye;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      n=normalMatrix*normal;
      eye=-p.xyz;
      gl_Position=projectionMatrix*p;
    }`,
    fragmentShader:`
    varying vec3 n,eye;
    uniform float time;
    void main(){
      vec3 N=normalize(n);
      float rim=1.-max(0.,dot(N,normalize(eye)));
      float w=.5+.5*sin(7.*N.y+time*3.+3.*sin(N.x*4.-time*2.));
      vec3 ink=${core};
      ink+=${band}*(.3+.7*w)*smoothstep(.05,.82,rim);
      ink+=${glow}*pow(rim,3.)*(.46+.54*w);
      gl_FragColor=vec4(ink,1.);
      #include <colorspace_fragment>
    }`
  });
}
export const phantom=shadePaint('vec3(.003,.001,.009)','vec3(.036,.008,.092)','vec3(.32,.14,.65)');
// The travelling companion keeps her blossom pink as a shadow.
export const blush=shadePaint('vec3(.05,.004,.026)','vec3(.46,.06,.17)','vec3(.98,.46,.62)');
// The path is drawn a little ahead of the runner and frays behind it.
function inkRoad(scene){
  const geo=new T.PlaneGeometry(1,1,1,48);
  const paint=new T.ShaderMaterial({
    transparent:true,side:T.DoubleSide,depthWrite:false,
    uniforms:{progress:{value:0},span:{value:0}},
    vertexShader:`
      varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 coord;
      uniform float progress,span;
      void main(){
        float d=(coord.y-progress)*span;
        float y=coord.y*span;
        float x=abs(coord.x*2.-1.+.052*sin(4.*y)+.024*sin(y*11.));
        float fade=smoothstep(-.38,-.04,d)*(1.-smoothstep(.02,.21,d));
        float stroke=.75+.09*sin(y*7.)+.04*sin(y*33.+x*24.);
        float edge=stroke*(.38+.62*fade)-x;
        float a=smoothstep(0.,.07,edge)*(.94-.26*x);
        float glint=smoothstep(.01,.04,edge)*(1.-smoothstep(.04,.14,edge));
        vec3 color=mix(vec3(.013,.003,.035),vec3(.44,.16,.87),glint);
        gl_FragColor=vec4(color,a*fade);
        #include <colorspace_fragment>
      }`
  });
  const mesh=new T.Mesh(geo,paint),side=v(),p=v();
  mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);
  let path=null,age=0;
  return {
    draw(c,dt){
      if(c&&c!==path){
        path=c;
        side.subVectors(c.to,c.from).cross(up).normalize();
        const pos=geo.attributes.position;
        for(let i=0;i<pos.count;i++){
          const t=geo.attributes.uv.getY(i);
          traceCrossing(p,c,t).addScaledVector(side,i%2?.94:-.94);
          pos.setXYZ(i,p.x,p.y+.045,p.z);
        }
        pos.needsUpdate=true;
        paint.uniforms.span.value=c.duration;
      }
      if(!path)return;
      age=c?c.t*c.duration:age+dt;
      mesh.visible=age<path.duration+.38;
      paint.uniforms.progress.value=age/path.duration;
      if(!mesh.visible)path=null;
    },
    dispose(){scene.remove(mesh);geo.dispose();paint.dispose()}
  };
}
export function inkTrail(scene){
  const road=inkRoad(scene);
  // One transparent batch for the aura, the three curls of smoke and their
  // fading echoes. Use world positions so the tail bends around corners.
  const geo=new T.SphereGeometry(1,12,9),capacity=200;
  const tint=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4);
  geo.setAttribute('tint',tint);
  const paint=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec4 tint;
      varying vec4 dye;
      varying vec3 n,eye;
      void main(){
        vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
        mat3 m=mat3(instanceMatrix);
        vec3 scale2=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
        n=normalMatrix*m*(normal/max(scale2,vec3(.000001)));
        eye=-p.xyz;
        dye=tint;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec4 dye;
      varying vec3 n,eye;
      void main(){
        float fade=max(0.,dot(normalize(n),normalize(eye)));
        gl_FragColor=vec4(dye.rgb,dye.a*fade*fade*fade);
        #include <colorspace_fragment>
      }`
  });
  const cloud=new T.InstancedMesh(geo,paint,capacity);
  cloud.count=0;cloud.frustumCulled=false;cloud.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene.add(cloud);
  const matrix=new T.Matrix4(),history=[],p=v(),offset=v(),side=v(),axis=v();
  const dark=new T.Color(0x150c26),violet=new T.Color(0x664096),mist=new T.Color(0xc4a4ff);
  let time=0,owner=null;
  const zero=v(),size=v(),right=v(1,0,0);
  const mark=new T.Group(),glow=new T.MeshBasicMaterial({color:0xc491ff,transparent:true,depthWrite:false,side:T.DoubleSide});
  const pool=new T.Mesh(new T.CircleGeometry(.65,32),new T.MeshBasicMaterial({
    color:0x38135d,transparent:true,opacity:.64,depthWrite:false,side:T.DoubleSide}));
  const rim=new T.RingGeometry(.64,.7,32,1,0,2.53);
  pool.rotation.x=-Math.PI/2;mark.add(pool);
  for(const a of [0,Math.PI]){
    const arc=new T.Mesh(rim,glow);
    arc.rotation.set(-Math.PI/2,0,a);mark.add(arc);
  }
  mark.visible=false;scene.add(mark);
  function highlight(spot,sign=1,hidden=false){
    mark.visible=!!spot;
    if(!spot)return;
    mark.position.copy(spot.p);mark.position.y+=.084*sign;
    mark.rotation.y=time*2.4;mark.scale.setScalar((hidden?1:1.16)+.09*Math.sin(time*5));
    glow.opacity=.8+.2*Math.sin(time*5);
  }
  function puff(center,r,c,alpha,along=null,length=r){
    if(along)matrix.identity().lookAt(along,zero,Math.abs(along.y)>.99?right:up).scale(size.set(r,r,length));
    else matrix.makeScale(r,r,r);
    matrix.setPosition(center);
    tint.setXYZW(cloud.count,c.r,c.g,c.b,alpha);
    cloud.setMatrixAt(cloud.count++,matrix);
  }
  return {highlight,update(b,dt){
    time+=dt;phantom.uniforms.time.value=time;road.draw(b?.crossing,dt);
    const active=(b?.shading||b?.crossing)&&!b.host&&b.root.visible;
    cloud.count=0;
    if(active){
      const n=b.cling?.n||axis.set(0,b.sign,0);
      p.copy(b.p).addScaledVector(n,.48);
      if(owner!==b||history.length&&history[0].p.distanceToSquared(p)>4)history.length=0;
      owner=b;
      if(!history.length||p.distanceToSquared(history[0].p)>.01)
        history.unshift({p:p.clone(),n:n.clone(),time});
    }
    while(history.length&&time-history.at(-1).time>.3)history.pop();
    if(!history.length)return;
    const lengthLimit=b?.crossing?8.4:3.6;
    let distance=0,sample=.1;
    for(let i=1;i<history.length&&sample<lengthLimit;i++){
      const a=history[i-1],z=history[i],length=a.p.distanceTo(z.p);
      axis.subVectors(z.p,a.p).normalize();
      side.crossVectors(a.n,axis);
      if(side.lengthSq()<.001)side.set(1,0,0);
      side.normalize();
      // Sample at a fixed spacing, even when the frame rate changes.
      while(sample<=distance+length&&sample<lengthLimit){
        const t=(sample-distance)/length,u=sample/lengthLimit;
        const age=time-a.time+t*(a.time-z.time);
        const life=(1-u)*clamp(1-age/.3,0,1);
        const wave=sample*2.4-time*5;
        p.lerpVectors(a.p,z.p,t).addScaledVector(a.n,.13*u*Math.sin(wave));
        puff(p,.15+.33*life,dark,.42*life);
        for(const sign of [-1,1]){
          const phase=wave+sign*.9;
          offset.copy(p).addScaledVector(side,sign*(.38+.14*Math.sin(phase))*Math.sqrt(1-u))
            .addScaledVector(a.n,.1+sign*.19*Math.cos(phase)+u*.3);
          puff(offset,.1+.16*life,violet,.22*life);
          offset.addScaledVector(side,sign*.085);
          puff(offset,.006+.029*life,mist,.74*life,axis,.18);
        }
        sample+=lengthLimit/36;
      }
      distance+=length;
    }
    if(active){
      const n=b.cling?.n||axis.set(0,b.sign,0);
      p.copy(b.p).addScaledVector(n,.48);
      puff(p,.79+.045*Math.sin(time*5),violet,.17);
      for(let i=0;i<14;i++){
        const k=(time*.85+i/14)%1,a=i*2.4+time*1.5;
        offset.set(.48*Math.cos(a),.96*k-.36,.48*Math.sin(a)).applyQuaternion(b.root.quaternion).add(p);
        puff(offset,.036*Math.sin(k*Math.PI),i%3?violet:mist,.76*(1-k),n,.1);
      }
    }
    cloud.instanceMatrix.needsUpdate=tint.needsUpdate=true;
  },dispose(){
    road.dispose();scene.remove(cloud,mark);geo.dispose();paint.dispose();cloud.dispose();
    pool.geometry.dispose();pool.material.dispose();rim.dispose();glow.dispose();
  }};
}
