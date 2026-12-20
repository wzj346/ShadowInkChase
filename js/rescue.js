// The match host owns the beat clock. Keep the whole in-flight question on
// the player so reconnects and standby handovers cannot grant a second answer.
const EPS=1e-8, EXTRA=2, MAX_EXTRA=6
const helpRates=[0,1,1.5,1.8,2]
export const runeCount=p=>p.hits===1?12:20
export const rescueTime=p=>p.hits===1?10:15
export const runeStep=s=>s.ps.filter(q=>!q.h&&!q.out).length>1?1.5:1
export const rescueFraction=p=>Math.min(1,Math.max(p.rescue??0,p.lotusHelp||0)+(p.runes??0)/runeCount(p))
export const runeOpen=p=>!!p.seal&&!p.out&&!p.runeDelay&&!p.runeAnswer&&p.runeLeft>0&&p.rune>0
export const validAnswer=a=>Number.isSafeInteger(a?.id)&&a.id>0&&Number.isInteger(a.key)&&a.key>=1&&a.key<=3

function openBeat(s,p,draw){
 p.runeId=(p.runeId||0)+1
 p.rune=draw(s)
 p.runeAnswer=0
 p.runeLeft=p.runeSpan=runeStep(s)
}
export function beginSeal(s,p,draw){
 p.seal=p.hits*60
 p.lotusHelp=p.runes=p.rescue=p.helping=p.runeDelay=p.runePenalty=0
 openBeat(s,p,draw)
}
export function clearSeal(p){
 // Retain the counter across captures, including early rescues.
 p.lotusHelp=p.seal=p.rescue=p.helping=p.runes=0
 p.rune=p.runeLeft=p.runeSpan=p.runeDelay=p.runePenalty=p.runeAnswer=0
}
export function answerRune(p,a){
 if(runeOpen(p)&&validAnswer(a)&&a.id===p.runeId)p.runeAnswer=a.key
}

// A wrong beat is charged at the boundary. Natural expiry wins ties, and
// trying should never extend a seal already quicker to wait out than solve.
function extraTime(p,automatic,perfect){
 return p.runePenalty<MAX_EXTRA&&automatic>perfect+EPS?EXTRA:0
}
function nextCorrect(p,step,needed){
 const left=p.runeLeft??step
 if(p.runeDelay)return p.runeDelay+step
 if(!p.runeAnswer||p.runeAnswer===p.rune)return left
 return left+extraTime(p,p.seal-left,needed*step)+step
}
export function selfSeconds(s,p){
 if(!p.seal)return 0
 const step=runeStep(s),needed=runeCount(p)-p.runes-Math.round((p.lotusHelp||0)*runeCount(p))
 return nextCorrect(p,step,needed)+(needed-1)*step
}
// Compare continuous assistance against the next discrete correct answers.
// Arrival is measured from now and assumes a single uninterrupted helper.
export function helpSeconds(s,p,arrival=0){
 if(!p.seal)return 0
 const step=runeStep(s),needed=runeCount(p)-p.runes
 const first=nextCorrect(p,step,needed)
 let best=p.seal
 for(let i=0;i<=needed;i++){
  const t=i?first+(i-1)*step:0
  const gap=1-p.rescue-(p.runes+i)/runeCount(p)
  const remote=(p.lotusHelp||0)+(p.runes+i)/runeCount(p)
  best=Math.min(best,gap<=EPS||remote>=1-EPS?t:Math.max(t,arrival+gap*rescueTime(p)))
 }
 return best
}

export function advanceSeal(s,p,dt,count,draw){
 if(count)p.rescue+=dt*helpRates[Math.min(4,count)]/rescueTime(p)
 else if(p.helping)p.rescue*=.7
 p.helping=count
 p.seal=Math.max(0,p.seal-dt)
 if(p.seal<EPS)p.seal=0
 if(!p.seal||rescueFraction(p)>=1-EPS||!p.runeLeft)return

 // Carry fractional frames through a delay or a beat. No question can be
 // answered until its number has actually been shown.
 while(dt>0){
  if(p.runeDelay){
   if(dt+EPS<p.runeDelay){p.runeDelay-=dt;return}
   dt-=p.runeDelay
   p.runeDelay=0
   openBeat(s,p,draw)
   continue
  }
  if(dt+EPS<p.runeLeft){p.runeLeft-=dt;return}
  dt-=p.runeLeft
  if(p.runeAnswer===p.rune){
   p.runes++
   if(rescueFraction(p)>=1-EPS)return
  }else if(p.runeAnswer){
   const extra=extraTime(p,p.seal+dt,(runeCount(p)-p.runes)*runeStep(s))
   if(extra){
    p.seal+=extra
    p.runePenalty+=extra
    p.runeDelay=extra
    p.rune=p.runeAnswer=0
    p.runeLeft=p.runeSpan=runeStep(s)
    continue
   }
  }
  openBeat(s,p,draw)
 }
}
