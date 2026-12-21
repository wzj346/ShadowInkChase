import {outer} from './frontier.js';
import {facade,trunk} from './shadow.js';
import {v,registerRoof,regions,townRooms,nodes,bridges,docks,obstacle,wall} from './terrain.js';
import {sceneryPoint} from './scenery.js';
import {buildGallery} from './town-gallery.js';
import {buildAlleys} from './town-art.js';

// Keep the main line of travel clear, including approaches to each bridge.
export function buildValleys(api){
  const {art,block,pole,rock,face,disk,chunk,rand,pick,pine,tree,arch,falls,roof,pavilion,lantern,glow,moving}=api;
  const tau=Math.PI*2;
  const moss=[0x647b5a,0x416c5c,0x85a464],red=[0xaf4828,0xe98133,0x9c251e,0xea521b];
  const cliff=[0x41585c,0x5f7472,0x38474e,0x81948a],ice=[0xdae4e3,0xb8cfd0,0xf9f9ed];
  function house(x,y,z,s,open){
    art?.house(x,y,z,s,open);
    registerRoof(x,y+2.78*s,z,2.44*s,2.03*s,1.38*s,true);
    if(open){
      // Two opposing doorways. Keep the centre walkable and climb only the walls.
      for(const side of [-1,1]){
        const X=x+side*2*s,Z=z+side*1.55*s;
        facade(X,z,.12*s,1.67*s,y,y+2.9*s);
        block(x,y+2.48*s,Z,4*s,.84*s,.13*s,0xf7ead1);
        block(X,y+1.45*s,z,.16*s,2.9*s,3.2*s,0xf7ead1);
        wall(X,z,.12*s,1.67*s,y,y+2.9*s);
        wall(x,Z,.6*s,.065*s,y+2.06*s,y+2.9*s,'lintel');
        for(const dir of [-1,1]){
          block(x+dir*1.3*s,y+1.05*s,Z,1.4*s,2.1*s,.13*s,0xf7ead1);
          facade(x+dir*1.3*s,Z,.7*s,.1*s,y,y+2.9*s);
          wall(x+dir*1.3*s,Z,.7*s,.14*s,y,y+2.9*s);
        }
      }
      block(x,y+.018,z,3.9*s,.036,3*s,0xa07252);
    }else{
      facade(x,z,2.05*s,1.67*s,y,y+2.9*s);
      block(x,y+1.45*s,z,4*s,2.9*s,3.2*s,0xf7ead1);
      wall(x,z,2.05*s,1.67*s,y,y+2.9*s,'house');
    }
    for(const side of [-1,1]){
      block(x+1.82*s*side,y+1.45*s,z+1.62*s,.18*s,2.9*s,.15*s,0x823b2a);
      block(x+1.22*s*side,y+1.55*s,z+1.62*s,.77*s,.98*s,.13*s,0xf1a448);
      for(let k=-1;k<=1;k++)block(x+(1.22*side+k*.24)*s,y+1.55*s,z+1.7*s,.04*s,.98*s,.05*s,0x4b3a32);
      const at=(i,j)=>v(x+i*2.44*s,y+(j===0?4.16:2.78)*s,z+j*2.03*s);
      face(at(-1,0),at(1,0),at(1,side),at(-1,side),0x34464c);
      for(let k=-8;k<=8;k++)pole(at(k/8,0),at(k/8,side),.045*s,0x556160);
      block(x+2.05*side*s,y+2.2*s,z,.25*s,3.18*s,3.4*s,0xf6ebd4);
      block(x+2.05*side*s,y+3.98*s,z,.4*s,.23*s,3.67*s,0x2a4046);
    }
    if(!open)block(x,y+s,z+1.66*s,1.15*s,2.09*s,.13*s,0x593932);
    lantern(x+.84*s,y+2.58*s,z+1.93*s,s*.84);
  }
  for(const [id,x,y,z,r,name] of regions){
    if(outer.has(id))continue;
    const snow=id==='snow'||id==='temple';
    const water=['pool','mirror','lotusLake'].includes(id);
    const light=water?0x7aa7a2:snow?0xe7eeea:id==='town'?0xc0b5a3:id==='maple'?0xd3a76c:0xb1bca4;
    const depth=id==='falls'?9:Math.min(55,r*.82);
    pole(v(x,y-depth*.71,z),v(x,y-.02,z),r*.48,0x536964,r);
    pole(v(x,y-depth,z),v(x,y-depth*.69,z),.36,0x364851,r*.48);
    disk(x,y,z,r,light);
    for(let i=0;i<32;i++){
      const a=i*tau/32,h=depth*(.37+rand()*.28);
      const xx=x+r*Math.sin(a)*.85,zz=z+r*Math.cos(a)*.85;
      rock(xx,y-h,zz,r*.18,h,r*.22,pick(cliff),a);
    }
    chunk(name);
    const lanes=bridges.filter(b=>b.from.id===id||b.to.id===id).map(b=>
      (b.from.id===id?b.b:b.a).clone().sub(nodes[id].p).setY(0).normalize());
    const landings=docks.filter(d=>d.deck.id===id);
    function clear(dx,dz,padding){
      if(landings.some(({ux,uz})=>dx*ux+dz*uz>0&&Math.abs(dx*uz-dz*ux)<2.2+padding))return false;
      return lanes.every(d=>dx*d.x+dz*d.z<0||Math.abs(d.x*dz-d.z*dx)>padding+1.4);
    }
    for(const d of lanes){
      for(let i=1;i<r;i+=1.25){
        const px=x+i*d.x,pz=z+i*d.z;
        block(px,y+.025,pz,1.02,.05,1.95,water?0xb8ab87:snow?0xc1cccc:0xe5d1ad,-Math.atan2(d.z,d.x));
      }
      const p=nodes[id].p.clone().addScaledVector(d,r-1.3);
      p.x+=d.z*1.76;p.z-=d.x*1.76;
      pole(p,p.clone().add(v(0,1.54,0)),.094,0x5a3d2a);
      rock(p.x,y+1.6,p.z,.27,.34,.27,0xffb74e);
      block(p.x,y+1.97,p.z,.6,.12,.6,0x38474a);
    }
    if(id==='falls'){
      for(const side of [-1,1]){
        const a=x+side*6.5;
        pole(v(a,-11,z),v(a,y-.8,z),2.18,0x45625c,2.63);
        for(let j=0;j<7;j++)rock(a+rand()*3-1.5,-3,z-rand()*3,2,7.96,2.71,pick(cliff));
      }
      chunk('瀑崖');
      falls(x,y,z+r,10,y+11.7);falls(x+7,y,z+r-1,3,y+11.7);
      for(let i=0;i<r/3;i++)disk(x,y+.014+i*.005,z+3*i,5.4+rand()*.72,0x63b5ae,20);
    }
    if(id==='lotusLake'||id==='steps'){
      disk(x,y+.09,z,1.14,0x518574,14);
      for(let i=0;i<12;i++){
        const a=i*tau/12;
        rock(x+.78*Math.cos(a),y+.21,z+.78*Math.sin(a),.32,.23,.28,i%2?0xffd8b5:0xff9774,a);
      }
      disk(x,y+.18,z,.47,0xf3b950,14);chunk('弹莲');
    }
    if(id==='temple'||id==='mirror')arch(x,y,z,1);
    if(id==='temple'||id==='east'){
      const floors=id==='temple'?3:2;
      const half=id==='temple'?22:12,back=z-r*.49;
      for(let i=0;i<floors;i++){
        const s=half-i*2.5;
        pavilion(x,y+8*i,back,s,8);
        roof(x,y+8*i+7.9,back,s+2,5);
      }
      chunk(name+'楼');
    }else if(id==='town'){
      for(const side of [-1,1])for(const row of [16,35])for(let i=-3;i<=3;i++){
        const dx=i*13;
        if(Math.hypot(dx,row)>r-8||!clear(dx,row*side,6))continue;
        house(x+dx,y,z+side*row,2+rand()*.42,townRooms.some(([a,b])=>a===dx&&b===row*side));chunk('水巷民居');
      }
      buildGallery(api,x,y,z);
      buildAlleys(api);
      art?.street(x,y,z);
      for(let i=-20;i<=20;i++){
        block(x+i*1.75,y+.04,z,1.67,.08,3.85,0xe0cfac);
        for(const d of [-1,1])lantern(x+i*1.75,y+3.5,z+3.05*d,.81);
      }
      for(const d of [-1,1])pole(v(x-36,y+3.5,z+3.05*d),v(x+36,y+3.5,z+3.05*d),.04,0x793421);
    }else if(id==='bamboo'){
      for(let i=0;i<105;i++){
        const a=rand()*tau,rho=7.1+rand()*(r-7.6),dx=rho*Math.cos(a),dz=rho*Math.sin(a);
        if(dz>2&&Math.abs(dx)<8||!clear(dx,dz,.25))continue;
        const site=sceneryPoint(id,x+dx,z+dz,.15);
        if(!site)continue;
        const [u,w]=site;
        const p=v(u,y,w),s=4+rand()*9,t=p.clone().add(v(rand()*1.1-.55,s,rand()-.5));
        obstacle(u,w,.12,y,t.y,'bamboo');
        trunk(p.x,p.z,.099,y,t.y,[{...p,r:.099},{...t,r:.067}]);
        pole(p,t,.099,pick(moss),.067);
        art?.roots(p.x,p.y,p.z,.9);
        for(let j=1;j<8;j++){
          const u=p.clone().lerp(t,j/8);
          block(u.x,u.y,u.z,.23,.063,.23,0x96aa65);
          if(j>3)rock(u.x+.42*Math.cos(i+j),u.y,u.z,.76,.135,.27,pick(moss),i+j);
          if(j>3)art?.sprig(u,1,moss,i+j,true);
        }
      }
    }else if(id==='star'||id==='steps'){
      const p=v(x,y+4.8,z);
      rock(x,y+4.8,z,.78,.78,.78,0xf9b34a);
      glow(p,6.5,0xffd374,.94);
      chunk('星核');
      for(let j=0;j<3;j++){
        const at=i=>v((3+j*.52)*Math.cos(i*tau/42),0,(3+j*.52)*Math.sin(i*tau/42));
        for(let i=0;i<42;i++){
          pole(at(i),at(i+1),.072,j===1?0x3e5c69:0xdca44e);
          if(i%6===0){const u=at(i);rock(u.x,0,u.z,.17,.17,.17,0xf2cc69)}
        }
        art?.orbit(3+j*.52);
        const orbit=chunk('星轨');orbit.position.copy(p);orbit.userData.dynamic=true;
        moving.push(t=>orbit.rotation.set(.53+j,t*(.31+j*.06),j*.46));
      }
    }else if(id==='ferry'||id==='elbow'||id==='bend'){
      pavilion(x,y,z,5,6);roof(x,y+6,z,6.4,3);chunk('歇脚亭');
    }
    chunk(name+'景');
    for(let i=0;i<48;i++){
      const a=i*tau/48,rho=(.58+rand()*.36)*r;
      const dx=Math.cos(a)*rho,dz=Math.sin(a)*rho,xx=x+dx,zz=z+dz;
      if(!clear(dx,dz,.82)||dz>0&&Math.abs(dx)<r*.7&&!water)continue;
      const size=1.4+rand()*1.35;
      if(water){
        disk(xx,y+.028+i*.001,zz,.9*size,0x448567,11);
        art?.lotus(xx,y+.028+i*.001,zz,.9*size);
        if(size>.85){
          const u=xx+.68*size,w=zz-.08;
          rock(u,y+.083+i*.001,w,.084,.068,.09,0x9edcd1);
          rock(u-.033,y+.132+i*.001,w+.03,.031,.026,.032,0xfafffc);
        }
        for(let j=0;j<6;j++)rock(xx+.29*Math.cos(j),y+.15,zz+.29*Math.sin(j),.32,.22,.22,j%2?0xffadac:0xfbe4ca,j);
      }else if(id==='ruin'||id==='ridge'||id==='reef'){
        const h=1.5+rand()*7;
        const site=sceneryPoint(id,xx,zz,1.24);
        if(!site)continue;
        const [u,w]=site;
        rock(u,y,w,1.31,h,1.32,id==='reef'?pick([0x479796,0x62b8b9,0x95efe5]):pick(cliff),a);
        obstacle(u,w,1.24,y,y+h*.85,'rock');
        if(id==='reef'&&i%4===0)glow(v(u,y+h*.72,w),3.4,0x6fffee);
      }else if(id==='teaHill'){
        for(let j=-2;j<=2;j++)rock(xx+.88*j,y+.34,zz,.66,.68,.76,pick(moss),a);
      }else if(id==='reed'){
        for(let j=0;j<9;j++){
          const base=v(xx+rand()-.5,y,zz+rand()-.5),tip=base.clone().add(v(.46,1.28+rand(),0));
          pole(base,tip,.024,0x9a985b);rock(tip.x,tip.y,tip.z,.14,.45,.15,0xffedcb);
        }
      }else if(i%3===0&&id!=='bamboo'){
        const site=sceneryPoint(id,xx,zz,size*.32);
        if(!site)continue;
        const [u,w]=site;
        pine(u,y,w,size*1.54);
        if(snow)rock(u-.62,y+4.72*size,w,1.36,.51,1.27,pick(ice));
      }else{
        const site=sceneryPoint(id,xx,zz,.76),tint=pick(snow?ice:moss);
        if(!site)continue;
        const [u,w]=site;
        rock(u,y,w,.83,size*.52,.74,tint,i);
        obstacle(u,w,.76,y,y+size*.46,'boulder');
      }
    }
    if(id==='maple'||id==='ferry'){
      tree(x-r*.5,y,z-r*.25,id==='maple'?1.31:.46,red);
      if(id==='maple')tree(x+5,y,z-6,.82,red);
    }
    chunk(name+'林');
  }
}
