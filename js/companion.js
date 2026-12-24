import * as T from 'three';
import {model} from './flock.js';
import {blush} from './shadow.js';
import {v} from './terrain.js';

// The travelling companion: a real flock member in follow mode, dressed in pink.
export function createCompanion(scene,map){
  const shade=new T.MeshBasicMaterial({color:0x231b24,map,transparent:true,opacity:.65,depthWrite:false});
  const pet=model(scene,shade,{gift:'普通'},0);
  const {root,body,ball,eyes,shadow,bodyParts}=pet;
  root.name='桃花伴侣';root.visible=shadow.visible=false;
  root.scale.multiplyScalar(.94);
  // Keep the original ink material. Tint only the grazing highlights.
  const ink=ball.material.clone(),baseCompile=ball.material.onBeforeCompile,baseKey=ball.material.customProgramCacheKey();
  ink.onBeforeCompile=shader=>{
    baseCompile.call(ink,shader);
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float edge = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),2.1);
      float key = smoothstep(-.65,.85,dot(normal,normalize(vec3(-.6,.85,.2))));
      outgoingLight += vec3(.62,.21,.27)*edge*(.16+.84*key);
      #include <opaque_fragment>`);
  };
  ink.customProgramCacheKey=()=>baseKey+'|peach';
  for(const part of bodyParts)part.material=ink;
  const flower=new T.Group();
  flower.position.set(.227,.746,.034);
  flower.rotation.set(.32,0,-.54);
  body.add(flower);
  const sphere=new T.SphereGeometry(1,10,8);
  function bead(parent,color,x,y,z,w,h,d){
    const m=new T.Mesh(sphere,new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.31,roughness:.86}));
    m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m;
  }
  for(let i=0;i<5;i++){
    const a=i*Math.PI*.4;
    const petal=bead(flower,i%2?0xffbdba:0xf5939e,.085*Math.sin(a),.022,.085*Math.cos(a),.06,.04,.086);
    petal.rotation.y=a;
  }
  bead(flower,0xffbf62,0,.061,0,.052,.043,.052);
  const up=v(0,1,0);
  function bind(flock){flock.adopt(pet)}
  // Set participation before physics so a hidden companion cannot move,
  // join a dance or leave a shadow in the first-person view.
  function follow(player){
    pet.leader=player?.host||player||null;
    pet.distant=!pet.leader;
    if(pet.distant){
      root.visible=shadow.visible=false;
      pet.circle=null;
      pet.warp=true;
    }
  }
  function update(t,reduced=false){
    if(pet.distant)return;
    blush.uniforms.time.value=t;
    for(const part of bodyParts)part.material=pet.shading?blush:ink;
    if(pet.wall)root.quaternion.setFromUnitVectors(up,pet.wall);
    if(pet.shading){
      body.scale.set(1.05,1.06+.045*Math.sin(t*5+pet.phase),1.05);
      body.position.y=.07+.028*Math.sin(t*6+pet.phase);
      if(pet.shadowDir)body.rotation.y=Math.atan2(pet.shadowDir.x*pet.sign,pet.shadowDir.z);
      shadow.visible=false;
      return;
    }
    if(reduced)body.position.y=0;
    flower.rotation.z=-.54+.09*(body.position.y/.16);
  }
  return {root,shadow,pet,bind,follow,update};
}
