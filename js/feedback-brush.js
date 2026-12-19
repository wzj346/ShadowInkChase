import * as T from 'three'

// The existing dot mesh still owns the samples, colour, radius, lifetime,
// visibility, pause clock and instance count. No extra history or draw pass.
export function inkMaterial(){
  const paint=new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,depthTest:true,
    opacity:.42,side:T.DoubleSide})
  paint.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 brushPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n brushPoint=position;')
    shader.fragmentShader='varying vec3 brushPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float wet=clamp(length(brushPoint.xz),0.,1.);
      float fibre=sin(brushPoint.x*18.+brushPoint.z*7.)*sin(brushPoint.z*31.-brushPoint.y*9.);
      float bleed=smoothstep(.52,.99,wet+fibre*.052);
      diffuseColor.rgb=mix(diffuseColor.rgb*.79,diffuseColor.rgb*.93+vec3(.083,.075,.052),bleed);
      diffuseColor.a*=mix(1.19,.56+.065*fibre,bleed);
    `)
  }
  paint.customProgramCacheKey=()=> 'ink-bleed-v1'
  return paint
}

const circle=(cx,cy,r,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{
  const t=(a+(b-a)*i/n)*Math.PI
  return [cx+r*Math.cos(t),cy+r*Math.sin(t)]
})
const path=(...points)=>points
const diamond=(r=.49)=>path([0,r],[r,0],[0,-r],[-r,0],[0,r])
const roof=path([-.39,-.02],[0,.27],[.39,-.02])
const curl=circle(0,0,.43,.14,1.77,11)
// [colour, lifetime, thickness, brush strokes]. Paths are in local metres and
// deliberately do not encode an interaction radius or any target coordinates.
const designs={
  metal:[0xe6ad42,.30,.056,[path([-.49,-.24],[-.1,.43],[-.03,.03],[.23,.28]),path([-.17,-.34],[.38,.17]),path([.22,-.24],[.53,.09])]],
  wind:[0x5eb596,.38,.044,[circle(-.14,.08,.35,1.04,1.84),circle(.1,.22,.37,1.14,2.05),circle(.21,.14,.17,0,.83,5)]],
  water:[0x508fd6,.34,.046,[path([0,-.24],[-.15,.05],[0,.44],[.15,.05],[0,-.24]),path([0,-.24],[-.35,-.15],[-.48,.2],[-.2,.1]),path([0,-.24],[.35,-.15],[.48,.2],[.2,.1])]],
  shade:[0x8a6fac,.32,.06,[circle(.03,0,.42,.5,1.82),circle(.14,.09,.36,.74,1.55),path([.33,.22],[.43,.32])]],
  space:[0xc57949,.29,.046,[diamond(),path([-.46,0],[.18,.15],[0,-.48]),path([.18,.15],[.45,0])]],
  gate:[0xdcaf77,.43,.044,[diamond(),circle(0,0,.25,0,2),roof]],
  catch:[0xbc392e,.42,.068,[path([-.38,.33],[.36,.36],[.37,-.33],[-.36,-.36],[-.38,.33]),path([-.21,.11],[.18,.11],[.18,-.13],[-.1,-.13]),path([-.08,.23],[-.08,-.21])]],
  seal:[0xae4135,.48,.058,[curl,path([-.22,.18],[.22,-.18]),path([-.22,-.18],[.22,.18])]],
  out:[0x994039,.48,.052,[path([-.45,.17],[-.24,.17],[0,-.2],[.27,.17],[.45,.17])]],
  free:[0x65b89c,.52,.046,[circle(-.05,0,.39,.64,1.3),circle(.05,0,.39,-.3,.36),path([-.13,-.14],[.04,.31])]],
  rescue:[0x64b28e,.48,.056,[circle(-.16,0,.25,.17,1.92),circle(.16,0,.25,-.82,.93)]],
  task:[0xd49c36,.5,.06,[curl,path([-.23,0],[-.048,-.18],[.38,.31])]],
  guide:[0xd29943,.43,.042,[roof,path([0,-.37],[0,.22])]],
  exit:[0xe1aa45,.62,.058,[roof,path([-.31,-.23],[0,.02],[.31,-.23]),path([0,.27],[0,.49])]],
  charge:[0xc59464,.25,.032,[circle(0,0,.37,.13,.86,6),circle(0,0,.37,1.13,1.86,6)]]
}
const capacity=224

export function createBrush(scene){
  const geo=new T.InstancedBufferGeometry()
  const plane=new T.PlaneGeometry(1,1)
  geo.index=plane.index
  for(const key of ['position','uv'])geo.setAttribute(key,plane.getAttribute(key))
  function attribute(name,size){
    const a=new T.InstancedBufferAttribute(new Float32Array(capacity*size),size)
    a.setUsage(T.DynamicDrawUsage);geo.setAttribute(name,a)
    return a
  }
  const anchors=attribute('anchor',3),lines=attribute('lineEnds',4),paint=attribute('dye',4),width=attribute('weight',1)
  const material=new T.ShaderMaterial({transparent:true,depthTest:true,depthWrite:false,toneMapped:false,
    vertexShader:`
      attribute vec3 anchor;
      attribute vec4 lineEnds;
      attribute vec4 dye;
      attribute float weight;
      varying vec4 ink;
      varying vec2 paper;
      void main(){
        vec4 centre=modelViewMatrix*vec4(anchor,1.);
        vec2 delta=lineEnds.zw-lineEnds.xy;
        vec2 tangent=delta/max(length(delta),.0001);
        vec2 bitangent=vec2(-tangent.y,tangent.x);
        centre.xy+=mix(lineEnds.xy,lineEnds.zw,uv.x);
        centre.xy+=tangent*position.x*weight+bitangent*position.y*weight*1.62;
        ink=dye;
        paper=uv;
        gl_Position=projectionMatrix*centre;
      }`,
    fragmentShader:`
      varying vec4 ink;
      varying vec2 paper;
      void main(){
        vec2 p=paper*2.-1.;
        float grain=sin(34.*p.y+5.*p.x)*sin(9.*p.x-21.*p.y);
        float edge=abs(p.y+.054*grain)*(.9+.23*p.x);
        float cap=1.-smoothstep(.64,1.,abs(p.x));
        float wash=(1.-smoothstep(.28,.97,edge))*cap;
        vec3 pigment=mix(ink.rgb*.53,ink.rgb+vec3(.31,.25,.17),smoothstep(.14,.58,edge));
        gl_FragColor=vec4(pigment,ink.a*wash);
        #include <colorspace_fragment>
      }`})
  const mesh=new T.Mesh(geo,material)
  mesh.name='本机笔触';mesh.visible=false;mesh.frustumCulled=false;geo.instanceCount=0
  mesh.raycast=()=>{}
  scene.add(mesh)
  const color=new T.Color()
  const pool=Array.from({length:12},()=>({pos:new T.Vector3(),life:0,priority:0}))
  let count=0,peak=0,replaced=0
  function stamp(kind,p,priority=0){
    if(!designs[kind]||!p||!Number.isFinite(p.x+p.y+p.z))return
    let slot=pool.find(s=>s.life<=0)
    if(!slot){
      slot=pool.reduce((best,s)=>s.priority<best.priority||s.priority===best.priority&&s.life<best.life?s:best)
      if(slot.priority>priority)return
      replaced++
    }
    slot.pos.copy(p);slot.kind=kind;slot.life=designs[kind][1];slot.priority=priority
  }
  function draw(dt,{camera,eye,low,reduce,anchor,ongoing}){
    count=0
    const cap=low?96:capacity
    function mark(kind,p,t,important){
      if(!p||eye||camera?.position?.distanceToSquared(p)<.75)return
      const [tint,,weight,paths]=designs[kind]
      const scale=reduce?.84:kind==='shade'?.95-.38*t:.72+.22*Math.min(1,t*4)
      // Offset in camera space so an overhead view never projects a stamp
      // across the player's face. The anchor keeps its true depth.
      const y=.96+(reduce?0:t*.16)
      const alpha=(important?.95:.83)*Math.min(1,(1-t)*2.5)
      color.setHex(tint)
      for(const points of paths)for(let j=1;j<points.length;j++){
        if(count>=cap)return
        const a=points[j-1],b=points[j]
        anchors.setXYZ(count,p.x,p.y+.4,p.z)
        lines.setXYZW(count,a[0]*scale,y+a[1]*scale,b[0]*scale,y+b[1]*scale)
        paint.setXYZW(count,color.r,color.g,color.b,alpha)
        width.setX(count,weight*(1.13-.26*j/points.length))
        count++
      }
    }
    if(ongoing)mark(ongoing,anchor,.45,true)
    for(let priority=1;priority>=0;priority--)for(const s of pool){
      if(s.life<=0||s.priority!==priority)continue
      mark(s.kind,s.pos,1-s.life/designs[s.kind][1],priority)
      s.life=Math.max(0,s.life-dt)
    }
    geo.instanceCount=count;mesh.visible=count>0;peak=Math.max(peak,count)
    if(count)for(const a of [anchors,lines,paint,width])a.needsUpdate=true
  }
  function clear(){
    for(const s of pool)s.life=0
    count=geo.instanceCount=0;mesh.visible=false
  }
  function dispose(){clear();scene.remove(mesh);geo.dispose();material.dispose()}
  return {stamp,draw,clear,dispose,stats:()=>({strokes:count,peak,replaced,slots:pool.filter(s=>s.life>0).length})}
}
