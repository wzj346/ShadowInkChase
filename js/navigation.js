// Adapted from the workbench room. A bearing belongs to the traveller,
// while a right-button glance only changes the camera's offset.
export function bearing(){
  let pending=0,held=false,rate=0;
  return {
    clear(){pending=rate=0;held=false},
    reverse(){if(!held)pending=Math.PI;held=true},
    step(view,x,z,dt,instant=false){
      if(z<-.5&&!held)this.reverse();
      held=z<-.5;
      if(pending>0){
        const arc=instant?pending:Math.min(pending,dt*6.1);
        view.yaw+=arc;pending-=arc;rate=0;
        return 0;
      }
      rate+=(-Math.max(-1,Math.min(x,1))*2.36-rate)*(1-Math.exp(-18*dt));
      if(Math.abs(rate)<.003)rate=0;
      view.yaw+=rate*dt;
      return Math.min(1,Math.abs(z));
    }
  };
}

// Capture during travel, or until released in free look. If the browser declines,
// unpressed mouse motion on the canvas and keyboard steering still work.
export function mouseLook(canvas,available,rotate,release){
  const locked=()=>document.pointerLockElement===canvas;
  let pending=false,engaged=false,enabled=false;
  function unlock(){
    enabled=engaged=pending=false;
    if(locked())document.exitPointerLock();
  }
  function lock(){
    if(!available())return;
    enabled=true;
    if(pending||locked()||!canvas.requestPointerLock)return;
    pending=true;
    try{canvas.requestPointerLock()?.catch(()=>{pending=false})}catch{pending=false}
  }
  document.addEventListener('pointerlockerror',()=>{pending=false});
  document.addEventListener('pointerlockchange',()=>{
    if(locked()){
      if(!pending||!available()){unlock();return}
      pending=false;engaged=true;
    }else if(engaged){engaged=false;release()}
  });
  document.addEventListener('mousemove',e=>{
    if(!enabled||e.altKey||!available()||(!locked()&&e.target!==canvas))return;
    rotate(e.movementX,e.movementY);
  });
  return {lock,unlock,locked};
}
