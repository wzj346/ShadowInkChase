// Seeded rule exercise, not a model of human win rates. Hunters use the
// shipped bot. Runners coordinate on the road graph, use continuous movement
// only, and never dodge, teleport, or cast bursts. No render/physics/network.
import {parseArgs} from 'node:util'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {act,active,create,dist,gifts,start,tick} from '../js/match.js'
import {runeOpen} from '../js/rescue.js'
import {crossings,nearest,nodes,route,v} from '../js/terrain.js'
import {sea} from '../js/frontier.js'
import {speedFor} from '../js/speed.js'
import {createRecorder} from '../js/balance-log.js'
import {summarize} from './stats.mjs'

const source=createHash('sha256')
for(const path of ['match','rescue','terrain','frontier','speed','balance-log','balance-intel'].map(x=>'../js/'+x+'.js').concat('./simulate.mjs')){
 source.update(readFileSync(new URL(path,import.meta.url),'utf8').replaceAll('\r\n','\n'))
}
const build='sim-'+source.digest('hex').slice(0,12)

function stream(seed){
 return ()=>{
  seed=(seed+0x6d2b79f5)>>>0
  let t=Math.imul(seed^(seed>>>15),seed|1)
  t^=t+Math.imul(t^(t>>>7),t|61)
  return ((t^(t>>>14))>>>0)/4294967296
 }
}
function draft(team){
 const pool=gifts.map((_,i)=>i)
 for(let i=pool.length-1;i>0;i--){
  const k=Math.floor(Math.random()*(i+1))
  ;[pool[i],pool[k]]=[pool[k],pool[i]]
 }
 team.forEach((p,i)=>p.g=pool[i%pool.length])
}
const roads=new Map()
function waypoints(p,goal){
 // Static graph only. Never modify the cached paths, or previous matches
 // could change the next match at the same seed.
 if(p.g===1||dist(p,goal)<12)return []
 let a=nearest(v(p.x,p.y,p.z)),b=nodes[goal.id]
 if(a===b)return []
 const key=a.id+'>'+b.id
 if(!roads.has(key)){
  const path=[a.p]
  for(const next of route(a,b)){
   for(const w of crossings(a,next))path.push(w.p)
   a=next
  }
  roads.set(key,path)
 }
 return roads.get(key)
}
function approach(p,state,goal,dt){
 if(goal!==state.goal||goal.id!==state.site||p.warp!==state.warp){
  Object.assign(state,{goal,site:goal.id,warp:p.warp,path:waypoints(p,goal),i:0})
 }
 while(state.i<state.path.length&&dist(p,state.path[state.i])<.01)state.i++
 const a=state.path[state.i]||goal
 const d=dist(a,p)
 p.fast=d>.01
 p.fly=p.g===1
 p.shade=p.g===3&&p.fast
 if(!p.fast)return
 const mode={p,d:{gift:gifts[p.g]},fly:p.fly,shading:p.shade,swim:p.y<sea-.1}
 const travel=Math.min(d,dt*speedFor(mode,true,sea))
 for(const k of ['x','y','z']){
  p.dir[k]=(a[k]-p[k])/d
  p[k]+=p.dir[k]*travel
 }
}

// Reserve carriers, then keep intact groups. On reassignment choose a job
// that enough available players can do, using only runner-visible positions.
function assign(s,team,previous){
 const todo=new Set(team.filter(active)),next=new Map()
 const take=(p,j)=>{todo.delete(p);next.set(p,j)}
 for(const p of todo){
  const cargo=s.jobs.find(j=>j.owner===p.id)
  if(cargo)take(p,cargo)
 }
 const jobs=s.jobs.filter(j=>!j.owner)
 for(const j of jobs){
  const group=[...todo].filter(p=>previous.get(p)===j)
  if(group.length===j.need)for(const p of group)take(p,j)
 }
 const used=new Set(next.values())
 while(todo.size){
  let choice,peers,best=Infinity
  for(const j of jobs){
   if(used.has(j)||j.need>todo.size)continue
   const group=[...todo].sort((a,b)=>dist(a,j)-dist(b,j)).slice(0,j.need)
   const cost=(dist(group.at(-1),j)+16)*j.need/j.points
   if(cost<best){choice=j;peers=group;best=cost}
  }
  if(!choice)break
  for(const p of peers)take(p,choice)
  used.add(choice)
 }
 return next
}
function runnerInput(s,p,state,job,dt,runeSeconds){
 if(p.out)return
 if(p.seal){
  // Poll on a fixed cadence. Never bank inputs between beats or answer a
  // locked question again. Only the match clock can finish a beat.
  state.answer+=dt
  if(state.answer+1e-8>=runeSeconds){
   state.answer-=runeSeconds
   if(runeOpen(p))act(s,p,'rune',{id:p.runeId,key:p.rune})
  }
  return
 }
 state.answer=0
 if(p.frozen)return
 const door=s.phase==='撤离'&&(s.doors.includes(state.goal)?state.goal:s.doors.reduce((a,b)=>dist(p,a)<dist(p,b)?a:b))
 const goal=door||job
 if(!goal){if(p.use)act(s,p,'use',false);p.fast=p.shade=false;return}
 approach(p,state,goal,dt)
 if(door)return
 if(p.use&&(p.useTarget!==job.uid||dist(p,job)>=5))act(s,p,'use',false)
 if(dist(p,job)>=5)return
 if(p.tracked!==job.uid)act(s,p,'track',job.uid)
 if(job.code){
  state.key+=dt
  if(state.key>=.5){
   act(s,p,'glyph',Number(job.code[Math.round(job.progress*job.code.length)]))
   state.key-=.5
  }
 }else if(!p.use)act(s,p,'use',true)
}

