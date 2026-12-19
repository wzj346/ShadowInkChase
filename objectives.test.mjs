import assert from 'node:assert/strict'
import {test} from 'node:test'
import {act,create,dist,final,gates,openGate,spots,start,tick} from './js/match.js'
import {sea} from './js/frontier.js'

function withRandom(random,run){
 const old=Math.random
 try{Math.random=random;run()}finally{Math.random=old}
}
const user=i=>({id:'u'+i,name:'u'+i})
function fixture(){
 const s=create([user(0),user(1),{...user(2),h:true}],0)
 s.phase='常规';s.left=600
 s.ps.forEach((p,i)=>Object.assign(p,{x:[30,80,-60][i],y:43,z:0}))
 return s
}
function addJob(s,x,extra={}){
 const j={uid:++s.uid,x,y:43,z:0,kind:2,need:1,seconds:1,points:10,progress:0,idle:0,...extra}
 s.jobs.push(j)
 return j
}

test('每个合法出口组合都可抽到，抓捕领先两门，持平与逃跑领先三门',()=>{
 const land=spots.filter(a=>a.y>=sea)
 const key=xs=>xs.map(a=>a.id).sort().join(',')
 const valid={2:new Set(),3:new Set()}
 for(const [i,a] of land.entries())for(const [j,b] of land.entries()){
  if(i>=j||dist(a,b)<=245)continue
  valid[2].add(key([a,b]))
  for(const c of land.slice(j+1))if(dist(a,c)>245&&dist(b,c)>245)valid[3].add(key([a,b,c]))
 }
 assert.deepEqual([valid[2].size,valid[3].size],[923,11590])
 // The expanded world now offers valid triples near the ferry.
 assert.ok([...valid[3]].some(k=>k.split(',').includes('ferry')))
 for(const [red,green,n,lead] of [[1,0,2,'抓捕方'],[0,0,3,'持平'],[0,1,3,'逃跑方']]){
  const seen=new Set(),count=valid[n].size
  for(let i=0;i<count;i++)withRandom(()=>(i+.5)/count,()=>{
   const s=fixture()
   s.red=red;s.green=green;final(s)
   assert.equal(s.lead,lead)
   assert.equal(s.doors.length,n)
   assert.ok(valid[n].has(key(s.doors)),key(s.doors))
   seen.add(key(s.doors))
   assert.ok(gates.every(g=>openGate(s,g)))
   s.left=120;assert.equal(gates.filter(g=>openGate(s,g)).length,2)
   s.left=60;assert.ok(gates.every(g=>!openGate(s,g)))
  })
  assert.deepEqual(seen,valid[n])
 }
})

test('开局与多次补发保留固定地点、单人任务和数量，起点与后续点位不冲突',()=>{
 let seed=20261219
 const fixed={1:'coral',2:'snow',30:'aurora',31:'palace'}
 const kinds=new Set()
 withRandom(()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32),()=>{
  for(const n of [1,2,3,9])for(let run=0;run<100;run++){
   const s=create(Array.from({length:n},(_,i)=>user(i)),n===9?3:1)
   start(s)
   for(let round=0;round<4;round++){
    assert.equal(s.jobs.length,n+2)
    assert.ok(s.jobs.some(j=>j.need===1))
    const used=[]
    for(const j of s.jobs){
     kinds.add(j.kind)
     assert.ok(j.need>=1&&j.need<=n)
     if(fixed[j.kind])assert.equal(j.id,fixed[j.kind])
     if(j.kind===34)assert.deepEqual(j.route.map(a=>a.id),['snow','temple','sword'])
     if(j.cargo)assert.ok(gates.every(g=>dist(j.to,g)>=[80,150,250][(j.seconds-2)/2]))
     for(const point of [j,...(j.route||[]),...(j.cargo?[j.to]:[])]){
      if(n<9)assert.ok(s.zone.includes(point.id),'超出本局活动区 '+point.id)
      assert.ok(used.every(a=>dist(a,point)>0),'重复点位 '+point.name)
      used.push(point)
     }
     j.idle=180
    }
    tick(s,.05)
   }
  }
 })
 assert.equal(kinds.size,36)
})

test('优先追踪，其次最近，按住时不被切换追踪或另一个更近的光圈抢走',()=>{
 const s=fixture(),[p]=s.ps
 const a=addJob(s,30),b=addJob(s,34)
 act(s,p,'track',b.uid)
 act(s,p,'use',true);tick(s,.1)
 assert.deepEqual([a.progress,b.progress],[0,.1])
 act(s,p,'track',a.uid);act(s,p,'skill')
 // 备用主机只能拿到 JSON 快照，不能依赖原来的对象引用。
 const copy=JSON.parse(JSON.stringify(s))
 tick(copy,.1)
 assert.deepEqual(copy.jobs.map(j=>j.progress),[0,.2])
 p.x=28;tick(s,.1)
 assert.deepEqual([a.progress,b.progress],[.1,.1])
 act(s,p,'use',false)
 p.x=33
 act(s,p,'track',b.uid);act(s,p,'use',true);tick(s,.1)
 assert.deepEqual([a.progress,b.progress],[.1,.2])
 act(s,p,'use',false);act(s,p,'track',addJob(s,200).uid)
 act(s,p,'use',true);tick(s,.1)
 assert.equal(a.progress,.1)
 assert.ok(b.progress>.29)
})

