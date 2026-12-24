import {aimSpace,chargeTime,shortRange,longRange} from './space.js';
import {createCompanion} from './companion.js';
import {cascadeAt,capacity} from './water.js';
import {weather} from './weather.js';
import {makeJournal,travelFriend,collection,remember} from './journal.js';
import {buildSea} from './ocean.js';
import {outer,sea,limitX,limitZ,landY} from './frontier.js';
import {painting,brushwork,styles as styleNames,controls} from './painting.js';
import {flipSurface,endShadow,shadowTarget,shadowLeap,attachShadow} from './shadow.js';
import {landing} from './sight.js';
import {bearing,mouseLook} from './navigation.js';
import {bindFocusEvents,createFeelPanel,createKeyEdges,createOrbitProbe,damp,flyVelocity,lookDelta} from './feel.js';
import {makeCompass} from './compass.js';
import {makeAtlas} from './atlas.js';
import * as T from 'three';
import * as audio from './audio.js';
import {state,commit,spendDust,todayISO} from './store.js';
import {nodes,springs,ground,v,clamp,waterfall} from './terrain.js';
import {buildGarden} from './garden.js';
import {explorationProps} from './talent-art.js';
import {createFlock,powerKeys,giftGuide,travelSpeed,dress,skinOptions} from './flock.js';
import {legacyArt} from './ink-gel.js';
import {cacheScenery,createMonitor} from './performance.js';