const strategies={auto:undefined,random:()=>false,nearest:()=>true}
export function runMatch(seed,hunters,runners,{hard=false,step=.25,runeSeconds=.75,patrol='auto'}={}){
 if(!Object.hasOwn(strategies,patrol))throw new RangeError('Unknown patrol policy')
 if(!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw new RangeError('Expected uint32 seed')
 if(!Number.isInteger(hunters)||hunters<1||hunters>3||!Number.isInteger(runners)||runners<1||runners>9)throw new RangeError('Expected 1–3 hunters and 1–9 runners')
 if(typeof hard!=='boolean'||![.05,.1,.125,.25].includes(step)||!Number.isFinite(runeSeconds)||runeSeconds<step||runeSeconds>120)throw new RangeError('Invalid difficulty, step or runeSeconds')
 // The engine uses Math.random synchronously. Keep one private stream per run
 // and restore it even if an invariant fails. Do not use in a browser host.
 const saved=Math.random
 Math.random=stream(seed)
 try{
  const s=create(Array.from({length:runners},(_,i)=>({id:'R'+i})),hunters,hard)
  const team=s.ps.slice(0,runners),bots=s.ps.slice(runners)
  draft(team);draft(bots);start(s)
  const states=team.map(()=>({answer:0,key:0}))
  const configId='s2-'+step+'-'+runeSeconds+'-'+(hard?'hard':'normal')+'-'+patrol
  const recorder=createRecorder(s,{build,configId,matchId:[build,configId,hunters+'v'+runners,seed].join('-')})
  const frameLimit=Math.ceil((s.left+181)/step)
  let assigned=new Map(),signature='',regular=null,frames=0
  const seconds=f=>Number((f*step).toFixed(3))
  while(s.phase!=='结算'){
   if(++frames>frameLimit)throw new Error('Match did not finish, seed '+seed)
   if(s.phase==='常规'){
    // A new assignment is needed when a job is replaced or a runner leaves,
    // returns or picks up a package. Do not reroute every simulation step.
    const next=s.uid+'/'+team.map(p=>active(p)?1:0).join('')+'/'+s.jobs.map(j=>j.owner||'-').join(',')
    if(next!==signature){assigned=assign(s,team,assigned);signature=next}
   }
   for(let i=0;i<team.length;i++){
    const p=team[i]
    runnerInput(s,p,states[i],assigned.get(p),step,runeSeconds)
   }
   const played=Math.min(s.left,step)
   tick(s,step,strategies[patrol])
   recorder.observe(s,played)
   if(regular===null&&s.phase!=='常规')regular=seconds(frames)
  }
  const log=recorder.finish(s)
  return {...log,mode:'script-v1',seed,step,runeSeconds,regular,red:s.red,green:s.green,
   eliminated:team.filter(p=>p.out==='淘汰').length,
   sealedSeconds:log.slots.reduce((t,p)=>t+p.sealedSeconds,0),
   chaseDurations:log.chases.map(c=>c.duration),
   hunterTalents:bots.map(p=>gifts[p.g]),runnerTalents:team.map(p=>gifts[p.g])}
 }finally{Math.random=saved}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const {values:o}=parseArgs({options:{
  seed:{type:'string',default:'20261219'},count:{type:'string',default:'10'},
  teams:{type:'string',default:'1v2,1v3,2v4,3v3'},step:{type:'string',default:'.25'},
  'rune-seconds':{type:'string',default:'.75'},patrol:{type:'string',default:'auto'},jsonl:{type:'boolean'},hard:{type:'boolean'},help:{type:'boolean'}
 }})
 if(o.help){
  console.log('node balance/simulate.mjs [--seed 20261219] [--count 10] [--teams 1v2,1v3,2v4,3v3] [--step .25] [--rune-seconds .75] [--patrol auto|random|nearest] [--hard] [--jsonl]')
  console.log('--rune-seconds sets how often a sealed runner checks for an open question. The host still scores at most one answer per beat.')
 }else{
  const seed=Number(o.seed),count=Number(o.count),teams=o.teams.split(',')
  if(!Number.isInteger(count)||count<1||!Number.isInteger(seed)||seed<0||seed+count-1>0xffffffff)throw new RangeError('Invalid seed range')
  if(teams.some(t=>!(/^[1-3]v[1-9]$/).test(t))||new Set(teams).size!==teams.length)throw new RangeError('Expected unique H v R team sizes, e.g. 1v3,3v3')
  const options={step:Number(o.step),runeSeconds:Number(o['rune-seconds']),hard:!!o.hard,patrol:o.patrol}
  for(const team of teams){
   const [h,r]=team.split('v').map(Number),rows=[]
   for(let i=0;i<count;i++){
    const row=runMatch(seed+i,h,r,options)
    if(o.jsonl)console.log(JSON.stringify(row))
    else rows.push(row)
   }
   if(!o.jsonl)console.log(JSON.stringify({build,team,seed,mode:rows[0].mode,...options,...summarize(rows)}))
  }
 }
}
