import {v,ground,pushOut} from '../js/terrain.js'
import {sea} from '../js/frontier.js'
import {create,spots,gates,dist,start,final,spawn,act,tick,openGate,interactionTarget} from '../js/match.js'
import {seeded} from './level-world.mjs'

const land=spots.filter(s=>s.y>=sea)
const round=n=>+n.toFixed(3)
const vec=p=>v(p.x,p.y,p.z)
const coords=p=>[p.x,p.y,p.z].map(round)
const idOf=p=>spots.find(s=>dist(p,s)<.01)?.id
const roster=(hunters,runners)=>Array.from({length:hunters+runners},(_,i)=>({id:'P'+i,name:'P'+i,h:i<hunters}))

// Directed paths cost actual movement time. Lifts, skill activations, portals,
// and the raw node links have no implicit zero-cost or Euclidean fallback.
export function routes(edges){
  const adj=new Map(),cache=new Map()
  for(const e of edges){
    if(!adj.has(e.from))adj.set(e.from,[])
    adj.get(e.from).push(e)
  }
  function shortest(from,to,mode='sprint',blocked=null){
    const key=JSON.stringify([from,mode,blocked])
    if(!cache.has(key)){
      const queue=[from],visited=new Set()
      const best=new Map([[from,{seconds:0,path:[from],edges:[]}]])
      while(queue.length){
        queue.sort((a,b)=>best.get(b).seconds-best.get(a).seconds)
        const id=queue.pop()
        if(visited.has(id))continue
        visited.add(id)
        const p=best.get(id)
        for(const e of adj.get(id)||[]){
          if(!e[mode].ok||e.id===blocked||visited.has(e.to))continue
          const seconds=p.seconds+e[mode].seconds
          if(seconds>=(best.get(e.to)?.seconds??Infinity))continue
          best.set(e.to,{seconds,path:[...p.path,e.to],edges:[...p.edges,e]})
          queue.push(e.to)
        }
      }
      cache.set(key,best)
    }
    return cache.get(key).get(to)??null
  }
  function alternate(route){
    if(!route)return null
    const alternatives=route.edges.map(e=>shortest(route.path[0],route.path.at(-1),'sprint',e.id))
    return alternatives.filter(Boolean).sort((a,b)=>a.seconds-b.seconds)[0]??null
  }
  function points(route){
    // Use unrounded coordinates for physical replay.
    return route.edges.flatMap((e,i)=>i?e.points.slice(1):e.points).map(p=>v(...p))
  }
  return {shortest,alternate,points}
}

export function exits(graph,move){
  const result=[]
  for(const from of land)for(const to of land){
    const distance=dist(from,to)
    if(distance<=245)continue
    const fast=graph.shortest(from.id,to.id)
    const slow=graph.shortest(from.id,to.id,'walk')
    const other=graph.alternate(fast)
    const row={from:from.id,to:to.id,distance:round(distance),path:fast?.path??null,
      seconds:fast?round(fast.seconds):null,walk:slow?round(slow.seconds):null,
      alternate:other?round(other.seconds):null,detour:other?.path??null}
    // A segmented sum can shortlist a route but cannot prove a shortcut.
    if(fast&&fast.seconds<31){
      const test=move(graph.points(fast))
      row.replay=test.ok?test.seconds:null
      row.failure=test.fail
    }
    result.push(row)
  }
  return result.sort((a,b)=>(a.seconds??Infinity)-(b.seconds??Infinity))
}

function safety(a){
  const p=vec(a),g=ground(p)
  pushOut(p)
  const horizontal=dist(a,p)
  const deck=g?.s
  return {id:idOf(a),xyz:coords(a),support:deck?.id??null,
    drop:g?round(Math.abs(g.y-a.y)):null,correction:round(horizontal),submerged:a.y<sea,
    margin:deck?.r?round(deck.r-Math.hypot(p.x-deck.p.x,p.z-deck.p.z)):null}
}

