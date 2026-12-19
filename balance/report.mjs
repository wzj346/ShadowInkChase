import {readFileSync,writeFileSync} from 'node:fs'
import {build} from 'esbuild'
import {nodes} from '../js/terrain.js'
import {limitX,limitZ} from '../js/frontier.js'
import {fileURLToPath} from 'node:url'
const file=path=>new URL(path,import.meta.url)
const data=JSON.parse(readFileSync(file('../build/balance/summary.json'),'utf8'))
const {outputFiles}=await build({
 entryPoints:[fileURLToPath(file('viewer.js'))],bundle:true,write:false,format:'iife',target:'es2020',
 define:{__RESULTS__:JSON.stringify(data)}
})
// The cover uses the game's own road network.
const xy=p=>[Math.round(p.x*200/limitX+210),Math.round(p.z*148/limitZ+124)]
let paths='',points=''
for(const n of Object.values(nodes)){
 const [x,y]=xy(n.p)
 for(const q of n.links)if(n.id<q.id)paths+='M'+x+','+y+'L'+xy(q.p)
 points+='<circle cx="'+x+'" cy="'+y+'" r="2.3"/>'
}
const html=readFileSync(file('report.template.html'),'utf8')
 .replace('<!--ROADS-->','<path fill="none" stroke="currentColor" d="'+paths+'"/>'+points)
 .replace('<!--LOGIC-->',()=>'<script>'+outputFiles[0].text.replace(/<\/script/gi,'<\\/script')+'</script>')
const dest=file('../build/balance/追逃平衡报告.html')
writeFileSync(dest,html)
console.log(fileURLToPath(dest))
