import {blinkPoint,recover,relocate} from './space.js';
import {createWater} from './water.js';
import {sea,limitX,limitZ,landY} from './frontier.js';
import {shadowStep,inkTrail,phantom,crossStep,followShadow} from './shadow.js';
import {createInkSeal} from './sight.js';
import {createWind} from './wind.js';
import {createMetal} from './metal.js';
import {speedFor} from './speed.js';
import {inkKit,beginInkPose,clearInkPose,legacyArt} from './ink-gel.js';
import * as T from 'three';
import {nodes,decks,regions,spring,springs,crossings,route,nearest,ground,pushOut,sweepMove,clamp,v} from './terrain.js';
import {state,commit,uid} from './store.js';
import * as audio from './audio.js';

const rand=Math.random,any=arr=>arr[Math.floor(rand()*arr.length)],pi=Math.PI;
const gifts=['御金','御风','御水','普通','遁影','普通','空间','普通'];
const colors={'御金':0xffb845,'御风':0x75dfac,'御水':0x4ecde8,'遁影':0xc695ff,'空间':0xfe8352,'普通':0xffefce};
const start=['tea','tea','home','tea','out','step','tree','home','hall','tower','cave','well','gate','gate','under','west','step','tea','home','out','north','tree','cave','under'];
export const powerKeys={'御金':'踏金连跳','御水':'水球连跳','遁影':'化影疾行','御风':'风爆 / 吹风','空间':'向前瞬移','普通':'呼朋引伴'};
export const giftGuide={
  御金:'空格踏金连跳，Q 定向弹射，长按蓄力。连续借力逐级加速至 42 米/秒，空格可中断弹射。',
  御水:'Q 踏莲，长按连续跳。Shift 穿流，C 下坠或下潜，水下按 Shift + 空格冲出水面，靠近瀑布按空格逆游。',
  遁影:'按住 Q 化影，Shift 疾影，迎墙攀爬，桥面或亭顶按 C 翻至下方，左键影跃，空格脱离。R 附影借用伙伴天赋 10 秒，再按脱离。',
  御风:'F 起降，空格升、C 降，Shift 高速飞行，向下加速俯冲。Q 定向风冲，3 秒恢复。',
  空间:'轻按 Q 定向短闪，连续使用距离递减。长按瞄准，滚轮调距离，蓄满松开跨越，右键取消。R 设锚，再按返回，长按清除。锚点持续 30 秒，有效范围 400 米，缩地术蓄满 2 秒最远 400 米。',
  普通:'在空地上招呼附近的伙伴。它们会围成一圈，接着蹦起来。'
};
export function travelSpeed(b,fast){
  return speedFor(b,fast,sea);
}
const sphere=new T.SphereGeometry(1,20,14),eyeGeo=new T.SphereGeometry(1,10,8);
const bodyGeo=new T.SphereGeometry(1,24,18),earGeo=new T.SphereGeometry(1,16,12);
for(let i=0;i<earGeo.attributes.position.count;i++){
  const p=earGeo.attributes.position,y=p.getY(i),width=.82-y*.42;
  p.setX(i,p.getX(i)*width);p.setZ(i,p.getZ(i)*width);
}
earGeo.computeVertexNormals();
const plate=new T.BoxGeometry(1,1,1),ring=new T.TorusGeometry(1,.027,6,36);
const bodyRadius=.43,bodyHeight=.408,bodyY=.39,eyeX=.172,eyeY=.444,bodySquash=.95;
function eyeSurface(width,height,y,lift){
  const positions=[],indices=[],segments=48,rings=6;
  for(let ring=0;ring<=rings;ring++){
    for(let j=0;j<segments;j++){
      const a=j/segments*pi*2,r=ring/rings,x=width*r*Math.cos(a),dy=y+height*r*Math.sin(a);
      const surface=bodyRadius*Math.sqrt(Math.max(0,1-((eyeX+x)/bodyRadius)**2-((eyeY+dy-bodyY)/bodyHeight)**2));
      positions.push(x,dy,surface+lift);
    }
  }
  for(let j=0;j<segments;j++)indices.push(j,segments+j,segments+(j+1)%segments);
  for(let ring=1;ring<rings;ring++)for(let j=0;j<segments;j++){
    const a=ring*segments+j,b=ring*segments+(j+1)%segments,c=(ring+1)*segments+j,d=(ring+1)*segments+(j+1)%segments;
    indices.push(a,c,b,b,c,d);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setIndex(indices);return geo;
}
const legacyInk=new T.MeshStandardMaterial({color:0x171d24,roughness:.48,metalness:.12});
const ink=new T.MeshStandardMaterial({color:0x263347,roughness:1,metalness:0});
ink.name='原生哑光';
ink.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float facingEye=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    float rim=smoothstep(.48,.96,1.-facingEye);
    float sky=smoothstep(-.6,.87,inverseTransformDirection(normal,viewMatrix).y);
    outgoingLight=diffuseColor.rgb*(.22+sky*.17)+reflectedLight.directDiffuse*.68+
      reflectedLight.indirectDiffuse*.56+vec3(.056,.095,.121)*rim*(.19+.81*sky);
    #include <opaque_fragment>
  `);
};
const skinDefinitions=[
  {id:'plain',name:'原生哑光',note:'原生墨蓝 · 柔和天光',color:0x263347,accent:0x60778a},
  {id:'pine',name:'松烟',note:'松烟灰墨 · 全无反射 · 桃花柔光',color:0x303b3a,accent:0xe2a0a6,rim:0xe2a0a6,roughness:1,metalness:0,matte:true,tone:.04,grain:.012,roughVariation:.025,glow:.36},
  {id:'jade',name:'墨玉',note:'深墨玉色 · 玉瓷微光 · 桃花柔光',color:0x314b40,accent:0xe2a0a6,rim:0xe2a0a6,roughness:.32,metalness:0,clearcoat:.38,clearcoatRoughness:.34,tone:.035,roughVariation:.018,glow:.24}
];
const cssColor=n=>'#'+n.toString(16).padStart(6,'0');
export const skinOptions=skinDefinitions.map(({id,name,note,color,accent})=>({id,name,note,color:cssColor(color),accent:cssColor(accent)}));
const heroMaterials={plain:ink};
for(const def of skinDefinitions.slice(1)){
  const material=def.matte?new T.MeshStandardMaterial({color:def.color,roughness:1,metalness:0}):new T.MeshPhysicalMaterial({
    color:def.color,roughness:def.roughness,metalness:0,
    clearcoat:def.clearcoat,clearcoatRoughness:def.clearcoatRoughness
  });
  material.name=def.name;
  material.onBeforeCompile=shader=>{
    shader.uniforms.heroRim={value:new T.Color(def.rim)};
    shader.uniforms.heroTone={value:def.tone};
    shader.uniforms.heroGrain={value:def.grain||0};
    shader.uniforms.heroRough={value:def.roughVariation};
    shader.uniforms.heroMatte={value:def.matte?1:0};
    shader.uniforms.heroGlow={value:def.glow};
    shader.vertexShader=shader.vertexShader.replace('#include <common>',`
      #include <common>
      varying vec3 vHeroPos;
    `).replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vHeroPos=position;
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`
      #include <common>
      varying vec3 vHeroPos;
      uniform vec3 heroRim;
      uniform float heroTone;
      uniform float heroGrain;
      uniform float heroRough;
      uniform float heroMatte;
      uniform float heroGlow;
      float heroHash(float n){return fract(sin(n)*43758.5453123);}
      float heroNoise(vec3 x){
        vec3 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);
        float n=p.x+p.y*57.+p.z*113.;
        return mix(mix(mix(heroHash(n),heroHash(n+1.),f.x),mix(heroHash(n+57.),heroHash(n+58.),f.x),f.y),
          mix(mix(heroHash(n+113.),heroHash(n+114.),f.x),mix(heroHash(n+170.),heroHash(n+171.),f.x),f.y),f.z);
      }
    `).replace('#include <color_fragment>',`
      #include <color_fragment>
      float tone=heroNoise(vHeroPos*4.2)*.65+heroNoise(vHeroPos*9.1)*.35;
      float grain=heroNoise(vHeroPos*72.);
      diffuseColor.rgb*=1.+(tone-.5)*heroTone+(grain-.5)*heroGrain;
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+(heroNoise(vHeroPos*18.)-.5)*heroRough,.08,1.);
    `).replace('#include <opaque_fragment>',`
      float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge=pow(1.-facing,2.1);
      float key=smoothstep(-.65,.85,dot(normal,normalize(vec3(-.6,.85,.2))));
      float sky=smoothstep(-.6,.87,inverseTransformDirection(normal,viewMatrix).y);
      if(heroMatte>.5)outgoingLight=diffuseColor.rgb*(.28+sky*.12)+
        reflectedLight.directDiffuse*.7+reflectedLight.indirectDiffuse*.58;
      outgoingLight+=heroRim*edge*(.16+.84*key)*heroGlow;
      #include <opaque_fragment>
    `);
  };
  material.customProgramCacheKey=()=> 'huimo-hero-skins-v3';
  heroMaterials[def.id]=material;
}
const side=legacyArt?T.FrontSide:T.DoubleSide;
const white=new T.MeshBasicMaterial({color:0xfffbea,side}),pupil=new T.MeshBasicMaterial({color:0x18171c,side});
const whiteGeo=legacyArt?eyeGeo:eyeSurface(.116,.15,0,.0025),pupilGeo=legacyArt?eyeGeo:eyeSurface(.076,.114,.003,.005);
const metal=new T.MeshStandardMaterial({color:0x526472,metalness:.32,roughness:.25});
const mats={};
function plain(c){return mats[c]??=new T.MeshBasicMaterial({color:c})}
function mesh(parent,geo,mat,x,y,z,w=1,h=w,d=w){
  const obj=new T.Mesh(geo,mat);obj.position.set(x,y,z);obj.scale.set(w,h,d);parent.add(obj);return obj;
}
function data(i){
  return {id:uid(),name:'',gift:gifts[i%gifts.length],personality:{curious:rand(),active:rand(),social:rand()},accessory:null,born:Date.now()};
}
// Residents live in their own neighbourhood. They are not deducted from the home slider.
const neighbourhoods=[...regions.map(row=>row[0]),'tree','gate','under','cave','west','hall','tower','turn'];
export const colonies=neighbourhoods.map(id=>{
  const d=decks.find(deck=>deck.id===id),small=d.r<4;
  const center=d.p.clone();
  if(id==='cave')center.z+=2;
  if(id==='gate'||id==='under')center.z+=.74;
  if(id==='pool')center.z+=4;
  if(id==='temple'||id==='east')center.z+=3;
  if(id==='falls')center.x-=3.5;
  const r=small?d.r*.76:id==='pool'?7:id==='cave'?4.5:Math.min(d.r*.73,8.5);
  return {id,center,r,count:small?Math.max(3,Math.floor(d.r*2)):id==='cave'?12:24,sign:d.sign};
});
function prepare(s){
  s.blobs??=[];
  s.residents??={};

  s.settings.population=clamp(Math.round(s.settings.population||Math.max(s.blobs.length,24)),12,60);
  while(s.blobs.length<s.settings.population)s.blobs.push(data(s.blobs.length));
  s.blobs.forEach((b,i)=>{
    if(b.gift==='缩地')b.gift='空间';
    b.gift??=gifts[i%gifts.length];b.personality??=data(i).personality;
    // Preserve old saves. New social ties live only on the actors.
  });
}
function look(b,dir){
  if(Math.hypot(dir.x,dir.z)>.01)b.facing=Math.atan2(dir.x*b.sign,dir.z);
}
export function model(scene,shadowMat,d,i){
  const root=new T.Group(),body=new T.Group(),magic=new T.Group();
  if(!legacyArt)root.scale.y=bodySquash;
  root.add(body,magic);scene.add(root);
  const base=legacyArt?legacyInk:ink;
  const ball=mesh(body,legacyArt?sphere:bodyGeo,base,0,bodyY,0,bodyRadius,bodyHeight,bodyRadius),ears=[];
  if(!legacyArt)for(const side of [-1,1]){
    const ear=mesh(body,earGeo,base,side*.225,.724,.005,.14,.15,.085);
    ear.rotation.z=-side*.24;ears.push(ear);
  }
  const eyes=[];
  for(const side of [-1,1]){
    const eye=new T.Group();
    if(legacyArt){
      eye.position.set(side*.163,.462,.387);eye.rotation.y=side*.32;
      body.add(eye);
      mesh(eye,eyeGeo,white,0,0,0,.095,.111,.046);
      mesh(eye,eyeGeo,pupil,0,-.001,.033,.046,.068,.024);
      mesh(eye,eyeGeo,white,-.018,.028,.055,.014);
    }else{
      eye.position.set(side*eyeX,eyeY,0);eye.scale.x=side;
      body.add(eye);
      mesh(eye,whiteGeo,white,0,0,0);
      mesh(eye,pupilGeo,pupil,0,0,0);
    }
    eyes.push(eye);
  }
  const color=colors[d.gift];
  if(d.gift!=='普通')mesh(body,eyeGeo,plain(color),0,.635,.345,.039,.052,.026);
  if(d.gift==='御金'){
    for(let k=0;k<6;k++){
      const panel=new T.Group();magic.add(panel);
      mesh(panel,plate,metal,0,0,0,.28,.055,.76);
      for(const side of [-1,1])mesh(panel,plate,plain(0xffda80),0,.005,.335*side,.29,.062,.026);
      mesh(panel,plate,plain(0xe7eced),.126,0,0,.026,.058,.76);
    }
  }else if(d.gift==='御水'){
    mesh(magic,sphere,new T.MeshBasicMaterial({color,transparent:true,opacity:.29,depthWrite:false}),0,.38,0,.76);
    mesh(magic,ring,plain(0xa1f3ff),0,.38,0,.76);
  }else{
    for(let i=0;i<3;i++)mesh(magic,ring,plain(color),0,0,0,.6);
  }
  magic.visible=false;
  const shadow=mesh(scene,new T.PlaneGeometry(1.75,1.75),shadowMat,0,0,0);
  const home=nodes[start[i%start.length]];
  const b={root,body,magic,ball,ears,eyes,shadow,bodyParts:[ball,...ears],d,i,p:root.position,sign:home===nodes.under?-1:1,
    vel:v(),facing:rand()*2-1,phase:rand()*6,blink:rand()*4,squish:0,task:'闲逛',delay:rand()*2,
    path:[],cast:0,cool:0,waterJumps:0,chainWater:false,trail:0,mode:'idle',floor:true,springTime:0,home,from:null,hop:null};
  b.p.copy(home.p).add(v((rand()-.5)*1.84,0,(rand()-.5)*1.68));
  if(home===nodes.out)b.p.copy(home.p).add(v(.9,0,-.3));
  if(!i)b.p.set(.5,0,4.2);
  if(i===1)b.p.set(1.7,0,4);
  if(i===2)b.p.set(-.46,0,4.5);
  if(i===16)b.p.copy(spring);
  ball.userData.blob=b;
  dress(b);return b;
}
export function dress(b){
  if(b.cap)b.body.remove(b.cap);
  const c=b.d.accessory;
  if(c==='朱砂点')b.cap=mesh(b.body,eyeGeo,plain(0xf64820),0,.74,.24,.083);
  if(c==='竹叶'){
    b.cap=mesh(b.body,eyeGeo,plain(0x73ac43),.08,.88,0,.198,.07,.09);b.cap.rotation.z=.55;
  }
  if(c==='黛青纹'){
    b.cap=mesh(b.body,ring,plain(0x53c6ba),0,.312,0,.443);b.cap.rotation.x=1.48;b.cap.scale.z=1.5;
  }
}
// Foot coordinates stay on the walking surface. On a steep face the uphill
// side of a round body needs more clearance than its central contact point.
const rim=Array.from({length:12},(_,i)=>[.38*Math.cos(i*pi/6),.38*Math.sin(i*pi/6)]);
function slopeLift(p){
  let lift=0;
  for(const [dx,dz] of rim)lift=Math.max(lift,landY(p.x+dx,p.z+dz)-p.y-.2);
  return lift;
}
function animate(b,t,dt,selected,kit,low){
  if(kit)beginInkPose(b);
  // Discard last frame's cosmetic sidestep before posing or cloning a model.
  b.body.position.x=b.body.position.z=b.magic.position.x=b.magic.position.z=0;
  const speed=1-Math.exp(-dt*12),walk=b.vel.lengthSq()>.02&&b.floor;
  if(b.cling)b.root.quaternion.setFromUnitVectors(v(0,1,0),b.cling.n);
  else b.root.rotation.set(0,0,b.sign<0||b.ceiling?pi:0);
  b.body.rotation.y+=Math.atan2(Math.sin(b.facing-b.body.rotation.y),Math.cos(b.facing-b.body.rotation.y))*speed;
  b.squish*=Math.exp(-dt*8);b.blink-=dt;
  const sleep=b.task==='打盹'||b.task==='挤着睡',shade=b.d.gift==='遁影'&&b.cast>0;
  if(b.blink<-.14)b.blink=2+rand()*4;
  const sq=b.squish+(sleep?.3:0)+Math.sin(t*3+b.phase)*.038+(walk?Math.sin(t*17)*.085:0);
  b.body.scale.set(1+sq*.42,Math.max(.17,1-sq),1+sq*.42);
  b.body.position.y=walk?Math.abs(Math.sin(t*9))*.16:0;
  if(b.d.gift==='御风'){
    b.body.rotation.order='YXZ';
    const drift=t*3.1+b.phase,air=b.fly?1:0;
    const lateral=b.vel.x*b.sign*Math.cos(b.facing)-b.vel.z*Math.sin(b.facing);
    const ahead=b.vel.x*b.sign*Math.sin(b.facing)+b.vel.z*Math.cos(b.facing);
    const lean=clamp(ahead*.027-b.sign*b.vel.y*.016,-.46,.46);
    const bank=clamp(lateral*.04+(b.bank||0),-.54,.54);
    b.body.rotation.x+=(air*(lean+.074*Math.sin(drift))-b.body.rotation.x)*speed;
    b.body.rotation.z+=(air*(.12*Math.sin(drift*.73)-bank)-b.body.rotation.z)*speed;
    if(b.fly)b.body.position.y=.21+.15*Math.sin(drift)+.038*Math.sin(drift*2.3);
  }
  if(b.mode==='bubble'){
    // The actor's origin is at its feet. Roll around the centre of the
    // ink ball so the face stays inside the drifting bubble at any yaw.
    b.body.position.set(0,-.39*b.body.scale.y,0).applyQuaternion(b.body.quaternion);
    b.body.position.y+=.39;
  }
  if(b.flowing||b.climbing){
    b.body.scale.set(1.03,b.climbing?1.28:b.floor?.45:.68,b.climbing?.78:1.51);
    b.body.position.y=b.floor?-.03:.09;
  }
  b.eyes.forEach(e=>e.scale.y=sleep||b.blink<0?.09:1);
  if(!b.pet){
    const material=shade?phantom:legacyArt?legacyInk:b.mode==='player'?(heroMaterials[state.settings.skin]||ink):ink;
    for(const part of b.bodyParts)part.material=material;
  }
  if(b.d.gift==='遁影'){
    if(shade){
      b.body.scale.set(1.05,1.06+.045*Math.sin(t*5+b.phase),1.05);
      b.body.position.y=.07+.028*Math.sin(t*6+b.phase);
      if(b.shadowDir)b.body.rotation.y=Math.atan2(b.shadowDir.x*b.sign,b.shadowDir.z);
    }
  }
  b.lift=(selected||b.pet)&&b.sign>0&&!b.cling?slopeLift(b.p):0;
  b.body.position.y+=b.lift;
  kit?.paint(b,t,dt,low,shade);
  b.magic.position.y=b.lift;
  b.brace=Math.max(0,(b.brace||0)-dt);
  b.magic.visible=!shade&&(b.cast>0||b.mode==='player'&&b.d.gift==='御金');
  if(b.magic.visible){
    b.magic.children.forEach((el,i)=>{
      const a=t*3+i*pi/3;
      if(b.d.gift==='御金'){
        const press=T.MathUtils.smoothstep(b.brace,.02,.32);
        const radius=.73-.39*press;
        const y=(.48+Math.sin(a*2+t*.51)*.25)*(1-press)+.032*press;
        el.position.set(Math.sin(a)*radius,y,Math.cos(a)*radius);
        el.rotation.set(1.22*(1-press),a,.24*Math.cos(a)*(1-press),'YXZ');
        el.scale.set(.57+.57*press,.57+.85*press,.57+.19*press);
      }else if(b.d.gift!=='御水'){
        const k=(t*1.2+i/3)%1;
        el.rotation.set(pi/2+.14*Math.sin(a),0,a);
        el.position.y=k*1.18;el.scale.setScalar(.34+k*.66);
      }
    });
    b.magic.rotation.y=0;
  }
  const floor=ground(b.p,b.sign,.08);
  b.shadow.visible=!shade&&!!floor&&Math.abs(b.p.y-floor.y)<5;
  if(floor){
    b.shadow.position.set(b.p.x,floor.y+.055*b.sign,b.p.z);
    b.shadow.rotation.x=-pi*.5*b.sign;
    b.shadow.scale.setScalar((selected?1.2:1)/(1+Math.abs(b.p.y-floor.y)*.27));
  }
}
function stop(b){
  clearInkPose(b);
  b.chain=b.windCd=b.metalChain=b.chainLeft=0;b.windRush=b.launch=null;
  b.path.length=0;b.goal=null;b.watch=null;b.pair=null;b.hop=null;b.vel.set(0,0,0);b.fly=false;
  b.swim=b.boat=false;b.dive=0;
  b.boosting=b.metalJump=b.flowHeld=b.flowing=false;b.jet=0;b.climbing=null;
  b.body.position.set(0,0,0);b.brace=b.bank=0;b.body.rotation.x=b.body.rotation.z=0;
  b.waterJumps=0;b.chainWater=false;b.trail=0;b.pursuing=false;
  b.ceiling=b.host=b.crossing=null;b.surge=false;b.shading=false;b.cling=null;b.kick=0;b.glide=b.shadowDir=null;
  b.aiming=false;b.cast=0;b.delay=.35;b.mode='idle';b.task='张望';
}
export function createFlock(scene,map){
  const kit=inkKit();
  const blobs=[],effects=[],items=[],towns=[];
  const trail=inkTrail(scene);
  const seal=createInkSeal(scene,burst);
  const water=createWater(scene,blobs,items,release,burst);
  const wind=createWind(scene,blobs,items,release);
  const metal=createMetal(scene,blobs,items,stop,release,burst);
  let family=0;
  // Eye pieces share two draw calls, even at 60 occupants.
  const eyeBatches=[{mat:white,geo:whiteGeo},{mat:pupil,geo:pupilGeo}].map(({mat,geo})=>{
    const batch=new T.InstancedMesh(geo,mat,(60+colonies.reduce((a,g)=>a+g.count,0))*4);batch.frustumCulled=false;
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(batch);return batch;
  });
  function syncEyes(){
    for(const batch of eyeBatches)batch.count=0;
    for(const b of blobs){
      if(!b.root.visible)continue;
      b.root.updateMatrixWorld();
      for(const eye of b.eyes)for(const piece of eye.children){
        const batch=eyeBatches[piece.material===white?0:1];
        batch.setMatrixAt(batch.count++,piece.matrixWorld);
        piece.visible=false;
      }
    }
    for(const batch of eyeBatches)batch.instanceMatrix.needsUpdate=true;
  }
  const shade=new T.MeshBasicMaterial({color:0x171a19,map,transparent:true,opacity:.73,depthWrite:false});
  const tau=pi*2;
  // One instanced flock for distant islands. Full actors only exist in nearby
  // neighbourhoods. Individual names and accessories stay with the address.
  const silhouetteGeo=legacyArt?new T.IcosahedronGeometry(.416,0):bodyGeo.clone().scale(.416,.408*bodySquash,.416);
  const silhouettes=new T.InstancedMesh(silhouetteGeo,legacyArt?legacyInk:ink,regions.length*60);
  silhouettes.frustumCulled=false;silhouettes.instanceMatrix.setUsage(T.DynamicDrawUsage);
  silhouettes.count=0;scene.add(silhouettes);
  const stamp=new T.Matrix4();
  const reserve=new Map();
  let lastLOD=-1,previousTarget=v(999,999,999);
  function remove(b){
    water.pop(b,false);
    if(b.riding)metal.unload(b);
    scene.remove(b.root,b.shadow);
    const index=blobs.indexOf(b);if(index>=0)blobs.splice(index,1);
    if(b.pair?.pair===b)release(b.pair);
    stop(b);
    if(b.local){
      const pool=reserve.get(b.d.gift)??[];
      reserve.set(b.d.gift,pool);
      if(pool.length<20){pool.push(b);return}
    }
    b.shadow.geometry.dispose();
    if(b.d.gift==='御水')b.magic.children[0].material.dispose();
  }
  function settle(b){
    stop(b);
    const g=b.local;
    b.sign=g.sign;b.floor=true;b.safe=g.center;b.p.copy(g.spawns[b.slot]);
    b.facing=rand()*1.8-.9;b.delay=.15+rand()*.85;b.task='玩耍';
    b.visitPoint=null;b.distant=false;b.cool=0;b.springTime=0;b.squish=0;b.root.visible=true;
    b.pokes=[];b.body.rotation.y=b.facing;b.root.rotation.z=b.sign<0?pi:0;
  }
  function resident(town,slot){
    const group=town.group,records=state.residents[group.id]??=[];
    const d=records[slot]??=data(slot+group.id.length);
    if(d.gift==='缩地')d.gift='空间';
    const b=reserve.get(d.gift)?.pop()||model(scene,shade,d,slot);
    b.d=d;b.i=slot;b.local=group;b.slot=slot;
    if(!b.root.parent){scene.add(b.root,b.shadow);dress(b)}
    settle(b);blobs.push(b);return b;
  }
  function resizeTown(town,count){
    while(town.members.length>count)remove(town.members.pop());
    while(town.members.length<count)town.members.push(resident(town,town.members.length));
  }
  for(const spec of colonies){
    const group={...spec,spawns:[]};
    const remote=!!nodes[group.id].remote;
    const town={group,members:[],next:0,offset:rand()*tau,remote,active:!remote};
    towns.push(town);
    for(let i=0;i<60;i++){
      const p=group.center.clone();
      if(remote||group.id==='cave'){
        // Loose circles of six. Leave the front of the stage open to the camera.
        const h=Math.floor(i/6),a=i*tau/6+.15*h;
        const [cx,cz]=[[-.52,.31],[.48,.43],[.11,-.36],[-.38,-.43],[.05,.03],
          [.64,-.34],[-.09,.71],[-.75,-.11],[.29,-.68],[.74,.12]][h];
        const radius=Math.min(1.23,group.r*.205);
        p.x+=cx*group.r+Math.cos(a)*radius;
        p.z+=cz*group.r+Math.sin(a)*radius;
        if(group.id==='town'){p.x+=(cx*3);p.z=group.center.z+cz*4.5+Math.sin(a)*1.07}
        if(group.id==='pool')p.z+=.9;
        if(group.id==='bamboo'&&p.distanceTo(group.center)>6.2)p.lerp(group.center,.28);
      }else{
        const a=tau*i/Math.max(3,spec.count);
        p.x+=Math.sin(a)*group.r*.65;p.z+=Math.cos(a)*group.r*.65;
      }
      group.spawns.push(p);
    }
  }
  function population(n){
    commit(s=>{if(n)s.settings.population=n;prepare(s)},{silent:true});
    while(family>state.settings.population)remove(blobs[--family]);
    while(family<state.settings.population){
      blobs.splice(family,0,model(scene,shade,state.blobs[family],family));family++;
    }
    for(const town of towns){
      if(town.remote)town.group.count=family;
      resizeTown(town,town.active?town.group.count:0);
    }
    lastLOD=-1;
  }
  population();
  function setDetail(target,focus,t,low){
    const moved=target.distanceToSquared(previousTarget)>.25;
    if(!moved&&t-lastLOD<(low?.22:.13))return;
    previousTarget.copy(target);lastLOD=t;silhouettes.count=0;
    let closest=null,dist=Infinity;
    for(const town of towns){
      if(!town.remote)continue;
      const d=town.group.center.distanceToSquared(target);
      if(d<dist){closest=town;dist=d}
    }
    for(const town of towns){
      const {group}=town;
      const d=group.center.distanceToSquared(target);
      const guest=town.members.some(b=>b.mode==='player'||b===focus?.host||b.mode==='bubble'||b.riding||b.visitPoint&&b.p.distanceToSquared(target)<28**2);
      const active=town.remote?
        (guest||town===closest&&dist<25**2||focus?.local===group||town.members.some(b=>b.mode==='held')):
        guest||d<(low?26:36)**2||focus?.local===group;
      if(town.active!==active){
        town.active=active;
        if(town.remote)resizeTown(town,active?group.count:0);
        if(active)town.next=0;
      }
      if(!town.remote||active||d>(low?53:85)**2)continue;
      for(let i=0;i<group.count;i++){
        const p=group.spawns[i],k=t*2+town.offset+i*1.63;
        const hop=i%3===0?Math.max(0,Math.sin(k*2))*.39:0;
        stamp.makeTranslation(p.x+.37*Math.sin(k),p.y+.4+hop,p.z+.34*Math.cos(k));
        silhouettes.setMatrixAt(silhouettes.count++,stamp);
      }
    }
    silhouettes.instanceMatrix.needsUpdate=true;
  }
  function localGames(t,target,focus,low){
    setDetail(target||nodes.tea.p,focus,t,low);
    for(const town of towns){
      const {members,group}=town;
      for(const b of members){
        b.distant=!town.active&&b.mode!=='player'&&b.mode!=='held'&&b.mode!=='air'&&b!==focus;
        if(b.distant)b.shadow.visible=false;
        if(b.visitPoint&&b!==focus&&b.p.distanceToSquared(target||nodes.tea.p)>28**2) b.visitPoint=null;
        if(!b.visitPoint&&b.mode==='idle'&&!b.hop&&b.p.distanceTo(group.center)>group.r+1.1)settle(b);
      }
      if(!town.active||t<town.next)continue;
      const firstVisit=!town.next;
      // Several simultaneous games instead of everybody gathering at one point.
      for(let i=0;i<members.length;i+=6){
        const free=members.slice(i,i+6).filter(b=>!b.visitPoint&&b.mode==='idle'&&!b.hop&&!b.goal);
        if(free.length<2)continue;
        // A wave passes through a group, with one or two joining a beat late.
        if(town.remote&&!firstVisit&&free.length>=3&&rand()<.34){
          free.forEach((b,k)=>{
            b.mode='wave';b.task='接力蹦';b.delay=2.6+k*.14;b.rest=b.p.clone();
            look(b,group.center.clone().sub(b.p));
          });
          continue;
        }
        const lead=free.shift();
        free.sort((a,b)=>a.p.distanceToSquared(lead.p)-b.p.distanceToSquared(lead.p));
        if(lead.p.distanceTo(free[0].p)<2.6){
          const kind=firstVisit?['叠罗汉','一起蹦','绕圈追','挤着睡'][(i/6)%4]:any(['叠罗汉','一起蹦','绕圈追','挤着睡']);
          pair(lead,free.shift(),kind);
        }
        if(free.length>1&&rand()<.62){
          const [a,b]=free;
          if(a.p.distanceTo(b.p)<2.25)pair(a,b,any(['叠罗汉','一起蹦','绕圈追']));
        }
      }
      if(town.remote&&(firstVisit||rand()<.45)){
        const p=group.spawns[Math.min(9,group.count-1)].clone();
        toy(p.add(v(0,1.2,0)));
      }
      town.next=t+3.8+rand()*2;
    }
  }
  function burst(p,c=0xffbd55,n=10){
    for(let i=0;i<n&&effects.length<80;i++){
      const m=mesh(scene,eyeGeo,plain(c),p.x,p.y+.31,p.z,.055+rand()*.045);
      effects.push({m,life:.55+rand()*.45,vel:v((rand()-.5)*4,rand()*3,(rand()-.5)*4)});
    }
  }
  function dispose(){
    kit?.dispose();
    water.dispose();trail.dispose();seal.dispose();wind.dispose();metal.dispose();
    for(const b of blobs){
      scene.remove(b.root,b.shadow);b.shadow.geometry.dispose();
      if(b.d.gift==='御水')b.magic.children[0].material.dispose();
    }
    for(const pool of reserve.values())for(const b of pool){
      b.shadow.geometry.dispose();
      if(b.d.gift==='御水')b.magic.children[0].material.dispose();
    }
    scene.remove(silhouettes);silhouettes.geometry.dispose();silhouettes.dispose();
    shade.dispose();
    for(const o of items)scene.remove(o.obj);
    for(const e of effects)scene.remove(e.m);
    for(const batch of eyeBatches){scene.remove(batch);batch.dispose()}
  }
  function release(b){
    if(b.pet)return;
    stop(b);b.floor=false;b.mode='air';b.task='落下';
  }
  function split(b){
    if(family>=60)return;
    const id=family;
    population(id+1);const child=blobs[id];
    child.p.copy(b.p);child.sign=b.sign;release(child);child.vel.set(2,4*b.sign,.7);
    burst(b.p);audio.pop();return child;
  }
  function jump(b,force=7.8){
    if(!b.floor)return;
    b.floor=false;b.vel.y=force*b.sign;b.squish=-.19;b.task='蹦跳';
  }
  function blinkTarget(b,dir,range){
    for(let r=range;r>.9;r-=.35){
      const pos=b.p.clone().addScaledVector(dir,r),g=ground(pos,b.sign,1);
      if(!g||Math.abs(g.y-pos.y)>=2.4)continue;
      pos.y=g.y;
      const open=pos.clone();pushOut(open,b.sign);
      if(open.distanceToSquared(pos)<.0001)return pos;
    }
    return null;
  }
  function gust(b,player){
    let friends=0,balls=0;
    if(player){b.cool=.55;b.cast=.45;wind.blast(b)}
    for(const other of blobs){
      if(other===b||other.distant||other.sign!==b.sign||other.p.distanceTo(b.p)>4.2)continue;
      if(other.mode!=='idle'&&!(player&&['air','wave','base','pair','follow'].includes(other.mode)))continue;
      release(other);
      other.vel.copy(other.p).sub(b.p).setY(0).multiplyScalar(player?.38:1.2);
      other.vel.y=(player?9:7)*b.sign;other.task='乘风';friends++;
    }
    if(player)for(const o of items){
      const p=o.obj.position;
      if(o.worry||o.riding||o.sign!==b.sign||p.distanceTo(b.p)>5)continue;
      o.vel.copy(p).sub(b.p).setY(0).normalize().multiplyScalar(6);o.vel.y=11*b.sign;o.cool=.85;balls++;
    }
    if(!b.fly)jump(b,10);
    return {friends,balls};
  }
  function cast(b,dir,player=false){
    const gift=b.d.gift;
    if(b.cool>0)return;
    if(player&&gift==='御水'&&!water.leap(b))return {blocked:true};
    const dest=gift==='空间'?(player?blinkPoint(b,dir):blinkTarget(b,dir,4)):null;
    if(gift==='空间'&&!dest)return {blocked:true};
    b.cast=1.9;b.cool=2.6;
    burst(b.p,colors[gift]);if(player)audio.plink();
    let result;
    if(gift==='御金'){
      metal.jump(b);
      if(player)b.cool=0;
    }else if(gift==='御水'){
      if(player){
        b.waterJumps++;b.cool=.32;b.cast=1.9;
        b.vel.y=10*b.sign;b.squish=-.18;
      }else b.vel.y=b.sign*5.1;
      b.floor=false;
    }else if(gift==='空间'){
      if(player){
        b.chain=(b.chain||0)+1;b.chainTime=.65;
        for(let i=1;i<6;i++)burst(b.p.clone().lerp(dest,i/6),colors[gift],2);
        result={blocked:false};
        if(pet&&pet.leader===b)pet.warp=true;
      }
      if(player)relocate(b,dest);else b.p.copy(dest);
      burst(b.p,colors[gift]);
    }else if(gift==='御风'){
      result=gust(b,player);
    }else if(gift==='普通'){
      result={friends:call(b.p,b,'围圈蹦')};
    }else if(gift==='遁影'&&player){
      b.shading=true;b.cast=Infinity;b.cool=0;b.kick=0;
    }
    if(!player){b.mode='air';b.task=powerKeys[gift];b.floor=false}
    return result;
  }
  function call(p,except=null,task='围观'){
    const dancing=task==='围圈蹦';
    const visitors=blobs.filter(b=>b!==except&&!b.distant&&!b.pet&&(!except||b.sign===except.sign)&&
      (b.mode==='idle'||dancing&&b.mode==='base')&&!b.hop&&Math.abs(b.p.y-p.y)<.4&&b.p.distanceTo(p)<8)
      .sort((a,b)=>a.p.distanceToSquared(p)-b.p.distanceToSquared(p)).slice(0,7);
    if(dancing&&pet&&!pet.distant&&(!except||pet.sign===except.sign)&&Math.abs(pet.p.y-p.y)<.4&&pet.p.distanceTo(p)<8)visitors.push(pet);
    visitors.forEach((b,i)=>{
      const a=2*pi*i/visitors.length,spot=p.clone().add(v(1.47*Math.cos(a),0,1.47*Math.sin(a)));
      if(b===pet){pet.circle={p:spot,watch:p.clone(),until:0,done:0};return}
      if(b.mode==='base')stop(b);
      b.path=[];b.goal=spot;
      b.watch=p.clone();b.delay=i*.085;b.task=task;
    });
    return visitors.length;
  }
  function visit(destination,leader,companion=null){
    const point=nodes[destination].p;
    const companions=blobs.filter(b=>!b.local&&!b.pet&&b!==leader&&b.sign===1&&b.mode!=='held')
      .sort((a,b)=>a.p.distanceToSquared(leader.p)-b.p.distanceToSquared(leader.p)).slice(0,3);
    if(companion&&companion!==leader&&!companions.includes(companion))companions[2]=companion;
    for(const [i,b] of [leader,...companions].entries()){
      stop(b);b.sign=1;b.floor=true;b.safe=point;b.cool=0;
      b.p.copy(point).add(v((i%2-.5)*1.6,0,i<2?.7:-.7));
      b.task='看风景';b.delay=1+i*.35;burst(b.p,0xffbf6e,7);
    }
  }
  function outing(){
    // Stagger starts so a few idle neighbours can follow one another over the bridges.
    const origin=any([nodes.tea,nodes.tree,nodes.cave,nodes.north]);
    const group=blobs.filter(b=>!b.local&&b.mode==='idle'&&!b.hop&&b.sign===1&&!b.path.length)
      .sort((a,b)=>a.p.distanceToSquared(origin.p)-b.p.distanceToSquared(origin.p)).slice(0,5);
    if(!group.length)return null;
    const lead=nearest(group[0].p);
    const destination=any([nodes.west,nodes.gate,nodes.tea,nodes.well].filter(n=>n!==lead));
    let count=0;
    for(const b of group){
      if(b.p.distanceTo(group[0].p)>5)continue;
      const n=nearest(b.p);
      stop(b);
      b.delay=count++*.58;b.task='排队出游';
      let prev=n;b.path=[n];
      for(const next of route(n,destination)){
        b.path.push(...crossings(prev,next));prev=next;
      }
    }
    return group[0];
  }
  function toy(p,sign=1,worry=false){
    if(items.length>=4){
      const item=items.shift();if(item.riding)metal.unload(item);
      scene.remove(item.obj);
    }
    const obj=new T.Group();scene.add(obj);obj.position.copy(p);
    mesh(obj,sphere,plain(worry?0xffedd7:0xdc4625),0,0,0,.326);
    const band=mesh(obj,ring,plain(0xffd583),0,0,0,.33);band.scale.z=1.6;
    items.push({obj,sign,vel:v(.2,sign*2,-.5),life:worry?1.6:24,worry,cool:0});
  }
  function toys(dt){
    for(let i=items.length-1;i>=0;i--){
      const o=items[i],p=o.obj.position;
      if(o.riding)continue;
      o.life-=dt;o.cool-=dt;o.vel.y-=dt*14*o.sign;p.addScaledVector(o.vel,dt);
      o.obj.rotation.x+=dt*o.vel.z*3;o.obj.rotation.z-=dt*o.vel.x*3;
      const g=ground(p,o.sign,.27);
      if(g&&(p.y-g.y)*o.sign<.33){
        p.y=g.y+.33*o.sign;o.vel.y=Math.abs(o.vel.y)*o.sign*.55;
        o.vel.x*=.96;o.vel.z*=.96;
      }
      if(!o.worry&&o.cool<=0){
        const near=blobs.filter(b=>b.sign===o.sign&&b.p.distanceTo(p)<5.2&&b.mode==='idle'&&!b.hop)
          .sort((a,b)=>a.p.distanceToSquared(p)-b.p.distanceToSquared(p)).slice(0,4);
        for(const b of near){
          if(b.p.distanceTo(p)<.92){
            o.vel.copy(p).sub(b.p).normalize().multiplyScalar(3.8);o.vel.y=3*o.sign;
            o.cool=.55;burst(p,0xfca45d,3);break;
          }
          b.goal=p.clone();b.path=[];b.delay=0;b.task='追绣球';
        }
        o.cool=Math.max(o.cool,.2);
      }
      if(o.life<=0||p.y< -28){
        if(o.worry){burst(p,0xe15926,32);audio.splash()}
        scene.remove(o.obj);items.splice(i,1);
      }
    }
    for(let i=effects.length-1;i>=0;i--){
      const e=effects[i];e.life-=dt;e.vel.y-=dt*5;
      e.m.position.addScaledVector(e.vel,dt);e.m.scale.multiplyScalar(Math.exp(-dt*1.6));
      if(e.life<=0){scene.remove(e.m);effects.splice(i,1)}
    }
  }

  // A short-lived pair only holds a reference while playing. No encounter log.
  function pair(a,b,kind){
    if(!b||a.sign!==b.sign)return;
    stop(a);stop(b);
    const duration=kind==='挤着睡'?5.5:3.4;
    a.mode='pair';b.mode='base';a.pair=b;b.pair=a;a.delay=b.delay=duration;
    a.task=b.task=kind;
    a.origin=a.p.clone();b.rest=b.p.clone();
    look(b,a.p.clone().sub(b.p));look(a,b.p.clone().sub(a.p));
  }
  pair(blobs[1],blobs[0],'叠罗汉');
  function pairStep(b,t,dt){
    const other=b.pair;
    if(!other||other.pair!==b||b.delay<=0){
      release(b);b.squish=.34;return;
    }
    const k=clamp((3.4-b.delay)*1.8,0,1),h=Math.sin(k*pi);
    if(b.mode==='base'){
      if(b.task==='一起蹦')b.p.y=b.rest.y+b.sign*Math.abs(Math.sin(t*5))*.52;
      return;
    }
    if(b.task==='叠罗汉'){
      b.p.copy(b.origin).lerp(other.p,k);
      b.p.y+=b.sign*(h*.7+k*(.78+.034*Math.sin(t*5)));
      b.p.x+=.076*Math.sin(t*5.2);
    }else if(b.task==='挤着睡'){
      b.p.lerp(other.p.clone().add(v(.69,0,.08)),1-Math.exp(-dt*4));
    }else if(b.task==='绕圈追'){
      const a=t*2.8,pt=other.p.clone().add(v(Math.sin(a),0,Math.cos(a)));
      const g=ground(pt,b.sign);
      if(g&&Math.abs(g.y-other.p.y)<.25)b.p.lerp(pt,1-Math.exp(-dt*9));
      look(other,b.p.clone().sub(other.p));look(b,other.p.clone().sub(b.p));
    }else b.p.y=b.origin.y+b.sign*Math.abs(Math.sin(t*5-.8))*.55;
  }
  function decide(b){
    const {active,social,curious}=b.d.personality;
    if(!b.path.length&&!b.goal){
      const near=(b.local?towns.find(t=>t.group===b.local).members:blobs).filter(o=>o!==b&&!o.distant&&o.sign===b.sign&&o.mode==='idle'&&!o.hop&&!o.path.length&&!o.goal&&Math.abs(o.p.y-b.p.y)<.12&&o.p.distanceToSquared(b.p)<4.8);
      if(near.length&&rand()<.27+.48*social){
        pair(b,any(near),any(['叠罗汉','挤着睡','一起蹦','绕圈追']));return;
      }
      if(rand()<.12&&b.d.gift!=='普通'&&b.cool<=0){
        cast(b,v(Math.sin(b.facing),0,Math.cos(b.facing)));return;
      }
      if(rand()<.16*(1-active)){b.task='打盹';b.delay=3+rand()*6;return}
      const n=nearest(b.p,b.sign);
      if(!b.local&&n.links.length&&rand()<.21+.24*curious){
        const choices=n.links.filter(o=>o!==b.from||n.links.length===1);
        const local=n.links.filter(o=>!o.remote);
        const dest=any(!n.remote&&local.length&&rand()<.9?local:choices);
        b.from=n;
        if(b.p.distanceTo(n.p)>.05)b.path.push(n);
        b.path.push(...crossings(n,dest));b.task='出门玩';
      }
    }
    const next=b.path[0];
    let target=next?.p.clone()||b.goal?.clone();
    if(!target){
      const a=rand()*pi*2;
      target=b.p.clone().add(v(Math.cos(a),0,Math.sin(a)).multiplyScalar(.6+rand()*1.12));
      // Wander back towards the original playmates between games, without
      // interrupting a chase, a visitor's invitation, or a trip with a toy.
      if(b.local&&!b.visitPoint&&nodes[b.local.id].remote){
        const origin=b.local.spawns[b.slot];
        if(target.distanceToSquared(origin)>2.6**2)target.lerp(origin,.48);
      }
      b.task='闲逛';
    }
    const anchor=b.visitPoint||b.local?.center;
    if(anchor&&target.distanceTo(anchor)>(b.visitPoint?3:b.local.r)){
      target.copy(anchor);b.goal=null;b.watch=null;b.path.length=0;
    }
    const moving=b.p.distanceTo(target),step=1.17+active*.48;
    const lift=next&&Math.abs(target.y-b.p.y)>1.2&&Math.hypot(target.x-b.p.x,target.z-b.p.z)<.15;
    if(!lift&&moving>step)target.lerpVectors(b.p,target,step/moving);
    if(!next){
      const g=ground(target,b.sign,.45);
      if(!g||Math.abs(g.y-b.p.y)>.56){
        b.goal=null;b.delay=.35;b.path=b.local?[]:[nearest(b.p,b.sign)];return;
      }
      target.y=g.y;pushOut(target,b.sign);
    }
    if(!next&&!b.goal){
      for(const other of blobs){
        if(other===b||other.sign!==b.sign)continue;
        const gap=target.distanceTo(other.p);
        if(gap>.001&&gap<.74){
          const away=target.clone().sub(other.p).setY(0).normalize().multiplyScalar(.74-gap);
          const free=target.clone().add(away),g=ground(free,b.sign,.1);
          if(g&&Math.abs(g.y-target.y)<.12)target.copy(free);
        }
      }
    }
    if(next&&target.distanceTo(next.p)<.1)b.path.shift();
    if(next&&!lift){
      const g=ground(target,b.sign,.29);
      if(!g||Math.abs(g.y-target.y)>.45){
        release(b);return;
      }
      target.y=g.y;
    }
    if(moving<=step)b.goal=null;
    look(b,target.clone().sub(b.p));
    b.hop={p:b.p.clone(),target,elapsed:0,duration:lift?1.15:.38+Math.min(moving,step)*.092,lift};
    if(lift)b.task='乘风';
  }
  function idle(b,dt){
    if(b.hop){
      const h=b.hop;h.elapsed+=dt;
      const k=clamp(h.elapsed/h.duration,0,1);
      b.p.lerpVectors(h.p,h.target,k);b.p.y+=Math.sin(pi*k)*(h.lift?.08:.37)*b.sign;
      if(k>=1){
        b.hop=null;b.squish=.31;
        if(!b.path.length&&b.task==='排队出游')b.task='歇脚';
        b.delay=b.goal||b.path.length?.07:.42+rand()*1.7;
        if(!b.goal&&b.watch){
          look(b,b.watch.sub(b.p));b.watch=null;b.delay=3;
          if(b.task==='围圈蹦'){b.mode='wave';b.rest=b.p.clone();b.delay=2.6}
        }
      }
    }else if(b.delay<=0)decide(b);
  }
  function paddle(b,dt){
    const old=b.p.clone();
    const spirit=b.d.gift==='御水'&&!b.boat;
    const level=sea+(b.boat?.27:spirit?.11:-.26);
    b.p.addScaledVector(b.vel,dt);
    if(b.boat)b.p.y=level;
    else if(!b.dive&&b.p.y>sea-.75)b.p.y+=(level-b.p.y)*(1-Math.exp(-dt*8));
    b.p.y=Math.min(level,b.p.y);
    b.p.x=clamp(b.p.x,2-limitX,limitX-2);b.p.z=clamp(b.p.z,2-limitZ,limitZ-2);
    sweepMove(old,b.p);
    const terrain=landY(b.p.x,b.p.z);
    if(spirit&&b.dive>0&&b.flowing&&old.y<sea-.12&&b.p.y>=sea-.12){
      b.swim=false;b.p.y=Math.max(sea+.14,terrain);b.vel.y=36;b.cast=1.2;b.waterJumps=0;
      b.jet=.42;b.jetDir=b.vel.clone().setY(0).normalize();burst(b.p,0x99f3fd,14);return;
    }
    // Measure the reachable lip from the waterline so ordinary swimmers
    // can step onto the same low banks as boats. Keep diving under high decks.
    const surface=b.p.y>sea-.85;
    const maxY=surface?sea+1.85:b.p.y+1.3;
    const floor=ground(b.p,1,maxY-b.p.y);
    let bottom=Math.max(floor?.y??terrain,terrain);
    if(bottom>maxY){
      // Reject only the horizontal move. Recheck the original column too:
      // a swimmer already inside solid ground cannot back out in one step.
      b.p.x=old.x;b.p.z=old.z;
      bottom=landY(old.x,old.z);
    }
    if(bottom>=sea-.38){
      b.p.y=bottom;b.floor=true;b.swim=b.boat=false;b.vel.y=0;return;
    }
    b.p.y=Math.max(b.p.y,bottom+.05);
    b.floor=false;b.waterJumps=0;
  }
  const prior=v();
  function physics(b,dt){
    if(b.host||water.move(b,dt))return;
    if(b.crossing){crossStep(b,dt);return}
    if(b.mode==='player'){
      if(!b.paused){
        recover(b,dt);b.windCd=Math.max(0,(b.windCd||0)-dt);
        b.chainLeft=Math.max(0,(b.chainLeft||0)-dt);
      }
      const impulse=b.windRush||b.launch;
      if(impulse){
        if(b.paused)return;
        const step=Math.min(dt,impulse.left);
        const n=Math.ceil(step*impulse.speed/.14);
        for(let i=0;i<n;i++){
          prior.copy(b.p);
          b.p.addScaledVector(impulse.dir,step*impulse.speed/n);
          b.p.x=clamp(b.p.x,2-limitX,limitX-2);b.p.z=clamp(b.p.z,2-limitZ,limitZ-2);
          const floor=ground(b.p,b.sign,.25);
          if(floor&&(b.p.y-floor.y)*b.sign<0)b.p.y=floor.y;
          b.p.y=clamp(b.p.y,landY(b.p.x,b.p.z),b.sign<0?7:420);
          sweepMove(prior,b.p,b.sign);
        }
        b.floor=false;b.vel.set(0,0,0);
        if((impulse.left-=step)<1e-6)b.windRush=b.launch=null;
        return;
      }
    }
    if(metal.move(b,dt))return;
    if(b.aiming&&b.d.gift!=='空间')b.vel.x=b.vel.z=0;
    if(b.swim&&(b.fly||b.p.y>sea+.5||b.floor&&b.p.y>sea-.38))b.swim=b.boat=false;
    const steers=b.mode==='player'||b.mode==='follow';
    if(steers&&b.swim&&b.sign>0&&!b.fly&&!(b.vel.y>7&&b.d.gift==='御水'&&b.waterJumps)){
      const speed=travelSpeed(b,b.boosting);
      b.vel.y=b.boat?0:(b.dive||0)*speed;
      if(b.vel.y)b.vel.clampLength(0,speed);
      // Sample the waterline even when a boat or a dash covers it in one frame.
      const n=Math.max(1,Math.ceil(Math.hypot(b.vel.x,b.vel.z)*dt/.35));
      for(let i=0;i<n&&b.swim;i++)paddle(b,dt/n);
      return;
    }
    b.swim=b.boat=false;
    // Split only the rider's fast ground movement, not the whole flock's AI.
    // On steep beaches keep each rise within the walking step height.
    const stride=b.floor&&!b.shading?.04:.16;
    const steps=steers&&(b.shading||b.floor&&!b.fly||b.vel.lengthSq()>400)?
      Math.max(1,Math.ceil(Math.hypot(b.vel.x,b.vel.z)*dt/stride)):1;
    for(let i=0;i<steps;i++){
      if(b.shading&&shadowStep(b,dt/steps,!b.pet)){
        if(b.pet)pushOut(b.p,b.sign);
        continue;
      }
      integrate(b,dt/steps);
      if(b.swim)break;
    }
  }
  function integrate(b,dt){
    prior.copy(b.p);
    const sign=b.sign,was=b.p.y;
    const water=b.d.gift==='御水'&&b.cast>0;
    if(!b.fly)b.vel.y-=dt*sign*(water?(b.mode==='player'?11.5:3.3):19);
    if(b.kick>0)b.kick-=dt;
    b.p.addScaledVector(b.vel,dt);
    if((b.fly||b.waterJumps)&&b.mode==='player'){
      b.p.x=clamp(b.p.x,-limitX+1.1,limitX-1.1);
      b.p.z=clamp(b.p.z,-limitZ+1.1,limitZ-1.1);
    }
    const intendedY=b.p.y=clamp(b.p.y,-210,420);
    sweepMove(prior,b.p,sign);
    if(b.vel.y>0&&b.p.y<intendedY)b.vel.y=0;
    // The step limit is for platforms we can pass underneath. The height
    // field is solid even if a jump or a sprint crosses a steep triangle.
    const traveller=sign>0&&(b.mode==='player'||b.mode==='follow');
    if(traveller)b.p.y=Math.max(b.p.y,landY(b.p.x,b.p.z));
    const g=ground(b.p,sign,Math.max(b.floor?.31:.14,(was-b.p.y)*sign+.08));
    if(traveller&&!b.fly&&(!b.floor||g?.s.wild)&&b.p.y<=sea-.1&&(!g||g.y<sea-.38)&&b.vel.y<=0){
      b.swim=true;b.floor=false;b.vel.y=0;b.waterJumps=0;b.metalJump=false;
      b.vel.x=b.vel.z=0;
      if(was>sea-.1){burst(b.p,0xa6efe8,9);audio.splash()}
      return;
    }
    const landed=g&&(b.p.y-g.y)*sign<=(b.floor?.42:.115)&&b.vel.y*sign<=0;
    if(landed){
      b.p.y=g.y;b.jet=0;b.metalJump=false;b.metalChain=0;
      if(sign>0&&g.s.r)b.safe=g.s.p;
      if(!b.floor&&b.vel.y*sign<-3)b.squish=.52;
      b.vel.y=0;b.floor=true;
      if(b.mode==='player'&&b.waterJumps){
        b.waterJumps=0;b.cast=b.cool=0;
        if(b.chainWater)cast(b,null,true);
      }
      if(b.mode==='air'&&!b.fly){b.mode='idle';b.vel.set(0,0,0);b.delay=.8;b.task='歇脚'}
    }else b.floor=false;
    if(b.p.y< -205||sign<0&&b.p.y>7||Math.abs(b.p.x)>limitX-1||Math.abs(b.p.z)>limitZ-1){
      b.sign=b.local?.sign||1;b.p.copy(b.local?.center||b.safe||nodes.tea.p);b.vel.set(0,0,0);b.fly=false;b.cast=0;
      b.shading=false;b.cling=b.glide=b.shadowDir=null;b.waterJumps=0;b.metalJump=false;burst(b.p);b.floor=true;
    }
  }
  function springStep(b){
    if(b.shading||b.aiming||b.springTime>0||b.fly||!b.floor||b.sign<0||b.hop||!['idle','player'].includes(b.mode))return;
    const pad=springs.find(p=>p.distanceToSquared(b.p)<.78);if(!pad)return;
    if(b.mode!=='player'){
      release(b);b.floor=true;
      b.vel.set(-.9,0,-.45);
    }
    jump(b,13.8);b.springTime=3.3;b.task='弹莲起跳';burst(b.p,0xfca797,8);
    if(b.mode==='player')audio.pop();
    for(const o of blobs){
      if(o===b||o.distant||o.mode!=='idle'||o.hop||o.path.length||o.goal||o.springTime>0||o.task==='看热闹'||o.p.distanceTo(pad)>3.3)continue;
      look(o,pad.clone().sub(o.p));o.delay=1;o.task='看热闹';
      if(rand()<.27&&!o.goal)o.goal=pad.clone();
    }
  }
  // The companion is a regular actor outside the population. She steers for a
  // shoulder slot and borrows the leader's flight, shade form and jumps.
  let pet=null;
  const slot=v(),spot=v(),shift=v(),shoulder=v();
  function adopt(b){
    stop(b);b.pet=true;b.mode='follow';b.task='陪着';b.distant=true;b.leader=null;b.circle=null;
    b.last=v();b.ahead=v(0,0,1);b.side=1;b.walk=0;b.stuck=0;b.leadUp=0;b.wall=null;b.warp=false;
    if(!b.root.parent)scene.add(b.root,b.shadow);
    if(!blobs.includes(b))blobs.push(b);
    pet=b;return b;
  }
  function petSnap(b,lead,to,fly){
    b.p.copy(to);b.sign=lead.sign;b.last.copy(lead.p);b.leadUp=lead.vel.y*lead.sign;b.stuck=0;
    b.vel.set(0,0,0);b.fly=fly;b.floor=false;b.warp=false;
    b.glide=b.crossing=b.cling=b.shadowDir=null;
    const floor=fly?null:ground(b.p,b.sign,.3);
    if(floor&&(b.p.y-floor.y)*b.sign<.3){b.p.y=floor.y;b.floor=true}
    burst(b.p,0xf5939e,7);burst(b.p,0xffd9a8,4);
  }
  function followStep(b,dt,t){
    const lead=b.leader;
    b.task='陪着';
    const sign=lead.sign,dash=metal.leaping(lead);
    shift.subVectors(lead.p,b.last);
    const pace=Math.hypot(shift.x,shift.z)/dt,rise=lead.vel.y*sign-b.leadUp;
    b.leadUp=lead.vel.y*lead.sign;b.last.copy(lead.p);
    const onFoot=lead.floor&&!lead.fly&&!lead.swim&&!lead.crossing&&!lead.cling&&!lead.climbing&&!dash;
    // She flies, ferries, rides and climbs beside the leader rather than
    // trying to repeat the move herself.
    const float=lead.fly||lead.cling||lead.crossing||!!lead.climbing||dash||!!(water.tide?.b===lead&&water.tide.riding);
    if(!!lead.shading!==!!b.shading){
      if(lead.shading)b.shading=true;
      else{stop(b);b.mode='follow'}
    }
    if(b.shading){
      const surge=lead.surge||!!lead.crossing;
      if(surge&&!b.surge&&b.glide?.kind==='rim')b.glide=b.shadowDir=null;
      b.surge=surge;
    }
    b.wall=lead.cling?lead.cling.n:null;
    // Travel behind a moving leader. When it rests, keep the last heading so
    // turning the camera does not send her circling.
    if(pace>.6)b.ahead.set(shift.x,0,shift.z).normalize();
    b.walk+=((pace>1?1:0)-b.walk)*(1-Math.exp(-dt*7));
    const back=.12+b.walk*.75;
    let best=Infinity,choice=b.side;
    for(const k of [b.side,-b.side,0]){
      shoulder.set(-b.ahead.z*sign,0,b.ahead.x*sign);
      slot.copy(lead.p).addScaledVector(shoulder,k*(1.08-b.walk*.24)).addScaledVector(b.ahead,k?-back:-1.14);
      pushOut(slot,sign);
      let score=k===b.side?0:k?.35:.8;
      if(onFoot){
        const floor=ground(slot,sign,1.35);
        if(floor&&Math.abs(floor.y-lead.p.y)<1.35)slot.y=floor.y;
        else score+=5;
      }
      for(const o of blobs){
        if(o===lead||o===b||o.distant||o.host||o.pet)continue;
        if(o.p.distanceToSquared(slot)<.65)score+=1;
      }
      if(score<best){spot.copy(slot);choice=k||b.side;best=score}
      if(!score)break;
    }
    b.side=choice;
    const c=b.circle;
    if(c){
      if(lead.p.distanceToSquared(c.p)>9||c.until&&t>=c.until)b.circle=null;
      else{
        spot.copy(c.p);look(b,c.watch.clone().sub(b.p));
        if(!c.until){if(b.floor&&b.p.distanceToSquared(c.p)<.12)c.until=t+2.6}
        else{
          const n=Math.min(2,Math.floor((1-(c.until-t)/2.6)*3+.03));
          if(n>c.done&&b.floor){jump(b,5.6);c.done=n}
        }
      }
    }
    // Teleports bring her straight to the leader's side with a petal burst.
    const reach=Math.hypot(spot.x-b.p.x,spot.z-b.p.z);
    if(b.warp||b.sign!==sign||shift.length()>Math.max(2.2,40*dt)&&!dash||spot.distanceTo(b.p)>4){
      petSnap(b,lead,spot,float);return
    }
    b.stuck=reach>1.1?b.stuck+dt:0;
    if(b.stuck>1.3){petSnap(b,lead,spot,float);return}
    const cap=Math.max(6,pace*1.6+5);
    let vx=shift.x/dt,vz=shift.z/dt;
    if(reach>.02){vx+=(spot.x-b.p.x)*9;vz+=(spot.z-b.p.z)*9}
    const plan=Math.hypot(vx,vz);
    if(plan>cap){vx*=cap/plan;vz*=cap/plan}
    b.vel.x=vx;b.vel.z=vz;
    if(float){
      b.fly=true;
      b.vel.y=clamp((spot.y-b.p.y)*8+shift.y/dt,-18,18);
    }else{
      b.fly=false;
      if(lead.vel.y*sign>3&&rise>3){b.floor=false;b.vel.y=lead.vel.y;b.squish=-.19}
      else if(onFoot&&b.floor&&(spot.y-b.p.y)*sign>.32&&reach<.8)jump(b,8);
    }
    look(b,Math.hypot(vx,vz)>.4?b.vel:lead.p.clone().sub(b.p));
  }
  // A resident's scripted hops and pair games interpolate around friends.
  // Even if both endpoints were clear, the path may cross a pavilion post.
  const residentPoint=v();
  function clearResident(b){
    if(!b.local||!nodes[b.local.id]?.remote||!(b.mode==='idle'||b.mode==='pair'||b.mode==='base'||b.mode==='wave'))return;
    residentPoint.copy(b.p);pushOut(residentPoint,b.sign);
    if(residentPoint.equals(b.p))return;
    const before=ground(b.p,b.sign),after=ground(residentPoint,b.sign);
    if(before&&after&&Math.abs(after.y-before.y)<.16)b.p.copy(residentPoint);
  }
  let tripTime=22;
  function update(dt,t,selected,speed,target,low=false){
    localGames(t,target,selected,low);
    seal.tick(selected,selected?.paused?0:dt);wind.update(dt,selected);
    water.update(dt,t,selected);
    if(t>tripTime){outing();tripTime=t+36+rand()*24}
    for(const b of blobs){
      if(b.distant)continue;
      b.delay-=dt*speed;b.cool-=dt;b.springTime-=dt;b.cast=Math.max(0,b.cast-dt);
      if(b.mode==='idle')idle(b,dt*speed);
      else if(b.mode==='pair'||b.mode==='base')pairStep(b,t,dt);
      else if(b.mode==='wave'){
        const k=clamp(b.delay/2.6,0,1);
        b.p.y=b.rest.y+Math.abs(Math.sin(k*pi*3))*.86*b.sign;
        if(b.delay<=0){b.mode='idle';b.squish=.39;b.task='歇脚';b.delay=.45}
      }
      else if(b.mode==='follow'){followStep(b,dt,t);if(b.mode==='follow')physics(b,dt)}
      else if(b.mode==='player'||b.mode==='air')physics(b,dt);
      clearResident(b);springStep(b);animate(b,t,dt,b===selected,kit,low);
    }
    for(const b of blobs)if(b.host)followShadow(b,blobs,dt);
    trail.update(selected,dt);metal.update(selected,t,dt);
    toys(dt);
  }
  return {seal,wind,water,metal,highlight:trail.highlight,blobs,towns,silhouettes,get total(){return family+towns.reduce((n,t)=>n+t.group.count,0)},get family(){return family},items,effects,outing,dispose,syncEyes,visit,update,population,stop,release,split,jump,cast,call,toy,burst,adopt};
}
