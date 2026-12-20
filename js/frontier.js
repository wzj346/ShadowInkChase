// Outer routes. Each record also supplies the field note and a keepsake.
// Design coordinates are kept in the original atlas units. Convert once at load.
export const worldRatio=.7,scale=4*worldRatio;
export function worldRegion([id,x,y,z,r,...info]){
  const elevation=y< -15?sea+(y-sea)*5:y>0?y*(id==='temple'||id==='cloud'?7:4):y;
  // Leave room for the 22 m gate wall, central pavilions and the town training lane.
  const radius=Math.max(r*scale,id==='town'?48:['ferry','elbow','bend'].includes(id)?24:0);
  return [id,x*scale,elevation,z*scale,radius,...info];
}
export const sea=-12.6,bed=-90,limitX=306*scale,limitZ=246*scale;
export const frontier=[
  ['canal',-125,-9,39,16,'乌篷水市','三张茶棚沿河排开，红帆从棚后探出头。','油纸伞','market'],
  ['mill',-122,-1,-17,15,'碧溪磨坊','水轮把溪水一斗斗送回木槽，过桥时听得最清楚。','竹水车','mill'],
  ['grove',-176,3,-45,19,'无昼森林','巨伞撑起一片暮色，树根旁的小蘑菇亮了一路。','夜光菇','mushroom'],
  ['hollow',-236,-5,-3,18,'萤火谷','黄昏般的谷底，虫灯在蕨叶上方一明一灭。','萤石灯','firefly'],
  ['desert',-255,6,62,21,'赤霞荒漠','风把沙丘削成一道道弧线，石门只剩半截。','赤砂岩','sand'],
  ['oasis',-192,-10,88,17,'月牙泉','几株椰树弯向半月形的泉眼，沙色在水边渐浅。','琉璃瓶','palm'],
  ['bell',-184,10,16,14,'暮钟寺','铜钟悬在红梁下，晚霞透过钟架落到石阶上。','铜铃','bell'],
  ['clay',-131,-3,105,18,'青瓷埠','一排青釉瓷坛靠在长窑旁，窑口还有一点火。','青瓷瓶','kiln'],

  ['spa',-95,12,-83,17,'暖玉汤','白汽从松枝下升起，石池边缘落着一圈薄雪。','温泉石','spa'],
  ['ice',-153,13,-136,21,'北境冰湖','冰面封着细长的白纹，水蓝色的冰棱向湖心倾斜。','冰晶','ice'],
  ['aurora',-89,25,-193,18,'极光原','青紫色的光带从冰原的一头缓缓游到另一头。','极光石','aurora'],
  ['cloud',-23,34,-136,17,'鲸游天渡','云鲸的长鳍掠过渡口，风吹散它身后的云絮。','云鲸鳞','whale'],
  ['mirrorSky',23,27,-204,20,'天空之镜','薄薄一层浅水托着白色石拱，云影穿过镜心。','云纹灯','mirror'],
  ['sword',62,19,-119,19,'万剑峰','一柄巨剑直入山脊，剑格上的铜色还没褪去。','玄铁剑','sword'],
  ['crater',119,7,-158,17,'星落谷','黑色陨石陷进碎岩之间，晶簇还带着星火。','星砂','meteor'],

  ['port',137,-11.85,-34,17,'浮灯港','灯塔照着木码头，红帆在港里轻轻起伏。','白螺贝','port'],
  ['cape',178,-10,-94,15,'回风岬','海岬上的风车转个不停，崖下有一片深水。','小风车','wind'],
  ['spine',230,-8,-59,19,'龙脊群岛','黛色石脊从海里拱起，像一条熟睡的龙。','龙纹石','spine'],
  ['bone',258,-23,3,17,'鲸落海','一列巨大的白骨弯成拱廊，小鱼在肋骨之间穿行。','鲸骨簪','bone'],
  ['palace',212,-24,59,20,'海底龙宫','殿前的珠灯沉在海底，檐角有成群的游鱼。','夜明珠','palace'],
  ['coral',155,-22,62,18,'珊瑚庭','橘红的珊瑚从白沙中长出来，鱼群绕开枝杈。','红珊瑚','coral'],
  ['sail',183,-11.8,4,14,'千帆汀','高桅杆上挂着晒干的帆布，风一来就鼓起肚子。','红帆船','sail'],
  ['lagoon',112,-11.9,102,16,'青螺湾','浅滩上藏着扇贝，明亮的沙脊一路伸进海里。','扇贝','shell'],

  ['marsh',-68,-11.8,91,17,'白鹭泽','芦穗拂过木桩，白鹭收起一条腿静静等鱼。','白羽','reed'],
  ['fire',-92,-11.7,154,17,'流灯浦','一盏盏纸灯散进浅水，摇出碎金似的倒影。','河灯','lantern'],
  ['islet',-34,-11.8,207,16,'南海椰屿','椰影在白沙上摇，一串小岛向北排到天尽头。','小椰树','palm'],
  ['rain',8,-11.6,126,16,'听雨洲','水亭檐下悬着长长短短的竹管，雨滴串成了帘。','雨铃','rain'],
  ['ruins',48,-23,184,21,'沉星古城','半沉的石柱围着一座旧城门，城外是幽蓝深海。','古城砖','ruins'],
  ['forget',112,-24,202,15,'忘川','幽青的灯火沿水底排成两行，照亮一段石阶。','幽莲','spirit'],
  ['moon',176,-11.8,150,19,'望潮岛','岸边两座月牙石门相对，涨潮时能听见回声。','潮音石','moon']
].map(worldRegion);
export const routes=[
  ['town','canal','mill','ruin'],['mill','grove','hollow','desert','oasis','clay','canal'],
  ['grove','bell','oasis'],['canal','bell','desert'],['hollow','bell'],
  ['grove','ice','aurora','mirrorSky','crater','cape'],['mill','spa','snow'],['spa','ice'],
  ['spa','cloud','temple'],['aurora','cloud','mirrorSky','sword','star'],['sword','crater'],
  ['east','port','cape','spine','bone','palace','coral','lagoon','mirror'],['port','sail','spine'],
  ['sail','palace'],['sail','coral'],['sail','bone'],['bend','port'],
  ['clay','marsh','lotusLake'],['marsh','fire','islet','rain','lotusLake'],['rain','marsh'],
  ['rain','lagoon','moon','palace'],['moon','forget','ruins','islet'],['rain','ruins'],['ruins','lagoon']
].flatMap(line=>line.slice(1).map((to,i)=>[line[i],to]));
export const outer=new Map(frontier.map(row=>[row[0],row]));

