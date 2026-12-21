import {worldRegion,scale,frontier,routes,outer,heights,unit,cols,rows,landY,sea,limitX,limitZ} from './frontier.js';
// Positions are foot coordinates. A deck and a cave may share the same x,z.
import {Vector3} from 'three';
import {BODY_RADIUS,separate,slide,intersectsBody} from './collision.js';
export const v = (x=0,y=0,z=0) => new Vector3(x,y,z);
export const clamp = (n,lo,hi) => Math.max(lo, Math.min(hi,n));
export const decks = [], paths = [], obstacles = [], nodes = {};
function node(id,x,y,z) {
  const point = {id, p:v(x,y,z), links:[]};
  nodes[id]=point;
  return point;
}
function deck(id,x,y,z,r,name,sign=1) {
  const n=node(id,x,y,z);
  decks.push({...n,r,name,sign});
}
deck('home',0,0,0,8.6,'栖墨庭');
deck('hall',-5,3.4,-2.5,7.5,'听风阁 · 二层');
deck('tower',-5,6.8,-2.5,7,'听风阁 · 三层');
deck('tree',5.5,4,-3,2.35,'树上茶台');
deck('gate',13.5,6,-3,3.85,'月门浮岛');
deck('cave',0,-5.8,1.3,7.9,'伏泉洞');
deck('turn',-11.5,-2.6,6,1.28,'临渊台');
deck('west',-20,4,-3,3.1,'松风台');
deck('under',13.5,2.1,-3,3.25,'倒悬庭',-1);
node('step',5.4,0,3.7);
node('north',-5,0,-2.5);
node('out',-7.89,0,3.4);
node('in',-4.4,-5.8,6.8);
node('tea',0,0,3);
node('well',3,-5.8,4);
export const spring=node('lotus',3.1,0,2.6).p;
function link(i,j,w=0,lift=false) {
  const a=nodes[i], b=nodes[j];
  a.links.push(b); b.links.push(a);
  if(!w) return;
  const dir=b.p.clone().sub(a.p).setY(0).normalize();
  const inset=Math.abs(a.p.y-b.p.y)>100?.005:.06;
  const rim=n=>lift?0:Math.max(0,(decks.find(d=>d.id===n.id)?.r||0)-inset);
  const from=a.p.clone().addScaledVector(dir,rim(a)),to=b.p.clone().addScaledVector(dir,-rim(b));
  const len=Math.hypot(to.x-from.x,to.z-from.z);
  paths.push({id:i+'-'+j,from:a,to:b,a:from,b:to,w,len,ux:dir.x,uz:dir.z,lift,sign:1,name:lift?'乘风井':outer.has(i)||outer.has(j)?Math.min(a.p.y,b.p.y)<sea?'海底古道':'山海长道':'木栈道'});
}
link('tea','lotus');link('lotus','step');link('tea','home');link('tea','step');link('tea','out');link('home','north');
link('home','step');link('home','out');link('north','out');
link('north','hall',1,true);link('hall','tower',1,true);
link('hall','tree',1.75);link('tree','step',2.15);link('tree','gate',1.95);
link('west','tower',1.85);link('out','turn',2.1);link('turn','in',2.1);
link('in','cave');link('in','well');link('well','cave');
// Outer valleys and sky roads share the home graph. Lengths are world units.
const valleys=[
  ['bamboo',-42,3,-14,12,'听竹谷','竹径穿过山腹，往北是雪线。'],
  ['ruin',-74,-2,-21,13,'石隐林','穿过古老的石阵，向南下到灯市。'],
  ['town',-77,-4,19,15,'枕河镇','沿着灯火和白墙，找小镇中央的长街。'],
  ['maple',-43,1,32,13,'丹枫渡','枫树掩映的渡口，西接古镇。'],
  ['ferry',-21,-2,26,6,'风铃渡','两条栈道在这里汇入回家的路。'],
  ['snow',-43,15,-49,12,'白鹿岭','雪松和峭壁之间，抬头能看见山顶的殿宇。'],
  ['temple',-8,29,-68,14,'云上天宫','群峰之巅，往南能望见家里的古树。'],
  ['steps',-4,20,-37,7,'摘星台','沿悬空长阶向上，听风声穿过星环。'],
  ['star',26,24,-57,10,'观星崖','悬空的浑仪终日转动。'],
  ['ridge',53,16,-42,11,'青屏山','山背有一条路通向东海。'],
  ['east',85,10,-28,13,'东海望楼','高台尽头有一片悬在云里的海。'],
  ['teaHill',36,8,-13,10,'茶山','过了月门浮岛，沿茶垄一路向东。'],
  ['falls',62,6,-4,14,'飞瀑顶','绕过悬崖外侧的栈道，可以走到瀑布下面。'],
  ['elbow',92,0,2,6,'听泉台','一路往下，看看水流去了哪里。'],
  ['bend',82,-6,23,6,'回澜栈','从瀑布外侧绕到悬崖的背面。'],
  ['pool',62,-11,-1,15,'水帘洞','抬头是飞瀑顶，脚下是发光的潭水。'],
  ['reef',42,-9,24,10,'萤石滩','走过蓝色晶簇，沿长桥去月湖。'],
  ['reed',15,-6,30,10,'芦花洲','半岛向北有一条路，径直回到伏泉洞。'],
  ['lotusLake',-4,-9,60,15,'千叶莲湖','莲叶浮在水面上，走到花心试试。'],
  ['mirror',33,-3,64,13,'镜月湾','穿过山海相映的月环，回到高处的天宫。'],
];
export const regions=[...valleys.map(worldRegion),...frontier];
for(const [id,x,y,z,r,name] of regions){
  deck(id,x,y,z,r,name);nodes[id].remote=true;
}
// These six lots have clear approaches on both sides of the street.
export const townRooms=[[-26,-16],[-13,-16],[13,-16],[26,-16],[-13,16],[13,16]];
export const waterfall=decks.find(d=>d.id==='falls');
export const roads=[
  ['west','bamboo'],['bamboo','ruin'],['ruin','town'],['town','maple'],['maple','ferry'],['ferry','turn'],
  ['bamboo','snow'],['snow','temple'],['temple','steps'],['steps','star'],['star','temple'],['star','ridge'],
  ['ridge','east'],['east','falls'],['ridge','teaHill'],['teaHill','gate'],['teaHill','falls'],
  ['falls','elbow'],['elbow','bend'],['bend','pool'],['pool','reef'],['reef','reed'],['reed','in'],
  ['reed','lotusLake'],['lotusLake','mirror'],['mirror','reef'],['ferry','lotusLake'],
  ...routes,
];
for(const [a,b] of roads)link(a,b,6);
export const springs=[spring,nodes.lotusLake.p,nodes.steps.p];
export const portals=[
  {from:'gate',to:'under',sign:1},{from:'under',to:'gate',sign:-1},
  {from:'mirror',to:'temple',sign:1},{from:'temple',to:'mirror',sign:1}
].map(portal=>({...portal,p:nodes[portal.from].p}));
export const bridges=paths.filter(s=>!s.lift);
// Landings end at the waterline. They are walkable, but not through roads
// for villagers or the automatic bridge-following shadow ability.
const approaches={
  cave:[15,135,285],ruin:[60,150],town:[75,195],maple:[30,195],ferry:[315],
  reed:[30,150],pool:[90,165,270],bend:[90,195],reef:[90,330],
  lotusLake:[75,195,285],mirror:[75,165],
  canal:[135],oasis:[195],port:[315,180],cape:[60,195],spine:[45,240],
  sail:[105,180,270],lagoon:[15,165],marsh:[135,300],fire:[75,225],
  islet:[90,195],rain:[45,180],moon:[75,195]
};
export const docks=decks.flatMap(deck=>(approaches[deck.id]||[]).map(angle=>{
  const yaw=angle*Math.PI/180,ux=Math.sin(yaw),uz=-Math.cos(yaw);
  const a=deck.p.clone().add(v(ux,0,uz).multiplyScalar(deck.r));
  const len=Math.max(outer.has(deck.id)?12:6,Math.ceil((a.y-sea)*1.4));
  const b=v(a.x+len*ux,sea+.19,a.z+len*uz);
  return {dock:true,deck,a,b,ux,uz,len,w:4.4,sign:1,name:deck.name+' · 灯渡'};
}));
// Cut the pass in the shared grid, including the corners of cells crossed by
// the road. This keeps both the rendered slope and the seabed below the path.
for(const {a,b,w,len,ux,uz,from,to,deck} of [...bridges,...docks]){
  if(deck ? !outer.has(deck.id) : !outer.has(from.id)&&!outer.has(to.id))continue;
  const pad=unit*Math.SQRT2+w*.5;
  const x0=Math.max(0,Math.floor((Math.min(a.x,b.x)-pad+limitX)/unit));
  const z0=Math.max(0,Math.floor((Math.min(a.z,b.z)-pad+limitZ)/unit));
  for(let j=z0;j<rows&&j*unit-limitZ<=Math.max(a.z,b.z)+pad;j++)
    for(let i=x0;i<cols&&i*unit-limitX<=Math.max(a.x,b.x)+pad;i++){
      const x=i*unit-limitX-a.x,z=j*unit-limitZ-a.z,d=x*ux+z*uz;
      if(d< -pad||d>len+pad||Math.abs(x*uz-z*ux)>pad)continue;
      const q=j*cols+i;
      heights[q]=Math.min(heights[q],a.y+(b.y-a.y)*d/len-(deck ? .95 : .075));
    }
}
export const pillars=[[-5.8,1.2,1.3],[-3,-3.4,1.45],[2,-3,1.55],[5.9,1.8,1.22]];
export const trunks=[[1.35,-4.55,1.05],[-20.7,-4.1,.55],[15.8,-4.4,.45]];
export function obstacle(x,z,r,base,top,kind){obstacles.push({x,z,r,base,top,kind})}
export function wall(x,z,hx,hz,base,top,kind='wall'){
  obstacles.push({x,z,hx,hz,r:Math.hypot(hx,hz),base,top,kind});
}
pillars.forEach(([x,z,r])=>obstacle(x,z,r,-5.8,0));
trunks.forEach(([x,z,r],i)=>obstacle(x,z,r,[0,4,6][i],i?9:9.6));
// A one-metre apron around each cell covers a normal physics substep
// plus the body radius. Large deltas query all cells along their path.
const solidCells=new Map(),empty=[];
let indexed=-1;
function indexSolids(){
  if(indexed===obstacles.length)return;
  solidCells.clear();
  for(const o of obstacles){
    const w=(o.hx??o.r)+1,d=(o.hz??o.r)+1;
    for(let i=cell(o.x-w);i<=cell(o.x+w);i++)
      for(let j=cell(o.z-d);j<=cell(o.z+d);j++){
        const k=key(i,j);
        if(!solidCells.has(k))solidCells.set(k,[]);
        solidCells.get(k).push(o);
      }
  }
  indexed=obstacles.length;
}
export function obstaclesAt(x,z){
  indexSolids();
  return solidCells.get(key(cell(x),cell(z)))||empty;
}
export function nearbyObstacles(x,z,r){
  indexSolids();
  const near=o=>(x-o.x)**2+(z-o.z)**2<=(r+o.r)**2;
  if(r>60)return obstacles.filter(near);
  const found=new Set();
  for(let i=cell(x-r);i<=cell(x+r);i++)for(let j=cell(z-r);j<=cell(z+r);j++)
    for(const o of solidCells.get(key(i,j))||empty)if(near(o))found.add(o);
  return [...found];
}
export function pushOut(p,sign=1){
  for(let step=0;step<4;step++){
    let moved=false;
    for(const o of obstaclesAt(p.x,p.z))if(separate(p,o,sign))moved=true;
    if(!moved)break;
  }
}
function along(from,to){
  const dx=to.x-from.x,dz=to.z-from.z;
  return Math.abs(dx)+Math.abs(dz)<=.54?obstaclesAt(from.x,from.z):
    nearbyObstacles(from.x,from.z,Math.hypot(dx,dz)+1);
}
export function bodyBlocked(from,to,sign=1){
  return along(from,to).some(o=>intersectsBody(from,to,o,sign));
}
export function sweepMove(from,to,sign=1){
  const list=along(from,to);
  if(list.length){
    // Resolve vertical hits before horizontal separation. A water jump
    // under the gallery must stop at the beams, not eject into an alley.
    if(sign>0&&from.y<=headSpace&&to.y>headSpace&&intersectsBody(from,to,soffit))to.y=headSpace-.001;
    if(sign>0&&from.y>=balcony.a.y&&to.y<soffit.top&&heightAt(balcony,to.x,to.z)!==null)to.y=balcony.a.y;
    slide(from,to,list,sign);
    pushOut(to,sign);
  }
  return to;
}
export function heightAt(s,x,z,margin=0){
  if(s.roof){
    const dx=Math.abs(x-s.p.x)/s.w,dz=Math.abs(z-s.p.z)/s.d;
    if(dx>1+margin/s.w||dz>1+margin/s.d)return null;
    if(s.gable)return s.p.y+s.h*(1-dz);
    return s.p.y+s.h*Math.abs(1-Math.max(dx,dz))**1.8+.49*Math.min(dx,dz)**3;
  }
  if(s.r)return (x-s.p.x)**2+(z-s.p.z)**2 <= (s.r+margin)**2?s.p.y:null;
  const dx=x-s.a.x,dz=z-s.a.z,d=dx*s.ux+dz*s.uz;
  if(d<(s.dock?-.65:-.04)||d>s.len+.04||Math.abs(dx*s.uz-dz*s.ux)>s.w*.5+margin)return null;
  return s.a.y+(s.b.y-s.a.y)*clamp(d/s.len,0,1);
}
export const floors=[...decks,...bridges,...docks];
// Three local walking surfaces, kept out of the inter-island graph. The
// stair treads share a continuous grade with the AI and the sight test.
function gallerySpan(x,z,h,x1,z1,h1,w){
  const a=nodes.town.p.clone().add(v(x,h,z)),b=nodes.town.p.clone().add(v(x1,h1,z1));
  const len=Math.hypot(b.x-a.x,b.z-a.z);
  return {gallery:true,id:'town',wild:true,name:'枕河镇 · 灯廊',sign:1,
    a,b,len,ux:(b.x-a.x)/len,uz:(b.z-a.z)/len,w};
}
export const gallery=[
  gallerySpan(-3.6,28.4,3.2,19,28.4,3.2,4),
  gallerySpan(.6,19.2,0,.6,26.4,3.2,3.2),
  gallerySpan(26.2,28.4,0,19,28.4,3.2,3.2)
];
// Inset the slab by the sweep radius so the stairs can meet it cleanly.
const balcony=gallery[0],hx=balcony.len/2-BODY_RADIUS,hz=balcony.w/2-BODY_RADIUS;
const soffit={x:(balcony.a.x+balcony.b.x)/2,z:balcony.a.z,hx,hz,r:Math.hypot(hx,hz),
  top:balcony.a.y-.16,base:balcony.a.y-.48,kind:'gallery-floor'};
