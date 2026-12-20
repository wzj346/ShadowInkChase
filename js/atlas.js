import {headingText} from './compass.js';
import {state} from './store.js';
import {outer,sea,scale} from './frontier.js';
import {regions,roads,nodes,ground,clamp,docks} from './terrain.js';
const $=s=>document.querySelector(s);
const locations=new Map([
  ['home',['home',0,0,0,9,'栖墨庭','茶桌、弹莲、古树和三层听风阁。']],
  ...regions.map(r=>[r[0],r])
]);
const coords={
  turn:[-11,6],gate:[14,-3],in:[-4,7],pool:[60,10],falls:[62,-16],
  west:[-23,-3],teaHill:[32,-20],elbow:[101,0],bend:[91,33],reef:[48,39],reed:[8,35],town:[-87,20],
  maple:[-54,41],ferry:[-28,23],mirror:[36,75],lotusLake:[-10,68],snow:[-55,-55],temple:[-12,-79],star:[30,-64],
  steps:[-12,-41],ridge:[58,-48],east:[98,-36],bamboo:[-49,-16],ruin:[-92,-25],mill:[-146,-19],bell:[-190,25],port:[144,-38],
};
function point(id){
  const p=nodes[id].p;
  return coords[id]||[p.x/scale,p.z/scale];
}
// The hand-drawn atlas spreads out crowded landmarks. Apply that offset
// locally and interpolate along each road, keeping open sea in world units.
export function atlasPosition(p,sign=1){
  const s=ground(p,sign,1)?.s;
  if(s?.a&&!s.dock){
    const a=point(s.from.id),b=point(s.to.id);
    const t=clamp(((p.x-s.a.x)*s.ux+(p.z-s.a.z)*s.uz)/s.len,0,1);
    return a.map((u,i)=>u+(b[i]-u)*t);
  }
  const id=s?.r?s.id:[...locations.keys()].sort((a,b)=>nodes[a].p.distanceToSquared(p)-nodes[b].p.distanceToSquared(p))[0];
  const center=nodes[id].p,[x,z]=point(id);
  const weight=s?.r?1:clamp(2-center.distanceTo(p)/17,0,1);
  return [p.x/scale+(x-center.x/scale)*weight,p.z/scale+(z-center.z/scale)*weight];
}
export function makeAtlas(go){
  const map=$('#route-map'),dialog=$('#atlas');
  let choice='home',flock;
  const paths=[...roads,['home','west'],['home','turn'],['home','gate'],['home','in']];
  const find=$('#atlas-find');
  find.replaceChildren(...Array.from(locations,([id,row])=>new Option(row[5],id)));
  find.onchange=()=>{choose(find.value);centerMap()};
  function centerMap([x,z]=point(choice)){
    const parent=map.parentElement;
    const bounds=map.viewBox.baseVal;
    parent.scrollLeft=map.clientWidth*(x-bounds.x)/bounds.width-parent.clientWidth/2;
    parent.scrollTop=map.clientHeight*(z-bounds.y)/bounds.height-parent.clientHeight/2;
  }
  const paper='<path class="continent" d="M-287 -52 Q-230 -125 -183 -94 Q-207 -175 -94 -224 L-24 -174 Q15 -157 57 -180 Q169 -217 146 -117 Q109 -79 119 -34 L95 57 Q39 88 -7 81 Q-36 108 -101 81 Q-160 169 -203 107 Q-303 108 -287 -52Z"/>'+
    Array.from({length:48},(_,i)=>{
      const x=-225+(i*73%303),y=-154+i*29%240,h=8+i%13;
      return '<path class="peak" d="M'+x+' '+y+'l12 -'+h+' 10 '+h+' -7 -4 -4 -3 -6 5Z"/>';
    }).join('')+
    Array.from({length:32},(_,i)=>'<path class="wave" d="M'+(-242+i*109%490)+' '+(128+i*47%94)+'q7 -5 13 0t13 0"/>').join('');
  map.innerHTML=paper+paths.map(([a,b])=>'<path d="M'+point(a)+' L'+point(b)+'"/>').join('')+
    '<g class="dock-marks">'+docks.map(({b,deck})=>{
      const [x,z]=atlasPosition(b);
      return '<path transform="translate('+x+' '+z+')" d="M0 -4L3.6 0L0 4L-3.6 0Z"><title>'+deck.name+' · 上岸点</title></path>';
    }).join('')+'</g>'+
    Array.from(locations.values(),([id,x,y,z,r,label])=>{
      const [u,w]=point(id);
      return '<g data-zone="'+id+'" tabindex="0" role="button" aria-label="'+label+'" transform="translate('+u+' '+w+')">'+
        '<circle class="'+(y<sea?'abyss':outer.has(id)?'far':'')+'" r="'+(id==='home'?6:3.8)+'"/><text y="'+(id==='bend'?-8:13)+'">'+label+'</text><rect x="-15" y="'+(id==='bend'?-16:-6)+'" width="30" height="21" fill="transparent"/></g>';
    }).join('');
  map.insertAdjacentHTML('beforeend',`<g id="atlas-pin" role="img">
    <circle class="halo" r="8.5"/><path class="direction" d="M0 -17L-6 -7Q0 -10 6 -7Z"/>
    <circle r="7"/><text y="3.3">我</text>
  </g>`);
  const pin=$('#atlas-pin'),locate=$('#atlas-locate');
  const toggle=$('#dock-toggle');
  toggle.onclick=()=>{
    const hidden=map.classList.toggle('hide-docks');
    toggle.setAttribute('aria-pressed',String(!hidden));
  };
  function choose(id){
    choice=id;find.value=id;
    const [,,,,,name,desc]=locations.get(id),group=flock.towns.find(t=>t.group.id===id);
    $('#station').textContent=name+' · '+(group?group.group.count+' 只常住团子':'家中 '+flock.family+' 只');
    $('#description').textContent=desc+(state.journal?.visits?.[id]?'　已收入手记':'');
    for(const g of map.querySelectorAll('g[data-zone]'))g.classList.toggle('hot',g.dataset.zone===choice);
  }
  function pick(e){
    const btn=e.target.closest('g[data-zone]');
    if(btn)choose(btn.dataset.zone);
  }
  map.onclick=pick;
  map.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e)}};
  $('#atlas-close').onclick=()=>dialog.hidden=true;
  for(const action of ['inspect','journey']){
    $('#'+action).onclick=()=>{dialog.hidden=true;go(locations.get(choice),action==='journey')};
  }
  return (actors,center,player,selected,degrees)=>{
    if(!dialog.hidden){dialog.hidden=true;return}
    flock=actors;dialog.hidden=false;
    $('#atlas-total').textContent=regions.length+' 处外景 · '+flock.family+' 只常驻每处';
    const closest=[...locations.keys()].sort((a,b)=>nodes[a].p.distanceToSquared(center)-nodes[b].p.distanceToSquared(center))[0];
    const [x,z]=atlasPosition(center,selected?.sign);
    $('#map-heading').textContent='视线 '+headingText(degrees);
    pin.setAttribute('transform','translate('+x+' '+z+')');
    pin.querySelector('.direction').setAttribute('transform','rotate('+degrees+')');
    pin.querySelector('text').textContent=player?'我':selected?'它':'视';
    locate.textContent=player?'我的位置':selected?'跟拍位置':'当前视点';
    pin.setAttribute('aria-label',locate.textContent+'，视线 '+headingText(degrees));
    locate.onclick=()=>{choose(closest);centerMap([x,z])};
    locate.onclick();
    for(const g of map.querySelectorAll('g[data-zone]'))g.classList.toggle('seen',!!state.journal?.visits?.[g.dataset.zone]);
  };
}
