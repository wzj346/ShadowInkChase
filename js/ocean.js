import * as T from 'three';
import {cols,rows,unit,heights,limitX,limitZ,sea} from './frontier.js';
import {v,clamp} from './terrain.js';

export function buildSea(scene){
  // Tiles share one elevation grid with the swimming and walking code.
  const ground=new T.MeshStandardMaterial({vertexColors:true,flatShading:true});
  const tiles=[],color=new T.Color();
  const mirror=new T.WebGLRenderTarget(384,256),eye=new T.PerspectiveCamera();
  const vp=new T.Matrix4(),clip=new T.Plane(v(0,1,0),-sea);
  let lastReflection=-1;
  const water=new T.ShaderMaterial({
    uniforms:{reflection:{value:mirror.texture},vp:{value:vp},rain:{value:0},time:{value:0},night:{value:0},wake:{value:v()}},transparent:true,
    side:T.DoubleSide,depthWrite:false,
    vertexShader:`
      attribute float depth;
      varying float shore;
      varying vec3 point;
      uniform float time;
      void main(){
        point=position;
        float w=sin(position.x*1.41+time*1.6)+sin(position.z*1.83+time)+.65*cos(position.x*.65-position.z*.78+time);
        point.y+=.046*w;
        shore=depth;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,
    fragmentShader:`
      uniform float time,night,rain;
      uniform mat4 vp;
      uniform sampler2D reflection;
      uniform vec3 wake;
      varying float shore;
      varying vec3 point;
      void main(){
        vec2 p=point.xz;
        float ripple=sin(2.8*p.x+sin(1.3*p.y+time)*1.8+time)+sin(5.2*p.y+time*1.7+cos(p.x*.85));
        float edge=1.-smoothstep(.0,.64,abs(shore-.42+.11*ripple));
        float d=distance(p,wake.xz);
        float ring=(1.-smoothstep(.3,2.3,d))*smoothstep(.62,1.,cos(d*9.-time*5.));
        float fres=pow(1.-abs(normalize(cameraPosition-point).y),3.);
        vec3 col=mix(vec3(.115,.57,.48),vec3(.025,.255,.32),smoothstep(.4,9.,shore));
        col+=vec3(.048,.1,.105)*sin(p.x*.16+p.y*.13+.21*time);
        col=mix(col,vec3(.61,.79,.8),fres*.82);
        if(rain>0.){
          vec4 coord=vp*vec4(point,1.);
          vec2 uv=coord.xy/coord.w*.5+.5+vec2(.003,.008)*ripple;
          col=mix(col,texture2D(reflection,uv).rgb,.37+.25*fres);
        }
        col+=vec3(.7,.8,.77)*(.56*edge+ring*.83+.5*smoothstep(1.8,2.,ripple));
        col=mix(col,vec3(.74,.8,.76),smoothstep(160.,365.,distance(cameraPosition,point)));
        gl_FragColor=vec4(col*mix(vec3(1.),vec3(.09,.18,.32),night),.68+.25*fres);
        #include <colorspace_fragment>
      }`
  });
  for(let j=0;j<rows-1;j+=24)for(let i=0;i<cols-1;i+=24){
    const nx=Math.min(cols-i-1,24),nz=Math.min(rows-j-1,24);
    const p=[],rgb=[],depth=[],idx=[],surface=[];
    for(let b=0;b<=nz;b++)for(let a=0;a<=nx;a++){
      const x=(i+a)*unit-limitX,z=(j+b)*unit-limitZ,y=heights[(j+b)*cols+i+a];
      p.push(x,y,z);surface.push(x,sea,z);depth.push(sea-y);
      color.setHex(y<sea-4?0x28626b:y<sea+1.6?0xe2c290:z< -94&&x<22?0xc6ddde:x< -170&&z>35?0xd0956a:y>14?0x849189:0x82976c);
      color.multiplyScalar(.9+.1*Math.sin(x*1.71+z*.97));
      rgb.push(color.r,color.g,color.b);
      const n=b*(nx+1)+a;
      if(a<nx&&b<nz)idx.push(n,n+nx+1,n+1,n+1,n+nx+1,n+nx+2);
    }
    const tile=new T.Group();
    for(const wet of [false,true]){
      if(wet&&Math.max(...depth)<0)continue;
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(wet?surface:p,3));
      if(wet)geo.setAttribute('depth',new T.Float32BufferAttribute(depth,1));
      else geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      geo.setIndex(idx);if(!wet)geo.computeVertexNormals();
      const m=new T.Mesh(geo,wet?water:ground);tile.add(m);
    }
    scene.add(tile);tiles.push({tile,x:(i+nx*.5)*unit-limitX,z:(j+nz*.5)*unit-limitZ});
  }
  const boat=new T.Group(),hull=new T.MeshStandardMaterial({color:0x783e2b,flatShading:true});
  function piece(x,y,z,w,h,l,angle,mat=hull){
    const m=new T.Mesh(new T.BoxGeometry(w,h,l),mat);
    m.position.set(x,y,z);m.rotation.x=angle;boat.add(m);
  }
  const gold=new T.MeshBasicMaterial({color:0xffc369});
  piece(0,-.16,0,1.26,.26,2.86,0);
  for(const sign of [-1,1]){
    piece(.61*sign,.015,0,.09,.34,2.91,0);
    piece(.61*sign,.19,0,.11,.033,2.92,0,gold);
    piece(0,.055,1.65*sign,1.27,.24,.7,-sign*.54);
    piece(0,.062,.8*sign,1.3,.075,.26,0);
  }
  piece(0,.48,1.64,.048,.78,.048,0);
  piece(0,.93,1.64,.22,.29,.22,0,gold);
  scene.add(boat);
  const fish=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial(),84);
  const pose=new T.Object3D();
  fish.frustumCulled=false;scene.add(fish);
  for(let i=0;i<84;i++)fish.setColorAt(i,color.setHex([0xffb45f,0xffede0,0x6fd7d0][Math.floor(i/2)%3]));
  let submerged=false,lastSwim=0;
  const shoal=Array.from({length:9},()=>v());
  return {update(t,camera,player,target,low,night,inspect){
    const under=inspect||player?.p.y<sea-.85||camera.position.y<sea-.1;
    submerged=!!under;
    const extent=low?340:465;
    for(const {tile,x,z} of tiles){
      tile.visible=Math.hypot(x-target.x,z-target.z)<extent;
      if(tile.children[1])tile.children[1].visible=!under;
    }
    water.uniforms.time.value=t;water.uniforms.night.value=night?1:0;
    water.uniforms.wake.value.copy(player?.swim?player.p:v(-600,0,0));
    boat.visible=!!(player?.boat&&player.root.visible);
    if(boat.visible){
      boat.position.copy(player.p);boat.position.y+=.045*Math.sin(t*2.8);
      boat.rotation.set(.04*Math.sin(t*2.4),player.facing,.045*Math.sin(t*2),'YXZ');
    }
    const guide=player?.swim&&!player.boat&&player.d.gift==='御水';
    fish.visible=!!under||guide;
    if(fish.visible){
      fish.count=under?84:18;
      for(let i=0;i<fish.count/2;i++){
        const a=t*.42+i*.21,r=5+(i%8)*.83;
        pose.position.set(target.x+Math.cos(a)*r,clamp(target.y+1+Math.sin(i*3)*2.3,sea-11,sea-1),target.z+Math.sin(a)*r);
        pose.rotation.set(.12*Math.cos(a),-a,0);
        if(guide&&i<shoal.length){
          const yaw=player.facing,k=1+i*.47,side=(i%2?1:-1)*(1.05+.13*i)+.38*Math.cos(t*2+i);
          const goal=pose.position.set(player.p.x-k*Math.sin(yaw)+side*Math.cos(yaw),
            Math.min(sea-.2,player.p.y+.63+.42*Math.sin(t*2+i)),player.p.z-k*Math.cos(yaw)-side*Math.sin(yaw));
          const prev=shoal[i],gap=goal.clone().sub(prev);
          if(gap.lengthSq()>18**2)prev.copy(goal);
          else prev.lerp(goal,1-Math.exp(-(t-lastSwim)*(8-i*.47)));
          pose.position.copy(prev);pose.rotation.y=Math.atan2(gap.x,gap.z);
        }
        pose.scale.set(.095,.15,.35);pose.updateMatrix();fish.setMatrixAt(i*2,pose.matrix);
        pose.translateZ(-.34);pose.rotateY(Math.sin(t*8+i)*.6);
        pose.scale.set(.04,.14,.13);pose.updateMatrix();fish.setMatrixAt(i*2+1,pose.matrix);
      }
      lastSwim=t;fish.instanceMatrix.needsUpdate=true;
    }
  },reflect(t,renderer,camera,enabled){
    water.uniforms.rain.value=enabled&&!submerged?1:0;
    if(!water.uniforms.rain.value||t-lastReflection<.11)return;
    lastReflection=t;
    eye.copy(camera);eye.position.y=2*sea-camera.position.y;
    const dir=camera.getWorldDirection(v());dir.y*=-1;eye.up.y*=-1;
    eye.lookAt(eye.position.clone().add(dir));eye.updateMatrixWorld();
    vp.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse);
    const old=renderer.clippingPlanes;
    renderer.clippingPlanes=[clip];
    for(const {tile} of tiles)if(tile.children[1])tile.children[1].visible=false;
    renderer.setRenderTarget(mirror);renderer.render(scene,eye);renderer.setRenderTarget(null);
    for(const {tile} of tiles)if(tile.children[1])tile.children[1].visible=true;
    renderer.clippingPlanes=old;
  },get underwater(){return submerged}};
}