const $=s=>document.querySelector(s),space=$('#space'),canvas=$('#scene-canvas');
const ray=new T.Raycaster(),pointer=new T.Vector2(),clip=new T.Plane(v(0,-1,0),0);
const perfOptions=new URLSearchParams(location.search);
const journalPanel=$('#journal'),atlasPanel=$('#atlas');
const reuseScratch=perfOptions.get('perfBaseline')!=='1';
// Keep the matrix-cache experiment opt-in until hardware measurements
// confirm a net improvement. Both paths expose identical diagnostics.
const optimized=perfOptions.get('perfBaseline')==='0';
const cameraOffset=v(),cameraParts=[],cameraHits=[],cachedActors=[],fogShade=new T.Color(),seaShade=new T.Color();
let monitor;
const keys=new Set(),touches=new Map(),stick=new T.Vector2();
const edges=createKeyEdges();
const view={target:v(),center:v(),yaw:0,angle:.29,dist:43,r:43,sign:1};
const compass=makeCompass();
const steering=bearing(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const modes={heading:'航向跟随',free:'自由探索',drag:'自由拖拽'};
const walkKeys=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'];
let waterPointer=null,joyPointer=null,shadeInput=null,wallWeight=0,shadeTilt=0;
let orbit,feelPanel,resetFollow=true;
const lessMotion=()=>reduced.matches||match?.look?.()?.reduceMotion;
const wallNormal=v(0,0,1);
function shadeStart(id){
  if(shadeInput!==null||player?.host||player?.d.gift!=='遁影')return;
  shadeInput=id;ability();
}
function shadeEnd(kick=false){
  shadeInput=null;
  if(player?.shading){
    endShadow(player,kick);
    if(kick)audio.pop();
  }
}
const cursor=new T.Vector2();
function aimShadow(e){
  if(e)cursor.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
  ray.setFromCamera(mouse.locked()?pointer.set(0,0):cursor,camera);
  const surface=landing(ray.ray,player,cut);
  const anchor=shadowTarget(player,ray.ray,match?.lesson()?[]:flock.blobs,cut,surface?surface.distance+.45:Infinity);
  if(anchor)return anchor;
  if(surface&&surface.p.distanceTo(player.p)<=40)return surface;
  return null;
}
function leapShadow(e){
  const spot=aimShadow(e);
  if(!shadowLeap(player,spot,flock.burst)){hint('点亮紫环的树干、墙面、石柱或伙伴',1400);return}
  match?.blink();arrive();hint('影跃 · '+spot.name,900);
}
// Keep both actors and their saved gifts intact. Until the first command,
// the host continues its current activity with the shadow following along.
let bond=null;
const borrowTime=10;
const borrowLeft=()=>bond?Math.max(0,(bond.until-performance.now())/1000):0;
function takeControl(){
  if(!bond||bond.active)return;
  const b=bond.host;
  if(b.pair?.pair===b)flock.release(b.pair);
  flock.stop(b);b.mode='player';b.task='附影';b.cool=0;
  const floor=ground(b.p,b.sign,.12);
  b.floor=!!floor&&Math.abs(floor.y-b.p.y)<.15;
  if(b.floor){b.p.y=floor.y;if(b.sign>0)b.safe=b.p.clone()}
  bond.active=true;
}
function endBorrow(stay=false){
  if(!bond)return;
  const {shadow,host,active}=bond;
  bond=null;
  finishAim(true);stopWind(true);spaceSince=waterPointer=shadeInput=null;
  keys.delete('q');keys.delete(' ');
  if(active){
    flock.water.reset();flock.metal.reset();flock.seal.clearMark();flock.wind.endLoan(host);
    // Do not drop either actor into a bottomless gap when flight ends.
    if(!ground(host.p,host.sign,.35)){
      const safe=host.sign<0?nodes.under.p:host.safe||nodes.tea.p;
      host.p.copy(safe);
    }
    flock.release(host);host.cool=0;
    host.visitPoint=host.local&&host.p.distanceTo(host.local.center)>host.local.r?host.p.clone():null;
  }
  host.root.visible=true;
  shadow.p.copy(host.p);shadow.sign=host.sign;
  player=selected=shadow;
  if(!stay)shadeEnd();
  updateUI();
}
function hitchShadow(){
  if(bond)endBorrow(true);
  if(player?.d.gift!=='遁影')return;
  if(player.host){shadeEnd(true);hint('跃出影子',900);return}
  const target=aimShadow()?.host;
  if(!attachShadow(player,flock.blobs,target)){hint('瞄准一只团子，或靠近伙伴再按 R',1800);return}
  const host=player.host;
  bond={shadow:player,host,active:false,until:performance.now()+borrowTime*1000};
  shadeInput=null;keys.delete('q');
  player=selected=host;
  updateUI();arrive();hud();
  const extra=watery()?' · G 唤潮':windy()?' · G 龙卷风':gilded()?' · G 接伙伴':blinking()?' · G 设锚或返回':'';
  hint('借用'+host.d.gift+' '+borrowTime+' 秒 · Q '+powerKeys[host.d.gift]+extra+' · R 脱离',3200);
}
function checkBorrow(){
  if(!bond)return;
  if(!bond.shadow.host||!flock.blobs.includes(bond.host)){
    endBorrow();return;
  }
  if(!borrowLeft()){
    endBorrow(true);hint('借用结束，继续附影 · R 或空格跃出',2000);
  }
}
function markShadow(){
  const b=player,focus=$('#shadow-focus');
  focus.hidden=!b?.shading||!!b.host||!mouse.locked();
  const spot=b?.shading&&!b.host?aimShadow():bond?.host||b?.host;
  focus.classList.toggle('on',!!spot);
  flock.highlight(spot,b?.sign,!!(bond||b?.host));
}
let control='heading',mouse,glance=false,offset=0,tilt=0,high=false,manualUntil=0;
const walking=()=>walkKeys.some(k=>keys.has(k));
const canLook=()=>player&&!(retain&&high)&&!modal&&space.classList.contains('active')&&$('#atlas').hidden&&
  $('#blob-card').hidden&&$('#worry-modal').hidden&&$('#palette').hidden&&!keys.has('alt')&&
  (control==='free'||control==='heading'&&(walking()||aim?.pointerId===null||breath?.id==='q'));
function turn(dx,dy){
  if(aim?.active){dx/=aim.zoom;dy/=aim.zoom}
  if(glance){
    offset-=dx;tilt=clamp(tilt+dy,-1.4-view.angle,1.42-view.angle);
  }else{
    view.yaw-=dx;
    if(!high)view.angle=clamp(view.angle+dy,-1.46,1.48);
    manualUntil=now+4;
  }
}
function pointerTurn(dx,dy,e){
  if(e&&e.pointerType!=='mouse')turn(dx,dy);
  else turn(...lookDelta(dx,dy,match?.look?.()));
}
function overhead(value){
  high=value;
  $('#overhead').setAttribute('aria-pressed',String(value));
  $('#overhead').textContent=value?'还原':'俯视';
}
function perspective(){overhead(false);first=!first;updateUI()}
function cycle(){
  clearKeys();
  control=({heading:'free',free:'drag',drag:'heading'})[control];
  save('steering',control);updateUI();
  hint({heading:'航向跟随 · W 前进，A / D 转弯，S 掉头，右键回望',
    free:'自由探索 · 移动鼠标环视，Alt 临时释放，Esc 解锁',
    drag:'自由拖拽 · WASD 移动，拖动环视'}[control]);
  if(control==='free')mouse.lock();
}
const places={
  all:['全景','栖墨洞天',[1,1,0],44,.265,.115,0],
  top:['树台','树上茶台',[2,4,-3],16,.3,-.52,0],
  yard:['庭院','栖墨庭',[0,.55,2],15,.39,.21,0],
  lake:['洞湖','伏泉洞',[0,-5.2,2],16,.32,.05,-.7],
  isle:['浮岛','月门浮岛',[13.5,4.5,-3],19,.07,.34,0],
  below:['倒悬','倒悬庭',[13.5,1.25,-3],11,-.46,-.14,0],
};
const icons={
 all:'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5',
 top:'M12 22V10 M8 14H4L12 2l8 12h-4l5 4H3l5-4',
 yard:'M2 11l10-8 10 8H2M5 11v9h14v-9M10 20v-6h4v6',
 lake:'M2 8q2 3 5 0t5 0 5 0 5 0M2 13q2 3 5 0t5 0 5 0 5 0M2 18q2 3 5 0t5 0 5 0 5 0',
 isle:'M2 15l7-11 5 8 3-5 5 8H2M4 19h14M10 22h4',
 below:'M3 4h18M5 8l7 13 7-13zM10 8l2 5 2-5',
 watch:'M2 12Q12 -2 22 12Q12 26 2 12M16 12a4 4 0 1 0-8 0a4 4 0 0 0 8 0',
 toy:'M22 12a10 10 0 1 0-20 0a10 10 0 1 0 20 0M5 5q4 13 14 14M5 19Q6 8 19 5',
 play:'M5 19q-4-2-3-7C4 2 19 2 22 12q1 8-10 8z M9 11v3M15 11v3',
 gold:'M4 20L9 6l7-4 4 6-3 8L4 20l10-10 M5 5l1-3M2 7l3 1M18 20l3-2',
 clean:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
 jump:'M12 21V3M5 10l7-7 7 7',exit:'M11 4H4v16h7M9 12h13l-5-5M22 12l-5 5'
};
const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[id]+'"/></svg>';
let scene,camera,renderer,garden,flock,ready=false,selected=null,player=null,first=false,auto=false,cut=0;
let now=0,last=0,nextWatch=0,lastHUD='',place='all',gesture=null,zoom=0,timer=0,moveSpeed=1,quality,clipOn=false;
let gestureTime=0,modal='',context='',targetSpot=null;
let companion,ocean,render,ink,book,shelf,air,retain=false;
const fmt=b=>b.d.name&&(b.d.named||!/^墨[一二三四五六七八九十]+$/.test(b.d.name))?b.d.name:b.d.gift+'团子';
function hint(msg,ms=3300){
  const h=$('#space-hint');h.textContent=msg;h.style.opacity=1;
  clearTimeout(timer);timer=setTimeout(()=>h.style.opacity=0,ms);
}
function save(k,value){commit(s=>s.settings[k]=value,{silent:true})}
function selectPlace(id,snap=false){
  leave();place=id;const [,label,p,d,a,y,c]=places[id];
  view.target.set(...p);view.angle=a;view.yaw=y;
  view.dist=d*Math.max(1,(id==='all'?1.29:.8)/camera.aspect);cut=c;
  if(snap){view.center.copy(view.target);view.r=view.dist}
  $('#place').textContent=label;
  document.querySelectorAll('#layers button').forEach(b=>b.classList.toggle('on',b.dataset.at===id));
  if(id==='lake')hint('已剖开上层，可以沿外侧栈道走回庭院');
  if(id==='isle'||id==='below')hint('化身后靠近月门，按 E 穿到岛的另一面');
}
function clearKeys(keepLoan=false){
  edges.clear();joyPointer=null;
  anchorPress=metalPress=null;
  if(keepLoan!==true)endBorrow();
  shadeEnd();finishAim(true);stopWind(true);spaceSince=null;
  mouse?.unlock();steering.clear();glance=false;offset=tilt=0;
  waterPointer=null;if(player)player.chainWater=false;
  if(player)player.boosting=false;
  keys.clear();stick.set(0,0);$('#joy-knob').style.transform='';
  if(gesture?.held)flock.release(gesture.b);
  touches.clear();gesture=null;zoom=0;
}
function loseFocus(){
  clearKeys();
  match?.inputLost?.();
}
export function suspend(){
  monitor?.interrupt();
  $('#journal').close();clearKeys();last=0;closePanel();$('#atlas').hidden=true;$('#blob-card').hidden=true;
}
function leave(){
  endBorrow();
  flock.metal.reset();
  if(player){flock.release(player);player.root.visible=true}
  clearKeys();retain=false;overhead(false);auto=false;player=selected=null;first=false;cut=0;view.sign=1;
  $('#blob-card').hidden=true;space.classList.remove('playing');
  updateUI();
}
function follow(b,play=false,watch=false){
  if(!b||b.pet||match&&!play)return;
  resetFollow=true;
  flock.metal.reset();clearKeys();
  if(player&&player!==b){player.root.visible=true;flock.release(player)}
  if(!play)retain=false;
  overhead(retain);manualUntil=0;first=false;selected=b;player=play?b:null;auto=watch;place='';
  if(play){flock.stop(b);b.cool=0;b.mode='player';b.task='化身';b.floor=false;b.root.visible=true}
  view.dist=play?5.6:7.4;view.angle=play?.28:.42;view.sign=b.sign;
  view.yaw=play?b.facing+Math.PI:0;
  space.classList.toggle('playing',play);$('#blob-card').hidden=true;
  document.querySelectorAll('#layers button').forEach(el=>el.classList.remove('on'));
  if(play){
    if(control==='free')mouse.lock();
    hint(matchMedia('(pointer:coarse)').matches?'摇杆移动 · 右侧切换镜头':control==='heading'?
      'W 前进 · A/D 转弯 · S 掉头 · Tab 切换镜头':'WASD 移动 · Tab 切换镜头 · V 视角');
  }
  updateUI();
}
function next(delta=1){
  const bs=flock.blobs.filter(b=>!b.pet&&(b===selected||b.p.distanceTo(view.target)<22)),idx=bs.indexOf(selected);
  follow(bs[(idx+delta+bs.length)%bs.length],!!player);
}
function peek(){
  const list=flock.blobs.filter(b=>!b.pet&&b!==selected&&!b.distant&&b.p.distanceTo(view.target)<15&&(b.mode==='pair'||b.cast>0||b.task==='追绣球'));
  const local=flock.blobs.filter(b=>!b.pet&&!b.distant&&b.p.distanceTo(view.target)<15);
  const source=list.length?list:local.length?local:flock.blobs.filter(b=>!b.pet&&!b.distant);
  follow(source[Math.floor(Math.random()*source.length)],false,true);nextWatch=now+9;
}
function play(){
  if(player){const old=bond?.shadow||player;leave();follow(old);return}
  const sign=place==='below'?-1:1;
  const nearest=flock.blobs.filter(b=>!b.pet&&b.sign===sign).sort((a,b)=>a.p.distanceToSquared(view.target)-b.p.distanceToSquared(view.target))[0];
  follow(selected||nearest||flock.blobs[0],true);
}
function forward(){return v(-Math.sin(view.yaw)*view.sign,0,-Math.cos(view.yaw))}
const gilded=()=>player?.d.gift==='御金';
const watery=()=>player?.d.gift==='御水';
const windy=()=>player?.d.gift==='御风';
const blinking=()=>player?.d.gift==='空间';
const competitive=()=>!!match?.competitive();
let anchorPress=null,metalPress=null;
const bypassHeading=()=>blinking()||player?.shading;
function inputDirection(usePitch=false){
  const z=Number(keys.has('w')||keys.has('arrowup'))-Number(keys.has('s')||keys.has('arrowdown'));
  const x=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
  const y=Number(keys.has(' '))-Number(keys.has('x'));
  const f=forward(),d=f.clone().multiplyScalar(z);
  d.addScaledVector(v(-f.z*view.sign,0,f.x*view.sign),x);
  d.y=y*player.sign;
  if(!d.lengthSq())return usePitch?camera.getWorldDirection(v()):f;
  return d.normalize();
}
function rush(){
  if(flock.wind.rush(player,inputDirection()))audio.whoosh();
  else hint('风冲恢复中',700);
}
function arrive(){
  resetFollow=true;
  view.sign=player.sign;
  view.center.copy(player.p);view.center.y+=player.sign*.64;
  view.target.copy(view.center);
  audio.whoosh();
  if(!lessMotion())$('#space-vignette').animate([
    {backgroundColor:'#172427e0'},{backgroundColor:'#17242700'}
  ],{duration:330,easing:'ease-out'});
}
function returnInk(){
  if(!blinking()||aim)return;
  if(!flock.seal.remaining){
    hint(flock.seal.set(player)?'锚点已设 · 30 秒内按 R 返回':'此处无法设锚',1400);return;
  }
  if(!flock.seal.back(player)){hint('锚点超出 400 米或落点不可用',1600);return}
  match?.blink();arrive();hint('回到空间锚点',1300);
}
function magnify(factor){
  if(aim&&blinking())aim.range=clamp((aim.range??aim.target?.distance??100)*factor,2,400);
  else if(aim)aim.zoom=clamp(aim.zoom*factor,1,12);
}
let breath=null;
function startWind(kind,id){
  if(kind==='push'&&id==='q'){rush();return}
  if(competitive())return;
  takeControl();
  if(!windy()||breath)return;
  breath={kind,id,start:performance.now()};
  if(kind==='pull')audio.whoosh();
  if(id==='q'&&control==='heading')mouse.lock();
}
function stopWind(cancel=false){
  const tap=breath?.kind==='push'&&performance.now()-breath.start<220;
  breath=null;flock?.wind.direct(null,null);
  if(tap&&!cancel&&windy())ability();
  if(mouse&&control==='heading'&&!walking()&&!aim&&!breath)mouse.unlock();
}
function rideWind(){
  takeControl();
  if(!windy())return;
  spaceSince=null;
  const flying=flock.wind.flight(player);
  audio.whoosh();updateUI();
  hint(flying?'乘风 · 空格升高，X 下降，Shift 加速，F 落下':'收风落地',2100);
}
function summonWind(){
  if(competitive())return;
  takeControl();
  if(!windy())return;
  const b=player,dir=forward(),p=b.p.clone();
  const distance=clamp(1.25/Math.tan(clamp(view.angle,.14,1.15)),2,9);
  for(let r=distance;r>=0;r-=.5){
    const spot=p.clone().addScaledVector(dir,r),floor=ground(spot,b.sign,1.6);
    if(!floor||Math.abs(floor.y-p.y)>(b.fly?50:3))continue;
    spot.y=floor.y;
    if(flock.wind.summon(spot,b.sign,bond?.host)){
      audio.whoosh();hint(bond?'龙卷风 · 借用结束时收风':'龙卷风 · 12 秒 · 按 E 送一颗绣球进去',2500);return;
    }
  }
  hint('前方没有落脚处，移到岛面上方试试');
}
function windDrive(){
  if(!breath||!windy())return;
  if(breath.kind==='push'&&performance.now()-breath.start<220)return;
  if(!flock.wind.kind&&breath.kind==='push')audio.whoosh();
  const pitch=high?1.29:view.angle;
  const dir=forward().multiplyScalar(Math.cos(pitch)).setY(-Math.sin(pitch)*player.sign);
  flock.wind.direct(player,breath.kind,dir);
}
let aim=null,spaceSince=null;
function beginAim(pointerId=null){
  takeControl();
  if(!(gilded()||blinking())||aim||flock.metal.moving)return;
  aim={pointerId,start:performance.now(),zoom:2,target:null,active:false};
  if(pointerId===null)mouse.lock();
}
function scopeCamera(){
  if(!aim||aim.active||performance.now()-aim.start<230)return;
  aim.active=true;aim.elapsed=0;player.aiming=true;aim.overhead=high;
  overhead(false);glance=false;offset=tilt=0;
  $('#scope').classList.toggle('ink-eye',blinking());
  $('#zoom-tools').hidden=false;
  $('#scope').hidden=false;space.classList.add('aiming');
  hint(blinking()?'滚轮选距离 · 蓄满松开跨越 · 右键取消':aim.pointerId===null?'滚轮变焦 · 朱印亮起可落脚 · 松开跃进 · 右键取消':'滑动瞄准 · 朱印亮起后松开跃进',3200);
}
function finishAim(cancel=false){
  if(!aim)return;
  const shot=aim;aim=null;
  if(control==='heading'&&!walking())mouse.unlock();
  if(!shot.active){
    if(!cancel&&performance.now()-shot.start<230)ability();
    return;
  }
  player.aiming=false;overhead(shot.overhead);
  camera.fov=39;camera.updateProjectionMatrix();
  $('#zoom-tools').hidden=true;
  $('#scope').hidden=true;space.classList.remove('aiming');
  if(cancel){hint('已取消',750);return}
  if(!shot.target){hint('没有落脚处，对准岛面或栈道再试试',1800);return}
  if(blinking()){
    if(shot.elapsed<chargeTime(player.p.distanceTo(shot.target.p))){hint('空间未建立，按住 Q 等待蓄满',1200);return}
    if(flock.seal.cross(player,shot.target)){match?.blink();
      arrive();
      hint('跨越至'+shot.target.name,1000);
    }else hint('超过当前跨越距离',1000);
    return;
  }
  if(flock.metal.dash(player,shot.target)){audio.whoosh();hint('踏金跃进 · '+shot.target.name,1250);
  }
}
function jumpOrRise(){
  if(!player||aim||flock.metal.moving)return;
  takeControl();
  if(watery()&&flock.water.climb(player)){audio.splash();hint('逆瀑而上');return}
  if(player.swim&&!player.host)return;
  if(player.shading){shadeEnd(true);return}
  if(match?.arena()&&(!gilded()||match.lesson()))flock.jump(player);
  else if(gilded()){
    flock.metal.jump(player);
  }else if(!player.fly){
    if(windy())spaceSince=performance.now();
    flock.jump(player);
  }
  audio.pop();
}
function crew(){
  if(competitive())return;
  takeControl();
  if(!gilded()||aim||flock.metal.moving)return;
  if(flock.metal.count){
    flock.metal.unload();audio.plink();hint('伙伴们落地啦',1000);
  }else{
    const n=flock.metal.gather(player);
    if(n)audio.chime();
    hint(n?'接上了 '+n+' 只团子 · 再按 '+(bond?'G':'R')+' 放下':'到伙伴身边再按 '+(bond?'G':'R'),2000);
  }
}
function lift(e){
  if(competitive())return;
  takeControl();
  if(!gilded()||aim||flock.metal.moving)return;
  if(mouse.locked())ray.setFromCamera(pointer.set(0,0),camera);
  else setRay(e);
  const actors=flock.blobs.filter(b=>!b.pet&&b!==player&&b.root.visible&&b.sign===player.sign);
  const objects=actors.map(b=>b.ball);
  for(const item of flock.items)if(!item.worry)objects.push(item.obj.children[0]);
  const hit=ray.intersectObjects(objects,false).find(h=>!cut||h.point.y<=cut);
  const target=hit&&(hit.object.userData.blob||flock.items.find(o=>o.obj===hit.object.parent));
  if(!target){hint('点团子或绣球托起 · '+(bond?'G':'R')+' 一起接走',1300);return}
  if(target.riding){
    flock.metal.unload(target,camera.getWorldDirection(v()));audio.pop();
    hint(target.obj?'接球！':'落地啦',850);
  }else if(flock.metal.board(player,target)){
    audio.plink(2);hint(target.obj?'再点绣球将它掷出':'再点一下放下，'+(bond?'G':'R')+' 放下全部',1600);
  }else hint(flock.metal.count>=6?'已带上六个伙伴或绣球':'再靠近一些',1000);
}
function summonTide(){
  if(competitive())return;
  if(!watery())return;
  takeControl();
  if(player.boat||player.climbing){hint('下船或离开瀑布后再唤潮');return}
  if(flock.water.tide){hint('浪潮还在前行，按 Q 跃离浪尖');return}
  if(!flock.water.wave(player,forward()))return;
  audio.splash();hint('乘浪 · 按 Q 跃离浪尖',1350);
}
function castBubble(e){
  if(competitive())return;
  if(!watery())return;
  takeControl();
  if(mouse.locked())ray.setFromCamera(pointer.set(0,0),camera);
  else setRay(e);
  const candidates=flock.blobs.filter(b=>!b.pet&&b!==player&&b.root.visible&&b.sign===player.sign).map(b=>b.ball);
  candidates.push(...flock.water.art.shells.filter(m=>m.visible));
  const hit=ray.intersectObjects(candidates,false).find(h=>!cut||h.point.y<=cut);
  const result=flock.water.bubble(player,hit?.object.userData.blob);
  if(!result){hint('点附近的伙伴套上水泡，再点一下戳破',1400);return}
  if(result==='pop')audio.pop();else audio.plink();
}
function ability(){
  if(competitive()&&windy()){rush();return}
  if(!player||aim||flock.metal.moving)return;
  takeControl();
  const b=player;
  if(competitive()&&gilded()){flock.metal.launch(b,inputDirection(true),false);return}
  const gift=b.d.gift;
  if(gift==='御水'&&(b.boat||b.climbing||b.swim&&b.p.y<sea-.85)){
    hint(b.boat?'下船后即可踏莲':b.climbing?'正在逆游':'按空格浮到水面，按住穿流可跃出水面',1350);return;
  }
  if(b.cool>0){hint('还有 '+(Math.ceil(b.cool*10)/10)+' 秒',650);return}
  const result=flock.cast(b,blinking()?inputDirection():forward(),true);
  if(gift==='空间'&&!result.blocked){match?.blink();resetFollow=true}
  if(gift==='空间'&&result.blocked)hint('距离不足或落点受阻',1000);
  if(gift==='普通')hint(result.friends?result.friends+' 只团子答应来玩了':'靠近同一层的伙伴再试试',1800);
  if(gift==='御风')hint(result.balls?'绣球也飞起来了！':result.friends?'带着 '+result.friends+' 只团子乘风而起':'靠近团子或绣球，一起乘风',1500);
}
function tryGift(gift){
  const center=selected?.p||view.target;
  const candidates=flock.blobs.filter(b=>!b.pet&&b.d.gift===gift&&!b.distant&&b.mode!=='held');
  const b=candidates.sort((a,b)=>a.p.distanceToSquared(center)-b.p.distanceToSquared(center))[0];
  if(!b){hint('附近还没找到这类团子');return}
  closePanel();
  if(player!==b)follow(b,true);
  hint(gift+' · '+giftGuide[gift],4200);
}
function gold(){
  const b=selected?.d.gift==='御金'?selected:flock.blobs.filter(b=>b.d.gift==='御金'&&b.sign===1).sort((a,b)=>a.p.distanceToSquared(view.target)-b.p.distanceToSquared(view.target))[0];
  if(b){follow(b,true);hint(giftGuide.御金,4200)}
}
function interact(){
  if(!player||aim||flock.metal.moving&&!bond)return;
  const b=player;
  if(bond||b.host){hitchShadow();return}
  if(b.crossing)return;
  if(watery()&&flock.water.climb(b)){audio.splash();hint('逆瀑而上');return}
  if(b.swim){
    if(b.p.y<sea-.85){hint('按住空格浮上海面即可乘舟');return}
    b.boat=!b.boat;audio.splash();hud();return;
  }
  if(targetSpot){
    const to=garden.spots.find(g=>g.from===targetSpot.to);
    shadeEnd();b.p.copy(to.p);b.p.z+=.82;b.sign=to.sign;view.sign=b.sign;
    b.vel.set(0,0,0);b.floor=true;b.fly=false;b.cast=0;b.waterJumps=0;b.metalJump=false;
    resetFollow=true;view.center.copy(b.p);view.yaw=0;view.angle=.29;flock.burst(b.p);audio.chime();
    hint(to.from==='temple'?'一步到了云上天宫':to.from==='mirror'?'到了镜月湾':b.sign<0?'脚下是岛底，头顶是云海':'回到浮岛');targetSpot=null;return;
  }
  if(context==='上楼'||context==='下楼'){
    resetFollow=true;
    shadeEnd();b.p.y+=context==='上楼'?3.4:-3.4;b.vel.set(0,0,0);b.floor=true;
    flock.burst(b.p);audio.bell();hint('按住 Shift 再按 E 可以下楼');return;
  }
  if(context==='茶会'){tea();return}
  toss();
}
function tea(){
  const count=flock.call(v(-2.75,0,2),player,'喝茶');audio.chime();hint(count?'附近的团子来喝茶了':'附近的团子都在忙');
}
function toss(){
  if(windy()||gilded()&&!player.floor){
    const b=player,f=forward();
    flock.toy(b.p.clone().addScaledVector(f,1).add(v(0,.8*b.sign,0)),b.sign);
    const ball=flock.items.at(-1);
    ball.vel.copy(f).multiplyScalar(5.5);ball.vel.y=4*b.sign;ball.cool=.38;
    audio.pop();return;
  }
  const p=selected?selected.p.clone():view.target.clone();
  if(player)p.addScaledVector(forward(),1.2);
  if(!selected&&place==='all')p.copy(nodes.tea.p);
  const sign=selected?.sign||(place==='below'?-1:1),g=ground(p,sign,1);
  if(!g){hint('把镜头对准一块空地，或选中一只团子');return}
  p.y=g.y+1.1*sign;flock.toy(p,sign);audio.pop();
}
function togglePaint(){
  closePanel();retain=!retain;
  steering.clear();
  if(retain){
    if(!player)play();
    mouse.unlock();first=false;overhead(true);view.dist=Math.max(16,view.dist);
    updateUI();
  }
  hint(retain?'留墨 · 方向键落笔，P 收笔，O 导出':'已收笔，画迹保留');
}
function clean(){
  const on=space.classList.toggle('clean');$('#restore-ui').hidden=!on;
  closePanel();$('#blob-card').hidden=true;
}
function updateUI(){
  const coarse=matchMedia('(pointer:coarse)').matches||innerWidth<900;
  $('#joy').hidden=$('#touch-act').hidden=!player||!coarse;
  $('#sink').hidden=!player?.fly&&!player?.swim;$('#rise').textContent=player?.fly||player?.swim?'升':'跳';
  $('#eye-tools').hidden=!blinking();
  $('#water-tools').hidden=!watery();
  for(const id of ['#pearls','#tide','#wind-storm','#wind-pull','#carry','#sight'])$(id).hidden=competitive();
  $('#wind-tools').hidden=!windy();
  if(windy())$('#wind-fly').textContent=player.fly?'落下':'乘风';
  $('#shadow-tools').hidden=!!bond||player?.d.gift!=='遁影';
  for(const selector of ['#carry','#wind-storm','#ink-return','#tide']){
    const btn=$(selector);btn.title=btn.title.replace(/^[RG] /,bond?'G ':'R ');
  }
  $('#gold-tools').hidden=!gilded();
  $('#boost').hidden=!coarse;
  $('#steering').hidden=!player;
  $('#steering').textContent=modes[control];
  $('#focus-strip').hidden=!selected;
  $('#who').classList.toggle('borrowed',!!bond);
  $('#population').textContent=flock.family;
  const ops=player?[
    ['cast','gold',powerKeys[player.d.gift],ability],
    ['interact','toy',context||'绣球',interact],
    ['embody-btn','exit','退出',play],
    ['pov','watch',first?'跟随':'第一人称',perspective],
    ['clean','clean','净屏',clean]
  ]:[
    ['watch','watch',auto?'停下':'随便看看',()=>{if(auto){auto=false;updateUI()}else peek()}],
    ['toy','toy','绣球',toss],['embody-btn','play','化身',play],['gold','gold','御金',gold],['clean','clean','净屏',clean]
  ];
  const bar=$('#actions');bar.replaceChildren();
  for(const [id,svg,label,fn] of ops){
    const btn=document.createElement('button');btn.id=id;
    btn.innerHTML=icon(svg)+'<span>'+label+'</span>';btn.onclick=fn;
    btn.classList.toggle('on',(auto&&id==='watch')||(!!player?.fly&&id==='cast'));
    if(id==='cast'){
      btn.title=bond&&player.d.gift==='遁影'?'按住 Q 化影，R 跃出':
        giftGuide[player.d.gift].replace('R ',bond?'G ':'R ');
      if(windy()){
        btn.onpointerdown=e=>{if(e.button===0)startWind('push',e.pointerId)};
        btn.onclick=e=>{if(!e.detail)ability()};
      }
      if(player.d.gift==='遁影'){
        btn.onpointerdown=e=>{if(e.button===0)shadeStart(e.pointerId)};
        btn.onclick=e=>{if(!e.detail)hint('按住技能化影，松开恢复')};
      }
      if(player.d.gift==='御水'){
        btn.onpointerdown=e=>{
          if(e.button!==0)return;
          waterPointer=e.pointerId;ability();
        };
        btn.onclick=e=>{if(!e.detail)ability()};
      }
    }
    bar.append(btn);
  }
}
function hud(){
  if(!selected)return;
  const b=selected,g=ground(b.p,b.sign);
  const overSea=b.sign>0&&b.p.y>=sea-.85&&g?.y<sea-.38;
  const loc=b.climbing?'飞瀑':overSea?'海面':b.swim&&!g?.s.r?(b.p.y<sea-.85?'海底':'海面'):g?.s.name||'云海';
  const remaining=borrowLeft();
  if(bond)$('#who').style.setProperty('--remaining',100*remaining/borrowTime+'%');
  const text=bond?'附影 · '+b.d.gift+' · '+Math.ceil(remaining)+' 秒':fmt(b)+' · '+(player?(b.host?'附影 · '+fmt(b.host):b.fly?'飞行中':b.boat?'行舟':b.climbing?'逆瀑':flock.water.tide?.riding?'乘浪':b.flowing?'穿流':b.swim?(b.p.y<sea-.8?'潜水':watery()?'踏水':'游泳'):'化身中'):b.task);
  if(text!==lastHUD){$('#who').textContent=text;lastHUD=text}
  if($('#place').textContent!==loc)$('#place').textContent=loc;
  if(player){
    if(gilded()){
      const n=flock.metal.count,carry=n?'放下 · '+n:'接伙伴';
      if($('#carry').textContent!==carry)$('#carry').textContent=carry;
      $('#sight').classList.toggle('on',!!aim?.active);
    }
    if(blinking()){
      const back=$('#ink-return'),left=Math.ceil(flock.seal.remaining);
      back.hidden=!!aim;
      const label=left?'回锚 · '+left+'s':'设置锚点';
      if(back.textContent!==label)back.textContent=label;
    }
    if(windy()){
      const storm=flock.wind.storm;
      const status=storm?'旋风 '+Math.ceil(storm.borrower?Math.min(remaining,storm.life):storm.life)+'s':'龙卷风';
      if($('#wind-storm').textContent!==status)$('#wind-storm').textContent=status;
      $('#wind-pull').classList.toggle('on',flock.wind.kind==='pull');
      $('#wind-fly').classList.toggle('on',b.fly);
    }
    if(b.d.gift==='遁影'){
      const label=b.host?'脱离':'附影';
      if($('#attach').textContent!==label)$('#attach').textContent=label;
      $('#attach').classList.toggle('on',!!b.host);
      $('#surge').classList.toggle('on',!!b.surge);
    }
    const drops=watery()?flock.water.count(b):0;
    if(watery()){
      const meter=$('#pearls'),tide=$('#tide');
      const amount=drops+' / '+capacity;
      if(meter.textContent!==amount)meter.textContent=amount;
      tide.classList.toggle('ready',!flock.water.tide);
      $('#current').classList.toggle('on',!!b.flowing);
    }
    const label=$('#cast span');
    const skill=b.host?'附影中':b.crossing?'影渡中':b.shading?(b.cling?'贴壁遁行':b.glide?.kind==='rim'?'沿岸寻桥':b.glide?.kind==='bridge'?'循桥疾行':'贴地遁行'):flock.metal.moving?'踏金跃进':windy()&&flock.wind.kind==='push'?'吹风中':b.climbing?'逆瀑而上':b.cool>0?(Math.ceil(b.cool*10)/10).toFixed(1)+' 秒':
      b.waterJumps>=2?'踏莲再跳':b.waterJumps?'空中再跳':powerKeys[b.d.gift];
    if(label.textContent!==skill)label.textContent=skill;
  }
  const p=b.p;
  targetSpot=garden.spots.find(g=>g.sign===b.sign&&p.distanceTo(g.p)<2.05);
  let action='绣球';
  if(bond||b.host)action='跃出';
  else if(watery()&&!b.climbing&&!b.boat&&cascadeAt(b))action='逆瀑';
  else if(b.swim)action=b.boat?'下船':'乘舟';
  else if(targetSpot)action='穿月门';
  else if(Math.hypot(p.x+5,p.z+2.5)<1.62&&p.y>-.3&&p.y<7.2&&b.floor)
    action=p.y>6||p.y>3&&keys.has('shift')?'下楼':'上楼';
  else if(p.distanceTo(v(-2.75,0,2))<2.3)action='茶会';
  if(action!==context||player&&player.fly!==$('#cast').classList.contains('on')){context=action;if(player)updateUI()}
}
function card(){
  if(!selected)return;
  clearKeys();closePanel();auto=false;updateUI();
  const el=$('#blob-card'),b=selected,d=b.d;
  el.hidden=false;
  el.innerHTML='<button class="close">✕</button><h4></h4><p></p><input maxlength="10" placeholder="给它起名（可留空）"><div class="panel-btns"><button class="btn" id="rename">保存名字</button><button class="btn" id="split">分裂</button></div><select aria-label="装扮"><option value="">不戴装饰</option><option>朱砂点</option><option>竹叶</option><option>黛青纹</option></select><button class="btn" id="wear">换装</button>';
  el.querySelector('h4').textContent=d.gift+' · '+b.task;
  el.querySelector('p').textContent=(d.personality.social>.5?'爱凑热闹':'喜欢独处')+' · '+powerKeys[d.gift]+'。'+giftGuide[d.gift]+remember(b);
  el.querySelector('.close').onclick=()=>el.hidden=true;
  const input=el.querySelector('input'),sel=el.querySelector('select');
  input.value=d.name;sel.value=d.accessory||'';
  $('#rename').onclick=()=>{commit(()=>{d.name=input.value.trim();d.named=true},{silent:true});el.hidden=true};
  $('#split').onclick=()=>{if(!flock.split(b))hint('院子里已有 60 只团子');el.hidden=true;updateUI()};
  function price(){return sel.value&&!d.owned?.includes(sel.value)&&sel.value!==d.accessory?sel.selectedIndex*4+4:0}
  sel.onchange=()=>$('#wear').textContent=price()?'换装 · '+price()+' 灵尘':'换装';sel.onchange();
  $('#wear').onclick=()=>{
    if(price()&&!spendDust(price())){hint('灵尘不够了');return}
    commit(()=>{d.owned=[...new Set([...(d.owned||[]),d.accessory,sel.value].filter(Boolean))];d.accessory=sel.value||null},{silent:true});
    dress(b);audio.plink();el.hidden=true;
  };
}
function closePanel(){$('#panel').hidden=true;modal=''}
function palette(){
  const name=state.settings.universe||'mist';
  garden.palette(name,state.settings.fog??.5);
  scene.fog.density*=Math.min(1,camera.aspect/1.16);
  if(name==='rain')scene.fog.density*=1.55;
  space.classList.toggle('night',name==='night');
  $('#universe-title').textContent=styleNames[name];
}
function panel(type){
  clearKeys();
  if(modal===type){closePanel();return}
  modal=type;$('#blob-card').hidden=true;$('#panel').hidden=false;
  $('.panel-title').textContent=type==='help'?'怎么玩':type==='skills'?'团子天赋':'造境';
  const body=$('#panel-body');body.scrollTop=0;
  if(type==='skills'){
    body.innerHTML='<p>选一系化身最近的团子。按 Q 或点下方技能施展，T 打开这张表。</p>';
    for(const [gift,desc] of Object.entries(giftGuide)){
      const btn=document.createElement('button');btn.className='skill-choice';btn.dataset.gift=gift;
      btn.innerHTML='<b>'+gift+' · '+powerKeys[gift]+'</b><span>'+desc+'</span>';
      btn.onclick=()=>tryGift(gift);body.append(btn);
    }
    return;
  }
  if(type==='help'){
    body.innerHTML='<h4>画境与出海</h4><p>按 P 开启留墨，移动作画。造境可调笔墨、清墨和导出，H 净屏。入海后按空格上浮，X 下潜，水面按 E 乘舟或下船。J 打开山海手记。司南的红色勺柄始终指南，数字是视线方位。山海图上北下南，蓝色箭头表示你在看哪边，金色菱形是上岸点。入水后跟着司南旁的金箭头找最近的灯渡，浮出水面，游或划到两盏红灯笼之间，沿木坡直走上岸。</p><h4>看看它们在做什么</h4><p>点一下团子跟拍，点下方名字能改名、装扮、分裂。按住团子拎起，轻放或甩出去。点击石桌开茶会，踩上莲花会弹起来。按 Esc 返回。</p><h4>去别处看看</h4><p>按 M 打开山海图，点地名观察或带同伴过去。拖动环视，滚轮或双指缩放。右键拖动平移，双击地面移到近处。WASD 飞行，空格上升，Shift 下降。「洞湖」会剖开上方庭院。</p><h4>化身</h4><p>化身时，戴桃花的墨团子会跟在你身边。第一人称下她会暂停跟随，切回跟随视角或俯视时再回来。平时你跳她跳，你飞她飞，遁影时化作粉色影子，瞬移后她会带着桃花出现在身旁。停下脚步，她会靠过来看你。</p><p>WASD / 摇杆跑动，Shift 用于游泳和天赋加速，空格跳跃。V 第一人称，T 选天赋，Q 施展，E 互动。</p><h4>遁影</h4><p>按住 Q 或底部技能化影，沿岸自动接桥，迎墙攀爬，空格蹬跳。按住 Shift 冲向对岸，会沿墨迹影渡，找不到落点就沿岸寻桥。手机可直接按住「影渡」配合摇杆。</p><p>化影时瞄准树干、墙、石柱或伙伴，出现紫环后左键影跃，可连续点选。对准团子按 R 附影，没对准时会选身边最近的伙伴。松开 Q 仍会跟随。前 10 秒可控制伙伴，用 Q、空格和 F 施展它的天赋。龙卷风、接伙伴或回墨改按 G。按 R 或点「跃出」随时脱离。到时恢复跟随，也可按空格跃出。</p><h4>空间</h4><p>轻按 Q 定向短闪，连续使用距离衰减。长按 Q 瞄准，滚轮调距离，蓄满松开跨越。R 设置锚点，30 秒内再次按 R 可从 400 米内返回，长按清除。</p><h4>御水 · 踏莲</h4><p>水珠始终满格，按 Q 可在空中连续踏莲，次数不限。踏莲向上跳跃，空中可用方向键调整落点。按住 Q 落地连跳。</p><p>按 Shift 穿流，空中点按可射出水箭。踏水时 X 下潜，按住 Shift 和空格冲出水面。在水帘洞靠近瀑布，按空格逆游。</p><p>点伙伴套上水泡，走近推着玩，再点戳破。R 唤潮，按 Q 从浪尖跃出。附影时改用 G 唤潮。</p><h4>御风</h4><p>Q 释放定向风冲，按住吹风按钮吹风，向脚下吹可弹起。按住右键或「吸风」把伙伴和绣球拉近。R 在前方放龙卷风，E 扔绣球。F 或长按空格起飞，空格升、X 降，Shift 加速，F 落下。</p><h4>御金</h4><p>空格踏金，Q 弹射，长按蓄力。连续借力可以加速，空格中断弹射。E 抛绣球。</p><p>点团子或绣球托起，再点放下或掷球。R 一次接上附近最多六只伙伴，再按放下。手机按住「瞄准」滑动，松开跃进。</p><p>到阁楼中心按 E 上楼，Shift + E 下楼。浮岛月门通向倒悬庭。跟拍时用左右箭头换一只。按 C 俯视，再按一次还原。观察时按上下箭头调高低，按 + / − 缩放。</p><h4>化身后按 Tab 切换镜头</h4><p>航向跟随时 W 前进，A / D 或移动鼠标转向，S 掉头。自由探索时鼠标固定，直接移动鼠标环视，按住 Alt 临时释放，Esc 解锁，点击画面重新锁定。两种模式下按住右键可回望。自由拖拽时光标始终可用。</p>';
    return;
  }
  const slider=(id,label,min,max,step,val)=>'<div class="ctl"><label for="'+id+'" class="ctl-label">'+label+'<output>'+val+'</output></label><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></div>';
  const currentSkin=skinOptions.find(s=>s.id===state.settings.skin)||skinOptions[0];
  const skinControl=legacyArt?'':'<div class="ctl"><div class="ctl-label">化身皮肤<span>仅化身生效</span></div><div class="skin-list">'+
    skinOptions.map(s=>'<button class="skin-choice'+(s.id===currentSkin.id?' on':'')+'" data-skin="'+s.id+'" aria-pressed="'+String(s.id===currentSkin.id)+'" style="--skin-a:'+s.color+';--skin-b:'+s.accent+'"><i aria-hidden="true"></i><span>'+s.name+'</span></button>').join('')+
    '</div><p class="skin-note" id="skin-note">'+currentSkin.note+'</p></div>';
  body.innerHTML='<div class="ctl">画境<select id="ctl-universe"><option value="mist">青绿山水</option><option value="line">墨韵</option><option value="rain">烟雨江南</option><option value="night">月下丹青</option></select></div>'+
    skinControl+
    '<div class="panel-btns"><button id="paint" class="btn cinnabar">'+(retain?'收笔':'留墨作画')+'</button><button class="btn" id="erase">清墨</button></div><p>按 P 留墨或收笔，O 导出。墨迹留在本次游览里，导出可保存画作。</p>'+
    controls.map(([id,label,min,max,step,def])=>slider(id,label,min,max,step,state.settings[id]??def)).join('')+
    '<label class="ctl-label">其他团子的墨迹<input id="others" type="checkbox" '+(state.settings.others===false?'':'checked')+'></label>'+
    slider('count','家中和每处外景的团子数量',12,60,1,flock.family)+slider('pace','活动节奏',.4,1.6,.1,moveSpeed)+
    '<div class="ctl">画质<select id="ctl-quality"><option value="auto">自动</option><option value="low">低 · 省电 24 帧</option><option value="med">中 · 平衡 40 帧</option><option value="high">高 · 精细 60 帧</option></select></div><div class="panel-btns"><button class="btn" id="ctl-reset">回全景</button><button class="btn" id="gather">开茶会</button><button class="btn wide" id="outing">跟团子出游</button><button class="btn wide" id="ctl-export">导出山水画</button><button class="btn wide" id="ctl-worry">弹走烦恼</button></div>';
  for(const el of body.querySelectorAll('input[type=range]'))el.oninput=()=>{
    el.previousElementSibling.querySelector('output').textContent=el.value;
    if(controls.some(([key])=>key===el.id)){
      state.settings[el.id]=+el.value;
      if(el.id==='fog')palette();
    }
  };
  for(const [key] of controls)$('#'+key).onchange=e=>save(key,+e.target.value);
  for(const btn of body.querySelectorAll('[data-skin]'))btn.onclick=()=>{
    save('skin',btn.dataset.skin);
    for(const choice of body.querySelectorAll('[data-skin]')){
      const on=choice===btn;choice.classList.toggle('on',on);choice.setAttribute('aria-pressed',String(on));
    }
    const skin=skinOptions.find(s=>s.id===btn.dataset.skin);
    $('#skin-note').textContent=skin.note;
    if(player)hint('化身皮肤 · '+skin.name,1600);
  };
  $('#others').onchange=e=>save('others',e.target.checked);
  $('#paint').onclick=togglePaint;
  $('#erase').onclick=()=>{ink.clear();hint('已清墨')};
  $('#ctl-universe').value=state.settings.universe;
  $('#ctl-universe').onchange=e=>{save('universe',e.target.value);palette()};
  $('#ctl-quality').value=quality;$('#ctl-quality').onchange=e=>{quality=e.target.value;save('quality',quality);resize()};
  $('#count').onchange=e=>{
    if(selected?.i>=+e.target.value)selectPlace('all');
    flock.population(+e.target.value);updateUI();
  };
  $('#pace').onchange=e=>{moveSpeed=+e.target.value;save('pace',moveSpeed)};

  $('#ctl-reset').onclick=()=>{selectPlace('all');closePanel()};
  $('#gather').onclick=()=>{selectPlace('yard');tea();closePanel()};
  $('#outing').onclick=()=>{
    leave();closePanel();
    const b=flock.outing();if(b){follow(b);hint('跟着它们走一段吧')}else hint('大家都忙着呢，过一会再来');
  };
  $('#ctl-worry').onclick=()=>{closePanel();document.dispatchEvent(new CustomEvent('open-worry'))};
  $('#ctl-export').onclick=exportPainting;
}
let pendingExport=false;
function exportPainting(){
  pendingExport=true;closePanel();
}
function downloadPainting(){
  pendingExport=false;
  const link=document.createElement('a');
  link.download='山海画卷-'+styleNames[state.settings.universe]+'-'+todayISO()+'.png';
  canvas.toBlob(blob=>{
    if(!blob){hint('画作未能保存，请重试');return}
    link.href=URL.createObjectURL(blob);link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),5000);
  });
}
export function launchWorry(){
  const p=(selected?.p||nodes.tea.p).clone();p.y+=1.3;
  flock.toy(p,1,true);flock.items.at(-1).vel.copy(forward()).multiplyScalar(5).add(v(0,7,0));
  audio.whoosh();hint('扔出去啦');
}
function setRay(e){
  pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
  ray.setFromCamera(pointer,camera);
}
function hits(){
  const objects=[...flock.blobs.filter(b=>!b.pet&&b.root.visible).map(b=>b.ball),...garden.parts.filter(m=>m.visible)];
  return ray.intersectObjects(objects,false).find(h=>!cut||h.point.y<=cut);
}
function goTo(region,visit){
  const [id,x,y,z,r,name]=region,lead=selected&&(!selected.local||watery())?selected:flock.blobs[0];
  selectPlace(id==='home'?'yard':'all');
  if(visit){
    flock.visit(id,lead,travelFriend(id,flock));follow(lead,true);
    if(outer.has(id)){view.yaw=.09;view.angle=.46;view.dist=13.5}
    audio.chime();
    hint(name+(y<sea?' · 空格上浮，X 下潜，水面按 E 乘舟':' · 同伴也跟来了'));
  }else if(id!=='home'){
    place=id;view.target.set(x,y+.8,z+(['temple','east','pool'].includes(id)?2.6:0));
    view.angle=id==='pool'?.24:id==='town'?1.02:.61;view.yaw=.14;
    view.dist=(id==='pool'?29:Math.max(19,r*2.18))*Math.max(1,.86/camera.aspect);
    if(id==='pool')cut=1;
    if(['elbow','bend','ferry'].includes(id))view.angle=.32;
    $('#place').textContent=name;
    document.querySelectorAll('#layers button').forEach(el=>el.classList.remove('on'));
    hint(region[6]);
  }
}
function openBook(){
  clearKeys();closePanel();$('#blob-card').hidden=$('#atlas').hidden=true;book.open();
}
function journalSetup(){
  book=makeJournal(flock,goTo,()=>{
    selectPlace('yard');view.target.set(3.4,.77,4.95);view.angle=.23;view.dist=5.3/Math.min(1,camera.aspect);view.yaw=0;
    $('#place').textContent='庭中风物';
  },hint);
}
function bind(){
  $('#journal-btn').onclick=openBook;
  control=Object.hasOwn(modes,state.settings.steering)?state.settings.steering:'heading';
  mouse=mouseLook(canvas,canLook,(dx,dy)=>{
    if((!gesture||mouse.locked())&&(dx||dy))pointerTurn(dx*.0032,dy*.0026);
  },loseFocus);
  $('#steering').onclick=cycle;
  $('#skills').onclick=()=>panel('skills');
  $('#carry').onclick=crew;
  $('#attach').onclick=hitchShadow;
  const surge=$('#surge');
  surge.onpointerdown=e=>{
    if(e.button!==0||player.host)return;
    surge.setPointerCapture(e.pointerId);keys.add('shift');shadeStart(e.pointerId);
  };
  surge.onlostpointercapture=()=>keys.delete('shift');
  $('#tide').onclick=summonTide;
  $('#wind-fly').onclick=rideWind;
  $('#wind-storm').onclick=summonWind;
  $('#wind-pull').onpointerdown=e=>{
    e.currentTarget.setPointerCapture(e.pointerId);startWind('pull',e.pointerId);
  };
  $('#ink-return').onclick=returnInk;
  $('#zoom-more').onclick=()=>magnify(1.5);
  $('#zoom-less').onclick=()=>magnify(1/1.5);
  $('#zoom-cancel').onclick=()=>finishAim(true);
  for(const sight of [$('#sight'),$('#blink-sight')]){
  sight.onpointerdown=e=>{
    if(e.button!==0)return;
    sight.setPointerCapture(e.pointerId);beginAim(e.pointerId);
    if(aim){aim.x=e.clientX;aim.y=e.clientY;aim.start-=230}
  };
  sight.onpointermove=e=>{
    if(aim?.pointerId!==e.pointerId)return;
    pointerTurn((e.clientX-aim.x)*.012,(e.clientY-aim.y)*.009,e);aim.x=e.clientX;aim.y=e.clientY;
  };
  sight.onlostpointercapture=e=>{if(aim?.pointerId===e.pointerId)finishAim(true)};
  }
  function stopPointerAction(e){
    if(shadeInput===e.pointerId){if(player?.host)shadeInput=null;else shadeEnd()}
    if(breath?.id===e.pointerId)stopWind(e.type!=='pointerup');
    if(aim?.pointerId===e.pointerId)finishAim(e.type!=='pointerup');
    if(e.pointerId===waterPointer)waterPointer=null;
  }
  window.addEventListener('pointerup',stopPointerAction,true);
  window.addEventListener('pointercancel',stopPointerAction,true);
  $('#overhead').onclick=()=>overhead(!high);
  const toggleMap=makeAtlas(goTo);
  $('#map-btn').onclick=()=>{clearKeys(true);closePanel();$('#blob-card').hidden=true;auto=false;updateUI();toggleMap(flock,selected?.p||view.target,player,selected,compass.degrees)};

  $('#layers').innerHTML=Object.entries(places).map(([id,[label]])=>'<button data-at="'+id+'">'+icon(id)+label+'</button>').join('');
  $('#layers').onclick=e=>{const el=e.target.closest('button');if(el)selectPlace(el.dataset.at)};
  $('#panel-fold').onclick=closePanel;$('#settings-toggle').onclick=()=>panel('settings');
  $('#help-toggle').onclick=()=>panel('help');$('#restore-ui').onclick=clean;
  $('#who').onclick=card;$('#prev').onclick=()=>next(-1);$('#next').onclick=()=>next(1);
  $('#unfollow').onclick=()=>{leave();$('#place').textContent='自由观察'};
  canvas.onwheel=e=>{
    e.preventDefault();
    if(aim){magnify(Math.exp(-e.deltaY*.002));return}
    view.dist=clamp(view.dist*Math.exp(e.deltaY*.001),1.6,160);
  };
  canvas.onpointerdown=e=>{
    if(match?.blockPointer(e))return;
    closePanel();$('#blob-card').hidden=true;
    if(aim&&e.button===2){finishAim(true);return}
    if(!competitive()&&windy()&&e.button===2){
      if(!mouse.locked())canvas.setPointerCapture(e.pointerId);
      startWind('pull',e.pointerId);return;
    }
    if(player&&control!=='drag'&&e.button===2)glance=true;
    if(player?.shading&&!player.host&&e.button===0&&mouse.locked()){if(match?.arena())match.shadowLeap();else leapShadow(e);return}
    if(!match?.arena()&&mouse.locked()&&watery()&&e.button===0)castBubble(e);
    if(!match?.arena()&&mouse.locked()&&gilded()&&e.button===0)lift(e);
    if(mouse.locked())return;
    if(player&&control==='free'&&e.pointerType==='mouse'&&e.button===0&&!keys.has('alt')){
      if(player.shading&&!player.host){if(match?.arena())match.shadowLeap();else leapShadow(e);}
      if(!match?.arena()&&gilded())lift(e);
      if(!match?.arena()&&watery())castBubble(e);
      mouse.lock();return;
    }
    canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,new T.Vector2(e.clientX,e.clientY));
    if(touches.size>1){
      if(gesture?.held)flock.release(gesture.b);
      gesture=null;
      const [a,b]=[...touches.values()];zoom=a.distanceTo(b);return;
    }
    setRay(e);const hit=player?null:hits();
    gesture={x:e.clientX,y:e.clientY,time:performance.now(),hit,b:e.button===0?hit?.object.userData.blob:null,
      pan:e.button!==0||e.shiftKey,moved:false,vel:v()};
  };
  canvas.onpointermove=e=>{
    if(!mouse.locked())cursor.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
    const p=touches.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    p.set(e.clientX,e.clientY);
    if(touches.size>1){
      const [a,b]=[...touches.values()],dist=a.distanceTo(b);
      if(zoom&&dist)view.dist=clamp(view.dist*zoom/dist,1.8,160);
      zoom=dist;return;
    }
    const g=gesture;if(!g)return;
    const duration=performance.now()-g.time;
    if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>5)g.moved=true;
    if(!g.moved)return;
    if(g.b&&!g.held&&duration>155&&!g.orbit){
      g.held=true;flock.stop(g.b);g.b.mode='held';g.b.task='被拎起来';
      g.plane=new T.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(v()),g.b.p);
      g.at=performance.now();audio.squeak();
    }
    if(g.held){
      setRay(e);const next=ray.ray.intersectPlane(g.plane,v());
      if(next){
        const dt=Math.max(.015,(performance.now()-g.at)/1000);g.at=performance.now();
        next.y=clamp(next.y,-200,420);
        g.vel.lerp(next.clone().sub(g.b.p).divideScalar(dt),.54).clampLength(0,14);
        g.b.p.copy(next);g.b.squish=-.14;
      }
    }else if(g.pan&&!selected){
      const scale=view.r*.00135;
      view.target.addScaledVector(v(-Math.cos(view.yaw),0,Math.sin(view.yaw)),dx*scale);
      view.target.y=clamp(view.target.y+dy*scale,-200,420);
    }else{
      g.orbit=true;pointerTurn(dx*.006,dy*.005,e);
      if(auto){auto=false;updateUI()}
    }
  };
  function end(e){
    glance=false;
    touches.delete(e.pointerId);const g=gesture;gesture=null;
    if(!g)return;
    if(g.held){
      flock.release(g.b);
      if(e.type==='pointerup'&&performance.now()-g.at<95)g.b.vel.copy(g.vel);
      audio.whoosh();return;
    }
    if(g.moved||e.type!=='pointerup'||match?.arena())return;
    if(player?.shading&&!player.host&&e.button===0){leapShadow(e);return}
    if(g.pan)return;
    if(watery()&&e.button===0){castBubble(e);return}
    if(gilded()&&e.button===0){lift(e);return}
    if(g.b){
      const b=g.b,t=performance.now();
      b.pokes=(b.pokes||[]).filter(x=>t-x<1500);b.pokes.push(t);
      b.squish=.48;audio.squeak(b.pokes.length);
      if(b.pokes.length>=3){b.pokes=[];if(flock.split(b)){hint('分出了一只小团子');updateUI()}else hint('院里已经有 60 只了')}
      else if(selected!==b)follow(b);
      return;
    }
    if(g.hit?.point.distanceTo(v(-2.75,.6,2))<1.15){tea();return}
    if(g.hit?.object.name==='弹莲'){
      const pad=springs.find(s=>s.distanceTo(g.hit.point)<2)||nodes.lotus.p;
      const visitors=flock.blobs.filter(b=>b.mode==='idle'&&!b.hop&&b.p.distanceTo(pad)<7).slice(0,5);
      visitors.forEach((b,i)=>{b.path=[];b.goal=pad.clone();b.delay=i*.45;b.task='玩弹莲'});
      audio.plink();return;
    }
    if(!player&&g.hit&&performance.now()-gestureTime<350){
      leave();view.target.copy(g.hit.point);view.dist=7;$('#place').textContent='自由观察';
    }
    gestureTime=performance.now();
  }
  canvas.onpointerup=canvas.onpointercancel=end;
  const joy=$('#joy');
  function steer(e){
    const r=joy.getBoundingClientRect();
    stick.set((e.clientX-r.left-r.width*.5)/39,(e.clientY-r.top-r.height*.5)/39).clampLength(0,1);
    $('#joy-knob').style.transform='translate('+stick.x*39+'px,'+stick.y*39+'px)';
  }
  joy.onpointerdown=e=>{joyPointer=e.pointerId;joy.setPointerCapture(joyPointer);steer(e)};
  joy.onpointermove=e=>{if(joyPointer===e.pointerId&&joy.hasPointerCapture(e.pointerId))steer(e)};
  joy.onlostpointercapture=e=>{if(joyPointer===e.pointerId){joyPointer=null;stick.set(0,0);$('#joy-knob').style.transform=''}};
  for(const [selector,key] of [['#rise',' '],['#sink','x'],['#boost','shift'],['#current','shift']]){
    const btn=$(selector);
    btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);keys.add(key);if(key===' ')jumpOrRise()};
    btn.onlostpointercapture=()=>{keys.delete(key);if(key===' ')spaceSince=null};
  }
  bindFocusEvents(loseFocus,()=>{last=0});
  window.addEventListener('keyup',e=>{
    const k=edges.action(e,match?match.key(e):e.key.toLowerCase());
    if(!edges.accept(e,k))return;
    const was=keys.delete(k);
    if(k==='r'&&anchorPress!==null){
      const held=performance.now()-anchorPress;anchorPress=null;
      if(blinking()&&!match?.frozen()){
        if(held>=550){flock.seal.clearMark();hint('已清除锚点',900)}
        else returnInk();
      }
    }
    if(k==='q'&&metalPress!==null){
      const held=performance.now()-metalPress;metalPress=null;
      if(gilded()&&!match?.frozen()&&flock.metal.launch(player,inputDirection(true),held>=350))audio.whoosh();
    }
    if(k==='q'&&shadeInput==='q'){if(player?.host)shadeInput=null;else shadeEnd()}
    if(k==='q'&&breath?.id==='q')stopWind();
    if(k==='q'&&aim?.pointerId===null)finishAim();
    if(k===' ')spaceSince=null;
    if(control==='heading'&&!walking()&&!aim&&!breath)mouse.unlock();
    if(was&&k==='alt'&&canLook())mouse.lock();
  });
  window.addEventListener('keydown',e=>{
    if($('#journal').open){if(e.key.toLowerCase()==='j')$('#journal').close();return}
    if(e.ctrlKey&&e.key.toLowerCase()==='k'){clearKeys();return}
    if(!space.classList.contains('active')||!$('#worry-modal').hidden||!$('#palette').hidden||e.ctrlKey||e.metaKey)return;
    const k=match?match.key(e):e.key.toLowerCase();
    if(k==='j'&&!e.repeat&&!e.target.closest('input,textarea,select')&&!space.classList.contains('clean')){openBook();return}
    if(k==='m'&&!space.classList.contains('clean')&&!e.repeat&&!e.target.closest('input,textarea,select')){$('#map-btn').click();return}
    if(!$('#atlas').hidden){if(k==='escape')$('#atlas').hidden=true;return}
    if(k==='escape'){
      if(aim){finishAim(true);return}
      if(mouse.locked()){clearKeys();return}
      if(space.classList.contains('clean'))clean();
      else if(modal)closePanel();
      else if(!$('#blob-card').hidden)$('#blob-card').hidden=true;
      else if(!match){if(player)play();else selectPlace('all');}
      return;
    }
    if(e.target.closest('input,textarea,select'))return;
    if(k==='t'&&!e.repeat&&!space.classList.contains('clean')){panel('skills');return}
    if(modal)return;
    if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();
    if(!edges.accept(e,k))return;
    if(bond&&aim&&['r','e'].includes(k)){hitchShadow();return}
    if(aim&&['c','v','r','g','e','tab'].includes(k)){e.preventDefault();return}
    if(k==='p'){togglePaint();return}
    if(k==='o'){exportPainting();return}
    if(k==='c'){overhead(!high);return}
    if(player&&k==='tab'){e.preventDefault();cycle();return}
    if(player&&k==='alt'){e.preventDefault();mouse.unlock();glance=false}
    if(!aim&&player&&!(retain&&high)&&!player.cling&&!bypassHeading()&&control==='heading'&&(k==='s'||k==='arrowdown')&&!keys.has('s')&&!keys.has('arrowdown'))steering.reverse();
    keys.add(k);
    if(player&&walkKeys.includes(k)&&!gesture)mouse.lock();
    if(!player&&selected&&['arrowleft','arrowright'].includes(k))next(k==='arrowright'?1:-1);
    if(k==='h')clean();
    if(!player)return;
    if(k==='r'&&blinking()&&!bond){anchorPress=performance.now();return}
    if(k==='x'&&player.shading&&flipSurface(player))return;
    if(k==='q'&&gilded()){metalPress=performance.now();return}
    if(k==='q'){if(blinking())beginAim();else if(windy())startWind('push','q');else if(player.d.gift==='遁影')shadeStart('q');else ability()}
    if(k==='r'&&(bond||player.d.gift==='遁影')){hitchShadow();return}
    if(k===(bond?'g':'r')){if(watery())summonTide();else if(windy())summonWind();else if(blinking())returnInk();else if(gilded())crew()}
    if(k==='f'&&windy())rideWind();
    if(k==='f'&&match?.arena()&&!match.lesson()){
      if(gilded())flock.metal.jump(player);
      if(player.d.gift==='遁影'){
        if(player.shading)endShadow(player);else flock.cast(player,null,true);
      }
    }
    if(k==='v')perspective();
    if(k==='e'){hud();interact()}
    if(k===' ')jumpOrRise();
  });
}
function drive(dt){
  if(bond&&!bond.active){
    if(!walking()&&!stick.lengthSq()&&!(watery()&&keys.has('shift')))return;
    takeControl();
  }
  scopeCamera();
  if(aim?.active)aim.elapsed+=dt;
  if(aim?.active&&!blinking()){
    const x=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
    const y=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));
    if(x||y)turn(x*dt*1.7,y*dt*1.2);
    if(keys.has('+')||keys.has('='))magnify(Math.exp(dt*1.6));
    if(keys.has('-'))magnify(Math.exp(-dt*1.6));
    return;
  }
  if(flock.metal.moving)return;
  if(!match?.arena()&&spaceSince!==null&&windy()&&performance.now()-spaceSince>=340){
    spaceSince=null;
    if(!player.fly&&keys.has(' '))rideWind();
  }
  const x=stick.x+Number(keys.has('d')||player&&keys.has('arrowright')||false)-Number(keys.has('a')||player&&keys.has('arrowleft')||false);
  const z=-stick.y+Number(keys.has('w')||!!player&&keys.has('arrowup'))-Number(keys.has('s')||!!player&&keys.has('arrowdown'));
  const heading=player&&!bypassHeading()&&!(retain&&high)&&control==='heading';
  const throttle=heading&&!player.cling?steering.step(view,x,z,dt,reduced.matches):z;
  if(!player){
    const yaw=selected?0:Number(keys.has('arrowright'))-Number(keys.has('arrowleft'));
    const pitch=Number(keys.has('arrowdown'))-Number(keys.has('arrowup'));
    if(yaw||pitch)turn(yaw*dt*1.75,pitch*dt*1.2);
  }
  const zoomDir=Number(keys.has('-'))-Number(keys.has('+')||keys.has('='));
  if(zoomDir)view.dist=clamp(view.dist*Math.exp(zoomDir*dt*1.5),1.6,160);
  const f=forward(),dir=f.clone().multiplyScalar(throttle);
  if(!heading||player.cling)dir.addScaledVector(v(-f.z*view.sign,0,f.x*view.sign),x).clampLength(0,1);
  windDrive();
  const up=Number(keys.has(' '))-Number(keys.has(windy()?'x':'shift'));
  if(player){
    const b=player;
    if(watery()){
      if(keys.has(' ')&&!b.climbing&&cascadeAt(b))flock.water.climb(b);
      flock.water.flow(b,dir,keys.has('shift'),dt,!!match?.arena());
    }
    b.boosting=keys.has('shift');
    const speed=travelSpeed(b,b.boosting);
    if(b.host)return;
    b.dive=Number(keys.has(' '))-Number(keys.has('x'));
    const surge=b.shading&&keys.has('shift');
    if(surge&&!b.surge&&b.glide?.kind==='rim')b.glide=b.shadowDir=null;
    b.surge=surge;
    b.chainWater=b.d.gift==='御水'&&(keys.has(match?.arena()?'f':'q')||waterPointer!==null);
    if(b.glide){
      // Turning back or steering toward the island returns control immediately.
      const inward=b.glide.kind==='rim'&&Math.abs(x)>.1&&dir.dot(b.glide.deck.p.clone().sub(b.p))>.3*b.glide.deck.r;
      if(inward||z<-.5&&(!heading||!throttle))b.glide=b.shadowDir=null;
    }
    const pace=match?.arena()&&b.inkState?.veil?Math.min(6,speed):speed;
    if(watery()&&!b.swim&&keys.has('x')&&!b.floor)b.vel.y=-22*b.sign;
    if(watery()&&b.chainWater&&!b.swim&&!b.climbing&&!b.boat&&b.cool<=0)flock.cast(b,null,true);
    if(b.windRush||b.launch)return;
    if(b.fly){
      flyVelocity(b,dir,x,z,up,speed,view.yaw,dt);
      if(match?.arena()){
        const limit=(ground(b.p,1,.2)?.y??sea)+14;
        if(b.p.y>limit)b.vel.y=Math.min(b.vel.y,-8);
        if(b.focused)b.vel.clampLength(0,6);
      }
    }else if(!(b.kick>0)){b.vel.x=dir.x*pace;b.vel.z=dir.z*pace}
    if(heading||first)b.facing=view.yaw+Math.PI;
    else if(dir.lengthSq()>.001)b.facing=Math.atan2(dir.x*b.sign,dir.z);
  }else if(!selected&&(dir.lengthSq()||up)){
    view.target.addScaledVector(dir,dt*9);view.target.y=clamp(view.target.y+up*dt*8,-200,420);
    view.target.x=clamp(view.target.x,-limitX,limitX);view.target.z=clamp(view.target.z,-limitZ,limitZ);
    $('#place').textContent='自由观察';place='';
  }
}
// Keep the chase camera on the visible side of a hillside when looking
// downhill. Raise only the orbit pitch, preserving heading and zoom.
function clearHillside(center,dir,r){
  const horizontal=Math.hypot(dir.x,dir.z);
  if(horizontal<1e-6)return;
  const ux=dir.x/horizontal,uz=dir.z/horizontal;
  let slope=dir.y/horizontal,reach=r*horizontal;
  for(let d=.2;d<r+.2;d+=.2){
    const run=Math.min(d,reach);
    const y=landY(center.x+ux*run,center.z+uz*run);
    const minimum=(y+.28-center.y)/run+.16;
    if(minimum>slope){
      slope=minimum;
      reach=r/Math.hypot(1,slope);
    }
    if(d>=reach)break;
  }
  dir.set(ux,slope,uz).normalize();
}
function cameraStep(dt,doors){
  const scope=aim?.active,eye=scope||first&&!high;
  const chase=player&&!eye&&!high,quiet=lessMotion();
  // Explicit jumps also flag short blinks. Catch respawns from the physics
  // boundary path even when the caller did not go through gameBridge.warp.
  const snap=player&&(resetFollow||view.target.distanceToSquared(player.p)>12**2);
  if(snap){orbit.reset();shadeTilt=wallWeight=0}
  resetFollow=false;
  const watchingWind=windy()&&!player.fly&&flock.wind.storm&&!eye&&!high&&player.p.distanceTo(flock.wind.storm.center)<10;
  if(scope){camera.fov=2*Math.atan(Math.tan(39*Math.PI/360)/aim.zoom)*180/Math.PI;camera.updateProjectionMatrix()}
  if(!glance){
    const decay=quiet?0:Math.exp(-dt*12);
    offset=Math.atan2(Math.sin(offset),Math.cos(offset))*decay;tilt*=decay;
  }
  if(selected){
    const b=selected;
    if(player===b&&!(retain&&high)&&b.shadowDir&&control==='heading'&&b.vel.lengthSq()&&!reduced.matches){
      const diff=Math.atan2(-b.shadowDir.x*b.sign,-b.shadowDir.z)-view.yaw;
      view.yaw+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*10));
    }
    view.sign=b.sign;
    view.target.copy(b.p);view.target.y+=b.sign*(scope?1.55:first?.52:.64)+(b.lift||0);
    cut=b.sign>0&&b.p.y<-2.8&&Math.hypot(b.p.x,b.p.z)<10?-.72:0;
    if(b.p.y<0&&Math.hypot(b.p.x-nodes.pool.p.x,b.p.z-nodes.pool.p.z)<waterfall.r+2)cut=1;
    if(b.sign>0&&Math.hypot(b.p.x+5,b.p.z+2.5)<2.65&&b.p.y>-.2&&b.p.y<8&&!b.fly)
      cut=Math.max(b.p.y+1.16,b.p.y<2.85?2.46:b.p.y<6.25?5.94:9.32);
    if(watchingWind){
      view.target.y+=1.86*b.sign;
    }
    if(!player&&!gesture&&now>manualUntil){
      // Frame both playmates. Keep a stable side view instead of spinning
      // with a blob that is circling its friend.
      const other=b.pair?.pair===b?b.pair:null;
      if(other){
        view.target.lerp(other.p.clone().add(v(0,.64*b.sign,0)),.42);
        if(!reduced.matches&&b.task!=='绕圈追'){
          const dx=(other.p.x-b.p.x)*b.sign,dz=other.p.z-b.p.z;
          if(dx*dx+dz*dz>.35){
            const diff=Math.atan2(-dz,dx)-view.yaw;
            const angle=.5*Math.atan2(Math.sin(2*diff),Math.cos(2*diff));
            view.yaw+=clamp(angle*dt*1.8,-dt*.75,dt*.75);
          }
        }
      }else if(auto&&!quiet)view.yaw+=dt*.075;
    }
  }
  const following=selected&&!gesture?.held;
  if(!selected||following)view.center.lerp(view.target,eye||snap||quiet?1:damp(dt,1/(player?.crossing?32:player?15:following?7:5)));
  const riding=(bond&&!bond.active||player?.shading)&&!eye&&!high&&!player.cling&&control==='heading';
  const exit=riding&&player.glide?.exit;
  const slope=exit&&player.glide.kind!=='rim'?Math.atan2(exit.p.y-exit.other.p.y,exit.bridge.len):0;
  const angle=(player?.host||bond&&!bond.active) ? .84 : .5;
  const lift=riding?Math.max(0,angle+Math.max(0,slope)*.64-view.angle):0;
  shadeTilt+=(lift-shadeTilt)*(1-Math.exp(-dt*12));
  const surfing=flock.water.tide?.riding;
  const waterView=watery()&&!eye&&!high&&(surfing||player.waterJumps||player.climbing);
  const distance=waterView?Math.max(view.dist,surfing?14:9.5):high&&selected?Math.max(11,view.dist):watchingWind?Math.max(11,view.dist):riding?Math.max(view.dist,6.65):flock.metal.count?Math.max(view.dist,8.5/Math.min(1,camera.aspect)):view.dist;
  view.r+=(distance-view.r)*(snap||quiet?1:damp(dt,1/6));
  clip.constant=cut;
  if(clipOn!==!!cut){clipOn=!!cut;renderer.clippingPlanes=cut?[clip]:[]}
  const r=eye?.005:view.r,sign=view.sign,a=high&&retain?1.555:high?(place==='below'?-1.29:1.29):clamp(view.angle+tilt+(eye?0:shadeTilt),-1.46,1.48),yaw=view.yaw+offset;
  const dir=v(Math.sin(yaw)*Math.cos(a)*sign,Math.sin(a)*sign,Math.cos(yaw)*Math.cos(a));
  if(player?.cling)wallNormal.copy(player.cling.n);
  wallWeight+=((player?.cling&&!eye?1:0)-wallWeight)*(1-Math.exp(-dt*9));
  if(wallWeight>.005){
    const targetYaw=Math.atan2(wallNormal.x,wallNormal.z);
    const diff=targetYaw-Math.atan2(dir.x,dir.z);
    const bearing=Math.atan2(dir.x,dir.z)+wallWeight*Math.atan2(Math.sin(diff),Math.cos(diff));
    const tilt=a*(1-wallWeight)+.14*wallWeight;
    dir.set(Math.sin(bearing)*Math.cos(tilt),Math.sin(tilt)*sign,Math.cos(bearing)*Math.cos(tilt));
  }
  if(following&&!eye&&sign>0){
    if(view.center.y<landY(view.center.x,view.center.z)+.3)view.center.copy(view.target);
    clearHillside(view.center,dir,r);
  }
  compass.update(dir,sign,player);
  camera.up.set(0,sign,0);camera.position.copy(view.center).addScaledVector(dir,r);
  camera.lookAt(view.center);
  if(chase)orbit.place(camera,view.target,dt,cut,quiet,.06,doors,match?.blinds?.());
  else orbit.reset();
  // Never clip through the obstacle when the wind column pulls the view back.
  const near=watchingWind&&!orbit.state.hit?Math.max(.06,Math.min(r,orbit.state.actual)-3.2):.06;
  if(camera.near!==near){camera.near=near;camera.updateProjectionMatrix()}
  camera.updateMatrixWorld();
  const host=bond?.host||player?.host,lesson=match?.lesson();
  const closeEye=eye||chase&&orbit.state.actual<.67;
  // Residents take over from distant silhouettes near each island.
  // Disguise hides only the controlled actor. Lessons hide both levels of detail.
  flock.silhouettes.visible=!lesson;
  garden.props.visible=!match?.arena();
  for(const b of flock.blobs){
    if(b===player?match?.arena()&&b.inkState?.disguise:lesson){
      b.root.visible=b.shadow.visible=false;
      continue;
    }
    const obscuresHost=host&&b!==host&&!eye&&
      b.p.distanceToSquared(player.p)<10&&(reuseScratch?cameraOffset.subVectors(b.p,player.p):b.p.clone().sub(player.p)).dot(dir)>.48;
    b.root.visible=!b.distant&&!b.host&&!obscuresHost&&!(closeEye&&(b===player||b===player?.host))&&!(scope&&b.p.distanceToSquared(view.center)<22);
  }
  // In chase view retract the camera instead of hiding structural sections.
  for(const item of flock.items)item.obj.visible=!lesson&&!match?.arena()&&(!scope||item.obj.position.distanceToSquared(view.center)>=22);
  const extent=scope?300:quality==='low'?160:245;
  for(const m of garden.parts){
    if(m.userData.dynamic){m.visible=true;continue}
    const sphere=m.geometry.boundingSphere;
    m.visible=!m.userData.outer||(optimized?sphere.center.distanceToSquared(view.center)<(sphere.radius+extent)**2:
      sphere.center.distanceTo(view.center)<sphere.radius+extent)||r>72;
    if(!chase&&!scope&&m.userData.outer&&m.visible&&r<60){
      const ahead=(reuseScratch?cameraOffset.subVectors(sphere.center,view.center):sphere.center.clone().sub(view.center)).dot(dir);
      if(ahead>Math.max(12,r*.48)&&sphere.center.distanceTo(camera.position)<sphere.radius+9)m.visible=false;
    }
  }
  if(scope){
    ray.setFromCamera(pointer.set(0,0),camera);
    const surface=landing(ray.ray,player,cut);
    const spot=aim.target=blinking()?aimSpace(ray.ray,player,surface,aim.range):surface;
    const distance=spot?player.p.distanceTo(spot.p):0;
    const wait=Math.max(0,chargeTime(distance)-aim.elapsed);
    $('#scope').classList.toggle('valid',!!spot&&(!blinking()||!wait));
    const text=blinking()?(spot?spot.name+' · '+Math.round(distance)+' 米 · '+(wait?'建立中 '+wait.toFixed(1)+'s':'松开跨越'):'无有效落点'):(bond?'附影 '+Math.ceil(borrowLeft())+' 秒 · ':'')+aim.zoom.toFixed(1)+'× · '+(spot?spot.name+(blinking()?' · 松开瞬移':' · 松开跃进'):'寻找落脚处');
    if($('#scope output').textContent!==text)$('#scope output').textContent=text;
  }
  if(selected&&!eye&&!chase){
    ray.set(view.center,dir);ray.far=r;ray.near=.35;
    const parts=reuseScratch?cameraParts:[],hits=reuseScratch?cameraHits:[];
    for(const m of garden.parts)if(m.visible&&ray.ray.intersectsBox(m.geometry.boundingBox))parts.push(m);
    for(const hit of ray.intersectObjects(parts,false,hits)){
      if(!cut||hit.point.y<=cut)hit.object.visible=false;
    }
    parts.length=hits.length=0;
    ray.near=0;ray.far=Infinity;
  }
}
export function resize(){
  if(!renderer)return;
  const w=space.clientWidth||innerWidth,h=space.clientHeight||innerHeight;
  const max=quality==='low'?1:quality==='high'?2:1.5;
  renderer.setPixelRatio(Math.min(max,devicePixelRatio||1));renderer.setSize(w,h,false);
  camera.aspect=w/h;camera.updateProjectionMatrix();palette();
  if(place==='all'&&!selected)view.dist=44*Math.max(1,1.29/camera.aspect);
  updateUI();
}
export function initScene(){
  if(ready){
    if(flock.blobs[0].d!==state.blobs[0]){
      leave();flock.dispose();
      flock=createFlock(scene,garden.lampMap);companion.bind(flock);journalSetup();ink.clear();palette();selectPlace('all',true);
    }
    return;
  }
  renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});
  monitor=createMonitor(renderer,{query:perfOptions.get('perfGpu')==='1',optimized,reuseScratch,notice:hint});
  scene=new T.Scene();camera=new T.PerspectiveCamera(39,1,.06,1350);
  garden=buildGarden(scene);orbit=createOrbitProbe(garden.parts);flock=createFlock(scene,garden.lampMap);
  garden.props=explorationProps();scene.add(garden.props);
  if(optimized)cacheScenery(scene,garden.parts);
  feelPanel=createFeelPanel(space);
  companion=createCompanion(scene,garden.lampMap);companion.bind(flock);
  shelf=collection(scene);journalSetup();shelf.sync();
  air=weather(scene,garden.lampMap);ocean=buildSea(scene);ink=brushwork(scene);render=painting(renderer,scene,camera);
  quality=state.settings.quality||'auto';moveSpeed=state.settings.pace||1;
  bind();resize();selectPlace('all',true);ready=true;
  hint('点团子跟拍 · 方向键环视 · C 俯视 · 滚轮缩放',5800);
}
export function update(ms){
  const hz=match?match.hz():quality==='low'?24:quality==='high'?60:40;
  if(journalPanel.open||!atlasPanel.hidden){monitor.interrupt();return}
  if(last&&ms-last<1000/hz-1)return;
  monitor.begin(ms,quality);
  let dt=last?Math.min(.1,(ms-last)/1000):.016;last=ms;now+=dt;
  if(auto&&now>nextWatch)peek();
  match?.before(dt);if(!match?.frozen()){checkBorrow();drive(dt)}else if(player)player.vel.set(0,0,0);
  companion.follow(first&&!high||match?.lesson()||match?.arena()?null:player);
  const n=Math.ceil(dt/.025);
  if(!match?.lessonPanel()){
    for(let i=0;i<n;i++)flock.update(dt/n,now,selected,moveSpeed,selected?.p||view.target,quality==='low');
  }
  book.tick(player,dt,now);shelf.sync();
  if(match?.frozen()&&player)match.pin(player);
  const doors=match?.beforeCamera?.();
  monitor.section('simMs');
  flock.wind.draw(first&&!high);cameraStep(dt,doors);markShadow();
  feelPanel?.(ms,dt,player,match,view,orbit.state,edges,keys,ground,travelSpeed);
  companion.update(now,reduced.matches);
  monitor.section('cameraMs');
  garden.update(now,camera,cut,quality==='low',view.center,view.r);hud();
  ocean.update(now,camera,player,view.center,quality==='low',state.settings.universe==='night',outer.get(place)?.[2]<sea);
  air(now,camera,view.center,state.settings,ocean.underwater,quality==='low',player);
  ink.update(dt,flock,player,view.center,state.settings,retain,quality==='low');
  monitor.section('environmentMs');
  match?.draw(dt);
  // Arena residents may just have stepped aside. Batch eyes in the final pose.
  flock.syncEyes();
  if(monitor.lost){monitor.end();return}
  const fog=scene.fog.density,background=scene.background,shade=reuseScratch?fogShade.copy(scene.fog.color):scene.fog.color.clone();
  if(ocean.underwater){
    scene.background=(reuseScratch?seaShade:new T.Color()).setHex(watery()?0x398895:0x296372);scene.fog.color.copy(scene.background);scene.fog.density=watery()?.023:.043;
  }
  if(aim?.active)scene.fog.density*=.28;
  monitor.submit();
  // syncEyes() just updated the complete visible actor hierarchy. Reuse its
  // matrices for reflection and colour passes, then restore normal ownership.
  if(optimized)for(const {root} of flock.blobs)if(root.matrixWorldAutoUpdate){
    cachedActors.push(root);
    root.matrixWorldAutoUpdate=false;
  }
  try{
    ocean.reflect(now,renderer,camera,state.settings.universe==='rain'&&quality!=='low');
    render(now,state.settings,quality);
    if(pendingExport)downloadPainting();
  }finally{
    for(const root of cachedActors)root.matrixWorldAutoUpdate=true;
    cachedActors.length=0;
    scene.fog.density=fog;scene.fog.color.copy(shade);scene.background=background;
    monitor.end();
  }
}
export const isReady=()=>ready;