const headSpace=soffit.base-.76;
obstacles.push(soffit);
// A bridge and everything above/below it share a horizontal bucket.
const buckets=new Map(),cell=x=>Math.floor(x/10),key=(x,z)=>x*1024+z;
function indexFloor(s){
  const a=s.p||s.a,b=s.p||s.b,r=(s.roof?Math.max(s.w,s.d):s.r||s.w)+.3;
  for(let x=cell(Math.min(a.x,b.x)-r);x<=cell(Math.max(a.x,b.x)+r);x++)
    for(let z=cell(Math.min(a.z,b.z)-r);z<=cell(Math.max(a.z,b.z)+r);z++){
      const k=key(x,z);if(!buckets.has(k))buckets.set(k,[]);
      buckets.get(k).push(s);
    }
}
floors.forEach(indexFloor);
gallery.forEach(indexFloor);
export const rooftops=[];
export function registerRoof(x,y,z,w,d,h,gable=false){
  const s={roof:true,wild:true,gable,p:v(x,y,z),w,d,h,sign:1,name:'屋顶'};
  rooftops.push(s);indexFloor(s);
}
export function overheadAt(p){
  return (buckets.get(key(cell(p.x),cell(p.z)))||[]).find(s=>{
    if(!s.roof&&(!s.from||s.lift))return false;
    const y=heightAt(s,p.x,p.z);
    return y!==null&&Math.abs(y-p.y)<.4;
  });
}
export function crossesDeck(a,b){
  const dy=b.y-a.y;
  if(Math.abs(dy)<.05)return false;
  const x=(a.x+b.x)/2,z=(a.z+b.z)/2;
  for(const s of buckets.get(key(cell(x),cell(z)))||[]){
    if(!s.roof&&!s.from&&!s.gallery)continue;
    const y=heightAt(s,x,z);
    if(y===null)continue;
    const ya=heightAt(s,a.x,a.z)??y,yb=heightAt(s,b.x,b.z)??y;
    if((a.y+.55-ya)*(b.y+.55-yb)<0)return true;
  }
  return false;
}
const coast={wild:true,name:'山野'},deep={wild:true,name:'海床'};
export function ground(p,sign=1,reach=.26){
  let best=null;
  for(const s of buckets.get(key(cell(p.x),cell(p.z)))||[]){
    if(s.sign!==sign)continue;
    const y=heightAt(s,p.x,p.z,.05);
    if(y!==null&&(y-p.y)*sign<=reach&&(!best||(y-best.y)*sign>0))best={s,y};
  }
  if(!best&&sign===1&&Math.abs(p.x)<limitX&&Math.abs(p.z)<limitZ){
    // The coast extends into the inner sea. Keep its dry slopes walkable
    // across the tile boundary without filling the void below sky islands.
    const y=landY(p.x,p.z);
    if(y<=p.y+reach&&(y>=sea-.38||Math.abs(p.x)>94*scale||Math.abs(p.z)>78*scale))
      return {s:y<sea?deep:coast,y};
  }
  return best;
}
export function nearest(p,sign=1){
  const s=ground(p,sign)?.s;
  if(s?.dock)return nodes[s.deck.id];
  if(s&&nodes[s.id]?.remote)return nodes[s.id];
  if(s&&!s.r&&!s.wild)return s.a.distanceToSquared(p)<s.b.distanceToSquared(p)?s.from:s.to;
  let near=nodes.under,d=Infinity;
  for(const n of Object.values(nodes)){
    if((n===nodes.under)!==(sign<0)||s&&!s.wild&&n.p.y!==s.p.y)continue;
    const dist=n.p.distanceToSquared(p);
    if(dist<d){near=n;d=dist}
  }
  return near;
}
export function route(from,to){
  const queue=[[from]],seen=new Set([from]);
  for(const line of queue){
    const last=line[line.length-1];
    if(last===to)return line.slice(1);
    for(const next of last.links)if(!seen.has(next)){
      seen.add(next);queue.push([...line,next]);
    }
  }
  return [];
}

// NPCs approach each lip horizontally before ascending or descending.
export function crossings(from,to){
  const s=bridges.find(b=>b.from===from&&b.to===to||b.from===to&&b.to===from);
  if(!s)return [to];
  return (s.from===from?[s.a,s.b]:[s.b,s.a]).map(p=>({p})).concat(to);
}