test('同点按 E 只完成一项，长按不连做，暂停时松开仍能停止',()=>{
 const s=fixture(),[p]=s.ps
 const a=addJob(s,30),b=addJob(s,30)
 act(s,p,'use',true);tick(s,.5)
 assert.deepEqual([a.progress,b.progress],[.5,0])
 s.pause=1;act(s,p,'use',false);s.pause=0;tick(s,.1)
 assert.equal(a.progress,.5)
 act(s,p,'use',true);tick(s,.5);tick(s,.25)
 assert.equal(s.green,10);assert.equal(p.score,10)
 assert.equal(b.progress,0)
})

test('数字只交给一个谜题，按住 E 时不能同时解另一项，旁观者不分走奖励',()=>{
 const s=fixture(),[p,q]=s.ps
 q.x=30
 const a=addJob(s,30,{kind:6,code:'12'}),b=addJob(s,30,{kind:7,code:'12'}),c=addJob(s,31)
 act(s,p,'track',b.uid);act(s,p,'glyph',1)
 assert.deepEqual([a.progress,b.progress],[0,.5])
 act(s,p,'track',c.uid);act(s,p,'use',true)
 act(s,p,'track',b.uid);act(s,p,'glyph',2);tick(s,.1)
 assert.deepEqual([b.progress,c.progress],[.5,.1])
 act(s,p,'use',false);act(s,p,'glyph',2);tick(s,.1)
 assert.equal(s.green,10);assert.equal(p.score,10);assert.equal(q.score,0)
})

test('两人可协作同一任务，抓捕只中断参与任务，复活后不残留按键',()=>{
 const s=fixture(),[p,q,h]=s.ps
 q.x=30
 const a=addJob(s,30,{need:2,kind:19}),b=addJob(s,30,{progress:.25})
 for(const x of [p,q]){act(s,x,'track',a.uid);act(s,x,'use',true)}
 tick(s,.5);assert.equal(a.progress,.5);assert.equal(b.progress,.25)
 h.x=30;tick(s,.05)
 assert.equal(p.seal,60);assert.equal(a.progress,.25);assert.equal(b.progress,.25)
 p.seal=.01;tick(s,.05)
 assert.ok(!p.use&&!p.useTarget)
 Object.assign(p,{x:30,y:43,z:0})
 act(s,p,'use',true);tick(s,.75)
 assert.equal(s.green,10);assert.equal(p.score,5);assert.equal(q.score,5)
})

test('运输优先交付，不能代交或同时做另一项任务',()=>{
 const s=fixture(),[p,q]=s.ps
 const a=addJob(s,30,{kind:12,cargo:true,to:{x:80,y:43,z:0}})
 const b=addJob(s,80)
 act(s,p,'use',true);tick(s,.05);act(s,p,'use',false)
 assert.equal(a.owner,p.id)
 act(s,q,'use',true);tick(s,.1);act(s,q,'use',false)
 assert.deepEqual([a.progress,b.progress],[0,.1])
 p.x=80;act(s,p,'track',b.uid);act(s,p,'use',true);tick(s,1)
 assert.equal(s.green,10);assert.equal(p.score,10);assert.equal(b.progress,.1)
})

test('救援与任务重叠时，按一次 E 只救助一人',()=>{
 const s=fixture(),[p,q]=s.ps
 Object.assign(q,{x:30,seal:60,hits:1,rescue:0})
 const job=addJob(s,30)
 act(s,p,'use',true);tick(s,.5)
 assert.equal(q.rescue,.05);assert.equal(job.progress,0)
})

test('携宝者被抓后物品回到原处，队友可以重新取件',()=>{
 const s=fixture(),[p,q,h]=s.ps
 const a=addJob(s,30,{kind:12,cargo:true,origin:{x:30,y:43,z:0},to:{x:100,y:43,z:0}})
 act(s,p,'use',true);tick(s,.05)
 assert.equal(a.owner,p.id)
 p.x=h.x=55;tick(s,.05)
 assert.ok(p.seal);assert.ok(!p.use&&!p.useTarget)
 assert.equal(a.owner,null);assert.equal(a.x,30)
 q.x=30;act(s,q,'use',true);tick(s,.05)
 assert.equal(a.owner,q.id)
})

test('转身、定身和离线不会把旧按键带到别的任务',()=>{
 const s=fixture(),[p]=s.ps
 const a=addJob(s,30,{kind:4,z:3}),b=addJob(s,30)
 act(s,p,'track',a.uid);act(s,p,'track',999)
 act(s,p,'use',true);tick(s,.1)
 p.dir.z=-1;tick(s,.1)
 assert.deepEqual([a.progress,b.progress],[.1,0])
 p.dir.z=1
 for(const flag of ['frozen','away']){
  p[flag]=flag==='frozen'?1:Date.now()
  tick(s,.05);p[flag]=0;tick(s,.05)
  assert.ok(!p.use&&!p.useTarget)
  assert.deepEqual([a.progress,b.progress],[.1,0])
  act(s,p,'use',true)
 }
})