let match=null
export function gameBridge(events){
 match=events
 return {
  scene,camera,flock,view,keys,
  get attached(){return !!bond},
  status(){
    if(!player)return '';
    if(blinking())return '短闪 '+shortRange(player).toFixed(1)+'m · 跨越 '+Math.floor(longRange(player))+'m · R '+(flock.seal.remaining?'回锚 '+Math.ceil(flock.seal.remaining)+'s':'设锚');
    if(windy())return player.windCd>0?'风冲 '+player.windCd.toFixed(1)+'s':'风冲就绪';
    if(gilded())return player.launch?'弹射 '+player.launch.speed+'m/s':'空格踏金';
    return '';
  },
  get steering(){return control},set steering(value){control=value},
  get actor(){return player},get target(){return aim?.target?.p},get eye(){return first&&!high},
  quality(q){quality=q;resize()},
  night(on){garden.palette(on?"night":"mist",state.settings.fog??.5)},
  stop(){clearKeys();if(player)player.vel.set(0,0,0)},
  unlock(){mouse.unlock()},
  home(){leave();view.center.copy(nodes.town.p).setY(-2);view.target.copy(view.center);view.angle=.33;view.dist=view.r=46;view.yaw=.74},
  select(g,p){
   const b=flock.blobs.find(b=>!b.pet&&b.d.gift===g&&b.sign===1)||flock.blobs.find(b=>!b.pet&&b.d.gift===g)
   if(!b)return
   clearKeys();flock.seal.clearMark();endBorrow();follow(b,true);b.sign=1;b.fly=b.swim=b.boat=b.shading=false;b.vel.set(0,0,0);b.p.copy(p);view.center.copy(p);view.target.copy(p)
  },
  warp(p,keepInput=false){monitor.warp();resetFollow=true;if(!keepInput)clearKeys();flock.seal.clearMark();player.launch=player.windRush=null;endShadow(player);player.chain=player.chainLeft=0;flock.metal.reset();player.sign=1;player.vel.set(0,0,0);player.p.copy(p);player.fly=player.boat=player.flowing=player.metalJump=false;player.waterJumps=player.jet=0;view.center.copy(p);view.target.copy(p)}
 }
}
