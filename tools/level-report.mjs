// A self-contained, local-only map. All user-supplied observations stay out of
// this HTML; only source topology and generated synthetic trials are embedded.
const cards={
  home:'沿庭院环线确认入口、井口及上层屋檐，核对落点楼层。',
  town:'查看水巷和灯渡交界，检查屋檐下的狭窄通道。',
  bamboo:'比较竹叶轮廓、实体树干和直线视野。',
  ruin:'检查石阵间隙、柱脚碰撞与可穿行空间。',
  maple:'检查坡道、枫叶遮挡与渡口绕行。',
  snow:'比较斜坡支撑与远处雪线，检查下坡制动。',
  temple:'核对高台、跨层视线和镜月湾的特殊入口。',
  steps:'逐段检查台阶及弹莲起跳，区分踏面与装饰。',
  star:'比较观星台崖边支撑与远处装饰的轮廓。',
  pool:'检查水幕后的桥头和洞口视线。',
  reef:'核对浅滩支撑、晶体碰撞与入水位置。',
  lotusLake:'验证踏莲起跳、落点与湖岸的返回路线。',
  mirror:'检查倒影与入口是否混淆，复核天宫入口。',
  under:'对照月门浮岛和反向支撑，检查上下层定位。',
  aurora:'核对远地标、长途暴露与至候选出口的时间。'
}

export function page({world,edges,probes,exits,summary,script}){
  const {grid,...map}=world
  const local={map,edges,probes,short:exits.filter(e=>e.replay!==null&&e.replay<30),summary,cards,
    heat:script.map(r=>r.heat)}
  return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<title>山海路径核验</title><style>'+style+'</style>'+layout+
    '<script>('+client.toString()+')('+JSON.stringify(local).replaceAll('<','\\u003c')+')</script></html>'
}

const style=[
  '*{box-sizing:border-box}body{margin:0;background:#f6f3e9;color:#243a37;font:15px/1.55 system-ui,sans-serif}',
  'main{max-width:1440px;margin:auto;padding:22px}h1,h2{font-family:serif;margin:.3em 0}h1{letter-spacing:4px}h2{font-size:21px}',
  'header{border-bottom:2px solid #355e53;margin-bottom:18px}small,p{color:#52645e}section,aside{background:#fffdf6;border:1px solid #d4d5c7;padding:14px}',
  '.grid{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(270px,1fr);gap:14px;margin-bottom:14px}',
  'select,label{font:inherit;display:inline-block;margin:4px 9px 6px 0}select{padding:5px;border:1px solid #a4b5a9;border-radius:4px;background:white;color:inherit}',
  'a{color:#246558}svg{display:block;width:100%;background:#e6efeb;margin:8px auto}svg text{font-family:system-ui,sans-serif;fill:#183a34}',
  'table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}th,td{text-align:left;border-bottom:1px solid #e7e6dc;padding:6px 3px}',
  '.warn{color:#9f4029;font-weight:600}.scroll{max-height:370px;overflow:auto}thead{position:sticky;top:0;background:#f8f4e8}',
  '#facts{font-size:16px}#profile{height:110px}#stats{margin:12px 0;font-weight:600}#info{min-height:3em}',
  '@media(max-width:800px){main{padding:10px}.grid{grid-template-columns:1fr}section{overflow:auto}}'
].join('\n')
const layout=[
  '<main><header><small>墨影追逐 · 离线开发审计</small><h1>山海路径核验</h1><p id="stats"></p></header>',
  '<div class="grid"><section><h2>地形与支撑</h2><select id="site" aria-label="区域"></select>',
  '<label><input id="collision" type="checkbox" checked>实体柱与屋顶</label><label><input id="art" type="checkbox">静态网格包围框</label>',
  '<label><input id="heat" type="checkbox">脚本停留</label><label><input id="doors" type="checkbox">短时出口</label>',
  '<svg id="map" viewBox="-1224 -984 2448 1968" aria-label="俯视区域图"></svg>',
  '<small>点击地块放大。墨绿为实体支撑，蓝色为水下，赭色为倒悬，朱红圆为碰撞柱，紫框为屋顶，虚线为传送关联。按 X、Z 投影，重叠并不表示同层或碰撞。</small>',
  '<p id="info"></p></section><aside><h2 id="heading">区域卡</h2><div id="facts"></div><p id="check"></p>',
  '<select id="mode" aria-label="移动方式"></select><select id="direction" aria-label="方向"><option value="out">出</option><option value="in">入</option></select>',
  '<div id="detail"></div><svg id="profile" viewBox="0 0 320 112" aria-label="轨迹高度剖面"></svg>',
  '<small>横轴为物理经过时间，纵轴为角色脚底高度。橙线仅显示一次受控尝试，落点偏差可能来自技能、层高或控制策略。</small>',
  '<h2>直接相连的桥</h2><div class="scroll"><table><thead><tr><th>方向</th><th>宽度</th><th>冲刺</th><th>步行</th></tr></thead><tbody id="near"></tbody></table></div>',
  '</aside></div><section><h2>无天赋冲刺少于 30 秒的候选出口</h2><p id="note"></p><div class="scroll">',
  '<table><thead><tr><th>起点</th><th>终点</th><th>直距 m</th><th>回放 s</th><th>步行估时 s</th><th>绕行估时 s</th><th>路径</th></tr></thead><tbody id="pairs"></tbody></table></div>',
  '<p><a href="audit.json">完整审计数据</a> · <a href="routes.csv">桥路明细</a> · <a href="exits.csv">所有有向出口组合</a></p>',
  '<small>脚本停留按 50 × 50 m 网格累计角色秒，合并高度和阵营，只能定位脚本经过区域。无真人信息。网格包围框无法证明视觉遮挡，仍需实机复查。</small></section></main>'
].join('')

