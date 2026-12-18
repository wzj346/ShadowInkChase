import {docks,ground} from './terrain.js';
import {sea} from './frontier.js';

const names=['北','东北','东','东南','南','西南','西','西北'];
// Atlas north is -Z. Measure clockwise from it, using the final camera
// direction so a glance, overhead view or wall climb also turns the dial.
export const azimuth=(x,z)=>(Math.round(Math.atan2(x,-z)*180/Math.PI)+360)%360;
export const headingText=deg=>names[Math.round(deg/45)%8]+' '+deg+'°';

export function nearestDock(p){
  let best,dist=Infinity;
  for(const dock of docks){
    const dx=dock.b.x-p.x,dz=dock.b.z-p.z,d=dx*dx+dz*dz;
    if(d<dist){dist=d;best=dock}
  }
  const {x,z}=best.b;
  return {dock:best,distance:Math.sqrt(dist),degrees:azimuth(x-p.x,z-p.z)};
}

function dial(){
  return `<svg viewBox="-50 -50 100 100" aria-hidden="true">
    <circle r="48" fill="#fff7e2" stroke="#775b38" stroke-width="1.4"/>
    <circle r="45" fill="#213e3b" stroke="#d9ad6c"/>
    <circle r="27" fill="#fcf2d8" stroke="#d9ad6c" stroke-width="2"/>
    ${Array.from({length:32},(_,i)=>'<path d="M0 26V'+(i%4?23:21)+'" stroke="#b48b52" transform="rotate('+i*11.25+')"/>').join('')}
    <g class="spoon">
      <path d="M-2 0Q-2 10 -4 17L0 25L4 17Q2 10 2 0Z" fill="#b73721"/>
      <ellipse cy="-7" rx="9" ry="11" fill="#355554" stroke="#945e2a"/>
      <path d="M-5 -5Q-6 -13 2 -14" fill="none" stroke="#efe1ac" stroke-width="2" stroke-linecap="round"/>
    </g>
    ${[0,90,180,270].map((a,i)=>'<text text-anchor="middle" y="6" transform="rotate('+a+') translate(0 -36) rotate('+(-a)+')" fill="'+(i===2?'#ffad83':'#fff6dc')+'">'+names[i*2]+'</text>').join('')}
  </svg>`;
}

export function makeCompass(){
  const hud=document.querySelector('#sinan');
  hud.innerHTML=dial()+'<div><b></b><span hidden><i>↑</i><span></span></span></div>';
  document.querySelector('#map-sinan').innerHTML=dial();
  const letters=hud.querySelectorAll('text'),spoon=hud.querySelector('.spoon');
  const title=hud.querySelector('b'),guide=hud.querySelector('b + span');
  const arrow=guide.querySelector('i'),label=guide.querySelector('span');
  let degrees=0,previous;
  function update(back,sign,player){
    degrees=azimuth(-back.x,-back.z);
    if(previous!==degrees+sign*360){
      previous=degrees+sign*360;
      title.textContent=headingText(degrees);
      // In the inverted garden the camera's right axis is reversed.
      spoon.setAttribute('transform','rotate('+(-degrees*sign)+')');
      letters.forEach((text,i)=>{
        const a=(90*i-degrees)*sign;
        text.setAttribute('transform','rotate('+a+') translate(0 -36) rotate('+(-a)+')');
      });
    }
    const ramp=player?.floor&&ground(player.p,player.sign)?.s;
    guide.hidden=!player?.swim&&!ramp?.dock;
    if(guide.hidden)return;
    let to,message;
    if(ramp?.dock){
      to=azimuth(-ramp.ux,-ramp.uz);
      message='沿坡上岸';
    }else{
      const nearest=nearestDock(player.p);
      to=nearest.degrees;
      message=nearest.distance<2&&player.p.y<sea-.85?'上浮靠岸':'上岸 '+Math.ceil(nearest.distance)+' 米';
    }
    arrow.style.transform='rotate('+(to-degrees)*sign+'deg)';
    if(label.textContent!==message)label.textContent=message;
  }
  return {update,get degrees(){return degrees}};
}
