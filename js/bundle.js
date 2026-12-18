(()=>{var n0=Object.defineProperty;var i0=(n,t)=>{for(var e in t)n0(n,e,{get:t[e],enumerable:!0})};var s0=0,Od=1,r0=2;var yp=1,o0=2,ls=3,Ns=0,Cn=1,Pe=2;var ks=0,co=1,ha=2,zd=3,Fd=4,a0=5,pr=100,l0=101,c0=102,Bd=103,Vd=104,h0=200,u0=201,d0=202,f0=203,kh=204,Dh=205,p0=206,m0=207,g0=208,x0=209,y0=210,v0=211,_0=212,M0=213,w0=214,S0=0,b0=1,T0=2,Tl=3,E0=4,A0=5,C0=6,R0=7,vp=0,P0=1,L0=2,Ds=0,I0=1,k0=2,D0=3,U0=4,N0=5,O0=6;var _p=300,fo=301,po=302,Uh=303,Nh=304,nc=306,Oh=1e3,Ri=1001,zh=1002,dn=1003,Gd=1004;var eh=1005;var ai=1006,z0=1007;var ua=1008;var Us=1009,F0=1010,B0=1011,vu=1012,Mp=1013,Ls=1014,Is=1015,da=1016,wp=1017,Sp=1018,xr=1020,V0=1021,Pi=1023,G0=1024,H0=1025,yr=1026,mo=1027,W0=1028,bp=1029,q0=1030,Tp=1031,Ep=1033,nh=33776,ih=33777,sh=33778,rh=33779,Hd=35840,Wd=35841,qd=35842,Xd=35843,Ap=36196,$d=37492,Yd=37496,jd=37808,Zd=37809,Jd=37810,Kd=37811,Qd=37812,tf=37813,ef=37814,nf=37815,sf=37816,rf=37817,of=37818,af=37819,lf=37820,cf=37821,oh=36492,hf=36494,uf=36495,X0=36283,df=36284,ff=36285,pf=36286;var El=2300,Al=2301,ah=2302,mf=2400,gf=2401,xf=2402;var Cp=3e3,vr=3001,$0=3200,Y0=3201,Rp=0,j0=1,li="",sn="srgb",us="srgb-linear",_u="display-p3",ic="display-p3-linear",Cl="linear",Ue="srgb",Rl="rec709",Pl="p3";var Br=7680;var yf=519,Z0=512,J0=513,K0=514,Pp=515,Q0=516,tx=517,ex=518,nx=519,Fh=35044,Wi=35048;var vf="300 es",Bh=1035,cs=2e3,Ll=2001,Os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=1234567,oa=Math.PI/180,fa=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function Un(n,t,e){return Math.max(t,Math.min(e,n))}function Mu(n,t){return(n%t+t)%t}function ix(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function sx(n,t,e){return n!==t?(e-n)/(t-n):0}function aa(n,t,e){return(1-e)*n+e*t}function rx(n,t,e,i){return aa(n,t,1-Math.exp(-e*i))}function ox(n,t=1){return t-Math.abs(Mu(n,t*2)-t)}function ax(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function lx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function cx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function hx(n,t){return n+Math.random()*(t-n)}function ux(n){return n*(.5-Math.random())}function dx(n){n!==void 0&&(_f=n);let t=_f+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fx(n){return n*oa}function px(n){return n*fa}function Vh(n){return(n&n-1)===0&&n!==0}function mx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Il(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),h=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Lp={DEG2RAD:oa,RAD2DEG:fa,generateUUID:hs,clamp:Un,euclideanModulo:Mu,mapLinear:ix,inverseLerp:sx,lerp:aa,damp:rx,pingpong:ox,smoothstep:ax,smootherstep:lx,randInt:cx,randFloat:hx,randFloatSpread:ux,seededRandom:dx,degToRad:fx,radToDeg:px,isPowerOfTwo:Vh,ceilPowerOfTwo:mx,floorPowerOfTwo:Il,setQuaternionFromProperEuler:gx,normalize:Ce,denormalize:Bi},Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],x=i[8],y=s[0],g=s[3],m=s[6],E=s[1],v=s[4],T=s[7],w=s[2],A=s[5],M=s[8];return r[0]=o*y+a*E+l*w,r[3]=o*g+a*v+l*A,r[6]=o*m+a*T+l*M,r[1]=c*y+u*E+f*w,r[4]=c*g+u*v+f*A,r[7]=c*m+u*T+f*M,r[2]=h*y+p*E+x*w,r[5]=h*g+p*v+x*A,r[8]=h*m+p*T+x*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,x=e*f+i*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=f*y,t[1]=(s*c-u*i)*y,t[2]=(a*i-s*o)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lh.makeScale(t,e)),this}rotate(t){return this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lh=new ge;function Ip(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function kl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xx(){let n=kl("canvas");return n.style.display="block",n}var Mf={};function la(n){n in Mf||(Mf[n]=!0,console.warn(n))}var wf=new ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Sf=new ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ja={[us]:{transfer:Cl,primaries:Rl,toReference:n=>n,fromReference:n=>n},[sn]:{transfer:Ue,primaries:Rl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ic]:{transfer:Cl,primaries:Pl,toReference:n=>n.applyMatrix3(Sf),fromReference:n=>n.applyMatrix3(wf)},[_u]:{transfer:Ue,primaries:Pl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Sf),fromReference:n=>n.applyMatrix3(wf).convertLinearToSRGB()}},yx=new Set([us,ic]),Re={enabled:!0,_workingColorSpace:us,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!yx.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=ja[t].toReference,s=ja[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return ja[n].primaries},getTransfer:function(n){return n===li?Cl:ja[n].transfer}};function ho(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ch(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vr,Dl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vr===void 0&&(Vr=kl("canvas")),Vr.width=t.width,Vr.height=t.height;let i=Vr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ho(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ho(e[i]/255)*255):e[i]=ho(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vx=0,Ul=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=hs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hh(s[o].image)):r.push(hh(s[o]))}else r=hh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _x=0,ci=class n extends Os{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=ai,o=ua,a=Pi,l=Us,c=n.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=hs(),this.name="",this.source=new Ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(la("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===vr?sn:li),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_p)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oh:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case zh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oh:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case zh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return la("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===sn?vr:Cp}set encoding(t){la("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===vr?sn:li}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=_p;ci.DEFAULT_ANISOTROPY=1;var fn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,T=(p+1)/2,w=(m+1)/2,A=(u+h)/4,M=(f+y)/4,k=(x+g)/4;return v>T&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=M/i):T>w?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=A/s,r=k/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=M/r,s=k/r),this.set(i,s,r,e),this}let E=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(g-x)/E,this.y=(f-y)/E,this.z=(h-u)/E,this.w=Math.acos((c+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gh=class extends Os{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fn(0,0,t,e),this.scissorTest=!1,this.viewport=new fn(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(la("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===vr?sn:li),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ci(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ul(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Gh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Nl=class extends ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hh=class extends ci{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=x,t[e+3]=y;return}if(f!==y||l!==h||c!==p||u!==x){let g=1-a,m=l*h+c*p+u*x+f*y,E=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let w=Math.sqrt(v),A=Math.atan2(w,m*E);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}let T=a*E;if(l=l*g+h*T,c=c*g+p*T,u=u*g+x*T,f=f*g+y*T,g===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+l*p-c*h,t[e+1]=l*x+u*h+c*f-a*p,t[e+2]=c*x+u*p+a*h-l*f,t[e+3]=u*x-a*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Un(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ot=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return uh.copy(this).projectOnVector(t),this.sub(uh)}reflect(t){return this.sub(uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new ot,bf=new Vi,Li=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jo),Ja.subVectors(this.max,Jo),Gr.subVectors(t.a,Jo),Hr.subVectors(t.b,Jo),Wr.subVectors(t.c,Jo),Es.subVectors(Hr,Gr),As.subVectors(Wr,Hr),cr.subVectors(Gr,Wr);let e=[0,-Es.z,Es.y,0,-As.z,As.y,0,-cr.z,cr.y,Es.z,0,-Es.x,As.z,0,-As.x,cr.z,0,-cr.x,-Es.y,Es.x,0,-As.y,As.x,0,-cr.y,cr.x,0];return!dh(e,Gr,Hr,Wr,Ja)||(e=[1,0,0,0,1,0,0,0,1],!dh(e,Gr,Hr,Wr,Ja))?!1:(Ka.crossVectors(Es,As),e=[Ka.x,Ka.y,Ka.z],dh(e,Gr,Hr,Wr,Ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},is=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ei=new ot,Za=new Li,Gr=new ot,Hr=new ot,Wr=new ot,Es=new ot,As=new ot,cr=new ot,Jo=new ot,Ja=new ot,Ka=new ot,hr=new ot;function dh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){hr.fromArray(n,r);let a=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),l=t.dot(hr),c=e.dot(hr),u=i.dot(hr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Mx=new Li,Ko=new ot,fh=new ot,ds=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ko.subVectors(t,this.center);let e=Ko.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ko,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ko.copy(t.center).add(fh)),this.expandByPoint(Ko.copy(t.center).sub(fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ss=new ot,ph=new ot,Qa=new ot,Cs=new ot,mh=new ot,tl=new ot,gh=new ot,go=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ph.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),Cs.copy(this.origin).sub(ph);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=Cs.dot(this.direction),l=-Cs.dot(Qa),c=Cs.lengthSq(),u=Math.abs(1-o*o),f,h,p,x;if(u>0)if(f=o*l-a,h=o*a-l,x=r*u,f>=0)if(h>=-x)if(h<=x){let y=1/u;f*=y,h*=y,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ph).addScaledVector(Qa,h),p}intersectSphere(t,e){ss.subVectors(t.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,s,r){mh.subVectors(e,t),tl.subVectors(i,t),gh.crossVectors(mh,tl);let o=this.direction.dot(gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,t);let l=a*this.direction.dot(tl.crossVectors(Cs,tl));if(l<0)return null;let c=a*this.direction.dot(mh.cross(Cs));if(c<0||l+c>o)return null;let u=-a*Cs.dot(gh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class n{constructor(t,e,i,s,r,o,a,l,c,u,f,h,p,x,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,f,h,p,x,y,g)}set(t,e,i,s,r,o,a,l,c,u,f,h,p,x,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/qr.setFromMatrixColumn(t,0).length(),r=1/qr.setFromMatrixColumn(t,1).length(),o=1/qr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,p=o*f,x=a*u,y=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=h-y*c,e[9]=-a*l,e[2]=y-h*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,x=c*u,y=c*f;e[0]=h+y*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=y+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,x=c*u,y=c*f;e[0]=h-y*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=y-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,p=o*f,x=a*u,y=a*f;e[0]=l*u,e[4]=x*c-p,e[8]=h*c+y,e[1]=l*f,e[5]=y*c+h,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*u,e[4]=y-h*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+x,e[10]=h-y*f}else if(t.order==="XZY"){let h=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+y,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=y*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wx,t,Sx)}lookAt(t,e,i){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Rs.crossVectors(i,Zn),Rs.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Rs.crossVectors(i,Zn)),Rs.normalize(),el.crossVectors(Zn,Rs),s[0]=Rs.x,s[4]=el.x,s[8]=Zn.x,s[1]=Rs.y,s[5]=el.y,s[9]=Zn.y,s[2]=Rs.z,s[6]=el.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],x=i[2],y=i[6],g=i[10],m=i[14],E=i[3],v=i[7],T=i[11],w=i[15],A=s[0],M=s[4],k=s[8],_=s[12],S=s[1],b=s[5],C=s[9],N=s[13],U=s[2],G=s[6],Y=s[10],F=s[14],K=s[3],Q=s[7],I=s[11],L=s[15];return r[0]=o*A+a*S+l*U+c*K,r[4]=o*M+a*b+l*G+c*Q,r[8]=o*k+a*C+l*Y+c*I,r[12]=o*_+a*N+l*F+c*L,r[1]=u*A+f*S+h*U+p*K,r[5]=u*M+f*b+h*G+p*Q,r[9]=u*k+f*C+h*Y+p*I,r[13]=u*_+f*N+h*F+p*L,r[2]=x*A+y*S+g*U+m*K,r[6]=x*M+y*b+g*G+m*Q,r[10]=x*k+y*C+g*Y+m*I,r[14]=x*_+y*N+g*F+m*L,r[3]=E*A+v*S+T*U+w*K,r[7]=E*M+v*b+T*G+w*Q,r[11]=E*k+v*C+T*Y+w*I,r[15]=E*_+v*N+T*F+w*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],x=t[3],y=t[7],g=t[11],m=t[15];return x*(+r*l*f-s*c*f-r*a*h+i*c*h+s*a*p-i*l*p)+y*(+e*l*p-e*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+g*(+e*c*f-e*a*p-r*o*f+i*o*p+r*a*u-i*c*u)+m*(-s*a*u-e*l*f+e*a*h+s*o*f-i*o*h+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],x=t[12],y=t[13],g=t[14],m=t[15],E=f*g*c-y*h*c+y*l*p-a*g*p-f*l*m+a*h*m,v=x*h*c-u*g*c-x*l*p+o*g*p+u*l*m-o*h*m,T=u*y*c-x*f*c+x*a*p-o*y*p-u*a*m+o*f*m,w=x*f*l-u*y*l-x*a*h+o*y*h+u*a*g-o*f*g,A=e*E+i*v+s*T+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/A;return t[0]=E*M,t[1]=(y*h*r-f*g*r-y*s*p+i*g*p+f*s*m-i*h*m)*M,t[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*m+i*l*m)*M,t[3]=(f*l*r-a*h*r-f*s*c+i*h*c+a*s*p-i*l*p)*M,t[4]=v*M,t[5]=(u*g*r-x*h*r+x*s*p-e*g*p-u*s*m+e*h*m)*M,t[6]=(x*l*r-o*g*r-x*s*c+e*g*c+o*s*m-e*l*m)*M,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*p+e*l*p)*M,t[8]=T*M,t[9]=(x*f*r-u*y*r-x*i*p+e*y*p+u*i*m-e*f*m)*M,t[10]=(o*y*r-x*a*r+x*i*c-e*y*c-o*i*m+e*a*m)*M,t[11]=(u*a*r-o*f*r-u*i*c+e*f*c+o*i*p-e*a*p)*M,t[12]=w*M,t[13]=(u*y*s-x*f*s+x*i*h-e*y*h-u*i*g+e*f*g)*M,t[14]=(x*a*s-o*y*s-x*i*l+e*y*l+o*i*g-e*a*g)*M,t[15]=(o*f*s-u*a*s+u*i*l-e*f*l-o*i*h+e*a*h)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,x=r*f,y=o*u,g=o*f,m=a*f,E=l*c,v=l*u,T=l*f,w=i.x,A=i.y,M=i.z;return s[0]=(1-(y+m))*w,s[1]=(p+T)*w,s[2]=(x-v)*w,s[3]=0,s[4]=(p-T)*A,s[5]=(1-(h+m))*A,s[6]=(g+E)*A,s[7]=0,s[8]=(x+v)*M,s[9]=(g-E)*M,s[10]=(1-(h+y))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),a=qr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ai.copy(this);let c=1/r,u=1/o,f=1/a;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,e.setFromRotationMatrix(Ai),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=cs){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s),p,x;if(a===cs)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ll)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=cs){let l=this.elements,c=1/(e-t),u=1/(i-s),f=1/(o-r),h=(e+t)*c,p=(i+s)*u,x,y;if(a===cs)x=(o+r)*f,y=-2*f;else if(a===Ll)x=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qr=new ot,Ai=new ye,wx=new ot(0,0,0),Sx=new ot(1,1,1),Rs=new ot,el=new ot,Zn=new ot,Tf=new ye,Ef=new Vi,Ol=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Un(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ol.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bx=0,Af=new ot,Xr=new Vi,rs=new ye,nl=new ot,Qo=new ot,Tx=new ot,Ex=new Vi,Cf=new ot(1,0,0),Rf=new ot(0,1,0),Pf=new ot(0,0,1),Ax={type:"added"},Cx={type:"removed"},Te=class n extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new ot,e=new Ol,i=new Vi,s=new ot(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ge}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(Cf,t)}rotateY(t){return this.rotateOnAxis(Rf,t)}rotateZ(t){return this.rotateOnAxis(Pf,t)}translateOnAxis(t,e){return Af.copy(t).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cf,t)}translateY(t){return this.translateOnAxis(Rf,t)}translateZ(t){return this.translateOnAxis(Pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?nl.copy(t):nl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Qo,nl,this.up):rs.lookAt(nl,Qo,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(rs),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ax)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cx)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,Tx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Ex,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Te.DEFAULT_UP=new ot(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new ot,os=new ot,xh=new ot,as=new ot,$r=new ot,Yr=new ot,Lf=new ot,yh=new ot,vh=new ot,_h=new ot,il=!1,gr=class n{constructor(t=new ot,e=new ot,i=new ot){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),os.subVectors(i,e),xh.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(os),l=Ci.dot(xh),c=os.dot(os),u=os.dot(xh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,x=(o*u-a*l)*h;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getUV(t,e,i,s,r,o,a,l){return il===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),il=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),os.subVectors(t,e),Ci.cross(os).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ci.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return il===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),il=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,i),Yr.subVectors(r,i),yh.subVectors(t,i);let l=$r.dot(yh),c=Yr.dot(yh);if(l<=0&&c<=0)return e.copy(i);vh.subVectors(t,s);let u=$r.dot(vh),f=Yr.dot(vh);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector($r,o);_h.subVectors(t,r);let p=$r.dot(_h),x=Yr.dot(_h);if(x>=0&&p<=x)return e.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Yr,a);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return Lf.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(Lf,a);let m=1/(g+y+h);return o=y*m,a=h*m,e.copy(i).addScaledVector($r,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Mh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=Mu(t,1),e=Un(e,0,1),i=Un(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Mh(o,r,t+1/3),this.g=Mh(o,r,t),this.b=Mh(o,r,t-1/3)}return Re.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=kp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}copyLinearToSRGB(t){return this.r=ch(t.r),this.g=ch(t.g),this.b=ch(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Re.fromWorkingColorSpace(An.copy(this),t),Math.round(Un(An.r*255,0,255))*65536+Math.round(Un(An.g*255,0,255))*256+Math.round(Un(An.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(An.copy(this),e);let i=An.r,s=An.g,r=An.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=sn){Re.fromWorkingColorSpace(An.copy(this),t);let e=An.r,i=An.g,s=An.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(sl);let i=aa(Ps.h,sl.h,e),s=aa(Ps.s,sl.s,e),r=aa(Ps.l,sl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ot;Ot.NAMES=kp;var Rx=0,Gi=class extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=co,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Dh,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(i.blending=this.blending),this.side!==Ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kh&&(i.blendSrc=this.blendSrc),this.blendDst!==Dh&&(i.blendDst=this.blendDst),this.blendEquation!==pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ne=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new ot,rl=new Jt,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Is,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fh&&(t.usage=this.usage),t}};var zl=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fl=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Px=0,oi=new ye,wh=new Te,jr=new ot,Jn=new Li,ta=new Li,un=new ot,Ne=class n extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ip(t)?Fl:zl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ge().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ve(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ot,1/0);return}if(t){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Jn.min,ta.min),Jn.expandByPoint(un),un.addVectors(Jn.max,ta.max),Jn.expandByPoint(un)):(Jn.expandByPoint(ta.min),Jn.expandByPoint(ta.max))}Jn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)un.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(t,c),un.add(jr)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let S=0;S<a;S++)c[S]=new ot,u[S]=new ot;let f=new ot,h=new ot,p=new ot,x=new Jt,y=new Jt,g=new Jt,m=new ot,E=new ot;function v(S,b,C){f.fromArray(s,S*3),h.fromArray(s,b*3),p.fromArray(s,C*3),x.fromArray(o,S*2),y.fromArray(o,b*2),g.fromArray(o,C*2),h.sub(f),p.sub(f),y.sub(x),g.sub(x);let N=1/(y.x*g.y-g.x*y.y);isFinite(N)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(p,-y.y).multiplyScalar(N),E.copy(p).multiplyScalar(y.x).addScaledVector(h,-g.x).multiplyScalar(N),c[S].add(m),c[b].add(m),c[C].add(m),u[S].add(E),u[b].add(E),u[C].add(E))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let S=0,b=T.length;S<b;++S){let C=T[S],N=C.start,U=C.count;for(let G=N,Y=N+U;G<Y;G+=3)v(i[G+0],i[G+1],i[G+2])}let w=new ot,A=new ot,M=new ot,k=new ot;function _(S){M.fromArray(r,S*3),k.copy(M);let b=c[S];w.copy(b),w.sub(M.multiplyScalar(M.dot(b))).normalize(),A.crossVectors(k,b);let N=A.dot(u[S])<0?-1:1;l[S*4]=w.x,l[S*4+1]=w.y,l[S*4+2]=w.z,l[S*4+3]=N}for(let S=0,b=T.length;S<b;++S){let C=T[S],N=C.start,U=C.count;for(let G=N,Y=N+U;G<Y;G+=3)_(i[G+0]),_(i[G+1]),_(i[G+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new ot,r=new ot,o=new ot,a=new ot,l=new ot,c=new ot,u=new ot,f=new ot;if(t)for(let h=0,p=t.count;h<p;h+=3){let x=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let m=0;m<u;m++)h[x++]=c[p++]}return new Ge(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},If=new ye,ur=new go,ol=new ds,kf=new ot,Zr=new ot,Jr=new ot,Kr=new ot,Sh=new ot,al=new ot,ll=new Jt,cl=new Jt,hl=new Jt,Df=new ot,Uf=new ot,Nf=new ot,ul=new ot,dl=new ot,Yt=class extends Te{constructor(t=new Ne,e=new ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Sh.fromBufferAttribute(f,t),o?al.addScaledVector(Sh,u):al.addScaledVector(Sh.sub(e),u))}e.add(al)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(r),ur.copy(t.ray).recast(t.near),!(ol.containsPoint(ur.origin)===!1&&(ur.intersectSphere(ol,kf)===null||ur.origin.distanceToSquared(kf)>(t.far-t.near)**2))&&(If.copy(r).invert(),ur.copy(t.ray).applyMatrix4(If),!(i.boundingBox!==null&&ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=o[g.materialIndex],E=Math.max(g.start,p.start),v=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let T=E,w=v;T<w;T+=3){let A=a.getX(T),M=a.getX(T+1),k=a.getX(T+2);s=fl(this,m,t,i,c,u,f,A,M,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let E=a.getX(g),v=a.getX(g+1),T=a.getX(g+2);s=fl(this,o,t,i,c,u,f,E,v,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let g=h[x],m=o[g.materialIndex],E=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let T=E,w=v;T<w;T+=3){let A=T,M=T+1,k=T+2;s=fl(this,m,t,i,c,u,f,A,M,k),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let E=g,v=g+1,T=g+2;s=fl(this,o,t,i,c,u,f,E,v,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lx(n,t,e,i,s,r,o,a){let l;if(t.side===Cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ns,a),l===null)return null;dl.copy(a),dl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(dl);return c<e.near||c>e.far?null:{distance:c,point:dl.clone(),object:n}}function fl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Zr),n.getVertexPosition(l,Jr),n.getVertexPosition(c,Kr);let u=Lx(n,t,e,i,Zr,Jr,Kr,ul);if(u){s&&(ll.fromBufferAttribute(s,a),cl.fromBufferAttribute(s,l),hl.fromBufferAttribute(s,c),u.uv=gr.getInterpolation(ul,Zr,Jr,Kr,ll,cl,hl,new Jt)),r&&(ll.fromBufferAttribute(r,a),cl.fromBufferAttribute(r,l),hl.fromBufferAttribute(r,c),u.uv1=gr.getInterpolation(ul,Zr,Jr,Kr,ll,cl,hl,new Jt),u.uv2=u.uv1),o&&(Df.fromBufferAttribute(o,a),Uf.fromBufferAttribute(o,l),Nf.fromBufferAttribute(o,c),u.normal=gr.getInterpolation(ul,Zr,Jr,Kr,Df,Uf,Nf,new ot),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new ot,materialIndex:0};gr.getNormal(Zr,Jr,Kr,f.normal),u.face=f}return u}var Nn=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function x(y,g,m,E,v,T,w,A,M,k,_){let S=T/M,b=w/k,C=T/2,N=w/2,U=A/2,G=M+1,Y=k+1,F=0,K=0,Q=new ot;for(let I=0;I<Y;I++){let L=I*b-N;for(let z=0;z<G;z++){let V=z*S-C;Q[y]=V*E,Q[g]=L*v,Q[m]=U,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[g]=0,Q[m]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),f.push(z/M),f.push(1-I/k),F+=1}}for(let I=0;I<k;I++)for(let L=0;L<M;L++){let z=h+L+G*I,V=h+L+G*(I+1),H=h+(L+1)+G*(I+1),et=h+(L+1)+G*I;l.push(z,V,et),l.push(V,H,et),K+=6}a.addGroup(p,K,_),p+=K,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Dn(n){let t={};for(let e=0;e<n.length;e++){let i=xo(n[e]);for(let s in i)t[s]=i[s]}return t}function Ix(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Dp(n){return n.getRenderTarget()===null?n.outputColorSpace:Re.workingColorSpace}var kx={clone:xo,merge:Dn},Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xo(t.uniforms),this.uniformsGroups=Ix(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Bl=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=cs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_n=class extends Bl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qr=-90,to=1,Wh=class extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Qr,to,t,e);s.layers=this.layers,this.add(s);let r=new _n(Qr,to,t,e);r.layers=this.layers,this.add(r);let o=new _n(Qr,to,t,e);o.layers=this.layers,this.add(o);let a=new _n(Qr,to,t,e);a.layers=this.layers,this.add(a);let l=new _n(Qr,to,t,e);l.layers=this.layers,this.add(l);let c=new _n(Qr,to,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===cs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Vl=class extends ci{constructor(t,e,i,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:fo,super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qh=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(la("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===vr?sn:li),this.texture=new Vl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:ks});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===ua&&(e.minFilter=ai),new Wh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},bh=new ot,Nx=new ot,Ox=new ge,Gn=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=bh.subVectors(i,e).cross(Nx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(bh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ox.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new ds,pl=new ot,ma=class{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=cs){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],p=s[8],x=s[9],y=s[10],g=s[11],m=s[12],E=s[13],v=s[14],T=s[15];if(i[0].setComponents(l-r,h-c,g-p,T-m).normalize(),i[1].setComponents(l+r,h+c,g+p,T+m).normalize(),i[2].setComponents(l+o,h+u,g+x,T+E).normalize(),i[3].setComponents(l-o,h-u,g-x,T-E).normalize(),i[4].setComponents(l-a,h-f,g-y,T-v).normalize(),e===cs)i[5].setComponents(l+a,h+f,g+y,T+v).normalize();else if(e===Ll)i[5].setComponents(a,f,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Up(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zx(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,u){let f=c.array,h=c.usage,p=f.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,f,h),c.onUploadCallback();let y;if(f instanceof Float32Array)y=n.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=n.SHORT;else if(f instanceof Uint32Array)y=n.UNSIGNED_INT;else if(f instanceof Int32Array)y=n.INT;else if(f instanceof Int8Array)y=n.BYTE;else if(f instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,u,f){let h=u.array,p=u._updateRange,x=u.updateRanges;if(n.bindBuffer(f,c),p.count===-1&&x.length===0&&n.bufferSubData(f,0,h),x.length!==0){for(let y=0,g=x.length;y<g;y++){let m=x[y];e?n.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count):n.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(f,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):n.bufferSubData(f,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let h=i.get(c);(!h||h.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,s(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,u),f.version=c.version}}return{get:o,remove:a,update:l}}var pn=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,p=[],x=[],y=[],g=[];for(let m=0;m<u;m++){let E=m*h-o;for(let v=0;v<c;v++){let T=v*f-r;x.push(T,-E,0),y.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let v=E+c*m,T=E+c*(m+1),w=E+1+c*(m+1),A=E+1+c*m;p.push(v,T,A),p.push(T,w,A)}this.setIndex(p),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,Vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qx=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Qx=`#ifdef USE_BUMPMAP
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
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ry=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ly=`#define PI 3.141592653589793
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
} // validated`,cy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hy=`vec3 transformedNormal = objectNormal;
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
#endif`,uy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,my="gl_FragColor = linearToOutputTexel( gl_FragColor );",gy=`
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
}`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,by=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,Ay=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Cy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ly=`uniform bool receiveShadow;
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
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,ky=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oy=`PhysicalMaterial material;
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
#endif`,zy=`struct PhysicalMaterial {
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
}`,Fy=`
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,qy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jy=`#if defined( USE_POINTS_UV )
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
#endif`,Zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ky=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qy=`#ifdef USE_MORPHNORMALS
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
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sv=`float getShadowMask() {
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
}`,bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fv=`uniform sampler2D t2D;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,$v=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,s1=`#define NORMAL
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
}`,r1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,l1=`#define STANDARD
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
}`,c1=`#define STANDARD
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
}`,h1=`#define TOON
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
}`,u1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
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
}`,g1=`uniform float rotation;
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
}`,x1=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Fx,alphahash_pars_fragment:Bx,alphamap_fragment:Vx,alphamap_pars_fragment:Gx,alphatest_fragment:Hx,alphatest_pars_fragment:Wx,aomap_fragment:qx,aomap_pars_fragment:Xx,batching_pars_vertex:$x,batching_vertex:Yx,begin_vertex:jx,beginnormal_vertex:Zx,bsdfs:Jx,iridescence_fragment:Kx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:ty,clipping_planes_pars_fragment:ey,clipping_planes_pars_vertex:ny,clipping_planes_vertex:iy,color_fragment:sy,color_pars_fragment:ry,color_pars_vertex:oy,color_vertex:ay,common:ly,cube_uv_reflection_fragment:cy,defaultnormal_vertex:hy,displacementmap_pars_vertex:uy,displacementmap_vertex:dy,emissivemap_fragment:fy,emissivemap_pars_fragment:py,colorspace_fragment:my,colorspace_pars_fragment:gy,envmap_fragment:xy,envmap_common_pars_fragment:yy,envmap_pars_fragment:vy,envmap_pars_vertex:_y,envmap_physical_pars_fragment:Iy,envmap_vertex:My,fog_vertex:wy,fog_pars_vertex:Sy,fog_fragment:by,fog_pars_fragment:Ty,gradientmap_pars_fragment:Ey,lightmap_fragment:Ay,lightmap_pars_fragment:Cy,lights_lambert_fragment:Ry,lights_lambert_pars_fragment:Py,lights_pars_begin:Ly,lights_toon_fragment:ky,lights_toon_pars_fragment:Dy,lights_phong_fragment:Uy,lights_phong_pars_fragment:Ny,lights_physical_fragment:Oy,lights_physical_pars_fragment:zy,lights_fragment_begin:Fy,lights_fragment_maps:By,lights_fragment_end:Vy,logdepthbuf_fragment:Gy,logdepthbuf_pars_fragment:Hy,logdepthbuf_pars_vertex:Wy,logdepthbuf_vertex:qy,map_fragment:Xy,map_pars_fragment:$y,map_particle_fragment:Yy,map_particle_pars_fragment:jy,metalnessmap_fragment:Zy,metalnessmap_pars_fragment:Jy,morphcolor_vertex:Ky,morphnormal_vertex:Qy,morphtarget_pars_vertex:tv,morphtarget_vertex:ev,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:sv,normal_pars_vertex:rv,normal_vertex:ov,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:uv,opaque_fragment:dv,packing:fv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:xv,roughnessmap_fragment:yv,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:Mv,shadowmap_vertex:wv,shadowmask_pars_fragment:Sv,skinbase_vertex:bv,skinning_pars_vertex:Tv,skinning_vertex:Ev,skinnormal_vertex:Av,specularmap_fragment:Cv,specularmap_pars_fragment:Rv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Lv,transmission_fragment:Iv,transmission_pars_fragment:kv,uv_pars_fragment:Dv,uv_pars_vertex:Uv,uv_vertex:Nv,worldpos_vertex:Ov,background_vert:zv,background_frag:Fv,backgroundCube_vert:Bv,backgroundCube_frag:Vv,cube_vert:Gv,cube_frag:Hv,depth_vert:Wv,depth_frag:qv,distanceRGBA_vert:Xv,distanceRGBA_frag:$v,equirect_vert:Yv,equirect_frag:jv,linedashed_vert:Zv,linedashed_frag:Jv,meshbasic_vert:Kv,meshbasic_frag:Qv,meshlambert_vert:t1,meshlambert_frag:e1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:s1,meshnormal_frag:r1,meshphong_vert:o1,meshphong_frag:a1,meshphysical_vert:l1,meshphysical_frag:c1,meshtoon_vert:h1,meshtoon_frag:u1,points_vert:d1,points_frag:f1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:x1},It={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Fi={basic:{uniforms:Dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ot(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Dn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Dn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ot(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Dn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Dn([It.points,It.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Dn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Dn([It.common,It.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Dn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Dn([It.sprite,It.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Dn([It.common,It.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Dn([It.lights,It.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Fi.physical={uniforms:Dn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var ml={r:0,b:0,g:0};function y1(n,t,e,i,s,r,o){let a=new Ot(0),l=r===!0?0:1,c,u,f=null,h=0,p=null;function x(g,m){let E=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v===null?y(a,l):v&&v.isColor&&(y(v,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===nc)?(u===void 0&&(u=new Yt(new Nn(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:xo(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ue,(f!==v||h!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=v,h=v.version,p=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Yt(new pn(2,2),new Je({name:"BackgroundMaterial",uniforms:xo(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function y(g,m){g.getRGB(ml,Dp(n)),i.buffers.color.setClear(ml.r,ml.g,ml.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),l=m,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,y(a,l)},render:x}}function v1(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=g(null),c=l,u=!1;function f(U,G,Y,F,K){let Q=!1;if(o){let I=y(F,Y,G);c!==I&&(c=I,p(c.object)),Q=m(U,F,Y,K),Q&&E(U,F,Y,K)}else{let I=G.wireframe===!0;(c.geometry!==F.id||c.program!==Y.id||c.wireframe!==I)&&(c.geometry=F.id,c.program=Y.id,c.wireframe=I,Q=!0)}K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(Q||u)&&(u=!1,k(U,G,Y,F),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function h(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function x(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function y(U,G,Y){let F=Y.wireframe===!0,K=a[U.id];K===void 0&&(K={},a[U.id]=K);let Q=K[G.id];Q===void 0&&(Q={},K[G.id]=Q);let I=Q[F];return I===void 0&&(I=g(h()),Q[F]=I),I}function g(U){let G=[],Y=[],F=[];for(let K=0;K<s;K++)G[K]=0,Y[K]=0,F[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Y,attributeDivisors:F,object:U,attributes:{},index:null}}function m(U,G,Y,F){let K=c.attributes,Q=G.attributes,I=0,L=Y.getAttributes();for(let z in L)if(L[z].location>=0){let H=K[z],et=Q[z];if(et===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(et=U.instanceColor)),H===void 0||H.attribute!==et||et&&H.data!==et.data)return!0;I++}return c.attributesNum!==I||c.index!==F}function E(U,G,Y,F){let K={},Q=G.attributes,I=0,L=Y.getAttributes();for(let z in L)if(L[z].location>=0){let H=Q[z];H===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(H=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(H=U.instanceColor));let et={};et.attribute=H,H&&H.data&&(et.data=H.data),K[z]=et,I++}c.attributes=K,c.attributesNum=I,c.index=F}function v(){let U=c.newAttributes;for(let G=0,Y=U.length;G<Y;G++)U[G]=0}function T(U){w(U,0)}function w(U,G){let Y=c.newAttributes,F=c.enabledAttributes,K=c.attributeDivisors;Y[U]=1,F[U]===0&&(n.enableVertexAttribArray(U),F[U]=1),K[U]!==G&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,G),K[U]=G)}function A(){let U=c.newAttributes,G=c.enabledAttributes;for(let Y=0,F=G.length;Y<F;Y++)G[Y]!==U[Y]&&(n.disableVertexAttribArray(Y),G[Y]=0)}function M(U,G,Y,F,K,Q,I){I===!0?n.vertexAttribIPointer(U,G,Y,K,Q):n.vertexAttribPointer(U,G,Y,F,K,Q)}function k(U,G,Y,F){if(i.isWebGL2===!1&&(U.isInstancedMesh||F.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let K=F.attributes,Q=Y.getAttributes(),I=G.defaultAttributeValues;for(let L in Q){let z=Q[L];if(z.location>=0){let V=K[L];if(V===void 0&&(L==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),L==="instanceColor"&&U.instanceColor&&(V=U.instanceColor)),V!==void 0){let H=V.normalized,et=V.itemSize,ft=e.get(V);if(ft===void 0)continue;let _t=ft.buffer,Pt=ft.type,vt=ft.bytesPerElement,Lt=i.isWebGL2===!0&&(Pt===n.INT||Pt===n.UNSIGNED_INT||V.gpuType===Mp);if(V.isInterleavedBufferAttribute){let Ft=V.data,ct=Ft.stride,le=V.offset;if(Ft.isInstancedInterleavedBuffer){for(let Dt=0;Dt<z.locationSize;Dt++)w(z.location+Dt,Ft.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let Dt=0;Dt<z.locationSize;Dt++)T(z.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Dt=0;Dt<z.locationSize;Dt++)M(z.location+Dt,et/z.locationSize,Pt,H,ct*vt,(le+et/z.locationSize*Dt)*vt,Lt)}else{if(V.isInstancedBufferAttribute){for(let Ft=0;Ft<z.locationSize;Ft++)w(z.location+Ft,V.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ft=0;Ft<z.locationSize;Ft++)T(z.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Ft=0;Ft<z.locationSize;Ft++)M(z.location+Ft,et/z.locationSize,Pt,H,et*vt,et/z.locationSize*Ft*vt,Lt)}}else if(I!==void 0){let H=I[L];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(z.location,H);break;case 3:n.vertexAttrib3fv(z.location,H);break;case 4:n.vertexAttrib4fv(z.location,H);break;default:n.vertexAttrib1fv(z.location,H)}}}}A()}function _(){C();for(let U in a){let G=a[U];for(let Y in G){let F=G[Y];for(let K in F)x(F[K].object),delete F[K];delete G[Y]}delete a[U]}}function S(U){if(a[U.id]===void 0)return;let G=a[U.id];for(let Y in G){let F=G[Y];for(let K in F)x(F[K].object),delete F[K];delete G[Y]}delete a[U.id]}function b(U){for(let G in a){let Y=a[G];if(Y[U.id]===void 0)continue;let F=Y[U.id];for(let K in F)x(F[K].object),delete F[K];delete Y[U.id]}}function C(){N(),u=!0,c!==l&&(c=l,p(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:C,resetDefaultState:N,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:T,disableUnusedAttributes:A}}function _1(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}function a(u,f){n.drawArrays(r,u,f),e.update(f,r,1)}function l(u,f,h){if(h===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,u,f,h),e.update(f,r,h)}function c(u,f,h){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h;x++)this.render(u[x],f[x]);else{p.multiDrawArraysWEBGL(r,u,0,f,0,h);let x=0;for(let y=0;y<h;y++)x+=f[y];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function M1(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=h>0,T=o||t.has("OES_texture_float"),w=v&&T,A=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:h,maxTextureSize:p,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:E,vertexTextures:v,floatFragmentTextures:T,floatVertexTextures:w,maxSamples:A}}function w1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Gn,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let E=r?0:i,v=E*4,T=m.clippingState||null;l.value=T,T=u(x,h,v,p);for(let w=0;w!==v;++w)T[w]=e[w];m.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,p,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let m=p+y*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,T=p;v!==y;++v,T+=4)o.copy(f[v]).applyMatrix4(E,a),o.normal.toArray(g,T),g[T+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function S1(n){let t=new WeakMap;function e(o,a){return a===Uh?o.mapping=fo:a===Nh&&(o.mapping=po),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uh||a===Nh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qh(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var yo=class extends Bl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ao=4,Of=[.125,.215,.35,.446,.526,.582],mr=20,Th=new yo,zf=new Ot,Eh=null,Ah=0,Ch=0,fr=(1+Math.sqrt(5))/2,eo=1/fr,Ff=[new ot(1,1,1),new ot(-1,1,1),new ot(1,1,-1),new ot(-1,1,-1),new ot(0,fr,eo),new ot(0,fr,-eo),new ot(eo,0,fr),new ot(-eo,0,fr),new ot(fr,eo,0),new ot(-fr,eo,0)],Gl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eh,Ah,Ch),t.scissorTest=!1,gl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fo||t.mapping===po?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:da,format:Pi,colorSpace:us,depthBuffer:!1},s=Bf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(r)),this._blurMaterial=T1(r,t,e)}return s}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Th)}_sceneToCubeUV(t,e,i,s){let a=new _n(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(zf),u.toneMapping=Ds,u.autoClear=!1;let p=new ne({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),x=new Yt(new Nn,p),y=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,y=!0):(p.color.copy(zf),y=!0);for(let m=0;m<6;m++){let E=m%3;E===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):E===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;gl(s,E*v,m>2?v:0,v,v),u.setRenderTarget(s),y&&u.render(x,a),u.render(t,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===fo||t.mapping===po;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;gl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Th)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ff[(s-1)%Ff.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Yt(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mr-1),y=r/x,g=isFinite(r)?1+Math.floor(u*y):mr;g>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mr}`);let m=[],E=0;for(let M=0;M<mr;++M){let k=M/y,_=Math.exp(-k*k/2);m.push(_),M===0?E+=_:M<g&&(E+=2*_)}for(let M=0;M<m.length;M++)m[M]=m[M]/E;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=x,h.mipInt.value=v-i;let T=this._sizeLods[s],w=3*T*(s>v-ao?s-v+ao:0),A=4*(this._cubeSize-T);gl(e,w,A,3*T,2*T),l.setRenderTarget(e),l.render(f,Th)}};function b1(n){let t=[],e=[],i=[],s=n,r=n-ao+1+Of.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ao?l=Of[o-n+ao-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,y=3,g=2,m=1,E=new Float32Array(y*x*p),v=new Float32Array(g*x*p),T=new Float32Array(m*x*p);for(let A=0;A<p;A++){let M=A%3*2/3-1,k=A>2?0:-1,_=[M,k,0,M+2/3,k,0,M+2/3,k+1,0,M,k,0,M+2/3,k+1,0,M,k+1,0];E.set(_,y*x*A),v.set(h,g*x*A);let S=[A,A,A,A,A,A];T.set(S,m*x*A)}let w=new Ne;w.setAttribute("position",new Ge(E,y)),w.setAttribute("uv",new Ge(v,g)),w.setAttribute("faceIndex",new Ge(T,m)),t.push(w),s>ao&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Bf(n,t,e){let i=new Kn(n,t,e);return i.texture.mapping=nc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function T1(n,t,e){let i=new Float32Array(mr),s=new ot(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function Vf(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function Gf(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ks,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function E1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uh||l===Nh,u=l===fo||l===po;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Gl(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||u&&f&&s(f)){e===null&&(e=new Gl(n));let h=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,h),a.addEventListener("dispose",r),h.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function A1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function C1(n,t,e,i){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);for(let x in h.morphAttributes){let y=h.morphAttributes[x];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let x in h)t.update(h[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let y=p[x];for(let g=0,m=y.length;g<m;g++)t.update(y[g],n.ARRAY_BUFFER)}}function c(f){let h=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let E=p.array;y=p.version;for(let v=0,T=E.length;v<T;v+=3){let w=E[v+0],A=E[v+1],M=E[v+2];h.push(w,A,A,M,M,w)}}else if(x!==void 0){let E=x.array;y=x.version;for(let v=0,T=E.length/3-1;v<T;v+=3){let w=v+0,A=v+1,M=v+2;h.push(w,A,A,M,M,w)}}else return;let g=new(Ip(h)?Fl:zl)(h,1);g.version=y;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function R1(n,t,e,i){let s=i.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function u(p,x){n.drawElements(r,x,a,p*l),e.update(x,r,1)}function f(p,x,y){if(y===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,x,a,p*l,y),e.update(x,r,y)}function h(p,x,y){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<y;m++)this.render(p[m]/l,x[m]);else{g.multiDrawElementsWEBGL(r,x,0,a,p,0,y);let m=0;for(let E=0;E<y;E++)m+=x[E];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=h}function P1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function L1(n,t){return n[0]-t[0]}function I1(n,t){return Math.abs(t[1])-Math.abs(n[1])}function k1(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new fn,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,f){let h=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=p!==void 0?p.length:0,y=r.get(u);if(y===void 0||y.count!==x){let U=function(){C.dispose(),r.delete(u),u.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();let E=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,T=u.morphAttributes.color!==void 0,w=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],M=u.morphAttributes.color||[],k=0;E===!0&&(k=1),v===!0&&(k=2),T===!0&&(k=3);let _=u.attributes.position.count*k,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*x),C=new Nl(b,_,S,x);C.type=Is,C.needsUpdate=!0;let N=k*4;for(let G=0;G<x;G++){let Y=w[G],F=A[G],K=M[G],Q=_*S*4*G;for(let I=0;I<Y.count;I++){let L=I*N;E===!0&&(o.fromBufferAttribute(Y,I),b[Q+L+0]=o.x,b[Q+L+1]=o.y,b[Q+L+2]=o.z,b[Q+L+3]=0),v===!0&&(o.fromBufferAttribute(F,I),b[Q+L+4]=o.x,b[Q+L+5]=o.y,b[Q+L+6]=o.z,b[Q+L+7]=0),T===!0&&(o.fromBufferAttribute(K,I),b[Q+L+8]=o.x,b[Q+L+9]=o.y,b[Q+L+10]=o.z,b[Q+L+11]=K.itemSize===4?o.w:1)}}y={count:x,texture:C,size:new Jt(_,S)},r.set(u,y),u.addEventListener("dispose",U)}let g=0;for(let E=0;E<h.length;E++)g+=h[E];let m=u.morphTargetsRelative?1:1-g;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",h),f.getUniforms().setValue(n,"morphTargetsTexture",y.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let p=h===void 0?0:h.length,x=i[u.id];if(x===void 0||x.length!==p){x=[];for(let v=0;v<p;v++)x[v]=[v,0];i[u.id]=x}for(let v=0;v<p;v++){let T=x[v];T[0]=v,T[1]=h[v]}x.sort(I1);for(let v=0;v<8;v++)v<p&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(L1);let y=u.morphAttributes.position,g=u.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let T=a[v],w=T[0],A=T[1];w!==Number.MAX_SAFE_INTEGER&&A?(y&&u.getAttribute("morphTarget"+v)!==y[w]&&u.setAttribute("morphTarget"+v,y[w]),g&&u.getAttribute("morphNormal"+v)!==g[w]&&u.setAttribute("morphNormal"+v,g[w]),s[v]=A,m+=A):(y&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),g&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),s[v]=0)}let E=u.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",E),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function D1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Hl=class extends ci{constructor(t,e,i,s,r,o,a,l,c,u){if(u=u!==void 0?u:yr,u!==yr&&u!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===yr&&(i=Ls),i===void 0&&u===mo&&(i=xr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Np=new ci,Op=new Hl(1,1);Op.compareFunction=Pp;var zp=new Nl,Fp=new Hh,Bp=new Vl,Hf=[],Wf=[],qf=new Float32Array(16),Xf=new Float32Array(9),$f=new Float32Array(4);function Mo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sc(n,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function U1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function N1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function O1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function F1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;$f.set(i),n.uniformMatrix2fv(this.addr,!1,$f),on(e,i)}}function B1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Xf.set(i),n.uniformMatrix3fv(this.addr,!1,Xf),on(e,i)}}function V1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;qf.set(i),n.uniformMatrix4fv(this.addr,!1,qf),on(e,i)}}function G1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function W1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function X1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function Y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function Z1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Op:Np;e.setTexture2D(t||r,s)}function J1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Fp,s)}function K1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bp,s)}function Q1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zp,s)}function t_(n){switch(n){case 5126:return U1;case 35664:return N1;case 35665:return O1;case 35666:return z1;case 35674:return F1;case 35675:return B1;case 35676:return V1;case 5124:case 35670:return G1;case 35667:case 35671:return H1;case 35668:case 35672:return W1;case 35669:case 35673:return q1;case 5125:return X1;case 36294:return $1;case 36295:return Y1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return Q1}}function e_(n,t){n.uniform1fv(this.addr,t)}function n_(n,t){let e=Mo(t,this.size,2);n.uniform2fv(this.addr,e)}function i_(n,t){let e=Mo(t,this.size,3);n.uniform3fv(this.addr,e)}function s_(n,t){let e=Mo(t,this.size,4);n.uniform4fv(this.addr,e)}function r_(n,t){let e=Mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function o_(n,t){let e=Mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function a_(n,t){let e=Mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function l_(n,t){n.uniform1iv(this.addr,t)}function c_(n,t){n.uniform2iv(this.addr,t)}function h_(n,t){n.uniform3iv(this.addr,t)}function u_(n,t){n.uniform4iv(this.addr,t)}function d_(n,t){n.uniform1uiv(this.addr,t)}function f_(n,t){n.uniform2uiv(this.addr,t)}function p_(n,t){n.uniform3uiv(this.addr,t)}function m_(n,t){n.uniform4uiv(this.addr,t)}function g_(n,t,e){let i=this.cache,s=t.length,r=sc(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Np,r[o])}function x_(n,t,e){let i=this.cache,s=t.length,r=sc(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fp,r[o])}function y_(n,t,e){let i=this.cache,s=t.length,r=sc(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bp,r[o])}function v_(n,t,e){let i=this.cache,s=t.length,r=sc(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zp,r[o])}function __(n){switch(n){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}var Xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t_(e.type)}},$h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function Yf(n,t){n.seq.push(t),n.map[t.id]=t}function M_(n,t,e){let i=n.name,s=i.length;for(Rh.lastIndex=0;;){let r=Rh.exec(i),o=Rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yf(e,c===void 0?new Xh(a,n,t):new $h(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Yh(a),Yf(e,f)),e=f}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);M_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function jf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var w_=37297,S_=0;function b_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function T_(n){let t=Re.getPrimaries(Re.workingColorSpace),e=Re.getPrimaries(n),i;switch(t===e?i="":t===Pl&&e===Rl?i="LinearDisplayP3ToLinearSRGB":t===Rl&&e===Pl&&(i="LinearSRGBToLinearDisplayP3"),n){case us:case ic:return[i,"LinearTransferOETF"];case sn:case _u:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Zf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+b_(n.getShaderSource(t),o)}else return s}function E_(n,t){let e=T_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function A_(n,t){let e;switch(t){case I0:e="Linear";break;case k0:e="Reinhard";break;case D0:e="OptimizedCineon";break;case U0:e="ACESFilmic";break;case O0:e="AgX";break;case N0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function C_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(lo).join(`
`)}function R_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(lo).join(`
`)}function P_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function lo(n){return n!==""}function Jf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(n){return n.replace(I_,D_)}var k_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function D_(n,t){let e=fe[t];if(e===void 0){let i=k_.get(t);if(i!==void 0)e=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return jh(e)}var U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(n){return n.replace(U_,N_)}function N_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function O_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===o0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ls&&(t="SHADOWMAP_TYPE_VSM"),t}function z_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fo:case po:t="ENVMAP_TYPE_CUBE";break;case nc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===po&&(t="ENVMAP_MODE_REFRACTION"),t}function B_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vp:t="ENVMAP_BLENDING_MULTIPLY";break;case P0:t="ENVMAP_BLENDING_MIX";break;case L0:t="ENVMAP_BLENDING_ADD";break}return t}function V_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function G_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=O_(e),c=z_(e),u=F_(e),f=B_(e),h=V_(e),p=e.isWebGL2?"":C_(e),x=R_(e),y=P_(r),g=s.createProgram(),m,E,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(lo).join(`
`),m.length>0&&(m+=`
`),E=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(lo).join(`
`),E.length>0&&(E+=`
`)):(m=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),E=[p,tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ds?"#define TONE_MAPPING":"",e.toneMapping!==Ds?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ds?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=jh(o),o=Jf(o,e),o=Kf(o,e),a=jh(a),a=Jf(a,e),a=Kf(a,e),o=Qf(o),a=Qf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let T=v+m+o,w=v+E+a,A=jf(s,s.VERTEX_SHADER,T),M=jf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,A),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function k(C){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(A).trim(),G=s.getShaderInfoLog(M).trim(),Y=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,M);else{let K=Zf(s,A,"vertex"),Q=Zf(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+N+`
`+K+`
`+Q)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||G==="")&&(F=!1);F&&(C.diagnostics={runnable:Y,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:E}})}s.deleteShader(A),s.deleteShader(M),_=new uo(s,g),S=L_(s,g)}let _;this.getUniforms=function(){return _===void 0&&k(this),_};let S;this.getAttributes=function(){return S===void 0&&k(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,w_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=M,this}var H_=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jh(t),e.set(t,i)),i}},Jh=class{constructor(t){this.id=H_++,this.code=t,this.usedTimes=0}};function W_(n,t,e,i,s,r,o){let a=new pa,l=new Zh,c=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(_){return _===0?"uv":`uv${_}`}function g(_,S,b,C,N){let U=C.fog,G=N.geometry,Y=_.isMeshStandardMaterial?C.environment:null,F=(_.isMeshStandardMaterial?e:t).get(_.envMap||Y),K=F&&F.mapping===nc?F.image.height:null,Q=x[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let I=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,L=I!==void 0?I.length:0,z=0;G.morphAttributes.position!==void 0&&(z=1),G.morphAttributes.normal!==void 0&&(z=2),G.morphAttributes.color!==void 0&&(z=3);let V,H,et,ft;if(Q){let vn=Fi[Q];V=vn.vertexShader,H=vn.fragmentShader}else V=_.vertexShader,H=_.fragmentShader,l.update(_),et=l.getVertexShaderID(_),ft=l.getFragmentShaderID(_);let _t=n.getRenderTarget(),Pt=N.isInstancedMesh===!0,vt=N.isBatchedMesh===!0,Lt=!!_.map,Ft=!!_.matcap,ct=!!F,le=!!_.aoMap,Dt=!!_.lightMap,X=!!_.bumpMap,nt=!!_.normalMap,ht=!!_.displacementMap,Z=!!_.emissiveMap,D=!!_.metalnessMap,P=!!_.roughnessMap,J=_.anisotropy>0,rt=_.clearcoat>0,d=_.iridescence>0,O=_.sheen>0,W=_.transmission>0,$=J&&!!_.anisotropyMap,it=rt&&!!_.clearcoatMap,tt=rt&&!!_.clearcoatNormalMap,st=rt&&!!_.clearcoatRoughnessMap,at=d&&!!_.iridescenceMap,bt=d&&!!_.iridescenceThicknessMap,kt=O&&!!_.sheenColorMap,Ct=O&&!!_.sheenRoughnessMap,Tt=!!_.specularMap,Et=!!_.specularColorMap,Ut=!!_.specularIntensityMap,re=W&&!!_.transmissionMap,_e=W&&!!_.thicknessMap,ee=!!_.gradientMap,j=!!_.alphaMap,R=_.alphaTest>0,lt=!!_.alphaHash,Mt=!!_.extensions,wt=!!G.attributes.uv1,Rt=!!G.attributes.uv2,Bt=!!G.attributes.uv3,Me=Ds;return _.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Me=n.toneMapping),{isWebGL2:u,shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:V,fragmentShader:H,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:vt,instancing:Pt,instancingColor:Pt&&N.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:us,map:Lt,matcap:Ft,envMap:ct,envMapMode:ct&&F.mapping,envMapCubeUVHeight:K,aoMap:le,lightMap:Dt,bumpMap:X,normalMap:nt,displacementMap:h&&ht,emissiveMap:Z,normalMapObjectSpace:nt&&_.normalMapType===j0,normalMapTangentSpace:nt&&_.normalMapType===Rp,metalnessMap:D,roughnessMap:P,anisotropy:J,anisotropyMap:$,clearcoat:rt,clearcoatMap:it,clearcoatNormalMap:tt,clearcoatRoughnessMap:st,iridescence:d,iridescenceMap:at,iridescenceThicknessMap:bt,sheen:O,sheenColorMap:kt,sheenRoughnessMap:Ct,specularMap:Tt,specularColorMap:Et,specularIntensityMap:Ut,transmission:W,transmissionMap:re,thicknessMap:_e,gradientMap:ee,opaque:_.transparent===!1&&_.blending===co,alphaMap:j,alphaTest:R,alphaHash:lt,combine:_.combine,mapUv:Lt&&y(_.map.channel),aoMapUv:le&&y(_.aoMap.channel),lightMapUv:Dt&&y(_.lightMap.channel),bumpMapUv:X&&y(_.bumpMap.channel),normalMapUv:nt&&y(_.normalMap.channel),displacementMapUv:ht&&y(_.displacementMap.channel),emissiveMapUv:Z&&y(_.emissiveMap.channel),metalnessMapUv:D&&y(_.metalnessMap.channel),roughnessMapUv:P&&y(_.roughnessMap.channel),anisotropyMapUv:$&&y(_.anisotropyMap.channel),clearcoatMapUv:it&&y(_.clearcoatMap.channel),clearcoatNormalMapUv:tt&&y(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&y(_.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&y(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&y(_.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&y(_.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&y(_.sheenRoughnessMap.channel),specularMapUv:Tt&&y(_.specularMap.channel),specularColorMapUv:Et&&y(_.specularColorMap.channel),specularIntensityMapUv:Ut&&y(_.specularIntensityMap.channel),transmissionMapUv:re&&y(_.transmissionMap.channel),thicknessMapUv:_e&&y(_.thicknessMap.channel),alphaMapUv:j&&y(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(nt||J),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:wt,vertexUv2s:Rt,vertexUv3s:Bt,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Lt||j),fog:!!U,useFog:_.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Lt&&_.map.isVideoTexture===!0&&Re.getTransfer(_.map.colorSpace)===Ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pe,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:Mt&&_.extensions.derivatives===!0,extensionFragDepth:Mt&&_.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&_.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let b in _.defines)S.push(b),S.push(_.defines[b]);return _.isRawShaderMaterial===!1&&(E(S,_),v(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function E(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function v(_,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function T(_){let S=x[_.type],b;if(S){let C=Fi[S];b=kx.clone(C.uniforms)}else b=_.uniforms;return b}function w(_,S){let b;for(let C=0,N=c.length;C<N;C++){let U=c[C];if(U.cacheKey===S){b=U,++b.usedTimes;break}}return b===void 0&&(b=new G_(n,S,_,r),c.push(b)),b}function A(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),_.destroy()}}function M(_){l.remove(_)}function k(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:T,acquireProgram:w,releaseProgram:A,releaseShaderCache:M,programs:c,dispose:k}}function q_(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function X_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ep(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function np(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,h,p,x,y,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=p,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=y,m.group=g),t++,m}function a(f,h,p,x,y,g){let m=o(f,h,p,x,y,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(f,h,p,x,y,g){let m=o(f,h,p,x,y,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,h){e.length>1&&e.sort(f||X_),i.length>1&&i.sort(h||ep),s.length>1&&s.sort(h||ep)}function u(){for(let f=t,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function $_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new np,n.set(i,[o])):s>=r.length?(o=new np,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ot,color:new Ot};break;case"SpotLight":e={position:new ot,direction:new ot,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return n[t.id]=e,e}}}function j_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Z_=0;function J_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function K_(n,t){let e=new Y_,i=j_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new ot);let r=new ot,o=new ye,a=new ye;function l(u,f){let h=0,p=0,x=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let y=0,g=0,m=0,E=0,v=0,T=0,w=0,A=0,M=0,k=0,_=0;u.sort(J_);let S=f===!0?Math.PI:1;for(let C=0,N=u.length;C<N;C++){let U=u[C],G=U.color,Y=U.intensity,F=U.distance,K=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=G.r*Y*S,p+=G.g*Y*S,x+=G.b*Y*S;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(U.sh.coefficients[Q],Y);_++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*S),U.castShadow){let I=U.shadow,L=i.get(U);L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,s.directionalShadow[y]=L,s.directionalShadowMap[y]=K,s.directionalShadowMatrix[y]=U.shadow.matrix,T++}s.directional[y]=Q,y++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(G).multiplyScalar(Y*S),Q.distance=F,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,s.spot[m]=Q;let I=U.shadow;if(U.map&&(s.spotLightMap[M]=U.map,M++,I.updateMatrices(U),U.castShadow&&k++),s.spotLightMatrix[m]=I.matrix,U.castShadow){let L=i.get(U);L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,s.spotShadow[m]=L,s.spotShadowMap[m]=K,A++}m++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(G).multiplyScalar(Y),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),s.rectArea[E]=Q,E++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*S),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let I=U.shadow,L=i.get(U);L.shadowBias=I.bias,L.shadowNormalBias=I.normalBias,L.shadowRadius=I.radius,L.shadowMapSize=I.mapSize,L.shadowCameraNear=I.camera.near,L.shadowCameraFar=I.camera.far,s.pointShadow[g]=L,s.pointShadowMap[g]=K,s.pointShadowMatrix[g]=U.shadow.matrix,w++}s.point[g]=Q,g++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(Y*S),Q.groundColor.copy(U.groundColor).multiplyScalar(Y*S),s.hemi[v]=Q,v++}}E>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=h,s.ambient[1]=p,s.ambient[2]=x;let b=s.hash;(b.directionalLength!==y||b.pointLength!==g||b.spotLength!==m||b.rectAreaLength!==E||b.hemiLength!==v||b.numDirectionalShadows!==T||b.numPointShadows!==w||b.numSpotShadows!==A||b.numSpotMaps!==M||b.numLightProbes!==_)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=E,s.point.length=g,s.hemi.length=v,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=A+M-k,s.spotLightMap.length=M,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=_,b.directionalLength=y,b.pointLength=g,b.spotLength=m,b.rectAreaLength=E,b.hemiLength=v,b.numDirectionalShadows=T,b.numPointShadows=w,b.numSpotShadows=A,b.numSpotMaps=M,b.numLightProbes=_,s.version=Z_++)}function c(u,f){let h=0,p=0,x=0,y=0,g=0,m=f.matrixWorldInverse;for(let E=0,v=u.length;E<v;E++){let T=u[E];if(T.isDirectionalLight){let w=s.directional[h];w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),h++}else if(T.isSpotLight){let w=s.spot[x];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),x++}else if(T.isRectAreaLight){let w=s.rectArea[y];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),a.identity(),o.copy(T.matrixWorld),o.premultiply(m),a.extractRotation(o),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let w=s.point[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let w=s.hemi[g];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function ip(n,t){let e=new K_(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function l(f){e.setup(i,f)}function c(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Q_(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new ip(n,t),e.set(r,[l])):o>=a.length?(l=new ip(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var Kh=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qh=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},tM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eM=`uniform sampler2D shadow_pass;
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
}`;function nM(n,t,e){let i=new ma,s=new Jt,r=new Jt,o=new fn,a=new Kh({depthPacking:Y0}),l=new Qh,c={},u=e.maxTextureSize,f={[Ns]:Cn,[Cn]:Ns,[Pe]:Pe},h=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:tM,fragmentShader:eM}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ne;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Yt(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yp;let m=this.type;this.render=function(A,M,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let _=n.getRenderTarget(),S=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),C=n.state;C.setBlending(ks),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let N=m!==ls&&this.type===ls,U=m===ls&&this.type!==ls;for(let G=0,Y=A.length;G<Y;G++){let F=A[G],K=F.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Q=K.getFrameExtents();if(s.multiply(Q),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,K.mapSize.y=r.y)),K.map===null||N===!0||U===!0){let L=this.type!==ls?{minFilter:dn,magFilter:dn}:{};K.map!==null&&K.map.dispose(),K.map=new Kn(s.x,s.y,L),K.map.texture.name=F.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let I=K.getViewportCount();for(let L=0;L<I;L++){let z=K.getViewport(L);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),C.viewport(o),K.updateMatrices(F,L),i=K.getFrustum(),T(M,k,K.camera,F,this.type)}K.isPointLightShadow!==!0&&this.type===ls&&E(K,k),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(_,S,b)};function E(A,M){let k=t.update(y);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Kn(s.x,s.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(M,null,k,h,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(M,null,k,p,y,null)}function v(A,M,k,_){let S=null,b=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)S=b;else if(S=k.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let C=S.uuid,N=M.uuid,U=c[C];U===void 0&&(U={},c[C]=U);let G=U[N];G===void 0&&(G=S.clone(),U[N]=G,M.addEventListener("dispose",w)),S=G}if(S.visible=M.visible,S.wireframe=M.wireframe,_===ls?S.side=M.shadowSide!==null?M.shadowSide:M.side:S.side=M.shadowSide!==null?M.shadowSide:f[M.side],S.alphaMap=M.alphaMap,S.alphaTest=M.alphaTest,S.map=M.map,S.clipShadows=M.clipShadows,S.clippingPlanes=M.clippingPlanes,S.clipIntersection=M.clipIntersection,S.displacementMap=M.displacementMap,S.displacementScale=M.displacementScale,S.displacementBias=M.displacementBias,S.wireframeLinewidth=M.wireframeLinewidth,S.linewidth=M.linewidth,k.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=n.properties.get(S);C.light=k}return S}function T(A,M,k,_,S){if(A.visible===!1)return;if(A.layers.test(M.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ls)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);let N=t.update(A),U=A.material;if(Array.isArray(U)){let G=N.groups;for(let Y=0,F=G.length;Y<F;Y++){let K=G[Y],Q=U[K.materialIndex];if(Q&&Q.visible){let I=v(A,Q,_,S);A.onBeforeShadow(n,A,M,k,N,I,K),n.renderBufferDirect(k,null,N,I,A,K),A.onAfterShadow(n,A,M,k,N,I,K)}}}else if(U.visible){let G=v(A,U,_,S);A.onBeforeShadow(n,A,M,k,N,G,null),n.renderBufferDirect(k,null,N,G,A,null),A.onAfterShadow(n,A,M,k,N,G,null)}}let C=A.children;for(let N=0,U=C.length;N<U;N++)T(C[N],M,k,_,S)}function w(A){A.target.removeEventListener("dispose",w);for(let k in c){let _=c[k],S=A.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}function iM(n,t,e){let i=e.isWebGL2;function s(){let R=!1,lt=new fn,Mt=null,wt=new fn(0,0,0,0);return{setMask:function(Rt){Mt!==Rt&&!R&&(n.colorMask(Rt,Rt,Rt,Rt),Mt=Rt)},setLocked:function(Rt){R=Rt},setClear:function(Rt,Bt,Me,Ie,vn){vn===!0&&(Rt*=Ie,Bt*=Ie,Me*=Ie),lt.set(Rt,Bt,Me,Ie),wt.equals(lt)===!1&&(n.clearColor(Rt,Bt,Me,Ie),wt.copy(lt))},reset:function(){R=!1,Mt=null,wt.set(-1,0,0,0)}}}function r(){let R=!1,lt=null,Mt=null,wt=null;return{setTest:function(Rt){Rt?vt(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(Rt){lt!==Rt&&!R&&(n.depthMask(Rt),lt=Rt)},setFunc:function(Rt){if(Mt!==Rt){switch(Rt){case S0:n.depthFunc(n.NEVER);break;case b0:n.depthFunc(n.ALWAYS);break;case T0:n.depthFunc(n.LESS);break;case Tl:n.depthFunc(n.LEQUAL);break;case E0:n.depthFunc(n.EQUAL);break;case A0:n.depthFunc(n.GEQUAL);break;case C0:n.depthFunc(n.GREATER);break;case R0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=Rt}},setLocked:function(Rt){R=Rt},setClear:function(Rt){wt!==Rt&&(n.clearDepth(Rt),wt=Rt)},reset:function(){R=!1,lt=null,Mt=null,wt=null}}}function o(){let R=!1,lt=null,Mt=null,wt=null,Rt=null,Bt=null,Me=null,Ie=null,vn=null;return{setTest:function(Ae){R||(Ae?vt(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(Ae){lt!==Ae&&!R&&(n.stencilMask(Ae),lt=Ae)},setFunc:function(Ae,nn,$n){(Mt!==Ae||wt!==nn||Rt!==$n)&&(n.stencilFunc(Ae,nn,$n),Mt=Ae,wt=nn,Rt=$n)},setOp:function(Ae,nn,$n){(Bt!==Ae||Me!==nn||Ie!==$n)&&(n.stencilOp(Ae,nn,$n),Bt=Ae,Me=nn,Ie=$n)},setLocked:function(Ae){R=Ae},setClear:function(Ae){vn!==Ae&&(n.clearStencil(Ae),vn=Ae)},reset:function(){R=!1,lt=null,Mt=null,wt=null,Rt=null,Bt=null,Me=null,Ie=null,vn=null}}}let a=new s,l=new r,c=new o,u=new WeakMap,f=new WeakMap,h={},p={},x=new WeakMap,y=[],g=null,m=!1,E=null,v=null,T=null,w=null,A=null,M=null,k=null,_=new Ot(0,0,0),S=0,b=!1,C=null,N=null,U=null,G=null,Y=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Q=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(I)[1]),K=Q>=1):I.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),K=Q>=2);let L=null,z={},V=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),et=new fn().fromArray(V),ft=new fn().fromArray(H);function _t(R,lt,Mt,wt){let Rt=new Uint8Array(4),Bt=n.createTexture();n.bindTexture(R,Bt),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Me=0;Me<Mt;Me++)i&&(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)?n.texImage3D(lt,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(lt+Me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Bt}let Pt={};Pt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Pt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),vt(n.DEPTH_TEST),l.setFunc(Tl),Z(!1),D(Od),vt(n.CULL_FACE),nt(ks);function vt(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Lt(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function Ft(R,lt){return p[R]!==lt?(n.bindFramebuffer(R,lt),p[R]=lt,i&&(R===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=lt),R===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=lt)),!0):!1}function ct(R,lt){let Mt=y,wt=!1;if(R)if(Mt=x.get(lt),Mt===void 0&&(Mt=[],x.set(lt,Mt)),R.isWebGLMultipleRenderTargets){let Rt=R.texture;if(Mt.length!==Rt.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,Me=Rt.length;Bt<Me;Bt++)Mt[Bt]=n.COLOR_ATTACHMENT0+Bt;Mt.length=Rt.length,wt=!0}}else Mt[0]!==n.COLOR_ATTACHMENT0&&(Mt[0]=n.COLOR_ATTACHMENT0,wt=!0);else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,wt=!0);wt&&(e.isWebGL2?n.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function le(R){return g!==R?(n.useProgram(R),g=R,!0):!1}let Dt={[pr]:n.FUNC_ADD,[l0]:n.FUNC_SUBTRACT,[c0]:n.FUNC_REVERSE_SUBTRACT};if(i)Dt[Bd]=n.MIN,Dt[Vd]=n.MAX;else{let R=t.get("EXT_blend_minmax");R!==null&&(Dt[Bd]=R.MIN_EXT,Dt[Vd]=R.MAX_EXT)}let X={[h0]:n.ZERO,[u0]:n.ONE,[d0]:n.SRC_COLOR,[kh]:n.SRC_ALPHA,[y0]:n.SRC_ALPHA_SATURATE,[g0]:n.DST_COLOR,[p0]:n.DST_ALPHA,[f0]:n.ONE_MINUS_SRC_COLOR,[Dh]:n.ONE_MINUS_SRC_ALPHA,[x0]:n.ONE_MINUS_DST_COLOR,[m0]:n.ONE_MINUS_DST_ALPHA,[v0]:n.CONSTANT_COLOR,[_0]:n.ONE_MINUS_CONSTANT_COLOR,[M0]:n.CONSTANT_ALPHA,[w0]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(R,lt,Mt,wt,Rt,Bt,Me,Ie,vn,Ae){if(R===ks){m===!0&&(Lt(n.BLEND),m=!1);return}if(m===!1&&(vt(n.BLEND),m=!0),R!==a0){if(R!==E||Ae!==b){if((v!==pr||A!==pr)&&(n.blendEquation(n.FUNC_ADD),v=pr,A=pr),Ae)switch(R){case co:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ha:n.blendFunc(n.ONE,n.ONE);break;case zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ha:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}T=null,w=null,M=null,k=null,_.set(0,0,0),S=0,E=R,b=Ae}return}Rt=Rt||lt,Bt=Bt||Mt,Me=Me||wt,(lt!==v||Rt!==A)&&(n.blendEquationSeparate(Dt[lt],Dt[Rt]),v=lt,A=Rt),(Mt!==T||wt!==w||Bt!==M||Me!==k)&&(n.blendFuncSeparate(X[Mt],X[wt],X[Bt],X[Me]),T=Mt,w=wt,M=Bt,k=Me),(Ie.equals(_)===!1||vn!==S)&&(n.blendColor(Ie.r,Ie.g,Ie.b,vn),_.copy(Ie),S=vn),E=R,b=!1}function ht(R,lt){R.side===Pe?Lt(n.CULL_FACE):vt(n.CULL_FACE);let Mt=R.side===Cn;lt&&(Mt=!Mt),Z(Mt),R.blending===co&&R.transparent===!1?nt(ks):nt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),l.setFunc(R.depthFunc),l.setTest(R.depthTest),l.setMask(R.depthWrite),a.setMask(R.colorWrite);let wt=R.stencilWrite;c.setTest(wt),wt&&(c.setMask(R.stencilWriteMask),c.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),c.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),J(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(R){C!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),C=R)}function D(R){R!==s0?(vt(n.CULL_FACE),R!==N&&(R===Od?n.cullFace(n.BACK):R===r0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),N=R}function P(R){R!==U&&(K&&n.lineWidth(R),U=R)}function J(R,lt,Mt){R?(vt(n.POLYGON_OFFSET_FILL),(G!==lt||Y!==Mt)&&(n.polygonOffset(lt,Mt),G=lt,Y=Mt)):Lt(n.POLYGON_OFFSET_FILL)}function rt(R){R?vt(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function d(R){R===void 0&&(R=n.TEXTURE0+F-1),L!==R&&(n.activeTexture(R),L=R)}function O(R,lt,Mt){Mt===void 0&&(L===null?Mt=n.TEXTURE0+F-1:Mt=L);let wt=z[Mt];wt===void 0&&(wt={type:void 0,texture:void 0},z[Mt]=wt),(wt.type!==R||wt.texture!==lt)&&(L!==Mt&&(n.activeTexture(Mt),L=Mt),n.bindTexture(R,lt||Pt[R]),wt.type=R,wt.texture=lt)}function W(){let R=z[L];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function st(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function kt(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ct(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Tt(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Et(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ut(R){et.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),et.copy(R))}function re(R){ft.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ft.copy(R))}function _e(R,lt){let Mt=f.get(lt);Mt===void 0&&(Mt=new WeakMap,f.set(lt,Mt));let wt=Mt.get(R);wt===void 0&&(wt=n.getUniformBlockIndex(lt,R.name),Mt.set(R,wt))}function ee(R,lt){let wt=f.get(lt).get(R);u.get(lt)!==wt&&(n.uniformBlockBinding(lt,wt,R.__bindingPointIndex),u.set(lt,wt))}function j(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},L=null,z={},p={},x=new WeakMap,y=[],g=null,m=!1,E=null,v=null,T=null,w=null,A=null,M=null,k=null,_=new Ot(0,0,0),S=0,b=!1,C=null,N=null,U=null,G=null,Y=null,et.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:vt,disable:Lt,bindFramebuffer:Ft,drawBuffers:ct,useProgram:le,setBlending:nt,setMaterial:ht,setFlipSided:Z,setCullFace:D,setLineWidth:P,setPolygonOffset:J,setScissorTest:rt,activeTexture:d,bindTexture:O,unbindTexture:W,compressedTexImage2D:$,compressedTexImage3D:it,texImage2D:Tt,texImage3D:Et,updateUBOMapping:_e,uniformBlockBinding:ee,texStorage2D:kt,texStorage3D:Ct,texSubImage2D:tt,texSubImage3D:st,compressedTexSubImage2D:at,compressedTexSubImage3D:bt,scissor:Ut,viewport:re,reset:j}}function sM(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,P){return p?new OffscreenCanvas(D,P):kl("canvas")}function y(D,P,J,rt){let d=1;if((D.width>rt||D.height>rt)&&(d=rt/Math.max(D.width,D.height)),d<1||P===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let O=P?Il:Math.floor,W=O(d*D.width),$=O(d*D.height);f===void 0&&(f=x(W,$));let it=J?x(W,$):f;return it.width=W,it.height=$,it.getContext("2d").drawImage(D,0,0,W,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+W+"x"+$+")."),it}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function g(D){return Vh(D.width)&&Vh(D.height)}function m(D){return a?!1:D.wrapS!==Ri||D.wrapT!==Ri||D.minFilter!==dn&&D.minFilter!==ai}function E(D,P){return D.generateMipmaps&&P&&D.minFilter!==dn&&D.minFilter!==ai}function v(D){n.generateMipmap(D)}function T(D,P,J,rt,d=!1){if(a===!1)return P;if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let O=P;if(P===n.RED&&(J===n.FLOAT&&(O=n.R32F),J===n.HALF_FLOAT&&(O=n.R16F),J===n.UNSIGNED_BYTE&&(O=n.R8)),P===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(O=n.R8UI),J===n.UNSIGNED_SHORT&&(O=n.R16UI),J===n.UNSIGNED_INT&&(O=n.R32UI),J===n.BYTE&&(O=n.R8I),J===n.SHORT&&(O=n.R16I),J===n.INT&&(O=n.R32I)),P===n.RG&&(J===n.FLOAT&&(O=n.RG32F),J===n.HALF_FLOAT&&(O=n.RG16F),J===n.UNSIGNED_BYTE&&(O=n.RG8)),P===n.RGBA){let W=d?Cl:Re.getTransfer(rt);J===n.FLOAT&&(O=n.RGBA32F),J===n.HALF_FLOAT&&(O=n.RGBA16F),J===n.UNSIGNED_BYTE&&(O=W===Ue?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function w(D,P,J){return E(D,J)===!0||D.isFramebufferTexture&&D.minFilter!==dn&&D.minFilter!==ai?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function A(D){return D===dn||D===Gd||D===eh?n.NEAREST:n.LINEAR}function M(D){let P=D.target;P.removeEventListener("dispose",M),_(P),P.isVideoTexture&&u.delete(P)}function k(D){let P=D.target;P.removeEventListener("dispose",k),b(P)}function _(D){let P=i.get(D);if(P.__webglInit===void 0)return;let J=D.source,rt=h.get(J);if(rt){let d=rt[P.__cacheKey];d.usedTimes--,d.usedTimes===0&&S(D),Object.keys(rt).length===0&&h.delete(J)}i.remove(D)}function S(D){let P=i.get(D);n.deleteTexture(P.__webglTexture);let J=D.source,rt=h.get(J);delete rt[P.__cacheKey],o.memory.textures--}function b(D){let P=D.texture,J=i.get(D),rt=i.get(P);if(rt.__webglTexture!==void 0&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let d=0;d<6;d++){if(Array.isArray(J.__webglFramebuffer[d]))for(let O=0;O<J.__webglFramebuffer[d].length;O++)n.deleteFramebuffer(J.__webglFramebuffer[d][O]);else n.deleteFramebuffer(J.__webglFramebuffer[d]);J.__webglDepthbuffer&&n.deleteRenderbuffer(J.__webglDepthbuffer[d])}else{if(Array.isArray(J.__webglFramebuffer))for(let d=0;d<J.__webglFramebuffer.length;d++)n.deleteFramebuffer(J.__webglFramebuffer[d]);else n.deleteFramebuffer(J.__webglFramebuffer);if(J.__webglDepthbuffer&&n.deleteRenderbuffer(J.__webglDepthbuffer),J.__webglMultisampledFramebuffer&&n.deleteFramebuffer(J.__webglMultisampledFramebuffer),J.__webglColorRenderbuffer)for(let d=0;d<J.__webglColorRenderbuffer.length;d++)J.__webglColorRenderbuffer[d]&&n.deleteRenderbuffer(J.__webglColorRenderbuffer[d]);J.__webglDepthRenderbuffer&&n.deleteRenderbuffer(J.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let d=0,O=P.length;d<O;d++){let W=i.get(P[d]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),o.memory.textures--),i.remove(P[d])}i.remove(P),i.remove(D)}let C=0;function N(){C=0}function U(){let D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function G(D){let P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function Y(D,P){let J=i.get(D);if(D.isVideoTexture&&ht(D),D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){let rt=D.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(J,D,P);return}}e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+P)}function F(D,P){let J=i.get(D);if(D.version>0&&J.__version!==D.version){et(J,D,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+P)}function K(D,P){let J=i.get(D);if(D.version>0&&J.__version!==D.version){et(J,D,P);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+P)}function Q(D,P){let J=i.get(D);if(D.version>0&&J.__version!==D.version){ft(J,D,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+P)}let I={[Oh]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[zh]:n.MIRRORED_REPEAT},L={[dn]:n.NEAREST,[Gd]:n.NEAREST_MIPMAP_NEAREST,[eh]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[z0]:n.LINEAR_MIPMAP_NEAREST,[ua]:n.LINEAR_MIPMAP_LINEAR},z={[Z0]:n.NEVER,[nx]:n.ALWAYS,[J0]:n.LESS,[Pp]:n.LEQUAL,[K0]:n.EQUAL,[ex]:n.GEQUAL,[Q0]:n.GREATER,[tx]:n.NOTEQUAL};function V(D,P,J){if(J?(n.texParameteri(D,n.TEXTURE_WRAP_S,I[P.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,I[P.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,I[P.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,L[P.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,L[P.minFilter])):(n.texParameteri(D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(P.wrapS!==Ri||P.wrapT!==Ri)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(D,n.TEXTURE_MAG_FILTER,A(P.magFilter)),n.texParameteri(D,n.TEXTURE_MIN_FILTER,A(P.minFilter)),P.minFilter!==dn&&P.minFilter!==ai&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),P.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,z[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let rt=t.get("EXT_texture_filter_anisotropic");if(P.magFilter===dn||P.minFilter!==eh&&P.minFilter!==ua||P.type===Is&&t.has("OES_texture_float_linear")===!1||a===!1&&P.type===da&&t.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||i.get(P).__currentAnisotropy)&&(n.texParameterf(D,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy)}}function H(D,P){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",M));let rt=P.source,d=h.get(rt);d===void 0&&(d={},h.set(rt,d));let O=G(P);if(O!==D.__cacheKey){d[O]===void 0&&(d[O]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),d[O].usedTimes++;let W=d[D.__cacheKey];W!==void 0&&(d[D.__cacheKey].usedTimes--,W.usedTimes===0&&S(P)),D.__cacheKey=O,D.__webglTexture=d[O].texture}return J}function et(D,P,J){let rt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(rt=n.TEXTURE_3D);let d=H(D,P),O=P.source;e.bindTexture(rt,D.__webglTexture,n.TEXTURE0+J);let W=i.get(O);if(O.version!==W.__version||d===!0){e.activeTexture(n.TEXTURE0+J);let $=Re.getPrimaries(Re.workingColorSpace),it=P.colorSpace===li?null:Re.getPrimaries(P.colorSpace),tt=P.colorSpace===li||$===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let st=m(P)&&g(P.image)===!1,at=y(P.image,st,!1,s.maxTextureSize);at=Z(P,at);let bt=g(at)||a,kt=r.convert(P.format,P.colorSpace),Ct=r.convert(P.type),Tt=T(P.internalFormat,kt,Ct,P.colorSpace,P.isVideoTexture);V(rt,P,bt);let Et,Ut=P.mipmaps,re=a&&P.isVideoTexture!==!0&&Tt!==Ap,_e=W.__version===void 0||d===!0,ee=w(P,at,bt);if(P.isDepthTexture)Tt=n.DEPTH_COMPONENT,a?P.type===Is?Tt=n.DEPTH_COMPONENT32F:P.type===Ls?Tt=n.DEPTH_COMPONENT24:P.type===xr?Tt=n.DEPTH24_STENCIL8:Tt=n.DEPTH_COMPONENT16:P.type===Is&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===yr&&Tt===n.DEPTH_COMPONENT&&P.type!==vu&&P.type!==Ls&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=Ls,Ct=r.convert(P.type)),P.format===mo&&Tt===n.DEPTH_COMPONENT&&(Tt=n.DEPTH_STENCIL,P.type!==xr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=xr,Ct=r.convert(P.type))),_e&&(re?e.texStorage2D(n.TEXTURE_2D,1,Tt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Tt,at.width,at.height,0,kt,Ct,null));else if(P.isDataTexture)if(Ut.length>0&&bt){re&&_e&&e.texStorage2D(n.TEXTURE_2D,ee,Tt,Ut[0].width,Ut[0].height);for(let j=0,R=Ut.length;j<R;j++)Et=Ut[j],re?e.texSubImage2D(n.TEXTURE_2D,j,0,0,Et.width,Et.height,kt,Ct,Et.data):e.texImage2D(n.TEXTURE_2D,j,Tt,Et.width,Et.height,0,kt,Ct,Et.data);P.generateMipmaps=!1}else re?(_e&&e.texStorage2D(n.TEXTURE_2D,ee,Tt,at.width,at.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,kt,Ct,at.data)):e.texImage2D(n.TEXTURE_2D,0,Tt,at.width,at.height,0,kt,Ct,at.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){re&&_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,Tt,Ut[0].width,Ut[0].height,at.depth);for(let j=0,R=Ut.length;j<R;j++)Et=Ut[j],P.format!==Pi?kt!==null?re?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Et.width,Et.height,at.depth,kt,Et.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Tt,Et.width,Et.height,at.depth,0,Et.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Et.width,Et.height,at.depth,kt,Ct,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,Tt,Et.width,Et.height,at.depth,0,kt,Ct,Et.data)}else{re&&_e&&e.texStorage2D(n.TEXTURE_2D,ee,Tt,Ut[0].width,Ut[0].height);for(let j=0,R=Ut.length;j<R;j++)Et=Ut[j],P.format!==Pi?kt!==null?re?e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Et.width,Et.height,kt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,j,Tt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage2D(n.TEXTURE_2D,j,0,0,Et.width,Et.height,kt,Ct,Et.data):e.texImage2D(n.TEXTURE_2D,j,Tt,Et.width,Et.height,0,kt,Ct,Et.data)}else if(P.isDataArrayTexture)re?(_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ee,Tt,at.width,at.height,at.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,kt,Ct,at.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,at.width,at.height,at.depth,0,kt,Ct,at.data);else if(P.isData3DTexture)re?(_e&&e.texStorage3D(n.TEXTURE_3D,ee,Tt,at.width,at.height,at.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,kt,Ct,at.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,at.width,at.height,at.depth,0,kt,Ct,at.data);else if(P.isFramebufferTexture){if(_e)if(re)e.texStorage2D(n.TEXTURE_2D,ee,Tt,at.width,at.height);else{let j=at.width,R=at.height;for(let lt=0;lt<ee;lt++)e.texImage2D(n.TEXTURE_2D,lt,Tt,j,R,0,kt,Ct,null),j>>=1,R>>=1}}else if(Ut.length>0&&bt){re&&_e&&e.texStorage2D(n.TEXTURE_2D,ee,Tt,Ut[0].width,Ut[0].height);for(let j=0,R=Ut.length;j<R;j++)Et=Ut[j],re?e.texSubImage2D(n.TEXTURE_2D,j,0,0,kt,Ct,Et):e.texImage2D(n.TEXTURE_2D,j,Tt,kt,Ct,Et);P.generateMipmaps=!1}else re?(_e&&e.texStorage2D(n.TEXTURE_2D,ee,Tt,at.width,at.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,kt,Ct,at)):e.texImage2D(n.TEXTURE_2D,0,Tt,kt,Ct,at);E(P,bt)&&v(rt),W.__version=O.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function ft(D,P,J){if(P.image.length!==6)return;let rt=H(D,P),d=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+J);let O=i.get(d);if(d.version!==O.__version||rt===!0){e.activeTexture(n.TEXTURE0+J);let W=Re.getPrimaries(Re.workingColorSpace),$=P.colorSpace===li?null:Re.getPrimaries(P.colorSpace),it=P.colorSpace===li||W===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let tt=P.isCompressedTexture||P.image[0].isCompressedTexture,st=P.image[0]&&P.image[0].isDataTexture,at=[];for(let j=0;j<6;j++)!tt&&!st?at[j]=y(P.image[j],!1,!0,s.maxCubemapSize):at[j]=st?P.image[j].image:P.image[j],at[j]=Z(P,at[j]);let bt=at[0],kt=g(bt)||a,Ct=r.convert(P.format,P.colorSpace),Tt=r.convert(P.type),Et=T(P.internalFormat,Ct,Tt,P.colorSpace),Ut=a&&P.isVideoTexture!==!0,re=O.__version===void 0||rt===!0,_e=w(P,bt,kt);V(n.TEXTURE_CUBE_MAP,P,kt);let ee;if(tt){Ut&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Et,bt.width,bt.height);for(let j=0;j<6;j++){ee=at[j].mipmaps;for(let R=0;R<ee.length;R++){let lt=ee[R];P.format!==Pi?Ct!==null?Ut?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,R,0,0,lt.width,lt.height,Ct,lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,R,Et,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,R,0,0,lt.width,lt.height,Ct,Tt,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,R,Et,lt.width,lt.height,0,Ct,Tt,lt.data)}}}else{ee=P.mipmaps,Ut&&re&&(ee.length>0&&_e++,e.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Et,at[0].width,at[0].height));for(let j=0;j<6;j++)if(st){Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,at[j].width,at[j].height,Ct,Tt,at[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Et,at[j].width,at[j].height,0,Ct,Tt,at[j].data);for(let R=0;R<ee.length;R++){let Mt=ee[R].image[j].image;Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,R+1,0,0,Mt.width,Mt.height,Ct,Tt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,R+1,Et,Mt.width,Mt.height,0,Ct,Tt,Mt.data)}}else{Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct,Tt,at[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Et,Ct,Tt,at[j]);for(let R=0;R<ee.length;R++){let lt=ee[R];Ut?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,R+1,0,0,Ct,Tt,lt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,R+1,Et,Ct,Tt,lt.image[j])}}}E(P,kt)&&v(n.TEXTURE_CUBE_MAP),O.__version=d.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function _t(D,P,J,rt,d,O){let W=r.convert(J.format,J.colorSpace),$=r.convert(J.type),it=T(J.internalFormat,W,$,J.colorSpace);if(!i.get(P).__hasExternalTextures){let st=Math.max(1,P.width>>O),at=Math.max(1,P.height>>O);d===n.TEXTURE_3D||d===n.TEXTURE_2D_ARRAY?e.texImage3D(d,O,it,st,at,P.depth,0,W,$,null):e.texImage2D(d,O,it,st,at,0,W,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),nt(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,d,i.get(J).__webglTexture,0,X(P)):(d===n.TEXTURE_2D||d>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&d<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,d,i.get(J).__webglTexture,O),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(D,P,J){if(n.bindRenderbuffer(n.RENDERBUFFER,D),P.depthBuffer&&!P.stencilBuffer){let rt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(J||nt(P)){let d=P.depthTexture;d&&d.isDepthTexture&&(d.type===Is?rt=n.DEPTH_COMPONENT32F:d.type===Ls&&(rt=n.DEPTH_COMPONENT24));let O=X(P);nt(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O,rt,P.width,P.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,O,rt,P.width,P.height)}else n.renderbufferStorage(n.RENDERBUFFER,rt,P.width,P.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,D)}else if(P.depthBuffer&&P.stencilBuffer){let rt=X(P);J&&nt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,n.DEPTH24_STENCIL8,P.width,P.height):nt(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,n.DEPTH24_STENCIL8,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,D)}else{let rt=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let d=0;d<rt.length;d++){let O=rt[d],W=r.convert(O.format,O.colorSpace),$=r.convert(O.type),it=T(O.internalFormat,W,$,O.colorSpace),tt=X(P);J&&nt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,it,P.width,P.height):nt(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,it,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,it,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),Y(P.depthTexture,0);let rt=i.get(P.depthTexture).__webglTexture,d=X(P);if(P.depthTexture.format===yr)nt(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(P.depthTexture.format===mo)nt(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Lt(D){let P=i.get(D),J=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");vt(P.__webglFramebuffer,D)}else if(J){P.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[rt]),P.__webglDepthbuffer[rt]=n.createRenderbuffer(),Pt(P.__webglDepthbuffer[rt],D,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer=n.createRenderbuffer(),Pt(P.__webglDepthbuffer,D,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(D,P,J){let rt=i.get(D);P!==void 0&&_t(rt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Lt(D)}function ct(D){let P=D.texture,J=i.get(D),rt=i.get(P);D.addEventListener("dispose",k),D.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=P.version,o.memory.textures++);let d=D.isWebGLCubeRenderTarget===!0,O=D.isWebGLMultipleRenderTargets===!0,W=g(D)||a;if(d){J.__webglFramebuffer=[];for(let $=0;$<6;$++)if(a&&P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[$]=[];for(let it=0;it<P.mipmaps.length;it++)J.__webglFramebuffer[$][it]=n.createFramebuffer()}else J.__webglFramebuffer[$]=n.createFramebuffer()}else{if(a&&P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let $=0;$<P.mipmaps.length;$++)J.__webglFramebuffer[$]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(O)if(s.drawBuffers){let $=D.texture;for(let it=0,tt=$.length;it<tt;it++){let st=i.get($[it]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&nt(D)===!1){let $=O?P:[P];J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let it=0;it<$.length;it++){let tt=$[it];J.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[it]);let st=r.convert(tt.format,tt.colorSpace),at=r.convert(tt.type),bt=T(tt.internalFormat,st,at,tt.colorSpace,D.isXRRenderTarget===!0),kt=X(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,bt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,J.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(J.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(d){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),V(n.TEXTURE_CUBE_MAP,P,W);for(let $=0;$<6;$++)if(a&&P.mipmaps&&P.mipmaps.length>0)for(let it=0;it<P.mipmaps.length;it++)_t(J.__webglFramebuffer[$][it],D,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,it);else _t(J.__webglFramebuffer[$],D,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(P,W)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(O){let $=D.texture;for(let it=0,tt=$.length;it<tt;it++){let st=$[it],at=i.get(st);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),V(n.TEXTURE_2D,st,W),_t(J.__webglFramebuffer,D,st,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,0),E(st,W)&&v(n.TEXTURE_2D)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?$=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture($,rt.__webglTexture),V($,P,W),a&&P.mipmaps&&P.mipmaps.length>0)for(let it=0;it<P.mipmaps.length;it++)_t(J.__webglFramebuffer[it],D,P,n.COLOR_ATTACHMENT0,$,it);else _t(J.__webglFramebuffer,D,P,n.COLOR_ATTACHMENT0,$,0);E(P,W)&&v($),e.unbindTexture()}D.depthBuffer&&Lt(D)}function le(D){let P=g(D)||a,J=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let rt=0,d=J.length;rt<d;rt++){let O=J[rt];if(E(O,P)){let W=D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,$=i.get(O).__webglTexture;e.bindTexture(W,$),v(W),e.unbindTexture()}}}function Dt(D){if(a&&D.samples>0&&nt(D)===!1){let P=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],J=D.width,rt=D.height,d=n.COLOR_BUFFER_BIT,O=[],W=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=i.get(D),it=D.isWebGLMultipleRenderTargets===!0;if(it)for(let tt=0;tt<P.length;tt++)e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let tt=0;tt<P.length;tt++){O.push(n.COLOR_ATTACHMENT0+tt),D.depthBuffer&&O.push(W);let st=$.__ignoreDepthValues!==void 0?$.__ignoreDepthValues:!1;if(st===!1&&(D.depthBuffer&&(d|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&(d|=n.STENCIL_BUFFER_BIT)),it&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$.__webglColorRenderbuffer[tt]),st===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[W]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[W])),it){let at=i.get(P[tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,J,rt,0,0,J,rt,d,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let tt=0;tt<P.length;tt++){e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,$.__webglColorRenderbuffer[tt]);let st=i.get(P[tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}}function X(D){return Math.min(s.maxSamples,D.samples)}function nt(D){let P=i.get(D);return a&&D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ht(D){let P=o.render.frame;u.get(D)!==P&&(u.set(D,P),D.update())}function Z(D,P){let J=D.colorSpace,rt=D.format,d=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===Bh||J!==us&&J!==li&&(Re.getTransfer(J)===Ue?a===!1?t.has("EXT_sRGB")===!0&&rt===Pi?(D.format=Bh,D.minFilter=ai,D.generateMipmaps=!1):P=Dl.sRGBToLinear(P):(rt!==Pi||d!==Us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=F,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=Ft,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=nt}function rM(n,t,e){let i=e.isWebGL2;function s(r,o=li){let a,l=Re.getTransfer(o);if(r===Us)return n.UNSIGNED_BYTE;if(r===wp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Sp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===F0)return n.BYTE;if(r===B0)return n.SHORT;if(r===vu)return n.UNSIGNED_SHORT;if(r===Mp)return n.INT;if(r===Ls)return n.UNSIGNED_INT;if(r===Is)return n.FLOAT;if(r===da)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===V0)return n.ALPHA;if(r===Pi)return n.RGBA;if(r===G0)return n.LUMINANCE;if(r===H0)return n.LUMINANCE_ALPHA;if(r===yr)return n.DEPTH_COMPONENT;if(r===mo)return n.DEPTH_STENCIL;if(r===Bh)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===W0)return n.RED;if(r===bp)return n.RED_INTEGER;if(r===q0)return n.RG;if(r===Tp)return n.RG_INTEGER;if(r===Ep)return n.RGBA_INTEGER;if(r===nh||r===ih||r===sh||r===rh)if(l===Ue)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===nh)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ih)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===sh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===rh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===nh)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ih)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===sh)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===rh)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Hd||r===Wd||r===qd||r===Xd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Hd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Wd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===qd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Xd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ap)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===$d||r===Yd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===$d)return l===Ue?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Yd)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===jd||r===Zd||r===Jd||r===Kd||r===Qd||r===tf||r===ef||r===nf||r===sf||r===rf||r===of||r===af||r===lf||r===cf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===jd)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Zd)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Jd)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Kd)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Qd)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===tf)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ef)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===nf)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===sf)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===rf)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===of)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===af)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===lf)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===cf)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===oh||r===hf||r===uf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===oh)return l===Ue?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===hf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===uf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===X0||r===df||r===ff||r===pf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===oh)return a.COMPRESSED_RED_RGTC1_EXT;if(r===df)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ff)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===pf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===xr?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var tu=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qt=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},oM={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(oM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},eu=class extends Os{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null,y=e.getContextAttributes(),g=null,m=null,E=[],v=[],T=new Jt,w=null,A=new _n;A.layers.enable(1),A.viewport=new fn;let M=new _n;M.layers.enable(2),M.viewport=new fn;let k=[A,M],_=new tu;_.layers.enable(1),_.layers.enable(2);let S=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let H=E[V];return H===void 0&&(H=new ca,E[V]=H),H.getTargetRaySpace()},this.getControllerGrip=function(V){let H=E[V];return H===void 0&&(H=new ca,E[V]=H),H.getGripSpace()},this.getHand=function(V){let H=E[V];return H===void 0&&(H=new ca,E[V]=H),H.getHandSpace()};function C(V){let H=v.indexOf(V.inputSource);if(H===-1)return;let et=E[H];et!==void 0&&(et.update(V.inputSource,V.frame,c||o),et.dispatchEvent({type:V.type,data:V.inputSource}))}function N(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let V=0;V<E.length;V++){let H=v[V];H!==null&&(v[V]=null,E[V].disconnect(H))}S=null,b=null,t.setRenderTarget(g),p=null,h=null,f=null,s=null,m=null,z.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let H={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new Kn(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:Us,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let H=null,et=null,ft=null;y.depth&&(ft=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=y.stencil?mo:yr,et=y.stencil?xr:Ls);let _t={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(_t),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),m=new Kn(h.textureWidth,h.textureHeight,{format:Pi,type:Us,depthTexture:new Hl(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Pt=t.properties.get(m);Pt.__ignoreDepthValues=h.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),z.setContext(s),z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(V){for(let H=0;H<V.removed.length;H++){let et=V.removed[H],ft=v.indexOf(et);ft>=0&&(v[ft]=null,E[ft].disconnect(et))}for(let H=0;H<V.added.length;H++){let et=V.added[H],ft=v.indexOf(et);if(ft===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=v.length){v.push(et),ft=Pt;break}else if(v[Pt]===null){v[Pt]=et,ft=Pt;break}if(ft===-1)break}let _t=E[ft];_t&&_t.connect(et)}}let G=new ot,Y=new ot;function F(V,H,et){G.setFromMatrixPosition(H.matrixWorld),Y.setFromMatrixPosition(et.matrixWorld);let ft=G.distanceTo(Y),_t=H.projectionMatrix.elements,Pt=et.projectionMatrix.elements,vt=_t[14]/(_t[10]-1),Lt=_t[14]/(_t[10]+1),Ft=(_t[9]+1)/_t[5],ct=(_t[9]-1)/_t[5],le=(_t[8]-1)/_t[0],Dt=(Pt[8]+1)/Pt[0],X=vt*le,nt=vt*Dt,ht=ft/(-le+Dt),Z=ht*-le;H.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Z),V.translateZ(ht),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let D=vt+ht,P=Lt+ht,J=X-Z,rt=nt+(ft-Z),d=Ft*Lt/P*D,O=ct*Lt/P*D;V.projectionMatrix.makePerspective(J,rt,d,O,D,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function K(V,H){H===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(H.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;_.near=M.near=A.near=V.near,_.far=M.far=A.far=V.far,(S!==_.near||b!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),S=_.near,b=_.far);let H=V.parent,et=_.cameras;K(_,H);for(let ft=0;ft<et.length;ft++)K(et[ft],H);et.length===2?F(_,A,M):_.projectionMatrix.copy(A.projectionMatrix),Q(V,_,H)};function Q(V,H,et){et===null?V.matrix.copy(H.matrixWorld):(V.matrix.copy(et.matrixWorld),V.matrix.invert(),V.matrix.multiply(H.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(H.projectionMatrix),V.projectionMatrixInverse.copy(H.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=fa*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)};let I=null;function L(V,H){if(u=H.getViewerPose(c||o),x=H,u!==null){let et=u.views;p!==null&&(t.setRenderTargetFramebuffer(m,p.framebuffer),t.setRenderTarget(m));let ft=!1;et.length!==_.cameras.length&&(_.cameras.length=0,ft=!0);for(let _t=0;_t<et.length;_t++){let Pt=et[_t],vt=null;if(p!==null)vt=p.getViewport(Pt);else{let Ft=f.getViewSubImage(h,Pt);vt=Ft.viewport,_t===0&&(t.setRenderTargetTextures(m,Ft.colorTexture,h.ignoreDepthValues?void 0:Ft.depthStencilTexture),t.setRenderTarget(m))}let Lt=k[_t];Lt===void 0&&(Lt=new _n,Lt.layers.enable(_t),Lt.viewport=new fn,k[_t]=Lt),Lt.matrix.fromArray(Pt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Pt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(vt.x,vt.y,vt.width,vt.height),_t===0&&(_.matrix.copy(Lt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ft===!0&&_.cameras.push(Lt)}}for(let et=0;et<E.length;et++){let ft=v[et],_t=E[et];ft!==null&&_t!==void 0&&_t.update(ft,H,c||o)}I&&I(V,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),x=null}let z=new Up;z.setAnimationLoop(L),this.setAnimationLoop=function(V){I=V},this.dispose=function(){}}};function aM(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Dp(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,v,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,E,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let E=t.get(m).envMap;if(E&&(g.envMap.value=E,g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*v,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,E){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lM(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,v){let T=v.program;i.uniformBlockBinding(E,T)}function c(E,v){let T=s[E.id];T===void 0&&(x(E),T=u(E),s[E.id]=T,E.addEventListener("dispose",g));let w=v.program;i.updateUBOMapping(E,w);let A=t.render.frame;r[E.id]!==A&&(h(E),r[E.id]=A)}function u(E){let v=f();E.__bindingPointIndex=v;let T=n.createBuffer(),w=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,T),T}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(E){let v=s[E.id],T=E.uniforms,w=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,M=T.length;A<M;A++){let k=Array.isArray(T[A])?T[A]:[T[A]];for(let _=0,S=k.length;_<S;_++){let b=k[_];if(p(b,A,_,w)===!0){let C=b.__offset,N=Array.isArray(b.value)?b.value:[b.value],U=0;for(let G=0;G<N.length;G++){let Y=N[G],F=y(Y);typeof Y=="number"||typeof Y=="boolean"?(b.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,C+U,b.__data)):Y.isMatrix3?(b.__data[0]=Y.elements[0],b.__data[1]=Y.elements[1],b.__data[2]=Y.elements[2],b.__data[3]=0,b.__data[4]=Y.elements[3],b.__data[5]=Y.elements[4],b.__data[6]=Y.elements[5],b.__data[7]=0,b.__data[8]=Y.elements[6],b.__data[9]=Y.elements[7],b.__data[10]=Y.elements[8],b.__data[11]=0):(Y.toArray(b.__data,U),U+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,v,T,w){let A=E.value,M=v+"_"+T;if(w[M]===void 0)return typeof A=="number"||typeof A=="boolean"?w[M]=A:w[M]=A.clone(),!0;{let k=w[M];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return w[M]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function x(E){let v=E.uniforms,T=0,w=16;for(let M=0,k=v.length;M<k;M++){let _=Array.isArray(v[M])?v[M]:[v[M]];for(let S=0,b=_.length;S<b;S++){let C=_[S],N=Array.isArray(C.value)?C.value:[C.value];for(let U=0,G=N.length;U<G;U++){let Y=N[U],F=y(Y),K=T%w;K!==0&&w-K<F.boundary&&(T+=w-K),C.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=T,T+=F.storage}}}let A=T%w;return A>0&&(T+=w-A),E.__size=T,E.__cache={},this}function y(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function g(E){let v=E.target;v.removeEventListener("dispose",g);let T=o.indexOf(v.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ga=class{constructor(t={}){let{canvas:e=xx(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=o;let p=new Uint32Array(4),x=new Int32Array(4),y=null,g=null,m=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this._useLegacyLights=!1,this.toneMapping=Ds,this.toneMappingExposure=1;let v=this,T=!1,w=0,A=0,M=null,k=-1,_=null,S=new fn,b=new fn,C=null,N=new Ot(0),U=0,G=e.width,Y=e.height,F=1,K=null,Q=null,I=new fn(0,0,G,Y),L=new fn(0,0,G,Y),z=!1,V=new ma,H=!1,et=!1,ft=null,_t=new ye,Pt=new Jt,vt=new ot,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ft(){return M===null?F:1}let ct=i;function le(B,dt){for(let xt=0;xt<B.length;xt++){let yt=B[xt],mt=e.getContext(yt,dt);if(mt!==null)return mt}return null}try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",R,!1),e.addEventListener("webglcontextcreationerror",lt,!1),ct===null){let dt=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&dt.shift(),ct=le(dt,B),ct===null)throw le(dt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ct instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ct.getShaderPrecisionFormat===void 0&&(ct.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let Dt,X,nt,ht,Z,D,P,J,rt,d,O,W,$,it,tt,st,at,bt,kt,Ct,Tt,Et,Ut,re;function _e(){Dt=new A1(ct),X=new M1(ct,Dt,t),Dt.init(X),Et=new rM(ct,Dt,X),nt=new iM(ct,Dt,X),ht=new P1(ct),Z=new q_,D=new sM(ct,Dt,nt,Z,X,Et,ht),P=new S1(v),J=new E1(v),rt=new zx(ct,X),Ut=new v1(ct,Dt,rt,X),d=new C1(ct,rt,ht,Ut),O=new D1(ct,d,rt,ht),kt=new k1(ct,X,D),st=new w1(Z),W=new W_(v,P,J,Dt,X,Ut,st),$=new aM(v,Z),it=new $_,tt=new Q_(Dt,X),bt=new y1(v,P,J,nt,O,h,l),at=new nM(v,O,X),re=new lM(ct,ht,X,nt),Ct=new _1(ct,Dt,ht,X),Tt=new R1(ct,Dt,ht,X),ht.programs=W.programs,v.capabilities=X,v.extensions=Dt,v.properties=Z,v.renderLists=it,v.shadowMap=at,v.state=nt,v.info=ht}_e();let ee=new eu(v,ct);this.xr=ee,this.getContext=function(){return ct},this.getContextAttributes=function(){return ct.getContextAttributes()},this.forceContextLoss=function(){let B=Dt.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Dt.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(B){B!==void 0&&(F=B,this.setSize(G,Y,!1))},this.getSize=function(B){return B.set(G,Y)},this.setSize=function(B,dt,xt=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=B,Y=dt,e.width=Math.floor(B*F),e.height=Math.floor(dt*F),xt===!0&&(e.style.width=B+"px",e.style.height=dt+"px"),this.setViewport(0,0,B,dt)},this.getDrawingBufferSize=function(B){return B.set(G*F,Y*F).floor()},this.setDrawingBufferSize=function(B,dt,xt){G=B,Y=dt,F=xt,e.width=Math.floor(B*xt),e.height=Math.floor(dt*xt),this.setViewport(0,0,B,dt)},this.getCurrentViewport=function(B){return B.copy(S)},this.getViewport=function(B){return B.copy(I)},this.setViewport=function(B,dt,xt,yt){B.isVector4?I.set(B.x,B.y,B.z,B.w):I.set(B,dt,xt,yt),nt.viewport(S.copy(I).multiplyScalar(F).floor())},this.getScissor=function(B){return B.copy(L)},this.setScissor=function(B,dt,xt,yt){B.isVector4?L.set(B.x,B.y,B.z,B.w):L.set(B,dt,xt,yt),nt.scissor(b.copy(L).multiplyScalar(F).floor())},this.getScissorTest=function(){return z},this.setScissorTest=function(B){nt.setScissorTest(z=B)},this.setOpaqueSort=function(B){K=B},this.setTransparentSort=function(B){Q=B},this.getClearColor=function(B){return B.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(B=!0,dt=!0,xt=!0){let yt=0;if(B){let mt=!1;if(M!==null){let Nt=M.texture.format;mt=Nt===Ep||Nt===Tp||Nt===bp}if(mt){let Nt=M.texture.type,$t=Nt===Us||Nt===Ls||Nt===vu||Nt===xr||Nt===wp||Nt===Sp,Kt=bt.getClearColor(),oe=bt.getClearAlpha(),pe=Kt.r,he=Kt.g,ue=Kt.b;$t?(p[0]=pe,p[1]=he,p[2]=ue,p[3]=oe,ct.clearBufferuiv(ct.COLOR,0,p)):(x[0]=pe,x[1]=he,x[2]=ue,x[3]=oe,ct.clearBufferiv(ct.COLOR,0,x))}else yt|=ct.COLOR_BUFFER_BIT}dt&&(yt|=ct.DEPTH_BUFFER_BIT),xt&&(yt|=ct.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct.clear(yt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",R,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),it.dispose(),tt.dispose(),Z.dispose(),P.dispose(),J.dispose(),O.dispose(),Ut.dispose(),re.dispose(),W.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",vn),ee.removeEventListener("sessionend",Ae),ft&&(ft.dispose(),ft=null),nn.stop()};function j(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let B=ht.autoReset,dt=at.enabled,xt=at.autoUpdate,yt=at.needsUpdate,mt=at.type;_e(),ht.autoReset=B,at.enabled=dt,at.autoUpdate=xt,at.needsUpdate=yt,at.type=mt}function lt(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Mt(B){let dt=B.target;dt.removeEventListener("dispose",Mt),wt(dt)}function wt(B){Rt(B),Z.remove(B)}function Rt(B){let dt=Z.get(B).programs;dt!==void 0&&(dt.forEach(function(xt){W.releaseProgram(xt)}),B.isShaderMaterial&&W.releaseShaderCache(B))}this.renderBufferDirect=function(B,dt,xt,yt,mt,Nt){dt===null&&(dt=Lt);let $t=mt.isMesh&&mt.matrixWorld.determinant()<0,Kt=Xt(B,dt,xt,yt,mt);nt.setMaterial(yt,$t);let oe=xt.index,pe=1;if(yt.wireframe===!0){if(oe=d.getWireframeAttribute(xt),oe===void 0)return;pe=2}let he=xt.drawRange,ue=xt.attributes.position,We=he.start*pe,jn=(he.start+he.count)*pe;Nt!==null&&(We=Math.max(We,Nt.start*pe),jn=Math.min(jn,(Nt.start+Nt.count)*pe)),oe!==null?(We=Math.max(We,0),jn=Math.min(jn,oe.count)):ue!=null&&(We=Math.max(We,0),jn=Math.min(jn,ue.count));let hn=jn-We;if(hn<0||hn===1/0)return;Ut.setup(mt,yt,Kt,xt,oe);let ns,Fe=Ct;if(oe!==null&&(ns=rt.get(oe),Fe=Tt,Fe.setIndex(ns)),mt.isMesh)yt.wireframe===!0?(nt.setLineWidth(yt.wireframeLinewidth*Ft()),Fe.setMode(ct.LINES)):Fe.setMode(ct.TRIANGLES);else if(mt.isLine){let me=yt.linewidth;me===void 0&&(me=1),nt.setLineWidth(me*Ft()),mt.isLineSegments?Fe.setMode(ct.LINES):mt.isLineLoop?Fe.setMode(ct.LINE_LOOP):Fe.setMode(ct.LINE_STRIP)}else mt.isPoints?Fe.setMode(ct.POINTS):mt.isSprite&&Fe.setMode(ct.TRIANGLES);if(mt.isBatchedMesh)Fe.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else if(mt.isInstancedMesh)Fe.renderInstances(We,hn,mt.count);else if(xt.isInstancedBufferGeometry){let me=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,Jc=Math.min(xt.instanceCount,me);Fe.renderInstances(We,hn,Jc)}else Fe.render(We,hn)};function Bt(B,dt,xt){B.transparent===!0&&B.side===Pe&&B.forceSinglePass===!1?(B.side=Cn,B.needsUpdate=!0,Fr(B,dt,xt),B.side=Ns,B.needsUpdate=!0,Fr(B,dt,xt),B.side=Pe):Fr(B,dt,xt)}this.compile=function(B,dt,xt=null){xt===null&&(xt=B),g=tt.get(xt),g.init(),E.push(g),xt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(dt.layers)&&(g.pushLight(mt),mt.castShadow&&g.pushShadow(mt))}),B!==xt&&B.traverseVisible(function(mt){mt.isLight&&mt.layers.test(dt.layers)&&(g.pushLight(mt),mt.castShadow&&g.pushShadow(mt))}),g.setupLights(v._useLegacyLights);let yt=new Set;return B.traverse(function(mt){let Nt=mt.material;if(Nt)if(Array.isArray(Nt))for(let $t=0;$t<Nt.length;$t++){let Kt=Nt[$t];Bt(Kt,xt,mt),yt.add(Kt)}else Bt(Nt,xt,mt),yt.add(Nt)}),E.pop(),g=null,yt},this.compileAsync=function(B,dt,xt=null){let yt=this.compile(B,dt,xt);return new Promise(mt=>{function Nt(){if(yt.forEach(function($t){Z.get($t).currentProgram.isReady()&&yt.delete($t)}),yt.size===0){mt(B);return}setTimeout(Nt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Me=null;function Ie(B){Me&&Me(B)}function vn(){nn.stop()}function Ae(){nn.start()}let nn=new Up;nn.setAnimationLoop(Ie),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(B){Me=B,ee.setAnimationLoop(B),B===null?nn.stop():nn.start()},ee.addEventListener("sessionstart",vn),ee.addEventListener("sessionend",Ae),this.render=function(B,dt){if(dt!==void 0&&dt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(dt),dt=ee.getCamera()),B.isScene===!0&&B.onBeforeRender(v,B,dt,M),g=tt.get(B,E.length),g.init(),E.push(g),_t.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),V.setFromProjectionMatrix(_t),et=this.localClippingEnabled,H=st.init(this.clippingPlanes,et),y=it.get(B,m.length),y.init(),m.push(y),$n(B,dt,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(K,Q),this.info.render.frame++,H===!0&&st.beginShadows();let xt=g.state.shadowsArray;if(at.render(xt,B,dt),H===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset(),bt.render(y,B),g.setupLights(v._useLegacyLights),dt.isArrayCamera){let yt=dt.cameras;for(let mt=0,Nt=yt.length;mt<Nt;mt++){let $t=yt[mt];Yo(y,B,$t,$t.viewport)}}else Yo(y,B,dt);M!==null&&(D.updateMultisampleRenderTarget(M),D.updateRenderTargetMipmap(M)),B.isScene===!0&&B.onAfterRender(v,B,dt),Ut.resetDefaultState(),k=-1,_=null,E.pop(),E.length>0?g=E[E.length-1]:g=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function $n(B,dt,xt,yt){if(B.visible===!1)return;if(B.layers.test(dt.layers)){if(B.isGroup)xt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(dt);else if(B.isLight)g.pushLight(B),B.castShadow&&g.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||V.intersectsSprite(B)){yt&&vt.setFromMatrixPosition(B.matrixWorld).applyMatrix4(_t);let $t=O.update(B),Kt=B.material;Kt.visible&&y.push(B,$t,Kt,xt,vt.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||V.intersectsObject(B))){let $t=O.update(B),Kt=B.material;if(yt&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),vt.copy(B.boundingSphere.center)):($t.boundingSphere===null&&$t.computeBoundingSphere(),vt.copy($t.boundingSphere.center)),vt.applyMatrix4(B.matrixWorld).applyMatrix4(_t)),Array.isArray(Kt)){let oe=$t.groups;for(let pe=0,he=oe.length;pe<he;pe++){let ue=oe[pe],We=Kt[ue.materialIndex];We&&We.visible&&y.push(B,$t,We,xt,vt.z,ue)}}else Kt.visible&&y.push(B,$t,Kt,xt,vt.z,null)}}let Nt=B.children;for(let $t=0,Kt=Nt.length;$t<Kt;$t++)$n(Nt[$t],dt,xt,yt)}function Yo(B,dt,xt,yt){let mt=B.opaque,Nt=B.transmissive,$t=B.transparent;g.setupLightsView(xt),H===!0&&st.setGlobalState(v.clippingPlanes,xt),Nt.length>0&&Xa(mt,Nt,dt,xt),yt&&nt.viewport(S.copy(yt)),mt.length>0&&zr(mt,dt,xt),Nt.length>0&&zr(Nt,dt,xt),$t.length>0&&zr($t,dt,xt),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Xa(B,dt,xt,yt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;let Nt=X.isWebGL2;ft===null&&(ft=new Kn(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")?da:Us,minFilter:ua,samples:Nt?4:0})),v.getDrawingBufferSize(Pt),Nt?ft.setSize(Pt.x,Pt.y):ft.setSize(Il(Pt.x),Il(Pt.y));let $t=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(N),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let Kt=v.toneMapping;v.toneMapping=Ds,zr(B,xt,yt),D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft);let oe=!1;for(let pe=0,he=dt.length;pe<he;pe++){let ue=dt[pe],We=ue.object,jn=ue.geometry,hn=ue.material,ns=ue.group;if(hn.side===Pe&&We.layers.test(yt.layers)){let Fe=hn.side;hn.side=Cn,hn.needsUpdate=!0,$a(We,xt,yt,jn,hn,ns),hn.side=Fe,hn.needsUpdate=!0,oe=!0}}oe===!0&&(D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft)),v.setRenderTarget($t),v.setClearColor(N,U),v.toneMapping=Kt}function zr(B,dt,xt){let yt=dt.isScene===!0?dt.overrideMaterial:null;for(let mt=0,Nt=B.length;mt<Nt;mt++){let $t=B[mt],Kt=$t.object,oe=$t.geometry,pe=yt===null?$t.material:yt,he=$t.group;Kt.layers.test(xt.layers)&&$a(Kt,dt,xt,oe,pe,he)}}function $a(B,dt,xt,yt,mt,Nt){B.onBeforeRender(v,dt,xt,yt,mt,Nt),B.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),mt.onBeforeRender(v,dt,xt,yt,B,Nt),mt.transparent===!0&&mt.side===Pe&&mt.forceSinglePass===!1?(mt.side=Cn,mt.needsUpdate=!0,v.renderBufferDirect(xt,dt,yt,mt,B,Nt),mt.side=Ns,mt.needsUpdate=!0,v.renderBufferDirect(xt,dt,yt,mt,B,Nt),mt.side=Pe):v.renderBufferDirect(xt,dt,yt,mt,B,Nt),B.onAfterRender(v,dt,xt,yt,mt,Nt)}function Fr(B,dt,xt){dt.isScene!==!0&&(dt=Lt);let yt=Z.get(B),mt=g.state.lights,Nt=g.state.shadowsArray,$t=mt.state.version,Kt=W.getParameters(B,mt.state,Nt,dt,xt),oe=W.getProgramCacheKey(Kt),pe=yt.programs;yt.environment=B.isMeshStandardMaterial?dt.environment:null,yt.fog=dt.fog,yt.envMap=(B.isMeshStandardMaterial?J:P).get(B.envMap||yt.environment),pe===void 0&&(B.addEventListener("dispose",Mt),pe=new Map,yt.programs=pe);let he=pe.get(oe);if(he!==void 0){if(yt.currentProgram===he&&yt.lightsStateVersion===$t)return jo(B,Kt),he}else Kt.uniforms=W.getUniforms(B),B.onBuild(xt,Kt,v),B.onBeforeCompile(Kt,v),he=W.acquireProgram(Kt,oe),pe.set(oe,he),yt.uniforms=Kt.uniforms;let ue=yt.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(ue.clippingPlanes=st.uniform),jo(B,Kt),yt.needsLights=t0(B),yt.lightsStateVersion=$t,yt.needsLights&&(ue.ambientLightColor.value=mt.state.ambient,ue.lightProbe.value=mt.state.probe,ue.directionalLights.value=mt.state.directional,ue.directionalLightShadows.value=mt.state.directionalShadow,ue.spotLights.value=mt.state.spot,ue.spotLightShadows.value=mt.state.spotShadow,ue.rectAreaLights.value=mt.state.rectArea,ue.ltc_1.value=mt.state.rectAreaLTC1,ue.ltc_2.value=mt.state.rectAreaLTC2,ue.pointLights.value=mt.state.point,ue.pointLightShadows.value=mt.state.pointShadow,ue.hemisphereLights.value=mt.state.hemi,ue.directionalShadowMap.value=mt.state.directionalShadowMap,ue.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,ue.spotShadowMap.value=mt.state.spotShadowMap,ue.spotLightMatrix.value=mt.state.spotLightMatrix,ue.spotLightMap.value=mt.state.spotLightMap,ue.pointShadowMap.value=mt.state.pointShadowMap,ue.pointShadowMatrix.value=mt.state.pointShadowMatrix),yt.currentProgram=he,yt.uniformsList=null,he}function Ya(B){if(B.uniformsList===null){let dt=B.currentProgram.getUniforms();B.uniformsList=uo.seqWithValue(dt.seq,B.uniforms)}return B.uniformsList}function jo(B,dt){let xt=Z.get(B);xt.outputColorSpace=dt.outputColorSpace,xt.batching=dt.batching,xt.instancing=dt.instancing,xt.instancingColor=dt.instancingColor,xt.skinning=dt.skinning,xt.morphTargets=dt.morphTargets,xt.morphNormals=dt.morphNormals,xt.morphColors=dt.morphColors,xt.morphTargetsCount=dt.morphTargetsCount,xt.numClippingPlanes=dt.numClippingPlanes,xt.numIntersection=dt.numClipIntersection,xt.vertexAlphas=dt.vertexAlphas,xt.vertexTangents=dt.vertexTangents,xt.toneMapping=dt.toneMapping}function Xt(B,dt,xt,yt,mt){dt.isScene!==!0&&(dt=Lt),D.resetTextureUnits();let Nt=dt.fog,$t=yt.isMeshStandardMaterial?dt.environment:null,Kt=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:us,oe=(yt.isMeshStandardMaterial?J:P).get(yt.envMap||$t),pe=yt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,he=!!xt.attributes.tangent&&(!!yt.normalMap||yt.anisotropy>0),ue=!!xt.morphAttributes.position,We=!!xt.morphAttributes.normal,jn=!!xt.morphAttributes.color,hn=Ds;yt.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(hn=v.toneMapping);let ns=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,Fe=ns!==void 0?ns.length:0,me=Z.get(yt),Jc=g.state.lights;if(H===!0&&(et===!0||B!==_)){let ri=B===_&&yt.id===k;st.setState(yt,B,ri)}let Ve=!1;yt.version===me.__version?(me.needsLights&&me.lightsStateVersion!==Jc.state.version||me.outputColorSpace!==Kt||mt.isBatchedMesh&&me.batching===!1||!mt.isBatchedMesh&&me.batching===!0||mt.isInstancedMesh&&me.instancing===!1||!mt.isInstancedMesh&&me.instancing===!0||mt.isSkinnedMesh&&me.skinning===!1||!mt.isSkinnedMesh&&me.skinning===!0||mt.isInstancedMesh&&me.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&me.instancingColor===!1&&mt.instanceColor!==null||me.envMap!==oe||yt.fog===!0&&me.fog!==Nt||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==st.numPlanes||me.numIntersection!==st.numIntersection)||me.vertexAlphas!==pe||me.vertexTangents!==he||me.morphTargets!==ue||me.morphNormals!==We||me.morphColors!==jn||me.toneMapping!==hn||X.isWebGL2===!0&&me.morphTargetsCount!==Fe)&&(Ve=!0):(Ve=!0,me.__version=yt.version);let ar=me.currentProgram;Ve===!0&&(ar=Fr(yt,dt,mt));let Ud=!1,Zo=!1,Kc=!1,Tn=ar.getUniforms(),lr=me.uniforms;if(nt.useProgram(ar.program)&&(Ud=!0,Zo=!0,Kc=!0),yt.id!==k&&(k=yt.id,Zo=!0),Ud||_!==B){Tn.setValue(ct,"projectionMatrix",B.projectionMatrix),Tn.setValue(ct,"viewMatrix",B.matrixWorldInverse);let ri=Tn.map.cameraPosition;ri!==void 0&&ri.setValue(ct,vt.setFromMatrixPosition(B.matrixWorld)),X.logarithmicDepthBuffer&&Tn.setValue(ct,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(yt.isMeshPhongMaterial||yt.isMeshToonMaterial||yt.isMeshLambertMaterial||yt.isMeshBasicMaterial||yt.isMeshStandardMaterial||yt.isShaderMaterial)&&Tn.setValue(ct,"isOrthographic",B.isOrthographicCamera===!0),_!==B&&(_=B,Zo=!0,Kc=!0)}if(mt.isSkinnedMesh){Tn.setOptional(ct,mt,"bindMatrix"),Tn.setOptional(ct,mt,"bindMatrixInverse");let ri=mt.skeleton;ri&&(X.floatVertexTextures?(ri.boneTexture===null&&ri.computeBoneTexture(),Tn.setValue(ct,"boneTexture",ri.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}mt.isBatchedMesh&&(Tn.setOptional(ct,mt,"batchingTexture"),Tn.setValue(ct,"batchingTexture",mt._matricesTexture,D));let Qc=xt.morphAttributes;if((Qc.position!==void 0||Qc.normal!==void 0||Qc.color!==void 0&&X.isWebGL2===!0)&&kt.update(mt,xt,ar),(Zo||me.receiveShadow!==mt.receiveShadow)&&(me.receiveShadow=mt.receiveShadow,Tn.setValue(ct,"receiveShadow",mt.receiveShadow)),yt.isMeshGouraudMaterial&&yt.envMap!==null&&(lr.envMap.value=oe,lr.flipEnvMap.value=oe.isCubeTexture&&oe.isRenderTargetTexture===!1?-1:1),Zo&&(Tn.setValue(ct,"toneMappingExposure",v.toneMappingExposure),me.needsLights&&Yn(lr,Kc),Nt&&yt.fog===!0&&$.refreshFogUniforms(lr,Nt),$.refreshMaterialUniforms(lr,yt,F,Y,ft),uo.upload(ct,Ya(me),lr,D)),yt.isShaderMaterial&&yt.uniformsNeedUpdate===!0&&(uo.upload(ct,Ya(me),lr,D),yt.uniformsNeedUpdate=!1),yt.isSpriteMaterial&&Tn.setValue(ct,"center",mt.center),Tn.setValue(ct,"modelViewMatrix",mt.modelViewMatrix),Tn.setValue(ct,"normalMatrix",mt.normalMatrix),Tn.setValue(ct,"modelMatrix",mt.matrixWorld),yt.isShaderMaterial||yt.isRawShaderMaterial){let ri=yt.uniformsGroups;for(let th=0,e0=ri.length;th<e0;th++)if(X.isWebGL2){let Nd=ri[th];re.update(Nd,ar),re.bind(Nd,ar)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ar}function Yn(B,dt){B.ambientLightColor.needsUpdate=dt,B.lightProbe.needsUpdate=dt,B.directionalLights.needsUpdate=dt,B.directionalLightShadows.needsUpdate=dt,B.pointLights.needsUpdate=dt,B.pointLightShadows.needsUpdate=dt,B.spotLights.needsUpdate=dt,B.spotLightShadows.needsUpdate=dt,B.rectAreaLights.needsUpdate=dt,B.hemisphereLights.needsUpdate=dt}function t0(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(B,dt,xt){Z.get(B.texture).__webglTexture=dt,Z.get(B.depthTexture).__webglTexture=xt;let yt=Z.get(B);yt.__hasExternalTextures=!0,yt.__hasExternalTextures&&(yt.__autoAllocateDepthBuffer=xt===void 0,yt.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),yt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(B,dt){let xt=Z.get(B);xt.__webglFramebuffer=dt,xt.__useDefaultFramebuffer=dt===void 0},this.setRenderTarget=function(B,dt=0,xt=0){M=B,w=dt,A=xt;let yt=!0,mt=null,Nt=!1,$t=!1;if(B){let oe=Z.get(B);oe.__useDefaultFramebuffer!==void 0?(nt.bindFramebuffer(ct.FRAMEBUFFER,null),yt=!1):oe.__webglFramebuffer===void 0?D.setupRenderTarget(B):oe.__hasExternalTextures&&D.rebindTextures(B,Z.get(B.texture).__webglTexture,Z.get(B.depthTexture).__webglTexture);let pe=B.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&($t=!0);let he=Z.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(he[dt])?mt=he[dt][xt]:mt=he[dt],Nt=!0):X.isWebGL2&&B.samples>0&&D.useMultisampledRTT(B)===!1?mt=Z.get(B).__webglMultisampledFramebuffer:Array.isArray(he)?mt=he[xt]:mt=he,S.copy(B.viewport),b.copy(B.scissor),C=B.scissorTest}else S.copy(I).multiplyScalar(F).floor(),b.copy(L).multiplyScalar(F).floor(),C=z;if(nt.bindFramebuffer(ct.FRAMEBUFFER,mt)&&X.drawBuffers&&yt&&nt.drawBuffers(B,mt),nt.viewport(S),nt.scissor(b),nt.setScissorTest(C),Nt){let oe=Z.get(B.texture);ct.framebufferTexture2D(ct.FRAMEBUFFER,ct.COLOR_ATTACHMENT0,ct.TEXTURE_CUBE_MAP_POSITIVE_X+dt,oe.__webglTexture,xt)}else if($t){let oe=Z.get(B.texture),pe=dt||0;ct.framebufferTextureLayer(ct.FRAMEBUFFER,ct.COLOR_ATTACHMENT0,oe.__webglTexture,xt||0,pe)}k=-1},this.readRenderTargetPixels=function(B,dt,xt,yt,mt,Nt,$t){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Z.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&$t!==void 0&&(Kt=Kt[$t]),Kt){nt.bindFramebuffer(ct.FRAMEBUFFER,Kt);try{let oe=B.texture,pe=oe.format,he=oe.type;if(pe!==Pi&&Et.convert(pe)!==ct.getParameter(ct.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ue=he===da&&(Dt.has("EXT_color_buffer_half_float")||X.isWebGL2&&Dt.has("EXT_color_buffer_float"));if(he!==Us&&Et.convert(he)!==ct.getParameter(ct.IMPLEMENTATION_COLOR_READ_TYPE)&&!(he===Is&&(X.isWebGL2||Dt.has("OES_texture_float")||Dt.has("WEBGL_color_buffer_float")))&&!ue){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}dt>=0&&dt<=B.width-yt&&xt>=0&&xt<=B.height-mt&&ct.readPixels(dt,xt,yt,mt,Et.convert(pe),Et.convert(he),Nt)}finally{let oe=M!==null?Z.get(M).__webglFramebuffer:null;nt.bindFramebuffer(ct.FRAMEBUFFER,oe)}}},this.copyFramebufferToTexture=function(B,dt,xt=0){let yt=Math.pow(2,-xt),mt=Math.floor(dt.image.width*yt),Nt=Math.floor(dt.image.height*yt);D.setTexture2D(dt,0),ct.copyTexSubImage2D(ct.TEXTURE_2D,xt,0,0,B.x,B.y,mt,Nt),nt.unbindTexture()},this.copyTextureToTexture=function(B,dt,xt,yt=0){let mt=dt.image.width,Nt=dt.image.height,$t=Et.convert(xt.format),Kt=Et.convert(xt.type);D.setTexture2D(xt,0),ct.pixelStorei(ct.UNPACK_FLIP_Y_WEBGL,xt.flipY),ct.pixelStorei(ct.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xt.premultiplyAlpha),ct.pixelStorei(ct.UNPACK_ALIGNMENT,xt.unpackAlignment),dt.isDataTexture?ct.texSubImage2D(ct.TEXTURE_2D,yt,B.x,B.y,mt,Nt,$t,Kt,dt.image.data):dt.isCompressedTexture?ct.compressedTexSubImage2D(ct.TEXTURE_2D,yt,B.x,B.y,dt.mipmaps[0].width,dt.mipmaps[0].height,$t,dt.mipmaps[0].data):ct.texSubImage2D(ct.TEXTURE_2D,yt,B.x,B.y,$t,Kt,dt.image),yt===0&&xt.generateMipmaps&&ct.generateMipmap(ct.TEXTURE_2D),nt.unbindTexture()},this.copyTextureToTexture3D=function(B,dt,xt,yt,mt=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Nt=B.max.x-B.min.x+1,$t=B.max.y-B.min.y+1,Kt=B.max.z-B.min.z+1,oe=Et.convert(yt.format),pe=Et.convert(yt.type),he;if(yt.isData3DTexture)D.setTexture3D(yt,0),he=ct.TEXTURE_3D;else if(yt.isDataArrayTexture||yt.isCompressedArrayTexture)D.setTexture2DArray(yt,0),he=ct.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ct.pixelStorei(ct.UNPACK_FLIP_Y_WEBGL,yt.flipY),ct.pixelStorei(ct.UNPACK_PREMULTIPLY_ALPHA_WEBGL,yt.premultiplyAlpha),ct.pixelStorei(ct.UNPACK_ALIGNMENT,yt.unpackAlignment);let ue=ct.getParameter(ct.UNPACK_ROW_LENGTH),We=ct.getParameter(ct.UNPACK_IMAGE_HEIGHT),jn=ct.getParameter(ct.UNPACK_SKIP_PIXELS),hn=ct.getParameter(ct.UNPACK_SKIP_ROWS),ns=ct.getParameter(ct.UNPACK_SKIP_IMAGES),Fe=xt.isCompressedTexture?xt.mipmaps[mt]:xt.image;ct.pixelStorei(ct.UNPACK_ROW_LENGTH,Fe.width),ct.pixelStorei(ct.UNPACK_IMAGE_HEIGHT,Fe.height),ct.pixelStorei(ct.UNPACK_SKIP_PIXELS,B.min.x),ct.pixelStorei(ct.UNPACK_SKIP_ROWS,B.min.y),ct.pixelStorei(ct.UNPACK_SKIP_IMAGES,B.min.z),xt.isDataTexture||xt.isData3DTexture?ct.texSubImage3D(he,mt,dt.x,dt.y,dt.z,Nt,$t,Kt,oe,pe,Fe.data):xt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ct.compressedTexSubImage3D(he,mt,dt.x,dt.y,dt.z,Nt,$t,Kt,oe,Fe.data)):ct.texSubImage3D(he,mt,dt.x,dt.y,dt.z,Nt,$t,Kt,oe,pe,Fe),ct.pixelStorei(ct.UNPACK_ROW_LENGTH,ue),ct.pixelStorei(ct.UNPACK_IMAGE_HEIGHT,We),ct.pixelStorei(ct.UNPACK_SKIP_PIXELS,jn),ct.pixelStorei(ct.UNPACK_SKIP_ROWS,hn),ct.pixelStorei(ct.UNPACK_SKIP_IMAGES,ns),mt===0&&yt.generateMipmaps&&ct.generateMipmap(he),nt.unbindTexture()},this.initTexture=function(B){B.isCubeTexture?D.setTextureCube(B,0):B.isData3DTexture?D.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?D.setTexture2DArray(B,0):D.setTexture2D(B,0),nt.unbindTexture()},this.resetState=function(){w=0,A=0,M=null,nt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===_u?"display-p3":"srgb",e.unpackColorSpace=Re.workingColorSpace===ic?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===sn?vr:Cp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===vr?sn:us}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},nu=class extends ga{};nu.prototype.isWebGL1Renderer=!0;var Wl=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vo=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},iu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new ot,ql=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Bi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),i=Ce(i,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xa=class extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},no,ea=new ot,io=new ot,so=new ot,ro=new Jt,na=new Jt,Vp=new ye,xl=new ot,ia=new ot,yl=new ot,sp=new Jt,Ph=new Jt,rp=new Jt,Xl=class extends Te{constructor(t=new xa){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new Ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new iu(e,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new ql(i,3,0,!1)),no.setAttribute("uv",new ql(i,2,3,!1))}this.geometry=no,this.material=t,this.center=new Jt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),Vp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;vl(xl.set(-.5,-.5,0),so,o,io,s,r),vl(ia.set(.5,-.5,0),so,o,io,s,r),vl(yl.set(.5,.5,0),so,o,io,s,r),sp.set(0,0),Ph.set(1,0),rp.set(1,1);let a=t.ray.intersectTriangle(xl,ia,yl,!1,ea);if(a===null&&(vl(ia.set(-.5,.5,0),so,o,io,s,r),Ph.set(0,1),a=t.ray.intersectTriangle(xl,yl,ia,!1,ea),a===null))return;let l=t.ray.origin.distanceTo(ea);l<t.near||l>t.far||e.push({distance:l,point:ea.clone(),uv:gr.getInterpolation(ea,xl,ia,yl,sp,Ph,rp,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function vl(n,t,e,i,s,r){ro.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(na.x=r*ro.x-s*ro.y,na.y=s*ro.x+r*ro.y):na.copy(ro),n.copy(t),n.x+=na.x,n.y+=na.y,n.applyMatrix4(Vp)}var zs=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oo=new ye,op=new ye,_l=[],ap=new Li,cM=new ye,sa=new Yt,ra=new ds,ke=class extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,oo),ap.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(ap)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,oo),ra.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(i),t.ray.intersectsSphere(ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),op.multiplyMatrices(i,oo),sa.matrixWorld=op,sa.raycast(t,_l);for(let o=0,a=_l.length;o<a;o++){let l=_l[o];l.instanceId=r,l.object=this,e.push(l)}_l.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ya=class extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lp=new ot,cp=new ot,hp=new ye,Lh=new go,Ml=new ds,su=class extends Te{constructor(t=new Ne,e=new ya){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)lp.fromBufferAttribute(e,s-1),cp.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=lp.distanceTo(cp);t.setAttribute("lineDistance",new ve(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,t.ray.intersectsSphere(Ml)===!1)return;hp.copy(s).invert(),Lh.copy(t.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new ot,u=new ot,f=new ot,h=new ot,p=this.isLineSegments?2:1,x=i.index,g=i.attributes.position;if(x!==null){let m=Math.max(0,o.start),E=Math.min(x.count,o.start+o.count);for(let v=m,T=E-1;v<T;v+=p){let w=x.getX(v),A=x.getX(v+1);if(c.fromBufferAttribute(g,w),u.fromBufferAttribute(g,A),Lh.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);let k=t.ray.origin.distanceTo(h);k<t.near||k>t.far||e.push({distance:k,point:f.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),E=Math.min(g.count,o.start+o.count);for(let v=m,T=E-1;v<T;v+=p){if(c.fromBufferAttribute(g,v),u.fromBufferAttribute(g,v+1),Lh.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(h);A<t.near||A>t.far||e.push({distance:A,point:f.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},up=new ot,dp=new ot,$l=class extends su{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)up.fromBufferAttribute(e,s),dp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+up.distanceTo(dp);t.setAttribute("lineDistance",new ve(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var va=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fp=new ye,ru=new go,wl=new ds,Sl=new ot,Yl=class extends Te{constructor(t=new Ne,e=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;fp.copy(s).invert(),ru.copy(t.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=h,y=p;x<y;x++){let g=c.getX(x);Sl.fromBufferAttribute(f,g),pp(Sl,g,l,s,t,e,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,y=p;x<y;x++)Sl.fromBufferAttribute(f,x),pp(Sl,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pp(n,t,e,i,s,r,o){let a=ru.distanceSqToPoint(n);if(a<e){let l=new ot;ru.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var jl=class extends ci{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class n extends Ne{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ot,u=new Jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let p=i+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fs=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],x=0,y=[],g=i/2,m=0;E(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(p,2));function E(){let T=new ot,w=new ot,A=0,M=(e-t)/i;for(let k=0;k<=r;k++){let _=[],S=k/r,b=S*(e-t)+t;for(let C=0;C<=s;C++){let N=C/s,U=N*l+a,G=Math.sin(U),Y=Math.cos(U);w.x=b*G,w.y=-S*i+g,w.z=b*Y,f.push(w.x,w.y,w.z),T.set(G,M,Y).normalize(),h.push(T.x,T.y,T.z),p.push(N,1-S),_.push(x++)}y.push(_)}for(let k=0;k<s;k++)for(let _=0;_<r;_++){let S=y[_][k],b=y[_+1][k],C=y[_+1][k+1],N=y[_][k+1];u.push(S,b,N),u.push(b,C,N),A+=6}c.addGroup(m,A,0),m+=A}function v(T){let w=x,A=new Jt,M=new ot,k=0,_=T===!0?t:e,S=T===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*S,0),h.push(0,S,0),p.push(.5,.5),x++;let b=x;for(let C=0;C<=s;C++){let U=C/s*l+a,G=Math.cos(U),Y=Math.sin(U);M.x=_*Y,M.y=g*S,M.z=_*G,f.push(M.x,M.y,M.z),h.push(0,S,0),A.x=G*.5+.5,A.y=Y*.5*S+.5,p.push(A.x,A.y),x++}for(let C=0;C<s;C++){let N=w+C,U=b+C;T===!0?u.push(U,U+1,N):u.push(U+1,U,N),k+=3}c.addGroup(m,k,T===!0?1:2),m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zl=class n extends fs{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jl=class n extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let v=new ot,T=new ot,w=new ot;for(let A=0;A<e.length;A+=3)p(e[A+0],v),p(e[A+1],T),p(e[A+2],w),l(v,T,w,E)}function l(E,v,T,w){let A=w+1,M=[];for(let k=0;k<=A;k++){M[k]=[];let _=E.clone().lerp(T,k/A),S=v.clone().lerp(T,k/A),b=A-k;for(let C=0;C<=b;C++)C===0&&k===A?M[k][C]=_:M[k][C]=_.clone().lerp(S,C/b)}for(let k=0;k<A;k++)for(let _=0;_<2*(A-k)-1;_++){let S=Math.floor(_/2);_%2===0?(h(M[k][S+1]),h(M[k+1][S]),h(M[k][S])):(h(M[k][S+1]),h(M[k+1][S+1]),h(M[k+1][S]))}}function c(E){let v=new ot;for(let T=0;T<r.length;T+=3)v.x=r[T+0],v.y=r[T+1],v.z=r[T+2],v.normalize().multiplyScalar(E),r[T+0]=v.x,r[T+1]=v.y,r[T+2]=v.z}function u(){let E=new ot;for(let v=0;v<r.length;v+=3){E.x=r[v+0],E.y=r[v+1],E.z=r[v+2];let T=g(E)/2/Math.PI+.5,w=m(E)/Math.PI+.5;o.push(T,1-w)}x(),f()}function f(){for(let E=0;E<o.length;E+=6){let v=o[E+0],T=o[E+2],w=o[E+4],A=Math.max(v,T,w),M=Math.min(v,T,w);A>.9&&M<.1&&(v<.2&&(o[E+0]+=1),T<.2&&(o[E+2]+=1),w<.2&&(o[E+4]+=1))}}function h(E){r.push(E.x,E.y,E.z)}function p(E,v){let T=E*3;v.x=t[T+0],v.y=t[T+1],v.z=t[T+2]}function x(){let E=new ot,v=new ot,T=new ot,w=new ot,A=new Jt,M=new Jt,k=new Jt;for(let _=0,S=0;_<r.length;_+=9,S+=6){E.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),T.set(r[_+6],r[_+7],r[_+8]),A.set(o[S+0],o[S+1]),M.set(o[S+2],o[S+3]),k.set(o[S+4],o[S+5]),w.copy(E).add(v).add(T).divideScalar(3);let b=g(w);y(A,S+0,E,b),y(M,S+2,v,b),y(k,S+4,T,b)}}function y(E,v,T,w){w<0&&E.x===1&&(o[v]=E.x-1),T.x===0&&T.z===0&&(o[v]=w/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ps=class n extends Jl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},hi=class n extends Jl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ui=class n extends Ne{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=t,h=(e-t)/s,p=new ot,x=new Jt;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let m=r+g/i*o;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=h}for(let y=0;y<s;y++){let g=y*(i+1);for(let m=0;m<i;m++){let E=m+g,v=E,T=E+i+1,w=E+i+2,A=E+1;a.push(v,T,A),a.push(T,w,A)}}this.setIndex(a),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ke=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new ot,h=new ot,p=[],x=[],y=[],g=[];for(let m=0;m<=i;m++){let E=[],v=m/i,T=0;m===0&&o===0?T=.5/e:m===i&&l===Math.PI&&(T=-.5/e);for(let w=0;w<=e;w++){let A=w/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),g.push(A+T,1-v),E.push(c++)}u.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){let v=u[m][E+1],T=u[m][E],w=u[m+1][E],A=u[m+1][E+1];(m!==0||o>0)&&p.push(v,T,A),(m!==i-1||l<Math.PI)&&p.push(T,w,A)}this.setIndex(p),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fs=class n extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new ot,f=new ot,h=new ot;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let y=x/s*r,g=p/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let y=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,E=(s+1)*p+x;o.push(y,g,E),o.push(g,m,E)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Rn=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rp,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function bl(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function hM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _o=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ou=class extends _o{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mf,endingEnd:mf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gf:r=t,a=2*e-i;break;case xf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gf:o=t,l=2*i-e;break;case xf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),y=x*x,g=y*x,m=-h*g+2*h*y-h*x,E=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*x+1,v=(-1-p)*g+(1.5+p)*y+.5*x,T=p*g-p*y;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+E*o[c+w]+v*o[l+w]+T*o[f+w];return r}},au=class extends _o{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},lu=class extends _o{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bl(e,this.TimeBufferType),this.values=bl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bl(t.times,Array),values:bl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ou(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case El:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case ah:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return El;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&hM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ah,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,h=f-i,p=f+i;for(let x=0;x!==i;++x){let y=e[f+x];if(y!==e[h+x]||y!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,h=o*i;for(let p=0;p!==i;++p)e[h+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Al;var _r=class extends Ii{};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=El;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends Ii{};cu.prototype.ValueTypeName="color";var hu=class extends Ii{};hu.prototype.ValueTypeName="number";var uu=class extends _o{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Vi.slerpFlat(r,0,o,c-a,o,c,l);return r}},_a=class extends Ii{InterpolantFactoryMethodLinear(t){return new uu(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.DefaultInterpolation=Al;_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends Ii{};Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=El;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends Ii{};du.prototype.ValueTypeName="vector";var fu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},uM=new fu,pu=class{constructor(t){this.manager=t!==void 0?t:uM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};pu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kl=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ql=class extends Kl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ih=new ye,mp=new ot,gp=new ot,mu=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(mp),gp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gp),e.updateMatrixWorld(),Ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gu=class extends mu{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tc=class extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new gu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Su="\\[\\]\\.:\\/",dM=new RegExp("["+Su+"]","g"),bu="[^"+Su+"]",fM="[^"+Su.replace("\\.","")+"]",pM=/((?:WC+[\/:])*)/.source.replace("WC",bu),mM=/(WCOD+)?/.source.replace("WCOD",fM),gM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),xM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),yM=new RegExp("^"+pM+mM+gM+xM+"$"),vM=["material","materials","bones","map"],xu=class{constructor(t,e,i){let s=i||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dM,"")}static parseTrackName(t){let e=yM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=xu;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ww=new Float32Array(1);var ec=class{constructor(t,e,i=0,s=1/0){this.ray=new go(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return yu(t,this,i,e),i.sort(xp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)yu(t[s],this,i,e);return i.sort(xp),i}};function xp(n,t){return n.distance-t.distance}function yu(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)yu(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var xe=null,ms=null,Gp=null,di=!0,Eu=!1;function ki(){if(!xe){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;xe=new n,ms=xe.createGain(),ms.gain.value=di?.9:0,ms.connect(xe.destination)}return xe.state==="suspended"&&xe.resume(),xe}function So(){if(Eu){ki();return}ki()&&(Eu=!0,MM())}function bo(n){di=n,ms&&ms.gain.setTargetAtTime(n?.9:0,xe.currentTime,.08),n&&Eu&&So()}function Cu(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(Math.max(i,2e-4),t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function qi(n,t,e,i,s,r,o){let a=xe.createOscillator(),l=xe.createGain();return a.type=n,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+i*.85),Cu(l,e,.008,s,i),a.connect(l),l.connect(r||ms),a.start(e),a.stop(e+i+.1),a}function _M(){let n=xe.createBuffer(1,xe.sampleRate*1.2,xe.sampleRate),t=n.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return n}var Tu=null;function wo(n,t,e,i,s,r=1){Tu||(Tu=_M());let o=xe.createBufferSource();o.buffer=Tu;let a=xe.createBiquadFilter();a.type=i,a.frequency.value=s,a.Q.value=r;let l=xe.createGain();Cu(l,n,.01,e,t),o.connect(a),a.connect(l),l.connect(ms),o.start(n),o.stop(n+t+.1)}var Au=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5];function Ru(n=0){if(!ki()||!di)return;let t=xe.currentTime,e=620+Math.min(n,6)*90;qi("sine",e,t,.14,.16,null,e*1.9),qi("triangle",e*2,t,.08,.05)}function fi(){if(!ki()||!di)return;let n=xe.currentTime;qi("sine",300,n,.12,.2,null,90),wo(n,.06,.08,"bandpass",900,2)}function an(n=-1){if(!ki()||!di)return;let t=xe.currentTime,e=Au[(n>=0?n:Math.floor(Math.random()*5))%Au.length];qi("sine",e,t,.7,.12),qi("sine",e*2.01,t,.35,.05),qi("sine",e*3.02,t,.16,.025)}function wr(){if(!ki()||!di)return;let n=xe.currentTime,t=xe.createOscillator(),e=xe.createOscillator(),i=xe.createGain(),s=xe.createGain();t.frequency.value=660,e.frequency.value=660*1.414,i.gain.setValueAtTime(320,n),i.gain.exponentialRampToValueAtTime(1,n+1.6),e.connect(i),i.connect(t.frequency),Cu(s,n,.005,.16,2.2),t.connect(s),s.connect(ms),t.start(n),e.start(n),t.stop(n+2.4),e.stop(n+2.4)}function rc(){if(!ki()||!di)return;let n=xe.currentTime;qi("sine",180,n,.09,.14,null,70),wo(n,.04,.05,"lowpass",500)}function Xi(){!ki()||!di||wo(xe.currentTime,.09,.07,"highpass",2400,.7)}function Bs(){if(!ki()||!di)return;let n=xe.currentTime;wo(n,.35,.12,"bandpass",1400,.8),qi("sine",500,n,.25,.08,null,120)}function pi(){if(!ki()||!di)return;let n=xe.currentTime;wo(n,.5,.09,"bandpass",700,.6),wo(n+.1,.4,.06,"lowpass",300)}function Ma(){!ki()||!di||([0,2,4].forEach((n,t)=>setTimeout(()=>an(n),t*160)),setTimeout(wr,520))}function MM(){if(!xe||Gp)return;let n=xe.createGain();n.gain.value=0,n.connect(ms),n.gain.setTargetAtTime(.05,xe.currentTime,3);let t=xe.createBiquadFilter();t.type="lowpass",t.frequency.value=420,t.connect(n);let e=[130.81,196,261.63].map((r,o)=>{let a=xe.createOscillator();a.type="sine",a.frequency.value=r,a.detune.value=(o-1)*4;let l=xe.createGain();return l.gain.value=.33,a.connect(l),l.connect(t),a.start(),a}),i=xe.createOscillator(),s=xe.createGain();i.frequency.value=.06,s.gain.value=.02,i.connect(s),s.connect(n.gain),i.start(),Gp={g:n,oscs:e,lfo:i},Hp()}function Hp(){setTimeout(()=>{if(di&&xe&&document.visibilityState==="visible"){let n=xe.currentTime,t=Au[Math.floor(Math.random()*4)]/2;qi("sine",t,n,1.4,.035),qi("sine",t*2.005,n,.7,.014)}Hp()},12e3+Math.random()*14e3)}var wM=["\u661F\u6CB3\u503E\u843D\uFF0C\u4E07\u70B9\u6D41\u5149\u3002","\u5929\u5E55\u6D41\u9526\uFF0C\u591C\u67D3\u9752\u9713\u3002","\u94F6\u6C49\u65E0\u58F0\uFF0C\u661F\u6D77\u5165\u68A6\u3002","\u91D1\u4E4C\u6682\u9690\uFF0C\u5929\u5730\u5931\u8F89\u3002","\u8D64\u6708\u4E34\u7A7A\uFF0C\u4E07\u5C71\u6C89\u5F71\u3002","\u4E91\u751F\u5343\u5D82\uFF0C\u5C71\u9690\u6D6E\u70DF\u3002","\u96E8\u9701\u521D\u6674\uFF0C\u957F\u8679\u5367\u6C34\u3002","\u4E07\u76CF\u6D6E\u706F\uFF0C\u5BC4\u613F\u957F\u7A7A\u3002","\u767D\u9E64\u8854\u4E91\uFF0C\u632F\u7FBD\u5343\u5C71\u3002","\u6D77\u4E0A\u751F\u660E\u6708\uFF0C\u5929\u6DAF\u5171\u6B64\u65F6\u3002"];function Wp(n,t){let e=new Qt;n.scene.add(e);let i=new ke(new hi,new ne({transparent:!0,depthWrite:!1,opacity:.83,fog:!1}),130);i.frustumCulled=!1,e.add(i);let s=new Yt(new Ke(1,24,16),new ne({fog:!1}));e.add(s);let r=new ye,o=new Ot,a=-1,l=0,c=0,u=0,f=null;return(h,p)=>{if(!h){e.visible=!1,n.night(!1),f=null;return}if(h.pause)return;let x=h.clock>=700;f!==x&&(f=x,n.night(x));let y=h.clock%90,g=Math.floor(h.clock/90)+h.seed,m=(x?[0,1,2,2,7,7,9,4]:[5,6,8,8,5,6,8,3])[g%8];if(e.visible=y<29&&g%3!==0,e.visible){a!==g&&(a=g,t(wM[m])),e.position.copy(n.camera.position),s.visible=[3,4,9].includes(m),s.material.color.setHex(m===3?2367788:m===4?14702914:16770726),s.position.set(18,14+y*.75,-91),s.scale.setScalar(m===9?14:8),i.count=s.visible?0:m===8?22:130,i.material.opacity=Math.min(.86,y/3,(29-y)/4);for(let T=0;T<i.count;T++){let w=T/130,A=T*2.4,M=Math.sin(A)*88,k=T*73%39+18,[_,S,b,C,N,U,G]=[Math.cos(A)*88,k,M,.4,.4,.4,16771784];m===0&&(S=65-(T*9+y*15)%53,_+=S*.4,C=.12,N=2.8),m===1&&(_=Math.sin(w*6.28)*83,b=Math.cos(w*6.28)*83,S=29+9*Math.cos(y*.26+10*w),C=U=3,N=12,G=T%2?9296351:9600965),m===5&&(C=12,N=1.8,U=5,S=6+k*.12,_+=y*.63),m===6&&(_=62*Math.cos(w*Math.PI),b=-90,S=5+58*Math.sin(w*Math.PI),C=N=2,o.setHSL(w*.8,.72,.68),G=o.getHex()),m===7&&(S=-10+(y*2+T*7)%56,b*=.55,_*=.55,C=U=.6,N=1.1,G=16753475),m===8&&(_=(T*7+y*4)%130-65,S=21+Math.sin(T*.56)*4,b=-58+T,C=1.2,N=.18+.24*Math.abs(Math.sin(y*4+T)),U=.3,G=16644590),r.makeScale(C,N,U).setPosition(_,S,b),i.setMatrixAt(T,r),i.setColorAt(T,o.setHex(G))}i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}let E=performance.now(),v=h.ps.some(T=>T.h!==p.h&&!T.out&&Math.hypot(p.x-T.x,p.z-T.z)<35);if(v&&E>l&&(rc(),l=E+580),E>c){let T=p.z<0?[4,2,1,3,2,1,0,2]:[0,1,3,4,2,3,1,0];an(T[u++%8]),c=E+(h.phase==="\u64A4\u79BB"?h.left<30?325:540:v?680:1850)}}}var SM=[[40,20,10,10,10,10],[15,35,10,10,20,10],[20,10,35,10,15,10],[15,10,10,35,15,15],[25,15,15,15,15,15]],bM=[[40,10,15,10,10,15],[15,35,10,10,20,10],[15,10,15,35,10,15],[25,15,15,15,15,15]];function qp(n){return n.ps.map(t=>{let e=n.ps.some(a=>a!==t&&a.h===t.h),i=(t.h?[t.hunts/3,t.chase/60,t.blocks/2,t.guard/2,e?t.assist/3:null,n.doors.length?t.finalHits:null]:[t.score/60,e?t.saves:null,1-t.hits/3,t.chase/60,e?t.assist/3:null,t.out==="\u64A4\u79BB"?1:0]).map(a=>a===null?null:Math.min(1,Math.max(0,a||0))),s=(t.h?SM:bM).map(a=>{let l=a.reduce((c,u,f)=>c+(i[f]===null?0:u),0);return Math.round(a.reduce((c,u,f)=>c+u*i[f],0)*100/l)}),r=Math.max(...s),o=(t.h?["\u8FFD\u6355","\u4FA6\u5BDF","\u62E6\u622A","\u9632\u5B88","\u7EFC\u5408"]:["\u4EFB\u52A1","\u6551\u63F4","\u7275\u5236","\u7EFC\u5408"])[s.lastIndexOf(r)];return{...t,total:r,style:o,values:i}}).sort((t,e)=>e.total-t.total||e.score-t.score)}function Xp(n){let t=(s,r)=>[100+Math.sin(s*Math.PI/3)*r,90-Math.cos(s*Math.PI/3)*r],e=(s,r)=>s.map((o,a)=>t(a,o*r).join(",")).join(" "),i=n.h?["\u6293\u6355","\u8FFD\u8E2A","\u62E6\u622A","\u9632\u5B88","\u534F\u4F5C","\u7EC8\u5C40"]:["\u4EFB\u52A1","\u6551\u63F4","\u751F\u5B58","\u7275\u5236","\u534F\u4F5C","\u64A4\u79BB"];return'<svg viewBox="0 0 200 180" width="200" style="display:block;margin:auto">'+[20,40,60].map(s=>'<polygon fill="none" stroke="#b7ad8d" points="'+e(Array(6).fill(1),s)+'"/>').join("")+'<polygon fill="#34776a77" stroke="#235a50" points="'+e(n.values,60)+'"/>'+i.map((s,r)=>'<text text-anchor="middle" font-size="11" x="'+t(r,77)[0]+'" y="'+(t(r,77)[1]+4)+'">'+s+"</text>").join("")+"</svg>"}var Eo=[["canal",-125,-9,39,16,"\u4E4C\u7BF7\u6C34\u5E02","\u4E09\u5F20\u8336\u68DA\u6CBF\u6CB3\u6392\u5F00\uFF0C\u7EA2\u5E06\u4ECE\u68DA\u540E\u63A2\u51FA\u5934\u3002","\u6CB9\u7EB8\u4F1E","market"],["mill",-122,-1,-17,15,"\u78A7\u6EAA\u78E8\u574A","\u6C34\u8F6E\u628A\u6EAA\u6C34\u4E00\u6597\u6597\u9001\u56DE\u6728\u69FD\uFF0C\u8FC7\u6865\u65F6\u542C\u5F97\u6700\u6E05\u695A\u3002","\u7AF9\u6C34\u8F66","mill"],["grove",-176,3,-45,19,"\u65E0\u663C\u68EE\u6797","\u5DE8\u4F1E\u6491\u8D77\u4E00\u7247\u66AE\u8272\uFF0C\u6811\u6839\u65C1\u7684\u5C0F\u8611\u83C7\u4EAE\u4E86\u4E00\u8DEF\u3002","\u591C\u5149\u83C7","mushroom"],["hollow",-236,-5,-3,18,"\u8424\u706B\u8C37","\u9EC4\u660F\u822C\u7684\u8C37\u5E95\uFF0C\u866B\u706F\u5728\u8568\u53F6\u4E0A\u65B9\u4E00\u660E\u4E00\u706D\u3002","\u8424\u77F3\u706F","firefly"],["desert",-255,6,62,21,"\u8D64\u971E\u8352\u6F20","\u98CE\u628A\u6C99\u4E18\u524A\u6210\u4E00\u9053\u9053\u5F27\u7EBF\uFF0C\u77F3\u95E8\u53EA\u5269\u534A\u622A\u3002","\u8D64\u7802\u5CA9","sand"],["oasis",-192,-10,88,17,"\u6708\u7259\u6CC9","\u51E0\u682A\u6930\u6811\u5F2F\u5411\u534A\u6708\u5F62\u7684\u6CC9\u773C\uFF0C\u6C99\u8272\u5728\u6C34\u8FB9\u6E10\u6D45\u3002","\u7409\u7483\u74F6","palm"],["bell",-184,10,16,14,"\u66AE\u949F\u5BFA","\u94DC\u949F\u60AC\u5728\u7EA2\u6881\u4E0B\uFF0C\u665A\u971E\u900F\u8FC7\u949F\u67B6\u843D\u5230\u77F3\u9636\u4E0A\u3002","\u94DC\u94C3","bell"],["clay",-131,-3,105,18,"\u9752\u74F7\u57E0","\u4E00\u6392\u9752\u91C9\u74F7\u575B\u9760\u5728\u957F\u7A91\u65C1\uFF0C\u7A91\u53E3\u8FD8\u6709\u4E00\u70B9\u706B\u3002","\u9752\u74F7\u74F6","kiln"],["spa",-95,12,-83,17,"\u6696\u7389\u6C64","\u767D\u6C7D\u4ECE\u677E\u679D\u4E0B\u5347\u8D77\uFF0C\u77F3\u6C60\u8FB9\u7F18\u843D\u7740\u4E00\u5708\u8584\u96EA\u3002","\u6E29\u6CC9\u77F3","spa"],["ice",-153,13,-136,21,"\u5317\u5883\u51B0\u6E56","\u51B0\u9762\u5C01\u7740\u7EC6\u957F\u7684\u767D\u7EB9\uFF0C\u6C34\u84DD\u8272\u7684\u51B0\u68F1\u5411\u6E56\u5FC3\u503E\u659C\u3002","\u51B0\u6676","ice"],["aurora",-89,25,-193,18,"\u6781\u5149\u539F","\u9752\u7D2B\u8272\u7684\u5149\u5E26\u4ECE\u51B0\u539F\u7684\u4E00\u5934\u7F13\u7F13\u6E38\u5230\u53E6\u4E00\u5934\u3002","\u6781\u5149\u77F3","aurora"],["cloud",-23,34,-136,17,"\u9CB8\u6E38\u5929\u6E21","\u4E91\u9CB8\u7684\u957F\u9CCD\u63A0\u8FC7\u6E21\u53E3\uFF0C\u98CE\u5439\u6563\u5B83\u8EAB\u540E\u7684\u4E91\u7D6E\u3002","\u4E91\u9CB8\u9CDE","whale"],["mirrorSky",23,27,-204,20,"\u5929\u7A7A\u4E4B\u955C","\u8584\u8584\u4E00\u5C42\u6D45\u6C34\u6258\u7740\u767D\u8272\u77F3\u62F1\uFF0C\u4E91\u5F71\u7A7F\u8FC7\u955C\u5FC3\u3002","\u4E91\u7EB9\u706F","mirror"],["sword",62,19,-119,19,"\u4E07\u5251\u5CF0","\u4E00\u67C4\u5DE8\u5251\u76F4\u5165\u5C71\u810A\uFF0C\u5251\u683C\u4E0A\u7684\u94DC\u8272\u8FD8\u6CA1\u892A\u53BB\u3002","\u7384\u94C1\u5251","sword"],["crater",119,7,-158,17,"\u661F\u843D\u8C37","\u9ED1\u8272\u9668\u77F3\u9677\u8FDB\u788E\u5CA9\u4E4B\u95F4\uFF0C\u6676\u7C07\u8FD8\u5E26\u7740\u661F\u706B\u3002","\u661F\u7802","meteor"],["port",137,-11.85,-34,17,"\u6D6E\u706F\u6E2F","\u706F\u5854\u7167\u7740\u6728\u7801\u5934\uFF0C\u7EA2\u5E06\u5728\u6E2F\u91CC\u8F7B\u8F7B\u8D77\u4F0F\u3002","\u767D\u87BA\u8D1D","port"],["cape",178,-10,-94,15,"\u56DE\u98CE\u5CAC","\u6D77\u5CAC\u4E0A\u7684\u98CE\u8F66\u8F6C\u4E2A\u4E0D\u505C\uFF0C\u5D16\u4E0B\u6709\u4E00\u7247\u6DF1\u6C34\u3002","\u5C0F\u98CE\u8F66","wind"],["spine",230,-8,-59,19,"\u9F99\u810A\u7FA4\u5C9B","\u9EDB\u8272\u77F3\u810A\u4ECE\u6D77\u91CC\u62F1\u8D77\uFF0C\u50CF\u4E00\u6761\u719F\u7761\u7684\u9F99\u3002","\u9F99\u7EB9\u77F3","spine"],["bone",258,-23,3,17,"\u9CB8\u843D\u6D77","\u4E00\u5217\u5DE8\u5927\u7684\u767D\u9AA8\u5F2F\u6210\u62F1\u5ECA\uFF0C\u5C0F\u9C7C\u5728\u808B\u9AA8\u4E4B\u95F4\u7A7F\u884C\u3002","\u9CB8\u9AA8\u7C2A","bone"],["palace",212,-24,59,20,"\u6D77\u5E95\u9F99\u5BAB","\u6BBF\u524D\u7684\u73E0\u706F\u6C89\u5728\u6D77\u5E95\uFF0C\u6A90\u89D2\u6709\u6210\u7FA4\u7684\u6E38\u9C7C\u3002","\u591C\u660E\u73E0","palace"],["coral",155,-22,62,18,"\u73CA\u745A\u5EAD","\u6A58\u7EA2\u7684\u73CA\u745A\u4ECE\u767D\u6C99\u4E2D\u957F\u51FA\u6765\uFF0C\u9C7C\u7FA4\u7ED5\u5F00\u679D\u6748\u3002","\u7EA2\u73CA\u745A","coral"],["sail",183,-11.8,4,14,"\u5343\u5E06\u6C40","\u9AD8\u6845\u6746\u4E0A\u6302\u7740\u6652\u5E72\u7684\u5E06\u5E03\uFF0C\u98CE\u4E00\u6765\u5C31\u9F13\u8D77\u809A\u5B50\u3002","\u7EA2\u5E06\u8239","sail"],["lagoon",112,-11.9,102,16,"\u9752\u87BA\u6E7E","\u6D45\u6EE9\u4E0A\u85CF\u7740\u6247\u8D1D\uFF0C\u660E\u4EAE\u7684\u6C99\u810A\u4E00\u8DEF\u4F38\u8FDB\u6D77\u91CC\u3002","\u6247\u8D1D","shell"],["marsh",-68,-11.8,91,17,"\u767D\u9E6D\u6CFD","\u82A6\u7A57\u62C2\u8FC7\u6728\u6869\uFF0C\u767D\u9E6D\u6536\u8D77\u4E00\u6761\u817F\u9759\u9759\u7B49\u9C7C\u3002","\u767D\u7FBD","reed"],["fire",-92,-11.7,154,17,"\u6D41\u706F\u6D66","\u4E00\u76CF\u76CF\u7EB8\u706F\u6563\u8FDB\u6D45\u6C34\uFF0C\u6447\u51FA\u788E\u91D1\u4F3C\u7684\u5012\u5F71\u3002","\u6CB3\u706F","lantern"],["islet",-34,-11.8,207,16,"\u5357\u6D77\u6930\u5C7F","\u6930\u5F71\u5728\u767D\u6C99\u4E0A\u6447\uFF0C\u4E00\u4E32\u5C0F\u5C9B\u5411\u5317\u6392\u5230\u5929\u5C3D\u5934\u3002","\u5C0F\u6930\u6811","palm"],["rain",8,-11.6,126,16,"\u542C\u96E8\u6D32","\u6C34\u4EAD\u6A90\u4E0B\u60AC\u7740\u957F\u957F\u77ED\u77ED\u7684\u7AF9\u7BA1\uFF0C\u96E8\u6EF4\u4E32\u6210\u4E86\u5E18\u3002","\u96E8\u94C3","rain"],["ruins",48,-23,184,21,"\u6C89\u661F\u53E4\u57CE","\u534A\u6C89\u7684\u77F3\u67F1\u56F4\u7740\u4E00\u5EA7\u65E7\u57CE\u95E8\uFF0C\u57CE\u5916\u662F\u5E7D\u84DD\u6DF1\u6D77\u3002","\u53E4\u57CE\u7816","ruins"],["forget",112,-24,202,15,"\u5FD8\u5DDD","\u5E7D\u9752\u7684\u706F\u706B\u6CBF\u6C34\u5E95\u6392\u6210\u4E24\u884C\uFF0C\u7167\u4EAE\u4E00\u6BB5\u77F3\u9636\u3002","\u5E7D\u83B2","spirit"],["moon",176,-11.8,150,19,"\u671B\u6F6E\u5C9B","\u5CB8\u8FB9\u4E24\u5EA7\u6708\u7259\u77F3\u95E8\u76F8\u5BF9\uFF0C\u6DA8\u6F6E\u65F6\u80FD\u542C\u89C1\u56DE\u58F0\u3002","\u6F6E\u97F3\u77F3","moon"]],$p=[["town","canal","mill","ruin"],["mill","grove","hollow","desert","oasis","clay","canal"],["grove","bell","oasis"],["canal","bell","desert"],["hollow","bell"],["grove","ice","aurora","mirrorSky","crater","cape"],["mill","spa","snow"],["spa","ice"],["spa","cloud","temple"],["aurora","cloud","mirrorSky","sword","star"],["sword","crater"],["east","port","cape","spine","bone","palace","coral","lagoon","mirror"],["port","sail","spine"],["sail","palace"],["sail","coral"],["sail","bone"],["bend","port"],["clay","marsh","lotusLake"],["marsh","fire","islet","rain","lotusLake"],["rain","marsh"],["rain","lagoon","moon","palace"],["moon","forget","ruins","islet"],["rain","ruins"],["ruins","lagoon"]].flatMap(n=>n.slice(1).map((t,e)=>[n[e],t])),Mn=new Map(Eo.map(n=>[n[0],n])),zt=-12.6,oc=-26,qe=306,Xe=246,ln=2,On=qe*2/ln+1,Vs=Xe*2/ln+1,mi=new Float32Array(On*Vs).fill(oc),TM=new Set(["cloud","mirrorSky"]),EM=Eo.filter(n=>!TM.has(n[0])),AM=n=>n*n*(3-2*n);for(let n=0;n<Vs;n++)for(let t=0;t<On;t++){let e=t*ln-qe,i=n*ln-Xe,s=Math.sin(.13*e+.04*i)+.6*Math.cos(.24*i-.16*e)+.31*Math.sin(.38*e+.47*i),r=oc+.45*s;for(let[,o,a,l,c]of EM){let u=a<-15?14:a<-11?12:a<-7?22:46,f=Math.hypot(e-o,i-l)-c;if(f>u+6)continue;if(f<=2.1){r=a-.025;break}let h=Math.min(1,(f-2.1)/(u+3*s));r=Math.max(r,a-.025+(oc-a)*AM(h)+Math.sin(h*Math.PI)*s*(a<-7?.65:2.1))}mi[n*On+t]=r}function mn(n,t){let e=(n+qe)/ln,i=(t+Xe)/ln,s=Math.floor(e),r=Math.floor(i);if(s<0||s>=On-1||r<0||r>=Vs-1)return oc;let o=e-s,a=i-r,l=r*On+s;return o+a<=1?mi[l]*(1-o-a)+mi[l+1]*o+mi[l+On]*a:mi[l+On+1]*(o+a-1)+mi[l+1]*(1-a)+mi[l+On]*(1-o)}var q=(n=0,t=0,e=0)=>new ot(n,t,e),Wt=(n,t,e)=>Math.max(t,Math.min(e,n)),$i=[],Yp=[],lc=[],Gt={};function Gs(n,t,e,i){let s={id:n,p:q(t,e,i),links:[]};return Gt[n]=s,s}function Yi(n,t,e,i,s,r,o=1){let a=Gs(n,t,e,i);$i.push({...a,r:s,name:r,sign:o})}Yi("home",0,0,0,8.6,"\u6816\u58A8\u5EAD");Yi("hall",-5,3.4,-2.5,2.7,"\u542C\u98CE\u9601 \xB7 \u4E8C\u5C42");Yi("tower",-5,6.8,-2.5,2.5,"\u542C\u98CE\u9601 \xB7 \u4E09\u5C42");Yi("tree",4,4,-3,2.35,"\u6811\u4E0A\u8336\u53F0");Yi("gate",13.5,6,-3,3.85,"\u6708\u95E8\u6D6E\u5C9B");Yi("cave",0,-5.8,1.3,7.9,"\u4F0F\u6CC9\u6D1E");Yi("turn",-11.5,-2.6,6,1.28,"\u4E34\u6E0A\u53F0");Yi("west",-14,4,-3,3.1,"\u677E\u98CE\u53F0");Yi("under",13.5,2.1,-3,3.25,"\u5012\u60AC\u5EAD",-1);Gs("step",5.4,0,3.7);Gs("north",-5,0,-2.5);Gs("out",-7.89,0,3.4);Gs("in",-4.4,-5.8,6.8);Gs("tea",0,0,3);Gs("well",3,-5.8,4);var wa=Gs("lotus",3.1,0,2.6).p;function $e(n,t,e=0,i=!1){let s=Gt[n],r=Gt[t];if(s.links.push(r),r.links.push(s),!e)return;let o=r.p.clone().sub(s.p).setY(0).normalize(),a=f=>i?0:Math.max(0,($i.find(h=>h.id===f.id)?.r||0)-.06),l=s.p.clone().addScaledVector(o,a(s)),c=r.p.clone().addScaledVector(o,-a(r)),u=Math.hypot(c.x-l.x,c.z-l.z);Yp.push({id:n+"-"+t,from:s,to:r,a:l,b:c,w:e,len:u,ux:o.x,uz:o.z,lift:i,sign:1,name:i?"\u4E58\u98CE\u4E95":Mn.has(n)||Mn.has(t)?Math.min(s.p.y,r.p.y)<zt?"\u6D77\u5E95\u53E4\u9053":"\u5C71\u6D77\u957F\u9053":"\u6728\u6808\u9053"})}$e("tea","lotus");$e("lotus","step");$e("tea","home");$e("tea","step");$e("tea","out");$e("home","north");$e("home","step");$e("home","out");$e("north","out");$e("north","hall",1,!0);$e("hall","tower",1,!0);$e("hall","tree",1.75);$e("tree","step",2.15);$e("tree","gate",1.95);$e("west","tower",1.85);$e("out","turn",2.1);$e("turn","in",2.1);$e("in","cave");$e("in","well");$e("well","cave");var Hn=[["bamboo",-42,3,-14,12,"\u542C\u7AF9\u8C37","\u7AF9\u5F84\u7A7F\u8FC7\u5C71\u8179\uFF0C\u5F80\u5317\u662F\u96EA\u7EBF\u3002"],["ruin",-74,-2,-21,13,"\u77F3\u9690\u6797","\u7A7F\u8FC7\u53E4\u8001\u7684\u77F3\u9635\uFF0C\u5411\u5357\u4E0B\u5230\u706F\u5E02\u3002"],["town",-77,-4,19,15,"\u6795\u6CB3\u9547","\u6CBF\u7740\u706F\u706B\u548C\u767D\u5899\uFF0C\u627E\u5C0F\u9547\u4E2D\u592E\u7684\u957F\u8857\u3002"],["maple",-43,1,32,13,"\u4E39\u67AB\u6E21","\u67AB\u6811\u63A9\u6620\u7684\u6E21\u53E3\uFF0C\u897F\u63A5\u53E4\u9547\u3002"],["ferry",-21,-2,26,6,"\u98CE\u94C3\u6E21","\u4E24\u6761\u6808\u9053\u5728\u8FD9\u91CC\u6C47\u5165\u56DE\u5BB6\u7684\u8DEF\u3002"],["snow",-43,15,-49,12,"\u767D\u9E7F\u5CAD","\u96EA\u677E\u548C\u5CED\u58C1\u4E4B\u95F4\uFF0C\u62AC\u5934\u80FD\u770B\u89C1\u5C71\u9876\u7684\u6BBF\u5B87\u3002"],["temple",-8,29,-68,14,"\u4E91\u4E0A\u5929\u5BAB","\u7FA4\u5CF0\u4E4B\u5DC5\uFF0C\u5F80\u5357\u80FD\u671B\u89C1\u5BB6\u91CC\u7684\u53E4\u6811\u3002"],["steps",-4,20,-37,7,"\u6458\u661F\u53F0","\u6CBF\u60AC\u7A7A\u957F\u9636\u5411\u4E0A\uFF0C\u542C\u98CE\u58F0\u7A7F\u8FC7\u661F\u73AF\u3002"],["star",26,24,-57,10,"\u89C2\u661F\u5D16","\u60AC\u7A7A\u7684\u6D51\u4EEA\u7EC8\u65E5\u8F6C\u52A8\u3002"],["ridge",53,16,-42,11,"\u9752\u5C4F\u5C71","\u5C71\u80CC\u6709\u4E00\u6761\u8DEF\u901A\u5411\u4E1C\u6D77\u3002"],["east",85,10,-28,13,"\u4E1C\u6D77\u671B\u697C","\u9AD8\u53F0\u5C3D\u5934\u6709\u4E00\u7247\u60AC\u5728\u4E91\u91CC\u7684\u6D77\u3002"],["teaHill",36,8,-13,10,"\u8336\u5C71","\u8FC7\u4E86\u6708\u95E8\u6D6E\u5C9B\uFF0C\u6CBF\u8336\u5784\u4E00\u8DEF\u5411\u4E1C\u3002"],["falls",62,6,-4,14,"\u98DE\u7011\u9876","\u7ED5\u8FC7\u60AC\u5D16\u5916\u4FA7\u7684\u6808\u9053\uFF0C\u53EF\u4EE5\u8D70\u5230\u7011\u5E03\u4E0B\u9762\u3002"],["elbow",92,0,2,6,"\u542C\u6CC9\u53F0","\u4E00\u8DEF\u5F80\u4E0B\uFF0C\u770B\u770B\u6C34\u6D41\u53BB\u4E86\u54EA\u91CC\u3002"],["bend",82,-6,23,6,"\u56DE\u6F9C\u6808","\u4ECE\u7011\u5E03\u5916\u4FA7\u7ED5\u5230\u60AC\u5D16\u7684\u80CC\u9762\u3002"],["pool",62,-11,-1,15,"\u6C34\u5E18\u6D1E","\u62AC\u5934\u662F\u98DE\u7011\u9876\uFF0C\u811A\u4E0B\u662F\u53D1\u5149\u7684\u6F6D\u6C34\u3002"],["reef",42,-9,24,10,"\u8424\u77F3\u6EE9","\u8D70\u8FC7\u84DD\u8272\u6676\u7C07\uFF0C\u6CBF\u957F\u6865\u53BB\u6708\u6E56\u3002"],["reed",15,-6,30,10,"\u82A6\u82B1\u6D32","\u534A\u5C9B\u5411\u5317\u6709\u4E00\u6761\u8DEF\uFF0C\u5F84\u76F4\u56DE\u5230\u4F0F\u6CC9\u6D1E\u3002"],["lotusLake",-4,-9,60,15,"\u5343\u53F6\u83B2\u6E56","\u83B2\u53F6\u6D6E\u5728\u6C34\u9762\u4E0A\uFF0C\u8D70\u5230\u82B1\u5FC3\u8BD5\u8BD5\u3002"],["mirror",33,-3,64,13,"\u955C\u6708\u6E7E","\u7A7F\u8FC7\u5C71\u6D77\u76F8\u6620\u7684\u6708\u73AF\uFF0C\u56DE\u5230\u9AD8\u5904\u7684\u5929\u5BAB\u3002"],...Eo];for(let[n,t,e,i,s,r]of Hn)Yi(n,t,e,i,s,r),Gt[n].remote=!0;var Pu=[["west","bamboo"],["bamboo","ruin"],["ruin","town"],["town","maple"],["maple","ferry"],["ferry","turn"],["bamboo","snow"],["snow","temple"],["temple","steps"],["steps","star"],["star","temple"],["star","ridge"],["ridge","east"],["east","falls"],["ridge","teaHill"],["teaHill","gate"],["teaHill","falls"],["falls","elbow"],["elbow","bend"],["bend","pool"],["pool","reef"],["reef","reed"],["reed","in"],["reed","lotusLake"],["lotusLake","mirror"],["mirror","reef"],["ferry","lotusLake"],...$p];for(let[n,t]of Pu)$e(n,t,3);var cc=[wa,Gt.lotusLake.p,Gt.steps.p],jp=[{from:"gate",to:"under",sign:1},{from:"under",to:"gate",sign:-1},{from:"mirror",to:"temple",sign:1},{from:"temple",to:"mirror",sign:1}].map(n=>({...n,p:Gt[n.from].p})),gs=Yp.filter(n=>!n.lift),CM={cave:[15,135,285],ruin:[60,150],town:[75,195],maple:[30,195],ferry:[315],reed:[30,150],pool:[90,165,270],bend:[90,195],reef:[90,330],lotusLake:[75,195,285],mirror:[75,165],canal:[135],oasis:[195],port:[315,180],cape:[60,195],spine:[45,240],sail:[105,180,270],lagoon:[15,165],marsh:[135,300],fire:[75,225],islet:[90,195],rain:[45,180],moon:[75,195]},gi=$i.flatMap(n=>(CM[n.id]||[]).map(t=>{let e=t*Math.PI/180,i=Math.sin(e),s=-Math.cos(e),r=n.p.clone().add(q(i,0,s).multiplyScalar(n.r)),o=Math.max(Mn.has(n.id)?12:6,Math.ceil((r.y-zt)*1.4)),a=q(r.x+o*i,zt+.19,r.z+o*s);return{dock:!0,deck:n,a:r,b:a,ux:i,uz:s,len:o,w:4.4,sign:1,name:n.name+" \xB7 \u706F\u6E21"}}));for(let{a:n,b:t,w:e,len:i,ux:s,uz:r,from:o,to:a,deck:l}of[...gs,...gi]){if(l?!Mn.has(l.id):!Mn.has(o.id)&&!Mn.has(a.id))continue;let c=ln*Math.SQRT2+e*.5,u=Math.max(0,Math.floor((Math.min(n.x,t.x)-c+qe)/ln)),f=Math.max(0,Math.floor((Math.min(n.z,t.z)-c+Xe)/ln));for(let h=f;h<Vs&&h*ln-Xe<=Math.max(n.z,t.z)+c;h++)for(let p=u;p<On&&p*ln-qe<=Math.max(n.x,t.x)+c;p++){let x=p*ln-qe-n.x,y=h*ln-Xe-n.z,g=x*s+y*r;if(g<-c||g>i+c||Math.abs(x*r-y*s)>c)continue;let m=h*On+p;mi[m]=Math.min(mi[m],n.y+(t.y-n.y)*g/i-.075)}}var Sa=[[-5.8,1.2,1.3],[-3,-3.4,1.45],[2,-3,1.55],[5.9,1.8,1.22]],Lu=[[1.35,-4.55,1.05],[-14.7,-4.1,.55],[15.8,-4.4,.45]];function Sr(n,t,e,i,s){lc.push({x:n,z:t,r:e,base:i,top:s})}Sa.forEach(([n,t,e])=>Sr(n,t,e,-5.8,0));Lu.forEach(([n,t,e],i)=>Sr(n,t,e,[0,4,6][i],i?9:9.6));function Ye(n,t=1){for(let e of lc){let i=n.y+t*.38;if(i<=e.base||i>=e.top)continue;let s=n.x-e.x,r=n.z-e.z,o=Math.hypot(s,r),a=e.r+.31;o<a&&(n.x=e.x+(o?s/o:1)*a,n.z=e.z+(o?r/o:0)*a)}}function Iu(n,t,e,i=0){if(n.r)return(t-n.p.x)**2+(e-n.p.z)**2<=(n.r+i)**2?n.p.y:null;let s=t-n.a.x,r=e-n.a.z,o=s*n.ux+r*n.uz;return o<(n.dock?-.65:-.04)||o>n.len+.04||Math.abs(s*n.uz-r*n.ux)>n.w*.5+i?null:n.a.y+(n.b.y-n.a.y)*Wt(o/n.len,0,1)}var ku=[...$i,...gs,...gi],ac=new Map,Ao=n=>Math.floor(n/10),Zp=(n,t)=>n*1024+t;for(let n of ku){let t=n.p||n.a,e=n.p||n.b,i=(n.r||n.w)+.3;for(let s=Ao(Math.min(t.x,e.x)-i);s<=Ao(Math.max(t.x,e.x)+i);s++)for(let r=Ao(Math.min(t.z,e.z)-i);r<=Ao(Math.max(t.z,e.z)+i);r++){let o=Zp(s,r);ac.has(o)||ac.set(o,[]),ac.get(o).push(n)}}var RM={wild:!0,name:"\u5C71\u91CE"},PM={wild:!0,name:"\u6D77\u5E8A"};function ce(n,t=1,e=.26){let i=null;for(let s of ac.get(Zp(Ao(n.x),Ao(n.z)))||[]){if(s.sign!==t)continue;let r=Iu(s,n.x,n.z,.05);r!==null&&(r-n.y)*t<=e&&(!i||(r-i.y)*t>0)&&(i={s,y:r})}if(!i&&t===1&&Math.abs(n.x)<qe&&Math.abs(n.z)<Xe){let s=mn(n.x,n.z);if(s<=n.y+e&&(s>=zt-.38||Math.abs(n.x)>94||Math.abs(n.z)>78))return{s:s<zt?PM:RM,y:s}}return i}function Hs(n,t=1){let e=ce(n,t)?.s;if(e?.dock)return Gt[e.deck.id];if(e&&Gt[e.id]?.remote)return Gt[e.id];if(e&&!e.r&&!e.wild)return e.a.distanceToSquared(n)<e.b.distanceToSquared(n)?e.from:e.to;let i=Gt.under,s=1/0;for(let r of Object.values(Gt)){if(r===Gt.under!=t<0||e&&!e.wild&&r.p.y!==e.p.y)continue;let o=r.p.distanceToSquared(n);o<s&&(i=r,s=o)}return i}function hc(n,t){let e=[[n]],i=new Set([n]);for(let s of e){let r=s[s.length-1];if(r===t)return s.slice(1);for(let o of r.links)i.has(o)||(i.add(o),e.push([...s,o]))}return[]}function Du(n,t){let e=gs.find(i=>i.from===n&&i.to===t||i.from===t&&i.to===n);return e?(e.from===n?[e.a,e.b]:[e.b,e.a]).map(i=>({p:i})).concat(t):[t]}var Ln=["\u5FA1\u91D1","\u5FA1\u98CE","\u5FA1\u6C34","\u9041\u5F71","\u7F29\u5730"],uc=["#e7b346","#6adcb3","#56bef6","#bd87ee","#d88753"],Di=Hn.map(([n,t,e,i,s,r])=>{let o=q(t+3,e,i+3);return Ye(o,1),{id:n,name:r,x:o.x,y:e,z:o.z}}),xi=Di.filter(n=>n.y>=zt),Ui=xi.filter(n=>"teaHill cloud port rain".split(" ").includes(n.id)),Vt=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),yi=n=>n[Math.floor(Math.random()*n.length)],qs=n=>n.map(t=>[Math.random(),t]).sort((t,e)=>t[0]-e[0]).map(t=>t[1]),ji=n=>({x:n.x,y:n.y,z:n.z}),LM="\u5BFB\u58A8\u5F52\u6E90 \u6D77\u5E95\u5BFB\u73E0 \u96EA\u5C71\u95EE\u9053 \u7075\u517D\u5BFB\u8E2A \u5C71\u6CB3\u7559\u5F71 \u9057\u8FF9\u5BFB\u5B9D \u5C71\u6CB3\u8865\u5377 \u661F\u8FB0\u5F52\u4F4D \u4E94\u884C\u5F52\u9635 \u53E4\u949F\u56DE\u54CD \u58A8\u8FF9\u590D\u539F \u516B\u5366\u7384\u673A \u98DE\u9E3F\u4F20\u4E66 \u7075\u73E0\u5F52\u6D77 \u53E4\u5377\u5F52\u85CF \u5929\u706F\u5F15\u8DEF \u4ED9\u917F\u8FDC\u9001 \u9547\u5C71\u4E4B\u5B9D \u53CC\u751F\u5171\u9E23 \u9634\u9633\u76F8\u5408 \u9694\u5CB8\u4F20\u97F3 \u540C\u5FC3\u5F15\u58A8 \u53CC\u94A5\u5F00\u95E8 \u98CE\u6C34\u76F8\u6D4E \u4E09\u624D\u5F52\u4F4D \u5343\u706F\u7948\u613F \u53E4\u9635\u91CD\u542F \u9547\u5B88\u7075\u6CC9 \u5C71\u6CB3\u5171\u7ED8 \u4E07\u7075\u5F52\u5B97 \u6781\u5149\u4E4B\u7EA6 \u9F99\u5BAB\u79D8\u5B9D \u5929\u5916\u9668\u661F \u58A8\u6D77\u5C01\u5370 \u767B\u5929\u4E4B\u8DEF \u5C71\u6CB3\u5927\u5178".split(" "),br=n=>!n.out&&!n.seal,Ni=n=>["\u7EC3\u4E60","\u5E38\u89C4","\u64A4\u79BB"].includes(n.phase),dc=(n,t)=>n.ps.filter(e=>t.h!==e.h&&br(e));function Ou(n,t){Object.assign(n,ji(t)),n.warp++,n.exit=0,n.jump=null,n.charge=null}function IM(n,t=1,e=!1){let i=[...n,...Array.from({length:t},(r,o)=>({id:"@ai"+o,name:"\u58A8\u536B"+(o+1),ai:!0,h:!0}))].map((r,o)=>({...r,...ji(xi.find(a=>a.id==="town")),h:!!r.h,x:-74+o*.55,g:o%5,warp:1,hits:0,cd:0,blink:0,immune:0,lock:0,seal:0,exit:0,score:0,saves:0,assist:0,hunts:0,blocks:0,guard:0,chase:0,finalHits:0,temper:yi(["\u5DE1\u903B","\u8FFD\u730E","\u62E6\u622A","\u4FA6\u5BDF","\u4F0F\u51FB"]),dir:{x:0,y:0,z:1}})),s=i.filter(r=>!r.h).length;return{seed:Math.floor(Math.random()*1e4),ps:i,n:s,hard:e,phase:"\u7EC3\u4E60",left:120,t:0,clock:Math.random()*1200,limit:s===1?35:s*30,target:s*60,red:0,green:0,jobs:[],doors:[],marks:[],pause:0,bank:300,events:[],uid:0}}function Ws(n,t,e){n.phase=t,n.left=e,n.t=0}function kM(n){let t=!1;for(let e of[!1,!0]){let i=qs(n.ps.filter(a=>!a.ai&&a.h===e&&!a.away)),s=new Set,r=[];for(let a of i)s.has(a.g)?r.push(a):s.add(a.g);let o=[0,1,2,3,4].filter(a=>!s.has(a));for(let a of r.slice(0,o.length))a.ready=!1,a.g=o.pop(),t=!0}return t&&(n.retry=!0,n.left=10),t}function DM(n){for(let t of[!0,!1]){let e=qs(n.ps.filter(r=>r.h===t)).sort((r,o)=>+!!r.ai-+!!o.ai),i=new Set(e.filter(r=>!r.ai).map(r=>r.g)),s=new Set;for(let r of e)i.size<5&&(s.has(r.g)||r.ai&&i.has(r.g))&&(r.g=yi([0,1,2,3,4].filter(o=>!i.has(o)))),s.add(r.g),i.add(r.g)}}function fc(n,t,e=!1){let i=n.ps.length,s=i<=3?0:i<=5?1:i<=8?2:3,r=n.ps.filter(u=>u.h!==t.h&&!u.out&&(e||u.spawned)),o=n.ps.filter(u=>u!==t&&u.h===t.h&&u.spawned&&!u.out),a=qs(xi).filter(u=>r.every(f=>Vt(u,f)>=(e?100:[200,150,120,100][s]))&&(e?Vt(t,u)>=80:o.every(f=>Vt(u,f)>=[50,40,30,20][s]))),l=a.filter(u=>[...o,...n.jobs].some(f=>Vt(u,f)<80)),c=yi(e&&l.length?l:a);return c?(Ou(t,c),t.spawned=!0,t.seal=t.rescue=t.runes=0,t.immune=t.h?0:e?5:10,t.dest=null,t.seek=null,t.mask=null,t.use=!1,!0):(t.seal=.5,!1)}function ba(n,t){let e=n.ps.filter(y=>!y.h&&!y.out).length,i=Math.random(),s=i<.6?1:i<.85?2:i<.95?3:4,r=s>e||!n.jobs.some(y=>y.need===1)?1:s,o=!t&&Math.random()<(n.red/n.limit>n.green/n.target?.15:.06),a=o?30+Math.floor(Math.random()*6):r===1?Math.floor(Math.random()*18):r===2?18+Math.floor(Math.random()*6):r===3?24+Math.floor(Math.random()*5):29,l=r===4?e:r,c=Math.floor(Math.random()*3),u=a>=12&&a<=17||a===31,f=t||yi(xi);[1,2,30,31].includes(a)&&(f=Di.find(y=>y.id==={1:"coral",2:"snow",30:"aurora",31:"palace"}[a]));let h=xi.filter(y=>y.id!==f.id&&Ui.every(g=>Vt(g,y)>=[80,150,250][c])),p=a>=6&&a<12,x={...f,kind:a,uid:++n.uid,title:LM[a],need:l,points:o?40+10*c:[[5,10,15],[15,20,30],[25,35,45],[35,50,65]][r-1][c],cargo:u&&h.length>0,progress:0,origin:f,born:n.t,idle:0,special:o,seconds:2+c*2,code:p?Array.from({length:c+3},()=>yi(["1","2","3"])).join(""):null};if(u&&!h.length)return ba(n);if(x.cargo&&(x.to=yi(h)),[0,1,3,5,19,22,24,25,26,28,33,34].includes(a)){let y=a===33||a===34?3:2;x.route=Array.from({length:y},(g,m)=>a===34?xi.find(E=>E.id===["snow","temple","sword"][m]):a===33?yi(xi):{...f,x:f.x+Math.cos(m*3.14)*6,z:f.z-2}),x.stage=0,x.seconds=1.4}n.jobs.push(x)}function UM(n){let t=n.ps.length;Ws(n,"\u5E38\u89C4",(t<=3?10:t<=5?15:t<=8?20:25)*60),n.shock=null,n.events=[.43,...Math.random()<.5?[.74]:[]].map((s,r)=>({t:n.left*s,title:r?"\u4E07\u58A8\u5F52\u5BC2":yi(["\u7075\u9635\u5171\u9E23","\u58A8\u6F6E\u6D8C\u52A8"])}));for(let s of n.ps)Object.assign(s,{spawned:!1,blink:0,cd:0,lock:0,charge:null,mask:null,jump:null,ready:!1,markCd:0,chargeTime:0});for(let s=0;s<32&&(n.ps.forEach(r=>r.spawned=!1),!qs(n.ps).every(r=>fc(n,r)));s++);let e=n.ps.filter(s=>!s.h);for(let s of e)ba(n,xi.slice().sort((r,o)=>Vt(r,s)-Vt(o,s))[0]);let i=qs(xi.filter(s=>!n.jobs.some(r=>r.id===s.id))).sort((s,r)=>Vt(s,e[0])-Vt(r,e[0]));ba(n,i[0]),ba(n,i[1])}function pc(n,t){for(let e=1;e<12;e++){let i=e/12,s=n.x+(t.x-n.x)*i,r=n.y+(t.y-n.y)*i+.55,o=n.z+(t.z-n.z)*i;if(mn(s,o)>r||lc.some(a=>r>a.base&&r<a.top&&Math.hypot(a.x-s,a.z-o)<a.r))return!1}return!0}function Co(n){let t=[[0,2,150,1],[.3,3,100,.9],[.6,4,70,.8],[1,6,35,.7]],e=n<.3?0:n<.6?1:2,i=t[e],s=t[e+1],r=(Math.min(1,n)-i[0])/(s[0]-i[0]);return i.slice(1).map((o,a)=>o+(s[a+1]-o)*r)}function Nu(n,t){if(t.charge==null||t.cd>0||t.lock>0||t.shade)return;let[e,i]=Co(t.charge),s=t.dir;t.charge=null;let r=a=>((a.x-t.x)*s.x+(a.y-t.y)*s.y+(a.z-t.z)*s.z)/Math.max(.001,Vt(t,a)),o=dc(n,t).filter(a=>!a.immune&&Vt(t,a)<=e&&(Vt(t,a)<.35||r(a)>=Math.cos(i*Math.PI/360))&&pc(t,a)).sort((a,l)=>r(l)-r(a)||Vt(a,t)-Vt(l,t))[0];if(t.cd=t.free?0:o?5:3,!o){t.expose=3,n.shock={...ji(t),t:n.t};return}if(n.phase==="\u7EC3\u4E60"){o.immune=1,o.mask=null;return}t.hunts++,n.phase==="\u64A4\u79BB"&&t.finalHits++,(o.use||o.exit)&&t.guard++;for(let a of n.ps)a.h&&a!==t&&Vt(a,o)<20&&a.assist++;(o.fast||o.exit)&&t.blocks++,o.hits++,o.exit=0,o.jump=null,o.mask=null,o.aim=null,o.use=!1,n.phase==="\u5E38\u89C4"&&(n.red+=[20,15,10][o.hits-1]||0),n.phase==="\u64A4\u79BB"||o.hits>=3?o.out="\u6DD8\u6C70":(o.seal=o.hits*60,o.rune=yi([1,2,3]),o.runes=0,o.rescue=0);for(let a of n.jobs)(a.owner===o.id||a.people?.includes(o.id))&&(a.progress=a.need>1?a.progress/2:0,a.cargo&&(a.owner=null,Object.assign(a,a.origin)))}function Tr(n,t){return n.phase!=="\u64A4\u79BB"||n.left>120?!0:n.left>60&&n.kept.includes(t.id)}function Ta(n,t,e,i){if(!(!t||t.out||n.pause)){if(n.phase==="\u9009\u89D2"&&e==="choose"&&Ln[i]&&!t.ready){t.g=i,t.ready=!0;return}if(Ni(n)){if(n.phase==="\u7EC3\u4E60"&&(e==="ready"&&(t.ready=!0),e==="choose"&&Ln[i]&&(t.g=i),e==="switch"&&(t.h=!t.h,t.mask=null,t.charge=null),e==="free"&&(t.free=!t.free,t.cd=t.blink=0),e==="jump"&&Di[i]&&Ou(t,Di[i])),e==="rune"&&t.seal){t.rune===i&&t.runes++,t.rune=yi([1,2,3]),t.runes>=(t.hits===1?12:20)&&fc(n,t,!0);return}if(!(t.seal&&e!=="mark")&&!t.away){if(e==="use"&&(t.use=!!i),e==="glyph"&&!n.jobs.some(s=>s.owner===t.id))for(let s of n.jobs)!t.h&&s.code&&s.progress<.99999&&Vt(t,s)<5&&(Ta(n,t,"unmask"),s.progress=i==s.code[Math.round(s.progress*s.code.length)]?s.progress+1/s.code.length:0);if(e==="unmask"&&t.mask!=null&&(t.mask=null,t.cd=t.free?0:10),e==="mask"&&!t.h&&!t.cd&&Number.isInteger(i)&&(t.mask=i),e==="down"&&t.h&&!t.cd&&!t.lock&&!t.shade&&(t.charge=0),e==="up"&&t.h&&Nu(n,t),e==="skill"&&(t.use=!1,Ta(n,t,"unmask"),t.power=1,t.charge!=null&&(t.charge=null,t.cd=1)),e==="blink"&&!t.blink&&(t.blink=t.free?0:i?10:.5,i&&(t.lock=.5)),e==="jump"&&n.phase!=="\u7EC3\u4E60"&&!t.gateCd&&!t.jump){let s=Ui.find(o=>Vt(o,t)<6&&Tr(n,o)),r=Ui[i];s&&r&&s!==r&&Tr(n,r)&&(t.jump={from:s,to:r,time:n.jobs.some(o=>o.owner===t.id)?5:3})}if(e==="mark"&&!t.markCd){let s=Number.isInteger(i?.spot)?Di[i.spot]:null,r=dc(n,t).find(c=>c.mask==null&&Vt(t,c)<90&&pc(t,c)&&((c.x-t.x)*t.dir.x+(c.y-t.y)*t.dir.y+(c.z-t.z)*t.dir.z)/Vt(t,c)>.972),o=t.seal?"\u6C42\u6551":["\u96C6\u5408","\u5371\u9669","\u534F\u4F5C","\u53D1\u73B0\u654C\u4EBA","\u8DDF\u968F\u6211"][i?.kind]||"\u96C6\u5408",a=!s&&r&&["\u96C6\u5408","\u53D1\u73B0\u654C\u4EBA"].includes(o)?r:null;a&&(a.alert=2);let l=n.marks.filter(c=>c.id===t.id);l.length>=3&&n.marks.splice(n.marks.indexOf(l[0]),1),n.marks.push({...ji(t.seal?t:s||a||t),h:t.h,id:t.id,label:a?"\u53D1\u73B0\u654C\u4EBA":o,track:a?.id,life:a?5:o==="\u5371\u9669"?10:o==="\u53D1\u73B0\u654C\u4EBA"?5:o==="\u6C42\u6551"?15:30}),t.markTimes=(t.markTimes||[]).filter(c=>c>n.t-5),t.markTimes.push(n.t),t.markCd=t.seal?10:t.markTimes.length>=3?5:1}}}}}function NM(n,t,e){let i=dc(n,t).sort((c,u)=>Vt(c,t)-Vt(u,t));if(t.h){let c=i.filter(u=>!u.immune&&(u.mask==null||u.still>10||u.power)&&Vt(u,t)<(n.hard?135:85)&&pc(t,u)).sort((u,f)=>n.hard?f.hits-u.hits:0)[0];if(c){let u=t.temper==="\u62E6\u622A"&&c.fast?2:0;if(t.seek={...ji(c),x:c.x+u*c.dir.x,z:c.z+u*c.dir.z,life:n.hard?15:5},Vt(t,c)<5.3){let f=q().subVectors(c,t).normalize();t.dir=ji(f),!t.cd&&t.charge==null&&(t.charge=0),t.charge>=(n.hard?.44:.78)&&Co(t.charge)[0]>=Vt(t,c)&&Nu(n,t)}}else t.charge!=null&&t.charge>1&&Nu(n,t);if(t.seek&&(t.seek.life-=e)<=0&&(t.seek=null),!t.dest||Vt(t,t.dest)<5||t.until<n.t){let u=n.phase==="\u64A4\u79BB"&&(n.lead!=="\u9003\u8DD1\u65B9"||n.t>=5)?n.doors:n.jobs.filter(x=>n.t-x.born>=10),f=n.hard&&t.temper==="\u4F0F\u51FB"&&n.ps.find(x=>x.seal),h=n.marks.find(x=>x.h),p=f||h||yi(u)||yi(xi);t.dest={...ji(p),x:p.x+Math.random()*14-7},t.until=n.t+32}}else{let c=i[0];c&&Vt(c,t)<35&&(t.dest={x:t.x*2-c.x,y:t.y,z:t.z*2-c.z})}if(t.h&&t.charge!=null&&t.seek&&Vt(t,t.seek)<2.2)return;let s=t.seek||t.dest;if(!s)return;if(t.ai&&t.g!==1&&Vt(s,t)>18){if(!t.path||!t.path.length||t.planAt<n.t){let c=Hs(q().copy(t)),u=Hs(q().copy(s));t.path=hc(c,u).map(f=>f.id),t.planAt=n.t+5}t.path.length&&Vt(t,Gt[t.path[0]].p)<3&&t.path.shift(),t.path.length&&(s=Gt[t.path[0]].p)}let r=q().subVectors(s,t),o=r.length();if(o<1)return;let a=q().copy(t).addScaledVector(r.normalize(),Math.min(o,e*(n.hard?10:7)*(t.charge!=null?.72:1))),l=ce(a,1,1.2);t.g!==1&&l&&Math.abs(l.y-t.y)<1.5&&(a.y=l.y),a.y=Math.max(mn(a.x,a.z),a.y,s.y<zt?-26:zt),Ye(a,1),Object.assign(t,ji(a))}function OM(n){n.lead=n.red>=n.limit&&n.green>=n.target?"\u6301\u5E73":n.red*n.target>n.green*n.limit?"\u6293\u6355\u65B9":n.red*n.target<n.green*n.limit?"\u9003\u8DD1\u65B9":"\u6301\u5E73",Ws(n,"\u64A4\u79BB",180),n.jobs=[],n.effect=null,n.events=[],n.doors=[];for(let t of qs(xi))n.doors.every(e=>Vt(t,e)>245)&&n.doors.length<(n.lead==="\u6293\u6355\u65B9"?2:3)&&n.doors.push(t);for(let t of qs(xi))n.doors.length<(n.lead==="\u6293\u6355\u65B9"?2:3)&&!n.doors.includes(t)&&n.doors.push(t);n.kept=qs(Ui).sort((t,e)=>Number(n.doors.some(i=>Vt(t,i)<150))-Number(n.doors.some(i=>Vt(e,i)<150))).slice(0,2).map(t=>t.id);for(let t of n.ps)t.seal&&fc(n,t,!0),t.dest=t.seek=null;n.radius=n.n<=2?4:n.n<=4?6:n.n<=6?8:10}var Jp=(n,t)=>2*t===n.n?n.lead==="\u6301\u5E73"?"\u5E73\u5C40":n.lead:2*t>n.n?"\u9003\u8DD1\u65B9":"\u6293\u6355\u65B9";function Uu(n,t){Ws(n,"\u7ED3\u7B97",0),n.win=t}function Kp(n,t){if(n.phase==="\u7ED3\u7B97")return;if(n.pause){let s=Math.min(n.pause,t);n.pause-=s,n.bank-=s;return}n.t+=t,n.left=Math.max(0,n.left-t),n.clock=(n.clock+t)%1200;let e=n.ps.filter(s=>!s.ai);if(n.phase==="\u7EC3\u4E60"&&(!n.left||e.every(s=>s.ready))){n.ps=n.ps.filter(s=>!s.ai);for(let s of n.ps)s.h=s.role,s.ready=s.free=!1,s.mask=null,s.charge=null,s.use=!1;for(let s of n.bots||[])n.ps.push(s);n.marks=[],n.shock=null,Ws(n,"\u8EAB\u4EFD",3);return}if(n.phase==="\u8EAB\u4EFD"&&!n.left&&Ws(n,"\u9009\u89D2",30),n.phase==="\u9009\u89D2"&&(!n.left||e.every(s=>s.ready))){if(!n.retry&&kM(n))return;DM(n),Ws(n,"\u9635\u5BB9",3)}if(n.phase==="\u9635\u5BB9"&&!n.left&&(UM(n),Ws(n,"\u5012\u6570",3)),n.phase==="\u5012\u6570"&&!n.left&&Ws(n,"\u5E38\u89C4",n.duration),!Ni(n))return;n.marks=n.marks.filter(s=>(s.life-=t)>0);for(let s of n.marks)if(s.track&&s.life>3){let r=n.ps.find(o=>o.id===s.track);r&&!r.out&&Object.assign(s,ji(r))}let i=n.ps.filter(s=>!s.h&&!s.out);for(let s of n.ps){for(let r of["alert","cd","immune","blink","lock","expose","gateCd","power","markCd"])s[r]&&(s[r]=Math.max(0,s[r]-t));if(!s.out){if(s.seal){let r=i.filter(o=>br(o)&&o.use&&Vt(s,o)<4);r.length?s.rescue+=t*[0,1,1.5,1.8,2][Math.min(4,r.length)]/(s.hits===1?10:15):s.helping&&(s.rescue*=.7),s.helping=r.length,s.seal-=t,(s.seal<=0||s.rescue>=1)&&(r.forEach(o=>o.saves+=1/r.length),fc(n,s,!0));continue}if(s.jump&&(Vt(s,s.jump.from)>6?s.jump=null:(s.jump.time-=t)<=0&&(Ou(s,s.jump.to),s.gateCd=n.effect==="\u7075\u9635\u5171\u9E23"?10:30,s.immune=s.lock=1)),s.charge!=null&&(s.charge+=t)>=3&&(s.charge=null,s.cd=1),s.h&&n.phase!=="\u7EC3\u4E60"){let r=dc(n,s).find(o=>!o.immune&&Vt(o,s)<20&&pc(s,o));r&&(s.chase+=t,r.chase+=t)}(s.ai||s.away&&Date.now()-s.away>5e3)&&NM(n,s,t),!s.last||Vt(s,s.last)>.25?(s.last=ji(s),s.still=0):s.still+=t}}if(n.phase!=="\u7EC3\u4E60")if(n.phase==="\u5E38\u89C4"){if(!i.length){Uu(n,"\u6293\u6355\u65B9");return}n.effect=n.events.find(s=>n.t>=s.t&&n.t<s.t+22)?.title;for(let s of[...n.jobs]){s.need=Math.min(s.need,i.length);let r=i.filter(a=>br(a)&&a.use&&Vt(a,s)<5&&!n.jobs.some(l=>l!==s&&l.owner===a.id));if(s.people=r.map(a=>a.id),r.length?s.idle=0:s.idle+=t,s.kind===4)for(let a of r){let l=Vt(a,s);l>1&&((s.x-a.x)*a.dir.x+(s.z-a.z)*a.dir.z)/l<.6&&r.splice(r.indexOf(a),1)}if(r.length<s.need&&([18,20,21,23,30,35].includes(s.kind)&&(s.progress=0),[26,27,28].includes(s.kind)&&s.idle>5&&(s.progress=Math.max(0,s.progress-t*.05))),s.cargo&&!s.owner&&r.length){s.owner=r[0].id,Object.assign(s,s.to),s.idle=0;continue}!s.code&&r.length>=s.need&&(!s.owner||s.people.includes(s.owner))&&(s.progress+=t/s.seconds);let o=s.progress>=.99999;if(o&&s.route?.length){Object.assign(s,s.route.shift()),s.stage++,s.progress=0;continue}if(o||!s.owner&&!s.progress&&s.idle>=180){if(o){n.green+=s.points;let a=s.code?i.filter(l=>Vt(l,s)<5):r;a.forEach(l=>{l.score+=s.points/a.length,s.need>1&&l.assist++})}n.jobs.splice(n.jobs.indexOf(s),1),ba(n)}}n.ps.some(s=>!s.h&&!s.out)?(!n.left||n.red>=n.limit||n.green>=n.target)&&OM(n):Uu(n,"\u6293\u6355\u65B9")}else{for(let a of i){let l=n.doors.find(c=>Math.abs(c.y-a.y)<=6&&Math.hypot(c.x-a.x,c.z-a.z)<=n.radius);a.exit=l?a.exit+t:0,a.exit>=4.99999&&(a.out="\u64A4\u79BB",a.score+=15)}let s=n.ps.filter(a=>a.out==="\u64A4\u79BB").length,r=i.filter(br).length,o=Jp(n,s);!n.left||!r?Uu(n,n.locked||o):o===Jp(n,s+r)&&(n.locked=o,n.left=Math.min(30,n.left))}}function Qp(n,t,e){let i=IM(n,t,e);return i.duration=(i.ps.length<=3?10:i.ps.length<=5?15:i.ps.length<=8?20:25)*60,i.bots=i.ps.filter(s=>s.ai),i.ps=i.ps.filter(s=>!s.ai),i.ps.forEach(s=>{s.role=s.h,s.h=!1}),i}function tm(n){let t=new Qt;n.add(t);let e=new Ke(1,20,14),i=[],s=new Set([e]),r=[],o=[],a=[];function l(Q,I=1){let L=new ne({color:Q,transparent:I<1,opacity:I,depthWrite:I===1,side:Pe});return i.push(L),L}function c(Q,I,L=t){let z=new Yt(Q,I);return s.add(Q),L.add(z),z}let u=new Je({transparent:!0,depthWrite:!1,vertexShader:`varying vec3 norm;varying vec3 eye;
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
      }`});i.push(u);let f=new ke(new Ke(1,10,8),l(3458275),12),h=new ke(f.geometry,l(15925247),12);t.add(f,h),s.add(f.geometry);let p=new Te;for(let Q of[f,h])Q.count=0,Q.frustumCulled=!1;function x(Q){let I=r.find(L=>!L.visible);I||(I=c(e,u),r.push(I),I.renderOrder=6),I.visible=!0,I.userData.blob=Q}function y(Q){let I=r.find(L=>L.userData.blob===Q);I&&(I.visible=!1,I.userData.blob=null)}let g=new Fs(1,.015,5,44);function m(Q){let I=o.find(L=>!L.g.visible);if(!I){let L=new Qt;t.add(L);let z=l(7725036,.78),V=l(15007725,.85),H=c(g,V,L);H.rotation.x=Math.PI/2,H.renderOrder=4;let et=[];for(let ft=0;ft<14;ft++){let _t=c(e,ft%2?z:V,L);_t.renderOrder=4,et.push(_t)}I={g:L,petals:z,tips:V,ring:H,blades:et},o.push(I)}I.age=0,I.g.visible=!0,I.g.position.copy(Q.p),I.g.position.y+=.13*Q.sign,I.g.rotation.z=Q.sign<0?Math.PI:0}let E=new Hi(1,32);function v(Q,I,L){let z=a.find(V=>!V.visible);z||(z=c(E,l(2395293,.35)),a.push(z)),z.visible=!0,z.userData.age=0,z.position.copy(Q),z.position.y+=L*.065,z.rotation.set(-Math.PI/2,Math.atan2(I.x,I.z),0,"YXZ")}let T=new Qt;t.add(T),T.visible=!1;let w=new pn(2,1,44,16),A=w.attributes.position,M=new Ge(new Float32Array(A.count*3),3),k=new Ot(1076357),_=new Ot(3593675),S=new Ot(14811130),b=l(16777215,.89);b.vertexColors=!0;let C=c(w,b,T);C.frustumCulled=!1,C.renderOrder=2;for(let Q=0;Q<A.count;Q++){let I=w.attributes.uv.getY(Q),L=k.clone().lerp(_,I).lerp(S,Wt((I-.77)*6,0,1));M.setXYZ(Q,L.r,L.g,L.b)}w.setAttribute("color",M);let N=new ke(f.geometry,l(15400959,.86),92);N.frustumCulled=!1,N.renderOrder=3,T.add(N);function U(Q,I){if(T.visible=!!Q,!Q)return;T.position.copy(Q.p),T.rotation.y=Math.atan2(Q.dir.x,Q.dir.z);let L=Wt(Math.min(Q.age*5,(Q.duration-Q.age)*3),.01,1);T.scale.set(Q.width,Q.height*L*Q.b.sign,Q.marine?1.5:1);let z=V=>(1-.76*V*V)*(1+.07*Math.sin(17*V+I*6)+.05*Math.cos(36*V-I*8));for(let V=0;V<A.count;V++){let H=w.attributes.uv.getX(V)*2-1,et=w.attributes.uv.getY(V);A.setXYZ(V,H,z(H)*(Math.sin(et*2.06)-.04),-3.6+4.2*et+.29*Math.sin(5*et)-.94*H*H)}A.needsUpdate=!0;for(let V=0;V<N.count;V++){let H=2*(V*.617%1)-1,et=(I*1.65+V*.3627)%1;p.position.set(H,z(H)*(.88+.98*et*(1-et)),.26-H*H+et*.85),p.scale.set(.012,.034,.067).multiplyScalar(1-et*.68),p.updateMatrix(),N.setMatrixAt(V,p.matrix)}N.instanceMatrix.needsUpdate=!0}let G=new Qt;t.add(G),G.visible=!1;let Y=l(11665407,.72),F=l(2735320,.62);for(let Q=0;Q<12;Q++)c(e,Q%3?F:Y,G);function K(Q,I,L,z,V){U(V,I),G.visible=!!(L?.flowing||L?.climbing),G.visible&&(G.position.copy(L.p),G.position.y+=L.sign*.25,G.quaternion.setFromUnitVectors(q(0,0,1),L.climbing?q(0,1,0):L.vel.clone().normalize()),G.children.forEach((H,et)=>{let ft=(et/12+I*1.8)%1,_t=.38*(1-ft),Pt=et*2.4+I*4;H.position.set(Math.cos(Pt)*_t,Math.sin(Pt)*_t*.57,-ft*2.8),H.scale.set(.23,.16,.67).multiplyScalar(1-.76*ft)})),f.count=h.count=z;for(let H=0;H<z;H++){let et=I*1.8+H*2*Math.PI/z,ft=.83+.055*Math.sin(I*3+H);p.position.copy(L.p).add(q(ft*Math.cos(et),L.sign*(.47+.23*Math.sin(et*2+I)),ft*Math.sin(et))),p.scale.set(.073,.097,.073),p.updateMatrix(),f.setMatrixAt(H,p.matrix),p.position.add(q(-.029,.061,.038)),p.scale.setScalar(.032),p.updateMatrix(),h.setMatrixAt(H,p.matrix)}z&&(f.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0);for(let H of r)if(H.visible){let et=H.userData.blob;H.position.copy(et.p),H.position.y+=et.sign*.39,H.scale.setScalar(.82+.025*Math.sin(I*4+et.phase))}for(let H of o)if(H.g.visible){let et=(H.age+=Q)/1.45;if(et>=1){H.g.visible=!1;continue}let ft=1-Math.exp(-12*et);H.petals.opacity=.75*(1-et*et),H.tips.opacity=.9*(1-et*et),H.ring.scale.setScalar(.35+1.25*Math.sqrt(et)),H.g.scale.setScalar(.23+.85*ft),H.blades.forEach((_t,Pt)=>{let vt=Pt*Math.PI/7+et*.26,Lt=Pt%2?.54:.34;_t.position.set(Lt*Math.cos(vt),.12*(1-ft)-.32*et*et,Lt*Math.sin(vt)),_t.scale.set(Lt,.053,.15),_t.rotation.set(0,-vt,(1-ft)*1.2+.16,"YXZ")})}for(let H of a)if(H.visible){let et=(H.userData.age+=Q)/5;H.visible=et<1,H.scale.set(3.1+et,1.7+et,1),H.material.opacity=.34*(1-et)}}return{draw:K,lotus:m,puddle:v,wrap:x,free:y,shells:r,dispose(){n.remove(t);for(let Q of i)Q.dispose();for(let Q of s)Q.dispose();for(let Q of[N,f,h])Q.dispose()}}}var zM=["pool","lotusLake","mirror","spa","oasis","mirrorSky"],Ro=12,FM=[{x:62,z:10,width:3.8,base:-11.8,top:6,exit:8.2},{x:67.2,z:8.98,width:1.45,base:-11.8,top:6,exit:7.2},{x:15.1,z:.52,width:1.1,base:-9.7,top:6,exit:-.9},{x:2.9,z:.2,width:1,base:-5.9,top:0,exit:-.38}];function Ea(n){if(n.sign<0)return;let{x:t,y:e,z:i}=n.p;return FM.find(s=>Math.abs(t-s.x)<s.width&&Math.abs(i-s.z)<1.9&&e>=s.base-1.2&&e<s.top-.38)}function BM(n,t){if(n.swim&&!n.boat)return n.p.y<zt-2?4:2;if(n.climbing||Ea(n))return 1;let{x:e,y:i,z:s}=n.p;for(let r of zM){let o=Gt[r].p;if(Math.abs(i-o.y)<1.5&&Math.hypot(e-o.x,s-o.z)<(r==="spa"||r==="oasis"?6:15))return 1}return t?.25:0}function em(n,t,e,i,s){let r=tm(n),o=new Map,a=new WeakMap,l=null,c=null,u=M=>Math.floor((a.get(M.d)||0)+1e-7);function f(M,k){return u(M)<k?!1:(a.set(M.d,Math.max(0,a.get(M.d)-k)),!0)}function h(M){return M.climbing||M.boat||M.swim&&M.p.y<zt-.85||M.waterJumps>=Ro+2||M.waterJumps>=2&&!f(M,1)?!1:(l&&(l.riding=!1),M.swim=!1,M.jet=0,M.flowing=!1,r.lotus(M),!0)}function p(M){let k=Ea(M);return!k||M.climbing||M.boat?!1:(l&&(l.riding=!1),M.climbing=k,M.swim=M.floor=!1,M.jet=0,M.waterJumps=0,M.vel.set(0,0,0),M.cast=0,!0)}function x(M,k,_,S){let b=_&&!M.flowHeld;if(M.flowHeld=_,M.boat||M.climbing||l?.riding){M.flowing=!1;return}if(M.swim){M.flowing=_,_&&!k.lengthSq()&&k.set(Math.sin(M.facing),0,Math.cos(M.facing));return}M.floor?(M.jet=0,_&&k.lengthSq()&&M.rushLeft<=0&&f(M,1)&&(M.rushLeft=1.2),M.flowing=_&&k.lengthSq()>0&&M.rushLeft>0,M.flowing&&(M.rushLeft=Math.max(0,M.rushLeft-S))):(b&&!M.jet&&f(M,1)&&(M.jet=.48,M.jetDir=k.lengthSq()?k.clone().normalize():q(Math.sin(M.facing)*M.sign,0,Math.cos(M.facing)),M.vel.y=4.55*M.sign,M.cast=0,s(M.p,8906730,6)),M.flowing=M.jet>0,M.jet>0&&(k.copy(M.jetDir),M.jet=Math.max(0,M.jet-S)))}function y(M,k){if(l||M.boat||M.climbing||!f(M,6))return!1;let _=!!M.swim;return l={b:M,dir:k.clone().normalize(),p:M.p.clone(),marine:_,age:0,duration:_?3:2.2,width:_?6.4:4.1,height:_?2.6:1.56,riding:!0,wet:0},M.floor=M.swim=M.flowing=!1,M.jet=0,M.vel.set(0,0,0),M.cast=0,!0}function g(M,k=!0){o.has(M)&&(o.delete(M),r.free(M),M.mode==="bubble"&&(k&&s(M.p,8445420,9),M.body.rotation.z=0,i(M),M.vel.y=M.sign*2.9))}function m(M,k){if(o.has(k))return g(k),"pop";if(!(!k||M===k||k.sign!==M.sign||k.distant||k.riding||k.host||k.mode==="player"||k.mode==="held"||k.p.distanceTo(M.p)>21))return o.size>=12&&g(o.keys().next().value),k.pair?.pair===k&&i(k.pair),i(k),k.mode="bubble",k.task="\u6C34\u6CE1\u91CC\u6253\u6EDA",o.set(k,{base:k.p.y,age:0}),r.wrap(k),"wrap"}function E(M,k,_){for(let[S,b]of o){if(S.mode!=="bubble"||S.p.distanceTo(M.p)>36||(b.age+=k)>36){g(S);continue}let C=S.p.clone().sub(M.p),N=C.length();N<2.25&&(C.y=0,S.vel.addScaledVector(C.normalize(),k*8*(2.25-N)),S.vel.x+=M.vel.x*k*2,S.vel.z+=M.vel.z*k*2);for(let Y of o.keys()){if(Y===S)continue;C.copy(S.p).sub(Y.p);let F=C.length();F<1.55&&S.vel.addScaledVector(F?C.normalize():q(Math.cos(S.phase),0,Math.sin(S.phase)),k*(1.55-F)*17)}let U=ce(S.p,S.sign,1);U&&Math.abs(U.y-b.base)<3&&(b.base=U.y);let G=b.base+S.sign*(1.25+.43*Math.sin(_*1.75+S.phase));S.vel.y+=(G-S.p.y)*k*6,S.vel.multiplyScalar(Math.exp(-k*1.35)).clampLength(0,9),S.p.addScaledVector(S.vel,k),S.body.rotation.z=Math.sin(_*1.75+S.phase)*.87+b.age*.84,S.facing+=k*.92}}function v(M){let k=l,{b:_,p:S,dir:b}=k;k.age+=M,S.addScaledVector(b,M*(k.marine?13:9)),S.x=Wt(S.x,2-qe,qe-2),S.z=Wt(S.z,2-Xe,Xe-2);let C=ce(S,_.sign,1.1),N=_.sign>0?Math.max(zt,C?.y??mn(S.x,S.z)):C?.y??S.y;S.y+=Wt(N-S.y,-M*11,M*14),_.sign>0&&(S.y=Math.max(S.y,mn(S.x,S.z)));let U=k.height*Math.min(1,k.age*5,(k.duration-k.age)*3);k.riding&&(_.p.copy(S),_.p.y+=_.sign*U,Ye(_.p,_.sign),_.waterJumps=0);for(let G of[t,e])for(let Y of G){if(Y===_||Y.distant||Y.host||Y.worry||Y.riding||Y.sign!==_.sign||["player","held"].includes(Y.mode))continue;let F=G===e,K=F?Y.obj.position:Y.p,Q=K.x-S.x,I=K.z-S.z;Math.abs(Q*b.z-I*b.x)>k.width||Math.abs(Q*b.x+I*b.z)>1.7||Math.abs(K.y-S.y)>k.height+1.7||(!F&&Y.mode!=="air"&&Y.mode!=="bubble"&&(Y.pair?.pair===Y&&i(Y.pair),i(Y),Y.task="\u4E58\u6D6A"),F&&(Y.cool=.8),Y.vel.copy(b).multiplyScalar(k.marine?14:10),Y.vel.y=Wt((S.y+_.sign*(U+.64)-K.y)*5,-5,9))}(k.wet-=M)<=0&&(!k.marine&&C&&Math.abs(S.y-C.y)<.42&&r.puddle(S,b,_.sign),k.wet=.24),k.age>=k.duration&&(s(S,8906730,22),l=null)}function T(M,k){if(M.climbing){let _=M.climbing;return M.p.x+=(_.x-M.p.x)*(1-Math.exp(-k*5)),M.p.z+=(_.z+.42-M.p.z)*(1-Math.exp(-k*6)),M.p.y+=k*8.4,M.p.y>=_.top&&(M.p.set(_.x,_.top,_.exit),M.floor=!0,M.climbing=null,M.squish=.35,s(M.p,7527917,14)),!0}return l?.b===M&&l.riding?(M.vel.set(0,0,0),!0):!1}function w(){l=null;for(let M of o.keys())g(M,!1);c=null}function A(M,k,_,S){let b=_?.mode==="player"&&_.d.gift==="\u5FA1\u6C34"?_:null;if(c&&c!==b&&w(),c=b,c){let C=BM(_,S);C&&a.set(_.d,Math.min(Ro,(a.get(_.d)||0)+M*C)),_.fillRate=C,l&&v(M),E(_,M,k)}r.draw(M,k,c,c?u(c):0,l)}return{count:u,leap:h,flow:x,climb:p,wave:y,move:T,bubble:m,pop:g,reset:w,update:A,art:r,get tide(){return l},dispose(){w(),r.dispose()}}}var Fu=q(0,1,0),Aa=[];function Xs(n,t,e,i,s,r=null){let o=Aa.find(a=>a.x===n&&a.z===t&&a.base===i);o?Object.assign(o,{r:e,top:s,profile:r}):Aa.push({x:n,z:t,r:e,base:i,top:s,profile:r})}function Bu(n,t,e,i,s,r){Aa.push({x:n,z:t,w:e,d:i,base:s,top:r})}for(let[n,t,e]of Sa)Xs(n,t,e,-5.8,0);for(let[n,t,e]of Lu)Xs(n,t,e,n<0?4:n>10?6:0,n>10?10.35:n<0?9.2:9.6);Bu(-5,-4.33,2,.17,0,9.56);function Vu(n,t){if(!n.profile)return n;let e=n.profile,i=1;for(;i<e.length-1&&e[i].y<t;)i++;let s=e[i-1],r=e[i],o=Wt((t-s.y)/(r.y-s.y),0,1);return{x:s.x+(r.x-s.x)*o,z:s.z+(r.z-s.z)*o,r:s.r+(r.r-s.r)*o}}function VM(n,t){if(n.sign<0)return null;for(let e of Aa){if(n.p.y<e.base-.08||n.p.y>=e.top-.02)continue;let{x:i,z:s,r}=Vu(e,n.p.y),o=t.x-i,a=t.z-s,l;if(r){if(o*o+a*a>(r+.34)**2)continue;l=q(o,0,a).normalize()}else{if(Math.abs(o)>e.w+.32||Math.abs(a)>e.d+.32)continue;l=Math.abs(o)-e.w>Math.abs(a)-e.d?q(Math.sign(o),0,0):q(0,0,Math.sign(a))}if(n.vel.dot(l)<-.4*Math.hypot(n.vel.x,n.vel.z))return{s:e,n:l}}return null}function nm(n,t){let{s:e,n:i}=n.cling,s=Wt(-n.vel.dot(i)*n.sign,-13,13),r=Wt(-i.z*n.vel.x+i.x*n.vel.z,-5,5);n.p.y=Wt(n.p.y+s*t,e.base,e.top);let{x:o,z:a,r:l}=Vu(e,n.p.y);l?(i.applyAxisAngle(Fu,-r*t/(l+.14)),n.p.x=o+i.x*(l+.14),n.p.z=a+i.z*(l+.14)):i.z?(n.p.z=a+i.z*(e.d+.13),n.p.x=Wt(n.p.x+i.z*r*t,o-e.w,o+e.w)):(n.p.x=o+i.x*(e.w+.13),n.p.z=Wt(n.p.z-i.x*r*t,a-e.d,a+e.d));let c=n.p.y>=e.top&&s>0;(n.p.y<=e.base&&s<0||c&&e.top===0)&&(n.p.addScaledVector(i,.26),n.cling=null,n.floor=!0),n.vel.y=0}var Gu=new Map($i.map(n=>[n,[]])),rm=new Map;for(let n of gs){let t=[1,-1].map(e=>{let i=e>0?n.a:n.b,s=$i.find(a=>a.sign===n.sign&&a.p.distanceTo(i)<=a.r&&a.p.y===i.y),r=Math.atan2(i.z-s.p.z,i.x-s.p.x),o={deck:s,bridge:n,p:i,angle:r,dir:q(e*n.ux,0,e*n.uz)};return Gu.get(s).push(o),o});t[0].other=t[1],t[1].other=t[0],rm.set(n,t)}var im=2*Math.PI;function GM(n,t,e){let i=t.x-n.p.x,s=t.z-n.p.z,r=Math.atan2(s,i),o=(i*e.z-s*e.x)/(Math.hypot(i,s)*e.length()),a=o<0?-1:1,l={kind:"rim",deck:n,a:r,turn:a,arc:1/0};for(let c of Gu.get(n)){let u=c.angle-r,f=Math.atan2(Math.sin(u),Math.cos(u)),h=Math.abs(o)<.24||Math.abs(f)*n.r<c.bridge.w*.5?Math.sign(f)||1:a,p=(u*h+im)%im;p<l.arc&&Object.assign(l,{exit:c,turn:h,arc:p})}return l}function om(n,t=0){return{kind:"bridge",exit:n,d:t}}function sm(n,t,e){let i=t.clone().sub(n.p),s=i.length();return s>1e-6&&(i.divideScalar(s),n.p.addScaledVector(i,Math.min(e,s)),n.shadowDir=i),Math.max(0,e-s)}function mc(n,t){for(;t>1e-7&&n.glide;){let e=n.glide,{exit:i}=e;if(e.kind==="rim"){let s=e.deck.r-.28,r=Math.min(e.arc,t/s);e.arc-=r,e.a+=r*e.turn,t-=r*s;let o=Math.cos(e.a),a=Math.sin(e.a);n.p.copy(e.deck.p).addScaledVector(q(o,0,a),s),n.shadowDir=q(-a*e.turn,0,o*e.turn),e.arc<1e-6&&(e.kind="mouth")}else if(e.kind==="mouth")t=sm(n,i.p,t),n.p.distanceToSquared(i.p)<1e-9&&(n.glide=om(i));else if(e.kind==="bridge"){let s=Math.min(t,i.bridge.len-e.d);if(e.d+=s,t-=s,n.p.lerpVectors(i.p,i.other.p,e.d/i.bridge.len),e.offset&&(e.offset.multiplyScalar(Math.exp(-s*2.8)),n.p.add(e.offset)),n.shadowDir=i.dir,e.d>=i.bridge.len-1e-7){let r=i.other.deck;n.glide={kind:"land",deck:r,goal:i.other.p.clone().addScaledVector(i.dir,.72)},n.sign>0&&(n.safe=r.p)}}else t=sm(n,e.goal,t),n.p.distanceToSquared(e.goal)<1e-9&&(n.glide=null)}return n.vel.y=0,!0}function HM(n,t){let e=n.vel.clone().setY(0).normalize(),i=null,s=1/0;for(let r of $i){if(r===t||r.sign!==n.sign)continue;let o=r.p.clone().sub(n.p),a=o.y,l=o.dot(e),c=Math.abs(o.x*e.z-o.z*e.x);if(l<=.8||l-r.r>36||Math.abs(a)>18||c>r.r+l*.12||c>l*.8||(r.id==="cave"||r.id==="pool")&&t.p.y>r.p.y+3)continue;let u=Math.max(0,l-r.r)+c*1.6+Math.abs(a)*.65;if(u>=s)continue;let f=n.p.clone().addScaledVector(e,l).setY(r.p.y);if(f.addScaledVector(e,-r.r*.63).sub(r.p).clampLength(0,r.r-.68).add(r.p),Ye(f,n.sign),f.distanceTo(r.p)>r.r-.4)continue;s=u;let h=n.p.distanceTo(f);i={deck:r,to:f,from:n.p.clone(),t:0,duration:Wt(Math.max(h/39,Math.abs(a)/18),.25,1.12)}}return i}function am(n,t,e){let i=t.to.y-t.from.y,s=Wt(Math.abs(i)/5,0,1),r=e+(i>0?-1:1)*e*(1-e)*s,o=i>0?1-(1-e)**3:e**3;return n.lerpVectors(t.from,t.to,r),n.y=t.from.y+i*(e+(o-e)*s)+Math.sin(Math.PI*e)*t.duration*3.4*t.deck.sign,n}function gc(n,t){let e=n.crossing;return e.t=Math.min(1,e.t+t/e.duration),am(n.p,e,e.t),n.floor=!1,n.vel.y=0,e.t>=1&&(n.crossing=null,n.floor=!0,n.sign>0&&(n.safe=e.deck.p)),!0}function zu(n,t){return t!==n&&!t.distant&&!t.pet&&t.sign===n.sign&&t.mode!=="player"&&n.p.distanceToSquared(t.p)<=42**2}function lm(n,t,e,i=0,s=1/0){let r=null,o=q(),a=q(),l=new Li;for(let c of e){if(!zu(n,c)||i&&c.p.y>i)continue;o.copy(c.p),o.y+=c.sign*.37;let u=o.distanceTo(t.origin);u>=s||t.distanceSqToPoint(o)>(.51+u*.009)**2||(r={host:c,p:c.p.clone(),name:c.d.name||"\u4F19\u4F34"},s=u)}if(n.sign<0)return r;for(let c of Aa){if(i&&c.base>i||Math.hypot(c.x-n.p.x,c.z-n.p.z)>43)continue;let u=Vu(c,c.top);if(c.r){let x=q(c.x,c.base,c.z),y=q(u.x,i?Math.min(i,c.top):c.top,u.z);if(t.distanceSqToSegment(x,y,a,o)>(c.r+.24)**2)continue}else if(l.min.set(c.x-c.w,c.base,c.z-c.d),l.max.set(c.x+c.w,c.top,c.z+c.d),!t.intersectBox(l,a)||i&&a.y>i)continue;let f=a.distanceTo(t.origin);if(f>=s||f<.25)continue;let h=q(c.x,c.base,c.z);if(c.r){let x=t.origin.clone().sub(h).setY(0).normalize();x.lengthSq()||(x.z=1),h.addScaledVector(x,c.r+.52)}else h.x=Wt(a.x,c.x-c.w,c.x+c.w),h.z=Wt(a.z,c.z-c.d,c.z+c.d),Math.abs(h.x-c.x)-c.w>Math.abs(h.z-c.z)-c.d?h.x+=Math.sign(h.x-c.x)*.55:h.z+=Math.sign(h.z-c.z||1)*.55;Ye(h,n.sign);let p=ce(h,n.sign,.32);!p||Math.abs(p.y-h.y)>.4||h.distanceTo(n.p)>42||h.distanceTo(n.p)<.65||(h.y=p.y,r={p:h,name:c.r?c.base<0?"\u77F3\u67F1\u65C1":"\u6811\u4E0B":"\u5899\u8FB9"},s=f)}return r}function cm(n,t,e){if(!n.shading||!t||n.host)return!1;let i=t.p.clone();if(t.host){let r=n.p.clone().sub(i).setY(0).normalize();r.lengthSq()||(r.z=1);let o=i.clone().addScaledVector(r,.84),a=ce(o,n.sign,.32);a&&Math.abs(a.y-o.y)<.4&&i.copy(o).setY(a.y)}Ye(i,n.sign);let s=ce(i,n.sign,.16);n.floor=!!s&&Math.abs(s.y-i.y)<.18,n.floor&&(i.y=s.y,n.sign>0&&(n.safe=i.clone())),n.cling=n.glide=n.shadowDir=n.crossing=null,n.vel.set(0,0,0),e(n.p,4728689,9);for(let r=1;r<10;r++)e(n.p.clone().lerp(i,r/10),7751854,2);return n.p.copy(i),e(i,13014527,10),!0}function hm(n,t,e){if(!e){let i=9;for(let s of t){if(!zu(n,s))continue;let r=n.p.distanceTo(s.p);r<i&&(i=r,e=s)}}return!e||!zu(n,e)?!1:(n.host=e,n.attachedTime=0,n.shading=!0,n.cast=1/0,n.cool=n.kick=0,n.cling=n.glide=n.crossing=n.shadowDir=null,n.vel.set(0,0,0),n.p.copy(e.p),n.floor=!1,!0)}function um(n,t,e){let i=n.host;if(!t.includes(i)||i.distant||i.sign!==n.sign){Hu(n);return}n.p.copy(i.p),n.attachedTime+=e;let s=(n.attachedTime+.7)%5;if(i.mode!=="player"&&s>1&&s<2.5){let r=Math.sin((s-1)*Math.PI/1.5);i.body.rotation.y+=(i.facing+2.38*r-i.body.rotation.y)*(1-Math.exp(-e*19))}if(i.floor&&n.sign>0){let r=ce(n.p,n.sign);r?.s.r&&(n.safe=r.s.p)}}function dm(n,t,e=!0){if(n.crossing)return gc(n,t);if(n.cling)return nm(n,t),!0;if(!n.floor)return!1;let i=Math.hypot(n.vel.x,n.vel.z);if(!i)return!0;let s=i*t;if(n.glide)return mc(n,s);n.shadowDir=null;let r=ce(n.p,n.sign,.12),o=r?.s;if(!o||o.wild||o.dock||Math.abs(r.y-n.p.y)>.32)return!1;if(!o.r){let[f,h]=rm.get(o),p=n.vel.dot(f.dir)>=0?f:h,x=Wt(n.p.clone().sub(p.p).dot(p.dir),0,o.len),y=n.p.clone().sub(p.p).addScaledVector(p.dir,-x).setY(0);return n.glide={...om(p,x),offset:y},mc(n,s)}let a=n.p.clone().addScaledVector(n.vel,t),l=o.r-.28,c=a.distanceToSquared(o.p)>=l*l&&a.distanceToSquared(o.p)>=n.p.distanceToSquared(o.p);if(c&&n.surge&&(n.crossing=HM(n,o),n.crossing))return gc(n,t);let u=.65*i;for(let f of Gu.get(o)){let h=f.p.clone().sub(n.p);h.lengthSq()<.54**2&&n.vel.dot(f.dir)>u&&h.dot(f.dir)>-.08&&(u=n.vel.dot(f.dir),n.glide={kind:"mouth",exit:f})}return n.glide?mc(n,s):c?(n.glide=GM(o,n.p,n.vel),mc(n,s)):(n.cling=e?VM(n,a):null,n.cling?(n.floor=!1,nm(n,t),!0):(n.p.copy(a),n.p.y=o.p.y,n.vel.y=0,n.sign>0&&(n.safe=o.p),!0))}function Hu(n,t=!1){if(n?.shading){if(n.host){let e=n.host;n.host=null,t&&(n.vel.y=8.6*n.sign,n.floor=!1,e.squish=.45,e.blink=-.08,n.p.x+=.59*Math.cos(e.facing)*n.sign,n.p.z-=.59*Math.sin(e.facing))}if(n.surge=!1,n.shading=!1,n.glide=n.shadowDir=null,n.cast=n.cool=0,n.vel.x=n.vel.z=0,n.cling){let{n:e}=n.cling;n.p.addScaledVector(e,.33),n.cling=null,n.floor=!1,t&&(n.vel.copy(e).multiplyScalar(8),n.vel.y=8.2*n.sign,n.kick=.24)}else t&&n.floor&&(n.vel.y=8*n.sign,n.floor=!1)}}function fm(n,t,e){return new Je({uniforms:{time:{value:0}},vertexShader:`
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
    }`})}var Wu=fm("vec3(.003,.001,.009)","vec3(.036,.008,.092)","vec3(.32,.14,.65)"),qu=fm("vec3(.05,.004,.026)","vec3(.46,.06,.17)","vec3(.98,.46,.62)");function WM(n){let t=new pn(1,1,1,48),e=new Je({transparent:!0,side:Pe,depthWrite:!1,uniforms:{progress:{value:0},span:{value:0}},vertexShader:`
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
      }`}),i=new Yt(t,e),s=q(),r=q();i.frustumCulled=!1,i.visible=!1,n.add(i);let o=null,a=0;return{draw(l,c){if(l&&l!==o){o=l,s.subVectors(l.to,l.from).cross(Fu).normalize();let u=t.attributes.position;for(let f=0;f<u.count;f++){let h=t.attributes.uv.getY(f);am(r,l,h).addScaledVector(s,f%2?.94:-.94),u.setXYZ(f,r.x,r.y+.045,r.z)}u.needsUpdate=!0,e.uniforms.span.value=l.duration}o&&(a=l?l.t*l.duration:a+c,i.visible=a<o.duration+.38,e.uniforms.progress.value=a/o.duration,i.visible||(o=null))},dispose(){n.remove(i),t.dispose(),e.dispose()}}}function pm(n){let t=WM(n),e=new Ke(1,12,9),i=200,s=new zs(new Float32Array(i*4),4);e.setAttribute("tint",s);let r=new Je({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),o=new ke(e,r,i);o.count=0,o.frustumCulled=!1,o.instanceMatrix.setUsage(Wi),n.add(o);let a=new ye,l=[],c=q(),u=q(),f=q(),h=q(),p=new Ot(1379366),x=new Ot(6701206),y=new Ot(12887295),g=0,m=null,E=q(),v=q(),T=q(1,0,0),w=new Qt,A=new ne({color:12882431,transparent:!0,depthWrite:!1,side:Pe}),M=new Yt(new Hi(.65,32),new ne({color:3674973,transparent:!0,opacity:.64,depthWrite:!1,side:Pe})),k=new ui(.64,.7,32,1,0,2.53);M.rotation.x=-Math.PI/2,w.add(M);for(let b of[0,Math.PI]){let C=new Yt(k,A);C.rotation.set(-Math.PI/2,0,b),w.add(C)}w.visible=!1,n.add(w);function _(b,C=1,N=!1){w.visible=!!b,b&&(w.position.copy(b.p),w.position.y+=.084*C,w.rotation.y=g*2.4,w.scale.setScalar((N?1:1.16)+.09*Math.sin(g*5)),A.opacity=.8+.2*Math.sin(g*5))}function S(b,C,N,U,G=null,Y=C){G?a.identity().lookAt(G,E,Math.abs(G.y)>.99?T:Fu).scale(v.set(C,C,Y)):a.makeScale(C,C,C),a.setPosition(b),s.setXYZW(o.count,N.r,N.g,N.b,U),o.setMatrixAt(o.count++,a)}return{highlight:_,update(b,C){g+=C,Wu.uniforms.time.value=g,t.draw(b?.crossing,C);let N=(b?.shading||b?.crossing)&&!b.host&&b.root.visible;if(o.count=0,N){let F=b.cling?.n||h.set(0,b.sign,0);c.copy(b.p).addScaledVector(F,.48),(m!==b||l.length&&l[0].p.distanceToSquared(c)>4)&&(l.length=0),m=b,(!l.length||c.distanceToSquared(l[0].p)>.01)&&l.unshift({p:c.clone(),n:F.clone(),time:g})}for(;l.length&&g-l.at(-1).time>.3;)l.pop();if(!l.length)return;let U=b?.crossing?8.4:3.6,G=0,Y=.1;for(let F=1;F<l.length&&Y<U;F++){let K=l[F-1],Q=l[F],I=K.p.distanceTo(Q.p);for(h.subVectors(Q.p,K.p).normalize(),f.crossVectors(K.n,h),f.lengthSq()<.001&&f.set(1,0,0),f.normalize();Y<=G+I&&Y<U;){let L=(Y-G)/I,z=Y/U,V=g-K.time+L*(K.time-Q.time),H=(1-z)*Wt(1-V/.3,0,1),et=Y*2.4-g*5;c.lerpVectors(K.p,Q.p,L).addScaledVector(K.n,.13*z*Math.sin(et)),S(c,.15+.33*H,p,.42*H);for(let ft of[-1,1]){let _t=et+ft*.9;u.copy(c).addScaledVector(f,ft*(.38+.14*Math.sin(_t))*Math.sqrt(1-z)).addScaledVector(K.n,.1+ft*.19*Math.cos(_t)+z*.3),S(u,.1+.16*H,x,.22*H),u.addScaledVector(f,ft*.085),S(u,.006+.029*H,y,.74*H,h,.18)}Y+=U/36}G+=I}if(N){let F=b.cling?.n||h.set(0,b.sign,0);c.copy(b.p).addScaledVector(F,.48),S(c,.79+.045*Math.sin(g*5),x,.17);for(let K=0;K<14;K++){let Q=(g*.85+K/14)%1,I=K*2.4+g*1.5;u.set(.48*Math.cos(I),.96*Q-.36,.48*Math.sin(I)).applyQuaternion(b.root.quaternion).add(c),S(u,.036*Math.sin(Q*Math.PI),K%3?x:y,.76*(1-Q),F,.1)}}o.instanceMatrix.needsUpdate=s.needsUpdate=!0},dispose(){t.dispose(),n.remove(o,w),e.dispose(),r.dispose(),o.dispose(),M.geometry.dispose(),M.material.dispose(),k.dispose(),A.dispose()}}}function mm(n,t){let e=n.clone();return Ye(e,t),e.distanceToSquared(n)<1e-4}function Xu(n,t,e=0){let{origin:i,direction:s}=n,r=null;for(let o of ku){if(o.sign!==t.sign)continue;let a=o.p?.y,l=0;if(!o.r){let f=(o.b.y-o.a.y)/o.len;a=o.a.y+((i.x-o.a.x)*o.ux+(i.z-o.a.z)*o.uz)*f,l=(s.x*o.ux+s.z*o.uz)*f}if(Math.abs(s.y-l)<1e-6)continue;let c=(a-i.y)/(s.y-l);if(c<=0||c>270||r&&c>=r.distance)continue;let u=n.at(c,q());e&&u.y>e||Iu(o,u.x,u.z,-.18)===null||u.distanceTo(t.p)<1.2||mm(u,t.sign)&&(r={p:u,distance:c,name:o.name})}return r}function gm(n,t){let e=new Qt,i=new ne({color:1779752,transparent:!0,depthWrite:!1}),s=new Hi(1,24);for(let h=0;h<17;h++){let p=new Yt(s,i),x=h*2.4,y=h?.43+h%5*.08:0;p.position.set(y*Math.cos(x),0,y*Math.sin(x)),p.rotation.x=-Math.PI/2,p.scale.setScalar(h?.035+h%4*.035:.54),e.add(p)}let r=new Yt(new ui(.25,.31,4),new ne({color:12011570}));r.rotation.x=-Math.PI/2,r.position.y=.012,e.add(r),n.add(e),e.visible=!1;let o=null;function a(){o=null,e.visible=!1}function l(h,p){t(h.p,2306352,20),h.p.copy(p),h.safe=p.clone(),h.vel.set(0,0,0),h.floor=!0,h.cool=0,h.cast=.34,h.squish=.28,t(h.p,2570551,18)}function c(h,p){if(h.d.gift!=="\u7F29\u5730"||!p||!mm(p.p,h.sign))return!1;let x=ce(h.p,h.sign,.32);if(a(),x){let y=h.p.clone().setY(x.y);o={b:h,p:y,life:8,sign:h.sign},e.position.copy(y),e.position.y+=h.sign*.07,e.rotation.z=h.sign===1?0:Math.PI,e.visible=!0}return l(h,p.p),!0}function u(h){return!o||o.b!==h?!1:(h.sign=o.sign,l(h,o.p),a(),!0)}function f(h,p){if(o){if(h!==o.b||h.mode!=="player"||(o.life-=p)<=0){a();return}i.opacity=Math.min(.87,o.life),e.scale.setScalar(Math.min(1,o.life*2))}}return{cross:c,back:u,tick:f,clearMark:a,get remaining(){return o?.life||0},dispose(){n.remove(e),i.dispose(),s.dispose(),r.material.dispose(),r.geometry.dispose()}}}var qM=Math.PI*2,$u=q(0,1,0);function xc(n,t,e){let i=new Qt,s=new Ne,r=48,o=new Ge(new Float32Array(t*(r+1)*6),3);o.setUsage(Wi);let a=[];for(let p=0;p<t;p++)for(let x=0;x<r;x++){let y=2*(p*(r+1)+x);a.push(y,y+1,y+2,y+2,y+1,y+3)}s.setIndex(a),s.setAttribute("position",o);let l=new ne({color:15794169,transparent:!0,opacity:.72,side:Pe,depthWrite:!1}),c=new Yt(s,l);c.frustumCulled=!1;let u=new ke(new hi(1),new ne,e);u.frustumCulled=!1,u.instanceMatrix.setUsage(Wi);for(let p=0;p<e;p++)u.setColorAt(p,new Ot([5863786,10992263,12879445,16771779][p%4]));let f=new Te;i.add(c,u),i.visible=!1,n.add(i);function h(p,x,y,g,m=1){i.visible=!0,i.position.copy(p),i.quaternion.setFromUnitVectors($u,x),i.scale.setScalar(m);let E=g==="ride",v=g==="vortex",T=g==="blast",w=g==="pull";for(let A=0;A<t;A++)for(let M=0;M<=r;M++){if(E){let Y=M/r,F=A*qM/t+y*4.7-Y*4.35,K=.25+.56*Y+.06*Math.sin(5*y+A),Q=.58-Y*.94,I=.044*Math.sin(Y*Math.PI),L=2*(A*(r+1)+M);o.setXYZ(L,K*Math.cos(F),Q-I,K*Math.sin(F)),o.setXYZ(L+1,(K+I)*Math.cos(F),Q+I,(K+I)*Math.sin(F));continue}let k=M/r,_=(A/t+y*(v?.31:w?-.82:.82)+1)%1,S=T?A/t:Wt(_*1.45-.45+k*.45,0,1),b=A*2.4+(k-.5)*(v?4.5:T?3.2:1.7)+y*(v?3.5:2),C=T?.93+A*.023:v?.55+S*1.65+.17*Math.sin(A*2.3+y):.24+1.55*S,N=T?.05+.118*S:S*(v?5.2:10),U=Math.sin(k*Math.PI)*(T?.019:v?.083:.066)*(T?1:Math.sin(Math.PI*S)),G=2*(A*(r+1)+M);o.setXYZ(G,C*Math.cos(b),N-U,C*Math.sin(b)),o.setXYZ(G+1,(C+U)*Math.cos(b),N+U,(C+U)*Math.sin(b))}o.needsUpdate=!0;for(let A=0;A<e;A++){let M=(A*.618+y*(v?.37:.92)+A*.002)%1,k=w?1-M:M,_=A*2.4+y*3.75,S=(v?1:0)+k*1.6;if(f.position.set(S*Math.cos(_),k*(v?5:10),S*Math.sin(_)),E){let b=A*2.4+y*5,C=.41+.55*M;f.position.set(C*Math.cos(b),.48-M*.98,C*Math.sin(b))}f.rotation.set(_,y*4+A,y*6),f.scale.set(.123,.027,.056).multiplyScalar(Math.sin(M*Math.PI)),f.updateMatrix(),u.setMatrixAt(A,f.matrix)}u.instanceMatrix.needsUpdate=!0}return{draw:h,hide(){i.visible=!1},dispose(){n.remove(i),s.dispose(),l.dispose(),u.geometry.dispose(),u.material.dispose(),u.dispose()}}}function xm(n,t,e,i){let s=xc(n,13,42),r=xc(n,8,20),o=xc(n,6,0),a=xc(n,3,8),l=null,c=null,u=null,f=null,h=0,p=q(),x=q(),y=q(),g=q();function m(b){return b.fly=!b.fly,b.vel.y=0,b.bank=0,b.fly&&(b.floor=!1,b.p.y+=.6*b.sign,v(b)),b.fly}function E(b,C,N){if(!C){f=null;return}(!f||f.b!==b||f.kind!==C)&&(f={b,kind:C,dir:q(),kicked:!1}),f.dir.copy(N).normalize()}function v(b){u={p:b.p.clone(),sign:b.sign,age:0}}function T(b,C,N=null){let U=ce(b,C,.55);if(!U||Math.abs(b.y-U.y)>.65)return!1;let G=b.clone().setY(U.y);return Ye(G,C),ce(G,C,.3)?(c={center:G,sign:C,borrower:N,life:12,turns:new WeakMap,invite:0},!0):!1}function w(b,C,N){if(C){b.cool=.55;return}b.mode!=="air"&&(b.pair?.pair===b&&i(b.pair),i(b)),b.task=N}function A(b,C,N,U){let{b:G,kind:Y,dir:F}=f;if(G.sign!==b.sign)return!1;x.copy(N).sub(G.p);let K=x.dot(F),Q=x.lengthSq(),I=Y==="pull";if(Q>11**2||Math.abs(x.y)>4&&Math.abs(F.y)<.42||!I&&(K<-.45||Q-K*K>(1.5+K*.3)**2)||I&&Math.abs(x.y)>3.1&&Math.hypot(x.x,x.z)<3)return!1;if(w(b,C,I?"\u88AB\u98CE\u5438\u4F4F":"\u987A\u98CE\u7FFB\u6EDA"),I){let L=h*2.8+(C?0:b.phase);y.set(.98*Math.cos(L),(.86+.18*Math.sin(L*2))*G.sign,.98*Math.sin(L)),y.sub(x).multiplyScalar(5).clampLength(0,11),y.y+=1.8*G.sign}else y.copy(F).multiplyScalar(C?15:10),y.y=G.sign*Wt(3.7+F.y*G.sign*10,2.7,11);return b.vel.lerp(y,1-Math.exp(-U*12)),!0}function M(b,C,N,U,G){let{center:Y,sign:F,turns:K}=c;if(b.sign!==F)return;x.copy(N).sub(Y);let Q=x.y*F,I=Math.hypot(x.x,x.z),L=K.get(b);if(L&&L.wait>h)return;if(!L||L.wait){if(G<=0||Q<-.45||Q>2.4||I>3.2||c.life<.7)return;L={start:h,angle:Math.atan2(x.z,x.x),duration:2.3+(C?.6:b.phase*.17)},K.set(b,L)}if(Q<-.65||I>5||Q>6.5){K.delete(b);return}let z=h-L.start,V=L.angle+z*3.4;if(z>L.duration||c.life<.28){L.wait=h+2,b.vel.set(-Math.sin(V)*1.7,1.7*F,Math.cos(V)*1.7);return}w(b,C,"\u4E58\u65CB\u98CE");let H=.65+Math.min(z*2,3.6)+.26*Math.sin(V),et=.76+H*.34;return y.set(Math.cos(V)*et,H*F,Math.sin(V)*et),y.sub(x).multiplyScalar(9).clampLength(0,12),y.y+=1.4*F,b.vel.lerp(y,1-Math.exp(-U*16)),C||(b.facing=Math.atan2(-x.x*F,-x.z)),!0}function k(b,C){if(h+=b,l=C?.fly&&C.mode==="player"&&C.d.gift==="\u5FA1\u98CE"?C:null,f&&f.b!==C&&(f=null),u&&(u.age+=b)>.45&&(u=null),c&&(c.life-=b)<=0&&(c=null),!c&&!f)return;if(f){let{b:U,dir:G}=f;!f.kicked&&G.y*U.sign<-.71&&U.floor&&!U.fly&&(U.vel.y=12*U.sign,U.floor=!1,f.kicked=!0)}let N=8;for(let U of[t,e]){let G=U===e;for(let Y of U){if(Y.riding||Y.worry||Y.distant||Y.fly||Y.mode==="held"||Y.mode==="player")continue;let F=G?Y.obj.position:Y.p;f&&A(Y,G,F,b)||c&&M(Y,G,F,b,N)&&N--}}if(c&&c.life>1.4&&(c.invite-=b)<=0){let{center:U,sign:G}=c;c.invite=1.15;let Y=t.find(F=>!F.distant&&F.mode==="idle"&&!F.hop&&!F.goal&&F.sign===G&&Math.abs(F.p.y-U.y)<.45&&F.p.distanceTo(U)>3.2&&F.p.distanceTo(U)<7.5);Y&&(Y.path=[],Y.goal=U.clone(),Y.delay=.05,Y.task="\u53BB\u8FFD\u98CE")}}function _(b=!1){if(l&&!b){let{p:C,vel:N,sign:U,body:G}=l,Y=Math.hypot(N.x,N.z);p.set(N.x*.039,U,N.z*.039).normalize(),y.copy(C).addScaledVector($u,U*(G.position.y+.18)).addScaledVector(p,-.52),a.draw(y,p,h,"ride",1+Y*.014)}else a.hide();if(c?s.draw(c.center,p.set(0,c.sign,0),h,"vortex",Math.min(1,c.life*2,(12-c.life)*4)):s.hide(),f){let{b:C,kind:N,dir:U}=f;r.draw(y.copy(C.p).addScaledVector($u,.4*C.sign),N==="pull"?p.set(0,C.sign,0):U,h,N)}else r.hide();u?o.draw(u.p,p.set(0,u.sign,0),h,"blast",u.age*11):o.hide()}function S(b){c?.borrower===b&&(c=null)}return{flight:m,direct:E,blast:v,summon:T,endLoan:S,update:k,draw:_,get storm(){return c},get kind(){return f?.kind},dispose(){a.dispose(),s.dispose(),r.dispose(),o.dispose()}}}function XM(n,t){let e=n.clone();return Ye(e,t),e.distanceToSquared(n)<1e-4}function ym(n,t,e,i,s,r){let o=[],a=new Qt;n.add(a);let l=new Rn({color:4214874,metalness:.32,roughness:.31}),c=new ne({color:16764788}),u=new hi(.5),f=new Ke(1,6,4),h=[l,c].map(I=>{let L=new ke(u,I,18);return L.frustumCulled=!1,L.count=0,a.add(L),L}),p=new Te;function x(I,L,z,V,H){for(let et=0;et<3;et++){let ft=z*3+V*1.9+et*Math.PI*2/3,_t=H?.48:.64;p.position.set(I.x+_t*Math.cos(ft),I.y+L*((H?0:.38)+.21*Math.sin(ft+V)),I.z+_t*Math.sin(ft)),p.rotation.set(.34*Math.cos(ft+V),-ft,.23,"YXZ");for(let[Pt,vt]of h.entries())p.scale.set(Pt?.071:.085,Pt?.173:.13,Pt?.39:.33),p.updateMatrix(),vt.setMatrixAt(vt.count++,p.matrix)}}let y=new ke(f,c,36);y.count=0,y.frustumCulled=!1,a.add(y);let g=[],m=new ye,E=null,v=null,T=null,w=[],A=new ui(.83,1,8);for(let I=0;I<3;I++){let L=new Qt,z=new ne({color:16768915,transparent:!0,depthWrite:!1,side:Pe}),V=new Yt(A,z);V.rotation.x=-Math.PI/2,L.add(V);let H=new ke(u,z,12);H.frustumCulled=!1,L.add(H),a.add(L),L.visible=!1,w.push({group:L,shine:z,halo:V,chips:H,age:1})}function M(I){I.brace=.52;let L=w.shift();w.push(L),L.age=0,L.group.visible=!0,L.group.position.copy(I.p),L.group.position.y+=.065*I.sign,L.group.rotation.z=I.sign<0?Math.PI:0}function k(I){for(let L of w){if(!L.group.visible)continue;let z=(L.age+=I)/.46;if(z>=1){L.group.visible=!1;continue}L.shine.opacity=(1-z)**1.4,L.halo.scale.setScalar(.34+.85*(1-(1-z)**3)),L.halo.rotation.z=z*.45;for(let V=0;V<12;V++){let H=V*Math.PI/6,et=.29+z*(V%2?1.14:.78);p.position.set(et*Math.sin(H),z*(V%3*.42+.49)-z*z*.98,et*Math.cos(H)),p.rotation.set(-.6+z,H,z*5,"YXZ"),p.scale.set(.09,.08,.44*(1-z)),p.updateMatrix(),L.chips.setMatrixAt(V,p.matrix)}L.chips.instanceMatrix.needsUpdate=!0}}function _(I){g.length>=36&&g.shift(),g.push({p:I.clone(),ttl:.31})}function S(I){let L=!I.floor;M(I),I.cast=.52,I.floor=!1,I.vel.y=(L?11:7.8)*I.sign,I.squish=-.19}function b(I,L){if(!L||v)return!1;let z=L.p.clone();return z.y+=I.sign*.035,M(I),v={actor:I,from:I.p.clone(),to:z,t:0,duration:Wt(I.p.distanceTo(z)/105,.32,.86)},I.vel.set(0,0,0),I.floor=!1,r(I.p,16764528,15),!0}function C(I,L){let z=v;if(!z||z.actor!==I)return!1;let V=I.p.clone();z.t=Math.min(1,z.t+L/z.duration);let H=z.t*z.t*(3-2*z.t);I.p.lerpVectors(z.from,z.to,H),I.p.y+=4*H*(1-H)*I.sign*(1.3+z.duration*2),I.sign>0&&(I.p.y=Math.max(I.p.y,mn(I.p.x,I.p.z)));for(let et=0;et<3;et++)_(V.clone().lerp(I.p,et/3));return I.vel.set(0,0,0),z.t===1&&(v=null,I.safe=z.to.clone(),r(I.p,16764528,13)),!0}function N(I,L){if(!L||L===I||L.sign!==I.sign||o.length>=6||L.worry)return!1;let z=!!L.obj,V=z?L.obj.position:L.p;return V.distanceTo(I.p)>26||L.distant||L.pet||L.riding||L.mode==="held"||L.mode==="player"?!1:(o.length||(E=I,T=null),z||(L.pair?.pair===L&&s(L.pair),i(L),L.mode="carried",L.task="\u968F\u91D1\u7247\u8DC3\u8FDB",L.floor=!1),L.riding=!0,o.push({target:L,ball:z,p:V,origin:V.clone()}),!0)}function U(I){let L=t.filter(z=>z!==I&&!z.distant&&!z.pet&&z.sign===I.sign&&!z.riding&&z.p.distanceTo(I.p)<=9).sort((z,V)=>z.p.distanceToSquared(I.p)-V.p.distanceToSquared(I.p));for(let z of L)if(!N(I,z)&&o.length===6)break;return o.length}function G(I,L,z){let V=I.sign;for(let H of[I.p,T,L.origin])if(H)for(let et=0;et<13;et++){let ft=z*Math.PI/3+et*2.4,_t=et===12?0:et<6?1.65:.85,Pt=H.clone().add(q(Math.cos(ft)*_t,0,Math.sin(ft)*_t)),vt=ce(Pt,V,.28);if(vt&&(Pt.y=vt.y,!!XM(Pt,V)))return Pt.y+=V*(L.ball?.47:.18),Pt}return L.origin}function Y(I=null,L=null){for(let z=o.length-1;z>=0;z--){let V=o[z],H=V.target;I&&H!==I||(o.splice(z,1),H.riding=!1,V.ball&&L?(H.vel.copy(L).multiplyScalar(11),H.vel.y+=3*E.sign,H.cool=.55):(V.p.copy(G(E,V,z)),H.sign=E.sign,V.ball?H.vel.set(0,0,0):(s(H),H.visitPoint=H.local&&H.p.distanceTo(H.local.center)>H.local.r?H.p.clone():null)),r(V.p,16762998,4))}o.length||(E=null)}function F(){for(let I of w)I.group.visible=!1;Y(),v=null;for(let I of h)I.count=0;g.length=0,y.count=0}function K(I,L,z){E&&E!==I&&F(),k(z);for(let H of h)H.count=0;if(I&&I.d.gift==="\u5FA1\u91D1"&&I.mode==="player"&&(I.vel.lengthSq()>95&&_(I.p),o.length)){let H=ce(I.p,I.sign,.26);H&&H.s.r&&(T=q(I.p.x,H.y,I.p.z)),o.forEach(({target:et,ball:ft,p:_t},Pt)=>{let vt=Pt%2?1:-1,Lt=Pt>>1,Ft=vt*(1.23+Lt*.59),ct=Lt*1.1-.62,le=I.facing,Dt=I.sign,X=I.p.clone().add(q((Ft*Math.cos(le)-ct*Math.sin(le))*Dt,Dt*(.87+.12*Math.sin(L*3+Pt)-Lt*.24),-Ft*Math.sin(le)-ct*Math.cos(le)));if(_t.lerp(X,1-Math.exp(-z*(v?45:12))),I.aiming||x(_t,Dt,L,Pt,ft),et.sign=Dt,!ft){let nt=.5+.5*Math.sin(L*.85+Pt*2);et.facing=le-vt*(Lt===0?2.52+.35*nt:Lt===1?1.25+1.1*nt:.35+nt)}})}for(let H of h)H.count&&(H.instanceMatrix.needsUpdate=!0);let V=0;for(let H=g.length-1;H>=0;H--){let et=g[H];if(et.ttl-=z,et.ttl<=0){g.splice(H,1);continue}let ft=et.ttl*.57;m.makeScale(ft,ft*.47,ft),m.setPosition(et.p),y.setMatrixAt(V++,m)}y.count=V,V&&(y.instanceMatrix.needsUpdate=!0)}function Q(){n.remove(a),y.dispose(),A.dispose();for(let I of w)I.shine.dispose(),I.chips.dispose();for(let I of h)I.dispose();for(let I of[l,c,u,f])I.dispose()}return{jump:S,dash:b,move:C,board:N,gather:U,unload:Y,reset:F,update:K,dispose:Q,get count(){return o.length},get moving(){return!!v},leaping:I=>v?.actor===I}}var vm="mojing-v1",vc=new Set,yc=[],Be=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3),De=(n=new Date)=>{let t=e=>String(e).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`},Er=n=>{let t=new Date;return t.setDate(t.getDate()-n),De(t)};function $M(){let n=De(),t=(a,l,c,u,f,h,p=[],x="")=>({id:Be(),title:a,project:l,priority:c,due:u,tags:f,done:h,note:x,subtasks:p.map(y=>({id:Be(),title:y[0],done:y[1]})),createdAt:Date.now()-Math.random()*864e5*6,completedAt:h?Date.now()-Math.random()*864e5*3:null,pinnedToday:!1,order:0}),e=[t("\u6574\u7406\u672C\u5468\u9879\u76EE\u590D\u76D8\u6587\u6863","\u5DE5\u4F5C",2,n,["\u590D\u76D8"],!1,[["\u6C47\u603B\u5404\u7EC4\u8FDB\u5EA6",!0],["\u63D0\u70BC\u4E09\u4E2A\u6539\u8FDB\u70B9",!1],["\u53D1\u7ED9\u56E2\u961F\u8BC4\u5BA1",!1]]),t("\u5B8C\u6210\u6C34\u58A8 shader \u8FB9\u7F18\u6655\u67D3\u5B9E\u9A8C","\u521B\u4F5C",2,n,["\u58A8\u5883","\u6280\u672F"],!1,[["\u566A\u58F0\u4FB5\u8680 alpha \u65B9\u6848",!0],["\u5BF9\u6BD4\u4E09\u79CD\u98DE\u767D\u7B14\u89E6",!1]],"\u8FDC\u5C71\u526A\u5F71\u7684\u6BDB\u8FB9\u51B3\u5B9A\u6574\u5E45\u753B\u7684\u6C14\u8D28\uFF0C\u4ECA\u5929\u5FC5\u987B\u5B9A\u7A3F\u3002"),t("\u7ED9\u6BCD\u4EB2\u56DE\u7535\u8BDD","\u65E5\u5E38",1,n,["\u5BB6\u4EBA"],!1),t("\u9605\u8BFB\u300A\u9020\u5883\u300B\u7B2C\u4E09\u7AE0\u5E76\u505A\u7B14\u8BB0","\u5B66\u4E60",1,Er(-1),["\u9605\u8BFB"],!1,[["\u8BFB 30 \u9875",!1],["\u6458\u5F55\u4E09\u6BB5",!1]]),t("\u4FEE\u590D\u5E73\u677F\u7AEF\u6447\u6746\u6F02\u79FB\u95EE\u9898","\u521B\u4F5C",2,Er(1),["\u58A8\u5883","bug"],!1,[],"touchend \u540E\u901F\u5EA6\u672A\u6E05\u96F6\u5BFC\u81F4"),t("\u91C7\u8D2D\u4E0B\u5468\u98DF\u6750\u4E0E\u5496\u5561\u8C46","\u65E5\u5E38",0,Er(-2),["\u91C7\u8D2D"],!1),t("\u51C6\u5907\u5B63\u5EA6 OKR \u5BF9\u9F50\u4F1A\u6750\u6599","\u5DE5\u4F5C",1,Er(-3),["\u4F1A\u8BAE"],!1,[["\u6570\u636E\u770B\u677F\u622A\u56FE",!1],["\u98CE\u9669\u6E05\u5355",!1]]),t("\u6668\u95F4\u62C9\u4F38\u4E8C\u5341\u5206\u949F","\u65E5\u5E38",0,n,["\u5065\u5EB7"],!0),t("\u56DE\u590D\u5408\u4F5C\u65B9\u90AE\u4EF6","\u5DE5\u4F5C",1,Er(1),["\u6C9F\u901A"],!0),t("\u5907\u4EFD\u672C\u6708\u624B\u7A3F\u5230\u79FB\u52A8\u786C\u76D8","\u521B\u4F5C",0,Er(2),["\u6574\u7406"],!0)];e.forEach((a,l)=>a.order=l),e[0].pinnedToday=e[1].pinnedToday=e[2].pinnedToday=!0;let i=[{id:Be(),title:"\u58A8\u5883 \xB7 \u9020\u5883\u672D\u8BB0",pinned:!0,tags:["\u58A8\u5883","\u8BBE\u8BA1"],body:`# \u9020\u5883\u672D\u8BB0

\u7075\u8D28\u7A7A\u95F4\u4E0D\u662F\u6E38\u620F\uFF0C\u662F**\u5FC3\u5883\u7684\u5730\u5F62**\u3002

- \u89C2\u5BDF\u662F\u5E38\u6001\uFF0C\u5316\u8EAB\u662F\u5174\u81F4
- \u6811\u53F0\u6709\u67B6\u7A7A\u6808\u9053\uFF0C\u5EAD\u9662\u4E0B\u9762\u8FD8\u6709\u6D1E\u6E56
- \u7A7F\u8FC7\u6D6E\u5C9B\u6708\u95E8\uFF0C\u53BB\u770B\u770B\u5012\u7740\u957F\u7684\u697C\u9601

> \u53BB\u770B\u770B\u5B83\u4EEC\u4ECA\u5929\u5728\u505A\u4EC0\u4E48\u3002

\u76F8\u5173\uFF1A[[\u56E2\u5B50\u884C\u4E3A\u8C31]] \u4E0E [[\u6C34\u58A8\u6E32\u67D3\u7BA1\u7EBF]]`,createdAt:Date.now()-864e5*5,updatedAt:Date.now()-864e5*1},{id:Be(),title:"\u56E2\u5B50\u884C\u4E3A\u8C31",pinned:!1,tags:["\u58A8\u5883","\u884C\u4E3A"],body:`# \u56E2\u5B50\u884C\u4E3A\u8C31

\u6BCF\u53EA\u56E2\u5B50\u6709\u6027\u683C\u79CD\u5B50\uFF1A\u597D\u5947\u5FC3 / \u6D3B\u8DC3\u5EA6 / \u7C98\u4EBA\u5EA6\u3002

1. \u95F2\u901B\uFF1A\u629B\u7269\u7EBF\u5C0F\u8DF3\uFF0C\u843D\u5730\u538B\u6241\u56DE\u5F39
2. \u53E0\u7F57\u6C49\uFF1A\u5C31\u8FD1\u7ED3\u4F34\uFF0C\u5854\u8EAB\u6447\u6643
3. \u8FFD\u7EE3\u7403\uFF1A\u4E00\u78B0\u5C31\u5F39\u8D70
4. \u6253\u778C\u7761\uFF1A\u6324\u5728\u4E00\u8D77\u772F\u7740\u773C
5. \u5FA1\u91D1\u65F6\uFF0C\u91D1\u7247\u7ED5\u7740\u56E2\u5B50\u98DE\u884C

\u8FDE\u6233\u4E09\u6B21\u4F1A**\u5206\u88C2**\u2014\u2014\u563F\u54BB\u7684\u8BBE\u5B9A\u3002

\u56DE\u5230 [[\u58A8\u5883 \xB7 \u9020\u5883\u672D\u8BB0]]`,createdAt:Date.now()-864e5*4,updatedAt:Date.now()-864e5*2},{id:Be(),title:"\u6C34\u58A8\u6E32\u67D3\u7BA1\u7EBF",pinned:!1,tags:["\u6280\u672F","\u58A8\u5883"],body:`# \u6C34\u58A8\u6E32\u67D3\u7BA1\u7EBF

- \u8FDC\u5C71\uFF1A\u56DB\u5C42\u810A\u7EBF\u526A\u5F71\uFF0Calpha \u566A\u58F0\u4FB5\u8680\u505A\u6655\u8FB9
- \u6D6E\u5C9B\uFF1A\u566A\u58F0\u4F4D\u79FB + toon \u58A8\u9636 + fresnel \u52FE\u8FB9
- \u4E91\u6D77\uFF1Afbm \u53CC\u5C42\u6D41\u52A8\uFF0C\u6307\u9488\u6270\u52A8\u573A
- \u540E\u671F\uFF1A\u7EB8\u7EB9\u9897\u7C92 + \u6697\u89D2\uFF0C\u53D1\u5149\u4F53\u7528\u52A0\u8272\u7CBE\u7075

\`\`\`glsl
float ink = smoothstep(.2, .8, fbm(uv * 3.));
\`\`\`

\u8BE6\u89C1 [[\u58A8\u5883 \xB7 \u9020\u5883\u672D\u8BB0]]`,createdAt:Date.now()-864e5*3,updatedAt:Date.now()-864e5*1},{id:Be(),title:"\u8BFB\u300A\u9020\u5883\u300B\u6458\u53E5",pinned:!1,tags:["\u9605\u8BFB"],body:`# \u6458\u53E5

> \u56ED\u4E0D\u5FC5\u5927\uFF0C\u6709\u5F84\u5219\u5E7D\uFF1B\u5F84\u4E0D\u5FC5\u76F4\uFF0C\u6709\u6298\u5219\u6DF1\u3002

> \u89C2\u8005\u4E0D\u5165\u753B\uFF0C\u753B\u81EA\u5165\u89C2\u8005\u3002

\u7B2C\u4E09\u7AE0\u8BB2"\u6D3B\u56ED"\uFF0C\u4E0E\u6211\u4EEC\u7684\u6D1E\u5929\u6697\u5408\u3002`,createdAt:Date.now()-864e5*2,updatedAt:Date.now()-36e5*5}],s=[{id:Be(),name:"\u6668\u95F4\u62C9\u4F38",createdAt:Date.now()-864e5*80,checks:{}},{id:Be(),name:"\u9605\u8BFB\u4E09\u5341\u5206\u949F",createdAt:Date.now()-864e5*60,checks:{}},{id:Be(),name:"\u7761\u524D\u4E0D\u770B\u5C4F\u5E55",createdAt:Date.now()-864e5*45,checks:{}}];s.forEach((a,l)=>{for(let c=1;c<=70-l*12;c++)Math.random()<.68+l*.05&&(a.checks[Er(c)]=!0);l===0&&(a.checks[n]=!0)});let r=[];for(let a=6;a>=0;a--){let l=a===0?2:Math.floor(Math.random()*4)+1;for(let c=0;c<l;c++)r.push({id:Be(),taskId:e[Math.floor(Math.random()*5)].id,minutes:[15,25,25,50][Math.floor(Math.random()*4)],endedAt:Date.now()-a*864e5-Math.random()*36e6})}return{tasks:e,notes:i,habits:s,focus:{sessions:r,preset:25},dust:14,blobs:[],projects:["\u65E5\u5E38","\u5DE5\u4F5C","\u5B66\u4E60","\u521B\u4F5C"],savedViews:[{id:Be(),name:"\u672C\u5468\u8981\u4E8B",filter:{status:"open",priority:"high",due:"week"}}],settings:{sound:!0,quality:"auto",universe:"mist",population:24}}}function YM(){try{let t=localStorage.getItem(vm);if(t){let e=JSON.parse(t);if(e&&Array.isArray(e.tasks))return e}}catch{}let n=$M();return _c(n),n}function _c(n){try{localStorage.setItem(vm,JSON.stringify(n))}catch{}}var At=YM();function _m(n){return vc.add(n),()=>vc.delete(n)}function te(n,{silent:t=!1}={}){n(At),_c(At),t||vc.forEach(e=>e(At))}function Yu(){vc.forEach(n=>n(At))}function Ca(n,t){yc.push({label:n,restore:t,at:Date.now()}),yc.length>12&&yc.shift()}function Mm(){let n=yc.pop();return n&&(n.restore(),_c(At),Yu()),n}function Po(n,t){te(e=>{e.dust+=n},{silent:!0}),document.dispatchEvent(new CustomEvent("dust",{detail:{n,reason:t}})),Yu()}function wm(n){return At.dust<n?!1:(te(t=>{t.dust-=n}),!0)}var Ra=n=>At.tasks.find(t=>t.id===n),Mc=n=>At.notes.find(t=>t.id===n);function Pa(n){let t=0,e=new Date;for(n.checks[De(e)]||e.setDate(e.getDate()-1);n.checks[De(e)];)t++,e.setDate(e.getDate()-1);return t}function ju(){let n=new Blob([JSON.stringify(At,null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=`\u58A8\u5883\u5907\u4EFD-${De()}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3)}function Sm(n){return new Promise((t,e)=>{let i=new FileReader;i.onload=()=>{try{let s=JSON.parse(i.result);if(!s||!Array.isArray(s.tasks)||!Array.isArray(s.notes))throw new Error("\u683C\u5F0F\u4E0D\u7B26");Object.keys(At).forEach(r=>delete At[r]),Object.assign(At,s),_c(At),Yu(),t()}catch(s){e(s)}},i.onerror=e,i.readAsText(n)})}var we=Math.random,Ar=n=>n[Math.floor(we()*n.length)],Qn=Math.PI,Sc=["\u5FA1\u91D1","\u5FA1\u98CE","\u5FA1\u6C34","\u666E\u901A","\u9041\u5F71","\u666E\u901A","\u7F29\u5730","\u666E\u901A"],wc={\u5FA1\u91D1:16758853,\u5FA1\u98CE:7724972,\u5FA1\u6C34:5164520,\u9041\u5F71:13014527,\u7F29\u5730:16679762,\u666E\u901A:16773070},bm=["tea","tea","home","tea","out","step","tree","home","hall","tower","cave","well","gate","gate","under","west","step","tea","home","out","north","tree","cave","under"],Cr={\u5FA1\u91D1:"\u8E0F\u91D1\u8FDE\u8DF3",\u5FA1\u6C34:"\u6C34\u7403\u8FDE\u8DF3",\u9041\u5F71:"\u5316\u5F71\u75BE\u884C",\u5FA1\u98CE:"\u98CE\u7206 / \u5439\u98CE",\u7F29\u5730:"\u5411\u524D\u77AC\u79FB",\u666E\u901A:"\u547C\u670B\u5F15\u4F34"},Ji={\u5FA1\u91D1:"\u7A7A\u683C\u6216\u8F7B\u6309 Q \u8E0F\u91D1\u8FDE\u8DF3\uFF0CShift \u51B2\u523A\u3002\u957F\u6309 Q \u7784\u51C6\u8DC3\u8FDB\uFF0C\u5DE6\u952E\u5FA1\u7269\uFF0CR \u5E26\u4F19\u4F34\u3002",\u5FA1\u6C34:"Q \u8E0F\u83B2\uFF0C\u524D\u4E24\u8DF3\u514D\u8D39\uFF0C\u4E4B\u540E\u6BCF\u8DF3\u4E00\u73E0\u3002Shift \u7A7F\u6D41\uFF0C\u5DE6\u952E\u70B9\u4F19\u4F34\u5957\u6CE1\u6216\u6233\u7834\uFF0CR \u5524\u6F6E\u3002\u6D77\u9762\u6BCF\u79D2\u84C4\u4E24\u73E0\uFF0C\u6DF1\u6D77\u56DB\u73E0\uFF0C\u6700\u591A\u5341\u4E8C\u73E0\u3002\u9760\u8FD1\u7011\u5E03\u6309\u7A7A\u683C\u9006\u6E38\u3002",\u9041\u5F71:"\u6309\u4F4F Q \u5316\u5F71\uFF0CShift \u51B2\u51FA\u5C9B\u6CBF\u5F71\u6E21\uFF0C\u70B9\u6811\u5E72\u3001\u5899\u6216\u4F19\u4F34\u5F71\u8DC3\u3002R \u9644\u5F71\u501F\u7528\u5929\u8D4B 10 \u79D2\uFF0C\u518D\u6309\u8131\u79BB\u3002",\u5FA1\u98CE:"\u8F7B\u6309 Q \u98CE\u7206\uFF0C\u957F\u6309\u5439\u98CE\u3002\u53F3\u952E\u5438\u98CE\uFF0CR \u653E\u9F99\u5377\u98CE\uFF0CF \u8D77\u964D\u3002",\u7F29\u5730:"\u8F7B\u6309 Q \u77ED\u95EA\uFF0C\u53EF\u8FDE\u7EED\u65BD\u5C55\uFF0C\u957F\u6309\u5F00\u7F29\u5730\u773C\u3002\u6EDA\u8F6E\u53D8\u7126\uFF0C\u677E\u5F00\u77AC\u79FB\uFF0C8 \u79D2\u5185\u6309 R \u56DE\u5230\u58A8\u5370\u3002",\u666E\u901A:"\u5728\u7A7A\u5730\u4E0A\u62DB\u547C\u9644\u8FD1\u7684\u4F19\u4F34\u3002\u5B83\u4EEC\u4F1A\u56F4\u6210\u4E00\u5708\uFF0C\u63A5\u7740\u8E66\u8D77\u6765\u3002"};function Em(n,t){return n.flowing?n.swim?29:n.floor?16:22:n.swim&&!n.fly?n.boat?t?25:15:n.d.gift==="\u5FA1\u6C34"?t?27:16:t?12:6:n.d.gift==="\u5FA1\u6C34"&&n.waterJumps?t?9:6:n.d.gift==="\u5FA1\u91D1"&&t?17:n.fly&&n.d.gift==="\u5FA1\u98CE"?t?18:9:n.shading?t?32:14:t?7.6:4.25}var Ku=new Ke(1,20,14),$s=new Ke(1,10,8),Zu=new Nn(1,1,1),bc=new Fs(1,.027,6,36),td=new Rn({color:1514788,roughness:.48,metalness:.12}),Tc=new ne({color:16776170}),Am=new ne({color:1578780}),jM=new Rn({color:5399666,metalness:.32,roughness:.25}),Ju={};function Oi(n){return Ju[n]??(Ju[n]=new ne({color:n}))}function gn(n,t,e,i,s,r,o=1,a=o,l=o){let c=new Yt(t,e);return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}function Qu(n){return{id:Be(),name:"",gift:Sc[n%Sc.length],personality:{curious:we(),active:we(),social:we()},accessory:null,born:Date.now()}}var ZM=[...Hn.map(n=>n[0]),"tree","gate","under","cave","west","hall","tower","turn"],Tm=ZM.map(n=>{let t=$i.find(r=>r.id===n),e=t.r<4,i=t.p.clone();n==="cave"&&(i.z+=2),(n==="gate"||n==="under")&&(i.z+=.74),n==="pool"&&(i.z+=4),(n==="temple"||n==="east")&&(i.z+=3),n==="falls"&&(i.x-=3.5);let s=e?t.r*.76:n==="pool"?7:n==="cave"?4.5:Math.min(t.r*.73,8.5);return{id:n,center:i,r:s,count:e?Math.max(3,Math.floor(t.r*2)):n==="cave"?12:24,sign:t.sign}});function JM(n){for(n.blobs??(n.blobs=[]),n.residents??(n.residents={}),n.settings.population=Wt(Math.round(n.settings.population||Math.max(n.blobs.length,24)),12,60);n.blobs.length<n.settings.population;)n.blobs.push(Qu(n.blobs.length));n.blobs.forEach((t,e)=>{t.gift??(t.gift=Sc[e%Sc.length]),t.personality??(t.personality=Qu(e).personality)})}function Zi(n,t){Math.hypot(t.x,t.z)>.01&&(n.facing=Math.atan2(t.x*n.sign,t.z))}function Ec(n,t,e,i){let s=new Qt,r=new Qt,o=new Qt;s.add(r,o),n.add(s);let a=gn(r,Ku,td,0,.39,0,.43,.408,.43),l=[];for(let p of[-1,1]){let x=new Qt;x.position.set(p*.163,.462,.387),x.rotation.y=p*.32,r.add(x),gn(x,$s,Tc,0,0,0,.095,.111,.046),gn(x,$s,Am,0,-.001,.033,.046,.068,.024),gn(x,$s,Tc,-.018,.028,.055,.014),l.push(x)}let c=wc[e.gift];if(e.gift!=="\u666E\u901A"&&gn(r,$s,Oi(c),0,.635,.345,.039,.052,.026),e.gift==="\u5FA1\u91D1")for(let p=0;p<6;p++){let x=new Qt;o.add(x),gn(x,Zu,jM,0,0,0,.28,.055,.76);for(let y of[-1,1])gn(x,Zu,Oi(16767616),0,.005,.335*y,.29,.062,.026);gn(x,Zu,Oi(15199469),.126,0,0,.026,.058,.76)}else if(e.gift==="\u5FA1\u6C34")gn(o,Ku,new ne({color:c,transparent:!0,opacity:.29,depthWrite:!1}),0,.38,0,.76),gn(o,bc,Oi(10613759),0,.38,0,.76);else for(let p=0;p<3;p++)gn(o,bc,Oi(c),0,0,0,.6);o.visible=!1;let u=gn(n,new pn(1.75,1.75),t,0,0,0),f=Gt[bm[i%bm.length]],h={root:s,body:r,magic:o,ball:a,eyes:l,shadow:u,d:e,i,p:s.position,sign:f===Gt.under?-1:1,vel:q(),facing:we()*2-1,phase:we()*6,blink:we()*4,squish:0,task:"\u95F2\u901B",delay:we()*2,path:[],cast:0,cool:0,waterJumps:0,chainWater:!1,trail:0,mode:"idle",floor:!0,springTime:0,home:f,from:null,hop:null};return h.p.copy(f.p).add(q((we()-.5)*1.84,0,(we()-.5)*1.68)),f===Gt.out&&h.p.copy(f.p).add(q(.9,0,-.3)),i||h.p.set(.5,0,4.2),i===1&&h.p.set(1.7,0,4),i===2&&h.p.set(-.46,0,4.5),i===16&&h.p.copy(wa),a.userData.blob=h,Ac(h),h}function Ac(n){n.cap&&n.body.remove(n.cap);let t=n.d.accessory;t==="\u6731\u7802\u70B9"&&(n.cap=gn(n.body,$s,Oi(16140320),0,.74,.24,.083)),t==="\u7AF9\u53F6"&&(n.cap=gn(n.body,$s,Oi(7580739),.08,.88,0,.198,.07,.09),n.cap.rotation.z=.55),t==="\u9EDB\u9752\u7EB9"&&(n.cap=gn(n.body,bc,Oi(5490362),0,.312,0,.443),n.cap.rotation.x=1.48,n.cap.scale.z=1.5)}var KM=Array.from({length:12},(n,t)=>[.38*Math.cos(t*Qn/6),.38*Math.sin(t*Qn/6)]);function QM(n){let t=0;for(let[e,i]of KM)t=Math.max(t,mn(n.x+e,n.z+i)-n.y-.2);return t}function tw(n,t,e,i){let s=1-Math.exp(-e*12),r=n.vel.lengthSq()>.02&&n.floor;n.cling?n.root.quaternion.setFromUnitVectors(q(0,1,0),n.cling.n):n.root.rotation.set(0,0,n.sign<0?Qn:0),n.body.rotation.y+=Math.atan2(Math.sin(n.facing-n.body.rotation.y),Math.cos(n.facing-n.body.rotation.y))*s,n.squish*=Math.exp(-e*8),n.blink-=e;let o=n.task==="\u6253\u76F9"||n.task==="\u6324\u7740\u7761",a=n.d.gift==="\u9041\u5F71"&&n.cast>0;n.blink<-.14&&(n.blink=2+we()*4);let l=n.squish+(o?.3:0)+Math.sin(t*3+n.phase)*.038+(r?Math.sin(t*17)*.085:0);if(n.body.scale.set(1+l*.42,Math.max(.17,1-l),1+l*.42),n.body.position.y=r?Math.abs(Math.sin(t*9))*.16:0,n.d.gift==="\u5FA1\u98CE"){n.body.rotation.order="YXZ";let u=t*3.1+n.phase,f=n.fly?1:0,h=n.vel.x*n.sign*Math.cos(n.facing)-n.vel.z*Math.sin(n.facing),p=n.vel.x*n.sign*Math.sin(n.facing)+n.vel.z*Math.cos(n.facing),x=Wt(p*.027-n.sign*n.vel.y*.016,-.46,.46),y=Wt(h*.04+(n.bank||0),-.54,.54);n.body.rotation.x+=(f*(x+.074*Math.sin(u))-n.body.rotation.x)*s,n.body.rotation.z+=(f*(.12*Math.sin(u*.73)-y)-n.body.rotation.z)*s,n.fly&&(n.body.position.y=.21+.15*Math.sin(u)+.038*Math.sin(u*2.3))}n.mode==="bubble"&&(n.body.position.set(0,-.39*n.body.scale.y,0).applyQuaternion(n.body.quaternion),n.body.position.y+=.39),(n.flowing||n.climbing)&&(n.body.scale.set(1.03,n.climbing?1.28:n.floor?.45:.68,n.climbing?.78:1.51),n.body.position.y=n.floor?-.03:.09),n.eyes.forEach(u=>u.scale.y=o||n.blink<0?.09:1),n.d.gift==="\u9041\u5F71"&&(n.ball.material=a?Wu:td,a&&(n.body.scale.set(1.05,1.06+.045*Math.sin(t*5+n.phase),1.05),n.body.position.y=.07+.028*Math.sin(t*6+n.phase),n.shadowDir&&(n.body.rotation.y=Math.atan2(n.shadowDir.x*n.sign,n.shadowDir.z)))),n.lift=(i||n.pet)&&n.sign>0&&!n.cling?QM(n.p):0,n.body.position.y+=n.lift,n.magic.position.y=n.lift,n.brace=Math.max(0,(n.brace||0)-e),n.magic.visible=!a&&(n.cast>0||n.mode==="player"&&n.d.gift==="\u5FA1\u91D1"),n.magic.visible&&(n.magic.children.forEach((u,f)=>{let h=t*3+f*Qn/3;if(n.d.gift==="\u5FA1\u91D1"){let p=Lp.smoothstep(n.brace,.02,.32),x=.73-.39*p,y=(.48+Math.sin(h*2+t*.51)*.25)*(1-p)+.032*p;u.position.set(Math.sin(h)*x,y,Math.cos(h)*x),u.rotation.set(1.22*(1-p),h,.24*Math.cos(h)*(1-p),"YXZ"),u.scale.set(.57+.57*p,.57+.85*p,.57+.19*p)}else if(n.d.gift!=="\u5FA1\u6C34"){let p=(t*1.2+f/3)%1;u.rotation.set(Qn/2+.14*Math.sin(h),0,h),u.position.y=p*1.18,u.scale.setScalar(.34+p*.66)}}),n.magic.rotation.y=0);let c=ce(n.p,n.sign,.08);n.shadow.visible=!a&&!!c&&Math.abs(n.p.y-c.y)<5,c&&(n.shadow.position.set(n.p.x,c.y+.055*n.sign,n.p.z),n.shadow.rotation.x=-Qn*.5*n.sign,n.shadow.scale.setScalar((i?1.2:1)/(1+Math.abs(n.p.y-c.y)*.27)))}function vi(n){n.path.length=0,n.goal=null,n.watch=null,n.pair=null,n.hop=null,n.vel.set(0,0,0),n.fly=!1,n.swim=n.boat=!1,n.dive=0,n.flowHeld=n.flowing=!1,n.jet=n.rushLeft=n.fillRate=0,n.climbing=null,n.body.position.set(0,0,0),n.brace=n.bank=0,n.body.rotation.x=n.body.rotation.z=0,n.waterJumps=0,n.chainWater=!1,n.trail=0,n.host=n.crossing=null,n.surge=!1,n.shading=!1,n.cling=null,n.kick=0,n.glide=n.shadowDir=null,n.aiming=!1,n.cast=0,n.delay=.35,n.mode="idle",n.task="\u5F20\u671B"}function ed(n,t){let e=[],i=[],s=[],r=[],o=pm(n),a=gm(n,C),l=em(n,e,s,U,C),c=xm(n,e,s,U),u=ym(n,e,s,vi,U,C),f=0,h=[Tc,Am].map(d=>{let O=new ke($s,d,(60+Tm.reduce((W,$)=>W+$.count,0))*4);return O.frustumCulled=!1,O.instanceMatrix.setUsage(Wi),n.add(O),O});function p(){for(let d of h)d.count=0;for(let d of e)if(d.root.visible){d.root.updateMatrixWorld();for(let O of d.eyes)for(let W of O.children){let $=h[W.material===Tc?0:1];$.setMatrixAt($.count++,W.matrixWorld),W.visible=!1}}for(let d of h)d.instanceMatrix.needsUpdate=!0}let x=new ne({color:1514009,map:t,transparent:!0,opacity:.73,depthWrite:!1}),y=Qn*2,g=new ke(new ps(.416,0),td,Hn.length*60);g.frustumCulled=!1,g.instanceMatrix.setUsage(Wi),g.count=0,n.add(g);let m=new ye,E=new Map,v=-1,T=q(999,999,999);function w(d){l.pop(d,!1),d.riding&&u.unload(d),n.remove(d.root,d.shadow);let O=e.indexOf(d);if(O>=0&&e.splice(O,1),d.pair?.pair===d&&U(d.pair),vi(d),d.local){let W=E.get(d.d.gift)??[];if(E.set(d.d.gift,W),W.length<20){W.push(d);return}}d.shadow.geometry.dispose(),d.d.gift==="\u5FA1\u6C34"&&d.magic.children[0].material.dispose()}function A(d){vi(d);let O=d.local;d.sign=O.sign,d.floor=!0,d.safe=O.center,d.p.copy(O.spawns[d.slot]),d.facing=we()*1.8-.9,d.delay=.15+we()*.85,d.task="\u73A9\u800D",d.visitPoint=null,d.distant=!1,d.cool=0,d.springTime=0,d.squish=0,d.root.visible=!0,d.pokes=[],d.body.rotation.y=d.facing,d.root.rotation.z=d.sign<0?Qn:0}function M(d,O){var st,at;let W=d.group,$=(st=At.residents)[at=W.id]??(st[at]=[]),it=$[O]??($[O]=Qu(O+W.id.length)),tt=E.get(it.gift)?.pop()||Ec(n,x,it,O);return tt.d=it,tt.i=O,tt.local=W,tt.slot=O,tt.root.parent||(n.add(tt.root,tt.shadow),Ac(tt)),A(tt),e.push(tt),tt}function k(d,O){for(;d.members.length>O;)w(d.members.pop());for(;d.members.length<O;)d.members.push(M(d,d.members.length))}for(let d of Tm){let O={...d,spawns:[]},W=!!Gt[O.id].remote,$={group:O,members:[],next:0,offset:we()*y,remote:W,active:!W};r.push($);for(let it=0;it<60;it++){let tt=O.center.clone();if(W||O.id==="cave"){let st=Math.floor(it/6),at=it*y/6+.15*st,[bt,kt]=[[-.52,.31],[.48,.43],[.11,-.36],[-.38,-.43],[.05,.03],[.64,-.34],[-.09,.71],[-.75,-.11],[.29,-.68],[.74,.12]][st],Ct=Math.min(1.23,O.r*.205);tt.x+=bt*O.r+Math.cos(at)*Ct,tt.z+=kt*O.r+Math.sin(at)*Ct,O.id==="town"&&(tt.x+=bt*3,tt.z=O.center.z+kt*4.5+Math.sin(at)*1.07),O.id==="pool"&&(tt.z+=.9),O.id==="bamboo"&&tt.distanceTo(O.center)>6.2&&tt.lerp(O.center,.28)}else{let st=y*it/Math.max(3,d.count);tt.x+=Math.sin(st)*O.r*.65,tt.z+=Math.cos(st)*O.r*.65}O.spawns.push(tt)}}function _(d){for(te(O=>{d&&(O.settings.population=d),JM(O)},{silent:!0});f>At.settings.population;)w(e[--f]);for(;f<At.settings.population;)e.splice(f,0,Ec(n,x,At.blobs[f],f)),f++;for(let O of r)O.remote&&(O.group.count=f),k(O,O.active?O.group.count:0);v=-1}_();function S(d,O,W,$){if(!(d.distanceToSquared(T)>.25)&&W-v<($?.22:.13))return;T.copy(d),v=W,g.count=0;let tt=null,st=1/0;for(let at of r){if(!at.remote)continue;let bt=at.group.center.distanceToSquared(d);bt<st&&(tt=at,st=bt)}for(let at of r){let{group:bt}=at,kt=bt.center.distanceToSquared(d),Ct=at.members.some(Et=>Et.mode==="player"||Et===O?.host||Et.mode==="bubble"||Et.riding||Et.visitPoint&&Et.p.distanceToSquared(d)<28**2),Tt=at.remote?Ct||at===tt&&st<25**2||O?.local===bt||at.members.some(Et=>Et.mode==="held"):Ct||kt<($?26:36)**2||O?.local===bt;if(at.active!==Tt&&(at.active=Tt,at.remote&&k(at,Tt?bt.count:0),Tt&&(at.next=0)),!(!at.remote||Tt||kt>($?53:85)**2))for(let Et=0;Et<bt.count;Et++){let Ut=bt.spawns[Et],re=W*2+at.offset+Et*1.63,_e=Et%3===0?Math.max(0,Math.sin(re*2))*.39:0;m.makeTranslation(Ut.x+.37*Math.sin(re),Ut.y+.4+_e,Ut.z+.34*Math.cos(re)),g.setMatrixAt(g.count++,m)}}g.instanceMatrix.needsUpdate=!0}function b(d,O,W,$){S(O||Gt.tea.p,W,d,$);for(let it of r){let{members:tt,group:st}=it;for(let bt of tt)bt.distant=!it.active&&bt.mode!=="player"&&bt.mode!=="held"&&bt.mode!=="air"&&bt!==W,bt.distant&&(bt.shadow.visible=!1),bt.visitPoint&&bt!==W&&bt.p.distanceToSquared(O||Gt.tea.p)>28**2&&(bt.visitPoint=null),!bt.visitPoint&&bt.mode==="idle"&&!bt.hop&&bt.p.distanceTo(st.center)>st.r+1.1&&A(bt);if(!it.active||d<it.next)continue;let at=!it.next;for(let bt=0;bt<tt.length;bt+=6){let kt=tt.slice(bt,bt+6).filter(Tt=>!Tt.visitPoint&&Tt.mode==="idle"&&!Tt.hop&&!Tt.goal);if(kt.length<2)continue;if(it.remote&&!at&&kt.length>=3&&we()<.34){kt.forEach((Tt,Et)=>{Tt.mode="wave",Tt.task="\u63A5\u529B\u8E66",Tt.delay=2.6+Et*.14,Tt.rest=Tt.p.clone(),Zi(Tt,st.center.clone().sub(Tt.p))});continue}let Ct=kt.shift();if(kt.sort((Tt,Et)=>Tt.p.distanceToSquared(Ct.p)-Et.p.distanceToSquared(Ct.p)),Ct.p.distanceTo(kt[0].p)<2.6){let Tt=at?["\u53E0\u7F57\u6C49","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD","\u6324\u7740\u7761"][bt/6%4]:Ar(["\u53E0\u7F57\u6C49","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD","\u6324\u7740\u7761"]);et(Ct,kt.shift(),Tt)}if(kt.length>1&&we()<.62){let[Tt,Et]=kt;Tt.p.distanceTo(Et.p)<2.25&&et(Tt,Et,Ar(["\u53E0\u7F57\u6C49","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD"]))}}if(it.remote&&(at||we()<.45)){let bt=st.spawns[Math.min(9,st.count-1)].clone();V(bt.add(q(0,1.2,0)))}it.next=d+3.8+we()*2}}function C(d,O=16760149,W=10){for(let $=0;$<W&&i.length<80;$++){let it=gn(n,$s,Oi(O),d.x,d.y+.31,d.z,.055+we()*.045);i.push({m:it,life:.55+we()*.45,vel:q((we()-.5)*4,we()*3,(we()-.5)*4)})}}function N(){l.dispose(),o.dispose(),a.dispose(),c.dispose(),u.dispose();for(let d of e)n.remove(d.root,d.shadow),d.shadow.geometry.dispose(),d.d.gift==="\u5FA1\u6C34"&&d.magic.children[0].material.dispose();for(let d of E.values())for(let O of d)O.shadow.geometry.dispose(),O.d.gift==="\u5FA1\u6C34"&&O.magic.children[0].material.dispose();n.remove(g),g.geometry.dispose(),g.dispose(),x.dispose();for(let d of s)n.remove(d.obj);for(let d of i)n.remove(d.m);for(let d of h)n.remove(d),d.dispose()}function U(d){d.pet||(vi(d),d.floor=!1,d.mode="air",d.task="\u843D\u4E0B")}function G(d){if(f>=60)return;let O=f;_(O+1);let W=e[O];return W.p.copy(d.p),W.sign=d.sign,U(W),W.vel.set(2,4*d.sign,.7),C(d.p),fi(),W}function Y(d,O=7.8){d.floor&&(d.floor=!1,d.vel.y=O*d.sign,d.squish=-.19,d.task="\u8E66\u8DF3")}function F(d,O,W){for(let $=W;$>.9;$-=.35){let it=d.p.clone().addScaledVector(O,$),tt=ce(it,d.sign,1);if(!tt||Math.abs(tt.y-it.y)>=2.4)continue;it.y=tt.y;let st=it.clone();if(Ye(st,d.sign),st.distanceToSquared(it)<1e-4)return it}return null}function K(d,O){let W=0,$=0;O&&(d.cool=.55,d.cast=.45,c.blast(d));for(let it of e)it===d||it.distant||it.sign!==d.sign||it.p.distanceTo(d.p)>4.2||it.mode!=="idle"&&!(O&&["air","wave","base","pair","follow"].includes(it.mode))||(U(it),it.vel.copy(it.p).sub(d.p).setY(0).multiplyScalar(O?.38:1.2),it.vel.y=(O?9:7)*d.sign,it.task="\u4E58\u98CE",W++);if(O)for(let it of s){let tt=it.obj.position;it.worry||it.riding||it.sign!==d.sign||tt.distanceTo(d.p)>5||(it.vel.copy(tt).sub(d.p).setY(0).normalize().multiplyScalar(6),it.vel.y=11*d.sign,it.cool=.85,$++)}return d.fly||Y(d,10),{friends:W,balls:$}}function Q(d,O,W=!1){let $=d.d.gift;if(d.cool>0)return;if(W&&$==="\u5FA1\u6C34"&&!l.leap(d))return{dry:!0};let it=$==="\u7F29\u5730"?F(d,O,W?6.5:4):null;if($==="\u7F29\u5730"&&!it)return{blocked:!0};d.cast=1.9,d.cool=2.6,C(d.p,wc[$]),W&&an();let tt;if($==="\u5FA1\u91D1")u.jump(d),W&&(d.cool=0);else if($==="\u5FA1\u6C34")W?(d.waterJumps++,d.cool=.32,d.cast=1.9,d.vel.y=10*d.sign,d.squish=-.18):d.vel.y=d.sign*5.1,d.floor=!1;else if($==="\u7F29\u5730"){if(W){d.cool=0,d.cast=.32;for(let st=1;st<6;st++)C(d.p.clone().lerp(it,st/6),wc[$],2);tt={blocked:!1},le&&le.leader===d&&(le.warp=!0)}d.p.copy(it),d.floor=!0,d.vel.y=0,C(d.p,wc[$])}else $==="\u5FA1\u98CE"?tt=K(d,W):$==="\u666E\u901A"?tt={friends:I(d.p,d,"\u56F4\u5708\u8E66")}:$==="\u9041\u5F71"&&W&&(d.shading=!0,d.cast=1/0,d.cool=0,d.kick=0);return W||(d.mode="air",d.task=Cr[$],d.floor=!1),tt}function I(d,O=null,W="\u56F4\u89C2"){let $=W==="\u56F4\u5708\u8E66",it=e.filter(tt=>tt!==O&&!tt.distant&&!tt.pet&&(!O||tt.sign===O.sign)&&(tt.mode==="idle"||$&&tt.mode==="base")&&!tt.hop&&Math.abs(tt.p.y-d.y)<.4&&tt.p.distanceTo(d)<8).sort((tt,st)=>tt.p.distanceToSquared(d)-st.p.distanceToSquared(d)).slice(0,7);return $&&le&&!le.distant&&(!O||le.sign===O.sign)&&Math.abs(le.p.y-d.y)<.4&&le.p.distanceTo(d)<8&&it.push(le),it.forEach((tt,st)=>{let at=2*Qn*st/it.length,bt=d.clone().add(q(1.47*Math.cos(at),0,1.47*Math.sin(at)));if(tt===le){le.circle={p:bt,watch:d.clone(),until:0,done:0};return}tt.mode==="base"&&vi(tt),tt.path=[],tt.goal=bt,tt.watch=d.clone(),tt.delay=st*.085,tt.task=W}),it.length}function L(d,O,W=null){let $=Gt[d].p,it=e.filter(tt=>!tt.local&&!tt.pet&&tt!==O&&tt.sign===1&&tt.mode!=="held").sort((tt,st)=>tt.p.distanceToSquared(O.p)-st.p.distanceToSquared(O.p)).slice(0,3);W&&W!==O&&!it.includes(W)&&(it[2]=W);for(let[tt,st]of[O,...it].entries())vi(st),st.sign=1,st.floor=!0,st.safe=$,st.cool=0,st.p.copy($).add(q((tt%2-.5)*1.6,0,tt<2?.7:-.7)),st.task="\u770B\u98CE\u666F",st.delay=1+tt*.35,C(st.p,16760686,7)}function z(){let d=Ar([Gt.tea,Gt.tree,Gt.cave,Gt.north]),O=e.filter(tt=>!tt.local&&tt.mode==="idle"&&!tt.hop&&tt.sign===1&&!tt.path.length).sort((tt,st)=>tt.p.distanceToSquared(d.p)-st.p.distanceToSquared(d.p)).slice(0,5);if(!O.length)return null;let W=Hs(O[0].p),$=Ar([Gt.west,Gt.gate,Gt.tea,Gt.well].filter(tt=>tt!==W)),it=0;for(let tt of O){if(tt.p.distanceTo(O[0].p)>5)continue;let st=Hs(tt.p);vi(tt),tt.delay=it++*.58,tt.task="\u6392\u961F\u51FA\u6E38";let at=st;tt.path=[st];for(let bt of hc(st,$))tt.path.push(...Du(at,bt)),at=bt}return O[0]}function V(d,O=1,W=!1){if(s.length>=4){let tt=s.shift();tt.riding&&u.unload(tt),n.remove(tt.obj)}let $=new Qt;n.add($),$.position.copy(d),gn($,Ku,Oi(W?16772567:14435877),0,0,0,.326);let it=gn($,bc,Oi(16766339),0,0,0,.33);it.scale.z=1.6,s.push({obj:$,sign:O,vel:q(.2,O*2,-.5),life:W?1.6:24,worry:W,cool:0})}function H(d){for(let O=s.length-1;O>=0;O--){let W=s[O],$=W.obj.position;if(W.riding)continue;W.life-=d,W.cool-=d,W.vel.y-=d*14*W.sign,$.addScaledVector(W.vel,d),W.obj.rotation.x+=d*W.vel.z*3,W.obj.rotation.z-=d*W.vel.x*3;let it=ce($,W.sign,.27);if(it&&($.y-it.y)*W.sign<.33&&($.y=it.y+.33*W.sign,W.vel.y=Math.abs(W.vel.y)*W.sign*.55,W.vel.x*=.96,W.vel.z*=.96),!W.worry&&W.cool<=0){let tt=e.filter(st=>st.sign===W.sign&&st.p.distanceTo($)<5.2&&st.mode==="idle"&&!st.hop).sort((st,at)=>st.p.distanceToSquared($)-at.p.distanceToSquared($)).slice(0,4);for(let st of tt){if(st.p.distanceTo($)<.92){W.vel.copy($).sub(st.p).normalize().multiplyScalar(3.8),W.vel.y=3*W.sign,W.cool=.55,C($,16557149,3);break}st.goal=$.clone(),st.path=[],st.delay=0,st.task="\u8FFD\u7EE3\u7403"}W.cool=Math.max(W.cool,.2)}(W.life<=0||$.y<-28)&&(W.worry&&(C($,14768422,32),Bs()),n.remove(W.obj),s.splice(O,1))}for(let O=i.length-1;O>=0;O--){let W=i[O];W.life-=d,W.vel.y-=d*5,W.m.position.addScaledVector(W.vel,d),W.m.scale.multiplyScalar(Math.exp(-d*1.6)),W.life<=0&&(n.remove(W.m),i.splice(O,1))}}function et(d,O,W){if(!O||d.sign!==O.sign)return;vi(d),vi(O);let $=W==="\u6324\u7740\u7761"?5.5:3.4;d.mode="pair",O.mode="base",d.pair=O,O.pair=d,d.delay=O.delay=$,d.task=O.task=W,d.origin=d.p.clone(),O.rest=O.p.clone(),Zi(O,d.p.clone().sub(O.p)),Zi(d,O.p.clone().sub(d.p))}et(e[1],e[0],"\u53E0\u7F57\u6C49");function ft(d,O,W){let $=d.pair;if(!$||$.pair!==d||d.delay<=0){U(d),d.squish=.34;return}let it=Wt((3.4-d.delay)*1.8,0,1),tt=Math.sin(it*Qn);if(d.mode==="base"){d.task==="\u4E00\u8D77\u8E66"&&(d.p.y=d.rest.y+d.sign*Math.abs(Math.sin(O*5))*.52);return}if(d.task==="\u53E0\u7F57\u6C49")d.p.copy(d.origin).lerp($.p,it),d.p.y+=d.sign*(tt*.7+it*(.78+.034*Math.sin(O*5))),d.p.x+=.076*Math.sin(O*5.2);else if(d.task==="\u6324\u7740\u7761")d.p.lerp($.p.clone().add(q(.69,0,.08)),1-Math.exp(-W*4));else if(d.task==="\u7ED5\u5708\u8FFD"){let st=O*2.8,at=$.p.clone().add(q(Math.sin(st),0,Math.cos(st))),bt=ce(at,d.sign);bt&&Math.abs(bt.y-$.p.y)<.25&&d.p.lerp(at,1-Math.exp(-W*9)),Zi($,d.p.clone().sub($.p)),Zi(d,$.p.clone().sub(d.p))}else d.p.y=d.origin.y+d.sign*Math.abs(Math.sin(O*5-.8))*.55}function _t(d){let{active:O,social:W,curious:$}=d.d.personality;if(!d.path.length&&!d.goal){let Ct=(d.local?r.find(Et=>Et.group===d.local).members:e).filter(Et=>Et!==d&&!Et.distant&&Et.sign===d.sign&&Et.mode==="idle"&&!Et.hop&&!Et.path.length&&!Et.goal&&Math.abs(Et.p.y-d.p.y)<.12&&Et.p.distanceToSquared(d.p)<4.8);if(Ct.length&&we()<.27+.48*W){et(d,Ar(Ct),Ar(["\u53E0\u7F57\u6C49","\u6324\u7740\u7761","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD"]));return}if(we()<.12&&d.d.gift!=="\u666E\u901A"&&d.cool<=0){Q(d,q(Math.sin(d.facing),0,Math.cos(d.facing)));return}if(we()<.16*(1-O)){d.task="\u6253\u76F9",d.delay=3+we()*6;return}let Tt=Hs(d.p,d.sign);if(!d.local&&Tt.links.length&&we()<.21+.24*$){let Et=Tt.links.filter(_e=>_e!==d.from||Tt.links.length===1),Ut=Tt.links.filter(_e=>!_e.remote),re=Ar(!Tt.remote&&Ut.length&&we()<.9?Ut:Et);d.from=Tt,d.p.distanceTo(Tt.p)>.05&&d.path.push(Tt),d.path.push(...Du(Tt,re)),d.task="\u51FA\u95E8\u73A9"}}let it=d.path[0],tt=it?.p.clone()||d.goal?.clone();if(!tt){let Ct=we()*Qn*2;if(tt=d.p.clone().add(q(Math.cos(Ct),0,Math.sin(Ct)).multiplyScalar(.6+we()*1.12)),d.local&&!d.visitPoint&&Gt[d.local.id].remote){let Tt=d.local.spawns[d.slot];tt.distanceToSquared(Tt)>2.6**2&&tt.lerp(Tt,.48)}d.task="\u95F2\u901B"}let st=d.visitPoint||d.local?.center;st&&tt.distanceTo(st)>(d.visitPoint?3:d.local.r)&&(tt.copy(st),d.goal=null,d.watch=null,d.path.length=0);let at=d.p.distanceTo(tt),bt=1.17+O*.48,kt=it&&Math.abs(tt.y-d.p.y)>1.2&&Math.hypot(tt.x-d.p.x,tt.z-d.p.z)<.15;if(!kt&&at>bt&&tt.lerpVectors(d.p,tt,bt/at),!it){let Ct=ce(tt,d.sign,.45);if(!Ct||Math.abs(Ct.y-d.p.y)>.56){d.goal=null,d.delay=.35,d.path=d.local?[]:[Hs(d.p,d.sign)];return}tt.y=Ct.y,Ye(tt,d.sign)}if(!it&&!d.goal)for(let Ct of e){if(Ct===d||Ct.sign!==d.sign)continue;let Tt=tt.distanceTo(Ct.p);if(Tt>.001&&Tt<.74){let Et=tt.clone().sub(Ct.p).setY(0).normalize().multiplyScalar(.74-Tt),Ut=tt.clone().add(Et),re=ce(Ut,d.sign,.1);re&&Math.abs(re.y-tt.y)<.12&&tt.copy(Ut)}}if(it&&tt.distanceTo(it.p)<.1&&d.path.shift(),it&&!kt){let Ct=ce(tt,d.sign,.29);if(!Ct||Math.abs(Ct.y-tt.y)>.45){U(d);return}tt.y=Ct.y}at<=bt&&(d.goal=null),Zi(d,tt.clone().sub(d.p)),d.hop={p:d.p.clone(),target:tt,elapsed:0,duration:kt?1.15:.38+Math.min(at,bt)*.092,lift:kt},kt&&(d.task="\u4E58\u98CE")}function Pt(d,O){if(d.hop){let W=d.hop;W.elapsed+=O;let $=Wt(W.elapsed/W.duration,0,1);d.p.lerpVectors(W.p,W.target,$),d.p.y+=Math.sin(Qn*$)*(W.lift?.08:.37)*d.sign,$>=1&&(d.hop=null,d.squish=.31,!d.path.length&&d.task==="\u6392\u961F\u51FA\u6E38"&&(d.task="\u6B47\u811A"),d.delay=d.goal||d.path.length?.07:.42+we()*1.7,!d.goal&&d.watch&&(Zi(d,d.watch.sub(d.p)),d.watch=null,d.delay=3,d.task==="\u56F4\u5708\u8E66"&&(d.mode="wave",d.rest=d.p.clone(),d.delay=2.6)))}else d.delay<=0&&_t(d)}function vt(d,O){let W=d.p.clone(),$=d.d.gift==="\u5FA1\u6C34"&&!d.boat,it=zt+(d.boat?.27:$?.11:-.26),tt=d.boat?0:d.dive||0,st=d.d.gift==="\u5FA1\u6C34"?13:7;d.vel.y=tt*st,d.p.addScaledVector(d.vel,O),d.boat?d.p.y=it:!tt&&d.p.y>zt-.75&&(d.p.y+=(it-d.p.y)*(1-Math.exp(-O*8))),d.p.y=Math.min(it,d.p.y),d.p.x=Wt(d.p.x,2-qe,qe-2),d.p.z=Wt(d.p.z,2-Xe,Xe-2);let at=mn(d.p.x,d.p.z);if($&&tt>0&&d.flowing&&W.y<zt-.12&&d.p.y>=zt-.12){d.swim=!1,d.p.y=Math.max(zt+.14,at),d.vel.y=13,d.cast=1.2,d.waterJumps=1,d.jet=.42,d.jetDir=d.vel.clone().setY(0).normalize(),C(d.p,10089469,14);return}let kt=d.p.y>zt-.85?zt+1.85:d.p.y+1.3,Ct=ce(d.p,1,kt-d.p.y),Tt=Math.max(Ct?.y??at,at);if(Tt>kt&&(d.p.x=W.x,d.p.z=W.z,Tt=mn(W.x,W.z)),Tt>=zt-.38){d.p.y=Tt,d.floor=!0,d.swim=d.boat=!1,d.vel.y=0;return}d.p.y=Math.max(d.p.y,Tt+.05),d.floor=!1,d.waterJumps=0}function Lt(d,O){if(d.host||l.move(d,O))return;if(d.crossing){gc(d,O);return}if(u.move(d,O)||d.aiming&&d.d.gift==="\u7F29\u5730")return;d.aiming&&(d.vel.x=d.vel.z=0),d.swim&&(d.fly||d.p.y>zt+.5||d.floor&&d.p.y>zt-.38)&&(d.swim=d.boat=!1);let W=d.mode==="player"||d.mode==="follow";if(W&&d.swim&&d.sign>0&&!d.fly&&!(d.vel.y>7&&d.d.gift==="\u5FA1\u6C34"&&d.waterJumps)){let tt=Math.max(1,Math.ceil(Math.hypot(d.vel.x,d.vel.z)*O/.35));for(let st=0;st<tt&&d.swim;st++)vt(d,O/tt);return}d.swim=d.boat=!1;let $=d.floor&&d.p.y<zt+5?.08:.18,it=W&&(d.shading||d.floor&&!d.fly)?Math.max(1,Math.ceil(Math.hypot(d.vel.x,d.vel.z)*O/$)):1;for(let tt=0;tt<it;tt++){if(d.shading&&dm(d,O/it,!d.pet)){d.pet&&Ye(d.p,d.sign);continue}if(Ft(d,O/it),d.swim)break}}function Ft(d,O){let W=d.sign,$=d.p.y,it=d.d.gift==="\u5FA1\u6C34"&&d.cast>0;d.fly||(d.vel.y-=O*W*(it?d.mode==="player"?11.5:3.3:19)),d.kick>0&&(d.kick-=O),d.p.addScaledVector(d.vel,O),d.p.y=Wt(d.p.y,-32,d.d.gift==="\u5FA1\u6C34"?105:52),Ye(d.p,W);let tt=W>0&&(d.mode==="player"||d.mode==="follow");tt&&(d.p.y=Math.max(d.p.y,mn(d.p.x,d.p.z)));let st=ce(d.p,W,Math.max(d.floor?.31:.14,($-d.p.y)*W+.08));if(tt&&!d.fly&&(!d.floor||st?.s.wild)&&d.p.y<=zt-.1&&(!st||st.y<zt-.38)&&d.vel.y<=0){d.swim=!0,d.floor=!1,d.vel.y=0,d.waterJumps=0,$>zt-.1&&(C(d.p,10940392,9),Bs());return}st&&(d.p.y-st.y)*W<=(d.floor?.31:.115)&&d.vel.y*W<=0?(d.p.y=st.y,d.jet=0,W>0&&st.s.r&&(d.safe=st.s.p),!d.floor&&d.vel.y*W<-3&&(d.squish=.52),d.vel.y=0,d.floor=!0,d.mode==="player"&&d.waterJumps&&(d.waterJumps=0,d.cast=d.cool=0,d.chainWater&&Q(d,null,!0)),d.mode==="air"&&!d.fly&&(d.mode="idle",d.vel.set(0,0,0),d.delay=.8,d.task="\u6B47\u811A")):d.floor=!1,(d.p.y<-29||W<0&&d.p.y>7||Math.abs(d.p.x)>qe-1||Math.abs(d.p.z)>Xe-1)&&(d.sign=d.local?.sign||1,d.p.copy(d.local?.center||d.safe||Gt.tea.p),d.vel.set(0,0,0),d.fly=!1,d.cast=0,d.shading=!1,d.cling=d.glide=d.shadowDir=null,d.waterJumps=0,C(d.p),d.floor=!0)}function ct(d){if(d.shading||d.aiming||d.springTime>0||d.fly||!d.floor||d.sign<0||d.hop||!["idle","player"].includes(d.mode))return;let O=cc.find(W=>W.distanceToSquared(d.p)<.78);if(O){d.mode!=="player"&&(U(d),d.floor=!0,d.vel.set(-.9,0,-.45)),Y(d,13.8),d.springTime=3.3,d.task="\u5F39\u83B2\u8D77\u8DF3",C(d.p,16557975,8),d.mode==="player"&&fi();for(let W of e)W===d||W.distant||W.mode!=="idle"||W.hop||W.path.length||W.goal||W.springTime>0||W.task==="\u770B\u70ED\u95F9"||W.p.distanceTo(O)>3.3||(Zi(W,O.clone().sub(W.p)),W.delay=1,W.task="\u770B\u70ED\u95F9",we()<.27&&!W.goal&&(W.goal=O.clone()))}}let le=null,Dt=q(),X=q(),nt=q(),ht=q();function Z(d){return vi(d),d.pet=!0,d.mode="follow",d.task="\u966A\u7740",d.distant=!0,d.leader=null,d.circle=null,d.last=q(),d.ahead=q(0,0,1),d.side=1,d.walk=0,d.stuck=0,d.leadUp=0,d.wall=null,d.warp=!1,d.root.parent||n.add(d.root,d.shadow),e.includes(d)||e.push(d),le=d,d}function D(d,O,W,$){d.p.copy(W),d.sign=O.sign,d.last.copy(O.p),d.leadUp=O.vel.y*O.sign,d.stuck=0,d.vel.set(0,0,0),d.fly=$,d.floor=!1,d.warp=!1,d.glide=d.crossing=d.cling=d.shadowDir=null;let it=$?null:ce(d.p,d.sign,.3);it&&(d.p.y-it.y)*d.sign<.3&&(d.p.y=it.y,d.floor=!0),C(d.p,16094110,7),C(d.p,16767400,4)}function P(d,O,W){let $=d.leader;d.task="\u966A\u7740";let it=$.sign,tt=u.leaping($);nt.subVectors($.p,d.last);let st=Math.hypot(nt.x,nt.z)/O,at=$.vel.y*it-d.leadUp;d.leadUp=$.vel.y*$.sign,d.last.copy($.p);let bt=$.floor&&!$.fly&&!$.swim&&!$.crossing&&!$.cling&&!$.climbing&&!tt,kt=$.fly||$.cling||$.crossing||!!$.climbing||tt||!!(l.tide?.b===$&&l.tide.riding);if(!!$.shading!=!!d.shading&&($.shading?d.shading=!0:(vi(d),d.mode="follow")),d.shading){let lt=$.surge||!!$.crossing;lt&&!d.surge&&d.glide?.kind==="rim"&&(d.glide=d.shadowDir=null),d.surge=lt}d.wall=$.cling?$.cling.n:null,st>.6&&d.ahead.set(nt.x,0,nt.z).normalize(),d.walk+=((st>1?1:0)-d.walk)*(1-Math.exp(-O*7));let Ct=.12+d.walk*.75,Tt=1/0,Et=d.side;for(let lt of[d.side,-d.side,0]){ht.set(-d.ahead.z*it,0,d.ahead.x*it),Dt.copy($.p).addScaledVector(ht,lt*(1.08-d.walk*.24)).addScaledVector(d.ahead,lt?-Ct:-1.14),Ye(Dt,it);let Mt=lt===d.side?0:lt?.35:.8;if(bt){let wt=ce(Dt,it,1.35);wt&&Math.abs(wt.y-$.p.y)<1.35?Dt.y=wt.y:Mt+=5}for(let wt of e)wt===$||wt===d||wt.distant||wt.host||wt.pet||wt.p.distanceToSquared(Dt)<.65&&(Mt+=1);if(Mt<Tt&&(X.copy(Dt),Et=lt||d.side,Tt=Mt),!Mt)break}d.side=Et;let Ut=d.circle;if(Ut)if($.p.distanceToSquared(Ut.p)>9||Ut.until&&W>=Ut.until)d.circle=null;else if(X.copy(Ut.p),Zi(d,Ut.watch.clone().sub(d.p)),!Ut.until)d.floor&&d.p.distanceToSquared(Ut.p)<.12&&(Ut.until=W+2.6);else{let lt=Math.min(2,Math.floor((1-(Ut.until-W)/2.6)*3+.03));lt>Ut.done&&d.floor&&(Y(d,5.6),Ut.done=lt)}let re=Math.hypot(X.x-d.p.x,X.z-d.p.z);if(d.warp||d.sign!==it||nt.length()>Math.max(2.2,40*O)&&!tt||X.distanceTo(d.p)>4){D(d,$,X,kt);return}if(d.stuck=re>1.1?d.stuck+O:0,d.stuck>1.3){D(d,$,X,kt);return}let _e=Math.max(6,st*1.6+5),ee=nt.x/O,j=nt.z/O;re>.02&&(ee+=(X.x-d.p.x)*9,j+=(X.z-d.p.z)*9);let R=Math.hypot(ee,j);R>_e&&(ee*=_e/R,j*=_e/R),d.vel.x=ee,d.vel.z=j,kt?(d.fly=!0,d.vel.y=Wt((X.y-d.p.y)*8+nt.y/O,-18,18)):(d.fly=!1,$.vel.y*it>3&&at>3?(d.floor=!1,d.vel.y=$.vel.y,d.squish=-.19):bt&&d.floor&&(X.y-d.p.y)*it>.32&&re<.8&&Y(d,8)),Zi(d,Math.hypot(ee,j)>.4?d.vel:$.p.clone().sub(d.p))}let J=22;function rt(d,O,W,$,it,tt=!1){b(O,it,W,tt),a.tick(W,d),c.update(d,W),l.update(d,O,W,At.settings.universe==="rain"),O>J&&(z(),J=O+36+we()*24);for(let st of e)if(!st.distant){if(st.delay-=d*$,st.cool-=d,st.springTime-=d,st.cast=Math.max(0,st.cast-d),st.mode==="idle")Pt(st,d*$);else if(st.mode==="pair"||st.mode==="base")ft(st,O,d);else if(st.mode==="wave"){let at=Wt(st.delay/2.6,0,1);st.p.y=st.rest.y+Math.abs(Math.sin(at*Qn*3))*.86*st.sign,st.delay<=0&&(st.mode="idle",st.squish=.39,st.task="\u6B47\u811A",st.delay=.45)}else st.mode==="follow"?(P(st,d,O),st.mode==="follow"&&Lt(st,d)):(st.mode==="player"||st.mode==="air")&&Lt(st,d);ct(st),tw(st,O,d,st===W)}for(let st of e)st.host&&um(st,e,d);o.update(W,d),u.update(W,O,d),H(d)}return{seal:a,wind:c,water:l,metal:u,highlight:o.highlight,blobs:e,towns:r,get total(){return f+r.reduce((d,O)=>d+O.group.count,0)},get family(){return f},items:s,effects:i,outing:z,dispose:N,syncEyes:p,visit:L,update:rt,population:_,stop:vi,release:U,split:G,jump:Y,cast:Q,call:I,toy:V,burst:C,adopt:Z}}function Cm(n,t,e,i,s,r){let o=new WebSocket(location.origin.replace(/^http/,"ws")+"/room/"+t),a=new Map,l=[],c=!1;return o.onopen=()=>o.send(JSON.stringify({id:n,create:e})),o.onclose=()=>{c||r("\u623F\u95F4\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165")},o.onmessage=async u=>{let f=JSON.parse(u.data);if(f.error)return r(f.error);try{if(f.ids){l=f.ids;for(let[h,p]of a)l.includes(h)||(a.delete(h),p.pc.close());for(let h of l)if(h!==n&&!a.has(h)){let p=new RTCPeerConnection({iceServers:location.hostname==="127.0.0.1"?[]:[{urls:"stun:stun.cloudflare.com:3478"}]}),x=m=>{o.readyState===1&&o.send(JSON.stringify({to:h,signal:m}))},y={pc:p,send:x,queue:[]};a.set(h,y),p.onicecandidate=m=>{m.candidate&&x({ice:m.candidate})};let g=m=>{y.ch=m,m.onopen=()=>i(l),m.onmessage=E=>{try{s(h,JSON.parse(E.data))}catch(v){console.warn(v)}},m.onclose=()=>i(l)};p.ondatachannel=m=>g(m.channel),l.indexOf(n)<l.indexOf(h)&&(g(p.createDataChannel("ink")),p.createOffer().then(m=>p.setLocalDescription(m)).then(()=>x({desc:p.localDescription})).catch(console.warn))}i(l)}else{let h=a.get(f.from);if(!h)return;let{pc:p}=h,{ice:x,desc:y}=f.signal;if(x&&(p.remoteDescription?await p.addIceCandidate(x):h.queue.push(x)),y){await p.setRemoteDescription(y);for(let g of h.queue.splice(0))await p.addIceCandidate(g);y.type==="offer"&&(await p.setLocalDescription(await p.createAnswer()),h.send({desc:p.localDescription}))}}}catch(h){console.warn(h),r("\u65E0\u6CD5\u76F4\u8FDE\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u66F4\u6362\u4E3B\u673A")}},{send(u,f){let h=JSON.stringify(u);for(let[p,{ch:x}]of a)(!f||p===f)&&x?.readyState==="open"&&x.bufferedAmount<12e4&&x.send(h)},ready:u=>u===n||a.get(u)?.ch?.readyState==="open",close(){c=!0,o.close();for(let u of a.values())u.pc.close()}}}var Io=new Map,js=[],ew=new ot(0,1,0),Lo=0,Rm=-1;function Cc(n,t,e){if(!Io.has(n)){let s=t();e.scene.add(s),Io.set(n,s)}let i=Io.get(n);return i.visible=!0,i.userData.used=!0,i}var La=(n,t)=>new ne({color:n,opacity:t,transparent:!0,depthWrite:!1,side:Pe});function Ys(n,t,e,i,s,r=1.5){let o=Cc(t,()=>{let a=new Qt,l=new Yt(new Fs(1,.025,6,64),La(s,.95));l.rotation.x=Math.PI/2,a.add(l);let c=new Yt(new fs(1,1,1,48,1,r!==12),La(s,r===12?.12:.052));if(a.add(c),t.startsWith("gate")||r===12)for(let u=0;u<8;u++){let f=Math.PI*u/4;for(let h=0;h<3;h++){let p=.6+h*.085,x=new Yt(new Nn(.26,.02,.025),La(s,.84));x.rotation.y=f,x.position.set(Math.sin(f)*p,-.48,Math.cos(f)*p),a.add(x)}}return a},n);return o.position.copy(e),o.position.y+=.15+(r===12?0:r/2),o.scale.set(i,r,i),o.children[0].position.y=r===12?0:-.5,o.children.forEach(a=>a.material.color.set(s)),o.rotation.y=Lo*.18,o}function Pm(){for(let[n,t]of Io)t.userData.used||(t.removeFromParent(),t.userData.clone||t.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),Io.delete(n))}function nd(n,t,e,i,s){for(let h of Io.values())h.userData.used=!1;if(!t){Pm(),js.length=0,document.getElementById("inkLabels")?.replaceChildren();return}if(t.pause||(Lo+=s),t.shock&&t.shock.t!==Rm){Rm=t.shock.t;for(let h of n.flock.blobs)if(h!==n.actor&&h.d.gift==="\u666E\u901A"&&Vt(h.p,t.shock)<10){let p=new ot().subVectors(h.p,t.shock).setY(0).normalize();h.vel.copy(p).multiplyScalar(5),h.vel.y=3,h.floor=!1,h.kick=.65}}let r=[];function o(h,p,x){let y=new ot(h.x,h.y+1.6,h.z).project(n.camera);y.z>1||y.z<0||Math.abs(y.x)>1||Math.abs(y.y)>1||r.push([p,(y.x+1)*50,(1-y.y)*50,x])}for(let h of Ui)Tr(t,h)&&Ys(n,"gate"+h.id,h,5,"#eda949",.45);for(let h of t.jobs)(!e.h||h.special)&&Ys(n,"job"+h.uid,h,4,"#2be1ca",4);if(!e.h||t.lead!=="\u9003\u8DD1\u65B9"||t.t>=5)for(let h of t.doors)Ys(n,"exit"+h.id,h,t.radius,"#ffd165",12);for(let[h,p]of t.marks.entries())p.h===e.h&&Ys(n,"mark"+h,p,1,"#ff8256",10);for(let h of t.ps){if(h.out)continue;e!==h&&(e.h===h.h||h.expose&&Vt(h,e)<50)&&o(h,h.name+" \xB7 "+Math.round(Vt(h,e))+"m",h.h===e.h?"#fff7c9":"#ff9588"),h.jump&&h.jump.time>0&&o(h.jump.to,"\u4F20\u9001\u5C06\u81F3","#ffe290"),h.aim&&h.h!==e.h&&o(h.aim,"\u77AC\u79FB\u843D\u70B9","#ffc98f");let p=h.mask!=null,x=p&&h.still<5?"#777671":uc[h.g],y=p?n.flock.blobs.find(g=>g.i===h.mask&&g.d.gift==="\u666E\u901A")||n.flock.blobs.find(g=>g.d.gift==="\u666E\u901A"):n.flock.blobs.find(g=>g.d.gift===Ln[h.g]&&!g.pet);if(y&&(e!==h||p)){e===h&&(n.actor.root.visible=!1);let g=Cc("p"+h.id+h.g+"-"+h.mask,()=>{let m=nw(y.root);return m.userData.clone=!0,m},n);(!g.userData.init||Vt(h,g.position)>6)&&(g.position.copy(h),g.userData.init=!0),g.position.lerp(h,1-Math.exp(-s*22)),g.rotation.y=Math.atan2(h.dir.x,h.dir.z),g.visible=e!==h||!n.eye}if(h.exit&&e.h===h.h&&Ys(n,"timer"+h.id,h,.8,"#ffeab7",.08).children[0].geometry.setDrawRange(0,Math.ceil(384*h.exit/5)*6),h.seal&&Ys(n,"seal"+h.id,h,1.25,"#452649",2.4),h.jump)for(let g of[h.jump.to,h.jump.from])Ys(n,"cast"+h.id+g.id,g,5,"#ffde9a",6);if(h.aim&&e.h!==h.h&&Ys(n,"aim"+h.id,h.aim,2,x,3),h.charge!=null){let[g,m]=Co(h.charge),E=Cc("cone"+h.id,()=>new Yt(new Zl(1,1,32),La("#803842",.25)),n),v=new ot().copy(h.dir).normalize(),T=g*Math.sin(m*Math.PI/360);E.position.copy(h).addScaledVector(v,g*.5),E.position.y+=.6,E.quaternion.setFromUnitVectors(ew,v.negate()),E.scale.set(T,g,T)}!t.pause&&!h.immune&&t.effect!=="\u4E07\u58A8\u5F52\u5BC2"&&(!js.length||!js.some(g=>g.id===h.id&&Lo-g.t<.13))&&js.push({id:h.id,x:h.x,y:h.y+.23,z:h.z,color:x,t:Lo,life:h.power?8:h.fast?6:h.still?5:4,w:h.power?1:h.fast?.6:Math.min(1,.18+(h.still||0)/32)})}for(;js.length>1100;)js.shift();let a=Cc("dots",()=>{let h=new ke(new Ke(1,6,4),La("#ffffff",.42),1100);return h.frustumCulled=!1,h},n),l=0,c=new ye,u=new Ot;for(let h of js){let p=1-(Lo-h.t)/h.life;if(p<=0)continue;let x=h.w*p*(1-Math.min(.4,Vt(e,h)/500))*(t.effect==="\u58A8\u6F6E\u6D8C\u52A8"?1.8:1);a.setMatrixAt(l,c.makeScale(x,x*.68,x).setPosition(h.x,h.y,h.z)),a.setColorAt(l++,u.set(h.color))}a.count=t.effect==="\u4E07\u58A8\u5F52\u5BC2"?0:l,a.instanceMatrix.needsUpdate=!0,l&&(a.instanceColor.needsUpdate=!0),Pm();let f=document.getElementById("inkLabels");if(f){for(;f.childElementCount>r.length;)f.lastChild.remove();r.forEach(([h,p,x,y],g)=>{let m=f.children[g]||f.appendChild(document.createElement("span"));m.textContent=h,Object.assign(m.style,{left:p+"%",top:x+"%",color:y})})}i&&id(i,t,e,!0)}function id(n,t,e,i){let s=n.getContext("2d");s.clearRect(0,0,n.width,n.height);let r=l=>i?180+(l.x-e.x)*2:450+l.x*1.46,o=l=>i?180+(l.z-e.z)*2:340+l.z*1.44,a=(l,c,u="",f=6)=>{s.fillStyle=c,s.beginPath(),s.arc(r(l),o(l),f,0,Math.PI*2),s.fill(),s.font="15px serif",s.fillText(u,r(l)+7,o(l)-6)};s.beginPath(),s.strokeStyle="#688f8344";for(let l of Object.values(Gt))for(let c of l.links)s.moveTo(r(l.p),o(l.p)),s.lineTo(r(c.p),o(c.p));s.stroke();for(let l of Di)a(l,"#647d72",i?"":l.name,4);for(let l of js)if(Lo-l.t<l.life){let c=Vt(l,e)>150,u=Vt(l,e)>50;a(c?{x:Math.round(l.x/60)*60,z:Math.round(l.z/60)*60}:l,l.color+(c?"04":u?"12":"70"),"",c?30:u?10:2)}for(let l of Ui)Tr(t,l)&&a(l,"#af5728","\u9635",9);for(let l of t.jobs)if(!e.h||l.special||t.t-l.born>=10){let c=e.h&&!l.special;a(c?{x:Math.round(l.x/50)*50,z:Math.round(l.z/50)*50}:l,c?"#00736344":"#007363",c?"\u4EFB\u52A1\u533A":l.title,c?32:9)}if(!e.h||t.lead!=="\u9003\u8DD1\u65B9"||t.t>=5)for(let l of t.doors)a(l,"#bf780f","\u64A4\u79BB",13);for(let l of t.ps)(l.h===e.h&&!l.out||l.expose>0&&Vt(e,l)<50)&&a(l,l===e?"#b03924":"#193b55",l.name,7),l.h!==e.h&&l.aim&&a(l.aim,"#bd2e24","\u77AC\u79FB");for(let l of t.marks)l.h===e.h&&a(l,"#782078",l.label)}function nw(n){let t=[];n.traverse(e=>{t.push([e,e.userData]),e.userData={}});try{return n.clone()}finally{for(let[e,i]of t)e.userData=i}}var xn=n=>document.getElementById(n),_i=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),ie=(n,t,e=!1)=>`<button data-do="${n}" class="${e?"chosen":""}">${t}</button>`,ko=(n,t)=>n.map(e=>`<option ${e===t?"selected":""}>${_i(e)}</option>`).join(""),Lm=n=>Math.floor(Math.ceil(n)/60)+":"+String(Math.ceil(n)%60).padStart(2,"0"),Ia=n=>n.h?"\u6293\u6355\u8005":"\u9003\u8DD1\u8005",Do=n=>({x:n.x,y:n.y,z:n.z}),Im={fps:60,q:"auto",safe:!0,volume:!0,bindings:{},hud:{}};function km(n){let t={...Im,...JSON.parse(localStorage.inkOptions||"{}")},e=()=>localStorage.inkOptions=JSON.stringify(t);document.body.insertAdjacentHTML("beforeend",'<div id="inkGame"><div id="inkLabels"></div><div id="board"></div><div id="screen"></div><div id="inkNotice"></div><canvas id="inkRadar" width="360" height="360" hidden></canvas></div>');let i=xn("inkGame"),s=xn("screen"),r=xn("board"),o=null,a="\u65C5\u4EBA",l=[a],c=a,u=a,f="",h="",p=null,x=1,y=!1,g={},m={},E=0,v="",T="",w=!1,A=!1,M=!1,k=0,_="",S={},b=!1,C=-1,N=-1,U,G=0,Y=0,F=0,K=0,Q=0,I="",L=0,z=()=>o?.ps.find(j=>j.id===a);function V(){let j=z(),R=o?.ps.filter(lt=>!lt.out&&(!j||j.h===lt.h))||[];return j&&!j.out?j:R[k%R.length]}let H=()=>o&&Ni(o)&&z()&&br(z())&&!o.pause,et=()=>o?.jobs.some(j=>j.owner===a);function ft(j){xn("inkNotice").textContent=j,clearTimeout(U),U=setTimeout(()=>xn("inkNotice").textContent="",2700)}let _t=j=>S[j.key.toLowerCase()]||(t.bindings[j.key.toLowerCase()]?"unbound":j.key.toLowerCase());function Pt(){S={};for(let[j,R]of Object.entries(t.bindings))S[R]=j}Pt();let vt=n.gameBridge({hz:()=>!o||o.phase==="\u7ED3\u7B97"?30:t.fps,frozen:()=>!H()||!!v,key:j=>({z:"v",x:"c",c:"x",b:"g"})[_t(j)]||_t(j),speed:()=>z()?.charge!=null?Co(z().charge)[2]:1,blink:j=>Z("blink",j),blockPointer(j){return!o||!H()||v||et()||b?!0:(j.button===0&&Z("skill"),!1)},before(j){let R=V();if(!R||((!vt.actor||R.g!==N||I!==R.id)&&(vt.select(Ln[R.g],R),N=R.g,C=R.warp,I=R.id),!vt.actor))return;R.warp!==C&&(vt.warp(R),C=R.warp);let lt=vt.actor;if(H()||lt.p.copy(R),R.free&&(lt.cool=0),R.mask!=null&&!vt.keys.size&&performance.now()-L>3e3&&H()&&!v){let Mt=vt.flock.blobs.find(Rt=>Rt.d.gift==="\u666E\u901A"&&Vt(Rt.p,R)<10),wt=Mt?new ot().subVectors(Mt.p,R):new ot(Math.sin(o.t),0,Math.cos(o.t));(wt.length()>1.2||!Mt)&&(wt.normalize(),lt.p.x+=wt.x*j,lt.p.z+=wt.z*j)}},draw(j){Y++;let R=V();if(!(!o||!R||!vt.actor)){if(o.phase==="\u5012\u6570"&&(vt.view.dist=5.6+o.left*8),H()||vt.actor.p.copy(R),R===z()&&H()&&!v&&R.warp===C){let lt=vt.actor,Mt=vt.camera.getWorldDirection(new ot),wt={...Do(lt.p),dir:Do(Mt),shade:!!lt.shading,aim:vt.target?Do(vt.target):null,fast:!!(lt.fly||vt.keys.has("shift")),warp:C};u===a?Ft(R,wt):performance.now()-G>42&&(p?.send({move:wt},u),G=performance.now()),R.mask!=null&&wt.fast&&Z("unmask")}Lt(o,R),nd(vt,o,R,w?xn("inkRadar"):null,j)}}}),Lt=Wp(vt,ft);vt.home(),vt.quality(t.q);function Ft(j,R){!j||!br(j)||o.pause||!Ni(o)||R.warp!==j.warp||![R.x,R.y,R.z,R.dir?.x,R.dir?.y,R.dir?.z].every(Number.isFinite)||Math.abs(R.x)>310||Math.abs(R.z)>250||Math.abs(R.y)>500||Object.assign(j,Do(R),{dir:Do(R.dir),shade:!!R.shade,aim:R.aim&&Do(R.aim),fast:!!R.fast})}function ct(j,R="paper"){s.innerHTML=j?`<section class="${R}">${j}</section>`:"",s.className=j?"shown":"",j&&vt.unlock()}function le(){vt.home(),document.body.classList.remove("inkLive"),r.innerHTML="",xn("inkRadar").hidden=!0,ct(`<i class="stamp">\u904A</i><small>\u5C71 \u6D77 \u540C \u904A\u3000\xB7\u3000\u58F9</small><h1>\u5FBD\u58A8\u8BA1\u5212</h1><p>\u4E00\u58A8\u5165\u5C71\u6CB3\u3000\u4E0E\u53CB\u9010\u4E91\u95F4</p>
  ${ie("solo","\u5355\u4EBA\u6E38\u73A9")+ie("create","\u521B\u5EFA\u623F\u95F4")+ie("join","\u52A0\u5165\u623F\u95F4")+ie("settings","\u6E38\u620F\u8BBE\u7F6E")+ie("guide","\u64CD\u4F5C\u6307\u5357")}
  <a href="#original" data-do="original">\u539F\u7248\u81EA\u7531\u63A2\u7D22 \u2197</a>`,"scroll")}function Dt(j){ct(`<small>\u5FBD\u58A8\u8BA1\u5212\u3000/\u3000\u8054\u673A</small><h2>${j==="create"?"\u521B\u5EFA":"\u52A0\u5165"}\u623F\u95F4</h2>
  <label>\u6635\u79F0 <input id="nick" maxlength="12" value="${_i(localStorage.inkNick||"")}"></label>
  ${j==="join"?'<label>\u623F\u95F4\u53F7 <input id="roomNumber" maxlength="6" value="'+_i(new URLSearchParams(location.search).get("room")||"")+'"></label>':""}
  <p>\u4EC5\u4E0E\u719F\u4EBA\u5206\u4EAB \xB7 \u540C\u540D\u53EF\u6062\u590D\u79BB\u7EBF\u5E2D\u4F4D</p>${ie("go"+j,"\u8FDB\u5165\u5927\u5385",!0)+ie("back","\u8FD4\u56DE")}`)}function X(){if(o)return;let j=a===c;ct(`<small>\u7B49 \u5F85 \u5927 \u5385\u3000/\u3000${h?"\u623F\u95F4 "+h:"\u672C\u5730\u79BB\u7EBF"}</small><h2>\u5C71\u6CB3\u76F8\u4F1A</h2>
   ${l.map(R=>`<div class="seat"><b>${_i(R)}</b> ${R===c?"\u623F\u4E3B ":""}${u===R?"\u4E3B\u673A ":""}${R===f?"\u5907\u7528 ":""}${R!==a&&!p?.ready(R)?"\u8FDE\u63A5\u4E2D":m[R]?"\u5DF2\u51C6\u5907":"\u5F85\u51C6\u5907"} <span>${g[R]?"\u6293\u6355":"\u9003\u8DD1"}</span></div>`).join("")}
   ${j?`<label>AI \u6293\u6355\u8005 <select id="bots">${ko(h?[0,1,2,3]:[1,2,3],x)}</select></label><label>\u96BE\u5EA6 <select id="level">${ko(["\u6B63\u5E38","\u56F0\u96BE"],y?"\u56F0\u96BE":"\u6B63\u5E38")}</select></label>
   ${h?'<label>\u6E38\u620F\u4E3B\u673A <select id="machine">'+ko(l,u)+'</select></label><label>\u5907\u7528\u4E3B\u673A <select id="spare">'+ko(["\u65E0",...l.filter(R=>R!==u)],f||"\u65E0")+"</select></label>":""}`:""}
   <footer>${h?ie("invite","\u590D\u5236\u9080\u8BF7")+ie("role","\u5207\u6362\u9635\u8425")+ie("prepare",m[a]?"\u53D6\u6D88\u51C6\u5907":"\u51C6\u5907"):""}${j?ie("start","\u8FDB\u5165\u7EC3\u4E60",!0):""}${ie("quit","\u79BB\u5F00")}</footer>`)}function nt(){p?.send({lobby:{host:u,backup:f,ai:x,hard:y,roles:g,ready:m}})}function ht(){o=Qp(l.map(j=>({name:j,id:j,h:!!g[j]})),x,y),C=N=-1,v="",T="",I="",bt()}function Z(j,R){o&&(u===a?Ta(o,z(),j,R):p?.send({cmd:j,arg:R},u))}function D(j){if(j==="start"&&ht(),j==="pause"&&o&&(o.pause=o.pause?0:o.bank),j==="end"){if(o&&o.phase!=="\u7ED3\u7B97"&&(o.phase==="\u64A4\u79BB"||o.phase==="\u5E38\u89C4"&&o.t>=180)){o.phase="\u7ED3\u7B97",o.win="\u63D0\u524D\u7ED3\u675F",o.abort=!0,v="";return}o=null,p?.send({end:!0}),P()}}function P(){o=null,m={},v="",T="",C=N=-1,I="",vt.stop(),Lt(null),nd(vt,null),le(),X()}function J(j){if(location.protocol==="file:")return ft("\u8054\u673A\u9700\u542F\u52A8 npm start \u6216\u6253\u5F00\u5DF2\u90E8\u7F72\u7684\u6E38\u620F\u7F51\u5740");if(a=xn("nick").value.trim(),h=j?String(Math.floor(1e5+Math.random()*9e5)):xn("roomNumber").value.trim(),a in Object.prototype||!/^[\p{L}\p{N}_-]{1,12}$/u.test(a)||!/^\d{6}$/.test(h))return ft("\u8BF7\u586B\u5199\u6635\u79F0\u548C\u516D\u4F4D\u623F\u95F4\u53F7");localStorage.inkNick=a,u=c=a,l=[a],p?.close(),p=Cm(a,h,j,R=>{let lt=u;l=R,c=l[0],l.includes(u)||(u=f&&l.includes(f)?f:c,o&&lt!==u&&!Q&&(Q=Date.now()+15e3,ft("\u4E3B\u673A\u79BB\u7EBF\uFF0C\u7B49\u5F85 15 \u79D2\u540E\u63A5\u7BA1"))),u===f&&(f=""),a===c&&nt(),o||X()},(R,lt)=>{if(R===c&&lt.lobby&&({host:u,backup:f,ai:x,hard:y,roles:g,ready:m}=lt.lobby,o||X()),R===u&&lt.state&&(o=lt.state,Q=0,bt()),R===u&&lt.end&&P(),a===c&&["role","prepare"].includes(lt.action)&&!o&&(lt.action==="role"?g[R]=!g[R]:m[R]=!m[R],nt(),X()),a!==u||(R===c&&lt.admin&&D(lt.admin),!o))return;let Mt=o.ps.find(wt=>wt.id===R&&!wt.ai);Mt&&lt.move&&Ft(Mt,lt.move),Mt&&lt.cmd&&Ta(o,Mt,lt.cmd,lt.arg)},ft)}function rt(){v="settings";let j={w:"\u524D\u8FDB",a:"\u5DE6\u8F6C",s:"\u540E\u9000",d:"\u53F3\u8F6C",q:"\u5929\u8D4B",r:"\u526F\u6280\u80FD",f:"\u8D77\u964D",b:"\u9644\u5F71\u6280\u80FD",v:"\u9635\u8425\u6280",e:"\u4EA4\u4E92",g:"\u6807\u8BB0",z:"\u89C6\u89D2",x:"\u4FEF\u77B0",c:"\u4E0B\u6F5C",m:"\u5730\u56FE",n:"\u5BFC\u822A",t:"\u8BF4\u660E"," ":"\u8DF3\u8DC3",shift:"\u52A0\u901F"};ct(`<h2>\u6E38\u620F\u8BBE\u7F6E</h2><label>\u753B\u8D28 <select id="q">${ko(["\u6781\u7B80","\u6D41\u7545","\u5747\u8861","\u7CBE\u7F8E"],t.q==="low"?"\u6D41\u7545":t.q==="high"?"\u7CBE\u7F8E":"\u5747\u8861")}</select></label>
   <label>\u5E27\u7387 <select id="fps">${ko([30,45,60,90,120,240],t.fps)}</select></label>
   ${ie("safe",t.safe?"\u6027\u80FD\u4FDD\u62A4 \xB7 \u5F00":"\u6027\u80FD\u4FDD\u62A4 \xB7 \u5173")+ie("sound",t.volume?"\u58F0\u97F3 \xB7 \u5F00":"\u58F0\u97F3 \xB7 \u5173")}
   <p>\u70B9\u51FB\u64CD\u4F5C\u540E\u6309\u65B0\u952E\uFF0C\u91CD\u590D\u952E\u4F4D\u4F1A\u63D0\u793A\u51B2\u7A81\u3002</p>
   <div class="keyGrid">${Object.entries(j).map(([R,lt])=>ie("bind:"+R,lt+" "+(t.bindings[R]||R).toUpperCase(),_===R)).join("")}</div>
   <footer>${ie("reset","\u91CD\u7F6E")+ie("back","\u5B8C\u6210",!0)}</footer>`)}function d(){v="guide",ct(`<h2>\u5C71\u6D77\u884C\u65C5\u6307\u5357</h2><p>W \u524D\u8FDB\uFF0CA / D \u8F6C\u5411\uFF0CS \u6389\u5934\uFF0CTab \u5207\u6362\u64CD\u63A7\u65B9\u5F0F\u3002\u7A7A\u683C\u4E0A\u5347\uFF0CC \u4E0B\u6F5C\uFF0CShift \u52A0\u901F\uFF0CZ \u5207\u6362\u89C6\u89D2\uFF0CX \u4FEF\u77B0\u3002Alt \u91CA\u653E\u9F20\u6807\u3002</p>
 <p>\u9003\u8DD1\u8005\u9760\u8FD1\u9752\u8272\u4EFB\u52A1\u5149\u5708\uFF0C\u6309\u4F4F E\uFF0C\u7B26\u6587\u9898\u6309 1\uFF5E3\u3002V \u590D\u5236\u9644\u8FD1\u666E\u901A\u56E2\u5B50\u3002\u6293\u6355\u8005\u5FAA\u58A8\u8FF9\u9760\u8FD1\uFF0C\u671D\u76EE\u6807\u6309\u4F4F V \u84C4\u529B\u540E\u677E\u5F00\u3002\u4E09\u6B21\u88AB\u6355\u5373\u6DD8\u6C70\u3002</p>
 <p>M \u4E16\u754C\u56FE\uFF0CN \u5C0F\u5730\u56FE\uFF0CG \u6807\u8BB0\uFF0CT \u6280\u80FD\u8BF4\u660E\uFF0CEsc \u83DC\u5355\u3002\u6700\u7EC8\u9636\u6BB5\u7559\u5728\u91D1\u8272\u64A4\u79BB\u533A 5 \u79D2\uFF0C\u8D85\u8FC7\u534A\u6570\u9003\u51FA\u5373\u53EF\u53D6\u80DC\u3002</p>
 ${Ln.map(j=>"<p><b>"+j+"</b>\u3000"+Ji[j]+"</p>").join("")}${ie("back","\u8FD4\u56DE")}`)}function O(){v=_="",o?(ct(""),T="",bt()):le()}function W(){v="menu",vt.stop(),ct(`<h2>\u5BF9\u5C40\u83DC\u5355</h2>${ie("back","\u7EE7\u7EED",!0)+ie("settings","\u8BBE\u7F6E")+ie("guide","\u6307\u5357")+ie("layout","\u79FB\u52A8\u9762\u677F")+(c===a?ie("pause",o.pause?"\u6062\u590D":"\u6682\u505C")+ie("end","\u7ED3\u675F\u672C\u5C40"):"")+ie("quit","\u9000\u51FA\u623F\u95F4")}`)}function $(j){a===c&&(u===a?D(j):p.send({admin:j},u))}function it(){v="map",vt.stop(),ct(`<h2>\u5C71\u6D77\u56FE\u3000<small>${o.phase==="\u7EC3\u4E60"?"\u70B9\u51FB\u5730\u70B9\u77AC\u79FB":"\u70B9\u51FB\u5730\u70B9\u6807\u8BB0 \xB7 \u7AD9\u5728\u9635\u5185\u53EF\u4F20\u9001"}</small></h2>
  <div class="worldMap"><canvas width="900" height="680" id="landMap"></canvas></div>
  ${Ui.map((j,R)=>Tr(o,j)?ie("gate:"+R,j.name):"").join("")}${ie("back","\u8FD4\u56DE")}`,"paper atlasInk"),at()}function tt(j){return o.jobs.filter(R=>!j.h||R.special||o.t-R.born>=10).map(R=>j.h&&!R.special?{...R,x:Math.round(R.x/50)*50,z:Math.round(R.z/50)*50,title:"\u4EFB\u52A1\u533A\u57DF"}:R)}function st(j){return j.h&&o.lead==="\u9003\u8DD1\u65B9"&&o.t<5?[]:o.doors}function at(){let j=xn("landMap"),R=V();!j||!R||(id(j,o,R,!1),j.onclick=lt=>{let Mt={x:(lt.offsetX/j.clientWidth*900-450)/1.46,z:(lt.offsetY/j.clientHeight*680-340)/1.44},wt=Di.map((Rt,Bt)=>({i:Bt,d:Math.hypot(Mt.x-Rt.x,Mt.z-Rt.z)})).sort((Rt,Bt)=>Rt.d-Bt.d)[0].i;o.phase==="\u7EC3\u4E60"?Z("jump",wt):Z("mark",{spot:wt,kind:0}),O()})}function bt(){if(!o)return;let j=z(),R=V(),lt=o.phase+"-"+(j?.out||"")+"-"+!!o.pause,Mt=T!==lt;if(Mt&&(T=lt,v="",vt.stop(),ct(""),r.innerHTML="",o.phase!=="\u7EC3\u4E60"&&wr(),o.phase==="\u5E38\u89C4"&&(vt.view.dist=5.6)),v){v==="map"&&at();return}if(document.body.classList.toggle("inkLive",Ni(o)),xn("inkRadar").hidden=!w||!Ni(o),xn("sinan").style.visibility=w?"hidden":"",o.pause)Mt&&ct('<h2>\u5BF9\u5C40\u6682\u505C</h2><p id="time"></p>'+(c===a?ie("pause","\u7EE7\u7EED\u6E38\u620F"):""),"paper");else if(o.phase==="\u7ED3\u7B97"){if(Mt){let wt=qp(o),Rt=wt.find(Bt=>Bt.id===a);ct(`<small>\u5C71 \u6CB3 \u5F55\u3000 /\u3000${o.red} \xB7 ${o.green}</small><h2>${o.win}${o.abort||o.win==="\u5E73\u5C40"?"":"\u80DC"}</h2>
    ${Rt?Xp(Rt):""}
    ${wt.map(Bt=>`<div class="seat">${_i(Bt.name)} ${Bt.ai?"AI":""} \xB7 ${Ia(Bt)} \xB7 ${Ln[Bt.g]}\u3000${Bt.style}\u578B ${Bt.out||""}<span>${!o.abort&&wt.find(Me=>Me.h===Bt.h)===Bt?"MVP\u3000":""}${Bt.total} \u5206 \xB7 ${Bt.total>=85?"S":Bt.total>=70?"A":Bt.total>=55?"B":Bt.total>=40?"C":"D"}</span></div>`).join("")}
    ${c===a?ie("again","\u8FD4\u56DE\u5927\u5385",!0):"\u7B49\u5F85\u623F\u4E3B\u8FD4\u56DE\u5927\u5385"}${ie("quit","\u9000\u51FA")}`)}}else if(o.phase==="\u8EAB\u4EFD"&&Mt)ct("<small>\u672C \u5C40 \u8EAB \u4EFD</small><h1>"+(j?Ia(j):"\u89C2\u6218")+"</h1><p>"+(j?.h?"\u5FAA\u58A8\u8FFD\u8E2A\uFF0C\u5C01\u5370\u9003\u8DD1\u8005":"\u5171\u8D74\u5C71\u6CB3\uFF0C\u5B8C\u6210\u4EFB\u52A1\u5E76\u64A4\u79BB")+"</p>","reveal "+(j?.h?"red":""));else if(o.phase==="\u9635\u5BB9"&&Mt)ct("<h2>\u5C71\u6CB3\u5BF9\u9635</h2>"+o.ps.map(wt=>'<div class="seat">'+_i(wt.name)+(wt.ai?" \xB7 AI":"")+"<span>"+Ia(wt)+" \xB7 "+Ln[wt.g]+"</span></div>").join(""));else if(o.phase==="\u5012\u6570")ct("<h1>"+Math.ceil(o.left)+"</h1>","countdown");else if(o.phase==="\u9009\u89D2"){let wt=o.ps.map(Rt=>Rt.ready+":"+Rt.g).join();(Mt||s.dataset.hash!==wt)&&(s.dataset.hash=wt,ct(`<small>\u9009\u62E9\u5929\u8D4B\u3000\xB7\u3000<span id="time"></span></small><h2>${j?.ready?"\u5929\u8D4B\u5DF2\u9009 \xB7 \u7B49\u5F85\u961F\u53CB":o.retry?"\u5929\u8D4B\u51B2\u7A81 \xB7 \u8BF7\u91CD\u9009":"\u9009\u62E9\u4F60\u7684\u5929\u8D4B"}</h2>
    <div class="inkCards">${Ln.map((Rt,Bt)=>`<button data-do="gift:${Bt}" class="${Bt===j?.g?"chosen":""}"><i style="background:${uc[Bt]}">${Rt[1]}</i><b>${Rt}</b><p>${Ji[Rt]}</p></button>`).join("")}</div>
    ${o.ps.filter(Rt=>Rt.h===j?.h).map(Rt=>_i(Rt.name)+" \xB7 "+(Rt.ready?Ln[Rt.g]:"\u5F85\u9009")).join("\u3000")}`,"paper wideInk"))}else if(Ni(o)&&R){let wt=tt(R),Rt=wt.find(Xt=>Xt.owner===R.id)||wt.find(Xt=>Xt.uid===E)||wt.slice().sort((Xt,Yn)=>Vt(Xt,R)-Vt(Yn,R))[0],Bt=wt.find(Xt=>Vt(Xt,R)<5),Me=st(R).slice().sort((Xt,Yn)=>Vt(Xt,R)-Vt(Yn,R))[0],Ie=Me||Rt||o.ps.find(Xt=>Xt.h===R.h&&Xt.seal),vn=Ie&&Math.round(Vt(R,Ie)),Ae=Ie?Math.atan2(Ie.x-R.x,Ie.z-R.z)-Math.atan2(R.dir.x,R.dir.z):0,nn=o.phase==="\u7EC3\u4E60",$n=o.phase==="\u64A4\u79BB",Yo=Math.min(...o.ps.filter(Xt=>Xt.h&&!Xt.out).map(Xt=>Vt(R,Xt)));r.style.boxShadow=!R.h&&Yo<30?"inset 0 0 "+(80-Yo*2)+"px #75241caa":"";let Xa=o.events.find(Xt=>o.t<Xt.t&&Xt.t-o.t<=5),zr=$n?[120,60].find(Xt=>o.left>Xt&&o.left-Xt<=5):null,$a=R.alert?"\u4F60\u5DF2\u88AB\u6807\u8BB0":zr?"\u4F20\u9001\u9635\u5373\u5C06\u5173\u95ED":o.locked?o.locked+"\u80DC\u5C40\u5DF2\u5B9A":o.effect||(Xa&&o.phase==="\u5E38\u89C4"?Xa.title+" \u5373\u5C06\u53D1\u751F":""),Fr=o.jobs.find(Xt=>Xt.owner===a),Ya=`<div id="bar" class="hudbox"><meter min="0" max="${o.limit}" value="${o.red}"></meter>\u3000${o.phase}\u3000${Lm(o.left)}\u3000<meter min="0" max="${o.target}" value="${o.green}"></meter></div>
    <div id="callout">${_i($a)}${R.immune?"\u3000\u4FDD\u62A4 "+Math.ceil(R.immune)+"s":""}${R.jump?"\u3000\u4F20\u9001 "+Math.ceil(R.jump.time):""}${R.exit?"\u3000\u64A4\u79BB "+Math.ceil(5-R.exit):""}</div>
    <div id="party" class="hudbox">${Ia(R)} \xB7 ${Ln[R.g]}\u3000${ie("guide","?")}${ie("menu","\u2630")}<br>${o.ps.filter(Xt=>Xt.h===R.h).map(Xt=>_i(Xt.name)+"\u3000"+(Xt.out||(Xt.seal?"\u5C01 "+Math.ceil(Xt.seal):Xt.away?"\u79BB\u7EBF":Ln[Xt.g]))).join("<br>")}<br>${ie("map","M \u5C71\u6D77\u56FE")}${ie("nav","N")}<br><small>${F} FPS\u3000${p?"\u8054\u673A":"\u672C\u5730"}</small></div>
    <div id="quests" class="hudbox">${nn?"\u7EC3\u4E60 \xB7 \u81EA\u7531\u63A2\u7D22<br>\u6309 M \u9009\u62E9\u7EC3\u4E60\u5730\u70B9":$n?"\u5DF2\u64A4\u79BB "+o.ps.filter(Xt=>Xt.out==="\u64A4\u79BB").length+" / "+o.n+" \u4EBA":(R.h?"\u60C5\u62A5":"\u4EFB\u52A1")+"\u3000"+ie("more",A?"\u6536\u8D77":"\u5168\u90E8")}
    ${Ie?`<h3>${Me?"\u64A4\u79BB \xB7 "+Me.name:R.h?"\u4EFB\u52A1\u533A\u57DF":_i(Ie.title||"\u6551\u63F4")}</h3><span class="bearing" style="transform:rotate(${-Ae}rad)">\u2191</span> ${vn} m\u3000${R.h&&!Me?"":_i(Ie.name||"")}`:""}
    ${Rt&&!R.h?"<p>"+Rt.need+" \u4EBA \xB7 "+Rt.points+" \u5206 \xB7 "+Math.floor(Rt.progress*100)+"%<br>"+(Rt.owner?"\u62A4\u9001\u81F3\u7EC8\u70B9":Rt.cargo?"\u53D6\u5B9D \xB7 \u9001\u81F3 "+Rt.to.name:Rt.code?"\u6309\u6570\u5B57\u590D\u73B0\u58A8\u7EB9":Rt.kind===4?"\u9762\u5411\u5149\u5708\u4E2D\u5FC3\u6309\u4F4F E":Rt.route?"\u7B2C "+(Rt.stage+1)+" \u5904 \xB7 \u6309\u4F4F E":"\u9760\u8FD1\u540E\u6309\u4F4F E")+"</p>":""}
    ${A?wt.map(Xt=>ie("track:"+Xt.uid,(R.h?"\u533A\u57DF":Xt.title)+" "+Math.round(Vt(R,Xt))+"m",Xt.uid===E)).join(""):""}
    ${Fr?"<p>\u643A\u5B9D\u4E2D \xB7 \u7981\u7528\u5929\u8D4B</p>":""}
    ${M||nn?"<p>"+Ji[Ln[R.g]]+"</p>":""}${ie("help","T \u6280\u80FD\u8BF4\u660E")}</div>
    <div id="actionsInk" class="hudbox">
    ${j?.seal?"\u5C01\u5370\u4E2D "+Math.ceil(j.seal)+"s\u3000\u6551\u63F4 "+Math.round(j.rescue*100)+"%\u3000\u6309 "+j.rune+" \u89E3\u58A8 "+j.runes+"/"+(j.hits===1?12:20):j?.out||!j?"\u89C2\u6218 \xB7 "+_i(R.name)+" "+ie("watch","\u4E0B\u4E00\u4F4D"):`
    ${nn?"<div>"+Ln.map((Xt,Yn)=>ie("gift:"+Yn,Xt,Yn===j.g)).join("")+ie("rolePractice",Ia(j)+" \u21C4")+ie("free","\u51B7\u5374 "+(j.free?"\u5173":"\u5F00"))+ie("town","\u56DE\u6751")+ie("finish",j.ready?"\u5DF2\u51C6\u5907":"\u7EC3\u4E60\u5B8C\u6BD5",!0)+"</div>":""}
    ${Bt?.code&&!j.h?"\u4F9D\u6B21\u6309 "+Bt.code.split("").join(" \xB7 ")+"\u3000\u5DF2\u5B8C\u6210 "+Math.round(Bt.code.length*Bt.progress):""}
    ${j.h?"V \u7F1A\u58A8 "+(j.charge!=null?Math.round(Math.min(1,j.charge)*100)+"%":""):"V "+(j.mask!=null?"\u89E3\u9664\u4F2A\u88C5":"\u4F2A\u88C5")} ${j.cd?Math.ceil(j.cd)+"s":""}\u3000Q ${Ln[R.g]} ${j.blink?Math.ceil(j.blink)+"s":""}\u3000E \u4EA4\u4E92\u3000G \u6807\u8BB0\u3000Esc \u83DC\u5355
    ${Ui.some(Xt=>Vt(j,Xt)<6)?ie("map",j.gateCd?"\u4F20\u9001\u51B7\u5374 "+Math.ceil(j.gateCd):"\u4F20\u9001\u9635"):""}`}</div>`,jo=document.createElement("template");jo.innerHTML=Ya;for(let Xt of jo.content.children){let Yn=xn(Xt.id);Yn?Yn.innerHTML!==Xt.innerHTML&&!Yn.matches(":active")&&(Yn.innerHTML=Xt.innerHTML):r.append(Xt.cloneNode(!0)),t.hud[Xt.id]&&Object.assign(xn(Xt.id).style,t.hud[Xt.id])}}xn("time")&&(xn("time").textContent=Lm(o.pause||o.left))}function kt(j){let[R,lt]=j.split(":"),Mt=+lt;if(R==="original"&&(location.hash="original",location.reload()),R==="solo"&&(a=u=c="\u65C5\u4EBA",l=[a],h="",g={},X()),(R==="create"||R==="join")&&Dt(R),(R==="gojoin"||R==="gocreate")&&J(R==="gocreate"),R==="guide"&&d(),R==="settings"&&rt(),R==="safe"&&(t.safe=!t.safe,e(),rt()),R==="sound"&&(t.volume=!t.volume,bo(t.volume),e(),rt()),R==="bind"&&(_=lt,rt()),R==="reset"&&(t={...Im,bindings:{},hud:{}},e(),Pt(),vt.quality(t.q),rt()),R==="layout"&&(O(),b=!0,ft("\u62D6\u52A8\u9762\u677F \xB7 \u6EDA\u8F6E\u8C03\u6574\u5927\u5C0F \xB7 Shift \u6EDA\u8F6E\u8C03\u6574\u900F\u660E\u5EA6 \xB7 Esc \u5B8C\u6210")),R==="back"&&O(),R==="menu"&&W(),R==="quit"){p?.close(),location.replace(location.href.split("?")[0]),location.reload();return}if(R==="invite"){let wt=location.origin+location.pathname+"?room="+h;navigator.clipboard?.writeText(wt).then(()=>ft("\u9080\u8BF7\u94FE\u63A5\u5DF2\u590D\u5236")).catch(()=>prompt("\u9080\u8BF7\u94FE\u63A5",wt))}if((R==="role"||R==="prepare")&&(a!==c?p.send({action:R},c):(R==="role"?g[a]=!g[a]:m[a]=!m[a],nt(),X())),R==="start"){if(l.length>9||!l.some(wt=>!g[wt])||!x&&!l.some(wt=>g[wt]))return ft("\u9700 1\uFF5E9 \u4F4D\u771F\u4EBA\u4E14\u53CC\u65B9\u90FD\u6709\u4EBA");if(l.some(wt=>wt!==a&&(!p.ready(wt)||!m[wt])))return ft("\u7B49\u5F85\u961F\u53CB\u8FDE\u63A5\u5E76\u51C6\u5907");$("start")}R==="end"&&confirm("\u786E\u5B9A\u63D0\u524D\u7ED3\u675F\u672C\u5C40\uFF1F")&&$("end"),R==="again"&&$("end"),R==="pause"&&(v="",$(R),T=""),R==="finish"&&Z("ready"),R==="gift"&&Z("choose",Mt),R==="free"&&Z("free"),R==="rolePractice"&&Z("switch"),R==="town"&&Z("jump",Di.findIndex(wt=>wt.id==="town")),R==="map"&&it(),R==="gate"&&(Z("jump",o.phase==="\u7EC3\u4E60"?Di.indexOf(Ui[Mt]):Mt),O()),R==="track"&&(E=Mt),R==="more"&&(A=!A),R==="help"&&(M=!M),R==="watch"&&k++,R==="nav"&&(w=!w,bt()),R==="mark"&&(Z("mark",{kind:Mt}),O())}i.onclick=j=>{let R=j.target.closest("[data-do]");R&&!b&&kt(R.dataset.do)},xn("sinan").onclick=xn("inkRadar").onclick=()=>kt("nav"),i.onchange=j=>{let R=j.target,lt=R.value;R.id==="q"&&(t.q=["low","low","auto","high"][R.selectedIndex],vt.quality(t.q)),R.id==="fps"&&(t.fps=+lt),R.id==="bots"&&(x=+lt),R.id==="level"&&(y=lt==="\u56F0\u96BE"),R.id==="machine"&&(u=lt,f===u&&(f=""),X()),R.id==="spare"&&(f=lt==="\u65E0"?"":lt),e(),h&&a===c&&nt()};let Ct=null;r.onpointerdown=j=>{let R=j.target.closest(".hudbox");if(!b||!R)return;let lt=R.getBoundingClientRect();Ct={el:R,x:j.clientX-lt.left,y:j.clientY-lt.top},r.setPointerCapture(j.pointerId)},r.onpointermove=j=>{if(!Ct)return;let R=Ct.el;Object.assign(R.style,{left:j.clientX-Ct.x+"px",top:j.clientY-Ct.y+"px",bottom:"auto",right:"auto",transform:"none"})},r.onpointerup=()=>{if(Ct){let j=Ct.el;t.hud[j.id]=Object.fromEntries(["left","top","right","bottom","transform","scale","opacity"].map(R=>[R,j.style[R]])),e(),Ct=null}},r.onwheel=j=>{var Mt,wt;let R=j.target.closest(".hudbox");if(!b||!R)return;let lt=j.shiftKey?"opacity":"scale";R.style[lt]=Math.max(.4,Math.min(j.shiftKey?1:1.6,(+R.style[lt]||1)-Math.sign(j.deltaY)*.1)),((Mt=t.hud)[wt=R.id]??(Mt[wt]={}))[lt]=R.style[lt],e()};let Tt,Et;function Ut(j){let R=j.type==="keydown",lt=_t(j),Mt=()=>{j.stopImmediatePropagation(),j.preventDefault()};if(_&&R){Mt();let Rt=j.key.toLowerCase();if(lt!=="escape"){if("w a s d q r f b v e g z x c m n t shift tab alt j h p o".split(" ").includes(lt)&&lt!==_||S[Rt]&&S[Rt]!==_)return ft("\u6309\u952E\u51B2\u7A81");t.bindings[_]=Rt,e(),Pt()}_="",rt();return}if(!R&&o&&lt==="e"&&Z("use",!1),!R&&lt==="g"&&clearTimeout(Tt),R&&lt==="escape"&&o){if(vt.target)return;if(Mt(),b){b=!1;return}v?O():Ni(o)&&!o.pause&&W();return}if(!o||v||!Ni(o)||o.pause||b){j.stopImmediatePropagation();return}let wt=z();if(R&&!j.repeat&&["m","n","t"].includes(lt)){Mt(),kt({m:"map",n:"nav",t:"help"}[lt]);return}if(!wt||wt.out){Mt(),R&&lt==="tab"&&k++;return}if(wt.seal){Mt(),R&&!j.repeat&&(lt==="g"&&Z("mark"),+lt&&Z("rune",+lt));return}if(["h","p","o","j","m","n","t"].includes(lt)){Mt();return}if(["w","a","s","d"," "].includes(lt)&&(L=performance.now()),lt==="v"){if(Mt(),j.repeat)return;if(wt.h)Z(R?"down":"up");else if(R)if(wt.mask!=null)Z("unmask");else{let Rt=vt.flock.blobs.filter(Bt=>!Bt.pet&&Bt.d.gift==="\u666E\u901A"&&Vt(Bt.p,wt)<=10).sort((Bt,Me)=>Vt(Bt.p,wt)-Vt(Me.p,wt))[0];Rt?Z("mask",Rt.i):ft("10 \u7C73\u5185\u6CA1\u6709\u666E\u901A\u56E2\u5B50")}return}if(lt==="g"){if(Mt(),j.repeat)return;R?Tt=setTimeout(()=>{v="mark",ct(["\u96C6\u5408","\u5371\u9669","\u534F\u4F5C","\u53D1\u73B0\u654C\u4EBA","\u8DDF\u968F\u6211"].map((Rt,Bt)=>ie("mark:"+Bt,Rt)).join("")+ie("back","\u8FD4\u56DE"))},350):Et?(clearTimeout(Et),Et=0,Z("mark",{kind:1})):Et=setTimeout(()=>{Et=0,Z("mark",{kind:0})},230);return}if(!(!R||j.repeat)&&(lt==="e"&&(Z("use",!0),o.jobs.some(Rt=>Vt(Rt,wt)<5)&&(Z("unmask"),Mt())),"123".includes(lt)&&Z("glyph",+lt),["q","f","b","r"].includes(lt))){if(et()||lt==="q"&&[0,4].includes(wt.g)&&wt.blink){Mt(),ft(et()?"\u8FD0\u8F93\u4E2D\u7981\u7528\u5929\u8D4B":"\u77AC\u79FB\u51B7\u5374\u4E2D");return}Z("skill")}}for(let j of["keydown","keyup"])window.addEventListener(j,Ut,!0);window.addEventListener("blur",()=>{Z("use",!1),clearTimeout(Tt)});let re=performance.now(),_e=0,ee=0;setInterval(()=>{let j=performance.now(),R=Math.min(.5,(j-re)/1e3);if(re=j,!(!o||Date.now()<Q)){if(u===a){for(let lt of o.ps)lt.ai||(l.includes(lt.id)?lt.away=0:lt.away||(lt.away=Date.now()));for(let lt=R;lt>0;lt-=.05)Kp(o,Math.min(.05,lt));p&&j-_e>54&&(_e=j,p.send({state:o}))}j-ee>100&&(ee=j,bt())}},25),setInterval(()=>{F=Y,Y=0,o&&Ni(o)&&t.safe&&!document.hidden&&(K=F<20?K+1:0,K===4&&vt.quality("low"))},1e3),bo(t.volume),le(),location.search.includes("room=")&&Dt("join")}var qt=n=>document.querySelector(n),be=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Bm=["\u5BFB\u5E38","\u8981\u4E8B","\u7D27\u8981"],Pc=["\u65E5","\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D"],Vm="today",xs={q:"",status:"all",project:"all",priority:"all",sort:"manual"},Rc="",Oo=!1,wi=new Set,ka="list",Ks=null;function wn(n,t={}){let e=qt("#toast-zone"),i=document.createElement("div");i.className="toast",i.innerHTML=`<span class="seal-mini">${t.seal||"\u5370"}</span><span>${be(n)}</span>`+(t.undo?'<button class="undo">\u64A4\u9500</button>':""),e.appendChild(i);let s=()=>{i.classList.add("out"),setTimeout(()=>i.remove(),320)};t.undo&&(i.querySelector(".undo").onclick=()=>{Mm(),s()}),setTimeout(s,t.undo?5200:2600)}function Gm(n){if(!n.due)return"";let t=De(),e=be(String(n.due).slice(5).replace("-","/"));if(n.done)return`<span class="chip">${e}</span>`;if(n.due<t)return`<span class="chip overdue">\u903E\u671F ${e}</span>`;if(n.due===t)return'<span class="chip due-today">\u4ECA\u65E5</span>';let i=new Date(n.due+"T00:00:00"),s=Math.round((i-new Date(t+"T00:00:00"))/864e5);return s===1?'<span class="chip">\u660E\u65E5</span>':s<7?`<span class="chip">\u5468${Pc[i.getDay()]}</span>`:`<span class="chip">${e}</span>`}var Dm=n=>n.subtasks.length?`${n.subtasks.filter(t=>t.done).length}/${n.subtasks.length}`:"";function ti(n){Vm=n,document.querySelectorAll(".rail-item").forEach(t=>t.classList.toggle("active",t.dataset.view===n)),document.querySelectorAll(".view").forEach(t=>t.classList.toggle("active",t.id==="view-"+n)),No(),qt("#main").scrollTop=0}function No(n=!1){let t=document.activeElement;!n&&t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName)&&t.closest("#main,#drawer")||{today:sd,tasks:Mi,notes:rd,habits:rw,stats:ow}[Vm]()}var Um=[["\u884C\u5230\u6C34\u7A77\u5904\uFF0C\u5750\u770B\u4E91\u8D77\u65F6\u3002","\u738B\u7EF4 \xB7 \u7EC8\u5357\u522B\u4E1A"],["\u4EBA\u95F2\u6842\u82B1\u843D\uFF0C\u591C\u9759\u6625\u5C71\u7A7A\u3002","\u738B\u7EF4 \xB7 \u9E1F\u9E23\u6DA7"],["\u91C7\u83CA\u4E1C\u7BF1\u4E0B\uFF0C\u60A0\u7136\u89C1\u5357\u5C71\u3002","\u9676\u6E0A\u660E \xB7 \u996E\u9152"],["\u5C0F\u821F\u4ECE\u6B64\u901D\uFF0C\u6C5F\u6D77\u5BC4\u4F59\u751F\u3002","\u82CF\u8F7C \xB7 \u4E34\u6C5F\u4ED9"],["\u665A\u6765\u5929\u6B32\u96EA\uFF0C\u80FD\u996E\u4E00\u676F\u65E0\u3002","\u767D\u5C45\u6613 \xB7 \u95EE\u5218\u5341\u4E5D"],["\u677E\u98CE\u5439\u89E3\u5E26\uFF0C\u5C71\u6708\u7167\u5F39\u7434\u3002","\u738B\u7EF4 \xB7 \u916C\u5F20\u5C11\u5E9C"],["\u63AC\u6C34\u6708\u5728\u624B\uFF0C\u5F04\u82B1\u9999\u6EE1\u8863\u3002","\u4E8E\u826F\u53F2 \xB7 \u6625\u5C71\u591C\u6708"]];function sd(){let n=De(),t=Um[Math.floor(Date.now()/864e5)%Um.length],e=At.tasks.filter(a=>!a.done&&(a.due===n||a.pinnedToday)).sort((a,l)=>l.priority-a.priority||a.order-l.order),i=At.tasks.filter(a=>a.done&&a.completedAt&&De(new Date(a.completedAt))===n).length,s=At.focus.sessions.filter(a=>a.endedAt>Date.now()-7*864e5).reduce((a,l)=>a+l.minutes,0),r=Math.max(0,...At.habits.map(Pa)),o=At.tasks.filter(a=>!a.done).sort((a,l)=>l.priority-a.priority).slice(0,12);qt("#view-today").innerHTML=`
    <div class="view-head"><h2>\u4ECA\u65E5</h2><span class="sub">${n.replace(/-/g," / ")} \xB7 \u5468${Pc[new Date().getDay()]}</span>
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
            <div class="enso-center"><div class="enso-time" id="enso-time">${String(se.preset).padStart(2,"0")}:00</div>
              <div class="enso-state" id="enso-state">\u672A \u542F</div></div>
          </div>
          <div class="focus-presets">${[15,25,50].map(a=>`<button class="preset ${se.preset===a?"active":""}" data-preset="${a}">${a} \u5206</button>`).join("")}</div>
          <div class="focus-controls">
            <button class="btn cinnabar" id="focus-toggle">${se.running?"\u6682\u505C":se.left<se.total?"\u7EE7\u7EED":"\u5F00\u59CB\u4E13\u6CE8"}</button>
            <button class="btn ghost" id="focus-reset">\u91CD\u7F6E</button>
          </div>
          <select class="focus-task" id="focus-task">
            <option value="">\u4E0D\u7ED1\u5B9A\u4E8B\u9879</option>
            ${o.map(a=>`<option value="${a.id}" ${se.taskId===a.id?"selected":""}>${be(a.title)}</option>`).join("")}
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
          <div id="today-list">${e.length?e.map(Hm).join(""):'<div class="empty"><span class="brush">\u95F2</span>\u4ECA\u65E5\u65E0\u4E8B\u6302\u5FC3\u5934\uFF0C\u53BB\u7075\u8D28\u7A7A\u95F4\u770B\u770B\u56E2\u5B50\u5427</div>'}</div>
          <div class="task-add"><input id="today-add" type="text" placeholder="\uFF0B \u843D\u7B14\u4E00\u4EF6\u4E8B\uFF0C\u56DE\u8F66\u5373\u6210\uFF08\u9ED8\u8BA4\u4ECA\u65E5\uFF09" maxlength="80"></div>
        </div>
        <div class="card">
          <div class="card-h"><span class="dot" style="background:var(--bamboo)"></span>\u4ECA\u65E5\u4FEE\u884C
            <button class="more" data-act="goto-habits">\u5168\u90E8 \u2192</button></div>
          <div style="padding:2px 18px 16px">
            ${At.habits.map(a=>{let l=!!a.checks[n];return`<div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px dashed rgba(201,194,174,.45)">
                <button class="habit-check ${l?"done":""}" data-habit="${a.id}" style="width:36px;height:36px;font-size:15px">${l?"\u6210":"\u4FEE"}</button>
                <span style="flex:1;font-size:14px;${l?"color:var(--ink-4)":""}">${be(a.name)}</span>
                <span class="streak">${Pa(a)} \u5929</span></div>`}).join("")}
          </div>
        </div>
      </div>
    </div>`,Lc()}function Hm(n){return`<div class="task-row ${n.done?"done":""}" data-id="${n.id}">
    ${Oo?`<input type="checkbox" class="bulk-check" data-bulk="${n.id}" ${wi.has(n.id)?"checked":""}>`:""}
    <button class="task-check ${n.done?"done":""}" data-check="${n.id}" aria-label="\u5B8C\u6210">
      <svg viewBox="0 0 18 18"><path d="M3 9.5 L7 13.5 L15 4.5"/></svg></button>
    <div class="task-main" data-open="${n.id}">
      <span class="task-title">${be(n.title)}</span>
      <div class="task-meta">
        <span class="pri-dot p${n.priority}" title="${Bm[n.priority]}"></span>
        <span class="chip proj">${be(n.project)}</span>
        ${Gm(n)}
        ${n.tags.map(t=>`<span class="chip tag">${be(t)}</span>`).join("")}
        ${Dm(n)?`<span class="chip">\u5B50\u4E8B ${Dm(n)}</span>`:""}
      </div>
    </div>
    <div class="task-side">
      <button class="row-act" data-pin="${n.id}" title="${n.pinnedToday?"\u79FB\u51FA\u4ECA\u65E5":"\u9489\u5165\u4ECA\u65E5"}">${n.pinnedToday?"\u25C9":"\u25CB"}</button>
      <button class="row-act" data-del="${n.id}" title="\u5220\u9664">\u2715</button>
    </div>
  </div>`}function iw(){let n=[...At.tasks],t=xs,e=De();if(t.q){let i=t.q.toLowerCase();n=n.filter(s=>(s.title+s.note+s.tags.join("")+s.project).toLowerCase().includes(i))}if(t.status==="open"&&(n=n.filter(i=>!i.done)),t.status==="done"&&(n=n.filter(i=>i.done)),t.project!=="all"&&(n=n.filter(i=>i.project===t.project)),t.priority==="high"&&(n=n.filter(i=>i.priority>=1)),t.priority==="top"&&(n=n.filter(i=>i.priority===2)),t.due==="week"){let i=De(new Date(Date.now()+6048e5));n=n.filter(s=>s.due&&s.due<=i)}return t.due==="today"&&(n=n.filter(i=>i.due===e)),t.sort==="due"?n.sort((i,s)=>(i.due||"9999").localeCompare(s.due||"9999")):t.sort==="priority"?n.sort((i,s)=>s.priority-i.priority):t.sort==="created"?n.sort((i,s)=>s.createdAt-i.createdAt):n.sort((i,s)=>i.order-s.order),n}function Mi(){let n=iw(),t=xs;qt("#view-tasks").innerHTML=`
    <div class="view-head"><h2>\u8BF8\u4E8B</h2><span class="sub">${At.tasks.filter(e=>!e.done).length} \u4EF6\u672A\u4E86 \xB7 ${At.tasks.filter(e=>e.done).length} \u4EF6\u5DF2\u6210</span>
      <span class="spacer"></span>
      <button class="btn small ${Oo?"cinnabar":""}" data-act="bulk-toggle">${Oo?"\u9000\u51FA\u6279\u91CF":"\u6279\u91CF"}</button>
      <button class="btn small cinnabar" data-act="new-task">\uFF0B \u65B0\u5EFA</button></div>
    <div class="brush-divider"></div>
    <div class="toolbar">
      <div class="search"><svg viewBox="0 0 24 24" width="13" height="13"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <input id="task-q" type="text" placeholder="\u641C\u7D22\u8BF8\u4E8B\u2026" value="${be(t.q)}"></div>
      <div class="seg">
        <button data-status="all" class="${t.status==="all"?"active":""}">\u5168\u90E8</button>
        <button data-status="open" class="${t.status==="open"?"active":""}">\u672A\u4E86</button>
        <button data-status="done" class="${t.status==="done"?"active":""}">\u5DF2\u6210</button>
      </div>
      <select class="filter" id="f-project"><option value="all">\u5168\u90E8\u9879\u76EE</option>
        ${At.projects.map(e=>`<option ${t.project===e?"selected":""}>${be(e)}</option>`).join("")}</select>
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
        ${At.savedViews.map(e=>`<option value="${e.id}">${be(e.name)}</option>`).join("")}
        <option value="__save">\uFF0B \u4FDD\u5B58\u5F53\u524D\u7B5B\u9009</option></select>
      <div class="seg" style="margin-left:auto">
        <button data-vm="list" class="${ka==="list"?"active":""}">\u5217\u8868</button>
        <button data-vm="kanban" class="${ka==="kanban"?"active":""}">\u770B\u677F</button></div>
    </div>
    ${Oo&&wi.size?`<div class="bulk-bar"><span>\u5DF2\u9009 ${wi.size} \u4EF6</span>
      <button class="btn" data-bulk-act="done">\u6279\u91CF\u5B8C\u6210</button>
      <button class="btn danger" data-bulk-act="del">\u6279\u91CF\u5220\u9664</button>
      <button class="btn" data-bulk-act="clear" style="margin-left:auto">\u53D6\u6D88\u9009\u62E9</button></div>`:""}
    ${ka==="list"?`
      <div class="card"><div id="task-list">
        ${n.length?n.map(Hm).join(""):'<div class="empty"><span class="brush">\u7A7A</span>\u6B64\u5904\u65E0\u4E00\u4E8B\uFF0C\u843D\u7B14\u751F\u82B1</div>'}
      </div>
      <div class="task-add"><input id="task-add" type="text" placeholder="\uFF0B \u843D\u7B14\u4E00\u4EF6\u4E8B\uFF0C\u56DE\u8F66\u5373\u6210" maxlength="80"></div></div>`:sw(n)}`,ka==="list"?hw(qt("#task-list"),".task-row",e=>{te(i=>e.forEach((s,r)=>{let o=i.tasks.find(a=>a.id===s);o&&(o.order=r)}))}):uw()}function sw(n){return`<div class="kanban">${[{key:"todo",name:"\u5F85\u529E",items:n.filter(e=>!e.done&&!e.pinnedToday)},{key:"doing",name:"\u5728\u505A",items:n.filter(e=>!e.done&&e.pinnedToday)},{key:"done",name:"\u5DF2\u6210",items:n.filter(e=>e.done)}].map(e=>`
    <div class="kan-col" data-col="${e.key}"><h4>${e.name} <b>${e.items.length}</b></h4>
      ${e.items.map(i=>`<div class="kan-card ${i.done?"done":""}" data-id="${i.id}">
        <div class="t">${be(i.title)}</div>
        <div class="task-meta"><span class="pri-dot p${i.priority}"></span><span class="chip proj">${be(i.project)}</span>${Gm(i)}</div>
      </div>`).join("")||'<div class="empty" style="padding:18px 6px;font-size:11px">\u865A\u4F4D\u4EE5\u5F85</div>'}
    </div>`).join("")}</div>`}function rd(){let n=[...At.notes].sort((t,e)=>e.pinned-t.pinned||e.updatedAt-t.updatedAt);if(Rc){let t=Rc.toLowerCase();n=n.filter(e=>(e.title+e.body+e.tags.join("")).toLowerCase().includes(t))}qt("#view-notes").innerHTML=`
    <div class="view-head"><h2>\u7B14\u58A8</h2><span class="sub">${At.notes.length} \u7BC7 \xB7 \u53CC\u94FE\u4EA4\u7EC7</span>
      <span class="spacer"></span><button class="btn small cinnabar" data-act="new-note">\uFF0B \u65B0\u7BC7</button></div>
    <div class="brush-divider"></div>
    <div class="toolbar"><div class="search" style="flex:0 1 300px">
      <svg viewBox="0 0 24 24" width="13" height="13"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      <input id="note-q" type="text" placeholder="\u5168\u6587\u641C\u7D22\u7B14\u58A8\u2026" value="${be(Rc)}"></div></div>
    <div class="notes-grid">${n.map(t=>`
      <div class="note-card ${t.pinned?"pinned":""}" data-note="${t.id}">
        <h3>${be(t.title)}</h3>
        <div class="excerpt">${be(t.body.replace(/[#>*`\[\]-]/g,"").slice(0,120))}</div>
        <div class="foot">${t.tags.map(e=>`<span class="chip tag">${be(e)}</span>`).join("")}
          <span class="date">${new Date(t.updatedAt).toLocaleDateString("zh-CN")}</span></div>
      </div>`).join("")||'<div class="empty" style="grid-column:1/-1"><span class="brush">\u767D</span>\u7EB8\u4E0A\u65E0\u4E00\u5B57\uFF0C\u9759\u5019\u7B2C\u4E00\u7B14</div>'}
    </div>`}function rw(){let n=De();qt("#view-habits").innerHTML=`
    <div class="view-head"><h2>\u4FEE\u884C</h2><span class="sub">\u65E5\u62F1\u4E00\u5352\uFF0C\u529F\u4E0D\u5510\u6350</span></div>
    <div class="brush-divider"></div>
    ${At.habits.map(t=>{let e=!!t.checks[n],i=[],s=new Date;s.setDate(s.getDate()-181);let r=(s.getDay()+6)%7;s.setDate(s.getDate()-r);for(let a=new Date(s);a<=new Date;a.setDate(a.getDate()+1))i.push(De(a));let o=Object.keys(t.checks).length;return`<div class="card habit-card">
        <div class="habit-head"><h3>${be(t.name)}</h3><span class="streak">\u76F8\u7EED ${Pa(t)} \u5929</span>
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
    </div>`}function ow(){let n=[...Array(7)].map((T,w)=>{let A=new Date;return A.setDate(A.getDate()-(6-w)),A}),t=n.map(T=>At.focus.sessions.filter(w=>De(new Date(w.endedAt))===De(T)).reduce((w,A)=>w+A.minutes,0)),e=Math.max(30,...t),i=[...Array(14)].map((T,w)=>{let A=new Date;return A.setDate(A.getDate()-(13-w)),A}),s=i.map(T=>At.tasks.filter(w=>w.done&&w.completedAt&&De(new Date(w.completedAt))===De(T)).length),r=Math.max(3,...s),o=At.projects.map(T=>At.tasks.filter(w=>w.project===T).length),a=At.projects.map(T=>At.tasks.filter(w=>w.project===T&&w.done).length),l=["var(--dai)","var(--cinnabar)","var(--gamboge)","var(--bamboo)","var(--ochre)","var(--info)"],c=At.focus.sessions.reduce((T,w)=>T+w.minutes,0),u=At.tasks.filter(T=>T.done).length,f=460,h=150,p=26,x=(f-p*2)/7*.52,y=t.map((T,w)=>{let A=p+(f-p*2)/7*(w+.5)-x/2,M=T/e*(h-40);return`<rect x="${A}" y="${h-24-M}" width="${x}" height="${Math.max(M,1)}" rx="4" fill="${w===6?"var(--cinnabar)":"var(--dai)"}" opacity="${w===6?1:.72}"/>
      <text x="${A+x/2}" y="${h-28-M}" text-anchor="middle" font-size="10" fill="var(--ink-3)" font-family="var(--sans)">${T||""}</text>
      <text x="${A+x/2}" y="${h-8}" text-anchor="middle" font-size="10" fill="var(--ink-4)">\u5468${Pc[n[w].getDay()]}</text>`}).join(""),g=s.map((T,w)=>`${p+(f-p*2)/13*w},${h-24-T/r*(h-44)}`).join(" "),m=`${p},${h-24} ${g} ${f-p},${h-24}`,E=Math.max(1,...o),v=At.projects.map((T,w)=>{let A=16+w*34,M=o[w]/E*(f-150),k=a[w]/E*(f-150);return`<text x="4" y="${A+13}" font-size="12" fill="var(--ink-2)">${be(T)}</text>
      <rect x="70" y="${A}" width="${Math.max(M,2)}" height="18" rx="5" fill="${l[w%6]}" opacity=".28"/>
      <rect x="70" y="${A}" width="${Math.max(k,0)}" height="18" rx="5" fill="${l[w%6]}"/>
      <text x="${76+Math.max(M,2)}" y="${A+13}" font-size="10.5" fill="var(--ink-3)" font-family="var(--sans)">${a[w]}/${o[w]}</text>`}).join("");qt("#view-stats").innerHTML=`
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
          ${s.map((T,w)=>`<circle cx="${p+(f-p*2)/13*w}" cy="${h-24-T/r*(h-44)}" r="3" fill="var(--surface)" stroke="var(--cinnabar)" stroke-width="1.8"/>`).join("")}
          <text x="${p}" y="${h-6}" font-size="10" fill="var(--ink-4)">${De(i[0]).slice(5)}</text>
          <text x="${f-p}" y="${h-6}" font-size="10" fill="var(--ink-4)" text-anchor="end">${De(i[13]).slice(5)}</text>
        </svg>
        <div class="chart-legend"><span><i style="background:var(--cinnabar)"></i>\u6BCF\u65E5\u5B8C\u6210\u4EF6\u6570</span></div></div>
      <div class="card chart-card"><h3>\u8BF8\u4E8B\u5206\u5E03 \xB7 \u6309\u9879\u76EE</h3>
        <svg viewBox="0 0 ${f} ${16+At.projects.length*34+8}">${v}</svg>
        <div class="chart-legend">${At.projects.map((T,w)=>`<span><i style="background:${l[w%6]}"></i>${be(T)}</span>`).join("")}<span style="margin-left:auto">\u5B9E\u8272\u4E3A\u5DF2\u6210</span></div></div>
      <div class="card chart-card"><h3>\u4FEE\u884C\u76F8\u7EED</h3>
        ${At.habits.map((T,w)=>{let A=Pa(T),M=Object.keys(T.checks).length,k=Math.min(100,A*7);return`<div style="margin-bottom:15px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px">
            <span>${be(T.name)}</span><span style="font-family:var(--sans);color:var(--ink-3)">${A} \u5929 \xB7 \u7D2F\u8BA1 ${M}</span></div>
            <div style="height:9px;border-radius:6px;background:var(--surface-2);overflow:hidden">
              <div style="height:100%;width:${k}%;border-radius:6px;background:${["var(--bamboo)","var(--ochre)","var(--dai)"][w%3]}"></div></div></div>`}).join("")||'<div class="empty">\u5C1A\u672A\u7ACB\u4FEE\u884C</div>'}
        <div class="chart-legend"><span>\u6761\u5F62\u4E3A\u5F53\u524D\u8FDE\u7EED\u5929\u6570\uFF08\u6EE1\u683C 14 \u5929\uFF09</span></div></div>
    </div>`}var se={preset:At.focus.preset||25,total:0,left:0,running:!1,endsAt:0,taskId:""};se.total=se.left=se.preset*60;function Lc(){let n=qt("#enso-time"),t=qt("#enso-prog"),e=qt("#enso-state");if(!n)return;let i=Math.floor(se.left/60),s=Math.floor(se.left%60);n.textContent=`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`;let r=1-se.left/se.total;t.style.strokeDashoffset=String(515.2*(1-r)),t.classList.toggle("running",se.running),e.textContent=se.running?"\u4E13 \u6CE8 \u4E2D":se.left<se.total?"\u5DF2 \u6682 \u505C":"\u672A \u542F";let o=qt("#focus-toggle");o&&(o.textContent=se.running?"\u6682\u505C":se.left<se.total?"\u7EE7\u7EED":"\u5F00\u59CB\u4E13\u6CE8")}setInterval(()=>{se.running&&(se.left=Math.max(0,(se.endsAt-Date.now())/1e3),Lc(),se.left<=0&&aw())},250);function aw(){se.running=!1,te(n=>n.focus.sessions.push({id:Be(),taskId:se.taskId||null,minutes:se.preset,endedAt:Date.now()})),Po(5,"\u4E13\u6CE8\u5706\u6EE1"),wr(),wn(`\u4E13\u6CE8 ${se.preset} \u5206\u949F\u5706\u6EE1 \xB7 \u7075\u5C18 +5`,{seal:"\u4E13"}),se.left=se.total=se.preset*60,No()}function lw(){So(),se.running?(se.running=!1,Xi()):(se.endsAt=Date.now()+se.left*1e3,se.running=!0,an(2)),Lc()}function ld(n,t){Ks=t,qt("#drawer").innerHTML=n,qt("#drawer").hidden=!1,qt("#drawer-scrim").hidden=!1}function Uo(){qt("#drawer").hidden=!0,qt("#drawer-scrim").hidden=!0,Ks=null}function Zs(n){let t=Ra(n);t&&ld(`
    <div class="drawer-h"><h3>\u4E8B\u4E4B\u7EC6\u76EE</h3><button class="btn ghost small" data-drawer-close>\u2715 \u5173\u95ED</button></div>
    <div class="drawer-body">
      <div class="field"><label>\u4E8B \u540D</label><input type="text" id="d-title" value="${be(t.title)}" maxlength="80"></div>
      <div class="field-row">
        <div class="field"><label>\u9879 \u76EE</label><select id="d-project">${At.projects.map(e=>`<option ${e===t.project?"selected":""}>${be(e)}</option>`).join("")}</select></div>
        <div class="field"><label>\u8F7B \u91CD</label><select id="d-priority">${Bm.map((e,i)=>`<option value="${i}" ${i===t.priority?"selected":""}>${e}</option>`).join("")}</select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>\u622A \u6B62</label><input type="date" id="d-due" value="${t.due||""}"></div>
        <div class="field"><label>\u6807 \u7B7E\uFF08\u9017\u53F7\u5206\u9694\uFF09</label><input type="text" id="d-tags" value="${be(t.tags.join("\uFF0C"))}"></div>
      </div>
      <div class="field"><label>\u5907 \u6CE8</label><textarea id="d-note" rows="3">${be(t.note)}</textarea></div>
      <div class="field"><label>\u5B50 \u4E8B</label><div id="d-subs">
        ${t.subtasks.map(e=>`<div class="subtask ${e.done?"done":""}" data-sid="${e.id}">
          <button class="task-check ${e.done?"done":""}" data-subcheck="${e.id}" style="width:20px;height:20px"><svg viewBox="0 0 18 18"><path d="M3 9.5 L7 13.5 L15 4.5"/></svg></button>
          <input type="text" value="${be(e.title)}" data-subtitle="${e.id}" maxlength="60">
          <button class="del" data-subdel="${e.id}">\u2715</button></div>`).join("")}
      </div><button class="btn ghost small" id="d-subadd" style="margin-top:8px">\uFF0B \u6DFB\u5B50\u4E8B</button></div>
      <div class="ctl-toggle" style="font-size:13px"><span>\u9489\u5165\u4ECA\u65E5\u8981\u4E8B</span><button class="switch ${t.pinnedToday?"on":""}" id="d-pin"></button></div>
      <div class="ctl-toggle" style="font-size:13px"><span>\u6807\u8BB0\u5DF2\u6210</span><button class="switch ${t.done?"on":""}" id="d-done"></button></div>
    </div>
    <div class="drawer-foot"><button class="btn ghost" id="d-del" style="color:var(--cinnabar)">\u5220\u9664\u6B64\u4E8B</button>
      <span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>\u6536\u7B14</button></div>`,{kind:"task",id:n})}function Js(n){let t=Mc(n);if(!t)return;let e=At.notes.filter(i=>i.id!==n&&i.body.includes(`[[${t.title}]]`));ld(`
    <div class="drawer-h"><h3>\u7B14\u58A8</h3>
      <button class="btn ghost small" id="d-pin-note">${t.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"}</button>
      <button class="btn ghost small" data-drawer-close>\u2715</button></div>
    <div class="drawer-body">
      <div class="field"><input type="text" id="d-ntitle" value="${be(t.title)}" maxlength="50" style="font-size:18px;font-weight:600"></div>
      <div class="field"><label>\u6807 \u7B7E\uFF08\u9017\u53F7\u5206\u9694\uFF09</label><input type="text" id="d-ntags" value="${be(t.tags.join("\uFF0C"))}"></div>
      <div class="field"><label>\u6B63 \u6587 \xB7 \u652F\u6301 Markdown \u4E0E [[\u53CC\u94FE]]</label>
        <textarea id="d-nbody" rows="12">${be(t.body)}</textarea></div>
      <div class="seg" style="margin-bottom:12px"><button id="d-edit-tab" class="active">\u4E66\u5199</button><button id="d-prev-tab">\u9884\u89C8</button></div>
      <div id="d-preview" class="md-preview" hidden></div>
      ${e.length?`<div class="backlinks"><h4>\u53CD\u94FE \xB7 \u8C01\u5F15\u7528\u4E86\u6B64\u7BC7</h4>
        ${e.map(i=>`<button data-open-note="${i.id}">\u300A${be(i.title)}\u300B</button>`).join("")}</div>`:""}
    </div>
    <div class="drawer-foot"><button class="btn ghost" id="d-ndel" style="color:var(--cinnabar)">\u5220\u9664\u6B64\u7BC7</button>
      <span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>\u6536\u7B14</button></div>`,{kind:"note",id:n})}function cw(n){let t=be(n).split(`
`),e="",i=!1,s=!1,r="",o=l=>l.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*]+)\*/g,"<em>$1</em>").replace(/\[\[([^\]]+)\]\]/g,'<a class="wikilink" data-wiki="$1">$1</a>'),a=()=>{s&&(e+=r==="ol"?"</ol>":"</ul>",s=!1)};for(let l of t){if(l.startsWith("```")){a(),e+=i?"</code></pre>":"<pre><code>",i=!i;continue}if(i){e+=l+`
`;continue}let c=l.match(/^(#{1,3})\s+(.*)/);if(c){a(),e+=`<h${c[1].length}>${o(c[2])}</h${c[1].length}>`;continue}if(/^&gt;\s?/.test(l)){a(),e+=`<blockquote>${o(l.replace(/^&gt;\s?/,""))}</blockquote>`;continue}let u=l.match(/^[-*]\s+\[([ x])\]\s+(.*)/);if(u){(!s||r!=="ul")&&(a(),e+="<ul>",s=!0,r="ul"),e+=`<li class="todo">${u[1]==="x"?"\u2611":"\u2610"} ${o(u[2])}</li>`;continue}let f=l.match(/^[-*]\s+(.*)/);if(f){(!s||r!=="ul")&&(a(),e+="<ul>",s=!0,r="ul"),e+=`<li>${o(f[1])}</li>`;continue}let h=l.match(/^\d+\.\s+(.*)/);if(h){(!s||r!=="ol")&&(a(),e+="<ol>",s=!0,r="ol"),e+=`<li>${o(h[1])}</li>`;continue}a(),l.trim()!==""&&(e+=`<p>${o(l)}</p>`)}return a(),i&&(e+="</code></pre>"),e}function hw(n,t,e){if(!n)return;let i=null;n.addEventListener("pointerdown",s=>{let r=s.target.closest(t);if(!r||s.target.closest("button,input,select,textarea"))return;let o=s.clientX,a=s.clientY,l=r.dataset.id,c=null,u=null,f=!0,h=x=>{if(!c&&Math.hypot(x.clientX-o,x.clientY-a)>7&&(c=r.cloneNode(!0),c.style.cssText=`position:fixed;z-index:99;pointer-events:none;width:${r.offsetWidth}px;opacity:.85;box-shadow:var(--shadow-2);border-radius:10px;background:var(--surface);transform:rotate(-.6deg)`,document.body.appendChild(c),r.classList.add("dragging")),!c)return;c.style.left=x.clientX-r.offsetWidth/2+"px",c.style.top=x.clientY-22+"px";let y=document.elementsFromPoint(x.clientX,x.clientY).find(g=>g.matches&&g.matches(t)&&g!==r);if(n.querySelectorAll(".drop-above,.drop-below").forEach(g=>g.classList.remove("drop-above","drop-below")),y){let g=y.getBoundingClientRect();f=x.clientY<g.top+g.height/2,y.classList.add(f?"drop-above":"drop-below"),u=y}else u=null},p=()=>{if(document.removeEventListener("pointermove",h),document.removeEventListener("pointerup",p),c&&(c.remove(),r.classList.remove("dragging"),n.querySelectorAll(".drop-above,.drop-below").forEach(x=>x.classList.remove("drop-above","drop-below")),u)){let x=[...n.querySelectorAll(t)].map(g=>g.dataset.id).filter(g=>g!==l),y=x.indexOf(u.dataset.id);x.splice(f?y:y+1,0,l),e(x)}};document.addEventListener("pointermove",h),document.addEventListener("pointerup",p)})}function uw(){document.querySelectorAll(".kan-card").forEach(n=>{n.addEventListener("pointerdown",t=>{if(t.target.closest("button,input"))return;let e=t.clientX,i=t.clientY,s=null,r=null,o=l=>{if(!s&&Math.hypot(l.clientX-e,l.clientY-i)>7&&(s=n.cloneNode(!0),s.style.cssText=`position:fixed;z-index:99;pointer-events:none;width:${n.offsetWidth}px;opacity:.88;transform:rotate(-1.2deg);box-shadow:var(--shadow-2)`,document.body.appendChild(s),n.classList.add("dragging")),!s)return;s.style.left=l.clientX-n.offsetWidth/2+"px",s.style.top=l.clientY-20+"px";let c=document.elementsFromPoint(l.clientX,l.clientY).find(u=>u.classList&&u.classList.contains("kan-col"));document.querySelectorAll(".kan-col").forEach(u=>u.classList.toggle("drop-hover",u===c)),r=c},a=()=>{if(document.removeEventListener("pointermove",o),document.removeEventListener("pointerup",a),s&&(s.remove(),n.classList.remove("dragging"),document.querySelectorAll(".kan-col").forEach(l=>l.classList.remove("drop-hover")),r)){let l=n.dataset.id,c=r.dataset.col;te(u=>{let f=u.tasks.find(h=>h.id===l);f&&(c==="done"&&!f.done&&(f.done=!0,f.completedAt=Date.now(),Po(2,"\u5B8C\u6210\u4E8B\u9879"),Xi()),c!=="done"&&(f.done=!1,f.completedAt=null,f.pinnedToday=c==="doing"))}),rc()}};document.addEventListener("pointermove",o),document.addEventListener("pointerup",a)})})}function od(n,t=!1){n=n.trim(),n&&(te(e=>e.tasks.unshift({id:Be(),title:n,project:"\u65E5\u5E38",priority:0,due:t?De():null,tags:[],done:!1,note:"",subtasks:[],createdAt:Date.now(),completedAt:null,pinnedToday:t,order:-Date.now()})),Xi())}function Nm(n){let t=Ra(n);if(!t)return;let e=!t.done;te(i=>{let s=i.tasks.find(r=>r.id===n);s.done=e,s.completedAt=e?Date.now():null}),e?(Po(2,"\u5B8C\u6210\u4E8B\u9879"),an(Math.floor(Math.random()*5))):Xi()}function Om(n){let t=Ra(n);if(!t)return;let e=At.tasks.indexOf(t);Ca("\u5220\u9664\u4E8B\u9879",()=>At.tasks.splice(Math.min(e,At.tasks.length),0,t)),te(i=>{i.tasks=i.tasks.filter(s=>s.id!==n)}),fi(),wn(`\u5DF2\u5220\u300C${t.title.slice(0,12)}\u300D`,{undo:!0,seal:"\u5220"}),Ks?.kind==="task"&&Ks.id===n&&Uo()}var Rr=0,ys=[];function zm(){qt("#palette").hidden=!1,qt("#palette-scrim").hidden=!1,qt("#palette-input").value="",Wm(""),setTimeout(()=>qt("#palette-input").focus(),30)}function Da(){qt("#palette").hidden=!0,qt("#palette-scrim").hidden=!0}function Wm(n){ys=[];let t=n.trim();if(t&&(ys.push({kind:"capture",label:`\u6536\u96C6\u300C${t}\u300D\u5165\u8BF8\u4E8B`,hint:"\u21B5 \u843D\u7B14",run:()=>{od(t),wn("\u5DF2\u6536\u96C6\u5165\u8BF8\u4E8B",{seal:"\u6536"}),ti("tasks")}}),ys.push({kind:"capture",label:`\u6536\u96C6\u300C${t}\u300D\u4E3A\u7B14\u58A8`,hint:"\u65B0\u7BC7",run:()=>{let i=Be();te(s=>s.notes.unshift({id:i,title:t.slice(0,30),body:t,tags:["\u968F\u8BB0"],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),ti("notes"),Js(i)}})),[["\u524D\u5F80 \xB7 \u4ECA\u65E5",()=>ti("today")],["\u524D\u5F80 \xB7 \u8BF8\u4E8B",()=>ti("tasks")],["\u524D\u5F80 \xB7 \u7B14\u58A8",()=>ti("notes")],["\u524D\u5F80 \xB7 \u4FEE\u884C",()=>ti("habits")],["\u524D\u5F80 \xB7 \u89C2\u7167",()=>ti("stats")],["\u8FDB\u5165\u7075\u8D28\u7A7A\u95F4",()=>document.getElementById("enter-space").click()],["\u65B0\u5EFA\u7B14\u58A8",()=>{let i=Be();te(s=>s.notes.unshift({id:i,title:"\u65E0\u9898",body:"",tags:[],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),ti("notes"),Js(i)}],["\u5BFC\u51FA\u5168\u90E8\u6570\u636E",()=>{ju(),wn("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD",{seal:"\u5B58"})}]].forEach(([i,s])=>{(!t||i.includes(t))&&ys.push({kind:"cmd",label:i,run:s})}),t){let i=t.toLowerCase();At.tasks.filter(s=>s.title.toLowerCase().includes(i)).slice(0,5).forEach(s=>ys.push({kind:"task",label:s.title,hint:s.done?"\u5DF2\u6210":s.project,run:()=>{ti("tasks"),Zs(s.id)}})),At.notes.filter(s=>(s.title+s.body).toLowerCase().includes(i)).slice(0,4).forEach(s=>ys.push({kind:"note",label:s.title,hint:"\u7B14\u58A8",run:()=>{ti("notes"),Js(s.id)}}))}Rr=0,ad()}function ad(){qt("#palette-list").innerHTML=ys.map((n,t)=>`
    <div class="pal-item ${t===Rr?"sel":""}" data-pal="${t}">
      <span class="kind ${n.kind}">${{capture:"\u6536\u96C6",cmd:"\u6307\u4EE4",task:"\u4E8B",note:"\u7B14"}[n.kind]}</span>
      <span>${be(n.label)}</span>${n.hint?`<span class="hint">${be(n.hint)}</span>`:""}
    </div>`).join("")||'<div class="empty" style="padding:20px">\u65E0\u5339\u914D</div>'}function Fm(n){let t=ys[n];t&&(Da(),t.run())}function qm(){let n=new Date;qt("#today-date").textContent=`${n.getFullYear()} \u5E74 ${n.getMonth()+1} \u6708 ${n.getDate()} \u65E5 \xB7 \u5468${Pc[n.getDay()]}`,document.querySelectorAll(".rail-item").forEach(t=>t.onclick=()=>{ti(t.dataset.view),Xi()}),qt("#main").addEventListener("click",t=>{let e=t.target,i=e.closest("[data-act]")?.dataset.act;if(i==="goto-tasks")return ti("tasks");if(i==="goto-habits")return ti("habits");if(i==="bulk-toggle")return Oo=!Oo,wi.clear(),Mi();if(i==="new-task"){od("\u65B0\u7684\u4E8B",!0),Mi();let m=qt("#task-list .task-row");m&&Zs(m.dataset.id);return}if(i==="new-note"){let m=Be();te(E=>E.notes.unshift({id:m,title:"\u65E0\u9898",body:"",tags:[],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),rd(),Js(m);return}let s=e.closest("[data-check]");if(s)return Nm(s.dataset.check);let r=e.closest("[data-pin]");if(r){te(m=>{let E=m.tasks.find(v=>v.id===r.dataset.pin);E.pinnedToday=!E.pinnedToday}),Xi();return}let o=e.closest("[data-del]");if(o)return Om(o.dataset.del);let a=e.closest("[data-open]");if(a)return Zs(a.dataset.open);let l=e.closest("[data-note]");if(l)return Js(l.dataset.note);let c=e.closest("[data-habit]");if(c){let m=c.dataset.habit,E=De(),v=At.habits.find(w=>w.id===m),T=!v.checks[E];te(w=>{let A=w.habits.find(M=>M.id===m);T?A.checks[E]=!0:delete A.checks[E]}),T?(Po(1,"\u4FEE\u884C\u6253\u5361"),an(3),wn(`\u300C${v.name}\u300D\u4ECA\u65E5\u5DF2\u4FEE \xB7 \u7075\u5C18 +1`,{seal:"\u4FEE"})):Xi();return}let u=e.closest("[data-habit-del]");if(u){let m=u.dataset.habitDel,E=At.habits.findIndex(T=>T.id===m),v=At.habits[E];Ca("\u5220\u9664\u4FEE\u884C",()=>At.habits.splice(Math.min(E,At.habits.length),0,v)),te(T=>{T.habits=T.habits.filter(w=>w.id!==m)}),wn(`\u5DF2\u5220\u4FEE\u884C\u300C${v.name}\u300D`,{undo:!0,seal:"\u5220"});return}let f=e.closest("[data-habit-edit]");if(f){let m=At.habits.find(E=>E.id===f.dataset.habitEdit);ld(`<div class="drawer-h"><h3>\u4FEE\u884C</h3><button class="btn ghost small" data-drawer-close>\u2715</button></div>
        <div class="drawer-body"><div class="field"><label>\u540D \u76EE</label><input type="text" id="d-hname" value="${be(m.name)}" maxlength="24"></div></div>
        <div class="drawer-foot"><span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>\u6536\u7B14</button></div>`,{kind:"habit",id:m.id});return}let h=e.closest("[data-preset]");if(h){se.preset=+h.dataset.preset,se.total=se.left=se.preset*60,se.running=!1,te(m=>m.focus.preset=se.preset,{silent:!0}),sd();return}if(e.closest("#focus-toggle"))return lw();if(e.closest("#focus-reset")){se.running=!1,se.left=se.total,Lc(),Xi();return}let p=e.closest("[data-status]");if(p)return xs.status=p.dataset.status,Mi();let x=e.closest("[data-vm]");if(x)return ka=x.dataset.vm,Mi();let y=e.closest("[data-bulk-act]");if(y){let m=y.dataset.bulkAct;if(m==="clear")return wi.clear(),Mi();if(m==="done"){let E=0;te(v=>v.tasks.forEach(T=>{wi.has(T.id)&&!T.done&&(T.done=!0,T.completedAt=Date.now(),E++)})),E&&(Po(E*2,"\u6279\u91CF\u5B8C\u6210"),an(4)),wi.clear(),wn(`\u6279\u91CF\u5B8C\u6210 ${E} \u4EF6 \xB7 \u7075\u5C18 +${E*2}`,{seal:"\u6210"});return}if(m==="del"){let E=At.tasks.filter(v=>wi.has(v.id));Ca("\u6279\u91CF\u5220\u9664",()=>At.tasks.push(...E)),te(v=>{v.tasks=v.tasks.filter(T=>!wi.has(T.id))}),wn(`\u5DF2\u5220 ${E.length} \u4EF6`,{undo:!0,seal:"\u5220"}),wi.clear();return}}let g=e.closest("[data-pal]");if(g)return Fm(+g.dataset.pal)}),qt("#main").addEventListener("change",t=>{let e=t.target;if(e.id==="f-project"&&(xs.project=e.value,Mi()),e.id==="f-priority"&&(xs.priority=e.value,Mi()),e.id==="f-sort"&&(xs.sort=e.value,Mi()),e.id==="f-views"){if(e.value==="__save"){let i=`\u89C6\u56FE ${At.savedViews.length+1}`;te(s=>s.savedViews.push({id:Be(),name:i,filter:{...xs}})),wn(`\u5DF2\u4FDD\u5B58\u300C${i}\u300D`,{seal:"\u5B58"})}else if(e.value){let i=At.savedViews.find(s=>s.id===e.value);i&&(xs={q:"",status:"all",project:"all",priority:"all",sort:"manual",...i.filter},Mi())}}e.id==="focus-task"&&(se.taskId=e.value),e.dataset.bulk!==void 0&&(e.checked?wi.add(e.dataset.bulk):wi.delete(e.dataset.bulk),Mi())}),qt("#main").addEventListener("input",t=>{if(t.target.id==="task-q"){xs.q=t.target.value,Mi();let e=qt("#task-q");e.focus(),e.setSelectionRange(e.value.length,e.value.length)}if(t.target.id==="note-q"){Rc=t.target.value,rd();let e=qt("#note-q");e.focus(),e.setSelectionRange(e.value.length,e.value.length)}}),qt("#main").addEventListener("keydown",t=>{if(t.key==="Enter"){if(t.target.id==="task-add"||t.target.id==="today-add"){let e=t.target.id;od(t.target.value,e==="today-add"),No(!0);let i=document.getElementById(e);i&&(i.value="",i.focus())}if(t.target.id==="habit-add"){let e=t.target.value.trim();if(!e)return;te(s=>s.habits.push({id:Be(),name:e,createdAt:Date.now(),checks:{}})),No(!0);let i=document.getElementById("habit-add");i&&(i.value="",i.focus()),an(1),wn(`\u5DF2\u7ACB\u4FEE\u884C\u300C${e}\u300D`,{seal:"\u4FEE"})}}}),qt("#drawer").addEventListener("click",t=>{let e=t.target;if(e.closest("[data-drawer-close]"))return Uo();if(!Ks)return;let{kind:i,id:s}=Ks;if(i==="task"){if(!Ra(s))return;let o=e.closest("[data-subcheck]");if(o){te(l=>{let u=l.tasks.find(f=>f.id===s).subtasks.find(f=>f.id===o.dataset.subcheck);u.done=!u.done}),Xi(),Zs(s);return}let a=e.closest("[data-subdel]");if(a){te(l=>{let c=l.tasks.find(u=>u.id===s);c.subtasks=c.subtasks.filter(u=>u.id!==a.dataset.subdel)}),Zs(s);return}if(e.closest("#d-subadd")){te(l=>l.tasks.find(c=>c.id===s).subtasks.push({id:Be(),title:"\u5B50\u4E8B",done:!1})),Zs(s),setTimeout(()=>{let l=document.querySelectorAll("[data-subtitle]");l[l.length-1]?.select()},40);return}if(e.closest("#d-pin")){te(l=>{let c=l.tasks.find(u=>u.id===s);c.pinnedToday=!c.pinnedToday}),Zs(s);return}if(e.closest("#d-done")){Nm(s),Zs(s);return}if(e.closest("#d-del"))return Om(s)}if(i==="note"){let r=Mc(s);if(!r)return;if(e.closest("#d-pin-note")){te(l=>{let c=l.notes.find(u=>u.id===s);c.pinned=!c.pinned}),Js(s);return}if(e.closest("#d-ndel")){let l=At.notes.indexOf(r);Ca("\u5220\u9664\u7B14\u58A8",()=>At.notes.splice(Math.min(l,At.notes.length),0,r)),te(c=>{c.notes=c.notes.filter(u=>u.id!==s)}),Uo(),wn(`\u5DF2\u5220\u300A${r.title.slice(0,12)}\u300B`,{undo:!0,seal:"\u5220"});return}if(e.closest("#d-edit-tab")){qt("#d-preview").hidden=!0,qt("#d-nbody").hidden=!1,qt("#d-edit-tab").classList.add("active"),qt("#d-prev-tab").classList.remove("active");return}if(e.closest("#d-prev-tab")){qt("#d-preview").innerHTML=cw(qt("#d-nbody").value),qt("#d-preview").hidden=!1,qt("#d-nbody").hidden=!0,qt("#d-prev-tab").classList.add("active"),qt("#d-edit-tab").classList.remove("active");return}let o=e.closest("[data-wiki]");if(o){let l=o.dataset.wiki,c=At.notes.find(u=>u.title===l);if(!c){let u=Be();te(f=>f.notes.unshift({id:u,title:l,body:`# ${l}

`,tags:[],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),c=Mc(u)}Js(c.id);return}let a=e.closest("[data-open-note]");if(a)return Js(a.dataset.openNote)}i==="habit"&&e.closest("[data-drawer-close]")&&Uo()}),qt("#drawer").addEventListener("change",t=>{if(!Ks)return;let{kind:e,id:i}=Ks,s=t.target;if(e==="task"){let r={"d-title":"title","d-project":"project","d-due":"due","d-note":"note"};r[s.id]&&te(o=>{let a=o.tasks.find(l=>l.id===i);a[r[s.id]]=s.value}),s.id==="d-priority"&&te(o=>{o.tasks.find(a=>a.id===i).priority=+s.value}),s.id==="d-tags"&&te(o=>{o.tasks.find(a=>a.id===i).tags=s.value.split(/[，,]/).map(a=>a.trim()).filter(Boolean)}),s.dataset.subtitle&&te(o=>{let a=o.tasks.find(l=>l.id===i);a.subtasks.find(l=>l.id===s.dataset.subtitle).title=s.value})}e==="note"&&(s.id==="d-ntitle"&&te(r=>{let o=r.notes.find(a=>a.id===i);o.title=s.value||"\u65E0\u9898",o.updatedAt=Date.now()}),s.id==="d-ntags"&&te(r=>{let o=r.notes.find(a=>a.id===i);o.tags=s.value.split(/[，,]/).map(a=>a.trim()).filter(Boolean),o.updatedAt=Date.now()}),s.id==="d-nbody"&&te(r=>{let o=r.notes.find(a=>a.id===i);o.body=s.value,o.updatedAt=Date.now()})),e==="habit"&&s.id==="d-hname"&&te(r=>{r.habits.find(o=>o.id===i).name=s.value||"\u4FEE\u884C"})}),qt("#drawer-scrim").onclick=Uo,qt("#search-btn").onclick=zm,qt("#palette-scrim").onclick=Da,qt("#palette-input").addEventListener("input",t=>Wm(t.target.value)),qt("#palette-input").addEventListener("keydown",t=>{t.key==="ArrowDown"&&(t.preventDefault(),Rr=Math.min(Rr+1,ys.length-1),ad()),t.key==="ArrowUp"&&(t.preventDefault(),Rr=Math.max(Rr-1,0),ad()),t.key==="Enter"&&(t.preventDefault(),Fm(Rr)),t.key==="Escape"&&Da()}),document.addEventListener("keydown",t=>{(t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="k"&&(t.preventDefault(),qt("#palette").hidden?zm():Da()),t.key==="Escape"&&(qt("#palette").hidden?qt("#drawer").hidden||Uo():Da())}),qt("#export-btn").onclick=()=>{ju(),wn("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD",{seal:"\u5B58"})},qt("#import-btn").onclick=()=>qt("#import-file").click(),qt("#import-file").onchange=async t=>{let e=t.target.files[0];if(e){try{await Sm(e),wn("\u6570\u636E\u5DF2\u5BFC\u5165",{seal:"\u6536"}),No()}catch{wn("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u683C\u5F0F\u4E0D\u7B26",{seal:"\u8BEF"})}t.target.value=""}},_m(()=>{No(),zo()}),sd(),zo()}function zo(){qt("#dust-count").textContent=At.dust;let n=qt("#dust-count-space");n&&(n.textContent=At.dust)}document.addEventListener("dust",n=>{zo();let t=qt("#dust-pill");t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")});var Dd={};i0(Dd,{gameBridge:()=>Ow,initScene:()=>$c,isReady:()=>Yc,launchWorry:()=>Id,resize:()=>Ss,suspend:()=>Rd,update:()=>kd});function Xm(n,t){let e=new ne({color:2300708,map:t,transparent:!0,opacity:.65,depthWrite:!1}),i=Ec(n,e,{gift:"\u666E\u901A"},0),{root:s,body:r,ball:o,eyes:a,shadow:l}=i;s.name="\u6843\u82B1\u4F34\u4FA3",s.visible=l.visible=!1,s.scale.setScalar(.94),o.material=o.material.clone(),o.material.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
      float edge = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),2.1);
      float key = smoothstep(-.65,.85,dot(normal,normalize(vec3(-.6,.85,.2))));
      outgoingLight += vec3(.62,.21,.27)*edge*(.16+.84*key);
      #include <opaque_fragment>`)};let c=o.material,u=new Qt;u.position.set(.227,.746,.034),u.rotation.set(.32,0,-.54),r.add(u);let f=new Ke(1,10,8);function h(m,E,v,T,w,A,M,k){let _=new Yt(f,new Rn({color:E,emissive:E,emissiveIntensity:.31,roughness:.86}));return _.position.set(v,T,w),_.scale.set(A,M,k),m.add(_),_}for(let m=0;m<5;m++){let E=m*Math.PI*.4,v=h(u,m%2?16760250:16094110,.085*Math.sin(E),.022,.085*Math.cos(E),.06,.04,.086);v.rotation.y=E}h(u,16760674,0,.061,0,.052,.043,.052);let p=q(0,1,0);function x(m){m.adopt(i)}function y(m){i.leader=m?.host||m||null,i.distant=!i.leader,i.distant&&(s.visible=l.visible=!1,i.circle=null,i.warp=!0)}function g(m,E=!1){if(!i.distant){if(qu.uniforms.time.value=m,o.material=i.shading?qu:c,i.wall&&s.quaternion.setFromUnitVectors(p,i.wall),i.shading){r.scale.set(1.05,1.06+.045*Math.sin(m*5+i.phase),1.05),r.position.y=.07+.028*Math.sin(m*6+i.phase),i.shadowDir&&(r.rotation.y=Math.atan2(i.shadowDir.x*i.sign,i.shadowDir.z)),l.visible=!1;return}E&&(r.position.y=0),u.rotation.z=-.54+.09*(r.position.y/.16)}}return{root:s,shadow:l,pet:i,bind:x,follow:y,update:g}}function $m(n,t){let e=new Qt;n.add(e);let i=new pn(1,1),s=new ps(1,0),r=new hi(1),o=null,a=[],l=new Map;function c(T,w,A,M,k,_,S,b,C){l.has(A)||l.set(A,new ne({color:A}));let N=new Yt(w,l.get(A));return N.position.set(M,k,_),N.scale.set(S,b,C),T.add(N),N}let u=[];function f(T,w,A,M,k,_,S){let b=new Yt(i,new ne({map:t,transparent:!0,depthWrite:!1}));b.scale.set(M,k,1),e.add(b),u.push({x:T,y:w,z:A,w:M,h:k,m:b,rate:_,kind:S})}for(let T=0;T<32;T++){let w=T*2.4,A=30+T%4*28;f(A*Math.cos(w),T%3===0?zt+.7:3+T%6*3,A*Math.sin(w),63+T%3*18,7+T%4,.09,"hill")}for(let T=0;T<12;T++)f(62+3*Math.cos(T),-10,9+T%4,6,6,.24,"spray"),f(-77+T%3*6-6,2,T%2?28:11,4,5,.12,"smoke"),f(-43+6*Math.cos(T),4,-15+7*Math.sin(T),14,3,.07,"grove"),f(137+T*5,zt+.5,-11,40,4,.11,"shore");let h=new Ne,p=new Ge(new Float32Array(108),3);h.setAttribute("position",p);let x=new $l(h,new ya({color:3228484,transparent:!0,opacity:.8}));x.frustumCulled=!1,e.add(x);for(let T=0;T<3;T++){let w=new Qt;e.add(w),c(w,s,16315874,0,0,0,.76,.31,.31),c(w,s,16447975,.91,.08,0,.65,.09,.09),c(w,s,12011060,1.49,.14,0,.16,.12,.11),c(w,r,3882556,1.8,.09,0,.34,.058,.05);let A=[];for(let M of[-1,1]){let k=new Qt;w.add(k),A.push(k),c(k,s,16775143,0,0,M*.7,.49,.102,.94),c(k,r,2437433,-.23,0,1.51*M,.34,.08,.62),c(w,r,4272435,-1.13,0,M*.09,.65,.03,.03)}a.push(M=>{let k=M*.12+T*.29;w.position.set(-67+15*Math.sin(k),-5+T+Math.cos(k*3),92+15*Math.cos(k)),w.rotation.y=k,A[0].rotation.x=-(A[1].rotation.x=.51*Math.sin(M*3+T))})}let y=new Qt;e.add(y),c(y,s,5452066,0,.22,0,3.3,.61,.81),c(y,r,4601126,0,2.6,0,.094,2.66,.12);for(let T=0;T<6;T++)c(y,s,14259553,.26,1.42+T*.62,0,1.92-T*.14,.51,.23);a.push(T=>{y.position.set(164+12*Math.cos(.085*T),zt+.09*Math.cos(T*2),-27+12*Math.sin(.085*T)),y.rotation.y=-.085*T-1.57});let g=new Qt;e.add(g);for(let T=0;T<8;T++){let w=new Qt;g.add(w),c(w,s,16115660,0,0,0,.17,.084,.44),c(w,s,14971962,0,.045,.15,.15,.074,.22);let A=c(w,r,13264176,0,0,-.42,.17,.05,.19),M=new Yt(new ui(.967,1,32),new ne({transparent:!0,depthWrite:!1,color:16383999}));M.rotation.x=-Math.PI/2,g.add(M),a.push(k=>{let _=k*.43+T*.78,S=3+T*.65;if(w.position.set(-4+S*Math.cos(_),-8.925,60+S*Math.sin(_)),w.rotation.y=-_,o){let C=o.x-w.position.x,N=o.z-w.position.z,U=.93-.13*Math.cos(k+T);w.position.x+=C*U+1.5*Math.cos(_),w.position.z+=N*U+1.5*Math.sin(_),w.rotation.y=Math.atan2(o.x-w.position.x,o.z-w.position.z)}A.rotation.y=.45*Math.sin(k*6+T);let b=(k*.28+T*.18)%1;M.position.set(-4+S*Math.cos(_-b*1.53),-8.89,60+S*Math.sin(_-b*1.53)),o&&(M.position.x=w.position.x,M.position.z=w.position.z),M.scale.setScalar(.14+b*1.17),M.material.opacity=.55*(1-b)})}for(let T=0;T<7;T++){let w=new Qt;e.add(w),w.position.set(-86+T*3,3,19),c(w,r,6308660,0,-.4,0,.035,.49,.035),c(w,s,13127983,0,-1,0,.32,.48,.32),c(w,r,16757338,0,-1.65,0,.06,.33,.06),a.push(A=>w.rotation.z=.18*Math.sin(A*1.8+T*.48))}let m=new ke(r,new ne,140),E=new Te,v=new Ot;return m.frustumCulled=!1,e.add(m),function(w,A,M,k,_,S,b){if(e.visible=!_,_)return;let C=k.universe==="night",N=k.universe==="rain",U=k.fog??.5,G=M.distanceTo(Gt.maple.p)<23,Y=M.distanceTo(Gt.snow.p)<25||M.z<-128;for(let{x:F,y:K,z:Q,w:I,h:L,m:z,rate:V,kind:H}of u){let et=H==="smoke"||H==="spray",ft=(w*V+Q*.17+F*.63+200)%1;z.visible=Math.hypot(F-M.x,Q-M.z)<(S?52:98)&&U>0,z.visible&&(z.position.set(F+(et?1:8)*Math.sin(w*V+Q),K+(et?ft*5:Math.sin(w*V*2+F)),Q),z.quaternion.copy(A.quaternion),z.material.color.setHex(C?9483722:16776689),z.material.opacity=(et?.59*Math.sin(ft*Math.PI):.42)*U*(N?1.55:1),et&&z.scale.set(I*(.42+ft),L*(.36+ft),1))}o=b?.d.gift==="\u5FA1\u6C34"&&b.p.distanceTo(Gt.lotusLake.p)<12?b.p:null;for(let F of a)F(w);g.visible=M.distanceTo(Gt.lotusLake.p)<44,x.visible=!C,x.position.set(-39+w*2.3%78,14+Math.cos(w*.4),-22);for(let F=0;F<9;F++){let K=F*1.2,Q=Math.sin(w*.86+F*.5)+K*.25,I=F%2?F:-F;for(let L=0;L<4;L++){let z=L===0?-1:L===3?1:0;p.setXYZ(F*4+L,K+.57*z,Q+Math.abs(z)*(.18+.22*Math.sin(w*4+F)),I+z*.2)}}p.needsUpdate=!0,m.count=S?38:112;for(let F=0;F<m.count;F++){let K=(w*(Y?.093:.067)+F*.678)%1,Q=w*.71+F*2.4;E.position.set(M.x+12*Math.sin(F*73)+.93*Math.sin(Q),M.y+(C?1.5+Math.sin(Q)*1.5:(1-K)*12-2),M.z+11*Math.cos(F*17)+Math.cos(Q)),E.rotation.set(Q,2*Q,Math.sin(Q)),E.scale.setScalar(C?.044:Y?.037:.063),!C&&!Y&&E.scale.multiply(q(1,.29,2.28)),E.updateMatrix(),m.setMatrixAt(F,E.matrix),m.setColorAt(F,v.setHex(C?16768890:Y?16252926:G?12934191:N?11523784:F%3?8888954:14396513))}m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=!0}}var dw="\u7AF9\u98CE\u94C3 \u58A8\u77F3 \u5C0F\u706F\u7B3C \u7EA2\u67AB\u679D \u94DC\u98CE\u94C3 \u96EA\u677E \u4E91\u7EB9\u706F \u661F\u5C51 \u661F\u76D8 \u9752\u77F3 \u6D77\u87BA \u8336\u679D \u6C34\u7389 \u7AF9\u7B1B \u56DE\u6F9C\u77F3 \u6C34\u6676 \u8424\u77F3 \u82A6\u7A57 \u83B2\u84EC \u6708\u955C".split(" "),ei=new Map(Hn.map((n,t)=>[n[0],{row:n,name:n[5],item:n[7]||dw[t]}])),Ym=[["port","\u6211\u8FD8\u6CA1\u5750\u8FC7\u8239\u3002\u4E00\u8D77\u53BB\u770B\u770B\u6D77\u4E0A\u7684\u706F\u5854\u5427\u3002"],["cloud","\u542C\u8BF4\u4E91\u91CC\u4E5F\u6709\u9CB8\u9C7C\u3002\u5B83\u7684\u5C3E\u5DF4\u4F1A\u626B\u5230\u4E91\u5417\uFF1F"],["grove","\u6211\u60F3\u8EB2\u5230\u90A3\u628A\u6700\u5927\u7684\u8611\u83C7\u4F1E\u4E0B\u9762\u3002"],["palace","\u60F3\u6F5C\u5230\u6C34\u5E95\uFF0C\u770B\u770B\u5BAB\u6BBF\u91CC\u7684\u706F\u662F\u8C01\u70B9\u7684\u3002"],["aurora","\u966A\u6211\u53BB\u51B0\u539F\u7B49\u4E00\u7B49\uFF0C\u4F1A\u52A8\u7684\u5149\u5C31\u8981\u6765\u4E86\u3002"],["town","\u60F3\u6CBF\u7740\u957F\u8857\u8D70\u4E00\u5708\uFF0C\u6570\u6570\u6A90\u4E0B\u7684\u706F\u7B3C\u3002"],["reed","\u98CE\u5439\u82A6\u82C7\u7684\u65F6\u5019\uFF0C\u6211\u60F3\u85CF\u5728\u91CC\u9762\u3002"],["mill","\u60F3\u770B\u6728\u8F6E\u628A\u6C34\u9001\u5230\u9AD8\u5904\u53BB\u3002"],["bone","\u8DDF\u6211\u53BB\u770B\u770B\uFF0C\u4E00\u5934\u9CB8\u80FD\u6709\u591A\u5927\uFF1F"],["spa","\u6211\u60F3\u628A\u811A\u4E2B\u4F38\u8FDB\u5192\u7740\u767D\u6C14\u7684\u6C60\u5B50\u91CC\u3002"],["lotusLake","\u6211\u60F3\u4ECE\u83B2\u82B1\u6B63\u4E2D\u95F4\u8DF3\u8D77\u6765\u3002"],["temple","\u4ECE\u6700\u9AD8\u7684\u5C4B\u6A90\u4E0B\uFF0C\u80FD\u4E0D\u80FD\u770B\u89C1\u5BB6\u91CC\u7684\u6811\uFF1F"]],fw={cloud:"\u4E91\u9CB8\u8FC7\u6E21",aurora:"\u51B0\u539F\u6D41\u5149",fire:"\u767E\u706F\u6D6E\u6C34",star:"\u661F\u8F68\u76F8\u9022",bamboo:"\u7AF9\u53F6\u96E8",palace:"\u9C7C\u7FA4\u5165\u6BBF"},pw={pool:["\u7011\u540E\u7684\u56DE\u58F0",0,8],grove:["\u4F1E\u4E0B\u5FAE\u5149",0,-10],bone:["\u9CB8\u9AA8\u957F\u5ECA",4,7],town:["\u706F\u5E02\u5C3D\u5934",8,0]},cd=n=>document.querySelector(n),vs=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Qs(){return At.journal||(At.journal={visits:{},wishes:[],display:[],finds:{},turn:0}),At.journal}function mw(n){return n.blobs.filter(t=>!t.local&&!t.pet)}function Ic(n){return n.d.name||n.d.gift+"\u56E2\u5B50 \xB7 "+(n.i+1)}function kc(n){let t=Qs(),[e,i]=Ym[t.turn%Ym.length],s=mw(n);return{id:e,line:i,b:s[(t.turn*5+2)%Math.min(12,s.length)]}}function Zm(n,t){let e=kc(t);return e.id===n?e.b:null}function gw(n,t,e){let i=Qs(),s=kc(t),r=ei.get(n),o=n===s.id&&s.b.sign===1&&s.b.p.distanceTo(Gt[n].p)<r.row[4]+1,a=!i.visits[n];if(!(!a&&!o))return te(()=>{a&&(i.visits[n]={date:De(),who:Ic(e)}),o&&(i.wishes.push({id:n,friend:s.b.d.id,name:Ic(s.b),date:De(),line:s.line}),i.turn++),a&&i.display.length<5&&i.display.push(n)},{silent:!0}),o&&(s.b.squish=.45,t.burst(s.b.p,16764535)),(o?Ic(s.b)+" \u7684\u5FC3\u613F\u5B9E\u73B0\u4E86":"\u521D\u5230"+r.name)+(a?" \xB7 \u6536\u4E0B\u4E86"+r.item:"")}function Jm(n){let t=Qs().wishes.filter(e=>e.friend===n.d.id).at(-1);return t?"\u8FD8\u8BB0\u5F97\u4E00\u8D77\u53BB"+ei.get(t.id)?.name+"\u7684\u90A3\u5929\u3002":""}function jm(n){let t=Hn.findIndex(o=>o[0]===n),e=["cloud","aurora","fire","star","palace","bone","forget"].includes(n),i=e?"#9ebdb7":"#456961",s=e?"#304b53":"#efe6cf",r=(o,a,l)=>'<path opacity="'+a+'" fill="'+i+'" d="M0 187'+Array.from({length:64},(c,u)=>{let f=u+l+t*4;return" L"+u*6+" "+(o+Math.sin(f*.24)*18+Math.sin(f*.83)*5+Math.sin(f*1.5)*3)}).join("")+'V190H0Z"/>';return`<svg class="vista" viewBox="0 0 378 215" aria-hidden="true">
    <rect width="378" height="215" fill="${s}"/>
    <circle cx="265" cy="56" r="26" fill="${e?"#ffecd1":"#cb6445"}"/>
    ${r(86,.18,0)}${r(111,.32,9)}${r(136,.66,20)}
    <path fill="${s}" d="M0 141Q100 148 212 140T378 142V215H0Z"/>
    ${Array.from({length:43},(o,a)=>`<path d="M${a*113%378} ${147+a*19%65}h${4+a*13%45}" stroke="${i}" opacity=".36"/>`).join("")}
    <g stroke="${e?"#f3ddab":"#2d403b"}" fill="none"><path d="M80 55q8 -1 13 5q5 -9 14 -8M111 44q6 1 9 5q4 -6 9 -6M134 62q6 1 8 5q3 -4 9 -5"/></g>
    <g transform="translate(144 167)"><path fill="#382e28" d="M-32 -9Q7 -4 39 -11L27 0H-22Z"/>
    <path d="M-14 -9V-61" stroke="#483d2f" stroke-width="2"/><path d="M-12 -57Q8 -42 9 -19H-12Z" fill="#bc5237"/>
    <circle cx="20" cy="-15" r="9" fill="#192226"/><path stroke="white" stroke-width="3" d="M21 -18v4m5 -4v4"/></g>
    </svg>`}function Km(n,t,e,i){let s=cd("#journal"),r=cd("#leaves"),o=0;function a(f=0){o=f;let h=Qs(),p=kc(n),x=ei.get(p.id),y=h.wishes.at(-1),g=["\u5C0F\u5FC3\u613F","\u5C71\u6D77\u5FD7","\u5EAD\u4E2D\u98CE\u7269"].map((E,v)=>'<button data-leaf="'+v+'" aria-pressed="'+(v===o)+'">'+E+"</button>").join(""),m="";if(!o)m=`<div class="wish-spread"><div>${jm(p.id)}<h3>${x.name}</h3><p>${x.row[6]}</p></div>
      <section><small>\u4E00\u53EA\u56E2\u5B50\u7684\u5C0F\u5FC3\u613F</small><h3>${vs(Ic(p.b))}</h3>
      <blockquote>\u300C${p.line}\u300D</blockquote>
      <button class="btn cinnabar" id="wish-trip">\u4E00\u8D77\u53BB${x.name}</button>
      <button class="btn ghost" id="wish-next">\u542C\u542C\u522B\u7684\u5FC3\u613F</button>
      <p>${y?"\u4E0A\u56DE\u548C"+vs(y.name)+"\u4E00\u8D77\u5230\u4E86"+ei.get(y.id)?.name+"\u3002":"\u60F3\u53BB\u65F6\u518D\u51FA\u53D1\u3002\u5230\u4E86\u5F53\u5730\uFF0C\u56E2\u5B50\u4F1A\u628A\u98CE\u7269\u634E\u56DE\u5BB6\u3002"}</p></section></div>`;else if(o===1){let E=Object.entries(h.visits).reverse().filter(([v])=>ei.has(v));m='<div class="records">'+(E.length?E.map(([v,T])=>{let w=ei.get(v);return`<article>${jm(v)}<section><small>${vs(T.date)} \xB7 ${vs(T.who)}</small><h3>${w.name}</h3><p>${w.row[6]}</p><button data-travel="${v}">\u518D\u53BB\u770B\u770B\u3000\u2197</button></section></article>`}).join(""):"<p>\u5316\u8EAB\u8D70\u8FDB\u65B0\u5730\u65B9\uFF0C\u6216\u4ECE\u5C71\u6D77\u56FE\u5E26\u4F19\u4F34\u51FA\u53D1\uFF0C\u521D\u89C1\u5C31\u4F1A\u8BB0\u5728\u8FD9\u91CC\u3002\u5355\u7EAF\u8FDC\u773A\u4E0D\u4F1A\u843D\u7B14\u3002</p>")+"</div>",m+="<h3>\u540C\u884C\u4E0E\u5947\u9047</h3>"+[...h.wishes.map(v=>vs(v.date)+"\u3000"+vs(v.name)+" \xB7 "+ei.get(v.id)?.name+"\u3000\u300C"+vs(v.line)+"\u300D"),...Object.entries(h.finds).map(([v,T])=>vs(T)+"\u3000"+vs(v))].reverse().map(v=>"<p>"+v+"</p>").join(""),Object.keys(h.finds).length||(m+="<p>\u542C\u8BF4\u6C34\u5E18\u6D1E\u6DF1\u5904\uFF0C\u9760\u8FD1\u7011\u5E03\u8FD8\u80FD\u542C\u89C1\u56DE\u58F0\u3002</p>")}else m='<h3>\u5EAD\u4E2D\u9648\u5217</h3><p>\u65C5\u884C\u5E26\u56DE\u7684\u98CE\u7269\u4F1A\u653E\u5728\u5EAD\u9662\u7684\u6728\u67B6\u4E0A\u3002\u70B9\u9009\u53EF\u6536\u8D77\u6216\u6446\u653E\uFF0C\u67B6\u4E0A\u53EF\u653E\u4E94\u4EF6\u3002</p><div class="relics">'+Object.keys(h.visits).filter(E=>ei.has(E)).map(E=>'<button aria-pressed="'+h.display.includes(E)+'" data-relic="'+E+'">'+ei.get(E).item+" <small>"+ei.get(E).name+"</small></button>").join("")+'</div><p id="shelf-info">\u5DE5\u4F5C\u53F0\u4E0A\u5B8C\u6210\u7684\u4E8B\u9879\u4F1A\u5F00\u6210\u82B1\uFF0C\u7B14\u8BB0\u5316\u4F5C\u4E66\u518C\uFF0C\u4ECA\u65E5\u4E13\u6CE8\u70B9\u4EAE\u706F\u706B\u3002</p><button class="btn cinnabar" id="see-home">\u56DE\u5EAD\u9662\u770B\u6728\u67B6</button>';r.innerHTML="<nav>"+g+'</nav><div class="leaf-content">'+m+"</div>",s.open||s.showModal()}s.onclick=f=>{let h=f.target.closest("button");if(f.target===s||h?.id==="journal-close"){s.close();return}if(!h)return;let{leaf:p,travel:x,relic:y}=h.dataset,g=Qs();if(p!==void 0&&a(+p),h.id==="wish-next"&&(te(()=>g.turn++,{silent:!0}),a()),(h.id==="wish-trip"||x)&&(s.close(),t(ei.get(x||kc(n).id).row,!0)),h.id==="see-home"&&(s.close(),e()),y){let m=g.display.includes(y);if(!m&&g.display.length>=5){cd("#shelf-info").textContent="\u6728\u67B6\u5DF2\u7ECF\u6446\u6EE1\uFF0C\u5148\u6536\u8D77\u4E00\u4EF6\u5427\u3002";return}te(()=>g.display=m?g.display.filter(E=>E!==y):g.display.concat(y),{silent:!0}),a(o)}};let l="",c=0;function u(f,h,p){if(!f||f.sign<0){l="";return}let x=ce(f.p,1,.45),y=x?.s.id;if(!ei.has(y)||Math.abs(f.p.y-x.y)>2.1){l="";return}l!==y&&(l=y,c=0);let g=c;if(c+=h,g<.36&&c>=.36){let T=gw(y,n,f);T&&i(T+" \xB7 J \u624B\u8BB0",2900)}let m=pw[y],E=Gt[y].p,v=m&&Math.hypot(f.p.x-E.x-m[1],f.p.z-E.z-m[2])<2?m[0]:null;!v&&c>3&&(y!=="star"||p%15<5)&&(v=fw[y]),v&&!Qs().finds[v]&&(te(()=>Qs().finds[v]=De(),{silent:!0}),i("\u5076\u9047 \xB7 "+v+"\u3000\u5DF2\u8BB0\u5165\u624B\u8BB0"),n.burst(f.p,16369808,12))}return{open:a,tick:u}}function Qm(n){let t=new Qt,e=new Nn,i=new Ke(1,12,8);n.add(t),t.position.set(3.4,0,4.95);let s=new Map;function r(c,u,f,h,p,x,y,g,m=0){s.has(u)||s.set(u,new Rn({color:u,roughness:.7}));let E=new Yt(c,s.get(u));E.position.set(f,h,p),E.scale.set(x,y,g),E.rotation.z=m,t.add(E)}let o="",a=0;function l(){let c=Date.now();if(c<a)return;a=c+400;let u=new Date(c).setHours(0,0,0,0),f=Qs(),h=Math.min(18,At.tasks.filter(w=>w.done).length),p=Math.min(12,At.notes?.length||0),x=Math.min(4,At.focus?.sessions?.filter(w=>w.endedAt>=u).length||0),y=[h,p,x,...f.display].join("/");if(o===y)return;o=y,t.clear();let g=7621430,m=15118165,E=16772559,v=12995632,T=3569770;for(let w of[.14,.72])r(e,g,0,w,0,4.5,.09,.8);for(let w of[-1,1])r(e,g,w*2.12,.43,0,.15,.86,.7),r(i,m,w*2.12,.9,0,.1,.1,.1);for(let w=0;w<p;w++)r(e,[T,v,g][w%3],w*.15-1.82,.39,.05,.13,.39+.09*Math.sin(w),.45);for(let w=0;w<x;w++){let A=.26+w*.48;r(i,m,A,.39,0,.16,.19,.16),r(e,v,A,.58,0,.29,.055,.29)}for(let w=0;w<h;w++){let A=-2.3+w*.26,M=.19+.08*Math.sin(w*4);r(e,T,A,M*.5,.56,.026,M,.026);for(let k=0;k<5;k++)r(i,w%2?E:16750481,A+.065*Math.sin(k*1.26),M+.065*Math.cos(k*1.26),.58,.065,.066,.045);r(i,m,A,M,.62,.033,.033,.035)}f.display.forEach((w,A)=>{let M=(A-(f.display.length-1)*.5)*.79,k=ei.get(w)?.item||"";if(r(e,m,M,.8,0,.66,.065,.55),/贝|扇|鳞|羽/.test(k))for(let _=-3;_<=3;_++)r(i,_%2?E:15115134,M+.22*Math.sin(.36*_),.91+.22*Math.cos(.36*_),0,.069,.21,.1,-_*.36);else if(/菇|伞|铃|灯/.test(k))r(e,g,M,1.08,0,.05,.54,.05),r(i,/菇/.test(k)?8421045:v,M,1.28,0,.32,.19,.32),r(i,m,M,1.07,0,.118,.129,.118);else if(/竹|树|松|枝|珊瑚|剑/.test(k))for(let _=-2;_<=2;_++)r(i,/珊瑚|枫/.test(k)?v:T,M+_*.086,1.1,0,.078,.34,.08,-_*.3);else/瓶|船|莲/.test(k)?(r(i,T,M,1.05,0,.24,.24,.24),r(i,E,M,1.29,0,.13,.15,.13)):(r(i,/珠|玉/.test(k)?E:6799034,M,1.09,0,.25,.27,.25),r(i,m,M,1.09,0,.3,.025,.3,.5))})}return{sync:l,rack:t}}function tg(n){let t=new Rn({vertexColors:!0,flatShading:!0}),e=[],i=new Ot,s=new Kn(384,256),r=new _n,o=new ye,a=new Gn(q(0,1,0),-zt),l=-1,c=new Je({uniforms:{reflection:{value:s.texture},vp:{value:o},rain:{value:0},time:{value:0},night:{value:0},wake:{value:q()}},transparent:!0,side:Pe,depthWrite:!1,vertexShader:`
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
      }`});for(let v=0;v<Vs-1;v+=24)for(let T=0;T<On-1;T+=24){let w=Math.min(On-T-1,24),A=Math.min(Vs-v-1,24),M=[],k=[],_=[],S=[],b=[];for(let N=0;N<=A;N++)for(let U=0;U<=w;U++){let G=(T+U)*ln-qe,Y=(v+N)*ln-Xe,F=mi[(v+N)*On+T+U];M.push(G,F,Y),b.push(G,zt,Y),_.push(zt-F),i.setHex(F<zt-4?2646635:F<zt+1.6?14860944:Y<-94&&G<22?13032926:G<-170&&Y>35?13669738:F>14?8688009:8558444),i.multiplyScalar(.9+.1*Math.sin(G*1.71+Y*.97)),k.push(i.r,i.g,i.b);let K=N*(w+1)+U;U<w&&N<A&&S.push(K,K+w+1,K+1,K+1,K+w+1,K+w+2)}let C=new Qt;for(let N of[!1,!0]){if(N&&Math.max(..._)<0)continue;let U=new Ne;U.setAttribute("position",new ve(N?b:M,3)),N?U.setAttribute("depth",new ve(_,1)):U.setAttribute("color",new ve(k,3)),U.setIndex(S),N||U.computeVertexNormals();let G=new Yt(U,N?c:t);C.add(G)}n.add(C),e.push({tile:C,x:(T+w*.5)*ln-qe,z:(v+A*.5)*ln-Xe})}let u=new Qt,f=new Rn({color:7880235,flatShading:!0});function h(v,T,w,A,M,k,_,S=f){let b=new Yt(new Nn(A,M,k),S);b.position.set(v,T,w),b.rotation.x=_,u.add(b)}let p=new ne({color:16761705});h(0,-.16,0,1.26,.26,2.86,0);for(let v of[-1,1])h(.61*v,.015,0,.09,.34,2.91,0),h(.61*v,.19,0,.11,.033,2.92,0,p),h(0,.055,1.65*v,1.27,.24,.7,-v*.54),h(0,.062,.8*v,1.3,.075,.26,0);h(0,.48,1.64,.048,.78,.048,0),h(0,.93,1.64,.22,.29,.22,0,p),n.add(u);let x=new ke(new hi(1),new ne,84),y=new Te;x.frustumCulled=!1,n.add(x);for(let v=0;v<84;v++)x.setColorAt(v,i.setHex([16757855,16772576,7329744][Math.floor(v/2)%3]));let g=!1,m=0,E=Array.from({length:9},()=>q());return{update(v,T,w,A,M,k,_){let S=_||w?.p.y<zt-.85||T.position.y<zt-.1;g=!!S;let b=M?113:157;for(let{tile:N,x:U,z:G}of e)N.visible=Math.hypot(U-A.x,G-A.z)<b,N.children[1]&&(N.children[1].visible=!S);c.uniforms.time.value=v,c.uniforms.night.value=k?1:0,c.uniforms.wake.value.copy(w?.swim?w.p:q(-600,0,0)),u.visible=!!(w?.boat&&w.root.visible),u.visible&&(u.position.copy(w.p),u.position.y+=.045*Math.sin(v*2.8),u.rotation.set(.04*Math.sin(v*2.4),w.facing,.045*Math.sin(v*2),"YXZ"));let C=w?.swim&&!w.boat&&w.d.gift==="\u5FA1\u6C34";if(x.visible=!!S||C,x.visible){x.count=S?84:18;for(let N=0;N<x.count/2;N++){let U=v*.42+N*.21,G=5+N%8*.83;if(y.position.set(A.x+Math.cos(U)*G,Wt(A.y+1+Math.sin(N*3)*2.3,zt-11,zt-1),A.z+Math.sin(U)*G),y.rotation.set(.12*Math.cos(U),-U,0),C&&N<E.length){let Y=w.facing,F=1+N*.47,K=(N%2?1:-1)*(1.05+.13*N)+.38*Math.cos(v*2+N),Q=y.position.set(w.p.x-F*Math.sin(Y)+K*Math.cos(Y),Math.min(zt-.2,w.p.y+.63+.42*Math.sin(v*2+N)),w.p.z-F*Math.cos(Y)-K*Math.sin(Y)),I=E[N],L=Q.clone().sub(I);L.lengthSq()>18**2?I.copy(Q):I.lerp(Q,1-Math.exp(-(v-m)*(8-N*.47))),y.position.copy(I),y.rotation.y=Math.atan2(L.x,L.z)}y.scale.set(.095,.15,.35),y.updateMatrix(),x.setMatrixAt(N*2,y.matrix),y.translateZ(-.34),y.rotateY(Math.sin(v*8+N)*.6),y.scale.set(.04,.14,.13),y.updateMatrix(),x.setMatrixAt(N*2+1,y.matrix)}m=v,x.instanceMatrix.needsUpdate=!0}},reflect(v,T,w,A){if(c.uniforms.rain.value=A&&!g?1:0,!c.uniforms.rain.value||v-l<.11)return;l=v,r.copy(w),r.position.y=2*zt-w.position.y;let M=w.getWorldDirection(q());M.y*=-1,r.up.y*=-1,r.lookAt(r.position.clone().add(M)),r.updateMatrixWorld(),o.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let k=T.clippingPlanes;T.clippingPlanes=[a];for(let{tile:_}of e)_.children[1]&&(_.children[1].visible=!1);T.setRenderTarget(s),T.render(n,r),T.setRenderTarget(null);for(let{tile:_}of e)_.children[1]&&(_.children[1].visible=!0);T.clippingPlanes=k},get underwater(){return g}}}var Dc={mist:"\u9752\u7EFF\u5C71\u6C34",line:"\u58A8\u97F5",rain:"\u70DF\u96E8\u6C5F\u5357",night:"\u6708\u4E0B\u4E39\u9752"},Ua=[["bleed","\u7B14\u8FF9\u6655\u67D3",0,1,.05,.56],["ink","\u58A8\u8272\u6D53\u5EA6",0,1,.05,.76],["fog","\u4E91\u96FE\u6D53\u5EA6",0,1,.05,.5],["pigment","\u8272\u5F69\u6D53\u5EA6",0,1.6,.05,1],["brush","\u62D6\u5C3E\u957F\u5EA6",.3,3,.1,1],["fade","\u6D88\u6563\u65F6\u95F4\uFF08\u79D2\uFF09",.5,12,.5,3]],hd=Object.fromEntries(Ua.map(([n,,,,,t])=>[n,t]));function ng(n,t,e){let i=new Kn(1,1,{minFilter:dn,magFilter:dn}),s=new vo,r=new yo(-1,1,1,-1,0,1),o={src:{value:i.texture},clock:{value:0},style:{value:0}};for(let l of["pigment","ink"])o[l]={value:1};let a=new Je({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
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
    }`});return s.add(new Yt(new pn(2,2),a)),function(c,u,f){let{width:h,height:p}=n.domElement,x=f==="high"||f!=="low"&&h*p<=21e5,y=n.capabilities.isWebGL2&&x?4:0;i.samples!==y&&(i.dispose(),i.samples=y),(h!==i.width||p!==i.height)&&i.setSize(h,p),o.clock.value=c,o.style.value=Object.keys(Dc).indexOf(u.universe);for(let g of["pigment","ink"])o[g].value=u[g]??hd[g];n.setRenderTarget(i),n.render(t,e),n.setRenderTarget(null),n.render(s,r)}}var eg={\u666E\u901A:4542539,\u5FA1\u98CE:2655861,\u5FA1\u91D1:13996067,\u9041\u5F71:3283012,\u5FA1\u6C34:1474458,\u7F29\u5730:10237224};function ig(n){let e=new pn(1,1),i=new zs(new Float32Array(12288*4),4);e.setAttribute("stamp",i);let s=new Je({uniforms:{bleed:{value:hd.bleed}},transparent:!0,depthWrite:!1,side:Pe,vertexShader:`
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
      }`}),r=new ke(e,s,12288),o=new Te,a=new Ot;r.setColorAt(0,a);let l=[r.instanceMatrix,r.instanceColor,i];for(let g of l)g.setUsage(Wi);r.frustumCulled=!1,r.count=0,r.renderOrder=3,n.add(r);let c=new WeakMap,u=[],f=[],h=0;function p(g,m,E,v,T,w,A,M,k,_=0,S=0){let b=M?f:u;M&&b.length>=8192&&b.splice(0,256),b.push({p:g.clone(),w:m,l:E,angle:v,alpha:T,kind:w,c:A,slope:_,drift:S,seed:Math.random()*51,born:h,life:k})}function x(g,m,E,v,T=!1){p(g,.98,.98,.19,.82,T?2:3,m,E,v);for(let w=0;w<7;w++){let A=w*2.4,M=.28+Math.random()*.53,k=.07+.21*Math.random();p(g.clone().add(q(Math.cos(A)*M,0,Math.sin(A)*M)),k,k,0,.68,0,m,E,v)}}function y(g,m,E,v,T,w,A){h+=g;let M=T.bleed??hd.bleed;s.uniforms.bleed.value=M;let k=T.fade??3,_=T.brush??1;for(let b of m.blobs){let C=b===E;if(b.host||b.distant||!C&&(T.others===!1||b.p.distanceToSquared(v)>(A?13:26)**2)){c.delete(b);continue}let N=b.p.clone();N.y+=b.sign*.085,b.swim&&N.y>zt-.8&&(N.y=zt+.13);let U=b.floor&&!b.hop&&!b.fly,G=C&&w,Y=eg[b.d.gift]||eg.\u666E\u901A,F=c.get(b),K={p:N,dry:U,swim:b.swim,last:F?.last??0,travel:F?.travel||0};if(c.set(b,K),!F)continue;let Q=N.clone().sub(F.p),I=Q.length(),L=I/g,z=C?k:Math.min(1.4,k*.62);if(C&&b.d.gift==="\u7F29\u5730"&&b.cast>0&&I>1.1){x(F.p,Y,G,z,!0),x(N,Y,G,z,!0);continue}if(I>5||I>g*66)continue;if(U!==F.dry||b.swim!==F.swim){let ht=U||b.swim?N:F.p;C?x(ht,Y,G,z):p(ht,.71,.71,0,.28,3,Y,!1,.7)}if(!U&&!b.swim&&b.d.gift==="\u5FA1\u6C34"&&Math.abs(Q.y)>.012){h-F.last>.072&&(p(N,.22,.27,0,.42,3,Y,!1,.65),K.last=h);continue}if(I<.006){if(F.dir&&C){let ht=Math.atan2(F.dir.x,F.dir.z);p(N.clone().addScaledVector(F.dir,.19),.18,.68,ht,.74,1,Y,G,z)}h-F.last>(C?1.6:4)+b.phase*.09&&(p(N,.67,.67,0,C?.17:.07,3,Y,!1,1.6),c.get(b).last=h);continue}if(!C&&h-F.last<(A?.23:.13))continue;c.get(b).last=h;let V=Math.atan2(Q.x,Q.z),H=L>6,et=Math.atan2(Q.y,Math.hypot(Q.x,Q.z)),ft=Q.multiplyScalar(1/I);K.dir=ft,K.travel+=I;let _t=b.d.gift,Pt=b.swim||_t==="\u5FA1\u6C34",vt=(C?.5:.32)*(.86+.14*Math.sin(K.travel*3)+.18*Math.min(L/15,1))*(b.shading?1.4:1),Lt=Pt?3:H||_t==="\u5FA1\u98CE"||_t==="\u9041\u5F71"?1:0,Ft=q(Math.cos(V),0,-Math.sin(V)),ct=N.clone().lerp(F.p,.5),le=Math.floor(K.travel/.42),Dt=le!==Math.floor(F.travel/.42),X=H||Pt||G?vt:vt*.54,nt=C?H?.91:G?.7:.37:.21;if(p(ct,X,C?I*1.26+.32*_:.31,V,nt,Lt,Y,G,z,et,Pt?.36:0),C&&Dt&&!H&&!Pt&&U&&p(N.clone().addScaledVector(Ft,le%2?.1:-.1),vt*.63,.4,V,.56,0,Y,G,z,et),C&&b.swim&&Dt&&p(N,.9,.9,0,.45,5,Y,!1,1.2,0,.3),C&&F.dir&&Math.abs(F.dir.dot(Ft))>.08&&F.dir.dot(ft)>-.94){let ht=F.dir.clone().add(ft).normalize(),Z=F.p.clone().addScaledVector(F.dir,.24).addScaledVector(ft,-.24);p(Z,vt*.45,.79,Math.atan2(ht.x,ht.z),.6,1,Y,G,z,et)}if(C&&(H||_t==="\u5FA1\u91D1"||_t==="\u5FA1\u98CE"||_t==="\u9041\u5F71")){let ht=ct.clone().addScaledVector(Ft,vt*(.54+.17*Math.sin(K.travel*3))),Z=_t==="\u5FA1\u91D1",D=_t==="\u5FA1\u98CE";if(p(ht,vt*(D?.25:.16),I*1.2+.28,V,.72,1,Z?16768633:D?7983549:Y,G,z,et),Dt){let P=N.clone().addScaledVector(Ft,-vt*(.47+Math.random()));p(P,D?.13:.105,D?.42:.16,V+Math.sin(le)*.9,.92,Z||D?4:0,Z?16764499:Y,G,z,et)}}}let S=0;for(let b=u.length-1;b>=0;b--){let C=u[b];(h-C.born>=C.life||b<u.length-4e3)&&(u[b]=u.at(-1),u.pop())}for(let b of[f,u])for(let C of b){if(C.p.distanceToSquared(v)>140**2)continue;let N=b===f?0:(h-C.born)/C.life,U=1+N*(C.kind===5?2.7:M*(C.kind===3?4.6:.85));o.position.copy(C.p),o.rotation.set(-Math.PI/2-C.slope,C.angle,0,"YXZ"),C.drift&&(o.position.x+=C.drift*N),C.kind===4&&b===u&&(o.position.y+=.35*Math.sin(N*Math.PI),o.rotation.y+=N*1.4),o.scale.set(C.w*U,C.l*U,1),o.updateMatrix(),r.setMatrixAt(S,o.matrix),r.setColorAt(S,a.setHex(C.c)),i.setXYZW(S++,C.alpha*(T.ink??.76)*(1-N)**1.7,N,C.seed,C.kind)}if(r.count=S,S)for(let b of l)b.clearUpdateRanges(),b.addUpdateRange(0,S*b.itemSize),b.needsUpdate=!0}return{update:y,clear(){f.length=u.length=0,r.count=0}}}function sg(){let n=0,t=!1,e=0;return{clear(){n=e=0,t=!1},reverse(){t||(n=Math.PI),t=!0},step(i,s,r,o,a=!1){if(r<-.5&&!t&&this.reverse(),t=r<-.5,n>0){let l=a?n:Math.min(n,o*6.1);return i.yaw+=l,n-=l,e=0,0}return e+=(-Math.max(-1,Math.min(s,1))*2.36-e)*(1-Math.exp(-18*o)),Math.abs(e)<.003&&(e=0),i.yaw+=e*o,Math.min(1,Math.abs(r))}}}function rg(n,t,e,i){let s=()=>document.pointerLockElement===n,r=!1,o=!1,a=!1;function l(){a=o=r=!1,s()&&document.exitPointerLock()}function c(){if(t()&&(a=!0,!(r||s()||!n.requestPointerLock))){r=!0;try{n.requestPointerLock()?.catch(()=>{r=!1})}catch{r=!1}}}return document.addEventListener("pointerlockerror",()=>{r=!1}),document.addEventListener("pointerlockchange",()=>{if(s()){if(!r||!t()){l();return}r=!1,o=!0}else o&&(o=!1,i())}),document.addEventListener("mousemove",u=>{!a||u.altKey||!t()||!s()&&u.target!==n||e(u.movementX,u.movementY)}),{lock:c,unlock:l,locked:s}}var ag=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],ud=(n,t)=>(Math.round(Math.atan2(n,-t)*180/Math.PI)+360)%360,Uc=n=>ag[Math.round(n/45)%8]+" "+n+"\xB0";function xw(n){let t,e=1/0;for(let r of gi){let o=r.b.x-n.x,a=r.b.z-n.z,l=o*o+a*a;l<e&&(e=l,t=r)}let{x:i,z:s}=t.b;return{dock:t,distance:Math.sqrt(e),degrees:ud(i-n.x,s-n.z)}}function og(){return`<svg viewBox="-50 -50 100 100" aria-hidden="true">
    <circle r="48" fill="#fff7e2" stroke="#775b38" stroke-width="1.4"/>
    <circle r="45" fill="#213e3b" stroke="#d9ad6c"/>
    <circle r="27" fill="#fcf2d8" stroke="#d9ad6c" stroke-width="2"/>
    ${Array.from({length:32},(n,t)=>'<path d="M0 26V'+(t%4?23:21)+'" stroke="#b48b52" transform="rotate('+t*11.25+')"/>').join("")}
    <g class="spoon">
      <path d="M-2 0Q-2 10 -4 17L0 25L4 17Q2 10 2 0Z" fill="#b73721"/>
      <ellipse cy="-7" rx="9" ry="11" fill="#355554" stroke="#945e2a"/>
      <path d="M-5 -5Q-6 -13 2 -14" fill="none" stroke="#efe1ac" stroke-width="2" stroke-linecap="round"/>
    </g>
    ${[0,90,180,270].map((n,t)=>'<text text-anchor="middle" y="6" transform="rotate('+n+") translate(0 -36) rotate("+-n+')" fill="'+(t===2?"#ffad83":"#fff6dc")+'">'+ag[t*2]+"</text>").join("")}
  </svg>`}function lg(){let n=document.querySelector("#sinan");n.innerHTML=og()+"<div><b></b><span hidden><i>\u2191</i><span></span></span></div>",document.querySelector("#map-sinan").innerHTML=og();let t=n.querySelectorAll("text"),e=n.querySelector(".spoon"),i=n.querySelector("b"),s=n.querySelector("b + span"),r=s.querySelector("i"),o=s.querySelector("span"),a=0,l;function c(u,f,h){a=ud(-u.x,-u.z),l!==a+f*360&&(l=a+f*360,i.textContent=Uc(a),e.setAttribute("transform","rotate("+-a*f+")"),t.forEach((g,m)=>{let E=(90*m-a)*f;g.setAttribute("transform","rotate("+E+") translate(0 -36) rotate("+-E+")")}));let p=h?.floor&&ce(h.p,h.sign)?.s;if(s.hidden=!h?.swim&&!p?.dock,s.hidden)return;let x,y;if(p?.dock)x=ud(-p.ux,-p.uz),y="\u6CBF\u5761\u4E0A\u5CB8";else{let g=xw(h.p);x=g.degrees,y=g.distance<2&&h.p.y<zt-.85?"\u4E0A\u6D6E\u9760\u5CB8":"\u4E0A\u5CB8 "+Math.ceil(g.distance)+" \u7C73"}r.style.transform="rotate("+(x-a)*f+"deg)",o.textContent!==y&&(o.textContent=y)}return{update:c,get degrees(){return a}}}var Si=n=>document.querySelector(n),Fo=new Map([["home",["home",0,0,0,9,"\u6816\u58A8\u5EAD","\u8336\u684C\u3001\u5F39\u83B2\u3001\u53E4\u6811\u548C\u4E09\u5C42\u542C\u98CE\u9601\u3002"]],...Hn.map(n=>[n[0],n])]),yw={turn:[-11,6],gate:[14,-3],in:[-4,7],pool:[60,10],falls:[62,-16],west:[-23,-3],teaHill:[32,-20],elbow:[101,0],bend:[91,33],reef:[48,39],reed:[8,35],town:[-87,20],maple:[-54,41],ferry:[-28,23],mirror:[36,75],lotusLake:[-10,68],snow:[-55,-55],temple:[-12,-79],star:[30,-64],steps:[-12,-41],ridge:[58,-48],east:[98,-36],bamboo:[-49,-16],ruin:[-92,-25],mill:[-146,-19],bell:[-190,25],port:[144,-38]};function Pr(n){let t=Gt[n].p;return yw[n]||[t.x,t.z]}function cg(n,t=1){let e=ce(n,t,1)?.s;if(e?.a&&!e.dock){let l=Pr(e.from.id),c=Pr(e.to.id),u=Wt(((n.x-e.a.x)*e.ux+(n.z-e.a.z)*e.uz)/e.len,0,1);return l.map((f,h)=>f+(c[h]-f)*u)}let i=e?.r?e.id:[...Fo.keys()].sort((l,c)=>Gt[l].p.distanceToSquared(n)-Gt[c].p.distanceToSquared(n))[0],s=Gt[i].p,[r,o]=Pr(i),a=e?.r?1:Wt(2-s.distanceTo(n)/17,0,1);return[n.x+(r-s.x)*a,n.z+(o-s.z)*a]}function hg(n){let t=Si("#route-map"),e=Si("#atlas"),i="home",s,r=[...Pu,["home","west"],["home","turn"],["home","gate"],["home","in"]],o=Si("#atlas-find");o.replaceChildren(...Array.from(Fo,([x,y])=>new Option(y[5],x))),o.onchange=()=>{h(o.value),a()};function a([x,y]=Pr(i)){let g=t.parentElement,m=t.viewBox.baseVal;g.scrollLeft=t.clientWidth*(x-m.x)/m.width-g.clientWidth/2,g.scrollTop=t.clientHeight*(y-m.y)/m.height-g.clientHeight/2}let l='<path class="continent" d="M-287 -52 Q-230 -125 -183 -94 Q-207 -175 -94 -224 L-24 -174 Q15 -157 57 -180 Q169 -217 146 -117 Q109 -79 119 -34 L95 57 Q39 88 -7 81 Q-36 108 -101 81 Q-160 169 -203 107 Q-303 108 -287 -52Z"/>'+Array.from({length:48},(x,y)=>{let g=-225+y*73%303,m=-154+y*29%240,E=8+y%13;return'<path class="peak" d="M'+g+" "+m+"l12 -"+E+" 10 "+E+' -7 -4 -4 -3 -6 5Z"/>'}).join("")+Array.from({length:32},(x,y)=>'<path class="wave" d="M'+(-242+y*109%490)+" "+(128+y*47%94)+'q7 -5 13 0t13 0"/>').join("");t.innerHTML=l+r.map(([x,y])=>'<path d="M'+Pr(x)+" L"+Pr(y)+'"/>').join("")+'<g class="dock-marks">'+gi.map(({b:x,deck:y})=>{let[g,m]=cg(x);return'<path transform="translate('+g+" "+m+')" d="M0 -4L3.6 0L0 4L-3.6 0Z"><title>'+y.name+" \xB7 \u4E0A\u5CB8\u70B9</title></path>"}).join("")+"</g>"+Array.from(Fo.values(),([x,y,g,m,E,v])=>{let[T,w]=Pr(x);return'<g data-zone="'+x+'" tabindex="0" role="button" aria-label="'+v+'" transform="translate('+T+" "+w+')"><circle class="'+(g<zt?"abyss":Mn.has(x)?"far":"")+'" r="'+(x==="home"?6:3.8)+'"/><text y="'+(x==="bend"?-8:13)+'">'+v+'</text><rect x="-15" y="'+(x==="bend"?-16:-6)+'" width="30" height="21" fill="transparent"/></g>'}).join(""),t.insertAdjacentHTML("beforeend",`<g id="atlas-pin" role="img">
    <circle class="halo" r="8.5"/><path class="direction" d="M0 -17L-6 -7Q0 -10 6 -7Z"/>
    <circle r="7"/><text y="3.3">\u6211</text>
  </g>`);let c=Si("#atlas-pin"),u=Si("#atlas-locate"),f=Si("#dock-toggle");f.onclick=()=>{let x=t.classList.toggle("hide-docks");f.setAttribute("aria-pressed",String(!x))};function h(x){i=x,o.value=x;let[,,,,,y,g]=Fo.get(x),m=s.towns.find(E=>E.group.id===x);Si("#station").textContent=y+" \xB7 "+(m?m.group.count+" \u53EA\u5E38\u4F4F\u56E2\u5B50":"\u5BB6\u4E2D "+s.family+" \u53EA"),Si("#description").textContent=g+(At.journal?.visits?.[x]?"\u3000\u5DF2\u6536\u5165\u624B\u8BB0":"");for(let E of t.querySelectorAll("g[data-zone]"))E.classList.toggle("hot",E.dataset.zone===i)}function p(x){let y=x.target.closest("g[data-zone]");y&&h(y.dataset.zone)}t.onclick=p,t.onkeydown=x=>{(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),p(x))},Si("#atlas-close").onclick=()=>e.hidden=!0;for(let x of["inspect","journey"])Si("#"+x).onclick=()=>{e.hidden=!0,n(Fo.get(i),x==="journey")};return(x,y,g,m,E)=>{if(!e.hidden){e.hidden=!0;return}s=x,e.hidden=!1,Si("#atlas-total").textContent=Hn.length+" \u5904\u5916\u666F \xB7 "+s.family+" \u53EA\u5E38\u9A7B\u6BCF\u5904";let v=[...Fo.keys()].sort((A,M)=>Gt[A].p.distanceToSquared(y)-Gt[M].p.distanceToSquared(y))[0],[T,w]=cg(y,m?.sign);Si("#map-heading").textContent="\u89C6\u7EBF "+Uc(E),c.setAttribute("transform","translate("+T+" "+w+")"),c.querySelector(".direction").setAttribute("transform","rotate("+E+")"),c.querySelector("text").textContent=g?"\u6211":m?"\u5B83":"\u89C6",u.textContent=g?"\u6211\u7684\u4F4D\u7F6E":m?"\u8DDF\u62CD\u4F4D\u7F6E":"\u5F53\u524D\u89C6\u70B9",c.setAttribute("aria-label",u.textContent+"\uFF0C\u89C6\u7EBF "+Uc(E)),u.onclick=()=>{h(v),a([T,w])},u.onclick();for(let A of t.querySelectorAll("g[data-zone]"))A.classList.toggle("seen",!!At.journal?.visits?.[A.dataset.zone])}}function ug(n){let{rock:t,block:e,pole:i,face:s,disk:r,chunk:o,tree:a,pine:l,glow:c,roof:u,pavilion:f,lantern:h,moving:p,rand:x}=n,y=6635314,g=3558226,m=12404277,E=16180669,v=16100688,T=5539707,w=Math.PI*2;function A(b,C,N,U,G){let Y=o(b);Y.position.set(C,N,U),Y.userData.dynamic=!0,p.push(F=>G(Y,F))}function M(b,C,N,U){let G=U?7:3;i(q(b,C,N),q(b,C+G,N),U?1.5:.4,y,.32),o("\u8F6E\u67B6");let Y=(F,K)=>q(Math.sin(F)*K,Math.cos(F)*K,0);for(let F=0;F<16;F++){let K=F*w/16;if(!(U&&F%4)){if(U)s(Y(K,.36),Y(K,4),Y(K+.32,3.9),Y(K+.16,.76),E);else{i(Y(K,2.8),Y(K+w/16,2.8),.14,y);let Q=Y(K,2.8);e(Q.x,Q.y,0,.45,.35,1.25,y)}i(q(),Y(K,U?4:2.8),.083,v)}}A("\u98CE\u6C34\u8F6E",b,C+G,N+.83,(F,K)=>F.rotation.z=K*(U?.67:.26))}function k(b,C,N,U){t(b,C+.36,N,3*U,.65*U,1*U,y,0,!0),i(q(b,C,N),q(b,C+5*U,N),.077,y);for(let G=0;G<5;G++){let Y=C+(1.3+G*.69)*U,F=(3.2-.25*G)*U;e(b,Y,N+.12*Math.sin(G),F,.72*U,.11,G%2?13592386:m),e(b,Y-.3*U,N+.16,F+.14,.053,.1,y)}}function _(b,C,N){for(let U=0;U<20;U++){let G=Y=>q(b+3.8*Math.cos(Y*Math.PI/20),C+5.7*Math.sin(Y*Math.PI/20),N);i(G(U),G(U+1),.42,U%5?12044469:v)}}function S(b,C,N,U){i(q(b,C,N),q(b+.25,C+U,N),U*.12,E,U*.07),t(b+.25,C+U,N,U*.49,U*.25,U*.49,7828644,0,!0);for(let G=0;G<6;G++)t(b+.25+U*.28*Math.cos(G),C+U*1.2,N+U*.28*Math.sin(G),.15,.1,.15,E);c(q(b+.25,C+U*.89,N+.6),U*.72,7530206)}for(let[b,C,N,U,G,Y,,,F]of Eo){let K=U-G*.5;(F==="whale"||b==="mirrorSky")&&(i(q(C,N-9,U),q(C,N-.04,U),1,g,G),r(C,N,U,G,b==="mirrorSky"?9359315:13492445));let Q=gi.filter(I=>I.deck.id===b);for(let I=0;I<31;I++){let L=I*2.4,z=G*(.66+.28*x()),V=C+z*Math.cos(L),H=U+z*Math.sin(L);if(H>U&&Math.abs(V-C)<G*.6||Q.some(({ux:ft,uz:_t})=>(V-C)*ft+(H-U)*_t>0&&Math.abs((V-C)*_t-(H-U)*ft)<3))continue;let et=.53+x()*1.22;if(["ice","aurora","meteor"].includes(F))i(q(V,N,H),q(V+et*.71,N+et*4.6,H),et*.82,I%2?8305340:13101038,.03);else if(["grove","hollow","spa","bell","mill"].includes(b)&&I%3===0)l(V,N,H,et*1.45);else if(F==="mushroom"&&I%2)S(V,N,H,et*2);else if(F==="lantern"||F==="spirit")e(V,N+.36,H,.51,.68,.51,F==="spirit"?4704955:v),e(V,N+.04,H,.73,.12,.73,y),c(q(V,N+.47,H),2.3,F==="spirit"?6483695:16755779);else if(F==="reed")for(let ft=0;ft<8;ft++){let _t=q(V+x(),N+1+x(),H+x());i(q(_t.x-.38,N,_t.z),_t,.03,11182167),t(_t.x,_t.y,_t.z,.14,.35,.14,E)}else if(F==="coral"||F==="palace"||F==="bone")for(let ft=-2;ft<=2;ft++){let _t=q(V+ft*.56,N+1.6+x()*1.5,H+.35*Math.sin(ft));i(q(V,N,H),_t,.13,I%2?15163981:15771778,.05),t(_t.x,_t.y,_t.z,.2,.35,.2,16746624)}else t(V,N,H,et*1.4,et*.5,et,N<-11?14930080:8164744,L)}if(o(Y+"\u5CB8"),["market","rain","bell","palace","spirit","mill"].includes(F)){let I=F==="palace"?6:3.8;for(let L=0;L<(F==="palace"?3:1);L++){let z=N+L*3.5;f(C,z,K,I-L-.5,3.5),u(C,z+3.5,K,I-L,1.7);for(let V of[-1,1])h(C+V*(I-L-.8),z+3.5,K+I-.61,1.2)}if(F==="palace")for(let L of[-1,1])t(C+L*7,N+2,K+4,.85,.85,.85,11993065),c(q(C+L*7,N+2,K+4),5,7667695);if(F==="bell"&&(i(q(C,N+.78,K),q(C,N+2.8,K),1.24,11634241,.65),t(C,N+.66,K,.27,.57,.27,v)),F==="mill"&&M(C+6,N,K,!1),F==="market"){for(let L=-1;L<=1;L++){e(C+L*5,N+.78,U+1,3.3,.2,1.32,y);for(let z=-3;z<=3;z++)e(C+L*5+z*.53,N+2.7,U+1,.55,.21,2.6,z%2?E:m),t(C+L*5+z*.4,N+1.09,U+1,.24,.24,.24,z%2?v:T);for(let z of[-1,1])i(q(C+L*5+1.5*z,N,U+1),q(C+L*5+1.5*z,N+2.68,U+1),.07,y)}k(C+G+10,zt,U+7,1)}if(F==="rain")for(let L=0;L<28;L++)i(q(C-3.7+L*.27,N+3.25,K+3.5),q(C-3.7+L*.27,N+2+x(),K+3.5),.06,v)}if(F==="wind"&&M(C,N,K,!0),["port","sail"].includes(F)){for(let I=-1;I<=1;I++)k(0,0,0,1.24+.26*I),A("\u6CCA\u821F",C+8*I,zt,U-G-8+Math.abs(I)*3,(L,z)=>{L.position.y=zt+.09*Math.sin(1.6*z+I*2),L.rotation.set(.04*Math.cos(z+I),.21*I,.033*Math.cos(z*1.26+I))});for(let I=0;I<G/.91;I++)e(C,N-.05,U+I*.91,3,.17,.88,y);for(let I of[-1,1])for(let L=0;L*3.3<G;L++)i(q(C+I*1.6,N-1,U+L*3.3),q(C+I*1.6,N+.65,U+L*3.3),.13,y);if(F==="port"){let I=C-9;for(let L=0;L<6;L++)i(q(I,N+L*1.68,U),q(I,N+(L+1)*1.68,U),2-.18*L,L%2?E:m,1.82-.18*L);r(I,N+10.1,U,2.05,g),t(I,N+11,U,.91,1.2,.91,v),u(I,N+12,U,2.3,1.6),c(q(I,N+11,U),7,16759892)}}if(F==="palm"||F==="shell"){for(let I=-2;I<=2;I++){let L=q(C+4*I,N,K+.72*I*I),z=L.clone().add(q(I,6+Math.sin(I*5),0));i(L,z,.37,y,.18);for(let V=0;V<10;V++){let H=V*w/10,et=z.clone().add(q(Math.cos(H)*2,-.22,Math.sin(H)*2));t(et.x,et.y,et.z,2.48,.33,.67,V%2?T:6916423,-H)}}if(F==="palm")r(C,N+.04,K+2,3.7,4831920);else for(let I=-4;I<=4;I++)i(q(C,N,K+4),q(C+Math.sin(I*.3)*4,N+Math.cos(I*.3)*4,K+4),.13,16760743,.68)}if(F==="bone"||F==="spine")for(let I=-4;I<=4;I++){let L=U+2.3*I,z=6.9-.21*I*I;for(let V of[-1,1])if(F==="bone"){let H=et=>q(C+V*5*Math.cos(et*.31),N+z*Math.sin(et*.31),L);for(let et=0;et<5;et++)i(H(et),H(et+1),.26,E,.29-et*.047)}else t(C+V*5,N,L,1.42,z,1.65,g,I)}if(F==="spa"||F==="ice"||F==="mirror"){let I=F==="spa"?5:G*.73;r(C,N+.04,U,I,F==="spa"?5880746:9818079);for(let L=0;L<30;L++){let z=L*w/30;if(F==="spa")t(C+5*Math.sin(z),N+.24,U+5*Math.cos(z),.67,.48,.69,8426629);else if(F==="ice")i(q(C+.6*L%3,N+.07,U),q(C+Math.sin(z)*I,N+.07,U+Math.cos(z)*I),.02,E);else{let V=I*(.72+.25*x()),H=C+Math.sin(z)*V,et=U+Math.cos(z)*V;i(q(H,N+.066,et),q(H+x()*1.36,N+.066,et+.09),.026,12445412,.003)}}if(F==="spa")for(let L=0;L<7;L++)c(q(C+Math.cos(L)*3,N+x()*2,U+Math.sin(L)*3),3,13697007,.28)}if(F==="sand"||F==="ruins")for(let I of[-1,1])for(let L=0;L<5;L++){let z=2+x()*6;i(q(C+6*I,N,U-10+L*4),q(C+6*I,N+z,U-10+L*4),.83,F==="sand"?11957056:9546403),e(C+6*I,N+z,U-10+L*4,2,.6,2,E)}if(["moon","ruins","mirror","sand","spirit"].includes(F)&&_(C,N,K),F==="moon"&&_(C,N,U+6),F==="kiln"){t(C,N,K,6,5,4.2,11036744,0,!0),t(C,N+.5,K+3.6,1.7,2.2,.6,y),c(q(C,N+1,K+4.4),3,v);for(let I=-4;I<=4;I++){let L=C+2.3*I;t(L,N+.85,U-1,.72,1,.72,T,0,!0),i(q(L,N+1.35,U-1),q(L,N+1.97,U-1),.45,T,.32)}}if(F==="sword")for(let I=-2;I<=2;I++){let L=I?5:13,z=C+3.5*I;e(z,N+L*.5,K,1.2,L,.41,10075069),e(z,N+L,K,3.7,.4,.7,v),e(z,N+L+1.45,K,.55,2.8,.55,y)}if(F==="meteor"&&(t(C,N+2,K,5,4,4,g,.4),c(q(C,N+2,K+3),7,16752209)),F==="mushroom"&&S(C,N,K,11),F==="firefly"||F==="lantern"){a(C-6,N,K,1.25,[T,4741188,10920777]);for(let I=0;I<19;I++)c(q(C+Math.sin(I*17)*9,N+1+x()*4,U+Math.sin(I)*7),1.2,16771454)}if(F==="reed")for(let I=0;I<5;I++){let L=C+I*2-5;i(q(L,N,K),q(L,N+1,K),.035,y),t(L,N+1,K,.66,.41,.38,E),i(q(L+.38,N+1,K),q(L+.26,N+1.86,K),.097,E),i(q(L+.26,N+1.86,K),q(L+.96,N+1.82,K),.12,v,.01)}if(o(Y),F==="whale"){t(0,0,0,6,2.1,2.36,5471125,0,!0),t(-5.4,0,0,3.72,1.02,1.06,5471125,0,!0),t(1,-1,0,4.25,1.2,2.09,E,0,!0);for(let I of[-1,1])t(-8.5,.14,I*1.6,1.38,.28,2.15,5471125,.6*I),t(.7,-.66,I*2.89,1.12,.33,2.47,5471125,.64*I),t(3,.06,I*1.92,.16,.16,.16,y);A("\u4E91\u9CB8",C,N+7,K,(I,L)=>{I.position.x=C+Math.sin(L*.27)*9,I.position.y=N+7+Math.sin(L*.8),I.rotation.z=.12*Math.cos(L*.8)})}if(F==="aurora"){for(let I=-26;I<26;I++){let L=(z,V)=>q(z,Math.sin(z*.27)*2+V,Math.cos(z*.17)*5);s(L(I,0),L(I+1,0),L(I+1,4),L(I,4),I%7?8120506:8698338)}A("\u6781\u5149",C,N+9,K,(I,L)=>{I.position.y=N+9+Math.sin(L*.5)*1.7,I.rotation.y=.19*Math.cos(L*.3)})}}}function dg(n){let{block:t,pole:e,rock:i,face:s,disk:r,chunk:o,rand:a,pick:l,pine:c,tree:u,arch:f,falls:h,roof:p,pavilion:x,lantern:y,glow:g,moving:m}=n,E=Math.PI*2,v=[6585178,4287580,8758372],T=[11487272,15302963,10233118,15356443],w=[4282460,6255730,3688270,8492170],A=[14345443,12111824,16382445];function M(k,_,S,b){Bu(k,S,2.05*b,1.67*b,_,_+2.9*b),t(k,_+1.45*b,S,4*b,2.9*b,3.2*b,16247505);for(let C of[-1,1]){t(k+1.82*b*C,_+1.45*b,S+1.62*b,.18*b,2.9*b,.15*b,8534826),t(k+1.22*b*C,_+1.55*b,S+1.62*b,.77*b,.98*b,.13*b,15836232);for(let U=-1;U<=1;U++)t(k+(1.22*C+U*.24)*b,_+1.55*b,S+1.7*b,.04*b,.98*b,.05*b,4930098);let N=(U,G)=>q(k+U*2.44*b,_+(G===0?4.16:2.78)*b,S+G*2.03*b);s(N(-1,0),N(1,0),N(1,C),N(-1,C),3425868);for(let U=-8;U<=8;U++)e(N(U/8,0),N(U/8,C),.045*b,5595488);t(k+2.05*C*b,_+2.2*b,S,.25*b,3.18*b,3.4*b,16182228),t(k+2.05*C*b,_+3.98*b,S,.4*b,.23*b,3.67*b,2768966),Sr(k+C*b,S,b,_,_+3*b)}t(k,_+b,S+1.66*b,1.15*b,2.09*b,.13*b,5847346),y(k+.84*b,_+2.58*b,S+1.93*b,b*.84)}for(let[k,_,S,b,C,N]of Hn){let I=function(L,z,V){return Q.some(({ux:H,uz:et})=>L*H+z*et>0&&Math.abs(L*et-z*H)<2.2+V)?!1:K.every(H=>L*H.x+z*H.z<0||Math.abs(H.x*z-H.z*L)>V+1.4)};if(Mn.has(k))continue;let U=k==="snow"||k==="temple",G=["pool","mirror","lotusLake"].includes(k),Y=G?8038306:U?15199978:k==="town"?12629411:k==="maple"?13870956:11648164,F=k==="falls"?3.7:Math.min(12,C*.82);e(q(_,S-F*.71,b),q(_,S-.02,b),C*.48,5466468,C),e(q(_,S-F,b),q(_,S-F*.69,b),.36,3557457,C*.48),r(_,S,b,C,Y);for(let L=0;L<32;L++){let z=L*E/32,V=F*(.37+a()*.28),H=_+C*Math.sin(z)*.85,et=b+C*Math.cos(z)*.85;i(H,S-V,et,C*.18,V,C*.22,l(w),z)}o(N);let K=gs.filter(L=>L.from.id===k||L.to.id===k).map(L=>(L.from.id===k?L.b:L.a).clone().sub(Gt[k].p).setY(0).normalize()),Q=gi.filter(L=>L.deck.id===k);for(let L of K){for(let V=1;V<C;V+=1.25){let H=_+V*L.x,et=b+V*L.z;t(H,S+.025,et,1.02,.05,1.95,G?12102535:U?12700876:15061421,-Math.atan2(L.z,L.x))}let z=Gt[k].p.clone().addScaledVector(L,C-1.3);z.x+=L.z*1.76,z.z-=L.x*1.76,e(z,z.clone().add(q(0,1.54,0)),.094,5913898),i(z.x,S+1.6,z.z,.27,.34,.27,16758606),t(z.x,S+1.97,z.z,.6,.12,.6,3688266)}if(k==="falls"){for(let L of[-1,1]){let z=_+L*6.5;e(q(z,-11,b),q(z,5.2,b),2.18,4547164,2.63);for(let V=0;V<7;V++)i(z+a()*3-1.5,-3,b-a()*3,2,7.96,2.71,l(w))}o("\u7011\u5D16"),h(_,6,b+C,6.5,17.7),h(_+5.2,5.98,b+C-1.02,1.9,17.6);for(let L=0;L<12;L++)r(_,S+.014+L*.005,b+1.2*L,3.4+a()*.72,6534574,20)}if(k==="lotusLake"||k==="steps"){r(_,S+.09,b,1.14,5342580,14);for(let L=0;L<12;L++){let z=L*E/12;i(_+.78*Math.cos(z),S+.21,b+.78*Math.sin(z),.32,.23,.28,L%2?16767157:16750452,z)}r(_,S+.18,b,.47,15972688,14),o("\u5F39\u83B2")}if((k==="temple"||k==="mirror")&&f(_,S,b,1),k==="temple"||k==="east"){let L=k==="temple"?3:2;for(let z of[-1,1])for(let V of[-1,1])Xs(_+z*3.9,b-6.8+V*3.9,.15,S,S+3.42);for(let z=0;z<L;z++){let V=4.65-z*.89;x(_,S+3.48*z,b-6.8,V-.75,3.52),p(_,S+3.48*z+3.42,b-6.8,V,1.88)}o(N+"\u697C")}else if(k==="town"){for(let L of[-1,1])for(let z=-1;z<=1;z++)M(_+z*6,S,b+(L>0?9:-7.5),1.03+a()*.24),o("\u6C34\u5DF7\u6C11\u5C45");for(let L=-5;L<=5;L++){t(_+L*1.75,S+.04,b,1.67,.08,3.85,14733228);for(let z of[-1,1])y(_+L*1.75,S+3.5,b+3.05*z,.81)}for(let L of[-1,1])e(q(_-9,S+3.5,b+3.05*L),q(_+9,S+3.5,b+3.05*L),.04,7943201)}else if(k==="bamboo")for(let L=0;L<105;L++){let z=a()*E,V=7.1+a()*(C-7.6),H=V*Math.cos(z),et=V*Math.sin(z);if(et>2&&Math.abs(H)<8||!I(H,et,.25))continue;let ft=q(_+H,S,b+et),_t=4+a()*9,Pt=ft.clone().add(q(a()*1.1-.55,_t,a()-.5));Xs(ft.x,ft.z,.099,S,Pt.y,[{...ft,r:.099},{...Pt,r:.067}]),e(ft,Pt,.099,l(v),.067);for(let vt=1;vt<8;vt++){let Lt=ft.clone().lerp(Pt,vt/8);t(Lt.x,Lt.y,Lt.z,.23,.063,.23,9874021),vt>3&&i(Lt.x+.42*Math.cos(L+vt),Lt.y,Lt.z,.76,.135,.27,l(v),L+vt)}}else if(k==="star"||k==="steps"){let L=q(_,S+4.8,b);i(_,S+4.8,b,.78,.78,.78,16364362),g(L,6.5,16765812,.94),o("\u661F\u6838");for(let z=0;z<3;z++){let V=et=>q((3+z*.52)*Math.cos(et*E/42),0,(3+z*.52)*Math.sin(et*E/42));for(let et=0;et<42;et++)if(e(V(et),V(et+1),.072,z===1?4086889:14459982),et%6===0){let ft=V(et);i(ft.x,0,ft.z,.17,.17,.17,15912041)}let H=o("\u661F\u8F68");H.position.copy(L),H.userData.dynamic=!0,m.push(et=>H.rotation.set(.53+z,et*(.31+z*.06),z*.46))}}else(k==="ferry"||k==="elbow"||k==="bend")&&(x(_,S,b,2,3.1),p(_,S+3.1,b,2.75,1.5),o("\u6B47\u811A\u4EAD"));o(N+"\u666F");for(let L=0;L<48;L++){let z=L*E/48,V=(.58+a()*.36)*C,H=Math.cos(z)*V,et=Math.sin(z)*V,ft=_+H,_t=b+et;if(!I(H,et,.82)||et>0&&Math.abs(H)<C*.7&&!G)continue;let Pt=.55+a()*.84;if(G){if(r(ft,S+.028+L*.001,_t,.9*Pt,4490599,11),Pt>.85){let vt=ft+.68*Pt,Lt=_t-.08;i(vt,S+.083+L*.001,Lt,.084,.068,.09,10411217),i(vt-.033,S+.132+L*.001,Lt+.03,.031,.026,.032,16449532)}for(let vt=0;vt<6;vt++)i(ft+.29*Math.cos(vt),S+.15,_t+.29*Math.sin(vt),.32,.22,.22,vt%2?16756140:16508106,vt)}else if(k==="ruin"||k==="ridge"||k==="reef"){let vt=1.5+a()*7;i(ft,S,_t,1.31,vt,1.32,l(k==="reef"?[4691862,6469817,9826277]:w),z),k==="reef"&&L%4===0&&g(q(ft,S+vt*.72,_t),3.4,7340014)}else if(k==="teaHill")for(let vt=-2;vt<=2;vt++)i(ft+.88*vt,S+.34,_t,.66,.68,.76,l(v),z);else if(k==="reed")for(let vt=0;vt<9;vt++){let Lt=q(ft+a()-.5,S,_t+a()-.5),Ft=Lt.clone().add(q(.46,1.28+a(),0));e(Lt,Ft,.024,10131547),i(Ft.x,Ft.y,Ft.z,.14,.45,.15,16772555)}else L%3===0&&k!=="bamboo"?(c(ft,S,_t,Pt*1.54),U&&i(ft-.62,S+4.72*Pt,_t,1.36,.51,1.27,l(A))):i(ft,S,_t,.83,Pt*.52,.74,l(U?A:v),L)}(k==="maple"||k==="ferry")&&(u(_-C*.5,S,b-C*.25,k==="maple"?1.31:.46,T),k==="maple"&&u(_+5,S,b-6,.82,T)),o(N+"\u6797")}}var zn=Math.PI,Fn=zn*2,vw=q(0,1,0);function dd(n,t,e=n){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new jl(i);return s.colorSpace=sn,s}function _w(){return dd(64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#ffffffff"),t.addColorStop(.38,"#ffffff76"),t.addColorStop(1,"#ffffff00"),n.fillStyle=t,n.fillRect(0,0,64,64)})}function Mw(n){let t=new ps(1,0),e=new ps(1,1),i=new fs(1,1,1,10),s=new Nn,r=[],o=new Rn({vertexColors:!0,roughness:1,flatShading:!0,side:Pe}),a=new Te,l=q(),c=new Map,u=new Set([12338995,11090986]);function f(A){let M=new Ot(A);if(!u.has(A)){let{r:k,g:_,b:S}=M,b=.213*k+.715*_+.072*S,N=_>k&&_>S?.58:.4,U=new Ot(b*.96,b*1.015,b*1.03);M.lerp(U,1-N),b<.25&&M.lerp(new Ot(4674903),.105)}return M}let h=[],p=[];function x(A,M){h.push(A.x,A.y,A.z),c.has(M)||c.set(M,f(M));let k=c.get(M);p.push(k.r,k.g,k.b)}function y(A,M,k,_,S){for(let b of[A,M,k,A,k,_])x(b,S)}function g(A,M,k,_,S){a.position.copy(M),a.scale.copy(k),a.rotation.set(0,0,0),S?.isQuaternion?a.quaternion.copy(S):S&&a.rotation.set(...S),a.updateMatrix();let b=A.attributes.position,C=A.index;for(let N=0;N<(C?C.count:b.count);N++)x(l.fromBufferAttribute(b,C?C.getX(N):N).applyMatrix4(a.matrix),_)}function m(A){if(!h.length)return;if(!h.every(Number.isFinite))throw new Error("\u65E0\u6548\u5750\u6807 "+A);let M=new Ne;M.setAttribute("position",new ve(h,3)),M.setAttribute("color",new ve(p,3)),M.computeVertexNormals();let k=new Yt(M,o);return k.name=A,n.add(k),r.push(k),h=[],p=[],k}let E=(A,M,k,_,S,b,C,N=0)=>g(s,q(A,M,k),q(_,S,b),C,[0,N,0]),v=(A,M,k,_,S,b,C,N=0,U=!1)=>g(U?e:t,q(A,M,k),q(_,S,b),C,[0,N,0]),T=(A,M,k,_,S=k)=>{let b=M.clone().sub(A),C=k===S?i:new fs(S,k,1,8);g(C,A.clone().lerp(M,.5),q(k===S?k:1,b.length(),k===S?k:1),_,new Vi().setFromUnitVectors(vw,b.normalize())),C!==i&&C.dispose()};function w(A,M,k,_,S,b=40){let C=N=>q(A+_*Math.sin(N*Fn/b),M,k+_*Math.cos(N*Fn/b));for(let N=0;N<b;N++)x(q(A,M,k),S),x(C(N),S),x(C(N+1),S)}return{face:y,chunk:m,block:E,rock:v,pole:T,disk:w,parts:r}}function ww(n){return dd(6144,(t,e,i)=>{let s=t.createLinearGradient(0,0,0,i);["#a1b2b3","#dcded5","#f7f3e7","#f5f1e5","#d4d9d2"].forEach((r,o)=>s.addColorStop([0,.29,.47,.66,1][o],r)),t.fillStyle=s,t.fillRect(0,0,e,i);for(let[r,o]of["#e1e3da","#cdd3cc","#acbab6","#849494"].entries()){for(let a=0;a<56;a++){let l=a*e/56+n()*100,c=i*(.445+.056*r)+n()*195,u=75+n()*245,f=t.createLinearGradient(0,c,0,c+350);f.addColorStop(0,o),f.addColorStop(1,"#e8eee100"),t.fillStyle=f;for(let h of[-e,0,e]){if(l+h+u<0||l+h-u>e)continue;t.beginPath(),t.moveTo(l+h-u,c+355);let p=0;for(let x=-1;x<=1.001;x+=.006)p=p*.94+(n()-.5)*8,t.lineTo(l+h+x*u,c+318*Math.pow(Math.abs(x),1.7)+p+Math.sin(x*16)*13);t.lineTo(l+h+u,c+355),t.fill()}}for(let a=0;a<160;a++)t.fillStyle="rgba(250,243,218,.14)",t.beginPath(),t.ellipse(n()*e,i*(.52+.06*r)+n()*120,n()*230,n()*6,0,0,Fn),t.fill()}t.fillStyle="rgba(246,242,230,.22)",t.fillRect(0,0,e,i);for(let r=0;r<36;r++){let o=n()*e,a=i*(.36+n()*.09),l=2+n()*6;t.strokeStyle="#536362",t.lineWidth=1.5,t.beginPath(),t.moveTo(o-l,a),t.quadraticCurveTo(o-l*.5,a-1,o,a+l*.45),t.quadraticCurveTo(o+l*.4,a,o+l,a-l*.2),t.stroke()}},2048)}function fg(n){let t=37471,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=X=>X[Math.floor(e()*X.length)],{face:s,block:r,rock:o,pole:a,disk:l,chunk:c,parts:u}=Mw(n),f=2569784,h=3360841,p=13998677,x=9846056,y=7489075,g=[4808801,6583155,3492174,8884360,5267040],m=[4285526,6587236,2904134,8296031],E=[12537911,13989192,10894122,14126676,12999741,9711393],v=new Yt(new fs(110,110,230,112,1,!0),new ne({map:ww(e),side:Cn,fog:!1,depthWrite:!1}));v.renderOrder=-5,n.add(v);let T=new Yt(new Hi(4.5,48),new ne({color:15235408,fog:!1}));n.add(T);let w=new Ql(16775922,12832977,1.92),A=new tc(16775147,2.2);A.position.set(-14,26,10),n.add(w,A);let M=_w(),k=[],_=[],S=[],b=jp;function C(X,nt,ht,Z=.64){let D=new Xl(new xa({map:M,color:ht,transparent:!0,opacity:Z,depthWrite:!1,blending:ha}));return D.position.copy(X),D.scale.setScalar(nt),n.add(D),k.push(D),D}function N(X,nt,ht,Z=1){a(q(X,nt,ht),q(X,nt-.56*Z,ht),.025*Z,y),o(X,nt-.75*Z,ht,.22*Z,.32*Z,.22*Z,12338995,0,!0);for(let D of[-1,1])r(X,nt-.75*Z+D*.27*Z,ht,.29*Z,.07*Z,.27*Z,p);a(q(X,nt-Z,ht),q(X,nt-1.36*Z,ht),.034*Z,11090986),C(q(X,nt-.72*Z,ht+.09),1.17*Z,15903842,.32)}function U(X,nt,ht,Z,D){o(X,nt,ht,Z,D,Z*(.71+e()*.3),i(g),e()*6),o(X,nt+D*.67,ht,Z*.76,D*.36,Z*.65,i(m),e()*6)}function G(X,nt,ht,Z,D,P){let J=(rt,d,O)=>q(X+d*Z*Math.cos(rt*Fn/40),nt+O,ht+d*Z*Math.sin(rt*Fn/40));l(X,nt,ht,Z,P);for(let rt=0;rt<40;rt++){let d=D*(.62+e()*.35);s(J(rt,1,0),J(rt+1,1,0),J(rt+1,.97,-.34),J(rt,.97,-.34),10459771),s(J(rt,.97,-.34),J(rt+1,.97,-.34),J(rt+1,.12,-D),J(rt,.12,-D),i(g));let O=J(rt,.88,-d*.39);o(O.x,O.y,O.z,Z*(.12+e()*.1),d*.38,Z*.16,i(g),e()*6);let W=J(rt,1,0);rt%3===0&&o(W.x,nt-.12,W.z,Z*.105,.22,Z*.11,i(m))}o(X,nt-D*.52,ht,Z*.86,D*.5,Z*.87,f,0,!0)}function Y(X,nt,ht,Z){let D=new Yt(new pn(Z*2,Z*2),new ne({map:M,color:2437932,transparent:!0,opacity:.38,depthWrite:!1}));D.position.set(X,nt+.018,ht),D.rotation.x=-zn/2,n.add(D),S.push(D)}function F(X,nt,ht,Z,D){let P=q(X,nt,ht),J=(d,O,W)=>q(d,O,W).multiplyScalar(Z).add(P),rt=[P,J(-.32,2,.2),J(.38,4.1,-.1),J(.08,5.6,.2),J(-.92,7.8,0),J(-.18,9.6,0)];Xs(X,ht,Z*1.1,nt,nt+9.6*Z,rt.map((d,O)=>({...d,r:Z*(1.1-O*.18)})));for(let d=0;d<5;d++)a(rt[d],rt[d+1],Z*(1.1-d*.18),d%2?5258289:4798513,Z*(.95-d*.18));for(let d=0;d<8;d++)a(J(0,1.4,0),J(2.2*Math.sin(d*zn/4),.02,2.2*Math.cos(d*zn/4)),.57*Z,y,.12*Z);for(let d=0;d<14;d++){let O=d*2.4,W=d%3,$=d===13?.3:2.9+e()*2-W*.7,it=J(Math.cos(O)*$,7+W*1.35+e()*.9,Math.sin(O)*$*.83),tt=rt[2+W],st=tt.clone().lerp(it,.55).add(q(0,-.48*Z,0));a(tt,st,.39*Z,4929836,.25*Z),a(st,it,.26*Z,y,.08*Z);for(let at=0;at<13;at++){let bt=Z*(at<3?1.6:.42+e()*.69),kt=(e()-.5)*Z*3.6,Ct=(e()-.5)*Z*2.8;o(it.x+kt,it.y+e()*Z*.93,it.z+Ct,bt,bt*(.32+e()*.25),bt*.85,i(D),e()*6)}Z>.9&&d%3===0&&N(it.x,it.y,it.z,1.15)}Y(X,nt,ht,3.1*Z)}function K(X,nt,ht,Z){let D=q(X-.4*Z,nt+2.9*Z,ht);Xs(X,ht,.19*Z,nt,D.y,[{x:X,y:nt,z:ht,r:.19*Z},{...D,r:.065*Z}]),a(q(X,nt,ht),D,.19*Z,y,.065*Z);for(let P=0;P<5;P++){let J=D.clone().add(q(P===4?0:(P%2?-.8:.8)*Z,(P-4)*.44*Z,.32*Math.sin(P)*Z));a(q(X-.3*Z,J.y-.43*Z,ht),J,.07*Z,y);for(let rt=0;rt<6;rt++)o(J.x+(e()-.5)*Z,J.y+e()*.3*Z,J.z+(e()-.5)*Z,.68*Z,.27*Z,.65*Z,i(m),e()*6)}}G(0,-5.8,1.3,7.9,5.6,8691607);for(let[X,nt,ht]of Sa){a(q(X,-5.8,nt),q(X,0,nt),ht,4743008,ht*.84);for(let Z=0;Z<9;Z++){let D=Math.cos(Z*.7)*ht*.8,P=Math.sin(Z*.7)*ht*.8;o(X+D,-1.84,nt+P,ht*.68,1.2+e()*.65,ht*.75,i(g),Z),o(X+D,-5.2,nt+P,ht*.6,1.25+e(),ht*.72,i(g),Z)}}l(.7,-5.775,2.6,3.52,3767417),l(.7,-5.765,2.6,3.31,4693651);for(let X=0;X<25;X++){let nt=Math.cos(X*3.8)*3.5+.7,ht=Math.sin(X*3.8)*3.5+2.6;if(X%2)o(nt,-5.76,ht,.46,.16,.4,7439229,X);else{let Z=q(nt+.16,-5.5+e()*.48,ht);a(q(nt,-5.83,ht),Z,.13,8840407,.02),C(Z,1.24,6946807)}}c("\u6D1E\u6E56");for(let X=0;X<6;X++){let nt=new Yt(new ui(.96,1,42),new ne({color:14745599,transparent:!0,depthWrite:!1}));nt.position.set(X<3?.32:2.36,-5.72,X<3?3:1.42),nt.rotation.x=-zn/2,n.add(nt),_.push(ht=>{let Z=(ht*.44+X/3)%1;nt.scale.setScalar(.07+Z*1.37),nt.material.opacity=.7*(1-Z)})}let Q=new ne({color:13098198,transparent:!0,opacity:.69,side:Pe,depthWrite:!1});function I(X,nt,ht,Z,D){let P=new Yt(new pn(Z,D),Q),J=dd(128,(d,O,W)=>{let $=d.createLinearGradient(0,0,0,W);$.addColorStop(0,"white"),$.addColorStop(.63,"#adadad"),$.addColorStop(1,"black"),d.fillStyle=$,d.fillRect(0,0,O,W);for(let it=0;it<38;it++)d.fillStyle="rgba(0,0,0,.18)",d.fillRect(e()*O,0,e()*5,W)});P.material=Q.clone(),P.material.alphaMap=J,P.position.set(X,nt-D*.5,ht),n.add(P),S.push(P);for(let d=0;d<22;d++){let O=.015+e()*.047;r(X+Z*(e()-.5),nt-e()*D*.78,ht+e()*.14,O,.2+e()*1.4,O,i([11525071,14745594,8639175]))}let rt=c("\u7011\u5E03");_.push(d=>rt.position.y=-(d*2%1.3));for(let d=0;d<6;d++)C(q(X+Math.sin(d)*Z*.6,nt-D*.84+Math.cos(d)*.55,ht),1.8,13434879,.25)}I(2.9,-.6,.2,1.18,5),l(0,0,0,8.6,14275776),a(q(0,-.62,0),q(0,-.018,0),8.55,8487797);for(let X=0;X<66;X++){let nt=X*Fn/66,ht=Math.cos(nt)*8.52,Z=Math.sin(nt)*8.52;o(ht,-.48,Z,.4+e()*.5,.54+e()*.36,.58,i(g),nt),(Z<0||X%4===0)&&o(ht,-.03,Z,.53,.18,.48,i(m)),Z<-.5&&X%3===0&&U(ht*.92,.1,Z*.92,.74,.6+e()),Z<0&&X%8===0&&K(ht,.04,Z,1+e()*.32)}for(let X=0;X<105;X++){let nt=e()*Fn,ht=e()*8.15;l(Math.sin(nt)*ht,.005+X*8e-5,Math.cos(nt)*ht,.025+e()*.43,i([13091999,15524546,13683624]),7)}for(let X=0;X<25;X++){let nt=X*Fn/25,ht=3*Math.cos(nt),Z=3*Math.sin(nt)+2;r(ht,.028,Z,.55,.045,.34,15787722,-nt-zn/2)}c("\u5EAD\u9662"),F(1.35,0,-4.55,1,E),c("\u53E4\u6811"),G(-14,4,-3,3.1,5.4,10660731),F(-14.7,4,-4.1,.54,m),N(-13,6.5,-3);for(let X=0;X<7;X++)U(-15+e()*2,4,-5+e(),.68,1.5);c("\u677E\u98CE\u53F0"),a(q(13.5,2.12,-3),q(13.5,5.98,-3),3.25,5663846,3.84),l(13.5,6,-3,3.85,12961946),l(13.5,2.1,-3,3.25,12892822);for(let X=0;X<30;X++){let nt=X*Fn/30,ht=13.5+Math.sin(nt)*3.56,Z=-3+Math.cos(nt)*3.56;o(ht,4,Z,.69,1.5+e()*.64,.64,i(g),nt),o(ht,5.72,Z,.55,.36,.65,i(m),nt)}K(15.8,6,-4.4,1.5),c("\u6708\u5C9B"),I(15.1,5.92,.52,1.1,15);function L(X,nt,ht,Z){let D=J=>q(X+Math.cos(J)*1.56,nt+Z*(1.46+Math.sin(J)*1.56),ht);for(let J=0;J<44;J++){let rt=D(Fn*J/44),d=D(Fn*(J+1)/44);a(rt,d,.145,f),a(rt.add(q(0,0,.12)),d.add(q(0,0,.12)),.043,16369516)}for(let J of[-1,1])r(X+J*1.3,nt+Z*.22,ht,.58,.48,.67,y);let P=C(q(X,nt+Z*1.5,ht),4,9292225,.56);_.push(J=>P.material.opacity=.4+.2*Math.cos(J*2))}L(13.5,6,-3,1),L(13.5,2.1,-3,-1);for(let X of[1,-1]){let nt=X>0?6:2.1;for(let ht=0;ht<26;ht++){let Z=ht*Fn/26,D=q(13.5+Math.cos(Z)*2.8,nt+X*.028,-3+Math.sin(Z)*2.8);if(r(D.x,D.y,D.z,.49,.041,.24,15124372,-Z-zn/2),ht%4===0){let P=D.clone().add(q(0,X*.5,0));a(D,P,.07,y),o(P.x,P.y,P.z,.15,.18,.15,16760928),C(P,.86,16757850)}}}c("\u6708\u95E8");function z(X,nt,ht,Z,D,P=1){let J=(rt,d,O)=>{let W=[1,d,-1,-d][O],$=[d,-1,-d,1][O];return q(X+W*Z*rt,nt+P*(D*Math.abs(1-rt)**1.8+.49*rt**3*Math.abs(d)**3),ht+$*Z*rt)};for(let rt=0;rt<4;rt++){for(let $=0;$<14;$++){let it=$/7-1,tt=($+1)/7-1;for(let bt=0;bt<4;bt++){let kt=bt/4,Ct=(bt+1)/4;s(J(kt,it,rt),J(kt,tt,rt),J(Ct,tt,rt),J(Ct,it,rt),$%2?h:f),bt>0&&a(J(kt,it,rt),J(Ct,it,rt),.024,5795953)}let st=J(1,it,rt),at=J(1,tt,rt);a(st,at,.09,f),a(st.add(q(0,-.078*P,0)),at.add(q(0,-.078*P,0)),.034,p)}let d=J(.05,-1,rt),O=J(.65,-1,rt),W=J(1.08,-1,rt);a(d,O,.087,f),a(O,W,.087,f)}a(q(X,nt,ht),q(X,nt+P*(D+.65),ht),.13,5981488,.045),o(X,nt+P*(D+.4),ht,.19,.22,.19,p)}function V(X,nt,ht,Z,D,P=1){for(let J of[-1,1])for(let rt of[-1,1]){let d=X+J*Z,O=ht+rt*Z;r(d,nt+P*D*.5,O,.21,D,.21,x),r(d,nt+P*.17,O,.38,.34,.38,6446160),r(d,nt+P*(D-.27),O,.48,.17,.48,p),P>0&&rt>0&&N(d,nt+D-.2,O+.32,.84)}for(let J of[-1,1]){r(X,nt+P*(D-.12),ht+J*Z,2*Z+.92,.23,.26,x),r(X+J*Z,nt+P*(D-.12),ht,.26,.23,2*Z+.92,x);for(let rt=-3;rt<=3;rt++)r(X+Z*rt/3.3,nt+P*(D-.43),ht+J*Z,.05,.38,.07,p)}}for(let X=0;X<3;X++){let ht=X*3.4,Z=-2.5,D=1.94-X*.15;X>0&&(l(-5,ht,Z,X===1?2.7:2.5,12617300),a(q(-5,ht-.19,Z),q(-5,ht-.01,Z),X===1?2.7:2.5,y)),V(-5,ht,Z,D,2.76);for(let J=-8;J<=8;J++)r(-5+J*D/8,ht+1.24,Z-D,.06,2.5,.1,y);r(-5,ht+1.3,Z-D-.06,D*2,2.6,.08,15705944);for(let J=-4;J<=4;J++)Sr(-5+J*D/4,Z-D,.22,ht,ht+2.6);let P=D+.91;if(X===2)z(-5,ht+2.76,Z,P,1.56);else for(let J=0;J<4;J++){let rt=(d,O)=>q(-5+Math.cos(J*zn/2)*d-Math.sin(J*zn/2)*O,ht+2.77+.33*(P-d)+.38*(Math.abs(O)/P)**4,Z+Math.sin(J*zn/2)*d+Math.cos(J*zn/2)*O);for(let d=-9;d<9;d++){let O=d/9,W=(d+1)/9,$=rt(P,O*P),it=rt(P,W*P);s($,it,rt(D,D*W),rt(D,D*O),d%2?h:f),a($,it,.055,p),a($,rt(D,D*O),.032,5795953)}}c("\u697C"+X)}Y(-5,0,-2.5,4.5),V(13.5,2.1,-4.35,1.25,2.46,-1),z(13.5,-.36,-4.35,1.89,1.15,-1),c("\u5012\u9601");for(let[X,nt,ht,Z]of[[4,4,-3,2.35],[-11.5,-2.6,6,1.28]]){a(q(X,nt-.32,ht),q(X,nt-.015,ht),Z*.94,y,Z),l(X,nt,ht,Z,12554333);for(let D=0;D<18;D++){let P=D*Fn/18;a(q(X,nt+.007,ht),q(X+Z*Math.cos(P),nt+.007,ht+Z*Math.sin(P)),.014,y)}}a(q(1.2,1,-4),q(4,3.8,-3),.44,y,.31),a(q(-11.5,-2.85,6),q(-6.25,-5.9,4.4),.26,y),c("\u6728\u53F0");for(let{a:X,b:nt,w:ht,len:Z,ux:D,uz:P,id:J,from:rt,to:d}of gs){let $=function(tt,st,at){return X.clone().lerp(nt,tt).add(q(-P*st*ht*.49,at,D*st*ht*.49))};if(Mn.has(rt.id)||Mn.has(d.id)){let tt=q(-P*1.5,0,D*1.5),st=Math.min(X.y,nt.y)<-12,at=st?9483692:Math.max(X.y,nt.y)>12?10397590:13213300,bt=Math.ceil(Z/2);for(let Ct=0;Ct<bt;Ct++){let Tt=X.clone().lerp(nt,Ct/bt),Et=X.clone().lerp(nt,(Ct+1)/bt);if(s(Tt.clone().add(tt),Tt.clone().sub(tt),Et.clone().sub(tt),Et.clone().add(tt),Ct%3?at:11181703),Ct%4===0){let Ut=Tt.addScaledVector(tt,Ct%8?1:-1);a(Ut.clone().add(q(0,-.3,0)),Ut.clone().add(q(0,1,0)),.085,y),o(Ut.x,Ut.y+1,Ut.z,.18,.24,.18,st?8579550:p)}}let kt=c("\u957F\u9053"+J);kt.userData.outer=!0;continue}let O=Math.ceil(Z/(ht===3?.44:.27)),W=-Math.atan2(P,D);for(let tt=0;tt<O;tt++){let st=$((tt+.5)/O,0,-.073);r(st.x,st.y-.05,st.z,Z/O+.007,.24,ht,i([12486229,11566154,12750173,11763799]),W)}for(let tt of[-1,1]){let st=Math.ceil(Z/(ht===3?2.5:1.55));a($(0,tt,-.15),$(1,tt,-.15),.092,y);for(let at=0;at<=st;at++){let bt=$(at/st,tt,.63);a($(at/st,tt,-.19),bt,.07,x),o(bt.x,bt.y,bt.z,.095,.1,.095,p),at<st&&(a($(at/st,tt,.48),$((at+1)/st,tt,.48),.048,y),a($(at/st,tt,.22),$((at+1)/st,tt,.22),.023,y))}}let it=c("\u6865"+J);it.userData.outer=ht===3}a(q(-2.75,.01,2),q(-2.75,.62,2),.27,6639939,.37),a(q(-2.75,.62,2),q(-2.75,.75,2),.84,y);for(let X=0;X<4;X++){let nt=Math.cos(X*zn/2),ht=Math.sin(X*zn/2);a(q(-2.75+nt*.45,.75,2+ht*.45),q(-2.75+nt*.45,.89,2+ht*.45),.085,16446430,.12),a(q(-2.75+nt*1.35,0,2+ht*1.35),q(-2.75+nt*1.35,.34,2+ht*1.35),.3,9932147)}o(-2.75,.92,2,.25,.19,.25,4879465,0,!0),Sr(-2.75,2,.58,0,.74),Y(-2.75,.02,2,1.6);for(let X=0;X<7;X++)l(-.7+Math.sin(X*.64),.024,6.8-X*1.42,.42,11971729,9);for(let[X,nt]of[[-6,4.4],[6,4.6],[-2.5,-4],[6.9,-2.5]])r(X,.62,nt,.17,1.24,.17,y),r(X,1.18,nt,.42,.54,.42,16755533),r(X,1.54,nt,.65,.15,.65,f),o(X,1.72,nt,.16,.19,.16,p),C(q(X,1.25,nt+.25),1.77,16752692);for(let X=0;X<220;X++){let nt=e()*Fn,ht=6.65+e()*1.8,Z=ht*Math.cos(nt),D=ht*Math.sin(nt),P=q(Z,.019,D),J=e()*.42+.07;s(P,q(Z+.09,.02,D),q(Z+.16,J,D+.08),q(Z+.15,J,D+.08),i(m)),X%3===0&&o(Z+.15,J,D+.08,.079,.08,.075,i([16768685,15685922,16182736]))}c("\u8336\u5EA7");let{x:H,z:et}=wa;l(H,.036,et,1.13,4619377,24),l(H,.043,et,.94,7907450,24);for(let X=0;X<12;X++){let nt=X*Fn/12;a(q(H,.05,et),q(H+Math.cos(nt),.054,et+Math.sin(nt)),.018,13489557),o(H+Math.cos(nt)*.89,.085,et+Math.sin(nt)*.89,.27,.13,.14,X%2?16758689:16286038,nt)}l(H,.061,et,.23,p,12),c("\u5F39\u83B2");for(let[X,nt,ht,Z]of[[4,0,-3,3.2],[-5,3.4,-2.5,2.4],[-5,6.8,-2.5,2.4],[-6,0,4.4,1],[6,0,4.6,1],[15.2,6,-4,2],[2,-5.8,-3,4],[-3,-5.8,-3,3]])Y(X,nt,ht,Z);for(let[X,nt]of[[-6,4.4],[6,4.6],[-2.5,-4]]){let ht=function(D,P){let J=new Yt(new pn(4.5,4.5),new ne({map:M,color:16748569,blending:ha,transparent:!0,depthWrite:!1}));return J.rotation.x=-zn/2,J.position.set(D,.069,P),n.add(J),J}(X,nt);_.push(D=>ht.material.opacity=(Ft?.78:.25)+.058*Math.sin(D*4+X))}let ft=u.length;dg({block:r,pole:a,rock:o,face:s,disk:l,chunk:c,rand:e,pick:i,pine:K,tree:F,arch:L,falls:I,roof:z,pavilion:V,lantern:N,glow:C,moving:_}),ug({block:r,pole:a,rock:o,face:s,disk:l,chunk:c,rand:e,pine:K,tree:F,roof:z,pavilion:V,lantern:N,glow:C,moving:_});for(let{a:X,b:nt,ux:ht,uz:Z,w:D,len:P,deck:J}of gi){let rt=(W,$,it=0)=>q(X.x+ht*W-Z*$,X.y+(nt.y-X.y)*Math.max(0,W/P)+it,X.z+Z*W+ht*$),d=D/2,O=Math.ceil(P/.52);for(let W=-1;W<O;W++){let $=W<0?-.65:W*P/O,it=(W+1)*P/O;s(rt($,d,.025),rt(it,d,.025),rt(it,-d,.025),rt($,-d,.025),W%2?12946517:14263918),W>=0&&a(rt($,-d,.025),rt($,d,.025),.025,y)}for(let W of[-1,1]){let $=W*d;a(rt(0,$,-.08),rt(P,$,-.08),.14,y);let it=Math.ceil(P/3);for(let at=0;at<=it;at++){let bt=at*P/it;a(rt(bt,$,-.42),rt(bt,$,.58),.09,y),at<it&&a(rt(bt,$,.5),rt((at+1)*P/it,$,.5),.047,p)}let tt=rt(P,$,2.75),st=rt(P,$-W*.54,2.75);a(rt(P,$,-1.7),tt,.11,x),a(rt(P,$+W*.18,2.75),st,.08,y),N(st.x,st.y,st.z,1.46)}c(J.name+"\u706F\u6E21")}for(let X of u.slice(ft))X.userData.outer=!0;for(let X=0;X<24;X++){let nt=(e()>.5?1:-1)*(98+e()*26),ht=e()*23-8,Z=e()*123-64,D=.25+e()*1.45;o(nt,ht,Z,D,1.75*D,D,i(g),X),o(nt,ht+D,Z,D*.9,D*.71,D,i(m),X),X%3===0&&K(nt,ht+D,Z,D*.66)}c("\u8FDC\u5CF0");let _t=new Ne,Pt=new Float32Array(330*3);for(let X=0;X<Pt.length;X++)Pt[X]=(e()-.5)*(X%3===1?23:41);_t.setAttribute("position",new Ge(Pt,3));let vt=new Yl(_t,new va({color:16768629,size:.064,transparent:!0,opacity:.84,depthWrite:!1}));n.add(vt);let Lt=new Qt;for(let X=0;X<15;X++){let nt=.16+Math.sin((X+1)*zn/16)*.59;o(-X*.39,0,0,nt*.85,nt*.63,nt*.54,X%4===0?13525039:15976851,0,!0)}for(let X of[-1,1])s(q(-4.8,.1,0),q(-6.9,X*1.36,.22),q(-6.4,X*.42,0),q(-5.1,0,0),14047275),s(q(-2,.12,0),q(-3.5,.47,X*1.45),q(-2.8,0,X*1.17),q(-1.55,0,.18*X),14841657),o(-.62,.12,X*.26,.085,.1,.07,f);Lt.add(c("\u4E91\u9CA4")),n.add(Lt);let Ft=!1;function ct(X,nt){Ft=X==="night";let ht=X==="line";n.background=new Ot(Ft?1582905:ht?16316655:14869977),n.fog=new Wl(Ft?2176336:ht?15987691:15790054,.004+nt*.011),v.material.color.set(Ft?3162981:ht?16776184:16777215),T.material.color.set(Ft?16773052:12473920),w.intensity=Ft?1.42:1.92,A.intensity=Ft?1.45:2.2,w.color.set(Ft?9021918:16775922),A.color.set(Ft?10536447:16775147)}function le(X,nt,ht,Z,D,P){let J=Math.max(1,P/53);v.scale.setScalar(J*1.85),T.scale.setScalar(J*1.83),v.position.copy(nt.position),T.position.copy(nt.position).add(q(-43,-1,-83).multiplyScalar(J*1.83)),T.quaternion.copy(nt.quaternion),vt.rotation.y=X*.025,vt.position.y=Math.sin(X*.32)*.62,Lt.position.set(Math.sin(X*.083+.85)*25,11.6+Math.sin(X*.51)*1.64,-15+Math.cos(X*.083+.85)*6),Lt.rotation.set(0,X*.083+.85,Math.cos(X*.51)*.17),_.forEach(rt=>rt(X));for(let rt of[...S,...k,vt,Lt])rt.visible=(rt===Lt||rt===vt||rt.position.distanceToSquared(D)<(Z?38:58)**2)&&(!ht||rt.position.y<ht)&&(!Z||!rt.isSprite||Ft||rt.position.y<0)}let Dt=u.filter(X=>X.parent===n);for(let X of Dt)X.geometry.computeBoundingBox(),X.geometry.computeBoundingSphere();return{parts:Dt,palette:ct,update:le,spots:b,lampMap:M}}var pt=n=>document.querySelector(n),qn=pt("#space"),Ki=pt("#scene-canvas"),cn=new ec,Ho=new Jt,pg=new Gn(q(0,-1,0),0),jt=new Set,tr=new Map,nr=new Jt,gt={target:q(),center:q(),yaw:0,angle:.29,dist:43,r:43,sign:1},Pg=lg(),Wc=sg(),Lr=matchMedia("(prefers-reduced-motion: reduce)"),Lg={heading:"\u822A\u5411\u8DDF\u968F",free:"\u81EA\u7531\u63A2\u7D22",drag:"\u81EA\u7531\u62D6\u62FD"},Ig=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"],Wo=null,_s=null,Bo=0,fd=0,pd=q(0,0,1);function vd(n){_s!==null||ut?.host||ut?.d.gift!=="\u9041\u5F71"||(_s=n,ir())}function sr(n=!1){_s=null,ut?.shading&&(Hu(ut,n),n&&fi())}var _d=new Jt;function Td(n){n&&_d.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),cn.setFromCamera(Le.locked()?Ho.set(0,0):_d,Se);let t=Xu(cn.ray,ut,He);return lm(ut,cn.ray,St.blobs,He,t?t.distance+.45:1/0)}function md(n){let t=Td(n);if(!cm(ut,t,St.burst)){Ht("\u70B9\u4EAE\u7D2B\u73AF\u7684\u6811\u5E72\u3001\u5899\u9762\u3001\u77F3\u67F1\u6216\u4F19\u4F34",1400);return}qc(),Ht("\u5F71\u8DC3 \xB7 "+t.name,900)}var ae=null,Md=10,Ed=()=>ae?Math.max(0,(ae.until-performance.now())/1e3):0;function zi(){if(!ae||ae.active)return;let n=ae.host;n.pair?.pair===n&&St.release(n.pair),St.stop(n),n.mode="player",n.task="\u9644\u5F71",n.cool=0;let t=ce(n.p,n.sign,.12);n.floor=!!t&&Math.abs(t.y-n.p.y)<.15,n.floor&&(n.p.y=t.y,n.sign>0&&(n.safe=n.p.clone())),ae.active=!0}function qo(n=!1){if(!ae)return;let{shadow:t,host:e,active:i}=ae;if(ae=null,er(!0),Vc(!0),ws=Wo=_s=null,jt.delete("q"),jt.delete(" "),i){if(St.water.reset(),St.metal.reset(),St.seal.clearMark(),St.wind.endLoan(e),!ce(e.p,e.sign,.35)){let s=e.sign<0?Gt.under.p:e.safe||Gt.tea.p;e.p.copy(s)}St.release(e),e.cool=0,e.visitPoint=e.local&&e.p.distanceTo(e.local.center)>e.local.r?e.p.clone():null}e.root.visible=!0,t.p.copy(e.p),t.sign=e.sign,ut=de=t,n||sr(),bn()}function Oc(){if(ae&&qo(!0),ut?.d.gift!=="\u9041\u5F71")return;if(ut.host){sr(!0),Ht("\u8DC3\u51FA\u5F71\u5B50",900);return}let n=Td()?.host;if(!hm(ut,St.blobs,n)){Ht("\u7784\u51C6\u4E00\u53EA\u56E2\u5B50\uFF0C\u6216\u9760\u8FD1\u4F19\u4F34\u518D\u6309 R",1800);return}let t=ut.host;ae={shadow:ut,host:t,active:!1,until:performance.now()+Md*1e3},_s=null,jt.delete("q"),ut=de=t,bn(),qc(),Xc();let e=tn()?" \xB7 G \u5524\u6F6E":en()?" \xB7 G \u9F99\u5377\u98CE":si()?" \xB7 G \u63A5\u4F19\u4F34":es()?" \xB7 G \u56DE\u58A8":"";Ht("\u501F\u7528"+t.d.gift+" "+Md+" \u79D2 \xB7 Q "+Cr[t.d.gift]+e+" \xB7 R \u8131\u79BB",3200)}function Sw(){if(ae){if(!ae.shadow.host||!St.blobs.includes(ae.host)){qo();return}Ed()||(qo(!0),Ht("\u501F\u7528\u7ED3\u675F\uFF0C\u7EE7\u7EED\u9644\u5F71 \xB7 R \u6216\u7A7A\u683C\u8DC3\u51FA",2e3))}}function bw(){let n=ut,t=pt("#shadow-focus");t.hidden=!n?.shading||!!n.host||!Le.locked();let e=n?.shading&&!n.host?Td():ae?.host||n?.host;t.classList.toggle("on",!!e),St.highlight(e,n?.sign,!!(ae||n?.host))}var je="heading",Le,Dr=!1,Ir=0,Xo=0,Qe=!1,Ad=0,Wa=()=>Ig.some(n=>jt.has(n)),mg=()=>ut&&!(Xn&&Qe)&&!$o&&qn.classList.contains("active")&&pt("#atlas").hidden&&pt("#blob-card").hidden&&pt("#worry-modal").hidden&&pt("#palette").hidden&&!jt.has("alt")&&(je==="free"||je==="heading"&&(Wa()||Zt?.pointerId===null||Vn?.id==="q"));function za(n,t){Zt?.active&&(n/=Zt.zoom,t/=Zt.zoom),Dr?(Ir-=n,Xo=Wt(Xo+t,-1.4-gt.angle,1.42-gt.angle)):(gt.yaw-=n,Qe||(gt.angle=Wt(gt.angle+t,-1.46,1.48)),Ad=ni+4)}function rr(n){Qe=n,pt("#overhead").setAttribute("aria-pressed",String(n)),pt("#overhead").textContent=n?"\u8FD8\u539F":"\u4FEF\u89C6"}function kg(){rr(!1),Ti=!Ti,bn()}function gg(){Bn(),je={heading:"free",free:"drag",drag:"heading"}[je],Go("steering",je),bn(),Ht({heading:"\u822A\u5411\u8DDF\u968F \xB7 W \u524D\u8FDB\uFF0CA / D \u8F6C\u5F2F\uFF0CS \u6389\u5934\uFF0C\u53F3\u952E\u56DE\u671B",free:"\u81EA\u7531\u63A2\u7D22 \xB7 \u79FB\u52A8\u9F20\u6807\u73AF\u89C6\uFF0CAlt \u4E34\u65F6\u91CA\u653E\uFF0CEsc \u89E3\u9501",drag:"\u81EA\u7531\u62D6\u62FD \xB7 WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u73AF\u89C6"}[je]),je==="free"&&Le.lock()}var Dg={all:["\u5168\u666F","\u6816\u58A8\u6D1E\u5929",[1,1,0],44,.265,.115,0],top:["\u6811\u53F0","\u6811\u4E0A\u8336\u53F0",[2,4,-3],16,.3,-.52,0],yard:["\u5EAD\u9662","\u6816\u58A8\u5EAD",[0,.55,2],15,.39,.21,0],lake:["\u6D1E\u6E56","\u4F0F\u6CC9\u6D1E",[0,-5.2,2],16,.32,.05,-.7],isle:["\u6D6E\u5C9B","\u6708\u95E8\u6D6E\u5C9B",[13.5,4.5,-3],19,.07,.34,0],below:["\u5012\u60AC","\u5012\u60AC\u5EAD",[13.5,1.25,-3],11,-.46,-.14,0]},Tw={all:"M2 8l10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",top:"M12 22V10 M8 14H4L12 2l8 12h-4l5 4H3l5-4",yard:"M2 11l10-8 10 8H2M5 11v9h14v-9M10 20v-6h4v6",lake:"M2 8q2 3 5 0t5 0 5 0 5 0M2 13q2 3 5 0t5 0 5 0 5 0M2 18q2 3 5 0t5 0 5 0 5 0",isle:"M2 15l7-11 5 8 3-5 5 8H2M4 19h14M10 22h4",below:"M3 4h18M5 8l7 13 7-13zM10 8l2 5 2-5",watch:"M2 12Q12 -2 22 12Q12 26 2 12M16 12a4 4 0 1 0-8 0a4 4 0 0 0 8 0",toy:"M22 12a10 10 0 1 0-20 0a10 10 0 1 0 20 0M5 5q4 13 14 14M5 19Q6 8 19 5",play:"M5 19q-4-2-3-7C4 2 19 2 22 12q1 8-10 8z M9 11v3M15 11v3",gold:"M4 20L9 6l7-4 4 6-3 8L4 20l10-10 M5 5l1-3M2 7l3 1M18 20l3-2",clean:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",jump:"M12 21V3M5 10l7-7 7 7",exit:"M11 4H4v16h7M9 12h13l-5-5M22 12l-5 5"},Ug=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+Tw[n]+'"/></svg>',ze,Se,Ur,ii,St,wd=!1,de=null,ut=null,Ti=!1,bi=!1,He=0,ni=0,Vo=0,Ng=0,xg="",Qi="all",Wn=null,Na=0,yg=0,Fa=1,Sn,vg=!1,_g=0,$o="",kr="",Ba=null,Va,Oa,Og,Fc,Cd,Sd,zg,Xn=!1,Mg=n=>n.d.name&&(n.d.named||!/^墨[一二三四五六七八九十]+$/.test(n.d.name))?n.d.name:n.d.gift+"\u56E2\u5B50";function Ht(n,t=3300){let e=pt("#space-hint");e.textContent=n,e.style.opacity=1,clearTimeout(yg),yg=setTimeout(()=>e.style.opacity=0,t)}function Go(n,t){te(e=>e.settings[n]=t,{silent:!0})}function Ms(n,t=!1){Nr(),Qi=n;let[,e,i,s,r,o,a]=Dg[n];gt.target.set(...i),gt.angle=r,gt.yaw=o,gt.dist=s*Math.max(1,(n==="all"?1.29:.8)/Se.aspect),He=a,t&&(gt.center.copy(gt.target),gt.r=gt.dist),pt("#place").textContent=e,document.querySelectorAll("#layers button").forEach(l=>l.classList.toggle("on",l.dataset.at===n)),n==="lake"&&Ht("\u5DF2\u5256\u5F00\u4E0A\u5C42\uFF0C\u53EF\u4EE5\u6CBF\u5916\u4FA7\u6808\u9053\u8D70\u56DE\u5EAD\u9662"),(n==="isle"||n==="below")&&Ht("\u5316\u8EAB\u540E\u9760\u8FD1\u6708\u95E8\uFF0C\u6309 E \u7A7F\u5230\u5C9B\u7684\u53E6\u4E00\u9762")}function Bn(n=!1){n!==!0&&qo(),sr(),er(!0),Vc(!0),ws=null,Le?.unlock(),Wc.clear(),Dr=!1,Ir=Xo=0,Wo=null,ut&&(ut.chainWater=!1),jt.clear(),nr.set(0,0),pt("#joy-knob").style.transform="",Wn?.held&&St.release(Wn.b),tr.clear(),Wn=null,Na=0}function Rd(){pt("#journal").close(),Bn(),Vo=0,In(),pt("#atlas").hidden=!0,pt("#blob-card").hidden=!0}function Nr(){qo(),St.metal.reset(),ut&&(St.release(ut),ut.root.visible=!0),Bn(),Xn=!1,rr(!1),bi=!1,ut=de=null,Ti=!1,He=0,gt.sign=1,pt("#blob-card").hidden=!0,qn.classList.remove("playing"),bn()}function ts(n,t=!1,e=!1){!n||n.pet||yn&&!t||(St.metal.reset(),Bn(),ut&&ut!==n&&(ut.root.visible=!0,St.release(ut)),t||(Xn=!1),rr(Xn),Ad=0,Ti=!1,de=n,ut=t?n:null,bi=e,Qi="",t&&(St.stop(n),n.cool=0,n.mode="player",n.task="\u5316\u8EAB",n.floor=!1,n.root.visible=!0),gt.dist=t?5.6:7.4,gt.angle=t?.28:.42,gt.sign=n.sign,gt.yaw=t?n.facing+Math.PI:0,qn.classList.toggle("playing",t),pt("#blob-card").hidden=!0,document.querySelectorAll("#layers button").forEach(i=>i.classList.remove("on")),t&&(je==="free"&&Le.lock(),Ht(matchMedia("(pointer:coarse)").matches?"\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u4FA7\u5207\u6362\u955C\u5934":je==="heading"?"W \u524D\u8FDB \xB7 A/D \u8F6C\u5F2F \xB7 S \u6389\u5934 \xB7 Tab \u5207\u6362\u955C\u5934":"WASD \u79FB\u52A8 \xB7 Tab \u5207\u6362\u955C\u5934 \xB7 V \u89C6\u89D2")),bn())}function gd(n=1){let t=St.blobs.filter(i=>!i.pet&&(i===de||i.p.distanceTo(gt.target)<22)),e=t.indexOf(de);ts(t[(e+n+t.length)%t.length],!!ut)}function Fg(){let n=St.blobs.filter(i=>!i.pet&&i!==de&&!i.distant&&i.p.distanceTo(gt.target)<15&&(i.mode==="pair"||i.cast>0||i.task==="\u8FFD\u7EE3\u7403")),t=St.blobs.filter(i=>!i.pet&&!i.distant&&i.p.distanceTo(gt.target)<15),e=n.length?n:t.length?t:St.blobs.filter(i=>!i.pet&&!i.distant);ts(e[Math.floor(Math.random()*e.length)],!1,!0),Ng=ni+9}function Bc(){if(ut){let e=ae?.shadow||ut;Nr(),ts(e);return}let n=Qi==="below"?-1:1,t=St.blobs.filter(e=>!e.pet&&e.sign===n).sort((e,i)=>e.p.distanceToSquared(gt.target)-i.p.distanceToSquared(gt.target))[0];ts(de||t||St.blobs[0],!0)}function or(){return q(-Math.sin(gt.yaw)*gt.sign,0,-Math.cos(gt.yaw))}var si=()=>ut?.d.gift==="\u5FA1\u91D1",tn=()=>ut?.d.gift==="\u5FA1\u6C34",en=()=>ut?.d.gift==="\u5FA1\u98CE",es=()=>ut?.d.gift==="\u7F29\u5730";function qc(){gt.sign=ut.sign,gt.center.copy(ut.p),gt.center.y+=ut.sign*.64,gt.target.copy(gt.center),pi(),Lr.matches||pt("#space-vignette").animate([{backgroundColor:"#172427e0"},{backgroundColor:"#17242700"}],{duration:330,easing:"ease-out"})}function wg(){if(!(!es()||Zt)){if(!St.seal.back(ut)){Ht("\u8FDC\u8DDD\u77AC\u79FB\u540E\uFF0C\u58A8\u5370\u4F1A\u4FDD\u7559 8 \u79D2",1600);return}qc(),Ht("\u56DE\u5230\u4E86\u58A8\u5370\u5904",1300)}}function Ga(n){Zt&&(Zt.zoom=Wt(Zt.zoom*n,1,12))}var Vn=null;function zc(n,t){zi(),!(!en()||Vn)&&(Vn={kind:n,id:t,start:performance.now()},n==="pull"&&pi(),t==="q"&&je==="heading"&&Le.lock())}function Vc(n=!1){let t=Vn?.kind==="push"&&performance.now()-Vn.start<220;Vn=null,St?.wind.direct(null,null),t&&!n&&en()&&ir(),Le&&je==="heading"&&!Wa()&&!Zt&&!Vn&&Le.unlock()}function bd(){if(zi(),!en())return;ws=null;let n=St.wind.flight(ut);pi(),bn(),Ht(n?"\u4E58\u98CE \xB7 \u7A7A\u683C\u5347\u9AD8\uFF0CX \u4E0B\u964D\uFF0CShift \u52A0\u901F\uFF0CF \u843D\u4E0B":"\u6536\u98CE\u843D\u5730",2100)}function Sg(){if(zi(),!en())return;let n=ut,t=or(),e=n.p.clone(),i=Wt(1.25/Math.tan(Wt(gt.angle,.14,1.15)),2,9);for(let s=i;s>=0;s-=.5){let r=e.clone().addScaledVector(t,s),o=ce(r,n.sign,1.6);if(!(!o||Math.abs(o.y-e.y)>(n.fly?50:3))&&(r.y=o.y,St.wind.summon(r,n.sign,ae?.host))){pi(),Ht(ae?"\u9F99\u5377\u98CE \xB7 \u501F\u7528\u7ED3\u675F\u65F6\u6536\u98CE":"\u9F99\u5377\u98CE \xB7 12 \u79D2 \xB7 \u6309 E \u9001\u4E00\u9897\u7EE3\u7403\u8FDB\u53BB",2500);return}}Ht("\u524D\u65B9\u6CA1\u6709\u843D\u811A\u5904\uFF0C\u79FB\u5230\u5C9B\u9762\u4E0A\u65B9\u8BD5\u8BD5")}function Ew(){if(!Vn||!en()||Vn.kind==="push"&&performance.now()-Vn.start<220)return;!St.wind.kind&&Vn.kind==="push"&&pi();let n=Qe?1.29:gt.angle,t=or().multiplyScalar(Math.cos(n)).setY(-Math.sin(n)*ut.sign);St.wind.direct(ut,Vn.kind,t)}var Zt=null,ws=null;function bg(n=null){zi(),!(!(si()||es())||Zt||St.metal.moving)&&(Zt={pointerId:n,start:performance.now(),zoom:2,target:null,active:!1},n===null&&Le.lock())}function Aw(){!Zt||Zt.active||performance.now()-Zt.start<230||(Zt.active=!0,ut.aiming=!0,Zt.overhead=Qe,rr(!1),Dr=!1,Ir=Xo=0,pt("#scope").classList.toggle("ink-eye",es()),pt("#zoom-tools").hidden=!1,pt("#scope").hidden=!1,qn.classList.add("aiming"),Ht(Zt.pointerId===null?"\u6EDA\u8F6E\u53D8\u7126 \xB7 \u6731\u5370\u4EAE\u8D77\u53EF\u843D\u811A \xB7 \u677E\u5F00\u8DC3\u8FDB \xB7 \u53F3\u952E\u53D6\u6D88":"\u6ED1\u52A8\u7784\u51C6 \xB7 \u6731\u5370\u4EAE\u8D77\u540E\u677E\u5F00\u8DC3\u8FDB",3200))}function er(n=!1){if(!Zt)return;let t=Zt;if(Zt=null,je==="heading"&&!Wa()&&Le.unlock(),!t.active){!n&&performance.now()-t.start<230&&ir();return}if(ut.aiming=!1,rr(t.overhead),Se.fov=39,Se.updateProjectionMatrix(),pt("#zoom-tools").hidden=!0,pt("#scope").hidden=!0,qn.classList.remove("aiming"),n){yn?.blink(!1),Ht("\u5DF2\u53D6\u6D88",750);return}if(!t.target){Ht("\u6CA1\u6709\u843D\u811A\u5904\uFF0C\u5BF9\u51C6\u5C9B\u9762\u6216\u6808\u9053\u518D\u8BD5\u8BD5",1800);return}if(es()){St.seal.cross(ut,t.target)&&(yn?.blink(!0),qc(),Ht(t.target.name+(St.seal.remaining?" \xB7 8 \u79D2\u5185\u6309 "+(ae?"G":"R")+" \u56DE\u58A8":" \xB7 \u51FA\u53D1\u5904\u60AC\u7A7A\uFF0C\u6CA1\u6709\u7559\u4E0B\u58A8\u5370"),2200));return}St.metal.dash(ut,t.target)&&(yn?.blink(!0),pi(),Ht("\u8E0F\u91D1\u8DC3\u8FDB \xB7 "+t.target.name,1250))}function Tg(){if(!(!ut||Zt||St.metal.moving)){if(zi(),tn()&&St.water.climb(ut)){Bs(),Ht("\u9006\u7011\u800C\u4E0A");return}if(!(ut.swim&&!ut.host)){if(ut.shading){sr(!0);return}si()?St.metal.jump(ut):ut.fly||(en()&&(ws=performance.now()),St.jump(ut)),fi()}}}function Eg(){if(zi(),!(!si()||Zt||St.metal.moving))if(St.metal.count)St.metal.unload(),an(),Ht("\u4F19\u4F34\u4EEC\u843D\u5730\u5566",1e3);else{let n=St.metal.gather(ut);n&&Ma(),Ht(n?"\u63A5\u4E0A\u4E86 "+n+" \u53EA\u56E2\u5B50 \xB7 \u518D\u6309 "+(ae?"G":"R")+" \u653E\u4E0B":"\u5230\u4F19\u4F34\u8EAB\u8FB9\u518D\u6309 "+(ae?"G":"R"),2e3)}}function xd(n){if(zi(),!si()||Zt||St.metal.moving)return;Le.locked()?cn.setFromCamera(Ho.set(0,0),Se):Hc(n);let e=St.blobs.filter(r=>!r.pet&&r!==ut&&r.root.visible&&r.sign===ut.sign).map(r=>r.ball);for(let r of St.items)r.worry||e.push(r.obj.children[0]);let i=cn.intersectObjects(e,!1).find(r=>!He||r.point.y<=He),s=i&&(i.object.userData.blob||St.items.find(r=>r.obj===i.object.parent));if(!s){Ht("\u70B9\u56E2\u5B50\u6216\u7EE3\u7403\u6258\u8D77 \xB7 "+(ae?"G":"R")+" \u4E00\u8D77\u63A5\u8D70",1300);return}s.riding?(St.metal.unload(s,Se.getWorldDirection(q())),fi(),Ht(s.obj?"\u63A5\u7403\uFF01":"\u843D\u5730\u5566",850)):St.metal.board(ut,s)?(an(2),Ht(s.obj?"\u518D\u70B9\u7EE3\u7403\u5C06\u5B83\u63B7\u51FA":"\u518D\u70B9\u4E00\u4E0B\u653E\u4E0B\uFF0C"+(ae?"G":"R")+" \u653E\u4E0B\u5168\u90E8",1600)):Ht(St.metal.count>=6?"\u5DF2\u5E26\u4E0A\u516D\u4E2A\u4F19\u4F34\u6216\u7EE3\u7403":"\u518D\u9760\u8FD1\u4E00\u4E9B",1e3)}function Ag(){if(tn()){if(zi(),ut.boat||ut.climbing){Ht("\u4E0B\u8239\u6216\u79BB\u5F00\u7011\u5E03\u540E\u518D\u5524\u6F6E");return}if(St.water.tide){Ht("\u6D6A\u6F6E\u8FD8\u5728\u524D\u884C\uFF0C\u6309 Q \u8DC3\u79BB\u6D6A\u5C16");return}if(!St.water.wave(ut,or())){Ht("\u5524\u6F6E\u9700\u8981 6 \u9897\u6C34\u73E0\uFF0C\u53BB\u6D77\u91CC\u84C4\u6C34\u5427");return}Bs(),Ht("\u4E58\u6D6A \xB7 \u6309 Q \u8DC3\u79BB\u6D6A\u5C16",1350)}}function yd(n){if(!tn())return;zi(),Le.locked()?cn.setFromCamera(Ho.set(0,0),Se):Hc(n);let t=St.blobs.filter(s=>!s.pet&&s!==ut&&s.root.visible&&s.sign===ut.sign).map(s=>s.ball);t.push(...St.water.art.shells.filter(s=>s.visible));let e=cn.intersectObjects(t,!1).find(s=>!He||s.point.y<=He),i=St.water.bubble(ut,e?.object.userData.blob);if(!i){Ht("\u70B9\u9644\u8FD1\u7684\u4F19\u4F34\u5957\u4E0A\u6C34\u6CE1\uFF0C\u518D\u70B9\u4E00\u4E0B\u6233\u7834",1400);return}i==="pop"?fi():an()}function ir(){if(!ut||Zt||St.metal.moving)return;zi();let n=ut,t=n.d.gift;if(t==="\u5FA1\u6C34"&&(n.boat||n.climbing||n.swim&&n.p.y<zt-.85)){Ht(n.boat?"\u4E0B\u8239\u540E\u5373\u53EF\u8E0F\u83B2":n.climbing?"\u6B63\u5728\u9006\u6E38":"\u6309\u7A7A\u683C\u6D6E\u5230\u6C34\u9762\uFF0C\u6309\u4F4F\u7A7F\u6D41\u53EF\u8DC3\u51FA\u6C34\u9762",1350);return}if(n.cool>0){Ht("\u8FD8\u6709 "+Math.ceil(n.cool*10)/10+" \u79D2",650);return}let e=St.cast(n,or(),!0);t==="\u5FA1\u6C34"&&e?.dry&&Ht("\u843D\u5730\u6062\u590D\u4E24\u8DF3\uFF0C\u5165\u6C34\u53EF\u591A\u84C4\u5341\u4E8C\u8DF3",1500),t==="\u7F29\u5730"&&!e.blocked&&yn?.blink(!0),t==="\u7F29\u5730"&&e.blocked&&Ht("\u524D\u9762\u6CA1\u6709\u843D\u811A\u5904\uFF0C\u6362\u4E2A\u65B9\u5411\u8BD5\u8BD5",1e3),t==="\u666E\u901A"&&Ht(e.friends?e.friends+" \u53EA\u56E2\u5B50\u7B54\u5E94\u6765\u73A9\u4E86":"\u9760\u8FD1\u540C\u4E00\u5C42\u7684\u4F19\u4F34\u518D\u8BD5\u8BD5",1800),t==="\u5FA1\u98CE"&&Ht(e.balls?"\u7EE3\u7403\u4E5F\u98DE\u8D77\u6765\u4E86\uFF01":e.friends?"\u5E26\u7740 "+e.friends+" \u53EA\u56E2\u5B50\u4E58\u98CE\u800C\u8D77":"\u9760\u8FD1\u56E2\u5B50\u6216\u7EE3\u7403\uFF0C\u4E00\u8D77\u4E58\u98CE",1500)}function Cw(n){let t=de?.p||gt.target,i=St.blobs.filter(s=>!s.pet&&s.d.gift===n&&!s.distant&&s.mode!=="held").sort((s,r)=>s.p.distanceToSquared(t)-r.p.distanceToSquared(t))[0];if(!i){Ht("\u9644\u8FD1\u8FD8\u6CA1\u627E\u5230\u8FD9\u7C7B\u56E2\u5B50");return}In(),ut!==i&&ts(i,!0),Ht(n+" \xB7 "+Ji[n],4200)}function Rw(){let n=de?.d.gift==="\u5FA1\u91D1"?de:St.blobs.filter(t=>t.d.gift==="\u5FA1\u91D1"&&t.sign===1).sort((t,e)=>t.p.distanceToSquared(gt.target)-e.p.distanceToSquared(gt.target))[0];n&&(ts(n,!0),Ht(Ji.\u5FA1\u91D1,4200))}function Bg(){if(!ut||Zt||St.metal.moving&&!ae)return;let n=ut;if(ae||n.host){Oc();return}if(!n.crossing){if(tn()&&St.water.climb(n)){Bs(),Ht("\u9006\u7011\u800C\u4E0A");return}if(n.swim){if(n.p.y<zt-.85){Ht("\u6309\u4F4F\u7A7A\u683C\u6D6E\u4E0A\u6D77\u9762\u5373\u53EF\u4E58\u821F");return}n.boat=!n.boat,Bs(),Xc();return}if(Ba){let t=ii.spots.find(e=>e.from===Ba.to);sr(),n.p.copy(t.p),n.p.z+=.82,n.sign=t.sign,gt.sign=n.sign,n.vel.set(0,0,0),n.floor=!0,n.fly=!1,n.cast=0,n.waterJumps=0,gt.center.copy(n.p),gt.yaw=0,gt.angle=.29,St.burst(n.p),Ma(),Ht(t.from==="temple"?"\u4E00\u6B65\u5230\u4E86\u4E91\u4E0A\u5929\u5BAB":t.from==="mirror"?"\u5230\u4E86\u955C\u6708\u6E7E":n.sign<0?"\u811A\u4E0B\u662F\u5C9B\u5E95\uFF0C\u5934\u9876\u662F\u4E91\u6D77":"\u56DE\u5230\u6D6E\u5C9B"),Ba=null;return}if(kr==="\u4E0A\u697C"||kr==="\u4E0B\u697C"){sr(),n.p.y+=kr==="\u4E0A\u697C"?3.4:-3.4,n.vel.set(0,0,0),n.floor=!0,St.burst(n.p),wr(),Ht("\u6309\u4F4F Shift \u518D\u6309 E \u53EF\u4EE5\u4E0B\u697C");return}if(kr==="\u8336\u4F1A"){Pd();return}Vg()}}function Pd(){let n=St.call(q(-2.75,0,2),ut,"\u559D\u8336");Ma(),Ht(n?"\u9644\u8FD1\u7684\u56E2\u5B50\u6765\u559D\u8336\u4E86":"\u9644\u8FD1\u7684\u56E2\u5B50\u90FD\u5728\u5FD9")}function Vg(){if(en()||si()&&!ut.floor){let i=ut,s=or();St.toy(i.p.clone().addScaledVector(s,1).add(q(0,.8*i.sign,0)),i.sign);let r=St.items.at(-1);r.vel.copy(s).multiplyScalar(5.5),r.vel.y=4*i.sign,r.cool=.38,fi();return}let n=de?de.p.clone():gt.target.clone();ut&&n.addScaledVector(or(),1.2),!de&&Qi==="all"&&n.copy(Gt.tea.p);let t=de?.sign||(Qi==="below"?-1:1),e=ce(n,t,1);if(!e){Ht("\u628A\u955C\u5934\u5BF9\u51C6\u4E00\u5757\u7A7A\u5730\uFF0C\u6216\u9009\u4E2D\u4E00\u53EA\u56E2\u5B50");return}n.y=e.y+1.1*t,St.toy(n,t),fi()}function Gg(){In(),Xn=!Xn,Wc.clear(),Xn&&(ut||Bc(),Le.unlock(),Ti=!1,rr(!0),gt.dist=Math.max(16,gt.dist),bn()),Ht(Xn?"\u7559\u58A8 \xB7 \u65B9\u5411\u952E\u843D\u7B14\uFF0CP \u6536\u7B14\uFF0CO \u5BFC\u51FA":"\u5DF2\u6536\u7B14\uFF0C\u753B\u8FF9\u4FDD\u7559")}function Ha(){let n=qn.classList.toggle("clean");pt("#restore-ui").hidden=!n,In(),pt("#blob-card").hidden=!0}function bn(){let n=matchMedia("(pointer:coarse)").matches||innerWidth<900;pt("#joy").hidden=pt("#touch-act").hidden=!ut||!n,pt("#sink").hidden=!ut?.fly&&!ut?.swim,pt("#rise").textContent=ut?.fly||ut?.swim?"\u5347":"\u8DF3",pt("#eye-tools").hidden=!es(),pt("#water-tools").hidden=!tn(),pt("#wind-tools").hidden=!en(),en()&&(pt("#wind-fly").textContent=ut.fly?"\u843D\u4E0B":"\u4E58\u98CE"),pt("#shadow-tools").hidden=!!ae||ut?.d.gift!=="\u9041\u5F71";for(let i of["#carry","#wind-storm","#ink-return","#tide"]){let s=pt(i);s.title=s.title.replace(/^[RG] /,ae?"G ":"R ")}pt("#gold-tools").hidden=!si(),pt("#boost").hidden=!n,pt("#steering").hidden=!ut,pt("#steering").textContent=Lg[je],pt("#focus-strip").hidden=!de,pt("#who").classList.toggle("borrowed",!!ae),pt("#population").textContent=St.family;let t=ut?[["cast","gold",Cr[ut.d.gift],ir],["interact","toy",kr||"\u7EE3\u7403",Bg],["embody-btn","exit","\u9000\u51FA",Bc],["pov","watch",Ti?"\u8DDF\u968F":"\u7B2C\u4E00\u4EBA\u79F0",kg],["clean","clean","\u51C0\u5C4F",Ha]]:[["watch","watch",bi?"\u505C\u4E0B":"\u968F\u4FBF\u770B\u770B",()=>{bi?(bi=!1,bn()):Fg()}],["toy","toy","\u7EE3\u7403",Vg],["embody-btn","play","\u5316\u8EAB",Bc],["gold","gold","\u5FA1\u91D1",Rw],["clean","clean","\u51C0\u5C4F",Ha]],e=pt("#actions");e.replaceChildren();for(let[i,s,r,o]of t){let a=document.createElement("button");a.id=i,a.innerHTML=Ug(s)+"<span>"+r+"</span>",a.onclick=o,a.classList.toggle("on",bi&&i==="watch"||!!ut?.fly&&i==="cast"),i==="cast"&&(a.title=ae&&ut.d.gift==="\u9041\u5F71"?"\u6309\u4F4F Q \u5316\u5F71\uFF0CR \u8DC3\u51FA":Ji[ut.d.gift].replace("R ",ae?"G ":"R "),en()&&(a.onpointerdown=l=>{l.button===0&&zc("push",l.pointerId)},a.onclick=l=>{l.detail||ir()}),ut.d.gift==="\u9041\u5F71"&&(a.onpointerdown=l=>{l.button===0&&vd(l.pointerId)},a.onclick=l=>{l.detail||Ht("\u6309\u4F4F\u6280\u80FD\u5316\u5F71\uFF0C\u677E\u5F00\u6062\u590D")}),ut.d.gift==="\u5FA1\u6C34"&&(a.onpointerdown=l=>{l.button===0&&(Wo=l.pointerId,ir())},a.onclick=l=>{l.detail||ir()})),e.append(a)}}function Xc(){if(!de)return;let n=de,t=ce(n.p,n.sign),e=n.sign>0&&n.p.y>=zt-.85&&t?.y<zt-.38,i=n.climbing?"\u98DE\u7011":e?"\u6D77\u9762":n.swim&&!t?.s.r?n.p.y<zt-.85?"\u6D77\u5E95":"\u6D77\u9762":t?.s.name||"\u4E91\u6D77",s=Ed();ae&&pt("#who").style.setProperty("--remaining",100*s/Md+"%");let r=ae?"\u9644\u5F71 \xB7 "+n.d.gift+" \xB7 "+Math.ceil(s)+" \u79D2":Mg(n)+" \xB7 "+(ut?n.host?"\u9644\u5F71 \xB7 "+Mg(n.host):n.fly?"\u98DE\u884C\u4E2D":n.boat?"\u884C\u821F":n.climbing?"\u9006\u7011":St.water.tide?.riding?"\u4E58\u6D6A":n.flowing?"\u7A7F\u6D41":n.swim?n.p.y<zt-.8?"\u6F5C\u6C34":tn()?"\u8E0F\u6C34":"\u6E38\u6CF3":"\u5316\u8EAB\u4E2D":n.task);if(r!==xg&&(pt("#who").textContent=r,xg=r),pt("#place").textContent!==i&&(pt("#place").textContent=i),ut){if(si()){let f=St.metal.count,h=f?"\u653E\u4E0B \xB7 "+f:"\u63A5\u4F19\u4F34";pt("#carry").textContent!==h&&(pt("#carry").textContent=h),pt("#sight").classList.toggle("on",!!Zt?.active)}if(es()){let f=pt("#ink-return"),h=Math.ceil(St.seal.remaining);f.hidden=!h||!!Zt;let p="\u56DE\u58A8 \xB7 "+h+"s";f.textContent!==p&&(f.textContent=p)}if(en()){let f=St.wind.storm,h=f?"\u65CB\u98CE "+Math.ceil(f.borrower?Math.min(s,f.life):f.life)+"s":"\u9F99\u5377\u98CE";pt("#wind-storm").textContent!==h&&(pt("#wind-storm").textContent=h),pt("#wind-pull").classList.toggle("on",St.wind.kind==="pull"),pt("#wind-fly").classList.toggle("on",n.fly)}if(n.d.gift==="\u9041\u5F71"){let f=n.host?"\u8131\u79BB":"\u9644\u5F71";pt("#attach").textContent!==f&&(pt("#attach").textContent=f),pt("#attach").classList.toggle("on",!!n.host),pt("#surge").classList.toggle("on",!!n.surge)}let l=tn()?St.water.count(n):0;if(tn()){let f=pt("#pearls"),h=pt("#tide"),p=l+" / "+Ro;f.textContent!==p&&(f.textContent=p),f.classList.toggle("filling",n.fillRate>0&&l<Ro),h.classList.toggle("ready",l>=6&&!St.water.tide),pt("#current").classList.toggle("on",!!n.flowing)}let c=pt("#cast span"),u=n.host?"\u9644\u5F71\u4E2D":n.crossing?"\u5F71\u6E21\u4E2D":n.shading?n.cling?"\u8D34\u58C1\u9041\u884C":n.glide?.kind==="rim"?"\u6CBF\u5CB8\u5BFB\u6865":n.glide?.kind==="bridge"?"\u5FAA\u6865\u75BE\u884C":"\u8D34\u5730\u9041\u884C":St.metal.moving?"\u8E0F\u91D1\u8DC3\u8FDB":en()&&St.wind.kind==="push"?"\u5439\u98CE\u4E2D":n.climbing?"\u9006\u7011\u800C\u4E0A":n.waterJumps>=Ro+2||n.waterJumps>=2&&!l?"\u843D\u5730\u518D\u8DF3":n.cool>0?(Math.ceil(n.cool*10)/10).toFixed(1)+" \u79D2":n.waterJumps>=2?"\u8E0F\u83B2\u518D\u8DF3":n.waterJumps?"\u7A7A\u4E2D\u518D\u8DF3":Cr[n.d.gift];c.textContent!==u&&(c.textContent=u)}let o=n.p;Ba=ii.spots.find(l=>l.sign===n.sign&&o.distanceTo(l.p)<2.05);let a="\u7EE3\u7403";ae||n.host?a="\u8DC3\u51FA":tn()&&!n.climbing&&!n.boat&&Ea(n)?a="\u9006\u7011":n.swim?a=n.boat?"\u4E0B\u8239":"\u4E58\u821F":Ba?a="\u7A7F\u6708\u95E8":Math.hypot(o.x+5,o.z+2.5)<1.62&&o.y>-.3&&o.y<7.2&&n.floor?a=o.y>6||o.y>3&&jt.has("shift")?"\u4E0B\u697C":"\u4E0A\u697C":o.distanceTo(q(-2.75,0,2))<2.3&&(a="\u8336\u4F1A"),(a!==kr||ut&&ut.fly!==pt("#cast").classList.contains("on"))&&(kr=a,ut&&bn())}function Pw(){if(!de)return;Bn(),In(),bi=!1,bn();let n=pt("#blob-card"),t=de,e=t.d;n.hidden=!1,n.innerHTML='<button class="close">\u2715</button><h4></h4><p></p><input maxlength="10" placeholder="\u7ED9\u5B83\u8D77\u540D\uFF08\u53EF\u7559\u7A7A\uFF09"><div class="panel-btns"><button class="btn" id="rename">\u4FDD\u5B58\u540D\u5B57</button><button class="btn" id="split">\u5206\u88C2</button></div><select aria-label="\u88C5\u626E"><option value="">\u4E0D\u6234\u88C5\u9970</option><option>\u6731\u7802\u70B9</option><option>\u7AF9\u53F6</option><option>\u9EDB\u9752\u7EB9</option></select><button class="btn" id="wear">\u6362\u88C5</button>',n.querySelector("h4").textContent=e.gift+" \xB7 "+t.task,n.querySelector("p").textContent=(e.personality.social>.5?"\u7231\u51D1\u70ED\u95F9":"\u559C\u6B22\u72EC\u5904")+" \xB7 "+Cr[e.gift]+"\u3002"+Ji[e.gift]+Jm(t),n.querySelector(".close").onclick=()=>n.hidden=!0;let i=n.querySelector("input"),s=n.querySelector("select");i.value=e.name,s.value=e.accessory||"",pt("#rename").onclick=()=>{te(()=>{e.name=i.value.trim(),e.named=!0},{silent:!0}),n.hidden=!0},pt("#split").onclick=()=>{St.split(t)||Ht("\u9662\u5B50\u91CC\u5DF2\u6709 60 \u53EA\u56E2\u5B50"),n.hidden=!0,bn()};function r(){return s.value&&!e.owned?.includes(s.value)&&s.value!==e.accessory?s.selectedIndex*4+4:0}s.onchange=()=>pt("#wear").textContent=r()?"\u6362\u88C5 \xB7 "+r()+" \u7075\u5C18":"\u6362\u88C5",s.onchange(),pt("#wear").onclick=()=>{if(r()&&!wm(r())){Ht("\u7075\u5C18\u4E0D\u591F\u4E86");return}te(()=>{e.owned=[...new Set([...e.owned||[],e.accessory,s.value].filter(Boolean))],e.accessory=s.value||null},{silent:!0}),Ac(t),an(),n.hidden=!0}}function In(){pt("#panel").hidden=!0,$o=""}function Gc(){let n=At.settings.universe||"mist";ii.palette(n,At.settings.fog??.5),ze.fog.density*=Math.min(1,Se.aspect/1.16),n==="rain"&&(ze.fog.density*=1.55),qn.classList.toggle("night",n==="night"),pt("#universe-title").textContent=Dc[n]}function Nc(n){if(Bn(),$o===n){In();return}$o=n,pt("#blob-card").hidden=!0,pt("#panel").hidden=!1,pt(".panel-title").textContent=n==="help"?"\u600E\u4E48\u73A9":n==="skills"?"\u56E2\u5B50\u5929\u8D4B":"\u9020\u5883";let t=pt("#panel-body");if(t.scrollTop=0,n==="skills"){t.innerHTML="<p>\u9009\u4E00\u7CFB\u5316\u8EAB\u6700\u8FD1\u7684\u56E2\u5B50\u3002\u6309 Q \u6216\u70B9\u4E0B\u65B9\u6280\u80FD\u65BD\u5C55\uFF0CT \u6253\u5F00\u8FD9\u5F20\u8868\u3002</p>";for(let[i,s]of Object.entries(Ji)){let r=document.createElement("button");r.className="skill-choice",r.dataset.gift=i,r.innerHTML="<b>"+i+" \xB7 "+Cr[i]+"</b><span>"+s+"</span>",r.onclick=()=>Cw(i),t.append(r)}return}if(n==="help"){t.innerHTML="<h4>\u753B\u5883\u4E0E\u51FA\u6D77</h4><p>\u6309 P \u5F00\u542F\u7559\u58A8\uFF0C\u79FB\u52A8\u4F5C\u753B\u3002\u9020\u5883\u53EF\u8C03\u7B14\u58A8\u3001\u6E05\u58A8\u548C\u5BFC\u51FA\uFF0CH \u51C0\u5C4F\u3002\u5165\u6D77\u540E\u6309\u7A7A\u683C\u4E0A\u6D6E\uFF0CX \u4E0B\u6F5C\uFF0C\u6C34\u9762\u6309 E \u4E58\u821F\u6216\u4E0B\u8239\u3002J \u6253\u5F00\u5C71\u6D77\u624B\u8BB0\u3002\u53F8\u5357\u7684\u7EA2\u8272\u52FA\u67C4\u59CB\u7EC8\u6307\u5357\uFF0C\u6570\u5B57\u662F\u89C6\u7EBF\u65B9\u4F4D\u3002\u5C71\u6D77\u56FE\u4E0A\u5317\u4E0B\u5357\uFF0C\u84DD\u8272\u7BAD\u5934\u8868\u793A\u4F60\u5728\u770B\u54EA\u8FB9\uFF0C\u91D1\u8272\u83F1\u5F62\u662F\u4E0A\u5CB8\u70B9\u3002\u5165\u6C34\u540E\u8DDF\u7740\u53F8\u5357\u65C1\u7684\u91D1\u7BAD\u5934\u627E\u6700\u8FD1\u7684\u706F\u6E21\uFF0C\u6D6E\u51FA\u6C34\u9762\uFF0C\u6E38\u6216\u5212\u5230\u4E24\u76CF\u7EA2\u706F\u7B3C\u4E4B\u95F4\uFF0C\u6CBF\u6728\u5761\u76F4\u8D70\u4E0A\u5CB8\u3002</p><h4>\u770B\u770B\u5B83\u4EEC\u5728\u505A\u4EC0\u4E48</h4><p>\u70B9\u4E00\u4E0B\u56E2\u5B50\u8DDF\u62CD\uFF0C\u70B9\u4E0B\u65B9\u540D\u5B57\u80FD\u6539\u540D\u3001\u88C5\u626E\u3001\u5206\u88C2\u3002\u6309\u4F4F\u56E2\u5B50\u62CE\u8D77\uFF0C\u8F7B\u653E\u6216\u7529\u51FA\u53BB\u3002\u70B9\u51FB\u77F3\u684C\u5F00\u8336\u4F1A\uFF0C\u8E29\u4E0A\u83B2\u82B1\u4F1A\u5F39\u8D77\u6765\u3002\u6309 Esc \u8FD4\u56DE\u3002</p><h4>\u53BB\u522B\u5904\u770B\u770B</h4><p>\u6309 M \u6253\u5F00\u5C71\u6D77\u56FE\uFF0C\u70B9\u5730\u540D\u89C2\u5BDF\u6216\u5E26\u540C\u4F34\u8FC7\u53BB\u3002\u62D6\u52A8\u73AF\u89C6\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u53F3\u952E\u62D6\u52A8\u5E73\u79FB\uFF0C\u53CC\u51FB\u5730\u9762\u79FB\u5230\u8FD1\u5904\u3002WASD \u98DE\u884C\uFF0C\u7A7A\u683C\u4E0A\u5347\uFF0CShift \u4E0B\u964D\u3002\u300C\u6D1E\u6E56\u300D\u4F1A\u5256\u5F00\u4E0A\u65B9\u5EAD\u9662\u3002</p><h4>\u5316\u8EAB</h4><p>\u5316\u8EAB\u65F6\uFF0C\u6234\u6843\u82B1\u7684\u58A8\u56E2\u5B50\u4F1A\u8DDF\u5728\u4F60\u8EAB\u8FB9\u3002\u7B2C\u4E00\u4EBA\u79F0\u4E0B\u5979\u4F1A\u6682\u505C\u8DDF\u968F\uFF0C\u5207\u56DE\u8DDF\u968F\u89C6\u89D2\u6216\u4FEF\u89C6\u65F6\u518D\u56DE\u6765\u3002\u5E73\u65F6\u4F60\u8DF3\u5979\u8DF3\uFF0C\u4F60\u98DE\u5979\u98DE\uFF0C\u9041\u5F71\u65F6\u5316\u4F5C\u7C89\u8272\u5F71\u5B50\uFF0C\u77AC\u79FB\u540E\u5979\u4F1A\u5E26\u7740\u6843\u82B1\u51FA\u73B0\u5728\u8EAB\u65C1\u3002\u505C\u4E0B\u811A\u6B65\uFF0C\u5979\u4F1A\u9760\u8FC7\u6765\u770B\u4F60\u3002</p><p>WASD / \u6447\u6746\u79FB\u52A8\uFF0CShift \u52A0\u901F\uFF0C\u7A7A\u683C\u8DF3\u8DC3\u3002V \u7B2C\u4E00\u4EBA\u79F0\uFF0CT \u9009\u5929\u8D4B\uFF0CQ \u65BD\u5C55\uFF0CE \u4E92\u52A8\u3002</p><h4>\u9041\u5F71</h4><p>\u6309\u4F4F Q \u6216\u5E95\u90E8\u6280\u80FD\u5316\u5F71\uFF0C\u6CBF\u5CB8\u81EA\u52A8\u63A5\u6865\uFF0C\u8FCE\u5899\u6500\u722C\uFF0C\u7A7A\u683C\u8E6C\u8DF3\u3002\u6309\u4F4F Shift \u51B2\u5411\u5BF9\u5CB8\uFF0C\u4F1A\u6CBF\u58A8\u8FF9\u5F71\u6E21\uFF0C\u627E\u4E0D\u5230\u843D\u70B9\u5C31\u6CBF\u5CB8\u5BFB\u6865\u3002\u624B\u673A\u53EF\u76F4\u63A5\u6309\u4F4F\u300C\u5F71\u6E21\u300D\u914D\u5408\u6447\u6746\u3002</p><p>\u5316\u5F71\u65F6\u7784\u51C6\u6811\u5E72\u3001\u5899\u3001\u77F3\u67F1\u6216\u4F19\u4F34\uFF0C\u51FA\u73B0\u7D2B\u73AF\u540E\u5DE6\u952E\u5F71\u8DC3\uFF0C\u53EF\u8FDE\u7EED\u70B9\u9009\u3002\u5BF9\u51C6\u56E2\u5B50\u6309 R \u9644\u5F71\uFF0C\u6CA1\u5BF9\u51C6\u65F6\u4F1A\u9009\u8EAB\u8FB9\u6700\u8FD1\u7684\u4F19\u4F34\u3002\u677E\u5F00 Q \u4ECD\u4F1A\u8DDF\u968F\u3002\u524D 10 \u79D2\u53EF\u63A7\u5236\u4F19\u4F34\uFF0C\u7528 Q\u3001\u7A7A\u683C\u548C F \u65BD\u5C55\u5B83\u7684\u5929\u8D4B\u3002\u9F99\u5377\u98CE\u3001\u63A5\u4F19\u4F34\u6216\u56DE\u58A8\u6539\u6309 G\u3002\u6309 R \u6216\u70B9\u300C\u8DC3\u51FA\u300D\u968F\u65F6\u8131\u79BB\u3002\u5230\u65F6\u6062\u590D\u8DDF\u968F\uFF0C\u4E5F\u53EF\u6309\u7A7A\u683C\u8DC3\u51FA\u3002</p><h4>\u7F29\u5730\u773C</h4><p>\u8F7B\u6309 Q \u77ED\u95EA\uFF0C\u53EF\u8FDE\u7EED\u65BD\u5C55\uFF0C\u6CA1\u6709\u51B7\u5374\u3002\u957F\u6309 Q \u6216\u6309\u4F4F\u300C\u7F29\u5730\u773C\u300D\uFF0C\u9F20\u6807\u6216\u65B9\u5411\u952E\u9009\u70B9\uFF0C\u7528\u6EDA\u8F6E\u3001\u52A0\u51CF\u952E\u8C03\u5230 1\u201312 \u500D\u3002\u6731\u5370\u4EAE\u8D77\u65F6\u677E\u5F00\u77AC\u79FB\uFF0C\u53F3\u952E\u6216 Esc \u53D6\u6D88\u30028 \u79D2\u5185\u6309 R \u8FD4\u56DE\u58A8\u5370\u3002</p><h4>\u5FA1\u6C34 \xB7 \u6CA7\u6D77\u84C4\u6C34</h4><p>\u6BCF\u6B21\u843D\u5730\u6062\u590D\u4E24\u6B21\u514D\u8D39\u8E0F\u83B2\uFF0C\u4E4B\u540E\u6BCF\u6309\u4E00\u6B21 Q \u7528\u4E00\u73E0\uFF0C\u6700\u591A\u5341\u56DB\u8FDE\u8DF3\u3002\u6309\u4F4F Q \u843D\u5730\u8FDE\u8DF3\u3002\u6D77\u9762\u6BCF\u79D2\u84C4\u4E24\u73E0\uFF0C\u6F5C\u5165\u4E24\u7C73\u4EE5\u4E0B\u6BCF\u79D2\u56DB\u73E0\uFF0C\u6E56\u6CCA\u4E0E\u7011\u5E03\u6BCF\u79D2\u4E00\u73E0\uFF0C\u70DF\u96E8\u4E2D\u6BCF\u56DB\u79D2\u4E00\u73E0\u3002</p><p>Shift \u7A7F\u6D41\uFF0C\u9646\u5730\u4E00\u73E0\u53EF\u7528 1.2 \u79D2\uFF0C\u7A7A\u4E2D\u70B9\u6309\u8017\u4E00\u73E0\u5C04\u51FA\u6C34\u7BAD\uFF0C\u6D77\u91CC\u514D\u8D39\u3002\u8E0F\u6C34\u65F6 X \u4E0B\u6F5C\uFF0C\u6309\u4F4F Shift \u548C\u7A7A\u683C\u51B2\u51FA\u6C34\u9762\u3002\u5728\u6C34\u5E18\u6D1E\u9760\u8FD1\u7011\u5E03\uFF0C\u6309\u7A7A\u683C\u9006\u6E38\u3002</p><p>\u70B9\u4F19\u4F34\u5957\u4E0A\u6C34\u6CE1\uFF0C\u8D70\u8FD1\u63A8\u7740\u73A9\uFF0C\u518D\u70B9\u6233\u7834\u3002R \u7528\u516D\u73E0\u5524\u6F6E\uFF0C\u6309 Q \u4ECE\u6D6A\u5C16\u8DC3\u51FA\u3002\u9644\u5F71\u65F6\u6539\u7528 G \u5524\u6F6E\u3002</p><h4>\u5FA1\u98CE</h4><p>\u8F7B\u6309 Q \u653E\u98CE\u7206\uFF0C\u6309\u4F4F Q \u5439\u98CE\uFF0C\u5411\u811A\u4E0B\u5439\u53EF\u5F39\u8D77\u3002\u6309\u4F4F\u53F3\u952E\u6216\u300C\u5438\u98CE\u300D\u628A\u4F19\u4F34\u548C\u7EE3\u7403\u62C9\u8FD1\u3002R \u5728\u524D\u65B9\u653E\u9F99\u5377\u98CE\uFF0CE \u6254\u7EE3\u7403\u3002F \u6216\u957F\u6309\u7A7A\u683C\u8D77\u98DE\uFF0C\u7A7A\u683C\u5347\u3001X \u964D\uFF0CShift \u52A0\u901F\uFF0CF \u843D\u4E0B\u3002</p><h4>\u5FA1\u91D1</h4><p>\u7A7A\u683C\u6216\u8F7B\u6309 Q \u8D77\u8DF3\uFF0C\u7A7A\u4E2D\u518D\u6309\uFF0C\u91D1\u5C5E\u7247\u4F1A\u5728\u811A\u4E0B\u5408\u62E2\u501F\u529B\u3002Shift \u51B2\u523A\uFF0C\u957F\u6309 Q \u7784\u51C6\uFF0C\u6EDA\u8F6E\u53D8\u7126\uFF0C\u6731\u5370\u4EAE\u8D77\u540E\u677E\u5F00\u8DC3\u8FDB\uFF0C\u53F3\u952E\u53D6\u6D88\u3002E \u629B\u7EE3\u7403\u3002</p><p>\u70B9\u56E2\u5B50\u6216\u7EE3\u7403\u6258\u8D77\uFF0C\u518D\u70B9\u653E\u4E0B\u6216\u63B7\u7403\u3002R \u4E00\u6B21\u63A5\u4E0A\u9644\u8FD1\u6700\u591A\u516D\u53EA\u4F19\u4F34\uFF0C\u518D\u6309\u653E\u4E0B\u3002\u624B\u673A\u6309\u4F4F\u300C\u7784\u51C6\u300D\u6ED1\u52A8\uFF0C\u677E\u5F00\u8DC3\u8FDB\u3002</p><p>\u5230\u9601\u697C\u4E2D\u5FC3\u6309 E \u4E0A\u697C\uFF0CShift + E \u4E0B\u697C\u3002\u6D6E\u5C9B\u6708\u95E8\u901A\u5411\u5012\u60AC\u5EAD\u3002\u8DDF\u62CD\u65F6\u7528\u5DE6\u53F3\u7BAD\u5934\u6362\u4E00\u53EA\u3002\u6309 C \u4FEF\u89C6\uFF0C\u518D\u6309\u4E00\u6B21\u8FD8\u539F\u3002\u89C2\u5BDF\u65F6\u6309\u4E0A\u4E0B\u7BAD\u5934\u8C03\u9AD8\u4F4E\uFF0C\u6309 + / \u2212 \u7F29\u653E\u3002</p><h4>\u5316\u8EAB\u540E\u6309 Tab \u5207\u6362\u955C\u5934</h4><p>\u822A\u5411\u8DDF\u968F\u65F6 W \u524D\u8FDB\uFF0CA / D \u6216\u79FB\u52A8\u9F20\u6807\u8F6C\u5411\uFF0CS \u6389\u5934\u3002\u81EA\u7531\u63A2\u7D22\u65F6\u9F20\u6807\u56FA\u5B9A\uFF0C\u76F4\u63A5\u79FB\u52A8\u9F20\u6807\u73AF\u89C6\uFF0C\u6309\u4F4F Alt \u4E34\u65F6\u91CA\u653E\uFF0CEsc \u89E3\u9501\uFF0C\u70B9\u51FB\u753B\u9762\u91CD\u65B0\u9501\u5B9A\u3002\u4E24\u79CD\u6A21\u5F0F\u4E0B\u6309\u4F4F\u53F3\u952E\u53EF\u56DE\u671B\u3002\u81EA\u7531\u62D6\u62FD\u65F6\u5149\u6807\u59CB\u7EC8\u53EF\u7528\u3002</p>";return}let e=(i,s,r,o,a,l)=>'<div class="ctl"><label for="'+i+'" class="ctl-label">'+s+"<output>"+l+'</output></label><input id="'+i+'" type="range" min="'+r+'" max="'+o+'" step="'+a+'" value="'+l+'"></div>';t.innerHTML='<div class="ctl">\u753B\u5883<select id="ctl-universe"><option value="mist">\u9752\u7EFF\u5C71\u6C34</option><option value="line">\u58A8\u97F5</option><option value="rain">\u70DF\u96E8\u6C5F\u5357</option><option value="night">\u6708\u4E0B\u4E39\u9752</option></select></div><div class="panel-btns"><button id="paint" class="btn cinnabar">'+(Xn?"\u6536\u7B14":"\u7559\u58A8\u4F5C\u753B")+'</button><button class="btn" id="erase">\u6E05\u58A8</button></div><p>\u6309 P \u7559\u58A8\u6216\u6536\u7B14\uFF0CO \u5BFC\u51FA\u3002\u58A8\u8FF9\u7559\u5728\u672C\u6B21\u6E38\u89C8\u91CC\uFF0C\u5BFC\u51FA\u53EF\u4FDD\u5B58\u753B\u4F5C\u3002</p>'+Ua.map(([i,s,r,o,a,l])=>e(i,s,r,o,a,At.settings[i]??l)).join("")+'<label class="ctl-label">\u5176\u4ED6\u56E2\u5B50\u7684\u58A8\u8FF9<input id="others" type="checkbox" '+(At.settings.others===!1?"":"checked")+"></label>"+e("count","\u5BB6\u4E2D\u548C\u6BCF\u5904\u5916\u666F\u7684\u56E2\u5B50\u6570\u91CF",12,60,1,St.family)+e("pace","\u6D3B\u52A8\u8282\u594F",.4,1.6,.1,Fa)+'<div class="ctl">\u753B\u8D28<select id="ctl-quality"><option value="auto">\u81EA\u52A8</option><option value="low">\u4F4E \xB7 \u7701\u7535 24 \u5E27</option><option value="med">\u4E2D \xB7 \u5E73\u8861 40 \u5E27</option><option value="high">\u9AD8 \xB7 \u7CBE\u7EC6 60 \u5E27</option></select></div><div class="panel-btns"><button class="btn" id="ctl-reset">\u56DE\u5168\u666F</button><button class="btn" id="gather">\u5F00\u8336\u4F1A</button><button class="btn wide" id="outing">\u8DDF\u56E2\u5B50\u51FA\u6E38</button><button class="btn wide" id="ctl-export">\u5BFC\u51FA\u5C71\u6C34\u753B</button><button class="btn wide" id="ctl-worry">\u5F39\u8D70\u70E6\u607C</button></div>';for(let i of t.querySelectorAll("input[type=range]"))i.oninput=()=>{i.previousElementSibling.querySelector("output").textContent=i.value,Ua.some(([s])=>s===i.id)&&(At.settings[i.id]=+i.value,i.id==="fog"&&Gc())};for(let[i]of Ua)pt("#"+i).onchange=s=>Go(i,+s.target.value);pt("#others").onchange=i=>Go("others",i.target.checked),pt("#paint").onclick=Gg,pt("#erase").onclick=()=>{Fc.clear(),Ht("\u5DF2\u6E05\u58A8")},pt("#ctl-universe").value=At.settings.universe,pt("#ctl-universe").onchange=i=>{Go("universe",i.target.value),Gc()},pt("#ctl-quality").value=Sn,pt("#ctl-quality").onchange=i=>{Sn=i.target.value,Go("quality",Sn),Ss()},pt("#count").onchange=i=>{de?.i>=+i.target.value&&Ms("all"),St.population(+i.target.value),bn()},pt("#pace").onchange=i=>{Fa=+i.target.value,Go("pace",Fa)},pt("#ctl-reset").onclick=()=>{Ms("all"),In()},pt("#gather").onclick=()=>{Ms("yard"),Pd(),In()},pt("#outing").onclick=()=>{Nr(),In();let i=St.outing();i?(ts(i),Ht("\u8DDF\u7740\u5B83\u4EEC\u8D70\u4E00\u6BB5\u5427")):Ht("\u5927\u5BB6\u90FD\u5FD9\u7740\u5462\uFF0C\u8FC7\u4E00\u4F1A\u518D\u6765")},pt("#ctl-worry").onclick=()=>{In(),document.dispatchEvent(new CustomEvent("open-worry"))},pt("#ctl-export").onclick=Hg}var Ld=!1;function Hg(){Ld=!0,In()}function Lw(){Ld=!1;let n=document.createElement("a");n.download="\u5C71\u6D77\u753B\u5377-"+Dc[At.settings.universe]+"-"+De()+".png",Ki.toBlob(t=>{if(!t){Ht("\u753B\u4F5C\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u91CD\u8BD5");return}n.href=URL.createObjectURL(t),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)})}function Id(){let n=(de?.p||Gt.tea.p).clone();n.y+=1.3,St.toy(n,1,!0),St.items.at(-1).vel.copy(or()).multiplyScalar(5).add(q(0,7,0)),pi(),Ht("\u6254\u51FA\u53BB\u5566")}function Hc(n){Ho.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),cn.setFromCamera(Ho,Se)}function Iw(){let n=[...St.blobs.filter(t=>!t.pet&&t.root.visible).map(t=>t.ball),...ii.parts.filter(t=>t.visible)];return cn.intersectObjects(n,!1).find(t=>!He||t.point.y<=He)}function Wg(n,t){let[e,i,s,r,o,a]=n,l=de&&(!de.local||tn())?de:St.blobs[0];Ms(e==="home"?"yard":"all"),t?(St.visit(e,l,Zm(e,St)),ts(l,!0),Mn.has(e)&&(gt.yaw=.09,gt.angle=.46,gt.dist=13.5),Ma(),Ht(a+(s<zt?" \xB7 \u7A7A\u683C\u4E0A\u6D6E\uFF0CX \u4E0B\u6F5C\uFF0C\u6C34\u9762\u6309 E \u4E58\u821F":" \xB7 \u540C\u4F34\u4E5F\u8DDF\u6765\u4E86"))):e!=="home"&&(Qi=e,gt.target.set(i,s+.8,r+(["temple","east","pool"].includes(e)?2.6:0)),gt.angle=e==="pool"?.24:e==="town"?1.02:.61,gt.yaw=.14,gt.dist=(e==="pool"?29:Math.max(19,o*2.18))*Math.max(1,.86/Se.aspect),e==="pool"&&(He=1),["elbow","bend","ferry"].includes(e)&&(gt.angle=.32),pt("#place").textContent=a,document.querySelectorAll("#layers button").forEach(c=>c.classList.remove("on")),Ht(n[6]))}function Cg(){Bn(),In(),pt("#blob-card").hidden=pt("#atlas").hidden=!0,Cd.open()}function Rg(){Cd=Km(St,Wg,()=>{Ms("yard"),gt.target.set(3.4,.77,4.95),gt.angle=.23,gt.dist=5.3/Math.min(1,Se.aspect),gt.yaw=0,pt("#place").textContent="\u5EAD\u4E2D\u98CE\u7269"},Ht)}function kw(){pt("#journal-btn").onclick=Cg,je=Object.hasOwn(Lg,At.settings.steering)?At.settings.steering:"heading",Le=rg(Ki,mg,(o,a)=>{(!Wn||Le.locked())&&(o||a)&&za(o*.0032,a*.0026)},Bn),pt("#steering").onclick=gg,pt("#skills").onclick=()=>Nc("skills"),pt("#carry").onclick=Eg,pt("#attach").onclick=Oc;let n=pt("#surge");n.onpointerdown=o=>{o.button!==0||ut.host||(n.setPointerCapture(o.pointerId),jt.add("shift"),vd(o.pointerId))},n.onlostpointercapture=()=>jt.delete("shift"),pt("#tide").onclick=Ag,pt("#wind-fly").onclick=bd,pt("#wind-storm").onclick=Sg,pt("#wind-pull").onpointerdown=o=>{o.currentTarget.setPointerCapture(o.pointerId),zc("pull",o.pointerId)},pt("#ink-return").onclick=wg,pt("#zoom-more").onclick=()=>Ga(1.5),pt("#zoom-less").onclick=()=>Ga(1/1.5),pt("#zoom-cancel").onclick=()=>er(!0);for(let o of[pt("#sight"),pt("#blink-sight")])o.onpointerdown=a=>{a.button===0&&(o.setPointerCapture(a.pointerId),bg(a.pointerId),Zt&&(Zt.x=a.clientX,Zt.y=a.clientY,Zt.start-=230))},o.onpointermove=a=>{Zt?.pointerId===a.pointerId&&(za((a.clientX-Zt.x)*.012,(a.clientY-Zt.y)*.009),Zt.x=a.clientX,Zt.y=a.clientY)},o.onlostpointercapture=a=>{Zt?.pointerId===a.pointerId&&er(!0)};function t(o){_s===o.pointerId&&(ut?.host?_s=null:sr()),Vn?.id===o.pointerId&&Vc(o.type!=="pointerup"),Zt?.pointerId===o.pointerId&&er(o.type!=="pointerup"),o.pointerId===Wo&&(Wo=null)}window.addEventListener("pointerup",t,!0),window.addEventListener("pointercancel",t,!0),pt("#overhead").onclick=()=>rr(!Qe);let e=hg(Wg);pt("#map-btn").onclick=()=>{Bn(!0),In(),pt("#blob-card").hidden=!0,bi=!1,bn(),e(St,de?.p||gt.target,ut,de,Pg.degrees)},pt("#layers").innerHTML=Object.entries(Dg).map(([o,[a]])=>'<button data-at="'+o+'">'+Ug(o)+a+"</button>").join(""),pt("#layers").onclick=o=>{let a=o.target.closest("button");a&&Ms(a.dataset.at)},pt("#panel-fold").onclick=In,pt("#settings-toggle").onclick=()=>Nc("settings"),pt("#help-toggle").onclick=()=>Nc("help"),pt("#restore-ui").onclick=Ha,pt("#who").onclick=Pw,pt("#prev").onclick=()=>gd(-1),pt("#next").onclick=()=>gd(1),pt("#unfollow").onclick=()=>{Nr(),pt("#place").textContent="\u81EA\u7531\u89C2\u5BDF"},Ki.onwheel=o=>{if(o.preventDefault(),Zt){Ga(Math.exp(-o.deltaY*.002));return}gt.dist=Wt(gt.dist*Math.exp(o.deltaY*.001),1.6,160)},Ki.onpointerdown=o=>{if(yn?.blockPointer(o))return;if(In(),pt("#blob-card").hidden=!0,Zt&&o.button===2){er(!0);return}if(en()&&o.button===2){Le.locked()||Ki.setPointerCapture(o.pointerId),zc("pull",o.pointerId);return}if(ut&&je!=="drag"&&o.button===2&&(Dr=!0),ut?.shading&&!ut.host&&o.button===0&&Le.locked()){md(o);return}if(Le.locked()&&tn()&&o.button===0&&yd(o),Le.locked()&&si()&&o.button===0&&xd(o),Le.locked())return;if(ut&&je==="free"&&o.pointerType==="mouse"&&o.button===0&&!jt.has("alt")){ut.shading&&!ut.host&&md(o),si()&&xd(o),tn()&&yd(o),Le.lock();return}if(Ki.setPointerCapture(o.pointerId),tr.set(o.pointerId,new Jt(o.clientX,o.clientY)),tr.size>1){Wn?.held&&St.release(Wn.b),Wn=null;let[l,c]=[...tr.values()];Na=l.distanceTo(c);return}Hc(o);let a=ut?null:Iw();Wn={x:o.clientX,y:o.clientY,time:performance.now(),hit:a,b:o.button===0?a?.object.userData.blob:null,pan:o.button!==0||o.shiftKey,moved:!1,vel:q()}},Ki.onpointermove=o=>{Le.locked()||_d.set(o.clientX/innerWidth*2-1,1-o.clientY/innerHeight*2);let a=tr.get(o.pointerId);if(!a)return;let l=o.clientX-a.x,c=o.clientY-a.y;if(a.set(o.clientX,o.clientY),tr.size>1){let[h,p]=[...tr.values()],x=h.distanceTo(p);Na&&x&&(gt.dist=Wt(gt.dist*Na/x,1.8,160)),Na=x;return}let u=Wn;if(!u)return;let f=performance.now()-u.time;if(Math.hypot(o.clientX-u.x,o.clientY-u.y)>5&&(u.moved=!0),!!u.moved)if(u.b&&!u.held&&f>155&&!u.orbit&&(u.held=!0,St.stop(u.b),u.b.mode="held",u.b.task="\u88AB\u62CE\u8D77\u6765",u.plane=new Gn().setFromNormalAndCoplanarPoint(Se.getWorldDirection(q()),u.b.p),u.at=performance.now(),Ru()),u.held){Hc(o);let h=cn.ray.intersectPlane(u.plane,q());if(h){let p=Math.max(.015,(performance.now()-u.at)/1e3);u.at=performance.now(),h.y=Wt(h.y,-27,52),u.vel.lerp(h.clone().sub(u.b.p).divideScalar(p),.54).clampLength(0,14),u.b.p.copy(h),u.b.squish=-.14}}else if(u.pan&&!de){let h=gt.r*.00135;gt.target.addScaledVector(q(-Math.cos(gt.yaw),0,Math.sin(gt.yaw)),l*h),gt.target.y=Wt(gt.target.y+c*h,-26,62)}else u.orbit=!0,za(l*.006,c*.005),bi&&(bi=!1,bn())};function i(o){Dr=!1,tr.delete(o.pointerId);let a=Wn;if(Wn=null,!!a){if(a.held){St.release(a.b),o.type==="pointerup"&&performance.now()-a.at<95&&a.b.vel.copy(a.vel),pi();return}if(!(a.moved||o.type!=="pointerup")){if(ut?.shading&&!ut.host&&o.button===0){md(o);return}if(!a.pan){if(tn()&&o.button===0){yd(o);return}if(si()&&o.button===0){xd(o);return}if(a.b){let l=a.b,c=performance.now();l.pokes=(l.pokes||[]).filter(u=>c-u<1500),l.pokes.push(c),l.squish=.48,Ru(l.pokes.length),l.pokes.length>=3?(l.pokes=[],St.split(l)?(Ht("\u5206\u51FA\u4E86\u4E00\u53EA\u5C0F\u56E2\u5B50"),bn()):Ht("\u9662\u91CC\u5DF2\u7ECF\u6709 60 \u53EA\u4E86")):de!==l&&ts(l);return}if(a.hit?.point.distanceTo(q(-2.75,.6,2))<1.15){Pd();return}if(a.hit?.object.name==="\u5F39\u83B2"){let l=cc.find(u=>u.distanceTo(a.hit.point)<2)||Gt.lotus.p;St.blobs.filter(u=>u.mode==="idle"&&!u.hop&&u.p.distanceTo(l)<7).slice(0,5).forEach((u,f)=>{u.path=[],u.goal=l.clone(),u.delay=f*.45,u.task="\u73A9\u5F39\u83B2"}),an();return}!ut&&a.hit&&performance.now()-_g<350&&(Nr(),gt.target.copy(a.hit.point),gt.dist=7,pt("#place").textContent="\u81EA\u7531\u89C2\u5BDF"),_g=performance.now()}}}}Ki.onpointerup=Ki.onpointercancel=i;let s=pt("#joy");function r(o){let a=s.getBoundingClientRect();nr.set((o.clientX-a.left-a.width*.5)/39,(o.clientY-a.top-a.height*.5)/39).clampLength(0,1),pt("#joy-knob").style.transform="translate("+nr.x*39+"px,"+nr.y*39+"px)"}s.onpointerdown=o=>{s.setPointerCapture(o.pointerId),r(o)},s.onpointermove=o=>{s.hasPointerCapture(o.pointerId)&&r(o)},s.onlostpointercapture=()=>{nr.set(0,0),pt("#joy-knob").style.transform=""};for(let[o,a]of[["#rise"," "],["#sink","x"],["#boost","shift"],["#current","shift"]]){let l=pt(o);l.onpointerdown=c=>{l.setPointerCapture(c.pointerId),jt.add(a),a===" "&&Tg()},l.onlostpointercapture=()=>{jt.delete(a),a===" "&&(ws=null)}}window.addEventListener("blur",Bn),document.addEventListener("visibilitychange",Bn),window.addEventListener("keyup",o=>{let a=yn?yn.key(o):o.key.toLowerCase(),l=jt.delete(a);a==="q"&&_s==="q"&&(ut?.host?_s=null:sr()),a==="q"&&Vn?.id==="q"&&Vc(),a==="q"&&Zt?.pointerId===null&&er(),a===" "&&(ws=null),je==="heading"&&!Wa()&&!Zt&&!Vn&&Le.unlock(),l&&a==="alt"&&mg()&&Le.lock()}),window.addEventListener("keydown",o=>{if(pt("#journal").open){o.key.toLowerCase()==="j"&&pt("#journal").close();return}if(o.ctrlKey&&o.key.toLowerCase()==="k"){Bn();return}if(!qn.classList.contains("active")||!pt("#worry-modal").hidden||!pt("#palette").hidden||o.ctrlKey||o.metaKey)return;let a=yn?yn.key(o):o.key.toLowerCase();if(a==="j"&&!o.repeat&&!o.target.closest("input,textarea,select")&&!qn.classList.contains("clean")){Cg();return}if(a==="m"&&!qn.classList.contains("clean")&&!o.repeat&&!o.target.closest("input,textarea,select")){pt("#map-btn").click();return}if(!pt("#atlas").hidden){a==="escape"&&(pt("#atlas").hidden=!0);return}if(a==="escape"){if(Zt){er(!0);return}if(Le.locked()){Bn();return}qn.classList.contains("clean")?Ha():$o?In():pt("#blob-card").hidden?yn||(ut?Bc():Ms("all")):pt("#blob-card").hidden=!0;return}if(!o.target.closest("input,textarea,select")){if(a==="t"&&!o.repeat&&!qn.classList.contains("clean")){Nc("skills");return}if(!$o&&([" ","arrowup","arrowdown","arrowleft","arrowright"].includes(a)&&o.preventDefault(),!o.repeat)){if(ae&&Zt&&["r","e"].includes(a)){Oc();return}if(Zt&&["c","v","r","g","e","tab"].includes(a)){o.preventDefault();return}if(a==="p"){Gg();return}if(a==="o"){Hg();return}if(a==="c"){rr(!Qe);return}if(ut&&a==="tab"){o.preventDefault(),gg();return}if(ut&&a==="alt"&&(o.preventDefault(),Le.unlock(),Dr=!1),!Zt&&ut&&!(Xn&&Qe)&&!ut.cling&&je==="heading"&&(a==="s"||a==="arrowdown")&&!jt.has("s")&&!jt.has("arrowdown")&&Wc.reverse(),jt.add(a),ut&&Ig.includes(a)&&!Wn&&Le.lock(),!ut&&de&&["arrowleft","arrowright"].includes(a)&&gd(a==="arrowright"?1:-1),a==="h"&&Ha(),!!ut){if(a==="q"&&(si()||es()?bg():en()?zc("push","q"):ut.d.gift==="\u9041\u5F71"?vd("q"):ir()),a==="r"&&(ae||ut.d.gift==="\u9041\u5F71")){Oc();return}a===(ae?"g":"r")&&(tn()?Ag():en()?Sg():es()?wg():si()&&Eg()),a==="f"&&en()&&bd(),a==="v"&&kg(),a==="e"&&(Xc(),Bg()),a===" "&&Tg()}}}})}function Dw(n){if(ae&&!ae.active){if(!Wa()&&!nr.lengthSq()&&!(tn()&&jt.has("shift")))return;zi()}if(Aw(),Zt?.active){let c=Number(jt.has("d")||jt.has("arrowright"))-Number(jt.has("a")||jt.has("arrowleft")),u=Number(jt.has("s")||jt.has("arrowdown"))-Number(jt.has("w")||jt.has("arrowup"));(c||u)&&za(c*n*1.7,u*n*1.2),(jt.has("+")||jt.has("="))&&Ga(Math.exp(n*1.6)),jt.has("-")&&Ga(Math.exp(-n*1.6));return}if(St.metal.moving)return;ws!==null&&en()&&performance.now()-ws>=340&&(ws=null,!ut.fly&&jt.has(" ")&&bd());let t=nr.x+Number(jt.has("d")||ut&&jt.has("arrowright")||!1)-Number(jt.has("a")||ut&&jt.has("arrowleft")||!1),e=-nr.y+Number(jt.has("w")||!!ut&&jt.has("arrowup"))-Number(jt.has("s")||!!ut&&jt.has("arrowdown")),i=ut&&!(Xn&&Qe)&&je==="heading",s=i&&!ut.cling?Wc.step(gt,t,e,n,Lr.matches):e;if(!ut){let c=de?0:Number(jt.has("arrowright"))-Number(jt.has("arrowleft")),u=Number(jt.has("arrowdown"))-Number(jt.has("arrowup"));(c||u)&&za(c*n*1.75,u*n*1.2)}let r=Number(jt.has("-"))-Number(jt.has("+")||jt.has("="));r&&(gt.dist=Wt(gt.dist*Math.exp(r*n*1.5),1.6,160));let o=or(),a=o.clone().multiplyScalar(s);(!i||ut.cling)&&a.addScaledVector(q(-o.z*gt.sign,0,o.x*gt.sign),t).clampLength(0,1),Ew();let l=Number(jt.has(" "))-Number(jt.has(en()?"x":"shift"));if(ut){let c=ut;tn()&&(jt.has(" ")&&!c.climbing&&Ea(c)&&St.water.climb(c),St.water.flow(c,a,jt.has("shift"),n));let u=Em(c,jt.has("shift"))*(yn?.speed()??1);if(c.host)return;c.dive=Number(jt.has(" "))-Number(jt.has("x"));let f=c.shading&&jt.has("shift");f&&!c.surge&&c.glide?.kind==="rim"&&(c.glide=c.shadowDir=null),c.surge=f,c.chainWater=c.d.gift==="\u5FA1\u6C34"&&(jt.has("q")||Wo!==null),c.glide&&(c.glide.kind==="rim"&&Math.abs(t)>.1&&a.dot(c.glide.deck.p.clone().sub(c.p))>.3*c.glide.deck.r||e<-.5&&(!i||!s))&&(c.glide=c.shadowDir=null);let h=c.shading&&i&&!c.cling?u*(1-.46*Math.min(1,Math.abs(t))):u;if(c.fly){let p=Math.atan2(Math.sin(gt.yaw+Math.PI-c.facing),Math.cos(gt.yaw+Math.PI-c.facing));c.bank+=(-Wt(p/n*.14,-.44,.44)-c.bank)*(1-Math.exp(-n*7)),a.multiplyScalar(h).setY(l*(jt.has("shift")?14:5.8)*c.sign),c.vel.lerp(a,1-Math.exp(-n*9)),c.vel.lengthSq()<1e-4&&c.vel.set(0,0,0)}else c.kick>0||(c.vel.x=a.x*h,c.vel.z=a.z*h);i||Ti?c.facing=gt.yaw+Math.PI:a.lengthSq()>.001&&(c.facing=Math.atan2(a.x*c.sign,a.z))}else!de&&(a.lengthSq()||l)&&(gt.target.addScaledVector(a,n*9),gt.target.y=Wt(gt.target.y+l*n*8,-26,62),gt.target.x=Wt(gt.target.x,-qe,qe),gt.target.z=Wt(gt.target.z,-Xe,Xe),pt("#place").textContent="\u81EA\u7531\u89C2\u5BDF",Qi="")}function Uw(n,t,e){let i=Math.hypot(t.x,t.z);if(i<1e-6)return;let s=t.x/i,r=t.z/i,o=t.y/i,a=e*i;for(let l=.2;l<e+.2;l+=.2){let c=Math.min(l,a),f=(mn(n.x+s*c,n.z+r*c)+.28-n.y)/c+.16;if(f>o&&(o=f,a=e/Math.hypot(1,o)),l>=a)break}t.set(s,o,r).normalize()}function Nw(n){let t=Zt?.active,e=t||Ti&&!Qe,i=en()&&!ut.fly&&St.wind.storm&&!e&&!Qe&&ut.p.distanceTo(St.wind.storm.center)<10;if(t&&(Se.fov=2*Math.atan(Math.tan(39*Math.PI/360)/Zt.zoom)*180/Math.PI,Se.updateProjectionMatrix()),!Dr){let w=Lr.matches?0:Math.exp(-n*12);Ir=Math.atan2(Math.sin(Ir),Math.cos(Ir))*w,Xo*=w}if(de){let w=de;if(ut===w&&!(Xn&&Qe)&&w.shadowDir&&je==="heading"&&w.vel.lengthSq()&&!Lr.matches){let A=Math.atan2(-w.shadowDir.x*w.sign,-w.shadowDir.z)-gt.yaw;gt.yaw+=Math.atan2(Math.sin(A),Math.cos(A))*(1-Math.exp(-n*10))}if(gt.sign=w.sign,gt.target.copy(w.p),gt.target.y+=w.sign*(t?1.55:Ti?.52:.64)+(w.lift||0),He=w.sign>0&&w.p.y<-2.8&&Math.hypot(w.p.x,w.p.z)<10?-.72:0,w.p.y<0&&Math.hypot(w.p.x-62,w.p.z+1)<17&&(He=1),w.sign>0&&Math.hypot(w.p.x+5,w.p.z+2.5)<2.65&&w.p.y>-.2&&w.p.y<8&&!w.fly&&(He=Math.max(w.p.y+1.16,w.p.y<2.85?2.46:w.p.y<6.25?5.94:9.32)),i&&(gt.target.y+=1.86*w.sign),!ut&&!Wn&&ni>Ad){let A=w.pair?.pair===w?w.pair:null;if(A){if(gt.target.lerp(A.p.clone().add(q(0,.64*w.sign,0)),.42),!Lr.matches&&w.task!=="\u7ED5\u5708\u8FFD"){let M=(A.p.x-w.p.x)*w.sign,k=A.p.z-w.p.z;if(M*M+k*k>.35){let _=Math.atan2(-k,M)-gt.yaw,S=.5*Math.atan2(Math.sin(2*_),Math.cos(2*_));gt.yaw+=Wt(S*n*1.8,-n*.75,n*.75)}}}else bi&&!Lr.matches&&(gt.yaw+=n*.075)}}let s=de&&!Wn?.held;(!de||s)&&gt.center.lerp(gt.target,e?1:1-Math.exp(-n*(ut?.crossing?32:ut?15:s?7:5)));let r=(ae&&!ae.active||ut?.shading)&&!e&&!Qe&&!ut.cling&&je==="heading",o=r&&ut.glide?.exit,a=o&&ut.glide.kind!=="rim"?Math.atan2(o.p.y-o.other.p.y,o.bridge.len):0,l=ut?.host||ae&&!ae.active?.84:.5,c=r?Math.max(0,l+Math.max(0,a)*.64-gt.angle):0;fd+=(c-fd)*(1-Math.exp(-n*12));let u=St.water.tide?.riding,h=tn()&&!e&&!Qe&&(u||ut.waterJumps||ut.climbing)?Math.max(gt.dist,u?14:9.5):Qe&&de||i?Math.max(11,gt.dist):r?Math.max(gt.dist,6.65):St.metal.count?Math.max(gt.dist,8.5/Math.min(1,Se.aspect)):gt.dist;gt.r+=(h-gt.r)*(1-Math.exp(-n*6));let p=i?Math.max(.06,gt.r-3.2):.06;Se.near!==p&&(Se.near=p,Se.updateProjectionMatrix()),pg.constant=He,vg!==!!He&&(vg=!!He,Ur.clippingPlanes=He?[pg]:[]);let x=e?.005:gt.r,y=gt.sign,g=Qe&&Xn?1.555:Qe?Qi==="below"?-1.29:1.29:Wt(gt.angle+Xo+(e?0:fd),-1.46,1.48),m=gt.yaw+Ir,E=q(Math.sin(m)*Math.cos(g)*y,Math.sin(g)*y,Math.cos(m)*Math.cos(g));if(ut?.cling&&pd.copy(ut.cling.n),Bo+=((ut?.cling&&!e?1:0)-Bo)*(1-Math.exp(-n*9)),Bo>.005){let A=Math.atan2(pd.x,pd.z)-Math.atan2(E.x,E.z),M=Math.atan2(E.x,E.z)+Bo*Math.atan2(Math.sin(A),Math.cos(A)),k=g*(1-Bo)+.14*Bo;E.set(Math.sin(M)*Math.cos(k),Math.sin(k)*y,Math.cos(M)*Math.cos(k))}s&&!e&&y>0&&(gt.center.y<mn(gt.center.x,gt.center.z)+.3&&gt.center.copy(gt.target),Uw(gt.center,E,x)),Pg.update(E,y,ut),Se.up.set(0,y,0),Se.position.copy(gt.center).addScaledVector(E,x),Se.lookAt(gt.center),Se.updateMatrixWorld();let v=ae?.host||ut?.host;for(let w of St.blobs){let A=v&&w!==v&&!e&&w.p.distanceToSquared(ut.p)<10&&w.p.clone().sub(ut.p).dot(E)>.48;w.root.visible=!w.distant&&!w.host&&!A&&!(e&&(w===ut||w===ut?.host))&&!(t&&w.p.distanceToSquared(gt.center)<22)}for(let w of St.items)w.obj.visible=!t||w.obj.position.distanceToSquared(gt.center)>=22;let T=t?260:Sn==="low"?56:84;for(let w of ii.parts){if(w.userData.dynamic){w.visible=!0;continue}let A=w.geometry.boundingSphere;w.visible=!w.userData.outer||A.center.distanceTo(gt.center)<A.radius+T||x>72,!t&&w.userData.outer&&w.visible&&x<60&&A.center.clone().sub(gt.center).dot(E)>Math.max(12,x*.48)&&A.center.distanceTo(Se.position)<A.radius+9&&(w.visible=!1)}if(t){cn.setFromCamera(Ho.set(0,0),Se);let w=Zt.target=Xu(cn.ray,ut,He);pt("#scope").classList.toggle("valid",!!w);let A=(ae?"\u9644\u5F71 "+Math.ceil(Ed())+" \u79D2 \xB7 ":"")+Zt.zoom.toFixed(1)+"\xD7 \xB7 "+(w?w.name+(es()?" \xB7 \u677E\u5F00\u77AC\u79FB":" \xB7 \u677E\u5F00\u8DC3\u8FDB"):"\u5BFB\u627E\u843D\u811A\u5904");pt("#scope output").textContent!==A&&(pt("#scope output").textContent=A)}if(de&&!e){cn.set(gt.center,E),cn.far=x,cn.near=.35;for(let w of cn.intersectObjects(ii.parts.filter(A=>A.visible&&cn.ray.intersectsBox(A.geometry.boundingBox)),!1))(!He||w.point.y<=He)&&(w.object.visible=!1);cn.near=0,cn.far=1/0}}function Ss(){if(!Ur)return;let n=qn.clientWidth||innerWidth,t=qn.clientHeight||innerHeight,e=Sn==="low"?1:Sn==="high"?2:1.5;Ur.setPixelRatio(Math.min(e,devicePixelRatio||1)),Ur.setSize(n,t,!1),Se.aspect=n/t,Se.updateProjectionMatrix(),Gc(),Qi==="all"&&!de&&(gt.dist=44*Math.max(1,1.29/Se.aspect)),bn()}function $c(){if(wd){St.blobs[0].d!==At.blobs[0]&&(Nr(),St.dispose(),St=ed(ze,ii.lampMap),Va.bind(St),Rg(),Fc.clear(),Gc(),Ms("all",!0));return}Ur=new ga({canvas:Ki,antialias:!0,alpha:!1}),ze=new vo,Se=new _n(39,1,.06,1350),ii=fg(ze),St=ed(ze,ii.lampMap),Va=Xm(ze,ii.lampMap),Va.bind(St),Sd=Qm(ze),Rg(),Sd.sync(),zg=$m(ze,ii.lampMap),Oa=tg(ze),Fc=ig(ze),Og=ng(Ur,ze,Se),Sn=At.settings.quality||"auto",Fa=At.settings.pace||1,kw(),Ss(),Ms("all",!0),wd=!0,Ht("\u70B9\u56E2\u5B50\u8DDF\u62CD \xB7 \u65B9\u5411\u952E\u73AF\u89C6 \xB7 C \u4FEF\u89C6 \xB7 \u6EDA\u8F6E\u7F29\u653E",5800)}function kd(n){let t=yn?yn.hz():Sn==="low"?24:Sn==="high"?60:40;if(pt("#journal").open||!pt("#atlas").hidden||Vo&&n-Vo<1e3/t-1)return;let e=Vo?Math.min(.1,(n-Vo)/1e3):.016;Vo=n,ni+=e,bi&&ni>Ng&&Fg(),yn?.before(e),yn?.frozen()?ut&&ut.vel.set(0,0,0):(Sw(),Dw(e)),Va.follow(Ti&&!Qe?null:ut);let i=Math.ceil(e/.025);for(let a=0;a<i;a++)St.update(e/i,ni,de,Fa,de?.p||gt.target,Sn==="low");Cd.tick(ut,e,ni),Sd.sync(),St.wind.draw(Ti&&!Qe),Nw(e),bw(),Va.update(ni,Lr.matches),St.syncEyes(),ii.update(ni,Se,He,Sn==="low",gt.center,gt.r),Xc(),Oa.update(ni,Se,ut,gt.center,Sn==="low",At.settings.universe==="night",Mn.get(Qi)?.[2]<zt),zg(ni,Se,gt.center,At.settings,Oa.underwater,Sn==="low",ut),Fc.update(e,St,ut,gt.center,At.settings,Xn,Sn==="low"),yn?.draw(e);let s=ze.fog.density,r=ze.background,o=ze.fog.color.clone();Oa.underwater&&(ze.background=new Ot(tn()?3770517:2712434),ze.fog.color.copy(ze.background),ze.fog.density=tn()?.023:.043),Zt?.active&&(ze.fog.density*=.28),Oa.reflect(ni,Ur,Se,At.settings.universe==="rain"&&Sn!=="low"),Og(ni,At.settings,Sn),Ld&&Lw(),ze.fog.density=s,ze.fog.color.copy(o),ze.background=r}var Yc=()=>wd,yn=null;function Ow(n){return yn=n,{scene:ze,camera:Se,flock:St,view:gt,keys:jt,get actor(){return ut},get target(){return Zt?.target?.p},get eye(){return Ti&&!Qe},quality(t){Sn=t,Ss()},night(t){ii.palette(t?"night":"mist",At.settings.fog??.5)},stop(){Bn(),ut&&ut.vel.set(0,0,0)},unlock(){Le.unlock()},home(){Nr(),gt.center.set(-77,-2,19),gt.target.copy(gt.center),gt.angle=.33,gt.dist=gt.r=24,gt.yaw=.74},select(t,e){let i=St.blobs.find(s=>!s.pet&&s.d.gift===t&&s.sign===1)||St.blobs.find(s=>!s.pet&&s.d.gift===t);i&&(qo(),ts(i,!0),i.sign=1,i.fly=i.swim=i.boat=i.shading=!1,i.vel.set(0,0,0),i.p.copy(e),gt.center.copy(e),gt.target.copy(e))},warp(t){Bn(),St.metal.reset(),ut.sign=1,ut.vel.set(0,0,0),ut.p.copy(t),ut.fly=ut.boat=!1,gt.center.copy(t),gt.target.copy(t)}}}var Ee=n=>document.querySelector(n),Or=!1,qa=!1,qg=0,Ts=Ee("#ink-transition"),bs=Ts.getContext("2d"),Zc=null,zw=Array.from({length:96},(n,t)=>Math.sin(t*.7)*.06+Math.sin(t*1.9+2)*.04+Math.sin(t*4.3+5)*.025);function Zg(){Ts.width=innerWidth,Ts.height=innerHeight}function Xg(n,t){let e=Ts.width,i=Ts.height;bs.clearRect(0,0,e,i);let s=Math.hypot(e,i)*.62,r=t?s*n:s*(1-n);if(r<=1)return;let o=e/2,a=i/2;bs.beginPath();for(let c=0;c<=96;c++){let u=c/96*Math.PI*2,f=r*(1+zw[c%96]*(t?1:1.6)),h=o+Math.cos(u)*f,p=a+Math.sin(u)*f;c?bs.lineTo(h,p):bs.moveTo(h,p)}bs.closePath();let l=bs.createRadialGradient(o,a,r*.1,o,a,r);l.addColorStop(0,"#1d1b17"),l.addColorStop(.8,"#26231e"),l.addColorStop(1,"#3a362e"),bs.fillStyle=l,bs.fill()}function Jg(n){return new Promise(t=>{qa=!0,Zg(),Ts.classList.add("on");let e=qg>0,i=e?380:620,s=e?420:700,r=performance.now(),o=!1;Zc={tick(a){let l=a-r;if(l<i)Xg(Math.min(1,l/i),!0);else{o||(o=!0,n());let c=Math.min(1,(l-i)/s);Xg(c,!1),c>=1&&(bs.clearRect(0,0,Ts.width,Ts.height),Ts.classList.remove("on"),Zc=null,qa=!1,qg++,t())}}}})}async function Fw(){qa||(So(),pi(),await Jg(()=>{Ee("#workspace").classList.remove("active"),Ee("#space").classList.add("active");try{$c()}catch(n){console.error(n),Ee("#workspace").classList.add("active"),Ee("#space").classList.remove("active"),wn("\u6D1E\u5929\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684 WebGL \u652F\u6301",{seal:"\u58A8"});return}Or=!0,Ss(),zo()}))}async function Bw(){qa||(Rd(),pi(),await Jg(()=>{Ee("#space").classList.remove("active"),Ee("#workspace").classList.add("active"),Or=!1,zo()}))}var $g='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>',Yg='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';function Kg(){let n=At.settings.sound;Ee("#sound-btn").innerHTML=n?$g:Yg,Ee("#sound-btn-space").innerHTML=n?$g:Yg,Ee("#sound-btn").title=Ee("#sound-btn-space").title=n?"\u58F0\u97F3\uFF1A\u5F00\uFF08\u70B9\u51FB\u9759\u97F3\uFF09":"\u58F0\u97F3\uFF1A\u5173\uFF08\u70B9\u51FB\u5F00\u542F\uFF09"}function jg(){te(n=>{n.settings.sound=!n.settings.sound},{silent:!0}),bo(At.settings.sound),Kg(),At.settings.sound&&an(2)}function Vw(){Ee("#worry-scrim").hidden=!1,Ee("#worry-modal").hidden=!1,Ee("#worry-text").value="",setTimeout(()=>Ee("#worry-text").focus(),40)}function jc(){Ee("#worry-scrim").hidden=!0,Ee("#worry-modal").hidden=!0}function Qg(n){requestAnimationFrame(Qg),!document.hidden&&(Zc&&Zc.tick(n),(Or||qa)&&Yc()&&kd(n))}function Gw(){qm(),Kg(),bo(At.settings.sound),Ee("#enter-space").onclick=Fw,Ee("#back-work").onclick=Bw,Ee("#sound-btn").onclick=jg,Ee("#sound-btn-space").onclick=jg,document.addEventListener("open-worry",Vw),Ee("#worry-cancel").onclick=jc,Ee("#worry-scrim").onclick=jc,Ee("#worry-launch").onclick=()=>{let n=Ee("#worry-text").value.trim();if(jc(),!n){wn("\u5199\u4E0B\u4E00\u53E5\uFF0C\u518D\u5F39\u8D70\u5B83",{seal:"\u70E6"});return}Or&&Yc()&&Id()},Ee("#worry-text").addEventListener("keydown",n=>{n.key==="Enter"&&(n.ctrlKey||n.metaKey)&&Ee("#worry-launch").click(),n.key==="Escape"&&jc()}),Ee("#scene-canvas").addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("resize",()=>{Zg(),Or&&Ss()}),window.addEventListener("orientationchange",()=>setTimeout(()=>{Or&&Ss()},200)),document.addEventListener("pointerdown",()=>So(),{once:!0}),requestAnimationFrame(Qg)}Gw();location.hash!=="#original"&&(document.body.classList.add("playing-ink"),Ee("#workspace").classList.remove("active"),Ee("#space").classList.add("active"),Or=!0,$c(),Ss(),km(Dd));})();
