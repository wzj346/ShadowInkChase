import {MAX_AIM} from './metal.js';
import * as T from 'three';
import {v,clamp,floors,ground,heightAt,pushOut} from './terrain.js';

// Intersect the actual walking planes, including the grade of each bridge.
// Scenery meshes include foliage, water and facades, which cannot support a landing.
function clear(p,sign){
  const test=p.clone();pushOut(test,sign);
  return test.distanceToSquared(p)<.0001;
}
export function landing(ray,actor,cut=0){
  const {origin:o,direction:d}=ray;
  let best=null;
  for(const s of floors){
    if(s.sign!==actor.sign)continue;
    let height=s.p?.y,slope=0;
    if(!s.r){
      const k=(s.b.y-s.a.y)/s.len;
      height=s.a.y+((o.x-s.a.x)*s.ux+(o.z-s.a.z)*s.uz)*k;
      slope=(d.x*s.ux+d.z*s.uz)*k;
    }
    if(Math.abs(d.y-slope)<1e-6)continue;
    const distance=(height-o.y)/(d.y-slope);
    if(distance<=0||distance>MAX_AIM||best&&distance>=best.distance)continue;
    const p=ray.at(distance,v());
    if(cut&&p.y>cut||heightAt(s,p.x,p.z,-.18)===null||p.distanceTo(actor.p)<1.2)continue;
    if(!clear(p,actor.sign))continue;
    best={p,distance,name:s.name};
  }
  return best;
}

// Only the current traveller can return. No waypoints are written to a save.
export function createInkSeal(scene,burst){
  const seal=new T.Group();
  const ink=new T.MeshBasicMaterial({color:0x1b2828,transparent:true,depthWrite:false});
  const dot=new T.CircleGeometry(1,24);
  for(let i=0;i<17;i++){
    const mark=new T.Mesh(dot,ink),a=i*2.4,r=i?.43+(i%5)*.08:0;
    mark.position.set(r*Math.cos(a),0,r*Math.sin(a));
    mark.rotation.x=-Math.PI/2;
    mark.scale.setScalar(i?.035+(i%4)*.035:.54);
    seal.add(mark);
  }
  const vermilion=new T.Mesh(new T.RingGeometry(.25,.31,4),new T.MeshBasicMaterial({color:0xb74832}));
  vermilion.rotation.x=-Math.PI/2;vermilion.position.y=.012;seal.add(vermilion);
  scene.add(seal);seal.visible=false;
  let mark=null;
  function clearMark(){mark=null;seal.visible=false}
  function teleport(b,to){
    burst(b.p,0x233130,20);
    b.p.copy(to);b.safe=to.clone();b.vel.set(0,0,0);
    b.floor=true;b.cool=0;b.cast=.34;b.squish=.28;
    burst(b.p,0x273937,18);
  }
  function cross(b,spot){
    if(b.d.gift!=='缩地'||!spot||!clear(spot.p,b.sign))return false;
    const source=ground(b.p,b.sign,.32);
    clearMark();
    if(source){
      const p=b.p.clone().setY(source.y);
      mark={b,p,life:8,sign:b.sign};
      seal.position.copy(p);seal.position.y+=b.sign*.07;
      seal.rotation.z=b.sign===1?0:Math.PI;seal.visible=true;
    }
    teleport(b,spot.p);
    return true;
  }
  function back(b){
    if(!mark||mark.b!==b)return false;
    b.sign=mark.sign;teleport(b,mark.p);clearMark();return true;
  }
  function tick(b,dt){
    if(!mark)return;
    if(b!==mark.b||b.mode!=='player'||(mark.life-=dt)<=0){clearMark();return}
    ink.opacity=Math.min(.87,mark.life);
    seal.scale.setScalar(Math.min(1,mark.life*2));
  }
  return {cross,back,tick,clearMark,get remaining(){return mark?.life||0},
    dispose(){scene.remove(seal);ink.dispose();dot.dispose();vermilion.material.dispose();vermilion.geometry.dispose()}};
}
