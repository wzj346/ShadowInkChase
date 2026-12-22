// The public Worker does not import this module. The local server binds
// only one explicitly selected interface, never a wildcard or public IP.
import {isIPv4} from 'node:net'

export function privateIPv4(ip){
 if(!isIPv4(ip))return false
 const [a,b]=ip.split('.').map(Number)
 return a===10||a===172&&b>=16&&b<=31||a===192&&b===168
}

export function listenAddress({lan,loopback,host},interfaces){
 if(!lan&&(loopback||host)||loopback&&host)throw Error('指定网卡请使用 --lan --host=本机内网地址，不能与 --loopback 同用。')
 if(!lan||loopback)return '127.0.0.1'
 const found=[]
 for(const [name,records] of Object.entries(interfaces)){
  const virtual=/virtual|vmware|vEthernet|hyper-v|docker|wsl|vpn|^tun|^tap|^vbox|^br-|^wg\d|tailscale|zerotier|虚拟/i.test(name)
  for(const {address,internal} of records||[]){
   if(internal||!privateIPv4(address))continue
   if(host===address)return address
   if(!virtual)found.push(address)
  }
 }
 if(host!==undefined)throw Error('请指定本机已连接网卡的内网 IPv4 地址。')
 if(!found.length)throw Error('没有可用的内网 IPv4。请连接同一个路由器的 Wi-Fi 或有线网络，或用 --lan --host=本机内网地址 指定网卡。')
 return found[0]
}

export function allowedRequest(req,lan,upgrade=false){
 const {localAddress,localPort,remoteAddress}=req.socket
 const local=localAddress==='127.0.0.1'
 if(local?remoteAddress!=='127.0.0.1':!lan||!privateIPv4(remoteAddress))return false
 const {host,origin}=req.headers
 const port=localPort===80?'':':'+localPort
 if(host!==localAddress+port&&!(local&&host==='localhost'+port))return false
 // An ordinary top-level navigation often has no Origin. LAN browsers
 // must supply it on every room upgrade, including loopback test runs.
 return origin===undefined?!(lan&&upgrade):origin==='http://'+host
}
