import * as T from 'three'

// Scenery only. Nothing in this module may register a surface, participate
// in a pick, or consume randomness from a layout / simulation generator.
const tau=2*Math.PI,{sin,cos}=Math
const wood=0x5b3b32,ink=0x303e45,slate=0x58696c,gold=0xc99555,cream=0xf7dfaa
const colors=new Map()
function tint(value){
 if(!colors.has(value))colors.set(value,new T.Color(value))
 return colors.get(value)
}

// A small repeatable wash. Four periodic layers, including long horizontal
// fibres. Use mipmaps so fine marks disappear even along grazing surfaces.
function dryBrush(){
 const size=128,data=new Uint8Array(size*size)
 let seed=71
 function wash(w,h){
  const buf=new Float32Array(w*h)
  for(let i=0;i<w*h;i++)buf[i]=((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5
  const at=(x,y)=>buf[x%w+(y%h)*w]
  return (x,y)=>{
   const u=x*w/size,v=y*h/size,i=Math.floor(u),j=Math.floor(v)
   const a=at(i,j)+(at(i+1,j)-at(i,j))*(u-i)
   const b=at(i,j+1)+(at(i+1,j+1)-at(i,j+1))*(u-i)
   return a+(b-a)*(v-j)
  }
 }
 const broad=wash(6,5),blot=wash(17,23),fibre=wash(25,128),grain=wash(128,128)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  data[y*size+x]=128+95*broad(x,y)+60*blot(x,y)+52*fibre(x,y)+43*grain(x,y)
 }
 const map=new T.DataTexture(data,size,size,T.RedFormat)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
 map.generateMipmaps=true;map.needsUpdate=true
 return map
}

export function scrollArt(params=new URLSearchParams(globalThis.location?.search||'')){
 if(params.get('art')==='legacy'||params.get('landscape')==='legacy')return null
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true,side:T.DoubleSide})
 material.name='工笔 · 近景'
 const strokes=[],intensity={value:1},dusk={value:0}
 // A little light through the paper windows at night. The warmest pigment
 // is reserved for these panes and filaments, never gameplay indicators.
 material.customProgramCacheKey=()=> 'scroll:lit'
 material.onBeforeCompile=shader=>{
  shader.uniforms.dusk=dusk
  shader.fragmentShader='uniform float dusk;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   float lamp = smoothstep(.72,.91,vColor.r)*(1.-smoothstep(.44,.65,vColor.b));
   outgoingLight += dusk*lamp*vColor.rgb*vec3(.59,.43,.19);
   #include <opaque_fragment>
  `)
 }
 function night(enabled){dusk.value=enabled?1:0}
 function paper(mat){
  const map=dryBrush()
  mat.customProgramCacheKey=()=> 'scroll:paper'
  mat.onBeforeCompile=shader=>{
   shader.uniforms.riceMap={value:map}
   shader.uniforms.dryInk=intensity
   shader.vertexShader='varying vec2 inkUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    inkUV = vec2(position.x + .54 * position.y, position.z - .87 * position.y);
   `)
   shader.fragmentShader='uniform sampler2D riceMap;\nuniform float dryInk;\nvarying vec2 inkUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    if (dryInk>0.) {
     float paper = texture2D(riceMap, inkUV*.15).r-.5;
     float distanceFade = 1.-smoothstep(10.,60.,vViewPosition.z);
     float value = dot(diffuseColor.rgb,vec3(.21,.72,.07));
     diffuseColor.rgb *= 1. + paper*distanceFade*mix(.78,.36,value);
    }
   `)
  }
  mat.addEventListener('dispose',()=>map.dispose())
 }

 // Bake one small mesh per section, parented to its render mesh. Existing
 // garden.parts, bounds, ray queries and collision geometry stay identical.
 let pos=[],rgb=[]
 function vertex(p,c){
  const {r,g,b}=tint(c)
  pos.push(...p);rgb.push(r,g,b)
 }
 function face(a,b,c,d,colour,edge=colour){
  vertex(a,colour);vertex(b,colour);vertex(c,edge)
  if(d){vertex(a,colour);vertex(c,edge);vertex(d,edge)}
 }
 function attach(owner){
  if(!pos.length)return
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geometry.computeVertexNormals();geometry.computeBoundingSphere()
  const detail=new T.Mesh(geometry,material)
  detail.name='工笔 · '+owner.name
  detail.raycast=()=>{}
  owner.add(detail);strokes.push(detail)
  pos=[];rgb=[]
 }
 const origin=new T.Vector3()
 function update(camera,low){
  intensity.value=low?0:1
  for(const m of strokes){
   const {center,radius}=m.geometry.boundingSphere
   const c=m.parent.userData.dynamic?origin.copy(center).applyEuler(m.parent.rotation).add(m.parent.position):center
   const range=low?15:49
   m.visible=(!low||m.parent.name==='水巷民居')&&c.distanceToSquared(camera.position)<(range+radius)**2
  }
 }

 // Wrap a tapered band around an existing post or lantern. Corners are
 // faceted and unlit areas use a darker pigment instead of extra lights.
 function band(x,y,z,r1,r2,h,c,n=8){
  const pt=(i,r,d)=>[x+sin(i*tau/n)*r,y+d,z+cos(i*tau/n)*r]
  for(let i=0;i<n;i++)face(pt(i,r1,0),pt(i+1,r1,0),pt(i+1,r2,h),pt(i,r2,h),c)
 }
 function lantern(x,y,z,s){
  for(const d of [-1,1]){
   band(x,y+(-.75+d*.18)*s,z,.19*s,.152*s,.06*s*d,0xdd8c3d)
   band(x,y+(-.75+d*.246)*s,z,.17*s,.166*s,.045*s*d,wood)
  }
  // Gold filaments at the ends of the original red tassel.
  band(x,y-1.175*s,z,.047*s,.056*s,.057*s,cream,5)
  for(let i=0;i<6;i++){
   const a=i*tau/6
   const pt=(d,h,r)=>[x+sin(a+d)*r*s,y+(-.75+h)*s,z+cos(a+d)*r*s]
   for(const side of [-1,1]){
    face(pt(-.026,0,.224),pt(.026,0,.224),pt(.03,.175*side,.192),pt(-.03,.175*side,.192),0xf9b361)
   }
  }
 }
 function roots(x,y,z,r,town=false){
  // Baked, feathered contact wash. No transparent layer or shadow pass.
  const pt=(i,k)=>[x+cos(i*tau/12)*r*k,y+.011,z+sin(i*tau/12)*r*k*.75]
  for(let i=0;i<12;i++)face(pt(i,1),pt(i+1,1),[x,y+.011,z],null,town?0xc3b9a8:0xb1bca4,town?0x746953:0x566b59)
  for(let i=0;i<8;i++){
   const u=2.4*i,dx=cos(u)*r*.3,dz=sin(u)*r*.27
   face([x+dx,y,z+dz],[x+dx+.07,y,z+dz+.04],[x+1.85*dx,y+.24+.13*sin(i*5),z+1.94*dz],null,0x425b46,0x98a66b)
  }
 }
 function house(x,y,z,s,open){
  const shop=Math.abs(Math.floor(x*.077+z*.12))%3
  const cloth=[0x52767a,0x965344,0x515d74][shop]
  for(const d of [-1,1]){
   // One local coordinate frame for each facade, including the back lane.
   const pt=(u,h,q)=>[x+u*s,y+h*s,z+q*d*s]
   const panel=(u,h,w,l,q,c,edge=c)=>face(pt(u-w/2,h,q),pt(u+w/2,h,q),pt(u+w/2,h+l,q),pt(u-w/2,h+l,q),c,edge)
   const beam=(u,h,w,l,c)=>panel(u,h,w,l,1.76,c)
   if(!open){
    panel(0,0,4,.31,1.614,slate,0x748589)
    for(let i=-4;i<=4;i++)panel(.44*i,.008,.012,.29,1.619,ink)
    panel(0,.31,4,.065,1.63,0x424e52)
   }
   panel(0,2.41,4,.4,1.614,0xe8d6b7,0x978671)
   for(const side of [-1,1]){
    const u=1.22*side
    panel(1.82*side,.15,.175,2.56,1.703,wood)
    panel(u,1,.95,1.09,1.727,wood)
    panel(u,1.04,.805,.99,1.736,shop===1?0xc8a277:0xeeba75,0xf8deb1)
    for(let i=-1;i<=1;i++)beam(u+i*.213,1.02,.03,1.03,wood)
    for(const h of [1.21,1.83,1.915])beam(u,h,.83,.031,wood)
    for(let i=-1;i<=1;i++)beam(u+.213*i-.105,1.833,.028,.08,wood)
    beam(u,.97,1,.074,ink)
    beam(u,2.046,1,.08,wood)
    beam(.59*side,.13,.087,2.19,wood)
    beam(.58*side,2.06,.11,.22,wood)
    // A raised fire wall and inset stone drip course at either gable.
    const sideAt=(a,h,r)=>[x+r*s*side,y+h*s,z+a*s*d]
    const gable=(a,b,h1,h2,r,c)=>face(sideAt(a,h1,r),sideAt(b,h1,r),sideAt(b,h2,r),sideAt(a,h2,r),c)
    gable(0,1.705,.021,.622,2.177,0xe6dfc5)
    gable(0,1.70,.025,.32,2.184,slate)
    gable(0,1.69,.32,.38,2.192,ink)
    // The existing lower wall steps in. Return the visible ends of the plinth.
    face(sideAt(1.70,.02,2.18),sideAt(1.70,.02,1.98),sideAt(1.70,.62,1.98),sideAt(1.70,.62,2.18),0xd5d0bd)
    for(let i=1;i<5;i++)gable(i*.38,i*.38+.014,.032,.30,2.195,0x3f5256)
    // A moon window on each side wall. Cut the lattice to the circular pane.
    if(d===1){
     const point=(j,r,t)=>sideAt(r*cos(j*tau/24),1.55+r*sin(j*tau/24),t)
     for(let j=0;j<24;j++){
      face(point(j,.64,2.19),point(j+1,.64,2.19),point(j+1,.553,2.19),point(j,.553,2.19),wood)
      face(point(j,.553,2.19),point(j+1,.553,2.19),point(0,0,2.19),null,0xc1925e,0xf7dfaa)
     }
     for(let j=-2;j<=2;j++){
      const a=.184*j,b=Math.sqrt(.553**2-a*a)
      gable(a-.018,a+.018,1.55-b,1.55+b,2.20,wood)
      if(j%2===0)gable(-b,b,1.535+a,1.565+a,2.20,wood)
     }
     roots(x+2.23*s*side,y,z+1.22*s,.84,true)
    }
    const ground=(a,b)=>pt(side*a,.005,b)
    face(ground(0,1.6),ground(2.178,1.6),ground(2.6,2.48),ground(0,2.48),0x806e57,0xc6bda8)
    face(ground(2.17,0),ground(2.17,1.6),ground(2.6,2.48),ground(2.6,0),0x87705a,0xc6bda8)
    for(const [a,b,h] of [[0,.55,4.56],[.55,1.11,4.34],[1.11,1.73,4.12]]){
     if(h>4.13)gable(a,b,4.08,h,2.177,0xe7dfcb)
     gable(a,b+.05,h-.094,h,2.242,ink)
     face(sideAt(a,h,1.86),sideAt(b+.05,h,1.86),sideAt(b+.05,h,2.24),sideAt(a,h,2.24),slate)
     face(sideAt(b,h,1.92),sideAt(b,h,2.18),sideAt(b,4.08,2.18),sideAt(b,4.08,1.92),0xd4cbb8)
    }
    face(pt(1.79*side,2.26,1.78),pt(2.02*side,2.58,1.78),pt(1.47*side,2.58,1.78),null,wood)
    face(pt(1.8*side,2.38,1.79),pt(1.93*side,2.54,1.79),pt(1.6*side,2.54,1.79),null,gold)
   }
   if(!open){
    panel(0,.04,1.11,2.08,1.74,0x553a37,0x674337)
    beam(0,.08,.032,1.96,ink)
    for(const side of [-1,1]){
     panel(.29*side,.24,.39,.62,1.75,wood)
     panel(.29*side,1.16,.39,.71,1.75,0x977352)
     for(let j=-1;j<=1;j++)beam(.29*side+j*.105,1.15,.034,.75,wood)
     beam(.29*side,1.72,.4,.029,wood)
     beam(.085*side,.95,.053,.074,gold)
    }
   }
   beam(0,2.065,1.33,.075,ink)
   beam(0,2.46,4.13,.147,wood)
   beam(0,2.425,4.15,.033,gold)
   panel(0,2.13,.87,.3,1.8,gold)
   panel(0,2.157,.82,.25,1.813,cloth)
   for(let i=-1;i<=1;i++)panel(i*.187,2.216,.083,.118,1.821,cream)
   // Tile endcaps and recessed eaves.
   panel(0,2.64,4.89,.132,2.031,ink,slate)
   panel(0,2.63,4.88,.024,2.04,0xbb8956)
   for(let i=-8;i<=8;i++)panel(i*.305,2.71,.09,.079,2.05,0x7e8983)
   face(pt(-2.43,2.64,2.03),pt(2.43,2.64,2.03),pt(2.43,2.64,1.6),pt(-2.43,2.64,1.6),wood)
   for(let i=1;i<6;i++){
    const q=i/3,h=4.16-q*1.38/2.03+.008
    face(pt(-2.44,h,q),pt(2.44,h,q),pt(2.44,h-.03,q+.04),pt(-2.44,h-.03,q+.04),ink)
   }
   // A cloth shop pennant. The emblem is a two-tone plum blossom.
   if(shop!==2){
    const u=-1.76
    panel(u,1.16,.45,1.38,1.96,cloth)
    panel(u,1.22,.45,.027,1.973,cream)
    panel(u,1.29,.45,.016,1.974,cream)
    for(let j=0;j<5;j++){
     const petal=(a,r)=>pt(u+sin(a)*r,1.96+cos(a)*r,1.976)
     const a=tau*j/5
     face(petal(a,.02),petal(a-.56,.091),petal(a,.166),petal(a+.56,.091),cream)
    }
   }
  }
 }
 function street(x,y,z){
  const shades=[0xbfc3b7,0xc1c2b5,0xd2cfbe,0xc9c6b7,0xcfcbba,0xcccabd]
  // Thin edges on the existing path. Wear along the edges and broken,
  // staggered flagstones carry the light area out to the shop fronts.
  for(const side of [-1,1]){
   const p=(u,q,h)=>[x+u,y+h,z+q*side]
   for(let j=-20;j<=20;j++){
    const u=j*1.75
    face(p(u-.83,1.86,.085),p(u+.83,1.86,.085),p(u+.83,1.907,.085),p(u-.83,1.907,.085),0xa59275)
    for(let i=0;i<5;i++){
     const a=u+(i%2)*.875,q=i*.77+1.955,depth=q+.742
     const h=.018+.001*sin(i+j)
     const c=shades[Math.abs((7*j+i*5)%shades.length)]
     face(p(a-.862,q,h),p(a+.86,q,h),p(a+.86,depth,h),p(a-.862,depth,h),c)
     face(p(a-.84,q,h+.001),p(a+.86,q,h+.001),p(a+.86,q+.039,h+.001),p(a-.84,q+.039,h+.001),0xe1dcca)
    }
   }
  }
 }

 function pavilion(x,y,z,r,h,sign){
  // Brackets, recessed painted panels and small brass collars.
  const height=Math.min(h*.23,.84)
  for(const d of [-1,1])for(const side of [-1,1]){
   for(const turn of [false,true]){
    const at=(a,b,t)=>turn?[x+(r+t)*d,y+sign*(h-b),z+(r-a)*side]:[x+(r-a)*side,y+sign*(h-b),z+(r+t)*d]
    face(at(.07,.195,.145),at(.9,.195,.145),at(.34,height*.77,.145),at(.07,height,.145),wood)
    face(at(.13,.265,.155),at(.66,.265,.155),at(.29,height*.73,.155),null,0x628c80)
    face(at(.19,.275,.166),at(.44,.275,.166),at(.24,height*.54,.166),null,gold)
    face(at(0,.08,.139),at(r,.08,.139),at(r,.13,.139),at(0,.13,.139),gold)
   }
   band(x+r*d,y+.35*sign,z+r*side,.19,.153,.115*sign,gold)
  }
 }
 function moon(x,y,z,sign,r,h,offset){
  for(let j=0;j<12;j++){
   const a=j*tau/12
   const pt=(u,k)=>[x+cos(a+u)*(r+k),y+sign*(h+sin(a+u)*(r+k)),z+offset]
   face(pt(-.037,0),pt(0,j%3?.09:.16),pt(.037,0),pt(0,j%3?-.09:-.16),j%3?gold:cream)
  }
 }
 function rail(a,b){
  const p=(u,h)=>[a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u-h,a.z+(b.z-a.z)*u]
  face(p(0,.07),p(.5,.165),p(0,.305),null,wood)
  face(p(1,.07),p(.5,.165),p(1,.305),null,wood)
  face(p(.44,.17),p(.5,.112),p(.56,.17),p(.5,.26),gold)
 }

 function orbit(radius){
  for(let i=0;i<42;i++){
   const a=i*tau/42
   const p=(d,u)=>[cos(a+d)*(radius+u),0,sin(a+d)*(radius+u)]
   face(p(-.008,.08),p(.008,.08),p(.005,i%6?.165:.37),p(-.005,i%6?.165:.37),cream)
  }
 }

 function sprig(p,s,colours,j,bamboo=false){
  // Fold broad and narrow leaves along a central vein.
  const n=bamboo?6:13
  for(let i=0;i<n;i++){
   const a=j*2.1+(bamboo?i*.51:i*2.4)
   const radius=bamboo?.075:(1.4+.44*cos(i*1.27))
   const length=bamboo?.8+.31*cos(i):.47+.2*sin(i)
   const width=length*(bamboo?.082:.29)
   const dy=bamboo?.061:.43*sin(i*.62)-.06
   const at=(r,w,h)=>[p.x+(cos(a)*(radius+r)-w*sin(a))*s,p.y+(dy+h)*s,p.z+(sin(a)*(radius+r)+w*cos(a))*s]
   const base=at(0,0,0),tip=at(length,0,-.14-.25*sin(i)),spine=at(length*.43,0,.056)
   const c=colours[i%colours.length],edge=colours[(i+1)%colours.length]
   face(base,at(length*.44,width,0),tip,spine,c)
   face(base,spine,tip,at(length*.44,-width,-.026),edge)
  }
 }
 function lotus(x,y,z,r){
  for(let i=0;i<11;i++){
   const a=i*tau/11
   const pt=(d,u)=>[x+sin(a+d)*u*r,y+.012,z+cos(a+d)*u*r]
   face(pt(-.068,.16),pt(.068,.16),pt(0,.9),null,0x90ad7b)
   face(pt(-.219,.88),pt(.24,.87),pt(.23,.85),null,0x9db67d)
  }
 }
 function sail(x,y,z,s){
  for(const d of [-1,1]){
   const pt=(u,h,k=.23)=>[x+u*s,y+h*s,z+k*d]
   for(let i=0;i<5;i++){
    const h=1+i*.69,w=1.58-.125*i
    face(pt(-w,h+.08),pt(-w+.064,h+.08),pt(-w+.064,h+.61),pt(-w,h+.61),cream)
    face(pt(w,h+.08),pt(w-.064,h+.08),pt(w-.064,h+.61),pt(w,h+.61),cream)
   }
   for(let i=0;i<18;i++){
    const arc=(j,r)=>pt(cos(j*tau/18)*r,2.72+sin(j*tau/18)*r)
    face(arc(i,.71),arc(i+1,.71),arc(i+1,.65),arc(i,.65),cream)
   }
   face(pt(-.54,2.48),pt(0,3.12),pt(.54,2.48),null,cream)
  }
 }
 return {paper,night,attach,update,lantern,house,street,pavilion,moon,rail,orbit,sprig,roots,lotus,sail}
}