export const unit=2*scale,cols=Math.round(limitX*2/unit)+1,rows=Math.round(limitZ*2/unit)+1;
export const heights=new Float32Array(cols*rows).fill(bed);
const sky=new Set(['cloud','mirrorSky']);
const hills=frontier.filter(row=>!sky.has(row[0]));
const smooth=x=>x*x*(3-2*x);
// A shared height field for the coast, seabed and inland passes. Wide, flat
// areas at landmarks meet the existing walking planes without a step.
for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const x=i*unit-limitX,z=j*unit-limitZ;
  const ripple=Math.sin(.13*x+.04*z)+.6*Math.cos(.24*z-.16*x)+.31*Math.sin(.38*x+.47*z);
  // Deep trench off the whale coast.
  let h=bed-100*Math.exp(-((x/worldRatio-1020)**2+(z/worldRatio-385)**2)/12000)+.45*ripple;
  for(const [,cx,y,cz,r] of hills){
    const spread=scale*(y< -15?14:y< -11?12:y< -7?22:46);
    const d=Math.hypot(x-cx,z-cz)-r;
    if(d>spread+6)continue;
    if(d<=unit*1.42){h=y-.025;break}
    const k=Math.min(1,(d-unit*1.42)/(spread+3*ripple));
    h=Math.max(h,y-.025+(bed-y)*smooth(k)+Math.sin(k*Math.PI)*ripple*(y< -7?.65:2.1));
  }
  heights[j*cols+i]=h;
}
export function landY(x,z){
  const u=(x+limitX)/unit,w=(z+limitZ)/unit,i=Math.floor(u),j=Math.floor(w);
  if(i<0||i>=cols-1||j<0||j>=rows-1)return bed;
  const a=u-i,b=w-j,q=j*cols+i;
  // Match the triangle diagonal in the render mesh.
  return a+b<=1?heights[q]*(1-a-b)+heights[q+1]*a+heights[q+cols]*b:
    heights[q+cols+1]*(a+b-1)+heights[q+1]*(1-b)+heights[q+cols]*(1-a);
}
