import {createRecorder} from './balance-log.js'

// Opt-in from the home screen. Keep a bounded local history; never attach
// it to the match snapshot, host migration data or the invitation URL.
const key='inkBalance.v1'
const maxMatches=40
const build='V22-08b8488-bal1'
function saved(){
 try{
  const a=JSON.parse(localStorage.getItem(key))
  return Array.isArray(a)?a.slice(-maxMatches):[]
 }catch{return []}
}

export function balanceSession(){
 let enabled=false,current=null,pending=[]
 // A host can tick a few more times before the room confirms the end.
 // Retire that state without retaining it or marking the network snapshot.
 const closed=new WeakSet()
 // Another tab can finish a match or clear its history between games.
 const history=()=>saved().concat(pending).slice(-maxMatches)
 function finish(s){
  if(s)closed.add(s)
  const row=current?.finish(s)
  current=null
  if(!row)return
  pending.push(row)
  if(pending.length>maxMatches)pending.shift()
  try{localStorage.setItem(key,JSON.stringify(history()));pending=[]}
  catch{/* A full or disabled store still permits a manual download. */}
 }
 function observe(s,dt){
  if(!enabled||s.tutorial||closed.has(s))return
  if(!current&&(s.phase==='倒数'||s.phase==='常规'||s.phase==='撤离')){
   // Keep exports separate even in older viewers that only count total AI.
   const configId=s.ps.some(p=>p.ai&&!p.h)?'runner-ai-v1':'standard'
   current=createRecorder(s,{build,configId})
  }
  current?.observe(s,dt)
  if(s.phase==='结算')finish(s)
 }
 function download(){
  const rows=history()
  if(!rows.length)return
  const url=URL.createObjectURL(new Blob([JSON.stringify(rows)],{type:'application/json'}))
  const a=document.createElement('a')
  a.href=url;a.download='ink-balance-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(url),5000)
 }
 return {
  get enabled(){return enabled}, get count(){return history().length},
  get volatile(){return pending.length>0},
  toggle(){enabled=!enabled},
  clear(){
   try{localStorage.removeItem(key)}catch{return false}
   pending=[];return true
  },
  observe,finish,download
 }
}
