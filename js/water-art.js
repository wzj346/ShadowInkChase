import * as T from 'three';
import {v,clamp} from './terrain.js';

// Reuse the same meshes for the active water spirit, including a borrowed one.
export function waterArt(scene){
  const group=new T.Group();scene.add(group);
  const sphere=new T.SphereGeometry(1,20,14);
  const materials=[],geometries=new Set([sphere]),shells=[],flowers=[],pools=[];
  function basic(color,opacity=1){
    const m=new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1,side:T.DoubleSide});
    materials.push(m);return m;
  }
  function mesh(geometry,material,parent=group){
    const m=new T.Mesh(geometry,material);geometries.add(geometry);parent.add(m);return m;
  }
  const shell=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec3 norm;varying vec3 eye;
      void main(){vec4 c=modelViewMatrix*vec4(position,1.);
        eye=-c.xyz;norm=normalMatrix*normal;gl_Position=projectionMatrix*c;}`,
    fragmentShader:`varying vec3 norm;varying vec3 eye;
      void main(){vec3 n=normalize(norm);
        float edge=pow(1.-clamp(dot(n,normalize(eye)),0.,1.),1.5);
        float glint=pow(max(0.,dot(n,normalize(vec3(-.58,.7,.52)))),40.);
        float shine=pow(max(0.,dot(n,normalize(vec3(.54,-.8,.31)))),14.);
        vec3 col=mix(vec3(.055,.63,.84),vec3(.59,1.,.95),edge);
        col+=glint+vec3(.75,.32,.11)*shine;
        gl_FragColor=vec4(col,min(1.,.105+edge*1.1+glint+.4*shine));
        #include <colorspace_fragment>
      }`
  });
  materials.push(shell);
  const beads=new T.InstancedMesh(new T.SphereGeometry(1,10,8),basic(0x34c4e3),12);
  const sparks=new T.InstancedMesh(beads.geometry,basic(0xf2ffff),12);
  group.add(beads,sparks);geometries.add(beads.geometry);
  const pose=new T.Object3D();
  for(const batch of [beads,sparks]){batch.count=0;batch.frustumCulled=false}
  function wrap(x){
    let m=shells.find(m=>!m.visible);
    if(!m){m=mesh(sphere,shell);shells.push(m);m.renderOrder=6}
    m.visible=true;m.userData.blob=x;
  }
  function free(x){
    const m=shells.find(m=>m.userData.blob===x);
    if(m){m.visible=false;m.userData.blob=null}
  }
  const torus=new T.TorusGeometry(1,.015,5,44);
  function lotus(b){
    let f=flowers.find(f=>!f.g.visible);
    if(!f){
      const g=new T.Group();group.add(g);
      const petals=basic(0x75dfec,.78),tips=basic(0xe4ffed,.85),ring=mesh(torus,tips,g);
      ring.rotation.x=Math.PI/2;ring.renderOrder=4;
      const blades=[];
      for(let i=0;i<14;i++){
        const m=mesh(sphere,i%2?petals:tips,g);m.renderOrder=4;blades.push(m);
      }
      f={g,petals,tips,ring,blades};flowers.push(f);
    }
    f.age=0;f.g.visible=true;f.g.position.copy(b.p);f.g.position.y+=.13*b.sign;
    f.g.rotation.z=b.sign<0?Math.PI:0;
  }
  const circle=new T.CircleGeometry(1,32);
  function puddle(p,dir,sign){
    let m=pools.find(m=>!m.visible);
    if(!m){m=mesh(circle,basic(0x248c9d,.35));pools.push(m)}
    m.visible=true;m.userData.age=0;m.position.copy(p);m.position.y+=sign*.065;
    m.rotation.set(-Math.PI/2,Math.atan2(dir.x,dir.z),0,'YXZ');
  }
  // Curl the leading edge toward the beach, taper the ends of the breaker.
  const surf=new T.Group();group.add(surf);surf.visible=false;
  const grid=new T.PlaneGeometry(2,1,44,16),pos=grid.attributes.position;
  const colors=new T.BufferAttribute(new Float32Array(pos.count*3),3);
  const deep=new T.Color(0x106c85),jade=new T.Color(0x36d5cb),foam=new T.Color(0xe1fffa);
  const film=basic(0xffffff,.89);film.vertexColors=true;
  const face=mesh(grid,film,surf);face.frustumCulled=false;face.renderOrder=2;
  for(let i=0;i<pos.count;i++){
    const k=grid.attributes.uv.getY(i);
    const color=deep.clone().lerp(jade,k).lerp(foam,clamp((k-.77)*6,0,1));
    colors.setXYZ(i,color.r,color.g,color.b);
  }
  grid.setAttribute('color',colors);
  const spray=new T.InstancedMesh(beads.geometry,basic(0xeaffff,.86),92);
  spray.frustumCulled=false;spray.renderOrder=3;surf.add(spray);
  function breaker(w,t){
    surf.visible=!!w;if(!w)return;
    surf.position.copy(w.p);surf.rotation.y=Math.atan2(w.dir.x,w.dir.z);
    const fade=clamp(Math.min(w.age*5,(w.duration-w.age)*3),.01,1);
    surf.scale.set(w.width,w.height*fade*w.b.sign,w.marine?1.5:1);
    const high=x=>(1-.76*x*x)*(1+.07*Math.sin(17*x+t*6)+.05*Math.cos(36*x-t*8));
    for(let i=0;i<pos.count;i++){
      const x=grid.attributes.uv.getX(i)*2-1,k=grid.attributes.uv.getY(i);
      pos.setXYZ(i,x,high(x)*(Math.sin(k*2.06)-.04),-3.6+4.2*k+.29*Math.sin(5*k)-.94*x*x);
    }
    pos.needsUpdate=true;
    for(let i=0;i<spray.count;i++){
      const x=2*(i*.617%1)-1,k=(t*1.65+i*.3627)%1;
      pose.position.set(x,high(x)*(.88+.98*k*(1-k)),.26-x*x+k*.85);
      pose.scale.set(.012,.034,.067).multiplyScalar(1-k*.68);
      pose.updateMatrix();spray.setMatrixAt(i,pose.matrix);
    }
    spray.instanceMatrix.needsUpdate=true;
  }
  const flow=new T.Group();group.add(flow);flow.visible=false;
  const pearl=basic(0xb1ffff,.72),blue=basic(0x29bcd8,.62);
  for(let i=0;i<12;i++)mesh(sphere,i%3?blue:pearl,flow);
  function draw(dt,t,b,n,w){
    breaker(w,t);
    flow.visible=!!(b?.flowing||b?.climbing);
    if(flow.visible){
      flow.position.copy(b.p);flow.position.y+=b.sign*.25;
      flow.quaternion.setFromUnitVectors(v(0,0,1),b.climbing?v(0,1,0):b.vel.clone().normalize());
      flow.children.forEach((m,i)=>{
        const k=(i/12+t*1.8)%1,r=.38*(1-k),a=i*2.4+t*4;
        m.position.set(Math.cos(a)*r,Math.sin(a)*r*.57,-k*2.8);
        m.scale.set(.23,.16,.67).multiplyScalar(1-.76*k);
      });
    }
    beads.count=sparks.count=n;
    for(let i=0;i<n;i++){
      const a=t*1.8+i*2*Math.PI/n,r=.83+.055*Math.sin(t*3+i);
      pose.position.copy(b.p).add(v(r*Math.cos(a),b.sign*(.47+.23*Math.sin(a*2+t)),r*Math.sin(a)));
      pose.scale.set(.073,.097,.073);pose.updateMatrix();beads.setMatrixAt(i,pose.matrix);
      pose.position.add(v(-.029,.061,.038));pose.scale.setScalar(.032);pose.updateMatrix();sparks.setMatrixAt(i,pose.matrix);
    }
    if(n)beads.instanceMatrix.needsUpdate=sparks.instanceMatrix.needsUpdate=true;
    for(const m of shells)if(m.visible){
      const x=m.userData.blob;
      m.position.copy(x.p);m.position.y+=x.sign*.39;
      m.scale.setScalar(.82+.025*Math.sin(t*4+x.phase));
    }
    for(const f of flowers)if(f.g.visible){
      const k=(f.age+=dt)/1.45;
      if(k>=1){f.g.visible=false;continue}
      const open=1-Math.exp(-12*k);
      f.petals.opacity=.75*(1-k*k);f.tips.opacity=.9*(1-k*k);
      f.ring.scale.setScalar(.35+1.25*Math.sqrt(k));f.g.scale.setScalar(.23+.85*open);
      f.blades.forEach((m,i)=>{
        const a=i*Math.PI/7+k*.26,r=i%2?.54:.34;
        m.position.set(r*Math.cos(a),.12*(1-open)-.32*k*k,r*Math.sin(a));
        m.scale.set(r,.053,.15);m.rotation.set(0,-a,(1-open)*1.2+.16,'YXZ');
      });
    }
    for(const m of pools)if(m.visible){
      const k=(m.userData.age+=dt)/5;
      m.visible=k<1;m.scale.set(3.1+k,1.7+k,1);m.material.opacity=.34*(1-k);
    }
  }
  return {draw,lotus,puddle,wrap,free,shells,dispose(){
    scene.remove(group);for(const m of materials)m.dispose();for(const g of geometries)g.dispose();
    for(const batch of [spray,beads,sparks])batch.dispose();
  }};
}
