import {groupLogs} from './stats.mjs'
const {duels:D,groups,checks,step,seed,count,build,configId}=__RESULTS__
const timedRunes=configId.startsWith('s2-')
const cadence=timedRunes?'每 0.75 秒查看一次，单人每 1 秒、多人每 1.5 秒最多答对一题':'每 0.75 秒答对一题'
const slower=timedRunes?'单人开局改为每 2 秒查看一次，多人开局改为每 3 秒查看一次。多人局只剩一名逃者时仍每 3 秒查看一次。':'将每题用时从 0.75 秒延长到 1.50 秒。'
const $=id=>document.getElementById(id)
const pct=x=>x==null?'—':(100*x).toFixed(1)+'%'
const ratio=(n,d)=>d?pct(n/d):'—'
const time=x=>x==null?'—':(Math.round(x*100)/100).toFixed(2)+' 秒'
const minute=x=>x==null?'—':Math.floor(Math.round(x)/60)+' 分 '+Math.round(x)%60+' 秒'
const table=(headers,rows)=>'<div class="tbl"><table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
 rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const title=(s,desc)=>'<h2>'+s+'</h2><p>'+desc+'</p>'
const holds=checks.find(x=>x.batch==='holdout'&&x.label==='1v3'),hard=checks.find(x=>x.batch==='hard'&&x.label==='1v3')
const initial=checks.filter(x=>x.batch==='initial')
const largeTeam=initial.find(x=>x.label==='3v3')
const slow=checks.filter(c=>['slow','hardSlow'].includes(c.batch))
const soloHard=checks.find(x=>x.batch==='hard'&&x.label==='1v1')
const trialName=c=>c.label+' · '+({initial:'首轮',holdout:'复测',hard:'困难',slow:'慢自救',hardSlow:'困难慢自救'})[c.batch]
const rates=c=>[ratio(c.oldWins,c.n-c.oldDraws),ratio(c.nearWins,c.n-c.nearDraws)]
const n=checks.reduce((a,b)=>a+2*b.n,0)
const stats=rows=>table(['抓 v 逃','逃跑胜 / 有胜负','逃跑胜率','95% 区间','个人撤离率','首遇','首抓','追逐段','整局'],
 rows.map(g=>[g.label,g.wins+' / '+g.decisive,pct(g.winRate),g.interval?g.interval.map(pct).join(' – '):'—',pct(g.escapeRate),time(g.firstEncounter),time(g.firstCapture),time(g.chaseDuration),minute(g.duration)]))
