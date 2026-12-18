import * as T from 'three';
import {v,nodes} from './terrain.js';
import {sea} from './frontier.js';

// Small, local motions share geometry. The hills beyond the player keep
// their long mist bands even as nearby dust and leaves change with the season.
export function weather(scene,soft){
  const group=new T.Group();scene.add(group);
  const card=new T.PlaneGeometry(1,1),gem=new T.IcosahedronGeometry(1,0),leaf=new T.OctahedronGeometry(1);
  let koiGuide=null;
  const anim=[],mats=new Map();
  function piece(parent,geo,c,x,y,z,w,h,d){
    if(!mats.has(c))mats.set(c,new T.MeshBasicMaterial({color:c}));
    const m=new T.Mesh(geo,mats.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m;
  }
  const mist=[];
  function cloud(x,y,z,w,h,rate,kind){
    const m=new T.Mesh(card,new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false}));
    m.scale.set(w,h,1);group.add(m);mist.push({x,y,z,w,h,m,rate,kind});
  }
  for(let i=0;i<32;i++){
    const a=i*2.4,r=30+i%4*28;
    cloud(r*Math.cos(a),i%3===0?sea+.7:3+i%6*3,r*Math.sin(a),63+i%3*18,7+i%4,.09,'hill');
  }
  for(let i=0;i<12;i++){
    cloud(62+3*Math.cos(i),-10,9+i%4,6,6,.24,'spray');
    cloud(-77+i%3*6-6,2,i%2?28:11,4,5,.12,'smoke');
    cloud(-43+6*Math.cos(i),4,-15+7*Math.sin(i),14,3,.07,'grove');
    cloud(137+i*5,sea+.5,-11,40,4,.11,'shore');
  }
  const wings=new T.BufferGeometry(),points=new T.BufferAttribute(new Float32Array(9*4*3),3);
  wings.setAttribute('position',points);
  const birds=new T.LineSegments(wings,new T.LineBasicMaterial({color:0x314344,transparent:true,opacity:.8}));
  birds.frustumCulled=false;group.add(birds);
  for(let i=0;i<3;i++){
    const crane=new T.Group();group.add(crane);
    piece(crane,gem,0xf8f5e2,0,0,0,.76,.31,.31);
    piece(crane,gem,0xfaf9e7,.91,.08,0,.65,.09,.09);
    piece(crane,gem,0xb74634,1.49,.14,0,.16,.12,.11);
    piece(crane,leaf,0x3b3e3c,1.8,.09,0,.34,.058,.05);
    const arms=[];
    for(const s of [-1,1]){
      const a=new T.Group();crane.add(a);arms.push(a);
      piece(a,gem,0xfff7e7,0,0,s*.7,.49,.102,.94);
      piece(a,leaf,0x253139,-.23,0,1.51*s,.34,.08,.62);
      piece(crane,leaf,0x413133,-1.13,0,s*.09,.65,.03,.03);
    }
    anim.push(t=>{
      const a=t*.12+i*.29;
      crane.position.set(-67+15*Math.sin(a),-5+i+Math.cos(a*3),92+15*Math.cos(a));
      crane.rotation.y=a;arms[0].rotation.x=-(arms[1].rotation.x=.51*Math.sin(t*3+i));
    });
  }
  const drifter=new T.Group();group.add(drifter);
  piece(drifter,gem,0x533122,0,.22,0,3.3,.61,.81);
  piece(drifter,leaf,0x463526,0,2.6,0,.094,2.66,.12);
  for(let i=0;i<6;i++)piece(drifter,gem,0xd99561,.26,1.42+i*.62,0,1.92-i*.14,.51,.23);
  anim.push(t=>{
    drifter.position.set(164+12*Math.cos(.085*t),sea+.09*Math.cos(t*2),-27+12*Math.sin(.085*t));
    drifter.rotation.y=-.085*t-1.57;
  });
  const pond=new T.Group();group.add(pond);
  for(let i=0;i<8;i++){
    const koi=new T.Group();pond.add(koi);
    piece(koi,gem,0xf5e7cc,0,0,0,.17,.084,.44);
    piece(koi,gem,0xe4743a,0,.045,.15,.15,.074,.22);
    const tail=piece(koi,leaf,0xca6530,0,0,-.42,.17,.05,.19);
    const ring=new T.Mesh(new T.RingGeometry(.967,1,32),new T.MeshBasicMaterial({transparent:true,depthWrite:false,color:0xf9ffff}));
    ring.rotation.x=-Math.PI/2;pond.add(ring);
    anim.push(t=>{
      const a=t*.43+i*.78,r=3+i*.65;
      koi.position.set(-4+r*Math.cos(a),-8.925,60+r*Math.sin(a));
      koi.rotation.y=-a;
      if(koiGuide){
        const dx=koiGuide.x-koi.position.x,dz=koiGuide.z-koi.position.z;
        const mix=.93-.13*Math.cos(t+i);
        koi.position.x+=dx*mix+1.5*Math.cos(a);
        koi.position.z+=dz*mix+1.5*Math.sin(a);
        koi.rotation.y=Math.atan2(koiGuide.x-koi.position.x,koiGuide.z-koi.position.z);
      }
      tail.rotation.y=.45*Math.sin(t*6+i);
      const k=(t*.28+i*.18)%1;
      ring.position.set(-4+r*Math.cos(a-k*1.53),-8.89,60+r*Math.sin(a-k*1.53));
      if(koiGuide){ring.position.x=koi.position.x;ring.position.z=koi.position.z}
      ring.scale.setScalar(.14+k*1.17);ring.material.opacity=.55*(1-k);
    });
  }
  for(let i=0;i<7;i++){
    const l=new T.Group();group.add(l);l.position.set(-86+i*3,3,19);
    piece(l,leaf,0x604334,0,-.4,0,.035,.49,.035);
    piece(l,gem,0xc8512f,0,-1,0,.32,.48,.32);
    piece(l,leaf,0xffb25a,0,-1.65,0,.06,.33,.06);
    anim.push(t=>l.rotation.z=.18*Math.sin(t*1.8+i*.48));
  }
  const specks=new T.InstancedMesh(leaf,new T.MeshBasicMaterial(),140),obj=new T.Object3D(),dye=new T.Color();
  specks.frustumCulled=false;group.add(specks);
  return function tick(t,cam,target,settings,under,low,player){
    group.visible=!under;if(under)return;
    const night=settings.universe==='night',rain=settings.universe==='rain',fog=settings.fog??.5;
    const autumn=target.distanceTo(nodes.maple.p)<23,winter=target.distanceTo(nodes.snow.p)<25||target.z< -128;
    for(const {x,y,z,w,h,m,rate,kind} of mist){
      const plume=kind==='smoke'||kind==='spray',k=(t*rate+z*.17+x*.63+200)%1;
      m.visible=Math.hypot(x-target.x,z-target.z)<(low?52:98)&&fog>0;
      if(!m.visible)continue;
      m.position.set(x+(plume?1:8)*Math.sin(t*rate+z),y+(plume?k*5:Math.sin(t*rate*2+x)),z);
      m.quaternion.copy(cam.quaternion);
      m.material.color.setHex(night?0x90b5ca:0xfffdf1);
      m.material.opacity=(plume?.59*Math.sin(k*Math.PI):.42)*fog*(rain?1.55:1);
      if(plume)m.scale.set(w*(.42+k),h*(.36+k),1);
    }
    koiGuide=player?.d.gift==='御水'&&player.p.distanceTo(nodes.lotusLake.p)<12?player.p:null;
    for(const fn of anim)fn(t);
    pond.visible=target.distanceTo(nodes.lotusLake.p)<44;
    birds.visible=!night;
    birds.position.set(-39+(t*2.3)%78,14+Math.cos(t*.4),-22);
    for(let i=0;i<9;i++){
      const a=i*1.2,b=Math.sin(t*.86+i*.5)+a*.25,z=i%2?i:-i;
      for(let j=0;j<4;j++){
        const s=j===0?-1:j===3?1:0;
        points.setXYZ(i*4+j,a+.57*s,b+Math.abs(s)*(.18+.22*Math.sin(t*4+i)),z+s*.2);
      }
    }
    points.needsUpdate=true;
    specks.count=low?38:112;
    for(let i=0;i<specks.count;i++){
      const k=(t*(winter?.093:.067)+i*.678)%1,a=t*.71+i*2.4;
      obj.position.set(target.x+12*Math.sin(i*73)+.93*Math.sin(a),target.y+(night?1.5+Math.sin(a)*1.5:(1-k)*12-2),target.z+11*Math.cos(i*17)+Math.cos(a));
      obj.rotation.set(a,2*a,Math.sin(a));
      obj.scale.setScalar(night?.044:winter?.037:.063);
      if(!night&&!winter)obj.scale.multiply(v(1,.29,2.28));
      obj.updateMatrix();specks.setMatrixAt(i,obj.matrix);
      specks.setColorAt(i,dye.setHex(night?0xffdf7a:winter?0xf7fffe:autumn?0xc55c2f:rain?0xafd6c8:i%3?0x87a27a:0xdbac61));
    }
    specks.instanceMatrix.needsUpdate=specks.instanceColor.needsUpdate=true;
  };
}
