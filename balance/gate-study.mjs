// Design-only geometry and timing probes. No changes to game state on disk.
// Run directly with Node. The client does not import this module.
import assert from 'node:assert/strict'
import {inspectWorld} from '../tools/level-world.mjs'
import {create,spots,tick,warp,dist} from '../js/match.js'
import {ground,decks,v,obstacles,rooftops,heightAt} from '../js/terrain.js'
import {routeDistance} from '../js/runner-motion.js'
import {sea} from '../js/frontier.js'
import {FAST_SPEED} from '../js/speed.js'

await inspectWorld()
const land=spots.filter(q=>q.y>=sea)
const deck=q=>decks.find(a=>a.id===q.id)
const round=x=>Math.round(x*100)/100
function candidate(q,i,rim){
 const d=deck(q),t=i*Math.PI/8,x=Math.cos(t),z=Math.sin(t)
 const o=rim?d.p.clone().add(v(-(d.r-5)*x,0,-(d.r-5)*z)):v(q.x,q.y,q.z)
 const at=(u,w)=>o.clone().add(v(w*x-u*z,0,w*z+u*x))
 // Test the front rectangle in local tangent/normal axes. Inflate obstacles
 // by the collision margin of an ordinary actor. Roof and floor grid: 1 m.
 for(const c of obstacles){
  if(c.base>=o.y+4||c.top<=o.y+.05)continue
  const a=(c.x-o.x)*z-(c.z-o.z)*x,b=(c.x-o.x)*x+(c.z-o.z)*z
  if(Math.abs(a)<11+c.r+.31&&Math.abs(b-6)<6+c.r+.31)return
 }
 for(let u=-11;u<=11;u++)for(let w=0;w<=12;w++){
  const p=at(u,w),g=ground(p,1,.3)
  if(!g||g.s.id!==q.id||Math.abs(g.y-q.y)>.05)return
  for(const roof of rooftops){
   const y=heightAt(roof,p.x,p.z)
   if(y!=null&&y>p.y&&y<p.y+4)return
  }
 }
 // Tie-break by approximate distance to the nearest bridge lip.
 let gap=Infinity
 for(const n of d.links){
  const u=n.p.clone().sub(d.p).setY(0).normalize().multiplyScalar(d.r)
  gap=Math.min(gap,Math.hypot(o.x-u.x-d.p.x,o.z-u.z-d.p.z))
 }
 return {id:q.id,name:q.name,o,i,gap,pads:[at(-8,2),at(8,2)]}
}
const orientations=(q,rim)=>Array.from({length:16},(_,i)=>candidate(q,i,rim)).filter(Boolean).sort((a,b)=>b.gap-a.gap)
const oldBlocked=land.filter(q=>!orientations(q,false).length).map(q=>q.name)
const tried=land.map(q=>orientations(q,true)),sites=tried.map(a=>a[0])
assert.ok(sites.every(Boolean))
const times=land.map(q=>sites.map(s=>Math.min(...s.pads.map(a=>routeDistance({...q,g:0},a)))/FAST_SPEED))
function sets(points){
 const count=[0,0,0,0,0],coverage=count.slice()
 // Optional stress test: can a sprinter from each of the 45 reference
 // locations reach one gate in 75s and a different one within 105s?
 function visit(selected){
  const n=selected.length
  if(n>=2){
   count[n]++
   if(times.every(row=>{
    let first=Infinity,second=Infinity
    for(const i of selected){
     const t=row[i]
     if(t<first){second=first;first=t}else if(t<second)second=t
    }
    return first<=75&&second<=105
   }))coverage[n]++
  }
  if(n===4)return
  for(let i=n?selected.at(-1)+1:0;i<points.length;i++)
   if(selected.every(k=>dist(points[i],points[k])>245))visit([...selected,i])
 }
 visit([])
 return {counts:count.slice(2),...(points===land?{}:{coverage:coverage.slice(2)})}
}
// Existing rules only. A residual cooldown represents a hypothetical cost
// of striking a decoy. No decoy, wall or new talent is installed here.
function timing(guards,delay=0,cool=0,two=false){
 const door=land.find(q=>q.id==='rain')
 const s=create(Array.from({length:guards+3},(_,i)=>({id:'s'+i,h:i<guards})),0)
 Object.assign(s,{phase:'撤离',doors:[door],left:180,radius:6,lead:'持平'})
 const runners=s.ps.slice(guards)
 for(const p of s.ps)warp(p,door)
 for(const p of s.ps.slice(0,guards))p.cd=cool
 if(delay||two)warp(runners[2],{...door,x:door.x+50})
 for(let i=0;i<240;i++){
  if(!two&&i===delay&&delay)warp(runners[2],door)
  tick(s,.025)
 }
 return {guards,late:delay*.025,cool,atDoor:two?2:3,escaped:runners.filter(p=>p.out==='撤离').length,
  eliminated:runners.filter(p=>p.out==='淘汰').length}
}
const sync=[timing(1),timing(1,1),timing(1,2),timing(2),timing(3)]
const decoy=[5,4.975,.4].map(cd=>timing(1,0,cd,true))
assert.deepEqual(sync.map(q=>q.escaped),[2,2,1,1,0])
assert.deepEqual(decoy.map(q=>q.escaped),[2,1,1])
console.log(JSON.stringify({land:land.length,obstacles:obstacles.length,roofs:rooftops.length,oldBlocked,
 minRimOptions:Math.min(...tried.map(a=>a.length)),minBridgeGap:round(Math.min(...sites.map(q=>q.gap))),
 old:sets(land),rim:sets(sites.map(q=>q.o)),sync,decoy,
 sites:sites.map(q=>[q.name,q.i*22.5,round(q.o.x),round(q.o.z),round(q.gap)])},null,2))