function mission(j,runners,graph){
  const destinations=[j.origin,...j.route||[],...j.to?[j.to]:[]]
  const starts=runners.map(p=>graph.shortest(idOf(p),j.origin.id)).filter(Boolean)
    .sort((a,b)=>a.seconds-b.seconds)
  const routes=[]
  for(let i=1;i<destinations.length;i++){
    const a=destinations[i-1],b=destinations[i]
    const local=a.id===b.id
    const route=local?null:graph.shortest(a.id,b.id)
    routes.push({from:a.id,to:b.id,start:coords(a),target:coords(b),local,
      seconds:route?round(route.seconds):null,path:route?.path??null})
  }
  return {kind:j.kind,title:j.title,need:j.need,id:j.origin.id,uid:j.uid,
    join:starts[j.need-1]?round(starts[j.need-1].seconds):null,
    nearest:starts[0]?.path??null,routes,sites:destinations.map(safety),
    ...(j.cargo?{cargo:{threshold:[80,150,250][j.seconds/2-1],
      distance:round(Math.min(...gates.map(g=>dist(g,j.to))))}}:{})}
}

// Samples are rule fixtures. Force an idle refresh and both sides of the
// final-phase transition; never count these scenarios as finished games.
export function samples(graph,first,count){
  const rounds=[]
  for(const [k,[hunters,runners]] of [[1,1],[2,2],[3,3],[3,9]].entries()){
    for(let i=0;i<count;i++){
      const seed=(first+i)>>>0
      rounds.push(seeded(seed,()=>{
        const s=create(roster(hunters,runners),0)
        start(s)
        const team=s.ps.filter(p=>!p.h)
        const allies=[50,40,30,20][k],enemies=[200,150,120,100][k]
        const spawns=s.ps.map(p=>({...safety(p),hunter:p.h,valid:p.spawned&&
          s.ps.every(q=>q===p||dist(q,p)>=(q.h===p.h?allies:enemies))}))
        const jobs=s.jobs.map(j=>mission(j,team,graph))
        for(const j of s.jobs)j.idle=180
        tick(s,.05)
        jobs.push(...s.jobs.map(j=>mission(j,team,graph)))
        const renew=team.map(p=>{
          const origin=vec(p),revived=spawn(s,p,true)
          const clearance=Math.min(...s.ps.filter(q=>q.h).map(q=>dist(q,p)))
          return {...safety(p),origin:coords(origin),distance:round(dist(p,origin)),clearance:round(clearance),
            valid:revived&&dist(p,origin)>=80&&clearance>=100&&p.immune===5}
        })
        const finals=['抓捕方','逃跑方','持平'].map(lead=>{
          s.red=lead==='逃跑方'?0:s.limit
          s.green=lead==='抓捕方'?0:s.target
          final(s)
          const exits=s.doors.map(d=>d.id)
          const seconds=team.map(p=>Math.min(...exits.map(dest=>graph.shortest(idOf(p),dest)?.seconds??Infinity)))
          const windows=[180,120.05,120,60.05,60,0].map(left=>{
            s.left=left
            return gates.filter(g=>openGate(s,g)).map(g=>g.id)
          })
          return {lead:s.lead,exits,radius:s.radius,windows,nearestSeconds:seconds.map(t=>Number.isFinite(t)?round(t):null),
            valid:lead===s.lead&&exits.length===(lead==='抓捕方'?2:3)&&
              s.doors.every(a=>s.doors.every(b=>a===b||dist(a,b)>245))&&
              windows.every((g,i)=>g.length===[4,4,2,2,0,0][i])}
        })
        return {seed,matchSeed:s.seed,hunters,runners,zone:s.zone,spawns,jobs,renew,finals}
      }))
    }
  }
  return rounds
}

