import * as T from 'three';
import {v} from './terrain.js';
import {sea} from './frontier.js';

export const styles={mist:'青绿山水',line:'墨韵',rain:'烟雨江南',night:'月下丹青'};
export const controls=[
  ['bleed','笔迹晕染',0,1,.05,.56],['ink','墨色浓度',0,1,.05,.76],
  ['fog','云雾浓度',0,1,.05,.5],
  ['pigment','色彩浓度',0,1.6,.05,1],['brush','拖尾长度',.3,3,.1,1],
  ['fade','消散时间（秒）',.5,12,.5,3]
];
const defaults=Object.fromEntries(controls.map(([k,,,,,x])=>[k,x]));
// One source pixel per output pixel. Only the palette and rainfall vary by scene.
export function painting(renderer,scene,camera){
  const buffer=new T.WebGLRenderTarget(1,1,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}),page=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const u={src:{value:buffer.texture},clock:{value:0},style:{value:0}};
  for(const key of ['pigment','ink'])u[key]={value:1};
  const wash=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
    varying vec2 st;
    uniform sampler2D src;
    uniform float clock,pigment,style,ink;
    float hash(vec2 p){
      vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float value(vec3 c){return dot(c,vec3(.26,.65,.09));}
    void main(){
      vec2 p=gl_FragCoord.xy;
      vec3 col=sqrt(max(vec3(0.),texture2D(src,st).rgb));
      float density=clamp(1.-value(col),0.,1.);
      float y=value(col);
      if(style==1.){
        col=mix(vec3(.052,.079,.083),vec3(1.,.99,.946),smoothstep(.045,.995,y));
      }else if(style==3.){
        col=col*vec3(.82,.91,1.12)+vec3(.014,.034,.08)*(1.-y);
        if(col.r>col.b*1.15)col*=vec3(1.26,1.08,.94);
      }else{
        float green=smoothstep(-.04,.055,col.g-col.r);
        vec3 dye=mix(vec3(.049,.014,-.038),vec3(-.079,.028,.026),green);
        col+=dye*4.*y*(1.-y);
        col=mix(col,vec3(1.,.991,.944),smoothstep(.65,1.,y)*.3);
        if(style==2.){
          col=mix(col,vec3(.74,.82,.8),.16);
          col=mix(vec3(value(col)),col,.66);
          vec2 rain=vec2(p.x+p.y*.15,p.y+clock*405.);
          float streak=hash(floor(rain/vec2(1.4,26.)));
          col+=smoothstep(.987,1.,streak)*.23*sin(fract(rain.y/26.)*3.14159);
        }
      }
      col=mix(vec3(value(col)),col,pigment);
      col-=density*(ink-.76)*.18;
      gl_FragColor=vec4(clamp(col,0.,1.),1.);
    }`});
  page.add(new T.Mesh(new T.PlaneGeometry(2,2),wash));
  return function render(t,settings,quality){
    const {width,height}=renderer.domElement;
    // Sample polygon coverage only, without filtering the finished frame.
    const smoothEdges=quality==='high'||quality!=='low'&&width*height<=2100000;
    const samples=renderer.capabilities.isWebGL2&&smoothEdges?4:0;
    if(buffer.samples!==samples){buffer.dispose();buffer.samples=samples}
    if(width!==buffer.width||height!==buffer.height)buffer.setSize(width,height);
    u.clock.value=t;
    u.style.value=Object.keys(styles).indexOf(settings.universe);
    for(const k of ['pigment','ink'])u[k].value=settings[k]??defaults[k];
    renderer.setRenderTarget(buffer);renderer.render(scene,camera);
    renderer.setRenderTarget(null);renderer.render(page,eye);
  };
}

const dyes={'普通':0x45504b,'御风':0x288675,'御金':0xd59023,'遁影':0x321844,'御水':0x167f9a,'空间':0x9c3528};
// Each stamp has a world transform and its own lifetime. The wet rim, broken
// bristles and flecks are evaluated in stamp space, never in camera space.
export function brushwork(scene){
  const cap=12288,geo=new T.PlaneGeometry(1,1);
  const data=new T.InstancedBufferAttribute(new Float32Array(cap*4),4);
  geo.setAttribute('stamp',data);
  const mat=new T.ShaderMaterial({uniforms:{bleed:{value:defaults.bleed}},transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`
      attribute vec4 stamp;
      varying vec4 pen;varying vec2 q;varying vec3 tint;
      void main(){
        q=uv*2.-1.;pen=stamp;tint=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec4 pen;varying vec2 q;varying vec3 tint;
      uniform float bleed;
      float rand(vec2 p){return fract(sin(dot(p,vec2(41.2,87.6)))*7521.24);}
      void main(){
        float r=rand(floor(q*53.)+pen.z);
        float brush=rand(vec2(floor(q.x*45.+sin(q.y*3.+pen.z)),pen.z));
        vec2 tip=q;
        if(pen.w==1.)tip.x*=1.+.24*q.y+.09*sin(5.*q.y+pen.z);
        float d=length(tip)+bleed*(.16*(r-.5)+.1*sin(atan(q.y,q.x)*9.+pen.z));
        if(pen.w==2.)d=max(abs(q.x),abs(q.y))+.09*r;
        float opacity=1.-smoothstep(.85-.5*bleed,.98,d);
        if(pen.w==1.)opacity*=mix(.14,1.,smoothstep(.1,.45,brush-.19*q.y));
        if(pen.w==2.)opacity=(1.-smoothstep(.83,.94,d))*smoothstep(.52,.67,d)+.24*opacity;
        if(pen.w==3.)opacity*=.42+.56*smoothstep(.35,.68,d);
        if(pen.w==4.)opacity=(1.-smoothstep(.52,.9,abs(q.y)))*(1.-smoothstep(.4,.91,abs(q.x)+.52*abs(q.y)));
        if(pen.w==5.)opacity=1.-smoothstep(.05,.16,abs(d-.75));
        gl_FragColor=vec4(tint,opacity*pen.x);
        #include <colorspace_fragment>
      }`});
  const batch=new T.InstancedMesh(geo,mat,cap),pose=new T.Object3D(),tint=new T.Color();
  batch.setColorAt(0,tint);
  const attributes=[batch.instanceMatrix,batch.instanceColor,data];
  for(const attr of attributes)attr.setUsage(T.DynamicDrawUsage);
  batch.frustumCulled=false;batch.count=0;batch.renderOrder=3;scene.add(batch);
  const prev=new WeakMap(),fresh=[],kept=[];
  let time=0;
  function add(p,w,l,angle,alpha,kind,c,keep,life,slope=0,drift=0){
    const a=keep?kept:fresh;
    if(keep&&a.length>=8192)a.splice(0,256);
    a.push({p:p.clone(),w,l,angle,alpha,kind,c,slope,drift,seed:Math.random()*51,born:time,life});
  }
  function bloom(p,c,keep,life,seal=false){
    add(p,.98,.98,.19,.82,seal?2:3,c,keep,life);
    for(let i=0;i<7;i++){
      const a=i*2.4,d=.28+Math.random()*.53,r=.07+.21*Math.random();
      add(p.clone().add(v(Math.cos(a)*d,0,Math.sin(a)*d)),r,r,0,.68,0,c,keep,life);
    }
  }
  function update(dt,flock,player,target,settings,retain,low){
    time+=dt;
    const bleed=settings.bleed??defaults.bleed;
    mat.uniforms.bleed.value=bleed;
    const fade=settings.fade??3,span=settings.brush??1;
    for(const b of flock.blobs){
      const hero=b===player;
      if(b.host||b.distant||(!hero&&(settings.others===false||b.p.distanceToSquared(target)>(low?13:26)**2))){
        prev.delete(b);continue;
      }
      const p=b.p.clone();p.y+=b.sign*.085;
      if(b.swim&&p.y>sea-.8)p.y=sea+.13;
      const dry=b.floor&&!b.hop&&!b.fly,keep=hero&&retain,c=dyes[b.d.gift]||dyes.普通;
      const old=prev.get(b);
      const current={p,dry,swim:b.swim,last:old?.last??0,travel:old?.travel||0};
      prev.set(b,current);
      if(!old)continue;
      const diff=p.clone().sub(old.p),d=diff.length(),speed=d/dt;
      const life=hero?fade:Math.min(1.4,fade*.62);
      if(hero&&b.d.gift==='空间'&&b.cast>0&&d>1.1){
        bloom(old.p,c,keep,life,true);bloom(p,c,keep,life,true);continue;
      }
      if(d>5||d>dt*66)continue;
      if(dry!==old.dry||b.swim!==old.swim){
        const at=dry||b.swim?p:old.p;
        if(hero)bloom(at,c,keep,life);
        else add(at,.71,.71,0,.28,3,c,false,.7);
      }
      // Avoid drawing an upright sheet behind a vertical water jump.
      if(!dry&&!b.swim&&b.d.gift==='御水'&&Math.abs(diff.y)>.012){
        if(time-old.last>.072){
          add(p,.22,.27,0,.42,3,c,false,.65);
          current.last=time;
        }
        continue;
      }
      if(d<.006){
        if(old.dir&&hero){
          const a=Math.atan2(old.dir.x,old.dir.z);
          add(p.clone().addScaledVector(old.dir,.19),.18,.68,a,.74,1,c,keep,life);
        }
        if(time-old.last>(hero?1.6:4)+b.phase*.09){
          add(p,.67,.67,0,hero?.17:.07,3,c,false,1.6);prev.get(b).last=time;
        }
        continue;
      }
      if(!hero&&time-old.last<(low?.23:.13))continue;
      prev.get(b).last=time;
      const angle=Math.atan2(diff.x,diff.z),fast=speed>6;
      const slope=Math.atan2(diff.y,Math.hypot(diff.x,diff.z));
      const dir=diff.multiplyScalar(1/d);
      current.dir=dir;current.travel+=d;
      const gift=b.d.gift,wet=b.swim||gift==='御水';
      const w=(hero?.5:.32)*(.86+.14*Math.sin(current.travel*3)+.18*Math.min(speed/15,1))*(b.shading?1.4:1);
      const k=wet?3:fast||gift==='御风'||gift==='遁影'?1:0;
      const side=v(Math.cos(angle),0,-Math.sin(angle));
      const base=p.clone().lerp(old.p,.5);
      const stride=Math.floor(current.travel/.42),foot=stride!==Math.floor(old.travel/.42);
      // A lighter centre stroke links the heavier dabs made by each foot.
      const width=fast||wet||keep?w:w*.54;
      const alpha=hero?(fast?.91:keep?.7:.37):.21;
      add(base,width,hero?d*1.26+.32*span:.31,angle,alpha,k,c,keep,life,slope,wet?.36:0);
      if(hero&&foot&&!fast&&!wet&&dry){
        add(p.clone().addScaledVector(side,stride%2?.1:-.1),w*.63,.4,angle,.56,0,c,keep,life,slope);
      }
      if(hero&&b.swim&&foot)add(p,.9,.9,0,.45,5,c,false,1.2,0,.3);
      if(hero&&old.dir&&Math.abs(old.dir.dot(side))>.08&&old.dir.dot(dir)>-.94){
        // Let the outer bristles continue along the previous tangent.
        const a=old.dir.clone().add(dir).normalize();
        const bend=old.p.clone().addScaledVector(old.dir,.24).addScaledVector(dir,-.24);
        add(bend,w*.45,.79,Math.atan2(a.x,a.z),.6,1,c,keep,life,slope);
      }
      if(hero&&(fast||gift==='御金'||gift==='御风'||gift==='遁影')){
        const fleck=base.clone().addScaledVector(side,w*(.54+.17*Math.sin(current.travel*3)));
        const gold=gift==='御金',wind=gift==='御风';
        add(fleck,w*(wind?.25:.16),d*1.2+.28,angle,.72,1,gold?0xffde79:wind?0x79d1bd:c,keep,life,slope);
        if(foot){
          const speck=p.clone().addScaledVector(side,-w*(.47+Math.random()));
          add(speck,wind?.13:.105,wind?.42:.16,angle+Math.sin(stride)*.9,.92,gold||wind?4:0,gold?0xffce53:c,keep,life,slope);
        }
      }
    }
    let n=0;
    for(let i=fresh.length-1;i>=0;i--){
      const a=fresh[i];
      if(time-a.born>=a.life||i<fresh.length-4000){fresh[i]=fresh.at(-1);fresh.pop()}
    }
    for(const list of [kept,fresh])for(const a of list){
      if(a.p.distanceToSquared(target)>140**2)continue;
      const age=list===kept?0:(time-a.born)/a.life,grow=1+age*(a.kind===5?2.7:bleed*(a.kind===3?4.6:.85));
      pose.position.copy(a.p);pose.rotation.set(-Math.PI/2-a.slope,a.angle,0,'YXZ');
      if(a.drift)pose.position.x+=a.drift*age;
      if(a.kind===4&&list===fresh){pose.position.y+=.35*Math.sin(age*Math.PI);pose.rotation.y+=age*1.4}
      pose.scale.set(a.w*grow,a.l*grow,1);pose.updateMatrix();
      batch.setMatrixAt(n,pose.matrix);batch.setColorAt(n,tint.setHex(a.c));
      data.setXYZW(n++,a.alpha*(settings.ink??.76)*(1-age)**1.7,age,a.seed,a.kind);
    }
    batch.count=n;
    if(n)for(const attr of attributes){
      attr.clearUpdateRanges();attr.addUpdateRange(0,n*attr.itemSize);attr.needsUpdate=true;
    }
  }
  return {update,clear(){kept.length=fresh.length=0;batch.count=0}};
}