function client({map,edges,probes,short,summary,cards,heat}){
  const $=id=>document.getElementById(id)
  const svg=$('map')
  const nodes=new Map(map.nodes.map(n=>[n.id,n]))
  const name=id=>nodes.get(id)?.name||id
  function shape(tag,attrs,title,root=svg){
    const o=document.createElementNS('http://www.w3.org/2000/svg',tag)
    for(const [key,value] of Object.entries(attrs))o.setAttribute(key,value)
    if(title){
      o.addEventListener('pointerenter',()=>$('info').textContent=title)
      const t=document.createElementNS(o.namespaceURI,'title')
      t.textContent=title
      o.append(t)
    }
    root.append(o)
    return o
  }
  const line=(a,b,stroke,width,attrs={})=>shape('line',{x1:a[0],y1:a[2],x2:b[0],y2:b[2],stroke,'stroke-width':width,...attrs})
  const label=(root,x,y,size,text)=>{
    const el=shape('text',{x,y,'font-size':size,'pointer-events':'none','text-anchor':'middle'},null,root)
    el.textContent=text
  }
  const row=(id,values)=>{
    const tr=$(id).insertRow()
    for(const v of values)tr.insertCell().textContent=v??'—'
  }
  const entries=map.nodes.filter(n=>n.r).sort((a,b)=>Number(b.id in cards)-Number(a.id in cards))
  $('site').add(new Option('全境',''))
  for(const n of entries)$('site').add(new Option((n.id in cards?'◆ ':'')+n.name,n.id))
  for(const mode of new Set(probes.map(p=>p.mode)))$('mode').add(new Option(mode,mode))
  $('stats').textContent=summary.nodes+' 个节点  /  '+summary.bridges+' 座桥  /  '+summary.scenarios+' 种对局布置  /  '+summary.jobs+' 个任务样本'
  $('note').textContent='共 '+summary.exitPairs+' 个有向候选组合，已回放确认 '+short.length+' 条短路线。表中步行、绕行时间是分段实测之和。'
  for(const r of short)row('pairs',[name(r.from),name(r.to),r.distance,r.replay,r.walk,r.alternate,r.path.map(name).join(' → ')])
  function draw(){
    const n=nodes.get($('site').value)
    const [x,y,z]=n?.center??[0,0,0]
    const r=n?Math.max(8,n.r*1.6):1224,k=r/1224
    svg.replaceChildren()
    svg.setAttribute('viewBox',[x-r,z-r*.81,r*2,r*1.62].join(' '))
    $('info').textContent='悬停查看对象名称和高度。图层显示来自当前地图的静态范围。'
    for(const e of map.paths)if(!e.lift)line(e.a,e.b,'#668675',Math.max(e.width,k*3))
    for(const d of map.docks)line(d.a,d.b,'#c49155',d.width)
    for(const p of map.portals)line(nodes.get(p.from).center,nodes.get(p.to).center,'#8a698f',k*4,{'stroke-dasharray':k*12})
    if($('doors').checked)for(const p of short)line(nodes.get(p.from).anchor,nodes.get(p.to).anchor,'#bc5237',k*2,{opacity:.35})
    for(const m of entries){
      const [a,h,b]=m.center
      const el=shape('circle',{cx:a,cy:b,r:m.r,fill:m.sign<0?'#cca179':m.belowSea?'#93bacc':'#9fbfa9',
        stroke:m===n?'#a84024':'#547b6c','stroke-width':k*2,'fill-opacity':.73,cursor:'pointer'},m.name+' · '+m.id+' · y='+h)
      el.onclick=()=>{$('site').value=m.id;draw()}
      if(n===m||!n&&m.r>29)label(svg,a,b-3*k,21*k,m.name)
    }
    if($('art').checked)for(const {min:a,max:b,name} of map.render){
      shape('rect',{x:a[0],y:a[2],width:b[0]-a[0],height:b[2]-a[2],fill:'none',stroke:'#5b718e','stroke-width':k*1.7},name+' · y='+a[1]+'…'+b[1])
    }
    if($('collision').checked){
      for(const o of map.obstacles)shape('circle',{cx:o.x,cy:o.z,r:o.r,fill:'#b44a35',opacity:.76},'碰撞柱 · y='+o.base+'…'+o.top)
      for(const o of map.rooftops)shape('rect',{x:o.p.x-o.w,y:o.p.z-o.d,width:2*o.w,height:2*o.d,stroke:'#794494','stroke-width':2*k,fill:'none'},'屋顶 · 底高 '+o.p.y)
    }
    if($('heat').checked){
      const counts=new Map()
      for(const run of heat)for(const [id,t] of Object.entries(run)){
        const bin=id.split('/').slice(0,2).join('/')
        counts.set(bin,(counts.get(bin)||0)+t)
      }
      const max=Math.max(1,...counts.values())
      for(const [id,t] of counts){
        const [a,b]=id.split('/').map(Number)
        shape('rect',{x:a*50,y:b*50,width:50,height:50,fill:'#bc481a',opacity:.08+.65*Math.sqrt(t/max)},'脚本累计 '+t+' 角色秒')
      }
    }
    const id=n?.id??'town',point=nodes.get(id)
    $('heading').textContent=point.name+' · '+id
    $('facts').textContent='中心 '+point.center.join(' / ')+' m，地形高度 '+point.landY+' m，支撑朝向 '+(point.sign>0?'正':'反')
    $('check').textContent=cards[id]??'核对平台外缘、桥头与目标的高度。'
    const p=probes.find(p=>p.id===id&&p.mode===$('mode').value&&p.direction===$('direction').value)
    $('detail').textContent=(p.ok?'抵达':'未证实')+' · '+p.seconds+' s · 偏差 '+p.miss+' m'+(p.blink?' · 离散闪现 '+p.blink+' m':'')
    $('detail').className=p.ok?'':'warn'
    const trace=p.trace,ys=trace.map(a=>a[2]),min=Math.min(...ys),max=Math.max(...ys)
    $('profile').replaceChildren()
    const poly=trace.map(([t,,h])=>[15+t/Math.max(p.seconds,.001)*290,86-(h-min)/Math.max(.1,max-min)*63].join(',')).join(' ')
    shape('polyline',{points:poly,fill:'none',stroke:'#a44f27','stroke-width':2},null,$('profile'))
    label($('profile'),160,14,11,'y = '+min+' … '+max+' m')
    label($('profile'),160,105,11,'0 … '+p.seconds+' s')
    for(let i=1;i<trace.length;i++){
      const a=trace[i-1],b=trace[i]
      if(a[0]!==b[0])line(a.slice(1),b.slice(1),'#cf5a24',7*k,{'pointer-events':'none'})
    }
    $('near').replaceChildren()
    for(const e of edges.filter(e=>e.from===id))row('near',[name(e.to),e.width,e.sprint.ok?e.sprint.seconds:null,e.walk.ok?e.walk.seconds:null])
  }
  for(const el of document.querySelectorAll('select,input'))el.onchange=draw
  $('site').value=''
  draw()
}
