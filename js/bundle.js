(()=>{var M0=Object.defineProperty;var w0=(n,t)=>{for(var e in t)M0(n,e,{get:t[e],enumerable:!0})};var S0=0,Jd=1,b0=2;var Ip=1,T0=2,ds=3,Hs=0,Rn=1,Pe=2;var Bs=0,xo=1,va=2,Kd=3,Qd=4,E0=5,Mr=100,A0=101,C0=102,tf=103,ef=104,R0=200,P0=201,L0=202,I0=203,Hh=204,Wh=205,D0=206,k0=207,U0=208,N0=209,O0=210,z0=211,F0=212,B0=213,V0=214,G0=0,H0=1,W0=2,Dl=3,q0=4,X0=5,$0=6,Y0=7,Dp=0,j0=1,Z0=2,Vs=0,J0=1,K0=2,Q0=3,tx=4,ex=5,nx=6;var kp=300,_o=301,Mo=302,qh=303,Xh=304,cc=306,$h=1e3,Ii=1001,Yh=1002,mn=1003,nf=1004;var uh=1005;var hi=1006,ix=1007;var _a=1008;var Gs=1009,sx=1010,rx=1011,Ru=1012,Up=1013,zs=1014,Fs=1015,Ma=1016,Np=1017,Op=1018,br=1020,ox=1021,Di=1023,ax=1024,lx=1025,Tr=1026,wo=1027,cx=1028,zp=1029,hx=1030,Fp=1031,Bp=1033,dh=33776,fh=33777,ph=33778,mh=33779,sf=35840,rf=35841,of=35842,af=35843,Vp=36196,lf=37492,cf=37496,hf=37808,uf=37809,df=37810,ff=37811,pf=37812,mf=37813,gf=37814,xf=37815,yf=37816,vf=37817,_f=37818,Mf=37819,wf=37820,Sf=37821,gh=36492,bf=36494,Tf=36495,ux=36283,Ef=36284,Af=36285,Cf=36286;var kl=2300,Ul=2301,xh=2302,Rf=2400,Pf=2401,Lf=2402;var Gp=3e3,Er=3001,dx=3200,fx=3201,Hp=0,px=1,ui="",on="srgb",ms="srgb-linear",Pu="display-p3",hc="display-p3-linear",Nl="linear",ke="srgb",Ol="rec709",zl="p3";var $r=7680;var If=519,mx=512,gx=513,xx=514,Wp=515,yx=516,vx=517,_x=518,Mx=519,jh=35044,Yi=35048;var Df="300 es",Zh=1035,fs=2e3,Fl=2001,Ws=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,ma=Math.PI/180,wa=180/Math.PI;function ps(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function Nn(n,t,e){return Math.max(t,Math.min(e,n))}function Lu(n,t){return(n%t+t)%t}function wx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Sx(n,t,e){return n!==t?(e-n)/(t-n):0}function ga(n,t,e){return(1-e)*n+e*t}function bx(n,t,e,i){return ga(n,t,1-Math.exp(-e*i))}function Tx(n,t=1){return t-Math.abs(Lu(n,t*2)-t)}function Ex(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ax(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Cx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Rx(n,t){return n+Math.random()*(t-n)}function Px(n){return n*(.5-Math.random())}function Lx(n){n!==void 0&&(kf=n);let t=kf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ix(n){return n*ma}function Dx(n){return n*wa}function Jh(n){return(n&n-1)===0&&n!==0}function kx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ux(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),h=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qp={DEG2RAD:ma,RAD2DEG:wa,generateUUID:ps,clamp:Nn,euclideanModulo:Lu,mapLinear:wx,inverseLerp:Sx,lerp:ga,damp:bx,pingpong:Tx,smoothstep:Ex,smootherstep:Ax,randInt:Cx,randFloat:Rx,randFloatSpread:Px,seededRandom:Lx,degToRad:Ix,radToDeg:Dx,isPowerOfTwo:Jh,ceilPowerOfTwo:kx,floorPowerOfTwo:Bl,setQuaternionFromProperEuler:Ux,normalize:Ce,denormalize:Wi},te=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xe=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],x=i[8],y=s[0],g=s[3],m=s[6],S=s[1],_=s[4],b=s[7],v=s[2],M=s[5],A=s[8];return r[0]=o*y+a*S+l*v,r[3]=o*g+a*_+l*M,r[6]=o*m+a*b+l*A,r[1]=c*y+u*S+f*v,r[4]=c*g+u*_+f*M,r[7]=c*m+u*b+f*A,r[2]=h*y+p*S+x*v,r[5]=h*g+p*_+x*M,r[8]=h*m+p*b+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,x=e*f+i*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=f*y,t[1]=(s*c-u*i)*y,t[2]=(a*i-s*o)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yh.makeScale(t,e)),this}rotate(t){return this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yh=new xe;function Xp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nx(){let n=Vl("canvas");return n.style.display="block",n}var Uf={};function xa(n){n in Uf||(Uf[n]=!0,console.warn(n))}var Nf=new xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Of=new xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),il={[ms]:{transfer:Nl,primaries:Ol,toReference:n=>n,fromReference:n=>n},[on]:{transfer:ke,primaries:Ol,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[hc]:{transfer:Nl,primaries:zl,toReference:n=>n.applyMatrix3(Of),fromReference:n=>n.applyMatrix3(Nf)},[Pu]:{transfer:ke,primaries:zl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Of),fromReference:n=>n.applyMatrix3(Nf).convertLinearToSRGB()}},Ox=new Set([ms,hc]),Re={enabled:!0,_workingColorSpace:ms,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ox.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=il[t].toReference,s=il[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return il[n].primaries},getTransfer:function(n){return n===ui?Nl:il[n].transfer}};function yo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vh(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yr,Gl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yr===void 0&&(Yr=Vl("canvas")),Yr.width=t.width,Yr.height=t.height;let i=Yr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Yr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yo(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yo(e[i]/255)*255):e[i]=yo(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zx=0,Hl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=ps(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_h(s[o].image)):r.push(_h(s[o]))}else r=_h(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fx=0,di=class n extends Ws{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=hi,o=_a,a=Di,l=Gs,c=n.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=ps(),this.name="",this.source=new Hl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(xa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Er?on:ui),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $h:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Yh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $h:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Yh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return xa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===on?Er:Gp}set encoding(t){xa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Er?on:ui}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=kp;di.DEFAULT_ANISOTROPY=1;var gn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(p+1)/2,v=(m+1)/2,M=(u+h)/4,A=(f+y)/4,k=(x+g)/4;return _>b&&_>v?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=A/i):b>v?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=k/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=A/r,s=k/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(f-y)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kh=class extends Ws{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new gn(0,0,t,e),this.scissorTest=!1,this.viewport=new gn(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(xa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Er?on:ui),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new di(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Hl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Kh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wl=class extends di{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qh=class extends di{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=x,t[e+3]=y;return}if(f!==y||l!==h||c!==p||u!==x){let g=1-a,m=l*h+c*p+u*x+f*y,S=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let v=Math.sqrt(_),M=Math.atan2(v,m*S);g=Math.sin(g*M)/v,a=Math.sin(a*M)/v}let b=a*S;if(l=l*g+h*b,c=c*g+p*b,u=u*g+x*b,f=f*g+y*b,g===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+l*p-c*h,t[e+1]=l*x+u*h+c*f-a*p,t[e+2]=c*x+u*p+a*h-l*f,t[e+3]=u*x-a*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lt=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mh=new lt,zf=new qi,ki=class{constructor(t=new lt(1/0,1/0,1/0),e=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(t.matrixWorld),this.union(sl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),rl.subVectors(this.max,oa),jr.subVectors(t.a,oa),Zr.subVectors(t.b,oa),Jr.subVectors(t.c,oa),Ds.subVectors(Zr,jr),ks.subVectors(Jr,Zr),gr.subVectors(jr,Jr);let e=[0,-Ds.z,Ds.y,0,-ks.z,ks.y,0,-gr.z,gr.y,Ds.z,0,-Ds.x,ks.z,0,-ks.x,gr.z,0,-gr.x,-Ds.y,Ds.x,0,-ks.y,ks.x,0,-gr.y,gr.x,0];return!wh(e,jr,Zr,Jr,rl)||(e=[1,0,0,0,1,0,0,0,1],!wh(e,jr,Zr,Jr,rl))?!1:(ol.crossVectors(Ds,ks),e=[ol.x,ol.y,ol.z],wh(e,jr,Zr,Jr,rl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},as=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Ri=new lt,sl=new ki,jr=new lt,Zr=new lt,Jr=new lt,Ds=new lt,ks=new lt,gr=new lt,oa=new lt,rl=new lt,ol=new lt,xr=new lt;function wh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xr.fromArray(n,r);let a=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=t.dot(xr),c=e.dot(xr),u=i.dot(xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Bx=new ki,aa=new lt,Sh=new lt,gs=class{constructor(t=new lt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Sh)),this.expandByPoint(aa.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ls=new lt,bh=new lt,al=new lt,Us=new lt,Th=new lt,ll=new lt,Eh=new lt,So=class{constructor(t=new lt,e=new lt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bh.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),Us.copy(this.origin).sub(bh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(al),a=Us.dot(this.direction),l=-Us.dot(al),c=Us.lengthSq(),u=Math.abs(1-o*o),f,h,p,x;if(u>0)if(f=o*l-a,h=o*a-l,x=r*u,f>=0)if(h>=-x)if(h<=x){let y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bh).addScaledVector(al,h),p}intersectSphere(t,e){ls.subVectors(t.center,this.origin);let i=ls.dot(this.direction),s=ls.dot(ls)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,i,s,r){Th.subVectors(e,t),ll.subVectors(i,t),Eh.crossVectors(Th,ll);let o=this.direction.dot(Eh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,t);let l=a*this.direction.dot(ll.crossVectors(Us,ll));if(l<0)return null;let c=a*this.direction.dot(Th.cross(Us));if(c<0||l+c>o)return null;let u=-a*Us.dot(Eh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class n{constructor(t,e,i,s,r,o,a,l,c,u,f,h,p,x,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,f,h,p,x,y,g)}set(t,e,i,s,r,o,a,l,c,u,f,h,p,x,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Kr.setFromMatrixColumn(t,0).length(),r=1/Kr.setFromMatrixColumn(t,1).length(),o=1/Kr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,p=o*f,x=a*u,y=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=h-y*c,e[9]=-a*l,e[2]=y-h*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,x=c*u,y=c*f;e[0]=h+y*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=y+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,x=c*u,y=c*f;e[0]=h-y*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=y-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,p=o*f,x=a*u,y=a*f;e[0]=l*u,e[4]=x*c-p,e[8]=h*c+y,e[1]=l*f,e[5]=y*c+h,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*u,e[4]=y-h*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+x,e[10]=h-y*f}else if(t.order==="XZY"){let h=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+y,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=y*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vx,t,Gx)}lookAt(t,e,i){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ns.crossVectors(i,Kn),Ns.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ns.crossVectors(i,Kn)),Ns.normalize(),cl.crossVectors(Kn,Ns),s[0]=Ns.x,s[4]=cl.x,s[8]=Kn.x,s[1]=Ns.y,s[5]=cl.y,s[9]=Kn.y,s[2]=Ns.z,s[6]=cl.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],x=i[2],y=i[6],g=i[10],m=i[14],S=i[3],_=i[7],b=i[11],v=i[15],M=s[0],A=s[4],k=s[8],w=s[12],E=s[1],T=s[5],C=s[9],U=s[13],R=s[2],G=s[6],J=s[10],B=s[14],K=s[3],Q=s[7],I=s[11],L=s[15];return r[0]=o*M+a*E+l*R+c*K,r[4]=o*A+a*T+l*G+c*Q,r[8]=o*k+a*C+l*J+c*I,r[12]=o*w+a*U+l*B+c*L,r[1]=u*M+f*E+h*R+p*K,r[5]=u*A+f*T+h*G+p*Q,r[9]=u*k+f*C+h*J+p*I,r[13]=u*w+f*U+h*B+p*L,r[2]=x*M+y*E+g*R+m*K,r[6]=x*A+y*T+g*G+m*Q,r[10]=x*k+y*C+g*J+m*I,r[14]=x*w+y*U+g*B+m*L,r[3]=S*M+_*E+b*R+v*K,r[7]=S*A+_*T+b*G+v*Q,r[11]=S*k+_*C+b*J+v*I,r[15]=S*w+_*U+b*B+v*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],x=t[3],y=t[7],g=t[11],m=t[15];return x*(+r*l*f-s*c*f-r*a*h+i*c*h+s*a*p-i*l*p)+y*(+e*l*p-e*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+g*(+e*c*f-e*a*p-r*o*f+i*o*p+r*a*u-i*c*u)+m*(-s*a*u-e*l*f+e*a*h+s*o*f-i*o*h+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],x=t[12],y=t[13],g=t[14],m=t[15],S=f*g*c-y*h*c+y*l*p-a*g*p-f*l*m+a*h*m,_=x*h*c-u*g*c-x*l*p+o*g*p+u*l*m-o*h*m,b=u*y*c-x*f*c+x*a*p-o*y*p-u*a*m+o*f*m,v=x*f*l-u*y*l-x*a*h+o*y*h+u*a*g-o*f*g,M=e*S+i*_+s*b+r*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=S*A,t[1]=(y*h*r-f*g*r-y*s*p+i*g*p+f*s*m-i*h*m)*A,t[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*m+i*l*m)*A,t[3]=(f*l*r-a*h*r-f*s*c+i*h*c+a*s*p-i*l*p)*A,t[4]=_*A,t[5]=(u*g*r-x*h*r+x*s*p-e*g*p-u*s*m+e*h*m)*A,t[6]=(x*l*r-o*g*r-x*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*p+e*l*p)*A,t[8]=b*A,t[9]=(x*f*r-u*y*r-x*i*p+e*y*p+u*i*m-e*f*m)*A,t[10]=(o*y*r-x*a*r+x*i*c-e*y*c-o*i*m+e*a*m)*A,t[11]=(u*a*r-o*f*r-u*i*c+e*f*c+o*i*p-e*a*p)*A,t[12]=v*A,t[13]=(u*y*s-x*f*s+x*i*h-e*y*h-u*i*g+e*f*g)*A,t[14]=(x*a*s-o*y*s-x*i*l+e*y*l+o*i*g-e*a*g)*A,t[15]=(o*f*s-u*a*s+u*i*l-e*f*l-o*i*h+e*a*h)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,x=r*f,y=o*u,g=o*f,m=a*f,S=l*c,_=l*u,b=l*f,v=i.x,M=i.y,A=i.z;return s[0]=(1-(y+m))*v,s[1]=(p+b)*v,s[2]=(x-_)*v,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(h+m))*M,s[6]=(g+S)*M,s[7]=0,s[8]=(x+_)*A,s[9]=(g-S)*A,s[10]=(1-(h+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Kr.set(s[0],s[1],s[2]).length(),o=Kr.set(s[4],s[5],s[6]).length(),a=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);let c=1/r,u=1/o,f=1/a;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=f,Pi.elements[9]*=f,Pi.elements[10]*=f,e.setFromRotationMatrix(Pi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=fs){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s),p,x;if(a===fs)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Fl)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=fs){let l=this.elements,c=1/(e-t),u=1/(i-s),f=1/(o-r),h=(e+t)*c,p=(i+s)*u,x,y;if(a===fs)x=(o+r)*f,y=-2*f;else if(a===Fl)x=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Kr=new lt,Pi=new ve,Vx=new lt(0,0,0),Gx=new lt(1,1,1),Ns=new lt,cl=new lt,Kn=new lt,Ff=new ve,Bf=new qi,ql=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ql.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hx=0,Vf=new lt,Qr=new qi,cs=new ve,hl=new lt,la=new lt,Wx=new lt,qx=new qi,Gf=new lt(1,0,0),Hf=new lt(0,1,0),Wf=new lt(0,0,1),Xx={type:"added"},$x={type:"removed"},Ee=class n extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new lt,e=new ql,i=new qi,s=new lt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new xe}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.premultiply(Qr),this}rotateX(t){return this.rotateOnAxis(Gf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(Wf,t)}translateOnAxis(t,e){return Vf.copy(t).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(Wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hl.copy(t):hl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(la,hl,this.up):cs.lookAt(hl,la,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(cs),this.quaternion.premultiply(Qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Xx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($x)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,t,Wx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,qx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new lt(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new lt,hs=new lt,Ah=new lt,us=new lt,to=new lt,eo=new lt,qf=new lt,Ch=new lt,Rh=new lt,Ph=new lt,ul=!1,Sr=class n{constructor(t=new lt,e=new lt,i=new lt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),hs.subVectors(i,e),Ah.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(hs),l=Li.dot(Ah),c=hs.dot(hs),u=hs.dot(Ah),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,x=(o*u-a*l)*h;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getUV(t,e,i,s,r,o,a,l){return ul===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ul=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(o,us.y),l.addScaledVector(a,us.z),l)}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),hs.subVectors(t,e),Li.cross(hs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Li.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return ul===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ul=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;to.subVectors(s,i),eo.subVectors(r,i),Ch.subVectors(t,i);let l=to.dot(Ch),c=eo.dot(Ch);if(l<=0&&c<=0)return e.copy(i);Rh.subVectors(t,s);let u=to.dot(Rh),f=eo.dot(Rh);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(to,o);Ph.subVectors(t,r);let p=to.dot(Ph),x=eo.dot(Ph);if(x>=0&&p<=x)return e.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(eo,a);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return qf.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(qf,a);let m=1/(g+y+h);return o=y*m,a=h*m,e.copy(i).addScaledVector(to,o).addScaledVector(eo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Lh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=Lu(t,1),e=Nn(e,0,1),i=Nn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return Re.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let i=$p[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}copyLinearToSRGB(t){return this.r=vh(t.r),this.g=vh(t.g),this.b=vh(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Re.fromWorkingColorSpace(Cn.copy(this),t),Math.round(Nn(Cn.r*255,0,255))*65536+Math.round(Nn(Cn.g*255,0,255))*256+Math.round(Nn(Cn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=on){Re.fromWorkingColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Os),this.setHSL(Os.h+t,Os.s+e,Os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Os),t.getHSL(dl);let i=ga(Os.h,dl.h,e),s=ga(Os.s,dl.s,e),r=ga(Os.l,dl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Gt;Gt.NAMES=$p;var Yx=0,Xi=class extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=xo,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Wh,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Dl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(i.blending=this.blending),this.side!==Hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hh&&(i.blendSrc=this.blendSrc),this.blendDst!==Wh&&(i.blendDst=this.blendDst),this.blendEquation!==Mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==If&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},re=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new lt,fl=new te,qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fl.fromBufferAttribute(this,e),fl.applyMatrix3(t),this.setXY(e,fl.x,fl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jh&&(t.usage=this.usage),t}};var Xl=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $l=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}};var jx=0,ci=new ve,Ih=new Ee,no=new lt,Qn=new ki,ca=new ki,pn=new lt,Ue=class n extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xp(t)?$l:Xl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _e(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new lt,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ca.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Qn.min,ca.min),Qn.expandByPoint(pn),pn.addVectors(Qn.max,ca.max),Qn.expandByPoint(pn)):(Qn.expandByPoint(ca.min),Qn.expandByPoint(ca.max))}Qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(no.fromBufferAttribute(t,c),pn.add(no)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let E=0;E<a;E++)c[E]=new lt,u[E]=new lt;let f=new lt,h=new lt,p=new lt,x=new te,y=new te,g=new te,m=new lt,S=new lt;function _(E,T,C){f.fromArray(s,E*3),h.fromArray(s,T*3),p.fromArray(s,C*3),x.fromArray(o,E*2),y.fromArray(o,T*2),g.fromArray(o,C*2),h.sub(f),p.sub(f),y.sub(x),g.sub(x);let U=1/(y.x*g.y-g.x*y.y);isFinite(U)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(p,-y.y).multiplyScalar(U),S.copy(p).multiplyScalar(y.x).addScaledVector(h,-g.x).multiplyScalar(U),c[E].add(m),c[T].add(m),c[C].add(m),u[E].add(S),u[T].add(S),u[C].add(S))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let E=0,T=b.length;E<T;++E){let C=b[E],U=C.start,R=C.count;for(let G=U,J=U+R;G<J;G+=3)_(i[G+0],i[G+1],i[G+2])}let v=new lt,M=new lt,A=new lt,k=new lt;function w(E){A.fromArray(r,E*3),k.copy(A);let T=c[E];v.copy(T),v.sub(A.multiplyScalar(A.dot(T))).normalize(),M.crossVectors(k,T);let U=M.dot(u[E])<0?-1:1;l[E*4]=v.x,l[E*4+1]=v.y,l[E*4+2]=v.z,l[E*4+3]=U}for(let E=0,T=b.length;E<T;++E){let C=b[E],U=C.start,R=C.count;for(let G=U,J=U+R;G<J;G+=3)w(i[G+0]),w(i[G+1]),w(i[G+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new lt,r=new lt,o=new lt,a=new lt,l=new lt,c=new lt,u=new lt,f=new lt;if(t)for(let h=0,p=t.count;h<p;h+=3){let x=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let m=0;m<u;m++)h[x++]=c[p++]}return new qe(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xf=new ve,yr=new So,pl=new gs,$f=new lt,io=new lt,so=new lt,ro=new lt,Dh=new lt,ml=new lt,gl=new te,xl=new te,yl=new te,Yf=new lt,jf=new lt,Zf=new lt,vl=new lt,_l=new lt,Wt=class extends Ee{constructor(t=new Ue,e=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Dh.fromBufferAttribute(f,t),o?ml.addScaledVector(Dh,u):ml.addScaledVector(Dh.sub(e),u))}e.add(ml)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(r),yr.copy(t.ray).recast(t.near),!(pl.containsPoint(yr.origin)===!1&&(yr.intersectSphere(pl,$f)===null||yr.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Xf.copy(r).invert(),yr.copy(t.ray).applyMatrix4(Xf),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,yr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=o[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=S,v=_;b<v;b+=3){let M=a.getX(b),A=a.getX(b+1),k=a.getX(b+2);s=Ml(this,m,t,i,c,u,f,M,A,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let S=a.getX(g),_=a.getX(g+1),b=a.getX(g+2);s=Ml(this,o,t,i,c,u,f,S,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=o[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=S,v=_;b<v;b+=3){let M=b,A=b+1,k=b+2;s=Ml(this,m,t,i,c,u,f,M,A,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let S=g,_=g+1,b=g+2;s=Ml(this,o,t,i,c,u,f,S,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zx(n,t,e,i,s,r,o,a){let l;if(t.side===Rn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Hs,a),l===null)return null;_l.copy(a),_l.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_l);return c<e.near||c>e.far?null:{distance:c,point:_l.clone(),object:n}}function Ml(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,io),n.getVertexPosition(l,so),n.getVertexPosition(c,ro);let u=Zx(n,t,e,i,io,so,ro,vl);if(u){s&&(gl.fromBufferAttribute(s,a),xl.fromBufferAttribute(s,l),yl.fromBufferAttribute(s,c),u.uv=Sr.getInterpolation(vl,io,so,ro,gl,xl,yl,new te)),r&&(gl.fromBufferAttribute(r,a),xl.fromBufferAttribute(r,l),yl.fromBufferAttribute(r,c),u.uv1=Sr.getInterpolation(vl,io,so,ro,gl,xl,yl,new te),u.uv2=u.uv1),o&&(Yf.fromBufferAttribute(o,a),jf.fromBufferAttribute(o,l),Zf.fromBufferAttribute(o,c),u.normal=Sr.getInterpolation(vl,io,so,ro,Yf,jf,Zf,new lt),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new lt,materialIndex:0};Sr.getNormal(io,so,ro,f.normal),u.face=f}return u}var On=class n extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(f,2));function x(y,g,m,S,_,b,v,M,A,k,w){let E=b/A,T=v/k,C=b/2,U=v/2,R=M/2,G=A+1,J=k+1,B=0,K=0,Q=new lt;for(let I=0;I<J;I++){let L=I*T-U;for(let z=0;z<G;z++){let V=z*E-C;Q[y]=V*S,Q[g]=L*_,Q[m]=R,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[g]=0,Q[m]=M>0?1:-1,u.push(Q.x,Q.y,Q.z),f.push(z/A),f.push(1-I/k),B+=1}}for(let I=0;I<k;I++)for(let L=0;L<A;L++){let z=h+L+G*I,V=h+L+G*(I+1),H=h+(L+1)+G*(I+1),et=h+(L+1)+G*I;l.push(z,V,et),l.push(V,H,et),K+=6}a.addGroup(p,K,w),p+=K,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=bo(n[e]);for(let s in i)t[s]=i[s]}return t}function Jx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yp(n){return n.getRenderTarget()===null?n.outputColorSpace:Re.workingColorSpace}var Kx={clone:bo,merge:Un},Qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qx,this.fragmentShader=ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bo(t.uniforms),this.uniformsGroups=Jx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Yl=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=fs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mn=class extends Yl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ma*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},oo=-90,ao=1,tu=class extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(oo,ao,t,e);s.layers=this.layers,this.add(s);let r=new Mn(oo,ao,t,e);r.layers=this.layers,this.add(r);let o=new Mn(oo,ao,t,e);o.layers=this.layers,this.add(o);let a=new Mn(oo,ao,t,e);a.layers=this.layers,this.add(a);let l=new Mn(oo,ao,t,e);l.layers=this.layers,this.add(l);let c=new Mn(oo,ao,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===fs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},jl=class extends di{constructor(t,e,i,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:_o,super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eu=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(xa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Er?on:ui),this.texture=new jl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new On(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Bs});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===_a&&(e.minFilter=hi),new tu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},kh=new lt,ey=new lt,ny=new xe,Wn=class{constructor(t=new lt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=kh.subVectors(i,e).cross(ey.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(kh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ny.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new gs,wl=new lt,ba=class{constructor(t=new Wn,e=new Wn,i=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fs){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],p=s[8],x=s[9],y=s[10],g=s[11],m=s[12],S=s[13],_=s[14],b=s[15];if(i[0].setComponents(l-r,h-c,g-p,b-m).normalize(),i[1].setComponents(l+r,h+c,g+p,b+m).normalize(),i[2].setComponents(l+o,h+u,g+x,b+S).normalize(),i[3].setComponents(l-o,h-u,g-x,b-S).normalize(),i[4].setComponents(l-a,h-f,g-y,b-_).normalize(),e===fs)i[5].setComponents(l+a,h+f,g+y,b+_).normalize();else if(e===Fl)i[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(t){return vr.center.set(0,0,0),vr.radius=.7071067811865476,vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wl.x=s.normal.x>0?t.max.x:t.min.x,wl.y=s.normal.y>0?t.max.y:t.min.y,wl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function iy(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,u){let f=c.array,h=c.usage,p=f.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,f,h),c.onUploadCallback();let y;if(f instanceof Float32Array)y=n.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=n.SHORT;else if(f instanceof Uint32Array)y=n.UNSIGNED_INT;else if(f instanceof Int32Array)y=n.INT;else if(f instanceof Int8Array)y=n.BYTE;else if(f instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,u,f){let h=u.array,p=u._updateRange,x=u.updateRanges;if(n.bindBuffer(f,c),p.count===-1&&x.length===0&&n.bufferSubData(f,0,h),x.length!==0){for(let y=0,g=x.length;y<g;y++){let m=x[y];e?n.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count):n.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(f,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):n.bufferSubData(f,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let h=i.get(c);(!h||h.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,s(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,u),f.version=c.version}}return{get:o,remove:a,update:l}}var xn=class n extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,p=[],x=[],y=[],g=[];for(let m=0;m<u;m++){let S=m*h-o;for(let _=0;_<c;_++){let b=_*f-r;x.push(b,-S,0),y.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let _=S+c*m,b=S+c*(m+1),v=S+1+c*(m+1),M=S+1+c*m;p.push(_,b,M),p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new _e(x,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},sy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ry=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,oy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ay=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ly=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,cy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,uy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dy=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,my=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,xy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,yy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,by=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ey=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ay=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Cy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ry=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uy=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Ny=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Oy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,By=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xy=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Jy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,iv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,av=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,hv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,vv=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,_v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ev=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,n1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,h1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,u1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,d1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,y1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,w1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,b1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,C1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,I1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,U1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,N1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:sy,alphahash_pars_fragment:ry,alphamap_fragment:oy,alphamap_pars_fragment:ay,alphatest_fragment:ly,alphatest_pars_fragment:cy,aomap_fragment:hy,aomap_pars_fragment:uy,batching_pars_vertex:dy,batching_vertex:fy,begin_vertex:py,beginnormal_vertex:my,bsdfs:gy,iridescence_fragment:xy,bumpmap_pars_fragment:yy,clipping_planes_fragment:vy,clipping_planes_pars_fragment:_y,clipping_planes_pars_vertex:My,clipping_planes_vertex:wy,color_fragment:Sy,color_pars_fragment:by,color_pars_vertex:Ty,color_vertex:Ey,common:Ay,cube_uv_reflection_fragment:Cy,defaultnormal_vertex:Ry,displacementmap_pars_vertex:Py,displacementmap_vertex:Ly,emissivemap_fragment:Iy,emissivemap_pars_fragment:Dy,colorspace_fragment:ky,colorspace_pars_fragment:Uy,envmap_fragment:Ny,envmap_common_pars_fragment:Oy,envmap_pars_fragment:zy,envmap_pars_vertex:Fy,envmap_physical_pars_fragment:Jy,envmap_vertex:By,fog_vertex:Vy,fog_pars_vertex:Gy,fog_fragment:Hy,fog_pars_fragment:Wy,gradientmap_pars_fragment:qy,lightmap_fragment:Xy,lightmap_pars_fragment:$y,lights_lambert_fragment:Yy,lights_lambert_pars_fragment:jy,lights_pars_begin:Zy,lights_toon_fragment:Ky,lights_toon_pars_fragment:Qy,lights_phong_fragment:tv,lights_phong_pars_fragment:ev,lights_physical_fragment:nv,lights_physical_pars_fragment:iv,lights_fragment_begin:sv,lights_fragment_maps:rv,lights_fragment_end:ov,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:lv,logdepthbuf_pars_vertex:cv,logdepthbuf_vertex:hv,map_fragment:uv,map_pars_fragment:dv,map_particle_fragment:fv,map_particle_pars_fragment:pv,metalnessmap_fragment:mv,metalnessmap_pars_fragment:gv,morphcolor_vertex:xv,morphnormal_vertex:yv,morphtarget_pars_vertex:vv,morphtarget_vertex:_v,normal_fragment_begin:Mv,normal_fragment_maps:wv,normal_pars_fragment:Sv,normal_pars_vertex:bv,normal_vertex:Tv,normalmap_pars_fragment:Ev,clearcoat_normal_fragment_begin:Av,clearcoat_normal_fragment_maps:Cv,clearcoat_pars_fragment:Rv,iridescence_pars_fragment:Pv,opaque_fragment:Lv,packing:Iv,premultiplied_alpha_fragment:Dv,project_vertex:kv,dithering_fragment:Uv,dithering_pars_fragment:Nv,roughnessmap_fragment:Ov,roughnessmap_pars_fragment:zv,shadowmap_pars_fragment:Fv,shadowmap_pars_vertex:Bv,shadowmap_vertex:Vv,shadowmask_pars_fragment:Gv,skinbase_vertex:Hv,skinning_pars_vertex:Wv,skinning_vertex:qv,skinnormal_vertex:Xv,specularmap_fragment:$v,specularmap_pars_fragment:Yv,tonemapping_fragment:jv,tonemapping_pars_fragment:Zv,transmission_fragment:Jv,transmission_pars_fragment:Kv,uv_pars_fragment:Qv,uv_pars_vertex:t1,uv_vertex:e1,worldpos_vertex:n1,background_vert:i1,background_frag:s1,backgroundCube_vert:r1,backgroundCube_frag:o1,cube_vert:a1,cube_frag:l1,depth_vert:c1,depth_frag:h1,distanceRGBA_vert:u1,distanceRGBA_frag:d1,equirect_vert:f1,equirect_frag:p1,linedashed_vert:m1,linedashed_frag:g1,meshbasic_vert:x1,meshbasic_frag:y1,meshlambert_vert:v1,meshlambert_frag:_1,meshmatcap_vert:M1,meshmatcap_frag:w1,meshnormal_vert:S1,meshnormal_frag:b1,meshphong_vert:T1,meshphong_frag:E1,meshphysical_vert:A1,meshphysical_frag:C1,meshtoon_vert:R1,meshtoon_frag:P1,points_vert:L1,points_frag:I1,shadow_vert:D1,shadow_frag:k1,sprite_vert:U1,sprite_frag:N1},Ut={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Hi={basic:{uniforms:Un([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Un([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Gt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Un([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Un([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Un([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Gt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Un([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Un([Ut.points,Ut.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Un([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Un([Ut.common,Ut.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Un([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Un([Ut.sprite,Ut.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Un([Ut.common,Ut.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Un([Ut.lights,Ut.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Hi.physical={uniforms:Un([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Sl={r:0,b:0,g:0};function O1(n,t,e,i,s,r,o){let a=new Gt(0),l=r===!0?0:1,c,u,f=null,h=0,p=null;function x(g,m){let S=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===cc)?(u===void 0&&(u=new Wt(new On(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:bo(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=Re.getTransfer(_.colorSpace)!==ke,(f!==_||h!==_.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=_,h=_.version,p=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Wt(new xn(2,2),new en({name:"BackgroundMaterial",uniforms:bo(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Re.getTransfer(_.colorSpace)!==ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||h!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,h=_.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function y(g,m){g.getRGB(Sl,Yp(n)),i.buffers.color.setClear(Sl.r,Sl.g,Sl.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),l=m,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,y(a,l)},render:x}}function z1(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=g(null),c=l,u=!1;function f(R,G,J,B,K){let Q=!1;if(o){let I=y(B,J,G);c!==I&&(c=I,p(c.object)),Q=m(R,B,J,K),Q&&S(R,B,J,K)}else{let I=G.wireframe===!0;(c.geometry!==B.id||c.program!==J.id||c.wireframe!==I)&&(c.geometry=B.id,c.program=J.id,c.wireframe=I,Q=!0)}K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(Q||u)&&(u=!1,k(R,G,J,B),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function h(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(R){return i.isWebGL2?n.bindVertexArray(R):r.bindVertexArrayOES(R)}function x(R){return i.isWebGL2?n.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function y(R,G,J){let B=J.wireframe===!0,K=a[R.id];K===void 0&&(K={},a[R.id]=K);let Q=K[G.id];Q===void 0&&(Q={},K[G.id]=Q);let I=Q[B];return I===void 0&&(I=g(h()),Q[B]=I),I}function g(R){let G=[],J=[],B=[];for(let K=0;K<s;K++)G[K]=0,J[K]=0,B[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:J,attributeDivisors:B,object:R,attributes:{},index:null}}function m(R,G,J,B){let K=c.attributes,Q=G.attributes,I=0,L=J.getAttributes();for(let z in L)if(L[z].location>=0){let H=K[z],et=Q[z];if(et===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(et=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(et=R.instanceColor)),H===void 0||H.attribute!==et||et&&H.data!==et.data)return!0;I++}return c.attributesNum!==I||c.index!==B}function S(R,G,J,B){let K={},Q=G.attributes,I=0,L=J.getAttributes();for(let z in L)if(L[z].location>=0){let H=Q[z];H===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(H=R.instanceColor));let et={};et.attribute=H,H&&H.data&&(et.data=H.data),K[z]=et,I++}c.attributes=K,c.attributesNum=I,c.index=B}function _(){let R=c.newAttributes;for(let G=0,J=R.length;G<J;G++)R[G]=0}function b(R){v(R,0)}function v(R,G){let J=c.newAttributes,B=c.enabledAttributes,K=c.attributeDivisors;J[R]=1,B[R]===0&&(n.enableVertexAttribArray(R),B[R]=1),K[R]!==G&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,G),K[R]=G)}function M(){let R=c.newAttributes,G=c.enabledAttributes;for(let J=0,B=G.length;J<B;J++)G[J]!==R[J]&&(n.disableVertexAttribArray(J),G[J]=0)}function A(R,G,J,B,K,Q,I){I===!0?n.vertexAttribIPointer(R,G,J,K,Q):n.vertexAttribPointer(R,G,J,B,K,Q)}function k(R,G,J,B){if(i.isWebGL2===!1&&(R.isInstancedMesh||B.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let K=B.attributes,Q=J.getAttributes(),I=G.defaultAttributeValues;for(let L in Q){let z=Q[L];if(z.location>=0){let V=K[L];if(V===void 0&&(L==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),L==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let H=V.normalized,et=V.itemSize,vt=e.get(V);if(vt===void 0)continue;let _t=vt.buffer,Mt=vt.type,Ct=vt.bytesPerElement,Lt=i.isWebGL2===!0&&(Mt===n.INT||Mt===n.UNSIGNED_INT||V.gpuType===Up);if(V.isInterleavedBufferAttribute){let Dt=V.data,ft=Dt.stride,he=V.offset;if(Dt.isInstancedInterleavedBuffer){for(let zt=0;zt<z.locationSize;zt++)v(z.location+zt,Dt.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let zt=0;zt<z.locationSize;zt++)b(z.location+zt);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let zt=0;zt<z.locationSize;zt++)A(z.location+zt,et/z.locationSize,Mt,H,ft*Ct,(he+et/z.locationSize*zt)*Ct,Lt)}else{if(V.isInstancedBufferAttribute){for(let Dt=0;Dt<z.locationSize;Dt++)v(z.location+Dt,V.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Dt=0;Dt<z.locationSize;Dt++)b(z.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Dt=0;Dt<z.locationSize;Dt++)A(z.location+Dt,et/z.locationSize,Mt,H,et*Ct,et/z.locationSize*Dt*Ct,Lt)}}else if(I!==void 0){let H=I[L];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(z.location,H);break;case 3:n.vertexAttrib3fv(z.location,H);break;case 4:n.vertexAttrib4fv(z.location,H);break;default:n.vertexAttrib1fv(z.location,H)}}}}M()}function w(){C();for(let R in a){let G=a[R];for(let J in G){let B=G[J];for(let K in B)x(B[K].object),delete B[K];delete G[J]}delete a[R]}}function E(R){if(a[R.id]===void 0)return;let G=a[R.id];for(let J in G){let B=G[J];for(let K in B)x(B[K].object),delete B[K];delete G[J]}delete a[R.id]}function T(R){for(let G in a){let J=a[G];if(J[R.id]===void 0)continue;let B=J[R.id];for(let K in B)x(B[K].object),delete B[K];delete J[R.id]}}function C(){U(),u=!0,c!==l&&(c=l,p(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:C,resetDefaultState:U,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:b,disableUnusedAttributes:M}}function F1(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}function a(u,f){n.drawArrays(r,u,f),e.update(f,r,1)}function l(u,f,h){if(h===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,u,f,h),e.update(f,r,h)}function c(u,f,h){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h;x++)this.render(u[x],f[x]);else{p.multiDrawArraysWEBGL(r,u,0,f,0,h);let x=0;for(let y=0;y<h;y++)x+=f[y];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function B1(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=h>0,b=o||t.has("OES_texture_float"),v=_&&b,M=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:h,maxTextureSize:p,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:S,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:v,maxSamples:M}}function V1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Wn,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let S=r?0:i,_=S*4,b=m.clippingState||null;l.value=b,b=u(x,h,_,p);for(let v=0;v!==_;++v)b[v]=e[v];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,p,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let m=p+y*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=p;_!==y;++_,b+=4)o.copy(f[_]).applyMatrix4(S,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function G1(n){let t=new WeakMap;function e(o,a){return a===qh?o.mapping=_o:a===Xh&&(o.mapping=Mo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===qh||a===Xh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new eu(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var To=class extends Yl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mo=4,Jf=[.125,.215,.35,.446,.526,.582],wr=20,Uh=new To,Kf=new Gt,Nh=null,Oh=0,zh=0,_r=(1+Math.sqrt(5))/2,lo=1/_r,Qf=[new lt(1,1,1),new lt(-1,1,1),new lt(1,1,-1),new lt(-1,1,-1),new lt(0,_r,lo),new lt(0,_r,-lo),new lt(lo,0,_r),new lt(-lo,0,_r),new lt(_r,lo,0),new lt(-_r,lo,0)],Zl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Nh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nh,Oh,zh),t.scissorTest=!1,bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_o||t.mapping===Mo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Ma,format:Di,colorSpace:ms,depthBuffer:!1},s=tp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H1(r)),this._blurMaterial=W1(r,t,e)}return s}_compileMaterial(t){let e=new Wt(this._lodPlanes[0],t);this._renderer.compile(e,Uh)}_sceneToCubeUV(t,e,i,s){let a=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Kf),u.toneMapping=Vs,u.autoClear=!1;let p=new re({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),x=new Wt(new On,p),y=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,y=!0):(p.color.copy(Kf),y=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;bl(s,S*_,m>2?_:0,_,_),u.setRenderTarget(s),y&&u.render(x,a),u.render(t,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===_o||t.mapping===Mo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ep());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Uh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Qf[(s-1)%Qf.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Wt(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*wr-1),y=r/x,g=isFinite(r)?1+Math.floor(u*y):wr;g>wr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wr}`);let m=[],S=0;for(let A=0;A<wr;++A){let k=A/y,w=Math.exp(-k*k/2);m.push(w),A===0?S+=w:A<g&&(S+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/S;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=x,h.mipInt.value=_-i;let b=this._sizeLods[s],v=3*b*(s>_-mo?s-_+mo:0),M=4*(this._cubeSize-b);bl(e,v,M,3*b,2*b),l.setRenderTarget(e),l.render(f,Uh)}};function H1(n){let t=[],e=[],i=[],s=n,r=n-mo+1+Jf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-mo?l=Jf[o-n+mo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,y=3,g=2,m=1,S=new Float32Array(y*x*p),_=new Float32Array(g*x*p),b=new Float32Array(m*x*p);for(let M=0;M<p;M++){let A=M%3*2/3-1,k=M>2?0:-1,w=[A,k,0,A+2/3,k,0,A+2/3,k+1,0,A,k,0,A+2/3,k+1,0,A,k+1,0];S.set(w,y*x*M),_.set(h,g*x*M);let E=[M,M,M,M,M,M];b.set(E,m*x*M)}let v=new Ue;v.setAttribute("position",new qe(S,y)),v.setAttribute("uv",new qe(_,g)),v.setAttribute("faceIndex",new qe(b,m)),t.push(v),s>mo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tp(n,t,e){let i=new ti(n,t,e);return i.texture.mapping=cc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function W1(n,t,e){let i=new Float32Array(wr),s=new lt(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:wr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function ep(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function np(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function Iu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function q1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===qh||l===Xh,u=l===_o||l===Mo;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Zl(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||u&&f&&s(f)){e===null&&(e=new Zl(n));let h=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,h),a.addEventListener("dispose",r),h.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function X1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $1(n,t,e,i){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);for(let x in h.morphAttributes){let y=h.morphAttributes[x];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let x in h)t.update(h[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let y=p[x];for(let g=0,m=y.length;g<m;g++)t.update(y[g],n.ARRAY_BUFFER)}}function c(f){let h=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let S=p.array;y=p.version;for(let _=0,b=S.length;_<b;_+=3){let v=S[_+0],M=S[_+1],A=S[_+2];h.push(v,M,M,A,A,v)}}else if(x!==void 0){let S=x.array;y=x.version;for(let _=0,b=S.length/3-1;_<b;_+=3){let v=_+0,M=_+1,A=_+2;h.push(v,M,M,A,A,v)}}else return;let g=new(Xp(h)?$l:Xl)(h,1);g.version=y;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Y1(n,t,e,i){let s=i.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function u(p,x){n.drawElements(r,x,a,p*l),e.update(x,r,1)}function f(p,x,y){if(y===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,x,a,p*l,y),e.update(x,r,y)}function h(p,x,y){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<y;m++)this.render(p[m]/l,x[m]);else{g.multiDrawElementsWEBGL(r,x,0,a,p,0,y);let m=0;for(let S=0;S<y;S++)m+=x[S];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=h}function j1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Z1(n,t){return n[0]-t[0]}function J1(n,t){return Math.abs(t[1])-Math.abs(n[1])}function K1(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new gn,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,f){let h=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=p!==void 0?p.length:0,y=r.get(u);if(y===void 0||y.count!==x){let R=function(){C.dispose(),r.delete(u),u.removeEventListener("dispose",R)};y!==void 0&&y.texture.dispose();let S=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,v=u.morphAttributes.position||[],M=u.morphAttributes.normal||[],A=u.morphAttributes.color||[],k=0;S===!0&&(k=1),_===!0&&(k=2),b===!0&&(k=3);let w=u.attributes.position.count*k,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*E*4*x),C=new Wl(T,w,E,x);C.type=Fs,C.needsUpdate=!0;let U=k*4;for(let G=0;G<x;G++){let J=v[G],B=M[G],K=A[G],Q=w*E*4*G;for(let I=0;I<J.count;I++){let L=I*U;S===!0&&(o.fromBufferAttribute(J,I),T[Q+L+0]=o.x,T[Q+L+1]=o.y,T[Q+L+2]=o.z,T[Q+L+3]=0),_===!0&&(o.fromBufferAttribute(B,I),T[Q+L+4]=o.x,T[Q+L+5]=o.y,T[Q+L+6]=o.z,T[Q+L+7]=0),b===!0&&(o.fromBufferAttribute(K,I),T[Q+L+8]=o.x,T[Q+L+9]=o.y,T[Q+L+10]=o.z,T[Q+L+11]=K.itemSize===4?o.w:1)}}y={count:x,texture:C,size:new te(w,E)},r.set(u,y),u.addEventListener("dispose",R)}let g=0;for(let S=0;S<h.length;S++)g+=h[S];let m=u.morphTargetsRelative?1:1-g;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",h),f.getUniforms().setValue(n,"morphTargetsTexture",y.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let p=h===void 0?0:h.length,x=i[u.id];if(x===void 0||x.length!==p){x=[];for(let _=0;_<p;_++)x[_]=[_,0];i[u.id]=x}for(let _=0;_<p;_++){let b=x[_];b[0]=_,b[1]=h[_]}x.sort(J1);for(let _=0;_<8;_++)_<p&&x[_][1]?(a[_][0]=x[_][0],a[_][1]=x[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Z1);let y=u.morphAttributes.position,g=u.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let b=a[_],v=b[0],M=b[1];v!==Number.MAX_SAFE_INTEGER&&M?(y&&u.getAttribute("morphTarget"+_)!==y[v]&&u.setAttribute("morphTarget"+_,y[v]),g&&u.getAttribute("morphNormal"+_)!==g[v]&&u.setAttribute("morphNormal"+_,g[v]),s[_]=M,m+=M):(y&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),g&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),s[_]=0)}let S=u.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",S),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Q1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Jl=class extends di{constructor(t,e,i,s,r,o,a,l,c,u){if(u=u!==void 0?u:Tr,u!==Tr&&u!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Tr&&(i=zs),i===void 0&&u===wo&&(i=br),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zp=new di,Jp=new Jl(1,1);Jp.compareFunction=Wp;var Kp=new Wl,Qp=new Qh,tm=new jl,ip=[],sp=[],rp=new Float32Array(16),op=new Float32Array(9),ap=new Float32Array(4);function Co(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ip[s];if(r===void 0&&(r=new Float32Array(s),ip[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function an(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function uc(n,t){let e=sp[t];e===void 0&&(e=new Int32Array(t),sp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function t_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function s_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,i))return;ap.set(i),n.uniformMatrix2fv(this.addr,!1,ap),ln(e,i)}}function r_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,i))return;op.set(i),n.uniformMatrix3fv(this.addr,!1,op),ln(e,i)}}function o_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,i))return;rp.set(i),n.uniformMatrix4fv(this.addr,!1,rp),ln(e,i)}}function a_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function u_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Jp:Zp;e.setTexture2D(t||r,s)}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qp,s)}function x_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||tm,s)}function y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kp,s)}function v_(n){switch(n){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}function __(n,t){n.uniform1fv(this.addr,t)}function M_(n,t){let e=Co(t,this.size,2);n.uniform2fv(this.addr,e)}function w_(n,t){let e=Co(t,this.size,3);n.uniform3fv(this.addr,e)}function S_(n,t){let e=Co(t,this.size,4);n.uniform4fv(this.addr,e)}function b_(n,t){let e=Co(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function T_(n,t){let e=Co(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function E_(n,t){let e=Co(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function A_(n,t){n.uniform1iv(this.addr,t)}function C_(n,t){n.uniform2iv(this.addr,t)}function R_(n,t){n.uniform3iv(this.addr,t)}function P_(n,t){n.uniform4iv(this.addr,t)}function L_(n,t){n.uniform1uiv(this.addr,t)}function I_(n,t){n.uniform2uiv(this.addr,t)}function D_(n,t){n.uniform3uiv(this.addr,t)}function k_(n,t){n.uniform4uiv(this.addr,t)}function U_(n,t,e){let i=this.cache,s=t.length,r=uc(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zp,r[o])}function N_(n,t,e){let i=this.cache,s=t.length,r=uc(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qp,r[o])}function O_(n,t,e){let i=this.cache,s=t.length,r=uc(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tm,r[o])}function z_(n,t,e){let i=this.cache,s=t.length,r=uc(e,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kp,r[o])}function F_(n){switch(n){case 5126:return __;case 35664:return M_;case 35665:return w_;case 35666:return S_;case 35674:return b_;case 35675:return T_;case 35676:return E_;case 5124:case 35670:return A_;case 35667:case 35671:return C_;case 35668:case 35672:return R_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return I_;case 36295:return D_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return z_}}var nu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}},iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function lp(n,t){n.seq.push(t),n.map[t.id]=t}function B_(n,t,e){let i=n.name,s=i.length;for(Fh.lastIndex=0;;){let r=Fh.exec(i),o=Fh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lp(e,c===void 0?new nu(a,n,t):new iu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new su(a),lp(e,f)),e=f}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);B_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function cp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var V_=37297,G_=0;function H_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function W_(n){let t=Re.getPrimaries(Re.workingColorSpace),e=Re.getPrimaries(n),i;switch(t===e?i="":t===zl&&e===Ol?i="LinearDisplayP3ToLinearSRGB":t===Ol&&e===zl&&(i="LinearSRGBToLinearDisplayP3"),n){case ms:case hc:return[i,"LinearTransferOETF"];case on:case Pu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function hp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+H_(n.getShaderSource(t),o)}else return s}function q_(n,t){let e=W_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function X_(n,t){let e;switch(t){case J0:e="Linear";break;case K0:e="Reinhard";break;case Q0:e="OptimizedCineon";break;case tx:e="ACESFilmic";break;case nx:e="AgX";break;case ex:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function $_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(go).join(`
`)}function Y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(go).join(`
`)}function j_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Z_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function go(n){return n!==""}function up(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(J_,Q_)}var K_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Q_(n,t){let e=pe[t];if(e===void 0){let i=K_.get(t);if(i!==void 0)e=pe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ru(e)}var tM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(n){return n.replace(tM,eM)}function eM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function nM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ip?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===T0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ds&&(t="SHADOWMAP_TYPE_VSM"),t}function iM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _o:case Mo:t="ENVMAP_TYPE_CUBE";break;case cc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Mo&&(t="ENVMAP_MODE_REFRACTION"),t}function rM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Dp:t="ENVMAP_BLENDING_MULTIPLY";break;case j0:t="ENVMAP_BLENDING_MIX";break;case Z0:t="ENVMAP_BLENDING_ADD";break}return t}function oM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function aM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=nM(e),c=iM(e),u=sM(e),f=rM(e),h=oM(e),p=e.isWebGL2?"":$_(e),x=Y_(e),y=j_(r),g=s.createProgram(),m,S,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(go).join(`
`),m.length>0&&(m+=`
`),S=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(go).join(`
`),S.length>0&&(S+=`
`)):(m=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),S=[p,pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vs?"#define TONE_MAPPING":"",e.toneMapping!==Vs?pe.tonemapping_pars_fragment:"",e.toneMapping!==Vs?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,q_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),o=ru(o),o=up(o,e),o=dp(o,e),a=ru(a),a=up(a,e),a=dp(a,e),o=fp(o),a=fp(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let b=_+m+o,v=_+S+a,M=cp(s,s.VERTEX_SHADER,b),A=cp(s,s.FRAGMENT_SHADER,v);s.attachShader(g,M),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function k(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g).trim(),R=s.getShaderInfoLog(M).trim(),G=s.getShaderInfoLog(A).trim(),J=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{let K=hp(s,M,"vertex"),Q=hp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+U+`
`+K+`
`+Q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(R===""||G==="")&&(B=!1);B&&(C.diagnostics={runnable:J,programLog:U,vertexShader:{log:R,prefix:m},fragmentShader:{log:G,prefix:S}})}s.deleteShader(M),s.deleteShader(A),w=new vo(s,g),E=Z_(s,g)}let w;this.getUniforms=function(){return w===void 0&&k(this),w};let E;this.getAttributes=function(){return E===void 0&&k(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,V_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var lM=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new au(t),e.set(t,i)),i}},au=class{constructor(t){this.id=lM++,this.code=t,this.usedTimes=0}};function cM(n,t,e,i,s,r,o){let a=new Sa,l=new ou,c=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return w===0?"uv":`uv${w}`}function g(w,E,T,C,U){let R=C.fog,G=U.geometry,J=w.isMeshStandardMaterial?C.environment:null,B=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),K=B&&B.mapping===cc?B.image.height:null,Q=x[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let I=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,L=I!==void 0?I.length:0,z=0;G.morphAttributes.position!==void 0&&(z=1),G.morphAttributes.normal!==void 0&&(z=2),G.morphAttributes.color!==void 0&&(z=3);let V,H,et,vt;if(Q){let He=Hi[Q];V=He.vertexShader,H=He.fragmentShader}else V=w.vertexShader,H=w.fragmentShader,l.update(w),et=l.getVertexShaderID(w),vt=l.getFragmentShaderID(w);let _t=n.getRenderTarget(),Mt=U.isInstancedMesh===!0,Ct=U.isBatchedMesh===!0,Lt=!!w.map,Dt=!!w.matcap,ft=!!B,he=!!w.aoMap,zt=!!w.lightMap,X=!!w.bumpMap,nt=!!w.normalMap,ut=!!w.displacementMap,Z=!!w.emissiveMap,D=!!w.metalnessMap,P=!!w.roughnessMap,j=w.anisotropy>0,at=w.clearcoat>0,d=w.iridescence>0,N=w.sheen>0,q=w.transmission>0,$=j&&!!w.anisotropyMap,st=at&&!!w.clearcoatMap,tt=at&&!!w.clearcoatNormalMap,ot=at&&!!w.clearcoatRoughnessMap,ct=d&&!!w.iridescenceMap,bt=d&&!!w.iridescenceThicknessMap,kt=N&&!!w.sheenColorMap,Rt=N&&!!w.sheenRoughnessMap,wt=!!w.specularMap,Tt=!!w.specularColorMap,Nt=!!w.specularIntensityMap,ce=q&&!!w.transmissionMap,Me=q&&!!w.thicknessMap,se=!!w.gradientMap,Pt=!!w.alphaMap,it=w.alphaTest>0,Y=!!w.alphaHash,O=!!w.extensions,pt=!!G.attributes.uv1,Et=!!G.attributes.uv2,It=!!G.attributes.uv3,Ot=Vs;return w.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Ot=n.toneMapping),{isWebGL2:u,shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:V,fragmentShader:H,defines:w.defines,customVertexShaderID:et,customFragmentShaderID:vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ct,instancing:Mt,instancingColor:Mt&&U.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:ms,map:Lt,matcap:Dt,envMap:ft,envMapMode:ft&&B.mapping,envMapCubeUVHeight:K,aoMap:he,lightMap:zt,bumpMap:X,normalMap:nt,displacementMap:h&&ut,emissiveMap:Z,normalMapObjectSpace:nt&&w.normalMapType===px,normalMapTangentSpace:nt&&w.normalMapType===Hp,metalnessMap:D,roughnessMap:P,anisotropy:j,anisotropyMap:$,clearcoat:at,clearcoatMap:st,clearcoatNormalMap:tt,clearcoatRoughnessMap:ot,iridescence:d,iridescenceMap:ct,iridescenceThicknessMap:bt,sheen:N,sheenColorMap:kt,sheenRoughnessMap:Rt,specularMap:wt,specularColorMap:Tt,specularIntensityMap:Nt,transmission:q,transmissionMap:ce,thicknessMap:Me,gradientMap:se,opaque:w.transparent===!1&&w.blending===xo,alphaMap:Pt,alphaTest:it,alphaHash:Y,combine:w.combine,mapUv:Lt&&y(w.map.channel),aoMapUv:he&&y(w.aoMap.channel),lightMapUv:zt&&y(w.lightMap.channel),bumpMapUv:X&&y(w.bumpMap.channel),normalMapUv:nt&&y(w.normalMap.channel),displacementMapUv:ut&&y(w.displacementMap.channel),emissiveMapUv:Z&&y(w.emissiveMap.channel),metalnessMapUv:D&&y(w.metalnessMap.channel),roughnessMapUv:P&&y(w.roughnessMap.channel),anisotropyMapUv:$&&y(w.anisotropyMap.channel),clearcoatMapUv:st&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:tt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&y(w.sheenRoughnessMap.channel),specularMapUv:wt&&y(w.specularMap.channel),specularColorMapUv:Tt&&y(w.specularColorMap.channel),specularIntensityMapUv:Nt&&y(w.specularIntensityMap.channel),transmissionMapUv:ce&&y(w.transmissionMap.channel),thicknessMapUv:Me&&y(w.thicknessMap.channel),alphaMapUv:Pt&&y(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(nt||j),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:pt,vertexUv2s:Et,vertexUv3s:It,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Lt||Pt),fog:!!R,useFog:w.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:z,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Lt&&w.map.isVideoTexture===!0&&Re.getTransfer(w.map.colorSpace)===ke,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pe,flipSided:w.side===Rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:O&&w.extensions.derivatives===!0,extensionFragDepth:O&&w.extensions.fragDepth===!0,extensionDrawBuffers:O&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:O&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:O&&w.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function m(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)E.push(T),E.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(S(E,w),_(E,w),E.push(n.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function S(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function _(w,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function b(w){let E=x[w.type],T;if(E){let C=Hi[E];T=Kx.clone(C.uniforms)}else T=w.uniforms;return T}function v(w,E){let T;for(let C=0,U=c.length;C<U;C++){let R=c[C];if(R.cacheKey===E){T=R,++T.usedTimes;break}}return T===void 0&&(T=new aM(n,E,w,r),c.push(T)),T}function M(w){if(--w.usedTimes===0){let E=c.indexOf(w);c[E]=c[c.length-1],c.pop(),w.destroy()}}function A(w){l.remove(w)}function k(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:v,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:k}}function hM(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function uM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,h,p,x,y,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=p,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=y,m.group=g),t++,m}function a(f,h,p,x,y,g){let m=o(f,h,p,x,y,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(f,h,p,x,y,g){let m=o(f,h,p,x,y,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,h){e.length>1&&e.sort(f||uM),i.length>1&&i.sort(h||mp),s.length>1&&s.sort(h||mp)}function u(){for(let f=t,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function dM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new gp,n.set(i,[o])):s>=r.length?(o=new gp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function fM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new lt,color:new Gt};break;case"SpotLight":e={position:new lt,direction:new lt,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new lt,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new lt,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return n[t.id]=e,e}}}function pM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var mM=0;function gM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xM(n,t){let e=new fM,i=pM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new lt);let r=new lt,o=new ve,a=new ve;function l(u,f){let h=0,p=0,x=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let y=0,g=0,m=0,S=0,_=0,b=0,v=0,M=0,A=0,k=0,w=0;u.sort(gM);let E=f===!0?Math.PI:1;for(let C=0,U=u.length;C<U;C++){let R=u[C],G=R.color,J=R.intensity,B=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*J*E,p+=G.g*J*E,x+=G.b*J*E;else if(R.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(R.sh.coefficients[Q],J);w++}else if(R.isDirectionalLight){let Q=e.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity*E),R.castShadow){let I=R.shadow,L=i.get(R);L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,s.directionalShadow[y]=L,s.directionalShadowMap[y]=K,s.directionalShadowMatrix[y]=R.shadow.matrix,b++}s.directional[y]=Q,y++}else if(R.isSpotLight){let Q=e.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(G).multiplyScalar(J*E),Q.distance=B,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,s.spot[m]=Q;let I=R.shadow;if(R.map&&(s.spotLightMap[A]=R.map,A++,I.updateMatrices(R),R.castShadow&&k++),s.spotLightMatrix[m]=I.matrix,R.castShadow){let L=i.get(R);L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,s.spotShadow[m]=L,s.spotShadowMap[m]=K,M++}m++}else if(R.isRectAreaLight){let Q=e.get(R);Q.color.copy(G).multiplyScalar(J),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),s.rectArea[S]=Q,S++}else if(R.isPointLight){let Q=e.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity*E),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){let I=R.shadow,L=i.get(R);L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,L.shadowCameraNear=I.camera.near,L.shadowCameraFar=I.camera.far,s.pointShadow[g]=L,s.pointShadowMap[g]=K,s.pointShadowMatrix[g]=R.shadow.matrix,v++}s.point[g]=Q,g++}else if(R.isHemisphereLight){let Q=e.get(R);Q.skyColor.copy(R.color).multiplyScalar(J*E),Q.groundColor.copy(R.groundColor).multiplyScalar(J*E),s.hemi[_]=Q,_++}}S>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=h,s.ambient[1]=p,s.ambient[2]=x;let T=s.hash;(T.directionalLength!==y||T.pointLength!==g||T.spotLength!==m||T.rectAreaLength!==S||T.hemiLength!==_||T.numDirectionalShadows!==b||T.numPointShadows!==v||T.numSpotShadows!==M||T.numSpotMaps!==A||T.numLightProbes!==w)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=S,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=v,s.pointShadowMap.length=v,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=v,s.spotLightMatrix.length=M+A-k,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=w,T.directionalLength=y,T.pointLength=g,T.spotLength=m,T.rectAreaLength=S,T.hemiLength=_,T.numDirectionalShadows=b,T.numPointShadows=v,T.numSpotShadows=M,T.numSpotMaps=A,T.numLightProbes=w,s.version=mM++)}function c(u,f){let h=0,p=0,x=0,y=0,g=0,m=f.matrixWorldInverse;for(let S=0,_=u.length;S<_;S++){let b=u[S];if(b.isDirectionalLight){let v=s.directional[h];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(b.isSpotLight){let v=s.spot[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),x++}else if(b.isRectAreaLight){let v=s.rectArea[y];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),o.copy(b.matrixWorld),o.premultiply(m),a.extractRotation(o),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let v=s.point[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let v=s.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function xp(n,t){let e=new xM(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function l(f){e.setup(i,f)}function c(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yM(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new xp(n,t),e.set(r,[l])):o>=a.length?(l=new xp(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var lu=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cu=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_M=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function MM(n,t,e){let i=new ba,s=new te,r=new te,o=new gn,a=new lu({depthPacking:fx}),l=new cu,c={},u=e.maxTextureSize,f={[Hs]:Rn,[Rn]:Hs,[Pe]:Pe},h=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:vM,fragmentShader:_M}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ue;x.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Wt(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ip;let m=this.type;this.render=function(M,A,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Bs),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=m!==ds&&this.type===ds,R=m===ds&&this.type!==ds;for(let G=0,J=M.length;G<J;G++){let B=M[G],K=B.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Q=K.getFrameExtents();if(s.multiply(Q),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,K.mapSize.y=r.y)),K.map===null||U===!0||R===!0){let L=this.type!==ds?{minFilter:mn,magFilter:mn}:{};K.map!==null&&K.map.dispose(),K.map=new ti(s.x,s.y,L),K.map.texture.name=B.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let I=K.getViewportCount();for(let L=0;L<I;L++){let z=K.getViewport(L);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),C.viewport(o),K.updateMatrices(B,L),i=K.getFrustum(),b(A,k,K.camera,B,this.type)}K.isPointLightShadow!==!0&&this.type===ds&&S(K,k),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,E,T)};function S(M,A){let k=t.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ti(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,k,h,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,k,p,y,null)}function _(M,A,k,w){let E=null,T=k.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)E=T;else if(E=k.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let C=E.uuid,U=A.uuid,R=c[C];R===void 0&&(R={},c[C]=R);let G=R[U];G===void 0&&(G=E.clone(),R[U]=G,A.addEventListener("dispose",v)),E=G}if(E.visible=A.visible,E.wireframe=A.wireframe,w===ds?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:f[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,k.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=n.properties.get(E);C.light=k}return E}function b(M,A,k,w,E){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===ds)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld);let U=t.update(M),R=M.material;if(Array.isArray(R)){let G=U.groups;for(let J=0,B=G.length;J<B;J++){let K=G[J],Q=R[K.materialIndex];if(Q&&Q.visible){let I=_(M,Q,w,E);M.onBeforeShadow(n,M,A,k,U,I,K),n.renderBufferDirect(k,null,U,I,M,K),M.onAfterShadow(n,M,A,k,U,I,K)}}}else if(R.visible){let G=_(M,R,w,E);M.onBeforeShadow(n,M,A,k,U,G,null),n.renderBufferDirect(k,null,U,G,M,null),M.onAfterShadow(n,M,A,k,U,G,null)}}let C=M.children;for(let U=0,R=C.length;U<R;U++)b(C[U],A,k,w,E)}function v(M){M.target.removeEventListener("dispose",v);for(let k in c){let w=c[k],E=M.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function wM(n,t,e){let i=e.isWebGL2;function s(){let it=!1,Y=new gn,O=null,pt=new gn(0,0,0,0);return{setMask:function(Et){O!==Et&&!it&&(n.colorMask(Et,Et,Et,Et),O=Et)},setLocked:function(Et){it=Et},setClear:function(Et,It,Ot,Qt,He){He===!0&&(Et*=Qt,It*=Qt,Ot*=Qt),Y.set(Et,It,Ot,Qt),pt.equals(Y)===!1&&(n.clearColor(Et,It,Ot,Qt),pt.copy(Y))},reset:function(){it=!1,O=null,pt.set(-1,0,0,0)}}}function r(){let it=!1,Y=null,O=null,pt=null;return{setTest:function(Et){Et?Ct(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(Et){Y!==Et&&!it&&(n.depthMask(Et),Y=Et)},setFunc:function(Et){if(O!==Et){switch(Et){case G0:n.depthFunc(n.NEVER);break;case H0:n.depthFunc(n.ALWAYS);break;case W0:n.depthFunc(n.LESS);break;case Dl:n.depthFunc(n.LEQUAL);break;case q0:n.depthFunc(n.EQUAL);break;case X0:n.depthFunc(n.GEQUAL);break;case $0:n.depthFunc(n.GREATER);break;case Y0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=Et}},setLocked:function(Et){it=Et},setClear:function(Et){pt!==Et&&(n.clearDepth(Et),pt=Et)},reset:function(){it=!1,Y=null,O=null,pt=null}}}function o(){let it=!1,Y=null,O=null,pt=null,Et=null,It=null,Ot=null,Qt=null,He=null;return{setTest:function(we){it||(we?Ct(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(we){Y!==we&&!it&&(n.stencilMask(we),Y=we)},setFunc:function(we,_n,ai){(O!==we||pt!==_n||Et!==ai)&&(n.stencilFunc(we,_n,ai),O=we,pt=_n,Et=ai)},setOp:function(we,_n,ai){(It!==we||Ot!==_n||Qt!==ai)&&(n.stencilOp(we,_n,ai),It=we,Ot=_n,Qt=ai)},setLocked:function(we){it=we},setClear:function(we){He!==we&&(n.clearStencil(we),He=we)},reset:function(){it=!1,Y=null,O=null,pt=null,Et=null,It=null,Ot=null,Qt=null,He=null}}}let a=new s,l=new r,c=new o,u=new WeakMap,f=new WeakMap,h={},p={},x=new WeakMap,y=[],g=null,m=!1,S=null,_=null,b=null,v=null,M=null,A=null,k=null,w=new Gt(0,0,0),E=0,T=!1,C=null,U=null,R=null,G=null,J=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Q=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(I)[1]),K=Q>=1):I.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),K=Q>=2);let L=null,z={},V=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),et=new gn().fromArray(V),vt=new gn().fromArray(H);function _t(it,Y,O,pt){let Et=new Uint8Array(4),It=n.createTexture();n.bindTexture(it,It),n.texParameteri(it,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(it,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<O;Ot++)i&&(it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY)?n.texImage3D(Y,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(Y+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return It}let Mt={};Mt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Mt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ct(n.DEPTH_TEST),l.setFunc(Dl),Z(!1),D(Jd),Ct(n.CULL_FACE),nt(Bs);function Ct(it){h[it]!==!0&&(n.enable(it),h[it]=!0)}function Lt(it){h[it]!==!1&&(n.disable(it),h[it]=!1)}function Dt(it,Y){return p[it]!==Y?(n.bindFramebuffer(it,Y),p[it]=Y,i&&(it===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Y),it===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Y)),!0):!1}function ft(it,Y){let O=y,pt=!1;if(it)if(O=x.get(Y),O===void 0&&(O=[],x.set(Y,O)),it.isWebGLMultipleRenderTargets){let Et=it.texture;if(O.length!==Et.length||O[0]!==n.COLOR_ATTACHMENT0){for(let It=0,Ot=Et.length;It<Ot;It++)O[It]=n.COLOR_ATTACHMENT0+It;O.length=Et.length,pt=!0}}else O[0]!==n.COLOR_ATTACHMENT0&&(O[0]=n.COLOR_ATTACHMENT0,pt=!0);else O[0]!==n.BACK&&(O[0]=n.BACK,pt=!0);pt&&(e.isWebGL2?n.drawBuffers(O):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(O))}function he(it){return g!==it?(n.useProgram(it),g=it,!0):!1}let zt={[Mr]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[C0]:n.FUNC_REVERSE_SUBTRACT};if(i)zt[tf]=n.MIN,zt[ef]=n.MAX;else{let it=t.get("EXT_blend_minmax");it!==null&&(zt[tf]=it.MIN_EXT,zt[ef]=it.MAX_EXT)}let X={[R0]:n.ZERO,[P0]:n.ONE,[L0]:n.SRC_COLOR,[Hh]:n.SRC_ALPHA,[O0]:n.SRC_ALPHA_SATURATE,[U0]:n.DST_COLOR,[D0]:n.DST_ALPHA,[I0]:n.ONE_MINUS_SRC_COLOR,[Wh]:n.ONE_MINUS_SRC_ALPHA,[N0]:n.ONE_MINUS_DST_COLOR,[k0]:n.ONE_MINUS_DST_ALPHA,[z0]:n.CONSTANT_COLOR,[F0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[V0]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(it,Y,O,pt,Et,It,Ot,Qt,He,we){if(it===Bs){m===!0&&(Lt(n.BLEND),m=!1);return}if(m===!1&&(Ct(n.BLEND),m=!0),it!==E0){if(it!==S||we!==T){if((_!==Mr||M!==Mr)&&(n.blendEquation(n.FUNC_ADD),_=Mr,M=Mr),we)switch(it){case xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case va:n.blendFunc(n.ONE,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}else switch(it){case xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case va:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",it);break}b=null,v=null,A=null,k=null,w.set(0,0,0),E=0,S=it,T=we}return}Et=Et||Y,It=It||O,Ot=Ot||pt,(Y!==_||Et!==M)&&(n.blendEquationSeparate(zt[Y],zt[Et]),_=Y,M=Et),(O!==b||pt!==v||It!==A||Ot!==k)&&(n.blendFuncSeparate(X[O],X[pt],X[It],X[Ot]),b=O,v=pt,A=It,k=Ot),(Qt.equals(w)===!1||He!==E)&&(n.blendColor(Qt.r,Qt.g,Qt.b,He),w.copy(Qt),E=He),S=it,T=!1}function ut(it,Y){it.side===Pe?Lt(n.CULL_FACE):Ct(n.CULL_FACE);let O=it.side===Rn;Y&&(O=!O),Z(O),it.blending===xo&&it.transparent===!1?nt(Bs):nt(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),l.setFunc(it.depthFunc),l.setTest(it.depthTest),l.setMask(it.depthWrite),a.setMask(it.colorWrite);let pt=it.stencilWrite;c.setTest(pt),pt&&(c.setMask(it.stencilWriteMask),c.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),c.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),j(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?Ct(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(it){C!==it&&(it?n.frontFace(n.CW):n.frontFace(n.CCW),C=it)}function D(it){it!==S0?(Ct(n.CULL_FACE),it!==U&&(it===Jd?n.cullFace(n.BACK):it===b0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),U=it}function P(it){it!==R&&(K&&n.lineWidth(it),R=it)}function j(it,Y,O){it?(Ct(n.POLYGON_OFFSET_FILL),(G!==Y||J!==O)&&(n.polygonOffset(Y,O),G=Y,J=O)):Lt(n.POLYGON_OFFSET_FILL)}function at(it){it?Ct(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function d(it){it===void 0&&(it=n.TEXTURE0+B-1),L!==it&&(n.activeTexture(it),L=it)}function N(it,Y,O){O===void 0&&(L===null?O=n.TEXTURE0+B-1:O=L);let pt=z[O];pt===void 0&&(pt={type:void 0,texture:void 0},z[O]=pt),(pt.type!==it||pt.texture!==Y)&&(L!==O&&(n.activeTexture(O),L=O),n.bindTexture(it,Y||Mt[it]),pt.type=it,pt.texture=Y)}function q(){let it=z[L];it!==void 0&&it.type!==void 0&&(n.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function ot(){try{n.texSubImage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function kt(){try{n.texStorage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Rt(){try{n.texStorage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Tt(){try{n.texImage3D.apply(n,arguments)}catch(it){console.error("THREE.WebGLState:",it)}}function Nt(it){et.equals(it)===!1&&(n.scissor(it.x,it.y,it.z,it.w),et.copy(it))}function ce(it){vt.equals(it)===!1&&(n.viewport(it.x,it.y,it.z,it.w),vt.copy(it))}function Me(it,Y){let O=f.get(Y);O===void 0&&(O=new WeakMap,f.set(Y,O));let pt=O.get(it);pt===void 0&&(pt=n.getUniformBlockIndex(Y,it.name),O.set(it,pt))}function se(it,Y){let pt=f.get(Y).get(it);u.get(Y)!==pt&&(n.uniformBlockBinding(Y,pt,it.__bindingPointIndex),u.set(Y,pt))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},L=null,z={},p={},x=new WeakMap,y=[],g=null,m=!1,S=null,_=null,b=null,v=null,M=null,A=null,k=null,w=new Gt(0,0,0),E=0,T=!1,C=null,U=null,R=null,G=null,J=null,et.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ct,disable:Lt,bindFramebuffer:Dt,drawBuffers:ft,useProgram:he,setBlending:nt,setMaterial:ut,setFlipSided:Z,setCullFace:D,setLineWidth:P,setPolygonOffset:j,setScissorTest:at,activeTexture:d,bindTexture:N,unbindTexture:q,compressedTexImage2D:$,compressedTexImage3D:st,texImage2D:wt,texImage3D:Tt,updateUBOMapping:Me,uniformBlockBinding:se,texStorage2D:kt,texStorage3D:Rt,texSubImage2D:tt,texSubImage3D:ot,compressedTexSubImage2D:ct,compressedTexSubImage3D:bt,scissor:Nt,viewport:ce,reset:Pt}}function SM(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,P){return p?new OffscreenCanvas(D,P):Vl("canvas")}function y(D,P,j,at){let d=1;if((D.width>at||D.height>at)&&(d=at/Math.max(D.width,D.height)),d<1||P===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let N=P?Bl:Math.floor,q=N(d*D.width),$=N(d*D.height);f===void 0&&(f=x(q,$));let st=j?x(q,$):f;return st.width=q,st.height=$,st.getContext("2d").drawImage(D,0,0,q,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+q+"x"+$+")."),st}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function g(D){return Jh(D.width)&&Jh(D.height)}function m(D){return a?!1:D.wrapS!==Ii||D.wrapT!==Ii||D.minFilter!==mn&&D.minFilter!==hi}function S(D,P){return D.generateMipmaps&&P&&D.minFilter!==mn&&D.minFilter!==hi}function _(D){n.generateMipmap(D)}function b(D,P,j,at,d=!1){if(a===!1)return P;if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let N=P;if(P===n.RED&&(j===n.FLOAT&&(N=n.R32F),j===n.HALF_FLOAT&&(N=n.R16F),j===n.UNSIGNED_BYTE&&(N=n.R8)),P===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(N=n.R8UI),j===n.UNSIGNED_SHORT&&(N=n.R16UI),j===n.UNSIGNED_INT&&(N=n.R32UI),j===n.BYTE&&(N=n.R8I),j===n.SHORT&&(N=n.R16I),j===n.INT&&(N=n.R32I)),P===n.RG&&(j===n.FLOAT&&(N=n.RG32F),j===n.HALF_FLOAT&&(N=n.RG16F),j===n.UNSIGNED_BYTE&&(N=n.RG8)),P===n.RGBA){let q=d?Nl:Re.getTransfer(at);j===n.FLOAT&&(N=n.RGBA32F),j===n.HALF_FLOAT&&(N=n.RGBA16F),j===n.UNSIGNED_BYTE&&(N=q===ke?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return(N===n.R16F||N===n.R32F||N===n.RG16F||N===n.RG32F||N===n.RGBA16F||N===n.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function v(D,P,j){return S(D,j)===!0||D.isFramebufferTexture&&D.minFilter!==mn&&D.minFilter!==hi?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function M(D){return D===mn||D===nf||D===uh?n.NEAREST:n.LINEAR}function A(D){let P=D.target;P.removeEventListener("dispose",A),w(P),P.isVideoTexture&&u.delete(P)}function k(D){let P=D.target;P.removeEventListener("dispose",k),T(P)}function w(D){let P=i.get(D);if(P.__webglInit===void 0)return;let j=D.source,at=h.get(j);if(at){let d=at[P.__cacheKey];d.usedTimes--,d.usedTimes===0&&E(D),Object.keys(at).length===0&&h.delete(j)}i.remove(D)}function E(D){let P=i.get(D);n.deleteTexture(P.__webglTexture);let j=D.source,at=h.get(j);delete at[P.__cacheKey],o.memory.textures--}function T(D){let P=D.texture,j=i.get(D),at=i.get(P);if(at.__webglTexture!==void 0&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let d=0;d<6;d++){if(Array.isArray(j.__webglFramebuffer[d]))for(let N=0;N<j.__webglFramebuffer[d].length;N++)n.deleteFramebuffer(j.__webglFramebuffer[d][N]);else n.deleteFramebuffer(j.__webglFramebuffer[d]);j.__webglDepthbuffer&&n.deleteRenderbuffer(j.__webglDepthbuffer[d])}else{if(Array.isArray(j.__webglFramebuffer))for(let d=0;d<j.__webglFramebuffer.length;d++)n.deleteFramebuffer(j.__webglFramebuffer[d]);else n.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&n.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&n.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let d=0;d<j.__webglColorRenderbuffer.length;d++)j.__webglColorRenderbuffer[d]&&n.deleteRenderbuffer(j.__webglColorRenderbuffer[d]);j.__webglDepthRenderbuffer&&n.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let d=0,N=P.length;d<N;d++){let q=i.get(P[d]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(P[d])}i.remove(P),i.remove(D)}let C=0;function U(){C=0}function R(){let D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function G(D){let P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function J(D,P){let j=i.get(D);if(D.isVideoTexture&&ut(D),D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){let at=D.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(j,D,P);return}}e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+P)}function B(D,P){let j=i.get(D);if(D.version>0&&j.__version!==D.version){et(j,D,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+P)}function K(D,P){let j=i.get(D);if(D.version>0&&j.__version!==D.version){et(j,D,P);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+P)}function Q(D,P){let j=i.get(D);if(D.version>0&&j.__version!==D.version){vt(j,D,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+P)}let I={[$h]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Yh]:n.MIRRORED_REPEAT},L={[mn]:n.NEAREST,[nf]:n.NEAREST_MIPMAP_NEAREST,[uh]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[ix]:n.LINEAR_MIPMAP_NEAREST,[_a]:n.LINEAR_MIPMAP_LINEAR},z={[mx]:n.NEVER,[Mx]:n.ALWAYS,[gx]:n.LESS,[Wp]:n.LEQUAL,[xx]:n.EQUAL,[_x]:n.GEQUAL,[yx]:n.GREATER,[vx]:n.NOTEQUAL};function V(D,P,j){if(j?(n.texParameteri(D,n.TEXTURE_WRAP_S,I[P.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,I[P.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,I[P.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,L[P.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,L[P.minFilter])):(n.texParameteri(D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(P.wrapS!==Ii||P.wrapT!==Ii)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(D,n.TEXTURE_MAG_FILTER,M(P.magFilter)),n.texParameteri(D,n.TEXTURE_MIN_FILTER,M(P.minFilter)),P.minFilter!==mn&&P.minFilter!==hi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),P.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,z[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let at=t.get("EXT_texture_filter_anisotropic");if(P.magFilter===mn||P.minFilter!==uh&&P.minFilter!==_a||P.type===Fs&&t.has("OES_texture_float_linear")===!1||a===!1&&P.type===Ma&&t.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||i.get(P).__currentAnisotropy)&&(n.texParameterf(D,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy)}}function H(D,P){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",A));let at=P.source,d=h.get(at);d===void 0&&(d={},h.set(at,d));let N=G(P);if(N!==D.__cacheKey){d[N]===void 0&&(d[N]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),d[N].usedTimes++;let q=d[D.__cacheKey];q!==void 0&&(d[D.__cacheKey].usedTimes--,q.usedTimes===0&&E(P)),D.__cacheKey=N,D.__webglTexture=d[N].texture}return j}function et(D,P,j){let at=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(at=n.TEXTURE_3D);let d=H(D,P),N=P.source;e.bindTexture(at,D.__webglTexture,n.TEXTURE0+j);let q=i.get(N);if(N.version!==q.__version||d===!0){e.activeTexture(n.TEXTURE0+j);let $=Re.getPrimaries(Re.workingColorSpace),st=P.colorSpace===ui?null:Re.getPrimaries(P.colorSpace),tt=P.colorSpace===ui||$===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ot=m(P)&&g(P.image)===!1,ct=y(P.image,ot,!1,s.maxTextureSize);ct=Z(P,ct);let bt=g(ct)||a,kt=r.convert(P.format,P.colorSpace),Rt=r.convert(P.type),wt=b(P.internalFormat,kt,Rt,P.colorSpace,P.isVideoTexture);V(at,P,bt);let Tt,Nt=P.mipmaps,ce=a&&P.isVideoTexture!==!0&&wt!==Vp,Me=q.__version===void 0||d===!0,se=v(P,ct,bt);if(P.isDepthTexture)wt=n.DEPTH_COMPONENT,a?P.type===Fs?wt=n.DEPTH_COMPONENT32F:P.type===zs?wt=n.DEPTH_COMPONENT24:P.type===br?wt=n.DEPTH24_STENCIL8:wt=n.DEPTH_COMPONENT16:P.type===Fs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===Tr&&wt===n.DEPTH_COMPONENT&&P.type!==Ru&&P.type!==zs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=zs,Rt=r.convert(P.type)),P.format===wo&&wt===n.DEPTH_COMPONENT&&(wt=n.DEPTH_STENCIL,P.type!==br&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=br,Rt=r.convert(P.type))),Me&&(ce?e.texStorage2D(n.TEXTURE_2D,1,wt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,wt,ct.width,ct.height,0,kt,Rt,null));else if(P.isDataTexture)if(Nt.length>0&&bt){ce&&Me&&e.texStorage2D(n.TEXTURE_2D,se,wt,Nt[0].width,Nt[0].height);for(let Pt=0,it=Nt.length;Pt<it;Pt++)Tt=Nt[Pt],ce?e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,Tt.width,Tt.height,kt,Rt,Tt.data):e.texImage2D(n.TEXTURE_2D,Pt,wt,Tt.width,Tt.height,0,kt,Rt,Tt.data);P.generateMipmaps=!1}else ce?(Me&&e.texStorage2D(n.TEXTURE_2D,se,wt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,kt,Rt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,wt,ct.width,ct.height,0,kt,Rt,ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ce&&Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,wt,Nt[0].width,Nt[0].height,ct.depth);for(let Pt=0,it=Nt.length;Pt<it;Pt++)Tt=Nt[Pt],P.format!==Di?kt!==null?ce?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,Tt.width,Tt.height,ct.depth,kt,Tt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Pt,wt,Tt.width,Tt.height,ct.depth,0,Tt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,Tt.width,Tt.height,ct.depth,kt,Rt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Pt,wt,Tt.width,Tt.height,ct.depth,0,kt,Rt,Tt.data)}else{ce&&Me&&e.texStorage2D(n.TEXTURE_2D,se,wt,Nt[0].width,Nt[0].height);for(let Pt=0,it=Nt.length;Pt<it;Pt++)Tt=Nt[Pt],P.format!==Di?kt!==null?ce?e.compressedTexSubImage2D(n.TEXTURE_2D,Pt,0,0,Tt.width,Tt.height,kt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,Pt,wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,Tt.width,Tt.height,kt,Rt,Tt.data):e.texImage2D(n.TEXTURE_2D,Pt,wt,Tt.width,Tt.height,0,kt,Rt,Tt.data)}else if(P.isDataArrayTexture)ce?(Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,wt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,kt,Rt,ct.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,ct.width,ct.height,ct.depth,0,kt,Rt,ct.data);else if(P.isData3DTexture)ce?(Me&&e.texStorage3D(n.TEXTURE_3D,se,wt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,kt,Rt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,wt,ct.width,ct.height,ct.depth,0,kt,Rt,ct.data);else if(P.isFramebufferTexture){if(Me)if(ce)e.texStorage2D(n.TEXTURE_2D,se,wt,ct.width,ct.height);else{let Pt=ct.width,it=ct.height;for(let Y=0;Y<se;Y++)e.texImage2D(n.TEXTURE_2D,Y,wt,Pt,it,0,kt,Rt,null),Pt>>=1,it>>=1}}else if(Nt.length>0&&bt){ce&&Me&&e.texStorage2D(n.TEXTURE_2D,se,wt,Nt[0].width,Nt[0].height);for(let Pt=0,it=Nt.length;Pt<it;Pt++)Tt=Nt[Pt],ce?e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,kt,Rt,Tt):e.texImage2D(n.TEXTURE_2D,Pt,wt,kt,Rt,Tt);P.generateMipmaps=!1}else ce?(Me&&e.texStorage2D(n.TEXTURE_2D,se,wt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,kt,Rt,ct)):e.texImage2D(n.TEXTURE_2D,0,wt,kt,Rt,ct);S(P,bt)&&_(at),q.__version=N.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function vt(D,P,j){if(P.image.length!==6)return;let at=H(D,P),d=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+j);let N=i.get(d);if(d.version!==N.__version||at===!0){e.activeTexture(n.TEXTURE0+j);let q=Re.getPrimaries(Re.workingColorSpace),$=P.colorSpace===ui?null:Re.getPrimaries(P.colorSpace),st=P.colorSpace===ui||q===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let tt=P.isCompressedTexture||P.image[0].isCompressedTexture,ot=P.image[0]&&P.image[0].isDataTexture,ct=[];for(let Pt=0;Pt<6;Pt++)!tt&&!ot?ct[Pt]=y(P.image[Pt],!1,!0,s.maxCubemapSize):ct[Pt]=ot?P.image[Pt].image:P.image[Pt],ct[Pt]=Z(P,ct[Pt]);let bt=ct[0],kt=g(bt)||a,Rt=r.convert(P.format,P.colorSpace),wt=r.convert(P.type),Tt=b(P.internalFormat,Rt,wt,P.colorSpace),Nt=a&&P.isVideoTexture!==!0,ce=N.__version===void 0||at===!0,Me=v(P,bt,kt);V(n.TEXTURE_CUBE_MAP,P,kt);let se;if(tt){Nt&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Tt,bt.width,bt.height);for(let Pt=0;Pt<6;Pt++){se=ct[Pt].mipmaps;for(let it=0;it<se.length;it++){let Y=se[it];P.format!==Di?Rt!==null?Nt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,it,0,0,Y.width,Y.height,Rt,Y.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,it,Tt,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,it,0,0,Y.width,Y.height,Rt,wt,Y.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,it,Tt,Y.width,Y.height,0,Rt,wt,Y.data)}}}else{se=P.mipmaps,Nt&&ce&&(se.length>0&&Me++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Tt,ct[0].width,ct[0].height));for(let Pt=0;Pt<6;Pt++)if(ot){Nt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ct[Pt].width,ct[Pt].height,Rt,wt,ct[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,ct[Pt].width,ct[Pt].height,0,Rt,wt,ct[Pt].data);for(let it=0;it<se.length;it++){let O=se[it].image[Pt].image;Nt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,it+1,0,0,O.width,O.height,Rt,wt,O.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,it+1,Tt,O.width,O.height,0,Rt,wt,O.data)}}else{Nt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Rt,wt,ct[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,Rt,wt,ct[Pt]);for(let it=0;it<se.length;it++){let Y=se[it];Nt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,it+1,0,0,Rt,wt,Y.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,it+1,Tt,Rt,wt,Y.image[Pt])}}}S(P,kt)&&_(n.TEXTURE_CUBE_MAP),N.__version=d.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function _t(D,P,j,at,d,N){let q=r.convert(j.format,j.colorSpace),$=r.convert(j.type),st=b(j.internalFormat,q,$,j.colorSpace);if(!i.get(P).__hasExternalTextures){let ot=Math.max(1,P.width>>N),ct=Math.max(1,P.height>>N);d===n.TEXTURE_3D||d===n.TEXTURE_2D_ARRAY?e.texImage3D(d,N,st,ot,ct,P.depth,0,q,$,null):e.texImage2D(d,N,st,ot,ct,0,q,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),nt(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,d,i.get(j).__webglTexture,0,X(P)):(d===n.TEXTURE_2D||d>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&d<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,d,i.get(j).__webglTexture,N),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(D,P,j){if(n.bindRenderbuffer(n.RENDERBUFFER,D),P.depthBuffer&&!P.stencilBuffer){let at=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(j||nt(P)){let d=P.depthTexture;d&&d.isDepthTexture&&(d.type===Fs?at=n.DEPTH_COMPONENT32F:d.type===zs&&(at=n.DEPTH_COMPONENT24));let N=X(P);nt(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,N,at,P.width,P.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,N,at,P.width,P.height)}else n.renderbufferStorage(n.RENDERBUFFER,at,P.width,P.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,D)}else if(P.depthBuffer&&P.stencilBuffer){let at=X(P);j&&nt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,P.width,P.height):nt(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,D)}else{let at=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let d=0;d<at.length;d++){let N=at[d],q=r.convert(N.format,N.colorSpace),$=r.convert(N.type),st=b(N.internalFormat,q,$,N.colorSpace),tt=X(P);j&&nt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,st,P.width,P.height):nt(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,st,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,st,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),J(P.depthTexture,0);let at=i.get(P.depthTexture).__webglTexture,d=X(P);if(P.depthTexture.format===Tr)nt(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(P.depthTexture.format===wo)nt(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Lt(D){let P=i.get(D),j=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ct(P.__webglFramebuffer,D)}else if(j){P.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[at]),P.__webglDepthbuffer[at]=n.createRenderbuffer(),Mt(P.__webglDepthbuffer[at],D,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer=n.createRenderbuffer(),Mt(P.__webglDepthbuffer,D,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(D,P,j){let at=i.get(D);P!==void 0&&_t(at.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Lt(D)}function ft(D){let P=D.texture,j=i.get(D),at=i.get(P);D.addEventListener("dispose",k),D.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=P.version,o.memory.textures++);let d=D.isWebGLCubeRenderTarget===!0,N=D.isWebGLMultipleRenderTargets===!0,q=g(D)||a;if(d){j.__webglFramebuffer=[];for(let $=0;$<6;$++)if(a&&P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer[$]=[];for(let st=0;st<P.mipmaps.length;st++)j.__webglFramebuffer[$][st]=n.createFramebuffer()}else j.__webglFramebuffer[$]=n.createFramebuffer()}else{if(a&&P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer=[];for(let $=0;$<P.mipmaps.length;$++)j.__webglFramebuffer[$]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(N)if(s.drawBuffers){let $=D.texture;for(let st=0,tt=$.length;st<tt;st++){let ot=i.get($[st]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&nt(D)===!1){let $=N?P:[P];j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let st=0;st<$.length;st++){let tt=$[st];j.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[st]);let ot=r.convert(tt.format,tt.colorSpace),ct=r.convert(tt.type),bt=b(tt.internalFormat,ot,ct,tt.colorSpace,D.isXRRenderTarget===!0),kt=X(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,bt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,j.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(d){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),V(n.TEXTURE_CUBE_MAP,P,q);for(let $=0;$<6;$++)if(a&&P.mipmaps&&P.mipmaps.length>0)for(let st=0;st<P.mipmaps.length;st++)_t(j.__webglFramebuffer[$][st],D,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,st);else _t(j.__webglFramebuffer[$],D,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(P,q)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(N){let $=D.texture;for(let st=0,tt=$.length;st<tt;st++){let ot=$[st],ct=i.get(ot);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),V(n.TEXTURE_2D,ot,q),_t(j.__webglFramebuffer,D,ot,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,0),S(ot,q)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?$=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture($,at.__webglTexture),V($,P,q),a&&P.mipmaps&&P.mipmaps.length>0)for(let st=0;st<P.mipmaps.length;st++)_t(j.__webglFramebuffer[st],D,P,n.COLOR_ATTACHMENT0,$,st);else _t(j.__webglFramebuffer,D,P,n.COLOR_ATTACHMENT0,$,0);S(P,q)&&_($),e.unbindTexture()}D.depthBuffer&&Lt(D)}function he(D){let P=g(D)||a,j=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let at=0,d=j.length;at<d;at++){let N=j[at];if(S(N,P)){let q=D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,$=i.get(N).__webglTexture;e.bindTexture(q,$),_(q),e.unbindTexture()}}}function zt(D){if(a&&D.samples>0&&nt(D)===!1){let P=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],j=D.width,at=D.height,d=n.COLOR_BUFFER_BIT,N=[],q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=i.get(D),st=D.isWebGLMultipleRenderTargets===!0;if(st)for(let tt=0;tt<P.length;tt++)e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let tt=0;tt<P.length;tt++){N.push(n.COLOR_ATTACHMENT0+tt),D.depthBuffer&&N.push(q);let ot=$.__ignoreDepthValues!==void 0?$.__ignoreDepthValues:!1;if(ot===!1&&(D.depthBuffer&&(d|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&(d|=n.STENCIL_BUFFER_BIT)),st&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$.__webglColorRenderbuffer[tt]),ot===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[q]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[q])),st){let ct=i.get(P[tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,j,at,0,0,j,at,d,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,N)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let tt=0;tt<P.length;tt++){e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,$.__webglColorRenderbuffer[tt]);let ot=i.get(P[tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}}function X(D){return Math.min(s.maxSamples,D.samples)}function nt(D){let P=i.get(D);return a&&D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ut(D){let P=o.render.frame;u.get(D)!==P&&(u.set(D,P),D.update())}function Z(D,P){let j=D.colorSpace,at=D.format,d=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===Zh||j!==ms&&j!==ui&&(Re.getTransfer(j)===ke?a===!1?t.has("EXT_sRGB")===!0&&at===Di?(D.format=Zh,D.minFilter=hi,D.generateMipmaps=!1):P=Gl.sRGBToLinear(P):(at!==Di||d!==Gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),P}this.allocateTextureUnit=R,this.resetTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=Dt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=nt}function bM(n,t,e){let i=e.isWebGL2;function s(r,o=ui){let a,l=Re.getTransfer(o);if(r===Gs)return n.UNSIGNED_BYTE;if(r===Np)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Op)return n.UNSIGNED_SHORT_5_5_5_1;if(r===sx)return n.BYTE;if(r===rx)return n.SHORT;if(r===Ru)return n.UNSIGNED_SHORT;if(r===Up)return n.INT;if(r===zs)return n.UNSIGNED_INT;if(r===Fs)return n.FLOAT;if(r===Ma)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===ox)return n.ALPHA;if(r===Di)return n.RGBA;if(r===ax)return n.LUMINANCE;if(r===lx)return n.LUMINANCE_ALPHA;if(r===Tr)return n.DEPTH_COMPONENT;if(r===wo)return n.DEPTH_STENCIL;if(r===Zh)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===cx)return n.RED;if(r===zp)return n.RED_INTEGER;if(r===hx)return n.RG;if(r===Fp)return n.RG_INTEGER;if(r===Bp)return n.RGBA_INTEGER;if(r===dh||r===fh||r===ph||r===mh)if(l===ke)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===dh)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===fh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ph)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===mh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===dh)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fh)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ph)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===mh)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===sf||r===rf||r===of||r===af)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===sf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===rf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===of)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===af)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Vp)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===lf||r===cf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===lf)return l===ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===cf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===hf||r===uf||r===df||r===ff||r===pf||r===mf||r===gf||r===xf||r===yf||r===vf||r===_f||r===Mf||r===wf||r===Sf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===hf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===uf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===df)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ff)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===pf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===mf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===gf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===vf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_f)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Mf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Sf)return l===ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===gh||r===bf||r===Tf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===gh)return l===ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===bf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Tf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ux||r===Ef||r===Af||r===Cf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===gh)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ef)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Af)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===br?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var hu=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Kt=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},TM={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(TM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},uu=class extends Ws{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,y=e.getContextAttributes(),g=null,m=null,S=[],_=[],b=new te,v=null,M=new Mn;M.layers.enable(1),M.viewport=new gn;let A=new Mn;A.layers.enable(2),A.viewport=new gn;let k=[M,A],w=new hu;w.layers.enable(1),w.layers.enable(2);let E=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let H=S[V];return H===void 0&&(H=new ya,S[V]=H),H.getTargetRaySpace()},this.getControllerGrip=function(V){let H=S[V];return H===void 0&&(H=new ya,S[V]=H),H.getGripSpace()},this.getHand=function(V){let H=S[V];return H===void 0&&(H=new ya,S[V]=H),H.getHandSpace()};function C(V){let H=_.indexOf(V.inputSource);if(H===-1)return;let et=S[H];et!==void 0&&(et.update(V.inputSource,V.frame,c||o),et.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",R);for(let V=0;V<S.length;V++){let H=_[V];H!==null&&(_[V]=null,S[V].disconnect(H))}E=null,T=null,t.setRenderTarget(g),p=null,h=null,f=null,s=null,m=null,z.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",U),s.addEventListener("inputsourceschange",R),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let H={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new ti(p.framebufferWidth,p.framebufferHeight,{format:Di,type:Gs,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let H=null,et=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=y.stencil?wo:Tr,et=y.stencil?br:zs);let _t={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(_t),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),m=new ti(h.textureWidth,h.textureHeight,{format:Di,type:Gs,depthTexture:new Jl(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Mt=t.properties.get(m);Mt.__ignoreDepthValues=h.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),z.setContext(s),z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function R(V){for(let H=0;H<V.removed.length;H++){let et=V.removed[H],vt=_.indexOf(et);vt>=0&&(_[vt]=null,S[vt].disconnect(et))}for(let H=0;H<V.added.length;H++){let et=V.added[H],vt=_.indexOf(et);if(vt===-1){for(let Mt=0;Mt<S.length;Mt++)if(Mt>=_.length){_.push(et),vt=Mt;break}else if(_[Mt]===null){_[Mt]=et,vt=Mt;break}if(vt===-1)break}let _t=S[vt];_t&&_t.connect(et)}}let G=new lt,J=new lt;function B(V,H,et){G.setFromMatrixPosition(H.matrixWorld),J.setFromMatrixPosition(et.matrixWorld);let vt=G.distanceTo(J),_t=H.projectionMatrix.elements,Mt=et.projectionMatrix.elements,Ct=_t[14]/(_t[10]-1),Lt=_t[14]/(_t[10]+1),Dt=(_t[9]+1)/_t[5],ft=(_t[9]-1)/_t[5],he=(_t[8]-1)/_t[0],zt=(Mt[8]+1)/Mt[0],X=Ct*he,nt=Ct*zt,ut=vt/(-he+zt),Z=ut*-he;H.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Z),V.translateZ(ut),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let D=Ct+ut,P=Lt+ut,j=X-Z,at=nt+(vt-Z),d=Dt*Lt/P*D,N=ft*Lt/P*D;V.projectionMatrix.makePerspective(j,at,d,N,D,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function K(V,H){H===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(H.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;w.near=A.near=M.near=V.near,w.far=A.far=M.far=V.far,(E!==w.near||T!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,T=w.far);let H=V.parent,et=w.cameras;K(w,H);for(let vt=0;vt<et.length;vt++)K(et[vt],H);et.length===2?B(w,M,A):w.projectionMatrix.copy(M.projectionMatrix),Q(V,w,H)};function Q(V,H,et){et===null?V.matrix.copy(H.matrixWorld):(V.matrix.copy(et.matrixWorld),V.matrix.invert(),V.matrix.multiply(H.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(H.projectionMatrix),V.projectionMatrixInverse.copy(H.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=wa*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)};let I=null;function L(V,H){if(u=H.getViewerPose(c||o),x=H,u!==null){let et=u.views;p!==null&&(t.setRenderTargetFramebuffer(m,p.framebuffer),t.setRenderTarget(m));let vt=!1;et.length!==w.cameras.length&&(w.cameras.length=0,vt=!0);for(let _t=0;_t<et.length;_t++){let Mt=et[_t],Ct=null;if(p!==null)Ct=p.getViewport(Mt);else{let Dt=f.getViewSubImage(h,Mt);Ct=Dt.viewport,_t===0&&(t.setRenderTargetTextures(m,Dt.colorTexture,h.ignoreDepthValues?void 0:Dt.depthStencilTexture),t.setRenderTarget(m))}let Lt=k[_t];Lt===void 0&&(Lt=new Mn,Lt.layers.enable(_t),Lt.viewport=new gn,k[_t]=Lt),Lt.matrix.fromArray(Mt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Mt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),_t===0&&(w.matrix.copy(Lt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),vt===!0&&w.cameras.push(Lt)}}for(let et=0;et<S.length;et++){let vt=_[et],_t=S[et];vt!==null&&_t!==void 0&&_t.update(vt,H,c||o)}I&&I(V,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),x=null}let z=new jp;z.setAnimationLoop(L),this.setAnimationLoop=function(V){I=V},this.dispose=function(){}}};function EM(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Yp(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,S,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m).envMap;if(S&&(g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function AM(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,_){let b=_.program;i.uniformBlockBinding(S,b)}function c(S,_){let b=s[S.id];b===void 0&&(x(S),b=u(S),s[S.id]=b,S.addEventListener("dispose",g));let v=_.program;i.updateUBOMapping(S,v);let M=t.render.frame;r[S.id]!==M&&(h(S),r[S.id]=M)}function u(S){let _=f();S.__bindingPointIndex=_;let b=n.createBuffer(),v=S.__size,M=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let _=s[S.id],b=S.uniforms,v=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,A=b.length;M<A;M++){let k=Array.isArray(b[M])?b[M]:[b[M]];for(let w=0,E=k.length;w<E;w++){let T=k[w];if(p(T,M,w,v)===!0){let C=T.__offset,U=Array.isArray(T.value)?T.value:[T.value],R=0;for(let G=0;G<U.length;G++){let J=U[G],B=y(J);typeof J=="number"||typeof J=="boolean"?(T.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,C+R,T.__data)):J.isMatrix3?(T.__data[0]=J.elements[0],T.__data[1]=J.elements[1],T.__data[2]=J.elements[2],T.__data[3]=0,T.__data[4]=J.elements[3],T.__data[5]=J.elements[4],T.__data[6]=J.elements[5],T.__data[7]=0,T.__data[8]=J.elements[6],T.__data[9]=J.elements[7],T.__data[10]=J.elements[8],T.__data[11]=0):(J.toArray(T.__data,R),R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,_,b,v){let M=S.value,A=_+"_"+b;if(v[A]===void 0)return typeof M=="number"||typeof M=="boolean"?v[A]=M:v[A]=M.clone(),!0;{let k=v[A];if(typeof M=="number"||typeof M=="boolean"){if(k!==M)return v[A]=M,!0}else if(k.equals(M)===!1)return k.copy(M),!0}return!1}function x(S){let _=S.uniforms,b=0,v=16;for(let A=0,k=_.length;A<k;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,T=w.length;E<T;E++){let C=w[E],U=Array.isArray(C.value)?C.value:[C.value];for(let R=0,G=U.length;R<G;R++){let J=U[R],B=y(J),K=b%v;K!==0&&v-K<B.boundary&&(b+=v-K),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=b,b+=B.storage}}}let M=b%v;return M>0&&(b+=v-M),S.__size=b,S.__cache={},this}function y(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function g(S){let _=S.target;_.removeEventListener("dispose",g);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ta=class{constructor(t={}){let{canvas:e=Nx(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=o;let p=new Uint32Array(4),x=new Int32Array(4),y=null,g=null,m=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this._useLegacyLights=!1,this.toneMapping=Vs,this.toneMappingExposure=1;let _=this,b=!1,v=0,M=0,A=null,k=-1,w=null,E=new gn,T=new gn,C=null,U=new Gt(0),R=0,G=e.width,J=e.height,B=1,K=null,Q=null,I=new gn(0,0,G,J),L=new gn(0,0,G,J),z=!1,V=new ba,H=!1,et=!1,vt=null,_t=new ve,Mt=new te,Ct=new lt,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Dt(){return A===null?B:1}let ft=i;function he(F,dt){for(let rt=0;rt<F.length;rt++){let mt=F[rt],xt=e.getContext(mt,dt);if(xt!==null)return xt}return null}try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",Y,!1),ft===null){let dt=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&dt.shift(),ft=he(dt,F),ft===null)throw he(dt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ft instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ft.getShaderPrecisionFormat===void 0&&(ft.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let zt,X,nt,ut,Z,D,P,j,at,d,N,q,$,st,tt,ot,ct,bt,kt,Rt,wt,Tt,Nt,ce;function Me(){zt=new X1(ft),X=new B1(ft,zt,t),zt.init(X),Tt=new bM(ft,zt,X),nt=new wM(ft,zt,X),ut=new j1(ft),Z=new hM,D=new SM(ft,zt,nt,Z,X,Tt,ut),P=new G1(_),j=new q1(_),at=new iy(ft,X),Nt=new z1(ft,zt,at,X),d=new $1(ft,at,ut,Nt),N=new Q1(ft,d,at,ut),kt=new K1(ft,X,D),ot=new V1(Z),q=new cM(_,P,j,zt,X,Nt,ot),$=new EM(_,Z),st=new dM,tt=new yM(zt,X),bt=new O1(_,P,j,nt,N,h,l),ct=new MM(_,N,X),ce=new AM(ft,ut,X,nt),Rt=new F1(ft,zt,ut,X),wt=new Y1(ft,zt,ut,X),ut.programs=q.programs,_.capabilities=X,_.extensions=zt,_.properties=Z,_.renderLists=st,_.shadowMap=ct,_.state=nt,_.info=ut}Me();let se=new uu(_,ft);this.xr=se,this.getContext=function(){return ft},this.getContextAttributes=function(){return ft.getContextAttributes()},this.forceContextLoss=function(){let F=zt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=zt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(F){F!==void 0&&(B=F,this.setSize(G,J,!1))},this.getSize=function(F){return F.set(G,J)},this.setSize=function(F,dt,rt=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=F,J=dt,e.width=Math.floor(F*B),e.height=Math.floor(dt*B),rt===!0&&(e.style.width=F+"px",e.style.height=dt+"px"),this.setViewport(0,0,F,dt)},this.getDrawingBufferSize=function(F){return F.set(G*B,J*B).floor()},this.setDrawingBufferSize=function(F,dt,rt){G=F,J=dt,B=rt,e.width=Math.floor(F*rt),e.height=Math.floor(dt*rt),this.setViewport(0,0,F,dt)},this.getCurrentViewport=function(F){return F.copy(E)},this.getViewport=function(F){return F.copy(I)},this.setViewport=function(F,dt,rt,mt){F.isVector4?I.set(F.x,F.y,F.z,F.w):I.set(F,dt,rt,mt),nt.viewport(E.copy(I).multiplyScalar(B).floor())},this.getScissor=function(F){return F.copy(L)},this.setScissor=function(F,dt,rt,mt){F.isVector4?L.set(F.x,F.y,F.z,F.w):L.set(F,dt,rt,mt),nt.scissor(T.copy(L).multiplyScalar(B).floor())},this.getScissorTest=function(){return z},this.setScissorTest=function(F){nt.setScissorTest(z=F)},this.setOpaqueSort=function(F){K=F},this.setTransparentSort=function(F){Q=F},this.getClearColor=function(F){return F.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(F=!0,dt=!0,rt=!0){let mt=0;if(F){let xt=!1;if(A!==null){let Bt=A.texture.format;xt=Bt===Bp||Bt===Fp||Bt===zp}if(xt){let Bt=A.texture.type,Zt=Bt===Gs||Bt===zs||Bt===Ru||Bt===br||Bt===Np||Bt===Op,ee=bt.getClearColor(),ae=bt.getClearAlpha(),me=ee.r,ue=ee.g,de=ee.b;Zt?(p[0]=me,p[1]=ue,p[2]=de,p[3]=ae,ft.clearBufferuiv(ft.COLOR,0,p)):(x[0]=me,x[1]=ue,x[2]=de,x[3]=ae,ft.clearBufferiv(ft.COLOR,0,x))}else mt|=ft.COLOR_BUFFER_BIT}dt&&(mt|=ft.DEPTH_BUFFER_BIT),rt&&(mt|=ft.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),st.dispose(),tt.dispose(),Z.dispose(),P.dispose(),j.dispose(),N.dispose(),Nt.dispose(),ce.dispose(),q.dispose(),se.dispose(),se.removeEventListener("sessionstart",He),se.removeEventListener("sessionend",we),vt&&(vt.dispose(),vt=null),_n.stop()};function Pt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let F=ut.autoReset,dt=ct.enabled,rt=ct.autoUpdate,mt=ct.needsUpdate,xt=ct.type;Me(),ut.autoReset=F,ct.enabled=dt,ct.autoUpdate=rt,ct.needsUpdate=mt,ct.type=xt}function Y(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function O(F){let dt=F.target;dt.removeEventListener("dispose",O),pt(dt)}function pt(F){Et(F),Z.remove(F)}function Et(F){let dt=Z.get(F).programs;dt!==void 0&&(dt.forEach(function(rt){q.releaseProgram(rt)}),F.isShaderMaterial&&q.releaseShaderCache(F))}this.renderBufferDirect=function(F,dt,rt,mt,xt,Bt){dt===null&&(dt=Lt);let Zt=xt.isMesh&&xt.matrixWorld.determinant()<0,ee=el(F,dt,rt,mt,xt);nt.setMaterial(mt,Zt);let ae=rt.index,me=1;if(mt.wireframe===!0){if(ae=d.getWireframeAttribute(rt),ae===void 0)return;me=2}let ue=rt.drawRange,de=rt.attributes.position,Ye=ue.start*me,Jn=(ue.start+ue.count)*me;Bt!==null&&(Ye=Math.max(Ye,Bt.start*me),Jn=Math.min(Jn,(Bt.start+Bt.count)*me)),ae!==null?(Ye=Math.max(Ye,0),Jn=Math.min(Jn,ae.count)):de!=null&&(Ye=Math.max(Ye,0),Jn=Math.min(Jn,de.count));let fn=Jn-Ye;if(fn<0||fn===1/0)return;Nt.setup(xt,mt,ee,rt,ae);let os,ze=Rt;if(ae!==null&&(os=at.get(ae),ze=wt,ze.setIndex(os)),xt.isMesh)mt.wireframe===!0?(nt.setLineWidth(mt.wireframeLinewidth*Dt()),ze.setMode(ft.LINES)):ze.setMode(ft.TRIANGLES);else if(xt.isLine){let ge=mt.linewidth;ge===void 0&&(ge=1),nt.setLineWidth(ge*Dt()),xt.isLineSegments?ze.setMode(ft.LINES):xt.isLineLoop?ze.setMode(ft.LINE_LOOP):ze.setMode(ft.LINE_STRIP)}else xt.isPoints?ze.setMode(ft.POINTS):xt.isSprite&&ze.setMode(ft.TRIANGLES);if(xt.isBatchedMesh)ze.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else if(xt.isInstancedMesh)ze.renderInstances(Ye,fn,xt.count);else if(rt.isInstancedBufferGeometry){let ge=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,ah=Math.min(rt.instanceCount,ge);ze.renderInstances(Ye,fn,ah)}else ze.render(Ye,fn)};function It(F,dt,rt){F.transparent===!0&&F.side===Pe&&F.forceSinglePass===!1?(F.side=Rn,F.needsUpdate=!0,Xr(F,dt,rt),F.side=Hs,F.needsUpdate=!0,Xr(F,dt,rt),F.side=Pe):Xr(F,dt,rt)}this.compile=function(F,dt,rt=null){rt===null&&(rt=F),g=tt.get(rt),g.init(),S.push(g),rt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(dt.layers)&&(g.pushLight(xt),xt.castShadow&&g.pushShadow(xt))}),F!==rt&&F.traverseVisible(function(xt){xt.isLight&&xt.layers.test(dt.layers)&&(g.pushLight(xt),xt.castShadow&&g.pushShadow(xt))}),g.setupLights(_._useLegacyLights);let mt=new Set;return F.traverse(function(xt){let Bt=xt.material;if(Bt)if(Array.isArray(Bt))for(let Zt=0;Zt<Bt.length;Zt++){let ee=Bt[Zt];It(ee,rt,xt),mt.add(ee)}else It(Bt,rt,xt),mt.add(Bt)}),S.pop(),g=null,mt},this.compileAsync=function(F,dt,rt=null){let mt=this.compile(F,dt,rt);return new Promise(xt=>{function Bt(){if(mt.forEach(function(Zt){Z.get(Zt).currentProgram.isReady()&&mt.delete(Zt)}),mt.size===0){xt(F);return}setTimeout(Bt,10)}zt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Ot=null;function Qt(F){Ot&&Ot(F)}function He(){_n.stop()}function we(){_n.start()}let _n=new jp;_n.setAnimationLoop(Qt),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(F){Ot=F,se.setAnimationLoop(F),F===null?_n.stop():_n.start()},se.addEventListener("sessionstart",He),se.addEventListener("sessionend",we),this.render=function(F,dt){if(dt!==void 0&&dt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(dt),dt=se.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,dt,A),g=tt.get(F,S.length),g.init(),S.push(g),_t.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),V.setFromProjectionMatrix(_t),et=this.localClippingEnabled,H=ot.init(this.clippingPlanes,et),y=st.get(F,m.length),y.init(),m.push(y),ai(F,dt,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(K,Q),this.info.render.frame++,H===!0&&ot.beginShadows();let rt=g.state.shadowsArray;if(ct.render(rt,F,dt),H===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),bt.render(y,F),g.setupLights(_._useLegacyLights),dt.isArrayCamera){let mt=dt.cameras;for(let xt=0,Bt=mt.length;xt<Bt;xt++){let Zt=mt[xt];dr(y,F,Zt,Zt.viewport)}}else dr(y,F,dt);A!==null&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),F.isScene===!0&&F.onAfterRender(_,F,dt),Nt.resetDefaultState(),k=-1,w=null,S.pop(),S.length>0?g=S[S.length-1]:g=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function ai(F,dt,rt,mt){if(F.visible===!1)return;if(F.layers.test(dt.layers)){if(F.isGroup)rt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(dt);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||V.intersectsSprite(F)){mt&&Ct.setFromMatrixPosition(F.matrixWorld).applyMatrix4(_t);let Zt=N.update(F),ee=F.material;ee.visible&&y.push(F,Zt,ee,rt,Ct.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||V.intersectsObject(F))){let Zt=N.update(F),ee=F.material;if(mt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Ct.copy(F.boundingSphere.center)):(Zt.boundingSphere===null&&Zt.computeBoundingSphere(),Ct.copy(Zt.boundingSphere.center)),Ct.applyMatrix4(F.matrixWorld).applyMatrix4(_t)),Array.isArray(ee)){let ae=Zt.groups;for(let me=0,ue=ae.length;me<ue;me++){let de=ae[me],Ye=ee[de.materialIndex];Ye&&Ye.visible&&y.push(F,Zt,Ye,rt,Ct.z,de)}}else ee.visible&&y.push(F,Zt,ee,rt,Ct.z,null)}}let Bt=F.children;for(let Zt=0,ee=Bt.length;Zt<ee;Zt++)ai(Bt[Zt],dt,rt,mt)}function dr(F,dt,rt,mt){let xt=F.opaque,Bt=F.transmissive,Zt=F.transparent;g.setupLightsView(rt),H===!0&&ot.setGlobalState(_.clippingPlanes,rt),Bt.length>0&&ia(xt,Bt,dt,rt),mt&&nt.viewport(E.copy(mt)),xt.length>0&&fr(xt,dt,rt),Bt.length>0&&fr(Bt,dt,rt),Zt.length>0&&fr(Zt,dt,rt),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function ia(F,dt,rt,mt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;let Bt=X.isWebGL2;vt===null&&(vt=new ti(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")?Ma:Gs,minFilter:_a,samples:Bt?4:0})),_.getDrawingBufferSize(Mt),Bt?vt.setSize(Mt.x,Mt.y):vt.setSize(Bl(Mt.x),Bl(Mt.y));let Zt=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(U),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear();let ee=_.toneMapping;_.toneMapping=Vs,fr(F,rt,mt),D.updateMultisampleRenderTarget(vt),D.updateRenderTargetMipmap(vt);let ae=!1;for(let me=0,ue=dt.length;me<ue;me++){let de=dt[me],Ye=de.object,Jn=de.geometry,fn=de.material,os=de.group;if(fn.side===Pe&&Ye.layers.test(mt.layers)){let ze=fn.side;fn.side=Rn,fn.needsUpdate=!0,sa(Ye,rt,mt,Jn,fn,os),fn.side=ze,fn.needsUpdate=!0,ae=!0}}ae===!0&&(D.updateMultisampleRenderTarget(vt),D.updateRenderTargetMipmap(vt)),_.setRenderTarget(Zt),_.setClearColor(U,R),_.toneMapping=ee}function fr(F,dt,rt){let mt=dt.isScene===!0?dt.overrideMaterial:null;for(let xt=0,Bt=F.length;xt<Bt;xt++){let Zt=F[xt],ee=Zt.object,ae=Zt.geometry,me=mt===null?Zt.material:mt,ue=Zt.group;ee.layers.test(rt.layers)&&sa(ee,dt,rt,ae,me,ue)}}function sa(F,dt,rt,mt,xt,Bt){F.onBeforeRender(_,dt,rt,mt,xt,Bt),F.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),xt.onBeforeRender(_,dt,rt,mt,F,Bt),xt.transparent===!0&&xt.side===Pe&&xt.forceSinglePass===!1?(xt.side=Rn,xt.needsUpdate=!0,_.renderBufferDirect(rt,dt,mt,xt,F,Bt),xt.side=Hs,xt.needsUpdate=!0,_.renderBufferDirect(rt,dt,mt,xt,F,Bt),xt.side=Pe):_.renderBufferDirect(rt,dt,mt,xt,F,Bt),F.onAfterRender(_,dt,rt,mt,xt,Bt)}function Xr(F,dt,rt){dt.isScene!==!0&&(dt=Lt);let mt=Z.get(F),xt=g.state.lights,Bt=g.state.shadowsArray,Zt=xt.state.version,ee=q.getParameters(F,xt.state,Bt,dt,rt),ae=q.getProgramCacheKey(ee),me=mt.programs;mt.environment=F.isMeshStandardMaterial?dt.environment:null,mt.fog=dt.fog,mt.envMap=(F.isMeshStandardMaterial?j:P).get(F.envMap||mt.environment),me===void 0&&(F.addEventListener("dispose",O),me=new Map,mt.programs=me);let ue=me.get(ae);if(ue!==void 0){if(mt.currentProgram===ue&&mt.lightsStateVersion===Zt)return tl(F,ee),ue}else ee.uniforms=q.getUniforms(F),F.onBuild(rt,ee,_),F.onBeforeCompile(ee,_),ue=q.acquireProgram(ee,ae),me.set(ae,ue),mt.uniforms=ee.uniforms;let de=mt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(de.clippingPlanes=ot.uniform),tl(F,ee),mt.needsLights=oh(F),mt.lightsStateVersion=Zt,mt.needsLights&&(de.ambientLightColor.value=xt.state.ambient,de.lightProbe.value=xt.state.probe,de.directionalLights.value=xt.state.directional,de.directionalLightShadows.value=xt.state.directionalShadow,de.spotLights.value=xt.state.spot,de.spotLightShadows.value=xt.state.spotShadow,de.rectAreaLights.value=xt.state.rectArea,de.ltc_1.value=xt.state.rectAreaLTC1,de.ltc_2.value=xt.state.rectAreaLTC2,de.pointLights.value=xt.state.point,de.pointLightShadows.value=xt.state.pointShadow,de.hemisphereLights.value=xt.state.hemi,de.directionalShadowMap.value=xt.state.directionalShadowMap,de.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,de.spotShadowMap.value=xt.state.spotShadowMap,de.spotLightMatrix.value=xt.state.spotLightMatrix,de.spotLightMap.value=xt.state.spotLightMap,de.pointShadowMap.value=xt.state.pointShadowMap,de.pointShadowMatrix.value=xt.state.pointShadowMatrix),mt.currentProgram=ue,mt.uniformsList=null,ue}function Qa(F){if(F.uniformsList===null){let dt=F.currentProgram.getUniforms();F.uniformsList=vo.seqWithValue(dt.seq,F.uniforms)}return F.uniformsList}function tl(F,dt){let rt=Z.get(F);rt.outputColorSpace=dt.outputColorSpace,rt.batching=dt.batching,rt.instancing=dt.instancing,rt.instancingColor=dt.instancingColor,rt.skinning=dt.skinning,rt.morphTargets=dt.morphTargets,rt.morphNormals=dt.morphNormals,rt.morphColors=dt.morphColors,rt.morphTargetsCount=dt.morphTargetsCount,rt.numClippingPlanes=dt.numClippingPlanes,rt.numIntersection=dt.numClipIntersection,rt.vertexAlphas=dt.vertexAlphas,rt.vertexTangents=dt.vertexTangents,rt.toneMapping=dt.toneMapping}function el(F,dt,rt,mt,xt){dt.isScene!==!0&&(dt=Lt),D.resetTextureUnits();let Bt=dt.fog,Zt=mt.isMeshStandardMaterial?dt.environment:null,ee=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ms,ae=(mt.isMeshStandardMaterial?j:P).get(mt.envMap||Zt),me=mt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ue=!!rt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),de=!!rt.morphAttributes.position,Ye=!!rt.morphAttributes.normal,Jn=!!rt.morphAttributes.color,fn=Vs;mt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(fn=_.toneMapping);let os=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ze=os!==void 0?os.length:0,ge=Z.get(mt),ah=g.state.lights;if(H===!0&&(et===!0||F!==w)){let li=F===w&&mt.id===k;ot.setState(mt,F,li)}let We=!1;mt.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==ah.state.version||ge.outputColorSpace!==ee||xt.isBatchedMesh&&ge.batching===!1||!xt.isBatchedMesh&&ge.batching===!0||xt.isInstancedMesh&&ge.instancing===!1||!xt.isInstancedMesh&&ge.instancing===!0||xt.isSkinnedMesh&&ge.skinning===!1||!xt.isSkinnedMesh&&ge.skinning===!0||xt.isInstancedMesh&&ge.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&ge.instancingColor===!1&&xt.instanceColor!==null||ge.envMap!==ae||mt.fog===!0&&ge.fog!==Bt||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==ot.numPlanes||ge.numIntersection!==ot.numIntersection)||ge.vertexAlphas!==me||ge.vertexTangents!==ue||ge.morphTargets!==de||ge.morphNormals!==Ye||ge.morphColors!==Jn||ge.toneMapping!==fn||X.isWebGL2===!0&&ge.morphTargetsCount!==ze)&&(We=!0):(We=!0,ge.__version=mt.version);let pr=ge.currentProgram;We===!0&&(pr=Xr(mt,dt,xt));let jd=!1,ra=!1,lh=!1,En=pr.getUniforms(),mr=ge.uniforms;if(nt.useProgram(pr.program)&&(jd=!0,ra=!0,lh=!0),mt.id!==k&&(k=mt.id,ra=!0),jd||w!==F){En.setValue(ft,"projectionMatrix",F.projectionMatrix),En.setValue(ft,"viewMatrix",F.matrixWorldInverse);let li=En.map.cameraPosition;li!==void 0&&li.setValue(ft,Ct.setFromMatrixPosition(F.matrixWorld)),X.logarithmicDepthBuffer&&En.setValue(ft,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&En.setValue(ft,"isOrthographic",F.isOrthographicCamera===!0),w!==F&&(w=F,ra=!0,lh=!0)}if(xt.isSkinnedMesh){En.setOptional(ft,xt,"bindMatrix"),En.setOptional(ft,xt,"bindMatrixInverse");let li=xt.skeleton;li&&(X.floatVertexTextures?(li.boneTexture===null&&li.computeBoneTexture(),En.setValue(ft,"boneTexture",li.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}xt.isBatchedMesh&&(En.setOptional(ft,xt,"batchingTexture"),En.setValue(ft,"batchingTexture",xt._matricesTexture,D));let ch=rt.morphAttributes;if((ch.position!==void 0||ch.normal!==void 0||ch.color!==void 0&&X.isWebGL2===!0)&&kt.update(xt,rt,pr),(ra||ge.receiveShadow!==xt.receiveShadow)&&(ge.receiveShadow=xt.receiveShadow,En.setValue(ft,"receiveShadow",xt.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(mr.envMap.value=ae,mr.flipEnvMap.value=ae.isCubeTexture&&ae.isRenderTargetTexture===!1?-1:1),ra&&(En.setValue(ft,"toneMappingExposure",_.toneMappingExposure),ge.needsLights&&nl(mr,lh),Bt&&mt.fog===!0&&$.refreshFogUniforms(mr,Bt),$.refreshMaterialUniforms(mr,mt,B,J,vt),vo.upload(ft,Qa(ge),mr,D)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(vo.upload(ft,Qa(ge),mr,D),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&En.setValue(ft,"center",xt.center),En.setValue(ft,"modelViewMatrix",xt.modelViewMatrix),En.setValue(ft,"normalMatrix",xt.normalMatrix),En.setValue(ft,"modelMatrix",xt.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){let li=mt.uniformsGroups;for(let hh=0,_0=li.length;hh<_0;hh++)if(X.isWebGL2){let Zd=li[hh];ce.update(Zd,pr),ce.bind(Zd,pr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return pr}function nl(F,dt){F.ambientLightColor.needsUpdate=dt,F.lightProbe.needsUpdate=dt,F.directionalLights.needsUpdate=dt,F.directionalLightShadows.needsUpdate=dt,F.pointLights.needsUpdate=dt,F.pointLightShadows.needsUpdate=dt,F.spotLights.needsUpdate=dt,F.spotLightShadows.needsUpdate=dt,F.rectAreaLights.needsUpdate=dt,F.hemisphereLights.needsUpdate=dt}function oh(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(F,dt,rt){Z.get(F.texture).__webglTexture=dt,Z.get(F.depthTexture).__webglTexture=rt;let mt=Z.get(F);mt.__hasExternalTextures=!0,mt.__hasExternalTextures&&(mt.__autoAllocateDepthBuffer=rt===void 0,mt.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),mt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,dt){let rt=Z.get(F);rt.__webglFramebuffer=dt,rt.__useDefaultFramebuffer=dt===void 0},this.setRenderTarget=function(F,dt=0,rt=0){A=F,v=dt,M=rt;let mt=!0,xt=null,Bt=!1,Zt=!1;if(F){let ae=Z.get(F);ae.__useDefaultFramebuffer!==void 0?(nt.bindFramebuffer(ft.FRAMEBUFFER,null),mt=!1):ae.__webglFramebuffer===void 0?D.setupRenderTarget(F):ae.__hasExternalTextures&&D.rebindTextures(F,Z.get(F.texture).__webglTexture,Z.get(F.depthTexture).__webglTexture);let me=F.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(Zt=!0);let ue=Z.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(ue[dt])?xt=ue[dt][rt]:xt=ue[dt],Bt=!0):X.isWebGL2&&F.samples>0&&D.useMultisampledRTT(F)===!1?xt=Z.get(F).__webglMultisampledFramebuffer:Array.isArray(ue)?xt=ue[rt]:xt=ue,E.copy(F.viewport),T.copy(F.scissor),C=F.scissorTest}else E.copy(I).multiplyScalar(B).floor(),T.copy(L).multiplyScalar(B).floor(),C=z;if(nt.bindFramebuffer(ft.FRAMEBUFFER,xt)&&X.drawBuffers&&mt&&nt.drawBuffers(F,xt),nt.viewport(E),nt.scissor(T),nt.setScissorTest(C),Bt){let ae=Z.get(F.texture);ft.framebufferTexture2D(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ae.__webglTexture,rt)}else if(Zt){let ae=Z.get(F.texture),me=dt||0;ft.framebufferTextureLayer(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ae.__webglTexture,rt||0,me)}k=-1},this.readRenderTargetPixels=function(F,dt,rt,mt,xt,Bt,Zt){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=Z.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Zt!==void 0&&(ee=ee[Zt]),ee){nt.bindFramebuffer(ft.FRAMEBUFFER,ee);try{let ae=F.texture,me=ae.format,ue=ae.type;if(me!==Di&&Tt.convert(me)!==ft.getParameter(ft.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let de=ue===Ma&&(zt.has("EXT_color_buffer_half_float")||X.isWebGL2&&zt.has("EXT_color_buffer_float"));if(ue!==Gs&&Tt.convert(ue)!==ft.getParameter(ft.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ue===Fs&&(X.isWebGL2||zt.has("OES_texture_float")||zt.has("WEBGL_color_buffer_float")))&&!de){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}dt>=0&&dt<=F.width-mt&&rt>=0&&rt<=F.height-xt&&ft.readPixels(dt,rt,mt,xt,Tt.convert(me),Tt.convert(ue),Bt)}finally{let ae=A!==null?Z.get(A).__webglFramebuffer:null;nt.bindFramebuffer(ft.FRAMEBUFFER,ae)}}},this.copyFramebufferToTexture=function(F,dt,rt=0){let mt=Math.pow(2,-rt),xt=Math.floor(dt.image.width*mt),Bt=Math.floor(dt.image.height*mt);D.setTexture2D(dt,0),ft.copyTexSubImage2D(ft.TEXTURE_2D,rt,0,0,F.x,F.y,xt,Bt),nt.unbindTexture()},this.copyTextureToTexture=function(F,dt,rt,mt=0){let xt=dt.image.width,Bt=dt.image.height,Zt=Tt.convert(rt.format),ee=Tt.convert(rt.type);D.setTexture2D(rt,0),ft.pixelStorei(ft.UNPACK_FLIP_Y_WEBGL,rt.flipY),ft.pixelStorei(ft.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),ft.pixelStorei(ft.UNPACK_ALIGNMENT,rt.unpackAlignment),dt.isDataTexture?ft.texSubImage2D(ft.TEXTURE_2D,mt,F.x,F.y,xt,Bt,Zt,ee,dt.image.data):dt.isCompressedTexture?ft.compressedTexSubImage2D(ft.TEXTURE_2D,mt,F.x,F.y,dt.mipmaps[0].width,dt.mipmaps[0].height,Zt,dt.mipmaps[0].data):ft.texSubImage2D(ft.TEXTURE_2D,mt,F.x,F.y,Zt,ee,dt.image),mt===0&&rt.generateMipmaps&&ft.generateMipmap(ft.TEXTURE_2D),nt.unbindTexture()},this.copyTextureToTexture3D=function(F,dt,rt,mt,xt=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Bt=F.max.x-F.min.x+1,Zt=F.max.y-F.min.y+1,ee=F.max.z-F.min.z+1,ae=Tt.convert(mt.format),me=Tt.convert(mt.type),ue;if(mt.isData3DTexture)D.setTexture3D(mt,0),ue=ft.TEXTURE_3D;else if(mt.isDataArrayTexture||mt.isCompressedArrayTexture)D.setTexture2DArray(mt,0),ue=ft.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ft.pixelStorei(ft.UNPACK_FLIP_Y_WEBGL,mt.flipY),ft.pixelStorei(ft.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mt.premultiplyAlpha),ft.pixelStorei(ft.UNPACK_ALIGNMENT,mt.unpackAlignment);let de=ft.getParameter(ft.UNPACK_ROW_LENGTH),Ye=ft.getParameter(ft.UNPACK_IMAGE_HEIGHT),Jn=ft.getParameter(ft.UNPACK_SKIP_PIXELS),fn=ft.getParameter(ft.UNPACK_SKIP_ROWS),os=ft.getParameter(ft.UNPACK_SKIP_IMAGES),ze=rt.isCompressedTexture?rt.mipmaps[xt]:rt.image;ft.pixelStorei(ft.UNPACK_ROW_LENGTH,ze.width),ft.pixelStorei(ft.UNPACK_IMAGE_HEIGHT,ze.height),ft.pixelStorei(ft.UNPACK_SKIP_PIXELS,F.min.x),ft.pixelStorei(ft.UNPACK_SKIP_ROWS,F.min.y),ft.pixelStorei(ft.UNPACK_SKIP_IMAGES,F.min.z),rt.isDataTexture||rt.isData3DTexture?ft.texSubImage3D(ue,xt,dt.x,dt.y,dt.z,Bt,Zt,ee,ae,me,ze.data):rt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ft.compressedTexSubImage3D(ue,xt,dt.x,dt.y,dt.z,Bt,Zt,ee,ae,ze.data)):ft.texSubImage3D(ue,xt,dt.x,dt.y,dt.z,Bt,Zt,ee,ae,me,ze),ft.pixelStorei(ft.UNPACK_ROW_LENGTH,de),ft.pixelStorei(ft.UNPACK_IMAGE_HEIGHT,Ye),ft.pixelStorei(ft.UNPACK_SKIP_PIXELS,Jn),ft.pixelStorei(ft.UNPACK_SKIP_ROWS,fn),ft.pixelStorei(ft.UNPACK_SKIP_IMAGES,os),xt===0&&mt.generateMipmaps&&ft.generateMipmap(ue),nt.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?D.setTextureCube(F,0):F.isData3DTexture?D.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?D.setTexture2DArray(F,0):D.setTexture2D(F,0),nt.unbindTexture()},this.resetState=function(){v=0,M=0,A=null,nt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Pu?"display-p3":"srgb",e.unpackColorSpace=Re.workingColorSpace===hc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===on?Er:Gp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Er?on:ms}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},du=class extends Ta{};du.prototype.isWebGL1Renderer=!0;var Kl=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Eo=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},fu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new lt,Ql=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ea=class extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},co,ha=new lt,ho=new lt,uo=new lt,fo=new te,ua=new te,em=new ve,Tl=new lt,da=new lt,El=new lt,yp=new te,Bh=new te,vp=new te,tc=class extends Ee{constructor(t=new Ea){if(super(),this.isSprite=!0,this.type="Sprite",co===void 0){co=new Ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fu(e,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new Ql(i,3,0,!1)),co.setAttribute("uv",new Ql(i,2,3,!1))}this.geometry=co,this.material=t,this.center=new te(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),em.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),uo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-uo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Al(Tl.set(-.5,-.5,0),uo,o,ho,s,r),Al(da.set(.5,-.5,0),uo,o,ho,s,r),Al(El.set(.5,.5,0),uo,o,ho,s,r),yp.set(0,0),Bh.set(1,0),vp.set(1,1);let a=t.ray.intersectTriangle(Tl,da,El,!1,ha);if(a===null&&(Al(da.set(-.5,.5,0),uo,o,ho,s,r),Bh.set(0,1),a=t.ray.intersectTriangle(Tl,El,da,!1,ha),a===null))return;let l=t.ray.origin.distanceTo(ha);l<t.near||l>t.far||e.push({distance:l,point:ha.clone(),uv:Sr.getInterpolation(ha,Tl,da,El,yp,Bh,vp,new te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Al(n,t,e,i,s,r){fo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ua.x=r*fo.x-s*fo.y,ua.y=s*fo.x+r*fo.y):ua.copy(fo),n.copy(t),n.x+=ua.x,n.y+=ua.y,n.applyMatrix4(em)}var qs=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},po=new ve,_p=new ve,Cl=[],Mp=new ki,CM=new ve,fa=new Wt,pa=new gs,Ie=class extends Wt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,CM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,po),Mp.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(Mp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,po),pa.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(i),t.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,po),_p.multiplyMatrices(i,po),fa.matrixWorld=_p,fa.raycast(t,Cl);for(let o=0,a=Cl.length;o<a;o++){let l=Cl[o];l.instanceId=r,l.object=this,e.push(l)}Cl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Aa=class extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wp=new lt,Sp=new lt,bp=new ve,Vh=new So,Rl=new gs,pu=class extends Ee{constructor(t=new Ue,e=new Aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)wp.fromBufferAttribute(e,s-1),Sp.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=wp.distanceTo(Sp);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,t.ray.intersectsSphere(Rl)===!1)return;bp.copy(s).invert(),Vh.copy(t.ray).applyMatrix4(bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new lt,u=new lt,f=new lt,h=new lt,p=this.isLineSegments?2:1,x=i.index,g=i.attributes.position;if(x!==null){let m=Math.max(0,o.start),S=Math.min(x.count,o.start+o.count);for(let _=m,b=S-1;_<b;_+=p){let v=x.getX(_),M=x.getX(_+1);if(c.fromBufferAttribute(g,v),u.fromBufferAttribute(g,M),Vh.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);let k=t.ray.origin.distanceTo(h);k<t.near||k>t.far||e.push({distance:k,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),S=Math.min(g.count,o.start+o.count);for(let _=m,b=S-1;_<b;_+=p){if(c.fromBufferAttribute(g,_),u.fromBufferAttribute(g,_+1),Vh.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(h);M<t.near||M>t.far||e.push({distance:M,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Tp=new lt,Ep=new lt,ec=class extends pu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Tp.fromBufferAttribute(e,s),Ep.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tp.distanceTo(Ep);t.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ca=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ap=new ve,mu=new So,Pl=new gs,Ll=new lt,nc=class extends Ee{constructor(t=new Ue,e=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,t.ray.intersectsSphere(Pl)===!1)return;Ap.copy(s).invert(),mu.copy(t.ray).applyMatrix4(Ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=h,y=p;x<y;x++){let g=c.getX(x);Ll.fromBufferAttribute(f,g),Cp(Ll,g,l,s,t,e,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,y=p;x<y;x++)Ll.fromBufferAttribute(f,x),Cp(Ll,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cp(n,t,e,i,s,r,o){let a=mu.distanceSqToPoint(n);if(a<e){let l=new lt;mu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var ic=class extends di{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class n extends Ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new lt,u=new te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let p=i+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xs=class n extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],x=0,y=[],g=i/2,m=0;S(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(p,2));function S(){let b=new lt,v=new lt,M=0,A=(e-t)/i;for(let k=0;k<=r;k++){let w=[],E=k/r,T=E*(e-t)+t;for(let C=0;C<=s;C++){let U=C/s,R=U*l+a,G=Math.sin(R),J=Math.cos(R);v.x=T*G,v.y=-E*i+g,v.z=T*J,f.push(v.x,v.y,v.z),b.set(G,A,J).normalize(),h.push(b.x,b.y,b.z),p.push(U,1-E),w.push(x++)}y.push(w)}for(let k=0;k<s;k++)for(let w=0;w<r;w++){let E=y[w][k],T=y[w+1][k],C=y[w+1][k+1],U=y[w][k+1];u.push(E,T,U),u.push(T,C,U),M+=6}c.addGroup(m,M,0),m+=M}function _(b){let v=x,M=new te,A=new lt,k=0,w=b===!0?t:e,E=b===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*E,0),h.push(0,E,0),p.push(.5,.5),x++;let T=x;for(let C=0;C<=s;C++){let R=C/s*l+a,G=Math.cos(R),J=Math.sin(R);A.x=w*J,A.y=g*E,A.z=w*G,f.push(A.x,A.y,A.z),h.push(0,E,0),M.x=G*.5+.5,M.y=J*.5*E+.5,p.push(M.x,M.y),x++}for(let C=0;C<s;C++){let U=v+C,R=T+C;b===!0?u.push(R,R+1,U):u.push(R+1,R,U),k+=3}c.addGroup(m,k,b===!0?1:2),m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sc=class n extends Ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let _=new lt,b=new lt,v=new lt;for(let M=0;M<e.length;M+=3)p(e[M+0],_),p(e[M+1],b),p(e[M+2],v),l(_,b,v,S)}function l(S,_,b,v){let M=v+1,A=[];for(let k=0;k<=M;k++){A[k]=[];let w=S.clone().lerp(b,k/M),E=_.clone().lerp(b,k/M),T=M-k;for(let C=0;C<=T;C++)C===0&&k===M?A[k][C]=w:A[k][C]=w.clone().lerp(E,C/T)}for(let k=0;k<M;k++)for(let w=0;w<2*(M-k)-1;w++){let E=Math.floor(w/2);w%2===0?(h(A[k][E+1]),h(A[k+1][E]),h(A[k][E])):(h(A[k][E+1]),h(A[k+1][E+1]),h(A[k+1][E]))}}function c(S){let _=new lt;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(S),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function u(){let S=new lt;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let b=g(S)/2/Math.PI+.5,v=m(S)/Math.PI+.5;o.push(b,1-v)}x(),f()}function f(){for(let S=0;S<o.length;S+=6){let _=o[S+0],b=o[S+2],v=o[S+4],M=Math.max(_,b,v),A=Math.min(_,b,v);M>.9&&A<.1&&(_<.2&&(o[S+0]+=1),b<.2&&(o[S+2]+=1),v<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function p(S,_){let b=S*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function x(){let S=new lt,_=new lt,b=new lt,v=new lt,M=new te,A=new te,k=new te;for(let w=0,E=0;w<r.length;w+=9,E+=6){S.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),M.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),k.set(o[E+4],o[E+5]),v.copy(S).add(_).add(b).divideScalar(3);let T=g(v);y(M,E+0,S,T),y(A,E+2,_,T),y(k,E+4,b,T)}}function y(S,_,b,v){v<0&&S.x===1&&(o[_]=S.x-1),b.x===0&&b.z===0&&(o[_]=v/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ys=class n extends sc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},qn=class n extends sc{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},fi=class n extends Ue{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=t,h=(e-t)/s,p=new lt,x=new te;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let m=r+g/i*o;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=h}for(let y=0;y<s;y++){let g=y*(i+1);for(let m=0;m<i;m++){let S=m+g,_=S,b=S+i+1,v=S+i+2,M=S+1;a.push(_,b,M),a.push(b,v,M)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var je=class n extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new lt,h=new lt,p=[],x=[],y=[],g=[];for(let m=0;m<=i;m++){let S=[],_=m/i,b=0;m===0&&o===0?b=.5/e:m===i&&l===Math.PI&&(b=-.5/e);for(let v=0;v<=e;v++){let M=v/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+_*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),g.push(M+b,1-_),S.push(c++)}u.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){let _=u[m][S+1],b=u[m][S],v=u[m+1][S],M=u[m+1][S+1];(m!==0||o>0)&&p.push(_,b,M),(m!==i-1||l<Math.PI)&&p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new _e(x,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ui=class n extends Ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new lt,f=new lt,h=new lt;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let y=x/s*r,g=p/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let y=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,S=(s+1)*p+x;o.push(y,g,S),o.push(g,m,S)}this.setIndex(o),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Pn=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hp,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Il(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function RM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ao=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gu=class extends Ao{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rf,endingEnd:Rf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pf:r=t,a=2*e-i;break;case Lf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pf:o=t,l=2*i-e;break;case Lf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),y=x*x,g=y*x,m=-h*g+2*h*y-h*x,S=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*x+1,_=(-1-p)*g+(1.5+p)*y+.5*x,b=p*g-p*y;for(let v=0;v!==a;++v)r[v]=m*o[u+v]+S*o[c+v]+_*o[l+v]+b*o[f+v];return r}},xu=class extends Ao{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},yu=class extends Ao{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ni=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Il(e,this.TimeBufferType),this.values=Il(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Il(t.times,Array),values:Il(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kl:e=this.InterpolantFactoryMethodDiscrete;break;case Ul:e=this.InterpolantFactoryMethodLinear;break;case xh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kl;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&RM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,h=f-i,p=f+i;for(let x=0;x!==i;++x){let y=e[f+x];if(y!==e[h+x]||y!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,h=o*i;for(let p=0;p!==i;++p)e[h+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Ul;var Ar=class extends Ni{};Ar.prototype.ValueTypeName="bool";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=kl;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var vu=class extends Ni{};vu.prototype.ValueTypeName="color";var _u=class extends Ni{};_u.prototype.ValueTypeName="number";var Mu=class extends Ao{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)qi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ra=class extends Ni{InterpolantFactoryMethodLinear(t){return new Mu(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.DefaultInterpolation=Ul;Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends Ni{};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=kl;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends Ni{};wu.prototype.ValueTypeName="vector";var Su=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},PM=new Su,bu=class{constructor(t){this.manager=t!==void 0?t:PM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bu.DEFAULT_MATERIAL_NAME="__DEFAULT";var rc=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},oc=class extends rc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gh=new ve,Rp=new lt,Pp=new lt,Tu=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rp),Pp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pp),e.updateMatrixWorld(),Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Eu=class extends Tu{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ac=class extends rc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Eu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Du="\\[\\]\\.:\\/",LM=new RegExp("["+Du+"]","g"),ku="[^"+Du+"]",IM="[^"+Du.replace("\\.","")+"]",DM=/((?:WC+[\/:])*)/.source.replace("WC",ku),kM=/(WCOD+)?/.source.replace("WCOD",IM),UM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),NM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),OM=new RegExp("^"+DM+kM+UM+NM+"$"),zM=["material","materials","bones","map"],Au=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(LM,"")}static parseTrackName(t){let e=OM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Au;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mS=new Float32Array(1);var lc=class{constructor(t,e,i=0,s=1/0){this.ray=new So(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Sa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Cu(t,this,i,e),i.sort(Lp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Cu(t[s],this,i,e);return i.sort(Lp),i}};function Lp(n,t){return n.distance-t.distance}function Cu(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Cu(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ye=null,vs=null,nm=null,pi=!0,Nu=!1;function Oi(){if(!ye){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;ye=new n,vs=ye.createGain(),vs.gain.value=pi?.9:0,vs.connect(ye.destination)}return ye.state==="suspended"&&ye.resume(),ye}function Po(){if(Nu){Oi();return}Oi()&&(Nu=!0,BM())}function Lo(n){pi=n,vs&&vs.gain.setTargetAtTime(n?.9:0,ye.currentTime,.08),n&&Nu&&Po()}function zu(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(Math.max(i,2e-4),t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function ji(n,t,e,i,s,r,o){let a=ye.createOscillator(),l=ye.createGain();return a.type=n,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+i*.85),zu(l,e,.008,s,i),a.connect(l),l.connect(r||vs),a.start(e),a.stop(e+i+.1),a}function FM(){let n=ye.createBuffer(1,ye.sampleRate*1.2,ye.sampleRate),t=n.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return n}var Uu=null;function Ro(n,t,e,i,s,r=1){Uu||(Uu=FM());let o=ye.createBufferSource();o.buffer=Uu;let a=ye.createBiquadFilter();a.type=i,a.frequency.value=s,a.Q.value=r;let l=ye.createGain();zu(l,n,.01,e,t),o.connect(a),a.connect(l),l.connect(vs),o.start(n),o.stop(n+t+.1)}var Ou=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5];function Fu(n=0){if(!Oi()||!pi)return;let t=ye.currentTime,e=620+Math.min(n,6)*90;ji("sine",e,t,.14,.16,null,e*1.9),ji("triangle",e*2,t,.08,.05)}function mi(){if(!Oi()||!pi)return;let n=ye.currentTime;ji("sine",300,n,.12,.2,null,90),Ro(n,.06,.08,"bandpass",900,2)}function cn(n=-1){if(!Oi()||!pi)return;let t=ye.currentTime,e=Ou[(n>=0?n:Math.floor(Math.random()*5))%Ou.length];ji("sine",e,t,.7,.12),ji("sine",e*2.01,t,.35,.05),ji("sine",e*3.02,t,.16,.025)}function Rr(){if(!Oi()||!pi)return;let n=ye.currentTime,t=ye.createOscillator(),e=ye.createOscillator(),i=ye.createGain(),s=ye.createGain();t.frequency.value=660,e.frequency.value=660*1.414,i.gain.setValueAtTime(320,n),i.gain.exponentialRampToValueAtTime(1,n+1.6),e.connect(i),i.connect(t.frequency),zu(s,n,.005,.16,2.2),t.connect(s),s.connect(vs),t.start(n),e.start(n),t.stop(n+2.4),e.stop(n+2.4)}function dc(){if(!Oi()||!pi)return;let n=ye.currentTime;ji("sine",180,n,.09,.14,null,70),Ro(n,.04,.05,"lowpass",500)}function Zi(){!Oi()||!pi||Ro(ye.currentTime,.09,.07,"highpass",2400,.7)}function Xs(){if(!Oi()||!pi)return;let n=ye.currentTime;Ro(n,.35,.12,"bandpass",1400,.8),ji("sine",500,n,.25,.08,null,120)}function gi(){if(!Oi()||!pi)return;let n=ye.currentTime;Ro(n,.5,.09,"bandpass",700,.6),Ro(n+.1,.4,.06,"lowpass",300)}function Pa(){!Oi()||!pi||([0,2,4].forEach((n,t)=>setTimeout(()=>cn(n),t*160)),setTimeout(Rr,520))}function BM(){if(!ye||nm)return;let n=ye.createGain();n.gain.value=0,n.connect(vs),n.gain.setTargetAtTime(.05,ye.currentTime,3);let t=ye.createBiquadFilter();t.type="lowpass",t.frequency.value=420,t.connect(n);let e=[130.81,196,261.63].map((r,o)=>{let a=ye.createOscillator();a.type="sine",a.frequency.value=r,a.detune.value=(o-1)*4;let l=ye.createGain();return l.gain.value=.33,a.connect(l),l.connect(t),a.start(),a}),i=ye.createOscillator(),s=ye.createGain();i.frequency.value=.06,s.gain.value=.02,i.connect(s),s.connect(n.gain),i.start(),nm={g:n,oscs:e,lfo:i},im()}function im(){setTimeout(()=>{if(pi&&ye&&document.visibilityState==="visible"){let n=ye.currentTime,t=Ou[Math.floor(Math.random()*4)]/2;ji("sine",t,n,1.4,.035),ji("sine",t*2.005,n,.7,.014)}im()},12e3+Math.random()*14e3)}var VM=["\u661F\u6CB3\u503E\u843D\uFF0C\u4E07\u70B9\u6D41\u5149\u3002","\u5929\u5E55\u6D41\u9526\uFF0C\u591C\u67D3\u9752\u9713\u3002","\u94F6\u6C49\u65E0\u58F0\uFF0C\u661F\u6D77\u5165\u68A6\u3002","\u91D1\u4E4C\u6682\u9690\uFF0C\u5929\u5730\u5931\u8F89\u3002","\u8D64\u6708\u4E34\u7A7A\uFF0C\u4E07\u5C71\u6C89\u5F71\u3002","\u4E91\u751F\u5343\u5D82\uFF0C\u5C71\u9690\u6D6E\u70DF\u3002","\u96E8\u9701\u521D\u6674\uFF0C\u957F\u8679\u5367\u6C34\u3002","\u4E07\u76CF\u6D6E\u706F\uFF0C\u5BC4\u613F\u957F\u7A7A\u3002","\u767D\u9E64\u8854\u4E91\uFF0C\u632F\u7FBD\u5343\u5C71\u3002","\u6D77\u4E0A\u751F\u660E\u6708\uFF0C\u5929\u6DAF\u5171\u6B64\u65F6\u3002"];function sm(n,t){let e=new Kt;n.scene.add(e);let i=new Ie(new qn,new re({transparent:!0,depthWrite:!1,opacity:.83,fog:!1}),130);i.frustumCulled=!1,e.add(i);let s=new Wt(new je(1,24,16),new re({fog:!1}));e.add(s);let r=new ve,o=new Gt,a=-1,l=0,c=0,u=0,f=null;return(h,p)=>{if(!h){e.visible=!1,n.night(!1),f=null;return}if(h.pause)return;let x=h.clock>=700;f!==x&&(f=x,n.night(x));let y=h.clock%90,g=Math.floor(h.clock/90)+h.seed,m=(x?[0,1,2,2,7,7,9,4]:[5,6,8,8,5,6,8,3])[g%8];if(e.visible=y<29&&g%3!==0,e.visible){a!==g&&(a=g,t(VM[m])),e.position.copy(n.camera.position),s.visible=[3,4,9].includes(m),s.material.color.setHex(m===3?2367788:m===4?14702914:16770726),s.position.set(18,14+y*.75,-91),s.scale.setScalar(m===9?14:8),i.count=s.visible?0:m===8?22:130,i.material.opacity=Math.min(.86,y/3,(29-y)/4);for(let b=0;b<i.count;b++){let v=b/130,M=b*2.4,A=Math.sin(M)*88,k=b*73%39+18,[w,E,T,C,U,R,G]=[Math.cos(M)*88,k,A,.4,.4,.4,16771784];m===0&&(E=65-(b*9+y*15)%53,w+=E*.4,C=.12,U=2.8),m===1&&(w=Math.sin(v*6.28)*83,T=Math.cos(v*6.28)*83,E=29+9*Math.cos(y*.26+10*v),C=R=3,U=12,G=b%2?9296351:9600965),m===5&&(C=12,U=1.8,R=5,E=6+k*.12,w+=y*.63),m===6&&(w=62*Math.cos(v*Math.PI),T=-90,E=5+58*Math.sin(v*Math.PI),C=U=2,o.setHSL(v*.8,.72,.68),G=o.getHex()),m===7&&(E=-10+(y*2+b*7)%56,T*=.55,w*=.55,C=R=.6,U=1.1,G=16753475),m===8&&(w=(b*7+y*4)%130-65,E=21+Math.sin(b*.56)*4,T=-58+b,C=1.2,U=.18+.24*Math.abs(Math.sin(y*4+b)),R=.3,G=16644590),r.makeScale(C,U,R).setPosition(w,E,T),i.setMatrixAt(b,r),i.setColorAt(b,o.setHex(G))}i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}let S=performance.now(),_=h.ps.some(b=>b.h!==p.h&&!b.out&&Math.hypot(p.x-b.x,p.z-b.z)<35);if(_&&S>l&&(dc(),l=S+580),S>c){let b=p.z<0?[4,2,1,3,2,1,0,2]:[0,1,3,4,2,3,1,0];cn(b[u++%8]),c=S+(h.phase==="\u64A4\u79BB"?h.left<30?325:540:_?680:1850)}}}var GM=[[40,20,10,10,10,10],[15,35,10,10,20,10],[20,10,35,10,15,10],[15,10,10,35,15,15],[25,15,15,15,15,15]],HM=[[40,10,15,10,10,15],[15,35,10,10,20,10],[15,10,15,35,10,15],[25,15,15,15,15,15]];function rm(n){return n.ps.map(t=>{let e=n.ps.some(a=>a!==t&&a.h===t.h),i=(t.h?[t.hunts/3,t.chase/60,t.blocks/2,t.guard/2,e?t.assist/3:null,n.doors.length?t.finalHits:null]:[t.score/60,e?t.saves:null,1-t.hits/3,t.chase/60,e?t.assist/3:null,t.out==="\u64A4\u79BB"?1:0]).map(a=>a===null?null:Math.min(1,Math.max(0,a||0))),s=(t.h?GM:HM).map(a=>{let l=a.reduce((c,u,f)=>c+(i[f]===null?0:u),0);return Math.round(a.reduce((c,u,f)=>c+u*i[f],0)*100/l)}),r=Math.max(...s),o=(t.h?["\u8FFD\u6355","\u4FA6\u5BDF","\u62E6\u622A","\u9632\u5B88","\u7EFC\u5408"]:["\u4EFB\u52A1","\u6551\u63F4","\u7275\u5236","\u7EFC\u5408"])[s.lastIndexOf(r)];return{...t,total:r,style:o,values:i}}).sort((t,e)=>e.total-t.total||e.score-t.score)}function om(n){let t=(s,r)=>[100+Math.sin(s*Math.PI/3)*r,90-Math.cos(s*Math.PI/3)*r],e=(s,r)=>s.map((o,a)=>t(a,o*r).join(",")).join(" "),i=n.h?["\u6293\u6355","\u8FFD\u8E2A","\u62E6\u622A","\u9632\u5B88","\u534F\u4F5C","\u7EC8\u5C40"]:["\u4EFB\u52A1","\u6551\u63F4","\u751F\u5B58","\u7275\u5236","\u534F\u4F5C","\u64A4\u79BB"];return'<svg viewBox="0 0 200 180" width="200" style="display:block;margin:auto">'+[20,40,60].map(s=>'<polygon fill="none" stroke="#b7ad8d" points="'+e(Array(6).fill(1),s)+'"/>').join("")+'<polygon fill="#34776a77" stroke="#235a50" points="'+e(n.values,60)+'"/>'+i.map((s,r)=>'<text text-anchor="middle" font-size="11" x="'+t(r,77)[0]+'" y="'+(t(r,77)[1]+4)+'">'+s+"</text>").join("")+"</svg>"}var In=n=>n.pursuing?1.2:1;var Do=[["canal",-125,-9,39,16,"\u4E4C\u7BF7\u6C34\u5E02","\u4E09\u5F20\u8336\u68DA\u6CBF\u6CB3\u6392\u5F00\uFF0C\u7EA2\u5E06\u4ECE\u68DA\u540E\u63A2\u51FA\u5934\u3002","\u6CB9\u7EB8\u4F1E","market"],["mill",-122,-1,-17,15,"\u78A7\u6EAA\u78E8\u574A","\u6C34\u8F6E\u628A\u6EAA\u6C34\u4E00\u6597\u6597\u9001\u56DE\u6728\u69FD\uFF0C\u8FC7\u6865\u65F6\u542C\u5F97\u6700\u6E05\u695A\u3002","\u7AF9\u6C34\u8F66","mill"],["grove",-176,3,-45,19,"\u65E0\u663C\u68EE\u6797","\u5DE8\u4F1E\u6491\u8D77\u4E00\u7247\u66AE\u8272\uFF0C\u6811\u6839\u65C1\u7684\u5C0F\u8611\u83C7\u4EAE\u4E86\u4E00\u8DEF\u3002","\u591C\u5149\u83C7","mushroom"],["hollow",-236,-5,-3,18,"\u8424\u706B\u8C37","\u9EC4\u660F\u822C\u7684\u8C37\u5E95\uFF0C\u866B\u706F\u5728\u8568\u53F6\u4E0A\u65B9\u4E00\u660E\u4E00\u706D\u3002","\u8424\u77F3\u706F","firefly"],["desert",-255,6,62,21,"\u8D64\u971E\u8352\u6F20","\u98CE\u628A\u6C99\u4E18\u524A\u6210\u4E00\u9053\u9053\u5F27\u7EBF\uFF0C\u77F3\u95E8\u53EA\u5269\u534A\u622A\u3002","\u8D64\u7802\u5CA9","sand"],["oasis",-192,-10,88,17,"\u6708\u7259\u6CC9","\u51E0\u682A\u6930\u6811\u5F2F\u5411\u534A\u6708\u5F62\u7684\u6CC9\u773C\uFF0C\u6C99\u8272\u5728\u6C34\u8FB9\u6E10\u6D45\u3002","\u7409\u7483\u74F6","palm"],["bell",-184,10,16,14,"\u66AE\u949F\u5BFA","\u94DC\u949F\u60AC\u5728\u7EA2\u6881\u4E0B\uFF0C\u665A\u971E\u900F\u8FC7\u949F\u67B6\u843D\u5230\u77F3\u9636\u4E0A\u3002","\u94DC\u94C3","bell"],["clay",-131,-3,105,18,"\u9752\u74F7\u57E0","\u4E00\u6392\u9752\u91C9\u74F7\u575B\u9760\u5728\u957F\u7A91\u65C1\uFF0C\u7A91\u53E3\u8FD8\u6709\u4E00\u70B9\u706B\u3002","\u9752\u74F7\u74F6","kiln"],["spa",-95,12,-83,17,"\u6696\u7389\u6C64","\u767D\u6C7D\u4ECE\u677E\u679D\u4E0B\u5347\u8D77\uFF0C\u77F3\u6C60\u8FB9\u7F18\u843D\u7740\u4E00\u5708\u8584\u96EA\u3002","\u6E29\u6CC9\u77F3","spa"],["ice",-153,13,-136,21,"\u5317\u5883\u51B0\u6E56","\u51B0\u9762\u5C01\u7740\u7EC6\u957F\u7684\u767D\u7EB9\uFF0C\u6C34\u84DD\u8272\u7684\u51B0\u68F1\u5411\u6E56\u5FC3\u503E\u659C\u3002","\u51B0\u6676","ice"],["aurora",-89,25,-193,18,"\u6781\u5149\u539F","\u9752\u7D2B\u8272\u7684\u5149\u5E26\u4ECE\u51B0\u539F\u7684\u4E00\u5934\u7F13\u7F13\u6E38\u5230\u53E6\u4E00\u5934\u3002","\u6781\u5149\u77F3","aurora"],["cloud",-23,34,-136,17,"\u9CB8\u6E38\u5929\u6E21","\u4E91\u9CB8\u7684\u957F\u9CCD\u63A0\u8FC7\u6E21\u53E3\uFF0C\u98CE\u5439\u6563\u5B83\u8EAB\u540E\u7684\u4E91\u7D6E\u3002","\u4E91\u9CB8\u9CDE","whale"],["mirrorSky",23,27,-204,20,"\u5929\u7A7A\u4E4B\u955C","\u8584\u8584\u4E00\u5C42\u6D45\u6C34\u6258\u7740\u767D\u8272\u77F3\u62F1\uFF0C\u4E91\u5F71\u7A7F\u8FC7\u955C\u5FC3\u3002","\u4E91\u7EB9\u706F","mirror"],["sword",62,19,-119,19,"\u4E07\u5251\u5CF0","\u4E00\u67C4\u5DE8\u5251\u76F4\u5165\u5C71\u810A\uFF0C\u5251\u683C\u4E0A\u7684\u94DC\u8272\u8FD8\u6CA1\u892A\u53BB\u3002","\u7384\u94C1\u5251","sword"],["crater",119,7,-158,17,"\u661F\u843D\u8C37","\u9ED1\u8272\u9668\u77F3\u9677\u8FDB\u788E\u5CA9\u4E4B\u95F4\uFF0C\u6676\u7C07\u8FD8\u5E26\u7740\u661F\u706B\u3002","\u661F\u7802","meteor"],["port",137,-11.85,-34,17,"\u6D6E\u706F\u6E2F","\u706F\u5854\u7167\u7740\u6728\u7801\u5934\uFF0C\u7EA2\u5E06\u5728\u6E2F\u91CC\u8F7B\u8F7B\u8D77\u4F0F\u3002","\u767D\u87BA\u8D1D","port"],["cape",178,-10,-94,15,"\u56DE\u98CE\u5CAC","\u6D77\u5CAC\u4E0A\u7684\u98CE\u8F66\u8F6C\u4E2A\u4E0D\u505C\uFF0C\u5D16\u4E0B\u6709\u4E00\u7247\u6DF1\u6C34\u3002","\u5C0F\u98CE\u8F66","wind"],["spine",230,-8,-59,19,"\u9F99\u810A\u7FA4\u5C9B","\u9EDB\u8272\u77F3\u810A\u4ECE\u6D77\u91CC\u62F1\u8D77\uFF0C\u50CF\u4E00\u6761\u719F\u7761\u7684\u9F99\u3002","\u9F99\u7EB9\u77F3","spine"],["bone",258,-23,3,17,"\u9CB8\u843D\u6D77","\u4E00\u5217\u5DE8\u5927\u7684\u767D\u9AA8\u5F2F\u6210\u62F1\u5ECA\uFF0C\u5C0F\u9C7C\u5728\u808B\u9AA8\u4E4B\u95F4\u7A7F\u884C\u3002","\u9CB8\u9AA8\u7C2A","bone"],["palace",212,-24,59,20,"\u6D77\u5E95\u9F99\u5BAB","\u6BBF\u524D\u7684\u73E0\u706F\u6C89\u5728\u6D77\u5E95\uFF0C\u6A90\u89D2\u6709\u6210\u7FA4\u7684\u6E38\u9C7C\u3002","\u591C\u660E\u73E0","palace"],["coral",155,-22,62,18,"\u73CA\u745A\u5EAD","\u6A58\u7EA2\u7684\u73CA\u745A\u4ECE\u767D\u6C99\u4E2D\u957F\u51FA\u6765\uFF0C\u9C7C\u7FA4\u7ED5\u5F00\u679D\u6748\u3002","\u7EA2\u73CA\u745A","coral"],["sail",183,-11.8,4,14,"\u5343\u5E06\u6C40","\u9AD8\u6845\u6746\u4E0A\u6302\u7740\u6652\u5E72\u7684\u5E06\u5E03\uFF0C\u98CE\u4E00\u6765\u5C31\u9F13\u8D77\u809A\u5B50\u3002","\u7EA2\u5E06\u8239","sail"],["lagoon",112,-11.9,102,16,"\u9752\u87BA\u6E7E","\u6D45\u6EE9\u4E0A\u85CF\u7740\u6247\u8D1D\uFF0C\u660E\u4EAE\u7684\u6C99\u810A\u4E00\u8DEF\u4F38\u8FDB\u6D77\u91CC\u3002","\u6247\u8D1D","shell"],["marsh",-68,-11.8,91,17,"\u767D\u9E6D\u6CFD","\u82A6\u7A57\u62C2\u8FC7\u6728\u6869\uFF0C\u767D\u9E6D\u6536\u8D77\u4E00\u6761\u817F\u9759\u9759\u7B49\u9C7C\u3002","\u767D\u7FBD","reed"],["fire",-92,-11.7,154,17,"\u6D41\u706F\u6D66","\u4E00\u76CF\u76CF\u7EB8\u706F\u6563\u8FDB\u6D45\u6C34\uFF0C\u6447\u51FA\u788E\u91D1\u4F3C\u7684\u5012\u5F71\u3002","\u6CB3\u706F","lantern"],["islet",-34,-11.8,207,16,"\u5357\u6D77\u6930\u5C7F","\u6930\u5F71\u5728\u767D\u6C99\u4E0A\u6447\uFF0C\u4E00\u4E32\u5C0F\u5C9B\u5411\u5317\u6392\u5230\u5929\u5C3D\u5934\u3002","\u5C0F\u6930\u6811","palm"],["rain",8,-11.6,126,16,"\u542C\u96E8\u6D32","\u6C34\u4EAD\u6A90\u4E0B\u60AC\u7740\u957F\u957F\u77ED\u77ED\u7684\u7AF9\u7BA1\uFF0C\u96E8\u6EF4\u4E32\u6210\u4E86\u5E18\u3002","\u96E8\u94C3","rain"],["ruins",48,-23,184,21,"\u6C89\u661F\u53E4\u57CE","\u534A\u6C89\u7684\u77F3\u67F1\u56F4\u7740\u4E00\u5EA7\u65E7\u57CE\u95E8\uFF0C\u57CE\u5916\u662F\u5E7D\u84DD\u6DF1\u6D77\u3002","\u53E4\u57CE\u7816","ruins"],["forget",112,-24,202,15,"\u5FD8\u5DDD","\u5E7D\u9752\u7684\u706F\u706B\u6CBF\u6C34\u5E95\u6392\u6210\u4E24\u884C\uFF0C\u7167\u4EAE\u4E00\u6BB5\u77F3\u9636\u3002","\u5E7D\u83B2","spirit"],["moon",176,-11.8,150,19,"\u671B\u6F6E\u5C9B","\u5CB8\u8FB9\u4E24\u5EA7\u6708\u7259\u77F3\u95E8\u76F8\u5BF9\uFF0C\u6DA8\u6F6E\u65F6\u80FD\u542C\u89C1\u56DE\u58F0\u3002","\u6F6E\u97F3\u77F3","moon"]],am=[["town","canal","mill","ruin"],["mill","grove","hollow","desert","oasis","clay","canal"],["grove","bell","oasis"],["canal","bell","desert"],["hollow","bell"],["grove","ice","aurora","mirrorSky","crater","cape"],["mill","spa","snow"],["spa","ice"],["spa","cloud","temple"],["aurora","cloud","mirrorSky","sword","star"],["sword","crater"],["east","port","cape","spine","bone","palace","coral","lagoon","mirror"],["port","sail","spine"],["sail","palace"],["sail","coral"],["sail","bone"],["bend","port"],["clay","marsh","lotusLake"],["marsh","fire","islet","rain","lotusLake"],["rain","marsh"],["rain","lagoon","moon","palace"],["moon","forget","ruins","islet"],["rain","ruins"],["ruins","lagoon"]].flatMap(n=>n.slice(1).map((t,e)=>[n[e],t])),wn=new Map(Do.map(n=>[n[0],n])),Ft=-12.6,fc=-26,Fe=306,Be=246,hn=2,zn=Fe*2/hn+1,$s=Be*2/hn+1,xi=new Float32Array(zn*$s).fill(fc),WM=new Set(["cloud","mirrorSky"]),qM=Do.filter(n=>!WM.has(n[0])),XM=n=>n*n*(3-2*n);for(let n=0;n<$s;n++)for(let t=0;t<zn;t++){let e=t*hn-Fe,i=n*hn-Be,s=Math.sin(.13*e+.04*i)+.6*Math.cos(.24*i-.16*e)+.31*Math.sin(.38*e+.47*i),r=fc+.45*s;for(let[,o,a,l,c]of qM){let u=a<-15?14:a<-11?12:a<-7?22:46,f=Math.hypot(e-o,i-l)-c;if(f>u+6)continue;if(f<=2.1){r=a-.025;break}let h=Math.min(1,(f-2.1)/(u+3*s));r=Math.max(r,a-.025+(fc-a)*XM(h)+Math.sin(h*Math.PI)*s*(a<-7?.65:2.1))}xi[n*zn+t]=r}function Xe(n,t){let e=(n+Fe)/hn,i=(t+Be)/hn,s=Math.floor(e),r=Math.floor(i);if(s<0||s>=zn-1||r<0||r>=$s-1)return fc;let o=e-s,a=i-r,l=r*zn+s;return o+a<=1?xi[l]*(1-o-a)+xi[l+1]*o+xi[l+zn]*a:xi[l+zn+1]*(o+a-1)+xi[l+1]*(1-a)+xi[l+zn]*(1-o)}var W=(n=0,t=0,e=0)=>new lt(n,t,e),Xt=(n,t,e)=>Math.max(t,Math.min(e,n)),Ji=[],lm=[],mc=[],qt={};function Ys(n,t,e,i){let s={id:n,p:W(t,e,i),links:[]};return qt[n]=s,s}function Ki(n,t,e,i,s,r,o=1){let a=Ys(n,t,e,i);Ji.push({...a,r:s,name:r,sign:o})}Ki("home",0,0,0,8.6,"\u6816\u58A8\u5EAD");Ki("hall",-5,3.4,-2.5,2.7,"\u542C\u98CE\u9601 \xB7 \u4E8C\u5C42");Ki("tower",-5,6.8,-2.5,2.5,"\u542C\u98CE\u9601 \xB7 \u4E09\u5C42");Ki("tree",4,4,-3,2.35,"\u6811\u4E0A\u8336\u53F0");Ki("gate",13.5,6,-3,3.85,"\u6708\u95E8\u6D6E\u5C9B");Ki("cave",0,-5.8,1.3,7.9,"\u4F0F\u6CC9\u6D1E");Ki("turn",-11.5,-2.6,6,1.28,"\u4E34\u6E0A\u53F0");Ki("west",-14,4,-3,3.1,"\u677E\u98CE\u53F0");Ki("under",13.5,2.1,-3,3.25,"\u5012\u60AC\u5EAD",-1);Ys("step",5.4,0,3.7);Ys("north",-5,0,-2.5);Ys("out",-7.89,0,3.4);Ys("in",-4.4,-5.8,6.8);Ys("tea",0,0,3);Ys("well",3,-5.8,4);var La=Ys("lotus",3.1,0,2.6).p;function Ze(n,t,e=0,i=!1){let s=qt[n],r=qt[t];if(s.links.push(r),r.links.push(s),!e)return;let o=r.p.clone().sub(s.p).setY(0).normalize(),a=f=>i?0:Math.max(0,(Ji.find(h=>h.id===f.id)?.r||0)-.06),l=s.p.clone().addScaledVector(o,a(s)),c=r.p.clone().addScaledVector(o,-a(r)),u=Math.hypot(c.x-l.x,c.z-l.z);lm.push({id:n+"-"+t,from:s,to:r,a:l,b:c,w:e,len:u,ux:o.x,uz:o.z,lift:i,sign:1,name:i?"\u4E58\u98CE\u4E95":wn.has(n)||wn.has(t)?Math.min(s.p.y,r.p.y)<Ft?"\u6D77\u5E95\u53E4\u9053":"\u5C71\u6D77\u957F\u9053":"\u6728\u6808\u9053"})}Ze("tea","lotus");Ze("lotus","step");Ze("tea","home");Ze("tea","step");Ze("tea","out");Ze("home","north");Ze("home","step");Ze("home","out");Ze("north","out");Ze("north","hall",1,!0);Ze("hall","tower",1,!0);Ze("hall","tree",1.75);Ze("tree","step",2.15);Ze("tree","gate",1.95);Ze("west","tower",1.85);Ze("out","turn",2.1);Ze("turn","in",2.1);Ze("in","cave");Ze("in","well");Ze("well","cave");var Fn=[["bamboo",-42,3,-14,12,"\u542C\u7AF9\u8C37","\u7AF9\u5F84\u7A7F\u8FC7\u5C71\u8179\uFF0C\u5F80\u5317\u662F\u96EA\u7EBF\u3002"],["ruin",-74,-2,-21,13,"\u77F3\u9690\u6797","\u7A7F\u8FC7\u53E4\u8001\u7684\u77F3\u9635\uFF0C\u5411\u5357\u4E0B\u5230\u706F\u5E02\u3002"],["town",-77,-4,19,15,"\u6795\u6CB3\u9547","\u6CBF\u7740\u706F\u706B\u548C\u767D\u5899\uFF0C\u627E\u5C0F\u9547\u4E2D\u592E\u7684\u957F\u8857\u3002"],["maple",-43,1,32,13,"\u4E39\u67AB\u6E21","\u67AB\u6811\u63A9\u6620\u7684\u6E21\u53E3\uFF0C\u897F\u63A5\u53E4\u9547\u3002"],["ferry",-21,-2,26,6,"\u98CE\u94C3\u6E21","\u4E24\u6761\u6808\u9053\u5728\u8FD9\u91CC\u6C47\u5165\u56DE\u5BB6\u7684\u8DEF\u3002"],["snow",-43,15,-49,12,"\u767D\u9E7F\u5CAD","\u96EA\u677E\u548C\u5CED\u58C1\u4E4B\u95F4\uFF0C\u62AC\u5934\u80FD\u770B\u89C1\u5C71\u9876\u7684\u6BBF\u5B87\u3002"],["temple",-8,29,-68,14,"\u4E91\u4E0A\u5929\u5BAB","\u7FA4\u5CF0\u4E4B\u5DC5\uFF0C\u5F80\u5357\u80FD\u671B\u89C1\u5BB6\u91CC\u7684\u53E4\u6811\u3002"],["steps",-4,20,-37,7,"\u6458\u661F\u53F0","\u6CBF\u60AC\u7A7A\u957F\u9636\u5411\u4E0A\uFF0C\u542C\u98CE\u58F0\u7A7F\u8FC7\u661F\u73AF\u3002"],["star",26,24,-57,10,"\u89C2\u661F\u5D16","\u60AC\u7A7A\u7684\u6D51\u4EEA\u7EC8\u65E5\u8F6C\u52A8\u3002"],["ridge",53,16,-42,11,"\u9752\u5C4F\u5C71","\u5C71\u80CC\u6709\u4E00\u6761\u8DEF\u901A\u5411\u4E1C\u6D77\u3002"],["east",85,10,-28,13,"\u4E1C\u6D77\u671B\u697C","\u9AD8\u53F0\u5C3D\u5934\u6709\u4E00\u7247\u60AC\u5728\u4E91\u91CC\u7684\u6D77\u3002"],["teaHill",36,8,-13,10,"\u8336\u5C71","\u8FC7\u4E86\u6708\u95E8\u6D6E\u5C9B\uFF0C\u6CBF\u8336\u5784\u4E00\u8DEF\u5411\u4E1C\u3002"],["falls",62,6,-4,14,"\u98DE\u7011\u9876","\u7ED5\u8FC7\u60AC\u5D16\u5916\u4FA7\u7684\u6808\u9053\uFF0C\u53EF\u4EE5\u8D70\u5230\u7011\u5E03\u4E0B\u9762\u3002"],["elbow",92,0,2,6,"\u542C\u6CC9\u53F0","\u4E00\u8DEF\u5F80\u4E0B\uFF0C\u770B\u770B\u6C34\u6D41\u53BB\u4E86\u54EA\u91CC\u3002"],["bend",82,-6,23,6,"\u56DE\u6F9C\u6808","\u4ECE\u7011\u5E03\u5916\u4FA7\u7ED5\u5230\u60AC\u5D16\u7684\u80CC\u9762\u3002"],["pool",62,-11,-1,15,"\u6C34\u5E18\u6D1E","\u62AC\u5934\u662F\u98DE\u7011\u9876\uFF0C\u811A\u4E0B\u662F\u53D1\u5149\u7684\u6F6D\u6C34\u3002"],["reef",42,-9,24,10,"\u8424\u77F3\u6EE9","\u8D70\u8FC7\u84DD\u8272\u6676\u7C07\uFF0C\u6CBF\u957F\u6865\u53BB\u6708\u6E56\u3002"],["reed",15,-6,30,10,"\u82A6\u82B1\u6D32","\u534A\u5C9B\u5411\u5317\u6709\u4E00\u6761\u8DEF\uFF0C\u5F84\u76F4\u56DE\u5230\u4F0F\u6CC9\u6D1E\u3002"],["lotusLake",-4,-9,60,15,"\u5343\u53F6\u83B2\u6E56","\u83B2\u53F6\u6D6E\u5728\u6C34\u9762\u4E0A\uFF0C\u8D70\u5230\u82B1\u5FC3\u8BD5\u8BD5\u3002"],["mirror",33,-3,64,13,"\u955C\u6708\u6E7E","\u7A7F\u8FC7\u5C71\u6D77\u76F8\u6620\u7684\u6708\u73AF\uFF0C\u56DE\u5230\u9AD8\u5904\u7684\u5929\u5BAB\u3002"],...Do];for(let[n,t,e,i,s,r]of Fn)Ki(n,t,e,i,s,r),qt[n].remote=!0;var Bu=[["west","bamboo"],["bamboo","ruin"],["ruin","town"],["town","maple"],["maple","ferry"],["ferry","turn"],["bamboo","snow"],["snow","temple"],["temple","steps"],["steps","star"],["star","temple"],["star","ridge"],["ridge","east"],["east","falls"],["ridge","teaHill"],["teaHill","gate"],["teaHill","falls"],["falls","elbow"],["elbow","bend"],["bend","pool"],["pool","reef"],["reef","reed"],["reed","in"],["reed","lotusLake"],["lotusLake","mirror"],["mirror","reef"],["ferry","lotusLake"],...am];for(let[n,t]of Bu)Ze(n,t,3);var gc=[La,qt.lotusLake.p,qt.steps.p],cm=[{from:"gate",to:"under",sign:1},{from:"under",to:"gate",sign:-1},{from:"mirror",to:"temple",sign:1},{from:"temple",to:"mirror",sign:1}].map(n=>({...n,p:qt[n.from].p})),_s=lm.filter(n=>!n.lift),$M={cave:[15,135,285],ruin:[60,150],town:[75,195],maple:[30,195],ferry:[315],reed:[30,150],pool:[90,165,270],bend:[90,195],reef:[90,330],lotusLake:[75,195,285],mirror:[75,165],canal:[135],oasis:[195],port:[315,180],cape:[60,195],spine:[45,240],sail:[105,180,270],lagoon:[15,165],marsh:[135,300],fire:[75,225],islet:[90,195],rain:[45,180],moon:[75,195]},yi=Ji.flatMap(n=>($M[n.id]||[]).map(t=>{let e=t*Math.PI/180,i=Math.sin(e),s=-Math.cos(e),r=n.p.clone().add(W(i,0,s).multiplyScalar(n.r)),o=Math.max(wn.has(n.id)?12:6,Math.ceil((r.y-Ft)*1.4)),a=W(r.x+o*i,Ft+.19,r.z+o*s);return{dock:!0,deck:n,a:r,b:a,ux:i,uz:s,len:o,w:4.4,sign:1,name:n.name+" \xB7 \u706F\u6E21"}}));for(let{a:n,b:t,w:e,len:i,ux:s,uz:r,from:o,to:a,deck:l}of[..._s,...yi]){if(l?!wn.has(l.id):!wn.has(o.id)&&!wn.has(a.id))continue;let c=hn*Math.SQRT2+e*.5,u=Math.max(0,Math.floor((Math.min(n.x,t.x)-c+Fe)/hn)),f=Math.max(0,Math.floor((Math.min(n.z,t.z)-c+Be)/hn));for(let h=f;h<$s&&h*hn-Be<=Math.max(n.z,t.z)+c;h++)for(let p=u;p<zn&&p*hn-Fe<=Math.max(n.x,t.x)+c;p++){let x=p*hn-Fe-n.x,y=h*hn-Be-n.z,g=x*s+y*r;if(g<-c||g>i+c||Math.abs(x*r-y*s)>c)continue;let m=h*zn+p;xi[m]=Math.min(xi[m],n.y+(t.y-n.y)*g/i-.075)}}var Ia=[[-5.8,1.2,1.3],[-3,-3.4,1.45],[2,-3,1.55],[5.9,1.8,1.22]],Vu=[[1.35,-4.55,1.05],[-14.7,-4.1,.55],[15.8,-4.4,.45]];function Pr(n,t,e,i,s){mc.push({x:n,z:t,r:e,base:i,top:s})}Ia.forEach(([n,t,e])=>Pr(n,t,e,-5.8,0));Vu.forEach(([n,t,e],i)=>Pr(n,t,e,[0,4,6][i],i?9:9.6));function Ve(n,t=1){for(let e of mc){let i=n.y+t*.38;if(i<=e.base||i>=e.top)continue;let s=n.x-e.x,r=n.z-e.z,o=Math.hypot(s,r),a=e.r+.31;o<a&&(n.x=e.x+(o?s/o:1)*a,n.z=e.z+(o?r/o:0)*a)}}function Gu(n,t,e,i=0){if(n.r)return(t-n.p.x)**2+(e-n.p.z)**2<=(n.r+i)**2?n.p.y:null;let s=t-n.a.x,r=e-n.a.z,o=s*n.ux+r*n.uz;return o<(n.dock?-.65:-.04)||o>n.len+.04||Math.abs(s*n.uz-r*n.ux)>n.w*.5+i?null:n.a.y+(n.b.y-n.a.y)*Xt(o/n.len,0,1)}var Hu=[...Ji,..._s,...yi],pc=new Map,ko=n=>Math.floor(n/10),hm=(n,t)=>n*1024+t;for(let n of Hu){let t=n.p||n.a,e=n.p||n.b,i=(n.r||n.w)+.3;for(let s=ko(Math.min(t.x,e.x)-i);s<=ko(Math.max(t.x,e.x)+i);s++)for(let r=ko(Math.min(t.z,e.z)-i);r<=ko(Math.max(t.z,e.z)+i);r++){let o=hm(s,r);pc.has(o)||pc.set(o,[]),pc.get(o).push(n)}}var YM={wild:!0,name:"\u5C71\u91CE"},jM={wild:!0,name:"\u6D77\u5E8A"};function ne(n,t=1,e=.26){let i=null;for(let s of pc.get(hm(ko(n.x),ko(n.z)))||[]){if(s.sign!==t)continue;let r=Gu(s,n.x,n.z,.05);r!==null&&(r-n.y)*t<=e&&(!i||(r-i.y)*t>0)&&(i={s,y:r})}if(!i&&t===1&&Math.abs(n.x)<Fe&&Math.abs(n.z)<Be){let s=Xe(n.x,n.z);if(s<=n.y+e&&(s>=Ft-.38||Math.abs(n.x)>94||Math.abs(n.z)>78))return{s:s<Ft?jM:YM,y:s}}return i}function js(n,t=1){let e=ne(n,t)?.s;if(e?.dock)return qt[e.deck.id];if(e&&qt[e.id]?.remote)return qt[e.id];if(e&&!e.r&&!e.wild)return e.a.distanceToSquared(n)<e.b.distanceToSquared(n)?e.from:e.to;let i=qt.under,s=1/0;for(let r of Object.values(qt)){if(r===qt.under!=t<0||e&&!e.wild&&r.p.y!==e.p.y)continue;let o=r.p.distanceToSquared(n);o<s&&(i=r,s=o)}return i}function xc(n,t){let e=[[n]],i=new Set([n]);for(let s of e){let r=s[s.length-1];if(r===t)return s.slice(1);for(let o of r.links)i.has(o)||(i.add(o),e.push([...s,o]))}return[]}function Wu(n,t){let e=_s.find(i=>i.from===n&&i.to===t||i.from===t&&i.to===n);return e?(e.from===n?[e.a,e.b]:[e.b,e.a]).map(i=>({p:i})).concat(t):[t]}var Je=["\u5FA1\u91D1","\u5FA1\u98CE","\u5FA1\u6C34","\u9041\u5F71","\u7F29\u5730"],_c=["#e7b346","#6adcb3","#56bef6","#bd87ee","#d88753"],Mi=Fn.map(([n,t,e,i,s,r])=>{let o=W(t+3,e,i+3);return Ve(o,1),{id:n,name:r,x:o.x,y:e,z:o.z}}),Xn=Mi.filter(n=>n.y>=Ft),Fi=Xn.filter(n=>"teaHill cloud port rain".split(" ").includes(n.id)),Ht=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),vi=n=>n[Math.floor(Math.random()*n.length)],Qi=n=>n.map(t=>[Math.random(),t]).sort((t,e)=>t[0]-e[0]).map(t=>t[1]),_i=n=>({x:n.x,y:n.y,z:n.z}),ZM="\u5BFB\u58A8\u5F52\u6E90 \u6D77\u5E95\u5BFB\u73E0 \u96EA\u5C71\u95EE\u9053 \u7075\u517D\u5BFB\u8E2A \u5C71\u6CB3\u7559\u5F71 \u9057\u8FF9\u5BFB\u5B9D \u5C71\u6CB3\u8865\u5377 \u661F\u8FB0\u5F52\u4F4D \u4E94\u884C\u5F52\u9635 \u53E4\u949F\u56DE\u54CD \u58A8\u8FF9\u590D\u539F \u516B\u5366\u7384\u673A \u98DE\u9E3F\u4F20\u4E66 \u7075\u73E0\u5F52\u6D77 \u53E4\u5377\u5F52\u85CF \u5929\u706F\u5F15\u8DEF \u4ED9\u917F\u8FDC\u9001 \u9547\u5C71\u4E4B\u5B9D \u53CC\u751F\u5171\u9E23 \u9634\u9633\u76F8\u5408 \u9694\u5CB8\u4F20\u97F3 \u540C\u5FC3\u5F15\u58A8 \u53CC\u94A5\u5F00\u95E8 \u98CE\u6C34\u76F8\u6D4E \u4E09\u624D\u5F52\u4F4D \u5343\u706F\u7948\u613F \u53E4\u9635\u91CD\u542F \u9547\u5B88\u7075\u6CC9 \u5C71\u6CB3\u5171\u7ED8 \u4E07\u7075\u5F52\u5B97 \u6781\u5149\u4E4B\u7EA6 \u9F99\u5BAB\u79D8\u5B9D \u5929\u5916\u9668\u661F \u58A8\u6D77\u5C01\u5370 \u767B\u5929\u4E4B\u8DEF \u5C71\u6CB3\u5927\u5178".split(" "),zi=n=>!n.out&&!n.seal,$n=n=>n?.phase==="\u63A2\u7D22",Bi=n=>$n(n)||["\u7EC3\u4E60","\u5E38\u89C4","\u64A4\u79BB"].includes(n.phase),Lr=n=>$n(n)||n.phase==="\u7EC3\u4E60",Mc=(n,t)=>n.ps.filter(e=>t.h!==e.h&&zi(e));function yc(n,t){Object.assign(n,_i(t)),n.warp++,n.jump=null,n.fly=n.lotus=n.dashing=n.shade=!1,n.aim=null}function dm(n,t=1,e=!1){let i=[...n,...Array.from({length:t},(r,o)=>({id:"@ai"+o,name:"\u58A8\u536B"+(o+1),ai:!0,h:!0}))].map((r,o)=>({...r,..._i(Xn.find(a=>a.id==="town")),h:!!r.h,x:-74+o*.55,g:o%5,warp:1,hits:0,cd:0,immune:0,lock:0,seal:0,exit:0,score:0,saves:0,assist:0,hunts:0,blocks:0,guard:0,chase:0,finalHits:0,temper:vi(["\u5DE1\u903B","\u8FFD\u730E","\u62E6\u622A","\u4FA6\u5BDF","\u4F0F\u51FB"]),dir:{x:0,y:0,z:1}})),s=i.filter(r=>!r.h).length;return{seed:Math.floor(Math.random()*1e4),ps:i,n:s,hard:e,phase:"\u7EC3\u4E60",left:120,t:0,clock:Math.random()*1200,limit:s===1?35:s*30,target:s*60,red:0,green:0,jobs:[],doors:[],marks:[],pause:0,bank:300,events:[],uid:0,loot:[],refills:[],pulse:0,noticeTime:0}}function fm(n,t){let e=Math.atan2(n.dir.x,n.dir.z)+Math.PI/2;for(let i of[2.2,3.6])for(let s of[0,4,2,6,1,3,5,7]){let r=e+s*Math.PI/4,o=W(n.x+Math.sin(r)*i,n.y,n.z+Math.cos(r)*i);Ve(o);let a=ne(o,1,.6);if(!(!a||Math.abs(a.y-n.y)>.6)&&(o.y=a.y,!(Ht(o,n)>4||!Ir(n,o)||t.some(l=>Ht(l,o)<1.7))))return o}return n}function pm(n,t){let e=dm(n.map(o=>({id:o,name:o})),0),i=$n(t)?t.ps.filter(o=>n.includes(o.id)):[],s=$n(t)?t:e;s.phase="\u63A2\u7D22",s.left=0,s.n=n.length;let r=Mi.find(o=>o.id==="town");return s.ps=e.ps.map(o=>{let a=i.find(c=>c.id===o.id);if(a)return a;let l={...r,dir:o.dir};return Object.assign(o,_i(i.some(c=>Ht(c,r)<1.7)?fm(l,i):r)),i.push(o),o}),s.marks=s.marks.filter(o=>n.includes(o.id)),s}function Zs(n,t,e){n.phase=t,n.left=e,n.t=0}function JM(n){let t=!1;for(let e of[!1,!0]){let i=Qi(n.ps.filter(a=>!a.ai&&a.h===e&&!a.away)),s=new Set,r=[];for(let a of i)s.has(a.g)?r.push(a):s.add(a.g);let o=[0,1,2,3,4].filter(a=>!s.has(a));for(let a of r.slice(0,o.length))a.ready=!1,a.g=o.pop(),t=!0}return t&&(n.retry=!0,n.left=10),t}function KM(n){for(let t of[!0,!1]){let e=Qi(n.ps.filter(r=>r.h===t)).sort((r,o)=>+!!r.ai-+!!o.ai),i=new Set(e.filter(r=>!r.ai).map(r=>r.g)),s=new Set;for(let r of e)i.size<5&&(s.has(r.g)||r.ai&&i.has(r.g))&&(r.g=vi([0,1,2,3,4].filter(o=>!i.has(o)))),s.add(r.g),i.add(r.g)}}function wc(n,t,e=!1){let i=n.ps.length,s=i<=3?0:i<=5?1:i<=8?2:3,r=n.ps.filter(u=>u.h!==t.h&&!u.out&&(e||u.spawned)),o=n.ps.filter(u=>u!==t&&u.h===t.h&&u.spawned&&!u.out),a=Qi(Xn).filter(u=>r.every(f=>Ht(u,f)>=(e?100:[200,150,120,100][s]))&&(e?Ht(t,u)>=80:o.every(f=>Ht(u,f)>=[50,40,30,20][s]))),l=a.filter(u=>[...o,...n.jobs].some(f=>Ht(u,f)<80)),c=vi(e&&l.length?l:a);return c?(yc(t,c),t.exit=0,t.exitDoor=null,t.spawned=!0,t.frozen=t.reveal=t.seal=t.rescue=t.runes=0,t.immune=t.h?0:e?5:10,t.dest=null,t.seek=null,t.use=!1,!0):(t.seal=.5,!1)}function Da(n,t){let e=n.ps.filter(y=>!y.h&&!y.out).length,i=Math.random(),s=i<.6?1:i<.85?2:i<.95?3:4,r=s>e||!n.jobs.some(y=>y.need===1)?1:s,o=!t&&Math.random()<(n.red/n.limit>n.green/n.target?.15:.06),a=o?30+Math.floor(Math.random()*6):r===1?Math.floor(Math.random()*18):r===2?18+Math.floor(Math.random()*6):r===3?24+Math.floor(Math.random()*5):29,l=r===4?e:r,c=Math.floor(Math.random()*3),u=a>=12&&a<=17||a===31,f=t||vi(Xn);[1,2,30,31].includes(a)&&(f=Mi.find(y=>y.id==={1:"coral",2:"snow",30:"aurora",31:"palace"}[a]));let h=Xn.filter(y=>y.id!==f.id&&Fi.every(g=>Ht(g,y)>=[80,150,250][c])),p=a>=6&&a<12,x={...f,kind:a,uid:++n.uid,title:ZM[a],need:l,points:o?40+10*c:[[5,10,15],[15,20,30],[25,35,45],[35,50,65]][r-1][c],cargo:u&&h.length>0,progress:0,origin:f,born:n.t,idle:0,special:o,seconds:2+c*2,code:p?Array.from({length:c+3},()=>vi(["1","2","3"])).join(""):null};if(u&&!h.length)return Da(n);if(x.cargo&&(x.to=vi(h)),[0,1,3,5,19,22,24,25,26,28,33,34].includes(a)){let y=a===33||a===34?3:2;x.route=Array.from({length:y},(g,m)=>a===34?Xn.find(S=>S.id===["snow","temple","sword"][m]):a===33?vi(Xn):{...f,x:f.x+Math.cos(m*3.14)*6,z:f.z-2}),x.stage=0,x.seconds=1.4}n.jobs.push(x)}function QM(n){let t=n.ps.length;Zs(n,"\u5E38\u89C4",(t<=3?10:t<=5?15:t<=8?20:25)*60),n.events=[.43,...Math.random()<.5?[.74]:[]].map((s,r)=>({t:n.left*s,title:r?"\u4E07\u58A8\u5F52\u5BC2":vi(["\u7075\u9635\u5171\u9E23","\u58A8\u6F6E\u6D8C\u52A8"])}));for(let s of n.ps)Object.assign(s,{spawned:!1,cd:0,lock:0,jump:null,ready:!1,markCd:0,frozen:0,reveal:0});for(let s=0;s<32&&(n.ps.forEach(r=>r.spawned=!1),!Qi(n.ps).every(r=>wc(n,r)));s++);let e=n.ps.filter(s=>!s.h);for(let s of e)Da(n,Xn.slice().sort((r,o)=>Ht(r,s)-Ht(o,s))[0]);let i=Qi(Xn.filter(s=>!n.jobs.some(r=>r.id===s.id))).sort((s,r)=>Ht(s,e[0])-Ht(r,e[0]));Da(n,i[0]),Da(n,i[1]),xm(n)}function Ir(n,t){for(let e=1;e<12;e++){let i=e/12,s=n.x+(t.x-n.x)*i,r=n.y+(t.y-n.y)*i+.55,o=n.z+(t.z-n.z)*i;if(Xe(s,o)>r||mc.some(a=>r>a.base&&r<a.top&&Math.hypot(a.x-s,a.z-o)<a.r))return!1}return!0}function mm(n){if(n.y<=Ft+.25)return!1;let t=ne(n,1,.2);return n.y-Math.max(Ft,Xe(n.x,n.z),t?.y??-1/0)>(n.fly?.3:2.5)}var Xu=4,$u=6,Uo=n=>mm(n)?$u:Xu,No=n=>n.h&&zi(n)&&!n.cd&&!n.lock&&!n.frozen&&!n.shade&&!n.dashing&&!n.jump;function tw(n,t,e){if(Ht(n,t)<=e&&Ir(n,t))return!0;let i=n.sample,s=t.sample;if(!i?.can||!s?.valid||i.warp!==n.warp||s.warp!==t.warp||!n.fly&&!t.fly&&!n.lotus&&!t.lotus&&!t.shade)return!1;let r=W().subVectors(i,s),o=W().subVectors(n,t).sub(r),a=-r.dot(o)/o.lengthSq();if(!(a>0&&a<1))return!1;let l=W().lerpVectors(i,n,a),c=W().lerpVectors(s,t,a);return Ht(l,c)<=Math.min(e,i.radius)&&Ir(l,c)}function ew(n,t){if(!No(t))return;let e=Uo(t),i=Mc(n,t).filter(s=>!s.immune&&tw(t,s,e)).sort((s,r)=>Ht(s,t)-Ht(r,t))[0];if(i){if(t.cd=t.free?0:5,n.phase==="\u7EC3\u4E60"){i.immune=2,n.practiceHit={t:n.t,who:t.name,target:i.name};return}t.hunts++,n.phase==="\u64A4\u79BB"&&t.finalHits++,(i.use||i.exitDoor)&&t.guard++;for(let s of n.ps)s.h&&s!==t&&Ht(s,i)<20&&s.assist++;if((i.fast||i.exitDoor)&&t.blocks++,i.hits++,i.exit=0,i.exitDoor=null,i.jump=null,i.aim=null,i.use=!1,n.phase==="\u5E38\u89C4"&&(n.red+=[20,15,10][i.hits-1]||0),n.phase==="\u64A4\u79BB"||i.hits>=3)i.out="\u6DD8\u6C70";else{if(mm(i)){let s=ne(i,1,.1);i.y=Math.max(Xe(i.x,i.z),s?.y??Ft,Ft),i.warp++}i.seal=i.hits*60,i.rune=vi([1,2,3]),i.runes=0,i.rescue=0}for(let s of n.jobs)(s.owner===i.id||s.people?.includes(i.id))&&(s.progress=s.need>1?s.progress/2:0,s.cargo&&(s.owner=null,Object.assign(s,s.origin)))}}function Dr(n,t){return n.phase!=="\u64A4\u79BB"||n.left>120?!0:n.left>60&&n.kept.includes(t.id)}var Yu=n=>$n(n)?["\u96C6\u5408","\u7B49\u4E00\u7B49","\u770B\u8FD9\u91CC","\u4E00\u8D77\u62CD\u7167","\u8DDF\u968F\u6211"]:["\u96C6\u5408","\u5371\u9669","\u534F\u4F5C","\u53D1\u73B0\u654C\u4EBA","\u8DDF\u968F\u6211"];function ju(n,t,e,i){if(!(!t||t.out||n.pause)){if(n.phase==="\u9009\u89D2"&&e==="choose"&&Je[i]&&!t.ready){t.g=i,t.ready=!0;return}if(Bi(n)){if(Lr(n)&&(e==="choose"&&Number.isInteger(i)&&Je[i]&&(t.g=i),e==="jump"&&Number.isInteger(i)&&Mi[i]&&yc(t,Mi[i])),$n(n)){if(e==="visit"){let s=n.ps.find(r=>r.id===i&&r!==t);s&&yc(t,fm(s,n.ps.filter(r=>r!==t)))}if(e!=="mark")return}if(n.phase==="\u7EC3\u4E60"&&(e==="ready"&&(t.ready=!0),e==="switch"&&(t.h=!t.h,t.cd=0),e==="free"&&(t.free=!t.free,t.cd=0)),e==="rune"&&t.seal){t.rune===i&&t.runes++,t.rune=vi([1,2,3]),t.runes>=(t.hits===1?12:20)&&wc(n,t,!0);return}if(!(t.seal&&e!=="mark")&&!(t.away||t.frozen)){if(e==="use"&&(t.use=!!i),e==="glyph"&&!n.jobs.some(s=>s.owner===t.id))for(let s of n.jobs)!t.h&&s.code&&s.progress<.99999&&Ht(t,s)<5&&(s.progress=i==s.code[Math.round(s.progress*s.code.length)]?s.progress+1/s.code.length:0);if(e==="skill"&&(t.power=1),e==="blink"&&(t.sample=null,t.lock=Math.max(t.lock,.5)),e==="jump"&&!Lr(n)&&!t.gateCd&&!t.jump){let s=Fi.find(o=>Ht(o,t)<6&&Dr(n,o)),r=Fi[i];s&&r&&s!==r&&Dr(n,r)&&(t.jump={from:s,to:r,time:n.jobs.some(o=>o.owner===t.id)?5:3})}if(e==="mark"&&!t.markCd){let s=Number.isInteger(i?.spot)?Mi[i.spot]:null,r=Mc(n,t).find(c=>Ht(t,c)<90&&Ir(t,c)&&((c.x-t.x)*t.dir.x+(c.y-t.y)*t.dir.y+(c.z-t.z)*t.dir.z)/Ht(t,c)>.972),o=t.seal?"\u6C42\u6551":Yu(n)[i?.kind]||"\u96C6\u5408",a=!s&&r&&["\u96C6\u5408","\u53D1\u73B0\u654C\u4EBA"].includes(o)?r:null;a&&(a.alert=2);let l=n.marks.filter(c=>c.id===t.id);l.length>=3&&n.marks.splice(n.marks.indexOf(l[0]),1),n.marks.push({..._i(t.seal?t:s||a||t),h:t.h,id:t.id,label:a?"\u53D1\u73B0\u654C\u4EBA":o,track:a?.id,life:a?5:o==="\u5371\u9669"?10:o==="\u53D1\u73B0\u654C\u4EBA"?5:o==="\u6C42\u6551"?15:30}),t.markTimes=(t.markTimes||[]).filter(c=>c>n.t-5),t.markTimes.push(n.t),t.markCd=t.seal?10:t.markTimes.length>=3?5:1}}}}}var Oo=[{name:"\u7167\u5F71\u7B26",hunterOwned:!0,effect:"reveal",symbol:"\u773C",color:"#ffc651",hint:"\u6293\u6355\u8005\u770B\u89C1\u9003\u8DD1\u8005 6 \u79D2"},{name:"\u9547\u58A8\u7B26",hunterOwned:!1,effect:"freeze",symbol:"\u730E",color:"#57e6cd",hint:"\u5B9A\u4F4F\u6293\u6355\u65B9 2 \u79D2"},{name:"\u51DD\u971C\u7B26",hunterOwned:!0,effect:"freeze",symbol:"\u9003",color:"#bd98ff",hint:"\u5B9A\u4F4F\u9003\u8DD1\u65B9 2 \u79D2"}];function gm(n,t){let e=Qi(Xn.filter(i=>!n.loot.some(s=>s.site===i.id)));for(let i of t?[t]:e){let s=Fn.find(r=>r[0]===i.id);for(let r=0;r<10;r++){let o=Math.random()*Math.PI*2,a=s[4]*(.53+.23*Math.random()),l=W(s[1]+Math.cos(o)*a,i.y,s[3]+Math.sin(o)*a);if(Ve(l,1),!(!ne(l,1,.4)||Ht(l,i)<5||n.ps.some(c=>!c.out&&Ht(c,l)<4))){n.loot.push({..._i(l),site:i.id,uid:++n.uid,type:Math.floor(Math.random()*Oo.length),ttl:75+Math.random()*45});return}}}n.refills.push(2)}function xm(n){for(let t of Qi(Xn).slice(0,16))gm(n,t)}function nw(n,t){n.refills=n.refills.map(i=>i-t);let e=n.refills.filter(i=>i<=0).length;n.refills=n.refills.filter(i=>i>0);for(let i=0;i<e;i++)gm(n);n.pulse=Math.max(0,n.pulse-t),n.noticeTime=Math.max(0,n.noticeTime-t);for(let i of[...n.loot]){let s=Oo[i.type],r=(i.ttl-=t)<=0,o=!r&&n.ps.filter(l=>zi(l)&&!l.frozen&&(!n.pulse||l.h!==s.hunterOwned)&&Ht(i,l)<2.6&&Ir(i,l)).sort((l,c)=>Ht(l,i)-Ht(c,i))[0],a=o&&o.h===s.hunterOwned;if(!(!r&&!o)&&(n.loot.splice(n.loot.indexOf(i),1),n.refills.push(15+Math.random()*20),!!o)){if(n.noticeTime=2.5,!a){n.notice=o.name+" \u6467\u6BC1\u4E86"+(s.hunterOwned?"\u6293\u6355\u65B9":"\u9003\u8DD1\u65B9")+"\u7684"+s.name;continue}n.pulse=2.5,n.notice=o.name+" \u4F7F\u7528\u4E86"+s.name+" \xB7 "+s.hint;for(let l of n.ps)!zi(l)||l.immune||l.h===o.h||(s.effect==="reveal"?l.reveal=6:(l.frozen=2,l.jump=null,l.aim=null,l.use=!1,l.dashing=!1))}}}function iw(n,t,e){let i=Mc(n,t).sort((c,u)=>Ht(c,t)-Ht(u,t));if(t.h){let c=i.filter(u=>!u.immune&&(u.reveal||Ht(u,t)<(n.hard?135:85)&&Ir(t,u))).sort((u,f)=>n.hard?f.hits-u.hits:0)[0];if(c){let u=t.temper==="\u62E6\u622A"&&c.fast?2:0;t.seek={..._i(c),x:c.x+u*c.dir.x,z:c.z+u*c.dir.z,life:n.hard?15:5},t.dir=_i(W().subVectors(c,t).normalize())}if(t.seek&&(t.seek.life-=e)<=0&&(t.seek=null),!t.dest||Ht(t,t.dest)<5||t.until<n.t){let u=n.phase==="\u64A4\u79BB"&&(n.lead!=="\u9003\u8DD1\u65B9"||n.t>=5)?n.doors:n.jobs.filter(y=>n.t-y.born>=10),f=n.hard&&t.temper==="\u4F0F\u51FB"&&n.ps.find(y=>y.seal),h=n.marks.find(y=>y.h),p=n.loot.find(y=>Oo[y.type].hunterOwned===t.h&&Ht(t,y)<45),x=f||h||p||vi(u)||vi(Xn);t.dest={..._i(x),x:x.x+Math.random()*14-7},t.until=n.t+32}}else{let c=i[0];c&&Ht(c,t)<35&&(t.dest={x:t.x*2-c.x,y:t.y,z:t.z*2-c.z})}let s=t.seek||t.dest;if(!s)return;if(t.ai&&t.g!==1&&Ht(s,t)>18){if(!t.path||!t.path.length||t.planAt<n.t){let c=js(W().copy(t)),u=js(W().copy(s));t.path=xc(c,u).map(f=>f.id),t.planAt=n.t+5}t.path.length&&Ht(t,qt[t.path[0]].p)<3&&t.path.shift(),t.path.length&&(s=qt[t.path[0]].p)}let r=W().subVectors(s,t),o=r.length();if(o<1)return;let a=W().copy(t).addScaledVector(r.normalize(),Math.min(o,e*(n.hard?10:7)*In(t))),l=ne(a,1,1.2);t.g!==1&&l&&Math.abs(l.y-t.y)<1.5&&(a.y=l.y),a.y=Math.max(Xe(a.x,a.z),a.y,s.y<Ft?-26:Ft),Ve(a,1),Object.assign(t,_i(a))}var Ms=3,Zu=2,vc=Ms+Zu,Js=n=>n.exit>=Ms;function sw(n,t,e){if(zi(t)){if(!Js(t)){let i=n.doors.find(s=>Math.abs(s.y-t.y)<=6&&Math.hypot(s.x-t.x,s.z-t.z)<=n.radius);if(t.exitDoor&&t.exitDoor!==i?.id&&(t.exit*=.7),t.exitDoor=i?.id??null,!i)return}t.exit+=e,Math.abs(t.exit-Ms)<1e-8&&(t.exit=Ms),t.exit>=vc-1e-8&&(t.exit=vc,t.out="\u64A4\u79BB",t.score+=15,t.jump=null)}}function rw(n){n.lead=n.red>=n.limit&&n.green>=n.target?"\u6301\u5E73":n.red*n.target>n.green*n.limit?"\u6293\u6355\u65B9":n.red*n.target<n.green*n.limit?"\u9003\u8DD1\u65B9":"\u6301\u5E73",Zs(n,"\u64A4\u79BB",180),n.jobs=[],n.effect=null,n.events=[],n.refills=[],n.loot=[],xm(n),n.doors=[];for(let t of Qi(Xn))n.doors.every(e=>Ht(t,e)>245)&&n.doors.length<(n.lead==="\u6293\u6355\u65B9"?2:3)&&n.doors.push(t);for(let t of Qi(Xn))n.doors.length<(n.lead==="\u6293\u6355\u65B9"?2:3)&&!n.doors.includes(t)&&n.doors.push(t);n.kept=Qi(Fi).sort((t,e)=>Number(n.doors.some(i=>Ht(t,i)<150))-Number(n.doors.some(i=>Ht(e,i)<150))).slice(0,2).map(t=>t.id);for(let t of n.ps)t.seal&&wc(n,t,!0),t.dest=t.seek=null,t.exit=0,t.exitDoor=null;n.radius=n.n<=2?4:n.n<=4?6:n.n<=6?8:10}var um=(n,t)=>2*t===n.n?n.lead==="\u6301\u5E73"?"\u5E73\u5C40":n.lead:2*t>n.n?"\u9003\u8DD1\u65B9":"\u6293\u6355\u65B9";function qu(n,t){Zs(n,"\u7ED3\u7B97",0),n.win=t}function ym(n,t){if(n.phase==="\u7ED3\u7B97")return;if(n.pause){let s=Math.min(n.pause,t);n.pause-=s,n.bank-=s;return}if(n.t+=t,n.left=Math.max(0,n.left-t),n.clock=(n.clock+t)%1200,$n(n)){n.marks=n.marks.filter(s=>(s.life-=t)>0);for(let s of n.ps)s.markCd=Math.max(0,(s.markCd||0)-t);return}let e=n.ps.filter(s=>!s.ai);if(n.phase==="\u7EC3\u4E60"&&(!n.left||e.every(s=>s.ready))){n.ps=n.ps.filter(s=>!s.ai);for(let s of n.ps)s.h=s.role,s.ready=s.free=!1,s.use=!1;for(let s of n.bots||[])n.ps.push(s);n.marks=[],Zs(n,"\u8EAB\u4EFD",3);return}if(n.phase==="\u8EAB\u4EFD"&&!n.left&&Zs(n,"\u9009\u89D2",30),n.phase==="\u9009\u89D2"&&(!n.left||e.every(s=>s.ready))){if(!n.retry&&JM(n))return;KM(n),Zs(n,"\u9635\u5BB9",3)}if(n.phase==="\u9635\u5BB9"&&!n.left&&(QM(n),Zs(n,"\u5012\u6570",3)),n.phase==="\u5012\u6570"&&!n.left&&Zs(n,"\u5E38\u89C4",n.duration),!Bi(n))return;n.marks=n.marks.filter(s=>(s.life-=t)>0);for(let s of n.ps)s.pursuing=!1,s.frozen=Math.max(0,(s.frozen||0)-t),s.reveal=Math.max(0,(s.reveal||0)-t);n.phase!=="\u7EC3\u4E60"&&nw(n,t);for(let s of n.marks)if(s.track&&s.life>3){let r=n.ps.find(o=>o.id===s.track);r&&!r.out&&Object.assign(s,_i(r))}let i=n.ps.filter(s=>!s.h&&!s.out);for(let s of n.ps){for(let r of["alert","cd","immune","lock","gateCd","power","markCd"])s[r]&&(s[r]=Math.max(0,s[r]-t));if(!s.out){if(s.seal){let r=i.filter(o=>zi(o)&&o.use&&Ht(s,o)<4);r.length?s.rescue+=t*[0,1,1.5,1.8,2][Math.min(4,r.length)]/(s.hits===1?10:15):s.helping&&(s.rescue*=.7),s.helping=r.length,s.seal-=t,(s.seal<=0||s.rescue>=1)&&(r.forEach(o=>o.saves+=1/r.length),wc(n,s,!0));continue}if(s.jump&&(Ht(s,s.jump.from)>6?s.jump=null:(s.jump.time-=t)<=0&&(yc(s,s.jump.to),s.gateCd=n.effect==="\u7075\u9635\u5171\u9E23"?10:30,s.immune=s.lock=1)),!s.frozen){if(s.h&&n.phase!=="\u7EC3\u4E60"){let r=Mc(n,s).find(o=>!o.immune&&Ht(o,s)<20&&Ir(s,o));r&&(s.pursuing=!0,s.chase+=t,r.chase+=t)}(s.ai||s.away&&Date.now()-s.away>5e3)&&iw(n,s,t),!s.last||Ht(s,s.last)>.25?(s.last=_i(s),s.still=0):s.still+=t}}}if(n.phase==="\u64A4\u79BB")for(let s of i)sw(n,s,t);for(let s of n.ps)s.h&&ew(n,s);for(let s of n.ps)s.sample={..._i(s),warp:s.warp,radius:s.h?Uo(s):0,can:No(s),valid:zi(s)&&!s.immune};if(n.phase!=="\u7EC3\u4E60")if(n.phase==="\u5E38\u89C4"){if(!i.length){qu(n,"\u6293\u6355\u65B9");return}n.effect=n.events.find(s=>n.t>=s.t&&n.t<s.t+22)?.title;for(let s of[...n.jobs]){s.need=Math.min(s.need,i.length);let r=i.filter(a=>zi(a)&&a.use&&Ht(a,s)<5&&!n.jobs.some(l=>l!==s&&l.owner===a.id));if(s.people=r.map(a=>a.id),r.length?s.idle=0:s.idle+=t,s.kind===4)for(let a of r){let l=Ht(a,s);l>1&&((s.x-a.x)*a.dir.x+(s.z-a.z)*a.dir.z)/l<.6&&r.splice(r.indexOf(a),1)}if(r.length<s.need&&([18,20,21,23,30,35].includes(s.kind)&&(s.progress=0),[26,27,28].includes(s.kind)&&s.idle>5&&(s.progress=Math.max(0,s.progress-t*.05))),s.cargo&&!s.owner&&r.length){s.owner=r[0].id,Object.assign(s,s.to),s.idle=0;continue}!s.code&&r.length>=s.need&&(!s.owner||s.people.includes(s.owner))&&(s.progress+=t/s.seconds);let o=s.progress>=.99999;if(o&&s.route?.length){Object.assign(s,s.route.shift()),s.stage++,s.progress=0;continue}if(o||!s.owner&&!s.progress&&s.idle>=180){if(o){n.green+=s.points;let a=s.code?i.filter(l=>Ht(l,s)<5):r;a.forEach(l=>{l.score+=s.points/a.length,s.need>1&&l.assist++})}n.jobs.splice(n.jobs.indexOf(s),1),Da(n)}}n.ps.some(s=>!s.h&&!s.out)?(!n.left||n.red>=n.limit||n.green>=n.target)&&rw(n):qu(n,"\u6293\u6355\u65B9")}else{let s=n.ps.filter(a=>a.out==="\u64A4\u79BB").length,r=i.filter(a=>!a.out).length,o=um(n,s);!n.left||!r?qu(n,n.locked||o):o===um(n,s+r)&&(n.locked=o,n.left=Math.min(30,n.left))}}function vm(n,t,e){let i=dm(n,t,e);return i.duration=(i.ps.length<=3?10:i.ps.length<=5?15:i.ps.length<=8?20:25)*60,i.bots=i.ps.filter(s=>s.ai),i.ps=i.ps.filter(s=>!s.ai),i.ps.forEach(s=>{s.role=s.h,s.h=!1}),i}function _m(n){let t=new Kt;n.add(t);let e=new je(1,20,14),i=[],s=new Set([e]),r=[],o=[],a=[];function l(Q,I=1){let L=new re({color:Q,transparent:I<1,opacity:I,depthWrite:I===1,side:Pe});return i.push(L),L}function c(Q,I,L=t){let z=new Wt(Q,I);return s.add(Q),L.add(z),z}let u=new en({transparent:!0,depthWrite:!1,vertexShader:`varying vec3 norm;varying vec3 eye;
      void main(){vec4 c=modelViewMatrix*vec4(position,1.);
        eye=-c.xyz;norm=normalMatrix*normal;gl_Position=projectionMatrix*c;}`,fragmentShader:`varying vec3 norm;varying vec3 eye;
      void main(){vec3 n=normalize(norm);
        float edge=pow(1.-clamp(dot(n,normalize(eye)),0.,1.),1.5);
        float glint=pow(max(0.,dot(n,normalize(vec3(-.58,.7,.52)))),40.);
        float shine=pow(max(0.,dot(n,normalize(vec3(.54,-.8,.31)))),14.);
        vec3 col=mix(vec3(.055,.63,.84),vec3(.59,1.,.95),edge);
        col+=glint+vec3(.75,.32,.11)*shine;
        gl_FragColor=vec4(col,min(1.,.105+edge*1.1+glint+.4*shine));
        #include <colorspace_fragment>
      }`});i.push(u);let f=new Ie(new je(1,10,8),l(3458275),12),h=new Ie(f.geometry,l(15925247),12);t.add(f,h),s.add(f.geometry);let p=new Ee;for(let Q of[f,h])Q.count=0,Q.frustumCulled=!1;function x(Q){let I=r.find(L=>!L.visible);I||(I=c(e,u),r.push(I),I.renderOrder=6),I.visible=!0,I.userData.blob=Q}function y(Q){let I=r.find(L=>L.userData.blob===Q);I&&(I.visible=!1,I.userData.blob=null)}let g=new Ui(1,.015,5,44);function m(Q){let I=o.find(L=>!L.g.visible);if(!I){let L=new Kt;t.add(L);let z=l(7725036,.78),V=l(15007725,.85),H=c(g,V,L);H.rotation.x=Math.PI/2,H.renderOrder=4;let et=[];for(let vt=0;vt<14;vt++){let _t=c(e,vt%2?z:V,L);_t.renderOrder=4,et.push(_t)}I={g:L,petals:z,tips:V,ring:H,blades:et},o.push(I)}I.age=0,I.g.visible=!0,I.g.position.copy(Q.p),I.g.position.y+=.13*Q.sign,I.g.rotation.z=Q.sign<0?Math.PI:0}let S=new $i(1,32);function _(Q,I,L){let z=a.find(V=>!V.visible);z||(z=c(S,l(2395293,.35)),a.push(z)),z.visible=!0,z.userData.age=0,z.position.copy(Q),z.position.y+=L*.065,z.rotation.set(-Math.PI/2,Math.atan2(I.x,I.z),0,"YXZ")}let b=new Kt;t.add(b),b.visible=!1;let v=new xn(2,1,44,16),M=v.attributes.position,A=new qe(new Float32Array(M.count*3),3),k=new Gt(1076357),w=new Gt(3593675),E=new Gt(14811130),T=l(16777215,.89);T.vertexColors=!0;let C=c(v,T,b);C.frustumCulled=!1,C.renderOrder=2;for(let Q=0;Q<M.count;Q++){let I=v.attributes.uv.getY(Q),L=k.clone().lerp(w,I).lerp(E,Xt((I-.77)*6,0,1));A.setXYZ(Q,L.r,L.g,L.b)}v.setAttribute("color",A);let U=new Ie(f.geometry,l(15400959,.86),92);U.frustumCulled=!1,U.renderOrder=3,b.add(U);function R(Q,I){if(b.visible=!!Q,!Q)return;b.position.copy(Q.p),b.rotation.y=Math.atan2(Q.dir.x,Q.dir.z);let L=Xt(Math.min(Q.age*5,(Q.duration-Q.age)*3),.01,1);b.scale.set(Q.width,Q.height*L*Q.b.sign,Q.marine?1.5:1);let z=V=>(1-.76*V*V)*(1+.07*Math.sin(17*V+I*6)+.05*Math.cos(36*V-I*8));for(let V=0;V<M.count;V++){let H=v.attributes.uv.getX(V)*2-1,et=v.attributes.uv.getY(V);M.setXYZ(V,H,z(H)*(Math.sin(et*2.06)-.04),-3.6+4.2*et+.29*Math.sin(5*et)-.94*H*H)}M.needsUpdate=!0;for(let V=0;V<U.count;V++){let H=2*(V*.617%1)-1,et=(I*1.65+V*.3627)%1;p.position.set(H,z(H)*(.88+.98*et*(1-et)),.26-H*H+et*.85),p.scale.set(.012,.034,.067).multiplyScalar(1-et*.68),p.updateMatrix(),U.setMatrixAt(V,p.matrix)}U.instanceMatrix.needsUpdate=!0}let G=new Kt;t.add(G),G.visible=!1;let J=l(11665407,.72),B=l(2735320,.62);for(let Q=0;Q<12;Q++)c(e,Q%3?B:J,G);function K(Q,I,L,z,V){R(V,I),G.visible=!!(L?.flowing||L?.climbing),G.visible&&(G.position.copy(L.p),G.position.y+=L.sign*.25,G.quaternion.setFromUnitVectors(W(0,0,1),L.climbing?W(0,1,0):L.vel.clone().normalize()),G.children.forEach((H,et)=>{let vt=(et/12+I*1.8)%1,_t=.38*(1-vt),Mt=et*2.4+I*4;H.position.set(Math.cos(Mt)*_t,Math.sin(Mt)*_t*.57,-vt*2.8),H.scale.set(.23,.16,.67).multiplyScalar(1-.76*vt)})),f.count=h.count=z;for(let H=0;H<z;H++){let et=I*1.8+H*2*Math.PI/z,vt=.83+.055*Math.sin(I*3+H);p.position.copy(L.p).add(W(vt*Math.cos(et),L.sign*(.47+.23*Math.sin(et*2+I)),vt*Math.sin(et))),p.scale.set(.073,.097,.073),p.updateMatrix(),f.setMatrixAt(H,p.matrix),p.position.add(W(-.029,.061,.038)),p.scale.setScalar(.032),p.updateMatrix(),h.setMatrixAt(H,p.matrix)}z&&(f.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0);for(let H of r)if(H.visible){let et=H.userData.blob;H.position.copy(et.p),H.position.y+=et.sign*.39,H.scale.setScalar(.82+.025*Math.sin(I*4+et.phase))}for(let H of o)if(H.g.visible){let et=(H.age+=Q)/1.45;if(et>=1){H.g.visible=!1;continue}let vt=1-Math.exp(-12*et);H.petals.opacity=.75*(1-et*et),H.tips.opacity=.9*(1-et*et),H.ring.scale.setScalar(.35+1.25*Math.sqrt(et)),H.g.scale.setScalar(.23+.85*vt),H.blades.forEach((_t,Mt)=>{let Ct=Mt*Math.PI/7+et*.26,Lt=Mt%2?.54:.34;_t.position.set(Lt*Math.cos(Ct),.12*(1-vt)-.32*et*et,Lt*Math.sin(Ct)),_t.scale.set(Lt,.053,.15),_t.rotation.set(0,-Ct,(1-vt)*1.2+.16,"YXZ")})}for(let H of a)if(H.visible){let et=(H.userData.age+=Q)/5;H.visible=et<1,H.scale.set(3.1+et,1.7+et,1),H.material.opacity=.34*(1-et)}}return{draw:K,lotus:m,puddle:_,wrap:x,free:y,shells:r,dispose(){n.remove(t);for(let Q of i)Q.dispose();for(let Q of s)Q.dispose();for(let Q of[U,f,h])Q.dispose()}}}var Ju=12,ow=[{x:62,z:10,width:3.8,base:-11.8,top:6,exit:8.2},{x:67.2,z:8.98,width:1.45,base:-11.8,top:6,exit:7.2},{x:15.1,z:.52,width:1.1,base:-9.7,top:6,exit:-.9},{x:2.9,z:.2,width:1,base:-5.9,top:0,exit:-.38}];function Sc(n){if(n.sign<0)return;let{x:t,y:e,z:i}=n.p;return ow.find(s=>Math.abs(t-s.x)<s.width&&Math.abs(i-s.z)<1.9&&e>=s.base-1.2&&e<s.top-.38)}function Mm(n,t,e,i,s){let r=_m(n),o=new Map,a=null,l=null,c=()=>Ju;function u(v){return v.climbing||v.boat||v.swim&&v.p.y<Ft-.85?!1:(a&&(a.riding=!1),v.swim=!1,v.jet=0,v.flowing=!1,r.lotus(v),!0)}function f(v){let M=Sc(v);return!M||v.climbing||v.boat?!1:(a&&(a.riding=!1),v.climbing=M,v.swim=v.floor=!1,v.jet=0,v.waterJumps=0,v.vel.set(0,0,0),v.cast=0,!0)}function h(v,M,A,k){let w=A&&!v.flowHeld;if(v.flowHeld=A,v.boat||v.climbing||a?.riding){v.flowing=!1;return}if(v.swim){v.flowing=A,A&&!M.lengthSq()&&M.set(Math.sin(v.facing),0,Math.cos(v.facing));return}v.floor?(v.jet=0,v.flowing=A&&M.lengthSq()>0):(w&&!v.jet&&(v.jet=.48,v.jetDir=M.lengthSq()?M.clone().normalize():W(Math.sin(v.facing)*v.sign,0,Math.cos(v.facing)),v.vel.y=4.55*v.sign,v.cast=0,s(v.p,8906730,6)),v.flowing=v.jet>0,v.jet>0&&(M.copy(v.jetDir),v.jet=Math.max(0,v.jet-k)))}function p(v,M){if(a||v.boat||v.climbing)return!1;let A=!!v.swim;return a={b:v,dir:M.clone().normalize(),p:v.p.clone(),marine:A,age:0,duration:A?3:2.2,width:A?6.4:4.1,height:A?2.6:1.56,riding:!0,wet:0},v.floor=v.swim=v.flowing=!1,v.jet=0,v.vel.set(0,0,0),v.cast=0,!0}function x(v,M=!0){o.has(v)&&(o.delete(v),r.free(v),v.mode==="bubble"&&(M&&s(v.p,8445420,9),v.body.rotation.z=0,i(v),v.vel.y=v.sign*2.9))}function y(v,M){if(o.has(M))return x(M),"pop";if(!(!M||v===M||M.sign!==v.sign||M.distant||M.riding||M.host||M.mode==="player"||M.mode==="held"||M.p.distanceTo(v.p)>21))return o.size>=12&&x(o.keys().next().value),M.pair?.pair===M&&i(M.pair),i(M),M.mode="bubble",M.task="\u6C34\u6CE1\u91CC\u6253\u6EDA",o.set(M,{base:M.p.y,age:0}),r.wrap(M),"wrap"}function g(v,M,A){for(let[k,w]of o){if(k.mode!=="bubble"||k.p.distanceTo(v.p)>36||(w.age+=M)>36){x(k);continue}let E=k.p.clone().sub(v.p),T=E.length();T<2.25&&(E.y=0,k.vel.addScaledVector(E.normalize(),M*8*(2.25-T)),k.vel.x+=v.vel.x*M*2,k.vel.z+=v.vel.z*M*2);for(let R of o.keys()){if(R===k)continue;E.copy(k.p).sub(R.p);let G=E.length();G<1.55&&k.vel.addScaledVector(G?E.normalize():W(Math.cos(k.phase),0,Math.sin(k.phase)),M*(1.55-G)*17)}let C=ne(k.p,k.sign,1);C&&Math.abs(C.y-w.base)<3&&(w.base=C.y);let U=w.base+k.sign*(1.25+.43*Math.sin(A*1.75+k.phase));k.vel.y+=(U-k.p.y)*M*6,k.vel.multiplyScalar(Math.exp(-M*1.35)).clampLength(0,9),k.p.addScaledVector(k.vel,M),k.body.rotation.z=Math.sin(A*1.75+k.phase)*.87+w.age*.84,k.facing+=M*.92}}function m(v){let M=a,{b:A,p:k,dir:w}=M;M.age+=v,k.addScaledVector(w,v*(M.marine?13:9)*In(A)),k.x=Xt(k.x,2-Fe,Fe-2),k.z=Xt(k.z,2-Be,Be-2);let E=ne(k,A.sign,1.1),T=A.sign>0?Math.max(Ft,E?.y??Xe(k.x,k.z)):E?.y??k.y;k.y+=Xt(T-k.y,-v*11,v*14),A.sign>0&&(k.y=Math.max(k.y,Xe(k.x,k.z)));let C=M.height*Math.min(1,M.age*5,(M.duration-M.age)*3);M.riding&&(A.p.copy(k),A.p.y+=A.sign*C,Ve(A.p,A.sign),A.waterJumps=0);for(let U of[t,e])for(let R of U){if(R===A||R.distant||R.host||R.worry||R.riding||R.sign!==A.sign||["player","held"].includes(R.mode))continue;let G=U===e,J=G?R.obj.position:R.p,B=J.x-k.x,K=J.z-k.z;Math.abs(B*w.z-K*w.x)>M.width||Math.abs(B*w.x+K*w.z)>1.7||Math.abs(J.y-k.y)>M.height+1.7||(!G&&R.mode!=="air"&&R.mode!=="bubble"&&(R.pair?.pair===R&&i(R.pair),i(R),R.task="\u4E58\u6D6A"),G&&(R.cool=.8),R.vel.copy(w).multiplyScalar(M.marine?14:10),R.vel.y=Xt((k.y+A.sign*(C+.64)-J.y)*5,-5,9))}(M.wet-=v)<=0&&(!M.marine&&E&&Math.abs(k.y-E.y)<.42&&r.puddle(k,w,A.sign),M.wet=.24),M.age>=M.duration&&(s(k,8906730,22),a=null)}function S(v,M){if(v.climbing){let A=v.climbing;return v.p.x+=(A.x-v.p.x)*(1-Math.exp(-M*5)),v.p.z+=(A.z+.42-v.p.z)*(1-Math.exp(-M*6)),v.p.y+=M*8.4*In(v),v.p.y>=A.top&&(v.p.set(A.x,A.top,A.exit),v.floor=!0,v.climbing=null,v.squish=.35,s(v.p,7527917,14)),!0}return a?.b===v&&a.riding?(v.vel.set(0,0,0),!0):!1}function _(){a=null;for(let v of o.keys())x(v,!1);l=null}function b(v,M,A){let k=A?.mode==="player"&&A.d.gift==="\u5FA1\u6C34"?A:null;l&&l!==k&&_(),l=k,l&&(a&&m(v),g(A,v,M)),r.draw(v,M,l,l?c(l):0,a)}return{count:c,leap:u,flow:h,climb:f,wave:p,move:S,bubble:y,pop:x,reset:_,update:b,art:r,get tide(){return a},dispose(){_(),r.dispose()}}}var Qu=W(0,1,0),ka=[];function Ks(n,t,e,i,s,r=null){let o=ka.find(a=>a.x===n&&a.z===t&&a.base===i);o?Object.assign(o,{r:e,top:s,profile:r}):ka.push({x:n,z:t,r:e,base:i,top:s,profile:r})}function td(n,t,e,i,s,r){ka.push({x:n,z:t,w:e,d:i,base:s,top:r})}for(let[n,t,e]of Ia)Ks(n,t,e,-5.8,0);for(let[n,t,e]of Vu)Ks(n,t,e,n<0?4:n>10?6:0,n>10?10.35:n<0?9.2:9.6);td(-5,-4.33,2,.17,0,9.56);function ed(n,t){if(!n.profile)return n;let e=n.profile,i=1;for(;i<e.length-1&&e[i].y<t;)i++;let s=e[i-1],r=e[i],o=Xt((t-s.y)/(r.y-s.y),0,1);return{x:s.x+(r.x-s.x)*o,z:s.z+(r.z-s.z)*o,r:s.r+(r.r-s.r)*o}}function aw(n,t){if(n.sign<0)return null;for(let e of ka){if(n.p.y<e.base-.08||n.p.y>=e.top-.02)continue;let{x:i,z:s,r}=ed(e,n.p.y),o=t.x-i,a=t.z-s,l;if(r){if(o*o+a*a>(r+.34)**2)continue;l=W(o,0,a).normalize()}else{if(Math.abs(o)>e.w+.32||Math.abs(a)>e.d+.32)continue;l=Math.abs(o)-e.w>Math.abs(a)-e.d?W(Math.sign(o),0,0):W(0,0,Math.sign(a))}if(n.vel.dot(l)<-.4*Math.hypot(n.vel.x,n.vel.z))return{s:e,n:l}}return null}function wm(n,t){let{s:e,n:i}=n.cling,s=Xt(-n.vel.dot(i)*n.sign,-13*In(n),13*In(n)),r=Xt(-i.z*n.vel.x+i.x*n.vel.z,-5,5);n.p.y=Xt(n.p.y+s*t,e.base,e.top);let{x:o,z:a,r:l}=ed(e,n.p.y);l?(i.applyAxisAngle(Qu,-r*t/(l+.14)),n.p.x=o+i.x*(l+.14),n.p.z=a+i.z*(l+.14)):i.z?(n.p.z=a+i.z*(e.d+.13),n.p.x=Xt(n.p.x+i.z*r*t,o-e.w,o+e.w)):(n.p.x=o+i.x*(e.w+.13),n.p.z=Xt(n.p.z-i.x*r*t,a-e.d,a+e.d));let c=n.p.y>=e.top&&s>0;(n.p.y<=e.base&&s<0||c&&e.top===0)&&(n.p.addScaledVector(i,.26),n.cling=null,n.floor=!0),n.vel.y=0}var nd=new Map(Ji.map(n=>[n,[]])),Tm=new Map;for(let n of _s){let t=[1,-1].map(e=>{let i=e>0?n.a:n.b,s=Ji.find(a=>a.sign===n.sign&&a.p.distanceTo(i)<=a.r&&a.p.y===i.y),r=Math.atan2(i.z-s.p.z,i.x-s.p.x),o={deck:s,bridge:n,p:i,angle:r,dir:W(e*n.ux,0,e*n.uz)};return nd.get(s).push(o),o});t[0].other=t[1],t[1].other=t[0],Tm.set(n,t)}var Sm=2*Math.PI;function lw(n,t,e){let i=t.x-n.p.x,s=t.z-n.p.z,r=Math.atan2(s,i),o=(i*e.z-s*e.x)/(Math.hypot(i,s)*e.length()),a=o<0?-1:1,l={kind:"rim",deck:n,a:r,turn:a,arc:1/0};for(let c of nd.get(n)){let u=c.angle-r,f=Math.atan2(Math.sin(u),Math.cos(u)),h=Math.abs(o)<.24||Math.abs(f)*n.r<c.bridge.w*.5?Math.sign(f)||1:a,p=(u*h+Sm)%Sm;p<l.arc&&Object.assign(l,{exit:c,turn:h,arc:p})}return l}function Em(n,t=0){return{kind:"bridge",exit:n,d:t}}function bm(n,t,e){let i=t.clone().sub(n.p),s=i.length();return s>1e-6&&(i.divideScalar(s),n.p.addScaledVector(i,Math.min(e,s)),n.shadowDir=i),Math.max(0,e-s)}function bc(n,t){for(;t>1e-7&&n.glide;){let e=n.glide,{exit:i}=e;if(e.kind==="rim"){let s=e.deck.r-.28,r=Math.min(e.arc,t/s);e.arc-=r,e.a+=r*e.turn,t-=r*s;let o=Math.cos(e.a),a=Math.sin(e.a);n.p.copy(e.deck.p).addScaledVector(W(o,0,a),s),n.shadowDir=W(-a*e.turn,0,o*e.turn),e.arc<1e-6&&(e.kind="mouth")}else if(e.kind==="mouth")t=bm(n,i.p,t),n.p.distanceToSquared(i.p)<1e-9&&(n.glide=Em(i));else if(e.kind==="bridge"){let s=Math.min(t,i.bridge.len-e.d);if(e.d+=s,t-=s,n.p.lerpVectors(i.p,i.other.p,e.d/i.bridge.len),e.offset&&(e.offset.multiplyScalar(Math.exp(-s*2.8)),n.p.add(e.offset)),n.shadowDir=i.dir,e.d>=i.bridge.len-1e-7){let r=i.other.deck;n.glide={kind:"land",deck:r,goal:i.other.p.clone().addScaledVector(i.dir,.72)},n.sign>0&&(n.safe=r.p)}}else t=bm(n,e.goal,t),n.p.distanceToSquared(e.goal)<1e-9&&(n.glide=null)}return n.vel.y=0,!0}function cw(n,t){let e=n.vel.clone().setY(0).normalize(),i=null,s=1/0;for(let r of Ji){if(r===t||r.sign!==n.sign)continue;let o=r.p.clone().sub(n.p),a=o.y,l=o.dot(e),c=Math.abs(o.x*e.z-o.z*e.x);if(l<=.8||l-r.r>36||Math.abs(a)>18||c>r.r+l*.12||c>l*.8||(r.id==="cave"||r.id==="pool")&&t.p.y>r.p.y+3)continue;let u=Math.max(0,l-r.r)+c*1.6+Math.abs(a)*.65;if(u>=s)continue;let f=n.p.clone().addScaledVector(e,l).setY(r.p.y);if(f.addScaledVector(e,-r.r*.63).sub(r.p).clampLength(0,r.r-.68).add(r.p),Ve(f,n.sign),f.distanceTo(r.p)>r.r-.4)continue;s=u;let h=n.p.distanceTo(f);i={deck:r,to:f,from:n.p.clone(),t:0,duration:Xt(Math.max(h/39,Math.abs(a)/18),.25,1.12)}}return i}function Am(n,t,e){let i=t.to.y-t.from.y,s=Xt(Math.abs(i)/5,0,1),r=e+(i>0?-1:1)*e*(1-e)*s,o=i>0?1-(1-e)**3:e**3;return n.lerpVectors(t.from,t.to,r),n.y=t.from.y+i*(e+(o-e)*s)+Math.sin(Math.PI*e)*t.duration*3.4*t.deck.sign,n}function Tc(n,t){let e=n.crossing;return e.t=Math.min(1,e.t+t*In(n)/e.duration),Am(n.p,e,e.t),n.floor=!1,n.vel.y=0,e.t>=1&&(n.crossing=null,n.floor=!0,n.sign>0&&(n.safe=e.deck.p)),!0}function Ku(n,t){return t!==n&&!t.distant&&!t.pet&&t.sign===n.sign&&t.mode!=="player"&&n.p.distanceToSquared(t.p)<=42**2}function Cm(n,t,e,i=0,s=1/0){let r=null,o=W(),a=W(),l=new ki;for(let c of e){if(!Ku(n,c)||i&&c.p.y>i)continue;o.copy(c.p),o.y+=c.sign*.37;let u=o.distanceTo(t.origin);u>=s||t.distanceSqToPoint(o)>(.51+u*.009)**2||(r={host:c,p:c.p.clone(),name:c.d.name||"\u4F19\u4F34"},s=u)}if(n.sign<0)return r;for(let c of ka){if(i&&c.base>i||Math.hypot(c.x-n.p.x,c.z-n.p.z)>43)continue;let u=ed(c,c.top);if(c.r){let x=W(c.x,c.base,c.z),y=W(u.x,i?Math.min(i,c.top):c.top,u.z);if(t.distanceSqToSegment(x,y,a,o)>(c.r+.24)**2)continue}else if(l.min.set(c.x-c.w,c.base,c.z-c.d),l.max.set(c.x+c.w,c.top,c.z+c.d),!t.intersectBox(l,a)||i&&a.y>i)continue;let f=a.distanceTo(t.origin);if(f>=s||f<.25)continue;let h=W(c.x,c.base,c.z);if(c.r){let x=t.origin.clone().sub(h).setY(0).normalize();x.lengthSq()||(x.z=1),h.addScaledVector(x,c.r+.52)}else h.x=Xt(a.x,c.x-c.w,c.x+c.w),h.z=Xt(a.z,c.z-c.d,c.z+c.d),Math.abs(h.x-c.x)-c.w>Math.abs(h.z-c.z)-c.d?h.x+=Math.sign(h.x-c.x)*.55:h.z+=Math.sign(h.z-c.z||1)*.55;Ve(h,n.sign);let p=ne(h,n.sign,.32);!p||Math.abs(p.y-h.y)>.4||h.distanceTo(n.p)>42||h.distanceTo(n.p)<.65||(h.y=p.y,r={p:h,name:c.r?c.base<0?"\u77F3\u67F1\u65C1":"\u6811\u4E0B":"\u5899\u8FB9"},s=f)}return r}function Rm(n,t,e){if(!n.shading||!t||n.host)return!1;let i=t.p.clone();if(t.host){let r=n.p.clone().sub(i).setY(0).normalize();r.lengthSq()||(r.z=1);let o=i.clone().addScaledVector(r,.84),a=ne(o,n.sign,.32);a&&Math.abs(a.y-o.y)<.4&&i.copy(o).setY(a.y)}Ve(i,n.sign);let s=ne(i,n.sign,.16);n.floor=!!s&&Math.abs(s.y-i.y)<.18,n.floor&&(i.y=s.y,n.sign>0&&(n.safe=i.clone())),n.cling=n.glide=n.shadowDir=n.crossing=null,n.vel.set(0,0,0),e(n.p,4728689,9);for(let r=1;r<10;r++)e(n.p.clone().lerp(i,r/10),7751854,2);return n.p.copy(i),e(i,13014527,10),!0}function Pm(n,t,e){if(!e){let i=9;for(let s of t){if(!Ku(n,s))continue;let r=n.p.distanceTo(s.p);r<i&&(i=r,e=s)}}return!e||!Ku(n,e)?!1:(n.host=e,n.attachedTime=0,n.shading=!0,n.cast=1/0,n.cool=n.kick=0,n.cling=n.glide=n.crossing=n.shadowDir=null,n.vel.set(0,0,0),n.p.copy(e.p),n.floor=!1,!0)}function Lm(n,t,e){let i=n.host;if(!t.includes(i)||i.distant||i.sign!==n.sign){id(n);return}n.p.copy(i.p),n.attachedTime+=e;let s=(n.attachedTime+.7)%5;if(i.mode!=="player"&&s>1&&s<2.5){let r=Math.sin((s-1)*Math.PI/1.5);i.body.rotation.y+=(i.facing+2.38*r-i.body.rotation.y)*(1-Math.exp(-e*19))}if(i.floor&&n.sign>0){let r=ne(n.p,n.sign);r?.s.r&&(n.safe=r.s.p)}}function Im(n,t,e=!0){if(n.crossing)return Tc(n,t);if(n.cling)return wm(n,t),!0;if(!n.floor)return!1;let i=Math.hypot(n.vel.x,n.vel.z);if(!i)return!0;let s=i*t;if(n.glide)return bc(n,s);n.shadowDir=null;let r=ne(n.p,n.sign,.12),o=r?.s;if(!o||o.wild||o.dock||Math.abs(r.y-n.p.y)>.32)return!1;if(!o.r){let[f,h]=Tm.get(o),p=n.vel.dot(f.dir)>=0?f:h,x=Xt(n.p.clone().sub(p.p).dot(p.dir),0,o.len),y=n.p.clone().sub(p.p).addScaledVector(p.dir,-x).setY(0);return n.glide={...Em(p,x),offset:y},bc(n,s)}let a=n.p.clone().addScaledVector(n.vel,t),l=o.r-.28,c=a.distanceToSquared(o.p)>=l*l&&a.distanceToSquared(o.p)>=n.p.distanceToSquared(o.p);if(c&&n.surge&&(n.crossing=cw(n,o),n.crossing))return Tc(n,t);let u=.65*i;for(let f of nd.get(o)){let h=f.p.clone().sub(n.p);h.lengthSq()<.54**2&&n.vel.dot(f.dir)>u&&h.dot(f.dir)>-.08&&(u=n.vel.dot(f.dir),n.glide={kind:"mouth",exit:f})}return n.glide?bc(n,s):c?(n.glide=lw(o,n.p,n.vel),bc(n,s)):(n.cling=e?aw(n,a):null,n.cling?(n.floor=!1,wm(n,t),!0):(n.p.copy(a),n.p.y=o.p.y,n.vel.y=0,n.sign>0&&(n.safe=o.p),!0))}function id(n,t=!1){if(n?.shading){if(n.host){let e=n.host;n.host=null,t&&(n.vel.y=8.6*n.sign,n.floor=!1,e.squish=.45,e.blink=-.08,n.p.x+=.59*Math.cos(e.facing)*n.sign,n.p.z-=.59*Math.sin(e.facing))}if(n.surge=!1,n.shading=!1,n.glide=n.shadowDir=null,n.cast=n.cool=0,n.vel.x=n.vel.z=0,n.cling){let{n:e}=n.cling;n.p.addScaledVector(e,.33),n.cling=null,n.floor=!1,t&&(n.vel.copy(e).multiplyScalar(8),n.vel.y=8.2*n.sign,n.kick=.24)}else t&&n.floor&&(n.vel.y=8*n.sign,n.floor=!1)}}function Dm(n,t,e){return new en({uniforms:{time:{value:0}},vertexShader:`
    varying vec3 n,eye;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      n=normalMatrix*normal;
      eye=-p.xyz;
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    varying vec3 n,eye;
    uniform float time;
    void main(){
      vec3 N=normalize(n);
      float rim=1.-max(0.,dot(N,normalize(eye)));
      float w=.5+.5*sin(7.*N.y+time*3.+3.*sin(N.x*4.-time*2.));
      vec3 ink=${n};
      ink+=${t}*(.3+.7*w)*smoothstep(.05,.82,rim);
      ink+=${e}*pow(rim,3.)*(.46+.54*w);
      gl_FragColor=vec4(ink,1.);
      #include <colorspace_fragment>
    }`})}var sd=Dm("vec3(.003,.001,.009)","vec3(.036,.008,.092)","vec3(.32,.14,.65)"),rd=Dm("vec3(.05,.004,.026)","vec3(.46,.06,.17)","vec3(.98,.46,.62)");function hw(n){let t=new xn(1,1,1,48),e=new en({transparent:!0,side:Pe,depthWrite:!1,uniforms:{progress:{value:0},span:{value:0}},vertexShader:`
      varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 coord;
      uniform float progress,span;
      void main(){
        float d=(coord.y-progress)*span;
        float y=coord.y*span;
        float x=abs(coord.x*2.-1.+.052*sin(4.*y)+.024*sin(y*11.));
        float fade=smoothstep(-.38,-.04,d)*(1.-smoothstep(.02,.21,d));
        float stroke=.75+.09*sin(y*7.)+.04*sin(y*33.+x*24.);
        float edge=stroke*(.38+.62*fade)-x;
        float a=smoothstep(0.,.07,edge)*(.94-.26*x);
        float glint=smoothstep(.01,.04,edge)*(1.-smoothstep(.04,.14,edge));
        vec3 color=mix(vec3(.013,.003,.035),vec3(.44,.16,.87),glint);
        gl_FragColor=vec4(color,a*fade);
        #include <colorspace_fragment>
      }`}),i=new Wt(t,e),s=W(),r=W();i.frustumCulled=!1,i.visible=!1,n.add(i);let o=null,a=0;return{draw(l,c){if(l&&l!==o){o=l,s.subVectors(l.to,l.from).cross(Qu).normalize();let u=t.attributes.position;for(let f=0;f<u.count;f++){let h=t.attributes.uv.getY(f);Am(r,l,h).addScaledVector(s,f%2?.94:-.94),u.setXYZ(f,r.x,r.y+.045,r.z)}u.needsUpdate=!0,e.uniforms.span.value=l.duration}o&&(a=l?l.t*l.duration:a+c,i.visible=a<o.duration+.38,e.uniforms.progress.value=a/o.duration,i.visible||(o=null))},dispose(){n.remove(i),t.dispose(),e.dispose()}}}function km(n){let t=hw(n),e=new je(1,12,9),i=200,s=new qs(new Float32Array(i*4),4);e.setAttribute("tint",s);let r=new en({transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 tint;
      varying vec4 dye;
      varying vec3 n,eye;
      void main(){
        vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
        mat3 m=mat3(instanceMatrix);
        vec3 scale2=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
        n=normalMatrix*m*(normal/max(scale2,vec3(.000001)));
        eye=-p.xyz;
        dye=tint;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec4 dye;
      varying vec3 n,eye;
      void main(){
        float fade=max(0.,dot(normalize(n),normalize(eye)));
        gl_FragColor=vec4(dye.rgb,dye.a*fade*fade*fade);
        #include <colorspace_fragment>
      }`}),o=new Ie(e,r,i);o.count=0,o.frustumCulled=!1,o.instanceMatrix.setUsage(Yi),n.add(o);let a=new ve,l=[],c=W(),u=W(),f=W(),h=W(),p=new Gt(1379366),x=new Gt(6701206),y=new Gt(12887295),g=0,m=null,S=W(),_=W(),b=W(1,0,0),v=new Kt,M=new re({color:12882431,transparent:!0,depthWrite:!1,side:Pe}),A=new Wt(new $i(.65,32),new re({color:3674973,transparent:!0,opacity:.64,depthWrite:!1,side:Pe})),k=new fi(.64,.7,32,1,0,2.53);A.rotation.x=-Math.PI/2,v.add(A);for(let T of[0,Math.PI]){let C=new Wt(k,M);C.rotation.set(-Math.PI/2,0,T),v.add(C)}v.visible=!1,n.add(v);function w(T,C=1,U=!1){v.visible=!!T,T&&(v.position.copy(T.p),v.position.y+=.084*C,v.rotation.y=g*2.4,v.scale.setScalar((U?1:1.16)+.09*Math.sin(g*5)),M.opacity=.8+.2*Math.sin(g*5))}function E(T,C,U,R,G=null,J=C){G?a.identity().lookAt(G,S,Math.abs(G.y)>.99?b:Qu).scale(_.set(C,C,J)):a.makeScale(C,C,C),a.setPosition(T),s.setXYZW(o.count,U.r,U.g,U.b,R),o.setMatrixAt(o.count++,a)}return{highlight:w,update(T,C){g+=C,sd.uniforms.time.value=g,t.draw(T?.crossing,C);let U=(T?.shading||T?.crossing)&&!T.host&&T.root.visible;if(o.count=0,U){let B=T.cling?.n||h.set(0,T.sign,0);c.copy(T.p).addScaledVector(B,.48),(m!==T||l.length&&l[0].p.distanceToSquared(c)>4)&&(l.length=0),m=T,(!l.length||c.distanceToSquared(l[0].p)>.01)&&l.unshift({p:c.clone(),n:B.clone(),time:g})}for(;l.length&&g-l.at(-1).time>.3;)l.pop();if(!l.length)return;let R=T?.crossing?8.4:3.6,G=0,J=.1;for(let B=1;B<l.length&&J<R;B++){let K=l[B-1],Q=l[B],I=K.p.distanceTo(Q.p);for(h.subVectors(Q.p,K.p).normalize(),f.crossVectors(K.n,h),f.lengthSq()<.001&&f.set(1,0,0),f.normalize();J<=G+I&&J<R;){let L=(J-G)/I,z=J/R,V=g-K.time+L*(K.time-Q.time),H=(1-z)*Xt(1-V/.3,0,1),et=J*2.4-g*5;c.lerpVectors(K.p,Q.p,L).addScaledVector(K.n,.13*z*Math.sin(et)),E(c,.15+.33*H,p,.42*H);for(let vt of[-1,1]){let _t=et+vt*.9;u.copy(c).addScaledVector(f,vt*(.38+.14*Math.sin(_t))*Math.sqrt(1-z)).addScaledVector(K.n,.1+vt*.19*Math.cos(_t)+z*.3),E(u,.1+.16*H,x,.22*H),u.addScaledVector(f,vt*.085),E(u,.006+.029*H,y,.74*H,h,.18)}J+=R/36}G+=I}if(U){let B=T.cling?.n||h.set(0,T.sign,0);c.copy(T.p).addScaledVector(B,.48),E(c,.79+.045*Math.sin(g*5),x,.17);for(let K=0;K<14;K++){let Q=(g*.85+K/14)%1,I=K*2.4+g*1.5;u.set(.48*Math.cos(I),.96*Q-.36,.48*Math.sin(I)).applyQuaternion(T.root.quaternion).add(c),E(u,.036*Math.sin(Q*Math.PI),K%3?x:y,.76*(1-Q),B,.1)}}o.instanceMatrix.needsUpdate=s.needsUpdate=!0},dispose(){t.dispose(),n.remove(o,v),e.dispose(),r.dispose(),o.dispose(),A.geometry.dispose(),A.material.dispose(),k.dispose(),M.dispose()}}}function uw(n,t){let e=n.clone();return Ve(e,t),e.distanceToSquared(n)<1e-4}var Um=270,dw=n=>Math.max(.32,1.5*n/100);function Nm(n,t,e,i,s,r){let o=[],a=new Kt;n.add(a);let l=new Pn({color:4214874,metalness:.32,roughness:.31}),c=new re({color:16764788}),u=new qn(.5),f=new je(1,6,4),h=[l,c].map(I=>{let L=new Ie(u,I,18);return L.frustumCulled=!1,L.count=0,a.add(L),L}),p=new Ee;function x(I,L,z,V,H){for(let et=0;et<3;et++){let vt=z*3+V*1.9+et*Math.PI*2/3,_t=H?.48:.64;p.position.set(I.x+_t*Math.cos(vt),I.y+L*((H?0:.38)+.21*Math.sin(vt+V)),I.z+_t*Math.sin(vt)),p.rotation.set(.34*Math.cos(vt+V),-vt,.23,"YXZ");for(let[Mt,Ct]of h.entries())p.scale.set(Mt?.071:.085,Mt?.173:.13,Mt?.39:.33),p.updateMatrix(),Ct.setMatrixAt(Ct.count++,p.matrix)}}let y=new Ie(f,c,36);y.count=0,y.frustumCulled=!1,a.add(y);let g=[],m=new ve,S=null,_=null,b=null,v=[],M=new fi(.83,1,8);for(let I=0;I<3;I++){let L=new Kt,z=new re({color:16768915,transparent:!0,depthWrite:!1,side:Pe}),V=new Wt(M,z);V.rotation.x=-Math.PI/2,L.add(V);let H=new Ie(u,z,12);H.frustumCulled=!1,L.add(H),a.add(L),L.visible=!1,v.push({group:L,shine:z,halo:V,chips:H,age:1})}function A(I){I.brace=.52;let L=v.shift();v.push(L),L.age=0,L.group.visible=!0,L.group.position.copy(I.p),L.group.position.y+=.065*I.sign,L.group.rotation.z=I.sign<0?Math.PI:0}function k(I){for(let L of v){if(!L.group.visible)continue;let z=(L.age+=I)/.46;if(z>=1){L.group.visible=!1;continue}L.shine.opacity=(1-z)**1.4,L.halo.scale.setScalar(.34+.85*(1-(1-z)**3)),L.halo.rotation.z=z*.45;for(let V=0;V<12;V++){let H=V*Math.PI/6,et=.29+z*(V%2?1.14:.78);p.position.set(et*Math.sin(H),z*(V%3*.42+.49)-z*z*.98,et*Math.cos(H)),p.rotation.set(-.6+z,H,z*5,"YXZ"),p.scale.set(.09,.08,.44*(1-z)),p.updateMatrix(),L.chips.setMatrixAt(V,p.matrix)}L.chips.instanceMatrix.needsUpdate=!0}}function w(I){g.length>=36&&g.shift(),g.push({p:I.clone(),ttl:.31})}function E(I){let L=!I.floor;A(I),I.cast=.52,I.floor=!1,I.vel.y=(L?11:7.8)*I.sign,I.squish=-.19}function T(I,L){if(!L||_)return!1;let z=L.p.clone();return z.y+=I.sign*.035,A(I),_={actor:I,from:I.p.clone(),to:z,t:0,duration:dw(I.p.distanceTo(z))},I.vel.set(0,0,0),I.floor=!1,r(I.p,16764528,15),!0}function C(I,L){let z=_;if(!z||z.actor!==I)return!1;let V=I.p.clone();z.t=Math.min(1,z.t+L*In(I)/z.duration);let H=z.t*z.t*(3-2*z.t);I.p.lerpVectors(z.from,z.to,H),I.p.y+=4*H*(1-H)*I.sign*(1.3+Math.min(z.duration,.86)*2),I.sign>0&&(I.p.y=Math.max(I.p.y,Xe(I.p.x,I.p.z)));for(let et=0;et<3;et++)w(V.clone().lerp(I.p,et/3));return I.vel.set(0,0,0),z.t===1&&(_=null,I.safe=z.to.clone(),r(I.p,16764528,13)),!0}function U(I,L){if(!L||L===I||L.sign!==I.sign||o.length>=6||L.worry)return!1;let z=!!L.obj,V=z?L.obj.position:L.p;return V.distanceTo(I.p)>26||L.distant||L.pet||L.riding||L.mode==="held"||L.mode==="player"?!1:(o.length||(S=I,b=null),z||(L.pair?.pair===L&&s(L.pair),i(L),L.mode="carried",L.task="\u968F\u91D1\u7247\u8DC3\u8FDB",L.floor=!1),L.riding=!0,o.push({target:L,ball:z,p:V,origin:V.clone()}),!0)}function R(I){let L=t.filter(z=>z!==I&&!z.distant&&!z.pet&&z.sign===I.sign&&!z.riding&&z.p.distanceTo(I.p)<=9).sort((z,V)=>z.p.distanceToSquared(I.p)-V.p.distanceToSquared(I.p));for(let z of L)if(!U(I,z)&&o.length===6)break;return o.length}function G(I,L,z){let V=I.sign;for(let H of[I.p,b,L.origin])if(H)for(let et=0;et<13;et++){let vt=z*Math.PI/3+et*2.4,_t=et===12?0:et<6?1.65:.85,Mt=H.clone().add(W(Math.cos(vt)*_t,0,Math.sin(vt)*_t)),Ct=ne(Mt,V,.28);if(Ct&&(Mt.y=Ct.y,!!uw(Mt,V)))return Mt.y+=V*(L.ball?.47:.18),Mt}return L.origin}function J(I=null,L=null){for(let z=o.length-1;z>=0;z--){let V=o[z],H=V.target;I&&H!==I||(o.splice(z,1),H.riding=!1,V.ball&&L?(H.vel.copy(L).multiplyScalar(11),H.vel.y+=3*S.sign,H.cool=.55):(V.p.copy(G(S,V,z)),H.sign=S.sign,V.ball?H.vel.set(0,0,0):(s(H),H.visitPoint=H.local&&H.p.distanceTo(H.local.center)>H.local.r?H.p.clone():null)),r(V.p,16762998,4))}o.length||(S=null)}function B(){for(let I of v)I.group.visible=!1;J(),_=null;for(let I of h)I.count=0;g.length=0,y.count=0}function K(I,L,z){S&&S!==I&&B(),k(z);for(let H of h)H.count=0;if(I&&I.d.gift==="\u5FA1\u91D1"&&I.mode==="player"&&(I.vel.lengthSq()>95&&w(I.p),o.length)){let H=ne(I.p,I.sign,.26);H&&H.s.r&&(b=W(I.p.x,H.y,I.p.z)),o.forEach(({target:et,ball:vt,p:_t},Mt)=>{let Ct=Mt%2?1:-1,Lt=Mt>>1,Dt=Ct*(1.23+Lt*.59),ft=Lt*1.1-.62,he=I.facing,zt=I.sign,X=I.p.clone().add(W((Dt*Math.cos(he)-ft*Math.sin(he))*zt,zt*(.87+.12*Math.sin(L*3+Mt)-Lt*.24),-Dt*Math.sin(he)-ft*Math.cos(he)));if(_t.lerp(X,1-Math.exp(-z*(_?45:12))),I.aiming||x(_t,zt,L,Mt,vt),et.sign=zt,!vt){let nt=.5+.5*Math.sin(L*.85+Mt*2);et.facing=he-Ct*(Lt===0?2.52+.35*nt:Lt===1?1.25+1.1*nt:.35+nt)}})}for(let H of h)H.count&&(H.instanceMatrix.needsUpdate=!0);let V=0;for(let H=g.length-1;H>=0;H--){let et=g[H];if(et.ttl-=z,et.ttl<=0){g.splice(H,1);continue}let vt=et.ttl*.57;m.makeScale(vt,vt*.47,vt),m.setPosition(et.p),y.setMatrixAt(V++,m)}y.count=V,V&&(y.instanceMatrix.needsUpdate=!0)}function Q(){n.remove(a),y.dispose(),M.dispose();for(let I of v)I.shine.dispose(),I.chips.dispose();for(let I of h)I.dispose();for(let I of[l,c,u,f])I.dispose()}return{jump:E,dash:T,move:C,board:U,gather:R,unload:J,reset:B,update:K,dispose:Q,get count(){return o.length},get moving(){return!!_},leaping:I=>_?.actor===I}}function Om(n,t){let e=n.clone();return Ve(e,t),e.distanceToSquared(n)<1e-4}function od(n,t,e=0){let{origin:i,direction:s}=n,r=null;for(let o of Hu){if(o.sign!==t.sign)continue;let a=o.p?.y,l=0;if(!o.r){let f=(o.b.y-o.a.y)/o.len;a=o.a.y+((i.x-o.a.x)*o.ux+(i.z-o.a.z)*o.uz)*f,l=(s.x*o.ux+s.z*o.uz)*f}if(Math.abs(s.y-l)<1e-6)continue;let c=(a-i.y)/(s.y-l);if(c<=0||c>Um||r&&c>=r.distance)continue;let u=n.at(c,W());e&&u.y>e||Gu(o,u.x,u.z,-.18)===null||u.distanceTo(t.p)<1.2||Om(u,t.sign)&&(r={p:u,distance:c,name:o.name})}return r}function zm(n,t){let e=new Kt,i=new re({color:1779752,transparent:!0,depthWrite:!1}),s=new $i(1,24);for(let h=0;h<17;h++){let p=new Wt(s,i),x=h*2.4,y=h?.43+h%5*.08:0;p.position.set(y*Math.cos(x),0,y*Math.sin(x)),p.rotation.x=-Math.PI/2,p.scale.setScalar(h?.035+h%4*.035:.54),e.add(p)}let r=new Wt(new fi(.25,.31,4),new re({color:12011570}));r.rotation.x=-Math.PI/2,r.position.y=.012,e.add(r),n.add(e),e.visible=!1;let o=null;function a(){o=null,e.visible=!1}function l(h,p){t(h.p,2306352,20),h.p.copy(p),h.safe=p.clone(),h.vel.set(0,0,0),h.floor=!0,h.cool=0,h.cast=.34,h.squish=.28,t(h.p,2570551,18)}function c(h,p){if(h.d.gift!=="\u7F29\u5730"||!p||!Om(p.p,h.sign))return!1;let x=ne(h.p,h.sign,.32);if(a(),x){let y=h.p.clone().setY(x.y);o={b:h,p:y,life:8,sign:h.sign},e.position.copy(y),e.position.y+=h.sign*.07,e.rotation.z=h.sign===1?0:Math.PI,e.visible=!0}return l(h,p.p),!0}function u(h){return!o||o.b!==h?!1:(h.sign=o.sign,l(h,o.p),a(),!0)}function f(h,p){if(o){if(h!==o.b||h.mode!=="player"||(o.life-=p)<=0){a();return}i.opacity=Math.min(.87,o.life),e.scale.setScalar(Math.min(1,o.life*2))}}return{cross:c,back:u,tick:f,clearMark:a,get remaining(){return o?.life||0},dispose(){n.remove(e),i.dispose(),s.dispose(),r.material.dispose(),r.geometry.dispose()}}}var fw=Math.PI*2,ad=W(0,1,0);function Ec(n,t,e){let i=new Kt,s=new Ue,r=48,o=new qe(new Float32Array(t*(r+1)*6),3);o.setUsage(Yi);let a=[];for(let p=0;p<t;p++)for(let x=0;x<r;x++){let y=2*(p*(r+1)+x);a.push(y,y+1,y+2,y+2,y+1,y+3)}s.setIndex(a),s.setAttribute("position",o);let l=new re({color:15794169,transparent:!0,opacity:.72,side:Pe,depthWrite:!1}),c=new Wt(s,l);c.frustumCulled=!1;let u=new Ie(new qn(1),new re,e);u.frustumCulled=!1,u.instanceMatrix.setUsage(Yi);for(let p=0;p<e;p++)u.setColorAt(p,new Gt([5863786,10992263,12879445,16771779][p%4]));let f=new Ee;i.add(c,u),i.visible=!1,n.add(i);function h(p,x,y,g,m=1){i.visible=!0,i.position.copy(p),i.quaternion.setFromUnitVectors(ad,x),i.scale.setScalar(m);let S=g==="ride",_=g==="vortex",b=g==="blast",v=g==="pull";for(let M=0;M<t;M++)for(let A=0;A<=r;A++){if(S){let J=A/r,B=M*fw/t+y*4.7-J*4.35,K=.25+.56*J+.06*Math.sin(5*y+M),Q=.58-J*.94,I=.044*Math.sin(J*Math.PI),L=2*(M*(r+1)+A);o.setXYZ(L,K*Math.cos(B),Q-I,K*Math.sin(B)),o.setXYZ(L+1,(K+I)*Math.cos(B),Q+I,(K+I)*Math.sin(B));continue}let k=A/r,w=(M/t+y*(_?.31:v?-.82:.82)+1)%1,E=b?M/t:Xt(w*1.45-.45+k*.45,0,1),T=M*2.4+(k-.5)*(_?4.5:b?3.2:1.7)+y*(_?3.5:2),C=b?.93+M*.023:_?.55+E*1.65+.17*Math.sin(M*2.3+y):.24+1.55*E,U=b?.05+.118*E:E*(_?5.2:10),R=Math.sin(k*Math.PI)*(b?.019:_?.083:.066)*(b?1:Math.sin(Math.PI*E)),G=2*(M*(r+1)+A);o.setXYZ(G,C*Math.cos(T),U-R,C*Math.sin(T)),o.setXYZ(G+1,(C+R)*Math.cos(T),U+R,(C+R)*Math.sin(T))}o.needsUpdate=!0;for(let M=0;M<e;M++){let A=(M*.618+y*(_?.37:.92)+M*.002)%1,k=v?1-A:A,w=M*2.4+y*3.75,E=(_?1:0)+k*1.6;if(f.position.set(E*Math.cos(w),k*(_?5:10),E*Math.sin(w)),S){let T=M*2.4+y*5,C=.41+.55*A;f.position.set(C*Math.cos(T),.48-A*.98,C*Math.sin(T))}f.rotation.set(w,y*4+M,y*6),f.scale.set(.123,.027,.056).multiplyScalar(Math.sin(A*Math.PI)),f.updateMatrix(),u.setMatrixAt(M,f.matrix)}u.instanceMatrix.needsUpdate=!0}return{draw:h,hide(){i.visible=!1},dispose(){n.remove(i),s.dispose(),l.dispose(),u.geometry.dispose(),u.material.dispose(),u.dispose()}}}function Fm(n,t,e,i){let s=Ec(n,13,42),r=Ec(n,8,20),o=Ec(n,6,0),a=Ec(n,3,8),l=null,c=null,u=null,f=null,h=0,p=W(),x=W(),y=W(),g=W();function m(T){return T.fly=!T.fly,T.vel.y=0,T.bank=0,T.fly&&(T.floor=!1,T.p.y+=.6*T.sign,_(T)),T.fly}function S(T,C,U){if(!C){f=null;return}(!f||f.b!==T||f.kind!==C)&&(f={b:T,kind:C,dir:W(),kicked:!1}),f.dir.copy(U).normalize()}function _(T){u={p:T.p.clone(),sign:T.sign,age:0}}function b(T,C,U=null){let R=ne(T,C,.55);if(!R||Math.abs(T.y-R.y)>.65)return!1;let G=T.clone().setY(R.y);return Ve(G,C),ne(G,C,.3)?(c={center:G,sign:C,borrower:U,life:12,turns:new WeakMap,invite:0},!0):!1}function v(T,C,U){if(C){T.cool=.55;return}T.mode!=="air"&&(T.pair?.pair===T&&i(T.pair),i(T)),T.task=U}function M(T,C,U,R){let{b:G,kind:J,dir:B}=f;if(G.sign!==T.sign)return!1;x.copy(U).sub(G.p);let K=x.dot(B),Q=x.lengthSq(),I=J==="pull";if(Q>11**2||Math.abs(x.y)>4&&Math.abs(B.y)<.42||!I&&(K<-.45||Q-K*K>(1.5+K*.3)**2)||I&&Math.abs(x.y)>3.1&&Math.hypot(x.x,x.z)<3)return!1;if(v(T,C,I?"\u88AB\u98CE\u5438\u4F4F":"\u987A\u98CE\u7FFB\u6EDA"),I){let L=h*2.8+(C?0:T.phase);y.set(.98*Math.cos(L),(.86+.18*Math.sin(L*2))*G.sign,.98*Math.sin(L)),y.sub(x).multiplyScalar(5).clampLength(0,11),y.y+=1.8*G.sign}else y.copy(B).multiplyScalar(C?15:10),y.y=G.sign*Xt(3.7+B.y*G.sign*10,2.7,11);return T.vel.lerp(y,1-Math.exp(-R*12)),!0}function A(T,C,U,R,G){let{center:J,sign:B,turns:K}=c;if(T.sign!==B)return;x.copy(U).sub(J);let Q=x.y*B,I=Math.hypot(x.x,x.z),L=K.get(T);if(L&&L.wait>h)return;if(!L||L.wait){if(G<=0||Q<-.45||Q>2.4||I>3.2||c.life<.7)return;L={start:h,angle:Math.atan2(x.z,x.x),duration:2.3+(C?.6:T.phase*.17)},K.set(T,L)}if(Q<-.65||I>5||Q>6.5){K.delete(T);return}let z=h-L.start,V=L.angle+z*3.4;if(z>L.duration||c.life<.28){L.wait=h+2,T.vel.set(-Math.sin(V)*1.7,1.7*B,Math.cos(V)*1.7);return}v(T,C,"\u4E58\u65CB\u98CE");let H=.65+Math.min(z*2,3.6)+.26*Math.sin(V),et=.76+H*.34;return y.set(Math.cos(V)*et,H*B,Math.sin(V)*et),y.sub(x).multiplyScalar(9).clampLength(0,12),y.y+=1.4*B,T.vel.lerp(y,1-Math.exp(-R*16)),C||(T.facing=Math.atan2(-x.x*B,-x.z)),!0}function k(T,C){if(h+=T,l=C?.fly&&C.mode==="player"&&C.d.gift==="\u5FA1\u98CE"?C:null,f&&f.b!==C&&(f=null),u&&(u.age+=T)>.45&&(u=null),c&&(c.life-=T)<=0&&(c=null),!c&&!f)return;if(f){let{b:R,dir:G}=f;!f.kicked&&G.y*R.sign<-.71&&R.floor&&!R.fly&&(R.vel.y=12*R.sign,R.floor=!1,f.kicked=!0)}let U=8;for(let R of[t,e]){let G=R===e;for(let J of R){if(J.riding||J.worry||J.distant||J.fly||J.mode==="held"||J.mode==="player")continue;let B=G?J.obj.position:J.p;f&&M(J,G,B,T)||c&&A(J,G,B,T,U)&&U--}}if(c&&c.life>1.4&&(c.invite-=T)<=0){let{center:R,sign:G}=c;c.invite=1.15;let J=t.find(B=>!B.distant&&B.mode==="idle"&&!B.hop&&!B.goal&&B.sign===G&&Math.abs(B.p.y-R.y)<.45&&B.p.distanceTo(R)>3.2&&B.p.distanceTo(R)<7.5);J&&(J.path=[],J.goal=R.clone(),J.delay=.05,J.task="\u53BB\u8FFD\u98CE")}}function w(T=!1){if(l&&!T){let{p:C,vel:U,sign:R,body:G}=l,J=Math.hypot(U.x,U.z);p.set(U.x*.039,R,U.z*.039).normalize(),y.copy(C).addScaledVector(ad,R*(G.position.y+.18)).addScaledVector(p,-.52),a.draw(y,p,h,"ride",1+J*.014)}else a.hide();if(c?s.draw(c.center,p.set(0,c.sign,0),h,"vortex",Math.min(1,c.life*2,(12-c.life)*4)):s.hide(),f){let{b:C,kind:U,dir:R}=f;r.draw(y.copy(C.p).addScaledVector(ad,.4*C.sign),U==="pull"?p.set(0,C.sign,0):R,h,U)}else r.hide();u?o.draw(u.p,p.set(0,u.sign,0),h,"blast",u.age*11):o.hide()}function E(T){c?.borrower===T&&(c=null)}return{flight:m,direct:S,blast:_,summon:b,endLoan:E,update:k,draw:w,get storm(){return c},get kind(){return f?.kind},dispose(){a.dispose(),s.dispose(),r.dispose(),o.dispose()}}}var Bm="mojing-v1",Cc=new Set,Ac=[],Ge=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3),De=(n=new Date)=>{let t=e=>String(e).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`},kr=n=>{let t=new Date;return t.setDate(t.getDate()-n),De(t)};function pw(){let n=De(),t=(a,l,c,u,f,h,p=[],x="")=>({id:Ge(),title:a,project:l,priority:c,due:u,tags:f,done:h,note:x,subtasks:p.map(y=>({id:Ge(),title:y[0],done:y[1]})),createdAt:Date.now()-Math.random()*864e5*6,completedAt:h?Date.now()-Math.random()*864e5*3:null,pinnedToday:!1,order:0}),e=[t("\u6574\u7406\u672C\u5468\u9879\u76EE\u590D\u76D8\u6587\u6863","\u5DE5\u4F5C",2,n,["\u590D\u76D8"],!1,[["\u6C47\u603B\u5404\u7EC4\u8FDB\u5EA6",!0],["\u63D0\u70BC\u4E09\u4E2A\u6539\u8FDB\u70B9",!1],["\u53D1\u7ED9\u56E2\u961F\u8BC4\u5BA1",!1]]),t("\u5B8C\u6210\u6C34\u58A8 shader \u8FB9\u7F18\u6655\u67D3\u5B9E\u9A8C","\u521B\u4F5C",2,n,["\u58A8\u5883","\u6280\u672F"],!1,[["\u566A\u58F0\u4FB5\u8680 alpha \u65B9\u6848",!0],["\u5BF9\u6BD4\u4E09\u79CD\u98DE\u767D\u7B14\u89E6",!1]],"\u8FDC\u5C71\u526A\u5F71\u7684\u6BDB\u8FB9\u51B3\u5B9A\u6574\u5E45\u753B\u7684\u6C14\u8D28\uFF0C\u4ECA\u5929\u5FC5\u987B\u5B9A\u7A3F\u3002"),t("\u7ED9\u6BCD\u4EB2\u56DE\u7535\u8BDD","\u65E5\u5E38",1,n,["\u5BB6\u4EBA"],!1),t("\u9605\u8BFB\u300A\u9020\u5883\u300B\u7B2C\u4E09\u7AE0\u5E76\u505A\u7B14\u8BB0","\u5B66\u4E60",1,kr(-1),["\u9605\u8BFB"],!1,[["\u8BFB 30 \u9875",!1],["\u6458\u5F55\u4E09\u6BB5",!1]]),t("\u4FEE\u590D\u5E73\u677F\u7AEF\u6447\u6746\u6F02\u79FB\u95EE\u9898","\u521B\u4F5C",2,kr(1),["\u58A8\u5883","bug"],!1,[],"touchend \u540E\u901F\u5EA6\u672A\u6E05\u96F6\u5BFC\u81F4"),t("\u91C7\u8D2D\u4E0B\u5468\u98DF\u6750\u4E0E\u5496\u5561\u8C46","\u65E5\u5E38",0,kr(-2),["\u91C7\u8D2D"],!1),t("\u51C6\u5907\u5B63\u5EA6 OKR \u5BF9\u9F50\u4F1A\u6750\u6599","\u5DE5\u4F5C",1,kr(-3),["\u4F1A\u8BAE"],!1,[["\u6570\u636E\u770B\u677F\u622A\u56FE",!1],["\u98CE\u9669\u6E05\u5355",!1]]),t("\u6668\u95F4\u62C9\u4F38\u4E8C\u5341\u5206\u949F","\u65E5\u5E38",0,n,["\u5065\u5EB7"],!0),t("\u56DE\u590D\u5408\u4F5C\u65B9\u90AE\u4EF6","\u5DE5\u4F5C",1,kr(1),["\u6C9F\u901A"],!0),t("\u5907\u4EFD\u672C\u6708\u624B\u7A3F\u5230\u79FB\u52A8\u786C\u76D8","\u521B\u4F5C",0,kr(2),["\u6574\u7406"],!0)];e.forEach((a,l)=>a.order=l),e[0].pinnedToday=e[1].pinnedToday=e[2].pinnedToday=!0;let i=[{id:Ge(),title:"\u58A8\u5883 \xB7 \u9020\u5883\u672D\u8BB0",pinned:!0,tags:["\u58A8\u5883","\u8BBE\u8BA1"],body:`# \u9020\u5883\u672D\u8BB0

\u7075\u8D28\u7A7A\u95F4\u4E0D\u662F\u6E38\u620F\uFF0C\u662F**\u5FC3\u5883\u7684\u5730\u5F62**\u3002

- \u89C2\u5BDF\u662F\u5E38\u6001\uFF0C\u5316\u8EAB\u662F\u5174\u81F4
- \u6811\u53F0\u6709\u67B6\u7A7A\u6808\u9053\uFF0C\u5EAD\u9662\u4E0B\u9762\u8FD8\u6709\u6D1E\u6E56
- \u7A7F\u8FC7\u6D6E\u5C9B\u6708\u95E8\uFF0C\u53BB\u770B\u770B\u5012\u7740\u957F\u7684\u697C\u9601

> \u53BB\u770B\u770B\u5B83\u4EEC\u4ECA\u5929\u5728\u505A\u4EC0\u4E48\u3002

\u76F8\u5173\uFF1A[[\u56E2\u5B50\u884C\u4E3A\u8C31]] \u4E0E [[\u6C34\u58A8\u6E32\u67D3\u7BA1\u7EBF]]`,createdAt:Date.now()-864e5*5,updatedAt:Date.now()-864e5*1},{id:Ge(),title:"\u56E2\u5B50\u884C\u4E3A\u8C31",pinned:!1,tags:["\u58A8\u5883","\u884C\u4E3A"],body:`# \u56E2\u5B50\u884C\u4E3A\u8C31

\u6BCF\u53EA\u56E2\u5B50\u6709\u6027\u683C\u79CD\u5B50\uFF1A\u597D\u5947\u5FC3 / \u6D3B\u8DC3\u5EA6 / \u7C98\u4EBA\u5EA6\u3002

1. \u95F2\u901B\uFF1A\u629B\u7269\u7EBF\u5C0F\u8DF3\uFF0C\u843D\u5730\u538B\u6241\u56DE\u5F39
2. \u53E0\u7F57\u6C49\uFF1A\u5C31\u8FD1\u7ED3\u4F34\uFF0C\u5854\u8EAB\u6447\u6643
3. \u8FFD\u7EE3\u7403\uFF1A\u4E00\u78B0\u5C31\u5F39\u8D70
4. \u6253\u778C\u7761\uFF1A\u6324\u5728\u4E00\u8D77\u772F\u7740\u773C
5. \u5FA1\u91D1\u65F6\uFF0C\u91D1\u7247\u7ED5\u7740\u56E2\u5B50\u98DE\u884C

\u8FDE\u6233\u4E09\u6B21\u4F1A**\u5206\u88C2**\u2014\u2014\u563F\u54BB\u7684\u8BBE\u5B9A\u3002

\u56DE\u5230 [[\u58A8\u5883 \xB7 \u9020\u5883\u672D\u8BB0]]`,createdAt:Date.now()-864e5*4,updatedAt:Date.now()-864e5*2},{id:Ge(),title:"\u6C34\u58A8\u6E32\u67D3\u7BA1\u7EBF",pinned:!1,tags:["\u6280\u672F","\u58A8\u5883"],body:`# \u6C34\u58A8\u6E32\u67D3\u7BA1\u7EBF

- \u8FDC\u5C71\uFF1A\u56DB\u5C42\u810A\u7EBF\u526A\u5F71\uFF0Calpha \u566A\u58F0\u4FB5\u8680\u505A\u6655\u8FB9
- \u6D6E\u5C9B\uFF1A\u566A\u58F0\u4F4D\u79FB + toon \u58A8\u9636 + fresnel \u52FE\u8FB9
- \u4E91\u6D77\uFF1Afbm \u53CC\u5C42\u6D41\u52A8\uFF0C\u6307\u9488\u6270\u52A8\u573A
- \u540E\u671F\uFF1A\u7EB8\u7EB9\u9897\u7C92 + \u6697\u89D2\uFF0C\u53D1\u5149\u4F53\u7528\u52A0\u8272\u7CBE\u7075

\`\`\`glsl
float ink = smoothstep(.2, .8, fbm(uv * 3.));
\`\`\`

\u8BE6\u89C1 [[\u58A8\u5883 \xB7 \u9020\u5883\u672D\u8BB0]]`,createdAt:Date.now()-864e5*3,updatedAt:Date.now()-864e5*1},{id:Ge(),title:"\u8BFB\u300A\u9020\u5883\u300B\u6458\u53E5",pinned:!1,tags:["\u9605\u8BFB"],body:`# \u6458\u53E5

> \u56ED\u4E0D\u5FC5\u5927\uFF0C\u6709\u5F84\u5219\u5E7D\uFF1B\u5F84\u4E0D\u5FC5\u76F4\uFF0C\u6709\u6298\u5219\u6DF1\u3002

> \u89C2\u8005\u4E0D\u5165\u753B\uFF0C\u753B\u81EA\u5165\u89C2\u8005\u3002

\u7B2C\u4E09\u7AE0\u8BB2"\u6D3B\u56ED"\uFF0C\u4E0E\u6211\u4EEC\u7684\u6D1E\u5929\u6697\u5408\u3002`,createdAt:Date.now()-864e5*2,updatedAt:Date.now()-36e5*5}],s=[{id:Ge(),name:"\u6668\u95F4\u62C9\u4F38",createdAt:Date.now()-864e5*80,checks:{}},{id:Ge(),name:"\u9605\u8BFB\u4E09\u5341\u5206\u949F",createdAt:Date.now()-864e5*60,checks:{}},{id:Ge(),name:"\u7761\u524D\u4E0D\u770B\u5C4F\u5E55",createdAt:Date.now()-864e5*45,checks:{}}];s.forEach((a,l)=>{for(let c=1;c<=70-l*12;c++)Math.random()<.68+l*.05&&(a.checks[kr(c)]=!0);l===0&&(a.checks[n]=!0)});let r=[];for(let a=6;a>=0;a--){let l=a===0?2:Math.floor(Math.random()*4)+1;for(let c=0;c<l;c++)r.push({id:Ge(),taskId:e[Math.floor(Math.random()*5)].id,minutes:[15,25,25,50][Math.floor(Math.random()*4)],endedAt:Date.now()-a*864e5-Math.random()*36e6})}return{tasks:e,notes:i,habits:s,focus:{sessions:r,preset:25},dust:14,blobs:[],projects:["\u65E5\u5E38","\u5DE5\u4F5C","\u5B66\u4E60","\u521B\u4F5C"],savedViews:[{id:Ge(),name:"\u672C\u5468\u8981\u4E8B",filter:{status:"open",priority:"high",due:"week"}}],settings:{sound:!0,quality:"auto",universe:"mist",population:24}}}function mw(){try{let t=localStorage.getItem(Bm);if(t){let e=JSON.parse(t);if(e&&Array.isArray(e.tasks))return e}}catch{}let n=pw();return Rc(n),n}function Rc(n){try{localStorage.setItem(Bm,JSON.stringify(n))}catch{}}var At=mw();function Vm(n){return Cc.add(n),()=>Cc.delete(n)}function ie(n,{silent:t=!1}={}){n(At),Rc(At),t||Cc.forEach(e=>e(At))}function ld(){Cc.forEach(n=>n(At))}function Na(n,t){Ac.push({label:n,restore:t,at:Date.now()}),Ac.length>12&&Ac.shift()}function Gm(){let n=Ac.pop();return n&&(n.restore(),Rc(At),ld()),n}function zo(n,t){ie(e=>{e.dust+=n},{silent:!0}),document.dispatchEvent(new CustomEvent("dust",{detail:{n,reason:t}})),ld()}function Hm(n){return At.dust<n?!1:(ie(t=>{t.dust-=n}),!0)}var Oa=n=>At.tasks.find(t=>t.id===n),Pc=n=>At.notes.find(t=>t.id===n);function za(n){let t=0,e=new Date;for(n.checks[De(e)]||e.setDate(e.getDate()-1);n.checks[De(e)];)t++,e.setDate(e.getDate()-1);return t}function cd(){let n=new Blob([JSON.stringify(At,null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=`\u58A8\u5883\u5907\u4EFD-${De()}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3)}function Wm(n){return new Promise((t,e)=>{let i=new FileReader;i.onload=()=>{try{let s=JSON.parse(i.result);if(!s||!Array.isArray(s.tasks)||!Array.isArray(s.notes))throw new Error("\u683C\u5F0F\u4E0D\u7B26");Object.keys(At).forEach(r=>delete At[r]),Object.assign(At,s),Rc(At),ld(),t()}catch(s){e(s)}},i.onerror=e,i.readAsText(n)})}var Se=Math.random,Ur=n=>n[Math.floor(Se()*n.length)],ei=Math.PI,Ic=["\u5FA1\u91D1","\u5FA1\u98CE","\u5FA1\u6C34","\u666E\u901A","\u9041\u5F71","\u666E\u901A","\u7F29\u5730","\u666E\u901A"],Lc={\u5FA1\u91D1:16758853,\u5FA1\u98CE:7724972,\u5FA1\u6C34:5164520,\u9041\u5F71:13014527,\u7F29\u5730:16679762,\u666E\u901A:16773070},qm=["tea","tea","home","tea","out","step","tree","home","hall","tower","cave","well","gate","gate","under","west","step","tea","home","out","north","tree","cave","under"],Nr={\u5FA1\u91D1:"\u8E0F\u91D1\u8FDE\u8DF3",\u5FA1\u6C34:"\u6C34\u7403\u8FDE\u8DF3",\u9041\u5F71:"\u5316\u5F71\u75BE\u884C",\u5FA1\u98CE:"\u98CE\u7206 / \u5439\u98CE",\u7F29\u5730:"\u5411\u524D\u77AC\u79FB",\u666E\u901A:"\u547C\u670B\u5F15\u4F34"},Si={\u5FA1\u91D1:"\u7A7A\u683C\u6216\u8F7B\u6309 Q \u8E0F\u91D1\u8FDE\u8DF3\uFF0CShift \u51B2\u523A\u3002\u957F\u6309 Q \u7784\u51C6\u8DC3\u8FDB\uFF0C\u8DC3\u8FDB\u65E0\u51B7\u5374\u3002\u5DE6\u952E\u5FA1\u7269\uFF0CR \u5E26\u4F19\u4F34\u3002",\u5FA1\u6C34:"Q \u8E0F\u83B2\u5411\u4E0A\u8DF3\u8DC3\uFF0C\u53EF\u5728\u7A7A\u4E2D\u65E0\u9650\u8FDE\u8DF3\uFF0C\u65B9\u5411\u952E\u63A7\u5236\u843D\u70B9\u3002\u6C34\u73E0\u59CB\u7EC8\u6EE1\u683C\u3002Shift \u7A7F\u6D41\uFF0C\u5DE6\u952E\u5957\u6CE1\u6216\u6233\u7834\uFF0CR \u5524\u6F6E\uFF0C\u7011\u5E03\u65C1\u6309\u7A7A\u683C\u9006\u6E38\u3002",\u9041\u5F71:"\u6309\u4F4F Q \u5316\u5F71\uFF0CShift \u6781\u901F\u9041\u884C\uFF0C\u51B2\u51FA\u5C9B\u6CBF\u5F71\u6E21\uFF0C\u70B9\u6811\u5E72\u3001\u5899\u6216\u4F19\u4F34\u5F71\u8DC3\u3002R \u9644\u5F71\u501F\u7528\u5929\u8D4B 10 \u79D2\uFF0C\u518D\u6309\u8131\u79BB\u3002",\u5FA1\u98CE:"\u8F7B\u6309 Q \u98CE\u7206\uFF0C\u957F\u6309\u5439\u98CE\u3002\u53F3\u952E\u5438\u98CE\uFF0CR \u653E\u9F99\u5377\u98CE\uFF0CF \u8D77\u964D\uFF0C\u6309\u4F4F Shift \u52A0\u901F\u81F3\u6BCF\u79D2 100 \u7C73\uFF0C\u53CC\u51FB\u5E76\u6309\u4F4F\u53EF\u7ACB\u5373\u63D0\u901F\u3002",\u7F29\u5730:"\u8F7B\u6309 Q \u77ED\u95EA\uFF0C\u957F\u6309\u5F00\u7F29\u5730\u773C\u3002\u6EDA\u8F6E\u53D8\u7126\uFF0C\u677E\u5F00\u77AC\u79FB\u3002\u77ED\u95EA\u548C\u8FDC\u8DDD\u77AC\u79FB\u5747\u65E0\u51B7\u5374\uFF0C8 \u79D2\u5185\u6309 R \u56DE\u5230\u58A8\u5370\u3002",\u666E\u901A:"\u5728\u7A7A\u5730\u4E0A\u62DB\u547C\u9644\u8FD1\u7684\u4F19\u4F34\u3002\u5B83\u4EEC\u4F1A\u56F4\u6210\u4E00\u5708\uFF0C\u63A5\u7740\u8E66\u8D77\u6765\u3002"};function $m(n,t){return Math.min(100,gw(n,t))*In(n)}function gw(n,t){return n.flowing?n.swim?29:n.floor?16:22:n.swim&&!n.fly?n.boat?t?25:15:n.d.gift==="\u5FA1\u6C34"?t?27:16:t?12:6:n.d.gift==="\u5FA1\u6C34"&&n.waterJumps?t?9:6:n.d.gift==="\u5FA1\u91D1"&&t?17:n.fly&&n.d.gift==="\u5FA1\u98CE"?t?100:9:n.shading?t?100:14:t?7.6:4.25}var dd=new je(1,20,14),Qs=new je(1,10,8),hd=new On(1,1,1),Dc=new Ui(1,.027,6,36),pd=new Pn({color:1514788,roughness:.48,metalness:.12}),kc=new re({color:16776170}),Ym=new re({color:1578780}),xw=new Pn({color:5399666,metalness:.32,roughness:.25}),ud={};function Vi(n){return ud[n]??(ud[n]=new re({color:n}))}function yn(n,t,e,i,s,r,o=1,a=o,l=o){let c=new Wt(t,e);return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}function fd(n){return{id:Ge(),name:"",gift:Ic[n%Ic.length],personality:{curious:Se(),active:Se(),social:Se()},accessory:null,born:Date.now()}}var yw=[...Fn.map(n=>n[0]),"tree","gate","under","cave","west","hall","tower","turn"],Xm=yw.map(n=>{let t=Ji.find(r=>r.id===n),e=t.r<4,i=t.p.clone();n==="cave"&&(i.z+=2),(n==="gate"||n==="under")&&(i.z+=.74),n==="pool"&&(i.z+=4),(n==="temple"||n==="east")&&(i.z+=3),n==="falls"&&(i.x-=3.5);let s=e?t.r*.76:n==="pool"?7:n==="cave"?4.5:Math.min(t.r*.73,8.5);return{id:n,center:i,r:s,count:e?Math.max(3,Math.floor(t.r*2)):n==="cave"?12:24,sign:t.sign}});function vw(n){for(n.blobs??(n.blobs=[]),n.residents??(n.residents={}),n.settings.population=Xt(Math.round(n.settings.population||Math.max(n.blobs.length,24)),12,60);n.blobs.length<n.settings.population;)n.blobs.push(fd(n.blobs.length));n.blobs.forEach((t,e)=>{t.gift??(t.gift=Ic[e%Ic.length]),t.personality??(t.personality=fd(e).personality)})}function ts(n,t){Math.hypot(t.x,t.z)>.01&&(n.facing=Math.atan2(t.x*n.sign,t.z))}function Uc(n,t,e,i){let s=new Kt,r=new Kt,o=new Kt;s.add(r,o),n.add(s);let a=yn(r,dd,pd,0,.39,0,.43,.408,.43),l=[];for(let p of[-1,1]){let x=new Kt;x.position.set(p*.163,.462,.387),x.rotation.y=p*.32,r.add(x),yn(x,Qs,kc,0,0,0,.095,.111,.046),yn(x,Qs,Ym,0,-.001,.033,.046,.068,.024),yn(x,Qs,kc,-.018,.028,.055,.014),l.push(x)}let c=Lc[e.gift];if(e.gift!=="\u666E\u901A"&&yn(r,Qs,Vi(c),0,.635,.345,.039,.052,.026),e.gift==="\u5FA1\u91D1")for(let p=0;p<6;p++){let x=new Kt;o.add(x),yn(x,hd,xw,0,0,0,.28,.055,.76);for(let y of[-1,1])yn(x,hd,Vi(16767616),0,.005,.335*y,.29,.062,.026);yn(x,hd,Vi(15199469),.126,0,0,.026,.058,.76)}else if(e.gift==="\u5FA1\u6C34")yn(o,dd,new re({color:c,transparent:!0,opacity:.29,depthWrite:!1}),0,.38,0,.76),yn(o,Dc,Vi(10613759),0,.38,0,.76);else for(let p=0;p<3;p++)yn(o,Dc,Vi(c),0,0,0,.6);o.visible=!1;let u=yn(n,new xn(1.75,1.75),t,0,0,0),f=qt[qm[i%qm.length]],h={root:s,body:r,magic:o,ball:a,eyes:l,shadow:u,d:e,i,p:s.position,sign:f===qt.under?-1:1,vel:W(),facing:Se()*2-1,phase:Se()*6,blink:Se()*4,squish:0,task:"\u95F2\u901B",delay:Se()*2,path:[],cast:0,cool:0,waterJumps:0,chainWater:!1,trail:0,mode:"idle",floor:!0,springTime:0,home:f,from:null,hop:null};return h.p.copy(f.p).add(W((Se()-.5)*1.84,0,(Se()-.5)*1.68)),f===qt.out&&h.p.copy(f.p).add(W(.9,0,-.3)),i||h.p.set(.5,0,4.2),i===1&&h.p.set(1.7,0,4),i===2&&h.p.set(-.46,0,4.5),i===16&&h.p.copy(La),a.userData.blob=h,Nc(h),h}function Nc(n){n.cap&&n.body.remove(n.cap);let t=n.d.accessory;t==="\u6731\u7802\u70B9"&&(n.cap=yn(n.body,Qs,Vi(16140320),0,.74,.24,.083)),t==="\u7AF9\u53F6"&&(n.cap=yn(n.body,Qs,Vi(7580739),.08,.88,0,.198,.07,.09),n.cap.rotation.z=.55),t==="\u9EDB\u9752\u7EB9"&&(n.cap=yn(n.body,Dc,Vi(5490362),0,.312,0,.443),n.cap.rotation.x=1.48,n.cap.scale.z=1.5)}var _w=Array.from({length:12},(n,t)=>[.38*Math.cos(t*ei/6),.38*Math.sin(t*ei/6)]);function Mw(n){let t=0;for(let[e,i]of _w)t=Math.max(t,Xe(n.x+e,n.z+i)-n.y-.2);return t}function ww(n,t,e,i){let s=1-Math.exp(-e*12),r=n.vel.lengthSq()>.02&&n.floor;n.cling?n.root.quaternion.setFromUnitVectors(W(0,1,0),n.cling.n):n.root.rotation.set(0,0,n.sign<0?ei:0),n.body.rotation.y+=Math.atan2(Math.sin(n.facing-n.body.rotation.y),Math.cos(n.facing-n.body.rotation.y))*s,n.squish*=Math.exp(-e*8),n.blink-=e;let o=n.task==="\u6253\u76F9"||n.task==="\u6324\u7740\u7761",a=n.d.gift==="\u9041\u5F71"&&n.cast>0;n.blink<-.14&&(n.blink=2+Se()*4);let l=n.squish+(o?.3:0)+Math.sin(t*3+n.phase)*.038+(r?Math.sin(t*17)*.085:0);if(n.body.scale.set(1+l*.42,Math.max(.17,1-l),1+l*.42),n.body.position.y=r?Math.abs(Math.sin(t*9))*.16:0,n.d.gift==="\u5FA1\u98CE"){n.body.rotation.order="YXZ";let u=t*3.1+n.phase,f=n.fly?1:0,h=n.vel.x*n.sign*Math.cos(n.facing)-n.vel.z*Math.sin(n.facing),p=n.vel.x*n.sign*Math.sin(n.facing)+n.vel.z*Math.cos(n.facing),x=Xt(p*.027-n.sign*n.vel.y*.016,-.46,.46),y=Xt(h*.04+(n.bank||0),-.54,.54);n.body.rotation.x+=(f*(x+.074*Math.sin(u))-n.body.rotation.x)*s,n.body.rotation.z+=(f*(.12*Math.sin(u*.73)-y)-n.body.rotation.z)*s,n.fly&&(n.body.position.y=.21+.15*Math.sin(u)+.038*Math.sin(u*2.3))}n.mode==="bubble"&&(n.body.position.set(0,-.39*n.body.scale.y,0).applyQuaternion(n.body.quaternion),n.body.position.y+=.39),(n.flowing||n.climbing)&&(n.body.scale.set(1.03,n.climbing?1.28:n.floor?.45:.68,n.climbing?.78:1.51),n.body.position.y=n.floor?-.03:.09),n.eyes.forEach(u=>u.scale.y=o||n.blink<0?.09:1),n.d.gift==="\u9041\u5F71"&&(n.ball.material=a?sd:pd,a&&(n.body.scale.set(1.05,1.06+.045*Math.sin(t*5+n.phase),1.05),n.body.position.y=.07+.028*Math.sin(t*6+n.phase),n.shadowDir&&(n.body.rotation.y=Math.atan2(n.shadowDir.x*n.sign,n.shadowDir.z)))),n.lift=(i||n.pet)&&n.sign>0&&!n.cling?Mw(n.p):0,n.body.position.y+=n.lift,n.magic.position.y=n.lift,n.brace=Math.max(0,(n.brace||0)-e),n.magic.visible=!a&&(n.cast>0||n.mode==="player"&&n.d.gift==="\u5FA1\u91D1"),n.magic.visible&&(n.magic.children.forEach((u,f)=>{let h=t*3+f*ei/3;if(n.d.gift==="\u5FA1\u91D1"){let p=qp.smoothstep(n.brace,.02,.32),x=.73-.39*p,y=(.48+Math.sin(h*2+t*.51)*.25)*(1-p)+.032*p;u.position.set(Math.sin(h)*x,y,Math.cos(h)*x),u.rotation.set(1.22*(1-p),h,.24*Math.cos(h)*(1-p),"YXZ"),u.scale.set(.57+.57*p,.57+.85*p,.57+.19*p)}else if(n.d.gift!=="\u5FA1\u6C34"){let p=(t*1.2+f/3)%1;u.rotation.set(ei/2+.14*Math.sin(h),0,h),u.position.y=p*1.18,u.scale.setScalar(.34+p*.66)}}),n.magic.rotation.y=0);let c=ne(n.p,n.sign,.08);n.shadow.visible=!a&&!!c&&Math.abs(n.p.y-c.y)<5,c&&(n.shadow.position.set(n.p.x,c.y+.055*n.sign,n.p.z),n.shadow.rotation.x=-ei*.5*n.sign,n.shadow.scale.setScalar((i?1.2:1)/(1+Math.abs(n.p.y-c.y)*.27)))}function wi(n){n.path.length=0,n.goal=null,n.watch=null,n.pair=null,n.hop=null,n.vel.set(0,0,0),n.fly=!1,n.swim=n.boat=!1,n.dive=0,n.flowHeld=n.flowing=!1,n.jet=0,n.climbing=null,n.body.position.set(0,0,0),n.brace=n.bank=0,n.body.rotation.x=n.body.rotation.z=0,n.waterJumps=0,n.chainWater=!1,n.trail=0,n.pursuing=!1,n.host=n.crossing=null,n.surge=!1,n.shading=!1,n.cling=null,n.kick=0,n.glide=n.shadowDir=null,n.aiming=!1,n.cast=0,n.delay=.35,n.mode="idle",n.task="\u5F20\u671B"}function md(n,t){let e=[],i=[],s=[],r=[],o=km(n),a=zm(n,C),l=Mm(n,e,s,R,C),c=Fm(n,e,s,R),u=Nm(n,e,s,wi,R,C),f=0,h=[kc,Ym].map(d=>{let N=new Ie(Qs,d,(60+Xm.reduce((q,$)=>q+$.count,0))*4);return N.frustumCulled=!1,N.instanceMatrix.setUsage(Yi),n.add(N),N});function p(){for(let d of h)d.count=0;for(let d of e)if(d.root.visible){d.root.updateMatrixWorld();for(let N of d.eyes)for(let q of N.children){let $=h[q.material===kc?0:1];$.setMatrixAt($.count++,q.matrixWorld),q.visible=!1}}for(let d of h)d.instanceMatrix.needsUpdate=!0}let x=new re({color:1514009,map:t,transparent:!0,opacity:.73,depthWrite:!1}),y=ei*2,g=new Ie(new ys(.416,0),pd,Fn.length*60);g.frustumCulled=!1,g.instanceMatrix.setUsage(Yi),g.count=0,n.add(g);let m=new ve,S=new Map,_=-1,b=W(999,999,999);function v(d){l.pop(d,!1),d.riding&&u.unload(d),n.remove(d.root,d.shadow);let N=e.indexOf(d);if(N>=0&&e.splice(N,1),d.pair?.pair===d&&R(d.pair),wi(d),d.local){let q=S.get(d.d.gift)??[];if(S.set(d.d.gift,q),q.length<20){q.push(d);return}}d.shadow.geometry.dispose(),d.d.gift==="\u5FA1\u6C34"&&d.magic.children[0].material.dispose()}function M(d){wi(d);let N=d.local;d.sign=N.sign,d.floor=!0,d.safe=N.center,d.p.copy(N.spawns[d.slot]),d.facing=Se()*1.8-.9,d.delay=.15+Se()*.85,d.task="\u73A9\u800D",d.visitPoint=null,d.distant=!1,d.cool=0,d.springTime=0,d.squish=0,d.root.visible=!0,d.pokes=[],d.body.rotation.y=d.facing,d.root.rotation.z=d.sign<0?ei:0}function A(d,N){var ot,ct;let q=d.group,$=(ot=At.residents)[ct=q.id]??(ot[ct]=[]),st=$[N]??($[N]=fd(N+q.id.length)),tt=S.get(st.gift)?.pop()||Uc(n,x,st,N);return tt.d=st,tt.i=N,tt.local=q,tt.slot=N,tt.root.parent||(n.add(tt.root,tt.shadow),Nc(tt)),M(tt),e.push(tt),tt}function k(d,N){for(;d.members.length>N;)v(d.members.pop());for(;d.members.length<N;)d.members.push(A(d,d.members.length))}for(let d of Xm){let N={...d,spawns:[]},q=!!qt[N.id].remote,$={group:N,members:[],next:0,offset:Se()*y,remote:q,active:!q};r.push($);for(let st=0;st<60;st++){let tt=N.center.clone();if(q||N.id==="cave"){let ot=Math.floor(st/6),ct=st*y/6+.15*ot,[bt,kt]=[[-.52,.31],[.48,.43],[.11,-.36],[-.38,-.43],[.05,.03],[.64,-.34],[-.09,.71],[-.75,-.11],[.29,-.68],[.74,.12]][ot],Rt=Math.min(1.23,N.r*.205);tt.x+=bt*N.r+Math.cos(ct)*Rt,tt.z+=kt*N.r+Math.sin(ct)*Rt,N.id==="town"&&(tt.x+=bt*3,tt.z=N.center.z+kt*4.5+Math.sin(ct)*1.07),N.id==="pool"&&(tt.z+=.9),N.id==="bamboo"&&tt.distanceTo(N.center)>6.2&&tt.lerp(N.center,.28)}else{let ot=y*st/Math.max(3,d.count);tt.x+=Math.sin(ot)*N.r*.65,tt.z+=Math.cos(ot)*N.r*.65}N.spawns.push(tt)}}function w(d){for(ie(N=>{d&&(N.settings.population=d),vw(N)},{silent:!0});f>At.settings.population;)v(e[--f]);for(;f<At.settings.population;)e.splice(f,0,Uc(n,x,At.blobs[f],f)),f++;for(let N of r)N.remote&&(N.group.count=f),k(N,N.active?N.group.count:0);_=-1}w();function E(d,N,q,$){if(!(d.distanceToSquared(b)>.25)&&q-_<($?.22:.13))return;b.copy(d),_=q,g.count=0;let tt=null,ot=1/0;for(let ct of r){if(!ct.remote)continue;let bt=ct.group.center.distanceToSquared(d);bt<ot&&(tt=ct,ot=bt)}for(let ct of r){let{group:bt}=ct,kt=bt.center.distanceToSquared(d),Rt=ct.members.some(Tt=>Tt.mode==="player"||Tt===N?.host||Tt.mode==="bubble"||Tt.riding||Tt.visitPoint&&Tt.p.distanceToSquared(d)<28**2),wt=ct.remote?Rt||ct===tt&&ot<25**2||N?.local===bt||ct.members.some(Tt=>Tt.mode==="held"):Rt||kt<($?26:36)**2||N?.local===bt;if(ct.active!==wt&&(ct.active=wt,ct.remote&&k(ct,wt?bt.count:0),wt&&(ct.next=0)),!(!ct.remote||wt||kt>($?53:85)**2))for(let Tt=0;Tt<bt.count;Tt++){let Nt=bt.spawns[Tt],ce=q*2+ct.offset+Tt*1.63,Me=Tt%3===0?Math.max(0,Math.sin(ce*2))*.39:0;m.makeTranslation(Nt.x+.37*Math.sin(ce),Nt.y+.4+Me,Nt.z+.34*Math.cos(ce)),g.setMatrixAt(g.count++,m)}}g.instanceMatrix.needsUpdate=!0}function T(d,N,q,$){E(N||qt.tea.p,q,d,$);for(let st of r){let{members:tt,group:ot}=st;for(let bt of tt)bt.distant=!st.active&&bt.mode!=="player"&&bt.mode!=="held"&&bt.mode!=="air"&&bt!==q,bt.distant&&(bt.shadow.visible=!1),bt.visitPoint&&bt!==q&&bt.p.distanceToSquared(N||qt.tea.p)>28**2&&(bt.visitPoint=null),!bt.visitPoint&&bt.mode==="idle"&&!bt.hop&&bt.p.distanceTo(ot.center)>ot.r+1.1&&M(bt);if(!st.active||d<st.next)continue;let ct=!st.next;for(let bt=0;bt<tt.length;bt+=6){let kt=tt.slice(bt,bt+6).filter(wt=>!wt.visitPoint&&wt.mode==="idle"&&!wt.hop&&!wt.goal);if(kt.length<2)continue;if(st.remote&&!ct&&kt.length>=3&&Se()<.34){kt.forEach((wt,Tt)=>{wt.mode="wave",wt.task="\u63A5\u529B\u8E66",wt.delay=2.6+Tt*.14,wt.rest=wt.p.clone(),ts(wt,ot.center.clone().sub(wt.p))});continue}let Rt=kt.shift();if(kt.sort((wt,Tt)=>wt.p.distanceToSquared(Rt.p)-Tt.p.distanceToSquared(Rt.p)),Rt.p.distanceTo(kt[0].p)<2.6){let wt=ct?["\u53E0\u7F57\u6C49","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD","\u6324\u7740\u7761"][bt/6%4]:Ur(["\u53E0\u7F57\u6C49","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD","\u6324\u7740\u7761"]);et(Rt,kt.shift(),wt)}if(kt.length>1&&Se()<.62){let[wt,Tt]=kt;wt.p.distanceTo(Tt.p)<2.25&&et(wt,Tt,Ur(["\u53E0\u7F57\u6C49","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD"]))}}if(st.remote&&(ct||Se()<.45)){let bt=ot.spawns[Math.min(9,ot.count-1)].clone();V(bt.add(W(0,1.2,0)))}st.next=d+3.8+Se()*2}}function C(d,N=16760149,q=10){for(let $=0;$<q&&i.length<80;$++){let st=yn(n,Qs,Vi(N),d.x,d.y+.31,d.z,.055+Se()*.045);i.push({m:st,life:.55+Se()*.45,vel:W((Se()-.5)*4,Se()*3,(Se()-.5)*4)})}}function U(){l.dispose(),o.dispose(),a.dispose(),c.dispose(),u.dispose();for(let d of e)n.remove(d.root,d.shadow),d.shadow.geometry.dispose(),d.d.gift==="\u5FA1\u6C34"&&d.magic.children[0].material.dispose();for(let d of S.values())for(let N of d)N.shadow.geometry.dispose(),N.d.gift==="\u5FA1\u6C34"&&N.magic.children[0].material.dispose();n.remove(g),g.geometry.dispose(),g.dispose(),x.dispose();for(let d of s)n.remove(d.obj);for(let d of i)n.remove(d.m);for(let d of h)n.remove(d),d.dispose()}function R(d){d.pet||(wi(d),d.floor=!1,d.mode="air",d.task="\u843D\u4E0B")}function G(d){if(f>=60)return;let N=f;w(N+1);let q=e[N];return q.p.copy(d.p),q.sign=d.sign,R(q),q.vel.set(2,4*d.sign,.7),C(d.p),mi(),q}function J(d,N=7.8){d.floor&&(d.floor=!1,d.vel.y=N*d.sign,d.squish=-.19,d.task="\u8E66\u8DF3")}function B(d,N,q){for(let $=q;$>.9;$-=.35){let st=d.p.clone().addScaledVector(N,$),tt=ne(st,d.sign,1);if(!tt||Math.abs(tt.y-st.y)>=2.4)continue;st.y=tt.y;let ot=st.clone();if(Ve(ot,d.sign),ot.distanceToSquared(st)<1e-4)return st}return null}function K(d,N){let q=0,$=0;N&&(d.cool=.55,d.cast=.45,c.blast(d));for(let st of e)st===d||st.distant||st.sign!==d.sign||st.p.distanceTo(d.p)>4.2||st.mode!=="idle"&&!(N&&["air","wave","base","pair","follow"].includes(st.mode))||(R(st),st.vel.copy(st.p).sub(d.p).setY(0).multiplyScalar(N?.38:1.2),st.vel.y=(N?9:7)*d.sign,st.task="\u4E58\u98CE",q++);if(N)for(let st of s){let tt=st.obj.position;st.worry||st.riding||st.sign!==d.sign||tt.distanceTo(d.p)>5||(st.vel.copy(tt).sub(d.p).setY(0).normalize().multiplyScalar(6),st.vel.y=11*d.sign,st.cool=.85,$++)}return d.fly||J(d,10),{friends:q,balls:$}}function Q(d,N,q=!1){let $=d.d.gift;if(d.cool>0)return;if(q&&$==="\u5FA1\u6C34"&&!l.leap(d))return{blocked:!0};let st=$==="\u7F29\u5730"?B(d,N,q?6.5:4):null;if($==="\u7F29\u5730"&&!st)return{blocked:!0};d.cast=1.9,d.cool=2.6,C(d.p,Lc[$]),q&&cn();let tt;if($==="\u5FA1\u91D1")u.jump(d),q&&(d.cool=0);else if($==="\u5FA1\u6C34")q?(d.waterJumps++,d.cool=.32,d.cast=1.9,d.vel.y=10*d.sign,d.squish=-.18):d.vel.y=d.sign*5.1,d.floor=!1;else if($==="\u7F29\u5730"){if(q){d.cool=0,d.cast=.32;for(let ot=1;ot<6;ot++)C(d.p.clone().lerp(st,ot/6),Lc[$],2);tt={blocked:!1},he&&he.leader===d&&(he.warp=!0)}d.p.copy(st),d.floor=!0,d.vel.y=0,C(d.p,Lc[$])}else $==="\u5FA1\u98CE"?tt=K(d,q):$==="\u666E\u901A"?tt={friends:I(d.p,d,"\u56F4\u5708\u8E66")}:$==="\u9041\u5F71"&&q&&(d.shading=!0,d.cast=1/0,d.cool=0,d.kick=0);return q||(d.mode="air",d.task=Nr[$],d.floor=!1),tt}function I(d,N=null,q="\u56F4\u89C2"){let $=q==="\u56F4\u5708\u8E66",st=e.filter(tt=>tt!==N&&!tt.distant&&!tt.pet&&(!N||tt.sign===N.sign)&&(tt.mode==="idle"||$&&tt.mode==="base")&&!tt.hop&&Math.abs(tt.p.y-d.y)<.4&&tt.p.distanceTo(d)<8).sort((tt,ot)=>tt.p.distanceToSquared(d)-ot.p.distanceToSquared(d)).slice(0,7);return $&&he&&!he.distant&&(!N||he.sign===N.sign)&&Math.abs(he.p.y-d.y)<.4&&he.p.distanceTo(d)<8&&st.push(he),st.forEach((tt,ot)=>{let ct=2*ei*ot/st.length,bt=d.clone().add(W(1.47*Math.cos(ct),0,1.47*Math.sin(ct)));if(tt===he){he.circle={p:bt,watch:d.clone(),until:0,done:0};return}tt.mode==="base"&&wi(tt),tt.path=[],tt.goal=bt,tt.watch=d.clone(),tt.delay=ot*.085,tt.task=q}),st.length}function L(d,N,q=null){let $=qt[d].p,st=e.filter(tt=>!tt.local&&!tt.pet&&tt!==N&&tt.sign===1&&tt.mode!=="held").sort((tt,ot)=>tt.p.distanceToSquared(N.p)-ot.p.distanceToSquared(N.p)).slice(0,3);q&&q!==N&&!st.includes(q)&&(st[2]=q);for(let[tt,ot]of[N,...st].entries())wi(ot),ot.sign=1,ot.floor=!0,ot.safe=$,ot.cool=0,ot.p.copy($).add(W((tt%2-.5)*1.6,0,tt<2?.7:-.7)),ot.task="\u770B\u98CE\u666F",ot.delay=1+tt*.35,C(ot.p,16760686,7)}function z(){let d=Ur([qt.tea,qt.tree,qt.cave,qt.north]),N=e.filter(tt=>!tt.local&&tt.mode==="idle"&&!tt.hop&&tt.sign===1&&!tt.path.length).sort((tt,ot)=>tt.p.distanceToSquared(d.p)-ot.p.distanceToSquared(d.p)).slice(0,5);if(!N.length)return null;let q=js(N[0].p),$=Ur([qt.west,qt.gate,qt.tea,qt.well].filter(tt=>tt!==q)),st=0;for(let tt of N){if(tt.p.distanceTo(N[0].p)>5)continue;let ot=js(tt.p);wi(tt),tt.delay=st++*.58,tt.task="\u6392\u961F\u51FA\u6E38";let ct=ot;tt.path=[ot];for(let bt of xc(ot,$))tt.path.push(...Wu(ct,bt)),ct=bt}return N[0]}function V(d,N=1,q=!1){if(s.length>=4){let tt=s.shift();tt.riding&&u.unload(tt),n.remove(tt.obj)}let $=new Kt;n.add($),$.position.copy(d),yn($,dd,Vi(q?16772567:14435877),0,0,0,.326);let st=yn($,Dc,Vi(16766339),0,0,0,.33);st.scale.z=1.6,s.push({obj:$,sign:N,vel:W(.2,N*2,-.5),life:q?1.6:24,worry:q,cool:0})}function H(d){for(let N=s.length-1;N>=0;N--){let q=s[N],$=q.obj.position;if(q.riding)continue;q.life-=d,q.cool-=d,q.vel.y-=d*14*q.sign,$.addScaledVector(q.vel,d),q.obj.rotation.x+=d*q.vel.z*3,q.obj.rotation.z-=d*q.vel.x*3;let st=ne($,q.sign,.27);if(st&&($.y-st.y)*q.sign<.33&&($.y=st.y+.33*q.sign,q.vel.y=Math.abs(q.vel.y)*q.sign*.55,q.vel.x*=.96,q.vel.z*=.96),!q.worry&&q.cool<=0){let tt=e.filter(ot=>ot.sign===q.sign&&ot.p.distanceTo($)<5.2&&ot.mode==="idle"&&!ot.hop).sort((ot,ct)=>ot.p.distanceToSquared($)-ct.p.distanceToSquared($)).slice(0,4);for(let ot of tt){if(ot.p.distanceTo($)<.92){q.vel.copy($).sub(ot.p).normalize().multiplyScalar(3.8),q.vel.y=3*q.sign,q.cool=.55,C($,16557149,3);break}ot.goal=$.clone(),ot.path=[],ot.delay=0,ot.task="\u8FFD\u7EE3\u7403"}q.cool=Math.max(q.cool,.2)}(q.life<=0||$.y<-28)&&(q.worry&&(C($,14768422,32),Xs()),n.remove(q.obj),s.splice(N,1))}for(let N=i.length-1;N>=0;N--){let q=i[N];q.life-=d,q.vel.y-=d*5,q.m.position.addScaledVector(q.vel,d),q.m.scale.multiplyScalar(Math.exp(-d*1.6)),q.life<=0&&(n.remove(q.m),i.splice(N,1))}}function et(d,N,q){if(!N||d.sign!==N.sign)return;wi(d),wi(N);let $=q==="\u6324\u7740\u7761"?5.5:3.4;d.mode="pair",N.mode="base",d.pair=N,N.pair=d,d.delay=N.delay=$,d.task=N.task=q,d.origin=d.p.clone(),N.rest=N.p.clone(),ts(N,d.p.clone().sub(N.p)),ts(d,N.p.clone().sub(d.p))}et(e[1],e[0],"\u53E0\u7F57\u6C49");function vt(d,N,q){let $=d.pair;if(!$||$.pair!==d||d.delay<=0){R(d),d.squish=.34;return}let st=Xt((3.4-d.delay)*1.8,0,1),tt=Math.sin(st*ei);if(d.mode==="base"){d.task==="\u4E00\u8D77\u8E66"&&(d.p.y=d.rest.y+d.sign*Math.abs(Math.sin(N*5))*.52);return}if(d.task==="\u53E0\u7F57\u6C49")d.p.copy(d.origin).lerp($.p,st),d.p.y+=d.sign*(tt*.7+st*(.78+.034*Math.sin(N*5))),d.p.x+=.076*Math.sin(N*5.2);else if(d.task==="\u6324\u7740\u7761")d.p.lerp($.p.clone().add(W(.69,0,.08)),1-Math.exp(-q*4));else if(d.task==="\u7ED5\u5708\u8FFD"){let ot=N*2.8,ct=$.p.clone().add(W(Math.sin(ot),0,Math.cos(ot))),bt=ne(ct,d.sign);bt&&Math.abs(bt.y-$.p.y)<.25&&d.p.lerp(ct,1-Math.exp(-q*9)),ts($,d.p.clone().sub($.p)),ts(d,$.p.clone().sub(d.p))}else d.p.y=d.origin.y+d.sign*Math.abs(Math.sin(N*5-.8))*.55}function _t(d){let{active:N,social:q,curious:$}=d.d.personality;if(!d.path.length&&!d.goal){let Rt=(d.local?r.find(Tt=>Tt.group===d.local).members:e).filter(Tt=>Tt!==d&&!Tt.distant&&Tt.sign===d.sign&&Tt.mode==="idle"&&!Tt.hop&&!Tt.path.length&&!Tt.goal&&Math.abs(Tt.p.y-d.p.y)<.12&&Tt.p.distanceToSquared(d.p)<4.8);if(Rt.length&&Se()<.27+.48*q){et(d,Ur(Rt),Ur(["\u53E0\u7F57\u6C49","\u6324\u7740\u7761","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD"]));return}if(Se()<.12&&d.d.gift!=="\u666E\u901A"&&d.cool<=0){Q(d,W(Math.sin(d.facing),0,Math.cos(d.facing)));return}if(Se()<.16*(1-N)){d.task="\u6253\u76F9",d.delay=3+Se()*6;return}let wt=js(d.p,d.sign);if(!d.local&&wt.links.length&&Se()<.21+.24*$){let Tt=wt.links.filter(Me=>Me!==d.from||wt.links.length===1),Nt=wt.links.filter(Me=>!Me.remote),ce=Ur(!wt.remote&&Nt.length&&Se()<.9?Nt:Tt);d.from=wt,d.p.distanceTo(wt.p)>.05&&d.path.push(wt),d.path.push(...Wu(wt,ce)),d.task="\u51FA\u95E8\u73A9"}}let st=d.path[0],tt=st?.p.clone()||d.goal?.clone();if(!tt){let Rt=Se()*ei*2;if(tt=d.p.clone().add(W(Math.cos(Rt),0,Math.sin(Rt)).multiplyScalar(.6+Se()*1.12)),d.local&&!d.visitPoint&&qt[d.local.id].remote){let wt=d.local.spawns[d.slot];tt.distanceToSquared(wt)>2.6**2&&tt.lerp(wt,.48)}d.task="\u95F2\u901B"}let ot=d.visitPoint||d.local?.center;ot&&tt.distanceTo(ot)>(d.visitPoint?3:d.local.r)&&(tt.copy(ot),d.goal=null,d.watch=null,d.path.length=0);let ct=d.p.distanceTo(tt),bt=1.17+N*.48,kt=st&&Math.abs(tt.y-d.p.y)>1.2&&Math.hypot(tt.x-d.p.x,tt.z-d.p.z)<.15;if(!kt&&ct>bt&&tt.lerpVectors(d.p,tt,bt/ct),!st){let Rt=ne(tt,d.sign,.45);if(!Rt||Math.abs(Rt.y-d.p.y)>.56){d.goal=null,d.delay=.35,d.path=d.local?[]:[js(d.p,d.sign)];return}tt.y=Rt.y,Ve(tt,d.sign)}if(!st&&!d.goal)for(let Rt of e){if(Rt===d||Rt.sign!==d.sign)continue;let wt=tt.distanceTo(Rt.p);if(wt>.001&&wt<.74){let Tt=tt.clone().sub(Rt.p).setY(0).normalize().multiplyScalar(.74-wt),Nt=tt.clone().add(Tt),ce=ne(Nt,d.sign,.1);ce&&Math.abs(ce.y-tt.y)<.12&&tt.copy(Nt)}}if(st&&tt.distanceTo(st.p)<.1&&d.path.shift(),st&&!kt){let Rt=ne(tt,d.sign,.29);if(!Rt||Math.abs(Rt.y-tt.y)>.45){R(d);return}tt.y=Rt.y}ct<=bt&&(d.goal=null),ts(d,tt.clone().sub(d.p)),d.hop={p:d.p.clone(),target:tt,elapsed:0,duration:kt?1.15:.38+Math.min(ct,bt)*.092,lift:kt},kt&&(d.task="\u4E58\u98CE")}function Mt(d,N){if(d.hop){let q=d.hop;q.elapsed+=N;let $=Xt(q.elapsed/q.duration,0,1);d.p.lerpVectors(q.p,q.target,$),d.p.y+=Math.sin(ei*$)*(q.lift?.08:.37)*d.sign,$>=1&&(d.hop=null,d.squish=.31,!d.path.length&&d.task==="\u6392\u961F\u51FA\u6E38"&&(d.task="\u6B47\u811A"),d.delay=d.goal||d.path.length?.07:.42+Se()*1.7,!d.goal&&d.watch&&(ts(d,d.watch.sub(d.p)),d.watch=null,d.delay=3,d.task==="\u56F4\u5708\u8E66"&&(d.mode="wave",d.rest=d.p.clone(),d.delay=2.6)))}else d.delay<=0&&_t(d)}function Ct(d,N){let q=d.p.clone(),$=d.d.gift==="\u5FA1\u6C34"&&!d.boat,st=Ft+(d.boat?.27:$?.11:-.26),tt=d.boat?0:d.dive||0,ot=d.d.gift==="\u5FA1\u6C34"?13:7;d.vel.y=tt*ot*In(d),d.p.addScaledVector(d.vel,N),d.boat?d.p.y=st:!tt&&d.p.y>Ft-.75&&(d.p.y+=(st-d.p.y)*(1-Math.exp(-N*8))),d.p.y=Math.min(st,d.p.y),d.p.x=Xt(d.p.x,2-Fe,Fe-2),d.p.z=Xt(d.p.z,2-Be,Be-2);let ct=Xe(d.p.x,d.p.z);if($&&tt>0&&d.flowing&&q.y<Ft-.12&&d.p.y>=Ft-.12){d.swim=!1,d.p.y=Math.max(Ft+.14,ct),d.vel.y=13,d.cast=1.2,d.waterJumps=0,d.jet=.42,d.jetDir=d.vel.clone().setY(0).normalize(),C(d.p,10089469,14);return}let kt=d.p.y>Ft-.85?Ft+1.85:d.p.y+1.3,Rt=ne(d.p,1,kt-d.p.y),wt=Math.max(Rt?.y??ct,ct);if(wt>kt&&(d.p.x=q.x,d.p.z=q.z,wt=Xe(q.x,q.z)),wt>=Ft-.38){d.p.y=wt,d.floor=!0,d.swim=d.boat=!1,d.vel.y=0;return}d.p.y=Math.max(d.p.y,wt+.05),d.floor=!1,d.waterJumps=0}function Lt(d,N){if(d.host||l.move(d,N))return;if(d.crossing){Tc(d,N);return}if(u.move(d,N)||d.aiming&&d.d.gift==="\u7F29\u5730")return;d.aiming&&(d.vel.x=d.vel.z=0),d.swim&&(d.fly||d.p.y>Ft+.5||d.floor&&d.p.y>Ft-.38)&&(d.swim=d.boat=!1);let q=d.mode==="player"||d.mode==="follow";if(q&&d.swim&&d.sign>0&&!d.fly&&!(d.vel.y>7&&d.d.gift==="\u5FA1\u6C34"&&d.waterJumps)){let tt=Math.max(1,Math.ceil(Math.hypot(d.vel.x,d.vel.z)*N/.35));for(let ot=0;ot<tt&&d.swim;ot++)Ct(d,N/tt);return}d.swim=d.boat=!1;let $=d.floor&&d.p.y<Ft+5?.08:.18,st=q&&(d.shading||d.floor&&!d.fly||(d.fly||d.waterJumps)&&d.vel.lengthSq()>400)?Math.max(1,Math.ceil(Math.hypot(d.vel.x,d.vel.z)*N/$)):1;for(let tt=0;tt<st;tt++){if(d.shading&&Im(d,N/st,!d.pet)){d.pet&&Ve(d.p,d.sign);continue}if(Dt(d,N/st),d.swim)break}}function Dt(d,N){let q=d.sign,$=d.p.y,st=d.d.gift==="\u5FA1\u6C34"&&d.cast>0;d.fly||(d.vel.y-=N*q*(st?d.mode==="player"?11.5:3.3:19)),d.kick>0&&(d.kick-=N),d.p.addScaledVector(d.vel,N),(d.fly||d.waterJumps)&&d.mode==="player"&&(d.p.x=Xt(d.p.x,-Fe+1.1,Fe-1.1),d.p.z=Xt(d.p.z,-Be+1.1,Be-1.1)),d.p.y=Xt(d.p.y,-32,d.d.gift==="\u5FA1\u6C34"?105:52),Ve(d.p,q);let tt=q>0&&(d.mode==="player"||d.mode==="follow");tt&&(d.p.y=Math.max(d.p.y,Xe(d.p.x,d.p.z)));let ot=ne(d.p,q,Math.max(d.floor?.31:.14,($-d.p.y)*q+.08));if(tt&&!d.fly&&(!d.floor||ot?.s.wild)&&d.p.y<=Ft-.1&&(!ot||ot.y<Ft-.38)&&d.vel.y<=0){d.swim=!0,d.floor=!1,d.vel.y=0,d.waterJumps=0,d.vel.x=d.vel.z=0,$>Ft-.1&&(C(d.p,10940392,9),Xs());return}ot&&(d.p.y-ot.y)*q<=(d.floor?.31:.115)&&d.vel.y*q<=0?(d.p.y=ot.y,d.jet=0,q>0&&ot.s.r&&(d.safe=ot.s.p),!d.floor&&d.vel.y*q<-3&&(d.squish=.52),d.vel.y=0,d.floor=!0,d.mode==="player"&&d.waterJumps&&(d.waterJumps=0,d.cast=d.cool=0,d.chainWater&&Q(d,null,!0)),d.mode==="air"&&!d.fly&&(d.mode="idle",d.vel.set(0,0,0),d.delay=.8,d.task="\u6B47\u811A")):d.floor=!1,(d.p.y<-29||q<0&&d.p.y>7||Math.abs(d.p.x)>Fe-1||Math.abs(d.p.z)>Be-1)&&(d.sign=d.local?.sign||1,d.p.copy(d.local?.center||d.safe||qt.tea.p),d.vel.set(0,0,0),d.fly=!1,d.cast=0,d.shading=!1,d.cling=d.glide=d.shadowDir=null,d.waterJumps=0,C(d.p),d.floor=!0)}function ft(d){if(d.shading||d.aiming||d.springTime>0||d.fly||!d.floor||d.sign<0||d.hop||!["idle","player"].includes(d.mode))return;let N=gc.find(q=>q.distanceToSquared(d.p)<.78);if(N){d.mode!=="player"&&(R(d),d.floor=!0,d.vel.set(-.9,0,-.45)),J(d,13.8),d.springTime=3.3,d.task="\u5F39\u83B2\u8D77\u8DF3",C(d.p,16557975,8),d.mode==="player"&&mi();for(let q of e)q===d||q.distant||q.mode!=="idle"||q.hop||q.path.length||q.goal||q.springTime>0||q.task==="\u770B\u70ED\u95F9"||q.p.distanceTo(N)>3.3||(ts(q,N.clone().sub(q.p)),q.delay=1,q.task="\u770B\u70ED\u95F9",Se()<.27&&!q.goal&&(q.goal=N.clone()))}}let he=null,zt=W(),X=W(),nt=W(),ut=W();function Z(d){return wi(d),d.pet=!0,d.mode="follow",d.task="\u966A\u7740",d.distant=!0,d.leader=null,d.circle=null,d.last=W(),d.ahead=W(0,0,1),d.side=1,d.walk=0,d.stuck=0,d.leadUp=0,d.wall=null,d.warp=!1,d.root.parent||n.add(d.root,d.shadow),e.includes(d)||e.push(d),he=d,d}function D(d,N,q,$){d.p.copy(q),d.sign=N.sign,d.last.copy(N.p),d.leadUp=N.vel.y*N.sign,d.stuck=0,d.vel.set(0,0,0),d.fly=$,d.floor=!1,d.warp=!1,d.glide=d.crossing=d.cling=d.shadowDir=null;let st=$?null:ne(d.p,d.sign,.3);st&&(d.p.y-st.y)*d.sign<.3&&(d.p.y=st.y,d.floor=!0),C(d.p,16094110,7),C(d.p,16767400,4)}function P(d,N,q){let $=d.leader;d.task="\u966A\u7740";let st=$.sign,tt=u.leaping($);nt.subVectors($.p,d.last);let ot=Math.hypot(nt.x,nt.z)/N,ct=$.vel.y*st-d.leadUp;d.leadUp=$.vel.y*$.sign,d.last.copy($.p);let bt=$.floor&&!$.fly&&!$.swim&&!$.crossing&&!$.cling&&!$.climbing&&!tt,kt=$.fly||$.cling||$.crossing||!!$.climbing||tt||!!(l.tide?.b===$&&l.tide.riding);if(!!$.shading!=!!d.shading&&($.shading?d.shading=!0:(wi(d),d.mode="follow")),d.shading){let Y=$.surge||!!$.crossing;Y&&!d.surge&&d.glide?.kind==="rim"&&(d.glide=d.shadowDir=null),d.surge=Y}d.wall=$.cling?$.cling.n:null,ot>.6&&d.ahead.set(nt.x,0,nt.z).normalize(),d.walk+=((ot>1?1:0)-d.walk)*(1-Math.exp(-N*7));let Rt=.12+d.walk*.75,wt=1/0,Tt=d.side;for(let Y of[d.side,-d.side,0]){ut.set(-d.ahead.z*st,0,d.ahead.x*st),zt.copy($.p).addScaledVector(ut,Y*(1.08-d.walk*.24)).addScaledVector(d.ahead,Y?-Rt:-1.14),Ve(zt,st);let O=Y===d.side?0:Y?.35:.8;if(bt){let pt=ne(zt,st,1.35);pt&&Math.abs(pt.y-$.p.y)<1.35?zt.y=pt.y:O+=5}for(let pt of e)pt===$||pt===d||pt.distant||pt.host||pt.pet||pt.p.distanceToSquared(zt)<.65&&(O+=1);if(O<wt&&(X.copy(zt),Tt=Y||d.side,wt=O),!O)break}d.side=Tt;let Nt=d.circle;if(Nt)if($.p.distanceToSquared(Nt.p)>9||Nt.until&&q>=Nt.until)d.circle=null;else if(X.copy(Nt.p),ts(d,Nt.watch.clone().sub(d.p)),!Nt.until)d.floor&&d.p.distanceToSquared(Nt.p)<.12&&(Nt.until=q+2.6);else{let Y=Math.min(2,Math.floor((1-(Nt.until-q)/2.6)*3+.03));Y>Nt.done&&d.floor&&(J(d,5.6),Nt.done=Y)}let ce=Math.hypot(X.x-d.p.x,X.z-d.p.z);if(d.warp||d.sign!==st||nt.length()>Math.max(2.2,40*N)&&!tt||X.distanceTo(d.p)>4){D(d,$,X,kt);return}if(d.stuck=ce>1.1?d.stuck+N:0,d.stuck>1.3){D(d,$,X,kt);return}let Me=Math.max(6,ot*1.6+5),se=nt.x/N,Pt=nt.z/N;ce>.02&&(se+=(X.x-d.p.x)*9,Pt+=(X.z-d.p.z)*9);let it=Math.hypot(se,Pt);it>Me&&(se*=Me/it,Pt*=Me/it),d.vel.x=se,d.vel.z=Pt,kt?(d.fly=!0,d.vel.y=Xt((X.y-d.p.y)*8+nt.y/N,-18,18)):(d.fly=!1,$.vel.y*st>3&&ct>3?(d.floor=!1,d.vel.y=$.vel.y,d.squish=-.19):bt&&d.floor&&(X.y-d.p.y)*st>.32&&ce<.8&&J(d,8)),ts(d,Math.hypot(se,Pt)>.4?d.vel:$.p.clone().sub(d.p))}let j=22;function at(d,N,q,$,st,tt=!1){T(N,st,q,tt),a.tick(q,d),c.update(d,q),l.update(d,N,q),N>j&&(z(),j=N+36+Se()*24);for(let ot of e)if(!ot.distant){if(ot.delay-=d*$,ot.cool-=d,ot.springTime-=d,ot.cast=Math.max(0,ot.cast-d),ot.mode==="idle")Mt(ot,d*$);else if(ot.mode==="pair"||ot.mode==="base")vt(ot,N,d);else if(ot.mode==="wave"){let ct=Xt(ot.delay/2.6,0,1);ot.p.y=ot.rest.y+Math.abs(Math.sin(ct*ei*3))*.86*ot.sign,ot.delay<=0&&(ot.mode="idle",ot.squish=.39,ot.task="\u6B47\u811A",ot.delay=.45)}else ot.mode==="follow"?(P(ot,d,N),ot.mode==="follow"&&Lt(ot,d)):(ot.mode==="player"||ot.mode==="air")&&Lt(ot,d);ft(ot),ww(ot,N,d,ot===q)}for(let ot of e)ot.host&&Lm(ot,e,d);o.update(q,d),u.update(q,N,d),H(d)}return{seal:a,wind:c,water:l,metal:u,highlight:o.highlight,blobs:e,towns:r,get total(){return f+r.reduce((d,N)=>d+N.group.count,0)},get family(){return f},items:s,effects:i,outing:z,dispose:U,syncEyes:p,visit:L,update:at,population:w,stop:wi,release:R,split:G,jump:J,cast:Q,call:I,toy:V,burst:C,adopt:Z}}function jm(n,t,e,i,s,r,o=!1){let a=new WebSocket(location.origin.replace(/^http/,"ws")+"/room/"+t),l=new Map,c=[],u=!1;return a.onopen=()=>a.send(JSON.stringify({id:n,create:e,explore:o})),a.onclose=()=>{u||r("\u623F\u95F4\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165")},a.onmessage=async f=>{if(u)return;let h=JSON.parse(f.data);if(h.error)return r(h.error);try{if(h.ids){c=h.ids,o=!!h.explore;for(let[p,x]of l)c.includes(p)||(l.delete(p),x.pc.close());for(let p of c)if(p!==n&&!l.has(p)){let x=new RTCPeerConnection({iceServers:location.hostname==="127.0.0.1"?[]:[{urls:"stun:stun.cloudflare.com:3478"}]}),y=S=>{a.readyState===1&&a.send(JSON.stringify({to:p,signal:S}))},g={pc:x,send:y,queue:[]};l.set(p,g),x.onicecandidate=S=>{S.candidate&&y({ice:S.candidate})};let m=S=>{g.ch=S,S.onopen=()=>!u&&i(c,o),S.onmessage=_=>{try{s(p,JSON.parse(_.data))}catch(b){console.warn(b)}},S.onclose=()=>!u&&i(c,o)};x.ondatachannel=S=>m(S.channel),c.indexOf(n)<c.indexOf(p)&&(m(x.createDataChannel("ink")),x.createOffer().then(S=>x.setLocalDescription(S)).then(()=>y({desc:x.localDescription})).catch(console.warn))}!u&&i(c,o)}else{let p=l.get(h.from);if(!p)return;let{pc:x}=p,{ice:y,desc:g}=h.signal;if(y&&(x.remoteDescription?await x.addIceCandidate(y):p.queue.push(y)),g){await x.setRemoteDescription(g);for(let m of p.queue.splice(0))await x.addIceCandidate(m);g.type==="offer"&&(await x.setLocalDescription(await x.createAnswer()),p.send({desc:x.localDescription}))}}}catch(p){console.warn(p),r("\u65E0\u6CD5\u76F4\u8FDE\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u66F4\u6362\u4E3B\u673A")}},{send(f,h){let p=JSON.stringify(f);for(let[x,{ch:y}]of l)(!h||x===h)&&y?.readyState==="open"&&y.bufferedAmount<12e4&&y.send(p)},ready:f=>f===n||l.get(f)?.ch?.readyState==="open",close(){u=!0,a.close();for(let f of l.values())f.pc.close()}}}var Vo=new Map,tr=[],Ss=0;function Bo(n,t,e){if(!Vo.has(n)){let s=t();e.scene.add(s),Vo.set(n,s)}let i=Vo.get(n);return i.visible=!0,i.userData.used=!0,i}var es=(n,t)=>new re({color:n,opacity:t,transparent:!0,depthWrite:!1,side:Pe});function ws(n,t,e,i,s,r=1.5){let o=Bo(t,()=>{let a=new Kt,l=new Wt(new Ui(1,.025,6,64),es(s,.95));l.rotation.x=Math.PI/2,a.add(l);let c=new Wt(new xs(1,1,1,48,1,r!==12),es(s,r===12?.12:.052));if(a.add(c),t.startsWith("gate")||r===12)for(let u=0;u<8;u++){let f=Math.PI*u/4;for(let h=0;h<3;h++){let p=.6+h*.085,x=new Wt(new On(.26,.02,.025),es(s,.84));x.rotation.y=f,x.position.set(Math.sin(f)*p,-.48,Math.cos(f)*p),a.add(x)}}return a},n);return o.position.copy(e),o.position.y+=.15+(r===12?0:r/2),o.scale.set(i,r,i),o.children[0].position.y=r===12?0:-.5,o.children.forEach(a=>a.material.color.set(s)),o.rotation.y=Ss*.18,o}function Sw(n,t,e){let i=Bo("guide"+t.id,()=>{let o=new Kt;for(let[a,l]of[[.045,.94],[.16,.22]])o.add(new Wt(new xs(a,a,1,10,1,!0),es("#ffe185",l)));return o},n),s=new lt(e.x,e.y+5.8,e.z),r=new lt(t.x,t.y+1.1,t.z);i.position.copy(s).lerp(r,.5),i.scale.y=s.distanceTo(r),i.quaternion.setFromUnitVectors(new lt(0,1,0),r.sub(s).normalize())}function Zm(){for(let[n,t]of Vo)t.userData.used||(t.removeFromParent(),t.userData.clone||t.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),Vo.delete(n))}function gd(n,t,e,i,s){for(let h of Vo.values())h.userData.used=!1;if(!t){Zm(),tr.length=0,document.getElementById("inkLabels")?.replaceChildren();return}t.pause||(Ss+=s);let r=[];function o(h,p,x){let y=new lt(h.x,h.y+1.6,h.z).project(n.camera);y.z>1||y.z<0||Math.abs(y.x)>1||Math.abs(y.y)>1||r.push([p,(y.x+1)*50,(1-y.y)*50,x])}for(let h of t.loot){let p=Oo[h.type],x=e.h===p.hunterOwned,y=Bo("loot"+h.uid,()=>{let m=new Kt,S=new Wt(new qn(.68),es(p.color,.97)),_=new Wt(new Ui(.94,.046,6,36),es(p.color,.86));_.rotation.x=.6,m.add(S,_);let b=new Wt(new Ui(1.38,.04,6,36),es(p.color,.9));return b.rotation.x=Math.PI/2,m.add(b),m},n);y.position.copy(h),y.rotation.y=Ss*1.8,y.children[0].position.y=y.children[1].position.y=1.2+.23*Math.sin(Ss*3),y.children[2].position.y=.12,y.children[2].material.color.set(x?"#52e5bb":"#ff7465");let g=Ht(e,h);if(g<42){let m=(x?"\u5DF1\u65B9 \xB7 ":"\u654C\u65B9 \xB7 ")+p.name,S=x?t.pulse?"\u51B7\u5374 "+t.pulse.toFixed(1)+" \u79D2":"\u4F7F\u7528 \xB7 "+p.hint:"\u78B0\u89E6\u6467\u6BC1";o({...h,y:h.y+1.1},g<15?m+" \xB7 "+S:m,x?"#a6ffdf":"#ffad9f")}}for(let h of Fi)Dr(t,h)&&ws(n,"gate"+h.id,h,5,"#eda949",.45);for(let h of t.jobs)(!e.h||h.special)&&ws(n,"job"+h.uid,h,4,"#2be1ca",4);if(!e.h||t.lead!=="\u9003\u8DD1\u65B9"||t.t>=5)for(let h of t.doors)ws(n,"exit"+h.id,h,t.radius,"#ffd165",12);for(let[h,p]of t.marks.entries())p.h===e.h&&ws(n,"mark"+h,p,1,"#ff8256",10);for(let h of t.ps){if(h.out)continue;e!==h&&(e.h===h.h||e.h&&h.reveal)&&o(h,h.name+" \xB7 "+Math.round(Ht(h,e))+"m",h.h===e.h?"#fff7c9":"#ff9588"),h.jump&&h.jump.time>0&&o(h.jump.to,"\u4F20\u9001\u5C06\u81F3","#ffe290"),h.aim&&h.h!==e.h&&o(h.aim,"\u77AC\u79FB\u843D\u70B9","#ffc98f");let p=_c[h.g],x=n.flock.blobs.find(y=>y.d.gift===Je[h.g]&&!y.pet);if(x&&e!==h){let y=Bo("p"+h.id+"-"+h.g,()=>Tw(x),n);(!y.userData.init||Ht(h,y.position)>6)&&(y.position.copy(h),y.userData.init=!0),y.position.lerp(h,1-Math.exp(-s*22)),y.rotation.y=Math.atan2(h.dir.x,h.dir.z),y.visible=e!==h||!n.eye}if(Js(h)){let y=t.doors.find(g=>g.id===h.exitDoor);y&&Sw(n,h,y)}if(h.exitDoor&&e.h===h.h){let y=ws(n,"timer"+h.id,h,.8,"#ffeab7",.08),g=Js(h)?(h.exit-Ms)/Zu:h.exit/Ms;y.children[0].geometry.setDrawRange(0,Math.ceil(384*g)*6)}if(h.seal&&ws(n,"seal"+h.id,h,1.25,"#452649",2.4),h.jump)for(let y of[h.jump.to,h.jump.from])ws(n,"cast"+h.id+y.id,y,5,"#ffde9a",6);if(h.aim&&e.h!==h.h&&ws(n,"aim"+h.id,h.aim,2,p,3),h.frozen&&ws(n,"ice"+h.id,h,1,"#88deff",2.1),h.h&&Ht(h,e)<65){let y=Bo("sphere"+h.id,()=>{let g=new Kt,m=new Wt(new je(1,36,20),es("#bd4534",.055));g.add(m);for(let S of[0,Math.PI/2]){let _=new Wt(new Ui(1,.005,5,84),es("#c34332",.7));_.rotation.x=S,g.add(_)}return g},n);y.visible=No(h),y.position.copy(h),y.position.y+=.42,y.scale.setScalar(Uo(h)),y.rotation.y=Ss*.38}!t.pause&&!h.immune&&t.effect!=="\u4E07\u58A8\u5F52\u5BC2"&&(!tr.length||!tr.some(y=>y.id===h.id&&Ss-y.t<.13))&&tr.push({id:h.id,x:h.x,y:h.y+.23,z:h.z,color:p,t:Ss,life:h.power?8:h.fast?6:h.still?5:4,w:h.power?1:h.fast?.6:Math.min(1,.18+(h.still||0)/32)})}for(;tr.length>1100;)tr.shift();let a=Bo("dots",()=>{let h=new Ie(new je(1,6,4),es("#ffffff",.42),1100);return h.frustumCulled=!1,h},n),l=0,c=new ve,u=new Gt;for(let h of tr){let p=1-(Ss-h.t)/h.life;if(p<=0)continue;let x=h.w*p*(1-Math.min(.4,Ht(e,h)/500))*(t.effect==="\u58A8\u6F6E\u6D8C\u52A8"?1.8:1);a.setMatrixAt(l,c.makeScale(x,x*.68,x).setPosition(h.x,h.y,h.z)),a.setColorAt(l++,u.set(h.color))}a.count=t.effect==="\u4E07\u58A8\u5F52\u5BC2"?0:l,a.instanceMatrix.needsUpdate=!0,l&&(a.instanceColor.needsUpdate=!0),Zm();let f=document.getElementById("inkLabels");if(f){for(;f.childElementCount>r.length;)f.lastChild.remove();r.forEach(([h,p,x,y],g)=>{let m=f.children[g]||f.appendChild(document.createElement("span"));m.textContent=h,Object.assign(m.style,{left:p+"%",top:x+"%",color:y})})}i&&xd(i,t,e,!0)}var Fo;function bw(n,t,e){if(!Fo){Fo=document.createElement("canvas"),Fo.width=306,Fo.height=246;let i=Fo.getContext("2d");for(let s=0;s<246;s++)for(let r=0;r<306;r++){let o=Xe(2*r-306,2*s-246);i.fillStyle=o<Ft?"#7dbdc4":o<Ft+2?"#f0dfac":o<0?"#a6cda4":o<14?"#779f80":"#eee7d5",i.fillRect(r,s,1,1)}}n.globalAlpha=.58,n.drawImage(Fo,t({x:-306}),e({z:-246}),t({x:306})-t({x:-306}),e({z:246})-e({z:-246})),n.globalAlpha=1}function xd(n,t,e,i){let s=n.getContext("2d");s.clearRect(0,0,n.width,n.height);let r=l=>i?180+(l.x-e.x)*2:450+l.x*1.46,o=l=>i?180+(l.z-e.z)*2:340+l.z*1.44;bw(s,r,o);let a=(l,c,u="",f=6)=>{s.fillStyle=c,s.beginPath(),s.arc(r(l),o(l),f,0,Math.PI*2),s.fill(),s.font="15px serif",i||s.fillText(u,r(l)+7,o(l)-6)};s.beginPath(),s.strokeStyle="#688f8344";for(let l of Object.values(qt))for(let c of l.links)s.moveTo(r(l.p),o(l.p)),s.lineTo(r(c.p),o(c.p));s.stroke();for(let l of Mi)a(l,"#647d72",i?"":l.name,4);for(let l of tr)if(t.effect!=="\u4E07\u58A8\u5F52\u5BC2"&&Ss-l.t<l.life){let c=Ht(l,e)>150,u=Ht(l,e)>50;a(c?{x:Math.round(l.x/60)*60,z:Math.round(l.z/60)*60}:l,l.color+(c?"04":u?"12":"70"),"",c?30:u?10:2)}for(let l of Fi)Dr(t,l)&&a(l,"#af5728","\u9635",9);for(let l of t.jobs)if(!e.h||l.special||t.t-l.born>=10){let c=e.h&&!l.special;a(c?{x:Math.round(l.x/50)*50,z:Math.round(l.z/50)*50}:l,c?"#00736344":"#007363",c?"\u4EFB\u52A1\u533A":l.title,c?32:9)}if(!e.h||t.lead!=="\u9003\u8DD1\u65B9"||t.t>=5)for(let l of t.doors)a(l,"#bf780f","\u64A4\u79BB",13);for(let l of t.loot){let c=Oo[l.type],u=e.h===c.hunterOwned;a(l,u?"#056952":"#a93325","",i?15:11),a(l,c.color,"",i?11:7),s.fillStyle="#152c2b",s.font=i?"bold 18px sans-serif":"bold 12px sans-serif",s.fillText(u?c.symbol:"\u6BC1",r(l)-(i?9:6),o(l)+(i?6:4))}if(i){s.lineWidth=2,s.strokeStyle="#36595688";for(let l of[80,148])s.beginPath(),s.arc(180,180,l,0,Math.PI*2),s.stroke();s.font="bold 23px serif",s.fillStyle="#163f39",s.fillText("\u5317",169,27),s.save(),s.translate(180,180),s.rotate(Math.atan2(e.dir.x,-e.dir.z)),s.beginPath(),s.moveTo(0,-30),s.lineTo(10,9),s.lineTo(0,3),s.lineTo(-10,9),s.closePath(),s.fillStyle="#104f83",s.strokeStyle="#ffffff",s.fill(),s.stroke(),s.restore()}else a(e,"#285d9e",e.name,8);for(let l of t.ps){if(l.out||l===e)continue;let c=!e.h&&l.h,u=e.h&&!l.h&&l.reveal;if(l.h===e.h||u||c&&i){let f=c?"#c53825":u?"#d77806":"#076755";if(!i)a(l,f,l.name,7);else{let h=r(l)-180,p=o(l)-180,x=Math.hypot(h,p);s.save(),s.translate(180,180),s.rotate(Math.atan2(h,-p)),s.translate(0,-Math.min(x,158)),s.fillStyle=f,s.strokeStyle="#fff9ed",s.lineWidth=3,s.beginPath(),x>158?(s.moveTo(0,-15),s.lineTo(13,10),s.lineTo(-13,10),s.closePath()):s.arc(0,0,c?12:9,0,Math.PI*2),s.fill(),s.stroke(),s.restore()}}l.h!==e.h&&l.aim&&a(l.aim,"#bd2e24","\u77AC\u79FB")}for(let l of t.marks)l.h===e.h&&a(l,"#782078",l.label)}function Tw(n){let t=Ew(n.body);t.userData.clone=!0,t.rotation.set(0,0,0),t.scale.setScalar(1);for(let e of n.eyes){let i=t.children[n.body.children.indexOf(e)];i.scale.y=1;for(let s of i.children)s.visible=!0}return t}function Ew(n){let t=[];n.traverse(e=>{t.push([e,e.userData]),e.userData={}});try{return n.clone()}finally{for(let[e,i]of t)e.userData=i}}var vn=n=>document.getElementById(n),un=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Vt=(n,t,e=!1)=>`<button data-do="${n}" class="${e?"chosen":""}">${t}</button>`,Go=(n,t)=>n.map(e=>`<option ${e===t?"selected":""}>${un(e)}</option>`).join(""),Jm=n=>Math.floor(Math.ceil(n)/60)+":"+String(Math.ceil(n)%60).padStart(2,"0"),Fa=n=>n.h?"\u6293\u6355\u8005":"\u9003\u8DD1\u8005",Ho=n=>({x:n.x,y:n.y,z:n.z}),Km={fps:60,q:"auto",safe:!0,volume:!0,bindings:{},hud:{}};function Qm(n){let t={...Km,...JSON.parse(localStorage.inkOptions||"{}")},e=()=>localStorage.inkOptions=JSON.stringify(t);Object.hasOwn(t.bindings,"v")&&(delete t.bindings.v,e()),document.body.insertAdjacentHTML("beforeend",'<div id="inkGame"><div id="inkLabels"></div><div id="board"></div><div id="screen"></div><div id="inkNotice"></div><canvas id="inkRadar" width="360" height="360" hidden></canvas></div>');let i=vn("inkGame"),s=vn("screen"),r=vn("board"),o=null,a="\u65C5\u4EBA",l=[a],c=a,u=a,f="",h="",p=null,x=1,y=!1,g={},m={},S=0,_="",b="",v=!0,M=!1,A=!1,k=0,w="",E={},T=!1,C=-1,U=-1,R,G=0,J=0,B=0,K=0,Q=0,I="",L=!1,z=()=>o?.ps.find(Y=>Y.id===a);function V(){let Y=z(),O=o?.ps.filter(pt=>!pt.out&&(!Y||Y.h===pt.h))||[];return Y&&!Y.out?Y:O[k%O.length]}let H=()=>o&&Bi(o)&&z()&&zi(z())&&!z().frozen&&!o.pause&&!Q;function et(Y){vn("inkNotice").textContent=Y,clearTimeout(R),R=setTimeout(()=>vn("inkNotice").textContent="",2700)}let vt=Y=>E[Y.key.toLowerCase()]||(t.bindings[Y.key.toLowerCase()]?"unbound":Y.key.toLowerCase());function _t(){E={};for(let[Y,O]of Object.entries(t.bindings))E[O]=Y}_t();let Mt=n.gameBridge({hz:()=>!o||o.phase==="\u7ED3\u7B97"?30:t.fps,pin:Y=>{let O=V();O&&(Y.p.copy(O),Y.vel.set(0,0,0))},frozen:()=>!H()||!!_,key:Y=>({z:"v",x:"c",c:"x",b:"g"})[vt(Y)]||vt(Y),blink:()=>Z("blink"),blockPointer(Y){return!o||!H()||_||T?!0:(Y.button===0&&Z("skill"),!1)},before(Y){let O=V();if(!O||((!Mt.actor||O.g!==U||I!==O.id)&&(Mt.select(Je[O.g],O),U=O.g,C=O.warp,I=O.id),!Mt.actor))return;O.warp!==C&&(Mt.warp(O),C=O.warp);let pt=Mt.actor;pt.pursuing=!!O.pursuing,H()||pt.p.copy(O),O.free&&(pt.cool=0),(O.frozen||O.seal)&&!L&&(Mt.stop(),Mt.flock.metal.reset(),L=!0),!O.frozen&&!O.seal&&(L=!1)},draw(Y){J++;let O=V();if(!(!o||!O||!Mt.actor)){if(o.phase==="\u5012\u6570"&&(Mt.view.dist=5.6+o.left*8),H()||Mt.actor.p.copy(O),O===z()&&H()&&!_&&O.warp===C){let pt=Mt.actor,Et=Mt.camera.getWorldDirection(new lt),It={...Ho(pt.p),dir:Ho(Et),fly:!!pt.fly,lotus:!!pt.waterJumps,dashing:!!Mt.flock.metal.moving,shade:!!pt.shading,aim:Mt.target?Ho(Mt.target):null,fast:!!(pt.fly||pt.flowing||Mt.keys.has("shift")),warp:C};u===a?Lt(O,It):performance.now()-G>42&&(p?.send({move:It},u),G=performance.now())}Ct(o,O),gd(Mt,o,O,v?vn("inkRadar"):null,Y)}}}),Ct=sm(Mt,et);Mt.home(),Mt.quality(t.q);function Lt(Y,O){!Y||!zi(Y)||Y.frozen||o.pause||!Bi(o)||O.warp!==Y.warp||![O.x,O.y,O.z,O.dir?.x,O.dir?.y,O.dir?.z].every(Number.isFinite)||Math.abs(O.x)>310||Math.abs(O.z)>250||Math.abs(O.y)>500||(Y.dashing&&!O.dashing&&(Y.lock=.5),Object.assign(Y,Ho(O),{dir:Ho(O.dir),fly:!!O.fly,lotus:!!O.lotus,dashing:!!O.dashing,shade:!!O.shade,aim:O.aim&&Ho(O.aim),fast:!!O.fast}))}function Dt(Y,O="paper"){s.innerHTML=Y?`<section class="${O}">${Y}</section>`:"",s.className=Y?"shown":"",Y&&Mt.unlock()}function ft(){Mt.home(),document.body.classList.remove("inkLive"),r.innerHTML="",vn("inkRadar").hidden=!0,Dt(`<i class="stamp">\u904A</i><small>\u5C71 \u6D77 \u540C \u904A\u3000\xB7\u3000\u58F9</small><h1>\u5FBD\u58A8\u8BA1\u5212</h1><p>\u4E00\u58A8\u5165\u5C71\u6CB3\u3000\u4E0E\u53CB\u9010\u4E91\u95F4</p>
  ${Vt("solo","\u5355\u4EBA\u6E38\u73A9")+Vt("create","\u521B\u5EFA\u623F\u95F4")+Vt("join","\u52A0\u5165\u623F\u95F4")+Vt("settings","\u6E38\u620F\u8BBE\u7F6E")+Vt("guide","\u64CD\u4F5C\u6307\u5357")}
  ${Vt("explore","\u8054\u673A\u81EA\u7531\u63A2\u7D22")}`,"scroll")}function he(){let Y=new URLSearchParams(location.search).get("room")||"",O=location.protocol==="file:";Dt(`<small>\u5C71 \u6D77 \u540C \u904A\u3000/\u30001\uFF5E9 \u4EBA</small><h2>\u8054\u673A\u81EA\u7531\u63A2\u7D22</h2>
   <p>\u5728\u6795\u6CB3\u9547\u76F8\u4F1A\uFF0C\u968F\u65F6\u6362\u5929\u8D4B\u3001\u4F20\u9001\u5230\u670B\u53CB\u8EAB\u8FB9\u3002\u6CA1\u6709\u6293\u6355\u548C\u5012\u8BA1\u65F6\uFF0C\u9014\u4E2D\u4E5F\u80FD\u52A0\u5165\u3002</p>
   ${O?'<p>\u8054\u673A\u9700\u8981\u623F\u95F4\u670D\u52A1\u3002\u8BF7\u6253\u5F00\u5171\u540C\u7684\u6E38\u620F\u7F51\u5740\uFF0C\u6216\u5728\u6E38\u620F\u7248\u76EE\u5F55\u8FD0\u884C <code>npm start</code> \u540E\u8FDB\u5165\u672C\u673A\u5927\u5385\u3002</p><a href="http://127.0.0.1:18475/?explore=1">\u6253\u5F00\u672C\u673A\u63A2\u7D22\u5927\u5385 \u2197</a>':`<label>\u6635\u79F0 <input id="nick" maxlength="12" value="${un(localStorage.inkNick||"")}" placeholder="\u7ED9\u81EA\u5DF1\u53D6\u4E2A\u540D\u5B57"></label>
   <label>\u623F\u95F4\u53F7 <input id="roomNumber" maxlength="6" inputmode="numeric" value="${un(Y)}" placeholder="\u52A0\u5165\u65F6\u586B\u516D\u4F4D\u6570\u5B57"></label>
   <footer>${Vt("tourCreate","\u521B\u5EFA\u63A2\u7D22\u623F\u95F4",!Y)+Vt("tourJoin","\u52A0\u5165\u63A2\u7D22\u623F\u95F4",!!Y)}</footer>`}
   <footer>${Vt("original","\u5355\u4EBA\u81EA\u7531\u63A2\u7D22")+Vt("back","\u8FD4\u56DE\u9996\u9875")}</footer>`)}function zt(Y){Dt(`<small>\u5FBD\u58A8\u8BA1\u5212\u3000/\u3000\u8054\u673A</small><h2>${Y==="create"?"\u521B\u5EFA":"\u52A0\u5165"}\u623F\u95F4</h2>
  <label>\u6635\u79F0 <input id="nick" maxlength="12" value="${un(localStorage.inkNick||"")}"></label>
  ${Y==="join"?'<label>\u623F\u95F4\u53F7 <input id="roomNumber" maxlength="6" value="'+un(new URLSearchParams(location.search).get("room")||"")+'"></label>':""}
  <p>\u4EC5\u4E0E\u719F\u4EBA\u5206\u4EAB \xB7 \u540C\u540D\u53EF\u6062\u590D\u79BB\u7EBF\u5E2D\u4F4D</p>${Vt("go"+Y,"\u8FDB\u5165\u5927\u5385",!0)+Vt("back","\u8FD4\u56DE")}`)}function X(){if(o)return;let Y=a===c;Dt(`<small>\u7B49 \u5F85 \u5927 \u5385\u3000/\u3000${h?"\u623F\u95F4 "+h:"\u672C\u5730\u79BB\u7EBF"}</small><h2>\u5C71\u6CB3\u76F8\u4F1A</h2>
   ${l.map(O=>`<div class="seat"><b>${un(O)}</b> ${O===c?"\u623F\u4E3B ":""}${u===O?"\u4E3B\u673A ":""}${O===f?"\u5907\u7528 ":""}${O!==a&&!p?.ready(O)?"\u8FDE\u63A5\u4E2D":m[O]?"\u5DF2\u51C6\u5907":"\u5F85\u51C6\u5907"} <span>${g[O]?"\u6293\u6355":"\u9003\u8DD1"}</span></div>`).join("")}
   ${Y?`<label>AI \u6293\u6355\u8005 <select id="bots">${Go(h?[0,1,2,3]:[1,2,3],x)}</select></label><label>\u96BE\u5EA6 <select id="level">${Go(["\u6B63\u5E38","\u56F0\u96BE"],y?"\u56F0\u96BE":"\u6B63\u5E38")}</select></label>
   ${h?'<label>\u6E38\u620F\u4E3B\u673A <select id="machine">'+Go(l,u)+'</select></label><label>\u5907\u7528\u4E3B\u673A <select id="spare">'+Go(["\u65E0",...l.filter(O=>O!==u)],f||"\u65E0")+"</select></label>":""}`:""}
   <footer>${h?Vt("invite","\u590D\u5236\u9080\u8BF7")+Vt("role","\u5207\u6362\u9635\u8425")+Vt("prepare",m[a]?"\u53D6\u6D88\u51C6\u5907":"\u51C6\u5907"):""}${Y?Vt("start","\u8FDB\u5165\u7EC3\u4E60",!0):""}${Vt("quit","\u79BB\u5F00")}</footer>`)}function nt(){p?.send({lobby:{host:u,backup:f,ai:x,hard:y,roles:g,ready:m}})}function ut(){o=vm(l.map(Y=>({name:Y,id:Y,h:!!g[Y]})),x,y),C=U=-1,_="",b="",I="",kt()}function Z(Y,O){o&&(u===a?ju(o,z(),Y,O):p?.send({cmd:Y,arg:O},u))}function D(Y){if(Y==="start"&&ut(),Y==="pause"&&o&&(o.pause=o.pause?0:o.bank),Y==="end"){if(o&&o.phase!=="\u7ED3\u7B97"&&(o.phase==="\u64A4\u79BB"||o.phase==="\u5E38\u89C4"&&o.t>=180)){o.phase="\u7ED3\u7B97",o.win="\u63D0\u524D\u7ED3\u675F",o.abort=!0,_="";return}o=null,p?.send({end:!0}),P()}}function P(){o=null,m={},_="",b="",C=U=-1,I="",Mt.stop(),Ct(null),gd(Mt,null),ft(),X()}function j(Y,O=!1){if(location.protocol==="file:")return et("\u8054\u673A\u9700\u542F\u52A8 npm start \u6216\u6253\u5F00\u5DF2\u90E8\u7F72\u7684\u6E38\u620F\u7F51\u5740");if(a=vn("nick").value.trim(),h=Y?String(Math.floor(1e5+Math.random()*9e5)):vn("roomNumber").value.trim(),a in Object.prototype||!/^[\p{L}\p{N}_-]{1,12}$/u.test(a)||!/^\d{6}$/.test(h))return et("\u8BF7\u586B\u5199\u6635\u79F0\u548C\u516D\u4F4D\u623F\u95F4\u53F7");localStorage.inkNick=a,u=c=a,l=[a],p?.close(),p=jm(a,h,Y,(pt,Et)=>{let It=u;if(l=pt,c=l[0],Et){u=c,u===a?(o=pm(l,o),kt()):o||Dt(`<h2>\u6B63\u5728\u524D\u5F80\u6795\u6CB3\u9547</h2><p>\u63A2\u7D22\u623F\u95F4 ${h} \xB7 \u6B63\u5728\u8FDE\u63A5 ${un(u)}</p>${Vt("quit","\u9000\u51FA\u623F\u95F4")}`);return}l.includes(u)||(u=f&&l.includes(f)?f:c,o&&It!==u&&!Q&&(Q=Date.now()+15e3,et("\u4E3B\u673A\u79BB\u7EBF\uFF0C\u7B49\u5F85 15 \u79D2\u540E\u63A5\u7BA1"))),u===f&&(f=""),a===c&&nt(),o||X()},(pt,Et)=>{if(pt===c&&Et.lobby&&({host:u,backup:f,ai:x,hard:y,roles:g,ready:m}=Et.lobby,o||X()),pt===u&&Et.state&&(o=Et.state,Q=0,kt()),pt===u&&Et.end&&P(),a===c&&["role","prepare"].includes(Et.action)&&!o&&(Et.action==="role"?g[pt]=!g[pt]:m[pt]=!m[pt],nt(),X()),a!==u||(pt===c&&Et.admin&&!$n(o)&&D(Et.admin),!o))return;let It=o.ps.find(Ot=>Ot.id===pt&&!Ot.ai);It&&Et.move&&Lt(It,Et.move),It&&Et.cmd&&ju(o,It,Et.cmd,Et.arg)},et,O)}function at(){_="settings";let Y={w:"\u524D\u8FDB",a:"\u5DE6\u8F6C",s:"\u540E\u9000",d:"\u53F3\u8F6C",q:"\u5929\u8D4B",r:"\u526F\u6280\u80FD",f:"\u8D77\u964D",b:"\u9644\u5F71\u6280\u80FD",e:"\u4EA4\u4E92",g:"\u6807\u8BB0",z:"\u89C6\u89D2",x:"\u4FEF\u77B0",c:"\u4E0B\u6F5C",m:"\u5730\u56FE",n:"\u5BFC\u822A",t:"\u8BF4\u660E"," ":"\u8DF3\u8DC3",shift:"\u52A0\u901F"};Dt(`<h2>\u6E38\u620F\u8BBE\u7F6E</h2><label>\u753B\u8D28 <select id="q">${Go(["\u6781\u7B80","\u6D41\u7545","\u5747\u8861","\u7CBE\u7F8E"],t.q==="low"?"\u6D41\u7545":t.q==="high"?"\u7CBE\u7F8E":"\u5747\u8861")}</select></label>
   <label>\u5E27\u7387 <select id="fps">${Go([30,45,60,90,120,240],t.fps)}</select></label>
   ${Vt("safe",t.safe?"\u6027\u80FD\u4FDD\u62A4 \xB7 \u5F00":"\u6027\u80FD\u4FDD\u62A4 \xB7 \u5173")+Vt("sound",t.volume?"\u58F0\u97F3 \xB7 \u5F00":"\u58F0\u97F3 \xB7 \u5173")}
   <p>\u70B9\u51FB\u64CD\u4F5C\u540E\u6309\u65B0\u952E\uFF0C\u91CD\u590D\u952E\u4F4D\u4F1A\u63D0\u793A\u51B2\u7A81\u3002</p>
   <div class="keyGrid">${Object.entries(Y).map(([O,pt])=>Vt("bind:"+O,pt+" "+(t.bindings[O]||O).toUpperCase(),w===O)).join("")}</div>
   <footer>${Vt("reset","\u91CD\u7F6E")+Vt("back","\u5B8C\u6210",!0)}</footer>`)}function d(){if(_="guide",$n(o))return Dt(`<h2>\u540C\u6E38\u6307\u5357</h2><p>W \u524D\u8FDB\uFF0CA / D \u8F6C\u5411\uFF0CS \u6389\u5934\uFF0C\u7A7A\u683C\u4E0A\u5347\uFF0CC \u4E0B\u6F5C\uFF0CShift \u52A0\u901F\u3002Z \u5207\u6362\u89C6\u89D2\uFF0CX \u4FEF\u77B0\uFF0CAlt \u91CA\u653E\u9F20\u6807\u3002</p>
  <p>\u6309 M \u6253\u5F00\u5C71\u6D77\u56FE\uFF0C\u70B9\u51FB\u5730\u70B9\u76F4\u63A5\u524D\u5F80\u3002\u70B9\u540C\u4F34\u65C1\u7684\u300C\u4F1A\u5408\u300D\u53EF\u4F20\u9001\u5230\u5BF9\u65B9\u8EAB\u8FB9\u3002\u6309 G \u62A5\u70B9\uFF0C\u957F\u6309\u9009\u62E9\u6807\u8BB0\u3002N \u5207\u6362\u53F8\u5357\uFF0CEsc \u6253\u5F00\u83DC\u5355\u3002</p>
  ${Je.map(Y=>"<p><b>"+Y+"</b>\u3000"+Si[Y]+"</p>").join("")}${Vt("back","\u8FD4\u56DE")}`);Dt(`<h2>\u5C71\u6D77\u884C\u65C5\u6307\u5357</h2><p>W \u524D\u8FDB\uFF0CA / D \u8F6C\u5411\uFF0CS \u6389\u5934\uFF0CTab \u5207\u6362\u64CD\u63A7\u65B9\u5F0F\u3002\u7A7A\u683C\u4E0A\u5347\uFF0CC \u4E0B\u6F5C\uFF0CShift \u52A0\u901F\uFF0CZ \u5207\u6362\u89C6\u89D2\uFF0CX \u4FEF\u77B0\u3002Alt \u91CA\u653E\u9F20\u6807\u3002</p>
 <p>\u9003\u8DD1\u8005\u9760\u8FD1\u9752\u8272\u4EFB\u52A1\u5149\u5708\uFF0C\u6309\u4F4F E\uFF0C\u7B26\u6587\u9898\u6309 1\uFF5E3\u3002\u505A\u4EFB\u52A1\u548C\u643A\u5B9D\u65F6\u90FD\u53EF\u4EE5\u4F7F\u7528\u5929\u8D4B\u3002\u7EA2\u8272\u7BAD\u5934\u6307\u5411\u6293\u6355\u8005\u3002\u6293\u6355\u8005\u81EA\u52A8\u6293\u53D6\u7403\u5185\u6700\u8FD1\u4E00\u4EBA\uFF0C\u5730\u9762\u534A\u5F84 ${Xu} \u7C73\uFF0C\u817E\u7A7A\u540E ${$u} \u7C73\u3002\u6210\u529F\u540E\u51B7\u5374 5 \u79D2\u3002\u4E09\u6B21\u88AB\u6355\u5373\u6DD8\u6C70\u3002</p>
 <p>\u78B0\u5230\u5DF1\u65B9\u9053\u5177\u81EA\u52A8\u4F7F\u7528\uFF0C\u78B0\u5230\u654C\u65B9\u9053\u5177\u81EA\u52A8\u6467\u6BC1\u3002\u5730\u56FE\u4E0A\u300C\u6BC1\u300D\u4EE3\u8868\u654C\u65B9\u9053\u5177\u3002\u6293\u6355\u65B9\u7684\u91D1\u8272\u300C\u773C\u300D\u663E\u9732\u9003\u8DD1\u8005 6 \u79D2\uFF0C\u7D2B\u8272\u300C\u9003\u300D\u5B9A\u4F4F\u9003\u8DD1\u65B9 2 \u79D2\u3002\u9003\u8DD1\u65B9\u7684\u78A7\u8272\u300C\u730E\u300D\u5B9A\u4F4F\u6293\u6355\u65B9 2 \u79D2\u3002</p><p>M \u4E16\u754C\u56FE\uFF0CN \u5207\u6362\u5C0F\u5730\u56FE\u548C\u53F8\u5357\uFF0CG \u6807\u8BB0\uFF0CT \u6280\u80FD\u8BF4\u660E\uFF0CEsc \u83DC\u5355\u3002\u6293\u6355\u8005\u8FFD\u5230 20 \u7C73\u5185\u4E14\u89C6\u7EBF\u65E0\u906E\u6321\u65F6\uFF0C\u5BF9\u65E0\u4FDD\u62A4\u7684\u76EE\u6807\u89E6\u53D1 1.2 \u500D\u79FB\u901F\u3002\u6700\u7EC8\u9636\u6BB5\u5728\u91D1\u8272\u64A4\u79BB\u533A\u5F00\u542F\u7075\u95E8 3 \u79D2\uFF0C\u63D0\u524D\u79BB\u5F00\u4FDD\u7559 70% \u8FDB\u5EA6\u3002\u91D1\u5149\u63A5\u5F15\u540E\u53EF\u79BB\u5F00\uFF0C\u8EB2\u8FC7\u8FFD\u6355 2 \u79D2\u5373\u53EF\u64A4\u79BB\u3002</p>
 ${Je.map(Y=>"<p><b>"+Y+"</b>\u3000"+Si[Y]+"</p>").join("")}${Vt("back","\u8FD4\u56DE")}`)}function N(){_=w="",o?(Dt(""),b="",kt()):ft()}function q(){if(_="menu",Mt.stop(),$n(o))return Dt(`<small>\u623F\u95F4 ${h} \xB7 ${o.ps.length} / 9 \u4EBA</small><h2>\u8054\u673A\u81EA\u7531\u63A2\u7D22</h2>
  ${Vt("back","\u7EE7\u7EED\u540C\u6E38",!0)+Vt("invite","\u590D\u5236\u9080\u8BF7")+Vt("settings","\u8BBE\u7F6E")+Vt("guide","\u6307\u5357")+Vt("quit","\u9000\u51FA\u623F\u95F4")}`);Dt(`<h2>\u5BF9\u5C40\u83DC\u5355</h2>${Vt("back","\u7EE7\u7EED",!0)+Vt("settings","\u8BBE\u7F6E")+Vt("guide","\u6307\u5357")+Vt("layout","\u79FB\u52A8\u9762\u677F")+(c===a?Vt("pause",o.pause?"\u6062\u590D":"\u6682\u505C")+Vt("end","\u7ED3\u675F\u672C\u5C40"):"")+Vt("quit","\u9000\u51FA\u623F\u95F4")}`)}function $(Y){a===c&&(u===a?D(Y):p.send({admin:Y},u))}function st(){_="map",Mt.stop(),Dt(`<h2>\u5C71\u6D77\u56FE\u3000<small>${Lr(o)?"\u70B9\u51FB\u5730\u70B9\u77AC\u79FB":"\u70B9\u51FB\u5730\u70B9\u6807\u8BB0 \xB7 \u7AD9\u5728\u9635\u5185\u53EF\u4F20\u9001"}</small></h2>
  <div class="worldMap"><canvas width="900" height="680" id="landMap"></canvas></div>
  ${Fi.map((Y,O)=>Dr(o,Y)?Vt("gate:"+O,Y.name):"").join("")}${Vt("back","\u8FD4\u56DE")}`,"paper atlasInk"),ct()}function tt(Y){return o.jobs.filter(O=>!Y.h||O.special||o.t-O.born>=10).map(O=>Y.h&&!O.special?{...O,x:Math.round(O.x/50)*50,z:Math.round(O.z/50)*50,title:"\u4EFB\u52A1\u533A\u57DF"}:O)}function ot(Y){return Y.h&&o.lead==="\u9003\u8DD1\u65B9"&&o.t<5?[]:o.doors}function ct(){let Y=vn("landMap"),O=V();!Y||!O||(xd(Y,o,O,!1),Y.onclick=pt=>{let Et={x:(pt.offsetX/Y.clientWidth*900-450)/1.46,z:(pt.offsetY/Y.clientHeight*680-340)/1.44},It=Mi.map((Ot,Qt)=>({i:Qt,d:Math.hypot(Et.x-Ot.x,Et.z-Ot.z)})).sort((Ot,Qt)=>Ot.d-Qt.d)[0].i;Lr(o)?Z("jump",It):Z("mark",{spot:It,kind:0}),N()})}function bt(Y){let O=o.ps.filter(Et=>Et.id!==a),pt=o.marks.at(-1);return`<div id="bar" class="hudbox">\u81EA\u7531\u63A2\u7D22\u3000${h} \xB7 ${o.ps.length}/9\u3000${Vt("invite","\u590D\u5236\u9080\u8BF7")}</div>
   <div id="party" class="hudbox">${un(Y.name)} \xB7 ${Je[Y.g]}\u3000${Vt("menu","\u2630")}<br>
   ${Vt("map","M \u5C71\u6D77\u56FE")+Vt("nav",v?"N \u53F8\u5357":"N \u5C0F\u5730\u56FE")+Vt("town","\u56DE\u6751")}
   ${O.map(Et=>`<div class="travelMate">${un(Et.name)} \xB7 ${Je[Et.g]}<br>${Math.round(Ht(Et,Y))} \u7C73\u3000${Vt("visit:"+Et.id,"\u4F1A\u5408")}</div>`).join("")}</div>
   <div id="callout">${pt?un(pt.id)+" \xB7 "+un(pt.label)+"\u3000"+Math.round(Ht(Y,pt))+" \u7C73":""}</div>
   <div id="actionsInk" class="hudbox">
   ${A?`<div class="tourTip">${Si[Je[Y.g]]}</div>`:""}
   ${Je.map((Et,It)=>Vt("gift:"+It,Et,It===Y.g)).join("")+Vt("help","T \u8BF4\u660E")}<br>
   Q \u5929\u8D4B\u3000E \u4EA4\u4E92\u3000G \u6807\u8BB0\u3000Esc \u83DC\u5355</div>`}function kt(){if(!o)return;let Y=z(),O=V(),pt=o.phase+"-"+(Y?.out||"")+"-"+!!o.pause,Et=b!==pt;if(Et&&(b=pt,_="",Mt.stop(),Dt(""),r.innerHTML="",Lr(o)||Rr(),o.phase==="\u5E38\u89C4"&&(Mt.view.dist=5.6)),_){_==="map"&&ct();return}if(document.body.classList.toggle("inkLive",Bi(o)),vn("inkRadar").hidden=!v||!Bi(o),vn("sinan").style.visibility=v?"hidden":"",o.pause)Et&&Dt('<h2>\u5BF9\u5C40\u6682\u505C</h2><p id="time"></p>'+(c===a?Vt("pause","\u7EE7\u7EED\u6E38\u620F"):""),"paper");else if(o.phase==="\u7ED3\u7B97"){if(Et){let It=rm(o),Ot=It.find(Qt=>Qt.id===a);Dt(`<small>\u5C71 \u6CB3 \u5F55\u3000 /\u3000${o.red} \xB7 ${o.green}</small><h2>${o.win}${o.abort||o.win==="\u5E73\u5C40"?"":"\u80DC"}</h2>
    ${Ot?om(Ot):""}
    ${It.map(Qt=>`<div class="seat">${un(Qt.name)} ${Qt.ai?"AI":""} \xB7 ${Fa(Qt)} \xB7 ${Je[Qt.g]}\u3000${Qt.style}\u578B ${Qt.out||""}<span>${!o.abort&&It.find(He=>He.h===Qt.h)===Qt?"MVP\u3000":""}${Qt.total} \u5206 \xB7 ${Qt.total>=85?"S":Qt.total>=70?"A":Qt.total>=55?"B":Qt.total>=40?"C":"D"}</span></div>`).join("")}
    ${c===a?Vt("again","\u8FD4\u56DE\u5927\u5385",!0):"\u7B49\u5F85\u623F\u4E3B\u8FD4\u56DE\u5927\u5385"}${Vt("quit","\u9000\u51FA")}`)}}else if(o.phase==="\u8EAB\u4EFD"&&Et)Dt("<small>\u672C \u5C40 \u8EAB \u4EFD</small><h1>"+(Y?Fa(Y):"\u89C2\u6218")+"</h1><p>"+(Y?.h?"\u5FAA\u58A8\u8FFD\u8E2A\uFF0C\u5C01\u5370\u9003\u8DD1\u8005":"\u5171\u8D74\u5C71\u6CB3\uFF0C\u5B8C\u6210\u4EFB\u52A1\u5E76\u64A4\u79BB")+"</p>","reveal "+(Y?.h?"red":""));else if(o.phase==="\u9635\u5BB9"&&Et)Dt("<h2>\u5C71\u6CB3\u5BF9\u9635</h2>"+o.ps.map(It=>'<div class="seat">'+un(It.name)+(It.ai?" \xB7 AI":"")+"<span>"+Fa(It)+" \xB7 "+Je[It.g]+"</span></div>").join(""));else if(o.phase==="\u5012\u6570")Dt("<h1>"+Math.ceil(o.left)+"</h1>","countdown");else if(o.phase==="\u9009\u89D2"){let It=o.ps.map(Ot=>Ot.ready+":"+Ot.g).join();(Et||s.dataset.hash!==It)&&(s.dataset.hash=It,Dt(`<small>\u9009\u62E9\u5929\u8D4B\u3000\xB7\u3000<span id="time"></span></small><h2>${Y?.ready?"\u5929\u8D4B\u5DF2\u9009 \xB7 \u7B49\u5F85\u961F\u53CB":o.retry?"\u5929\u8D4B\u51B2\u7A81 \xB7 \u8BF7\u91CD\u9009":"\u9009\u62E9\u4F60\u7684\u5929\u8D4B"}</h2>
    <div class="inkCards">${Je.map((Ot,Qt)=>`<button data-do="gift:${Qt}" class="${Qt===Y?.g?"chosen":""}"><i style="background:${_c[Qt]}">${Ot[1]}</i><b>${Ot}</b><p>${Si[Ot]}</p></button>`).join("")}</div>
    ${o.ps.filter(Ot=>Ot.h===Y?.h).map(Ot=>un(Ot.name)+" \xB7 "+(Ot.ready?Je[Ot.g]:"\u5F85\u9009")).join("\u3000")}`,"paper wideInk"))}else if(Bi(o)&&O){let It=tt(O),Ot=It.find(rt=>rt.owner===O.id)||It.find(rt=>rt.uid===S)||It.slice().sort((rt,mt)=>Ht(rt,O)-Ht(mt,O))[0],Qt=It.find(rt=>Ht(rt,O)<5),He=Js(O)?null:ot(O).slice().sort((rt,mt)=>Ht(rt,O)-Ht(mt,O))[0],we=He||Ot||o.ps.find(rt=>rt.h===O.h&&rt.seal),_n=we&&Math.round(Ht(O,we)),ai=we?Math.atan2(we.x-O.x,we.z-O.z)-Math.atan2(O.dir.x,O.dir.z):0,dr=o.phase==="\u7EC3\u4E60",ia=o.phase==="\u64A4\u79BB",fr=Math.min(...o.ps.filter(rt=>rt.h&&!rt.out).map(rt=>Ht(O,rt)));r.style.boxShadow=!O.h&&fr<30?"inset 0 0 "+(80-fr*2)+"px #75241caa":"";let sa=o.events.find(rt=>o.t<rt.t&&rt.t-o.t<=5),Xr=ia?[120,60].find(rt=>o.left>rt&&o.left-rt<=5):null,Qa=O.frozen?"\u5B9A\u8EAB "+O.frozen.toFixed(1)+" \u79D2":o.noticeTime?o.notice:dr&&o.practiceHit&&o.t-o.practiceHit.t<1.8?o.practiceHit.who+" \u6293\u5230 "+o.practiceHit.target:O.reveal?"\u5DF2\u88AB\u7167\u5F71 "+Math.ceil(O.reveal)+" \u79D2":O.alert?"\u4F60\u5DF2\u88AB\u6807\u8BB0":Xr?"\u4F20\u9001\u9635\u5373\u5C06\u5173\u95ED":o.locked?o.locked+"\u80DC\u5C40\u5DF2\u5B9A":o.effect||(sa&&o.phase==="\u5E38\u89C4"?sa.title+" \u5373\u5C06\u53D1\u751F":""),tl=o.jobs.find(rt=>rt.owner===a),el=rt=>(Math.ceil((rt-O.exit)*10-1e-8)/10).toFixed(1),nl=!ia||O.h?"":Js(O)?"\u91D1\u5149\u63A5\u5F15 \xB7 \u53EF\u79BB\u5F00\u3000"+el(vc)+" \u79D2":O.exitDoor?"\u5F00\u542F\u7075\u95E8\u3000"+el(Ms)+" \u79D2":"",oh=O.h?"\u963B\u6B62\u63A5\u5F15\u4E2D\u7684\u9003\u8DD1\u8005":Js(O)?"\u5DF2\u5F00\u95E8 \xB7 \u81EA\u7531\u79FB\u52A8\u8EB2\u907F\u8FFD\u6355":O.exitDoor?"\u63D0\u524D\u79BB\u5F00\u4FDD\u7559 70% \u8FDB\u5EA6":O.exit?"\u5DF2\u4FDD\u7559 "+O.exit.toFixed(1)+" \u79D2 \xB7 \u56DE\u5230\u4EFB\u4E00\u7075\u95E8\u7EE7\u7EED":"\u5165\u5708\u5F00\u95E8 3 \u79D2 \xB7 \u63A5\u5F15 2 \u79D2",F=$n(o)?bt(O):`<div id="bar" class="hudbox"><meter min="0" max="${o.limit}" value="${o.red}"></meter>\u3000${o.phase}\u3000${Jm(o.left)}\u3000<meter min="0" max="${o.target}" value="${o.green}"></meter></div>
    <div id="callout">${un(Qa)}${O.immune?"\u3000\u4FDD\u62A4 "+Math.ceil(O.immune)+"s":""}${O.jump?"\u3000\u4F20\u9001 "+Math.ceil(O.jump.time):""}${nl?"\u3000"+nl:""}</div>
    <div id="party" class="hudbox">${Fa(O)} \xB7 ${Je[O.g]}\u3000${Vt("guide","?")}${Vt("menu","\u2630")}<br>${o.ps.filter(rt=>rt.h===O.h).map(rt=>un(rt.name)+"\u3000"+(rt.out||(rt.seal?"\u5C01 "+Math.ceil(rt.seal):rt.away?"\u79BB\u7EBF":Je[rt.g]))).join("<br>")}<br>${Vt("map","M \u5C71\u6D77\u56FE")}${Vt("nav","N")}<br><small>${B} FPS\u3000${p?"\u8054\u673A":"\u672C\u5730"}</small></div>
    <div id="quests" class="hudbox">${dr?"\u7EC3\u4E60 \xB7 \u81EA\u7531\u63A2\u7D22<br>\u6309 M \u9009\u62E9\u7EC3\u4E60\u5730\u70B9":ia?"\u5DF2\u64A4\u79BB "+o.ps.filter(rt=>rt.out==="\u64A4\u79BB").length+" / "+o.n+" \u4EBA<p>"+oh+"</p>":(O.h?"\u60C5\u62A5":"\u4EFB\u52A1")+"\u3000"+Vt("more",M?"\u6536\u8D77":"\u5168\u90E8")}
    ${we?`<h3>${He?"\u64A4\u79BB \xB7 "+He.name:O.h?"\u4EFB\u52A1\u533A\u57DF":un(we.title||"\u6551\u63F4")}</h3><span class="bearing" style="transform:rotate(${-ai}rad)">\u2191</span> ${_n} m\u3000${O.h&&!He?"":un(we.name||"")}`:""}
    ${Ot&&!O.h?"<p>"+Ot.need+" \u4EBA \xB7 "+Ot.points+" \u5206 \xB7 "+Math.floor(Ot.progress*100)+"%<br>"+(Ot.owner?"\u62A4\u9001\u81F3\u7EC8\u70B9":Ot.cargo?"\u53D6\u5B9D \xB7 \u9001\u81F3 "+Ot.to.name:Ot.code?"\u6309\u6570\u5B57\u590D\u73B0\u58A8\u7EB9":Ot.kind===4?"\u9762\u5411\u5149\u5708\u4E2D\u5FC3\u6309\u4F4F E":Ot.route?"\u7B2C "+(Ot.stage+1)+" \u5904 \xB7 \u6309\u4F4F E":"\u9760\u8FD1\u540E\u6309\u4F4F E")+"</p>":""}
    ${M?It.map(rt=>Vt("track:"+rt.uid,(O.h?"\u533A\u57DF":rt.title)+" "+Math.round(Ht(O,rt))+"m",rt.uid===S)).join(""):""}
    ${tl?"<p>\u643A\u5B9D\u4E2D \xB7 \u5230\u8FBE\u7EC8\u70B9\u540E\u6309\u4F4F E \u4EA4\u4ED8</p>":""}
    ${A||dr?"<p>"+Si[Je[O.g]]+"</p>":""}${Vt("help","T \u6280\u80FD\u8BF4\u660E")}</div>
    <div id="actionsInk" class="hudbox">
    ${Y?.seal?"\u5C01\u5370\u4E2D "+Math.ceil(Y.seal)+"s\u3000\u6551\u63F4 "+Math.round(Y.rescue*100)+"%\u3000\u6309 "+Y.rune+" \u89E3\u58A8 "+Y.runes+"/"+(Y.hits===1?12:20):Y?.out||!Y?"\u89C2\u6218 \xB7 "+un(O.name)+" "+Vt("watch","\u4E0B\u4E00\u4F4D"):`
    ${dr?"<div>"+Je.map((rt,mt)=>Vt("gift:"+mt,rt,mt===Y.g)).join("")+Vt("rolePractice",Fa(Y)+" \u21C4")+Vt("free","\u51B7\u5374 "+(Y.free?"\u5173":"\u5F00"))+Vt("town","\u56DE\u6751")+Vt("finish",Y.ready?"\u5DF2\u51C6\u5907":"\u7EC3\u4E60\u5B8C\u6BD5",!0)+"</div>":""}
    ${Qt?.code&&!Y.h?"\u4F9D\u6B21\u6309 "+Qt.code.split("").join(" \xB7 ")+"\u3000\u5DF2\u5B8C\u6210 "+Math.round(Qt.code.length*Qt.progress):""}
    ${Y.pursuing?"\u8FFD\u9010 \xD7"+1.2+"\u3000":""}${Y.h?"\u81EA\u52A8\u6293\u6355 \xB7 "+Uo(Y)+" m\u3000"+(Y.cd?Math.ceil(Y.cd)+"s":No(Y)?"\u5C31\u7EEA":"\u6682\u505C"):"\u7EA2\u6807 \xB7 \u6293\u6355\u8005"}\u3000Q ${Je[O.g]} ${Y.g===2?"\u6C34\u73E0 12/12":""}\u3000E \u4EA4\u4E92\u3000G \u6807\u8BB0\u3000Esc \u83DC\u5355
    ${Fi.some(rt=>Ht(Y,rt)<6)?Vt("map",Y.gateCd?"\u4F20\u9001\u51B7\u5374 "+Math.ceil(Y.gateCd):"\u4F20\u9001\u9635"):""}`}</div>`,dt=document.createElement("template");dt.innerHTML=F;for(let rt of dt.content.children){let mt=vn(rt.id);mt?mt.innerHTML!==rt.innerHTML&&!mt.matches(":active")&&(mt.innerHTML=rt.innerHTML):r.append(rt.cloneNode(!0)),t.hud[rt.id]&&Object.assign(vn(rt.id).style,t.hud[rt.id])}}vn("time")&&(vn("time").textContent=Jm(o.pause||o.left))}function Rt(Y){let[O,pt]=Y.split(":"),Et=+pt;if(O==="explore"&&he(),(O==="tourCreate"||O==="tourJoin")&&j(O==="tourCreate",!0),O==="visit"&&Z("visit",pt),O==="original"&&(location.hash="original",location.reload()),O==="solo"&&(a=u=c="\u65C5\u4EBA",l=[a],h="",g={},X()),(O==="create"||O==="join")&&zt(O),(O==="gojoin"||O==="gocreate")&&j(O==="gocreate"),O==="guide"&&d(),O==="settings"&&at(),O==="safe"&&(t.safe=!t.safe,e(),at()),O==="sound"&&(t.volume=!t.volume,Lo(t.volume),e(),at()),O==="bind"&&(w=pt,at()),O==="reset"&&(t={...Km,bindings:{},hud:{}},e(),_t(),Mt.quality(t.q),at()),O==="layout"&&(N(),T=!0,et("\u62D6\u52A8\u9762\u677F \xB7 \u6EDA\u8F6E\u8C03\u6574\u5927\u5C0F \xB7 Shift \u6EDA\u8F6E\u8C03\u6574\u900F\u660E\u5EA6 \xB7 Esc \u5B8C\u6210")),O==="back"&&N(),O==="menu"&&q(),O==="quit"){p?.close(),location.replace(location.href.split("?")[0]),location.reload();return}if(O==="invite"){let It=location.origin+location.pathname+"?room="+h+($n(o)?"&explore=1":""),Ot=location.hostname==="127.0.0.1"?"\u5DF2\u590D\u5236\u672C\u673A\u94FE\u63A5\uFF0C\u4EC5\u9650\u8FD9\u53F0\u7535\u8111\u4F7F\u7528":"\u9080\u8BF7\u94FE\u63A5\u5DF2\u590D\u5236";navigator.clipboard?navigator.clipboard.writeText(It).then(()=>et(Ot)).catch(()=>prompt("\u9080\u8BF7\u94FE\u63A5",It)):prompt("\u9080\u8BF7\u94FE\u63A5",It)}if((O==="role"||O==="prepare")&&(a!==c?p.send({action:O},c):(O==="role"?g[a]=!g[a]:m[a]=!m[a],nt(),X())),O==="start"){if(l.length>9||!l.some(It=>!g[It])||!x&&!l.some(It=>g[It]))return et("\u9700 1\uFF5E9 \u4F4D\u771F\u4EBA\u4E14\u53CC\u65B9\u90FD\u6709\u4EBA");if(l.some(It=>It!==a&&(!p.ready(It)||!m[It])))return et("\u7B49\u5F85\u961F\u53CB\u8FDE\u63A5\u5E76\u51C6\u5907");$("start")}O==="end"&&confirm("\u786E\u5B9A\u63D0\u524D\u7ED3\u675F\u672C\u5C40\uFF1F")&&$("end"),O==="again"&&$("end"),O==="pause"&&(_="",$(O),b=""),O==="finish"&&Z("ready"),O==="gift"&&Z("choose",Et),O==="free"&&Z("free"),O==="rolePractice"&&Z("switch"),O==="town"&&Z("jump",Mi.findIndex(It=>It.id==="town")),O==="map"&&st(),O==="gate"&&(Z("jump",Lr(o)?Mi.indexOf(Fi[Et]):Et),N()),O==="track"&&(S=Et),O==="more"&&(M=!M),O==="help"&&(A=!A),O==="watch"&&k++,O==="nav"&&(v=!v,kt()),O==="mark"&&(Z("mark",{kind:Et}),N())}i.onclick=Y=>{let O=Y.target.closest("[data-do]");O&&!T&&Rt(O.dataset.do)},vn("sinan").onclick=vn("inkRadar").onclick=()=>Rt("nav"),i.onchange=Y=>{let O=Y.target,pt=O.value;O.id==="q"&&(t.q=["low","low","auto","high"][O.selectedIndex],Mt.quality(t.q)),O.id==="fps"&&(t.fps=+pt),O.id==="bots"&&(x=+pt),O.id==="level"&&(y=pt==="\u56F0\u96BE"),O.id==="machine"&&(u=pt,f===u&&(f=""),X()),O.id==="spare"&&(f=pt==="\u65E0"?"":pt),e(),h&&a===c&&!$n(o)&&nt()};let wt=null;r.onpointerdown=Y=>{let O=Y.target.closest(".hudbox");if(!T||!O)return;let pt=O.getBoundingClientRect();wt={el:O,x:Y.clientX-pt.left,y:Y.clientY-pt.top},r.setPointerCapture(Y.pointerId)},r.onpointermove=Y=>{if(!wt)return;let O=wt.el;Object.assign(O.style,{left:Y.clientX-wt.x+"px",top:Y.clientY-wt.y+"px",bottom:"auto",right:"auto",transform:"none"})},r.onpointerup=()=>{if(wt){let Y=wt.el;t.hud[Y.id]=Object.fromEntries(["left","top","right","bottom","transform","scale","opacity"].map(O=>[O,Y.style[O]])),e(),wt=null}},r.onwheel=Y=>{var Et,It;let O=Y.target.closest(".hudbox");if(!T||!O)return;let pt=Y.shiftKey?"opacity":"scale";O.style[pt]=Math.max(.4,Math.min(Y.shiftKey?1:1.6,(+O.style[pt]||1)-Math.sign(Y.deltaY)*.1)),((Et=t.hud)[It=O.id]??(Et[It]={}))[pt]=O.style[pt],e()};let Tt,Nt;function ce(Y){let O=Y.type==="keydown",pt=vt(Y),Et=()=>{Y.stopImmediatePropagation(),Y.preventDefault()};if(w&&O){Et();let Ot=Y.key.toLowerCase();if(pt!=="escape"){if("w a s d q r f b e g z x c m n t shift tab alt j h p o".split(" ").includes(pt)&&pt!==w||E[Ot]&&E[Ot]!==w)return et("\u6309\u952E\u51B2\u7A81");t.bindings[w]=Ot,e(),_t()}w="",at();return}if(!O&&o&&pt==="e"&&Z("use",!1),!O&&pt==="g"&&clearTimeout(Tt),O&&pt==="escape"&&o){if(Mt.target)return;if(Et(),T){T=!1;return}_?N():Bi(o)&&!o.pause&&q();return}if(!o||_||!Bi(o)||o.pause||T){Y.stopImmediatePropagation();return}let It=z();if(O&&!Y.repeat&&["m","n","t"].includes(pt)){Et(),Rt({m:"map",n:"nav",t:"help"}[pt]);return}if(!It||It.out){Et(),O&&pt==="tab"&&k++;return}if(It.seal){Et(),O&&!Y.repeat&&(pt==="g"&&Z("mark"),+pt&&Z("rune",+pt));return}if(["h","p","o","j","m","n","t"].includes(pt)){Et();return}if(pt==="v"||It.frozen||Q){Et();return}if(pt==="g"){if(Et(),Y.repeat)return;O?Tt=setTimeout(()=>{_="mark",Dt(Yu(o).map((Ot,Qt)=>Vt("mark:"+Qt,Ot)).join("")+Vt("back","\u8FD4\u56DE"))},350):Nt?(clearTimeout(Nt),Nt=0,Z("mark",{kind:1})):Nt=setTimeout(()=>{Nt=0,Z("mark",{kind:0})},230);return}!O||Y.repeat||(pt==="e"&&(Z("use",!0),o.jobs.some(Ot=>Ht(Ot,It)<5)&&Et()),"123".includes(pt)&&Z("glyph",+pt),["q","f","b","r"].includes(pt)&&Z("skill"))}for(let Y of["keydown","keyup"])window.addEventListener(Y,ce,!0);window.addEventListener("blur",()=>{Z("use",!1),clearTimeout(Tt)});let Me=performance.now(),se=0,Pt=0;setInterval(()=>{let Y=performance.now(),O=Math.min(.5,(Y-Me)/1e3);if(Me=Y,!(!o||Date.now()<Q)){if(Q=0,u===a){for(let pt of o.ps)pt.ai||(l.includes(pt.id)?pt.away=0:pt.away||(pt.away=Date.now()));for(let pt=O;pt>0;pt-=.05)ym(o,Math.min(.05,pt));p&&Y-se>54&&(se=Y,p.send({state:o}))}Y-Pt>100&&(Pt=Y,kt())}},25),setInterval(()=>{B=J,J=0,o&&Bi(o)&&t.safe&&!document.hidden&&(K=B<20?K+1:0,K===4&&Mt.quality("low"))},1e3),Lo(t.volume),ft();let it=new URLSearchParams(location.search);it.has("explore")?he():it.has("room")&&zt("join")}var Yt=n=>document.querySelector(n),Te=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),og=["\u5BFB\u5E38","\u8981\u4E8B","\u7D27\u8981"],zc=["\u65E5","\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D"],ag="today",bs={q:"",status:"all",project:"all",priority:"all",sort:"manual"},Oc="",Xo=!1,Ti=new Set,Ba="list",ir=null;function Sn(n,t={}){let e=Yt("#toast-zone"),i=document.createElement("div");i.className="toast",i.innerHTML=`<span class="seal-mini">${t.seal||"\u5370"}</span><span>${Te(n)}</span>`+(t.undo?'<button class="undo">\u64A4\u9500</button>':""),e.appendChild(i);let s=()=>{i.classList.add("out"),setTimeout(()=>i.remove(),320)};t.undo&&(i.querySelector(".undo").onclick=()=>{Gm(),s()}),setTimeout(s,t.undo?5200:2600)}function lg(n){if(!n.due)return"";let t=De(),e=Te(String(n.due).slice(5).replace("-","/"));if(n.done)return`<span class="chip">${e}</span>`;if(n.due<t)return`<span class="chip overdue">\u903E\u671F ${e}</span>`;if(n.due===t)return'<span class="chip due-today">\u4ECA\u65E5</span>';let i=new Date(n.due+"T00:00:00"),s=Math.round((i-new Date(t+"T00:00:00"))/864e5);return s===1?'<span class="chip">\u660E\u65E5</span>':s<7?`<span class="chip">\u5468${zc[i.getDay()]}</span>`:`<span class="chip">${e}</span>`}var tg=n=>n.subtasks.length?`${n.subtasks.filter(t=>t.done).length}/${n.subtasks.length}`:"";function ni(n){ag=n,document.querySelectorAll(".rail-item").forEach(t=>t.classList.toggle("active",t.dataset.view===n)),document.querySelectorAll(".view").forEach(t=>t.classList.toggle("active",t.id==="view-"+n)),qo(),Yt("#main").scrollTop=0}function qo(n=!1){let t=document.activeElement;!n&&t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName)&&t.closest("#main,#drawer")||{today:yd,tasks:bi,notes:vd,habits:Pw,stats:Lw}[ag]()}var eg=[["\u884C\u5230\u6C34\u7A77\u5904\uFF0C\u5750\u770B\u4E91\u8D77\u65F6\u3002","\u738B\u7EF4 \xB7 \u7EC8\u5357\u522B\u4E1A"],["\u4EBA\u95F2\u6842\u82B1\u843D\uFF0C\u591C\u9759\u6625\u5C71\u7A7A\u3002","\u738B\u7EF4 \xB7 \u9E1F\u9E23\u6DA7"],["\u91C7\u83CA\u4E1C\u7BF1\u4E0B\uFF0C\u60A0\u7136\u89C1\u5357\u5C71\u3002","\u9676\u6E0A\u660E \xB7 \u996E\u9152"],["\u5C0F\u821F\u4ECE\u6B64\u901D\uFF0C\u6C5F\u6D77\u5BC4\u4F59\u751F\u3002","\u82CF\u8F7C \xB7 \u4E34\u6C5F\u4ED9"],["\u665A\u6765\u5929\u6B32\u96EA\uFF0C\u80FD\u996E\u4E00\u676F\u65E0\u3002","\u767D\u5C45\u6613 \xB7 \u95EE\u5218\u5341\u4E5D"],["\u677E\u98CE\u5439\u89E3\u5E26\uFF0C\u5C71\u6708\u7167\u5F39\u7434\u3002","\u738B\u7EF4 \xB7 \u916C\u5F20\u5C11\u5E9C"],["\u63AC\u6C34\u6708\u5728\u624B\uFF0C\u5F04\u82B1\u9999\u6EE1\u8863\u3002","\u4E8E\u826F\u53F2 \xB7 \u6625\u5C71\u591C\u6708"]];function yd(){let n=De(),t=eg[Math.floor(Date.now()/864e5)%eg.length],e=At.tasks.filter(a=>!a.done&&(a.due===n||a.pinnedToday)).sort((a,l)=>l.priority-a.priority||a.order-l.order),i=At.tasks.filter(a=>a.done&&a.completedAt&&De(new Date(a.completedAt))===n).length,s=At.focus.sessions.filter(a=>a.endedAt>Date.now()-7*864e5).reduce((a,l)=>a+l.minutes,0),r=Math.max(0,...At.habits.map(za)),o=At.tasks.filter(a=>!a.done).sort((a,l)=>l.priority-a.priority).slice(0,12);Yt("#view-today").innerHTML=`
    <div class="view-head"><h2>\u4ECA\u65E5</h2><span class="sub">${n.replace(/-/g," / ")} \xB7 \u5468${zc[new Date().getDay()]}</span>
      <span class="spacer"></span><button class="btn small" data-act="goto-tasks">\u8BF8\u4E8B\u5168\u666F \u2192</button></div>
    <div class="brush-divider"></div>
    <div class="today-grid">
      <div class="today-col">
        <div class="card poem-card"><span class="vert">\u5FC3\u8FDC\u5730\u81EA\u504F</span>
          <div class="verse">${t[0]}</div><div class="src">\u2014\u2014 ${t[1]}</div></div>
        <div class="card focus-card">
          <div class="card-h" style="justify-content:center;padding-top:4px"><span class="dot"></span>\u4E13\u6CE8 \xB7 \u5706\u76F8</div>
          <div class="enso-wrap">
            <svg viewBox="0 0 190 190">
              <circle class="enso-track" cx="95" cy="95" r="82"/>
              <circle id="enso-prog" class="enso-prog" cx="95" cy="95" r="82" stroke-dasharray="515.2" stroke-dashoffset="515.2"/>
            </svg>
            <div class="enso-center"><div class="enso-time" id="enso-time">${String(oe.preset).padStart(2,"0")}:00</div>
              <div class="enso-state" id="enso-state">\u672A \u542F</div></div>
          </div>
          <div class="focus-presets">${[15,25,50].map(a=>`<button class="preset ${oe.preset===a?"active":""}" data-preset="${a}">${a} \u5206</button>`).join("")}</div>
          <div class="focus-controls">
            <button class="btn cinnabar" id="focus-toggle">${oe.running?"\u6682\u505C":oe.left<oe.total?"\u7EE7\u7EED":"\u5F00\u59CB\u4E13\u6CE8"}</button>
            <button class="btn ghost" id="focus-reset">\u91CD\u7F6E</button>
          </div>
          <select class="focus-task" id="focus-task">
            <option value="">\u4E0D\u7ED1\u5B9A\u4E8B\u9879</option>
            ${o.map(a=>`<option value="${a.id}" ${oe.taskId===a.id?"selected":""}>${Te(a.title)}</option>`).join("")}
          </select>
        </div>
        <div class="stat-row">
          <div class="stat-tile c1"><b>${i}</b><span>\u4ECA\u65E5\u5DF2\u6210</span></div>
          <div class="stat-tile c2"><b>${s}</b><span>\u672C\u5468\u4E13\u6CE8\xB7\u5206</span></div>
          <div class="stat-tile c3"><b>${r}</b><span>\u6700\u957F\u76F8\u7EED</span></div>
        </div>
      </div>
      <div class="today-col">
        <div class="card">
          <div class="card-h"><span class="dot"></span>\u4ECA\u65E5\u8981\u4E8B<span class="more">${e.length} \u4EF6</span></div>
          <div id="today-list">${e.length?e.map(cg).join(""):'<div class="empty"><span class="brush">\u95F2</span>\u4ECA\u65E5\u65E0\u4E8B\u6302\u5FC3\u5934\uFF0C\u53BB\u7075\u8D28\u7A7A\u95F4\u770B\u770B\u56E2\u5B50\u5427</div>'}</div>
          <div class="task-add"><input id="today-add" type="text" placeholder="\uFF0B \u843D\u7B14\u4E00\u4EF6\u4E8B\uFF0C\u56DE\u8F66\u5373\u6210\uFF08\u9ED8\u8BA4\u4ECA\u65E5\uFF09" maxlength="80"></div>
        </div>
        <div class="card">
          <div class="card-h"><span class="dot" style="background:var(--bamboo)"></span>\u4ECA\u65E5\u4FEE\u884C
            <button class="more" data-act="goto-habits">\u5168\u90E8 \u2192</button></div>
          <div style="padding:2px 18px 16px">
            ${At.habits.map(a=>{let l=!!a.checks[n];return`<div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px dashed rgba(201,194,174,.45)">
                <button class="habit-check ${l?"done":""}" data-habit="${a.id}" style="width:36px;height:36px;font-size:15px">${l?"\u6210":"\u4FEE"}</button>
                <span style="flex:1;font-size:14px;${l?"color:var(--ink-4)":""}">${Te(a.name)}</span>
                <span class="streak">${za(a)} \u5929</span></div>`}).join("")}
          </div>
        </div>
      </div>
    </div>`,Fc()}function cg(n){return`<div class="task-row ${n.done?"done":""}" data-id="${n.id}">
    ${Xo?`<input type="checkbox" class="bulk-check" data-bulk="${n.id}" ${Ti.has(n.id)?"checked":""}>`:""}
    <button class="task-check ${n.done?"done":""}" data-check="${n.id}" aria-label="\u5B8C\u6210">
      <svg viewBox="0 0 18 18"><path d="M3 9.5 L7 13.5 L15 4.5"/></svg></button>
    <div class="task-main" data-open="${n.id}">
      <span class="task-title">${Te(n.title)}</span>
      <div class="task-meta">
        <span class="pri-dot p${n.priority}" title="${og[n.priority]}"></span>
        <span class="chip proj">${Te(n.project)}</span>
        ${lg(n)}
        ${n.tags.map(t=>`<span class="chip tag">${Te(t)}</span>`).join("")}
        ${tg(n)?`<span class="chip">\u5B50\u4E8B ${tg(n)}</span>`:""}
      </div>
    </div>
    <div class="task-side">
      <button class="row-act" data-pin="${n.id}" title="${n.pinnedToday?"\u79FB\u51FA\u4ECA\u65E5":"\u9489\u5165\u4ECA\u65E5"}">${n.pinnedToday?"\u25C9":"\u25CB"}</button>
      <button class="row-act" data-del="${n.id}" title="\u5220\u9664">\u2715</button>
    </div>
  </div>`}function Cw(){let n=[...At.tasks],t=bs,e=De();if(t.q){let i=t.q.toLowerCase();n=n.filter(s=>(s.title+s.note+s.tags.join("")+s.project).toLowerCase().includes(i))}if(t.status==="open"&&(n=n.filter(i=>!i.done)),t.status==="done"&&(n=n.filter(i=>i.done)),t.project!=="all"&&(n=n.filter(i=>i.project===t.project)),t.priority==="high"&&(n=n.filter(i=>i.priority>=1)),t.priority==="top"&&(n=n.filter(i=>i.priority===2)),t.due==="week"){let i=De(new Date(Date.now()+6048e5));n=n.filter(s=>s.due&&s.due<=i)}return t.due==="today"&&(n=n.filter(i=>i.due===e)),t.sort==="due"?n.sort((i,s)=>(i.due||"9999").localeCompare(s.due||"9999")):t.sort==="priority"?n.sort((i,s)=>s.priority-i.priority):t.sort==="created"?n.sort((i,s)=>s.createdAt-i.createdAt):n.sort((i,s)=>i.order-s.order),n}function bi(){let n=Cw(),t=bs;Yt("#view-tasks").innerHTML=`
    <div class="view-head"><h2>\u8BF8\u4E8B</h2><span class="sub">${At.tasks.filter(e=>!e.done).length} \u4EF6\u672A\u4E86 \xB7 ${At.tasks.filter(e=>e.done).length} \u4EF6\u5DF2\u6210</span>
      <span class="spacer"></span>
      <button class="btn small ${Xo?"cinnabar":""}" data-act="bulk-toggle">${Xo?"\u9000\u51FA\u6279\u91CF":"\u6279\u91CF"}</button>
      <button class="btn small cinnabar" data-act="new-task">\uFF0B \u65B0\u5EFA</button></div>
    <div class="brush-divider"></div>
    <div class="toolbar">
      <div class="search"><svg viewBox="0 0 24 24" width="13" height="13"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <input id="task-q" type="text" placeholder="\u641C\u7D22\u8BF8\u4E8B\u2026" value="${Te(t.q)}"></div>
      <div class="seg">
        <button data-status="all" class="${t.status==="all"?"active":""}">\u5168\u90E8</button>
        <button data-status="open" class="${t.status==="open"?"active":""}">\u672A\u4E86</button>
        <button data-status="done" class="${t.status==="done"?"active":""}">\u5DF2\u6210</button>
      </div>
      <select class="filter" id="f-project"><option value="all">\u5168\u90E8\u9879\u76EE</option>
        ${At.projects.map(e=>`<option ${t.project===e?"selected":""}>${Te(e)}</option>`).join("")}</select>
      <select class="filter" id="f-priority">
        <option value="all" ${t.priority==="all"?"selected":""}>\u5168\u90E8\u8F7B\u91CD</option>
        <option value="high" ${t.priority==="high"?"selected":""}>\u8981\u4E8B\u4EE5\u4E0A</option>
        <option value="top" ${t.priority==="top"?"selected":""}>\u7D27\u8981</option></select>
      <select class="filter" id="f-sort">
        <option value="manual" ${t.sort==="manual"?"selected":""}>\u624B\u6392</option>
        <option value="due" ${t.sort==="due"?"selected":""}>\u6309\u622A\u6B62</option>
        <option value="priority" ${t.sort==="priority"?"selected":""}>\u6309\u8F7B\u91CD</option>
        <option value="created" ${t.sort==="created"?"selected":""}>\u6309\u65B0\u8FD1</option></select>
      <select class="filter" id="f-views">
        <option value="">\u5E38\u7528\u89C6\u56FE\u2026</option>
        ${At.savedViews.map(e=>`<option value="${e.id}">${Te(e.name)}</option>`).join("")}
        <option value="__save">\uFF0B \u4FDD\u5B58\u5F53\u524D\u7B5B\u9009</option></select>
      <div class="seg" style="margin-left:auto">
        <button data-vm="list" class="${Ba==="list"?"active":""}">\u5217\u8868</button>
        <button data-vm="kanban" class="${Ba==="kanban"?"active":""}">\u770B\u677F</button></div>
    </div>
    ${Xo&&Ti.size?`<div class="bulk-bar"><span>\u5DF2\u9009 ${Ti.size} \u4EF6</span>
      <button class="btn" data-bulk-act="done">\u6279\u91CF\u5B8C\u6210</button>
      <button class="btn danger" data-bulk-act="del">\u6279\u91CF\u5220\u9664</button>
      <button class="btn" data-bulk-act="clear" style="margin-left:auto">\u53D6\u6D88\u9009\u62E9</button></div>`:""}
    ${Ba==="list"?`
      <div class="card"><div id="task-list">
        ${n.length?n.map(cg).join(""):'<div class="empty"><span class="brush">\u7A7A</span>\u6B64\u5904\u65E0\u4E00\u4E8B\uFF0C\u843D\u7B14\u751F\u82B1</div>'}
      </div>
      <div class="task-add"><input id="task-add" type="text" placeholder="\uFF0B \u843D\u7B14\u4E00\u4EF6\u4E8B\uFF0C\u56DE\u8F66\u5373\u6210" maxlength="80"></div></div>`:Rw(n)}`,Ba==="list"?Uw(Yt("#task-list"),".task-row",e=>{ie(i=>e.forEach((s,r)=>{let o=i.tasks.find(a=>a.id===s);o&&(o.order=r)}))}):Nw()}function Rw(n){return`<div class="kanban">${[{key:"todo",name:"\u5F85\u529E",items:n.filter(e=>!e.done&&!e.pinnedToday)},{key:"doing",name:"\u5728\u505A",items:n.filter(e=>!e.done&&e.pinnedToday)},{key:"done",name:"\u5DF2\u6210",items:n.filter(e=>e.done)}].map(e=>`
    <div class="kan-col" data-col="${e.key}"><h4>${e.name} <b>${e.items.length}</b></h4>
      ${e.items.map(i=>`<div class="kan-card ${i.done?"done":""}" data-id="${i.id}">
        <div class="t">${Te(i.title)}</div>
        <div class="task-meta"><span class="pri-dot p${i.priority}"></span><span class="chip proj">${Te(i.project)}</span>${lg(i)}</div>
      </div>`).join("")||'<div class="empty" style="padding:18px 6px;font-size:11px">\u865A\u4F4D\u4EE5\u5F85</div>'}
    </div>`).join("")}</div>`}function vd(){let n=[...At.notes].sort((t,e)=>e.pinned-t.pinned||e.updatedAt-t.updatedAt);if(Oc){let t=Oc.toLowerCase();n=n.filter(e=>(e.title+e.body+e.tags.join("")).toLowerCase().includes(t))}Yt("#view-notes").innerHTML=`
    <div class="view-head"><h2>\u7B14\u58A8</h2><span class="sub">${At.notes.length} \u7BC7 \xB7 \u53CC\u94FE\u4EA4\u7EC7</span>
      <span class="spacer"></span><button class="btn small cinnabar" data-act="new-note">\uFF0B \u65B0\u7BC7</button></div>
    <div class="brush-divider"></div>
    <div class="toolbar"><div class="search" style="flex:0 1 300px">
      <svg viewBox="0 0 24 24" width="13" height="13"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      <input id="note-q" type="text" placeholder="\u5168\u6587\u641C\u7D22\u7B14\u58A8\u2026" value="${Te(Oc)}"></div></div>
    <div class="notes-grid">${n.map(t=>`
      <div class="note-card ${t.pinned?"pinned":""}" data-note="${t.id}">
        <h3>${Te(t.title)}</h3>
        <div class="excerpt">${Te(t.body.replace(/[#>*`\[\]-]/g,"").slice(0,120))}</div>
        <div class="foot">${t.tags.map(e=>`<span class="chip tag">${Te(e)}</span>`).join("")}
          <span class="date">${new Date(t.updatedAt).toLocaleDateString("zh-CN")}</span></div>
      </div>`).join("")||'<div class="empty" style="grid-column:1/-1"><span class="brush">\u767D</span>\u7EB8\u4E0A\u65E0\u4E00\u5B57\uFF0C\u9759\u5019\u7B2C\u4E00\u7B14</div>'}
    </div>`}function Pw(){let n=De();Yt("#view-habits").innerHTML=`
    <div class="view-head"><h2>\u4FEE\u884C</h2><span class="sub">\u65E5\u62F1\u4E00\u5352\uFF0C\u529F\u4E0D\u5510\u6350</span></div>
    <div class="brush-divider"></div>
    ${At.habits.map(t=>{let e=!!t.checks[n],i=[],s=new Date;s.setDate(s.getDate()-181);let r=(s.getDay()+6)%7;s.setDate(s.getDate()-r);for(let a=new Date(s);a<=new Date;a.setDate(a.getDate()+1))i.push(De(a));let o=Object.keys(t.checks).length;return`<div class="card habit-card">
        <div class="habit-head"><h3>${Te(t.name)}</h3><span class="streak">\u76F8\u7EED ${za(t)} \u5929</span>
          <span class="chip">\u7D2F\u8BA1 ${o} \u65E5</span>
          <button class="row-act" style="opacity:1" data-habit-edit="${t.id}" title="\u6539\u540D">\u270E</button>
          <button class="row-act" style="opacity:1" data-habit-del="${t.id}" title="\u5220\u9664">\u2715</button>
          <button class="habit-check ${e?"done":""}" data-habit="${t.id}">${e?"\u6210":"\u4FEE"}</button></div>
        <div class="heatmap">${i.map(a=>{let l=t.checks[a];return`<div class="hm-cell ${l?"l4":""} ${a===n?"today":""}" title="${a}${l?" \xB7 \u5DF2\u4FEE":""}"></div>`}).join("")}</div>
        <div class="hm-legend"><span>\u5C11</span><div class="hm-cell"></div><div class="hm-cell l1"></div><div class="hm-cell l3"></div><div class="hm-cell l4"></div><span>\u591A</span>
          <span style="margin-left:auto">\u8FD1\u534A\u5E74 \xB7 \u6BCF\u683C\u4E00\u65E5</span></div>
      </div>`}).join("")}
    <div class="card" style="padding:14px 18px;display:flex;gap:10px;align-items:center">
      <input id="habit-add" type="text" placeholder="\uFF0B \u7ACB\u4E00\u95E8\u65B0\u4FEE\u884C\uFF0C\u56DE\u8F66\u5373\u7ACB" maxlength="24"
        style="flex:1;border:none;background:none;outline:none;font-size:14px;font-family:var(--serif)">
    </div>`}function Lw(){let n=[...Array(7)].map((b,v)=>{let M=new Date;return M.setDate(M.getDate()-(6-v)),M}),t=n.map(b=>At.focus.sessions.filter(v=>De(new Date(v.endedAt))===De(b)).reduce((v,M)=>v+M.minutes,0)),e=Math.max(30,...t),i=[...Array(14)].map((b,v)=>{let M=new Date;return M.setDate(M.getDate()-(13-v)),M}),s=i.map(b=>At.tasks.filter(v=>v.done&&v.completedAt&&De(new Date(v.completedAt))===De(b)).length),r=Math.max(3,...s),o=At.projects.map(b=>At.tasks.filter(v=>v.project===b).length),a=At.projects.map(b=>At.tasks.filter(v=>v.project===b&&v.done).length),l=["var(--dai)","var(--cinnabar)","var(--gamboge)","var(--bamboo)","var(--ochre)","var(--info)"],c=At.focus.sessions.reduce((b,v)=>b+v.minutes,0),u=At.tasks.filter(b=>b.done).length,f=460,h=150,p=26,x=(f-p*2)/7*.52,y=t.map((b,v)=>{let M=p+(f-p*2)/7*(v+.5)-x/2,A=b/e*(h-40);return`<rect x="${M}" y="${h-24-A}" width="${x}" height="${Math.max(A,1)}" rx="4" fill="${v===6?"var(--cinnabar)":"var(--dai)"}" opacity="${v===6?1:.72}"/>
      <text x="${M+x/2}" y="${h-28-A}" text-anchor="middle" font-size="10" fill="var(--ink-3)" font-family="var(--sans)">${b||""}</text>
      <text x="${M+x/2}" y="${h-8}" text-anchor="middle" font-size="10" fill="var(--ink-4)">\u5468${zc[n[v].getDay()]}</text>`}).join(""),g=s.map((b,v)=>`${p+(f-p*2)/13*v},${h-24-b/r*(h-44)}`).join(" "),m=`${p},${h-24} ${g} ${f-p},${h-24}`,S=Math.max(1,...o),_=At.projects.map((b,v)=>{let M=16+v*34,A=o[v]/S*(f-150),k=a[v]/S*(f-150);return`<text x="4" y="${M+13}" font-size="12" fill="var(--ink-2)">${Te(b)}</text>
      <rect x="70" y="${M}" width="${Math.max(A,2)}" height="18" rx="5" fill="${l[v%6]}" opacity=".28"/>
      <rect x="70" y="${M}" width="${Math.max(k,0)}" height="18" rx="5" fill="${l[v%6]}"/>
      <text x="${76+Math.max(A,2)}" y="${M+13}" font-size="10.5" fill="var(--ink-3)" font-family="var(--sans)">${a[v]}/${o[v]}</text>`}).join("");Yt("#view-stats").innerHTML=`
    <div class="view-head"><h2>\u89C2\u7167</h2><span class="sub">\u770B\u89C1\u81EA\u5DF1\u7684\u8282\u594F</span></div>
    <div class="brush-divider"></div>
    <div class="stat-row" style="margin-bottom:18px">
      <div class="stat-tile c1"><b>${u}</b><span>\u7D2F\u8BA1\u5DF2\u6210</span></div>
      <div class="stat-tile c2"><b>${c}</b><span>\u7D2F\u8BA1\u4E13\u6CE8\xB7\u5206</span></div>
      <div class="stat-tile c3"><b>${At.dust}</b><span>\u7075\u5C18\u6240\u79EF</span></div>
    </div>
    <div class="stats-grid">
      <div class="card chart-card"><h3>\u672C\u5468\u4E13\u6CE8 \xB7 \u5206\u949F</h3>
        <svg viewBox="0 0 ${f} ${h}">${y}</svg>
        <div class="chart-legend"><span><i style="background:var(--dai)"></i>\u5F80\u65E5</span><span><i style="background:var(--cinnabar)"></i>\u4ECA\u65E5</span></div></div>
      <div class="card chart-card"><h3>\u5B8C\u6210\u8D8B\u52BF \xB7 \u8FD1\u5341\u56DB\u65E5</h3>
        <svg viewBox="0 0 ${f} ${h}">
          <polygon points="${m}" fill="var(--cinnabar)" opacity=".1"/>
          <polyline points="${g}" fill="none" stroke="var(--cinnabar)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          ${s.map((b,v)=>`<circle cx="${p+(f-p*2)/13*v}" cy="${h-24-b/r*(h-44)}" r="3" fill="var(--surface)" stroke="var(--cinnabar)" stroke-width="1.8"/>`).join("")}
          <text x="${p}" y="${h-6}" font-size="10" fill="var(--ink-4)">${De(i[0]).slice(5)}</text>
          <text x="${f-p}" y="${h-6}" font-size="10" fill="var(--ink-4)" text-anchor="end">${De(i[13]).slice(5)}</text>
        </svg>
        <div class="chart-legend"><span><i style="background:var(--cinnabar)"></i>\u6BCF\u65E5\u5B8C\u6210\u4EF6\u6570</span></div></div>
      <div class="card chart-card"><h3>\u8BF8\u4E8B\u5206\u5E03 \xB7 \u6309\u9879\u76EE</h3>
        <svg viewBox="0 0 ${f} ${16+At.projects.length*34+8}">${_}</svg>
        <div class="chart-legend">${At.projects.map((b,v)=>`<span><i style="background:${l[v%6]}"></i>${Te(b)}</span>`).join("")}<span style="margin-left:auto">\u5B9E\u8272\u4E3A\u5DF2\u6210</span></div></div>
      <div class="card chart-card"><h3>\u4FEE\u884C\u76F8\u7EED</h3>
        ${At.habits.map((b,v)=>{let M=za(b),A=Object.keys(b.checks).length,k=Math.min(100,M*7);return`<div style="margin-bottom:15px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px">
            <span>${Te(b.name)}</span><span style="font-family:var(--sans);color:var(--ink-3)">${M} \u5929 \xB7 \u7D2F\u8BA1 ${A}</span></div>
            <div style="height:9px;border-radius:6px;background:var(--surface-2);overflow:hidden">
              <div style="height:100%;width:${k}%;border-radius:6px;background:${["var(--bamboo)","var(--ochre)","var(--dai)"][v%3]}"></div></div></div>`}).join("")||'<div class="empty">\u5C1A\u672A\u7ACB\u4FEE\u884C</div>'}
        <div class="chart-legend"><span>\u6761\u5F62\u4E3A\u5F53\u524D\u8FDE\u7EED\u5929\u6570\uFF08\u6EE1\u683C 14 \u5929\uFF09</span></div></div>
    </div>`}var oe={preset:At.focus.preset||25,total:0,left:0,running:!1,endsAt:0,taskId:""};oe.total=oe.left=oe.preset*60;function Fc(){let n=Yt("#enso-time"),t=Yt("#enso-prog"),e=Yt("#enso-state");if(!n)return;let i=Math.floor(oe.left/60),s=Math.floor(oe.left%60);n.textContent=`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`;let r=1-oe.left/oe.total;t.style.strokeDashoffset=String(515.2*(1-r)),t.classList.toggle("running",oe.running),e.textContent=oe.running?"\u4E13 \u6CE8 \u4E2D":oe.left<oe.total?"\u5DF2 \u6682 \u505C":"\u672A \u542F";let o=Yt("#focus-toggle");o&&(o.textContent=oe.running?"\u6682\u505C":oe.left<oe.total?"\u7EE7\u7EED":"\u5F00\u59CB\u4E13\u6CE8")}setInterval(()=>{oe.running&&(oe.left=Math.max(0,(oe.endsAt-Date.now())/1e3),Fc(),oe.left<=0&&Iw())},250);function Iw(){oe.running=!1,ie(n=>n.focus.sessions.push({id:Ge(),taskId:oe.taskId||null,minutes:oe.preset,endedAt:Date.now()})),zo(5,"\u4E13\u6CE8\u5706\u6EE1"),Rr(),Sn(`\u4E13\u6CE8 ${oe.preset} \u5206\u949F\u5706\u6EE1 \xB7 \u7075\u5C18 +5`,{seal:"\u4E13"}),oe.left=oe.total=oe.preset*60,qo()}function Dw(){Po(),oe.running?(oe.running=!1,Zi()):(oe.endsAt=Date.now()+oe.left*1e3,oe.running=!0,cn(2)),Fc()}function wd(n,t){ir=t,Yt("#drawer").innerHTML=n,Yt("#drawer").hidden=!1,Yt("#drawer-scrim").hidden=!1}function Wo(){Yt("#drawer").hidden=!0,Yt("#drawer-scrim").hidden=!0,ir=null}function er(n){let t=Oa(n);t&&wd(`
    <div class="drawer-h"><h3>\u4E8B\u4E4B\u7EC6\u76EE</h3><button class="btn ghost small" data-drawer-close>\u2715 \u5173\u95ED</button></div>
    <div class="drawer-body">
      <div class="field"><label>\u4E8B \u540D</label><input type="text" id="d-title" value="${Te(t.title)}" maxlength="80"></div>
      <div class="field-row">
        <div class="field"><label>\u9879 \u76EE</label><select id="d-project">${At.projects.map(e=>`<option ${e===t.project?"selected":""}>${Te(e)}</option>`).join("")}</select></div>
        <div class="field"><label>\u8F7B \u91CD</label><select id="d-priority">${og.map((e,i)=>`<option value="${i}" ${i===t.priority?"selected":""}>${e}</option>`).join("")}</select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>\u622A \u6B62</label><input type="date" id="d-due" value="${t.due||""}"></div>
        <div class="field"><label>\u6807 \u7B7E\uFF08\u9017\u53F7\u5206\u9694\uFF09</label><input type="text" id="d-tags" value="${Te(t.tags.join("\uFF0C"))}"></div>
      </div>
      <div class="field"><label>\u5907 \u6CE8</label><textarea id="d-note" rows="3">${Te(t.note)}</textarea></div>
      <div class="field"><label>\u5B50 \u4E8B</label><div id="d-subs">
        ${t.subtasks.map(e=>`<div class="subtask ${e.done?"done":""}" data-sid="${e.id}">
          <button class="task-check ${e.done?"done":""}" data-subcheck="${e.id}" style="width:20px;height:20px"><svg viewBox="0 0 18 18"><path d="M3 9.5 L7 13.5 L15 4.5"/></svg></button>
          <input type="text" value="${Te(e.title)}" data-subtitle="${e.id}" maxlength="60">
          <button class="del" data-subdel="${e.id}">\u2715</button></div>`).join("")}
      </div><button class="btn ghost small" id="d-subadd" style="margin-top:8px">\uFF0B \u6DFB\u5B50\u4E8B</button></div>
      <div class="ctl-toggle" style="font-size:13px"><span>\u9489\u5165\u4ECA\u65E5\u8981\u4E8B</span><button class="switch ${t.pinnedToday?"on":""}" id="d-pin"></button></div>
      <div class="ctl-toggle" style="font-size:13px"><span>\u6807\u8BB0\u5DF2\u6210</span><button class="switch ${t.done?"on":""}" id="d-done"></button></div>
    </div>
    <div class="drawer-foot"><button class="btn ghost" id="d-del" style="color:var(--cinnabar)">\u5220\u9664\u6B64\u4E8B</button>
      <span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>\u6536\u7B14</button></div>`,{kind:"task",id:n})}function nr(n){let t=Pc(n);if(!t)return;let e=At.notes.filter(i=>i.id!==n&&i.body.includes(`[[${t.title}]]`));wd(`
    <div class="drawer-h"><h3>\u7B14\u58A8</h3>
      <button class="btn ghost small" id="d-pin-note">${t.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"}</button>
      <button class="btn ghost small" data-drawer-close>\u2715</button></div>
    <div class="drawer-body">
      <div class="field"><input type="text" id="d-ntitle" value="${Te(t.title)}" maxlength="50" style="font-size:18px;font-weight:600"></div>
      <div class="field"><label>\u6807 \u7B7E\uFF08\u9017\u53F7\u5206\u9694\uFF09</label><input type="text" id="d-ntags" value="${Te(t.tags.join("\uFF0C"))}"></div>
      <div class="field"><label>\u6B63 \u6587 \xB7 \u652F\u6301 Markdown \u4E0E [[\u53CC\u94FE]]</label>
        <textarea id="d-nbody" rows="12">${Te(t.body)}</textarea></div>
      <div class="seg" style="margin-bottom:12px"><button id="d-edit-tab" class="active">\u4E66\u5199</button><button id="d-prev-tab">\u9884\u89C8</button></div>
      <div id="d-preview" class="md-preview" hidden></div>
      ${e.length?`<div class="backlinks"><h4>\u53CD\u94FE \xB7 \u8C01\u5F15\u7528\u4E86\u6B64\u7BC7</h4>
        ${e.map(i=>`<button data-open-note="${i.id}">\u300A${Te(i.title)}\u300B</button>`).join("")}</div>`:""}
    </div>
    <div class="drawer-foot"><button class="btn ghost" id="d-ndel" style="color:var(--cinnabar)">\u5220\u9664\u6B64\u7BC7</button>
      <span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>\u6536\u7B14</button></div>`,{kind:"note",id:n})}function kw(n){let t=Te(n).split(`
`),e="",i=!1,s=!1,r="",o=l=>l.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*]+)\*/g,"<em>$1</em>").replace(/\[\[([^\]]+)\]\]/g,'<a class="wikilink" data-wiki="$1">$1</a>'),a=()=>{s&&(e+=r==="ol"?"</ol>":"</ul>",s=!1)};for(let l of t){if(l.startsWith("```")){a(),e+=i?"</code></pre>":"<pre><code>",i=!i;continue}if(i){e+=l+`
`;continue}let c=l.match(/^(#{1,3})\s+(.*)/);if(c){a(),e+=`<h${c[1].length}>${o(c[2])}</h${c[1].length}>`;continue}if(/^&gt;\s?/.test(l)){a(),e+=`<blockquote>${o(l.replace(/^&gt;\s?/,""))}</blockquote>`;continue}let u=l.match(/^[-*]\s+\[([ x])\]\s+(.*)/);if(u){(!s||r!=="ul")&&(a(),e+="<ul>",s=!0,r="ul"),e+=`<li class="todo">${u[1]==="x"?"\u2611":"\u2610"} ${o(u[2])}</li>`;continue}let f=l.match(/^[-*]\s+(.*)/);if(f){(!s||r!=="ul")&&(a(),e+="<ul>",s=!0,r="ul"),e+=`<li>${o(f[1])}</li>`;continue}let h=l.match(/^\d+\.\s+(.*)/);if(h){(!s||r!=="ol")&&(a(),e+="<ol>",s=!0,r="ol"),e+=`<li>${o(h[1])}</li>`;continue}a(),l.trim()!==""&&(e+=`<p>${o(l)}</p>`)}return a(),i&&(e+="</code></pre>"),e}function Uw(n,t,e){if(!n)return;let i=null;n.addEventListener("pointerdown",s=>{let r=s.target.closest(t);if(!r||s.target.closest("button,input,select,textarea"))return;let o=s.clientX,a=s.clientY,l=r.dataset.id,c=null,u=null,f=!0,h=x=>{if(!c&&Math.hypot(x.clientX-o,x.clientY-a)>7&&(c=r.cloneNode(!0),c.style.cssText=`position:fixed;z-index:99;pointer-events:none;width:${r.offsetWidth}px;opacity:.85;box-shadow:var(--shadow-2);border-radius:10px;background:var(--surface);transform:rotate(-.6deg)`,document.body.appendChild(c),r.classList.add("dragging")),!c)return;c.style.left=x.clientX-r.offsetWidth/2+"px",c.style.top=x.clientY-22+"px";let y=document.elementsFromPoint(x.clientX,x.clientY).find(g=>g.matches&&g.matches(t)&&g!==r);if(n.querySelectorAll(".drop-above,.drop-below").forEach(g=>g.classList.remove("drop-above","drop-below")),y){let g=y.getBoundingClientRect();f=x.clientY<g.top+g.height/2,y.classList.add(f?"drop-above":"drop-below"),u=y}else u=null},p=()=>{if(document.removeEventListener("pointermove",h),document.removeEventListener("pointerup",p),c&&(c.remove(),r.classList.remove("dragging"),n.querySelectorAll(".drop-above,.drop-below").forEach(x=>x.classList.remove("drop-above","drop-below")),u)){let x=[...n.querySelectorAll(t)].map(g=>g.dataset.id).filter(g=>g!==l),y=x.indexOf(u.dataset.id);x.splice(f?y:y+1,0,l),e(x)}};document.addEventListener("pointermove",h),document.addEventListener("pointerup",p)})}function Nw(){document.querySelectorAll(".kan-card").forEach(n=>{n.addEventListener("pointerdown",t=>{if(t.target.closest("button,input"))return;let e=t.clientX,i=t.clientY,s=null,r=null,o=l=>{if(!s&&Math.hypot(l.clientX-e,l.clientY-i)>7&&(s=n.cloneNode(!0),s.style.cssText=`position:fixed;z-index:99;pointer-events:none;width:${n.offsetWidth}px;opacity:.88;transform:rotate(-1.2deg);box-shadow:var(--shadow-2)`,document.body.appendChild(s),n.classList.add("dragging")),!s)return;s.style.left=l.clientX-n.offsetWidth/2+"px",s.style.top=l.clientY-20+"px";let c=document.elementsFromPoint(l.clientX,l.clientY).find(u=>u.classList&&u.classList.contains("kan-col"));document.querySelectorAll(".kan-col").forEach(u=>u.classList.toggle("drop-hover",u===c)),r=c},a=()=>{if(document.removeEventListener("pointermove",o),document.removeEventListener("pointerup",a),s&&(s.remove(),n.classList.remove("dragging"),document.querySelectorAll(".kan-col").forEach(l=>l.classList.remove("drop-hover")),r)){let l=n.dataset.id,c=r.dataset.col;ie(u=>{let f=u.tasks.find(h=>h.id===l);f&&(c==="done"&&!f.done&&(f.done=!0,f.completedAt=Date.now(),zo(2,"\u5B8C\u6210\u4E8B\u9879"),Zi()),c!=="done"&&(f.done=!1,f.completedAt=null,f.pinnedToday=c==="doing"))}),dc()}};document.addEventListener("pointermove",o),document.addEventListener("pointerup",a)})})}function _d(n,t=!1){n=n.trim(),n&&(ie(e=>e.tasks.unshift({id:Ge(),title:n,project:"\u65E5\u5E38",priority:0,due:t?De():null,tags:[],done:!1,note:"",subtasks:[],createdAt:Date.now(),completedAt:null,pinnedToday:t,order:-Date.now()})),Zi())}function ng(n){let t=Oa(n);if(!t)return;let e=!t.done;ie(i=>{let s=i.tasks.find(r=>r.id===n);s.done=e,s.completedAt=e?Date.now():null}),e?(zo(2,"\u5B8C\u6210\u4E8B\u9879"),cn(Math.floor(Math.random()*5))):Zi()}function ig(n){let t=Oa(n);if(!t)return;let e=At.tasks.indexOf(t);Na("\u5220\u9664\u4E8B\u9879",()=>At.tasks.splice(Math.min(e,At.tasks.length),0,t)),ie(i=>{i.tasks=i.tasks.filter(s=>s.id!==n)}),mi(),Sn(`\u5DF2\u5220\u300C${t.title.slice(0,12)}\u300D`,{undo:!0,seal:"\u5220"}),ir?.kind==="task"&&ir.id===n&&Wo()}var Or=0,Ts=[];function sg(){Yt("#palette").hidden=!1,Yt("#palette-scrim").hidden=!1,Yt("#palette-input").value="",hg(""),setTimeout(()=>Yt("#palette-input").focus(),30)}function Va(){Yt("#palette").hidden=!0,Yt("#palette-scrim").hidden=!0}function hg(n){Ts=[];let t=n.trim();if(t&&(Ts.push({kind:"capture",label:`\u6536\u96C6\u300C${t}\u300D\u5165\u8BF8\u4E8B`,hint:"\u21B5 \u843D\u7B14",run:()=>{_d(t),Sn("\u5DF2\u6536\u96C6\u5165\u8BF8\u4E8B",{seal:"\u6536"}),ni("tasks")}}),Ts.push({kind:"capture",label:`\u6536\u96C6\u300C${t}\u300D\u4E3A\u7B14\u58A8`,hint:"\u65B0\u7BC7",run:()=>{let i=Ge();ie(s=>s.notes.unshift({id:i,title:t.slice(0,30),body:t,tags:["\u968F\u8BB0"],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),ni("notes"),nr(i)}})),[["\u524D\u5F80 \xB7 \u4ECA\u65E5",()=>ni("today")],["\u524D\u5F80 \xB7 \u8BF8\u4E8B",()=>ni("tasks")],["\u524D\u5F80 \xB7 \u7B14\u58A8",()=>ni("notes")],["\u524D\u5F80 \xB7 \u4FEE\u884C",()=>ni("habits")],["\u524D\u5F80 \xB7 \u89C2\u7167",()=>ni("stats")],["\u8FDB\u5165\u7075\u8D28\u7A7A\u95F4",()=>document.getElementById("enter-space").click()],["\u65B0\u5EFA\u7B14\u58A8",()=>{let i=Ge();ie(s=>s.notes.unshift({id:i,title:"\u65E0\u9898",body:"",tags:[],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),ni("notes"),nr(i)}],["\u5BFC\u51FA\u5168\u90E8\u6570\u636E",()=>{cd(),Sn("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD",{seal:"\u5B58"})}]].forEach(([i,s])=>{(!t||i.includes(t))&&Ts.push({kind:"cmd",label:i,run:s})}),t){let i=t.toLowerCase();At.tasks.filter(s=>s.title.toLowerCase().includes(i)).slice(0,5).forEach(s=>Ts.push({kind:"task",label:s.title,hint:s.done?"\u5DF2\u6210":s.project,run:()=>{ni("tasks"),er(s.id)}})),At.notes.filter(s=>(s.title+s.body).toLowerCase().includes(i)).slice(0,4).forEach(s=>Ts.push({kind:"note",label:s.title,hint:"\u7B14\u58A8",run:()=>{ni("notes"),nr(s.id)}}))}Or=0,Md()}function Md(){Yt("#palette-list").innerHTML=Ts.map((n,t)=>`
    <div class="pal-item ${t===Or?"sel":""}" data-pal="${t}">
      <span class="kind ${n.kind}">${{capture:"\u6536\u96C6",cmd:"\u6307\u4EE4",task:"\u4E8B",note:"\u7B14"}[n.kind]}</span>
      <span>${Te(n.label)}</span>${n.hint?`<span class="hint">${Te(n.hint)}</span>`:""}
    </div>`).join("")||'<div class="empty" style="padding:20px">\u65E0\u5339\u914D</div>'}function rg(n){let t=Ts[n];t&&(Va(),t.run())}function ug(){let n=new Date;Yt("#today-date").textContent=`${n.getFullYear()} \u5E74 ${n.getMonth()+1} \u6708 ${n.getDate()} \u65E5 \xB7 \u5468${zc[n.getDay()]}`,document.querySelectorAll(".rail-item").forEach(t=>t.onclick=()=>{ni(t.dataset.view),Zi()}),Yt("#main").addEventListener("click",t=>{let e=t.target,i=e.closest("[data-act]")?.dataset.act;if(i==="goto-tasks")return ni("tasks");if(i==="goto-habits")return ni("habits");if(i==="bulk-toggle")return Xo=!Xo,Ti.clear(),bi();if(i==="new-task"){_d("\u65B0\u7684\u4E8B",!0),bi();let m=Yt("#task-list .task-row");m&&er(m.dataset.id);return}if(i==="new-note"){let m=Ge();ie(S=>S.notes.unshift({id:m,title:"\u65E0\u9898",body:"",tags:[],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),vd(),nr(m);return}let s=e.closest("[data-check]");if(s)return ng(s.dataset.check);let r=e.closest("[data-pin]");if(r){ie(m=>{let S=m.tasks.find(_=>_.id===r.dataset.pin);S.pinnedToday=!S.pinnedToday}),Zi();return}let o=e.closest("[data-del]");if(o)return ig(o.dataset.del);let a=e.closest("[data-open]");if(a)return er(a.dataset.open);let l=e.closest("[data-note]");if(l)return nr(l.dataset.note);let c=e.closest("[data-habit]");if(c){let m=c.dataset.habit,S=De(),_=At.habits.find(v=>v.id===m),b=!_.checks[S];ie(v=>{let M=v.habits.find(A=>A.id===m);b?M.checks[S]=!0:delete M.checks[S]}),b?(zo(1,"\u4FEE\u884C\u6253\u5361"),cn(3),Sn(`\u300C${_.name}\u300D\u4ECA\u65E5\u5DF2\u4FEE \xB7 \u7075\u5C18 +1`,{seal:"\u4FEE"})):Zi();return}let u=e.closest("[data-habit-del]");if(u){let m=u.dataset.habitDel,S=At.habits.findIndex(b=>b.id===m),_=At.habits[S];Na("\u5220\u9664\u4FEE\u884C",()=>At.habits.splice(Math.min(S,At.habits.length),0,_)),ie(b=>{b.habits=b.habits.filter(v=>v.id!==m)}),Sn(`\u5DF2\u5220\u4FEE\u884C\u300C${_.name}\u300D`,{undo:!0,seal:"\u5220"});return}let f=e.closest("[data-habit-edit]");if(f){let m=At.habits.find(S=>S.id===f.dataset.habitEdit);wd(`<div class="drawer-h"><h3>\u4FEE\u884C</h3><button class="btn ghost small" data-drawer-close>\u2715</button></div>
        <div class="drawer-body"><div class="field"><label>\u540D \u76EE</label><input type="text" id="d-hname" value="${Te(m.name)}" maxlength="24"></div></div>
        <div class="drawer-foot"><span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>\u6536\u7B14</button></div>`,{kind:"habit",id:m.id});return}let h=e.closest("[data-preset]");if(h){oe.preset=+h.dataset.preset,oe.total=oe.left=oe.preset*60,oe.running=!1,ie(m=>m.focus.preset=oe.preset,{silent:!0}),yd();return}if(e.closest("#focus-toggle"))return Dw();if(e.closest("#focus-reset")){oe.running=!1,oe.left=oe.total,Fc(),Zi();return}let p=e.closest("[data-status]");if(p)return bs.status=p.dataset.status,bi();let x=e.closest("[data-vm]");if(x)return Ba=x.dataset.vm,bi();let y=e.closest("[data-bulk-act]");if(y){let m=y.dataset.bulkAct;if(m==="clear")return Ti.clear(),bi();if(m==="done"){let S=0;ie(_=>_.tasks.forEach(b=>{Ti.has(b.id)&&!b.done&&(b.done=!0,b.completedAt=Date.now(),S++)})),S&&(zo(S*2,"\u6279\u91CF\u5B8C\u6210"),cn(4)),Ti.clear(),Sn(`\u6279\u91CF\u5B8C\u6210 ${S} \u4EF6 \xB7 \u7075\u5C18 +${S*2}`,{seal:"\u6210"});return}if(m==="del"){let S=At.tasks.filter(_=>Ti.has(_.id));Na("\u6279\u91CF\u5220\u9664",()=>At.tasks.push(...S)),ie(_=>{_.tasks=_.tasks.filter(b=>!Ti.has(b.id))}),Sn(`\u5DF2\u5220 ${S.length} \u4EF6`,{undo:!0,seal:"\u5220"}),Ti.clear();return}}let g=e.closest("[data-pal]");if(g)return rg(+g.dataset.pal)}),Yt("#main").addEventListener("change",t=>{let e=t.target;if(e.id==="f-project"&&(bs.project=e.value,bi()),e.id==="f-priority"&&(bs.priority=e.value,bi()),e.id==="f-sort"&&(bs.sort=e.value,bi()),e.id==="f-views"){if(e.value==="__save"){let i=`\u89C6\u56FE ${At.savedViews.length+1}`;ie(s=>s.savedViews.push({id:Ge(),name:i,filter:{...bs}})),Sn(`\u5DF2\u4FDD\u5B58\u300C${i}\u300D`,{seal:"\u5B58"})}else if(e.value){let i=At.savedViews.find(s=>s.id===e.value);i&&(bs={q:"",status:"all",project:"all",priority:"all",sort:"manual",...i.filter},bi())}}e.id==="focus-task"&&(oe.taskId=e.value),e.dataset.bulk!==void 0&&(e.checked?Ti.add(e.dataset.bulk):Ti.delete(e.dataset.bulk),bi())}),Yt("#main").addEventListener("input",t=>{if(t.target.id==="task-q"){bs.q=t.target.value,bi();let e=Yt("#task-q");e.focus(),e.setSelectionRange(e.value.length,e.value.length)}if(t.target.id==="note-q"){Oc=t.target.value,vd();let e=Yt("#note-q");e.focus(),e.setSelectionRange(e.value.length,e.value.length)}}),Yt("#main").addEventListener("keydown",t=>{if(t.key==="Enter"){if(t.target.id==="task-add"||t.target.id==="today-add"){let e=t.target.id;_d(t.target.value,e==="today-add"),qo(!0);let i=document.getElementById(e);i&&(i.value="",i.focus())}if(t.target.id==="habit-add"){let e=t.target.value.trim();if(!e)return;ie(s=>s.habits.push({id:Ge(),name:e,createdAt:Date.now(),checks:{}})),qo(!0);let i=document.getElementById("habit-add");i&&(i.value="",i.focus()),cn(1),Sn(`\u5DF2\u7ACB\u4FEE\u884C\u300C${e}\u300D`,{seal:"\u4FEE"})}}}),Yt("#drawer").addEventListener("click",t=>{let e=t.target;if(e.closest("[data-drawer-close]"))return Wo();if(!ir)return;let{kind:i,id:s}=ir;if(i==="task"){if(!Oa(s))return;let o=e.closest("[data-subcheck]");if(o){ie(l=>{let u=l.tasks.find(f=>f.id===s).subtasks.find(f=>f.id===o.dataset.subcheck);u.done=!u.done}),Zi(),er(s);return}let a=e.closest("[data-subdel]");if(a){ie(l=>{let c=l.tasks.find(u=>u.id===s);c.subtasks=c.subtasks.filter(u=>u.id!==a.dataset.subdel)}),er(s);return}if(e.closest("#d-subadd")){ie(l=>l.tasks.find(c=>c.id===s).subtasks.push({id:Ge(),title:"\u5B50\u4E8B",done:!1})),er(s),setTimeout(()=>{let l=document.querySelectorAll("[data-subtitle]");l[l.length-1]?.select()},40);return}if(e.closest("#d-pin")){ie(l=>{let c=l.tasks.find(u=>u.id===s);c.pinnedToday=!c.pinnedToday}),er(s);return}if(e.closest("#d-done")){ng(s),er(s);return}if(e.closest("#d-del"))return ig(s)}if(i==="note"){let r=Pc(s);if(!r)return;if(e.closest("#d-pin-note")){ie(l=>{let c=l.notes.find(u=>u.id===s);c.pinned=!c.pinned}),nr(s);return}if(e.closest("#d-ndel")){let l=At.notes.indexOf(r);Na("\u5220\u9664\u7B14\u58A8",()=>At.notes.splice(Math.min(l,At.notes.length),0,r)),ie(c=>{c.notes=c.notes.filter(u=>u.id!==s)}),Wo(),Sn(`\u5DF2\u5220\u300A${r.title.slice(0,12)}\u300B`,{undo:!0,seal:"\u5220"});return}if(e.closest("#d-edit-tab")){Yt("#d-preview").hidden=!0,Yt("#d-nbody").hidden=!1,Yt("#d-edit-tab").classList.add("active"),Yt("#d-prev-tab").classList.remove("active");return}if(e.closest("#d-prev-tab")){Yt("#d-preview").innerHTML=kw(Yt("#d-nbody").value),Yt("#d-preview").hidden=!1,Yt("#d-nbody").hidden=!0,Yt("#d-prev-tab").classList.add("active"),Yt("#d-edit-tab").classList.remove("active");return}let o=e.closest("[data-wiki]");if(o){let l=o.dataset.wiki,c=At.notes.find(u=>u.title===l);if(!c){let u=Ge();ie(f=>f.notes.unshift({id:u,title:l,body:`# ${l}

`,tags:[],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),c=Pc(u)}nr(c.id);return}let a=e.closest("[data-open-note]");if(a)return nr(a.dataset.openNote)}i==="habit"&&e.closest("[data-drawer-close]")&&Wo()}),Yt("#drawer").addEventListener("change",t=>{if(!ir)return;let{kind:e,id:i}=ir,s=t.target;if(e==="task"){let r={"d-title":"title","d-project":"project","d-due":"due","d-note":"note"};r[s.id]&&ie(o=>{let a=o.tasks.find(l=>l.id===i);a[r[s.id]]=s.value}),s.id==="d-priority"&&ie(o=>{o.tasks.find(a=>a.id===i).priority=+s.value}),s.id==="d-tags"&&ie(o=>{o.tasks.find(a=>a.id===i).tags=s.value.split(/[，,]/).map(a=>a.trim()).filter(Boolean)}),s.dataset.subtitle&&ie(o=>{let a=o.tasks.find(l=>l.id===i);a.subtasks.find(l=>l.id===s.dataset.subtitle).title=s.value})}e==="note"&&(s.id==="d-ntitle"&&ie(r=>{let o=r.notes.find(a=>a.id===i);o.title=s.value||"\u65E0\u9898",o.updatedAt=Date.now()}),s.id==="d-ntags"&&ie(r=>{let o=r.notes.find(a=>a.id===i);o.tags=s.value.split(/[，,]/).map(a=>a.trim()).filter(Boolean),o.updatedAt=Date.now()}),s.id==="d-nbody"&&ie(r=>{let o=r.notes.find(a=>a.id===i);o.body=s.value,o.updatedAt=Date.now()})),e==="habit"&&s.id==="d-hname"&&ie(r=>{r.habits.find(o=>o.id===i).name=s.value||"\u4FEE\u884C"})}),Yt("#drawer-scrim").onclick=Wo,Yt("#search-btn").onclick=sg,Yt("#palette-scrim").onclick=Va,Yt("#palette-input").addEventListener("input",t=>hg(t.target.value)),Yt("#palette-input").addEventListener("keydown",t=>{t.key==="ArrowDown"&&(t.preventDefault(),Or=Math.min(Or+1,Ts.length-1),Md()),t.key==="ArrowUp"&&(t.preventDefault(),Or=Math.max(Or-1,0),Md()),t.key==="Enter"&&(t.preventDefault(),rg(Or)),t.key==="Escape"&&Va()}),document.addEventListener("keydown",t=>{(t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="k"&&(t.preventDefault(),Yt("#palette").hidden?sg():Va()),t.key==="Escape"&&(Yt("#palette").hidden?Yt("#drawer").hidden||Wo():Va())}),Yt("#export-btn").onclick=()=>{cd(),Sn("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD",{seal:"\u5B58"})},Yt("#import-btn").onclick=()=>Yt("#import-file").click(),Yt("#import-file").onchange=async t=>{let e=t.target.files[0];if(e){try{await Wm(e),Sn("\u6570\u636E\u5DF2\u5BFC\u5165",{seal:"\u6536"}),qo()}catch{Sn("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u683C\u5F0F\u4E0D\u7B26",{seal:"\u8BEF"})}t.target.value=""}},Vm(()=>{qo(),$o()}),yd(),$o()}function $o(){Yt("#dust-count").textContent=At.dust;let n=Yt("#dust-count-space");n&&(n.textContent=At.dust)}document.addEventListener("dust",n=>{$o();let t=Yt("#dust-pill");t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")});var Yd={};w0(Yd,{gameBridge:()=>lS,initScene:()=>nh,isReady:()=>ih,launchWorry:()=>Xd,resize:()=>Ps,suspend:()=>Hd,update:()=>$d});function dg(n,t){let e=new re({color:2300708,map:t,transparent:!0,opacity:.65,depthWrite:!1}),i=Uc(n,e,{gift:"\u666E\u901A"},0),{root:s,body:r,ball:o,eyes:a,shadow:l}=i;s.name="\u6843\u82B1\u4F34\u4FA3",s.visible=l.visible=!1,s.scale.setScalar(.94),o.material=o.material.clone(),o.material.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
      float edge = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),2.1);
      float key = smoothstep(-.65,.85,dot(normal,normalize(vec3(-.6,.85,.2))));
      outgoingLight += vec3(.62,.21,.27)*edge*(.16+.84*key);
      #include <opaque_fragment>`)};let c=o.material,u=new Kt;u.position.set(.227,.746,.034),u.rotation.set(.32,0,-.54),r.add(u);let f=new je(1,10,8);function h(m,S,_,b,v,M,A,k){let w=new Wt(f,new Pn({color:S,emissive:S,emissiveIntensity:.31,roughness:.86}));return w.position.set(_,b,v),w.scale.set(M,A,k),m.add(w),w}for(let m=0;m<5;m++){let S=m*Math.PI*.4,_=h(u,m%2?16760250:16094110,.085*Math.sin(S),.022,.085*Math.cos(S),.06,.04,.086);_.rotation.y=S}h(u,16760674,0,.061,0,.052,.043,.052);let p=W(0,1,0);function x(m){m.adopt(i)}function y(m){i.leader=m?.host||m||null,i.distant=!i.leader,i.distant&&(s.visible=l.visible=!1,i.circle=null,i.warp=!0)}function g(m,S=!1){if(!i.distant){if(rd.uniforms.time.value=m,o.material=i.shading?rd:c,i.wall&&s.quaternion.setFromUnitVectors(p,i.wall),i.shading){r.scale.set(1.05,1.06+.045*Math.sin(m*5+i.phase),1.05),r.position.y=.07+.028*Math.sin(m*6+i.phase),i.shadowDir&&(r.rotation.y=Math.atan2(i.shadowDir.x*i.sign,i.shadowDir.z)),l.visible=!1;return}S&&(r.position.y=0),u.rotation.z=-.54+.09*(r.position.y/.16)}}return{root:s,shadow:l,pet:i,bind:x,follow:y,update:g}}function fg(n,t){let e=new Kt;n.add(e);let i=new xn(1,1),s=new ys(1,0),r=new qn(1),o=null,a=[],l=new Map;function c(b,v,M,A,k,w,E,T,C){l.has(M)||l.set(M,new re({color:M}));let U=new Wt(v,l.get(M));return U.position.set(A,k,w),U.scale.set(E,T,C),b.add(U),U}let u=[];function f(b,v,M,A,k,w,E){let T=new Wt(i,new re({map:t,transparent:!0,depthWrite:!1}));T.scale.set(A,k,1),e.add(T),u.push({x:b,y:v,z:M,w:A,h:k,m:T,rate:w,kind:E})}for(let b=0;b<32;b++){let v=b*2.4,M=30+b%4*28;f(M*Math.cos(v),b%3===0?Ft+.7:3+b%6*3,M*Math.sin(v),63+b%3*18,7+b%4,.09,"hill")}for(let b=0;b<12;b++)f(62+3*Math.cos(b),-10,9+b%4,6,6,.24,"spray"),f(-77+b%3*6-6,2,b%2?28:11,4,5,.12,"smoke"),f(-43+6*Math.cos(b),4,-15+7*Math.sin(b),14,3,.07,"grove"),f(137+b*5,Ft+.5,-11,40,4,.11,"shore");let h=new Ue,p=new qe(new Float32Array(108),3);h.setAttribute("position",p);let x=new ec(h,new Aa({color:3228484,transparent:!0,opacity:.8}));x.frustumCulled=!1,e.add(x);for(let b=0;b<3;b++){let v=new Kt;e.add(v),c(v,s,16315874,0,0,0,.76,.31,.31),c(v,s,16447975,.91,.08,0,.65,.09,.09),c(v,s,12011060,1.49,.14,0,.16,.12,.11),c(v,r,3882556,1.8,.09,0,.34,.058,.05);let M=[];for(let A of[-1,1]){let k=new Kt;v.add(k),M.push(k),c(k,s,16775143,0,0,A*.7,.49,.102,.94),c(k,r,2437433,-.23,0,1.51*A,.34,.08,.62),c(v,r,4272435,-1.13,0,A*.09,.65,.03,.03)}a.push(A=>{let k=A*.12+b*.29;v.position.set(-67+15*Math.sin(k),-5+b+Math.cos(k*3),92+15*Math.cos(k)),v.rotation.y=k,M[0].rotation.x=-(M[1].rotation.x=.51*Math.sin(A*3+b))})}let y=new Kt;e.add(y),c(y,s,5452066,0,.22,0,3.3,.61,.81),c(y,r,4601126,0,2.6,0,.094,2.66,.12);for(let b=0;b<6;b++)c(y,s,14259553,.26,1.42+b*.62,0,1.92-b*.14,.51,.23);a.push(b=>{y.position.set(164+12*Math.cos(.085*b),Ft+.09*Math.cos(b*2),-27+12*Math.sin(.085*b)),y.rotation.y=-.085*b-1.57});let g=new Kt;e.add(g);for(let b=0;b<8;b++){let v=new Kt;g.add(v),c(v,s,16115660,0,0,0,.17,.084,.44),c(v,s,14971962,0,.045,.15,.15,.074,.22);let M=c(v,r,13264176,0,0,-.42,.17,.05,.19),A=new Wt(new fi(.967,1,32),new re({transparent:!0,depthWrite:!1,color:16383999}));A.rotation.x=-Math.PI/2,g.add(A),a.push(k=>{let w=k*.43+b*.78,E=3+b*.65;if(v.position.set(-4+E*Math.cos(w),-8.925,60+E*Math.sin(w)),v.rotation.y=-w,o){let C=o.x-v.position.x,U=o.z-v.position.z,R=.93-.13*Math.cos(k+b);v.position.x+=C*R+1.5*Math.cos(w),v.position.z+=U*R+1.5*Math.sin(w),v.rotation.y=Math.atan2(o.x-v.position.x,o.z-v.position.z)}M.rotation.y=.45*Math.sin(k*6+b);let T=(k*.28+b*.18)%1;A.position.set(-4+E*Math.cos(w-T*1.53),-8.89,60+E*Math.sin(w-T*1.53)),o&&(A.position.x=v.position.x,A.position.z=v.position.z),A.scale.setScalar(.14+T*1.17),A.material.opacity=.55*(1-T)})}for(let b=0;b<7;b++){let v=new Kt;e.add(v),v.position.set(-86+b*3,3,19),c(v,r,6308660,0,-.4,0,.035,.49,.035),c(v,s,13127983,0,-1,0,.32,.48,.32),c(v,r,16757338,0,-1.65,0,.06,.33,.06),a.push(M=>v.rotation.z=.18*Math.sin(M*1.8+b*.48))}let m=new Ie(r,new re,140),S=new Ee,_=new Gt;return m.frustumCulled=!1,e.add(m),function(v,M,A,k,w,E,T){if(e.visible=!w,w)return;let C=k.universe==="night",U=k.universe==="rain",R=k.fog??.5,G=A.distanceTo(qt.maple.p)<23,J=A.distanceTo(qt.snow.p)<25||A.z<-128;for(let{x:B,y:K,z:Q,w:I,h:L,m:z,rate:V,kind:H}of u){let et=H==="smoke"||H==="spray",vt=(v*V+Q*.17+B*.63+200)%1;z.visible=Math.hypot(B-A.x,Q-A.z)<(E?52:98)&&R>0,z.visible&&(z.position.set(B+(et?1:8)*Math.sin(v*V+Q),K+(et?vt*5:Math.sin(v*V*2+B)),Q),z.quaternion.copy(M.quaternion),z.material.color.setHex(C?9483722:16776689),z.material.opacity=(et?.59*Math.sin(vt*Math.PI):.42)*R*(U?1.55:1),et&&z.scale.set(I*(.42+vt),L*(.36+vt),1))}o=T?.d.gift==="\u5FA1\u6C34"&&T.p.distanceTo(qt.lotusLake.p)<12?T.p:null;for(let B of a)B(v);g.visible=A.distanceTo(qt.lotusLake.p)<44,x.visible=!C,x.position.set(-39+v*2.3%78,14+Math.cos(v*.4),-22);for(let B=0;B<9;B++){let K=B*1.2,Q=Math.sin(v*.86+B*.5)+K*.25,I=B%2?B:-B;for(let L=0;L<4;L++){let z=L===0?-1:L===3?1:0;p.setXYZ(B*4+L,K+.57*z,Q+Math.abs(z)*(.18+.22*Math.sin(v*4+B)),I+z*.2)}}p.needsUpdate=!0,m.count=E?38:112;for(let B=0;B<m.count;B++){let K=(v*(J?.093:.067)+B*.678)%1,Q=v*.71+B*2.4;S.position.set(A.x+12*Math.sin(B*73)+.93*Math.sin(Q),A.y+(C?1.5+Math.sin(Q)*1.5:(1-K)*12-2),A.z+11*Math.cos(B*17)+Math.cos(Q)),S.rotation.set(Q,2*Q,Math.sin(Q)),S.scale.setScalar(C?.044:J?.037:.063),!C&&!J&&S.scale.multiply(W(1,.29,2.28)),S.updateMatrix(),m.setMatrixAt(B,S.matrix),m.setColorAt(B,_.setHex(C?16768890:J?16252926:G?12934191:U?11523784:B%3?8888954:14396513))}m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=!0}}var Ow="\u7AF9\u98CE\u94C3 \u58A8\u77F3 \u5C0F\u706F\u7B3C \u7EA2\u67AB\u679D \u94DC\u98CE\u94C3 \u96EA\u677E \u4E91\u7EB9\u706F \u661F\u5C51 \u661F\u76D8 \u9752\u77F3 \u6D77\u87BA \u8336\u679D \u6C34\u7389 \u7AF9\u7B1B \u56DE\u6F9C\u77F3 \u6C34\u6676 \u8424\u77F3 \u82A6\u7A57 \u83B2\u84EC \u6708\u955C".split(" "),ii=new Map(Fn.map((n,t)=>[n[0],{row:n,name:n[5],item:n[7]||Ow[t]}])),pg=[["port","\u6211\u8FD8\u6CA1\u5750\u8FC7\u8239\u3002\u4E00\u8D77\u53BB\u770B\u770B\u6D77\u4E0A\u7684\u706F\u5854\u5427\u3002"],["cloud","\u542C\u8BF4\u4E91\u91CC\u4E5F\u6709\u9CB8\u9C7C\u3002\u5B83\u7684\u5C3E\u5DF4\u4F1A\u626B\u5230\u4E91\u5417\uFF1F"],["grove","\u6211\u60F3\u8EB2\u5230\u90A3\u628A\u6700\u5927\u7684\u8611\u83C7\u4F1E\u4E0B\u9762\u3002"],["palace","\u60F3\u6F5C\u5230\u6C34\u5E95\uFF0C\u770B\u770B\u5BAB\u6BBF\u91CC\u7684\u706F\u662F\u8C01\u70B9\u7684\u3002"],["aurora","\u966A\u6211\u53BB\u51B0\u539F\u7B49\u4E00\u7B49\uFF0C\u4F1A\u52A8\u7684\u5149\u5C31\u8981\u6765\u4E86\u3002"],["town","\u60F3\u6CBF\u7740\u957F\u8857\u8D70\u4E00\u5708\uFF0C\u6570\u6570\u6A90\u4E0B\u7684\u706F\u7B3C\u3002"],["reed","\u98CE\u5439\u82A6\u82C7\u7684\u65F6\u5019\uFF0C\u6211\u60F3\u85CF\u5728\u91CC\u9762\u3002"],["mill","\u60F3\u770B\u6728\u8F6E\u628A\u6C34\u9001\u5230\u9AD8\u5904\u53BB\u3002"],["bone","\u8DDF\u6211\u53BB\u770B\u770B\uFF0C\u4E00\u5934\u9CB8\u80FD\u6709\u591A\u5927\uFF1F"],["spa","\u6211\u60F3\u628A\u811A\u4E2B\u4F38\u8FDB\u5192\u7740\u767D\u6C14\u7684\u6C60\u5B50\u91CC\u3002"],["lotusLake","\u6211\u60F3\u4ECE\u83B2\u82B1\u6B63\u4E2D\u95F4\u8DF3\u8D77\u6765\u3002"],["temple","\u4ECE\u6700\u9AD8\u7684\u5C4B\u6A90\u4E0B\uFF0C\u80FD\u4E0D\u80FD\u770B\u89C1\u5BB6\u91CC\u7684\u6811\uFF1F"]],zw={cloud:"\u4E91\u9CB8\u8FC7\u6E21",aurora:"\u51B0\u539F\u6D41\u5149",fire:"\u767E\u706F\u6D6E\u6C34",star:"\u661F\u8F68\u76F8\u9022",bamboo:"\u7AF9\u53F6\u96E8",palace:"\u9C7C\u7FA4\u5165\u6BBF"},Fw={pool:["\u7011\u540E\u7684\u56DE\u58F0",0,8],grove:["\u4F1E\u4E0B\u5FAE\u5149",0,-10],bone:["\u9CB8\u9AA8\u957F\u5ECA",4,7],town:["\u706F\u5E02\u5C3D\u5934",8,0]},Sd=n=>document.querySelector(n),Es=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function sr(){return At.journal||(At.journal={visits:{},wishes:[],display:[],finds:{},turn:0}),At.journal}function Bw(n){return n.blobs.filter(t=>!t.local&&!t.pet)}function Bc(n){return n.d.name||n.d.gift+"\u56E2\u5B50 \xB7 "+(n.i+1)}function Vc(n){let t=sr(),[e,i]=pg[t.turn%pg.length],s=Bw(n);return{id:e,line:i,b:s[(t.turn*5+2)%Math.min(12,s.length)]}}function gg(n,t){let e=Vc(t);return e.id===n?e.b:null}function Vw(n,t,e){let i=sr(),s=Vc(t),r=ii.get(n),o=n===s.id&&s.b.sign===1&&s.b.p.distanceTo(qt[n].p)<r.row[4]+1,a=!i.visits[n];if(!(!a&&!o))return ie(()=>{a&&(i.visits[n]={date:De(),who:Bc(e)}),o&&(i.wishes.push({id:n,friend:s.b.d.id,name:Bc(s.b),date:De(),line:s.line}),i.turn++),a&&i.display.length<5&&i.display.push(n)},{silent:!0}),o&&(s.b.squish=.45,t.burst(s.b.p,16764535)),(o?Bc(s.b)+" \u7684\u5FC3\u613F\u5B9E\u73B0\u4E86":"\u521D\u5230"+r.name)+(a?" \xB7 \u6536\u4E0B\u4E86"+r.item:"")}function xg(n){let t=sr().wishes.filter(e=>e.friend===n.d.id).at(-1);return t?"\u8FD8\u8BB0\u5F97\u4E00\u8D77\u53BB"+ii.get(t.id)?.name+"\u7684\u90A3\u5929\u3002":""}function mg(n){let t=Fn.findIndex(o=>o[0]===n),e=["cloud","aurora","fire","star","palace","bone","forget"].includes(n),i=e?"#9ebdb7":"#456961",s=e?"#304b53":"#efe6cf",r=(o,a,l)=>'<path opacity="'+a+'" fill="'+i+'" d="M0 187'+Array.from({length:64},(c,u)=>{let f=u+l+t*4;return" L"+u*6+" "+(o+Math.sin(f*.24)*18+Math.sin(f*.83)*5+Math.sin(f*1.5)*3)}).join("")+'V190H0Z"/>';return`<svg class="vista" viewBox="0 0 378 215" aria-hidden="true">
    <rect width="378" height="215" fill="${s}"/>
    <circle cx="265" cy="56" r="26" fill="${e?"#ffecd1":"#cb6445"}"/>
    ${r(86,.18,0)}${r(111,.32,9)}${r(136,.66,20)}
    <path fill="${s}" d="M0 141Q100 148 212 140T378 142V215H0Z"/>
    ${Array.from({length:43},(o,a)=>`<path d="M${a*113%378} ${147+a*19%65}h${4+a*13%45}" stroke="${i}" opacity=".36"/>`).join("")}
    <g stroke="${e?"#f3ddab":"#2d403b"}" fill="none"><path d="M80 55q8 -1 13 5q5 -9 14 -8M111 44q6 1 9 5q4 -6 9 -6M134 62q6 1 8 5q3 -4 9 -5"/></g>
    <g transform="translate(144 167)"><path fill="#382e28" d="M-32 -9Q7 -4 39 -11L27 0H-22Z"/>
    <path d="M-14 -9V-61" stroke="#483d2f" stroke-width="2"/><path d="M-12 -57Q8 -42 9 -19H-12Z" fill="#bc5237"/>
    <circle cx="20" cy="-15" r="9" fill="#192226"/><path stroke="white" stroke-width="3" d="M21 -18v4m5 -4v4"/></g>
    </svg>`}function yg(n,t,e,i){let s=Sd("#journal"),r=Sd("#leaves"),o=0;function a(f=0){o=f;let h=sr(),p=Vc(n),x=ii.get(p.id),y=h.wishes.at(-1),g=["\u5C0F\u5FC3\u613F","\u5C71\u6D77\u5FD7","\u5EAD\u4E2D\u98CE\u7269"].map((S,_)=>'<button data-leaf="'+_+'" aria-pressed="'+(_===o)+'">'+S+"</button>").join(""),m="";if(!o)m=`<div class="wish-spread"><div>${mg(p.id)}<h3>${x.name}</h3><p>${x.row[6]}</p></div>
      <section><small>\u4E00\u53EA\u56E2\u5B50\u7684\u5C0F\u5FC3\u613F</small><h3>${Es(Bc(p.b))}</h3>
      <blockquote>\u300C${p.line}\u300D</blockquote>
      <button class="btn cinnabar" id="wish-trip">\u4E00\u8D77\u53BB${x.name}</button>
      <button class="btn ghost" id="wish-next">\u542C\u542C\u522B\u7684\u5FC3\u613F</button>
      <p>${y?"\u4E0A\u56DE\u548C"+Es(y.name)+"\u4E00\u8D77\u5230\u4E86"+ii.get(y.id)?.name+"\u3002":"\u60F3\u53BB\u65F6\u518D\u51FA\u53D1\u3002\u5230\u4E86\u5F53\u5730\uFF0C\u56E2\u5B50\u4F1A\u628A\u98CE\u7269\u634E\u56DE\u5BB6\u3002"}</p></section></div>`;else if(o===1){let S=Object.entries(h.visits).reverse().filter(([_])=>ii.has(_));m='<div class="records">'+(S.length?S.map(([_,b])=>{let v=ii.get(_);return`<article>${mg(_)}<section><small>${Es(b.date)} \xB7 ${Es(b.who)}</small><h3>${v.name}</h3><p>${v.row[6]}</p><button data-travel="${_}">\u518D\u53BB\u770B\u770B\u3000\u2197</button></section></article>`}).join(""):"<p>\u5316\u8EAB\u8D70\u8FDB\u65B0\u5730\u65B9\uFF0C\u6216\u4ECE\u5C71\u6D77\u56FE\u5E26\u4F19\u4F34\u51FA\u53D1\uFF0C\u521D\u89C1\u5C31\u4F1A\u8BB0\u5728\u8FD9\u91CC\u3002\u5355\u7EAF\u8FDC\u773A\u4E0D\u4F1A\u843D\u7B14\u3002</p>")+"</div>",m+="<h3>\u540C\u884C\u4E0E\u5947\u9047</h3>"+[...h.wishes.map(_=>Es(_.date)+"\u3000"+Es(_.name)+" \xB7 "+ii.get(_.id)?.name+"\u3000\u300C"+Es(_.line)+"\u300D"),...Object.entries(h.finds).map(([_,b])=>Es(b)+"\u3000"+Es(_))].reverse().map(_=>"<p>"+_+"</p>").join(""),Object.keys(h.finds).length||(m+="<p>\u542C\u8BF4\u6C34\u5E18\u6D1E\u6DF1\u5904\uFF0C\u9760\u8FD1\u7011\u5E03\u8FD8\u80FD\u542C\u89C1\u56DE\u58F0\u3002</p>")}else m='<h3>\u5EAD\u4E2D\u9648\u5217</h3><p>\u65C5\u884C\u5E26\u56DE\u7684\u98CE\u7269\u4F1A\u653E\u5728\u5EAD\u9662\u7684\u6728\u67B6\u4E0A\u3002\u70B9\u9009\u53EF\u6536\u8D77\u6216\u6446\u653E\uFF0C\u67B6\u4E0A\u53EF\u653E\u4E94\u4EF6\u3002</p><div class="relics">'+Object.keys(h.visits).filter(S=>ii.has(S)).map(S=>'<button aria-pressed="'+h.display.includes(S)+'" data-relic="'+S+'">'+ii.get(S).item+" <small>"+ii.get(S).name+"</small></button>").join("")+'</div><p id="shelf-info">\u5DE5\u4F5C\u53F0\u4E0A\u5B8C\u6210\u7684\u4E8B\u9879\u4F1A\u5F00\u6210\u82B1\uFF0C\u7B14\u8BB0\u5316\u4F5C\u4E66\u518C\uFF0C\u4ECA\u65E5\u4E13\u6CE8\u70B9\u4EAE\u706F\u706B\u3002</p><button class="btn cinnabar" id="see-home">\u56DE\u5EAD\u9662\u770B\u6728\u67B6</button>';r.innerHTML="<nav>"+g+'</nav><div class="leaf-content">'+m+"</div>",s.open||s.showModal()}s.onclick=f=>{let h=f.target.closest("button");if(f.target===s||h?.id==="journal-close"){s.close();return}if(!h)return;let{leaf:p,travel:x,relic:y}=h.dataset,g=sr();if(p!==void 0&&a(+p),h.id==="wish-next"&&(ie(()=>g.turn++,{silent:!0}),a()),(h.id==="wish-trip"||x)&&(s.close(),t(ii.get(x||Vc(n).id).row,!0)),h.id==="see-home"&&(s.close(),e()),y){let m=g.display.includes(y);if(!m&&g.display.length>=5){Sd("#shelf-info").textContent="\u6728\u67B6\u5DF2\u7ECF\u6446\u6EE1\uFF0C\u5148\u6536\u8D77\u4E00\u4EF6\u5427\u3002";return}ie(()=>g.display=m?g.display.filter(S=>S!==y):g.display.concat(y),{silent:!0}),a(o)}};let l="",c=0;function u(f,h,p){if(!f||f.sign<0){l="";return}let x=ne(f.p,1,.45),y=x?.s.id;if(!ii.has(y)||Math.abs(f.p.y-x.y)>2.1){l="";return}l!==y&&(l=y,c=0);let g=c;if(c+=h,g<.36&&c>=.36){let b=Vw(y,n,f);b&&i(b+" \xB7 J \u624B\u8BB0",2900)}let m=Fw[y],S=qt[y].p,_=m&&Math.hypot(f.p.x-S.x-m[1],f.p.z-S.z-m[2])<2?m[0]:null;!_&&c>3&&(y!=="star"||p%15<5)&&(_=zw[y]),_&&!sr().finds[_]&&(ie(()=>sr().finds[_]=De(),{silent:!0}),i("\u5076\u9047 \xB7 "+_+"\u3000\u5DF2\u8BB0\u5165\u624B\u8BB0"),n.burst(f.p,16369808,12))}return{open:a,tick:u}}function vg(n){let t=new Kt,e=new On,i=new je(1,12,8);n.add(t),t.position.set(3.4,0,4.95);let s=new Map;function r(c,u,f,h,p,x,y,g,m=0){s.has(u)||s.set(u,new Pn({color:u,roughness:.7}));let S=new Wt(c,s.get(u));S.position.set(f,h,p),S.scale.set(x,y,g),S.rotation.z=m,t.add(S)}let o="",a=0;function l(){let c=Date.now();if(c<a)return;a=c+400;let u=new Date(c).setHours(0,0,0,0),f=sr(),h=Math.min(18,At.tasks.filter(v=>v.done).length),p=Math.min(12,At.notes?.length||0),x=Math.min(4,At.focus?.sessions?.filter(v=>v.endedAt>=u).length||0),y=[h,p,x,...f.display].join("/");if(o===y)return;o=y,t.clear();let g=7621430,m=15118165,S=16772559,_=12995632,b=3569770;for(let v of[.14,.72])r(e,g,0,v,0,4.5,.09,.8);for(let v of[-1,1])r(e,g,v*2.12,.43,0,.15,.86,.7),r(i,m,v*2.12,.9,0,.1,.1,.1);for(let v=0;v<p;v++)r(e,[b,_,g][v%3],v*.15-1.82,.39,.05,.13,.39+.09*Math.sin(v),.45);for(let v=0;v<x;v++){let M=.26+v*.48;r(i,m,M,.39,0,.16,.19,.16),r(e,_,M,.58,0,.29,.055,.29)}for(let v=0;v<h;v++){let M=-2.3+v*.26,A=.19+.08*Math.sin(v*4);r(e,b,M,A*.5,.56,.026,A,.026);for(let k=0;k<5;k++)r(i,v%2?S:16750481,M+.065*Math.sin(k*1.26),A+.065*Math.cos(k*1.26),.58,.065,.066,.045);r(i,m,M,A,.62,.033,.033,.035)}f.display.forEach((v,M)=>{let A=(M-(f.display.length-1)*.5)*.79,k=ii.get(v)?.item||"";if(r(e,m,A,.8,0,.66,.065,.55),/贝|扇|鳞|羽/.test(k))for(let w=-3;w<=3;w++)r(i,w%2?S:15115134,A+.22*Math.sin(.36*w),.91+.22*Math.cos(.36*w),0,.069,.21,.1,-w*.36);else if(/菇|伞|铃|灯/.test(k))r(e,g,A,1.08,0,.05,.54,.05),r(i,/菇/.test(k)?8421045:_,A,1.28,0,.32,.19,.32),r(i,m,A,1.07,0,.118,.129,.118);else if(/竹|树|松|枝|珊瑚|剑/.test(k))for(let w=-2;w<=2;w++)r(i,/珊瑚|枫/.test(k)?_:b,A+w*.086,1.1,0,.078,.34,.08,-w*.3);else/瓶|船|莲/.test(k)?(r(i,b,A,1.05,0,.24,.24,.24),r(i,S,A,1.29,0,.13,.15,.13)):(r(i,/珠|玉/.test(k)?S:6799034,A,1.09,0,.25,.27,.25),r(i,m,A,1.09,0,.3,.025,.3,.5))})}return{sync:l,rack:t}}function _g(n){let t=new Pn({vertexColors:!0,flatShading:!0}),e=[],i=new Gt,s=new ti(384,256),r=new Mn,o=new ve,a=new Wn(W(0,1,0),-Ft),l=-1,c=new en({uniforms:{reflection:{value:s.texture},vp:{value:o},rain:{value:0},time:{value:0},night:{value:0},wake:{value:W()}},transparent:!0,side:Pe,depthWrite:!1,vertexShader:`
      attribute float depth;
      varying float shore;
      varying vec3 point;
      uniform float time;
      void main(){
        point=position;
        float w=sin(position.x*1.41+time*1.6)+sin(position.z*1.83+time)+.65*cos(position.x*.65-position.z*.78+time);
        point.y+=.046*w;
        shore=depth;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      uniform float time,night,rain;
      uniform mat4 vp;
      uniform sampler2D reflection;
      uniform vec3 wake;
      varying float shore;
      varying vec3 point;
      void main(){
        vec2 p=point.xz;
        float ripple=sin(2.8*p.x+sin(1.3*p.y+time)*1.8+time)+sin(5.2*p.y+time*1.7+cos(p.x*.85));
        float edge=1.-smoothstep(.0,.64,abs(shore-.42+.11*ripple));
        float d=distance(p,wake.xz);
        float ring=(1.-smoothstep(.3,2.3,d))*smoothstep(.62,1.,cos(d*9.-time*5.));
        float fres=pow(1.-abs(normalize(cameraPosition-point).y),3.);
        vec3 col=mix(vec3(.115,.57,.48),vec3(.025,.255,.32),smoothstep(.4,9.,shore));
        col+=vec3(.048,.1,.105)*sin(p.x*.16+p.y*.13+.21*time);
        col=mix(col,vec3(.61,.79,.8),fres*.82);
        if(rain>0.){
          vec4 coord=vp*vec4(point,1.);
          vec2 uv=coord.xy/coord.w*.5+.5+vec2(.003,.008)*ripple;
          col=mix(col,texture2D(reflection,uv).rgb,.37+.25*fres);
        }
        col+=vec3(.7,.8,.77)*(.56*edge+ring*.83+.5*smoothstep(1.8,2.,ripple));
        col=mix(col,vec3(.74,.8,.76),smoothstep(48.,148.,distance(cameraPosition,point)));
        gl_FragColor=vec4(col*mix(vec3(1.),vec3(.09,.18,.32),night),.68+.25*fres);
        #include <colorspace_fragment>
      }`});for(let _=0;_<$s-1;_+=24)for(let b=0;b<zn-1;b+=24){let v=Math.min(zn-b-1,24),M=Math.min($s-_-1,24),A=[],k=[],w=[],E=[],T=[];for(let U=0;U<=M;U++)for(let R=0;R<=v;R++){let G=(b+R)*hn-Fe,J=(_+U)*hn-Be,B=xi[(_+U)*zn+b+R];A.push(G,B,J),T.push(G,Ft,J),w.push(Ft-B),i.setHex(B<Ft-4?2646635:B<Ft+1.6?14860944:J<-94&&G<22?13032926:G<-170&&J>35?13669738:B>14?8688009:8558444),i.multiplyScalar(.9+.1*Math.sin(G*1.71+J*.97)),k.push(i.r,i.g,i.b);let K=U*(v+1)+R;R<v&&U<M&&E.push(K,K+v+1,K+1,K+1,K+v+1,K+v+2)}let C=new Kt;for(let U of[!1,!0]){if(U&&Math.max(...w)<0)continue;let R=new Ue;R.setAttribute("position",new _e(U?T:A,3)),U?R.setAttribute("depth",new _e(w,1)):R.setAttribute("color",new _e(k,3)),R.setIndex(E),U||R.computeVertexNormals();let G=new Wt(R,U?c:t);C.add(G)}n.add(C),e.push({tile:C,x:(b+v*.5)*hn-Fe,z:(_+M*.5)*hn-Be})}let u=new Kt,f=new Pn({color:7880235,flatShading:!0});function h(_,b,v,M,A,k,w,E=f){let T=new Wt(new On(M,A,k),E);T.position.set(_,b,v),T.rotation.x=w,u.add(T)}let p=new re({color:16761705});h(0,-.16,0,1.26,.26,2.86,0);for(let _ of[-1,1])h(.61*_,.015,0,.09,.34,2.91,0),h(.61*_,.19,0,.11,.033,2.92,0,p),h(0,.055,1.65*_,1.27,.24,.7,-_*.54),h(0,.062,.8*_,1.3,.075,.26,0);h(0,.48,1.64,.048,.78,.048,0),h(0,.93,1.64,.22,.29,.22,0,p),n.add(u);let x=new Ie(new qn(1),new re,84),y=new Ee;x.frustumCulled=!1,n.add(x);for(let _=0;_<84;_++)x.setColorAt(_,i.setHex([16757855,16772576,7329744][Math.floor(_/2)%3]));let g=!1,m=0,S=Array.from({length:9},()=>W());return{update(_,b,v,M,A,k,w){let E=w||v?.p.y<Ft-.85||b.position.y<Ft-.1;g=!!E;let T=A?113:157;for(let{tile:U,x:R,z:G}of e)U.visible=Math.hypot(R-M.x,G-M.z)<T,U.children[1]&&(U.children[1].visible=!E);c.uniforms.time.value=_,c.uniforms.night.value=k?1:0,c.uniforms.wake.value.copy(v?.swim?v.p:W(-600,0,0)),u.visible=!!(v?.boat&&v.root.visible),u.visible&&(u.position.copy(v.p),u.position.y+=.045*Math.sin(_*2.8),u.rotation.set(.04*Math.sin(_*2.4),v.facing,.045*Math.sin(_*2),"YXZ"));let C=v?.swim&&!v.boat&&v.d.gift==="\u5FA1\u6C34";if(x.visible=!!E||C,x.visible){x.count=E?84:18;for(let U=0;U<x.count/2;U++){let R=_*.42+U*.21,G=5+U%8*.83;if(y.position.set(M.x+Math.cos(R)*G,Xt(M.y+1+Math.sin(U*3)*2.3,Ft-11,Ft-1),M.z+Math.sin(R)*G),y.rotation.set(.12*Math.cos(R),-R,0),C&&U<S.length){let J=v.facing,B=1+U*.47,K=(U%2?1:-1)*(1.05+.13*U)+.38*Math.cos(_*2+U),Q=y.position.set(v.p.x-B*Math.sin(J)+K*Math.cos(J),Math.min(Ft-.2,v.p.y+.63+.42*Math.sin(_*2+U)),v.p.z-B*Math.cos(J)-K*Math.sin(J)),I=S[U],L=Q.clone().sub(I);L.lengthSq()>18**2?I.copy(Q):I.lerp(Q,1-Math.exp(-(_-m)*(8-U*.47))),y.position.copy(I),y.rotation.y=Math.atan2(L.x,L.z)}y.scale.set(.095,.15,.35),y.updateMatrix(),x.setMatrixAt(U*2,y.matrix),y.translateZ(-.34),y.rotateY(Math.sin(_*8+U)*.6),y.scale.set(.04,.14,.13),y.updateMatrix(),x.setMatrixAt(U*2+1,y.matrix)}m=_,x.instanceMatrix.needsUpdate=!0}},reflect(_,b,v,M){if(c.uniforms.rain.value=M&&!g?1:0,!c.uniforms.rain.value||_-l<.11)return;l=_,r.copy(v),r.position.y=2*Ft-v.position.y;let A=v.getWorldDirection(W());A.y*=-1,r.up.y*=-1,r.lookAt(r.position.clone().add(A)),r.updateMatrixWorld(),o.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let k=b.clippingPlanes;b.clippingPlanes=[a];for(let{tile:w}of e)w.children[1]&&(w.children[1].visible=!1);b.setRenderTarget(s),b.render(n,r),b.setRenderTarget(null);for(let{tile:w}of e)w.children[1]&&(w.children[1].visible=!0);b.clippingPlanes=k},get underwater(){return g}}}var Gc={mist:"\u9752\u7EFF\u5C71\u6C34",line:"\u58A8\u97F5",rain:"\u70DF\u96E8\u6C5F\u5357",night:"\u6708\u4E0B\u4E39\u9752"},Ga=[["bleed","\u7B14\u8FF9\u6655\u67D3",0,1,.05,.56],["ink","\u58A8\u8272\u6D53\u5EA6",0,1,.05,.76],["fog","\u4E91\u96FE\u6D53\u5EA6",0,1,.05,.5],["pigment","\u8272\u5F69\u6D53\u5EA6",0,1.6,.05,1],["brush","\u62D6\u5C3E\u957F\u5EA6",.3,3,.1,1],["fade","\u6D88\u6563\u65F6\u95F4\uFF08\u79D2\uFF09",.5,12,.5,3]],bd=Object.fromEntries(Ga.map(([n,,,,,t])=>[n,t]));function wg(n,t,e){let i=new ti(1,1,{minFilter:mn,magFilter:mn}),s=new Eo,r=new To(-1,1,1,-1,0,1),o={src:{value:i.texture},clock:{value:0},style:{value:0}};for(let l of["pigment","ink"])o[l]={value:1};let a=new en({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 st;
    uniform sampler2D src;
    uniform float clock,pigment,style,ink;
    float hash(vec2 p){
      vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float value(vec3 c){return dot(c,vec3(.26,.65,.09));}
    void main(){
      vec2 p=gl_FragCoord.xy;
      vec3 col=sqrt(max(vec3(0.),texture2D(src,st).rgb));
      float density=clamp(1.-value(col),0.,1.);
      float y=value(col);
      if(style==1.){
        col=mix(vec3(.052,.079,.083),vec3(1.,.99,.946),smoothstep(.045,.995,y));
      }else if(style==3.){
        col=col*vec3(.82,.91,1.12)+vec3(.014,.034,.08)*(1.-y);
        if(col.r>col.b*1.15)col*=vec3(1.26,1.08,.94);
      }else{
        float green=smoothstep(-.04,.055,col.g-col.r);
        vec3 dye=mix(vec3(.049,.014,-.038),vec3(-.079,.028,.026),green);
        col+=dye*4.*y*(1.-y);
        col=mix(col,vec3(1.,.991,.944),smoothstep(.65,1.,y)*.3);
        if(style==2.){
          col=mix(col,vec3(.74,.82,.8),.16);
          col=mix(vec3(value(col)),col,.66);
          vec2 rain=vec2(p.x+p.y*.15,p.y+clock*405.);
          float streak=hash(floor(rain/vec2(1.4,26.)));
          col+=smoothstep(.987,1.,streak)*.23*sin(fract(rain.y/26.)*3.14159);
        }
      }
      col=mix(vec3(value(col)),col,pigment);
      col-=density*(ink-.76)*.18;
      gl_FragColor=vec4(clamp(col,0.,1.),1.);
    }`});return s.add(new Wt(new xn(2,2),a)),function(c,u,f){let{width:h,height:p}=n.domElement,x=f==="high"||f!=="low"&&h*p<=21e5,y=n.capabilities.isWebGL2&&x?4:0;i.samples!==y&&(i.dispose(),i.samples=y),(h!==i.width||p!==i.height)&&i.setSize(h,p),o.clock.value=c,o.style.value=Object.keys(Gc).indexOf(u.universe);for(let g of["pigment","ink"])o[g].value=u[g]??bd[g];n.setRenderTarget(i),n.render(t,e),n.setRenderTarget(null),n.render(s,r)}}var Mg={\u666E\u901A:4542539,\u5FA1\u98CE:2655861,\u5FA1\u91D1:13996067,\u9041\u5F71:3283012,\u5FA1\u6C34:1474458,\u7F29\u5730:10237224};function Sg(n){let e=new xn(1,1),i=new qs(new Float32Array(12288*4),4);e.setAttribute("stamp",i);let s=new en({uniforms:{bleed:{value:bd.bleed}},transparent:!0,depthWrite:!1,side:Pe,vertexShader:`
      attribute vec4 stamp;
      varying vec4 pen;varying vec2 q;varying vec3 tint;
      void main(){
        q=uv*2.-1.;pen=stamp;tint=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec4 pen;varying vec2 q;varying vec3 tint;
      uniform float bleed;
      float rand(vec2 p){return fract(sin(dot(p,vec2(41.2,87.6)))*7521.24);}
      void main(){
        float r=rand(floor(q*53.)+pen.z);
        float brush=rand(vec2(floor(q.x*45.+sin(q.y*3.+pen.z)),pen.z));
        vec2 tip=q;
        if(pen.w==1.)tip.x*=1.+.24*q.y+.09*sin(5.*q.y+pen.z);
        float d=length(tip)+bleed*(.16*(r-.5)+.1*sin(atan(q.y,q.x)*9.+pen.z));
        if(pen.w==2.)d=max(abs(q.x),abs(q.y))+.09*r;
        float opacity=1.-smoothstep(.85-.5*bleed,.98,d);
        if(pen.w==1.)opacity*=mix(.14,1.,smoothstep(.1,.45,brush-.19*q.y));
        if(pen.w==2.)opacity=(1.-smoothstep(.83,.94,d))*smoothstep(.52,.67,d)+.24*opacity;
        if(pen.w==3.)opacity*=.42+.56*smoothstep(.35,.68,d);
        if(pen.w==4.)opacity=(1.-smoothstep(.52,.9,abs(q.y)))*(1.-smoothstep(.4,.91,abs(q.x)+.52*abs(q.y)));
        if(pen.w==5.)opacity=1.-smoothstep(.05,.16,abs(d-.75));
        gl_FragColor=vec4(tint,opacity*pen.x);
        #include <colorspace_fragment>
      }`}),r=new Ie(e,s,12288),o=new Ee,a=new Gt;r.setColorAt(0,a);let l=[r.instanceMatrix,r.instanceColor,i];for(let g of l)g.setUsage(Yi);r.frustumCulled=!1,r.count=0,r.renderOrder=3,n.add(r);let c=new WeakMap,u=[],f=[],h=0;function p(g,m,S,_,b,v,M,A,k,w=0,E=0){let T=A?f:u;A&&T.length>=8192&&T.splice(0,256),T.push({p:g.clone(),w:m,l:S,angle:_,alpha:b,kind:v,c:M,slope:w,drift:E,seed:Math.random()*51,born:h,life:k})}function x(g,m,S,_,b=!1){p(g,.98,.98,.19,.82,b?2:3,m,S,_);for(let v=0;v<7;v++){let M=v*2.4,A=.28+Math.random()*.53,k=.07+.21*Math.random();p(g.clone().add(W(Math.cos(M)*A,0,Math.sin(M)*A)),k,k,0,.68,0,m,S,_)}}function y(g,m,S,_,b,v,M){h+=g;let A=b.bleed??bd.bleed;s.uniforms.bleed.value=A;let k=b.fade??3,w=b.brush??1;for(let T of m.blobs){let C=T===S;if(T.host||T.distant||!C&&(b.others===!1||T.p.distanceToSquared(_)>(M?13:26)**2)){c.delete(T);continue}let U=T.p.clone();U.y+=T.sign*.085,T.swim&&U.y>Ft-.8&&(U.y=Ft+.13);let R=T.floor&&!T.hop&&!T.fly,G=C&&v,J=Mg[T.d.gift]||Mg.\u666E\u901A,B=c.get(T),K={p:U,dry:R,swim:T.swim,last:B?.last??0,travel:B?.travel||0};if(c.set(T,K),!B)continue;let Q=U.clone().sub(B.p),I=Q.length(),L=I/g,z=C?k:Math.min(1.4,k*.62);if(C&&T.d.gift==="\u7F29\u5730"&&T.cast>0&&I>1.1){x(B.p,J,G,z,!0),x(U,J,G,z,!0);continue}if(I>5||I>g*66)continue;if(R!==B.dry||T.swim!==B.swim){let ut=R||T.swim?U:B.p;C?x(ut,J,G,z):p(ut,.71,.71,0,.28,3,J,!1,.7)}if(!R&&!T.swim&&T.d.gift==="\u5FA1\u6C34"&&Math.abs(Q.y)>.012){h-B.last>.072&&(p(U,.22,.27,0,.42,3,J,!1,.65),K.last=h);continue}if(I<.006){if(B.dir&&C){let ut=Math.atan2(B.dir.x,B.dir.z);p(U.clone().addScaledVector(B.dir,.19),.18,.68,ut,.74,1,J,G,z)}h-B.last>(C?1.6:4)+T.phase*.09&&(p(U,.67,.67,0,C?.17:.07,3,J,!1,1.6),c.get(T).last=h);continue}if(!C&&h-B.last<(M?.23:.13))continue;c.get(T).last=h;let V=Math.atan2(Q.x,Q.z),H=L>6,et=Math.atan2(Q.y,Math.hypot(Q.x,Q.z)),vt=Q.multiplyScalar(1/I);K.dir=vt,K.travel+=I;let _t=T.d.gift,Mt=T.swim||_t==="\u5FA1\u6C34",Ct=(C?.5:.32)*(.86+.14*Math.sin(K.travel*3)+.18*Math.min(L/15,1))*(T.shading?1.4:1),Lt=Mt?3:H||_t==="\u5FA1\u98CE"||_t==="\u9041\u5F71"?1:0,Dt=W(Math.cos(V),0,-Math.sin(V)),ft=U.clone().lerp(B.p,.5),he=Math.floor(K.travel/.42),zt=he!==Math.floor(B.travel/.42),X=H||Mt||G?Ct:Ct*.54,nt=C?H?.91:G?.7:.37:.21;if(p(ft,X,C?I*1.26+.32*w:.31,V,nt,Lt,J,G,z,et,Mt?.36:0),C&&zt&&!H&&!Mt&&R&&p(U.clone().addScaledVector(Dt,he%2?.1:-.1),Ct*.63,.4,V,.56,0,J,G,z,et),C&&T.swim&&zt&&p(U,.9,.9,0,.45,5,J,!1,1.2,0,.3),C&&B.dir&&Math.abs(B.dir.dot(Dt))>.08&&B.dir.dot(vt)>-.94){let ut=B.dir.clone().add(vt).normalize(),Z=B.p.clone().addScaledVector(B.dir,.24).addScaledVector(vt,-.24);p(Z,Ct*.45,.79,Math.atan2(ut.x,ut.z),.6,1,J,G,z,et)}if(C&&(H||_t==="\u5FA1\u91D1"||_t==="\u5FA1\u98CE"||_t==="\u9041\u5F71")){let ut=ft.clone().addScaledVector(Dt,Ct*(.54+.17*Math.sin(K.travel*3))),Z=_t==="\u5FA1\u91D1",D=_t==="\u5FA1\u98CE";if(p(ut,Ct*(D?.25:.16),I*1.2+.28,V,.72,1,Z?16768633:D?7983549:J,G,z,et),zt){let P=U.clone().addScaledVector(Dt,-Ct*(.47+Math.random()));p(P,D?.13:.105,D?.42:.16,V+Math.sin(he)*.9,.92,Z||D?4:0,Z?16764499:J,G,z,et)}}}let E=0;for(let T=u.length-1;T>=0;T--){let C=u[T];(h-C.born>=C.life||T<u.length-4e3)&&(u[T]=u.at(-1),u.pop())}for(let T of[f,u])for(let C of T){if(C.p.distanceToSquared(_)>140**2)continue;let U=T===f?0:(h-C.born)/C.life,R=1+U*(C.kind===5?2.7:A*(C.kind===3?4.6:.85));o.position.copy(C.p),o.rotation.set(-Math.PI/2-C.slope,C.angle,0,"YXZ"),C.drift&&(o.position.x+=C.drift*U),C.kind===4&&T===u&&(o.position.y+=.35*Math.sin(U*Math.PI),o.rotation.y+=U*1.4),o.scale.set(C.w*R,C.l*R,1),o.updateMatrix(),r.setMatrixAt(E,o.matrix),r.setColorAt(E,a.setHex(C.c)),i.setXYZW(E++,C.alpha*(b.ink??.76)*(1-U)**1.7,U,C.seed,C.kind)}if(r.count=E,E)for(let T of l)T.clearUpdateRanges(),T.addUpdateRange(0,E*T.itemSize),T.needsUpdate=!0}return{update:y,clear(){f.length=u.length=0,r.count=0}}}function bg(){let n=0,t=!1,e=0;return{clear(){n=e=0,t=!1},reverse(){t||(n=Math.PI),t=!0},step(i,s,r,o,a=!1){if(r<-.5&&!t&&this.reverse(),t=r<-.5,n>0){let l=a?n:Math.min(n,o*6.1);return i.yaw+=l,n-=l,e=0,0}return e+=(-Math.max(-1,Math.min(s,1))*2.36-e)*(1-Math.exp(-18*o)),Math.abs(e)<.003&&(e=0),i.yaw+=e*o,Math.min(1,Math.abs(r))}}}function Tg(n,t,e,i){let s=()=>document.pointerLockElement===n,r=!1,o=!1,a=!1;function l(){a=o=r=!1,s()&&document.exitPointerLock()}function c(){if(t()&&(a=!0,!(r||s()||!n.requestPointerLock))){r=!0;try{n.requestPointerLock()?.catch(()=>{r=!1})}catch{r=!1}}}return document.addEventListener("pointerlockerror",()=>{r=!1}),document.addEventListener("pointerlockchange",()=>{if(s()){if(!r||!t()){l();return}r=!1,o=!0}else o&&(o=!1,i())}),document.addEventListener("mousemove",u=>{!a||u.altKey||!t()||!s()&&u.target!==n||e(u.movementX,u.movementY)}),{lock:c,unlock:l,locked:s}}var Ag=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],Td=(n,t)=>(Math.round(Math.atan2(n,-t)*180/Math.PI)+360)%360,Hc=n=>Ag[Math.round(n/45)%8]+" "+n+"\xB0";function Gw(n){let t,e=1/0;for(let r of yi){let o=r.b.x-n.x,a=r.b.z-n.z,l=o*o+a*a;l<e&&(e=l,t=r)}let{x:i,z:s}=t.b;return{dock:t,distance:Math.sqrt(e),degrees:Td(i-n.x,s-n.z)}}function Eg(){return`<svg viewBox="-50 -50 100 100" aria-hidden="true">
    <circle r="48" fill="#fff7e2" stroke="#775b38" stroke-width="1.4"/>
    <circle r="45" fill="#213e3b" stroke="#d9ad6c"/>
    <circle r="27" fill="#fcf2d8" stroke="#d9ad6c" stroke-width="2"/>
    ${Array.from({length:32},(n,t)=>'<path d="M0 26V'+(t%4?23:21)+'" stroke="#b48b52" transform="rotate('+t*11.25+')"/>').join("")}
    <g class="spoon">
      <path d="M-2 0Q-2 10 -4 17L0 25L4 17Q2 10 2 0Z" fill="#b73721"/>
      <ellipse cy="-7" rx="9" ry="11" fill="#355554" stroke="#945e2a"/>
      <path d="M-5 -5Q-6 -13 2 -14" fill="none" stroke="#efe1ac" stroke-width="2" stroke-linecap="round"/>
    </g>
    ${[0,90,180,270].map((n,t)=>'<text text-anchor="middle" y="6" transform="rotate('+n+") translate(0 -36) rotate("+-n+')" fill="'+(t===2?"#ffad83":"#fff6dc")+'">'+Ag[t*2]+"</text>").join("")}
  </svg>`}function Cg(){let n=document.querySelector("#sinan");n.innerHTML=Eg()+"<div><b></b><span hidden><i>\u2191</i><span></span></span></div>",document.querySelector("#map-sinan").innerHTML=Eg();let t=n.querySelectorAll("text"),e=n.querySelector(".spoon"),i=n.querySelector("b"),s=n.querySelector("b + span"),r=s.querySelector("i"),o=s.querySelector("span"),a=0,l;function c(u,f,h){a=Td(-u.x,-u.z),l!==a+f*360&&(l=a+f*360,i.textContent=Hc(a),e.setAttribute("transform","rotate("+-a*f+")"),t.forEach((g,m)=>{let S=(90*m-a)*f;g.setAttribute("transform","rotate("+S+") translate(0 -36) rotate("+-S+")")}));let p=h?.floor&&ne(h.p,h.sign)?.s;if(s.hidden=!h?.swim&&!p?.dock,s.hidden)return;let x,y;if(p?.dock)x=Td(-p.ux,-p.uz),y="\u6CBF\u5761\u4E0A\u5CB8";else{let g=Gw(h.p);x=g.degrees,y=g.distance<2&&h.p.y<Ft-.85?"\u4E0A\u6D6E\u9760\u5CB8":"\u4E0A\u5CB8 "+Math.ceil(g.distance)+" \u7C73"}r.style.transform="rotate("+(x-a)*f+"deg)",o.textContent!==y&&(o.textContent=y)}return{update:c,get degrees(){return a}}}var Ei=n=>document.querySelector(n),Yo=new Map([["home",["home",0,0,0,9,"\u6816\u58A8\u5EAD","\u8336\u684C\u3001\u5F39\u83B2\u3001\u53E4\u6811\u548C\u4E09\u5C42\u542C\u98CE\u9601\u3002"]],...Fn.map(n=>[n[0],n])]),Hw={turn:[-11,6],gate:[14,-3],in:[-4,7],pool:[60,10],falls:[62,-16],west:[-23,-3],teaHill:[32,-20],elbow:[101,0],bend:[91,33],reef:[48,39],reed:[8,35],town:[-87,20],maple:[-54,41],ferry:[-28,23],mirror:[36,75],lotusLake:[-10,68],snow:[-55,-55],temple:[-12,-79],star:[30,-64],steps:[-12,-41],ridge:[58,-48],east:[98,-36],bamboo:[-49,-16],ruin:[-92,-25],mill:[-146,-19],bell:[-190,25],port:[144,-38]};function zr(n){let t=qt[n].p;return Hw[n]||[t.x,t.z]}function Rg(n,t=1){let e=ne(n,t,1)?.s;if(e?.a&&!e.dock){let l=zr(e.from.id),c=zr(e.to.id),u=Xt(((n.x-e.a.x)*e.ux+(n.z-e.a.z)*e.uz)/e.len,0,1);return l.map((f,h)=>f+(c[h]-f)*u)}let i=e?.r?e.id:[...Yo.keys()].sort((l,c)=>qt[l].p.distanceToSquared(n)-qt[c].p.distanceToSquared(n))[0],s=qt[i].p,[r,o]=zr(i),a=e?.r?1:Xt(2-s.distanceTo(n)/17,0,1);return[n.x+(r-s.x)*a,n.z+(o-s.z)*a]}function Pg(n){let t=Ei("#route-map"),e=Ei("#atlas"),i="home",s,r=[...Bu,["home","west"],["home","turn"],["home","gate"],["home","in"]],o=Ei("#atlas-find");o.replaceChildren(...Array.from(Yo,([x,y])=>new Option(y[5],x))),o.onchange=()=>{h(o.value),a()};function a([x,y]=zr(i)){let g=t.parentElement,m=t.viewBox.baseVal;g.scrollLeft=t.clientWidth*(x-m.x)/m.width-g.clientWidth/2,g.scrollTop=t.clientHeight*(y-m.y)/m.height-g.clientHeight/2}let l='<path class="continent" d="M-287 -52 Q-230 -125 -183 -94 Q-207 -175 -94 -224 L-24 -174 Q15 -157 57 -180 Q169 -217 146 -117 Q109 -79 119 -34 L95 57 Q39 88 -7 81 Q-36 108 -101 81 Q-160 169 -203 107 Q-303 108 -287 -52Z"/>'+Array.from({length:48},(x,y)=>{let g=-225+y*73%303,m=-154+y*29%240,S=8+y%13;return'<path class="peak" d="M'+g+" "+m+"l12 -"+S+" 10 "+S+' -7 -4 -4 -3 -6 5Z"/>'}).join("")+Array.from({length:32},(x,y)=>'<path class="wave" d="M'+(-242+y*109%490)+" "+(128+y*47%94)+'q7 -5 13 0t13 0"/>').join("");t.innerHTML=l+r.map(([x,y])=>'<path d="M'+zr(x)+" L"+zr(y)+'"/>').join("")+'<g class="dock-marks">'+yi.map(({b:x,deck:y})=>{let[g,m]=Rg(x);return'<path transform="translate('+g+" "+m+')" d="M0 -4L3.6 0L0 4L-3.6 0Z"><title>'+y.name+" \xB7 \u4E0A\u5CB8\u70B9</title></path>"}).join("")+"</g>"+Array.from(Yo.values(),([x,y,g,m,S,_])=>{let[b,v]=zr(x);return'<g data-zone="'+x+'" tabindex="0" role="button" aria-label="'+_+'" transform="translate('+b+" "+v+')"><circle class="'+(g<Ft?"abyss":wn.has(x)?"far":"")+'" r="'+(x==="home"?6:3.8)+'"/><text y="'+(x==="bend"?-8:13)+'">'+_+'</text><rect x="-15" y="'+(x==="bend"?-16:-6)+'" width="30" height="21" fill="transparent"/></g>'}).join(""),t.insertAdjacentHTML("beforeend",`<g id="atlas-pin" role="img">
    <circle class="halo" r="8.5"/><path class="direction" d="M0 -17L-6 -7Q0 -10 6 -7Z"/>
    <circle r="7"/><text y="3.3">\u6211</text>
  </g>`);let c=Ei("#atlas-pin"),u=Ei("#atlas-locate"),f=Ei("#dock-toggle");f.onclick=()=>{let x=t.classList.toggle("hide-docks");f.setAttribute("aria-pressed",String(!x))};function h(x){i=x,o.value=x;let[,,,,,y,g]=Yo.get(x),m=s.towns.find(S=>S.group.id===x);Ei("#station").textContent=y+" \xB7 "+(m?m.group.count+" \u53EA\u5E38\u4F4F\u56E2\u5B50":"\u5BB6\u4E2D "+s.family+" \u53EA"),Ei("#description").textContent=g+(At.journal?.visits?.[x]?"\u3000\u5DF2\u6536\u5165\u624B\u8BB0":"");for(let S of t.querySelectorAll("g[data-zone]"))S.classList.toggle("hot",S.dataset.zone===i)}function p(x){let y=x.target.closest("g[data-zone]");y&&h(y.dataset.zone)}t.onclick=p,t.onkeydown=x=>{(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),p(x))},Ei("#atlas-close").onclick=()=>e.hidden=!0;for(let x of["inspect","journey"])Ei("#"+x).onclick=()=>{e.hidden=!0,n(Yo.get(i),x==="journey")};return(x,y,g,m,S)=>{if(!e.hidden){e.hidden=!0;return}s=x,e.hidden=!1,Ei("#atlas-total").textContent=Fn.length+" \u5904\u5916\u666F \xB7 "+s.family+" \u53EA\u5E38\u9A7B\u6BCF\u5904";let _=[...Yo.keys()].sort((M,A)=>qt[M].p.distanceToSquared(y)-qt[A].p.distanceToSquared(y))[0],[b,v]=Rg(y,m?.sign);Ei("#map-heading").textContent="\u89C6\u7EBF "+Hc(S),c.setAttribute("transform","translate("+b+" "+v+")"),c.querySelector(".direction").setAttribute("transform","rotate("+S+")"),c.querySelector("text").textContent=g?"\u6211":m?"\u5B83":"\u89C6",u.textContent=g?"\u6211\u7684\u4F4D\u7F6E":m?"\u8DDF\u62CD\u4F4D\u7F6E":"\u5F53\u524D\u89C6\u70B9",c.setAttribute("aria-label",u.textContent+"\uFF0C\u89C6\u7EBF "+Hc(S)),u.onclick=()=>{h(_),a([b,v])},u.onclick();for(let M of t.querySelectorAll("g[data-zone]"))M.classList.toggle("seen",!!At.journal?.visits?.[M.dataset.zone])}}function Lg(n){let{rock:t,block:e,pole:i,face:s,disk:r,chunk:o,tree:a,pine:l,glow:c,roof:u,pavilion:f,lantern:h,moving:p,rand:x}=n,y=6635314,g=3558226,m=12404277,S=16180669,_=16100688,b=5539707,v=Math.PI*2;function M(T,C,U,R,G){let J=o(T);J.position.set(C,U,R),J.userData.dynamic=!0,p.push(B=>G(J,B))}function A(T,C,U,R){let G=R?7:3;i(W(T,C,U),W(T,C+G,U),R?1.5:.4,y,.32),o("\u8F6E\u67B6");let J=(B,K)=>W(Math.sin(B)*K,Math.cos(B)*K,0);for(let B=0;B<16;B++){let K=B*v/16;if(!(R&&B%4)){if(R)s(J(K,.36),J(K,4),J(K+.32,3.9),J(K+.16,.76),S);else{i(J(K,2.8),J(K+v/16,2.8),.14,y);let Q=J(K,2.8);e(Q.x,Q.y,0,.45,.35,1.25,y)}i(W(),J(K,R?4:2.8),.083,_)}}M("\u98CE\u6C34\u8F6E",T,C+G,U+.83,(B,K)=>B.rotation.z=K*(R?.67:.26))}function k(T,C,U,R){t(T,C+.36,U,3*R,.65*R,1*R,y,0,!0),i(W(T,C,U),W(T,C+5*R,U),.077,y);for(let G=0;G<5;G++){let J=C+(1.3+G*.69)*R,B=(3.2-.25*G)*R;e(T,J,U+.12*Math.sin(G),B,.72*R,.11,G%2?13592386:m),e(T,J-.3*R,U+.16,B+.14,.053,.1,y)}}function w(T,C,U){for(let R=0;R<20;R++){let G=J=>W(T+3.8*Math.cos(J*Math.PI/20),C+5.7*Math.sin(J*Math.PI/20),U);i(G(R),G(R+1),.42,R%5?12044469:_)}}function E(T,C,U,R){i(W(T,C,U),W(T+.25,C+R,U),R*.12,S,R*.07),t(T+.25,C+R,U,R*.49,R*.25,R*.49,7828644,0,!0);for(let G=0;G<6;G++)t(T+.25+R*.28*Math.cos(G),C+R*1.2,U+R*.28*Math.sin(G),.15,.1,.15,S);c(W(T+.25,C+R*.89,U+.6),R*.72,7530206)}for(let[T,C,U,R,G,J,,,B]of Do){let K=R-G*.5;(B==="whale"||T==="mirrorSky")&&(i(W(C,U-9,R),W(C,U-.04,R),1,g,G),r(C,U,R,G,T==="mirrorSky"?9359315:13492445));let Q=yi.filter(I=>I.deck.id===T);for(let I=0;I<31;I++){let L=I*2.4,z=G*(.66+.28*x()),V=C+z*Math.cos(L),H=R+z*Math.sin(L);if(H>R&&Math.abs(V-C)<G*.6||Q.some(({ux:vt,uz:_t})=>(V-C)*vt+(H-R)*_t>0&&Math.abs((V-C)*_t-(H-R)*vt)<3))continue;let et=.53+x()*1.22;if(["ice","aurora","meteor"].includes(B))i(W(V,U,H),W(V+et*.71,U+et*4.6,H),et*.82,I%2?8305340:13101038,.03);else if(["grove","hollow","spa","bell","mill"].includes(T)&&I%3===0)l(V,U,H,et*1.45);else if(B==="mushroom"&&I%2)E(V,U,H,et*2);else if(B==="lantern"||B==="spirit")e(V,U+.36,H,.51,.68,.51,B==="spirit"?4704955:_),e(V,U+.04,H,.73,.12,.73,y),c(W(V,U+.47,H),2.3,B==="spirit"?6483695:16755779);else if(B==="reed")for(let vt=0;vt<8;vt++){let _t=W(V+x(),U+1+x(),H+x());i(W(_t.x-.38,U,_t.z),_t,.03,11182167),t(_t.x,_t.y,_t.z,.14,.35,.14,S)}else if(B==="coral"||B==="palace"||B==="bone")for(let vt=-2;vt<=2;vt++){let _t=W(V+vt*.56,U+1.6+x()*1.5,H+.35*Math.sin(vt));i(W(V,U,H),_t,.13,I%2?15163981:15771778,.05),t(_t.x,_t.y,_t.z,.2,.35,.2,16746624)}else t(V,U,H,et*1.4,et*.5,et,U<-11?14930080:8164744,L)}if(o(J+"\u5CB8"),["market","rain","bell","palace","spirit","mill"].includes(B)){let I=B==="palace"?6:3.8;for(let L=0;L<(B==="palace"?3:1);L++){let z=U+L*3.5;f(C,z,K,I-L-.5,3.5),u(C,z+3.5,K,I-L,1.7);for(let V of[-1,1])h(C+V*(I-L-.8),z+3.5,K+I-.61,1.2)}if(B==="palace")for(let L of[-1,1])t(C+L*7,U+2,K+4,.85,.85,.85,11993065),c(W(C+L*7,U+2,K+4),5,7667695);if(B==="bell"&&(i(W(C,U+.78,K),W(C,U+2.8,K),1.24,11634241,.65),t(C,U+.66,K,.27,.57,.27,_)),B==="mill"&&A(C+6,U,K,!1),B==="market"){for(let L=-1;L<=1;L++){e(C+L*5,U+.78,R+1,3.3,.2,1.32,y);for(let z=-3;z<=3;z++)e(C+L*5+z*.53,U+2.7,R+1,.55,.21,2.6,z%2?S:m),t(C+L*5+z*.4,U+1.09,R+1,.24,.24,.24,z%2?_:b);for(let z of[-1,1])i(W(C+L*5+1.5*z,U,R+1),W(C+L*5+1.5*z,U+2.68,R+1),.07,y)}k(C+G+10,Ft,R+7,1)}if(B==="rain")for(let L=0;L<28;L++)i(W(C-3.7+L*.27,U+3.25,K+3.5),W(C-3.7+L*.27,U+2+x(),K+3.5),.06,_)}if(B==="wind"&&A(C,U,K,!0),["port","sail"].includes(B)){for(let I=-1;I<=1;I++)k(0,0,0,1.24+.26*I),M("\u6CCA\u821F",C+8*I,Ft,R-G-8+Math.abs(I)*3,(L,z)=>{L.position.y=Ft+.09*Math.sin(1.6*z+I*2),L.rotation.set(.04*Math.cos(z+I),.21*I,.033*Math.cos(z*1.26+I))});for(let I=0;I<G/.91;I++)e(C,U-.05,R+I*.91,3,.17,.88,y);for(let I of[-1,1])for(let L=0;L*3.3<G;L++)i(W(C+I*1.6,U-1,R+L*3.3),W(C+I*1.6,U+.65,R+L*3.3),.13,y);if(B==="port"){let I=C-9;for(let L=0;L<6;L++)i(W(I,U+L*1.68,R),W(I,U+(L+1)*1.68,R),2-.18*L,L%2?S:m,1.82-.18*L);r(I,U+10.1,R,2.05,g),t(I,U+11,R,.91,1.2,.91,_),u(I,U+12,R,2.3,1.6),c(W(I,U+11,R),7,16759892)}}if(B==="palm"||B==="shell"){for(let I=-2;I<=2;I++){let L=W(C+4*I,U,K+.72*I*I),z=L.clone().add(W(I,6+Math.sin(I*5),0));i(L,z,.37,y,.18);for(let V=0;V<10;V++){let H=V*v/10,et=z.clone().add(W(Math.cos(H)*2,-.22,Math.sin(H)*2));t(et.x,et.y,et.z,2.48,.33,.67,V%2?b:6916423,-H)}}if(B==="palm")r(C,U+.04,K+2,3.7,4831920);else for(let I=-4;I<=4;I++)i(W(C,U,K+4),W(C+Math.sin(I*.3)*4,U+Math.cos(I*.3)*4,K+4),.13,16760743,.68)}if(B==="bone"||B==="spine")for(let I=-4;I<=4;I++){let L=R+2.3*I,z=6.9-.21*I*I;for(let V of[-1,1])if(B==="bone"){let H=et=>W(C+V*5*Math.cos(et*.31),U+z*Math.sin(et*.31),L);for(let et=0;et<5;et++)i(H(et),H(et+1),.26,S,.29-et*.047)}else t(C+V*5,U,L,1.42,z,1.65,g,I)}if(B==="spa"||B==="ice"||B==="mirror"){let I=B==="spa"?5:G*.73;r(C,U+.04,R,I,B==="spa"?5880746:9818079);for(let L=0;L<30;L++){let z=L*v/30;if(B==="spa")t(C+5*Math.sin(z),U+.24,R+5*Math.cos(z),.67,.48,.69,8426629);else if(B==="ice")i(W(C+.6*L%3,U+.07,R),W(C+Math.sin(z)*I,U+.07,R+Math.cos(z)*I),.02,S);else{let V=I*(.72+.25*x()),H=C+Math.sin(z)*V,et=R+Math.cos(z)*V;i(W(H,U+.066,et),W(H+x()*1.36,U+.066,et+.09),.026,12445412,.003)}}if(B==="spa")for(let L=0;L<7;L++)c(W(C+Math.cos(L)*3,U+x()*2,R+Math.sin(L)*3),3,13697007,.28)}if(B==="sand"||B==="ruins")for(let I of[-1,1])for(let L=0;L<5;L++){let z=2+x()*6;i(W(C+6*I,U,R-10+L*4),W(C+6*I,U+z,R-10+L*4),.83,B==="sand"?11957056:9546403),e(C+6*I,U+z,R-10+L*4,2,.6,2,S)}if(["moon","ruins","mirror","sand","spirit"].includes(B)&&w(C,U,K),B==="moon"&&w(C,U,R+6),B==="kiln"){t(C,U,K,6,5,4.2,11036744,0,!0),t(C,U+.5,K+3.6,1.7,2.2,.6,y),c(W(C,U+1,K+4.4),3,_);for(let I=-4;I<=4;I++){let L=C+2.3*I;t(L,U+.85,R-1,.72,1,.72,b,0,!0),i(W(L,U+1.35,R-1),W(L,U+1.97,R-1),.45,b,.32)}}if(B==="sword")for(let I=-2;I<=2;I++){let L=I?5:13,z=C+3.5*I;e(z,U+L*.5,K,1.2,L,.41,10075069),e(z,U+L,K,3.7,.4,.7,_),e(z,U+L+1.45,K,.55,2.8,.55,y)}if(B==="meteor"&&(t(C,U+2,K,5,4,4,g,.4),c(W(C,U+2,K+3),7,16752209)),B==="mushroom"&&E(C,U,K,11),B==="firefly"||B==="lantern"){a(C-6,U,K,1.25,[b,4741188,10920777]);for(let I=0;I<19;I++)c(W(C+Math.sin(I*17)*9,U+1+x()*4,R+Math.sin(I)*7),1.2,16771454)}if(B==="reed")for(let I=0;I<5;I++){let L=C+I*2-5;i(W(L,U,K),W(L,U+1,K),.035,y),t(L,U+1,K,.66,.41,.38,S),i(W(L+.38,U+1,K),W(L+.26,U+1.86,K),.097,S),i(W(L+.26,U+1.86,K),W(L+.96,U+1.82,K),.12,_,.01)}if(o(J),B==="whale"){t(0,0,0,6,2.1,2.36,5471125,0,!0),t(-5.4,0,0,3.72,1.02,1.06,5471125,0,!0),t(1,-1,0,4.25,1.2,2.09,S,0,!0);for(let I of[-1,1])t(-8.5,.14,I*1.6,1.38,.28,2.15,5471125,.6*I),t(.7,-.66,I*2.89,1.12,.33,2.47,5471125,.64*I),t(3,.06,I*1.92,.16,.16,.16,y);M("\u4E91\u9CB8",C,U+7,K,(I,L)=>{I.position.x=C+Math.sin(L*.27)*9,I.position.y=U+7+Math.sin(L*.8),I.rotation.z=.12*Math.cos(L*.8)})}if(B==="aurora"){for(let I=-26;I<26;I++){let L=(z,V)=>W(z,Math.sin(z*.27)*2+V,Math.cos(z*.17)*5);s(L(I,0),L(I+1,0),L(I+1,4),L(I,4),I%7?8120506:8698338)}M("\u6781\u5149",C,U+9,K,(I,L)=>{I.position.y=U+9+Math.sin(L*.5)*1.7,I.rotation.y=.19*Math.cos(L*.3)})}}}function Ig(n){let{block:t,pole:e,rock:i,face:s,disk:r,chunk:o,rand:a,pick:l,pine:c,tree:u,arch:f,falls:h,roof:p,pavilion:x,lantern:y,glow:g,moving:m}=n,S=Math.PI*2,_=[6585178,4287580,8758372],b=[11487272,15302963,10233118,15356443],v=[4282460,6255730,3688270,8492170],M=[14345443,12111824,16382445];function A(k,w,E,T){td(k,E,2.05*T,1.67*T,w,w+2.9*T),t(k,w+1.45*T,E,4*T,2.9*T,3.2*T,16247505);for(let C of[-1,1]){t(k+1.82*T*C,w+1.45*T,E+1.62*T,.18*T,2.9*T,.15*T,8534826),t(k+1.22*T*C,w+1.55*T,E+1.62*T,.77*T,.98*T,.13*T,15836232);for(let R=-1;R<=1;R++)t(k+(1.22*C+R*.24)*T,w+1.55*T,E+1.7*T,.04*T,.98*T,.05*T,4930098);let U=(R,G)=>W(k+R*2.44*T,w+(G===0?4.16:2.78)*T,E+G*2.03*T);s(U(-1,0),U(1,0),U(1,C),U(-1,C),3425868);for(let R=-8;R<=8;R++)e(U(R/8,0),U(R/8,C),.045*T,5595488);t(k+2.05*C*T,w+2.2*T,E,.25*T,3.18*T,3.4*T,16182228),t(k+2.05*C*T,w+3.98*T,E,.4*T,.23*T,3.67*T,2768966),Pr(k+C*T,E,T,w,w+3*T)}t(k,w+T,E+1.66*T,1.15*T,2.09*T,.13*T,5847346),y(k+.84*T,w+2.58*T,E+1.93*T,T*.84)}for(let[k,w,E,T,C,U]of Fn){let I=function(L,z,V){return Q.some(({ux:H,uz:et})=>L*H+z*et>0&&Math.abs(L*et-z*H)<2.2+V)?!1:K.every(H=>L*H.x+z*H.z<0||Math.abs(H.x*z-H.z*L)>V+1.4)};if(wn.has(k))continue;let R=k==="snow"||k==="temple",G=["pool","mirror","lotusLake"].includes(k),J=G?8038306:R?15199978:k==="town"?12629411:k==="maple"?13870956:11648164,B=k==="falls"?3.7:Math.min(12,C*.82);e(W(w,E-B*.71,T),W(w,E-.02,T),C*.48,5466468,C),e(W(w,E-B,T),W(w,E-B*.69,T),.36,3557457,C*.48),r(w,E,T,C,J);for(let L=0;L<32;L++){let z=L*S/32,V=B*(.37+a()*.28),H=w+C*Math.sin(z)*.85,et=T+C*Math.cos(z)*.85;i(H,E-V,et,C*.18,V,C*.22,l(v),z)}o(U);let K=_s.filter(L=>L.from.id===k||L.to.id===k).map(L=>(L.from.id===k?L.b:L.a).clone().sub(qt[k].p).setY(0).normalize()),Q=yi.filter(L=>L.deck.id===k);for(let L of K){for(let V=1;V<C;V+=1.25){let H=w+V*L.x,et=T+V*L.z;t(H,E+.025,et,1.02,.05,1.95,G?12102535:R?12700876:15061421,-Math.atan2(L.z,L.x))}let z=qt[k].p.clone().addScaledVector(L,C-1.3);z.x+=L.z*1.76,z.z-=L.x*1.76,e(z,z.clone().add(W(0,1.54,0)),.094,5913898),i(z.x,E+1.6,z.z,.27,.34,.27,16758606),t(z.x,E+1.97,z.z,.6,.12,.6,3688266)}if(k==="falls"){for(let L of[-1,1]){let z=w+L*6.5;e(W(z,-11,T),W(z,5.2,T),2.18,4547164,2.63);for(let V=0;V<7;V++)i(z+a()*3-1.5,-3,T-a()*3,2,7.96,2.71,l(v))}o("\u7011\u5D16"),h(w,6,T+C,6.5,17.7),h(w+5.2,5.98,T+C-1.02,1.9,17.6);for(let L=0;L<12;L++)r(w,E+.014+L*.005,T+1.2*L,3.4+a()*.72,6534574,20)}if(k==="lotusLake"||k==="steps"){r(w,E+.09,T,1.14,5342580,14);for(let L=0;L<12;L++){let z=L*S/12;i(w+.78*Math.cos(z),E+.21,T+.78*Math.sin(z),.32,.23,.28,L%2?16767157:16750452,z)}r(w,E+.18,T,.47,15972688,14),o("\u5F39\u83B2")}if((k==="temple"||k==="mirror")&&f(w,E,T,1),k==="temple"||k==="east"){let L=k==="temple"?3:2;for(let z of[-1,1])for(let V of[-1,1])Ks(w+z*3.9,T-6.8+V*3.9,.15,E,E+3.42);for(let z=0;z<L;z++){let V=4.65-z*.89;x(w,E+3.48*z,T-6.8,V-.75,3.52),p(w,E+3.48*z+3.42,T-6.8,V,1.88)}o(U+"\u697C")}else if(k==="town"){for(let L of[-1,1])for(let z=-1;z<=1;z++)A(w+z*6,E,T+(L>0?9:-7.5),1.03+a()*.24),o("\u6C34\u5DF7\u6C11\u5C45");for(let L=-5;L<=5;L++){t(w+L*1.75,E+.04,T,1.67,.08,3.85,14733228);for(let z of[-1,1])y(w+L*1.75,E+3.5,T+3.05*z,.81)}for(let L of[-1,1])e(W(w-9,E+3.5,T+3.05*L),W(w+9,E+3.5,T+3.05*L),.04,7943201)}else if(k==="bamboo")for(let L=0;L<105;L++){let z=a()*S,V=7.1+a()*(C-7.6),H=V*Math.cos(z),et=V*Math.sin(z);if(et>2&&Math.abs(H)<8||!I(H,et,.25))continue;let vt=W(w+H,E,T+et),_t=4+a()*9,Mt=vt.clone().add(W(a()*1.1-.55,_t,a()-.5));Ks(vt.x,vt.z,.099,E,Mt.y,[{...vt,r:.099},{...Mt,r:.067}]),e(vt,Mt,.099,l(_),.067);for(let Ct=1;Ct<8;Ct++){let Lt=vt.clone().lerp(Mt,Ct/8);t(Lt.x,Lt.y,Lt.z,.23,.063,.23,9874021),Ct>3&&i(Lt.x+.42*Math.cos(L+Ct),Lt.y,Lt.z,.76,.135,.27,l(_),L+Ct)}}else if(k==="star"||k==="steps"){let L=W(w,E+4.8,T);i(w,E+4.8,T,.78,.78,.78,16364362),g(L,6.5,16765812,.94),o("\u661F\u6838");for(let z=0;z<3;z++){let V=et=>W((3+z*.52)*Math.cos(et*S/42),0,(3+z*.52)*Math.sin(et*S/42));for(let et=0;et<42;et++)if(e(V(et),V(et+1),.072,z===1?4086889:14459982),et%6===0){let vt=V(et);i(vt.x,0,vt.z,.17,.17,.17,15912041)}let H=o("\u661F\u8F68");H.position.copy(L),H.userData.dynamic=!0,m.push(et=>H.rotation.set(.53+z,et*(.31+z*.06),z*.46))}}else(k==="ferry"||k==="elbow"||k==="bend")&&(x(w,E,T,2,3.1),p(w,E+3.1,T,2.75,1.5),o("\u6B47\u811A\u4EAD"));o(U+"\u666F");for(let L=0;L<48;L++){let z=L*S/48,V=(.58+a()*.36)*C,H=Math.cos(z)*V,et=Math.sin(z)*V,vt=w+H,_t=T+et;if(!I(H,et,.82)||et>0&&Math.abs(H)<C*.7&&!G)continue;let Mt=.55+a()*.84;if(G){if(r(vt,E+.028+L*.001,_t,.9*Mt,4490599,11),Mt>.85){let Ct=vt+.68*Mt,Lt=_t-.08;i(Ct,E+.083+L*.001,Lt,.084,.068,.09,10411217),i(Ct-.033,E+.132+L*.001,Lt+.03,.031,.026,.032,16449532)}for(let Ct=0;Ct<6;Ct++)i(vt+.29*Math.cos(Ct),E+.15,_t+.29*Math.sin(Ct),.32,.22,.22,Ct%2?16756140:16508106,Ct)}else if(k==="ruin"||k==="ridge"||k==="reef"){let Ct=1.5+a()*7;i(vt,E,_t,1.31,Ct,1.32,l(k==="reef"?[4691862,6469817,9826277]:v),z),k==="reef"&&L%4===0&&g(W(vt,E+Ct*.72,_t),3.4,7340014)}else if(k==="teaHill")for(let Ct=-2;Ct<=2;Ct++)i(vt+.88*Ct,E+.34,_t,.66,.68,.76,l(_),z);else if(k==="reed")for(let Ct=0;Ct<9;Ct++){let Lt=W(vt+a()-.5,E,_t+a()-.5),Dt=Lt.clone().add(W(.46,1.28+a(),0));e(Lt,Dt,.024,10131547),i(Dt.x,Dt.y,Dt.z,.14,.45,.15,16772555)}else L%3===0&&k!=="bamboo"?(c(vt,E,_t,Mt*1.54),R&&i(vt-.62,E+4.72*Mt,_t,1.36,.51,1.27,l(M))):i(vt,E,_t,.83,Mt*.52,.74,l(R?M:_),L)}(k==="maple"||k==="ferry")&&(u(w-C*.5,E,T-C*.25,k==="maple"?1.31:.46,b),k==="maple"&&u(w+5,E,T-6,.82,b)),o(U+"\u6797")}}var Bn=Math.PI,Vn=Bn*2,Ww=W(0,1,0);function Ed(n,t,e=n){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ic(i);return s.colorSpace=on,s}function qw(){return Ed(64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#ffffffff"),t.addColorStop(.38,"#ffffff76"),t.addColorStop(1,"#ffffff00"),n.fillStyle=t,n.fillRect(0,0,64,64)})}function Xw(n){let t=new ys(1,0),e=new ys(1,1),i=new xs(1,1,1,10),s=new On,r=[],o=new Pn({vertexColors:!0,roughness:1,flatShading:!0,side:Pe}),a=new Ee,l=W(),c=new Map,u=new Set([12338995,11090986]);function f(M){let A=new Gt(M);if(!u.has(M)){let{r:k,g:w,b:E}=A,T=.213*k+.715*w+.072*E,U=w>k&&w>E?.58:.4,R=new Gt(T*.96,T*1.015,T*1.03);A.lerp(R,1-U),T<.25&&A.lerp(new Gt(4674903),.105)}return A}let h=[],p=[];function x(M,A){h.push(M.x,M.y,M.z),c.has(A)||c.set(A,f(A));let k=c.get(A);p.push(k.r,k.g,k.b)}function y(M,A,k,w,E){for(let T of[M,A,k,M,k,w])x(T,E)}function g(M,A,k,w,E){a.position.copy(A),a.scale.copy(k),a.rotation.set(0,0,0),E?.isQuaternion?a.quaternion.copy(E):E&&a.rotation.set(...E),a.updateMatrix();let T=M.attributes.position,C=M.index;for(let U=0;U<(C?C.count:T.count);U++)x(l.fromBufferAttribute(T,C?C.getX(U):U).applyMatrix4(a.matrix),w)}function m(M){if(!h.length)return;if(!h.every(Number.isFinite))throw new Error("\u65E0\u6548\u5750\u6807 "+M);let A=new Ue;A.setAttribute("position",new _e(h,3)),A.setAttribute("color",new _e(p,3)),A.computeVertexNormals();let k=new Wt(A,o);return k.name=M,n.add(k),r.push(k),h=[],p=[],k}let S=(M,A,k,w,E,T,C,U=0)=>g(s,W(M,A,k),W(w,E,T),C,[0,U,0]),_=(M,A,k,w,E,T,C,U=0,R=!1)=>g(R?e:t,W(M,A,k),W(w,E,T),C,[0,U,0]),b=(M,A,k,w,E=k)=>{let T=A.clone().sub(M),C=k===E?i:new xs(E,k,1,8);g(C,M.clone().lerp(A,.5),W(k===E?k:1,T.length(),k===E?k:1),w,new qi().setFromUnitVectors(Ww,T.normalize())),C!==i&&C.dispose()};function v(M,A,k,w,E,T=40){let C=U=>W(M+w*Math.sin(U*Vn/T),A,k+w*Math.cos(U*Vn/T));for(let U=0;U<T;U++)x(W(M,A,k),E),x(C(U),E),x(C(U+1),E)}return{face:y,chunk:m,block:S,rock:_,pole:b,disk:v,parts:r}}function $w(n){return Ed(6144,(t,e,i)=>{let s=t.createLinearGradient(0,0,0,i);["#a1b2b3","#dcded5","#f7f3e7","#f5f1e5","#d4d9d2"].forEach((r,o)=>s.addColorStop([0,.29,.47,.66,1][o],r)),t.fillStyle=s,t.fillRect(0,0,e,i);for(let[r,o]of["#e1e3da","#cdd3cc","#acbab6","#849494"].entries()){for(let a=0;a<56;a++){let l=a*e/56+n()*100,c=i*(.445+.056*r)+n()*195,u=75+n()*245,f=t.createLinearGradient(0,c,0,c+350);f.addColorStop(0,o),f.addColorStop(1,"#e8eee100"),t.fillStyle=f;for(let h of[-e,0,e]){if(l+h+u<0||l+h-u>e)continue;t.beginPath(),t.moveTo(l+h-u,c+355);let p=0;for(let x=-1;x<=1.001;x+=.006)p=p*.94+(n()-.5)*8,t.lineTo(l+h+x*u,c+318*Math.pow(Math.abs(x),1.7)+p+Math.sin(x*16)*13);t.lineTo(l+h+u,c+355),t.fill()}}for(let a=0;a<160;a++)t.fillStyle="rgba(250,243,218,.14)",t.beginPath(),t.ellipse(n()*e,i*(.52+.06*r)+n()*120,n()*230,n()*6,0,0,Vn),t.fill()}t.fillStyle="rgba(246,242,230,.22)",t.fillRect(0,0,e,i);for(let r=0;r<36;r++){let o=n()*e,a=i*(.36+n()*.09),l=2+n()*6;t.strokeStyle="#536362",t.lineWidth=1.5,t.beginPath(),t.moveTo(o-l,a),t.quadraticCurveTo(o-l*.5,a-1,o,a+l*.45),t.quadraticCurveTo(o+l*.4,a,o+l,a-l*.2),t.stroke()}},2048)}function Dg(n){let t=37471,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=X=>X[Math.floor(e()*X.length)],{face:s,block:r,rock:o,pole:a,disk:l,chunk:c,parts:u}=Xw(n),f=2569784,h=3360841,p=13998677,x=9846056,y=7489075,g=[4808801,6583155,3492174,8884360,5267040],m=[4285526,6587236,2904134,8296031],S=[12537911,13989192,10894122,14126676,12999741,9711393],_=new Wt(new xs(110,110,230,112,1,!0),new re({map:$w(e),side:Rn,fog:!1,depthWrite:!1}));_.renderOrder=-5,n.add(_);let b=new Wt(new $i(4.5,48),new re({color:15235408,fog:!1}));n.add(b);let v=new oc(16775922,12832977,1.92),M=new ac(16775147,2.2);M.position.set(-14,26,10),n.add(v,M);let A=qw(),k=[],w=[],E=[],T=cm;function C(X,nt,ut,Z=.64){let D=new tc(new Ea({map:A,color:ut,transparent:!0,opacity:Z,depthWrite:!1,blending:va}));return D.position.copy(X),D.scale.setScalar(nt),n.add(D),k.push(D),D}function U(X,nt,ut,Z=1){a(W(X,nt,ut),W(X,nt-.56*Z,ut),.025*Z,y),o(X,nt-.75*Z,ut,.22*Z,.32*Z,.22*Z,12338995,0,!0);for(let D of[-1,1])r(X,nt-.75*Z+D*.27*Z,ut,.29*Z,.07*Z,.27*Z,p);a(W(X,nt-Z,ut),W(X,nt-1.36*Z,ut),.034*Z,11090986),C(W(X,nt-.72*Z,ut+.09),1.17*Z,15903842,.32)}function R(X,nt,ut,Z,D){o(X,nt,ut,Z,D,Z*(.71+e()*.3),i(g),e()*6),o(X,nt+D*.67,ut,Z*.76,D*.36,Z*.65,i(m),e()*6)}function G(X,nt,ut,Z,D,P){let j=(at,d,N)=>W(X+d*Z*Math.cos(at*Vn/40),nt+N,ut+d*Z*Math.sin(at*Vn/40));l(X,nt,ut,Z,P);for(let at=0;at<40;at++){let d=D*(.62+e()*.35);s(j(at,1,0),j(at+1,1,0),j(at+1,.97,-.34),j(at,.97,-.34),10459771),s(j(at,.97,-.34),j(at+1,.97,-.34),j(at+1,.12,-D),j(at,.12,-D),i(g));let N=j(at,.88,-d*.39);o(N.x,N.y,N.z,Z*(.12+e()*.1),d*.38,Z*.16,i(g),e()*6);let q=j(at,1,0);at%3===0&&o(q.x,nt-.12,q.z,Z*.105,.22,Z*.11,i(m))}o(X,nt-D*.52,ut,Z*.86,D*.5,Z*.87,f,0,!0)}function J(X,nt,ut,Z){let D=new Wt(new xn(Z*2,Z*2),new re({map:A,color:2437932,transparent:!0,opacity:.38,depthWrite:!1}));D.position.set(X,nt+.018,ut),D.rotation.x=-Bn/2,n.add(D),E.push(D)}function B(X,nt,ut,Z,D){let P=W(X,nt,ut),j=(d,N,q)=>W(d,N,q).multiplyScalar(Z).add(P),at=[P,j(-.32,2,.2),j(.38,4.1,-.1),j(.08,5.6,.2),j(-.92,7.8,0),j(-.18,9.6,0)];Ks(X,ut,Z*1.1,nt,nt+9.6*Z,at.map((d,N)=>({...d,r:Z*(1.1-N*.18)})));for(let d=0;d<5;d++)a(at[d],at[d+1],Z*(1.1-d*.18),d%2?5258289:4798513,Z*(.95-d*.18));for(let d=0;d<8;d++)a(j(0,1.4,0),j(2.2*Math.sin(d*Bn/4),.02,2.2*Math.cos(d*Bn/4)),.57*Z,y,.12*Z);for(let d=0;d<14;d++){let N=d*2.4,q=d%3,$=d===13?.3:2.9+e()*2-q*.7,st=j(Math.cos(N)*$,7+q*1.35+e()*.9,Math.sin(N)*$*.83),tt=at[2+q],ot=tt.clone().lerp(st,.55).add(W(0,-.48*Z,0));a(tt,ot,.39*Z,4929836,.25*Z),a(ot,st,.26*Z,y,.08*Z);for(let ct=0;ct<13;ct++){let bt=Z*(ct<3?1.6:.42+e()*.69),kt=(e()-.5)*Z*3.6,Rt=(e()-.5)*Z*2.8;o(st.x+kt,st.y+e()*Z*.93,st.z+Rt,bt,bt*(.32+e()*.25),bt*.85,i(D),e()*6)}Z>.9&&d%3===0&&U(st.x,st.y,st.z,1.15)}J(X,nt,ut,3.1*Z)}function K(X,nt,ut,Z){let D=W(X-.4*Z,nt+2.9*Z,ut);Ks(X,ut,.19*Z,nt,D.y,[{x:X,y:nt,z:ut,r:.19*Z},{...D,r:.065*Z}]),a(W(X,nt,ut),D,.19*Z,y,.065*Z);for(let P=0;P<5;P++){let j=D.clone().add(W(P===4?0:(P%2?-.8:.8)*Z,(P-4)*.44*Z,.32*Math.sin(P)*Z));a(W(X-.3*Z,j.y-.43*Z,ut),j,.07*Z,y);for(let at=0;at<6;at++)o(j.x+(e()-.5)*Z,j.y+e()*.3*Z,j.z+(e()-.5)*Z,.68*Z,.27*Z,.65*Z,i(m),e()*6)}}G(0,-5.8,1.3,7.9,5.6,8691607);for(let[X,nt,ut]of Ia){a(W(X,-5.8,nt),W(X,0,nt),ut,4743008,ut*.84);for(let Z=0;Z<9;Z++){let D=Math.cos(Z*.7)*ut*.8,P=Math.sin(Z*.7)*ut*.8;o(X+D,-1.84,nt+P,ut*.68,1.2+e()*.65,ut*.75,i(g),Z),o(X+D,-5.2,nt+P,ut*.6,1.25+e(),ut*.72,i(g),Z)}}l(.7,-5.775,2.6,3.52,3767417),l(.7,-5.765,2.6,3.31,4693651);for(let X=0;X<25;X++){let nt=Math.cos(X*3.8)*3.5+.7,ut=Math.sin(X*3.8)*3.5+2.6;if(X%2)o(nt,-5.76,ut,.46,.16,.4,7439229,X);else{let Z=W(nt+.16,-5.5+e()*.48,ut);a(W(nt,-5.83,ut),Z,.13,8840407,.02),C(Z,1.24,6946807)}}c("\u6D1E\u6E56");for(let X=0;X<6;X++){let nt=new Wt(new fi(.96,1,42),new re({color:14745599,transparent:!0,depthWrite:!1}));nt.position.set(X<3?.32:2.36,-5.72,X<3?3:1.42),nt.rotation.x=-Bn/2,n.add(nt),w.push(ut=>{let Z=(ut*.44+X/3)%1;nt.scale.setScalar(.07+Z*1.37),nt.material.opacity=.7*(1-Z)})}let Q=new re({color:13098198,transparent:!0,opacity:.69,side:Pe,depthWrite:!1});function I(X,nt,ut,Z,D){let P=new Wt(new xn(Z,D),Q),j=Ed(128,(d,N,q)=>{let $=d.createLinearGradient(0,0,0,q);$.addColorStop(0,"white"),$.addColorStop(.63,"#adadad"),$.addColorStop(1,"black"),d.fillStyle=$,d.fillRect(0,0,N,q);for(let st=0;st<38;st++)d.fillStyle="rgba(0,0,0,.18)",d.fillRect(e()*N,0,e()*5,q)});P.material=Q.clone(),P.material.alphaMap=j,P.position.set(X,nt-D*.5,ut),n.add(P),E.push(P);for(let d=0;d<22;d++){let N=.015+e()*.047;r(X+Z*(e()-.5),nt-e()*D*.78,ut+e()*.14,N,.2+e()*1.4,N,i([11525071,14745594,8639175]))}let at=c("\u7011\u5E03");w.push(d=>at.position.y=-(d*2%1.3));for(let d=0;d<6;d++)C(W(X+Math.sin(d)*Z*.6,nt-D*.84+Math.cos(d)*.55,ut),1.8,13434879,.25)}I(2.9,-.6,.2,1.18,5),l(0,0,0,8.6,14275776),a(W(0,-.62,0),W(0,-.018,0),8.55,8487797);for(let X=0;X<66;X++){let nt=X*Vn/66,ut=Math.cos(nt)*8.52,Z=Math.sin(nt)*8.52;o(ut,-.48,Z,.4+e()*.5,.54+e()*.36,.58,i(g),nt),(Z<0||X%4===0)&&o(ut,-.03,Z,.53,.18,.48,i(m)),Z<-.5&&X%3===0&&R(ut*.92,.1,Z*.92,.74,.6+e()),Z<0&&X%8===0&&K(ut,.04,Z,1+e()*.32)}for(let X=0;X<105;X++){let nt=e()*Vn,ut=e()*8.15;l(Math.sin(nt)*ut,.005+X*8e-5,Math.cos(nt)*ut,.025+e()*.43,i([13091999,15524546,13683624]),7)}for(let X=0;X<25;X++){let nt=X*Vn/25,ut=3*Math.cos(nt),Z=3*Math.sin(nt)+2;r(ut,.028,Z,.55,.045,.34,15787722,-nt-Bn/2)}c("\u5EAD\u9662"),B(1.35,0,-4.55,1,S),c("\u53E4\u6811"),G(-14,4,-3,3.1,5.4,10660731),B(-14.7,4,-4.1,.54,m),U(-13,6.5,-3);for(let X=0;X<7;X++)R(-15+e()*2,4,-5+e(),.68,1.5);c("\u677E\u98CE\u53F0"),a(W(13.5,2.12,-3),W(13.5,5.98,-3),3.25,5663846,3.84),l(13.5,6,-3,3.85,12961946),l(13.5,2.1,-3,3.25,12892822);for(let X=0;X<30;X++){let nt=X*Vn/30,ut=13.5+Math.sin(nt)*3.56,Z=-3+Math.cos(nt)*3.56;o(ut,4,Z,.69,1.5+e()*.64,.64,i(g),nt),o(ut,5.72,Z,.55,.36,.65,i(m),nt)}K(15.8,6,-4.4,1.5),c("\u6708\u5C9B"),I(15.1,5.92,.52,1.1,15);function L(X,nt,ut,Z){let D=j=>W(X+Math.cos(j)*1.56,nt+Z*(1.46+Math.sin(j)*1.56),ut);for(let j=0;j<44;j++){let at=D(Vn*j/44),d=D(Vn*(j+1)/44);a(at,d,.145,f),a(at.add(W(0,0,.12)),d.add(W(0,0,.12)),.043,16369516)}for(let j of[-1,1])r(X+j*1.3,nt+Z*.22,ut,.58,.48,.67,y);let P=C(W(X,nt+Z*1.5,ut),4,9292225,.56);w.push(j=>P.material.opacity=.4+.2*Math.cos(j*2))}L(13.5,6,-3,1),L(13.5,2.1,-3,-1);for(let X of[1,-1]){let nt=X>0?6:2.1;for(let ut=0;ut<26;ut++){let Z=ut*Vn/26,D=W(13.5+Math.cos(Z)*2.8,nt+X*.028,-3+Math.sin(Z)*2.8);if(r(D.x,D.y,D.z,.49,.041,.24,15124372,-Z-Bn/2),ut%4===0){let P=D.clone().add(W(0,X*.5,0));a(D,P,.07,y),o(P.x,P.y,P.z,.15,.18,.15,16760928),C(P,.86,16757850)}}}c("\u6708\u95E8");function z(X,nt,ut,Z,D,P=1){let j=(at,d,N)=>{let q=[1,d,-1,-d][N],$=[d,-1,-d,1][N];return W(X+q*Z*at,nt+P*(D*Math.abs(1-at)**1.8+.49*at**3*Math.abs(d)**3),ut+$*Z*at)};for(let at=0;at<4;at++){for(let $=0;$<14;$++){let st=$/7-1,tt=($+1)/7-1;for(let bt=0;bt<4;bt++){let kt=bt/4,Rt=(bt+1)/4;s(j(kt,st,at),j(kt,tt,at),j(Rt,tt,at),j(Rt,st,at),$%2?h:f),bt>0&&a(j(kt,st,at),j(Rt,st,at),.024,5795953)}let ot=j(1,st,at),ct=j(1,tt,at);a(ot,ct,.09,f),a(ot.add(W(0,-.078*P,0)),ct.add(W(0,-.078*P,0)),.034,p)}let d=j(.05,-1,at),N=j(.65,-1,at),q=j(1.08,-1,at);a(d,N,.087,f),a(N,q,.087,f)}a(W(X,nt,ut),W(X,nt+P*(D+.65),ut),.13,5981488,.045),o(X,nt+P*(D+.4),ut,.19,.22,.19,p)}function V(X,nt,ut,Z,D,P=1){for(let j of[-1,1])for(let at of[-1,1]){let d=X+j*Z,N=ut+at*Z;r(d,nt+P*D*.5,N,.21,D,.21,x),r(d,nt+P*.17,N,.38,.34,.38,6446160),r(d,nt+P*(D-.27),N,.48,.17,.48,p),P>0&&at>0&&U(d,nt+D-.2,N+.32,.84)}for(let j of[-1,1]){r(X,nt+P*(D-.12),ut+j*Z,2*Z+.92,.23,.26,x),r(X+j*Z,nt+P*(D-.12),ut,.26,.23,2*Z+.92,x);for(let at=-3;at<=3;at++)r(X+Z*at/3.3,nt+P*(D-.43),ut+j*Z,.05,.38,.07,p)}}for(let X=0;X<3;X++){let ut=X*3.4,Z=-2.5,D=1.94-X*.15;X>0&&(l(-5,ut,Z,X===1?2.7:2.5,12617300),a(W(-5,ut-.19,Z),W(-5,ut-.01,Z),X===1?2.7:2.5,y)),V(-5,ut,Z,D,2.76);for(let j=-8;j<=8;j++)r(-5+j*D/8,ut+1.24,Z-D,.06,2.5,.1,y);r(-5,ut+1.3,Z-D-.06,D*2,2.6,.08,15705944);for(let j=-4;j<=4;j++)Pr(-5+j*D/4,Z-D,.22,ut,ut+2.6);let P=D+.91;if(X===2)z(-5,ut+2.76,Z,P,1.56);else for(let j=0;j<4;j++){let at=(d,N)=>W(-5+Math.cos(j*Bn/2)*d-Math.sin(j*Bn/2)*N,ut+2.77+.33*(P-d)+.38*(Math.abs(N)/P)**4,Z+Math.sin(j*Bn/2)*d+Math.cos(j*Bn/2)*N);for(let d=-9;d<9;d++){let N=d/9,q=(d+1)/9,$=at(P,N*P),st=at(P,q*P);s($,st,at(D,D*q),at(D,D*N),d%2?h:f),a($,st,.055,p),a($,at(D,D*N),.032,5795953)}}c("\u697C"+X)}J(-5,0,-2.5,4.5),V(13.5,2.1,-4.35,1.25,2.46,-1),z(13.5,-.36,-4.35,1.89,1.15,-1),c("\u5012\u9601");for(let[X,nt,ut,Z]of[[4,4,-3,2.35],[-11.5,-2.6,6,1.28]]){a(W(X,nt-.32,ut),W(X,nt-.015,ut),Z*.94,y,Z),l(X,nt,ut,Z,12554333);for(let D=0;D<18;D++){let P=D*Vn/18;a(W(X,nt+.007,ut),W(X+Z*Math.cos(P),nt+.007,ut+Z*Math.sin(P)),.014,y)}}a(W(1.2,1,-4),W(4,3.8,-3),.44,y,.31),a(W(-11.5,-2.85,6),W(-6.25,-5.9,4.4),.26,y),c("\u6728\u53F0");for(let{a:X,b:nt,w:ut,len:Z,ux:D,uz:P,id:j,from:at,to:d}of _s){let $=function(tt,ot,ct){return X.clone().lerp(nt,tt).add(W(-P*ot*ut*.49,ct,D*ot*ut*.49))};if(wn.has(at.id)||wn.has(d.id)){let tt=W(-P*1.5,0,D*1.5),ot=Math.min(X.y,nt.y)<-12,ct=ot?9483692:Math.max(X.y,nt.y)>12?10397590:13213300,bt=Math.ceil(Z/2);for(let Rt=0;Rt<bt;Rt++){let wt=X.clone().lerp(nt,Rt/bt),Tt=X.clone().lerp(nt,(Rt+1)/bt);if(s(wt.clone().add(tt),wt.clone().sub(tt),Tt.clone().sub(tt),Tt.clone().add(tt),Rt%3?ct:11181703),Rt%4===0){let Nt=wt.addScaledVector(tt,Rt%8?1:-1);a(Nt.clone().add(W(0,-.3,0)),Nt.clone().add(W(0,1,0)),.085,y),o(Nt.x,Nt.y+1,Nt.z,.18,.24,.18,ot?8579550:p)}}let kt=c("\u957F\u9053"+j);kt.userData.outer=!0;continue}let N=Math.ceil(Z/(ut===3?.44:.27)),q=-Math.atan2(P,D);for(let tt=0;tt<N;tt++){let ot=$((tt+.5)/N,0,-.073);r(ot.x,ot.y-.05,ot.z,Z/N+.007,.24,ut,i([12486229,11566154,12750173,11763799]),q)}for(let tt of[-1,1]){let ot=Math.ceil(Z/(ut===3?2.5:1.55));a($(0,tt,-.15),$(1,tt,-.15),.092,y);for(let ct=0;ct<=ot;ct++){let bt=$(ct/ot,tt,.63);a($(ct/ot,tt,-.19),bt,.07,x),o(bt.x,bt.y,bt.z,.095,.1,.095,p),ct<ot&&(a($(ct/ot,tt,.48),$((ct+1)/ot,tt,.48),.048,y),a($(ct/ot,tt,.22),$((ct+1)/ot,tt,.22),.023,y))}}let st=c("\u6865"+j);st.userData.outer=ut===3}a(W(-2.75,.01,2),W(-2.75,.62,2),.27,6639939,.37),a(W(-2.75,.62,2),W(-2.75,.75,2),.84,y);for(let X=0;X<4;X++){let nt=Math.cos(X*Bn/2),ut=Math.sin(X*Bn/2);a(W(-2.75+nt*.45,.75,2+ut*.45),W(-2.75+nt*.45,.89,2+ut*.45),.085,16446430,.12),a(W(-2.75+nt*1.35,0,2+ut*1.35),W(-2.75+nt*1.35,.34,2+ut*1.35),.3,9932147)}o(-2.75,.92,2,.25,.19,.25,4879465,0,!0),Pr(-2.75,2,.58,0,.74),J(-2.75,.02,2,1.6);for(let X=0;X<7;X++)l(-.7+Math.sin(X*.64),.024,6.8-X*1.42,.42,11971729,9);for(let[X,nt]of[[-6,4.4],[6,4.6],[-2.5,-4],[6.9,-2.5]])r(X,.62,nt,.17,1.24,.17,y),r(X,1.18,nt,.42,.54,.42,16755533),r(X,1.54,nt,.65,.15,.65,f),o(X,1.72,nt,.16,.19,.16,p),C(W(X,1.25,nt+.25),1.77,16752692);for(let X=0;X<220;X++){let nt=e()*Vn,ut=6.65+e()*1.8,Z=ut*Math.cos(nt),D=ut*Math.sin(nt),P=W(Z,.019,D),j=e()*.42+.07;s(P,W(Z+.09,.02,D),W(Z+.16,j,D+.08),W(Z+.15,j,D+.08),i(m)),X%3===0&&o(Z+.15,j,D+.08,.079,.08,.075,i([16768685,15685922,16182736]))}c("\u8336\u5EA7");let{x:H,z:et}=La;l(H,.036,et,1.13,4619377,24),l(H,.043,et,.94,7907450,24);for(let X=0;X<12;X++){let nt=X*Vn/12;a(W(H,.05,et),W(H+Math.cos(nt),.054,et+Math.sin(nt)),.018,13489557),o(H+Math.cos(nt)*.89,.085,et+Math.sin(nt)*.89,.27,.13,.14,X%2?16758689:16286038,nt)}l(H,.061,et,.23,p,12),c("\u5F39\u83B2");for(let[X,nt,ut,Z]of[[4,0,-3,3.2],[-5,3.4,-2.5,2.4],[-5,6.8,-2.5,2.4],[-6,0,4.4,1],[6,0,4.6,1],[15.2,6,-4,2],[2,-5.8,-3,4],[-3,-5.8,-3,3]])J(X,nt,ut,Z);for(let[X,nt]of[[-6,4.4],[6,4.6],[-2.5,-4]]){let ut=function(D,P){let j=new Wt(new xn(4.5,4.5),new re({map:A,color:16748569,blending:va,transparent:!0,depthWrite:!1}));return j.rotation.x=-Bn/2,j.position.set(D,.069,P),n.add(j),j}(X,nt);w.push(D=>ut.material.opacity=(Dt?.78:.25)+.058*Math.sin(D*4+X))}let vt=u.length;Ig({block:r,pole:a,rock:o,face:s,disk:l,chunk:c,rand:e,pick:i,pine:K,tree:B,arch:L,falls:I,roof:z,pavilion:V,lantern:U,glow:C,moving:w}),Lg({block:r,pole:a,rock:o,face:s,disk:l,chunk:c,rand:e,pine:K,tree:B,roof:z,pavilion:V,lantern:U,glow:C,moving:w});for(let{a:X,b:nt,ux:ut,uz:Z,w:D,len:P,deck:j}of yi){let at=(q,$,st=0)=>W(X.x+ut*q-Z*$,X.y+(nt.y-X.y)*Math.max(0,q/P)+st,X.z+Z*q+ut*$),d=D/2,N=Math.ceil(P/.52);for(let q=-1;q<N;q++){let $=q<0?-.65:q*P/N,st=(q+1)*P/N;s(at($,d,.025),at(st,d,.025),at(st,-d,.025),at($,-d,.025),q%2?12946517:14263918),q>=0&&a(at($,-d,.025),at($,d,.025),.025,y)}for(let q of[-1,1]){let $=q*d;a(at(0,$,-.08),at(P,$,-.08),.14,y);let st=Math.ceil(P/3);for(let ct=0;ct<=st;ct++){let bt=ct*P/st;a(at(bt,$,-.42),at(bt,$,.58),.09,y),ct<st&&a(at(bt,$,.5),at((ct+1)*P/st,$,.5),.047,p)}let tt=at(P,$,2.75),ot=at(P,$-q*.54,2.75);a(at(P,$,-1.7),tt,.11,x),a(at(P,$+q*.18,2.75),ot,.08,y),U(ot.x,ot.y,ot.z,1.46)}c(j.name+"\u706F\u6E21")}for(let X of u.slice(vt))X.userData.outer=!0;for(let X=0;X<24;X++){let nt=(e()>.5?1:-1)*(98+e()*26),ut=e()*23-8,Z=e()*123-64,D=.25+e()*1.45;o(nt,ut,Z,D,1.75*D,D,i(g),X),o(nt,ut+D,Z,D*.9,D*.71,D,i(m),X),X%3===0&&K(nt,ut+D,Z,D*.66)}c("\u8FDC\u5CF0");let _t=new Ue,Mt=new Float32Array(330*3);for(let X=0;X<Mt.length;X++)Mt[X]=(e()-.5)*(X%3===1?23:41);_t.setAttribute("position",new qe(Mt,3));let Ct=new nc(_t,new Ca({color:16768629,size:.064,transparent:!0,opacity:.84,depthWrite:!1}));n.add(Ct);let Lt=new Kt;for(let X=0;X<15;X++){let nt=.16+Math.sin((X+1)*Bn/16)*.59;o(-X*.39,0,0,nt*.85,nt*.63,nt*.54,X%4===0?13525039:15976851,0,!0)}for(let X of[-1,1])s(W(-4.8,.1,0),W(-6.9,X*1.36,.22),W(-6.4,X*.42,0),W(-5.1,0,0),14047275),s(W(-2,.12,0),W(-3.5,.47,X*1.45),W(-2.8,0,X*1.17),W(-1.55,0,.18*X),14841657),o(-.62,.12,X*.26,.085,.1,.07,f);Lt.add(c("\u4E91\u9CA4")),n.add(Lt);let Dt=!1;function ft(X,nt){Dt=X==="night";let ut=X==="line";n.background=new Gt(Dt?1582905:ut?16316655:14869977),n.fog=new Kl(Dt?2176336:ut?15987691:15790054,.004+nt*.011),_.material.color.set(Dt?3162981:ut?16776184:16777215),b.material.color.set(Dt?16773052:12473920),v.intensity=Dt?1.42:1.92,M.intensity=Dt?1.45:2.2,v.color.set(Dt?9021918:16775922),M.color.set(Dt?10536447:16775147)}function he(X,nt,ut,Z,D,P){let j=Math.max(1,P/53);_.scale.setScalar(j*1.85),b.scale.setScalar(j*1.83),_.position.copy(nt.position),b.position.copy(nt.position).add(W(-43,-1,-83).multiplyScalar(j*1.83)),b.quaternion.copy(nt.quaternion),Ct.rotation.y=X*.025,Ct.position.y=Math.sin(X*.32)*.62,Lt.position.set(Math.sin(X*.083+.85)*25,11.6+Math.sin(X*.51)*1.64,-15+Math.cos(X*.083+.85)*6),Lt.rotation.set(0,X*.083+.85,Math.cos(X*.51)*.17),w.forEach(at=>at(X));for(let at of[...E,...k,Ct,Lt])at.visible=(at===Lt||at===Ct||at.position.distanceToSquared(D)<(Z?38:58)**2)&&(!ut||at.position.y<ut)&&(!Z||!at.isSprite||Dt||at.position.y<0)}let zt=u.filter(X=>X.parent===n);for(let X of zt)X.geometry.computeBoundingBox(),X.geometry.computeBoundingSphere();return{parts:zt,palette:ft,update:he,spots:T,lampMap:A}}var gt=n=>document.querySelector(n),jn=gt("#space"),ns=gt("#scene-canvas"),dn=new lc,Ko=new te,kg=new Wn(W(0,-1,0),0),jt=new Set,rr=new Map,ar=new te,yt={target:W(),center:W(),yaw:0,angle:.29,dist:43,r:43,sign:1},Zg=Cg(),Qc=bg(),Fr=matchMedia("(prefers-reduced-motion: reduce)"),Jg={heading:"\u822A\u5411\u8DDF\u968F",free:"\u81EA\u7531\u63A2\u7D22",drag:"\u81EA\u7531\u62D6\u62FD"},Kg=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"],Qo=null,As=null,jo=0,Ad=0,Cd=W(0,0,1);function Dd(n){As!==null||ht?.host||ht?.d.gift!=="\u9041\u5F71"||(As=n,lr())}function cr(n=!1){As=null,ht?.shading&&(id(ht,n),n&&mi())}var kd=new te;function Fd(n){n&&kd.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),dn.setFromCamera(Le.locked()?Ko.set(0,0):kd,be);let t=od(dn.ray,ht,$e);return Cm(ht,dn.ray,St.blobs,$e,t?t.distance+.45:1/0)}function Rd(n){let t=Fd(n);if(!Rm(ht,t,St.burst)){$t("\u70B9\u4EAE\u7D2B\u73AF\u7684\u6811\u5E72\u3001\u5899\u9762\u3001\u77F3\u67F1\u6216\u4F19\u4F34",1400);return}sn?.blink(),th(),$t("\u5F71\u8DC3 \xB7 "+t.name,900)}var le=null,Ud=10,Bd=()=>le?Math.max(0,(le.until-performance.now())/1e3):0;function Gi(){if(!le||le.active)return;let n=le.host;n.pair?.pair===n&&St.release(n.pair),St.stop(n),n.mode="player",n.task="\u9644\u5F71",n.cool=0;let t=ne(n.p,n.sign,.12);n.floor=!!t&&Math.abs(t.y-n.p.y)<.15,n.floor&&(n.p.y=t.y,n.sign>0&&(n.safe=n.p.clone())),le.active=!0}function ta(n=!1){if(!le)return;let{shadow:t,host:e,active:i}=le;if(le=null,or(!0),Zc(!0),Rs=Qo=As=null,jt.delete("q"),jt.delete(" "),i){if(St.water.reset(),St.metal.reset(),St.seal.clearMark(),St.wind.endLoan(e),!ne(e.p,e.sign,.35)){let s=e.sign<0?qt.under.p:e.safe||qt.tea.p;e.p.copy(s)}St.release(e),e.cool=0,e.visitPoint=e.local&&e.p.distanceTo(e.local.center)>e.local.r?e.p.clone():null}e.root.visible=!0,t.p.copy(e.p),t.sign=e.sign,ht=fe=t,n||cr(),Tn()}function qc(){if(le&&ta(!0),ht?.d.gift!=="\u9041\u5F71")return;if(ht.host){cr(!0),$t("\u8DC3\u51FA\u5F71\u5B50",900);return}let n=Fd()?.host;if(!Pm(ht,St.blobs,n)){$t("\u7784\u51C6\u4E00\u53EA\u56E2\u5B50\uFF0C\u6216\u9760\u8FD1\u4F19\u4F34\u518D\u6309 R",1800);return}let t=ht.host;le={shadow:ht,host:t,active:!1,until:performance.now()+Ud*1e3},As=null,jt.delete("q"),ht=fe=t,Tn(),th(),eh();let e=rn()?" \xB7 G \u5524\u6F6E":Qe()?" \xB7 G \u9F99\u5377\u98CE":oi()?" \xB7 G \u63A5\u4F19\u4F34":rs()?" \xB7 G \u56DE\u58A8":"";$t("\u501F\u7528"+t.d.gift+" "+Ud+" \u79D2 \xB7 Q "+Nr[t.d.gift]+e+" \xB7 R \u8131\u79BB",3200)}function Yw(){if(le){if(!le.shadow.host||!St.blobs.includes(le.host)){ta();return}Bd()||(ta(!0),$t("\u501F\u7528\u7ED3\u675F\uFF0C\u7EE7\u7EED\u9644\u5F71 \xB7 R \u6216\u7A7A\u683C\u8DC3\u51FA",2e3))}}function jw(){let n=ht,t=gt("#shadow-focus");t.hidden=!n?.shading||!!n.host||!Le.locked();let e=n?.shading&&!n.host?Fd():le?.host||n?.host;t.classList.toggle("on",!!e),St.highlight(e,n?.sign,!!(le||n?.host))}var Xc=-1/0,Ke="heading",Le,Gr=!1,Br=0,ea=0,nn=!1,Vd=0,Ja=()=>Kg.some(n=>jt.has(n)),Ug=()=>ht&&!(Zn&&nn)&&!na&&jn.classList.contains("active")&&gt("#atlas").hidden&&gt("#blob-card").hidden&&gt("#worry-modal").hidden&&gt("#palette").hidden&&!jt.has("alt")&&(Ke==="free"||Ke==="heading"&&(Ja()||Jt?.pointerId===null||Hn?.id==="q"));function qa(n,t){Jt?.active&&(n/=Jt.zoom,t/=Jt.zoom),Gr?(Br-=n,ea=Xt(ea+t,-1.4-yt.angle,1.42-yt.angle)):(yt.yaw-=n,nn||(yt.angle=Xt(yt.angle+t,-1.46,1.48)),Vd=si+4)}function hr(n){nn=n,gt("#overhead").setAttribute("aria-pressed",String(n)),gt("#overhead").textContent=n?"\u8FD8\u539F":"\u4FEF\u89C6"}function Qg(){hr(!1),Ci=!Ci,Tn()}function Ng(){Gn(),Ke={heading:"free",free:"drag",drag:"heading"}[Ke],Jo("steering",Ke),Tn(),$t({heading:"\u822A\u5411\u8DDF\u968F \xB7 W \u524D\u8FDB\uFF0CA / D \u8F6C\u5F2F\uFF0CS \u6389\u5934\uFF0C\u53F3\u952E\u56DE\u671B",free:"\u81EA\u7531\u63A2\u7D22 \xB7 \u79FB\u52A8\u9F20\u6807\u73AF\u89C6\uFF0CAlt \u4E34\u65F6\u91CA\u653E\uFF0CEsc \u89E3\u9501",drag:"\u81EA\u7531\u62D6\u62FD \xB7 WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u73AF\u89C6"}[Ke]),Ke==="free"&&Le.lock()}var t0={all:["\u5168\u666F","\u6816\u58A8\u6D1E\u5929",[1,1,0],44,.265,.115,0],top:["\u6811\u53F0","\u6811\u4E0A\u8336\u53F0",[2,4,-3],16,.3,-.52,0],yard:["\u5EAD\u9662","\u6816\u58A8\u5EAD",[0,.55,2],15,.39,.21,0],lake:["\u6D1E\u6E56","\u4F0F\u6CC9\u6D1E",[0,-5.2,2],16,.32,.05,-.7],isle:["\u6D6E\u5C9B","\u6708\u95E8\u6D6E\u5C9B",[13.5,4.5,-3],19,.07,.34,0],below:["\u5012\u60AC","\u5012\u60AC\u5EAD",[13.5,1.25,-3],11,-.46,-.14,0]},Zw={all:"M2 8l10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",top:"M12 22V10 M8 14H4L12 2l8 12h-4l5 4H3l5-4",yard:"M2 11l10-8 10 8H2M5 11v9h14v-9M10 20v-6h4v6",lake:"M2 8q2 3 5 0t5 0 5 0 5 0M2 13q2 3 5 0t5 0 5 0 5 0M2 18q2 3 5 0t5 0 5 0 5 0",isle:"M2 15l7-11 5 8 3-5 5 8H2M4 19h14M10 22h4",below:"M3 4h18M5 8l7 13 7-13zM10 8l2 5 2-5",watch:"M2 12Q12 -2 22 12Q12 26 2 12M16 12a4 4 0 1 0-8 0a4 4 0 0 0 8 0",toy:"M22 12a10 10 0 1 0-20 0a10 10 0 1 0 20 0M5 5q4 13 14 14M5 19Q6 8 19 5",play:"M5 19q-4-2-3-7C4 2 19 2 22 12q1 8-10 8z M9 11v3M15 11v3",gold:"M4 20L9 6l7-4 4 6-3 8L4 20l10-10 M5 5l1-3M2 7l3 1M18 20l3-2",clean:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",jump:"M12 21V3M5 10l7-7 7 7",exit:"M11 4H4v16h7M9 12h13l-5-5M22 12l-5 5"},e0=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+Zw[n]+'"/></svg>',Oe,be,Hr,ri,St,Nd=!1,fe=null,ht=null,Ci=!1,Ai=!1,$e=0,si=0,Zo=0,n0=0,Og="",is="all",Yn=null,Ha=0,zg=0,Xa=1,bn,Fg=!1,Bg=0,na="",Vr="",$a=null,Ya,Wa,i0,Yc,Gd,Od,s0,Zn=!1,Vg=n=>n.d.name&&(n.d.named||!/^墨[一二三四五六七八九十]+$/.test(n.d.name))?n.d.name:n.d.gift+"\u56E2\u5B50";function $t(n,t=3300){let e=gt("#space-hint");e.textContent=n,e.style.opacity=1,clearTimeout(zg),zg=setTimeout(()=>e.style.opacity=0,t)}function Jo(n,t){ie(e=>e.settings[n]=t,{silent:!0})}function Cs(n,t=!1){Wr(),is=n;let[,e,i,s,r,o,a]=t0[n];yt.target.set(...i),yt.angle=r,yt.yaw=o,yt.dist=s*Math.max(1,(n==="all"?1.29:.8)/be.aspect),$e=a,t&&(yt.center.copy(yt.target),yt.r=yt.dist),gt("#place").textContent=e,document.querySelectorAll("#layers button").forEach(l=>l.classList.toggle("on",l.dataset.at===n)),n==="lake"&&$t("\u5DF2\u5256\u5F00\u4E0A\u5C42\uFF0C\u53EF\u4EE5\u6CBF\u5916\u4FA7\u6808\u9053\u8D70\u56DE\u5EAD\u9662"),(n==="isle"||n==="below")&&$t("\u5316\u8EAB\u540E\u9760\u8FD1\u6708\u95E8\uFF0C\u6309 E \u7A7F\u5230\u5C9B\u7684\u53E6\u4E00\u9762")}function Gn(n=!1){n!==!0&&ta(),cr(),or(!0),Zc(!0),Rs=null,Le?.unlock(),Qc.clear(),Gr=!1,Br=ea=0,Qo=null,ht&&(ht.chainWater=!1),ht&&(ht.gust=0),Xc=-1/0,jt.clear(),ar.set(0,0),gt("#joy-knob").style.transform="",Yn?.held&&St.release(Yn.b),rr.clear(),Yn=null,Ha=0}function Hd(){gt("#journal").close(),Gn(),Zo=0,Dn(),gt("#atlas").hidden=!0,gt("#blob-card").hidden=!0}function Wr(){ta(),St.metal.reset(),ht&&(St.release(ht),ht.root.visible=!0),Gn(),Zn=!1,hr(!1),Ai=!1,ht=fe=null,Ci=!1,$e=0,yt.sign=1,gt("#blob-card").hidden=!0,jn.classList.remove("playing"),Tn()}function ss(n,t=!1,e=!1){!n||n.pet||sn&&!t||(St.metal.reset(),Gn(),ht&&ht!==n&&(ht.root.visible=!0,St.release(ht)),t||(Zn=!1),hr(Zn),Vd=0,Ci=!1,fe=n,ht=t?n:null,Ai=e,is="",t&&(St.stop(n),n.cool=0,n.mode="player",n.task="\u5316\u8EAB",n.floor=!1,n.root.visible=!0),yt.dist=t?5.6:7.4,yt.angle=t?.28:.42,yt.sign=n.sign,yt.yaw=t?n.facing+Math.PI:0,jn.classList.toggle("playing",t),gt("#blob-card").hidden=!0,document.querySelectorAll("#layers button").forEach(i=>i.classList.remove("on")),t&&(Ke==="free"&&Le.lock(),$t(matchMedia("(pointer:coarse)").matches?"\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u4FA7\u5207\u6362\u955C\u5934":Ke==="heading"?"W \u524D\u8FDB \xB7 A/D \u8F6C\u5F2F \xB7 S \u6389\u5934 \xB7 Tab \u5207\u6362\u955C\u5934":"WASD \u79FB\u52A8 \xB7 Tab \u5207\u6362\u955C\u5934 \xB7 V \u89C6\u89D2")),Tn())}function Pd(n=1){let t=St.blobs.filter(i=>!i.pet&&(i===fe||i.p.distanceTo(yt.target)<22)),e=t.indexOf(fe);ss(t[(e+n+t.length)%t.length],!!ht)}function r0(){let n=St.blobs.filter(i=>!i.pet&&i!==fe&&!i.distant&&i.p.distanceTo(yt.target)<15&&(i.mode==="pair"||i.cast>0||i.task==="\u8FFD\u7EE3\u7403")),t=St.blobs.filter(i=>!i.pet&&!i.distant&&i.p.distanceTo(yt.target)<15),e=n.length?n:t.length?t:St.blobs.filter(i=>!i.pet&&!i.distant);ss(e[Math.floor(Math.random()*e.length)],!1,!0),n0=si+9}function jc(){if(ht){let e=le?.shadow||ht;Wr(),ss(e);return}let n=is==="below"?-1:1,t=St.blobs.filter(e=>!e.pet&&e.sign===n).sort((e,i)=>e.p.distanceToSquared(yt.target)-i.p.distanceToSquared(yt.target))[0];ss(fe||t||St.blobs[0],!0)}function ur(){return W(-Math.sin(yt.yaw)*yt.sign,0,-Math.cos(yt.yaw))}var oi=()=>ht?.d.gift==="\u5FA1\u91D1",rn=()=>ht?.d.gift==="\u5FA1\u6C34",Qe=()=>ht?.d.gift==="\u5FA1\u98CE",rs=()=>ht?.d.gift==="\u7F29\u5730";function th(){yt.sign=ht.sign,yt.center.copy(ht.p),yt.center.y+=ht.sign*.64,yt.target.copy(yt.center),gi(),Fr.matches||gt("#space-vignette").animate([{backgroundColor:"#172427e0"},{backgroundColor:"#17242700"}],{duration:330,easing:"ease-out"})}function Gg(){if(!(!rs()||Jt)){if(!St.seal.back(ht)){$t("\u8FDC\u8DDD\u77AC\u79FB\u540E\uFF0C\u58A8\u5370\u4F1A\u4FDD\u7559 8 \u79D2",1600);return}sn?.blink(),th(),$t("\u56DE\u5230\u4E86\u58A8\u5370\u5904",1300)}}function ja(n){Jt&&(Jt.zoom=Xt(Jt.zoom*n,1,12))}var Hn=null;function $c(n,t){Gi(),!(!Qe()||Hn)&&(Hn={kind:n,id:t,start:performance.now()},n==="pull"&&gi(),t==="q"&&Ke==="heading"&&Le.lock())}function Zc(n=!1){let t=Hn?.kind==="push"&&performance.now()-Hn.start<220;Hn=null,St?.wind.direct(null,null),t&&!n&&Qe()&&lr(),Le&&Ke==="heading"&&!Ja()&&!Jt&&!Hn&&Le.unlock()}function zd(){if(Gi(),!Qe())return;Rs=null;let n=St.wind.flight(ht);gi(),Tn(),$t(n?"\u4E58\u98CE \xB7 \u7A7A\u683C\u5347\u9AD8\uFF0CX \u4E0B\u964D\uFF0CShift \u52A0\u901F\uFF0CF \u843D\u4E0B":"\u6536\u98CE\u843D\u5730",2100)}function Hg(){if(Gi(),!Qe())return;let n=ht,t=ur(),e=n.p.clone(),i=Xt(1.25/Math.tan(Xt(yt.angle,.14,1.15)),2,9);for(let s=i;s>=0;s-=.5){let r=e.clone().addScaledVector(t,s),o=ne(r,n.sign,1.6);if(!(!o||Math.abs(o.y-e.y)>(n.fly?50:3))&&(r.y=o.y,St.wind.summon(r,n.sign,le?.host))){gi(),$t(le?"\u9F99\u5377\u98CE \xB7 \u501F\u7528\u7ED3\u675F\u65F6\u6536\u98CE":"\u9F99\u5377\u98CE \xB7 12 \u79D2 \xB7 \u6309 E \u9001\u4E00\u9897\u7EE3\u7403\u8FDB\u53BB",2500);return}}$t("\u524D\u65B9\u6CA1\u6709\u843D\u811A\u5904\uFF0C\u79FB\u5230\u5C9B\u9762\u4E0A\u65B9\u8BD5\u8BD5")}function Jw(){if(!Hn||!Qe()||Hn.kind==="push"&&performance.now()-Hn.start<220)return;!St.wind.kind&&Hn.kind==="push"&&gi();let n=nn?1.29:yt.angle,t=ur().multiplyScalar(Math.cos(n)).setY(-Math.sin(n)*ht.sign);St.wind.direct(ht,Hn.kind,t)}var Jt=null,Rs=null;function Wg(n=null){Gi(),!(!(oi()||rs())||Jt||St.metal.moving)&&(Jt={pointerId:n,start:performance.now(),zoom:2,target:null,active:!1},n===null&&Le.lock())}function Kw(){!Jt||Jt.active||performance.now()-Jt.start<230||(Jt.active=!0,ht.aiming=!0,Jt.overhead=nn,hr(!1),Gr=!1,Br=ea=0,gt("#scope").classList.toggle("ink-eye",rs()),gt("#zoom-tools").hidden=!1,gt("#scope").hidden=!1,jn.classList.add("aiming"),$t(Jt.pointerId===null?"\u6EDA\u8F6E\u53D8\u7126 \xB7 \u6731\u5370\u4EAE\u8D77\u53EF\u843D\u811A \xB7 \u677E\u5F00\u8DC3\u8FDB \xB7 \u53F3\u952E\u53D6\u6D88":"\u6ED1\u52A8\u7784\u51C6 \xB7 \u6731\u5370\u4EAE\u8D77\u540E\u677E\u5F00\u8DC3\u8FDB",3200))}function or(n=!1){if(!Jt)return;let t=Jt;if(Jt=null,Ke==="heading"&&!Ja()&&Le.unlock(),!t.active){!n&&performance.now()-t.start<230&&lr();return}if(ht.aiming=!1,hr(t.overhead),be.fov=39,be.updateProjectionMatrix(),gt("#zoom-tools").hidden=!0,gt("#scope").hidden=!0,jn.classList.remove("aiming"),n){$t("\u5DF2\u53D6\u6D88",750);return}if(!t.target){$t("\u6CA1\u6709\u843D\u811A\u5904\uFF0C\u5BF9\u51C6\u5C9B\u9762\u6216\u6808\u9053\u518D\u8BD5\u8BD5",1800);return}if(rs()){St.seal.cross(ht,t.target)&&(sn?.blink(),th(),$t(t.target.name+(St.seal.remaining?" \xB7 8 \u79D2\u5185\u6309 "+(le?"G":"R")+" \u56DE\u58A8":" \xB7 \u51FA\u53D1\u5904\u60AC\u7A7A\uFF0C\u6CA1\u6709\u7559\u4E0B\u58A8\u5370"),2200));return}St.metal.dash(ht,t.target)&&(sn?.blink(),gi(),$t("\u8E0F\u91D1\u8DC3\u8FDB \xB7 "+t.target.name,1250))}function qg(){if(!(!ht||Jt||St.metal.moving)){if(Gi(),rn()&&St.water.climb(ht)){Xs(),$t("\u9006\u7011\u800C\u4E0A");return}if(!(ht.swim&&!ht.host)){if(ht.shading){cr(!0);return}oi()?St.metal.jump(ht):ht.fly||(Qe()&&(Rs=performance.now()),St.jump(ht)),mi()}}}function Xg(){if(Gi(),!(!oi()||Jt||St.metal.moving))if(St.metal.count)St.metal.unload(),cn(),$t("\u4F19\u4F34\u4EEC\u843D\u5730\u5566",1e3);else{let n=St.metal.gather(ht);n&&Pa(),$t(n?"\u63A5\u4E0A\u4E86 "+n+" \u53EA\u56E2\u5B50 \xB7 \u518D\u6309 "+(le?"G":"R")+" \u653E\u4E0B":"\u5230\u4F19\u4F34\u8EAB\u8FB9\u518D\u6309 "+(le?"G":"R"),2e3)}}function Ld(n){if(Gi(),!oi()||Jt||St.metal.moving)return;Le.locked()?dn.setFromCamera(Ko.set(0,0),be):Kc(n);let e=St.blobs.filter(r=>!r.pet&&r!==ht&&r.root.visible&&r.sign===ht.sign).map(r=>r.ball);for(let r of St.items)r.worry||e.push(r.obj.children[0]);let i=dn.intersectObjects(e,!1).find(r=>!$e||r.point.y<=$e),s=i&&(i.object.userData.blob||St.items.find(r=>r.obj===i.object.parent));if(!s){$t("\u70B9\u56E2\u5B50\u6216\u7EE3\u7403\u6258\u8D77 \xB7 "+(le?"G":"R")+" \u4E00\u8D77\u63A5\u8D70",1300);return}s.riding?(St.metal.unload(s,be.getWorldDirection(W())),mi(),$t(s.obj?"\u63A5\u7403\uFF01":"\u843D\u5730\u5566",850)):St.metal.board(ht,s)?(cn(2),$t(s.obj?"\u518D\u70B9\u7EE3\u7403\u5C06\u5B83\u63B7\u51FA":"\u518D\u70B9\u4E00\u4E0B\u653E\u4E0B\uFF0C"+(le?"G":"R")+" \u653E\u4E0B\u5168\u90E8",1600)):$t(St.metal.count>=6?"\u5DF2\u5E26\u4E0A\u516D\u4E2A\u4F19\u4F34\u6216\u7EE3\u7403":"\u518D\u9760\u8FD1\u4E00\u4E9B",1e3)}function $g(){if(rn()){if(Gi(),ht.boat||ht.climbing){$t("\u4E0B\u8239\u6216\u79BB\u5F00\u7011\u5E03\u540E\u518D\u5524\u6F6E");return}if(St.water.tide){$t("\u6D6A\u6F6E\u8FD8\u5728\u524D\u884C\uFF0C\u6309 Q \u8DC3\u79BB\u6D6A\u5C16");return}St.water.wave(ht,ur())&&(Xs(),$t("\u4E58\u6D6A \xB7 \u6309 Q \u8DC3\u79BB\u6D6A\u5C16",1350))}}function Id(n){if(!rn())return;Gi(),Le.locked()?dn.setFromCamera(Ko.set(0,0),be):Kc(n);let t=St.blobs.filter(s=>!s.pet&&s!==ht&&s.root.visible&&s.sign===ht.sign).map(s=>s.ball);t.push(...St.water.art.shells.filter(s=>s.visible));let e=dn.intersectObjects(t,!1).find(s=>!$e||s.point.y<=$e),i=St.water.bubble(ht,e?.object.userData.blob);if(!i){$t("\u70B9\u9644\u8FD1\u7684\u4F19\u4F34\u5957\u4E0A\u6C34\u6CE1\uFF0C\u518D\u70B9\u4E00\u4E0B\u6233\u7834",1400);return}i==="pop"?mi():cn()}function lr(){if(!ht||Jt||St.metal.moving)return;Gi();let n=ht,t=n.d.gift;if(t==="\u5FA1\u6C34"&&(n.boat||n.climbing||n.swim&&n.p.y<Ft-.85)){$t(n.boat?"\u4E0B\u8239\u540E\u5373\u53EF\u8E0F\u83B2":n.climbing?"\u6B63\u5728\u9006\u6E38":"\u6309\u7A7A\u683C\u6D6E\u5230\u6C34\u9762\uFF0C\u6309\u4F4F\u7A7F\u6D41\u53EF\u8DC3\u51FA\u6C34\u9762",1350);return}if(n.cool>0){$t("\u8FD8\u6709 "+Math.ceil(n.cool*10)/10+" \u79D2",650);return}let e=St.cast(n,ur(),!0);t==="\u7F29\u5730"&&!e.blocked&&sn?.blink(),t==="\u7F29\u5730"&&e.blocked&&$t("\u524D\u9762\u6CA1\u6709\u843D\u811A\u5904\uFF0C\u6362\u4E2A\u65B9\u5411\u8BD5\u8BD5",1e3),t==="\u666E\u901A"&&$t(e.friends?e.friends+" \u53EA\u56E2\u5B50\u7B54\u5E94\u6765\u73A9\u4E86":"\u9760\u8FD1\u540C\u4E00\u5C42\u7684\u4F19\u4F34\u518D\u8BD5\u8BD5",1800),t==="\u5FA1\u98CE"&&$t(e.balls?"\u7EE3\u7403\u4E5F\u98DE\u8D77\u6765\u4E86\uFF01":e.friends?"\u5E26\u7740 "+e.friends+" \u53EA\u56E2\u5B50\u4E58\u98CE\u800C\u8D77":"\u9760\u8FD1\u56E2\u5B50\u6216\u7EE3\u7403\uFF0C\u4E00\u8D77\u4E58\u98CE",1500)}function Qw(n){let t=fe?.p||yt.target,i=St.blobs.filter(s=>!s.pet&&s.d.gift===n&&!s.distant&&s.mode!=="held").sort((s,r)=>s.p.distanceToSquared(t)-r.p.distanceToSquared(t))[0];if(!i){$t("\u9644\u8FD1\u8FD8\u6CA1\u627E\u5230\u8FD9\u7C7B\u56E2\u5B50");return}Dn(),ht!==i&&ss(i,!0),$t(n+" \xB7 "+Si[n],4200)}function tS(){let n=fe?.d.gift==="\u5FA1\u91D1"?fe:St.blobs.filter(t=>t.d.gift==="\u5FA1\u91D1"&&t.sign===1).sort((t,e)=>t.p.distanceToSquared(yt.target)-e.p.distanceToSquared(yt.target))[0];n&&(ss(n,!0),$t(Si.\u5FA1\u91D1,4200))}function o0(){if(!ht||Jt||St.metal.moving&&!le)return;let n=ht;if(le||n.host){qc();return}if(!n.crossing){if(rn()&&St.water.climb(n)){Xs(),$t("\u9006\u7011\u800C\u4E0A");return}if(n.swim){if(n.p.y<Ft-.85){$t("\u6309\u4F4F\u7A7A\u683C\u6D6E\u4E0A\u6D77\u9762\u5373\u53EF\u4E58\u821F");return}n.boat=!n.boat,Xs(),eh();return}if($a){let t=ri.spots.find(e=>e.from===$a.to);cr(),n.p.copy(t.p),n.p.z+=.82,n.sign=t.sign,yt.sign=n.sign,n.vel.set(0,0,0),n.floor=!0,n.fly=!1,n.cast=0,n.waterJumps=0,yt.center.copy(n.p),yt.yaw=0,yt.angle=.29,St.burst(n.p),Pa(),$t(t.from==="temple"?"\u4E00\u6B65\u5230\u4E86\u4E91\u4E0A\u5929\u5BAB":t.from==="mirror"?"\u5230\u4E86\u955C\u6708\u6E7E":n.sign<0?"\u811A\u4E0B\u662F\u5C9B\u5E95\uFF0C\u5934\u9876\u662F\u4E91\u6D77":"\u56DE\u5230\u6D6E\u5C9B"),$a=null;return}if(Vr==="\u4E0A\u697C"||Vr==="\u4E0B\u697C"){cr(),n.p.y+=Vr==="\u4E0A\u697C"?3.4:-3.4,n.vel.set(0,0,0),n.floor=!0,St.burst(n.p),Rr(),$t("\u6309\u4F4F Shift \u518D\u6309 E \u53EF\u4EE5\u4E0B\u697C");return}if(Vr==="\u8336\u4F1A"){Wd();return}a0()}}function Wd(){let n=St.call(W(-2.75,0,2),ht,"\u559D\u8336");Pa(),$t(n?"\u9644\u8FD1\u7684\u56E2\u5B50\u6765\u559D\u8336\u4E86":"\u9644\u8FD1\u7684\u56E2\u5B50\u90FD\u5728\u5FD9")}function a0(){if(Qe()||oi()&&!ht.floor){let i=ht,s=ur();St.toy(i.p.clone().addScaledVector(s,1).add(W(0,.8*i.sign,0)),i.sign);let r=St.items.at(-1);r.vel.copy(s).multiplyScalar(5.5),r.vel.y=4*i.sign,r.cool=.38,mi();return}let n=fe?fe.p.clone():yt.target.clone();ht&&n.addScaledVector(ur(),1.2),!fe&&is==="all"&&n.copy(qt.tea.p);let t=fe?.sign||(is==="below"?-1:1),e=ne(n,t,1);if(!e){$t("\u628A\u955C\u5934\u5BF9\u51C6\u4E00\u5757\u7A7A\u5730\uFF0C\u6216\u9009\u4E2D\u4E00\u53EA\u56E2\u5B50");return}n.y=e.y+1.1*t,St.toy(n,t),mi()}function l0(){Dn(),Zn=!Zn,Qc.clear(),Zn&&(ht||jc(),Le.unlock(),Ci=!1,hr(!0),yt.dist=Math.max(16,yt.dist),Tn()),$t(Zn?"\u7559\u58A8 \xB7 \u65B9\u5411\u952E\u843D\u7B14\uFF0CP \u6536\u7B14\uFF0CO \u5BFC\u51FA":"\u5DF2\u6536\u7B14\uFF0C\u753B\u8FF9\u4FDD\u7559")}function Za(){let n=jn.classList.toggle("clean");gt("#restore-ui").hidden=!n,Dn(),gt("#blob-card").hidden=!0}function Tn(){let n=matchMedia("(pointer:coarse)").matches||innerWidth<900;gt("#joy").hidden=gt("#touch-act").hidden=!ht||!n,gt("#sink").hidden=!ht?.fly&&!ht?.swim,gt("#rise").textContent=ht?.fly||ht?.swim?"\u5347":"\u8DF3",gt("#eye-tools").hidden=!rs(),gt("#water-tools").hidden=!rn(),gt("#wind-tools").hidden=!Qe(),Qe()&&(gt("#wind-fly").textContent=ht.fly?"\u843D\u4E0B":"\u4E58\u98CE"),gt("#shadow-tools").hidden=!!le||ht?.d.gift!=="\u9041\u5F71";for(let i of["#carry","#wind-storm","#ink-return","#tide"]){let s=gt(i);s.title=s.title.replace(/^[RG] /,le?"G ":"R ")}gt("#gold-tools").hidden=!oi(),gt("#boost").hidden=!n,gt("#steering").hidden=!ht,gt("#steering").textContent=Jg[Ke],gt("#focus-strip").hidden=!fe,gt("#who").classList.toggle("borrowed",!!le),gt("#population").textContent=St.family;let t=ht?[["cast","gold",Nr[ht.d.gift],lr],["interact","toy",Vr||"\u7EE3\u7403",o0],["embody-btn","exit","\u9000\u51FA",jc],["pov","watch",Ci?"\u8DDF\u968F":"\u7B2C\u4E00\u4EBA\u79F0",Qg],["clean","clean","\u51C0\u5C4F",Za]]:[["watch","watch",Ai?"\u505C\u4E0B":"\u968F\u4FBF\u770B\u770B",()=>{Ai?(Ai=!1,Tn()):r0()}],["toy","toy","\u7EE3\u7403",a0],["embody-btn","play","\u5316\u8EAB",jc],["gold","gold","\u5FA1\u91D1",tS],["clean","clean","\u51C0\u5C4F",Za]],e=gt("#actions");e.replaceChildren();for(let[i,s,r,o]of t){let a=document.createElement("button");a.id=i,a.innerHTML=e0(s)+"<span>"+r+"</span>",a.onclick=o,a.classList.toggle("on",Ai&&i==="watch"||!!ht?.fly&&i==="cast"),i==="cast"&&(a.title=le&&ht.d.gift==="\u9041\u5F71"?"\u6309\u4F4F Q \u5316\u5F71\uFF0CR \u8DC3\u51FA":Si[ht.d.gift].replace("R ",le?"G ":"R "),Qe()&&(a.onpointerdown=l=>{l.button===0&&$c("push",l.pointerId)},a.onclick=l=>{l.detail||lr()}),ht.d.gift==="\u9041\u5F71"&&(a.onpointerdown=l=>{l.button===0&&Dd(l.pointerId)},a.onclick=l=>{l.detail||$t("\u6309\u4F4F\u6280\u80FD\u5316\u5F71\uFF0C\u677E\u5F00\u6062\u590D")}),ht.d.gift==="\u5FA1\u6C34"&&(a.onpointerdown=l=>{l.button===0&&(Qo=l.pointerId,lr())},a.onclick=l=>{l.detail||lr()})),e.append(a)}}function eh(){if(!fe)return;let n=fe,t=ne(n.p,n.sign),e=n.sign>0&&n.p.y>=Ft-.85&&t?.y<Ft-.38,i=n.climbing?"\u98DE\u7011":e?"\u6D77\u9762":n.swim&&!t?.s.r?n.p.y<Ft-.85?"\u6D77\u5E95":"\u6D77\u9762":t?.s.name||"\u4E91\u6D77",s=Bd();le&&gt("#who").style.setProperty("--remaining",100*s/Ud+"%");let r=le?"\u9644\u5F71 \xB7 "+n.d.gift+" \xB7 "+Math.ceil(s)+" \u79D2":Vg(n)+" \xB7 "+(ht?n.host?"\u9644\u5F71 \xB7 "+Vg(n.host):n.fly?"\u98DE\u884C\u4E2D":n.boat?"\u884C\u821F":n.climbing?"\u9006\u7011":St.water.tide?.riding?"\u4E58\u6D6A":n.flowing?"\u7A7F\u6D41":n.swim?n.p.y<Ft-.8?"\u6F5C\u6C34":rn()?"\u8E0F\u6C34":"\u6E38\u6CF3":"\u5316\u8EAB\u4E2D":n.task);if(r!==Og&&(gt("#who").textContent=r,Og=r),gt("#place").textContent!==i&&(gt("#place").textContent=i),ht){if(oi()){let f=St.metal.count,h=f?"\u653E\u4E0B \xB7 "+f:"\u63A5\u4F19\u4F34";gt("#carry").textContent!==h&&(gt("#carry").textContent=h),gt("#sight").classList.toggle("on",!!Jt?.active)}if(rs()){let f=gt("#ink-return"),h=Math.ceil(St.seal.remaining);f.hidden=!h||!!Jt;let p="\u56DE\u58A8 \xB7 "+h+"s";f.textContent!==p&&(f.textContent=p)}if(Qe()){let f=St.wind.storm,h=f?"\u65CB\u98CE "+Math.ceil(f.borrower?Math.min(s,f.life):f.life)+"s":"\u9F99\u5377\u98CE";gt("#wind-storm").textContent!==h&&(gt("#wind-storm").textContent=h),gt("#wind-pull").classList.toggle("on",St.wind.kind==="pull"),gt("#wind-fly").classList.toggle("on",n.fly)}if(n.d.gift==="\u9041\u5F71"){let f=n.host?"\u8131\u79BB":"\u9644\u5F71";gt("#attach").textContent!==f&&(gt("#attach").textContent=f),gt("#attach").classList.toggle("on",!!n.host),gt("#surge").classList.toggle("on",!!n.surge)}let l=rn()?St.water.count(n):0;if(rn()){let f=gt("#pearls"),h=gt("#tide"),p=l+" / "+Ju;f.textContent!==p&&(f.textContent=p),h.classList.toggle("ready",!St.water.tide),gt("#current").classList.toggle("on",!!n.flowing)}let c=gt("#cast span"),u=n.host?"\u9644\u5F71\u4E2D":n.crossing?"\u5F71\u6E21\u4E2D":n.shading?n.cling?"\u8D34\u58C1\u9041\u884C":n.glide?.kind==="rim"?"\u6CBF\u5CB8\u5BFB\u6865":n.glide?.kind==="bridge"?"\u5FAA\u6865\u75BE\u884C":"\u8D34\u5730\u9041\u884C":St.metal.moving?"\u8E0F\u91D1\u8DC3\u8FDB":Qe()&&St.wind.kind==="push"?"\u5439\u98CE\u4E2D":n.climbing?"\u9006\u7011\u800C\u4E0A":n.cool>0?(Math.ceil(n.cool*10)/10).toFixed(1)+" \u79D2":n.waterJumps>=2?"\u8E0F\u83B2\u518D\u8DF3":n.waterJumps?"\u7A7A\u4E2D\u518D\u8DF3":Nr[n.d.gift];c.textContent!==u&&(c.textContent=u)}let o=n.p;$a=ri.spots.find(l=>l.sign===n.sign&&o.distanceTo(l.p)<2.05);let a="\u7EE3\u7403";le||n.host?a="\u8DC3\u51FA":rn()&&!n.climbing&&!n.boat&&Sc(n)?a="\u9006\u7011":n.swim?a=n.boat?"\u4E0B\u8239":"\u4E58\u821F":$a?a="\u7A7F\u6708\u95E8":Math.hypot(o.x+5,o.z+2.5)<1.62&&o.y>-.3&&o.y<7.2&&n.floor?a=o.y>6||o.y>3&&jt.has("shift")?"\u4E0B\u697C":"\u4E0A\u697C":o.distanceTo(W(-2.75,0,2))<2.3&&(a="\u8336\u4F1A"),(a!==Vr||ht&&ht.fly!==gt("#cast").classList.contains("on"))&&(Vr=a,ht&&Tn())}function eS(){if(!fe)return;Gn(),Dn(),Ai=!1,Tn();let n=gt("#blob-card"),t=fe,e=t.d;n.hidden=!1,n.innerHTML='<button class="close">\u2715</button><h4></h4><p></p><input maxlength="10" placeholder="\u7ED9\u5B83\u8D77\u540D\uFF08\u53EF\u7559\u7A7A\uFF09"><div class="panel-btns"><button class="btn" id="rename">\u4FDD\u5B58\u540D\u5B57</button><button class="btn" id="split">\u5206\u88C2</button></div><select aria-label="\u88C5\u626E"><option value="">\u4E0D\u6234\u88C5\u9970</option><option>\u6731\u7802\u70B9</option><option>\u7AF9\u53F6</option><option>\u9EDB\u9752\u7EB9</option></select><button class="btn" id="wear">\u6362\u88C5</button>',n.querySelector("h4").textContent=e.gift+" \xB7 "+t.task,n.querySelector("p").textContent=(e.personality.social>.5?"\u7231\u51D1\u70ED\u95F9":"\u559C\u6B22\u72EC\u5904")+" \xB7 "+Nr[e.gift]+"\u3002"+Si[e.gift]+xg(t),n.querySelector(".close").onclick=()=>n.hidden=!0;let i=n.querySelector("input"),s=n.querySelector("select");i.value=e.name,s.value=e.accessory||"",gt("#rename").onclick=()=>{ie(()=>{e.name=i.value.trim(),e.named=!0},{silent:!0}),n.hidden=!0},gt("#split").onclick=()=>{St.split(t)||$t("\u9662\u5B50\u91CC\u5DF2\u6709 60 \u53EA\u56E2\u5B50"),n.hidden=!0,Tn()};function r(){return s.value&&!e.owned?.includes(s.value)&&s.value!==e.accessory?s.selectedIndex*4+4:0}s.onchange=()=>gt("#wear").textContent=r()?"\u6362\u88C5 \xB7 "+r()+" \u7075\u5C18":"\u6362\u88C5",s.onchange(),gt("#wear").onclick=()=>{if(r()&&!Hm(r())){$t("\u7075\u5C18\u4E0D\u591F\u4E86");return}ie(()=>{e.owned=[...new Set([...e.owned||[],e.accessory,s.value].filter(Boolean))],e.accessory=s.value||null},{silent:!0}),Nc(t),cn(),n.hidden=!0}}function Dn(){gt("#panel").hidden=!0,na=""}function Jc(){let n=At.settings.universe||"mist";ri.palette(n,At.settings.fog??.5),Oe.fog.density*=Math.min(1,be.aspect/1.16),n==="rain"&&(Oe.fog.density*=1.55),jn.classList.toggle("night",n==="night"),gt("#universe-title").textContent=Gc[n]}function Wc(n){if(Gn(),na===n){Dn();return}na=n,gt("#blob-card").hidden=!0,gt("#panel").hidden=!1,gt(".panel-title").textContent=n==="help"?"\u600E\u4E48\u73A9":n==="skills"?"\u56E2\u5B50\u5929\u8D4B":"\u9020\u5883";let t=gt("#panel-body");if(t.scrollTop=0,n==="skills"){t.innerHTML="<p>\u9009\u4E00\u7CFB\u5316\u8EAB\u6700\u8FD1\u7684\u56E2\u5B50\u3002\u6309 Q \u6216\u70B9\u4E0B\u65B9\u6280\u80FD\u65BD\u5C55\uFF0CT \u6253\u5F00\u8FD9\u5F20\u8868\u3002</p>";for(let[i,s]of Object.entries(Si)){let r=document.createElement("button");r.className="skill-choice",r.dataset.gift=i,r.innerHTML="<b>"+i+" \xB7 "+Nr[i]+"</b><span>"+s+"</span>",r.onclick=()=>Qw(i),t.append(r)}return}if(n==="help"){t.innerHTML="<h4>\u753B\u5883\u4E0E\u51FA\u6D77</h4><p>\u6309 P \u5F00\u542F\u7559\u58A8\uFF0C\u79FB\u52A8\u4F5C\u753B\u3002\u9020\u5883\u53EF\u8C03\u7B14\u58A8\u3001\u6E05\u58A8\u548C\u5BFC\u51FA\uFF0CH \u51C0\u5C4F\u3002\u5165\u6D77\u540E\u6309\u7A7A\u683C\u4E0A\u6D6E\uFF0CX \u4E0B\u6F5C\uFF0C\u6C34\u9762\u6309 E \u4E58\u821F\u6216\u4E0B\u8239\u3002J \u6253\u5F00\u5C71\u6D77\u624B\u8BB0\u3002\u53F8\u5357\u7684\u7EA2\u8272\u52FA\u67C4\u59CB\u7EC8\u6307\u5357\uFF0C\u6570\u5B57\u662F\u89C6\u7EBF\u65B9\u4F4D\u3002\u5C71\u6D77\u56FE\u4E0A\u5317\u4E0B\u5357\uFF0C\u84DD\u8272\u7BAD\u5934\u8868\u793A\u4F60\u5728\u770B\u54EA\u8FB9\uFF0C\u91D1\u8272\u83F1\u5F62\u662F\u4E0A\u5CB8\u70B9\u3002\u5165\u6C34\u540E\u8DDF\u7740\u53F8\u5357\u65C1\u7684\u91D1\u7BAD\u5934\u627E\u6700\u8FD1\u7684\u706F\u6E21\uFF0C\u6D6E\u51FA\u6C34\u9762\uFF0C\u6E38\u6216\u5212\u5230\u4E24\u76CF\u7EA2\u706F\u7B3C\u4E4B\u95F4\uFF0C\u6CBF\u6728\u5761\u76F4\u8D70\u4E0A\u5CB8\u3002</p><h4>\u770B\u770B\u5B83\u4EEC\u5728\u505A\u4EC0\u4E48</h4><p>\u70B9\u4E00\u4E0B\u56E2\u5B50\u8DDF\u62CD\uFF0C\u70B9\u4E0B\u65B9\u540D\u5B57\u80FD\u6539\u540D\u3001\u88C5\u626E\u3001\u5206\u88C2\u3002\u6309\u4F4F\u56E2\u5B50\u62CE\u8D77\uFF0C\u8F7B\u653E\u6216\u7529\u51FA\u53BB\u3002\u70B9\u51FB\u77F3\u684C\u5F00\u8336\u4F1A\uFF0C\u8E29\u4E0A\u83B2\u82B1\u4F1A\u5F39\u8D77\u6765\u3002\u6309 Esc \u8FD4\u56DE\u3002</p><h4>\u53BB\u522B\u5904\u770B\u770B</h4><p>\u6309 M \u6253\u5F00\u5C71\u6D77\u56FE\uFF0C\u70B9\u5730\u540D\u89C2\u5BDF\u6216\u5E26\u540C\u4F34\u8FC7\u53BB\u3002\u62D6\u52A8\u73AF\u89C6\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u53F3\u952E\u62D6\u52A8\u5E73\u79FB\uFF0C\u53CC\u51FB\u5730\u9762\u79FB\u5230\u8FD1\u5904\u3002WASD \u98DE\u884C\uFF0C\u7A7A\u683C\u4E0A\u5347\uFF0CShift \u4E0B\u964D\u3002\u300C\u6D1E\u6E56\u300D\u4F1A\u5256\u5F00\u4E0A\u65B9\u5EAD\u9662\u3002</p><h4>\u5316\u8EAB</h4><p>\u5316\u8EAB\u65F6\uFF0C\u6234\u6843\u82B1\u7684\u58A8\u56E2\u5B50\u4F1A\u8DDF\u5728\u4F60\u8EAB\u8FB9\u3002\u7B2C\u4E00\u4EBA\u79F0\u4E0B\u5979\u4F1A\u6682\u505C\u8DDF\u968F\uFF0C\u5207\u56DE\u8DDF\u968F\u89C6\u89D2\u6216\u4FEF\u89C6\u65F6\u518D\u56DE\u6765\u3002\u5E73\u65F6\u4F60\u8DF3\u5979\u8DF3\uFF0C\u4F60\u98DE\u5979\u98DE\uFF0C\u9041\u5F71\u65F6\u5316\u4F5C\u7C89\u8272\u5F71\u5B50\uFF0C\u77AC\u79FB\u540E\u5979\u4F1A\u5E26\u7740\u6843\u82B1\u51FA\u73B0\u5728\u8EAB\u65C1\u3002\u505C\u4E0B\u811A\u6B65\uFF0C\u5979\u4F1A\u9760\u8FC7\u6765\u770B\u4F60\u3002</p><p>WASD / \u6447\u6746\u79FB\u52A8\uFF0CShift \u52A0\u901F\uFF0C\u7A7A\u683C\u8DF3\u8DC3\u3002V \u7B2C\u4E00\u4EBA\u79F0\uFF0CT \u9009\u5929\u8D4B\uFF0CQ \u65BD\u5C55\uFF0CE \u4E92\u52A8\u3002</p><h4>\u9041\u5F71</h4><p>\u6309\u4F4F Q \u6216\u5E95\u90E8\u6280\u80FD\u5316\u5F71\uFF0C\u6CBF\u5CB8\u81EA\u52A8\u63A5\u6865\uFF0C\u8FCE\u5899\u6500\u722C\uFF0C\u7A7A\u683C\u8E6C\u8DF3\u3002\u6309\u4F4F Shift \u51B2\u5411\u5BF9\u5CB8\uFF0C\u4F1A\u6CBF\u58A8\u8FF9\u5F71\u6E21\uFF0C\u627E\u4E0D\u5230\u843D\u70B9\u5C31\u6CBF\u5CB8\u5BFB\u6865\u3002\u624B\u673A\u53EF\u76F4\u63A5\u6309\u4F4F\u300C\u5F71\u6E21\u300D\u914D\u5408\u6447\u6746\u3002</p><p>\u5316\u5F71\u65F6\u7784\u51C6\u6811\u5E72\u3001\u5899\u3001\u77F3\u67F1\u6216\u4F19\u4F34\uFF0C\u51FA\u73B0\u7D2B\u73AF\u540E\u5DE6\u952E\u5F71\u8DC3\uFF0C\u53EF\u8FDE\u7EED\u70B9\u9009\u3002\u5BF9\u51C6\u56E2\u5B50\u6309 R \u9644\u5F71\uFF0C\u6CA1\u5BF9\u51C6\u65F6\u4F1A\u9009\u8EAB\u8FB9\u6700\u8FD1\u7684\u4F19\u4F34\u3002\u677E\u5F00 Q \u4ECD\u4F1A\u8DDF\u968F\u3002\u524D 10 \u79D2\u53EF\u63A7\u5236\u4F19\u4F34\uFF0C\u7528 Q\u3001\u7A7A\u683C\u548C F \u65BD\u5C55\u5B83\u7684\u5929\u8D4B\u3002\u9F99\u5377\u98CE\u3001\u63A5\u4F19\u4F34\u6216\u56DE\u58A8\u6539\u6309 G\u3002\u6309 R \u6216\u70B9\u300C\u8DC3\u51FA\u300D\u968F\u65F6\u8131\u79BB\u3002\u5230\u65F6\u6062\u590D\u8DDF\u968F\uFF0C\u4E5F\u53EF\u6309\u7A7A\u683C\u8DC3\u51FA\u3002</p><h4>\u7F29\u5730\u773C</h4><p>\u8F7B\u6309 Q \u77ED\u95EA\uFF0C\u53EF\u8FDE\u7EED\u65BD\u5C55\uFF0C\u6CA1\u6709\u51B7\u5374\u3002\u957F\u6309 Q \u6216\u6309\u4F4F\u300C\u7F29\u5730\u773C\u300D\uFF0C\u9F20\u6807\u6216\u65B9\u5411\u952E\u9009\u70B9\uFF0C\u7528\u6EDA\u8F6E\u3001\u52A0\u51CF\u952E\u8C03\u5230 1\u201312 \u500D\u3002\u6731\u5370\u4EAE\u8D77\u65F6\u677E\u5F00\u77AC\u79FB\uFF0C\u53F3\u952E\u6216 Esc \u53D6\u6D88\u30028 \u79D2\u5185\u6309 R \u8FD4\u56DE\u58A8\u5370\u3002</p><h4>\u5FA1\u6C34 \xB7 \u8E0F\u83B2</h4><p>\u6C34\u73E0\u59CB\u7EC8\u6EE1\u683C\uFF0C\u6309 Q \u53EF\u5728\u7A7A\u4E2D\u8FDE\u7EED\u8E0F\u83B2\uFF0C\u6B21\u6570\u4E0D\u9650\u3002\u8E0F\u83B2\u5411\u4E0A\u8DF3\u8DC3\uFF0C\u7A7A\u4E2D\u53EF\u7528\u65B9\u5411\u952E\u8C03\u6574\u843D\u70B9\u3002\u6309\u4F4F Q \u843D\u5730\u8FDE\u8DF3\u3002</p><p>\u6309 Shift \u7A7F\u6D41\uFF0C\u7A7A\u4E2D\u70B9\u6309\u53EF\u5C04\u51FA\u6C34\u7BAD\u3002\u8E0F\u6C34\u65F6 X \u4E0B\u6F5C\uFF0C\u6309\u4F4F Shift \u548C\u7A7A\u683C\u51B2\u51FA\u6C34\u9762\u3002\u5728\u6C34\u5E18\u6D1E\u9760\u8FD1\u7011\u5E03\uFF0C\u6309\u7A7A\u683C\u9006\u6E38\u3002</p><p>\u70B9\u4F19\u4F34\u5957\u4E0A\u6C34\u6CE1\uFF0C\u8D70\u8FD1\u63A8\u7740\u73A9\uFF0C\u518D\u70B9\u6233\u7834\u3002R \u5524\u6F6E\uFF0C\u6309 Q \u4ECE\u6D6A\u5C16\u8DC3\u51FA\u3002\u9644\u5F71\u65F6\u6539\u7528 G \u5524\u6F6E\u3002</p><h4>\u5FA1\u98CE</h4><p>\u8F7B\u6309 Q \u653E\u98CE\u7206\uFF0C\u6309\u4F4F Q \u5439\u98CE\uFF0C\u5411\u811A\u4E0B\u5439\u53EF\u5F39\u8D77\u3002\u6309\u4F4F\u53F3\u952E\u6216\u300C\u5438\u98CE\u300D\u628A\u4F19\u4F34\u548C\u7EE3\u7403\u62C9\u8FD1\u3002R \u5728\u524D\u65B9\u653E\u9F99\u5377\u98CE\uFF0CE \u6254\u7EE3\u7403\u3002F \u6216\u957F\u6309\u7A7A\u683C\u8D77\u98DE\uFF0C\u7A7A\u683C\u5347\u3001X \u964D\uFF0CShift \u52A0\u901F\uFF0CF \u843D\u4E0B\u3002</p><h4>\u5FA1\u91D1</h4><p>\u7A7A\u683C\u6216\u8F7B\u6309 Q \u8D77\u8DF3\uFF0C\u7A7A\u4E2D\u518D\u6309\uFF0C\u91D1\u5C5E\u7247\u4F1A\u5728\u811A\u4E0B\u5408\u62E2\u501F\u529B\u3002Shift \u51B2\u523A\uFF0C\u957F\u6309 Q \u7784\u51C6\uFF0C\u6EDA\u8F6E\u53D8\u7126\uFF0C\u6731\u5370\u4EAE\u8D77\u540E\u677E\u5F00\u8DC3\u8FDB\uFF0C\u53F3\u952E\u53D6\u6D88\u3002E \u629B\u7EE3\u7403\u3002</p><p>\u70B9\u56E2\u5B50\u6216\u7EE3\u7403\u6258\u8D77\uFF0C\u518D\u70B9\u653E\u4E0B\u6216\u63B7\u7403\u3002R \u4E00\u6B21\u63A5\u4E0A\u9644\u8FD1\u6700\u591A\u516D\u53EA\u4F19\u4F34\uFF0C\u518D\u6309\u653E\u4E0B\u3002\u624B\u673A\u6309\u4F4F\u300C\u7784\u51C6\u300D\u6ED1\u52A8\uFF0C\u677E\u5F00\u8DC3\u8FDB\u3002</p><p>\u5230\u9601\u697C\u4E2D\u5FC3\u6309 E \u4E0A\u697C\uFF0CShift + E \u4E0B\u697C\u3002\u6D6E\u5C9B\u6708\u95E8\u901A\u5411\u5012\u60AC\u5EAD\u3002\u8DDF\u62CD\u65F6\u7528\u5DE6\u53F3\u7BAD\u5934\u6362\u4E00\u53EA\u3002\u6309 C \u4FEF\u89C6\uFF0C\u518D\u6309\u4E00\u6B21\u8FD8\u539F\u3002\u89C2\u5BDF\u65F6\u6309\u4E0A\u4E0B\u7BAD\u5934\u8C03\u9AD8\u4F4E\uFF0C\u6309 + / \u2212 \u7F29\u653E\u3002</p><h4>\u5316\u8EAB\u540E\u6309 Tab \u5207\u6362\u955C\u5934</h4><p>\u822A\u5411\u8DDF\u968F\u65F6 W \u524D\u8FDB\uFF0CA / D \u6216\u79FB\u52A8\u9F20\u6807\u8F6C\u5411\uFF0CS \u6389\u5934\u3002\u81EA\u7531\u63A2\u7D22\u65F6\u9F20\u6807\u56FA\u5B9A\uFF0C\u76F4\u63A5\u79FB\u52A8\u9F20\u6807\u73AF\u89C6\uFF0C\u6309\u4F4F Alt \u4E34\u65F6\u91CA\u653E\uFF0CEsc \u89E3\u9501\uFF0C\u70B9\u51FB\u753B\u9762\u91CD\u65B0\u9501\u5B9A\u3002\u4E24\u79CD\u6A21\u5F0F\u4E0B\u6309\u4F4F\u53F3\u952E\u53EF\u56DE\u671B\u3002\u81EA\u7531\u62D6\u62FD\u65F6\u5149\u6807\u59CB\u7EC8\u53EF\u7528\u3002</p>";return}let e=(i,s,r,o,a,l)=>'<div class="ctl"><label for="'+i+'" class="ctl-label">'+s+"<output>"+l+'</output></label><input id="'+i+'" type="range" min="'+r+'" max="'+o+'" step="'+a+'" value="'+l+'"></div>';t.innerHTML='<div class="ctl">\u753B\u5883<select id="ctl-universe"><option value="mist">\u9752\u7EFF\u5C71\u6C34</option><option value="line">\u58A8\u97F5</option><option value="rain">\u70DF\u96E8\u6C5F\u5357</option><option value="night">\u6708\u4E0B\u4E39\u9752</option></select></div><div class="panel-btns"><button id="paint" class="btn cinnabar">'+(Zn?"\u6536\u7B14":"\u7559\u58A8\u4F5C\u753B")+'</button><button class="btn" id="erase">\u6E05\u58A8</button></div><p>\u6309 P \u7559\u58A8\u6216\u6536\u7B14\uFF0CO \u5BFC\u51FA\u3002\u58A8\u8FF9\u7559\u5728\u672C\u6B21\u6E38\u89C8\u91CC\uFF0C\u5BFC\u51FA\u53EF\u4FDD\u5B58\u753B\u4F5C\u3002</p>'+Ga.map(([i,s,r,o,a,l])=>e(i,s,r,o,a,At.settings[i]??l)).join("")+'<label class="ctl-label">\u5176\u4ED6\u56E2\u5B50\u7684\u58A8\u8FF9<input id="others" type="checkbox" '+(At.settings.others===!1?"":"checked")+"></label>"+e("count","\u5BB6\u4E2D\u548C\u6BCF\u5904\u5916\u666F\u7684\u56E2\u5B50\u6570\u91CF",12,60,1,St.family)+e("pace","\u6D3B\u52A8\u8282\u594F",.4,1.6,.1,Xa)+'<div class="ctl">\u753B\u8D28<select id="ctl-quality"><option value="auto">\u81EA\u52A8</option><option value="low">\u4F4E \xB7 \u7701\u7535 24 \u5E27</option><option value="med">\u4E2D \xB7 \u5E73\u8861 40 \u5E27</option><option value="high">\u9AD8 \xB7 \u7CBE\u7EC6 60 \u5E27</option></select></div><div class="panel-btns"><button class="btn" id="ctl-reset">\u56DE\u5168\u666F</button><button class="btn" id="gather">\u5F00\u8336\u4F1A</button><button class="btn wide" id="outing">\u8DDF\u56E2\u5B50\u51FA\u6E38</button><button class="btn wide" id="ctl-export">\u5BFC\u51FA\u5C71\u6C34\u753B</button><button class="btn wide" id="ctl-worry">\u5F39\u8D70\u70E6\u607C</button></div>';for(let i of t.querySelectorAll("input[type=range]"))i.oninput=()=>{i.previousElementSibling.querySelector("output").textContent=i.value,Ga.some(([s])=>s===i.id)&&(At.settings[i.id]=+i.value,i.id==="fog"&&Jc())};for(let[i]of Ga)gt("#"+i).onchange=s=>Jo(i,+s.target.value);gt("#others").onchange=i=>Jo("others",i.target.checked),gt("#paint").onclick=l0,gt("#erase").onclick=()=>{Yc.clear(),$t("\u5DF2\u6E05\u58A8")},gt("#ctl-universe").value=At.settings.universe,gt("#ctl-universe").onchange=i=>{Jo("universe",i.target.value),Jc()},gt("#ctl-quality").value=bn,gt("#ctl-quality").onchange=i=>{bn=i.target.value,Jo("quality",bn),Ps()},gt("#count").onchange=i=>{fe?.i>=+i.target.value&&Cs("all"),St.population(+i.target.value),Tn()},gt("#pace").onchange=i=>{Xa=+i.target.value,Jo("pace",Xa)},gt("#ctl-reset").onclick=()=>{Cs("all"),Dn()},gt("#gather").onclick=()=>{Cs("yard"),Wd(),Dn()},gt("#outing").onclick=()=>{Wr(),Dn();let i=St.outing();i?(ss(i),$t("\u8DDF\u7740\u5B83\u4EEC\u8D70\u4E00\u6BB5\u5427")):$t("\u5927\u5BB6\u90FD\u5FD9\u7740\u5462\uFF0C\u8FC7\u4E00\u4F1A\u518D\u6765")},gt("#ctl-worry").onclick=()=>{Dn(),document.dispatchEvent(new CustomEvent("open-worry"))},gt("#ctl-export").onclick=c0}var qd=!1;function c0(){qd=!0,Dn()}function nS(){qd=!1;let n=document.createElement("a");n.download="\u5C71\u6D77\u753B\u5377-"+Gc[At.settings.universe]+"-"+De()+".png",ns.toBlob(t=>{if(!t){$t("\u753B\u4F5C\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u91CD\u8BD5");return}n.href=URL.createObjectURL(t),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)})}function Xd(){let n=(fe?.p||qt.tea.p).clone();n.y+=1.3,St.toy(n,1,!0),St.items.at(-1).vel.copy(ur()).multiplyScalar(5).add(W(0,7,0)),gi(),$t("\u6254\u51FA\u53BB\u5566")}function Kc(n){Ko.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),dn.setFromCamera(Ko,be)}function iS(){let n=[...St.blobs.filter(t=>!t.pet&&t.root.visible).map(t=>t.ball),...ri.parts.filter(t=>t.visible)];return dn.intersectObjects(n,!1).find(t=>!$e||t.point.y<=$e)}function h0(n,t){let[e,i,s,r,o,a]=n,l=fe&&(!fe.local||rn())?fe:St.blobs[0];Cs(e==="home"?"yard":"all"),t?(St.visit(e,l,gg(e,St)),ss(l,!0),wn.has(e)&&(yt.yaw=.09,yt.angle=.46,yt.dist=13.5),Pa(),$t(a+(s<Ft?" \xB7 \u7A7A\u683C\u4E0A\u6D6E\uFF0CX \u4E0B\u6F5C\uFF0C\u6C34\u9762\u6309 E \u4E58\u821F":" \xB7 \u540C\u4F34\u4E5F\u8DDF\u6765\u4E86"))):e!=="home"&&(is=e,yt.target.set(i,s+.8,r+(["temple","east","pool"].includes(e)?2.6:0)),yt.angle=e==="pool"?.24:e==="town"?1.02:.61,yt.yaw=.14,yt.dist=(e==="pool"?29:Math.max(19,o*2.18))*Math.max(1,.86/be.aspect),e==="pool"&&($e=1),["elbow","bend","ferry"].includes(e)&&(yt.angle=.32),gt("#place").textContent=a,document.querySelectorAll("#layers button").forEach(c=>c.classList.remove("on")),$t(n[6]))}function Yg(){Gn(),Dn(),gt("#blob-card").hidden=gt("#atlas").hidden=!0,Gd.open()}function jg(){Gd=yg(St,h0,()=>{Cs("yard"),yt.target.set(3.4,.77,4.95),yt.angle=.23,yt.dist=5.3/Math.min(1,be.aspect),yt.yaw=0,gt("#place").textContent="\u5EAD\u4E2D\u98CE\u7269"},$t)}function sS(){gt("#journal-btn").onclick=Yg,Ke=Object.hasOwn(Jg,At.settings.steering)?At.settings.steering:"heading",Le=Tg(ns,Ug,(o,a)=>{(!Yn||Le.locked())&&(o||a)&&qa(o*.0032,a*.0026)},Gn),gt("#steering").onclick=Ng,gt("#skills").onclick=()=>Wc("skills"),gt("#carry").onclick=Xg,gt("#attach").onclick=qc;let n=gt("#surge");n.onpointerdown=o=>{o.button!==0||ht.host||(n.setPointerCapture(o.pointerId),jt.add("shift"),Dd(o.pointerId))},n.onlostpointercapture=()=>jt.delete("shift"),gt("#tide").onclick=$g,gt("#wind-fly").onclick=zd,gt("#wind-storm").onclick=Hg,gt("#wind-pull").onpointerdown=o=>{o.currentTarget.setPointerCapture(o.pointerId),$c("pull",o.pointerId)},gt("#ink-return").onclick=Gg,gt("#zoom-more").onclick=()=>ja(1.5),gt("#zoom-less").onclick=()=>ja(1/1.5),gt("#zoom-cancel").onclick=()=>or(!0);for(let o of[gt("#sight"),gt("#blink-sight")])o.onpointerdown=a=>{a.button===0&&(o.setPointerCapture(a.pointerId),Wg(a.pointerId),Jt&&(Jt.x=a.clientX,Jt.y=a.clientY,Jt.start-=230))},o.onpointermove=a=>{Jt?.pointerId===a.pointerId&&(qa((a.clientX-Jt.x)*.012,(a.clientY-Jt.y)*.009),Jt.x=a.clientX,Jt.y=a.clientY)},o.onlostpointercapture=a=>{Jt?.pointerId===a.pointerId&&or(!0)};function t(o){As===o.pointerId&&(ht?.host?As=null:cr()),Hn?.id===o.pointerId&&Zc(o.type!=="pointerup"),Jt?.pointerId===o.pointerId&&or(o.type!=="pointerup"),o.pointerId===Qo&&(Qo=null)}window.addEventListener("pointerup",t,!0),window.addEventListener("pointercancel",t,!0),gt("#overhead").onclick=()=>hr(!nn);let e=Pg(h0);gt("#map-btn").onclick=()=>{Gn(!0),Dn(),gt("#blob-card").hidden=!0,Ai=!1,Tn(),e(St,fe?.p||yt.target,ht,fe,Zg.degrees)},gt("#layers").innerHTML=Object.entries(t0).map(([o,[a]])=>'<button data-at="'+o+'">'+e0(o)+a+"</button>").join(""),gt("#layers").onclick=o=>{let a=o.target.closest("button");a&&Cs(a.dataset.at)},gt("#panel-fold").onclick=Dn,gt("#settings-toggle").onclick=()=>Wc("settings"),gt("#help-toggle").onclick=()=>Wc("help"),gt("#restore-ui").onclick=Za,gt("#who").onclick=eS,gt("#prev").onclick=()=>Pd(-1),gt("#next").onclick=()=>Pd(1),gt("#unfollow").onclick=()=>{Wr(),gt("#place").textContent="\u81EA\u7531\u89C2\u5BDF"},ns.onwheel=o=>{if(o.preventDefault(),Jt){ja(Math.exp(-o.deltaY*.002));return}yt.dist=Xt(yt.dist*Math.exp(o.deltaY*.001),1.6,160)},ns.onpointerdown=o=>{if(sn?.blockPointer(o))return;if(Dn(),gt("#blob-card").hidden=!0,Jt&&o.button===2){or(!0);return}if(Qe()&&o.button===2){Le.locked()||ns.setPointerCapture(o.pointerId),$c("pull",o.pointerId);return}if(ht&&Ke!=="drag"&&o.button===2&&(Gr=!0),ht?.shading&&!ht.host&&o.button===0&&Le.locked()){Rd(o);return}if(Le.locked()&&rn()&&o.button===0&&Id(o),Le.locked()&&oi()&&o.button===0&&Ld(o),Le.locked())return;if(ht&&Ke==="free"&&o.pointerType==="mouse"&&o.button===0&&!jt.has("alt")){ht.shading&&!ht.host&&Rd(o),oi()&&Ld(o),rn()&&Id(o),Le.lock();return}if(ns.setPointerCapture(o.pointerId),rr.set(o.pointerId,new te(o.clientX,o.clientY)),rr.size>1){Yn?.held&&St.release(Yn.b),Yn=null;let[l,c]=[...rr.values()];Ha=l.distanceTo(c);return}Kc(o);let a=ht?null:iS();Yn={x:o.clientX,y:o.clientY,time:performance.now(),hit:a,b:o.button===0?a?.object.userData.blob:null,pan:o.button!==0||o.shiftKey,moved:!1,vel:W()}},ns.onpointermove=o=>{Le.locked()||kd.set(o.clientX/innerWidth*2-1,1-o.clientY/innerHeight*2);let a=rr.get(o.pointerId);if(!a)return;let l=o.clientX-a.x,c=o.clientY-a.y;if(a.set(o.clientX,o.clientY),rr.size>1){let[h,p]=[...rr.values()],x=h.distanceTo(p);Ha&&x&&(yt.dist=Xt(yt.dist*Ha/x,1.8,160)),Ha=x;return}let u=Yn;if(!u)return;let f=performance.now()-u.time;if(Math.hypot(o.clientX-u.x,o.clientY-u.y)>5&&(u.moved=!0),!!u.moved)if(u.b&&!u.held&&f>155&&!u.orbit&&(u.held=!0,St.stop(u.b),u.b.mode="held",u.b.task="\u88AB\u62CE\u8D77\u6765",u.plane=new Wn().setFromNormalAndCoplanarPoint(be.getWorldDirection(W()),u.b.p),u.at=performance.now(),Fu()),u.held){Kc(o);let h=dn.ray.intersectPlane(u.plane,W());if(h){let p=Math.max(.015,(performance.now()-u.at)/1e3);u.at=performance.now(),h.y=Xt(h.y,-27,52),u.vel.lerp(h.clone().sub(u.b.p).divideScalar(p),.54).clampLength(0,14),u.b.p.copy(h),u.b.squish=-.14}}else if(u.pan&&!fe){let h=yt.r*.00135;yt.target.addScaledVector(W(-Math.cos(yt.yaw),0,Math.sin(yt.yaw)),l*h),yt.target.y=Xt(yt.target.y+c*h,-26,62)}else u.orbit=!0,qa(l*.006,c*.005),Ai&&(Ai=!1,Tn())};function i(o){Gr=!1,rr.delete(o.pointerId);let a=Yn;if(Yn=null,!!a){if(a.held){St.release(a.b),o.type==="pointerup"&&performance.now()-a.at<95&&a.b.vel.copy(a.vel),gi();return}if(!(a.moved||o.type!=="pointerup")){if(ht?.shading&&!ht.host&&o.button===0){Rd(o);return}if(!a.pan){if(rn()&&o.button===0){Id(o);return}if(oi()&&o.button===0){Ld(o);return}if(a.b){let l=a.b,c=performance.now();l.pokes=(l.pokes||[]).filter(u=>c-u<1500),l.pokes.push(c),l.squish=.48,Fu(l.pokes.length),l.pokes.length>=3?(l.pokes=[],St.split(l)?($t("\u5206\u51FA\u4E86\u4E00\u53EA\u5C0F\u56E2\u5B50"),Tn()):$t("\u9662\u91CC\u5DF2\u7ECF\u6709 60 \u53EA\u4E86")):fe!==l&&ss(l);return}if(a.hit?.point.distanceTo(W(-2.75,.6,2))<1.15){Wd();return}if(a.hit?.object.name==="\u5F39\u83B2"){let l=gc.find(u=>u.distanceTo(a.hit.point)<2)||qt.lotus.p;St.blobs.filter(u=>u.mode==="idle"&&!u.hop&&u.p.distanceTo(l)<7).slice(0,5).forEach((u,f)=>{u.path=[],u.goal=l.clone(),u.delay=f*.45,u.task="\u73A9\u5F39\u83B2"}),cn();return}!ht&&a.hit&&performance.now()-Bg<350&&(Wr(),yt.target.copy(a.hit.point),yt.dist=7,gt("#place").textContent="\u81EA\u7531\u89C2\u5BDF"),Bg=performance.now()}}}}ns.onpointerup=ns.onpointercancel=i;let s=gt("#joy");function r(o){let a=s.getBoundingClientRect();ar.set((o.clientX-a.left-a.width*.5)/39,(o.clientY-a.top-a.height*.5)/39).clampLength(0,1),gt("#joy-knob").style.transform="translate("+ar.x*39+"px,"+ar.y*39+"px)"}s.onpointerdown=o=>{s.setPointerCapture(o.pointerId),r(o)},s.onpointermove=o=>{s.hasPointerCapture(o.pointerId)&&r(o)},s.onlostpointercapture=()=>{ar.set(0,0),gt("#joy-knob").style.transform=""};for(let[o,a]of[["#rise"," "],["#sink","x"],["#boost","shift"],["#current","shift"]]){let l=gt(o);l.onpointerdown=c=>{l.setPointerCapture(c.pointerId),jt.add(a),a===" "&&qg()},l.onlostpointercapture=()=>{jt.delete(a),a===" "&&(Rs=null)}}window.addEventListener("blur",Gn),document.addEventListener("visibilitychange",Gn),window.addEventListener("keyup",o=>{let a=sn?sn.key(o):o.key.toLowerCase(),l=jt.delete(a);a==="q"&&As==="q"&&(ht?.host?As=null:cr()),a==="q"&&Hn?.id==="q"&&Zc(),a==="q"&&Jt?.pointerId===null&&or(),a===" "&&(Rs=null),Ke==="heading"&&!Ja()&&!Jt&&!Hn&&Le.unlock(),l&&a==="alt"&&Ug()&&Le.lock()}),window.addEventListener("keydown",o=>{if(gt("#journal").open){o.key.toLowerCase()==="j"&&gt("#journal").close();return}if(o.ctrlKey&&o.key.toLowerCase()==="k"){Gn();return}if(!jn.classList.contains("active")||!gt("#worry-modal").hidden||!gt("#palette").hidden||o.ctrlKey||o.metaKey)return;let a=sn?sn.key(o):o.key.toLowerCase();if(a==="j"&&!o.repeat&&!o.target.closest("input,textarea,select")&&!jn.classList.contains("clean")){Yg();return}if(a==="m"&&!jn.classList.contains("clean")&&!o.repeat&&!o.target.closest("input,textarea,select")){gt("#map-btn").click();return}if(!gt("#atlas").hidden){a==="escape"&&(gt("#atlas").hidden=!0);return}if(a==="escape"){if(Jt){or(!0);return}if(Le.locked()){Gn();return}jn.classList.contains("clean")?Za():na?Dn():gt("#blob-card").hidden?sn||(ht?jc():Cs("all")):gt("#blob-card").hidden=!0;return}if(!o.target.closest("input,textarea,select")){if(a==="t"&&!o.repeat&&!jn.classList.contains("clean")){Wc("skills");return}if(!na&&([" ","arrowup","arrowdown","arrowleft","arrowright"].includes(a)&&o.preventDefault(),!o.repeat)){if(le&&Jt&&["r","e"].includes(a)){qc();return}if(Jt&&["c","v","r","g","e","tab"].includes(a)){o.preventDefault();return}if(a==="p"){l0();return}if(a==="o"){c0();return}if(a==="c"){hr(!nn);return}if(ht&&a==="tab"){o.preventDefault(),Ng();return}if(ht&&a==="alt"&&(o.preventDefault(),Le.unlock(),Gr=!1),!Jt&&ht&&!(Zn&&nn)&&!ht.cling&&Ke==="heading"&&(a==="s"||a==="arrowdown")&&!jt.has("s")&&!jt.has("arrowdown")&&Qc.reverse(),a==="shift"&&ht?.fly&&Qe()){let l=performance.now();l-Xc<320?(ht.gust=.14,Xc=-1/0):Xc=l}if(jt.add(a),ht&&Kg.includes(a)&&!Yn&&Le.lock(),!ht&&fe&&["arrowleft","arrowright"].includes(a)&&Pd(a==="arrowright"?1:-1),a==="h"&&Za(),!!ht){if(a==="q"&&(oi()||rs()?Wg():Qe()?$c("push","q"):ht.d.gift==="\u9041\u5F71"?Dd("q"):lr()),a==="r"&&(le||ht.d.gift==="\u9041\u5F71")){qc();return}a===(le?"g":"r")&&(rn()?$g():Qe()?Hg():rs()?Gg():oi()&&Xg()),a==="f"&&Qe()&&zd(),a==="v"&&Qg(),a==="e"&&(eh(),o0()),a===" "&&qg()}}}})}function rS(n){if(le&&!le.active){if(!Ja()&&!ar.lengthSq()&&!(rn()&&jt.has("shift")))return;Gi()}if(Kw(),Jt?.active){let c=Number(jt.has("d")||jt.has("arrowright"))-Number(jt.has("a")||jt.has("arrowleft")),u=Number(jt.has("s")||jt.has("arrowdown"))-Number(jt.has("w")||jt.has("arrowup"));(c||u)&&qa(c*n*1.7,u*n*1.2),(jt.has("+")||jt.has("="))&&ja(Math.exp(n*1.6)),jt.has("-")&&ja(Math.exp(-n*1.6));return}if(St.metal.moving)return;Rs!==null&&Qe()&&performance.now()-Rs>=340&&(Rs=null,!ht.fly&&jt.has(" ")&&zd());let t=ar.x+Number(jt.has("d")||ht&&jt.has("arrowright")||!1)-Number(jt.has("a")||ht&&jt.has("arrowleft")||!1),e=-ar.y+Number(jt.has("w")||!!ht&&jt.has("arrowup"))-Number(jt.has("s")||!!ht&&jt.has("arrowdown")),i=ht&&!(Zn&&nn)&&Ke==="heading",s=i&&!ht.cling?Qc.step(yt,t,e,n,Fr.matches):e;if(!ht){let c=fe?0:Number(jt.has("arrowright"))-Number(jt.has("arrowleft")),u=Number(jt.has("arrowdown"))-Number(jt.has("arrowup"));(c||u)&&qa(c*n*1.75,u*n*1.2)}let r=Number(jt.has("-"))-Number(jt.has("+")||jt.has("="));r&&(yt.dist=Xt(yt.dist*Math.exp(r*n*1.5),1.6,160));let o=ur(),a=o.clone().multiplyScalar(s);(!i||ht.cling)&&a.addScaledVector(W(-o.z*yt.sign,0,o.x*yt.sign),t).clampLength(0,1),Jw();let l=Number(jt.has(" "))-Number(jt.has(Qe()?"x":"shift"));if(ht){let c=ht;rn()&&(jt.has(" ")&&!c.climbing&&Sc(c)&&St.water.climb(c),St.water.flow(c,a,jt.has("shift"),n));let u=$m(c,jt.has("shift"));if(c.host)return;c.dive=Number(jt.has(" "))-Number(jt.has("x"));let f=c.shading&&jt.has("shift");f&&!c.surge&&c.glide?.kind==="rim"&&(c.glide=c.shadowDir=null),c.surge=f,c.chainWater=c.d.gift==="\u5FA1\u6C34"&&(jt.has("q")||Qo!==null),c.glide&&(c.glide.kind==="rim"&&Math.abs(t)>.1&&a.dot(c.glide.deck.p.clone().sub(c.p))>.3*c.glide.deck.r||e<-.5&&(!i||!s))&&(c.glide=c.shadowDir=null);let h=c.shading&&i&&!c.cling?u*(1-.46*Math.min(1,Math.abs(t))):u;if(c.fly){let p=Math.atan2(Math.sin(yt.yaw+Math.PI-c.facing),Math.cos(yt.yaw+Math.PI-c.facing));c.bank+=(-Xt(p/n*.14,-.44,.44)-c.bank)*(1-Math.exp(-n*7)),a.multiplyScalar(h).setY(l*(jt.has("shift")?14:5.8)*In(c)*c.sign),jt.has("shift")&&c.d.gift==="\u5FA1\u98CE"&&a.clampLength(0,u),c.gust>0&&jt.has("shift")&&s>0?(c.vel.copy(a),c.gust-=n):(c.gust=0,c.vel.lerp(a,1-Math.exp(-n*(a.lengthSq()<1?18:9))),c.vel.clampLength(0,Math.max(15,u))),c.vel.lengthSq()<1e-4&&c.vel.set(0,0,0)}else c.kick>0||(c.vel.x=a.x*h,c.vel.z=a.z*h);i||Ci?c.facing=yt.yaw+Math.PI:a.lengthSq()>.001&&(c.facing=Math.atan2(a.x*c.sign,a.z))}else!fe&&(a.lengthSq()||l)&&(yt.target.addScaledVector(a,n*9),yt.target.y=Xt(yt.target.y+l*n*8,-26,62),yt.target.x=Xt(yt.target.x,-Fe,Fe),yt.target.z=Xt(yt.target.z,-Be,Be),gt("#place").textContent="\u81EA\u7531\u89C2\u5BDF",is="")}function oS(n,t,e){let i=Math.hypot(t.x,t.z);if(i<1e-6)return;let s=t.x/i,r=t.z/i,o=t.y/i,a=e*i;for(let l=.2;l<e+.2;l+=.2){let c=Math.min(l,a),f=(Xe(n.x+s*c,n.z+r*c)+.28-n.y)/c+.16;if(f>o&&(o=f,a=e/Math.hypot(1,o)),l>=a)break}t.set(s,o,r).normalize()}function aS(n){let t=Jt?.active,e=t||Ci&&!nn,i=Qe()&&!ht.fly&&St.wind.storm&&!e&&!nn&&ht.p.distanceTo(St.wind.storm.center)<10;if(t&&(be.fov=2*Math.atan(Math.tan(39*Math.PI/360)/Jt.zoom)*180/Math.PI,be.updateProjectionMatrix()),!Gr){let v=Fr.matches?0:Math.exp(-n*12);Br=Math.atan2(Math.sin(Br),Math.cos(Br))*v,ea*=v}if(fe){let v=fe;if(ht===v&&!(Zn&&nn)&&v.shadowDir&&Ke==="heading"&&v.vel.lengthSq()&&!Fr.matches){let M=Math.atan2(-v.shadowDir.x*v.sign,-v.shadowDir.z)-yt.yaw;yt.yaw+=Math.atan2(Math.sin(M),Math.cos(M))*(1-Math.exp(-n*10))}if(yt.sign=v.sign,yt.target.copy(v.p),yt.target.y+=v.sign*(t?1.55:Ci?.52:.64)+(v.lift||0),$e=v.sign>0&&v.p.y<-2.8&&Math.hypot(v.p.x,v.p.z)<10?-.72:0,v.p.y<0&&Math.hypot(v.p.x-62,v.p.z+1)<17&&($e=1),v.sign>0&&Math.hypot(v.p.x+5,v.p.z+2.5)<2.65&&v.p.y>-.2&&v.p.y<8&&!v.fly&&($e=Math.max(v.p.y+1.16,v.p.y<2.85?2.46:v.p.y<6.25?5.94:9.32)),i&&(yt.target.y+=1.86*v.sign),!ht&&!Yn&&si>Vd){let M=v.pair?.pair===v?v.pair:null;if(M){if(yt.target.lerp(M.p.clone().add(W(0,.64*v.sign,0)),.42),!Fr.matches&&v.task!=="\u7ED5\u5708\u8FFD"){let A=(M.p.x-v.p.x)*v.sign,k=M.p.z-v.p.z;if(A*A+k*k>.35){let w=Math.atan2(-k,A)-yt.yaw,E=.5*Math.atan2(Math.sin(2*w),Math.cos(2*w));yt.yaw+=Xt(E*n*1.8,-n*.75,n*.75)}}}else Ai&&!Fr.matches&&(yt.yaw+=n*.075)}}let s=fe&&!Yn?.held;(!fe||s)&&yt.center.lerp(yt.target,e?1:1-Math.exp(-n*(ht?.crossing?32:ht?15:s?7:5)));let r=(le&&!le.active||ht?.shading)&&!e&&!nn&&!ht.cling&&Ke==="heading",o=r&&ht.glide?.exit,a=o&&ht.glide.kind!=="rim"?Math.atan2(o.p.y-o.other.p.y,o.bridge.len):0,l=ht?.host||le&&!le.active?.84:.5,c=r?Math.max(0,l+Math.max(0,a)*.64-yt.angle):0;Ad+=(c-Ad)*(1-Math.exp(-n*12));let u=St.water.tide?.riding,h=rn()&&!e&&!nn&&(u||ht.waterJumps||ht.climbing)?Math.max(yt.dist,u?14:9.5):nn&&fe||i?Math.max(11,yt.dist):r?Math.max(yt.dist,6.65):St.metal.count?Math.max(yt.dist,8.5/Math.min(1,be.aspect)):yt.dist;yt.r+=(h-yt.r)*(1-Math.exp(-n*6));let p=i?Math.max(.06,yt.r-3.2):.06;be.near!==p&&(be.near=p,be.updateProjectionMatrix()),kg.constant=$e,Fg!==!!$e&&(Fg=!!$e,Hr.clippingPlanes=$e?[kg]:[]);let x=e?.005:yt.r,y=yt.sign,g=nn&&Zn?1.555:nn?is==="below"?-1.29:1.29:Xt(yt.angle+ea+(e?0:Ad),-1.46,1.48),m=yt.yaw+Br,S=W(Math.sin(m)*Math.cos(g)*y,Math.sin(g)*y,Math.cos(m)*Math.cos(g));if(ht?.cling&&Cd.copy(ht.cling.n),jo+=((ht?.cling&&!e?1:0)-jo)*(1-Math.exp(-n*9)),jo>.005){let M=Math.atan2(Cd.x,Cd.z)-Math.atan2(S.x,S.z),A=Math.atan2(S.x,S.z)+jo*Math.atan2(Math.sin(M),Math.cos(M)),k=g*(1-jo)+.14*jo;S.set(Math.sin(A)*Math.cos(k),Math.sin(k)*y,Math.cos(A)*Math.cos(k))}s&&!e&&y>0&&(yt.center.y<Xe(yt.center.x,yt.center.z)+.3&&yt.center.copy(yt.target),oS(yt.center,S,x)),Zg.update(S,y,ht),be.up.set(0,y,0),be.position.copy(yt.center).addScaledVector(S,x),be.lookAt(yt.center),be.updateMatrixWorld();let _=le?.host||ht?.host;for(let v of St.blobs){let M=_&&v!==_&&!e&&v.p.distanceToSquared(ht.p)<10&&v.p.clone().sub(ht.p).dot(S)>.48;v.root.visible=!v.distant&&!v.host&&!M&&!(e&&(v===ht||v===ht?.host))&&!(t&&v.p.distanceToSquared(yt.center)<22)}for(let v of St.items)v.obj.visible=!t||v.obj.position.distanceToSquared(yt.center)>=22;let b=t?260:bn==="low"?56:84;for(let v of ri.parts){if(v.userData.dynamic){v.visible=!0;continue}let M=v.geometry.boundingSphere;v.visible=!v.userData.outer||M.center.distanceTo(yt.center)<M.radius+b||x>72,!t&&v.userData.outer&&v.visible&&x<60&&M.center.clone().sub(yt.center).dot(S)>Math.max(12,x*.48)&&M.center.distanceTo(be.position)<M.radius+9&&(v.visible=!1)}if(t){dn.setFromCamera(Ko.set(0,0),be);let v=Jt.target=od(dn.ray,ht,$e);gt("#scope").classList.toggle("valid",!!v);let M=(le?"\u9644\u5F71 "+Math.ceil(Bd())+" \u79D2 \xB7 ":"")+Jt.zoom.toFixed(1)+"\xD7 \xB7 "+(v?v.name+(rs()?" \xB7 \u677E\u5F00\u77AC\u79FB":" \xB7 \u677E\u5F00\u8DC3\u8FDB"):"\u5BFB\u627E\u843D\u811A\u5904");gt("#scope output").textContent!==M&&(gt("#scope output").textContent=M)}if(fe&&!e){dn.set(yt.center,S),dn.far=x,dn.near=.35;for(let v of dn.intersectObjects(ri.parts.filter(M=>M.visible&&dn.ray.intersectsBox(M.geometry.boundingBox)),!1))(!$e||v.point.y<=$e)&&(v.object.visible=!1);dn.near=0,dn.far=1/0}}function Ps(){if(!Hr)return;let n=jn.clientWidth||innerWidth,t=jn.clientHeight||innerHeight,e=bn==="low"?1:bn==="high"?2:1.5;Hr.setPixelRatio(Math.min(e,devicePixelRatio||1)),Hr.setSize(n,t,!1),be.aspect=n/t,be.updateProjectionMatrix(),Jc(),is==="all"&&!fe&&(yt.dist=44*Math.max(1,1.29/be.aspect)),Tn()}function nh(){if(Nd){St.blobs[0].d!==At.blobs[0]&&(Wr(),St.dispose(),St=md(Oe,ri.lampMap),Ya.bind(St),jg(),Yc.clear(),Jc(),Cs("all",!0));return}Hr=new Ta({canvas:ns,antialias:!0,alpha:!1}),Oe=new Eo,be=new Mn(39,1,.06,1350),ri=Dg(Oe),St=md(Oe,ri.lampMap),Ya=dg(Oe,ri.lampMap),Ya.bind(St),Od=vg(Oe),jg(),Od.sync(),s0=fg(Oe,ri.lampMap),Wa=_g(Oe),Yc=Sg(Oe),i0=wg(Hr,Oe,be),bn=At.settings.quality||"auto",Xa=At.settings.pace||1,sS(),Ps(),Cs("all",!0),Nd=!0,$t("\u70B9\u56E2\u5B50\u8DDF\u62CD \xB7 \u65B9\u5411\u952E\u73AF\u89C6 \xB7 C \u4FEF\u89C6 \xB7 \u6EDA\u8F6E\u7F29\u653E",5800)}function $d(n){let t=sn?sn.hz():bn==="low"?24:bn==="high"?60:40;if(gt("#journal").open||!gt("#atlas").hidden||Zo&&n-Zo<1e3/t-1)return;let e=Zo?Math.min(.1,(n-Zo)/1e3):.016;Zo=n,si+=e,Ai&&si>n0&&r0(),sn?.before(e),sn?.frozen()?ht&&ht.vel.set(0,0,0):(Yw(),rS(e)),Ya.follow(Ci&&!nn?null:ht);let i=Math.ceil(e/.025);for(let a=0;a<i;a++)St.update(e/i,si,fe,Xa,fe?.p||yt.target,bn==="low");Gd.tick(ht,e,si),Od.sync(),sn?.frozen()&&ht&&sn.pin(ht),St.wind.draw(Ci&&!nn),aS(e),jw(),Ya.update(si,Fr.matches),St.syncEyes(),ri.update(si,be,$e,bn==="low",yt.center,yt.r),eh(),Wa.update(si,be,ht,yt.center,bn==="low",At.settings.universe==="night",wn.get(is)?.[2]<Ft),s0(si,be,yt.center,At.settings,Wa.underwater,bn==="low",ht),Yc.update(e,St,ht,yt.center,At.settings,Zn,bn==="low"),sn?.draw(e);let s=Oe.fog.density,r=Oe.background,o=Oe.fog.color.clone();Wa.underwater&&(Oe.background=new Gt(rn()?3770517:2712434),Oe.fog.color.copy(Oe.background),Oe.fog.density=rn()?.023:.043),Jt?.active&&(Oe.fog.density*=.28),Wa.reflect(si,Hr,be,At.settings.universe==="rain"&&bn!=="low"),i0(si,At.settings,bn),qd&&nS(),Oe.fog.density=s,Oe.fog.color.copy(o),Oe.background=r}var ih=()=>Nd,sn=null;function lS(n){return sn=n,{scene:Oe,camera:be,flock:St,view:yt,keys:jt,get actor(){return ht},get target(){return Jt?.target?.p},get eye(){return Ci&&!nn},quality(t){bn=t,Ps()},night(t){ri.palette(t?"night":"mist",At.settings.fog??.5)},stop(){Gn(),ht&&ht.vel.set(0,0,0)},unlock(){Le.unlock()},home(){Wr(),yt.center.set(-77,-2,19),yt.target.copy(yt.center),yt.angle=.33,yt.dist=yt.r=24,yt.yaw=.74},select(t,e){let i=St.blobs.find(s=>!s.pet&&s.d.gift===t&&s.sign===1)||St.blobs.find(s=>!s.pet&&s.d.gift===t);i&&(ta(),ss(i,!0),i.sign=1,i.fly=i.swim=i.boat=i.shading=!1,i.vel.set(0,0,0),i.p.copy(e),yt.center.copy(e),yt.target.copy(e))},warp(t){Gn(),St.metal.reset(),ht.sign=1,ht.vel.set(0,0,0),ht.p.copy(t),ht.fly=ht.boat=ht.flowing=!1,ht.waterJumps=ht.jet=0,yt.center.copy(t),yt.target.copy(t)}}}var Ae=n=>document.querySelector(n),qr=!1,Ka=!1,u0=0,Is=Ae("#ink-transition"),Ls=Is.getContext("2d"),rh=null,cS=Array.from({length:96},(n,t)=>Math.sin(t*.7)*.06+Math.sin(t*1.9+2)*.04+Math.sin(t*4.3+5)*.025);function g0(){Is.width=innerWidth,Is.height=innerHeight}function d0(n,t){let e=Is.width,i=Is.height;Ls.clearRect(0,0,e,i);let s=Math.hypot(e,i)*.62,r=t?s*n:s*(1-n);if(r<=1)return;let o=e/2,a=i/2;Ls.beginPath();for(let c=0;c<=96;c++){let u=c/96*Math.PI*2,f=r*(1+cS[c%96]*(t?1:1.6)),h=o+Math.cos(u)*f,p=a+Math.sin(u)*f;c?Ls.lineTo(h,p):Ls.moveTo(h,p)}Ls.closePath();let l=Ls.createRadialGradient(o,a,r*.1,o,a,r);l.addColorStop(0,"#1d1b17"),l.addColorStop(.8,"#26231e"),l.addColorStop(1,"#3a362e"),Ls.fillStyle=l,Ls.fill()}function x0(n){return new Promise(t=>{Ka=!0,g0(),Is.classList.add("on");let e=u0>0,i=e?380:620,s=e?420:700,r=performance.now(),o=!1;rh={tick(a){let l=a-r;if(l<i)d0(Math.min(1,l/i),!0);else{o||(o=!0,n());let c=Math.min(1,(l-i)/s);d0(c,!1),c>=1&&(Ls.clearRect(0,0,Is.width,Is.height),Is.classList.remove("on"),rh=null,Ka=!1,u0++,t())}}}})}async function hS(){Ka||(Po(),gi(),await x0(()=>{Ae("#workspace").classList.remove("active"),Ae("#space").classList.add("active");try{nh()}catch(n){console.error(n),Ae("#workspace").classList.add("active"),Ae("#space").classList.remove("active"),Sn("\u6D1E\u5929\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684 WebGL \u652F\u6301",{seal:"\u58A8"});return}qr=!0,Ps(),$o()}))}async function uS(){Ka||(Hd(),gi(),await x0(()=>{Ae("#space").classList.remove("active"),Ae("#workspace").classList.add("active"),qr=!1,$o()}))}var f0='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>',p0='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';function y0(){let n=At.settings.sound;Ae("#sound-btn").innerHTML=n?f0:p0,Ae("#sound-btn-space").innerHTML=n?f0:p0,Ae("#sound-btn").title=Ae("#sound-btn-space").title=n?"\u58F0\u97F3\uFF1A\u5F00\uFF08\u70B9\u51FB\u9759\u97F3\uFF09":"\u58F0\u97F3\uFF1A\u5173\uFF08\u70B9\u51FB\u5F00\u542F\uFF09"}function m0(){ie(n=>{n.settings.sound=!n.settings.sound},{silent:!0}),Lo(At.settings.sound),y0(),At.settings.sound&&cn(2)}function dS(){Ae("#worry-scrim").hidden=!1,Ae("#worry-modal").hidden=!1,Ae("#worry-text").value="",setTimeout(()=>Ae("#worry-text").focus(),40)}function sh(){Ae("#worry-scrim").hidden=!0,Ae("#worry-modal").hidden=!0}function v0(n){requestAnimationFrame(v0),!document.hidden&&(rh&&rh.tick(n),(qr||Ka)&&ih()&&$d(n))}function fS(){ug(),y0(),Lo(At.settings.sound),Ae("#enter-space").onclick=hS,Ae("#back-work").onclick=uS,Ae("#sound-btn").onclick=m0,Ae("#sound-btn-space").onclick=m0,document.addEventListener("open-worry",dS),Ae("#worry-cancel").onclick=sh,Ae("#worry-scrim").onclick=sh,Ae("#worry-launch").onclick=()=>{let n=Ae("#worry-text").value.trim();if(sh(),!n){Sn("\u5199\u4E0B\u4E00\u53E5\uFF0C\u518D\u5F39\u8D70\u5B83",{seal:"\u70E6"});return}qr&&ih()&&Xd()},Ae("#worry-text").addEventListener("keydown",n=>{n.key==="Enter"&&(n.ctrlKey||n.metaKey)&&Ae("#worry-launch").click(),n.key==="Escape"&&sh()}),Ae("#scene-canvas").addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("resize",()=>{g0(),qr&&Ps()}),window.addEventListener("orientationchange",()=>setTimeout(()=>{qr&&Ps()},200)),document.addEventListener("pointerdown",()=>Po(),{once:!0}),requestAnimationFrame(v0)}fS();location.hash!=="#original"&&(document.body.classList.add("playing-ink"),Ae("#workspace").classList.remove("active"),Ae("#space").classList.add("active"),qr=!0,nh(),Ps(),Qm(Yd));})();
