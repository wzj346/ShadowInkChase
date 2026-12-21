import {landmarks} from './landmarks.js';
import {registerFurnishings} from './prop-sites.js';
import {outer} from './frontier.js';
import {trunk} from './shadow.js';
import {buildValleys} from './valleys.js';
import {scrollArt} from './scroll-art.js';
import * as T from 'three';
import {registerRoof,v,bridges,docks,pillars,trunks,obstacle,spring,portals} from './terrain.js';
const PI=Math.PI, TAU=PI*2, up=v(0,1,0);
function texture(size,draw,h=size){
  const c=document.createElement('canvas');c.width=size;c.height=h;
  draw(c.getContext('2d'),size,h);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  return map;
}
export function halo(){
  return texture(64,g=>{
    const gradient=g.createRadialGradient(32,32,0,32,32,32);
    gradient.addColorStop(0,'#ffffffff');gradient.addColorStop(.38,'#ffffff76');gradient.addColorStop(1,'#ffffff00');
    g.fillStyle=gradient;g.fillRect(0,0,64,64);
  });
}

// One vertex-coloured mesh per architectural section, independent of the number of tiles/leaves.
function workshop(scene,art){
  const stone=new T.IcosahedronGeometry(1,0), pebble=new T.IcosahedronGeometry(1,1);
  const cylinder=new T.CylinderGeometry(1,1,1,10),box=new T.BoxGeometry();
  const parts=[],mat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true,side:T.DoubleSide});
  art?.paper(mat);
  const obj=new T.Object3D(),pt=v(),pigments=new Map();
  // Mix the scenery pigments once at build time. Let accents, actors and
  // active spells keep their own colours rather than tinting the whole frame.
  const accents=new Set([0xbc4733,0xa93c2a]);
  function wash(c){
    const color=new T.Color(c);
    if(!accents.has(c)){
      const {r,g,b}=color;
      const l=.213*r+.715*g+.072*b;
      const green=g>r&&g>b;
      const strength=green?.58:.40;
      const neutral=new T.Color(l*.96,l*1.015,l*1.03);
      color.lerp(neutral,1-strength);
      if(l<.25)color.lerp(new T.Color(0x475557),.105);
    }
    return color;
  }
  let pos=[],rgb=[];
  function vertex(p,c){
    pos.push(p.x,p.y,p.z);
    if(!pigments.has(c))pigments.set(c,wash(c));
    const col=pigments.get(c);rgb.push(col.r,col.g,col.b);
  }
  function face(a,b,c,d,color){
    for(const p of [a,b,c,a,c,d])vertex(p,color);
  }
  function add(geo,p,s,c,rotation){
    obj.position.copy(p);obj.scale.copy(s);obj.rotation.set(0,0,0);
    if(rotation?.isQuaternion)obj.quaternion.copy(rotation);
    else if(rotation)obj.rotation.set(...rotation);
    obj.updateMatrix();
    const attr=geo.attributes.position,idx=geo.index;
    for(let i=0;i<(idx?idx.count:attr.count);i++)
      vertex(pt.fromBufferAttribute(attr,idx?idx.getX(i):i).applyMatrix4(obj.matrix),c);
  }
  function chunk(name){
    if(!pos.length)return;
    if(!pos.every(Number.isFinite))throw new Error("无效坐标 "+name);
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
    const m=new T.Mesh(g,mat);m.name=name;scene.add(m);parts.push(m);
    art?.attach(m);
    pos=[];rgb=[];return m;
  }
  const block=(x,y,z,w,h,d,c,yaw=0)=>add(box,v(x,y,z),v(w,h,d),c,[0,yaw,0]);
  const rock=(x,y,z,w,h,d,c,a=0,fine=false)=>add(fine?pebble:stone,v(x,y,z),v(w,h,d),c,[0,a,0]);
  const pole=(a,b,r,c,r2=r)=>{
    const diff=b.clone().sub(a);
    const geo=r===r2?cylinder:new T.CylinderGeometry(r2,r,1,8);
    add(geo,a.clone().lerp(b,.5),v(r===r2?r:1,diff.length(),r===r2?r:1),c,new T.Quaternion().setFromUnitVectors(up,diff.normalize()));
    if(geo!==cylinder)geo.dispose();
  };
  function disk(x,y,z,r,c,n=40){
    const p=(i)=>v(x+r*Math.sin(i*TAU/n),y,z+r*Math.cos(i*TAU/n));
    for(let i=0;i<n;i++){vertex(v(x,y,z),c);vertex(p(i),c);vertex(p(i+1),c)}
  }
  return {face,chunk,block,rock,pole,disk,parts};
}

