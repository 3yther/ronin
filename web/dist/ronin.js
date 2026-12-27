(()=>{var wp=0,Pu=1,Ep=2;var df=1,Sp=2,xi=3,qi=0,sn=1,it=2,Bn=0,Qs=1,ln=2,Lu=3,Iu=4,Zt=5,_i=100,Tp=101,Ap=102,Du=103,qo=104,xs=200,wt=201,Rp=202,Cp=203,ds=204,kn=205,Pp=206,Lp=207,Ip=208,Dp=209,Up=210,Fp=211,Np=212,Tc=213,Ac=214,zp=0,Op=1,Bp=2,Xo=3,kp=4,Hp=5,Vp=6,Gp=7,pf=0,Wp=1,qp=2,ei=0,Xp=1,Yp=2,Zp=3,$p=4,Kp=5,Jp=6;var mf=300,ir=301,sr=302,zl=303,Ol=304,Ma=306,Or=1e3,zn=1001,Br=1002,Jt=1003,Uu=1004;var Tr=1005;var Rt=1006,sl=1007;var bi=1008;var Gi=1009,jp=1010,Qp=1011,Rc=1012,vf=1013,Vi=1014,Mi=1015,cn=1016,gf=1017,xf=1018,us=1020,em=1021,On=1023,tm=1024,nm=1025,hs=1026,rr=1027,im=1028,yf=1029,sm=1030,_f=1031,Mf=1033,rl=33776,ol=33777,al=33778,ll=33779,Fu=35840,Nu=35841,zu=35842,Ou=35843,bf=36196,Bu=37492,ku=37496,Hu=37808,Vu=37809,Gu=37810,Wu=37811,qu=37812,Xu=37813,Yu=37814,Zu=37815,$u=37816,Ku=37817,Ju=37818,ju=37819,Qu=37820,eh=37821,cl=36492,th=36494,nh=36495,rm=36283,ih=36284,sh=36285,rh=36286;var Yo=2300,Zo=2301,ul=2302,oh=2400,ah=2401,lh=2402;var wf=3e3,fs=3001,om=3200,am=3201,lm=0,cm=1,Ot="",zt="srgb",Hn="srgb-linear",Cc="display-p3",ba="display-p3-linear",$o="linear",bt="srgb",Ko="rec709",Jo="p3";var Ls=7680;var ch=519,um=512,hm=513,fm=514,Ef=515,dm=516,pm=517,mm=518,vm=519,uh=35044,Pc=35048;var hh="300 es",Bl=1035,wi=2e3,jo=2001,Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,Dr=Math.PI/180,kr=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function Lc(n,e){return(n%e+e)%e}function gm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function xm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ur(n,e,t){return(1-t)*n+t*e}function ym(n,e,t,i){return Ur(n,e,1-Math.exp(-t*i))}function _m(n,e=1){return e-Math.abs(Lc(n,e*2)-e)}function Mm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function bm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Em(n,e){return n+Math.random()*(e-n)}function Sm(n){return n*(.5-Math.random())}function Tm(n){n!==void 0&&(fh=n);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Am(n){return n*Dr}function Rm(n){return n*kr}function kl(n){return(n&n-1)===0&&n!==0}function Cm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Sf={DEG2RAD:Dr,RAD2DEG:kr,generateUUID:ys,clamp:Yt,euclideanModulo:Lc,mapLinear:gm,inverseLerp:xm,lerp:Ur,damp:ym,pingpong:_m,smoothstep:Mm,smootherstep:bm,randInt:wm,randFloat:Em,randFloatSpread:Sm,seededRandom:Tm,degToRad:Am,radToDeg:Rm,isPowerOfTwo:kl,ceilPowerOfTwo:Cm,floorPowerOfTwo:Qo,setQuaternionFromProperEuler:Pm,normalize:on,denormalize:Zs},Me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],y=s[1],v=s[4],_=s[7],S=s[2],T=s[5],R=s[8];return r[0]=a*x+o*y+l*S,r[3]=a*m+o*v+l*T,r[6]=a*d+o*_+l*R,r[1]=c*x+u*y+h*S,r[4]=c*m+u*v+h*T,r[7]=c*d+u*_+h*R,r[2]=f*x+p*y+g*S,r[5]=f*m+p*v+g*T,r[8]=f*d+p*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new at;function Tf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lm(){let n=ea("canvas");return n.style.display="block",n}var dh={};function er(n){n in dh||(dh[n]=!0,console.warn(n))}var ph=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mh=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vo={[Hn]:{transfer:$o,primaries:Ko,toReference:n=>n,fromReference:n=>n},[zt]:{transfer:bt,primaries:Ko,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ba]:{transfer:$o,primaries:Jo,toReference:n=>n.applyMatrix3(mh),fromReference:n=>n.applyMatrix3(ph)},[Cc]:{transfer:bt,primaries:Jo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(mh),fromReference:n=>n.applyMatrix3(ph).convertLinearToSRGB()}},Im=new Set([Hn,ba]),vt={enabled:!0,_workingColorSpace:Hn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Im.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=vo[e].toReference,s=vo[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return vo[n].primaries},getTransfer:function(n){return n===Ot?$o:vo[n].transfer}};function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,ta=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Is===void 0&&(Is=ea("canvas")),Is.width=e.width,Is.height=e.height;let i=Is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=tr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tr(t[i]/255)*255):t[i]=tr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dm=0,na=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dl(s[a].image)):r.push(dl(s[a]))}else r=dl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Um=0,Bt=class n extends Xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zn,s=zn,r=Rt,a=bi,o=On,l=Gi,c=n.DEFAULT_ANISOTROPY,u=Ot){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ys(),this.name="",this.source=new na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===fs?zt:Ot),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Or:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Or:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===zt?fs:wf}set encoding(e){er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===fs?zt:Ot}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=mf;Bt.DEFAULT_ANISOTROPY=1;var Je=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,S=(d+1)/2,T=(u+f)/4,R=(h+x)/4,L=(g+m)/4;return v>_&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=R/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=L/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=R/r,s=L/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends Xi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(er("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===fs?zt:Ot),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Bt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new na(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends Hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ia=class extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vl=class extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _t=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let m=1-o,d=l*f+c*p+u*g+h*x,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let S=Math.sqrt(v),T=Math.atan2(S,d*y);m=Math.sin(m*T)/S,o=Math.sin(o*T)/S}let _=o*y;if(l=l*m+f*_,c=c*m+p*_,u=u*m+g*_,h=h*m+x*_,m===1-o){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-o*p,e[t+2]=c*g+u*p+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new P,vh=new _t,Vn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),xo.subVectors(this.max,Ar),Ds.subVectors(e.a,Ar),Us.subVectors(e.b,Ar),Fs.subVectors(e.c,Ar),Ni.subVectors(Us,Ds),zi.subVectors(Fs,Us),ss.subVectors(Ds,Fs);let t=[0,-Ni.z,Ni.y,0,-zi.z,zi.y,0,-ss.z,ss.y,Ni.z,0,-Ni.x,zi.z,0,-zi.x,ss.z,0,-ss.x,-Ni.y,Ni.x,0,-zi.y,zi.x,0,-ss.y,ss.x,0];return!ml(t,Ds,Us,Fs,xo)||(t=[1,0,0,0,1,0,0,0,1],!ml(t,Ds,Us,Fs,xo))?!1:(yo.crossVectors(Ni,zi),t=[yo.x,yo.y,yo.z],ml(t,Ds,Us,Fs,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new P,new P,new P,new P,new P,new P,new P,new P],Un=new P,go=new Vn,Ds=new P,Us=new P,Fs=new P,Ni=new P,zi=new P,ss=new P,Ar=new P,xo=new P,yo=new P,rs=new P;function ml(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){rs.fromArray(n,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),u=i.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Fm=new Vn,Rr=new P,vl=new P,Ei=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Fm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(vl)),this.expandByPoint(Rr.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new P,gl=new P,_o=new P,Oi=new P,xl=new P,Mo=new P,yl=new P,or=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gl.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=Oi.dot(this.direction),l=-Oi.dot(_o),c=Oi.lengthSq(),u=Math.abs(1-a*a),h,f,p,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gl).addScaledVector(_o,f),p}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,s,r){xl.subVectors(t,e),Mo.subVectors(i,e),yl.crossVectors(xl,Mo);let a=this.direction.dot(yl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,e);let l=o*this.direction.dot(Mo.crossVectors(Oi,Mo));if(l<0)return null;let c=o*this.direction.dot(xl.cross(Oi));if(c<0||l+c>a)return null;let u=-o*Oi.dot(yl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,m)}set(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nm,e,zm)}lookAt(e,t,i){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Bi.crossVectors(i,_n),Bi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Bi.crossVectors(i,_n)),Bi.normalize(),bo.crossVectors(_n,Bi),s[0]=Bi.x,s[4]=bo.x,s[8]=_n.x,s[1]=Bi.y,s[5]=bo.y,s[9]=_n.y,s[2]=Bi.z,s[6]=bo.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],y=i[3],v=i[7],_=i[11],S=i[15],T=s[0],R=s[4],L=s[8],Y=s[12],M=s[1],A=s[5],z=s[9],$=s[13],F=s[2],G=s[6],X=s[10],te=s[14],Q=s[3],ee=s[7],ae=s[11],le=s[15];return r[0]=a*T+o*M+l*F+c*Q,r[4]=a*R+o*A+l*G+c*ee,r[8]=a*L+o*z+l*X+c*ae,r[12]=a*Y+o*$+l*te+c*le,r[1]=u*T+h*M+f*F+p*Q,r[5]=u*R+h*A+f*G+p*ee,r[9]=u*L+h*z+f*X+p*ae,r[13]=u*Y+h*$+f*te+p*le,r[2]=g*T+x*M+m*F+d*Q,r[6]=g*R+x*A+m*G+d*ee,r[10]=g*L+x*z+m*X+d*ae,r[14]=g*Y+x*$+m*te+d*le,r[3]=y*T+v*M+_*F+S*Q,r[7]=y*R+v*A+_*G+S*ee,r[11]=y*L+v*z+_*X+S*ae,r[15]=y*Y+v*$+_*te+S*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*p-i*l*p)+x*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+d*(-s*o*u-t*l*h+t*o*f+s*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],y=h*m*c-x*f*c+x*l*p-o*m*p-h*l*d+o*f*d,v=g*f*c-u*m*c-g*l*p+a*m*p+u*l*d-a*f*d,_=u*x*c-g*h*c+g*o*p-a*x*p-u*o*d+a*h*d,S=g*h*l-u*x*l-g*o*f+a*x*f+u*o*m-a*h*m,T=t*y+i*v+s*_+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=y*R,e[1]=(x*f*r-h*m*r-x*s*p+i*m*p+h*s*d-i*f*d)*R,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*d+i*l*d)*R,e[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*p-i*l*p)*R,e[4]=v*R,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*d+t*f*d)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*R,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*p+t*l*p)*R,e[8]=_*R,e[9]=(g*h*r-u*x*r-g*i*p+t*x*p+u*i*d-t*h*d)*R,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*d+t*o*d)*R,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*p-t*o*p)*R,e[12]=S*R,e[13]=(u*x*s-g*h*s+g*i*f-t*x*f-u*i*m+t*h*m)*R,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*R,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*f+t*o*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,g=r*h,x=a*u,m=a*h,d=o*h,y=l*c,v=l*u,_=l*h,S=i.x,T=i.y,R=i.z;return s[0]=(1-(x+d))*S,s[1]=(p+_)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(f+d))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(m-y)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let c=1/r,u=1/a,h=1/o;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=wi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,g;if(o===wi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===jo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=wi){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*c,p=(i+s)*u,g,x;if(o===wi)g=(a+r)*h,x=-2*h;else if(o===jo)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ns=new P,Fn=new ut,Nm=new P(0,0,0),zm=new P(1,1,1),Bi=new P,bo=new P,_n=new P,gh=new ut,xh=new _t,ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Om=0,yh=new P,zs=new _t,mi=new ut,wo=new P,Cr=new P,Bm=new P,km=new _t,_h=new P(1,0,0),Mh=new P(0,1,0),bh=new P(0,0,1),Hm={type:"added"},Vm={type:"removed"},bn=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new ti,i=new _t,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new at}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wo.copy(e):wo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Cr,wo,this.up):mi.lookAt(wo,Cr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(mi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Hm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,Bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};bn.DEFAULT_UP=new P(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new P,vi=new P,_l=new P,gi=new P,Os=new P,Bs=new P,wh=new P,Ml=new P,bl=new P,wl=new P,$s=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Nn.subVectors(s,t),vi.subVectors(i,t),_l.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(vi),l=Nn.dot(_l),c=vi.dot(vi),u=vi.dot(_l),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static isFrontFacing(e,t,i,s){return Nn.subVectors(i,t),vi.subVectors(e,t),Nn.cross(vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Nn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,i),Bs.subVectors(r,i),Ml.subVectors(e,i);let l=Os.dot(Ml),c=Bs.dot(Ml);if(l<=0&&c<=0)return t.copy(i);bl.subVectors(e,s);let u=Os.dot(bl),h=Bs.dot(bl);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Os,a);wl.subVectors(e,r);let p=Os.dot(wl),g=Bs.dot(wl);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Bs,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return wh.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(wh,o);let d=1/(m+x+f);return a=x*d,o=f*d,t.copy(i).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function El(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=Lc(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=El(a,r,e+1/3),this.g=El(a,r,e),this.b=El(a,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Af[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=fl(e.r),this.g=fl(e.g),this.b=fl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return vt.fromWorkingColorSpace(nn.copy(this),e),Math.round(Yt(nn.r*255,0,255))*65536+Math.round(Yt(nn.g*255,0,255))*256+Math.round(Yt(nn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(nn.copy(this),t);let i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=zt){vt.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,i=nn.g,s=nn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Eo);let i=Ur(ki.h,Eo.h,t),s=Ur(ki.s,Eo.s,t),r=Ur(ki.l,Eo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Oe;Oe.NAMES=Af;var Gm=0,Yi=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Qs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ds,this.blendDst=kn,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ds&&(i.blendSrc=this.blendSrc),this.blendDst!==kn&&(i.blendDst=this.blendDst),this.blendEquation!==_i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ar=class extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new P,So=new Me,jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return er("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uh&&(e.usage=this.usage),e}};var sa=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Se=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Wm=0,Rn=new ut,Sl=new bn,ks=new P,Mn=new Vn,Pr=new Vn,Xt=new P,je=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?ra:sa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Se(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Mn.min,Pr.min),Mn.expandByPoint(Xt),Xt.addVectors(Mn.max,Pr.max),Mn.expandByPoint(Xt)):(Mn.expandByPoint(Pr.min),Mn.expandByPoint(Pr.max))}Mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Xt.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(e,c),Xt.add(ks)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let M=0;M<o;M++)c[M]=new P,u[M]=new P;let h=new P,f=new P,p=new P,g=new Me,x=new Me,m=new Me,d=new P,y=new P;function v(M,A,z){h.fromArray(s,M*3),f.fromArray(s,A*3),p.fromArray(s,z*3),g.fromArray(a,M*2),x.fromArray(a,A*2),m.fromArray(a,z*2),f.sub(h),p.sub(h),x.sub(g),m.sub(g);let $=1/(x.x*m.y-m.x*x.y);isFinite($)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar($),y.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar($),c[M].add(d),c[A].add(d),c[z].add(d),u[M].add(y),u[A].add(y),u[z].add(y))}let _=this.groups;_.length===0&&(_=[{start:0,count:i.length}]);for(let M=0,A=_.length;M<A;++M){let z=_[M],$=z.start,F=z.count;for(let G=$,X=$+F;G<X;G+=3)v(i[G+0],i[G+1],i[G+2])}let S=new P,T=new P,R=new P,L=new P;function Y(M){R.fromArray(r,M*3),L.copy(R);let A=c[M];S.copy(A),S.sub(R.multiplyScalar(R.dot(A))).normalize(),T.crossVectors(L,A);let $=T.dot(u[M])<0?-1:1;l[M*4]=S.x,l[M*4+1]=S.y,l[M*4+2]=S.z,l[M*4+3]=$}for(let M=0,A=_.length;M<A;++M){let z=_[M],$=z.start,F=z.count;for(let G=$,X=$+F;G<X;G+=3)Y(i[G+0]),Y(i[G+1]),Y(i[G+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new jt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eh=new ut,os=new or,To=new Ei,Sh=new P,Hs=new P,Vs=new P,Gs=new P,Tl=new P,Ao=new P,Ro=new Me,Co=new Me,Po=new Me,Th=new P,Ah=new P,Rh=new P,Lo=new P,Io=new P,He=class extends bn{constructor(e=new je,t=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Tl.fromBufferAttribute(h,e),a?Ao.addScaledVector(Tl,u):Ao.addScaledVector(Tl.sub(t),u))}t.add(Ao)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(To.containsPoint(os.origin)===!1&&(os.intersectSphere(To,Sh)===null||os.origin.distanceToSquared(Sh)>(e.far-e.near)**2))&&(Eh.copy(r).invert(),os.copy(e.ray).applyMatrix4(Eh),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,S=v;_<S;_+=3){let T=o.getX(_),R=o.getX(_+1),L=o.getX(_+2);s=Do(this,d,e,i,c,u,h,T,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);s=Do(this,a,e,i,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,S=v;_<S;_+=3){let T=_,R=_+1,L=_+2;s=Do(this,d,e,i,c,u,h,T,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,v=m+1,_=m+2;s=Do(this,a,e,i,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function qm(n,e,t,i,s,r,a,o){let l;if(e.side===sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===qi,o),l===null)return null;Io.copy(o),Io.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:n}}function Do(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Hs),n.getVertexPosition(l,Vs),n.getVertexPosition(c,Gs);let u=qm(n,e,t,i,Hs,Vs,Gs,Lo);if(u){s&&(Ro.fromBufferAttribute(s,o),Co.fromBufferAttribute(s,l),Po.fromBufferAttribute(s,c),u.uv=$s.getInterpolation(Lo,Hs,Vs,Gs,Ro,Co,Po,new Me)),r&&(Ro.fromBufferAttribute(r,o),Co.fromBufferAttribute(r,l),Po.fromBufferAttribute(r,c),u.uv1=$s.getInterpolation(Lo,Hs,Vs,Gs,Ro,Co,Po,new Me),u.uv2=u.uv1),a&&(Th.fromBufferAttribute(a,o),Ah.fromBufferAttribute(a,l),Rh.fromBufferAttribute(a,c),u.normal=$s.getInterpolation(Lo,Hs,Vs,Gs,Th,Ah,Rh,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new P,materialIndex:0};$s.getNormal(Hs,Vs,Gs,h.normal),u.face=h}return u}var Vr=class n extends je{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2));function g(x,m,d,y,v,_,S,T,R,L,Y){let M=_/R,A=S/L,z=_/2,$=S/2,F=T/2,G=R+1,X=L+1,te=0,Q=0,ee=new P;for(let ae=0;ae<X;ae++){let le=ae*A-$;for(let fe=0;fe<G;fe++){let _e=fe*M-z;ee[x]=_e*y,ee[m]=le*v,ee[d]=F,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[m]=0,ee[d]=T>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(fe/R),h.push(1-ae/L),te+=1}}for(let ae=0;ae<L;ae++)for(let le=0;le<R;le++){let fe=f+le+G*ae,_e=f+le+G*(ae+1),V=f+(le+1)+G*(ae+1),N=f+(le+1)+G*ae;l.push(fe,_e,N),l.push(_e,V,N),Q+=6}o.addGroup(p,Q,Y),p+=Q,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=lr(n[t]);for(let s in i)e[s]=i[s]}return e}function Xm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rf(n){return n.getRenderTarget()===null?n.outputColorSpace:vt.workingColorSpace}var Ym={clone:lr,merge:an},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=Xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ni=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new P,Ch=new Me,Ph=new Me,Lt=class extends ni{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Ch,Ph),t.subVectors(Ph,Ch)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ws=-90,qs=1,Gl=class extends bn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Ws,qs,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Ws,qs,e,t);r.layers=this.layers,this.add(r);let a=new Lt(Ws,qs,e,t);a.layers=this.layers,this.add(a);let o=new Lt(Ws,qs,e,t);o.layers=this.layers,this.add(o);let l=new Lt(Ws,qs,e,t);l.layers=this.layers,this.add(l);let c=new Lt(Ws,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oa=class extends Bt{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ir,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wl=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(er("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===fs?zt:Ot),this.texture=new oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vr(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Bn});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=Rt),new Gl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Al=new P,Km=new P,Jm=new at,yi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Al.subVectors(i,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Al),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jm.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new Ei,Uo=new P,aa=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],y=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,m-p,_-d).normalize(),i[1].setComponents(l+r,f+c,m+p,_+d).normalize(),i[2].setComponents(l+a,f+u,m+g,_+y).normalize(),i[3].setComponents(l-a,f-u,m-g,_-y).normalize(),i[4].setComponents(l-o,f-h,m-x,_-v).normalize(),t===wi)i[5].setComponents(l+o,f+h,m+x,_+v).normalize();else if(t===jo)i[5].setComponents(o,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Uo.x=s.normal.x>0?e.max.x:e.min.x,Uo.y=s.normal.y>0?e.max.y:e.min.y,Uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function jm(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,f=c.usage,p=h.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,u,h){let f=u.array,p=u._updateRange,g=u.updateRanges;if(n.bindBuffer(h,c),p.count===-1&&g.length===0&&n.bufferSubData(h,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}var kt=class n extends je{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let y=d*f-a;for(let v=0;v<c;v++){let _=v*h-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let v=y+c*d,_=y+c*(d+1),S=y+1+c*(d+1),T=y+1+c*d;p.push(v,_,T),p.push(_,S,T)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,b0=`#define PI 3.141592653589793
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
} // validated`,w0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`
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
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,j0=`struct PhysicalMaterial {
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
}`,Q0=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,rv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dv=`#ifdef USE_MORPHNORMALS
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
#endif`,pv=`#ifdef USE_MORPHTARGETS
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
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mv=`#ifdef USE_NORMALMAP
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
#endif`,bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Av=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zv=`float getShadowMask() {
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
}`,Ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qv=`#ifndef saturate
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qv=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
}`,og=`#define DISTANCE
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
}`,ag=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,vg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,xg=`#define NORMAL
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
}`,yg=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_g=`#define PHONG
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
}`,Mg=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,bg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Eg=`#define TOON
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
}`,Sg=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,tt={alphahash_fragment:Qm,alphahash_pars_fragment:e0,alphamap_fragment:t0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:u0,bsdfs:h0,iridescence_fragment:f0,bumpmap_pars_fragment:d0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:g0,color_fragment:x0,color_pars_fragment:y0,color_pars_vertex:_0,color_vertex:M0,common:b0,cube_uv_reflection_fragment:w0,defaultnormal_vertex:E0,displacementmap_pars_vertex:S0,displacementmap_vertex:T0,emissivemap_fragment:A0,emissivemap_pars_fragment:R0,colorspace_fragment:C0,colorspace_pars_fragment:P0,envmap_fragment:L0,envmap_common_pars_fragment:I0,envmap_pars_fragment:D0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:X0,envmap_vertex:F0,fog_vertex:N0,fog_pars_vertex:z0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:k0,lightmap_fragment:H0,lightmap_pars_fragment:V0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:W0,lights_pars_begin:q0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:$0,lights_phong_pars_fragment:K0,lights_physical_fragment:J0,lights_physical_pars_fragment:j0,lights_fragment_begin:Q0,lights_fragment_maps:ev,lights_fragment_end:tv,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:sv,logdepthbuf_vertex:rv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:hv,morphcolor_vertex:fv,morphnormal_vertex:dv,morphtarget_pars_vertex:pv,morphtarget_vertex:mv,normal_fragment_begin:vv,normal_fragment_maps:gv,normal_pars_fragment:xv,normal_pars_vertex:yv,normal_vertex:_v,normalmap_pars_fragment:Mv,clearcoat_normal_fragment_begin:bv,clearcoat_normal_fragment_maps:wv,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Sv,opaque_fragment:Tv,packing:Av,premultiplied_alpha_fragment:Rv,project_vertex:Cv,dithering_fragment:Pv,dithering_pars_fragment:Lv,roughnessmap_fragment:Iv,roughnessmap_pars_fragment:Dv,shadowmap_pars_fragment:Uv,shadowmap_pars_vertex:Fv,shadowmap_vertex:Nv,shadowmask_pars_fragment:zv,skinbase_vertex:Ov,skinning_pars_vertex:Bv,skinning_vertex:kv,skinnormal_vertex:Hv,specularmap_fragment:Vv,specularmap_pars_fragment:Gv,tonemapping_fragment:Wv,tonemapping_pars_fragment:qv,transmission_fragment:Xv,transmission_pars_fragment:Yv,uv_pars_fragment:Zv,uv_pars_vertex:$v,uv_vertex:Kv,worldpos_vertex:Jv,background_vert:jv,background_frag:Qv,backgroundCube_vert:eg,backgroundCube_frag:tg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distanceRGBA_vert:og,distanceRGBA_frag:ag,equirect_vert:lg,equirect_frag:cg,linedashed_vert:ug,linedashed_frag:hg,meshbasic_vert:fg,meshbasic_frag:dg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:vg,meshmatcap_frag:gg,meshnormal_vert:xg,meshnormal_frag:yg,meshphong_vert:_g,meshphong_frag:Mg,meshphysical_vert:bg,meshphysical_frag:wg,meshtoon_vert:Eg,meshtoon_frag:Sg,points_vert:Tg,points_frag:Ag,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Pg,sprite_frag:Lg},Ie={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Qn={basic:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:an([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:an([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:an([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:an([Ie.points,Ie.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:an([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:an([Ie.common,Ie.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:an([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:an([Ie.sprite,Ie.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:an([Ie.common,Ie.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:an([Ie.lights,Ie.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Qn.physical={uniforms:an([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Fo={r:0,b:0,g:0};function Ig(n,e,t,i,s,r,a){let o=new Oe(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function g(m,d){let y=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?t:e).get(v)),v===null?x(o,l):v&&v.isColor&&(x(v,1),y=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ma)?(u===void 0&&(u=new He(new Vr(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:lr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=vt.getTransfer(v.colorSpace)!==bt,(h!==v||f!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new He(new kt(2,2),new $e({name:"BackgroundMaterial",uniforms:lr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=vt.getTransfer(v.colorSpace)!==bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,d){m.getRGB(Fo,Rf(n)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),l=d,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function Dg(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,u=!1;function h(F,G,X,te,Q){let ee=!1;if(a){let ae=x(te,X,G);c!==ae&&(c=ae,p(c.object)),ee=d(F,te,X,Q),ee&&y(F,te,X,Q)}else{let ae=G.wireframe===!0;(c.geometry!==te.id||c.program!==X.id||c.wireframe!==ae)&&(c.geometry=te.id,c.program=X.id,c.wireframe=ae,ee=!0)}Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(ee||u)&&(u=!1,L(F,G,X,te),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(F){return i.isWebGL2?n.bindVertexArray(F):r.bindVertexArrayOES(F)}function g(F){return i.isWebGL2?n.deleteVertexArray(F):r.deleteVertexArrayOES(F)}function x(F,G,X){let te=X.wireframe===!0,Q=o[F.id];Q===void 0&&(Q={},o[F.id]=Q);let ee=Q[G.id];ee===void 0&&(ee={},Q[G.id]=ee);let ae=ee[te];return ae===void 0&&(ae=m(f()),ee[te]=ae),ae}function m(F){let G=[],X=[],te=[];for(let Q=0;Q<s;Q++)G[Q]=0,X[Q]=0,te[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:X,attributeDivisors:te,object:F,attributes:{},index:null}}function d(F,G,X,te){let Q=c.attributes,ee=G.attributes,ae=0,le=X.getAttributes();for(let fe in le)if(le[fe].location>=0){let V=Q[fe],N=ee[fe];if(N===void 0&&(fe==="instanceMatrix"&&F.instanceMatrix&&(N=F.instanceMatrix),fe==="instanceColor"&&F.instanceColor&&(N=F.instanceColor)),V===void 0||V.attribute!==N||N&&V.data!==N.data)return!0;ae++}return c.attributesNum!==ae||c.index!==te}function y(F,G,X,te){let Q={},ee=G.attributes,ae=0,le=X.getAttributes();for(let fe in le)if(le[fe].location>=0){let V=ee[fe];V===void 0&&(fe==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),fe==="instanceColor"&&F.instanceColor&&(V=F.instanceColor));let N={};N.attribute=V,V&&V.data&&(N.data=V.data),Q[fe]=N,ae++}c.attributes=Q,c.attributesNum=ae,c.index=te}function v(){let F=c.newAttributes;for(let G=0,X=F.length;G<X;G++)F[G]=0}function _(F){S(F,0)}function S(F,G){let X=c.newAttributes,te=c.enabledAttributes,Q=c.attributeDivisors;X[F]=1,te[F]===0&&(n.enableVertexAttribArray(F),te[F]=1),Q[F]!==G&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](F,G),Q[F]=G)}function T(){let F=c.newAttributes,G=c.enabledAttributes;for(let X=0,te=G.length;X<te;X++)G[X]!==F[X]&&(n.disableVertexAttribArray(X),G[X]=0)}function R(F,G,X,te,Q,ee,ae){ae===!0?n.vertexAttribIPointer(F,G,X,Q,ee):n.vertexAttribPointer(F,G,X,te,Q,ee)}function L(F,G,X,te){if(i.isWebGL2===!1&&(F.isInstancedMesh||te.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let Q=te.attributes,ee=X.getAttributes(),ae=G.defaultAttributeValues;for(let le in ee){let fe=ee[le];if(fe.location>=0){let _e=Q[le];if(_e===void 0&&(le==="instanceMatrix"&&F.instanceMatrix&&(_e=F.instanceMatrix),le==="instanceColor"&&F.instanceColor&&(_e=F.instanceColor)),_e!==void 0){let V=_e.normalized,N=_e.itemSize,B=t.get(_e);if(B===void 0)continue;let k=B.buffer,K=B.type,Z=B.bytesPerElement,de=i.isWebGL2===!0&&(K===n.INT||K===n.UNSIGNED_INT||_e.gpuType===vf);if(_e.isInterleavedBufferAttribute){let ce=_e.data,b=ce.stride,W=_e.offset;if(ce.isInstancedInterleavedBuffer){for(let D=0;D<fe.locationSize;D++)S(fe.location+D,ce.meshPerAttribute);F.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let D=0;D<fe.locationSize;D++)_(fe.location+D);n.bindBuffer(n.ARRAY_BUFFER,k);for(let D=0;D<fe.locationSize;D++)R(fe.location+D,N/fe.locationSize,K,V,b*Z,(W+N/fe.locationSize*D)*Z,de)}else{if(_e.isInstancedBufferAttribute){for(let ce=0;ce<fe.locationSize;ce++)S(fe.location+ce,_e.meshPerAttribute);F.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ce=0;ce<fe.locationSize;ce++)_(fe.location+ce);n.bindBuffer(n.ARRAY_BUFFER,k);for(let ce=0;ce<fe.locationSize;ce++)R(fe.location+ce,N/fe.locationSize,K,V,N*Z,N/fe.locationSize*ce*Z,de)}}else if(ae!==void 0){let V=ae[le];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(fe.location,V);break;case 3:n.vertexAttrib3fv(fe.location,V);break;case 4:n.vertexAttrib4fv(fe.location,V);break;default:n.vertexAttrib1fv(fe.location,V)}}}}T()}function Y(){z();for(let F in o){let G=o[F];for(let X in G){let te=G[X];for(let Q in te)g(te[Q].object),delete te[Q];delete G[X]}delete o[F]}}function M(F){if(o[F.id]===void 0)return;let G=o[F.id];for(let X in G){let te=G[X];for(let Q in te)g(te[Q].object),delete te[Q];delete G[X]}delete o[F.id]}function A(F){for(let G in o){let X=o[G];if(X[F.id]===void 0)continue;let te=X[F.id];for(let Q in te)g(te[Q].object),delete te[Q];delete X[F.id]}}function z(){$(),u=!0,c!==l&&(c=l,p(c.object))}function $(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:z,resetDefaultState:$,dispose:Y,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:_,disableUnusedAttributes:T}}function Ug(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,h){n.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,f){if(f===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,u,h,f),t.update(h,r,f)}function c(u,h,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{p.multiDrawArraysWEBGL(r,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Fg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,_=a||e.has("OES_texture_float"),S=v&&_,T=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:S,maxSamples:T}}function Ng(n){let e=this,t=null,i=0,s=!1,r=!1,a=new yi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,v=y*4,_=d.clippingState||null;l.value=_,_=u(g,f,v,p);for(let S=0;S!==v;++S)_[S]=t[S];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=p;v!==x;++v,_+=4)a.copy(h[v]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function zg(n){let e=new WeakMap;function t(a,o){return o===zl?a.mapping=ir:o===Ol&&(a.mapping=sr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===zl||o===Ol)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Wl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Gr=class extends ni{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ks=4,Lh=[.125,.215,.35,.446,.526,.582],cs=20,Rl=new Gr,Ih=new Oe,Cl=null,Pl=0,Ll=0,ls=(1+Math.sqrt(5))/2,Xs=1/ls,Dh=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,ls,Xs),new P(0,ls,-Xs),new P(Xs,0,ls),new P(-Xs,0,ls),new P(ls,Xs,0),new P(-ls,Xs,0)],la=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cl,Pl,Ll),e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:cn,format:On,colorSpace:Hn,depthBuffer:!1},s=Uh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,Rl)}_sceneToCubeUV(e,t,i,s){let o=new Lt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ih),u.toneMapping=ei,u.autoClear=!1;let p=new ar({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new He(new Vr,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Ih),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let v=this._cubeSize;No(s,y*v,d>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ir||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;No(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Rl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Dh[(s-1)%Dh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new He(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*cs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):cs;m>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);let d=[],y=0;for(let R=0;R<cs;++R){let L=R/x,Y=Math.exp(-L*L/2);d.push(Y),R===0?y+=Y:R<m&&(y+=2*Y)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[s],S=3*_*(s>v-Ks?s-v+Ks:0),T=4*(this._cubeSize-_);No(t,S,T,3*_,2*_),l.setRenderTarget(t),l.render(h,Rl)}};function Og(n){let e=[],t=[],i=[],s=n,r=n-Ks+1+Lh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Ks?l=Lh[a-n+Ks-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,L=T>2?0:-1,Y=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(Y,x*g*T),v.set(f,m*g*T);let M=[T,T,T,T,T,T];_.set(M,d*g*T)}let S=new je;S.setAttribute("position",new jt(y,x)),S.setAttribute("uv",new jt(v,m)),S.setAttribute("faceIndex",new jt(_,d)),e.push(S),s>Ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Uh(n,e,t){let i=new Ct(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function No(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Bg(n,e,t){let i=new Float32Array(cs),s=new P(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Fh(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Nh(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Ic(){return`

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
	`}function kg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===zl||l===Ol,u=l===ir||l===sr;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new la(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new la(n));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Hg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Vg(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,_=y.length;v<_;v+=3){let S=y[v+0],T=y[v+1],R=y[v+2];f.push(S,T,T,R,R,S)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let S=v+0,T=v+1,R=v+2;f.push(S,T,T,R,R,S)}}else return;let m=new(Tf(f)?ra:sa)(f,1);m.version=x;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Gg(n,e,t,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function u(p,g){n.drawElements(r,g,o,p*l),t.update(g,r,1)}function h(p,g,x){if(x===0)return;let m,d;if(s)m=n,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,o,p*l,x),t.update(g,r,x)}function f(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let d=0;for(let y=0;y<x;y++)d+=g[y];t.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function Wg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qg(n,e){return n[0]-e[0]}function Xg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Yg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Je,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(u);if(x===void 0||x.count!==g){let F=function(){z.dispose(),r.delete(u),u.removeEventListener("dispose",F)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,_=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],L=0;y===!0&&(L=1),v===!0&&(L=2),_===!0&&(L=3);let Y=u.attributes.position.count*L,M=1;Y>e.maxTextureSize&&(M=Math.ceil(Y/e.maxTextureSize),Y=e.maxTextureSize);let A=new Float32Array(Y*M*4*g),z=new ia(A,Y,M,g);z.type=Mi,z.needsUpdate=!0;let $=L*4;for(let G=0;G<g;G++){let X=S[G],te=T[G],Q=R[G],ee=Y*M*4*G;for(let ae=0;ae<X.count;ae++){let le=ae*$;y===!0&&(a.fromBufferAttribute(X,ae),A[ee+le+0]=a.x,A[ee+le+1]=a.y,A[ee+le+2]=a.z,A[ee+le+3]=0),v===!0&&(a.fromBufferAttribute(te,ae),A[ee+le+4]=a.x,A[ee+le+5]=a.y,A[ee+le+6]=a.z,A[ee+le+7]=0),_===!0&&(a.fromBufferAttribute(Q,ae),A[ee+le+8]=a.x,A[ee+le+9]=a.y,A[ee+le+10]=a.z,A[ee+le+11]=Q.itemSize===4?a.w:1)}}x={count:g,texture:z,size:new Me(Y,M)},r.set(u,x),u.addEventListener("dispose",F)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let d=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",d),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,g=i[u.id];if(g===void 0||g.length!==p){g=[];for(let v=0;v<p;v++)g[v]=[v,0];i[u.id]=g}for(let v=0;v<p;v++){let _=g[v];_[0]=v,_[1]=f[v]}g.sort(Xg);for(let v=0;v<8;v++)v<p&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(qg);let x=u.morphAttributes.position,m=u.morphAttributes.normal,d=0;for(let v=0;v<8;v++){let _=o[v],S=_[0],T=_[1];S!==Number.MAX_SAFE_INTEGER&&T?(x&&u.getAttribute("morphTarget"+v)!==x[S]&&u.setAttribute("morphTarget"+v,x[S]),m&&u.getAttribute("morphNormal"+v)!==m[S]&&u.setAttribute("morphNormal"+v,m[S]),s[v]=T,d+=T):(x&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),s[v]=0)}let y=u.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",y),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Zg(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ca=class extends Bt{constructor(e,t,i,s,r,a,o,l,c,u){if(u=u!==void 0?u:hs,u!==hs&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===hs&&(i=Vi),i===void 0&&u===rr&&(i=us),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pf=new Bt,Lf=new ca(1,1);Lf.compareFunction=Ef;var If=new ia,Df=new Vl,Uf=new oa,zh=[],Oh=[],Bh=new Float32Array(16),kh=new Float32Array(9),Hh=new Float32Array(4);function pr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wa(n,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $g(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Kg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function Jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Qg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Hh.set(i),n.uniformMatrix2fv(this.addr,!1,Hh),Vt(t,i)}}function e1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;kh.set(i),n.uniformMatrix3fv(this.addr,!1,kh),Vt(t,i)}}function t1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Bh.set(i),n.uniformMatrix4fv(this.addr,!1,Bh),Vt(t,i)}}function n1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function r1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function o1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function a1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function c1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function u1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Lf:Pf;t.setTexture2D(e||r,s)}function h1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Df,s)}function f1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Uf,s)}function d1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||If,s)}function p1(n){switch(n){case 5126:return $g;case 35664:return Kg;case 35665:return Jg;case 35666:return jg;case 35674:return Qg;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}function m1(n,e){n.uniform1fv(this.addr,e)}function v1(n,e){let t=pr(e,this.size,2);n.uniform2fv(this.addr,t)}function g1(n,e){let t=pr(e,this.size,3);n.uniform3fv(this.addr,t)}function x1(n,e){let t=pr(e,this.size,4);n.uniform4fv(this.addr,t)}function y1(n,e){let t=pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _1(n,e){let t=pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function M1(n,e){let t=pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b1(n,e){n.uniform1iv(this.addr,e)}function w1(n,e){n.uniform2iv(this.addr,e)}function E1(n,e){n.uniform3iv(this.addr,e)}function S1(n,e){n.uniform4iv(this.addr,e)}function T1(n,e){n.uniform1uiv(this.addr,e)}function A1(n,e){n.uniform2uiv(this.addr,e)}function R1(n,e){n.uniform3uiv(this.addr,e)}function C1(n,e){n.uniform4uiv(this.addr,e)}function P1(n,e,t){let i=this.cache,s=e.length,r=wa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Pf,r[a])}function L1(n,e,t){let i=this.cache,s=e.length,r=wa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Df,r[a])}function I1(n,e,t){let i=this.cache,s=e.length,r=wa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Uf,r[a])}function D1(n,e,t){let i=this.cache,s=e.length,r=wa(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||If,r[a])}function U1(n){switch(n){case 5126:return m1;case 35664:return v1;case 35665:return g1;case 35666:return x1;case 35674:return y1;case 35675:return _1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return w1;case 35668:case 35672:return E1;case 35669:case 35673:return S1;case 5125:return T1;case 36294:return A1;case 36295:return R1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return D1}}var ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p1(t.type)}},Xl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U1(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Il=/(\w+)(\])?(\[|\.)?/g;function Vh(n,e){n.seq.push(e),n.map[e.id]=e}function F1(n,e,t){let i=n.name,s=i.length;for(Il.lastIndex=0;;){let r=Il.exec(i),a=Il.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vh(t,c===void 0?new ql(o,n,e):new Xl(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Yl(o),Vh(t,h)),t=h}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);F1(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Gh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var N1=37297,z1=0;function O1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function B1(n){let e=vt.getPrimaries(vt.workingColorSpace),t=vt.getPrimaries(n),i;switch(e===t?i="":e===Jo&&t===Ko?i="LinearDisplayP3ToLinearSRGB":e===Ko&&t===Jo&&(i="LinearSRGBToLinearDisplayP3"),n){case Hn:case ba:return[i,"LinearTransferOETF"];case zt:case Cc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Wh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+O1(n.getShaderSource(e),a)}else return s}function k1(n,e){let t=B1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function H1(n,e){let t;switch(e){case Xp:t="Linear";break;case Yp:t="Reinhard";break;case Zp:t="OptimizedCineon";break;case $p:t="ACESFilmic";break;case Jp:t="AgX";break;case Kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function V1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Js).join(`
`)}function G1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function W1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function q1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Js(n){return n!==""}function qh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(n){return n.replace(X1,Z1)}var Y1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Z1(n,e){let t=tt[e];if(t===void 0){let i=Y1.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zl(t)}var $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(n){return n.replace($1,K1)}function K1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(e+=`precision ${n.precision} sampler3D;
		precision ${n.precision} sampler2DArray;
		precision ${n.precision} sampler2DShadow;
		precision ${n.precision} samplerCubeShadow;
		precision ${n.precision} sampler2DArrayShadow;
		precision ${n.precision} isampler2D;
		precision ${n.precision} isampler3D;
		precision ${n.precision} isamplerCube;
		precision ${n.precision} isampler2DArray;
		precision ${n.precision} usampler2D;
		precision ${n.precision} usampler3D;
		precision ${n.precision} usamplerCube;
		precision ${n.precision} usampler2DArray;
		`),n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function J1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===df?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function j1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===sr&&(e="ENVMAP_MODE_REFRACTION"),e}function ex(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pf:e="ENVMAP_BLENDING_MULTIPLY";break;case Wp:e="ENVMAP_BLENDING_MIX";break;case qp:e="ENVMAP_BLENDING_ADD";break}return e}function tx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=J1(t),c=j1(t),u=Q1(t),h=ex(t),f=tx(t),p=t.isWebGL2?"":V1(t),g=G1(t),x=W1(r),m=s.createProgram(),d,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Js).join(`
`),d.length>0&&(d+=`
`),y=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Js).join(`
`),y.length>0&&(y+=`
`)):(d=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),y=[p,Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?tt.tonemapping_pars_fragment:"",t.toneMapping!==ei?H1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,k1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),a=Zl(a),a=qh(a,t),a=Xh(a,t),o=Zl(o),o=qh(o,t),o=Xh(o,t),a=Yh(a),o=Yh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=v+d+a,S=v+y+o,T=Gh(s,s.VERTEX_SHADER,_),R=Gh(s,s.FRAGMENT_SHADER,S);s.attachShader(m,T),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(z){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(m).trim(),F=s.getShaderInfoLog(T).trim(),G=s.getShaderInfoLog(R).trim(),X=!0,te=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,R);else{let Q=Wh(s,T,"vertex"),ee=Wh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+$+`
`+Q+`
`+ee)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(F===""||G==="")&&(te=!1);te&&(z.diagnostics={runnable:X,programLog:$,vertexShader:{log:F,prefix:d},fragmentShader:{log:G,prefix:y}})}s.deleteShader(T),s.deleteShader(R),Y=new nr(s,m),M=q1(s,m)}let Y;this.getUniforms=function(){return Y===void 0&&L(this),Y};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,N1)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=R,this}var ix=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kl(e),t.set(e,i)),i}},Kl=class{constructor(e){this.id=ix++,this.code=e,this.usedTimes=0}};function sx(n,e,t,i,s,r,a){let o=new Hr,l=new $l,c=new Set,u=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function d(M,A,z,$,F){let G=$.fog,X=F.geometry,te=M.isMeshStandardMaterial?$.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||te),ee=Q&&Q.mapping===Ma?Q.image.height:null,ae=x[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=le!==void 0?le.length:0,_e=0;X.morphAttributes.position!==void 0&&(_e=1),X.morphAttributes.normal!==void 0&&(_e=2),X.morphAttributes.color!==void 0&&(_e=3);let V,N,B,k;if(ae){let dt=Qn[ae];V=dt.vertexShader,N=dt.fragmentShader}else V=M.vertexShader,N=M.fragmentShader,l.update(M),B=l.getVertexShaderID(M),k=l.getFragmentShaderID(M);let K=n.getRenderTarget(),Z=F.isInstancedMesh===!0,de=F.isBatchedMesh===!0,ce=!!M.map,b=!!M.matcap,W=!!Q,D=!!M.aoMap,U=!!M.lightMap,C=!!M.bumpMap,q=!!M.normalMap,j=!!M.displacementMap,w=!!M.emissiveMap,E=!!M.metalnessMap,H=!!M.roughnessMap,ne=M.anisotropy>0,ie=M.clearcoat>0,re=M.iridescence>0,we=M.sheen>0,ye=M.transmission>0,Ce=ne&&!!M.anisotropyMap,De=ie&&!!M.clearcoatMap,Pe=ie&&!!M.clearcoatNormalMap,J=ie&&!!M.clearcoatRoughnessMap,me=re&&!!M.iridescenceMap,Re=re&&!!M.iridescenceThicknessMap,oe=we&&!!M.sheenColorMap,ve=we&&!!M.sheenRoughnessMap,xe=!!M.specularMap,Fe=!!M.specularColorMap,Le=!!M.specularIntensityMap,Ue=ye&&!!M.transmissionMap,Be=ye&&!!M.thicknessMap,Ve=!!M.gradientMap,O=!!M.alphaMap,Te=M.alphaTest>0,Ae=!!M.alphaHash,ke=!!M.extensions,Ne=ei;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let rt={isWebGL2:h,shaderID:ae,shaderType:M.type,shaderName:M.name,vertexShader:V,fragmentShader:N,defines:M.defines,customVertexShaderID:B,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:de,instancing:Z,instancingColor:Z&&F.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Hn,alphaToCoverage:!!M.alphaToCoverage,map:ce,matcap:b,envMap:W,envMapMode:W&&Q.mapping,envMapCubeUVHeight:ee,aoMap:D,lightMap:U,bumpMap:C,normalMap:q,displacementMap:p&&j,emissiveMap:w,normalMapObjectSpace:q&&M.normalMapType===cm,normalMapTangentSpace:q&&M.normalMapType===lm,metalnessMap:E,roughnessMap:H,anisotropy:ne,anisotropyMap:Ce,clearcoat:ie,clearcoatMap:De,clearcoatNormalMap:Pe,clearcoatRoughnessMap:J,iridescence:re,iridescenceMap:me,iridescenceThicknessMap:Re,sheen:we,sheenColorMap:oe,sheenRoughnessMap:ve,specularMap:xe,specularColorMap:Fe,specularIntensityMap:Le,transmission:ye,transmissionMap:Ue,thicknessMap:Be,gradientMap:Ve,opaque:M.transparent===!1&&M.blending===Qs&&M.alphaToCoverage===!1,alphaMap:O,alphaTest:Te,alphaHash:Ae,combine:M.combine,mapUv:ce&&m(M.map.channel),aoMapUv:D&&m(M.aoMap.channel),lightMapUv:U&&m(M.lightMap.channel),bumpMapUv:C&&m(M.bumpMap.channel),normalMapUv:q&&m(M.normalMap.channel),displacementMapUv:j&&m(M.displacementMap.channel),emissiveMapUv:w&&m(M.emissiveMap.channel),metalnessMapUv:E&&m(M.metalnessMap.channel),roughnessMapUv:H&&m(M.roughnessMap.channel),anisotropyMapUv:Ce&&m(M.anisotropyMap.channel),clearcoatMapUv:De&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:ve&&m(M.sheenRoughnessMap.channel),specularMapUv:xe&&m(M.specularMap.channel),specularColorMapUv:Fe&&m(M.specularColorMap.channel),specularIntensityMapUv:Le&&m(M.specularIntensityMap.channel),transmissionMapUv:Ue&&m(M.transmissionMap.channel),thicknessMapUv:Be&&m(M.thicknessMap.channel),alphaMapUv:O&&m(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(q||ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(ce||O),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:_e,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ce&&M.map.isVideoTexture===!0&&vt.getTransfer(M.map.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===it,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ke&&M.extensions.derivatives===!0,extensionFragDepth:ke&&M.extensions.fragDepth===!0,extensionDrawBuffers:ke&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ke&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ke&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function y(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let z in M.defines)A.push(z),A.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(v(A,M),_(A,M),A.push(n.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function v(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function _(M,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),M.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.alphaToCoverage&&o.enable(20),M.push(o.mask)}function S(M){let A=x[M.type],z;if(A){let $=Qn[A];z=Ym.clone($.uniforms)}else z=M.uniforms;return z}function T(M,A){let z;for(let $=0,F=u.length;$<F;$++){let G=u[$];if(G.cacheKey===A){z=G,++z.usedTimes;break}}return z===void 0&&(z=new nx(n,A,M,r),u.push(z)),z}function R(M){if(--M.usedTimes===0){let A=u.indexOf(M);u[A]=u[u.length-1],u.pop(),M.destroy()}}function L(M){l.remove(M)}function Y(){l.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:S,acquireProgram:T,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:Y}}function rx(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function ox(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $h(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,p,g,x,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function o(h,f,p,g,x,m){let d=a(h,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(h,f,p,g,x,m){let d=a(h,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||ox),i.length>1&&i.sort(f||$h),s.length>1&&s.sort(f||$h)}function u(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function ax(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Kh,n.set(i,[a])):s>=r.length?(a=new Kh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function lx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Oe};break;case"SpotLight":t={position:new P,direction:new P,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function cx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ux=0;function hx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fx(n,e){let t=new lx,i=cx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new P);let r=new P,a=new ut,o=new ut;function l(u,h){let f=0,p=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let x=0,m=0,d=0,y=0,v=0,_=0,S=0,T=0,R=0,L=0,Y=0;u.sort(hx);let M=h===!0?Math.PI:1;for(let z=0,$=u.length;z<$;z++){let F=u[z],G=F.color,X=F.intensity,te=F.distance,Q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)f+=G.r*X*M,p+=G.g*X*M,g+=G.b*X*M;else if(F.isLightProbe){for(let ee=0;ee<9;ee++)s.probe[ee].addScaledVector(F.sh.coefficients[ee],X);Y++}else if(F.isDirectionalLight){let ee=t.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity*M),F.castShadow){let ae=F.shadow,le=i.get(F);le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,s.directionalShadow[x]=le,s.directionalShadowMap[x]=Q,s.directionalShadowMatrix[x]=F.shadow.matrix,_++}s.directional[x]=ee,x++}else if(F.isSpotLight){let ee=t.get(F);ee.position.setFromMatrixPosition(F.matrixWorld),ee.color.copy(G).multiplyScalar(X*M),ee.distance=te,ee.coneCos=Math.cos(F.angle),ee.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ee.decay=F.decay,s.spot[d]=ee;let ae=F.shadow;if(F.map&&(s.spotLightMap[R]=F.map,R++,ae.updateMatrices(F),F.castShadow&&L++),s.spotLightMatrix[d]=ae.matrix,F.castShadow){let le=i.get(F);le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,s.spotShadow[d]=le,s.spotShadowMap[d]=Q,T++}d++}else if(F.isRectAreaLight){let ee=t.get(F);ee.color.copy(G).multiplyScalar(X),ee.halfWidth.set(F.width*.5,0,0),ee.halfHeight.set(0,F.height*.5,0),s.rectArea[y]=ee,y++}else if(F.isPointLight){let ee=t.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity*M),ee.distance=F.distance,ee.decay=F.decay,F.castShadow){let ae=F.shadow,le=i.get(F);le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,le.shadowCameraNear=ae.camera.near,le.shadowCameraFar=ae.camera.far,s.pointShadow[m]=le,s.pointShadowMap[m]=Q,s.pointShadowMatrix[m]=F.shadow.matrix,S++}s.point[m]=ee,m++}else if(F.isHemisphereLight){let ee=t.get(F);ee.skyColor.copy(F.color).multiplyScalar(X*M),ee.groundColor.copy(F.groundColor).multiplyScalar(X*M),s.hemi[v]=ee,v++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;let A=s.hash;(A.directionalLength!==x||A.pointLength!==m||A.spotLength!==d||A.rectAreaLength!==y||A.hemiLength!==v||A.numDirectionalShadows!==_||A.numPointShadows!==S||A.numSpotShadows!==T||A.numSpotMaps!==R||A.numLightProbes!==Y)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=y,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=T+R-L,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=Y,A.directionalLength=x,A.pointLength=m,A.spotLength=d,A.rectAreaLength=y,A.hemiLength=v,A.numDirectionalShadows=_,A.numPointShadows=S,A.numSpotShadows=T,A.numSpotMaps=R,A.numLightProbes=Y,s.version=ux++)}function c(u,h){let f=0,p=0,g=0,x=0,m=0,d=h.matrixWorldInverse;for(let y=0,v=u.length;y<v;y++){let _=u[y];if(_.isDirectionalLight){let S=s.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),f++}else if(_.isSpotLight){let S=s.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),g++}else if(_.isRectAreaLight){let S=s.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),o.identity(),a.copy(_.matrixWorld),a.premultiply(d),o.extractRotation(a),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let S=s.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let S=s.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:s}}function Jh(n,e){let t=new fx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(h){i.push(h)}function o(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dx(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Jh(n,e),t.set(r,[l])):a>=o.length?(l=new Jh(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Jl=class extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`;function vx(n,e,t){let i=new aa,s=new Me,r=new Me,a=new Je,o=new Jl({depthPacking:am}),l=new jl,c={},u=t.maxTextureSize,h={[qi]:sn,[sn]:qi,[it]:it},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:px,fragmentShader:mx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let d=this.type;this.render=function(T,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let Y=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Bn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let $=d!==xi&&this.type===xi,F=d===xi&&this.type!==xi;for(let G=0,X=T.length;G<X;G++){let te=T[G],Q=te.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ee=Q.getFrameExtents();if(s.multiply(ee),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,Q.mapSize.y=r.y)),Q.map===null||$===!0||F===!0){let le=this.type!==xi?{minFilter:Jt,magFilter:Jt}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ct(s.x,s.y,le),Q.map.texture.name=te.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let ae=Q.getViewportCount();for(let le=0;le<ae;le++){let fe=Q.getViewport(le);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),z.viewport(a),Q.updateMatrices(te,le),i=Q.getFrustum(),_(R,L,Q.camera,te,this.type)}Q.isPointLightShadow!==!0&&this.type===xi&&y(Q,L),Q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(Y,M,A)};function y(T,R){let L=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ct(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,L,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,L,p,x,null)}function v(T,R,L,Y){let M=null,A=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)M=A;else if(M=L.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=M.uuid,$=R.uuid,F=c[z];F===void 0&&(F={},c[z]=F);let G=F[$];G===void 0&&(G=M.clone(),F[$]=G,R.addEventListener("dispose",S)),M=G}if(M.visible=R.visible,M.wireframe=R.wireframe,Y===xi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=L}return M}function _(T,R,L,Y,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===xi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let $=e.update(T),F=T.material;if(Array.isArray(F)){let G=$.groups;for(let X=0,te=G.length;X<te;X++){let Q=G[X],ee=F[Q.materialIndex];if(ee&&ee.visible){let ae=v(T,ee,Y,M);T.onBeforeShadow(n,T,R,L,$,ae,Q),n.renderBufferDirect(L,null,$,ae,T,Q),T.onAfterShadow(n,T,R,L,$,ae,Q)}}}else if(F.visible){let G=v(T,F,Y,M);T.onBeforeShadow(n,T,R,L,$,G,null),n.renderBufferDirect(L,null,$,G,T,null),T.onAfterShadow(n,T,R,L,$,G,null)}}let z=T.children;for(let $=0,F=z.length;$<F;$++)_(z[$],R,L,Y,M)}function S(T){T.target.removeEventListener("dispose",S);for(let L in c){let Y=c[L],M=T.target.uuid;M in Y&&(Y[M].dispose(),delete Y[M])}}}function gx(n,e,t){let i=t.isWebGL2;function s(){let O=!1,Te=new Je,Ae=null,ke=new Je(0,0,0,0);return{setMask:function(Ne){Ae!==Ne&&!O&&(n.colorMask(Ne,Ne,Ne,Ne),Ae=Ne)},setLocked:function(Ne){O=Ne},setClear:function(Ne,rt,dt,Dt,Tn){Tn===!0&&(Ne*=Dt,rt*=Dt,dt*=Dt),Te.set(Ne,rt,dt,Dt),ke.equals(Te)===!1&&(n.clearColor(Ne,rt,dt,Dt),ke.copy(Te))},reset:function(){O=!1,Ae=null,ke.set(-1,0,0,0)}}}function r(){let O=!1,Te=null,Ae=null,ke=null;return{setTest:function(Ne){Ne?Z(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(Ne){Te!==Ne&&!O&&(n.depthMask(Ne),Te=Ne)},setFunc:function(Ne){if(Ae!==Ne){switch(Ne){case zp:n.depthFunc(n.NEVER);break;case Op:n.depthFunc(n.ALWAYS);break;case Bp:n.depthFunc(n.LESS);break;case Xo:n.depthFunc(n.LEQUAL);break;case kp:n.depthFunc(n.EQUAL);break;case Hp:n.depthFunc(n.GEQUAL);break;case Vp:n.depthFunc(n.GREATER);break;case Gp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Ne}},setLocked:function(Ne){O=Ne},setClear:function(Ne){ke!==Ne&&(n.clearDepth(Ne),ke=Ne)},reset:function(){O=!1,Te=null,Ae=null,ke=null}}}function a(){let O=!1,Te=null,Ae=null,ke=null,Ne=null,rt=null,dt=null,Dt=null,Tn=null;return{setTest:function(yt){O||(yt?Z(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(yt){Te!==yt&&!O&&(n.stencilMask(yt),Te=yt)},setFunc:function(yt,rn,jn){(Ae!==yt||ke!==rn||Ne!==jn)&&(n.stencilFunc(yt,rn,jn),Ae=yt,ke=rn,Ne=jn)},setOp:function(yt,rn,jn){(rt!==yt||dt!==rn||Dt!==jn)&&(n.stencilOp(yt,rn,jn),rt=yt,dt=rn,Dt=jn)},setLocked:function(yt){O=yt},setClear:function(yt){Tn!==yt&&(n.clearStencil(yt),Tn=yt)},reset:function(){O=!1,Te=null,Ae=null,ke=null,Ne=null,rt=null,dt=null,Dt=null,Tn=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,h=new WeakMap,f={},p={},g=new WeakMap,x=[],m=null,d=!1,y=null,v=null,_=null,S=null,T=null,R=null,L=null,Y=new Oe(0,0,0),M=0,A=!1,z=null,$=null,F=null,G=null,X=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ee=0,ae=n.getParameter(n.VERSION);ae.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(ae)[1]),Q=ee>=1):ae.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),Q=ee>=2);let le=null,fe={},_e=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),N=new Je().fromArray(_e),B=new Je().fromArray(V);function k(O,Te,Ae,ke){let Ne=new Uint8Array(4),rt=n.createTexture();n.bindTexture(O,rt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<Ae;dt++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(Te,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(Te+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return rt}let K={};K[n.TEXTURE_2D]=k(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=k(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(K[n.TEXTURE_2D_ARRAY]=k(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=k(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Z(n.DEPTH_TEST),l.setFunc(Xo),j(!1),w(Pu),Z(n.CULL_FACE),C(Bn);function Z(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function de(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function ce(O,Te){return p[O]!==Te?(n.bindFramebuffer(O,Te),p[O]=Te,i&&(O===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Te),O===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Te)),!0):!1}function b(O,Te){let Ae=x,ke=!1;if(O)if(Ae=g.get(Te),Ae===void 0&&(Ae=[],g.set(Te,Ae)),O.isWebGLMultipleRenderTargets){let Ne=O.texture;if(Ae.length!==Ne.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,dt=Ne.length;rt<dt;rt++)Ae[rt]=n.COLOR_ATTACHMENT0+rt;Ae.length=Ne.length,ke=!0}}else Ae[0]!==n.COLOR_ATTACHMENT0&&(Ae[0]=n.COLOR_ATTACHMENT0,ke=!0);else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,ke=!0);ke&&(t.isWebGL2?n.drawBuffers(Ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ae))}function W(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let D={[_i]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ap]:n.FUNC_REVERSE_SUBTRACT};if(i)D[Du]=n.MIN,D[qo]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(D[Du]=O.MIN_EXT,D[qo]=O.MAX_EXT)}let U={[xs]:n.ZERO,[wt]:n.ONE,[Rp]:n.SRC_COLOR,[ds]:n.SRC_ALPHA,[Up]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Pp]:n.DST_ALPHA,[Cp]:n.ONE_MINUS_SRC_COLOR,[kn]:n.ONE_MINUS_SRC_ALPHA,[Dp]:n.ONE_MINUS_DST_COLOR,[Lp]:n.ONE_MINUS_DST_ALPHA,[Fp]:n.CONSTANT_COLOR,[Np]:n.ONE_MINUS_CONSTANT_COLOR,[Tc]:n.CONSTANT_ALPHA,[Ac]:n.ONE_MINUS_CONSTANT_ALPHA};function C(O,Te,Ae,ke,Ne,rt,dt,Dt,Tn,yt){if(O===Bn){d===!0&&(de(n.BLEND),d=!1);return}if(d===!1&&(Z(n.BLEND),d=!0),O!==Zt){if(O!==y||yt!==A){if((v!==_i||T!==_i)&&(n.blendEquation(n.FUNC_ADD),v=_i,T=_i),yt)switch(O){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ln:n.blendFunc(n.ONE,n.ONE);break;case Lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ln:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,S=null,R=null,L=null,Y.set(0,0,0),M=0,y=O,A=yt}return}Ne=Ne||Te,rt=rt||Ae,dt=dt||ke,(Te!==v||Ne!==T)&&(n.blendEquationSeparate(D[Te],D[Ne]),v=Te,T=Ne),(Ae!==_||ke!==S||rt!==R||dt!==L)&&(n.blendFuncSeparate(U[Ae],U[ke],U[rt],U[dt]),_=Ae,S=ke,R=rt,L=dt),(Dt.equals(Y)===!1||Tn!==M)&&(n.blendColor(Dt.r,Dt.g,Dt.b,Tn),Y.copy(Dt),M=Tn),y=O,A=!1}function q(O,Te){O.side===it?de(n.CULL_FACE):Z(n.CULL_FACE);let Ae=O.side===sn;Te&&(Ae=!Ae),j(Ae),O.blending===Qs&&O.transparent===!1?C(Bn):C(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),o.setMask(O.colorWrite);let ke=O.stencilWrite;c.setTest(ke),ke&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),H(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(O){z!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),z=O)}function w(O){O!==wp?(Z(n.CULL_FACE),O!==$&&(O===Pu?n.cullFace(n.BACK):O===Ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),$=O}function E(O){O!==F&&(Q&&n.lineWidth(O),F=O)}function H(O,Te,Ae){O?(Z(n.POLYGON_OFFSET_FILL),(G!==Te||X!==Ae)&&(n.polygonOffset(Te,Ae),G=Te,X=Ae)):de(n.POLYGON_OFFSET_FILL)}function ne(O){O?Z(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function ie(O){O===void 0&&(O=n.TEXTURE0+te-1),le!==O&&(n.activeTexture(O),le=O)}function re(O,Te,Ae){Ae===void 0&&(le===null?Ae=n.TEXTURE0+te-1:Ae=le);let ke=fe[Ae];ke===void 0&&(ke={type:void 0,texture:void 0},fe[Ae]=ke),(ke.type!==O||ke.texture!==Te)&&(le!==Ae&&(n.activeTexture(Ae),le=Ae),n.bindTexture(O,Te||K[O]),ke.type=O,ke.texture=Te)}function we(){let O=fe[le];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ye(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(O){N.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),N.copy(O))}function Le(O){B.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),B.copy(O))}function Ue(O,Te){let Ae=h.get(Te);Ae===void 0&&(Ae=new WeakMap,h.set(Te,Ae));let ke=Ae.get(O);ke===void 0&&(ke=n.getUniformBlockIndex(Te,O.name),Ae.set(O,ke))}function Be(O,Te){let ke=h.get(Te).get(O);u.get(Te)!==ke&&(n.uniformBlockBinding(Te,ke,O.__bindingPointIndex),u.set(Te,ke))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},le=null,fe={},p={},g=new WeakMap,x=[],m=null,d=!1,y=null,v=null,_=null,S=null,T=null,R=null,L=null,Y=new Oe(0,0,0),M=0,A=!1,z=null,$=null,F=null,G=null,X=null,N.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Z,disable:de,bindFramebuffer:ce,drawBuffers:b,useProgram:W,setBlending:C,setMaterial:q,setFlipSided:j,setCullFace:w,setLineWidth:E,setPolygonOffset:H,setScissorTest:ne,activeTexture:ie,bindTexture:re,unbindTexture:we,compressedTexImage2D:ye,compressedTexImage3D:Ce,texImage2D:ve,texImage3D:xe,updateUBOMapping:Ue,uniformBlockBinding:Be,texStorage2D:Re,texStorage3D:oe,texSubImage2D:De,texSubImage3D:Pe,compressedTexSubImage2D:J,compressedTexSubImage3D:me,scissor:Fe,viewport:Le,reset:Ve}}function xx(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,E){return p?new OffscreenCanvas(w,E):ea("canvas")}function x(w,E,H,ne){let ie=1;if((w.width>ne||w.height>ne)&&(ie=ne/Math.max(w.width,w.height)),ie<1||E===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let re=E?Qo:Math.floor,we=re(ie*w.width),ye=re(ie*w.height);h===void 0&&(h=g(we,ye));let Ce=H?g(we,ye):h;return Ce.width=we,Ce.height=ye,Ce.getContext("2d").drawImage(w,0,0,we,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+we+"x"+ye+")."),Ce}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return kl(w.width)&&kl(w.height)}function d(w){return o?!1:w.wrapS!==zn||w.wrapT!==zn||w.minFilter!==Jt&&w.minFilter!==Rt}function y(w,E){return w.generateMipmaps&&E&&w.minFilter!==Jt&&w.minFilter!==Rt}function v(w){n.generateMipmap(w)}function _(w,E,H,ne,ie=!1){if(o===!1)return E;if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let re=E;if(E===n.RED&&(H===n.FLOAT&&(re=n.R32F),H===n.HALF_FLOAT&&(re=n.R16F),H===n.UNSIGNED_BYTE&&(re=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(re=n.R8UI),H===n.UNSIGNED_SHORT&&(re=n.R16UI),H===n.UNSIGNED_INT&&(re=n.R32UI),H===n.BYTE&&(re=n.R8I),H===n.SHORT&&(re=n.R16I),H===n.INT&&(re=n.R32I)),E===n.RG&&(H===n.FLOAT&&(re=n.RG32F),H===n.HALF_FLOAT&&(re=n.RG16F),H===n.UNSIGNED_BYTE&&(re=n.RG8)),E===n.RGBA){let we=ie?$o:vt.getTransfer(ne);H===n.FLOAT&&(re=n.RGBA32F),H===n.HALF_FLOAT&&(re=n.RGBA16F),H===n.UNSIGNED_BYTE&&(re=we===bt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function S(w,E,H){return y(w,H)===!0||w.isFramebufferTexture&&w.minFilter!==Jt&&w.minFilter!==Rt?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function T(w){return w===Jt||w===Uu||w===Tr?n.NEAREST:n.LINEAR}function R(w){let E=w.target;E.removeEventListener("dispose",R),Y(E),E.isVideoTexture&&u.delete(E)}function L(w){let E=w.target;E.removeEventListener("dispose",L),A(E)}function Y(w){let E=i.get(w);if(E.__webglInit===void 0)return;let H=w.source,ne=f.get(H);if(ne){let ie=ne[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(w),Object.keys(ne).length===0&&f.delete(H)}i.remove(w)}function M(w){let E=i.get(w);n.deleteTexture(E.__webglTexture);let H=w.source,ne=f.get(H);delete ne[E.__cacheKey],a.memory.textures--}function A(w){let E=w.texture,H=i.get(w),ne=i.get(E);if(ne.__webglTexture!==void 0&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(H.__webglFramebuffer[ie]))for(let re=0;re<H.__webglFramebuffer[ie].length;re++)n.deleteFramebuffer(H.__webglFramebuffer[ie][re]);else n.deleteFramebuffer(H.__webglFramebuffer[ie]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[ie])}else{if(Array.isArray(H.__webglFramebuffer))for(let ie=0;ie<H.__webglFramebuffer.length;ie++)n.deleteFramebuffer(H.__webglFramebuffer[ie]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let ie=0;ie<H.__webglColorRenderbuffer.length;ie++)H.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[ie]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let ie=0,re=E.length;ie<re;ie++){let we=i.get(E[ie]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(E[ie])}i.remove(E),i.remove(w)}let z=0;function $(){z=0}function F(){let w=z;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),z+=1,w}function G(w){let E=[];return E.push(w.wrapS),E.push(w.wrapT),E.push(w.wrapR||0),E.push(w.magFilter),E.push(w.minFilter),E.push(w.anisotropy),E.push(w.internalFormat),E.push(w.format),E.push(w.type),E.push(w.generateMipmaps),E.push(w.premultiplyAlpha),E.push(w.flipY),E.push(w.unpackAlignment),E.push(w.colorSpace),E.join()}function X(w,E){let H=i.get(w);if(w.isVideoTexture&&q(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){let ne=w.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(H,w,E);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function te(w,E){let H=i.get(w);if(w.version>0&&H.__version!==w.version){N(H,w,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function Q(w,E){let H=i.get(w);if(w.version>0&&H.__version!==w.version){N(H,w,E);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function ee(w,E){let H=i.get(w);if(w.version>0&&H.__version!==w.version){B(H,w,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}let ae={[Or]:n.REPEAT,[zn]:n.CLAMP_TO_EDGE,[Br]:n.MIRRORED_REPEAT},le={[Jt]:n.NEAREST,[Uu]:n.NEAREST_MIPMAP_NEAREST,[Tr]:n.NEAREST_MIPMAP_LINEAR,[Rt]:n.LINEAR,[sl]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},fe={[um]:n.NEVER,[vm]:n.ALWAYS,[hm]:n.LESS,[Ef]:n.LEQUAL,[fm]:n.EQUAL,[mm]:n.GEQUAL,[dm]:n.GREATER,[pm]:n.NOTEQUAL};function _e(w,E,H){if(E.type===Mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Rt||E.magFilter===sl||E.magFilter===Tr||E.magFilter===bi||E.minFilter===Rt||E.minFilter===sl||E.minFilter===Tr||E.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),H?(n.texParameteri(w,n.TEXTURE_WRAP_S,ae[E.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ae[E.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ae[E.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,le[E.minFilter])):(n.texParameteri(w,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(w,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==zn||E.wrapT!==zn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(w,n.TEXTURE_MAG_FILTER,T(E.magFilter)),n.texParameteri(w,n.TEXTURE_MIN_FILTER,T(E.minFilter)),E.minFilter!==Jt&&E.minFilter!==Rt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Jt||E.minFilter!==Tr&&E.minFilter!==bi||E.type===Mi&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===cn&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(w,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function V(w,E){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",R));let ne=E.source,ie=f.get(ne);ie===void 0&&(ie={},f.set(ne,ie));let re=G(E);if(re!==w.__cacheKey){ie[re]===void 0&&(ie[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ie[re].usedTimes++;let we=ie[w.__cacheKey];we!==void 0&&(ie[w.__cacheKey].usedTimes--,we.usedTimes===0&&M(E)),w.__cacheKey=re,w.__webglTexture=ie[re].texture}return H}function N(w,E,H){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);let ie=V(w,E),re=E.source;t.bindTexture(ne,w.__webglTexture,n.TEXTURE0+H);let we=i.get(re);if(re.version!==we.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);let ye=vt.getPrimaries(vt.workingColorSpace),Ce=E.colorSpace===Ot?null:vt.getPrimaries(E.colorSpace),De=E.colorSpace===Ot||ye===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Pe=d(E)&&m(E.image)===!1,J=x(E.image,Pe,!1,s.maxTextureSize);J=j(E,J);let me=m(J)||o,Re=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),ve=_(E.internalFormat,Re,oe,E.colorSpace,E.isVideoTexture);_e(ne,E,me);let xe,Fe=E.mipmaps,Le=o&&E.isVideoTexture!==!0&&ve!==bf,Ue=we.__version===void 0||ie===!0,Be=re.dataReady,Ve=S(E,J,me);if(E.isDepthTexture)ve=n.DEPTH_COMPONENT,o?E.type===Mi?ve=n.DEPTH_COMPONENT32F:E.type===Vi?ve=n.DEPTH_COMPONENT24:E.type===us?ve=n.DEPTH24_STENCIL8:ve=n.DEPTH_COMPONENT16:E.type===Mi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===hs&&ve===n.DEPTH_COMPONENT&&E.type!==Rc&&E.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Vi,oe=r.convert(E.type)),E.format===rr&&ve===n.DEPTH_COMPONENT&&(ve=n.DEPTH_STENCIL,E.type!==us&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=us,oe=r.convert(E.type))),Ue&&(Le?t.texStorage2D(n.TEXTURE_2D,1,ve,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,ve,J.width,J.height,0,Re,oe,null));else if(E.isDataTexture)if(Fe.length>0&&me){Le&&Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,Fe[0].width,Fe[0].height);for(let O=0,Te=Fe.length;O<Te;O++)xe=Fe[O],Le?Be&&t.texSubImage2D(n.TEXTURE_2D,O,0,0,xe.width,xe.height,Re,oe,xe.data):t.texImage2D(n.TEXTURE_2D,O,ve,xe.width,xe.height,0,Re,oe,xe.data);E.generateMipmaps=!1}else Le?(Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,J.width,J.height),Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,J.width,J.height,Re,oe,J.data)):t.texImage2D(n.TEXTURE_2D,0,ve,J.width,J.height,0,Re,oe,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Le&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,ve,Fe[0].width,Fe[0].height,J.depth);for(let O=0,Te=Fe.length;O<Te;O++)xe=Fe[O],E.format!==On?Re!==null?Le?Be&&t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,O,0,0,0,xe.width,xe.height,J.depth,Re,xe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,O,ve,xe.width,xe.height,J.depth,0,xe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,O,0,0,0,xe.width,xe.height,J.depth,Re,oe,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,O,ve,xe.width,xe.height,J.depth,0,Re,oe,xe.data)}else{Le&&Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,Fe[0].width,Fe[0].height);for(let O=0,Te=Fe.length;O<Te;O++)xe=Fe[O],E.format!==On?Re!==null?Le?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,O,0,0,xe.width,xe.height,Re,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,O,ve,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?Be&&t.texSubImage2D(n.TEXTURE_2D,O,0,0,xe.width,xe.height,Re,oe,xe.data):t.texImage2D(n.TEXTURE_2D,O,ve,xe.width,xe.height,0,Re,oe,xe.data)}else if(E.isDataArrayTexture)Le?(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,ve,J.width,J.height,J.depth),Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Re,oe,J.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,J.width,J.height,J.depth,0,Re,oe,J.data);else if(E.isData3DTexture)Le?(Ue&&t.texStorage3D(n.TEXTURE_3D,Ve,ve,J.width,J.height,J.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Re,oe,J.data)):t.texImage3D(n.TEXTURE_3D,0,ve,J.width,J.height,J.depth,0,Re,oe,J.data);else if(E.isFramebufferTexture){if(Ue)if(Le)t.texStorage2D(n.TEXTURE_2D,Ve,ve,J.width,J.height);else{let O=J.width,Te=J.height;for(let Ae=0;Ae<Ve;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,ve,O,Te,0,Re,oe,null),O>>=1,Te>>=1}}else if(Fe.length>0&&me){Le&&Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,Fe[0].width,Fe[0].height);for(let O=0,Te=Fe.length;O<Te;O++)xe=Fe[O],Le?Be&&t.texSubImage2D(n.TEXTURE_2D,O,0,0,Re,oe,xe):t.texImage2D(n.TEXTURE_2D,O,ve,Re,oe,xe);E.generateMipmaps=!1}else Le?(Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,J.width,J.height),Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,oe,J)):t.texImage2D(n.TEXTURE_2D,0,ve,Re,oe,J);y(E,me)&&v(ne),we.__version=re.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function B(w,E,H){if(E.image.length!==6)return;let ne=V(w,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+H);let re=i.get(ie);if(ie.version!==re.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);let we=vt.getPrimaries(vt.workingColorSpace),ye=E.colorSpace===Ot?null:vt.getPrimaries(E.colorSpace),Ce=E.colorSpace===Ot||we===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let De=E.isCompressedTexture||E.image[0].isCompressedTexture,Pe=E.image[0]&&E.image[0].isDataTexture,J=[];for(let O=0;O<6;O++)!De&&!Pe?J[O]=x(E.image[O],!1,!0,s.maxCubemapSize):J[O]=Pe?E.image[O].image:E.image[O],J[O]=j(E,J[O]);let me=J[0],Re=m(me)||o,oe=r.convert(E.format,E.colorSpace),ve=r.convert(E.type),xe=_(E.internalFormat,oe,ve,E.colorSpace),Fe=o&&E.isVideoTexture!==!0,Le=re.__version===void 0||ne===!0,Ue=ie.dataReady,Be=S(E,me,Re);_e(n.TEXTURE_CUBE_MAP,E,Re);let Ve;if(De){Fe&&Le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,xe,me.width,me.height);for(let O=0;O<6;O++){Ve=J[O].mipmaps;for(let Te=0;Te<Ve.length;Te++){let Ae=Ve[Te];E.format!==On?oe!==null?Fe?Ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,0,0,Ae.width,Ae.height,oe,Ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,xe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,0,0,Ae.width,Ae.height,oe,ve,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,xe,Ae.width,Ae.height,0,oe,ve,Ae.data)}}}else{Ve=E.mipmaps,Fe&&Le&&(Ve.length>0&&Be++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,xe,J[0].width,J[0].height));for(let O=0;O<6;O++)if(Pe){Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,J[O].width,J[O].height,oe,ve,J[O].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,xe,J[O].width,J[O].height,0,oe,ve,J[O].data);for(let Te=0;Te<Ve.length;Te++){let ke=Ve[Te].image[O].image;Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,0,0,ke.width,ke.height,oe,ve,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,xe,ke.width,ke.height,0,oe,ve,ke.data)}}else{Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,oe,ve,J[O]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,xe,oe,ve,J[O]);for(let Te=0;Te<Ve.length;Te++){let Ae=Ve[Te];Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,0,0,oe,ve,Ae.image[O]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,xe,oe,ve,Ae.image[O])}}}y(E,Re)&&v(n.TEXTURE_CUBE_MAP),re.__version=ie.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function k(w,E,H,ne,ie,re){let we=r.convert(H.format,H.colorSpace),ye=r.convert(H.type),Ce=_(H.internalFormat,we,ye,H.colorSpace);if(!i.get(E).__hasExternalTextures){let Pe=Math.max(1,E.width>>re),J=Math.max(1,E.height>>re);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,re,Ce,Pe,J,E.depth,0,we,ye,null):t.texImage2D(ie,re,Ce,Pe,J,0,we,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),C(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ie,i.get(H).__webglTexture,0,U(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ie,i.get(H).__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(w,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,w),E.depthBuffer&&!E.stencilBuffer){let ne=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||C(E)){let ie=E.depthTexture;ie&&ie.isDepthTexture&&(ie.type===Mi?ne=n.DEPTH_COMPONENT32F:ie.type===Vi&&(ne=n.DEPTH_COMPONENT24));let re=U(E);C(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,ne,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ne,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,w)}else if(E.depthBuffer&&E.stencilBuffer){let ne=U(E);H&&C(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,E.width,E.height):C(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,w)}else{let ne=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ie=0;ie<ne.length;ie++){let re=ne[ie],we=r.convert(re.format,re.colorSpace),ye=r.convert(re.type),Ce=_(re.internalFormat,we,ye,re.colorSpace),De=U(E);H&&C(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Ce,E.width,E.height):C(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(w,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);let ne=i.get(E.depthTexture).__webglTexture,ie=U(E);if(E.depthTexture.format===hs)C(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(E.depthTexture.format===rr)C(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function de(w){let E=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Z(E.__webglFramebuffer,w)}else if(H){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]=n.createRenderbuffer(),K(E.__webglDepthbuffer[ne],w,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),K(E.__webglDepthbuffer,w,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(w,E,H){let ne=i.get(w);E!==void 0&&k(ne.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&de(w)}function b(w){let E=w.texture,H=i.get(w),ne=i.get(E);w.addEventListener("dispose",L),w.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,a.memory.textures++);let ie=w.isWebGLCubeRenderTarget===!0,re=w.isWebGLMultipleRenderTargets===!0,we=m(w)||o;if(ie){H.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(o&&E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[ye]=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)H.__webglFramebuffer[ye][Ce]=n.createFramebuffer()}else H.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let ye=0;ye<E.mipmaps.length;ye++)H.__webglFramebuffer[ye]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(re)if(s.drawBuffers){let ye=w.texture;for(let Ce=0,De=ye.length;Ce<De;Ce++){let Pe=i.get(ye[Ce]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&C(w)===!1){let ye=re?E:[E];H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ye.length;Ce++){let De=ye[Ce];H.__webglColorRenderbuffer[Ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Ce]);let Pe=r.convert(De.format,De.colorSpace),J=r.convert(De.type),me=_(De.internalFormat,Pe,J,De.colorSpace,w.isXRRenderTarget===!0),Re=U(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,me,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,H.__webglColorRenderbuffer[Ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),K(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),_e(n.TEXTURE_CUBE_MAP,E,we);for(let ye=0;ye<6;ye++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)k(H.__webglFramebuffer[ye][Ce],w,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ce);else k(H.__webglFramebuffer[ye],w,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);y(E,we)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let ye=w.texture;for(let Ce=0,De=ye.length;Ce<De;Ce++){let Pe=ye[Ce],J=i.get(Pe);t.bindTexture(n.TEXTURE_2D,J.__webglTexture),_e(n.TEXTURE_2D,Pe,we),k(H.__webglFramebuffer,w,Pe,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,0),y(Pe,we)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?ye=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ye,ne.__webglTexture),_e(ye,E,we),o&&E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)k(H.__webglFramebuffer[Ce],w,E,n.COLOR_ATTACHMENT0,ye,Ce);else k(H.__webglFramebuffer,w,E,n.COLOR_ATTACHMENT0,ye,0);y(E,we)&&v(ye),t.unbindTexture()}w.depthBuffer&&de(w)}function W(w){let E=m(w)||o,H=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ne=0,ie=H.length;ne<ie;ne++){let re=H[ne];if(y(re,E)){let we=w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ye=i.get(re).__webglTexture;t.bindTexture(we,ye),v(we),t.unbindTexture()}}}function D(w){if(o&&w.samples>0&&C(w)===!1){let E=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],H=w.width,ne=w.height,ie=n.COLOR_BUFFER_BIT,re=[],we=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(w),Ce=w.isWebGLMultipleRenderTargets===!0;if(Ce)for(let De=0;De<E.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let De=0;De<E.length;De++){re.push(n.COLOR_ATTACHMENT0+De),w.depthBuffer&&re.push(we);let Pe=ye.__ignoreDepthValues!==void 0?ye.__ignoreDepthValues:!1;if(Pe===!1&&(w.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Ce&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[De]),Pe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[we]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[we])),Ce){let J=i.get(E[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,H,ne,0,0,H,ne,ie,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ce)for(let De=0;De<E.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,ye.__webglColorRenderbuffer[De]);let Pe=i.get(E[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}}function U(w){return Math.min(s.maxSamples,w.samples)}function C(w){let E=i.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function q(w){let E=a.render.frame;u.get(w)!==E&&(u.set(w,E),w.update())}function j(w,E){let H=w.colorSpace,ne=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Bl||H!==Hn&&H!==Ot&&(vt.getTransfer(H)===bt?o===!1?e.has("EXT_sRGB")===!0&&ne===On?(w.format=Bl,w.minFilter=Rt,w.generateMipmaps=!1):E=ta.sRGBToLinear(E):(ne!==On||ie!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}this.allocateTextureUnit=F,this.resetTextureUnits=$,this.setTexture2D=X,this.setTexture2DArray=te,this.setTexture3D=Q,this.setTextureCube=ee,this.rebindTextures=ce,this.setupRenderTarget=b,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=k,this.useMultisampledRTT=C}function yx(n,e,t){let i=t.isWebGL2;function s(r,a=Ot){let o,l=vt.getTransfer(a);if(r===Gi)return n.UNSIGNED_BYTE;if(r===gf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===xf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===jp)return n.BYTE;if(r===Qp)return n.SHORT;if(r===Rc)return n.UNSIGNED_SHORT;if(r===vf)return n.INT;if(r===Vi)return n.UNSIGNED_INT;if(r===Mi)return n.FLOAT;if(r===cn)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===em)return n.ALPHA;if(r===On)return n.RGBA;if(r===tm)return n.LUMINANCE;if(r===nm)return n.LUMINANCE_ALPHA;if(r===hs)return n.DEPTH_COMPONENT;if(r===rr)return n.DEPTH_STENCIL;if(r===Bl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===im)return n.RED;if(r===yf)return n.RED_INTEGER;if(r===sm)return n.RG;if(r===_f)return n.RG_INTEGER;if(r===Mf)return n.RGBA_INTEGER;if(r===rl||r===ol||r===al||r===ll)if(l===bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===rl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ol)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ll)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===rl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ol)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===al)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ll)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fu||r===Nu||r===zu||r===Ou)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Fu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===zu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ou)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bf)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Bu||r===ku)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Bu)return l===bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ku)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Hu||r===Vu||r===Gu||r===Wu||r===qu||r===Xu||r===Yu||r===Zu||r===$u||r===Ku||r===Ju||r===ju||r===Qu||r===eh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Hu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$u)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ku)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ju)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ju)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===eh)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===cl||r===th||r===nh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===cl)return l===bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===th)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rm||r===ih||r===sh||r===rh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===cl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ih)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===sh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===us?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Ql=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pt=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Bt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new $e({extensions:{fragDepth:!0},vertexShader:Mx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new He(new kt(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},tc=class extends Xi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,x=new ec,m=t.getContextAttributes(),d=null,y=null,v=[],_=[],S=new Me,T=null,R=new Lt;R.layers.enable(1),R.viewport=new Je;let L=new Lt;L.layers.enable(2),L.viewport=new Je;let Y=[R,L],M=new Ql;M.layers.enable(1),M.layers.enable(2);let A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let N=v[V];return N===void 0&&(N=new Fr,v[V]=N),N.getTargetRaySpace()},this.getControllerGrip=function(V){let N=v[V];return N===void 0&&(N=new Fr,v[V]=N),N.getGripSpace()},this.getHand=function(V){let N=v[V];return N===void 0&&(N=new Fr,v[V]=N),N.getHandSpace()};function $(V){let N=_.indexOf(V.inputSource);if(N===-1)return;let B=v[N];B!==void 0&&(B.update(V.inputSource,V.frame,c||a),B.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let V=0;V<v.length;V++){let N=_[V];N!==null&&(_[V]=null,v[V].disconnect(N))}A=null,z=null,x.reset(),e.setRenderTarget(d),p=null,f=null,h=null,s=null,y=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let N={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,N),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ct(p.framebufferWidth,p.framebufferHeight,{format:On,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let N=null,B=null,k=null;m.depth&&(k=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,N=m.stencil?rr:hs,B=m.stencil?us:Vi);let K={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(K),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ct(f.textureWidth,f.textureHeight,{format:On,type:Gi,depthTexture:new ca(f.textureWidth,f.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let Z=e.properties.get(y);Z.__ignoreDepthValues=f.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function G(V){for(let N=0;N<V.removed.length;N++){let B=V.removed[N],k=_.indexOf(B);k>=0&&(_[k]=null,v[k].disconnect(B))}for(let N=0;N<V.added.length;N++){let B=V.added[N],k=_.indexOf(B);if(k===-1){for(let Z=0;Z<v.length;Z++)if(Z>=_.length){_.push(B),k=Z;break}else if(_[Z]===null){_[Z]=B,k=Z;break}if(k===-1)break}let K=v[k];K&&K.connect(B)}}let X=new P,te=new P;function Q(V,N,B){X.setFromMatrixPosition(N.matrixWorld),te.setFromMatrixPosition(B.matrixWorld);let k=X.distanceTo(te),K=N.projectionMatrix.elements,Z=B.projectionMatrix.elements,de=K[14]/(K[10]-1),ce=K[14]/(K[10]+1),b=(K[9]+1)/K[5],W=(K[9]-1)/K[5],D=(K[8]-1)/K[0],U=(Z[8]+1)/Z[0],C=de*D,q=de*U,j=k/(-D+U),w=j*-D;N.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(w),V.translateZ(j),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let E=de+j,H=ce+j,ne=C-w,ie=q+(k-w),re=b*ce/H*E,we=W*ce/H*E;V.projectionMatrix.makePerspective(ne,ie,re,we,E,H),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function ee(V,N){N===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(N.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;x.texture!==null&&(V.near=x.depthNear,V.far=x.depthFar),M.near=L.near=R.near=V.near,M.far=L.far=R.far=V.far,(A!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,z=M.far,R.near=A,R.far=z,L.near=A,L.far=z,R.updateProjectionMatrix(),L.updateProjectionMatrix(),V.updateProjectionMatrix());let N=V.parent,B=M.cameras;ee(M,N);for(let k=0;k<B.length;k++)ee(B[k],N);B.length===2?Q(M,R,L):M.projectionMatrix.copy(R.projectionMatrix),ae(V,M,N)};function ae(V,N,B){B===null?V.matrix.copy(N.matrixWorld):(V.matrix.copy(B.matrixWorld),V.matrix.invert(),V.matrix.multiply(N.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(N.projectionMatrix),V.projectionMatrixInverse.copy(N.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=kr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null};let le=null;function fe(V,N){if(u=N.getViewerPose(c||a),g=N,u!==null){let B=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let k=!1;B.length!==M.cameras.length&&(M.cameras.length=0,k=!0);for(let Z=0;Z<B.length;Z++){let de=B[Z],ce=null;if(p!==null)ce=p.getViewport(de);else{let W=h.getViewSubImage(f,de);ce=W.viewport,Z===0&&(e.setRenderTargetTextures(y,W.colorTexture,f.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(y))}let b=Y[Z];b===void 0&&(b=new Lt,b.layers.enable(Z),b.viewport=new Je,Y[Z]=b),b.matrix.fromArray(de.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.projectionMatrix.fromArray(de.projectionMatrix),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),b.viewport.set(ce.x,ce.y,ce.width,ce.height),Z===0&&(M.matrix.copy(b.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),k===!0&&M.cameras.push(b)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let Z=h.getDepthInformation(B[0]);Z&&Z.isValid&&Z.texture&&x.init(e,Z,s.renderState)}}for(let B=0;B<v.length;B++){let k=_[B],K=v[B];k!==null&&K!==void 0&&K.update(k,N,c||a)}x.render(e,M),le&&le(V,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),g=null}let _e=new Cf;_e.setAnimationLoop(fe),this.setAnimationLoop=function(V){le=V},this.dispose=function(){}}};function wx(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Rf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===sn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===sn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*v,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===sn&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ex(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));let S=v.program;i.updateUBOMapping(y,S);let T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){let v=h();y.__bindingPointIndex=v;let _=n.createBuffer(),S=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,R=_.length;T<R;T++){let L=Array.isArray(_[T])?_[T]:[_[T]];for(let Y=0,M=L.length;Y<M;Y++){let A=L[Y];if(p(A,T,Y,S)===!0){let z=A.__offset,$=Array.isArray(A.value)?A.value:[A.value],F=0;for(let G=0;G<$.length;G++){let X=$[G],te=x(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,z+F,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,F),F+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,_,S){let T=y.value,R=v+"_"+_;if(S[R]===void 0)return typeof T=="number"||typeof T=="boolean"?S[R]=T:S[R]=T.clone(),!0;{let L=S[R];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return S[R]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(y){let v=y.uniforms,_=0,S=16;for(let R=0,L=v.length;R<L;R++){let Y=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,A=Y.length;M<A;M++){let z=Y[M],$=Array.isArray(z.value)?z.value:[z.value];for(let F=0,G=$.length;F<G;F++){let X=$[F],te=x(X),Q=_%S;Q!==0&&S-Q<te.boundary&&(_+=S-Q),z.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=te.storage}}}let T=_%S;return T>0&&(_+=S-T),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var ps=class{constructor(e={}){let{canvas:t=Lm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this._useLegacyLights=!1,this.toneMapping=ei,this.toneMappingExposure=1;let v=this,_=!1,S=0,T=0,R=null,L=-1,Y=null,M=new Je,A=new Je,z=null,$=new Oe(0),F=0,G=t.width,X=t.height,te=1,Q=null,ee=null,ae=new Je(0,0,G,X),le=new Je(0,0,G,X),fe=!1,_e=new aa,V=!1,N=!1,B=null,k=new ut,K=new Me,Z=new P,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ce(){return R===null?te:1}let b=i;function W(I,se){for(let he=0;he<I.length;he++){let pe=I[he],ue=t.getContext(pe,se);if(ue!==null)return ue}return null}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r161"),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",Te,!1),b===null){let se=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&se.shift(),b=W(se,I),b===null)throw W(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&b instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),b.getShaderPrecisionFormat===void 0&&(b.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let D,U,C,q,j,w,E,H,ne,ie,re,we,ye,Ce,De,Pe,J,me,Re,oe,ve,xe,Fe,Le;function Ue(){D=new Hg(b),U=new Fg(b,D,e),D.init(U),xe=new yx(b,D,U),C=new gx(b,D,U),q=new Wg(b),j=new rx,w=new xx(b,D,C,j,U,xe,q),E=new zg(v),H=new kg(v),ne=new jm(b,U),Fe=new Dg(b,D,ne,U),ie=new Vg(b,ne,q,Fe),re=new Zg(b,ie,ne,q),Re=new Yg(b,U,w),Pe=new Ng(j),we=new sx(v,E,H,D,U,Fe,Pe),ye=new wx(v,j),Ce=new ax,De=new dx(D,U),me=new Ig(v,E,H,C,re,f,l),J=new vx(v,re,U),Le=new Ex(b,q,U,C),oe=new Ug(b,D,q,U),ve=new Gg(b,D,q,U),q.programs=we.programs,v.capabilities=U,v.extensions=D,v.properties=j,v.renderLists=Ce,v.shadowMap=J,v.state=C,v.info=q}Ue();let Be=new tc(v,b);this.xr=Be,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let I=D.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=D.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(I){I!==void 0&&(te=I,this.setSize(G,X,!1))},this.getSize=function(I){return I.set(G,X)},this.setSize=function(I,se,he=!0){if(Be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=I,X=se,t.width=Math.floor(I*te),t.height=Math.floor(se*te),he===!0&&(t.style.width=I+"px",t.style.height=se+"px"),this.setViewport(0,0,I,se)},this.getDrawingBufferSize=function(I){return I.set(G*te,X*te).floor()},this.setDrawingBufferSize=function(I,se,he){G=I,X=se,te=he,t.width=Math.floor(I*he),t.height=Math.floor(se*he),this.setViewport(0,0,I,se)},this.getCurrentViewport=function(I){return I.copy(M)},this.getViewport=function(I){return I.copy(ae)},this.setViewport=function(I,se,he,pe){I.isVector4?ae.set(I.x,I.y,I.z,I.w):ae.set(I,se,he,pe),C.viewport(M.copy(ae).multiplyScalar(te).floor())},this.getScissor=function(I){return I.copy(le)},this.setScissor=function(I,se,he,pe){I.isVector4?le.set(I.x,I.y,I.z,I.w):le.set(I,se,he,pe),C.scissor(A.copy(le).multiplyScalar(te).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(I){C.setScissorTest(fe=I)},this.setOpaqueSort=function(I){Q=I},this.setTransparentSort=function(I){ee=I},this.getClearColor=function(I){return I.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(I=!0,se=!0,he=!0){let pe=0;if(I){let ue=!1;if(R!==null){let ze=R.texture.format;ue=ze===Mf||ze===_f||ze===yf}if(ue){let ze=R.texture.type,qe=ze===Gi||ze===Vi||ze===Rc||ze===us||ze===gf||ze===xf,Xe=me.getClearColor(),Ye=me.getClearAlpha(),nt=Xe.r,Ke=Xe.g,Qe=Xe.b;qe?(p[0]=nt,p[1]=Ke,p[2]=Qe,p[3]=Ye,b.clearBufferuiv(b.COLOR,0,p)):(g[0]=nt,g[1]=Ke,g[2]=Qe,g[3]=Ye,b.clearBufferiv(b.COLOR,0,g))}else pe|=b.COLOR_BUFFER_BIT}se&&(pe|=b.DEPTH_BUFFER_BIT),he&&(pe|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ce.dispose(),De.dispose(),j.dispose(),E.dispose(),H.dispose(),re.dispose(),Fe.dispose(),Le.dispose(),we.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",Tn),Be.removeEventListener("sessionend",yt),B&&(B.dispose(),B=null),rn.stop()};function Ve(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let I=q.autoReset,se=J.enabled,he=J.autoUpdate,pe=J.needsUpdate,ue=J.type;Ue(),q.autoReset=I,J.enabled=se,J.autoUpdate=he,J.needsUpdate=pe,J.type=ue}function Te(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ae(I){let se=I.target;se.removeEventListener("dispose",Ae),ke(se)}function ke(I){Ne(I),j.remove(I)}function Ne(I){let se=j.get(I).programs;se!==void 0&&(se.forEach(function(he){we.releaseProgram(he)}),I.isShaderMaterial&&we.releaseShaderCache(I))}this.renderBufferDirect=function(I,se,he,pe,ue,ze){se===null&&(se=de);let qe=ue.isMesh&&ue.matrixWorld.determinant()<0,Xe=yp(I,se,he,pe,ue);C.setMaterial(pe,qe);let Ye=he.index,nt=1;if(pe.wireframe===!0){if(Ye=ie.getWireframeAttribute(he),Ye===void 0)return;nt=2}let Ke=he.drawRange,Qe=he.attributes.position,Pt=Ke.start*nt,yn=(Ke.start+Ke.count)*nt;ze!==null&&(Pt=Math.max(Pt,ze.start*nt),yn=Math.min(yn,(ze.start+ze.count)*nt)),Ye!==null?(Pt=Math.max(Pt,0),yn=Math.min(yn,Ye.count)):Qe!=null&&(Pt=Math.max(Pt,0),yn=Math.min(yn,Qe.count));let qt=yn-Pt;if(qt<0||qt===1/0)return;Fe.setup(ue,pe,Xe,he,Ye);let fi,St=oe;if(Ye!==null&&(fi=ne.get(Ye),St=ve,St.setIndex(fi)),ue.isMesh)pe.wireframe===!0?(C.setLineWidth(pe.wireframeLinewidth*ce()),St.setMode(b.LINES)):St.setMode(b.TRIANGLES);else if(ue.isLine){let ot=pe.linewidth;ot===void 0&&(ot=1),C.setLineWidth(ot*ce()),ue.isLineSegments?St.setMode(b.LINES):ue.isLineLoop?St.setMode(b.LINE_LOOP):St.setMode(b.LINE_STRIP)}else ue.isPoints?St.setMode(b.POINTS):ue.isSprite&&St.setMode(b.TRIANGLES);if(ue.isBatchedMesh)St.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else if(ue.isInstancedMesh)St.renderInstances(Pt,qt,ue.count);else if(he.isInstancedBufferGeometry){let ot=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,el=Math.min(he.instanceCount,ot);St.renderInstances(Pt,qt,el)}else St.render(Pt,qt)};function rt(I,se,he){I.transparent===!0&&I.side===it&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,mo(I,se,he),I.side=qi,I.needsUpdate=!0,mo(I,se,he),I.side=it):mo(I,se,he)}this.compile=function(I,se,he=null){he===null&&(he=I),m=De.get(he),m.init(),y.push(m),he.traverseVisible(function(ue){ue.isLight&&ue.layers.test(se.layers)&&(m.pushLight(ue),ue.castShadow&&m.pushShadow(ue))}),I!==he&&I.traverseVisible(function(ue){ue.isLight&&ue.layers.test(se.layers)&&(m.pushLight(ue),ue.castShadow&&m.pushShadow(ue))}),m.setupLights(v._useLegacyLights);let pe=new Set;return I.traverse(function(ue){let ze=ue.material;if(ze)if(Array.isArray(ze))for(let qe=0;qe<ze.length;qe++){let Xe=ze[qe];rt(Xe,he,ue),pe.add(Xe)}else rt(ze,he,ue),pe.add(ze)}),y.pop(),m=null,pe},this.compileAsync=function(I,se,he=null){let pe=this.compile(I,se,he);return new Promise(ue=>{function ze(){if(pe.forEach(function(qe){j.get(qe).currentProgram.isReady()&&pe.delete(qe)}),pe.size===0){ue(I);return}setTimeout(ze,10)}D.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let dt=null;function Dt(I){dt&&dt(I)}function Tn(){rn.stop()}function yt(){rn.start()}let rn=new Cf;rn.setAnimationLoop(Dt),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(I){dt=I,Be.setAnimationLoop(I),I===null?rn.stop():rn.start()},Be.addEventListener("sessionstart",Tn),Be.addEventListener("sessionend",yt),this.render=function(I,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(se),se=Be.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,se,R),m=De.get(I,y.length),m.init(),y.push(m),k.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),_e.setFromProjectionMatrix(k),N=this.localClippingEnabled,V=Pe.init(this.clippingPlanes,N),x=Ce.get(I,d.length),x.init(),d.push(x),jn(I,se,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(Q,ee),this.info.render.frame++,V===!0&&Pe.beginShadows();let he=m.state.shadowsArray;if(J.render(he,I,se),V===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1)&&me.render(x,I),m.setupLights(v._useLegacyLights),se.isArrayCamera){let pe=se.cameras;for(let ue=0,ze=pe.length;ue<ze;ue++){let qe=pe[ue];Eu(x,I,qe,qe.viewport)}}else Eu(x,I,se);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(v,I,se),Fe.resetDefaultState(),L=-1,Y=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function jn(I,se,he,pe){if(I.visible===!1)return;if(I.layers.test(se.layers)){if(I.isGroup)he=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(se);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||_e.intersectsSprite(I)){pe&&Z.setFromMatrixPosition(I.matrixWorld).applyMatrix4(k);let qe=re.update(I),Xe=I.material;Xe.visible&&x.push(I,qe,Xe,he,Z.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||_e.intersectsObject(I))){let qe=re.update(I),Xe=I.material;if(pe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Z.copy(I.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Z.copy(qe.boundingSphere.center)),Z.applyMatrix4(I.matrixWorld).applyMatrix4(k)),Array.isArray(Xe)){let Ye=qe.groups;for(let nt=0,Ke=Ye.length;nt<Ke;nt++){let Qe=Ye[nt],Pt=Xe[Qe.materialIndex];Pt&&Pt.visible&&x.push(I,qe,Pt,he,Z.z,Qe)}}else Xe.visible&&x.push(I,qe,Xe,he,Z.z,null)}}let ze=I.children;for(let qe=0,Xe=ze.length;qe<Xe;qe++)jn(ze[qe],se,he,pe)}function Eu(I,se,he,pe){let ue=I.opaque,ze=I.transmissive,qe=I.transparent;m.setupLightsView(he),V===!0&&Pe.setGlobalState(v.clippingPlanes,he),ze.length>0&&xp(ue,ze,se,he),pe&&C.viewport(M.copy(pe)),ue.length>0&&po(ue,se,he),ze.length>0&&po(ze,se,he),qe.length>0&&po(qe,se,he),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function xp(I,se,he,pe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;let ze=U.isWebGL2;B===null&&(B=new Ct(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")?cn:Gi,minFilter:bi,samples:ze?4:0})),v.getDrawingBufferSize(K),ze?B.setSize(K.x,K.y):B.setSize(Qo(K.x),Qo(K.y));let qe=v.getRenderTarget();v.setRenderTarget(B),v.getClearColor($),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear();let Xe=v.toneMapping;v.toneMapping=ei,po(I,he,pe),w.updateMultisampleRenderTarget(B),w.updateRenderTargetMipmap(B);let Ye=!1;for(let nt=0,Ke=se.length;nt<Ke;nt++){let Qe=se[nt],Pt=Qe.object,yn=Qe.geometry,qt=Qe.material,fi=Qe.group;if(qt.side===it&&Pt.layers.test(pe.layers)){let St=qt.side;qt.side=sn,qt.needsUpdate=!0,Su(Pt,he,pe,yn,qt,fi),qt.side=St,qt.needsUpdate=!0,Ye=!0}}Ye===!0&&(w.updateMultisampleRenderTarget(B),w.updateRenderTargetMipmap(B)),v.setRenderTarget(qe),v.setClearColor($,F),v.toneMapping=Xe}function po(I,se,he){let pe=se.isScene===!0?se.overrideMaterial:null;for(let ue=0,ze=I.length;ue<ze;ue++){let qe=I[ue],Xe=qe.object,Ye=qe.geometry,nt=pe===null?qe.material:pe,Ke=qe.group;Xe.layers.test(he.layers)&&Su(Xe,se,he,Ye,nt,Ke)}}function Su(I,se,he,pe,ue,ze){I.onBeforeRender(v,se,he,pe,ue,ze),I.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ue.onBeforeRender(v,se,he,pe,I,ze),ue.transparent===!0&&ue.side===it&&ue.forceSinglePass===!1?(ue.side=sn,ue.needsUpdate=!0,v.renderBufferDirect(he,se,pe,ue,I,ze),ue.side=qi,ue.needsUpdate=!0,v.renderBufferDirect(he,se,pe,ue,I,ze),ue.side=it):v.renderBufferDirect(he,se,pe,ue,I,ze),I.onAfterRender(v,se,he,pe,ue,ze)}function mo(I,se,he){se.isScene!==!0&&(se=de);let pe=j.get(I),ue=m.state.lights,ze=m.state.shadowsArray,qe=ue.state.version,Xe=we.getParameters(I,ue.state,ze,se,he),Ye=we.getProgramCacheKey(Xe),nt=pe.programs;pe.environment=I.isMeshStandardMaterial?se.environment:null,pe.fog=se.fog,pe.envMap=(I.isMeshStandardMaterial?H:E).get(I.envMap||pe.environment),nt===void 0&&(I.addEventListener("dispose",Ae),nt=new Map,pe.programs=nt);let Ke=nt.get(Ye);if(Ke!==void 0){if(pe.currentProgram===Ke&&pe.lightsStateVersion===qe)return Au(I,Xe),Ke}else Xe.uniforms=we.getUniforms(I),I.onBuild(he,Xe,v),I.onBeforeCompile(Xe,v),Ke=we.acquireProgram(Xe,Ye),nt.set(Ye,Ke),pe.uniforms=Xe.uniforms;let Qe=pe.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Qe.clippingPlanes=Pe.uniform),Au(I,Xe),pe.needsLights=Mp(I),pe.lightsStateVersion=qe,pe.needsLights&&(Qe.ambientLightColor.value=ue.state.ambient,Qe.lightProbe.value=ue.state.probe,Qe.directionalLights.value=ue.state.directional,Qe.directionalLightShadows.value=ue.state.directionalShadow,Qe.spotLights.value=ue.state.spot,Qe.spotLightShadows.value=ue.state.spotShadow,Qe.rectAreaLights.value=ue.state.rectArea,Qe.ltc_1.value=ue.state.rectAreaLTC1,Qe.ltc_2.value=ue.state.rectAreaLTC2,Qe.pointLights.value=ue.state.point,Qe.pointLightShadows.value=ue.state.pointShadow,Qe.hemisphereLights.value=ue.state.hemi,Qe.directionalShadowMap.value=ue.state.directionalShadowMap,Qe.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Qe.spotShadowMap.value=ue.state.spotShadowMap,Qe.spotLightMatrix.value=ue.state.spotLightMatrix,Qe.spotLightMap.value=ue.state.spotLightMap,Qe.pointShadowMap.value=ue.state.pointShadowMap,Qe.pointShadowMatrix.value=ue.state.pointShadowMatrix),pe.currentProgram=Ke,pe.uniformsList=null,Ke}function Tu(I){if(I.uniformsList===null){let se=I.currentProgram.getUniforms();I.uniformsList=nr.seqWithValue(se.seq,I.uniforms)}return I.uniformsList}function Au(I,se){let he=j.get(I);he.outputColorSpace=se.outputColorSpace,he.batching=se.batching,he.instancing=se.instancing,he.instancingColor=se.instancingColor,he.skinning=se.skinning,he.morphTargets=se.morphTargets,he.morphNormals=se.morphNormals,he.morphColors=se.morphColors,he.morphTargetsCount=se.morphTargetsCount,he.numClippingPlanes=se.numClippingPlanes,he.numIntersection=se.numClipIntersection,he.vertexAlphas=se.vertexAlphas,he.vertexTangents=se.vertexTangents,he.toneMapping=se.toneMapping}function yp(I,se,he,pe,ue){se.isScene!==!0&&(se=de),w.resetTextureUnits();let ze=se.fog,qe=pe.isMeshStandardMaterial?se.environment:null,Xe=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Hn,Ye=(pe.isMeshStandardMaterial?H:E).get(pe.envMap||qe),nt=pe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Ke=!!he.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),Qe=!!he.morphAttributes.position,Pt=!!he.morphAttributes.normal,yn=!!he.morphAttributes.color,qt=ei;pe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(qt=v.toneMapping);let fi=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,St=fi!==void 0?fi.length:0,ot=j.get(pe),el=m.state.lights;if(V===!0&&(N===!0||I!==Y)){let An=I===Y&&pe.id===L;Pe.setState(pe,I,An)}let At=!1;pe.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==el.state.version||ot.outputColorSpace!==Xe||ue.isBatchedMesh&&ot.batching===!1||!ue.isBatchedMesh&&ot.batching===!0||ue.isInstancedMesh&&ot.instancing===!1||!ue.isInstancedMesh&&ot.instancing===!0||ue.isSkinnedMesh&&ot.skinning===!1||!ue.isSkinnedMesh&&ot.skinning===!0||ue.isInstancedMesh&&ot.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&ot.instancingColor===!1&&ue.instanceColor!==null||ot.envMap!==Ye||pe.fog===!0&&ot.fog!==ze||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Pe.numPlanes||ot.numIntersection!==Pe.numIntersection)||ot.vertexAlphas!==nt||ot.vertexTangents!==Ke||ot.morphTargets!==Qe||ot.morphNormals!==Pt||ot.morphColors!==yn||ot.toneMapping!==qt||U.isWebGL2===!0&&ot.morphTargetsCount!==St)&&(At=!0):(At=!0,ot.__version=pe.version);let ns=ot.currentProgram;At===!0&&(ns=mo(pe,se,ue));let Ru=!1,Sr=!1,tl=!1,en=ns.getUniforms(),is=ot.uniforms;if(C.useProgram(ns.program)&&(Ru=!0,Sr=!0,tl=!0),pe.id!==L&&(L=pe.id,Sr=!0),Ru||Y!==I){en.setValue(b,"projectionMatrix",I.projectionMatrix),en.setValue(b,"viewMatrix",I.matrixWorldInverse);let An=en.map.cameraPosition;An!==void 0&&An.setValue(b,Z.setFromMatrixPosition(I.matrixWorld)),U.logarithmicDepthBuffer&&en.setValue(b,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&en.setValue(b,"isOrthographic",I.isOrthographicCamera===!0),Y!==I&&(Y=I,Sr=!0,tl=!0)}if(ue.isSkinnedMesh){en.setOptional(b,ue,"bindMatrix"),en.setOptional(b,ue,"bindMatrixInverse");let An=ue.skeleton;An&&(U.floatVertexTextures?(An.boneTexture===null&&An.computeBoneTexture(),en.setValue(b,"boneTexture",An.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ue.isBatchedMesh&&(en.setOptional(b,ue,"batchingTexture"),en.setValue(b,"batchingTexture",ue._matricesTexture,w));let nl=he.morphAttributes;if((nl.position!==void 0||nl.normal!==void 0||nl.color!==void 0&&U.isWebGL2===!0)&&Re.update(ue,he,ns),(Sr||ot.receiveShadow!==ue.receiveShadow)&&(ot.receiveShadow=ue.receiveShadow,en.setValue(b,"receiveShadow",ue.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(is.envMap.value=Ye,is.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),Sr&&(en.setValue(b,"toneMappingExposure",v.toneMappingExposure),ot.needsLights&&_p(is,tl),ze&&pe.fog===!0&&ye.refreshFogUniforms(is,ze),ye.refreshMaterialUniforms(is,pe,te,X,B),nr.upload(b,Tu(ot),is,w)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(nr.upload(b,Tu(ot),is,w),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&en.setValue(b,"center",ue.center),en.setValue(b,"modelViewMatrix",ue.modelViewMatrix),en.setValue(b,"normalMatrix",ue.normalMatrix),en.setValue(b,"modelMatrix",ue.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let An=pe.uniformsGroups;for(let il=0,bp=An.length;il<bp;il++)if(U.isWebGL2){let Cu=An[il];Le.update(Cu,ns),Le.bind(Cu,ns)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ns}function _p(I,se){I.ambientLightColor.needsUpdate=se,I.lightProbe.needsUpdate=se,I.directionalLights.needsUpdate=se,I.directionalLightShadows.needsUpdate=se,I.pointLights.needsUpdate=se,I.pointLightShadows.needsUpdate=se,I.spotLights.needsUpdate=se,I.spotLightShadows.needsUpdate=se,I.rectAreaLights.needsUpdate=se,I.hemisphereLights.needsUpdate=se}function Mp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,se,he){j.get(I.texture).__webglTexture=se,j.get(I.depthTexture).__webglTexture=he;let pe=j.get(I);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=he===void 0,pe.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,se){let he=j.get(I);he.__webglFramebuffer=se,he.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(I,se=0,he=0){R=I,S=se,T=he;let pe=!0,ue=null,ze=!1,qe=!1;if(I){let Ye=j.get(I);Ye.__useDefaultFramebuffer!==void 0?(C.bindFramebuffer(b.FRAMEBUFFER,null),pe=!1):Ye.__webglFramebuffer===void 0?w.setupRenderTarget(I):Ye.__hasExternalTextures&&w.rebindTextures(I,j.get(I.texture).__webglTexture,j.get(I.depthTexture).__webglTexture);let nt=I.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(qe=!0);let Ke=j.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ke[se])?ue=Ke[se][he]:ue=Ke[se],ze=!0):U.isWebGL2&&I.samples>0&&w.useMultisampledRTT(I)===!1?ue=j.get(I).__webglMultisampledFramebuffer:Array.isArray(Ke)?ue=Ke[he]:ue=Ke,M.copy(I.viewport),A.copy(I.scissor),z=I.scissorTest}else M.copy(ae).multiplyScalar(te).floor(),A.copy(le).multiplyScalar(te).floor(),z=fe;if(C.bindFramebuffer(b.FRAMEBUFFER,ue)&&U.drawBuffers&&pe&&C.drawBuffers(I,ue),C.viewport(M),C.scissor(A),C.setScissorTest(z),ze){let Ye=j.get(I.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye.__webglTexture,he)}else if(qe){let Ye=j.get(I.texture),nt=se||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ye.__webglTexture,he||0,nt)}L=-1},this.readRenderTargetPixels=function(I,se,he,pe,ue,ze,qe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe]),Xe){C.bindFramebuffer(b.FRAMEBUFFER,Xe);try{let Ye=I.texture,nt=Ye.format,Ke=Ye.type;if(nt!==On&&xe.convert(nt)!==b.getParameter(b.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qe=Ke===cn&&(D.has("EXT_color_buffer_half_float")||U.isWebGL2&&D.has("EXT_color_buffer_float"));if(Ke!==Gi&&xe.convert(Ke)!==b.getParameter(b.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ke===Mi&&(U.isWebGL2||D.has("OES_texture_float")||D.has("WEBGL_color_buffer_float")))&&!Qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=I.width-pe&&he>=0&&he<=I.height-ue&&b.readPixels(se,he,pe,ue,xe.convert(nt),xe.convert(Ke),ze)}finally{let Ye=R!==null?j.get(R).__webglFramebuffer:null;C.bindFramebuffer(b.FRAMEBUFFER,Ye)}}},this.copyFramebufferToTexture=function(I,se,he=0){let pe=Math.pow(2,-he),ue=Math.floor(se.image.width*pe),ze=Math.floor(se.image.height*pe);w.setTexture2D(se,0),b.copyTexSubImage2D(b.TEXTURE_2D,he,0,0,I.x,I.y,ue,ze),C.unbindTexture()},this.copyTextureToTexture=function(I,se,he,pe=0){let ue=se.image.width,ze=se.image.height,qe=xe.convert(he.format),Xe=xe.convert(he.type);w.setTexture2D(he,0),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,he.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,he.unpackAlignment),se.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,pe,I.x,I.y,ue,ze,qe,Xe,se.image.data):se.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,pe,I.x,I.y,se.mipmaps[0].width,se.mipmaps[0].height,qe,se.mipmaps[0].data):b.texSubImage2D(b.TEXTURE_2D,pe,I.x,I.y,qe,Xe,se.image),pe===0&&he.generateMipmaps&&b.generateMipmap(b.TEXTURE_2D),C.unbindTexture()},this.copyTextureToTexture3D=function(I,se,he,pe,ue=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ze=I.max.x-I.min.x+1,qe=I.max.y-I.min.y+1,Xe=I.max.z-I.min.z+1,Ye=xe.convert(pe.format),nt=xe.convert(pe.type),Ke;if(pe.isData3DTexture)w.setTexture3D(pe,0),Ke=b.TEXTURE_3D;else if(pe.isDataArrayTexture||pe.isCompressedArrayTexture)w.setTexture2DArray(pe,0),Ke=b.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,pe.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,pe.unpackAlignment);let Qe=b.getParameter(b.UNPACK_ROW_LENGTH),Pt=b.getParameter(b.UNPACK_IMAGE_HEIGHT),yn=b.getParameter(b.UNPACK_SKIP_PIXELS),qt=b.getParameter(b.UNPACK_SKIP_ROWS),fi=b.getParameter(b.UNPACK_SKIP_IMAGES),St=he.isCompressedTexture?he.mipmaps[ue]:he.image;b.pixelStorei(b.UNPACK_ROW_LENGTH,St.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,St.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,I.min.x),b.pixelStorei(b.UNPACK_SKIP_ROWS,I.min.y),b.pixelStorei(b.UNPACK_SKIP_IMAGES,I.min.z),he.isDataTexture||he.isData3DTexture?b.texSubImage3D(Ke,ue,se.x,se.y,se.z,ze,qe,Xe,Ye,nt,St.data):he.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),b.compressedTexSubImage3D(Ke,ue,se.x,se.y,se.z,ze,qe,Xe,Ye,St.data)):b.texSubImage3D(Ke,ue,se.x,se.y,se.z,ze,qe,Xe,Ye,nt,St),b.pixelStorei(b.UNPACK_ROW_LENGTH,Qe),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Pt),b.pixelStorei(b.UNPACK_SKIP_PIXELS,yn),b.pixelStorei(b.UNPACK_SKIP_ROWS,qt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,fi),ue===0&&pe.generateMipmaps&&b.generateMipmap(Ke),C.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?w.setTextureCube(I,0):I.isData3DTexture?w.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?w.setTexture2DArray(I,0):w.setTexture2D(I,0),C.unbindTexture()},this.resetState=function(){S=0,T=0,R=null,C.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Cc?"display-p3":"srgb",t.unpackColorSpace=vt.workingColorSpace===ba?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===zt?fs:wf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===fs?zt:Hn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},nc=class extends ps{};nc.prototype.isWebGL1Renderer=!0;var gn=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Zi=class extends Bt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Jt,u=Jt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gt=class extends jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new ut,jh=new ut,zo=[],Qh=new Vn,Sx=new ut,Lr=new He,Ir=new Ei,cr=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gt(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),Qh.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),Ir.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),jh.multiplyMatrices(i,Ys),Lr.matrixWorld=jh,Lr.raycast(e,zo);for(let a=0,o=zo.length;a<o;a++){let l=zo[a];l.instanceId=r,l.object=this,t.push(l)}zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gt(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ic=class extends Yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ef=new P,tf=new P,nf=new ut,Dl=new or,Oo=new Ei,sc=class extends bn{constructor(e=new je,t=new ic){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ef.fromBufferAttribute(t,s-1),tf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ef.distanceTo(tf);e.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;nf.copy(s).invert(),Dl.copy(e.ray).applyMatrix4(nf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new P,u=new P,h=new P,f=new P,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let d=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let v=d,_=y-1;v<_;v+=p){let S=g.getX(v),T=g.getX(v+1);if(c.fromBufferAttribute(m,S),u.fromBufferAttribute(m,T),Dl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let L=e.ray.origin.distanceTo(f);L<e.near||L>e.far||t.push({distance:L,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let v=d,_=y-1;v<_;v+=p){if(c.fromBufferAttribute(m,v),u.fromBufferAttribute(m,v+1),Dl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(f);T<e.near||T>e.far||t.push({distance:T,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},sf=new P,rf=new P,ur=class extends sc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)sf.fromBufferAttribute(t,s),rf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+sf.distanceTo(rf);e.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rc=class extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},of=new ut,oc=new or,Bo=new Ei,ko=new P,Si=class extends bn{constructor(e=new je,t=new rc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;of.copy(s).invert(),oc.copy(e.ray).applyMatrix4(of);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);ko.fromBufferAttribute(h,m),af(ko,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,x=p;g<x;g++)ko.fromBufferAttribute(h,g),af(ko,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function af(n,e,t,i,s,r,a){let o=oc.distanceSqToPoint(n);if(o<t){let l=new P;oc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ua=class extends Bt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Rt,this.magFilter=r!==void 0?r:Rt,this.generateMipmaps=!1;let u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var un=class extends Bt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,s=[],r=[],a=[],o=new P,l=new ut;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Yt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Yt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wr=class extends Cn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new Me,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ac=class extends Wr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ho=new P,Ul=new Dc,Fl=new Dc,Nl=new Dc,Gn=class extends Cn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ho.subVectors(s[0],s[1]).add(s[0]),c=Ho);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ul.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),Fl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),Nl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Fl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Nl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Ul.calc(l),Fl.calc(l),Nl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Tx(n,e){let t=1-n;return t*t*e}function Ax(n,e){return 2*(1-n)*n*e}function Rx(n,e){return n*n*e}function Nr(n,e,t,i){return Tx(n,e)+Ax(n,t)+Rx(n,i)}function Cx(n,e){let t=1-n;return t*t*t*e}function Px(n,e){let t=1-n;return 3*t*t*n*e}function Lx(n,e){return 3*(1-n)*n*n*e}function Ix(n,e){return n*n*n*e}function zr(n,e,t,i,s){return Cx(n,e)+Px(n,t)+Lx(n,i)+Ix(n,s)}var ha=class extends Cn{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zr(e,s.x,r.x,a.x,o.x),zr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends Cn{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zr(e,s.x,r.x,a.x,o.x),zr(e,s.y,r.y,a.y,o.y),zr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Cn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Cn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Cn{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Cn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y),Nr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(lf(o,l.x,c.x,u.x,h.x),lf(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},va=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:Gn,CubicBezierCurve:ha,CubicBezierCurve3:lc,EllipseCurve:Wr,LineCurve:fa,LineCurve3:cc,QuadraticBezierCurve:da,QuadraticBezierCurve3:pa,SplineCurve:ma}),uc=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new va[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new va[s.type]().fromJSON(s))}return this}},$i=class extends uc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new fa(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new da(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ha(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ma(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Wr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hc=class n extends je{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new P,f=new Me,p=new P,g=new P,x=new P,m=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=t;y++){let v=i+y*u*s,_=Math.sin(v),S=Math.cos(v);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*_,h.y=e[T].y,h.z=e[T].x*S,a.push(h.x,h.y,h.z),f.x=y/t,f.y=T/(e.length-1),o.push(f.x,f.y);let R=l[3*T+0]*_,L=l[3*T+1],Y=l[3*T+0]*S;c.push(R,L,Y)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let _=v+y*e.length,S=_,T=_+e.length,R=_+e.length+1,L=_+1;r.push(S,T,L),r.push(R,L,T)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ga=class n extends hc{constructor(e=1,t=1,i=4,s=8){let r=new $i;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var Wn=class n extends je{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,x=[],m=i/2,d=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(p,2));function y(){let _=new P,S=new P,T=0,R=(t-e)/i;for(let L=0;L<=r;L++){let Y=[],M=L/r,A=M*(t-e)+e;for(let z=0;z<=s;z++){let $=z/s,F=$*l+o,G=Math.sin(F),X=Math.cos(F);S.x=A*G,S.y=-M*i+m,S.z=A*X,h.push(S.x,S.y,S.z),_.set(G,R,X).normalize(),f.push(_.x,_.y,_.z),p.push($,1-M),Y.push(g++)}x.push(Y)}for(let L=0;L<s;L++)for(let Y=0;Y<r;Y++){let M=x[Y][L],A=x[Y+1][L],z=x[Y+1][L+1],$=x[Y][L+1];u.push(M,A,$),u.push(A,z,$),T+=6}c.addGroup(d,T,0),d+=T}function v(_){let S=g,T=new Me,R=new P,L=0,Y=_===!0?e:t,M=_===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let A=g;for(let z=0;z<=s;z++){let F=z/s*l+o,G=Math.cos(F),X=Math.sin(F);R.x=Y*X,R.y=m*M,R.z=Y*G,h.push(R.x,R.y,R.z),f.push(0,M,0),T.x=G*.5+.5,T.y=X*.5*M+.5,p.push(T.x,T.y),g++}for(let z=0;z<s;z++){let $=S+z,F=A+z;_===!0?u.push(F,F+1,$):u.push(F+1,F,$),L+=3}c.addGroup(d,L,_===!0?1:2),d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fc=class n extends je{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new P,_=new P,S=new P;for(let T=0;T<t.length;T+=3)p(t[T+0],v),p(t[T+1],_),p(t[T+2],S),l(v,_,S,y)}function l(y,v,_,S){let T=S+1,R=[];for(let L=0;L<=T;L++){R[L]=[];let Y=y.clone().lerp(_,L/T),M=v.clone().lerp(_,L/T),A=T-L;for(let z=0;z<=A;z++)z===0&&L===T?R[L][z]=Y:R[L][z]=Y.clone().lerp(M,z/A)}for(let L=0;L<T;L++)for(let Y=0;Y<2*(T-L)-1;Y++){let M=Math.floor(Y/2);Y%2===0?(f(R[L][M+1]),f(R[L+1][M]),f(R[L][M])):(f(R[L][M+1]),f(R[L+1][M+1]),f(R[L+1][M]))}}function c(y){let v=new P;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new P;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,S=d(y)/Math.PI+.5;a.push(_,1-S)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){let v=a[y+0],_=a[y+2],S=a[y+4],T=Math.max(v,_,S),R=Math.min(v,_,S);T>.9&&R<.1&&(v<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new P,v=new P,_=new P,S=new P,T=new Me,R=new Me,L=new Me;for(let Y=0,M=0;Y<r.length;Y+=9,M+=6){y.set(r[Y+0],r[Y+1],r[Y+2]),v.set(r[Y+3],r[Y+4],r[Y+5]),_.set(r[Y+6],r[Y+7],r[Y+8]),T.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),L.set(a[M+4],a[M+5]),S.copy(y).add(v).add(_).divideScalar(3);let A=m(S);x(T,M+0,y,A),x(R,M+2,v,A),x(L,M+4,_,A)}}function x(y,v,_,S){S<0&&y.x===1&&(a[v]=y.x-1),_.x===0&&_.z===0&&(a[v]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ti=class extends $i{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new $i().fromJSON(s))}return this}},Dx={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ff(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,f,p;if(i&&(r=Ox(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return qr(r,a,t,o,l,p,0),a}};function Ff(n,e,t,i,s){let r,a;if(s===$x(n,e,t,i)>0)for(r=e;r<t;r+=i)a=cf(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=cf(r,n[r],n[r+1],a);return a&&Ea(a,a.next)&&(Yr(a),a=a.next),a}function ms(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ea(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Yr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Gx(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Fx(n,i,s,r):Ux(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Yr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Nx(ms(n),e,t),qr(n,e,t,i,s,r,2)):a===2&&zx(n,e,t,i,s,r):qr(ms(n),e,t,i,s,r,1);break}}}function Ux(n){let e=n.prev,t=n,i=n.next;if(Tt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&js(s,o,r,l,a,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,x=o>l?o>c?o:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,d=dc(p,g,e,t,i),y=dc(x,m,e,t,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=d&&_&&_.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&js(o,u,l,h,c,f,v.x,v.y)&&Tt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&js(o,u,l,h,c,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&js(o,u,l,h,c,f,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&js(o,u,l,h,c,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Nx(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ea(s,r)&&Nf(s,i,i.next,r)&&Xr(s,r)&&Xr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Yr(i),Yr(i.next),i=n=r),i=i.next}while(i!==n);return ms(i)}function zx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xx(a,o)){let l=zf(a,o);a=ms(a,a.next),l=ms(l,l.next),qr(a,e,t,i,s,r,0),qr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ox(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ff(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(qx(c));for(s.sort(Bx),r=0;r<s.length;r++)t=kx(s[r],t);return t}function Bx(n,e){return n.x-e.x}function kx(n,e){let t=Hx(n,e);if(!t)return e;let i=zf(t,n);return ms(i,i.next),ms(t,t.next)}function Hx(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&js(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),Xr(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Vx(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function Vx(n,e){return Tt(n.prev,n,e.prev)<0&&Tt(e.next,n,n.next)<0}function Gx(n,e,t,i){let s=n;do s.z===0&&(s.z=dc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wx(s)}function Wx(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function dc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function qx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function js(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Xx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Yx(n,e)&&(Xr(n,e)&&Xr(e,n)&&Zx(n,e)&&(Tt(n.prev,n,e.prev)||Tt(n,e.prev,e))||Ea(n,e)&&Tt(n.prev,n,n.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ea(n,e){return n.x===e.x&&n.y===e.y}function Nf(n,e,t,i){let s=Go(Tt(n,e,t)),r=Go(Tt(n,e,i)),a=Go(Tt(t,i,n)),o=Go(Tt(t,i,e));return!!(s!==r&&a!==o||s===0&&Vo(n,t,e)||r===0&&Vo(n,i,e)||a===0&&Vo(t,n,i)||o===0&&Vo(t,e,i))}function Vo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Go(n){return n>0?1:n<0?-1:0}function Yx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xr(n,e){return Tt(n.prev,n,n.next)<0?Tt(n,e,n.next)>=0&&Tt(n,n.prev,e)>=0:Tt(n,e,n.prev)<0||Tt(n,n.next,e)<0}function Zx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zf(n,e){let t=new pc(n.i,n.x,n.y),i=new pc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function cf(n,e,t,i){let s=new pc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function pc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $x(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Wi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];uf(e),hf(i,e);let a=e.length;t.forEach(uf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,hf(i,t[l]);let o=Dx.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function uf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function hf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var hr=class n extends je{constructor(e=new Ti([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Kx,v,_=!1,S,T,R,L;d&&(v=d.getSpacedPoints(u),_=!0,f=!1,S=d.computeFrenetFrames(u,!1),T=new P,R=new P,L=new P),f||(m=0,p=0,g=0,x=0);let Y=o.extractPoints(c),M=Y.shape,A=Y.holes;if(!Wi.isClockWise(M)){M=M.reverse();for(let b=0,W=A.length;b<W;b++){let D=A[b];Wi.isClockWise(D)&&(A[b]=D.reverse())}}let $=Wi.triangulateShape(M,A),F=M;for(let b=0,W=A.length;b<W;b++){let D=A[b];M=M.concat(D)}function G(b,W,D){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),b.clone().addScaledVector(W,D)}let X=M.length,te=$.length;function Q(b,W,D){let U,C,q,j=b.x-W.x,w=b.y-W.y,E=D.x-b.x,H=D.y-b.y,ne=j*j+w*w,ie=j*H-w*E;if(Math.abs(ie)>Number.EPSILON){let re=Math.sqrt(ne),we=Math.sqrt(E*E+H*H),ye=W.x-w/re,Ce=W.y+j/re,De=D.x-H/we,Pe=D.y+E/we,J=((De-ye)*H-(Pe-Ce)*E)/(j*H-w*E);U=ye+j*J-b.x,C=Ce+w*J-b.y;let me=U*U+C*C;if(me<=2)return new Me(U,C);q=Math.sqrt(me/2)}else{let re=!1;j>Number.EPSILON?E>Number.EPSILON&&(re=!0):j<-Number.EPSILON?E<-Number.EPSILON&&(re=!0):Math.sign(w)===Math.sign(H)&&(re=!0),re?(U=-w,C=j,q=Math.sqrt(ne)):(U=j,C=w,q=Math.sqrt(ne/2))}return new Me(U/q,C/q)}let ee=[];for(let b=0,W=F.length,D=W-1,U=b+1;b<W;b++,D++,U++)D===W&&(D=0),U===W&&(U=0),ee[b]=Q(F[b],F[D],F[U]);let ae=[],le,fe=ee.concat();for(let b=0,W=A.length;b<W;b++){let D=A[b];le=[];for(let U=0,C=D.length,q=C-1,j=U+1;U<C;U++,q++,j++)q===C&&(q=0),j===C&&(j=0),le[U]=Q(D[U],D[q],D[j]);ae.push(le),fe=fe.concat(le)}for(let b=0;b<m;b++){let W=b/m,D=p*Math.cos(W*Math.PI/2),U=g*Math.sin(W*Math.PI/2)+x;for(let C=0,q=F.length;C<q;C++){let j=G(F[C],ee[C],U);k(j.x,j.y,-D)}for(let C=0,q=A.length;C<q;C++){let j=A[C];le=ae[C];for(let w=0,E=j.length;w<E;w++){let H=G(j[w],le[w],U);k(H.x,H.y,-D)}}}let _e=g+x;for(let b=0;b<X;b++){let W=f?G(M[b],fe[b],_e):M[b];_?(R.copy(S.normals[0]).multiplyScalar(W.x),T.copy(S.binormals[0]).multiplyScalar(W.y),L.copy(v[0]).add(R).add(T),k(L.x,L.y,L.z)):k(W.x,W.y,0)}for(let b=1;b<=u;b++)for(let W=0;W<X;W++){let D=f?G(M[W],fe[W],_e):M[W];_?(R.copy(S.normals[b]).multiplyScalar(D.x),T.copy(S.binormals[b]).multiplyScalar(D.y),L.copy(v[b]).add(R).add(T),k(L.x,L.y,L.z)):k(D.x,D.y,h/u*b)}for(let b=m-1;b>=0;b--){let W=b/m,D=p*Math.cos(W*Math.PI/2),U=g*Math.sin(W*Math.PI/2)+x;for(let C=0,q=F.length;C<q;C++){let j=G(F[C],ee[C],U);k(j.x,j.y,h+D)}for(let C=0,q=A.length;C<q;C++){let j=A[C];le=ae[C];for(let w=0,E=j.length;w<E;w++){let H=G(j[w],le[w],U);_?k(H.x,H.y+v[u-1].y,v[u-1].x+D):k(H.x,H.y,h+D)}}}V(),N();function V(){let b=s.length/3;if(f){let W=0,D=X*W;for(let U=0;U<te;U++){let C=$[U];K(C[2]+D,C[1]+D,C[0]+D)}W=u+m*2,D=X*W;for(let U=0;U<te;U++){let C=$[U];K(C[0]+D,C[1]+D,C[2]+D)}}else{for(let W=0;W<te;W++){let D=$[W];K(D[2],D[1],D[0])}for(let W=0;W<te;W++){let D=$[W];K(D[0]+X*u,D[1]+X*u,D[2]+X*u)}}i.addGroup(b,s.length/3-b,0)}function N(){let b=s.length/3,W=0;B(F,W),W+=F.length;for(let D=0,U=A.length;D<U;D++){let C=A[D];B(C,W),W+=C.length}i.addGroup(b,s.length/3-b,1)}function B(b,W){let D=b.length;for(;--D>=0;){let U=D,C=D-1;C<0&&(C=b.length-1);for(let q=0,j=u+m*2;q<j;q++){let w=X*q,E=X*(q+1),H=W+U+w,ne=W+C+w,ie=W+C+E,re=W+U+E;Z(H,ne,ie,re)}}}function k(b,W,D){l.push(b),l.push(W),l.push(D)}function K(b,W,D){de(b),de(W),de(D);let U=s.length/3,C=y.generateTopUV(i,s,U-3,U-2,U-1);ce(C[0]),ce(C[1]),ce(C[2])}function Z(b,W,D,U){de(b),de(W),de(U),de(W),de(D),de(U);let C=s.length/3,q=y.generateSideWallUV(i,s,C-6,C-3,C-2,C-1);ce(q[0]),ce(q[1]),ce(q[3]),ce(q[1]),ce(q[2]),ce(q[3])}function de(b){s.push(l[b*3+0]),s.push(l[b*3+1]),s.push(l[b*3+2])}function ce(b){r.push(b.x),r.push(b.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Jx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new va[s.type]().fromJSON(s)),new n(i,e.options)}},Kx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-h),new Me(f,1-g),new Me(x,1-d)]:[new Me(o,1-l),new Me(u,1-h),new Me(p,1-g),new Me(m,1-d)]}};function Jx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xa=class n extends fc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ya=class n extends je{constructor(e=new Ti([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(a,2));function c(u){let h=s.length/3,f=u.extractPoints(t),p=f.shape,g=f.holes;Wi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let y=g[m];Wi.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=Wi.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let y=g[m];p=p.concat(y)}for(let m=0,d=p.length;m<d;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,d=x.length;m<d;m++){let y=x[m],v=y[0]+h,_=y[1]+h,S=y[2]+h;i.push(v,_,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return jx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function jx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ii=class n extends je{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,f=new P,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let y=[],v=d/i,_=0;d===0&&a===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let T=S/t;h.x=-e*Math.cos(s+T*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+T*r)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-v),y.push(c++)}u.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let v=u[d][y+1],_=u[d][y],S=u[d+1][y],T=u[d+1][y+1];(d!==0||a>0)&&p.push(v,_,T),(d!==i-1||l<Math.PI)&&p.push(_,S,T)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fr=class n extends je{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new P,h=new P,f=new P;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,y=(s+1)*p+g;a.push(x,m,y),a.push(m,d,y)}this.setIndex(a),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var si=class n extends je{constructor(e=new pa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new Me,u=new P,h=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(p,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),d()}function m(v){u=e.getPointAt(v/t,u);let _=a.normals[v],S=a.binormals[v];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,L=Math.sin(R),Y=-Math.cos(R);l.x=Y*_.x+L*S.x,l.y=Y*_.y+L*S.y,l.z=Y*_.z+L*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let S=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),R=(s+1)*v+_,L=(s+1)*(v-1)+_;g.push(S,T,L),g.push(T,R,L)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)c.x=v/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new va[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Wo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var dr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends dr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=e,o=2*t-i;break;case lh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:a=e,l=2*i-t;break;case lh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let S=0;S!==o;++S)r[S]=d*a[u+S]+y*a[c+S]+v*a[l+S]+_*a[h+S];return r}},vc=class extends dr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},gc=class extends dr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wo(t,this.TimeBufferType),this.values=Wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wo(e.times,Array),values:Wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case Zo:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Qx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ul,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Zo;var vs=class extends qn{};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Yo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends qn{};xc.prototype.ValueTypeName="color";var yc=class extends qn{};yc.prototype.ValueTypeName="number";var _c=class extends dr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)_t.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends qn{InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.DefaultInterpolation=Zo;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends qn{};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Yo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends qn{};Mc.prototype.ValueTypeName="vector";var bc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},ey=new bc,wc=class{constructor(e){this.manager=e!==void 0?e:ey,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gt=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uc="\\[\\]\\.:\\/",ty=new RegExp("["+Uc+"]","g"),Fc="[^"+Uc+"]",ny="[^"+Uc.replace("\\.","")+"]",iy=/((?:WC+[\/:])*)/.source.replace("WC",Fc),sy=/(WCOD+)?/.source.replace("WCOD",ny),ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),ay=new RegExp("^"+iy+sy+ry+oy+"$"),ly=["material","materials","bones","map"],Ec=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ty,"")}static parseTrackName(e){let t=ay.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ly.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Ec;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i_=new Float32Array(1);var _a=class{constructor(e,t,i=0,s=1/0){this.ray=new or(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Sc(e,this,i,t),i.sort(ff),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Sc(e[s],this,i,t);return i.sort(ff),i}};function ff(n,e){return n.distance-e.distance}function Sc(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Sc(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"161"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="161");var cy=new Gr(-1,1,1,-1,0,1),Nc=class extends je{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},uy=new Nc,wn=class{constructor(e){this._mesh=new He(uy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var mr=n=>new Oe(n),hy=new P(.118,.262,-1).normalize(),Ee={uTime:{value:0},uZoom:{value:0},uCam:{value:new P},uHillX:{value:5},uLow:{value:0},uRain:{value:0},uSnow:{value:0},uCloud:{value:0},uSun:{value:0},uDay:{value:0},uWarm:{value:0},uFrost:{value:0},uHeat:{value:0},uFlash:{value:0},uLit:{value:1},uPhase:{value:new Me(1,0)},uGreen:{value:new P(1,1,1)},uPtr:{value:new Je(0,0,0,0)},uShock:{value:new Je(0,0,-99,0)},uCalm:{value:0},uBlast:{value:[0,1,2,3].map(()=>new Je(0,0,-99,0))},uBlastOn:{value:0},uSpark:{value:new Je(0,0,-40,0)},cSpark:{value:new Oe(1,.62,.3)},uAmb:{value:new Oe(1,1,1)},cClk:{value:mr(8327705)},uNoise:{value:null},uMoon:{value:hy},cMoon:{value:mr(16771528)},cGlow:{value:mr(9413542)},cMist:{value:mr(4939880)},cZen:{value:mr(726300)},cInk:{value:mr(857369)}};function Bf(){let e=new Uint8Array(262144),t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<e.length;r++)e[r]=i()*255;let s=new Zi(e,256,256);return s.wrapS=s.wrapT=Or,s.magFilter=s.minFilter=Rt,s.needsUpdate=!0,s}var Of=`
uniform float uTime,uHillX,uLow,uRain,uSnow,uCloud,uSun,uDay,uWarm,uFrost,uHeat,uFlash,uLit; uniform vec2 uPhase; uniform vec4 uPtr,uShock; uniform float uCalm; uniform vec4 uBlast[4]; uniform float uBlastOn; uniform vec4 uSpark; uniform vec3 cSpark; uniform vec3 uGreen; uniform vec3 uAmb,cClk; uniform vec3 uCam,uMoon,cMoon,cGlow,cMist,cZen,cInk; uniform sampler2D uNoise;
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoise,(i+f+.5)/256.).r; }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n2(p); p=p*2.03+17.; a*=.5; } return s; }
float terrain(vec2 p){
  float h=.22*sin(p.x*.35+1.3)*cos(p.y*.3)+.1*sin(p.x*.9+p.y*.7);
  h+=2.4*smoothstep(-14.,-62.,p.y);
  vec2 d=vec2(p.x-uHillX,p.y+42.);
  return h+4.3*exp(-(d.x*d.x/190.+d.y*d.y/150.));
}
// Steady breeze, plus a gust front that rolls across the whole field every eight seconds or so.
// Each clash of swords throws a ring of wind across the field, on top of (and through) the breeze.
float blast(vec2 p){ float s=0.; if(uBlastOn>.5) for(int i=0;i<4;i++){ float st=uTime-uBlast[i].z,fr=length(p-uBlast[i].xy)-st*27.; s+=uBlast[i].w*step(0.,st)*exp(-st*.55)*exp(-fr*fr/(fr>0.?3.:34.)); } return s; }
float gust(vec2 p){ float b=smoothstep(.36,.78,fbm(p*vec2(.14,.22)-vec2(uTime*.95,uTime*.12)));
  float r=fract((uTime*7.4-p.x-p.y*.4+5.*n2(p*.16+3.))/60.); return (b*.72+.72*smoothstep(0.,.07,r)*exp(-r*4.6))*(1.-.88*uCalm)+blast(p)+max(-uCalm,0.)*(1.05+.7*n2(p*.22-vec2(uTime*2.6,uTime*.4))); }
vec3 mistCol(vec3 rd){ float m=max(dot(rd,uMoon),0.)*(1.-.12*uCloud); return mix(cMist*.62,cGlow,.75*pow(m,7.))+cMoon*.22*pow(m,40.)+cGlow*uFlash*.5+cSpark*uSpark.w*.42*exp(-(1.-dot(rd,normalize(uSpark.xyz-uCam)))*95.); }
vec3 applyMist(vec3 c,vec3 w){ c*=uAmb*(1.+uFlash*1.6); vec3 sv=w-uSpark.xyz; c*=1.+cSpark*uSpark.w*9./(1.+dot(sv,sv)*.02);
  vec3 v=w-uCam; float d=length(v); float f=1.-exp(-pow(d*.0245,1.45));
  f=clamp(f+ (.34+.2*max(uRain,uSnow))*smoothstep(6.,26.,d)*exp(-max(w.y+.2,0.)*.55),0.,1.);
  return mix(c,mistCol(v/d),f*.97);
}
`,Pn=(n,e,t=Ee.uHillX.value)=>{let i=(s,r,a)=>(a=Math.min(1,Math.max(0,(a-s)/(r-s))),a*a*(3-2*a));return .22*Math.sin(n*.35+1.3)*Math.cos(e*.3)+.1*Math.sin(n*.9+e*.7)+2.4*i(-14,-62,e)+4.3*Math.exp(-((n-t)**2/190+(e+42)**2/150))};function ht(n){let e=!!n.transparent,t=n.blending===ln,i=new $e({...n,uniforms:{...n.uniforms||{}},vertexShader:Of+n.vertexShader,fragmentShader:Of+n.fragmentShader.replace(/}\s*$/," vec4 q_=gl_FragColor; gl_FragColor=(q_.r>=0.&&q_.g>=0.&&q_.b>=0.&&q_.a>=0.)?min(q_,vec4(40.)):vec4(0.);"+(e?"":" gl_FragColor.a=clamp(35./(700.-gl_FragCoord.z*699.95)/60.,0.,1.);")+" }")});return e&&(i.blending=Zt,i.blendSrc=ds,i.blendDst=t?wt:kn,i.blendSrcAlpha=xs,i.blendDstAlpha=wt),Object.assign(i.uniforms,Ee),i}var Xn=n=>()=>(n=n*16807%2147483647)/2147483647;function $r(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new je,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=kf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);let g=kf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function kf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new jt(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);o.setComponent(f+h,g,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var zc=(n,e,t)=>{let i=new je;return i.setAttribute("position",new Se(n,3)),i.setAttribute("g",new Se(e,4)),i.setIndex(t),i.computeVertexNormals(),i.toNonIndexed()};function Kr(n,e,t,i,s=0,r=44){let a=[],o=[],l=[],c=n.length;return n.forEach(([h,f],p)=>{for(let g=0;g<=r;g++){let x=Math.PI/2+(g/r-.5)*Math.PI*2,m=i?0:.0035*Math.sin(x*7+f*1.3+t)+.0025*Math.sin(x*13-f*2.1);if(a.push(e+Math.cos(x)*(h+m)-s*(f-2.85),f,Math.sin(x)*(h+m)),o.push(f,(g/r-.5)*Math.PI*2*n[0][0],t,i),p<c-1&&g<r){let d=p*(r+1)+g;l.push(d,d+r+1,d+1,d+1,d+r+1,d+r+2)}}}),zc(a,o,l)}function _s({L:n,h:e,d:t,x:i=0,y:s=0,z:r=0,up:a=0,seed:o=0,kind:l=0,n:c=1,b:u=.018,flare:h=0,roof:f=0,stand:p=!1}){let g=e/2,x=t/2,m=f?[[x,-g],[x,-g+.05],[0,g],[-x,-g+.05],[-x,-g]]:[[x,-g+u],[x,g-u],[x-u,g],[-x+u,g],[-x,g-u],[-x,-g+u],[-x+u,-g],[x-u,-g]],d=[],y=0,v=(_,S)=>{let T=_*n/2+Math.sign(_)*Math.pow(Math.abs(_),8)*h*S[1]/g,R=S[1]+a*Math.pow(Math.abs(_),2.6);return p?[i+S[1],s+T,r+S[0]]:[i+T,s+R,r+S[0]]};m.forEach((_,S)=>{let T=m[(S+1)%m.length],R=[],L=[],Y=[],M=Math.hypot(T[0]-_[0],T[1]-_[1]);for(let A=0;A<=c;A++){let z=A/c*2-1;if(R.push(...v(z,_),...v(z,T)),L.push(z*n/2,y,o,l,z*n/2,y+M,o,l),A<c){let $=A*2;p?Y.push($,$+1,$+2,$+1,$+3,$+2):Y.push($,$+2,$+1,$+1,$+2,$+3)}}y+=M,d.push(zc(R,L,Y))});for(let _ of[-1,1]){let S=[],T=[],R=[];m.forEach(L=>{S.push(...v(_,L)),T.push(L[0],L[1],o,l===3?3:5)});for(let L=1;L<m.length-1;L++)_>0!==p?R.push(0,L+1,L):R.push(0,L,L+1);d.push(zc(S,T,R))}return d}function Hf(){let n=[],e=[];for(let t=0;t<=22;t++){let i=t/22;e.push([.262-.05*i+.008*Math.sin(i*3.14),.2+i*5.2])}for(let t of[-1,1]){let i=t*2.15,s=t*.035;n.push(Kr(e,i,t*3.7+9,0,s),Kr([[.284,.24],[.29,.27],[.283,.98],[.274,1],[.256,1]],i,t+20,1,s),Kr([[.292,.86],[.3,.865],[.3,.905],[.29,.91]],i,t+30,1,s)),n.push(Kr([[.5,-.1],[.5,.06],[.47,.15],[.4,.22],[.31,.255],[.2,.26]],t*2.245,t+2,2),Kr([[.215,5.3],[.3,5.33],[.315,5.36],[.315,5.41],[.29,5.44],[.1,5.44]],i,t+5,0,s));for(let r of[-1,1])n.push(..._s({L:.2,h:.075,d:.25,x:t*2.09+r*.31,y:4.735,seed:t*2+r*.7+40,flare:-r*0}),..._s({L:.17,h:.05,d:.24,x:t*2.09+r*.3,y:4.375,seed:t*3+r+50}))}return n.push(..._s({L:5.95,h:.3,d:.2,y:4.55,seed:1.3,n:4}),..._s({L:.72,h:.34,d:.17,y:5.07,seed:4.1,stand:!0})),n.push(..._s({L:6.5,h:.3,d:.38,y:5.59,up:.3,seed:6.6,n:36,flare:.07,b:.022}),..._s({L:7,h:.17,d:.5,y:5.83,up:.345,seed:8.2,n:36,flare:.06}),..._s({L:7.22,h:.2,d:.68,y:6.01,up:.36,seed:11,n:36,flare:.05,kind:3,roof:1})),$r(n)}function Vf(){let n=t=>new P(t*2.02,4.2-.42*(1-t*t),.2),e=[];for(let t=0;t<3;t++){let i=[];for(let s=0;s<=110;s++){let r=s/55-1,a=r*31+t*2.0944,o=.046*(1.12-.35*Math.abs(r)),l=n(r);i.push(l.add(new P(0,Math.sin(a)*o,Math.cos(a)*o)))}e.push(new si(new Gn(i),220,.047,7))}return $r(e)}var Sa=(()=>{let n=new Image,e=new Bt(n);return e.colorSpace=Ot,e.generateMipmaps=!0,n.onload=()=>{e.needsUpdate=!0},n.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAADQCAAAAADdOTuRAAAOm0lEQVR4Xu1beXhURRKvOZKQSUgiSQiQcEREiAorK0YOAVkERAE/8AB1UURARAEVFPHCXeVSObxAREQQURAQZEVX5ZAgq4Qb5EgwQggRyEXIPZlJ+3VVv5n33rz35j0w/+w3vz8g87q7qqu7urq6uhoghBBCCOGvwg+M1a5u/VdR08BSxhgre7j+OIzlDBhbHlFfLFrWEYefEuuLw2ZiwLKvrCcOwwUDdrZz/XBwVUgc3A9a4mA3WbvyG6liWCOTTQhmGcAXPrInLDEwjahKaYysTYJpCSp+lPpy1nSnLA0RHBV0vXn1xMAt6B70WGLg1K4d2dt95vdKRVlz8WsV/z+8VevWqS1aJMTF1BZmbV9zRJ+nTbvIdrQtsNxjx3NycnKqeJWoLsuaUVVWVOSMaqycu41j8y2JBQBPSDrD6vJ3Z2SeErZID9mNrTKI/kOXmCZWWGUAQ60xqGtjmcNGSxzKRusw0JlkAIjJ6KDfqerymlp3rbu21n2xuLgo/7cTuqtPnwEkZ6QGcli/K/dUbmm51/SAGDCAxPVdoWTHzkPnClzxU29Hkuda1pgmbQIRT/VwUDXbKZqRF0y0uiR0J/qVyr3AFtXIaAQQOqZCjcfpwzfFAM6Epk2aNklOTm4aG2WDmrxjG74sNOi0bg/Cmsfba901FZWVTlfKjYuoXnUVczUIoOZd8Iz1mXm72soy2Bh0pALQ5pwVBuyf1mc27XcrHH7WZaA7yUfT191s3K3yQrfHW1vrri0/f2q/blWDwQtfohLcW1FaeL7g3MWyu7oBjPys2vqwqGD7gDF2fsU6Dw3W177iVmWMFVlzLrQRtnRhPwf8jTabcpll+jdfdMOlRi27xusQMIf1JMAkqm1r2KzVVd3c/MuyjvGRriY93yxjrHD79L7RmuSMFdjusDuGLaGG61ikKy4uLkbXk/L89NnKsgAmWgzim7dISUlulhDfKMqcjD4UvT5HbciVDJo/0jSlVUurZOX4ecgfRp1yFVlZXZo4nqBkoBzRyueN2JvC1Sr1Vc/BjOeMpt39695DeacLaqpsERGL+iLDrKmuhjExsbGxMTENGzZ0nR+zIUg/emdpSP7DQ71H5jDG3pY1Timhik/KCdpNHEOd4wqp5YU1T6Tj+ZgV8XFN5QZ8vmxIB9ACdHcxNXRypB5kdQdn93ACtKtFGqOwdAH/c02Yv+Zr1JGCtpY52FqJVfkqUviKCDyAPzaE+8g5thKHUymWORBs927n7fOF4nUkcrLdq0kBfcpqdWkc7l6EzfuL1i2JGhvqp/ag+HTmukvisA+bvy+1jRHUuCrFio9SAKC43yVw6IQES3yukE2cEb6I7rqZZS0dwBWqvdgrmHearhHUBbnXLwJAZJteD06d97lXiCBwaqIDgEaR4ztxAjKNx0XDqpIqJWE/tsZBolhufLXIJscEnqX+HtIjjvjeBhNkFVZeYYIwwf4xtXvX6R8DDXh7geOA7HteH7McnqRWPzgBhvymI0TVj1O4/t8iL677QNIvCdq203Y6mVc4kV7C/eN+fa5NiY+010aRE5V5sqqy4MyZnCxxIl87RN7t/HHBzCnHPdirC+2UAu+mvt6gGobUGqWIq5OCjtNQtHGe21QVDxKhhur26mkqCrbqRpICPaUmtIcYiEOPHy3RiZEhK6CKAhNoxX4YICiaPsZwJvw2FQDeV6uBYhNS43mqvUVm+AU2UEkSQPzDJccXjewgdTSpTMWhKk1fi2ZNwbKszlyBwBabEB8fGxsbGxfXICxdBCRKWSwpX8WujC/Rr54yS9XNAzfpnHlsuG0xdv4quOdo9uliyZbp4xhXUvsmdYXZ2prkXEEVizoAhB01ICvHGgdAnLqy+2otDmFrqWFxR17aU2U9dfE6ACTsUhW/p8EgbB1VKrmRCmfq05ShdCFuqdHLlbWlM4/MVIStGox0c/uLCJnjI1mQ92IeS47jxdULfy2qDI+MjE6MdtSU52f/Uiv6etsCeWzjcHuVCI1ezKcubG7iV7HxtKufWPEo1zuyzPpRTeeIY34p5ivpO14rp7Kq5xRbX4Nbxo/rL51fxpECaOsHwtZjMbnP5S+pXLy2u2nb2mR0jTIaqwSJatpvmLxy7xEtP+aKjpPXdjfoHcAIEtKwTgD85+SSkn1BmloPSFiJvnP9sdZ3ghVvBiO0YD6aZpkBhZoDD5KGsCJBeX0zuIgM6F/TsCJBKVKV7hFMwgqDkjpOVD9yc/k4zdfZ3y+fji6+YowFW41qWBki2AwAr9ajAJDsYTPqkz7AKwPrl34IIYQQQgghhBDC/zE0g4Ip0Vn9usQf+eJ8fQk+y4N+dPkYXQbW8rwCQGFxxthUHQ4JF/ZMjLkc8UTwjDEKfwUg+gJjF+ddRtYgv88lBIQeCXN5WekU4+iiEUTyJGPvatdKpWDVd+aj4Wr8V0igdy39CZUfCojSmsUzRGCXXn0pnrzSLEEVXGeJAcXAtPC2EPHeS+Mgrj8O6F9sJonMwfxLGiSbuNCknB9I8kfZ/HhPiDDuUkToSo2l7MN9LP/pgEhzZ8EA8+6sgrTUK24KXPzHty4VEdsF4rDFmLjmOfl6uv78eA+1reRhln6LVYQkDaMYjDXQDVGpb+Qz8fcDKiILSYK3rEsQfie2edkXIaUIzjyVCT1NlI8ZM9DCAOzZfp+hGSOmU3VlMZ4+/8O6BHijV/eYFJxLly7aC5SkKIQHxy1LkIK3Sj4rF5crBFinWnWj8Lv5AFj/9uKODSfvtG+BiisFtketpxQI1rVWaqRzvcmcMzCuN94RDZLKB4v+n8GrOzkolL3O7AiFdaMbei/amPVSs8Yi16tK3CnIQMF4C+Y0UXate5MgZPtaCHBfYEcfxaK1QSSQ5XgVbPJfSr7T9wI2nCjM3YzPAulQFi4m27s6tUttFOUuz8vek2vA0D76vOgvY9mYBtBJZNt9p2VRKEuhelLXiTso/QKR85YkvRZi5/mqlt8HkCbSGk6rMm7AeWXv0bN0M153DzXIj0mTNmPGnmqVR51y+zbmsNa9R/5r2baTwa7XdqUbDNSgE5K00oChc9Tn2SXbcs1efDHPCwbhzAbTlberO3jdG4PkRTNvsTK3YLXiOlWF6/7nnzRWxvUkMlv2RYGaXYunDLu5bSM7LFEWLDPSX/vL/g7jPWgLZeO6nc8P6rcDvy300ZmirCOS2/QwWHIe93tmcmG7jvUnNu15GnM0KO3En7R1l5JBsOS+9iex/icwne3HHbShlMfChBLSDbw/C7iDjEHejOHB/NYk1NEt4eA8yYrw+iucx8Y5hINBSub38CMlHatc9VDgbbcajm24LPkuOZex6mG8PEI4pJFYOZa4yTI6pQxVU/Hz6bxxBeaOD2KM1d2NRFcjTUqf4vadMbbAP9bfCAnNvAXqg+JS75BSFfLi+aGM4aUsPCzIlU6WDOZ8+kI3McZIxvH9hCrdgM128Kl9B/8k72Kxb073igQP4dCaeCMShiqeI05hw4jSrQDwBv5FW+sRHwNWdg9+6UtfsoJ1X3SuTkr5/Zbafc6vP/AvTLZMoaVIy6Xuaf4plSoeCMrgOayHS7T1hE+Pi57y9PCX8G9M7RZeUQ+RFM/Xm5OM7KFgDGivPRNr7zbzsH8YGGsD8Ar+xklFNWZboZ+oMgIAiJm2o5Q4bjS5okmUfchO7L0op84Y6y0NEa/WjkZoGAhHllVfAyI35aSmBJmMeTb2AhilToTxYwjADPzFCbyLfxVHAFwhclQz7bASP2qn2sf8yMtytqh6LccQgNkSgyaUAoBOpTgvsmHi3ObR3jCj9urSPkNJWN0B5kgMRD4OegaRYmc9DNOIBC3EALQs1uBQumXW4GZoLBhrBvChYNCRfINtRETyvm8Sr4P0TMUdyl3Ru2/hiGvEzspzoHg2B6WOQIRIjhOeu1NsFXMFp056ekpKyOHJfHOgXFD7M1vquI0k71JYDPa9ROh+anXwEfqfcnU1YEPVcP808zaNs28S39cop468Xna2qUTDRntPLfnbXHd1ZfAyZvQ+lY4KtGDPdvVTuZMoi6Oz0cm50xuzr1JyF84pwilzEXf7s6wA4GdkQPmjmH9pHmd3+L20NkQAcVDxkOlWmWhsrnnqAHCS1a2QHpvd7iPv2ap6eiFfoUEcFo5x1/o6wYXP70k/JyKD6lWL+zjUTkkXPskYSmTs0+ASbGLbpIRDtC9u0jwyQNq5jOP3LU/7nBis0WSQLH+fMJExr4gHTsY2F9EooL1iei/PQAqTiTRqFR7yZPgOftCOE5qDNa6nXm0HAAdZuOt1R4D2CJ1zYfhZxpb7FhhuHROQknB703y89NPbKaahDPD43Hj3UoDh+weI3qEVeAPzwMQ5vzsA3/YBivXTjMTMS1llKnA9YCyTTBA9OcRQUASJMFsa4mx9HSklCT7QrmGnEzFFPBLIsmJifg80DQshjhJX9aMrTqKvXGj+k04dGcfheOAr/AV/oMJsn4wjA4ONziwcUnypQi6B7CiVgd/DyQulCMFA3P3mTzpc8ttyEG6uIms4omkzvyMt7QN6KU7XkID0IqkxnZBl6WxtxQBIr3wRiZXM8/uXU3qiLyYyPdlYvVkih7+Koiq06/by16XojTrndxZ98+x95/7O0ilQI+xAELmUVJ6EKiE9DeDve6UncIokPZdGVrYiBiY/zoow6SQ8/JzDqZW54hU86xNHTz4ClfcGLgvMtdVCmhiDx6jwI/IkfIgUJ5j7lW3vCzhBq9K1ZeAvYRhjFHQE6PGp73ED4g4qnqbq3Bh1YEH/ZkRE1MXDsECsQQYB5n6AMmnZq//WUzwj2ao3hjHoDwVG6ToK346Qo9ccAH4hndNNXm/Ok141Qk7xwiVH/MeAgXA/9O/PWuyQvw2UoZd0TmEGrQHE8zzaajThmLZT+7F2+CiRGb1TfwoAIBkDCFopzSaQPjOjlK1Xv3BQoXkWY9XdTFDTQcBrvIDDgqt5eK6Zo3QIIYQQQggy/AkcmS4nhP2kYwAAAABJRU5ErkJggg==",e})(),Ta=`uniform sampler2D uHono;
  float wh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*43.); }
  float wn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+vec2(1,1)),f.x),f.y); }
  float wf(vec2 p){ return .53*wn(p)+.27*wn(p*2.03+7.1)+.13*wn(p*4.1+13.7)+.07*wn(p*8.3+29.3); }
  vec3 timber(vec4 g,vec3 P,out float h,out float gl){ float px=length(fwidth(g.xy)),fine=smoothstep(.016,.003,px),mid=smoothstep(.09,.018,px); vec2 q=g.xy+g.z*vec2(3.17,7.73); h=0.; gl=.25;
    if(g.w>4.5){ vec2 c=g.xy-vec2(.03,-.02)+.02*vec2(wn(g.xy*9.),wn(g.xy*9.+5.)); float r=length(c),a=atan(c.y,c.x),ring=.5+.5*sin(r*150.+3.*wn(g.xy*14.)),sp=smoothstep(.06,.0,abs(sin(a*2.5+g.z))*r*4.)*step(.02,r); vec3 w=mix(vec3(.17,.125,.09),vec3(.40,.31,.22),ring*mid+.5*(1.-mid)); h=ring*.2*mid-sp; gl=.05; return w*(1.-.8*sp*mid); }
    if(g.w>2.5){ float s=wf(q*vec2(2.4,9.)),st=wn(vec2(q.x*26.,q.y*1.4)); vec3 c=mix(vec3(.035,.04,.046),vec3(.075,.105,.098),smoothstep(.5,.75,s*.7+st*.35)); h=s*.4; gl=.35; return c; }
    if(g.w>1.5){ float s=wf(P.xz*9.+P.y*7.),k=wn(vec2(atan(P.z,abs(P.x)-2.245)*40.,P.y*90.)); vec3 c=mix(vec3(.15,.155,.165),vec3(.34,.345,.35),s)*(.8+.35*k*fine+.17*(1.-fine)); float moss=smoothstep(.42,.66,wf(P.xz*5.+3.)+.25*(1.-smoothstep(0.,.26,P.y))); h=s*.7+k*.3*fine; gl=.12; return mix(c,vec3(.055,.085,.03),moss*.75); }
    if(g.w>.5){ float s=wf(q*vec2(9.,5.)),sc=smoothstep(.66,.74,wn(q*vec2(3.,40.))); h=s*.12; gl=.7; return mix(vec3(.018,.018,.021),vec3(.10,.085,.07),sc*.5*mid+.25*smoothstep(.55,.8,s)); }
    // a knot every so often, with the grain flowing round it
    vec2 cs=vec2(1.15,.30),id=floor(q/cs),kp=(id+.3+.4*vec2(wh(id+3.),wh(id+8.)))*cs,kd=(q-kp)*vec2(1.,2.6); float kr=length(kd),kn=step(.62,wh(id+17.))*exp(-kr*kr*190.);
    float flow=wf(q*vec2(.75,3.2)),y=q.y*21.+flow*7.5+kn*4.2,band=.5+.5*sin(y*2.4),late=smoothstep(.35,.95,band),fib=wn(vec2(q.x*7.,q.y*170.)),fi2=wn(vec2(q.x*2.2,q.y*60.));
    float grain=mix(.5,late*.6+fi2*.4,mid); grain=mix(grain,grain*.72+fib*.28,fine);
    // seasoning cracks run with the grain
    float cl=abs(wn(vec2(q.x*.62,q.y*8.5))-.5),cw=smoothstep(.42,.70,wn(vec2(q.x*.9+9.,q.y*2.4))),crack=smoothstep(.030*cw+.001,.002,cl)*cw*mid;
    // lacquer, thinned by weather and gone in places: lower down, along cracks, round the knots
    float low=smoothstep(2.4,.9,P.y),wear=wf(q*vec2(1.3,4.6)+21.)+.16*crack+.14*kn+.10*low+.10*(late-.5)*mid,bare=smoothstep(.60,.70,wear);
    float tone=wf(q*vec2(.5,1.7)+40.); vec3 red=mix(vec3(.50,.060,.028),vec3(.80,.165,.060),tone)*(.70+.48*grain),old=mix(vec3(.17,.125,.095),vec3(.43,.335,.25),grain);
    vec3 c=mix(red,old,bare); c=mix(c,vec3(.10,.045,.03),kn*.8*mid); c*=1.-.88*crack; float run=wn(vec2(q.y*30.,q.x*.6)); c*=.80+.26*run; c=mix(c,c*vec3(.55,.56,.50),low*.5);
    // the dedication brushed on each post, facing whoever walks in
    if(abs(P.x)>1.8&&P.y<4.2&&P.y>2.2){ vec2 u=vec2(.5-g.y/.30,(P.y-2.62)/.66); if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ float t=texture2D(uHono,u).r*smoothstep(.75,.5,wear); c=mix(c,vec3(.02,.016,.016),t*.93); } }
    h=grain*.42*mid-crack*1.7-bare*.34-kn*.35; gl=mix(.62,.07,bare)*(1.-crack); return c; }
  vec3 bump(vec3 n,vec3 p,float h,float k){ vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a); float d=dot(a,r1); vec3 s=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(d)*n-k*s); }`;var Oc=(n,e={},t={})=>ht({uniforms:e,...t,vertexShader:"varying vec3 vN,vW,vP; varying vec2 vUv; void main(){ vP=position; vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vW,vP; varying vec2 vUv;
  vec3 env(vec3 d,float rough){ float m=max(dot(d,uMoon),0.); vec3 c=mix(cMist*.75,cZen*1.6,smoothstep(-.05,.6,d.y)); c=mix(c,cInk*.35,smoothstep(.03,-.25,d.y));
    c+=cGlow*.9*exp(-d.y*d.y*38.)*(.5+.5*m); c+=cMoon*(2.6*pow(m,mix(140.,14.,rough))*(1.-rough*.6)+.4*pow(m,6.)); return c; }
  ${n}`});function Ra(n,e,t,i=1,s=0){let r=new kt(1,1,40,3);r.translate(.5,0,0);let a=new He(r,ht({side:it,uniforms:{uL:{value:n},uH:{value:e},uA:{value:i},uS:{value:s},uC:{value:new Oe(t)}},vertexShader:`uniform float uL,uH,uA,uS; varying vec3 vW; varying float vB,vT; void main(){ float t=position.x; float g=.55+.6*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float ph=t*7.-uTime*4.2+uS;
   float a=uA*t*uL; vec3 p=vec3(t*uL*(.72+.22*g), position.y*uH*(1.-.35*t)-t*t*uL*(.75-.6*g)+a*.16*sin(ph), a*.16*cos(ph*.8+position.y*2.)); vB=cos(ph)*.5+.5; vT=t;
   vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"uniform vec3 uC; varying vec3 vW; varying float vB,vT; void main(){ vec3 c=uC*(.3+.95*vB)+cMoon*.05*vB; gl_FragColor=vec4(applyMist(c,vW),1.); }"}));return a.frustumCulled=!1,a}var fy=`
  // What polished steel would see: sky ahead, hazy moonlit air behind the viewer, dark field below.
  vec3 world(vec3 d,float r){ vec3 c=mix(cMist*.95,cZen*1.5,smoothstep(0.,.75,d.y));
    float cl=fbm(vec2(atan(d.x,d.z)*2.2,d.y*5.)+3.); c*=mix(1.,.55+.95*cl,1.-r*.7);
    c+=cGlow*(.75-.3*r)*exp(-pow((d.y-.06)*mix(7.,3.,r),2.)); c=mix(c,cInk*.7+cMist*.07,smoothstep(.02+.12*r,-.22-.2*r,d.y));
    float m=max(dot(d,uMoon),0.); return c+cMoon*(3.2*pow(m,mix(220.,10.,r))*(1.-.75*r)+.5*pow(m,5.)); }`,Aa=(n,e={})=>{let t=Oc(n,e,{side:it});return t.fragmentShader=t.fragmentShader.replace("vec3 env(",fy+`
  vec3 env(`),t};function Gf(){let n=new pt,e=.72,t=(B,k)=>{B.computeVertexNormals?.();let K=new He(B,k);return n.add(K),K},i=B=>{let k=-B/e;return-.034*k*k},s=150,r=15,a=[],o=[],l=[],c=[];for(let B of[1,-1]){let k=a.length/3;for(let K=0;K<=s;K++){let Z=K/s,de=-Z*e,ce=.0158*(1-.2*Z),b=Z>.945?(Z-.945)/.055:0,W=1-Math.pow(b,1.7);for(let D=0;D<=r;D++){let U=D/r,C=U*2-1,q=-.3,j=C,w,E,H,ne=.0037*(1-.28*Z)*(b?Math.max(.1,W):1);if(C<q){let re=(C+1)/(q+1);w=ne*(.74+.26*re),E=-.17,H=1}else{let re=(C-q)/(1-q);w=ne*Math.max(0,1-re)*(1+.28*re),E=.28+.16*re,H=1}j=-1+(C+1)*W;let ie=Math.hypot(E,H);if(a.push(i(de)+j*ce,de,B*w),l.push(E/ie,0,B*H/ie),o.push(C,Z),K<s&&D<r){let re=k+K*(r+1)+D,we=re+r+1;B>0?c.push(re,we,re+1,re+1,we,we+1):c.push(re,re+1,we,re+1,we+1,we)}}}}let u=new je;u.setAttribute("position",new Se(a,3)),u.setAttribute("uv",new Se(o,2)),u.setAttribute("normal",new Se(l,3)),u.setIndex(c),n.add(new He(u,Aa(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float u=vUv.x,t=vUv.y,L=t*.72,X=u*.0158;
    float below=smoothstep(-.315,-.285,u);
    // folded grain: long, slightly swirling lines along the blade
    vec2 g=vec2(L*34.,X*900.); g.y+=3.2*fbm(vec2(L*46.,X*190.)); float hada=n2(g)*.6+n2(g*vec2(2.1,2.3)+7.)*.4;
    // temper line: slow waves with small irregular teeth
    float wv=.36+.10*(fbm(vec2(L*22.,1.))-.45)*2.+.075*sin(L*118.+2.2*n2(vec2(L*30.,4.)))+.05*(n2(vec2(L*210.,9.))-.5);
    float ha=smoothstep(wv-.03,wv+.035,u), haze=exp(-pow((u-wv)/.075,2.)), mistUp=smoothstep(wv-.34,wv,u)*(1.-ha);
    n=normalize(n+vec3((hada-.5)*.05*below,(hada-.5)*.07*below+.018*sin(L*9.),0.)); vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),5.);
    vec3 ji=world(r,.34)*vec3(.80,.86,.92)*(.80+.34*hada), shinogi=world(r,.06)*vec3(.80,.85,.9);
    vec3 frost=world(r,.95)*1.05+cGlow*(.40+.10*n2(vec2(L*900.,X*5200.)));
    vec3 c=mix(shinogi,ji,below); c=mix(c,frost*.92,ha*.74); c+=cGlow*(.34*haze+.13*mistUp)*below; c*=1.-.28*ha*smoothstep(.55,1.,u)*(1.-smoothstep(.93,1.,u));
    // the groove cut along the upper flat
    float gr=smoothstep(-.87,-.82,u)*smoothstep(-.43,-.48,u)*smoothstep(.02,.03,t)*smoothstep(.80,.78,t); float gu=(u+.65)/.22;
    c=mix(c,world(reflect(-v,normalize(vN+vec3(-gu*.85,0.,0.))),.3)*vec3(.6,.65,.7)*(.55+.45*gu*gu),gr);
    c+=cMoon*(.15*exp(-pow((u+.30)/.045,2.))+.55*smoothstep(.975,1.,u))*(.5+.5*n2(vec2(L*14.,2.)))+f*cGlow*.5;
    c*=mix(.45,1.,smoothstep(.0,.035,t)); gl_FragColor=vec4(applyMist(c,vW),1.); }`)));let h=(B,k,K=0,Z=1)=>Aa(`uniform vec3 uC; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 q=vP*vec3(${Z}.); float a=n2(q.xy*900.+q.z*700.),b=n2(q.zx*900.+q.y*500.); n=normalize(n+vec3(a-.5,b-.5,a-b)*${K.toFixed(2)});
    vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),4.); vec3 c=(world(r,${k.toFixed(2)})*1.15+cMoon*.5*pow(max(dot(n,normalize(v+uMoon+vec3(-.5,.6,1.2))),0.),${(60-50*k).toFixed(1)})*(1.-${(k*.6).toFixed(2)}))*mix(uC,vec3(1.),f*.5); c+=uC*vec3(1.25,.95,.7)*(.03+.20*pow(max(dot(n,normalize(vec3(-.5,.5,.8))),0.),2.5))*step(.1,uC.r-uC.b); c*=.82+.3*a; gl_FragColor=vec4(applyMist(c,vW),1.); }`,{uC:{value:new Oe(B)}}),f=h(14199118,.38,.1),p=h(12159548,.5,.22),g=h(5986904,.62,.38),x=h(3421244,.42,.08),m=(B,k,K,Z,de,ce=1,b=8e-4)=>{let W=new Ti;W.absellipse(0,0,B-b,k-b,0,Math.PI*2);let D=new hr(W,{depth:K-b*2,bevelEnabled:!0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:40});D.rotateX(-Math.PI/2);let U=D.attributes.position;if(ce!==1)for(let C=0;C<U.count;C++){let q=1+(ce-1)*(U.getY(C)/K);U.setX(C,U.getX(C)*q),U.setZ(C,U.getZ(C)*q)}return D.translate(0,Z+b,0),t(D,de)},d=new Ti;[[-.0172,-.003],[-.0172,.003],[-.005,.0052],[.0172,.0012],[.0172,-.0012],[-.005,-.0052]].forEach((B,k)=>k?d.lineTo(...B):d.moveTo(...B));let y=new hr(d,{depth:.027,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2});y.rotateX(-Math.PI/2),y.translate(0,-.0275,0);let v=h(14199118,.36,.04);v.fragmentShader=v.fragmentShader.replace("vec3 r=reflect(-v,n);","float ln=sin((vP.x+vP.y*.7)*2300.); n=normalize(n+vec3(ln,ln*.7,0.)*.16*step(-.0165,vP.y)); vec3 r=reflect(-v,n);"),t(y,v);let _=(B,k=144)=>{let K=[];for(let Z=0;Z<k;Z++){let de=Z/k*Math.PI*2,ce=B*(1+.05*Math.cos(4*de)-.012*Math.cos(8*de));K.push(new Me(Math.cos(de)*ce,Math.sin(de)*ce*.95))}return K},S=new Ti(_(.0392));for(let B of[0,1,2,3]){let k=B*Math.PI/2+Math.PI/4,K=new $i;K.absellipse(Math.cos(k)*.0272,Math.sin(k)*.0258,.0074,.0031,0,Math.PI*2,!0,k+Math.PI/2),S.holes.push(K)}for(let B of[-1,1]){let k=new $i;k.absellipse(B*.0275,0,.0026,.0045,0,Math.PI*2,!0,0),S.holes.push(k)}let T=new hr(S,{depth:.003,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2,curveSegments:20});T.rotateX(-Math.PI/2),T.translate(0,.003,0),t(T,g);let R=new si(new Gn(_(.0396,72).map(B=>new P(B.x,.0046,B.y)),!0),220,.0027,12,!0);t(R,g);let L=new si(new Gn(_(.0362,72).map(B=>new P(B.x,.007,B.y)),!0),180,45e-5,8,!0);t(L,p);let Y=L.clone();Y.translate(0,-.0049,0),t(Y,p),m(.0212,.0122,.0017,7e-4,f),m(.0212,.0122,.0017,.0074,f);let M=.009,A=.252,z=.0168,$=.0112,F=B=>1-.085*Math.sin(Math.PI*Math.min(1,B*1.05));m(.0186,.0124,.0125,M,x),m(.019,.0128,.0016,M+.0112,p);let G=new Wn(1,1,A,72,60,!0),X=G.attributes.position;for(let B=0;B<X.count;B++){let k=X.getY(B)/A+.5,K=F(k);X.setXYZ(B,X.getX(B)*z*K,M+.012+k*A,X.getZ(B)*$*K)}t(G,Aa(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); vec2 q=vec2(atan(vP.x/.0168,vP.z/.0112)*.0142,vP.y)*720.; q.x+=.5*mod(floor(q.y),2.); vec2 id=floor(q),f=fract(q)-.5; float h=texture2D(uNoise,(id+.5)/256.).r; float R=.30+.2*h; float d=length(f); float dome=sqrt(max(0.,1.-d*d/(R*R)));
    n=normalize(n+vec3(f.x,f.y,0.)*1.5*step(d,R)); vec3 c=mix(vec3(.10,.09,.075),vec3(.60,.57,.49)*(.8+.3*h),smoothstep(0.,.5,dome)); float dif=.30+.8*max(dot(n,normalize(vec3(-.45,.55,.8))),0.);
    c=c*dif*(cGlow*1.35+.06)+world(reflect(-v,n),.6)*.16*dome; gl_FragColor=vec4(applyMist(c,vW),1.); }`));let te=10,Q=A/(2*te),ee=2*Q,ae=Aa(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; float e=abs(vUv.y*2.-1.);
    vec2 w=vec2(vUv.x*620.,vUv.y*9.); float rib=sin((w.y+abs(fract(w.x*.5)-.5)*2.)*6.2832)*.5+.5, th=sin(w.x*6.2832+w.y*3.)*.5+.5; n=normalize(n+vec3(th-.5,rib-.5,0.)*.28);
    vec3 base=mix(vec3(.006,.007,.009),vec3(.026,.028,.033),rib*.65+th*.35); float dif=.22+.95*max(dot(n,normalize(vec3(-.45,.55,.8))),0.); float sh=pow(max(dot(n,normalize(v+normalize(vec3(-.6,.7,.5)))),0.),18.);
    vec3 c=base*dif*(cGlow*3.2+.15)+cGlow*sh*.10*(.5+.5*th)+world(reflect(-v,n),.9)*.022; c*=1.-.6*smoothstep(.78,1.,e); gl_FragColor=vec4(applyMist(c,vW),1.); }`);for(let B of[1,-1]){let k=te*64,K=8,Z=[],de=[],ce=[];for(let W=0;W<=k;W++){let D=W/k,U=D*te*Math.PI*2,C=D*A,q=Re=>B*(Re-.4*Math.sin(2*Re)),j=Math.cos(U)**2,w=Math.pow(j,5),H=(Math.round(U/Math.PI)%2===0?1:-1)*B,ne=Q*(.97-.56*Math.pow(j,1.2)*1.14),ie=.0011+w*(H>0?.0023:6e-4),re=q(U),we=.002,ye=(q(U+we)-q(U-we))/(2*we),Ce=A/(te*Math.PI*2),De=Math.hypot(z*Math.cos(re),$*Math.sin(re)),Pe=Math.hypot(ye*De,Ce),J=ye*De/Pe,me=Ce/Pe;for(let Re=0;Re<=K;Re++){let oe=Re/K*2-1,ve=oe*ne,xe=re-me*ve/De*w,Fe=C+ve*(J*Math.sign(ye||1)*w+(1-w)),Le=ie+.001*(1-oe*oe)*(1+.8*w)-(Math.abs(oe)>.99?.0011+ie*.6:0),Ue=F(Math.min(1,Math.max(0,Fe/A)));if(Z.push(Math.sin(xe)*(z*Ue+Le),M+.012+Math.min(A,Math.max(0,Fe)),Math.cos(xe)*($*Ue+Le)),de.push(D*te/12,Re/K),W<k&&Re<K){let Be=W*(K+1)+Re;ce.push(Be,Be+1,Be+K+1,Be+1,Be+K+2,Be+K+1)}}}let b=new je;b.setAttribute("position",new Se(Z,3)),b.setAttribute("uv",new Se(de,2)),b.setIndex(ce),t(b,ae)}for(let B of[1,-1]){let k=new ii(1,40,24),K=k.attributes.position;for(let Z=0;Z<K.count;Z++){let de=K.getX(Z),ce=K.getY(Z),b=K.getZ(Z),W=1+.16*Math.sin(ce*11+de*4)+.1*Math.sin(de*13-ce*6);K.setXYZ(Z,(de*W+.5*Math.sin(ce*2.6))*.003,ce*.0165,b*W*.0021)}k.translate(0,M+.012+A*(B>0?.4:.62),B*($*.93+.0011)),t(k,f)}let le=M+.012+A;m(.0182,.0124,.0016,le-.0012,p);let fe=new ii(1,56,28,0,Math.PI*2,0,Math.PI/2),_e=fe.attributes.position;for(let B=0;B<_e.count;B++){let k=_e.getY(B),K=Math.hypot(_e.getX(B),_e.getZ(B))||1,Z=Math.pow(Math.max(0,1-k**3.4),.5)/K;_e.setXYZ(B,_e.getX(B)*Z*.018,le+k*.0118,_e.getZ(B)*Z*.0122)}t(fe,x);for(let B of[1,-1]){let k=new fr(.0026,8e-4,10,24);k.translate(0,le+.0052,B*.0119),t(k,p)}let V=Ra(.34,.013,10688026,.8,1.3);V.position.set(.004,le+.004,.0128);let N=Ra(.26,.011,9048084,1,4.1);return N.position.set(.004,le+.002,.0118),n.add(V,N),n.scale.setScalar(1.72),n}function Ca(){let n=new pt;n.add(new He(Hf(),ht({uniforms:{uHono:{value:Sa}},vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vN,vW,vP; void main(){ vP=position; vG=g; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vN,vW,vP; ${Ta} void main(){ float h,gl; vec3 a=timber(vG,vP,h,gl),n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; n=bump(n,vW,h,.012); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.5),sky=.62+.38*n.y;
    vec3 c=a*(.20+.24*sky)+a*cMoon*.10*max(dot(n,uMoon),0.); c=mix(c,vec3(.6,.64,.67)*.55,uSnow*smoothstep(.55,.9,n.y)); c+=cMoon*(.10+.10*gl)*rim; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c,m,.5),1.); }`})));let e=Oc("void main(){ vec3 n=normalize(vN); vec3 c=vec3(.5,.45,.33)*(.34+.3*n.y+.18*n2(vP.xy*vec2(40.,14.)))+cMoon*.05; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }"),t=Oc("void main(){ vec3 c=vec3(.5,.47,.4)*.6+cMoon*.06; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }",{},{side:it});n.add(new He(Vf(),e));for(let i of[-.6,-.2,.2,.6]){let s=new Ti;[[0,0],[.2,0],[.2,-.28],[.32,-.28],[.32,-.56],[.44,-.56],[.44,-.86],[.2,-.86],[.2,-.6],[.1,-.6],[.1,-.32],[0,-.32]].forEach((a,o)=>o?s.lineTo(...a):s.moveTo(...a));let r=new He(new ya(s),t);r.position.set(i*2.02-.1,4.16-.42*(1-i*i),.24),n.add(r)}return n}var Jr={uLeaf:{value:0},cL1:{value:new Oe},cL2:{value:new Oe}};function Wf(){let n=4242,e=()=>(n=n*16807%2147483647)/2147483647,t=new pt,i=[],s=[],r=[],a=[],o=(..._)=>new P(..._),l=(_,S,T,R,L)=>{let Y=L<2?9:L<4?6:4,M=L<2?9:L<4?6:4,A=_.clone(),z=S.clone().normalize(),$=T/Y,F=R,G=i.length/3,X=[];for(let Q=0;Q<=Y;Q++){let ee=Q/Y,ae=R*(1-ee*(L?.62:.5))*(L===0&&Q===0?1.65:L===0&&Q===1?1.15:1),le=o(0,1,0).cross(z).lengthSq()<.01?o(1,0,0):o(0,1,0).cross(z).normalize(),fe=z.clone().cross(le).normalize();for(let _e=0;_e<M;_e++){let V=_e/M*6.2832,N=le.clone().multiplyScalar(Math.cos(V)).add(fe.clone().multiplyScalar(Math.sin(V))),B=1+(L<2?.16*Math.sin(V*3+Q*1.3):0);if(i.push(...A.clone().addScaledVector(N,ae*B).toArray()),s.push(...N.toArray()),Q<Y){let k=G+Q*M+_e,K=G+Q*M+(_e+1)%M;r.push(k,k+M,K,K,k+M,K+M)}}(L>=3||L===2&&ee>.5)&&a.push([A.clone(),L]),Q&&Q<=Y&&L<5&&(L?ee>.22:ee>.48)&&X.push([A.clone(),z.clone(),ae,ee]),z.add(o((e()-.5)*.42+(L?.02:.05),(e()-.5)*.28+(L>1?-.035:.05),(e()-.5)*.42)).normalize(),A.addScaledVector(z,$)}if(L>=5)return;let te=[0,0,0,0,0,0][L]||(L===0||L===1?5:L===2?4:3);for(let Q=0;Q<te;Q++){let ee=X[Math.min(X.length-1,Math.floor((Q+.35+e()*.5)/te*X.length))];if(!ee)continue;let ae=(Q/te+e()*.25)*6.2832+L,le=o(Math.cos(ae),L<2?.42+.25*e():.12+.3*e(),Math.sin(ae)*.8),fe=ee[1].clone().multiplyScalar(.5).add(le.multiplyScalar(L?.85:1.05)).normalize();l(ee[0],fe,T*(.56+.22*e())*(L?1:.92),ee[2]*(.58+.16*e()),L+1)}};l(o(0,-.5,0),o(.16,1,0),3.5,.34,0);let c=new je;c.setAttribute("position",new Se(i,3)),c.setAttribute("normal",new Se(s,3)),c.setIndex(r);let u="float w=gust(vec2(uHillX,-41.)); float hh=max(p.y-1.,0.)/5.; p.x+=hh*hh*(.10+.22*w)+hh*.05*sin(uTime*1.7+p.y*1.8+p.z)*(.3+w); p.y+=hh*.03*sin(uTime*2.1+p.x*2.);",h=ht({vertexShader:`varying vec3 vN,vW,vP; void main(){ vec3 p=position; vP=p; ${u} vN=normalize(mat3(modelMatrix)*normal); vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; gl_Position=projectionMatrix*viewMatrix*w2; }`,fragmentShader:`varying vec3 vN,vW,vP; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float b=n2(vec2(atan(n.x,n.z)*5.,vP.y*13.)); vec3 alb=mix(vec3(.045,.034,.030),vec3(.13,.105,.09),b); alb=mix(alb,vec3(.62,.66,.69),max(uFrost*.7,uSnow)*smoothstep(.15,.6,n.y+.35*b)); float rim=min(pow(1.-max(dot(n,v),0.),2.4),.4);
    vec3 c=alb*(cGlow*(.35+.45*max(n.y,0.)+.25*max(-n.x,0.))+cMist*.35)+cMoon*rim*.16; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20),1.); }`}),f=new He(c,h);f.frustumCulled=!1,t.add(f);let p=document.createElement("canvas");p.width=p.height=256;let g=p.getContext("2d");for(let _=0;_<46;_++){let S=e()*6.28,T=Math.sqrt(e())*96,R=128+Math.cos(S)*T,L=128+Math.sin(S)*T,Y=13+e()*9,M=e()*6,A=150+e()*105|0;for(let z=0;z<5;z++)g.fillStyle=`rgba(${A},${A},${A},.97)`,g.beginPath(),g.ellipse(R+Math.cos(M+z*1.257)*Y*.55,L+Math.sin(M+z*1.257)*Y*.55,Y*.52,Y*.38,M+z*1.257,0,7),g.fill();g.fillStyle="rgba(120,120,120,.9)",g.beginPath(),g.arc(R,L,Y*.16,0,7),g.fill()}let x=new un(p);x.anisotropy=4;let m=3400,d=new Gt;d.setAttribute("position",new Se([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),d.setIndex([0,1,2,1,3,2]);let y=[];for(let _=0;_<m;_++){let S=a[Math.floor(e()*a.length)],T=.26;y.push([S[0].x+(e()-.5)*T*2,S[0].y+(e()-.42)*T*1.6,S[0].z+(e()-.5)*T*2,e()])}y.sort((_,S)=>_[2]-S[2]),d.setAttribute("aO",new gt(new Float32Array(y.flat()),4)),d.instanceCount=m;let v=new He(d,ht({side:it,uniforms:{uT:{value:x},...Jr},vertexShader:`attribute vec4 aO; uniform float uLeaf; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec3 p=aO.xyz; vO=p; vR=aO.w; ${u} float a=aO.w*6.28+.25*sin(uTime*2.+aO.w*30.); float on=smoothstep(aO.w*.8,aO.w*.8+.2,uLeaf); vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*(.30+.24*fract(aO.w*9.))*on; vUv=position.xy+.5; vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; vec4 vv=viewMatrix*w2; vv.xy+=q*1.0*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*vv; }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cL1,cL2; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.42) discard; float up=smoothstep(2.0,6.2,vO.y); float core=clamp(length(vO.xz-vec2(.7,0.))/2.4,0.,1.); vec3 alb=mix(cL1,cL2,vR)*(t.r*t.r*.75+.42);
    float sh=(.30+.70*up)*(.50+.50*core)*(.80+.35*vR); vec3 rd=normalize(vW-uCam); float bk=pow(max(dot(rd,uMoon),0.),6.); vec3 c=alb*(cGlow*.95+cMist*.35)*sh+alb*cMoon*(.22+.9*bk)*(.35+.65*core); c=mix(c,vec3(.6,.64,.67),uSnow*.5*up); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.34),1.); }`}));return v.frustumCulled=!1,t.add(v),t}function qf(){let n=new pt,e=new pt;n.add(e);let t=.6,i={uSit:{value:0},uBow:{value:0},uLook:{value:new Me},uBr:{value:0},uUmb:{value:0},uLamp:{value:0},uLampP:{value:new P(.95,.28,.3)}},s=`attribute vec3 aP2,aN2; uniform float uSit,uBow,uBr,uUmb; uniform vec2 uLook; varying vec3 vW,vP,vN; varying vec2 vUv;
   void body(inout vec3 p,inout vec3 n){ float hip=.92-.60*uSit; p.y+=uBr*.010*smoothstep(hip,hip+.5,p.y); float a=uBow*smoothstep(hip-.05,hip+.42,p.y); float q=p.y-hip,c=cos(a),s=sin(a); if(p.y>hip-.05){ p=vec3(p.x,hip+q*c+p.z*s*.9,p.z*c-q*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); } }
   void turn(inout vec3 p,inout vec3 n){ vec3 o=vec3(0.,1.50-.60*uSit,0.); p-=o; float a=uLook.x,c=cos(a),s=sin(a); p.xz=mat2(c,-s,s,c)*p.xz; n.xz=mat2(c,-s,s,c)*n.xz; a=uLook.y; c=cos(a); s=sin(a); p.yz=mat2(c,-s,s,c)*p.yz; n.yz=mat2(c,-s,s,c)*n.yz; p+=o; }`,r=(V,N={})=>ht({side:it,uniforms:i,vertexShader:s+`void main(){ vec3 p=mix(position,aP2,uSit),n=normalize(mix(normal,aN2,uSit)); vP=position; vUv=uv; ${N.hat?"turn(p,n);":""} ${N.wind||""} ${N.still?"":"body(p,n);"} vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 alb=vec3(.1); float k=1.,glow=0.; ${V}
    float amb=.42+.40*n.y+.22*max(-n.x*.6+n.z*.5,0.); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.6)*max(0.,.35+.65*dot(n,normalize(uMoon+vec3(.5,.5,0.)))); rim=min(rim,.42);
    vec3 tl=uLampP-vW; float ld=length(tl); float lamp=uLamp*max(dot(n,tl/ld)*.75+.25,0.)/(1.+ld*ld*.55);
    vec3 c=alb*k*(cGlow*.95*max(amb,.12)+cMist*.35)+cMoon*(.55*rim)*(.35+alb*2.2)+alb*k*cMoon*glow; vec3 l=alb*k*vec3(1.,.46,.14)*lamp*5.; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),a=(V,N)=>{let B=new He(V,N);return B.frustumCulled=!1,e.add(B),B},o=(V,N)=>(V.setAttribute("aP2",N.attributes.position),V.setAttribute("aN2",N.attributes.normal),V),l=(V,N)=>{let B=V.clone();return N?N(B):B.translate(0,-t,0),o(V,B)},c=(V,N,B)=>{let k=[],K=[],Z=[];for(let ce=0;ce<=N;ce++)for(let b=0;b<=V;b++)if(k.push(...B(b/V,ce/N)),K.push(b/V,ce/N),b<V&&ce<N){let W=ce*(V+1)+b;Z.push(W,W+V+1,W+1,W+1,W+V+1,W+V+2)}let de=new je;return de.setAttribute("position",new Se(k,3)),de.setAttribute("uv",new Se(K,2)),de.setIndex(Z),de.computeVertexNormals(),de},u=Math.PI*2,h=c(72,16,(V,N)=>{let B=V*u,k=.6*N,K=1+.018*Math.sin(B*3+1)+.012*Math.sin(B*7);return[Math.cos(B)*k*K,.3*(1-Math.pow(N,1.18))-.028*N*N*(1+.6*Math.sin(B*2+.6)),Math.sin(B)*k*K]});h.rotateZ(.05),h.rotateX(-.1),h.translate(0,1.6,-.02),a(l(h),r("float a=vUv.x*64.,q=vUv.y*15.; float wv=sin(a*3.1416)*.5+.5, rg=smoothstep(.0,.25,fract(q))*smoothstep(1.,.75,fract(q)); float over=step(.5,fract(floor(a)*.5+floor(q)*.5)); alb=mix(vec3(.23,.17,.095),vec3(.60,.47,.28),wv*.55+rg*.45)*(.72+.35*over)*(.8+.4*n2(vec2(a*2.,q*2.))); alb*=mix(1.,.55,smoothstep(.93,1.,vUv.y)); alb=mix(alb,vec3(.62,.66,.69),uSnow*.7*smoothstep(.2,.6,n.y)); k=gl_FrontFacing?1.:.28;",{hat:1})),a(l(new ii(.125,20,14).translate(0,1.57,-.01)),r("alb=vec3(.035,.032,.034);",{hat:1}));let f=V=>(N,B)=>{let k=N*u,K=Math.pow(B,.62),Z=V?.17*B*B:0,de=.115+.215*Math.min(1,B*5.5)**.6+.115*B+Z*1.2,ce=.1+.12*Math.min(1,B*5)**.6+.13*B+Z,b=.03*K*Math.sin(k*11+B*2+Math.sin(k*4))+.006*K*Math.sin(k*23+3*B),W=1.5-.075*Math.min(1,B*6)-B*(.8+.06*Math.sin(k*3+.7)+.035*Math.sin(k*7));return[Math.cos(k)*(de+b),V?Math.max(.035+.02*Math.sin(k*11),W-t):W,Math.sin(k)*(ce+b)]};a(o(c(132,40,f(0)),c(132,40,f(1))),r("float th=sin(vUv.x*900.)*sin(vP.y*520.); alb=mix(vec3(.050,.060,.074),vec3(.094,.104,.118),n2(vec2(vUv.x*26.,vP.y*7.)))*(1.+.16*th); alb=mix(alb,vec3(.24,.20,.15),smoothstep(.86,.99,vUv.y)*.35*n2(vec2(vUv.x*40.,vP.y*18.))); alb=mix(alb,vec3(.30,.035,.03),smoothstep(.955,.965,vUv.y)*.7); alb=mix(alb,vec3(.5,.54,.58),uSnow*.45*smoothstep(.35,.0,vUv.y)); float fold=sin(vUv.x*6.2832*11.+vUv.y*2.+sin(vUv.x*25.)); k=mix(1.,.55+.55*(fold*.5+.5),smoothstep(.08,.5,vUv.y))*(gl_FrontFacing?1.:.4);",{wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.+.5*uRain); float f=uv.y*uv.y*mix(1.,.28,uSit); float sd=.35+.65*smoothstep(-.5,.5,position.x); float wv=sin(uTime*2.7+position.y*5.-position.x*4.); p.x+=f*sd*(.16+.34*g+.07*wv*(.4+g)); p.y+=f*sd*(.06+.16*g)*(.6+.4*wv); p.z+=f*.06*sin(uTime*2.1+position.x*7.)*(.4+g);"})),a(l(new fr(.135,.045,12,36).rotateX(Math.PI/2).translate(0,1.475,-.005)),r("alb=vec3(.30,.030,.028)*(.6+.6*n2(vP.xy*60.));"));let p=r("float pl=abs(fract(vUv.x*9.)-.5)*2.; alb=mix(vec3(.030,.032,.038),vec3(.088,.088,.094),smoothstep(.1,.8,pl))*(.85+.3*n2(vP.xy*40.)); alb=mix(alb,vec3(.20,.16,.11),smoothstep(.80,1.,vUv.y)*.5);",{still:1,wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); p.x+=uv.y*uv.y*(.03+.07*g)*(.7+.3*sin(uTime*3.3+position.y*8.))*(1.-uSit);"});for(let V of[-1,1]){let N=(K,Z)=>{let de=K*u,ce=.125+.075*Z,b=.014*Z*Math.sin(de*9);return[V*(.085+.105*Z)+Math.cos(de)*(ce+b),.88-.76*Z+.015*Math.sin(de*3),-.02+V*.05*Z+Math.sin(de)*(ce*.9+b)]},B=(K,Z)=>{let de=K*u,ce=Z*Math.PI/2,b=Math.sin(ce),W=.01*Z*Math.sin(de*9);return[V*.22+Math.cos(de)*(b*.3+W),.015+.25*Math.pow(Math.max(0,Math.cos(ce)),.75),-.16+Math.sin(de)*(b*.24+W)]};a(o(c(54,18,N),c(54,18,B)),p);let k=new ga(.047,.15,6,14).rotateX(Math.PI/2).scale(1,.7,1).translate(V*.195,.045,-.03+V*.05);a(l(k,K=>{K.scale(.3,.3,.3),K.translate(-V*.02,.02,-.18)}),r("alb=mix(vec3(.16,.13,.085),vec3(.05),step(.5,fract(vP.z*26.)))*.9;",{still:1}))}let g=V=>new Gn(V.map(N=>new P(...N))),x=g([[.16,.99,-.3],[0,.975,-.05],[-.24,.93,.16],[-.5,.845,.35],[-.76,.735,.5]]),m=g([[-.3,1.24,.1],[-.345,1,.14],[-.4,.68,.19],[-.465,.35,.24],[-.54,.02,.3]]),d=r("float s=vUv.x; alb=s<.26?mix(vec3(.02),vec3(.40,.37,.31),step(.62,abs(fract(s*34.)-.5)*2.*abs(sin(vUv.y*6.2832)))):vec3(.055,.012,.012); k=1.15; if(s>.965||abs(s-.275)<.012)alb=vec3(.48,.34,.12); ");a(o(new si(x,80,.0215,14),new si(m,80,.0215,14)),d);let y=V=>new Wn(.062,.062,.011,30).applyQuaternion(new _t().setFromUnitVectors(new P(0,1,0),V.getTangentAt(.27))).translate(...V.getPointAt(.27).toArray());a(o(y(x),y(m)),r("alb=vec3(.16,.14,.11);"));let v="uniform float uDr; vec3 umb(vec3 q){ float up=smoothstep(0.,.45,uUmb); float a=mix(-.62,-.085,up),c=cos(a),s=sin(a); q.xy=mat2(c,-s,s,c)*q.xy; a=mix(.5,-.27,up); c=cos(a); s=sin(a); q.yz=mat2(c,s,-s,c)*q.yz; return q+vec3(mix(.50,mix(.70,.30,smoothstep(.55,1.,uUmb)),up),mix(.62,1.21,up)-.60*uSit+uBr*.01,mix(-.10,-.12,up)); }",_="alb*=1.-.25*uRain; ",S=c(144,22,(V,N)=>[V,N,0]);l(S,()=>{});let T=ht({side:it,uniforms:i,vertexShader:s+v.replace("uniform float uDr; ","")+`void main(){ float a=uv.x*6.2832,v=uv.y; float op=smoothstep(.50,1.,uUmb); op+=.10*sin(op*3.1416)*op; float th=mix(.075,1.30,op); float rib=abs(sin(a*9.)); float R=.86*v; float sag=(1.-rib)*.0; float r=R*sin(th)*(1.-.035*v*(1.-rib)*op),y=-R*cos(th)-.05*v*v*op-.018*(1.-rib)*v*op; r*=1.+(1.-op)*.35*(1.-rib)*v; float fl=.006*v*v*sin(uTime*9.+a*5.)*op*(.5+uRain);
     vec3 q=vec3(cos(a)*r,1.16+y+fl,sin(a)*r); vec3 n=normalize(vec3(cos(a)*cos(th),sin(th)+.12,sin(a)*cos(th))); n=normalize(n+vec3(-sin(a),0.,cos(a))*cos(a*9.)*sin(a*9.)*.5); vP=q; vUv=uv; vec3 p=umb(q); vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); bool und=dot(n,v)<0.; if(und)n=-n; float rb=abs(fract(vUv.x*18.)-.5)*2.; vec3 red=vec3(.50,.040,.030)*(.82+.3*n2(vec2(vUv.x*70.,vUv.y*12.))),cr=vec3(.74,.66,.50); float band=smoothstep(.50,.52,vUv.y)*smoothstep(.70,.68,vUv.y); vec3 alb=mix(red,cr,band); alb=mix(alb,vec3(.07,.035,.03),smoothstep(.11,.09,vUv.y)); alb=mix(alb,alb*.42,smoothstep(.86,.98,rb)); alb=mix(alb,vec3(.16,.03,.025),smoothstep(.965,.975,vUv.y)); alb=mix(alb,vec3(.66,.70,.73),uSnow*.8*smoothstep(.25,.7,n.y)*(und?0.:1.)*(.6+.5*n2(vUv*vec2(30.,9.))));
     float amb=.5+.45*n.y; float sp=pow(max(dot(reflect(-v,n),normalize(vec3(-.3,.8,.2))),0.),24.)*uRain; vec3 c=alb*(cGlow*(und?.42:1.0)*amb+cMist*.3)+alb*cMoon*(und?.42:.20)+cGlow*sp*.5; vec3 tl=uLampP-vW; float ld=length(tl); vec3 l=und?alb*vec3(1.,.46,.14)*uLamp*3.2/(1.+ld*ld*.6):vec3(0.); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),R=a(S,T),L=c(10,14,(V,N)=>[Math.cos(V*u)*.0125,-.2+N*1.4,Math.sin(V*u)*.0125]);l(L,()=>{});let Y=a(L,r("alb=mix(vec3(.30,.21,.10),vec3(.46,.35,.19),step(.12,fract(vP.y*7.)));",{still:1,wind:"p=umb(position);"}));Y.material.vertexShader=Y.material.vertexShader.replace("void main(){",v.replace("uniform float uDr; ","")+" void main(){");let M=g([[.2,1.39,0],[.37,1.25,0],[.42,1.17,-.07],[.315,1.23,-.12]]),A=new si(M,24,.062,14),z=a(l(A),r("alb=mix(vec3(.060,.070,.084),vec3(.10,.11,.124),n2(vP.xy*30.)); if(vUv.x>.86)alb=vec3(.34,.22,.15);",{wind:"p=mix(vec3(.16,1.25-.60*uSit,0.),p,smoothstep(0.,.45,uUmb)); p.x+=.38*(1.-smoothstep(.55,1.,uUmb))*smoothstep(.35,1.,uv.x)*smoothstep(0.,.45,uUmb);"})),$=new Gt;$.setAttribute("position",new Se([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),$.setIndex([0,1,2,1,3,2]),$.setAttribute("aO",new gt(new Float32Array([...Array(26)].flatMap((V,N)=>[(N+.5)/26,N*.618%1])),2)),$.instanceCount=26;let F=new He($,ht({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`attribute vec2 aO; uniform float uSit,uUmb,uBr; varying float vA; varying vec2 vQ; ${v.replace("uniform float uDr; ","")} void main(){ float a=aO.x*6.2832,f=fract(uTime*(.9+.5*aO.y)+aO.y*7.); vec3 q=vec3(cos(a)*.815,1.16-.28,sin(a)*.815); vec3 p=umb(q); p.y-=f*f*1.9; p.y=max(p.y,.02); vec4 w=viewMatrix*modelMatrix*vec4(p,1.); w.xy+=vec2(position.x*.010,position.y*.13*(.3+f)); vA=uRain*smoothstep(.9,1.,uUmb)*smoothstep(0.,.08,f)*(1.-f*.7); vQ=position.xy; gl_Position=projectionMatrix*w; }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float a=vA*(1.-vQ.x*vQ.x)*.55; if(a<.01)discard; gl_FragColor=vec4((cGlow+cMoon*.2)*mix(vec3(1.),uAmb,.3),a); }"}));F.frustumCulled=!1,F.renderOrder=4,e.add(F);let G=[.78,0,.1],X=c(28,14,(V,N)=>{let B=V*u,k=.105+.035*Math.sin(N*Math.PI)+.006*Math.cos(N*44);return[G[0]+Math.cos(B)*k,.07+N*.36,G[2]+Math.sin(B)*k]});l(X,()=>{});let te=r("float rb=.5+.5*cos(vUv.y*44.); alb=mix(vec3(.62,.54,.40),vec3(.40,.32,.22),rb*.5);",{still:1});te.fragmentShader=te.fragmentShader.replace(/ gl_FragColor=vec4\(mix/," float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float hot=exp(-pow((vUv.y-.36)*2.3,2.)); l=vec3(1.,.47,.13)*(1.1+2.5*hot)*uLamp*fk*(.82+.18*(1.-rb)); gl_FragColor=vec4(mix"),a(X,te).userData.lamp=1;for(let[V,N,B]of[[.05,.04,.095],[.445,.035,.088]]){let k=new Wn(B,B*1.05,N,24).translate(G[0],V,G[2]);a(l(k,()=>{}),r("alb=vec3(.055,.035,.028);",{still:1})).userData.lamp=1}let Q=new fr(.085,.009,8,24,Math.PI).translate(G[0],.46,G[2]);a(l(Q,()=>{}),r("alb=vec3(.07,.045,.03);",{still:1})).userData.lamp=1;let ee=new He(new kt(1,1),ht({transparent:!0,depthWrite:!1,blending:ln,uniforms:i,vertexShader:`varying vec2 vQ; void main(){ vQ=position.xy*2.; vec4 w=viewMatrix*modelMatrix*vec4(${G[0].toFixed(2)},.26,${G[2].toFixed(2)}+.02,1.); w.xy+=position.xy*vec2(4.6,3.6); w.z+=.25; gl_Position=projectionMatrix*w; }`,fragmentShader:"uniform float uLamp; varying vec2 vQ; void main(){ float d=length(vQ); float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float a=(exp(-d*d*9.)*.34+exp(-d*d*2.6)*.11)*smoothstep(1.,.5,d)*uLamp*fk; gl_FragColor=vec4(vec3(1.,.44,.13)*a,1.); }"}));ee.frustumCulled=!1,ee.renderOrder=6,ee.userData.lamp=1,e.add(ee),e.rotation.y=.38,e.scale.setScalar(1.62);let ae=Ra(1.75,.17,12064795,.9,7.7),le=Ra(1.35,.12,9245206,1,2.2);n.add(ae,le);let fe={sit:0,umb:0,bow:0,bowT:9,lookX:0,lookY:0,gx:0,gy:0,next:14,t:0},_e=V=>V*V*V*(V*(V*6-15)+10);return n.userData={K:i,S:fe,bow(){fe.bowT>2.8&&(fe.bowT=0)},update(V,N){fe.t+=V;let B=(C,q,j)=>C<q?Math.min(q,C+V/j):Math.max(q,C-V/j);fe.sit=B(fe.sit,N.away?1:0,N.away?3:2.2),fe.umb=B(fe.umb,N.wet?1:0,2.4),fe.bowT+=V;let k=fe.bowT<2.8?Math.sin(Math.PI*Math.min(1,fe.bowT/2.8))**1.4*.82:0;fe.t>fe.next&&(fe.gx=(Math.random()-.5)*.9,fe.gy=(Math.random()-.6)*.18,fe.next=fe.t+7+Math.random()*12,setTimeout(()=>{fe.gx=fe.gy=0},2600));let K=1-Math.exp(-V*2.4),Z=N.near?N.lx:fe.gx,de=N.near?N.ly:fe.gy;fe.lookX+=(Z-fe.lookX)*K,fe.lookY+=((N.away?.16:0)+de-fe.lookY)*K;let ce=_e(fe.sit);i.uSit.value=ce,i.uBow.value=k+.46*Math.sin(Math.PI*fe.sit)**1.3+.05*ce,i.uLook.value.set(fe.lookX,fe.lookY),i.uBr.value=Math.sin(fe.t*(N.away?1.05:1.5)),i.uUmb.value=fe.umb,i.uLamp.value+=(N.lamp-i.uLamp.value)*(1-Math.exp(-V*1.2));let b=fe.umb>.004;R.visible=Y.visible=z.visible=F.visible=b,n.updateMatrixWorld(),e.localToWorld(i.uLampP.value.set(...G).setY(.3));let W=(.92-t*ce)*1.62,D=(1.475-t*ce)*1.62-W,U=i.uBow.value;for(let[C,q,j,w]of[[ae,.1,-.05,0],[le,.08,.06,-.04]])C.position.set(q,W+D*Math.cos(U)+w,j-D*Math.sin(U))}},n}var Qt=(n,e,t)=>new P(n,e,t),Bc=Math.PI,Yn=(n,e,t)=>Math.min(t,Math.max(e,n)),Ms={io:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,out:n=>1-Math.pow(1-n,3),hard:n=>1-Math.pow(1-n,6),in:n=>n*n*n,lin:n=>n},dy=1.238,py=.5,my=(n,e=0,t=0)=>new _t().setFromEuler(new ti(t,e,n,"YXZ"));function vy(n,e){let t=Gf(),i=[],s=new Set;return t.traverse(r=>{if(!r.isMesh)return;let a=r.material;if(s.has(a)){i.push([r,a,/varying vec3 vN,vW,vP/.test(a.fragmentShader)]);return}s.add(a);let o=/varying vec3 vN,vW,vP/.test(a.fragmentShader);Object.assign(a.uniforms,{uTint:{value:new Oe(...n)},uPiece:{value:0},uCutY:{value:-.4},uFade:{value:0}}),a.fragmentShader=`uniform vec3 uTint; uniform float uPiece,uCutY,uFade;
`+a.fragmentShader.replace(" vec4 q_=gl_FragColor;",`${o?" if(uPiece*(vP.y-uCutY)<0.) discard;":""} if(uFade>0.&&n2(gl_FragCoord.xy*.31)<uFade) discard; gl_FragColor.rgb*=uTint; vec4 q_=gl_FragColor;`),!o&&e&&a.uniforms.uC&&a.uniforms.uC.value.set(e),i.push([r,a,o])}),{k:t,mats:i,set(r,a){i.forEach(([,o])=>o.uniforms[r].value=a)}}}var Xf=(n,e,t,i,s)=>{let r=1-s;return n.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(i,s*s*s)},gy={dusk:{hit:[[2,.8],[2.33,1],[2.71,1],[3.12,.85]],cut:4.21,end:6.85},day:{hit:[[2.08,.9],[2.6,.85],[3,.9]],cut:3.79,end:7.05}};function Yf(n,e,t,i){let r=new pt,a=vy([1,1,1]);r.add(a.k),r.position.copy(t.p),r.quaternion.copy(t.q),n.add(r);let o=new pt;n.add(o);let l=180,c=new Gt;c.setAttribute("position",new Se([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),c.setIndex([0,1,2,1,3,2]);let u=new Float32Array(l*3),h=new Float32Array(l*3),f=new Float32Array(l),p=new Float32Array(l);c.setAttribute("aP",new gt(u,3)),c.setAttribute("aV",new gt(h,3)),c.setAttribute("aL",new gt(f,1)),c.instanceCount=l;let g={uSz:{value:1}},x=new He(c,ht({uniforms:g,transparent:!0,depthWrite:!1,blending:ln,vertexShader:`attribute vec3 aP,aV; attribute float aL; uniform float uSz; varying float vL; varying vec2 vQ; void main(){ vL=aL; vQ=position.xy; vec4 v=viewMatrix*vec4(aP,1.); vec3 vv=mat3(viewMatrix)*aV; vec2 d=normalize(vv.xy+vec2(1e-4)); float L=(.015+.03*length(aV))*aL*uSz; float w=.0055*uSz*step(.001,aL);
      v.xy+=d*position.y*L*-1.+vec2(-d.y,d.x)*position.x*w; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying float vL; varying vec2 vQ; void main(){ float a=(1.-vQ.x*vQ.x)*vL*(.4+.6*(1.-vQ.y)); gl_FragColor=vec4(vec3(1.,.78,.45)*a*2.6,1.); }"}));x.frustumCulled=!1,x.renderOrder=10,o.add(x);let m=0;function d(oe,ve,xe){for(let Fe=0;Fe<ve;Fe++){let Le=m++%l,Ue=Math.random()*Bc*2,Be=(Math.random()-.5)*1.2,Ve=(1+Math.random()*2.6)*xe;u.set(oe.toArray(),Le*3),h.set([Math.cos(Ue)*Math.cos(Be)*Ve,Math.sin(Ue)*Math.cos(Be)*Ve+.8,Math.sin(Be)*Ve*.6],Le*3),p[Le]=.25+Math.random()*.35,f[Le]=1}}let y=!0,v=t.p,_=-1,S=0,T=0,R=-1,L=0,Y=-1,M=Qt(0,0,0),A=Qt(),z=Qt(),$=my(-.4,.6,.2),F=new Je,G=new Je,X=new Je,te=null,Q=null,ee={},ae="cut",le=null,fe=0,_e=!1,V=document.createElement("video");V.muted=!0,V.playsInline=!0,V.preload="auto",Object.assign(V.style,{position:"fixed",left:"0",top:"0",width:"64px",height:"40px",opacity:"0",pointerEvents:"none"}),queueMicrotask(()=>{let oe=document.getElementById("scene");oe?oe.after(V):document.body.prepend(V)});let N={},B=null;function k(oe){let ve=new Image;ve.onload=()=>{N[oe]=ve},ve.src="fight-"+oe+".jpg"}for(let oe of["dusk","day"])fetch("fight-"+oe+".mp4").then(ve=>ve.ok?ve.blob():null).then(ve=>{ve&&ve.size>1e4&&(ee[oe]=URL.createObjectURL(ve),k(oe))}).catch(()=>{});let K=0,Z=0,de=0,ce=oe=>oe+.4*oe*(1-oe),b=0,W=!1,D=!1,U=0,C=0,q=0,j=0,w=0,E=0,H=-1,ne=Qt();function ie(oe){ne.set(i.ron.position.x-.7,i.ron.position.y+2,i.ron.position.z+.4),Ee.uBlast.value[E++%4].set(ne.x,ne.z,Ee.uTime.value,.62*oe),Ee.uBlastOn.value=1,j=Math.max(j,1.15*oe),Ee.cSpark.value.setRGB(1,.62,.3),q=Math.max(q,.13*oe),T=Math.max(T,.03*oe),g.uSz.value=5,d(ne,oe>1?90:30,oe>1?2.4:1.5)}function re(oe){let ve=gy[B],xe=V.currentTime;if(fe>0&&!_e){for(;b<ve.hit.length&&xe>=ve.hit[b][0];)ie(ve.hit[b++][1]);!W&&xe>=ve.cut&&(W=!0,ie(1.9),Ee.cSpark.value.setRGB(1,.9,.82),q=.75,T=.075,w=1,H=0,S=.13,Y=_,L=3,V.pause()),!D&&xe>=ve.end&&(D=!0)}we(oe)}function we(oe){let ve=(Le,Ue,Be)=>Le+(Ue-Le)*(1-Math.exp(-oe*Be)),xe=_<0?0:W?H<2.6?-.45:0:_>.25?1:0;U=ve(U,xe,W?2.4:2.2),Ee.uCalm.value=Math.abs(U)<.002?0:U,C=ve(C,_>=0&&!W&&_>.25?1:0,W?1.6:1.7),q=q<.004?0:q*Math.exp(-oe*5.5),j=j<.004?0:j*Math.exp(-oe*7),w=w<.01?0:w*Math.exp(-oe*6),Ee.uSpark.value.set(ne.x,ne.y,ne.z,j),H>=0&&(H+=oe,H>7&&(H=-1,Ee.uBlastOn.value=0));let Fe=w*7;for(let Le of["home","song"]){let Ue=document.getElementById(Le);Ue&&(Ue.style.translate=w?`${(Math.sin(w*31)*Fe).toFixed(1)}px ${(Math.cos(w*23)*Fe*.6).toFixed(1)}px`:"")}}let ye=()=>{K++,!_e&&V.requestVideoFrameCallback&&V.requestVideoFrameCallback(ye)};V.addEventListener("playing",()=>{V.requestVideoFrameCallback?V.requestVideoFrameCallback(ye):setTimeout(()=>{K=2},120)}),V.addEventListener("ended",()=>{_e=!0,window.__fightClear=!1});function Ce(){let oe=innerWidth,ve=innerHeight,xe=.4;F.set(oe*.56,ve*.46,Math.cos(xe),Math.sin(xe)),X.w=oe*1.75}let De=()=>["home","song"].map(oe=>document.getElementById(oe)).filter(oe=>oe&&getComputedStyle(oe).display!=="none");function Pe(oe){let ve=F.x,xe=F.y,Fe=F.z,Le=F.w,Ue=-Le,Be=Fe,Ve=X.w,O=ve+Ue*Ve,Te=xe+Be*Ve,Ae=[];for(let Ne=0;Ne<=48;Ne++){let rt=-1.3+2.6*Ne/48,dt=-Ue*Math.cos(rt)+Fe*Math.sin(rt),Dt=-Be*Math.cos(rt)+Le*Math.sin(rt);Ae.push([O+dt*Ve,Te+Dt*Ve,dt,Dt])}return"polygon("+(oe<0?Ae.map(Ne=>[Ne[0],Ne[1]]).concat(Ae.slice().reverse().map(Ne=>[Ne[0]+Ne[2]*6e3,Ne[1]+Ne[3]*6e3])):Ae.map(Ne=>[Ne[0],Ne[1]]).concat([[O,Te]])).map(Ne=>Ne[0].toFixed(0)+"px "+Ne[1].toFixed(0)+"px").join(",")+")"}function J(oe){let ve=De();if(oe<=0){te&&(te.forEach(Ve=>Ve.remove()),te=Q=null,ve.forEach(Ve=>{Ve.style.clipPath="",Ve.style.translate=""}));return}te||(Q=ve.map(Ve=>Ve.getBoundingClientRect()),te=ve.map(Ve=>{let O=Ve.cloneNode(!0);return O.style.pointerEvents="none",O.setAttribute("aria-hidden","true"),Ve.after(O),O}));let xe=-F.w,Fe=F.z,Le=(xe+F.z*.45)*oe,Ue=(Fe+F.w*.45)*oe,Be=Ve=>Ve.getBoundingClientRect();ve.forEach((Ve,O)=>{let Te=Q[O];Ve.style.clipPath=Pe(-1).replace(/(-?\d+)px (-?\d+)px/g,(ke,Ne,rt)=>+Ne-Te.left+"px "+(+rt-Te.top)+"px"),Ve.style.translate=(-Le).toFixed(1)+"px "+(-Ue).toFixed(1)+"px";let Ae=te[O];Ae.style.clipPath=Pe(1).replace(/(-?\d+)px (-?\d+)px/g,(ke,Ne,rt)=>+Ne-Te.left+"px "+(+rt-Te.top)+"px"),Ae.style.translate=Le.toFixed(1)+"px "+Ue.toFixed(1)+"px"})}function me(oe,ve){Ee.uShock.value.set(oe.x,oe.z,Ee.uTime.value,ve)}let Re={vid:V,texReady:!1,get ronA(){return ae==="film"&&_>=0?ce(1-Z):1},get hideRonin(){return ae==="film"&&_>=0&&Z>=1},get plate(){return N[B]||null},get filmOn(){return ae==="film"&&_>=0},get filmA(){return ae==="film"&&_>=0?fe:0},get active(){return _>=0},get dim(){return C},get flash(){return q},get age(){return H},from:ne,get struck(){return W},get hits(){return b},ready:!0,camOff:M,get impact(){return L},zoom:0,look:A,L:F,S:G,C:X,start(){return _>=0?!1:(B=Ee.uDay.value>.02?"day":"dusk",le=N[B]&&ee[B]||null,ae=le?"film":"cut",_e=!1,fe=0,K=0,Z=0,de=0,b=0,W=!1,D=!1,Ee.uBlast.value.forEach(oe=>oe.w=0),window.__fightClear=!!le,le&&(V.src=le,V.currentTime=0),_=0,R=-1,Ce(),G.set(0,0,0,0),X.x=X.y=X.z=0,!0)},tick(oe){if(_<0)return H>=0||U||C>.001?we(oe):Ee.uCalm.value=Math.max(0,Ee.uCalm.value-oe*.8),1;if(S>0)return S-=oe,L=Y>=0?ae==="film"?3:S>.07?1:2:0,0;if(L=0,Y=-1,ae==="film"&&_>=1.35&&_<4.55){y=!1;let Le=i.ron.userData.S,Ue=Le.umb<.02&&Le.sit<.02||de>3;if(Z<=0&&!_e&&(de+=oe)>7&&(_e=!0,window.__fightClear=!1),Ue&&V.paused&&!_e&&!D&&V.play().catch(()=>{_e=!0,window.__fightClear=!1}),D?(Z=Math.max(0,Z-oe/.45),Z<=0&&(_e=!0,window.__fightClear=!1)):_e?Z=0:K>=2&&Re.texReady&&(Z=Math.min(1,Z+oe/.45)),fe=ce(Z),re(oe),T*=Math.exp(-oe*9),M.set((Math.random()-.5)*T,(Math.random()-.5)*T,0),_e&&fe<=0)V.pause(),_=4.55,R=4.55-.001;else return R=_,1}_+=oe;let ve=i.ron;if(ve.updateMatrixWorld(!0),ve.localToWorld(z.set(.42,1.45,.3)),_<.35)y=!0,r.position.copy(v).add(Qt(0,.1*Ms.io(_/.35),0)),r.quaternion.copy(t.q);else if(_<1.35){let Le=(_-.35)/1,Ue=Ms.io(Le),Be=v.clone().lerp(z,.2).add(Qt(0,3.2,0)),Ve=v.clone().lerp(z,.75).add(Qt(0,6.5,0));r.position.copy(Xf(v,Be,Ve,z,Ue)),r.quaternion.copy(t.q).slerp($,Ms.io(Le)).multiply(new _t().setFromAxisAngle(Qt(0,0,1),-Bc*4*(1-Math.pow(1-Le,1.6))*(1-Le))),r.scale.setScalar(1+.3*Ue)}else if(_<4.55)y=!1;else if(_<5.65){y=!0;let Le=(_-4.55)/1.1,Ue=Ms.io(Le),Be=z.clone().lerp(v,.25).add(Qt(0,7,0)),Ve=z.clone().lerp(v,.8).add(Qt(0,2.6,0));r.position.copy(Xf(z,Be,Ve,v,Ue)),r.quaternion.copy($).slerp(t.q,Ms.io(Yn(Le*1.15-.1,0,1))).multiply(new _t().setFromAxisAngle(Qt(0,0,1),Bc*4*(1-Math.pow(1-Le,1.6))*(1-Le))),r.scale.setScalar(1.3-.3*Ue)}else{let Le=_-5.65;r.position.copy(v).add(Qt(0,-.07*Math.exp(-Le*5)*Math.cos(Le*11),0)),r.quaternion.copy(t.q),r.scale.setScalar(1)}ae==="film"?we(oe):Ee.uCalm.value=_<6.2-1.2?Yn((_-.8)/.8,0,1):Math.max(0,1-(_-(6.2-1.2))*1.2),X.x=Yn((_-1.45)/.6,0,1)*(1-Yn((_-2.25)/.25,0,1)),X.y=Yn((_-2.12)/.16,0,1),X.z=Yn((_-3.95)/.5,0,1);let xe=X.y,Fe=Ms.out(Yn((_-2.42)/.4,0,1))*(1-Ms.in(Yn((_-4.25)/.25,0,1)));G.set(_<2.12?0:Math.max(.3,1-(_-2.3)*.8)*(1-Yn((_-4.45)/.4,0,1))+(_>4.42&&_<4.56?1.2:0),Fe*22,Yn((_-2.42)/1.6,0,1)*(_<4.5?1:0),xe),ae==="film"?(X.x=X.y=X.z=0,G.set(0,0,0,0)):J(Fe*22);for(let[Le,Ue]of[[1.35,"arrive"],[2.05,"glint"],[2.2,"cut"],[4.5,"release"],[5.65,"home"]])R<Le&&_>=Le&&!(ae==="film"&&(Ue==="glint"||Ue==="cut"))&&(Ue==="arrive"&&(g.uSz.value=3,d(z,14,1.2)),Ue==="glint"&&(g.uSz.value=5,d(z.clone().add(Qt(0,.4,0)),24,.6)),Ue==="cut"&&(Y=_,L=1,S=.15,T=.022,me(ve.position,1.8),g.uSz.value=6,d(z,40,2.2)),Ue==="release"&&(g.uSz.value=3,d(z,14,1)),Ue==="home"&&(g.uSz.value=1,d(v.clone().add(Qt(0,-.02,0)),18,.7),me(Qt(v.x,0,v.z),.7),ae==="film"&&ve.userData.bow()));return R=_,_>=6.2&&(_=-1,J(0),G.set(0,0,0,0),X.x=X.y=X.z=0,y=!0,r.position.copy(v),r.quaternion.copy(t.q),r.scale.setScalar(1),ae!=="film"&&(Ee.uCalm.value=0)),T*=Math.exp(-oe*9),M.set((Math.random()-.5)*T,(Math.random()-.5)*T,0),1},world(oe){let ve=g.uSz.value;for(let xe=0;xe<l;xe++)f[xe]<=0||(u[xe*3]+=h[xe*3]*oe,u[xe*3+1]+=h[xe*3+1]*oe,u[xe*3+2]+=h[xe*3+2]*oe,h[xe*3+1]-=6.5*ve*.5*oe,h[xe*3]*=.985,f[xe]=Math.max(0,f[xe]-oe/p[xe]));c.attributes.aP.needsUpdate=c.attributes.aV.needsUpdate=c.attributes.aL.needsUpdate=!0},hit(oe,ve,xe,Fe){r.updateMatrixWorld(!0);let Le=Qt(0,py,0).applyMatrix4(r.matrixWorld).project(e),Ue=Qt(0,-dy*.92,0).applyMatrix4(r.matrixWorld).project(e),Be=[(Le.x+1)/2*xe,(1-Le.y)/2*Fe],Ve=[(Ue.x+1)/2*xe,(1-Ue.y)/2*Fe],O=Ve[0]-Be[0],Te=Ve[1]-Be[1],Ae=Math.max(1,O*O+Te*Te),ke=Yn(((oe-Be[0])*O+(ve-Be[1])*Te)/Ae,0,1);return Math.hypot(oe-Be[0]-O*ke,ve-Be[1]-Te*ke)<Math.max(22,Fe*.025)},me:r,get shown(){return y},seek(oe){_<0&&Re.start(),_=Math.max(0,oe-1/60),R=_-.001,S=0,Re.tick(1/60)}};return Re}var Pa=document.createElement("canvas");Pa.width=1280;Pa.height=512;var jr=new un(Pa);jr.anisotropy=8;function Zf(n){let e=Pa.getContext("2d");e.clearRect(0,0,1280,512),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="alphabetic",e.font="200px Yuji";let t=e.measureText(n).width,i=Math.min(560,200*1180/t);e.font=i+"px Yuji";let s=e.measureText(n);e.fillText(n,640,256+(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2),jr.needsUpdate=!0}var Ai=new Zi(new Uint8Array(4),1,1);Ai.needsUpdate=!0;async function $f(){let n=u=>new Promise((h,f)=>{let p=new Image;p.onload=()=>h(p),p.onerror=()=>f(new Error("missing "+u)),p.src=u}),[e,t]=await Promise.all([n("peaks.webp"),n("outline.webp")]),i=e.width,s=e.height,r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0);let o=a.getImageData(0,0,i,s).data;a.drawImage(t,0,0);let l=a.getImageData(0,0,i,s).data,c=new Uint8Array(i*s*4);for(let u=0;u<s;u++)for(let h=0;h<i;h++){let f=(u*i+h)*4,p=((s-1-u)*i+h)*4;c[p]=o[f],c[p+1]=o[f+1],c[p+2]=o[f+2],c[p+3]=l[f]}Ai.image={data:c,width:i,height:s},Ai.magFilter=Rt,Ai.minFilter=bi,Ai.generateMipmaps=!0,Ai.anisotropy=4,Ai.dispose(),Ai.needsUpdate=!0}function Kf(){let n=new He(new ii(300,48,32),ht({side:sn,depthWrite:!1,depthTest:!1,uniforms:{uClk:{value:jr},uMt:{value:Ai},uKOnly:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform sampler2D uClk,uMt; uniform float uZoom,uKOnly;
  void main(){
    vec3 d=normalize(vD); float e=d.y, az=atan(d.x,-d.z);
    float m=dot(d,uMoon), ang=acos(clamp(m,-1.,1.));
    vec3 c=mix(cMist*.78,cZen,smoothstep(-.02,.52,e));
    c+=(cGlow*.36*exp(-ang*3.2)+cMoon*.13*exp(-ang*8.))*mix(uLit,1.,uSun);
    // stars
    vec2 sp=vec2(az,e)*95.; vec2 si=floor(sp); float sr=texture2D(uNoise,(si+.5)/256.).g;
    c+=vec3(.75,.85,.95)*step(.972,sr)*smoothstep(.16,.0,length(fract(sp)-.5))*smoothstep(.15,.5,e)*(.35+.3*sin(uTime*1.3+sr*900.))*(1.-uCloud)*(1.-uDay);
    // a low sun sets the whole horizon alight
    c+=(cGlow*.55*exp(-abs(e-.02)*7.)+cMoon*.16*exp(-abs(e-.03)*16.))*uWarm*(.45+.55*exp(-ang*1.3))*(1.-.55*uCloud);
    // now and then, a shooting star on a clear night
    float st=floor(uTime/23.),sf=fract(uTime/23.)*23.; vec2 s0=vec2(-.5+.9*n2(vec2(st,2.)),.34+.14*n2(vec2(st,7.))),sd=normalize(vec2(.8+.4*n2(vec2(st,4.)),-.42)); vec2 sq=vec2(az,e)-s0-sd*sf*.75; float sl=dot(sq,sd); c+=vec3(.9,.95,1.)*step(.35,n2(vec2(st,11.)))*smoothstep(.0016,.0,abs(dot(sq,vec2(-sd.y,sd.x))))*smoothstep(-.13,0.,sl)*step(sl,0.)*smoothstep(.75,.25,sf)*(1.-uDay)*(1.-uWarm)*(1.-smoothstep(.2,.6,uCloud));
    // moon
    vec3 mx=normalize(cross(vec3(0.,1.,0.),uMoon)), my=cross(uMoon,mx);
    vec2 mp=vec2(dot(d,mx),dot(d,my))/.128; float r=length(mp);
    float disc=smoothstep(1.006,.988,r)*step(0.,m);
    float mare=fbm(mp*1.7+vec2(31.,8.)), fine=fbm(mp*7.+3.);
    vec3 mc=cMoon*(.80-.42*smoothstep(.40,.60,mare)-.26*(fine-.3))*(1.-.22*r*r*r);
    vec2 tp=mat2(.94,-.34,.34,.94)*mp; float tz=sqrt(max(0.,1.-dot(tp,tp))); float lt=smoothstep(-.05,.16,-tp.x*uPhase.y+tz*uPhase.x+(fine-.5)*.06);
    lt=mix(lt,1.,uSun); vec3 shade=c*.80+cGlow*.035*(1.-.6*smoothstep(.40,.60,mare)); mc=mix(shade,mc,lt);
    mc=mix(mc,mc*.72+cGlow*.12,uCloud);
    // sun: paler at the top, deeper towards the horizon, with a slow shimmer and soft rays
    vec3 sc=mix(cMoon*vec3(1.,.50,.34),cMoon*1.12+vec3(.10,.07,.01),smoothstep(-1.,.75,mp.y+.10*fine-.05))*(1.06-.16*r*r)*(1.-.30*uWarm*(1.-uDay)); sc=mix(sc,sc*.74+cGlow*.20,uCloud*.75);
    float pa=atan(mp.y,mp.x); float rays=n2(vec2(pa*5.+uTime*.02,3.))*n2(vec2(pa*11.-uTime*.03,8.));
    c+=uSun*(1.-.8*uCloud)*(cMoon*.34*rays*exp(-max(r-1.,0.)*.75)+cMoon*.26*exp(-max(r-1.,0.)*2.6))*step(0.,m);
    float veil=1.-mix(.62*max(uRain,uSnow),.82,uSun)*smoothstep(.45,1.,uCloud); c=mix(c,mix(mc,sc,uSun),disc*veil);
    vec2 kq=(d.xy/max(-d.z,.001)-vec2(.115,.315))/vec2(.66,.264)+.5; float kt=(d.z<0.&&kq.x>0.&&kq.x<1.&&kq.y>0.&&kq.y<1.)?texture2D(uClk,kq).a*(1.-smoothstep(.05,.5,uZoom)):0.;
    if(uKOnly>.5){ gl_FragColor=vec4(kt,kt,kt,1.); return; }
    float ks=(d.z<0.&&kq.x>0.&&kq.x<1.&&kq.y>0.&&kq.y<1.)?texture2D(uClk,kq+vec2(-.003,.008),5.2).a*(1.-smoothstep(.05,.5,uZoom)):0.; c*=1.-.42*ks*(1.-disc*veil)*max(uDay,uWarm*.6);
    c=mix(c,mix(mix(cMoon*.86+cGlow*.06,vec3(.93,.86,.74),.75*max(uSun,uWarm)),cClk,disc*smoothstep(.25,.6,veil)*lt),kt*.97);
    // long ink-wash clouds crossing the moon
    vec2 cp=vec2(az*3.2-uTime*.006,e*15.);
    float cl=fbm(cp+vec2(0.,fbm(cp*1.6+9.)*1.6)), cover=smoothstep(.47-.2*uCloud,.74-.1*uCloud,cl)*smoothstep(.02,.13,e)*smoothstep(.75,.25,e);
    vec3 cc=mix(cZen*1.5+cMist*.22,cGlow*.95+cMoon*.5,exp(-ang*4.4)*smoothstep(.85,.45,cl));
    cc=mix(cc,mix(cMist*.82+cGlow*.10,cGlow*1.02+cMoon*.10,smoothstep(.80,.45,cl)),uDay*.85); cc=mix(cc,mix(cZen*1.6+cMist*.3,cMoon*.75+cGlow*.35,smoothstep(.82,.48,cl)*exp(-max(e-.02,0.)*3.2)),uWarm*.75*(1.-.5*uCloud));
    cc+=cGlow*uFlash*(.6+1.2*n2(cp*2.+5.));
    c=mix(c,cc*(1.-.25*uRain),cover*mix(.86,mix(.8,.22,kt),max(uCloud,kt)));
    // mountains: an eroded 3D landscape, photographed once; tinted, lit and misted live
    vec2 mu=vec2((az+uCam.x*.0011+.8)/1.6,(e+.015)/.2575); vec4 mt=texture2D(uMt,clamp(mu,.001,.999)); mt.a*=step(mu.y,.998);
    float ml=mt.r,far=mt.b, mg=max(dot(d,uMoon),0.);
    vec3 rock=mix(cInk*.9,cMist*.95+cGlow*.10,ml*1.15), snowc=mix(cMist*.50,cGlow*1.06+cMoon*.20,smoothstep(.06,.80,ml));
    vec3 mc2=mix(rock,snowc,clamp(mt.g+max(uFrost*.75,uSnow)*smoothstep(.18,.75,ml)*.8-uHeat*.5*(1.-mt.g),0.,1.)); mc2*=mix(vec3(1.),uAmb,.35);
    float hz=1.-exp(-(.10+far*1.25)*(1.+.8*max(uRain,uSnow)+.25*uCloud)); mc2=mix(mc2,mistCol(d)*.95,hz*.80);
    // banks of mist lying in the valleys, thicker between the farther ranges
    float bank=fbm(vec2(az*7.+uTime*.012+far*5.,e*42.-far*9.)); mc2=mix(mc2,mistCol(d)*1.10,smoothstep(.40,.72,bank)*smoothstep(.095,.015,e)*smoothstep(.03,.30,far+.10)*.85);
    c=mix(c,mc2,mt.a);
    c=mix(c,mistCol(d),smoothstep(.022,-.008,e));
    gl_FragColor=vec4(c,1.);
  }`}));return n.renderOrder=-10,n.frustumCulled=!1,n}var Jf={Projects:16757575,Career:16739166,Education:11967743,Skills:9226495,Knowledge:9433308,Learning:8316578,Life:16769162,Me:16777215,People:16777215,AIOS:16777215,Daily:11187391,History:11187391},kc=`uniform sampler2D uClk; uniform float uZoom; uniform vec3 uCam;
  float behind(vec3 s){ vec3 d=normalize(uCam+s*(300.-dot(uCam,s))); vec2 q=(d.xy/max(-d.z,.001)-vec2(.115,.315))/vec2(.66,.264)+.5;
    if(d.z>=0.||q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;
    return smoothstep(.06,.45,textureLod(uClk,q,3.).a)*(1.-smoothstep(.05,.5,uZoom)); }`,jf=240,Ft=n=>document.querySelector(n),Ri=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Qf(n,e,t){let i=[],s=new Map,r=[],a=[],o=[],l=[],c=0,u=-1,h=[],f=null,p=0,g=new pt;g.renderOrder=2,n.add(g);let x={transparent:!0,depthWrite:!1,blending:Zt,blendEquation:_i,blendSrc:ds,blendDst:wt,blendSrcAlpha:xs,blendDstAlpha:wt},m={uVis:{value:0},uT:{value:0},uPx:{value:devicePixelRatio||1},uOn:{value:0},uClk:{value:jr},uZoom:Ee.uZoom,uCam:Ee.uCam},d=new $e({...x,uniforms:m,vertexShader:kc+`attribute float size,seed,hot,big; attribute vec3 color; varying vec3 vC; varying float vA,vB;
      uniform float uVis,uT,uPx,uOn;
      void main(){ vC=color; vB=big; float tw=.78+.22*sin(uT*(.7+seed*1.9)+seed*40.)*(1.-.4*big);
        vA=uVis*tw*mix(1.,.3+.9*hot,uOn)*(1.-.93*behind(normalize(position))*(1.-hot)); gl_PointSize=size*(1.+hot*.5)*uPx; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vC; varying float vA,vB;
      void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float e=1.-r;
        float core=exp(-r*mix(26.,120.,vB)),halo=exp(-r*mix(4.,11.,vB))*.34*e; vec2 q=abs(p); float ray=vB*(exp(-q.y*38.-q.x*3.6)+exp(-q.x*38.-q.y*3.6))*.55*e;
        gl_FragColor=vec4(mix(vC,vec3(1.),core*.75)*(core*2.6+halo*1.3+ray*1.2),min(1.,vA*(core*1.5+halo+ray))); }`}),y=new $e({...x,uniforms:m,vertexShader:`attribute vec3 color; attribute float a,t,k; varying vec3 vC,vD; varying float vA,vT,vK; uniform float uVis;
      void main(){ vC=color; vD=position; vA=a*uVis; vT=t; vK=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:kc+`uniform float uT; varying vec3 vC,vD; varying float vA,vT,vK; void main(){ float f=fract(uT*.045+vK)*5.,d=vT-f,g=exp(-d*d*(d<0.?26.:260.))*step(f,1.4);
      float ends=smoothstep(0.,.1,vT)*smoothstep(1.,.9,vT); gl_FragColor=vec4(mix(vC,vec3(1.),g*.7),min(1.,vA*(.35+.65*ends)*(1.+g*2.6))*(1.-.96*behind(normalize(vD)))); }`}),v=new $e({...x,uniforms:{...m,uNoise:Ee.uNoise},side:it,vertexShader:"attribute vec3 color; attribute float k; varying vec2 vU; varying vec3 vC,vD; varying float vK; void main(){ vU=uv*2.-1.; vC=color; vK=k; vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:kc+`uniform float uVis,uT; uniform sampler2D uNoise; varying vec2 vU; varying vec3 vC,vD; varying float vK;
      float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoise,(i+f+.5)/256.).r; } float fb(vec2 p){ return .5*n2(p)+.25*n2(p*2.1+7.)+.125*n2(p*4.3+3.)+.07*n2(p*8.7+9.); }
      void main(){ vec2 p=vU+.35*(vec2(fb(vU*1.7+vK*19.),fb(vU*1.7+vK*31.+5.))-.47); float r=dot(p,p),m=fb(vU*2.6+vK*50.+uT*.012); float a=smoothstep(1.,.0,r)*smoothstep(.3,.72,m)*uVis*.075; gl_FragColor=vec4(mix(vC,vec3(.62,.76,.95),.5)*(.6+m),a*(1.-.7*behind(normalize(vD)))); }`}),_=new $e({...x,side:it,uniforms:{...m,uM:{value:-1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uM,uVis; varying vec2 vU; void main(){ float h=uM*1.45,d=h-vU.x,a=step(0.,d)*exp(-d*7.)*exp(-pow((vU.y-.5)*9.,2.)*(1.+d*4.))*smoothstep(0.,.1,uM)*smoothstep(1.,.6,uM); gl_FragColor=vec4(vec3(.86,.94,1.)*(1.+2.*exp(-d*60.)),a*uVis); }"}),S=new He(new kt(1,1),_);S.frustumCulled=!1,S.renderOrder=5,S.visible=!1;let T=0,R=14,L=null,Y=null,M=[];function A(N,B){let k=new Map;N.forEach((C,q)=>{let j=C.f||"Home";(k.get(j)||k.set(j,[]).get(j)).push(q)});let K=[...k].filter(([,C])=>C.length<3);if(K.length>1){let C=K.flatMap(([q,j])=>(k.delete(q),j));k.set("Me",(k.get("Me")||[]).concat(C))}let Z=[...k].sort((C,q)=>q[1].length-C[1].length).map(([C,q],j)=>({f:C,v:q,r:.13+.062*Math.sqrt(q.length),x:Math.cos(j*2.4)*(.3+.2*j),y:Math.sin(j*2.4)*.3}));for(let C=0;C<500;C++)Z.forEach((q,j)=>{q.x*=.996,q.y*=.985,Z.forEach((w,E)=>{if(E<=j)return;let H=w.x-q.x,ne=(w.y-q.y)*1.25,ie=Math.hypot(H,ne)+1e-4,re=(q.r+w.r)*1.04-ie;if(re>0){let we=re*.5/ie;q.x-=H*we,w.x+=H*we,q.y-=ne*we*.8,w.y+=ne*we*.8}}),q.y=Math.max(-.62+q.r,Math.min(.62-q.r,q.y))});let de=new Float32Array(N.length),ce=new Float32Array(N.length);M=[],Z.forEach((C,q)=>{let j=C.v.length,w=[],E=[];C.v.sort((Pe,J)=>B[J]-B[Pe]),C.v.forEach((Pe,J)=>{let me=J*2.39996+q,Re=Math.sqrt((J+.3)/j);w.push(Math.cos(me)*Re),E.push(Math.sin(me)*Re)});let H=new Map(C.v.map((Pe,J)=>[Pe,J])),ne=r.filter(([Pe,J])=>H.has(Pe)&&H.has(J)).map(([Pe,J])=>[H.get(Pe),H.get(J)]),ie=1.55/Math.sqrt(j);for(let Pe=0;Pe<260;Pe++){let J=.06*(1-Pe/260),me=new Float32Array(j),Re=new Float32Array(j);for(let oe=0;oe<j;oe++){me[oe]-=w[oe]*.25,Re[oe]-=E[oe]*.25;for(let ve=oe+1;ve<j;ve++){let xe=w[oe]-w[ve],Fe=E[oe]-E[ve],Le=Math.hypot(xe,Fe)+.001,Ue=Math.min(3,(ie/Le)**3)*.5;me[oe]+=xe/Le*Ue,Re[oe]+=Fe/Le*Ue,me[ve]-=xe/Le*Ue,Re[ve]-=Fe/Le*Ue}}for(let[oe,ve]of ne){let xe=w[ve]-w[oe],Fe=E[ve]-E[oe],Le=Math.hypot(xe,Fe)+.001,Ue=(Le-ie)*.3;me[oe]+=xe/Le*Ue,Re[oe]+=Fe/Le*Ue,me[ve]-=xe/Le*Ue,Re[ve]-=Fe/Le*Ue}for(let oe=0;oe<j;oe++){let ve=Math.hypot(me[oe],Re[oe])||1,xe=Math.min(ve*.2,J)/ve;w[oe]+=me[oe]*xe,E[oe]+=Re[oe]*xe}}let re=Math.max(...w.map((Pe,J)=>Math.hypot(Pe,E[J])),.001)*1.06;C.v.forEach((Pe,J)=>{w[J]/=re,E[J]/=re,de[Pe]=C.x+w[J]*C.r,ce[Pe]=C.y+E[J]*C.r});let we=new Set(ne.map(([Pe,J])=>Pe<J?Pe+","+J:J+","+Pe)),ye=Array(j).fill(1e9),Ce=Array(j).fill(-1),De=Array(j).fill(!1);ye[0]=0;for(let Pe=0;Pe<j;Pe++){let J=-1;for(let me=0;me<j;me++)!De[me]&&(J<0||ye[me]<ye[J])&&(J=me);De[J]=!0,Ce[J]>=0&&M.push([C.v[Ce[J]],C.v[J]]);for(let me=0;me<j;me++)if(!De[me]){let Re=Math.hypot(w[me]-w[J],E[me]-E[J])*(we.has(J<me?J+","+me:me+","+J)?.55:1);Re<ye[me]&&(ye[me]=Re,Ce[me]=J)}}});let b=Math.max(...Z.map(C=>Math.abs(C.x)+C.r)),W=Math.max(...Z.map(C=>Math.abs(C.y)+C.r)),D=.47*Math.min(1.5,Math.max(1,innerWidth/innerHeight/1.54)),U=(C,q)=>{let j=-.255+D+C/b*D,w=.35+q/W*.15;return new P(Math.sin(j)*Math.cos(w),Math.sin(w),-Math.cos(j)*Math.cos(w)).multiplyScalar(jf)};return{pos:N.map((C,q)=>U(de[q],ce[q])),areas:Z.map((C,q)=>({f:C.f,n:C.v.length,k:q*.618%1,q:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([j,w])=>U(C.x+j*C.r*1.55,C.y+w*C.r*1.55)),p:U(C.x,C.y)}))}}let z=null;function $(N){z=N,u=-1,c=0,g.clear(),s=new Map(N.map((J,me)=>[J.t.toLowerCase(),me])),r=[];let B=new Set;N.forEach((J,me)=>J.l.forEach(Re=>{let oe=s.get(Re.toLowerCase());if(oe==null||oe===me)return;let ve=me<oe?me+","+oe:oe+","+me;B.has(ve)||(B.add(ve),r.push([me,oe]))}));let k=new Array(N.length).fill(0);r.forEach(([J,me])=>{k[J]++,k[me]++});let{pos:K,areas:Z}=A(N,k);i=N.map((J,me)=>({...J,p:K[me],deg:k[me],c:new Oe(Jf[J.f]??14673646)}));let de=new je,ce=i.length,b=new Set(Z.flatMap(J=>i.map((me,Re)=>[me,Re]).filter(([me])=>(me.f||"Home")===J.f).sort((me,Re)=>Re[0].deg-me[0].deg).slice(0,J.n>14?2:1).map(me=>me[1]))),W=i.map((J,me)=>b.has(me)?1:0);de.setAttribute("big",new Se(W,1)),de.setAttribute("position",new Se(i.flatMap(J=>J.p.toArray()),3)),de.setAttribute("color",new Se(i.flatMap(J=>J.c.toArray()),3)),de.setAttribute("size",new Se(i.map((J,me)=>W[me]?34+Math.min(18,J.deg):9+Math.min(7,Math.sqrt(J.deg)*1.9)),1)),de.setAttribute("seed",new Se(i.map((J,me)=>me*.618%1),1)),de.setAttribute("hot",new Se(new Float32Array(ce),1)),L=new Si(de,d),L.frustumCulled=!1;let D=new Set(M.map(([J,me])=>J<me?J+","+me:me+","+J)),U=r.filter(([J,me])=>!D.has(J+","+me));a=M.concat(U),o=a.map((J,me)=>me<M.length?.4:0);let C=new Set(r.map(J=>J.join()));l=a.map(([J,me])=>C.has(J<me?J+","+me:me+","+J));let q=new je,j=[],w=[],E=[],H=[],ne=[];a.forEach(([J,me],Re)=>{j.push(...i[J].p.toArray(),...i[me].p.toArray());let oe=i[J].c.clone().lerp(i[me].c,.5).lerp(new Oe(14674674),.35);w.push(...oe.toArray(),...oe.toArray()),E.push(o[Re],o[Re]),H.push(0,1);let ve=Re*.618%1;ne.push(ve,ve)});let ie=(J,me,Re)=>q.setAttribute(J,new Se(me,Re));ie("position",j,3),ie("color",w,3),ie("a",E,1),ie("t",H,1),ie("k",ne,1),Y=new ur(q,y),Y.frustumCulled=!1;let re=new je,we=[],ye=[],Ce=[],De=[];Z.forEach(J=>{let me=new Oe(Jf[J.f]??14673646);for(let Re of[0,1,2,0,2,3])we.push(...J.q[Re].toArray()),ye.push(...[[0,0],[1,0],[1,1],[0,1]][Re]),Ce.push(...me.toArray()),De.push(J.k)}),re.setAttribute("position",new Se(we,3)),re.setAttribute("uv",new Se(ye,2)),re.setAttribute("color",new Se(Ce,3)),re.setAttribute("k",new Se(De,1));let Pe=new He(re,v);Pe.frustumCulled=!1,Pe.renderOrder=4,L.renderOrder=Y.renderOrder=5,g.add(Pe,Y,L,S)}function F(N){if(N===u||!L)return;u=N;let B=L.geometry.attributes.hot,k=Y.geometry.attributes.a;B.array.fill(0);for(let Z=0;Z<o.length;Z++)k.array[Z*2]=k.array[Z*2+1]=N<0?o[Z]:o[Z]*.3;c=N<0?0:1,N>=0&&(B.array[N]=1,a.forEach(([Z,de],ce)=>{l[ce]&&(Z===N||de===N)&&(k.array[ce*2]=k.array[ce*2+1]=.95,B.array[Z===N?de:Z]=.75)})),B.needsUpdate=k.needsUpdate=!0;let K=Ft("#star");N<0?K.classList.remove("on"):(K.textContent=i[N].t,K.classList.add("on"))}let G=new P;function X(N,B){if(p<.3||!i.length||document.body.classList.contains("open")||document.body.classList.contains("leaf"))return-1;let k=-1,K=225;for(let Z=0;Z<i.length;Z++){if(G.copy(i[Z].p).add(g.position).project(e),G.z>1)continue;let de=(G.x+1)/2*innerWidth,ce=(1-G.y)/2*innerHeight,b=(de-N)**2+(ce-B)**2;b<K&&(K=b,k=Z)}if(k>=0){G.copy(i[k].p).add(g.position).project(e);let Z=Ft("#star");Z.style.left=(G.x+1)/2*innerWidth+"px",Z.style.top=(1-G.y)/2*innerHeight+"px"}return k}function te(N){N=N.replace(/^---\n[\s\S]*?\n---\n/,"");let B=[],k=N.split(`
`),K=null,Z=null,de=!1,ce=W=>Ri(W).replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g,(D,U,C)=>`<a class="wl${s.has(U.toLowerCase())?"":" miss"}" data-t="${Ri(U)}">${Ri(C||U)}</a>`).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a class="ext" data-u="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\{([^}]+)\}/g,"<mark>{$1}</mark>"),b=()=>{K&&(B.push(`</${K}>`),K=null),Z&&(B.push("</table>"),Z=null)};for(let W of k){let D=W.trimEnd();if(D.startsWith("```")){b(),de=!de,B.push(de?"<pre>":"</pre>");continue}if(de){B.push(Ri(D));continue}let U;if(U=D.match(/^(#{1,3})\s+(.*)/))b(),B.push(`<h${U[1].length}>${ce(U[2])}</h${U[1].length}>`);else if(/^\|.*\|$/.test(D)){if(/^\|[\s:-]+\|/.test(D)&&!/[a-z0-9]/i.test(D))continue;Z||(K&&(B.push(`</${K}>`),K=null),B.push("<table>"),Z=1),B.push("<tr>"+D.slice(1,-1).split("|").map(C=>`<td>${ce(C.trim())}</td>`).join("")+"</tr>")}else if((U=D.match(/^\s*[-*]\s+(.*)/))||(U=D.match(/^\s*\d+\.\s+(.*)/))){let C=/^\s*\d+\./.test(D)?"ol":"ul";Z&&(B.push("</table>"),Z=null),K!==C&&(K&&B.push(`</${K}>`),B.push(`<${C}>`),K=C),B.push(`<li>${ce(U[1])}</li>`)}else/^>\s?/.test(D)?(b(),B.push(`<blockquote>${ce(D.replace(/^>\s?/,""))}</blockquote>`)):D.trim()?(b(),B.push(`<p>${ce(D)}</p>`)):b()}return b(),B.join("")}function Q(N){document.body.classList.toggle("leaf",N),N?(F(-1),f||ee()):f=null}function ee(){f=null,Ft("#lt").textContent="Notes",Ft("#lobs").hidden=!0;let N=Ft("#lfind").value.trim().toLowerCase(),B=N?i.filter(k=>k.t.toLowerCase().includes(N)||k.f.toLowerCase().includes(N)):[...i].sort((k,K)=>K.deg-k.deg).slice(0,40);Ft("#lbody").innerHTML=(h.length&&!N?`<h3>Today's 3</h3><ol>${h.map(k=>`<li>${te(k).replace(/^<p>|<\/p>$/g,"")}</li>`).join("")}</ol>`:"")+`<h3>${N?"Found":"Most linked"}</h3><ul class="idx">${B.map(k=>`<li><a class="wl" data-t="${Ri(k.t)}">${Ri(k.t)}</a><span>${Ri(k.f||"Home")}</span></li>`).join("")||"<li>No note by that name.</li>"}</ul>`,Ft("#lfind").parentElement.hidden=!1}function ae(N){t({type:"note",title:N}),document.body.classList.add("leaf"),F(-1)}function le(N){if(!N.text){Ft("#lbody").innerHTML=`<p>Couldn't open \u201C${Ri(N.title)}\u201D.</p>`;return}f=N.title,Ft("#lt").textContent=N.title,Ft("#lobs").hidden=!1,Ft("#lfind").parentElement.hidden=!0,Ft("#lbody").innerHTML=te(N.text.replace(/^(---\n[\s\S]*?\n---\n)?\s*#\s+[^\n]*\n/,"")),Ft("#lbody").scrollTop=0}let fe=innerWidth/innerHeight,_e=0;addEventListener("resize",()=>{clearTimeout(_e),_e=setTimeout(()=>{let N=innerWidth/innerHeight;Math.abs(N-fe)>.15&&z&&(fe=N,$(z))},400)}),Ft("#lbody").addEventListener("click",N=>{let B=N.target.closest("a");B&&(B.dataset.t?ae(B.dataset.t):B.dataset.u&&t({type:"url",url:B.dataset.u}))}),Ft("#lclose").onclick=()=>Q(!1),Ft("#lback").onclick=()=>{f?ee():Q(!1)},Ft("#lobs").onclick=()=>f&&t({type:"obsidian",title:f}),Ft("#lfind").oninput=ee,Ft("#lcap").addEventListener("keydown",N=>{if(N.key==="Enter"&&!N.shiftKey){N.preventDefault();let B=N.target.value.trim();B&&(t({type:"capture",text:B}),N.target.value="",N.target.placeholder="Saved to today\u2019s note \u2713",setTimeout(()=>N.target.placeholder="Jot a note \u2014 Enter saves it to today",2400))}}),addEventListener("keydown",N=>{N.key==="Escape"&&document.body.classList.contains("leaf")&&(N.stopPropagation(),Q(!1))},!0);function V(N){h=N||[];let B=Ft("#today3");B.innerHTML=h.length?h.map(k=>`<li><span>${Ri(k.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g,"$1").replace(/\*\*/g,""))}</span></li>`).join(""):""}return{group:g,get count(){return i.length},receive(N){if(N.type==="vault"){N.notes=N.notes.filter(k=>k.f!=="Daily"&&k.f!=="History");let B=JSON.stringify(N.notes.map(k=>[k.t,k.l.length]));B!==this._k&&(this._k=B,$(N.notes)),V(N.today),!f&&document.body.classList.contains("leaf")&&ee()}else N.type==="noteText"&&le(N)},tick(N,B,k){g.position.copy(e.position);let K=k?0:.16+.84*(1-Math.min(1,Ee.uDay.value*1.6));if(p+=(K-p)*Math.min(1,N*2),m.uVis.value=p,m.uT.value=B,m.uOn.value+=(c-m.uOn.value)*Math.min(1,N*6),T+=N,T>R&&p>.6){T=0,R=18+Math.random()*40;let Z=-.35+Math.random()*.8,de=.42+Math.random()*.12,ce=new P(Math.sin(Z)*Math.cos(de),Math.sin(de),-Math.cos(Z)*Math.cos(de));S.position.copy(ce).multiplyScalar(jf),S.lookAt(e.position.clone().sub(g.position)),S.rotateZ(-.35-Math.random()*.5+(Math.random()<.4?Math.PI+.8:0)),S.scale.set(62,5,1),S.visible=!0}S.visible&&(_.uniforms.uM.value=T/.95,T>.95&&(S.visible=!1)),g.visible=p>.01},move(N,B){let k=X(N,B);return F(k),k>=0},click(N,B){let k=X(N,B);return k<0?!1:(ae(i[k].t),!0)},panel:Q,open:ae}}function ed(){let n=new kt(220,84,150,90);n.rotateX(-Math.PI/2),n.translate(0,0,-34);let e=new He(n,ht({vertexShader:"varying vec3 vW; void main(){ vec3 p=position; p.x+=floor(uCam.x/2.)*2.; p.y=terrain(p.xz)-.02; vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec3 vW; void main(){ float n=fbm(vW.xz*1.3); float g=gust(vW.xz); float d=length(vW-uCam);
    vec3 c=cMist*(.05+.1*n)+cGlow*(.05+.3*g)*smoothstep(10.,36.,d)*(.5+.6*n); gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return e.frustumCulled=!1,e}function Hc(n,e,t,i,s,r,a,o,l,c){let u=Xn(c),h=new Gt,f=[],p=[];for(let d=0;d<=l;d++){let y=d/l;if(f.push(-1,y,0,1,y,0),d<l){let v=d*2;p.push(v,v+1,v+2,v+1,v+3,v+2)}}h.setAttribute("position",new Se(f,3)),h.setIndex(p);let g=new Float32Array(n*4),x=new Float32Array(n*4);for(let d=0;d<n;d++)g.set([u()*e,t+(i-t)*Math.pow(u(),s),r+(a-r)*Math.pow(u(),1.5),u()*6.283],d*4),x.set([u(),u(),u(),o*(.6+.7*u())],d*4);h.setAttribute("aO",new gt(g,4)),h.setAttribute("aQ",new gt(x,4)),h.instanceCount=n;let m=new He(h,ht({side:it,uniforms:{uW:{value:e}},vertexShader:`attribute vec4 aO,aQ; uniform float uW; varying vec3 vW; varying vec3 vI; varying float vS;
  void main(){ float t=position.y; float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y);
    float g=gust(b), clump=n2(b*.55+40.); float H=aO.z*(.62+.65*clump)*mix(1.,.6,smoothstep(-26.,-36.,aO.y));
    float dist=length(b-uCam.xz); float w=aQ.w*(1.+dist*.035)*(1.-pow(t,1.6));
    float lean=.22+.75*g+.2*sin(uTime*(2.6+aQ.x*1.4)+aO.w*.5+b.x*.9)*(0.3+g)+(aQ.y-.5)*.55;
    float a=lean*t; vec3 p=vec3(b.x,0.,b.y); float ca=cos(aO.w),sa=sin(aO.w);
    p.xz+=vec2(mix(ca,1.,.35),sa*.55)*position.x*w;
    p.x+=H*sin(a)*t; p.z+=H*(aQ.z-.5)*.5*t*t; p.y=terrain(b)+H*cos(a*.85)*t; vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*1.1; p.y-=pk*H*t*t*.42; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4;
    vW=p; vI=vec3(t,g,aQ.x); vS=position.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec3 vW,vI; varying float vS;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    float t=vI.x; vec3 base=cInk*.5; vec3 dry=mix(vec3(.20,.17,.105),vec3(.095,.145,.14),vI.z);
    vec3 c=mix(base,dry*uGreen,smoothstep(.05,.85,t)); c*=.55+.75*vI.y;
    c+=(cMoon*.34*back+cGlow*.1)*t*t*(.35+1.1*vI.y); c*=.82+.18*abs(vS); c=mix(c,(cGlow*.42+vec3(.10,.12,.13))*(.5+.8*vI.y),max(uFrost,uSnow*.8)*smoothstep(.35,1.,t)*(.45+.55*vI.z)); c*=1.-.22*uRain*(1.-t);
    gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return m.frustumCulled=!1,m}function xy(){let n=document.createElement("canvas");n.width=256,n.height=512;let e=n.getContext("2d"),t=Xn(99);e.lineCap="round";let i=r=>[70+70*r*r,505-455*r];for(let r=0;r<19;r++){let a=.12+.82*r/19,[o,l]=i(a),c=r%2?1:-1,u=(150-70*a)*(.8+.4*t());for(let h=0;h<34;h++){let f=h/34,p=o+c*18*Math.sin(f*2.2)+f*u*.5,g=l-u*.86*f+f*f*u*.42;for(let x=0;x<5;x++){let m=-1.15+t()*1.7,d=9+t()*17;e.strokeStyle=`rgba(255,255,255,${.22+.4*t()})`,e.lineWidth=.7+t()*1.1,e.beginPath(),e.moveTo(p,g),e.lineTo(p+Math.cos(m)*d,g+Math.sin(m)*d),e.stroke()}}}let s=new un(n);return s.anisotropy=4,s}function td(n,e,t,i,s,r){let a=Xn(r),o=new Gt,l=[],c=[],u=7;for(let m=0;m<=u;m++)if(l.push(-.5,m/u,0,.5,m/u,0),m<u){let d=m*2;c.push(d,d+1,d+2,d+1,d+3,d+2)}o.setAttribute("position",new Se(l,3)),o.setIndex(c);let h=new Float32Array(n*4),f=new Float32Array(n*2),p=[];for(let m=0;m<n;m++)p.push([a()*e,t+(i-t)*Math.pow(a(),s),.95+.75*a(),a()*6.28]);p.sort((m,d)=>m[1]-d[1]),p.forEach((m,d)=>{h.set(m,d*4),f.set([a(),a()],d*2)}),o.setAttribute("aO",new gt(h,4)),o.setAttribute("aQ",new gt(f,2)),o.instanceCount=n;let g=m=>{let d=new He(o,ht({side:it,transparent:!m,depthWrite:m,uniforms:{uW:{value:e},uT:{value:m?null:xy()}},vertexShader:`attribute vec4 aO; attribute vec2 aQ; uniform float uW; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); float H=aO.z*mix(1.,.66,uLow)*mix(.8,1.1,n2(b*.4));
    ${m?"float t=position.y*.74; float w=.007;":"float t=.62+position.y*.6; float w=.25*(.75+.6*aQ.x);"}
    float a=(.16+.62*g+.13*sin(uTime*2.3+aO.w*.6+b.x*.5)*(.4+g))*t*(1.+t*.35); vec3 p=vec3(b.x+H*t*sin(a),terrain(b)+H*t*cos(a),b.y);
    p.x+=position.x*w*cos(a); p.y-=position.x*w*sin(a); vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*.8; p.y-=pk*H*t*t*.3; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4; vUv=vec2(position.x+.5,position.y); vW=p; vG=g;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    ${m?"vec3 c=cInk+vec3(.06,.05,.03); float al=1.;":`float al=texture2D(uT,vUv).a; if(al<.03) discard;
    float sh=texture2D(uT,vUv+vec2(.05,.035)).a; vec3 c=mix(vec3(.10,.095,.085),vec3(.36,.345,.31),vUv.y*.6+.4*vG)*(1.-.62*sh)+cMoon*back*(.95-.8*al*sh)*(.4+.55*vG); c=mix(c,vec3(.50,.54,.56)*(1.-.5*sh),max(uFrost,uSnow)*.55); al*=smoothstep(1.1,2.4,length(vW-uCam));`}
    gl_FragColor=vec4(applyMist(c,vW),al); }`}));return d.frustumCulled=!1,d.renderOrder=m?0:3,d},x=new pt;return x.add(g(!0),g(!1)),x}function yy(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=Xn(321);e.lineCap="round",e.lineJoin="round";let i=256,s=338,r=(l,c,u,h,f)=>{let p=[];for(let g=0;g<=22;g++){let x=g/22,m=l+u*x*x*1.9,d=c*x;p.push([g?p[g-1][0]+Math.cos(m)*c/22:i+Math.cos(l)*9,g?p[g-1][1]+Math.sin(m)*c/22:s+Math.sin(l)*7])}for(let g=1;g<p.length;g++){let x=g/p.length,m=h*Math.sin(Math.PI*Math.min(1,.16+x*.84))*(1+.22*Math.sin(x*21+l*9)),d=f*(.55+.6*Math.sin(x*2.6));e.strokeStyle=`rgb(${Math.min(255,120+135*d)|0},${8+46*d*d|0},${14+38*d*d|0})`,e.lineWidth=Math.max(1.2,m),e.beginPath(),e.moveTo(...p[g-1]),e.lineTo(...p[g]),e.stroke()}e.strokeStyle=`rgba(255,${120*f|0},${96*f|0},.45)`,e.lineWidth=1,e.beginPath(),p.forEach((g,x)=>x?e.lineTo(g[0]-1,g[1]-1.2):e.moveTo(...g)),e.stroke()},a=l=>{let c=172+t()*50,u=l<-Math.PI/2?-1:1,h=i+Math.cos(l)*c*1.05,f=s+Math.sin(l)*c*.86-18,p=i+Math.cos(l)*c*.95,g=s+Math.sin(l)*c*.25+12;e.strokeStyle="rgba(196,26,34,.92)",e.lineWidth=2.5,e.beginPath(),e.moveTo(i,s),e.quadraticCurveTo(p,g,h,f),e.stroke(),e.fillStyle="#5b1416",e.beginPath(),e.ellipse(h,f,5.4,2.3,l+.9*u,0,7),e.fill(),e.fillStyle="rgba(240,190,90,.8)",e.fillRect(h-1,f-1,2,2)};e.strokeStyle="#31402a",e.lineWidth=8,e.beginPath(),e.moveTo(i,s),e.lineTo(i+3,512),e.stroke(),e.strokeStyle="rgba(130,150,96,.6)",e.lineWidth=2,e.beginPath(),e.moveTo(i-2,s),e.lineTo(i+1,512),e.stroke();for(let l=0;l<17;l++)a(-Math.PI*(.04+.92*(l+t()*.5)/17));for(let l=0;l<2;l++)for(let c=0;c<19;c++){let u=(c+.5+(t()-.5)*.6)/19,h=-Math.PI*(.02+.96*u),f=u<.5?1:-1;r(h,(l?118:142)*(.82+.32*t()),f*(l?.62:.78)*(.7+.7*t())*(.55+.9*Math.abs(u-.5)*1.4),l?7.2:6,l?.6+.5*t():.25+.4*t())}let o=new un(n);return o.anisotropy=8,o}function nd(n,e,t){let i=Xn(t),s=new Gt;s.setAttribute("position",new Se([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=[],a=[];for(let l=0;l<16;l++)a.push([i()*e,4-13*Math.pow(i(),1.2)]);for(let l=0;l<n;l++){let c=a[l%16],u=i()*6.28,h=Math.sqrt(i())*1.5;r.push([c[0]+Math.cos(u)*h*1.5,Math.min(4.2,c[1]+Math.sin(u)*h*.8),.62+.3*i(),i()*6.28])}r.sort((l,c)=>l[1]-c[1]),s.setAttribute("aO",new gt(new Float32Array(r.flat()),4)),s.instanceCount=n;let o=new He(s,ht({side:it,transparent:!0,depthWrite:!1,uniforms:{uW:{value:e},uT:{value:yy()}},vertexShader:`attribute vec4 aO; uniform float uW; varying vec2 vUv; varying vec3 vW;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); vec3 p=vec3(b.x+g*.24+.035*sin(uTime*3.+aO.w)*(.4+g),terrain(b)+aO.z,b.y);
   p.xy+=vec2(position.x*(fract(aO.w*7.)>.5?1.:-1.),position.y-.34)*(.36+.1*fract(aO.w*3.)); vUv=position.xy+vec2(.5,0.); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.05) discard;
   vec3 c=pow(t.rgb,vec3(2.2)); c*=mix(vec3(.80,.86,.9),vec3(1.12,1.0,.92),fract(vW.x*1.37+vW.z*.71)); float bk=pow(max(dot(normalize(vW-uCam),uMoon),0.),4.); c*=.16+.42*vUv.y*vUv.y+.5*bk*vUv.y; gl_FragColor=vec4(applyMist(c,vW),t.a); }`}));return o.frustumCulled=!1,o.renderOrder=2,o}var vr={uPet:{value:0},uMuch:{value:1},cA:{value:new Oe},cB:{value:new Oe}};function id(n){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle="#fff",t.save(),t.translate(64,70),t.beginPath();for(let o=0;o<7;o++){let l=-Math.PI/2+(o-3)*.74,c=[34,46,56,62,56,46,34][o];t.moveTo(0,0),t.quadraticCurveTo(Math.cos(l-.3)*c*.6,Math.sin(l-.3)*c*.6,Math.cos(l)*c,Math.sin(l)*c),t.quadraticCurveTo(Math.cos(l+.3)*c*.6,Math.sin(l+.3)*c*.6,0,0)}t.fill(),t.fillRect(-1.5,0,3,44),t.restore(),t.translate(192,64),t.beginPath(),t.moveTo(0,50),t.bezierCurveTo(-46,22,-44,-34,-12,-50),t.lineTo(0,-36),t.lineTo(12,-50),t.bezierCurveTo(44,-34,46,22,0,50),t.fill();let i=Xn(5),s=new Gt;s.setAttribute("position",new Se([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4);for(let o=0;o<n*4;o++)r[o]=i();s.setAttribute("aO",new gt(r,4)),s.instanceCount=n;let a=new He(s,ht({side:it,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new un(e)},...vr},vertexShader:`attribute vec4 aO; uniform float uPet,uMuch; varying vec2 vUv; varying vec3 vW; varying float vL,vR;
  void main(){ float sp=mix(1.5,.95,uPet)+aO.w*mix(2.1,1.3,uPet); float W=18.; float t=uTime*sp+aO.x*W; vec3 o; o.x=mod(t-uCam.x,W)-W*.5+uCam.x; o.z=uCam.z-1.9-aO.y*13.;
    o.y=.5+aO.z*3.8+.45*sin(t*.7+aO.y*20.)+.15*sin(t*1.9); float a=t*1.7+aO.z*9.,b=t*1.1+aO.x*9.;
    vec3 p=position*(.028+.024*aO.w)*mix(1.,.62,uPet)*step(fract(aO.x*7.31+aO.z*3.7),uMuch); p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy; vec3 q=vec3(p.x,p.y*cos(b),p.y*sin(b));
    vL=abs(cos(b)); vR=aO.w; vUv=vec2((position.x*.5+.5+step(.5,uPet))*.5,position.y*.5+.5); vW=o+q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cA,cB; varying vec2 vUv; varying vec3 vW; varying float vL,vR; void main(){ float a=texture2D(uT,vUv).a; if(a<.1) discard;
    vec3 rd=normalize(vW-uCam); vec3 c=mix(cA,cB,vR)*(.45+.6*vL)*(1.+1.4*pow(max(dot(rd,uMoon),0.),8.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return a.frustumCulled=!1,a.renderOrder=5,a}function sd(n=210){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.fillStyle="#fff",t.translate(32,32),t.beginPath(),t.moveTo(0,28),t.bezierCurveTo(-26,12,-24,-20,-6,-28),t.lineTo(0,-20),t.lineTo(6,-28),t.bezierCurveTo(24,-20,26,12,0,28),t.fill();let i=Xn(83),s=new Gt;s.setAttribute("position",new Se([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4),a=new Float32Array(n*4);for(let l=0;l<n*4;l++)r[l]=i(),a[l]=i();s.setAttribute("aO",new gt(r,4)),s.setAttribute("aQ",new gt(a,4)),s.instanceCount=n;let o=new He(s,ht({side:it,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new un(e)},uAge:{value:-1},uFrom:{value:new P}},vertexShader:`attribute vec4 aO,aQ; uniform float uAge; uniform vec3 uFrom; varying vec2 vUv; varying vec3 vW; varying float vL,vA;
  void main(){ float t=max(uAge-aQ.x*.55,0.); float e=1.-exp(-t*(.85+.7*aQ.y));
    vec3 a=uFrom+vec3((aO.x-.5)*2.2,(aO.y-.3)*2.4,0.), b=vec3(uCam.x+(aO.x-.5)*13.-2.2,.6+aO.y*3.6,uCam.z-3.-aO.z*aO.z*12.);
    vec3 o=mix(a,b,e); o.y+=1.5*sin(3.1416*e)*(.4+aQ.z); o.x+=1.15*t*e+.35*sin(t*2.1+aO.w*20.)*e; o.y+=.22*sin(t*2.7+aO.x*17.)*e-.22*t*e;
    float k=t*(3.2+3.*aQ.z)+aO.w*9.,l=t*2.3+aQ.w*9.; vec3 p=position*(.022+.024*aQ.w)*(1.+2.6*(1.-e)); p.xy=mat2(cos(k),-sin(k),sin(k),cos(k))*p.xy;
    vL=abs(cos(l)); vA=step(0.,uAge)*smoothstep(0.,.25,t)*smoothstep(5.6,3.6,t); vUv=position.xy*.5+.5; vW=o+vec3(p.x,p.y*cos(l),p.y*sin(l)); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vL,vA; void main(){ float a=texture2D(uT,vUv).a*vA; if(a<.03) discard;
    vec3 c=mix(vec3(.10,.003,.005),vec3(.30,.014,.016),vL)*(1.+.9*pow(max(dot(normalize(vW-uCam),uMoon),0.),6.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o}function rd(n=90){let e=Xn(61),t=new Gt;t.setAttribute("position",new Se([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new gt(i,4)),t.instanceCount=n;let s=new He(t,ht({transparent:!0,depthWrite:!1,blending:ln,uniforms:{uAmt:{value:0}},vertexShader:`attribute vec4 aO; uniform float uAmt; varying vec2 vQ; varying float vB; void main(){ float t=uTime*(.16+.16*aO.w)+aO.x*40.; vec3 p; p.x=mod(aO.x*24.+1.3*sin(t)+.6*sin(t*2.3+aO.y*9.)-uCam.x,24.)-12.+uCam.x; p.z=uCam.z-2.4-aO.y*aO.y*17.+.8*cos(t*.8); p.y=terrain(p.xz)+.55+aO.z*1.25+.28*sin(t*1.7+aO.z*8.);
    float ph=fract(uTime*(.13+.09*aO.z)+aO.w); vB=smoothstep(0.,.10,ph)*smoothstep(.46,.12,ph)*uAmt; float s=.018+.10*vB; vQ=position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying vec2 vQ; varying float vB; void main(){ float d=length(vQ); if(d>1.) discard; float a=exp(-d*d*42.)*3.2+exp(-d*d*7.)*.26*(1.-d); gl_FragColor=vec4(vec3(.78,1.,.28)*a*vB,1.); }"}));return s.frustumCulled=!1,s.renderOrder=8,s}function od(n=11){let e=new Gt,t=[],i=[],s=[],r=u=>{let h=t.length/3;[[0,.1,-.02],[0,-.16,0],[.3,.13,0],[.3,-.1,0],[.66,.05,0],[.66,-.09,0],[1,-.16,0]].forEach(f=>{t.push(f[0]*u,0,f[1]),i.push(f[0])}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(f=>s.push(...f.map(p=>h+p)))};r(1),r(-1);let a=t.length/3;[[0,0,.46],[-.045,0,.16],[.045,0,.16],[-.06,0,-.12],[.06,0,-.12],[-.07,0,-.36],[.07,0,-.36]].forEach(u=>{t.push(...u),i.push(0)}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(u=>s.push(...u.map(h=>a+h))),e.setAttribute("position",new Se(t,3)),e.setAttribute("aX",new Se(i,1)),e.setIndex(s);let o=Xn(17),l=new Float32Array(n*4);for(let u=0;u<n;u++){let h=Math.ceil(u/2),f=u%2?1:-1;l.set([-h*1.5+(o()-.5)*.6,(o()-.5)*.7-h*.1,f*h*1.15+(o()-.5)*.5,o()],u*4)}e.setAttribute("aO",new gt(l,4)),e.instanceCount=n;let c=new He(e,ht({side:it,uniforms:{uAt:{value:new P},uDir:{value:1},uSz:{value:1}},vertexShader:`attribute float aX; attribute vec4 aO; uniform vec3 uAt; uniform float uDir,uSz; varying vec3 vW; void main(){ float t=uTime*(6.4+aO.w*.9)+aO.w*20.; float gl=smoothstep(.25,.55,sin(uTime*.45+aO.w*9.+aO.x*.3)); float f=sin(t)*mix(.62,.06,gl)+.10; float f2=sin(t-.9)*mix(.75,.05,gl);
    vec3 p=position; float s=sign(p.x); p.y+=aX*f+max(aX-.3,0.)*f2*.8; p.x=s*abs(p.x)*(1.-.18*abs(f)); p.y+=-.10*sin(t)*(1.-gl);
    vec3 q=vec3(p.z*uDir,p.y,p.x); q.y+=.28*q.z; vec3 o=aO.xyz; o.x*=uDir; o.y+=.25*sin(uTime*.8+aO.w*12.); vec3 w=uAt+o+q*uSz; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"varying vec3 vW; void main(){ vec3 c=cInk*.7; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c*uAmb,m,.42),1.); }"}));return c.frustumCulled=!1,c.visible=!1,c}function ad(){let n=new pt;return[-5,-11,-19,-30].forEach((e,t)=>{let i=new kt(130,4.5+t*1.6),s=new He(i,ht({transparent:!0,depthWrite:!1,uniforms:{uZ:{value:e},uA:{value:[.26,.36,.46,.5][t]}},vertexShader:"uniform float uZ; varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=vec3(position.x+uCam.x,position.y+1.1+terrain(vec2(uCam.x,uZ)),uZ); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`uniform float uA,uZ; varying vec2 vUv; varying vec3 vW; void main(){ float n=fbm(vec2(vW.x*.13-uTime*.1+uZ,vW.y*.5+uTime*.02)); float a=smoothstep(.36,.75,n)*smoothstep(0.,.35,vUv.y)*smoothstep(1.,.45,vUv.y)*uA;
   gl_FragColor=vec4(mistCol(normalize(vW-uCam))*1.12,a); }`}));s.frustumCulled=!1,s.renderOrder=1,n.add(s)}),n}function ld(n=7){let t=new Gt,i=[],s=[];for(let a=0;a<=220;a++)if(i.push(a/220,-1,0,a/220,1,0),a<220){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}t.setAttribute("position",new Se(i,3)),t.setIndex(s),t.setAttribute("aI",new gt(new Float32Array([...Array(n).keys()]),1)),t.instanceCount=n;let r=new He(t,ht({side:it,transparent:!0,depthWrite:!1,vertexShader:`attribute float aI; varying float vA,vS; float hh(float q){ return fract(sin(q*91.7)*4758.5); }
  vec3 path(float u,vec4 r,float L){ float curl=step(.4,r.w)*(.24+.16*r.x); float f=6.2832*smoothstep(.44,.58,u); return vec3(u*L*.82+curl*sin(f), .34*sin(u*5.+r.x*6.28)+.13*sin(u*11.+r.y*9.)+curl*(1.-cos(f)), .5*sin(u*3.+r.z*6.)); }
  void main(){ float P=4.6+hh(aI)*2.4, q=uTime/P+hh(aI+7.), c=floor(q), h=fract(q)*1.55; vec4 r=vec4(hh(aI+c*3.1),hh(aI+c*5.3+1.),hh(aI+c*7.7+2.),hh(aI+c*2.9+4.));
    float u=position.x,L=7.+4.*r.y; vec3 o=vec3(uCam.x-8.5+r.x*8.,.95+r.y*2.1,uCam.z-5.4-r.z*6.);
    vec3 a=path(u,r,L),b=path(u+.003,r,L); vec2 t=normalize(b.xy-a.xy); float tail=smoothstep(h-.52,h-.06,u)*smoothstep(h,h-.03,u)*smoothstep(0.,.12,u)*smoothstep(1.,.85,u);
    vec3 p=o+a; p.xy+=vec2(-t.y,t.x)*position.y*(.003+.013*tail); vA=tail*tail*(.42+.3*r.w); vS=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA,vS; void main(){ float a=vA*pow(max(1.-vS*vS,0.),1.5); if(a<.004) discard; gl_FragColor=vec4(mix(cGlow,cMoon,.7)*.95,a); }"}));return r.frustumCulled=!1,r.renderOrder=6,r}function cd(n=3400){let e=Xn(77),t=new Gt;t.setAttribute("position",new Se([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new gt(i,4)),t.instanceCount=n;let s=new He(t,ht({side:it,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; varying float vA; varying vec2 vQ; void main(){ float amt=max(uRain,uSnow), s=step(uRain,uSnow); float on=step(aO.w,amt);
    float sp=mix(9.+3.*aO.x,.75+.5*aO.x,s); vec3 b; float fy=fract(aO.y-uTime*sp/7.); b.y=fy*7.-.4; float drift=mix(.22,.9,s)*(1.-fy)*7.;
    b.x=mod(aO.x*37.+drift+s*.5*sin(uTime*.9+aO.z*30.)-uCam.x,18.)-9.+uCam.x; b.z=uCam.z-.9-aO.z*aO.z*15.;
    vec2 q=mix(vec2(.0016+.0026*aO.z,.30+.30*aO.w),vec2(.022+.02*aO.x),s); vec3 p=b+vec3(position.x*q.x+(1.-s)*position.y*q.y*-.22, (position.y-s*.5)*q.y*(1.+s), 0.);
    vQ=vec2(position.x,position.y*2.-1.); vA=on*mix(.22+.36*aO.z,.85,s)*smoothstep(0.,.8,b.y-terrain(b.xz)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float s=step(uRain,uSnow); float a=vA*mix(max(1.-abs(vQ.x),0.)*smoothstep(1.,.2,abs(vQ.y)),smoothstep(1.,.2,length(vQ)),s); if(a<.004) discard; gl_FragColor=vec4(cGlow*1.15+cMoon*.12+s*.22,a); }"}));return s.frustumCulled=!1,s.renderOrder=7,s}var Vc={Action:["#8f1216","#f1e6cf"],Adventure:["#1f4a3a","#f1e6cf"],Creative:["#e9dfc8","#17181a"],Puzzle:["#4a2350","#f3e3c6"],Racing:["#c46a12","#1a1410"],Sandbox:["#16384a","#f1e6cf"],Social:["#1a1817","#d8a650"],Sports:["#2b5f86","#f6eedb"],Strategy:["#5a3a1c","#f1e0bd"],Other:["#3c4448","#f1e6cf"]},La=13,ud=2.95,_y=.35,My=n=>new Promise(e=>{if(!n)return e(null);let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n});async function by(n,e){let s=document.createElement("canvas");s.width=512,s.height=1536;let r=s.getContext("2d"),[a,o]=n.add?Vc.Creative:Vc[n.genre]||Vc.Other;r.fillStyle=a,r.fillRect(0,0,512,1536);let l=e*77+9,c=()=>(l=l*16807%2147483647)/2147483647;r.globalAlpha=.06;for(let p=0;p<900;p++)r.fillStyle=c()>.5?"#000":"#fff",c()>.5?r.fillRect(0,c()*1536,512,1):r.fillRect(c()*512,0,1,1536);r.globalAlpha=1,r.fillStyle=o,r.globalAlpha=.92,r.fillRect(0,1386,512,12),r.fillRect(0,1414,512,5),n.add||(r.globalAlpha=.95,r.font="76px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.genre,512/2,62)),r.beginPath(),r.arc(512/2,300,176,0,7),r.lineWidth=13,r.strokeStyle=o,r.setLineDash([]),r.stroke(),r.globalAlpha=1;let u=n.add?null:await My(n.icon);u?r.drawImage(u,512/2-128,172,256,256):(r.fillStyle=o,r.font="230px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.add?"+":n.name[0],512/2,308)),r.save(),r.translate(512/2,540),r.rotate(Math.PI/2),r.fillStyle=o,r.textAlign="left",r.textBaseline="middle";let h=216;do r.font=h+"px Yuji",h-=6;while(r.measureText(n.name).width>830&&h>50);r.fillText(n.name,0,0),r.restore();let f=new un(s);return f.colorSpace=zt,f.anisotropy=8,f}async function hd(n){let e=new pt;for(let t=0;t<n.length;t++){let i=new pt,s=n[t].x,r=_y-t%2*.55,a=Pn(s,r);i.position.set(s-.62,a,r),i.rotation.z=(t%3-1)*.018;let o=ht({vertexShader:"varying vec3 vN,vW; void main(){ vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ float l=.25+.75*max(dot(normalize(vN),normalize(vec3(-.5,.3,.6))),0.); gl_FragColor=vec4(applyMist(vec3(.13,.09,.055)*l+cMoon*.03,vW),1.); }"}),l=new He(new Wn(.022,.03,3.75,10),o);l.position.y=1.8;let c=new He(new Wn(.015,.015,1.16,8),o);c.rotation.z=Math.PI/2,c.position.set(.54,3.56,0);let u={uT:{value:await by(n[t],t)},uS:{value:t*2.7},uHot:{value:0}},h=new kt(1.02,2.95,26,44);h.translate(.54,-1.475,0);let f=new He(h,ht({uniforms:u,side:it,vertexShader:`uniform float uS; varying vec2 vUv; varying vec3 vW,vN;
      vec3 f(vec2 q){ float s=q.x, d=-q.y/2.95; float g=.35+.65*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float a=d*(.3+.7*s)*g;
        float z=.17*a*sin(s*3.6-d*4.4-uTime*3.1+uS)+.06*a*sin(s*8.-d*9.-uTime*5.3+uS*2.)-.22*a*d; return vec3(q.x+.2*a*d*d,q.y+.1*a*d*s,z); }
      void main(){ vUv=uv; vec3 p=f(position.xy),dx=f(position.xy+vec2(.02,0.))-p,dy=f(position.xy+vec2(0.,.02))-p; vN=normalize(mat3(modelMatrix)*cross(dx,dy)); p.y+=3.54; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uT; uniform float uHot; varying vec2 vUv; varying vec3 vW,vN;
      void main(){ vec3 t=texture2D(uT,vUv).rgb; vec3 n=normalize(vN); if(n.z<0.)n=-n; float l=.2+.9*pow(max(dot(n,normalize(vec3(-.55,.25,.8))),0.),1.6);
        vec3 c=t*l*mix(.58,1.12,uHot)*vec3(1.,.97,.92)+t*cMoon*.1; gl_FragColor=vec4(applyMist(c,vW),1.); }`}));f.frustumCulled=!1,i.add(l,c,f);let p=new He(new kt(1.2,3.2),new ar({visible:!1}));p.position.set(.54,2.05,.1),p.userData.k=t,i.add(p),i.userData={u,hit:p,target:0},e.add(i)}return e}function fd(n,e,t,i){let s=t*7919+13,r=()=>(s=s*16807%2147483647)/2147483647,a=(c,u)=>c+r()*(u-c),o="",l=(c,u,h,f,p)=>{let g=Math.max(6,(u-c)/14|0),x=[],m=[];for(let d=0;d<=g;d++){let y=d/g,v=f*(1-.85*y**5)*(y<.06?.7+5*y:1),_=(r()-.5)*f*.35,S=Math.sin(y*2.6)*-e*.035;x.push([c+(u-c)*y,h+S-v/2+_]),m.unshift([c+(u-c)*y,h+S+v/2+_*.5])}o+=`<path opacity="${p.toFixed(2)}" d="M${x.concat(m).map(d=>d.map(y=>y.toFixed(1))).join("L")}Z"/>`};for(let c=0;c<15;c++){let u=c/14,h=Math.abs(u-.5)<.27;l(n*a(0,h?.02:.08),n*(h?a(.9,.99):a(.6,.97)),e*(.17+.66*u),e*(h?a(.13,.2):a(.04,.11)),h?a(.9,1):a(.3,.75))}for(let c=0;c<9;c++)l(n*a(.7,.88),n*a(.93,1),e*a(.2,.8),a(.8,2.4),a(.4,.8));return`<svg width="${n}" height="${e}" viewBox="0 0 ${n} ${e}" fill="${i}">${o}</svg>`}var vd=n=>new Oe(n),dd=vd(9428208),pd=vd(15986402),md=20261225,hn=()=>(md=md*16807%2147483647)/2147483647,gd=()=>{for(;;){let n=new P(hn()*2-1,hn()*2-1,hn()*2-1);if(n.lengthSq()<1)return n}},wy=()=>gd().normalize().multiplyScalar(9+hn()*9),Gc=329741,bs=2100;function xd(){let n=new gn,e=new Lt(38,1,.1,80),t=new pt;n.add(t);let i=[],s=new Map,r=.25,a=v=>[v.x,v.y,v.z].map(_=>Math.floor(_/r)).join();for(;i.length<bs;){let v=gd().normalize(),_=hn()<.74,S=v.x<0?-1:1,T=1+.085*Math.sin(v.y*11+3*Math.sin(v.z*7))+.06*Math.sin(v.z*15+v.x*9),R=(_?.93+hn()*.09:Math.cbrt(hn())*.88)*T,L=new P(v.x*1.12,v.y*.98,v.z*1.22).multiplyScalar(R*1.42);L.x+=S*.09,L.y<-.7&&L.multiplyScalar(.93);let Y={p:L,f:wy(),k:hn(),s:_?.55+hn()*.75:.4+hn()*.5,c:dd.clone().lerp(pd,hn()*.6).multiplyScalar(_?.95:.6)};hn()<.03&&(Y.s=2.1,Y.c=pd.clone()),Y.n=i.length,i.push(Y);let M=a(L);(s.get(M)||s.set(M,[]).get(M)).push(Y)}let o=[];for(let v of i){let[_,S,T]=a(v.p).split(",").map(Number),R=[];for(let L=-1;L<2;L++)for(let Y=-1;Y<2;Y++)for(let M=-1;M<2;M++)for(let A of s.get([_+L,S+Y,T+M].join())||[]){let z=A.p.distanceTo(v.p);A!==v&&z<r&&R.push([z,A])}R.sort((L,Y)=>L[0]-Y[0]).slice(0,4).forEach(([,L])=>{(L.k>v.k||hn()<.4)&&(o.push([v,L]),hn()<.06&&hn())})}let l={uG:{value:0},uB:{value:0},uHot:{value:new P(1,.17,.06)},uPx:{value:1},uGlow:{value:0},uAsp:{value:1},uTi:{value:0},uWay:{value:0}},c=new jt(new Float32Array(bs*3),3),u=`uniform float uG,uB,uPx,uTi,uWay; attribute vec3 from; attribute float seed; varying float vG,vH,vM;
    vec3 place(){ float s=seed; vec3 p=position+vec3(sin(s*31.),cos(s*47.),sin(s*23.))*.035,n=normalize(p); vH=0.; vM=1.;
      if(uWay>1.5){ float k=clamp(uB*1.5-seed*.5,0.,1.),m=k*k*k*(k*(k*6.-15.)+10.),g=smoothstep(0.,.55,k),a=(g-m)*5.2+.6*g*(1.-m),c=cos(a),d=sin(a); vM=m; vec3 q=mix(from,p,m); float R=length(q.xy); q.z=mix(q.z,p.z*m+sin(R*1.6-uTi*2.)*.35,g*(1.-m)*.8); q.xy=mat2(c,d,-d,c)*q.xy; q+=vec3(sin(uTi*1.3+seed*40.),cos(uTi*1.1+seed*55.),sin(uTi*.9+seed*21.))*.16*(1.-m); vG=smoothstep(.35,1.,k); vH=(1.-vG)*.9; return q; }
      if(uWay>.5){ float F=uB*4.6,d=length(p)+.55*fract(seed*9.1)+.25*sin(atan(p.y,p.x)*5.),e=F-d; vG=1.; vH=e<0.?-1.:exp(-e*2.6)*(1.-smoothstep(.75,1.,uB)); return p*(1.+.05*max(vH,0.)); }
      if(uB<=0.){ vG=0.; float k=clamp((uG*1.25-s*.25)/.62,0.,1.),m=k*k*(3.-2.*k),e=clamp((uG-.42-.10*fract(s*5.3))/.48,0.,1.); e*=e*e; float a=s*151.+uG*2.6+e*7.,R=(1.55+1.5*pow(fract(s*9.7),1.6))*(1.-e); vec3 o=vec3(cos(a)*R,sin(a)*R,sin(a*2.+s*20.)*.5*(1.-e)),q=mix(from,o,m); q.xy+=vec2(sin(uTi*3.+s*40.),cos(uTi*2.6+s*55.))*.14*k*(1.-k); return q+n*.05*e; }
      float b=uB,rest=1.-smoothstep(.7,1.,b); vG=smoothstep(0.,.92,b); float f=exp(-b*6.5)*cos(b*9.5)*rest,fly=pow(b,.55)*pow(1.-b,2.6)*pow(fract(s*17.),5.)*15.; return p*(1.-f)+n*fly; }`,h={transparent:!0,depthWrite:!1,depthTest:!1,blending:ln,uniforms:l},f=new je,p=(v,_,S,T)=>v.setAttribute(_,new Se(T,S));p(f,"position",3,i.flatMap(v=>v.p.toArray())),p(f,"color",3,i.flatMap(v=>v.c.toArray())),p(f,"size",1,i.map(v=>v.s)),p(f,"seed",1,i.map(v=>v.k)),f.setAttribute("from",c);let g=new Si(f,new $e({...h,vertexShader:u+`attribute vec3 color; attribute float size; uniform vec3 uHot; varying vec3 vC; varying float vA; void main(){ vec3 p=place(); float tw=.72+.28*sin(seed*60.),fresh=uWay>.5?step(-.5,vH):uB>0.?1.:smoothstep(0.,.10,uG*1.25-seed*.25),hot=uWay>.5?max(vH,0.):1.-smoothstep(.25,.9,vG); vC=mix(color,uWay>.5?mix(uHot,vec3(1.),uWay<1.5?hot*.8:.25):mix(uHot,vec3(1.,.93,.84),uB>0.?exp(-uB*9.):uG*uG*.6),hot);
      vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(120.,size*(1.+hot*(1.3+1.6*fract(seed*13.)))*uPx*58./-m.z); vA=(tw+hot*1.3)*fresh*mix(1.,smoothstep(-26.,-9.,m.z),vG); }`,fragmentShader:"varying vec3 vC; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float core=exp(-r*20.),halo=exp(-r*4.)*(1.-r); gl_FragColor=vec4(vC*(core*2.2+halo*.55),vA); }"})),x=f.clone();for(let v of["position","seed"])x.setAttribute(v,f.attributes[v]);x.setAttribute("from",c),x.setIndex(o.flatMap(([v,_])=>[v.n,_.n]));let m=new ur(x,new $e({...h,vertexShader:u+"varying float vA; void main(){ vec4 m=modelViewMatrix*vec4(place(),1.); gl_Position=projectionMatrix*m; float q=uB-.16-.42*fract(seed*5.7); vA=(uWay>1.5?smoothstep(.90,1.,vM)*.15*smoothstep(.55,.95,uB)+smoothstep(.94,1.,vM)*.4*exp(-pow((uB-.80-.1*fract(seed*5.7))*14.,2.))*(1.-smoothstep(.88,1.,uB)):uWay>.5?step(-.5,vH)*(.15+.85*max(vH,0.)):.15*smoothstep(0.,.2,q)+.75*exp(-q*q*260.)*step(.001,uB))*smoothstep(-26.,-9.,m.z); }",fragmentShader:`varying float vA; void main(){ gl_FragColor=vec4(${dd.toArray().map(v=>v.toFixed(5)).join()},vA); }`})),d=new He(new kt(9,7.4),new $e({...h,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform float uGlow; varying vec2 v; void main(){ float r=length(v); vec3 c=mix(vec3(.10,.34,.44),vec3(.42,.30,.16),exp(-r*r*14.)); gl_FragColor=vec4(c,exp(-r*r*5.5)*.62*smoothstep(1.,.7,r)*uGlow); }"}));d.renderOrder=-1;for(let v of[d,g,m])v.frustumCulled=!1,t.add(v);function y(v,_,S,T,R=0){e.aspect=l.uAsp.value=v/_,e.fov=v/_>1.2?38:60,e.position.set(0,0,(v/_>2?11.4:12.6)-R),e.lookAt(0,.05,0),e.updateProjectionMatrix(),e.updateMatrixWorld(),l.uPx.value=S*_/956,t.rotation.set(.06,T,0),t.updateMatrixWorld()}return{scene:n,cam:e,mind:t,U:l,from:c,frame:y}}var Ey=n=>Math.min(1,Math.max(0,n)),Sy=(n,e,t)=>{let i=Ey((t-n)/(e-n));return i*i*(3-2*i)};function Ia(n,e){let t=new Ct(4,4,{samples:4,depthBuffer:!1}),i=new Oe,s={t:{value:t.texture},uBk:{value:0},uG:{value:0},uB:{value:0},uAs:{value:1},uHot:{value:e}},r=new wn(new $e({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zt,blendSrc:wt,blendDst:kn,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uBk,uG,uB,uAs; uniform vec3 uHot; varying vec2 v; float hh(float x){ return fract(sin(x*127.1)*43758.5453); } float n1(float x){ float i=floor(x),f=fract(x); return mix(hh(i),hh(i+1.),f*f*(3.-2.*f)); }
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)-vec2(0.,-.012); float r=length(p),a=atan(p.y,p.x),end=1.-smoothstep(.55,1.,uB); vec3 c=texture2D(t,v).rgb,o=vec3(0.);
      if(uB<=0.){ float g=pow(uG,4.),dim=1.-smoothstep(.965,1.,uG)*.75; o=(mix(uHot,vec3(1.,.93,.84),g)*(exp(-r*mix(9.,26.,g))*.9*g+exp(-r*r*mix(900.,5000.,uG))*2.2*smoothstep(.35,.9,uG)))*dim; o+=vec3(1.,.9,.8)*exp(-abs(p.y)*340.)*exp(-abs(p.x)*5.)*g*dim*.9; }
      else { float R=2.7*pow(uB,.62),w=mix(.035,.22,uB),d=(r-R)/w,ring=exp(-d*d)*(d>0.?1.:1.)+.35*exp(-max(-d,0.)*.9)*step(d,0.)*step(uB,.6); float sp=.45+1.1*n1(a*7.+4.)*n1(a*19.+9.); 
        o+=mix(vec3(1.,.95,.88),vec3(.30,.72,.85),smoothstep(.0,.35,uB))*ring*sp*exp(-uB*6.5)*1.15; // the front
        o+=vec3(1.,.96,.9)*(exp(-uB*26.)*.75+exp(-uB*7.)*exp(-r*mix(2.2,7.,uB))*1.5); // the light of it
        float ray=pow(n1(a*11.+1.7),5.)+.7*pow(n1(a*31.+8.),7.); o+=mix(vec3(1.,.86,.7),vec3(.56,.86,.94),smoothstep(0.,.3,uB))*ray*exp(-r*1.5)*smoothstep(0.,.12,r)*exp(-uB*8.)*2.2; 
        // where the front passes, the picture splits a little into its colours
        vec2 q=normalize(p+1e-4)*.012*exp(-d*d*.5)*end/vec2(uAs,1.); c=vec3(texture2D(t,v+q).r,c.g,texture2D(t,v-q).b); }
      gl_FragColor=vec4(c+o*end+uBk*vec3(${[16,8,0].map(u=>((Gc>>u&255)/255).toFixed(5)).join()}),uBk); }`}));function a(u,h,f,{g:p,b:g,back:x,t:m,seats:d}){let y=u.getPixelRatio(),v=Math.round(h*y),_=Math.round(f*y);(t.width!==v||t.height!==_)&&t.setSize(v,_);let S=Math.pow(1-g,3);n.frame(h,f,y,g>0?-2.6*S:0,5.2*Math.pow(1-g,2.4)),g<=0&&d&&d();let T=n.U;T.uG.value=p,T.uB.value=g,T.uTi.value=m,T.uGlow.value=Sy(.05,.6,g),T.uHot.value.copy(e),s.uBk.value=x,s.uG.value=p,s.uB.value=g,s.uAs.value=h/f;let R=u.autoClear,L=u.getClearAlpha();u.getClearColor(i),u.setClearColor(0,0),u.setRenderTarget(t),u.clear(),u.render(n.scene,n.cam),u.setClearColor(i,L),u.setRenderTarget(null),u.autoClear=!1,r.render(u),u.autoClear=R}let o={t:{value:t.texture},uBk:{value:0},uA:{value:1},uAt:{value:new P(0,0,1)},uCh:{value:0}},l=new wn(new $e({uniforms:o,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zt,blendSrc:wt,blendDst:kn,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uBk,uA,uCh; uniform vec3 uAt; varying vec2 v; vec3 g(vec2 p){ return p.x<0.||p.y<0.||p.x>1.||p.y>1.?vec3(0.):texture2D(t,p).rgb; } void main(){ vec2 p=uAt.z==1.&&uAt.x==0.&&uAt.y==0.?v:(v-.5-uAt.xy)/uAt.z+.5; vec3 c=g(p); if(uCh>0.){ vec2 q=(p-.5)*uCh; c=vec3(g(p+q).r,c.g,g(p-q).b); } gl_FragColor=vec4(c*uA+uBk*vec3(${[16,8,0].map(u=>((Gc>>u&255)/255).toFixed(5)).join()}),uBk); }`}));function c(u,h,f,{way:p,b:g,back:x,t:m,a:d=1,glow:y=1,spin:v=0,near:_=0,at:S=null,split:T=0,tint:R=e}){let L=u.getPixelRatio(),Y=Math.round(h*L),M=Math.round(f*L);(t.width!==Y||t.height!==M)&&t.setSize(Y,M),n.frame(h,f,L,v,_);let A=n.U;A.uWay.value=p,A.uG.value=1,A.uB.value=g,A.uTi.value=m,A.uGlow.value=y,A.uHot.value.copy(R),o.uBk.value=x,o.uA.value=d,o.uCh.value=T,S?o.uAt.value.set(S.x,S.y,S.k):o.uAt.value.set(0,0,1);let z=u.autoClear,$=u.getClearAlpha();u.getClearColor(i),u.setClearColor(0,0),u.setRenderTarget(t),u.clear(),u.render(n.scene,n.cam),u.setClearColor(i,$),u.setRenderTarget(null),u.autoClear=!1,l.render(u),u.autoClear=z,A.uWay.value=0}return{render:a,arrive:c}}var We={cuts:[.08,.28,.385,.465,.53,.58,.62],ink:.68,hold:.7,fall:.8,out:2.72,draw:1.78,form:2.8,burst:2.88,arrive:3.78,fade:2.78},Da=19,_d=6.5,Ty=5.5+(Da-1)*_d+9,Ki=n=>Math.min(1,Math.max(0,n)),ws=(n,e,t)=>{let i=Ki((t-n)/(e-n));return i*i*(3-2*i)},Md=n=>{let e=Ki((n-We.hold)/(We.out-We.hold));return Ty*(.13*e+.87*Math.pow(e,2.25))},Fa=Array.from({length:Da},(n,e)=>{let t=We.hold,i=We.out;for(let s=0;s<24;s++){let r=(t+i)/2;Md(r)<5.5+e*_d?t=r:i=r}return t}),Ay=329741,Wc=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return .5*n(p)+.25*n(p*2.03+7.)+.125*n(p*4.1+13.)+.0625*n(p*8.3+29.); }`,Ua=1,ft=()=>(Ua=Ua*16807%2147483647)/2147483647;function yd(n){return[[-.1,.02,21],[.35,.1,-38],[-.45,-.15,64],[.1,-.35,6],[-.2,.42,-17],[.75,-.1,78],[.05,.05,-62]].map(([t,i,s],r)=>{let a=(s+(ft()-.5)*10)*Math.PI/180;return{x:t*n+(ft()-.5)*.12,y:i+(ft()-.5)*.1,a,dir:r%2?-1:1,w:r===0?1:.55+ft()*.35,t:We.cuts[r],slip:(r===0?.085:.03+ft()*.025)*(r%2?-1:1)}})}function Ry(n,e,t){let i=-Math.sin(e.a),s=Math.cos(e.a),r=[],a=o=>(o[0]-e.x)*i+(o[1]-e.y)*s;for(let{p:o,s:l}of n){let c=[],u=[];o.forEach((h,f)=>{let p=o[(f+1)%o.length],g=a(h),x=a(p);if((g>=0?c:u).push(h),g*x<0){let m=g/(g-x),d=[h[0]+(p[0]-h[0])*m,h[1]+(p[1]-h[1])*m];c.push(d),u.push(d)}}),[c,u].forEach((h,f)=>{if(h.length>2){let p=[...l];p[t]=f?-1:1,r.push({p:h,s:p})}})}return r}function bd({mind:n}){let e,t,i=!1,s=null,r=null,a=null,o=null;function l(){e||(t=document.createElement("canvas"),t.id="gate",document.body.append(t),e=new ps({canvas:t,antialias:!0,powerPreference:"high-performance"}),e.setClearColor(Ay,1),e.autoClear=!1,s=u(),r=Ia(n,new P(1,.3,.08)),a=new Ct(4,4,{type:cn,samples:4}),o=h())}let c={uT:{value:0},uMap:{value:null},uAsp:{value:1},uFall:{value:0},uInk:{value:0},uPx:{value:1},uShk:{value:new Je},uC:{value:Array.from({length:7},()=>new Je)},uD:{value:Array.from({length:7},()=>new Je)}};function u(){let z=new gn,$=new Lt(58,1,.1,170),F={uT:c.uT,uZ:{value:0},uPx:c.uPx,uDawn:{value:0},uLit:{value:0},uHono:{value:Sa}},G=`uniform float uZ,uT,uDawn,uLit; ${Wc}
      float lit(float k){ float a=uLit-k*13.; return smoothstep(0.,1.5,a)*(1.35+3.2*exp(-max(a,0.)*.10)); } // the lanterns catch one after another, running ahead of you, and flare as they do
      vec3 light(vec3 c,vec3 w,vec3 nn){ // a lantern hangs every second gate, on alternate sides
        float k=floor(-w.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9),v=s-w; float d2=dot(v,v),fl=(.86+.14*sin(uT*9.+k*4.))*lit(k); float lam=.35+.65*max(dot(nn,normalize(v)),0.);
        vec3 e=vec3(0.,2.6,-140.)-w; float back=pow(max(dot(nn,normalize(e)),0.),1.)*.5;
        return c*(vec3(.26,.33,.44)+vec3(1.9,.92,.42)*fl*lam*3.9/(1.+d2*.42)+vec3(.55,.85,1.)*back*(.5+uDawn)); }
      vec3 shine(vec3 w,vec3 nn,float gl){ vec3 e=normalize(cameraPosition-w),a=vec3(0.); float k0=floor(-w.z/13.+.5); for(int i=0;i<2;i++){ float k=k0+float(i)*sign(-w.z/13.+.5-k0-.5); vec3 v=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9)-w; float d2=dot(v,v); a+=lit(k)*vec3(1.,.62,.32)*pow(max(dot(nn,normalize(normalize(v)+e)),0.),12.+70.*gl)*gl*2.6/(1.+d2*.3); }
        return a+vec3(.35,.62,.8)*pow(max(1.-dot(nn,e),0.),4.)*gl*(.10+.5*uDawn); }
      vec3 fog(vec3 c,vec3 w){ float d=uZ-w.z,f=1.-exp(-pow(max(d,0.)*.0165,1.35)); vec3 m=mix(vec3(.03,.05,.072),mix(vec3(.16,.26,.31),vec3(.62,.24,.10),uDawn),smoothstep(40.,110.,d)*exp(-pow((w.y-2.6)*.2,2.)-pow(w.x*.22,2.))*(.55+uDawn*.6)); return mix(c,m,f); }`,X=(k,K={})=>new $e({uniforms:F,side:it,...K,vertexShader:"varying vec3 vP,vW,vN; void main(){ vP=position; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vW,vN; ${G} void main(){ vec3 nn=normalize(vN)*(gl_FrontFacing?1.:-1.); ${k} }`}),te=Ca(),Q=Da,ee=new ut,ae=te.children[0].geometry,le=$r(te.children.slice(1).map(k=>{k.updateMatrix();let K=(k.geometry.index?k.geometry.toNonIndexed():k.geometry.clone()).applyMatrix4(k.matrix);for(let Z of Object.keys(K.attributes))Z!=="position"&&Z!=="normal"&&K.deleteAttribute(Z);return K})),fe=(k,K,Z,de)=>{let ce=new cr(k,K,Z);for(let b=0;b<Z;b++)ce.setMatrixAt(b,de(b));return ce.frustumCulled=!1,z.add(ce),ce},_e=k=>ee.makeScale(1+.02*Math.sin(k*5),1+.03*Math.sin(k*3.1),1.15).setPosition(.06*Math.sin(k*2.3),0,-k*6.5),V=new $e({uniforms:F,vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vP,vW,vN; varying float vI; void main(){ vP=position; vG=vec4(g.xy,g.z+instanceMatrix[3].z*.37,g.w); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vP,vW,vN; ${G} ${Ta} void main(){ float b,gl; vec3 c=timber(vG,vP,b,gl),nn=normalize(vN); nn=bump(nn,vW,b,.016*smoothstep(38.,6.,uZ-vW.z));
        float under=mix(.45,1.,smoothstep(0.,.5,abs(vP.y-5.36)+step(5.4,vP.y))); c*=mix(1.,under,step(4.9,vP.y)); vec3 o=light(c*1.05,vW,nn); float m=max(o.r,max(o.g,o.b))+1e-4,t=1.-exp(-m*1.5); o*=t/m; o=mix(o,vec3(dot(o,vec3(.4,.45,.15))),.10)+o.r*o.r*vec3(.0,.10,.035); gl_FragColor=vec4(fog(o*.94+shine(vW,nn,gl)*.8,vW),1.); }`});fe(ae,V,Q,_e),fe(le,X("vec3 c=mix(vec3(.72,.62,.42),vec3(.80,.78,.72),step(.225,vP.z)); c*=.62+.55*fb(vP.xy*vec2(26.,9.)); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),4,k=>_e(k*5+2));let N=new ii(.24,40,48);{let k=N.attributes.position;for(let K=0;K<k.count;K++){let Z=k.getY(K)/.24,de=Math.abs(Z)>.86?.52/Math.max(Math.sqrt(1-Z*Z),.02):1+.022*Math.cos(Z*62);k.setXYZ(K,k.getX(K)*Math.min(de,1.4),k.getY(K)*1.4,k.getZ(K)*Math.min(de,1.4))}N.computeVertexNormals()}return fe(N,X("float y=vP.y/.336,k=floor(-vW.z/13.+.5),rib=.86+.14*cos(y*62.),face=abs(dot(nn,normalize(cameraPosition-vW))),fib=fb(vec2(atan(vP.x,vP.z)*9.,vP.y*60.)),fl=(.92+.08*sin(uT*9.+k*4.))*(.05+min(lit(k),2.4)); float core=exp(-pow((y+.18)*1.5,2.))*pow(face,1.3); vec3 c=mix(vec3(.92,.33,.09),vec3(1.7,1.12,.56),core)*rib*(.82+.36*fib)*fl; c=mix(c,vec3(.05,.035,.03)*(.6+face),step(.865,abs(y))); gl_FragColor=vec4(fog(c,vW),1.);"),Math.ceil(Da/2),k=>ee.identity().setPosition(k%2?1.75:-1.75,2.9,-k*13+.9)),fe(new kt(30,190,1,1).rotateX(-Math.PI/2),X(`vec2 q=vW.xz*vec2(.95,.7); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float seam=smoothstep(.5,.44,max(f.x,f.y)),st=h(floor(q)),path=smoothstep(1.95,1.75,abs(vW.x)+.18*n(vW.xz*3.));
      vec3 stone=vec3(.25,.27,.3)*(.55+.6*st)*(.35+.65*seam)*(.7+.6*fb(vW.xz*6.)),grass=vec3(.028,.045,.04)*(.4+1.2*fb(vW.xz*vec2(5.,2.)));
      float k=floor(-vW.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,0.,-k*13.+.9); float wet=exp(-pow((vW.x-s.x)*1.3,2.)-pow((vW.z-s.z)*.22,2.))*(.35+.65*fb(vW.xz*vec2(9.,2.)));
      vec3 c=light(mix(grass,stone,path),vW,vec3(0.,1.,0.))+vec3(1.,.42,.15)*wet*path*.5*lit(k); gl_FragColor=vec4(fog(c,vW),1.);`),1,()=>ee.identity().setPosition(0,0,-75)),fe(new Wn(.32,.48,22,9),X("vec3 c=vec3(.05,.055,.06)*(.5+fb(vP.xy*vec2(9.,.6))); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),90,k=>ee.identity().setPosition((k%2?1:-1)*(4.4+ft()*9),10.5,-ft()*165+4)),((k,K,Z,de)=>{let ce=new je,b=[],W=[];for(let U=0;U<k;U++)b.push(...K(U)),W.push(ft());ce.setAttribute("position",new Se(b,3)),ce.setAttribute("k",new Se(W,1));let D=new Si(ce,new $e({uniforms:F,transparent:!0,depthWrite:!1,blending:ln,vertexShader:`attribute float k; uniform float uT,uPx,uDawn; varying float vK,vA; void main(){ vK=k; vec3 q=position; ${de} }`,fragmentShader:`uniform float uT; varying float vK,vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; ${Z} }`}));D.frustumCulled=!1,z.add(D)})(260,()=>[(ft()-.5)*8,ft()*5.5,-ft()*118],"float a=vK*20.+uT*5.; vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*p; if(abs(e.y)>.42*(1.-e.x*e.x))discard; gl_FragColor=vec4(.85,.12,.08,vA*.8);","q.y-=mod(uT*.7+k*5.,5.)-2.5; q.x+=sin(uT*1.6+k*30.)*.5; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(26.,uPx*62./-m.z); vA=smoothstep(.4,2.,-m.z)*exp(m.z*.03);"),{scene:z,cam:$,V:F}}function h(){return new wn(new $e({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uV:{value:0},uT:c.uT,uAsp:c.uAsp,uDk:{value:0},uHit:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uV,uT,uAsp,uDk,uHit; varying vec2 v; ${Wc} void main(){ vec2 p=v-.5; float r=length(p*vec2(uAsp,1.)),j=h(gl_FragCoord.xy+fract(uT)*91.),am=uV*.34*smoothstep(.02,.75,r)+uHit*.16; vec3 c=vec3(0.),ws=vec3(0.);
      for(int i=0;i<14;i++){ float x=(float(i)+j)/14.; vec3 w=vec3(1.5-x*1.1,1.,.45+x*1.1); c+=min(texture2D(t,.5+p*(1.-am*x)).rgb,vec3(3.))*w; ws+=w; } c/=ws;
      float a=atan(p.y,p.x*uAsp)*46.,ln=pow(n(vec2(a,uT*17.)),7.)*pow(n(vec2(a*.31+9.,log(r+.02)*3.+uT*(7.+16.*uV))),2.); c+=vec3(1.,.62,.34)*ln*smoothstep(.12,.8,r)*uV*1.6;
      c*=1.-(.30+.35*uV)*smoothstep(.35,1.15,r); c=c*(1.+.35*uHit); gl_FragColor=vec4(c*(1.-uDk),1.); }`}))}function f(z,$){let G=$.reduce(Ry,[{p:[[-z*1.16,-1.16],[z*1.16,-1.16],[z*1.16,1.16],[-z*1.16,1.16]],s:[0,0,0,0,0,0,0]}]),X=[],te=[],Q=[],ee=[],ae=[],le=(N,B,k,K,Z,de)=>{for(let ce=1;ce<N.length-1;ce++)for(let b of[N[0],N[ce],N[ce+1]])X.push(b[0],b[1],0),te.push(B,k),Q.push(...K),ee.push(Z[0],Z[1],Z[2],Z[3]),ae.push(Z[4],Z[5],Z[6],de)};for(let{p:N,s:B}of G)le(N,N.reduce((k,K)=>k+K[0],0)/N.length,N.reduce((k,K)=>k+K[1],0)/N.length,[ft(),ft(),ft()],B,0);for(let N=0;N<230;N++){let B=$[N%7],k=(ft()*2-1)*(z+.3),K=B.x+Math.cos(B.a)*k+(ft()-.5)*.1,Z=B.y+Math.sin(B.a)*k+(ft()-.5)*.1,de=.012+Math.pow(ft(),3)*.06,ce=ft()*6;Math.abs(K)>z||Math.abs(Z)>1||le([0,2.1+ft(),4.2+ft()].map(b=>[K+Math.cos(ce+b)*de*(.6+ft()),Z+Math.sin(ce+b)*de*(.6+ft())]),K,Z,[ft(),ft(),ft()],[0,0,0,0,0,0,0],1)}let fe=new je,_e=(N,B,k)=>fe.setAttribute(N,new Se(B,k));_e("position",X,3),_e("c",te,2),_e("k",Q,3),_e("sa",ee,4),_e("sb",ae,4);let V=new He(fe,new $e({uniforms:c,side:it,depthTest:!0,vertexShader:`attribute vec2 c; attribute vec3 k; attribute vec4 sa,sb; uniform float uFall,uAsp,uT; uniform vec4 uShk,uC[7],uD[7]; varying vec2 vU,vP; varying float vL,vF,vS;
      mat3 rot(vec3 a,float t){ a=normalize(a); float s=sin(t),q=cos(t),o=1.-q; return mat3(o*a.x*a.x+q,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+q,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+q); }
      // every blade shoves its two halves apart along the line: at once, a little too far, and back
      vec2 shove(float s,vec4 a,vec4 d){ float t=uT-d.z-.052; if(t<0.)return vec2(0.); return s*.5*(a.zw*d.w*(1.-exp(-t*34.)*cos(t*46.))+vec2(-a.w,a.z)*.0035); }
      void main(){ vP=position.xy; vU=position.xy/vec2(uAsp,1.)*.5+.5; vS=sb.w; float t=uFall; vF=t;
        vec2 sl=shove(sa.x,uC[0],uD[0])+shove(sa.y,uC[1],uD[1])+shove(sa.z,uC[2],uD[2])+shove(sa.w,uC[3],uD[3])+shove(sb.x,uC[4],uD[4])+shove(sb.y,uC[5],uD[5])+shove(sb.z,uC[6],uD[6]);
        // it bursts, hangs, and then you are through it
        float hit=1.-exp(-t*15.),go=max(t-.26-.10*k.x,0.),e=.20*hit+.10*t+go*go*5.5; e*=1.+sb.w*(.5+1.6*k.z);
        mat3 R=rot(vec3(k.y-.5,k.z-.5,.3*(k.x-.5)),(.55*hit+t*1.1+go*go*5.)*(k.y>.5?1.:-1.)*(.5+k.x)*(1.+2.5*sb.w)*step(.0001,t)); vec3 n=R*vec3(0.,0.,1.); vL=.62+.38*abs(n.z)+1.1*pow(max(0.,1.-abs(n.z+.25*n.x)),4.)+hit*.25*pow(max(dot(n,normalize(vec3(.3,.5,.8))),0.),24.);
        vec3 q=R*vec3(position.xy-c,0.)*(1.-sb.w*step(t,.0001))+vec3(c+sl,0.); vec2 o=c+vec2(.02,.01); q.xy+=normalize(o)*e*(.35+1.1*k.z)+o*e*.9; q.y-=go*go*.8; q.z+=e*(1.3+3.*k.x)+sb.w*e*.8;
        float a=uShk.z; q.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*q.xy*uShk.w+uShk.xy; gl_Position=vec4(q.x/uAsp,q.y,-q.z*.05,1.-q.z*.17); }`,fragmentShader:`uniform sampler2D uMap; uniform float uAsp,uInk,uFall,uT; uniform vec4 uC[7],uD[7]; varying vec2 vU,vP; varying float vL,vF,vS;
        void main(){ vec3 c=texture2D(uMap,vU).rgb; float g=dot(c,vec3(.3,.59,.11)),hot=0.,red=0.;
          for(int i=0;i<7;i++){ float t=uT-uD[i].z; if(t<0.)continue; vec2 d=vP-uC[i].xy; float y=abs(dot(d,vec2(-uC[i].w,uC[i].z))),x=dot(d,uC[i].zw)*sign(uD[i].w); if(x>-uAsp-.6+t*70.)continue; float q=exp(-t*3.2); hot+=exp(-y*mix(900.,340.,q))*(.35+q*1.6); red+=exp(-y*mix(90.,26.,q))*q*.55; }
          c*=mix(1.,.72,clamp(uT*6.,0.,1.)); vec3 k=vec3(smoothstep(.16,.30,g)); // held darker than the desktop, so the steel can shine
          if(uInk>2.5) c=mix(vec3(.02,.0,.004),vec3(.86,.05,.035),1.-k.x)+vec3(1.,.9,.8)*clamp(hot,0.,1.); else if(uInk>1.5) c=mix(vec3(.012,.014,.02),vec3(.94,.92,.87),max(1.-k.x,clamp(hot*1.5,0.,1.))); else if(uInk>.5) c=mix(mix(vec3(.012,.014,.02),vec3(.94,.92,.87),k.x),vec3(.86,.05,.035),clamp(hot*1.6,0.,1.));
          else { float f=exp(-uFall*2.2); c=c*vL+(vec3(1.,.93,.84)*hot+vec3(1.,.16,.05)*red)*f+vS*vec3(.9,.35,.14)*f*.5; }
          gl_FragColor=vec4(c,1.); }`}));return V.frustumCulled=!1,V}let p="uniform vec4 uShk; vec2 shk(vec2 q){ float a=uShk.z; return mat2(cos(a),sin(a),-sin(a),cos(a))*q*uShk.w+uShk.xy; }";function g(z,$){let F=[],G=[],X=[];$.forEach((k,K)=>{let Z=z*.95+.5,de=.2*k.w,ce=Math.cos(k.a),b=Math.sin(k.a);for(let[W,D]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])F.push(k.x+ce*Z*W-b*de*D,k.y+b*Z*W+ce*de*D,0),G.push(W*k.dir,D),X.push(k.t,K*7.7,Z/de,k.w)});let te=new je;te.setAttribute("position",new Se(F,3)),te.setAttribute("a",new Se(G,2)),te.setAttribute("b",new Se(X,4));let Q={uniforms:c,transparent:!0,depthTest:!1,depthWrite:!1,side:it,blending:ln},ee=new He(te,new $e({...Q,vertexShader:`attribute vec2 a; attribute vec4 b; uniform float uAsp; varying vec2 vA; varying vec4 vB; ${p} void main(){ vA=a; vB=b; vec2 q=shk(position.xy); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); }`,fragmentShader:`uniform float uT,uFall; varying vec2 vA; varying vec4 vB; ${Wc} void main(){ float t=uT-vB.x; if(t<0.||t>.24)discard; float x=vA.x*.5+.5,head=t/.05,tr=head-x; if(tr<0.)discard; float y=vA.y+.12*sin(x*3.1416)-.06;
        float lens=pow(max(sin(3.1416*pow(clamp(x,0.,1.),.8)),0.),.8)*mix(smoothstep(0.,.55,tr),1.,smoothstep(1.,1.6,head)),die=exp(-max(t-.04,0.)*19.),thin=.25+.75*die; float hair=fb(vec2(x*vB.z*.05+vB.y,y*34.)),core=exp(-pow(abs(y)/max(lens*.058*thin,.003),1.5)),halo=exp(-abs(y)*11./max(lens,.05))*.55,tip=exp(-tr*tr*260.)*exp(-y*y*900.)*step(head,1.2)*1.6;
        float brs=smoothstep(.52,.62,hair)*exp(-abs(y)*5.)*lens*step(y*(mod(vB.y,2.)<1.?1.:-1.),.12); vec3 c=vec3(1.,.97,.92)*(core*2.+tip)+vec3(1.,.10,.05)*(halo+brs*.9); gl_FragColor=vec4(c*die,1.); }`})),ae=322,le=[],fe=[],_e=[];for(let k=0;k<ae;k++){let K=$[k%7],Z=ft()*2-1,de=z*.95+.5,ce=Math.cos(K.a),b=Math.sin(K.a),W=K.dir*(.5+ft()*2.4),D=(ft()-.5)*1.5;le.push(K.x+ce*de*Z,K.y+b*de*Z,0),fe.push(ce*W-b*D,b*W+ce*D),_e.push(K.t+.05*(Z*K.dir*.5+.5),ft())}let V=new je;V.setAttribute("position",new Se(le,3)),V.setAttribute("v",new Se(fe,2)),V.setAttribute("z",new Se(_e,2));let N=new Si(V,new $e({...Q,vertexShader:`attribute vec2 v,z; uniform float uT,uAsp,uPx; varying float vA,vH; ${p} void main(){ float t=uT-z.x,l=.16+.4*z.y; vA=t<0.||t>l?0.:1.-t/l; vH=vA; vec2 q=position.xy+v*(1.-exp(-t*7.))*.17; q.y-=t*t*1.1; q=shk(q); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); gl_PointSize=vA<=0.?0.:uPx*(3.+9.*z.y*z.y*z.y+4.*vA); }`,fragmentShader:"varying float vA,vH; void main(){ if(vA<=0.)discard; vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(mix(vec3(1.,.22,.06),vec3(1.,.9,.75),vH*vH)*(exp(-r*7.)*1.7)*vA,1.); }"}));ee.frustumCulled=N.frustumCulled=!1,ee.renderOrder=5,N.renderOrder=6;let B=new pt;return B.add(ee,N),B}function x(z){z.forEach(($,F)=>{c.uC.value[F].set($.x,$.y,Math.cos($.a),Math.sin($.a)),c.uD.value[F].set(0,0,$.t,$.slip)})}function m(){let z=n.from.array,$=n.scene.children[0].children[1].geometry.attributes.seed.array,F=c.uAsp.value;for(let G=0;G<$.length;G++){let X=$[G]*977.3%1,te=$[G]*6283.1%6.2832,Q=2.2+3.4*Math.sqrt(X);z[G*3]=Math.cos(te)*Q*Math.max(1,F*.75),z[G*3+1]=Math.sin(te)*Q,z[G*3+2]=3*(X-.5)}n.from.needsUpdate=!0}function d(){if(l(),y(),i)return;Ua=7;let z=yd(c.uAsp.value);x(z);let $=new gn;$.add(f(c.uAsp.value,z),g(c.uAsp.value,z)),c.uMap.value=null,e.compile($,new ni),_=$;let F=v;v={front:$,flat:new ni,home:!0};for(let G of[.4,1.2,2.5,3.2])L(G),Y();v=F,e.clear()}function y(){let z=Math.min(devicePixelRatio||1,innerWidth>2e3?1:1.4);e.setPixelRatio(z),e.setSize(innerWidth,innerHeight,!1),a.setSize(Math.round(innerWidth*z),Math.round(innerHeight*z)),c.uAsp.value=innerWidth/innerHeight,c.uPx.value=z*innerHeight/956,s.cam.aspect=c.uAsp.value,s.cam.updateProjectionMatrix()}let v=null,_=null,S=[];function T(z,$,F=!0){if(i)return;i=!0,l(),y(),Ua=(Math.random()*1e9|0)+1,t.className="on",c.uT.value=0,c.uFall.value=0,c.uInk.value=0;let G=yd(c.uAsp.value),X=new gn,te=new ni;x(G),X.add(f(c.uAsp.value,G),g(c.uAsp.value,G));let Q=new Bt(z);Q.colorSpace=Ot,Q.minFilter=Rt,Q.generateMipmaps=!1,Q.wrapS=Q.wrapT=Br,Q.needsUpdate=!0,c.uMap.value=Q,v={front:X,flat:te,tex:Q,done:$,home:F,told:!1}}let R=()=>v.home?We.arrive:We.fade;function L(z){if(!v)return;c.uT.value=z;let{V:$,cam:F}=s,G=Ki((z-We.hold)/(We.out-We.hold)),X=Math.max(0,z-We.fall);c.uFall.value=X;let te=z-We.cuts[0];c.uInk.value=z>=We.fall+.012?0:z>=We.ink+.08?3:z>=We.ink+.04?2:z>=We.ink?1:te>=.035&&te<.07?2:0;let Q=0,ee=0,ae=0,le=1;We.cuts.forEach((Z,de)=>{let ce=z-Z-.02;if(ce<0)return;let b=Math.exp(-ce*17)*(de?.55:1),W=de*2.4+1;Q+=Math.cos(W)*b*.03*Math.cos(ce*60),ee+=Math.sin(W)*b*.03*Math.cos(ce*60),ae+=(de%2?-1:1)*b*.014*Math.cos(ce*48),le+=b*.035}),le+=.03*Ki(z/We.fall),c.uShk.value.set(Q,ee,ae,le);let fe=Md(z),_e=Math.pow(G,1.15),V=1-ws(.1,.75,G),N=(z-We.hold)*13,B=Math.exp(-X*9)*(X>0?1:0),k=ws(.72,1,G);F.position.set(.13*Math.sin(N*.5)*V,2.02+.075*Math.abs(Math.sin(N*.5))*V+.45*ws(.2,.9,G),5.5-fe),F.up.set(0,1,0),F.lookAt(0,F.position.y+.35*(1-k),F.position.z-30),F.rotation.z+=.03*Math.sin(N*.5)*V+.1*Math.sin(G*5.6)*(1-k)*ws(.15,.6,G),F.rotation.x+=Math.sin(z*83)*.012*B+.0035*_e*Math.sin(z*71)*(1-k),F.rotation.y+=Math.cos(z*67)*.012*B,F.fov=60+44*_e-10*B,F.updateProjectionMatrix(),$.uZ.value=F.position.z,$.uDawn.value=ws(.35,.95,G),$.uLit.value=4+34*Ki((z-We.fall)/.4)+150*Math.pow(Ki((z-We.fall-.1)/1.1),1.6);let K=o.material.uniforms;K.uV.value=_e,K.uHit.value=B,K.uDk.value=v.home?0:ws(We.fade-.34,We.fade-.06,z)}function Y(){if(!v)return;let z=c.uT.value;e.setRenderTarget(null),e.clear(),z>=We.fall-.02&&z<We.out+.1&&(e.setRenderTarget(a),e.clear(),e.render(s.scene,s.cam),e.setRenderTarget(null),o.material.uniforms.t.value=a.texture,o.render(e)),e.clearDepth(),z<We.fall+1&&e.render(v.front,v.flat),v.home&&z>=We.draw&&r.render(e,innerWidth,innerHeight,{g:Ki((z-We.draw)/(We.form-We.draw)),b:Ki((z-We.burst)/(We.arrive-.04-We.burst)),back:ws(We.out-.2,We.out,z),t:z,seats:m})}function M(z,$,F){T(z,$,F);let G=0;S.length=0;let X=te=>{if(!v)return;G=G||te,S.push(te);let Q=(te-G)/1e3;L(Math.min(Q,R())),Y(),!(Q>=R()&&(v.told||(v.told=!0,v.done()),Q>R()+.1))&&requestAnimationFrame(X)};requestAnimationFrame(X)}function A(){v&&(v.front.traverse(z=>{z.geometry?.dispose(),z.material?.dispose()}),v.tex.dispose(),v=null,i=!1,t.className="")}return{play:M,start:T,seek:L,draw:Y,clear:A,prepare:d,get busy(){return i},pace(){let z=S.slice(1).map((F,G)=>[F-S[G],(S[G]-S[0])/1e3]),$=z.map(F=>F[0]).sort((F,G)=>F-G);return $.length?`${$.length} frames, middle ${$[$.length>>1].toFixed(1)}ms, slowest ${z.sort((F,G)=>G[0]-F[0]).slice(0,5).map(([F,G])=>`${F.toFixed(0)}ms at ${G.toFixed(2)}s`).join(", ")}`:"none"}}}var ge={still:.34,close:1.26,blade:1.56,hit:1.84,wide:1.84,shut:2.5,rise:2.3,form:3.42,burst:3.5,arrive:4.4},Sn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),En=(n,e,t)=>{let i=Sn((t-n)/(e-n));return i*i*(3-2*i)},ri=(n,e,t)=>n+(e-n)*t,Cy=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`;function wd({scene:n,cam:e,renderer:t,ron:i,kat:s,lil:r,stars:a}){let o=-1,l=null,c=!1,u=!1,h=0,f=new P,p=new P,g=new P,x=new P,m=new P,d=11,y=()=>(d=d*16807%2147483647)/2147483647,v={t:{value:null},uT:{value:0},uPx:{value:new Me},uC:{value:new P},uF:{value:new P},uR:{value:new P},uU:{value:new P},uRon:{value:new P},uM:{value:new P},uDrain:{value:0},uWave:{value:-1},uSky:{value:0},uFig:{value:0},uGl:{value:new Je},uOut:{value:0},uZb:{value:new Je},uEm:{value:0},uAs:{value:1},uRg:{value:new Me},uSl:{value:new Je},uSp:{value:new Me}},_=new wn(new $e({uniforms:v,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uT,uDrain,uWave,uSky,uFig,uOut,uAs; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uRon,uM; uniform vec4 uGl,uZb,uSl; uniform vec2 uRg,uSp; uniform float uEm; varying vec2 v; ${Cy}
    float D(vec2 p){ return texture2D(t,p).a*60.; }
    // the moon as he leaves it: cut across, the halves slipping apart. How far inside its edge a direction is, in radians
    float moonAt(vec3 rd,float mr,out float gap){ vec3 X=normalize(cross(uM,vec3(0.,1.,0.))),Y=cross(X,uM); vec2 m=vec2(dot(rd,X),dot(rd,Y)),n=vec2(-.36,.933),l=vec2(.933,.36); float s=dot(m,n); gap=smoothstep(uSp.y*mr,uSp.y*mr+.0025,abs(s)); m+=l*sign(s)*uSp.x*mr-n*sign(s)*uSp.y*mr*.6; return dot(rd,uM)>0.?length(m):3.; }
    void main(){ vec2 v0=v,z0=(v-uZb.xy)*vec2(uAs,1.); if(uRg.y>0.){ float r0=length(z0),k0=(r0-uRg.x)*8.; v0-=normalize(z0+1e-5)/vec2(uAs,1.)*uRg.y*exp(-k0*k0); }
      // the cut itself: both halves of the picture slip along it
      float side=dot((v-.5)*vec2(uAs,1.),vec2(-.42,.9075))-uSl.x; if(uSl.w>0.){ v0+=vec2(.9075,.42)*sign(side)*uSl.w/vec2(uAs,1.); }
      vec4 s=texture2D(t,v0); vec3 c=s.rgb; if(uZb.z>.001){ vec2 o=(uZb.xy-v0)*uZb.z; float j=hh(v*917.); c=vec3(0.); for(int i=0;i<14;i++)c+=min(texture2D(t,v0+o*(float(i)+j)/14.).rgb,vec3(6.)); c/=14.; } float d=s.a*60.; vec2 q=v*2.-1.; vec3 ray=uF+uR*q.x+uU*q.y,w=uC+ray*d,rd=normalize(ray); bool sky=s.a>.985; float L=dot(c,vec3(.3,.59,.11));
      float ratio=c.r/(max(c.g,c.b)+.004),red=smoothstep(1.5,3.2,ratio)*smoothstep(.02,.09,c.r),pure=smoothstep(4.2,6.5,ratio)*smoothstep(.02,.09,c.r)*(1.-uFig*smoothstep(2.4,3.2,length(w.xz-uRon.xz)));
      // the light a cut-out would catch: where the thing just above, towards the moon, is far behind
      float rim=0.; for(int i=1;i<4;i++){ vec2 o=vec2(.25,1.)*uPx*float(i)*1.15; rim+=step(1.6+d*.06,D(v0+o)-d)*(1.-float(i)*.22); rim+=.7*step(1.6+d*.06,D(v0+vec2(1.,.15)*uPx*float(i))-d)*(1.-float(i)*.22); }
      float fig=uFig*smoothstep(2.6,1.2,length(w.xz-uRon.xz))*step(uRon.y+.12,w.y)*(sky?0.:1.);
      // colour leaves first: steel, crushed blacks, and the man himself burning at the edges
      vec3 g=vec3(L); g=pow(g,vec3(1.35))*vec3(.50,.66,.78)*(sky?.55:.75); g=mix(g,g*.55+vec3(.75,.93,1.05)*min(rim,1.6)*1.1,fig); g+=(1.-fig)*uFig*vec3(.35,.47,.55)*min(rim,1.)*.10*(sky?0.:1.);
      c=mix(c,g,uDrain*(1.-.9*pure)); 
      // then the dark itself, running over the ground
      if(uWave>0.){ float r=length(w.xz-uRon.xz); vec2 dir=(w.xz-uRon.xz)/max(r,.01); float a=atan(dir.y,dir.x); float n=ff(w.xz*.55+dir*uT*.6),f=r-uWave+(n-.5)*(2.5+uWave*.13)+2.2*(nn(vec2(a*11.,uWave*.12))-.5)*min(1.,uWave*.1); 
        float in1=sky?0.:smoothstep(.12,-.12,f);
        // overhead it climbs from the horizon, in tongues
        float el=asin(clamp(rd.y,-1.,1.)),az=atan(rd.x,-rd.z); vec3 to=normalize(uRon+vec3(0.,1.2,0.)-uC); float an=acos(clamp(dot(rd,to),-1.,1.)),n5=ff(vec2(az,el)*7.+uT*.25),n6=ff(vec2(az,el)*31.-uT*.4); float sk=uSky*1.65-an-.24*(n5-.45)-.10*(n6-.45); float in2=smoothstep(-.004,.012,sk); float I=sky?in2:in1;
        float gap,mr=.1465*(1.-uEm*.93),md=moonAt(rd,mr,gap),moon=smoothstep(mr+.0035,mr-.0035,md)*gap; vec3 vd;
        if(sky){ vec2 sp=vec2(az,el)*vec2(120.,120.); vec2 ic=floor(sp); float h=hh(ic); vec2 off=fract(sp)-.5-(vec2(hh(ic+3.),hh(ic+9.))-.5)*.7; float st=step(.93,h)*exp(-dot(off,off)*mix(60.,320.,hh(ic+5.)))*(.5+.5*sin(uT*3.+h*90.)); 
          float neb=pow(ff(vec2(az*2.2+uT*.015,el*3.-1.)),2.4); vd=vec3(.0006,.0009,.0016)+vec3(.012,.0022,.004)*neb*1.2+vec3(.55,.75,.9)*st*.55; float cr=.62+.75*pow(L,.8)*.6; vd=mix(vd,vec3(.46,.010,.008)*cr*1.25,moon); vd+=vec3(.42,.012,.008)*(exp(-max(md-mr,0.)*8.)*.10+exp(-max(md-mr,0.)*34.)*.20)*(1.-moon); vd+=vec3(1.3,.30,.13)*smoothstep(1.,.985,md/mr)*(1.-gap)*gap*4.*.8; }
        else { float lit=pow(max(L,0.),1.25); vd=vec3(.0008,.0011,.0018)+vec3(.09,.010,.009)*lit*.5*smoothstep(60.,4.,d)+vec3(.03,.045,.055)*lit*.35; vd+=vec3(.60,.022,.014)*min(rim,1.4)*(d>9.?.55:.16)*smoothstep(3.,8.,d+4.*step(uRon.y+.1,w.y)); 
          vd=mix(vd,vec3(1.,.030,.016)*(c.r*3.2+.08),red); }
        c=mix(c,vd,I);
        // the burning edge of it
        float e=sky?exp(-max(-sk,0.)*150.)*exp(-max(sk,0.)*46.)*(.10+1.05*smoothstep(.36,.66,n6)):exp(-abs(f)*mix(7.,1.7,clamp(d/40.,0.,1.)))*(.35+1.3*n); float ahead=sky?0.:exp(-max(f,0.)*.42)*step(0.,f); c*=1.-.72*ahead; c*=sky?1.-.55*exp(-max(-sk,0.)*26.)*step(sk,0.):1.; c+=vec3(1.5,.30,.16)*e*(sky?.9:1.45)*(1.-uOut); c+=vec3(1.1,1.,.92)*pow(e,5.)*1.1; }
      // the glint that runs up the steel
      if(uGl.z>0.){ vec2 o=(v-uGl.xy)*vec2(uAs,1.); o=mat2(.966,-.259,.259,.966)*o; float st=exp(-abs(o.y)*420.)*exp(-abs(o.x)*3.4)+exp(-abs(o.x)*520.)*exp(-abs(o.y)*11.)+exp(-dot(o,o)*2600.)*1.6+exp(-dot(o,o)*60.)*.10; c+=vec3(1.,.93,.86)*st*uGl.z*3.; }
      // his cut: a white-hot line that thins as it cools
      if(uSl.y>0.){ vec2 q0=(v-.5)*vec2(uAs,1.); float x0=dot(q0,vec2(.9075,.42))/uAs+.5,b0=side+.045*sin(x0*3.1416),hd=uSl.z-x0; float on=step(0.,hd),ln=pow(max(sin(3.1416*clamp(x0,0.,1.)),0.),.6); c+=(vec3(1.,.97,.93)*exp(-abs(b0)/max(.0008,.0042*ln))*6.*uSl.y*uSl.y+vec3(1.,.13,.07)*exp(-abs(b0)*70.)*.5*ln*uSl.y)*on; c+=vec3(1.,.95,.9)*exp(-hd*hd*300.)*exp(-abs(b0)*70.)*uSl.y*step(uSl.z,1.1); }
      c*=1.-uOut; if(uEm>0.){ float gp,mr=.1465*(1.-uEm*.93),md=moonAt(rd,mr,gp),m=smoothstep(mr+.0035,mr-.0035,md)*gp+.5*uEm*exp(-max(md-mr,0.)*13.); c+=mix(vec3(.58,.013,.010),vec3(1.4,.62,.36),pow(uEm,1.6))*m*uOut*(1.-smoothstep(.72,.95,uEm)); } gl_FragColor=vec4(c,s.a); }`})),S=new xa(1,1);{let b=S.attributes.position;for(let W=0;W<b.count;W++){let D=b.getX(W),U=b.getY(W),C=b.getZ(W),q=.62+.5*Math.abs(Math.sin(D*3.1+U*5.3)*Math.cos(C*4.7-D*2.2));b.setXYZ(W,D*q*1.25,U*q*.72,C*q)}}S.computeVertexNormals();let T=120,R=new cr(S,ht({side:it,vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ vec3 n=normalize(vN); float l=max(dot(n,normalize(uMoon+vec3(.2,.5,0.))),0.); gl_FragColor=vec4(vec3(.016,.020,.025)+vec3(.55,.62,.66)*pow(l,2.2)*.5*(.6+.8*n2(vW.xy*9.)),1.); }"}),T);R.frustumCulled=!1,R.visible=!1,n.add(R);let L=Array.from({length:T},(b,W)=>{let D=y()*6.283,U=1.3+Math.pow(y(),.7)*11;return{x:Math.cos(D)*U,z:Math.sin(D)*U,s:(.03+Math.pow(y(),3.2)*.3)*(U>3?1:.55),v:.35+y()*.9,d:y()*.75,r:[y()*6,y()*6,y()*6],w:(y()-.5)*1.8}}),Y=new ut,M=new _t,A=new ti,z=xd(),$=r.geometry.attributes.aO.array,F=$.length/4,G=r.material.uniforms.uW.value,X=new ut,te=Array.from({length:bs},()=>[y()*6.283,y()*.2]),Q=Ia(z,new P(1,.17,.06));function ee(){X.copy(z.mind.matrixWorld).invert();let b=z.from.array,W=z.cam.matrixWorld.elements,D=Math.tan(z.cam.fov*Math.PI/360),U=z.cam.position.z;for(let C=0;C<bs;C++){let q=C*7%F,j=$[q*4],w=$[q*4+1],E=((j-e.position.x+G*.5)%G+G)%G-G*.5+e.position.x;x.set(E+Math.cos(te[C][0])*te[C][1],Pn(E,w)+$[q*4+2]-.05+Math.sin(te[C][0])*te[C][1]*.6,w);let H=Sn((e.position.z-w)*.45+2.2,2.2,7);x.project(e),m.set(x.x*D*z.cam.aspect*H,x.y*D*H,-H).applyMatrix4(z.cam.matrixWorld).applyMatrix4(X),x.z>1&&m.set(0,-30,0),b[C*3]=m.x,b[C*3+1]=m.y,b[C*3+2]=m.z}z.from.needsUpdate=!0}let ae=new P,le=1.35;function fe(){if(o<0)return;v.uRon.value.copy(i.position),v.uM.value.copy(Ee.uMoon.value);let b=e.aspect<1;if(o>=ge.still&&o<ge.close||o>=ge.blade&&o<ge.hit){let W=Math.min(1.5,(o-ge.still)/(ge.close-ge.still)),D=ri(b?7.8:6.9,b?6.3:5.1,W)+9*Math.exp(-(o-ge.still)*13);if(ae.copy(i.position),ae.y+=1.42*le,e.position.copy(ae).addScaledVector(Ee.uMoon.value,-D),e.position.x+=ri(-1.25,-.75,W)*(b?.3:1),e.position.y=Math.max(e.position.y,Pn(e.position.x,e.position.z)+.55),x.copy(ae),x.x+=b?0:ri(-1.05,-.6,W),x.y+=ri(.42,.32,W)+(b?.5:0),e.up.set(0,1,0),e.lookAt(x),e.rotation.z+=ri(-.05,0,W),o>=ge.blade){let U=Math.exp(-(o-ge.blade)*9)*.03;e.rotation.x+=Math.sin(o*131)*U,e.rotation.y+=Math.cos(o*97)*U}e.fov=40,e.updateProjectionMatrix(),Ee.uZoom.value=1}else if(o>=ge.close&&o<ge.blade){let W=(o-ge.close)/(ge.blade-ge.close);s.updateMatrixWorld(),x.set(0,ri(-.1,-.16,W),0).applyMatrix4(s.matrixWorld),m.set(.52,-.1,.62).applyMatrix4(s.matrixWorld).sub(x).normalize(),e.position.copy(x).addScaledVector(m,ri(.62,.52,W)),e.lookAt(x),e.rotation.z+=.55,e.fov=b?52:34,e.updateProjectionMatrix(),Ee.uZoom.value=1}else if(o<ge.still){let W=Math.pow(Sn((o-.1)/(ge.still-.1)),2.6);x.copy(i.position),x.y+=1.5,m.copy(x).sub(e.position);let D=b?49:45;e.rotation.y+=(Math.atan2(-m.x,-m.z)-e.rotation.y)*W,e.rotation.x+=(Math.atan2(m.y,Math.hypot(m.x,m.z))-e.rotation.x)*W,e.fov=ri(D,13,W),e.updateProjectionMatrix(),Ee.uZoom.value=En(0,.22,o)}else{let W=En(ge.wide,ge.form,o);e.position.y+=.16*W,Ee.uZoom.value=1;let D=En(ge.shut-.15,ge.form-.25,o);D>0&&(m.copy(Ee.uMoon.value),e.rotation.y+=(Math.atan2(-m.x,-m.z)-e.rotation.y)*D,e.rotation.x+=(Math.atan2(m.y,Math.hypot(m.x,m.z))-e.rotation.x)*D);let U=b?49:45;e.fov=U+16*Math.exp(-Math.max(o-ge.wide,0)*7)-17*Math.pow(Sn((o-ge.shut)/(ge.form-ge.shut)),2.2),e.updateProjectionMatrix();let C=.034*Math.exp(-Math.max(o-ge.wide,0)*4.5)+.006*Math.pow(Sn((o-ge.rise)/(ge.form-ge.rise)),3);e.rotation.x+=Math.sin(o*71)*C,e.rotation.y+=Math.cos(o*57)*C}}let _e=[];function V(b){o<0||(!u&&o<ge.arrive&&_e.push(performance.now()),u||(o=Math.min(ge.arrive,o+b)),N(),o>=ge.arrive&&!c&&(c=!0,l?.()))}function N(){Ee.uCalm.value=o<ge.still?En(0,.22,o):o<ge.close?ri(.6,-1.1,En(ge.still,ge.still+.7,o)):o<ge.wide?1:o<ge.shut?-1.3*(1-En(ge.wide+.4,ge.shut,o)):En(ge.shut,ge.shut+.2,o);let b=Ee.uBlast.value[0];if(o>=ge.wide&&o<ge.rise?(Ee.uBlastOn.value=1,b.set(i.position.x,i.position.z,Ee.uTime.value-(o-ge.wide)-.25,1.5)):(b.w=0,Ee.uBlastOn.value=0),R.visible=o>=ge.still&&o<ge.close||o>=ge.blade&&o<ge.hit,a.visible=o<ge.still,R.visible){let W=o-ge.still;L.forEach((D,U)=>{let C=Math.max(0,W+.55-D.d),q=i.position.x+D.x,j=i.position.z+D.z;M.setFromEuler(A.set(D.r[0]+D.w*C,D.r[1]+D.w*.7*C,D.r[2])),Y.compose(x.set(q,Pn(q,j)-.2+D.v*(1-Math.exp(-C*1.7))*3.3,j),M,m.setScalar(C>0?D.s:0)),R.setMatrixAt(U,Y)}),R.instanceMatrix.needsUpdate=!0}}function B(b,W){v.t.value=b.texture,v.uT.value=Ee.uTime.value,v.uPx.value.set(1/b.height*b.height/b.width,1/b.height).multiplyScalar(b.height/1080*1),v.uAs.value=e.aspect;let D=Math.tan(e.fov*Math.PI/360);e.updateMatrixWorld(),e.matrixWorld.extractBasis(p,g,f),v.uC.value.copy(e.position),v.uF.value.copy(f).negate(),v.uR.value.copy(p).multiplyScalar(D*e.aspect),v.uU.value.copy(g).multiplyScalar(D),v.uDrain.value=o<ge.still?En(.05,ge.still,o)*.75:1,v.uFig.value=o>=ge.still&&o<ge.close||o>=ge.blade&&o<ge.hit?En(ge.still,ge.still+.35,o):0;let U=o-ge.wide,C=ge.shut-ge.wide,q=Sn((o-ge.rise)/(ge.form-ge.rise));v.uWave.value=U<0?-1:.6+64*Math.pow(Sn(U/C),1.55),v.uSky.value=U<0?0:Math.pow(Sn(U/C),1.25),v.uOut.value=En(.5,.92,q),v.uEm.value=Math.pow(q,1.9);{let w=o<ge.still?Math.pow(Sn((o-.08)/(ge.still-.08)),2)*.46:o<ge.still+.3?.34*Math.exp(-(o-ge.still)*15):U>=0&&o<ge.rise?.34*Math.exp(-U*9):.2*Math.pow(q,2.5);x.copy(i.position),x.y+=1.6,o>=ge.rise&&x.copy(Ee.uMoon.value).multiplyScalar(200).add(e.position),x.project(e),v.uZb.value.set(x.x*.5+.5,x.y*.5+.5,w,0)}v.uRg.value.set(U<0?0:2.3*Math.pow(U,.8),U<0?0:.055*Math.exp(-U*3.6));let j=o-ge.blade;if(v.uSl.value.set(.04,j<0||U>.3?0:U<0?j>.16&&j<.2?1:.35:.8*Math.exp(-U*18),j<0?0:Sn(j/.05)*1.4,j<.05||U>=0?0:.006+.022*Math.pow((j-.05)/(ge.wide-ge.blade),.5)),v.uSp.value.set(U<0?0:(.05+.17*(1-Math.exp(-U*3)))*(1-En(.45,.85,q)),U<0?0:(.018+.035*(1-Math.exp(-U*3)))*(1-En(.45,.85,q))),o>=ge.close&&o<ge.blade){let w=(o-ge.close)/(ge.blade-ge.close);x.set(.012,ri(-.02,-.42,w*w*(3-2*w)),0).applyMatrix4(s.matrixWorld).project(e),v.uGl.value.set(x.x*.5+.5,x.y*.5+.5,Math.sin(Math.PI*Sn(w*1.05)),0)}else v.uGl.value.z=0;t.setRenderTarget(W),_.render(t)}function k(b,W){h=o>=ge.arrive?h+1:0,!(o<ge.rise)&&Q.render(t,b,W,{g:Sn((o-ge.rise)/(ge.form-ge.rise)),b:Sn((o-ge.burst)/(ge.arrive-.04-ge.burst)),back:En(ge.form-.32,ge.form-.02,o),t:o,seats:ee})}function K(b,W){if(!(o>=0)){for(let D of[.2,.8,1.4,1.7,2.1,3.2,3.9])Z(D),b(0),W();ce(),u=!1,b(0),W()}}function Z(b){u=!0,o<0&&(c=!0),o=b,N()}let de=()=>{let b=o-ge.blade;return b<0||o>=ge.hit?0:b<.05?6:b<.11?5:b<.16?6:b<.2?0:2};function ce(){o=-1,Ee.uCalm.value=0,Ee.uBlast.value[0].w=0,Ee.uBlastOn.value=0,R.visible=!1,a.visible=!0,v.uWave.value=-1}return{X:ge,camera:fe,tick:V,render:B,clear:ce,prepare:K,top:k,impact:de,stones:R,mind:z,birth:Q,play(b){l=b,c=!1,u=!1,_e.length=0,o=0},pace(){let b=_e.slice(1).map((D,U)=>[D-_e[U],(_e[U]-_e[0])/1e3]),W=b.map(D=>D[0]).sort((D,U)=>D-U);return W.length?`${W.length} frames, middle ${W[W.length>>1].toFixed(1)}ms, slowest ${b.sort((D,U)=>U[0]-D[0]).slice(0,5).map(([D,U])=>`${D.toFixed(0)}ms at ${U.toFixed(2)}s`).join(", ")}`:"none"},seek:Z,free(){u=!1},get t(){return o},get active(){return o>=0},get rest(){return!u&&c&&o>=ge.arrive&&h>1}}}var oi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),st=(n,e,t)=>{let i=oi((t-n)/(e-n));return i*i*(3-2*i)},xt=(n,e,t)=>n+(e-n)*t,Mt=(n,e,t)=>oi((t-n)/(e-n)),Qr=(n,e=3)=>1-Math.pow(1-oi(n),e),fn=(n,e)=>n<0?0:Math.exp(-n*e),Na=(n,e=12)=>Math.floor(n*e+1e-4)/e,Ji=n=>()=>(n=n*16807%2147483647)/2147483647,qc=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`,Py="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",gr=(n,e,t={})=>new wn(new $e({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:Py,fragmentShader:`varying vec2 v; ${qc} ${e}`,...t}));function Xc(n,e){let t=-1,i=null,s=!1,r=!1,a=0,o=[],l=()=>{n.world?.(t)};return{X:n.X,get t(){return t},get active(){return t>=0},get solo(){return t>=0&&!!n.solo?.(t)},get rest(){return!r&&s&&t>=n.X.arrive&&a>1},free(){r=!1},camera(){t>=0&&n.camera(t)},tick(c){t<0||(!r&&t<n.X.arrive&&o.push(performance.now()),r||(t=Math.min(n.X.arrive,t+c)),l(),t>=n.X.arrive&&!s&&(s=!0,i?.()))},render(c,u){n.paint(c,u,t)},top(c,u){a=t>=n.X.arrive?a+1:0,n.over(c,u,t)},impact:()=>n.impact?.(t)??0,play(c){i=c,s=!1,r=!1,o.length=0,t=0},seek(c){r=!0,t<0&&(s=!0),t=c,l()},clear(){t=-1,n.reset?.()},prepare(c,u){if(!(t>=0)){for(let h of n.tests)this.seek(h),c(0),u();this.clear(),r=!1,c(0),u()}},pace(){let c=o.slice(1).map((h,f)=>[h-o[f],(o[f]-o[0])/1e3]),u=c.map(h=>h[0]).sort((h,f)=>h-f);return u.length?`${u.length} frames, middle ${u[u.length>>1].toFixed(1)}ms, slowest ${c.sort((h,f)=>f[0]-h[0]).slice(0,5).map(([h,f])=>`${h.toFixed(0)}ms at ${f.toFixed(2)}s`).join(", ")}`:"none"}}}var Yc=2600;function Ed(){let n=new Gt;n.setAttribute("position",new Se([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let e=new gt(new Float32Array(Yc*4),4),t=new gt(new Float32Array(Yc*4),4);e.setUsage(Pc),t.setUsage(Pc),n.setAttribute("a",e),n.setAttribute("b",t);let i={uAs:{value:1}},s=new He(n,new $e({uniforms:i,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zt,blendEquation:qo,blendSrc:wt,blendDst:wt,vertexShader:"attribute vec4 a,b; uniform float uAs; varying vec2 vP; varying vec4 vA,vB; void main(){ vA=a; vB=b; float w=max(b.x,b.y)*13.+.02; vec2 d=a.zw-a.xy; float l=max(length(d),1e-5); d/=l; vP=mix(a.xy,a.zw,position.x*.5+.5)+d*position.x*w+vec2(-d.y,d.x)*position.y*w; gl_Position=vec4(vP.x/uAs,vP.y,0.,1.); }",fragmentShader:"varying vec2 vP; varying vec4 vA,vB; void main(){ vec2 d=vA.zw-vA.xy,q=vP-vA.xy; float k=clamp(dot(q,d)/max(dot(d,d),1e-9),0.,1.),r=length(q-d*k),w=mix(vB.x,vB.y,k); float x=r/max(w,1e-5); gl_FragColor=vec4(smoothstep(1.,.72,x)*vB.z,exp(-x*.62)*vB.z,exp(-x*.23)*vB.z*smoothstep(13.,8.,x),1.); }"}));s.frustumCulled=!1;let r=new gn;r.add(s);let a=new ni,o=new Ct(4,4,{type:cn,depthBuffer:!1}),l=0,c=new Oe,u=(x,m,d,y,v,_,S)=>{l>=Yc||(e.array.set([x,m,d,y],l*4),t.array.set([v,_,S,0],l*4),l++)};function h(x,m=1){for(let d=0;d<x.length-1;d++)u(x[d][0],x[d][1],x[d+1][0],x[d+1][1],x[d][2],x[d+1][2],m)}function f(x,m,{w:d=.006,p:y=1,rough:v=.17,seed:_=1,forks:S=5,deep:T=2,keep:R=1,steps:L=5,upto:Y=1}={}){let M=Ji((_*7919+13)%2147483646+1);M(),M();let A=[x,m],z=Math.hypot(m[0]-x[0],m[1]-x[1]),$=v;for(let G=0;G<L;G++){let X=[A[0]];for(let te=0;te<A.length-1;te++){let[Q,ee]=A[te],[ae,le]=A[te+1],fe=Math.hypot(ae-Q,le-ee)||1e-6,_e=.35+M()*.3,V=(M()*2-1)*$*z;X.push([Q+(ae-Q)*_e-(le-ee)/fe*V,ee+(le-ee)*_e+(ae-Q)/fe*V],A[te+1])}A=X,$*=.52}let F=Math.max(2,Math.ceil(A.length*Y));if(h(A.slice(0,F).map(([G,X],te)=>[G,X,d*(1-(1-R)*te/(A.length-1))*(.75+.5*M())]),y),T>0)for(let G=0;G<S;G++){let X=2+(M()*(A.length-5)|0);if(X>=F)continue;let[te,Q]=A[X],ee=Math.atan2(m[1]-x[1],m[0]-x[0])+(M()<.5?-1:1)*(.35+M()*.75),ae=z*(.1+.3*M()*M())*(T>1?1:.8);f([te,Q],[te+Math.cos(ee)*ae,Q+Math.sin(ee)*ae],{w:d*(.3+.28*M()),p:y*.8,rough:v*1.15,seed:_*31+G*17+T,forks:3,deep:T-1,keep:0,steps:L-1})}}function p(){l=0}function g(x,m,d){let y=x.getPixelRatio(),v=Math.round(m*y),_=Math.round(d*y);(o.width!==v||o.height!==_)&&o.setSize(v,_),i.uAs.value=m/d,n.instanceCount=l,e.needsUpdate=t.needsUpdate=!0;let S=x.autoClear,T=x.getClearAlpha();return x.getClearColor(c),x.setClearColor(0,0),x.setRenderTarget(o),x.clear(),x.autoClear=!1,l&&x.render(r,a),x.autoClear=S,x.setClearColor(c,T),o.texture}return{begin:p,bolt:f,path:h,seg:u,render:g,tex:o.texture,get n(){return l}}}var za="vec3 bolt(vec3 b,vec3 c){ return vec3(1.,.985,1.)*b.r*3.2+mix(c,vec3(1.),.45)*b.g*1.5+c*b.b*.55; }";var be={hush:.86,strike:1.74,wide:1.94,climb:2.42,ride:3.34,core:4.2,arrive:5.2},Ly=new P(.32,.62,1);function Sd({cam:n,renderer:e,kat:t,ron:i,stars:s,birth:r,bolts:a}){let o=new P,l=new P,c=new P,u=new P,h=new P,f=new P,p=new P,g=new _t,x=new ut,m={t:{value:null},tb:{value:a.tex},uT:{value:0},uAs:{value:1},uPx:{value:new Me},uF:{value:p},uR:{value:h},uU:{value:f},uDark:{value:0},uFl:{value:0},uFp:{value:new P},uRain:{value:new Me},uZ:{value:new P(.5,.5,0)},uRing:{value:new Me},uSh:{value:new P},uSun:{value:0},uInk:{value:0},uAlt:{value:new Je(1,0,1,0)}},d=gr(m,`uniform sampler2D t,tb; uniform float uT,uAs,uDark,uFl,uSun,uInk; uniform vec2 uPx,uRain,uRing; uniform vec3 uF,uR,uU,uFp,uZ,uSh; uniform vec4 uAlt; ${za}
    float D(vec2 p){ return texture2D(t,p).a*60.; }
    float drops(vec2 p,float n,float len,float sp,float seed){ p.x+=p.y*.10; vec2 g=p*vec2(n,n/len); g.y+=uT*sp+hh(vec2(floor(g.x),seed))*19.; vec2 i=floor(g),f=fract(g)-.5; float r=hh(i+seed); f.x+=(r-.5)*.7; return step(.72,r)*smoothstep(.055,.0,abs(f.x))*smoothstep(.5,.1,abs(f.y))*(.4+.6*fract(r*17.)); }
    // the same rain when time has all but stopped: beads, each with the light caught on its edge
    float beads(vec2 p,float n,float seed){ vec2 g=p*n; g.y+=uT*.22+hh(vec2(floor(g.x),seed))*9.; vec2 i=floor(g),f=fract(g)-.5; float r=hh(i+seed); f+=(vec2(r,fract(r*31.))-.5)*.6; float l=length(f*vec2(1.,.72)),s=.035+.05*fract(r*57.); return step(.62,r)*(smoothstep(s,s*.72,l)*.22+smoothstep(s*.30,0.,length(f-vec2(-.25,.3)*s))*1.5+smoothstep(s*.2,.0,abs(l-s*.86))*.5*smoothstep(0.,-s,f.y)); }
    void main(){ vec2 c0=(v-.5)*vec2(uAs,1.); float ca=cos(uSh.z),sa=sin(uSh.z); vec2 v0=mat2(ca,sa,-sa,ca)*c0/vec2(uAs,1.)+.5+uSh.xy; { vec2 z0=(v0-uZ.xy)*vec2(uAs,1.); float r0=length(z0),k0=(r0-uRing.x)*7.; v0-=normalize(z0+1e-5)/vec2(uAs,1.)*uRing.y*exp(-k0*k0); }
      vec4 s=texture2D(t,v0); vec3 c=s.rgb,bl=texture2D(tb,v).rgb; if(uZ.z>.001){ vec2 o=(uZ.xy-v0)*uZ.z,o1=(uZ.xy-v)*uZ.z; float j=hh(v*917.+uT); c=vec3(0.); bl=vec3(0.); for(int i=0;i<12;i++){ float k=(float(i)+j)/12.; c+=min(texture2D(t,v0+o*k).rgb,vec3(5.)); bl+=texture2D(tb,v+o1*min(1.,.30/uZ.z)*k).rgb; } c/=12.; bl=vec3(texture2D(tb,v).rg,bl.b/12.); }
      float d=s.a*60.; bool sky=s.a>.985; vec2 q=v0*2.-1.; vec3 rd=normalize(uF+uR*q.x+uU*q.y); float L=dot(c,vec3(.3,.59,.11));
      float az=atan(rd.x,-rd.z),el=asin(clamp(rd.y,-1.,1.)); vec3 dark;
      if(sky){ vec2 w=vec2(az*2.6,el*5.2)/(.35+max(el,0.)*1.2); float n1=ff(w*1.1+vec2(uT*.32,-uT*.05)),n2=ff(w*2.7+vec2(uT*.6,3.)+n1*2.2); if(rd.y>.25){ vec2 y=rd.xz/rd.y*(40.-uAlt.x)*.085; float k=smoothstep(.25,.6,rd.y),a1=ff(y+vec2(uT*.12,0.)),a2=ff(y*2.6+a1*2.+uT*.2); n1=mix(n1,a1,k); n2=mix(n2,a2,k); } float m=smoothstep(.22,.72,n1*.62+n2*.42); dark=mix(vec3(.0035,.005,.0095),vec3(.030,.041,.064),m*m)*(1.1-.5*smoothstep(.1,1.,el)*(1.-uAlt.y)); dark+=vec3(.05,.045,.04)*L*.10;
        // light inside the cloud, where the next one is gathering
        vec3 fd=normalize(uFp); float an=acos(clamp(dot(rd,fd),-1.,1.)); dark+=vec3(.34,.54,1.)*uFl*(exp(-an*an*6.5)*(.10+.95*pow(1.-m,2.)+.35*n2*n2)+.035*(1.-m)); }
      else { float rim=0.; for(int i=1;i<4;i++){ vec2 o=vec2(.18,1.)*uPx*float(i)*1.2; rim+=step(1.2+d*.05,D(v0+o)-d)*(1.-float(i)*.22); rim+=.6*step(1.2+d*.05,D(v0+vec2(-1.,.2)*uPx*float(i))-d)*(1.-float(i)*.22); }
        float gr=smoothstep(1.6,0.,abs(rd.y*d+.6))*smoothstep(3.,9.,d); dark=pow(c,vec3(1.35))*vec3(.12,.155,.25)*mix(1.,.40,uSun); dark+=vec3(.26,.50,1.05)*(L*L*1.6+min(rim,1.5)*mix(.75,.16,gr))*max(uFl,.16*step(d,3.))*exp(-max(d-9.,0.)*.012)*.55; dark=mix(dark,vec3(.013,.019,.031)+vec3(.13,.24,.50)*uFl*.20,smoothstep(14.,46.,d)*.55); }
      if(uInk>.5){ // the blow as a comic would draw it: his sword, the bolt, and every line on the page running to where they meet
        vec2 o=(v-uZ.xy)*vec2(uAs,1.); float r=length(o),an=atan(o.y,o.x),ln=smoothstep(.60,.66,nn(vec2(an*17.+uInk*31.,uInk*7.))*.62+.38*nn(vec2(an*61.,uInk*3.+r*1.3)))*smoothstep(.16,.62,r+.12*nn(vec2(an*40.,2.))),fig=sky?0.:1.; vec3 b0=texture2D(tb,v).rgb; float w=smoothstep(.02,.10,b0.g*b0.g),e=0.; for(int i=0;i<8;i++){ float g=float(i)*.785; e+=step(.985,texture2D(t,v0+vec2(cos(g),sin(g))*uPx*2.6).a); } e=fig*step(.5,e); vec3 K=vec3(.0015,.002,.004),W=vec3(.52,.505,.465),B=vec3(.02,.10,.50); if(uInk<1.5)c=mix(mix(K,W,ln*.9),W*2.4,max(w,e)); else if(uInk<2.5)c=mix(mix(W,K,max(ln,fig)),B*.8,w); else c=mix(mix(K,B,ln),W*3.,max(w,e)); gl_FragColor=vec4(c,s.a); return; }
      c=mix(c,dark,uDark);
      if(uRain.x>.01){ vec2 p=v*vec2(uAs,1.); float r=drops(p,46.,9.,34.,1.)*.55+drops(p+3.,28.,8.,27.,5.)*.8+drops(p+7.,14.,7.,21.,9.); c+=vec3(.30,.40,.55)*r*uRain.x*(.10+.9*min(uFl,1.5)); }
      if(uRain.y>.01){ vec2 p=v*vec2(uAs,1.); float r=beads(p,26.,2.)*.4+beads(p+1.7,15.,6.)*.7+beads(p+4.1,8.,11.); c+=vec3(.55,.74,1.)*r*uRain.y*(.16+.7*min(uFl,1.4)); }
      if(uAlt.y>.01){ vec2 o=(v-uZ.xy)*vec2(uAs,1.); float r=length(o),an=atan(o.y,o.x),z=log(r+.02)*2.2-uT*13.; float l=pow(nn(vec2(an*47.,z*.55)),7.)*3.2+pow(nn(vec2(an*101.,z*.8+4.)),8.)*2.6; c+=vec3(.16,.32,.72)*max(l-.10,0.)*smoothstep(.08,.6,r)*uAlt.y*.62; }
      c+=bolt(bl,vec3(.24,.50,1.)); gl_FragColor=vec4(c*uAlt.z,s.a); }`),y={tb:m.tb,uT:m.uT,uAs:m.uAs,uK:{value:0},uIn:{value:0},uHit:{value:0},uSk:{value:new Me},uZz:{value:0}},v=gr(y,`uniform sampler2D tb; uniform float uT,uAs,uK,uIn,uHit,uZz; uniform vec2 uSk; ${za}
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)+uSk; float r=length(p)+1e-4; vec2 n=p/r; float z=.42/r+uZz; vec2 tw=mat2(cos(z*.35),sin(z*.35),-sin(z*.35),cos(z*.35))*n;
      float f1=ff(tw*1.7+vec2(z*.9,z*.55)),f2=ff(tw*4.2+vec2(z*2.1,-z*1.3)+f1*2.),m=smoothstep(.25,.75,f1*.65+f2*.45),fl=.55+.45*sin(uT*61.)*sin(uT*37.+1.);
      vec3 c=mix(vec3(.004,.007,.018),vec3(.016,.036,.092),m*m)*(.5+.8*smoothstep(1.6,.2,r)); c+=vec3(.07,.17,.50)*pow(m,4.)*(.25+1.2*fl)*exp(-r*1.3)*1.3; c+=vec3(.30,.55,1.)*exp(-r*mix(16.,3.4,uK))*(.25+1.3*uK*uK)*(.8+.3*fl); c*=smoothstep(0.,.05,r)*.5+.5;
      vec2 o=-(v-.5)*.075; float j=hh(v*811.+uT); vec3 b=vec3(0.); for(int i=0;i<6;i++)b+=texture2D(tb,v+o*(float(i)+j)/6.*r*.7).rgb; b=vec3(texture2D(tb,v).rg,b.b/6.); c+=bolt(b,vec3(.24,.50,1.)); c+=mix(vec3(.05,.17,.85),vec3(.85,.94,1.),exp(-r*2.6))*uHit*(.22+1.25*exp(-r*1.7)); gl_FragColor=vec4(c*uIn,1.); }`,{blending:Bn,transparent:!0,blendSrc:wt,blendDst:wt}),_=gr({tb:m.tb,uA:{value:0},uW:{value:0},uAs:m.uAs},`uniform sampler2D tb; uniform float uA,uW,uAs; ${za} void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.); vec3 c=bolt(texture2D(tb,v).rgb,vec3(.24,.52,1.))*uA; c=1.-exp(-c*1.3); c+=mix(vec3(.05,.20,.85),vec3(.85,.94,1.),exp(-dot(p,p)*2.6))*uW*(.16+1.1*exp(-dot(p,p)*1.8)); gl_FragColor=vec4(c,0.); }`,{transparent:!0,blending:Zt,blendSrc:wt,blendDst:wt}),S=(b,W={})=>(o.copy(b).project(n),W.x=o.x*n.aspect,W.y=o.y,W.ok=o.z<1,W),T=b=>.72+.28*Math.sin(Na(b,24)*157)*Math.sin(Na(b,24)*71+2),R=(()=>{let b=t.matrixWorld.clone();t.updateMatrixWorld(!0);let W=t.matrixWorld.clone().invert(),D=new Vn;return t.traverse(U=>{if(!U.isMesh)return;U.geometry.computeBoundingBox();let C=U.geometry.boundingBox;Number.isFinite(C.max.y)&&C.max.x-C.min.x<.2&&C.max.y-C.min.y<1.2&&D.union(C.clone().applyMatrix4(U.matrixWorld.clone().premultiply(W)))}),[0,D.max.y-.012,0]})(),L=()=>{t.updateMatrixWorld(),c.set(...R).applyMatrix4(t.matrixWorld),u.set(0,-.5,0).applyMatrix4(t.matrixWorld)},Y=new P,M=new _t,A=()=>({p:new P,q:new _t,f:40}),z=A(),$=A(),F=new _t,G=(b,W,D,U,C=0)=>{x.lookAt(b.p,l.set(W,D,U),f.set(0,1,0)),b.q.setFromRotationMatrix(x),C&&b.q.multiply(g.setFromAxisAngle(p.set(0,0,1),C))};function X(b,W){let D=Mt(be.hush-.3,be.strike,b);z.p.copy(c).add(o.set(xt(-.36,-.25,D),xt(-.5,-.44,D),xt(.6,.47,D))),G(z,c.x+.02,c.y+xt(-.02,.06,D),c.z,xt(-.21,-.13,D)),z.f=W?58:44}function te(b,W){let D=Mt(be.wide,be.ride,b);$.p.set(c.x-.62-.3*D,1.02,c.z+3.05+.5*D),G($,c.x-.3,2.2,c.z),$.f=W?70:54}let Q=b=>b*b*b*(b*(b*6-15)+10);function ee(b){L();let W=n.aspect<1;Y.copy(n.position),M.copy(n.quaternion);let D=n.fov;if(n.up.set(0,1,0),b<be.wide){X(b,W);let U=Q(Math.pow(Mt(.03,be.hush,b),1.12)),C=fn(b-be.strike,9);n.position.lerpVectors(Y,z.p,U),n.position.y-=.16*Math.sin(Math.PI*U)*(1-U),n.quaternion.copy(M).slerp(z.q,st(.04,.96,U)),n.fov=xt(D,z.f,U)+9*C,Ee.uZoom.value=st(0,.28,b)}else{X(be.strike,W),te(b,W);let U=Qr(Mt(be.wide,be.wide+.46,b),3.4),C=Mt(be.climb,be.ride+.06,b),q=Q(oi(C*1.16)),j=Math.pow(C,2.5);if(n.position.lerpVectors(z.p,$.p,U),n.quaternion.copy(z.q).slerp($.q,Qr(Mt(be.wide,be.wide+.34,b),2.4)),n.fov=xt(z.f+9,$.f,U)+13*fn(b-be.wide,6),C>0){x.lookAt(o.set(0,0,0),l.set(0,1,-1e-4),f.set(0,0,1)),F.setFromRotationMatrix(x).multiply(g.setFromAxisAngle(p.set(0,0,1),.9*C*C));let w=st(0,.62,C);n.position.set(xt($.p.x,c.x-.34,w),$.p.y+(c.y+.4-$.p.y)*st(.05,.6,C)+36*j,xt($.p.z,c.z+.42,w)),n.quaternion.copy($.q).slerp(F,q),n.fov=$.f+26*C*C}Ee.uZoom.value=1}n.updateProjectionMatrix()}function ae(b){s.visible=b<.3,Ee.uCalm.value=b<be.hush-.1?xt(0,-1.15,st(.04,.4,b)):b<be.wide?1:-1.3;let W=Ee.uBlast.value[0];b>=be.wide?(Ee.uBlastOn.value=1,W.set(c.x,c.z,Ee.uTime.value-(b-be.wide)*.55,2.1)):(W.w=0,Ee.uBlastOn.value=0)}function le(b,W,D){a.begin();let U=S(c),C=U.x,q=U.y,j=Math.floor(b*15),w=Ji(j*97+5),E=0;if(b<be.hush)E=(fn(b-.3,13)+.8*fn(b-.46,15))*.9,m.uFp.value.set(-.5,.62,-1),(b>.3&&b<.4||b>.46&&b<.54)&&a.bolt([-n.aspect*.62,1.3],[-n.aspect*.28,-.02],{w:.0032,p:.8,seed:5+(b>.43?3:0),forks:6});else if(b<be.strike){let H=Mt(be.hush,be.strike,b);E=.06+.34*H*H*T(b),m.uFp.value.set(.1,1.5,-.7);let ne=S(u,{}),ie=1+Math.floor(H*5);for(let we=0;we<ie;we++){let ye=w()*.9,Ce=Math.min(1.04,ye+.1+.22*w()),De=Pe=>[xt(ne.x,C,Pe)+(w()-.5)*.045,xt(ne.y,q,Pe)+(w()-.5)*.03];a.bolt(De(ye),De(Ce),{w:.0011+.001*H,p:.4+.6*H,rough:.2,seed:j*13+we,forks:4,deep:1,steps:5})}let re=Mt(be.strike-.3,be.strike-.02,b);re>0&&(a.bolt([C+.55,1.5],[C+.03,q+.06],{w:.0024,p:.3+.25*T(b),rough:.16,seed:77,forks:9,upto:Qr(re,1.4),keep:.4}),a.bolt([C,q],[C+.06+.05*w(),q+.1+.2*re],{w:.003,p:.8,seed:j,forks:2,deep:1,steps:4,keep:0}))}else if(b<be.wide){let H=b-be.strike;E=2*fn(H,4);let ne=Math.floor(H*24/2);a.bolt([C+.45,1.7],[C,q],{w:.026-.006*ne,p:1.25,rough:.15,seed:77+ne*5,forks:10,keep:.9}),a.bolt([C-.3,1.7],[C,q],{w:.009,p:1,rough:.2,seed:31+ne,forks:6});for(let ie=0;ie<7;ie++){let re=-1.57+(ie-3)*.55+w()*.3;a.bolt([C,q],[C+Math.cos(re)*(.5+.7*w()),q+Math.sin(re)*(.35+.5*w())],{w:.006,p:1,rough:.26,seed:j*7+ie,forks:3,deep:1,keep:0})}}else if(b<be.ride+.14){let H=b-be.wide,ne=H<.24||H>.29&&H<.42||H>.46;E=(ne?1.25:.3)*(.6+.4*fn(H,4)),m.uFp.value.set(c.x-n.position.x,4.2+30*Mt(be.climb,be.ride,b),c.z-n.position.z),ne&&V(b,xt(1.5,1,Mt(0,.4,H))),H<.16&&U.ok&&(a.bolt([C-.7,1.5],[C-.22,.35],{w:.006,p:.9,seed:205,forks:7}),a.bolt([C+1.2,1.5],[C+.9,.1],{w:.005,p:.8,seed:210,forks:7})),b>be.ride-.1&&N(b)}else b<be.core+.02?N(b):k(b);m.uFl.value=E,a.render(e,W,D)}let fe=new P,_e=(b,W)=>{let D=Math.sin(b*127.1+W*311.7)*43758.5453;return D-Math.floor(D)-.5};function V(b,W){let D=Math.tan(n.fov*Math.PI/360),U=Math.floor(b*14),C=1-st(be.ride-.06,be.ride+.12,b);n.updateMatrixWorld();for(let q=0;q<4;q++){let j=[],w=!q,E=w?.17:.32+.16*q,H=w?58:40,ne=null;for(let ie=0;ie<H;ie++){let re=ie/(H-1),we=74*Math.pow(re,1.75),ye=Math.min(1,we*(w?.9:.7))*(1+we*.035),Ce=q*2.1+we*.55+U*.7*q;fe.set(c.x+(_e(ie+q*71,3)*.75+_e(ie+q*31,U)*.3)*E*2.6*ye+(w?0:Math.cos(Ce)*E*ye),c.y+we,c.z+(_e(ie+q*53,9)*.75+_e(ie+q*17,U+5)*.3)*E*2.6*ye+(w?0:Math.sin(Ce)*E*ye)).applyMatrix4(n.matrixWorldInverse);let De=fe.toArray(),Pe=J=>{let me=-J[2];j.push([J[0]/me/D,J[1]/me/D,Math.min(.034,(w?.036*W:.0095)/me/D*.62+(w?.0022:8e-4))])};if(-De[2]>.16){if(ne&&-ne[2]<=.16){let J=(.16+ne[2])/(ne[2]-De[2]);Pe(ne.map((me,Re)=>me+(De[Re]-me)*J))}Pe(De)}else if(ne&&-ne[2]>.16){let J=(-.16-ne[2])/(De[2]-ne[2]);Pe(ne.map((me,Re)=>me+(De[Re]-me)*J)),j.length>1&&B(j.splice(0),(w?1.15:.75)*C,q*13+3,U)}ne=De}j.length>1&&B(j,(w?1.15:.75)*C,q*13+3,U)}}function N(b){let W=y.uZz.value,D=Math.floor(b*15);for(let U=0;U<9;U++){let C=Ji(U*71+9),q=U<3,j=U/9*6.283+C()*.5,w=[],E=!1;for(let H=0;H<40;H++){let ne=.24+Math.pow(H/39,1.8)*9,ie=Math.floor(W*2.2+ne*2.2),re=Math.sin(ie*127.1+U*311.7)*43758.5453,we=re-Math.floor(re),ye=Math.sin(ie*73.3+U*91.1+D*1.7)*23758.5,Ce=ye-Math.floor(ye),De=j+(we-.5)*1.1+(Ce-.5)*.22+ne*.1,Pe=(.36+.26*we)*(1-.55*Mt(be.core-.35,be.core,b));if(!q&&(ie+U*5)%9>5){w.length>1&&B(w.slice(),.8,U,D),w.length=0;continue}w.push([Math.cos(De)*Pe/ne,Math.sin(De)*Pe/ne,(q?.0062:.0026)/Math.max(ne,.62)*(ne>4?.5:1)])}w.length>1&&B(w,q?1.1:.8,U,D)}}function B(b,W,D,U){for(let C=0;C<b.length-1;C++){let[q,j,w]=b[C],[E,H,ne]=b[C+1];Math.hypot(q,j)>4||(Math.hypot(E-q,H-j)>.1?a.bolt([q,j],[E,H],{w,p:W,rough:.16,seed:D*91+C*7+U*3,forks:C%3?1:2,deep:1,steps:4,keep:ne/w}):a.seg(q,j,E,H,w,ne,W))}}function k(b){let W=b-be.core,D=Math.floor(b*18),U=Ji(D*131+7),C=n.aspect,q=1-Mt(.1,.72,W);if(W<.16)for(let w=0;w<7;w++){let E=w/7*6.283+U()*.6;a.bolt([Math.cos(E)*C*1.2,Math.sin(E)*1.3],[Math.cos(E)*.1,Math.sin(E)*.1],{w:.0085*(1-W*4),p:1.1,rough:.13,seed:D*5+w,forks:4,keep:.8})}let j=Math.round(9*q*q);for(let w=0;w<j;w++){let E=U()*6.283,H=E+(U()-.5)*2.2,ne=.12+.32*U(),ie=.16+.34*U();a.bolt([Math.cos(E)*ne*1.12,Math.sin(E)*ne],[Math.cos(H)*ie*1.12,Math.sin(H)*ie],{w:.0036*(.4+q),p:.35+.65*q,rough:.24,seed:D*11+w,forks:2,deep:1,steps:4})}}function K(b,W,D){let U=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(h,f,p),p.negate(),h.multiplyScalar(U*n.aspect),f.multiplyScalar(U),m.t.value=b.texture,m.uT.value=D<be.hush||D>=be.wide?Ee.uTime.value:40+D*.6,m.uAs.value=n.aspect,m.uPx.value.set(1/b.width,1/b.height).multiplyScalar(b.height/1080),m.uSun.value=Ee.uSun.value,L();let C=D-be.strike,q=D-be.wide;y.uZz.value=15.4*Math.pow(Mt(be.ride-.16,be.core,D),1.25),le(D,innerWidth,innerHeight);let j=be.ride+.14,w=D>be.ride-.16&&D<j;if(D<j){let E=S(c),H=Mt(be.climb,be.ride,D),ne=st(.05,.5,H);m.uDark.value=st(.03,.46,D),m.uRain.value.set(D<be.wide?st(.18,.5,D)*(1-st(be.hush-.16,be.hush,D)):1.1*(1-st(.12,.5,H)),D<be.strike+.08?st(be.hush-.1,be.hush+.06,D):0),m.uAlt.value.set(n.position.y,st(.25,.55,H)*(1-.5*H),1-st(be.ride-.12,j,D),0);let ie=E.ok?E.x/n.aspect*.5+.5:.5,re=E.ok?E.y*.5+.5:.5;m.uZ.value.set(xt(oi(ie,-.5,1.5),.5,ne),xt(oi(re,-.5,1.5),.5,ne),D<be.hush?.16*Math.sin(Math.PI*Math.pow(Mt(.1,be.hush,D),1.4)):C>=0&&q<0?.16*fn(C,14):q>=0?.24*fn(q,9)+.3*Math.pow(H,1.6):0),m.uRing.value.set(q<0?0:2.4*Math.pow(q,.7),q<.04?0:.045*fn(q,4.5));let we=C<0?.0012*Mt(be.strike-.4,be.strike,D):q<0?.02*fn(C,8):.026*fn(q,5)+.006*H,ye=Na(D,24);m.uInk.value=de(D),m.uSh.value.set(Math.sin(ye*311)*we,Math.cos(ye*257)*we,Math.sin(ye*190)*we*.8),e.setRenderTarget(W),d.render(e)}if(D>=be.ride-.16){let E=Mt(be.ride,be.core,D);y.uK.value=Math.pow(E,2.2),y.uIn.value=st(be.ride-.16,j,D)*(1-Mt(be.core,be.core+.3,D)),y.uHit.value=.9*Math.pow(Mt(be.core-.06,be.core,D),2)*(D<be.core?1:fn(D-be.core,26)),y.uSk.value.set(Math.sin(D*9)*.1*(1-E)*Mt(j,j+.3,D)+Math.sin(D*83)*.008,Math.cos(D*7)*.07*(1-E)*Mt(j,j+.3,D)+Math.cos(D*71)*.008),v.material.blending=w?Zt:Bn;let H=e.autoClear;e.setRenderTarget(W),e.autoClear=!w,v.render(e),e.autoClear=H}}function Z(b,W,D){let U=D-be.core;if(U<0)return;let C=oi(U/(be.arrive-.06-be.core));if(r.arrive(e,b,W,{way:1,b:Math.min(1,.03+Qr(C,2.2)*.97),back:st(0,.3,U),t:D,glow:st(.05,.8,C),spin:-1.5*Math.pow(1-C,3),near:7.6*Math.pow(1-C,2.7),split:.03*fn(U,7),tint:Ly}),C<1){let q=_.material.uniforms;q.uA.value=.85*(1-st(.6,.98,C)),q.uW.value=.8*fn(U,24),e.autoClear=!1,_.render(e),e.autoClear=!0}}let de=b=>{let W=b-be.strike;return W<0||W>=.165?0:W<.05?1:W<.1?2:W<.132?1:3};return{X:be,solo:b=>b>=be.ride+.14,camera:ee,world:ae,paint:K,over:Z,reset:()=>{Ee.uCalm.value=0,Ee.uBlast.value[0].w=0,Ee.uBlastOn.value=0,s.visible=!0},tests:[.4,1.2,1.8,2.2,3,3.3,3.7,4.5]}}var Es=14,xr=(n,e)=>{let t=0;for(;t<n.length-2&&n[t+1][0]<e;)t++;let[i,s]=n[t],[r,a]=n[t+1],o=(n[t-1]||n[t])[1],l=(n[t+2]||n[t+1])[1],c=Math.min(1,Math.max(0,(e-i)/(r-i))),u=(a-o)/2,h=(l-s)/2;return(2*c**3-3*c*c+1)*s+(c**3-2*c*c+c)*u+(-2*c**3+3*c*c)*a+(c**3-c*c)*h},Zc=[[0,.012],[.025,.036],[.07,.061],[.14,.086],[.24,.104],[.36,.106],[.5,.09],[.64,.066],[.78,.042],[.9,.026],[.96,.019],[1,.002]],$c=[[0,.012],[.025,.036],[.07,.064],[.14,.096],[.24,.124],[.36,.132],[.5,.116],[.64,.088],[.78,.06],[.9,.047],[.96,.046],[1,.012]];function Iy(){let n=[],e=[],t=[],i=[],s=[],r=0,a=(f,p,g,x,m,d,y,v,_,S,T,R)=>(n.push(f,p,g),t.push(x,m,d,y),e.push(v,_),i.push(S,T,R),r++),o=(f,p,g)=>{let x=[];for(let m=0;m<=f;m++)for(let d=0;d<=p;d++)x.push(g(m/f,d/p));for(let m=0;m<f;m++)for(let d=0;d<p;d++){let y=x[m*(p+1)+d],v=x[(m+1)*(p+1)+d],_=x[(m+1)*(p+1)+d+1],S=x[m*(p+1)+d+1];s.push(y,v,_,y,_,S)}};o(72,36,(f,p)=>{let g=f**1.25,x=p*6.28318,m=xr(Zc,g),d=xr($c,g),y=Math.sin(x),v=Math.cos(x),_=v<0?.9:1,S=.004,T=(xr(Zc,Math.min(1,g+S))-xr(Zc,Math.max(0,g-S)))/(2*S),R=Math.hypot(y/m,v/d)||1;return a(y*m,v*d*_-.004*(1-g),g,0,x,0,0,0,0,y/m/R,v/d/R,-T*1.05)});let l=s.length;for(let f of[1,-1])o(12,10,(p,g)=>{let x=p*3.14159,m=g*6.28318,d=.0165,y=Math.cos(x),v=Math.sin(x)*Math.cos(m),_=Math.sin(x)*Math.sin(m);return a(f*(.049+d*y*.75),.02+d*v,.078+d*_,1,y,Math.hypot(v,_),0,0,0,f*y,v,_)});let c=s.length,u=(f,p,g,x,m,d,y,v,_,S,T,R)=>o(p,g,(L,Y)=>{let[M,A,z]=x(L),$=m+(d-m)*L,F=y(L)*(1-.05*Math.abs(Math.sin(L*Math.PI*9)))*Y,G=Math.sin($)*F,X=Math.cos($)*F+_*Y*Y*y(L);return a(M+v[0]*G+(v[2]||0)*Y*Y*y(L),A+v[1]*G+(v[3]||0)*Y*Y*y(L),z+X,f,L,Y,R*Y*(.4+.6*Y),S,T,0,0,0)});for(let f of[1,-1])u(2,26,16,g=>[0,f*.036*(1-g*.2),.93],.04,.86,g=>.3+.46*Math.sin(Math.min(1,g*1.12)*1.5708)**1.5*(g>.9?1-(g-.9)*1.6:1),[f*Math.sin(.62)*.8,f*Math.cos(.62)],.16,Math.cos(.62),-f*Math.sin(.62),.105);for(let f of[1,-1])u(3,24,14,p=>[f*(.08+.01*p),-.046-.01*p,.205+.045*p],1.42,.34,p=>.3*(.72+.55*Math.sin((p*.8+.1)*Math.PI)),[f*.96,-.2,0,-.1],.34,.1,1,.06);for(let f of[1,-1])u(3,16,10,p=>[f*.046,-.088+.008*p,.5+.035*p],1.05,.22,p=>.19*(.7+.5*Math.sin((p*.8+.1)*Math.PI)),[f*.8,-.42],.3,.3,.9,.04);u(4,34,9,f=>[0,xr($c,.34+.38*f)-.008,.34+.38*f],1.15,.55,f=>.185*(1-.55*f)*(.55+.45*Math.min(1,f*7)),[0,1],.42,1,0,.034),u(4,14,9,f=>[0,-xr($c,.74+.07*f)*.9+.006,.74+.07*f],.95,.3,f=>.17*(1-.4*f),[0,-1],.34,1,0,.036);for(let f of[1,-1])for(let[p,g,x]of[[.02,-.018,.1],[.04,-.03,.065]])o(1,9,(m,d)=>a(f*(.026+.045*Math.sin(d*1.9)),g-d*.034+(m-.5)*.0062*(1-d*.8),p-.01+x*d,5,m,d,.012*d*d,f*.7,-.7,0,0,0));let h=new je;return h.setAttribute("position",new Se(n,3)),h.setAttribute("q",new Se(t,4)),h.setAttribute("f",new Se(e,2)),h.setAttribute("n",new Se(i,3)),h.setIndex(s),h.addGroup(0,c,0),h.addGroup(c,s.length-c,1),h}var Td=`attribute vec4 q; attribute vec2 f; attribute vec3 n; uniform vec3 uS[${Es}],uUp; uniform float uT,uL,uPh,uAmp; varying vec3 vW,vN,vP; varying vec4 vQ;
  vec3 at(float u){ float x=clamp(u/1.75,0.,.9999)*float(${Es-1}); int i=int(x); float k=x-float(i); vec3 a=uS[max(i-1,0)],b=uS[i],c=uS[min(i+1,${Es-1})],d=uS[min(i+2,${Es-1})]; return .5*((2.*b)+(c-a)*k+(2.*a-5.*b+4.*c-d)*k*k+(3.*b-a-3.*c+d)*k*k*k); }
  float wav(float u){ float a=.012+.125*u*u; return uAmp*a*sin(u*4.4-uT*7.2+uPh)-uAmp*.012*sin(-uT*7.2+uPh); }
  void main(){ float u=position.z,lag=q.x>1.5?q.z:0.; vec3 c=at(u),T=normalize(at(u+.03)-at(u-.03+.0001)); vec3 R=normalize(cross(T,uUp)),U=cross(R,T); float wv=wav(u),dw=(wav(u+.01)-wav(u-.01))/.02; vec3 T2=normalize(T+R*dw),R2=normalize(cross(T2,U));
    vec2 o=position.xy; if(q.w>0.){ float s=uT*(q.x<2.5?6.4:4.6)+uPh; o+=f*q.w*(sin(q.z*5.2-s+q.y*2.4)+.45*sin(q.z*9.-s*1.7+q.y*5.)); if(q.x>2.5&&q.x<3.5){ float fl=.55*sin(uT*3.1+uPh+position.z*3.); o.y+=q.z*abs(position.x)*.55*fl; } }
    vW=c+(R*wv+R2*o.x+U*o.y)*uL; vN=normalize(R2*n.x+U*n.y+T2*n.z); vP=position; vQ=q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,Rd=`uniform vec3 uMoon,uSea,uLamp; uniform float uT,uKind,uA; varying vec3 vW,vN,vP; varying vec4 vQ; ${qc}
  vec3 tint(float u,float th){ float s=abs(sin(th*.5)); vec2 k=vec2(u*6.2+uKind*4.3,sin(th)*.9+uKind*7.); float n=nn(k*1.15)*.62+nn(k*2.9+4.)*.28+nn(k*7.)*.10; float top=smoothstep(.93,.60,s); vec3 W=vec3(.60,.62,.58),V=vec3(.50,.030,.012),K=vec3(.010,.012,.017); if(uKind<.5){ float p=smoothstep(.475,.50,n*(.72+.30*top))*top; p=max(p,smoothstep(.052,.044,length(vec2(u-.105,sin(th)*.085)))*step(s,.7)); p*=smoothstep(.02,.05,u)*smoothstep(.965,.94,u); return mix(W,V,p); } float n2=nn(k*1.5+vec2(11.,3.))*.65+nn(k*4.2+9.)*.35; vec3 c=mix(K,V*.92,smoothstep(.49,.51,n)*top); return mix(c,W*.86,smoothstep(.60,.62,n2)*smoothstep(.10,.2,u)); }
  vec3 air(vec3 c,float d){ return mix(uSea,c,exp(-d*.115)); }`,Dy=Rd+`
  void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vN); float d=length(cameraPosition-vW);
    if(vQ.x>.5){ float r=vQ.z; vec3 c=r<.50?vec3(.002):mix(vec3(.46,.30,.07),vec3(.10,.055,.012),smoothstep(.50,.98,r)); if(vQ.y<.0)c=vec3(.01); c*=.35+.9*max(dot(N,uMoon),0.); c+=vec3(.9)*smoothstep(.965,.985,dot(N,normalize(uMoon+V))); gl_FragColor=vec4(air(c,d),1.)*uA; return; }
    float u=vP.z,th=vQ.y,s=abs(sin(th*.5)); vec3 c=tint(u,th); float bel=smoothstep(.80,.99,s); c=mix(c,vec3(.52,.55,.53),bel*.8);
    // scales: rows laid over one another from the shoulder back, each with a dark lip and a light heart
    float on=smoothstep(.185,.235,u)*smoothstep(.985,.93,u)*smoothstep(.995,.93,s); vec2 g=vec2(u*46.,th/6.28318*30.); vec3 bs=vec3(9.); float lip=0.,hrt=0.; for(int j=0;j<2;j++){ vec2 h=g+vec2(float(j)*.5,float(j)*.5); vec2 i=floor(h),q=fract(h)-.5; float r=length(vec2(q.x+.22,q.y*.92)); float e=smoothstep(.05,.0,abs(r-.52))*step(-.30,q.x); lip=max(lip,e*(1.-.35*float(j))); hrt=max(hrt,smoothstep(.34,.0,length(q-vec2(.05,0.)))*(.6+.4*hh(i+float(j)*7.))); }
    vec3 bn=normalize(N+on*(normalize(dFdx(vW)+1e-6)*dFdx(hrt)+normalize(dFdy(vW)+1e-6)*dFdy(hrt))*1.2);
    // the plate of the cheek, the corner of the mouth, the line down his side
    float gill=smoothstep(.0055,.0015,abs(u-(.178+.030*cos((s-.62)*3.4))))*smoothstep(.34,.46,s)*smoothstep(.97,.88,s),mou=smoothstep(.0045,.001,abs(sin(th*.5)*.0-0.+(vP.y+.012+.10*u*u)))*step(u,.056)*smoothstep(.008,.016,u),lat=smoothstep(.010,.004,abs(s-.695))*on;
    float lit=max(dot(bn,uMoon),0.),wrap=max(dot(N,uMoon)*.5+.5,0.),step_=floor(lit*4.+.45)/4.; vec3 o=c*(vec3(.095,.150,.165)+vec3(.05,.10,.12)*bel+vec3(.26,.40,.42)*wrap*wrap+vec3(1.05,1.02,.92)*mix(lit,step_,.55)*1.15);
    o*=1.-on*lip*.62; o+=c*on*hrt*.30*(.3+wrap); o*=1.-.80*max(gill,mou)-.35*lat; o*=mix(1.,.55,smoothstep(.2,.0,abs(u-.19))*0.);
    float sp=pow(max(dot(bn,normalize(uMoon+V)),0.),38.); o+=vec3(.95,.97,.90)*sp*(.35+.9*on*hrt); float ed=1.-abs(dot(N,V)); o*=1.-.62*smoothstep(.62,.95,ed); o+=vec3(.36,.72,.80)*smoothstep(.74,.98,ed)*(.20+.95*max(dot(N,uMoon)+.25,0.)); 
    // light through the skin of the water, moving over him
    vec2 w=vW.xz*3.1; float ca=pow(max(1.-abs(nn(w+uT*.7)-nn(w*1.7-uT*.6))*2.2,0.),7.); o+=c*vec3(.55,.95,1.)*ca*wrap*.75; gl_FragColor=vec4(air(o,d),1.)*uA; }`,Uy=Rd+`
  void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(cross(dFdx(vW),dFdy(vW))); float d=length(cameraPosition-vW),a=vQ.y,b=vQ.z; if(vQ.x>4.5){ vec3 c=mix(vec3(.50,.36,.20),vec3(.30,.05,.02),uKind)*(.5+.6*abs(dot(N,uMoon))); gl_FragColor=vec4(air(c,d),1.)*uA*smoothstep(1.,.7,b); return; }
    float nr=vQ.x<2.5?19.:vQ.x<3.5?15.:17.; float x=a*nr+.35*sin(b*4.+a*9.),fr=abs(fract(x)-.5)*2.,split=abs(fract(x+.5)-.5)*2.; float ray=smoothstep(.62,.98,fr)+.7*smoothstep(.80,1.,split)*smoothstep(.45,.7,b); float edge=smoothstep(1.,.90-.05*hh(vec2(floor(x),3.)),b)*smoothstep(0.,.02,a)*smoothstep(1.,.98,a);
    vec3 W=vec3(.62,.68,.68),R=vec3(.55,.040,.018),K=vec3(.012,.018,.026); float st=nn(vec2(a*3.+uKind*5.+vQ.x,b*1.6)); vec3 base=uKind<.5?mix(W,R,smoothstep(.40,.72,st)*smoothstep(1.05,.25,b)):mix(mix(K,R,smoothstep(.35,.62,st)),W*.8,smoothstep(.70,.95,b)*.5);
    float thru=.35+.95*pow(abs(dot(N,uMoon)),.8)+.5*pow(max(dot(-V,uMoon),0.),3.); vec3 c=base*(vec3(.12,.22,.25)+vec3(.95,1.02,1.)*thru); c+=vec3(.40,.80,.88)*pow(1.-abs(dot(N,V)),3.)*.40; c+=base*ray*.55*thru; 
    float al=(mix(.80,.26,smoothstep(.0,.85,b))+ray*mix(.35,.50,b))*edge; al=clamp(al,0.,.96)*uA; gl_FragColor=vec4(air(c,d)*al,al); }`,Ad=null;function Kc(n){Ad||=Iy();let e={uS:{value:Array.from({length:Es},()=>new P)},uUp:{value:new P(0,1,0)},uT:{value:0},uL:{value:1},uPh:{value:n*2.1},uAmp:{value:1},uMoon:{value:new P(0,1,0)},uSea:{value:new P(.004,.035,.05)},uLamp:{value:new P},uKind:{value:n},uA:{value:1}},t=new He(Ad,[new $e({uniforms:e,vertexShader:Td,fragmentShader:Dy,side:it}),new $e({uniforms:e,vertexShader:Td,fragmentShader:Uy,side:it,transparent:!0,depthWrite:!1,blending:Zt,blendSrc:wt,blendDst:kn})]);t.frustumCulled=!1,t.renderOrder=n;let i=new P,s=new P;function r(a,o,l,c,u,h){e.uL.value=c,e.uT.value=h,e.uUp.value.copy(u).normalize();let f=e.uS.value;a.getPointAt(0,i),a.getTangentAt(0,s);for(let p=0;p<Es;p++){let g=o-p/(Es-1)*1.75*c;g>=0?a.getPointAt(Math.min(1,g/l),f[p]):f[p].copy(i).addScaledVector(s,g)}}return{mesh:t,U:e,swim:r}}var Ge={flood:.12,still:3,drop:3.12,turn:3.46,under:4.18,pass:3.92,gather:5.72,arrive:7.85},Fy=new P(.35,.95,1);function Cd({cam:n,renderer:e,kat:t,ron:i,stars:s,birth:r,mind:a}){let o=new P,l=new P,c=new P,u=new P,h=new P,f=new _t,p=new _t,g=new ut,x=new P(0,1,0),m=new P(1,0,0),d=new P(0,0,1),y={t:{value:null},tk:{value:null},uT:{value:0},uAs:{value:1},uPx:{value:new Me},uC:{value:new P},uF:{value:h},uR:{value:c},uU:{value:u},uM:Ee.uMoon,cMoon:Ee.cMoon,cGlow:Ee.cGlow,uH:{value:-5},uK:{value:0},uDrop:{value:new Je(0,0,-1,0)},uDeep:{value:0},uGone:{value:0},uDay:Ee.uDay,uL:{value:x},uLa:{value:m},uLb:{value:d},uMo:{value:1},uSw:{value:1},uBub:{value:0},uKoi:{value:new P}},v=gr(y,`uniform sampler2D t,tk; uniform float uT,uAs,uH,uK,uDeep,uGone,uDay,uMo,uSw,uBub; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uM,uL,uLa,uLb,cMoon,cGlow,uKoi; uniform vec4 uDrop;
    vec3 where_(vec3 w){ vec3 q=w-uC; float z=dot(q,uF); return vec3(dot(q,uR)/dot(uR,uR)/z*.5+.5,dot(q,uU)/dot(uU,uU)/z*.5+.5,z); }
    float wav(vec2 p){ return nn(p*1.3+vec2(uT*.35,uT*.2))*.6+nn(p*3.1-vec2(uT*.5,-uT*.3))*.3+nn(p*7.+uT*.6)*.1; }
    // rings from the drop: a tight train of them, fading as they widen
    float ring(vec2 p){ if(uDrop.z<0.)return 0.; float r=length(p-uDrop.xy),f=r-uDrop.z*3.4; return sin(f*13.)*exp(-f*f*(f>0.?9.:1.1))*exp(-uDrop.z*1.5)*uDrop.w/(.6+r*.5); }
    float hgt(vec2 p,float far){ return wav(p*.55)*.020*uK*far+ring(p)*.050; }
    vec3 sea(vec3 rd,vec2 v){ // below it: light above, nothing beneath
      float up=rd.y,dep=max(uH-uC.y,.02); vec3 c=mix(vec3(.0008,.0032,.0080),vec3(.0030,.020,.032),smoothstep(-.75,.35,up)); c=mix(c,vec3(.006,.046,.062),smoothstep(.10,.95,up)); vec3 e=rd-uL*dot(rd,uL); vec2 m0=vec2(dot(e,uLa),dot(e,uLb)),m=m0; float r0=length(m0),front=step(0.,dot(rd,uL));
      if(up>.03){ float D=dep/up,fade=smoothstep(.05,.45,up); vec2 p=uC.xz+rd.xz*D; float w1=nn(p*2.1+vec2(uT*.5,uT*.3)),w2=nn(p*3.7-vec2(uT*.6,uT*.25)); float ca=pow(max(1.-abs(w1-w2)*2.1,0.),14.); c+=vec3(.012,.115,.130)*ca*exp(-D*.16)*fade*.50*smoothstep(3.2,.4,dep);
        // the moon through the skin of the water: pulled into slivers by the swell, and slowly put back together
        float sw=uSw; m.x+=(nn(vec2(m.y*11.+uT*.9,uT*1.6))-.5)*.085*sw+(nn(vec2(m.y*52.-uT*2.,3.+uT*2.6))-.5)*(.050+.32*smoothstep(.02,.19,abs(m.y)))*sw; m.y+=(nn(vec2(m.x*6.,uT*1.2+9.))-.5)*.020*sw; float l=length(m),an=atan(m0.y,m0.x); float gap=smoothstep(.30,.46,nn(vec2(m.y*46.+uT*2.1,m0.x*2.5+uT*.8))+.62*(1.-sw)+.42*smoothstep(.19,.05,l)); float disc=smoothstep(.196,.180,l)*gap; float sh=smoothstep(.36,.72,nn(m*8.+4.)*.6+nn(m*19.)*.4);
        float ray=pow(nn(vec2(an*6.+3.,uT*.30)),2.6)*.9+pow(nn(vec2(an*15.-2.,uT*.45+5.)),3.4)*1.1; ray*=smoothstep(3.14,2.8,abs(an)); c*=mix(1.,.10+1.15*exp(-r0*r0*2.6),fade);
        c+=((cMoon*.72+vec3(.02,.06,.07))*disc*(.62-.27*sh)+(cMoon*.25+vec3(.02,.17,.20))*exp(-r0*4.6)*.42+(cMoon*.16+vec3(.012,.115,.135))*ray*exp(-r0*2.3)*smoothstep(.12,.36,r0)*.62)*fade*uMo; }
      // the lilies came down with you
      for(int i=0;i<8;i++){ float fi=float(i),h1=hh(vec2(fi,3.)),h2=hh(vec2(fi,8.)),h3=hh(vec2(fi,5.)); vec2 q=(v-.5)*vec2(uAs,1.)-vec2((h1-.5)*1.9+.05*sin(uT*1.3+fi),mod(h2+uDeep*(.10+.10*h3)+uT*.05,1.5)-.75); float a=fi*1.7+uT*(.5+h3)*(h1>.5?1.:-1.),sz=.020+.034*h3*h3; q=mat2(cos(a),sin(a),-sin(a),cos(a))*q; q.y+=q.x*q.x*5.; float b=.10+.7*h3*h3; float d=length(q/vec2(sz,sz*(.18+.10*sin(uT*2.+fi)))); c=mix(c,vec3(.20,.009,.007)*(.35+.7*h1),smoothstep(1.+b,1.-b,d)*.9*uMo); }
      if(uKoi.z>0.){ vec4 k=texture2D(tk,v); c=c*(1.-k.a*uKoi.z)+k.rgb*uKoi.z; }
      // silver: small bubbles always, and a rush of big ones as you go through
      for(int i=0;i<3;i++){ float n=7.+float(i)*7.; vec2 g=v*vec2(uAs,1.)*n; g+=vec2(sin(uT*.5+float(i)*2.)*.4,uT*(.9-.2*float(i))+uDeep*(2.-float(i)*.5)); vec2 ic=floor(g),f=fract(g)-.5; float r=hh(ic+float(i)*9.); f+=(vec2(r,fract(r*17.))-.5)*.6; float l=length(f),s=.012+.035*fract(r*41.)*fract(r*41.); c+=vec3(.25,.52,.56)*step(.84,r)*(smoothstep(s,s*.3,l)*.35+smoothstep(s*.35,.0,abs(l-s*1.6))*.12)*(.25+.75*smoothstep(-.4,.8,up)); }
      if(uBub>.01)for(int i=0;i<3;i++){ float n=3.0+float(i)*3.4; vec2 g=v*vec2(uAs,1.)*n+vec2(float(i)*3.7+sin(uT*3.+v.y*9.)*.05,uT*(3.6-.7*float(i))); vec2 ic=floor(g),f=fract(g)-.5; float r=hh(ic+float(i)*5.+2.); f+=(vec2(fract(r*7.),fract(r*17.))-.5)*.5; float zz=fract(r*41.),s=.022+.20*zz*zz*zz*zz,l=length(f*vec2(1.,1.+.18*sin(uT*9.+r*40.)))/s; float on=step(1.-.42*uBub,r); c+=on*(vec3(.16,.40,.44)*smoothstep(.55,1.,l)*smoothstep(1.04,.97,l)*(.35+.65*smoothstep(-.6,.9,f.y/s))*.62+vec3(.75,.92,.92)*smoothstep(.22,.05,length(f/s-vec2(-.38,.42)))*.5+vec3(.02,.10,.12)*smoothstep(1.,.9,l)*.18)*smoothstep(0.,.3,uBub); }
      return c; }
    void main(){ vec2 q=v*2.-1.; vec3 ray=uF+uR*q.x+uU*q.y; vec4 s=texture2D(t,v); vec3 c=s.rgb,rd=normalize(ray); float d=s.a*60.; if(uH<-4.){ gl_FragColor=s; return; }
      vec3 pn=uC+ray*.085; float men=pn.y-uH+.010*sin(pn.x*31.+uT*7.)*sin(pn.z*27.)-.006; // the glass of the lens, half in and half out
      if(men<0.){ c=sea(rd,v); }
      else if(ray.y<-.0004){ float tw=(uH-uC.y)/ray.y; vec3 p=uC+ray*tw; float under=(s.a>.985?60.:d)-tw;
        if(under>0.){ float far=1./(1.+tw*.05),e=.02+tw*.004; float h0=hgt(p.xz,far); vec3 n=normalize(vec3((h0-hgt(p.xz+vec2(e,0.),far))/e,1.,(h0-hgt(p.xz+vec2(0.,e),far))/e)); vec3 rr=reflect(rd,n); rr.y=abs(rr.y)+.0005; rr=normalize(rr);
          vec3 hit=vec3(-1.); float st=.10; for(int i=0;i<38;i++){ vec3 w=where_(p+rr*st); if(w.z<.05||w.x<0.||w.x>1.||w.y>1.)break; float D=texture2D(t,w.xy).a*60.; if(D<w.z&&D>w.z-max(st*.30,.10)&&D<58.){ float lo=st/1.2,hi=st; for(int j=0;j<5;j++){ float m=(lo+hi)*.5; vec3 x=where_(p+rr*m); if(texture2D(t,x.xy).a*60.<x.z){ hi=m; hit=x; } else lo=m; } if(hit.x<0.)hit=w; break; } st*=1.2; }
          vec3 r3; if(hit.x>=0.)r3=texture2D(t,hit.xy).rgb; else { vec3 w=where_(uC+rr*400.); vec2 u=clamp(w.xy,vec2(.002),vec2(.998)); float off=max(abs(w.x-.5)-.5,max(w.y-1.,0.)); r3=mix(texture2D(t,u).rgb,texture2D(t,vec2(.04,.97)).rgb,smoothstep(0.,.25,off)); if(w.z<0.)r3=texture2D(t,vec2(.04,.97)).rgb; }
          float fr=mix(.30,1.,pow(1.-clamp(dot(-rd,n),0.,1.),2.4)); vec3 deep=mix(c,vec3(.006,.020,.028)+vec3(.05,.10,.11)*uDay,1.-exp(-under*1.9))*exp(-under*.5*vec3(1.6,.75,.6)); vec3 wc=deep*(1.-fr)*.8+r3*vec3(.86,.94,.98)*fr*.94; float sp=pow(max(dot(rr,uM),0.),420.)*2.; wc+=cMoon*sp*.35; wc+=cGlow*max(ring(p.xz),0.)*.12;
          float sho=smoothstep(.10,.0,under)*smoothstep(0.,.03,under); wc+=cGlow*sho*.28; c=mix(c,wc,smoothstep(0.,.05,under)); } }
      // the skin of the water across the lens
      float mm=exp(-abs(men)*260.); c+=(cGlow*.9+vec3(.10,.22,.24))*mm*step(-.2,men)*step(men,.2)*step(abs(uC.y-uH),.25); c=mix(c,vec3(.0016,.0040,.0080),uGone); gl_FragColor=vec4(c,men<0.?1.:s.a); }`),_=null,S=new Ct(4,4,{type:cn,samples:4}),T=new Lt(47,1,.05,40),R=new gn,L=new Oe,Y=new P,M=new P,A=new P,z=5,$=(U,C,q,j,w)=>Array.from({length:w},(E,H)=>{let ne=H/(w-1),ie=U+C*6.2832*ne,re=q+(j-q)*Math.pow(ne,.8);return[Math.cos(ie)*re,Math.sin(ie)*re,-z+.22*Math.sin(ie*1+1)]}),F=U=>{let C=new Gn(U.map(H=>new P(...H)),!1,"centripetal");C.arcLengthDivisions=600;let q=C.getLength(),j=U[U.length-G],w=new P,E=0;for(let H=q;H>0;H-=.02)if(C.getPointAt(H/q,w).distanceTo(le.set(...j))<.04){E=H;break}return{c:C,L:q,s0:E}},G=10;function X(){let U=Kc(0),C=Kc(1);R.add(C.mesh,U.mesh),_={A:U,B:C,a:F([[-3.6,-1.5,-3.9],[-2.3,-1.02,-2.9],[-1.1,-.42,-2.12],[.1,.02,-1.98],[1.15,.3,-2.6],[1.85,.2,-3.6],...$(-.05,.98,1.58,.98,10)]),b:F([[4.6,2.7,-8],[3,2.1,-7],[1,2.15,-6.1],[-.6,1.75,-5.5],[-1.45,.85,-5.1],...$(3.0916,.98,1.58,.98,10)])}}function te(U,C,q){let j=Mt(Ge.pass,Ge.gather+1.38,U),w=st(Ge.pass,Ge.pass+.22,U)*(1-st(Ge.gather+.92,Ge.gather+1.4,U));if(y.uKoi.value.z=w,w<=0)return;_||X(),(S.width!==C||S.height!==q)&&S.setSize(C,q),T.fov=n.fov,T.aspect=n.aspect,T.updateProjectionMatrix(),T.updateMatrixWorld();let E=Math.min(1,n.aspect/1.35),{A:H,B:ne,a:ie,b:re}=_,we=(J,me,Re,oe,ve,xe,Fe)=>{let Le=xt(oe,ve,st(.35,.8,Re))*E;J.c.getPointAt(Math.min(1,Math.max(0,me/J.L)),M),J.c.getTangentAt(Math.min(1,Math.max(0,me/J.L)),A);let Ue=st(.42,.66,Re);Y.set(0,1,-.12).lerp(le.set(-M.x,-M.y,0).normalize().multiplyScalar(-.45).add(fe),Ue),xe.swim(J.c,me,J.L,Le,Y,U*xt(.82,1.05,Re)+Fe),xe.U.uMoon.value.copy(_e.set(V.dot(Q),V.dot(ee),-V.dot(ae))).lerp(le.set(-.2,.62,.62).normalize(),.62).normalize(),xe.U.uA.value=1};n.updateMatrixWorld(),n.matrixWorld.extractBasis(Q,ee,ae),ae.negate();let ye=N(j),Ce=1.1+(ie.L-1.1)*ye,De=Ce<ie.s0?1.3+(re.s0-1.3)*Math.pow((Ce-1.1)/(ie.s0-1.1),.9):re.s0+(Ce-ie.s0)/(ie.L-ie.s0)*(re.L-re.s0);we(ie,Ce,ye,1.72,1.5,H,0),we(re,De,ye,1.45,1.42,ne,3);let Pe=e.getClearAlpha();e.getClearColor(L),e.setClearColor(0,0),e.setRenderTarget(S),e.clear(),e.render(R,T),e.setClearColor(L,Pe),y.tk.value=S.texture}let Q=new P,ee=new P,ae=new P,le=new P,fe=new P(0,.1,.9),_e=new P,V=x,N=U=>.42*U+.58*Math.pow(U,1.7),B=!1;function k(){if(B)return;B=!0;let U=Ji(777),C=a.from.array;for(let q=0;q<bs;q++){let j=U()*6.283,w=-7+17.5*Math.pow(U(),1.3),E=1.1+(12.6-w)*.42*(.15+Math.pow(U(),.55));C[q*3]=Math.cos(j)*E*1.35,C[q*3+1]=Math.sin(j)*E*.8,C[q*3+2]=w}a.from.needsUpdate=!0}let K=U=>{let q=Mt(Ge.flood,Ge.still,U);return U<Ge.flood?-5:xt(-.14,1.62,.3*q+.7*Math.pow(q,1.35)*(1.55-.55*q))},Z=new P;function de(U){let C=n.aspect<1,q=n.fov;Z.copy(n.position);let j=K(U),w=st(Ge.flood+.1,Ge.still-.1,U),E=.012*Math.sin(U*1.7);Ee.uZoom.value=st(0,.5,U);let H=Math.max(xt(Z.y,j+.62,w),j+.34),ne=xt(Z.z,5.75,w);if(f.copy(n.quaternion),U<Ge.turn)n.position.set(Z.x+E,H,ne),o.set(Z.x+.85*w,H+xt(1,.34,w),-20),g.lookAt(n.position,o,u.set(0,1,0)),p.setFromRotationMatrix(g),n.quaternion.slerp(p,w),n.fov=xt(q,C?54:47,w);else{let ie=Mt(Ge.turn,Ge.under,U),re=ie*ie*(3-2*ie),we=Math.max(0,U-Ge.turn-.22),ye=1.62+.62-1.05*re-1.5*Math.pow(we,1.25);n.position.set(Z.x+.02,ye,5.75-.5*re),o.set(Z.x+.85,n.position.y+xt(.34*1,0,re)*1,-20),g.lookAt(n.position,o,u.set(0,1,0)),p.setFromRotationMatrix(g),n.quaternion.copy(p),n.rotateZ(Math.PI*st(0,1,ie)),x.copy(Ee.uMoon.value),x.y+=1.25,x.normalize(),o.copy(n.position).add(x),g.lookAt(n.position,o,u.set(0,-1,0)),p.setFromRotationMatrix(g),m.set(1,0,0).applyQuaternion(p),d.set(0,1,0).applyQuaternion(p),n.quaternion.slerp(p,st(Ge.turn+.24,Ge.gather-.1,U)),n.fov=(C?54:47)+16*Math.sin(Math.PI*ie)*.8}n.updateProjectionMatrix()}function ce(U){s.visible=U<.5,Ee.uCalm.value=st(0,.5,U)}function b(U,C,q){let j=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(c,u,h),h.negate(),c.multiplyScalar(j*n.aspect),u.multiplyScalar(j),y.uC.value.copy(n.position),y.t.value=U.texture,y.uT.value=q,y.uAs.value=n.aspect,y.uPx.value.set(1/U.width,1/U.height),y.uH.value=K(q),y.uK.value=xt(1,.1,st(Ge.still-.7,Ge.drop-.05,q))+.5*st(Ge.turn,Ge.under,q),y.uDrop.value.set(n.position.x+(q<Ge.turn,.15),5.75-2.5,q<Ge.drop?-1:q-Ge.drop,1),y.uDeep.value=Math.max(0,K(q)-n.position.y),te(q,U.width,U.height),y.uSw.value=1-.8*st(Ge.gather+.1,Ge.gather+1.1,q),y.uBub.value=q<Ge.turn+.28?0:1-st(Ge.turn+.34,Ge.turn+.95,q),y.uMo.value=1-.9*st(Ge.gather+.75,Ge.gather+1.45,q),y.uGone.value=st(Ge.gather+1,Ge.gather+1.75,q),e.setRenderTarget(C),v.render(e)}function W(U,C,q){if(q<Ge.under-.12){B=!1;return}k();let j=oi((q-Ge.gather)/(Ge.arrive-.06-Ge.gather)),w=st(Ge.under+.1,Ge.gather+.1,q);r.arrive(e,U,C,{way:2,b:Math.max(1e-4,j),back:st(Ge.gather+1.05,Ge.gather+1.8,q),t:q,a:w*xt(.55,1,st(.25,.8,j)),glow:st(.55,.97,j),spin:-.9*Math.pow(1-j,2),near:2.4*Math.pow(1-j,2),tint:Fy})}return{X:Ge,solo:U=>U>=Ge.under+.1,camera:de,world:ce,paint:b,over:W,reset:()=>{Ee.uCalm.value=0,s.visible=!0,B=!1},tests:[.6,1.6,2.4,2.9,3.5,4.4,5.6]}}var Ci,Ss,Ny=.5;function Jc(n,e,t,i){let s=n.sampleRate,r=n.createGain(),a=n.createGain(),o=n.createConvolver();r.connect(e),a.gain.value=.34,r.connect(a),a.connect(o),o.connect(e);{let d=s*2.2|0,y=n.createBuffer(2,d,s);for(let v=0;v<2;v++){let _=y.getChannelData(v),S=0;for(let T=0;T<d;T++){let R=Math.exp(-T/s*2.9),L=Math.max(.12,.75*Math.exp(-T/s*2.2));S+=L*(Math.random()*2-1-S),_[T]=S*R}}o.buffer=y}let l=n.createBuffer(1,s*3|0,s);{let d=l.getChannelData(0);for(let y=0;y<d.length;y++)d[y]=Math.random()*2-1}let c=(d,y,v=0,_=r)=>{let S=n.createGain(),T=n.createStereoPanner();T.pan.value=v,S.gain.setValueAtTime(1e-4,d);for(let[R,L]of y)S.gain.exponentialRampToValueAtTime(Math.max(L,1e-4),d+R);return S.connect(T),T.connect(_),S},u=(d,y,v,_,S,T,{pan:R=0,type:L="bandpass",bend:Y=1}={})=>{let M=n.createBufferSource(),A=n.createBiquadFilter();M.buffer=l,M.loop=!0,A.type=L,A.Q.value=S,A.frequency.setValueAtTime(v,d),A.frequency.exponentialRampToValueAtTime(_,d+y*Y),M.connect(A),A.connect(c(d,T,R)),M.start(d,Math.random()*2),M.stop(d+y+.05)},h=(d,y,v,_,S,{pan:T=0,type:R="sine",bend:L=.6}={})=>{let Y=n.createOscillator();Y.type=R,Y.frequency.setValueAtTime(v,d),Y.frequency.exponentialRampToValueAtTime(_,d+y*L),Y.connect(c(d,S,T)),Y.start(d),Y.stop(d+y+.02)},f=(d,y,v,_=1)=>{y*=1.9,u(d-.035,.15,1400,7800,1.1,[[.03,y*.9],[.06,y*.5],[.14,1e-4]],{pan:v,bend:.5}),u(d,.2,5200,2400,3,[[.006,y*.45],[.19,1e-4]],{pan:-v});for(let[S,T,R]of[[2637,.09,.7],[3951,.06,.55],[5870,.045,.4],[7912,.03,.28]])h(d,R*_,S*(1+v*.02),S*(1+v*.02)*.996,[[.004,T*y],[R*_,1e-4]],{pan:v*.6})},p=(d,y,v=92,_=27,S=1.5)=>{y*=.82,h(d,S,v,_,[[.008,y],[.25,y*.7],[S,1e-4]],{bend:.35}),h(d,S*.7,v*1.5,_*1.5,[[.006,y*.35],[S*.6,1e-4]],{bend:.25}),u(d,.5,900,90,.5,[[.006,y*.5],[.45,1e-4]],{type:"lowpass",bend:.4})},g=(d,y)=>{u(d,.34,6400,3e3,.7,[[.004,y],[.09,y*.4],[.32,1e-4]]);for(let v=0;v<46;v++){let _=d+Math.pow(Math.random(),2.1)*.95,S=2300+Math.random()*6200,T=.05+Math.random()*.22;h(_,T,S,S*.995,[[.002,y*(.02+.07*Math.random())*(1-(_-d)*.7)],[T,1e-4]],{pan:Math.random()*1.6-.8})}},x=(d,y,v)=>{let _=y-d;u(d,_,260,5200,1.4,[[_*.55,v*.22],[_*.96,v*.95],[_,1e-4]]);for(let[S,T]of[[110,1],[164.8,.7],[220,.5]])h(d,_,S,S*4,[[_*.5,v*.035*T],[_*.96,v*.15*T],[_,1e-4]],{type:"triangle",bend:1});h(d,_,38,74,[[_*.9,v*.5],[_,1e-4]],{bend:1})},m=d=>{p(d,1.15,118,30,2.3),u(d,1.4,7e3,420,.5,[[.006,.75],[.2,.3],[1.3,1e-4]],{bend:.7});for(let[y,v,_]of[[220,.1,0],[329.6,.085,.02],[440,.07,.04],[554.4,.055,.07],[659.3,.05,.1],[987.8,.03,.14]])for(let S of[-1,1])h(d+_,2.6,y*(1+S*.0022),y*(1+S*.0022),[[.05,v],[.7,v*.55],[2.5,1e-4]],{pan:S*.5,type:y<400?"triangle":"sine"});for(let y=0;y<34;y++){let v=d+.06+Math.pow(Math.random(),1.4)*.95,_=[1318.5,1760,2217.5,2637,3520,4435][Math.random()*6|0];h(v,.3,_,_,[[.004,.022*(1.1-(v-d)*.8)],[.28,1e-4]],{pan:Math.random()*1.8-.9})}};if(t==="gate")We.cuts.forEach((d,y)=>{let v=y===We.cuts.length-1;f(i+d+.02,y===0?1:.5+y*.06,y%2?.55:-.55,y===0?1.5:.8),h(i+d+.02,.16,y?150:110,48,[[.004,y?.32:.75],[.15,1e-4]]),v&&h(i+We.ink,.12,1200,900,[[.002,.1],[.1,1e-4]],{type:"triangle"})}),p(i+We.fall,1.1,96,29,1.2),g(i+We.fall,.62),u(i+We.fall+.1,We.out-We.fall-.1,180,1500,.7,[[.5,.16],[1.2,.34],[We.out-We.fall-.12,.85],[We.out-We.fall-.1,1e-4]],{bend:1}),Fa.forEach((d,y)=>{if(d<We.fall+.1)return;let v=(Fa[y+1]||We.out)-d,_=Math.min(.34,Math.max(.07,v*1.5)),S=y%2?1:-1,T=.55+.75*y/Fa.length;u(i+d-_*.55,_*1.3,420+y*34,210+y*12,1.1,[[_*.5,T],[_*1.25,1e-4]],{pan:S*.5,bend:1}),h(i+d-.01,Math.max(.07,_*.7),84+y*2,44,[[.01,T*.55],[Math.max(.06,_*.65),1e-4]])}),x(i+We.draw,i+We.form+.02,.85),m(i+We.burst);else if(t==="storm"){u(i,be.hush,180,620,.6,[[be.hush*.7,.55],[be.hush-.02,.8],[be.hush,1e-4]],{bend:1}),u(i,be.hush,6200,7400,.5,[[.2,.1],[be.hush-.02,.17],[be.hush,1e-4]]),h(i+.05,be.hush,46,34,[[.3,.5],[be.hush,1e-4]]);let d=be.strike-be.hush;for(let[v,_]of[[2093,.022],[3136,.018],[4699,.013]])h(i+be.hush+.1,d-.1,v,v*1.5,[[d*.6,_*.5],[d-.13,_*1.7],[d-.1,1e-4]],{bend:1});h(i+be.hush,d,58,61,[[d*.5,.05],[d-.02,.22],[d,1e-4]],{type:"sawtooth"});for(let v=0;v<46;v++){let _=Math.pow(Math.random(),.45),S=i+be.hush+.12+_*(d-.14);u(S,.012,5200+Math.random()*3600,3e3,1.5,[[.001,.04+.26*_*Math.random()],[.011,1e-4]],{pan:Math.random()*1.2-.6})}let y=i+be.strike;u(y,.1,9e3,3200,.4,[[.0015,1.5],[.03,.8],[.095,1e-4]]),[0,.05,.115,.2,.27].forEach((v,_)=>u(y+v,.16,5200-_*600,500,.5,[[.002,1.05-_*.14],[.03,.4],[.15,1e-4]],{pan:_%2?.5:-.4})),p(y,1.35,122,23,1.9),f(y+.01,.7,0,1.8);for(let v=0;v<9;v++)u(y+.16+v*.13+Math.random()*.05,.5,260-v*14,70,.7,[[.05,.62*Math.exp(-v*.22)*(.6+Math.random()*.7)],[.48,1e-4]],{type:"lowpass",pan:Math.random()*1.4-.7});u(i+be.climb,be.ride-be.climb+.1,240,2600,.7,[[.4,.2],[be.ride-be.climb-.05,.62],[be.ride-be.climb+.1,1e-4]],{bend:1}),x(i+be.climb+.2,i+be.core+.02,.72),h(i+be.ride,be.core-be.ride,60,240,[[.4,.06],[be.core-be.ride-.04,.2],[be.core-be.ride,1e-4]],{type:"sawtooth",bend:1}),m(i+be.core)}else if(t==="water"){let d=Ge.still-Ge.flood;u(i+Ge.flood,d+.1,200,460,.5,[[d*.4,.3],[d*.75,.4],[d,.1],[d+.08,1e-4]],{type:"lowpass",bend:1}),u(i+.3,d-.2,900,1500,1.2,[[d*.5,.05],[d-.25,1e-4]]);for(let L=0;L<26;L++){let Y=i+.4+Math.random()*(d-.6),M=240+Math.random()*420;h(Y,.09,M,M*1.7,[[.01,.045],[.085,1e-4]],{pan:Math.random()*1.2-.6})}let y=i+Ge.drop;h(y,.1,720,1680,[[.003,.55],[.09,1e-4]],{bend:.8}),h(y+.012,.5,1244.5,1240,[[.004,.12],[.48,1e-4]]),h(y+.16,.07,980,1900,[[.003,.2],[.065,1e-4]],{bend:.8,pan:.2});for(let[L,Y]of[[622.3,.07],[932.3,.05],[1864.7,.025]])h(y+.02,1.6,L,L,[[.03,Y],[1.5,1e-4]]);let v=i+Ge.turn+.36;u(i+Ge.turn,.38,200,900,.8,[[.3,.34],[.37,1e-4]],{bend:1}),u(v,1.1,1700,120,.6,[[.02,.95],[.22,.42],[1.05,1e-4]],{type:"lowpass",bend:.3}),h(v,1.3,78,34,[[.02,.85],[1.25,1e-4]]);let _=Ge.arrive-Ge.turn-.36;h(v,_,55,55,[[.5,.2],[_*.7,.26],[_,1e-4]]),u(v,_,170,240,.8,[[.4,.34],[_*.6,.22],[_,1e-4]],{type:"lowpass"});for(let L=0;L<46;L++){let Y=v+.05+Math.pow(Math.random(),1.4)*2.6,M=240+Math.random()*620,A=.04+Math.random()*.05;h(Y,A,M,M*1.8,[[.006,.1*(1-(Y-v)*.28)],[A,1e-4]],{pan:Math.random()*1.4-.7})}let S=i+Ge.pass+.55;u(S,1.3,150,330,.9,[[.55,.62],[1.25,1e-4]],{type:"lowpass",pan:-.4}),u(S+.45,1.1,260,170,1,[[.35,.45],[1.05,1e-4]],{type:"lowpass",pan:.5}),h(S+.1,1.4,92,61,[[.5,.26],[1.35,1e-4]]);let T=i+Ge.gather-.75,R=Ge.arrive-Ge.gather+1.85;for(let[L,Y,M]of[[110,.13,0],[164.8,.11,.25],[220,.1,.6],[277.2,.07,1],[329.6,.07,1.4],[493.9,.045,1.8],[659.3,.035,2.1]])for(let A of[-1,1])h(T+M,R-M,L*(1+A*.0025),L*(1+A*.0025),[[.7,Y*.5],[(R-M)*.62,Y],[R-M,1e-4]],{pan:A*.55,type:L<300?"triangle":"sine"});for(let L=0;L<46;L++){let Y=Math.pow(Math.random(),.6),M=T+.4+Y*2.1,A=[1318.5,1760,2217.5,2637,3520][Math.random()*5|0];h(M,.34,A,A,[[.01,.008+.018*Y],[.32,1e-4]],{pan:Math.random()*1.8-.9})}h(i+Ge.gather+1.6,1.4,88,55,[[.05,.42],[1.3,1e-4]])}else{u(i,ge.still+.06,260,1900,.8,[[ge.still-.04,.42],[ge.still+.05,1e-4]],{bend:1}),h(i+ge.still,.5,64,36,[[.006,.6],[.45,1e-4]]),u(i+ge.still,1.24,130,520,.8,[[.7,.34],[ge.blade-ge.still-.06,.6],[ge.blade-ge.still-.02,1e-4]],{bend:1}),h(i+ge.still,ge.blade-ge.still,33,58,[[.9,.42],[ge.blade-ge.still-.02,1e-4]],{bend:1}),u(i+ge.close+.03,.26,2200,6400,6,[[.03,.16],[.22,.22],[.26,1e-4]],{bend:1});for(let[d,y]of[[2140,.05],[3420,.035],[5230,.02]])h(i+ge.close+.05,.5,d,d*1.01,[[.02,y],[.36,1e-4]]);f(i+ge.blade+.02,1.25,.2,1.9),h(i+ge.blade,.3,130,44,[[.004,.7],[.28,1e-4]]),p(i+ge.wide,1.2,104,25,1.7),u(i+ge.wide,.72,2600,240,.5,[[.01,.8],[.25,.42],[.7,1e-4]],{bend:.8}),u(i+ge.wide+.1,1.1,480,1500,.6,[[.3,.3],[.8,.16],[1.05,1e-4]]);for(let d=0;d<40;d++){let y=i+ge.wide+.1+Math.random()*1.1;u(y,.03,2600+Math.random()*3e3,1600,2,[[.002,.05+.14*Math.random()],[.028,1e-4]],{pan:Math.random()*1.6-.8})}x(i+ge.rise,i+ge.form+.02,.85),m(i+ge.burst)}}function Pd(n){try{Ci=Ci||new(window.AudioContext||window.webkitAudioContext),Ci.resume()}catch{return}jc();let e=Ci.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.003,e.release.value=.18,Ss=Ci.createGain(),Ss.gain.value=Ny,e.connect(Ss),Ss.connect(Ci.destination),Jc(Ci,e,n,Ci.currentTime+.02)}function jc(n){if(Ss){let e=Ss;Ss=null,e.gain.setTargetAtTime(0,Ci.currentTime,n?.06:.01),setTimeout(()=>e.disconnect(),500)}}var zy=`
.leaving .ui,.leaving #song,.leaving #star,.expanding #tone{opacity:0!important;transition:opacity .16s!important}
#gate{position:fixed;inset:0;width:100%;height:100%;z-index:50;display:none;background:#05080d}#gate.on{display:block}`,Qc=["gate","expand","storm","water"],Ld="ronin.ways";function Id({send:n,snap:e,still:t,expand:i,warm:s}){let r=document.createElement("style");r.textContent=zy,document.head.append(r);let a=bd(i),o="/",l=o,c=!1,u=!1,h="",f="",p="",g=[];try{g=JSON.parse(localStorage.getItem(Ld)||"[]").filter(S=>Qc.includes(S))}catch{}let x=()=>{try{localStorage.setItem(Ld,JSON.stringify(g))}catch{}};function m(){if(!g.length){g=[...Qc];for(let S=g.length-1;S>0;S--){let T=Math.random()*(S+1)|0;[g[S],g[T]]=[g[T],g[S]]}g[0]===p&&g.push(g.shift())}return g[0]}let d=()=>{u||(u=!0,n({type:"asfaOpen",path:l}))};function y(S){t||c||(h=Qc.includes(S)?S:h||m(),f!==h&&(f||a.prepare(),f=h,h!=="gate"&&(i.pick(h),s())))}function v(S=o,T){if(c)return;l=S,l===o?y(T):f||y(),c=!0,u=!1;let R=t||l!==o?"gate":h,L=R==="gate"&&!t?e():null;document.body.classList.add("leaving"),document.body.classList.toggle("expanding",R!=="gate"),n({type:"asfaLoad",path:l===o&&!t?"/?in=expand":l}),l===o&&(p=R,g[0]===R?g.shift():g=g.filter(Y=>Y!==R),x(),h=""),t?d():(Pd(R),R==="gate"?a.play(L,d,l===o):i.pick(R).play(d))}addEventListener("pointerdown",()=>{c&&!u&&(jc(!0),d())},!0);function _(){c=!1,a.clear(),i.clear(),document.body.classList.remove("leaving","expanding"),setTimeout(()=>y(),1200)}return{enter:v,back:_,sound:Jc,warm:y,gate:a,film:i,T:We,get way(){return p},get next(){return h}}}var Oy=`
#morn{margin-top:1.15em;max-width:min(30vw,440px);text-shadow:0 1px 10px rgba(5,10,14,.95),0 0 3px rgba(5,10,14,.6)}#morn[hidden]{display:none}
#morn h2{font:400 clamp(19px,1.45vw,25px)/1.2 Yuji,serif;margin:0 0 .3em}#morn ul{list-style:none;margin:0;padding:0}
#morn button{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:.28em 0 .28em .85em;position:relative;font-size:clamp(14.5px,1.08vw,18.5px);line-height:1.35}
#morn button::before{content:'';position:absolute;left:0;top:.45em;bottom:.45em;width:3px;background:#f3eee2;opacity:.55;clip-path:polygon(30% 0,100% 6%,70% 100%,0 92%)}#morn .hot::before{background:#e5383b;opacity:1}
#morn span{display:block;opacity:.82;font-size:.92em}#morn button:hover::before,#morn button:focus-visible::before{background:#e5383b;opacity:1}#morn button:hover b{color:#fff}#morn b{font-weight:500}
#morn button:focus-visible{outline:2px solid #f3eee2;outline-offset:2px}
#morn.in li{animation:morn .7s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--n)*.13s + .3s)}@keyframes morn{from{opacity:0;transform:translateX(-18px)}}
@media (max-aspect-ratio:1/1){#home header{position:relative}#morn{position:absolute;top:36vh;margin:0;width:62vw;max-width:none}.mornon #menu{margin-top:19vh}}
@media (min-aspect-ratio:2/1){#home header{position:relative}#morn{position:absolute;left:18.4vw;top:.25em;margin:0;width:16.4vw;max-width:none}#morn h2{font-size:clamp(22px,1.25vw,34px)}}
@media (min-aspect-ratio:1/1) and (max-aspect-ratio:2/1){.mornon #today3 span{-webkit-line-clamp:1}#morn{margin-top:.5em}#morn h2{position:absolute;clip-path:inset(50%)}#morn button{padding:.08em 0 .08em .85em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#morn button::before{top:.25em;bottom:.25em}#morn span{display:inline;margin-left:.5em}}`,Dd=[5,12];function Ud({open:n}){let e=document.createElement("style");e.textContent=Oy,document.head.append(e);let t=document.getElementById("morn"),i=t.querySelector("ul"),s=null,r="",a=!1;function o(){let l=new Date().getHours(),c=new Date,u=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`,h=!!s?.lines?.length&&(a||s.date===u&&l>=Dd[0]&&l<Dd[1]),f=!t.hidden;if(t.hidden=!h,document.body.classList.toggle("mornon",h),!h)return;let p=JSON.stringify(s.lines);p!==r&&(r=p,i.innerHTML="",s.lines.slice(0,3).forEach((g,x)=>{let m=document.createElement("li"),d=document.createElement("button"),y=document.createElement("b");if(m.style.setProperty("--n",x),y.textContent=g.t,d.append(y),g.d){let v=document.createElement("span");v.textContent=g.d,d.append(v)}g.hot&&(d.className="hot"),d.onclick=()=>n(/^\/(?!\/)/.test(g.page||"")?g.page:"/"),m.append(d),i.append(m)})),f||(t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}return setInterval(o,3e4),{receive(l){s=l,o()},preview(){a=!0,o()},get on(){return!t.hidden}}}function Fd(n){let e=wd(n),{birth:t,mind:i}=e,s=Ed(),r={...n,birth:t,mind:i,bolts:s,expand:e},a={expand:e,storm:Xc(Sd(r)),water:Xc(Cd(r))},o=e;return{films:a,mind:i,names:Object.keys(a),pick(l){return o=a[l]||e,this},get film(){return o},get name(){return Object.keys(a).find(l=>a[l]===o)},get X(){return o.X},camera(){o.camera()},tick(l){o.tick(l)},render(l,c){o.render(l,c)},top(l,c){o.top(l,c)},impact:()=>o.impact(),play(l){o.play(l)},seek(l){o.seek(l)},clear(){o.clear()},prepare(l,c){o.prepare(l,c)},pace:()=>o.pace(),free(){o.free()},get t(){return o.t},get active(){return o.active},get solo(){return!!o.solo},get rest(){return o.rest}}}var Ze=n=>document.querySelector(n),mt=(n,e,t)=>Math.min(t,Math.max(e,n)),By=n=>1-Math.pow(1-n,4),hi=n=>{try{window.webkit.messageHandlers.ronin.postMessage(n)}catch{window.__sent=(window.__sent||[]).concat(n)}};window.addEventListener("error",n=>hi({type:"log",msg:"error: "+n.message}));window.addEventListener("unhandledrejection",n=>hi({type:"log",msg:"reject: "+n.reason}));var ts=matchMedia("(prefers-reduced-motion: reduce)").matches,It=new ps({canvas:Ze("#scene"),antialias:!1,powerPreference:"high-performance"});It.toneMapping=ei;It.outputColorSpace=Hn;var Ui=new gn,lt=new Lt(45,1.6,.05,700);Ee.uNoise.value=Bf();var tp=new pt,lo=Ca(),mn=qf(),lu=Wf(),so=rd(),Kn=od(),ka=sd();tp.add(lo,mn,lu);var et=Yf(Ui,lt,{p:new P(1.12,Pn(1.12,3.35)+1.5,3.35),q:new _t().setFromEuler(new ti(.06,-.5,.2,"ZYX"))},{ron:mn,tor:lo}),gu=et.me,es=Qf(Ui,lt,hi),np,Ha=Kf();Ui.add(Ha,ed(),Hc(52e3,30,5.1,-16,1.25,.42,.98,.0085,4,11),Hc(3e4,120,-13,-56,1.35,.7,1.5,.035,2,23),td(900,36,3.4,-22,1.15,31),np=nd(300,32,47),ad(),id(150),ld(),cd(),so,Kn,ka,tp);var Zn=new Ct(4,4,{type:cn,samples:4}),cu=new Ct(4,4,{type:cn,depthBuffer:!1}),fo=()=>new Ct(4,4,{type:cn,depthBuffer:!1}),Pi=fo(),uu=fo(),ro=fo(),hu=fo(),fu=fo(),ky="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",$a=(n,e)=>new wn(new $e({uniforms:e,vertexShader:ky,fragmentShader:n,depthTest:!1,depthWrite:!1})),eo=$a(`uniform sampler2D t; uniform vec2 px,uL; uniform float uAs; varying vec2 v; void main(){ vec3 c=vec3(0.); float sky=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*px; vec4 s=texture2D(t,v+o); float l=dot(s.rgb,vec3(.3,.6,.1)); c+=s.rgb*smoothstep(.62,1.5,l); sky+=step(.995,s.a)*min(l,2.5); }
  vec2 d=(v-uL)*vec2(uAs,1.); gl_FragColor=vec4(c*.25,sky*.25*exp(-dot(d,d)*11.)); }`,{t:{value:null},px:{value:new Me},uL:{value:new Me},uAs:{value:1.6}}),to=$a("uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec4 c=texture2D(t,v)*.20; c+=(texture2D(t,v+d*1.4)+texture2D(t,v-d*1.4))*.165; c+=(texture2D(t,v+d*3.3)+texture2D(t,v-d*3.3))*.125; c+=(texture2D(t,v+d*5.2)+texture2D(t,v-d*5.2))*.075; c+=(texture2D(t,v+d*7.1)+texture2D(t,v-d*7.1))*.035; gl_FragColor=c; }",{t:{value:null},d:{value:new Me}}),eu=$a(`uniform sampler2D t; uniform vec2 uL; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} void main(){ vec2 d=(uL-v)/26.; vec2 p=v+d*h(v*700.); float a=0.,w=1.; for(int i=0;i<26;i++){ a+=texture2D(t,p).a*w; w*=.955; p+=d; } gl_FragColor=vec4(a/14.); }`,{t:{value:null},uL:{value:new Me}}),Va={on:!0};var Hy=`uniform sampler2D tDiffuse,tB1,tB2,tSh; uniform vec3 uSh; uniform vec2 uDof; uniform float uT,uFade,uExp,uWet,uHz,uAs; uniform vec3 uTint; uniform vec2 uRon; uniform float uImp; uniform vec4 uCutL,uCutS,uCutC; uniform vec2 uRes; uniform sampler2D tVid,tK,tPl; uniform float uVid,uVa; varying vec2 v;
  vec3 h3(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
  // water on the glass: beads that swell and dry, and runners that slip down leaving a trail
  vec3 glass(vec2 uv){ vec2 o=vec2(0.);float s=0.; for(int k=0;k<2;k++){ float N=k==0?15.:27.; vec2 g=uv*vec2(uAs,1.)*N,i=floor(g); vec3 r=h3(i+float(k)*71.); if(r.z>.46*uWet)continue; vec2 cc=((i+.5)/(vec2(uAs,1.)*N)-uRon)*vec2(uAs,1.); if(length(cc*vec2(1.1,.8))<.085)continue; float t=fract(uT*(.05+.07*r.x)+r.y); float R=(.07+.15*r.y)*smoothstep(0.,.12,t)*smoothstep(1.,.6,t); vec2 q=fract(g)-.5-(r.xy-.5)*.5; q.y*=.86; float l=length(q); if(l<R){ float z=l/R; o+=q/R*z*z*.030; s+=(1.-z)*(1.-z)*.045*step(0.,q.y+R*.2)+smoothstep(.7,1.,z)*smoothstep(1.,.92,z)*.022*(q.y>0.?-.8:1.); } }
    vec2 g=uv*vec2(uAs*13.,1.); float c=floor(g.x); vec3 r=h3(vec2(c,9.)); if(r.x<.62*uWet&&abs((c+.5)/(uAs*13.)-uRon.x)>.055){ float y=1.15-fract(uT*(.035+.06*r.y)+r.z)*1.35; y+=.02*sin(uT*1.7+r.z*40.); float x=fract(g.x)-.5-(r.y-.5)*.5-.10*sin(uv.y*23.+r.z*30.); vec2 q=vec2(x/(uAs*13.)*uAs,uv.y-y); float l=length(q*vec2(1.,.72)); float R=.0105; if(l<R){ float z=l/R; o+=q/R*z*z*.034; s+=(1.-z)*.16; } else if(q.y>0.&&q.y<.22&&abs(q.x)<.0034){ float f=1.-q.y/.22; o.x+=q.x*2.2*f; s+=.035*f; } }
    return vec3(o,s); } float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){ vec2 p=v; float sp=0.; vec2 px=vec2(v.x,1.-v.y)*uRes,cd=uCutL.zw,cn=vec2(-cd.y,cd.x); float sd=0.,su=0.;
  // the rift is an arc of a huge circle: sd is the distance across it, su the distance along it
  if(uCutS.x+uCutS.y+uCutC.x>0.){ vec2 cc=uCutL.xy+cn*uCutC.w,q=px-cc; sd=uCutC.w-length(q); su=uCutC.w*atan(dot(q,cd),dot(q,-cn)); }
  float Lz=length(uRes)*(.62-.62*uCutC.z),un=clamp(abs(su)/max(Lz,1.),0.,1.);
  float zipG=uCutS.y*1.7*pow(max(1.-un*un,0.),.75)*(.55+.9*vn(vec2(su*.004+3.,uT*.15)));
  if(uCutS.y>0.){ float side=sign(sd); vec2 o=(cn*side+cd*side*.45)*zipG; p+=vec2(-o.x,o.y)/uRes;
    // space warps near the edges of the tear
    float e=exp(-pow(max(abs(sd)-zipG,0.)/26.,2.)); p+=vec2(cn.x,-cn.y)*side*e*(4.+3.*sin(su*.05+uT*6.))/uRes; } if(uWet>.02){ vec3 w=glass(v); p-=w.xy; sp=w.z; }
  if(uHz>.01){ float b=smoothstep(.36,.44,v.y)*smoothstep(.60,.50,v.y); p.x+=uHz*b*.0007*sin(v.y*210.+uT*5.)*sin(v.x*37.+uT*2.1); p.y+=uHz*b*.0007*sin(v.x*120.-uT*4.); }
  p=clamp(p,.001,.999); vec4 s0=texture2D(tDiffuse,p); vec3 c=s0.rgb;
  // things closer than arm's length fall out of focus, and spill softly over what's behind them
  if(v.y<.5&&uDof.y>0.){ float wt=1.; vec3 acc=c; for(int i=0;i<12;i++){ float fi=float(i)+.5,r=sqrt(fi/12.),a=fi*2.39996+h(v*311.)*6.28; vec4 s=texture2D(tDiffuse,p+vec2(cos(a),sin(a))*r*uDof); float w=smoothstep(.040,.019,s.a)*1.6; acc+=s.rgb*w; wt+=w; } c=acc/wt; }
  c+=texture2D(tB1,p).rgb*.30+texture2D(tB2,p).rgb*.34; c+=uSh*texture2D(tSh,p).r; c*=uTint; c+=sp*(.25+c); vec2 q=v-.5; c*=1.-.75*pow(length(q*vec2(1.,.9))*1.25,2.6); c*=uExp;
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.14); c+=mix(vec3(-.006,.004,.012),vec3(.012,.004,-.01),l);
  // darkness gathering: the light dims and black tendrils spiral in towards the ronin
  if(uCutC.x>0.){ vec2 r=(v-uRon)*vec2(uAs,1.); float rr=length(r),an=atan(r.y,r.x); float tw=vn(vec2(an*2.+rr*14.-uT*2.,rr*10.+uT*3.)); float k=uCutC.x;
    c*=1.-.5*k*smoothstep(.1,.8,rr); float ln=1.-smoothstep(.0,.035,abs(tw-.5)); c=mix(c,vec3(.01,.0,.015),k*ln*smoothstep(.3,.04,rr)*smoothstep(.01,.04,rr)*.9); }
  if(uCutS.x+uCutS.y>0.){ float ad=abs(sd),Lh=length(uRes)*.62,sgn=sd>0.?1.:-1.;
    float jag=(vn(vec2(su*.045,sgn*7.))-.5)*.5+(vn(vec2(su*.21,sgn*3.+11.))-.5)*.22+(h(vec2(floor(su/5.),sgn))-.5)*.08; float gap=zipG>0.?max(zipG*(1.+jag),0.):0.;
    // the void inside the rift: black, with faint violet motes drifting deep inside
    if(ad<gap){ float dpt=ad/max(gap,1.),f1=vn(vec2(su*.012-uT*.6,sd*.05)),f2=vn(vec2(su*.03+uT*.9,sd*.12-uT*.5)),sw=f1*.65+f2*.35;
      vec3 vc=mix(vec3(.004,0.,.012),vec3(.09,.02,.17),pow(sw,2.2))*(1.-.5*(1.-dpt));
      float st=step(.992,h(floor(vec2(su-uT*40.,sd)/1.6)))+.6*step(.996,h(floor(vec2(su-uT*12.,sd+50.)/1.2)));
      vc+=vec3(.75,.65,1.)*st*(.4+.6*dpt); vc+=vec3(.55,.25,1.)*pow(dpt,6.)*.55; c=vc; }
    else if(gap>0.){ float ed=ad-gap; if(ed<10.){ c.r=mix(c.r,c.r*1.2,.5); c.b=mix(c.b,c.b*1.35+.05,.7); c*=.8+.02*ed; }
      float fl=abs(vn(vec2(su*.06,ed*.09-uT*5.+sgn*9.))-.5),fil=(1.-smoothstep(.0,.03,fl))*exp(-ed/18.)*step(.35,vn(vec2(su*.01+uT*.7,sgn)));
      c=mix(c,vec3(.85,.75,1.),fil*.8*min(uCutS.y/10.,1.)); }
    // flakes of darkness drifting out of the rift
    float cell=floor(su/9.),r1=h(vec2(cell,3.1)),r2=h(vec2(cell,7.7)),r3=h(vec2(cell,1.3)); float life=uCutS.z; float off=gap+r1*r1*38.*life+r3*60.*life*life; vec2 dc=vec2(su-(cell+.5)*9.-r2*20.*life,ad-off);
    float sz=(1.3+3.2*r2)*(1.-life*.6); if(r2>.3&&abs(dc.x)+abs(dc.y)*1.4<sz&&life>0.)c=mix(c,vec3(.02,.01,.03),.92);
    // the black crescent tearing across, white-edged, and the burning line it leaves behind
    float front=mix(-Lh,Lh,uCutS.w),du=su-front+Lh*.18; float thick=50.*max(0.,1.-pow(du/(Lh*.22),2.))*step(.001,uCutS.w)*step(uCutS.w,.999);
    float cs=sd-thick*.35; if(abs(cs)<thick*.5){ c=mix(vec3(.01,.0,.02),vec3(1.),smoothstep(thick*.36,thick*.5,abs(cs))); }
    float drawn=step(su,front),g=uCutS.x*drawn; float ed=abs(ad-gap),flk=.75+.25*sin(uT*37.+su*.13); c=mix(c,vec3(1.,.98,1.),clamp(g*exp(-ed*ed/(gap>0.?2.2:1.6))*(gap>0.?flk:1.),0.,1.)); if(ad>=gap)c+=vec3(.7,.6,1.)*g*.22*exp(-ed/30.); }
  // the fight film: everywhere but the clock's digits, which stay live from the real sky
  if(uVid>0.){ float s=uAs/uVa; vec2 q=s>1.?vec2(v.x,.5+(v.y-.5)/s):vec2(.5+(v.x-.5)*s,v.y); vec3 fc=texture2D(tVid,q).rgb,pc=texture2D(tPl,q).rgb,dd=fc-pc; float k=texture2D(tK,v).r,yd=1.-v.y,band=smoothstep(.15,.27,yd)*(1.-smoothstep(.55,.67,yd))*smoothstep(.0,.06,v.x)*(1.-smoothstep(.94,1.,v.x)); float ch=smoothstep(.04,.13,max(max(abs(dd.r),abs(dd.g)),abs(dd.b)));
    // nobody ever stands on the right, so anything dark there is only the clip's own grass
    ch*=1.-smoothstep(.70,.76,v.x)*smoothstep(-.01,-.04,dot(dd,vec3(.3,.55,.15)));
    // low in the grass a real figure is properly dark; anything paler is just the clip's plumes swaying
    ch*=1.-smoothstep(-.01,-.04,dot(dd,vec3(.3,.55,.15)))*smoothstep(.525,.55,yd)*smoothstep(.34,.44,dot(fc,vec3(.3,.55,.15)));
    // only what changed is laid onto the live scene, so its own sky, fog and grass carry on underneath.
    // figures darken what's behind them by the same share as in the clip, so they sit in the live light; sparks and flashes add light
    vec2 e=vec2(1./784.,1./512.); vec3 av=(texture2D(tVid,q+vec2(e.x,0.)).rgb+texture2D(tVid,q-vec2(e.x,0.)).rgb+texture2D(tVid,q+vec2(0.,e.y)).rgb+texture2D(tVid,q-vec2(0.,e.y)).rgb)*.25;
    vec3 fs=clamp(fc+(fc-av)*.9,0.,1.),up=max(fs-pc,0.),dn=clamp(fs/max(pc,vec3(.04)),0.,1.); vec3 fo=clamp(c*dn+up*1.05,0.,1.);
    c=mix(c,fo,uVid*band*ch*(1.-smoothstep(.12,.55,k))); }
  // the impact frame: one stark black-and-white drawing, then one in blood red
  if(uImp>.5){ float l=dot(c,vec3(.3,.6,.1)); float m=smoothstep(.34,.42,l); c=uImp>4.5?mix(vec3(.93,.91,.86),vec3(.012,.014,.02),abs(step(5.5,uImp)-smoothstep(.10,.15,l+.05*(vn(v*vec2(uAs,1.)*90.)-.5)))):uImp>2.5?mix(vec3(.02,.022,.03),vec3(.93,.90,.83),smoothstep(-.05,.05,l-.60-.15*(uImp-3.)+.10*(vn(v*vec2(uAs,1.)*70.)-.5))):uImp<1.5?(1.-c)*vec3(.9,.95,1.08):mix(vec3(.03,0.,.0),vec3(.86,.06,.05),m); }
  c+=(h(v*900.+fract(uT))-.5)*.022; gl_FragColor=vec4(c*uFade,1.); }`,Ii=$a(Hy,{tDiffuse:{value:null},tB1:{value:null},tB2:{value:null},tSh:{value:null},uSh:{value:new P},uDof:{value:new Me},uT:{value:0},uFade:{value:1},uExp:{value:1.55},uWet:{value:0},uHz:{value:0},uTint:{value:new P(1,1,1)},uAs:{value:1.6},uRon:{value:new Me(-9,-9)},uImp:{value:0},uCutL:{value:new Je},uCutS:{value:new Je},uCutC:{value:new Je},tVid:{value:null},tK:{value:null},tPl:{value:null},uVid:{value:0},uVa:{value:1.54},uRes:{value:new Me(1,1)}}),br=1.3,Kt=0,Wt=0;function oo(){if(Kt=innerWidth,Wt=innerHeight,!Kt||!Wt)return;let n=Math.min(devicePixelRatio||1,br);It.setPixelRatio(n),It.setSize(Kt,Wt,!1);let e=Math.round(Kt*n),t=Math.round(Wt*n);Zn.setSize(e,t),cu.setSize(e,t);for(let i of[Pi,uu,fu])i.setSize(e>>2,t>>2);for(let i of[ro,hu])i.setSize(e>>3,t>>3);lt.aspect=Kt/Wt,lt.fov=ip=Kt/Wt<1.5?49:45,lt.updateProjectionMatrix()}addEventListener("resize",()=>{oo(),Ja()});var dn=Fd({scene:Ui,cam:lt,renderer:It,ron:mn,kat:gu,lil:np,tor:lo,stars:es.group}),Ka=!1,ip=45,ui={apps:[],menu:[],games:[],insets:{}},Nt=[],Di=null,vn="home",pn=0;var Ln=0,xu=0,yu=0,Oa=0,Ba=0,Ts=1,ci=20,wr=!1,sp=30,du=0,co=-1,Nd=new P(0,1.42,6),rp=n=>ui.apps.find(e=>e.id===n),_u={rain:0,snow:0,cloud:0,temp:12,thunder:!1},pu={lat:51.51,lon:-.13},$n=null;function op(n,e,t){let i=Math.PI/180,s=n/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*i,o=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*i,l=(23.439-4e-7*s)*i,c=Math.asin(Math.sin(l)*Math.sin(o)),u=Math.atan2(Math.cos(l)*Math.sin(o),Math.cos(o))/i,h=((280.46061837+360.98564736629*s+t-u)%360+540)%360-180;return{h:Math.asin(Math.sin(e*i)*Math.sin(c)+Math.cos(e*i)*Math.cos(c)*Math.cos(h*i))/i,rising:h<0}}var Dn=n=>new Oe(n),zd={night:{moon:16771528,glow:9413542,mist:4939880,zen:726300,ink:857369,amb:[1,1,1],exp:1.55,clk:8327705},dusk:{moon:16759180,glow:11108492,mist:5068404,zen:1186360,ink:1053471,amb:[1.05,.98,1.12],exp:1.5,clk:3803670},sunset:{moon:16725776,glow:15764050,mist:8410730,zen:2763864,ink:1839642,amb:[1.5,1,.84],exp:1.22,clk:3998984},dawn:{moon:16741444,glow:15902864,mist:8159894,zen:2837108,ink:1579039,amb:[1.4,1.12,1.02],exp:1.22,clk:4852240},gold:{moon:16760937,glow:15646860,mist:9407628,zen:3498122,ink:2104346,amb:[1.9,1.55,1.12],exp:1.15,clk:7147528},day:{moon:16770992,glow:11848914,mist:7773356,zen:1923718,ink:1845803,amb:[2.1,2.05,1.75],exp:1.02,clk:9049618}},ct={moon:Dn(16771528),glow:Dn(9413542),mist:Dn(4939880),zen:Dn(726300),ink:Dn(857369),amb:new Oe(1,1,1),clk:Dn(8327705),exp:1.55,sun:0,day:0,warm:0,y:.262,tint:new P(1,1,1),frost:0,heat:0,wet:0},Od=[[0,.4,9313554,12076570,0,13220004,14207928,[1,1,1]],[0,.3,9313554,12076570,0,14857917,15847378,[1,1,.98]],[1,.55,15909836,16770278,.55,15243947,16503768,[.94,1.08,.9]],[1,1,15774656,16769252,1,15110052,16569562,[.8,1.16,.72]],[0,.22,5208620,8824900,1,3099174,6257728,[.72,1.22,.6]],[0,.2,5208620,8824900,1,2506783,5139510,[.7,1.2,.58]],[0,.2,5208620,8824900,1,2374686,4875827,[.78,1.16,.6]],[0,.24,5929516,10135620,1,2901024,6254132,[.92,1.1,.66]],[0,.55,10703386,13208106,1,6244896,9071148,[1.08,1.02,.74]],[0,1,9378320,13652506,1,6167056,10239768,[1.16,.98,.74]],[0,1,9376272,12859924,.8,5772302,9384472,[1.1,.97,.82]],[0,.55,9313554,12076570,0,9180944,12076570,[1,1,1]]];function ap(n){let e=n/864e5+24405875e-1-2451545,t=Math.PI/180,i=(357.528+.9856003*e)*t,s=280.46+.9856474*e+1.915*Math.sin(i)+.02*Math.sin(2*i),r=(134.963+13.064993*e)*t,a=(297.85+12.190749*e)*t,l=((218.316+13.176396*e+6.289*Math.sin(r)+1.274*Math.sin(2*a-r)+.658*Math.sin(2*a)-.186*Math.sin(i)+.214*Math.sin(2*r)-s)%360+360)%360;return{angle:l,lit:(1-Math.cos(l*t))/2}}var lp=!1,Ga=6,ai=-1,ao=1,Cs=null;function Vy(){let n=new Date,e=$n?.month!=null?$n.month+.5:n.getMonth()+(n.getDate()-1)/31,t=Math.floor(e+12-.5)%12,i=(t+1)%12,s=(e+12-.5)%1,r=Od[t],a=Od[i],o=h=>r[h]+(a[h]-r[h])*s,l=(h,f)=>h.copy(Dn(r[f])).lerp(Dn(a[f]),s),c=s<.5?r[0]:a[0],u=s<.5?r:a;return vr.uPet.value=c,vr.uMuch.value=o(1),vr.cA.value.copy(Dn(u[2])),vr.cB.value.copy(Dn(u[3])),Jr.uLeaf.value=o(4),l(Jr.cL1.value,5),l(Jr.cL2.value,6),Ee.uGreen.value.set(...[0,1,2].map(h=>r[7][h]+(a[7][h]-r[7][h])*s)),e}function Gy(n){let e=li?.wx||_u,t=1-ct.day,i=1-mt(e.rain*3+e.snow*3,0,1),s=Vy(),r=mt((e.temp-11)/5,0,1)*mt((s-4.4)/.8,0,1)*mt((8.4-s)/.8,0,1);so.material.uniforms.uAmt.value+=(r*i*(1-ct.sun)-so.material.uniforms.uAmt.value)*(1-Math.exp(-n*.6)),so.visible=so.material.uniforms.uAmt.value>.01;let a=Kn.material.uniforms;if(ai<0)Ga-=n,Ga<0&&(ct.sun>.5&&i>.7&&!et.active&&(ai=0,ao=Math.random()<.7?1:-1,a.uDir.value=ao,Kn.userData={y:8.5+Math.random()*5,z:-34-Math.random()*16,v:4.6+Math.random()*1.4}),Ga=(li?.low?16:45)+Math.random()*(li?.low?20:60));else{ai+=n;let u=Kn.userData,h=-44+ai*u.v;a.uAt.value.set(Ln+h*ao,u.y+h*.035+Math.sin(ai*.5)*.35,u.z),a.uSz.value=1.05,Kn.visible=!0,h>46&&(ai=-1,Kn.visible=!1)}let o=new P(mn.position.x,mn.position.y+2.1,mn.position.z);lt.updateMatrixWorld(),o.project(lt),Cs=[(o.x+1)/2*Kt,(1-o.y)/2*Wt],Ii.material.uniforms.uRon.value.set((o.x+1)/2,(o.y+1)/2+.012);let l=(xu+1)/2*Kt-Cs[0],c=(yu+1)/2*Wt-Cs[1];mn.userData.update(n,{away:!et.active&&($n?.away??lp),wet:e.rain>.05||e.snow>.05,near:et.active||mu>0&&ci-mu<4&&!document.body.classList.contains("open"),lx:et.active?0:mt(l/Kt*1.5,-.75,.75),ly:et.active?0:mt(c/Wt*.5,-.22,.16),lamp:mt(1-ct.day*1.6,0,1)*(1-ct.warm*.35)})}var mu=-99,Bd=!1,xn={x:0,z:0,s:0,ok:!1},no=new P;function Wy(n,e){if(vn!=="home"||document.body.classList.contains("open"))return;if(no.set(n/Kt*2-1,1-e/Wt*2,.5).unproject(lt).sub(lt.position).normalize(),no.y>-.03){xn.ok=!1;return}let t=.3,i=0,s=0;for(let r=0;r<3;r++){let a=(t-lt.position.y)/no.y;i=lt.position.x+no.x*a,s=lt.position.z+no.z*a,t=Pn(i,s)+.35}if(lt.position.z-s>22){xn.ok=!1;return}xn.ok&&(xn.s=Math.min(1,xn.s+Math.hypot(i-xn.x,s-xn.z)*.55)),xn.x=i,xn.z=s,xn.ok=!0}var cp=(n,e)=>Cs&&vn==="home"&&!document.body.classList.contains("open")&&Math.abs(n-Cs[0])<Wt*.045&&Math.abs(e-Cs[1])<Wt*.07,li=null,kd=!0;function uo(){let n=$n?.sun!=null?{h:$n.sun,rising:!!$n.rising}:op(Date.now(),pu.lat,pu.lon),e=n.rising?"dawn":"sunset",t=[[-11,"night"],[-5,"dusk"],[-.5,e],[3,e],[7,"gold"],[11,"day"]],i=0;for(;i<t.length-1&&n.h>t[i+1][0];)i++;let s=zd[t[i][1]],r=zd[(t[i+1]||t[i])[1]],a=i<t.length-1?mt((n.h-t[i][0])/(t[i+1][0]-t[i][0]),0,1):0,o={sun:n.h>-4?1:0,exp:s.exp+(r.exp-s.exp)*a,day:mt((n.h-2)/8,0,1),warm:mt((n.h+7)/5,0,1)*mt((11-n.h)/6,0,1),low:n.h>-3&&n.h<7},l=$n?.phase!=null?{angle:$n.phase,lit:(1-Math.cos($n.phase*Math.PI/180))/2}:ap(Date.now());Ee.uPhase.value.set(-Math.cos(l.angle*Math.PI/180),Math.sin(l.angle*Math.PI/180)),Ee.uLit.value=.3+.7*l.lit;for(let g of["moon","glow","mist","zen","ink","clk"])o[g]=Dn(s[g]).lerp(Dn(r[g]),a);o.amb=new Oe(...s.amb).lerp(new Oe(...r.amb),a);let c=[[-11,.262],[-4.01,-.17],[-4,-.17],[-.8,.035],[4,.125],[10,.25],[30,.285]],u=0;for(;u<c.length-2&&n.h>c[u+1][0];)u++;o.y=c[u][1]+(c[u+1][1]-c[u][1])*mt((n.h-c[u][0])/(c[u+1][0]-c[u][0]),0,1);let h=$n?.wx||_u,f=window.__fightClear?{...h,rain:0,snow:0,cloud:.3,thunder:!1}:h,p=g=>{let x=g.r*.3+g.g*.55+g.b*.15;return g.lerp(new Oe(x*.93,x*1,x*1.06),mt(f.cloud,0,1)*(.3+.25*o.day)+.15*f.rain)};for(let g of["glow","mist","zen"])p(o[g]);o.zen.lerp(o.mist,f.cloud*.35*o.day),o.exp*=1-.12*f.rain*(.4+.6*o.day)-.05*f.cloud*o.day,o.amb.multiplyScalar(1-.16*f.cloud*o.day-.12*f.rain*o.day),o.frost=mt((3.5-f.temp)/4,0,1),o.heat=mt((f.temp-23)/8,0,1),o.wet=mt(f.rain*1.15,0,1),o.tint=new P(1+.07*o.heat-.05*o.frost,1+.015*o.heat,1-.1*o.heat+.06*o.frost),o.wx=f,li=o}var tu=0,nu=0,Hd=!1;function qy(n){!!window.__fightClear!==Hd&&(Hd=!!window.__fightClear,uo()),li||uo();let e=kd?1:1-Math.exp(-n*.9);kd=!1;for(let s of["moon","glow","mist","zen","ink","clk","amb"])ct[s].lerp(li[s],e);for(let s of["exp","sun","day","warm","frost","heat","wet"])ct[s]+=(li[s]-ct[s])*e;ct.y+=(li.y-ct.y)*e,ct.tint.lerp(li.tint,e),Ee.cMoon.value.copy(ct.moon),Ee.cGlow.value.copy(ct.glow),Ee.cMist.value.copy(ct.mist),Ee.cZen.value.copy(ct.zen),Ee.cInk.value.copy(ct.ink),Ee.cClk.value.copy(ct.clk),Ee.uAmb.value.copy(ct.amb),Ee.uSun.value=ct.sun,Ee.uDay.value=ct.day,Ee.uWarm.value=ct.warm,Ee.uFrost.value=ct.frost,Ee.uHeat.value=ct.heat,Ee.uMoon.value.set(.118,ct.y,-1).normalize();let t=li.wx;Ee.uRain.value+=(t.rain-Ee.uRain.value)*e,Ee.uSnow.value+=(t.snow-Ee.uSnow.value)*e,Ee.uCloud.value+=(t.cloud-Ee.uCloud.value)*e,t.thunder&&!ts?(ci>tu&&(tu&&(nu=1),tu=ci+5+Math.random()*13),nu*=Math.exp(-n*5),Ee.uFlash.value=nu*(.55+.45*Math.sin(ci*47))):Ee.uFlash.value=0,Ee.uFlash.value+=et.flash;let i=Ii.material.uniforms;i.uExp.value=ct.exp*(1-.24*et.dim),i.uWet.value=ct.wet,i.uHz.value=ct.heat,i.uTint.value.copy(ct.tint),i.uAs.value=lt.aspect}setInterval(uo,2e4);var Xy=n=>{if(!Nt.length)return La;let e=mt(Math.floor(n),0,Nt.length-1),t=Math.min(e+1,Nt.length-1);return Nt[e].x+(Nt[t].x-Nt[e].x)*(n-e)};function ho(n){let e=et.tick(n);es.tick(n,ci,et.active),n*=e,et.world(n),ka.visible=et.age>=0,ka.material.uniforms.uAge.value=et.age,ka.material.uniforms.uFrom.value.copy(et.from),et.hits===1&&!Bd&&ai<0&&ct.sun>.5&&Ee.uRain.value<.1&&(ao=1,Kn.material.uniforms.uDir.value=1,Kn.userData={y:9.5,z:-40,v:10},ai=1.1),Bd=et.hits>0,Ii.material.uniforms.uImp.value=et.impact>2?3+ct.day:et.impact;{let u=Ii.material.uniforms;u.uCutL.value.copy(et.L),u.uCutS.value.copy(et.S),u.uCutC.value.copy(et.C),u.uRes.value.set(innerWidth,innerHeight)}dn.tick(n),dn.active&&(Ii.material.uniforms.uImp.value=dn.impact()),ci+=n,Ee.uTime.value=ci,Ii.material.uniforms.uT.value=ci,qy(n),xn.s*=Math.exp(-n*1.5);let t=Ee.uPtr.value,i=1-Math.exp(-n*14);t.x+=(xn.x-t.x)*i,t.y+=(xn.z-t.y)*i,t.z=ts?0:xn.s;let s=1-Math.exp(-n*3.2);{let u=et.filmOn,h=u?Math.max(s,1-Math.exp(-n*4)):s;Oa+=((u?0:xu)-Oa)*h,Ba+=((u?0:yu)-Ba)*h}let r=vn==="games"?Xy(pn)-1.25:0;Ln+=(r-Ln)*(1-Math.exp(-n*(vn==="games"&&Ln>La-4?5.5:2.6))),Math.abs(r-Ln)<5e-4&&(Ln=r),Ts<1&&(Ts=Math.min(1,Ts+n/3.4));let a=By(Ts),o=mt(Ln/8,0,1),l=Nd.z-o*.35;lt.position.set(Ln+Oa*.16+(1-a)*.95,Nd.y+Ba*-.07+(1-a)*.35+Math.sin(ci*.35)*.012,l-(1-a)*1.75),et.active&&lt.position.add(et.camOff),lt.rotation.set(Sf.degToRad(5.6+(1-a)*7)-Ba*.012+o*.03,-Oa*.022,(1-a)*.05,"YXZ");{let u=et.zoom;if(Ee.uZoom.value=window.__noclock?1:u,u>0){let f=et.look.clone().sub(lt.position);lt.rotation.x+=(Math.atan2(f.y,Math.hypot(f.x,f.z))-lt.rotation.x)*u,lt.rotation.y+=(Math.atan2(-f.x,-f.z)-lt.rotation.y)*u}let h=ip*(1-(window.__zk||.6)*u);Math.abs(lt.fov-h)>1e-4&&(lt.fov=h,lt.updateProjectionMatrix())}dn.camera(),Ee.uCam.value.copy(lt.position),Ee.uHillX.value=5+Ln*.86,Ee.uLow.value=o;let c=Ee.uHillX.value;lo.position.set(c-2.6,Pn(c-2.6,-41)-.15,-41),lo.rotation.y=.34,mn.position.set(c+2.7,Pn(c+2.7,-37.5)+.25,-37.5),mn.scale.setScalar(1.35),lu.position.set(c-11.2,Pn(c-11.2,-42)-.2,-42),lu.scale.setScalar(1.16),Gy(n),gu.visible=Ln<6&&et.shown&&!window.__noclock,mn.visible=!window.__noronin,Yy(Wa?et.hideRonin?0:et.ronA:1),Di&&(Di.visible=Ln>2.5,Di.children.forEach((u,h)=>{let f=u.userData.u.uHot;f.value+=((vn==="games"&&(h===co||co<0&&h===Math.round(pn))?1:0)-f.value)*(1-Math.exp(-n*8))}))}var Vd=1,iu=[];function Yy(n){if(n!==Vd){iu.length||mn.traverse(e=>{if(e.isMesh&&!e.userData.lamp){let t=e.material;iu.push([e,t,e.renderOrder,{blending:t.blending,blendSrc:t.blendSrc,blendDst:t.blendDst,blendSrcAlpha:t.blendSrcAlpha,blendDstAlpha:t.blendDstAlpha}])}});for(let[e,t,i,s]of iu)if(e.layers.set(n>0?0:31),n>=1)Object.assign(t,s),e.renderOrder=i;else{let r=s.blendDst===wt;Object.assign(t,{blending:Zt,blendSrc:Tc,blendDst:r?wt:Ac,blendSrcAlpha:xs,blendDstAlpha:wt,blendAlpha:n}),e.renderOrder=Math.max(i,1)}Vd=n}}var su=new P,yr=null,_r=null,Mr=null,Wa=!1,Gd=new Oe;function Er(){let n=Ii.material.uniforms;It.setRenderTarget(Zn),dn.solo||It.render(Ui,lt);let e=dn.active?cu:Zn;if(dn.active&&dn.render(Zn,cu),Va.on){su.copy(Ee.uMoon.value).multiplyScalar(300).add(lt.position).project(lt);let i=su.x*.5+.5,s=su.y*.5+.5,r=(c,u)=>{It.setRenderTarget(u),c.render(It)};eo.material.uniforms.t.value=e.texture,eo.material.uniforms.px.value.set(1/Zn.width,1/Zn.height),eo.material.uniforms.uL.value.set(i,s),eo.material.uniforms.uAs.value=lt.aspect,r(eo,Pi);let a=to.material.uniforms;a.t.value=Pi.texture,a.d.value.set(1/Pi.width,0),r(to,uu),a.t.value=uu.texture,a.d.value.set(0,1/Pi.height),r(to,Pi),a.t.value=Pi.texture,a.d.value.set(1/ro.width,0),r(to,ro),a.t.value=ro.texture,a.d.value.set(0,1/ro.height),r(to,hu),eu.material.uniforms.t.value=Pi.texture,eu.material.uniforms.uL.value.set(i,s),r(eu,fu);let o=(ct.sun>.5?.2+.4*ct.warm:.13*Ee.uLit.value)*(1-.85*Ee.uCloud.value),l=Ee.cMoon.value;n.uSh.value.set(l.r*o,l.g*o,l.b*o),n.uDof.value.set(.0085/lt.aspect,.0085),n.tB1.value=Pi.texture,n.tB2.value=hu.texture,n.tSh.value=fu.texture}else n.uSh.value.set(0,0,0),n.uDof.value.set(0,0),n.tB1.value=n.tB2.value=n.tSh.value=up;et.filmOn&&!yr&&(yr=new ua(et.vid),yr.colorSpace=Ot),Wa=!!(yr&&yr.version>2&&et.filmOn),et.texReady=Wa;let t=Wa?et.filmA:0;if(n.uVid.value=t,t>0){_r||(_r=new Ct(Math.ceil(Zn.width/2),Math.ceil(Zn.height/2))),_r.width!==Math.ceil(Zn.width/2)&&_r.setSize(Math.ceil(Zn.width/2),Math.ceil(Zn.height/2));let i=et.vid;i.videoWidth&&(n.uVa.value=i.videoWidth/i.videoHeight),Ha.material.uniforms.uKOnly.value=1,It.getClearColor(Gd);let s=It.getClearAlpha();It.setClearColor(0,1),It.setRenderTarget(_r),It.clear(),It.render(Ha,lt),It.setClearColor(Gd,s),Ha.material.uniforms.uKOnly.value=0,n.tVid.value=yr,n.tK.value=_r.texture;let r=et.plate;r&&(!Mr||Mr.image!==r)&&(Mr?.dispose(),Mr=new un(r),Mr.colorSpace=Ot),n.tPl.value=Mr}n.tDiffuse.value=e.texture,It.setRenderTarget(null),Ii.render(It),dn.active&&dn.top(Kt,Wt)}var up=new Zi(new Uint8Array(4),1,1);up.needsUpdate=!0;var qa=0,Xa=0,ru=0,Wd=1.3,In=[];window.__pace=In;function hp(n){if(requestAnimationFrame(hp),In.push(-n),wr||!Kt||Ps.gate.busy||dn.rest)return;let e=dn.active?120:sp;if(n<ru-5)return;ru=Math.max(ru+1e3/e,n);let t=Math.min(.1,(n-du)/1e3);du=n;let i=performance.now();ho(t);let s=performance.now();Er(),In.push(n,s-i,performance.now()-s),In.length>4e3&&(In.length=0),qa++,n-Xa>2e3&&(window.__fps=qa/(n-Xa)*1e3,qa=0,Xa=n)}function Mu(n,e,t,i){n.innerHTML="";let s=document.createElement("span");s.className="ink-stroke";let r=document.createElement("span");r.className="lbl",r.textContent=e;let a=r.cloneNode(!0);a.className="lbl over",a.ariaHidden="true",n.append(s,r,a),n._s=t}function bu(n){let e=n.querySelector(".lbl");if(!e)return;let t=parseFloat(getComputedStyle(n).fontSize),i=Math.round(e.offsetWidth+t*1.7),s=Math.round(t*1.95),r=n.querySelector(".ink-stroke");r.style.cssText=`width:${i}px;height:${s}px;left:${-t*.75}px;top:${(n.offsetHeight-s)/2}px`,r.innerHTML=fd(i,s,n._s,n.classList.contains("red")?"#a8171b":"#f3eee2")}function Ja(){document.querySelectorAll(".ink").forEach(bu)}function Li(n,e,t,i=""){let s=document.createElement("button");return s.className="ink "+i,Mu(s,n,e),s.onclick=t,s}function Zy(n,e){if(ts)return;let t=Ze("#cut");t.style.setProperty("--x",n+"px"),t.style.setProperty("--y",e+"px"),t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}function ja(n,e,t){Zy(e??Kt/2,t??Wt/2),setTimeout(()=>hi({type:"launch",id:n}),ts?0:170)}var Ps=Id({send:hi,still:ts,expand:dn,warm:()=>dn.prepare(ho,Er),snap:()=>{Er();let n=document.createElement("canvas"),e=It.domElement;return n.width=e.width,n.height=e.height,n.getContext("2d").drawImage(e,0,0),n}}),$y=()=>{let n=Li("ASFA",45,()=>Ps.enter(),"red");return n.addEventListener("pointerenter",()=>Ps.warm()),n};setTimeout(()=>Ps.warm(),9e3);var qd=Ud({open:n=>Ps.enter(n)});function Xd(){let n=Ze("#menu");n.innerHTML="",ui.menu.map(rp).filter(Boolean).slice(0,8).forEach((r,a)=>n.append(Li(r.name,a+3,o=>ja(r.id,o.clientX||void 0,o.clientY||void 0))));let e=Ze("#foot");e.innerHTML="",Ka&&e.append(Li("Games",41,()=>Fi("games"),"red")),e.append(Li("All apps",42,()=>Jn(!0),"red"),Li("Notes",44,()=>es.panel(!0),"red"),$y(),Li("Power",43,()=>Ya(!0),"red"));let t=Ze("#power");t.innerHTML="",[["Lock","lock"],["Sleep","sleep"],["Restart","restart"],["Shut down","shutdown"]].forEach(([r,a],o)=>t.append(Li(r,61+o,()=>{Ya(!1),hi({type:"power",action:a})},"red"))),t.append(Li("Cancel",66,()=>Ya(!1)));let i=document.documentElement.style,s=ui.insets||{};for(let r of["top","bottom","left","right"])i.setProperty("--"+r,(s[r]||0)+"px");Ja()}function Ya(n){document.body.classList.toggle("power",n),Ja(),Ze(n?"#power":"#foot").firstElementChild?.focus({preventScroll:!0}),document.activeElement?.blur()}function Ky(n){let e=Ze("#song");if(document.body.classList.toggle("music",!!n),!n)return;let t=n.name||"Nothing playing";Ze("#title").textContent!==t&&(Ze("#title").textContent=t,e.classList.remove("swap"),e.offsetWidth,e.classList.add("swap")),Ze("#artist").textContent=n.artist||n.app||"",e.classList.toggle("paused",!n.playing),n_(!!n.playing)}function Jy(n){let e=[];if(n.place&&(pu=n.place),n.weather){e.push(`${Math.round(n.weather.temp)}\xB0 ${n.weather.text}`);let t=n.weather;Object.assign(_u,{rain:t.rain,snow:t.snow,cloud:t.cloud,temp:t.temp,thunder:!!t.thunder})}uo(),n.battery!=null&&e.push(`Battery ${n.battery}%${n.charging?", charging":""}`),Ze("#wx").innerHTML="",e.forEach(t=>{let i=document.createElement("p");i.textContent=t,Ze("#wx").append(i)})}var Yd=0;async function jy(){if(!Ka)return;let n=++Yd,e=ui.genres||{};Nt=ui.games.map(rp).filter(Boolean).map(s=>({...s,genre:e[s.id]||"Other"})).sort((s,r)=>s.genre.localeCompare(r.genre)),Nt.push({name:"Add a game",add:!0});let t=La;Nt.forEach((s,r)=>{r&&(t+=ud+(s.genre!==Nt[r-1].genre?.75:0)),s.x=t});let i=await hd(Nt);n===Yd&&(Di&&(Ui.remove(Di),Di.traverse(s=>{s.geometry?.dispose(),s.material&&(s.material.uniforms?.uT?.value?.dispose(),s.material.dispose())})),Di=i,Ui.add(i),pn=mt(pn,0,Nt.length-1),Qa())}var vu=-9;function Qa(){let n=mt(Math.round(pn),0,Nt.length-1);if(n===vu&&Ze("#gname").dataset.n===Nt[n]?.name)return;vu=n;let e=Nt[n];if(!e)return;let t=Ze("#gname");t.dataset.n=e.name,t.textContent=e.name,t.classList.remove("in"),t.offsetWidth,t.classList.add("in"),Ze("#gcount").textContent=e.add?"Choose what hangs here":`${e.genre}, ${n+1} of ${Nt.length-1}`,Mu(Ze("#gplay"),e.add?"Choose a game":"Play "+e.name,77),bu(Ze("#gplay"))}function Fi(n){n===vn||n==="games"&&!Ka||(vn=n,document.body.dataset.view=n,co=-1,n==="games"&&(vu=-9,Qa(),Ja()))}function wu(n,e,t){let i=Nt[n];i&&(i.add?hi({type:"settings"}):ja(i.id,e,t))}Ze("#gplay").onclick=n=>wu(Math.round(pn),n.clientX||void 0,n.clientY||void 0);Ze("#gback").onclick=()=>Fi("home");Mu(Ze("#gback"),"Back",88);var As=0,Rs=[],fp=0,Zd=0,Qy=document.querySelector(".rod.a"),e_=document.querySelector(".rod.b");function Qi(n,e,t){fp=n;let i=Ze("#roll"),s=i.offsetWidth,r=74-34*Math.max(0,n),a=r/2+(s/2-r/2)*n,o=s/2-a,l=(a*1).toFixed(1);i.style.visibility=e>=1?"hidden":"visible",i.style.transform=`translateY(${(-e*46).toFixed(1)}vh) rotate(${(e*-7).toFixed(2)}deg)`,i.style.opacity=mt((1-e)*3,0,1),Ze("#sheet").style.clipPath=Ze("#under").style.clipPath=`inset(-60px ${o.toFixed(1)}px)`;for(let[u,h,f]of[[Qy,o-r/2,-1],[e_,s-o-r/2,1]])u.style.setProperty("--x",h.toFixed(1)+"px"),u.style.setProperty("--w",r.toFixed(1)+"px"),u.style.setProperty("--o",f*l+"px"),u.style.setProperty("--c",(.35+.65*(1-n)).toFixed(2));let c=Ze("#tie").style;c.opacity=n>.02?0:mt((1-t)*2,0,1),c.transform=`translateY(${(t*70).toFixed(1)}px) rotate(${(t*24).toFixed(1)}deg) scaleX(${(1+t*.35).toFixed(2)})`}function t_(n,e){let t=++Zd,i=performance.now(),s=fp,r=f=>f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2,a=Ze("#roll").style.visibility!=="visible";if(ts){Qi(n?1:0,n?0:1,1);return}let o=n&&a?e?120:330:0,l=n&&a?e?60:210:0,c=n?(e?420:900)*(1-s*.6):520*Math.max(.3,s),u=n?0:260,h=f=>{if(t!==Zd)return;let p=Math.max(0,f-i);if(n)if(p<o)Qi(0,Math.pow(1-p/o,3)*.999,0);else if(p<o+l)Qi(0,0,(p-o)/l);else{let g=mt((p-o-l)/c,0,1);if(Qi(s+(1-s)*(1-Math.pow(1-g,3.4)+Math.sin(g*Math.PI)*0),0,1),g>=1)return}else{let g=mt(p/c,0,1);if(g<1)Qi(s*(1-r(g)),0,1);else{let x=mt((p-c)/u,0,1);if(Qi(0,x*x,x<1?0:1),x>=1)return}}requestAnimationFrame(h)};h(i)}addEventListener("resize",()=>{document.body.classList.contains("open")&&Qi(1,0,1)});function Jn(n,e=""){let t=document.body.classList.contains("open");document.body.classList.toggle("open",n),n&&(Ze("#find").value=e,dp()),n!==t&&t_(n,!!e),n?Ze("#find").focus({preventScroll:!0}):Ze("#find").blur()}var $d=null,ou=(n,e,t)=>Li(n,e,()=>hi({type:"music",action:t}));function n_(n){if(n===$d)return;$d=n;let e=Ze("#sc");e.innerHTML="",e.append(ou("Back",71,"previous"),ou(n?"Pause":"Play",72,"toggle"),ou("Next",73,"next")),e.querySelectorAll(".ink").forEach(bu)}function dp(){let n=Ze("#find").value.trim().toLowerCase();Rs=ui.apps.filter(t=>t.name.toLowerCase().includes(n)).sort((t,i)=>n&&i.name.toLowerCase().startsWith(n)-t.name.toLowerCase().startsWith(n)||t.name.localeCompare(i.name)),As=0;let e=Ze("#grid");e.innerHTML="",Rs.forEach((t,i)=>{let s=document.createElement("button");s.className="app";let r=t.icon?Object.assign(new Image,{src:t.icon,alt:"",loading:"lazy"}):Object.assign(document.createElement("i"),{textContent:t.name[0]}),a=document.createElement("span");a.textContent=t.name,s.append(r,a),s.onclick=o=>{Jn(!1),ja(t.id,o.clientX||void 0,o.clientY||void 0)},e.append(s)}),Ze("#none").hidden=!!Rs.length,pp()}function pp(){[...Ze("#grid").children].forEach((n,e)=>{n.classList.toggle("sel",e===As),e===As&&n.scrollIntoView({block:"nearest"})})}Ze("#find").oninput=dp;Ze("#shade").onclick=()=>Jn(!1);Ze("#close").onclick=()=>Jn(!1);addEventListener("keydown",n=>{if(document.body.classList.contains("open")){let e=Math.max(1,getComputedStyle(Ze("#grid")).gridTemplateColumns.split(" ").length),t={ArrowRight:1,ArrowLeft:-1,ArrowDown:e,ArrowUp:-e}[n.key];if(n.key==="Escape")Jn(!1);else if(t&&Rs.length)n.preventDefault(),As=mt(As+t,0,Rs.length-1),pp();else if(n.key==="Enter"&&Rs[As]&&n.target.id!=="close"){n.preventDefault();let i=Rs[As];Jn(!1),ja(i.id)}return}if(!(n.metaKey||n.ctrlKey)){if(document.body.classList.contains("power")&&n.key==="Escape"){Ya(!1);return}if(vn==="games"){n.key==="ArrowRight"?Za(Math.round(pn)+1):n.key==="ArrowLeft"?Za(Math.round(pn)-1):n.key==="Escape"?Fi("home"):n.key==="Enter"&&n.target.tagName!=="BUTTON"?wu(Math.round(pn)):/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),Jn(!0,n.key));return}if(n.key==="ArrowRight")Fi("games");else if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();let e=[...document.querySelectorAll("#menu button,#foot button,#power button")].filter(i=>i.offsetParent&&getComputedStyle(i).visibility!=="hidden"),t=e.indexOf(document.activeElement);e[(t+(n.key==="ArrowDown"?1:-1)+e.length)%e.length]?.focus()}else/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),Jn(!0,n.key))}});var Kd;function Za(n){pn=mt(n,0,Nt.length-1),Qa()}var ji=0,io=0,Jd=0,jd=0;addEventListener("wheel",n=>{if(document.body.classList.contains("open"))return;let e=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY,t=performance.now(),i=t-Jd,s=Math.abs(e)>jd*1.6+12;if(Jd=t,jd=Math.abs(e),io){if(i<130&&!(s&&t-io>350))return;io=0}if(vn==="home"){if(!Ka)return;ji=e>0?ji+e:0,ji>60&&(ji=0,pn=0,Fi("games"),io=t);return}if(pn<=0&&e<0){ji+=e,ji<-160&&(ji=0,Fi("home"),io=t);return}ji=0,pn=mt(pn+mt(e,-70,70)*.0024,0,Nt.length-1),Qa(),clearTimeout(Kd),Kd=setTimeout(()=>Za(Math.round(pn)),170)},{passive:!0});var Qd=new _a;function mp(n,e){if(vn!=="games"||!Di)return-1;Qd.setFromCamera(new Me(n/Kt*2-1,1-e/Wt*2),lt);let t=Qd.intersectObjects(Di.children.map(i=>i.userData.hit))[0];return t?t.object.userData.k:-1}var au=null;function vp(n,e){xu=n/Kt*2-1,yu=e/Wt*2-1,mu=ci,Wy(n,e);let t=document.elementFromPoint(n,e),i=t&&t.closest&&t.closest(".ink,.app");i!==au&&(au?.classList.remove("hot"),au=i,i?.classList.add("hot")),co=i||document.body.classList.contains("open")?-1:mp(n,e);let s=vn==="home"&&!i?es.move(n,e):es.move(-1e5,-1e5),r=i||co>=0||s||cp(n,e)||!et.active&&vn==="home"&&et.hit(n,e,Kt,Wt)?"pointer":"";document.body.style.cursor!==r&&(document.body.style.cursor=r)}addEventListener("pointermove",n=>vp(n.clientX,n.clientY));Ze("#scene").addEventListener("click",n=>{if(vn==="home"&&!ts&&!document.body.classList.contains("open")&&et.hit(n.clientX,n.clientY,Kt,Wt)){et.start();return}if(vn==="home"&&es.click(n.clientX,n.clientY))return;if(cp(n.clientX,n.clientY)){mn.userData.bow();return}let e=mp(n.clientX,n.clientY);e>=0&&wu(e,n.clientX,n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());function gp(){let n=new Date,e=n.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});Ze("#time").textContent=e,Zf(e),Ze("#date").textContent=n.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),setTimeout(gp,(60-n.getSeconds())*1e3+30)}function ep(){if(Fi("home"),Jn(!1),ts){Ts=1,document.body.classList.add("ready");return}Ts=0,Ln=0,document.body.classList.remove("ready","cutting");let n=Ze("#intro");n.style.display="block",n.offsetWidth,document.body.classList.add("cutting"),setTimeout(()=>document.body.classList.add("ready"),1500),setTimeout(()=>{n.style.display="none",document.body.classList.remove("cutting")},2300)}window.ronin={async receive(n){if(n.type==="asfaClosed"){Ps.back();return}if(n.type==="morning"){qd.receive(n);return}if(n.type==="vault"||n.type==="noteText"){es.receive(n);return}if(n.type==="init"){let e=!ui.apps.length;ui=n,Xd(),await jy(),e&&(n.intro?ep():(Ze("#intro").style.display="none",document.body.classList.add("ready")))}else n.type==="insets"?(ui.insets=n.insets,Xd()):n.type==="pause"?(wr=n.on,wr||(du=performance.now()-40,Xa=performance.now(),qa=0)):n.type==="power"?(sp=n.low?24:30,br=n.low?Math.min(1,Wd):Wd,oo()):n.type==="status"?Jy(n):n.type==="away"?lp=n.on:n.type==="preview"?($n=n.look,ai=-1,Ga=4,Kn.visible=!1,uo(),Ze("#pv").textContent=n.label?`Preview: ${n.label}`:""):n.type==="music"?Ky(n.track):n.type==="intro"?ep():n.type==="move"?vp(n.x,n.y):n.type==="home"&&(Jn(!1),Fi("home"))},L:{cam:lt,ron:mn,kat:gu,scene:Ui},xp:dn,go:Fi,snap:Za,scroll:Jn,poseScroll:Qi,duel:et,vault:es,asfa:Ps,morning:qd,post:Va,grade:Ii,pace(){let n=In.filter(r=>r<0).map(r=>-r),e=[];for(let r=1;r<n.length;r++)e.push(n[r]-n[r-1]);let t=[];for(let r=0;r<In.length;r++)In[r]>0&&In[r]>1e3&&(t.push([In[r],In[r+1],In[r+2]]),r+=2);let i=[];for(let r=1;r<t.length;r++)i.push(t[r][0]-t[r-1][0]);let s=(r,a)=>(r=[...r].sort((o,l)=>o-l),+(r[Math.floor(r.length*a)]||0).toFixed(1));return JSON.stringify({raf:[s(e,.5),s(e,.95)],frame:[s(i,.5),s(i,.9),s(i,.99)],step:[s(t.map(r=>r[1]),.5),s(t.map(r=>r[1]),.95)],draw:[s(t.map(r=>r[2]),.5),s(t.map(r=>r[2]),.95)],n:i.length})},sunHeight:op,moonPhase:ap,bow(){mn.userData.bow()},ron:()=>({...mn.userData.S,xy:Cs}),flyNow(){ai=5.5,ao=1,Kn.material.uniforms.uDir.value=1,Kn.userData={y:10,z:-38,v:5}},step:ho,draw:Er,bench(){let n=It.getContext(),e=new Uint8Array(4),t=["sky","ground","nearGrass","farGrass","plumes","lilies","mist","leaves","wisps","weather","hill","katana"],i=Ui.children.slice(0,12);wr=!0;let s=(o=14)=>{let l=()=>{ho(.01),Er(),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,e)};l(),l();let c=performance.now();for(let u=0;u<o;u++)l();return+((performance.now()-c)/o).toFixed(1)},r={all:s()};i.forEach((o,l)=>{o.visible=!1,r["-"+t[l]]=s(8),o.visible=!0}),Va.on=!1,r["-lens"]=s(8),Va.on=!0;let a=br;for(let o of[1,.8])br=o,oo(),r["ratio"+o]=s(8);return br=a,oo(),r.allAgain=s(),wr=!1,JSON.stringify(r)},set introT(n){Ts=n},set paused(n){wr=n},info:()=>({fps:window.__fps,w:Kt,h:Wt,view:vn,ratio:br,games:Nt.length,apps:ui.apps.length,calls:It.info.render.calls})};(async()=>(oo(),document.body.dataset.view="home",await Promise.all([document.fonts.load("40px Yuji"),$f().catch(n=>hi({type:"log",msg:""+n}))]),gp(),ho(.001),window.__test||(Er(),requestAnimationFrame(hp)),hi({type:"ready"})))();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