const band=({label,n,oldWins:a,nearWins:b,oldDraws,nearDraws})=>{
 const x=n-oldDraws,y=n-nearDraws
 const from=x?100*a/x:0,to=y?100*b/y:0
 return `<div class="line"><strong>${label}</strong><div class="scale" title="随机巡逻 ${a}/${x}，近门防守 ${b}/${y}">
 <span style="left:${Math.min(from,to)}%;width:${Math.abs(to-from)}%"></span>
 <i style="left:${from}%"></i><em style="left:${to}%"></em></div>
 <strong>${pct(groups.find(g=>g.label===label).winRate)}</strong></div>`
}
$('overview').innerHTML=`<section>
 <div class="summary">1 抓 3 逃复测中，逃跑方胜率从 ${pct(holds.oldWins/holds.n)} 降到 <b>${pct(holds.nearWins/holds.n)}</b></div>
 <p>${holds.n} 组新种子，每组只改变墨卫的出口巡逻方式。无人撤离也从 ${holds.oldWipes} 局增加到 ${holds.nearWipes} 局。以下为本机脚本结果，真人对抗仍需单独验证。</p>
 <div class="layout"><div>
 <div class="legend"><b>首轮逃跑胜率 · 每组 ${count} 对</b><span>○ 随机巡逻</span><span class="red">● 近门防守</span><span>右列为试玩版</span></div>
 ${initial.map(band).join('')}<div class="axis"><span>0%</span><span>50%</span><span>100%</span></div></div>
 <div class="paper"><h3>哪些墨卫会守近门</h3>
 <p>1 抓 3 逃和困难 1 抓 1 逃中，墨卫等灵门公开后再守近门。正在追人时继续追人。普通单人局和其他阵容沿用原巡逻方式。</p>
 <p>在 3 抓 3 逃中，全员守近门让逃跑方只赢了 ${largeTeam.nearWins} / ${count} 局。多名墨卫也可能挤在同一扇门。</p></div></div>
 </section>
 <section>${title('当前方案的首轮表现','每种阵容取 '+count+' 局。时间均为中位数，首遇和首抓只计实际发生的局。追逐段只统计抓捕者触发近身加成的连续时间。')}
 ${stats(groups)}
 <p class="note">区间为独立种子下的 Wilson 估计，只描述脚本的抽样波动。首轮样本参与了方案选择，请结合下面的独立复测解读。</p>
 </section>
 <section>${title('墨卫改守近门的代价','下表均为相同随机种子的一对对局。团灭按无人成功撤离统计，包括超时。')}
 ${table(['阵容','配对数','逃跑胜局 · 随机 → 近门','改为抓捕胜','改为逃跑胜','无人撤离 · 随机 → 近门'],
 checks.filter(c=>!['slow','hardSlow'].includes(c.batch)).map(c=>[trialName(c),c.n,c.oldWins+' → '+c.nearWins,c.toHunter,c.toRunner,c.oldWipes+' → '+c.nearWipes]))}
 <aside>困难单人局共 ${soloHard.n} 对，逃跑方胜率从 ${rates(soloHard)[0]} 变为 ${rates(soloHard)[1]}。正常难度的单人局保留原巡逻方式，给新玩家多一点空间。两档难度都保留逃跑方领先时的 5 秒出口情报优势。</aside></section>
 <section>${title(timedRunes?'漏答符文对胜率的影响':'如果自救慢一倍','默认自救时'+cadence+'。慢速组'+slower+'表中为逃跑方胜率，计算时排除平局。慢速复跑和原样本共享开局。')}
 ${table(['阵容','每档配对数','随机巡逻 · 快 → 慢','近门防守 · 快 → 慢','慢速无人撤离 · 随机 → 近门'],
 slow.map(c=>{
  const before=rates(c.options.hard?soloHard:initial.find(x=>x.label===c.label)),after=rates(c)
  return [c.label+(c.options.hard?' · 困难':''),c.n,before[0]+' → '+after[0],before[1]+' → '+after[1],c.oldWipes+' → '+c.nearWipes]
 }))}
 <p class="note">两组采用相同的封印与救援规则。脚本只要作答就会答对，没有模拟错按加时或队友协救。</p>
 </section>
 <section>${title('比赛在哪个环节发生变化','常规阶段恰好持平或最终平局时，不计入翻盘率。半数撤离的胜方由常规领先方决定。')}
 ${table(['阵容','没有追逐','没有抓捕','追逐转抓捕','恰半撤离','翻盘 / 有领先方','翻盘率'],
 groups.map(g=>[g.label,g.noEncounter,g.noCapture,ratio(g.converted,g.chases),g.half,g.comebacks+' / '+g.leadGames,ratio(g.comebacks,g.leadGames)]))}
 <aside>共执行 ${n.toLocaleString()} 局。墨卫用游戏内 AI，逃跑者沿路网分工、选择最近的门，默认自救时${cadence}。逃跑脚本没有主动绕人、角色碰撞、队友救援、瞬移或金属弹射。每步推进 ${step} 秒。每对对局共享开局，不能当两份独立样本。</aside>
 </section>`
