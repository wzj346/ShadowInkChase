(()=>{var q0=Object.defineProperty;var X0=(n,t)=>{for(var e in t)q0(n,e,{get:t[e],enumerable:!0})};var $0=0,xf=1,Y0=2;var Jp=1,j0=2,ms=3,Ys=0,Ln=1,De=2;var qs=0,_o=1,Sa=2,yf=3,vf=4,Z0=5,br=100,J0=101,K0=102,_f=103,Mf=104,Q0=200,tx=201,ex=202,nx=203,ih=204,sh=205,ix=206,sx=207,rx=208,ox=209,ax=210,lx=211,cx=212,ux=213,hx=214,dx=0,fx=1,px=2,Vl=3,mx=4,gx=5,xx=6,yx=7,Kp=0,vx=1,_x=2,Xs=0,Mx=1,wx=2,Sx=3,bx=4,Tx=5,Ex=6;var Qp=300,So=301,bo=302,rh=303,oh=304,xc=306,ah=1e3,ki=1001,lh=1002,xn=1003,wf=1004;var Tu=1005;var ui=1006,Ax=1007;var ba=1008;var $s=1009,Cx=1010,Rx=1011,Hh=1012,tm=1013,Hs=1014,Ws=1015,Ta=1016,em=1017,nm=1018,Ar=1020,Px=1021,Ui=1023,Lx=1024,Ix=1025,Cr=1026,To=1027,Dx=1028,im=1029,kx=1030,sm=1031,rm=1033,Eu=33776,Au=33777,Cu=33778,Ru=33779,Sf=35840,bf=35841,Tf=35842,Ef=35843,om=36196,Af=37492,Cf=37496,Rf=37808,Pf=37809,Lf=37810,If=37811,Df=37812,kf=37813,Uf=37814,Nf=37815,Of=37816,zf=37817,Ff=37818,Bf=37819,Vf=37820,Gf=37821,Pu=36492,Hf=36494,Wf=36495,Ux=36283,qf=36284,Xf=36285,$f=36286;var Gl=2300,Hl=2301,Lu=2302,Yf=2400,jf=2401,Zf=2402;var am=3e3,Rr=3001,Nx=3200,Ox=3201,lm=0,zx=1,hi="",un="srgb",ys="srgb-linear",Wh="display-p3",yc="display-p3-linear",Wl="linear",ze="srgb",ql="rec709",Xl="p3";var Zr=7680;var Jf=519,Fx=512,Bx=513,Vx=514,cm=515,Gx=516,Hx=517,Wx=518,qx=519,ch=35044,Ji=35048;var Kf="300 es",uh=1035,gs=2e3,$l=2001,js=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qf=1234567,va=Math.PI/180,Ea=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function Fn(n,t,e){return Math.max(t,Math.min(e,n))}function qh(n,t){return(n%t+t)%t}function Xx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $x(n,t,e){return n!==t?(e-n)/(t-n):0}function _a(n,t,e){return(1-e)*n+e*t}function Yx(n,t,e,i){return _a(n,t,1-Math.exp(-e*i))}function jx(n,t=1){return t-Math.abs(qh(n,t*2)-t)}function Zx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Jx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Kx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qx(n,t){return n+Math.random()*(t-n)}function ty(n){return n*(.5-Math.random())}function ey(n){n!==void 0&&(Qf=n);let t=Qf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ny(n){return n*va}function iy(n){return n*Ea}function hh(n){return(n&n-1)===0&&n!==0}function sy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ry(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var um={DEG2RAD:va,RAD2DEG:Ea,generateUUID:xs,clamp:Fn,euclideanModulo:qh,mapLinear:Xx,inverseLerp:$x,lerp:_a,damp:Yx,pingpong:jx,smoothstep:Zx,smootherstep:Jx,randInt:Kx,randFloat:Qx,randFloatSpread:ty,seededRandom:ey,degToRad:ny,radToDeg:iy,isPowerOfTwo:hh,ceilPowerOfTwo:sy,floorPowerOfTwo:Yl,setQuaternionFromProperEuler:ry,normalize:Le,denormalize:$i},ee=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],x=i[8],y=s[0],g=s[3],m=s[6],S=s[1],_=s[4],b=s[7],v=s[2],M=s[5],A=s[8];return r[0]=o*y+a*S+l*v,r[3]=o*g+a*_+l*M,r[6]=o*m+a*b+l*A,r[1]=c*y+h*S+f*v,r[4]=c*g+h*_+f*M,r[7]=c*m+h*b+f*A,r[2]=u*y+p*S+x*v,r[5]=u*g+p*_+x*M,r[8]=u*m+p*b+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,x=e*f+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=f*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Iu.makeScale(t,e)),this}rotate(t){return this.premultiply(Iu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Iu=new ye;function hm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function oy(){let n=jl("canvas");return n.style.display="block",n}var tp={};function Ma(n){n in tp||(tp[n]=!0,console.warn(n))}var ep=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),np=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),hl={[ys]:{transfer:Wl,primaries:ql,toReference:n=>n,fromReference:n=>n},[un]:{transfer:ze,primaries:ql,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[yc]:{transfer:Wl,primaries:Xl,toReference:n=>n.applyMatrix3(np),fromReference:n=>n.applyMatrix3(ep)},[Wh]:{transfer:ze,primaries:Xl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(np),fromReference:n=>n.applyMatrix3(ep).convertLinearToSRGB()}},ay=new Set([ys,yc]),Ie={enabled:!0,_workingColorSpace:ys,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ay.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=hl[t].toReference,s=hl[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return hl[n].primaries},getTransfer:function(n){return n===hi?Wl:hl[n].transfer}};function Mo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Du(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Jr,Zl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Jr===void 0&&(Jr=jl("canvas")),Jr.width=t.width,Jr.height=t.height;let i=Jr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Jr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mo(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mo(e[i]/255)*255):e[i]=Mo(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ly=0,Jl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=xs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ku(s[o].image)):r.push(ku(s[o]))}else r=ku(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cy=0,di=class n extends js{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ki,s=ki,r=ui,o=ba,a=Ui,l=$s,c=n.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=xs(),this.name="",this.source=new Jl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ma("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Rr?un:hi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ah:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case lh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ah:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case lh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ma("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===un?Rr:am}set encoding(t){Ma("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Rr?un:hi}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=Qp;di.DEFAULT_ANISOTROPY=1;var yn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],x=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(p+1)/2,v=(m+1)/2,M=(h+u)/4,A=(f+y)/4,D=(x+g)/4;return _>b&&_>v?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=A/i):b>v?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=D/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=A/r,s=D/r),this.set(i,s,r,e),this}let S=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(f-y)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dh=class extends js{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new yn(0,0,t,e),this.scissorTest=!1,this.viewport=new yn(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Ma("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Rr?un:hi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new di(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Jl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends dh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Kl=class extends di{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fh=class extends di{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=x,t[e+3]=y;return}if(f!==y||l!==u||c!==p||h!==x){let g=1-a,m=l*u+c*p+h*x+f*y,S=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let v=Math.sqrt(_),M=Math.atan2(v,m*S);g=Math.sin(g*M)/v,a=Math.sin(a*M)/v}let b=a*S;if(l=l*g+u*b,c=c*g+p*b,h=h*g+x*b,f=f*g+y*b,g===1-a){let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*f+l*p-c*u,t[e+1]=l*x+h*u+c*f-a*p,t[e+2]=c*x+h*p+a*u-l*f,t[e+3]=h*x-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"YXZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"ZXY":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"ZYX":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"YZX":this._x=u*h*f+c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f-u*p*x;break;case"XZY":this._x=u*h*f-c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f+u*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ct=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ip.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ip.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uu.copy(this).projectOnVector(t),this.sub(Uu)}reflect(t){return this.sub(Uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uu=new ct,ip=new Yi,Ni=class{constructor(t=new ct(1/0,1/0,1/0),e=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(t.matrixWorld),this.union(dl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ua),fl.subVectors(this.max,ua),Kr.subVectors(t.a,ua),Qr.subVectors(t.b,ua),to.subVectors(t.c,ua),zs.subVectors(Qr,Kr),Fs.subVectors(to,Qr),vr.subVectors(Kr,to);let e=[0,-zs.z,zs.y,0,-Fs.z,Fs.y,0,-vr.z,vr.y,zs.z,0,-zs.x,Fs.z,0,-Fs.x,vr.z,0,-vr.x,-zs.y,zs.x,0,-Fs.y,Fs.x,0,-vr.y,vr.x,0];return!Nu(e,Kr,Qr,to,fl)||(e=[1,0,0,0,1,0,0,0,1],!Nu(e,Kr,Qr,to,fl))?!1:(pl.crossVectors(zs,Fs),e=[pl.x,pl.y,pl.z],Nu(e,Kr,Qr,to,fl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},us=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Li=new ct,dl=new Ni,Kr=new ct,Qr=new ct,to=new ct,zs=new ct,Fs=new ct,vr=new ct,ua=new ct,fl=new ct,pl=new ct,_r=new ct;function Nu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_r.fromArray(n,r);let a=s.x*Math.abs(_r.x)+s.y*Math.abs(_r.y)+s.z*Math.abs(_r.z),l=t.dot(_r),c=e.dot(_r),h=i.dot(_r);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var uy=new Ni,ha=new ct,Ou=new ct,vs=class{constructor(t=new ct,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):uy.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ha.subVectors(t,this.center);let e=ha.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ha,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ha.copy(t.center).add(Ou)),this.expandByPoint(ha.copy(t.center).sub(Ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hs=new ct,zu=new ct,ml=new ct,Bs=new ct,Fu=new ct,gl=new ct,Bu=new ct,Eo=class{constructor(t=new ct,e=new ct(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zu.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),Bs.copy(this.origin).sub(zu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ml),a=Bs.dot(this.direction),l=-Bs.dot(ml),c=Bs.lengthSq(),h=Math.abs(1-o*o),f,u,p,x;if(h>0)if(f=o*l-a,u=o*a-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let y=1/h;f*=y,u*=y,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(zu).addScaledVector(ml,u),p}intersectSphere(t,e){hs.subVectors(t.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,i,s,r){Fu.subVectors(e,t),gl.subVectors(i,t),Bu.crossVectors(Fu,gl);let o=this.direction.dot(Bu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bs.subVectors(this.origin,t);let l=a*this.direction.dot(gl.crossVectors(Bs,gl));if(l<0)return null;let c=a*this.direction.dot(Fu.cross(Bs));if(c<0||l+c>o)return null;let h=-a*Bs.dot(Bu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,p,x,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,p,x,y,g)}set(t,e,i,s,r,o,a,l,c,h,f,u,p,x,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/eo.setFromMatrixColumn(t,0).length(),r=1/eo.setFromMatrixColumn(t,1).length(),o=1/eo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,x=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,x=c*h,y=c*f;e[0]=u+y*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,x=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,x=a*h,y=a*f;e[0]=l*h,e[4]=x*c-p,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=x*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+x,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hy,t,dy)}lookAt(t,e,i){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Vs.crossVectors(i,Qn),Vs.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Vs.crossVectors(i,Qn)),Vs.normalize(),xl.crossVectors(Qn,Vs),s[0]=Vs.x,s[4]=xl.x,s[8]=Qn.x,s[1]=Vs.y,s[5]=xl.y,s[9]=Qn.y,s[2]=Vs.z,s[6]=xl.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],x=i[2],y=i[6],g=i[10],m=i[14],S=i[3],_=i[7],b=i[11],v=i[15],M=s[0],A=s[4],D=s[8],w=s[12],E=s[1],P=s[5],T=s[9],k=s[13],I=s[2],G=s[6],K=s[10],V=s[14],j=s[3],tt=s[7],z=s[11],C=s[15];return r[0]=o*M+a*E+l*I+c*j,r[4]=o*A+a*P+l*G+c*tt,r[8]=o*D+a*T+l*K+c*z,r[12]=o*w+a*k+l*V+c*C,r[1]=h*M+f*E+u*I+p*j,r[5]=h*A+f*P+u*G+p*tt,r[9]=h*D+f*T+u*K+p*z,r[13]=h*w+f*k+u*V+p*C,r[2]=x*M+y*E+g*I+m*j,r[6]=x*A+y*P+g*G+m*tt,r[10]=x*D+y*T+g*K+m*z,r[14]=x*w+y*k+g*V+m*C,r[3]=S*M+_*E+b*I+v*j,r[7]=S*A+_*P+b*G+v*tt,r[11]=S*D+_*T+b*K+v*z,r[15]=S*w+_*k+b*V+v*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],x=t[3],y=t[7],g=t[11],m=t[15];return x*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*p-i*l*p)+y*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+g*(+e*c*f-e*a*p-r*o*f+i*o*p+r*a*h-i*c*h)+m*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],x=t[12],y=t[13],g=t[14],m=t[15],S=f*g*c-y*u*c+y*l*p-a*g*p-f*l*m+a*u*m,_=x*u*c-h*g*c-x*l*p+o*g*p+h*l*m-o*u*m,b=h*y*c-x*f*c+x*a*p-o*y*p-h*a*m+o*f*m,v=x*f*l-h*y*l-x*a*u+o*y*u+h*a*g-o*f*g,M=e*S+i*_+s*b+r*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=S*A,t[1]=(y*u*r-f*g*r-y*s*p+i*g*p+f*s*m-i*u*m)*A,t[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*m+i*l*m)*A,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*p-i*l*p)*A,t[4]=_*A,t[5]=(h*g*r-x*u*r+x*s*p-e*g*p-h*s*m+e*u*m)*A,t[6]=(x*l*r-o*g*r-x*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*A,t[8]=b*A,t[9]=(x*f*r-h*y*r-x*i*p+e*y*p+h*i*m-e*f*m)*A,t[10]=(o*y*r-x*a*r+x*i*c-e*y*c-o*i*m+e*a*m)*A,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*p-e*a*p)*A,t[12]=v*A,t[13]=(h*y*s-x*f*s+x*i*u-e*y*u-h*i*g+e*f*g)*A,t[14]=(x*a*s-o*y*s-x*i*l+e*y*l+o*i*g-e*a*g)*A,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,x=r*f,y=o*h,g=o*f,m=a*f,S=l*c,_=l*h,b=l*f,v=i.x,M=i.y,A=i.z;return s[0]=(1-(y+m))*v,s[1]=(p+b)*v,s[2]=(x-_)*v,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(u+m))*M,s[6]=(g+S)*M,s[7]=0,s[8]=(x+_)*A,s[9]=(g-S)*A,s[10]=(1-(u+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=eo.set(s[0],s[1],s[2]).length(),o=eo.set(s[4],s[5],s[6]).length(),a=eo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);let c=1/r,h=1/o,f=1/a;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,e.setFromRotationMatrix(Ii),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=gs){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,x;if(a===gs)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$l)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=gs){let l=this.elements,c=1/(e-t),h=1/(i-s),f=1/(o-r),u=(e+t)*c,p=(i+s)*h,x,y;if(a===gs)x=(o+r)*f,y=-2*f;else if(a===$l)x=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},eo=new ct,Ii=new _e,hy=new ct(0,0,0),dy=new ct(1,1,1),Vs=new ct,xl=new ct,Qn=new ct,sp=new _e,rp=new Yi,Ql=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rp.setFromEuler(this),this.setFromQuaternion(rp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ql.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fy=0,op=new ct,no=new Yi,ds=new _e,yl=new ct,da=new ct,py=new ct,my=new Yi,ap=new ct(1,0,0),lp=new ct(0,1,0),cp=new ct(0,0,1),gy={type:"added"},xy={type:"removed"},Re=class n extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new ct,e=new Ql,i=new Yi,s=new ct(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ye}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return no.setFromAxisAngle(t,e),this.quaternion.multiply(no),this}rotateOnWorldAxis(t,e){return no.setFromAxisAngle(t,e),this.quaternion.premultiply(no),this}rotateX(t){return this.rotateOnAxis(ap,t)}rotateY(t){return this.rotateOnAxis(lp,t)}rotateZ(t){return this.rotateOnAxis(cp,t)}translateOnAxis(t,e){return op.copy(t).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ap,t)}translateY(t){return this.translateOnAxis(lp,t)}translateZ(t){return this.translateOnAxis(cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yl.copy(t):yl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(da,yl,this.up):ds.lookAt(yl,da,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),no.setFromRotationMatrix(ds),this.quaternion.premultiply(no.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(gy)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xy)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,py),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,my,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Re.DEFAULT_UP=new ct(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=new ct,fs=new ct,Vu=new ct,ps=new ct,io=new ct,so=new ct,up=new ct,Gu=new ct,Hu=new ct,Wu=new ct,vl=!1,Er=class n{constructor(t=new ct,e=new ct,i=new ct){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Di.subVectors(s,e),fs.subVectors(i,e),Vu.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(fs),l=Di.dot(Vu),c=fs.dot(fs),h=fs.dot(Vu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getUV(t,e,i,s,r,o,a,l){return vl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vl=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static isFrontFacing(t,e,i,s){return Di.subVectors(i,e),fs.subVectors(t,e),Di.cross(fs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Di.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return vl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),vl=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;io.subVectors(s,i),so.subVectors(r,i),Gu.subVectors(t,i);let l=io.dot(Gu),c=so.dot(Gu);if(l<=0&&c<=0)return e.copy(i);Hu.subVectors(t,s);let h=io.dot(Hu),f=so.dot(Hu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(io,o);Wu.subVectors(t,r);let p=io.dot(Wu),x=so.dot(Wu);if(x>=0&&p<=x)return e.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(so,a);let g=h*x-p*f;if(g<=0&&f-h>=0&&p-x>=0)return up.subVectors(r,s),a=(f-h)/(f-h+(p-x)),e.copy(s).addScaledVector(up,a);let m=1/(g+y+u);return o=y*m,a=u*m,e.copy(i).addScaledVector(io,o).addScaledVector(so,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},_l={h:0,s:0,l:0};function qu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=qh(t,1),e=Fn(e,0,1),i=Fn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=qu(o,r,t+1/3),this.g=qu(o,r,t),this.b=qu(o,r,t-1/3)}return Ie.toWorkingColorSpace(this,s),this}setStyle(t,e=un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let i=dm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mo(t.r),this.g=Mo(t.g),this.b=Mo(t.b),this}copyLinearToSRGB(t){return this.r=Du(t.r),this.g=Du(t.g),this.b=Du(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return Ie.fromWorkingColorSpace(Pn.copy(this),t),Math.round(Fn(Pn.r*255,0,255))*65536+Math.round(Fn(Pn.g*255,0,255))*256+Math.round(Fn(Pn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.fromWorkingColorSpace(Pn.copy(this),e);let i=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=un){Ie.fromWorkingColorSpace(Pn.copy(this),t);let e=Pn.r,i=Pn.g,s=Pn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gs),this.setHSL(Gs.h+t,Gs.s+e,Gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gs),t.getHSL(_l);let i=_a(Gs.h,_l.h,e),s=_a(Gs.s,_l.s,e),r=_a(Gs.l,_l.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Wt;Wt.NAMES=dm;var yy=0,ji=class extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=_o,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(i.blending=this.blending),this.side!==Ys&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ih&&(i.blendSrc=this.blendSrc),this.blendDst!==sh&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ae=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Kp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new ct,Ml=new ee,Ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ch,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ws,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ml.fromBufferAttribute(this,e),Ml.applyMatrix3(t),this.setXY(e,Ml.x,Ml.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ch&&(t.usage=this.usage),t}};var tc=class extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ec=class extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Me=class extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}};var vy=0,ci=new _e,Xu=new Re,ro=new ct,ti=new Ni,fa=new Ni,gn=new ct,Fe=class n extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hm(t)?ec:tc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return Xu.lookAt(t),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Me(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ct,1/0);return}if(t){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(ti.min,fa.min),ti.expandByPoint(gn),gn.addVectors(ti.max,fa.max),ti.expandByPoint(gn)):(ti.expandByPoint(fa.min),ti.expandByPoint(fa.max))}ti.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gn.fromBufferAttribute(a,c),l&&(ro.fromBufferAttribute(t,c),gn.add(ro)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new ct,h[E]=new ct;let f=new ct,u=new ct,p=new ct,x=new ee,y=new ee,g=new ee,m=new ct,S=new ct;function _(E,P,T){f.fromArray(s,E*3),u.fromArray(s,P*3),p.fromArray(s,T*3),x.fromArray(o,E*2),y.fromArray(o,P*2),g.fromArray(o,T*2),u.sub(f),p.sub(f),y.sub(x),g.sub(x);let k=1/(y.x*g.y-g.x*y.y);isFinite(k)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(p,-y.y).multiplyScalar(k),S.copy(p).multiplyScalar(y.x).addScaledVector(u,-g.x).multiplyScalar(k),c[E].add(m),c[P].add(m),c[T].add(m),h[E].add(S),h[P].add(S),h[T].add(S))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let E=0,P=b.length;E<P;++E){let T=b[E],k=T.start,I=T.count;for(let G=k,K=k+I;G<K;G+=3)_(i[G+0],i[G+1],i[G+2])}let v=new ct,M=new ct,A=new ct,D=new ct;function w(E){A.fromArray(r,E*3),D.copy(A);let P=c[E];v.copy(P),v.sub(A.multiplyScalar(A.dot(P))).normalize(),M.crossVectors(D,P);let k=M.dot(h[E])<0?-1:1;l[E*4]=v.x,l[E*4+1]=v.y,l[E*4+2]=v.z,l[E*4+3]=k}for(let E=0,P=b.length;E<P;++E){let T=b[E],k=T.start,I=T.count;for(let G=k,K=k+I;G<K;G+=3)w(i[G+0]),w(i[G+1]),w(i[G+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new ct,r=new ct,o=new ct,a=new ct,l=new ct,c=new ct,h=new ct,f=new ct;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let m=0;m<h;m++)u[x++]=c[p++]}return new Ye(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hp=new _e,Mr=new Eo,wl=new vs,dp=new ct,oo=new ct,ao=new ct,lo=new ct,$u=new ct,Sl=new ct,bl=new ee,Tl=new ee,El=new ee,fp=new ct,pp=new ct,mp=new ct,Al=new ct,Cl=new ct,Zt=class extends Re{constructor(t=new Fe,e=new ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&($u.fromBufferAttribute(f,t),o?Sl.addScaledVector($u,h):Sl.addScaledVector($u.sub(e),h))}e.add(Sl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(r),Mr.copy(t.ray).recast(t.near),!(wl.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(wl,dp)===null||Mr.origin.distanceToSquared(dp)>(t.far-t.near)**2))&&(hp.copy(r).invert(),Mr.copy(t.ray).applyMatrix4(hp),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let g=u[x],m=o[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=S,v=_;b<v;b+=3){let M=a.getX(b),A=a.getX(b+1),D=a.getX(b+2);s=Rl(this,m,t,i,c,h,f,M,A,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let S=a.getX(g),_=a.getX(g+1),b=a.getX(g+2);s=Rl(this,o,t,i,c,h,f,S,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let g=u[x],m=o[g.materialIndex],S=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=S,v=_;b<v;b+=3){let M=b,A=b+1,D=b+2;s=Rl(this,m,t,i,c,h,f,M,A,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,m=y;g<m;g+=3){let S=g,_=g+1,b=g+2;s=Rl(this,o,t,i,c,h,f,S,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function _y(n,t,e,i,s,r,o,a){let l;if(t.side===Ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ys,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Cl);return c<e.near||c>e.far?null:{distance:c,point:Cl.clone(),object:n}}function Rl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,oo),n.getVertexPosition(l,ao),n.getVertexPosition(c,lo);let h=_y(n,t,e,i,oo,ao,lo,Al);if(h){s&&(bl.fromBufferAttribute(s,a),Tl.fromBufferAttribute(s,l),El.fromBufferAttribute(s,c),h.uv=Er.getInterpolation(Al,oo,ao,lo,bl,Tl,El,new ee)),r&&(bl.fromBufferAttribute(r,a),Tl.fromBufferAttribute(r,l),El.fromBufferAttribute(r,c),h.uv1=Er.getInterpolation(Al,oo,ao,lo,bl,Tl,El,new ee),h.uv2=h.uv1),o&&(fp.fromBufferAttribute(o,a),pp.fromBufferAttribute(o,l),mp.fromBufferAttribute(o,c),h.normal=Er.getInterpolation(Al,oo,ao,lo,fp,pp,mp,new ct),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new ct,materialIndex:0};Er.getNormal(oo,ao,lo,f.normal),h.face=f}return h}var Bn=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(f,2));function x(y,g,m,S,_,b,v,M,A,D,w){let E=b/A,P=v/D,T=b/2,k=v/2,I=M/2,G=A+1,K=D+1,V=0,j=0,tt=new ct;for(let z=0;z<K;z++){let C=z*P-k;for(let N=0;N<G;N++){let O=N*E-T;tt[y]=O*S,tt[g]=C*_,tt[m]=I,c.push(tt.x,tt.y,tt.z),tt[y]=0,tt[g]=0,tt[m]=M>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(N/A),f.push(1-z/D),V+=1}}for(let z=0;z<D;z++)for(let C=0;C<A;C++){let N=u+C+G*z,O=u+C+G*(z+1),H=u+(C+1)+G*(z+1),Z=u+(C+1)+G*z;l.push(N,O,Z),l.push(O,H,Z),j+=6}a.addGroup(p,j,w),p+=j,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ao(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function zn(n){let t={};for(let e=0;e<n.length;e++){let i=Ao(n[e]);for(let s in i)t[s]=i[s]}return t}function My(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fm(n){return n.getRenderTarget()===null?n.outputColorSpace:Ie.workingColorSpace}var wy={clone:Ao,merge:zn},Sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,by=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sy,this.fragmentShader=by,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ao(t.uniforms),this.uniformsGroups=My(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},nc=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=gs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sn=class extends nc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(va*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},co=-90,uo=1,ph=class extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(co,uo,t,e);s.layers=this.layers,this.add(s);let r=new Sn(co,uo,t,e);r.layers=this.layers,this.add(r);let o=new Sn(co,uo,t,e);o.layers=this.layers,this.add(o);let a=new Sn(co,uo,t,e);a.layers=this.layers,this.add(a);let l=new Sn(co,uo,t,e);l.layers=this.layers,this.add(l);let c=new Sn(co,uo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$l)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ic=class extends di{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:So,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mh=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Ma("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Rr?un:hi),this.texture=new ic(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:qs});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ba&&(e.minFilter=ui),new ph(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Yu=new ct,Ty=new ct,Ey=new ye,Xn=class{constructor(t=new ct(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yu.subVectors(i,e).cross(Ty.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ey.getNormalMatrix(t),s=this.coplanarPoint(Yu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new vs,Pl=new ct,Ca=class{constructor(t=new Xn,e=new Xn,i=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gs){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],x=s[9],y=s[10],g=s[11],m=s[12],S=s[13],_=s[14],b=s[15];if(i[0].setComponents(l-r,u-c,g-p,b-m).normalize(),i[1].setComponents(l+r,u+c,g+p,b+m).normalize(),i[2].setComponents(l+o,u+h,g+x,b+S).normalize(),i[3].setComponents(l-o,u-h,g-x,b-S).normalize(),i[4].setComponents(l-a,u-f,g-y,b-_).normalize(),e===gs)i[5].setComponents(l+a,u+f,g+y,b+_).normalize();else if(e===$l)i[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){return wr.center.set(0,0,0),wr.radius=.7071067811865476,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Pl.x=s.normal.x>0?t.max.x:t.min.x,Pl.y=s.normal.y>0?t.max.y:t.min.y,Pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ay(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let f=c.array,u=c.usage,p=f.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,f,u),c.onUploadCallback();let y;if(f instanceof Float32Array)y=n.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=n.SHORT;else if(f instanceof Uint32Array)y=n.UNSIGNED_INT;else if(f instanceof Int32Array)y=n.INT;else if(f instanceof Int8Array)y=n.BYTE;else if(f instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,f){let u=h.array,p=h._updateRange,x=h.updateRanges;if(n.bindBuffer(f,c),p.count===-1&&x.length===0&&n.bufferSubData(f,0,u),x.length!==0){for(let y=0,g=x.length;y<g;y++){let m=x[y];e?n.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):n.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):n.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,s(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var vn=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],x=[],y=[],g=[];for(let m=0;m<h;m++){let S=m*u-o;for(let _=0;_<c;_++){let b=_*f-r;x.push(b,-S,0),y.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let _=S+c*m,b=S+c*(m+1),v=S+1+c*(m+1),M=S+1+c*m;p.push(_,b,M),p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new Me(x,3)),this.setAttribute("normal",new Me(y,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Cy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ry=`#ifdef USE_ALPHAHASH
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
#endif`,Py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ly=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iy=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Dy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ky=`#ifdef USE_AOMAP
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
#endif`,Uy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ny=`#ifdef USE_BATCHING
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
#endif`,Oy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,By=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vy=`#ifdef USE_IRIDESCENCE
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
#endif`,Gy=`#ifdef USE_BUMPMAP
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
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$y=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Jy=`#define PI 3.141592653589793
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
} // validated`,Ky=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qy=`vec3 transformedNormal = objectNormal;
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
#endif`,tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",rv=`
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
}`,ov=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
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
#endif`,hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mv=`#ifdef USE_GRADIENTMAP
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
}`,gv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_v=`uniform bool receiveShadow;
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
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ev=`PhysicalMaterial material;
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
#endif`,Av=`struct PhysicalMaterial {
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
}`,Cv=`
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
#endif`,Rv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,kv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ov=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zv=`#if defined( USE_POINTS_UV )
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
#endif`,Fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gv=`#ifdef USE_MORPHNORMALS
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
#endif`,Hv=`#ifdef USE_MORPHTARGETS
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
#endif`,Wv=`#ifdef USE_MORPHTARGETS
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
#endif`,qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zv=`#ifdef USE_NORMALMAP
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
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d1=`float getShadowMask() {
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
}`,f1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,U1=`#define DISTANCE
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
}`,N1=`#define DISTANCE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`uniform float scale;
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
}`,B1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#define LAMBERT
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
}`,W1=`#define LAMBERT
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
}`,q1=`#define MATCAP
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
}`,X1=`#define MATCAP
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
}`,$1=`#define NORMAL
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
}`,Y1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,Z1=`#define PHONG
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
}`,J1=`#define STANDARD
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
}`,K1=`#define STANDARD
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
}`,Q1=`#define TOON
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
}`,t_=`#define TOON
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
}`,e_=`uniform float size;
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#include <common>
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
}`,s_=`uniform vec3 color;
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
}`,r_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Cy,alphahash_pars_fragment:Ry,alphamap_fragment:Py,alphamap_pars_fragment:Ly,alphatest_fragment:Iy,alphatest_pars_fragment:Dy,aomap_fragment:ky,aomap_pars_fragment:Uy,batching_pars_vertex:Ny,batching_vertex:Oy,begin_vertex:zy,beginnormal_vertex:Fy,bsdfs:By,iridescence_fragment:Vy,bumpmap_pars_fragment:Gy,clipping_planes_fragment:Hy,clipping_planes_pars_fragment:Wy,clipping_planes_pars_vertex:qy,clipping_planes_vertex:Xy,color_fragment:$y,color_pars_fragment:Yy,color_pars_vertex:jy,color_vertex:Zy,common:Jy,cube_uv_reflection_fragment:Ky,defaultnormal_vertex:Qy,displacementmap_pars_vertex:tv,displacementmap_vertex:ev,emissivemap_fragment:nv,emissivemap_pars_fragment:iv,colorspace_fragment:sv,colorspace_pars_fragment:rv,envmap_fragment:ov,envmap_common_pars_fragment:av,envmap_pars_fragment:lv,envmap_pars_vertex:cv,envmap_physical_pars_fragment:Mv,envmap_vertex:uv,fog_vertex:hv,fog_pars_vertex:dv,fog_fragment:fv,fog_pars_fragment:pv,gradientmap_pars_fragment:mv,lightmap_fragment:gv,lightmap_pars_fragment:xv,lights_lambert_fragment:yv,lights_lambert_pars_fragment:vv,lights_pars_begin:_v,lights_toon_fragment:wv,lights_toon_pars_fragment:Sv,lights_phong_fragment:bv,lights_phong_pars_fragment:Tv,lights_physical_fragment:Ev,lights_physical_pars_fragment:Av,lights_fragment_begin:Cv,lights_fragment_maps:Rv,lights_fragment_end:Pv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Dv,logdepthbuf_vertex:kv,map_fragment:Uv,map_pars_fragment:Nv,map_particle_fragment:Ov,map_particle_pars_fragment:zv,metalnessmap_fragment:Fv,metalnessmap_pars_fragment:Bv,morphcolor_vertex:Vv,morphnormal_vertex:Gv,morphtarget_pars_vertex:Hv,morphtarget_vertex:Wv,normal_fragment_begin:qv,normal_fragment_maps:Xv,normal_pars_fragment:$v,normal_pars_vertex:Yv,normal_vertex:jv,normalmap_pars_fragment:Zv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:Kv,clearcoat_pars_fragment:Qv,iridescence_pars_fragment:t1,opaque_fragment:e1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:s1,dithering_fragment:r1,dithering_pars_fragment:o1,roughnessmap_fragment:a1,roughnessmap_pars_fragment:l1,shadowmap_pars_fragment:c1,shadowmap_pars_vertex:u1,shadowmap_vertex:h1,shadowmask_pars_fragment:d1,skinbase_vertex:f1,skinning_pars_vertex:p1,skinning_vertex:m1,skinnormal_vertex:g1,specularmap_fragment:x1,specularmap_pars_fragment:y1,tonemapping_fragment:v1,tonemapping_pars_fragment:_1,transmission_fragment:M1,transmission_pars_fragment:w1,uv_pars_fragment:S1,uv_pars_vertex:b1,uv_vertex:T1,worldpos_vertex:E1,background_vert:A1,background_frag:C1,backgroundCube_vert:R1,backgroundCube_frag:P1,cube_vert:L1,cube_frag:I1,depth_vert:D1,depth_frag:k1,distanceRGBA_vert:U1,distanceRGBA_frag:N1,equirect_vert:O1,equirect_frag:z1,linedashed_vert:F1,linedashed_frag:B1,meshbasic_vert:V1,meshbasic_frag:G1,meshlambert_vert:H1,meshlambert_frag:W1,meshmatcap_vert:q1,meshmatcap_frag:X1,meshnormal_vert:$1,meshnormal_frag:Y1,meshphong_vert:j1,meshphong_frag:Z1,meshphysical_vert:J1,meshphysical_frag:K1,meshtoon_vert:Q1,meshtoon_frag:t_,points_vert:e_,points_frag:n_,shadow_vert:i_,shadow_frag:s_,sprite_vert:r_,sprite_frag:o_},Ut={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Xi={basic:{uniforms:zn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:zn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Wt(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:zn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:zn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:zn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Wt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:zn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:zn([Ut.points,Ut.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:zn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:zn([Ut.common,Ut.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:zn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:zn([Ut.sprite,Ut.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:zn([Ut.common,Ut.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:zn([Ut.lights,Ut.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Xi.physical={uniforms:zn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Ll={r:0,b:0,g:0};function a_(n,t,e,i,s,r,o){let a=new Wt(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function x(g,m){let S=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===xc)?(h===void 0&&(h=new Zt(new Bn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ao(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Ie.getTransfer(_.colorSpace)!==ze,(f!==_||u!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Zt(new vn(2,2),new an({name:"BackgroundMaterial",uniforms:Ao(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(_.colorSpace)!==ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function y(g,m){g.getRGB(Ll,fm(n)),i.buffers.color.setClear(Ll.r,Ll.g,Ll.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),l=m,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,y(a,l)},render:x}}function l_(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=g(null),c=l,h=!1;function f(I,G,K,V,j){let tt=!1;if(o){let z=y(V,K,G);c!==z&&(c=z,p(c.object)),tt=m(I,V,K,j),tt&&S(I,V,K,j)}else{let z=G.wireframe===!0;(c.geometry!==V.id||c.program!==K.id||c.wireframe!==z)&&(c.geometry=V.id,c.program=K.id,c.wireframe=z,tt=!0)}j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(tt||h)&&(h=!1,D(I,G,K,V),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function x(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function y(I,G,K){let V=K.wireframe===!0,j=a[I.id];j===void 0&&(j={},a[I.id]=j);let tt=j[G.id];tt===void 0&&(tt={},j[G.id]=tt);let z=tt[V];return z===void 0&&(z=g(u()),tt[V]=z),z}function g(I){let G=[],K=[],V=[];for(let j=0;j<s;j++)G[j]=0,K[j]=0,V[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:K,attributeDivisors:V,object:I,attributes:{},index:null}}function m(I,G,K,V){let j=c.attributes,tt=G.attributes,z=0,C=K.getAttributes();for(let N in C)if(C[N].location>=0){let H=j[N],Z=tt[N];if(Z===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),H===void 0||H.attribute!==Z||Z&&H.data!==Z.data)return!0;z++}return c.attributesNum!==z||c.index!==V}function S(I,G,K,V){let j={},tt=G.attributes,z=0,C=K.getAttributes();for(let N in C)if(C[N].location>=0){let H=tt[N];H===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));let Z={};Z.attribute=H,H&&H.data&&(Z.data=H.data),j[N]=Z,z++}c.attributes=j,c.attributesNum=z,c.index=V}function _(){let I=c.newAttributes;for(let G=0,K=I.length;G<K;G++)I[G]=0}function b(I){v(I,0)}function v(I,G){let K=c.newAttributes,V=c.enabledAttributes,j=c.attributeDivisors;K[I]=1,V[I]===0&&(n.enableVertexAttribArray(I),V[I]=1),j[I]!==G&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,G),j[I]=G)}function M(){let I=c.newAttributes,G=c.enabledAttributes;for(let K=0,V=G.length;K<V;K++)G[K]!==I[K]&&(n.disableVertexAttribArray(K),G[K]=0)}function A(I,G,K,V,j,tt,z){z===!0?n.vertexAttribIPointer(I,G,K,j,tt):n.vertexAttribPointer(I,G,K,V,j,tt)}function D(I,G,K,V){if(i.isWebGL2===!1&&(I.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let j=V.attributes,tt=K.getAttributes(),z=G.defaultAttributeValues;for(let C in tt){let N=tt[C];if(N.location>=0){let O=j[C];if(O===void 0&&(C==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),C==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){let H=O.normalized,Z=O.itemSize,pt=e.get(O);if(pt===void 0)continue;let Mt=pt.buffer,Lt=pt.type,_t=pt.bytesPerElement,Pt=i.isWebGL2===!0&&(Lt===n.INT||Lt===n.UNSIGNED_INT||O.gpuType===tm);if(O.isInterleavedBufferAttribute){let Vt=O.data,dt=Vt.stride,de=O.offset;if(Vt.isInstancedInterleavedBuffer){for(let zt=0;zt<N.locationSize;zt++)v(N.location+zt,Vt.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Vt.meshPerAttribute*Vt.count)}else for(let zt=0;zt<N.locationSize;zt++)b(N.location+zt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let zt=0;zt<N.locationSize;zt++)A(N.location+zt,Z/N.locationSize,Lt,H,dt*_t,(de+Z/N.locationSize*zt)*_t,Pt)}else{if(O.isInstancedBufferAttribute){for(let Vt=0;Vt<N.locationSize;Vt++)v(N.location+Vt,O.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Vt=0;Vt<N.locationSize;Vt++)b(N.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let Vt=0;Vt<N.locationSize;Vt++)A(N.location+Vt,Z/N.locationSize,Lt,H,Z*_t,Z/N.locationSize*Vt*_t,Pt)}}else if(z!==void 0){let H=z[C];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(N.location,H);break;case 3:n.vertexAttrib3fv(N.location,H);break;case 4:n.vertexAttrib4fv(N.location,H);break;default:n.vertexAttrib1fv(N.location,H)}}}}M()}function w(){T();for(let I in a){let G=a[I];for(let K in G){let V=G[K];for(let j in V)x(V[j].object),delete V[j];delete G[K]}delete a[I]}}function E(I){if(a[I.id]===void 0)return;let G=a[I.id];for(let K in G){let V=G[K];for(let j in V)x(V[j].object),delete V[j];delete G[K]}delete a[I.id]}function P(I){for(let G in a){let K=a[G];if(K[I.id]===void 0)continue;let V=K[I.id];for(let j in V)x(V[j].object),delete V[j];delete K[I.id]}}function T(){k(),h=!0,c!==l&&(c=l,p(c.object))}function k(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:T,resetDefaultState:k,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:b,disableUnusedAttributes:M}}function c_(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,f){n.drawArrays(r,h,f),e.update(f,r,1)}function l(h,f,u){if(u===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,f,u),e.update(f,r,u)}function c(h,f,u){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<u;x++)this.render(h[x],f[x]);else{p.multiDrawArraysWEBGL(r,h,0,f,0,u);let x=0;for(let y=0;y<u;y++)x+=f[y];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function u_(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=u>0,b=o||t.has("OES_texture_float"),v=_&&b,M=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:S,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:v,maxSamples:M}}function h_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Xn,a=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let S=r?0:i,_=S*4,b=m.clippingState||null;l.value=b,b=h(x,u,_,p);for(let v=0;v!==_;++v)b[v]=e[v];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let m=p+y*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=p;_!==y;++_,b+=4)o.copy(f[_]).applyMatrix4(S,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function d_(n){let t=new WeakMap;function e(o,a){return a===rh?o.mapping=So:a===oh&&(o.mapping=bo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===rh||a===oh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mh(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Co=class extends nc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yo=4,gp=[.125,.215,.35,.446,.526,.582],Tr=20,ju=new Co,xp=new Wt,Zu=null,Ju=0,Ku=0,Sr=(1+Math.sqrt(5))/2,ho=1/Sr,yp=[new ct(1,1,1),new ct(-1,1,1),new ct(1,1,-1),new ct(-1,1,-1),new ct(0,Sr,ho),new ct(0,Sr,-ho),new ct(ho,0,Sr),new ct(-ho,0,Sr),new ct(Sr,ho,0),new ct(-Sr,ho,0)],sc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Zu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zu,Ju,Ku),t.scissorTest=!1,Il(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===So||t.mapping===bo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zu=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Ta,format:Ui,colorSpace:ys,depthBuffer:!1},s=vp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f_(r)),this._blurMaterial=p_(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,ju)}_sceneToCubeUV(t,e,i,s){let a=new Sn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(xp),h.toneMapping=Xs,h.autoClear=!1;let p=new ae({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),x=new Zt(new Bn,p),y=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,y=!0):(p.color.copy(xp),y=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Il(s,S*_,m>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===So||t.mapping===bo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_p());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Il(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ju)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yp[(s-1)%yp.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Zt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Tr-1),y=r/x,g=isFinite(r)?1+Math.floor(h*y):Tr;g>Tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Tr}`);let m=[],S=0;for(let A=0;A<Tr;++A){let D=A/y,w=Math.exp(-D*D/2);m.push(w),A===0?S+=w:A<g&&(S+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/S;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=x,u.mipInt.value=_-i;let b=this._sizeLods[s],v=3*b*(s>_-yo?s-_+yo:0),M=4*(this._cubeSize-b);Il(e,v,M,3*b,2*b),l.setRenderTarget(e),l.render(f,ju)}};function f_(n){let t=[],e=[],i=[],s=n,r=n-yo+1+gp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-yo?l=gp[o-n+yo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,x=6,y=3,g=2,m=1,S=new Float32Array(y*x*p),_=new Float32Array(g*x*p),b=new Float32Array(m*x*p);for(let M=0;M<p;M++){let A=M%3*2/3-1,D=M>2?0:-1,w=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];S.set(w,y*x*M),_.set(u,g*x*M);let E=[M,M,M,M,M,M];b.set(E,m*x*M)}let v=new Fe;v.setAttribute("position",new Ye(S,y)),v.setAttribute("uv",new Ye(_,g)),v.setAttribute("faceIndex",new Ye(b,m)),t.push(v),s>yo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vp(n,t,e){let i=new ei(n,t,e);return i.texture.mapping=xc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Il(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function p_(n,t,e){let i=new Float32Array(Tr),s=new ct(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function _p(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Mp(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function m_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===rh||l===oh,h=l===So||l===bo;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new sc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new sc(n));let u=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function g_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function x_(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let y=u.morphAttributes[x];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let x in u)t.update(u[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let y=p[x];for(let g=0,m=y.length;g<m;g++)t.update(y[g],n.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let S=p.array;y=p.version;for(let _=0,b=S.length;_<b;_+=3){let v=S[_+0],M=S[_+1],A=S[_+2];u.push(v,M,M,A,A,v)}}else if(x!==void 0){let S=x.array;y=x.version;for(let _=0,b=S.length/3-1;_<b;_+=3){let v=_+0,M=_+1,A=_+2;u.push(v,M,M,A,A,v)}}else return;let g=new(hm(u)?ec:tc)(u,1);g.version=y;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function y_(n,t,e,i){let s=i.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,x){n.drawElements(r,x,a,p*l),e.update(x,r,1)}function f(p,x,y){if(y===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,x,a,p*l,y),e.update(x,r,y)}function u(p,x,y){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<y;m++)this.render(p[m]/l,x[m]);else{g.multiDrawElementsWEBGL(r,x,0,a,p,0,y);let m=0;for(let S=0;S<y;S++)m+=x[S];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function v_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function __(n,t){return n[0]-t[0]}function M_(n,t){return Math.abs(t[1])-Math.abs(n[1])}function w_(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new yn,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,y=r.get(h);if(y===void 0||y.count!==x){let I=function(){T.dispose(),r.delete(h),h.removeEventListener("dispose",I)};y!==void 0&&y.texture.dispose();let S=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],D=0;S===!0&&(D=1),_===!0&&(D=2),b===!0&&(D=3);let w=h.attributes.position.count*D,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let P=new Float32Array(w*E*4*x),T=new Kl(P,w,E,x);T.type=Ws,T.needsUpdate=!0;let k=D*4;for(let G=0;G<x;G++){let K=v[G],V=M[G],j=A[G],tt=w*E*4*G;for(let z=0;z<K.count;z++){let C=z*k;S===!0&&(o.fromBufferAttribute(K,z),P[tt+C+0]=o.x,P[tt+C+1]=o.y,P[tt+C+2]=o.z,P[tt+C+3]=0),_===!0&&(o.fromBufferAttribute(V,z),P[tt+C+4]=o.x,P[tt+C+5]=o.y,P[tt+C+6]=o.z,P[tt+C+7]=0),b===!0&&(o.fromBufferAttribute(j,z),P[tt+C+8]=o.x,P[tt+C+9]=o.y,P[tt+C+10]=o.z,P[tt+C+11]=j.itemSize===4?o.w:1)}}y={count:x,texture:T,size:new ee(w,E)},r.set(h,y),h.addEventListener("dispose",I)}let g=0;for(let S=0;S<u.length;S++)g+=u[S];let m=h.morphTargetsRelative?1:1-g;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",u),f.getUniforms().setValue(n,"morphTargetsTexture",y.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let p=u===void 0?0:u.length,x=i[h.id];if(x===void 0||x.length!==p){x=[];for(let _=0;_<p;_++)x[_]=[_,0];i[h.id]=x}for(let _=0;_<p;_++){let b=x[_];b[0]=_,b[1]=u[_]}x.sort(M_);for(let _=0;_<8;_++)_<p&&x[_][1]?(a[_][0]=x[_][0],a[_][1]=x[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(__);let y=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let b=a[_],v=b[0],M=b[1];v!==Number.MAX_SAFE_INTEGER&&M?(y&&h.getAttribute("morphTarget"+_)!==y[v]&&h.setAttribute("morphTarget"+_,y[v]),g&&h.getAttribute("morphNormal"+_)!==g[v]&&h.setAttribute("morphNormal"+_,g[v]),s[_]=M,m+=M):(y&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),g&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let S=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",S),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function S_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var rc=class extends di{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Cr,h!==Cr&&h!==To)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Cr&&(i=Hs),i===void 0&&h===To&&(i=Ar),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mm=new di,gm=new rc(1,1);gm.compareFunction=cm;var xm=new Kl,ym=new fh,vm=new ic,wp=[],Sp=[],bp=new Float32Array(16),Tp=new Float32Array(9),Ep=new Float32Array(4);function Lo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vc(n,t){let e=Sp[t];e===void 0&&(e=new Int32Array(t),Sp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function b_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function C_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,i))return;Ep.set(i),n.uniformMatrix2fv(this.addr,!1,Ep),dn(e,i)}}function R_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,i))return;Tp.set(i),n.uniformMatrix3fv(this.addr,!1,Tp),dn(e,i)}}function P_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,i))return;bp.set(i),n.uniformMatrix4fv(this.addr,!1,bp),dn(e,i)}}function L_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function D_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function U_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function F_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?gm:mm;e.setTexture2D(t||r,s)}function B_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ym,s)}function V_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vm,s)}function G_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xm,s)}function H_(n){switch(n){case 5126:return b_;case 35664:return T_;case 35665:return E_;case 35666:return A_;case 35674:return C_;case 35675:return R_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return I_;case 35668:case 35672:return D_;case 35669:case 35673:return k_;case 5125:return U_;case 36294:return N_;case 36295:return O_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}function W_(n,t){n.uniform1fv(this.addr,t)}function q_(n,t){let e=Lo(t,this.size,2);n.uniform2fv(this.addr,e)}function X_(n,t){let e=Lo(t,this.size,3);n.uniform3fv(this.addr,e)}function $_(n,t){let e=Lo(t,this.size,4);n.uniform4fv(this.addr,e)}function Y_(n,t){let e=Lo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function j_(n,t){let e=Lo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Z_(n,t){let e=Lo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function J_(n,t){n.uniform1iv(this.addr,t)}function K_(n,t){n.uniform2iv(this.addr,t)}function Q_(n,t){n.uniform3iv(this.addr,t)}function tM(n,t){n.uniform4iv(this.addr,t)}function eM(n,t){n.uniform1uiv(this.addr,t)}function nM(n,t){n.uniform2uiv(this.addr,t)}function iM(n,t){n.uniform3uiv(this.addr,t)}function sM(n,t){n.uniform4uiv(this.addr,t)}function rM(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mm,r[o])}function oM(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ym,r[o])}function aM(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vm,r[o])}function lM(n,t,e){let i=this.cache,s=t.length,r=vc(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xm,r[o])}function cM(n){switch(n){case 5126:return W_;case 35664:return q_;case 35665:return X_;case 35666:return $_;case 35674:return Y_;case 35675:return j_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return K_;case 35668:case 35672:return Q_;case 35669:case 35673:return tM;case 5125:return eM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return lM}}var gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cM(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function Ap(n,t){n.seq.push(t),n.map[t.id]=t}function uM(n,t,e){let i=n.name,s=i.length;for(Qu.lastIndex=0;;){let r=Qu.exec(i),o=Qu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ap(e,c===void 0?new gh(a,n,t):new xh(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new yh(a),Ap(e,f)),e=f}}}var wo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);uM(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var hM=37297,dM=0;function fM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function pM(n){let t=Ie.getPrimaries(Ie.workingColorSpace),e=Ie.getPrimaries(n),i;switch(t===e?i="":t===Xl&&e===ql?i="LinearDisplayP3ToLinearSRGB":t===ql&&e===Xl&&(i="LinearSRGBToLinearDisplayP3"),n){case ys:case yc:return[i,"LinearTransferOETF"];case un:case Wh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Rp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+fM(n.getShaderSource(t),o)}else return s}function mM(n,t){let e=pM(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function gM(n,t){let e;switch(t){case Mx:e="Linear";break;case wx:e="Reinhard";break;case Sx:e="OptimizedCineon";break;case bx:e="ACESFilmic";break;case Ex:e="AgX";break;case Tx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function xM(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vo).join(`
`)}function yM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vo).join(`
`)}function vM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _M(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function vo(n){return n!==""}function Pp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var MM=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(n){return n.replace(MM,SM)}var wM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function SM(n,t){let e=me[t];if(e===void 0){let i=wM.get(t);if(i!==void 0)e=me[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vh(e)}var bM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(n){return n.replace(bM,TM)}function TM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dp(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function EM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===j0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ms&&(t="SHADOWMAP_TYPE_VSM"),t}function AM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case So:case bo:t="ENVMAP_TYPE_CUBE";break;case xc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function CM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bo&&(t="ENVMAP_MODE_REFRACTION"),t}function RM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kp:t="ENVMAP_BLENDING_MULTIPLY";break;case vx:t="ENVMAP_BLENDING_MIX";break;case _x:t="ENVMAP_BLENDING_ADD";break}return t}function PM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function LM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=EM(e),c=AM(e),h=CM(e),f=RM(e),u=PM(e),p=e.isWebGL2?"":xM(e),x=yM(e),y=vM(r),g=s.createProgram(),m,S,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(vo).join(`
`),m.length>0&&(m+=`
`),S=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(vo).join(`
`),S.length>0&&(S+=`
`)):(m=[Dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),S=[p,Dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xs?"#define TONE_MAPPING":"",e.toneMapping!==Xs?me.tonemapping_pars_fragment:"",e.toneMapping!==Xs?gM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,mM("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),o=vh(o),o=Pp(o,e),o=Lp(o,e),a=vh(a),a=Pp(a,e),a=Lp(a,e),o=Ip(o),a=Ip(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let b=_+m+o,v=_+S+a,M=Cp(s,s.VERTEX_SHADER,b),A=Cp(s,s.FRAGMENT_SHADER,v);s.attachShader(g,M),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function D(T){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(g).trim(),I=s.getShaderInfoLog(M).trim(),G=s.getShaderInfoLog(A).trim(),K=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{let j=Rp(s,M,"vertex"),tt=Rp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+j+`
`+tt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(I===""||G==="")&&(V=!1);V&&(T.diagnostics={runnable:K,programLog:k,vertexShader:{log:I,prefix:m},fragmentShader:{log:G,prefix:S}})}s.deleteShader(M),s.deleteShader(A),w=new wo(s,g),E=_M(s,g)}let w;this.getUniforms=function(){return w===void 0&&D(this),w};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,hM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var IM=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mh(t),e.set(t,i)),i}},Mh=class{constructor(t){this.id=IM++,this.code=t,this.usedTimes=0}};function DM(n,t,e,i,s,r,o){let a=new Aa,l=new _h,c=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return w===0?"uv":`uv${w}`}function g(w,E,P,T,k){let I=T.fog,G=k.geometry,K=w.isMeshStandardMaterial?T.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||K),j=V&&V.mapping===xc?V.image.height:null,tt=x[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let z=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,C=z!==void 0?z.length:0,N=0;G.morphAttributes.position!==void 0&&(N=1),G.morphAttributes.normal!==void 0&&(N=2),G.morphAttributes.color!==void 0&&(N=3);let O,H,Z,pt;if(tt){let oe=Xi[tt];O=oe.vertexShader,H=oe.fragmentShader}else O=w.vertexShader,H=w.fragmentShader,l.update(w),Z=l.getVertexShaderID(w),pt=l.getFragmentShaderID(w);let Mt=n.getRenderTarget(),Lt=k.isInstancedMesh===!0,_t=k.isBatchedMesh===!0,Pt=!!w.map,Vt=!!w.matcap,dt=!!V,de=!!w.aoMap,zt=!!w.lightMap,X=!!w.bumpMap,et=!!w.normalMap,ht=!!w.displacementMap,nt=!!w.emissiveMap,R=!!w.metalnessMap,L=!!w.roughnessMap,J=w.anisotropy>0,lt=w.clearcoat>0,d=w.iridescence>0,U=w.sheen>0,q=w.transmission>0,$=J&&!!w.anisotropyMap,it=lt&&!!w.clearcoatMap,Q=lt&&!!w.clearcoatNormalMap,ot=lt&&!!w.clearcoatRoughnessMap,ut=d&&!!w.iridescenceMap,St=d&&!!w.iridescenceThicknessMap,It=U&&!!w.sheenColorMap,At=U&&!!w.sheenRoughnessMap,Tt=!!w.specularMap,bt=!!w.specularColorMap,Ot=!!w.specularIntensityMap,ne=q&&!!w.transmissionMap,Te=q&&!!w.thicknessMap,re=!!w.gradientMap,Ct=!!w.alphaMap,st=w.alphaTest>0,Rt=!!w.alphaHash,Y=!!w.extensions,F=!!G.attributes.uv1,xt=!!G.attributes.uv2,Dt=!!G.attributes.uv3,kt=Xs;return w.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(kt=n.toneMapping),{isWebGL2:h,shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:O,fragmentShader:H,defines:w.defines,customVertexShaderID:Z,customFragmentShaderID:pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:_t,instancing:Lt,instancingColor:Lt&&k.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ys,map:Pt,matcap:Vt,envMap:dt,envMapMode:dt&&V.mapping,envMapCubeUVHeight:j,aoMap:de,lightMap:zt,bumpMap:X,normalMap:et,displacementMap:u&&ht,emissiveMap:nt,normalMapObjectSpace:et&&w.normalMapType===zx,normalMapTangentSpace:et&&w.normalMapType===lm,metalnessMap:R,roughnessMap:L,anisotropy:J,anisotropyMap:$,clearcoat:lt,clearcoatMap:it,clearcoatNormalMap:Q,clearcoatRoughnessMap:ot,iridescence:d,iridescenceMap:ut,iridescenceThicknessMap:St,sheen:U,sheenColorMap:It,sheenRoughnessMap:At,specularMap:Tt,specularColorMap:bt,specularIntensityMap:Ot,transmission:q,transmissionMap:ne,thicknessMap:Te,gradientMap:re,opaque:w.transparent===!1&&w.blending===_o,alphaMap:Ct,alphaTest:st,alphaHash:Rt,combine:w.combine,mapUv:Pt&&y(w.map.channel),aoMapUv:de&&y(w.aoMap.channel),lightMapUv:zt&&y(w.lightMap.channel),bumpMapUv:X&&y(w.bumpMap.channel),normalMapUv:et&&y(w.normalMap.channel),displacementMapUv:ht&&y(w.displacementMap.channel),emissiveMapUv:nt&&y(w.emissiveMap.channel),metalnessMapUv:R&&y(w.metalnessMap.channel),roughnessMapUv:L&&y(w.roughnessMap.channel),anisotropyMapUv:$&&y(w.anisotropyMap.channel),clearcoatMapUv:it&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Q&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:St&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:It&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:At&&y(w.sheenRoughnessMap.channel),specularMapUv:Tt&&y(w.specularMap.channel),specularColorMapUv:bt&&y(w.specularColorMap.channel),specularIntensityMapUv:Ot&&y(w.specularIntensityMap.channel),transmissionMapUv:ne&&y(w.transmissionMap.channel),thicknessMapUv:Te&&y(w.thicknessMap.channel),alphaMapUv:Ct&&y(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(et||J),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:F,vertexUv2s:xt,vertexUv3s:Dt,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(Pt||Ct),fog:!!I,useFog:w.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:N,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Pt&&w.map.isVideoTexture===!0&&Ie.getTransfer(w.map.colorSpace)===ze,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===De,flipSided:w.side===Ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:Y&&w.extensions.derivatives===!0,extensionFragDepth:Y&&w.extensions.fragDepth===!0,extensionDrawBuffers:Y&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:Y&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Y&&w.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function m(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)E.push(P),E.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(S(E,w),_(E,w),E.push(n.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function S(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function _(w,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function b(w){let E=x[w.type],P;if(E){let T=Xi[E];P=wy.clone(T.uniforms)}else P=w.uniforms;return P}function v(w,E){let P;for(let T=0,k=c.length;T<k;T++){let I=c[T];if(I.cacheKey===E){P=I,++P.usedTimes;break}}return P===void 0&&(P=new LM(n,E,w,r),c.push(P)),P}function M(w){if(--w.usedTimes===0){let E=c.indexOf(w);c[E]=c[c.length-1],c.pop(),w.destroy()}}function A(w){l.remove(w)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:v,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:D}}function kM(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function UM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function kp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Up(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,p,x,y,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=p,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=y,m.group=g),t++,m}function a(f,u,p,x,y,g){let m=o(f,u,p,x,y,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(f,u,p,x,y,g){let m=o(f,u,p,x,y,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||UM),i.length>1&&i.sort(u||kp),s.length>1&&s.sort(u||kp)}function h(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function NM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Up,n.set(i,[o])):s>=r.length?(o=new Up,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function OM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ct,color:new Wt};break;case"SpotLight":e={position:new ct,direction:new ct,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ct,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ct,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return n[t.id]=e,e}}}function zM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var FM=0;function BM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function VM(n,t){let e=new OM,i=zM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new ct);let r=new ct,o=new _e,a=new _e;function l(h,f){let u=0,p=0,x=0;for(let T=0;T<9;T++)s.probe[T].set(0,0,0);let y=0,g=0,m=0,S=0,_=0,b=0,v=0,M=0,A=0,D=0,w=0;h.sort(BM);let E=f===!0?Math.PI:1;for(let T=0,k=h.length;T<k;T++){let I=h[T],G=I.color,K=I.intensity,V=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=G.r*K*E,p+=G.g*K*E,x+=G.b*K*E;else if(I.isLightProbe){for(let tt=0;tt<9;tt++)s.probe[tt].addScaledVector(I.sh.coefficients[tt],K);w++}else if(I.isDirectionalLight){let tt=e.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity*E),I.castShadow){let z=I.shadow,C=i.get(I);C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize=z.mapSize,s.directionalShadow[y]=C,s.directionalShadowMap[y]=j,s.directionalShadowMatrix[y]=I.shadow.matrix,b++}s.directional[y]=tt,y++}else if(I.isSpotLight){let tt=e.get(I);tt.position.setFromMatrixPosition(I.matrixWorld),tt.color.copy(G).multiplyScalar(K*E),tt.distance=V,tt.coneCos=Math.cos(I.angle),tt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),tt.decay=I.decay,s.spot[m]=tt;let z=I.shadow;if(I.map&&(s.spotLightMap[A]=I.map,A++,z.updateMatrices(I),I.castShadow&&D++),s.spotLightMatrix[m]=z.matrix,I.castShadow){let C=i.get(I);C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize=z.mapSize,s.spotShadow[m]=C,s.spotShadowMap[m]=j,M++}m++}else if(I.isRectAreaLight){let tt=e.get(I);tt.color.copy(G).multiplyScalar(K),tt.halfWidth.set(I.width*.5,0,0),tt.halfHeight.set(0,I.height*.5,0),s.rectArea[S]=tt,S++}else if(I.isPointLight){let tt=e.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity*E),tt.distance=I.distance,tt.decay=I.decay,I.castShadow){let z=I.shadow,C=i.get(I);C.shadowBias=z.bias,C.shadowNormalBias=z.normalBias,C.shadowRadius=z.radius,C.shadowMapSize=z.mapSize,C.shadowCameraNear=z.camera.near,C.shadowCameraFar=z.camera.far,s.pointShadow[g]=C,s.pointShadowMap[g]=j,s.pointShadowMatrix[g]=I.shadow.matrix,v++}s.point[g]=tt,g++}else if(I.isHemisphereLight){let tt=e.get(I);tt.skyColor.copy(I.color).multiplyScalar(K*E),tt.groundColor.copy(I.groundColor).multiplyScalar(K*E),s.hemi[_]=tt,_++}}S>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=x;let P=s.hash;(P.directionalLength!==y||P.pointLength!==g||P.spotLength!==m||P.rectAreaLength!==S||P.hemiLength!==_||P.numDirectionalShadows!==b||P.numPointShadows!==v||P.numSpotShadows!==M||P.numSpotMaps!==A||P.numLightProbes!==w)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=S,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=v,s.pointShadowMap.length=v,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=v,s.spotLightMatrix.length=M+A-D,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=w,P.directionalLength=y,P.pointLength=g,P.spotLength=m,P.rectAreaLength=S,P.hemiLength=_,P.numDirectionalShadows=b,P.numPointShadows=v,P.numSpotShadows=M,P.numSpotMaps=A,P.numLightProbes=w,s.version=FM++)}function c(h,f){let u=0,p=0,x=0,y=0,g=0,m=f.matrixWorldInverse;for(let S=0,_=h.length;S<_;S++){let b=h[S];if(b.isDirectionalLight){let v=s.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=s.spot[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),x++}else if(b.isRectAreaLight){let v=s.rectArea[y];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),o.copy(b.matrixWorld),o.premultiply(m),a.extractRotation(o),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let v=s.point[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let v=s.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function Np(n,t){let e=new VM(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function l(f){e.setup(i,f)}function c(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function GM(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Np(n,t),e.set(r,[l])):o>=a.length?(l=new Np(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var wh=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sh=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},HM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WM=`uniform sampler2D shadow_pass;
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
}`;function qM(n,t,e){let i=new Ca,s=new ee,r=new ee,o=new yn,a=new wh({depthPacking:Ox}),l=new Sh,c={},h=e.maxTextureSize,f={[Ys]:Ln,[Ln]:Ys,[De]:De},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:HM,fragmentShader:WM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Fe;x.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Zt(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jp;let m=this.type;this.render=function(M,A,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),E=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),T=n.state;T.setBlending(qs),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let k=m!==ms&&this.type===ms,I=m===ms&&this.type!==ms;for(let G=0,K=M.length;G<K;G++){let V=M[G],j=V.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let tt=j.getFrameExtents();if(s.multiply(tt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,j.mapSize.y=r.y)),j.map===null||k===!0||I===!0){let C=this.type!==ms?{minFilter:xn,magFilter:xn}:{};j.map!==null&&j.map.dispose(),j.map=new ei(s.x,s.y,C),j.map.texture.name=V.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let z=j.getViewportCount();for(let C=0;C<z;C++){let N=j.getViewport(C);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),T.viewport(o),j.updateMatrices(V,C),i=j.getFrustum(),b(A,D,j.camera,V,this.type)}j.isPointLightShadow!==!0&&this.type===ms&&S(j,D),j.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,E,P)};function S(M,A){let D=t.update(y);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ei(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,D,u,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,D,p,y,null)}function _(M,A,D,w){let E=null,P=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)E=P;else if(E=D.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let T=E.uuid,k=A.uuid,I=c[T];I===void 0&&(I={},c[T]=I);let G=I[k];G===void 0&&(G=E.clone(),I[k]=G,A.addEventListener("dispose",v)),E=G}if(E.visible=A.visible,E.wireframe=A.wireframe,w===ms?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:f[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let T=n.properties.get(E);T.light=D}return E}function b(M,A,D,w,E){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===ms)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);let k=t.update(M),I=M.material;if(Array.isArray(I)){let G=k.groups;for(let K=0,V=G.length;K<V;K++){let j=G[K],tt=I[j.materialIndex];if(tt&&tt.visible){let z=_(M,tt,w,E);M.onBeforeShadow(n,M,A,D,k,z,j),n.renderBufferDirect(D,null,k,z,M,j),M.onAfterShadow(n,M,A,D,k,z,j)}}}else if(I.visible){let G=_(M,I,w,E);M.onBeforeShadow(n,M,A,D,k,G,null),n.renderBufferDirect(D,null,k,G,M,null),M.onAfterShadow(n,M,A,D,k,G,null)}}let T=M.children;for(let k=0,I=T.length;k<I;k++)b(T[k],A,D,w,E)}function v(M){M.target.removeEventListener("dispose",v);for(let D in c){let w=c[D],E=M.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function XM(n,t,e){let i=e.isWebGL2;function s(){let st=!1,Rt=new yn,Y=null,F=new yn(0,0,0,0);return{setMask:function(xt){Y!==xt&&!st&&(n.colorMask(xt,xt,xt,xt),Y=xt)},setLocked:function(xt){st=xt},setClear:function(xt,Dt,kt,Ht,oe){oe===!0&&(xt*=Ht,Dt*=Ht,kt*=Ht),Rt.set(xt,Dt,kt,Ht),F.equals(Rt)===!1&&(n.clearColor(xt,Dt,kt,Ht),F.copy(Rt))},reset:function(){st=!1,Y=null,F.set(-1,0,0,0)}}}function r(){let st=!1,Rt=null,Y=null,F=null;return{setTest:function(xt){xt?_t(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(xt){Rt!==xt&&!st&&(n.depthMask(xt),Rt=xt)},setFunc:function(xt){if(Y!==xt){switch(xt){case dx:n.depthFunc(n.NEVER);break;case fx:n.depthFunc(n.ALWAYS);break;case px:n.depthFunc(n.LESS);break;case Vl:n.depthFunc(n.LEQUAL);break;case mx:n.depthFunc(n.EQUAL);break;case gx:n.depthFunc(n.GEQUAL);break;case xx:n.depthFunc(n.GREATER);break;case yx:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=xt}},setLocked:function(xt){st=xt},setClear:function(xt){F!==xt&&(n.clearDepth(xt),F=xt)},reset:function(){st=!1,Rt=null,Y=null,F=null}}}function o(){let st=!1,Rt=null,Y=null,F=null,xt=null,Dt=null,kt=null,Ht=null,oe=null;return{setTest:function(Ae){st||(Ae?_t(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(Ae){Rt!==Ae&&!st&&(n.stencilMask(Ae),Rt=Ae)},setFunc:function(Ae,Ve,ai){(Y!==Ae||F!==Ve||xt!==ai)&&(n.stencilFunc(Ae,Ve,ai),Y=Ae,F=Ve,xt=ai)},setOp:function(Ae,Ve,ai){(Dt!==Ae||kt!==Ve||Ht!==ai)&&(n.stencilOp(Ae,Ve,ai),Dt=Ae,kt=Ve,Ht=ai)},setLocked:function(Ae){st=Ae},setClear:function(Ae){oe!==Ae&&(n.clearStencil(Ae),oe=Ae)},reset:function(){st=!1,Rt=null,Y=null,F=null,xt=null,Dt=null,kt=null,Ht=null,oe=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,f=new WeakMap,u={},p={},x=new WeakMap,y=[],g=null,m=!1,S=null,_=null,b=null,v=null,M=null,A=null,D=null,w=new Wt(0,0,0),E=0,P=!1,T=null,k=null,I=null,G=null,K=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,tt=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(z)[1]),j=tt>=1):z.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),j=tt>=2);let C=null,N={},O=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),Z=new yn().fromArray(O),pt=new yn().fromArray(H);function Mt(st,Rt,Y,F){let xt=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(st,Dt),n.texParameteri(st,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(st,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<Y;kt++)i&&(st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY)?n.texImage3D(Rt,0,n.RGBA,1,1,F,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(Rt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return Dt}let Lt={};Lt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Lt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),_t(n.DEPTH_TEST),l.setFunc(Vl),nt(!1),R(xf),_t(n.CULL_FACE),et(qs);function _t(st){u[st]!==!0&&(n.enable(st),u[st]=!0)}function Pt(st){u[st]!==!1&&(n.disable(st),u[st]=!1)}function Vt(st,Rt){return p[st]!==Rt?(n.bindFramebuffer(st,Rt),p[st]=Rt,i&&(st===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Rt),st===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Rt)),!0):!1}function dt(st,Rt){let Y=y,F=!1;if(st)if(Y=x.get(Rt),Y===void 0&&(Y=[],x.set(Rt,Y)),st.isWebGLMultipleRenderTargets){let xt=st.texture;if(Y.length!==xt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,kt=xt.length;Dt<kt;Dt++)Y[Dt]=n.COLOR_ATTACHMENT0+Dt;Y.length=xt.length,F=!0}}else Y[0]!==n.COLOR_ATTACHMENT0&&(Y[0]=n.COLOR_ATTACHMENT0,F=!0);else Y[0]!==n.BACK&&(Y[0]=n.BACK,F=!0);F&&(e.isWebGL2?n.drawBuffers(Y):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y))}function de(st){return g!==st?(n.useProgram(st),g=st,!0):!1}let zt={[br]:n.FUNC_ADD,[J0]:n.FUNC_SUBTRACT,[K0]:n.FUNC_REVERSE_SUBTRACT};if(i)zt[_f]=n.MIN,zt[Mf]=n.MAX;else{let st=t.get("EXT_blend_minmax");st!==null&&(zt[_f]=st.MIN_EXT,zt[Mf]=st.MAX_EXT)}let X={[Q0]:n.ZERO,[tx]:n.ONE,[ex]:n.SRC_COLOR,[ih]:n.SRC_ALPHA,[ax]:n.SRC_ALPHA_SATURATE,[rx]:n.DST_COLOR,[ix]:n.DST_ALPHA,[nx]:n.ONE_MINUS_SRC_COLOR,[sh]:n.ONE_MINUS_SRC_ALPHA,[ox]:n.ONE_MINUS_DST_COLOR,[sx]:n.ONE_MINUS_DST_ALPHA,[lx]:n.CONSTANT_COLOR,[cx]:n.ONE_MINUS_CONSTANT_COLOR,[ux]:n.CONSTANT_ALPHA,[hx]:n.ONE_MINUS_CONSTANT_ALPHA};function et(st,Rt,Y,F,xt,Dt,kt,Ht,oe,Ae){if(st===qs){m===!0&&(Pt(n.BLEND),m=!1);return}if(m===!1&&(_t(n.BLEND),m=!0),st!==Z0){if(st!==S||Ae!==P){if((_!==br||M!==br)&&(n.blendEquation(n.FUNC_ADD),_=br,M=br),Ae)switch(st){case _o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sa:n.blendFunc(n.ONE,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",st);break}else switch(st){case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",st);break}b=null,v=null,A=null,D=null,w.set(0,0,0),E=0,S=st,P=Ae}return}xt=xt||Rt,Dt=Dt||Y,kt=kt||F,(Rt!==_||xt!==M)&&(n.blendEquationSeparate(zt[Rt],zt[xt]),_=Rt,M=xt),(Y!==b||F!==v||Dt!==A||kt!==D)&&(n.blendFuncSeparate(X[Y],X[F],X[Dt],X[kt]),b=Y,v=F,A=Dt,D=kt),(Ht.equals(w)===!1||oe!==E)&&(n.blendColor(Ht.r,Ht.g,Ht.b,oe),w.copy(Ht),E=oe),S=st,P=!1}function ht(st,Rt){st.side===De?Pt(n.CULL_FACE):_t(n.CULL_FACE);let Y=st.side===Ln;Rt&&(Y=!Y),nt(Y),st.blending===_o&&st.transparent===!1?et(qs):et(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),l.setFunc(st.depthFunc),l.setTest(st.depthTest),l.setMask(st.depthWrite),a.setMask(st.colorWrite);let F=st.stencilWrite;c.setTest(F),F&&(c.setMask(st.stencilWriteMask),c.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),c.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),J(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(st){T!==st&&(st?n.frontFace(n.CW):n.frontFace(n.CCW),T=st)}function R(st){st!==$0?(_t(n.CULL_FACE),st!==k&&(st===xf?n.cullFace(n.BACK):st===Y0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),k=st}function L(st){st!==I&&(j&&n.lineWidth(st),I=st)}function J(st,Rt,Y){st?(_t(n.POLYGON_OFFSET_FILL),(G!==Rt||K!==Y)&&(n.polygonOffset(Rt,Y),G=Rt,K=Y)):Pt(n.POLYGON_OFFSET_FILL)}function lt(st){st?_t(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function d(st){st===void 0&&(st=n.TEXTURE0+V-1),C!==st&&(n.activeTexture(st),C=st)}function U(st,Rt,Y){Y===void 0&&(C===null?Y=n.TEXTURE0+V-1:Y=C);let F=N[Y];F===void 0&&(F={type:void 0,texture:void 0},N[Y]=F),(F.type!==st||F.texture!==Rt)&&(C!==Y&&(n.activeTexture(Y),C=Y),n.bindTexture(st,Rt||Lt[st]),F.type=st,F.texture=Rt)}function q(){let st=N[C];st!==void 0&&st.type!==void 0&&(n.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function ot(){try{n.texSubImage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function It(){try{n.texStorage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function At(){try{n.texStorage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Tt(){try{n.texImage2D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function bt(){try{n.texImage3D.apply(n,arguments)}catch(st){console.error("THREE.WebGLState:",st)}}function Ot(st){Z.equals(st)===!1&&(n.scissor(st.x,st.y,st.z,st.w),Z.copy(st))}function ne(st){pt.equals(st)===!1&&(n.viewport(st.x,st.y,st.z,st.w),pt.copy(st))}function Te(st,Rt){let Y=f.get(Rt);Y===void 0&&(Y=new WeakMap,f.set(Rt,Y));let F=Y.get(st);F===void 0&&(F=n.getUniformBlockIndex(Rt,st.name),Y.set(st,F))}function re(st,Rt){let F=f.get(Rt).get(st);h.get(Rt)!==F&&(n.uniformBlockBinding(Rt,F,st.__bindingPointIndex),h.set(Rt,F))}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},C=null,N={},p={},x=new WeakMap,y=[],g=null,m=!1,S=null,_=null,b=null,v=null,M=null,A=null,D=null,w=new Wt(0,0,0),E=0,P=!1,T=null,k=null,I=null,G=null,K=null,Z.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:_t,disable:Pt,bindFramebuffer:Vt,drawBuffers:dt,useProgram:de,setBlending:et,setMaterial:ht,setFlipSided:nt,setCullFace:R,setLineWidth:L,setPolygonOffset:J,setScissorTest:lt,activeTexture:d,bindTexture:U,unbindTexture:q,compressedTexImage2D:$,compressedTexImage3D:it,texImage2D:Tt,texImage3D:bt,updateUBOMapping:Te,uniformBlockBinding:re,texStorage2D:It,texStorage3D:At,texSubImage2D:Q,texSubImage3D:ot,compressedTexSubImage2D:ut,compressedTexSubImage3D:St,scissor:Ot,viewport:ne,reset:Ct}}function $M(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,L){return p?new OffscreenCanvas(R,L):jl("canvas")}function y(R,L,J,lt){let d=1;if((R.width>lt||R.height>lt)&&(d=lt/Math.max(R.width,R.height)),d<1||L===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let U=L?Yl:Math.floor,q=U(d*R.width),$=U(d*R.height);f===void 0&&(f=x(q,$));let it=J?x(q,$):f;return it.width=q,it.height=$,it.getContext("2d").drawImage(R,0,0,q,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+q+"x"+$+")."),it}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function g(R){return hh(R.width)&&hh(R.height)}function m(R){return a?!1:R.wrapS!==ki||R.wrapT!==ki||R.minFilter!==xn&&R.minFilter!==ui}function S(R,L){return R.generateMipmaps&&L&&R.minFilter!==xn&&R.minFilter!==ui}function _(R){n.generateMipmap(R)}function b(R,L,J,lt,d=!1){if(a===!1)return L;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let U=L;if(L===n.RED&&(J===n.FLOAT&&(U=n.R32F),J===n.HALF_FLOAT&&(U=n.R16F),J===n.UNSIGNED_BYTE&&(U=n.R8)),L===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(U=n.R8UI),J===n.UNSIGNED_SHORT&&(U=n.R16UI),J===n.UNSIGNED_INT&&(U=n.R32UI),J===n.BYTE&&(U=n.R8I),J===n.SHORT&&(U=n.R16I),J===n.INT&&(U=n.R32I)),L===n.RG&&(J===n.FLOAT&&(U=n.RG32F),J===n.HALF_FLOAT&&(U=n.RG16F),J===n.UNSIGNED_BYTE&&(U=n.RG8)),L===n.RGBA){let q=d?Wl:Ie.getTransfer(lt);J===n.FLOAT&&(U=n.RGBA32F),J===n.HALF_FLOAT&&(U=n.RGBA16F),J===n.UNSIGNED_BYTE&&(U=q===ze?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function v(R,L,J){return S(R,J)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==ui?Math.log2(Math.max(L.width,L.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?L.mipmaps.length:1}function M(R){return R===xn||R===wf||R===Tu?n.NEAREST:n.LINEAR}function A(R){let L=R.target;L.removeEventListener("dispose",A),w(L),L.isVideoTexture&&h.delete(L)}function D(R){let L=R.target;L.removeEventListener("dispose",D),P(L)}function w(R){let L=i.get(R);if(L.__webglInit===void 0)return;let J=R.source,lt=u.get(J);if(lt){let d=lt[L.__cacheKey];d.usedTimes--,d.usedTimes===0&&E(R),Object.keys(lt).length===0&&u.delete(J)}i.remove(R)}function E(R){let L=i.get(R);n.deleteTexture(L.__webglTexture);let J=R.source,lt=u.get(J);delete lt[L.__cacheKey],o.memory.textures--}function P(R){let L=R.texture,J=i.get(R),lt=i.get(L);if(lt.__webglTexture!==void 0&&(n.deleteTexture(lt.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let d=0;d<6;d++){if(Array.isArray(J.__webglFramebuffer[d]))for(let U=0;U<J.__webglFramebuffer[d].length;U++)n.deleteFramebuffer(J.__webglFramebuffer[d][U]);else n.deleteFramebuffer(J.__webglFramebuffer[d]);J.__webglDepthbuffer&&n.deleteRenderbuffer(J.__webglDepthbuffer[d])}else{if(Array.isArray(J.__webglFramebuffer))for(let d=0;d<J.__webglFramebuffer.length;d++)n.deleteFramebuffer(J.__webglFramebuffer[d]);else n.deleteFramebuffer(J.__webglFramebuffer);if(J.__webglDepthbuffer&&n.deleteRenderbuffer(J.__webglDepthbuffer),J.__webglMultisampledFramebuffer&&n.deleteFramebuffer(J.__webglMultisampledFramebuffer),J.__webglColorRenderbuffer)for(let d=0;d<J.__webglColorRenderbuffer.length;d++)J.__webglColorRenderbuffer[d]&&n.deleteRenderbuffer(J.__webglColorRenderbuffer[d]);J.__webglDepthRenderbuffer&&n.deleteRenderbuffer(J.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let d=0,U=L.length;d<U;d++){let q=i.get(L[d]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(L[d])}i.remove(L),i.remove(R)}let T=0;function k(){T=0}function I(){let R=T;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),T+=1,R}function G(R){let L=[];return L.push(R.wrapS),L.push(R.wrapT),L.push(R.wrapR||0),L.push(R.magFilter),L.push(R.minFilter),L.push(R.anisotropy),L.push(R.internalFormat),L.push(R.format),L.push(R.type),L.push(R.generateMipmaps),L.push(R.premultiplyAlpha),L.push(R.flipY),L.push(R.unpackAlignment),L.push(R.colorSpace),L.join()}function K(R,L){let J=i.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){let lt=R.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(J,R,L);return}}e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+L)}function V(R,L){let J=i.get(R);if(R.version>0&&J.__version!==R.version){Z(J,R,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+L)}function j(R,L){let J=i.get(R);if(R.version>0&&J.__version!==R.version){Z(J,R,L);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+L)}function tt(R,L){let J=i.get(R);if(R.version>0&&J.__version!==R.version){pt(J,R,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+L)}let z={[ah]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[lh]:n.MIRRORED_REPEAT},C={[xn]:n.NEAREST,[wf]:n.NEAREST_MIPMAP_NEAREST,[Tu]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[Ax]:n.LINEAR_MIPMAP_NEAREST,[ba]:n.LINEAR_MIPMAP_LINEAR},N={[Fx]:n.NEVER,[qx]:n.ALWAYS,[Bx]:n.LESS,[cm]:n.LEQUAL,[Vx]:n.EQUAL,[Wx]:n.GEQUAL,[Gx]:n.GREATER,[Hx]:n.NOTEQUAL};function O(R,L,J){if(J?(n.texParameteri(R,n.TEXTURE_WRAP_S,z[L.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,z[L.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,z[L.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,C[L.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,C[L.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(L.wrapS!==ki||L.wrapT!==ki)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,M(L.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,M(L.minFilter)),L.minFilter!==xn&&L.minFilter!==ui&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),L.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,N[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let lt=t.get("EXT_texture_filter_anisotropic");if(L.magFilter===xn||L.minFilter!==Tu&&L.minFilter!==ba||L.type===Ws&&t.has("OES_texture_float_linear")===!1||a===!1&&L.type===Ta&&t.has("OES_texture_half_float_linear")===!1)return;(L.anisotropy>1||i.get(L).__currentAnisotropy)&&(n.texParameterf(R,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy)}}function H(R,L){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,L.addEventListener("dispose",A));let lt=L.source,d=u.get(lt);d===void 0&&(d={},u.set(lt,d));let U=G(L);if(U!==R.__cacheKey){d[U]===void 0&&(d[U]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),d[U].usedTimes++;let q=d[R.__cacheKey];q!==void 0&&(d[R.__cacheKey].usedTimes--,q.usedTimes===0&&E(L)),R.__cacheKey=U,R.__webglTexture=d[U].texture}return J}function Z(R,L,J){let lt=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(lt=n.TEXTURE_3D);let d=H(R,L),U=L.source;e.bindTexture(lt,R.__webglTexture,n.TEXTURE0+J);let q=i.get(U);if(U.version!==q.__version||d===!0){e.activeTexture(n.TEXTURE0+J);let $=Ie.getPrimaries(Ie.workingColorSpace),it=L.colorSpace===hi?null:Ie.getPrimaries(L.colorSpace),Q=L.colorSpace===hi||$===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ot=m(L)&&g(L.image)===!1,ut=y(L.image,ot,!1,s.maxTextureSize);ut=nt(L,ut);let St=g(ut)||a,It=r.convert(L.format,L.colorSpace),At=r.convert(L.type),Tt=b(L.internalFormat,It,At,L.colorSpace,L.isVideoTexture);O(lt,L,St);let bt,Ot=L.mipmaps,ne=a&&L.isVideoTexture!==!0&&Tt!==om,Te=q.__version===void 0||d===!0,re=v(L,ut,St);if(L.isDepthTexture)Tt=n.DEPTH_COMPONENT,a?L.type===Ws?Tt=n.DEPTH_COMPONENT32F:L.type===Hs?Tt=n.DEPTH_COMPONENT24:L.type===Ar?Tt=n.DEPTH24_STENCIL8:Tt=n.DEPTH_COMPONENT16:L.type===Ws&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),L.format===Cr&&Tt===n.DEPTH_COMPONENT&&L.type!==Hh&&L.type!==Hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),L.type=Hs,At=r.convert(L.type)),L.format===To&&Tt===n.DEPTH_COMPONENT&&(Tt=n.DEPTH_STENCIL,L.type!==Ar&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),L.type=Ar,At=r.convert(L.type))),Te&&(ne?e.texStorage2D(n.TEXTURE_2D,1,Tt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Tt,ut.width,ut.height,0,It,At,null));else if(L.isDataTexture)if(Ot.length>0&&St){ne&&Te&&e.texStorage2D(n.TEXTURE_2D,re,Tt,Ot[0].width,Ot[0].height);for(let Ct=0,st=Ot.length;Ct<st;Ct++)bt=Ot[Ct],ne?e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,bt.width,bt.height,It,At,bt.data):e.texImage2D(n.TEXTURE_2D,Ct,Tt,bt.width,bt.height,0,It,At,bt.data);L.generateMipmaps=!1}else ne?(Te&&e.texStorage2D(n.TEXTURE_2D,re,Tt,ut.width,ut.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,It,At,ut.data)):e.texImage2D(n.TEXTURE_2D,0,Tt,ut.width,ut.height,0,It,At,ut.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){ne&&Te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,Tt,Ot[0].width,Ot[0].height,ut.depth);for(let Ct=0,st=Ot.length;Ct<st;Ct++)bt=Ot[Ct],L.format!==Ui?It!==null?ne?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,bt.width,bt.height,ut.depth,It,bt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ct,Tt,bt.width,bt.height,ut.depth,0,bt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,bt.width,bt.height,ut.depth,It,At,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ct,Tt,bt.width,bt.height,ut.depth,0,It,At,bt.data)}else{ne&&Te&&e.texStorage2D(n.TEXTURE_2D,re,Tt,Ot[0].width,Ot[0].height);for(let Ct=0,st=Ot.length;Ct<st;Ct++)bt=Ot[Ct],L.format!==Ui?It!==null?ne?e.compressedTexSubImage2D(n.TEXTURE_2D,Ct,0,0,bt.width,bt.height,It,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ct,Tt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,bt.width,bt.height,It,At,bt.data):e.texImage2D(n.TEXTURE_2D,Ct,Tt,bt.width,bt.height,0,It,At,bt.data)}else if(L.isDataArrayTexture)ne?(Te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,Tt,ut.width,ut.height,ut.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,It,At,ut.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,ut.width,ut.height,ut.depth,0,It,At,ut.data);else if(L.isData3DTexture)ne?(Te&&e.texStorage3D(n.TEXTURE_3D,re,Tt,ut.width,ut.height,ut.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,It,At,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,ut.width,ut.height,ut.depth,0,It,At,ut.data);else if(L.isFramebufferTexture){if(Te)if(ne)e.texStorage2D(n.TEXTURE_2D,re,Tt,ut.width,ut.height);else{let Ct=ut.width,st=ut.height;for(let Rt=0;Rt<re;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Tt,Ct,st,0,It,At,null),Ct>>=1,st>>=1}}else if(Ot.length>0&&St){ne&&Te&&e.texStorage2D(n.TEXTURE_2D,re,Tt,Ot[0].width,Ot[0].height);for(let Ct=0,st=Ot.length;Ct<st;Ct++)bt=Ot[Ct],ne?e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,It,At,bt):e.texImage2D(n.TEXTURE_2D,Ct,Tt,It,At,bt);L.generateMipmaps=!1}else ne?(Te&&e.texStorage2D(n.TEXTURE_2D,re,Tt,ut.width,ut.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,At,ut)):e.texImage2D(n.TEXTURE_2D,0,Tt,It,At,ut);S(L,St)&&_(lt),q.__version=U.version,L.onUpdate&&L.onUpdate(L)}R.__version=L.version}function pt(R,L,J){if(L.image.length!==6)return;let lt=H(R,L),d=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);let U=i.get(d);if(d.version!==U.__version||lt===!0){e.activeTexture(n.TEXTURE0+J);let q=Ie.getPrimaries(Ie.workingColorSpace),$=L.colorSpace===hi?null:Ie.getPrimaries(L.colorSpace),it=L.colorSpace===hi||q===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Q=L.isCompressedTexture||L.image[0].isCompressedTexture,ot=L.image[0]&&L.image[0].isDataTexture,ut=[];for(let Ct=0;Ct<6;Ct++)!Q&&!ot?ut[Ct]=y(L.image[Ct],!1,!0,s.maxCubemapSize):ut[Ct]=ot?L.image[Ct].image:L.image[Ct],ut[Ct]=nt(L,ut[Ct]);let St=ut[0],It=g(St)||a,At=r.convert(L.format,L.colorSpace),Tt=r.convert(L.type),bt=b(L.internalFormat,At,Tt,L.colorSpace),Ot=a&&L.isVideoTexture!==!0,ne=U.__version===void 0||lt===!0,Te=v(L,St,It);O(n.TEXTURE_CUBE_MAP,L,It);let re;if(Q){Ot&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Te,bt,St.width,St.height);for(let Ct=0;Ct<6;Ct++){re=ut[Ct].mipmaps;for(let st=0;st<re.length;st++){let Rt=re[st];L.format!==Ui?At!==null?Ot?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,st,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,st,bt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,st,0,0,Rt.width,Rt.height,At,Tt,Rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,st,bt,Rt.width,Rt.height,0,At,Tt,Rt.data)}}}else{re=L.mipmaps,Ot&&ne&&(re.length>0&&Te++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Te,bt,ut[0].width,ut[0].height));for(let Ct=0;Ct<6;Ct++)if(ot){Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ut[Ct].width,ut[Ct].height,At,Tt,ut[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,ut[Ct].width,ut[Ct].height,0,At,Tt,ut[Ct].data);for(let st=0;st<re.length;st++){let Y=re[st].image[Ct].image;Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,st+1,0,0,Y.width,Y.height,At,Tt,Y.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,st+1,bt,Y.width,Y.height,0,At,Tt,Y.data)}}else{Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,At,Tt,ut[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,At,Tt,ut[Ct]);for(let st=0;st<re.length;st++){let Rt=re[st];Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,st+1,0,0,At,Tt,Rt.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,st+1,bt,At,Tt,Rt.image[Ct])}}}S(L,It)&&_(n.TEXTURE_CUBE_MAP),U.__version=d.version,L.onUpdate&&L.onUpdate(L)}R.__version=L.version}function Mt(R,L,J,lt,d,U){let q=r.convert(J.format,J.colorSpace),$=r.convert(J.type),it=b(J.internalFormat,q,$,J.colorSpace);if(!i.get(L).__hasExternalTextures){let ot=Math.max(1,L.width>>U),ut=Math.max(1,L.height>>U);d===n.TEXTURE_3D||d===n.TEXTURE_2D_ARRAY?e.texImage3D(d,U,it,ot,ut,L.depth,0,q,$,null):e.texImage2D(d,U,it,ot,ut,0,q,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),et(L)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,d,i.get(J).__webglTexture,0,X(L)):(d===n.TEXTURE_2D||d>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&d<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,d,i.get(J).__webglTexture,U),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(R,L,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),L.depthBuffer&&!L.stencilBuffer){let lt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(J||et(L)){let d=L.depthTexture;d&&d.isDepthTexture&&(d.type===Ws?lt=n.DEPTH_COMPONENT32F:d.type===Hs&&(lt=n.DEPTH_COMPONENT24));let U=X(L);et(L)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,U,lt,L.width,L.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,U,lt,L.width,L.height)}else n.renderbufferStorage(n.RENDERBUFFER,lt,L.width,L.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(L.depthBuffer&&L.stencilBuffer){let lt=X(L);J&&et(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,n.DEPTH24_STENCIL8,L.width,L.height):et(L)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,n.DEPTH24_STENCIL8,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let lt=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let d=0;d<lt.length;d++){let U=lt[d],q=r.convert(U.format,U.colorSpace),$=r.convert(U.type),it=b(U.internalFormat,q,$,U.colorSpace),Q=X(L);J&&et(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,it,L.width,L.height):et(L)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,it,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,it,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(R,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(L.depthTexture).__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),K(L.depthTexture,0);let lt=i.get(L.depthTexture).__webglTexture,d=X(L);if(L.depthTexture.format===Cr)et(L)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(L.depthTexture.format===To)et(L)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Pt(R){let L=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!L.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");_t(L.__webglFramebuffer,R)}else if(J){L.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[lt]),L.__webglDepthbuffer[lt]=n.createRenderbuffer(),Lt(L.__webglDepthbuffer[lt],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer=n.createRenderbuffer(),Lt(L.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(R,L,J){let lt=i.get(R);L!==void 0&&Mt(lt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Pt(R)}function dt(R){let L=R.texture,J=i.get(R),lt=i.get(L);R.addEventListener("dispose",D),R.isWebGLMultipleRenderTargets!==!0&&(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=L.version,o.memory.textures++);let d=R.isWebGLCubeRenderTarget===!0,U=R.isWebGLMultipleRenderTargets===!0,q=g(R)||a;if(d){J.__webglFramebuffer=[];for(let $=0;$<6;$++)if(a&&L.mipmaps&&L.mipmaps.length>0){J.__webglFramebuffer[$]=[];for(let it=0;it<L.mipmaps.length;it++)J.__webglFramebuffer[$][it]=n.createFramebuffer()}else J.__webglFramebuffer[$]=n.createFramebuffer()}else{if(a&&L.mipmaps&&L.mipmaps.length>0){J.__webglFramebuffer=[];for(let $=0;$<L.mipmaps.length;$++)J.__webglFramebuffer[$]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(U)if(s.drawBuffers){let $=R.texture;for(let it=0,Q=$.length;it<Q;it++){let ot=i.get($[it]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&et(R)===!1){let $=U?L:[L];J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let it=0;it<$.length;it++){let Q=$[it];J.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[it]);let ot=r.convert(Q.format,Q.colorSpace),ut=r.convert(Q.type),St=b(Q.internalFormat,ot,ut,Q.colorSpace,R.isXRRenderTarget===!0),It=X(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,St,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,J.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(J.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(d){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),O(n.TEXTURE_CUBE_MAP,L,q);for(let $=0;$<6;$++)if(a&&L.mipmaps&&L.mipmaps.length>0)for(let it=0;it<L.mipmaps.length;it++)Mt(J.__webglFramebuffer[$][it],R,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,it);else Mt(J.__webglFramebuffer[$],R,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(L,q)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(U){let $=R.texture;for(let it=0,Q=$.length;it<Q;it++){let ot=$[it],ut=i.get(ot);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),O(n.TEXTURE_2D,ot,q),Mt(J.__webglFramebuffer,R,ot,n.COLOR_ATTACHMENT0+it,n.TEXTURE_2D,0),S(ot,q)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?$=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture($,lt.__webglTexture),O($,L,q),a&&L.mipmaps&&L.mipmaps.length>0)for(let it=0;it<L.mipmaps.length;it++)Mt(J.__webglFramebuffer[it],R,L,n.COLOR_ATTACHMENT0,$,it);else Mt(J.__webglFramebuffer,R,L,n.COLOR_ATTACHMENT0,$,0);S(L,q)&&_($),e.unbindTexture()}R.depthBuffer&&Pt(R)}function de(R){let L=g(R)||a,J=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let lt=0,d=J.length;lt<d;lt++){let U=J[lt];if(S(U,L)){let q=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,$=i.get(U).__webglTexture;e.bindTexture(q,$),_(q),e.unbindTexture()}}}function zt(R){if(a&&R.samples>0&&et(R)===!1){let L=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],J=R.width,lt=R.height,d=n.COLOR_BUFFER_BIT,U=[],q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=i.get(R),it=R.isWebGLMultipleRenderTargets===!0;if(it)for(let Q=0;Q<L.length;Q++)e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let Q=0;Q<L.length;Q++){U.push(n.COLOR_ATTACHMENT0+Q),R.depthBuffer&&U.push(q);let ot=$.__ignoreDepthValues!==void 0?$.__ignoreDepthValues:!1;if(ot===!1&&(R.depthBuffer&&(d|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(d|=n.STENCIL_BUFFER_BIT)),it&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$.__webglColorRenderbuffer[Q]),ot===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[q]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[q])),it){let ut=i.get(L[Q]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,J,lt,0,0,J,lt,d,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,U)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let Q=0;Q<L.length;Q++){e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,$.__webglColorRenderbuffer[Q]);let ot=i.get(L[Q]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}}function X(R){return Math.min(s.maxSamples,R.samples)}function et(R){let L=i.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function ht(R){let L=o.render.frame;h.get(R)!==L&&(h.set(R,L),R.update())}function nt(R,L){let J=R.colorSpace,lt=R.format,d=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===uh||J!==ys&&J!==hi&&(Ie.getTransfer(J)===ze?a===!1?t.has("EXT_sRGB")===!0&&lt===Ui?(R.format=uh,R.minFilter=ui,R.generateMipmaps=!1):L=Zl.sRGBToLinear(L):(lt!==Ui||d!==$s)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),L}this.allocateTextureUnit=I,this.resetTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=tt,this.rebindTextures=Vt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=et}function YM(n,t,e){let i=e.isWebGL2;function s(r,o=hi){let a,l=Ie.getTransfer(o);if(r===$s)return n.UNSIGNED_BYTE;if(r===em)return n.UNSIGNED_SHORT_4_4_4_4;if(r===nm)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Cx)return n.BYTE;if(r===Rx)return n.SHORT;if(r===Hh)return n.UNSIGNED_SHORT;if(r===tm)return n.INT;if(r===Hs)return n.UNSIGNED_INT;if(r===Ws)return n.FLOAT;if(r===Ta)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Px)return n.ALPHA;if(r===Ui)return n.RGBA;if(r===Lx)return n.LUMINANCE;if(r===Ix)return n.LUMINANCE_ALPHA;if(r===Cr)return n.DEPTH_COMPONENT;if(r===To)return n.DEPTH_STENCIL;if(r===uh)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Dx)return n.RED;if(r===im)return n.RED_INTEGER;if(r===kx)return n.RG;if(r===sm)return n.RG_INTEGER;if(r===rm)return n.RGBA_INTEGER;if(r===Eu||r===Au||r===Cu||r===Ru)if(l===ze)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Eu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Au)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ru)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Eu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Au)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ru)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sf||r===bf||r===Tf||r===Ef)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Sf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Tf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ef)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===om)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Af||r===Cf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Af)return l===ze?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Cf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Rf||r===Pf||r===Lf||r===If||r===Df||r===kf||r===Uf||r===Nf||r===Of||r===zf||r===Ff||r===Bf||r===Vf||r===Gf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Rf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Lf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===If)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Df)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Uf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Of)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===zf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ff)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Gf)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pu||r===Hf||r===Wf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Pu)return l===ze?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ux||r===qf||r===Xf||r===$f)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Pu)return a.COMPRESSED_RED_RGTC1_EXT;if(r===qf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===$f)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ar?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var bh=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qt=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},jM={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Th=class extends js{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,x=null,y=e.getContextAttributes(),g=null,m=null,S=[],_=[],b=new ee,v=null,M=new Sn;M.layers.enable(1),M.viewport=new yn;let A=new Sn;A.layers.enable(2),A.viewport=new yn;let D=[M,A],w=new bh;w.layers.enable(1),w.layers.enable(2);let E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let H=S[O];return H===void 0&&(H=new wa,S[O]=H),H.getTargetRaySpace()},this.getControllerGrip=function(O){let H=S[O];return H===void 0&&(H=new wa,S[O]=H),H.getGripSpace()},this.getHand=function(O){let H=S[O];return H===void 0&&(H=new wa,S[O]=H),H.getHandSpace()};function T(O){let H=_.indexOf(O.inputSource);if(H===-1)return;let Z=S[H];Z!==void 0&&(Z.update(O.inputSource,O.frame,c||o),Z.dispatchEvent({type:O.type,data:O.inputSource}))}function k(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",I);for(let O=0;O<S.length;O++){let H=_[O];H!==null&&(_[O]=null,S[O].disconnect(H))}E=null,P=null,t.setRenderTarget(g),p=null,u=null,f=null,s=null,m=null,N.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",k),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let H={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new ei(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:$s,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let H=null,Z=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=y.stencil?To:Cr,Z=y.stencil?Ar:Hs);let Mt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),m=new ei(u.textureWidth,u.textureHeight,{format:Ui,type:$s,depthTexture:new rc(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Lt=t.properties.get(m);Lt.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),N.setContext(s),N.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(O){for(let H=0;H<O.removed.length;H++){let Z=O.removed[H],pt=_.indexOf(Z);pt>=0&&(_[pt]=null,S[pt].disconnect(Z))}for(let H=0;H<O.added.length;H++){let Z=O.added[H],pt=_.indexOf(Z);if(pt===-1){for(let Lt=0;Lt<S.length;Lt++)if(Lt>=_.length){_.push(Z),pt=Lt;break}else if(_[Lt]===null){_[Lt]=Z,pt=Lt;break}if(pt===-1)break}let Mt=S[pt];Mt&&Mt.connect(Z)}}let G=new ct,K=new ct;function V(O,H,Z){G.setFromMatrixPosition(H.matrixWorld),K.setFromMatrixPosition(Z.matrixWorld);let pt=G.distanceTo(K),Mt=H.projectionMatrix.elements,Lt=Z.projectionMatrix.elements,_t=Mt[14]/(Mt[10]-1),Pt=Mt[14]/(Mt[10]+1),Vt=(Mt[9]+1)/Mt[5],dt=(Mt[9]-1)/Mt[5],de=(Mt[8]-1)/Mt[0],zt=(Lt[8]+1)/Lt[0],X=_t*de,et=_t*zt,ht=pt/(-de+zt),nt=ht*-de;H.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(nt),O.translateZ(ht),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();let R=_t+ht,L=Pt+ht,J=X-nt,lt=et+(pt-nt),d=Vt*Pt/L*R,U=dt*Pt/L*R;O.projectionMatrix.makePerspective(J,lt,d,U,R,L),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function j(O,H){H===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(H.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;w.near=A.near=M.near=O.near,w.far=A.far=M.far=O.far,(E!==w.near||P!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),E=w.near,P=w.far);let H=O.parent,Z=w.cameras;j(w,H);for(let pt=0;pt<Z.length;pt++)j(Z[pt],H);Z.length===2?V(w,M,A):w.projectionMatrix.copy(M.projectionMatrix),tt(O,w,H)};function tt(O,H,Z){Z===null?O.matrix.copy(H.matrixWorld):(O.matrix.copy(Z.matrixWorld),O.matrix.invert(),O.matrix.multiply(H.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(H.projectionMatrix),O.projectionMatrixInverse.copy(H.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ea*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)};let z=null;function C(O,H){if(h=H.getViewerPose(c||o),x=H,h!==null){let Z=h.views;p!==null&&(t.setRenderTargetFramebuffer(m,p.framebuffer),t.setRenderTarget(m));let pt=!1;Z.length!==w.cameras.length&&(w.cameras.length=0,pt=!0);for(let Mt=0;Mt<Z.length;Mt++){let Lt=Z[Mt],_t=null;if(p!==null)_t=p.getViewport(Lt);else{let Vt=f.getViewSubImage(u,Lt);_t=Vt.viewport,Mt===0&&(t.setRenderTargetTextures(m,Vt.colorTexture,u.ignoreDepthValues?void 0:Vt.depthStencilTexture),t.setRenderTarget(m))}let Pt=D[Mt];Pt===void 0&&(Pt=new Sn,Pt.layers.enable(Mt),Pt.viewport=new yn,D[Mt]=Pt),Pt.matrix.fromArray(Lt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Lt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(_t.x,_t.y,_t.width,_t.height),Mt===0&&(w.matrix.copy(Pt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),pt===!0&&w.cameras.push(Pt)}}for(let Z=0;Z<S.length;Z++){let pt=_[Z],Mt=S[Z];pt!==null&&Mt!==void 0&&Mt.update(pt,H,c||o)}z&&z(O,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),x=null}let N=new pm;N.setAnimationLoop(C),this.setAnimationLoop=function(O){z=O},this.dispose=function(){}}};function ZM(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,fm(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,S,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m).envMap;if(S&&(g.envMap.value=S,g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,S){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function JM(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,_){let b=_.program;i.uniformBlockBinding(S,b)}function c(S,_){let b=s[S.id];b===void 0&&(x(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",g));let v=_.program;i.updateUBOMapping(S,v);let M=t.render.frame;r[S.id]!==M&&(u(S),r[S.id]=M)}function h(S){let _=f();S.__bindingPointIndex=_;let b=n.createBuffer(),v=S.__size,M=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let _=s[S.id],b=S.uniforms,v=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,A=b.length;M<A;M++){let D=Array.isArray(b[M])?b[M]:[b[M]];for(let w=0,E=D.length;w<E;w++){let P=D[w];if(p(P,M,w,v)===!0){let T=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],I=0;for(let G=0;G<k.length;G++){let K=k[G],V=y(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,T+I,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,I),I+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,_,b,v){let M=S.value,A=_+"_"+b;if(v[A]===void 0)return typeof M=="number"||typeof M=="boolean"?v[A]=M:v[A]=M.clone(),!0;{let D=v[A];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return v[A]=M,!0}else if(D.equals(M)===!1)return D.copy(M),!0}return!1}function x(S){let _=S.uniforms,b=0,v=16;for(let A=0,D=_.length;A<D;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,P=w.length;E<P;E++){let T=w[E],k=Array.isArray(T.value)?T.value:[T.value];for(let I=0,G=k.length;I<G;I++){let K=k[I],V=y(K),j=b%v;j!==0&&v-j<V.boundary&&(b+=v-j),T.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=b,b+=V.storage}}}let M=b%v;return M>0&&(b+=v-M),S.__size=b,S.__cache={},this}function y(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function g(S){let _=S.target;_.removeEventListener("dispose",g);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ra=class{constructor(t={}){let{canvas:e=oy(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let p=new Uint32Array(4),x=new Int32Array(4),y=null,g=null,m=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this._useLegacyLights=!1,this.toneMapping=Xs,this.toneMappingExposure=1;let _=this,b=!1,v=0,M=0,A=null,D=-1,w=null,E=new yn,P=new yn,T=null,k=new Wt(0),I=0,G=e.width,K=e.height,V=1,j=null,tt=null,z=new yn(0,0,G,K),C=new yn(0,0,G,K),N=!1,O=new Ca,H=!1,Z=!1,pt=null,Mt=new _e,Lt=new ee,_t=new ct,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Vt(){return A===null?V:1}let dt=i;function de(B,ft){for(let vt=0;vt<B.length;vt++){let at=B[vt],mt=e.getContext(at,ft);if(mt!==null)return mt}return null}try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),dt===null){let ft=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&ft.shift(),dt=de(ft,B),dt===null)throw de(ft)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&dt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),dt.getShaderPrecisionFormat===void 0&&(dt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let zt,X,et,ht,nt,R,L,J,lt,d,U,q,$,it,Q,ot,ut,St,It,At,Tt,bt,Ot,ne;function Te(){zt=new g_(dt),X=new u_(dt,zt,t),zt.init(X),bt=new YM(dt,zt,X),et=new XM(dt,zt,X),ht=new v_(dt),nt=new kM,R=new $M(dt,zt,et,nt,X,bt,ht),L=new d_(_),J=new m_(_),lt=new Ay(dt,X),Ot=new l_(dt,zt,lt,X),d=new x_(dt,lt,ht,Ot),U=new S_(dt,d,lt,ht),It=new w_(dt,X,R),ot=new h_(nt),q=new DM(_,L,J,zt,X,Ot,ot),$=new ZM(_,nt),it=new NM,Q=new GM(zt,X),St=new a_(_,L,J,et,U,u,l),ut=new qM(_,U,X),ne=new JM(dt,ht,X,et),At=new c_(dt,zt,ht,X),Tt=new y_(dt,zt,ht,X),ht.programs=q.programs,_.capabilities=X,_.extensions=zt,_.properties=nt,_.renderLists=it,_.shadowMap=ut,_.state=et,_.info=ht}Te();let re=new Th(_,dt);this.xr=re,this.getContext=function(){return dt},this.getContextAttributes=function(){return dt.getContextAttributes()},this.forceContextLoss=function(){let B=zt.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=zt.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(B){B!==void 0&&(V=B,this.setSize(G,K,!1))},this.getSize=function(B){return B.set(G,K)},this.setSize=function(B,ft,vt=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=B,K=ft,e.width=Math.floor(B*V),e.height=Math.floor(ft*V),vt===!0&&(e.style.width=B+"px",e.style.height=ft+"px"),this.setViewport(0,0,B,ft)},this.getDrawingBufferSize=function(B){return B.set(G*V,K*V).floor()},this.setDrawingBufferSize=function(B,ft,vt){G=B,K=ft,V=vt,e.width=Math.floor(B*vt),e.height=Math.floor(ft*vt),this.setViewport(0,0,B,ft)},this.getCurrentViewport=function(B){return B.copy(E)},this.getViewport=function(B){return B.copy(z)},this.setViewport=function(B,ft,vt,at){B.isVector4?z.set(B.x,B.y,B.z,B.w):z.set(B,ft,vt,at),et.viewport(E.copy(z).multiplyScalar(V).floor())},this.getScissor=function(B){return B.copy(C)},this.setScissor=function(B,ft,vt,at){B.isVector4?C.set(B.x,B.y,B.z,B.w):C.set(B,ft,vt,at),et.scissor(P.copy(C).multiplyScalar(V).floor())},this.getScissorTest=function(){return N},this.setScissorTest=function(B){et.setScissorTest(N=B)},this.setOpaqueSort=function(B){j=B},this.setTransparentSort=function(B){tt=B},this.getClearColor=function(B){return B.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(B=!0,ft=!0,vt=!0){let at=0;if(B){let mt=!1;if(A!==null){let Bt=A.texture.format;mt=Bt===rm||Bt===sm||Bt===im}if(mt){let Bt=A.texture.type,Kt=Bt===$s||Bt===Hs||Bt===Hh||Bt===Ar||Bt===em||Bt===nm,ie=St.getClearColor(),ue=St.getClearAlpha(),ge=ie.r,he=ie.g,fe=ie.b;Kt?(p[0]=ge,p[1]=he,p[2]=fe,p[3]=ue,dt.clearBufferuiv(dt.COLOR,0,p)):(x[0]=ge,x[1]=he,x[2]=fe,x[3]=ue,dt.clearBufferiv(dt.COLOR,0,x))}else at|=dt.COLOR_BUFFER_BIT}ft&&(at|=dt.DEPTH_BUFFER_BIT),vt&&(at|=dt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),it.dispose(),Q.dispose(),nt.dispose(),L.dispose(),J.dispose(),U.dispose(),Ot.dispose(),ne.dispose(),q.dispose(),re.dispose(),re.removeEventListener("sessionstart",oe),re.removeEventListener("sessionend",Ae),pt&&(pt.dispose(),pt=null),Ve.stop()};function Ct(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let B=ht.autoReset,ft=ut.enabled,vt=ut.autoUpdate,at=ut.needsUpdate,mt=ut.type;Te(),ht.autoReset=B,ut.enabled=ft,ut.autoUpdate=vt,ut.needsUpdate=at,ut.type=mt}function Rt(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Y(B){let ft=B.target;ft.removeEventListener("dispose",Y),F(ft)}function F(B){xt(B),nt.remove(B)}function xt(B){let ft=nt.get(B).programs;ft!==void 0&&(ft.forEach(function(vt){q.releaseProgram(vt)}),B.isShaderMaterial&&q.releaseShaderCache(B))}this.renderBufferDirect=function(B,ft,vt,at,mt,Bt){ft===null&&(ft=Pt);let Kt=mt.isMesh&&mt.matrixWorld.determinant()<0,ie=_u(B,ft,vt,at,mt);et.setMaterial(at,Kt);let ue=vt.index,ge=1;if(at.wireframe===!0){if(ue=d.getWireframeAttribute(vt),ue===void 0)return;ge=2}let he=vt.drawRange,fe=vt.attributes.position,tn=he.start*ge,Kn=(he.start+he.count)*ge;Bt!==null&&(tn=Math.max(tn,Bt.start*ge),Kn=Math.min(Kn,(Bt.start+Bt.count)*ge)),ue!==null?(tn=Math.max(tn,0),Kn=Math.min(Kn,ue.count)):fe!=null&&(tn=Math.max(tn,0),Kn=Math.min(Kn,fe.count));let mn=Kn-tn;if(mn<0||mn===1/0)return;Ot.setup(mt,at,ie,vt,ue);let cs,qe=At;if(ue!==null&&(cs=lt.get(ue),qe=Tt,qe.setIndex(cs)),mt.isMesh)at.wireframe===!0?(et.setLineWidth(at.wireframeLinewidth*Vt()),qe.setMode(dt.LINES)):qe.setMode(dt.TRIANGLES);else if(mt.isLine){let xe=at.linewidth;xe===void 0&&(xe=1),et.setLineWidth(xe*Vt()),mt.isLineSegments?qe.setMode(dt.LINES):mt.isLineLoop?qe.setMode(dt.LINE_LOOP):qe.setMode(dt.LINE_STRIP)}else mt.isPoints?qe.setMode(dt.POINTS):mt.isSprite&&qe.setMode(dt.TRIANGLES);if(mt.isBatchedMesh)qe.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else if(mt.isInstancedMesh)qe.renderInstances(tn,mn,mt.count);else if(vt.isInstancedBufferGeometry){let xe=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Mu=Math.min(vt.instanceCount,xe);qe.renderInstances(tn,mn,Mu)}else qe.render(tn,mn)};function Dt(B,ft,vt){B.transparent===!0&&B.side===De&&B.forceSinglePass===!1?(B.side=Ln,B.needsUpdate=!0,gr(B,ft,vt),B.side=Ys,B.needsUpdate=!0,gr(B,ft,vt),B.side=De):gr(B,ft,vt)}this.compile=function(B,ft,vt=null){vt===null&&(vt=B),g=Q.get(vt),g.init(),S.push(g),vt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(ft.layers)&&(g.pushLight(mt),mt.castShadow&&g.pushShadow(mt))}),B!==vt&&B.traverseVisible(function(mt){mt.isLight&&mt.layers.test(ft.layers)&&(g.pushLight(mt),mt.castShadow&&g.pushShadow(mt))}),g.setupLights(_._useLegacyLights);let at=new Set;return B.traverse(function(mt){let Bt=mt.material;if(Bt)if(Array.isArray(Bt))for(let Kt=0;Kt<Bt.length;Kt++){let ie=Bt[Kt];Dt(ie,vt,mt),at.add(ie)}else Dt(Bt,vt,mt),at.add(Bt)}),S.pop(),g=null,at},this.compileAsync=function(B,ft,vt=null){let at=this.compile(B,ft,vt);return new Promise(mt=>{function Bt(){if(at.forEach(function(Kt){nt.get(Kt).currentProgram.isReady()&&at.delete(Kt)}),at.size===0){mt(B);return}setTimeout(Bt,10)}zt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let kt=null;function Ht(B){kt&&kt(B)}function oe(){Ve.stop()}function Ae(){Ve.start()}let Ve=new pm;Ve.setAnimationLoop(Ht),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(B){kt=B,re.setAnimationLoop(B),B===null?Ve.stop():Ve.start()},re.addEventListener("sessionstart",oe),re.addEventListener("sessionend",Ae),this.render=function(B,ft){if(ft!==void 0&&ft.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(ft),ft=re.getCamera()),B.isScene===!0&&B.onBeforeRender(_,B,ft,A),g=Q.get(B,S.length),g.init(),S.push(g),Mt.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),O.setFromProjectionMatrix(Mt),Z=this.localClippingEnabled,H=ot.init(this.clippingPlanes,Z),y=it.get(B,m.length),y.init(),m.push(y),ai(B,ft,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(j,tt),this.info.render.frame++,H===!0&&ot.beginShadows();let vt=g.state.shadowsArray;if(ut.render(vt,B,ft),H===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),St.render(y,B),g.setupLights(_._useLegacyLights),ft.isArrayCamera){let at=ft.cameras;for(let mt=0,Bt=at.length;mt<Bt;mt++){let Kt=at[mt];ol(y,B,Kt,Kt.viewport)}}else ol(y,B,ft);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),B.isScene===!0&&B.onAfterRender(_,B,ft),Ot.resetDefaultState(),D=-1,w=null,S.pop(),S.length>0?g=S[S.length-1]:g=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function ai(B,ft,vt,at){if(B.visible===!1)return;if(B.layers.test(ft.layers)){if(B.isGroup)vt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ft);else if(B.isLight)g.pushLight(B),B.castShadow&&g.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||O.intersectsSprite(B)){at&&_t.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Mt);let Kt=U.update(B),ie=B.material;ie.visible&&y.push(B,Kt,ie,vt,_t.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||O.intersectsObject(B))){let Kt=U.update(B),ie=B.material;if(at&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),_t.copy(B.boundingSphere.center)):(Kt.boundingSphere===null&&Kt.computeBoundingSphere(),_t.copy(Kt.boundingSphere.center)),_t.applyMatrix4(B.matrixWorld).applyMatrix4(Mt)),Array.isArray(ie)){let ue=Kt.groups;for(let ge=0,he=ue.length;ge<he;ge++){let fe=ue[ge],tn=ie[fe.materialIndex];tn&&tn.visible&&y.push(B,Kt,tn,vt,_t.z,fe)}}else ie.visible&&y.push(B,Kt,ie,vt,_t.z,null)}}let Bt=B.children;for(let Kt=0,ie=Bt.length;Kt<ie;Kt++)ai(Bt[Kt],ft,vt,at)}function ol(B,ft,vt,at){let mt=B.opaque,Bt=B.transmissive,Kt=B.transparent;g.setupLightsView(vt),H===!0&&ot.setGlobalState(_.clippingPlanes,vt),Bt.length>0&&jr(mt,Bt,ft,vt),at&&et.viewport(E.copy(at)),mt.length>0&&Os(mt,ft,vt),Bt.length>0&&Os(Bt,ft,vt),Kt.length>0&&Os(Kt,ft,vt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function jr(B,ft,vt,at){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;let Bt=X.isWebGL2;pt===null&&(pt=new ei(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")?Ta:$s,minFilter:ba,samples:Bt?4:0})),_.getDrawingBufferSize(Lt),Bt?pt.setSize(Lt.x,Lt.y):pt.setSize(Yl(Lt.x),Yl(Lt.y));let Kt=_.getRenderTarget();_.setRenderTarget(pt),_.getClearColor(k),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let ie=_.toneMapping;_.toneMapping=Xs,Os(B,vt,at),R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt);let ue=!1;for(let ge=0,he=ft.length;ge<he;ge++){let fe=ft[ge],tn=fe.object,Kn=fe.geometry,mn=fe.material,cs=fe.group;if(mn.side===De&&tn.layers.test(at.layers)){let qe=mn.side;mn.side=Ln,mn.needsUpdate=!0,la(tn,vt,at,Kn,mn,cs),mn.side=qe,mn.needsUpdate=!0,ue=!0}}ue===!0&&(R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt)),_.setRenderTarget(Kt),_.setClearColor(k,I),_.toneMapping=ie}function Os(B,ft,vt){let at=ft.isScene===!0?ft.overrideMaterial:null;for(let mt=0,Bt=B.length;mt<Bt;mt++){let Kt=B[mt],ie=Kt.object,ue=Kt.geometry,ge=at===null?Kt.material:at,he=Kt.group;ie.layers.test(vt.layers)&&la(ie,ft,vt,ue,ge,he)}}function la(B,ft,vt,at,mt,Bt){B.onBeforeRender(_,ft,vt,at,mt,Bt),B.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),mt.onBeforeRender(_,ft,vt,at,B,Bt),mt.transparent===!0&&mt.side===De&&mt.forceSinglePass===!1?(mt.side=Ln,mt.needsUpdate=!0,_.renderBufferDirect(vt,ft,at,mt,B,Bt),mt.side=Ys,mt.needsUpdate=!0,_.renderBufferDirect(vt,ft,at,mt,B,Bt),mt.side=De):_.renderBufferDirect(vt,ft,at,mt,B,Bt),B.onAfterRender(_,ft,vt,at,mt,Bt)}function gr(B,ft,vt){ft.isScene!==!0&&(ft=Pt);let at=nt.get(B),mt=g.state.lights,Bt=g.state.shadowsArray,Kt=mt.state.version,ie=q.getParameters(B,mt.state,Bt,ft,vt),ue=q.getProgramCacheKey(ie),ge=at.programs;at.environment=B.isMeshStandardMaterial?ft.environment:null,at.fog=ft.fog,at.envMap=(B.isMeshStandardMaterial?J:L).get(B.envMap||at.environment),ge===void 0&&(B.addEventListener("dispose",Y),ge=new Map,at.programs=ge);let he=ge.get(ue);if(he!==void 0){if(at.currentProgram===he&&at.lightsStateVersion===Kt)return ll(B,ie),he}else ie.uniforms=q.getUniforms(B),B.onBuild(vt,ie,_),B.onBeforeCompile(ie,_),he=q.acquireProgram(ie,ue),ge.set(ue,he),at.uniforms=ie.uniforms;let fe=at.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(fe.clippingPlanes=ot.uniform),ll(B,ie),at.needsLights=ul(B),at.lightsStateVersion=Kt,at.needsLights&&(fe.ambientLightColor.value=mt.state.ambient,fe.lightProbe.value=mt.state.probe,fe.directionalLights.value=mt.state.directional,fe.directionalLightShadows.value=mt.state.directionalShadow,fe.spotLights.value=mt.state.spot,fe.spotLightShadows.value=mt.state.spotShadow,fe.rectAreaLights.value=mt.state.rectArea,fe.ltc_1.value=mt.state.rectAreaLTC1,fe.ltc_2.value=mt.state.rectAreaLTC2,fe.pointLights.value=mt.state.point,fe.pointLightShadows.value=mt.state.pointShadow,fe.hemisphereLights.value=mt.state.hemi,fe.directionalShadowMap.value=mt.state.directionalShadowMap,fe.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,fe.spotShadowMap.value=mt.state.spotShadowMap,fe.spotLightMatrix.value=mt.state.spotLightMatrix,fe.spotLightMap.value=mt.state.spotLightMap,fe.pointShadowMap.value=mt.state.pointShadowMap,fe.pointShadowMatrix.value=mt.state.pointShadowMatrix),at.currentProgram=he,at.uniformsList=null,he}function al(B){if(B.uniformsList===null){let ft=B.currentProgram.getUniforms();B.uniformsList=wo.seqWithValue(ft.seq,B.uniforms)}return B.uniformsList}function ll(B,ft){let vt=nt.get(B);vt.outputColorSpace=ft.outputColorSpace,vt.batching=ft.batching,vt.instancing=ft.instancing,vt.instancingColor=ft.instancingColor,vt.skinning=ft.skinning,vt.morphTargets=ft.morphTargets,vt.morphNormals=ft.morphNormals,vt.morphColors=ft.morphColors,vt.morphTargetsCount=ft.morphTargetsCount,vt.numClippingPlanes=ft.numClippingPlanes,vt.numIntersection=ft.numClipIntersection,vt.vertexAlphas=ft.vertexAlphas,vt.vertexTangents=ft.vertexTangents,vt.toneMapping=ft.toneMapping}function _u(B,ft,vt,at,mt){ft.isScene!==!0&&(ft=Pt),R.resetTextureUnits();let Bt=ft.fog,Kt=at.isMeshStandardMaterial?ft.environment:null,ie=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ys,ue=(at.isMeshStandardMaterial?J:L).get(at.envMap||Kt),ge=at.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,he=!!vt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),fe=!!vt.morphAttributes.position,tn=!!vt.morphAttributes.normal,Kn=!!vt.morphAttributes.color,mn=Xs;at.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(mn=_.toneMapping);let cs=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,qe=cs!==void 0?cs.length:0,xe=nt.get(at),Mu=g.state.lights;if(H===!0&&(Z===!0||B!==w)){let li=B===w&&at.id===D;ot.setState(at,B,li)}let $e=!1;at.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==Mu.state.version||xe.outputColorSpace!==ie||mt.isBatchedMesh&&xe.batching===!1||!mt.isBatchedMesh&&xe.batching===!0||mt.isInstancedMesh&&xe.instancing===!1||!mt.isInstancedMesh&&xe.instancing===!0||mt.isSkinnedMesh&&xe.skinning===!1||!mt.isSkinnedMesh&&xe.skinning===!0||mt.isInstancedMesh&&xe.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&xe.instancingColor===!1&&mt.instanceColor!==null||xe.envMap!==ue||at.fog===!0&&xe.fog!==Bt||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ot.numPlanes||xe.numIntersection!==ot.numIntersection)||xe.vertexAlphas!==ge||xe.vertexTangents!==he||xe.morphTargets!==fe||xe.morphNormals!==tn||xe.morphColors!==Kn||xe.toneMapping!==mn||X.isWebGL2===!0&&xe.morphTargetsCount!==qe)&&($e=!0):($e=!0,xe.__version=at.version);let xr=xe.currentProgram;$e===!0&&(xr=gr(at,ft,mt));let mf=!1,ca=!1,wu=!1,Cn=xr.getUniforms(),yr=xe.uniforms;if(et.useProgram(xr.program)&&(mf=!0,ca=!0,wu=!0),at.id!==D&&(D=at.id,ca=!0),mf||w!==B){Cn.setValue(dt,"projectionMatrix",B.projectionMatrix),Cn.setValue(dt,"viewMatrix",B.matrixWorldInverse);let li=Cn.map.cameraPosition;li!==void 0&&li.setValue(dt,_t.setFromMatrixPosition(B.matrixWorld)),X.logarithmicDepthBuffer&&Cn.setValue(dt,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Cn.setValue(dt,"isOrthographic",B.isOrthographicCamera===!0),w!==B&&(w=B,ca=!0,wu=!0)}if(mt.isSkinnedMesh){Cn.setOptional(dt,mt,"bindMatrix"),Cn.setOptional(dt,mt,"bindMatrixInverse");let li=mt.skeleton;li&&(X.floatVertexTextures?(li.boneTexture===null&&li.computeBoneTexture(),Cn.setValue(dt,"boneTexture",li.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}mt.isBatchedMesh&&(Cn.setOptional(dt,mt,"batchingTexture"),Cn.setValue(dt,"batchingTexture",mt._matricesTexture,R));let Su=vt.morphAttributes;if((Su.position!==void 0||Su.normal!==void 0||Su.color!==void 0&&X.isWebGL2===!0)&&It.update(mt,vt,xr),(ca||xe.receiveShadow!==mt.receiveShadow)&&(xe.receiveShadow=mt.receiveShadow,Cn.setValue(dt,"receiveShadow",mt.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(yr.envMap.value=ue,yr.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),ca&&(Cn.setValue(dt,"toneMappingExposure",_.toneMappingExposure),xe.needsLights&&cl(yr,wu),Bt&&at.fog===!0&&$.refreshFogUniforms(yr,Bt),$.refreshMaterialUniforms(yr,at,V,K,pt),wo.upload(dt,al(xe),yr,R)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(wo.upload(dt,al(xe),yr,R),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Cn.setValue(dt,"center",mt.center),Cn.setValue(dt,"modelViewMatrix",mt.modelViewMatrix),Cn.setValue(dt,"normalMatrix",mt.normalMatrix),Cn.setValue(dt,"modelMatrix",mt.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let li=at.uniformsGroups;for(let bu=0,W0=li.length;bu<W0;bu++)if(X.isWebGL2){let gf=li[bu];ne.update(gf,xr),ne.bind(gf,xr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return xr}function cl(B,ft){B.ambientLightColor.needsUpdate=ft,B.lightProbe.needsUpdate=ft,B.directionalLights.needsUpdate=ft,B.directionalLightShadows.needsUpdate=ft,B.pointLights.needsUpdate=ft,B.pointLightShadows.needsUpdate=ft,B.spotLights.needsUpdate=ft,B.spotLightShadows.needsUpdate=ft,B.rectAreaLights.needsUpdate=ft,B.hemisphereLights.needsUpdate=ft}function ul(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(B,ft,vt){nt.get(B.texture).__webglTexture=ft,nt.get(B.depthTexture).__webglTexture=vt;let at=nt.get(B);at.__hasExternalTextures=!0,at.__hasExternalTextures&&(at.__autoAllocateDepthBuffer=vt===void 0,at.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(B,ft){let vt=nt.get(B);vt.__webglFramebuffer=ft,vt.__useDefaultFramebuffer=ft===void 0},this.setRenderTarget=function(B,ft=0,vt=0){A=B,v=ft,M=vt;let at=!0,mt=null,Bt=!1,Kt=!1;if(B){let ue=nt.get(B);ue.__useDefaultFramebuffer!==void 0?(et.bindFramebuffer(dt.FRAMEBUFFER,null),at=!1):ue.__webglFramebuffer===void 0?R.setupRenderTarget(B):ue.__hasExternalTextures&&R.rebindTextures(B,nt.get(B.texture).__webglTexture,nt.get(B.depthTexture).__webglTexture);let ge=B.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(Kt=!0);let he=nt.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(he[ft])?mt=he[ft][vt]:mt=he[ft],Bt=!0):X.isWebGL2&&B.samples>0&&R.useMultisampledRTT(B)===!1?mt=nt.get(B).__webglMultisampledFramebuffer:Array.isArray(he)?mt=he[vt]:mt=he,E.copy(B.viewport),P.copy(B.scissor),T=B.scissorTest}else E.copy(z).multiplyScalar(V).floor(),P.copy(C).multiplyScalar(V).floor(),T=N;if(et.bindFramebuffer(dt.FRAMEBUFFER,mt)&&X.drawBuffers&&at&&et.drawBuffers(B,mt),et.viewport(E),et.scissor(P),et.setScissorTest(T),Bt){let ue=nt.get(B.texture);dt.framebufferTexture2D(dt.FRAMEBUFFER,dt.COLOR_ATTACHMENT0,dt.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ue.__webglTexture,vt)}else if(Kt){let ue=nt.get(B.texture),ge=ft||0;dt.framebufferTextureLayer(dt.FRAMEBUFFER,dt.COLOR_ATTACHMENT0,ue.__webglTexture,vt||0,ge)}D=-1},this.readRenderTargetPixels=function(B,ft,vt,at,mt,Bt,Kt){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=nt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Kt!==void 0&&(ie=ie[Kt]),ie){et.bindFramebuffer(dt.FRAMEBUFFER,ie);try{let ue=B.texture,ge=ue.format,he=ue.type;if(ge!==Ui&&bt.convert(ge)!==dt.getParameter(dt.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let fe=he===Ta&&(zt.has("EXT_color_buffer_half_float")||X.isWebGL2&&zt.has("EXT_color_buffer_float"));if(he!==$s&&bt.convert(he)!==dt.getParameter(dt.IMPLEMENTATION_COLOR_READ_TYPE)&&!(he===Ws&&(X.isWebGL2||zt.has("OES_texture_float")||zt.has("WEBGL_color_buffer_float")))&&!fe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=B.width-at&&vt>=0&&vt<=B.height-mt&&dt.readPixels(ft,vt,at,mt,bt.convert(ge),bt.convert(he),Bt)}finally{let ue=A!==null?nt.get(A).__webglFramebuffer:null;et.bindFramebuffer(dt.FRAMEBUFFER,ue)}}},this.copyFramebufferToTexture=function(B,ft,vt=0){let at=Math.pow(2,-vt),mt=Math.floor(ft.image.width*at),Bt=Math.floor(ft.image.height*at);R.setTexture2D(ft,0),dt.copyTexSubImage2D(dt.TEXTURE_2D,vt,0,0,B.x,B.y,mt,Bt),et.unbindTexture()},this.copyTextureToTexture=function(B,ft,vt,at=0){let mt=ft.image.width,Bt=ft.image.height,Kt=bt.convert(vt.format),ie=bt.convert(vt.type);R.setTexture2D(vt,0),dt.pixelStorei(dt.UNPACK_FLIP_Y_WEBGL,vt.flipY),dt.pixelStorei(dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,vt.premultiplyAlpha),dt.pixelStorei(dt.UNPACK_ALIGNMENT,vt.unpackAlignment),ft.isDataTexture?dt.texSubImage2D(dt.TEXTURE_2D,at,B.x,B.y,mt,Bt,Kt,ie,ft.image.data):ft.isCompressedTexture?dt.compressedTexSubImage2D(dt.TEXTURE_2D,at,B.x,B.y,ft.mipmaps[0].width,ft.mipmaps[0].height,Kt,ft.mipmaps[0].data):dt.texSubImage2D(dt.TEXTURE_2D,at,B.x,B.y,Kt,ie,ft.image),at===0&&vt.generateMipmaps&&dt.generateMipmap(dt.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(B,ft,vt,at,mt=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Bt=B.max.x-B.min.x+1,Kt=B.max.y-B.min.y+1,ie=B.max.z-B.min.z+1,ue=bt.convert(at.format),ge=bt.convert(at.type),he;if(at.isData3DTexture)R.setTexture3D(at,0),he=dt.TEXTURE_3D;else if(at.isDataArrayTexture||at.isCompressedArrayTexture)R.setTexture2DArray(at,0),he=dt.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}dt.pixelStorei(dt.UNPACK_FLIP_Y_WEBGL,at.flipY),dt.pixelStorei(dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),dt.pixelStorei(dt.UNPACK_ALIGNMENT,at.unpackAlignment);let fe=dt.getParameter(dt.UNPACK_ROW_LENGTH),tn=dt.getParameter(dt.UNPACK_IMAGE_HEIGHT),Kn=dt.getParameter(dt.UNPACK_SKIP_PIXELS),mn=dt.getParameter(dt.UNPACK_SKIP_ROWS),cs=dt.getParameter(dt.UNPACK_SKIP_IMAGES),qe=vt.isCompressedTexture?vt.mipmaps[mt]:vt.image;dt.pixelStorei(dt.UNPACK_ROW_LENGTH,qe.width),dt.pixelStorei(dt.UNPACK_IMAGE_HEIGHT,qe.height),dt.pixelStorei(dt.UNPACK_SKIP_PIXELS,B.min.x),dt.pixelStorei(dt.UNPACK_SKIP_ROWS,B.min.y),dt.pixelStorei(dt.UNPACK_SKIP_IMAGES,B.min.z),vt.isDataTexture||vt.isData3DTexture?dt.texSubImage3D(he,mt,ft.x,ft.y,ft.z,Bt,Kt,ie,ue,ge,qe.data):vt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),dt.compressedTexSubImage3D(he,mt,ft.x,ft.y,ft.z,Bt,Kt,ie,ue,qe.data)):dt.texSubImage3D(he,mt,ft.x,ft.y,ft.z,Bt,Kt,ie,ue,ge,qe),dt.pixelStorei(dt.UNPACK_ROW_LENGTH,fe),dt.pixelStorei(dt.UNPACK_IMAGE_HEIGHT,tn),dt.pixelStorei(dt.UNPACK_SKIP_PIXELS,Kn),dt.pixelStorei(dt.UNPACK_SKIP_ROWS,mn),dt.pixelStorei(dt.UNPACK_SKIP_IMAGES,cs),mt===0&&at.generateMipmaps&&dt.generateMipmap(he),et.unbindTexture()},this.initTexture=function(B){B.isCubeTexture?R.setTextureCube(B,0):B.isData3DTexture?R.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?R.setTexture2DArray(B,0):R.setTexture2D(B,0),et.unbindTexture()},this.resetState=function(){v=0,M=0,A=null,et.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Wh?"display-p3":"srgb",e.unpackColorSpace=Ie.workingColorSpace===yc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===un?Rr:am}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Rr?un:ys}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Eh=class extends Ra{};Eh.prototype.isWebGL1Renderer=!0;var oc=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ro=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Ah=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},On=new ct,ac=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pa=class extends ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fo,pa=new ct,po=new ct,mo=new ct,go=new ee,ma=new ee,_m=new _e,Dl=new ct,ga=new ct,kl=new ct,Op=new ee,th=new ee,zp=new ee,lc=class extends Re{constructor(t=new Pa){if(super(),this.isSprite=!0,this.type="Sprite",fo===void 0){fo=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ah(e,5);fo.setIndex([0,1,2,0,2,3]),fo.setAttribute("position",new ac(i,3,0,!1)),fo.setAttribute("uv",new ac(i,2,3,!1))}this.geometry=fo,this.material=t,this.center=new ee(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),po.setFromMatrixScale(this.matrixWorld),_m.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&po.multiplyScalar(-mo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ul(Dl.set(-.5,-.5,0),mo,o,po,s,r),Ul(ga.set(.5,-.5,0),mo,o,po,s,r),Ul(kl.set(.5,.5,0),mo,o,po,s,r),Op.set(0,0),th.set(1,0),zp.set(1,1);let a=t.ray.intersectTriangle(Dl,ga,kl,!1,pa);if(a===null&&(Ul(ga.set(-.5,.5,0),mo,o,po,s,r),th.set(0,1),a=t.ray.intersectTriangle(Dl,kl,ga,!1,pa),a===null))return;let l=t.ray.origin.distanceTo(pa);l<t.near||l>t.far||e.push({distance:l,point:pa.clone(),uv:Er.getInterpolation(pa,Dl,ga,kl,Op,th,zp,new ee),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ul(n,t,e,i,s,r){go.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ma.x=r*go.x-s*go.y,ma.y=s*go.x+r*go.y):ma.copy(go),n.copy(t),n.x+=ma.x,n.y+=ma.y,n.applyMatrix4(_m)}var Zs=class extends Ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xo=new _e,Fp=new _e,Nl=[],Bp=new Ni,KM=new _e,xa=new Zt,ya=new vs,Ue=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,KM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xo),Bp.copy(t.boundingBox).applyMatrix4(xo),this.boundingBox.union(Bp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xo),ya.copy(t.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),t.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xo),Fp.multiplyMatrices(i,xo),xa.matrixWorld=Fp,xa.raycast(t,Nl);for(let o=0,a=Nl.length;o<a;o++){let l=Nl[o];l.instanceId=r,l.object=this,e.push(l)}Nl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var La=class extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vp=new ct,Gp=new ct,Hp=new _e,eh=new Eo,Ol=new vs,Ch=class extends Re{constructor(t=new Fe,e=new La){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Vp.fromBufferAttribute(e,s-1),Gp.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Vp.distanceTo(Gp);t.setAttribute("lineDistance",new Me(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,t.ray.intersectsSphere(Ol)===!1)return;Hp.copy(s).invert(),eh.copy(t.ray).applyMatrix4(Hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new ct,h=new ct,f=new ct,u=new ct,p=this.isLineSegments?2:1,x=i.index,g=i.attributes.position;if(x!==null){let m=Math.max(0,o.start),S=Math.min(x.count,o.start+o.count);for(let _=m,b=S-1;_<b;_+=p){let v=x.getX(_),M=x.getX(_+1);if(c.fromBufferAttribute(g,v),h.fromBufferAttribute(g,M),eh.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);let D=t.ray.origin.distanceTo(u);D<t.near||D>t.far||e.push({distance:D,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),S=Math.min(g.count,o.start+o.count);for(let _=m,b=S-1;_<b;_+=p){if(c.fromBufferAttribute(g,_),h.fromBufferAttribute(g,_+1),eh.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(u);M<t.near||M>t.far||e.push({distance:M,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Wp=new ct,qp=new ct,cc=class extends Ch{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Wp.fromBufferAttribute(e,s),qp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wp.distanceTo(qp);t.setAttribute("lineDistance",new Me(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ia=class extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xp=new _e,Rh=new Eo,zl=new vs,Fl=new ct,uc=class extends Re{constructor(t=new Fe,e=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(s),zl.radius+=r,t.ray.intersectsSphere(zl)===!1)return;Xp.copy(s).invert(),Rh.copy(t.ray).applyMatrix4(Xp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=u,y=p;x<y;x++){let g=c.getX(x);Fl.fromBufferAttribute(f,g),$p(Fl,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=u,y=p;x<y;x++)Fl.fromBufferAttribute(f,x),$p(Fl,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $p(n,t,e,i,s,r,o){let a=Rh.distanceSqToPoint(n);if(a<e){let l=new ct;Rh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var hc=class extends di{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ct,h=new ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=i+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_s=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],x=0,y=[],g=i/2,m=0;S(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(p,2));function S(){let b=new ct,v=new ct,M=0,A=(e-t)/i;for(let D=0;D<=r;D++){let w=[],E=D/r,P=E*(e-t)+t;for(let T=0;T<=s;T++){let k=T/s,I=k*l+a,G=Math.sin(I),K=Math.cos(I);v.x=P*G,v.y=-E*i+g,v.z=P*K,f.push(v.x,v.y,v.z),b.set(G,A,K).normalize(),u.push(b.x,b.y,b.z),p.push(k,1-E),w.push(x++)}y.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let E=y[w][D],P=y[w+1][D],T=y[w+1][D+1],k=y[w][D+1];h.push(E,P,k),h.push(P,T,k),M+=6}c.addGroup(m,M,0),m+=M}function _(b){let v=x,M=new ee,A=new ct,D=0,w=b===!0?t:e,E=b===!0?1:-1;for(let T=1;T<=s;T++)f.push(0,g*E,0),u.push(0,E,0),p.push(.5,.5),x++;let P=x;for(let T=0;T<=s;T++){let I=T/s*l+a,G=Math.cos(I),K=Math.sin(I);A.x=w*K,A.y=g*E,A.z=w*G,f.push(A.x,A.y,A.z),u.push(0,E,0),M.x=G*.5+.5,M.y=K*.5*E+.5,p.push(M.x,M.y),x++}for(let T=0;T<s;T++){let k=v+T,I=P+T;b===!0?h.push(I,I+1,k):h.push(I+1,I,k),D+=3}c.addGroup(m,D,b===!0?1:2),m+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dc=class n extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let _=new ct,b=new ct,v=new ct;for(let M=0;M<e.length;M+=3)p(e[M+0],_),p(e[M+1],b),p(e[M+2],v),l(_,b,v,S)}function l(S,_,b,v){let M=v+1,A=[];for(let D=0;D<=M;D++){A[D]=[];let w=S.clone().lerp(b,D/M),E=_.clone().lerp(b,D/M),P=M-D;for(let T=0;T<=P;T++)T===0&&D===M?A[D][T]=w:A[D][T]=w.clone().lerp(E,T/P)}for(let D=0;D<M;D++)for(let w=0;w<2*(M-D)-1;w++){let E=Math.floor(w/2);w%2===0?(u(A[D][E+1]),u(A[D+1][E]),u(A[D][E])):(u(A[D][E+1]),u(A[D+1][E+1]),u(A[D+1][E]))}}function c(S){let _=new ct;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(S),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let S=new ct;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let b=g(S)/2/Math.PI+.5,v=m(S)/Math.PI+.5;o.push(b,1-v)}x(),f()}function f(){for(let S=0;S<o.length;S+=6){let _=o[S+0],b=o[S+2],v=o[S+4],M=Math.max(_,b,v),A=Math.min(_,b,v);M>.9&&A<.1&&(_<.2&&(o[S+0]+=1),b<.2&&(o[S+2]+=1),v<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function p(S,_){let b=S*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function x(){let S=new ct,_=new ct,b=new ct,v=new ct,M=new ee,A=new ee,D=new ee;for(let w=0,E=0;w<r.length;w+=9,E+=6){S.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),M.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),D.set(o[E+4],o[E+5]),v.copy(S).add(_).add(b).divideScalar(3);let P=g(v);y(M,E+0,S,P),y(A,E+2,_,P),y(D,E+4,b,P)}}function y(S,_,b,v){v<0&&S.x===1&&(o[_]=S.x-1),b.x===0&&b.z===0&&(o[_]=v/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ms=class n extends dc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},$n=class n extends dc{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},fi=class n extends Fe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new ct,x=new ee;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let m=r+g/i*o;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}f+=u}for(let y=0;y<s;y++){let g=y*(i+1);for(let m=0;m<i;m++){let S=m+g,_=S,b=S+i+1,v=S+i+2,M=S+1;a.push(_,b,M),a.push(b,v,M)}}this.setIndex(a),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var en=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new ct,u=new ct,p=[],x=[],y=[],g=[];for(let m=0;m<=i;m++){let S=[],_=m/i,b=0;m===0&&o===0?b=.5/e:m===i&&l===Math.PI&&(b=-.5/e);for(let v=0;v<=e;v++){let M=v/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+_*a),x.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(M+b,1-_),S.push(c++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<e;S++){let _=h[m][S+1],b=h[m][S],v=h[m+1][S],M=h[m+1][S+1];(m!==0||o>0)&&p.push(_,b,M),(m!==i-1||l<Math.PI)&&p.push(b,v,M)}this.setIndex(p),this.setAttribute("position",new Me(x,3)),this.setAttribute("normal",new Me(y,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oi=class n extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new ct,f=new ct,u=new ct;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let y=x/s*r,g=p/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let y=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,S=(s+1)*p+x;o.push(y,g,S),o.push(g,m,S)}this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var In=class extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lm,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Bl(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function QM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Po=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ph=class extends Po{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yf,endingEnd:Yf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jf:r=t,a=2*e-i;break;case Zf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jf:o=t,l=2*i-e;break;case Zf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),y=x*x,g=y*x,m=-u*g+2*u*y-u*x,S=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*x+1,_=(-1-p)*g+(1.5+p)*y+.5*x,b=p*g-p*y;for(let v=0;v!==a;++v)r[v]=m*o[h+v]+S*o[c+v]+_*o[l+v]+b*o[f+v];return r}},Lh=class extends Po{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ih=class extends Po{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bl(e,this.TimeBufferType),this.values=Bl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bl(t.times,Array),values:Bl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ph(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gl:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Lu:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gl;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&QM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lu,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let x=0;x!==i;++x){let y=e[f+x];if(y!==e[u+x]||y!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Hl;var Pr=class extends zi{};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Gl;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends zi{};Dh.prototype.ValueTypeName="color";var kh=class extends zi{};kh.prototype.ValueTypeName="number";var Uh=class extends Po{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Yi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Da=class extends zi{InterpolantFactoryMethodLinear(t){return new Uh(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.DefaultInterpolation=Hl;Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends zi{};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=Gl;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nh=class extends zi{};Nh.prototype.ValueTypeName="vector";var Oh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},tw=new Oh,zh=class{constructor(t){this.manager=t!==void 0?t:tw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};zh.DEFAULT_MATERIAL_NAME="__DEFAULT";var fc=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},pc=class extends fc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nh=new _e,Yp=new ct,jp=new ct,Fh=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Yp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yp),jp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jp),e.updateMatrixWorld(),nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bh=class extends Fh{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mc=class extends fc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $h="\\[\\]\\.:\\/",ew=new RegExp("["+$h+"]","g"),Yh="[^"+$h+"]",nw="[^"+$h.replace("\\.","")+"]",iw=/((?:WC+[\/:])*)/.source.replace("WC",Yh),sw=/(WCOD+)?/.source.replace("WCOD",nw),rw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),ow=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),aw=new RegExp("^"+iw+sw+rw+ow+"$"),lw=["material","materials","bones","map"],Vh=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ew,"")}static parseTrackName(t){let e=aw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lw.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Vh;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GS=new Float32Array(1);var gc=class{constructor(t,e,i=0,s=1/0){this.ray=new Eo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Gh(t,this,i,e),i.sort(Zp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Gh(t[s],this,i,e);return i.sort(Zp),i}};function Zp(n,t){return n.distance-t.distance}function Gh(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Gh(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ve=null,ws=null,Mm=null,pi=!0,Zh=!1;function Fi(){if(!ve){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;ve=new n,ws=ve.createGain(),ws.gain.value=pi?.9:0,ws.connect(ve.destination)}return ve.state==="suspended"&&ve.resume(),ve}function Do(){if(Zh){Fi();return}Fi()&&(Zh=!0,uw())}function ko(n){pi=n,ws&&ws.gain.setTargetAtTime(n?.9:0,ve.currentTime,.08),n&&Zh&&Do()}function Kh(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(Math.max(i,2e-4),t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function Ki(n,t,e,i,s,r,o){let a=ve.createOscillator(),l=ve.createGain();return a.type=n,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+i*.85),Kh(l,e,.008,s,i),a.connect(l),l.connect(r||ws),a.start(e),a.stop(e+i+.1),a}function cw(){let n=ve.createBuffer(1,ve.sampleRate*1.2,ve.sampleRate),t=n.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return n}var jh=null;function Io(n,t,e,i,s,r=1){jh||(jh=cw());let o=ve.createBufferSource();o.buffer=jh;let a=ve.createBiquadFilter();a.type=i,a.frequency.value=s,a.Q.value=r;let l=ve.createGain();Kh(l,n,.01,e,t),o.connect(a),a.connect(l),l.connect(ws),o.start(n),o.stop(n+t+.1)}var Jh=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5];function Qh(n=0){if(!Fi()||!pi)return;let t=ve.currentTime,e=620+Math.min(n,6)*90;Ki("sine",e,t,.14,.16,null,e*1.9),Ki("triangle",e*2,t,.08,.05)}function mi(){if(!Fi()||!pi)return;let n=ve.currentTime;Ki("sine",300,n,.12,.2,null,90),Io(n,.06,.08,"bandpass",900,2)}function fn(n=-1){if(!Fi()||!pi)return;let t=ve.currentTime,e=Jh[(n>=0?n:Math.floor(Math.random()*5))%Jh.length];Ki("sine",e,t,.7,.12),Ki("sine",e*2.01,t,.35,.05),Ki("sine",e*3.02,t,.16,.025)}function Ir(){if(!Fi()||!pi)return;let n=ve.currentTime,t=ve.createOscillator(),e=ve.createOscillator(),i=ve.createGain(),s=ve.createGain();t.frequency.value=660,e.frequency.value=660*1.414,i.gain.setValueAtTime(320,n),i.gain.exponentialRampToValueAtTime(1,n+1.6),e.connect(i),i.connect(t.frequency),Kh(s,n,.005,.16,2.2),t.connect(s),s.connect(ws),t.start(n),e.start(n),t.stop(n+2.4),e.stop(n+2.4)}function _c(){if(!Fi()||!pi)return;let n=ve.currentTime;Ki("sine",180,n,.09,.14,null,70),Io(n,.04,.05,"lowpass",500)}function Qi(){!Fi()||!pi||Io(ve.currentTime,.09,.07,"highpass",2400,.7)}function Js(){if(!Fi()||!pi)return;let n=ve.currentTime;Io(n,.35,.12,"bandpass",1400,.8),Ki("sine",500,n,.25,.08,null,120)}function Yn(){if(!Fi()||!pi)return;let n=ve.currentTime;Io(n,.5,.09,"bandpass",700,.6),Io(n+.1,.4,.06,"lowpass",300)}function ka(){!Fi()||!pi||([0,2,4].forEach((n,t)=>setTimeout(()=>fn(n),t*160)),setTimeout(Ir,520))}function uw(){if(!ve||Mm)return;let n=ve.createGain();n.gain.value=0,n.connect(ws),n.gain.setTargetAtTime(.05,ve.currentTime,3);let t=ve.createBiquadFilter();t.type="lowpass",t.frequency.value=420,t.connect(n);let e=[130.81,196,261.63].map((r,o)=>{let a=ve.createOscillator();a.type="sine",a.frequency.value=r,a.detune.value=(o-1)*4;let l=ve.createGain();return l.gain.value=.33,a.connect(l),l.connect(t),a.start(),a}),i=ve.createOscillator(),s=ve.createGain();i.frequency.value=.06,s.gain.value=.02,i.connect(s),s.connect(n.gain),i.start(),Mm={g:n,oscs:e,lfo:i},wm()}function wm(){setTimeout(()=>{if(pi&&ve&&document.visibilityState==="visible"){let n=ve.currentTime,t=Jh[Math.floor(Math.random()*4)]/2;Ki("sine",t,n,1.4,.035),Ki("sine",t*2.005,n,.7,.014)}wm()},12e3+Math.random()*14e3)}var hw=["\u661F\u6CB3\u503E\u843D\uFF0C\u4E07\u70B9\u6D41\u5149\u3002","\u5929\u5E55\u6D41\u9526\uFF0C\u591C\u67D3\u9752\u9713\u3002","\u94F6\u6C49\u65E0\u58F0\uFF0C\u661F\u6D77\u5165\u68A6\u3002","\u91D1\u4E4C\u6682\u9690\uFF0C\u5929\u5730\u5931\u8F89\u3002","\u8D64\u6708\u4E34\u7A7A\uFF0C\u4E07\u5C71\u6C89\u5F71\u3002","\u4E91\u751F\u5343\u5D82\uFF0C\u5C71\u9690\u6D6E\u70DF\u3002","\u96E8\u9701\u521D\u6674\uFF0C\u957F\u8679\u5367\u6C34\u3002","\u4E07\u76CF\u6D6E\u706F\uFF0C\u5BC4\u613F\u957F\u7A7A\u3002","\u767D\u9E64\u8854\u4E91\uFF0C\u632F\u7FBD\u5343\u5C71\u3002","\u6D77\u4E0A\u751F\u660E\u6708\uFF0C\u5929\u6DAF\u5171\u6B64\u65F6\u3002"];function Sm(n,t){let e=new Qt;n.scene.add(e);let i=new Ue(new $n,new ae({transparent:!0,depthWrite:!1,opacity:.83,fog:!1}),130);i.frustumCulled=!1,e.add(i);let s=new Zt(new en(1,24,16),new ae({fog:!1}));e.add(s);let r=new _e,o=new Wt,a=-1,l=0,c=0,h=0,f=null;return(u,p)=>{if(!u){e.visible=!1,n.night(!1),f=null;return}if(u.pause)return;let x=u.clock>=700;f!==x&&(f=x,n.night(x));let y=u.clock%90,g=Math.floor(u.clock/90)+u.seed,m=(x?[0,1,2,2,7,7,9,4]:[5,6,8,8,5,6,8,3])[g%8];if(e.visible=y<29&&g%3!==0,e.visible){a!==g&&(a=g,t(hw[m])),e.position.copy(n.camera.position),s.visible=[3,4,9].includes(m),s.material.color.setHex(m===3?2367788:m===4?14702914:16770726),s.position.set(18,14+y*.75,-91),s.scale.setScalar(m===9?14:8),i.count=s.visible?0:m===8?22:130,i.material.opacity=Math.min(.86,y/3,(29-y)/4);for(let b=0;b<i.count;b++){let v=b/130,M=b*2.4,A=Math.sin(M)*88,D=b*73%39+18,[w,E,P,T,k,I,G]=[Math.cos(M)*88,D,A,.4,.4,.4,16771784];m===0&&(E=65-(b*9+y*15)%53,w+=E*.4,T=.12,k=2.8),m===1&&(w=Math.sin(v*6.28)*83,P=Math.cos(v*6.28)*83,E=29+9*Math.cos(y*.26+10*v),T=I=3,k=12,G=b%2?9296351:9600965),m===5&&(T=12,k=1.8,I=5,E=6+D*.12,w+=y*.63),m===6&&(w=62*Math.cos(v*Math.PI),P=-90,E=5+58*Math.sin(v*Math.PI),T=k=2,o.setHSL(v*.8,.72,.68),G=o.getHex()),m===7&&(E=-10+(y*2+b*7)%56,P*=.55,w*=.55,T=I=.6,k=1.1,G=16753475),m===8&&(w=(b*7+y*4)%130-65,E=21+Math.sin(b*.56)*4,P=-58+b,T=1.2,k=.18+.24*Math.abs(Math.sin(y*4+b)),I=.3,G=16644590),r.makeScale(T,k,I).setPosition(w,E,P),i.setMatrixAt(b,r),i.setColorAt(b,o.setHex(G))}i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}let S=performance.now(),_=u.ps.some(b=>b.h!==p.h&&!b.out&&Math.hypot(p.x-b.x,p.z-b.z)<35);if(_&&S>l&&(_c(),l=S+580),S>c){let b=p.z<0?[4,2,1,3,2,1,0,2]:[0,1,3,4,2,3,1,0];fn(b[h++%8]),c=S+(u.phase==="\u64A4\u79BB"?u.left<30?325:540:_?680:1850)}}}var dw=[[40,20,10,10,10,10],[15,35,10,10,20,10],[20,10,35,10,15,10],[15,10,10,35,15,15],[25,15,15,15,15,15]],fw=[[40,10,15,10,10,15],[15,35,10,10,20,10],[15,10,15,35,10,15],[25,15,15,15,15,15]];function bm(n){return n.ps.map(t=>{let e=n.ps.some(a=>a!==t&&a.h===t.h),i=(t.h?[t.hunts/3,t.chase/60,t.blocks/2,t.guard/2,e?t.assist/3:null,n.doors.length?t.finalHits:null]:[t.score/60,e?t.saves:null,1-t.hits/3,t.chase/60,e?t.assist/3:null,t.out==="\u64A4\u79BB"?1:0]).map(a=>a===null?null:Math.min(1,Math.max(0,a||0))),s=(t.h?dw:fw).map(a=>{let l=a.reduce((c,h,f)=>c+(i[f]===null?0:h),0);return Math.round(a.reduce((c,h,f)=>c+h*i[f],0)*100/l)}),r=Math.max(...s),o=(t.h?["\u8FFD\u6355","\u4FA6\u5BDF","\u62E6\u622A","\u9632\u5B88","\u7EFC\u5408"]:["\u4EFB\u52A1","\u6551\u63F4","\u7275\u5236","\u7EFC\u5408"])[s.lastIndexOf(r)];return{...t,total:r,style:o,values:i}}).sort((t,e)=>e.total-t.total||e.score-t.score)}function Tm(n){let t=(s,r)=>[100+Math.sin(s*Math.PI/3)*r,90-Math.cos(s*Math.PI/3)*r],e=(s,r)=>s.map((o,a)=>t(a,o*r).join(",")).join(" "),i=n.h?["\u6293\u6355","\u8FFD\u8E2A","\u62E6\u622A","\u9632\u5B88","\u534F\u4F5C","\u7EC8\u5C40"]:["\u4EFB\u52A1","\u6551\u63F4","\u751F\u5B58","\u7275\u5236","\u534F\u4F5C","\u64A4\u79BB"];return'<svg viewBox="0 0 200 180" width="200" style="display:block;margin:auto">'+[20,40,60].map(s=>'<polygon fill="none" stroke="#b7ad8d" points="'+e(Array(6).fill(1),s)+'"/>').join("")+'<polygon fill="#34776a77" stroke="#235a50" points="'+e(n.values,60)+'"/>'+i.map((s,r)=>'<text text-anchor="middle" font-size="11" x="'+t(r,77)[0]+'" y="'+(t(r,77)[1]+4)+'">'+s+"</text>").join("")+"</svg>"}var Em=n=>n<10?3:n<20?2:n<30?1:0,No=n=>n.pursuing&&n.bonus||0;function Mc(n,t,e=!1){return(t?e?22:16:6)+No(n)}function wc(n,t,e){let i=No(n);return n.fly?(t?24:12)+i:n.swim&&!n.boat?n.d.gift!=="\u5FA1\u6C34"?(t?10:6)+i:(t?n.p.y<e-.85?32:28:18)+i:n.shading?(t?28:20)+i:Mc(n,t||n.flowing,n.waterJumps||n.metalJump||n.flowing)}function td([n,t,e,i,s,...r]){let o=e<-15?Nt+(e-Nt)*5:e>0?e*(n==="temple"||n==="cloud"?7:4):e;return[n,t*4,o,i*4,s*4,...r]}var Nt=-12.6,Sc=-90,we=306*4,Se=984,Oo=[["canal",-125,-9,39,16,"\u4E4C\u7BF7\u6C34\u5E02","\u4E09\u5F20\u8336\u68DA\u6CBF\u6CB3\u6392\u5F00\uFF0C\u7EA2\u5E06\u4ECE\u68DA\u540E\u63A2\u51FA\u5934\u3002","\u6CB9\u7EB8\u4F1E","market"],["mill",-122,-1,-17,15,"\u78A7\u6EAA\u78E8\u574A","\u6C34\u8F6E\u628A\u6EAA\u6C34\u4E00\u6597\u6597\u9001\u56DE\u6728\u69FD\uFF0C\u8FC7\u6865\u65F6\u542C\u5F97\u6700\u6E05\u695A\u3002","\u7AF9\u6C34\u8F66","mill"],["grove",-176,3,-45,19,"\u65E0\u663C\u68EE\u6797","\u5DE8\u4F1E\u6491\u8D77\u4E00\u7247\u66AE\u8272\uFF0C\u6811\u6839\u65C1\u7684\u5C0F\u8611\u83C7\u4EAE\u4E86\u4E00\u8DEF\u3002","\u591C\u5149\u83C7","mushroom"],["hollow",-236,-5,-3,18,"\u8424\u706B\u8C37","\u9EC4\u660F\u822C\u7684\u8C37\u5E95\uFF0C\u866B\u706F\u5728\u8568\u53F6\u4E0A\u65B9\u4E00\u660E\u4E00\u706D\u3002","\u8424\u77F3\u706F","firefly"],["desert",-255,6,62,21,"\u8D64\u971E\u8352\u6F20","\u98CE\u628A\u6C99\u4E18\u524A\u6210\u4E00\u9053\u9053\u5F27\u7EBF\uFF0C\u77F3\u95E8\u53EA\u5269\u534A\u622A\u3002","\u8D64\u7802\u5CA9","sand"],["oasis",-192,-10,88,17,"\u6708\u7259\u6CC9","\u51E0\u682A\u6930\u6811\u5F2F\u5411\u534A\u6708\u5F62\u7684\u6CC9\u773C\uFF0C\u6C99\u8272\u5728\u6C34\u8FB9\u6E10\u6D45\u3002","\u7409\u7483\u74F6","palm"],["bell",-184,10,16,14,"\u66AE\u949F\u5BFA","\u94DC\u949F\u60AC\u5728\u7EA2\u6881\u4E0B\uFF0C\u665A\u971E\u900F\u8FC7\u949F\u67B6\u843D\u5230\u77F3\u9636\u4E0A\u3002","\u94DC\u94C3","bell"],["clay",-131,-3,105,18,"\u9752\u74F7\u57E0","\u4E00\u6392\u9752\u91C9\u74F7\u575B\u9760\u5728\u957F\u7A91\u65C1\uFF0C\u7A91\u53E3\u8FD8\u6709\u4E00\u70B9\u706B\u3002","\u9752\u74F7\u74F6","kiln"],["spa",-95,12,-83,17,"\u6696\u7389\u6C64","\u767D\u6C7D\u4ECE\u677E\u679D\u4E0B\u5347\u8D77\uFF0C\u77F3\u6C60\u8FB9\u7F18\u843D\u7740\u4E00\u5708\u8584\u96EA\u3002","\u6E29\u6CC9\u77F3","spa"],["ice",-153,13,-136,21,"\u5317\u5883\u51B0\u6E56","\u51B0\u9762\u5C01\u7740\u7EC6\u957F\u7684\u767D\u7EB9\uFF0C\u6C34\u84DD\u8272\u7684\u51B0\u68F1\u5411\u6E56\u5FC3\u503E\u659C\u3002","\u51B0\u6676","ice"],["aurora",-89,25,-193,18,"\u6781\u5149\u539F","\u9752\u7D2B\u8272\u7684\u5149\u5E26\u4ECE\u51B0\u539F\u7684\u4E00\u5934\u7F13\u7F13\u6E38\u5230\u53E6\u4E00\u5934\u3002","\u6781\u5149\u77F3","aurora"],["cloud",-23,34,-136,17,"\u9CB8\u6E38\u5929\u6E21","\u4E91\u9CB8\u7684\u957F\u9CCD\u63A0\u8FC7\u6E21\u53E3\uFF0C\u98CE\u5439\u6563\u5B83\u8EAB\u540E\u7684\u4E91\u7D6E\u3002","\u4E91\u9CB8\u9CDE","whale"],["mirrorSky",23,27,-204,20,"\u5929\u7A7A\u4E4B\u955C","\u8584\u8584\u4E00\u5C42\u6D45\u6C34\u6258\u7740\u767D\u8272\u77F3\u62F1\uFF0C\u4E91\u5F71\u7A7F\u8FC7\u955C\u5FC3\u3002","\u4E91\u7EB9\u706F","mirror"],["sword",62,19,-119,19,"\u4E07\u5251\u5CF0","\u4E00\u67C4\u5DE8\u5251\u76F4\u5165\u5C71\u810A\uFF0C\u5251\u683C\u4E0A\u7684\u94DC\u8272\u8FD8\u6CA1\u892A\u53BB\u3002","\u7384\u94C1\u5251","sword"],["crater",119,7,-158,17,"\u661F\u843D\u8C37","\u9ED1\u8272\u9668\u77F3\u9677\u8FDB\u788E\u5CA9\u4E4B\u95F4\uFF0C\u6676\u7C07\u8FD8\u5E26\u7740\u661F\u706B\u3002","\u661F\u7802","meteor"],["port",137,-11.85,-34,17,"\u6D6E\u706F\u6E2F","\u706F\u5854\u7167\u7740\u6728\u7801\u5934\uFF0C\u7EA2\u5E06\u5728\u6E2F\u91CC\u8F7B\u8F7B\u8D77\u4F0F\u3002","\u767D\u87BA\u8D1D","port"],["cape",178,-10,-94,15,"\u56DE\u98CE\u5CAC","\u6D77\u5CAC\u4E0A\u7684\u98CE\u8F66\u8F6C\u4E2A\u4E0D\u505C\uFF0C\u5D16\u4E0B\u6709\u4E00\u7247\u6DF1\u6C34\u3002","\u5C0F\u98CE\u8F66","wind"],["spine",230,-8,-59,19,"\u9F99\u810A\u7FA4\u5C9B","\u9EDB\u8272\u77F3\u810A\u4ECE\u6D77\u91CC\u62F1\u8D77\uFF0C\u50CF\u4E00\u6761\u719F\u7761\u7684\u9F99\u3002","\u9F99\u7EB9\u77F3","spine"],["bone",258,-23,3,17,"\u9CB8\u843D\u6D77","\u4E00\u5217\u5DE8\u5927\u7684\u767D\u9AA8\u5F2F\u6210\u62F1\u5ECA\uFF0C\u5C0F\u9C7C\u5728\u808B\u9AA8\u4E4B\u95F4\u7A7F\u884C\u3002","\u9CB8\u9AA8\u7C2A","bone"],["palace",212,-24,59,20,"\u6D77\u5E95\u9F99\u5BAB","\u6BBF\u524D\u7684\u73E0\u706F\u6C89\u5728\u6D77\u5E95\uFF0C\u6A90\u89D2\u6709\u6210\u7FA4\u7684\u6E38\u9C7C\u3002","\u591C\u660E\u73E0","palace"],["coral",155,-22,62,18,"\u73CA\u745A\u5EAD","\u6A58\u7EA2\u7684\u73CA\u745A\u4ECE\u767D\u6C99\u4E2D\u957F\u51FA\u6765\uFF0C\u9C7C\u7FA4\u7ED5\u5F00\u679D\u6748\u3002","\u7EA2\u73CA\u745A","coral"],["sail",183,-11.8,4,14,"\u5343\u5E06\u6C40","\u9AD8\u6845\u6746\u4E0A\u6302\u7740\u6652\u5E72\u7684\u5E06\u5E03\uFF0C\u98CE\u4E00\u6765\u5C31\u9F13\u8D77\u809A\u5B50\u3002","\u7EA2\u5E06\u8239","sail"],["lagoon",112,-11.9,102,16,"\u9752\u87BA\u6E7E","\u6D45\u6EE9\u4E0A\u85CF\u7740\u6247\u8D1D\uFF0C\u660E\u4EAE\u7684\u6C99\u810A\u4E00\u8DEF\u4F38\u8FDB\u6D77\u91CC\u3002","\u6247\u8D1D","shell"],["marsh",-68,-11.8,91,17,"\u767D\u9E6D\u6CFD","\u82A6\u7A57\u62C2\u8FC7\u6728\u6869\uFF0C\u767D\u9E6D\u6536\u8D77\u4E00\u6761\u817F\u9759\u9759\u7B49\u9C7C\u3002","\u767D\u7FBD","reed"],["fire",-92,-11.7,154,17,"\u6D41\u706F\u6D66","\u4E00\u76CF\u76CF\u7EB8\u706F\u6563\u8FDB\u6D45\u6C34\uFF0C\u6447\u51FA\u788E\u91D1\u4F3C\u7684\u5012\u5F71\u3002","\u6CB3\u706F","lantern"],["islet",-34,-11.8,207,16,"\u5357\u6D77\u6930\u5C7F","\u6930\u5F71\u5728\u767D\u6C99\u4E0A\u6447\uFF0C\u4E00\u4E32\u5C0F\u5C9B\u5411\u5317\u6392\u5230\u5929\u5C3D\u5934\u3002","\u5C0F\u6930\u6811","palm"],["rain",8,-11.6,126,16,"\u542C\u96E8\u6D32","\u6C34\u4EAD\u6A90\u4E0B\u60AC\u7740\u957F\u957F\u77ED\u77ED\u7684\u7AF9\u7BA1\uFF0C\u96E8\u6EF4\u4E32\u6210\u4E86\u5E18\u3002","\u96E8\u94C3","rain"],["ruins",48,-23,184,21,"\u6C89\u661F\u53E4\u57CE","\u534A\u6C89\u7684\u77F3\u67F1\u56F4\u7740\u4E00\u5EA7\u65E7\u57CE\u95E8\uFF0C\u57CE\u5916\u662F\u5E7D\u84DD\u6DF1\u6D77\u3002","\u53E4\u57CE\u7816","ruins"],["forget",112,-24,202,15,"\u5FD8\u5DDD","\u5E7D\u9752\u7684\u706F\u706B\u6CBF\u6C34\u5E95\u6392\u6210\u4E24\u884C\uFF0C\u7167\u4EAE\u4E00\u6BB5\u77F3\u9636\u3002","\u5E7D\u83B2","spirit"],["moon",176,-11.8,150,19,"\u671B\u6F6E\u5C9B","\u5CB8\u8FB9\u4E24\u5EA7\u6708\u7259\u77F3\u95E8\u76F8\u5BF9\uFF0C\u6DA8\u6F6E\u65F6\u80FD\u542C\u89C1\u56DE\u58F0\u3002","\u6F6E\u97F3\u77F3","moon"]].map(td),Am=[["town","canal","mill","ruin"],["mill","grove","hollow","desert","oasis","clay","canal"],["grove","bell","oasis"],["canal","bell","desert"],["hollow","bell"],["grove","ice","aurora","mirrorSky","crater","cape"],["mill","spa","snow"],["spa","ice"],["spa","cloud","temple"],["aurora","cloud","mirrorSky","sword","star"],["sword","crater"],["east","port","cape","spine","bone","palace","coral","lagoon","mirror"],["port","sail","spine"],["sail","palace"],["sail","coral"],["sail","bone"],["bend","port"],["clay","marsh","lotusLake"],["marsh","fire","islet","rain","lotusLake"],["rain","marsh"],["rain","lagoon","moon","palace"],["moon","forget","ruins","islet"],["rain","ruins"],["ruins","lagoon"]].flatMap(n=>n.slice(1).map((t,e)=>[n[e],t])),bn=new Map(Oo.map(n=>[n[0],n])),He=8,_n=we*2/He+1,Bi=Se*2/He+1,gi=new Float32Array(_n*Bi).fill(Sc),pw=new Set(["cloud","mirrorSky"]),mw=Oo.filter(n=>!pw.has(n[0])),gw=n=>n*n*(3-2*n);for(let n=0;n<Bi;n++)for(let t=0;t<_n;t++){let e=t*He-we,i=n*He-Se,s=Math.sin(.13*e+.04*i)+.6*Math.cos(.24*i-.16*e)+.31*Math.sin(.38*e+.47*i),r=Sc-100*Math.exp(-((e-1020)**2+(i-385)**2)/12e3)+.45*s;for(let[,o,a,l,c]of mw){let h=4*(a<-15?14:a<-11?12:a<-7?22:46),f=Math.hypot(e-o,i-l)-c;if(f>h+6)continue;if(f<=He*1.42){r=a-.025;break}let u=Math.min(1,(f-He*1.42)/(h+3*s));r=Math.max(r,a-.025+(Sc-a)*gw(u)+Math.sin(u*Math.PI)*s*(a<-7?.65:2.1))}gi[n*_n+t]=r}function Be(n,t){let e=(n+we)/He,i=(t+Se)/He,s=Math.floor(e),r=Math.floor(i);if(s<0||s>=_n-1||r<0||r>=Bi-1)return Sc;let o=e-s,a=i-r,l=r*_n+s;return o+a<=1?gi[l]*(1-o-a)+gi[l+1]*o+gi[l+_n]*a:gi[l+_n+1]*(o+a-1)+gi[l+1]*(1-a)+gi[l+_n]*(1-o)}var W=(n=0,t=0,e=0)=>new ct(n,t,e),$t=(n,t,e)=>Math.max(t,Math.min(e,n)),es=[],Cm=[],bc=[],jt={};function Ks(n,t,e,i){let s={id:n,p:W(t,e,i),links:[]};return jt[n]=s,s}function ns(n,t,e,i,s,r,o=1){let a=Ks(n,t,e,i);es.push({...a,r:s,name:r,sign:o})}ns("home",0,0,0,8.6,"\u6816\u58A8\u5EAD");ns("hall",-5,3.4,-2.5,7.5,"\u542C\u98CE\u9601 \xB7 \u4E8C\u5C42");ns("tower",-5,6.8,-2.5,7,"\u542C\u98CE\u9601 \xB7 \u4E09\u5C42");ns("tree",5.5,4,-3,2.35,"\u6811\u4E0A\u8336\u53F0");ns("gate",13.5,6,-3,3.85,"\u6708\u95E8\u6D6E\u5C9B");ns("cave",0,-5.8,1.3,7.9,"\u4F0F\u6CC9\u6D1E");ns("turn",-11.5,-2.6,6,1.28,"\u4E34\u6E0A\u53F0");ns("west",-20,4,-3,3.1,"\u677E\u98CE\u53F0");ns("under",13.5,2.1,-3,3.25,"\u5012\u60AC\u5EAD",-1);Ks("step",5.4,0,3.7);Ks("north",-5,0,-2.5);Ks("out",-7.89,0,3.4);Ks("in",-4.4,-5.8,6.8);Ks("tea",0,0,3);Ks("well",3,-5.8,4);var Ua=Ks("lotus",3.1,0,2.6).p;function nn(n,t,e=0,i=!1){let s=jt[n],r=jt[t];if(s.links.push(r),r.links.push(s),!e)return;let o=r.p.clone().sub(s.p).setY(0).normalize(),a=f=>i?0:Math.max(0,(es.find(u=>u.id===f.id)?.r||0)-.06),l=s.p.clone().addScaledVector(o,a(s)),c=r.p.clone().addScaledVector(o,-a(r)),h=Math.hypot(c.x-l.x,c.z-l.z);Cm.push({id:n+"-"+t,from:s,to:r,a:l,b:c,w:e,len:h,ux:o.x,uz:o.z,lift:i,sign:1,name:i?"\u4E58\u98CE\u4E95":bn.has(n)||bn.has(t)?Math.min(s.p.y,r.p.y)<Nt?"\u6D77\u5E95\u53E4\u9053":"\u5C71\u6D77\u957F\u9053":"\u6728\u6808\u9053"})}nn("tea","lotus");nn("lotus","step");nn("tea","home");nn("tea","step");nn("tea","out");nn("home","north");nn("home","step");nn("home","out");nn("north","out");nn("north","hall",1,!0);nn("hall","tower",1,!0);nn("hall","tree",1.75);nn("tree","step",2.15);nn("tree","gate",1.95);nn("west","tower",1.85);nn("out","turn",2.1);nn("turn","in",2.1);nn("in","cave");nn("in","well");nn("well","cave");var xw=[["bamboo",-42,3,-14,12,"\u542C\u7AF9\u8C37","\u7AF9\u5F84\u7A7F\u8FC7\u5C71\u8179\uFF0C\u5F80\u5317\u662F\u96EA\u7EBF\u3002"],["ruin",-74,-2,-21,13,"\u77F3\u9690\u6797","\u7A7F\u8FC7\u53E4\u8001\u7684\u77F3\u9635\uFF0C\u5411\u5357\u4E0B\u5230\u706F\u5E02\u3002"],["town",-77,-4,19,15,"\u6795\u6CB3\u9547","\u6CBF\u7740\u706F\u706B\u548C\u767D\u5899\uFF0C\u627E\u5C0F\u9547\u4E2D\u592E\u7684\u957F\u8857\u3002"],["maple",-43,1,32,13,"\u4E39\u67AB\u6E21","\u67AB\u6811\u63A9\u6620\u7684\u6E21\u53E3\uFF0C\u897F\u63A5\u53E4\u9547\u3002"],["ferry",-21,-2,26,6,"\u98CE\u94C3\u6E21","\u4E24\u6761\u6808\u9053\u5728\u8FD9\u91CC\u6C47\u5165\u56DE\u5BB6\u7684\u8DEF\u3002"],["snow",-43,15,-49,12,"\u767D\u9E7F\u5CAD","\u96EA\u677E\u548C\u5CED\u58C1\u4E4B\u95F4\uFF0C\u62AC\u5934\u80FD\u770B\u89C1\u5C71\u9876\u7684\u6BBF\u5B87\u3002"],["temple",-8,29,-68,14,"\u4E91\u4E0A\u5929\u5BAB","\u7FA4\u5CF0\u4E4B\u5DC5\uFF0C\u5F80\u5357\u80FD\u671B\u89C1\u5BB6\u91CC\u7684\u53E4\u6811\u3002"],["steps",-4,20,-37,7,"\u6458\u661F\u53F0","\u6CBF\u60AC\u7A7A\u957F\u9636\u5411\u4E0A\uFF0C\u542C\u98CE\u58F0\u7A7F\u8FC7\u661F\u73AF\u3002"],["star",26,24,-57,10,"\u89C2\u661F\u5D16","\u60AC\u7A7A\u7684\u6D51\u4EEA\u7EC8\u65E5\u8F6C\u52A8\u3002"],["ridge",53,16,-42,11,"\u9752\u5C4F\u5C71","\u5C71\u80CC\u6709\u4E00\u6761\u8DEF\u901A\u5411\u4E1C\u6D77\u3002"],["east",85,10,-28,13,"\u4E1C\u6D77\u671B\u697C","\u9AD8\u53F0\u5C3D\u5934\u6709\u4E00\u7247\u60AC\u5728\u4E91\u91CC\u7684\u6D77\u3002"],["teaHill",36,8,-13,10,"\u8336\u5C71","\u8FC7\u4E86\u6708\u95E8\u6D6E\u5C9B\uFF0C\u6CBF\u8336\u5784\u4E00\u8DEF\u5411\u4E1C\u3002"],["falls",62,6,-4,14,"\u98DE\u7011\u9876","\u7ED5\u8FC7\u60AC\u5D16\u5916\u4FA7\u7684\u6808\u9053\uFF0C\u53EF\u4EE5\u8D70\u5230\u7011\u5E03\u4E0B\u9762\u3002"],["elbow",92,0,2,6,"\u542C\u6CC9\u53F0","\u4E00\u8DEF\u5F80\u4E0B\uFF0C\u770B\u770B\u6C34\u6D41\u53BB\u4E86\u54EA\u91CC\u3002"],["bend",82,-6,23,6,"\u56DE\u6F9C\u6808","\u4ECE\u7011\u5E03\u5916\u4FA7\u7ED5\u5230\u60AC\u5D16\u7684\u80CC\u9762\u3002"],["pool",62,-11,-1,15,"\u6C34\u5E18\u6D1E","\u62AC\u5934\u662F\u98DE\u7011\u9876\uFF0C\u811A\u4E0B\u662F\u53D1\u5149\u7684\u6F6D\u6C34\u3002"],["reef",42,-9,24,10,"\u8424\u77F3\u6EE9","\u8D70\u8FC7\u84DD\u8272\u6676\u7C07\uFF0C\u6CBF\u957F\u6865\u53BB\u6708\u6E56\u3002"],["reed",15,-6,30,10,"\u82A6\u82B1\u6D32","\u534A\u5C9B\u5411\u5317\u6709\u4E00\u6761\u8DEF\uFF0C\u5F84\u76F4\u56DE\u5230\u4F0F\u6CC9\u6D1E\u3002"],["lotusLake",-4,-9,60,15,"\u5343\u53F6\u83B2\u6E56","\u83B2\u53F6\u6D6E\u5728\u6C34\u9762\u4E0A\uFF0C\u8D70\u5230\u82B1\u5FC3\u8BD5\u8BD5\u3002"],["mirror",33,-3,64,13,"\u955C\u6708\u6E7E","\u7A7F\u8FC7\u5C71\u6D77\u76F8\u6620\u7684\u6708\u73AF\uFF0C\u56DE\u5230\u9AD8\u5904\u7684\u5929\u5BAB\u3002"]],Vn=[...xw.map(td),...Oo];for(let[n,t,e,i,s,r]of Vn)ns(n,t,e,i,s,r),jt[n].remote=!0;var ed=[["west","bamboo"],["bamboo","ruin"],["ruin","town"],["town","maple"],["maple","ferry"],["ferry","turn"],["bamboo","snow"],["snow","temple"],["temple","steps"],["steps","star"],["star","temple"],["star","ridge"],["ridge","east"],["east","falls"],["ridge","teaHill"],["teaHill","gate"],["teaHill","falls"],["falls","elbow"],["elbow","bend"],["bend","pool"],["pool","reef"],["reef","reed"],["reed","in"],["reed","lotusLake"],["lotusLake","mirror"],["mirror","reef"],["ferry","lotusLake"],...Am];for(let[n,t]of ed)nn(n,t,6);var Tc=[Ua,jt.lotusLake.p,jt.steps.p],Rm=[{from:"gate",to:"under",sign:1},{from:"under",to:"gate",sign:-1},{from:"mirror",to:"temple",sign:1},{from:"temple",to:"mirror",sign:1}].map(n=>({...n,p:jt[n.from].p})),Ss=Cm.filter(n=>!n.lift),yw={cave:[15,135,285],ruin:[60,150],town:[75,195],maple:[30,195],ferry:[315],reed:[30,150],pool:[90,165,270],bend:[90,195],reef:[90,330],lotusLake:[75,195,285],mirror:[75,165],canal:[135],oasis:[195],port:[315,180],cape:[60,195],spine:[45,240],sail:[105,180,270],lagoon:[15,165],marsh:[135,300],fire:[75,225],islet:[90,195],rain:[45,180],moon:[75,195]},yi=es.flatMap(n=>(yw[n.id]||[]).map(t=>{let e=t*Math.PI/180,i=Math.sin(e),s=-Math.cos(e),r=n.p.clone().add(W(i,0,s).multiplyScalar(n.r)),o=Math.max(bn.has(n.id)?12:6,Math.ceil((r.y-Nt)*1.4)),a=W(r.x+o*i,Nt+.19,r.z+o*s);return{dock:!0,deck:n,a:r,b:a,ux:i,uz:s,len:o,w:4.4,sign:1,name:n.name+" \xB7 \u706F\u6E21"}}));for(let{a:n,b:t,w:e,len:i,ux:s,uz:r,from:o,to:a,deck:l}of[...Ss,...yi]){if(l?!bn.has(l.id):!bn.has(o.id)&&!bn.has(a.id))continue;let c=He*Math.SQRT2+e*.5,h=Math.max(0,Math.floor((Math.min(n.x,t.x)-c+we)/He)),f=Math.max(0,Math.floor((Math.min(n.z,t.z)-c+Se)/He));for(let u=f;u<Bi&&u*He-Se<=Math.max(n.z,t.z)+c;u++)for(let p=h;p<_n&&p*He-we<=Math.max(n.x,t.x)+c;p++){let x=p*He-we-n.x,y=u*He-Se-n.z,g=x*s+y*r;if(g<-c||g>i+c||Math.abs(x*r-y*s)>c)continue;let m=u*_n+p;gi[m]=Math.min(gi[m],n.y+(t.y-n.y)*g/i-(l?.95:.075))}}var Na=[[-5.8,1.2,1.3],[-3,-3.4,1.45],[2,-3,1.55],[5.9,1.8,1.22]],nd=[[1.35,-4.55,1.05],[-20.7,-4.1,.55],[15.8,-4.4,.45]];function Qs(n,t,e,i,s){bc.push({x:n,z:t,r:e,base:i,top:s})}Na.forEach(([n,t,e])=>Qs(n,t,e,-5.8,0));nd.forEach(([n,t,e],i)=>Qs(n,t,e,[0,4,6][i],i?9:9.6));function Oe(n,t=1){for(let e of bc){let i=n.y+t*.38;if(i<=e.base||i>=e.top)continue;let s=n.x-e.x,r=n.z-e.z,o=Math.hypot(s,r),a=e.r+.31;o<a&&(n.x=e.x+(o?s/o:1)*a,n.z=e.z+(o?r/o:0)*a)}}function xi(n,t,e,i=0){if(n.roof){let a=Math.abs(t-n.p.x)/n.w,l=Math.abs(e-n.p.z)/n.d;return a>1+i/n.w||l>1+i/n.d?null:n.gable?n.p.y+n.h*(1-l):n.p.y+n.h*Math.abs(1-Math.max(a,l))**1.8+.49*Math.min(a,l)**3}if(n.r)return(t-n.p.x)**2+(e-n.p.z)**2<=(n.r+i)**2?n.p.y:null;let s=t-n.a.x,r=e-n.a.z,o=s*n.ux+r*n.uz;return o<(n.dock?-.65:-.04)||o>n.len+.04||Math.abs(s*n.uz-r*n.ux)>n.w*.5+i?null:n.a.y+(n.b.y-n.a.y)*$t(o/n.len,0,1)}var id=[...es,...Ss,...yi],zo=new Map,ts=n=>Math.floor(n/10),Ec=(n,t)=>n*1024+t;function Pm(n){let t=n.p||n.a,e=n.p||n.b,i=(n.roof?Math.max(n.w,n.d):n.r||n.w)+.3;for(let s=ts(Math.min(t.x,e.x)-i);s<=ts(Math.max(t.x,e.x)+i);s++)for(let r=ts(Math.min(t.z,e.z)-i);r<=ts(Math.max(t.z,e.z)+i);r++){let o=Ec(s,r);zo.has(o)||zo.set(o,[]),zo.get(o).push(n)}}id.forEach(Pm);var sd=[];function Ac(n,t,e,i,s,r,o=!1){let a={roof:!0,wild:!0,gable:o,p:W(n,t,e),w:i,d:s,h:r,sign:1,name:"\u5C4B\u9876"};sd.push(a),Pm(a)}function Lm(n){return(zo.get(Ec(ts(n.x),ts(n.z)))||[]).find(t=>{if(!t.roof&&(!t.from||t.lift))return!1;let e=xi(t,n.x,n.z);return e!==null&&Math.abs(e-n.y)<.4})}function Im(n,t){let e=t.y-n.y;if(Math.abs(e)<.05)return!1;let i=(n.x+t.x)/2,s=(n.z+t.z)/2;for(let r of zo.get(Ec(ts(i),ts(s)))||[]){if(!r.roof&&!r.from)continue;let o=xi(r,i,s);if(o===null)continue;let a=xi(r,n.x,n.z)??o,l=xi(r,t.x,t.z)??o;if((n.y+.55-a)*(t.y+.55-l)<0)return!0}return!1}var vw={wild:!0,name:"\u5C71\u91CE"},_w={wild:!0,name:"\u6D77\u5E8A"};function te(n,t=1,e=.26){let i=null;for(let s of zo.get(Ec(ts(n.x),ts(n.z)))||[]){if(s.sign!==t)continue;let r=xi(s,n.x,n.z,.05);r!==null&&(r-n.y)*t<=e&&(!i||(r-i.y)*t>0)&&(i={s,y:r})}if(!i&&t===1&&Math.abs(n.x)<we&&Math.abs(n.z)<Se){let s=Be(n.x,n.z);if(s<=n.y+e&&(s>=Nt-.38||Math.abs(n.x)>376||Math.abs(n.z)>312))return{s:s<Nt?_w:vw,y:s}}return i}function tr(n,t=1){let e=te(n,t)?.s;if(e?.dock)return jt[e.deck.id];if(e&&jt[e.id]?.remote)return jt[e.id];if(e&&!e.r&&!e.wild)return e.a.distanceToSquared(n)<e.b.distanceToSquared(n)?e.from:e.to;let i=jt.under,s=1/0;for(let r of Object.values(jt)){if(r===jt.under!=t<0||e&&!e.wild&&r.p.y!==e.p.y)continue;let o=r.p.distanceToSquared(n);o<s&&(i=r,s=o)}return i}function Cc(n,t){let e=[[n]],i=new Set([n]);for(let s of e){let r=s[s.length-1];if(r===t)return s.slice(1);for(let o of r.links)i.has(o)||(i.add(o),e.push([...s,o]))}return[]}function rd(n,t){let e=Ss.find(i=>i.from===n&&i.to===t||i.from===t&&i.to===n);return e?(e.from===n?[e.a,e.b]:[e.b,e.a]).map(i=>({p:i})).concat(t):[t]}var je=["\u5FA1\u91D1","\u5FA1\u98CE","\u5FA1\u6C34","\u9041\u5F71","\u7A7A\u95F4"],Lc=["#e7b346","#6adcb3","#56bef6","#bd87ee","#d88753"],Mi=Vn.map(([n,t,e,i,s,r])=>{let o=W(t+3,e,i+3);return Oe(o,1),{id:n,name:r,x:o.x,y:e,z:o.z}}),Si=Mi.filter(n=>n.y>=Nt),Gi=Si.filter(n=>"teaHill cloud port rain".split(" ").includes(n.id)),Ft=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),vi=n=>n[Math.floor(Math.random()*n.length)],wi=n=>n.map(t=>[Math.random(),t]).sort((t,e)=>t[0]-e[0]).map(t=>t[1]),_i=n=>({x:n.x,y:n.y,z:n.z}),Mw="\u5BFB\u58A8\u5F52\u6E90 \u6D77\u5E95\u5BFB\u73E0 \u96EA\u5C71\u95EE\u9053 \u7075\u517D\u5BFB\u8E2A \u5C71\u6CB3\u7559\u5F71 \u9057\u8FF9\u5BFB\u5B9D \u5C71\u6CB3\u8865\u5377 \u661F\u8FB0\u5F52\u4F4D \u4E94\u884C\u5F52\u9635 \u53E4\u949F\u56DE\u54CD \u58A8\u8FF9\u590D\u539F \u516B\u5366\u7384\u673A \u98DE\u9E3F\u4F20\u4E66 \u7075\u73E0\u5F52\u6D77 \u53E4\u5377\u5F52\u85CF \u5929\u706F\u5F15\u8DEF \u4ED9\u917F\u8FDC\u9001 \u9547\u5C71\u4E4B\u5B9D \u53CC\u751F\u5171\u9E23 \u9634\u9633\u76F8\u5408 \u9694\u5CB8\u4F20\u97F3 \u540C\u5FC3\u5F15\u58A8 \u53CC\u94A5\u5F00\u95E8 \u98CE\u6C34\u76F8\u6D4E \u4E09\u624D\u5F52\u4F4D \u5343\u706F\u7948\u613F \u53E4\u9635\u91CD\u542F \u9547\u5B88\u7075\u6CC9 \u5C71\u6CB3\u5171\u7ED8 \u4E07\u7075\u5F52\u5B97 \u6781\u5149\u4E4B\u7EA6 \u9F99\u5BAB\u79D8\u5B9D \u5929\u5916\u9668\u661F \u58A8\u6D77\u5C01\u5370 \u767B\u5929\u4E4B\u8DEF \u5C71\u6CB3\u5927\u5178".split(" "),Vi=n=>!n.out&&!n.seal,Gn=n=>n?.phase==="\u63A2\u7D22",Hi=n=>Gn(n)||["\u7EC3\u4E60","\u5E38\u89C4","\u64A4\u79BB"].includes(n.phase),Dr=n=>Gn(n)||n.phase==="\u7EC3\u4E60",Ic=(n,t)=>n.ps.filter(e=>t.h!==e.h&&Vi(e));function Rc(n,t){Object.assign(n,_i(t)),n.warp++,n.jump=null,n.fly=n.lotus=n.dashing=n.shade=n.windRush=n.attached=!1,n.sample=null,n.aim=null}function km(n,t=1,e=!1){let i=[...n,...Array.from({length:t},(r,o)=>({id:"@ai"+o,name:"\u58A8\u536B"+(o+1),ai:!0,h:!0}))].map((r,o)=>({...r,..._i(Si.find(a=>a.id==="town")),h:!!r.h,x:jt.town.p.x+3+o*.55,g:o%5,warp:1,hits:0,cd:0,immune:0,lock:0,seal:0,exit:0,score:0,saves:0,assist:0,hunts:0,blocks:0,guard:0,chase:0,finalHits:0,temper:vi(["\u5DE1\u903B","\u8FFD\u730E","\u62E6\u622A","\u4FA6\u5BDF","\u4F0F\u51FB"]),dir:{x:0,y:0,z:1}})),s=i.filter(r=>!r.h).length;return{seed:Math.floor(Math.random()*1e4),ps:i,n:s,hard:e,phase:"\u7EC3\u4E60",left:120,t:0,clock:Math.random()*1200,limit:s===1?35:s*30,target:s*60,red:0,green:0,jobs:[],doors:[],marks:[],pause:0,bank:300,events:[],uid:0,loot:[],refills:[],pulse:0,noticeTime:0}}function Um(n,t){let e=Math.atan2(n.dir.x,n.dir.z)+Math.PI/2;for(let i of[2.2,3.6])for(let s of[0,4,2,6,1,3,5,7]){let r=e+s*Math.PI/4,o=W(n.x+Math.sin(r)*i,n.y,n.z+Math.cos(r)*i);Oe(o);let a=te(o,1,.6);if(!(!a||Math.abs(a.y-n.y)>.6)&&(o.y=a.y,!(Ft(o,n)>4||!kr(n,o)||t.some(l=>Ft(l,o)<1.7))))return o}return n}function Nm(n,t){let e=km(n.map(o=>({id:o,name:o})),0),i=Gn(t)?t.ps.filter(o=>n.includes(o.id)):[],s=Gn(t)?t:e;s.phase="\u63A2\u7D22",s.left=0,s.n=n.length;let r=Mi.find(o=>o.id==="town");return s.ps=e.ps.map(o=>{let a=i.find(c=>c.id===o.id);if(a)return a;let l={...r,dir:o.dir};return Object.assign(o,_i(i.some(c=>Ft(c,r)<1.7)?Um(l,i):r)),i.push(o),o}),s.marks=s.marks.filter(o=>n.includes(o.id)),s}function er(n,t,e){n.phase=t,n.left=e,n.t=0}function ww(n){let t=!1;for(let e of[!1,!0]){let i=wi(n.ps.filter(a=>!a.ai&&a.h===e&&!a.away)),s=new Set,r=[];for(let a of i)s.has(a.g)?r.push(a):s.add(a.g);let o=[0,1,2,3,4].filter(a=>!s.has(a));for(let a of r.slice(0,o.length))a.ready=!1,a.g=o.pop(),t=!0}return t&&(n.retry=!0,n.left=10),t}function Sw(n){for(let t of[!0,!1]){let e=wi(n.ps.filter(r=>r.h===t)).sort((r,o)=>+!!r.ai-+!!o.ai),i=new Set(e.filter(r=>!r.ai).map(r=>r.g)),s=new Set;for(let r of e)i.size<5&&(s.has(r.g)||r.ai&&i.has(r.g))&&(r.g=vi([0,1,2,3,4].filter(o=>!i.has(o)))),s.add(r.g),i.add(r.g)}}function bw(n){let t=n<=3?500:n<=5?900:n<=8?1400:1/0,e=wi(Si).map(s=>Si.filter(r=>Math.max(Math.abs(r.x-s.x),Math.abs(r.z-s.z))<=t/2));return(e.find(s=>s.length>=n+3)||e.sort((s,r)=>r.length-s.length)[0]).map(s=>s.id)}var za=n=>n.zone?Si.filter(t=>n.zone.includes(t.id)):Si;function Dc(n,t,e=!1){let i=n.ps.length,s=i<=3?0:i<=5?1:i<=8?2:3,r=n.ps.filter(u=>u.h!==t.h&&!u.out&&(e||u.spawned)),o=n.ps.filter(u=>u!==t&&u.h===t.h&&u.spawned&&!u.out),a=u=>r.every(p=>Ft(u,p)>=(e?100:[200,150,120,100][s]))&&(e?Ft(t,u)>=80:o.every(p=>Ft(u,p)>=[50,40,30,20][s])),l=wi(za(n)).filter(a),c=l.length?l:wi(Si).filter(a),h=c.filter(u=>[...o,...n.jobs].some(p=>Ft(u,p)<80)),f=vi(e&&h.length?h:c);return f?(Rc(t,f),t.exit=0,t.exitDoor=null,t.spawned=!0,t.frozen=t.reveal=t.seal=t.rescue=t.runes=0,t.immune=t.h?0:e?5:10,t.dest=null,t.seek=null,t.use=!1,!0):(t.seal=.5,!1)}function Oa(n,t){let e=n.ps.filter(m=>!m.h&&!m.out).length,i=Math.random(),s=i<.6?1:i<.85?2:i<.95?3:4,r=s>e||!n.jobs.some(m=>m.need===1)?1:s,o=!t&&Math.random()<(n.red/n.limit>n.green/n.target?.15:.06),a=za(n),l=o?30+Math.floor(Math.random()*6):r===1?Math.floor(Math.random()*18):r===2?18+Math.floor(Math.random()*6):r===3?24+Math.floor(Math.random()*5):29,c=r===4?e:r,h=Math.floor(Math.random()*3),f={1:"coral",2:"snow",30:"aurora",31:"palace"};f[l]&&n.zone&&!n.zone.includes(f[l])&&n.ps.length<9&&(l=o?32:0),l===34&&!["snow","temple","sword"].every(m=>a.some(S=>S.id===m))&&(l=33);let u=t||vi(a);f[l]&&(u=Mi.find(m=>m.id===f[l]));let p=l>=12&&l<=17||l===31,x=a.filter(m=>m.id!==u.id&&Gi.every(S=>Ft(S,m)>=[80,150,250][h])),y=l>=6&&l<12,g={...u,kind:l,uid:++n.uid,title:Mw[l],need:c,points:o?40+10*h:[[5,10,15],[15,20,30],[25,35,45],[35,50,65]][r-1][h],cargo:p&&x.length>0,progress:0,origin:u,born:n.t,idle:0,special:o,seconds:2+h*2,code:y?Array.from({length:h+3},()=>vi(["1","2","3"])).join(""):null};if(p&&!x.length)return Oa(n);if(g.cargo&&(g.to=vi(x)),[0,1,3,5,19,22,24,25,26,28,33,34].includes(l)){let m=l===33||l===34?3:2;g.route=Array.from({length:m},(S,_)=>l===34?Si.find(b=>b.id===["snow","temple","sword"][_]):l===33?vi(a):{...u,x:u.x+Math.cos(_*3.14)*6,z:u.z-2}),g.stage=0,g.seconds=1.4}n.jobs.push(g)}function Tw(n){let t=n.ps.length;n.zone=bw(t),er(n,"\u5E38\u89C4",(t<=3?10:t<=5?15:t<=8?20:25)*60),n.events=[.43,...Math.random()<.5?[.74]:[]].map((s,r)=>({t:n.left*s,title:r?"\u4E07\u58A8\u5F52\u5BC2":vi(["\u7075\u9635\u5171\u9E23","\u58A8\u6F6E\u6D8C\u52A8"])}));for(let s of n.ps)Object.assign(s,{spawned:!1,cd:0,lock:0,jump:null,ready:!1,markCd:0,frozen:0,reveal:0});for(let s=0;s<32&&(n.ps.forEach(r=>r.spawned=!1),!wi(n.ps).every(r=>Dc(n,r)));s++);let e=n.ps.filter(s=>!s.h);for(let s of e)Oa(n,za(n).slice().sort((r,o)=>Ft(r,s)-Ft(o,s))[0]);let i=wi(za(n).filter(s=>!n.jobs.some(r=>r.id===s.id))).sort((s,r)=>Ft(s,e[0])-Ft(r,e[0]));Oa(n,i[0]),Oa(n,i[1]),Fm(n)}function kr(n,t){if(Im(n,t))return!1;for(let e=1;e<12;e++){let i=e/12,s=n.x+(t.x-n.x)*i,r=n.y+(t.y-n.y)*i+.55,o=n.z+(t.z-n.z)*i;if(Be(s,o)>r||bc.some(a=>r>a.base&&r<a.top&&Math.hypot(a.x-s,a.z-o)<a.r))return!1}return!0}function Om(n){if(n.y<=Nt+.25)return!1;let t=te(n,1,.2);return n.y-Math.max(Nt,Be(n.x,n.z),t?.y??-1/0)>(n.fly?.3:2.5)}var ad=4,ld=6;function Fo(n){return n.shade||n.dashing?3:n.windRush?4:n.g===2&&n.y<Nt-.85?5:Om(n)?ld:ad}var Bo=n=>n.h&&Vi(n)&&!n.cd&&!n.lock&&!n.frozen&&!n.attached&&!n.jump;function Ew(n,t,e){if(Ft(n,t)<=e&&kr(n,t))return!0;let i=n.sample,s=t.sample;if(!i?.can||!s?.valid||i.warp!==n.warp||s.warp!==t.warp)return!1;let r=W().subVectors(i,s),o=W().subVectors(n,t).sub(r),a=-r.dot(o)/o.lengthSq();if(!(a>0&&a<1))return!1;let l=W().lerpVectors(i,n,a),c=W().lerpVectors(s,t,a);return Ft(l,c)<=Math.min(e,i.radius)&&kr(l,c)}function Aw(n,t){if(!Bo(t))return;let e=Fo(t),i=Ic(n,t).filter(s=>!s.immune&&Ew(t,s,e)).sort((s,r)=>Ft(s,t)-Ft(r,t))[0];if(i){if(t.cd=t.free?0:5,n.phase==="\u7EC3\u4E60"){i.immune=2,n.practiceHit={t:n.t,who:t.name,target:i.name};return}t.hunts++,n.phase==="\u64A4\u79BB"&&t.finalHits++,(i.use||i.exitDoor)&&t.guard++;for(let s of n.ps)s.h&&s!==t&&Ft(s,i)<20&&s.assist++;if((i.fast||i.exitDoor)&&t.blocks++,i.hits++,i.exit=0,i.exitDoor=null,i.jump=null,i.aim=null,i.use=!1,n.phase==="\u5E38\u89C4"&&(n.red+=[20,15,10][i.hits-1]||0),n.phase==="\u64A4\u79BB"||i.hits>=3)i.out="\u6DD8\u6C70";else{if(Om(i)){let s=te(i,1,.1);i.y=Math.max(Be(i.x,i.z),s?.y??Nt,Nt),i.warp++}i.seal=i.hits*60,i.rune=vi([1,2,3]),i.runes=0,i.rescue=0}for(let s of n.jobs)(s.owner===i.id||s.people?.includes(i.id))&&(s.progress=s.need>1?s.progress/2:0,s.cargo&&(s.owner=null,Object.assign(s,s.origin)))}}function Ur(n,t){return n.phase!=="\u64A4\u79BB"||n.left>120?!0:n.left>60&&n.kept.includes(t.id)}var cd=n=>Gn(n)?["\u96C6\u5408","\u7B49\u4E00\u7B49","\u770B\u8FD9\u91CC","\u4E00\u8D77\u62CD\u7167","\u8DDF\u968F\u6211"]:["\u96C6\u5408","\u5371\u9669","\u534F\u4F5C","\u53D1\u73B0\u654C\u4EBA","\u8DDF\u968F\u6211"];function kc(n,t,e,i){if(!(!t||t.out||n.pause)){if(n.phase==="\u9009\u89D2"&&e==="choose"&&je[i]&&!t.ready){t.g=i,t.ready=!0;return}if(Hi(n)){if(Dr(n)&&(e==="choose"&&Number.isInteger(i)&&je[i]&&(t.g=i),e==="jump"&&Number.isInteger(i)&&Mi[i]&&Rc(t,Mi[i])),Gn(n)){if(e==="visit"){let s=n.ps.find(r=>r.id===i&&r!==t);s&&Rc(t,Um(s,n.ps.filter(r=>r!==t)))}if(e!=="mark")return}if(n.phase==="\u7EC3\u4E60"&&(e==="ready"&&(t.ready=!0),e==="switch"&&(t.h=!t.h,t.cd=0),e==="free"&&(t.free=!t.free,t.cd=0)),e==="rune"&&t.seal){t.rune===i&&t.runes++,t.rune=vi([1,2,3]),t.runes>=(t.hits===1?12:20)&&Dc(n,t,!0);return}if(!(t.seal&&e!=="mark")&&!(t.away||t.frozen)){if(e==="use"&&(t.use=!!i),e==="glyph"&&!n.jobs.some(s=>s.owner===t.id))for(let s of n.jobs)!t.h&&s.code&&s.progress<.99999&&Ft(t,s)<5&&(s.progress=i==s.code[Math.round(s.progress*s.code.length)]?s.progress+1/s.code.length:0);if(e==="skill"&&(t.power=1),e==="blink"&&(t.sample=null,t.lock=Math.max(t.lock,.5)),e==="jump"&&!Dr(n)&&!t.gateCd&&!t.jump){let s=Gi.find(o=>Ft(o,t)<6&&Ur(n,o)),r=Gi[i];s&&r&&s!==r&&Ur(n,r)&&(t.jump={from:s,to:r,time:n.jobs.some(o=>o.owner===t.id)?5:3})}if(e==="mark"&&!t.markCd){let s=Number.isInteger(i?.spot)?Mi[i.spot]:null,r=Ic(n,t).find(c=>Ft(t,c)<90&&kr(t,c)&&((c.x-t.x)*t.dir.x+(c.y-t.y)*t.dir.y+(c.z-t.z)*t.dir.z)/Ft(t,c)>.972),o=t.seal?"\u6C42\u6551":cd(n)[i?.kind]||"\u96C6\u5408",a=!s&&r&&["\u96C6\u5408","\u53D1\u73B0\u654C\u4EBA"].includes(o)?r:null;a&&(a.alert=2);let l=n.marks.filter(c=>c.id===t.id);l.length>=3&&n.marks.splice(n.marks.indexOf(l[0]),1),n.marks.push({..._i(t.seal?t:s||a||t),h:t.h,id:t.id,label:a?"\u53D1\u73B0\u654C\u4EBA":o,track:a?.id,life:a?5:o==="\u5371\u9669"?10:o==="\u53D1\u73B0\u654C\u4EBA"?5:o==="\u6C42\u6551"?15:30}),t.markTimes=(t.markTimes||[]).filter(c=>c>n.t-5),t.markTimes.push(n.t),t.markCd=t.seal?10:t.markTimes.length>=3?5:1}}}}}var Vo=[{name:"\u7167\u5F71\u7B26",hunterOwned:!0,effect:"reveal",symbol:"\u773C",color:"#ffc651",hint:"\u6293\u6355\u8005\u770B\u89C1\u9003\u8DD1\u8005 6 \u79D2"},{name:"\u9547\u58A8\u7B26",hunterOwned:!1,effect:"freeze",symbol:"\u730E",color:"#57e6cd",hint:"\u5B9A\u4F4F\u6293\u6355\u65B9 2 \u79D2"},{name:"\u51DD\u971C\u7B26",hunterOwned:!0,effect:"freeze",symbol:"\u9003",color:"#bd98ff",hint:"\u5B9A\u4F4F\u9003\u8DD1\u65B9 2 \u79D2"}];function zm(n,t){let e=wi(Si.filter(i=>!n.loot.some(s=>s.site===i.id)));for(let i of t?[t]:e){let s=Vn.find(r=>r[0]===i.id);for(let r=0;r<10;r++){let o=Math.random()*Math.PI*2,a=s[4]*(.53+.23*Math.random()),l=W(s[1]+Math.cos(o)*a,i.y,s[3]+Math.sin(o)*a);if(Oe(l,1),!(!te(l,1,.4)||Ft(l,i)<5||n.ps.some(c=>!c.out&&Ft(c,l)<4))){n.loot.push({..._i(l),site:i.id,uid:++n.uid,type:Math.floor(Math.random()*Vo.length),ttl:75+Math.random()*45});return}}}n.refills.push(2)}function Fm(n){for(let t of wi(Si).slice(0,16))zm(n,t)}function Cw(n,t){n.refills=n.refills.map(i=>i-t);let e=n.refills.filter(i=>i<=0).length;n.refills=n.refills.filter(i=>i>0);for(let i=0;i<e;i++)zm(n);n.pulse=Math.max(0,n.pulse-t),n.noticeTime=Math.max(0,n.noticeTime-t);for(let i of[...n.loot]){let s=Vo[i.type],r=(i.ttl-=t)<=0,o=!r&&n.ps.filter(l=>Vi(l)&&!l.frozen&&(!n.pulse||l.h!==s.hunterOwned)&&Ft(i,l)<2.6&&kr(i,l)).sort((l,c)=>Ft(l,i)-Ft(c,i))[0],a=o&&o.h===s.hunterOwned;if(!(!r&&!o)&&(n.loot.splice(n.loot.indexOf(i),1),n.refills.push(15+Math.random()*20),!!o)){if(n.noticeTime=2.5,!a){n.notice=o.name+" \u6467\u6BC1\u4E86"+(s.hunterOwned?"\u6293\u6355\u65B9":"\u9003\u8DD1\u65B9")+"\u7684"+s.name;continue}n.pulse=2.5,n.notice=o.name+" \u4F7F\u7528\u4E86"+s.name+" \xB7 "+s.hint;for(let l of n.ps)!Vi(l)||l.immune||l.h===o.h||(s.effect==="reveal"?l.reveal=6:(l.frozen=2,l.jump=null,l.aim=null,l.use=!1,l.dashing=!1))}}}function Rw(n,t,e){let i=Ic(n,t).sort((h,f)=>Ft(h,t)-Ft(f,t));if(t.h){let h=i.filter(f=>!f.immune&&(f.reveal||Ft(f,t)<(n.hard?135:85)&&kr(t,f))).sort((f,u)=>n.hard?u.hits-f.hits:0)[0];if(h){let f=t.temper==="\u62E6\u622A"&&h.fast?2:0;t.seek={..._i(h),x:h.x+f*h.dir.x,z:h.z+f*h.dir.z,life:n.hard?15:5},t.dir=_i(W().subVectors(h,t).normalize())}if(t.seek&&(t.seek.life-=e)<=0&&(t.seek=null),!t.dest||Ft(t,t.dest)<5||t.until<n.t){let f=n.phase==="\u64A4\u79BB"&&(n.lead!=="\u9003\u8DD1\u65B9"||n.t>=5)?n.doors:n.jobs.filter(g=>n.t-g.born>=10),u=n.hard&&t.temper==="\u4F0F\u51FB"&&n.ps.find(g=>g.seal),p=n.marks.find(g=>g.h),x=n.loot.find(g=>Vo[g.type].hunterOwned===t.h&&Ft(t,g)<45),y=u||p||x||vi(f)||vi(za(n));t.dest={..._i(y),x:y.x+Math.random()*14-7},t.until=n.t+32}}else{let h=i[0];h&&Ft(h,t)<35&&(t.dest={x:t.x*2-h.x,y:t.y,z:t.z*2-h.z})}t.fly=t.g===1,t.shade=t.g===3&&!!t.seek,t.fast=!!t.seek||!!(t.ai&&t.dest&&Ft(t,t.dest)>50)||!t.h&&!!i.length&&Ft(i[0],t)<35;let s=t.seek||t.dest;if(!s)return;if(t.ai&&t.g!==1&&Ft(s,t)>18){if(!t.path||!t.path.length||t.planAt<n.t){let h=tr(W().copy(t)),f=tr(W().copy(s));t.path=Cc(h,f).map(u=>u.id),t.planAt=n.t+5}t.path.length&&Ft(t,jt[t.path[0]].p)<3&&t.path.shift(),t.path.length&&(s=jt[t.path[0]].p)}let r=W().subVectors(s,t),o=r.length();if(o<1)return;let a={p:t,d:{gift:je[t.g]},swim:t.y<Nt-.1,shading:t.shade,fly:t.fly,pursuing:t.pursuing,bonus:t.bonus},l=W().copy(t).addScaledVector(r.normalize(),Math.min(o,e*wc(a,t.fast,Nt))),c=te(l,1,1.2);t.g!==1&&c&&Math.abs(c.y-t.y)<1.5&&(l.y=c.y),l.y=Math.max(Be(l.x,l.z),l.y,s.y<Nt?-205:Nt),Oe(l,1),Object.assign(t,_i(l))}var bs=3,ud=2,Pc=bs+ud,nr=n=>n.exit>=bs;function Pw(n,t,e){if(Vi(t)){if(!nr(t)){let i=n.doors.find(s=>Math.abs(s.y-t.y)<=6&&Math.hypot(s.x-t.x,s.z-t.z)<=n.radius);if(t.exitDoor&&t.exitDoor!==i?.id&&(t.exit*=.7),t.exitDoor=i?.id??null,!i)return}t.exit+=e,Math.abs(t.exit-bs)<1e-8&&(t.exit=bs),t.exit>=Pc-1e-8&&(t.exit=Pc,t.out="\u64A4\u79BB",t.score+=15,t.jump=null)}}function Lw(n){n.lead=n.red>=n.limit&&n.green>=n.target?"\u6301\u5E73":n.red*n.target>n.green*n.limit?"\u6293\u6355\u65B9":n.red*n.target<n.green*n.limit?"\u9003\u8DD1\u65B9":"\u6301\u5E73",er(n,"\u64A4\u79BB",180),n.jobs=[],n.effect=null,n.events=[],n.refills=[],n.loot=[],Fm(n),n.doors=[];for(let t of wi(Si))n.doors.every(e=>Ft(t,e)>245)&&n.doors.length<(n.lead==="\u6293\u6355\u65B9"?2:3)&&n.doors.push(t);for(let t of wi(Si))n.doors.length<(n.lead==="\u6293\u6355\u65B9"?2:3)&&!n.doors.includes(t)&&n.doors.push(t);n.kept=wi(Gi).sort((t,e)=>Number(n.doors.some(i=>Ft(t,i)<150))-Number(n.doors.some(i=>Ft(e,i)<150))).slice(0,2).map(t=>t.id);for(let t of n.ps)t.seal&&Dc(n,t,!0),t.dest=t.seek=null,t.exit=0,t.exitDoor=null;n.radius=n.n<=2?4:n.n<=4?6:n.n<=6?8:10}var Dm=(n,t)=>2*t===n.n?n.lead==="\u6301\u5E73"?"\u5E73\u5C40":n.lead:2*t>n.n?"\u9003\u8DD1\u65B9":"\u6293\u6355\u65B9";function od(n,t){er(n,"\u7ED3\u7B97",0),n.win=t}function Bm(n,t){if(n.phase==="\u7ED3\u7B97")return;if(n.pause){let s=Math.min(n.pause,t);n.pause-=s,n.bank-=s;return}if(n.t+=t,n.left=Math.max(0,n.left-t),n.clock=(n.clock+t)%1200,Gn(n)){n.marks=n.marks.filter(s=>(s.life-=t)>0);for(let s of n.ps)s.markCd=Math.max(0,(s.markCd||0)-t);return}let e=n.ps.filter(s=>!s.ai);if(n.phase==="\u7EC3\u4E60"&&(!n.left||e.every(s=>s.ready))){n.ps=n.ps.filter(s=>!s.ai);for(let s of n.ps)s.h=s.role,s.ready=s.free=!1,s.use=!1;for(let s of n.bots||[])n.ps.push(s);n.marks=[],er(n,"\u8EAB\u4EFD",3);return}if(n.phase==="\u8EAB\u4EFD"&&!n.left&&er(n,"\u9009\u89D2",30),n.phase==="\u9009\u89D2"&&(!n.left||e.every(s=>s.ready))){if(!n.retry&&ww(n))return;Sw(n),er(n,"\u9635\u5BB9",3)}if(n.phase==="\u9635\u5BB9"&&!n.left&&(Tw(n),er(n,"\u5012\u6570",3)),n.phase==="\u5012\u6570"&&!n.left&&er(n,"\u5E38\u89C4",n.duration),!Hi(n))return;n.marks=n.marks.filter(s=>(s.life-=t)>0);for(let s of n.ps)s.pursuing=!1,s.bonus=0,s.frozen=Math.max(0,(s.frozen||0)-t),s.reveal=Math.max(0,(s.reveal||0)-t);n.phase!=="\u7EC3\u4E60"&&Cw(n,t);for(let s of n.marks)if(s.track&&s.life>3){let r=n.ps.find(o=>o.id===s.track);r&&!r.out&&Object.assign(s,_i(r))}let i=n.ps.filter(s=>!s.h&&!s.out);for(let s of n.ps){for(let r of["alert","cd","immune","lock","gateCd","power","markCd"])s[r]&&(s[r]=Math.max(0,s[r]-t));if(!s.out){if(s.seal){let r=i.filter(o=>Vi(o)&&o.use&&Ft(s,o)<4);r.length?s.rescue+=t*[0,1,1.5,1.8,2][Math.min(4,r.length)]/(s.hits===1?10:15):s.helping&&(s.rescue*=.7),s.helping=r.length,s.seal-=t,(s.seal<=0||s.rescue>=1)&&(r.forEach(o=>o.saves+=1/r.length),Dc(n,s,!0));continue}if(s.jump&&(Ft(s,s.jump.from)>6?s.jump=null:(s.jump.time-=t)<=0&&(Rc(s,s.jump.to),s.gateCd=n.effect==="\u7075\u9635\u5171\u9E23"?10:30,s.immune=s.lock=1)),!s.frozen){if(s.h&&n.phase!=="\u7EC3\u4E60"){let r=Ic(n,s).filter(o=>!o.immune&&Ft(o,s)<30&&kr(s,o)).sort((o,a)=>Ft(o,s)-Ft(a,s))[0];r&&(s.pursuing=!0,s.bonus=Em(Ft(r,s)),s.chase+=t,r.chase+=t)}(s.ai||s.away&&Date.now()-s.away>5e3)&&Rw(n,s,t),!s.last||Ft(s,s.last)>.25?(s.last=_i(s),s.still=0):s.still+=t}}}if(n.phase==="\u64A4\u79BB")for(let s of i)Pw(n,s,t);for(let s of n.ps)s.h&&Aw(n,s);for(let s of n.ps)s.sample={..._i(s),warp:s.warp,radius:s.h?Fo(s):0,can:Bo(s),valid:Vi(s)&&!s.immune};if(n.phase!=="\u7EC3\u4E60")if(n.phase==="\u5E38\u89C4"){if(!i.length){od(n,"\u6293\u6355\u65B9");return}n.effect=n.events.find(s=>n.t>=s.t&&n.t<s.t+22)?.title;for(let s of[...n.jobs]){s.need=Math.min(s.need,i.length);let r=i.filter(a=>Vi(a)&&a.use&&Ft(a,s)<5&&!n.jobs.some(l=>l!==s&&l.owner===a.id));if(s.people=r.map(a=>a.id),r.length?s.idle=0:s.idle+=t,s.kind===4)for(let a of r){let l=Ft(a,s);l>1&&((s.x-a.x)*a.dir.x+(s.z-a.z)*a.dir.z)/l<.6&&r.splice(r.indexOf(a),1)}if(r.length<s.need&&([18,20,21,23,30,35].includes(s.kind)&&(s.progress=0),[26,27,28].includes(s.kind)&&s.idle>5&&(s.progress=Math.max(0,s.progress-t*.05))),s.cargo&&!s.owner&&r.length){s.owner=r[0].id,Object.assign(s,s.to),s.idle=0;continue}!s.code&&r.length>=s.need&&(!s.owner||s.people.includes(s.owner))&&(s.progress+=t/s.seconds);let o=s.progress>=.99999;if(o&&s.route?.length){Object.assign(s,s.route.shift()),s.stage++,s.progress=0;continue}if(o||!s.owner&&!s.progress&&s.idle>=180){if(o){n.green+=s.points;let a=s.code?i.filter(l=>Ft(l,s)<5):r;a.forEach(l=>{l.score+=s.points/a.length,s.need>1&&l.assist++})}n.jobs.splice(n.jobs.indexOf(s),1),Oa(n)}}n.ps.some(s=>!s.h&&!s.out)?(!n.left||n.red>=n.limit||n.green>=n.target)&&Lw(n):od(n,"\u6293\u6355\u65B9")}else{let s=n.ps.filter(a=>a.out==="\u64A4\u79BB").length,r=i.filter(a=>!a.out).length,o=Dm(n,s);!n.left||!r?od(n,n.locked||o):o===Dm(n,s+r)&&(n.locked=o,n.left=Math.min(30,n.left))}}function Vm(n,t,e){let i=km(n,t,e);return i.duration=(i.ps.length<=3?10:i.ps.length<=5?15:i.ps.length<=8?20:25)*60,i.bots=i.ps.filter(s=>s.ai),i.ps=i.ps.filter(s=>!s.ai),i.ps.forEach(s=>{s.role=s.h,s.h=!1}),i}function hd(n){let t=n.chain||0;return t<4?10-2*t:2**(5-t)}var Fa=n=>Math.max(0,200-(n.foldDebt||0)),dd=n=>n<=30?.3:n<=60?.6:n<=100?1:n<=150?1.5:2;function Gm(n,t){if(n.foldDebt=Math.max(0,(n.foldDebt||0)-t*20),!!n.chain)for(n.chainTime-=t;n.chainTime<=0&&n.chain;)n.chain--,n.chainTime+=.25}function Nr(n,t){if(!Number.isFinite(n.x+n.y+n.z)||Math.abs(n.x)>we-2||Math.abs(n.z)>Se-2||n.y>420||n.y<Be(n.x,n.z)||t<0&&n.y>7)return!1;let e=n.clone();return Oe(e,t),e.distanceToSquared(n)<1e-4}function Hm(n,t){let e=hd(n);if(e<.1||!t.lengthSq())return null;let i=t.clone().normalize();for(let s=e;s>.09;s-=.25){let r=n.p.clone().addScaledVector(i,s);if(n.floor&&!i.y){let o=te(r,n.sign,1);o&&Math.abs(r.y-o.y)<1.5&&(r.y=o.y)}if(Nr(r,n.sign))return r}return null}function Uc(n,t){n.p.copy(t),n.vel.set(0,0,0);let e=te(t,n.sign,.1);n.floor=!!e&&Math.abs(t.y-e.y)<.12,n.swim=n.sign===1&&!n.floor&&t.y<Nt,n.boat=!1,n.cool=0,n.cast=.32,n.squish=.28,n.floor&&(n.safe=t.clone())}function Wm(n,t,e,i){let s=Math.min(Fa(t),i??200);if(s<1.2)return null;if(!i&&e&&e.p.distanceTo(t.p)<=s&&Nr(e.p,t.sign))return e;let r=n.origin.clone().sub(t.p),o=r.dot(n.direction),a=Math.sqrt(Math.max(0,s**2-r.lengthSq()+o**2))-o;for(let l=a;l>1;l-=1){let c=n.at(l,W());if(Nr(c,t.sign)&&c.distanceTo(t.p)<=s+.001)return{p:c,distance:l,name:c.y<Nt?"\u6C34\u4E0B":"\u7A7A\u4E2D"}}return null}function qm(n){let t=new Qt;n.add(t);let e=new en(1,20,14),i=[],s=new Set([e]),r=[],o=[],a=[];function l(tt,z=1){let C=new ae({color:tt,transparent:z<1,opacity:z,depthWrite:z===1,side:De});return i.push(C),C}function c(tt,z,C=t){let N=new Zt(tt,z);return s.add(tt),C.add(N),N}let h=new an({transparent:!0,depthWrite:!1,vertexShader:`varying vec3 norm;varying vec3 eye;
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
      }`});i.push(h);let f=new Ue(new en(1,10,8),l(3458275),12),u=new Ue(f.geometry,l(15925247),12);t.add(f,u),s.add(f.geometry);let p=new Re;for(let tt of[f,u])tt.count=0,tt.frustumCulled=!1;function x(tt){let z=r.find(C=>!C.visible);z||(z=c(e,h),r.push(z),z.renderOrder=6),z.visible=!0,z.userData.blob=tt}function y(tt){let z=r.find(C=>C.userData.blob===tt);z&&(z.visible=!1,z.userData.blob=null)}let g=new Oi(1,.015,5,44);function m(tt){let z=o.find(C=>!C.g.visible);if(!z){let C=new Qt;t.add(C);let N=l(7725036,.78),O=l(15007725,.85),H=c(g,O,C);H.rotation.x=Math.PI/2,H.renderOrder=4;let Z=[];for(let pt=0;pt<14;pt++){let Mt=c(e,pt%2?N:O,C);Mt.renderOrder=4,Z.push(Mt)}z={g:C,petals:N,tips:O,ring:H,blades:Z},o.push(z)}z.age=0,z.g.visible=!0,z.g.position.copy(tt.p),z.g.position.y+=.13*tt.sign,z.g.rotation.z=tt.sign<0?Math.PI:0}let S=new Zi(1,32);function _(tt,z,C){let N=a.find(O=>!O.visible);N||(N=c(S,l(2395293,.35)),a.push(N)),N.visible=!0,N.userData.age=0,N.position.copy(tt),N.position.y+=C*.065,N.rotation.set(-Math.PI/2,Math.atan2(z.x,z.z),0,"YXZ")}let b=new Qt;t.add(b),b.visible=!1;let v=new vn(2,1,44,16),M=v.attributes.position,A=new Ye(new Float32Array(M.count*3),3),D=new Wt(1076357),w=new Wt(3593675),E=new Wt(14811130),P=l(16777215,.89);P.vertexColors=!0;let T=c(v,P,b);T.frustumCulled=!1,T.renderOrder=2;for(let tt=0;tt<M.count;tt++){let z=v.attributes.uv.getY(tt),C=D.clone().lerp(w,z).lerp(E,$t((z-.77)*6,0,1));A.setXYZ(tt,C.r,C.g,C.b)}v.setAttribute("color",A);let k=new Ue(f.geometry,l(15400959,.86),92);k.frustumCulled=!1,k.renderOrder=3,b.add(k);function I(tt,z){if(b.visible=!!tt,!tt)return;b.position.copy(tt.p),b.rotation.y=Math.atan2(tt.dir.x,tt.dir.z);let C=$t(Math.min(tt.age*5,(tt.duration-tt.age)*3),.01,1);b.scale.set(tt.width,tt.height*C*tt.b.sign,tt.marine?1.5:1);let N=O=>(1-.76*O*O)*(1+.07*Math.sin(17*O+z*6)+.05*Math.cos(36*O-z*8));for(let O=0;O<M.count;O++){let H=v.attributes.uv.getX(O)*2-1,Z=v.attributes.uv.getY(O);M.setXYZ(O,H,N(H)*(Math.sin(Z*2.06)-.04),-3.6+4.2*Z+.29*Math.sin(5*Z)-.94*H*H)}M.needsUpdate=!0;for(let O=0;O<k.count;O++){let H=2*(O*.617%1)-1,Z=(z*1.65+O*.3627)%1;p.position.set(H,N(H)*(.88+.98*Z*(1-Z)),.26-H*H+Z*.85),p.scale.set(.012,.034,.067).multiplyScalar(1-Z*.68),p.updateMatrix(),k.setMatrixAt(O,p.matrix)}k.instanceMatrix.needsUpdate=!0}let G=new Qt;t.add(G),G.visible=!1;let K=l(11665407,.72),V=l(2735320,.62);for(let tt=0;tt<12;tt++)c(e,tt%3?V:K,G);function j(tt,z,C,N,O){I(O,z),G.visible=!!(C?.flowing||C?.climbing),G.visible&&(G.position.copy(C.p),G.position.y+=C.sign*.25,G.quaternion.setFromUnitVectors(W(0,0,1),C.climbing?W(0,1,0):C.vel.clone().normalize()),G.children.forEach((H,Z)=>{let pt=(Z/12+z*1.8)%1,Mt=.38*(1-pt),Lt=Z*2.4+z*4;H.position.set(Math.cos(Lt)*Mt,Math.sin(Lt)*Mt*.57,-pt*2.8),H.scale.set(.23,.16,.67).multiplyScalar(1-.76*pt)})),f.count=u.count=N;for(let H=0;H<N;H++){let Z=z*1.8+H*2*Math.PI/N,pt=.83+.055*Math.sin(z*3+H);p.position.copy(C.p).add(W(pt*Math.cos(Z),C.sign*(.47+.23*Math.sin(Z*2+z)),pt*Math.sin(Z))),p.scale.set(.073,.097,.073),p.updateMatrix(),f.setMatrixAt(H,p.matrix),p.position.add(W(-.029,.061,.038)),p.scale.setScalar(.032),p.updateMatrix(),u.setMatrixAt(H,p.matrix)}N&&(f.instanceMatrix.needsUpdate=u.instanceMatrix.needsUpdate=!0);for(let H of r)if(H.visible){let Z=H.userData.blob;H.position.copy(Z.p),H.position.y+=Z.sign*.39,H.scale.setScalar(.82+.025*Math.sin(z*4+Z.phase))}for(let H of o)if(H.g.visible){let Z=(H.age+=tt)/1.45;if(Z>=1){H.g.visible=!1;continue}let pt=1-Math.exp(-12*Z);H.petals.opacity=.75*(1-Z*Z),H.tips.opacity=.9*(1-Z*Z),H.ring.scale.setScalar(.35+1.25*Math.sqrt(Z)),H.g.scale.setScalar(.23+.85*pt),H.blades.forEach((Mt,Lt)=>{let _t=Lt*Math.PI/7+Z*.26,Pt=Lt%2?.54:.34;Mt.position.set(Pt*Math.cos(_t),.12*(1-pt)-.32*Z*Z,Pt*Math.sin(_t)),Mt.scale.set(Pt,.053,.15),Mt.rotation.set(0,-_t,(1-pt)*1.2+.16,"YXZ")})}for(let H of a)if(H.visible){let Z=(H.userData.age+=tt)/5;H.visible=Z<1,H.scale.set(3.1+Z,1.7+Z,1),H.material.opacity=.34*(1-Z)}}return{draw:j,lotus:m,puddle:_,wrap:x,free:y,shells:r,dispose(){n.remove(t);for(let tt of i)tt.dispose();for(let tt of s)tt.dispose();for(let tt of[k,f,u])tt.dispose()}}}var fd=12,Iw=[{x:248,z:40,width:5,base:-11.8,top:24,exit:38},{x:255,z:39,width:1.5,base:-11.8,top:24,exit:37},{x:15.1,z:.52,width:1.1,base:-9.7,top:6,exit:-.9},{x:2.9,z:.2,width:1,base:-5.9,top:0,exit:-.38}];function Nc(n){if(n.sign<0)return;let{x:t,y:e,z:i}=n.p;return Iw.find(s=>Math.abs(t-s.x)<s.width&&Math.abs(i-s.z)<1.9&&e>=s.base-1.2&&e<s.top-.38)}function Xm(n,t,e,i,s){let r=qm(n),o=new Map,a=null,l=null,c=()=>fd;function h(v){return v.climbing||v.boat||v.swim&&v.p.y<Nt-.85?!1:(a&&(a.riding=!1),v.swim=!1,v.jet=0,v.flowing=!1,r.lotus(v),!0)}function f(v){let M=Nc(v);return!M||v.climbing||v.boat?!1:(a&&(a.riding=!1),v.climbing=M,v.swim=v.floor=!1,v.jet=0,v.waterJumps=0,v.vel.set(0,0,0),v.cast=0,!0)}function u(v,M,A,D){let w=A&&!v.flowHeld;if(v.flowHeld=A,v.boat||v.climbing||a?.riding){v.flowing=!1;return}if(v.swim){v.flowing=A,A&&!M.lengthSq()&&M.set(Math.sin(v.facing),0,Math.cos(v.facing));return}v.floor?(v.jet=0,v.flowing=A&&M.lengthSq()>0):(w&&!v.jet&&(v.jet=.48,v.jetDir=M.lengthSq()?M.clone().normalize():W(Math.sin(v.facing)*v.sign,0,Math.cos(v.facing)),v.vel.y=4.55*v.sign,v.cast=0,s(v.p,8906730,6)),v.flowing=v.jet>0,v.jet>0&&(M.copy(v.jetDir),v.jet=Math.max(0,v.jet-D)))}function p(v,M){if(a||v.boat||v.climbing)return!1;let A=!!v.swim;return a={b:v,dir:M.clone().normalize(),p:v.p.clone(),marine:A,age:0,duration:A?3:2.2,width:A?6.4:4.1,height:A?2.6:1.56,riding:!0,wet:0},v.floor=v.swim=v.flowing=!1,v.jet=0,v.vel.set(0,0,0),v.cast=0,!0}function x(v,M=!0){o.has(v)&&(o.delete(v),r.free(v),v.mode==="bubble"&&(M&&s(v.p,8445420,9),v.body.rotation.z=0,i(v),v.vel.y=v.sign*2.9))}function y(v,M){if(o.has(M))return x(M),"pop";if(!(!M||v===M||M.sign!==v.sign||M.distant||M.riding||M.host||M.mode==="player"||M.mode==="held"||M.p.distanceTo(v.p)>21))return o.size>=12&&x(o.keys().next().value),M.pair?.pair===M&&i(M.pair),i(M),M.mode="bubble",M.task="\u6C34\u6CE1\u91CC\u6253\u6EDA",o.set(M,{base:M.p.y,age:0}),r.wrap(M),"wrap"}function g(v,M,A){for(let[D,w]of o){if(D.mode!=="bubble"||D.p.distanceTo(v.p)>36||(w.age+=M)>36){x(D);continue}let E=D.p.clone().sub(v.p),P=E.length();P<2.25&&(E.y=0,D.vel.addScaledVector(E.normalize(),M*8*(2.25-P)),D.vel.x+=v.vel.x*M*2,D.vel.z+=v.vel.z*M*2);for(let I of o.keys()){if(I===D)continue;E.copy(D.p).sub(I.p);let G=E.length();G<1.55&&D.vel.addScaledVector(G?E.normalize():W(Math.cos(D.phase),0,Math.sin(D.phase)),M*(1.55-G)*17)}let T=te(D.p,D.sign,1);T&&Math.abs(T.y-w.base)<3&&(w.base=T.y);let k=w.base+D.sign*(1.25+.43*Math.sin(A*1.75+D.phase));D.vel.y+=(k-D.p.y)*M*6,D.vel.multiplyScalar(Math.exp(-M*1.35)).clampLength(0,9),D.p.addScaledVector(D.vel,M),D.body.rotation.z=Math.sin(A*1.75+D.phase)*.87+w.age*.84,D.facing+=M*.92}}function m(v){let M=a,{b:A,p:D,dir:w}=M;M.age+=v,D.addScaledVector(w,v*Mc(A,!0)),D.x=$t(D.x,2-we,we-2),D.z=$t(D.z,2-Se,Se-2);let E=te(D,A.sign,1.1),P=A.sign>0?Math.max(Nt,E?.y??Be(D.x,D.z)):E?.y??D.y;D.y+=$t(P-D.y,-v*11,v*14),A.sign>0&&(D.y=Math.max(D.y,Be(D.x,D.z)));let T=M.height*Math.min(1,M.age*5,(M.duration-M.age)*3);M.riding&&(A.p.copy(D),A.p.y+=A.sign*T,Oe(A.p,A.sign),A.waterJumps=0);for(let k of[t,e])for(let I of k){if(I===A||I.distant||I.host||I.worry||I.riding||I.sign!==A.sign||["player","held"].includes(I.mode))continue;let G=k===e,K=G?I.obj.position:I.p,V=K.x-D.x,j=K.z-D.z;Math.abs(V*w.z-j*w.x)>M.width||Math.abs(V*w.x+j*w.z)>1.7||Math.abs(K.y-D.y)>M.height+1.7||(!G&&I.mode!=="air"&&I.mode!=="bubble"&&(I.pair?.pair===I&&i(I.pair),i(I),I.task="\u4E58\u6D6A"),G&&(I.cool=.8),I.vel.copy(w).multiplyScalar(M.marine?14:10),I.vel.y=$t((D.y+A.sign*(T+.64)-K.y)*5,-5,9))}(M.wet-=v)<=0&&(!M.marine&&E&&Math.abs(D.y-E.y)<.42&&r.puddle(D,w,A.sign),M.wet=.24),M.age>=M.duration&&(s(D,8906730,22),a=null)}function S(v,M){if(v.climbing){let A=v.climbing;return v.p.x+=(A.x-v.p.x)*(1-Math.exp(-M*5)),v.p.z+=(A.z+.42-v.p.z)*(1-Math.exp(-M*6)),v.p.y+=M*Mc(v,!0),v.p.y>=A.top&&(v.p.set(A.x,A.top,A.exit),v.floor=!0,v.climbing=null,v.squish=.35,s(v.p,7527917,14)),!0}return a?.b===v&&a.riding?(v.vel.set(0,0,0),!0):!1}function _(){a=null;for(let v of o.keys())x(v,!1);l=null}function b(v,M,A){let D=A?.mode==="player"&&A.d.gift==="\u5FA1\u6C34"?A:null;l&&l!==D&&_(),l=D,l&&(a&&m(v),g(A,v,M)),r.draw(v,M,l,l?c(l):0,a)}return{count:c,leap:h,flow:u,climb:f,wave:p,move:S,bubble:y,pop:x,reset:_,update:b,art:r,get tide(){return a},dispose(){_(),r.dispose()}}}var gd=W(0,1,0),Ba=[];function ir(n,t,e,i,s,r=null){let o=Ba.find(a=>a.x===n&&a.z===t&&a.base===i);o?Object.assign(o,{r:e,top:s,profile:r}):Ba.push({x:n,z:t,r:e,base:i,top:s,profile:r})}function xd(n,t,e,i,s,r){Ba.push({x:n,z:t,w:e,d:i,base:s,top:r})}for(let[n,t,e]of Na)ir(n,t,e,-5.8,0);for(let[n,t,e]of nd)ir(n,t,e,n<0?4:n>10?6:0,n>10?10.35:n<0?9.2:9.6);for(let n=0;n<3;n++){let t=4.5-n*.25;xd(-5,-2.5-t,t,.17,3.4*n,3.4*n+2.76)}function yd(n,t){if(!n.profile)return n;let e=n.profile,i=1;for(;i<e.length-1&&e[i].y<t;)i++;let s=e[i-1],r=e[i],o=$t((t-s.y)/(r.y-s.y),0,1);return{x:s.x+(r.x-s.x)*o,z:s.z+(r.z-s.z)*o,r:s.r+(r.r-s.r)*o}}function $m(n,t){if(n.sign<0)return null;for(let e of Ba){if(n.p.y<e.base-.08||n.p.y>=e.top-.02)continue;let{x:i,z:s,r}=yd(e,n.p.y),o=t.x-i,a=t.z-s,l;if(r){if(o*o+a*a>(r+.34)**2)continue;l=W(o,0,a).normalize()}else{if(Math.abs(o)>e.w+.32||Math.abs(a)>e.d+.32)continue;l=Math.abs(o)-e.w>Math.abs(a)-e.d?W(Math.sign(o),0,0):W(0,0,Math.sign(a))}if(n.vel.dot(l)<-.4*Math.hypot(n.vel.x,n.vel.z))return{s:e,n:l}}return null}function pd(n,t){let{s:e,n:i}=n.cling,s=$t(-n.vel.dot(i)*n.sign,-(28+No(n)),28+No(n)),r=$t(-i.z*n.vel.x+i.x*n.vel.z,-28,28);n.p.y=$t(n.p.y+s*t,e.base,e.top);let{x:o,z:a,r:l}=yd(e,n.p.y);l?(i.applyAxisAngle(gd,-r*t/(l+.14)),n.p.x=o+i.x*(l+.14),n.p.z=a+i.z*(l+.14)):i.z?(n.p.z=a+i.z*(e.d+.13),n.p.x=$t(n.p.x+i.z*r*t,o-e.w,o+e.w)):(n.p.x=o+i.x*(e.w+.13),n.p.z=$t(n.p.z-i.x*r*t,a-e.d,a+e.d));let c=n.p.y>=e.top&&s>0,h=n.p.y<=e.base&&s<0;if(c&&!l){let f=te(n.p,n.sign,1.2);if(f?.s.roof){n.p.y=f.y,n.cling=null,n.floor=!0;return}}(h||c&&e.top===0)&&(n.p.addScaledVector(i,.26),n.cling=null,n.floor=!0),n.vel.y=0}var vd=new Map(es.map(n=>[n,[]])),Zm=new Map;for(let n of Ss){let t=[1,-1].map(e=>{let i=e>0?n.a:n.b,s=es.find(a=>a.sign===n.sign&&a.p.distanceTo(i)<=a.r&&a.p.y===i.y),r=Math.atan2(i.z-s.p.z,i.x-s.p.x),o={deck:s,bridge:n,p:i,angle:r,dir:W(e*n.ux,0,e*n.uz)};return vd.get(s).push(o),o});t[0].other=t[1],t[1].other=t[0],Zm.set(n,t)}var Ym=2*Math.PI;function Dw(n,t,e){let i=t.x-n.p.x,s=t.z-n.p.z,r=Math.atan2(s,i),o=(i*e.z-s*e.x)/(Math.hypot(i,s)*e.length()),a=o<0?-1:1,l={kind:"rim",deck:n,a:r,turn:a,arc:1/0};for(let c of vd.get(n)){let h=c.angle-r,f=Math.atan2(Math.sin(h),Math.cos(h)),u=Math.abs(o)<.24||Math.abs(f)*n.r<c.bridge.w*.5?Math.sign(f)||1:a,p=(h*u+Ym)%Ym;p<l.arc&&Object.assign(l,{exit:c,turn:u,arc:p})}return l}function Jm(n,t=0){return{kind:"bridge",exit:n,d:t}}function jm(n,t,e){let i=t.clone().sub(n.p),s=i.length();return s>1e-6&&(i.divideScalar(s),n.p.addScaledVector(i,Math.min(e,s)),n.shadowDir=i),Math.max(0,e-s)}function Oc(n,t){for(;t>1e-7&&n.glide;){let e=n.glide,{exit:i}=e;if(e.kind==="rim"){let s=e.deck.r-.28,r=Math.min(e.arc,t/s);e.arc-=r,e.a+=r*e.turn,t-=r*s;let o=Math.cos(e.a),a=Math.sin(e.a);n.p.copy(e.deck.p).addScaledVector(W(o,0,a),s),n.shadowDir=W(-a*e.turn,0,o*e.turn),e.arc<1e-6&&(e.kind="mouth")}else if(e.kind==="mouth")t=jm(n,i.p,t),n.p.distanceToSquared(i.p)<1e-9&&(n.glide=Jm(i));else if(e.kind==="bridge"){let s=Math.min(t,i.bridge.len-e.d);if(e.d+=s,t-=s,n.p.lerpVectors(i.p,i.other.p,e.d/i.bridge.len),e.offset&&(e.offset.multiplyScalar(Math.exp(-s*2.8)),n.p.add(e.offset)),n.shadowDir=i.dir,e.d>=i.bridge.len-1e-7){let r=i.other.deck;n.glide={kind:"land",deck:r,goal:i.other.p.clone().addScaledVector(i.dir,.72)},n.sign>0&&(n.safe=r.p)}}else t=jm(n,e.goal,t),n.p.distanceToSquared(e.goal)<1e-9&&(n.glide=null)}return n.vel.y=0,!0}function kw(n,t){let e=n.vel.clone().setY(0).normalize(),i=null,s=1/0;for(let r of es){if(r===t||r.sign!==n.sign)continue;let o=r.p.clone().sub(n.p),a=o.y,l=o.dot(e),c=Math.abs(o.x*e.z-o.z*e.x);if(l<=.8||l-r.r>36||Math.abs(a)>18||c>r.r+l*.12||c>l*.8||(r.id==="cave"||r.id==="pool")&&t.p.y>r.p.y+3)continue;let h=Math.max(0,l-r.r)+c*1.6+Math.abs(a)*.65;if(h>=s)continue;let f=n.p.clone().addScaledVector(e,l).setY(r.p.y);if(f.addScaledVector(e,-r.r*.63).sub(r.p).clampLength(0,r.r-.68).add(r.p),Oe(f,n.sign),f.distanceTo(r.p)>r.r-.4)continue;s=h;let u=n.p.distanceTo(f);i={deck:r,to:f,from:n.p.clone(),t:0,duration:Math.max(.25,u/28)}}return i}function Km(n,t,e){let i=t.to.y-t.from.y,s=$t(Math.abs(i)/5,0,1),r=i>0?1-(1-e)**3:e**3;return n.lerpVectors(t.from,t.to,e),n.y=t.from.y+i*(e+(r-e)*s)+Math.sin(Math.PI*e)*t.duration*3.4*t.deck.sign,n}function zc(n,t){let e=n.crossing;return e.t=Math.min(1,e.t+t*(1+No(n)/28)/e.duration),Km(n.p,e,e.t),n.floor=!1,n.vel.y=0,e.t>=1&&(n.crossing=null,n.floor=!0,n.sign>0&&(n.safe=e.deck.p)),!0}function md(n,t){return t!==n&&!t.distant&&!t.pet&&t.sign===n.sign&&t.mode!=="player"&&n.p.distanceToSquared(t.p)<=40**2}function Qm(n,t,e,i=0,s=1/0){let r=null,o=W(),a=W(),l=new Ni;for(let c of e){if(!md(n,c)||i&&c.p.y>i)continue;o.copy(c.p),o.y+=c.sign*.37;let h=o.distanceTo(t.origin);h>=s||t.distanceSqToPoint(o)>(.51+h*.009)**2||(r={host:c,p:c.p.clone(),name:c.d.name||"\u4F19\u4F34"},s=h)}if(n.sign<0)return r;for(let c of Ba){if(i&&c.base>i||Math.hypot(c.x-n.p.x,c.z-n.p.z)>43)continue;let h=yd(c,c.top);if(c.r){let x=W(c.x,c.base,c.z),y=W(h.x,i?Math.min(i,c.top):c.top,h.z);if(t.distanceSqToSegment(x,y,a,o)>(c.r+.24)**2)continue}else if(l.min.set(c.x-c.w,c.base,c.z-c.d),l.max.set(c.x+c.w,c.top,c.z+c.d),!t.intersectBox(l,a)||i&&a.y>i)continue;let f=a.distanceTo(t.origin);if(f>=s||f<.25)continue;let u=W(c.x,c.base,c.z);if(c.r){let x=t.origin.clone().sub(u).setY(0).normalize();x.lengthSq()||(x.z=1),u.addScaledVector(x,c.r+.52)}else u.x=$t(a.x,c.x-c.w,c.x+c.w),u.z=$t(a.z,c.z-c.d,c.z+c.d),Math.abs(u.x-c.x)-c.w>Math.abs(u.z-c.z)-c.d?u.x+=Math.sign(u.x-c.x)*.55:u.z+=Math.sign(u.z-c.z||1)*.55;Oe(u,n.sign);let p=te(u,n.sign,.32);!p||Math.abs(p.y-u.y)>.4||u.distanceTo(n.p)>40||u.distanceTo(n.p)<.65||(u.y=p.y,r={p:u,name:c.r?c.base<0?"\u77F3\u67F1\u65C1":"\u6811\u4E0B":"\u5899\u8FB9"},s=f)}return r}function tg(n,t,e){if(!n.shading||!t||n.host)return!1;let i=t.p.clone();if(t.host){let r=n.p.clone().sub(i).setY(0).normalize();r.lengthSq()||(r.z=1);let o=i.clone().addScaledVector(r,.84),a=te(o,n.sign,.32);a&&Math.abs(a.y-o.y)<.4&&i.copy(o).setY(a.y)}Oe(i,n.sign);let s=te(i,n.sign,.16);n.floor=!!s&&Math.abs(s.y-i.y)<.18,n.floor&&(i.y=s.y,n.sign>0&&(n.safe=i.clone())),n.ceiling=n.cling=n.glide=n.shadowDir=n.crossing=null,n.vel.set(0,0,0),e(n.p,4728689,9);for(let r=1;r<10;r++)e(n.p.clone().lerp(i,r/10),7751854,2);return n.p.copy(i),e(i,13014527,10),!0}function eg(n,t,e){if(!e){let i=9;for(let s of t){if(!md(n,s))continue;let r=n.p.distanceTo(s.p);r<i&&(i=r,e=s)}}return!e||!md(n,e)?!1:(n.host=e,n.attachedTime=0,n.shading=!0,n.cast=1/0,n.cool=n.kick=0,n.cling=n.glide=n.crossing=n.shadowDir=null,n.vel.set(0,0,0),n.p.copy(e.p),n.floor=!1,!0)}function ng(n,t,e){let i=n.host;if(!t.includes(i)||i.distant||i.sign!==n.sign){_d(n);return}n.p.copy(i.p),n.attachedTime+=e;let s=(n.attachedTime+.7)%5;if(i.mode!=="player"&&s>1&&s<2.5){let r=Math.sin((s-1)*Math.PI/1.5);i.body.rotation.y+=(i.facing+2.38*r-i.body.rotation.y)*(1-Math.exp(-e*19))}if(i.floor&&n.sign>0){let r=te(n.p,n.sign);r?.s.r&&(n.safe=r.s.p)}}function ig(n){if(!n.shading||n.sign!==1||n.host||n.crossing)return!1;let t=n.ceiling||Lm(n.p);return!t||t.gable&&!n.ceiling?!1:(n.ceiling=n.ceiling?null:t,n.p.y=xi(t,n.p.x,n.p.z)-(n.ceiling?1.25:0),n.glide=n.shadowDir=n.cling=null,n.floor=!0,n.vel.y=0,!0)}function sg(n,t,e=!0){if(n.ceiling){let f=n.p.clone().addScaledVector(n.vel,t),u=xi(n.ceiling,f.x,f.z);return u===null?(n.ceiling=null,n.floor=!1,!1):(n.p.copy(f),n.p.y=u-1.25,n.vel.y=0,!0)}if(n.crossing)return zc(n,t);if(n.cling)return pd(n,t),!0;if(!n.floor)return!1;let i=Math.hypot(n.vel.x,n.vel.z);if(!i)return!0;let s=i*t;if(n.glide)return Oc(n,s);n.shadowDir=null;let r=te(n.p,n.sign,.12),o=r?.s;if(o?.roof){let f=n.p.clone().addScaledVector(n.vel,t),u=xi(o,f.x,f.z);return u===null?(n.floor=!1,!1):(n.p.copy(f),n.p.y=u,!0)}if(o?.wild&&e){let f=n.p.clone().addScaledVector(n.vel,t);if(n.cling=$m(n,f),n.cling)return n.floor=!1,pd(n,t),!0}if(!o||o.wild||o.dock||Math.abs(r.y-n.p.y)>.32)return!1;if(!o.r){let[f,u]=Zm.get(o),p=n.vel.dot(f.dir)>=0?f:u,x=$t(n.p.clone().sub(p.p).dot(p.dir),0,o.len),y=n.p.clone().sub(p.p).addScaledVector(p.dir,-x).setY(0);return n.glide={...Jm(p,x),offset:y},Oc(n,s)}let a=n.p.clone().addScaledVector(n.vel,t),l=o.r-.28,c=a.distanceToSquared(o.p)>=l*l&&a.distanceToSquared(o.p)>=n.p.distanceToSquared(o.p);if(c&&n.surge&&(n.crossing=kw(n,o),n.crossing))return zc(n,t);let h=.65*i;for(let f of vd.get(o)){let u=f.p.clone().sub(n.p);u.lengthSq()<.54**2&&n.vel.dot(f.dir)>h&&u.dot(f.dir)>-.08&&(h=n.vel.dot(f.dir),n.glide={kind:"mouth",exit:f})}return n.glide?Oc(n,s):c?(n.glide=Dw(o,n.p,n.vel),Oc(n,s)):(n.cling=e?$m(n,a):null,n.cling?(n.floor=!1,pd(n,t),!0):(n.p.copy(a),n.p.y=o.p.y,n.vel.y=0,n.sign>0&&(n.safe=o.p),!0))}function _d(n,t=!1){if(n?.shading){if(n.host){let e=n.host;n.host=null,t&&(n.vel.y=8.6*n.sign,n.floor=!1,e.squish=.45,e.blink=-.08,n.p.x+=.59*Math.cos(e.facing)*n.sign,n.p.z-=.59*Math.sin(e.facing))}if(n.ceiling&&(n.ceiling=null,n.floor=!1),n.surge=!1,n.shading=!1,n.glide=n.shadowDir=null,n.cast=n.cool=0,n.vel.x=n.vel.z=0,n.cling){let{n:e}=n.cling;n.p.addScaledVector(e,.33),n.cling=null,n.floor=!1,t&&(n.vel.copy(e).multiplyScalar(8),n.vel.y=8.2*n.sign,n.kick=.24)}else t&&n.floor&&(n.vel.y=8*n.sign,n.floor=!1)}}function rg(n,t,e){return new an({uniforms:{time:{value:0}},vertexShader:`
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
    }`})}var Md=rg("vec3(.003,.001,.009)","vec3(.036,.008,.092)","vec3(.32,.14,.65)"),wd=rg("vec3(.05,.004,.026)","vec3(.46,.06,.17)","vec3(.98,.46,.62)");function Uw(n){let t=new vn(1,1,1,48),e=new an({transparent:!0,side:De,depthWrite:!1,uniforms:{progress:{value:0},span:{value:0}},vertexShader:`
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
      }`}),i=new Zt(t,e),s=W(),r=W();i.frustumCulled=!1,i.visible=!1,n.add(i);let o=null,a=0;return{draw(l,c){if(l&&l!==o){o=l,s.subVectors(l.to,l.from).cross(gd).normalize();let h=t.attributes.position;for(let f=0;f<h.count;f++){let u=t.attributes.uv.getY(f);Km(r,l,u).addScaledVector(s,f%2?.94:-.94),h.setXYZ(f,r.x,r.y+.045,r.z)}h.needsUpdate=!0,e.uniforms.span.value=l.duration}o&&(a=l?l.t*l.duration:a+c,i.visible=a<o.duration+.38,e.uniforms.progress.value=a/o.duration,i.visible||(o=null))},dispose(){n.remove(i),t.dispose(),e.dispose()}}}function og(n){let t=Uw(n),e=new en(1,12,9),i=200,s=new Zs(new Float32Array(i*4),4);e.setAttribute("tint",s);let r=new an({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),o=new Ue(e,r,i);o.count=0,o.frustumCulled=!1,o.instanceMatrix.setUsage(Ji),n.add(o);let a=new _e,l=[],c=W(),h=W(),f=W(),u=W(),p=new Wt(1379366),x=new Wt(6701206),y=new Wt(12887295),g=0,m=null,S=W(),_=W(),b=W(1,0,0),v=new Qt,M=new ae({color:12882431,transparent:!0,depthWrite:!1,side:De}),A=new Zt(new Zi(.65,32),new ae({color:3674973,transparent:!0,opacity:.64,depthWrite:!1,side:De})),D=new fi(.64,.7,32,1,0,2.53);A.rotation.x=-Math.PI/2,v.add(A);for(let P of[0,Math.PI]){let T=new Zt(D,M);T.rotation.set(-Math.PI/2,0,P),v.add(T)}v.visible=!1,n.add(v);function w(P,T=1,k=!1){v.visible=!!P,P&&(v.position.copy(P.p),v.position.y+=.084*T,v.rotation.y=g*2.4,v.scale.setScalar((k?1:1.16)+.09*Math.sin(g*5)),M.opacity=.8+.2*Math.sin(g*5))}function E(P,T,k,I,G=null,K=T){G?a.identity().lookAt(G,S,Math.abs(G.y)>.99?b:gd).scale(_.set(T,T,K)):a.makeScale(T,T,T),a.setPosition(P),s.setXYZW(o.count,k.r,k.g,k.b,I),o.setMatrixAt(o.count++,a)}return{highlight:w,update(P,T){g+=T,Md.uniforms.time.value=g,t.draw(P?.crossing,T);let k=(P?.shading||P?.crossing)&&!P.host&&P.root.visible;if(o.count=0,k){let V=P.cling?.n||u.set(0,P.sign,0);c.copy(P.p).addScaledVector(V,.48),(m!==P||l.length&&l[0].p.distanceToSquared(c)>4)&&(l.length=0),m=P,(!l.length||c.distanceToSquared(l[0].p)>.01)&&l.unshift({p:c.clone(),n:V.clone(),time:g})}for(;l.length&&g-l.at(-1).time>.3;)l.pop();if(!l.length)return;let I=P?.crossing?8.4:3.6,G=0,K=.1;for(let V=1;V<l.length&&K<I;V++){let j=l[V-1],tt=l[V],z=j.p.distanceTo(tt.p);for(u.subVectors(tt.p,j.p).normalize(),f.crossVectors(j.n,u),f.lengthSq()<.001&&f.set(1,0,0),f.normalize();K<=G+z&&K<I;){let C=(K-G)/z,N=K/I,O=g-j.time+C*(j.time-tt.time),H=(1-N)*$t(1-O/.3,0,1),Z=K*2.4-g*5;c.lerpVectors(j.p,tt.p,C).addScaledVector(j.n,.13*N*Math.sin(Z)),E(c,.15+.33*H,p,.42*H);for(let pt of[-1,1]){let Mt=Z+pt*.9;h.copy(c).addScaledVector(f,pt*(.38+.14*Math.sin(Mt))*Math.sqrt(1-N)).addScaledVector(j.n,.1+pt*.19*Math.cos(Mt)+N*.3),E(h,.1+.16*H,x,.22*H),h.addScaledVector(f,pt*.085),E(h,.006+.029*H,y,.74*H,u,.18)}K+=I/36}G+=z}if(k){let V=P.cling?.n||u.set(0,P.sign,0);c.copy(P.p).addScaledVector(V,.48),E(c,.79+.045*Math.sin(g*5),x,.17);for(let j=0;j<14;j++){let tt=(g*.85+j/14)%1,z=j*2.4+g*1.5;h.set(.48*Math.cos(z),.96*tt-.36,.48*Math.sin(z)).applyQuaternion(P.root.quaternion).add(c),E(h,.036*Math.sin(tt*Math.PI),j%3?x:y,.76*(1-tt),V,.1)}}o.instanceMatrix.needsUpdate=s.needsUpdate=!0},dispose(){t.dispose(),n.remove(o,v),e.dispose(),r.dispose(),o.dispose(),A.geometry.dispose(),A.material.dispose(),D.dispose(),M.dispose()}}}var Nw=32;function Ow(n,t){let e=n.clone();return Oe(e,t),e.distanceToSquared(n)<1e-4}var Fc=270,zw=n=>Math.max(.32,n/Nw);function ag(n,t,e,i,s,r){let o=[],a=new Qt;n.add(a);let l=new In({color:4214874,metalness:.32,roughness:.31}),c=new ae({color:16764788}),h=new $n(.5),f=new en(1,6,4),u=[l,c].map(C=>{let N=new Ue(h,C,18);return N.frustumCulled=!1,N.count=0,a.add(N),N}),p=new Re;function x(C,N,O,H,Z){for(let pt=0;pt<3;pt++){let Mt=O*3+H*1.9+pt*Math.PI*2/3,Lt=Z?.48:.64;p.position.set(C.x+Lt*Math.cos(Mt),C.y+N*((Z?0:.38)+.21*Math.sin(Mt+H)),C.z+Lt*Math.sin(Mt)),p.rotation.set(.34*Math.cos(Mt+H),-Mt,.23,"YXZ");for(let[_t,Pt]of u.entries())p.scale.set(_t?.071:.085,_t?.173:.13,_t?.39:.33),p.updateMatrix(),Pt.setMatrixAt(Pt.count++,p.matrix)}}let y=new Ue(f,c,36);y.count=0,y.frustumCulled=!1,a.add(y);let g=[],m=new _e,S=null,_=null,b=null,v=[],M=new fi(.83,1,8);for(let C=0;C<3;C++){let N=new Qt,O=new ae({color:16768915,transparent:!0,depthWrite:!1,side:De}),H=new Zt(M,O);H.rotation.x=-Math.PI/2,N.add(H);let Z=new Ue(h,O,12);Z.frustumCulled=!1,N.add(Z),a.add(N),N.visible=!1,v.push({group:N,shine:O,halo:H,chips:Z,age:1})}function A(C){C.brace=.52;let N=v.shift();v.push(N),N.age=0,N.group.visible=!0,N.group.position.copy(C.p),N.group.position.y+=.065*C.sign,N.group.rotation.z=C.sign<0?Math.PI:0}function D(C){for(let N of v){if(!N.group.visible)continue;let O=(N.age+=C)/.46;if(O>=1){N.group.visible=!1;continue}N.shine.opacity=(1-O)**1.4,N.halo.scale.setScalar(.34+.85*(1-(1-O)**3)),N.halo.rotation.z=O*.45;for(let H=0;H<12;H++){let Z=H*Math.PI/6,pt=.29+O*(H%2?1.14:.78);p.position.set(pt*Math.sin(Z),O*(H%3*.42+.49)-O*O*.98,pt*Math.cos(Z)),p.rotation.set(-.6+O,Z,O*5,"YXZ"),p.scale.set(.09,.08,.44*(1-O)),p.updateMatrix(),N.chips.setMatrixAt(H,p.matrix)}N.chips.instanceMatrix.needsUpdate=!0}}function w(C){g.length>=36&&g.shift(),g.push({p:C.clone(),ttl:.31})}function E(C,N,O){if(C.launch&&C.launch.left>.32)return!1;let H=C.chainLeft>0?C.metalChain:0,Z=Math.min(3,H+(O?1:0));return C.launch={dir:N.clone().normalize(),speed:[26,32,38,42][Z],left:.5},C.metalChain=Z===3?0:Z+1,C.chainLeft=1,C.floor=C.swim=C.boat=!1,C.metalJump=!0,C.vel.set(0,0,0),A(C),!0}function P(C){C.launch=null;let N=!C.floor;A(C),C.cast=.52,C.metalJump=!0,C.floor=!1,C.vel.y=(N?11:7.8)*C.sign,C.squish=-.19}function T(C,N){if(!N||_)return!1;let O=N.p.clone();return O.y+=C.sign*.035,A(C),C.metalJump=!1,_={actor:C,from:C.p.clone(),to:O,t:0,duration:zw(C.p.distanceTo(O))},C.vel.set(0,0,0),C.floor=!1,r(C.p,16764528,15),!0}function k(C,N){let O=_;if(!O||O.actor!==C)return!1;let H=C.p.clone();O.t=Math.min(1,O.t+N/O.duration);let Z=O.t;C.p.lerpVectors(O.from,O.to,Z),C.p.y+=4*Z*(1-Z)*C.sign*(1.3+Math.min(O.duration,.86)*2),C.sign>0&&(C.p.y=Math.max(C.p.y,Be(C.p.x,C.p.z)));for(let pt=0;pt<3;pt++)w(H.clone().lerp(C.p,pt/3));return C.vel.set(0,0,0),O.t===1&&(_=null,C.safe=O.to.clone(),r(C.p,16764528,13)),!0}function I(C,N){if(!N||N===C||N.sign!==C.sign||o.length>=6||N.worry)return!1;let O=!!N.obj,H=O?N.obj.position:N.p;return H.distanceTo(C.p)>26||N.distant||N.pet||N.riding||N.mode==="held"||N.mode==="player"?!1:(o.length||(S=C,b=null),O||(N.pair?.pair===N&&s(N.pair),i(N),N.mode="carried",N.task="\u968F\u91D1\u7247\u8DC3\u8FDB",N.floor=!1),N.riding=!0,o.push({target:N,ball:O,p:H,origin:H.clone()}),!0)}function G(C){let N=t.filter(O=>O!==C&&!O.distant&&!O.pet&&O.sign===C.sign&&!O.riding&&O.p.distanceTo(C.p)<=9).sort((O,H)=>O.p.distanceToSquared(C.p)-H.p.distanceToSquared(C.p));for(let O of N)if(!I(C,O)&&o.length===6)break;return o.length}function K(C,N,O){let H=C.sign;for(let Z of[C.p,b,N.origin])if(Z)for(let pt=0;pt<13;pt++){let Mt=O*Math.PI/3+pt*2.4,Lt=pt===12?0:pt<6?1.65:.85,_t=Z.clone().add(W(Math.cos(Mt)*Lt,0,Math.sin(Mt)*Lt)),Pt=te(_t,H,.28);if(Pt&&(_t.y=Pt.y,!!Ow(_t,H)))return _t.y+=H*(N.ball?.47:.18),_t}return N.origin}function V(C=null,N=null){for(let O=o.length-1;O>=0;O--){let H=o[O],Z=H.target;C&&Z!==C||(o.splice(O,1),Z.riding=!1,H.ball&&N?(Z.vel.copy(N).multiplyScalar(11),Z.vel.y+=3*S.sign,Z.cool=.55):(H.p.copy(K(S,H,O)),Z.sign=S.sign,H.ball?Z.vel.set(0,0,0):(s(Z),Z.visitPoint=Z.local&&Z.p.distanceTo(Z.local.center)>Z.local.r?Z.p.clone():null)),r(H.p,16762998,4))}o.length||(S=null)}function j(){for(let C of v)C.group.visible=!1;V(),_=null;for(let C of u)C.count=0;g.length=0,y.count=0}function tt(C,N,O){S&&S!==C&&j(),D(O);for(let Z of u)Z.count=0;if(C&&C.d.gift==="\u5FA1\u91D1"&&C.mode==="player"&&(C.vel.lengthSq()>95&&w(C.p),o.length)){let Z=te(C.p,C.sign,.26);Z&&Z.s.r&&(b=W(C.p.x,Z.y,C.p.z)),o.forEach(({target:pt,ball:Mt,p:Lt},_t)=>{let Pt=_t%2?1:-1,Vt=_t>>1,dt=Pt*(1.23+Vt*.59),de=Vt*1.1-.62,zt=C.facing,X=C.sign,et=C.p.clone().add(W((dt*Math.cos(zt)-de*Math.sin(zt))*X,X*(.87+.12*Math.sin(N*3+_t)-Vt*.24),-dt*Math.sin(zt)-de*Math.cos(zt)));if(Lt.lerp(et,1-Math.exp(-O*(_?45:12))),C.aiming||x(Lt,X,N,_t,Mt),pt.sign=X,!Mt){let ht=.5+.5*Math.sin(N*.85+_t*2);pt.facing=zt-Pt*(Vt===0?2.52+.35*ht:Vt===1?1.25+1.1*ht:.35+ht)}})}for(let Z of u)Z.count&&(Z.instanceMatrix.needsUpdate=!0);let H=0;for(let Z=g.length-1;Z>=0;Z--){let pt=g[Z];if(pt.ttl-=O,pt.ttl<=0){g.splice(Z,1);continue}let Mt=pt.ttl*.57;m.makeScale(Mt,Mt*.47,Mt),m.setPosition(pt.p),y.setMatrixAt(H++,m)}y.count=H,H&&(y.instanceMatrix.needsUpdate=!0)}function z(){n.remove(a),y.dispose(),M.dispose();for(let C of v)C.shine.dispose(),C.chips.dispose();for(let C of u)C.dispose();for(let C of[l,c,h,f])C.dispose()}return{launch:E,jump:P,dash:T,move:k,board:I,gather:G,unload:V,reset:j,update:tt,dispose:z,get count(){return o.length},get moving(){return!!_},leaping:C=>_?.actor===C}}function Fw(n,t){let e=n.clone();return Oe(e,t),e.distanceToSquared(n)<1e-4}function Sd(n,t,e=0){let{origin:i,direction:s}=n,r=null;for(let o of id){if(o.sign!==t.sign)continue;let a=o.p?.y,l=0;if(!o.r){let f=(o.b.y-o.a.y)/o.len;a=o.a.y+((i.x-o.a.x)*o.ux+(i.z-o.a.z)*o.uz)*f,l=(s.x*o.ux+s.z*o.uz)*f}if(Math.abs(s.y-l)<1e-6)continue;let c=(a-i.y)/(s.y-l);if(c<=0||c>Fc||r&&c>=r.distance)continue;let h=n.at(c,W());e&&h.y>e||xi(o,h.x,h.z,-.18)===null||h.distanceTo(t.p)<1.2||Fw(h,t.sign)&&(r={p:h,distance:c,name:o.name})}for(let o of sd){if(t.sign<0||Math.hypot(o.p.x-t.p.x,o.p.z-t.p.z)>Fc+o.w+o.d)continue;let a=Math.max(0,n.closestPointToPoint(o.p,W()).distanceTo(i)-o.w-o.d-o.h),l=null;for(let c=a;c<Math.min(a+2*(o.w+o.d+o.h),r?.distance??Fc);c+=.35){let h=n.at(c,W()),f=xi(o,h.x,h.z);if(f===null){l=null;continue}if(l>0&&h.y<=f&&(!e||f<=e)&&h.distanceTo(t.p)>1.2){h.y=f,r={p:h,distance:c,name:o.name};break}l=h.y-f}}return r}function lg(n,t){let e=new Qt,i=new ae({color:1779752,transparent:!0,depthWrite:!1}),s=new Zi(1,24);for(let p=0;p<17;p++){let x=new Zt(s,i),y=p*2.4,g=p?.43+p%5*.08:0;x.position.set(g*Math.cos(y),0,g*Math.sin(y)),x.rotation.x=-Math.PI/2,x.scale.setScalar(p?.035+p%4*.035:.54),e.add(x)}let r=new Zt(new fi(.25,.31,4),new ae({color:12011570}));r.rotation.x=-Math.PI/2,r.position.y=.012,e.add(r),n.add(e),e.visible=!1;let o=null;function a(){o=null,e.visible=!1}function l(p,x){t(p.p,2306352,20),Uc(p,x),t(p.p,2570551,18)}function c(p){return Nr(p.p,p.sign)?(o={b:p,p:p.p.clone(),life:30,sign:p.sign},e.position.copy(p.p),e.position.y+=p.sign*.07,e.rotation.z=p.sign===1?0:Math.PI,e.visible=!0,!0):!1}function h(p,x){if(p.d.gift!=="\u7A7A\u95F4"||!x||!Nr(x.p,p.sign))return!1;let y=p.p.distanceTo(x.p);return y>Fa(p)+.001?!1:(p.foldDebt=(p.foldDebt||0)+y,l(p,x.p),!0)}function f(p){return!o||o.b!==p||p.p.distanceTo(o.p)>300||!Nr(o.p,o.sign)?!1:(p.sign=o.sign,l(p,o.p),a(),!0)}function u(p,x){if(o){if(p!==o.b||p.mode!=="player"||(o.life-=x)<=0){a();return}i.opacity=Math.min(.87,o.life),e.scale.setScalar(Math.min(1,o.life*2))}}return{set:c,cross:h,back:f,tick:u,clearMark:a,get remaining(){return o?.life||0},dispose(){n.remove(e),i.dispose(),s.dispose(),r.material.dispose(),r.geometry.dispose()}}}var Bw=Math.PI*2,bd=W(0,1,0);function Bc(n,t,e){let i=new Qt,s=new Fe,r=48,o=new Ye(new Float32Array(t*(r+1)*6),3);o.setUsage(Ji);let a=[];for(let p=0;p<t;p++)for(let x=0;x<r;x++){let y=2*(p*(r+1)+x);a.push(y,y+1,y+2,y+2,y+1,y+3)}s.setIndex(a),s.setAttribute("position",o);let l=new ae({color:15794169,transparent:!0,opacity:.72,side:De,depthWrite:!1}),c=new Zt(s,l);c.frustumCulled=!1;let h=new Ue(new $n(1),new ae,e);h.frustumCulled=!1,h.instanceMatrix.setUsage(Ji);for(let p=0;p<e;p++)h.setColorAt(p,new Wt([5863786,10992263,12879445,16771779][p%4]));let f=new Re;i.add(c,h),i.visible=!1,n.add(i);function u(p,x,y,g,m=1){i.visible=!0,i.position.copy(p),i.quaternion.setFromUnitVectors(bd,x),i.scale.setScalar(m);let S=g==="ride",_=g==="vortex",b=g==="blast",v=g==="pull";for(let M=0;M<t;M++)for(let A=0;A<=r;A++){if(S){let K=A/r,V=M*Bw/t+y*4.7-K*4.35,j=.25+.56*K+.06*Math.sin(5*y+M),tt=.58-K*.94,z=.044*Math.sin(K*Math.PI),C=2*(M*(r+1)+A);o.setXYZ(C,j*Math.cos(V),tt-z,j*Math.sin(V)),o.setXYZ(C+1,(j+z)*Math.cos(V),tt+z,(j+z)*Math.sin(V));continue}let D=A/r,w=(M/t+y*(_?.31:v?-.82:.82)+1)%1,E=b?M/t:$t(w*1.45-.45+D*.45,0,1),P=M*2.4+(D-.5)*(_?4.5:b?3.2:1.7)+y*(_?3.5:2),T=b?.93+M*.023:_?.55+E*1.65+.17*Math.sin(M*2.3+y):.24+1.55*E,k=b?.05+.118*E:E*(_?5.2:10),I=Math.sin(D*Math.PI)*(b?.019:_?.083:.066)*(b?1:Math.sin(Math.PI*E)),G=2*(M*(r+1)+A);o.setXYZ(G,T*Math.cos(P),k-I,T*Math.sin(P)),o.setXYZ(G+1,(T+I)*Math.cos(P),k+I,(T+I)*Math.sin(P))}o.needsUpdate=!0;for(let M=0;M<e;M++){let A=(M*.618+y*(_?.37:.92)+M*.002)%1,D=v?1-A:A,w=M*2.4+y*3.75,E=(_?1:0)+D*1.6;if(f.position.set(E*Math.cos(w),D*(_?5:10),E*Math.sin(w)),S){let P=M*2.4+y*5,T=.41+.55*A;f.position.set(T*Math.cos(P),.48-A*.98,T*Math.sin(P))}f.rotation.set(w,y*4+M,y*6),f.scale.set(.123,.027,.056).multiplyScalar(Math.sin(A*Math.PI)),f.updateMatrix(),h.setMatrixAt(M,f.matrix)}h.instanceMatrix.needsUpdate=!0}return{draw:u,hide(){i.visible=!1},dispose(){n.remove(i),s.dispose(),l.dispose(),h.geometry.dispose(),h.material.dispose(),h.dispose()}}}function cg(n,t,e,i){let s=Bc(n,13,42),r=Bc(n,8,20),o=Bc(n,6,0),a=Bc(n,3,8),l=null,c=null,h=null,f=null,u=0,p=W(),x=W(),y=W(),g=W();function m(T,k){return T.windCd>0&&!T.free||T.windRush?!1:(T.windRush={dir:k.clone().normalize(),speed:36,left:.4},T.windCd=3,T.boat=!1,b(T),!0)}function S(T){return T.fly=!T.fly,T.vel.y=0,T.bank=0,T.fly&&(T.floor=!1,T.p.y+=.6*T.sign,b(T)),T.fly}function _(T,k,I){if(!k){f=null;return}(!f||f.b!==T||f.kind!==k)&&(f={b:T,kind:k,dir:W(),kicked:!1}),f.dir.copy(I).normalize()}function b(T){h={p:T.p.clone(),sign:T.sign,age:0}}function v(T,k,I=null){let G=te(T,k,.55);if(!G||Math.abs(T.y-G.y)>.65)return!1;let K=T.clone().setY(G.y);return Oe(K,k),te(K,k,.3)?(c={center:K,sign:k,borrower:I,life:12,turns:new WeakMap,invite:0},!0):!1}function M(T,k,I){if(k){T.cool=.55;return}T.mode!=="air"&&(T.pair?.pair===T&&i(T.pair),i(T)),T.task=I}function A(T,k,I,G){let{b:K,kind:V,dir:j}=f;if(K.sign!==T.sign)return!1;x.copy(I).sub(K.p);let tt=x.dot(j),z=x.lengthSq(),C=V==="pull";if(z>11**2||Math.abs(x.y)>4&&Math.abs(j.y)<.42||!C&&(tt<-.45||z-tt*tt>(1.5+tt*.3)**2)||C&&Math.abs(x.y)>3.1&&Math.hypot(x.x,x.z)<3)return!1;if(M(T,k,C?"\u88AB\u98CE\u5438\u4F4F":"\u987A\u98CE\u7FFB\u6EDA"),C){let N=u*2.8+(k?0:T.phase);y.set(.98*Math.cos(N),(.86+.18*Math.sin(N*2))*K.sign,.98*Math.sin(N)),y.sub(x).multiplyScalar(5).clampLength(0,11),y.y+=1.8*K.sign}else y.copy(j).multiplyScalar(k?15:10),y.y=K.sign*$t(3.7+j.y*K.sign*10,2.7,11);return T.vel.lerp(y,1-Math.exp(-G*12)),!0}function D(T,k,I,G,K){let{center:V,sign:j,turns:tt}=c;if(T.sign!==j)return;x.copy(I).sub(V);let z=x.y*j,C=Math.hypot(x.x,x.z),N=tt.get(T);if(N&&N.wait>u)return;if(!N||N.wait){if(K<=0||z<-.45||z>2.4||C>3.2||c.life<.7)return;N={start:u,angle:Math.atan2(x.z,x.x),duration:2.3+(k?.6:T.phase*.17)},tt.set(T,N)}if(z<-.65||C>5||z>6.5){tt.delete(T);return}let O=u-N.start,H=N.angle+O*3.4;if(O>N.duration||c.life<.28){N.wait=u+2,T.vel.set(-Math.sin(H)*1.7,1.7*j,Math.cos(H)*1.7);return}M(T,k,"\u4E58\u65CB\u98CE");let Z=.65+Math.min(O*2,3.6)+.26*Math.sin(H),pt=.76+Z*.34;return y.set(Math.cos(H)*pt,Z*j,Math.sin(H)*pt),y.sub(x).multiplyScalar(9).clampLength(0,12),y.y+=1.4*j,T.vel.lerp(y,1-Math.exp(-G*16)),k||(T.facing=Math.atan2(-x.x*j,-x.z)),!0}function w(T,k){if(u+=T,l=k?.fly&&k.mode==="player"&&k.d.gift==="\u5FA1\u98CE"?k:null,f&&f.b!==k&&(f=null),h&&(h.age+=T)>.45&&(h=null),c&&(c.life-=T)<=0&&(c=null),!c&&!f)return;if(f){let{b:G,dir:K}=f;!f.kicked&&K.y*G.sign<-.71&&G.floor&&!G.fly&&(G.vel.y=12*G.sign,G.floor=!1,f.kicked=!0)}let I=8;for(let G of[t,e]){let K=G===e;for(let V of G){if(V.riding||V.worry||V.distant||V.fly||V.mode==="held"||V.mode==="player")continue;let j=K?V.obj.position:V.p;f&&A(V,K,j,T)||c&&D(V,K,j,T,I)&&I--}}if(c&&c.life>1.4&&(c.invite-=T)<=0){let{center:G,sign:K}=c;c.invite=1.15;let V=t.find(j=>!j.distant&&j.mode==="idle"&&!j.hop&&!j.goal&&j.sign===K&&Math.abs(j.p.y-G.y)<.45&&j.p.distanceTo(G)>3.2&&j.p.distanceTo(G)<7.5);V&&(V.path=[],V.goal=G.clone(),V.delay=.05,V.task="\u53BB\u8FFD\u98CE")}}function E(T=!1){if(l&&!T){let{p:k,vel:I,sign:G,body:K}=l,V=Math.hypot(I.x,I.z);p.set(I.x*.039,G,I.z*.039).normalize(),y.copy(k).addScaledVector(bd,G*(K.position.y+.18)).addScaledVector(p,-.52),a.draw(y,p,u,"ride",1+V*.014)}else a.hide();if(c?s.draw(c.center,p.set(0,c.sign,0),u,"vortex",Math.min(1,c.life*2,(12-c.life)*4)):s.hide(),f){let{b:k,kind:I,dir:G}=f;r.draw(y.copy(k.p).addScaledVector(bd,.4*k.sign),I==="pull"?p.set(0,k.sign,0):G,u,I)}else r.hide();h?o.draw(h.p,p.set(0,h.sign,0),u,"blast",h.age*11):o.hide()}function P(T){c?.borrower===T&&(c=null)}return{rush:m,flight:S,direct:_,blast:b,summon:v,endLoan:P,update:w,draw:E,get storm(){return c},get kind(){return f?.kind},dispose(){a.dispose(),s.dispose(),r.dispose(),o.dispose()}}}var ug="mojing-v1",Gc=new Set,Vc=[],Xe=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3),Ne=(n=new Date)=>{let t=e=>String(e).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`},Or=n=>{let t=new Date;return t.setDate(t.getDate()-n),Ne(t)};function Vw(){let n=Ne(),t=(a,l,c,h,f,u,p=[],x="")=>({id:Xe(),title:a,project:l,priority:c,due:h,tags:f,done:u,note:x,subtasks:p.map(y=>({id:Xe(),title:y[0],done:y[1]})),createdAt:Date.now()-Math.random()*864e5*6,completedAt:u?Date.now()-Math.random()*864e5*3:null,pinnedToday:!1,order:0}),e=[t("\u6574\u7406\u672C\u5468\u9879\u76EE\u590D\u76D8\u6587\u6863","\u5DE5\u4F5C",2,n,["\u590D\u76D8"],!1,[["\u6C47\u603B\u5404\u7EC4\u8FDB\u5EA6",!0],["\u63D0\u70BC\u4E09\u4E2A\u6539\u8FDB\u70B9",!1],["\u53D1\u7ED9\u56E2\u961F\u8BC4\u5BA1",!1]]),t("\u5B8C\u6210\u6C34\u58A8 shader \u8FB9\u7F18\u6655\u67D3\u5B9E\u9A8C","\u521B\u4F5C",2,n,["\u58A8\u5883","\u6280\u672F"],!1,[["\u566A\u58F0\u4FB5\u8680 alpha \u65B9\u6848",!0],["\u5BF9\u6BD4\u4E09\u79CD\u98DE\u767D\u7B14\u89E6",!1]],"\u8FDC\u5C71\u526A\u5F71\u7684\u6BDB\u8FB9\u51B3\u5B9A\u6574\u5E45\u753B\u7684\u6C14\u8D28\uFF0C\u4ECA\u5929\u5FC5\u987B\u5B9A\u7A3F\u3002"),t("\u7ED9\u6BCD\u4EB2\u56DE\u7535\u8BDD","\u65E5\u5E38",1,n,["\u5BB6\u4EBA"],!1),t("\u9605\u8BFB\u300A\u9020\u5883\u300B\u7B2C\u4E09\u7AE0\u5E76\u505A\u7B14\u8BB0","\u5B66\u4E60",1,Or(-1),["\u9605\u8BFB"],!1,[["\u8BFB 30 \u9875",!1],["\u6458\u5F55\u4E09\u6BB5",!1]]),t("\u4FEE\u590D\u5E73\u677F\u7AEF\u6447\u6746\u6F02\u79FB\u95EE\u9898","\u521B\u4F5C",2,Or(1),["\u58A8\u5883","bug"],!1,[],"touchend \u540E\u901F\u5EA6\u672A\u6E05\u96F6\u5BFC\u81F4"),t("\u91C7\u8D2D\u4E0B\u5468\u98DF\u6750\u4E0E\u5496\u5561\u8C46","\u65E5\u5E38",0,Or(-2),["\u91C7\u8D2D"],!1),t("\u51C6\u5907\u5B63\u5EA6 OKR \u5BF9\u9F50\u4F1A\u6750\u6599","\u5DE5\u4F5C",1,Or(-3),["\u4F1A\u8BAE"],!1,[["\u6570\u636E\u770B\u677F\u622A\u56FE",!1],["\u98CE\u9669\u6E05\u5355",!1]]),t("\u6668\u95F4\u62C9\u4F38\u4E8C\u5341\u5206\u949F","\u65E5\u5E38",0,n,["\u5065\u5EB7"],!0),t("\u56DE\u590D\u5408\u4F5C\u65B9\u90AE\u4EF6","\u5DE5\u4F5C",1,Or(1),["\u6C9F\u901A"],!0),t("\u5907\u4EFD\u672C\u6708\u624B\u7A3F\u5230\u79FB\u52A8\u786C\u76D8","\u521B\u4F5C",0,Or(2),["\u6574\u7406"],!0)];e.forEach((a,l)=>a.order=l),e[0].pinnedToday=e[1].pinnedToday=e[2].pinnedToday=!0;let i=[{id:Xe(),title:"\u58A8\u5883 \xB7 \u9020\u5883\u672D\u8BB0",pinned:!0,tags:["\u58A8\u5883","\u8BBE\u8BA1"],body:`# \u9020\u5883\u672D\u8BB0

\u7075\u8D28\u7A7A\u95F4\u4E0D\u662F\u6E38\u620F\uFF0C\u662F**\u5FC3\u5883\u7684\u5730\u5F62**\u3002

- \u89C2\u5BDF\u662F\u5E38\u6001\uFF0C\u5316\u8EAB\u662F\u5174\u81F4
- \u6811\u53F0\u6709\u67B6\u7A7A\u6808\u9053\uFF0C\u5EAD\u9662\u4E0B\u9762\u8FD8\u6709\u6D1E\u6E56
- \u7A7F\u8FC7\u6D6E\u5C9B\u6708\u95E8\uFF0C\u53BB\u770B\u770B\u5012\u7740\u957F\u7684\u697C\u9601

> \u53BB\u770B\u770B\u5B83\u4EEC\u4ECA\u5929\u5728\u505A\u4EC0\u4E48\u3002

\u76F8\u5173\uFF1A[[\u56E2\u5B50\u884C\u4E3A\u8C31]] \u4E0E [[\u6C34\u58A8\u6E32\u67D3\u7BA1\u7EBF]]`,createdAt:Date.now()-864e5*5,updatedAt:Date.now()-864e5*1},{id:Xe(),title:"\u56E2\u5B50\u884C\u4E3A\u8C31",pinned:!1,tags:["\u58A8\u5883","\u884C\u4E3A"],body:`# \u56E2\u5B50\u884C\u4E3A\u8C31

\u6BCF\u53EA\u56E2\u5B50\u6709\u6027\u683C\u79CD\u5B50\uFF1A\u597D\u5947\u5FC3 / \u6D3B\u8DC3\u5EA6 / \u7C98\u4EBA\u5EA6\u3002

1. \u95F2\u901B\uFF1A\u629B\u7269\u7EBF\u5C0F\u8DF3\uFF0C\u843D\u5730\u538B\u6241\u56DE\u5F39
2. \u53E0\u7F57\u6C49\uFF1A\u5C31\u8FD1\u7ED3\u4F34\uFF0C\u5854\u8EAB\u6447\u6643
3. \u8FFD\u7EE3\u7403\uFF1A\u4E00\u78B0\u5C31\u5F39\u8D70
4. \u6253\u778C\u7761\uFF1A\u6324\u5728\u4E00\u8D77\u772F\u7740\u773C
5. \u5FA1\u91D1\u65F6\uFF0C\u91D1\u7247\u7ED5\u7740\u56E2\u5B50\u98DE\u884C

\u8FDE\u6233\u4E09\u6B21\u4F1A**\u5206\u88C2**\u2014\u2014\u563F\u54BB\u7684\u8BBE\u5B9A\u3002

\u56DE\u5230 [[\u58A8\u5883 \xB7 \u9020\u5883\u672D\u8BB0]]`,createdAt:Date.now()-864e5*4,updatedAt:Date.now()-864e5*2},{id:Xe(),title:"\u6C34\u58A8\u6E32\u67D3\u7BA1\u7EBF",pinned:!1,tags:["\u6280\u672F","\u58A8\u5883"],body:`# \u6C34\u58A8\u6E32\u67D3\u7BA1\u7EBF

- \u8FDC\u5C71\uFF1A\u56DB\u5C42\u810A\u7EBF\u526A\u5F71\uFF0Calpha \u566A\u58F0\u4FB5\u8680\u505A\u6655\u8FB9
- \u6D6E\u5C9B\uFF1A\u566A\u58F0\u4F4D\u79FB + toon \u58A8\u9636 + fresnel \u52FE\u8FB9
- \u4E91\u6D77\uFF1Afbm \u53CC\u5C42\u6D41\u52A8\uFF0C\u6307\u9488\u6270\u52A8\u573A
- \u540E\u671F\uFF1A\u7EB8\u7EB9\u9897\u7C92 + \u6697\u89D2\uFF0C\u53D1\u5149\u4F53\u7528\u52A0\u8272\u7CBE\u7075

\`\`\`glsl
float ink = smoothstep(.2, .8, fbm(uv * 3.));
\`\`\`

\u8BE6\u89C1 [[\u58A8\u5883 \xB7 \u9020\u5883\u672D\u8BB0]]`,createdAt:Date.now()-864e5*3,updatedAt:Date.now()-864e5*1},{id:Xe(),title:"\u8BFB\u300A\u9020\u5883\u300B\u6458\u53E5",pinned:!1,tags:["\u9605\u8BFB"],body:`# \u6458\u53E5

> \u56ED\u4E0D\u5FC5\u5927\uFF0C\u6709\u5F84\u5219\u5E7D\uFF1B\u5F84\u4E0D\u5FC5\u76F4\uFF0C\u6709\u6298\u5219\u6DF1\u3002

> \u89C2\u8005\u4E0D\u5165\u753B\uFF0C\u753B\u81EA\u5165\u89C2\u8005\u3002

\u7B2C\u4E09\u7AE0\u8BB2"\u6D3B\u56ED"\uFF0C\u4E0E\u6211\u4EEC\u7684\u6D1E\u5929\u6697\u5408\u3002`,createdAt:Date.now()-864e5*2,updatedAt:Date.now()-36e5*5}],s=[{id:Xe(),name:"\u6668\u95F4\u62C9\u4F38",createdAt:Date.now()-864e5*80,checks:{}},{id:Xe(),name:"\u9605\u8BFB\u4E09\u5341\u5206\u949F",createdAt:Date.now()-864e5*60,checks:{}},{id:Xe(),name:"\u7761\u524D\u4E0D\u770B\u5C4F\u5E55",createdAt:Date.now()-864e5*45,checks:{}}];s.forEach((a,l)=>{for(let c=1;c<=70-l*12;c++)Math.random()<.68+l*.05&&(a.checks[Or(c)]=!0);l===0&&(a.checks[n]=!0)});let r=[];for(let a=6;a>=0;a--){let l=a===0?2:Math.floor(Math.random()*4)+1;for(let c=0;c<l;c++)r.push({id:Xe(),taskId:e[Math.floor(Math.random()*5)].id,minutes:[15,25,25,50][Math.floor(Math.random()*4)],endedAt:Date.now()-a*864e5-Math.random()*36e6})}return{tasks:e,notes:i,habits:s,focus:{sessions:r,preset:25},dust:14,blobs:[],projects:["\u65E5\u5E38","\u5DE5\u4F5C","\u5B66\u4E60","\u521B\u4F5C"],savedViews:[{id:Xe(),name:"\u672C\u5468\u8981\u4E8B",filter:{status:"open",priority:"high",due:"week"}}],settings:{sound:!0,quality:"auto",universe:"mist",population:24}}}function Gw(){try{let t=localStorage.getItem(ug);if(t){let e=JSON.parse(t);if(e&&Array.isArray(e.tasks))return e}}catch{}let n=Vw();return Hc(n),n}function Hc(n){try{localStorage.setItem(ug,JSON.stringify(n))}catch{}}var Et=Gw();function hg(n){return Gc.add(n),()=>Gc.delete(n)}function se(n,{silent:t=!1}={}){n(Et),Hc(Et),t||Gc.forEach(e=>e(Et))}function Td(){Gc.forEach(n=>n(Et))}function Va(n,t){Vc.push({label:n,restore:t,at:Date.now()}),Vc.length>12&&Vc.shift()}function dg(){let n=Vc.pop();return n&&(n.restore(),Hc(Et),Td()),n}function Ho(n,t){se(e=>{e.dust+=n},{silent:!0}),document.dispatchEvent(new CustomEvent("dust",{detail:{n,reason:t}})),Td()}function fg(n){return Et.dust<n?!1:(se(t=>{t.dust-=n}),!0)}var Ga=n=>Et.tasks.find(t=>t.id===n),Wc=n=>Et.notes.find(t=>t.id===n);function Ha(n){let t=0,e=new Date;for(n.checks[Ne(e)]||e.setDate(e.getDate()-1);n.checks[Ne(e)];)t++,e.setDate(e.getDate()-1);return t}function Ed(){let n=new Blob([JSON.stringify(Et,null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(n),t.download=`\u58A8\u5883\u5907\u4EFD-${Ne()}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3)}function pg(n){return new Promise((t,e)=>{let i=new FileReader;i.onload=()=>{try{let s=JSON.parse(i.result);if(!s||!Array.isArray(s.tasks)||!Array.isArray(s.notes))throw new Error("\u683C\u5F0F\u4E0D\u7B26");Object.keys(Et).forEach(r=>delete Et[r]),Object.assign(Et,s),Hc(Et),Td(),t()}catch(s){e(s)}},i.onerror=e,i.readAsText(n)})}var Ee=Math.random,zr=n=>n[Math.floor(Ee()*n.length)],ni=Math.PI,Xc=["\u5FA1\u91D1","\u5FA1\u98CE","\u5FA1\u6C34","\u666E\u901A","\u9041\u5F71","\u666E\u901A","\u7A7A\u95F4","\u666E\u901A"],qc={\u5FA1\u91D1:16758853,\u5FA1\u98CE:7724972,\u5FA1\u6C34:5164520,\u9041\u5F71:13014527,\u7A7A\u95F4:16679762,\u666E\u901A:16773070},mg=["tea","tea","home","tea","out","step","tree","home","hall","tower","cave","well","gate","gate","under","west","step","tea","home","out","north","tree","cave","under"],Fr={\u5FA1\u91D1:"\u8E0F\u91D1\u8FDE\u8DF3",\u5FA1\u6C34:"\u6C34\u7403\u8FDE\u8DF3",\u9041\u5F71:"\u5316\u5F71\u75BE\u884C",\u5FA1\u98CE:"\u98CE\u7206 / \u5439\u98CE",\u7A7A\u95F4:"\u5411\u524D\u77AC\u79FB",\u666E\u901A:"\u547C\u670B\u5F15\u4F34"},Ti={\u5FA1\u91D1:"\u7A7A\u683C\u8E0F\u91D1\u8FDE\u8DF3\uFF0CQ \u5B9A\u5411\u5F39\u5C04\uFF0C\u957F\u6309\u84C4\u529B\u3002\u8FDE\u7EED\u501F\u529B\u9010\u7EA7\u52A0\u901F\u81F3 42 \u7C73/\u79D2\uFF0C\u7A7A\u683C\u53EF\u4E2D\u65AD\u5F39\u5C04\u3002",\u5FA1\u6C34:"Q \u8E0F\u83B2\uFF0C\u957F\u6309\u8FDE\u7EED\u8DF3\u3002Shift \u7A7F\u6D41\uFF0CC \u4E0B\u5760\u6216\u4E0B\u6F5C\uFF0C\u6C34\u4E0B\u6309 Shift + \u7A7A\u683C\u51B2\u51FA\u6C34\u9762\uFF0C\u9760\u8FD1\u7011\u5E03\u6309\u7A7A\u683C\u9006\u6E38\u3002",\u9041\u5F71:"\u6309\u4F4F Q \u5316\u5F71\uFF0CShift \u75BE\u5F71\uFF0C\u8FCE\u5899\u6500\u722C\uFF0C\u6865\u9762\u6216\u4EAD\u9876\u6309 C \u7FFB\u81F3\u4E0B\u65B9\uFF0C\u5DE6\u952E\u5F71\u8DC3\uFF0C\u7A7A\u683C\u8131\u79BB\u3002R \u9644\u5F71\u501F\u7528\u4F19\u4F34\u5929\u8D4B 10 \u79D2\uFF0C\u518D\u6309\u8131\u79BB\u3002",\u5FA1\u98CE:"F \u8D77\u964D\uFF0C\u7A7A\u683C\u5347\u3001C \u964D\uFF0CShift \u9AD8\u901F\u98DE\u884C\uFF0C\u5411\u4E0B\u52A0\u901F\u4FEF\u51B2\u3002Q \u5B9A\u5411\u98CE\u51B2\uFF0C3 \u79D2\u6062\u590D\u3002",\u7A7A\u95F4:"\u8F7B\u6309 Q \u5B9A\u5411\u77ED\u95EA\uFF0C\u8FDE\u7EED\u4F7F\u7528\u8DDD\u79BB\u9012\u51CF\u3002\u957F\u6309\u7784\u51C6\uFF0C\u6EDA\u8F6E\u8C03\u8DDD\u79BB\uFF0C\u84C4\u6EE1\u677E\u5F00\u8DE8\u8D8A\uFF0C\u53F3\u952E\u53D6\u6D88\u3002R \u8BBE\u951A\uFF0C\u518D\u6309\u8FD4\u56DE\uFF0C\u957F\u6309\u6E05\u9664\u3002\u951A\u70B9\u6301\u7EED 30 \u79D2\uFF0C\u6709\u6548\u8303\u56F4 300 \u7C73\u3002",\u666E\u901A:"\u5728\u7A7A\u5730\u4E0A\u62DB\u547C\u9644\u8FD1\u7684\u4F19\u4F34\u3002\u5B83\u4EEC\u4F1A\u56F4\u6210\u4E00\u5708\uFF0C\u63A5\u7740\u8E66\u8D77\u6765\u3002"};function Ld(n,t){return wc(n,t,Nt)}var Rd=new en(1,20,14),sr=new en(1,10,8),Ad=new Bn(1,1,1),$c=new Oi(1,.027,6,36),Id=new In({color:1514788,roughness:.48,metalness:.12}),Yc=new ae({color:16776170}),xg=new ae({color:1578780}),Hw=new In({color:5399666,metalness:.32,roughness:.25}),Cd={};function Wi(n){return Cd[n]??(Cd[n]=new ae({color:n}))}function Mn(n,t,e,i,s,r,o=1,a=o,l=o){let c=new Zt(t,e);return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}function Pd(n){return{id:Xe(),name:"",gift:Xc[n%Xc.length],personality:{curious:Ee(),active:Ee(),social:Ee()},accessory:null,born:Date.now()}}var Ww=[...Vn.map(n=>n[0]),"tree","gate","under","cave","west","hall","tower","turn"],gg=Ww.map(n=>{let t=es.find(r=>r.id===n),e=t.r<4,i=t.p.clone();n==="cave"&&(i.z+=2),(n==="gate"||n==="under")&&(i.z+=.74),n==="pool"&&(i.z+=4),(n==="temple"||n==="east")&&(i.z+=3),n==="falls"&&(i.x-=3.5);let s=e?t.r*.76:n==="pool"?7:n==="cave"?4.5:Math.min(t.r*.73,8.5);return{id:n,center:i,r:s,count:e?Math.max(3,Math.floor(t.r*2)):n==="cave"?12:24,sign:t.sign}});function qw(n){for(n.blobs??(n.blobs=[]),n.residents??(n.residents={}),n.settings.population=$t(Math.round(n.settings.population||Math.max(n.blobs.length,24)),12,60);n.blobs.length<n.settings.population;)n.blobs.push(Pd(n.blobs.length));n.blobs.forEach((t,e)=>{t.gift==="\u7F29\u5730"&&(t.gift="\u7A7A\u95F4"),t.gift??(t.gift=Xc[e%Xc.length]),t.personality??(t.personality=Pd(e).personality)})}function is(n,t){Math.hypot(t.x,t.z)>.01&&(n.facing=Math.atan2(t.x*n.sign,t.z))}function jc(n,t,e,i){let s=new Qt,r=new Qt,o=new Qt;s.add(r,o),n.add(s);let a=Mn(r,Rd,Id,0,.39,0,.43,.408,.43),l=[];for(let p of[-1,1]){let x=new Qt;x.position.set(p*.163,.462,.387),x.rotation.y=p*.32,r.add(x),Mn(x,sr,Yc,0,0,0,.095,.111,.046),Mn(x,sr,xg,0,-.001,.033,.046,.068,.024),Mn(x,sr,Yc,-.018,.028,.055,.014),l.push(x)}let c=qc[e.gift];if(e.gift!=="\u666E\u901A"&&Mn(r,sr,Wi(c),0,.635,.345,.039,.052,.026),e.gift==="\u5FA1\u91D1")for(let p=0;p<6;p++){let x=new Qt;o.add(x),Mn(x,Ad,Hw,0,0,0,.28,.055,.76);for(let y of[-1,1])Mn(x,Ad,Wi(16767616),0,.005,.335*y,.29,.062,.026);Mn(x,Ad,Wi(15199469),.126,0,0,.026,.058,.76)}else if(e.gift==="\u5FA1\u6C34")Mn(o,Rd,new ae({color:c,transparent:!0,opacity:.29,depthWrite:!1}),0,.38,0,.76),Mn(o,$c,Wi(10613759),0,.38,0,.76);else for(let p=0;p<3;p++)Mn(o,$c,Wi(c),0,0,0,.6);o.visible=!1;let h=Mn(n,new vn(1.75,1.75),t,0,0,0),f=jt[mg[i%mg.length]],u={root:s,body:r,magic:o,ball:a,eyes:l,shadow:h,d:e,i,p:s.position,sign:f===jt.under?-1:1,vel:W(),facing:Ee()*2-1,phase:Ee()*6,blink:Ee()*4,squish:0,task:"\u95F2\u901B",delay:Ee()*2,path:[],cast:0,cool:0,waterJumps:0,chainWater:!1,trail:0,mode:"idle",floor:!0,springTime:0,home:f,from:null,hop:null};return u.p.copy(f.p).add(W((Ee()-.5)*1.84,0,(Ee()-.5)*1.68)),f===jt.out&&u.p.copy(f.p).add(W(.9,0,-.3)),i||u.p.set(.5,0,4.2),i===1&&u.p.set(1.7,0,4),i===2&&u.p.set(-.46,0,4.5),i===16&&u.p.copy(Ua),a.userData.blob=u,Zc(u),u}function Zc(n){n.cap&&n.body.remove(n.cap);let t=n.d.accessory;t==="\u6731\u7802\u70B9"&&(n.cap=Mn(n.body,sr,Wi(16140320),0,.74,.24,.083)),t==="\u7AF9\u53F6"&&(n.cap=Mn(n.body,sr,Wi(7580739),.08,.88,0,.198,.07,.09),n.cap.rotation.z=.55),t==="\u9EDB\u9752\u7EB9"&&(n.cap=Mn(n.body,$c,Wi(5490362),0,.312,0,.443),n.cap.rotation.x=1.48,n.cap.scale.z=1.5)}var Xw=Array.from({length:12},(n,t)=>[.38*Math.cos(t*ni/6),.38*Math.sin(t*ni/6)]);function $w(n){let t=0;for(let[e,i]of Xw)t=Math.max(t,Be(n.x+e,n.z+i)-n.y-.2);return t}function Yw(n,t,e,i){let s=1-Math.exp(-e*12),r=n.vel.lengthSq()>.02&&n.floor;n.cling?n.root.quaternion.setFromUnitVectors(W(0,1,0),n.cling.n):n.root.rotation.set(0,0,n.sign<0||n.ceiling?ni:0),n.body.rotation.y+=Math.atan2(Math.sin(n.facing-n.body.rotation.y),Math.cos(n.facing-n.body.rotation.y))*s,n.squish*=Math.exp(-e*8),n.blink-=e;let o=n.task==="\u6253\u76F9"||n.task==="\u6324\u7740\u7761",a=n.d.gift==="\u9041\u5F71"&&n.cast>0;n.blink<-.14&&(n.blink=2+Ee()*4);let l=n.squish+(o?.3:0)+Math.sin(t*3+n.phase)*.038+(r?Math.sin(t*17)*.085:0);if(n.body.scale.set(1+l*.42,Math.max(.17,1-l),1+l*.42),n.body.position.y=r?Math.abs(Math.sin(t*9))*.16:0,n.d.gift==="\u5FA1\u98CE"){n.body.rotation.order="YXZ";let h=t*3.1+n.phase,f=n.fly?1:0,u=n.vel.x*n.sign*Math.cos(n.facing)-n.vel.z*Math.sin(n.facing),p=n.vel.x*n.sign*Math.sin(n.facing)+n.vel.z*Math.cos(n.facing),x=$t(p*.027-n.sign*n.vel.y*.016,-.46,.46),y=$t(u*.04+(n.bank||0),-.54,.54);n.body.rotation.x+=(f*(x+.074*Math.sin(h))-n.body.rotation.x)*s,n.body.rotation.z+=(f*(.12*Math.sin(h*.73)-y)-n.body.rotation.z)*s,n.fly&&(n.body.position.y=.21+.15*Math.sin(h)+.038*Math.sin(h*2.3))}n.mode==="bubble"&&(n.body.position.set(0,-.39*n.body.scale.y,0).applyQuaternion(n.body.quaternion),n.body.position.y+=.39),(n.flowing||n.climbing)&&(n.body.scale.set(1.03,n.climbing?1.28:n.floor?.45:.68,n.climbing?.78:1.51),n.body.position.y=n.floor?-.03:.09),n.eyes.forEach(h=>h.scale.y=o||n.blink<0?.09:1),n.d.gift==="\u9041\u5F71"&&(n.ball.material=a?Md:Id,a&&(n.body.scale.set(1.05,1.06+.045*Math.sin(t*5+n.phase),1.05),n.body.position.y=.07+.028*Math.sin(t*6+n.phase),n.shadowDir&&(n.body.rotation.y=Math.atan2(n.shadowDir.x*n.sign,n.shadowDir.z)))),n.lift=(i||n.pet)&&n.sign>0&&!n.cling?$w(n.p):0,n.body.position.y+=n.lift,n.magic.position.y=n.lift,n.brace=Math.max(0,(n.brace||0)-e),n.magic.visible=!a&&(n.cast>0||n.mode==="player"&&n.d.gift==="\u5FA1\u91D1"),n.magic.visible&&(n.magic.children.forEach((h,f)=>{let u=t*3+f*ni/3;if(n.d.gift==="\u5FA1\u91D1"){let p=um.smoothstep(n.brace,.02,.32),x=.73-.39*p,y=(.48+Math.sin(u*2+t*.51)*.25)*(1-p)+.032*p;h.position.set(Math.sin(u)*x,y,Math.cos(u)*x),h.rotation.set(1.22*(1-p),u,.24*Math.cos(u)*(1-p),"YXZ"),h.scale.set(.57+.57*p,.57+.85*p,.57+.19*p)}else if(n.d.gift!=="\u5FA1\u6C34"){let p=(t*1.2+f/3)%1;h.rotation.set(ni/2+.14*Math.sin(u),0,u),h.position.y=p*1.18,h.scale.setScalar(.34+p*.66)}}),n.magic.rotation.y=0);let c=te(n.p,n.sign,.08);n.shadow.visible=!a&&!!c&&Math.abs(n.p.y-c.y)<5,c&&(n.shadow.position.set(n.p.x,c.y+.055*n.sign,n.p.z),n.shadow.rotation.x=-ni*.5*n.sign,n.shadow.scale.setScalar((i?1.2:1)/(1+Math.abs(n.p.y-c.y)*.27)))}function bi(n){n.chain=n.foldDebt=n.windCd=n.metalChain=n.chainLeft=0,n.windRush=n.launch=null,n.path.length=0,n.goal=null,n.watch=null,n.pair=null,n.hop=null,n.vel.set(0,0,0),n.fly=!1,n.swim=n.boat=!1,n.dive=0,n.boosting=n.metalJump=n.flowHeld=n.flowing=!1,n.jet=0,n.climbing=null,n.body.position.set(0,0,0),n.brace=n.bank=0,n.body.rotation.x=n.body.rotation.z=0,n.waterJumps=0,n.chainWater=!1,n.trail=0,n.pursuing=!1,n.ceiling=n.host=n.crossing=null,n.surge=!1,n.shading=!1,n.cling=null,n.kick=0,n.glide=n.shadowDir=null,n.aiming=!1,n.cast=0,n.delay=.35,n.mode="idle",n.task="\u5F20\u671B"}function Dd(n,t){let e=[],i=[],s=[],r=[],o=og(n),a=lg(n,T),l=Xm(n,e,s,I,T),c=cg(n,e,s,I),h=ag(n,e,s,bi,I,T),f=0,u=[Yc,xg].map(d=>{let U=new Ue(sr,d,(60+gg.reduce((q,$)=>q+$.count,0))*4);return U.frustumCulled=!1,U.instanceMatrix.setUsage(Ji),n.add(U),U});function p(){for(let d of u)d.count=0;for(let d of e)if(d.root.visible){d.root.updateMatrixWorld();for(let U of d.eyes)for(let q of U.children){let $=u[q.material===Yc?0:1];$.setMatrixAt($.count++,q.matrixWorld),q.visible=!1}}for(let d of u)d.instanceMatrix.needsUpdate=!0}let x=new ae({color:1514009,map:t,transparent:!0,opacity:.73,depthWrite:!1}),y=ni*2,g=new Ue(new Ms(.416,0),Id,Vn.length*60);g.frustumCulled=!1,g.instanceMatrix.setUsage(Ji),g.count=0,n.add(g);let m=new _e,S=new Map,_=-1,b=W(999,999,999);function v(d){l.pop(d,!1),d.riding&&h.unload(d),n.remove(d.root,d.shadow);let U=e.indexOf(d);if(U>=0&&e.splice(U,1),d.pair?.pair===d&&I(d.pair),bi(d),d.local){let q=S.get(d.d.gift)??[];if(S.set(d.d.gift,q),q.length<20){q.push(d);return}}d.shadow.geometry.dispose(),d.d.gift==="\u5FA1\u6C34"&&d.magic.children[0].material.dispose()}function M(d){bi(d);let U=d.local;d.sign=U.sign,d.floor=!0,d.safe=U.center,d.p.copy(U.spawns[d.slot]),d.facing=Ee()*1.8-.9,d.delay=.15+Ee()*.85,d.task="\u73A9\u800D",d.visitPoint=null,d.distant=!1,d.cool=0,d.springTime=0,d.squish=0,d.root.visible=!0,d.pokes=[],d.body.rotation.y=d.facing,d.root.rotation.z=d.sign<0?ni:0}function A(d,U){var ot,ut;let q=d.group,$=(ot=Et.residents)[ut=q.id]??(ot[ut]=[]),it=$[U]??($[U]=Pd(U+q.id.length));it.gift==="\u7F29\u5730"&&(it.gift="\u7A7A\u95F4");let Q=S.get(it.gift)?.pop()||jc(n,x,it,U);return Q.d=it,Q.i=U,Q.local=q,Q.slot=U,Q.root.parent||(n.add(Q.root,Q.shadow),Zc(Q)),M(Q),e.push(Q),Q}function D(d,U){for(;d.members.length>U;)v(d.members.pop());for(;d.members.length<U;)d.members.push(A(d,d.members.length))}for(let d of gg){let U={...d,spawns:[]},q=!!jt[U.id].remote,$={group:U,members:[],next:0,offset:Ee()*y,remote:q,active:!q};r.push($);for(let it=0;it<60;it++){let Q=U.center.clone();if(q||U.id==="cave"){let ot=Math.floor(it/6),ut=it*y/6+.15*ot,[St,It]=[[-.52,.31],[.48,.43],[.11,-.36],[-.38,-.43],[.05,.03],[.64,-.34],[-.09,.71],[-.75,-.11],[.29,-.68],[.74,.12]][ot],At=Math.min(1.23,U.r*.205);Q.x+=St*U.r+Math.cos(ut)*At,Q.z+=It*U.r+Math.sin(ut)*At,U.id==="town"&&(Q.x+=St*3,Q.z=U.center.z+It*4.5+Math.sin(ut)*1.07),U.id==="pool"&&(Q.z+=.9),U.id==="bamboo"&&Q.distanceTo(U.center)>6.2&&Q.lerp(U.center,.28)}else{let ot=y*it/Math.max(3,d.count);Q.x+=Math.sin(ot)*U.r*.65,Q.z+=Math.cos(ot)*U.r*.65}U.spawns.push(Q)}}function w(d){for(se(U=>{d&&(U.settings.population=d),qw(U)},{silent:!0});f>Et.settings.population;)v(e[--f]);for(;f<Et.settings.population;)e.splice(f,0,jc(n,x,Et.blobs[f],f)),f++;for(let U of r)U.remote&&(U.group.count=f),D(U,U.active?U.group.count:0);_=-1}w();function E(d,U,q,$){if(!(d.distanceToSquared(b)>.25)&&q-_<($?.22:.13))return;b.copy(d),_=q,g.count=0;let Q=null,ot=1/0;for(let ut of r){if(!ut.remote)continue;let St=ut.group.center.distanceToSquared(d);St<ot&&(Q=ut,ot=St)}for(let ut of r){let{group:St}=ut,It=St.center.distanceToSquared(d),At=ut.members.some(bt=>bt.mode==="player"||bt===U?.host||bt.mode==="bubble"||bt.riding||bt.visitPoint&&bt.p.distanceToSquared(d)<28**2),Tt=ut.remote?At||ut===Q&&ot<25**2||U?.local===St||ut.members.some(bt=>bt.mode==="held"):At||It<($?26:36)**2||U?.local===St;if(ut.active!==Tt&&(ut.active=Tt,ut.remote&&D(ut,Tt?St.count:0),Tt&&(ut.next=0)),!(!ut.remote||Tt||It>($?53:85)**2))for(let bt=0;bt<St.count;bt++){let Ot=St.spawns[bt],ne=q*2+ut.offset+bt*1.63,Te=bt%3===0?Math.max(0,Math.sin(ne*2))*.39:0;m.makeTranslation(Ot.x+.37*Math.sin(ne),Ot.y+.4+Te,Ot.z+.34*Math.cos(ne)),g.setMatrixAt(g.count++,m)}}g.instanceMatrix.needsUpdate=!0}function P(d,U,q,$){E(U||jt.tea.p,q,d,$);for(let it of r){let{members:Q,group:ot}=it;for(let St of Q)St.distant=!it.active&&St.mode!=="player"&&St.mode!=="held"&&St.mode!=="air"&&St!==q,St.distant&&(St.shadow.visible=!1),St.visitPoint&&St!==q&&St.p.distanceToSquared(U||jt.tea.p)>28**2&&(St.visitPoint=null),!St.visitPoint&&St.mode==="idle"&&!St.hop&&St.p.distanceTo(ot.center)>ot.r+1.1&&M(St);if(!it.active||d<it.next)continue;let ut=!it.next;for(let St=0;St<Q.length;St+=6){let It=Q.slice(St,St+6).filter(Tt=>!Tt.visitPoint&&Tt.mode==="idle"&&!Tt.hop&&!Tt.goal);if(It.length<2)continue;if(it.remote&&!ut&&It.length>=3&&Ee()<.34){It.forEach((Tt,bt)=>{Tt.mode="wave",Tt.task="\u63A5\u529B\u8E66",Tt.delay=2.6+bt*.14,Tt.rest=Tt.p.clone(),is(Tt,ot.center.clone().sub(Tt.p))});continue}let At=It.shift();if(It.sort((Tt,bt)=>Tt.p.distanceToSquared(At.p)-bt.p.distanceToSquared(At.p)),At.p.distanceTo(It[0].p)<2.6){let Tt=ut?["\u53E0\u7F57\u6C49","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD","\u6324\u7740\u7761"][St/6%4]:zr(["\u53E0\u7F57\u6C49","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD","\u6324\u7740\u7761"]);Z(At,It.shift(),Tt)}if(It.length>1&&Ee()<.62){let[Tt,bt]=It;Tt.p.distanceTo(bt.p)<2.25&&Z(Tt,bt,zr(["\u53E0\u7F57\u6C49","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD"]))}}if(it.remote&&(ut||Ee()<.45)){let St=ot.spawns[Math.min(9,ot.count-1)].clone();O(St.add(W(0,1.2,0)))}it.next=d+3.8+Ee()*2}}function T(d,U=16760149,q=10){for(let $=0;$<q&&i.length<80;$++){let it=Mn(n,sr,Wi(U),d.x,d.y+.31,d.z,.055+Ee()*.045);i.push({m:it,life:.55+Ee()*.45,vel:W((Ee()-.5)*4,Ee()*3,(Ee()-.5)*4)})}}function k(){l.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose();for(let d of e)n.remove(d.root,d.shadow),d.shadow.geometry.dispose(),d.d.gift==="\u5FA1\u6C34"&&d.magic.children[0].material.dispose();for(let d of S.values())for(let U of d)U.shadow.geometry.dispose(),U.d.gift==="\u5FA1\u6C34"&&U.magic.children[0].material.dispose();n.remove(g),g.geometry.dispose(),g.dispose(),x.dispose();for(let d of s)n.remove(d.obj);for(let d of i)n.remove(d.m);for(let d of u)n.remove(d),d.dispose()}function I(d){d.pet||(bi(d),d.floor=!1,d.mode="air",d.task="\u843D\u4E0B")}function G(d){if(f>=60)return;let U=f;w(U+1);let q=e[U];return q.p.copy(d.p),q.sign=d.sign,I(q),q.vel.set(2,4*d.sign,.7),T(d.p),mi(),q}function K(d,U=7.8){d.floor&&(d.floor=!1,d.vel.y=U*d.sign,d.squish=-.19,d.task="\u8E66\u8DF3")}function V(d,U,q){for(let $=q;$>.9;$-=.35){let it=d.p.clone().addScaledVector(U,$),Q=te(it,d.sign,1);if(!Q||Math.abs(Q.y-it.y)>=2.4)continue;it.y=Q.y;let ot=it.clone();if(Oe(ot,d.sign),ot.distanceToSquared(it)<1e-4)return it}return null}function j(d,U){let q=0,$=0;U&&(d.cool=.55,d.cast=.45,c.blast(d));for(let it of e)it===d||it.distant||it.sign!==d.sign||it.p.distanceTo(d.p)>4.2||it.mode!=="idle"&&!(U&&["air","wave","base","pair","follow"].includes(it.mode))||(I(it),it.vel.copy(it.p).sub(d.p).setY(0).multiplyScalar(U?.38:1.2),it.vel.y=(U?9:7)*d.sign,it.task="\u4E58\u98CE",q++);if(U)for(let it of s){let Q=it.obj.position;it.worry||it.riding||it.sign!==d.sign||Q.distanceTo(d.p)>5||(it.vel.copy(Q).sub(d.p).setY(0).normalize().multiplyScalar(6),it.vel.y=11*d.sign,it.cool=.85,$++)}return d.fly||K(d,10),{friends:q,balls:$}}function tt(d,U,q=!1){let $=d.d.gift;if(d.cool>0)return;if(q&&$==="\u5FA1\u6C34"&&!l.leap(d))return{blocked:!0};let it=$==="\u7A7A\u95F4"?q?Hm(d,U):V(d,U,4):null;if($==="\u7A7A\u95F4"&&!it)return{blocked:!0};d.cast=1.9,d.cool=2.6,T(d.p,qc[$]),q&&fn();let Q;if($==="\u5FA1\u91D1")h.jump(d),q&&(d.cool=0);else if($==="\u5FA1\u6C34")q?(d.waterJumps++,d.cool=.32,d.cast=1.9,d.vel.y=10*d.sign,d.squish=-.18):d.vel.y=d.sign*5.1,d.floor=!1;else if($==="\u7A7A\u95F4"){if(q){d.chain=(d.chain||0)+1,d.chainTime=.65;for(let ot=1;ot<6;ot++)T(d.p.clone().lerp(it,ot/6),qc[$],2);Q={blocked:!1},de&&de.leader===d&&(de.warp=!0)}q?Uc(d,it):d.p.copy(it),T(d.p,qc[$])}else $==="\u5FA1\u98CE"?Q=j(d,q):$==="\u666E\u901A"?Q={friends:z(d.p,d,"\u56F4\u5708\u8E66")}:$==="\u9041\u5F71"&&q&&(d.shading=!0,d.cast=1/0,d.cool=0,d.kick=0);return q||(d.mode="air",d.task=Fr[$],d.floor=!1),Q}function z(d,U=null,q="\u56F4\u89C2"){let $=q==="\u56F4\u5708\u8E66",it=e.filter(Q=>Q!==U&&!Q.distant&&!Q.pet&&(!U||Q.sign===U.sign)&&(Q.mode==="idle"||$&&Q.mode==="base")&&!Q.hop&&Math.abs(Q.p.y-d.y)<.4&&Q.p.distanceTo(d)<8).sort((Q,ot)=>Q.p.distanceToSquared(d)-ot.p.distanceToSquared(d)).slice(0,7);return $&&de&&!de.distant&&(!U||de.sign===U.sign)&&Math.abs(de.p.y-d.y)<.4&&de.p.distanceTo(d)<8&&it.push(de),it.forEach((Q,ot)=>{let ut=2*ni*ot/it.length,St=d.clone().add(W(1.47*Math.cos(ut),0,1.47*Math.sin(ut)));if(Q===de){de.circle={p:St,watch:d.clone(),until:0,done:0};return}Q.mode==="base"&&bi(Q),Q.path=[],Q.goal=St,Q.watch=d.clone(),Q.delay=ot*.085,Q.task=q}),it.length}function C(d,U,q=null){let $=jt[d].p,it=e.filter(Q=>!Q.local&&!Q.pet&&Q!==U&&Q.sign===1&&Q.mode!=="held").sort((Q,ot)=>Q.p.distanceToSquared(U.p)-ot.p.distanceToSquared(U.p)).slice(0,3);q&&q!==U&&!it.includes(q)&&(it[2]=q);for(let[Q,ot]of[U,...it].entries())bi(ot),ot.sign=1,ot.floor=!0,ot.safe=$,ot.cool=0,ot.p.copy($).add(W((Q%2-.5)*1.6,0,Q<2?.7:-.7)),ot.task="\u770B\u98CE\u666F",ot.delay=1+Q*.35,T(ot.p,16760686,7)}function N(){let d=zr([jt.tea,jt.tree,jt.cave,jt.north]),U=e.filter(Q=>!Q.local&&Q.mode==="idle"&&!Q.hop&&Q.sign===1&&!Q.path.length).sort((Q,ot)=>Q.p.distanceToSquared(d.p)-ot.p.distanceToSquared(d.p)).slice(0,5);if(!U.length)return null;let q=tr(U[0].p),$=zr([jt.west,jt.gate,jt.tea,jt.well].filter(Q=>Q!==q)),it=0;for(let Q of U){if(Q.p.distanceTo(U[0].p)>5)continue;let ot=tr(Q.p);bi(Q),Q.delay=it++*.58,Q.task="\u6392\u961F\u51FA\u6E38";let ut=ot;Q.path=[ot];for(let St of Cc(ot,$))Q.path.push(...rd(ut,St)),ut=St}return U[0]}function O(d,U=1,q=!1){if(s.length>=4){let Q=s.shift();Q.riding&&h.unload(Q),n.remove(Q.obj)}let $=new Qt;n.add($),$.position.copy(d),Mn($,Rd,Wi(q?16772567:14435877),0,0,0,.326);let it=Mn($,$c,Wi(16766339),0,0,0,.33);it.scale.z=1.6,s.push({obj:$,sign:U,vel:W(.2,U*2,-.5),life:q?1.6:24,worry:q,cool:0})}function H(d){for(let U=s.length-1;U>=0;U--){let q=s[U],$=q.obj.position;if(q.riding)continue;q.life-=d,q.cool-=d,q.vel.y-=d*14*q.sign,$.addScaledVector(q.vel,d),q.obj.rotation.x+=d*q.vel.z*3,q.obj.rotation.z-=d*q.vel.x*3;let it=te($,q.sign,.27);if(it&&($.y-it.y)*q.sign<.33&&($.y=it.y+.33*q.sign,q.vel.y=Math.abs(q.vel.y)*q.sign*.55,q.vel.x*=.96,q.vel.z*=.96),!q.worry&&q.cool<=0){let Q=e.filter(ot=>ot.sign===q.sign&&ot.p.distanceTo($)<5.2&&ot.mode==="idle"&&!ot.hop).sort((ot,ut)=>ot.p.distanceToSquared($)-ut.p.distanceToSquared($)).slice(0,4);for(let ot of Q){if(ot.p.distanceTo($)<.92){q.vel.copy($).sub(ot.p).normalize().multiplyScalar(3.8),q.vel.y=3*q.sign,q.cool=.55,T($,16557149,3);break}ot.goal=$.clone(),ot.path=[],ot.delay=0,ot.task="\u8FFD\u7EE3\u7403"}q.cool=Math.max(q.cool,.2)}(q.life<=0||$.y<-28)&&(q.worry&&(T($,14768422,32),Js()),n.remove(q.obj),s.splice(U,1))}for(let U=i.length-1;U>=0;U--){let q=i[U];q.life-=d,q.vel.y-=d*5,q.m.position.addScaledVector(q.vel,d),q.m.scale.multiplyScalar(Math.exp(-d*1.6)),q.life<=0&&(n.remove(q.m),i.splice(U,1))}}function Z(d,U,q){if(!U||d.sign!==U.sign)return;bi(d),bi(U);let $=q==="\u6324\u7740\u7761"?5.5:3.4;d.mode="pair",U.mode="base",d.pair=U,U.pair=d,d.delay=U.delay=$,d.task=U.task=q,d.origin=d.p.clone(),U.rest=U.p.clone(),is(U,d.p.clone().sub(U.p)),is(d,U.p.clone().sub(d.p))}Z(e[1],e[0],"\u53E0\u7F57\u6C49");function pt(d,U,q){let $=d.pair;if(!$||$.pair!==d||d.delay<=0){I(d),d.squish=.34;return}let it=$t((3.4-d.delay)*1.8,0,1),Q=Math.sin(it*ni);if(d.mode==="base"){d.task==="\u4E00\u8D77\u8E66"&&(d.p.y=d.rest.y+d.sign*Math.abs(Math.sin(U*5))*.52);return}if(d.task==="\u53E0\u7F57\u6C49")d.p.copy(d.origin).lerp($.p,it),d.p.y+=d.sign*(Q*.7+it*(.78+.034*Math.sin(U*5))),d.p.x+=.076*Math.sin(U*5.2);else if(d.task==="\u6324\u7740\u7761")d.p.lerp($.p.clone().add(W(.69,0,.08)),1-Math.exp(-q*4));else if(d.task==="\u7ED5\u5708\u8FFD"){let ot=U*2.8,ut=$.p.clone().add(W(Math.sin(ot),0,Math.cos(ot))),St=te(ut,d.sign);St&&Math.abs(St.y-$.p.y)<.25&&d.p.lerp(ut,1-Math.exp(-q*9)),is($,d.p.clone().sub($.p)),is(d,$.p.clone().sub(d.p))}else d.p.y=d.origin.y+d.sign*Math.abs(Math.sin(U*5-.8))*.55}function Mt(d){let{active:U,social:q,curious:$}=d.d.personality;if(!d.path.length&&!d.goal){let At=(d.local?r.find(bt=>bt.group===d.local).members:e).filter(bt=>bt!==d&&!bt.distant&&bt.sign===d.sign&&bt.mode==="idle"&&!bt.hop&&!bt.path.length&&!bt.goal&&Math.abs(bt.p.y-d.p.y)<.12&&bt.p.distanceToSquared(d.p)<4.8);if(At.length&&Ee()<.27+.48*q){Z(d,zr(At),zr(["\u53E0\u7F57\u6C49","\u6324\u7740\u7761","\u4E00\u8D77\u8E66","\u7ED5\u5708\u8FFD"]));return}if(Ee()<.12&&d.d.gift!=="\u666E\u901A"&&d.cool<=0){tt(d,W(Math.sin(d.facing),0,Math.cos(d.facing)));return}if(Ee()<.16*(1-U)){d.task="\u6253\u76F9",d.delay=3+Ee()*6;return}let Tt=tr(d.p,d.sign);if(!d.local&&Tt.links.length&&Ee()<.21+.24*$){let bt=Tt.links.filter(Te=>Te!==d.from||Tt.links.length===1),Ot=Tt.links.filter(Te=>!Te.remote),ne=zr(!Tt.remote&&Ot.length&&Ee()<.9?Ot:bt);d.from=Tt,d.p.distanceTo(Tt.p)>.05&&d.path.push(Tt),d.path.push(...rd(Tt,ne)),d.task="\u51FA\u95E8\u73A9"}}let it=d.path[0],Q=it?.p.clone()||d.goal?.clone();if(!Q){let At=Ee()*ni*2;if(Q=d.p.clone().add(W(Math.cos(At),0,Math.sin(At)).multiplyScalar(.6+Ee()*1.12)),d.local&&!d.visitPoint&&jt[d.local.id].remote){let Tt=d.local.spawns[d.slot];Q.distanceToSquared(Tt)>2.6**2&&Q.lerp(Tt,.48)}d.task="\u95F2\u901B"}let ot=d.visitPoint||d.local?.center;ot&&Q.distanceTo(ot)>(d.visitPoint?3:d.local.r)&&(Q.copy(ot),d.goal=null,d.watch=null,d.path.length=0);let ut=d.p.distanceTo(Q),St=1.17+U*.48,It=it&&Math.abs(Q.y-d.p.y)>1.2&&Math.hypot(Q.x-d.p.x,Q.z-d.p.z)<.15;if(!It&&ut>St&&Q.lerpVectors(d.p,Q,St/ut),!it){let At=te(Q,d.sign,.45);if(!At||Math.abs(At.y-d.p.y)>.56){d.goal=null,d.delay=.35,d.path=d.local?[]:[tr(d.p,d.sign)];return}Q.y=At.y,Oe(Q,d.sign)}if(!it&&!d.goal)for(let At of e){if(At===d||At.sign!==d.sign)continue;let Tt=Q.distanceTo(At.p);if(Tt>.001&&Tt<.74){let bt=Q.clone().sub(At.p).setY(0).normalize().multiplyScalar(.74-Tt),Ot=Q.clone().add(bt),ne=te(Ot,d.sign,.1);ne&&Math.abs(ne.y-Q.y)<.12&&Q.copy(Ot)}}if(it&&Q.distanceTo(it.p)<.1&&d.path.shift(),it&&!It){let At=te(Q,d.sign,.29);if(!At||Math.abs(At.y-Q.y)>.45){I(d);return}Q.y=At.y}ut<=St&&(d.goal=null),is(d,Q.clone().sub(d.p)),d.hop={p:d.p.clone(),target:Q,elapsed:0,duration:It?1.15:.38+Math.min(ut,St)*.092,lift:It},It&&(d.task="\u4E58\u98CE")}function Lt(d,U){if(d.hop){let q=d.hop;q.elapsed+=U;let $=$t(q.elapsed/q.duration,0,1);d.p.lerpVectors(q.p,q.target,$),d.p.y+=Math.sin(ni*$)*(q.lift?.08:.37)*d.sign,$>=1&&(d.hop=null,d.squish=.31,!d.path.length&&d.task==="\u6392\u961F\u51FA\u6E38"&&(d.task="\u6B47\u811A"),d.delay=d.goal||d.path.length?.07:.42+Ee()*1.7,!d.goal&&d.watch&&(is(d,d.watch.sub(d.p)),d.watch=null,d.delay=3,d.task==="\u56F4\u5708\u8E66"&&(d.mode="wave",d.rest=d.p.clone(),d.delay=2.6)))}else d.delay<=0&&Mt(d)}function _t(d,U){let q=d.p.clone(),$=d.d.gift==="\u5FA1\u6C34"&&!d.boat,it=Nt+(d.boat?.27:$?.11:-.26);d.p.addScaledVector(d.vel,U),d.boat?d.p.y=it:!d.dive&&d.p.y>Nt-.75&&(d.p.y+=(it-d.p.y)*(1-Math.exp(-U*8))),d.p.y=Math.min(it,d.p.y),d.p.x=$t(d.p.x,2-we,we-2),d.p.z=$t(d.p.z,2-Se,Se-2);let Q=Be(d.p.x,d.p.z);if($&&d.dive>0&&d.flowing&&q.y<Nt-.12&&d.p.y>=Nt-.12){d.swim=!1,d.p.y=Math.max(Nt+.14,Q),d.vel.y=36,d.cast=1.2,d.waterJumps=0,d.jet=.42,d.jetDir=d.vel.clone().setY(0).normalize(),T(d.p,10089469,14);return}let ut=d.p.y>Nt-.85?Nt+1.85:d.p.y+1.3,St=te(d.p,1,ut-d.p.y),It=Math.max(St?.y??Q,Q);if(It>ut&&(d.p.x=q.x,d.p.z=q.z,It=Be(q.x,q.z)),It>=Nt-.38){d.p.y=It,d.floor=!0,d.swim=d.boat=!1,d.vel.y=0;return}d.p.y=Math.max(d.p.y,It+.05),d.floor=!1,d.waterJumps=0}function Pt(d,U){if(d.host||l.move(d,U))return;if(d.crossing){zc(d,U);return}if(d.mode==="player"){d.paused||(Gm(d,U),d.windCd=Math.max(0,(d.windCd||0)-U),d.chainLeft=Math.max(0,(d.chainLeft||0)-U));let Q=d.windRush||d.launch;if(Q){if(d.paused)return;let ot=Math.min(U,Q.left),ut=Math.ceil(ot*Q.speed/.14);for(let St=0;St<ut;St++){d.p.addScaledVector(Q.dir,ot*Q.speed/ut),d.p.x=$t(d.p.x,2-we,we-2),d.p.z=$t(d.p.z,2-Se,Se-2);let It=te(d.p,d.sign,.25);It&&(d.p.y-It.y)*d.sign<0&&(d.p.y=It.y),d.p.y=$t(d.p.y,Be(d.p.x,d.p.z),d.sign<0?7:420),Oe(d.p,d.sign)}d.floor=!1,d.vel.set(0,0,0),(Q.left-=ot)<1e-6&&(d.windRush=d.launch=null);return}}if(h.move(d,U))return;d.aiming&&d.d.gift!=="\u7A7A\u95F4"&&(d.vel.x=d.vel.z=0),d.swim&&(d.fly||d.p.y>Nt+.5||d.floor&&d.p.y>Nt-.38)&&(d.swim=d.boat=!1);let q=d.mode==="player"||d.mode==="follow";if(q&&d.swim&&d.sign>0&&!d.fly&&!(d.vel.y>7&&d.d.gift==="\u5FA1\u6C34"&&d.waterJumps)){let Q=Ld(d,d.boosting);d.vel.y=d.boat?0:(d.dive||0)*Q,d.vel.y&&d.vel.clampLength(0,Q);let ot=Math.max(1,Math.ceil(Math.hypot(d.vel.x,d.vel.z)*U/.35));for(let ut=0;ut<ot&&d.swim;ut++)_t(d,U/ot);return}d.swim=d.boat=!1;let $=d.floor&&!d.shading?.04:.16,it=q&&(d.shading||d.floor&&!d.fly||d.vel.lengthSq()>400)?Math.max(1,Math.ceil(Math.hypot(d.vel.x,d.vel.z)*U/$)):1;for(let Q=0;Q<it;Q++){if(d.shading&&sg(d,U/it,!d.pet)){d.pet&&Oe(d.p,d.sign);continue}if(Vt(d,U/it),d.swim)break}}function Vt(d,U){let q=d.sign,$=d.p.y,it=d.d.gift==="\u5FA1\u6C34"&&d.cast>0;d.fly||(d.vel.y-=U*q*(it?d.mode==="player"?11.5:3.3:19)),d.kick>0&&(d.kick-=U),d.p.addScaledVector(d.vel,U),(d.fly||d.waterJumps)&&d.mode==="player"&&(d.p.x=$t(d.p.x,-we+1.1,we-1.1),d.p.z=$t(d.p.z,-Se+1.1,Se-1.1)),d.p.y=$t(d.p.y,-210,420),Oe(d.p,q);let Q=q>0&&(d.mode==="player"||d.mode==="follow");Q&&(d.p.y=Math.max(d.p.y,Be(d.p.x,d.p.z)));let ot=te(d.p,q,Math.max(d.floor?.31:.14,($-d.p.y)*q+.08));if(Q&&!d.fly&&(!d.floor||ot?.s.wild)&&d.p.y<=Nt-.1&&(!ot||ot.y<Nt-.38)&&d.vel.y<=0){d.swim=!0,d.floor=!1,d.vel.y=0,d.waterJumps=0,d.metalJump=!1,d.vel.x=d.vel.z=0,$>Nt-.1&&(T(d.p,10940392,9),Js());return}ot&&(d.p.y-ot.y)*q<=(d.floor?.42:.115)&&d.vel.y*q<=0?(d.p.y=ot.y,d.jet=0,d.metalJump=!1,d.metalChain=0,q>0&&ot.s.r&&(d.safe=ot.s.p),!d.floor&&d.vel.y*q<-3&&(d.squish=.52),d.vel.y=0,d.floor=!0,d.mode==="player"&&d.waterJumps&&(d.waterJumps=0,d.cast=d.cool=0,d.chainWater&&tt(d,null,!0)),d.mode==="air"&&!d.fly&&(d.mode="idle",d.vel.set(0,0,0),d.delay=.8,d.task="\u6B47\u811A")):d.floor=!1,(d.p.y<-205||q<0&&d.p.y>7||Math.abs(d.p.x)>we-1||Math.abs(d.p.z)>Se-1)&&(d.sign=d.local?.sign||1,d.p.copy(d.local?.center||d.safe||jt.tea.p),d.vel.set(0,0,0),d.fly=!1,d.cast=0,d.shading=!1,d.cling=d.glide=d.shadowDir=null,d.waterJumps=0,d.metalJump=!1,T(d.p),d.floor=!0)}function dt(d){if(d.shading||d.aiming||d.springTime>0||d.fly||!d.floor||d.sign<0||d.hop||!["idle","player"].includes(d.mode))return;let U=Tc.find(q=>q.distanceToSquared(d.p)<.78);if(U){d.mode!=="player"&&(I(d),d.floor=!0,d.vel.set(-.9,0,-.45)),K(d,13.8),d.springTime=3.3,d.task="\u5F39\u83B2\u8D77\u8DF3",T(d.p,16557975,8),d.mode==="player"&&mi();for(let q of e)q===d||q.distant||q.mode!=="idle"||q.hop||q.path.length||q.goal||q.springTime>0||q.task==="\u770B\u70ED\u95F9"||q.p.distanceTo(U)>3.3||(is(q,U.clone().sub(q.p)),q.delay=1,q.task="\u770B\u70ED\u95F9",Ee()<.27&&!q.goal&&(q.goal=U.clone()))}}let de=null,zt=W(),X=W(),et=W(),ht=W();function nt(d){return bi(d),d.pet=!0,d.mode="follow",d.task="\u966A\u7740",d.distant=!0,d.leader=null,d.circle=null,d.last=W(),d.ahead=W(0,0,1),d.side=1,d.walk=0,d.stuck=0,d.leadUp=0,d.wall=null,d.warp=!1,d.root.parent||n.add(d.root,d.shadow),e.includes(d)||e.push(d),de=d,d}function R(d,U,q,$){d.p.copy(q),d.sign=U.sign,d.last.copy(U.p),d.leadUp=U.vel.y*U.sign,d.stuck=0,d.vel.set(0,0,0),d.fly=$,d.floor=!1,d.warp=!1,d.glide=d.crossing=d.cling=d.shadowDir=null;let it=$?null:te(d.p,d.sign,.3);it&&(d.p.y-it.y)*d.sign<.3&&(d.p.y=it.y,d.floor=!0),T(d.p,16094110,7),T(d.p,16767400,4)}function L(d,U,q){let $=d.leader;d.task="\u966A\u7740";let it=$.sign,Q=h.leaping($);et.subVectors($.p,d.last);let ot=Math.hypot(et.x,et.z)/U,ut=$.vel.y*it-d.leadUp;d.leadUp=$.vel.y*$.sign,d.last.copy($.p);let St=$.floor&&!$.fly&&!$.swim&&!$.crossing&&!$.cling&&!$.climbing&&!Q,It=$.fly||$.cling||$.crossing||!!$.climbing||Q||!!(l.tide?.b===$&&l.tide.riding);if(!!$.shading!=!!d.shading&&($.shading?d.shading=!0:(bi(d),d.mode="follow")),d.shading){let Rt=$.surge||!!$.crossing;Rt&&!d.surge&&d.glide?.kind==="rim"&&(d.glide=d.shadowDir=null),d.surge=Rt}d.wall=$.cling?$.cling.n:null,ot>.6&&d.ahead.set(et.x,0,et.z).normalize(),d.walk+=((ot>1?1:0)-d.walk)*(1-Math.exp(-U*7));let At=.12+d.walk*.75,Tt=1/0,bt=d.side;for(let Rt of[d.side,-d.side,0]){ht.set(-d.ahead.z*it,0,d.ahead.x*it),zt.copy($.p).addScaledVector(ht,Rt*(1.08-d.walk*.24)).addScaledVector(d.ahead,Rt?-At:-1.14),Oe(zt,it);let Y=Rt===d.side?0:Rt?.35:.8;if(St){let F=te(zt,it,1.35);F&&Math.abs(F.y-$.p.y)<1.35?zt.y=F.y:Y+=5}for(let F of e)F===$||F===d||F.distant||F.host||F.pet||F.p.distanceToSquared(zt)<.65&&(Y+=1);if(Y<Tt&&(X.copy(zt),bt=Rt||d.side,Tt=Y),!Y)break}d.side=bt;let Ot=d.circle;if(Ot)if($.p.distanceToSquared(Ot.p)>9||Ot.until&&q>=Ot.until)d.circle=null;else if(X.copy(Ot.p),is(d,Ot.watch.clone().sub(d.p)),!Ot.until)d.floor&&d.p.distanceToSquared(Ot.p)<.12&&(Ot.until=q+2.6);else{let Rt=Math.min(2,Math.floor((1-(Ot.until-q)/2.6)*3+.03));Rt>Ot.done&&d.floor&&(K(d,5.6),Ot.done=Rt)}let ne=Math.hypot(X.x-d.p.x,X.z-d.p.z);if(d.warp||d.sign!==it||et.length()>Math.max(2.2,40*U)&&!Q||X.distanceTo(d.p)>4){R(d,$,X,It);return}if(d.stuck=ne>1.1?d.stuck+U:0,d.stuck>1.3){R(d,$,X,It);return}let Te=Math.max(6,ot*1.6+5),re=et.x/U,Ct=et.z/U;ne>.02&&(re+=(X.x-d.p.x)*9,Ct+=(X.z-d.p.z)*9);let st=Math.hypot(re,Ct);st>Te&&(re*=Te/st,Ct*=Te/st),d.vel.x=re,d.vel.z=Ct,It?(d.fly=!0,d.vel.y=$t((X.y-d.p.y)*8+et.y/U,-18,18)):(d.fly=!1,$.vel.y*it>3&&ut>3?(d.floor=!1,d.vel.y=$.vel.y,d.squish=-.19):St&&d.floor&&(X.y-d.p.y)*it>.32&&ne<.8&&K(d,8)),is(d,Math.hypot(re,Ct)>.4?d.vel:$.p.clone().sub(d.p))}let J=22;function lt(d,U,q,$,it,Q=!1){P(U,it,q,Q),a.tick(q,q?.paused?0:d),c.update(d,q),l.update(d,U,q),U>J&&(N(),J=U+36+Ee()*24);for(let ot of e)if(!ot.distant){if(ot.delay-=d*$,ot.cool-=d,ot.springTime-=d,ot.cast=Math.max(0,ot.cast-d),ot.mode==="idle")Lt(ot,d*$);else if(ot.mode==="pair"||ot.mode==="base")pt(ot,U,d);else if(ot.mode==="wave"){let ut=$t(ot.delay/2.6,0,1);ot.p.y=ot.rest.y+Math.abs(Math.sin(ut*ni*3))*.86*ot.sign,ot.delay<=0&&(ot.mode="idle",ot.squish=.39,ot.task="\u6B47\u811A",ot.delay=.45)}else ot.mode==="follow"?(L(ot,d,U),ot.mode==="follow"&&Pt(ot,d)):(ot.mode==="player"||ot.mode==="air")&&Pt(ot,d);dt(ot),Yw(ot,U,d,ot===q)}for(let ot of e)ot.host&&ng(ot,e,d);o.update(q,d),h.update(q,U,d),H(d)}return{seal:a,wind:c,water:l,metal:h,highlight:o.highlight,blobs:e,towns:r,get total(){return f+r.reduce((d,U)=>d+U.group.count,0)},get family(){return f},items:s,effects:i,outing:N,dispose:k,syncEyes:p,visit:C,update:lt,population:w,stop:bi,release:I,split:G,jump:K,cast:tt,call:z,toy:O,burst:T,adopt:nt}}function yg(n,t,e,i,s,r,o=!1){let a=new WebSocket(location.origin.replace(/^http/,"ws")+"/room/"+t),l=new Map,c=[],h=!1;return a.onopen=()=>a.send(JSON.stringify({id:n,create:e,explore:o})),a.onclose=()=>{h||r("\u623F\u95F4\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165")},a.onmessage=async f=>{if(h)return;let u=JSON.parse(f.data);if(u.error)return r(u.error);try{if(u.ids){c=u.ids,o=!!u.explore;for(let[p,x]of l)c.includes(p)||(l.delete(p),x.pc.close());for(let p of c)if(p!==n&&!l.has(p)){let x=new RTCPeerConnection({iceServers:location.hostname==="127.0.0.1"?[]:[{urls:"stun:stun.cloudflare.com:3478"}]}),y=S=>{a.readyState===1&&a.send(JSON.stringify({to:p,signal:S}))},g={pc:x,send:y,queue:[]};l.set(p,g),x.onicecandidate=S=>{S.candidate&&y({ice:S.candidate})};let m=S=>{g.ch=S,S.onopen=()=>!h&&i(c,o),S.onmessage=_=>{try{s(p,JSON.parse(_.data))}catch(b){console.warn(b)}},S.onclose=()=>!h&&i(c,o)};x.ondatachannel=S=>m(S.channel),c.indexOf(n)<c.indexOf(p)&&(m(x.createDataChannel("ink")),x.createOffer().then(S=>x.setLocalDescription(S)).then(()=>y({desc:x.localDescription})).catch(console.warn))}!h&&i(c,o)}else{let p=l.get(u.from);if(!p)return;let{pc:x}=p,{ice:y,desc:g}=u.signal;if(y&&(x.remoteDescription?await x.addIceCandidate(y):p.queue.push(y)),g){await x.setRemoteDescription(g);for(let m of p.queue.splice(0))await x.addIceCandidate(m);g.type==="offer"&&(await x.setLocalDescription(await x.createAnswer()),p.send({desc:x.localDescription}))}}}catch(p){console.warn(p),r("\u65E0\u6CD5\u76F4\u8FDE\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u66F4\u6362\u4E3B\u673A")}},{send(f,u){let p=JSON.stringify(f);for(let[x,{ch:y}]of l)(!u||x===u)&&y?.readyState==="open"&&y.bufferedAmount<12e4&&y.send(p)},ready:f=>f===n||l.get(f)?.ch?.readyState==="open",close(){h=!0,a.close();for(let f of l.values())f.pc.close()}}}var Xo=new Map,rr=[],Es=0;function qo(n,t,e){if(!Xo.has(n)){let s=t();e.scene.add(s),Xo.set(n,s)}let i=Xo.get(n);return i.visible=!0,i.userData.used=!0,i}var ss=(n,t)=>new ae({color:n,opacity:t,transparent:!0,depthWrite:!1,side:De});function Ts(n,t,e,i,s,r=1.5){let o=qo(t,()=>{let a=new Qt,l=new Zt(new Oi(1,.025,6,64),ss(s,.95));l.rotation.x=Math.PI/2,a.add(l);let c=new Zt(new _s(1,1,1,48,1,r!==12),ss(s,r===12?.12:.052));if(a.add(c),t.startsWith("gate")||r===12)for(let h=0;h<8;h++){let f=Math.PI*h/4;for(let u=0;u<3;u++){let p=.6+u*.085,x=new Zt(new Bn(.26,.02,.025),ss(s,.84));x.rotation.y=f,x.position.set(Math.sin(f)*p,-.48,Math.cos(f)*p),a.add(x)}}return a},n);return o.position.copy(e),o.position.y+=.15+(r===12?0:r/2),o.scale.set(i,r,i),o.children[0].position.y=r===12?0:-.5,o.children.forEach(a=>a.material.color.set(s)),o.rotation.y=Es*.18,o}function jw(n,t,e){let i=qo("guide"+t.id,()=>{let o=new Qt;for(let[a,l]of[[.045,.94],[.16,.22]])o.add(new Zt(new _s(a,a,1,10,1,!0),ss("#ffe185",l)));return o},n),s=new ct(e.x,e.y+5.8,e.z),r=new ct(t.x,t.y+1.1,t.z);i.position.copy(s).lerp(r,.5),i.scale.y=s.distanceTo(r),i.quaternion.setFromUnitVectors(new ct(0,1,0),r.sub(s).normalize())}function vg(){for(let[n,t]of Xo)t.userData.used||(t.removeFromParent(),t.userData.clone||t.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),Xo.delete(n))}function kd(n,t,e,i,s){for(let u of Xo.values())u.userData.used=!1;if(!t){vg(),rr.length=0,document.getElementById("inkLabels")?.replaceChildren();return}t.pause||(Es+=s);let r=[];function o(u,p,x){let y=new ct(u.x,u.y+1.6,u.z).project(n.camera);y.z>1||y.z<0||Math.abs(y.x)>1||Math.abs(y.y)>1||r.push([p,(y.x+1)*50,(1-y.y)*50,x])}for(let u of t.loot){let p=Vo[u.type],x=e.h===p.hunterOwned,y=qo("loot"+u.uid,()=>{let m=new Qt,S=new Zt(new $n(.68),ss(p.color,.97)),_=new Zt(new Oi(.94,.046,6,36),ss(p.color,.86));_.rotation.x=.6,m.add(S,_);let b=new Zt(new Oi(1.38,.04,6,36),ss(p.color,.9));return b.rotation.x=Math.PI/2,m.add(b),m},n);y.position.copy(u),y.rotation.y=Es*1.8,y.children[0].position.y=y.children[1].position.y=1.2+.23*Math.sin(Es*3),y.children[2].position.y=.12,y.children[2].material.color.set(x?"#52e5bb":"#ff7465");let g=Ft(e,u);if(g<42){let m=(x?"\u5DF1\u65B9 \xB7 ":"\u654C\u65B9 \xB7 ")+p.name,S=x?t.pulse?"\u51B7\u5374 "+t.pulse.toFixed(1)+" \u79D2":"\u4F7F\u7528 \xB7 "+p.hint:"\u78B0\u89E6\u6467\u6BC1";o({...u,y:u.y+1.1},g<15?m+" \xB7 "+S:m,x?"#a6ffdf":"#ffad9f")}}for(let u of Gi)Ur(t,u)&&Ts(n,"gate"+u.id,u,5,"#eda949",.45);for(let u of t.jobs)(!e.h||u.special)&&Ts(n,"job"+u.uid,u,4,"#2be1ca",4);if(!e.h||t.lead!=="\u9003\u8DD1\u65B9"||t.t>=5)for(let u of t.doors)Ts(n,"exit"+u.id,u,t.radius,"#ffd165",12);for(let[u,p]of t.marks.entries())p.h===e.h&&Ts(n,"mark"+u,p,1,"#ff8256",10);for(let u of t.ps){if(u.out)continue;e!==u&&(e.h===u.h||e.h&&u.reveal)&&o(u,u.name+" \xB7 "+Math.round(Ft(u,e))+"m",u.h===e.h?"#fff7c9":"#ff9588"),u.jump&&u.jump.time>0&&o(u.jump.to,"\u4F20\u9001\u5C06\u81F3","#ffe290"),u.aim&&u.h!==e.h&&o(u.aim,"\u77AC\u79FB\u843D\u70B9","#ffc98f");let p=Lc[u.g],x=n.flock.blobs.find(y=>y.d.gift===je[u.g]&&!y.pet);if(x&&e!==u){let y=qo("p"+u.id+"-"+u.g,()=>Jw(x),n);(!y.userData.init||Ft(u,y.position)>6)&&(y.position.copy(u),y.userData.init=!0),y.position.lerp(u,1-Math.exp(-s*22)),y.rotation.y=Math.atan2(u.dir.x,u.dir.z),y.visible=e!==u||!n.eye}if(nr(u)){let y=t.doors.find(g=>g.id===u.exitDoor);y&&jw(n,u,y)}if(u.exitDoor&&e.h===u.h){let y=Ts(n,"timer"+u.id,u,.8,"#ffeab7",.08),g=nr(u)?(u.exit-bs)/ud:u.exit/bs;y.children[0].geometry.setDrawRange(0,Math.ceil(384*g)*6)}if(u.seal&&Ts(n,"seal"+u.id,u,1.25,"#452649",2.4),u.jump)for(let y of[u.jump.to,u.jump.from])Ts(n,"cast"+u.id+y.id,y,5,"#ffde9a",6);if(u.aim&&e.h!==u.h&&Ts(n,"aim"+u.id,u.aim,2,p,3),u.frozen&&Ts(n,"ice"+u.id,u,1,"#88deff",2.1),u.h&&Ft(u,e)<65){let y=qo("sphere"+u.id,()=>{let g=new Qt,m=new Zt(new en(1,36,20),ss("#bd4534",.055));g.add(m);for(let S of[0,Math.PI/2]){let _=new Zt(new Oi(1,.005,5,84),ss("#c34332",.7));_.rotation.x=S,g.add(_)}return g},n);y.visible=Bo(u),y.position.copy(u),y.position.y+=.42,y.scale.setScalar(Fo(u)),y.rotation.y=Es*.38}!t.pause&&!u.immune&&t.effect!=="\u4E07\u58A8\u5F52\u5BC2"&&(!rr.length||!rr.some(y=>y.id===u.id&&Es-y.t<.13))&&rr.push({id:u.id,x:u.x,y:u.y+.23,z:u.z,color:p,t:Es,life:u.power?8:u.fast?6:u.still?5:4,w:u.power?1:u.fast?.6:Math.min(1,.18+(u.still||0)/32)})}for(;rr.length>1100;)rr.shift();let a=qo("dots",()=>{let u=new Ue(new en(1,6,4),ss("#ffffff",.42),1100);return u.frustumCulled=!1,u},n),l=0,c=new _e,h=new Wt;for(let u of rr){let p=1-(Es-u.t)/u.life;if(p<=0)continue;let x=u.w*p*(1-Math.min(.4,Ft(e,u)/500))*(t.effect==="\u58A8\u6F6E\u6D8C\u52A8"?1.8:1);a.setMatrixAt(l,c.makeScale(x,x*.68,x).setPosition(u.x,u.y,u.z)),a.setColorAt(l++,h.set(u.color))}a.count=t.effect==="\u4E07\u58A8\u5F52\u5BC2"?0:l,a.instanceMatrix.needsUpdate=!0,l&&(a.instanceColor.needsUpdate=!0),vg();let f=document.getElementById("inkLabels");if(f){for(;f.childElementCount>r.length;)f.lastChild.remove();r.forEach(([u,p,x,y],g)=>{let m=f.children[g]||f.appendChild(document.createElement("span"));m.textContent=u,Object.assign(m.style,{left:p+"%",top:x+"%",color:y})})}i&&Ud(i,t,e,!0)}var Wo;function Zw(n,t,e){if(!Wo){Wo=document.createElement("canvas"),Wo.width=_n-1,Wo.height=Bi-1;let i=Wo.getContext("2d");for(let s=0;s<Bi-1;s++)for(let r=0;r<_n-1;r++){let o=Be(He*r-we,He*s-Se);i.fillStyle=o<Nt?"#7dbdc4":o<Nt+2?"#f0dfac":o<0?"#a6cda4":o<14?"#779f80":"#eee7d5",i.fillRect(r,s,1,1)}}n.globalAlpha=.58,n.drawImage(Wo,t({x:-we}),e({z:-Se}),t({x:we})-t({x:-we}),e({z:Se})-e({z:-Se})),n.globalAlpha=1}function Ud(n,t,e,i){let s=n.getContext("2d");s.clearRect(0,0,n.width,n.height);let r=l=>i?180+(l.x-e.x)*2:450+l.x*420/we,o=l=>i?180+(l.z-e.z)*2:340+l.z*320/Se;Zw(s,r,o);let a=(l,c,h="",f=6)=>{s.fillStyle=c,s.beginPath(),s.arc(r(l),o(l),f,0,Math.PI*2),s.fill(),s.font="15px serif",i||s.fillText(h,r(l)+7,o(l)-6)};s.beginPath(),s.strokeStyle="#688f8344";for(let l of Object.values(jt))for(let c of l.links)s.moveTo(r(l.p),o(l.p)),s.lineTo(r(c.p),o(c.p));s.stroke();for(let l of Mi)a(l,"#647d72",i?"":l.name,4);for(let l of rr)if(t.effect!=="\u4E07\u58A8\u5F52\u5BC2"&&Es-l.t<l.life){let c=Ft(l,e)>150,h=Ft(l,e)>50;a(c?{x:Math.round(l.x/60)*60,z:Math.round(l.z/60)*60}:l,l.color+(c?"04":h?"12":"70"),"",c?30:h?10:2)}for(let l of Gi)Ur(t,l)&&a(l,"#af5728","\u9635",9);for(let l of t.jobs)if(!e.h||l.special||t.t-l.born>=10){let c=e.h&&!l.special;a(c?{x:Math.round(l.x/50)*50,z:Math.round(l.z/50)*50}:l,c?"#00736344":"#007363",c?"\u4EFB\u52A1\u533A":l.title,c?32:9)}if(!e.h||t.lead!=="\u9003\u8DD1\u65B9"||t.t>=5)for(let l of t.doors)a(l,"#bf780f","\u64A4\u79BB",13);for(let l of t.loot){let c=Vo[l.type],h=e.h===c.hunterOwned;a(l,h?"#056952":"#a93325","",i?15:11),a(l,c.color,"",i?11:7),s.fillStyle="#152c2b",s.font=i?"bold 18px sans-serif":"bold 12px sans-serif",s.fillText(h?c.symbol:"\u6BC1",r(l)-(i?9:6),o(l)+(i?6:4))}if(i){s.lineWidth=2,s.strokeStyle="#36595688";for(let l of[80,148])s.beginPath(),s.arc(180,180,l,0,Math.PI*2),s.stroke();s.font="bold 23px serif",s.fillStyle="#163f39",s.fillText("\u5317",169,27),s.save(),s.translate(180,180),s.rotate(Math.atan2(e.dir.x,-e.dir.z)),s.beginPath(),s.moveTo(0,-30),s.lineTo(10,9),s.lineTo(0,3),s.lineTo(-10,9),s.closePath(),s.fillStyle="#104f83",s.strokeStyle="#ffffff",s.fill(),s.stroke(),s.restore()}else a(e,"#285d9e",e.name,8);for(let l of t.ps){if(l.out||l===e)continue;let c=!e.h&&l.h,h=e.h&&!l.h&&l.reveal;if(l.h===e.h||h||c&&i){let f=c?"#c53825":h?"#d77806":"#076755";if(!i)a(l,f,l.name,7);else{let u=r(l)-180,p=o(l)-180,x=Math.hypot(u,p);s.save(),s.translate(180,180),s.rotate(Math.atan2(u,-p)),s.translate(0,-Math.min(x,158)),s.fillStyle=f,s.strokeStyle="#fff9ed",s.lineWidth=3,s.beginPath(),x>158?(s.moveTo(0,-15),s.lineTo(13,10),s.lineTo(-13,10),s.closePath()):s.arc(0,0,c?12:9,0,Math.PI*2),s.fill(),s.stroke(),s.restore()}}l.h!==e.h&&l.aim&&a(l.aim,"#bd2e24","\u77AC\u79FB")}for(let l of t.marks)l.h===e.h&&a(l,"#782078",l.label)}function Jw(n){let t=Kw(n.body);t.userData.clone=!0,t.rotation.set(0,0,0),t.scale.setScalar(1);for(let e of n.eyes){let i=t.children[n.body.children.indexOf(e)];i.scale.y=1;for(let s of i.children)s.visible=!0}return t}function Kw(n){let t=[];n.traverse(e=>{t.push([e,e.userData]),e.userData={}});try{return n.clone()}finally{for(let[e,i]of t)e.userData=i}}var wn=n=>document.getElementById(n),pn=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Gt=(n,t,e=!1)=>`<button data-do="${n}" class="${e?"chosen":""}">${t}</button>`,$o=(n,t)=>n.map(e=>`<option ${e===t?"selected":""}>${pn(e)}</option>`).join(""),_g=n=>Math.floor(Math.ceil(n)/60)+":"+String(Math.ceil(n)%60).padStart(2,"0"),Wa=n=>n.h?"\u6293\u6355\u8005":"\u9003\u8DD1\u8005",Yo=n=>({x:n.x,y:n.y,z:n.z}),Mg={fps:60,q:"auto",safe:!0,volume:!0,bindings:{},hud:{}};function wg(n){let t={...Mg,...JSON.parse(localStorage.inkOptions||"{}")},e=()=>localStorage.inkOptions=JSON.stringify(t);Object.hasOwn(t.bindings,"v")&&(delete t.bindings.v,e()),document.body.insertAdjacentHTML("beforeend",'<div id="inkGame"><div id="inkLabels"></div><div id="board"></div><div id="screen"></div><div id="inkNotice"></div><canvas id="inkRadar" width="360" height="360" hidden></canvas></div>');let i=wn("inkGame"),s=wn("screen"),r=wn("board"),o=null,a="\u65C5\u4EBA",l=[a],c=a,h=a,f="",u="",p=null,x=1,y=!1,g={},m={},S=0,_="",b="",v=!0,M=!1,A=!1,D=0,w="",E={},P=!1,T=0,k=-1,I=-1,G,K=0,V=0,j=0,tt=0,z=0,C="",N=!1,O=()=>o?.ps.find(Y=>Y.id===a);function H(){let Y=O(),F=o?.ps.filter(xt=>!xt.out&&(!Y||Y.h===xt.h))||[];return Y&&!Y.out?Y:F[D%F.length]}let Z=()=>o&&Hi(o)&&O()&&Vi(O())&&!O().frozen&&!o.pause&&!z;function pt(Y){wn("inkNotice").textContent=Y,clearTimeout(G),G=setTimeout(()=>wn("inkNotice").textContent="",2700)}let Mt=Y=>E[Y.key.toLowerCase()]||(t.bindings[Y.key.toLowerCase()]?"unbound":Y.key.toLowerCase());function Lt(){E={};for(let[Y,F]of Object.entries(t.bindings))E[F]=Y}Lt();let _t=n.gameBridge({hz:()=>!o||o.phase==="\u7ED3\u7B97"?30:t.fps,pin:Y=>{let F=H();F&&(Y.p.copy(F),Y.vel.set(0,0,0))},frozen:()=>!Z()||!!_,key:Y=>({z:"v",x:"c",c:"x",b:"g"})[Mt(Y)]||Mt(Y),competitive:()=>!!o&&!Gn(o),blink:()=>{T++,K=-1/0},blockPointer(Y){return!o||!Z()||_||P?!0:(Y.button===0&&R("skill"),!1)},before(Y){let F=H();if(!F||((!_t.actor||F.g!==I||C!==F.id)&&(_t.select(je[F.g],F),I=F.g,k=F.warp,C=F.id),!_t.actor))return;F.warp!==k&&(_t.warp(F),k=F.warp);let xt=_t.actor;xt.pursuing=!!F.pursuing,xt.bonus=F.bonus,xt.paused=!!o.pause,xt.free=F.free,Z()||xt.p.copy(F),F.free&&(xt.cool=0),(F.frozen||F.seal)&&!N&&(_t.stop(),_t.flock.metal.reset(),N=!0),!F.frozen&&!F.seal&&(N=!1)},draw(Y){V++;let F=H();if(!(!o||!F||!_t.actor)){if(o.phase==="\u5012\u6570"&&(_t.view.dist=5.6+o.left*8),Z()||_t.actor.p.copy(F),F===O()&&Z()&&!_&&F.warp===k){let xt=_t.actor,Dt=_t.camera.getWorldDirection(new ct),kt={...Yo(xt.p),blinkSerial:T,dir:Yo(Dt),fly:!!xt.fly,lotus:!!xt.waterJumps,dashing:!!(xt.launch||_t.flock.metal.moving),windRush:!!xt.windRush,attached:_t.attached,shade:!!xt.shading,aim:_t.target?Yo(_t.target):null,fast:!!(xt.flowing||_t.flock.metal.moving||xt.crossing||_t.keys.has("shift")),warp:k};h===a?Vt(F,kt):performance.now()-K>42&&(p?.send({move:kt},h),K=performance.now())}Pt(o,F),kd(_t,o,F,v?wn("inkRadar"):null,Y)}}}),Pt=Sm(_t,pt);_t.home(),_t.quality(t.q);function Vt(Y,F){!Y||!Vi(Y)||Y.frozen||o.pause||!Hi(o)||F.warp!==Y.warp||![F.x,F.y,F.z,F.dir?.x,F.dir?.y,F.dir?.z].every(Number.isFinite)||Math.abs(F.x)>we||Math.abs(F.z)>Se||Math.abs(F.y)>500||(Number.isSafeInteger(F.blinkSerial)&&Y.blinkSerial!==F.blinkSerial&&((Y.blinkSerial!==void 0||F.blinkSerial>0)&&kc(o,Y,"blink"),Y.blinkSerial=F.blinkSerial),Object.assign(Y,Yo(F),{dir:Yo(F.dir),fly:!!F.fly,lotus:!!F.lotus,dashing:!!F.dashing,windRush:!!F.windRush,attached:!!F.attached,shade:!!F.shade,aim:F.aim&&Yo(F.aim),fast:!!F.fast}))}function dt(Y,F="paper"){s.innerHTML=Y?`<section class="${F}">${Y}</section>`:"",s.className=Y?"shown":"",Y&&_t.unlock()}function de(){_t.home(),document.body.classList.remove("inkLive"),r.innerHTML="",wn("inkRadar").hidden=!0,dt(`<i class="stamp">\u904A</i><small>\u5C71 \u6D77 \u540C \u904A\u3000\xB7\u3000\u58F9</small><h1>\u5FBD\u58A8\u8BA1\u5212</h1><p>\u4E00\u58A8\u5165\u5C71\u6CB3\u3000\u4E0E\u53CB\u9010\u4E91\u95F4</p>
  ${Gt("solo","\u5355\u4EBA\u6E38\u73A9")+Gt("create","\u521B\u5EFA\u623F\u95F4")+Gt("join","\u52A0\u5165\u623F\u95F4")+Gt("settings","\u6E38\u620F\u8BBE\u7F6E")+Gt("guide","\u64CD\u4F5C\u6307\u5357")}
  ${Gt("explore","\u8054\u673A\u81EA\u7531\u63A2\u7D22")}`,"scroll")}function zt(){let Y=new URLSearchParams(location.search).get("room")||"",F=location.protocol==="file:";dt(`<small>\u5C71 \u6D77 \u540C \u904A\u3000/\u30001\uFF5E9 \u4EBA</small><h2>\u8054\u673A\u81EA\u7531\u63A2\u7D22</h2>
   <p>\u5728\u6795\u6CB3\u9547\u76F8\u4F1A\uFF0C\u968F\u65F6\u6362\u5929\u8D4B\u3001\u4F20\u9001\u5230\u670B\u53CB\u8EAB\u8FB9\u3002\u6CA1\u6709\u6293\u6355\u548C\u5012\u8BA1\u65F6\uFF0C\u9014\u4E2D\u4E5F\u80FD\u52A0\u5165\u3002</p>
   ${F?'<p>\u8054\u673A\u9700\u8981\u623F\u95F4\u670D\u52A1\u3002\u8BF7\u6253\u5F00\u5171\u540C\u7684\u6E38\u620F\u7F51\u5740\uFF0C\u6216\u5728\u6E38\u620F\u7248\u76EE\u5F55\u8FD0\u884C <code>npm start</code> \u540E\u8FDB\u5165\u672C\u673A\u5927\u5385\u3002</p><a href="http://127.0.0.1:18475/?explore=1">\u6253\u5F00\u672C\u673A\u63A2\u7D22\u5927\u5385 \u2197</a>':`<label>\u6635\u79F0 <input id="nick" maxlength="12" value="${pn(localStorage.inkNick||"")}" placeholder="\u7ED9\u81EA\u5DF1\u53D6\u4E2A\u540D\u5B57"></label>
   <label>\u623F\u95F4\u53F7 <input id="roomNumber" maxlength="6" inputmode="numeric" value="${pn(Y)}" placeholder="\u52A0\u5165\u65F6\u586B\u516D\u4F4D\u6570\u5B57"></label>
   <footer>${Gt("tourCreate","\u521B\u5EFA\u63A2\u7D22\u623F\u95F4",!Y)+Gt("tourJoin","\u52A0\u5165\u63A2\u7D22\u623F\u95F4",!!Y)}</footer>`}
   <footer>${Gt("original","\u5355\u4EBA\u81EA\u7531\u63A2\u7D22")+Gt("back","\u8FD4\u56DE\u9996\u9875")}</footer>`)}function X(Y){dt(`<small>\u5FBD\u58A8\u8BA1\u5212\u3000/\u3000\u8054\u673A</small><h2>${Y==="create"?"\u521B\u5EFA":"\u52A0\u5165"}\u623F\u95F4</h2>
  <label>\u6635\u79F0 <input id="nick" maxlength="12" value="${pn(localStorage.inkNick||"")}"></label>
  ${Y==="join"?'<label>\u623F\u95F4\u53F7 <input id="roomNumber" maxlength="6" value="'+pn(new URLSearchParams(location.search).get("room")||"")+'"></label>':""}
  <p>\u4EC5\u4E0E\u719F\u4EBA\u5206\u4EAB \xB7 \u540C\u540D\u53EF\u6062\u590D\u79BB\u7EBF\u5E2D\u4F4D</p>${Gt("go"+Y,"\u8FDB\u5165\u5927\u5385",!0)+Gt("back","\u8FD4\u56DE")}`)}function et(){if(o)return;let Y=a===c;dt(`<small>\u7B49 \u5F85 \u5927 \u5385\u3000/\u3000${u?"\u623F\u95F4 "+u:"\u672C\u5730\u79BB\u7EBF"}</small><h2>\u5C71\u6CB3\u76F8\u4F1A</h2>
   ${l.map(F=>`<div class="seat"><b>${pn(F)}</b> ${F===c?"\u623F\u4E3B ":""}${h===F?"\u4E3B\u673A ":""}${F===f?"\u5907\u7528 ":""}${F!==a&&!p?.ready(F)?"\u8FDE\u63A5\u4E2D":m[F]?"\u5DF2\u51C6\u5907":"\u5F85\u51C6\u5907"} <span>${g[F]?"\u6293\u6355":"\u9003\u8DD1"}</span></div>`).join("")}
   ${Y?`<label>AI \u6293\u6355\u8005 <select id="bots">${$o(u?[0,1,2,3]:[1,2,3],x)}</select></label><label>\u96BE\u5EA6 <select id="level">${$o(["\u6B63\u5E38","\u56F0\u96BE"],y?"\u56F0\u96BE":"\u6B63\u5E38")}</select></label>
   ${u?'<label>\u6E38\u620F\u4E3B\u673A <select id="machine">'+$o(l,h)+'</select></label><label>\u5907\u7528\u4E3B\u673A <select id="spare">'+$o(["\u65E0",...l.filter(F=>F!==h)],f||"\u65E0")+"</select></label>":""}`:""}
   <footer>${u?Gt("invite","\u590D\u5236\u9080\u8BF7")+Gt("role","\u5207\u6362\u9635\u8425")+Gt("prepare",m[a]?"\u53D6\u6D88\u51C6\u5907":"\u51C6\u5907"):""}${Y?Gt("start","\u8FDB\u5165\u7EC3\u4E60",!0):""}${Gt("quit","\u79BB\u5F00")}</footer>`)}function ht(){p?.send({lobby:{host:h,backup:f,ai:x,hard:y,roles:g,ready:m}})}function nt(){o=Vm(l.map(Y=>({name:Y,id:Y,h:!!g[Y]})),x,y),T=0,k=I=-1,_="",b="",C="",At()}function R(Y,F){o&&(h===a?kc(o,O(),Y,F):p?.send({cmd:Y,arg:F},h))}function L(Y){if(Y==="start"&&nt(),Y==="pause"&&o&&(o.pause=o.pause?0:o.bank),Y==="end"){if(o&&o.phase!=="\u7ED3\u7B97"&&(o.phase==="\u64A4\u79BB"||o.phase==="\u5E38\u89C4"&&o.t>=180)){o.phase="\u7ED3\u7B97",o.win="\u63D0\u524D\u7ED3\u675F",o.abort=!0,_="";return}o=null,p?.send({end:!0}),J()}}function J(){o=null,m={},_="",b="",k=I=-1,C="",_t.stop(),Pt(null),kd(_t,null),de(),et()}function lt(Y,F=!1){if(location.protocol==="file:")return pt("\u8054\u673A\u9700\u542F\u52A8 npm start \u6216\u6253\u5F00\u5DF2\u90E8\u7F72\u7684\u6E38\u620F\u7F51\u5740");if(a=wn("nick").value.trim(),u=Y?String(Math.floor(1e5+Math.random()*9e5)):wn("roomNumber").value.trim(),a in Object.prototype||!/^[\p{L}\p{N}_-]{1,12}$/u.test(a)||!/^\d{6}$/.test(u))return pt("\u8BF7\u586B\u5199\u6635\u79F0\u548C\u516D\u4F4D\u623F\u95F4\u53F7");localStorage.inkNick=a,h=c=a,l=[a],p?.close(),p=yg(a,u,Y,(xt,Dt)=>{let kt=h;if(l=xt,c=l[0],Dt){h=c,h===a?(o=Nm(l,o),At()):o||dt(`<h2>\u6B63\u5728\u524D\u5F80\u6795\u6CB3\u9547</h2><p>\u63A2\u7D22\u623F\u95F4 ${u} \xB7 \u6B63\u5728\u8FDE\u63A5 ${pn(h)}</p>${Gt("quit","\u9000\u51FA\u623F\u95F4")}`);return}l.includes(h)||(h=f&&l.includes(f)?f:c,o&&kt!==h&&!z&&(z=Date.now()+15e3,pt("\u4E3B\u673A\u79BB\u7EBF\uFF0C\u7B49\u5F85 15 \u79D2\u540E\u63A5\u7BA1"))),h===f&&(f=""),a===c&&ht(),o||et()},(xt,Dt)=>{if(xt===c&&Dt.lobby&&({host:h,backup:f,ai:x,hard:y,roles:g,ready:m}=Dt.lobby,o||et()),xt===h&&Dt.state&&(o=Dt.state,z=0,At()),xt===h&&Dt.end&&J(),a===c&&["role","prepare"].includes(Dt.action)&&!o&&(Dt.action==="role"?g[xt]=!g[xt]:m[xt]=!m[xt],ht(),et()),a!==h||(xt===c&&Dt.admin&&!Gn(o)&&L(Dt.admin),!o))return;let kt=o.ps.find(Ht=>Ht.id===xt&&!Ht.ai);kt&&Dt.move&&Vt(kt,Dt.move),kt&&Dt.cmd&&kc(o,kt,Dt.cmd,Dt.arg)},pt,F)}function d(){_="settings";let Y={w:"\u524D\u8FDB",a:"\u5DE6\u8F6C",s:"\u540E\u9000",d:"\u53F3\u8F6C",q:"\u5929\u8D4B",r:"\u526F\u6280\u80FD",f:"\u8D77\u964D",b:"\u9644\u5F71\u6280\u80FD",e:"\u4EA4\u4E92",g:"\u6807\u8BB0",z:"\u89C6\u89D2",x:"\u4FEF\u77B0",c:"\u4E0B\u6F5C",m:"\u5730\u56FE",n:"\u5BFC\u822A",t:"\u8BF4\u660E"," ":"\u8DF3\u8DC3",shift:"\u52A0\u901F"};dt(`<h2>\u6E38\u620F\u8BBE\u7F6E</h2><label>\u753B\u8D28 <select id="q">${$o(["\u6781\u7B80","\u6D41\u7545","\u5747\u8861","\u7CBE\u7F8E"],t.q==="low"?"\u6D41\u7545":t.q==="high"?"\u7CBE\u7F8E":"\u5747\u8861")}</select></label>
   <label>\u5E27\u7387 <select id="fps">${$o([30,45,60,90,120,240],t.fps)}</select></label>
   ${Gt("safe",t.safe?"\u6027\u80FD\u4FDD\u62A4 \xB7 \u5F00":"\u6027\u80FD\u4FDD\u62A4 \xB7 \u5173")+Gt("sound",t.volume?"\u58F0\u97F3 \xB7 \u5F00":"\u58F0\u97F3 \xB7 \u5173")}
   <p>\u70B9\u51FB\u64CD\u4F5C\u540E\u6309\u65B0\u952E\uFF0C\u91CD\u590D\u952E\u4F4D\u4F1A\u63D0\u793A\u51B2\u7A81\u3002</p>
   <div class="keyGrid">${Object.entries(Y).map(([F,xt])=>Gt("bind:"+F,xt+" "+(t.bindings[F]||F).toUpperCase(),w===F)).join("")}</div>
   <footer>${Gt("reset","\u91CD\u7F6E")+Gt("back","\u5B8C\u6210",!0)}</footer>`)}function U(){_="guide";let Y=`\u666E\u901A\u79FB\u52A8\u6BCF\u79D2 ${6} \u7C73\uFF0C\u6309\u4F4F Shift \u52A0\u901F\u81F3\u6BCF\u79D2 ${16} \u7C73\uFF0C\u5FA1\u98CE\u9AD8\u901F\u98DE\u884C\u6BCF\u79D2 24 \u7C73\uFF0C\u8E0F\u91D1\u548C\u8E0F\u83B2\u6BCF\u79D2 22 \u7C73\uFF0C\u75BE\u5F71\u6BCF\u79D2 28 \u7C73`;if(Gn(o))return dt(`<h2>\u540C\u6E38\u6307\u5357</h2><p>W \u524D\u8FDB\uFF0CA / D \u8F6C\u5411\uFF0CS \u6389\u5934\uFF0C\u7A7A\u683C\u4E0A\u5347\uFF0CC \u4E0B\u964D\u6216\u4E0B\u6F5C\u3002${Y}\u3002Z \u5207\u6362\u89C6\u89D2\uFF0CX \u4FEF\u77B0\uFF0CAlt \u91CA\u653E\u9F20\u6807\u3002</p>
  <p>\u6309 M \u6253\u5F00\u5C71\u6D77\u56FE\uFF0C\u70B9\u51FB\u5730\u70B9\u76F4\u63A5\u524D\u5F80\u3002\u70B9\u540C\u4F34\u65C1\u7684\u300C\u4F1A\u5408\u300D\u53EF\u4F20\u9001\u5230\u5BF9\u65B9\u8EAB\u8FB9\u3002\u6309 G \u62A5\u70B9\uFF0C\u957F\u6309\u9009\u62E9\u6807\u8BB0\u3002N \u5207\u6362\u53F8\u5357\uFF0CEsc \u6253\u5F00\u83DC\u5355\u3002</p>
  ${je.map(F=>"<p><b>"+F+"</b>\u3000"+Ti[F]+"</p>").join("")}${Gt("back","\u8FD4\u56DE")}`);dt(`<h2>\u5C71\u6D77\u884C\u65C5\u6307\u5357</h2><p>W \u524D\u8FDB\uFF0CA / D \u8F6C\u5411\uFF0CS \u6389\u5934\uFF0CTab \u5207\u6362\u64CD\u63A7\u65B9\u5F0F\u3002\u7A7A\u683C\u4E0A\u5347\uFF0CC \u4E0B\u964D\u6216\u4E0B\u6F5C\u3002${Y}\u3002Z \u5207\u6362\u89C6\u89D2\uFF0CX \u4FEF\u77B0\u3002Alt \u91CA\u653E\u9F20\u6807\u3002</p>
 <p>\u9003\u8DD1\u8005\u9760\u8FD1\u9752\u8272\u4EFB\u52A1\u5149\u5708\uFF0C\u6309\u4F4F E\uFF0C\u7B26\u6587\u9898\u6309 1\uFF5E3\u3002\u505A\u4EFB\u52A1\u548C\u643A\u5B9D\u65F6\u90FD\u53EF\u4EE5\u4F7F\u7528\u5929\u8D4B\u3002\u7EA2\u8272\u7BAD\u5934\u6307\u5411\u6293\u6355\u8005\u3002\u6293\u6355\u8005\u81EA\u52A8\u6293\u53D6\u7403\u5185\u6700\u8FD1\u4E00\u4EBA\uFF0C\u5730\u9762\u534A\u5F84 ${ad} \u7C73\uFF0C\u817E\u7A7A\u540E ${ld} \u7C73\u3002\u6210\u529F\u540E\u51B7\u5374 5 \u79D2\u3002\u4E09\u6B21\u88AB\u6355\u5373\u6DD8\u6C70\u3002</p>
 <p>\u78B0\u5230\u5DF1\u65B9\u9053\u5177\u81EA\u52A8\u4F7F\u7528\uFF0C\u78B0\u5230\u654C\u65B9\u9053\u5177\u81EA\u52A8\u6467\u6BC1\u3002\u5730\u56FE\u4E0A\u300C\u6BC1\u300D\u4EE3\u8868\u654C\u65B9\u9053\u5177\u3002\u6293\u6355\u65B9\u7684\u91D1\u8272\u300C\u773C\u300D\u663E\u9732\u9003\u8DD1\u8005 6 \u79D2\uFF0C\u7D2B\u8272\u300C\u9003\u300D\u5B9A\u4F4F\u9003\u8DD1\u65B9 2 \u79D2\u3002\u9003\u8DD1\u65B9\u7684\u78A7\u8272\u300C\u730E\u300D\u5B9A\u4F4F\u6293\u6355\u65B9 2 \u79D2\u3002</p><p>M \u4E16\u754C\u56FE\uFF0CN \u5207\u6362\u5C0F\u5730\u56FE\u548C\u53F8\u5357\uFF0CG \u6807\u8BB0\uFF0CT \u6280\u80FD\u8BF4\u660E\uFF0CEsc \u83DC\u5355\u3002\u6293\u6355\u8005\u5728 30 / 20 / 10 \u7C73\u5185\u8FFD\u9010\u65E0\u906E\u6321\u3001\u65E0\u4FDD\u62A4\u7684\u76EE\u6807\u65F6\uFF0C\u6301\u7EED\u79FB\u52A8\u5206\u522B\u52A0\u901F 1 / 2 / 3 \u7C73\u6BCF\u79D2\u3002\u5316\u5F71\u4E0E\u5F39\u5C04\u6293\u6355\u534A\u5F84 3 \u7C73\uFF0C\u98CE\u51B2 4 \u7C73\uFF0C\u5FA1\u6C34\u6DF1\u6F5C 5 \u7C73\u3002\u6700\u7EC8\u9636\u6BB5\u5728\u91D1\u8272\u64A4\u79BB\u533A\u5F00\u542F\u7075\u95E8 3 \u79D2\uFF0C\u63D0\u524D\u79BB\u5F00\u4FDD\u7559 70% \u8FDB\u5EA6\u3002\u91D1\u5149\u63A5\u5F15\u540E\u53EF\u79BB\u5F00\uFF0C\u8EB2\u8FC7\u8FFD\u6355 2 \u79D2\u5373\u53EF\u64A4\u79BB\u3002</p>
 ${je.map(F=>"<p><b>"+F+"</b>\u3000"+Ti[F]+"</p>").join("")}${Gt("back","\u8FD4\u56DE")}`)}function q(){_=w="",o?(dt(""),b="",At()):de()}function $(){if(_="menu",_t.stop(),Gn(o))return dt(`<small>\u623F\u95F4 ${u} \xB7 ${o.ps.length} / 9 \u4EBA</small><h2>\u8054\u673A\u81EA\u7531\u63A2\u7D22</h2>
  ${Gt("back","\u7EE7\u7EED\u540C\u6E38",!0)+Gt("invite","\u590D\u5236\u9080\u8BF7")+Gt("settings","\u8BBE\u7F6E")+Gt("guide","\u6307\u5357")+Gt("quit","\u9000\u51FA\u623F\u95F4")}`);dt(`<h2>\u5BF9\u5C40\u83DC\u5355</h2>${Gt("back","\u7EE7\u7EED",!0)+Gt("settings","\u8BBE\u7F6E")+Gt("guide","\u6307\u5357")+Gt("layout","\u79FB\u52A8\u9762\u677F")+(c===a?Gt("pause",o.pause?"\u6062\u590D":"\u6682\u505C")+Gt("end","\u7ED3\u675F\u672C\u5C40"):"")+Gt("quit","\u9000\u51FA\u623F\u95F4")}`)}function it(Y){a===c&&(h===a?L(Y):p.send({admin:Y},h))}function Q(){_="map",_t.stop(),dt(`<h2>\u5C71\u6D77\u56FE\u3000<small>${Dr(o)?"\u70B9\u51FB\u5730\u70B9\u77AC\u79FB":"\u70B9\u51FB\u5730\u70B9\u6807\u8BB0 \xB7 \u7AD9\u5728\u9635\u5185\u53EF\u4F20\u9001"}</small></h2>
  <div class="worldMap"><canvas width="900" height="680" id="landMap"></canvas></div>
  ${Gi.map((Y,F)=>Ur(o,Y)?Gt("gate:"+F,Y.name):"").join("")}${Gt("back","\u8FD4\u56DE")}`,"paper atlasInk"),St()}function ot(Y){return o.jobs.filter(F=>!Y.h||F.special||o.t-F.born>=10).map(F=>Y.h&&!F.special?{...F,x:Math.round(F.x/50)*50,z:Math.round(F.z/50)*50,title:"\u4EFB\u52A1\u533A\u57DF"}:F)}function ut(Y){return Y.h&&o.lead==="\u9003\u8DD1\u65B9"&&o.t<5?[]:o.doors}function St(){let Y=wn("landMap"),F=H();!Y||!F||(Ud(Y,o,F,!1),Y.onclick=xt=>{let Dt={x:(xt.offsetX/Y.clientWidth*900-450)*we/420,z:(xt.offsetY/Y.clientHeight*680-340)*Se/320},kt=Mi.map((Ht,oe)=>({i:oe,d:Math.hypot(Dt.x-Ht.x,Dt.z-Ht.z)})).sort((Ht,oe)=>Ht.d-oe.d)[0].i;Dr(o)?R("jump",kt):R("mark",{spot:kt,kind:0}),q()})}function It(Y){let F=o.ps.filter(Dt=>Dt.id!==a),xt=o.marks.at(-1);return`<div id="bar" class="hudbox">\u81EA\u7531\u63A2\u7D22\u3000${u} \xB7 ${o.ps.length}/9\u3000${Gt("invite","\u590D\u5236\u9080\u8BF7")}</div>
   <div id="party" class="hudbox">${pn(Y.name)} \xB7 ${je[Y.g]}\u3000${Gt("menu","\u2630")}<br>
   ${Gt("map","M \u5C71\u6D77\u56FE")+Gt("nav",v?"N \u53F8\u5357":"N \u5C0F\u5730\u56FE")+Gt("town","\u56DE\u6751")}
   ${F.map(Dt=>`<div class="travelMate">${pn(Dt.name)} \xB7 ${je[Dt.g]}<br>${Math.round(Ft(Dt,Y))} \u7C73\u3000${Gt("visit:"+Dt.id,"\u4F1A\u5408")}</div>`).join("")}</div>
   <div id="callout">${xt?pn(xt.id)+" \xB7 "+pn(xt.label)+"\u3000"+Math.round(Ft(Y,xt))+" \u7C73":""}</div>
   <div id="actionsInk" class="hudbox">
   ${A?`<div class="tourTip">${Ti[je[Y.g]]}</div>`:""}
   ${je.map((Dt,kt)=>Gt("gift:"+kt,Dt,kt===Y.g)).join("")+Gt("help","T \u8BF4\u660E")}<br>
   Q \u5929\u8D4B\u3000E \u4EA4\u4E92\u3000G \u6807\u8BB0\u3000Esc \u83DC\u5355</div>`}function At(){if(!o)return;let Y=O(),F=H(),xt=o.phase+"-"+(Y?.out||"")+"-"+!!o.pause,Dt=b!==xt;if(Dt&&(b=xt,_="",_t.stop(),dt(""),r.innerHTML="",Dr(o)||Ir(),o.phase==="\u5E38\u89C4"&&(_t.view.dist=5.6)),_){_==="map"&&St();return}if(document.body.classList.toggle("inkLive",Hi(o)),wn("inkRadar").hidden=!v||!Hi(o),wn("sinan").style.visibility=v?"hidden":"",o.pause)Dt&&dt('<h2>\u5BF9\u5C40\u6682\u505C</h2><p id="time"></p>'+(c===a?Gt("pause","\u7EE7\u7EED\u6E38\u620F"):""),"paper");else if(o.phase==="\u7ED3\u7B97"){if(Dt){let kt=bm(o),Ht=kt.find(oe=>oe.id===a);dt(`<small>\u5C71 \u6CB3 \u5F55\u3000 /\u3000${o.red} \xB7 ${o.green}</small><h2>${o.win}${o.abort||o.win==="\u5E73\u5C40"?"":"\u80DC"}</h2>
    ${Ht?Tm(Ht):""}
    ${kt.map(oe=>`<div class="seat">${pn(oe.name)} ${oe.ai?"AI":""} \xB7 ${Wa(oe)} \xB7 ${je[oe.g]}\u3000${oe.style}\u578B ${oe.out||""}<span>${!o.abort&&kt.find(Ae=>Ae.h===oe.h)===oe?"MVP\u3000":""}${oe.total} \u5206 \xB7 ${oe.total>=85?"S":oe.total>=70?"A":oe.total>=55?"B":oe.total>=40?"C":"D"}</span></div>`).join("")}
    ${c===a?Gt("again","\u8FD4\u56DE\u5927\u5385",!0):"\u7B49\u5F85\u623F\u4E3B\u8FD4\u56DE\u5927\u5385"}${Gt("quit","\u9000\u51FA")}`)}}else if(o.phase==="\u8EAB\u4EFD"&&Dt)dt("<small>\u672C \u5C40 \u8EAB \u4EFD</small><h1>"+(Y?Wa(Y):"\u89C2\u6218")+"</h1><p>"+(Y?.h?"\u5FAA\u58A8\u8FFD\u8E2A\uFF0C\u5C01\u5370\u9003\u8DD1\u8005":"\u5171\u8D74\u5C71\u6CB3\uFF0C\u5B8C\u6210\u4EFB\u52A1\u5E76\u64A4\u79BB")+"</p>","reveal "+(Y?.h?"red":""));else if(o.phase==="\u9635\u5BB9"&&Dt)dt("<h2>\u5C71\u6CB3\u5BF9\u9635</h2>"+o.ps.map(kt=>'<div class="seat">'+pn(kt.name)+(kt.ai?" \xB7 AI":"")+"<span>"+Wa(kt)+" \xB7 "+je[kt.g]+"</span></div>").join(""));else if(o.phase==="\u5012\u6570")dt("<h1>"+Math.ceil(o.left)+"</h1>","countdown");else if(o.phase==="\u9009\u89D2"){let kt=o.ps.map(Ht=>Ht.ready+":"+Ht.g).join();(Dt||s.dataset.hash!==kt)&&(s.dataset.hash=kt,dt(`<small>\u9009\u62E9\u5929\u8D4B\u3000\xB7\u3000<span id="time"></span></small><h2>${Y?.ready?"\u5929\u8D4B\u5DF2\u9009 \xB7 \u7B49\u5F85\u961F\u53CB":o.retry?"\u5929\u8D4B\u51B2\u7A81 \xB7 \u8BF7\u91CD\u9009":"\u9009\u62E9\u4F60\u7684\u5929\u8D4B"}</h2>
    <div class="inkCards">${je.map((Ht,oe)=>`<button data-do="gift:${oe}" class="${oe===Y?.g?"chosen":""}"><i style="background:${Lc[oe]}">${Ht[1]}</i><b>${Ht}</b><p>${Ti[Ht]}</p></button>`).join("")}</div>
    ${o.ps.filter(Ht=>Ht.h===Y?.h).map(Ht=>pn(Ht.name)+" \xB7 "+(Ht.ready?je[Ht.g]:"\u5F85\u9009")).join("\u3000")}`,"paper wideInk"))}else if(Hi(o)&&F){let kt=ot(F),Ht=kt.find(at=>at.owner===F.id)||kt.find(at=>at.uid===S)||kt.slice().sort((at,mt)=>Ft(at,F)-Ft(mt,F))[0],oe=kt.find(at=>Ft(at,F)<5),Ae=nr(F)?null:ut(F).slice().sort((at,mt)=>Ft(at,F)-Ft(mt,F))[0],Ve=Ae||Ht||o.ps.find(at=>at.h===F.h&&at.seal),ai=Ve&&Math.round(Ft(F,Ve)),ol=Ve?Math.atan2(Ve.x-F.x,Ve.z-F.z)-Math.atan2(F.dir.x,F.dir.z):0,jr=o.phase==="\u7EC3\u4E60",Os=o.phase==="\u64A4\u79BB",la=Math.min(...o.ps.filter(at=>at.h&&!at.out).map(at=>Ft(F,at)));r.style.boxShadow=!F.h&&la<30?"inset 0 0 "+(80-la*2)+"px #75241caa":"";let gr=o.events.find(at=>o.t<at.t&&at.t-o.t<=5),al=Os?[120,60].find(at=>o.left>at&&o.left-at<=5):null,ll=F.frozen?"\u5B9A\u8EAB "+F.frozen.toFixed(1)+" \u79D2":o.noticeTime?o.notice:jr&&o.practiceHit&&o.t-o.practiceHit.t<1.8?o.practiceHit.who+" \u6293\u5230 "+o.practiceHit.target:F.reveal?"\u5DF2\u88AB\u7167\u5F71 "+Math.ceil(F.reveal)+" \u79D2":F.alert?"\u4F60\u5DF2\u88AB\u6807\u8BB0":al?"\u4F20\u9001\u9635\u5373\u5C06\u5173\u95ED":o.locked?o.locked+"\u80DC\u5C40\u5DF2\u5B9A":o.effect||(gr&&o.phase==="\u5E38\u89C4"?gr.title+" \u5373\u5C06\u53D1\u751F":""),_u=o.jobs.find(at=>at.owner===a),cl=at=>(Math.ceil((at-F.exit)*10-1e-8)/10).toFixed(1),ul=!Os||F.h?"":nr(F)?"\u91D1\u5149\u63A5\u5F15 \xB7 \u53EF\u79BB\u5F00\u3000"+cl(Pc)+" \u79D2":F.exitDoor?"\u5F00\u542F\u7075\u95E8\u3000"+cl(bs)+" \u79D2":"",B=F.h?"\u963B\u6B62\u63A5\u5F15\u4E2D\u7684\u9003\u8DD1\u8005":nr(F)?"\u5DF2\u5F00\u95E8 \xB7 \u81EA\u7531\u79FB\u52A8\u8EB2\u907F\u8FFD\u6355":F.exitDoor?"\u63D0\u524D\u79BB\u5F00\u4FDD\u7559 70% \u8FDB\u5EA6":F.exit?"\u5DF2\u4FDD\u7559 "+F.exit.toFixed(1)+" \u79D2 \xB7 \u56DE\u5230\u4EFB\u4E00\u7075\u95E8\u7EE7\u7EED":"\u5165\u5708\u5F00\u95E8 3 \u79D2 \xB7 \u63A5\u5F15 2 \u79D2",ft=Gn(o)?It(F):`<div id="bar" class="hudbox"><meter min="0" max="${o.limit}" value="${o.red}"></meter>\u3000${o.phase}\u3000${_g(o.left)}\u3000<meter min="0" max="${o.target}" value="${o.green}"></meter></div>
    <div id="callout">${pn(ll)}${F.immune?"\u3000\u4FDD\u62A4 "+Math.ceil(F.immune)+"s":""}${F.jump?"\u3000\u4F20\u9001 "+Math.ceil(F.jump.time):""}${ul?"\u3000"+ul:""}</div>
    <div id="party" class="hudbox">${Wa(F)} \xB7 ${je[F.g]}\u3000${Gt("guide","?")}${Gt("menu","\u2630")}<br>${o.ps.filter(at=>at.h===F.h).map(at=>pn(at.name)+"\u3000"+(at.out||(at.seal?"\u5C01 "+Math.ceil(at.seal):at.away?"\u79BB\u7EBF":je[at.g]))).join("<br>")}<br>${Gt("map","M \u5C71\u6D77\u56FE")}${Gt("nav","N")}<br><small>${j} FPS\u3000${p?"\u8054\u673A":"\u672C\u5730"}</small></div>
    <div id="quests" class="hudbox">${jr?"\u7EC3\u4E60 \xB7 \u81EA\u7531\u63A2\u7D22<br>\u6309 M \u9009\u62E9\u7EC3\u4E60\u5730\u70B9":Os?"\u5DF2\u64A4\u79BB "+o.ps.filter(at=>at.out==="\u64A4\u79BB").length+" / "+o.n+" \u4EBA<p>"+B+"</p>":(F.h?"\u60C5\u62A5":"\u4EFB\u52A1")+"\u3000"+Gt("more",M?"\u6536\u8D77":"\u5168\u90E8")}
    ${Ve?`<h3>${Ae?"\u64A4\u79BB \xB7 "+Ae.name:F.h?"\u4EFB\u52A1\u533A\u57DF":pn(Ve.title||"\u6551\u63F4")}</h3><span class="bearing" style="transform:rotate(${-ol}rad)">\u2191</span> ${ai} m\u3000${F.h&&!Ae?"":pn(Ve.name||"")}`:""}
    ${Ht&&!F.h?"<p>"+Ht.need+" \u4EBA \xB7 "+Ht.points+" \u5206 \xB7 "+Math.floor(Ht.progress*100)+"%<br>"+(Ht.owner?"\u62A4\u9001\u81F3\u7EC8\u70B9":Ht.cargo?"\u53D6\u5B9D \xB7 \u9001\u81F3 "+Ht.to.name:Ht.code?"\u6309\u6570\u5B57\u590D\u73B0\u58A8\u7EB9":Ht.kind===4?"\u9762\u5411\u5149\u5708\u4E2D\u5FC3\u6309\u4F4F E":Ht.route?"\u7B2C "+(Ht.stage+1)+" \u5904 \xB7 \u6309\u4F4F E":"\u9760\u8FD1\u540E\u6309\u4F4F E")+"</p>":""}
    ${M?kt.map(at=>Gt("track:"+at.uid,(F.h?"\u533A\u57DF":at.title)+" "+Math.round(Ft(F,at))+"m",at.uid===S)).join(""):""}
    ${_u?"<p>\u643A\u5B9D\u4E2D \xB7 \u5230\u8FBE\u7EC8\u70B9\u540E\u6309\u4F4F E \u4EA4\u4ED8</p>":""}
    ${A||jr?"<p>"+Ti[je[F.g]]+"</p>":""}${Gt("help","T \u6280\u80FD\u8BF4\u660E")}</div>
    <div id="actionsInk" class="hudbox">
    ${Y?.seal?"\u5C01\u5370\u4E2D "+Math.ceil(Y.seal)+"s\u3000\u6551\u63F4 "+Math.round(Y.rescue*100)+"%\u3000\u6309 "+Y.rune+" \u89E3\u58A8 "+Y.runes+"/"+(Y.hits===1?12:20):Y?.out||!Y?"\u89C2\u6218 \xB7 "+pn(F.name)+" "+Gt("watch","\u4E0B\u4E00\u4F4D"):`
    ${jr?"<div>"+je.map((at,mt)=>Gt("gift:"+mt,at,mt===Y.g)).join("")+Gt("rolePractice",Wa(Y)+" \u21C4")+Gt("free","\u51B7\u5374 "+(Y.free?"\u5173":"\u5F00"))+Gt("town","\u56DE\u6751")+Gt("finish",Y.ready?"\u5DF2\u51C6\u5907":"\u7EC3\u4E60\u5B8C\u6BD5",!0)+"</div>":""}
    ${oe?.code&&!Y.h?"\u4F9D\u6B21\u6309 "+oe.code.split("").join(" \xB7 ")+"\u3000\u5DF2\u5B8C\u6210 "+Math.round(oe.code.length*oe.progress):""}
    ${Y.pursuing?"\u8FFD\u9010 +"+Y.bonus+" m/s\u3000":""}${Y.h?"\u81EA\u52A8\u6293\u6355 \xB7 "+Fo(Y)+" m\u3000"+(Y.cd?Math.ceil(Y.cd)+"s":Bo(Y)?"\u5C31\u7EEA":"\u6682\u505C"):"\u7EA2\u6807 \xB7 \u6293\u6355\u8005"}\u3000Q ${je[F.g]} ${_t.status()}\u3000E \u4EA4\u4E92\u3000G \u6807\u8BB0\u3000Esc \u83DC\u5355
    ${Gi.some(at=>Ft(Y,at)<6)?Gt("map",Y.gateCd?"\u4F20\u9001\u51B7\u5374 "+Math.ceil(Y.gateCd):"\u4F20\u9001\u9635"):""}`}</div>`,vt=document.createElement("template");vt.innerHTML=ft;for(let at of vt.content.children){let mt=wn(at.id);mt?mt.innerHTML!==at.innerHTML&&!mt.matches(":active")&&(mt.innerHTML=at.innerHTML):r.append(at.cloneNode(!0)),t.hud[at.id]&&Object.assign(wn(at.id).style,t.hud[at.id])}}wn("time")&&(wn("time").textContent=_g(o.pause||o.left))}function Tt(Y){let[F,xt]=Y.split(":"),Dt=+xt;if(F==="explore"&&zt(),(F==="tourCreate"||F==="tourJoin")&&lt(F==="tourCreate",!0),F==="visit"&&R("visit",xt),F==="original"&&(location.hash="original",location.reload()),F==="solo"&&(a=h=c="\u65C5\u4EBA",l=[a],u="",g={},et()),(F==="create"||F==="join")&&X(F),(F==="gojoin"||F==="gocreate")&&lt(F==="gocreate"),F==="guide"&&U(),F==="settings"&&d(),F==="safe"&&(t.safe=!t.safe,e(),d()),F==="sound"&&(t.volume=!t.volume,ko(t.volume),e(),d()),F==="bind"&&(w=xt,d()),F==="reset"&&(t={...Mg,bindings:{},hud:{}},e(),Lt(),_t.quality(t.q),d()),F==="layout"&&(q(),P=!0,pt("\u62D6\u52A8\u9762\u677F \xB7 \u6EDA\u8F6E\u8C03\u6574\u5927\u5C0F \xB7 Shift \u6EDA\u8F6E\u8C03\u6574\u900F\u660E\u5EA6 \xB7 Esc \u5B8C\u6210")),F==="back"&&q(),F==="menu"&&$(),F==="quit"){p?.close(),location.replace(location.href.split("?")[0]),location.reload();return}if(F==="invite"){let kt=location.origin+location.pathname+"?room="+u+(Gn(o)?"&explore=1":""),Ht=location.hostname==="127.0.0.1"?"\u5DF2\u590D\u5236\u672C\u673A\u94FE\u63A5\uFF0C\u4EC5\u9650\u8FD9\u53F0\u7535\u8111\u4F7F\u7528":"\u9080\u8BF7\u94FE\u63A5\u5DF2\u590D\u5236";navigator.clipboard?navigator.clipboard.writeText(kt).then(()=>pt(Ht)).catch(()=>prompt("\u9080\u8BF7\u94FE\u63A5",kt)):prompt("\u9080\u8BF7\u94FE\u63A5",kt)}if((F==="role"||F==="prepare")&&(a!==c?p.send({action:F},c):(F==="role"?g[a]=!g[a]:m[a]=!m[a],ht(),et())),F==="start"){if(l.length>9||!l.some(kt=>!g[kt])||!x&&!l.some(kt=>g[kt]))return pt("\u9700 1\uFF5E9 \u4F4D\u771F\u4EBA\u4E14\u53CC\u65B9\u90FD\u6709\u4EBA");if(l.some(kt=>kt!==a&&(!p.ready(kt)||!m[kt])))return pt("\u7B49\u5F85\u961F\u53CB\u8FDE\u63A5\u5E76\u51C6\u5907");it("start")}F==="end"&&confirm("\u786E\u5B9A\u63D0\u524D\u7ED3\u675F\u672C\u5C40\uFF1F")&&it("end"),F==="again"&&it("end"),F==="pause"&&(_="",it(F),b=""),F==="finish"&&R("ready"),F==="gift"&&R("choose",Dt),F==="free"&&R("free"),F==="rolePractice"&&R("switch"),F==="town"&&R("jump",Mi.findIndex(kt=>kt.id==="town")),F==="map"&&Q(),F==="gate"&&(R("jump",Dr(o)?Mi.indexOf(Gi[Dt]):Dt),q()),F==="track"&&(S=Dt),F==="more"&&(M=!M),F==="help"&&(A=!A),F==="watch"&&D++,F==="nav"&&(v=!v,At()),F==="mark"&&(R("mark",{kind:Dt}),q())}i.onclick=Y=>{let F=Y.target.closest("[data-do]");F&&!P&&Tt(F.dataset.do)},wn("sinan").onclick=wn("inkRadar").onclick=()=>Tt("nav"),i.onchange=Y=>{let F=Y.target,xt=F.value;F.id==="q"&&(t.q=["low","low","auto","high"][F.selectedIndex],_t.quality(t.q)),F.id==="fps"&&(t.fps=+xt),F.id==="bots"&&(x=+xt),F.id==="level"&&(y=xt==="\u56F0\u96BE"),F.id==="machine"&&(h=xt,f===h&&(f=""),et()),F.id==="spare"&&(f=xt==="\u65E0"?"":xt),e(),u&&a===c&&!Gn(o)&&ht()};let bt=null;r.onpointerdown=Y=>{let F=Y.target.closest(".hudbox");if(!P||!F)return;let xt=F.getBoundingClientRect();bt={el:F,x:Y.clientX-xt.left,y:Y.clientY-xt.top},r.setPointerCapture(Y.pointerId)},r.onpointermove=Y=>{if(!bt)return;let F=bt.el;Object.assign(F.style,{left:Y.clientX-bt.x+"px",top:Y.clientY-bt.y+"px",bottom:"auto",right:"auto",transform:"none"})},r.onpointerup=()=>{if(bt){let Y=bt.el;t.hud[Y.id]=Object.fromEntries(["left","top","right","bottom","transform","scale","opacity"].map(F=>[F,Y.style[F]])),e(),bt=null}},r.onwheel=Y=>{var Dt,kt;let F=Y.target.closest(".hudbox");if(!P||!F)return;let xt=Y.shiftKey?"opacity":"scale";F.style[xt]=Math.max(.4,Math.min(Y.shiftKey?1:1.6,(+F.style[xt]||1)-Math.sign(Y.deltaY)*.1)),((Dt=t.hud)[kt=F.id]??(Dt[kt]={}))[xt]=F.style[xt],e()};let Ot,ne;function Te(Y){let F=Y.type==="keydown",xt=Mt(Y),Dt=()=>{Y.stopImmediatePropagation(),Y.preventDefault()};if(w&&F){Dt();let Ht=Y.key.toLowerCase();if(xt!=="escape"){if("w a s d q r f b e g z x c m n t shift tab alt j h p o".split(" ").includes(xt)&&xt!==w||E[Ht]&&E[Ht]!==w)return pt("\u6309\u952E\u51B2\u7A81");t.bindings[w]=Ht,e(),Lt()}w="",d();return}if(!F&&o&&xt==="e"&&R("use",!1),!F&&xt==="g"&&clearTimeout(Ot),F&&xt==="escape"&&o){if(_t.target)return;if(Dt(),P){P=!1;return}_?q():Hi(o)&&!o.pause&&$();return}if(!o||_||!Hi(o)||o.pause||P){Y.stopImmediatePropagation();return}let kt=O();if(F&&!Y.repeat&&["m","n","t"].includes(xt)){Dt(),Tt({m:"map",n:"nav",t:"help"}[xt]);return}if(!kt||kt.out){Dt(),F&&xt==="tab"&&D++;return}if(kt.seal){Dt(),F&&!Y.repeat&&(xt==="g"&&R("mark"),+xt&&R("rune",+xt));return}if(["h","p","o","j","m","n","t"].includes(xt)){Dt();return}if(xt==="v"||kt.frozen||z){Dt();return}if(xt==="g"){if(Dt(),Y.repeat)return;F?Ot=setTimeout(()=>{_="mark",dt(cd(o).map((Ht,oe)=>Gt("mark:"+oe,Ht)).join("")+Gt("back","\u8FD4\u56DE"))},350):ne?(clearTimeout(ne),ne=0,R("mark",{kind:1})):ne=setTimeout(()=>{ne=0,R("mark",{kind:0})},230);return}!F||Y.repeat||(xt==="e"&&(R("use",!0),o.jobs.some(Ht=>Ft(Ht,kt)<5)&&Dt()),"123".includes(xt)&&R("glyph",+xt),["q","f","b","r"].includes(xt)&&R("skill"))}for(let Y of["keydown","keyup"])window.addEventListener(Y,Te,!0);window.addEventListener("blur",()=>{R("use",!1),clearTimeout(Ot)});let re=performance.now(),Ct=0,st=0;setInterval(()=>{let Y=performance.now(),F=Math.min(.5,(Y-re)/1e3);if(re=Y,!(!o||Date.now()<z)){if(z=0,h===a){for(let xt of o.ps)xt.ai||(l.includes(xt.id)?xt.away=0:xt.away||(xt.away=Date.now()));for(let xt=F;xt>0;xt-=.05)Bm(o,Math.min(.05,xt));p&&Y-Ct>54&&(Ct=Y,p.send({state:o}))}Y-st>100&&(st=Y,At())}},25),setInterval(()=>{j=V,V=0,o&&Hi(o)&&t.safe&&!document.hidden&&(tt=j<20?tt+1:0,tt===4&&_t.quality("low"))},1e3),ko(t.volume),de();let Rt=new URLSearchParams(location.search);Rt.has("explore")?zt():Rt.has("room")&&X("join")}var Jt=n=>document.querySelector(n),Ce=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Rg=["\u5BFB\u5E38","\u8981\u4E8B","\u7D27\u8981"],Kc=["\u65E5","\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D"],Pg="today",As={q:"",status:"all",project:"all",priority:"all",sort:"manual"},Jc="",Jo=!1,Ai=new Set,qa="list",lr=null;function Tn(n,t={}){let e=Jt("#toast-zone"),i=document.createElement("div");i.className="toast",i.innerHTML=`<span class="seal-mini">${t.seal||"\u5370"}</span><span>${Ce(n)}</span>`+(t.undo?'<button class="undo">\u64A4\u9500</button>':""),e.appendChild(i);let s=()=>{i.classList.add("out"),setTimeout(()=>i.remove(),320)};t.undo&&(i.querySelector(".undo").onclick=()=>{dg(),s()}),setTimeout(s,t.undo?5200:2600)}function Lg(n){if(!n.due)return"";let t=Ne(),e=Ce(String(n.due).slice(5).replace("-","/"));if(n.done)return`<span class="chip">${e}</span>`;if(n.due<t)return`<span class="chip overdue">\u903E\u671F ${e}</span>`;if(n.due===t)return'<span class="chip due-today">\u4ECA\u65E5</span>';let i=new Date(n.due+"T00:00:00"),s=Math.round((i-new Date(t+"T00:00:00"))/864e5);return s===1?'<span class="chip">\u660E\u65E5</span>':s<7?`<span class="chip">\u5468${Kc[i.getDay()]}</span>`:`<span class="chip">${e}</span>`}var Sg=n=>n.subtasks.length?`${n.subtasks.filter(t=>t.done).length}/${n.subtasks.length}`:"";function ii(n){Pg=n,document.querySelectorAll(".rail-item").forEach(t=>t.classList.toggle("active",t.dataset.view===n)),document.querySelectorAll(".view").forEach(t=>t.classList.toggle("active",t.id==="view-"+n)),Zo(),Jt("#main").scrollTop=0}function Zo(n=!1){let t=document.activeElement;!n&&t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName)&&t.closest("#main,#drawer")||{today:Nd,tasks:Ei,notes:Od,habits:iS,stats:sS}[Pg]()}var bg=[["\u884C\u5230\u6C34\u7A77\u5904\uFF0C\u5750\u770B\u4E91\u8D77\u65F6\u3002","\u738B\u7EF4 \xB7 \u7EC8\u5357\u522B\u4E1A"],["\u4EBA\u95F2\u6842\u82B1\u843D\uFF0C\u591C\u9759\u6625\u5C71\u7A7A\u3002","\u738B\u7EF4 \xB7 \u9E1F\u9E23\u6DA7"],["\u91C7\u83CA\u4E1C\u7BF1\u4E0B\uFF0C\u60A0\u7136\u89C1\u5357\u5C71\u3002","\u9676\u6E0A\u660E \xB7 \u996E\u9152"],["\u5C0F\u821F\u4ECE\u6B64\u901D\uFF0C\u6C5F\u6D77\u5BC4\u4F59\u751F\u3002","\u82CF\u8F7C \xB7 \u4E34\u6C5F\u4ED9"],["\u665A\u6765\u5929\u6B32\u96EA\uFF0C\u80FD\u996E\u4E00\u676F\u65E0\u3002","\u767D\u5C45\u6613 \xB7 \u95EE\u5218\u5341\u4E5D"],["\u677E\u98CE\u5439\u89E3\u5E26\uFF0C\u5C71\u6708\u7167\u5F39\u7434\u3002","\u738B\u7EF4 \xB7 \u916C\u5F20\u5C11\u5E9C"],["\u63AC\u6C34\u6708\u5728\u624B\uFF0C\u5F04\u82B1\u9999\u6EE1\u8863\u3002","\u4E8E\u826F\u53F2 \xB7 \u6625\u5C71\u591C\u6708"]];function Nd(){let n=Ne(),t=bg[Math.floor(Date.now()/864e5)%bg.length],e=Et.tasks.filter(a=>!a.done&&(a.due===n||a.pinnedToday)).sort((a,l)=>l.priority-a.priority||a.order-l.order),i=Et.tasks.filter(a=>a.done&&a.completedAt&&Ne(new Date(a.completedAt))===n).length,s=Et.focus.sessions.filter(a=>a.endedAt>Date.now()-7*864e5).reduce((a,l)=>a+l.minutes,0),r=Math.max(0,...Et.habits.map(Ha)),o=Et.tasks.filter(a=>!a.done).sort((a,l)=>l.priority-a.priority).slice(0,12);Jt("#view-today").innerHTML=`
    <div class="view-head"><h2>\u4ECA\u65E5</h2><span class="sub">${n.replace(/-/g," / ")} \xB7 \u5468${Kc[new Date().getDay()]}</span>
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
            <div class="enso-center"><div class="enso-time" id="enso-time">${String(le.preset).padStart(2,"0")}:00</div>
              <div class="enso-state" id="enso-state">\u672A \u542F</div></div>
          </div>
          <div class="focus-presets">${[15,25,50].map(a=>`<button class="preset ${le.preset===a?"active":""}" data-preset="${a}">${a} \u5206</button>`).join("")}</div>
          <div class="focus-controls">
            <button class="btn cinnabar" id="focus-toggle">${le.running?"\u6682\u505C":le.left<le.total?"\u7EE7\u7EED":"\u5F00\u59CB\u4E13\u6CE8"}</button>
            <button class="btn ghost" id="focus-reset">\u91CD\u7F6E</button>
          </div>
          <select class="focus-task" id="focus-task">
            <option value="">\u4E0D\u7ED1\u5B9A\u4E8B\u9879</option>
            ${o.map(a=>`<option value="${a.id}" ${le.taskId===a.id?"selected":""}>${Ce(a.title)}</option>`).join("")}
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
          <div id="today-list">${e.length?e.map(Ig).join(""):'<div class="empty"><span class="brush">\u95F2</span>\u4ECA\u65E5\u65E0\u4E8B\u6302\u5FC3\u5934\uFF0C\u53BB\u7075\u8D28\u7A7A\u95F4\u770B\u770B\u56E2\u5B50\u5427</div>'}</div>
          <div class="task-add"><input id="today-add" type="text" placeholder="\uFF0B \u843D\u7B14\u4E00\u4EF6\u4E8B\uFF0C\u56DE\u8F66\u5373\u6210\uFF08\u9ED8\u8BA4\u4ECA\u65E5\uFF09" maxlength="80"></div>
        </div>
        <div class="card">
          <div class="card-h"><span class="dot" style="background:var(--bamboo)"></span>\u4ECA\u65E5\u4FEE\u884C
            <button class="more" data-act="goto-habits">\u5168\u90E8 \u2192</button></div>
          <div style="padding:2px 18px 16px">
            ${Et.habits.map(a=>{let l=!!a.checks[n];return`<div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px dashed rgba(201,194,174,.45)">
                <button class="habit-check ${l?"done":""}" data-habit="${a.id}" style="width:36px;height:36px;font-size:15px">${l?"\u6210":"\u4FEE"}</button>
                <span style="flex:1;font-size:14px;${l?"color:var(--ink-4)":""}">${Ce(a.name)}</span>
                <span class="streak">${Ha(a)} \u5929</span></div>`}).join("")}
          </div>
        </div>
      </div>
    </div>`,Qc()}function Ig(n){return`<div class="task-row ${n.done?"done":""}" data-id="${n.id}">
    ${Jo?`<input type="checkbox" class="bulk-check" data-bulk="${n.id}" ${Ai.has(n.id)?"checked":""}>`:""}
    <button class="task-check ${n.done?"done":""}" data-check="${n.id}" aria-label="\u5B8C\u6210">
      <svg viewBox="0 0 18 18"><path d="M3 9.5 L7 13.5 L15 4.5"/></svg></button>
    <div class="task-main" data-open="${n.id}">
      <span class="task-title">${Ce(n.title)}</span>
      <div class="task-meta">
        <span class="pri-dot p${n.priority}" title="${Rg[n.priority]}"></span>
        <span class="chip proj">${Ce(n.project)}</span>
        ${Lg(n)}
        ${n.tags.map(t=>`<span class="chip tag">${Ce(t)}</span>`).join("")}
        ${Sg(n)?`<span class="chip">\u5B50\u4E8B ${Sg(n)}</span>`:""}
      </div>
    </div>
    <div class="task-side">
      <button class="row-act" data-pin="${n.id}" title="${n.pinnedToday?"\u79FB\u51FA\u4ECA\u65E5":"\u9489\u5165\u4ECA\u65E5"}">${n.pinnedToday?"\u25C9":"\u25CB"}</button>
      <button class="row-act" data-del="${n.id}" title="\u5220\u9664">\u2715</button>
    </div>
  </div>`}function eS(){let n=[...Et.tasks],t=As,e=Ne();if(t.q){let i=t.q.toLowerCase();n=n.filter(s=>(s.title+s.note+s.tags.join("")+s.project).toLowerCase().includes(i))}if(t.status==="open"&&(n=n.filter(i=>!i.done)),t.status==="done"&&(n=n.filter(i=>i.done)),t.project!=="all"&&(n=n.filter(i=>i.project===t.project)),t.priority==="high"&&(n=n.filter(i=>i.priority>=1)),t.priority==="top"&&(n=n.filter(i=>i.priority===2)),t.due==="week"){let i=Ne(new Date(Date.now()+6048e5));n=n.filter(s=>s.due&&s.due<=i)}return t.due==="today"&&(n=n.filter(i=>i.due===e)),t.sort==="due"?n.sort((i,s)=>(i.due||"9999").localeCompare(s.due||"9999")):t.sort==="priority"?n.sort((i,s)=>s.priority-i.priority):t.sort==="created"?n.sort((i,s)=>s.createdAt-i.createdAt):n.sort((i,s)=>i.order-s.order),n}function Ei(){let n=eS(),t=As;Jt("#view-tasks").innerHTML=`
    <div class="view-head"><h2>\u8BF8\u4E8B</h2><span class="sub">${Et.tasks.filter(e=>!e.done).length} \u4EF6\u672A\u4E86 \xB7 ${Et.tasks.filter(e=>e.done).length} \u4EF6\u5DF2\u6210</span>
      <span class="spacer"></span>
      <button class="btn small ${Jo?"cinnabar":""}" data-act="bulk-toggle">${Jo?"\u9000\u51FA\u6279\u91CF":"\u6279\u91CF"}</button>
      <button class="btn small cinnabar" data-act="new-task">\uFF0B \u65B0\u5EFA</button></div>
    <div class="brush-divider"></div>
    <div class="toolbar">
      <div class="search"><svg viewBox="0 0 24 24" width="13" height="13"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <input id="task-q" type="text" placeholder="\u641C\u7D22\u8BF8\u4E8B\u2026" value="${Ce(t.q)}"></div>
      <div class="seg">
        <button data-status="all" class="${t.status==="all"?"active":""}">\u5168\u90E8</button>
        <button data-status="open" class="${t.status==="open"?"active":""}">\u672A\u4E86</button>
        <button data-status="done" class="${t.status==="done"?"active":""}">\u5DF2\u6210</button>
      </div>
      <select class="filter" id="f-project"><option value="all">\u5168\u90E8\u9879\u76EE</option>
        ${Et.projects.map(e=>`<option ${t.project===e?"selected":""}>${Ce(e)}</option>`).join("")}</select>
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
        ${Et.savedViews.map(e=>`<option value="${e.id}">${Ce(e.name)}</option>`).join("")}
        <option value="__save">\uFF0B \u4FDD\u5B58\u5F53\u524D\u7B5B\u9009</option></select>
      <div class="seg" style="margin-left:auto">
        <button data-vm="list" class="${qa==="list"?"active":""}">\u5217\u8868</button>
        <button data-vm="kanban" class="${qa==="kanban"?"active":""}">\u770B\u677F</button></div>
    </div>
    ${Jo&&Ai.size?`<div class="bulk-bar"><span>\u5DF2\u9009 ${Ai.size} \u4EF6</span>
      <button class="btn" data-bulk-act="done">\u6279\u91CF\u5B8C\u6210</button>
      <button class="btn danger" data-bulk-act="del">\u6279\u91CF\u5220\u9664</button>
      <button class="btn" data-bulk-act="clear" style="margin-left:auto">\u53D6\u6D88\u9009\u62E9</button></div>`:""}
    ${qa==="list"?`
      <div class="card"><div id="task-list">
        ${n.length?n.map(Ig).join(""):'<div class="empty"><span class="brush">\u7A7A</span>\u6B64\u5904\u65E0\u4E00\u4E8B\uFF0C\u843D\u7B14\u751F\u82B1</div>'}
      </div>
      <div class="task-add"><input id="task-add" type="text" placeholder="\uFF0B \u843D\u7B14\u4E00\u4EF6\u4E8B\uFF0C\u56DE\u8F66\u5373\u6210" maxlength="80"></div></div>`:nS(n)}`,qa==="list"?lS(Jt("#task-list"),".task-row",e=>{se(i=>e.forEach((s,r)=>{let o=i.tasks.find(a=>a.id===s);o&&(o.order=r)}))}):cS()}function nS(n){return`<div class="kanban">${[{key:"todo",name:"\u5F85\u529E",items:n.filter(e=>!e.done&&!e.pinnedToday)},{key:"doing",name:"\u5728\u505A",items:n.filter(e=>!e.done&&e.pinnedToday)},{key:"done",name:"\u5DF2\u6210",items:n.filter(e=>e.done)}].map(e=>`
    <div class="kan-col" data-col="${e.key}"><h4>${e.name} <b>${e.items.length}</b></h4>
      ${e.items.map(i=>`<div class="kan-card ${i.done?"done":""}" data-id="${i.id}">
        <div class="t">${Ce(i.title)}</div>
        <div class="task-meta"><span class="pri-dot p${i.priority}"></span><span class="chip proj">${Ce(i.project)}</span>${Lg(i)}</div>
      </div>`).join("")||'<div class="empty" style="padding:18px 6px;font-size:11px">\u865A\u4F4D\u4EE5\u5F85</div>'}
    </div>`).join("")}</div>`}function Od(){let n=[...Et.notes].sort((t,e)=>e.pinned-t.pinned||e.updatedAt-t.updatedAt);if(Jc){let t=Jc.toLowerCase();n=n.filter(e=>(e.title+e.body+e.tags.join("")).toLowerCase().includes(t))}Jt("#view-notes").innerHTML=`
    <div class="view-head"><h2>\u7B14\u58A8</h2><span class="sub">${Et.notes.length} \u7BC7 \xB7 \u53CC\u94FE\u4EA4\u7EC7</span>
      <span class="spacer"></span><button class="btn small cinnabar" data-act="new-note">\uFF0B \u65B0\u7BC7</button></div>
    <div class="brush-divider"></div>
    <div class="toolbar"><div class="search" style="flex:0 1 300px">
      <svg viewBox="0 0 24 24" width="13" height="13"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      <input id="note-q" type="text" placeholder="\u5168\u6587\u641C\u7D22\u7B14\u58A8\u2026" value="${Ce(Jc)}"></div></div>
    <div class="notes-grid">${n.map(t=>`
      <div class="note-card ${t.pinned?"pinned":""}" data-note="${t.id}">
        <h3>${Ce(t.title)}</h3>
        <div class="excerpt">${Ce(t.body.replace(/[#>*`\[\]-]/g,"").slice(0,120))}</div>
        <div class="foot">${t.tags.map(e=>`<span class="chip tag">${Ce(e)}</span>`).join("")}
          <span class="date">${new Date(t.updatedAt).toLocaleDateString("zh-CN")}</span></div>
      </div>`).join("")||'<div class="empty" style="grid-column:1/-1"><span class="brush">\u767D</span>\u7EB8\u4E0A\u65E0\u4E00\u5B57\uFF0C\u9759\u5019\u7B2C\u4E00\u7B14</div>'}
    </div>`}function iS(){let n=Ne();Jt("#view-habits").innerHTML=`
    <div class="view-head"><h2>\u4FEE\u884C</h2><span class="sub">\u65E5\u62F1\u4E00\u5352\uFF0C\u529F\u4E0D\u5510\u6350</span></div>
    <div class="brush-divider"></div>
    ${Et.habits.map(t=>{let e=!!t.checks[n],i=[],s=new Date;s.setDate(s.getDate()-181);let r=(s.getDay()+6)%7;s.setDate(s.getDate()-r);for(let a=new Date(s);a<=new Date;a.setDate(a.getDate()+1))i.push(Ne(a));let o=Object.keys(t.checks).length;return`<div class="card habit-card">
        <div class="habit-head"><h3>${Ce(t.name)}</h3><span class="streak">\u76F8\u7EED ${Ha(t)} \u5929</span>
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
    </div>`}function sS(){let n=[...Array(7)].map((b,v)=>{let M=new Date;return M.setDate(M.getDate()-(6-v)),M}),t=n.map(b=>Et.focus.sessions.filter(v=>Ne(new Date(v.endedAt))===Ne(b)).reduce((v,M)=>v+M.minutes,0)),e=Math.max(30,...t),i=[...Array(14)].map((b,v)=>{let M=new Date;return M.setDate(M.getDate()-(13-v)),M}),s=i.map(b=>Et.tasks.filter(v=>v.done&&v.completedAt&&Ne(new Date(v.completedAt))===Ne(b)).length),r=Math.max(3,...s),o=Et.projects.map(b=>Et.tasks.filter(v=>v.project===b).length),a=Et.projects.map(b=>Et.tasks.filter(v=>v.project===b&&v.done).length),l=["var(--dai)","var(--cinnabar)","var(--gamboge)","var(--bamboo)","var(--ochre)","var(--info)"],c=Et.focus.sessions.reduce((b,v)=>b+v.minutes,0),h=Et.tasks.filter(b=>b.done).length,f=460,u=150,p=26,x=(f-p*2)/7*.52,y=t.map((b,v)=>{let M=p+(f-p*2)/7*(v+.5)-x/2,A=b/e*(u-40);return`<rect x="${M}" y="${u-24-A}" width="${x}" height="${Math.max(A,1)}" rx="4" fill="${v===6?"var(--cinnabar)":"var(--dai)"}" opacity="${v===6?1:.72}"/>
      <text x="${M+x/2}" y="${u-28-A}" text-anchor="middle" font-size="10" fill="var(--ink-3)" font-family="var(--sans)">${b||""}</text>
      <text x="${M+x/2}" y="${u-8}" text-anchor="middle" font-size="10" fill="var(--ink-4)">\u5468${Kc[n[v].getDay()]}</text>`}).join(""),g=s.map((b,v)=>`${p+(f-p*2)/13*v},${u-24-b/r*(u-44)}`).join(" "),m=`${p},${u-24} ${g} ${f-p},${u-24}`,S=Math.max(1,...o),_=Et.projects.map((b,v)=>{let M=16+v*34,A=o[v]/S*(f-150),D=a[v]/S*(f-150);return`<text x="4" y="${M+13}" font-size="12" fill="var(--ink-2)">${Ce(b)}</text>
      <rect x="70" y="${M}" width="${Math.max(A,2)}" height="18" rx="5" fill="${l[v%6]}" opacity=".28"/>
      <rect x="70" y="${M}" width="${Math.max(D,0)}" height="18" rx="5" fill="${l[v%6]}"/>
      <text x="${76+Math.max(A,2)}" y="${M+13}" font-size="10.5" fill="var(--ink-3)" font-family="var(--sans)">${a[v]}/${o[v]}</text>`}).join("");Jt("#view-stats").innerHTML=`
    <div class="view-head"><h2>\u89C2\u7167</h2><span class="sub">\u770B\u89C1\u81EA\u5DF1\u7684\u8282\u594F</span></div>
    <div class="brush-divider"></div>
    <div class="stat-row" style="margin-bottom:18px">
      <div class="stat-tile c1"><b>${h}</b><span>\u7D2F\u8BA1\u5DF2\u6210</span></div>
      <div class="stat-tile c2"><b>${c}</b><span>\u7D2F\u8BA1\u4E13\u6CE8\xB7\u5206</span></div>
      <div class="stat-tile c3"><b>${Et.dust}</b><span>\u7075\u5C18\u6240\u79EF</span></div>
    </div>
    <div class="stats-grid">
      <div class="card chart-card"><h3>\u672C\u5468\u4E13\u6CE8 \xB7 \u5206\u949F</h3>
        <svg viewBox="0 0 ${f} ${u}">${y}</svg>
        <div class="chart-legend"><span><i style="background:var(--dai)"></i>\u5F80\u65E5</span><span><i style="background:var(--cinnabar)"></i>\u4ECA\u65E5</span></div></div>
      <div class="card chart-card"><h3>\u5B8C\u6210\u8D8B\u52BF \xB7 \u8FD1\u5341\u56DB\u65E5</h3>
        <svg viewBox="0 0 ${f} ${u}">
          <polygon points="${m}" fill="var(--cinnabar)" opacity=".1"/>
          <polyline points="${g}" fill="none" stroke="var(--cinnabar)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          ${s.map((b,v)=>`<circle cx="${p+(f-p*2)/13*v}" cy="${u-24-b/r*(u-44)}" r="3" fill="var(--surface)" stroke="var(--cinnabar)" stroke-width="1.8"/>`).join("")}
          <text x="${p}" y="${u-6}" font-size="10" fill="var(--ink-4)">${Ne(i[0]).slice(5)}</text>
          <text x="${f-p}" y="${u-6}" font-size="10" fill="var(--ink-4)" text-anchor="end">${Ne(i[13]).slice(5)}</text>
        </svg>
        <div class="chart-legend"><span><i style="background:var(--cinnabar)"></i>\u6BCF\u65E5\u5B8C\u6210\u4EF6\u6570</span></div></div>
      <div class="card chart-card"><h3>\u8BF8\u4E8B\u5206\u5E03 \xB7 \u6309\u9879\u76EE</h3>
        <svg viewBox="0 0 ${f} ${16+Et.projects.length*34+8}">${_}</svg>
        <div class="chart-legend">${Et.projects.map((b,v)=>`<span><i style="background:${l[v%6]}"></i>${Ce(b)}</span>`).join("")}<span style="margin-left:auto">\u5B9E\u8272\u4E3A\u5DF2\u6210</span></div></div>
      <div class="card chart-card"><h3>\u4FEE\u884C\u76F8\u7EED</h3>
        ${Et.habits.map((b,v)=>{let M=Ha(b),A=Object.keys(b.checks).length,D=Math.min(100,M*7);return`<div style="margin-bottom:15px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px">
            <span>${Ce(b.name)}</span><span style="font-family:var(--sans);color:var(--ink-3)">${M} \u5929 \xB7 \u7D2F\u8BA1 ${A}</span></div>
            <div style="height:9px;border-radius:6px;background:var(--surface-2);overflow:hidden">
              <div style="height:100%;width:${D}%;border-radius:6px;background:${["var(--bamboo)","var(--ochre)","var(--dai)"][v%3]}"></div></div></div>`}).join("")||'<div class="empty">\u5C1A\u672A\u7ACB\u4FEE\u884C</div>'}
        <div class="chart-legend"><span>\u6761\u5F62\u4E3A\u5F53\u524D\u8FDE\u7EED\u5929\u6570\uFF08\u6EE1\u683C 14 \u5929\uFF09</span></div></div>
    </div>`}var le={preset:Et.focus.preset||25,total:0,left:0,running:!1,endsAt:0,taskId:""};le.total=le.left=le.preset*60;function Qc(){let n=Jt("#enso-time"),t=Jt("#enso-prog"),e=Jt("#enso-state");if(!n)return;let i=Math.floor(le.left/60),s=Math.floor(le.left%60);n.textContent=`${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`;let r=1-le.left/le.total;t.style.strokeDashoffset=String(515.2*(1-r)),t.classList.toggle("running",le.running),e.textContent=le.running?"\u4E13 \u6CE8 \u4E2D":le.left<le.total?"\u5DF2 \u6682 \u505C":"\u672A \u542F";let o=Jt("#focus-toggle");o&&(o.textContent=le.running?"\u6682\u505C":le.left<le.total?"\u7EE7\u7EED":"\u5F00\u59CB\u4E13\u6CE8")}setInterval(()=>{le.running&&(le.left=Math.max(0,(le.endsAt-Date.now())/1e3),Qc(),le.left<=0&&rS())},250);function rS(){le.running=!1,se(n=>n.focus.sessions.push({id:Xe(),taskId:le.taskId||null,minutes:le.preset,endedAt:Date.now()})),Ho(5,"\u4E13\u6CE8\u5706\u6EE1"),Ir(),Tn(`\u4E13\u6CE8 ${le.preset} \u5206\u949F\u5706\u6EE1 \xB7 \u7075\u5C18 +5`,{seal:"\u4E13"}),le.left=le.total=le.preset*60,Zo()}function oS(){Do(),le.running?(le.running=!1,Qi()):(le.endsAt=Date.now()+le.left*1e3,le.running=!0,fn(2)),Qc()}function Bd(n,t){lr=t,Jt("#drawer").innerHTML=n,Jt("#drawer").hidden=!1,Jt("#drawer-scrim").hidden=!1}function jo(){Jt("#drawer").hidden=!0,Jt("#drawer-scrim").hidden=!0,lr=null}function or(n){let t=Ga(n);t&&Bd(`
    <div class="drawer-h"><h3>\u4E8B\u4E4B\u7EC6\u76EE</h3><button class="btn ghost small" data-drawer-close>\u2715 \u5173\u95ED</button></div>
    <div class="drawer-body">
      <div class="field"><label>\u4E8B \u540D</label><input type="text" id="d-title" value="${Ce(t.title)}" maxlength="80"></div>
      <div class="field-row">
        <div class="field"><label>\u9879 \u76EE</label><select id="d-project">${Et.projects.map(e=>`<option ${e===t.project?"selected":""}>${Ce(e)}</option>`).join("")}</select></div>
        <div class="field"><label>\u8F7B \u91CD</label><select id="d-priority">${Rg.map((e,i)=>`<option value="${i}" ${i===t.priority?"selected":""}>${e}</option>`).join("")}</select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>\u622A \u6B62</label><input type="date" id="d-due" value="${t.due||""}"></div>
        <div class="field"><label>\u6807 \u7B7E\uFF08\u9017\u53F7\u5206\u9694\uFF09</label><input type="text" id="d-tags" value="${Ce(t.tags.join("\uFF0C"))}"></div>
      </div>
      <div class="field"><label>\u5907 \u6CE8</label><textarea id="d-note" rows="3">${Ce(t.note)}</textarea></div>
      <div class="field"><label>\u5B50 \u4E8B</label><div id="d-subs">
        ${t.subtasks.map(e=>`<div class="subtask ${e.done?"done":""}" data-sid="${e.id}">
          <button class="task-check ${e.done?"done":""}" data-subcheck="${e.id}" style="width:20px;height:20px"><svg viewBox="0 0 18 18"><path d="M3 9.5 L7 13.5 L15 4.5"/></svg></button>
          <input type="text" value="${Ce(e.title)}" data-subtitle="${e.id}" maxlength="60">
          <button class="del" data-subdel="${e.id}">\u2715</button></div>`).join("")}
      </div><button class="btn ghost small" id="d-subadd" style="margin-top:8px">\uFF0B \u6DFB\u5B50\u4E8B</button></div>
      <div class="ctl-toggle" style="font-size:13px"><span>\u9489\u5165\u4ECA\u65E5\u8981\u4E8B</span><button class="switch ${t.pinnedToday?"on":""}" id="d-pin"></button></div>
      <div class="ctl-toggle" style="font-size:13px"><span>\u6807\u8BB0\u5DF2\u6210</span><button class="switch ${t.done?"on":""}" id="d-done"></button></div>
    </div>
    <div class="drawer-foot"><button class="btn ghost" id="d-del" style="color:var(--cinnabar)">\u5220\u9664\u6B64\u4E8B</button>
      <span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>\u6536\u7B14</button></div>`,{kind:"task",id:n})}function ar(n){let t=Wc(n);if(!t)return;let e=Et.notes.filter(i=>i.id!==n&&i.body.includes(`[[${t.title}]]`));Bd(`
    <div class="drawer-h"><h3>\u7B14\u58A8</h3>
      <button class="btn ghost small" id="d-pin-note">${t.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876"}</button>
      <button class="btn ghost small" data-drawer-close>\u2715</button></div>
    <div class="drawer-body">
      <div class="field"><input type="text" id="d-ntitle" value="${Ce(t.title)}" maxlength="50" style="font-size:18px;font-weight:600"></div>
      <div class="field"><label>\u6807 \u7B7E\uFF08\u9017\u53F7\u5206\u9694\uFF09</label><input type="text" id="d-ntags" value="${Ce(t.tags.join("\uFF0C"))}"></div>
      <div class="field"><label>\u6B63 \u6587 \xB7 \u652F\u6301 Markdown \u4E0E [[\u53CC\u94FE]]</label>
        <textarea id="d-nbody" rows="12">${Ce(t.body)}</textarea></div>
      <div class="seg" style="margin-bottom:12px"><button id="d-edit-tab" class="active">\u4E66\u5199</button><button id="d-prev-tab">\u9884\u89C8</button></div>
      <div id="d-preview" class="md-preview" hidden></div>
      ${e.length?`<div class="backlinks"><h4>\u53CD\u94FE \xB7 \u8C01\u5F15\u7528\u4E86\u6B64\u7BC7</h4>
        ${e.map(i=>`<button data-open-note="${i.id}">\u300A${Ce(i.title)}\u300B</button>`).join("")}</div>`:""}
    </div>
    <div class="drawer-foot"><button class="btn ghost" id="d-ndel" style="color:var(--cinnabar)">\u5220\u9664\u6B64\u7BC7</button>
      <span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>\u6536\u7B14</button></div>`,{kind:"note",id:n})}function aS(n){let t=Ce(n).split(`
`),e="",i=!1,s=!1,r="",o=l=>l.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*]+)\*/g,"<em>$1</em>").replace(/\[\[([^\]]+)\]\]/g,'<a class="wikilink" data-wiki="$1">$1</a>'),a=()=>{s&&(e+=r==="ol"?"</ol>":"</ul>",s=!1)};for(let l of t){if(l.startsWith("```")){a(),e+=i?"</code></pre>":"<pre><code>",i=!i;continue}if(i){e+=l+`
`;continue}let c=l.match(/^(#{1,3})\s+(.*)/);if(c){a(),e+=`<h${c[1].length}>${o(c[2])}</h${c[1].length}>`;continue}if(/^&gt;\s?/.test(l)){a(),e+=`<blockquote>${o(l.replace(/^&gt;\s?/,""))}</blockquote>`;continue}let h=l.match(/^[-*]\s+\[([ x])\]\s+(.*)/);if(h){(!s||r!=="ul")&&(a(),e+="<ul>",s=!0,r="ul"),e+=`<li class="todo">${h[1]==="x"?"\u2611":"\u2610"} ${o(h[2])}</li>`;continue}let f=l.match(/^[-*]\s+(.*)/);if(f){(!s||r!=="ul")&&(a(),e+="<ul>",s=!0,r="ul"),e+=`<li>${o(f[1])}</li>`;continue}let u=l.match(/^\d+\.\s+(.*)/);if(u){(!s||r!=="ol")&&(a(),e+="<ol>",s=!0,r="ol"),e+=`<li>${o(u[1])}</li>`;continue}a(),l.trim()!==""&&(e+=`<p>${o(l)}</p>`)}return a(),i&&(e+="</code></pre>"),e}function lS(n,t,e){if(!n)return;let i=null;n.addEventListener("pointerdown",s=>{let r=s.target.closest(t);if(!r||s.target.closest("button,input,select,textarea"))return;let o=s.clientX,a=s.clientY,l=r.dataset.id,c=null,h=null,f=!0,u=x=>{if(!c&&Math.hypot(x.clientX-o,x.clientY-a)>7&&(c=r.cloneNode(!0),c.style.cssText=`position:fixed;z-index:99;pointer-events:none;width:${r.offsetWidth}px;opacity:.85;box-shadow:var(--shadow-2);border-radius:10px;background:var(--surface);transform:rotate(-.6deg)`,document.body.appendChild(c),r.classList.add("dragging")),!c)return;c.style.left=x.clientX-r.offsetWidth/2+"px",c.style.top=x.clientY-22+"px";let y=document.elementsFromPoint(x.clientX,x.clientY).find(g=>g.matches&&g.matches(t)&&g!==r);if(n.querySelectorAll(".drop-above,.drop-below").forEach(g=>g.classList.remove("drop-above","drop-below")),y){let g=y.getBoundingClientRect();f=x.clientY<g.top+g.height/2,y.classList.add(f?"drop-above":"drop-below"),h=y}else h=null},p=()=>{if(document.removeEventListener("pointermove",u),document.removeEventListener("pointerup",p),c&&(c.remove(),r.classList.remove("dragging"),n.querySelectorAll(".drop-above,.drop-below").forEach(x=>x.classList.remove("drop-above","drop-below")),h)){let x=[...n.querySelectorAll(t)].map(g=>g.dataset.id).filter(g=>g!==l),y=x.indexOf(h.dataset.id);x.splice(f?y:y+1,0,l),e(x)}};document.addEventListener("pointermove",u),document.addEventListener("pointerup",p)})}function cS(){document.querySelectorAll(".kan-card").forEach(n=>{n.addEventListener("pointerdown",t=>{if(t.target.closest("button,input"))return;let e=t.clientX,i=t.clientY,s=null,r=null,o=l=>{if(!s&&Math.hypot(l.clientX-e,l.clientY-i)>7&&(s=n.cloneNode(!0),s.style.cssText=`position:fixed;z-index:99;pointer-events:none;width:${n.offsetWidth}px;opacity:.88;transform:rotate(-1.2deg);box-shadow:var(--shadow-2)`,document.body.appendChild(s),n.classList.add("dragging")),!s)return;s.style.left=l.clientX-n.offsetWidth/2+"px",s.style.top=l.clientY-20+"px";let c=document.elementsFromPoint(l.clientX,l.clientY).find(h=>h.classList&&h.classList.contains("kan-col"));document.querySelectorAll(".kan-col").forEach(h=>h.classList.toggle("drop-hover",h===c)),r=c},a=()=>{if(document.removeEventListener("pointermove",o),document.removeEventListener("pointerup",a),s&&(s.remove(),n.classList.remove("dragging"),document.querySelectorAll(".kan-col").forEach(l=>l.classList.remove("drop-hover")),r)){let l=n.dataset.id,c=r.dataset.col;se(h=>{let f=h.tasks.find(u=>u.id===l);f&&(c==="done"&&!f.done&&(f.done=!0,f.completedAt=Date.now(),Ho(2,"\u5B8C\u6210\u4E8B\u9879"),Qi()),c!=="done"&&(f.done=!1,f.completedAt=null,f.pinnedToday=c==="doing"))}),_c()}};document.addEventListener("pointermove",o),document.addEventListener("pointerup",a)})})}function zd(n,t=!1){n=n.trim(),n&&(se(e=>e.tasks.unshift({id:Xe(),title:n,project:"\u65E5\u5E38",priority:0,due:t?Ne():null,tags:[],done:!1,note:"",subtasks:[],createdAt:Date.now(),completedAt:null,pinnedToday:t,order:-Date.now()})),Qi())}function Tg(n){let t=Ga(n);if(!t)return;let e=!t.done;se(i=>{let s=i.tasks.find(r=>r.id===n);s.done=e,s.completedAt=e?Date.now():null}),e?(Ho(2,"\u5B8C\u6210\u4E8B\u9879"),fn(Math.floor(Math.random()*5))):Qi()}function Eg(n){let t=Ga(n);if(!t)return;let e=Et.tasks.indexOf(t);Va("\u5220\u9664\u4E8B\u9879",()=>Et.tasks.splice(Math.min(e,Et.tasks.length),0,t)),se(i=>{i.tasks=i.tasks.filter(s=>s.id!==n)}),mi(),Tn(`\u5DF2\u5220\u300C${t.title.slice(0,12)}\u300D`,{undo:!0,seal:"\u5220"}),lr?.kind==="task"&&lr.id===n&&jo()}var Br=0,Cs=[];function Ag(){Jt("#palette").hidden=!1,Jt("#palette-scrim").hidden=!1,Jt("#palette-input").value="",Dg(""),setTimeout(()=>Jt("#palette-input").focus(),30)}function Xa(){Jt("#palette").hidden=!0,Jt("#palette-scrim").hidden=!0}function Dg(n){Cs=[];let t=n.trim();if(t&&(Cs.push({kind:"capture",label:`\u6536\u96C6\u300C${t}\u300D\u5165\u8BF8\u4E8B`,hint:"\u21B5 \u843D\u7B14",run:()=>{zd(t),Tn("\u5DF2\u6536\u96C6\u5165\u8BF8\u4E8B",{seal:"\u6536"}),ii("tasks")}}),Cs.push({kind:"capture",label:`\u6536\u96C6\u300C${t}\u300D\u4E3A\u7B14\u58A8`,hint:"\u65B0\u7BC7",run:()=>{let i=Xe();se(s=>s.notes.unshift({id:i,title:t.slice(0,30),body:t,tags:["\u968F\u8BB0"],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),ii("notes"),ar(i)}})),[["\u524D\u5F80 \xB7 \u4ECA\u65E5",()=>ii("today")],["\u524D\u5F80 \xB7 \u8BF8\u4E8B",()=>ii("tasks")],["\u524D\u5F80 \xB7 \u7B14\u58A8",()=>ii("notes")],["\u524D\u5F80 \xB7 \u4FEE\u884C",()=>ii("habits")],["\u524D\u5F80 \xB7 \u89C2\u7167",()=>ii("stats")],["\u8FDB\u5165\u7075\u8D28\u7A7A\u95F4",()=>document.getElementById("enter-space").click()],["\u65B0\u5EFA\u7B14\u58A8",()=>{let i=Xe();se(s=>s.notes.unshift({id:i,title:"\u65E0\u9898",body:"",tags:[],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),ii("notes"),ar(i)}],["\u5BFC\u51FA\u5168\u90E8\u6570\u636E",()=>{Ed(),Tn("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD",{seal:"\u5B58"})}]].forEach(([i,s])=>{(!t||i.includes(t))&&Cs.push({kind:"cmd",label:i,run:s})}),t){let i=t.toLowerCase();Et.tasks.filter(s=>s.title.toLowerCase().includes(i)).slice(0,5).forEach(s=>Cs.push({kind:"task",label:s.title,hint:s.done?"\u5DF2\u6210":s.project,run:()=>{ii("tasks"),or(s.id)}})),Et.notes.filter(s=>(s.title+s.body).toLowerCase().includes(i)).slice(0,4).forEach(s=>Cs.push({kind:"note",label:s.title,hint:"\u7B14\u58A8",run:()=>{ii("notes"),ar(s.id)}}))}Br=0,Fd()}function Fd(){Jt("#palette-list").innerHTML=Cs.map((n,t)=>`
    <div class="pal-item ${t===Br?"sel":""}" data-pal="${t}">
      <span class="kind ${n.kind}">${{capture:"\u6536\u96C6",cmd:"\u6307\u4EE4",task:"\u4E8B",note:"\u7B14"}[n.kind]}</span>
      <span>${Ce(n.label)}</span>${n.hint?`<span class="hint">${Ce(n.hint)}</span>`:""}
    </div>`).join("")||'<div class="empty" style="padding:20px">\u65E0\u5339\u914D</div>'}function Cg(n){let t=Cs[n];t&&(Xa(),t.run())}function kg(){let n=new Date;Jt("#today-date").textContent=`${n.getFullYear()} \u5E74 ${n.getMonth()+1} \u6708 ${n.getDate()} \u65E5 \xB7 \u5468${Kc[n.getDay()]}`,document.querySelectorAll(".rail-item").forEach(t=>t.onclick=()=>{ii(t.dataset.view),Qi()}),Jt("#main").addEventListener("click",t=>{let e=t.target,i=e.closest("[data-act]")?.dataset.act;if(i==="goto-tasks")return ii("tasks");if(i==="goto-habits")return ii("habits");if(i==="bulk-toggle")return Jo=!Jo,Ai.clear(),Ei();if(i==="new-task"){zd("\u65B0\u7684\u4E8B",!0),Ei();let m=Jt("#task-list .task-row");m&&or(m.dataset.id);return}if(i==="new-note"){let m=Xe();se(S=>S.notes.unshift({id:m,title:"\u65E0\u9898",body:"",tags:[],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),Od(),ar(m);return}let s=e.closest("[data-check]");if(s)return Tg(s.dataset.check);let r=e.closest("[data-pin]");if(r){se(m=>{let S=m.tasks.find(_=>_.id===r.dataset.pin);S.pinnedToday=!S.pinnedToday}),Qi();return}let o=e.closest("[data-del]");if(o)return Eg(o.dataset.del);let a=e.closest("[data-open]");if(a)return or(a.dataset.open);let l=e.closest("[data-note]");if(l)return ar(l.dataset.note);let c=e.closest("[data-habit]");if(c){let m=c.dataset.habit,S=Ne(),_=Et.habits.find(v=>v.id===m),b=!_.checks[S];se(v=>{let M=v.habits.find(A=>A.id===m);b?M.checks[S]=!0:delete M.checks[S]}),b?(Ho(1,"\u4FEE\u884C\u6253\u5361"),fn(3),Tn(`\u300C${_.name}\u300D\u4ECA\u65E5\u5DF2\u4FEE \xB7 \u7075\u5C18 +1`,{seal:"\u4FEE"})):Qi();return}let h=e.closest("[data-habit-del]");if(h){let m=h.dataset.habitDel,S=Et.habits.findIndex(b=>b.id===m),_=Et.habits[S];Va("\u5220\u9664\u4FEE\u884C",()=>Et.habits.splice(Math.min(S,Et.habits.length),0,_)),se(b=>{b.habits=b.habits.filter(v=>v.id!==m)}),Tn(`\u5DF2\u5220\u4FEE\u884C\u300C${_.name}\u300D`,{undo:!0,seal:"\u5220"});return}let f=e.closest("[data-habit-edit]");if(f){let m=Et.habits.find(S=>S.id===f.dataset.habitEdit);Bd(`<div class="drawer-h"><h3>\u4FEE\u884C</h3><button class="btn ghost small" data-drawer-close>\u2715</button></div>
        <div class="drawer-body"><div class="field"><label>\u540D \u76EE</label><input type="text" id="d-hname" value="${Ce(m.name)}" maxlength="24"></div></div>
        <div class="drawer-foot"><span style="flex:1"></span><button class="btn cinnabar" data-drawer-close>\u6536\u7B14</button></div>`,{kind:"habit",id:m.id});return}let u=e.closest("[data-preset]");if(u){le.preset=+u.dataset.preset,le.total=le.left=le.preset*60,le.running=!1,se(m=>m.focus.preset=le.preset,{silent:!0}),Nd();return}if(e.closest("#focus-toggle"))return oS();if(e.closest("#focus-reset")){le.running=!1,le.left=le.total,Qc(),Qi();return}let p=e.closest("[data-status]");if(p)return As.status=p.dataset.status,Ei();let x=e.closest("[data-vm]");if(x)return qa=x.dataset.vm,Ei();let y=e.closest("[data-bulk-act]");if(y){let m=y.dataset.bulkAct;if(m==="clear")return Ai.clear(),Ei();if(m==="done"){let S=0;se(_=>_.tasks.forEach(b=>{Ai.has(b.id)&&!b.done&&(b.done=!0,b.completedAt=Date.now(),S++)})),S&&(Ho(S*2,"\u6279\u91CF\u5B8C\u6210"),fn(4)),Ai.clear(),Tn(`\u6279\u91CF\u5B8C\u6210 ${S} \u4EF6 \xB7 \u7075\u5C18 +${S*2}`,{seal:"\u6210"});return}if(m==="del"){let S=Et.tasks.filter(_=>Ai.has(_.id));Va("\u6279\u91CF\u5220\u9664",()=>Et.tasks.push(...S)),se(_=>{_.tasks=_.tasks.filter(b=>!Ai.has(b.id))}),Tn(`\u5DF2\u5220 ${S.length} \u4EF6`,{undo:!0,seal:"\u5220"}),Ai.clear();return}}let g=e.closest("[data-pal]");if(g)return Cg(+g.dataset.pal)}),Jt("#main").addEventListener("change",t=>{let e=t.target;if(e.id==="f-project"&&(As.project=e.value,Ei()),e.id==="f-priority"&&(As.priority=e.value,Ei()),e.id==="f-sort"&&(As.sort=e.value,Ei()),e.id==="f-views"){if(e.value==="__save"){let i=`\u89C6\u56FE ${Et.savedViews.length+1}`;se(s=>s.savedViews.push({id:Xe(),name:i,filter:{...As}})),Tn(`\u5DF2\u4FDD\u5B58\u300C${i}\u300D`,{seal:"\u5B58"})}else if(e.value){let i=Et.savedViews.find(s=>s.id===e.value);i&&(As={q:"",status:"all",project:"all",priority:"all",sort:"manual",...i.filter},Ei())}}e.id==="focus-task"&&(le.taskId=e.value),e.dataset.bulk!==void 0&&(e.checked?Ai.add(e.dataset.bulk):Ai.delete(e.dataset.bulk),Ei())}),Jt("#main").addEventListener("input",t=>{if(t.target.id==="task-q"){As.q=t.target.value,Ei();let e=Jt("#task-q");e.focus(),e.setSelectionRange(e.value.length,e.value.length)}if(t.target.id==="note-q"){Jc=t.target.value,Od();let e=Jt("#note-q");e.focus(),e.setSelectionRange(e.value.length,e.value.length)}}),Jt("#main").addEventListener("keydown",t=>{if(t.key==="Enter"){if(t.target.id==="task-add"||t.target.id==="today-add"){let e=t.target.id;zd(t.target.value,e==="today-add"),Zo(!0);let i=document.getElementById(e);i&&(i.value="",i.focus())}if(t.target.id==="habit-add"){let e=t.target.value.trim();if(!e)return;se(s=>s.habits.push({id:Xe(),name:e,createdAt:Date.now(),checks:{}})),Zo(!0);let i=document.getElementById("habit-add");i&&(i.value="",i.focus()),fn(1),Tn(`\u5DF2\u7ACB\u4FEE\u884C\u300C${e}\u300D`,{seal:"\u4FEE"})}}}),Jt("#drawer").addEventListener("click",t=>{let e=t.target;if(e.closest("[data-drawer-close]"))return jo();if(!lr)return;let{kind:i,id:s}=lr;if(i==="task"){if(!Ga(s))return;let o=e.closest("[data-subcheck]");if(o){se(l=>{let h=l.tasks.find(f=>f.id===s).subtasks.find(f=>f.id===o.dataset.subcheck);h.done=!h.done}),Qi(),or(s);return}let a=e.closest("[data-subdel]");if(a){se(l=>{let c=l.tasks.find(h=>h.id===s);c.subtasks=c.subtasks.filter(h=>h.id!==a.dataset.subdel)}),or(s);return}if(e.closest("#d-subadd")){se(l=>l.tasks.find(c=>c.id===s).subtasks.push({id:Xe(),title:"\u5B50\u4E8B",done:!1})),or(s),setTimeout(()=>{let l=document.querySelectorAll("[data-subtitle]");l[l.length-1]?.select()},40);return}if(e.closest("#d-pin")){se(l=>{let c=l.tasks.find(h=>h.id===s);c.pinnedToday=!c.pinnedToday}),or(s);return}if(e.closest("#d-done")){Tg(s),or(s);return}if(e.closest("#d-del"))return Eg(s)}if(i==="note"){let r=Wc(s);if(!r)return;if(e.closest("#d-pin-note")){se(l=>{let c=l.notes.find(h=>h.id===s);c.pinned=!c.pinned}),ar(s);return}if(e.closest("#d-ndel")){let l=Et.notes.indexOf(r);Va("\u5220\u9664\u7B14\u58A8",()=>Et.notes.splice(Math.min(l,Et.notes.length),0,r)),se(c=>{c.notes=c.notes.filter(h=>h.id!==s)}),jo(),Tn(`\u5DF2\u5220\u300A${r.title.slice(0,12)}\u300B`,{undo:!0,seal:"\u5220"});return}if(e.closest("#d-edit-tab")){Jt("#d-preview").hidden=!0,Jt("#d-nbody").hidden=!1,Jt("#d-edit-tab").classList.add("active"),Jt("#d-prev-tab").classList.remove("active");return}if(e.closest("#d-prev-tab")){Jt("#d-preview").innerHTML=aS(Jt("#d-nbody").value),Jt("#d-preview").hidden=!1,Jt("#d-nbody").hidden=!0,Jt("#d-prev-tab").classList.add("active"),Jt("#d-edit-tab").classList.remove("active");return}let o=e.closest("[data-wiki]");if(o){let l=o.dataset.wiki,c=Et.notes.find(h=>h.title===l);if(!c){let h=Xe();se(f=>f.notes.unshift({id:h,title:l,body:`# ${l}

`,tags:[],pinned:!1,createdAt:Date.now(),updatedAt:Date.now()})),c=Wc(h)}ar(c.id);return}let a=e.closest("[data-open-note]");if(a)return ar(a.dataset.openNote)}i==="habit"&&e.closest("[data-drawer-close]")&&jo()}),Jt("#drawer").addEventListener("change",t=>{if(!lr)return;let{kind:e,id:i}=lr,s=t.target;if(e==="task"){let r={"d-title":"title","d-project":"project","d-due":"due","d-note":"note"};r[s.id]&&se(o=>{let a=o.tasks.find(l=>l.id===i);a[r[s.id]]=s.value}),s.id==="d-priority"&&se(o=>{o.tasks.find(a=>a.id===i).priority=+s.value}),s.id==="d-tags"&&se(o=>{o.tasks.find(a=>a.id===i).tags=s.value.split(/[，,]/).map(a=>a.trim()).filter(Boolean)}),s.dataset.subtitle&&se(o=>{let a=o.tasks.find(l=>l.id===i);a.subtasks.find(l=>l.id===s.dataset.subtitle).title=s.value})}e==="note"&&(s.id==="d-ntitle"&&se(r=>{let o=r.notes.find(a=>a.id===i);o.title=s.value||"\u65E0\u9898",o.updatedAt=Date.now()}),s.id==="d-ntags"&&se(r=>{let o=r.notes.find(a=>a.id===i);o.tags=s.value.split(/[，,]/).map(a=>a.trim()).filter(Boolean),o.updatedAt=Date.now()}),s.id==="d-nbody"&&se(r=>{let o=r.notes.find(a=>a.id===i);o.body=s.value,o.updatedAt=Date.now()})),e==="habit"&&s.id==="d-hname"&&se(r=>{r.habits.find(o=>o.id===i).name=s.value||"\u4FEE\u884C"})}),Jt("#drawer-scrim").onclick=jo,Jt("#search-btn").onclick=Ag,Jt("#palette-scrim").onclick=Xa,Jt("#palette-input").addEventListener("input",t=>Dg(t.target.value)),Jt("#palette-input").addEventListener("keydown",t=>{t.key==="ArrowDown"&&(t.preventDefault(),Br=Math.min(Br+1,Cs.length-1),Fd()),t.key==="ArrowUp"&&(t.preventDefault(),Br=Math.max(Br-1,0),Fd()),t.key==="Enter"&&(t.preventDefault(),Cg(Br)),t.key==="Escape"&&Xa()}),document.addEventListener("keydown",t=>{(t.ctrlKey||t.metaKey)&&t.key.toLowerCase()==="k"&&(t.preventDefault(),Jt("#palette").hidden?Ag():Xa()),t.key==="Escape"&&(Jt("#palette").hidden?Jt("#drawer").hidden||jo():Xa())}),Jt("#export-btn").onclick=()=>{Ed(),Tn("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD",{seal:"\u5B58"})},Jt("#import-btn").onclick=()=>Jt("#import-file").click(),Jt("#import-file").onchange=async t=>{let e=t.target.files[0];if(e){try{await pg(e),Tn("\u6570\u636E\u5DF2\u5BFC\u5165",{seal:"\u6536"}),Zo()}catch{Tn("\u5BFC\u5165\u5931\u8D25\uFF1A\u6587\u4EF6\u683C\u5F0F\u4E0D\u7B26",{seal:"\u8BEF"})}t.target.value=""}},hg(()=>{Zo(),Ko()}),Nd(),Ko()}function Ko(){Jt("#dust-count").textContent=Et.dust;let n=Jt("#dust-count-space");n&&(n.textContent=Et.dust)}document.addEventListener("dust",n=>{Ko();let t=Jt("#dust-pill");t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")});var pf={};X0(pf,{gameBridge:()=>US,initScene:()=>gu,isReady:()=>xu,launchWorry:()=>df,resize:()=>ks,suspend:()=>cf,update:()=>ff});function Ug(n,t){let e=new ae({color:2300708,map:t,transparent:!0,opacity:.65,depthWrite:!1}),i=jc(n,e,{gift:"\u666E\u901A"},0),{root:s,body:r,ball:o,eyes:a,shadow:l}=i;s.name="\u6843\u82B1\u4F34\u4FA3",s.visible=l.visible=!1,s.scale.setScalar(.94),o.material=o.material.clone(),o.material.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
      float edge = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),2.1);
      float key = smoothstep(-.65,.85,dot(normal,normalize(vec3(-.6,.85,.2))));
      outgoingLight += vec3(.62,.21,.27)*edge*(.16+.84*key);
      #include <opaque_fragment>`)};let c=o.material,h=new Qt;h.position.set(.227,.746,.034),h.rotation.set(.32,0,-.54),r.add(h);let f=new en(1,10,8);function u(m,S,_,b,v,M,A,D){let w=new Zt(f,new In({color:S,emissive:S,emissiveIntensity:.31,roughness:.86}));return w.position.set(_,b,v),w.scale.set(M,A,D),m.add(w),w}for(let m=0;m<5;m++){let S=m*Math.PI*.4,_=u(h,m%2?16760250:16094110,.085*Math.sin(S),.022,.085*Math.cos(S),.06,.04,.086);_.rotation.y=S}u(h,16760674,0,.061,0,.052,.043,.052);let p=W(0,1,0);function x(m){m.adopt(i)}function y(m){i.leader=m?.host||m||null,i.distant=!i.leader,i.distant&&(s.visible=l.visible=!1,i.circle=null,i.warp=!0)}function g(m,S=!1){if(!i.distant){if(wd.uniforms.time.value=m,o.material=i.shading?wd:c,i.wall&&s.quaternion.setFromUnitVectors(p,i.wall),i.shading){r.scale.set(1.05,1.06+.045*Math.sin(m*5+i.phase),1.05),r.position.y=.07+.028*Math.sin(m*6+i.phase),i.shadowDir&&(r.rotation.y=Math.atan2(i.shadowDir.x*i.sign,i.shadowDir.z)),l.visible=!1;return}S&&(r.position.y=0),h.rotation.z=-.54+.09*(r.position.y/.16)}}return{root:s,shadow:l,pet:i,bind:x,follow:y,update:g}}function Ng(n,t){let e=new Qt;n.add(e);let i=new vn(1,1),s=new Ms(1,0),r=new $n(1),o=null,a=[],l=new Map;function c(b,v,M,A,D,w,E,P,T){l.has(M)||l.set(M,new ae({color:M}));let k=new Zt(v,l.get(M));return k.position.set(A,D,w),k.scale.set(E,P,T),b.add(k),k}let h=[];function f(b,v,M,A,D,w,E){let P=new Zt(i,new ae({map:t,transparent:!0,depthWrite:!1}));P.scale.set(A,D,1),e.add(P),h.push({x:b,y:v,z:M,w:A,h:D,m:P,rate:w,kind:E})}for(let b=0;b<32;b++){let v=b*2.4,M=30+b%4*28;f(M*Math.cos(v),b%3===0?Nt+.7:3+b%6*3,M*Math.sin(v),63+b%3*18,7+b%4,.09,"hill")}for(let b=0;b<12;b++)f(62+3*Math.cos(b),-10,9+b%4,6,6,.24,"spray"),f(-77+b%3*6-6,2,b%2?28:11,4,5,.12,"smoke"),f(-43+6*Math.cos(b),4,-15+7*Math.sin(b),14,3,.07,"grove"),f(137+b*5,Nt+.5,-11,40,4,.11,"shore");let u=new Fe,p=new Ye(new Float32Array(108),3);u.setAttribute("position",p);let x=new cc(u,new La({color:3228484,transparent:!0,opacity:.8}));x.frustumCulled=!1,e.add(x);for(let b=0;b<3;b++){let v=new Qt;e.add(v),c(v,s,16315874,0,0,0,.76,.31,.31),c(v,s,16447975,.91,.08,0,.65,.09,.09),c(v,s,12011060,1.49,.14,0,.16,.12,.11),c(v,r,3882556,1.8,.09,0,.34,.058,.05);let M=[];for(let A of[-1,1]){let D=new Qt;v.add(D),M.push(D),c(D,s,16775143,0,0,A*.7,.49,.102,.94),c(D,r,2437433,-.23,0,1.51*A,.34,.08,.62),c(v,r,4272435,-1.13,0,A*.09,.65,.03,.03)}a.push(A=>{let D=A*.12+b*.29;v.position.set(-67+15*Math.sin(D),-5+b+Math.cos(D*3),92+15*Math.cos(D)),v.rotation.y=D,M[0].rotation.x=-(M[1].rotation.x=.51*Math.sin(A*3+b))})}let y=new Qt;e.add(y),c(y,s,5452066,0,.22,0,3.3,.61,.81),c(y,r,4601126,0,2.6,0,.094,2.66,.12);for(let b=0;b<6;b++)c(y,s,14259553,.26,1.42+b*.62,0,1.92-b*.14,.51,.23);a.push(b=>{y.position.set(164+12*Math.cos(.085*b),Nt+.09*Math.cos(b*2),-27+12*Math.sin(.085*b)),y.rotation.y=-.085*b-1.57});let g=new Qt;e.add(g);for(let b=0;b<8;b++){let v=new Qt;g.add(v),c(v,s,16115660,0,0,0,.17,.084,.44),c(v,s,14971962,0,.045,.15,.15,.074,.22);let M=c(v,r,13264176,0,0,-.42,.17,.05,.19),A=new Zt(new fi(.967,1,32),new ae({transparent:!0,depthWrite:!1,color:16383999}));A.rotation.x=-Math.PI/2,g.add(A),a.push(D=>{let w=D*.43+b*.78,E=3+b*.65;if(v.position.set(-4+E*Math.cos(w),-8.925,60+E*Math.sin(w)),v.rotation.y=-w,o){let T=o.x-v.position.x,k=o.z-v.position.z,I=.93-.13*Math.cos(D+b);v.position.x+=T*I+1.5*Math.cos(w),v.position.z+=k*I+1.5*Math.sin(w),v.rotation.y=Math.atan2(o.x-v.position.x,o.z-v.position.z)}M.rotation.y=.45*Math.sin(D*6+b);let P=(D*.28+b*.18)%1;A.position.set(-4+E*Math.cos(w-P*1.53),-8.89,60+E*Math.sin(w-P*1.53)),o&&(A.position.x=v.position.x,A.position.z=v.position.z),A.scale.setScalar(.14+P*1.17),A.material.opacity=.55*(1-P)})}for(let b=0;b<7;b++){let v=new Qt;e.add(v),v.position.set(-86+b*3,3,19),c(v,r,6308660,0,-.4,0,.035,.49,.035),c(v,s,13127983,0,-1,0,.32,.48,.32),c(v,r,16757338,0,-1.65,0,.06,.33,.06),a.push(M=>v.rotation.z=.18*Math.sin(M*1.8+b*.48))}let m=new Ue(r,new ae,140),S=new Re,_=new Wt;return m.frustumCulled=!1,e.add(m),function(v,M,A,D,w,E,P){if(e.visible=!w,w)return;let T=D.universe==="night",k=D.universe==="rain",I=D.fog??.5,G=A.distanceTo(jt.maple.p)<23,K=A.distanceTo(jt.snow.p)<25||A.z<-128;for(let{x:V,y:j,z:tt,w:z,h:C,m:N,rate:O,kind:H}of h){let Z=H==="smoke"||H==="spray",pt=(v*O+tt*.17+V*.63+200)%1;N.visible=Math.hypot(V-A.x,tt-A.z)<(E?52:98)&&I>0,N.visible&&(N.position.set(V+(Z?1:8)*Math.sin(v*O+tt),j+(Z?pt*5:Math.sin(v*O*2+V)),tt),N.quaternion.copy(M.quaternion),N.material.color.setHex(T?9483722:16776689),N.material.opacity=(Z?.59*Math.sin(pt*Math.PI):.42)*I*(k?1.55:1),Z&&N.scale.set(z*(.42+pt),C*(.36+pt),1))}o=P?.d.gift==="\u5FA1\u6C34"&&P.p.distanceTo(jt.lotusLake.p)<12?P.p:null;for(let V of a)V(v);g.visible=A.distanceTo(jt.lotusLake.p)<44,x.visible=!T,x.position.set(-39+v*2.3%78,14+Math.cos(v*.4),-22);for(let V=0;V<9;V++){let j=V*1.2,tt=Math.sin(v*.86+V*.5)+j*.25,z=V%2?V:-V;for(let C=0;C<4;C++){let N=C===0?-1:C===3?1:0;p.setXYZ(V*4+C,j+.57*N,tt+Math.abs(N)*(.18+.22*Math.sin(v*4+V)),z+N*.2)}}p.needsUpdate=!0,m.count=E?38:112;for(let V=0;V<m.count;V++){let j=(v*(K?.093:.067)+V*.678)%1,tt=v*.71+V*2.4;S.position.set(A.x+12*Math.sin(V*73)+.93*Math.sin(tt),A.y+(T?1.5+Math.sin(tt)*1.5:(1-j)*12-2),A.z+11*Math.cos(V*17)+Math.cos(tt)),S.rotation.set(tt,2*tt,Math.sin(tt)),S.scale.setScalar(T?.044:K?.037:.063),!T&&!K&&S.scale.multiply(W(1,.29,2.28)),S.updateMatrix(),m.setMatrixAt(V,S.matrix),m.setColorAt(V,_.setHex(T?16768890:K?16252926:G?12934191:k?11523784:V%3?8888954:14396513))}m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=!0}}var uS="\u7AF9\u98CE\u94C3 \u58A8\u77F3 \u5C0F\u706F\u7B3C \u7EA2\u67AB\u679D \u94DC\u98CE\u94C3 \u96EA\u677E \u4E91\u7EB9\u706F \u661F\u5C51 \u661F\u76D8 \u9752\u77F3 \u6D77\u87BA \u8336\u679D \u6C34\u7389 \u7AF9\u7B1B \u56DE\u6F9C\u77F3 \u6C34\u6676 \u8424\u77F3 \u82A6\u7A57 \u83B2\u84EC \u6708\u955C".split(" "),si=new Map(Vn.map((n,t)=>[n[0],{row:n,name:n[5],item:n[7]||uS[t]}])),Og=[["port","\u6211\u8FD8\u6CA1\u5750\u8FC7\u8239\u3002\u4E00\u8D77\u53BB\u770B\u770B\u6D77\u4E0A\u7684\u706F\u5854\u5427\u3002"],["cloud","\u542C\u8BF4\u4E91\u91CC\u4E5F\u6709\u9CB8\u9C7C\u3002\u5B83\u7684\u5C3E\u5DF4\u4F1A\u626B\u5230\u4E91\u5417\uFF1F"],["grove","\u6211\u60F3\u8EB2\u5230\u90A3\u628A\u6700\u5927\u7684\u8611\u83C7\u4F1E\u4E0B\u9762\u3002"],["palace","\u60F3\u6F5C\u5230\u6C34\u5E95\uFF0C\u770B\u770B\u5BAB\u6BBF\u91CC\u7684\u706F\u662F\u8C01\u70B9\u7684\u3002"],["aurora","\u966A\u6211\u53BB\u51B0\u539F\u7B49\u4E00\u7B49\uFF0C\u4F1A\u52A8\u7684\u5149\u5C31\u8981\u6765\u4E86\u3002"],["town","\u60F3\u6CBF\u7740\u957F\u8857\u8D70\u4E00\u5708\uFF0C\u6570\u6570\u6A90\u4E0B\u7684\u706F\u7B3C\u3002"],["reed","\u98CE\u5439\u82A6\u82C7\u7684\u65F6\u5019\uFF0C\u6211\u60F3\u85CF\u5728\u91CC\u9762\u3002"],["mill","\u60F3\u770B\u6728\u8F6E\u628A\u6C34\u9001\u5230\u9AD8\u5904\u53BB\u3002"],["bone","\u8DDF\u6211\u53BB\u770B\u770B\uFF0C\u4E00\u5934\u9CB8\u80FD\u6709\u591A\u5927\uFF1F"],["spa","\u6211\u60F3\u628A\u811A\u4E2B\u4F38\u8FDB\u5192\u7740\u767D\u6C14\u7684\u6C60\u5B50\u91CC\u3002"],["lotusLake","\u6211\u60F3\u4ECE\u83B2\u82B1\u6B63\u4E2D\u95F4\u8DF3\u8D77\u6765\u3002"],["temple","\u4ECE\u6700\u9AD8\u7684\u5C4B\u6A90\u4E0B\uFF0C\u80FD\u4E0D\u80FD\u770B\u89C1\u5BB6\u91CC\u7684\u6811\uFF1F"]],hS={cloud:"\u4E91\u9CB8\u8FC7\u6E21",aurora:"\u51B0\u539F\u6D41\u5149",fire:"\u767E\u706F\u6D6E\u6C34",star:"\u661F\u8F68\u76F8\u9022",bamboo:"\u7AF9\u53F6\u96E8",palace:"\u9C7C\u7FA4\u5165\u6BBF"},dS={pool:["\u7011\u540E\u7684\u56DE\u58F0",0,8],grove:["\u4F1E\u4E0B\u5FAE\u5149",0,-10],bone:["\u9CB8\u9AA8\u957F\u5ECA",4,7],town:["\u706F\u5E02\u5C3D\u5934",8,0]},Vd=n=>document.querySelector(n),Rs=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function cr(){return Et.journal||(Et.journal={visits:{},wishes:[],display:[],finds:{},turn:0}),Et.journal}function fS(n){return n.blobs.filter(t=>!t.local&&!t.pet)}function tu(n){return n.d.name||n.d.gift+"\u56E2\u5B50 \xB7 "+(n.i+1)}function eu(n){let t=cr(),[e,i]=Og[t.turn%Og.length],s=fS(n);return{id:e,line:i,b:s[(t.turn*5+2)%Math.min(12,s.length)]}}function Fg(n,t){let e=eu(t);return e.id===n?e.b:null}function pS(n,t,e){let i=cr(),s=eu(t),r=si.get(n),o=n===s.id&&s.b.sign===1&&s.b.p.distanceTo(jt[n].p)<r.row[4]+1,a=!i.visits[n];if(!(!a&&!o))return se(()=>{a&&(i.visits[n]={date:Ne(),who:tu(e)}),o&&(i.wishes.push({id:n,friend:s.b.d.id,name:tu(s.b),date:Ne(),line:s.line}),i.turn++),a&&i.display.length<5&&i.display.push(n)},{silent:!0}),o&&(s.b.squish=.45,t.burst(s.b.p,16764535)),(o?tu(s.b)+" \u7684\u5FC3\u613F\u5B9E\u73B0\u4E86":"\u521D\u5230"+r.name)+(a?" \xB7 \u6536\u4E0B\u4E86"+r.item:"")}function Bg(n){let t=cr().wishes.filter(e=>e.friend===n.d.id).at(-1);return t?"\u8FD8\u8BB0\u5F97\u4E00\u8D77\u53BB"+si.get(t.id)?.name+"\u7684\u90A3\u5929\u3002":""}function zg(n){let t=Vn.findIndex(o=>o[0]===n),e=["cloud","aurora","fire","star","palace","bone","forget"].includes(n),i=e?"#9ebdb7":"#456961",s=e?"#304b53":"#efe6cf",r=(o,a,l)=>'<path opacity="'+a+'" fill="'+i+'" d="M0 187'+Array.from({length:64},(c,h)=>{let f=h+l+t*4;return" L"+h*6+" "+(o+Math.sin(f*.24)*18+Math.sin(f*.83)*5+Math.sin(f*1.5)*3)}).join("")+'V190H0Z"/>';return`<svg class="vista" viewBox="0 0 378 215" aria-hidden="true">
    <rect width="378" height="215" fill="${s}"/>
    <circle cx="265" cy="56" r="26" fill="${e?"#ffecd1":"#cb6445"}"/>
    ${r(86,.18,0)}${r(111,.32,9)}${r(136,.66,20)}
    <path fill="${s}" d="M0 141Q100 148 212 140T378 142V215H0Z"/>
    ${Array.from({length:43},(o,a)=>`<path d="M${a*113%378} ${147+a*19%65}h${4+a*13%45}" stroke="${i}" opacity=".36"/>`).join("")}
    <g stroke="${e?"#f3ddab":"#2d403b"}" fill="none"><path d="M80 55q8 -1 13 5q5 -9 14 -8M111 44q6 1 9 5q4 -6 9 -6M134 62q6 1 8 5q3 -4 9 -5"/></g>
    <g transform="translate(144 167)"><path fill="#382e28" d="M-32 -9Q7 -4 39 -11L27 0H-22Z"/>
    <path d="M-14 -9V-61" stroke="#483d2f" stroke-width="2"/><path d="M-12 -57Q8 -42 9 -19H-12Z" fill="#bc5237"/>
    <circle cx="20" cy="-15" r="9" fill="#192226"/><path stroke="white" stroke-width="3" d="M21 -18v4m5 -4v4"/></g>
    </svg>`}function Vg(n,t,e,i){let s=Vd("#journal"),r=Vd("#leaves"),o=0;function a(f=0){o=f;let u=cr(),p=eu(n),x=si.get(p.id),y=u.wishes.at(-1),g=["\u5C0F\u5FC3\u613F","\u5C71\u6D77\u5FD7","\u5EAD\u4E2D\u98CE\u7269"].map((S,_)=>'<button data-leaf="'+_+'" aria-pressed="'+(_===o)+'">'+S+"</button>").join(""),m="";if(!o)m=`<div class="wish-spread"><div>${zg(p.id)}<h3>${x.name}</h3><p>${x.row[6]}</p></div>
      <section><small>\u4E00\u53EA\u56E2\u5B50\u7684\u5C0F\u5FC3\u613F</small><h3>${Rs(tu(p.b))}</h3>
      <blockquote>\u300C${p.line}\u300D</blockquote>
      <button class="btn cinnabar" id="wish-trip">\u4E00\u8D77\u53BB${x.name}</button>
      <button class="btn ghost" id="wish-next">\u542C\u542C\u522B\u7684\u5FC3\u613F</button>
      <p>${y?"\u4E0A\u56DE\u548C"+Rs(y.name)+"\u4E00\u8D77\u5230\u4E86"+si.get(y.id)?.name+"\u3002":"\u60F3\u53BB\u65F6\u518D\u51FA\u53D1\u3002\u5230\u4E86\u5F53\u5730\uFF0C\u56E2\u5B50\u4F1A\u628A\u98CE\u7269\u634E\u56DE\u5BB6\u3002"}</p></section></div>`;else if(o===1){let S=Object.entries(u.visits).reverse().filter(([_])=>si.has(_));m='<div class="records">'+(S.length?S.map(([_,b])=>{let v=si.get(_);return`<article>${zg(_)}<section><small>${Rs(b.date)} \xB7 ${Rs(b.who)}</small><h3>${v.name}</h3><p>${v.row[6]}</p><button data-travel="${_}">\u518D\u53BB\u770B\u770B\u3000\u2197</button></section></article>`}).join(""):"<p>\u5316\u8EAB\u8D70\u8FDB\u65B0\u5730\u65B9\uFF0C\u6216\u4ECE\u5C71\u6D77\u56FE\u5E26\u4F19\u4F34\u51FA\u53D1\uFF0C\u521D\u89C1\u5C31\u4F1A\u8BB0\u5728\u8FD9\u91CC\u3002\u5355\u7EAF\u8FDC\u773A\u4E0D\u4F1A\u843D\u7B14\u3002</p>")+"</div>",m+="<h3>\u540C\u884C\u4E0E\u5947\u9047</h3>"+[...u.wishes.map(_=>Rs(_.date)+"\u3000"+Rs(_.name)+" \xB7 "+si.get(_.id)?.name+"\u3000\u300C"+Rs(_.line)+"\u300D"),...Object.entries(u.finds).map(([_,b])=>Rs(b)+"\u3000"+Rs(_))].reverse().map(_=>"<p>"+_+"</p>").join(""),Object.keys(u.finds).length||(m+="<p>\u542C\u8BF4\u6C34\u5E18\u6D1E\u6DF1\u5904\uFF0C\u9760\u8FD1\u7011\u5E03\u8FD8\u80FD\u542C\u89C1\u56DE\u58F0\u3002</p>")}else m='<h3>\u5EAD\u4E2D\u9648\u5217</h3><p>\u65C5\u884C\u5E26\u56DE\u7684\u98CE\u7269\u4F1A\u653E\u5728\u5EAD\u9662\u7684\u6728\u67B6\u4E0A\u3002\u70B9\u9009\u53EF\u6536\u8D77\u6216\u6446\u653E\uFF0C\u67B6\u4E0A\u53EF\u653E\u4E94\u4EF6\u3002</p><div class="relics">'+Object.keys(u.visits).filter(S=>si.has(S)).map(S=>'<button aria-pressed="'+u.display.includes(S)+'" data-relic="'+S+'">'+si.get(S).item+" <small>"+si.get(S).name+"</small></button>").join("")+'</div><p id="shelf-info">\u5DE5\u4F5C\u53F0\u4E0A\u5B8C\u6210\u7684\u4E8B\u9879\u4F1A\u5F00\u6210\u82B1\uFF0C\u7B14\u8BB0\u5316\u4F5C\u4E66\u518C\uFF0C\u4ECA\u65E5\u4E13\u6CE8\u70B9\u4EAE\u706F\u706B\u3002</p><button class="btn cinnabar" id="see-home">\u56DE\u5EAD\u9662\u770B\u6728\u67B6</button>';r.innerHTML="<nav>"+g+'</nav><div class="leaf-content">'+m+"</div>",s.open||s.showModal()}s.onclick=f=>{let u=f.target.closest("button");if(f.target===s||u?.id==="journal-close"){s.close();return}if(!u)return;let{leaf:p,travel:x,relic:y}=u.dataset,g=cr();if(p!==void 0&&a(+p),u.id==="wish-next"&&(se(()=>g.turn++,{silent:!0}),a()),(u.id==="wish-trip"||x)&&(s.close(),t(si.get(x||eu(n).id).row,!0)),u.id==="see-home"&&(s.close(),e()),y){let m=g.display.includes(y);if(!m&&g.display.length>=5){Vd("#shelf-info").textContent="\u6728\u67B6\u5DF2\u7ECF\u6446\u6EE1\uFF0C\u5148\u6536\u8D77\u4E00\u4EF6\u5427\u3002";return}se(()=>g.display=m?g.display.filter(S=>S!==y):g.display.concat(y),{silent:!0}),a(o)}};let l="",c=0;function h(f,u,p){if(!f||f.sign<0){l="";return}let x=te(f.p,1,.45),y=x?.s.id;if(!si.has(y)||Math.abs(f.p.y-x.y)>2.1){l="";return}l!==y&&(l=y,c=0);let g=c;if(c+=u,g<.36&&c>=.36){let b=pS(y,n,f);b&&i(b+" \xB7 J \u624B\u8BB0",2900)}let m=dS[y],S=jt[y].p,_=m&&Math.hypot(f.p.x-S.x-m[1],f.p.z-S.z-m[2])<2?m[0]:null;!_&&c>3&&(y!=="star"||p%15<5)&&(_=hS[y]),_&&!cr().finds[_]&&(se(()=>cr().finds[_]=Ne(),{silent:!0}),i("\u5076\u9047 \xB7 "+_+"\u3000\u5DF2\u8BB0\u5165\u624B\u8BB0"),n.burst(f.p,16369808,12))}return{open:a,tick:h}}function Gg(n){let t=new Qt,e=new Bn,i=new en(1,12,8);n.add(t),t.position.set(3.4,0,4.95);let s=new Map;function r(c,h,f,u,p,x,y,g,m=0){s.has(h)||s.set(h,new In({color:h,roughness:.7}));let S=new Zt(c,s.get(h));S.position.set(f,u,p),S.scale.set(x,y,g),S.rotation.z=m,t.add(S)}let o="",a=0;function l(){let c=Date.now();if(c<a)return;a=c+400;let h=new Date(c).setHours(0,0,0,0),f=cr(),u=Math.min(18,Et.tasks.filter(v=>v.done).length),p=Math.min(12,Et.notes?.length||0),x=Math.min(4,Et.focus?.sessions?.filter(v=>v.endedAt>=h).length||0),y=[u,p,x,...f.display].join("/");if(o===y)return;o=y,t.clear();let g=7621430,m=15118165,S=16772559,_=12995632,b=3569770;for(let v of[.14,.72])r(e,g,0,v,0,4.5,.09,.8);for(let v of[-1,1])r(e,g,v*2.12,.43,0,.15,.86,.7),r(i,m,v*2.12,.9,0,.1,.1,.1);for(let v=0;v<p;v++)r(e,[b,_,g][v%3],v*.15-1.82,.39,.05,.13,.39+.09*Math.sin(v),.45);for(let v=0;v<x;v++){let M=.26+v*.48;r(i,m,M,.39,0,.16,.19,.16),r(e,_,M,.58,0,.29,.055,.29)}for(let v=0;v<u;v++){let M=-2.3+v*.26,A=.19+.08*Math.sin(v*4);r(e,b,M,A*.5,.56,.026,A,.026);for(let D=0;D<5;D++)r(i,v%2?S:16750481,M+.065*Math.sin(D*1.26),A+.065*Math.cos(D*1.26),.58,.065,.066,.045);r(i,m,M,A,.62,.033,.033,.035)}f.display.forEach((v,M)=>{let A=(M-(f.display.length-1)*.5)*.79,D=si.get(v)?.item||"";if(r(e,m,A,.8,0,.66,.065,.55),/贝|扇|鳞|羽/.test(D))for(let w=-3;w<=3;w++)r(i,w%2?S:15115134,A+.22*Math.sin(.36*w),.91+.22*Math.cos(.36*w),0,.069,.21,.1,-w*.36);else if(/菇|伞|铃|灯/.test(D))r(e,g,A,1.08,0,.05,.54,.05),r(i,/菇/.test(D)?8421045:_,A,1.28,0,.32,.19,.32),r(i,m,A,1.07,0,.118,.129,.118);else if(/竹|树|松|枝|珊瑚|剑/.test(D))for(let w=-2;w<=2;w++)r(i,/珊瑚|枫/.test(D)?_:b,A+w*.086,1.1,0,.078,.34,.08,-w*.3);else/瓶|船|莲/.test(D)?(r(i,b,A,1.05,0,.24,.24,.24),r(i,S,A,1.29,0,.13,.15,.13)):(r(i,/珠|玉/.test(D)?S:6799034,A,1.09,0,.25,.27,.25),r(i,m,A,1.09,0,.3,.025,.3,.5))})}return{sync:l,rack:t}}function Hg(n){let t=new In({vertexColors:!0,flatShading:!0}),e=[],i=new Wt,s=new ei(384,256),r=new Sn,o=new _e,a=new Xn(W(0,1,0),-Nt),l=-1,c=new an({uniforms:{reflection:{value:s.texture},vp:{value:o},rain:{value:0},time:{value:0},night:{value:0},wake:{value:W()}},transparent:!0,side:De,depthWrite:!1,vertexShader:`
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
        col=mix(col,vec3(.74,.8,.76),smoothstep(160.,365.,distance(cameraPosition,point)));
        gl_FragColor=vec4(col*mix(vec3(1.),vec3(.09,.18,.32),night),.68+.25*fres);
        #include <colorspace_fragment>
      }`});for(let _=0;_<Bi-1;_+=24)for(let b=0;b<_n-1;b+=24){let v=Math.min(_n-b-1,24),M=Math.min(Bi-_-1,24),A=[],D=[],w=[],E=[],P=[];for(let k=0;k<=M;k++)for(let I=0;I<=v;I++){let G=(b+I)*He-we,K=(_+k)*He-Se,V=gi[(_+k)*_n+b+I];A.push(G,V,K),P.push(G,Nt,K),w.push(Nt-V),i.setHex(V<Nt-4?2646635:V<Nt+1.6?14860944:K<-94&&G<22?13032926:G<-170&&K>35?13669738:V>14?8688009:8558444),i.multiplyScalar(.9+.1*Math.sin(G*1.71+K*.97)),D.push(i.r,i.g,i.b);let j=k*(v+1)+I;I<v&&k<M&&E.push(j,j+v+1,j+1,j+1,j+v+1,j+v+2)}let T=new Qt;for(let k of[!1,!0]){if(k&&Math.max(...w)<0)continue;let I=new Fe;I.setAttribute("position",new Me(k?P:A,3)),k?I.setAttribute("depth",new Me(w,1)):I.setAttribute("color",new Me(D,3)),I.setIndex(E),k||I.computeVertexNormals();let G=new Zt(I,k?c:t);T.add(G)}n.add(T),e.push({tile:T,x:(b+v*.5)*He-we,z:(_+M*.5)*He-Se})}let h=new Qt,f=new In({color:7880235,flatShading:!0});function u(_,b,v,M,A,D,w,E=f){let P=new Zt(new Bn(M,A,D),E);P.position.set(_,b,v),P.rotation.x=w,h.add(P)}let p=new ae({color:16761705});u(0,-.16,0,1.26,.26,2.86,0);for(let _ of[-1,1])u(.61*_,.015,0,.09,.34,2.91,0),u(.61*_,.19,0,.11,.033,2.92,0,p),u(0,.055,1.65*_,1.27,.24,.7,-_*.54),u(0,.062,.8*_,1.3,.075,.26,0);u(0,.48,1.64,.048,.78,.048,0),u(0,.93,1.64,.22,.29,.22,0,p),n.add(h);let x=new Ue(new $n(1),new ae,84),y=new Re;x.frustumCulled=!1,n.add(x);for(let _=0;_<84;_++)x.setColorAt(_,i.setHex([16757855,16772576,7329744][Math.floor(_/2)%3]));let g=!1,m=0,S=Array.from({length:9},()=>W());return{update(_,b,v,M,A,D,w){let E=w||v?.p.y<Nt-.85||b.position.y<Nt-.1;g=!!E;let P=A?340:465;for(let{tile:k,x:I,z:G}of e)k.visible=Math.hypot(I-M.x,G-M.z)<P,k.children[1]&&(k.children[1].visible=!E);c.uniforms.time.value=_,c.uniforms.night.value=D?1:0,c.uniforms.wake.value.copy(v?.swim?v.p:W(-600,0,0)),h.visible=!!(v?.boat&&v.root.visible),h.visible&&(h.position.copy(v.p),h.position.y+=.045*Math.sin(_*2.8),h.rotation.set(.04*Math.sin(_*2.4),v.facing,.045*Math.sin(_*2),"YXZ"));let T=v?.swim&&!v.boat&&v.d.gift==="\u5FA1\u6C34";if(x.visible=!!E||T,x.visible){x.count=E?84:18;for(let k=0;k<x.count/2;k++){let I=_*.42+k*.21,G=5+k%8*.83;if(y.position.set(M.x+Math.cos(I)*G,$t(M.y+1+Math.sin(k*3)*2.3,Nt-11,Nt-1),M.z+Math.sin(I)*G),y.rotation.set(.12*Math.cos(I),-I,0),T&&k<S.length){let K=v.facing,V=1+k*.47,j=(k%2?1:-1)*(1.05+.13*k)+.38*Math.cos(_*2+k),tt=y.position.set(v.p.x-V*Math.sin(K)+j*Math.cos(K),Math.min(Nt-.2,v.p.y+.63+.42*Math.sin(_*2+k)),v.p.z-V*Math.cos(K)-j*Math.sin(K)),z=S[k],C=tt.clone().sub(z);C.lengthSq()>18**2?z.copy(tt):z.lerp(tt,1-Math.exp(-(_-m)*(8-k*.47))),y.position.copy(z),y.rotation.y=Math.atan2(C.x,C.z)}y.scale.set(.095,.15,.35),y.updateMatrix(),x.setMatrixAt(k*2,y.matrix),y.translateZ(-.34),y.rotateY(Math.sin(_*8+k)*.6),y.scale.set(.04,.14,.13),y.updateMatrix(),x.setMatrixAt(k*2+1,y.matrix)}m=_,x.instanceMatrix.needsUpdate=!0}},reflect(_,b,v,M){if(c.uniforms.rain.value=M&&!g?1:0,!c.uniforms.rain.value||_-l<.11)return;l=_,r.copy(v),r.position.y=2*Nt-v.position.y;let A=v.getWorldDirection(W());A.y*=-1,r.up.y*=-1,r.lookAt(r.position.clone().add(A)),r.updateMatrixWorld(),o.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let D=b.clippingPlanes;b.clippingPlanes=[a];for(let{tile:w}of e)w.children[1]&&(w.children[1].visible=!1);b.setRenderTarget(s),b.render(n,r),b.setRenderTarget(null);for(let{tile:w}of e)w.children[1]&&(w.children[1].visible=!0);b.clippingPlanes=D},get underwater(){return g}}}var nu={mist:"\u9752\u7EFF\u5C71\u6C34",line:"\u58A8\u97F5",rain:"\u70DF\u96E8\u6C5F\u5357",night:"\u6708\u4E0B\u4E39\u9752"},$a=[["bleed","\u7B14\u8FF9\u6655\u67D3",0,1,.05,.56],["ink","\u58A8\u8272\u6D53\u5EA6",0,1,.05,.76],["fog","\u4E91\u96FE\u6D53\u5EA6",0,1,.05,.5],["pigment","\u8272\u5F69\u6D53\u5EA6",0,1.6,.05,1],["brush","\u62D6\u5C3E\u957F\u5EA6",.3,3,.1,1],["fade","\u6D88\u6563\u65F6\u95F4\uFF08\u79D2\uFF09",.5,12,.5,3]],Gd=Object.fromEntries($a.map(([n,,,,,t])=>[n,t]));function qg(n,t,e){let i=new ei(1,1,{minFilter:xn,magFilter:xn}),s=new Ro,r=new Co(-1,1,1,-1,0,1),o={src:{value:i.texture},clock:{value:0},style:{value:0}};for(let l of["pigment","ink"])o[l]={value:1};let a=new an({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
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
    }`});return s.add(new Zt(new vn(2,2),a)),function(c,h,f){let{width:u,height:p}=n.domElement,x=f==="high"||f!=="low"&&u*p<=21e5,y=n.capabilities.isWebGL2&&x?4:0;i.samples!==y&&(i.dispose(),i.samples=y),(u!==i.width||p!==i.height)&&i.setSize(u,p),o.clock.value=c,o.style.value=Object.keys(nu).indexOf(h.universe);for(let g of["pigment","ink"])o[g].value=h[g]??Gd[g];n.setRenderTarget(i),n.render(t,e),n.setRenderTarget(null),n.render(s,r)}}var Wg={\u666E\u901A:4542539,\u5FA1\u98CE:2655861,\u5FA1\u91D1:13996067,\u9041\u5F71:3283012,\u5FA1\u6C34:1474458,\u7A7A\u95F4:10237224};function Xg(n){let e=new vn(1,1),i=new Zs(new Float32Array(12288*4),4);e.setAttribute("stamp",i);let s=new an({uniforms:{bleed:{value:Gd.bleed}},transparent:!0,depthWrite:!1,side:De,vertexShader:`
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
      }`}),r=new Ue(e,s,12288),o=new Re,a=new Wt;r.setColorAt(0,a);let l=[r.instanceMatrix,r.instanceColor,i];for(let g of l)g.setUsage(Ji);r.frustumCulled=!1,r.count=0,r.renderOrder=3,n.add(r);let c=new WeakMap,h=[],f=[],u=0;function p(g,m,S,_,b,v,M,A,D,w=0,E=0){let P=A?f:h;A&&P.length>=8192&&P.splice(0,256),P.push({p:g.clone(),w:m,l:S,angle:_,alpha:b,kind:v,c:M,slope:w,drift:E,seed:Math.random()*51,born:u,life:D})}function x(g,m,S,_,b=!1){p(g,.98,.98,.19,.82,b?2:3,m,S,_);for(let v=0;v<7;v++){let M=v*2.4,A=.28+Math.random()*.53,D=.07+.21*Math.random();p(g.clone().add(W(Math.cos(M)*A,0,Math.sin(M)*A)),D,D,0,.68,0,m,S,_)}}function y(g,m,S,_,b,v,M){u+=g;let A=b.bleed??Gd.bleed;s.uniforms.bleed.value=A;let D=b.fade??3,w=b.brush??1;for(let P of m.blobs){let T=P===S;if(P.host||P.distant||!T&&(b.others===!1||P.p.distanceToSquared(_)>(M?13:26)**2)){c.delete(P);continue}let k=P.p.clone();k.y+=P.sign*.085,P.swim&&k.y>Nt-.8&&(k.y=Nt+.13);let I=P.floor&&!P.hop&&!P.fly,G=T&&v,K=Wg[P.d.gift]||Wg.\u666E\u901A,V=c.get(P),j={p:k,dry:I,swim:P.swim,last:V?.last??0,travel:V?.travel||0};if(c.set(P,j),!V)continue;let tt=k.clone().sub(V.p),z=tt.length(),C=z/g,N=T?D:Math.min(1.4,D*.62);if(T&&P.d.gift==="\u7A7A\u95F4"&&P.cast>0&&z>1.1){x(V.p,K,G,N,!0),x(k,K,G,N,!0);continue}if(z>5||z>g*66)continue;if(I!==V.dry||P.swim!==V.swim){let ht=I||P.swim?k:V.p;T?x(ht,K,G,N):p(ht,.71,.71,0,.28,3,K,!1,.7)}if(!I&&!P.swim&&P.d.gift==="\u5FA1\u6C34"&&Math.abs(tt.y)>.012){u-V.last>.072&&(p(k,.22,.27,0,.42,3,K,!1,.65),j.last=u);continue}if(z<.006){if(V.dir&&T){let ht=Math.atan2(V.dir.x,V.dir.z);p(k.clone().addScaledVector(V.dir,.19),.18,.68,ht,.74,1,K,G,N)}u-V.last>(T?1.6:4)+P.phase*.09&&(p(k,.67,.67,0,T?.17:.07,3,K,!1,1.6),c.get(P).last=u);continue}if(!T&&u-V.last<(M?.23:.13))continue;c.get(P).last=u;let O=Math.atan2(tt.x,tt.z),H=C>6,Z=Math.atan2(tt.y,Math.hypot(tt.x,tt.z)),pt=tt.multiplyScalar(1/z);j.dir=pt,j.travel+=z;let Mt=P.d.gift,Lt=P.swim||Mt==="\u5FA1\u6C34",_t=(T?.5:.32)*(.86+.14*Math.sin(j.travel*3)+.18*Math.min(C/15,1))*(P.shading?1.4:1),Pt=Lt?3:H||Mt==="\u5FA1\u98CE"||Mt==="\u9041\u5F71"?1:0,Vt=W(Math.cos(O),0,-Math.sin(O)),dt=k.clone().lerp(V.p,.5),de=Math.floor(j.travel/.42),zt=de!==Math.floor(V.travel/.42),X=H||Lt||G?_t:_t*.54,et=T?H?.91:G?.7:.37:.21;if(p(dt,X,T?z*1.26+.32*w:.31,O,et,Pt,K,G,N,Z,Lt?.36:0),T&&zt&&!H&&!Lt&&I&&p(k.clone().addScaledVector(Vt,de%2?.1:-.1),_t*.63,.4,O,.56,0,K,G,N,Z),T&&P.swim&&zt&&p(k,.9,.9,0,.45,5,K,!1,1.2,0,.3),T&&V.dir&&Math.abs(V.dir.dot(Vt))>.08&&V.dir.dot(pt)>-.94){let ht=V.dir.clone().add(pt).normalize(),nt=V.p.clone().addScaledVector(V.dir,.24).addScaledVector(pt,-.24);p(nt,_t*.45,.79,Math.atan2(ht.x,ht.z),.6,1,K,G,N,Z)}if(T&&(H||Mt==="\u5FA1\u91D1"||Mt==="\u5FA1\u98CE"||Mt==="\u9041\u5F71")){let ht=dt.clone().addScaledVector(Vt,_t*(.54+.17*Math.sin(j.travel*3))),nt=Mt==="\u5FA1\u91D1",R=Mt==="\u5FA1\u98CE";if(p(ht,_t*(R?.25:.16),z*1.2+.28,O,.72,1,nt?16768633:R?7983549:K,G,N,Z),zt){let L=k.clone().addScaledVector(Vt,-_t*(.47+Math.random()));p(L,R?.13:.105,R?.42:.16,O+Math.sin(de)*.9,.92,nt||R?4:0,nt?16764499:K,G,N,Z)}}}let E=0;for(let P=h.length-1;P>=0;P--){let T=h[P];(u-T.born>=T.life||P<h.length-4e3)&&(h[P]=h.at(-1),h.pop())}for(let P of[f,h])for(let T of P){if(T.p.distanceToSquared(_)>140**2)continue;let k=P===f?0:(u-T.born)/T.life,I=1+k*(T.kind===5?2.7:A*(T.kind===3?4.6:.85));o.position.copy(T.p),o.rotation.set(-Math.PI/2-T.slope,T.angle,0,"YXZ"),T.drift&&(o.position.x+=T.drift*k),T.kind===4&&P===h&&(o.position.y+=.35*Math.sin(k*Math.PI),o.rotation.y+=k*1.4),o.scale.set(T.w*I,T.l*I,1),o.updateMatrix(),r.setMatrixAt(E,o.matrix),r.setColorAt(E,a.setHex(T.c)),i.setXYZW(E++,T.alpha*(b.ink??.76)*(1-k)**1.7,k,T.seed,T.kind)}if(r.count=E,E)for(let P of l)P.clearUpdateRanges(),P.addUpdateRange(0,E*P.itemSize),P.needsUpdate=!0}return{update:y,clear(){f.length=h.length=0,r.count=0}}}function $g(){let n=0,t=!1,e=0;return{clear(){n=e=0,t=!1},reverse(){t||(n=Math.PI),t=!0},step(i,s,r,o,a=!1){if(r<-.5&&!t&&this.reverse(),t=r<-.5,n>0){let l=a?n:Math.min(n,o*6.1);return i.yaw+=l,n-=l,e=0,0}return e+=(-Math.max(-1,Math.min(s,1))*2.36-e)*(1-Math.exp(-18*o)),Math.abs(e)<.003&&(e=0),i.yaw+=e*o,Math.min(1,Math.abs(r))}}}function Yg(n,t,e,i){let s=()=>document.pointerLockElement===n,r=!1,o=!1,a=!1;function l(){a=o=r=!1,s()&&document.exitPointerLock()}function c(){if(t()&&(a=!0,!(r||s()||!n.requestPointerLock))){r=!0;try{n.requestPointerLock()?.catch(()=>{r=!1})}catch{r=!1}}}return document.addEventListener("pointerlockerror",()=>{r=!1}),document.addEventListener("pointerlockchange",()=>{if(s()){if(!r||!t()){l();return}r=!1,o=!0}else o&&(o=!1,i())}),document.addEventListener("mousemove",h=>{!a||h.altKey||!t()||!s()&&h.target!==n||e(h.movementX,h.movementY)}),{lock:c,unlock:l,locked:s}}var Zg=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],Hd=(n,t)=>(Math.round(Math.atan2(n,-t)*180/Math.PI)+360)%360,iu=n=>Zg[Math.round(n/45)%8]+" "+n+"\xB0";function mS(n){let t,e=1/0;for(let r of yi){let o=r.b.x-n.x,a=r.b.z-n.z,l=o*o+a*a;l<e&&(e=l,t=r)}let{x:i,z:s}=t.b;return{dock:t,distance:Math.sqrt(e),degrees:Hd(i-n.x,s-n.z)}}function jg(){return`<svg viewBox="-50 -50 100 100" aria-hidden="true">
    <circle r="48" fill="#fff7e2" stroke="#775b38" stroke-width="1.4"/>
    <circle r="45" fill="#213e3b" stroke="#d9ad6c"/>
    <circle r="27" fill="#fcf2d8" stroke="#d9ad6c" stroke-width="2"/>
    ${Array.from({length:32},(n,t)=>'<path d="M0 26V'+(t%4?23:21)+'" stroke="#b48b52" transform="rotate('+t*11.25+')"/>').join("")}
    <g class="spoon">
      <path d="M-2 0Q-2 10 -4 17L0 25L4 17Q2 10 2 0Z" fill="#b73721"/>
      <ellipse cy="-7" rx="9" ry="11" fill="#355554" stroke="#945e2a"/>
      <path d="M-5 -5Q-6 -13 2 -14" fill="none" stroke="#efe1ac" stroke-width="2" stroke-linecap="round"/>
    </g>
    ${[0,90,180,270].map((n,t)=>'<text text-anchor="middle" y="6" transform="rotate('+n+") translate(0 -36) rotate("+-n+')" fill="'+(t===2?"#ffad83":"#fff6dc")+'">'+Zg[t*2]+"</text>").join("")}
  </svg>`}function Jg(){let n=document.querySelector("#sinan");n.innerHTML=jg()+"<div><b></b><span hidden><i>\u2191</i><span></span></span></div>",document.querySelector("#map-sinan").innerHTML=jg();let t=n.querySelectorAll("text"),e=n.querySelector(".spoon"),i=n.querySelector("b"),s=n.querySelector("b + span"),r=s.querySelector("i"),o=s.querySelector("span"),a=0,l;function c(h,f,u){a=Hd(-h.x,-h.z),l!==a+f*360&&(l=a+f*360,i.textContent=iu(a),e.setAttribute("transform","rotate("+-a*f+")"),t.forEach((g,m)=>{let S=(90*m-a)*f;g.setAttribute("transform","rotate("+S+") translate(0 -36) rotate("+-S+")")}));let p=u?.floor&&te(u.p,u.sign)?.s;if(s.hidden=!u?.swim&&!p?.dock,s.hidden)return;let x,y;if(p?.dock)x=Hd(-p.ux,-p.uz),y="\u6CBF\u5761\u4E0A\u5CB8";else{let g=mS(u.p);x=g.degrees,y=g.distance<2&&u.p.y<Nt-.85?"\u4E0A\u6D6E\u9760\u5CB8":"\u4E0A\u5CB8 "+Math.ceil(g.distance)+" \u7C73"}r.style.transform="rotate("+(x-a)*f+"deg)",o.textContent!==y&&(o.textContent=y)}return{update:c,get degrees(){return a}}}var Ci=n=>document.querySelector(n),Qo=new Map([["home",["home",0,0,0,9,"\u6816\u58A8\u5EAD","\u8336\u684C\u3001\u5F39\u83B2\u3001\u53E4\u6811\u548C\u4E09\u5C42\u542C\u98CE\u9601\u3002"]],...Vn.map(n=>[n[0],n])]),gS={turn:[-11,6],gate:[14,-3],in:[-4,7],pool:[60,10],falls:[62,-16],west:[-23,-3],teaHill:[32,-20],elbow:[101,0],bend:[91,33],reef:[48,39],reed:[8,35],town:[-87,20],maple:[-54,41],ferry:[-28,23],mirror:[36,75],lotusLake:[-10,68],snow:[-55,-55],temple:[-12,-79],star:[30,-64],steps:[-12,-41],ridge:[58,-48],east:[98,-36],bamboo:[-49,-16],ruin:[-92,-25],mill:[-146,-19],bell:[-190,25],port:[144,-38]};function Vr(n){let t=jt[n].p;return gS[n]||[t.x/4,t.z/4]}function Kg(n,t=1){let e=te(n,t,1)?.s;if(e?.a&&!e.dock){let l=Vr(e.from.id),c=Vr(e.to.id),h=$t(((n.x-e.a.x)*e.ux+(n.z-e.a.z)*e.uz)/e.len,0,1);return l.map((f,u)=>f+(c[u]-f)*h)}let i=e?.r?e.id:[...Qo.keys()].sort((l,c)=>jt[l].p.distanceToSquared(n)-jt[c].p.distanceToSquared(n))[0],s=jt[i].p,[r,o]=Vr(i),a=e?.r?1:$t(2-s.distanceTo(n)/17,0,1);return[n.x/4+(r-s.x/4)*a,n.z/4+(o-s.z/4)*a]}function Qg(n){let t=Ci("#route-map"),e=Ci("#atlas"),i="home",s,r=[...ed,["home","west"],["home","turn"],["home","gate"],["home","in"]],o=Ci("#atlas-find");o.replaceChildren(...Array.from(Qo,([x,y])=>new Option(y[5],x))),o.onchange=()=>{u(o.value),a()};function a([x,y]=Vr(i)){let g=t.parentElement,m=t.viewBox.baseVal;g.scrollLeft=t.clientWidth*(x-m.x)/m.width-g.clientWidth/2,g.scrollTop=t.clientHeight*(y-m.y)/m.height-g.clientHeight/2}let l='<path class="continent" d="M-287 -52 Q-230 -125 -183 -94 Q-207 -175 -94 -224 L-24 -174 Q15 -157 57 -180 Q169 -217 146 -117 Q109 -79 119 -34 L95 57 Q39 88 -7 81 Q-36 108 -101 81 Q-160 169 -203 107 Q-303 108 -287 -52Z"/>'+Array.from({length:48},(x,y)=>{let g=-225+y*73%303,m=-154+y*29%240,S=8+y%13;return'<path class="peak" d="M'+g+" "+m+"l12 -"+S+" 10 "+S+' -7 -4 -4 -3 -6 5Z"/>'}).join("")+Array.from({length:32},(x,y)=>'<path class="wave" d="M'+(-242+y*109%490)+" "+(128+y*47%94)+'q7 -5 13 0t13 0"/>').join("");t.innerHTML=l+r.map(([x,y])=>'<path d="M'+Vr(x)+" L"+Vr(y)+'"/>').join("")+'<g class="dock-marks">'+yi.map(({b:x,deck:y})=>{let[g,m]=Kg(x);return'<path transform="translate('+g+" "+m+')" d="M0 -4L3.6 0L0 4L-3.6 0Z"><title>'+y.name+" \xB7 \u4E0A\u5CB8\u70B9</title></path>"}).join("")+"</g>"+Array.from(Qo.values(),([x,y,g,m,S,_])=>{let[b,v]=Vr(x);return'<g data-zone="'+x+'" tabindex="0" role="button" aria-label="'+_+'" transform="translate('+b+" "+v+')"><circle class="'+(g<Nt?"abyss":bn.has(x)?"far":"")+'" r="'+(x==="home"?6:3.8)+'"/><text y="'+(x==="bend"?-8:13)+'">'+_+'</text><rect x="-15" y="'+(x==="bend"?-16:-6)+'" width="30" height="21" fill="transparent"/></g>'}).join(""),t.insertAdjacentHTML("beforeend",`<g id="atlas-pin" role="img">
    <circle class="halo" r="8.5"/><path class="direction" d="M0 -17L-6 -7Q0 -10 6 -7Z"/>
    <circle r="7"/><text y="3.3">\u6211</text>
  </g>`);let c=Ci("#atlas-pin"),h=Ci("#atlas-locate"),f=Ci("#dock-toggle");f.onclick=()=>{let x=t.classList.toggle("hide-docks");f.setAttribute("aria-pressed",String(!x))};function u(x){i=x,o.value=x;let[,,,,,y,g]=Qo.get(x),m=s.towns.find(S=>S.group.id===x);Ci("#station").textContent=y+" \xB7 "+(m?m.group.count+" \u53EA\u5E38\u4F4F\u56E2\u5B50":"\u5BB6\u4E2D "+s.family+" \u53EA"),Ci("#description").textContent=g+(Et.journal?.visits?.[x]?"\u3000\u5DF2\u6536\u5165\u624B\u8BB0":"");for(let S of t.querySelectorAll("g[data-zone]"))S.classList.toggle("hot",S.dataset.zone===i)}function p(x){let y=x.target.closest("g[data-zone]");y&&u(y.dataset.zone)}t.onclick=p,t.onkeydown=x=>{(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),p(x))},Ci("#atlas-close").onclick=()=>e.hidden=!0;for(let x of["inspect","journey"])Ci("#"+x).onclick=()=>{e.hidden=!0,n(Qo.get(i),x==="journey")};return(x,y,g,m,S)=>{if(!e.hidden){e.hidden=!0;return}s=x,e.hidden=!1,Ci("#atlas-total").textContent=Vn.length+" \u5904\u5916\u666F \xB7 "+s.family+" \u53EA\u5E38\u9A7B\u6BCF\u5904";let _=[...Qo.keys()].sort((M,A)=>jt[M].p.distanceToSquared(y)-jt[A].p.distanceToSquared(y))[0],[b,v]=Kg(y,m?.sign);Ci("#map-heading").textContent="\u89C6\u7EBF "+iu(S),c.setAttribute("transform","translate("+b+" "+v+")"),c.querySelector(".direction").setAttribute("transform","rotate("+S+")"),c.querySelector("text").textContent=g?"\u6211":m?"\u5B83":"\u89C6",h.textContent=g?"\u6211\u7684\u4F4D\u7F6E":m?"\u8DDF\u62CD\u4F4D\u7F6E":"\u5F53\u524D\u89C6\u70B9",c.setAttribute("aria-label",h.textContent+"\uFF0C\u89C6\u7EBF "+iu(S)),h.onclick=()=>{u(_),a([b,v])},h.onclick();for(let M of t.querySelectorAll("g[data-zone]"))M.classList.toggle("seen",!!Et.journal?.visits?.[M.dataset.zone])}}function t0(n){let{rock:t,block:e,pole:i,face:s,disk:r,chunk:o,tree:a,pine:l,glow:c,roof:h,pavilion:f,lantern:u,moving:p,rand:x}=n,y=6635314,g=3558226,m=12404277,S=16180669,_=16100688,b=5539707,v=Math.PI*2;function M(P,T,k,I,G){let K=o(P);K.position.set(T,k,I),K.userData.dynamic=!0,p.push(V=>G(K,V))}function A(P,T,k,I){let G=I?7:3;i(W(P,T,k),W(P,T+G,k),I?1.5:.4,y,.32),o("\u8F6E\u67B6");let K=(V,j)=>W(Math.sin(V)*j,Math.cos(V)*j,0);for(let V=0;V<16;V++){let j=V*v/16;if(!(I&&V%4)){if(I)s(K(j,.36),K(j,4),K(j+.32,3.9),K(j+.16,.76),S);else{i(K(j,2.8),K(j+v/16,2.8),.14,y);let tt=K(j,2.8);e(tt.x,tt.y,0,.45,.35,1.25,y)}i(W(),K(j,I?4:2.8),.083,_)}}M("\u98CE\u6C34\u8F6E",P,T+G,k+.83,(V,j)=>V.rotation.z=j*(I?.67:.26))}function D(P,T,k,I){t(P,T+.36,k,3*I,.65*I,1*I,y,0,!0),i(W(P,T,k),W(P,T+5*I,k),.077,y);for(let G=0;G<5;G++){let K=T+(1.3+G*.69)*I,V=(3.2-.25*G)*I;e(P,K,k+.12*Math.sin(G),V,.72*I,.11,G%2?13592386:m),e(P,K-.3*I,k+.16,V+.14,.053,.1,y)}}function w(P,T,k){for(let I=0;I<20;I++){let G=K=>W(P+3.8*Math.cos(K*Math.PI/20),T+5.7*Math.sin(K*Math.PI/20),k);i(G(I),G(I+1),.42,I%5?12044469:_)}}function E(P,T,k,I){i(W(P,T,k),W(P+.25,T+I,k),I*.12,S,I*.07),t(P+.25,T+I,k,I*.49,I*.25,I*.49,7828644,0,!0);for(let G=0;G<6;G++)t(P+.25+I*.28*Math.cos(G),T+I*1.2,k+I*.28*Math.sin(G),.15,.1,.15,S);c(W(P+.25,T+I*.89,k+.6),I*.72,7530206)}for(let[P,T,k,I,G,K,,,V]of Oo){let j=I-G*.5;(V==="whale"||P==="mirrorSky")&&(i(W(T,k-9,I),W(T,k-.04,I),1,g,G),r(T,k,I,G,P==="mirrorSky"?9359315:13492445));let tt=yi.filter(z=>z.deck.id===P);for(let z=0;z<31;z++){let C=z*2.4,N=G*(.66+.28*x()),O=T+N*Math.cos(C),H=I+N*Math.sin(C);if(H>I&&Math.abs(O-T)<G*.6||tt.some(({ux:pt,uz:Mt})=>(O-T)*pt+(H-I)*Mt>0&&Math.abs((O-T)*Mt-(H-I)*pt)<3))continue;let Z=1.3+x()*2.2;if(["ice","aurora","meteor"].includes(V))i(W(O,k,H),W(O+Z*.71,k+Z*4.6,H),Z*.82,z%2?8305340:13101038,.03);else if(["grove","hollow","spa","bell","mill"].includes(P)&&z%3===0)l(O,k,H,Z*1.45);else if(V==="mushroom"&&z%2)E(O,k,H,Z*2);else if(V==="lantern"||V==="spirit")e(O,k+.36,H,.51,.68,.51,V==="spirit"?4704955:_),e(O,k+.04,H,.73,.12,.73,y),c(W(O,k+.47,H),2.3,V==="spirit"?6483695:16755779);else if(V==="reed")for(let pt=0;pt<8;pt++){let Mt=W(O+x(),k+1+x(),H+x());i(W(Mt.x-.38,k,Mt.z),Mt,.03,11182167),t(Mt.x,Mt.y,Mt.z,.14,.35,.14,S)}else if(V==="coral"||V==="palace"||V==="bone")for(let pt=-2;pt<=2;pt++){let Mt=W(O+pt*.56,k+1.6+x()*1.5,H+.35*Math.sin(pt));i(W(O,k,H),Mt,.13,z%2?15163981:15771778,.05),t(Mt.x,Mt.y,Mt.z,.2,.35,.2,16746624)}else t(O,k,H,Z*1.4,Z*.5,Z,k<-11?14930080:8164744,C)}if(o(K+"\u5CB8"),["market","rain","bell","palace","spirit","mill"].includes(V)){let z=V==="palace"?24:6,C=V==="palace"?9:5;for(let N=0;N<(V==="palace"?3:1);N++){let O=k+N*C;f(T,O,j,z-N-.5,C),h(T,O+C,j,z-N+1,C*.55);for(let H of[-1,1])u(T+H*(z-N-.8),O+C,j+z-.61,1.2)}if(V==="palace")for(let N of[-1,1])t(T+N*7,k+2,j+4,.85,.85,.85,11993065),c(W(T+N*7,k+2,j+4),5,7667695);if(V==="bell"&&(i(W(T,k+.78,j),W(T,k+2.8,j),1.24,11634241,.65),t(T,k+.66,j,.27,.57,.27,_)),V==="mill"&&A(T+6,k,j,!1),V==="market"){for(let N=-1;N<=1;N++){e(T+N*5,k+.78,I+1,3.3,.2,1.32,y);for(let O=-3;O<=3;O++)e(T+N*5+O*.53,k+2.7,I+1,.55,.21,2.6,O%2?S:m),t(T+N*5+O*.4,k+1.09,I+1,.24,.24,.24,O%2?_:b);for(let O of[-1,1])i(W(T+N*5+1.5*O,k,I+1),W(T+N*5+1.5*O,k+2.68,I+1),.07,y)}D(T+G+10,Nt,I+7,1)}if(V==="rain")for(let N=0;N<28;N++)i(W(T-3.7+N*.27,k+3.25,j+3.5),W(T-3.7+N*.27,k+2+x(),j+3.5),.06,_)}if(V==="wind"&&A(T,k,j,!0),["port","sail"].includes(V)){for(let z=-1;z<=1;z++)D(0,0,0,1.24+.26*z),M("\u6CCA\u821F",T+8*z,Nt,I-G-8+Math.abs(z)*3,(C,N)=>{C.position.y=Nt+.09*Math.sin(1.6*N+z*2),C.rotation.set(.04*Math.cos(N+z),.21*z,.033*Math.cos(N*1.26+z))});for(let z=0;z<G/.91;z++)e(T,k-.05,I+z*.91,3,.17,.88,y);for(let z of[-1,1])for(let C=0;C*3.3<G;C++)i(W(T+z*1.6,k-1,I+C*3.3),W(T+z*1.6,k+.65,I+C*3.3),.13,y);if(V==="port"){let z=T-9;for(let C=0;C<6;C++)i(W(z,k+C*1.68,I),W(z,k+(C+1)*1.68,I),2-.18*C,C%2?S:m,1.82-.18*C);r(z,k+10.1,I,2.05,g),t(z,k+11,I,.91,1.2,.91,_),h(z,k+12,I,2.3,1.6),c(W(z,k+11,I),7,16759892)}}if(V==="palm"||V==="shell"){for(let z=-2;z<=2;z++){let C=W(T+4*z,k,j+.72*z*z),N=C.clone().add(W(z,6+Math.sin(z*5),0));i(C,N,.37,y,.18);for(let O=0;O<10;O++){let H=O*v/10,Z=N.clone().add(W(Math.cos(H)*2,-.22,Math.sin(H)*2));t(Z.x,Z.y,Z.z,2.48,.33,.67,O%2?b:6916423,-H)}}if(V==="palm")r(T,k+.04,j+2,3.7,4831920);else for(let z=-4;z<=4;z++)i(W(T,k,j+4),W(T+Math.sin(z*.3)*4,k+Math.cos(z*.3)*4,j+4),.13,16760743,.68)}if(V==="bone"||V==="spine")for(let z=-4;z<=4;z++){let C=I+2.3*z,N=6.9-.21*z*z;for(let O of[-1,1])if(V==="bone"){let H=Z=>W(T+O*5*Math.cos(Z*.31),k+N*Math.sin(Z*.31),C);for(let Z=0;Z<5;Z++)i(H(Z),H(Z+1),.26,S,.29-Z*.047)}else t(T+O*5,k,C,1.42,N,1.65,g,z)}if(V==="spa"||V==="ice"||V==="mirror"){let z=V==="spa"?5:G*.73;r(T,k+.04,I,z,V==="spa"?5880746:9818079);for(let C=0;C<30;C++){let N=C*v/30;if(V==="spa")t(T+5*Math.sin(N),k+.24,I+5*Math.cos(N),.67,.48,.69,8426629);else if(V==="ice")i(W(T+.6*C%3,k+.07,I),W(T+Math.sin(N)*z,k+.07,I+Math.cos(N)*z),.02,S);else{let O=z*(.72+.25*x()),H=T+Math.sin(N)*O,Z=I+Math.cos(N)*O;i(W(H,k+.066,Z),W(H+x()*1.36,k+.066,Z+.09),.026,12445412,.003)}}if(V==="spa")for(let C=0;C<7;C++)c(W(T+Math.cos(C)*3,k+x()*2,I+Math.sin(C)*3),3,13697007,.28)}if(V==="sand"||V==="ruins")for(let z of[-1,1])for(let C=0;C<5;C++){let N=2+x()*6;i(W(T+6*z,k,I-10+C*4),W(T+6*z,k+N,I-10+C*4),.83,V==="sand"?11957056:9546403),e(T+6*z,k+N,I-10+C*4,2,.6,2,S)}if(["moon","ruins","mirror","sand","spirit"].includes(V)&&w(T,k,j),V==="moon"&&w(T,k,I+6),V==="kiln"){t(T,k,j,6,5,4.2,11036744,0,!0),t(T,k+.5,j+3.6,1.7,2.2,.6,y),c(W(T,k+1,j+4.4),3,_);for(let z=-4;z<=4;z++){let C=T+2.3*z;t(C,k+.85,I-1,.72,1,.72,b,0,!0),i(W(C,k+1.35,I-1),W(C,k+1.97,I-1),.45,b,.32)}}if(V==="sword")for(let z=-2;z<=2;z++){let C=z?5:13,N=T+3.5*z;e(N,k+C*.5,j,1.2,C,.41,10075069),e(N,k+C,j,3.7,.4,.7,_),e(N,k+C+1.45,j,.55,2.8,.55,y)}if(V==="meteor"&&(t(T,k+2,j,5,4,4,g,.4),c(W(T,k+2,j+3),7,16752209)),V==="mushroom"&&E(T,k,j,11),V==="firefly"||V==="lantern"){a(T-6,k,j,1.25,[b,4741188,10920777]);for(let z=0;z<19;z++)c(W(T+Math.sin(z*17)*9,k+1+x()*4,I+Math.sin(z)*7),1.2,16771454)}if(V==="reed")for(let z=0;z<5;z++){let C=T+z*2-5;i(W(C,k,j),W(C,k+1,j),.035,y),t(C,k+1,j,.66,.41,.38,S),i(W(C+.38,k+1,j),W(C+.26,k+1.86,j),.097,S),i(W(C+.26,k+1.86,j),W(C+.96,k+1.82,j),.12,_,.01)}if(o(K),V==="whale"){t(0,0,0,6,2.1,2.36,5471125,0,!0),t(-5.4,0,0,3.72,1.02,1.06,5471125,0,!0),t(1,-1,0,4.25,1.2,2.09,S,0,!0);for(let z of[-1,1])t(-8.5,.14,z*1.6,1.38,.28,2.15,5471125,.6*z),t(.7,-.66,z*2.89,1.12,.33,2.47,5471125,.64*z),t(3,.06,z*1.92,.16,.16,.16,y);M("\u4E91\u9CB8",T,k+7,j,(z,C)=>{z.position.x=T+Math.sin(C*.27)*9,z.position.y=k+7+Math.sin(C*.8),z.rotation.z=.12*Math.cos(C*.8)})}if(V==="aurora"){for(let z=-26;z<26;z++){let C=(N,O)=>W(N,Math.sin(N*.27)*2+O,Math.cos(N*.17)*5);s(C(z,0),C(z+1,0),C(z+1,4),C(z,4),z%7?8120506:8698338)}M("\u6781\u5149",T,k+9,j,(z,C)=>{z.position.y=k+9+Math.sin(C*.5)*1.7,z.rotation.y=.19*Math.cos(C*.3)})}}}function e0(n){let{block:t,pole:e,rock:i,face:s,disk:r,chunk:o,rand:a,pick:l,pine:c,tree:h,arch:f,falls:u,roof:p,pavilion:x,lantern:y,glow:g,moving:m}=n,S=Math.PI*2,_=[6585178,4287580,8758372],b=[11487272,15302963,10233118,15356443],v=[4282460,6255730,3688270,8492170],M=[14345443,12111824,16382445];function A(D,w,E,P){Ac(D,w+2.78*P,E,2.44*P,2.03*P,1.38*P,!0),xd(D,E,2.05*P,1.67*P,w,w+2.9*P),t(D,w+1.45*P,E,4*P,2.9*P,3.2*P,16247505);for(let T of[-1,1]){t(D+1.82*P*T,w+1.45*P,E+1.62*P,.18*P,2.9*P,.15*P,8534826),t(D+1.22*P*T,w+1.55*P,E+1.62*P,.77*P,.98*P,.13*P,15836232);for(let I=-1;I<=1;I++)t(D+(1.22*T+I*.24)*P,w+1.55*P,E+1.7*P,.04*P,.98*P,.05*P,4930098);let k=(I,G)=>W(D+I*2.44*P,w+(G===0?4.16:2.78)*P,E+G*2.03*P);s(k(-1,0),k(1,0),k(1,T),k(-1,T),3425868);for(let I=-8;I<=8;I++)e(k(I/8,0),k(I/8,T),.045*P,5595488);t(D+2.05*T*P,w+2.2*P,E,.25*P,3.18*P,3.4*P,16182228),t(D+2.05*T*P,w+3.98*P,E,.4*P,.23*P,3.67*P,2768966),Qs(D+T*P,E,P,w,w+3*P)}t(D,w+P,E+1.66*P,1.15*P,2.09*P,.13*P,5847346),y(D+.84*P,w+2.58*P,E+1.93*P,P*.84)}for(let[D,w,E,P,T,k]of Vn){let z=function(C,N,O){return tt.some(({ux:H,uz:Z})=>C*H+N*Z>0&&Math.abs(C*Z-N*H)<2.2+O)?!1:j.every(H=>C*H.x+N*H.z<0||Math.abs(H.x*N-H.z*C)>O+1.4)};if(bn.has(D))continue;let I=D==="snow"||D==="temple",G=["pool","mirror","lotusLake"].includes(D),K=G?8038306:I?15199978:D==="town"?12629411:D==="maple"?13870956:11648164,V=D==="falls"?9:Math.min(55,T*.82);e(W(w,E-V*.71,P),W(w,E-.02,P),T*.48,5466468,T),e(W(w,E-V,P),W(w,E-V*.69,P),.36,3557457,T*.48),r(w,E,P,T,K);for(let C=0;C<32;C++){let N=C*S/32,O=V*(.37+a()*.28),H=w+T*Math.sin(N)*.85,Z=P+T*Math.cos(N)*.85;i(H,E-O,Z,T*.18,O,T*.22,l(v),N)}o(k);let j=Ss.filter(C=>C.from.id===D||C.to.id===D).map(C=>(C.from.id===D?C.b:C.a).clone().sub(jt[D].p).setY(0).normalize()),tt=yi.filter(C=>C.deck.id===D);for(let C of j){for(let O=1;O<T;O+=1.25){let H=w+O*C.x,Z=P+O*C.z;t(H,E+.025,Z,1.02,.05,1.95,G?12102535:I?12700876:15061421,-Math.atan2(C.z,C.x))}let N=jt[D].p.clone().addScaledVector(C,T-1.3);N.x+=C.z*1.76,N.z-=C.x*1.76,e(N,N.clone().add(W(0,1.54,0)),.094,5913898),i(N.x,E+1.6,N.z,.27,.34,.27,16758606),t(N.x,E+1.97,N.z,.6,.12,.6,3688266)}if(D==="falls"){for(let C of[-1,1]){let N=w+C*6.5;e(W(N,-11,P),W(N,E-.8,P),2.18,4547164,2.63);for(let O=0;O<7;O++)i(N+a()*3-1.5,-3,P-a()*3,2,7.96,2.71,l(v))}o("\u7011\u5D16"),u(w,E,P+T,10,E+11.7),u(w+7,E,P+T-1,3,E+11.7);for(let C=0;C<T/3;C++)r(w,E+.014+C*.005,P+3*C,5.4+a()*.72,6534574,20)}if(D==="lotusLake"||D==="steps"){r(w,E+.09,P,1.14,5342580,14);for(let C=0;C<12;C++){let N=C*S/12;i(w+.78*Math.cos(N),E+.21,P+.78*Math.sin(N),.32,.23,.28,C%2?16767157:16750452,N)}r(w,E+.18,P,.47,15972688,14),o("\u5F39\u83B2")}if((D==="temple"||D==="mirror")&&f(w,E,P,1),D==="temple"||D==="east"){let C=D==="temple"?3:2,N=D==="temple"?22:12,O=P-T*.49;for(let H=0;H<C;H++){let Z=N-H*2.5;x(w,E+8*H,O,Z,8),p(w,E+8*H+7.9,O,Z+2,5)}o(k+"\u697C")}else if(D==="town"){for(let C of[-1,1])for(let N of[16,35])for(let O=-3;O<=3;O++){let H=O*13;Math.hypot(H,N)>T-8||!z(H,N*C,6)||(A(w+H,E,P+C*N,2+a()*.42),o("\u6C34\u5DF7\u6C11\u5C45"))}for(let C=-20;C<=20;C++){t(w+C*1.75,E+.04,P,1.67,.08,3.85,14733228);for(let N of[-1,1])y(w+C*1.75,E+3.5,P+3.05*N,.81)}for(let C of[-1,1])e(W(w-36,E+3.5,P+3.05*C),W(w+36,E+3.5,P+3.05*C),.04,7943201)}else if(D==="bamboo")for(let C=0;C<105;C++){let N=a()*S,O=7.1+a()*(T-7.6),H=O*Math.cos(N),Z=O*Math.sin(N);if(Z>2&&Math.abs(H)<8||!z(H,Z,.25))continue;let pt=W(w+H,E,P+Z),Mt=4+a()*9,Lt=pt.clone().add(W(a()*1.1-.55,Mt,a()-.5));ir(pt.x,pt.z,.099,E,Lt.y,[{...pt,r:.099},{...Lt,r:.067}]),e(pt,Lt,.099,l(_),.067);for(let _t=1;_t<8;_t++){let Pt=pt.clone().lerp(Lt,_t/8);t(Pt.x,Pt.y,Pt.z,.23,.063,.23,9874021),_t>3&&i(Pt.x+.42*Math.cos(C+_t),Pt.y,Pt.z,.76,.135,.27,l(_),C+_t)}}else if(D==="star"||D==="steps"){let C=W(w,E+4.8,P);i(w,E+4.8,P,.78,.78,.78,16364362),g(C,6.5,16765812,.94),o("\u661F\u6838");for(let N=0;N<3;N++){let O=Z=>W((3+N*.52)*Math.cos(Z*S/42),0,(3+N*.52)*Math.sin(Z*S/42));for(let Z=0;Z<42;Z++)if(e(O(Z),O(Z+1),.072,N===1?4086889:14459982),Z%6===0){let pt=O(Z);i(pt.x,0,pt.z,.17,.17,.17,15912041)}let H=o("\u661F\u8F68");H.position.copy(C),H.userData.dynamic=!0,m.push(Z=>H.rotation.set(.53+N,Z*(.31+N*.06),N*.46))}}else(D==="ferry"||D==="elbow"||D==="bend")&&(x(w,E,P,5,6),p(w,E+6,P,6.4,3),o("\u6B47\u811A\u4EAD"));o(k+"\u666F");for(let C=0;C<48;C++){let N=C*S/48,O=(.58+a()*.36)*T,H=Math.cos(N)*O,Z=Math.sin(N)*O,pt=w+H,Mt=P+Z;if(!z(H,Z,.82)||Z>0&&Math.abs(H)<T*.7&&!G)continue;let Lt=1.4+a()*1.35;if(G){if(r(pt,E+.028+C*.001,Mt,.9*Lt,4490599,11),Lt>.85){let _t=pt+.68*Lt,Pt=Mt-.08;i(_t,E+.083+C*.001,Pt,.084,.068,.09,10411217),i(_t-.033,E+.132+C*.001,Pt+.03,.031,.026,.032,16449532)}for(let _t=0;_t<6;_t++)i(pt+.29*Math.cos(_t),E+.15,Mt+.29*Math.sin(_t),.32,.22,.22,_t%2?16756140:16508106,_t)}else if(D==="ruin"||D==="ridge"||D==="reef"){let _t=1.5+a()*7;i(pt,E,Mt,1.31,_t,1.32,l(D==="reef"?[4691862,6469817,9826277]:v),N),D==="reef"&&C%4===0&&g(W(pt,E+_t*.72,Mt),3.4,7340014)}else if(D==="teaHill")for(let _t=-2;_t<=2;_t++)i(pt+.88*_t,E+.34,Mt,.66,.68,.76,l(_),N);else if(D==="reed")for(let _t=0;_t<9;_t++){let Pt=W(pt+a()-.5,E,Mt+a()-.5),Vt=Pt.clone().add(W(.46,1.28+a(),0));e(Pt,Vt,.024,10131547),i(Vt.x,Vt.y,Vt.z,.14,.45,.15,16772555)}else C%3===0&&D!=="bamboo"?(c(pt,E,Mt,Lt*1.54),I&&i(pt-.62,E+4.72*Lt,Mt,1.36,.51,1.27,l(M))):i(pt,E,Mt,.83,Lt*.52,.74,l(I?M:_),C)}(D==="maple"||D==="ferry")&&(h(w-T*.5,E,P-T*.25,D==="maple"?1.31:.46,b),D==="maple"&&h(w+5,E,P-6,.82,b)),o(k+"\u6797")}}var Hn=Math.PI,Wn=Hn*2,xS=W(0,1,0);function Wd(n,t,e=n){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new hc(i);return s.colorSpace=un,s}function yS(){return Wd(64,n=>{let t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#ffffffff"),t.addColorStop(.38,"#ffffff76"),t.addColorStop(1,"#ffffff00"),n.fillStyle=t,n.fillRect(0,0,64,64)})}function vS(n){let t=new Ms(1,0),e=new Ms(1,1),i=new _s(1,1,1,10),s=new Bn,r=[],o=new In({vertexColors:!0,roughness:1,flatShading:!0,side:De}),a=new Re,l=W(),c=new Map,h=new Set([12338995,11090986]);function f(M){let A=new Wt(M);if(!h.has(M)){let{r:D,g:w,b:E}=A,P=.213*D+.715*w+.072*E,k=w>D&&w>E?.58:.4,I=new Wt(P*.96,P*1.015,P*1.03);A.lerp(I,1-k),P<.25&&A.lerp(new Wt(4674903),.105)}return A}let u=[],p=[];function x(M,A){u.push(M.x,M.y,M.z),c.has(A)||c.set(A,f(A));let D=c.get(A);p.push(D.r,D.g,D.b)}function y(M,A,D,w,E){for(let P of[M,A,D,M,D,w])x(P,E)}function g(M,A,D,w,E){a.position.copy(A),a.scale.copy(D),a.rotation.set(0,0,0),E?.isQuaternion?a.quaternion.copy(E):E&&a.rotation.set(...E),a.updateMatrix();let P=M.attributes.position,T=M.index;for(let k=0;k<(T?T.count:P.count);k++)x(l.fromBufferAttribute(P,T?T.getX(k):k).applyMatrix4(a.matrix),w)}function m(M){if(!u.length)return;if(!u.every(Number.isFinite))throw new Error("\u65E0\u6548\u5750\u6807 "+M);let A=new Fe;A.setAttribute("position",new Me(u,3)),A.setAttribute("color",new Me(p,3)),A.computeVertexNormals();let D=new Zt(A,o);return D.name=M,n.add(D),r.push(D),u=[],p=[],D}let S=(M,A,D,w,E,P,T,k=0)=>g(s,W(M,A,D),W(w,E,P),T,[0,k,0]),_=(M,A,D,w,E,P,T,k=0,I=!1)=>g(I?e:t,W(M,A,D),W(w,E,P),T,[0,k,0]),b=(M,A,D,w,E=D)=>{let P=A.clone().sub(M),T=D===E?i:new _s(E,D,1,8);g(T,M.clone().lerp(A,.5),W(D===E?D:1,P.length(),D===E?D:1),w,new Yi().setFromUnitVectors(xS,P.normalize())),T!==i&&T.dispose()};function v(M,A,D,w,E,P=40){let T=k=>W(M+w*Math.sin(k*Wn/P),A,D+w*Math.cos(k*Wn/P));for(let k=0;k<P;k++)x(W(M,A,D),E),x(T(k),E),x(T(k+1),E)}return{face:y,chunk:m,block:S,rock:_,pole:b,disk:v,parts:r}}function _S(n){return Wd(6144,(t,e,i)=>{let s=t.createLinearGradient(0,0,0,i);["#a1b2b3","#dcded5","#f7f3e7","#f5f1e5","#d4d9d2"].forEach((r,o)=>s.addColorStop([0,.29,.47,.66,1][o],r)),t.fillStyle=s,t.fillRect(0,0,e,i);for(let[r,o]of["#e1e3da","#cdd3cc","#acbab6","#849494"].entries()){for(let a=0;a<56;a++){let l=a*e/56+n()*100,c=i*(.445+.056*r)+n()*195,h=75+n()*245,f=t.createLinearGradient(0,c,0,c+350);f.addColorStop(0,o),f.addColorStop(1,"#e8eee100"),t.fillStyle=f;for(let u of[-e,0,e]){if(l+u+h<0||l+u-h>e)continue;t.beginPath(),t.moveTo(l+u-h,c+355);let p=0;for(let x=-1;x<=1.001;x+=.006)p=p*.94+(n()-.5)*8,t.lineTo(l+u+x*h,c+318*Math.pow(Math.abs(x),1.7)+p+Math.sin(x*16)*13);t.lineTo(l+u+h,c+355),t.fill()}}for(let a=0;a<160;a++)t.fillStyle="rgba(250,243,218,.14)",t.beginPath(),t.ellipse(n()*e,i*(.52+.06*r)+n()*120,n()*230,n()*6,0,0,Wn),t.fill()}t.fillStyle="rgba(246,242,230,.22)",t.fillRect(0,0,e,i);for(let r=0;r<36;r++){let o=n()*e,a=i*(.36+n()*.09),l=2+n()*6;t.strokeStyle="#536362",t.lineWidth=1.5,t.beginPath(),t.moveTo(o-l,a),t.quadraticCurveTo(o-l*.5,a-1,o,a+l*.45),t.quadraticCurveTo(o+l*.4,a,o+l,a-l*.2),t.stroke()}},2048)}function n0(n){let t=37471,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=X=>X[Math.floor(e()*X.length)],{face:s,block:r,rock:o,pole:a,disk:l,chunk:c,parts:h}=vS(n),f=2569784,u=3360841,p=13998677,x=9846056,y=7489075,g=[4808801,6583155,3492174,8884360,5267040],m=[4285526,6587236,2904134,8296031],S=[12537911,13989192,10894122,14126676,12999741,9711393],_=new Zt(new _s(110,110,230,112,1,!0),new ae({map:_S(e),side:Ln,fog:!1,depthWrite:!1}));_.renderOrder=-5,n.add(_);let b=new Zt(new Zi(4.5,48),new ae({color:15235408,fog:!1}));n.add(b);let v=new pc(16775922,12832977,1.92),M=new mc(16775147,2.2);M.position.set(-14,26,10),n.add(v,M);let A=yS(),D=[],w=[],E=[],P=Rm;function T(X,et,ht,nt=.64){let R=new lc(new Pa({map:A,color:ht,transparent:!0,opacity:nt,depthWrite:!1,blending:Sa}));return R.position.copy(X),R.scale.setScalar(et),n.add(R),D.push(R),R}function k(X,et,ht,nt=1){a(W(X,et,ht),W(X,et-.56*nt,ht),.025*nt,y),o(X,et-.75*nt,ht,.22*nt,.32*nt,.22*nt,12338995,0,!0);for(let R of[-1,1])r(X,et-.75*nt+R*.27*nt,ht,.29*nt,.07*nt,.27*nt,p);a(W(X,et-nt,ht),W(X,et-1.36*nt,ht),.034*nt,11090986),T(W(X,et-.72*nt,ht+.09),1.17*nt,15903842,.32)}function I(X,et,ht,nt,R){o(X,et,ht,nt,R,nt*(.71+e()*.3),i(g),e()*6),o(X,et+R*.67,ht,nt*.76,R*.36,nt*.65,i(m),e()*6)}function G(X,et,ht,nt,R,L){let J=(lt,d,U)=>W(X+d*nt*Math.cos(lt*Wn/40),et+U,ht+d*nt*Math.sin(lt*Wn/40));l(X,et,ht,nt,L);for(let lt=0;lt<40;lt++){let d=R*(.62+e()*.35);s(J(lt,1,0),J(lt+1,1,0),J(lt+1,.97,-.34),J(lt,.97,-.34),10459771),s(J(lt,.97,-.34),J(lt+1,.97,-.34),J(lt+1,.12,-R),J(lt,.12,-R),i(g));let U=J(lt,.88,-d*.39);o(U.x,U.y,U.z,nt*(.12+e()*.1),d*.38,nt*.16,i(g),e()*6);let q=J(lt,1,0);lt%3===0&&o(q.x,et-.12,q.z,nt*.105,.22,nt*.11,i(m))}o(X,et-R*.52,ht,nt*.86,R*.5,nt*.87,f,0,!0)}function K(X,et,ht,nt){let R=new Zt(new vn(nt*2,nt*2),new ae({map:A,color:2437932,transparent:!0,opacity:.38,depthWrite:!1}));R.position.set(X,et+.018,ht),R.rotation.x=-Hn/2,n.add(R),E.push(R)}function V(X,et,ht,nt,R){let L=W(X,et,ht),J=(d,U,q)=>W(d,U,q).multiplyScalar(nt).add(L),lt=[L,J(-.32,2,.2),J(.38,4.1,-.1),J(.08,5.6,.2),J(-.92,7.8,0),J(-.18,9.6,0)];ir(X,ht,nt*1.1,et,et+9.6*nt,lt.map((d,U)=>({...d,r:nt*(1.1-U*.18)})));for(let d=0;d<5;d++)a(lt[d],lt[d+1],nt*(1.1-d*.18),d%2?5258289:4798513,nt*(.95-d*.18));for(let d=0;d<8;d++)a(J(0,1.4,0),J(2.2*Math.sin(d*Hn/4),.02,2.2*Math.cos(d*Hn/4)),.57*nt,y,.12*nt);for(let d=0;d<14;d++){let U=d*2.4,q=d%3,$=d===13?.3:2.9+e()*2-q*.7,it=J(Math.cos(U)*$,7+q*1.35+e()*.9,Math.sin(U)*$*.83),Q=lt[2+q],ot=Q.clone().lerp(it,.55).add(W(0,-.48*nt,0));a(Q,ot,.39*nt,4929836,.25*nt),a(ot,it,.26*nt,y,.08*nt);for(let ut=0;ut<13;ut++){let St=nt*(ut<3?1.6:.42+e()*.69),It=(e()-.5)*nt*3.6,At=(e()-.5)*nt*2.8;o(it.x+It,it.y+e()*nt*.93,it.z+At,St,St*(.32+e()*.25),St*.85,i(R),e()*6)}nt>.9&&d%3===0&&k(it.x,it.y,it.z,1.15)}K(X,et,ht,3.1*nt)}function j(X,et,ht,nt){let R=W(X-.4*nt,et+2.9*nt,ht);ir(X,ht,.19*nt,et,R.y,[{x:X,y:et,z:ht,r:.19*nt},{...R,r:.065*nt}]),a(W(X,et,ht),R,.19*nt,y,.065*nt);for(let L=0;L<5;L++){let J=R.clone().add(W(L===4?0:(L%2?-.8:.8)*nt,(L-4)*.44*nt,.32*Math.sin(L)*nt));a(W(X-.3*nt,J.y-.43*nt,ht),J,.07*nt,y);for(let lt=0;lt<6;lt++)o(J.x+(e()-.5)*nt,J.y+e()*.3*nt,J.z+(e()-.5)*nt,.68*nt,.27*nt,.65*nt,i(m),e()*6)}}G(0,-5.8,1.3,7.9,5.6,8691607);for(let[X,et,ht]of Na){a(W(X,-5.8,et),W(X,0,et),ht,4743008,ht*.84);for(let nt=0;nt<9;nt++){let R=Math.cos(nt*.7)*ht*.8,L=Math.sin(nt*.7)*ht*.8;o(X+R,-1.84,et+L,ht*.68,1.2+e()*.65,ht*.75,i(g),nt),o(X+R,-5.2,et+L,ht*.6,1.25+e(),ht*.72,i(g),nt)}}l(.7,-5.775,2.6,3.52,3767417),l(.7,-5.765,2.6,3.31,4693651);for(let X=0;X<25;X++){let et=Math.cos(X*3.8)*3.5+.7,ht=Math.sin(X*3.8)*3.5+2.6;if(X%2)o(et,-5.76,ht,.46,.16,.4,7439229,X);else{let nt=W(et+.16,-5.5+e()*.48,ht);a(W(et,-5.83,ht),nt,.13,8840407,.02),T(nt,1.24,6946807)}}c("\u6D1E\u6E56");for(let X=0;X<6;X++){let et=new Zt(new fi(.96,1,42),new ae({color:14745599,transparent:!0,depthWrite:!1}));et.position.set(X<3?.32:2.36,-5.72,X<3?3:1.42),et.rotation.x=-Hn/2,n.add(et),w.push(ht=>{let nt=(ht*.44+X/3)%1;et.scale.setScalar(.07+nt*1.37),et.material.opacity=.7*(1-nt)})}let tt=new ae({color:13098198,transparent:!0,opacity:.69,side:De,depthWrite:!1});function z(X,et,ht,nt,R){let L=new Zt(new vn(nt,R),tt),J=Wd(128,(d,U,q)=>{let $=d.createLinearGradient(0,0,0,q);$.addColorStop(0,"white"),$.addColorStop(.63,"#adadad"),$.addColorStop(1,"black"),d.fillStyle=$,d.fillRect(0,0,U,q);for(let it=0;it<38;it++)d.fillStyle="rgba(0,0,0,.18)",d.fillRect(e()*U,0,e()*5,q)});L.material=tt.clone(),L.material.alphaMap=J,L.position.set(X,et-R*.5,ht),n.add(L),E.push(L);for(let d=0;d<22;d++){let U=.015+e()*.047;r(X+nt*(e()-.5),et-e()*R*.78,ht+e()*.14,U,.2+e()*1.4,U,i([11525071,14745594,8639175]))}let lt=c("\u7011\u5E03");w.push(d=>lt.position.y=-(d*2%1.3));for(let d=0;d<6;d++)T(W(X+Math.sin(d)*nt*.6,et-R*.84+Math.cos(d)*.55,ht),1.8,13434879,.25)}z(2.9,-.6,.2,1.18,5),l(0,0,0,8.6,14275776),a(W(0,-.62,0),W(0,-.018,0),8.55,8487797);for(let X=0;X<66;X++){let et=X*Wn/66,ht=Math.cos(et)*8.52,nt=Math.sin(et)*8.52;o(ht,-.48,nt,.4+e()*.5,.54+e()*.36,.58,i(g),et),(nt<0||X%4===0)&&o(ht,-.03,nt,.53,.18,.48,i(m)),nt<-.5&&X%3===0&&I(ht*.92,.1,nt*.92,.74,.6+e()),nt<0&&X%8===0&&j(ht,.04,nt,1+e()*.32)}for(let X=0;X<105;X++){let et=e()*Wn,ht=e()*8.15;l(Math.sin(et)*ht,.005+X*8e-5,Math.cos(et)*ht,.025+e()*.43,i([13091999,15524546,13683624]),7)}for(let X=0;X<25;X++){let et=X*Wn/25,ht=3*Math.cos(et),nt=3*Math.sin(et)+2;r(ht,.028,nt,.55,.045,.34,15787722,-et-Hn/2)}c("\u5EAD\u9662"),V(1.35,0,-4.55,1,S),c("\u53E4\u6811"),G(-20,4,-3,3.1,5.4,10660731),V(-20.7,4,-4.1,.54,m),k(-19,6.5,-3);for(let X=0;X<7;X++)I(-15+e()*2,4,-5+e(),.68,1.5);c("\u677E\u98CE\u53F0"),a(W(13.5,2.12,-3),W(13.5,5.98,-3),3.25,5663846,3.84),l(13.5,6,-3,3.85,12961946),l(13.5,2.1,-3,3.25,12892822);for(let X=0;X<30;X++){let et=X*Wn/30,ht=13.5+Math.sin(et)*3.56,nt=-3+Math.cos(et)*3.56;o(ht,4,nt,.69,1.5+e()*.64,.64,i(g),et),o(ht,5.72,nt,.55,.36,.65,i(m),et)}j(15.8,6,-4.4,1.5),c("\u6708\u5C9B"),z(15.1,5.92,.52,1.1,15);function C(X,et,ht,nt){let R=J=>W(X+Math.cos(J)*1.56,et+nt*(1.46+Math.sin(J)*1.56),ht);for(let J=0;J<44;J++){let lt=R(Wn*J/44),d=R(Wn*(J+1)/44);a(lt,d,.145,f),a(lt.add(W(0,0,.12)),d.add(W(0,0,.12)),.043,16369516)}for(let J of[-1,1])r(X+J*1.3,et+nt*.22,ht,.58,.48,.67,y);let L=T(W(X,et+nt*1.5,ht),4,9292225,.56);w.push(J=>L.material.opacity=.4+.2*Math.cos(J*2))}C(13.5,6,-3,1),C(13.5,2.1,-3,-1);for(let X of[1,-1]){let et=X>0?6:2.1;for(let ht=0;ht<26;ht++){let nt=ht*Wn/26,R=W(13.5+Math.cos(nt)*2.8,et+X*.028,-3+Math.sin(nt)*2.8);if(r(R.x,R.y,R.z,.49,.041,.24,15124372,-nt-Hn/2),ht%4===0){let L=R.clone().add(W(0,X*.5,0));a(R,L,.07,y),o(L.x,L.y,L.z,.15,.18,.15,16760928),T(L,.86,16757850)}}}c("\u6708\u95E8");function N(X,et,ht,nt,R,L=1){L>0&&Ac(X,et,ht,nt,nt,R);let J=(lt,d,U)=>{let q=[1,d,-1,-d][U],$=[d,-1,-d,1][U];return W(X+q*nt*lt,et+L*(R*Math.abs(1-lt)**1.8+.49*lt**3*Math.abs(d)**3),ht+$*nt*lt)};for(let lt=0;lt<4;lt++){for(let $=0;$<14;$++){let it=$/7-1,Q=($+1)/7-1;for(let St=0;St<4;St++){let It=St/4,At=(St+1)/4;s(J(It,it,lt),J(It,Q,lt),J(At,Q,lt),J(At,it,lt),$%2?u:f),St>0&&a(J(It,it,lt),J(At,it,lt),.024,5795953)}let ot=J(1,it,lt),ut=J(1,Q,lt);a(ot,ut,.09,f),a(ot.add(W(0,-.078*L,0)),ut.add(W(0,-.078*L,0)),.034,p)}let d=J(.05,-1,lt),U=J(.65,-1,lt),q=J(1.08,-1,lt);a(d,U,.087,f),a(U,q,.087,f)}a(W(X,et,ht),W(X,et+L*(R+.65),ht),.13,5981488,.045),o(X,et+L*(R+.4),ht,.19,.22,.19,p)}function O(X,et,ht,nt,R,L=1){for(let J of[-1,1])for(let lt of[-1,1]){let d=X+J*nt,U=ht+lt*nt;L>0&&nt>=4&&(ir(d,U,.21,et,et+R),Qs(d,U,.21,et,et+R)),r(d,et+L*R*.5,U,.21,R,.21,x),r(d,et+L*.17,U,.38,.34,.38,6446160),r(d,et+L*(R-.27),U,.48,.17,.48,p),L>0&&lt>0&&k(d,et+R-.2,U+.32,.84)}for(let J of[-1,1]){r(X,et+L*(R-.12),ht+J*nt,2*nt+.92,.23,.26,x),r(X+J*nt,et+L*(R-.12),ht,.26,.23,2*nt+.92,x);for(let lt=-3;lt<=3;lt++)r(X+nt*lt/3.3,et+L*(R-.43),ht+J*nt,.05,.38,.07,p)}}for(let X=0;X<3;X++){let ht=X*3.4,nt=-2.5,R=4.5-X*.25;X>0&&(l(-5,ht,nt,X===1?7.5:7,12617300),a(W(-5,ht-.19,nt),W(-5,ht-.01,nt),X===1?7.5:7,y)),O(-5,ht,nt,R,2.76);for(let J=-8;J<=8;J++)r(-5+J*R/8,ht+1.24,nt-R,.06,2.5,.1,y);r(-5,ht+1.3,nt-R-.06,R*2,2.6,.08,15705944);for(let J=-4;J<=4;J++)Qs(-5+J*R/4,nt-R,.22,ht,ht+2.6);let L=R+.91;if(X===2)N(-5,ht+2.76,nt,L,1.56);else for(let J=0;J<4;J++){let lt=(d,U)=>W(-5+Math.cos(J*Hn/2)*d-Math.sin(J*Hn/2)*U,ht+2.77+.33*(L-d)+.38*(Math.abs(U)/L)**4,nt+Math.sin(J*Hn/2)*d+Math.cos(J*Hn/2)*U);for(let d=-9;d<9;d++){let U=d/9,q=(d+1)/9,$=lt(L,U*L),it=lt(L,q*L);s($,it,lt(R,R*q),lt(R,R*U),d%2?u:f),a($,it,.055,p),a($,lt(R,R*U),.032,5795953)}}c("\u697C"+X)}K(-5,0,-2.5,4.5),O(13.5,2.1,-4.35,1.25,2.46,-1),N(13.5,-.36,-4.35,1.89,1.15,-1),c("\u5012\u9601");for(let[X,et,ht,nt]of[[5.5,4,-3,2.35],[-11.5,-2.6,6,1.28]]){a(W(X,et-.32,ht),W(X,et-.015,ht),nt*.94,y,nt),l(X,et,ht,nt,12554333);for(let R=0;R<18;R++){let L=R*Wn/18;a(W(X,et+.007,ht),W(X+nt*Math.cos(L),et+.007,ht+nt*Math.sin(L)),.014,y)}}a(W(1.2,1,-4),W(5.5,3.8,-3),.44,y,.31),a(W(-11.5,-2.85,6),W(-6.25,-5.9,4.4),.26,y),c("\u6728\u53F0");for(let{a:X,b:et,w:ht,len:nt,ux:R,uz:L,id:J,from:lt,to:d}of Ss){let $=function(Q,ot,ut){return X.clone().lerp(et,Q).add(W(-L*ot*ht*.49,ut,R*ot*ht*.49))};if(bn.has(lt.id)||bn.has(d.id)){let Q=W(-L*ht/2,0,R*ht/2),ot=Math.min(X.y,et.y)<-12,ut=ot?9483692:Math.max(X.y,et.y)>12?10397590:13213300,St=Math.ceil(nt/2);for(let At=0;At<St;At++){let Tt=X.clone().lerp(et,At/St),bt=X.clone().lerp(et,(At+1)/St);if(s(Tt.clone().add(Q),Tt.clone().sub(Q),bt.clone().sub(Q),bt.clone().add(Q),At%3?ut:11181703),At%4===0){let Ot=Tt.addScaledVector(Q,At%8?1:-1);a(Ot.clone().add(W(0,-.3,0)),Ot.clone().add(W(0,1,0)),.085,y),o(Ot.x,Ot.y+1,Ot.z,.18,.24,.18,ot?8579550:p)}}let It=c("\u957F\u9053"+J);It.userData.outer=!0;continue}let U=Math.ceil(nt/(ht===6?1.25:.27)),q=-Math.atan2(L,R);for(let Q=0;Q<U;Q++){let ot=$((Q+.5)/U,0,-.073);r(ot.x,ot.y-.05,ot.z,nt/U+.007,.24,ht,i([12486229,11566154,12750173,11763799]),q)}for(let Q of[-1,1]){let ot=Math.ceil(nt/(ht===6?5:1.55));a($(0,Q,-.15),$(1,Q,-.15),.092,y);for(let ut=0;ut<=ot;ut++){let St=$(ut/ot,Q,.63);a($(ut/ot,Q,-.19),St,.07,x),o(St.x,St.y,St.z,.095,.1,.095,p),ut<ot&&(a($(ut/ot,Q,.48),$((ut+1)/ot,Q,.48),.048,y),a($(ut/ot,Q,.22),$((ut+1)/ot,Q,.22),.023,y))}}let it=c("\u6865"+J);it.userData.outer=ht===3}a(W(-2.75,.01,2),W(-2.75,.62,2),.27,6639939,.37),a(W(-2.75,.62,2),W(-2.75,.75,2),.84,y);for(let X=0;X<4;X++){let et=Math.cos(X*Hn/2),ht=Math.sin(X*Hn/2);a(W(-2.75+et*.45,.75,2+ht*.45),W(-2.75+et*.45,.89,2+ht*.45),.085,16446430,.12),a(W(-2.75+et*1.35,0,2+ht*1.35),W(-2.75+et*1.35,.34,2+ht*1.35),.3,9932147)}o(-2.75,.92,2,.25,.19,.25,4879465,0,!0),Qs(-2.75,2,.58,0,.74),K(-2.75,.02,2,1.6);for(let X=0;X<7;X++)l(-.7+Math.sin(X*.64),.024,6.8-X*1.42,.42,11971729,9);for(let[X,et]of[[-6,4.4],[6,4.6],[-2.5,-4],[6.9,-2.5]])r(X,.62,et,.17,1.24,.17,y),r(X,1.18,et,.42,.54,.42,16755533),r(X,1.54,et,.65,.15,.65,f),o(X,1.72,et,.16,.19,.16,p),T(W(X,1.25,et+.25),1.77,16752692);for(let X=0;X<220;X++){let et=e()*Wn,ht=6.65+e()*1.8,nt=ht*Math.cos(et),R=ht*Math.sin(et),L=W(nt,.019,R),J=e()*.42+.07;s(L,W(nt+.09,.02,R),W(nt+.16,J,R+.08),W(nt+.15,J,R+.08),i(m)),X%3===0&&o(nt+.15,J,R+.08,.079,.08,.075,i([16768685,15685922,16182736]))}c("\u8336\u5EA7");let{x:H,z:Z}=Ua;l(H,.036,Z,1.13,4619377,24),l(H,.043,Z,.94,7907450,24);for(let X=0;X<12;X++){let et=X*Wn/12;a(W(H,.05,Z),W(H+Math.cos(et),.054,Z+Math.sin(et)),.018,13489557),o(H+Math.cos(et)*.89,.085,Z+Math.sin(et)*.89,.27,.13,.14,X%2?16758689:16286038,et)}l(H,.061,Z,.23,p,12),c("\u5F39\u83B2");for(let[X,et,ht,nt]of[[4,0,-3,3.2],[-5,3.4,-2.5,2.4],[-5,6.8,-2.5,2.4],[-6,0,4.4,1],[6,0,4.6,1],[15.2,6,-4,2],[2,-5.8,-3,4],[-3,-5.8,-3,3]])K(X,et,ht,nt);for(let[X,et]of[[-6,4.4],[6,4.6],[-2.5,-4]]){let ht=function(R,L){let J=new Zt(new vn(4.5,4.5),new ae({map:A,color:16748569,blending:Sa,transparent:!0,depthWrite:!1}));return J.rotation.x=-Hn/2,J.position.set(R,.069,L),n.add(J),J}(X,et);w.push(R=>ht.material.opacity=(Vt?.78:.25)+.058*Math.sin(R*4+X))}let pt=h.length;e0({block:r,pole:a,rock:o,face:s,disk:l,chunk:c,rand:e,pick:i,pine:j,tree:V,arch:C,falls:z,roof:N,pavilion:O,lantern:k,glow:T,moving:w}),t0({block:r,pole:a,rock:o,face:s,disk:l,chunk:c,rand:e,pine:j,tree:V,roof:N,pavilion:O,lantern:k,glow:T,moving:w});for(let{a:X,b:et,ux:ht,uz:nt,w:R,len:L,deck:J}of yi){let lt=(q,$,it=0)=>W(X.x+ht*q-nt*$,X.y+(et.y-X.y)*Math.max(0,q/L)+it,X.z+nt*q+ht*$),d=R/2,U=Math.ceil(L/.52);for(let q=-1;q<U;q++){let $=q<0?-.65:q*L/U,it=(q+1)*L/U;s(lt($,d,.025),lt(it,d,.025),lt(it,-d,.025),lt($,-d,.025),q%2?12946517:14263918),q>=0&&a(lt($,-d,.025),lt($,d,.025),.025,y)}for(let q of[-1,1]){let $=q*d;a(lt(0,$,-.08),lt(L,$,-.08),.14,y);let it=Math.ceil(L/3);for(let ut=0;ut<=it;ut++){let St=ut*L/it;a(lt(St,$,-.42),lt(St,$,.58),.09,y),ut<it&&a(lt(St,$,.5),lt((ut+1)*L/it,$,.5),.047,p)}let Q=lt(L,$,2.75),ot=lt(L,$-q*.54,2.75);a(lt(L,$,-1.7),Q,.11,x),a(lt(L,$+q*.18,2.75),ot,.08,y),k(ot.x,ot.y,ot.z,1.46)}c(J.name+"\u706F\u6E21")}for(let X of h.slice(pt))X.userData.outer=!0;for(let X=0;X<24;X++){let et=(e()>.5?1:-1)*(98+e()*26),ht=e()*23-8,nt=e()*123-64,R=.25+e()*1.45;o(et,ht,nt,R,1.75*R,R,i(g),X),o(et,ht+R,nt,R*.9,R*.71,R,i(m),X),X%3===0&&j(et,ht+R,nt,R*.66)}c("\u8FDC\u5CF0");let Mt=new Fe,Lt=new Float32Array(330*3);for(let X=0;X<Lt.length;X++)Lt[X]=(e()-.5)*(X%3===1?23:41);Mt.setAttribute("position",new Ye(Lt,3));let _t=new uc(Mt,new Ia({color:16768629,size:.064,transparent:!0,opacity:.84,depthWrite:!1}));n.add(_t);let Pt=new Qt;for(let X=0;X<15;X++){let et=.16+Math.sin((X+1)*Hn/16)*.59;o(-X*.39,0,0,et*.85,et*.63,et*.54,X%4===0?13525039:15976851,0,!0)}for(let X of[-1,1])s(W(-4.8,.1,0),W(-6.9,X*1.36,.22),W(-6.4,X*.42,0),W(-5.1,0,0),14047275),s(W(-2,.12,0),W(-3.5,.47,X*1.45),W(-2.8,0,X*1.17),W(-1.55,0,.18*X),14841657),o(-.62,.12,X*.26,.085,.1,.07,f);Pt.add(c("\u4E91\u9CA4")),n.add(Pt);let Vt=!1;function dt(X,et){Vt=X==="night";let ht=X==="line";n.background=new Wt(Vt?1582905:ht?16316655:14869977),n.fog=new oc(Vt?2176336:ht?15987691:15790054,.0016+et*.004),_.material.color.set(Vt?3162981:ht?16776184:16777215),b.material.color.set(Vt?16773052:12473920),v.intensity=Vt?1.42:1.92,M.intensity=Vt?1.45:2.2,v.color.set(Vt?9021918:16775922),M.color.set(Vt?10536447:16775147)}function de(X,et,ht,nt,R,L){let J=Math.max(1,L/53);_.scale.setScalar(J*1.85),b.scale.setScalar(J*1.83),_.position.copy(et.position),b.position.copy(et.position).add(W(-43,-1,-83).multiplyScalar(J*1.83)),b.quaternion.copy(et.quaternion),_t.rotation.y=X*.025,_t.position.y=Math.sin(X*.32)*.62,Pt.position.set(Math.sin(X*.083+.85)*25,11.6+Math.sin(X*.51)*1.64,-15+Math.cos(X*.083+.85)*6),Pt.rotation.set(0,X*.083+.85,Math.cos(X*.51)*.17),w.forEach(lt=>lt(X));for(let lt of[...E,...D,_t,Pt])lt.visible=(lt===Pt||lt===_t||lt.position.distanceToSquared(R)<(nt?38:58)**2)&&(!ht||lt.position.y<ht)&&(!nt||!lt.isSprite||Vt||lt.position.y<0)}let zt=h.filter(X=>X.parent===n);for(let X of zt)X.geometry.computeBoundingBox(),X.geometry.computeBoundingSphere();return{parts:zt,palette:dt,update:de,spots:P,lampMap:A}}var gt=n=>document.querySelector(n),Zn=gt("#space"),rs=gt("#scene-canvas"),ln=new gc,ia=new ee,i0=new Xn(W(0,-1,0),0),qt=new Set,ur=new Map,dr=new ee,yt={target:W(),center:W(),yaw:0,angle:.29,dist:43,r:43,sign:1},y0=Jg(),fu=$g(),Gr=matchMedia("(prefers-reduced-motion: reduce)"),v0={heading:"\u822A\u5411\u8DDF\u968F",free:"\u81EA\u7531\u63A2\u7D22",drag:"\u81EA\u7531\u62D6\u62FD"},_0=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"],sa=null,Ps=null,ta=0,qd=0,Xd=W(0,0,1);function Kd(n){Ps!==null||rt?.host||rt?.d.gift!=="\u9041\u5F71"||(Ps=n,fr())}function pr(n=!1){Ps=null,rt?.shading&&(_d(rt,n),n&&mi())}var Qd=new ee;function rf(n){n&&Qd.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ln.setFromCamera(ke.locked()?ia.set(0,0):Qd,be);let t=Sd(ln.ray,rt,Ze),e=Qm(rt,ln.ray,wt.blobs,Ze,t?t.distance+.45:1/0);return e||(t&&t.p.distanceTo(rt.p)<=40?t:null)}function $d(n){let t=rf(n);if(!tg(rt,t,wt.burst)){Xt("\u70B9\u4EAE\u7D2B\u73AF\u7684\u6811\u5E72\u3001\u5899\u9762\u3001\u77F3\u67F1\u6216\u4F19\u4F34",1400);return}Je?.blink(),pu(),Xt("\u5F71\u8DC3 \xB7 "+t.name,900)}var ce=null,tf=10,of=()=>ce?Math.max(0,(ce.until-performance.now())/1e3):0;function qi(){if(!ce||ce.active)return;let n=ce.host;n.pair?.pair===n&&wt.release(n.pair),wt.stop(n),n.mode="player",n.task="\u9644\u5F71",n.cool=0;let t=te(n.p,n.sign,.12);n.floor=!!t&&Math.abs(t.y-n.p.y)<.15,n.floor&&(n.p.y=t.y,n.sign>0&&(n.safe=n.p.clone())),ce.active=!0}function ra(n=!1){if(!ce)return;let{shadow:t,host:e,active:i}=ce;if(ce=null,hr(!0),uu(!0),Is=sa=Ps=null,qt.delete("q"),qt.delete(" "),i){if(wt.water.reset(),wt.metal.reset(),wt.seal.clearMark(),wt.wind.endLoan(e),!te(e.p,e.sign,.35)){let s=e.sign<0?jt.under.p:e.safe||jt.tea.p;e.p.copy(s)}wt.release(e),e.cool=0,e.visitPoint=e.local&&e.p.distanceTo(e.local.center)>e.local.r?e.p.clone():null}e.root.visible=!0,t.p.copy(e.p),t.sign=e.sign,rt=pe=t,n||pr(),An()}function ru(){if(ce&&ra(!0),rt?.d.gift!=="\u9041\u5F71")return;if(rt.host){pr(!0),Xt("\u8DC3\u51FA\u5F71\u5B50",900);return}let n=rf()?.host;if(!eg(rt,wt.blobs,n)){Xt("\u7784\u51C6\u4E00\u53EA\u56E2\u5B50\uFF0C\u6216\u9760\u8FD1\u4F19\u4F34\u518D\u6309 R",1800);return}let t=rt.host;ce={shadow:rt,host:t,active:!1,until:performance.now()+tf*1e3},Ps=null,qt.delete("q"),rt=pe=t,An(),pu(),mu();let e=Ke()?" \xB7 G \u5524\u6F6E":Qe()?" \xB7 G \u9F99\u5377\u98CE":Un()?" \xB7 G \u63A5\u4F19\u4F34":rn()?" \xB7 G \u8BBE\u951A\u6216\u8FD4\u56DE":"";Xt("\u501F\u7528"+t.d.gift+" "+tf+" \u79D2 \xB7 Q "+Fr[t.d.gift]+e+" \xB7 R \u8131\u79BB",3200)}function MS(){if(ce){if(!ce.shadow.host||!wt.blobs.includes(ce.host)){ra();return}of()||(ra(!0),Xt("\u501F\u7528\u7ED3\u675F\uFF0C\u7EE7\u7EED\u9644\u5F71 \xB7 R \u6216\u7A7A\u683C\u8DC3\u51FA",2e3))}}function wS(){let n=rt,t=gt("#shadow-focus");t.hidden=!n?.shading||!!n.host||!ke.locked();let e=n?.shading&&!n.host?rf():ce?.host||n?.host;t.classList.toggle("on",!!e),wt.highlight(e,n?.sign,!!(ce||n?.host))}var sn="heading",ke,qr=!1,Hr=0,oa=0,cn=!1,af=0,sl=()=>_0.some(n=>qt.has(n)),s0=()=>rt&&!(Jn&&cn)&&!aa&&Zn.classList.contains("active")&&gt("#atlas").hidden&&gt("#blob-card").hidden&&gt("#worry-modal").hidden&&gt("#palette").hidden&&!qt.has("alt")&&(sn==="free"||sn==="heading"&&(sl()||Yt?.pointerId===null||qn?.id==="q"));function Ka(n,t){Yt?.active&&(n/=Yt.zoom,t/=Yt.zoom),qr?(Hr-=n,oa=$t(oa+t,-1.4-yt.angle,1.42-yt.angle)):(yt.yaw-=n,cn||(yt.angle=$t(yt.angle+t,-1.46,1.48)),af=ri+4)}function mr(n){cn=n,gt("#overhead").setAttribute("aria-pressed",String(n)),gt("#overhead").textContent=n?"\u8FD8\u539F":"\u4FEF\u89C6"}function M0(){mr(!1),Pi=!Pi,An()}function r0(){kn(),sn={heading:"free",free:"drag",drag:"heading"}[sn],na("steering",sn),An(),Xt({heading:"\u822A\u5411\u8DDF\u968F \xB7 W \u524D\u8FDB\uFF0CA / D \u8F6C\u5F2F\uFF0CS \u6389\u5934\uFF0C\u53F3\u952E\u56DE\u671B",free:"\u81EA\u7531\u63A2\u7D22 \xB7 \u79FB\u52A8\u9F20\u6807\u73AF\u89C6\uFF0CAlt \u4E34\u65F6\u91CA\u653E\uFF0CEsc \u89E3\u9501",drag:"\u81EA\u7531\u62D6\u62FD \xB7 WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u73AF\u89C6"}[sn]),sn==="free"&&ke.lock()}var w0={all:["\u5168\u666F","\u6816\u58A8\u6D1E\u5929",[1,1,0],44,.265,.115,0],top:["\u6811\u53F0","\u6811\u4E0A\u8336\u53F0",[2,4,-3],16,.3,-.52,0],yard:["\u5EAD\u9662","\u6816\u58A8\u5EAD",[0,.55,2],15,.39,.21,0],lake:["\u6D1E\u6E56","\u4F0F\u6CC9\u6D1E",[0,-5.2,2],16,.32,.05,-.7],isle:["\u6D6E\u5C9B","\u6708\u95E8\u6D6E\u5C9B",[13.5,4.5,-3],19,.07,.34,0],below:["\u5012\u60AC","\u5012\u60AC\u5EAD",[13.5,1.25,-3],11,-.46,-.14,0]},SS={all:"M2 8l10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",top:"M12 22V10 M8 14H4L12 2l8 12h-4l5 4H3l5-4",yard:"M2 11l10-8 10 8H2M5 11v9h14v-9M10 20v-6h4v6",lake:"M2 8q2 3 5 0t5 0 5 0 5 0M2 13q2 3 5 0t5 0 5 0 5 0M2 18q2 3 5 0t5 0 5 0 5 0",isle:"M2 15l7-11 5 8 3-5 5 8H2M4 19h14M10 22h4",below:"M3 4h18M5 8l7 13 7-13zM10 8l2 5 2-5",watch:"M2 12Q12 -2 22 12Q12 26 2 12M16 12a4 4 0 1 0-8 0a4 4 0 0 0 8 0",toy:"M22 12a10 10 0 1 0-20 0a10 10 0 1 0 20 0M5 5q4 13 14 14M5 19Q6 8 19 5",play:"M5 19q-4-2-3-7C4 2 19 2 22 12q1 8-10 8z M9 11v3M15 11v3",gold:"M4 20L9 6l7-4 4 6-3 8L4 20l10-10 M5 5l1-3M2 7l3 1M18 20l3-2",clean:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",jump:"M12 21V3M5 10l7-7 7 7",exit:"M11 4H4v16h7M9 12h13l-5-5M22 12l-5 5"},S0=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+SS[n]+'"/></svg>',We,be,Xr,oi,wt,ef=!1,pe=null,rt=null,Pi=!1,Ri=!1,Ze=0,ri=0,ea=0,b0=0,o0="",os="all",jn=null,Ya=0,a0=0,Qa=1,En,l0=!1,c0=0,aa="",Wr="",tl=null,el,ja,T0,au,lf,nf,E0,Jn=!1,u0=n=>n.d.name&&(n.d.named||!/^墨[一二三四五六七八九十]+$/.test(n.d.name))?n.d.name:n.d.gift+"\u56E2\u5B50";function Xt(n,t=3300){let e=gt("#space-hint");e.textContent=n,e.style.opacity=1,clearTimeout(a0),a0=setTimeout(()=>e.style.opacity=0,t)}function na(n,t){se(e=>e.settings[n]=t,{silent:!0})}function Ls(n,t=!1){$r(),os=n;let[,e,i,s,r,o,a]=w0[n];yt.target.set(...i),yt.angle=r,yt.yaw=o,yt.dist=s*Math.max(1,(n==="all"?1.29:.8)/be.aspect),Ze=a,t&&(yt.center.copy(yt.target),yt.r=yt.dist),gt("#place").textContent=e,document.querySelectorAll("#layers button").forEach(l=>l.classList.toggle("on",l.dataset.at===n)),n==="lake"&&Xt("\u5DF2\u5256\u5F00\u4E0A\u5C42\uFF0C\u53EF\u4EE5\u6CBF\u5916\u4FA7\u6808\u9053\u8D70\u56DE\u5EAD\u9662"),(n==="isle"||n==="below")&&Xt("\u5316\u8EAB\u540E\u9760\u8FD1\u6708\u95E8\uFF0C\u6309 E \u7A7F\u5230\u5C9B\u7684\u53E6\u4E00\u9762")}function kn(n=!1){Za=Ja=null,n!==!0&&ra(),pr(),hr(!0),uu(!0),Is=null,ke?.unlock(),fu.clear(),qr=!1,Hr=oa=0,sa=null,rt&&(rt.chainWater=!1),rt&&(rt.boosting=!1),qt.clear(),dr.set(0,0),gt("#joy-knob").style.transform="",jn?.held&&wt.release(jn.b),ur.clear(),jn=null,Ya=0}function cf(){gt("#journal").close(),kn(),ea=0,Nn(),gt("#atlas").hidden=!0,gt("#blob-card").hidden=!0}function $r(){ra(),wt.metal.reset(),rt&&(wt.release(rt),rt.root.visible=!0),kn(),Jn=!1,mr(!1),Ri=!1,rt=pe=null,Pi=!1,Ze=0,yt.sign=1,gt("#blob-card").hidden=!0,Zn.classList.remove("playing"),An()}function as(n,t=!1,e=!1){!n||n.pet||Je&&!t||(wt.metal.reset(),kn(),rt&&rt!==n&&(rt.root.visible=!0,wt.release(rt)),t||(Jn=!1),mr(Jn),af=0,Pi=!1,pe=n,rt=t?n:null,Ri=e,os="",t&&(wt.stop(n),n.cool=0,n.mode="player",n.task="\u5316\u8EAB",n.floor=!1,n.root.visible=!0),yt.dist=t?5.6:7.4,yt.angle=t?.28:.42,yt.sign=n.sign,yt.yaw=t?n.facing+Math.PI:0,Zn.classList.toggle("playing",t),gt("#blob-card").hidden=!0,document.querySelectorAll("#layers button").forEach(i=>i.classList.remove("on")),t&&(sn==="free"&&ke.lock(),Xt(matchMedia("(pointer:coarse)").matches?"\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u4FA7\u5207\u6362\u955C\u5934":sn==="heading"?"W \u524D\u8FDB \xB7 A/D \u8F6C\u5F2F \xB7 S \u6389\u5934 \xB7 Tab \u5207\u6362\u955C\u5934":"WASD \u79FB\u52A8 \xB7 Tab \u5207\u6362\u955C\u5934 \xB7 V \u89C6\u89D2")),An())}function Yd(n=1){let t=wt.blobs.filter(i=>!i.pet&&(i===pe||i.p.distanceTo(yt.target)<22)),e=t.indexOf(pe);as(t[(e+n+t.length)%t.length],!!rt)}function A0(){let n=wt.blobs.filter(i=>!i.pet&&i!==pe&&!i.distant&&i.p.distanceTo(yt.target)<15&&(i.mode==="pair"||i.cast>0||i.task==="\u8FFD\u7EE3\u7403")),t=wt.blobs.filter(i=>!i.pet&&!i.distant&&i.p.distanceTo(yt.target)<15),e=n.length?n:t.length?t:wt.blobs.filter(i=>!i.pet&&!i.distant);as(e[Math.floor(Math.random()*e.length)],!1,!0),b0=ri+9}function lu(){if(rt){let e=ce?.shadow||rt;$r(),as(e);return}let n=os==="below"?-1:1,t=wt.blobs.filter(e=>!e.pet&&e.sign===n).sort((e,i)=>e.p.distanceToSquared(yt.target)-i.p.distanceToSquared(yt.target))[0];as(pe||t||wt.blobs[0],!0)}function Ds(){return W(-Math.sin(yt.yaw)*yt.sign,0,-Math.cos(yt.yaw))}var Un=()=>rt?.d.gift==="\u5FA1\u91D1",Ke=()=>rt?.d.gift==="\u5FA1\u6C34",Qe=()=>rt?.d.gift==="\u5FA1\u98CE",rn=()=>rt?.d.gift==="\u7A7A\u95F4",ls=()=>!!Je?.competitive(),Za=null,Ja=null,C0=()=>rn()||rt?.shading;function cu(n=!1){let t=Number(qt.has("w")||qt.has("arrowup"))-Number(qt.has("s")||qt.has("arrowdown")),e=Number(qt.has("d")||qt.has("arrowright"))-Number(qt.has("a")||qt.has("arrowleft")),i=Number(qt.has(" "))-Number(qt.has("x")),s=Ds(),r=s.clone().multiplyScalar(t);return r.addScaledVector(W(-s.z*yt.sign,0,s.x*yt.sign),e),r.y=i*rt.sign,r.lengthSq()?r.normalize():n?be.getWorldDirection(W()):s}function R0(){wt.wind.rush(rt,cu())?Yn():Xt("\u98CE\u51B2\u6062\u590D\u4E2D",700)}function pu(){yt.sign=rt.sign,yt.center.copy(rt.p),yt.center.y+=rt.sign*.64,yt.target.copy(yt.center),Yn(),Gr.matches||gt("#space-vignette").animate([{backgroundColor:"#172427e0"},{backgroundColor:"#17242700"}],{duration:330,easing:"ease-out"})}function jd(){if(!(!rn()||Yt)){if(!wt.seal.remaining){Xt(wt.seal.set(rt)?"\u951A\u70B9\u5DF2\u8BBE \xB7 30 \u79D2\u5185\u6309 R \u8FD4\u56DE":"\u6B64\u5904\u65E0\u6CD5\u8BBE\u951A",1400);return}if(!wt.seal.back(rt)){Xt("\u951A\u70B9\u8D85\u51FA 300 \u7C73\u6216\u843D\u70B9\u4E0D\u53EF\u7528",1600);return}Je?.blink(),pu(),Xt("\u56DE\u5230\u7A7A\u95F4\u951A\u70B9",1300)}}function nl(n){Yt&&rn()?Yt.range=$t((Yt.range??Yt.target?.distance??100)*n,2,200):Yt&&(Yt.zoom=$t(Yt.zoom*n,1,12))}var qn=null;function ou(n,t){if(n==="push"&&t==="q"){R0();return}ls()||(qi(),!(!Qe()||qn)&&(qn={kind:n,id:t,start:performance.now()},n==="pull"&&Yn(),t==="q"&&sn==="heading"&&ke.lock()))}function uu(n=!1){let t=qn?.kind==="push"&&performance.now()-qn.start<220;qn=null,wt?.wind.direct(null,null),t&&!n&&Qe()&&fr(),ke&&sn==="heading"&&!sl()&&!Yt&&!qn&&ke.unlock()}function sf(){if(qi(),!Qe())return;Is=null;let n=wt.wind.flight(rt);Yn(),An(),Xt(n?"\u4E58\u98CE \xB7 \u7A7A\u683C\u5347\u9AD8\uFF0CX \u4E0B\u964D\uFF0CShift \u52A0\u901F\uFF0CF \u843D\u4E0B":"\u6536\u98CE\u843D\u5730",2100)}function h0(){if(ls()||(qi(),!Qe()))return;let n=rt,t=Ds(),e=n.p.clone(),i=$t(1.25/Math.tan($t(yt.angle,.14,1.15)),2,9);for(let s=i;s>=0;s-=.5){let r=e.clone().addScaledVector(t,s),o=te(r,n.sign,1.6);if(!(!o||Math.abs(o.y-e.y)>(n.fly?50:3))&&(r.y=o.y,wt.wind.summon(r,n.sign,ce?.host))){Yn(),Xt(ce?"\u9F99\u5377\u98CE \xB7 \u501F\u7528\u7ED3\u675F\u65F6\u6536\u98CE":"\u9F99\u5377\u98CE \xB7 12 \u79D2 \xB7 \u6309 E \u9001\u4E00\u9897\u7EE3\u7403\u8FDB\u53BB",2500);return}}Xt("\u524D\u65B9\u6CA1\u6709\u843D\u811A\u5904\uFF0C\u79FB\u5230\u5C9B\u9762\u4E0A\u65B9\u8BD5\u8BD5")}function bS(){if(!qn||!Qe()||qn.kind==="push"&&performance.now()-qn.start<220)return;!wt.wind.kind&&qn.kind==="push"&&Yn();let n=cn?1.29:yt.angle,t=Ds().multiplyScalar(Math.cos(n)).setY(-Math.sin(n)*rt.sign);wt.wind.direct(rt,qn.kind,t)}var Yt=null,Is=null;function d0(n=null){qi(),!(!(Un()||rn())||Yt||wt.metal.moving)&&(Yt={pointerId:n,start:performance.now(),zoom:2,target:null,active:!1},n===null&&ke.lock())}function TS(){!Yt||Yt.active||performance.now()-Yt.start<230||(Yt.active=!0,Yt.elapsed=0,rt.aiming=!0,Yt.overhead=cn,mr(!1),qr=!1,Hr=oa=0,gt("#scope").classList.toggle("ink-eye",rn()),gt("#zoom-tools").hidden=!1,gt("#scope").hidden=!1,Zn.classList.add("aiming"),Xt(rn()?"\u6EDA\u8F6E\u9009\u8DDD\u79BB \xB7 \u84C4\u6EE1\u677E\u5F00\u8DE8\u8D8A \xB7 \u53F3\u952E\u53D6\u6D88":Yt.pointerId===null?"\u6EDA\u8F6E\u53D8\u7126 \xB7 \u6731\u5370\u4EAE\u8D77\u53EF\u843D\u811A \xB7 \u677E\u5F00\u8DC3\u8FDB \xB7 \u53F3\u952E\u53D6\u6D88":"\u6ED1\u52A8\u7784\u51C6 \xB7 \u6731\u5370\u4EAE\u8D77\u540E\u677E\u5F00\u8DC3\u8FDB",3200))}function hr(n=!1){if(!Yt)return;let t=Yt;if(Yt=null,sn==="heading"&&!sl()&&ke.unlock(),!t.active){!n&&performance.now()-t.start<230&&fr();return}if(rt.aiming=!1,mr(t.overhead),be.fov=39,be.updateProjectionMatrix(),gt("#zoom-tools").hidden=!0,gt("#scope").hidden=!0,Zn.classList.remove("aiming"),n){Xt("\u5DF2\u53D6\u6D88",750);return}if(!t.target){Xt("\u6CA1\u6709\u843D\u811A\u5904\uFF0C\u5BF9\u51C6\u5C9B\u9762\u6216\u6808\u9053\u518D\u8BD5\u8BD5",1800);return}if(rn()){if(t.elapsed<dd(rt.p.distanceTo(t.target.p))){Xt("\u7A7A\u95F4\u672A\u5EFA\u7ACB\uFF0C\u6309\u4F4F Q \u7B49\u5F85\u84C4\u6EE1",1200);return}wt.seal.cross(rt,t.target)?(Je?.blink(),pu(),Xt("\u8DE8\u8D8A\u81F3"+t.target.name,1e3)):Xt("\u8D85\u8FC7\u5F53\u524D\u8DE8\u8D8A\u8DDD\u79BB",1e3);return}wt.metal.dash(rt,t.target)&&(Yn(),Xt("\u8E0F\u91D1\u8DC3\u8FDB \xB7 "+t.target.name,1250))}function f0(){if(!(!rt||Yt||wt.metal.moving)){if(qi(),Ke()&&wt.water.climb(rt)){Js(),Xt("\u9006\u7011\u800C\u4E0A");return}if(!(rt.swim&&!rt.host)){if(rt.shading){pr(!0);return}Un()?wt.metal.jump(rt):rt.fly||(Qe()&&(Is=performance.now()),wt.jump(rt)),mi()}}}function p0(){if(!ls()&&(qi(),!(!Un()||Yt||wt.metal.moving)))if(wt.metal.count)wt.metal.unload(),fn(),Xt("\u4F19\u4F34\u4EEC\u843D\u5730\u5566",1e3);else{let n=wt.metal.gather(rt);n&&ka(),Xt(n?"\u63A5\u4E0A\u4E86 "+n+" \u53EA\u56E2\u5B50 \xB7 \u518D\u6309 "+(ce?"G":"R")+" \u653E\u4E0B":"\u5230\u4F19\u4F34\u8EAB\u8FB9\u518D\u6309 "+(ce?"G":"R"),2e3)}}function Zd(n){if(ls()||(qi(),!Un()||Yt||wt.metal.moving))return;ke.locked()?ln.setFromCamera(ia.set(0,0),be):du(n);let e=wt.blobs.filter(r=>!r.pet&&r!==rt&&r.root.visible&&r.sign===rt.sign).map(r=>r.ball);for(let r of wt.items)r.worry||e.push(r.obj.children[0]);let i=ln.intersectObjects(e,!1).find(r=>!Ze||r.point.y<=Ze),s=i&&(i.object.userData.blob||wt.items.find(r=>r.obj===i.object.parent));if(!s){Xt("\u70B9\u56E2\u5B50\u6216\u7EE3\u7403\u6258\u8D77 \xB7 "+(ce?"G":"R")+" \u4E00\u8D77\u63A5\u8D70",1300);return}s.riding?(wt.metal.unload(s,be.getWorldDirection(W())),mi(),Xt(s.obj?"\u63A5\u7403\uFF01":"\u843D\u5730\u5566",850)):wt.metal.board(rt,s)?(fn(2),Xt(s.obj?"\u518D\u70B9\u7EE3\u7403\u5C06\u5B83\u63B7\u51FA":"\u518D\u70B9\u4E00\u4E0B\u653E\u4E0B\uFF0C"+(ce?"G":"R")+" \u653E\u4E0B\u5168\u90E8",1600)):Xt(wt.metal.count>=6?"\u5DF2\u5E26\u4E0A\u516D\u4E2A\u4F19\u4F34\u6216\u7EE3\u7403":"\u518D\u9760\u8FD1\u4E00\u4E9B",1e3)}function m0(){if(!ls()&&Ke()){if(qi(),rt.boat||rt.climbing){Xt("\u4E0B\u8239\u6216\u79BB\u5F00\u7011\u5E03\u540E\u518D\u5524\u6F6E");return}if(wt.water.tide){Xt("\u6D6A\u6F6E\u8FD8\u5728\u524D\u884C\uFF0C\u6309 Q \u8DC3\u79BB\u6D6A\u5C16");return}wt.water.wave(rt,Ds())&&(Js(),Xt("\u4E58\u6D6A \xB7 \u6309 Q \u8DC3\u79BB\u6D6A\u5C16",1350))}}function Jd(n){if(ls()||!Ke())return;qi(),ke.locked()?ln.setFromCamera(ia.set(0,0),be):du(n);let t=wt.blobs.filter(s=>!s.pet&&s!==rt&&s.root.visible&&s.sign===rt.sign).map(s=>s.ball);t.push(...wt.water.art.shells.filter(s=>s.visible));let e=ln.intersectObjects(t,!1).find(s=>!Ze||s.point.y<=Ze),i=wt.water.bubble(rt,e?.object.userData.blob);if(!i){Xt("\u70B9\u9644\u8FD1\u7684\u4F19\u4F34\u5957\u4E0A\u6C34\u6CE1\uFF0C\u518D\u70B9\u4E00\u4E0B\u6233\u7834",1400);return}i==="pop"?mi():fn()}function fr(){if(ls()&&Qe()){R0();return}if(!rt||Yt||wt.metal.moving)return;qi();let n=rt;if(ls()&&Un()){wt.metal.launch(n,cu(!0),!1);return}let t=n.d.gift;if(t==="\u5FA1\u6C34"&&(n.boat||n.climbing||n.swim&&n.p.y<Nt-.85)){Xt(n.boat?"\u4E0B\u8239\u540E\u5373\u53EF\u8E0F\u83B2":n.climbing?"\u6B63\u5728\u9006\u6E38":"\u6309\u7A7A\u683C\u6D6E\u5230\u6C34\u9762\uFF0C\u6309\u4F4F\u7A7F\u6D41\u53EF\u8DC3\u51FA\u6C34\u9762",1350);return}if(n.cool>0){Xt("\u8FD8\u6709 "+Math.ceil(n.cool*10)/10+" \u79D2",650);return}let e=wt.cast(n,rn()?cu():Ds(),!0);t==="\u7A7A\u95F4"&&!e.blocked&&Je?.blink(),t==="\u7A7A\u95F4"&&e.blocked&&Xt("\u8DDD\u79BB\u4E0D\u8DB3\u6216\u843D\u70B9\u53D7\u963B",1e3),t==="\u666E\u901A"&&Xt(e.friends?e.friends+" \u53EA\u56E2\u5B50\u7B54\u5E94\u6765\u73A9\u4E86":"\u9760\u8FD1\u540C\u4E00\u5C42\u7684\u4F19\u4F34\u518D\u8BD5\u8BD5",1800),t==="\u5FA1\u98CE"&&Xt(e.balls?"\u7EE3\u7403\u4E5F\u98DE\u8D77\u6765\u4E86\uFF01":e.friends?"\u5E26\u7740 "+e.friends+" \u53EA\u56E2\u5B50\u4E58\u98CE\u800C\u8D77":"\u9760\u8FD1\u56E2\u5B50\u6216\u7EE3\u7403\uFF0C\u4E00\u8D77\u4E58\u98CE",1500)}function ES(n){let t=pe?.p||yt.target,i=wt.blobs.filter(s=>!s.pet&&s.d.gift===n&&!s.distant&&s.mode!=="held").sort((s,r)=>s.p.distanceToSquared(t)-r.p.distanceToSquared(t))[0];if(!i){Xt("\u9644\u8FD1\u8FD8\u6CA1\u627E\u5230\u8FD9\u7C7B\u56E2\u5B50");return}Nn(),rt!==i&&as(i,!0),Xt(n+" \xB7 "+Ti[n],4200)}function AS(){let n=pe?.d.gift==="\u5FA1\u91D1"?pe:wt.blobs.filter(t=>t.d.gift==="\u5FA1\u91D1"&&t.sign===1).sort((t,e)=>t.p.distanceToSquared(yt.target)-e.p.distanceToSquared(yt.target))[0];n&&(as(n,!0),Xt(Ti.\u5FA1\u91D1,4200))}function P0(){if(!rt||Yt||wt.metal.moving&&!ce)return;let n=rt;if(ce||n.host){ru();return}if(!n.crossing){if(Ke()&&wt.water.climb(n)){Js(),Xt("\u9006\u7011\u800C\u4E0A");return}if(n.swim){if(n.p.y<Nt-.85){Xt("\u6309\u4F4F\u7A7A\u683C\u6D6E\u4E0A\u6D77\u9762\u5373\u53EF\u4E58\u821F");return}n.boat=!n.boat,Js(),mu();return}if(tl){let t=oi.spots.find(e=>e.from===tl.to);pr(),n.p.copy(t.p),n.p.z+=.82,n.sign=t.sign,yt.sign=n.sign,n.vel.set(0,0,0),n.floor=!0,n.fly=!1,n.cast=0,n.waterJumps=0,n.metalJump=!1,yt.center.copy(n.p),yt.yaw=0,yt.angle=.29,wt.burst(n.p),ka(),Xt(t.from==="temple"?"\u4E00\u6B65\u5230\u4E86\u4E91\u4E0A\u5929\u5BAB":t.from==="mirror"?"\u5230\u4E86\u955C\u6708\u6E7E":n.sign<0?"\u811A\u4E0B\u662F\u5C9B\u5E95\uFF0C\u5934\u9876\u662F\u4E91\u6D77":"\u56DE\u5230\u6D6E\u5C9B"),tl=null;return}if(Wr==="\u4E0A\u697C"||Wr==="\u4E0B\u697C"){pr(),n.p.y+=Wr==="\u4E0A\u697C"?3.4:-3.4,n.vel.set(0,0,0),n.floor=!0,wt.burst(n.p),Ir(),Xt("\u6309\u4F4F Shift \u518D\u6309 E \u53EF\u4EE5\u4E0B\u697C");return}if(Wr==="\u8336\u4F1A"){uf();return}L0()}}function uf(){let n=wt.call(W(-2.75,0,2),rt,"\u559D\u8336");ka(),Xt(n?"\u9644\u8FD1\u7684\u56E2\u5B50\u6765\u559D\u8336\u4E86":"\u9644\u8FD1\u7684\u56E2\u5B50\u90FD\u5728\u5FD9")}function L0(){if(Qe()||Un()&&!rt.floor){let i=rt,s=Ds();wt.toy(i.p.clone().addScaledVector(s,1).add(W(0,.8*i.sign,0)),i.sign);let r=wt.items.at(-1);r.vel.copy(s).multiplyScalar(5.5),r.vel.y=4*i.sign,r.cool=.38,mi();return}let n=pe?pe.p.clone():yt.target.clone();rt&&n.addScaledVector(Ds(),1.2),!pe&&os==="all"&&n.copy(jt.tea.p);let t=pe?.sign||(os==="below"?-1:1),e=te(n,t,1);if(!e){Xt("\u628A\u955C\u5934\u5BF9\u51C6\u4E00\u5757\u7A7A\u5730\uFF0C\u6216\u9009\u4E2D\u4E00\u53EA\u56E2\u5B50");return}n.y=e.y+1.1*t,wt.toy(n,t),mi()}function I0(){Nn(),Jn=!Jn,fu.clear(),Jn&&(rt||lu(),ke.unlock(),Pi=!1,mr(!0),yt.dist=Math.max(16,yt.dist),An()),Xt(Jn?"\u7559\u58A8 \xB7 \u65B9\u5411\u952E\u843D\u7B14\uFF0CP \u6536\u7B14\uFF0CO \u5BFC\u51FA":"\u5DF2\u6536\u7B14\uFF0C\u753B\u8FF9\u4FDD\u7559")}function il(){let n=Zn.classList.toggle("clean");gt("#restore-ui").hidden=!n,Nn(),gt("#blob-card").hidden=!0}function An(){let n=matchMedia("(pointer:coarse)").matches||innerWidth<900;gt("#joy").hidden=gt("#touch-act").hidden=!rt||!n,gt("#sink").hidden=!rt?.fly&&!rt?.swim,gt("#rise").textContent=rt?.fly||rt?.swim?"\u5347":"\u8DF3",gt("#eye-tools").hidden=!rn(),gt("#water-tools").hidden=!Ke();for(let i of["#pearls","#tide","#wind-storm","#wind-pull","#carry","#sight"])gt(i).hidden=ls();gt("#wind-tools").hidden=!Qe(),Qe()&&(gt("#wind-fly").textContent=rt.fly?"\u843D\u4E0B":"\u4E58\u98CE"),gt("#shadow-tools").hidden=!!ce||rt?.d.gift!=="\u9041\u5F71";for(let i of["#carry","#wind-storm","#ink-return","#tide"]){let s=gt(i);s.title=s.title.replace(/^[RG] /,ce?"G ":"R ")}gt("#gold-tools").hidden=!Un(),gt("#boost").hidden=!n,gt("#steering").hidden=!rt,gt("#steering").textContent=v0[sn],gt("#focus-strip").hidden=!pe,gt("#who").classList.toggle("borrowed",!!ce),gt("#population").textContent=wt.family;let t=rt?[["cast","gold",Fr[rt.d.gift],fr],["interact","toy",Wr||"\u7EE3\u7403",P0],["embody-btn","exit","\u9000\u51FA",lu],["pov","watch",Pi?"\u8DDF\u968F":"\u7B2C\u4E00\u4EBA\u79F0",M0],["clean","clean","\u51C0\u5C4F",il]]:[["watch","watch",Ri?"\u505C\u4E0B":"\u968F\u4FBF\u770B\u770B",()=>{Ri?(Ri=!1,An()):A0()}],["toy","toy","\u7EE3\u7403",L0],["embody-btn","play","\u5316\u8EAB",lu],["gold","gold","\u5FA1\u91D1",AS],["clean","clean","\u51C0\u5C4F",il]],e=gt("#actions");e.replaceChildren();for(let[i,s,r,o]of t){let a=document.createElement("button");a.id=i,a.innerHTML=S0(s)+"<span>"+r+"</span>",a.onclick=o,a.classList.toggle("on",Ri&&i==="watch"||!!rt?.fly&&i==="cast"),i==="cast"&&(a.title=ce&&rt.d.gift==="\u9041\u5F71"?"\u6309\u4F4F Q \u5316\u5F71\uFF0CR \u8DC3\u51FA":Ti[rt.d.gift].replace("R ",ce?"G ":"R "),Qe()&&(a.onpointerdown=l=>{l.button===0&&ou("push",l.pointerId)},a.onclick=l=>{l.detail||fr()}),rt.d.gift==="\u9041\u5F71"&&(a.onpointerdown=l=>{l.button===0&&Kd(l.pointerId)},a.onclick=l=>{l.detail||Xt("\u6309\u4F4F\u6280\u80FD\u5316\u5F71\uFF0C\u677E\u5F00\u6062\u590D")}),rt.d.gift==="\u5FA1\u6C34"&&(a.onpointerdown=l=>{l.button===0&&(sa=l.pointerId,fr())},a.onclick=l=>{l.detail||fr()})),e.append(a)}}function mu(){if(!pe)return;let n=pe,t=te(n.p,n.sign),e=n.sign>0&&n.p.y>=Nt-.85&&t?.y<Nt-.38,i=n.climbing?"\u98DE\u7011":e?"\u6D77\u9762":n.swim&&!t?.s.r?n.p.y<Nt-.85?"\u6D77\u5E95":"\u6D77\u9762":t?.s.name||"\u4E91\u6D77",s=of();ce&&gt("#who").style.setProperty("--remaining",100*s/tf+"%");let r=ce?"\u9644\u5F71 \xB7 "+n.d.gift+" \xB7 "+Math.ceil(s)+" \u79D2":u0(n)+" \xB7 "+(rt?n.host?"\u9644\u5F71 \xB7 "+u0(n.host):n.fly?"\u98DE\u884C\u4E2D":n.boat?"\u884C\u821F":n.climbing?"\u9006\u7011":wt.water.tide?.riding?"\u4E58\u6D6A":n.flowing?"\u7A7F\u6D41":n.swim?n.p.y<Nt-.8?"\u6F5C\u6C34":Ke()?"\u8E0F\u6C34":"\u6E38\u6CF3":"\u5316\u8EAB\u4E2D":n.task);if(r!==o0&&(gt("#who").textContent=r,o0=r),gt("#place").textContent!==i&&(gt("#place").textContent=i),rt){if(Un()){let f=wt.metal.count,u=f?"\u653E\u4E0B \xB7 "+f:"\u63A5\u4F19\u4F34";gt("#carry").textContent!==u&&(gt("#carry").textContent=u),gt("#sight").classList.toggle("on",!!Yt?.active)}if(rn()){let f=gt("#ink-return"),u=Math.ceil(wt.seal.remaining);f.hidden=!!Yt;let p=u?"\u56DE\u951A \xB7 "+u+"s":"\u8BBE\u7F6E\u951A\u70B9";f.textContent!==p&&(f.textContent=p)}if(Qe()){let f=wt.wind.storm,u=f?"\u65CB\u98CE "+Math.ceil(f.borrower?Math.min(s,f.life):f.life)+"s":"\u9F99\u5377\u98CE";gt("#wind-storm").textContent!==u&&(gt("#wind-storm").textContent=u),gt("#wind-pull").classList.toggle("on",wt.wind.kind==="pull"),gt("#wind-fly").classList.toggle("on",n.fly)}if(n.d.gift==="\u9041\u5F71"){let f=n.host?"\u8131\u79BB":"\u9644\u5F71";gt("#attach").textContent!==f&&(gt("#attach").textContent=f),gt("#attach").classList.toggle("on",!!n.host),gt("#surge").classList.toggle("on",!!n.surge)}let l=Ke()?wt.water.count(n):0;if(Ke()){let f=gt("#pearls"),u=gt("#tide"),p=l+" / "+fd;f.textContent!==p&&(f.textContent=p),u.classList.toggle("ready",!wt.water.tide),gt("#current").classList.toggle("on",!!n.flowing)}let c=gt("#cast span"),h=n.host?"\u9644\u5F71\u4E2D":n.crossing?"\u5F71\u6E21\u4E2D":n.shading?n.cling?"\u8D34\u58C1\u9041\u884C":n.glide?.kind==="rim"?"\u6CBF\u5CB8\u5BFB\u6865":n.glide?.kind==="bridge"?"\u5FAA\u6865\u75BE\u884C":"\u8D34\u5730\u9041\u884C":wt.metal.moving?"\u8E0F\u91D1\u8DC3\u8FDB":Qe()&&wt.wind.kind==="push"?"\u5439\u98CE\u4E2D":n.climbing?"\u9006\u7011\u800C\u4E0A":n.cool>0?(Math.ceil(n.cool*10)/10).toFixed(1)+" \u79D2":n.waterJumps>=2?"\u8E0F\u83B2\u518D\u8DF3":n.waterJumps?"\u7A7A\u4E2D\u518D\u8DF3":Fr[n.d.gift];c.textContent!==h&&(c.textContent=h)}let o=n.p;tl=oi.spots.find(l=>l.sign===n.sign&&o.distanceTo(l.p)<2.05);let a="\u7EE3\u7403";ce||n.host?a="\u8DC3\u51FA":Ke()&&!n.climbing&&!n.boat&&Nc(n)?a="\u9006\u7011":n.swim?a=n.boat?"\u4E0B\u8239":"\u4E58\u821F":tl?a="\u7A7F\u6708\u95E8":Math.hypot(o.x+5,o.z+2.5)<1.62&&o.y>-.3&&o.y<7.2&&n.floor?a=o.y>6||o.y>3&&qt.has("shift")?"\u4E0B\u697C":"\u4E0A\u697C":o.distanceTo(W(-2.75,0,2))<2.3&&(a="\u8336\u4F1A"),(a!==Wr||rt&&rt.fly!==gt("#cast").classList.contains("on"))&&(Wr=a,rt&&An())}function CS(){if(!pe)return;kn(),Nn(),Ri=!1,An();let n=gt("#blob-card"),t=pe,e=t.d;n.hidden=!1,n.innerHTML='<button class="close">\u2715</button><h4></h4><p></p><input maxlength="10" placeholder="\u7ED9\u5B83\u8D77\u540D\uFF08\u53EF\u7559\u7A7A\uFF09"><div class="panel-btns"><button class="btn" id="rename">\u4FDD\u5B58\u540D\u5B57</button><button class="btn" id="split">\u5206\u88C2</button></div><select aria-label="\u88C5\u626E"><option value="">\u4E0D\u6234\u88C5\u9970</option><option>\u6731\u7802\u70B9</option><option>\u7AF9\u53F6</option><option>\u9EDB\u9752\u7EB9</option></select><button class="btn" id="wear">\u6362\u88C5</button>',n.querySelector("h4").textContent=e.gift+" \xB7 "+t.task,n.querySelector("p").textContent=(e.personality.social>.5?"\u7231\u51D1\u70ED\u95F9":"\u559C\u6B22\u72EC\u5904")+" \xB7 "+Fr[e.gift]+"\u3002"+Ti[e.gift]+Bg(t),n.querySelector(".close").onclick=()=>n.hidden=!0;let i=n.querySelector("input"),s=n.querySelector("select");i.value=e.name,s.value=e.accessory||"",gt("#rename").onclick=()=>{se(()=>{e.name=i.value.trim(),e.named=!0},{silent:!0}),n.hidden=!0},gt("#split").onclick=()=>{wt.split(t)||Xt("\u9662\u5B50\u91CC\u5DF2\u6709 60 \u53EA\u56E2\u5B50"),n.hidden=!0,An()};function r(){return s.value&&!e.owned?.includes(s.value)&&s.value!==e.accessory?s.selectedIndex*4+4:0}s.onchange=()=>gt("#wear").textContent=r()?"\u6362\u88C5 \xB7 "+r()+" \u7075\u5C18":"\u6362\u88C5",s.onchange(),gt("#wear").onclick=()=>{if(r()&&!fg(r())){Xt("\u7075\u5C18\u4E0D\u591F\u4E86");return}se(()=>{e.owned=[...new Set([...e.owned||[],e.accessory,s.value].filter(Boolean))],e.accessory=s.value||null},{silent:!0}),Zc(t),fn(),n.hidden=!0}}function Nn(){gt("#panel").hidden=!0,aa=""}function hu(){let n=Et.settings.universe||"mist";oi.palette(n,Et.settings.fog??.5),We.fog.density*=Math.min(1,be.aspect/1.16),n==="rain"&&(We.fog.density*=1.55),Zn.classList.toggle("night",n==="night"),gt("#universe-title").textContent=nu[n]}function su(n){if(kn(),aa===n){Nn();return}aa=n,gt("#blob-card").hidden=!0,gt("#panel").hidden=!1,gt(".panel-title").textContent=n==="help"?"\u600E\u4E48\u73A9":n==="skills"?"\u56E2\u5B50\u5929\u8D4B":"\u9020\u5883";let t=gt("#panel-body");if(t.scrollTop=0,n==="skills"){t.innerHTML="<p>\u9009\u4E00\u7CFB\u5316\u8EAB\u6700\u8FD1\u7684\u56E2\u5B50\u3002\u6309 Q \u6216\u70B9\u4E0B\u65B9\u6280\u80FD\u65BD\u5C55\uFF0CT \u6253\u5F00\u8FD9\u5F20\u8868\u3002</p>";for(let[i,s]of Object.entries(Ti)){let r=document.createElement("button");r.className="skill-choice",r.dataset.gift=i,r.innerHTML="<b>"+i+" \xB7 "+Fr[i]+"</b><span>"+s+"</span>",r.onclick=()=>ES(i),t.append(r)}return}if(n==="help"){t.innerHTML="<h4>\u753B\u5883\u4E0E\u51FA\u6D77</h4><p>\u6309 P \u5F00\u542F\u7559\u58A8\uFF0C\u79FB\u52A8\u4F5C\u753B\u3002\u9020\u5883\u53EF\u8C03\u7B14\u58A8\u3001\u6E05\u58A8\u548C\u5BFC\u51FA\uFF0CH \u51C0\u5C4F\u3002\u5165\u6D77\u540E\u6309\u7A7A\u683C\u4E0A\u6D6E\uFF0CX \u4E0B\u6F5C\uFF0C\u6C34\u9762\u6309 E \u4E58\u821F\u6216\u4E0B\u8239\u3002J \u6253\u5F00\u5C71\u6D77\u624B\u8BB0\u3002\u53F8\u5357\u7684\u7EA2\u8272\u52FA\u67C4\u59CB\u7EC8\u6307\u5357\uFF0C\u6570\u5B57\u662F\u89C6\u7EBF\u65B9\u4F4D\u3002\u5C71\u6D77\u56FE\u4E0A\u5317\u4E0B\u5357\uFF0C\u84DD\u8272\u7BAD\u5934\u8868\u793A\u4F60\u5728\u770B\u54EA\u8FB9\uFF0C\u91D1\u8272\u83F1\u5F62\u662F\u4E0A\u5CB8\u70B9\u3002\u5165\u6C34\u540E\u8DDF\u7740\u53F8\u5357\u65C1\u7684\u91D1\u7BAD\u5934\u627E\u6700\u8FD1\u7684\u706F\u6E21\uFF0C\u6D6E\u51FA\u6C34\u9762\uFF0C\u6E38\u6216\u5212\u5230\u4E24\u76CF\u7EA2\u706F\u7B3C\u4E4B\u95F4\uFF0C\u6CBF\u6728\u5761\u76F4\u8D70\u4E0A\u5CB8\u3002</p><h4>\u770B\u770B\u5B83\u4EEC\u5728\u505A\u4EC0\u4E48</h4><p>\u70B9\u4E00\u4E0B\u56E2\u5B50\u8DDF\u62CD\uFF0C\u70B9\u4E0B\u65B9\u540D\u5B57\u80FD\u6539\u540D\u3001\u88C5\u626E\u3001\u5206\u88C2\u3002\u6309\u4F4F\u56E2\u5B50\u62CE\u8D77\uFF0C\u8F7B\u653E\u6216\u7529\u51FA\u53BB\u3002\u70B9\u51FB\u77F3\u684C\u5F00\u8336\u4F1A\uFF0C\u8E29\u4E0A\u83B2\u82B1\u4F1A\u5F39\u8D77\u6765\u3002\u6309 Esc \u8FD4\u56DE\u3002</p><h4>\u53BB\u522B\u5904\u770B\u770B</h4><p>\u6309 M \u6253\u5F00\u5C71\u6D77\u56FE\uFF0C\u70B9\u5730\u540D\u89C2\u5BDF\u6216\u5E26\u540C\u4F34\u8FC7\u53BB\u3002\u62D6\u52A8\u73AF\u89C6\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u53F3\u952E\u62D6\u52A8\u5E73\u79FB\uFF0C\u53CC\u51FB\u5730\u9762\u79FB\u5230\u8FD1\u5904\u3002WASD \u98DE\u884C\uFF0C\u7A7A\u683C\u4E0A\u5347\uFF0CShift \u4E0B\u964D\u3002\u300C\u6D1E\u6E56\u300D\u4F1A\u5256\u5F00\u4E0A\u65B9\u5EAD\u9662\u3002</p><h4>\u5316\u8EAB</h4><p>\u5316\u8EAB\u65F6\uFF0C\u6234\u6843\u82B1\u7684\u58A8\u56E2\u5B50\u4F1A\u8DDF\u5728\u4F60\u8EAB\u8FB9\u3002\u7B2C\u4E00\u4EBA\u79F0\u4E0B\u5979\u4F1A\u6682\u505C\u8DDF\u968F\uFF0C\u5207\u56DE\u8DDF\u968F\u89C6\u89D2\u6216\u4FEF\u89C6\u65F6\u518D\u56DE\u6765\u3002\u5E73\u65F6\u4F60\u8DF3\u5979\u8DF3\uFF0C\u4F60\u98DE\u5979\u98DE\uFF0C\u9041\u5F71\u65F6\u5316\u4F5C\u7C89\u8272\u5F71\u5B50\uFF0C\u77AC\u79FB\u540E\u5979\u4F1A\u5E26\u7740\u6843\u82B1\u51FA\u73B0\u5728\u8EAB\u65C1\u3002\u505C\u4E0B\u811A\u6B65\uFF0C\u5979\u4F1A\u9760\u8FC7\u6765\u770B\u4F60\u3002</p><p>WASD / \u6447\u6746\u79FB\u52A8\uFF0CShift \u52A0\u901F\uFF0C\u7A7A\u683C\u8DF3\u8DC3\u3002V \u7B2C\u4E00\u4EBA\u79F0\uFF0CT \u9009\u5929\u8D4B\uFF0CQ \u65BD\u5C55\uFF0CE \u4E92\u52A8\u3002</p><h4>\u9041\u5F71</h4><p>\u6309\u4F4F Q \u6216\u5E95\u90E8\u6280\u80FD\u5316\u5F71\uFF0C\u6CBF\u5CB8\u81EA\u52A8\u63A5\u6865\uFF0C\u8FCE\u5899\u6500\u722C\uFF0C\u7A7A\u683C\u8E6C\u8DF3\u3002\u6309\u4F4F Shift \u51B2\u5411\u5BF9\u5CB8\uFF0C\u4F1A\u6CBF\u58A8\u8FF9\u5F71\u6E21\uFF0C\u627E\u4E0D\u5230\u843D\u70B9\u5C31\u6CBF\u5CB8\u5BFB\u6865\u3002\u624B\u673A\u53EF\u76F4\u63A5\u6309\u4F4F\u300C\u5F71\u6E21\u300D\u914D\u5408\u6447\u6746\u3002</p><p>\u5316\u5F71\u65F6\u7784\u51C6\u6811\u5E72\u3001\u5899\u3001\u77F3\u67F1\u6216\u4F19\u4F34\uFF0C\u51FA\u73B0\u7D2B\u73AF\u540E\u5DE6\u952E\u5F71\u8DC3\uFF0C\u53EF\u8FDE\u7EED\u70B9\u9009\u3002\u5BF9\u51C6\u56E2\u5B50\u6309 R \u9644\u5F71\uFF0C\u6CA1\u5BF9\u51C6\u65F6\u4F1A\u9009\u8EAB\u8FB9\u6700\u8FD1\u7684\u4F19\u4F34\u3002\u677E\u5F00 Q \u4ECD\u4F1A\u8DDF\u968F\u3002\u524D 10 \u79D2\u53EF\u63A7\u5236\u4F19\u4F34\uFF0C\u7528 Q\u3001\u7A7A\u683C\u548C F \u65BD\u5C55\u5B83\u7684\u5929\u8D4B\u3002\u9F99\u5377\u98CE\u3001\u63A5\u4F19\u4F34\u6216\u56DE\u58A8\u6539\u6309 G\u3002\u6309 R \u6216\u70B9\u300C\u8DC3\u51FA\u300D\u968F\u65F6\u8131\u79BB\u3002\u5230\u65F6\u6062\u590D\u8DDF\u968F\uFF0C\u4E5F\u53EF\u6309\u7A7A\u683C\u8DC3\u51FA\u3002</p><h4>\u7A7A\u95F4</h4><p>\u8F7B\u6309 Q \u5B9A\u5411\u77ED\u95EA\uFF0C\u8FDE\u7EED\u4F7F\u7528\u8DDD\u79BB\u8870\u51CF\u3002\u957F\u6309 Q \u7784\u51C6\uFF0C\u6EDA\u8F6E\u8C03\u8DDD\u79BB\uFF0C\u84C4\u6EE1\u677E\u5F00\u8DE8\u8D8A\u3002R \u8BBE\u7F6E\u951A\u70B9\uFF0C30 \u79D2\u5185\u518D\u6B21\u6309 R \u53EF\u4ECE 300 \u7C73\u5185\u8FD4\u56DE\uFF0C\u957F\u6309\u6E05\u9664\u3002</p><h4>\u5FA1\u6C34 \xB7 \u8E0F\u83B2</h4><p>\u6C34\u73E0\u59CB\u7EC8\u6EE1\u683C\uFF0C\u6309 Q \u53EF\u5728\u7A7A\u4E2D\u8FDE\u7EED\u8E0F\u83B2\uFF0C\u6B21\u6570\u4E0D\u9650\u3002\u8E0F\u83B2\u5411\u4E0A\u8DF3\u8DC3\uFF0C\u7A7A\u4E2D\u53EF\u7528\u65B9\u5411\u952E\u8C03\u6574\u843D\u70B9\u3002\u6309\u4F4F Q \u843D\u5730\u8FDE\u8DF3\u3002</p><p>\u6309 Shift \u7A7F\u6D41\uFF0C\u7A7A\u4E2D\u70B9\u6309\u53EF\u5C04\u51FA\u6C34\u7BAD\u3002\u8E0F\u6C34\u65F6 X \u4E0B\u6F5C\uFF0C\u6309\u4F4F Shift \u548C\u7A7A\u683C\u51B2\u51FA\u6C34\u9762\u3002\u5728\u6C34\u5E18\u6D1E\u9760\u8FD1\u7011\u5E03\uFF0C\u6309\u7A7A\u683C\u9006\u6E38\u3002</p><p>\u70B9\u4F19\u4F34\u5957\u4E0A\u6C34\u6CE1\uFF0C\u8D70\u8FD1\u63A8\u7740\u73A9\uFF0C\u518D\u70B9\u6233\u7834\u3002R \u5524\u6F6E\uFF0C\u6309 Q \u4ECE\u6D6A\u5C16\u8DC3\u51FA\u3002\u9644\u5F71\u65F6\u6539\u7528 G \u5524\u6F6E\u3002</p><h4>\u5FA1\u98CE</h4><p>Q \u91CA\u653E\u5B9A\u5411\u98CE\u51B2\uFF0C\u6309\u4F4F\u5439\u98CE\u6309\u94AE\u5439\u98CE\uFF0C\u5411\u811A\u4E0B\u5439\u53EF\u5F39\u8D77\u3002\u6309\u4F4F\u53F3\u952E\u6216\u300C\u5438\u98CE\u300D\u628A\u4F19\u4F34\u548C\u7EE3\u7403\u62C9\u8FD1\u3002R \u5728\u524D\u65B9\u653E\u9F99\u5377\u98CE\uFF0CE \u6254\u7EE3\u7403\u3002F \u6216\u957F\u6309\u7A7A\u683C\u8D77\u98DE\uFF0C\u7A7A\u683C\u5347\u3001X \u964D\uFF0CShift \u52A0\u901F\uFF0CF \u843D\u4E0B\u3002</p><h4>\u5FA1\u91D1</h4><p>\u7A7A\u683C\u8E0F\u91D1\uFF0CQ \u5F39\u5C04\uFF0C\u957F\u6309\u84C4\u529B\u3002\u8FDE\u7EED\u501F\u529B\u53EF\u4EE5\u52A0\u901F\uFF0C\u7A7A\u683C\u4E2D\u65AD\u5F39\u5C04\u3002E \u629B\u7EE3\u7403\u3002</p><p>\u70B9\u56E2\u5B50\u6216\u7EE3\u7403\u6258\u8D77\uFF0C\u518D\u70B9\u653E\u4E0B\u6216\u63B7\u7403\u3002R \u4E00\u6B21\u63A5\u4E0A\u9644\u8FD1\u6700\u591A\u516D\u53EA\u4F19\u4F34\uFF0C\u518D\u6309\u653E\u4E0B\u3002\u624B\u673A\u6309\u4F4F\u300C\u7784\u51C6\u300D\u6ED1\u52A8\uFF0C\u677E\u5F00\u8DC3\u8FDB\u3002</p><p>\u5230\u9601\u697C\u4E2D\u5FC3\u6309 E \u4E0A\u697C\uFF0CShift + E \u4E0B\u697C\u3002\u6D6E\u5C9B\u6708\u95E8\u901A\u5411\u5012\u60AC\u5EAD\u3002\u8DDF\u62CD\u65F6\u7528\u5DE6\u53F3\u7BAD\u5934\u6362\u4E00\u53EA\u3002\u6309 C \u4FEF\u89C6\uFF0C\u518D\u6309\u4E00\u6B21\u8FD8\u539F\u3002\u89C2\u5BDF\u65F6\u6309\u4E0A\u4E0B\u7BAD\u5934\u8C03\u9AD8\u4F4E\uFF0C\u6309 + / \u2212 \u7F29\u653E\u3002</p><h4>\u5316\u8EAB\u540E\u6309 Tab \u5207\u6362\u955C\u5934</h4><p>\u822A\u5411\u8DDF\u968F\u65F6 W \u524D\u8FDB\uFF0CA / D \u6216\u79FB\u52A8\u9F20\u6807\u8F6C\u5411\uFF0CS \u6389\u5934\u3002\u81EA\u7531\u63A2\u7D22\u65F6\u9F20\u6807\u56FA\u5B9A\uFF0C\u76F4\u63A5\u79FB\u52A8\u9F20\u6807\u73AF\u89C6\uFF0C\u6309\u4F4F Alt \u4E34\u65F6\u91CA\u653E\uFF0CEsc \u89E3\u9501\uFF0C\u70B9\u51FB\u753B\u9762\u91CD\u65B0\u9501\u5B9A\u3002\u4E24\u79CD\u6A21\u5F0F\u4E0B\u6309\u4F4F\u53F3\u952E\u53EF\u56DE\u671B\u3002\u81EA\u7531\u62D6\u62FD\u65F6\u5149\u6807\u59CB\u7EC8\u53EF\u7528\u3002</p>";return}let e=(i,s,r,o,a,l)=>'<div class="ctl"><label for="'+i+'" class="ctl-label">'+s+"<output>"+l+'</output></label><input id="'+i+'" type="range" min="'+r+'" max="'+o+'" step="'+a+'" value="'+l+'"></div>';t.innerHTML='<div class="ctl">\u753B\u5883<select id="ctl-universe"><option value="mist">\u9752\u7EFF\u5C71\u6C34</option><option value="line">\u58A8\u97F5</option><option value="rain">\u70DF\u96E8\u6C5F\u5357</option><option value="night">\u6708\u4E0B\u4E39\u9752</option></select></div><div class="panel-btns"><button id="paint" class="btn cinnabar">'+(Jn?"\u6536\u7B14":"\u7559\u58A8\u4F5C\u753B")+'</button><button class="btn" id="erase">\u6E05\u58A8</button></div><p>\u6309 P \u7559\u58A8\u6216\u6536\u7B14\uFF0CO \u5BFC\u51FA\u3002\u58A8\u8FF9\u7559\u5728\u672C\u6B21\u6E38\u89C8\u91CC\uFF0C\u5BFC\u51FA\u53EF\u4FDD\u5B58\u753B\u4F5C\u3002</p>'+$a.map(([i,s,r,o,a,l])=>e(i,s,r,o,a,Et.settings[i]??l)).join("")+'<label class="ctl-label">\u5176\u4ED6\u56E2\u5B50\u7684\u58A8\u8FF9<input id="others" type="checkbox" '+(Et.settings.others===!1?"":"checked")+"></label>"+e("count","\u5BB6\u4E2D\u548C\u6BCF\u5904\u5916\u666F\u7684\u56E2\u5B50\u6570\u91CF",12,60,1,wt.family)+e("pace","\u6D3B\u52A8\u8282\u594F",.4,1.6,.1,Qa)+'<div class="ctl">\u753B\u8D28<select id="ctl-quality"><option value="auto">\u81EA\u52A8</option><option value="low">\u4F4E \xB7 \u7701\u7535 24 \u5E27</option><option value="med">\u4E2D \xB7 \u5E73\u8861 40 \u5E27</option><option value="high">\u9AD8 \xB7 \u7CBE\u7EC6 60 \u5E27</option></select></div><div class="panel-btns"><button class="btn" id="ctl-reset">\u56DE\u5168\u666F</button><button class="btn" id="gather">\u5F00\u8336\u4F1A</button><button class="btn wide" id="outing">\u8DDF\u56E2\u5B50\u51FA\u6E38</button><button class="btn wide" id="ctl-export">\u5BFC\u51FA\u5C71\u6C34\u753B</button><button class="btn wide" id="ctl-worry">\u5F39\u8D70\u70E6\u607C</button></div>';for(let i of t.querySelectorAll("input[type=range]"))i.oninput=()=>{i.previousElementSibling.querySelector("output").textContent=i.value,$a.some(([s])=>s===i.id)&&(Et.settings[i.id]=+i.value,i.id==="fog"&&hu())};for(let[i]of $a)gt("#"+i).onchange=s=>na(i,+s.target.value);gt("#others").onchange=i=>na("others",i.target.checked),gt("#paint").onclick=I0,gt("#erase").onclick=()=>{au.clear(),Xt("\u5DF2\u6E05\u58A8")},gt("#ctl-universe").value=Et.settings.universe,gt("#ctl-universe").onchange=i=>{na("universe",i.target.value),hu()},gt("#ctl-quality").value=En,gt("#ctl-quality").onchange=i=>{En=i.target.value,na("quality",En),ks()},gt("#count").onchange=i=>{pe?.i>=+i.target.value&&Ls("all"),wt.population(+i.target.value),An()},gt("#pace").onchange=i=>{Qa=+i.target.value,na("pace",Qa)},gt("#ctl-reset").onclick=()=>{Ls("all"),Nn()},gt("#gather").onclick=()=>{Ls("yard"),uf(),Nn()},gt("#outing").onclick=()=>{$r(),Nn();let i=wt.outing();i?(as(i),Xt("\u8DDF\u7740\u5B83\u4EEC\u8D70\u4E00\u6BB5\u5427")):Xt("\u5927\u5BB6\u90FD\u5FD9\u7740\u5462\uFF0C\u8FC7\u4E00\u4F1A\u518D\u6765")},gt("#ctl-worry").onclick=()=>{Nn(),document.dispatchEvent(new CustomEvent("open-worry"))},gt("#ctl-export").onclick=D0}var hf=!1;function D0(){hf=!0,Nn()}function RS(){hf=!1;let n=document.createElement("a");n.download="\u5C71\u6D77\u753B\u5377-"+nu[Et.settings.universe]+"-"+Ne()+".png",rs.toBlob(t=>{if(!t){Xt("\u753B\u4F5C\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u91CD\u8BD5");return}n.href=URL.createObjectURL(t),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)})}function df(){let n=(pe?.p||jt.tea.p).clone();n.y+=1.3,wt.toy(n,1,!0),wt.items.at(-1).vel.copy(Ds()).multiplyScalar(5).add(W(0,7,0)),Yn(),Xt("\u6254\u51FA\u53BB\u5566")}function du(n){ia.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ln.setFromCamera(ia,be)}function PS(){let n=[...wt.blobs.filter(t=>!t.pet&&t.root.visible).map(t=>t.ball),...oi.parts.filter(t=>t.visible)];return ln.intersectObjects(n,!1).find(t=>!Ze||t.point.y<=Ze)}function k0(n,t){let[e,i,s,r,o,a]=n,l=pe&&(!pe.local||Ke())?pe:wt.blobs[0];Ls(e==="home"?"yard":"all"),t?(wt.visit(e,l,Fg(e,wt)),as(l,!0),bn.has(e)&&(yt.yaw=.09,yt.angle=.46,yt.dist=13.5),ka(),Xt(a+(s<Nt?" \xB7 \u7A7A\u683C\u4E0A\u6D6E\uFF0CX \u4E0B\u6F5C\uFF0C\u6C34\u9762\u6309 E \u4E58\u821F":" \xB7 \u540C\u4F34\u4E5F\u8DDF\u6765\u4E86"))):e!=="home"&&(os=e,yt.target.set(i,s+.8,r+(["temple","east","pool"].includes(e)?2.6:0)),yt.angle=e==="pool"?.24:e==="town"?1.02:.61,yt.yaw=.14,yt.dist=(e==="pool"?29:Math.max(19,o*2.18))*Math.max(1,.86/be.aspect),e==="pool"&&(Ze=1),["elbow","bend","ferry"].includes(e)&&(yt.angle=.32),gt("#place").textContent=a,document.querySelectorAll("#layers button").forEach(c=>c.classList.remove("on")),Xt(n[6]))}function g0(){kn(),Nn(),gt("#blob-card").hidden=gt("#atlas").hidden=!0,lf.open()}function x0(){lf=Vg(wt,k0,()=>{Ls("yard"),yt.target.set(3.4,.77,4.95),yt.angle=.23,yt.dist=5.3/Math.min(1,be.aspect),yt.yaw=0,gt("#place").textContent="\u5EAD\u4E2D\u98CE\u7269"},Xt)}function LS(){gt("#journal-btn").onclick=g0,sn=Object.hasOwn(v0,Et.settings.steering)?Et.settings.steering:"heading",ke=Yg(rs,s0,(o,a)=>{(!jn||ke.locked())&&(o||a)&&Ka(o*.0032,a*.0026)},kn),gt("#steering").onclick=r0,gt("#skills").onclick=()=>su("skills"),gt("#carry").onclick=p0,gt("#attach").onclick=ru;let n=gt("#surge");n.onpointerdown=o=>{o.button!==0||rt.host||(n.setPointerCapture(o.pointerId),qt.add("shift"),Kd(o.pointerId))},n.onlostpointercapture=()=>qt.delete("shift"),gt("#tide").onclick=m0,gt("#wind-fly").onclick=sf,gt("#wind-storm").onclick=h0,gt("#wind-pull").onpointerdown=o=>{o.currentTarget.setPointerCapture(o.pointerId),ou("pull",o.pointerId)},gt("#ink-return").onclick=jd,gt("#zoom-more").onclick=()=>nl(1.5),gt("#zoom-less").onclick=()=>nl(1/1.5),gt("#zoom-cancel").onclick=()=>hr(!0);for(let o of[gt("#sight"),gt("#blink-sight")])o.onpointerdown=a=>{a.button===0&&(o.setPointerCapture(a.pointerId),d0(a.pointerId),Yt&&(Yt.x=a.clientX,Yt.y=a.clientY,Yt.start-=230))},o.onpointermove=a=>{Yt?.pointerId===a.pointerId&&(Ka((a.clientX-Yt.x)*.012,(a.clientY-Yt.y)*.009),Yt.x=a.clientX,Yt.y=a.clientY)},o.onlostpointercapture=a=>{Yt?.pointerId===a.pointerId&&hr(!0)};function t(o){Ps===o.pointerId&&(rt?.host?Ps=null:pr()),qn?.id===o.pointerId&&uu(o.type!=="pointerup"),Yt?.pointerId===o.pointerId&&hr(o.type!=="pointerup"),o.pointerId===sa&&(sa=null)}window.addEventListener("pointerup",t,!0),window.addEventListener("pointercancel",t,!0),gt("#overhead").onclick=()=>mr(!cn);let e=Qg(k0);gt("#map-btn").onclick=()=>{kn(!0),Nn(),gt("#blob-card").hidden=!0,Ri=!1,An(),e(wt,pe?.p||yt.target,rt,pe,y0.degrees)},gt("#layers").innerHTML=Object.entries(w0).map(([o,[a]])=>'<button data-at="'+o+'">'+S0(o)+a+"</button>").join(""),gt("#layers").onclick=o=>{let a=o.target.closest("button");a&&Ls(a.dataset.at)},gt("#panel-fold").onclick=Nn,gt("#settings-toggle").onclick=()=>su("settings"),gt("#help-toggle").onclick=()=>su("help"),gt("#restore-ui").onclick=il,gt("#who").onclick=CS,gt("#prev").onclick=()=>Yd(-1),gt("#next").onclick=()=>Yd(1),gt("#unfollow").onclick=()=>{$r(),gt("#place").textContent="\u81EA\u7531\u89C2\u5BDF"},rs.onwheel=o=>{if(o.preventDefault(),Yt){nl(Math.exp(-o.deltaY*.002));return}yt.dist=$t(yt.dist*Math.exp(o.deltaY*.001),1.6,160)},rs.onpointerdown=o=>{if(Je?.blockPointer(o))return;if(Nn(),gt("#blob-card").hidden=!0,Yt&&o.button===2){hr(!0);return}if(!ls()&&Qe()&&o.button===2){ke.locked()||rs.setPointerCapture(o.pointerId),ou("pull",o.pointerId);return}if(rt&&sn!=="drag"&&o.button===2&&(qr=!0),rt?.shading&&!rt.host&&o.button===0&&ke.locked()){$d(o);return}if(ke.locked()&&Ke()&&o.button===0&&Jd(o),ke.locked()&&Un()&&o.button===0&&Zd(o),ke.locked())return;if(rt&&sn==="free"&&o.pointerType==="mouse"&&o.button===0&&!qt.has("alt")){rt.shading&&!rt.host&&$d(o),Un()&&Zd(o),Ke()&&Jd(o),ke.lock();return}if(rs.setPointerCapture(o.pointerId),ur.set(o.pointerId,new ee(o.clientX,o.clientY)),ur.size>1){jn?.held&&wt.release(jn.b),jn=null;let[l,c]=[...ur.values()];Ya=l.distanceTo(c);return}du(o);let a=rt?null:PS();jn={x:o.clientX,y:o.clientY,time:performance.now(),hit:a,b:o.button===0?a?.object.userData.blob:null,pan:o.button!==0||o.shiftKey,moved:!1,vel:W()}},rs.onpointermove=o=>{ke.locked()||Qd.set(o.clientX/innerWidth*2-1,1-o.clientY/innerHeight*2);let a=ur.get(o.pointerId);if(!a)return;let l=o.clientX-a.x,c=o.clientY-a.y;if(a.set(o.clientX,o.clientY),ur.size>1){let[u,p]=[...ur.values()],x=u.distanceTo(p);Ya&&x&&(yt.dist=$t(yt.dist*Ya/x,1.8,160)),Ya=x;return}let h=jn;if(!h)return;let f=performance.now()-h.time;if(Math.hypot(o.clientX-h.x,o.clientY-h.y)>5&&(h.moved=!0),!!h.moved)if(h.b&&!h.held&&f>155&&!h.orbit&&(h.held=!0,wt.stop(h.b),h.b.mode="held",h.b.task="\u88AB\u62CE\u8D77\u6765",h.plane=new Xn().setFromNormalAndCoplanarPoint(be.getWorldDirection(W()),h.b.p),h.at=performance.now(),Qh()),h.held){du(o);let u=ln.ray.intersectPlane(h.plane,W());if(u){let p=Math.max(.015,(performance.now()-h.at)/1e3);h.at=performance.now(),u.y=$t(u.y,-200,420),h.vel.lerp(u.clone().sub(h.b.p).divideScalar(p),.54).clampLength(0,14),h.b.p.copy(u),h.b.squish=-.14}}else if(h.pan&&!pe){let u=yt.r*.00135;yt.target.addScaledVector(W(-Math.cos(yt.yaw),0,Math.sin(yt.yaw)),l*u),yt.target.y=$t(yt.target.y+c*u,-200,420)}else h.orbit=!0,Ka(l*.006,c*.005),Ri&&(Ri=!1,An())};function i(o){qr=!1,ur.delete(o.pointerId);let a=jn;if(jn=null,!!a){if(a.held){wt.release(a.b),o.type==="pointerup"&&performance.now()-a.at<95&&a.b.vel.copy(a.vel),Yn();return}if(!(a.moved||o.type!=="pointerup")){if(rt?.shading&&!rt.host&&o.button===0){$d(o);return}if(!a.pan){if(Ke()&&o.button===0){Jd(o);return}if(Un()&&o.button===0){Zd(o);return}if(a.b){let l=a.b,c=performance.now();l.pokes=(l.pokes||[]).filter(h=>c-h<1500),l.pokes.push(c),l.squish=.48,Qh(l.pokes.length),l.pokes.length>=3?(l.pokes=[],wt.split(l)?(Xt("\u5206\u51FA\u4E86\u4E00\u53EA\u5C0F\u56E2\u5B50"),An()):Xt("\u9662\u91CC\u5DF2\u7ECF\u6709 60 \u53EA\u4E86")):pe!==l&&as(l);return}if(a.hit?.point.distanceTo(W(-2.75,.6,2))<1.15){uf();return}if(a.hit?.object.name==="\u5F39\u83B2"){let l=Tc.find(h=>h.distanceTo(a.hit.point)<2)||jt.lotus.p;wt.blobs.filter(h=>h.mode==="idle"&&!h.hop&&h.p.distanceTo(l)<7).slice(0,5).forEach((h,f)=>{h.path=[],h.goal=l.clone(),h.delay=f*.45,h.task="\u73A9\u5F39\u83B2"}),fn();return}!rt&&a.hit&&performance.now()-c0<350&&($r(),yt.target.copy(a.hit.point),yt.dist=7,gt("#place").textContent="\u81EA\u7531\u89C2\u5BDF"),c0=performance.now()}}}}rs.onpointerup=rs.onpointercancel=i;let s=gt("#joy");function r(o){let a=s.getBoundingClientRect();dr.set((o.clientX-a.left-a.width*.5)/39,(o.clientY-a.top-a.height*.5)/39).clampLength(0,1),gt("#joy-knob").style.transform="translate("+dr.x*39+"px,"+dr.y*39+"px)"}s.onpointerdown=o=>{s.setPointerCapture(o.pointerId),r(o)},s.onpointermove=o=>{s.hasPointerCapture(o.pointerId)&&r(o)},s.onlostpointercapture=()=>{dr.set(0,0),gt("#joy-knob").style.transform=""};for(let[o,a]of[["#rise"," "],["#sink","x"],["#boost","shift"],["#current","shift"]]){let l=gt(o);l.onpointerdown=c=>{l.setPointerCapture(c.pointerId),qt.add(a),a===" "&&f0()},l.onlostpointercapture=()=>{qt.delete(a),a===" "&&(Is=null)}}window.addEventListener("blur",kn),document.addEventListener("visibilitychange",kn),window.addEventListener("keyup",o=>{let a=Je?Je.key(o):o.key.toLowerCase(),l=qt.delete(a);if(a==="r"&&Za!==null){let c=performance.now()-Za;Za=null,rn()&&!Je?.frozen()&&(c>=550?(wt.seal.clearMark(),Xt("\u5DF2\u6E05\u9664\u951A\u70B9",900)):jd())}if(a==="q"&&Ja!==null){let c=performance.now()-Ja;Ja=null,Un()&&!Je?.frozen()&&wt.metal.launch(rt,cu(!0),c>=350)&&Yn()}a==="q"&&Ps==="q"&&(rt?.host?Ps=null:pr()),a==="q"&&qn?.id==="q"&&uu(),a==="q"&&Yt?.pointerId===null&&hr(),a===" "&&(Is=null),sn==="heading"&&!sl()&&!Yt&&!qn&&ke.unlock(),l&&a==="alt"&&s0()&&ke.lock()}),window.addEventListener("keydown",o=>{if(gt("#journal").open){o.key.toLowerCase()==="j"&&gt("#journal").close();return}if(o.ctrlKey&&o.key.toLowerCase()==="k"){kn();return}if(!Zn.classList.contains("active")||!gt("#worry-modal").hidden||!gt("#palette").hidden||o.ctrlKey||o.metaKey)return;let a=Je?Je.key(o):o.key.toLowerCase();if(a==="j"&&!o.repeat&&!o.target.closest("input,textarea,select")&&!Zn.classList.contains("clean")){g0();return}if(a==="m"&&!Zn.classList.contains("clean")&&!o.repeat&&!o.target.closest("input,textarea,select")){gt("#map-btn").click();return}if(!gt("#atlas").hidden){a==="escape"&&(gt("#atlas").hidden=!0);return}if(a==="escape"){if(Yt){hr(!0);return}if(ke.locked()){kn();return}Zn.classList.contains("clean")?il():aa?Nn():gt("#blob-card").hidden?Je||(rt?lu():Ls("all")):gt("#blob-card").hidden=!0;return}if(!o.target.closest("input,textarea,select")){if(a==="t"&&!o.repeat&&!Zn.classList.contains("clean")){su("skills");return}if(!aa&&([" ","arrowup","arrowdown","arrowleft","arrowright"].includes(a)&&o.preventDefault(),!o.repeat)){if(ce&&Yt&&["r","e"].includes(a)){ru();return}if(Yt&&["c","v","r","g","e","tab"].includes(a)){o.preventDefault();return}if(a==="p"){I0();return}if(a==="o"){D0();return}if(a==="c"){mr(!cn);return}if(rt&&a==="tab"){o.preventDefault(),r0();return}if(rt&&a==="alt"&&(o.preventDefault(),ke.unlock(),qr=!1),!Yt&&rt&&!(Jn&&cn)&&!rt.cling&&!C0()&&sn==="heading"&&(a==="s"||a==="arrowdown")&&!qt.has("s")&&!qt.has("arrowdown")&&fu.reverse(),qt.add(a),rt&&_0.includes(a)&&!jn&&ke.lock(),!rt&&pe&&["arrowleft","arrowright"].includes(a)&&Yd(a==="arrowright"?1:-1),a==="h"&&il(),!!rt){if(a==="r"&&rn()&&!ce){Za=performance.now();return}if(!(a==="x"&&rt.shading&&ig(rt))){if(a==="q"&&Un()){Ja=performance.now();return}if(a==="q"&&(rn()?d0():Qe()?ou("push","q"):rt.d.gift==="\u9041\u5F71"?Kd("q"):fr()),a==="r"&&(ce||rt.d.gift==="\u9041\u5F71")){ru();return}a===(ce?"g":"r")&&(Ke()?m0():Qe()?h0():rn()?jd():Un()&&p0()),a==="f"&&Qe()&&sf(),a==="v"&&M0(),a==="e"&&(mu(),P0()),a===" "&&f0()}}}}})}function IS(n){if(ce&&!ce.active){if(!sl()&&!dr.lengthSq()&&!(Ke()&&qt.has("shift")))return;qi()}if(TS(),Yt?.active&&(Yt.elapsed+=n),Yt?.active&&!rn()){let c=Number(qt.has("d")||qt.has("arrowright"))-Number(qt.has("a")||qt.has("arrowleft")),h=Number(qt.has("s")||qt.has("arrowdown"))-Number(qt.has("w")||qt.has("arrowup"));(c||h)&&Ka(c*n*1.7,h*n*1.2),(qt.has("+")||qt.has("="))&&nl(Math.exp(n*1.6)),qt.has("-")&&nl(Math.exp(-n*1.6));return}if(wt.metal.moving)return;Is!==null&&Qe()&&performance.now()-Is>=340&&(Is=null,!rt.fly&&qt.has(" ")&&sf());let t=dr.x+Number(qt.has("d")||rt&&qt.has("arrowright")||!1)-Number(qt.has("a")||rt&&qt.has("arrowleft")||!1),e=-dr.y+Number(qt.has("w")||!!rt&&qt.has("arrowup"))-Number(qt.has("s")||!!rt&&qt.has("arrowdown")),i=rt&&!C0()&&!(Jn&&cn)&&sn==="heading",s=i&&!rt.cling?fu.step(yt,t,e,n,Gr.matches):e;if(!rt){let c=pe?0:Number(qt.has("arrowright"))-Number(qt.has("arrowleft")),h=Number(qt.has("arrowdown"))-Number(qt.has("arrowup"));(c||h)&&Ka(c*n*1.75,h*n*1.2)}let r=Number(qt.has("-"))-Number(qt.has("+")||qt.has("="));r&&(yt.dist=$t(yt.dist*Math.exp(r*n*1.5),1.6,160));let o=Ds(),a=o.clone().multiplyScalar(s);(!i||rt.cling)&&a.addScaledVector(W(-o.z*yt.sign,0,o.x*yt.sign),t).clampLength(0,1),bS();let l=Number(qt.has(" "))-Number(qt.has(Qe()?"x":"shift"));if(rt){let c=rt;Ke()&&(qt.has(" ")&&!c.climbing&&Nc(c)&&wt.water.climb(c),wt.water.flow(c,a,qt.has("shift"),n)),c.boosting=qt.has("shift");let h=Ld(c,c.boosting);if(c.host)return;c.dive=Number(qt.has(" "))-Number(qt.has("x"));let f=c.shading&&qt.has("shift");f&&!c.surge&&c.glide?.kind==="rim"&&(c.glide=c.shadowDir=null),c.surge=f,c.chainWater=c.d.gift==="\u5FA1\u6C34"&&(qt.has("q")||sa!==null),c.glide&&(c.glide.kind==="rim"&&Math.abs(t)>.1&&a.dot(c.glide.deck.p.clone().sub(c.p))>.3*c.glide.deck.r||e<-.5&&(!i||!s))&&(c.glide=c.shadowDir=null);let u=h;if(Ke()&&!c.swim&&qt.has("x")&&!c.floor&&(c.vel.y=-22*c.sign),Ke()&&c.chainWater&&!c.swim&&!c.climbing&&!c.boat&&c.cool<=0&&wt.cast(c,null,!0),c.windRush||c.launch)return;if(c.fly){let p=Math.atan2(Math.sin(yt.yaw+Math.PI-c.facing),Math.cos(yt.yaw+Math.PI-c.facing));c.bank+=(-$t(p/n*.14,-.44,.44)-c.bank)*(1-Math.exp(-n*7));let x=l>0?18:c.boosting?34:24,y=l<0&&c.boosting?34:h;a.setY(l*c.sign*x/(c.boosting?24:12)).clampLength(0,1).multiplyScalar(y),l&&!t&&!e&&(a.y=l*c.sign*x),c.vel.lerp(a,1-Math.exp(-n*(a.lengthSq()<1?18:9))),c.vel.clampLength(0,l&&!t&&!e?x:y),c.vel.lengthSq()<1e-4&&c.vel.set(0,0,0)}else c.kick>0||(c.vel.x=a.x*u,c.vel.z=a.z*u);i||Pi?c.facing=yt.yaw+Math.PI:a.lengthSq()>.001&&(c.facing=Math.atan2(a.x*c.sign,a.z))}else!pe&&(a.lengthSq()||l)&&(yt.target.addScaledVector(a,n*9),yt.target.y=$t(yt.target.y+l*n*8,-200,420),yt.target.x=$t(yt.target.x,-we,we),yt.target.z=$t(yt.target.z,-Se,Se),gt("#place").textContent="\u81EA\u7531\u89C2\u5BDF",os="")}function DS(n,t,e){let i=Math.hypot(t.x,t.z);if(i<1e-6)return;let s=t.x/i,r=t.z/i,o=t.y/i,a=e*i;for(let l=.2;l<e+.2;l+=.2){let c=Math.min(l,a),f=(Be(n.x+s*c,n.z+r*c)+.28-n.y)/c+.16;if(f>o&&(o=f,a=e/Math.hypot(1,o)),l>=a)break}t.set(s,o,r).normalize()}function kS(n){let t=Yt?.active,e=t||Pi&&!cn,i=Qe()&&!rt.fly&&wt.wind.storm&&!e&&!cn&&rt.p.distanceTo(wt.wind.storm.center)<10;if(t&&(be.fov=2*Math.atan(Math.tan(39*Math.PI/360)/Yt.zoom)*180/Math.PI,be.updateProjectionMatrix()),!qr){let v=Gr.matches?0:Math.exp(-n*12);Hr=Math.atan2(Math.sin(Hr),Math.cos(Hr))*v,oa*=v}if(pe){let v=pe;if(rt===v&&!(Jn&&cn)&&v.shadowDir&&sn==="heading"&&v.vel.lengthSq()&&!Gr.matches){let M=Math.atan2(-v.shadowDir.x*v.sign,-v.shadowDir.z)-yt.yaw;yt.yaw+=Math.atan2(Math.sin(M),Math.cos(M))*(1-Math.exp(-n*10))}if(yt.sign=v.sign,yt.target.copy(v.p),yt.target.y+=v.sign*(t?1.55:Pi?.52:.64)+(v.lift||0),Ze=v.sign>0&&v.p.y<-2.8&&Math.hypot(v.p.x,v.p.z)<10?-.72:0,v.p.y<0&&Math.hypot(v.p.x-248,v.p.z+4)<62&&(Ze=1),v.sign>0&&Math.hypot(v.p.x+5,v.p.z+2.5)<2.65&&v.p.y>-.2&&v.p.y<8&&!v.fly&&(Ze=Math.max(v.p.y+1.16,v.p.y<2.85?2.46:v.p.y<6.25?5.94:9.32)),i&&(yt.target.y+=1.86*v.sign),!rt&&!jn&&ri>af){let M=v.pair?.pair===v?v.pair:null;if(M){if(yt.target.lerp(M.p.clone().add(W(0,.64*v.sign,0)),.42),!Gr.matches&&v.task!=="\u7ED5\u5708\u8FFD"){let A=(M.p.x-v.p.x)*v.sign,D=M.p.z-v.p.z;if(A*A+D*D>.35){let w=Math.atan2(-D,A)-yt.yaw,E=.5*Math.atan2(Math.sin(2*w),Math.cos(2*w));yt.yaw+=$t(E*n*1.8,-n*.75,n*.75)}}}else Ri&&!Gr.matches&&(yt.yaw+=n*.075)}}let s=pe&&!jn?.held;(!pe||s)&&yt.center.lerp(yt.target,e?1:1-Math.exp(-n*(rt?.crossing?32:rt?15:s?7:5)));let r=(ce&&!ce.active||rt?.shading)&&!e&&!cn&&!rt.cling&&sn==="heading",o=r&&rt.glide?.exit,a=o&&rt.glide.kind!=="rim"?Math.atan2(o.p.y-o.other.p.y,o.bridge.len):0,l=rt?.host||ce&&!ce.active?.84:.5,c=r?Math.max(0,l+Math.max(0,a)*.64-yt.angle):0;qd+=(c-qd)*(1-Math.exp(-n*12));let h=wt.water.tide?.riding,u=Ke()&&!e&&!cn&&(h||rt.waterJumps||rt.climbing)?Math.max(yt.dist,h?14:9.5):cn&&pe||i?Math.max(11,yt.dist):r?Math.max(yt.dist,6.65):wt.metal.count?Math.max(yt.dist,8.5/Math.min(1,be.aspect)):yt.dist;yt.r+=(u-yt.r)*(1-Math.exp(-n*6));let p=i?Math.max(.06,yt.r-3.2):.06;be.near!==p&&(be.near=p,be.updateProjectionMatrix()),i0.constant=Ze,l0!==!!Ze&&(l0=!!Ze,Xr.clippingPlanes=Ze?[i0]:[]);let x=e?.005:yt.r,y=yt.sign,g=cn&&Jn?1.555:cn?os==="below"?-1.29:1.29:$t(yt.angle+oa+(e?0:qd),-1.46,1.48),m=yt.yaw+Hr,S=W(Math.sin(m)*Math.cos(g)*y,Math.sin(g)*y,Math.cos(m)*Math.cos(g));if(rt?.cling&&Xd.copy(rt.cling.n),ta+=((rt?.cling&&!e?1:0)-ta)*(1-Math.exp(-n*9)),ta>.005){let M=Math.atan2(Xd.x,Xd.z)-Math.atan2(S.x,S.z),A=Math.atan2(S.x,S.z)+ta*Math.atan2(Math.sin(M),Math.cos(M)),D=g*(1-ta)+.14*ta;S.set(Math.sin(A)*Math.cos(D),Math.sin(D)*y,Math.cos(A)*Math.cos(D))}s&&!e&&y>0&&(yt.center.y<Be(yt.center.x,yt.center.z)+.3&&yt.center.copy(yt.target),DS(yt.center,S,x)),y0.update(S,y,rt),be.up.set(0,y,0),be.position.copy(yt.center).addScaledVector(S,x),be.lookAt(yt.center),be.updateMatrixWorld();let _=ce?.host||rt?.host;for(let v of wt.blobs){let M=_&&v!==_&&!e&&v.p.distanceToSquared(rt.p)<10&&v.p.clone().sub(rt.p).dot(S)>.48;v.root.visible=!v.distant&&!v.host&&!M&&!(e&&(v===rt||v===rt?.host))&&!(t&&v.p.distanceToSquared(yt.center)<22)}for(let v of wt.items)v.obj.visible=!t||v.obj.position.distanceToSquared(yt.center)>=22;let b=t?300:En==="low"?160:245;for(let v of oi.parts){if(v.userData.dynamic){v.visible=!0;continue}let M=v.geometry.boundingSphere;v.visible=!v.userData.outer||M.center.distanceTo(yt.center)<M.radius+b||x>72,!t&&v.userData.outer&&v.visible&&x<60&&M.center.clone().sub(yt.center).dot(S)>Math.max(12,x*.48)&&M.center.distanceTo(be.position)<M.radius+9&&(v.visible=!1)}if(t){ln.setFromCamera(ia.set(0,0),be);let v=Sd(ln.ray,rt,Ze),M=Yt.target=rn()?Wm(ln.ray,rt,v,Yt.range):v,A=M?rt.p.distanceTo(M.p):0,D=Math.max(0,dd(A)-Yt.elapsed);gt("#scope").classList.toggle("valid",!!M&&(!rn()||!D));let w=rn()?M?M.name+" \xB7 "+Math.round(A)+" \u7C73 \xB7 "+(D?"\u5EFA\u7ACB\u4E2D "+D.toFixed(1)+"s":"\u677E\u5F00\u8DE8\u8D8A"):"\u65E0\u6709\u6548\u843D\u70B9":(ce?"\u9644\u5F71 "+Math.ceil(of())+" \u79D2 \xB7 ":"")+Yt.zoom.toFixed(1)+"\xD7 \xB7 "+(M?M.name+(rn()?" \xB7 \u677E\u5F00\u77AC\u79FB":" \xB7 \u677E\u5F00\u8DC3\u8FDB"):"\u5BFB\u627E\u843D\u811A\u5904");gt("#scope output").textContent!==w&&(gt("#scope output").textContent=w)}if(pe&&!e){ln.set(yt.center,S),ln.far=x,ln.near=.35;for(let v of ln.intersectObjects(oi.parts.filter(M=>M.visible&&ln.ray.intersectsBox(M.geometry.boundingBox)),!1))(!Ze||v.point.y<=Ze)&&(v.object.visible=!1);ln.near=0,ln.far=1/0}}function ks(){if(!Xr)return;let n=Zn.clientWidth||innerWidth,t=Zn.clientHeight||innerHeight,e=En==="low"?1:En==="high"?2:1.5;Xr.setPixelRatio(Math.min(e,devicePixelRatio||1)),Xr.setSize(n,t,!1),be.aspect=n/t,be.updateProjectionMatrix(),hu(),os==="all"&&!pe&&(yt.dist=44*Math.max(1,1.29/be.aspect)),An()}function gu(){if(ef){wt.blobs[0].d!==Et.blobs[0]&&($r(),wt.dispose(),wt=Dd(We,oi.lampMap),el.bind(wt),x0(),au.clear(),hu(),Ls("all",!0));return}Xr=new Ra({canvas:rs,antialias:!0,alpha:!1}),We=new Ro,be=new Sn(39,1,.06,1350),oi=n0(We),wt=Dd(We,oi.lampMap),el=Ug(We,oi.lampMap),el.bind(wt),nf=Gg(We),x0(),nf.sync(),E0=Ng(We,oi.lampMap),ja=Hg(We),au=Xg(We),T0=qg(Xr,We,be),En=Et.settings.quality||"auto",Qa=Et.settings.pace||1,LS(),ks(),Ls("all",!0),ef=!0,Xt("\u70B9\u56E2\u5B50\u8DDF\u62CD \xB7 \u65B9\u5411\u952E\u73AF\u89C6 \xB7 C \u4FEF\u89C6 \xB7 \u6EDA\u8F6E\u7F29\u653E",5800)}function ff(n){let t=Je?Je.hz():En==="low"?24:En==="high"?60:40;if(gt("#journal").open||!gt("#atlas").hidden||ea&&n-ea<1e3/t-1)return;let e=ea?Math.min(.1,(n-ea)/1e3):.016;ea=n,ri+=e,Ri&&ri>b0&&A0(),Je?.before(e),Je?.frozen()?rt&&rt.vel.set(0,0,0):(MS(),IS(e)),el.follow(Pi&&!cn?null:rt);let i=Math.ceil(e/.025);for(let a=0;a<i;a++)wt.update(e/i,ri,pe,Qa,pe?.p||yt.target,En==="low");lf.tick(rt,e,ri),nf.sync(),Je?.frozen()&&rt&&Je.pin(rt),wt.wind.draw(Pi&&!cn),kS(e),wS(),el.update(ri,Gr.matches),wt.syncEyes(),oi.update(ri,be,Ze,En==="low",yt.center,yt.r),mu(),ja.update(ri,be,rt,yt.center,En==="low",Et.settings.universe==="night",bn.get(os)?.[2]<Nt),E0(ri,be,yt.center,Et.settings,ja.underwater,En==="low",rt),au.update(e,wt,rt,yt.center,Et.settings,Jn,En==="low"),Je?.draw(e);let s=We.fog.density,r=We.background,o=We.fog.color.clone();ja.underwater&&(We.background=new Wt(Ke()?3770517:2712434),We.fog.color.copy(We.background),We.fog.density=Ke()?.023:.043),Yt?.active&&(We.fog.density*=.28),ja.reflect(ri,Xr,be,Et.settings.universe==="rain"&&En!=="low"),T0(ri,Et.settings,En),hf&&RS(),We.fog.density=s,We.fog.color.copy(o),We.background=r}var xu=()=>ef,Je=null;function US(n){return Je=n,{scene:We,camera:be,flock:wt,view:yt,keys:qt,get attached(){return!!ce},status(){return rt?rn()?"\u77ED\u95EA "+hd(rt).toFixed(1)+"m \xB7 \u8DE8\u8D8A "+Math.floor(Fa(rt))+"m \xB7 R "+(wt.seal.remaining?"\u56DE\u951A "+Math.ceil(wt.seal.remaining)+"s":"\u8BBE\u951A"):Qe()?rt.windCd>0?"\u98CE\u51B2 "+rt.windCd.toFixed(1)+"s":"\u98CE\u51B2\u5C31\u7EEA":Un()?rt.launch?"\u5F39\u5C04 "+rt.launch.speed+"m/s":"\u7A7A\u683C\u8E0F\u91D1":"":""},get actor(){return rt},get target(){return Yt?.target?.p},get eye(){return Pi&&!cn},quality(t){En=t,ks()},night(t){oi.palette(t?"night":"mist",Et.settings.fog??.5)},stop(){kn(),rt&&rt.vel.set(0,0,0)},unlock(){ke.unlock()},home(){$r(),yt.center.set(-308,-2,76),yt.target.copy(yt.center),yt.angle=.33,yt.dist=yt.r=46,yt.yaw=.74},select(t,e){let i=wt.blobs.find(s=>!s.pet&&s.d.gift===t&&s.sign===1)||wt.blobs.find(s=>!s.pet&&s.d.gift===t);i&&(kn(),wt.seal.clearMark(),ra(),as(i,!0),i.sign=1,i.fly=i.swim=i.boat=i.shading=!1,i.vel.set(0,0,0),i.p.copy(e),yt.center.copy(e),yt.target.copy(e))},warp(t){kn(),wt.seal.clearMark(),rt.launch=rt.windRush=null,rt.chain=rt.foldDebt=rt.chainLeft=0,wt.metal.reset(),rt.sign=1,rt.vel.set(0,0,0),rt.p.copy(t),rt.fly=rt.boat=rt.flowing=rt.metalJump=!1,rt.waterJumps=rt.jet=0,yt.center.copy(t),yt.target.copy(t)}}}var Pe=n=>document.querySelector(n),Yr=!1,rl=!1,U0=0,Ns=Pe("#ink-transition"),Us=Ns.getContext("2d"),vu=null,NS=Array.from({length:96},(n,t)=>Math.sin(t*.7)*.06+Math.sin(t*1.9+2)*.04+Math.sin(t*4.3+5)*.025);function B0(){Ns.width=innerWidth,Ns.height=innerHeight}function N0(n,t){let e=Ns.width,i=Ns.height;Us.clearRect(0,0,e,i);let s=Math.hypot(e,i)*.62,r=t?s*n:s*(1-n);if(r<=1)return;let o=e/2,a=i/2;Us.beginPath();for(let c=0;c<=96;c++){let h=c/96*Math.PI*2,f=r*(1+NS[c%96]*(t?1:1.6)),u=o+Math.cos(h)*f,p=a+Math.sin(h)*f;c?Us.lineTo(u,p):Us.moveTo(u,p)}Us.closePath();let l=Us.createRadialGradient(o,a,r*.1,o,a,r);l.addColorStop(0,"#1d1b17"),l.addColorStop(.8,"#26231e"),l.addColorStop(1,"#3a362e"),Us.fillStyle=l,Us.fill()}function V0(n){return new Promise(t=>{rl=!0,B0(),Ns.classList.add("on");let e=U0>0,i=e?380:620,s=e?420:700,r=performance.now(),o=!1;vu={tick(a){let l=a-r;if(l<i)N0(Math.min(1,l/i),!0);else{o||(o=!0,n());let c=Math.min(1,(l-i)/s);N0(c,!1),c>=1&&(Us.clearRect(0,0,Ns.width,Ns.height),Ns.classList.remove("on"),vu=null,rl=!1,U0++,t())}}}})}async function OS(){rl||(Do(),Yn(),await V0(()=>{Pe("#workspace").classList.remove("active"),Pe("#space").classList.add("active");try{gu()}catch(n){console.error(n),Pe("#workspace").classList.add("active"),Pe("#space").classList.remove("active"),Tn("\u6D1E\u5929\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684 WebGL \u652F\u6301",{seal:"\u58A8"});return}Yr=!0,ks(),Ko()}))}async function zS(){rl||(cf(),Yn(),await V0(()=>{Pe("#space").classList.remove("active"),Pe("#workspace").classList.add("active"),Yr=!1,Ko()}))}var O0='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>',z0='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';function G0(){let n=Et.settings.sound;Pe("#sound-btn").innerHTML=n?O0:z0,Pe("#sound-btn-space").innerHTML=n?O0:z0,Pe("#sound-btn").title=Pe("#sound-btn-space").title=n?"\u58F0\u97F3\uFF1A\u5F00\uFF08\u70B9\u51FB\u9759\u97F3\uFF09":"\u58F0\u97F3\uFF1A\u5173\uFF08\u70B9\u51FB\u5F00\u542F\uFF09"}function F0(){se(n=>{n.settings.sound=!n.settings.sound},{silent:!0}),ko(Et.settings.sound),G0(),Et.settings.sound&&fn(2)}function FS(){Pe("#worry-scrim").hidden=!1,Pe("#worry-modal").hidden=!1,Pe("#worry-text").value="",setTimeout(()=>Pe("#worry-text").focus(),40)}function yu(){Pe("#worry-scrim").hidden=!0,Pe("#worry-modal").hidden=!0}function H0(n){requestAnimationFrame(H0),!document.hidden&&(vu&&vu.tick(n),(Yr||rl)&&xu()&&ff(n))}function BS(){kg(),G0(),ko(Et.settings.sound),Pe("#enter-space").onclick=OS,Pe("#back-work").onclick=zS,Pe("#sound-btn").onclick=F0,Pe("#sound-btn-space").onclick=F0,document.addEventListener("open-worry",FS),Pe("#worry-cancel").onclick=yu,Pe("#worry-scrim").onclick=yu,Pe("#worry-launch").onclick=()=>{let n=Pe("#worry-text").value.trim();if(yu(),!n){Tn("\u5199\u4E0B\u4E00\u53E5\uFF0C\u518D\u5F39\u8D70\u5B83",{seal:"\u70E6"});return}Yr&&xu()&&df()},Pe("#worry-text").addEventListener("keydown",n=>{n.key==="Enter"&&(n.ctrlKey||n.metaKey)&&Pe("#worry-launch").click(),n.key==="Escape"&&yu()}),Pe("#scene-canvas").addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("resize",()=>{B0(),Yr&&ks()}),window.addEventListener("orientationchange",()=>setTimeout(()=>{Yr&&ks()},200)),document.addEventListener("pointerdown",()=>Do(),{once:!0}),requestAnimationFrame(H0)}BS();location.hash!=="#original"&&(document.body.classList.add("playing-ink"),Pe("#workspace").classList.remove("active"),Pe("#space").classList.add("active"),Yr=!0,gu(),ks(),wg(pf));})();
