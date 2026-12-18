import * as T from 'three';
import {regions,nodes,ground,v} from './terrain.js';
import {state,commit,todayISO} from './store.js';

const gifts='竹风铃 墨石 小灯笼 红枫枝 铜风铃 雪松 云纹灯 星屑 星盘 青石 海螺 茶枝 水玉 竹笛 回澜石 水晶 萤石 芦穗 莲蓬 月镜'.split(' ');
const places=new Map(regions.map((row,i)=>[row[0],{row,name:row[5],item:row[7]||gifts[i]}]));
const wishes=[
  ['port','我还没坐过船。一起去看看海上的灯塔吧。'],
  ['cloud','听说云里也有鲸鱼。它的尾巴会扫到云吗？'],
  ['grove','我想躲到那把最大的蘑菇伞下面。'],
  ['palace','想潜到水底，看看宫殿里的灯是谁点的。'],
  ['aurora','陪我去冰原等一等，会动的光就要来了。'],
  ['town','想沿着长街走一圈，数数檐下的灯笼。'],
  ['reed','风吹芦苇的时候，我想藏在里面。'],
  ['mill','想看木轮把水送到高处去。'],
  ['bone','跟我去看看，一头鲸能有多大？'],
  ['spa','我想把脚丫伸进冒着白气的池子里。'],
  ['lotusLake','我想从莲花正中间跳起来。'],
  ['temple','从最高的屋檐下，能不能看见家里的树？']
];
const eventSites={cloud:'云鲸过渡',aurora:'冰原流光',fire:'百灯浮水',star:'星轨相逢',bamboo:'竹叶雨',palace:'鱼群入殿'};
const secrets={pool:['瀑后的回声',0,8],grove:['伞下微光',0,-10],bone:['鲸骨长廊',4,7],town:['灯市尽头',8,0]};
const $=s=>document.querySelector(s);
const text=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function journal(){
  if(!state.journal)state.journal={visits:{},wishes:[],display:[],finds:{},turn:0};
  return state.journal;
}
function family(flock){return flock.blobs.filter(b=>!b.local&&!b.pet)}
function nameOf(b){return b.d.name||b.d.gift+'团子 · '+(b.i+1)}
function current(flock){
  const book=journal(),[id,line]=wishes[book.turn%wishes.length];
  const friends=family(flock);
  return {id,line,b:friends[(book.turn*5+2)%Math.min(12,friends.length)]};
}
export function travelFriend(id,flock){
  const wish=current(flock);
  return wish.id===id?wish.b:null;
}
function note(id,flock,player){
  const book=journal(),wish=current(flock),info=places.get(id);
  const together=id===wish.id&&wish.b.sign===1&&wish.b.p.distanceTo(nodes[id].p)<info.row[4]+1;
  const first=!book.visits[id];
  if(!first&&!together)return;
  commit(()=>{
    if(first)book.visits[id]={date:todayISO(),who:nameOf(player)};
    if(together){
      book.wishes.push({id,friend:wish.b.d.id,name:nameOf(wish.b),date:todayISO(),line:wish.line});
      book.turn++;
    }
    if(first&&book.display.length<5)book.display.push(id);
  },{silent:true});
  if(together){wish.b.squish=.45;flock.burst(wish.b.p,0xffce77)}
  return (together?nameOf(wish.b)+' 的心愿实现了':'初到'+info.name)+(first?' · 收下了'+info.item:'');
}
export function remember(b){
  const mem=journal().wishes.filter(m=>m.friend===b.d.id).at(-1);
  return mem?'还记得一起去'+places.get(mem.id)?.name+'的那天。':'';
}
function vignette(id){
  const i=regions.findIndex(r=>r[0]===id);
  const night=['cloud','aurora','fire','star','palace','bone','forget'].includes(id);
  const jade=night?'#9ebdb7':'#456961',sky=night?'#304b53':'#efe6cf';
  const range=(h,opacity,shift)=>'<path opacity="'+opacity+'" fill="'+jade+'" d="M0 187'+Array.from({length:64},(_,j)=>{
    const k=j+shift+i*4;
    return ' L'+j*6+' '+(h+Math.sin(k*.24)*18+Math.sin(k*.83)*5+Math.sin(k*1.5)*3);
  }).join('')+'V190H0Z"/>';
  return `<svg class="vista" viewBox="0 0 378 215" aria-hidden="true">
    <rect width="378" height="215" fill="${sky}"/>
    <circle cx="265" cy="56" r="26" fill="${night?'#ffecd1':'#cb6445'}"/>
    ${range(86,.18,0)}${range(111,.32,9)}${range(136,.66,20)}
    <path fill="${sky}" d="M0 141Q100 148 212 140T378 142V215H0Z"/>
    ${Array.from({length:43},(_,j)=>`<path d="M${j*113%378} ${147+j*19%65}h${4+j*13%45}" stroke="${jade}" opacity=".36"/>`).join('')}
    <g stroke="${night?'#f3ddab':'#2d403b'}" fill="none"><path d="M80 55q8 -1 13 5q5 -9 14 -8M111 44q6 1 9 5q4 -6 9 -6M134 62q6 1 8 5q3 -4 9 -5"/></g>
    <g transform="translate(144 167)"><path fill="#382e28" d="M-32 -9Q7 -4 39 -11L27 0H-22Z"/>
    <path d="M-14 -9V-61" stroke="#483d2f" stroke-width="2"/><path d="M-12 -57Q8 -42 9 -19H-12Z" fill="#bc5237"/>
    <circle cx="20" cy="-15" r="9" fill="#192226"/><path stroke="white" stroke-width="3" d="M21 -18v4m5 -4v4"/></g>
    </svg>`;
}
export function makeJournal(flock,travel,home,hint){
  const book=$('#journal'),body=$('#leaves');
  let tab=0;
  function open(page=0){
    tab=page;
    const j=journal(),w=current(flock),site=places.get(w.id),last=j.wishes.at(-1);
    const nav=['小心愿','山海志','庭中风物'].map((s,i)=>'<button data-leaf="'+i+'" aria-pressed="'+(i===tab)+'">'+s+'</button>').join('');
    let html='';
    if(!tab){
      html=`<div class="wish-spread"><div>${vignette(w.id)}<h3>${site.name}</h3><p>${site.row[6]}</p></div>
      <section><small>一只团子的小心愿</small><h3>${text(nameOf(w.b))}</h3>
      <blockquote>「${w.line}」</blockquote>
      <button class="btn cinnabar" id="wish-trip">一起去${site.name}</button>
      <button class="btn ghost" id="wish-next">听听别的心愿</button>
      <p>${last?'上回和'+text(last.name)+'一起到了'+places.get(last.id)?.name+'。':'想去时再出发。到了当地，团子会把风物捎回家。'}</p></section></div>`;
    }else if(tab===1){
      const items=Object.entries(j.visits).reverse().filter(([id])=>places.has(id));
      html='<div class="records">'+(items.length?items.map(([id,entry])=>{
        const info=places.get(id);
        return `<article>${vignette(id)}<section><small>${text(entry.date)} · ${text(entry.who)}</small><h3>${info.name}</h3><p>${info.row[6]}</p><button data-travel="${id}">再去看看　↗</button></section></article>`;
      }).join(''):'<p>化身走进新地方，或从山海图带伙伴出发，初见就会记在这里。单纯远眺不会落笔。</p>')+'</div>';
      html+='<h3>同行与奇遇</h3>'+[...j.wishes.map(m=>text(m.date)+'　'+text(m.name)+' · '+places.get(m.id)?.name+'　「'+text(m.line)+'」'),...Object.entries(j.finds).map(([k,date])=>text(date)+'　'+text(k))].reverse().map(s=>'<p>'+s+'</p>').join('');
      if(!Object.keys(j.finds).length)html+='<p>听说水帘洞深处，靠近瀑布还能听见回声。</p>';
    }else{
      html='<h3>庭中陈列</h3><p>旅行带回的风物会放在庭院的木架上。点选可收起或摆放，架上可放五件。</p><div class="relics">'+
        Object.keys(j.visits).filter(id=>places.has(id)).map(id=>'<button aria-pressed="'+j.display.includes(id)+'" data-relic="'+id+'">'+places.get(id).item+' <small>'+places.get(id).name+'</small></button>').join('')+'</div><p id="shelf-info">工作台上完成的事项会开成花，笔记化作书册，今日专注点亮灯火。</p><button class="btn cinnabar" id="see-home">回庭院看木架</button>';
    }
    body.innerHTML='<nav>'+nav+'</nav><div class="leaf-content">'+html+'</div>';
    if(!book.open)book.showModal();
  }
  book.onclick=e=>{
    const b=e.target.closest('button');
    if(e.target===book||b?.id==='journal-close'){book.close();return}
    if(!b)return;
    const {leaf,travel:id,relic}=b.dataset,j=journal();
    if(leaf!==undefined)open(+leaf);
    if(b.id==='wish-next'){commit(()=>j.turn++,{silent:true});open()}
    if(b.id==='wish-trip'||id){book.close();travel(places.get(id||current(flock).id).row,true)}
    if(b.id==='see-home'){book.close();home()}
    if(relic){
      const on=j.display.includes(relic);
      if(!on&&j.display.length>=5){$('#shelf-info').textContent='木架已经摆满，先收起一件吧。';return}
      commit(()=>j.display=on?j.display.filter(x=>x!==relic):j.display.concat(relic),{silent:true});open(tab);
    }
  };
  let last='',linger=0;
  function tick(b,dt,t){
    if(!b||b.sign<0){last='';return}
    const g=ground(b.p,1,.45),id=g?.s.id;
    if(!places.has(id)||Math.abs(b.p.y-g.y)>2.1){last='';return}
    if(last!==id){last=id;linger=0}
    const before=linger;linger+=dt;
    if(before<.36&&linger>=.36){
      const line=note(id,flock,b);
      if(line)hint(line+' · J 手记',2900);
    }
    const secret=secrets[id],p=nodes[id].p;
    let found=secret&&Math.hypot(b.p.x-p.x-secret[1],b.p.z-p.z-secret[2])<2?secret[0]:null;
    if(!found&&linger>3&&(id!=='star'||t%15<5))found=eventSites[id];
    if(found&&!journal().finds[found]){
      commit(()=>journal().finds[found]=todayISO(),{silent:true});hint('偶遇 · '+found+'　已记入手记');
      flock.burst(b.p,0xf9c890,12);
    }
  }
  return {open,tick};
}