// Replay real match logic on a continuous journey. Match actors are fed the
// controlled player's physical positions at the physics timestep. Other
// players remain stationary, so these are reproducible scenarios, not AI data.
export function objectives(graph,move,first,count){
  const results=[],seen=new Set()
  const now=(s,t)=>{for(let i=0;i<Math.ceil(t/.025);i++)tick(s,.025)}
  for(let i=0;i<count;i++)seeded((first+i)>>>0,()=>{
    const s=create(roster(3,3),0)
    start(s)
    const team=s.ps.filter(p=>!p.h)
    for(const j of s.jobs){
      const kind=j.to?'cargo':j.route?'route':j.code?'glyph':'hold'
      if(seen.has(kind)||j.need!==1)continue
      const options=team.map(p=>({p,route:graph.shortest(idOf(p),j.id)}))
        .filter(q=>q.route&&q.route.edges.length)
        .sort((a,b)=>a.route.seconds-b.route.seconds)
      if(!options.length)continue
      const {p,route}=options[0]
      const stops=[j.origin,...j.route||[],...j.to?[j.to]:[]]
      const log={kind,seed:(first+i)>>>0,title:j.title,actor:p.id,uid:j.uid,legs:[],ok:false}
      results.push(log)
      const initialWarp=p.warp
      const frame=(pos,dt)=>{
        if(p.out||p.seal||p.warp!==initialWarp){tick(s,dt);return}
        p.x=pos.x;p.y=pos.y;p.z=pos.z
        tick(s,dt)
      }
      let previous,failed=false
      for(const [index,target] of stops.entries()){
        const path=index?graph.shortest(previous.id,target.id):route
        if(!path){log.error='missing-route';failed=true;break}
        const legs=graph.points(path)
        if(!legs.length)legs.push(vec(p),vec(target))
        legs[0]=vec(p)
        const trip=move(legs,{frame})
        log.legs.push({path:path.path,target:coords(target),trip})
        if(!trip.ok||p.seal||p.out||p.warp!==initialWarp||interactionTarget(s,p)!==j){
          log.error=p.seal||p.out?'captured':trip.fail||'target-unavailable';failed=true;break
        }
        if(j.code)for(const c of j.code)act(s,p,'glyph',c)
        else act(s,p,'use',true)
        now(s,j.to&&!index ? .025 : j.seconds+.05)
        act(s,p,'use',false)
        previous=target
      }
      log.ok=!failed&&!s.jobs.includes(j)&&p.score>=j.points&&p.warp===initialWarp
      log.green=s.green
      if(log.ok)seen.add(kind)
      if(log.ok&&!seen.has('exit')){
        s.green=s.target
        tick(s,.025)
        const route=s.doors.map(d=>graph.shortest(previous.id,d.id))
          .filter(r=>r&&r.edges.length).sort((a,b)=>a.seconds-b.seconds)[0]
        if(route&&s.phase==='撤离'){
          const points=graph.points(route)
          // Finish any offset local objective by physically returning to its anchor.
          points.unshift(vec(p))
          const trip=move(points,{frame})
          now(s,5.025)
          const ok=trip.ok&&p.out==='撤离'&&p.warp===initialWarp
          results.push({kind:'exit',seed:log.seed,actor:p.id,path:route.path,trip,ok,
            outcome:p.out??s.phase,source:log.kind,uid:j.uid})
          if(ok)seen.add('exit')
        }
      }
      break
    }
  })
  return results
}

export function rescues(graph,move,first,count){
  const results=[]
  for(let i=0;i<count&&results.filter(r=>r.ok).length<3;i++)seeded((first+i)>>>0,()=>{
    const s=create(roster(3,3),0)
    start(s)
    const team=s.ps.filter(p=>!p.h)
    const pairs=team.flatMap(p=>team.filter(q=>p!==q).map(q=>({p,q,route:graph.shortest(idOf(p),idOf(q))})))
    const choice=pairs.filter(r=>r.route&&r.route.edges.length).sort((a,b)=>a.route.seconds-b.route.seconds)[0]
    if(!choice)return
    const {p,q,route}=choice
    const initialWarp=p.warp,sealWarp=q.warp
    Object.assign(q,{seal:60,hits:1,rescue:0,immune:0})
    const trip=move(graph.points(route),{frame:(pos,dt)=>{
      if(!p.seal&&p.warp===initialWarp){p.x=pos.x;p.y=pos.y;p.z=pos.z}
      tick(s,dt)
    }})
    const arrived=p.warp===initialWarp&&interactionTarget(s,p)===q
    if(arrived){
      act(s,p,'use',true)
      for(let i=0;i<420&&q.seal;i++)tick(s,.025)
    }
    const ok=arrived&&q.warp===sealWarp+1&&p.saves===1&&q.immune>4.9
    results.push({kind:'rescue',seed:(first+i)>>>0,path:route.path,trip,arrived,ok,
      respawn:ok?idOf(q):null,credit:p.saves})
  })
  return results
}

