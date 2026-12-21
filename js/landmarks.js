import {v,docks,obstacle,wall} from './terrain.js';
import {sceneryPoint} from './scenery.js';
import {frontier,sea} from './frontier.js';

export function landmarks(api){
  const {art,rock,block,pole,face,disk,chunk,tree,pine,glow,roof,pavilion,lantern,moving,rand}=api;
  const wood=0x653f32,tile=0x364b52,ruby=0xbd4635,cream=0xf6e5bd,gold=0xf5ad50,jade=0x54877b;
  const tau=Math.PI*2;
  function turn(name,x,y,z,rotate){
    const m=chunk(name);m.position.set(x,y,z);m.userData.dynamic=true;
    moving.push(t=>rotate(m,t));
  }
  function mill(x,y,z,wind){
    const h=wind?7:3;
    obstacle(x,z,wind?1.42:.4,y,y+h,'mill');
    pole(v(x,y,z),v(x,y+h,z),wind?1.5:.4,wood,.32);chunk('轮架');
    const at=(a,r)=>v(Math.sin(a)*r,Math.cos(a)*r,0);
    for(let i=0;i<16;i++){
      const a=i*tau/16;
      if(wind&&i%4)continue;
      if(wind)face(at(a,.36),at(a,4),at(a+.32,3.9),at(a+.16,.76),cream);
      else {
        pole(at(a,2.8),at(a+tau/16,2.8),.14,wood);
        const p=at(a,2.8);block(p.x,p.y,0,.45,.35,1.25,wood);
      }
      pole(v(),at(a,wind?4:2.8),.083,gold);
    }
    turn('风水轮',x,y+h,z+.83,(m,t)=>m.rotation.z=t*(wind?.67:.26));
  }
  function sail(x,y,z,s){
    art?.sail(x,y,z,s);
    rock(x,y+.36,z,3*s,.65*s,1*s,wood,0,true);
    pole(v(x,y,z),v(x,y+5*s,z),.077,wood);
    for(let i=0;i<5;i++){
      const dy=y+(1.3+i*.69)*s,w=(3.2-.25*i)*s;
      block(x,dy,z+.12*Math.sin(i),w,.72*s,.11,i%2?0xcf6742:ruby);
      block(x,dy-.3*s,z+.16,w+.14,.053,.1,wood);
    }
  }
  function arch(x,y,z){
    for(let i=0;i<20;i++){
      const p=k=>v(x+3.8*Math.cos(k*Math.PI/20),y+5.7*Math.sin(k*Math.PI/20),z);
      pole(p(i),p(i+1),.42,i%5?0xb7c8b5:gold);
    }
  }
  function fungus(x,y,z,h){
    obstacle(x,z,h*.12,y,y+h,'tree');
    pole(v(x,y,z),v(x+.25,y+h,z),h*.12,cream,h*.07);
    rock(x+.25,y+h,z,h*.49,h*.25,h*.49,0x7774a4,0,true);
    for(let j=0;j<6;j++)rock(x+.25+h*.28*Math.cos(j),y+h*1.2,z+h*.28*Math.sin(j),.15,.1,.15,cream);
    glow(v(x+.25,y+h*.89,z+.6),h*.72,0x72e6de);
  }
  for(const [id,x,y,z,r,name,,,kind] of frontier){
    const back=z-r*.5;
    if(kind==='whale'||id==='mirrorSky'){
      pole(v(x,y-9,z),v(x,y-.04,z),1,tile,r);
      disk(x,y,z,r,id==='mirrorSky'?0x8ecfd3:0xcde0dd);
    }
    // Leave an open lane through the centre and an uneven edge on the coast.
    const landings=docks.filter(d=>d.deck.id===id);
    for(let k=0;k<31;k++){
      const a=k*2.4,d=r*(.66+.28*rand()),u=x+d*Math.cos(a),w=z+d*Math.sin(a);
      if(w>z&&Math.abs(u-x)<r*.6)continue;
      if(landings.some(({ux,uz})=>(u-x)*ux+(w-z)*uz>0&&Math.abs((u-x)*uz-(w-z)*ux)<3))continue;
      const s=1.3+rand()*2.2;
      const soft=['reed','coral','palace','bone'].includes(kind);
      const site=soft?[u,w]:sceneryPoint(id,u,w,kind==='lantern'||kind==='spirit'?.45:1.25*s);
      if(!site)continue;
      const [px,pz]=site;
      if(['ice','aurora','meteor'].includes(kind)){
        pole(v(px,y,pz),v(px+s*.71,y+s*4.6,pz),s*.82,k%2?0x7ebabc:0xc7e7ee,.03);
        for(let n=0;n<4;n++)obstacle(px+s*.71*(n+.5)/4,pz,s*.82*(1-n/4),y+s*1.15*n,y+s*1.15*(n+1),'ice');
      }else if(['grove','hollow','spa','bell','mill'].includes(id)&&k%3===0)pine(px,y,pz,s*1.45);
      else if(kind==='mushroom'&&k%2)fungus(px,y,pz,s*2);
      else if(kind==='lantern'||kind==='spirit'){
        wall(px,pz,.31,.31,y,y+.7,'lantern');
        block(px,y+.36,pz,.51,.68,.51,kind==='spirit'?0x47cabb:gold);
        block(px,y+.04,pz,.73,.12,.73,wood);glow(v(px,y+.47,pz),2.3,kind==='spirit'?0x62eeef:0xffac43);
      }else if(kind==='reed'){
        for(let j=0;j<8;j++){
          const q=v(u+rand(),y+1+rand(),w+rand());
          pole(v(q.x-.38,y,q.z),q,.03,0xaaa057);rock(q.x,q.y,q.z,.14,.35,.14,cream);
        }
      }else if(kind==='coral'||kind==='palace'||kind==='bone'){
        for(let j=-2;j<=2;j++){
          const p=v(u+j*.56,y+1.6+rand()*1.5,w+.35*Math.sin(j));
          pole(v(u,y,w),p,.13,k%2?0xe7624d:0xf0a882,.05);
          rock(p.x,p.y,p.z,.2,.35,.2,0xff8880);
        }
      }else{
        rock(px,y,pz,s*1.4,s*.5,s,y< -11?0xe3d0a0:0x7c9588,a);
        obstacle(px,pz,s*1.13,y,y+s*.45,'shore');
      }
    }
    chunk(name+'岸');
    if(['market','rain','bell','palace','spirit','mill'].includes(kind)){
      const size=kind==='palace'?24:6,h=kind==='palace'?9:5;
      for(let i=0;i<(kind==='palace'?3:1);i++){
        const base=y+i*h;
        pavilion(x,base,back,size-i-.5,h);roof(x,base+h,back,size-i+1,h*.55);
        for(const side of [-1,1])lantern(x+side*(size-i-.8),base+h,back+size-.61,1.2);
      }
      if(kind==='palace')for(const s of [-1,1]){
        rock(x+s*7,y+2,back+4,.85,.85,.85,0xb6ffe9);glow(v(x+s*7,y+2,back+4),5,0x74ffef);
      }
      if(kind==='bell'){
        obstacle(x-1,back,1.24,y+.1,y+2.8,'bell');
        pole(v(x-1,y+.78,back),v(x-1,y+2.8,back),1.24,0xb18641,.65);
        rock(x-1,y+.66,back,.27,.57,.27,gold);
      }
      if(kind==='mill')mill(x+5,y,back,false);
      if(kind==='market'){
        // Keep the stall row beside the station, clear of both bridge lanes.
        for(let i=-1;i<=1;i++){
          const u=x-9+i*5,w=z+7;
          wall(u,w,1.65,.66,y,y+1.33,'stall');
          wall(u,w,1.86,1.3,y+2.59,y+2.81,'lintel');
          block(u,y+.78,w,3.3,.2,1.32,wood);
          for(let k=-3;k<=3;k++){
            block(u+k*.53,y+2.7,w,.55,.21,2.6,k%2?cream:ruby);
            rock(u+k*.4,y+1.09,w,.24,.24,.24,k%2?gold:jade);
          }
          for(const s of [-1,1])pole(v(u+1.5*s,y,w),v(u+1.5*s,y+2.68,w),.07,wood);
        }
        sail(x+r+10,sea,z+7,1);
      }
      if(kind==='rain')for(let i=0;i<28;i++)pole(v(x-3.7+i*.27,y+3.25,back+3.5),v(x-3.7+i*.27,y+2+rand(),back+3.5),.06,gold);
    }
    if(kind==='wind')mill(x,y,back,true);
    if(['port','sail'].includes(kind)){
      for(let i=-1;i<=1;i++){
        sail(0,0,0,1.24+.26*i);
        turn('泊舟',x+8*i,sea,z-r-8+Math.abs(i)*3,(m,t)=>{
          m.position.y=sea+.09*Math.sin(1.6*t+i*2);
          m.rotation.set(.04*Math.cos(t+i),.21*i,.033*Math.cos(t*1.26+i));
        });
      }
      for(let i=0;i<r/.91;i++)block(x,y-.05,z+i*.91,3,.17,.88,wood);
      for(const s of [-1,1])for(let i=0;i*3.3<r;i++)pole(v(x+s*1.6,y-1,z+i*3.3),v(x+s*1.6,y+.65,z+i*3.3),.13,wood);
      if(kind==='port'){
        const a=x-9,w=z-3;
        obstacle(a,w,2,y,y+10.1,'tower');
        for(let i=0;i<6;i++)pole(v(a,y+i*1.68,w),v(a,y+(i+1)*1.68,w),2-.18*i,i%2?cream:ruby,1.82-.18*i);
        disk(a,y+10.1,w,2.05,tile);rock(a,y+11,w,.91,1.2,.91,gold);roof(a,y+12,w,2.3,1.6);
        glow(v(a,y+11,w),7,0xffbc54);
      }
    }
    if(kind==='palm'||kind==='shell'){
      for(let i=-2;i<=2;i++){
        const base=v(x+4*i,y,back+.72*i*i),tip=base.clone().add(v(i,6+Math.sin(i*5),0));
        obstacle(base.x,base.z,.37,y,tip.y,'tree');
        pole(base,tip,.37,wood,.18);
        for(let k=0;k<10;k++){
          const a=k*tau/10,p=tip.clone().add(v(Math.cos(a)*2,-.22,Math.sin(a)*2));
          rock(p.x,p.y,p.z,2.48,.33,.67,k%2?jade:0x698947,-a);
        }
      }
      if(kind==='palm')disk(x,y+.04,back+2,3.7,0x49bab0);
      else for(let j=-4;j<=4;j++)pole(v(x,y,back+4),v(x+Math.sin(j*.3)*4,y+Math.cos(j*.3)*4,back+4),.13,0xffbfa7,.68);
    }
    if(kind==='bone'||kind==='spine'){
      // Keep the full archway together, parallel to the road. The original
      // rows lay across the station and both central approaches.
      const bone=kind==='bone',u=x+(bone?12:-1),front=z-(bone?0:18);
      for(let i=-4;i<=4;i++){
        const w=front+2.3*i,h=6.9-.21*i*i;
        for(const side of [-1,1]){
          obstacle(u+side*5,w,bone?.3:1.49,y,y+(bone?h*.4:h*.85),'rib');
          if(bone){
            const p=j=>v(u+side*5*Math.cos(j*.31),y+h*Math.sin(j*.31),w);
            for(let j=0;j<5;j++)pole(p(j),p(j+1),.26,cream,.29-j*.047);
          }else rock(u+side*5,y,w,1.42,h,1.65,tile,i);
        }
      }
    }
    if(kind==='spa'||kind==='ice'||kind==='mirror'){
      const radius=kind==='spa'?5:r*.73;
      disk(x,y+.04,z,radius,kind==='spa'?0x59bbaa:0x95cfdf);
      for(let k=0;k<30;k++){
        const a=k*tau/30;
        if(kind==='spa')rock(x+5*Math.sin(a),y+.24,z+5*Math.cos(a),.67,.48,.69,0x809485);
        else if(kind==='ice')pole(v(x+.6*k%3,y+.07,z),v(x+Math.sin(a)*radius,y+.07,z+Math.cos(a)*radius),.02,cream);
        else {
          const d=radius*(.72+.25*rand()),u=x+Math.sin(a)*d,w=z+Math.cos(a)*d;
          pole(v(u,y+.066,w),v(u+rand()*1.36,y+.066,w+.09),.026,0xbde6e4,.003);
        }
      }
      if(kind==='spa')for(let i=0;i<7;i++)glow(v(x+Math.cos(i)*3,y+rand()*2,z+Math.sin(i)*3),3,0xd0ffef,.28);
    }
    if(kind==='sand'||kind==='ruins'){
      for(const s of [-1,1])for(let i=0;i<5;i++){
        const h=2+rand()*6,u=x+6*s+(kind==='sand'?-13:1),w=z+(kind==='sand'?-10:7)+i*4;
        obstacle(u,w,.83,y,y+h+.3,'pillar');
        pole(v(u,y,w),v(u,y+h,w),.83,kind==='sand'?0xb67340:0x91aaa3);
        block(u,y+h,w,2,.6,2,cream);
      }
    }
    if(['moon','ruins','mirror','sand','spirit'].includes(kind))arch(x,y,back);
    if(kind==='moon')arch(x,y,z+6);
    if(kind==='kiln'){
      const k=x-6,w=back+8;
      for(const d of [-1,0,1])obstacle(k+d*2.4,w,d?3.55:4.2,y,y+(d?3.7:4.8),'kiln');
      rock(k,y,w,6,5,4.2,0xa86848,0,true);
      rock(k,y+.5,w+3.6,1.7,2.2,.6,wood);glow(v(k,y+1,w+4.4),3,gold);
      for(let i=-4;i<=4;i++){
        const u=k+2.3*i;
        obstacle(u,z+7,.72,y,y+1.97,'pot');
        rock(u,y+.85,z+7,.72,1,.72,jade,0,true);
        pole(v(u,y+1.35,z+7),v(u,y+1.97,z+7),.45,jade,.32);
      }
    }
    if(kind==='sword'){
      for(let j=-2;j<=2;j++){
        const h=j?5:13,u=x+3.5*j;
        wall(u,back,.6,.205,y,y+h,'sword');
        block(u,y+h*.5,back,1.2,h,.41,0x99bbbd);
        block(u,y+h,back,3.7,.4,.7,gold);block(u,y+h+1.45,back,.55,2.8,.55,wood);
      }
    }
    if(kind==='meteor'){
      obstacle(x,back,4.2,y,y+5.5,'meteor');
      rock(x,y+2,back,5,4,4,tile,.4);glow(v(x,y+2,back+3),7,0xff9e51);
    }
    if(kind==='mushroom')fungus(x,y,back,11);
    if(kind==='firefly'||kind==='lantern'){
      tree(x-6,y,back,1.25,[jade,0x485844,0xa6a349]);
      for(let i=0;i<19;i++)glow(v(x+Math.sin(i*17)*9,y+1+rand()*4,z+Math.sin(i)*7),1.2,0xffe97e);
    }
    if(kind==='reed')for(let i=0;i<5;i++){
      const u=x+i*2-5;
      pole(v(u,y,back),v(u,y+1,back),.035,wood);
      rock(u,y+1,back,.66,.41,.38,cream);
      pole(v(u+.38,y+1,back),v(u+.26,y+1.86,back),.097,cream);
      pole(v(u+.26,y+1.86,back),v(u+.96,y+1.82,back),.12,gold,.01);
    }
    chunk(name);
    if(kind==='whale'){
      rock(0,0,0,6,2.1,2.36,0x537b95,0,true);
      rock(-5.4,0,0,3.72,1.02,1.06,0x537b95,0,true);
      rock(1,-1,0,4.25,1.2,2.09,cream,0,true);
      for(const side of [-1,1]){
        rock(-8.5,.14,side*1.6,1.38,.28,2.15,0x537b95,.6*side);
        rock(.7,-.66,side*2.89,1.12,.33,2.47,0x537b95,.64*side);
        rock(3,.06,side*1.92,.16,.16,.16,wood);
      }
      turn('云鲸',x,y+7,back,(m,t)=>{m.position.x=x+Math.sin(t*.27)*9;m.position.y=y+7+Math.sin(t*.8);m.rotation.z=.12*Math.cos(t*.8)});
    }
    if(kind==='aurora'){
      for(let i=-26;i<26;i++){
        const p=(k,h)=>v(k,Math.sin(k*.27)*2+h,Math.cos(k*.17)*5);
        face(p(i,0),p(i+1,0),p(i+1,4),p(i,4),i%7?0x7be8ba:0x84b9e2);
      }
      turn('极光',x,y+9,back,(m,t)=>{m.position.y=y+9+Math.sin(t*.5)*1.7;m.rotation.y=.19*Math.cos(t*.3)});
    }
  }
}