function panorama(rand){
  return texture(6144,(g,w,h)=>{
    const gradient=g.createLinearGradient(0,0,0,h);
    ['#a1b2b3','#dcded5','#f7f3e7','#f5f1e5','#d4d9d2'].forEach((c,i)=>gradient.addColorStop([0,.29,.47,.66,1][i],c));
    g.fillStyle=gradient;g.fillRect(0,0,w,h);
    for(const [i,c] of ['#e1e3da','#cdd3cc','#acbab6','#849494'].entries()){
      for(let j=0;j<56;j++){
        const x=j*w/56+rand()*100,y=h*(.445+.056*i)+rand()*195,r=75+rand()*245;
        const mist=g.createLinearGradient(0,y,0,y+350);
        mist.addColorStop(0,c);mist.addColorStop(1,'#e8eee100');
        g.fillStyle=mist;
        for(const offset of [-w,0,w]){
          if(x+offset+r<0||x+offset-r>w)continue;
          g.beginPath();g.moveTo(x+offset-r,y+355);
          let noise=0;
          for(let t=-1;t<=1.001;t+=.006){
            noise=noise*.94+(rand()-.5)*8;
            g.lineTo(x+offset+t*r,y+318*Math.pow(Math.abs(t),1.7)+noise+Math.sin(t*16)*13);
          }
          g.lineTo(x+offset+r,y+355);g.fill();
        }
      }
      for(let k=0;k<160;k++){
        g.fillStyle='rgba(250,243,218,.14)';g.beginPath();
        g.ellipse(rand()*w,h*(.52+.06*i)+rand()*120,rand()*230,rand()*6,0,0,TAU);g.fill();
      }
    }
    g.fillStyle='rgba(246,242,230,.22)';g.fillRect(0,0,w,h);
    for(let j=0;j<36;j++){
      const x=rand()*w,y=h*(.36+rand()*.09),r=2+rand()*6;
      g.strokeStyle='#536362';g.lineWidth=1.5;g.beginPath();g.moveTo(x-r,y);
      g.quadraticCurveTo(x-r*.5,y-1,x,y+r*.45);g.quadraticCurveTo(x+r*.4,y,x+r,y-r*.2);g.stroke();
    }
  },2048);
}
export function buildGarden(scene) {
  let seed=37471;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const pick=arr=>arr[Math.floor(rand()*arr.length)];
  const art=scrollArt();
  const {face,block,rock,pole,disk,chunk,parts}=workshop(scene,art);
  const ink=0x273638,tile=0x334849,trim=0xd59a55,red=0x963d28,wood=0x724633;
  const slate=[0x496061,0x647373,0x35494e,0x879088,0x505e60];
  const jade=[0x416456,0x648364,0x2c5046,0x7e965f];
  const maple=[0xbf5037,0xd57548,0xa63b2a,0xd78e54,0xc65c3d,0x942f21];
  const sky=new T.Mesh(new T.CylinderGeometry(110,110,230,112,1,true),
    new T.MeshBasicMaterial({map:panorama(rand),side:T.BackSide,fog:false,depthWrite:false}));
  sky.renderOrder=-5;scene.add(sky);
  const sun=new T.Mesh(new T.CircleGeometry(4.5,48),new T.MeshBasicMaterial({color:0xe87950,fog:false}));
  scene.add(sun);
  const ambient=new T.HemisphereLight(0xfffaf2,0xc3d0d1,1.92);
  const key=new T.DirectionalLight(0xfff7eb,2.2);key.position.set(-14,26,10);
  scene.add(ambient,key);
  const lampMap=halo(),lights=[],moving=[],details=[],spots=portals;
  function glow(p,r,c,opacity=.64){
    const sprite=new T.Sprite(new T.SpriteMaterial({map:lampMap,color:c,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}));
    sprite.position.copy(p);sprite.scale.setScalar(r);scene.add(sprite);lights.push(sprite);return sprite;
  }
  function lantern(x,y,z,s=1){
    art?.lantern(x,y,z,s);
    pole(v(x,y,z),v(x,y-.56*s,z),.025*s,wood);
    rock(x,y-.75*s,z,.22*s,.32*s,.22*s,0xbc4733,0,true);
    for(const a of [-1,1])block(x,y-.75*s+a*.27*s,z,.29*s,.07*s,.27*s,trim);
    pole(v(x,y-s,z),v(x,y-1.36*s,z),.034*s,0xa93c2a);
    glow(v(x,y-.72*s,z+.09),1.17*s,0xf2ac62,.32);
  }
  function boulder(x,y,z,r,h){
    rock(x,y,z,r,h,r*(.71+rand()*.3),pick(slate),rand()*6);
    rock(x,y+h*.67,z,r*.76,h*.36,r*.65,pick(jade),rand()*6);
  }
  function isle(x,y,z,r,depth,c){
    // Chipped rim, faceted underside and long tapered shards.
    const ring=(i,t,h)=>v(x+t*r*Math.cos(i*TAU/40),y+h,z+t*r*Math.sin(i*TAU/40));
    disk(x,y,z,r,c);
    for(let i=0;i<40;i++){
      const d=depth*(.62+rand()*.35);
      face(ring(i,1,0),ring(i+1,1,0),ring(i+1,.97,-.34),ring(i,.97,-.34),0x9f9a7b);
      face(ring(i,.97,-.34),ring(i+1,.97,-.34),ring(i+1,.12,-depth),ring(i,.12,-depth),pick(slate));
      const p=ring(i,.88,-d*.39);
      rock(p.x,p.y,p.z,r*(.12+rand()*.1),d*.38,r*.16,pick(slate),rand()*6);
      const q=ring(i,1,0);
      if(i%3===0)rock(q.x,y-.12,q.z,r*.105,.22,r*.11,pick(jade));
    }
    rock(x,y-depth*.52,z,r*.86,depth*.5,r*.87,ink,0,true);
  }
  function softShadow(x,y,z,r){
    const m=new T.Mesh(new T.PlaneGeometry(r*2,r*2),new T.MeshBasicMaterial({map:lampMap,color:0x25332c,transparent:true,opacity:.38,depthWrite:false}));
    m.position.set(x,y+.018,z);m.rotation.x=-PI/2;scene.add(m);details.push(m);
  }
  function tree(x,y,z,size,colors){
    if(!trunks.some(([tx,tz])=>tx===x&&tz===z))obstacle(x,z,1.1*size,y,y+5.6*size,'tree');
    const base=v(x,y,z),p=(a,b,c)=>v(a,b,c).multiplyScalar(size).add(base);
    const joints=[base,p(-.32,2,.2),p(.38,4.1,-.1),p(.08,5.6,.2),p(-.92,7.8,0),p(-.18,9.6,0)];
    trunk(x,z,size*1.1,y,y+9.6*size,joints.map((point,i)=>({...point,r:size*(1.1-i*.18)})));
    for(let i=0;i<5;i++)pole(joints[i],joints[i+1],size*(1.1-i*.18),i%2?0x503c31:0x493831,size*(.95-i*.18));
    for(let k=0;k<8;k++)pole(p(0,1.4,0),p(2.2*Math.sin(k*PI/4),.02,2.2*Math.cos(k*PI/4)),.57*size,wood,.12*size);
    for(let i=0;i<14;i++){
      const a=i*2.4,t=i%3,r=i===13?.3:2.9+rand()*2-t*.7;
      const end=p(Math.cos(a)*r,7+t*1.35+rand()*.9,Math.sin(a)*r*.83);
      art?.sprig(end,size,colors,i);
      const joint=joints[2+t],elbow=joint.clone().lerp(end,.55).add(v(0,-.48*size,0));
      pole(joint,elbow,.39*size,0x4b392c,.25*size);pole(elbow,end,.26*size,wood,.08*size);
      for(let k=0;k<13;k++){
        const s=size*(k<3?1.6:.42+rand()*.69), dx=(rand()-.5)*size*3.6,dz=(rand()-.5)*size*2.8;
        rock(end.x+dx,end.y+rand()*size*.93,end.z+dz,s,s*(.32+rand()*.25),s*.85,pick(colors),rand()*6);
      }
      if(size>.9&&i%3===0)lantern(end.x,end.y,end.z,1.15);
    }
    softShadow(x,y,z,3.1*size);
  }
  function pine(x,y,z,s){
    obstacle(x,z,.19*s,y,y+2.9*s,'tree');
    const tip=v(x-.4*s,y+2.9*s,z);
    trunk(x,z,.19*s,y,tip.y,[{x,y,z,r:.19*s},{...tip,r:.065*s}]);
    pole(v(x,y,z),tip,.19*s,wood,.065*s);
    for(let k=0;k<5;k++){
      const b=tip.clone().add(v(k===4?0:(k%2?-.8:.8)*s,(k-4)*.44*s,.32*Math.sin(k)*s));
      pole(v(x-.3*s,b.y-.43*s,z),b,.07*s,wood);
      for(let i=0;i<6;i++)rock(b.x+(rand()-.5)*s,b.y+rand()*.3*s,b.z+(rand()-.5)*s,.68*s,.27*s,.65*s,pick(jade),rand()*6);
    }
  }

  // A full open gallery below the garden, supported by rock pillars.
  isle(0,-5.8,1.3,7.9,5.6,0x849f97);
  for(const [x,z,r] of pillars){
    pole(v(x,-5.8,z),v(x,0,z),r,0x485f60,r*.84);
    for(let k=0;k<9;k++){
      const dx=Math.cos(k*.7)*r*.8,dz=Math.sin(k*.7)*r*.8;
      rock(x+dx,-1.84,z+dz,r*.68,1.2+rand()*.65,r*.75,pick(slate),k);
      rock(x+dx,-5.2,z+dz,r*.6,1.25+rand(),r*.72,pick(slate),k);
    }
  }
  disk(.7,-5.775,2.6,3.52,0x397c79);disk(.7,-5.765,2.6,3.31,0x479e93);
  for(let i=0;i<25;i++){
    const x=Math.cos(i*3.8)*3.5+.7,z=Math.sin(i*3.8)*3.5+2.6;
    if(i%2)rock(x,-5.76,z,.46,.16,.4,0x71837d,i);
    else{
      const tip=v(x+.16,-5.5+rand()*.48,z);
      pole(v(x,-5.83,z),tip,.13,0x86e4d7,.02);
      glow(tip,1.24,0x69fff7);
    }
  }
  chunk('洞湖');
  for(let j=0;j<6;j++){
    const ripple=new T.Mesh(new T.RingGeometry(.96,1,42),new T.MeshBasicMaterial({color:0xe0ffff,transparent:true,depthWrite:false}));
    ripple.position.set(j<3?.32:2.36,-5.72,j<3?3:1.42);
    ripple.rotation.x=-PI/2;scene.add(ripple);
    moving.push(t=>{
      const f=(t*.44+j/3)%1;ripple.scale.setScalar(.07+f*1.37);ripple.material.opacity=.7*(1-f);
    });
  }
  const streamMat=new T.MeshBasicMaterial({color:0xc7dcd6,transparent:true,opacity:.69,side:T.DoubleSide,depthWrite:false});
  function falls(x,y,z,width,h){
    const sheet=new T.Mesh(new T.PlaneGeometry(width,h),streamMat);
    // Fade out the lower portion into spray above the clouds.
    const alpha=texture(128,(g,w,h)=>{
      const fade=g.createLinearGradient(0,0,0,h);
      fade.addColorStop(0,'white');fade.addColorStop(.63,'#adadad');fade.addColorStop(1,'black');
      g.fillStyle=fade;g.fillRect(0,0,w,h);
      for(let j=0;j<38;j++){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(rand()*w,0,rand()*5,h)}
    });
    sheet.material=streamMat.clone();sheet.material.alphaMap=alpha;
    sheet.position.set(x,y-h*.5,z);scene.add(sheet);details.push(sheet);
    for(let i=0;i<22;i++){
      const s=.015+rand()*.047;
      block(x+width*(rand()-.5),y-rand()*h*.78,z+rand()*.14,s,.2+rand()*1.4,s,pick([0xafdbcf,0xe0fffa,0x83d2c7]));
    }
    const strands=chunk('瀑布');
    moving.push(t=>strands.position.y=-(t*2%1.3));
    for(let j=0;j<6;j++)glow(v(x+Math.sin(j)*width*.6,y-h*.84+Math.cos(j)*.55,z),1.8,0xccffff,.25);
  }
  falls(2.9,-.6,.2,1.18,5);
  // The court is a slab, deliberately hollow underneath.
  disk(0,0,0,8.6,0xd9d4c0);
  pole(v(0,-.62,0),v(0,-.018,0),8.55,0x818375);
  for(let i=0;i<66;i++){
    const a=i*TAU/66,x=Math.cos(a)*8.52,z=Math.sin(a)*8.52;
    rock(x,-.48,z,.4+rand()*.5,.54+rand()*.36,.58,pick(slate),a);
    if(z<0||i%4===0)rock(x,-.03,z,.53,.18,.48,pick(jade));
    if(z<-.5&&i%3===0)boulder(x*.92,.1,z*.92,.74,.6+rand());
    if(z<0&&i%8===0)pine(x,.04,z,1+rand()*.32);
  }
  for(let i=0;i<105;i++){
    const a=rand()*TAU,r=rand()*8.15;
    disk(Math.sin(a)*r,.005+i*.00008,Math.cos(a)*r,.025+rand()*.43,pick([0xc7c49f,0xece2c2,0xd0cba8]),7);
  }
  for(let i=0;i<25;i++){
    const a=i*TAU/25,x=3*Math.cos(a),z=3*Math.sin(a)+2;
    block(x,.028,z,.55,.045,.34,0xf0e6ca,-a-PI/2);
  }
  chunk('庭院');
  tree(1.35,0,-4.55,1,maple);chunk('古树');
  isle(-20,4,-3,3.1,5.4,0xa2ab7b);
  tree(-20.7,4,-4.1,.54,jade);lantern(-19,6.5,-3);
  for(let i=0;i<7;i++)boulder(-15+rand()*2,4,-5+rand(),.68,1.5);
  chunk('松风台');
  // The reverse side of the moon island is a second, inverted garden.
  pole(v(13.5,2.12,-3),v(13.5,5.98,-3),3.25,0x566c66,3.84);
  disk(13.5,6,-3,3.85,0xc5c89a);disk(13.5,2.1,-3,3.25,0xc4ba96);
  for(let i=0;i<30;i++){
    const a=i*TAU/30,x=13.5+Math.sin(a)*3.56,z=-3+Math.cos(a)*3.56;
    rock(x,4,z,.69,1.5+rand()*.64,.64,pick(slate),a);
    rock(x,5.72,z,.55,.36,.65,pick(jade),a);
  }
  pine(15.8,6,-4.4,1.5);
  chunk('月岛');
  falls(15.1,5.92,.52,1.1,15);
  function arch(x,y,z,sign){
    art?.moon(x,y,z,sign,1.56,1.46,.17);
    const point=a=>v(x+Math.cos(a)*1.56,y+sign*(1.46+Math.sin(a)*1.56),z);
    for(let i=0;i<44;i++){
      const p=point(TAU*i/44),q=point(TAU*(i+1)/44);
      pole(p,q,.145,ink);pole(p.add(v(0,0,.12)),q.add(v(0,0,.12)),.043,0xf9c76c);
    }
    for(const d of [-1,1])block(x+d*1.3,y+sign*.22,z,.58,.48,.67,wood);
    const gate=glow(v(x,y+sign*1.5,z),4,0x8dc9c1,.56);
    moving.push(t=>gate.material.opacity=.4+.2*Math.cos(t*2));

  }
  arch(13.5,6,-3,1);arch(13.5,2.1,-3,-1);
  for(const sign of [1,-1]){
    const y=sign>0?6:2.1;
    for(let i=0;i<26;i++){
      const a=i*TAU/26;
      const p=v(13.5+Math.cos(a)*2.8,y+sign*.028,-3+Math.sin(a)*2.8);
      block(p.x,p.y,p.z,.49,.041,.24,0xe6c794,-a-PI/2);
      if(i%4===0){
        const end=p.clone().add(v(0,sign*.5,0));
        pole(p,end,.07,wood);
        rock(end.x,end.y,end.z,.15,.18,.15,0xffc060);
        glow(end,.86,0xffb45a);
      }
    }
  }
  chunk('月门');
  function roof(x,y,z,r,h,sign=1){
    if(sign>0)registerRoof(x,y,z,r,r,h);
    // Slightly swept eaves and radiating tile ribs.
    const p=(a,u,k)=>{
      const dx=[1,u,-1,-u][k],dz=[u,-1,-u,1][k];
      return v(x+dx*r*a,y+sign*(h*Math.abs(1-a)**1.8+.49*a**3*Math.abs(u)**3),z+dz*r*a);
    };
    for(let k=0;k<4;k++){
      for(let j=0;j<14;j++){
        const u=j/7-1,n=(j+1)/7-1;
        for(let i=0;i<4;i++){
          const a=i/4,b=(i+1)/4;
          face(p(a,u,k),p(a,n,k),p(b,n,k),p(b,u,k),j%2?tile:ink);
          if(i>0)pole(p(a,u,k),p(b,u,k),.024,0x587071);
        }
        const a=p(1,u,k),b=p(1,n,k);
        pole(a,b,.09,ink);pole(a.add(v(0,-.078*sign,0)),b.add(v(0,-.078*sign,0)),.034,trim);
      }
      const a=p(.05,-1,k),b=p(.65,-1,k),c=p(1.08,-1,k);
      pole(a,b,.087,ink);pole(b,c,.087,ink);
    }
    pole(v(x,y,z),v(x,y+sign*(h+.65),z),.13,0x5b4530,.045);
    rock(x,y+sign*(h+.4),z,.19,.22,.19,trim);
  }
  function pavilion(x,y,z,r,h,sign=1){
    art?.pavilion(x,y,z,r,h,sign);
    for(const dx of [-1,1])for(const dz of [-1,1]){
      const X=x+dx*r,Z=z+dz*r;
      if(sign>0&&r>=4){
        trunk(X,Z,.21,y,y+h);
        obstacle(X,Z,.21,y,y+h);
      }
      block(X,y+sign*h*.5,Z,.21,h,.21,red);
      block(X,y+sign*.17,Z,.38,.34,.38,0x625c50);
      block(X,y+sign*(h-.27),Z,.48,.17,.48,trim);
      if(sign>0&&dz>0)lantern(X,y+h-.2,Z+.32,.84);
    }
    for(const d of [-1,1]){
      block(x,y+sign*(h-.12),z+d*r,2*r+.92,.23,.26,red);
      block(x+d*r,y+sign*(h-.12),z,.26,.23,2*r+.92,red);
      for(let i=-3;i<=3;i++)block(x+r*i/3.3,y+sign*(h-.43),z+d*r,.05,.38,.07,trim);
    }
  }
  for(let j=0;j<3;j++){
    const x=-5,y=j*3.4,z=-2.5,r=4.5-j*.25;
    if(j>0){
      disk(x,y,z,j===1?7.5:7,0xc08654);
      pole(v(x,y-.19,z),v(x,y-.01,z),j===1?7.5:7,wood);
    }
    pavilion(x,y,z,r,2.76);
    for(let i=-8;i<=8;i++)block(x+i*r/8,y+1.24,z-r,.06,2.5,.1,wood);
    block(x,y+1.3,z-r-.06,r*2,2.6,.08,0xefa758);
    for(let i=-4;i<=4;i++)obstacle(x+i*r/4,z-r,.22,y,y+2.6);
    const r2=r+.91;
    if(j===2)roof(x,y+2.76,z,r2,1.56);
    else{
      // Open eaves around the upstairs walkway, leaving the central lift clear.
      for(let k=0;k<4;k++){
        const corner=(a,b)=>v(x+Math.cos(k*PI/2)*a-Math.sin(k*PI/2)*b,y+2.77+.33*(r2-a)+.38*(Math.abs(b)/r2)**4,z+Math.sin(k*PI/2)*a+Math.cos(k*PI/2)*b);
        for(let i=-9;i<9;i++){
          const a=i/9,b=(i+1)/9,edge=corner(r2,a*r2),next=corner(r2,b*r2);
          face(edge,next,corner(r,r*b),corner(r,r*a),i%2?tile:ink);
          pole(edge,next,.055,trim);pole(edge,corner(r,r*a),.032,0x587071);
        }
      }
    }
    chunk('楼'+j);
  }
  softShadow(-5,0,-2.5,4.5);
  pavilion(13.5,2.1,-4.35,1.25,2.46,-1);roof(13.5,-.36,-4.35,1.89,1.15,-1);
  chunk('倒阁');
  for(const [x,y,z,r] of [[5.5,4,-3,2.35],[-11.5,-2.6,6,1.28]]){
    pole(v(x,y-.32,z),v(x,y-.015,z),r*.94,wood,r);
    disk(x,y,z,r,0xbf905d);
    for(let k=0;k<18;k++){
      const a=k*TAU/18;
      pole(v(x,y+.007,z),v(x+r*Math.cos(a),y+.007,z+r*Math.sin(a)),.014,wood);
    }
  }
  pole(v(1.2,1,-4),v(5.5,3.8,-3),.44,wood,.31);
  pole(v(-11.5,-2.85,6),v(-6.25,-5.9,4.4),.26,wood);
  chunk('木台');
  for(const {a,b,w,len,ux,uz,id,from,to} of bridges){
    if(outer.has(from.id)||outer.has(to.id)){
      const n=v(-uz*w/2,0,ux*w/2);
      const marine=Math.min(a.y,b.y)<-12;
      const tint=marine?0x90b5ac:Math.max(a.y,b.y)>12?0x9ea796:0xc99e74;
      const count=Math.ceil(len/2);
      for(let j=0;j<count;j++){
        const p=a.clone().lerp(b,j/count),q=a.clone().lerp(b,(j+1)/count);
        face(p.clone().add(n),p.clone().sub(n),q.clone().sub(n),q.clone().add(n),j%3?tint:0xaa9e87);
        if(j%4===0){
          const at=p.addScaledVector(n,j%8?1:-1);
          pole(at.clone().add(v(0,-.3,0)),at.clone().add(v(0,1,0)),.085,wood);
          rock(at.x,at.y+1,at.z,.18,.24,.18,marine?0x82e9de:trim);
        }
      }
      const bridge=chunk('长道'+id);bridge.userData.outer=true;continue;
    }
    const count=Math.ceil(len/(w===6?1.25:.27)),yaw=-Math.atan2(uz,ux);
    function edge(k,s,h){
      return a.clone().lerp(b,k).add(v(-uz*s*w*.49,h,ux*s*w*.49));
    }
    for(let j=0;j<count;j++){
      const p=edge((j+.5)/count,0,-.073);
      block(p.x,p.y-.05,p.z,len/count+.007,.24,w,pick([0xbe8655,0xb07c4a,0xc28d5d,0xb38057]),yaw);
    }
    for(const side of [-1,1]){
      const n=Math.ceil(len/(w===6?5:1.55));
      pole(edge(0,side,-.15),edge(1,side,-.15),.092,wood);
      for(let j=0;j<=n;j++){
        const p=edge(j/n,side,.63);
        pole(edge(j/n,side,-.19),p,.07,red);
        rock(p.x,p.y,p.z,.095,.1,.095,trim);
        if(j<n){
          art?.rail(p,edge((j+1)/n,side,.63));
          pole(edge(j/n,side,.48),edge((j+1)/n,side,.48),.048,wood);
          pole(edge(j/n,side,.22),edge((j+1)/n,side,.22),.023,wood);
        }
      }
    }
    const bridge=chunk('桥'+id);bridge.userData.outer=w===3;
  }
  // A tea table, low stone stools, a shrine bell and stepping stones.
  pole(v(-2.75,.01,2),v(-2.75,.62,2),.27,0x655143,.37);
  pole(v(-2.75,.62,2),v(-2.75,.75,2),.84,wood);
  for(let i=0;i<4;i++){
    const x=Math.cos(i*PI/2),z=Math.sin(i*PI/2);
    pole(v(-2.75+x*.45,.75,2+z*.45),v(-2.75+x*.45,.89,2+z*.45),.085,0xfaf3de,.12);
    pole(v(-2.75+x*1.35,0,2+z*1.35),v(-2.75+x*1.35,.34,2+z*1.35),.3,0x978d73);
  }
  rock(-2.75,.92,2,.25,.19,.25,0x4a7469,0,true);
  obstacle(-2.75,2,.58,0,.74);
  softShadow(-2.75,.02,2,1.6);
  for(let k=0;k<7;k++)disk(-.7+Math.sin(k*.64),.024,6.8-k*1.42,.42,0xb6ac91,9);
  for(const [x,z] of [[-6,4.4],[6,4.6],[-2.5,-4],[6.9,-2.5]]){
    block(x,.62,z,.17,1.24,.17,wood);
    block(x,1.18,z,.42,.54,.42,0xffab4d);
    block(x,1.54,z,.65,.15,.65,ink);
    rock(x,1.72,z,.16,.19,.16,trim);glow(v(x,1.25,z+.25),1.77,0xffa034);
  }
  for(let i=0;i<220;i++){
    const a=rand()*TAU,r=6.65+rand()*1.8,x=r*Math.cos(a),z=r*Math.sin(a);
    const p=v(x,.019,z),h=rand()*.42+.07;
    face(p,v(x+.09,.02,z),v(x+.16,h,z+.08),v(x+.15,h,z+.08),pick(jade));
    if(i%3===0)rock(x+.15,h,z+.08,.079,.08,.075,pick([0xffdead,0xef5922,0xf6edd0]));
  }
  chunk('茶座');
  // A spring lotus catches both falling visitors and curious passers-by.
  const {x:sx,z:sz}=spring;
  disk(sx,.036,sz,1.13,0x467c71,24);
  disk(sx,.043,sz,.94,0x78a87a,24);
  for(let i=0;i<12;i++){
    const a=i*TAU/12;
    pole(v(sx,.05,sz),v(sx+Math.cos(a),.054,sz+Math.sin(a)),.018,0xcdd595);
    rock(sx+Math.cos(a)*.89,.085,sz+Math.sin(a)*.89,.27,.13,.14,i%2?0xffb7a1:0xf88156,a);
  }
  disk(sx,.061,sz,.23,trim,12);chunk('弹莲');
  for(const [x,y,z,r] of [[4,0,-3,3.2],[-5,3.4,-2.5,2.4],[-5,6.8,-2.5,2.4],[-6,0,4.4,1],[6,0,4.6,1],[15.2,6,-4,2],[2,-5.8,-3,4],[-3,-5.8,-3,3]]){
    softShadow(x,y,z,r);
  }
  for(const [x,z] of [[-6,4.4],[6,4.6],[-2.5,-4]]){
    const m=meshLight(x,z);
    function meshLight(x,z){
      const lamp=new T.Mesh(new T.PlaneGeometry(4.5,4.5),
        new T.MeshBasicMaterial({map:lampMap,color:0xff9019,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));
      lamp.rotation.x=-PI/2;lamp.position.set(x,.069,z);scene.add(lamp);return lamp;
    }
    moving.push(t=>m.material.opacity=(night?.78:.25)+.058*Math.sin(t*4+x));
  }
  const start=parts.length;
  buildValleys({art,block,pole,rock,face,disk,chunk,rand,pick,pine,tree,arch,falls,roof,pavilion,lantern,glow,moving});
  landmarks({art,block,pole,rock,face,disk,chunk,rand,pine,tree,roof,pavilion,lantern,glow,moving});
  registerFurnishings();
  // Each pair of red lanterns frames the wide seaward end of a ramp.
  for(const {a,b,ux,uz,w,len,deck} of docks){
    const at=(d,side,h=0)=>v(a.x+ux*d-uz*side,a.y+(b.y-a.y)*Math.max(0,d/len)+h,a.z+uz*d+ux*side);
    const half=w/2,n=Math.ceil(len/.52);
    for(let i=-1;i<n;i++){
      const l=i<0?-.65:i*len/n,r=(i+1)*len/n;
      face(at(l,half,.025),at(r,half,.025),at(r,-half,.025),at(l,-half,.025),i%2?0xc58c55:0xd9a66e);
      if(i>=0) pole(at(l,-half,.025),at(l,half,.025),.025,wood);
    }
    for(const k of [-1,1]){
      const edge=k*half;
      pole(at(0,edge,-.08),at(len,edge,-.08),.14,wood);
      const m=Math.ceil(len/3);
      for(let i=0;i<=m;i++){
        const d=i*len/m;
        pole(at(d,edge,-.42),at(d,edge,.58),.09,wood);
        if(i<m)pole(at(d,edge,.5),at((i+1)*len/m,edge,.5),.047,trim);
      }
      const p=at(len,edge,2.75),tip=at(len,edge-k*.54,2.75);
      pole(at(len,edge,-1.7),p,.11,red);
      pole(at(len,edge+k*.18,2.75),tip,.08,wood);
      lantern(tip.x,tip.y,tip.z,1.46);
    }
    chunk(deck.name+'灯渡');
  }
  for(const m of parts.slice(start))m.userData.outer=true;
  for(let i=0;i<24;i++){
    const x=(rand()>.5?1:-1)*(98+rand()*26),y=rand()*23-8,z=rand()*123-64,s=.25+rand()*1.45;
    rock(x,y,z,s,1.75*s,s,pick(slate),i);rock(x,y+s,z,s*.9,s*.71,s,pick(jade),i);
    if(i%3===0)pine(x,y+s,z,s*.66);
  }
  chunk('远峰');
  const dust=new T.BufferGeometry(),coords=new Float32Array(330*3);
  for(let i=0;i<coords.length;i++)coords[i]=(rand()-.5)*(i%3===1?23:41);
  dust.setAttribute('position',new T.BufferAttribute(coords,3));
  const flakes=new T.Points(dust,new T.PointsMaterial({color:0xffde75,size:.064,transparent:true,opacity:.84,depthWrite:false}));
  scene.add(flakes);
  const fish=new T.Group();
  for(let i=0;i<15;i++){
    const s=.16+Math.sin((i+1)*PI/16)*.59;
    rock(-i*.39,0,0,s*.85,s*.63,s*.54,i%4===0?0xce602f:0xf3c993,0,true);
  }
  for(const d of [-1,1]){
    face(v(-4.8,.1,0),v(-6.9,d*1.36,.22),v(-6.4,d*.42,0),v(-5.1,0,0),0xd6582b);
    face(v(-2,.12,0),v(-3.5,.47,d*1.45),v(-2.8,0,d*1.17),v(-1.55,0,.18*d),0xe27739);
    rock(-.62,.12,d*.26,.085,.1,.07,ink);
  }
  fish.add(chunk('云鲤'));scene.add(fish);
  let night=false;
  function palette(name,fog){
    night=name==='night';
    art?.night(night);
    const line=name==='line';
    scene.background=new T.Color(night?0x182739:line?0xf8f8ef:0xe2e5d9);
    scene.fog=new T.FogExp2(night?0x213550:line?0xf3f3eb:0xf0efe6,.0016+fog*.004);
    sky.material.color.set(night?0x304365:line?0xfffbf8:0xffffff);
    sun.material.color.set(night?0xffefbc:0xbe5640);
    ambient.intensity=night?1.42:1.92;key.intensity=night?1.45:2.2;
    ambient.color.set(night?0x89a9de:0xfffaf2);key.color.set(night?0xa0c5ff:0xfff7eb);
  }
  function update(t,cam,cut,low,target,distance){
    const scale=Math.max(1,distance/53);
    sky.scale.setScalar(scale*1.85);sun.scale.setScalar(scale*1.83);
    sky.position.copy(cam.position);
    sun.position.copy(cam.position).add(v(-43,-1,-83).multiplyScalar(scale*1.83));sun.quaternion.copy(cam.quaternion);
    flakes.rotation.y=t*.025;flakes.position.y=Math.sin(t*.32)*.62;
    fish.position.set(Math.sin(t*.083+.85)*25,11.6+Math.sin(t*.51)*1.64,-15+Math.cos(t*.083+.85)*6);
    fish.rotation.set(0,t*.083+.85,Math.cos(t*.51)*.17);
    moving.forEach(fn=>fn(t));
    art?.update(cam,low);
    for(const el of [...details,...lights,flakes,fish]){
      el.visible=(el===fish||el===flakes||el.position.distanceToSquared(target)<(low?38:58)**2)&&(!cut||el.position.y<cut)&&(!low||!el.isSprite||night||el.position.y<0);
    }
  }
  const fixed=parts.filter(m=>m.parent===scene);
  for(const section of fixed){
    section.geometry.computeBoundingBox();
    section.geometry.computeBoundingSphere();
  }
  return {parts:fixed,palette,update,spots,lampMap};
}
