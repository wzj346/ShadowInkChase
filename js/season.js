import * as T from 'three'
import * as audio from './audio.js'
const poems=['星河倾落，万点流光。','天幕流锦，夜染青霓。','银汉无声，星海入梦。','金乌暂隐，天地失辉。','赤月临空，万山沉影。','云生千嶂，山隐浮烟。','雨霁初晴，长虹卧水。','万盏浮灯，寄愿长空。','白鹤衔云，振羽千山。','海上生明月，天涯共此时。']
export function season(b,tell,settings=()=>({})){
 const sky=new T.Group();b.scene.add(sky)
 const cloud=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:.83,fog:false}),130)
 cloud.frustumCulled=false;sky.add(cloud)
 const moon=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshBasicMaterial({fog:false}))
 sky.add(moon)
 const m=new T.Matrix4(),col=new T.Color()
 let last=-1,night=null
 return (s,p)=>{
  if(!s){sky.visible=false;b.night(false);night=null;last=-1;audio.clearSound();return}
  if(s.pause){audio.pauseSound(true);return}
  const {q,reduceMotion}=settings()
  const n=s.clock>=700
  if(night!==n){night=n;b.night(n)}
  const age=s.clock%90,a=Math.floor(s.clock/90)+s.seed,t=reduceMotion?12:age
  const k=(n?[0,1,2,2,7,7,9,4]:[5,6,8,8,5,6,8,3])[a%8]
  sky.visible=age<29&&a%3!==0
  if(sky.visible){
   if(last!==a){last=a;tell(poems[k])}
   sky.position.copy(b.camera.position)
   moon.visible=[3,4,9].includes(k);moon.material.color.setHex(k===3?0x24212c:k===4?0xe05942:0xffe6a6)
   moon.position.set(18,14+t*.75,-91);moon.scale.setScalar(k===9?14:8)
   cloud.count=moon.visible?0:k===8?(q==='low'?9:22):q==='low'?42:130
   cloud.material.opacity=Math.min(reduceMotion?.48:.8,age/3,(29-age)/4)
   for(let i=0;i<cloud.count;i++){
    const x=i/cloud.count,f=i*2.4,z=Math.sin(f)*88,y=(i*73%39)+18
    let [u,v,w,r,h,d,c]=[Math.cos(f)*88,y,z,.4,.4,.4,0xffeac8]
    if(k===0){v=65-(i*9+t*15)%53;u+=v*.4;r=.12;h=2.8}
    if(k===1){u=Math.sin(x*6.28)*83;w=Math.cos(x*6.28)*83;v=29+9*Math.cos(t*.26+10*x);r=d=3;h=12;c=i%2?0x8dd9df:0x927fc5}
    if(k===5){r=12;h=1.8;d=5;v=6+y*.12;u+=t*.63}
    if(k===6){u=62*Math.cos(x*Math.PI);w=-90;v=5+58*Math.sin(x*Math.PI);r=h=2;col.setHSL(x*.8,.72,.68);c=col.getHex()}
    if(k===7){v=-10+(t*2+i*7)%56;w*=.55;u*=.55;r=d=.6;h=1.1;c=0xffa343}
    if(k===8){u=(i*7+t*4)%130-65;v=21+Math.sin(i*.56)*4;w=-58+i;r=1.2;h=.18+.24*Math.abs(Math.sin(t*4+i));d=.3;c=0xfdf9ee}
    m.makeScale(r,h,d).setPosition(u,v,w)
    cloud.setMatrixAt(i,m);cloud.setColorAt(i,col.setHex(c))
   }
   cloud.instanceMatrix.needsUpdate=true;if(cloud.instanceColor)cloud.instanceColor.needsUpdate=true
  }
  // Same boolean and 35 m horizontal threshold as before. Nothing about
  // direction, precise range or opponent identity leaves this scope.
  audio.tension(s.ps.some(q=>q.h!==p.h&&!q.out&&Math.hypot(p.x-q.x,p.z-q.z)<35))
 }
}
