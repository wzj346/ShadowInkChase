// Off-line, voluntary observation sheets. Never read storage, contact a server,
// or attach observation data to a running room.
import {gifts} from '../js/match.js'
import {decks} from '../js/terrain.js'
import {seeded} from './level-world.mjs'

const codes='ABCDEF'.split('')
const areas=new Set(decks.map(d=>d.id))
const time=t=>Number.isFinite(t)&&t>=0
const allowedId=s=>typeof s==='string'&&/^[a-z0-9_-][a-z0-9._-]{0,79}$/i.test(s)
const wins=['抓捕方','逃跑方','平局']
const tally=(obj,key,delta=1)=>{obj[key]=(obj[key]??0)+delta}

export function schedule(seed){
  return seeded(seed,()=>{
    const roster=codes.slice()
    for(let i=roster.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[roster[i],roster[j]]=[roster[j],roster[i]]
    }
    return Array.from({length:6},(_,round)=>{
      const pair=Math.floor(round/2)
      const slots=roster.map((code,i)=>({
        code,team:((i+6-pair)%6<3)===(round%2===0)?'hunter':'runner',
        talent:gifts[(i+round)%5],latencyMs:null,readability:null,counterplay:null,replay:null
      }))
      const host=roster[[0,1,4,5,2,3][round]]
      return {round:round+1,host,slots,source:'human',reviewed:false,matchId:null,
        build:null,configId:null,seed:null,hasAI:false,disconnected:false,status:'pending',
        duration:null,win:null,firstEncounter:null,firstCapture:null,observations:[]}
    })
  })
}

function validate(row){
  if(row?.source!=='human'||row.reviewed!==true)return 'unreviewed'
  if(!allowedId(row.matchId)||!allowedId(row.build)||!allowedId(row.configId))return 'identity'
  if(row.status!=='complete'||row.disconnected!==false||row.hasAI!==false)return 'ineligible'
  if(!wins.includes(row.win)||!time(row.duration)||!row.duration)return 'incomplete'
  if(row.seed!==null&&(!Number.isSafeInteger(row.seed)||row.seed<0))return 'seed'
  for(const t of [row.firstEncounter,row.firstCapture])if(t!==null&&(!time(t)||t>row.duration))return 'clock'
  if(!Array.isArray(row.slots)||row.slots.length!==6||!codes.includes(row.host))return 'lineup'
  if(!codes.every(c=>row.slots.some(s=>s?.code===c))||
    row.slots.filter(p=>p.team==='hunter').length!==3||row.slots.filter(p=>p.team==='runner').length!==3)return 'lineup'
  for(const player of row.slots){
    if(!gifts.includes(player.talent))return 'talent'
    if(player.latencyMs!==null&&!time(player.latencyMs))return 'latency'
    for(const rating of [player.readability,player.counterplay,player.replay]){
      if(rating!==null&&(!Number.isInteger(rating)||rating<1||rating>5))return 'rating'
    }
  }
  if(!Array.isArray(row.observations))return 'observations'
  const last=new Map()
  for(const event of row.observations){
    if(!event||!areas.has(event.area)||!codes.includes(event.code)||!time(event.at)||event.at>row.duration||
      event.at<(last.get(event.code)??0)||!['enter','leave','encounter','stuck','camera','fall'].includes(event.kind))return 'observations'
    last.set(event.code,event.at)
  }
  return null
}

// Optional cross-check of the anonymous host export. No ID, name, event body
// or exact path from a record is copied out to the derived aggregate.
function verified(row,logs){
  const matches=logs.filter(l=>l?.matchId===row.matchId)
  if(matches.length!==1)return false
  const [log]=matches
  return log.schemaVersion===1&&log.status==='complete'&&log.hasAI===false&&log.disconnected===false&&
    log.hunters===3&&log.runners===3&&log.build===row.build&&log.configId===row.configId&&log.win===row.win&&
    log.seed===row.seed&&Math.abs(log.duration-row.duration)<.1&&
    Array.isArray(log.slots)&&log.slots.length===6&&log.slots.every(s=>s?.ai===false)&&
    ['runner','hunter'].every(team=>{
      const actual=log.slots.filter(p=>p.team===team).map(p=>p.talent)
      const reported=row.slots.filter(p=>p.team===team).map(p=>gifts.indexOf(p.talent))
      return actual.every(Number.isInteger)&&actual.sort().join(',')===reported.sort().join(',')
    })
}

function wilson(w,n){
  if(!n)return null
  const p=w/n,z=1.96,k=z*z/n
  const m=(p+k/2)/(1+k),a=z*Math.sqrt(p*(1-p)/n+k/(4*n))/(1+k)
  return [Math.max(0,m-a),Math.min(1,m+a)].map(n=>+n.toFixed(4))
}

export function humanReport(records,logs=null){
  if(!Array.isArray(records)||logs!==null&&!Array.isArray(logs))throw new Error('Expected JSON arrays')
  const groups=new Map(),rejected={},seen=new Map()
  for(const row of records){
    if(allowedId(row?.matchId))seen.set(row.matchId,(seen.get(row.matchId)??0)+1)
  }
  let accepted=0
  for(const row of records){
    const reason=validate(row)||(seen.get(row.matchId)>1?'duplicate':logs&&!verified(row,logs)?'mismatch':null)
    if(reason){tally(rejected,reason);continue}
    accepted++
    const k=row.build+'/'+row.configId
    if(!groups.has(k))groups.set(k,{group:k,games:0,wins:{抓捕方:0,逃跑方:0,平局:0},ratings:{},
      teams:{},areas:{},legs:{},firstEncounter:[],firstCapture:[]})
    const g=groups.get(k)
    g.games++
    tally(g.wins,row.win)
    for(const key of ['firstEncounter','firstCapture'])if(row[key]!==null)g[key].push(row[key])
    for(const player of row.slots){
      const role=player.team+'/'+player.talent
      tally(g.teams,role)
      for(const key of ['readability','counterplay','replay']){
        if(player[key]===null)continue
        const bin=g.ratings[role+'/'+key]??={n:0,total:0}
        bin.n++;bin.total+=player[key]
      }
    }
    const active=new Map(),previous=new Map()
    for(const {area,code,at,kind} of row.observations){
      const player=row.slots.find(s=>s.code===code)
      const role=player.team+'/'+player.talent
      const region=g.areas[area+'/'+role]??={observedSeconds:0,closedVisits:0}
      tally(region,kind)
      if(kind==='enter'){
        const from=previous.get(code)
        if(from&&from!==area)tally(g.legs,role+'/'+from+'>'+area)
        previous.set(code,area)
        active.set(code,{area,at})
      }
      if(kind==='leave'&&active.get(code)?.area===area){
        region.observedSeconds+=at-active.get(code).at
        region.closedVisits++
        active.delete(code)
      }
    }
  }
  for(const g of groups.values()){
    const decisive=g.games-g.wins.平局
    g.runnerShare=decisive?g.wins.逃跑方/decisive:null
    g.decisive=decisive
    g.wilson95=wilson(g.wins.逃跑方,decisive)
  }
  return {source:logs?'matched-host-log':'manual',status:accepted?'探索性样本':'未测',accepted,rejected,groups:[...groups.values()]}
}
