// All sounds are synthesized in this tab after a gesture. Neither match
// simulation nor audio imports open a context or start a background timer.
import {createMixer} from './audio-engine.js'

let ctx=null,mixer=null,enabled=true,options={},waiting=false,installed=false
let game=false,near=false,paused=false,pending='',pausedByPage=false
let variation=0

function retry(){
  if(waiting||!globalThis.document?.addEventListener)return
  waiting=true
  document.addEventListener('pointerdown',unlock)
  document.addEventListener('keydown',unlock)
}
function unlocked(){
  if(!waiting)return
  waiting=false
  document.removeEventListener('pointerdown',unlock)
  document.removeEventListener('keydown',unlock)
}
function visibility(hidden){
  pausedByPage=hidden
  mixer?.pause(paused||hidden)
  pending=''
  if(!ctx)return
  if(hidden){ctx.suspend?.().catch(()=>{});return}
  if(enabled)unlock()
}
function install(){
  if(installed||!globalThis.document?.addEventListener)return
  installed=true
  document.addEventListener('visibilitychange',()=>visibility(document.hidden))
  globalThis.window?.addEventListener?.('pagehide',()=>visibility(true))
  globalThis.window?.addEventListener?.('pageshow',()=>visibility(!!document.hidden))
}

export function unlock(){
  if(!enabled||pausedByPage)return
  const Context=globalThis.window?.AudioContext||globalThis.window?.webkitAudioContext
  if(!Context)return
  try{
    if(!ctx||ctx.state==='closed'){
      mixer?.dispose()
      ctx=new Context()
      mixer=createMixer(ctx)
      mixer.configure({...options,volume:enabled})
      mixer.pause(paused)
      install()
      ctx.onstatechange=()=>{
        if(ctx.state==='running')unlocked()
        else if(!pausedByPage&&enabled)retry()
      }
    }
    if(ctx.state==='running'){unlocked();return}
    retry()
    ctx.resume()?.catch(retry)
  }catch{retry()}
}

export function configure(o={}){
  if(typeof o.volume==='boolean')enabled=o.volume
  options=o
  mixer?.configure(o)
}
export function setEnabled(on){
  enabled=!!on
  mixer?.configure({...options,volume:enabled})
  if(enabled)retry()
  else unlocked()
}
export const isEnabled=()=>enabled
export const audioStatus=()=>mixer?.stats()??{state:'locked',live:0,loops:0}

// season.js already computes the single non-directional danger flag.
export function tension(value){near=!!value}
export function feedbackSound(kind,n=0){
  if(['metal','wind','water','shade','space','gate'].includes(kind))pending=''
  return mixer?.play(kind,n)??false
}
export function soundscape(region,phase,left,fly,local=true){
  game=true
  if(pending)mixer?.play(pending,variation++%5)
  pending=''
  mixer?.scene({region,phase,left,fly,near:local&&near})
}
export function pauseSound(value){
  paused=!!value
  if(paused)pending=''
  mixer?.pause(paused||pausedByPage)
}
export function clearSound(){
  game=false;pending='';near=false
  mixer?.reset()
  pauseSound(false)
}
export function endScene(){
  game=false;pending='';near=false
  mixer?.stopBed()
}

// Keep the original workspace and exploration API. The legacy generic spell
// click waits one frame for the matching local talent cue, never a remote one.
export const squeak=(step=0)=>feedbackSound('squeak',step)
export const pop=()=>feedbackSound('pop')
export function plink(i=-1){
  if(game&&i<0){pending='plink';return}
  feedbackSound('plink',i<0?variation++%5:i)
}
export const bell=()=>feedbackSound('bell')
export const thud=()=>feedbackSound('thud')
export const paper=()=>feedbackSound('paper')
export const splash=()=>feedbackSound('splash')
export function whoosh(){
  if(game)pending='whoosh'
  else feedbackSound('whoosh')
}
export const chime=()=>feedbackSound('chime')
export const meow=()=>feedbackSound('meow')