$('version').textContent='徽墨计划　·　'+build+'　/　'+configId+'　·　起始种子 '+seed+'　·　复测 '+holds.first+'　·　困难 '+hard.first
for(const tab of document.querySelectorAll('nav button')){
 tab.onclick=()=>{for(const b of document.querySelectorAll('nav button')){
  $(b.dataset.page).hidden=tab!==b
  b.setAttribute('aria-pressed',tab===b)
 }}
}
let distance=18,condition=0
const buttons=(id,options,selected,apply)=>{
 $(id).replaceChildren(...options.map((x,i)=>{
  const b=document.createElement('button')
  b.textContent=x;b.setAttribute('aria-pressed',i===selected)
  b.onclick=()=>{apply(i);render()}
  return b
 }))
}
function render(){
 buttons('distance',D.gaps.map(x=>'起距 '+x+' 米'),D.gaps.indexOf(distance),i=>distance=D.gaps[i])
 buttons('condition',['当前规则','仅逃方御金慢 0.05 秒','实验 · 仅御金追方弹射加速'],condition,i=>condition=i)
 const at=list=>list.filter(x=>x.gap===distance)
 const data=at(D.pairs)
 const compare=at([[],D.laterLaunch,D.metalBonus][condition])
 const pick=(h,r)=>[...compare,...data].find(x=>x.hunter===h&&x.runner===r)
 const secs=x=>x==null?'—':(Math.round(x*100)/100).toFixed(2)
 const line=(h,r)=>{
  const t=pick(h,r).caught
  return `<td data-hot="${!t?0:t<=2?3:t<=4?2:1}" title="${h} 追 ${r}">${secs(t)}</td>`
 }
 $('grid').innerHTML='<table class="matrix"><thead><tr><th>抓 ＼ 逃</th>'+D.gifts.map(g=>'<th>'+g+'</th>').join('')+'</tr></thead><tbody>'+
 D.gifts.map(h=>'<tr><th>'+h+'</th>'+D.gifts.map(r=>line(h,r)).join('')+'</tr>').join('')+'</tbody></table>'
 const control=at(D.controls)[0],hits=a=>a.filter(x=>x.caught!=null).length
 const gold=data.filter(x=>x.runner==='御金')
 $('notes').innerHTML=`<h3>${distance} 米起距的对照</h3>
 <p>双方只冲刺时，${control.runOnly.caught?secs(control.runOnly.caught)+' 秒后命中':'观察期内未命中'}。</p>
 <p>御金逃方把弹射间隔从 0.50 秒放宽到 0.55 秒，能追上的脚本由 ${hits(gold)} 种变为 ${hits(at(D.laterLaunch))} 种。</p>
 <p>如果御金抓捕者的弹射也获得追逐加成，能追上的天赋由 ${hits(data.filter(x=>x.hunter==='御金'))} 种变为 ${hits(at(D.metalBonus))} 种。此实验只在模拟中启用。</p>`
}
render()
function practiceTable(attempts){
 if(!attempts.length)return ''
 const team=indices=>indices.map(i=>D.gifts[i]).join('、')
 return `<details><summary>按开局种子查看 ${attempts.length} 次尝试</summary>
 <p>使用相同种子、阵容与难度可对照练习。每次重玩单独计局，重复开局的结果可能相关。提前结束或不完整的记录只列出已观察到的进度。</p>
 ${table(['开局种子','抓方天赋','逃方天赋','胜方或状态','首抓','任务分','撤离人数','时长'],
 attempts.map(a=>[a.seed,team(a.hunters),team(a.runners),a.result,time(a.firstCapture),a.taskPoints,a.escaped,minute(a.duration)]))}
 </details>`
}
$('upload').onchange=async e=>{
 let rejected=0
 const rows=[]
 for(const file of e.target.files){
  try{
   if(file.size>12e6)throw Error()
   const batch=JSON.parse(await file.text())
   if(!Array.isArray(batch)||batch.length>500||!batch.length)throw Error()
   rows.push(...batch)
  }catch{rejected++}
 }
 const {groups,invalid,duplicates,conflicts}=groupLogs(rows)
 $('message').textContent=`共 ${groups.length} 组　忽略 ${duplicates} 条重复、${conflicts} 组冲突、${invalid} 条无效记录和 ${rejected} 个无法读取的文件。`
 $('results').innerHTML=groups.map(g=>`<section>
 <h3>${g.label}</h3>
 <p>纳入 ${g.completed} 局，含平局 ${g.draws} 局。另有提前结束 ${g.aborted} 局，记录不完整 ${g.partial} 局，断线完成 ${g.disconnected} 局。</p>
 ${practiceTable(g.attempts)}
 ${stats([{...g,label:'本组'}])}
 <p>无人撤离 ${g.noEscape} 局（${ratio(g.noEscape,g.completed)}），全员撤离 ${g.allEscape} 局（${ratio(g.allEscape,g.completed)}）。无人撤离包含超时。恰好半数撤离 ${g.half} 局。</p>
 <p>未发生追逐 ${g.noEncounter} 局，未发生抓捕 ${g.noCapture} 局。翻盘 ${g.comebacks} / ${g.leadGames} 局。追逐明细截断的 ${g.truncated} 局不参与分段时长统计。</p>
 ${table(['阵营',...D.gifts],['hunter','runner'].map(t=>[t==='hunter'?'抓捕':'逃跑',...g.talents.filter(a=>a.team===t).map(a=>a.n?a.wins+' / '+a.n:'—')]))}
 <p class="note">按天赋显示本方胜局 / 选用该天赋的非平局数。同队多人同天赋只算一局。重复玩家可能使区间偏窄，少量对局只适合发现问题。</p>
 </section>`).join('')
}