// Rebuild only the little display, never the whole garden or the saved task list.
export function collection(scene){
  const rack=new T.Group(),box=new T.BoxGeometry(),orb=new T.SphereGeometry(1,12,8);
  scene.add(rack);rack.position.set(3.4,0,4.95);
  const mats=new Map();
  function shape(g,c,x,y,z,w,h,d,a=0){
    if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.7}));
    const m=new T.Mesh(g,mats.get(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.z=a;rack.add(m);
  }
  let last='';
  let nextSync=0;
  function sync(){
    const ms=Date.now();
    if(ms<nextSync)return;
    nextSync=ms+400;
    const midnight=new Date(ms).setHours(0,0,0,0);
    const j=journal(),flowers=Math.min(18,state.tasks.filter(t=>t.done).length),books=Math.min(12,state.notes?.length||0),lamps=Math.min(4,state.focus?.sessions?.filter(s=>s.endedAt>=midnight).length||0);
    const stamp=[flowers,books,lamps,...j.display].join('/');
    if(last===stamp)return;
    last=stamp;rack.clear();
    const wood=0x744b36,brass=0xe6af55,white=0xffedcf,red=0xc64c30,jade=0x36786a;
    for(const y of [.14,.72])shape(box,wood,0,y,0,4.5,.09,.8);
    for(const s of [-1,1]){
      shape(box,wood,s*2.12,.43,0,.15,.86,.7);
      shape(orb,brass,s*2.12,.9,0,.1,.1,.1);
    }
    for(let i=0;i<books;i++)shape(box,[jade,red,wood][i%3],i*.15-1.82,.39,.05,.13,.39+.09*Math.sin(i),.45);
    for(let i=0;i<lamps;i++){
      const x=.26+i*.48;
      shape(orb,brass,x,.39,0,.16,.19,.16);shape(box,red,x,.58,0,.29,.055,.29);
    }
    for(let i=0;i<flowers;i++){
      const x=-2.3+i*.26,h=.19+.08*Math.sin(i*4);
      shape(box,jade,x,h*.5,.56,.026,h,.026);
      for(let k=0;k<5;k++)shape(orb,i%2?white:0xff9791,x+.065*Math.sin(k*1.26),h+.065*Math.cos(k*1.26),.58,.065,.066,.045);
      shape(orb,brass,x,h,.62,.033,.033,.035);
    }
    j.display.forEach((id,i)=>{
      const x=(i-(j.display.length-1)*.5)*.79,item=places.get(id)?.item||'';
      shape(box,brass,x,.8,0,.66,.065,.55);
      if(/贝|扇|鳞|羽/.test(item)){
        for(let k=-3;k<=3;k++)shape(orb,k%2?white:0xe6a37e,x+.22*Math.sin(.36*k),.91+.22*Math.cos(.36*k),0,.069,.21,.1,-k*.36);
      }else if(/菇|伞|铃|灯/.test(item)){
        shape(box,wood,x,1.08,0,.05,.54,.05);
        shape(orb,/菇/.test(item)?0x807eb5:red,x,1.28,0,.32,.19,.32);
        shape(orb,brass,x,1.07,0,.118,.129,.118);
      }else if(/竹|树|松|枝|珊瑚|剑/.test(item)){
        for(let k=-2;k<=2;k++)shape(orb,/珊瑚|枫/.test(item)?red:jade,x+k*.086,1.1,0,.078,.34,.08,-k*.3);
      }else if(/瓶|船|莲/.test(item)){
        shape(orb,jade,x,1.05,0,.24,.24,.24);shape(orb,white,x,1.29,0,.13,.15,.13);
      }else{
        shape(orb,/珠|玉/.test(item)?white:0x67beba,x,1.09,0,.25,.27,.25);
        shape(orb,brass,x,1.09,0,.3,.025,.3,.5);
      }
    });
  }
  return {sync,rack};
}
