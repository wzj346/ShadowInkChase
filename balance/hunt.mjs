// Small, repeatable smoke tests against an existing ink guard. No browser,
// renderer, real players, persistence or changes to the old simulation data.
import {parseArgs} from 'node:util'
import {pathToFileURL} from 'node:url'
import {newHunt,tick,act,gifts} from '../js/match.js'
import {createRecorder} from '../js/balance-log.js'

export function playHunt({seed,count=3,hard=false,hunter=0,lineup=[]}){
 if(!Number.isInteger(hunter)||!gifts[hunter])throw new RangeError('Unknown hunter gift')
 const s=newHunt('guard',count,hard,seed,lineup),dt=.025
 const [p,...runners]=s.ps
 while(s.phase==='身份')tick(s,dt)
 act(s,p,'choose',hunter)
 // Draft normally, then put the shipped guard in the human seat.
 while(s.phase==='选角'||s.phase==='阵容')tick(s,dt)
 p.ai=true
 const record=createRecorder(s,{configId:'bot-hunt-smoke',matchId:'local-'+seed})
 let elapsed=0,regular=null
 while(s.phase!=='结算'){
  if(elapsed>s.duration+185)throw new Error('Match did not settle, seed '+seed)
  const step=Math.min(dt,s.left)
  tick(s,dt);record.observe(s,step)
  elapsed+=dt
  if(regular==null&&s.phase==='撤离')regular=Math.round(elapsed-3)
 }
 const log=record.finish(s)
 return {seed,hard,hunter:gifts[p.g],runners:runners.map(r=>gifts[r.g]).join('、'),
  regular,firstCapture:log.firstCapture,captures:p.hunts,taskPoints:s.green,
  rescues:log.rescues,escaped:log.escaped,result:s.win,seconds:log.duration}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const {values:v}=parseArgs({options:{
  seed:{type:'string',default:'221'},runs:{type:'string',default:'1'},
  runners:{type:'string',default:'3'},hard:{type:'boolean'},
  hunter:{type:'string',default:'御金'},lineup:{type:'string'}
 }})
 const seed=Number(v.seed),runs=Number(v.runs),count=Number(v.runners)
 const lineup=v.lineup?.split(/[,，、]/).map(g=>gifts.indexOf(g.trim()))||[]
 if(lineup.length>count||!Number.isInteger(runs)||runs<1||seed+runs-1>999999)
  throw new RangeError('Invalid number of runs or lineup size')
 for(let i=0;i<runs;i++){
  const data=playHunt({seed:seed+i,count,hard:!!v.hard,hunter:gifts.indexOf(v.hunter),lineup})
  console.log(JSON.stringify(data))
 }
}
