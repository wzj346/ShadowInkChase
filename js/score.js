const red=[[40,20,10,10,10,10],[15,35,10,10,20,10],[20,10,35,10,15,10],[15,10,10,35,15,15],[25,15,15,15,15,15]]
const green=[[40,10,15,10,10,15],[15,35,10,10,20,10],[15,10,15,35,10,15],[25,15,15,15,15,15]]
export function result(s){
 return s.ps.map(p=>{
  const coop=s.ps.some(q=>q!==p&&q.h===p.h)
  const values=(p.h?[p.hunts/3,p.chase/60,p.blocks/2,p.guard/2,coop?p.assist/3:null,s.doors.length?p.finalHits:null]:
    [p.score/60,coop?p.saves:null,1-p.hits/3,p.chase/60,coop?p.assist/3:null,p.out==='撤离'?1:0]).map(v=>v===null?null:Math.min(1,Math.max(0,v||0)))
  const totals=(p.h?red:green).map(row=>{
   const sum=row.reduce((a,w,i)=>a+(values[i]===null?0:w),0)
   return Math.round(row.reduce((n,w,i)=>n+w*values[i],0)*100/sum)
  })
  const total=Math.max(...totals)
  const style=(p.h?['追捕','侦察','拦截','防守','综合']:['任务','救援','牵制','综合'])[totals.lastIndexOf(total)]
  return {...p,total,style,values}
 }).sort((a,b)=>b.total-a.total||b.score-a.score)
}
export function radar(p){
 const pt=(i,r)=>[100+Math.sin(i*Math.PI/3)*r,90-Math.cos(i*Math.PI/3)*r]
 const shape=(v,r)=>v.map((n,i)=>pt(i,n*r).join(',')).join(' ')
 const labels=p.h?['抓捕','追踪','拦截','防守','协作','终局']:['任务','救援','生存','牵制','协作','撤离']
 return '<svg viewBox="0 0 200 180" width="200" style="display:block;margin:auto">'+
 [20,40,60].map(r=>'<polygon fill="none" stroke="#b7ad8d" points="'+shape(Array(6).fill(1),r)+'"/>').join('')+
 '<polygon fill="#34776a77" stroke="#235a50" points="'+shape(p.values,60)+'"/>'+
 labels.map((x,i)=>'<text text-anchor="middle" font-size="11" x="'+pt(i,77)[0]+'" y="'+(pt(i,77)[1]+4)+'">'+x+'</text>').join('')+'</svg>'
}