// Charge trials use a fixture at the gate. They describe a discontinuous
// action, never a walkable edge. Report both configured and observed time.
export function gateTrials(seed){
  return seeded(seed,()=>{
    const rows=[]
    for(const left of [null,180,121,120,61,60]){
      for(const cargo of (left===null?[false,true]:[false])){
        for(const from of gates)for(const [i,to] of gates.entries()){
          if(from===to)continue
          const s=create(roster(1,1),0)
          start(s)
          const p=s.ps[1]
          if(left!==null){final(s);s.left=left}
          const warp=p.warp
          Object.assign(p,{x:from.x,y:from.y,z:from.z})
          if(cargo)s.jobs[0].owner=p.id
          const allowed=openGate(s,from)&&openGate(s,to)
          act(s,p,'jump',i)
          const charge=p.jump?.time??null
          let frames=0
          while(p.jump&&frames<220){tick(s,.025);frames++}
          const completed=p.warp===warp+1&&dist(p,to)<.1
          const nowOpen=openGate(s,from)&&openGate(s,to)
          rows.push({left,cargo,from:from.id,to:to.id,allowed,charge,elapsed:round(frames*.025),
            completed,nowOpen,cooldown:p.gateCd??0,valid:allowed===!!charge&&(!charge||charge===(cargo?5:3))})
        }
      }
    }
    return rows
  })
}

// A full turn-through for regression only. Runners use the game's bot mover
// with a script that picks solitary jobs; they cannot represent human play.
export function scrimmage(seed){
  return seeded(seed,()=>{
    const s=create(roster(0,3),3)
    for(const [i,p] of s.ps.entries()){p.ai=true;p.g=(seed+i)%5}
    start(s)
    const runners=s.ps.filter(p=>!p.h)
    let frames=0,firstCapture=null,firstTask=null
    const phases=[],heat=new Map()
    while(s.phase!=='结算'&&frames<30000){
      if(phases.at(-1)?.name!==s.phase)phases.push({name:s.phase,at:round(frames*.05)})
      for(const p of runners){
        if(p.seal||p.out||p.frozen)continue
        let target
        if(s.phase==='常规'){
          const free=s.jobs.filter(j=>j.need===1&&!j.owner)
          const nearest=free.sort((a,b)=>dist(p,a)-dist(p,b))[0]
          target=s.jobs.find(j=>j.owner===p.id)||nearest
          if(target){
            act(s,p,'track',target.uid)
            const ready=interactionTarget(s,p)
            if(ready?.code)act(s,p,'glyph',ready.code[Math.round(ready.progress*ready.code.length)])
            else if(ready)act(s,p,'use',true)
            else act(s,p,'use',false)
          }
        }else target=s.doors.slice().sort((a,b)=>dist(p,a)-dist(p,b))[0]
        if(target&&p.dest!==target){p.dest=target;p.path=null}
      }
      tick(s,.05)
      frames++
      if(s.red>0)firstCapture??=round(frames*.05)
      if(s.green>0)firstTask??=round(frames*.05)
      if(frames%20===0)for(const p of s.ps.filter(q=>!q.out)){
        const key=[Math.floor(p.x/50),Math.floor(p.z/50),Math.floor(p.y/20),p.h?'hunter':'runner'].join('/')
        heat.set(key,(heat.get(key)||0)+1)
      }
    }
    return {seed,source:'script',phases,seconds:round(frames*.05),firstCapture,firstTask,
      complete:s.phase==='结算',red:s.red,green:s.green,lead:s.lead??null,win:s.win??null,
      hunters:s.ps.filter(p=>p.h).map(p=>({g:p.g,hunts:p.hunts})),
      runners:runners.map(p=>({g:p.g,hits:p.hits,out:p.out??null})),heat:Object.fromEntries(heat)}
  })
}
