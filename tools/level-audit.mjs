import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {parseArgs} from 'node:util'
import {createHash} from 'node:crypto'
import {inspectWorld,links,probes,shoreline,seeded} from './level-world.mjs'
import {routes,samples,exits,objectives,rescues,gateTrials,scrimmage} from './level-routes.mjs'
import {schedule,humanReport} from './level-playtest.mjs'
import {page} from './level-report.mjs'

const sources=['terrain','frontier','garden','match','speed','flock','metal','wind','water','shadow','space']
function fingerprint(){
  return Object.fromEntries(sources.map(file=>[file,createHash('sha256')
    .update(readFileSync(new URL('../js/'+file+'.js',import.meta.url))).digest('hex')]))
}

export async function audit(first=2200,count=60){
  const files=fingerprint()
  const {world,move}=await inspectWorld()
  return seeded(first,()=>{
    const edges=links(move)
    const graph=routes(edges)
    const pairs=exits(graph,move)
    const rounds=samples(graph,first,count)
    const cases=[...objectives(graph,move,first,count),...rescues(graph,move,first,count)]
    const gates=gateTrials(first)
    const script=Array.from({length:Math.min(6,count)},(_,i)=>scrimmage((first+i)>>>0))
    const tests=probes(move)
    const docks=shoreline(move)
    const jobs=rounds.flatMap(s=>s.jobs)
    const spawns=rounds.flatMap(s=>s.spawns)
    const renew=rounds.flatMap(s=>s.renew)
    const finals=rounds.flatMap(s=>s.finals)
    const summary={
      first,count,nodes:world.nodes.length,decks:world.nodes.filter(n=>n.r).length,
      obstacles:world.obstacles.length,roofs:world.rooftops.length,meshes:world.render.length,
      bridges:edges.length/2,bridgeFailures:edges.filter(e=>!e.span.ok||!e.walk.ok||!e.sprint.ok).length,
      docks:docks.length,dockFailures:docks.filter(d=>!d.ok).length,
      probes:tests.length,qualityDivergence:tests.filter(r=>!r.sameQuality).length,
      reached:Object.fromEntries([...new Set(tests.map(p=>p.mode))].map(mode=>[mode,tests.filter(p=>p.mode===mode&&p.ok).length])),
      exitPairs:pairs.length,unknown:pairs.filter(p=>!p.path).length,
      replayed:pairs.filter(r=>r.replay!==undefined).length,
      under30:pairs.filter(r=>r.replay!=null&&r.replay<30).length,
      scenarios:rounds.length,initial:spawns.length,revived:renew.length,
      spawnFailures:[...spawns,...renew].filter(s=>!s.valid||s.submerged||s.drop==null||s.drop>.05||s.correction>.05).length,
      jobs:jobs.length,kinds:new Set(jobs.map(j=>j.kind)).size,cargo:jobs.filter(j=>j.cargo).length,
      cargoFailures:jobs.filter(j=>j.cargo&&j.cargo.distance<j.cargo.threshold).length,
      missingRoutes:jobs.filter(j=>j.join===null||j.routes.some(r=>!r.local&&!r.path)).length,
      finals:finals.length,finalFailures:finals.filter(s=>!s.valid).length,
      charges:gates.length,gateFailures:gates.filter(g=>!g.valid).length,
      finishedAfterClose:gates.filter(g=>g.completed&&!g.nowOpen).length,
      objectiveSuccess:[...new Set(cases.filter(c=>c.ok).map(c=>c.kind))],
      simulations:script.length,complete:script.filter(r=>r.complete).length
    }
    return {schema:1,files,summary,world,edges,probes:tests,docks,exits:pairs,rounds,cases,gates,script}
  })
}

function csv(rows){
  return '\ufeff'+rows.map(row=>row.map(value=>{
    const s=String(value??'')
    return '"'+s.replaceAll('"','""')+'"'
  }).join(',')).join('\r\n')+'\r\n'
}

export function exportAudit(report,out){
  mkdirSync(out,{recursive:true})
  const save=(name,data)=>writeFileSync(join(out,name),data)
  save('audit.json',JSON.stringify(report))
  save('summary.json',JSON.stringify(report.summary,null,2))
  save('index.html',page(report))
  save('routes.csv',csv([['from','to','width_m','rise_m','slope','walk_s','sprint_s','sprint_m','clear_quarters'],
    ...report.edges.map(e=>[e.from,e.to,e.width,e.rise,e.slope,e.walk.ok?e.walk.seconds:null,
      e.sprint.ok?e.sprint.seconds:null,e.sprint.metres,e.rays.filter(Boolean).length])]))
  save('exits.csv',csv([['from','to','distance_m','estimated_s','continuous_s','walk_s','detour_s','route','detour'],
    ...report.exits.map(e=>[e.from,e.to,e.distance,e.seconds,e.replay,e.walk,e.alternate,
      e.path?.join(' > '),e.detour?.join(' > ')])]))
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const {values}=parseArgs({options:{
    out:{type:'string',default:'build/level-audit'},first:{type:'string',default:'2200'},
    count:{type:'string',default:'60'},records:{type:'string'},logs:{type:'string'},template:{type:'string'}
  }})
  const out=resolve(values.out),first=Number(values.first),count=Number(values.count)
  if(!Number.isInteger(first)||first<0||first>0xffffffff||!Number.isInteger(count)||count<1||count>500)
    throw new RangeError('Expected --first 0…4294967295 and --count 1…500')
  const read=file=>JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''))
  if(values.logs&&!values.records)throw new Error('--logs requires --records')
  if(values.template){
    writeFileSync(values.template,JSON.stringify(schedule(first),null,2),{flag:'wx'})
    console.log('已新建空白轮换表',values.template)
  }else if(values.records){
    const report=humanReport(read(values.records),values.logs?read(values.logs):null)
    mkdirSync(out,{recursive:true})
    writeFileSync(join(out,'human-summary.json'),JSON.stringify(report,null,2))
    console.log(report.status,report.accepted,report.rejected)
  }else{
    const report=await audit(first,count)
    exportAudit(report,out)
    console.log(report.summary,join(out,'index.html'))
  }
}
